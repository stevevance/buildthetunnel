/*
 * The west side of the Kennedy Expressway between Randolph and Lake Sts, West Loop, Chicago: five existing buildings in one model,
 * for Chicago Cityscape's Real-Time Development Map.
 *
 *   City View Tower, 720 W. Randolph St   13 floors, 2002-2003
 *   730 W. Randolph St                    6-story brick loft, 1888 (Assessor)
 *   732 W. Randolph St                    9 stories, permit 100810308 (2020), built 2022-2023, Hirsch MPG
 *   Lake Street Studios, 727 W. Lake St   10 stories, 61 studios, permit 100515166 (2013), Harley Ellis Devereaux
 *   The Parker, 730 W. Couch Pl           29 stories, 247 homes, permit 100582044 (2015), Booth Hansen
 *
 * Plan units are metres in the lots' own frame: u east and v south from the north-west corner of City View Tower's lot. The lots are a
 * slightly leaning grid, so plan() turns (u, v) into x (east) and z (south). y = 0 is the ground beside the buildings.
 *
 *   MEASURED
 *   - Place and plan: Cook County's 2025 parcels, checked with the County's 2025 aerial and OpenStreetMap's outlines.
 *   - Heights of City View Tower, 730 W. Randolph, Lake Street Studios and The Parker's podium: the 2022 LiDAR. The Parker's top: 96 m
 *     (Council on Tall Buildings; the 2018 LiDAR agrees).
 *   SCALED FROM PHOTOS
 *   - 732 W. Randolph's height, 34.2 m at the parapet and 39 m at the penthouse, about 0.7 m either way: it's newer than the LiDAR. From an
 *     openly licensed photo of August 2025, against its two neighbors.
 *   - Floors, windows, bays, balconies, panel colors.
 *   ASSUMED: 732 W. Randolph's west and north windows (the architect's rendering shows the west ones), 730 W. Randolph's north windows, City
 *     View Tower's shops and alley base, The Parker's north balconies and street level, small roof parts, plants, light aging.
 *
 * Sources and notes: randolph-lake-west.md
 *   One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px. Window bars and panel joints are painted, so they
 *   blur with distance instead of shimmering.
 *
 *   import { buildRandolphLakeWest, randolphLakeWestSite } from "./randolph-lake-west.js";
 *   scene.add(buildRandolphLakeWest({ THREE, origin: city.origin }));
 */

const O0 = [-87.6468198, 41.8850489];                                        // the north-west corner of City View Tower's lot
export const RANDOLPH_LAKE_WEST_CENTRE = [-87.646905, 41.885117];
export const RANDOLPH_LAKE_WEST_BBOX = [-87.64736, 41.88461, -87.64650, 41.88559];   // west, south, east, north
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
const C = RANDOLPH_LAKE_WEST_CENTRE, OX = (O0[0] - C[0]) * KX(C[1]), OZ = (C[1] - O0[1]) * KY;
const plan = (u, v) => [OX + u + 0.0214 * v, OZ - 0.0057 * u + v];           // the lots' lean: 0.3 degree along the streets, 1.2 across

// ---- outlines, clockwise from above, starting at the north-west
const CV_BASE = [[0.05, 0.1], [23.9, 0.1], [23.9, 46.8], [0.05, 46.8], [0.05, 27.6], [8, 27.6], [8, 16], [0.05, 16]];
const R730 = [[-12.05, 0], [-0.05, 0], [-0.05, 46.8], [-12.05, 46.8]], R732 = [[-24.15, -0.5], [-12.1, -0.5], [-12.1, 46.8], [-24.15, 46.8]];
const LSS = [[2.75, -58.1], [11.75, -58.1], [11.75, -13.1], [2.75, -13.1]];
const POD = [[-40.7, -57.6], [2.6, -57.6], [2.6, -13.3], [-40.7, -13.3]];
// The Parker's tower: an ellipse's east half and a slightly narrowing west half, flat at the west end; points about a glass panel apart
const TV = -35.4, TE = -2.3, TW = -42.8, TM = -27, HW = 12;
const half = (u) => (u > TM ? HW * Math.sqrt(Math.max(0, 1 - ((u - TM) / (TE - TM)) ** 2)) : HW - 0.45 * ((TM - u) / (TM - TW)) ** 2);
const TOWER = (() => {
  const s = []; for (let i = 0; i <= 10; i++) s.push(TW + (TM - TW) * i / 10);
  for (let i = 1; i <= 26; i++) s.push(TM + (TE - TM) * Math.sin(Math.PI / 2 * i / 26));
  return [...s.map((u) => [u, TV + half(u)]), ...s.slice(0, -1).reverse().map((u) => [u, TV - half(u)])];       // south side eastward, north side back; the flat west end closes it
})();

const close = (r, origin) => { const cx = (C[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - C[1]) * KY; return [...r, r[0]].flatMap(([u, v]) => { const [x, z] = plan(u, v); return [x + cx, z + cz]; }); };
// The buildings' outlines, as closed rings of local metres [x, z, ...] from `origin`
export function randolphLakeWestSite(origin = RANDOLPH_LAKE_WEST_CENTRE) {
  return [[CV_BASE[0], CV_BASE[1], CV_BASE[2], CV_BASE[3]], R730, R732, LSS, POD, TOWER].map((r) => close(r, origin));
}
export const randolphLakeWestBuildingFootprints = randolphLakeWestSite;

const rng = (seed) => () => {                                                 // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- geometry, in plan units: [u, y, v]
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
function quad(T, a, b, c, d, n, uvs) {                                        // a-b-c-d facing n; uvs default to metres on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0], v[2]];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = n[2] / l, tz = -n[0] / l; uv = (v) => [v[0] * tx + v[2] * tz, v[1]]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "y") {                         // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
// A wall's own frame from plan point a to b, left to right as seen from outside: at(s, y, o) is s along it, y up, o in front
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1], 0, d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o], t = [d[0], 0, d[1]], m = t.map((v) => -v);
  return { L, n, at, t, m, pt: (s, o = 0) => { const q = at(s, 0, o); return [q[0], q[2]]; },
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1, skip = "") => {                          // a box standing off the wall from o0 to o1; skip: l r t b
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      if (!skip.includes("l")) quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m);
      if (!skip.includes("r")) quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      if (!skip.includes("t")) quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]);
      if (!skip.includes("b")) quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]);
    } };
}
const S_ = (u0, u1, v) => frame([u0, v], [u1, v]), N_ = (u0, u1, v) => frame([u1, v], [u0, v]);   // walls facing south, north, east, west
const E_ = (v0, v1, u) => frame([u, v1], [u, v0]), W_ = (v0, v1, u) => frame([u, v0], [u, v1]);

