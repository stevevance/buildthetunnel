// The Ohio Street feeder: the expressway ramp that carries Ohio St traffic off the Kennedy (I-90/94) eastbound and Ontario
// St traffic onto it westbound, over the old Chicago & North Western spur yard, the North Branch of the Chicago River and
// Kingsbury St, between the Kennedy at Milwaukee Ave and Orleans St. Both directions share one structure: two three-lane
// roadways side by side with a barrier between them, from the UP North's bridge (which carries the railroad over the
// feeder, just east of Halsted St) to just short of the east abutment; there they part, eastbound down onto Ohio St and
// westbound up from Ontario St at Orleans. For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), where the
// CrossTowner's north portal opens under its west end, as a shareable module like salt-shed.js. OpenStreetMap's city data
// (city-wide.js) leaves the motorway links out, so the film had nothing here but the emergency stair road between the two
// roadways (way 421091626), drawn flat on the ground; cab-ride.js now skips that. Halsted St and Milwaukee Ave are the
// film's own streets, at street level; this adds their bridges' structure under them.
//
// What it draws:
//   - West of the UP North (lon < -87.6465): the cut, from the UP North's bridge (which the film doesn't draw: its tracks
//     end at the junction) under Halsted St and Milwaukee Ave to just short of the Kennedy (-87.6511): the road at the
//     bottom (6.1 m under Halsted's deck, 6.4 m under Milwaukee's, 6.7 m at the lowest, between them), shoulders out to
//     vertical concrete walls 15 m south and 18 m north of the middle (the real north side is a slope), a parapet and rail
//     along the top of each; the cut's outline goes into the stencil, as the river's does, so the film's ground and parks
//     aren't drawn over it. Halsted and Milwaukee cross on slab bridges (1.3 m deep, girders under, sidewalks, parapets
//     with a rail), their decks at street level under the film's own street. West of -87.6503 the road is brought up to
//     the film's ground by the Kennedy (the real one carries on down into the Kennedy's own trench, not drawn).
//   - The west ramp: from grade just east of the UP North's bridge up a retained fill (vertical concrete walls) at 4.4%
//     to the west abutment, 6.4 m up.
//   - The bridge, 455 m from the west abutment (-87.64477) to the east abutment (-87.63928): a concrete deck on steel
//     plate girders, rising to a crest 10.9 m over the street grade (15.4 m over the water) at the river and falling to
//     5 m at the east abutment; column bents (four round columns under a cap beam) and a wall pier on each river bank.
//     The first span (68 m) clears the old yard tracks and the CrossTowner's portal and trench; the span over Kingsbury
//     St is 58 m; the river span 85 m.
//   - East of the bridge: the fill down to grade, the eastbound roadway onto Ohio St at Orleans St and the westbound one
//     curving up from Ontario St, each with its own walls.
//   - Concrete parapets with a steel rail on top along the outer edges, a concrete barrier between the two roadways,
//     and the lane paint: three 3.6 m lanes a direction, white dashes between them, a yellow line on the left and a white
//     one on the right.
//
// Where the numbers come from:
//   - Alignment, lanes and the structure's outline: OpenStreetMap (November 2026, through the Chicago Cityscape CLI;
//     model-library/ohio-feeder/refs/osm-2026-11-27.json): eastbound ways 898010482, 23810482, 1315998481, 1013537658 (the river span,
//     bridge=movable), 1315998484, 421091628, 435551676 (lanes=3, destination Ohio Street); westbound 1551242267,
//     23810480, 1315998483, 1013537660, 1315998482, 639931327, 539193837, 26231842; the bridge outlines man_made=bridge
//     952531424 (west of the river) and 1076443034 (east of it); the UP North's bridge over the feeder (990136520,
//     railway ways 56630158/56630209/56630218/56630259); the yard and spur tracks under the first span (59196042-59196049,
//     59196062, 1567709424-1567709429).
//   - The cut: the 2022 LiDAR's DTM along both roadways and across the cut at -87.6474, -87.6482, -87.6490 and -87.6500,
//     and along Halsted and Milwaukee over it (model-library/ohio-feeder/refs/lidar-x74*.csv, -x7500, -hal, -mil): the road 174.0-176.9 m,
//     the south wall at 41.8923 (vertical, 4.5-6 m), the north side's foot ~41.8926-41.8927; Halsted's deck 182.15 m over
//     41.89231-41.89257 (the street 182.0 at each end), Milwaukee's 182.2-182.9 m; the ground between 180.4-181.3 m.
//     The river span re-checked across mid-river (-87.6420): the deck 190.9-191.0 m over 41.89239-41.89262, the water
//     175.6 m, no sign of the bascule's leaves (they'd read far higher).
//   - Heights and widths: Cook County's 2022 LiDAR (ISGS, IL_Cook_DSM_2022 and IL_Cook_DTM_2022, US survey feet x
//     0.3048006096), profiles along both roadways every 4 m and cross-sections at -87.6455, -87.6435 and -87.6400
//     (model-library/ohio-feeder/refs/lidar-*.csv). The deck's top from the DSM; the ground under it and the abutments (where the DTM
//     steps from the fill's top to the ground) from the DTM. Street grade 179.5 m NAVD88 west of the river (the DTM
//     beside the portal), 180.9 m east of it; the water 175.6 m. Deck tops (both roadways agree within 0.3 m): 185.9 m at
//     the west abutment, 188.3 at -87.6440, 189.6 at -87.6435, 190.75 at the west bank, 191.0 at the crest, 190.35 at
//     -87.6410, 188.1 at -87.6400, 185.8 at the east abutment, 181.2 at Orleans. Width over the parapets: 27.5 m on the
//     bridge west of the river, 24.4 m east of it, 25.5 m on the west fill; 26 m used throughout.
//   Assumed (not seen in any source used): where the bents stand (spaced about 30 m, kept off the tracks, the
//   CrossTowner's trench, the streets and the river; the real piers are hidden under the deck in the aerials and the
//   LiDAR), the columns' number and size, the cap beams, the girders' depth (2 m) and colour, the parapet and rail
//   details, that the river span is fixed (OpenStreetMap tags it movable: a bascule, whose leaves, machinery and
//   tender's house aren't drawn), and the lane paint.
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront): x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. Pass { origin: OHIO_FEEDER_CENTRE }
// to have the river crossing at (0, 0, 0). No randomness.

