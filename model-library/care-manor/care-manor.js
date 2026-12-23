/*
 * C.A.R.E. Manor, 4531 W. Washington Blvd, West Garfield Park, Chicago: the 3-story, U-shaped walk-up of 44 affordable homes at
 * the south-east corner of Washington Blvd and Kenton Ave, for Chicago Cityscape's Real-Time Development Map. This building and
 * its own site only.
 *
 * City permit 101045789 (November 13, 2025): 3 stories, 44 homes, 23 parking spaces, a passive play area. Architect Triad
 * Consortium, developer United for Better Living. Drawn FINISHED. Shape, floors, windows and stairs come from the drawings the
 * City Council adopted with the site's zoning (O2024-0014047, January 15, 2025: 3 stories, 44 homes, 21 spaces); colors, panels,
 * fences and the play area from the architect's renderings published in June 2026.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk. The building is drawn in feet in its lot's own frame: u east from
 * the lot's west line, v south from its Washington Blvd line, h up; the frame is turned 0.88 degree, along that line.
 *
 *   MEASURED OR PRINTED
 *   - Place: Cook County's 2025 parcels 16-10-330-002 to -008 (225 by 175 ft).
 *   - Printed: yards of 5 ft (north), 3 (south), 14.7 (east) and 7.1 (west); 19,146 sq ft a floor.
 *   SCALED (about 0.5 ft either way) from the plans and elevations: walls, windows, doors, panel bays, stairs, balconies; floors
 *     10 ft apart, roof 31.4 ft, parapet 33 ft, stair bays 34.6 ft. Walks, yards and trees from the site plan.
 *   FROM THE RENDERINGS: colors, which bays are orange or white, railings, fences, trash enclosures, the play area.
 *   ASSUMED: windows on the court side of the two wings (plans and one rendering, no elevation), curtains, roof fans' places,
 *     play equipment's exact shape, plant species.
 *
 * About 67,000 triangles, 28 materials (with the parking). Sources and notes: model-library/care-manor/care-manor.md
 *
 *   import { buildCareManor, careManorSite } from "./care-manor.js";
 *   scene.add(buildCareManor({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_NW = [-87.74002441, 41.88174889], TURN = 0.883 * Math.PI / 180;  // the lot's north-west corner; its north line's turn
export const CARE_MANOR_CENTRE = [-87.7396035, 41.8815136];                // the middle of the lot
export const CARE_MANOR_BBOX = [-87.74009, 41.88125, -87.73916, 41.88182]; // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Lot feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = [(LOT_NW[0] - CARE_MANOR_CENTRE[0]) * KX(CARE_MANOR_CENTRE[1]), (CARE_MANOR_CENTRE[1] - LOT_NW[1]) * KY];
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];
const LOT = [[0, 0], [225, 0], [225, 175], [0, 175]];

// The lot, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function careManorSite(origin = CARE_MANOR_CENTRE) {
  const cx = (CARE_MANOR_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - CARE_MANOR_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const careManorBuildingFootprints = careManorSite;                  // the name the Development Map's list uses

// ---- heights, feet
const F = [0, 0, 10, 20.1], ROOF = 31.4, PAR = 33, BAY = 34.6, STONE = 3.1, BOX = 8.8;   // F[n] is the nth floor; BOX, the panel bays' underside
const WIN = [[2, 7.8], [12.25, 18], [22.6, 28.3]];                          // each floor's windows, sill to head

// ---- the outside walls: side faced, wall's coordinate, from, to, then openings by floor: a list of [middle, kind]
//      kinds: w wide window, n narrow, d court double, D glazed entrance, P apartment door
const many = (s, k) => (s ? s.split(" ").map((c) => [+c, k]) : []);
const WALLS = [
  // north, Washington Blvd
  ["N", 8, 13.5, 40.4, [many("20.2 32.2", "w"), [], []]], ["N", 8, 48.8, 70.4, [many("54 62.4", "w"), many("53.6", "w"), many("53.6", "w")]],
  ["N", 8, 78.9, 123.3, [many("88.6 97.5 106.8 117", "w"), many("97.5 106.8", "w"), many("97.5 106.8", "w")]],
  ["N", 8, 132.5, 176.4, [many("141.6 150.4 159.8 168.5", "w"), many("150.4 159.8", "w"), many("150.4 159.8", "w")]], ["N", 8, 184.7, 210.3, [many("193.5 205.2", "w"), [], []]],
  // west, Kenton Ave
  ["W", 13.5, 8, 23.5, [many("18.2", "w"), [], []]], ["W", 12.8, 23.5, 50, [many("31.5 47", "w"), many("31.5 46.6", "w"), many("31.5 46.6", "w")]], ["W", 11.3, 50, 62, [[], many("57.3", "w"), many("57.3", "w")]],
  ["W", 9.9, 62, 85.5, [many("83", "P"), [...many("68.7", "w"), ...many("83.7", "n")], [...many("68.7", "w"), ...many("83.7", "n")]]],
  ["W", 9.9, 93.5, 137.6, [many("102.9 111.6 120.5 131.4", "w"), [...many("111.6 120.5", "w"), ...many("96.4 135.4", "n")], [...many("111.6 120.5", "w"), ...many("96.4 135.4", "n")]]],
  ["W", 7.08, 146, 172, [many("150.3 165.3", "w"), many("150.3 165.3", "w"), many("150.3 165.3", "w")]],
  // east
  ["E", 210.3, 8, 62.4, [many("14.4 30.5 43 56.6", "w"), many("30.5 43 56.6", "w"), many("30.5 43 56.6", "w")]],
  ["E", 204.9, 62.4, 86.7, [many("67.3 78", "w"), [...many("67.3", "w"), ...many("84.5", "n")], [...many("67.3", "w"), ...many("84.5", "n")]]],
  ["E", 204.9, 95, 139, [many("103.4 112.2 121.1 129.8", "w"), [...many("112.2 121.1", "w"), ...many("97 137", "n")], [...many("112.2 121.1", "w"), ...many("97 137", "n")]]],
  ["E", 208, 147, 172, [many("151.2 167.7", "w"), many("151.2 167.7", "w"), many("151.2 167.7", "w")]],
  // south ends, on the alley
  ["S", 172, 7.08, 52.6, Array(3).fill(many("12.5 25.8 45.1", "w"))], ["S", 172, 162.1, 208, Array(3).fill(many("167.2 187.4 200.6", "w"))],
  // the court: the long north side, its two corners, the two wings
  ["S", 50, 37.7, 176.4, [[...many("40.6", "n"), ...many("62.8 88.3 96.9 106.9 115.8 141.2 149.8 172.5", "d"), ...many("68.8 83 121.2 166.6", "P")],
    ...Array(2).fill([...many("40.6", "n"), ...many("54 64.7 88 96.9 106.9 115.8 141.2 149.8 160.4", "d"), ...many("46.7 72.9 83.2 126 135.6 173.4", "P")])]],
  ["E", 37.7, 50, 62, [[], [], []]], ["N", 62, 37.7, 52.6, [[], [], []]], ["W", 176.4, 50, 62.4, [[], [], []]], ["N", 62.4, 162.1, 176.4, [[], [], []]],
  ...[["E", 52.6], ["W", 162.1]].map(([s, c]) => [s, c, s === "E" ? 62 : 62.4, 172, [[...many("72 88 103.5 111 120.5 128 142 156 165", "d"), ...many("80 97.5 134 149.5", "P")],
    ...Array(2).fill([...many("72 89 103.8 111 120.5 128 141.5 156 165", "d"), ...many("81 97 134.3 148.5", "P")])]]),
  // the short returns where the walls step
  ["N", 23.5, 12.8, 13.5], ["N", 50, 11.3, 12.8], ["N", 62, 9.9, 11.3], ["N", 146, 7.08, 9.9], ["S", 62.4, 204.9, 210.3], ["N", 147, 204.9, 208],
];
// Stair bays: side, main wall, front, from, to, look above the ground floor; their roofs stand higher and run 20 ft back
const BAYS = [["N", 8, 5.2, 40.4, 48.8, "brick"], ["N", 8, 5.2, 70.4, 78.9, "brick"], ["N", 8, 5.2, 123.3, 132.5, "white"], ["N", 8, 5.2, 176.4, 184.7, "brick"],
  ["W", 9.9, 7.6, 85.5, 93.5, "brick"], ["W", 9.9, 7.6, 137.6, 146, "brick"], ["E", 204.9, 207.3, 86.7, 95, "brick"], ["E", 204.9, 207.3, 139, 147, "brick"]];
// Metal panel bays on the two upper floors: side, wall, how far they stand out, from, to, look, windows' middles
const BOXES = [["N", 8, 2.6, 27.5, 36.7, "white", [32.2]], ["N", 8, 2.4, 58.1, 67, "orange", [62.4]], ["N", 8, 2.4, 84.4, 93.3, "orange", [88.6]], ["N", 8, 2.4, 111.1, 120, "orange", [115.6]],
  ["N", 8, 2.4, 137.4, 146.4, "orange", [141.9]], ["N", 8, 2.4, 164.1, 173, "orange", [168.5]], ["N", 8, 2.4, 190, 210.3, "orange", [193.7, 203.8]],
  ["W", 9.9, 2.2, 72.8, 81.5, "orange", [77.5]], ["W", 9.9, 2.2, 98.6, 107.2, "orange", [102.9]], ["W", 9.9, 2.2, 124.9, 133.5, "orange", [129.3]],
  ["E", 204.9, 2.2, 73.5, 82.1, "orange", [78]], ["E", 204.9, 2.2, 99.2, 107.8, "orange", [103.4]], ["E", 204.9, 2.2, 125.5, 134, "orange", [129.8]]];
const ROOFLINE = [[13.5, 8], [210.3, 8], [210.3, 62.4], [204.9, 62.4], [204.9, 147], [208, 147], [208, 172], [162.1, 172], [162.1, 62.4], [176.4, 62.4], [176.4, 50], [37.7, 50], [37.7, 62],
  [52.6, 62], [52.6, 172], [7.08, 172], [7.08, 146], [9.9, 146], [9.9, 62], [11.3, 62], [11.3, 50], [12.8, 50], [12.8, 23.5], [13.5, 23.5]];

const rng = (seed) => () => {                                               // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- geometry, in feet: x = u, y = h, z = v
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
function quad(T, a, b, c, d, n, uvs) {                                      // a-b-c-d facing n; uvs default to feet on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0], v[2]];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [v[0] * tx + v[2] * tz, v[1]]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "") {                        // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function beam(T, a, b, w) {                                                 // a square-section member from a to b
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s = unit(cross(d, ref)), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * w / 2);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
}
// A wall facing side N, S, E or W at coordinate c: at(s, y, out), s being the lot's own u or v along it, `out` feet in front
function face(side, c) {
  const ew = side === "E" || side === "W", k = side === "E" || side === "S" ? 1 : -1;
  const at = ew ? (s, y, o = 0) => [c + k * o, y, s] : (s, y, o = 0) => [s, y, c + k * o];
  const n = ew ? [k, 0, 0] : [0, 0, k], t = ew ? [0, 0, 1] : [1, 0, 0], m = t.map((v) => -v), flip = side === "N" || side === "E";   // flip: s runs right to left, seen from outside
  return { n, t, m, at, flip,
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1, under = true) => {                      // a box standing off the wall from o0 to o1
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m); quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]); if (under) quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]);
    } };
}

export function buildCareManor({ THREE, origin = CARE_MANOR_CENTRE, parking = true } = {}) {   // parking: the 21 spaces in the court, which the map leaves out
  const group = new THREE.Group();
  group.name = "care-manor";
  group.position.set((CARE_MANOR_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - CARE_MANOR_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "care-manor-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  const canvasTex = (cw, ch, draw, w = 1, h = 1) => {                       // a canvas texture; w and h are the feet it covers
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  /*
   * Windows and doors, four rows of pictures: wide windows (a narrow light, a wide one, a rail low down), the court's double
   * windows, narrow stair windows, doors. The bars are painted, so they don't shimmer from afar.
   */
  const ROWS = { w: [0, 4], d: [1, 4], n: [2, 8], D: [3, 4], P: [3, 4] };
  const glassTex = canvasTex(1024, 1024, (g) => {
    const r = rng(4531), bar = "#dfe1e3";
    const pane = (x, y, w, h, curtain) => {
      const v = g.createLinearGradient(0, y, 0, y + h); v.addColorStop(0, shade(0x8fa3b4, 0.95 + r() * 0.12)); v.addColorStop(0.55, "#62717d"); v.addColorStop(1, "#46515b");
      g.fillStyle = v; g.fillRect(x, y, w, h);
      if (curtain) for (let i = 0, a = x + w * curtain[0]; a < x + w * curtain[1]; i++, a += 11) { g.fillStyle = i % 2 ? "rgba(226,229,232,.86)" : "rgba(200,205,211,.86)"; g.fillRect(a, y, Math.min(11, x + w * curtain[1] - a), h); }
    };
    for (let i = 0; i < 4; i++) {
      const x = i * 256; pane(x, 0, 256, 256, [[0.3, 0.86], [0.18, 0.72], [0.42, 1], [0.05, 0.6]][i]);
      g.fillStyle = bar; g.fillRect(x, 0, 256, 9); g.fillRect(x, 247, 256, 9); g.fillRect(x, 0, 9, 256); g.fillRect(x + 247, 0, 9, 256); g.fillRect(x + 82, 0, 12, 256); g.fillRect(x, 186, 256, 12);
      pane(x, 256, 256, 256, [[0, 0.4], [0.62, 1], [0.1, 0.9], null][i]);
      g.fillStyle = bar; g.fillRect(x, 256, 256, 10); g.fillRect(x, 502, 256, 10); g.fillRect(x, 256, 10, 256); g.fillRect(x + 246, 256, 10, 256); g.fillRect(x + 119, 256, 18, 256); g.fillRect(x, 378, 256, 11);
      for (const k of [0, 128]) { const q = x + k; pane(q, 512, 128, 256); g.fillStyle = bar; g.fillRect(q, 512, 128, 9); g.fillRect(q, 759, 128, 9); g.fillRect(q, 512, 15, 256); g.fillRect(q + 113, 512, 15, 256); g.fillRect(q, 634, 128, 12); }
    }
    for (const x of [0, 256]) { pane(x, 768, 256, 256); g.fillStyle = "rgba(255,226,176,.28)"; g.fillRect(x, 800, 256, 224); g.fillStyle = "#c9ccd0"; g.fillRect(x, 768, 256, 14); g.fillRect(x, 768, 12, 256); g.fillRect(x + 244, 768, 12, 256); g.fillRect(x + 150, 768, 16, 256); g.fillRect(x, 990, 256, 34); g.fillRect(x, 768, 20, 256); g.fillStyle = "#55595e"; g.fillRect(x + 134, 890, 8, 46); }   // glazed entrance and sidelight
    for (const x of [512, 768]) { g.fillStyle = "#cfd2d6"; g.fillRect(x, 768, 256, 256); g.fillStyle = "#aeb3b9"; g.fillRect(x, 768, 16, 256); g.fillRect(x + 240, 768, 16, 256); g.fillRect(x, 768, 256, 8); g.strokeStyle = "#b3b8be"; g.lineWidth = 5; g.strokeRect(x + 52, 800, 152, 88); g.strokeRect(x + 52, 912, 152, 84); g.fillStyle = "#4d5156"; g.fillRect(x + 212, 898, 14, 14); }   // panel door
  });
  const brickTex = canvasTex(512, 512, (g) => {                             // gray brick, mixed light and dark, 24 courses to 8 ft
    const r = rng(3); g.fillStyle = "#adadae"; g.fillRect(0, 0, 512, 512); const tones = ["#8c8d92", "#97979b", "#a1a1a4", "#7f8086", "#93908d", "#ababaa"];
    for (let j = 0; j < 24; j++) for (let i = -1; i < 8; i++) { g.fillStyle = tones[Math.floor(r() * 6)]; g.fillRect(i * 64 + (j % 2) * 32 + 1, j * 21.33 + 1.2, 62, 18.6); }
  }, 8, 8);
  const plankTex = canvasTex(512, 256, (g) => {                             // orange-brown boards standing upright, 6 in wide
    const r = rng(11); for (let i = 0; i < 16; i++) { g.fillStyle = shade(0xcb6830, 0.86 + r() * 0.26); g.fillRect(i * 32, 0, 32, 256); for (let k = 0; k < 4; k++) { g.fillStyle = "rgba(90,30,8,.13)"; g.fillRect(i * 32 + r() * 28, 0, 2 + r() * 2, 256); } g.fillStyle = "#96461f"; g.fillRect(i * 32, 0, 3, 256); }
  }, 8, 8);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.78); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const barsTex = (hex, n, w) => canvasTex(256, 64, (g) => { g.clearRect(0, 0, 256, 64); g.fillStyle = hex; for (let i = 0; i < n; i++) g.fillRect(i * 256 / n, 0, 256 / n * 0.3, 64); }, w, 1);
  const woodTex = canvasTex(256, 64, (g) => { const r = rng(8); for (let i = 0; i < 16; i++) { g.fillStyle = shade(0xa98257, 0.85 + r() * 0.3); g.fillRect(i * 16, 0, 16, 64); g.fillStyle = "rgba(60,35,18,.5)"; g.fillRect(i * 16, 0, 2, 64); } }, 8, 8);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const playTex = canvasTex(1024, 290, (g) => {                             // the rubber play surface: brick red, with a blue pool and a green circle
    g.fillStyle = "#8d4a45"; g.fillRect(0, 0, 1024, 290); g.fillStyle = "#3f57a6"; g.beginPath(); g.ellipse(215, 165, 185, 100, -0.12, 0, 7); g.ellipse(400, 215, 80, 60, 0, 0, 7); g.fill();
    g.fillStyle = "#4fa863"; g.beginPath(); g.ellipse(760, 140, 165, 100, 0, 0, 7); g.fill(); g.fillStyle = "#b9b4aa"; g.fillRect(487, 0, 78, 290);
    const r = rng(2); for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.08)"; g.fillRect(r() * 1024, r() * 290, 3, 3); }
  });

  const M = {};                                                             // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const thin = { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.7, ...(hasDom ? {} : { opacity: 0.4 }) };
  mat("glass", 0x8c9cab, glassTex, { roughness: 0.5, metalness: 0.05, ...(glassTex ? { emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.15 } : {}) });
  mat("brick", 0x8a8a8e, brickTex); mat("orange", 0xcb6830, plankTex); mat("white", 0xe6e2da); mat("stone", 0xd6d1c6, speckle(0xd6d1c6, 6, false, 5));
  mat("trim", 0xd9dbdd, null, { roughness: 0.65 }); mat("steel", 0xa7abb1, null, { roughness: 0.65, metalness: 0.1 }); mat("deck", 0x9c9d9f);
  mat("roof", 0xd3cfc7, speckle(0xd3cfc7, 4, false, 10)); mat("dark", 0x303236, null, { roughness: 0.7 }); mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.6 });
  mat("rail", 0xb3b7bc, barsTex("#aeb2b7", 8, 3.2), thin); mat("picket", 0xdcdedf, barsTex("#dcdedf", 8, 4), thin); mat("wood", 0xa98257, woodTex);
  mat("walk", 0xc6c2b8, speckle(0xc6c2b8, 7, true, 5)); mat("curb", 0xaeaaa1); mat("lawn", 0x7a9a50, speckle(0x7a9a50, 16, false, 6)); mat("bed", 0x6d7a47, speckle(0x6d7a47, 18, false, 4));
  mat("play", 0x8d4a45, playTex); mat("red", 0xc93a2c); mat("yellow", 0xe9b52c); mat("green", 0x2f9f45); mat("blue", 0x2f62c4); mat("bark", 0x5d4c3c);
  mat("leaf", 0x6f8d49, leafTex(0x6f8d49, 31), { roughness: 1 }); mat("bloom", 0xb58aa8, leafTex(0xb58aa8, 33), { roughness: 1 });
  if (parking) { mat("paver", 0xa9a8a5, speckle(0xa9a8a5, 17, true, 4)); mat("paint", 0xe2bd4c); }

  const B = {}, G = (m) => (B[m] ??= T0());
  let tris = 0;
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p.map((v) => v * FT), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  const dummy = new THREE.Object3D();
  const inst = (name, m, T, places) => {                                    // one part repeated: [u, h, v, turn, scale]
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0, k = 1], i) => { dummy.scale.setScalar(k); dummy.position.set(x * FT, y * FT, z * FT); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = "care-manor-" + name; body.add(im); tris += T.p.length / 9 * places.length;
  };
  const part = (draw) => { const T = T0(); draw(T); return T; };
  // A level plate from a plan outline: its top, or its underside when down is set, and its outer edge if t
  const ringWall = (m, ring, y0, y1, out = 1) => {
    const s = ring.reduce((a, p, i) => { const q = ring[(i + 1) % ring.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? out : -out;
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 0.01) quad(G(m), [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [(b[1] - a[1]) / l * s, 0, -(b[0] - a[0]) / l * s]); });
  };
  const plate = (m, ring, y, { t = 0, edge = m, down = false } = {}) => {
    const T = G(m);
    for (const f of THREE.ShapeUtils.triangulateShape(ring.map(([a, b]) => new THREE.Vector2(a, b)), [])) {
      let [a, b, c] = f.map((i) => ring[i]);
      if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) !== down) [b, c] = [c, b];
      for (const q of [a, b, c]) { T.p.push(q[0], y, q[1]); T.u.push(q[0], q[1]); }
    }
    if (t) ringWall(edge, ring, y - t, y);
  };
  const rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];

  // ---------------------------------------------------------------- walls, windows, doors
  const gr = rng(101), HALF = { w: 3.3, d: 2.4, n: 0.95, D: 2.3, P: 1.55 };
  const holeOf = ([c, k], n) => (k === "D" || k === "P" ? [c - HALF[k], c + HALF[k], F[n] + (n > 1 ? 0.1 : 0.42), F[n] + 7.3, k] : [c - HALF[k], c + HALF[k], ...WIN[n - 1], k]);
  // A stretch of wall with rectangular holes [s0, s1, y0, y1, kind]
  const wall = (f, m, s0, s1, y0, y1, o, holes) => {
    const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) {
      const mid = (ys[i - 1] + ys[i]) / 2; let s = s0;
      for (const h of holes.filter((q) => q[2] < mid && q[3] > mid).sort((a, b) => a[0] - b[0])) { if (h[0] > s + 0.01) f.flat(G(m), s, h[0], ys[i - 1], ys[i], o); s = h[1]; }
      if (s1 > s + 0.01) f.flat(G(m), s, s1, ys[i - 1], ys[i], o);
    }
  };
  // What fills a hole: its reveals, a painted window or door set 0.35 ft back, and a thin pale frame standing proud of the wall
  const fill = (f, [a, b, c, d, k], o) => {
    const T = G("trim"), i = o - 0.35, e = k === "n" ? 0.16 : 0.24, [row, n] = ROWS[k], j = k === "D" ? Math.floor(gr() * 2) : k === "P" ? 2 + Math.floor(gr() * 2) : Math.floor(gr() * n);
    quad(T, f.at(a, c, i), f.at(a, c, o), f.at(a, d, o), f.at(a, d, i), f.t); quad(T, f.at(b, c, i), f.at(b, c, o), f.at(b, d, o), f.at(b, d, i), f.m);
    quad(T, f.at(a, c, i), f.at(b, c, i), f.at(b, c, o), f.at(a, c, o), [0, 1, 0]); quad(T, f.at(a, d, i), f.at(b, d, i), f.at(b, d, o), f.at(a, d, o), [0, -1, 0]);
    let u0 = j / n + 0.001, u1 = (j + 1) / n - 0.001; const v0 = 0.75 - row * 0.25 + 0.001, v1 = v0 + 0.248; if (f.flip) [u0, u1] = [u1, u0];
    f.flat(G("glass"), a, b, c, d, i, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
    f.bar(T, a - e, b + e, d, d + e, o, o + 0.12); f.bar(T, a - e, a, c, d, o, o + 0.12); f.bar(T, b, b + e, c, d, o, o + 0.12);
    if (k !== "D" && k !== "P") f.bar(T, a - e, b + e, c - e, c, o, o + 0.2);
  };
  // Cast stone at the foot, brick above, a thin ledge between them
  const facade = (f, s0, s1, top, floors, o = 0, upper = "brick") => {
    const hs = floors.flatMap((list, i) => list.map((w) => holeOf(w, i + 1)));
    wall(f, "stone", s0, s1, 0, STONE, o, hs); wall(f, "brick", s0, s1, STONE, upper === "brick" ? top : BOX, o, hs);
    if (upper !== "brick") wall(f, upper, s0, s1, BOX, top, o, hs);
    let s = s0; for (const h of hs.filter((q) => q[2] < STONE).sort((a, b) => a[0] - b[0])) { const e = 0.26; if (h[0] - e > s + 0.05) f.bar(G("stone"), s, h[0] - e, STONE - 0.15, STONE + 0.15, o, o + 0.14); s = h[1] + e; }
    if (s1 > s + 0.05) f.bar(G("stone"), s, s1, STONE - 0.15, STONE + 0.15, o, o + 0.14);
    for (const h of hs) fill(f, h, o);
  };
  for (const [side, c, s0, s1, floors = [[], [], []]] of WALLS) facade(face(side, c), s0, s1, PAR, floors);

  // Stair bays, a floor's height of glass over each door; the north ones have doors with hung canopies
  for (const [side, c, front, s0, s1, look] of BAYS) {
    const f = face(side, front), d = Math.abs(front - c), m = (s0 + s1) / 2, door = !(side === "W" && s0 < 100);
    facade(f, s0, s1, BAY, [door ? [[m, "D"]] : [], [[m, "n"]], [[m, "n"]]], 0, look);
    for (const [s, dir] of [[s0, f.m], [s1, f.t]]) for (const [mm, y0, y1] of [["stone", 0, STONE], ["brick", STONE, look === "brick" ? BAY : BOX], ...(look === "brick" ? [] : [[look, BOX, BAY]])]) quad(G(mm), f.at(s, y0, 0), f.at(s, y0, -d), f.at(s, y1, -d), f.at(s, y1, 0), dir);
    // the raised roof behind the bay
    const up = look === "brick" ? "brick" : look, q = (a, b, n) => quad(G(up), f.at(a[0], ROOF, a[1]), f.at(b[0], ROOF, b[1]), f.at(b[0], BAY, b[1]), f.at(a[0], BAY, a[1]), n);
    q([s0, -d], [s0, -20], f.m); q([s1, -d], [s1, -20], f.t); q([s0, -20], [s1, -20], f.n.map((v) => -v));
    quad(G("roof"), f.at(s0, BAY, 0), f.at(s1, BAY, 0), f.at(s1, BAY, -20), f.at(s0, BAY, -20), [0, 1, 0]); 
    for (const [a, b, o0, o1] of [[s0 - 0.12, s1 + 0.12, -0.6, 0.12], [s0 - 0.12, s1 + 0.12, -20.12, -19.4], [s0 - 0.12, s0 + 0.6, -19.4, -0.6], [s1 - 0.6, s1 + 0.12, -19.4, -0.6]]) f.bar(G("trim"), a, b, BAY - 0.1, BAY + 0.28, o0, o1);
    if (door) {                                                             // a flat canopy hung on two rods
      f.bar(G("white"), m - 3.6, m + 3.6, 8.2, 8.75, 0.02, 4); for (const s of [m - 3.1, m + 3.1]) beam(G("steel"), f.at(s, 8.7, 3.6), f.at(s, 11.6, 0), 0.12);
      f.bar(G("light"), m - 0.5, m + 0.5, 8.1, 8.2, 1.4, 2.2);
    }
  }

  // Metal panel bays standing out from the upper floors
  for (const [side, c, out, s0, s1, look, ws] of BOXES) {
    const f = face(side, c), hs = [2, 3].flatMap((n) => ws.map((w) => holeOf([w, "w"], n)));
    wall(f, look, s0, s1, BOX, PAR, out, hs); for (const h of hs) fill(f, h, out);
    for (const [s, dir] of [[s0, f.m], [s1, f.t]]) quad(G(look), f.at(s, BOX, 0), f.at(s, BOX, out), f.at(s, PAR, out), f.at(s, PAR, 0), dir);
    quad(G("trim"), f.at(s0, BOX, 0), f.at(s1, BOX, 0), f.at(s1, BOX, out), f.at(s0, BOX, out), [0, -1, 0]); f.bar(G("trim"), s0 - 0.1, s1 + 0.1, PAR, PAR + 0.3, -0.9, out + 0.1, false);
  }
  // The orange corners: Kenton Ave's, one foot proud on both sides, and the east one's return
  {
    const n = face("N", 8), w = face("W", 13.5), e = face("E", 210.3), hn = [2, 3].map((k) => holeOf([20.6, "w"], k)), hw = [2, 3].map((k) => holeOf([18.2, "w"], k)), he = [2, 3].map((k) => holeOf([14.4, "w"], k));
    wall(n, "orange", 12.5, 27.5, BOX, PAR, 1, hn); wall(w, "orange", 7, 23.62, BOX, PAR, 1, hw); for (const h of hn) fill(n, h, 1); for (const h of hw) fill(w, h, 1);
    quad(G("orange"), [12.5, BOX, 23.62], [13.5, BOX, 23.62], [13.5, PAR, 23.62], [12.5, PAR, 23.62], [0, 0, 1]);
    plate("trim", [[12.5, 7], [27.5, 7], [27.5, 8], [13.5, 8], [13.5, 23.62], [12.5, 23.62]], BOX, { down: true });
    n.bar(G("trim"), 12.4, 27.4, PAR, PAR + 0.3, -0.9, 1.1, false); w.bar(G("trim"), 8.9, 23.6, PAR, PAR + 0.3, -0.9, 1.1, false);
    wall(e, "orange", 5.6, 24.8, BOX, PAR, 0.5, he); for (const h of he) fill(e, h, 0.5); quad(G("orange"), [210.3, BOX, 24.8], [210.8, BOX, 24.8], [210.8, PAR, 24.8], [210.3, PAR, 24.8], [0, 0, 1]);
    quad(G("orange"), [210.3, BOX, 5.6], [210.8, BOX, 5.6], [210.8, PAR, 5.6], [210.3, PAR, 5.6], [0, 0, -1]); quad(G("trim"), [210.3, BOX, 5.6], [210.8, BOX, 5.6], [210.8, BOX, 24.8], [210.3, BOX, 24.8], [0, -1, 0]);
    e.bar(G("trim"), 8.9, 24.9, PAR, PAR + 0.3, -0.9, 0.6, false);
  }

  // ---------------------------------------------------------------- roof
  plate("roof", ROOFLINE, ROOF); 
  ringWall("white", ROOFLINE.map((p, i) => {                                // the parapet's inner face, 0.3 ft in
    const a = ROOFLINE[(i + ROOFLINE.length - 1) % ROOFLINE.length], b = ROOFLINE[(i + 1) % ROOFLINE.length], e = unit([p[0] - a[0], p[1] - a[1], 0]), f = unit([b[0] - p[0], b[1] - p[1], 0]);
    return [p[0] - 0.3 * (e[1] + f[1]), p[1] + 0.3 * (e[0] + f[0])]; }), ROOF, PAR, -1);
  ROOFLINE.forEach((a, i) => {                                              // the parapet's metal coping, between the panel bays' own
    const b = ROOFLINE[(i + 1) % ROOFLINE.length], ew = Math.abs(a[0] - b[0]) < 0.01, dir = ew ? Math.sign(b[1] - a[1]) : Math.sign(b[0] - a[0]);
    const side = ew ? (dir > 0 ? "E" : "W") : (dir > 0 ? "N" : "S"), c = ew ? a[0] : a[1], lo = Math.min(ew ? a[1] : a[0], ew ? b[1] : b[0]), hi = Math.max(ew ? a[1] : a[0], ew ? b[1] : b[0]), f = face(side, c);
    const cut = [...BOXES.filter((q) => q[0] === side && Math.abs(q[1] - c) < 0.1).map((q) => [q[3], q[4]]), ...BAYS.filter((q) => q[0] === side && Math.abs(q[1] - c) < 3).map((q) => [q[3], q[4]]), ...(side === "N" && c === 8 ? [[0, 27.5]] : side === "W" && c === 13.5 ? [[0, 24]] : side === "E" && c === 210.3 ? [[0, 24.8]] : [])].sort((p, q) => p[0] - q[0]);
    let s = lo; for (const [p, q] of [...cut, [hi, hi]]) { if (p > s + 0.15) f.bar(G("trim"), s + 0.1, p - 0.1, PAR, PAR + 0.26, -0.8, 0.12, false); s = Math.max(s, q); }
  });
  const fan = part((T) => { box(T, -0.9, 0.9, 0, 0.8, -0.9, 0.9, "y"); for (let i = 0; i < 10; i++) { const p = (k, r, y) => [Math.cos(k * Math.PI / 5) * r, y, Math.sin(k * Math.PI / 5) * r], n = p(i + 0.5, 1, 0.3); quad(T, p(i, 0.9, 0.8), p(i + 1, 0.9, 0.8), p(i + 1, 1.05, 2), p(i, 1.05, 2), n); quad(T, p(i, 1.05, 2), p(i + 1, 1.05, 2), p(i + 1, 0.3, 2.6), p(i, 0.3, 2.6), [n[0], 1, n[2]]); } });
  inst("roof-fans", "dark", fan, [...[29, 34.6, 72.8, 78, 125.7, 131, 173, 182.9].map((u) => [u, ROOF, 32]), ...[72, 81, 102, 111, 128, 134, 158].flatMap((v) => [[31, ROOF, v], [183.5, ROOF, v]])]);
  const hatch = (u, v) => { box(G("steel"), u, u + 3, ROOF, ROOF + 1.2, v, v + 2.6, "y"); }; hatch(100, 24); hatch(17, 118); hatch(196, 118);

  // ---------------------------------------------------------------- the court's steel stairs and balconies
  const T = { s: () => G("steel"), r: () => G("rail") };
  const railing = (f, a, b, y, o) => { quad(T.r(), f.at(a, y + 0.25, o), f.at(b, y + 0.25, o), f.at(b, y + 3.3, o), f.at(a, y + 3.3, o), f.n); f.bar(T.s(), a, b, y + 3.3, y + 3.48, o - 0.08, o + 0.08); f.bar(T.s(), a, b, y + 0.15, y + 0.3, o - 0.05, o + 0.05); };
  const cross1 = (f, s, y, o0, o1) => { quad(T.r(), f.at(s, y + 0.25, o0), f.at(s, y + 0.25, o1), f.at(s, y + 3.3, o1), f.at(s, y + 3.3, o0), f.t); f.bar(T.s(), s - 0.08, s + 0.08, y + 3.3, y + 3.48, o0, o1); };
  const deck = (f, a, b, y, o0, o1) => { f.bar(T.s(), a, b, y - 0.8, y - 0.04, o0, o1); quad(G("deck"), f.at(a, y, o0), f.at(b, y, o0), f.at(b, y, o1), f.at(a, y, o1), [0, 1, 0]); };
  const post = (f, s, o) => f.bar(T.s(), s - 0.25, s + 0.25, 0, 29.9, o - 0.25, o + 0.25, false);
  // A flight from (sa, ya) at the top to (sb, yb), between o0 and o1: treads, side beams, handrails
  const flight = (f, sa, ya, sb, yb, o0, o1) => {
    const n = Math.round((ya - yb) / 0.62), ds = (sb - sa) / n, dy = (yb - ya) / n;
    for (let i = 0; i < n; i++) { const a = sa + ds * i, b = sa + ds * (i + 1), y = ya + dy * (i + 1); f.bar(G("deck"), Math.min(a, b), Math.max(a, b), y - 0.15, y, o0 + 0.1, o1 - 0.1); }
    for (const o of [o0, o1]) {
      for (const [k, n2] of [[0.09, f.n], [-0.09, f.n.map((v) => -v)]]) quad(T.s(), f.at(sa, ya - 0.9, o + k), f.at(sb, yb - 0.7, o + k), f.at(sb, yb + 0.25, o + k), f.at(sa, ya + 0.1, o + k), n2);
      quad(T.r(), f.at(sa, ya + 0.2, o), f.at(sb, yb + 0.35, o), f.at(sb, yb + 3.3, o), f.at(sa, ya + 3.3, o), f.n); beam(T.s(), f.at(sa, ya + 3.38, o), f.at(sb, yb + 3.38, o), 0.17);
    }
  };
  const canopy = (f, a, b, out) => { f.bar(G("trim"), a - 0.4, b + 0.4, 29.9, 31, 0.02, out + 0.5); };
  const straight = (f, a, b, s0, s1) => {                                   // balconies s0-s1's stairs run along their outer edge
    for (const n of [2, 3]) {
      const y = F[n]; deck(f, a, b, y, 0.02, 4.5); deck(f, a, s0, y, 4.5, 8.5); deck(f, s1, b, y, 4.5, 8.5);
      railing(f, s0, s1, y, 4.45); railing(f, a, s0, y, 8.4); railing(f, s1, b, y, 8.4); cross1(f, a + 0.1, y, 0.1, 8.4); cross1(f, b - 0.1, y, 0.1, 8.4); if (n === 3) cross1(f, s1, y, 4.5, 8.4);
      flight(f, s0, y, s1, n === 2 ? 0.55 : F[2], 4.75, 8.25);
    }
    for (const s of [a + 0.3, s0 - 0.3, s1 + 0.3, b - 0.3]) { post(f, s, 8.6); post(f, s, 4.2); } canopy(f, a, b, 8.6);
  };
  const S50 = face("S", 50), wE = face("E", 52.6), wW = face("W", 162.1);
  straight(S50, 70.4, 93.7, 75.5, 89.1); straight(S50, 121.2, 144.4, 126.2, 139.8);
  for (const f of [wE, wW]) { straight(f, 78, 101, 82.5, 95.5); straight(f, 131.5, 152, 135.5, 147.8); }
  // The two corners: a landing at the doors and stairs that fold back on themselves
  for (const [a, b, c, d] of [[38, 49, 55.4, 58.9], [176.1, 164.8, 158.4, 154.9]]) {
    const f = S50, lo = Math.min, hi = Math.max;
    for (const n of [2, 3]) {
      const y = F[n], g = n === 2 ? 0.55 : F[2], m = (y + g) / 2;
      deck(f, lo(a, b), hi(a, b), y, 0.02, 8.2); railing(f, lo(a, b), hi(a, b), y, 8.1); if (n === 3) cross1(f, b, y, 4.1, 8.1);
      deck(f, lo(c, d), hi(c, d), m, 0.3, 8.2); railing(f, lo(c, d), hi(c, d), m, 8.1); railing(f, lo(c, d), hi(c, d), m, 0.4); cross1(f, d, m, 0.4, 8.1);
      flight(f, b, y, c, m, 0.5, 3.9); flight(f, c, m, b, g, 4.5, 8);
    }
    for (const s of [b, c, d]) post(f, s, 8.35); canopy(f, lo(a, d), hi(a, d), 8.4);
  }

  // ---------------------------------------------------------------- the site
  const WK = 0.4, BD = 0.26, CW = -15, CN = -20;                            // walks' and beds' heights; the curbs on Kenton and Washington
  const arc = (x, y, r, a0, a1, k = 9) => Array.from({ length: k }, (_, i) => { const a = (a0 + (a1 - a0) * i / (k - 1)) * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
  plate("lawn", [...arc(CW + 10, CN + 10, 10, 180, 270), [225, CN], [225, 0], [0, 0], [0, 175], [CW, 175]], BD, { t: BD, edge: "curb" });   // the parkways, with a rounded corner
  const paths = [rect(-4.8, 225, -5.2, 0), rect(-4.8, 0, 0, 175), rect(220, 225, 0, 175), rect(-4.8, 0, CN + 0.6, -5.2), rect(220, 225, CN + 0.6, -5.2),
    ...[[45, 50], [75, 80], [126.5, 131.7], [180.5, 185.5]].flatMap(([a, b]) => [rect(a, b, CN + 0.6, -5.2), rect((a + b) / 2 - 3, (a + b) / 2 + 3, 0, 5.2)]),
    rect(0, 11.3, 55.3, 60), rect(0, 9.9, 80.6, 85.4), rect(0, 7.6, 137.6, 145.8), rect(207.3, 220, 86.5, 95), rect(207.3, 220, 139, 147), rect(CW + 0.6, -4.8, -5.2, 0)];
  for (const r of paths) plate("walk", r, WK, { t: r[0][0] === 220 && r[0][1] === 0 ? WK : 0.12 });
  for (const r of [rect(0, 225, 0, 8), rect(0, 13.5, 8, 175), rect(204.9, 220, 8, 175), rect(13.5, 52.6, 172, 175), rect(162.1, 204.9, 172, 175)]) plate("bed", r, BD);
  for (const [a, b] of [[0, 52.5], [162.2, 219.9]]) box(G("curb"), a, b, 0, 0.34, 174.75, 175, "y");
  // the court: walks, planting beds, the play area
  for (const r of [rect(37.7, 176.4, 50, 61.6), rect(52.6, 68.5, 61.6, 175), rect(145.9, 162.1, 61.6, 175), rect(68.5, 77.4, 94.6, 100), rect(137, 145.9, 94.6, 100), rect(68.5, 77.4, 130, 135), rect(137, 145.9, 130, 135), rect(68.5, 77.4, 148, 163.7), rect(137, 145.9, 148, 163.7)]) plate("walk", r, WK, { t: WK, edge: "curb" });
  const beds = [[84.4, 94.6], [100, 130], [135, 148]].flatMap(([c, d]) => [rect(68.5, 77.4, c, d), rect(137, 145.9, c, d)]); for (const r of beds) plate("bed", r, BD);
  box(G("curb"), 77.4, 77.8, 0, 0.5, 84.4, 163.7, "y"); box(G("curb"), 136.6, 137, 0, 0.5, 84.4, 163.7, "y"); box(G("curb"), 77.8, 136.6, 0, 0.5, 84.4, 84.8, "yxX");
  quad(G("play"), [68.5, WK, 61.6], [145.9, WK, 61.6], [145.9, WK, 81.4], [68.5, WK, 81.4], [0, 1, 0], [[0, 1], [1, 1], [1, 0], [0, 0]]); for (const [a, b] of [[68.5, 105.3], [110.6, 145.9]]) plate("bed", rect(a, b, 81.4, 84.4), BD); plate("walk", rect(105.3, 110.6, 81.4, 84.4), WK, { t: WK, edge: "curb" });
  // trash enclosures: brick walls, a pale cap, gates on the court side
  for (const [a, b] of [[63.7, 76.2], [138.2, 150.7]]) {
    for (const [p, q, r, s] of [[a, b, 173.9, 174.6], [a, a + 0.7, 163.7, 173.9], [b - 0.7, b, 163.7, 173.9]]) { box(G("brick"), p, q, 0, 7.6, r, s, "yY"); box(G("stone"), p - 0.12, q + 0.12, 7.6, 7.95, r - 0.12, s + 0.12); }
    box(G("steel"), a + 0.7, b - 0.7, 0.5, 7, 164, 164.2); plate("walk", rect(a + 0.7, b - 0.7, 163.7, 173.9), WK + 0.1);
    for (const u of [a + 1.4, a + 6.4]) box(G("dark"), u, u + 4.2, WK + 0.1, 5, 168.5, 173, "y");
  }
  // fences, 6 ft: pale pickets on the streets, alley and court, wood on the east side; [from, to] in plan
  const fence = (a, b, m = "picket", h = 6) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ew = Math.abs(a[0] - b[0]) < 0.01, f = face(ew ? "E" : "S", ew ? a[0] : a[1]), s0 = Math.min(ew ? a[1] : a[0], ew ? b[1] : b[0]), s1 = s0 + L, n = Math.max(1, Math.round(L / 8)), tm = m === "wood" ? "wood" : "trim";
    if (m === "wood") f.bar(G("wood"), s0, s1, 0.3, h, -0.08, 0.08, false); else { f.flat(G(m), s0, s1, 0.7, h - 0.2, 0); for (const y of [0.6, h - 0.9, h - 0.2]) f.bar(G(tm), s0, s1, y, y + 0.16, -0.07, 0.07); }
    for (let i = 0; i <= n; i++) { const s = s0 + L * i / n; f.bar(G(tm), s - 0.14, s + 0.14, 0, h + 0.15, -0.14, 0.14, false); }
  };
  for (const [a, b] of [[0.4, 44.3], [50.7, 74.3], [80.7, 125.9], [132.3, 179.8], [186.2, 219.2]]) fence([a, 0.4], [b, 0.4]);
  for (const [c, d] of [[0.4, 55], [60.3, 80.3], [85.7, 137.3], [146.1, 174.6]]) fence([0.4, c], [0.4, d]);
  fence([219.6, 0.4], [219.6, 86], "wood"); fence([219.6, 95.4], [219.6, 138.6], "wood"); fence([219.6, 147.4], [219.6, 174.6], "wood"); fence([0.8, 174.6], [52.4, 174.6], "wood"); fence([162.3, 174.6], [219.2, 174.6], "wood");
  fence([52.8, 174.6], [63.5, 174.6]); fence([150.9, 174.6], [161.9, 174.6]); fence([76.4, 174.6], [138, 174.6]);
  fence([77.6, 84.6], [77.6, 163.5], "picket", 4); fence([136.8, 84.6], [136.8, 163.5], "picket", 4); fence([77.6, 84.6], [136.8, 84.6], "picket", 4);
  if (parking) {                                                            // 21 spaces on permeable pavers, for places without the map's no-parking-lots rule
    plate("paver", rect(77.8, 136.6, 84.8, 174.4), 0.12); for (let i = 0; i <= 11; i++) for (const a of [78.4, 118]) plate("paint", rect(a, a + 18, 86 + i * 7.95, 86.33 + i * 7.95), 0.22);
  }
  // lamps with lanterns
  for (const [u, v] of [[107.9, 60.6], [67.6, 72], [146.8, 72], [76.4, 100.8], [138, 100.8], [76.4, 153], [138, 153]]) { box(G("dark"), u - 0.35, u + 0.35, 0.3, 1.8, v - 0.35, v + 0.35, "y"); box(G("dark"), u - 0.14, u + 0.14, 1.8, 11, v - 0.14, v + 0.14, "yY"); box(G("light"), u - 0.32, u + 0.32, 11, 12.1, v - 0.32, v + 0.32, "y"); box(G("dark"), u - 0.45, u + 0.45, 12.1, 12.4, v - 0.45, v + 0.45); box(G("dark"), u - 0.4, u + 0.4, 10.85, 11, v - 0.4, v + 0.4); }
  // the play structure: two towers under green leaf roofs, a tall middle with a blue panel, a bridge, slides, a climbing arch
  {
    const y = 4.6, tower = (u, v, h, m) => {
      for (const a of [-1.9, 1.9]) for (const b of [-1.9, 1.9]) box(G("yellow"), u + a - 0.16, u + a + 0.16, WK, h, v + b - 0.16, v + b + 0.16, "y");
      box(G("red"), u - 1.9, u + 1.9, y - 0.3, y, v - 1.9, v + 1.9); box(G("red"), u - 1.8, u + 1.8, y + 0.3, y + 2.6, v - 1.95, v - 1.8);
      for (let i = 0; i < 8; i++) { const p = (k, r, q) => [u + Math.cos(k * Math.PI / 4) * r, q, v + Math.sin(k * Math.PI / 4) * r], c = p(i + 0.5, 1, 0), n = [c[0] - u, 1, c[2] - v]; quad(G(m), p(i, 3.4, h - 0.9), p(i + 1, 3.4, h - 0.9), p(i + 1, 0.15, h + 1.9), p(i, 0.15, h + 1.9), n); quad(G(m), p(i, 3.4, h - 0.9), p(i + 1, 3.4, h - 0.9), p(i + 1, 0.15, h - 0.4), p(i, 0.15, h - 0.4), [0, -1, 0]); }
    };
    tower(76.5, 72, 11, "green"); tower(91, 72, 11, "green"); tower(83.7, 70.5, 13.4, "green"); box(G("blue"), 82, 85.4, 9.4, 11.8, 72.3, 72.5);
    box(G("red"), 78.4, 81.8, y - 0.2, y, 70.6, 72.4); box(G("red"), 85.6, 89.1, y - 0.2, y, 70.6, 72.4); for (const v of [70.6, 72.4]) { beam(G("yellow"), [78.4, y + 2.6, v], [81.8, y + 2.6, v], 0.18); beam(G("yellow"), [85.6, y + 2.6, v], [89.1, y + 2.6, v], 0.18); }
    for (const [u, k] of [[76.5, 1], [91, 1]]) { const p = [[73.9, y], [75.4, y - 0.9], [78.6, 1.3], [80, 0.8]]; for (let i = 1; i < p.length; i++) { const [v0, h0] = p[i - 1], [v1, h1] = p[i]; quad(G("yellow"), [u - 0.9, h0, v0], [u + 0.9, h0, v0], [u + 0.9, h1, v1], [u - 0.9, h1, v1], [0, 1, 0]); quad(G("yellow"), [u - 0.9, h0 - 0.1, v0], [u + 0.9, h0 - 0.1, v0], [u + 0.9, h1 - 0.1, v1], [u - 0.9, h1 - 0.1, v1], [0, -1, 0]); for (const a of [-0.9, 0.9]) beam(G("yellow"), [u + a, h0 + 0.35, v0], [u + a, h1 + 0.35, v1], 0.24 * k); } }
    for (const v of [70.9, 73.1]) for (let i = 0; i < 7; i++) { const q = (k) => [93 + 4.2 * k / 7, WK + (y - WK) * Math.cos(k / 7 * Math.PI / 2), v]; beam(G("red"), q(i), q(i + 1), 0.15); } for (let i = 1; i < 7; i++) beam(G("red"), [93 + 4.2 * i / 7, WK + (y - WK) * Math.cos(i / 7 * Math.PI / 2), 70.9], [93 + 4.2 * i / 7, WK + (y - WK) * Math.cos(i / 7 * Math.PI / 2), 73.1], 0.13);
    // game tables with four seats, on and by the green circle
    for (const [u, v, m] of [[120, 68, "green"], [131, 70, "green"], [124.5, 76, "green"], [138.5, 66.5, "blue"], [140, 76.5, "blue"]]) { box(G(m), u - 1.3, u + 1.3, WK + 2.3, WK + 2.5, v - 1.3, v + 1.3); box(G(m), u - 0.15, u + 0.15, WK, WK + 2.3, v - 0.15, v + 0.15, "yY"); for (const [a, b] of [[2.3, 0], [-2.3, 0], [0, 2.3], [0, -2.3]]) box(G(m), u + a - 0.6, u + a + 0.6, WK + 1.35, WK + 1.5, v + b - 0.6, v + b + 0.6); box(G(m), u - 2.3, u + 2.3, WK + 0.9, WK + 1.05, v - 0.1, v + 0.1); box(G(m), u - 0.1, u + 0.1, WK + 0.75, WK + 0.9, v - 2.3, v + 2.3); }
  }

  // ---------------------------------------------------------------- planting
  const leaves = (n, R, h, r0, seed) => {                                   // overlapping leafy blobs with smooth normals
    const Q = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, 1), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.42) * R * 2.7 * (1.15 - k * 0.55), cx = Math.cos(a) * k * R * 0.72, cz = Math.sin(a) * k * R * 0.72, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i)), m = unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8]);
        Q.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); Q.u.push(uv.getX(j) * s * 0.9 + i * 0.37, uv.getY(j) * s * 0.6 + i * 0.21); Q.n.push(...m);
      }
    }
    return Q;
  };
  const tr = rng(77), street = [15, 36.3, 65.4, 95, 118.7, 144.8, 169, 195].map((u) => [u, -13]), side = [30, 55, 80.5, 105, 130, 155].map((v) => [-10, v]), court = [89, 104.5, 114.5, 125, 141.5].flatMap((v) => [[72.9, v], [141.5, v]]);
  const trees = [...street.map((p) => [...p, 0.86]), ...side.map((p) => [...p, 0.92]), ...court.map((p) => [...p, 0.62]), [216, 12, 0.6]].map(([u, v, k], i) => [u, BD - 0.1, v, i * 2.1, k * (0.92 + tr() * 0.16)]);
  inst("tree-trunks", "bark", part((Q) => { beam(Q, [0, 0, 0], [0.15, 10, 0.1], 0.65); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8]]) beam(Q, [0.15, 9, 0.1], [x, 18, z], 0.28); }), trees);
  inst("tree-crowns", "leaf", leaves(13, 6.6, 16, 3.5, 5), trees);
  const clump = leaves(1, 1.2, 0.45, 1.2, 3), sets = [[], []], br = rng(19), plant = (u, v, k = 1, m = br() < 0.3 ? 1 : 0) => sets[m].push([u, BD, v, br() * 6, (0.85 + br() * 0.4) * k]);
  for (const [a, b] of [[3, 39], [52.5, 69], [82.5, 122], [134, 175], [187, 216]]) for (let u = a; u <= b; u += 4.6) plant(u + br(), 2.6 + br() * 0.8, 1.05);                                    // the front yards
  for (const [c, d] of [[8, 53], [62.5, 78.5], [88, 135], [149, 171]]) for (let v = c; v <= d; v += 6) plant(2.9 + br() * 0.8, v + br(), 1.05);                                                  // Kenton's
  for (const [c, d] of [[22, 84], [98, 137], [150, 171]]) for (let v = c; v <= d; v += 7) plant(215.6 + br() * 1.5, v, 1.1);
  for (const [a, b] of [[70, 104.5], [112, 145]]) for (let u = a; u <= b; u += 2.7) plant(u, 82.9, 1, 0);                                                                                        // the hedge south of the play area
  for (const [c, d] of [[86, 94], [101.5, 129], [136.5, 147]]) for (const w of [76, 138.4]) for (let v = c; v <= d; v += 3.4) { plant(w, v, 0.95, 0); if (br() < 0.45) plant(w + (w < 100 ? -5.6 : 5.6), v, 0.8, 1); }
  ["leaf", "bloom"].forEach((m, i) => inst("shrubs-" + m, m, clump, sets[i]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, Q] of Object.entries(B)) {
    if (!Q.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(Q), M[name]); mesh.name = `care-manor-${name}`; body.add(mesh); tris += Q.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 3, homes: 44 };
  return group;
}