export function buildRandolphLakeWest({ THREE, origin = RANDOLPH_LAKE_WEST_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "randolph-lake-west";
  group.position.set((C[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - C[1]) * KY);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  // A canvas texture covering w by h metres, its lower left corner at (x0, y0) of the wall's own metres
  const canvasTex = (cw, ch, draw, w = 1, h = 1, x0 = 0, y0 = 0) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.offset.set(-(x0 / w) % 1, -(y0 / h) % 1); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  // Windows: 8 kinds (rows) of 8 variants (columns), glass with sky, shades and dark rooms behind painted frames
  const K = { studio: 0, small: 1, bay: 2, loft: 3, corner: 4, door: 5, tall: 6, shop: 7 }, NC = 8;
  const winTex = canvasTex(1024, 1024, (g) => {
    const r = rng(727), S = 128;
    for (let k = 0; k < 8; k++) for (let i = 0; i < 8; i++) {
      const x = i * S, y = k * S, t = [0.75, 1.05, 0.6, 1.2, 0.85, 0.55, 1.1, 0.7][i] * (0.92 + r() * 0.16), v = g.createLinearGradient(0, y, 0, y + S);
      v.addColorStop(0, shade([0x8b9aa9, 0x8b9aa9, 0x7f8fa3, 0x66707a, 0x7c8d94, 0x4d5358, 0x7d868e, 0x5d6468][k], t)); v.addColorStop(1, shade([0x4d5965, 0x4d5965, 0x4a5768, 0x33393f, 0x4c5b62, 0x2c2f32, 0x565e66, 0x3b3a38][k], t));
      g.fillStyle = v; g.fillRect(x, y, S, S);
      const F = (c, a, b, w, h) => { g.fillStyle = c; g.fillRect(x + a, y + b, w, h); };
      const blind = [0, 0.5, 0, 0.9, 0.3, 0, 0.65, 0.15][i];                  // a shade part way down
      if (k !== K.shop && k !== K.door) F("rgba(214,212,204,.42)", 0, 0, S, S * blind);
      if (k === K.shop) { for (let j = 0; j < 4; j++) F(`rgba(255,222,170,${0.2 + r() * 0.4})`, 8 + r() * 100, 25 + r() * 40, 9, 4); F("rgba(30,26,24,.45)", 0, 98, S, 30); }
      const W = "#eceeee", D = "#24262a", P = "#d8d2c4";
      const rim = (c, w) => { F(c, 0, 0, S, w); F(c, 0, S - w, S, w); F(c, 0, 0, w, S); F(c, S - w, 0, w, S); };
      if (k === K.studio) { F("#b9bcbd", 0, 106, S, 22); for (let j = 0; j < 5; j++) F("rgba(70,72,75,.5)", 6, 109 + j * 4, 116, 1.5); F(W, 0, 50, S, 6); F(W, 0, 102, S, 5); rim(W, 6); }   // two lights and the vent panel below
      if (k === K.small) rim(W, 15);
      if (k === K.bay) { F(P, 60, 0, 7, S); F(P, 0, 92, 62, 6); rim(P, 6); }
      if (k === K.loft) { for (const a of [40, 83]) F(D, a, 0, 5, S); F(D, 0, 40, S, 5); rim(D, 7); }
      if (k === K.corner) { F(P, 60, 0, 7, S); F(P, 0, 95, S, 6); F(P, 28, 98, 6, 30); F(P, 93, 98, 6, 30); rim(P, 6); }
      if (k === K.door) { F("rgba(205,214,222,.55)", 14, 14, 44, 104); F(P, 58, 0, 8, S); rim(P, 8); }
      if (k === K.tall) { F(P, 58, 0, 9, S); F(P, 0, 27, S, 11); F(P, 0, 92, S, 11); F(P, 0, 73, S, 4); rim(P, 6); }
      if (k === K.shop) { F(D, 62, 0, 4, S); F(D, 0, 30, S, 4); rim(D, 6); }
    }
  });
  const speck = (g, w, h, n, r, hex, lo, hi, a, b) => { for (let i = 0; i < n; i++) { g.fillStyle = shade(hex, lo + r() * (hi - lo)); g.fillRect(r() * w, r() * h, a, b); } };
  const brickTex = (hex, seed, vary = 0.28, band = null) => canvasTex(512, 512, (g) => {       // running bond, 8 by 30 to 2.4 m, light mortar, uneven weathering
    const r = rng(seed); g.fillStyle = shade(hex, 1.18); g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 30; j++) for (let i = -1; i < 9; i++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 56.9 + (j % 2) * 28.4 + 1, j * 17.07 + 1.5, 55, 15); }
    for (let i = 0; i < 9; i++) { const x = r() * 512, v = g.createLinearGradient(x, 0, x + 60, 0); v.addColorStop(0, "rgba(40,24,16,0)"); v.addColorStop(0.5, "rgba(40,24,16,.07)"); v.addColorStop(1, "rgba(40,24,16,0)"); g.fillStyle = v; g.fillRect(x, 0, 60, 512); }
    if (band) { g.fillStyle = band; g.fillRect(0, 0, 512, 40); }
  }, 2.4, 2.4);
  // City View Tower's two top floors: brick squares in a tan grid, 3.04 m a floor
  const gridTex = (hex, tan) => canvasTex(1024, 512, (g) => {
    const r = rng(13); g.fillStyle = shade(hex, 1.15); g.fillRect(0, 0, 1024, 512);
    for (let j = 0; j < 40; j++) for (let i = -1; i < 26; i++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * 0.28); g.fillRect(i * 41 + (j % 2) * 20, j * 12.8, 39.5, 11.4); }
    g.fillStyle = tan; for (const x of [0, 208, 500, 708]) g.fillRect(x, 0, 24, 512); for (const y of [0, 170]) g.fillRect(0, y, 1024, 22);
  }, 6, 3.04, 0, 12.1);
  // The Parker's glass: panels 1.2 m wide, operable lights in some, a dark line at every floor; 15 panels by 8 floors to a tile
  const FP = 3.04, curtainTex = canvasTex(1024, 1024, (g) => {
    const r = rng(29), pw = 1024 / 15, fh = 128;
    for (let j = 0; j < 8; j++) for (let i = 0; i < 15; i++) {
      const x = i * pw, y = j * fh, pale = r() < 0.42, k = 0.86 + r() * 0.28, v = g.createLinearGradient(0, y, 0, y + fh);
      v.addColorStop(0, shade(pale ? 0xa3b4bd : 0x7d95a4, k)); v.addColorStop(1, shade(pale ? 0x8799a4 : 0x607886, k)); g.fillStyle = v; g.fillRect(x, y, pw, fh);
      if ((i * 7 + 3) % 5 === 0) { g.strokeStyle = "#22303d"; g.lineWidth = 3; g.strokeRect(x + 3, y + 22, pw - 6, 58); }
      g.fillStyle = "rgba(24,36,48,.75)"; g.fillRect(x, y, 2.5, fh);
      g.fillStyle = "#43525f"; g.fillRect(x, y + fh - 15, pw + 1, 15); g.fillStyle = "#5e7283"; g.fillRect(x, y + fh - 15, pw + 1, 3);
    }
  }, 18, 8 * FP, 0, 19);
  const crownTex = canvasTex(512, 128, (g) => { const r = rng(4); for (let i = 0; i < 15; i++) { g.fillStyle = shade(0x8298aa, 0.88 + r() * 0.24); g.fillRect(i * 34.13, 0, 35, 128); g.fillStyle = "#2c3a47"; g.fillRect(i * 34.13, 0, 2, 128); } }, 18, 4);
  // Lake Street Studios' two long walls, as painted panels: 0.973 m rows, three to a floor
  const WH = "#eef0f1", LB = "#80a6c8", DB = "#52679f", RW = 0.973, Y2 = 4;   // white, light blue, dark blue; the panels start at the 2nd floor
  const panelTex = (draw, x0) => canvasTex(1024, 1024, (g) => {
    const X = 1024 / 45.2, Y = 1024 / (30 * RW), P = (c, s0, s1, r0, r1) => { g.fillStyle = c; g.fillRect(s0 * X, 1024 - r1 * Y, (s1 - s0) * X, (r1 - r0) * Y); };   // rows count up from the 2nd floor
    P(WH, 0, 45.2, 0, 30); draw(P);
    const r = rng(6); for (let j = 0; j < 30; j++) { g.fillStyle = `rgba(90,100,110,${0.02 + r() * 0.05})`; g.fillRect(0, j * Y, 1024, Y); g.fillStyle = "rgba(60,70,80,.4)"; g.fillRect(0, j * Y, 1024, 1.6); }
    for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(60,70,80,.35)"; g.fillRect(i * 5.6 * X, 0, 1.6, 1024); }
  }, 45.2, 30 * RW, x0, Y2);
  // East wall, s from its south end: the floors' blue panels between windows, the two blue shafts
  const eastTex = panelTex((P) => {
    for (let f = 0; f < 9; f++) {
      const b = f * 3, alt = f % 2 === 0;                                    // b: this floor's lowest row; rows b+1, b+2 hold the windows
      P(alt ? LB : DB, 2.2, 4.4, b, b + (alt ? 2 : 1)); P(alt ? DB : LB, 17.3, 19.7, b, b + 1); P(alt ? LB : DB, 23.2, 25.7, b, b + 1);
      if (!alt) { P(DB, 10.1, 15.2, b, b + 1); P(LB, 10.1, 15.2, b + 1, b + 2); } else if (f) { P(DB, 27.5, 32.5, b, b + 1); P(LB, 27.5, 32.5, b + 1, b + 2); }
      P(LB, 4.4, 8, b + (alt ? 1 : 0), b + 3); P(LB, 34.2, 37.4, b + (alt ? 0 : 1), b + 3);
    }
    P(DB, 0, 4.4, 27, 28); P(LB, 4.4, 15.3, 27, 28); P(DB, 15.3, 19.7, 27, 28); P(LB, 19.7, 34.2, 27, 28); P(DB, 27.4, 34.2, 26.6, 27); P(LB, 4.4, 8, 27, 30); P(LB, 34.2, 37.4, 28, 30);
  }, 13.1);
  // West wall, s from its north end: long staggered stripes, the pattern shifting every six rows (from the architect's photo; hidden below 19 m)
  const westTex = panelTex((P) => {
    const c = 6.45, m = [[LB, 0, 2.05, 0], [DB, 0, 0.95, 1], [LB, 2, 4, 1], [DB, 2.05, 4, 0], [LB, 0.1, 2, 2], [DB, 4, 7, 2], [LB, 5, 6.8, 3], [LB, 3.95, 5, 4], [DB, 1, 3, 5], [LB, 0, 3, 4]];
    for (let q = 0; q < 5; q++) for (const [k, a, b, r] of m) P(k, (q % 2 ? 7 - b : a) * c, (q % 2 ? 7 - a : b) * c, q * 6 + r, q * 6 + r + 1);
  }, -58.1);
  const plainPanel = (hex, w, h, seed, k = 0.62) => canvasTex(256, 256, (g) => { const r = rng(seed); for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { g.fillStyle = shade(hex, 0.95 + r() * 0.1); g.fillRect(i * 128, j * 64, 128, 64); } g.fillStyle = shade(hex, k); for (let j = 0; j < 4; j++) g.fillRect(0, j * 64, 256, 3); g.fillRect(0, 0, 3, 256); g.fillRect(128, 0, 3, 256); }, w, h, 0, Y2);
  const grain = (hex, seed, w, joint = 0) => canvasTex(256, 256, (g) => { const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256); speck(g, 256, 256, 900, r, hex, 0.86, 1.1, 3, 3); if (joint) { g.fillStyle = shade(hex, 0.8); for (let i = 0; i < joint; i++) { g.fillRect(i * 256 / joint, 0, 2.5, 256); g.fillRect(0, i * 256 / joint, 256, 2.5); } } }, w, w);
  const barsTex = (hex, n, back) => canvasTex(256, 256, (g) => { g.clearRect(0, 0, 256, 256); if (back) { g.fillStyle = back; g.fillRect(0, 0, 256, 256); } g.fillStyle = shade(hex, 1); for (let i = 0; i < n; i++) g.fillRect(i * 256 / n, 0, 256 / n * 0.3, 256); }, 2, 2);
  const latticeTex = canvasTex(256, 128, (g) => { g.fillStyle = "#6d747c"; g.fillRect(0, 0, 256, 128); g.strokeStyle = "#d3d3cd"; g.lineWidth = 7; g.strokeRect(3, 3, 250, 122); g.beginPath(); for (const x of [0, 128]) { g.moveTo(x, 0); g.lineTo(x + 128, 128); g.moveTo(x + 128, 0); g.lineTo(x, 128); } g.stroke(); }, 1.5, 0.6, 0, 2.7);
  const garageTex = canvasTex(256, 256, (g) => { for (let j = 0; j < 4; j++) { g.fillStyle = shade(0x747d85, 0.9 + (j % 2) * 0.14); g.fillRect(0, j * 64, 256, 64); g.fillStyle = "rgba(30,36,42,.28)"; for (let i = 0; i < 32; i++) for (let k = 0; k < 6; k++) g.fillRect(i * 8 + 2, j * 64 + 8 + k * 9, 4, 4); g.fillStyle = "#3b434a"; g.fillRect(0, j * 64, 256, 4); } g.fillStyle = "#4b545c"; g.fillRect(0, 0, 4, 256); }, 5.4, 6.2, 0, 5);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => { const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128); for (let i = 0; i < 520; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 2, r() * 3.1, 0, 7); g.fill(); } }, 1.6, 1.6);

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.86, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const lit = (map, k) => (map ? { emissive: 0xffffff, emissiveMap: map, emissiveIntensity: k } : {}), clear = { transparent: true, side: THREE.DoubleSide, depthWrite: false };
  mat("window", 0x66727e, winTex, { roughness: 0.5, metalness: 0.05, ...lit(winTex, 0.16) });
  mat("curtain", 0x5b7690, curtainTex, { roughness: 0.5, metalness: 0.1, ...lit(curtainTex, 0.14) }); mat("crown", 0x8298aa, crownTex, { roughness: 0.55, metalness: 0.1 });
  mat("cv-brick", 0xaa7f66, brickTex(0xaa7f66, 1)); mat("cv-grid", 0xaa7f66, gridTex(0xa67a61, "#cdbb9c")); mat("cv-red", 0x754a41, brickTex(0x754a41, 2));
  mat("tan", 0xc9b899); mat("cv-panel", 0xc9c6bd); mat("recess", 0x4f3a30); mat("lattice", 0x9aa0a4, latticeTex);
  mat("brick-old", 0x8a4d41, brickTex(0x8a4d41, 3)); mat("brick-new", 0x8d4c3e, brickTex(0x8d4c3e, 4, 0.2)); mat("brick-dark", 0x67382e, brickTex(0x67382e, 5, 0.2)); mat("brick-side", 0x8a6a56, brickTex(0x8a6a56, 6));
  mat("stone", 0xcfc7b6); mat("metal-dark", 0x45474b, plainPanel(0x45474b, 3, 5, 9, 0.75), { roughness: 0.65, metalness: 0.15 }); mat("trim", 0x2b2d31, null, { roughness: 0.65, metalness: 0.15 });
  mat("ls-east", 0xe2e6ea, eastTex, lit(eastTex, 0.16)); mat("ls-west", 0xe2e6ea, westTex, lit(westTex, 0.1)); mat("copper", 0x9b6b50, plainPanel(0x9b6b50, 8, 4 * RW, 7, 0.7), { roughness: 0.6, metalness: 0.15 });
  mat("white", 0xeceeee, null, { emissive: 0xeceeee, emissiveIntensity: 0.12 }); mat("lightblue", 0x80a6c8); mat("navy", 0x46567f);
  mat("garage", 0x747d85, garageTex, { roughness: 0.65, metalness: 0.15 }); mat("concrete", 0xb9b6ae, grain(0xb9b6ae, 11, 4));
  mat("roof-white", 0xe6e5e0, grain(0xe6e5e0, 12, 9)); mat("roof-dark", 0x54575b, grain(0x54575b, 13, 9)); mat("roof-gravel", 0x9c948a, grain(0x9c948a, 14, 6)); mat("paver", 0xc3b9a7, grain(0xc3b9a7, 15, 2.4, 4)); mat("paver-gray", 0x9a9c9d, grain(0x9a9c9d, 16, 2.4, 4));
  mat("sedum", 0x7b7d4e, grain(0x7b7d4e, 17, 3)); mat("lawn", 0x7b8f58, grain(0x7b8f58, 18, 5)); mat("leaf", 0x5e7d3a, leafTex(0x5e7d3a, 19)); mat("soil", 0x5a4a3c);
  mat("unit", 0xa3a7a8); mat("water", 0x7cc4cb, null, { roughness: 0.5 }); mat("solar", 0x26344c, barsTex(0x55657d, 6, "#26344c"), { roughness: 0.55 }); mat("wood", 0x8e6a48); mat("seat-blue", 0x4a628c); mat("seat-green", 0x3f6b57); mat("light", 0xfff0d2, null, { emissive: 0xffe3b0, emissiveIntensity: 0.5 });
  mat("rail", 0xd8d4c8, barsTex(0xd8d4c8, 14), { ...clear, ...(hasDom ? {} : { opacity: 0.5 }) }); mat("railglass", 0x9fc0c4, null, { ...clear, opacity: 0.38, roughness: 0.5 });

  const B = {}, G = (m) => (B[m] ??= T0());
  let tris = 0;
  const geoOf = (T, mapped) => {
    const g = new THREE.BufferGeometry(), p = T.p.slice();
    if (mapped) for (let i = 0; i < p.length; i += 3) { const [x, z] = plan(p[i], p[i + 2]); p[i] = x; p[i + 2] = z; }
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2)); g.computeVertexNormals(); return g;
  };
  const dummy = new THREE.Object3D(), TURN = -0.0135;
  const inst = (name, m, draw, places) => {                                   // one part repeated: [u, y, v, turn, scale]
    const T = T0(); draw(T); const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([u, y, v, r = 0, k = 1], i) => { const [x, z] = plan(u, v); dummy.scale.setScalar(k); dummy.position.set(x, y, z); dummy.rotation.set(0, r - TURN, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = "randolph-lake-west-" + name; group.add(im); tris += T.p.length / 9 * places.length;
  };
  const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const ringWall = (m, ring, y0, y1, out = 1) => {                            // the upright faces round a plan outline, facing out (or in)
    const s = area(ring) > 0 ? out : -out;
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 0.01) quad(G(m), [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [(b[1] - a[1]) / l * s, 0, -(b[0] - a[0]) / l * s]); });
  };
  const plate = (m, ring, y, holes = [], down = false) => {                   // a level plate, or the underside of one
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = [ring, ...holes].flat(), T = G(m);
    for (const f of THREE.ShapeUtils.triangulateShape(V(ring), holes.map(V))) {
      let [a, b, c] = f.map((i) => all[i]);
      if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) !== down) [b, c] = [c, b];
      for (const q of [a, b, c]) { T.p.push(q[0], y, q[1]); T.u.push(q[0], q[1]); }
    }
  };
  const rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  const inset = (r, k) => { const s = area(r) > 0 ? 1 : -1; return r.map((p, i) => {   // an outline moved in by k, mitred
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], e = unit([p[0] - a[0], p[1] - a[1], 0]), f = unit([b[0] - p[0], b[1] - p[1], 0]), n = [-e[1] - f[1], e[0] + f[0]], q = k * s * 2 / (n[0] ** 2 + n[1] ** 2 || 1);
    return [p[0] + n[0] * q, p[1] + n[1] * q]; }); };
  const parapet = (ring, y, top, t, cap, inner = cap) => { const i = inset(ring, t); plate(cap, ring, top, [i]); ringWall(inner, i, y, top, -1); return i; };   // a roof edge's inner face and top
  const slab = (m, ring, y0, y1, edge = m) => { plate(m, ring, y1); ringWall(edge, ring, y0, y1); };

  // ---------------------------------------------------------------- walls with openings
  const gr = rng(101);
  const wall = (f, m, s0, s1, y0, y1, o = 0, holes = [], deep = 0.15, rev = m) => {            // a wall with rectangular holes [s0, s1, y0, y1], and their sides
    const hs = holes.filter((h) => h[1] > s0 && h[0] < s1), ys = [...new Set([y0, y1, ...hs.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) {
      const mid = (ys[i - 1] + ys[i]) / 2; let s = s0;
      for (const h of hs.filter((q) => q[2] < mid && q[3] > mid).sort((a, b) => a[0] - b[0])) { if (h[0] > s + 0.005) f.flat(G(m), s, h[0], ys[i - 1], ys[i], o); s = h[1]; }
      if (s1 > s + 0.005) f.flat(G(m), s, s1, ys[i - 1], ys[i], o);
    }
    for (const [a, b, c, d] of hs) {
      const T = G(rev), q = (p, n) => quad(T, ...p, n), k = o - deep;
      q([f.at(a, c, k), f.at(a, c, o), f.at(a, d, o), f.at(a, d, k)], f.t); q([f.at(b, c, k), f.at(b, c, o), f.at(b, d, o), f.at(b, d, k)], f.m);
      q([f.at(a, c, k), f.at(b, c, k), f.at(b, c, o), f.at(a, c, o)], [0, 1, 0]); q([f.at(a, d, k), f.at(b, d, k), f.at(b, d, o), f.at(a, d, o)], [0, -1, 0]);
    }
  };
  const pane = (f, kind, a, b, y0, y1, o = 0, n = 1) => {                      // n window pictures side by side
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) { const c = Math.floor(gr() * NC), u0 = (c + 0.012) / 8, u1 = (c + 0.988) / 8, v1 = 1 - (K[kind] + 0.012) / 8, v0 = 1 - (K[kind] + 0.988) / 8; f.flat(G("window"), a + i * w, a + (i + 1) * w, y0, y1, o, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]); }
  };
  // A wall with windows [s0, s1, y0, y1, kind, count] set into it
  const glazed = (f, m, s0, s1, y0, y1, ws, { o = 0, deep = 0.15, rev = m, sill = null } = {}) => {
    wall(f, m, s0, s1, y0, y1, o, ws, deep, rev);
    for (const [a, b, c, d, k, n = 1] of ws) { pane(f, k, a, b, c, d, o - deep, n); if (sill) f.bar(G(sill), a - 0.08, b + 0.08, c - 0.16, c + 0.015, o - 0.02, o + 0.07, "b"); }
  };
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

  // ================================================================ City View Tower
  {
    const FH = 3.04, F = (n) => 12.1 + FH * (n - 5), U = 23.9, V0 = 0.1, V1 = 46.8, TERR = F(12), P1 = 34.3, ROOF = F(14) + 0.25, TOP = 40.4;
    // One street front. s runs left to right; plan: list of [kind, s0, s1] with p(ier), w(indow), b(ay), k (balcony)
    const front = (f, list, L, shops) => {
      const y5 = F(5), brick = "cv-brick";
      // the base: a brick plinth, lattice vents, a tan course, tall windows under the bays, dark brick panels under the balconies
      const holes = [], tall = [], ped = [];
      for (const [k, a, b] of list) {
        const c = (a + b) / 2;
        if (k === "b" || k === "t") { const h = Math.min(1.05, (b - a) / 4); tall.push([c - 0.35 - 2 * h + 0.35, c - 0.35, 4.3, 9.9, "tall"], [c + 0.35, c + 0.35 + 2 * h - 0.35, 4.3, 9.9, "tall"]); }
        if (k === "k" || k === "w") { const w = (b - a) * 0.3; ped.push([c - 0.28 - w, c - 0.28], [c + 0.28, c + 0.28 + w]); }
        if (shops && k !== "p") holes.push([a + 0.35, b - 0.35, 0.5, 2.45, "shop", Math.max(1, Math.round((b - a) / 2))]);
      }
      glazed(f, brick, 0, L, 0, y5 - 1.6, [...tall, ...holes], { deep: 0.14 });
      f.bar(G("tan"), 0, L, 3.55, 3.85, 0, 0.1); f.bar(G("tan"), 0, L, 2.5, 2.62, 0, 0.06); f.bar(G("stone"), 0, L, 0, 0.44, 0, 0.09, "b");
      for (const [k, a, b] of list) if (k !== "p") {
        f.bar(G("lattice"), a + 0.2, b - 0.2, 2.72, 3.36, 0, 0.05);
        for (const s of [a - 0.12, b - 0.1]) f.bar(G("tan"), s, s + 0.22, 0.45, 10.3, 0, 0.07, "bt");
        f.bar(G("tan"), a + 0.1, b - 0.1, 10.08, 10.3, 0, 0.07);
      }
      for (const [a, b] of ped) f.bar(G("cv-red"), a, b, 4.2, 9.8, 0, 0.04);
      // the shaft
      for (const [k, a, b] of list) {
        if (k === "t") { wall(f, brick, a, b, y5 - 1.6, y5 - 0.7); continue; }   // the corner towers stand here
        if (k === "p") { wall(f, brick, a, b, y5 - 1.6, P1); continue; }
        if (k === "w") { glazed(f, brick, a, b, y5 - 1.6, P1, range(5, 11).map((n) => { const c = (a + b) / 2; return [c - 0.85, c + 0.85, F(n) + 0.75, F(n) + 2.4, "bay"]; }), { sill: "tan" }); continue; }
        if (k === "b") {                                                      // a bay window: three faces standing 0.85 m proud, a band of glass on each floor
          const q = [f.pt(a), f.pt(a + 0.85, 0.82), f.pt(b - 0.85, 0.82), f.pt(b)], y0 = y5 - 1.0;
          wall(f, brick, a, b, y5 - 1.6, y0); plate("cv-brick", q, y0, [], true);
          for (let i = 0; i < 3; i++) {
            const g = frame(q[i], q[i + 1]); let y = y0;
            for (const n of range(5, 11)) {
              g.flat(G(brick), 0, g.L, y, F(n) + 0.62); pane(g, "bay", 0.02, g.L - 0.02, F(n) + 0.72, F(n) + 2.42, -0.04, i === 1 && g.L > 2 ? 2 : 1);
              g.flat(G("tan"), 0, g.L, F(n) + 0.62, F(n) + 0.72, 0.02); g.flat(G("white"), 0, g.L, F(n) + 2.42, F(n) + 2.56, 0.02); y = F(n) + 2.56;
            }
            g.flat(G(brick), 0, g.L, y, P1 - 0.12); g.bar(G("tan"), 0, g.L, P1 - 0.12, P1, -0.2, 0.05);
          }
          plate("roof-white", q, P1 - 0.35); continue;
        }
        // a column of balconies set into the wall, and the terrace that stands out at the 12th floor
        const D = -1.5; wall(f, brick, a, b, y5 - 1.6, y5 - 0.25);
        f.flat(G("recess"), a, b, y5, TERR, D);
        for (const [s, n] of [[a, f.t], [b, f.m]]) quad(G("recess"), f.at(s, y5, D), f.at(s, y5, 0), f.at(s, TERR, 0), f.at(s, TERR, D), n);
        for (const n of range(5, 12)) {
          const o = n === 12 ? 0.35 : 0.14, y = F(n);
          f.bar(G("white"), a, b, y - (n === 12 ? 0.42 : 0.24), y, D, o); if (n < 12) pane(f, "door", a + 0.5, a + 0.5 + Math.min(1.9, b - a - 0.9), y + 0.02, y + 2.2, D + 0.05);
          f.flat(G("rail"), a + 0.03, b - 0.03, y + 0.05, y + 1.0, o - 0.05); f.bar(G("cv-panel"), a, b, y + 0.98, y + 1.06, o - 0.1, o);
        }
      }
    };
    const E = E_(V0, V1, U), S = S_(0.05, U, V1), N = N_(0.05, U, V0), L = V1 - V0, W = U - 0.05;
    const e = (v) => V1 - v;                                                  // east front: s from the south corner
    front(E, [["t", 0, e(42.4)], ["w", e(42.4), e(39)], ["b", e(39), e(35.4)], ["p", e(35.4), e(34.7)], ["k", e(34.7), e(31.9)], ["p", e(31.9), e(31.2)], ["b", e(31.2), e(27.5)], ["p", e(27.5), e(26.9)], ["k", e(26.9), e(24.3)], ["p", e(24.3), e(23.3)],
      ["k", e(23.3), e(20.7)], ["p", e(20.7), e(20)], ["b", e(20), e(16.3)], ["p", e(16.3), e(15.6)], ["k", e(15.6), e(12.9)], ["p", e(12.9), e(12.3)], ["b", e(12.3), e(8.7)], ["w", e(8.7), e(4)], ["t", e(4), L]], L);
    const side = [["p", 0, 0.8], ["k", 0.8, 3.7], ["p", 3.7, 4.7], ["b", 4.7, 8.5], ["p", 8.5, 9.4], ["k", 9.4, 12], ["p", 12, 12.6], ["b", 12.6, 16.2], ["p", 16.2, 16.8], ["k", 16.8, 19.2], ["t", 19.2, W]];
    front(S, side, W, true); front(N, side.map(([k, a, b]) => [k, W - b, W - a]).reverse(), W);
    // the corner towers: glass and pale panels on eight floors, over the brick base
    for (const v of [0, 1]) {
      const m = (r) => (v ? r.map(([a, b]) => [a, V0 + V1 - b]).reverse() : r), q = m([[19.2, 0.1], [20.5, -0.7], [23.6, -0.7], [24.75, 0.45], [24.75, 3.1], [23.9, 4]]), y0 = F(5) - 0.75, yT = 37.4;
      const c0 = m([[19.2, 0.1], [23.9, 0.1], [23.9, 4]]), i0 = v ? [21.8, 42.4] : [21.8, 4];
      for (let i = 0; i < q.length - 1; i++) {
        const g = frame(q[i + 1], q[i]); let y = y0;
        for (const n of range(5, 12)) { g.flat(G("cv-panel"), 0, g.L, y, F(n) + 0.12); pane(g, "corner", 0, g.L, F(n) + 0.12, F(n) + 2.5, -0.03, g.L > 2.4 ? 2 : 1); y = F(n) + 2.5; }
        g.flat(G("cv-panel"), 0, g.L, y, yT); g.bar(G("white"), 0, g.L, y + 0.55, y + 0.62, 0, 0.04, "lr");
      }
      const back = v ? [[19.2, 46.7], [19.2, 43.6], [21.8, 43.6]] : [[21.8, 3.4], [19.2, 3.4], [19.2, 0.2]], ring = v ? [...q, ...[[21.8, 42.8], [19.2, 44.2]]] : [...q, ...[[21.8, 4], [19.2, 2.6]]];
      plate("cv-panel", q, y0, [], true); plate("roof-white", ring, yT - 0.4); parapet(ring, yT - 0.4, yT, 0.25, "cv-panel");
      const k = ring.length; for (const i of [k - 3, k - 2, k - 1]) { const a = ring[i], b = ring[(i + 1) % k]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]), g = frame(b, a); if (l > 0.1) g.flat(G("cv-brick"), 0, l, TERR, yT); }
    }
    // terraces over the 11th floor, and the two set-back floors in their tan grid
    const lower = [[0.05, 2.4], [21.8, 2.4], [21.8, 44.1], [0.05, 44.1], [0.05, 27.6], [8, 27.6], [8, 16], [0.05, 16]], upper = [[0.05, 4.2], [19.4, 4.2], [19.4, 42], [0.05, 42], [0.05, 27.6], [8, 27.6], [8, 16], [0.05, 16]];
    plate("paver", [[0.05, 0.1], [23.9, 0.1], [23.9, 46.8], [0.05, 46.8], [0.05, 44.1], [21.8, 44.1], [21.8, 2.4], [0.05, 2.4]], TERR + 0.02);
    plate("paver", [[0.05, 2.4], [21.8, 2.4], [21.8, 44.1], [0.05, 44.1], [0.05, 42], [19.4, 42], [19.4, 4.2], [0.05, 4.2]], F(13) + 0.02);
    for (const g of [E, S, N]) for (const [a, b] of [[0, g.L]]) g.flat(G("cv-brick"), 0, 0, 0, 0);
    const setback = (f, n, y1, door) => {
      const ws = []; let s = 1.3, i = 0; for (; s < f.L - 2.2; i++) { const w = i % 2 ? 2.35 : 1.5; ws.push([s, s + w, door && i % 2 === 0 ? F(n) + 0.05 : F(n) + 0.55, F(n) + 1.98, "bay", i % 2 ? 2 : 1]); s += w + 1.45; }
      glazed(f, "cv-grid", 0, f.L, F(n), y1, ws, { deep: 0.12, rev: "tan" }); f.bar(G("tan"), -0.05, f.L + 0.05, y1 - 0.14, y1 + 0.015, -0.3, 0.06);
    };
    setback(E_(4, 42.4, 21.8), 12, F(13) + 0.35, true); setback(S_(0.05, 19.2, 44.1), 12, F(13) + 0.35, true); setback(N_(0.05, 19.2, 2.4), 12, F(13) + 0.35, true);
    setback(E_(4.2, 42, 19.4), 13, TOP); setback(S_(0.05, 19.4, 42), 13, TOP); setback(N_(0.05, 19.4, 4.2), 13, TOP);
    parapet(upper, ROOF, TOP, 0.3, "tan"); plate("roof-dark", upper, ROOF);
    // west side, above 730 W. Randolph, and the light court: brick with a tan band at each floor
    const plain = (f, y0, n0, cols, nm = 13, top = TOP) => { glazed(f, "cv-brick", 0, f.L, y0, top, range(n0, nm).flatMap((n) => cols.map(([a, b]) => [a, b, F(n) + 0.7, F(n) + 2.15, "bay"])), { sill: "tan" }); for (const n of range(n0, nm)) f.bar(G("tan"), 0, f.L, F(n) - 0.1, F(n) + 0.08, 0, 0.03, "lr"); };
    plain(W_(4.2, 16, 0.05), 0, 10, [[1.2, 3.2], [5, 7], [8.8, 10.8]]); plain(W_(27.6, 42, 0.05), 0, 10, [[1.2, 3.2], [6, 8], [11, 13]]);
    for (const [v0, v1, y] of [[0.1, 2.4, TERR + 0.95], [2.4, 4.2, F(13) + 0.35], [42, 44.1, F(13) + 0.35], [44.1, 46.8, TERR + 0.95]]) W_(v0, v1, 0.05).flat(G("cv-brick"), 0, v1 - v0, 0, y);
    plain(W_(16, 27.6, 8), 11.9, 5, [[1.4, 3.1], [4.9, 6.7], [8.5, 10.2]]); plain(S_(0.05, 8, 16), 11.9, 5, [[2.6, 4.6]]); plain(N_(0.05, 8, 27.6), 11.9, 5, [[2.6, 4.6]]);
    plate("roof-gravel", rect(0.05, 8, 16, 27.6), 11.9);
    // roof: the brick penthouse, the cooling units on their racks, two white air handlers
    box(G("cv-red"), 8.2, 13, ROOF, 45, 15.3, 32); plate("roof-dark", rect(8.35, 12.85, 15.45, 31.85), 45.02); ringWall("tan", rect(8.15, 13.05, 15.25, 32.05), 44.8, 45.03);
    box(G("white"), 14.6, 17.2, ROOF, 42.6, 20.6, 26.4); box(G("unit"), 14.9, 16.9, 42.6, 43, 21, 24);
    const cu = []; for (const [a, b, v] of [[2, 11.4, 8.6], [2, 11.4, 11.4], [9.6, 17.6, 37.4], [9.6, 17.6, 39.4]]) for (let u = a; u < b; u += 1.15) cu.push([u, ROOF, v]); for (const u of [15.2, 17.6]) for (let v = 9; v < 40; v += 1.2) if (v < 17 || (v > 27.5 && v < 36.5)) cu.push([u, ROOF, v]); for (const u of [5.2, 6.8]) for (let v = 30.4; v < 38.6; v += 1.2) cu.push([u, ROOF, v]);
    inst("condensers", "unit", (T) => box(T, -0.38, 0.38, 0.25, 1.05, -0.38, 0.38), cu); inst("condenser-fans", "trim", (T) => box(T, -0.27, 0.27, 1.05, 1.08, -0.27, 0.27), cu);
    // hedge along the slope, just inside the lot, and terrace tables
    inst("terrace-tables", "wood", (T) => { box(T, -0.45, 0.45, 0.62, 0.7, -0.45, 0.45, ""); box(T, -0.06, 0.06, 0, 0.62, -0.06, 0.06, "yY"); for (const s of [-1, 1]) box(T, s * 0.85 - 0.22, s * 0.85 + 0.22, 0, 0.45, -0.22, 0.22); }, [[22.9, TERR + 0.02, 10], [22.9, TERR + 0.02, 18.2], [22.9, TERR + 0.02, 29], [22.9, TERR + 0.02, 37], [5.5, TERR + 0.02, 45.5], [13.8, TERR + 0.02, 45.5], [5.5, TERR + 0.02, 1.2], [13.8, TERR + 0.02, 1.2]]);
    inst("terrace-plants", "leaf", (T) => box(T, -0.55, 0.55, 0, 0.95, -0.22, 0.22), [[21.0, F(13) + 0.02, 12], [21.0, F(13) + 0.02, 22], [21.0, F(13) + 0.02, 33], [23.4, TERR + 0.02, 22], [23.4, TERR + 0.02, 25.4], [8.4, TERR + 0.02, 45.9], [16.4, TERR + 0.02, 45.9]]);
    // the entrance on Randolph St: a small canopy
    S.bar(G("trim"), 9.3, 12.1, 2.75, 3, 0, 0.9); inst("canopy-lights", "light", (T) => box(T, -0.1, 0.1, 0, 0.04, -0.1, 0.1, "Y"), [[9.9, 2.71, 47.2], [11.4, 2.71, 47.2]]);
  }

  // ================================================================ 730 W. Randolph
  {
    const R = 25.1, P = 26.2, f = S_(-12.05, -0.05, 46.8), b = "brick-old", F = [0, 4.7, 8.75, 12.8, 16.85, 20.95], bays = [0, 1, 2, 3].map((i) => 0.75 + i * 2.72);
    glazed(f, b, 0, f.L, 0, P, F.flatMap((y, n) => bays.map((s) => (n ? [s, s + 2.32, y + 0.75, y + 3.15, "loft"] : [s, s + 2.32, 0.5, 3.9, "shop"]))), { deep: 0.3, sill: "stone" });
    for (const [y, h, o] of [[4.15, 0.45, 0.16], [12.15, 0.3, 0.12], [16.35, 0.32, 0.14], [20.1, 0.16, 0.08], [24.35, 0.3, 0.16], [25.95, 0.27, 0.3]]) f.bar(G("stone"), 0, f.L, y, y + h, 0, o);
    for (const s of [0, 3.07 - 0.02, 5.79 - 0.02, 8.51 - 0.02, 11.6]) f.bar(G(b), s, s + 0.4, 4.6, 24.35, 0, 0.1, "bt");
    for (const s of bays) f.bar(G("brick-dark"), s + 0.15, s + 2.17, 24.75, 25.75, 0, 0.05);
    const n = N_(-12.05, -0.05, 0); glazed(n, "brick-side", 0, n.L, 0, P - 0.3, F.slice(1).flatMap((y) => [1.1, 4.1, 7.1, 9.6].map((s) => [s, s + 1.5, y + 0.9, y + 2.9, "loft"])), { deep: 0.2, sill: "stone" }); n.bar(G("trim"), 4.2, 7.4, 0, 3.4, 0, 0.05);
    W_(16, 27.6, -0.05); E_(16, 27.6, -0.05).flat(G("brick-side"), 0, 11.6, 11.9, P - 0.3);
    const ring = R730; W_(0, 46.8, -12.05).flat(G("brick-side"), 0, 46.8, 25, P - 0.3); E_(0, 4.2, -0.05).flat(G("brick-side"), 0, 4.2, 20, P - 0.3);
    parapet(ring, R, P - 0.3, 0.35, "stone", "roof-white"); plate("roof-white", ring, R);
    box(G("brick-side"), -7.7, -4.2, R, 29.3, 4.8, 8.5); plate("roof-white", rect(-7.6, -4.3, 4.9, 8.4), 29.32); box(G("unit"), -6.3, -5.5, 29.3, 29.9, 6.1, 6.9);
    const T = G("trim"); for (const [a, c, d, e] of [[-2.1, -1.95, 5, 35], [-5.5, -2, 41.2, 41.35], [-6, -2, 4, 4.15]]) box(T, a, c, R + 0.15, R + 0.32, d, e);
    box(G("unit"), -11, -9.4, R, 26.6, 22, 27); inst("roof-hatches", "trim", (q) => box(q, -0.3, 0.3, 0, 0.35, -0.3, 0.3), [[-7.6, R, 34.6], [-4.9, R, 34.6], [-7.2, R, 37.4], [-4.9, R, 37.4]]);
    box(G("wood"), -9, -7, R, 26.5, 41.6, 43); box(G("unit"), -11.2, -9.4, R, 26.7, 42.4, 45);
    inst("antennas", "white", (q) => { box(q, -0.05, 0.05, 0, 3.1, -0.05, 0.05); box(q, -0.16, 0.16, 1.2, 3, 0.06, 0.18, ""); }, [[-9.2, R, 1.6], [-8.4, R, 1.3], [-7.5, R, 1.3], [-8.6, R, 40.6], [-7.8, R, 40.6], [-6.3, R, 40.8]]);
  }

  // ================================================================ 732 W. Randolph
  {
    const P = 34.2, DECK = 33.3, H = 4.16, F = (n) => (n - 1) * H, f = S_(-24.15, -12.1, 46.8), b = "brick-new", w = 2.15, bays = [0, 1, 2, 3].map((i) => 0.78 + i * 2.78);
    // The front: floors in pairs, each pair of windows in one tall panel set back in two steps, its top corbelled
    const pan = [[0.35, F(2) + 0.35], [F(2) + 0.55, F(3) + 3.55], [F(4) + 0.55, F(5) + 3.55], [F(6) + 0.55, F(7) + 3.55], [F(8) + 0.55, F(8) + 3.85]];
    const G2 = [[0.35, F(2) - 0.55], [F(2) + 0.45, F(3) + 3.55], [F(4) + 0.45, F(5) + 3.55], [F(6) + 0.45, F(8) + 3.6]];
    wall(f, b, 0, f.L, 0, P, 0, bays.flatMap((s) => G2.map(([a, c]) => [s, s + w, a, c])), 0.45);
    for (const s of bays) for (const [i, [a, c]] of G2.entries()) {
      const fl = [[1], [2, 3], [4, 5], [6, 7, 8]][i], ws = fl.map((n) => (n === 1 ? [s + 0.06, s + w - 0.06, 0.5, F(2) - 0.75, "shop"] : [s + 0.18, s + w - 0.18, F(n) + 0.62, F(n) + 3.3, "loft"]));
      glazed(f, "brick-dark", s, s + w, a, c, ws, { o: -0.45, deep: 0.2, sill: i ? "stone" : null }); f.bar(G("brick-dark"), s, s + w, c - 0.22, c, -0.45, -0.15, "lrt");
    }
    f.bar(G("trim"), 0, f.L, F(2) - 0.5, F(2) - 0.22, 0, 0.3); f.bar(G("trim"), -0.04, f.L + 0.04, P - 0.12, P + 0.02, -0.3, 0.05);
    const west = W_(-0.5, 46.8, -24.15), ws = []; for (let i = 0; i < 14; i++) for (const n of range(3, 8)) ws.push([1.7 + i * 3.25, 2.95 + i * 3.25, F(n) + 0.75, F(n) + 3.15, "studio"]);
    for (const h of ws) h[4] = "loft"; glazed(west, b, 0, west.L, 0, P, ws, { deep: 0.25, sill: "stone" });
    const east = E_(-0.5, 46.8, -12.1), es = []; for (const s of [16, 17.6, 25, 26.6, 28.2, 36, 37.6]) for (const n of [7, 8]) es.push([s, s + 0.95, F(n) + (n === 7 ? 1.7 : 0.75), F(n) + 3.15, "loft"]);
    glazed(east, b, 0, east.L, 24.9, P, es, { deep: 0.2, sill: "stone" });
    const north = N_(-24.15, -12.1, -0.5); glazed(north, b, 0, north.L, 0, P, range(2, 8).flatMap((n) => [1.2, 4, 6.8, 9.3].map((s) => [s, s + 1.6, F(n) + 0.8, F(n) + 3.1, "loft"])), { deep: 0.22, sill: "stone" }); north.bar(G("trim"), 1.6, 6.2, 0, 3.9, 0, 0.05); north.bar(G("trim"), 8.6, 9.8, 0, 2.4, 0, 0.05);
    parapet(R732, DECK, P, 0.3, "trim", b); plate("paver-gray", R732, DECK);
    plate("roof-gravel", rect(-23.8, -12.5, 0, 12), DECK + 0.03); box(G("trim"), -23.85, -12.4, DECK, DECK + 1, 12, 12.12);
    // the metal-clad amenity floor, its glass toward the deck, the taller stair and elevator head
    const pr = [[-15.4, 12.3], [-12.45, 12.3], [-12.45, 40], [-19.2, 40], [-19.2, 17.5], [-15.4, 17.5]]; plate("roof-white", pr, 38.5); ringWall("metal-dark", pr, 36.4, 38.62); parapet(pr, 38.5, 38.62, 0.3, "trim");
    const pw = W_(17.5, 40, -19.2), ps = S_(-19.2, -12.45, 40); for (const [g, n] of [[pw, 9], [ps, 3]]) { pane(g, "loft", 0.2, g.L - 0.2, DECK, 36.4, -0.35, n); wall(g, "metal-dark", 0, g.L, DECK, 36.4, 0, [[0.2, g.L - 0.2, DECK, 36.4]], 0.35); }
    E_(12.3, 40, -12.45).flat(G("metal-dark"), 0, 27.7, DECK, 36.4); N_(-15.4, -12.45, 12.3).flat(G("metal-dark"), 0, 2.95, DECK, 36.4); W_(12.3, 17.5, -15.4).flat(G("metal-dark"), 0, 5.2, DECK, 36.4); N_(-19.2, -15.4, 17.5).flat(G("metal-dark"), 0, 3.8, DECK, 36.4);
    box(G("metal-dark"), -15.4, -12.5, 38.5, 39.9, 31.2, 37); plate("roof-white", rect(-15.3, -12.6, 31.3, 36.9), 39.92); box(G("unit"), -17, -15.4, 38.5, 39.7, 24, 26.6); box(G("unit"), -15.6, -14, 38.5, 39.3, 28, 30);
    box(G("unit"), -19.5, -15.6, DECK, 35.6, 1.4, 6.8); box(G("unit"), -20.6, -18.2, DECK, 34.9, 8.4, 10.2); inst("roof-fans", "trim", (T) => box(T, -0.6, 0.6, 0, 0.12, -0.6, 0.6), [[-18.6, 35.6, 2.7], [-18.6, 35.6, 4.6], [-16.8, 35.6, 2.7], [-16.8, 35.6, 4.6]]);
    const br = [range(0, 6).map((i) => [-22.1, DECK, 18.6 + i * 3.35])].flat();   // booths along the west edge
    inst("booths", "seat-blue", (T) => { for (const s of [-1, 1]) { box(T, -0.95, 0.95, 0, 0.45, s * 0.85 - 0.27, s * 0.85 + 0.27); box(T, -0.95, 0.95, 0.45, 0.95, s * 1.05 - 0.09, s * 1.05 + 0.09); } box(T, -0.95, 0.95, 0.68, 0.74, -0.35, 0.35, ""); }, [...br, [-21.9, DECK, 43.9, 0, 1.15], [-14.4, DECK, 43.9, 0, 1.15]]);
    inst("deck-plants", "seat-green", (T) => { box(T, -0.95, 0.95, 0, 0.55, -0.2, 0.2); }, br.map(([u, y, v]) => [u, y, v + 1.67])); inst("deck-leaves", "leaf", (T) => box(T, -0.85, 0.85, 0.55, 1, -0.24, 0.24, ""), br.map(([u, y, v]) => [u, y, v + 1.67]));
    inst("deck-umbrellas", "white", (T) => { box(T, -0.03, 0.03, 0, 2.3, -0.03, 0.03, "yY"); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, b2 = a + Math.PI / 4; const p = (t) => [Math.cos(t) * 1.2, 2.2, Math.sin(t) * 1.2]; quad(T, [0, 2.6, 0], p(a), p(b2), [0, 2.6, 0], [0, 1, 0]); quad(T, [0, 2.55, 0], p(a), p(b2), [0, 2.55, 0], [0, -1, 0]); } }, [[-18, DECK, 43.6], [-22.4, DECK, 14.4]]);
  }

  // ================================================================ Lake Street Studios
  {
    const FH = 3 * RW, F = (n) => Y2 + (n - 2) * FH, U0 = 2.75, U1 = 11.75, V0 = -58.1, V1 = -13.1, R = 30.35, P = 31.75, HI = 33.35, E = E_(V0, V1, U1), top = F(11);
    const w = (a, b, n, k = "studio") => (k === "small" ? [a, b, F(n) + 1.5, F(n) + 2.62, k] : [a, b, F(n) + 0.35, F(n) + 2.55, k]);
    // East wall: big windows with a vent panel below, small high ones, single framed ones in the blue shafts
    const ws = []; for (const n of range(2, 10)) {
      ws.push(w(0.35, 1.85, n), w(5.4, 7.1, n, "small"), w(8.35, 9.8, n), w(10.15, 11.75, n, "small"), w(13.6, 15.2, n, "small"), w(15.5, 16.95, n), w(18.1, 19.55, n, "small"), w(20, 21.42, n), w(21.6, 23.02, n), w(23.35, 24.85, n, "small"), w(25.85, 27.3, n));
      if (n > 2) ws.push(w(27.6, 29.1, n, "small"), w(31, 32.45, n, "small"), w(32.65, 34.05, n)); ws.push(w(34.95, 36.65, n, "small"));
    }
    ws.push([27.6, 34.05, F(2) + 0.35, F(2) + 2.55, "shop", 4]);
    const rec = 37.4, rec2 = 38.7;                                            // the copper-lined slot that splits off the north part
    glazed(E, "ls-east", 0, 30.4, Y2, P, ws.filter((h) => h[1] < 30.4), { deep: 0.12, rev: "white" });
    glazed(E, "ls-east", 30.4, rec, Y2, HI, [...ws.filter((h) => h[0] > 30.4), [30.7, 34.0, F(11) - 0.05, F(11) + 1.7, "shop", 2]], { deep: 0.12, rev: "white" });
    { const g = E; g.flat(G("copper"), rec, rec2, Y2, HI, -1.1); for (const [s, n] of [[rec, g.t], [rec2, g.m]]) quad(G("copper"), g.at(s, Y2, -1.1), g.at(s, Y2, 0), g.at(s, HI, 0), g.at(s, HI, -1.1), n); for (const n of range(2, 10)) pane(g, "loft", rec + 0.25, rec2 - 0.25, F(n) + 0.3, F(n) + 2.5, -1.05); }
    const nw = range(2, 10).flatMap((n) => [[39, 40.25, F(n) + 0.15, F(n) + 2.65, "studio"], w(43.3, 44.7, n)]); glazed(E, "white", rec2, E.L, Y2, HI, nw, { deep: 0.12 });
    for (const n of range(3, 11)) E.bar(G("cv-panel"), rec2, E.L, F(n) - 0.03, F(n), 0, 0.012, "lr");
    // the stair head at the south end, flush with the wall
    const sh = [6.1, U1, -21.1, -17.5], SH = 34.4; for (const [g, L] of [[E_(sh[2], sh[3], U1), 3.6]]) g.flat(G("lightblue"), 0, L, P, SH); S_(sh[0], sh[1], sh[3]).flat(G("lightblue"), 0, sh[1] - sh[0], R, SH); N_(sh[0], sh[1], sh[2]).flat(G("lightblue"), 0, sh[1] - sh[0], R, SH); W_(sh[2], sh[3], sh[0]).flat(G("white"), 0, 3.6, R, SH);
    plate("roof-white", rect(...sh), SH); S_(sh[0], sh[1], sh[3]).bar(G("navy"), 0.1, 5.5, 32.6, 33.5, 0, 0.03); W_(sh[2], sh[3], sh[0]).bar(G("trim"), 1.2, 2.2, R, R + 2.2, 0, 0.04); for (const q of [rect(...sh)]) ringWall("white", inset(q, -0.05), SH - 0.18, SH + 0.05), parapet(inset(q, -0.05), SH, SH + 0.05, 0.2, "white");
    // West wall, then the two ends: copper panels between white fins, one framed window a floor
    const We = W_(V0, V1, U0); We.flat(G("ls-west"), 0, 16.6, Y2, HI); We.flat(G("ls-west"), 16.6, We.L, Y2, P);
    for (const [f, hi] of [[S_(U0, U1, V1), P], [N_(U0, U1, V0), HI]]) {
      const so = hi === P, d = 0.75, a = so ? 1.5 : 2.6, b = so ? 7.3 : 8.6;   // the copper part's ends; the north end's window strip is on its left
      glazed(f, "copper", a, b, Y2, hi, range(2, 10).map((n) => { const c = so ? 4.1 : 5.6; return [c - 0.95, c + 0.95, F(n) + 1.1, F(n) + 2.25, "small"]; }), { deep: 0.1, rev: "white", o: so ? 0 : 0 });
      f.flat(G("white"), b, 9, Y2, hi, -d + 0.35); quad(G("copper"), f.at(b, Y2, -0.4), f.at(b, Y2, 0), f.at(b, hi, 0), f.at(b, hi, -0.4), f.t); quad(G("copper"), f.at(a, Y2, -d), f.at(a, Y2, 0), f.at(a, hi, 0), f.at(a, hi, -d), f.m);
      if (so) f.flat(G("white"), 0.25, a, Y2, hi, -d); else for (const n of range(2, 10)) { f.flat(G("white"), 0.25, a, F(n), F(n) + 0.4, -d); pane(f, "studio", 0.25, a, F(n) + 0.4, F(n) + 2.75, -d + 0.02, 2); f.flat(G("white"), 0.25, a, F(n) + 2.75, n < 10 ? F(n) + FH : hi, -d); }
      quad(G("white"), f.at(0.25, Y2, -d), f.at(0.25, Y2, 0), f.at(0.25, hi, 0), f.at(0.25, hi, -d), f.t); f.flat(G("white"), 0, 0.25, Y2, hi);   // the fin
    }
    // Ground floor: set back between blue columns, glazed at the Lake St end, a screened parking bay under the south end
    const g0 = rect(3.1, 10.6, -57, -13.9); plate("white", LSS, Y2, [], true); plate("concrete", LSS, 0.05);
    const ge = E_(-57, -13.9, 10.6), gn = N_(3.1, 10.6, -57), gs = S_(3.1, 10.6, -13.9), gw = W_(-57, -13.9, 3.1); gw.flat(G("concrete"), 0, gw.L, 0, Y2);
    glazed(ge, "white", 0, ge.L, 0, Y2, [...range(0, 5).map((i) => [16 + i * 3.1, 18.7 + i * 3.1, 0.7, 3.4, "shop", 2]), [36, 42.6, 0.9, 3.3, "shop", 3]], { deep: 0.1 }); for (const s of [1, 6.4]) ge.bar(G("garage"), s, s + 4.8, 0.2, 3.6, 0, 0.06);
    glazed(gn, "white", 0, gn.L, 0, Y2, [[0.5, 1.7, 0.09, 2.5, "shop"], [2.6, 6.4, 0.9, 3.4, "shop", 3]], { deep: 0.1 }); gn.bar(G("copper"), 6.5, 7.3, 0.9, 3.6, 0, 0.05); glazed(gs, "white", 0, gs.L, 0, Y2, [], {}); gs.bar(G("garage"), 1.2, 6.4, 0.2, 3.5, 0, 0.06);
    const bp = [[11.2, -57.5], [8, -57.6], [3.4, -57.6]]; for (let i = 0; i < 7; i++) bp.push([11.25, -51.5 + i * 6]); inst("blue-columns", "navy", (T) => box(T, -0.35, 0.35, 0, Y2, -0.35, 0.35, "yY"), bp.map(([u, v]) => [u, 0.02, v]));
    N_(U0, U1, V0).bar(G("white"), 0.3, 2.5, 3.0, 3.45, -1, 0.05);
    // Roofs: a terrace and planted beds, the taller north part with solar panels, a blue pergola between
    const lowR = rect(U0, U1, V0 + 16.6, V1), hiR = rect(U0, U1, V0, V0 + 16.6); parapet(lowR, R, P, 0.3, "white"); plate("roof-white", lowR, R); parapet(hiR, HI - 0.3, HI, 0.3, "white"); plate("roof-white", hiR, HI - 0.3); S_(U0, U1, V0 + 16.6).flat(G("lightblue"), 0, 9, R, HI);
    pane(S_(U0, U1, V0 + 16.6), "shop", 1, 6.4, R + 0.05, R + 2.5, 0.05, 3);
    plate("paver", rect(3.1, 8.7, -41.4, -21.6), R + 0.03); for (const r of [rect(9.6, 11.4, -38, -21.7), rect(6.4, 9.6, -31.4, -29.4), rect(6.4, 9.6, -26.9, -22.6), rect(3.2, 11.3, -17.2, -13.5), rect(3.2, 5.8, -21.2, -17.2)]) slab("sedum", r, R, R + 0.18, "white");
    const pg = G("navy"); for (const [u, v] of [[5, -41], [10.4, -41], [5, -36.8], [10.4, -36.8]]) box(pg, u - 0.12, u + 0.12, R, 33.2, v - 0.12, v + 0.12); for (const v of [-41, -36.8]) box(pg, 4.8, 10.6, 33.1, 33.35, v - 0.1, v + 0.1, ""); for (let u = 5; u <= 10.5; u += 0.6) box(pg, u - 0.05, u + 0.05, 33.35, 33.5, -41.3, -36.5, "");
    for (const v of [-55.6, -46.2]) { const T = G("solar"), a = [5, HI + 0.2, v + 1.9], b = [9.8, HI + 0.2, v + 1.9], c = [9.8, HI + 1.9, v - 0.9], d = [5, HI + 1.9, v - 0.9]; quad(T, a, b, c, d, [0, 0.8, 0.5]); quad(G("trim"), a, b, c, d, [0, -0.8, -0.5]); for (const u of [5.2, 7.4, 9.6]) box(G("unit"), u - 0.05, u + 0.05, HI - 0.3, HI + 1.8, v - 0.8, v - 0.7); }
    box(G("white"), 5.2, 10.4, HI - 0.3, HI + 0.7, -50.6, -48.6); inst("ls-vents", "unit", (T) => { box(T, -0.3, 0.3, 0, 0.55, -0.3, 0.3); }, [[4.1, HI - 0.3, -56.8], [4.2, HI - 0.3, -54], [10.8, HI - 0.3, -53.6], [4.4, HI - 0.3, -44], [8.9, R + 0.2, -30.5], [9, R + 0.2, -24.6], [9, R + 0.2, -36.6], [6.8, R + 0.2, -16], [9.6, R + 0.2, -16.2]]);
    inst("ls-chairs", "seat-blue", (T) => { box(T, -0.3, 0.3, 0.18, 0.36, -0.35, 0.35); box(T, -0.3, 0.3, 0.36, 0.95, -0.42, -0.32); }, [[4.6, R + 0.03, -33.5, 0.6], [5.4, R + 0.03, -35, 2.2], [4.6, R + 0.03, -27.4, 0.3], [7.4, R + 0.03, -28.1, -0.8]]);
  }

  // ================================================================ The Parker
  {
    const DK = 19, LOW = 15, TOPF = DK + 24 * FP, ROOF = 95, TOP = 96, SPLIT = -37.6;
    // the podium: garage panels over a set-back glass street level; the north part is a floor lower
    const south = S_(-40.7, 2.6, -13.3), westS = W_(-23.7, -13.3, -40.7), westN = W_(-57.6, -46.6, -40.7), north = N_(-40.7, 2.6, -57.6), G1 = 4.9;
    for (const [f, y] of [[south, DK], [westS, DK], [westN, LOW], [north, LOW]]) {
      f.flat(G("garage"), 0, f.L, G1, y - 0.5); f.bar(G("trim"), 0, f.L, y - 0.5, y - 0.3, 0, 0.08); f.flat(G("garage"), 0, f.L, y - 0.3, y); f.bar(G("trim"), 0, f.L, G1 - 0.15, G1 + 0.1, 0, 0.08);
      for (let s = 5.4; s < f.L - 1; s += 5.4) f.bar(G("trim"), s - 0.06, s + 0.06, G1 + 0.1, y - 0.5, 0, 0.07, "bt");
      const d = -1.6; pane(f, "shop", 0, f.L, 0.1, G1 - 0.15, d, Math.max(3, Math.round(f.L / 2.4)));
    }
    south.bar(G("garage"), 27, 34, 0.1, 4.4, -1.6, -1.5); south.bar(G("garage"), 38, 42.4, 0.1, 4.4, -1.6, -1.5); north.bar(G("garage"), 1, 8, 0.1, 4.4, -1.6, -1.5);
    plate("concrete", [[-42.7, -46.8], [-40.7, -46.8], [-40.7, -57.6], [2.6, -57.6], [2.6, -13.3], [-40.7, -13.3], [-40.7, -24], [-42.7, -24]], 0.05); plate("trim", POD, G1 - 0.15, [], true);
    E_(-57.6, -13.3, 2.6).flat(G("garage"), 0, 44.3, 0, LOW);
    const cols = []; for (let u = -39.6; u < 2; u += 5.4) cols.push([u, 0, -13.75], [u, 0, -57.15]); for (const v of [-45.5, -41.4, -37.4, -33.4, -29.4, -25.3]) cols.push([-42.2, 0, v]); for (const v of [-18.5, -52]) cols.push([-40.3, 0, v]);
    inst("columns", "concrete", (T) => { const p = (i) => [Math.cos(i * Math.PI / 5) * 0.42, Math.sin(i * Math.PI / 5) * 0.42]; for (let i = 0; i < 10; i++) { const [a, b] = p(i), [c, d] = p(i + 1); quad(T, [a, 0, b], [c, 0, d], [c, G1, d], [a, G1, b], [a + c, 0, b + d]); } }, cols);
    // the lobby under the tower's west end: glass, a wood ceiling, planters
    const lob = W_(-46.6, -23.7, -40.7); pane(lob, "shop", 0, lob.L, 0.1, G1 - 0.15, 0, 9); lob.flat(G("curtain"), 0, lob.L, G1 - 0.15, DK, 0); plate("wood", rect(-42.7, -40.7, -39, -31.8), G1 - 0.17, [], true); inst("planters", "soil", (T) => box(T, -0.5, 0.5, 0, 0.5, -0.5, 0.5), [[-42.1, 0.05, -44], [-42.1, 0.05, -35.4], [-42.1, 0.05, -27]]); inst("planter-plants", "leaf", (T) => box(T, -0.45, 0.45, 0.5, 1.05, -0.45, 0.45), [[-42.1, 0.05, -44], [-42.1, 0.05, -35.4], [-42.1, 0.05, -27]]);
    // the tower: one glass skin per panel's width, a thin ledge at each floor, balconies set into three slots from the 5th floor down
    const n = TOWER.length, slotTop = DK + 20 * FP; let run = 0;
    const inSlot = (a, b) => { const u = (a[0] + b[0]) / 2, v = (a[1] + b[1]) / 2; return Math.abs(u - TW) < 0.01 ? v > -39.7 && v < -32.6 : u > -13.4 && u < -5; };
    // the west end in panels too, so its slot can be cut
    const ring = [...TOWER], a0 = TOWER[n - 1], b0 = TOWER[0]; for (const v of [-44.6, -42.2, -39.6, -37.3, -35, -32.7, -30.4, -28.1, -25.8]) ring.push([TW, v]);
    const m = ring.length, inn = (p) => { const d = [p[0] + 24, p[1] - TV], l = Math.hypot(...d); return Math.abs(p[0] - TW) < 0.01 && Math.abs(p[1] - TV) < 11 ? [p[0] + 1.6, p[1]] : [p[0] - d[0] / l * 1.6, p[1] - d[1] / l * 1.6]; };
    for (let i = 0; i < m; i++) {
      const a = ring[i], b = ring[(i + 1) % m], f = frame(a, b), slot = inSlot(a, b), y0 = slot ? slotTop : LOW, U = (s, y) => [run + s, y];
      const skin = (g, p, q, y0, y1, k = "curtain") => g.flat(G(k), p, q, y0, y1, 0, [U(p, y0), U(q, y0), U(q, y1), U(p, y1)]);
      skin(f, 0, f.L, y0, TOPF); skin(f, 0, f.L, TOPF, TOP, "crown"); f.bar(G("trim"), 0, f.L, TOP - 0.1, TOP + 0.08, -0.3, 0.06, "lr");
      if (slot) {
        const g = frame(inn(a), inn(b)); skin(g, 0, g.L, DK, slotTop); f.flat(G("curtain"), 0, f.L, LOW, DK, 0);
        for (const [p, q, nb] of [[a, inn(a), ring[(i + m - 1) % m]], [b, inn(b), ring[(i + 2) % m]]]) if (!inSlot(...(p === a ? [nb, a] : [b, nb]))) { const d = p === a ? f.t : f.m; quad(G("garage"), [p[0], DK, p[1]], [q[0], DK, q[1]], [q[0], slotTop, q[1]], [p[0], slotTop, p[1]], d); }
        for (let k = 0; k <= 20; k++) { const y = DK + k * FP, r = [a, b, inn(b), inn(a)]; if (k) plate("paver-gray", r, y - 0.24, [], true); if (k < 20) { plate("paver-gray", r, y + 0.02); f.flat(G("railglass"), 0, f.L, y + 0.05, y + 1.05, -0.05); f.flat(G("trim"), 0, f.L, y - 0.24, y + 0.03, 0.01); } }
      }
      for (let k = 1; k <= 24; k++) if (!slot || k >= 20) f.bar(G("trim"), 0, f.L, DK + k * FP - 0.1, DK + k * FP + 0.06, 0, 0.09, "lr");
      run += f.L;
    }
    // the tower's roof: green roof with paths, the walled penthouse with its cooling tower, the round opening over the top terrace
    const ov = []; for (let i = 0; i < 24; i++) ov.push([-4.75 + Math.cos(i * Math.PI / 12) * 1.15, TV + Math.sin(i * Math.PI / 12) * 1.85]);
    const inner = inset(TOWER, 0.35); plate("white", TOWER, TOP, [inner]); ringWall("white", inner, ROOF, TOP, -1); plate("roof-white", inner, ROOF, [ov]); ringWall("concrete", ov, TOPF, ROOF, -1); plate("paver-gray", ov, TOPF + 0.4);
    const PH = rect(-39.3, -19.5, -39.6, -31.5); for (const r of [[[-41.2, -42.7], [-13, -42.7], [-13, -37], [-19.5, -37], [-19.5, -39.6], [-39.3, -39.6], [-39.3, -31.5], [-19.5, -31.5], [-19.5, -34.8], [-13, -34.8], [-13, -28.4], [-41.2, -28.4]]]) slab("sedum", r, ROOF, ROOF + 0.14, "white");
    ringWall("white", PH, ROOF, 97.6); const well = rect(-38.6, -28.5, -38.9, -32.2); plate("roof-white", PH, 97.6, [well]); ringWall("white", well, ROOF + 0.1, 97.6, -1); plate("roof-gravel", well, ROOF + 0.12);
    box(G("unit"), -35.8, -30.2, ROOF, 97.2, -37.4, -33.8); inst("fans", "trim", (T) => { for (let i = 0; i < 12; i++) { const p = (t, r) => [Math.cos(t) * r, 0, Math.sin(t) * r], a = i * Math.PI / 6; quad(T, [0, 0.05, 0], p(a, 1.15), p(a + 0.36, 1.15), [0, 0.05, 0], [0, 1, 0]); } }, [[-34.4, 97.24, -35.6], [-31.6, 97.24, -35.6]]);
    inst("tower-vents", "unit", (T) => box(T, -0.45, 0.45, 0, 0.8, -0.35, 0.35), [[-27.6, ROOF, -42.4], [-26, ROOF, -41.8], [-23.4, ROOF, -41.6], [-15.6, ROOF, -33.6], [-13.8, ROOF, -33.8], [-27.6, ROOF, -28.4], [-40.4, ROOF, -32.6], [-20.6, ROOF, -29, 0, 1.5], [-24.4, ROOF, -30]]);
    // the pool deck, south and east of the tower
    const dk = [[-40.7, -23.6], ...TOWER.filter(([u, v]) => u > -40.7 && v > SPLIT), [2.6, SPLIT], [2.6, -13.3], [-40.7, -13.3]];
    const wat = [-35.6, -21.9, -17.1, -14.7]; plate("paver", dk, DK, [rect(wat[0] - 0.3, wat[1] + 0.3, wat[2] - 0.3, wat[3] + 0.3)]);
    plate("white", rect(wat[0] - 0.3, wat[1] + 0.3, wat[2] - 0.3, wat[3] + 0.3), DK + 0.03, [rect(...wat)]); plate("water", rect(...wat), DK - 0.12); ringWall("white", rect(...wat), DK - 0.12, DK + 0.03, -1);
    for (const f of [south, westS]) { f.flat(G("railglass"), 0, f.L, DK, DK + 1.3, -0.1); f.bar(G("trim"), 0, f.L, DK + 1.28, DK + 1.34, -0.14, -0.06); f.bar(G("trim"), 0, f.L, DK - 0.02, DK + 0.12, -0.2, 0.02); }
    slab("lawn", [[-13.8, -22.6], [-5.6, -22.6], [-5.6, -15.8], [-14.2, -15.8]].map(([u, v]) => [u + 6.6, v]), DK, DK + 0.12, "concrete"); slab("lawn", rect(-1.6, 1.2, -30.6, -24.8), DK, DK + 0.12, "concrete");
    const trellis = (u0, u1, v0, v1) => { const T = G("wood"); for (const u of [u0 + 0.2, u1 - 0.2]) for (const v of [v0 + 0.3, v1 - 0.3]) box(T, u - 0.08, u + 0.08, DK, DK + 2.7, v - 0.08, v + 0.08); for (const v of [v0 + 0.3, v1 - 0.3]) box(T, u0, u1, DK + 2.7, DK + 2.9, v - 0.06, v + 0.06, ""); for (let u = u0 + 0.1; u < u1; u += 0.42) box(T, u - 0.05, u + 0.05, DK + 2.9, DK + 3.05, v0, v1, ""); };
    trellis(-7.2, 0.4, -15.2, -13.8 + 0.1); trellis(-40, -37, -21, -14.6);
    const beds = [rect(-13.6, -11, -17.8, -14.6), rect(-37, -36.4, -22, -14.6), rect(1.4, 2.3, -36, -14)]; for (const r of beds) slab("soil", r, DK, DK + 0.55, "concrete");
    const bush = (T) => { const r = [[0.55, 0], [0.95, 0.55], [0.8, 1.15], [0, 1.6]]; for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const p = (k, t) => { const a = t * Math.PI * 2 / 7; return [Math.cos(a) * r[k][0], r[k][1], Math.sin(a) * r[k][0]]; }; quad(T, p(j, i), p(j, i + 1), p(j + 1, i + 1), p(j + 1, i), [p(j, i)[0] + p(j, i + 1)[0], 0.2 + j * 0.3, p(j, i)[2] + p(j, i + 1)[2]]); } };
    const bs = [], br = rng(55); for (const [u, v] of [[-13, -17], [-11.7, -16.7], [-12.8, -15.5], [-11.6, -15.2]]) bs.push([u, DK + 0.5, v, br() * 6, 1.15 + br() * 0.4]); for (let v = -21.4; v < -15; v += 1.3) bs.push([-36.7, DK + 0.4, v, br() * 6, 0.55]); for (let v = -35; v < -14.4; v += 1.35) bs.push([1.85, DK + 0.4, v, br() * 6, 0.6]);
    for (const [u, v, w] of [[-30, -23, 0], [-27, -23, 0], [-24, -23, 0], [-19.6, -23, 0]]) bs.push([u, DK, v + 0.3, br() * 6, 0.45]);
    // the lower north terraces: curved planted beds, lawn, private patios beside the tower
    const nd = [[-40.7, -57.6], [2.6, -57.6], [2.6, SPLIT], ...TOWER.filter(([u, v]) => u > -40.7 && v < SPLIT)]; plate("paver", nd, LOW);
    const curve = (o, u0, u1, k = 16) => Array.from({ length: k + 1 }, (_, i) => { const u = u0 + (u1 - u0) * i / k, t = Math.min(1, Math.max(0, (u - TM) / (TE + o - TM))); return [u, TV - (u > TM ? (HW + o) * Math.sqrt(1 - t * t) : HW + o)]; });
    slab("lawn", [...curve(6.2, -40.2, -1.2), [-1.2, -57], [-40.2, -57]], LOW, LOW + 0.3, "concrete"); slab("soil", [...curve(3.1, -37.5, 0.4), ...curve(5.6, -37.5, 1.5).reverse()], LOW, LOW + 0.5, "concrete");
    for (let u = -37; u < 0; u += 1.15) { const [, v] = curve(4.4, u, u, 1)[0]; bs.push([u, LOW + 0.45, v, br() * 6, 0.75 + br() * 0.3]); } for (let u = -35; u < -13; u += 6.6) slab("lawn", rect(u, u + 3, -49.6, -48), LOW, LOW + 0.12, "concrete");
    inst("bushes", "leaf", bush, bs); for (const f of [north, westN]) { f.bar(G("concrete"), -0.03, f.L + 0.03, LOW + 0.01, LOW + 0.9, -0.25, 0.03); }
    S_(-2.3, 2.6, SPLIT); N_(-2.3, 2.6, SPLIT).flat(G("concrete"), 0, 4.9, LOW, DK); N_(-2.3, 2.6, SPLIT).flat(G("railglass"), 0, 4.9, DK, DK + 1.1, -0.05);
    E_(SPLIT, -13.3, 2.6).flat(G("garage"), 0, SPLIT < -13.3 ? -13.3 - SPLIT : 0, LOW, DK);
    const lg = []; for (let i = 0; i < 9; i++) lg.push([-34.6 + i * 1.5, DK, -20]); inst("loungers", "unit", (T) => { box(T, -0.32, 0.32, 0.22, 0.34, -0.55, 0.9, ""); for (const v of [-0.4, 0.75]) box(T, -0.28, 0.28, 0, 0.22, v - 0.03, v + 0.03, "yY"); quad(T, [-0.32, 0.34, -0.55], [0.32, 0.34, -0.55], [0.32, 0.85, -1.05], [-0.32, 0.85, -1.05], [0, 0.7, 0.7]); quad(T, [-0.32, 0.34, -0.55], [0.32, 0.34, -0.55], [0.32, 0.85, -1.05], [-0.32, 0.85, -1.05], [0, -0.7, -0.7]); }, lg);
    inst("deck-seats", "white", (T) => { box(T, -0.35, 0.35, 0.12, 0.42, -0.35, 0.35); box(T, -0.35, 0.35, 0.42, 0.8, -0.35, -0.25); }, [-15.5, -4.4, -38.6].flatMap((u, i) => [0, 1, 2, 3, 4].map((k) => { const a = k * 1.2566, v = [-20.6, -17.6, -17.6][i]; return i === 1 ? [u - 1.8 + k * 1.1, DK, -14.4] : [u + Math.sin(a) * 1.35, DK, v + Math.cos(a) * 1.35, a + Math.PI]; })));
    inst("fire-tables", "concrete", (T) => { for (let i = 0; i < 12; i++) { const p = (k) => [Math.cos(k * Math.PI / 6) * 0.6, Math.sin(k * Math.PI / 6) * 0.6], [a, b] = p(i), [c, d] = p(i + 1); quad(T, [a, 0, b], [c, 0, d], [c, 0.4, d], [a, 0.4, b], [a + c, 0, b + d]); quad(T, [0, 0.4, 0], [a, 0.4, b], [c, 0.4, d], [0, 0.4, 0], [0, 1, 0]); } }, [[-15.5, DK, -20.6], [-38.6, DK, -17.6]]);
  }

  // ================================================================ one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T, true), M[name]); mesh.name = "randolph-lake-west-" + name; if (M[name].transparent) mesh.renderOrder = 2; group.add(mesh); tris += T.p.length / 9;
  }
  group.userData = { triangles: Math.round(tris), materials: Object.keys(B).length };
  return group;
}