export const OHIO_FEEDER_CENTRE = [-87.6420, 41.8925];
const FILM_ORIGIN = [-87.620063, 41.863968];

// the deck's top (m NAVD88) by longitude, from the LiDAR, and the street grade under it
const DECK = [[-87.6465, 179.5], [-87.64477, 185.9], [-87.6440, 188.3], [-87.6435, 189.6], [-87.6430, 190.35], [-87.6425, 190.75],
  [-87.6420, 191.0], [-87.6415, 190.7], [-87.6410, 190.35], [-87.6405, 189.6], [-87.6400, 188.1], [-87.6396, 187.0], [-87.63928, 185.8],
  [-87.6385, 183.1], [-87.6378, 181.2], [-87.6372, 180.9]];
const grade = (lon) => lon <= -87.6425 ? 179.5 : lon >= -87.6414 ? 180.9 : 179.5 + 1.4 * (lon + 87.6425) / 0.0011;
const interp = (T, v) => {
  if (v <= T[0][0]) return T[0][1];
  for (let i = 1; i < T.length; i++) if (v <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (v - T[i - 1][0]) / (T[i][0] - T[i - 1][0]);
  return T[T.length - 1][1];
};
// West of the UP North the road is in a cut: its level (LiDAR DTM along both roadways and across at -87.6474, -87.6482,
// -87.6490, -87.6500) and the street grade beside it, which rises onto the Halsted St and Milwaukee Ave bridges (their
// decks 182.15 and 182.2 m over the cut's middle, the ground between 180.4-181.3 m); the film's ground is flat, so the
// depth is taken from each (the film's Halsted and Milwaukee stay at street level, with the real clearance under them)
const CUT_E = -87.6465, CUT_W = -87.6511, CUT_TAPER = -87.6503;
const CUT_ROAD = [[-87.6505, 177.7], [-87.6500, 176.5], [-87.6497, 175.6], [-87.6494, 175.1], [-87.6490, 174.4], [-87.6486, 174.3], [-87.6482, 174.6],
  [-87.6479, 175.3], [-87.64767, 175.9], [-87.6474, 176.75], [-87.6471, 177.9], [-87.6468, 179.0], [-87.6466, 179.3]];
const CUT_GRADE = [[-87.6505, 180.8], [-87.6497, 182.0], [-87.6492, 181.0], [-87.6481, 181.0], [-87.64767, 182.0], [-87.6472, 180.9], [-87.6466, 179.8]];
const cutY = (lon) => Math.min(0, interp(CUT_ROAD, lon) - interp(CUT_GRADE, lon)) * Math.min(1, Math.max(0, (lon - CUT_W) / (CUT_TAPER - CUT_W)));
const deckY = (lon) => lon < CUT_E ? cutY(lon) : Math.max(0, interp(DECK, lon) - grade(lon));
// the cut's retaining walls, metres south and north of the middle line (LiDAR: the south wall ~15 m out, the north side a
// slope whose foot is ~18 m out), narrowing to the fill's width where the cut ends
const ease = (lon, w) => lon <= -87.6470 ? w : lon >= CUT_E ? HALF : w + (HALF - w) * (lon + 87.6470) / 0.0005;
const SOUTH_WALL = (lon) => ease(lon, 15), NORTH_WALL = (lon) => ease(lon, 18);

const ABUT_W = -87.64477, ABUT_E = -87.63928;           // the bridge's ends (where the DTM steps)
const SPLIT = -87.6390;                                  // east of here the two roadways part
const HALF = 13;                                         // half the shared structure's width, over the parapets
const ROAD_HALF = 6.5;                                   // half a roadway's, where they run apart
const GIRDER = 2.0, SLAB = 0.35;                         // under the road surface: the slab, then the girders below it
// the bents (lon) and the two river piers
const BENTS = [-87.64395, -87.64356, -87.64317, -87.64280, -87.64100, -87.64030, -87.63995, -87.63960];
const RIVER_PIERS = [-87.64252, -87.64148];

// OpenStreetMap's two roadways, west to east (the westbound one reversed), [lon, lat]
const EB = [[-87.65113, 41.892551], [-87.650891, 41.892559], [-87.650652, 41.892557], [-87.650437, 41.892545], [-87.649531, 41.892457],
  [-87.649227, 41.892427], [-87.648834, 41.892396], [-87.648525, 41.892379], [-87.648093, 41.892368], [-87.647509, 41.892375],
  [-87.646299, 41.89239], [-87.644744, 41.892404], [-87.643064, 41.89243], [-87.642653, 41.892436], [-87.64153, 41.892453],
  [-87.641319, 41.892457], [-87.639284, 41.892486], [-87.63899, 41.89249], [-87.638266, 41.892457], [-87.637794, 41.89243]];
const WB = [[-87.651213, 41.892655], [-87.650994, 41.892669], [-87.650764, 41.892673], [-87.650588, 41.892669], [-87.65028, 41.892674], [-87.649008, 41.892542], [-87.648465, 41.892493], [-87.648054, 41.892475], [-87.647808, 41.892478],
  [-87.647272, 41.892488], [-87.646239, 41.892501], [-87.64596, 41.892522], [-87.644882, 41.892526], [-87.643072, 41.892549],
  [-87.642779, 41.892552], [-87.641701, 41.892569], [-87.641413, 41.892573], [-87.63938, 41.892604], [-87.63901, 41.892611],
  [-87.638526, 41.892621], [-87.638252, 41.89263], [-87.63799, 41.892662], [-87.637795, 41.892721], [-87.637677, 41.892782],
  [-87.637232, 41.893047]];
const latOn = (line, lon) => {                           // a line's latitude at lon (the lines run west to east)
  for (let i = 1; i < line.length; i++) if (lon <= line[i][0]) return line[i - 1][1] + (line[i][1] - line[i - 1][1]) * (lon - line[i - 1][0]) / (line[i][0] - line[i - 1][0]);
  return line[line.length - 1][1];
};
const MID_SHIFT = 0.00001;                               // the LiDAR's deck sits ~1 m north of the middle of OSM's two lines
// the shared structure's middle line, from the UP North to the split, every ~2 m
const MID = []; for (let lon = CUT_W; lon <= SPLIT + 1e-9; lon += 0.000025) MID.push([lon, (latOn(EB, lon) + latOn(WB, lon)) / 2 + MID_SHIFT]);
// each roadway on its own: west of the shared part (at grade) and east of the split, nudged to meet the shared deck
const piece = (line, lon0, lon1, dLat) => {
  const out = [[lon0, latOn(line, lon0) + dLat]];
  for (const [lon, lat] of line) if (lon > lon0 + 1e-7 && lon < lon1 - 1e-7) out.push([lon, lat + dLat]);
  out.push([lon1, latOn(line, lon1) + dLat]);
  return out;
};
const splitMid = (latOn(EB, SPLIT) + latOn(WB, SPLIT)) / 2 + MID_SHIFT;
const EB_EAST = piece(EB, SPLIT, EB[EB.length - 1][0], splitMid - ROAD_HALF / 111070 - latOn(EB, SPLIT));
const WB_EAST = piece(WB, SPLIT, WB[WB.length - 1][0], splitMid + ROAD_HALF / 111070 - latOn(WB, SPLIT));
const midLat = (lon) => (latOn(EB, lon) + latOn(WB, lon)) / 2 + MID_SHIFT;
// the two streets that bridge the cut, [lon, lat]: Halsted St (OSM 26231831; its bridge 992397438, 22 m wide) and
// Milwaukee Ave (26231821; bridge 992397457, 21.8 m across), carried on past the walls
const HALSTED = [[-87.64766, 41.8921], [-87.64768, 41.8929]];
const MILWAUKEE = [[-87.650136 - 0.3 * 0.000751, 41.892832 + 0.3 * 0.000482], [-87.649385 + 0.3 * 0.000751, 41.89235 - 0.3 * 0.000482]];
const STREET_HALF = 11;

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// a line in local meters, densified, each point with its unit tangent and its normal to the left of west-to-east
// (north-ish: n = (tz, -tx)), and its height
function frame(L, line, step = 2) {
  const pts = line.map(([lon, lat]) => [...L(lon, lat), lon]), out = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, az, al] = pts[i], [bx, bz, bl] = pts[i + 1], len = Math.hypot(bx - ax, bz - az);
    if (len < 0.01) continue;
    const n = Math.max(1, Math.ceil(len / step));
    for (let k = 0; k < n; k++) { const f = k / n; out.push({ x: ax + (bx - ax) * f, z: az + (bz - az) * f, lon: al + (bl - al) * f }); }
  }
  const [lx, lz, ll] = pts[pts.length - 1]; out.push({ x: lx, z: lz, lon: ll });
  out.forEach((p, i) => {
    const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)], len = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    p.tx = (b.x - a.x) / len; p.tz = (b.z - a.z) / len; p.nx = p.tz; p.nz = -p.tx; p.y = deckY(p.lon);
  });
  return out;
}

