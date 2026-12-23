/*
 * Morgan Park Commons, 115th and Halsted Sts, Morgan Park, Chicago: the redevelopment of the 13-acre former Jewel-Osco site at the
 * intersection's north-west corner, for Chicago Cityscape's Real-Time Development Map. This site only.
 *
 * Planned Development 131, as approved: Plan Commission November 20, 2025; City Council December 10, 2025 (SO2024-0009537). Far South CDC
 * with DL3 Realty, and POAH for the first homes; architect Lamar Johnson Collaborative. Groundbreaking is announced for January 14, 2027.
 *
 *   PHASE 1, drawn in full: buildings A.1 (north) and A.2 (south) on Halsted St, 4 stories and 35 homes each; the new W 114th St,
 *     W 114th Pl and S Peoria St; the plazas; the stormwater basin and the open spaces along the Major Taylor Trail.
 *   LATER PHASES, plain blocks in one light color, since their design isn't settled: the performing arts and culinary center (lot C) and
 *     the homes on lots D and E (up to 174). `laterPhases: false` leaves them out: lawns, as the plan shows until they're built.
 *
 * Local metres: x east, y up, z south; y = 0 is the street. Drawn in feet in the site's own frame: x east from the Halsted St lot line,
 * z south from 115th St's lot line, turned 1.4 degrees with Halsted St. P(w, n) is w feet west and n feet north along the lot lines.
 *
 *   MEASURED OR PRINTED
 *   - Place: Cook County's 2025 parcels 25-20-226-018 and -020, from their south-east corner.
 *   - Lots and streets: the ordinance's subarea map (lots 263.45, 268.12, 419.4, 162 ft and so on; 66 ft streets).
 *   - Buildings: 192 ft long, floors 15 ft then 10 ft 8 in, 51 ft 8 in to the top, brick corner 27 ft 8 in.
 *   SCALED, about 0.5 ft either way: every window, pier, shopfront, canopy and brick block, from the ordinance's four elevations of each
 *     building (refs/facade.py, refs/facade.json); beds, walks and trees from its two subarea plans and the site plan, 1 to 5 ft.
 *   FROM THE RENDERINGS: colors, corrugated metal, slanted window reveals, the roofs, the brick paving.
 *   SCALED ROUGHLY (5 to 15 ft): the later blocks' outlines, from the architect's massing view (refs/blocks.py).
 *   ASSUMED: the later blocks' heights (36 ft; arts center 30 ft), the basin drawn as a shallow dip, small roof units, tree and plant species.
 *   The end walls' murals stand in for art that isn't chosen (mural: false leaves plain panels).
 *
 * Sources and notes: model-library/morgan-park-commons/morgan-park-commons.md
 *   One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px. Window bars and metal ribs are painted, so they
 *   blur with distance instead of shimmering.
 *
 *   import { buildMorganParkCommons, morganParkCommonsSite } from "./morgan-park-commons.js";
 *   scene.add(buildMorganParkCommons({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_SE = [-87.64233621, 41.68517711], TURN = Math.atan2(4.702, 191.98);      // the parcels' south-east corner; Halsted St's lean
export const MORGAN_PARK_COMMONS_CENTRE = [-87.6441, 41.68605];                    // the middle of the site
export const MORGAN_PARK_COMMONS_BBOX = [-87.64615, 41.6851, -87.64225, 41.687];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
const CT = Math.cos(TURN), ST = Math.sin(TURN), SKEW = 0.00709;                    // 115th St isn't quite square to Halsted St
const O = [(LOT_SE[0] - MORGAN_PARK_COMMONS_CENTRE[0]) * KX(MORGAN_PARK_COMMONS_CENTRE[1]), (MORGAN_PARK_COMMONS_CENTRE[1] - LOT_SE[1]) * KY];
const P = (w, n) => [-w, -(n + SKEW * w)];                                         // feet along the lot lines to the site's frame [x, z]
const toXZ = ([x, z]) => [O[0] + (x * CT + z * ST) * FT, O[1] + (-x * ST + z * CT) * FT];

const RING = [[0, 0], [776, 0], [1012, 663], [609, 664.5], [608, 631], [0, 630]];   // the parcels' outline, (w, n)
// The site, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function morganParkCommonsSite(origin = MORGAN_PARK_COMMONS_CENTRE) {
  const cx = (MORGAN_PARK_COMMONS_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - MORGAN_PARK_COMMONS_CENTRE[1]) * KY;
  return [[...RING, RING[0]].flatMap((p) => { const [x, z] = toXZ(P(...p)); return [x + cx, z + cz]; })];
}
export const morganParkCommonsBuildingFootprints = morganParkCommonsSite;          // the name the Development Map's list uses

// ---- phase 1's two buildings, read off the elevations: tenths of a scanned foot, K of them to a real one
const K = 1.05, LEN = 179.5 * K;                                                   // the metal walls' length
const F = [0, 0, 15, 25.67, 36.33];                                                // F[n] is the nth floor
const SOFFIT = 12.4, PAR = 50.5, OVER = 51.67;                                     // the metal's bottom edge, the parapet, the elevator overrun
// Metal wall windows, "glass from-to[recess from-to]", left to right from outside; one side of each reveal is a slanted panel
const met = (s) => s.split(" ").filter(Boolean).map((w) => /^([\d.]+)-([\d.]+)\[([\d.]+)-([\d.]+)\]$/.exec(w).slice(1).map((v) => v * K));
const bri = (s) => s.split(" ").filter(Boolean).map((w) => w.split("-").map((v) => v * K));
const W1_24 = "33.4-37.4[32.2-40.6] 46.6-50.6[43.2-51.9] 60.6-64.7[57.4-66.1] 71.9-73.9[68.7-74.6] 77.7-79.7[77-83.6] 86.1-88.7[85.3-91.4] 94.6-96.7[94-100] 105.8-109.9[102.5-111.2] 115.1-119.3[114.5-122.5] 128.3-133.1[125-133.7] 136.9-139.1[136.3-142.3] 145.3-150.3[144.7-153.5]";
const A1 = {
  oz: -571.2, cw: [77.8, 92.7], over: [75.9, 94.1], retail: "S", base: [1.8, 27.3], entry: [92.7, 108, 101.9],
  metal: { 2: [[0, 27.3], [92.7, 108]], 3: [[0, 27.3], [92.7, 179.5]], 4: [[0, 77.8], [92.7, 179.5]] },
  east: {
    4: met("4.9-8.2[3.7-8.9] 12-14.1[11.3-17.3] 21.8-25.2[19.9-25.7] 28.1-31[27.6-36.4] 42.1-44[38.9-44.7] 49.7-53.7[46.5-55] 59-63.1[57.6-66.2] 72.1-74.2[68.8-74.8] 97.6-99.6[97-101.3] 106.4-108.3[103.1-109] 113-116.1[111.6-120.3] 124.2-128.3[122.9-131.6] 137.4-139.3[134.1-140] 143.2-148.1[142.6-151.4] 157.8-161.9[153.9-162.6] 168.5-172.5[165.3-174]"),
    3: met("3.5-5.7[3-8.9] 13.3-16.8[11.4-17.3] 20.4-22.6[20-25.8] 102.1-104.4[97.1-105.1] 109.2-113.4[107.5-114.8] 120.5-124.6[117.3-126] 129.1-131.2[128.4-134.4] 137.6-140.7[136.8-143.2] 146-148.1[145.4-148.6] 151.6-153.5[151-154.6] 160-164.2[159.1-165.9] 171.4-175.5[170.6-177]"),
    2: met("4.9-8.4[4.2-9] 12.1-14.2[11.5-17.4] 21.8-25.2[19.9-26] 98.5-102.5[97.2-105.5]") },
  brick: [
    { a: 27.3, b: 77.8, top: 36.7, floors: [2, 3], piers: [[27.3, 30.3], [43.5, 45.9], [59.5, 61.8], [75.3, 77.8]], win: bri("30.7-32.7 35.8-37.8 40.9-42.9 46.5-48.6 51.5-53.7 56.7-58.7 62.3-64.3 67.3-69.5 72.4-74.5") },
    { a: 108, b: 180.8, top: 27.67, floors: [2], piers: [[108, 110.8], [125.4, 128.2], [143, 145.8], [160.7, 163.2], [178, 180.8]], doors: [1], canopies: [1], win: bri("111.5-114.5 116.5-119.5 121.5-124.5 129-132.1 134-137 139-142.1 146.5-149.5 151.5-154.5 156.5-159.4 164-167 169-172 174-177") }],
  west: { 4: met(W1_24), 2: met(W1_24), 3: met("35.3-39.3[32-40.6] 44.7-48.7[43.2-52] 58.7-62.8[57.4-66.1] 71.9-73.9[68.7-74.4] 77.6-79.8[77-83.7] 88.8-90.9[85.5-91.4] 97.3-99.3[94.2-99.9] 105.8-110.6[102.4-111.2] 117-121.1[113.7-122.4] 125.6-130.5[125-133.8] 139.6-141.6[136.3-142.2] 148.1-152.2[144.7-153.5]") },
  towers: [{ a: 7.2, b: 31.8, win: { 2: "14.3-16.1 21.9-26.6", 3: "14.3-16.1 21.9-26.6", 4: "14.3-16.1 21.9-26.6" }, dock: [19, 27.7] }, { a: 161.8, b: 172.2, win: {} }],
  back: { door: [75.4, 86.6], doors: [[119.8, 125.7], [127.2, 133], [144.7, 150.4]] },
  brickEnd: { win: bri("3-5.7 8.3-10.8 13.4-16.1 19-21.8 24.6-27.5 30.3-33"), piers: [[0, 2.8], [16.2, 19.1], [33.2, 36]], canopy: 0 },
  endN: { 4: met("6.5-10.2[2.7-10.4] 14.9-17.6[14.9-19.2] 20.9-23[19.2-23.2]"), 3: met("2.9-4.7[2.9-6.8] 8.5-11.1[6.8-11.1] 17.9-22.3[14.8-23.3]") },
  endS: { 4: met("3.5-5.9[3.2-7.4] 9-11.3[7.4-11.7] 15.8-20.3[14.7-23.2]"), 3: met("4.3-8.9[3.2-11.7] 17.9-22.2[14.9-23.4]"), 2: met("6.3-10.6[3.2-11.7] 15.1-17.4[14.9-19] 20.7-23[19-23.2]") },
};
const A2 = {
  oz: -214.2, cw: [86.8, 101.7], over: [85.3, 103.6], retail: "N", base: [136.3, 178], entry: [71.9, 86.8, 73.2],
  metal: { 2: [[71.9, 86.8], [136.3, 179.5]], 3: [[0, 86.8], [136.3, 179.5]], 4: [[0, 86.8], [136.3, 179.5]] },
  east: {
    4: met("3.4-5.5[2.8-8.7] 14.6-18.7[11.3-20] 23.2-26.3[22.6-28.4] 32.4-36.6[31.8-39.7] 43.7-47.8[42.3-51.1] 55-59[53.5-62.2] 65.3-67.4[64.7-70.6] 74.7-78.8[73.3-81.9] 138.2-140.1[137.6-140.7] 143.9-147[143.3-149.2] 154.1-157.1[151.8-157.7] 161.7-165.8[160.3-169.1] 172.2-175.2[171.6-177.5]"),
    3: met("4.2-8.4[3.7-11.7] 14.7-17.7[14-20.1] 24-27.2[23.4-31.5] 37.1-39.1[34.5-40.4] 45.6-49.7[43.8-51.1] 56.8-60[53.6-62.5] 65.4-68.4[64.7-70.6] 76-80.4[73.7-81.7] 138.3-140.2[137.7-140.8] 144.8-147[144.1-149.3] 152.5-155.5[151.9-157.7] 164.5-167.7[160.8-169.1] 174.9-177[173.6-177.6]"),
    2: met("74.5-78.6[73.2-81.8] 138.4-140.3[137.8-140.9] 144-147.1[143.4-149.4] 154.3-157.4[152-158] 161.9-165.9[160.8-168.6] 172.3-175.4[171.7-177.7]") },
  brick: [
    { a: -1.3, b: 71.9, top: 27.67, floors: [2], piers: [[-1.3, 1.9], [17, 19.4], [34.5, 37], [52.1, 54.3], [69.2, 71.9]], doors: [2], canopies: [0, 2], win: bri("2.5-5.5 7.8-10.8 13-16.1 20-23 25.3-28.3 30.6-33.6 37.4-40.4 42.8-45.7 48.1-51.1 54.9-58 60.2-63.2 65.4-68.4") },
    { a: 101.7, b: 136.3, top: 51.2, floors: [2, 3, 4], piers: [[101.7, 104.7], [117.8, 120.4], [133.3, 136.3]], doors: [1], canopies: [1], win: bri("105-107 110.1-112.2 115.2-117.3 120.8-122.9 125.9-128 131.1-133") }],
  west: { 4: met("18.7-21.1[18.2-24.1] 28-32.1[26.6-35.4] 38.4-40.6[37.8-43.8] 47.7-51.8[46.4-55.1] 59.6-61.7[59-65] 72.2-74.2[68.9-74.7] 78.8-82.8[77.3-86] 91.6-93.8[88.7-94.5] 100.3-104.4[97-105.8] 113-115.1[109.7-115.6] 120.2-122.3[119.6-125.5] 131.4-133.4[128-134] 139.8-143.9[136.5-145.2]"),
    3: met("27.1-31.2[23.7-32.5] 38.4-40.5[35-41] 46.8-50.9[43.5-52.3] 58.1-60.2[54.9-60.8] 63.9-66[63.3-69.1] 76.5-80.6[73.3-82] 89.2-93.2[85.8-94.6] 97.6-99.8[97-103] 106.2-108.2[105.4-111.3] 117.3-121.4[114-122.7] 130-132[126.6-132.6] 138-142.1[136.6-145.3]"),
    2: met("20.5-22.5[17.6-23.1] 26.2-28.4[25.7-31.6] 34.7-37.1[34.1-40.2] 44-48.1[42.7-51.3] 54.4-56.6[53.9-59.8] 63.7-67.8[62.3-71] 75.6-77.6[74.9-80.9] 88.2-90.3[84.9-90.7] 93.8-98.3[93.3-102] 107.5-109.8[104.6-110.5] 116.3-120.4[113.1-121.8] 131.4-133.3[128.1-134] 139.8-143.9[136.5-145.3]") },
  towers: [{ a: 7.5, b: 17.4, win: { 2: "9.1-13.1", 3: "11.3-13.2", 4: "9.1-13.1" } }, { a: 147.6, b: 172.2, win: { 2: "152.8-157.5 163.2-165.1", 3: "152.8-157.5 163.2-165.1", 4: "152.8-157.5 163.2-165.1" }, dock: [153, 161.5] }],
  back: { door: [93, 103.1], doors: [[41, 46.8], [57, 62.8], [64, 70]] },
  brickEnd: { win: bri("2.5-5.2 7.8-10.4 12.8-15.4 18.5-21.2 23.8-26.4 29-31.7"), piers: [[0, 2.4], [15.7, 18.2], [32, 34.4]], canopy: 1 },
  endN: { 4: met("1.3-5.5[1.1-7] 11.8-16.7[9.1-17.4] 19.5-23.6[19.3-24.9]"), 3: met("2.2-7[1.1-9.6] 11.9-14.6[11.6-17.4] 20.7-24.9[19.4-25.1]"), 2: met("1.3-5.5[1.1-7] 11.8-16.7[9.1-17.4] 20-23.6[19.7-25]") },
  endS: { 4: met("3.4-5.5[3.2-7.3] 9.1-11.7[7.3-11.9] 16.2-21[15.8-23.7]"), 3: met("4.5-8.8[3.4-11.9] 19.1-23.5[15.5-23.7]") },
};

const rng = (seed) => () => {                                                 // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- geometry, in feet
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
let OFF = [0, 0, 0];                                                          // where the building being drawn stands
function quad(T, a, b, c, d, n, uvs) {                                        // a-b-c-d facing n; uvs default to feet on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0], v[2]];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [v[0] * tx + v[2] * tz, v[1]]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(vs[i][0] + OFF[0], vs[i][1] + OFF[1], vs[i][2] + OFF[2]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "") {                          // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function beam(T, a, b, w) {                                                   // a square-section member from a to b
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s = unit(cross(d, ref)), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (Q, i, j) => [0, 1, 2].map((k) => Q[k] + s[k] * i * w / 2 + u[k] * j * w / 2);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
}
// A wall's own frame from plan point a to b, left to right as seen from outside: at(s, y, out) is s feet along it, y up, `out` feet in front
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1], 0, d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o], t = [d[0], 0, d[1]], m = t.map((v) => -v);
  return { L, n, at, t, m,
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1) => {                                      // a box standing off the wall from o0 to o1
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m); quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]); quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]);
    } };
}
// An arc of plan points, in degrees from east, counter-clockwise as seen with north up; (w, n) coordinates
const arc = (w, n, r, a0, a1, k = 10, r2 = r) => Array.from({ length: k + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / k) * Math.PI / 180; return [w - r * Math.cos(a), n + r2 * Math.sin(a)]; });
// A smooth closed curve through points
const smooth = (r, k = 5) => r.flatMap((p1, i) => { const L = r.length, p0 = r[(i + L - 1) % L], p2 = r[(i + 1) % L], p3 = r[(i + 2) % L];
  return Array.from({ length: k }, (_, j) => { const t = j / k; return [0, 1].map((q) => 0.5 * (2 * p1[q] + (p2[q] - p0[q]) * t + (2 * p0[q] - 5 * p1[q] + 4 * p2[q] - p3[q]) * t * t + (3 * p1[q] - p0[q] - 3 * p2[q] + p3[q]) * t * t * t)); }); });

// parking: the two lots behind the buildings, their middle island and fence, and the arts center's lot, which the map leaves out.
// laterPhases: the pale blocks. mural: the stand-in art on the stair towers.
export function buildMorganParkCommons({ THREE, origin = MORGAN_PARK_COMMONS_CENTRE, parking = true, laterPhases = true, mural = true } = {}) {
  const group = new THREE.Group();
  group.name = "morgan-park-commons";
  group.position.set((MORGAN_PARK_COMMONS_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - MORGAN_PARK_COMMONS_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "morgan-park-commons-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  const canvasTex = (cw, ch, draw, w = 1, h = 1) => {                         // w and h: the feet it covers
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const FRAME = "#1b1c1e";
  const glassTex = canvasTex(1024, 256, (g) => {                              // 8 windows: a frame, sky fading to the room, some with shades
    const r = rng(115);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, k = 0.88 + r() * 0.24, v = g.createLinearGradient(0, 0, 0, 256), warm = i === 5;
      v.addColorStop(0, shade(0x8a9cae, k)); v.addColorStop(0.5, shade(0x66788a, k)); v.addColorStop(1, shade(warm ? 0x94785a : 0x4a5865, k));
      g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      const drop = [0, 0.4, 0, 0.65, 0.25, 0, 0.5, 0][i] * 256;
      if (drop) { g.fillStyle = "rgba(214,212,208,.6)"; g.fillRect(x, 0, 128, drop); }
      g.fillStyle = "rgba(214,226,238,.14)"; g.beginPath(); g.moveTo(x + 40, 0); g.lineTo(x + 90, 0); g.lineTo(x + 30, 256); g.lineTo(x, 256); g.lineTo(x, 130); g.fill();
      g.fillStyle = FRAME; g.fillRect(x, 0, 8, 256); g.fillRect(x + 120, 0, 8, 256); g.fillRect(x, 0, 128, 10); g.fillRect(x, 246, 128, 10);
    }
  });
  const shopTex = canvasTex(1024, 256, (g) => {                               // shop and lobby glass: 8 tall lights with a transom bar, a warm room behind
    const r = rng(41);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, "#8b98a3"); v.addColorStop(0.4, "#737b80"); v.addColorStop(0.75, "#6c6358"); v.addColorStop(1, "#4d4740");
      g.fillStyle = v; g.fillRect(x, 0, 128, 256); g.fillStyle = "#2c2e31"; g.fillRect(x, 0, 128, 54);                             // the louvered transom
      for (let j = 0; j < 3; j++) { g.fillStyle = `rgba(255,226,176,${0.25 + r() * 0.3})`; g.fillRect(x + 12 + r() * 90, 74 + r() * 40, 14, 5); }
      g.fillStyle = "rgba(200,214,226,.16)"; g.beginPath(); g.moveTo(x + 40, 62); g.lineTo(x + 90, 62); g.lineTo(x + 40, 256); g.lineTo(x, 256); g.lineTo(x, 140); g.fill();
      g.fillStyle = FRAME; g.fillRect(x, 0, 5, 256); g.fillRect(x + 123, 0, 5, 256); g.fillRect(x, 0, 128, 6); g.fillRect(x, 54, 128, 7); g.fillRect(x, 248, 128, 8);
    }
  });
  const curtainTex = canvasTex(256, 256, (g) => {                             // the lobby and stair glass: one floor by two lights, a spandrel at the slab
    for (let i = 0; i < 2; i++) {
      const v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, i ? "#8397a8" : "#7a8fa1"); v.addColorStop(1, i ? "#5c6d7c" : "#667888");
      g.fillStyle = v; g.fillRect(i * 128, 0, 128, 256); g.fillStyle = "rgba(38,42,47,.55)"; g.fillRect(i * 128, 166, 128, 90);
    }
    g.fillStyle = FRAME; for (const x of [0, 128]) g.fillRect(x, 0, 7, 256); for (const y of [0, 166]) g.fillRect(0, y, 256, 7);
  }, 7.8, 10.67);
  const ribTex = (hex, seed) => canvasTex(512, 256, (g) => {                  // corrugated metal: a rib every 8 in, panel joints 16 ft apart
    const r = rng(seed); for (let i = 0; i < 24; i++) { const x = i * 512 / 24, k = 0.97 + r() * 0.06, v = g.createLinearGradient(x, 0, x + 21.4, 0);
      v.addColorStop(0, shade(hex, 0.72 * k)); v.addColorStop(0.3, shade(hex, 1.12 * k)); v.addColorStop(0.7, shade(hex, 1.12 * k)); v.addColorStop(1, shade(hex, 0.72 * k)); g.fillStyle = v; g.fillRect(x, 0, 22, 256); }
    g.fillStyle = shade(hex, 0.62); g.fillRect(0, 0, 2, 256);
  }, 16, 8);
  const brickTex = (hex, seed, vary, joint = 0.72) => canvasTex(512, 512, (g) => {   // 9 by 27 bricks to a 6 ft tile
    const r = rng(seed); g.fillStyle = shade(hex, joint); g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 27; j++) for (let i = -1; i < 9; i++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 56.89 + (j % 2) * 28.4 + 1, j * 18.96 + 1.5, 55, 16); }
  }, 6, 6);
  const speckle = (hex, seed, w, joint = 0, vary = 0.2) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 900; i++) { g.fillStyle = shade(hex, 1 - vary / 2 + r() * vary); g.fillRect(r() * 256, r() * 256, 4, 4); }
    if (joint) { g.fillStyle = shade(hex, 0.8); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const muralTex = canvasTex(256, 768, (g) => {                               // a stand-in for art that isn't chosen: plain black, white and gold shapes
    const r = rng(9); g.fillStyle = "#d9d8d4"; g.fillRect(0, 0, 256, 768);
    g.fillStyle = "#1c1a19"; g.fillRect(200, 0, 56, 768); g.beginPath(); g.moveTo(0, 330); g.lineTo(200, 560); g.lineTo(0, 768); g.fill();
    g.fillStyle = "#c98d2b"; g.beginPath(); g.moveTo(0, 150); g.lineTo(200, 110); g.lineTo(200, 420); g.lineTo(0, 240); g.fill();
    g.fillStyle = "#1c1a19"; g.beginPath(); g.arc(120, 560, 86, 0, 7); g.fill(); g.fillStyle = "#e6e5e1"; for (let i = 0; i < 6; i++) g.fillRect(44, 492 + i * 26, 152, 11);
    g.fillStyle = "rgba(28,26,25,.5)"; for (let i = 0; i < 120; i++) g.fillRect(r() * 200, r() * 330, 1 + r() * 4, 1 + r() * 4);
  });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 }, glow = (t, k) => ({ roughness: 0.5, metalness: 0.05, ...(t ? { emissive: 0xffffff, emissiveMap: t, emissiveIntensity: k } : {}) });
  mat("glass", 0x66788a, glassTex, glow(glassTex, 0.15)); mat("shop", 0x6b6b6a, shopTex, glow(shopTex, 0.25)); mat("curtain", 0x66788a, curtainTex, glow(curtainTex, 0.15));
  mat("metal", 0xb2b7ba, ribTex(0xb2b7ba, 5), metal); mat("reveal", 0xa0a5a8, null, metal); mat("trim", 0x2b2c2f, null, metal); mat("canopy", 0xb5b98f, null, metal);
  mat("brick", 0x927f71, brickTex(0x927f71, 3, 0.3)); mat("cornice", 0x82705f); mat("brick-dark", 0x35302e, brickTex(0x35302e, 4, 0.2, 0.8));
  mat("roof", 0xe6e5e1, speckle(0xe6e5e1, 4, 12, 0, 0.05)); mat("coping", 0xb9bdc0, null, metal); mat("soffit", 0x9a9c9d); mat("unit", 0xa9adae, null, metal);
  mat("later", 0xefece2, null, { roughness: 0.95 }); mat("asphalt", 0x737272, speckle(0x737272, 17, 10, 0, 0.12)); mat("paint", 0xe9e7df);
  mat("walk", 0xc9c5ba, speckle(0xc9c5ba, 7, 5, 1, 0.08)); mat("curb", 0xb3afa5); mat("paver", 0xb3856b, brickTex(0xb3856b, 12, 0.24, 0.85));
  mat("lawn", 0x7f9c52, speckle(0x7f9c52, 16, 24)); mat("meadow", 0x5f8246, speckle(0x5f8246, 18, 18, 0, 0.3)); mat("knoll", 0x94a857, speckle(0x94a857, 19, 18)); mat("bed", 0x6c7a45, speckle(0x6c7a45, 20, 5, 0, 0.6));
  mat("wood", 0x9d7148); mat("bark", 0x5d4c3c);
  const leafy = { roughness: 1 };
  mat("leaf", 0x7c9a58, leafTex(0x7c9a58, 31), leafy); mat("needle", 0x587a4c, leafTex(0x587a4c, 32), leafy); mat("blossom", 0xd79aa8, leafTex(0xd79aa8, 33), leafy);
  mat("shrub", 0x8b9f62, leafTex(0x8b9f62, 34), leafy); mat("bloom", 0xa78fc0, leafTex(0xa78fc0, 35), leafy);
  if (mural) mat("mural", 0x8d8a84, muralTex);

  const B = {}, G = (m) => (B[m] ??= T0());
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p.map((v) => v * FT), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  const dummy = new THREE.Object3D();
  const inst = (name, m, T, places) => {                                      // one part repeated: [x, y, z, turn, scale, height scale]
    if (!places.length) return;
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0, k = 1, ky = k], i) => { dummy.scale.set(k, ky, k); dummy.position.set(x * FT, y * FT, z * FT); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = "morgan-park-commons-" + name; body.add(im);
  };
  const part = (draw) => { const T = T0(), o = OFF; OFF = [0, 0, 0]; draw(T); OFF = o; return T; };
  const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const ringWall = (m, ring, y0, y1, out = 1) => {                            // the upright faces round a plan outline [x, z], facing out (or in)
    const s = area(ring) > 0 ? out : -out;
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 0.01) quad(G(m), [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [(b[1] - a[1]) / l * s, 0, -(b[0] - a[0]) / l * s]); });
  };
  const plate = (m, ring, y, { t = 0, edge = m, holes = [], down = false } = {}) => {   // a level plate: its top (or underside), and its outer edge if t
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = [ring, ...holes].flat(), T = G(m);
    for (const f of THREE.ShapeUtils.triangulateShape(V(ring), holes.map(V))) {
      let [a, b, c] = f.map((i) => all[i]);
      if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) !== down) [b, c] = [c, b];
      for (const q of [a, b, c]) { T.p.push(q[0] + OFF[0], y + OFF[1], q[1] + OFF[2]); T.u.push(q[0], q[1]); }
    }
    if (t) ringWall(edge, ring, y - t, y);
  };
  const land = (m, ring, y, o = {}) => plate(m, ring.map((p) => P(...p)), y, { ...o, holes: (o.holes || []).map((h) => h.map((p) => P(...p))) });   // the same, from (w, n)
  const rect = (w0, w1, n0, n1) => [[w0, n0], [w1, n0], [w1, n1], [w0, n1]];

  // ---------------------------------------------------------------- phase 1's buildings
  const gr = rng(114);
  const wall = (f, m, s0, s1, y0, y1, o = 0, holes = [], deep = 0, edge = "trim") => {   // a stretch of wall with rectangular holes [s0, s1, y0, y1] and their reveals
    const hs = holes.filter((h) => h[1] > s0 && h[0] < s1), ys = [...new Set([y0, y1, ...hs.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) {
      const mid = (ys[i - 1] + ys[i]) / 2; let s = s0;
      for (const h of hs.filter((q) => q[2] < mid && q[3] > mid).sort((a, b) => a[0] - b[0])) { if (h[0] > s + 0.01) f.flat(G(m), s, h[0], ys[i - 1], ys[i], o); s = Math.max(s, h[1]); }
      if (s1 > s + 0.01) f.flat(G(m), s, s1, ys[i - 1], ys[i], o);
    }
    if (deep) for (const [a, b, c, d] of hs) reveal(f, a, b, a, b, c, d, o, deep, edge);
  };
  // The four sides of an opening [a, b] whose glass, `deep` feet in, runs only from g0 to g1: slanted sides where they differ
  const reveal = (f, a, b, g0, g1, c, d, o, deep, side) => {
    const q = (m, p, n) => quad(G(m), ...p, n), i = o - deep, wide = (u, v) => (Math.abs(u - v) > 0.9 ? "metal" : side);
    q(wide(a, g0), [f.at(a, c, o), f.at(g0, c, i), f.at(g0, d, i), f.at(a, d, o)], f.t.map((v, k) => v + f.n[k] * 0.5)); q(wide(b, g1), [f.at(b, c, o), f.at(g1, c, i), f.at(g1, d, i), f.at(b, d, o)], f.m.map((v, k) => v + f.n[k] * 0.5));
    q(side, [f.at(a, c, o), f.at(b, c, o), f.at(g1, c, i), f.at(g0, c, i)], [0, 1, 0]); q(side, [f.at(a, d, o), f.at(b, d, o), f.at(g1, d, i), f.at(g0, d, i)], [0, -1, 0]);
  };
  const light = (f, a, b, y0, y1, o, m = "glass") => { const c = Math.floor(gr() * 8), u0 = c / 8 + 0.0008, u1 = (c + 1) / 8 - 0.0008; f.flat(G(m), a, b, y0, y1, o, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); };
  const shop = (f, a, b, y0, y1, o, w = 5) => { const n = Math.max(1, Math.round((b - a) / w)), d = (b - a) / n; for (let i = 0; i < n; i++) light(f, a + i * d, a + (i + 1) * d, y0, y1, o, "shop"); };
  const door = (f, a, b, y1, o, leaves, glazed = true) => {                    // a door: frame, leaves, handles
    f.bar(G("trim"), a, b, 0.05, y1, o - 0.2, o + 0.08); const w = (b - a - 0.4) / leaves;
    for (let i = 0; i < leaves; i++) { const s = a + 0.2 + i * w; if (glazed) light(f, s + 0.3, s + w - 0.3, 0.9, y1 - 0.5, o + 0.14); f.bar(G("coping"), s + (i % 2 ? 0.35 : w - 0.5), s + (i % 2 ? 0.5 : w - 0.35), 2.9, 4.4, o + 0.15, o + 0.3); }
  };
  const sill = (n) => F[n] + (n === 4 ? 1.4 : 1.6), head = (n, tall) => F[n] + (tall && n === 4 ? 7.5 : 6.8);
  const metalFloor = (f, n, s0, s1, ws, tall) => {                             // one floor of corrugated metal with its slanted windows
    const lo = n === 2 ? SOFFIT : F[n], hi = n === 4 ? PAR - 0.4 : F[n + 1], y0 = sill(n), y1 = head(n, tall), mine = ws.filter((w) => w[2] >= s0 - 0.1 && w[3] <= s1 + 0.1);
    wall(f, "metal", s0, s1, lo, hi, 0, mine.map((w) => [w[2], w[3], y0, y1]));
    for (const [g0, g1, r0, r1] of mine) { reveal(f, r0, r1, g0, g1, y0, y1, 0, 1, "reveal"); light(f, g0, g1, y0, y1, -1); }
  };
  // A canopy: a thin plate hung on rods; `turn` carries it round the corner at its s1 end
  const canopy = (f, s0, s1, o, out = 5) => {
    f.bar(G("canopy"), s0, s1, 11.05, 11.6, o, o + out);
    const n = Math.max(2, Math.round((s1 - s0) / 5)); for (let i = 0; i < n; i++) { const s = s0 + (i + 0.5) * (s1 - s0) / n; beam(G("trim"), f.at(s, 11.6, o + out - 0.8), f.at(s, 15.6, o), 0.16); }
  };
  // A brick block on frame f from s = a to b, its face `o` feet in front of the frame: piers, a shopfront in each bay, windows above, a cornice
  const brickWall = (f, a, b, o, d) => {
    const ps = d.piers.map((p) => p.map((v) => v * K)), bays = ps.slice(1).map((p, i) => [ps[i][1], p[0]]);
    const holes = [...bays.map(([s, e]) => [s + 0.1, e - 0.1, 0.05, 12.7]), ...d.floors.flatMap((n) => d.win.map(([s, e]) => [s, e, sill(n) + 0.3, head(n, d.top > 45) + (d.top < 30 ? 0.9 : 0)]))];
    wall(f, "brick", a, b, 0, d.top - 1.3, o, holes, 0.7, "trim");
    for (const h of holes) if (h[2] > 1) { light(f, h[0], h[1], h[2], h[3], o - 0.7); f.bar(G("cornice"), h[0] - 0.2, h[1] + 0.2, h[2] - 0.45, h[2], o, o + 0.22); }
    bays.forEach(([s, e], i) => {
      if (!d.doors?.includes(i)) return shop(f, s + 0.1, e - 0.1, 0.05, 12.7, o - 0.7);
      const m = (s + e) / 2; shop(f, s + 0.1, m - 2, 0.05, 12.7, o - 0.7); shop(f, m + 2, e - 0.1, 0.05, 12.7, o - 0.7); light(f, m - 2, m + 2, 8.2, 12.7, o - 0.7, "shop"); door(f, m - 2, m + 2, 8.2, o - 0.7, 1);
    });
    for (const [s, e] of ps) { f.bar(G("brick"), s, e, 0, d.top - 1.3, o, o + 0.45); f.bar(G("trim"), (s + e) / 2 - 0.12, (s + e) / 2 + 0.12, 14.2, 15.8, o + 0.45, o + 0.75); }   // a wall lamp on each pier
    f.bar(G("cornice"), a - 0.45, b + 0.45, d.top - 1.3, d.top - 0.5, o - 0.3, o + 0.7); f.bar(G("cornice"), a - 0.8, b + 0.8, d.top - 0.5, d.top, o - 0.6, o + 1.05);
    return bays;
  };

  const building = (A) => {
    OFF = [-19.5, 0.8, A.oz];                                                 // the metal's east face is 19.5 ft from the Halsted lot line; x = 0 there, z = 0 at its north end
    const L = LEN, XM = -28.2, XL = -33, XW = -61.2, XT = -62, XG = -40;      // the east bar's back, the towers' inner edge, the west metal, the towers' backs, the ground floor's back wall
    const E = frame([0, L], [0, 0]), W = frame([XW, 0], [XW, L]), N = frame([0, 0], [XL, 0]), S = frame([XL, L], [0, L]);
    const [tn, ts] = A.towers.map((t) => [t.a * K, t.b * K]), NL = 4, k = (r) => r.map((v) => v * K);
    // Halsted St: the metal walls floor by floor, the lobby's glass, the brick blocks
    for (const n of [2, 3, 4]) for (const r of A.metal[n]) { const [s0, s1] = k(r); metalFloor(E, n, s0, s1, A.east[n], true); }
    const [c0, c1] = k(A.cw), [e0, e1] = k(A.entry), ed = A.entry[2] * K;
    E.flat(G("curtain"), c0, c1, 0.05, PAR - 0.3, -0.6);
    for (const [c, n] of [[c1 - 0.1, E.m], [c0 + 0.1, E.t]]) quad(G("metal"), E.at(c, SOFFIT, -0.6), E.at(c, SOFFIT), E.at(c, PAR - 0.45), E.at(c, PAR - 0.45, -0.6), n);
    shop(E, e0, ed, 0.05, SOFFIT, -1.2); shop(E, ed + 6, e1, 0.05, SOFFIT, -1.2, 9); light(E, ed, ed + 6, 8.4, SOFFIT, -1.2, "shop"); door(E, ed, ed + 6, 8.4, -1.2, 2);
    E.flat(G("curtain"), c0, c1, 0.05, SOFFIT, -0.55); canopy(E, Math.min(ed - 1, (c0 + c1) / 2), Math.max(ed + 7, (c0 + c1) / 2), -0.6, 7);
    quad(G("soffit"), E.at(e0, SOFFIT, 0), E.at(e1, SOFFIT, 0), E.at(e1, SOFFIT, -1.3), E.at(e0, SOFFIT, -1.3), [0, -1, 0]);
    for (const b of A.brick) {
      const [a, z] = k([b.a, b.b]), O3 = 2.95, end = b.b > 180 ? 1 : b.a < 0 ? -1 : 0;   // end: this block turns the building's north (1) or south (-1) corner
      const bays = brickWall(E, a, z, O3, b);
      for (const i of b.canopies || []) canopy(E, end < 0 && i === 0 ? a - 4 : bays[i][0] - 0.6, bays[i][1] + 0.6, O3 + 0.1);
      for (const [s, n] of [[a, E.m], [z, E.t]]) if (!(end > 0 && s === z) && !(end < 0 && s === a)) quad(G("brick"), E.at(s, 0, -1.2), E.at(s, 0, O3), E.at(s, b.top, O3), E.at(s, b.top, -1.2), n);
      const back = b.top > 45 ? -0.9 : 0; quad(G("roof"), E.at(a, b.top - 0.35, back), E.at(z, b.top - 0.35, back), E.at(z, b.top - 0.35, O3 - 0.5), E.at(a, b.top - 0.35, O3 - 0.5), [0, 1, 0]);
      if (b.top > 45) E.bar(G("cornice"), a, z, PAR - 1.3, b.top, -1, -0.3);
      if (end) {                                                              // the end face: brick from the corner to the stair tower
        const f = end > 0 ? frame([O3, -1.35], [-34.4, -1.35]) : frame([-34.4, L + 1.35], [O3, L + 1.35]), d = { ...A.brickEnd, top: b.top, floors: [2], doors: [A.brickEnd.canopy] };
        const bb = brickWall(f, 0, f.L, 0, d), c = bb[A.brickEnd.canopy]; canopy(f, end > 0 ? -5 : c[0] - 0.6, end > 0 ? c[1] + 0.6 : f.L + 5, 0.1);
        quad(G("roof"), f.at(0, b.top - 0.35, -1.4), f.at(f.L, b.top - 0.35, -1.4), f.at(f.L, b.top - 0.35, -0.4), f.at(0, b.top - 0.35, -0.4), [0, 1, 0]);
        quad(G("brick"), f.at(end > 0 ? f.L : 0, 0, 0), f.at(end > 0 ? f.L : 0, b.top, 0), f.at(end > 0 ? f.L : 0, b.top, -9), f.at(end > 0 ? f.L : 0, 0, -9), end > 0 ? f.t : f.m);
        quad(G("roof"), f.at(end > 0 ? f.L - 6.2 : 0, b.top - 0.4, -1.3), f.at(end > 0 ? f.L : 6.2, b.top - 0.4, -1.3), f.at(end > 0 ? f.L : 6.2, b.top - 0.4, -5.4), f.at(end > 0 ? f.L - 6.2 : 0, b.top - 0.4, -5.4), [0, 1, 0]);
      }
    }
    // The end walls of the east bar, and the retail or office end's glass, 1.5 ft behind the metal above it
    for (const [f, ws, north] of [[N, A.endN, true], [S, A.endS, false]]) for (const n of [2, 3, 4]) if (ws[n]) north ? metalFloor(f, n, 0, -XM, ws[n], true) : metalFloor(f, n, XM - XL, -XL, ws[n].map((w) => w.map((v) => v + XM - XL)), true);
    const north = A.retail === "N", zE = north ? 1.6 : L - 1.6, [b0, b1] = k(A.base), g = north ? frame([-1.5, zE], [XL, zE]) : frame([XL, zE], [-1.5, zE]);
    shop(E, north ? b0 : 1.6, north ? L - 1.6 : b1, 0.05, SOFFIT, -1.5); const gm = north ? 12 : g.L - 12;
    shop(g, 0, gm - 3, 0.05, SOFFIT, 0); shop(g, gm + 3, g.L, 0.05, SOFFIT, 0); light(g, gm - 3, gm + 3, 8.4, SOFFIT, 0, "shop"); door(g, gm - 3, gm + 3, 8.4, 0, 2);
    plate("soffit", north ? [[0, 0], [0, L - b0], [-1.6, L - b0], [-1.6, 1.7], [XM, 1.7], [XM, 0]] : [[0, L], [0, L - b1], [-1.6, L - b1], [-1.6, L - 1.7], [XM, L - 1.7], [XM, L]], SOFFIT, { down: true });
    if (north) { canopy(N, -5, 27, 0.05); canopy(E, L - 22, L, 0.05); } else canopy(S, -XL - 18, -XL, 0.05);
    // The glass at each end of the corridor, between the bar and the dark stair towers
    for (const [f, z, n, edge] of [[N, NL, -1, tn[0]], [S, L - NL, 1, L - ts[1]]]) {
      const q = frame(n < 0 ? [XM, z] : [XL, z], n < 0 ? [XL, z] : [XM, z]), zf = n < 0 ? 0 : L, zt = n < 0 ? tn[0] : ts[1]; q.flat(G("curtain"), 0, q.L, 0.05, PAR - 0.45);
      quad(G("metal"), [XM, 0, zf], [XM, 0, z], [XM, PAR - 0.4, z], [XM, PAR - 0.4, zf], [-1, 0, 0]); quad(G("brick-dark"), [XL, 0, z], [XL, 0, zt], [XL, PAR - 0.4, zt], [XL, PAR - 0.4, z], [-1, 0, 0]);
      // The tower's end wall: a tall stair window, a tall art panel, a door
      const t = n < 0 ? frame([XL, zt], [XT, zt]) : frame([XT, zt], [XL, zt]), sw = n < 0 ? [18.6, 26.2] : [2.8, 10.4], ar = n < 0 ? [3.8, 14.3] : [14.7, 25.2], dr = n < 0 ? [3.8, 7.2] : [21.8, 25.2];
      wall(t, "brick-dark", 0, t.L, 0, PAR - 0.4, 0, [[...sw, 3.9, 43.3], [...ar, 9.5, 43.3]], 0.5); t.flat(G("curtain"), sw[0], sw[1], 3.9, 43.3, -0.5); door(t, dr[0], dr[1], 7.3, 0, 1, false);
      t.flat(G(mural ? "mural" : "reveal"), ar[0], ar[1], 9.5, 43.3, -0.5, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    }
    // The back: metal floors carried over the parking between the two dark towers
    for (const n of [2, 3, 4]) metalFloor(W, n, tn[1], ts[0], A.west[n], false);
    A.towers.forEach((t, i) => {
      const [a, b] = k([t.a, t.b]), f = frame([XT, 0], [XT, L]), ws = [2, 3, 4].flatMap((n) => bri(t.win[n] || "").map(([p, q]) => [p, q, F[n] - 0.2, F[n] + 7.6])), dk = t.dock && k(t.dock);
      wall(f, "brick-dark", a, b, 0, PAR - 0.4, 0, [...ws, ...(dk ? [[dk[0], dk[1], 0.05, 9.3]] : [])], 0.5); for (const w of ws) light(f, ...w, -0.5); if (dk) f.flat(G("reveal"), dk[0], dk[1], 0.05, 9.3, -0.5);
      const inner = i ? a : b, d = i ? -1 : 1; quad(G("brick-dark"), [XT, 0, inner], [XG, 0, inner], [XG, SOFFIT, inner], [XT, SOFFIT, inner], [0, 0, d]); quad(G("brick-dark"), [XT, SOFFIT, inner], [XW, SOFFIT, inner], [XW, PAR - 0.45, inner], [XT, PAR - 0.45, inner], [0, 0, d]);
    });
    plate("soffit", [[XW, tn[1]], [XG, tn[1]], [XG, ts[0]], [XW, ts[0]]], SOFFIT, { down: true });
    const R = frame([XG, 0], [XG, L]), [d0, d1] = k(A.back.door); wall(R, "reveal", tn[1], ts[0], 0, SOFFIT, 0, [[d0, d1, 0.05, SOFFIT]]);
    shop(R, d0, d1, 8, SOFFIT, -0.05, 4); light(R, d0, d0 + 2.8, 0.05, 8, -0.05, "shop"); light(R, d1 - 2.8, d1, 0.05, 8, -0.05, "shop"); door(R, d0 + 2.8, d1 - 2.8, 8, -0.05, 2); for (const q of A.back.doors) door(R, ...k(q), 7.4, 0.05, 2, false);
    // The roof: white, behind a low parapet, with the elevator's overrun
    const ring = [[0, 0], [0, L], [XM, L], [XM, L - NL], [XL, L - NL], [XL, ts[1]], [XT, ts[1]], [XT, ts[0]], [XW, ts[0]], [XW, tn[1]], [XT, tn[1]], [XT, tn[0]], [XL, tn[0]], [XL, NL], [XM, NL], [XM, 0]];
    const s = area(ring) > 0 ? 1 : -1, inn = ring.map((p, i) => { const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length], e = unit([p[0] - a[0], p[1] - a[1], 0]), h = unit([b[0] - p[0], b[1] - p[1], 0]); return [p[0] + 0.6 * s * (-e[1] - h[1]), p[1] + 0.6 * s * (e[0] + h[0])]; });
    plate("roof", inn, PAR - 1.8); ringWall("roof", inn, PAR - 1.8, PAR, -1); plate("coping", ring, PAR, { holes: [inn] }); ringWall("coping", ring, PAR - 0.4, PAR);
    const [o0, o1] = k(A.over); box(G("roof"), -27, -8, PAR - 1.8, OVER, L - o1, L - o0, "y");
    box(G("unit"), -20, -14, PAR - 1.8, OVER - 0.3, 14, 18, "y"); for (let i = 0; i < 9; i++) box(G("unit"), -47, -44, PAR - 1.8, PAR + 0.9, 44 + i * 11.5, 47 + i * 11.5, "y");
    OFF = [0, 0, 0];
  };
  building(A1); building(A2);

  // ---------------------------------------------------------------- streets: asphalt a little below the curbs
  const ROAD = 0.3, CURB = 0.8, WALK = 1.0, RAD = 15;
  const street = (w0, w1, n0, n1) => land("asphalt", rect(w0, w1, n0, n1), ROAD);
  street(-12.7, 957, 612.6, 642.6); street(599, 629, -22, 612.6); street(106, 599, 285, 315);
  land("asphalt", arc(957, 627.6, 25, 90, 270, 16), ROAD);                     // 114th St's turnaround, by the trail
  // The corner squares under the rounded curbs
  for (const [w, n] of [[584, 270], [584, 315], [584, 597.6], [584, -22], [629, -22], [629, 597.6]]) land("asphalt", rect(w, w + RAD, n, n + RAD), ROAD);
  const paint = (w0, w1, n0, n1) => land("paint", rect(w0, w1, n0, n1), ROAD + 0.12);
  for (let w = 120; w < 575; w += 20) paint(w, w + 8, 299.7, 300.3);
  for (let n = 15; n < 580; n += 20) if (n < 262 || n > 330) paint(613.7, 614.3, n, n + 8);
  for (let i = 0; i < 7; i++) { for (const n of [264, 588, -19]) paint(601.5 + i * 4, 603.5 + i * 4, n, n + 9); for (const w of [576, 195]) paint(w, w + 8, 287.5 + i * 4, 289.5 + i * 4); paint(-4, 5, 614.6 + i * 4, 616.6 + i * 4); }

  // ---------------------------------------------------------------- land: lawns and paving up to the curbs, walks on top
  const curbed = (m, ring, o = {}) => land(m, ring, CURB, { t: CURB, edge: "curb", ...o });
  const cor = (w, n, a) => arc(w, n, RAD, a, a + 90, 6);                       // a rounded corner about (w, n), angles counter-clockwise from east
  const lawnE = (n0, n1, s, jog, end) => [...cor(584, n1 - RAD, 90), ...cor(584, n0 + RAD, 180), ...s, ...jog, ...end];
  curbed("lawn", lawnE(-22, 285, [[82, -10], [82, 0], [162, 0]], [[162, 76.5], [174.4, 76.5], [174.4, 198.6], [162, 198.6]], [[162, 263.45], [106, 263.45], [106, 285]]));   // lot D and its parkways
  curbed("lawn", lawnE(315, 612.6, [[106, 315], [106, 329.45], [162, 329.45]], [[162, 409.8], [174.4, 409.8], [174.4, 521.8], [162, 521.8]], [[162, 597.6], [82, 597.6], [82, 612.6]]));   // lot E
  curbed("walk", [...arc(2.3, 5, 15, 270, 360, 6), [-12.7, 277], [106, 277], [106, 263.45], [82, 263.45], [82, -10]]);   // round building A.2
  curbed("walk", [[-12.7, 316], ...arc(2.3, 597.6, 15, 0, 90, 6), [82, 612.6], [82, 329.45], [106, 329.45], [106, 316]]);   // round building A.1
  curbed("paver", [...arc(1, 296.5, 14, -90, 90, 8, 19.5), [106, 316], [106, 277]]);   // the gateway plaza where 114th Pl meets Halsted St
  // West of Peoria St: the open space, with the stormwater basin and the arts center's grounds
  const trail = (n) => 774 + (984.7 - 774) * n / 597.6 - 1, c6 = (l) => l.map(([x, y]) => [(1837 - x) / 1.765, (1222 - y) / 1.79]);   // c6: points read off the City deck's site plan
  const rim = smooth(c6([[215, 222], [330, 206], [480, 208], [562, 236], [610, 300], [616, 365], [590, 420], [520, 441], [380, 441], [246, 438], [224, 395], [194, 300]])), low = smooth(c6([[300, 296], [360, 291], [440, 291], [492, 294], [520, 322], [538, 348], [530, 358], [480, 358], [400, 358], [302, 357], [292, 340], [282, 318]]));
  const carPark = c6([[322, 500], [600, 494], [600, 556], [540, 556], [540, 600], [538, 792], [392, 792]]);
  curbed("lawn", [...arc(644, -7, RAD, 270, 360, 6), ...arc(644, 597.6, RAD, 0, 90, 6), [941, 612.6], [946, 605], [957, 601.5], [968, 605], [trail(612.6) - 2, 612.6], [trail(-22), -22]], { holes: [rim, carPark] });
  // The basin's slope and floor: rings between the outline and the inner line, a shallow dip (its real depth isn't published, and the map can't show ground below the street)
  { const at = (t) => rim.map((p, i) => [0, 1].map((q) => p[q] + (low[i][q] - p[q]) * t)), dep = (t) => CURB - 0.62 * (0.5 - 0.5 * Math.cos(Math.PI * t)), T = G("meadow"), C = P(...low.reduce((s, p) => [s[0] + p[0] / low.length, s[1] + p[1] / low.length], [0, 0]));
    const n3 = (a, b, c) => { let n = unit(cross(sub(b, a), sub(c, a))); return n[1] < 0; }, tri = (a, b, c) => { if (n3(a, b, c)) [b, c] = [c, b]; for (const v of [a, b, c]) { T.p.push(...v); T.u.push(v[0], v[2]); } };
    for (let j = 0; j < 5; j++) { const a = at(j / 5), b = at((j + 1) / 5), v = (r, i, t) => { const [x, z] = P(...r[i % r.length]); return [x, dep(t), z]; };
      for (let i = 0; i < a.length; i++) { const p = v(a, i, j / 5), q = v(a, i + 1, j / 5), r = v(b, i + 1, (j + 1) / 5), s = v(b, i, (j + 1) / 5); tri(p, q, r); tri(p, r, s); if (j === 4) tri(s, r, [C[0], dep(1), C[1]]); } } }
  const oval = (x, y, a, b) => c6(Array.from({ length: 28 }, (_, i) => [x + a * Math.cos(i * Math.PI / 14), y + b * Math.sin(i * Math.PI / 14)]));
  for (const o of [[475, 900, 84, 82], [545, 1083, 39, 24], [648, 957, 44, 30], [655, 1120, 32, 28]]) land("knoll", oval(...o), CURB + 0.2);
  // Walks
  const walk = (w0, w1, n0, n1) => land("walk", rect(w0, w1, n0, n1), WALK, { t: 0.2 });
  walk(106, 587.4, 264, 270); walk(106, 587.4, 323, 329); walk(581.4, 587.4, -2, 264); walk(581.4, 587.4, 329, 599); walk(82, 587.4, 599, 605); walk(82, 587.4, -9, -2);
  walk(640.5, 646.5, -2, 232); walk(640.5, 646.5, 367.2, 598); walk(640.5, 768, -9, -2); walk(640.5, 966, 598, 604);
  // The arts center's forecourt, in the same brick paving
  land("paver", c6([[570, 565], [700, 565], [735, 565], [735, 806], [540, 806], [540, 594], [570, 594]]), WALK, { t: 0.2 });

  // ---------------------------------------------------------------- planting beds and seats round the two buildings, from the subarea plans
  const pA = ([x, y]) => [(792 - y) / 3.775, 597.6 - (1258 - x) / 3.775], pB = ([x, y]) => [(810 - y) / 4.285, (x - 133) / 4.285];   // plan pixels to (w, n)
  const disc = (x, y, r, a0 = 0, a1 = 360, k = 24) => Array.from({ length: a1 - a0 < 360 ? k + 1 : k }, (_, i) => { const a = (a0 + (a1 - a0) * i / k) * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
  const bedsA = [[[527, 734], [745, 734], [826, 734], [812, 762], [788, 788], [592, 788], [556, 764]], [[874, 742], [940, 742], [926, 768], [904, 788], [874, 788]], [[992, 742], [1160, 742], [1160, 788], [992, 788]],
    [[1172, 612], [1190, 582], [1218, 566], [1254, 562], [1254, 740], [1228, 780], [1197, 788], [1197, 676], [1172, 670]], [[1136, 490], [1254, 490], [1246, 520], [1222, 541], [1190, 552], [1136, 554]], disc(433, 697, 46, 60, 300), disc(474, 764, 19), [[244, 490], ...disc(244, 490, 96, 0, 90, 10)], [...disc(244, 788, 110, -90, 0, 10), ...disc(244, 788, 74, -90, 0, 10).reverse()]];
  const bedsB = [[[240, 752], [418, 752], [418, 806], [240, 806]], [[466, 752], [564, 752], [564, 806], [516, 806], [486, 782]], [[620, 742], [798, 742], [798, 806], [620, 806]], disc(874, 768, 38), disc(1000, 722, 66, 0, 180, 14),
    [[137, 606], [200, 594], [226, 604], [226, 672], [200, 676], [200, 806], [162, 792], [137, 740]], [[137, 469], [262, 469], [262, 520], [238, 542], [200, 562], [152, 569], [137, 567]], [[1044, 466], [1200, 466], [1253, 446], [1253, 500], [1165, 549], [1105, 562], [1044, 555]], disc(1150, 643, 42, -60, 200), [...disc(1253, 806, 108, 180, 270, 10), ...disc(1253, 806, 64, 180, 270, 10).reverse()]];
  const shrubs = [], blooms = [], r7 = rng(7), inside = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  const bed = (ring, step = 4.2) => {                                          // a low curb round soil and ground cover, with shrubs and flowers scattered in it
    land("bed", ring, CURB + 0.6, { t: 0.6, edge: "curb" }); const ws = ring.map((p) => p[0]), ns = ring.map((p) => p[1]);
    for (let w = Math.min(...ws); w < Math.max(...ws); w += step) for (let n = Math.min(...ns); n < Math.max(...ns); n += step) { const q = [w + r7() * step, n + r7() * step]; if (!inside(q, ring) || r7() < 0.25) continue; const [x, z] = P(...q); (r7() < 0.24 ? blooms : shrubs).push([x, CURB + 0.5, z, r7() * 6, 0.65 + r7() * 0.6]); }
  };
  for (const b of bedsA) bed(b.map(pA)); for (const b of bedsB) bed(b.map(pB));
  // Brick paving where the plans show the lobby and corner plazas; the pergola's quarter ring by the retail space
  const deckA = [...disc(244, 490, 205, 8, 82, 14), ...disc(244, 490, 112, 8, 82, 14).reverse()].map(pA); land("paver", deckA, WALK, { t: 0.2 });
  { const pt = (r, a) => P(...pA([244 + r * Math.cos(a), 490 + r * Math.sin(a)])), up = (p, y) => [p[0], y, p[1]], rad = (d) => d * Math.PI / 180;
    for (const r of [122, 192]) for (let i = 0; i < 8; i++) { const a = pt(r, rad(12 + i * 9.4)), b = pt(r, rad(12 + (i + 1) * 9.4)); beam(G("wood"), up(a, 10), up(b, 10), 0.6); if (i % 2 === 0) beam(G("wood"), up(a, WALK), up(a, 10), 0.6); if (i === 7) beam(G("wood"), up(b, WALK), up(b, 10), 0.6); }
    for (let i = 0; i <= 26; i++) { const a = rad(12 + i * 75.2 / 26); beam(G("wood"), up(pt(116, a), 10.5), up(pt(198, a), 10.5), 0.32); } }
  // The low gateway walls the plan calls "gateway signage", facing each other across 114th Pl; no lettering is shown yet
  for (const [f, x, y, a0, a1] of [[pA, 244, 788, -58, -28], [pB, 1253, 806, 208, 238]]) { const r1 = disc(x, y, 95, a0, a1, 8), r0 = disc(x, y, 90, a0, a1, 8); land("canopy", [...r1, ...r0.reverse()].map(f), 4.2, { t: 3 }); }
  // Benches, the bus shelter, street tree beds
  const bench = (f, x, y, t) => { const [a, z] = P(...f([x, y])); return [a, CURB, z, t]; };
  inst("benches", "wood", part((T) => { box(T, -3.4, 3.4, 1.1, 1.5, -0.8, 0.8); box(T, -3, -2.3, 0, 1.1, -0.6, 0.6, "yY"); box(T, 2.3, 3, 0, 1.1, -0.6, 0.6, "yY"); }), [bench(pA, 447, 512, 0.9), bench(pA, 397, 678, -0.9), bench(pA, 1200, 717, 1.57), bench(pB, 239, 539, -0.5), bench(pB, 181, 607, -0.3), bench(pB, 1153, 546, -0.3), bench(pB, 1120, 633, -0.9)]);
  { const n0 = 172, n1 = 192, T = G("trim"); for (const n of [n0 + 1, (n0 + n1) / 2, n1 - 1]) { const [x, z] = P(-3, n); box(T, x - 0.2, x + 0.2, CURB, 9, z - 0.2, z + 0.2, "yY"); } const [x, z] = P(-6, n1), [, z0] = P(-6, n0); box(T, x - 4.5, x + 4, 9, 9.5, z, z0); const [bx, bz] = P(-3.4, (n0 + n1) / 2); box(G("wood"), bx, bx + 1.6, 2.2, 2.5, bz - 7, bz + 7); }
  const trees = [], firs = [], pinks = [], r5 = rng(5), tree = (w, n, k = 1, list = trees) => { const [x, z] = P(w, n); list.push([x, CURB, z, r5() * 6, k * (0.88 + r5() * 0.26)]); };
  for (const [f, spans, xs, y0, y1, q] of [[pA, [[322, 440], [505, 632], [690, 822], [880, 1012], [1068, 1200]], [332, 426, 520, 614, 709, 803, 897, 992, 1086, 1181], 815, 833, 824], [pB, [[232, 290], [347, 498], [563, 712], [1128, 1236]], [262, 369, 477, 585, 691, 1182], 838, 858, 848]]) {
    for (const [a, b] of spans) land("lawn", [[a, y0], [b, y0], [b, y1], [a, y1]].map(f), WALK, { t: 0.2 }); for (const x of xs) tree(...f([x, q]), 0.95);
  }
  // The planted strips at the two ends of each parking lot
  for (const [f, rs] of [[pA, [[[247, 320], [280, 320], [280, 482], [247, 482]], [[1220, 312], [1254, 312], [1254, 482], [1220, 482]]]], [pB, [[[137, 240], [161, 240], [161, 458], [137, 458]], [[1229, 262], [1253, 262], [1253, 436], [1229, 436]]]]]) for (const q of rs) land("lawn", q.map(f), CURB, { t: CURB, edge: "curb" });
  for (const q of [[255, 338], [255, 426], [300, 500], [1240, 328], [1240, 422]]) tree(...pA(q), 0.9); for (const q of [[148, 252], [146, 359], [150, 440], [238, 500], [1241, 276], [1241, 381], [1167, 476]]) tree(...pB(q), 0.9);

  // ---------------------------------------------------------------- trees from the site plan (its pixels), by street or park
  const row = (y, xs, k = 1) => xs.forEach((x) => tree(...c6([[x, y]])[0], k)), col = (x, ys, k = 1) => ys.forEach((y) => tree(...c6([[x, y]])[0], k)), spots = (list, k, to) => list.forEach((q) => tree(...c6([q])[0], k, to));
  row(131, [243, 293, 380, 425, 470, 512, 555, 595, 675, 805, 852, 900, 945, 988, 1030, 1075, 1115, 1160, 1205, 1245, 1290, 1335, 1380, 1428, 1470, 1510, 1550, 1610, 1655, 1700, 1745, 1790]);
  col(714, [190, 235, 280, 325, 370, 412, 455, 860, 900, 945, 990, 1035, 1080, 1105, 1150, 1185]); col(789, [188, 232, 278, 322, 365, 410, 456, 503, 550, 595, 810, 850, 895, 945, 988, 1030, 1080, 1125, 1170]);
  for (const y of [647, 723]) row(y, [850, 895, 940, 985, 1025, 1070, 1110, 1157, 1200, 1243, 1283, 1380, 1428, 1470, 1515]);
  row(478, [352, 400, 440, 487, 540, 590]); spots([[280, 490], [203, 172], [250, 176], [345, 186], [635, 396], [630, 446], [672, 895], [682, 940], [640, 965], [567, 1018], [598, 1040], [637, 1118], [593, 1163], [470, 1012], [690, 822], [530, 1205], [567, 1210], [608, 1210], [620, 545], [665, 545], [1690, 172], [1680, 600]], 0.95);
  spots([[1552, 180], [1552, 222], [1552, 264], [1555, 768], [1555, 810], [1555, 855]], 1, firs); spots([[1557, 535], [1557, 577], [1557, 620], [1557, 1112], [1557, 1155], [1557, 1196], [1610, 745], [1740, 752], [1690, 772], [1697, 1192], [1735, 1200]], 0.85);
  spots([[560, 163], [687, 163], [613, 232], [625, 290], [577, 860], [482, 1058], [480, 1118], [672, 1200], [430, 180], [683, 318], [400, 835], [565, 830], [613, 838], [452, 808]], 0.62, pinks);
  spots([[490, 184], [555, 208], [575, 216], [640, 285], [650, 305], [596, 950], [592, 995], [685, 1060], [688, 1130], [675, 1165]], 1, { push: ([x, y, z, r, k]) => { for (let i = 0; i < 3; i++) shrubs.push([x + i * 3 - 3, y - 0.3, z + (i % 2) * 3, r, k * 1.3]); } });

  // Foliage: bumpy balls with soft normals, so close up they read as leaves and from above as round crowns
  const ball = (T, cx, cy, cz, r, seed, det = 1, sy = 0.86) => {
    const g = new THREE.IcosahedronGeometry(1, det), p = g.getAttribute("position"), h = (x, y, z) => Math.sin(x * 5.1 + seed) * Math.sin(y * 4.7 + seed * 2) * Math.sin(z * 5.3 - seed); T.n ??= [];
    for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], k = r * (1 + 0.26 * h(...v)); T.p.push(cx + v[0] * k, cy + v[1] * k * sy, cz + v[2] * k); T.n.push(...unit([v[0], v[1] + 0.25, v[2]])); T.u.push(v[0] * 1.3 + v[2] * 0.9, v[1] * 1.3 + v[2] * 0.4); }
  };
  const stem = (r, h) => part((T) => { for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, b = a + Math.PI / 3; quad(T, [r * Math.cos(a), 0, r * Math.sin(a)], [r * Math.cos(b), 0, r * Math.sin(b)], [r * 0.6 * Math.cos(b), h, r * 0.6 * Math.sin(b)], [r * 0.6 * Math.cos(a), h, r * 0.6 * Math.sin(a)], [Math.cos(a + 0.52), 0, Math.sin(a + 0.52)]); } });
  inst("tree-leaves", "leaf", part((T) => { ball(T, 0, 19, 0, 8.6, 1); ball(T, 3.8, 14.5, 2.4, 6, 2); ball(T, -3.6, 15, -2.8, 6.2, 3); }), trees);
  inst("tree-trunks", "bark", stem(0.6, 13), trees);
  inst("fir-needles", "needle", part((T) => { for (const [y0, y1, r] of [[3, 13, 6.4], [9, 19, 5], [15, 26, 3.6]]) for (let i = 0; i < 10; i++) { const p = (k, q) => [q * r * Math.cos(k * Math.PI / 5), q ? y0 : y1, q * r * Math.sin(k * Math.PI / 5)], n = [Math.cos((i + 0.5) * Math.PI / 5), 0.5, Math.sin((i + 0.5) * Math.PI / 5)];
    quad(T, p(i, 1), p(i + 1, 1), p(i, 0), p(i, 0), n, [[i * 0.3, 0], [i * 0.3 + 0.3, 0], [i * 0.3 + 0.15, 1], [i * 0.3 + 0.15, 1]]); } }), firs);
  inst("fir-trunks", "bark", stem(0.6, 6), firs);
  inst("blossom", "blossom", part((T) => { ball(T, 0, 15, 0, 9, 7); ball(T, 4.5, 12, 3, 6, 8); ball(T, -4, 12, -3.4, 6.4, 9); }), pinks); inst("blossom-trunks", "bark", stem(0.7, 9), pinks);
  inst("shrubs", "shrub", part((T) => ball(T, 0, 0.9, 0, 1.75, 2, 1, 0.8)), shrubs); inst("flowers", "bloom", part((T) => ball(T, 0, 1.1, 0, 1.15, 6, 1, 1.2)), blooms);

  // ---------------------------------------------------------------- later phases: plain blocks, since only their rough places are known
  if (laterPhases) {
    const D = 0.8, block = (ring, h) => land("later", ring, h, { t: h - D }), b = (w0, w1, n0, n1, h = 36.8) => block(rect(w0, w1, n0, n1), h);
    b(188, 268, 14, 72); b(284, 384, 14, 72); block([[398, 14], [553, 14], [553, 150], [495, 150], [495, 72], [398, 72]], 36.8);                    // lot D, along 115th St and Peoria St
    b(188, 248, 187, 247); b(264, 352, 187, 247); b(368, 553, 187, 247);                                                                             // lot D, along 114th Pl
    b(188, 254, 346, 404); b(270, 430, 346, 404); block([[446, 346], [553, 346], [553, 480], [495, 480], [495, 404], [446, 404]], 36.8);             // lot E, along 114th Pl
    b(188, 254, 518, 578); b(270, 430, 518, 578); b(446, 553, 518, 578);                                                                             // lot E, along 114th St
    block([[735, 245], [735, 347], [668, 347], ...arc(706, 291, 38, 0, -90, 14, 46)], 30.8);                                                        // the arts center, lot C, with its round corner
  }

  if (parking) {                                                              // the parking lots, 81 spaces with those under the buildings, and the arts center's
    land("asphalt", rect(82, 162, 0.3, 263.1), ROAD); land("asphalt", rect(82, 162, 329.8, 597.3), ROAD); for (const n of [76.6, 409.9]) land("asphalt", rect(162, 174.4, n, n + (n < 100 ? 121.9 : 111.8)), ROAD); land("asphalt", carPark, ROAD);
    for (const [f, a, b, y0, y1] of [[pA, 368, 1130, 309, 394], [pB, 260, 1130, 258, 356]]) {
      land("lawn", [[a, y0], [b, y0], [b, y0 + 17], [a, y0 + 17]].map(f), CURB, { t: CURB, edge: "curb" });
      const q = (x, y) => { const [u, z] = P(...f([x, y])); return [u, 0, z]; }, A3 = q(a, y0 + 3), B3 = q(b, y0 + 3), T = G("trim");
      for (const h of [1.6, 6.6]) beam(T, [A3[0], h, A3[2]], [B3[0], h, B3[2]], 0.18); for (let i = 0; i <= 90; i++) { const x = A3[0] + (B3[0] - A3[0]) * i / 90, z = A3[2] + (B3[2] - A3[2]) * i / 90; box(T, x - 0.05, x + 0.05, 0.8, 6.8, z - 0.05, z + 0.05, "yY"); }
      for (let i = 0; i <= 22; i++) land("paint", [[a + 24 + i * (b - a - 48) / 22, y0 + 18], [a + 25.4 + i * (b - a - 48) / 22, y0 + 18], [a + 25.4 + i * (b - a - 48) / 22, y1], [a + 24 + i * (b - a - 48) / 22, y1]].map(f), ROAD + 0.12);
    }
  }

  for (const [m, T] of Object.entries(B)) { const g = new THREE.Mesh(geoOf(T), M[m]); g.name = "morgan-park-commons-" + m; body.add(g); }
  return group;
}