// The ground the structure stands on, as closed rings of local meters [x0, z0, x1, z1, ..., x0, z0], for clearing
// OpenStreetMap's buildings (and keeping trees off): the shared structure, the two roadways east of the split, and the
// two at grade west of the UP North.
export function ohioFeederSite(origin = FILM_ORIGIN) {
  const L = local(origin);
  const ring = (line, half) => {
    const f = frame(L, line, 8), left = f.map((p) => [p.x + p.nx * half, p.z + p.nz * half]), right = f.map((p) => [p.x - p.nx * half, p.z - p.nz * half]).reverse();
    const r = [...left, ...right].flat(); return [...r, r[0], r[1]];
  };
  return [ring(MID.filter(([lon]) => lon <= CUT_E + 0.0001), 20), ring(MID.filter(([lon]) => lon >= CUT_E), HALF + 1),
    ring(EB_EAST, ROAD_HALF + 1), ring(WB_EAST, ROAD_HALF + 1)];
}

export function buildOhioFeeder({ THREE, origin = FILM_ORIGIN }) {
  const L = local(origin), g = new THREE.Group();
  g.name = "ohio-feeder";
  const B = {};
  const bin = (k) => B[k] || (B[k] = []);
  const tri = (k, a, b, c) => bin(k).push(...a, ...b, ...c);
  const quad = (k, a, b, c, d) => { tri(k, a, b, c); tri(k, a, c, d); };
  const at = (p, s, y) => [p.x + p.nx * s, y, p.z + p.nz * s];
  const onBridge = (lon) => lon > ABUT_W && lon < ABUT_E;

  // along a frame between lon0 and lon1: a strip from s0 to s1 at the deck plus dy (horizontal across)
  const S = (v, p) => typeof v === "function" ? v(p) : v;      // (an offset may vary along the line)
  const strip = (k, F, s0, s1, dy, lon0 = -Infinity, lon1 = Infinity, yOf = (p) => p.y, skip = null) => {
    for (let i = 0; i + 1 < F.length; i++) {
      const p = F[i], q = F[i + 1];
      if (q.lon <= lon0 || p.lon >= lon1) continue;
      if (skip && skip(p, q, (S(s0, p) + S(s1, p)) / 2)) continue;
      quad(k, at(p, S(s0, p), yOf(p) + dy), at(p, S(s1, p), yOf(p) + dy), at(q, S(s1, q), yOf(q) + dy), at(q, S(s0, q), yOf(q) + dy));
    }
  };
  // a vertical face at offset s, from bottom(p) to top(p)
  const face = (k, F, s, bottom, top, lon0 = -Infinity, lon1 = Infinity, skip = null) => {
    for (let i = 0; i + 1 < F.length; i++) {
      const p = F[i], q = F[i + 1];
      if (q.lon <= lon0 || p.lon >= lon1) continue;
      if (skip && skip(p, q, S(s, p))) continue;
      const pb = bottom(p), qb = bottom(q), pt = top(p), qt = top(q);
      if (pt - pb < 0.01 && qt - qb < 0.01) continue;
      quad(k, at(p, S(s, p), pb), at(q, S(s, q), qb), at(q, S(s, q), qt), at(p, S(s, p), pt));
    }
  };
  // a box across a frame point: from s0 to s1, along a0..a1, height y0..y1
  const box = (k, p, s0, s1, a0, a1, y0, y1) => {
    const P = (s, a, y) => [p.x + p.nx * s + p.tx * a, y, p.z + p.nz * s + p.tz * a];
    quad(k, P(s0, a0, y0), P(s1, a0, y0), P(s1, a0, y1), P(s0, a0, y1));
    quad(k, P(s0, a1, y0), P(s1, a1, y0), P(s1, a1, y1), P(s0, a1, y1));
    quad(k, P(s0, a0, y0), P(s0, a1, y0), P(s0, a1, y1), P(s0, a0, y1));
    quad(k, P(s1, a0, y0), P(s1, a1, y0), P(s1, a1, y1), P(s1, a0, y1));
    quad(k, P(s0, a0, y1), P(s1, a0, y1), P(s1, a1, y1), P(s0, a1, y1));
    quad(k, P(s0, a0, y0), P(s1, a0, y0), P(s1, a1, y0), P(s0, a1, y0));
  };
  const nearest = (F, lon) => F.reduce((b, p) => Math.abs(p.lon - lon) < Math.abs(b.lon - lon) ? p : b, F[0]);

  const mid = frame(L, MID), ebE = frame(L, EB_EAST), wbE = frame(L, WB_EAST);
  const posts = [];                                       // the rail's posts: [x, y, z]
  // where a street crosses over the cut (to break the walls' parapets there): within its bridge's half-width
  const streetSegs = [HALSTED, MILWAUKEE].map((ln) => [...L(...ln[0]), ...L(...ln[1])]);
  const onStreet = (x, z) => streetSegs.some(([ax, az, bx, bz]) => {
    const dx = bx - ax, dz = bz - az, f = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    return Math.hypot(x - ax - f * dx, z - az - f * dz) < STREET_HALF + 0.3;
  });
  const crossed = (p, q, s) => onStreet((p.x + q.x) / 2 + p.nx * s, (p.z + q.z) / 2 + p.nz * s);
  const railAlong = (F, s, lon0 = -Infinity, lon1 = Infinity, base = (p) => p.y, skip = null) => {
    face("steel", F, s, (p) => base(p) + 1.28, (p) => base(p) + 1.38, lon0, lon1, skip);                   // the top rail
    strip("steel", F, (p) => S(s, p) - 0.06, (p) => S(s, p) + 0.06, 1.38, lon0, lon1, base, skip);
    let run = 0;
    for (let i = 0; i + 1 < F.length; i++) {
      const p = F[i], q = F[i + 1]; if (p.lon < lon0 || p.lon > lon1) continue;
      run += Math.hypot(q.x - p.x, q.z - p.z);
      if (run >= 2.4 && !(skip && skip(p, q, S(s, p)))) { run = 0; posts.push([p.x + p.nx * S(s, p), base(p) + 0.9, p.z + p.nz * S(s, p)]); }
    }
  };
  // a parapet whose outer face is at s (out = +1 north, -1 south): 0.4 m thick, 0.9 m tall, with the rail on top
  const parapet = (F, s, out, lon0, lon1, rail = true, base = (p) => p.y, skip = null) => {
    const si = (p) => S(s, p) - out * 0.4;
    face("concrete", F, s, base, (p) => base(p) + 0.9, lon0, lon1, skip);
    face("concrete", F, si, base, (p) => base(p) + 0.9, lon0, lon1, skip);
    strip("concrete", F, s, si, 0.9, lon0, lon1, base, skip);
    if (rail) railAlong(F, (p) => S(s, p) - out * 0.2, lon0, lon1, base, skip);
  };
  // the sides below the deck: on the bridge the slab's edge; on the fill a retaining wall down to the ground
  const sides = (F, s, lon0 = -Infinity) => {
    face("concrete", F, s, (p) => onBridge(p.lon) ? p.y - SLAB : 0, (p) => p.y, lon0);
  };
  // lane paint for one roadway: s of its left (yellow) and right (white) lines, with the two dashed lines between
  const paint = (F, left, right, lon0 = -Infinity, lon1 = Infinity) => {
    const w = 0.15, dir = Math.sign(left - right);
    strip("yellow", F, Math.min(left, left - dir * w), Math.max(left, left - dir * w), 0.02, lon0, lon1);
    strip("white", F, Math.min(right, right + dir * w), Math.max(right, right + dir * w), 0.02, lon0, lon1);
    for (const k of [1, 2]) {
      const s = left - dir * (0.15 + 3.6 * k);
      let run = 0;
      for (let i = 0; i + 1 < F.length; i++) {
        const p = F[i], q = F[i + 1]; if (q.lon <= lon0 || p.lon >= lon1) continue;
        const len = Math.hypot(q.x - p.x, q.z - p.z), on = run % 12 < 3; run += len;
        if (on) quad("white", at(p, s - w / 2, p.y + 0.02), at(p, s + w / 2, p.y + 0.02), at(q, s + w / 2, q.y + 0.02), at(q, s - w / 2, q.y + 0.02));
      }
    }
  };

  // ======== the shared structure ========
  strip("road", mid, -HALF, HALF, 0);
  sides(mid, HALF, CUT_E); sides(mid, -HALF, CUT_E);
  parapet(mid, HALF, 1, CUT_E); parapet(mid, -HALF, -1, CUT_E);
  // ======== the cut west of the UP North ========
  {
    const sw = (p) => -SOUTH_WALL(p.lon), nw = (p) => NORTH_WALL(p.lon), ground = () => 0;
    strip("road", mid, sw, -HALF, 0, -Infinity, CUT_E); strip("road", mid, HALF, nw, 0, -Infinity, CUT_E);   // the shoulders, out to the walls
    face("concrete", mid, sw, (p) => p.y, ground, -Infinity, CUT_E); face("concrete", mid, nw, (p) => p.y, ground, -Infinity, CUT_E);
    // a parapet and rail along the top of each wall, broken where Halsted and Milwaukee cross
    parapet(mid, (p) => -SOUTH_WALL(p.lon) - 0.4, -1, -Infinity, CUT_E, true, ground, crossed);
    parapet(mid, (p) => NORTH_WALL(p.lon) + 0.4, 1, -Infinity, CUT_E, true, ground, crossed);
    // the hole in the film's ground: the cut's outline at street level, into the stencil (as the river's and the streets'
    // dips under the UP North are), so the ground and the parks aren't drawn over it; the streets still are
    strip("hole", mid, sw, nw, 0, -Infinity, CUT_E, ground);
    // Halsted St and Milwaukee Ave over it: deck slabs at street level, sidewalks, parapets with a rail; the film's own
    // street runs over the middle 12 m
    for (const line of [HALSTED, MILWAUKEE]) {
      const pts = []; for (let f = 0; f <= 1.0001; f += 0.01) pts.push([line[0][0] + (line[1][0] - line[0][0]) * f, line[0][1] + (line[1][1] - line[0][1]) * f]);
      const over = pts.filter(([lon, lat]) => { const s = (lat - midLat(lon)) * 111070; return s > -SOUTH_WALL(lon) - 2.5 && s < NORTH_WALL(lon) + 2.5; });
      const F = frame(L, over, 1); F.forEach((p) => { p.y = 0; });
      const H = STREET_HALF, D = 1.3;                                  // half its width, the deck's depth
      strip("road", F, -6, 6, 0.004);
      strip("walk", F, -H + 0.4, -6, 0.02); strip("walk", F, 6, H - 0.4, 0.02);
      parapet(F, H, 1); parapet(F, -H, -1);
      face("concrete", F, H, () => -D, () => 0); face("concrete", F, -H, () => -D, () => 0);
      strip("concrete", F, -H, H, -D);
      for (const s of [-8, -2.7, 2.7, 8]) face("girder", F, s, () => -D - 0.6, () => -D);   // the girders' webs under the slab
      for (const p of [F[0], F[F.length - 1]]) box("concrete", p, -H, H, -0.6, 0.6, -6.5, -D);   // the abutments' seats
    }
  }
  face("concrete", mid, 0.3, (p) => p.y, (p) => p.y + 0.85); face("concrete", mid, -0.3, (p) => p.y, (p) => p.y + 0.85);   // the barrier between
  strip("concrete", mid, -0.3, 0.3, 0.85);
  paint(mid, 0.75, 11.75); paint(mid, -0.75, -11.75);        // westbound on the north half, eastbound on the south (each keeps left of the barrier)
  // under the bridge: the slab's soffit, and six plate girders with their bottom flanges
  strip("steel", mid, -HALF, HALF, -SLAB, ABUT_W, ABUT_E);
  for (const s of [-11, -6.6, -2.2, 2.2, 6.6, 11]) {
    face("girder", mid, s, (p) => p.y - SLAB - GIRDER, (p) => p.y - SLAB, ABUT_W, ABUT_E);
    strip("girder", mid, s - 0.3, s + 0.3, -SLAB - GIRDER, ABUT_W, ABUT_E);
  }
  // the abutments: the fill's end walls, square to the road, under the bridge's ends
  for (const [lon, a0, a1] of [[ABUT_W, -1.2, 0], [ABUT_E, 0, 1.2]]) {
    const p = nearest(mid, lon);
    box("concrete", p, -HALF, HALF, a0, a1, -0.3, p.y - SLAB);
  }
  // the bents: a cap beam under the girders on four round columns; the river piers: solid walls down into the water
  const cols = [];
  for (const lon of BENTS) {
    const p = nearest(mid, lon), top = p.y - SLAB - GIRDER;
    box("concrete", p, -HALF + 0.5, HALF - 0.5, -0.9, 0.9, top - 1.4, top);
    for (const s of [-10.2, -3.6, 3.6, 10.2]) cols.push([p.x + p.nx * s, (top - 1.4 - 0.3) / 2 - 0.15, p.z + p.nz * s, top - 1.4 + 0.3]);
  }
  for (const lon of RIVER_PIERS) {
    const p = nearest(mid, lon), top = p.y - SLAB - GIRDER;
    box("concrete", p, -HALF + 0.8, HALF - 0.8, -1.3, 1.3, -6, top);
    box("concrete", p, -HALF + 0.3, HALF - 0.3, -1.6, 1.6, top - 1.0, top);            // its cap, a little proud
  }

  // ======== the two roadways east of the split, and at grade west of the UP North ========
  for (const [F, left] of [[ebE, ROAD_HALF], [wbE, -ROAD_HALF]]) {   // (eastbound's left is north, westbound's south)
    strip("road", F, -ROAD_HALF, ROAD_HALF, 0);
    sides(F, ROAD_HALF); sides(F, -ROAD_HALF);
    parapet(F, ROAD_HALF, 1); parapet(F, -ROAD_HALF, -1);
    paint(F, left - Math.sign(left) * 0.9, -left + Math.sign(left) * 0.9);
  }

  // ======== one mesh a material ========
  const MAT = {
    road: new THREE.MeshStandardMaterial({ color: 0x5f6265, roughness: 0.95, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }),
    concrete: new THREE.MeshStandardMaterial({ color: 0xb4b0a6, roughness: 0.9, side: THREE.DoubleSide }),
    steel: new THREE.MeshStandardMaterial({ color: 0x7c827f, roughness: 0.7, metalness: 0.2, side: THREE.DoubleSide }),
    girder: new THREE.MeshStandardMaterial({ color: 0x5d6863, roughness: 0.75, metalness: 0.2, side: THREE.DoubleSide }),
    white: new THREE.MeshBasicMaterial({ color: 0xd8d8d2, side: THREE.DoubleSide }),
    yellow: new THREE.MeshBasicMaterial({ color: 0xd6b23a, side: THREE.DoubleSide }),
    walk: new THREE.MeshStandardMaterial({ color: 0xa9aaa3, roughness: 0.95, side: THREE.DoubleSide }),
    hole: new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false, depthWrite: false,
      stencilWrite: true, stencilRef: 2, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp }),
  };
  let triangles = 0;
  for (const [k, p] of Object.entries(B)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, MAT[k]);
    mesh.name = `ohio-feeder-${k}`;
    mesh.castShadow = k !== "white" && k !== "yellow" && k !== "hole"; mesh.receiveShadow = k !== "hole";
    if (k === "hole") mesh.renderOrder = -1;
    g.add(mesh);
    triangles += p.length / 9;
  }
  // the columns (1.3 m round) and the rail's posts, instanced
  if (cols.length) {
    const cg = new THREE.CylinderGeometry(0.65, 0.65, 1, 16), cm = new THREE.InstancedMesh(cg, MAT.concrete, cols.length), m = new THREE.Matrix4();
    cols.forEach(([x, , z, top], i) => { const y0 = -0.3; m.makeScale(1, top - y0, 1).setPosition(x, (top + y0) / 2, z); cm.setMatrixAt(i, m); });
    cm.name = "ohio-feeder-columns"; cm.castShadow = cm.receiveShadow = true; g.add(cm);
  }
  if (posts.length) {
    const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.08, 0.48, 0.08), MAT.steel, posts.length), m = new THREE.Matrix4();
    posts.forEach(([x, y, z], i) => { m.makeTranslation(x, y + 0.24, z); pm.setMatrixAt(i, m); });
    pm.name = "ohio-feeder-posts"; g.add(pm);
  }
  g.userData = { triangles, drawCalls: g.children.length };
  return g;
}
