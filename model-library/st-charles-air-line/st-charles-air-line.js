// The St. Charles Air Line at 16th St (v2), from the yards west of the South Branch, over its bascule bridge, across the
// Rock Island and Clark St, over State, Wabash and Michigan on steel, to where it curves south into the Illinois
// Central (Metra Electric) east of Indiana Ave; and beside it the Baltimore & Ohio Chicago Terminal's abandoned viaduct
// over the Amtrak yard's south end, from Canal St to its own bascule. Two Strauss heel-trunnion bascules stand side by
// side on the river's west bank, their leaves reaching east: the St. Charles Air Line Bridge (CN, two tracks, the SOUTH
// one, OSM way 705676123) and the B&OCT Railroad Bridge (one track, the NORTH one, 17 m upstream, OSM way 1025324121).
// HAER's caption calls the B&OCT's a "lift bridge", but every photo shows a Strauss heel-trunnion bascule like its
// neighbour (a leaf turning on a trunnion at its heel, an overhead counterweight truss turning on the top of a steel
// tower, a link between them), so it is drawn as one. By default the Air Line's leaf is drawn lowered and the
// B&OCT's raised, as it has stood since it closed (options `southUp`, `northUp`; true means raised).
//
// Measured
//   - Alignments: OpenStreetMap (ways 56179927, 56179943, 1324188966/7, 56179949, 56179954/5, 1392246802/3/7/8, the
//     two bascules and bridgehouses), as saved by the roosevelt-yards and rock-island-line runs; OSM stops at -87.6290,
//     so east of there the line is traced from the 2022 LiDAR (its surface band and its fill). The B&OCT viaduct is not
//     in OSM: traced from the LiDAR's surface band (41.86135 at Canal St to 41.86108 at the river).
//   - Heights, 2022 Cook County LiDAR (ISGS DTM and DSM), top of rail NAVD88: Air Line over the yards 184.2 m at the
//     west end, rising to 190.0 m over Canal St's bridge (-87.6392), down to 185.0 m at the bascule's heel; east bank
//     183.9 m, 182.7-183.5 m across the Rock Island (a flat crossing: both on the same fill) and Clark St (street
//     178.6 m: 4.9 m under the bed), 184.3 m at State St; the steel viaduct State St to Michigan Ave 184.4-185.6 m over
//     streets at 180.3-180.8 m; fill 185.6-185.7 m to Indiana Ave (a 32 m opening, street 180.7 m), then down to
//     180.9 m where it meets the IC at 41.8590. B&OCT 187.1 m at Canal St, 187.0 m over the yard, 185.0 m at its heel.
//     The yard under both is 179.0-179.3 m, the river 175.6 m.
//   - Both leaves stood raised in the spring 2022 LiDAR (returns to 232 m and 226 m over the heels), as in the 2021
//     and 2022 Commons photos; the Air Line's is normally down (2003-2019 photos), the B&OCT's always up.
//   - Spans: Air Line leaf 71 m between OSM's ends (Wikipedia: 220 ft = 67 m since 1930), B&OCT leaf 53 m.
// From the photos (model-library/st-charles-air-line/st-charles-air-line.md, v2 rows), scaled from the leaves' lengths, so approximate
//   - Air Line leaf: a through Warren truss with verticals, 7 panels, the top chord falling from 12 m to 8 m over
//     the rail (2012 close-up and 2014 photos), a sloped end post at the toe; trusses 9.4 m apart. B&OCT leaf: parallel chords 9 m deep, 6 panels with
//     crossed diagonals, a square toe, trusses 6.8 m apart.
//   - Each tower: a steel frame on the heel pier, two sides outside the leaf, a front leg inclined from the main
//     trunnion to the counterweight trunnion (Air Line 31 m over the rail and 8 m west of the heel; B&OCT 26 m and 6 m),
//     a rear column 20 m (16 m) west, a frame girder at 20 m (17 m), X-bracing across the track above 8 m.
//   - Counterweights: two concrete slabs per bridge hanging outside the frame from the end of the counterweight truss
//     (Air Line 9 m along the track, 15 m tall, 2.6 m thick, the river-side lower corner cut off; B&OCT 7.5 x 11 x 2.2),
//     pale weathered concrete pocked with rows of small square recesses (HAER IL-157-11/12, the 2012 and 2014 photos).
//   - Operator's house: brick, on a bracket on the Air Line's south side at deck level; a plated machinery house on
//     the tower's platform. Paint: dark rust-brown (Air Line), more orange rust (B&OCT).
//   - Viaducts over the yards (Canal St 2019, May 2022, October 2021): the Air Line on deck plate girders 2.4 m deep
//     with vertical stiffeners, a pale concrete deck edge and a two-pipe railing, on concrete portal bents (two square
//     columns, a cap with haunches) every 14 m; the B&OCT on rust-coloured deck girders 2.0 m deep on round-ended
//     concrete wall piers every 19 m, through girders 2.8 m deep on its last 50 m to the bascule (HAER IL-157-6), no
//     rails, a weedy deck. Just west of the Air Line's bascule a grassed fill (2022 aerials). East of the river the
//     fill has open slopes (2019 photos at Clark St), and the short street spans are through plate girders.
// Assumed
//   - The film's ground is flat: y = NAVD88 - 179.05 m (so the yard bed, 179.2 m, sits at the yards model's 0.15 m).
//     The river is drawn by the city layer; piers go down to y = -3.45 (175.6 m).
//   - Panel lengths, member sizes, the frame's exact geometry, the counterweights' sizes, the link points, the raised
//     angle (82 degrees), the counterweights' tilt when raised (half the leaf's angle), bent spacing east of the river
//     (18 m), the Air Line's grassed fill from -87.6366 to the heel and its slopes (1:0.9) are not measured.
//   - The Rock Island crosses the Air Line at grade on the same fill (16th St); the rock-island-line model draws its
//     tracks at the film's ground, so here a 66 m through-girder bridge with one middle bent carries the Air Line over
//     the Rock Island and Clark St (v1 had bents every 18 m there).
//   - No signals or catenary; the B&OCT ends at abutments at Canal St and 30 m east of the river.
// v3 (2026-12-08, Steven: "notice the shapes of the latticework on the photo"; "the two bridges ... are identical"):
// the two bascules rebuilt from one design (BAS) to the 2014 photo, Steven's crop of it and HAER IL-157-11/12; this
// replaces the leaf, tower, counterweight and paint notes above. Primary members (chords, end posts, main diagonals,
// tower legs, the counterweight frame's triangles, the links) are built-up boxes 0.9-1.5 m deep with gusset plates;
// secondary members (the leaf's verticals, counters, struts and portals, the tower's X bracing and rear portal, the
// frame's sub-members and sway bracing) are laced: two light flanges and instanced lacing bars. Leaf: Warren with laced
// verticals, top chord 12 m at the heel to 8 m, sloped end post, trusses 9.4 m apart on both bridges, panels ~10 m
// (Air Line 7 over 71 m, B&OCT 5 over its 53 m between OSM's ends: the alignments are kept). Tower: an inclined front
// leg from the heel to the counterweight trunnion (25 m over the rail, 15 m behind the heel), a rear column 29 m
// behind, X bracing across only at the back and over the trunnion (nothing in the leaf's or frame's swing). Frame: a
// straight top chord from the counterweight end (25 m behind C) to the link pin over C, heavy diagonals down to C,
// two big triangles with laced sub-members; the link from the leaf's top chord at the heel to the frame's pin, parallel
// to heel trunnion-C (a parallelogram: the frame turns through the leaf's angle). Counterweights: two faceted concrete
// blocks 11 x 17 x 2.4 m on pins under the frame's end, plumb, grey (south) and tan (north), with rows of pockets; when
// a leaf is raised they drop ~25 m, ending up to 11 m below the yard (in a pit; assumed). Paint near black.
// Heights checked against the 2022 DSM (v2's samples): the B&OCT's raised leaf reads >= 56 m over its rail (model
// 52 m), the frame 29-37 m over the Air Line's rail behind its heel with that leaf part-raised (~50 degrees) in
// spring 2022 (model 33 m at that angle); so the size was about right and v2's photo-match camera was wrong.
// Sources: model-library/st-charles-air-line/st-charles-air-line.md.
// Counts: v3 163,330 triangles (2,810 lacing bars instanced), 21 materials, either leaf state; v2 149,762 and 22;
// v1 97,430 and 9.
const FILM_ORIGIN = [-87.620063, 41.863968];
export const ST_CHARLES_AIR_LINE_CENTRE = [-87.6315, 41.8608];
export const ST_CHARLES_AIR_LINE_DATUM_NAVD88 = 179.05;
const Y0 = ST_CHARLES_AIR_LINE_DATUM_NAVD88, RIVER_Y = 175.6 - Y0;
const UP = 82 * Math.PI / 180;

// [lon, lat, top of rail NAVD88]
const AIR = [[-87.6442, 41.86072, 184.2], [-87.6430, 41.86073, 185.5], [-87.6420, 41.86073, 186.9], [-87.6410, 41.86073, 188.2],
  [-87.6400, 41.86074, 189.2], [-87.6392, 41.86076, 190.0], [-87.6385, 41.86077, 189.5], [-87.6378, 41.86085, 188.3],
  [-87.6370, 41.86091, 187.1], [-87.6360, 41.86093, 185.7], [-87.6352, 41.86094, 185.0], [-87.63497, 41.86094, 184.0],
  [-87.63411, 41.86094, 184.0], [-87.6337, 41.86091, 183.9], [-87.6331, 41.86087, 183.4], [-87.6318, 41.86065, 182.8],
  [-87.6308, 41.86048, 183.2], [-87.6302, 41.86046, 183.5], [-87.6296, 41.86058, 183.6], [-87.6290, 41.86071, 184.1],
  [-87.6280, 41.86078, 184.3], [-87.6265, 41.86081, 184.8], [-87.6250, 41.86084, 185.5], [-87.6240, 41.86086, 185.6],
  [-87.6222, 41.86090, 185.7], [-87.6214, 41.86078, 185.2], [-87.6208, 41.86048, 184.4], [-87.6203, 41.86000, 183.7],
  [-87.6200, 41.85950, 183.0], [-87.61992, 41.85929, 182.2], [-87.61985, 41.85900, 180.9]];
const BOCT = [[-87.6392, 41.86135, 187.1], [-87.6383, 41.86128, 187.1], [-87.6373, 41.86118, 187.0], [-87.6365, 41.86108, 186.2],
  [-87.6355, 41.86108, 185.4], [-87.63486, 41.86108, 185.0], [-87.63422, 41.86108, 185.0], [-87.6338, 41.86110, 184.2]];
// the pieces along each line, by longitude: [kind, lon0, lon1]; kinds in KINDS below
const AIR_PARTS = [["yard", -87.6442, -87.6366], ["fill", -87.6366, -87.63525], ["leaf", -87.63497, -87.63411], ["fill", -87.63395, -87.6334],
  ["span", -87.6334, -87.63309], ["fill", -87.63309, -87.63095], ["through", -87.63095, -87.63015], ["fill", -87.63015, -87.629],
  ["span", -87.629, -87.62865], ["fill", -87.62865, -87.628], ["viaduct", -87.628, -87.6239], ["fill", -87.6239, -87.62265],
  ["span", -87.62265, -87.62222], ["fill", -87.62222, -87.61985]];
const BOCT_PARTS = [["boct", -87.6392, -87.6356], ["bothrough", -87.6356, -87.635], ["leaf", -87.63486, -87.63422], ["fill", -87.6341, -87.6338]];
/*
 * The option `atGrade` (for a map where the rock-island-line model is raised onto its fill): between AT0 and AT1 the long bridge is replaced by
 * what is there: fill, a level crossing of the Rock Island, and a short girder span over Clark St alone. The two tracks become one before the
 * crossing (the 2025 aerial shows one line of track at the diamond and one on the north span): the south track carries on, along OSM's ways 56179954/5
 * and the aerial's span, and becomes the north track east of Clark St, where the freight line (the wells-wentworth-connector model) comes in as
 * the south one. Top of rail: 4.40 m over the map's ground across the Rock Island, 4.70 over Clark St (2022 LiDAR 4.3-4.4 and 4.6-4.7).
 */
const JUNCTION = [[-87.6323022, 41.8607165, 183.03], [-87.6318077, 41.8606328, 182.98], [-87.6315985, 41.8605977, 182.9], [-87.6313573, 41.8605581, 183.02], [-87.6311667, 41.8605275, 183.17], [-87.6310328, 41.8605049, 183.32], [-87.6309098, 41.8604833, 183.45], [-87.6308254, 41.8604689, 183.45], [-87.6307759, 41.8604608, 183.45], [-87.6306794, 41.8604464, 183.45], [-87.6306071, 41.8604356, 183.52], [-87.6305359, 41.8604284, 183.63], [-87.6304394, 41.8604284, 183.75], [-87.6303429, 41.8604392, 183.75], [-87.6301379, 41.8604689, 183.75], [-87.6300534, 41.8604851, 183.75], [-87.6297398, 41.8605662, 183.75], [-87.6294088, 41.8606402, 183.76]];
const AT0 = JUNCTION[0][0], AT1 = JUNCTION[JUNCTION.length - 1][0], CLARK = [-87.6304454, -87.6301343];   // the abutments' faces (LiDAR and aerial)
const SPAN_SOFFIT = 0.7;                                                    // rail to the underside of the floor: assumed, a shallow floor
const KINDS = {
  yard: { every: 14, depth: 2.4, bent: "portal" },                       // Air Line over the yards
  viaduct: { every: 18, depth: 2.0, bent: "portal" },                    // State St to Michigan Ave
  through: { every: 33, through: true, bent: "portal" },                 // over the Rock Island and Clark St
  span: { every: 1e9, through: true },                                   // short street spans
  boct: { every: 19, depth: 2.0, bent: "wall", gk: "girderBO" },
  bothrough: { every: 25, through: true, bent: "wall", gk: "girderBO" },
};
// streets under the State-Michigan viaduct (no bents within 9 m): State, Wabash, Michigan
const STREETS = [-87.62775, -87.6259, -87.6244];
// the two bascules (see the header)
const LEAVES = {
  south: { line: AIR, heel: -87.63497, toe: -87.63411, tracks: [-2, 2], house: true, name: "St. Charles Air Line Bridge" },
  north: { line: BOCT, heel: -87.63486, toe: -87.63422, tracks: [], house: false, name: "B&OCT Railroad Bridge" },
};
// v3: one design for both (Steven: "identical"), in metres from the heel (main) trunnion with the leaf lowered: x toward
// the river, y up from the top of rail, z across. The parallelogram: heel trunnion (0, 0), counterweight trunnion C,
// the link's pin on the leaf `link`, and its pin on the counterweight frame C + `link`; so the link stays parallel to
// the line from the heel trunnion to C and the frame turns through the leaf's angle.
const BAS = {
  hw: 4.7, panel: 10.2, h1: 12, h2: 8, yb: -1.4,              // leaf: trusses at ±hw; top chord 12 m at the heel to 8 m
  side: 5.3, base: -2.6, C: [-15, 25], rear: -29, strut: 12,  // tower: sides at ±side, inclined front leg to C, rear column
  link: [1.5, 11.6], lz: 6.15,                                // link pin on the leaf's top chord; the links at ±lz
  tz: 7.6, E: [-25, 8], Eb: [-25, 0], M: [-11, 9.9],          // counterweight frame at ±tz (over the blocks), nodes from C
  cwt: [11, 17, 2.4],                                        // each block: along the track, tall, thick
};

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// a [lon, lat, navd] line as points every `step` metres: {x, y, z, lon}
function dense(L, line, step = 3) {
  const out = [];
  for (let i = 0; i < line.length - 1; i++) {
    const [a0, a1, ah] = line[i], [b0, b1, bh] = line[i + 1];
    const [ax, az] = L(a0, a1), [bx, bz] = L(b0, b1);
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / step));
    for (let k = 0; k < n; k++) { const t = k / n; out.push({ x: ax + (bx - ax) * t, z: az + (bz - az) * t, y: ah + (bh - ah) * t - Y0, lon: a0 + (b0 - a0) * t }); }
  }
  const [l0, l1, lh] = line[line.length - 1], [x, z] = L(l0, l1);
  out.push({ x, z, y: lh - Y0, lon: l0 });
  return out;
}
const lerpP = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t, lon: a.lon + (b.lon - a.lon) * t });
// the stretch of a dense path between two longitudes, with interpolated ends
function sub(path, l0, l1) {
  const at = (lon) => { for (let i = 0; i < path.length - 1; i++) { const a = path[i], b = path[i + 1]; if ((lon - a.lon) * (lon - b.lon) <= 0) return lerpP(a, b, (lon - a.lon) / (b.lon - a.lon || 1)); } return null; };
  const out = [at(l0)];
  for (const p of path) if (p.lon > l0 && p.lon < l1) out.push(p);
  out.push(at(l1));
  return out.filter(Boolean);
}
// horizontal unit normal (to the left of travel) at each point
const normals = (path) => path.map((p, i) => { const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)]; const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1; return [dz / l, -dx / l]; });
const offset = (path, s) => { const n = normals(path); return path.map((p, i) => ({ ...p, x: p.x + n[i][0] * s, z: p.z + n[i][1] * s })); };
const pathLength = (path) => path.reduce((s, p, i) => (i ? s + Math.hypot(p.x - path[i - 1].x, p.z - path[i - 1].z) : 0), 0);
// call fn(point, normal, distance) every `step` metres along a path, starting at `start`
function walk(path, step, fn, start = 0) {
  const n = normals(path); let acc = start, run = 0;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i], l = Math.hypot(b.x - a.x, b.z - a.z);
    for (; acc < l; acc += step) fn(lerpP(a, b, acc / l), n[i], run + acc);
    acc -= l; run += l;
  }
}
// a seeded generator (no Math.random)
const rng = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

// ---- geometry into buckets: { material key: [x, y, z, ...] } ----
const tri = (A, a, b, c) => A.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
const quad = (A, a, b, c, d) => { tri(A, a, b, c); tri(A, a, c, d); };
// a cross-section prof(p) -> [[s, y], ...] swept along the path; closed joins the last vertex to the first; cap closes the ends
function sweep(A, path, prof, closed = true, cap = false) {
  const n = normals(path); let prev = null; const rings = [];
  path.forEach((p, i) => {
    const ring = prof(p).map(([s, y]) => [p.x + n[i][0] * s, y, p.z + n[i][1] * s]);
    if (prev) for (let k = 0; k < ring.length - (closed ? 0 : 1); k++) { const k2 = (k + 1) % ring.length; quad(A, prev[k], prev[k2], ring[k2], ring[k]); }
    prev = ring; rings.push(ring);
  });
  if (cap) for (const r of [rings[0], rings[rings.length - 1]]) for (let k = 1; k < r.length - 1; k++) tri(A, r[0], r[k], r[k + 1]);
}
// a box from point a to point b, w wide (horizontally across) and h high (across, in the vertical plane)
function beam(A, a, b, w, h) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1, D = d.map((v) => v / l);
  let s = [D[2], 0, -D[0]]; const sl = Math.hypot(...s);
  s = sl < 1e-6 ? [1, 0, 0] : s.map((v) => v / sl);
  const u = [s[1] * D[2] - s[2] * D[1], s[2] * D[0] - s[0] * D[2], s[0] * D[1] - s[1] * D[0]];
  const c = (p, i, j) => [p[0] + s[0] * i * w / 2 + u[0] * j * h / 2, p[1] + s[1] * i * w / 2 + u[1] * j * h / 2, p[2] + s[2] * i * w / 2 + u[2] * j * h / 2];
  const P = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const ra = P.map(([i, j]) => c(a, i, j)), rb = P.map(([i, j]) => c(b, i, j));
  for (let k = 0; k < 4; k++) quad(A, ra[k], ra[(k + 1) % 4], rb[(k + 1) % 4], rb[k]);
  quad(A, ra[0], ra[1], ra[2], ra[3]); quad(A, rb[0], rb[1], rb[2], rb[3]);
}
const box = (A, x0, y0, z0, x1, y1, z1) => beam(A, [(x0 + x1) / 2, y0, (z0 + z1) / 2], [(x0 + x1) / 2, y1, (z0 + z1) / 2], Math.abs(x1 - x0), Math.abs(z1 - z0));
// a convex polygon [[x, y], ...] in the x-y plane, extruded from z0 to z1
function prismZ(A, poly, z0, z1) {
  for (let k = 0; k < poly.length; k++) { const [a, b] = [poly[k], poly[(k + 1) % poly.length]]; quad(A, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]); }
  for (let k = 1; k < poly.length - 1; k++) { tri(A, [...poly[0], z0], [...poly[k], z0], [...poly[k + 1], z0]); tri(A, [...poly[0], z1], [...poly[k], z1], [...poly[k + 1], z1]); }
}
// a cylinder along z (trunnions, sheaves)
function cylZ(A, cx, cy, z0, z1, r, seg = 12) {
  const poly = []; for (let k = 0; k < seg; k++) { const a = 2 * Math.PI * k / seg; poly.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  prismZ(A, poly, z0, z1);
}
const KEYS = ["steelAir", "steelBO", "frame", "machinery", "grating", "girder", "girderBO", "railing", "concrete", "pier", "deck", "cwt", "cwtTan", "pocket",
  "ballast", "weeds", "tie", "rail", "railTop", "fill", "brick", "roof", "window"];
const bucket = () => Object.fromEntries(KEYS.map((k) => [k, []]));

// tracks on a path (top of rail at p.y): rails with a bright head, ties every 0.6 m, and ballast unless open deck
function track(B, path, offs, ballast = true) {
  for (const o of offs) {
    const t = offset(path, o);
    for (const r of [-0.7175, 0.7175]) {
      sweep(B.rail, t, (p) => [[r - 0.075, p.y - 0.17], [r + 0.075, p.y - 0.17], [r + 0.04, p.y - 0.01], [r - 0.04, p.y - 0.01]]);
      sweep(B.railTop, t, (p) => [[r - 0.037, p.y], [r + 0.037, p.y]], false);
    }
    walk(t, 0.6, (p, [nx, nz]) => {
      const ex = -nz * 0.12, ez = nx * 0.12, y = p.y - 0.17;
      quad(B.tie, [p.x + nx * 1.3 + ex, y, p.z + nz * 1.3 + ez], [p.x - nx * 1.3 + ex, y, p.z - nz * 1.3 + ez], [p.x - nx * 1.3 - ex, y, p.z - nz * 1.3 - ez], [p.x + nx * 1.3 - ex, y, p.z + nz * 1.3 - ez]);
    });
  }
  if (ballast) {
    const lo = Math.min(...offs) - 1.9, hi = Math.max(...offs) + 1.9;
    sweep(B.ballast, path, (p) => [[lo - 0.5, p.y - 0.65], [lo, p.y - 0.2], [hi, p.y - 0.2], [hi + 0.5, p.y - 0.65]], false);
  }
}
// the abandoned B&OCT's deck: weeds and dirt where the track was
const weeds = (B, path, hw) => sweep(B.weeds, path, (p) => [[-hw + 0.45, p.y - 0.62], [-hw + 0.6, p.y - 0.45], [hw - 0.6, p.y - 0.45], [hw - 0.45, p.y - 0.62]], false);

// a concrete portal bent across the line at p: two square columns, a cap and haunches; yc = underside of the girders
function bentPortal(B, p, nn, hw, yc) {
  const P = (s, y) => [p.x + nn[0] * s, y, p.z + nn[1] * s], cs = hw - 1.0;
  beam(B.concrete, P(-hw - 0.6, yc - 0.8), P(hw + 0.6, yc - 0.8), 1.8, 1.6);
  for (const s of [-cs, cs]) {
    beam(B.concrete, P(s, 0), P(s, yc - 1.6), 1.5, 1.5);
    const k = s > 0 ? -1 : 1;
    beam(B.concrete, P(s + k * 0.4, yc - 3.0), P(s + k * 1.9, yc - 1.5), 1.5, 0.8);
  }
}
// a round-ended concrete wall pier across the line at p, slightly battered, with a cap
function bentWall(B, p, nn, hw, yc) {
  const tx = -nn[1], tz = nn[0], L = hw + 0.4, r = 1.0, ring = [];
  for (let k = 0; k <= 5; k++) { const a = -Math.PI / 2 + Math.PI * k / 5; ring.push([L - r + Math.cos(a) * r, Math.sin(a) * r]); }
  for (let k = 0; k <= 5; k++) { const a = Math.PI / 2 + Math.PI * k / 5; ring.push([-(L - r) + Math.cos(a) * r, Math.sin(a) * r]); }
  const W = (s, t, y) => [p.x + nn[0] * s + tx * t, y, p.z + nn[1] * s + tz * t], f = 1.08, top = yc - 1.0;
  for (let k = 0; k < ring.length; k++) {
    const [s0, t0] = ring[k], [s1, t1] = ring[(k + 1) % ring.length];
    quad(B.concrete, W(s0 * f, t0 * f, 0), W(s1 * f, t1 * f, 0), W(s1, t1, top), W(s0, t0, top));
  }
  for (let k = 1; k < ring.length - 1; k++) tri(B.concrete, W(...ring[0], top), W(...ring[k], top), W(...ring[k + 1], top));
  beam(B.concrete, W(-L - 0.3, 0, yc - 0.5), W(L + 0.3, 0, yc - 0.5), 2.3, 1.0);
}
// a steel girder viaduct: deck girders under a concrete deck with curbs and a pipe railing, or through girders either
// side of the track; bents every `every` metres (none within 9 m of `avoid`), abutments at the ends
function viaduct(B, path, hw, { every = 18, depth = 2.0, bent = "portal", gk = "girder", through = false, avoid = [], abut = [true, true] } = {}) {
  const top = (p) => p.y - 0.65;                                          // deck top, under the ballast
  const bot = (p) => (through ? p.y - 1.5 : top(p) - 0.3 - depth);         // underside of the girders
  const G = B[gk];
  let face;                                                               // the girders' outer faces, for the stiffeners
  if (through) {
    sweep(B.deck, path, (p) => [[-hw + 0.3, p.y - 1.25], [hw - 0.3, p.y - 1.25], [hw - 0.3, top(p)], [-hw + 0.3, top(p)]], true, true);
    for (const s of [-hw, hw]) {
      sweep(G, path, (p) => [[s - 0.22, bot(p)], [s + 0.22, bot(p)], [s + 0.22, p.y + 1.3], [s - 0.22, p.y + 1.3]], true, true);
      sweep(G, path, (p) => [[s - 0.4, p.y + 1.3], [s + 0.4, p.y + 1.3], [s + 0.4, p.y + 1.42], [s - 0.4, p.y + 1.42]], true, true);
    }
    face = { s: hw + 0.28, y1: (p) => p.y + 1.3 };
  } else {
    sweep(B.deck, path, (p) => [[-hw, top(p) - 0.3], [hw, top(p) - 0.3], [hw, top(p)], [-hw, top(p)]], true, true);
    const n = hw > 4 ? 4 : 2;
    for (let k = 0; k < n; k++) {
      const s = -hw + 0.7 + (2 * hw - 1.4) * k / (n - 1);
      sweep(G, path, (p) => [[s - 0.2, bot(p) + 0.1], [s + 0.2, bot(p) + 0.1], [s + 0.2, top(p) - 0.3], [s - 0.2, top(p) - 0.3]], true, true);
      sweep(G, path, (p) => [[s - 0.38, bot(p)], [s + 0.38, bot(p)], [s + 0.38, bot(p) + 0.1], [s - 0.38, bot(p) + 0.1]], true, true);
    }
    for (const s of [-1, 1]) sweep(B.deck, path, (p) => [[s * hw, top(p) - 0.3], [s * (hw - 0.45), top(p) - 0.3], [s * (hw - 0.45), top(p) + 0.45], [s * hw, top(p) + 0.45]], true, true);
    for (const s of [-hw + 0.2, hw - 0.2]) for (const dy of [1.5, 0.95]) sweep(B.railing, path, (p) => [[s - 0.04, top(p) + dy - 0.07], [s + 0.04, top(p) + dy - 0.07], [s + 0.04, top(p) + dy], [s - 0.04, top(p) + dy]]);
    walk(path, 2.5, (p, nn) => { for (const s of [-hw + 0.2, hw - 0.2]) beam(B.railing, [p.x + nn[0] * s, top(p) + 0.45, p.z + nn[1] * s], [p.x + nn[0] * s, top(p) + 1.5, p.z + nn[1] * s], 0.07, 0.07); }, 1.2);
    face = { s: hw - 0.48, y1: (p) => top(p) - 0.3 };
  }
  walk(path, 1.6, (p, nn) => { for (const k of [-1, 1]) { const s = k * face.s; beam(G, [p.x + nn[0] * s, bot(p) + 0.1, p.z + nn[1] * s], [p.x + nn[0] * s, face.y1(p), p.z + nn[1] * s], 0.16, 0.16); } }, 0.8);
  const total = pathLength(path);
  walk(path, every, (p, nn, r) => {
    if (r < 4 || r > total - 4 || avoid.some((lon) => Math.abs(p.lon - lon) * 83000 < 9)) return;
    (bent === "wall" ? bentWall : bentPortal)(B, p, nn, hw, bot(p));
  }, every);
  path.forEach((p, i) => {   // abutments: a concrete wall across the line at each end
    if (!((i === 0 && abut[0]) || (i === path.length - 1 && abut[1]))) return;
    const q = path[i === 0 ? 1 : i - 1], l = Math.hypot(q.x - p.x, q.z - p.z) || 1, f = 1 / l;
    beam(B.concrete, [p.x + (q.x - p.x) * f, 0, p.z + (q.z - p.z) * f], [p.x + (q.x - p.x) * f, bot(p), p.z + (q.z - p.z) * f], 2.0, 2 * hw + 1.2);
  });
}
// fill with open grassed slopes (1:0.9), top 0.65 m under the rail, closed at the ends
function fill(B, path, hw) {
  sweep(B.fill, path, (p) => { const h = p.y - 0.65; return [[-hw - h * 0.9, 0], [-hw, h], [hw, h], [hw + h * 0.9, 0]]; }, false, true);
}
// a small building: walls, a flat roof with an overhang, windows on the long sides (along x)
function house(B, wall, x0, x1, y0, y1, z0, z1) {
  box(B[wall], x0, y0, z0, x1, y1, z1);
  box(B.roof, x0 - 0.3, y1, z0 - 0.3, x1 + 0.3, y1 + 0.3, z1 + 0.3);
  for (let x = x0 + 1.2; x < x1 - 0.8; x += 1.8) for (const z of [z0 - 0.04, z1 + 0.04]) box(B.window, x, y1 - 2.4, z - 0.02, x + 1.0, y1 - 1.0, z + 0.02);
}

// ---- v3 members: built-up box members with gusset plates, and open laced members whose lacing bars are instanced ----
const X3 = [1, 0, 0], Y3 = [0, 1, 0], Z3 = [0, 0, 1];
const vsub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], vadd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const vmul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], vunit = (a) => vmul(a, 1 / (Math.hypot(...a) || 1));
const vcross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// a built-up box member from a to b, d deep in the plane of its truss (normal n) and w across that plane
function mem(A, a, b, d, w, n = Z3) {
  const vert = Math.hypot(b[0] - a[0], b[2] - a[2]) < 1e-6;
  if (Math.abs(n[1]) > 0.9 || (vert && Math.abs(n[2]) > 0.9)) beam(A, a, b, d, w); else beam(A, a, b, w, d);
}
// a gusset plate at a joint of a truss in a z plane: s square, t thick (a little more than the members' width)
const gusset = (A, p, s, t) => beam(A, [p[0] - s / 2, p[1], p[2]], [p[0] + s / 2, p[1], p[2]], t, s);
// an open laced member: two light flanges d apart in its plane (normal n), with a zig-zag (or, with x2, double-X) of
// lacing bars between them; the bars go to `bars` as [from, to, normal, width] and are drawn as one InstancedMesh
function laced(A, bars, a, b, d, w, n = Z3, x2 = false) {
  const v = vsub(b, a), l = Math.hypot(...v), e = vunit(vcross(v, n)), f = d / 2 - 0.08;
  for (const s of [-f, f]) mem(A, vadd(a, vmul(e, s)), vadd(b, vmul(e, s)), 0.16, w, n);
  const k = Math.max(2, Math.round(l / Math.max(0.55, d * 1.1)));
  const P = (i, s) => vadd(vadd(a, vmul(v, i / k)), vmul(e, s));
  for (let i = 0; i < k; i++) {
    const s = i % 2 ? f : -f;
    bars.push([P(i, s), P(i + 1, -s), n, w]);
    if (x2) bars.push([P(i, -s), P(i + 1, s), n, w]);
  }
}

// The counterweight block as drawn with Sculta (Steven, 2026-12-08: "the sculta counterweights look nice, let's
// incorporate them into the v3"; the script is on the Desktop, model-previews-2026-11-26/st-charles-air-line/sculta-trial/):
// a 9 x 15 m profile (vertical ends, the bottom sloping up toward the river between chamfers) scaled to the block's size,
// 0.12 m chamfers round both faces, and square pockets 0.42 m across and 0.25 m deep, really recessed, in the same places
// on both faces. From its hanging pin (the middle of its top), centred at z = zc.
const SC_PROFILE = [[-4.5, 0], [4.5, 0], [4.5, -10.5], [3.2, -12.2], [1.0, -14.6], [-3.4, -15.0], [-4.5, -13.6]];
const SC_POCKETS = [-3.15, -1.4, -1.65, -1.4, 0.6, -1.4, 2.1, -1.4, 3.6, -1.4, -3.9, -2.25, -1.65, -2.25, -0.9, -2.25, 3.6, -2.25,
  -3.15, -3.1, -2.4, -3.1, -1.65, -3.1, 0.6, -3.1, -3.9, -3.95, -3.15, -3.95, -2.4, -3.95, 2.1, -3.95, -3.9, -4.8, -0.15, -4.8,
  1.35, -4.8, 3.6, -4.8, -3.15, -5.65, -0.9, -6.5, 2.85, -6.5, -3.15, -7.35, -1.65, -7.35, -0.9, -7.35, -0.15, -7.35, 1.35, -7.35,
  2.1, -7.35, -3.9, -8.2, 0.6, -8.2, -3.9, -9.05, -3.15, -9.05, -2.4, -9.05, -1.65, -9.05, 0.6, -9.05, 1.35, -9.05, -0.15, -9.9,
  -3.15, -10.75, -1.65, -10.75, -0.9, -10.75, -0.15, -10.75, 0.6, -10.75, 2.1, -10.75, 2.85, -10.75, 3.6, -10.75, -3.9, -11.6,
  -2.4, -11.6, -0.15, -11.6, 0.6, -11.6, -1.65, -12.45, -0.9, -12.45, 0.6, -12.45, 2.1, -12.45];     // lower-left corners, x, y
function scultaSlab(THREE, B, key, len, h, t, zc) {
  const sx = len / 9, sy = h / 15, bev = 0.12, dep = 0.25, s = 0.42;
  const P = SC_PROFILE.map(([x, y]) => [x * sx, y * sy]);
  // the profile moved in by `d` (it is convex and clockwise in x-y, so each edge moves to its right)
  const inset = (d) => P.map((_, k) => {
    const n = P.length, a0 = P[(k - 1 + n) % n], a1 = P[k], b1 = P[(k + 1) % n];
    const off = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return [dy / l * d * -1, -dx / l * d * -1]; };
    const o1 = off(a0, a1), o2 = off(a1, b1);
    const p1 = [a0[0] + o1[0], a0[1] + o1[1]], d1 = [a1[0] - a0[0], a1[1] - a0[1]], p2 = [a1[0] + o2[0], a1[1] + o2[1]], d2 = [b1[0] - a1[0], b1[1] - a1[1]];
    const den = d1[0] * d2[1] - d1[1] * d2[0], u = ((p2[0] - p1[0]) * d2[1] - (p2[1] - p1[1]) * d2[0]) / den;
    return [p1[0] + d1[0] * u, p1[1] + d1[1] * u];
  });
  const area = (Q) => Math.abs(Q.reduce((a, p, k) => a + p[0] * Q[(k + 1) % Q.length][1] - Q[(k + 1) % Q.length][0] * p[1], 0));
  const shrink = (d) => { const a = inset(d), b = inset(-d); return area(a) < area(b) ? a : b; };   // whichever way is in
  const F = shrink(bev);
  const zA = zc - t / 2, zB = zc + t / 2;
  // the sides, and the chamfers from the sides to each face
  for (let k = 0; k < P.length; k++) {
    const k2 = (k + 1) % P.length;
    quad(B[key], [...P[k], zA + bev], [...P[k2], zA + bev], [...P[k2], zB - bev], [...P[k], zB - bev]);
    quad(B[key], [...P[k], zA + bev], [...P[k2], zA + bev], [...F[k2], zA], [...F[k], zA]);
    quad(B[key], [...P[k], zB - bev], [...P[k2], zB - bev], [...F[k2], zB], [...F[k], zB]);
  }
  // pockets that fit inside the face, 0.3 m clear of its edge
  const lim = shrink(bev + 0.3), cr = (x, y) => lim.map((p, k) => { const q = lim[(k + 1) % lim.length]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]); });
  const inside = (x, y) => { const c = cr(x, y); return c.every((v) => v <= 0) || c.every((v) => v >= 0); };
  const holes = [];
  for (let i = 0; i < SC_POCKETS.length; i += 2) {
    const x = SC_POCKETS[i] * sx, y = SC_POCKETS[i + 1] * sy;
    if (inside(x, y) && inside(x + s, y) && inside(x + s, y + s) && inside(x, y + s)) holes.push([[x, y], [x + s, y], [x + s, y + s], [x, y + s]]);
  }
  // each face: the outline with the pockets as holes, triangulated; each pocket's four walls and its dark back
  const V = (p) => new THREE.Vector2(p[0], p[1]), contour = F.map(V), hv = holes.map((hh) => hh.map(V));
  const tris = THREE.ShapeUtils.triangulateShape(contour, hv), all = [...F, ...holes.flat()];
  for (const [z, dz] of [[zA, 1], [zB, -1]]) {
    for (const [a, b, c] of tris) tri(B[key], [...all[a], z], [...all[b], z], [...all[c], z]);
    for (const hh of holes) {
      for (let k = 0; k < 4; k++) { const p = hh[k], q = hh[(k + 1) % 4]; quad(B[key], [...p, z], [...q, z], [...q, z + dz * dep], [...p, z + dz * dep]); }
      quad(B.pocket, [...hh[0], z + dz * dep], [...hh[1], z + dz * dep], [...hh[2], z + dz * dep], [...hh[3], z + dz * dep]);
    }
  }
}

// one counterweight block, from its hanging pin (the middle of its top): `len` along the track, `h` tall, `t` thick,
// centred at z = zc; vertical sides, the bottom sloping up toward the river between chamfers, the outer face bevelled
// (faceted), rows of small square pockets on both faces
function slab(B, key, len, h, t, zc, seed) {
  const a = len / 2, poly = [[a, 0], [-a, 0], [-a, -h + 1.0], [-a + 1.2, -h], [a - 1.8, -h + 1.6], [a, -h + 3.8]];
  const out = Math.sign(zc), zi = zc - out * t / 2, zb = zc + out * (t / 2 - 0.35), zo = zc + out * t / 2;
  const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const shrink = (k) => poly.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]), inset = shrink(0.94);
  prismZ(B[key], poly, zi, zb);
  for (let k = 0; k < poly.length; k++) { const k2 = (k + 1) % poly.length; quad(B[key], [...poly[k], zb], [...poly[k2], zb], [...inset[k2], zo], [...inset[k], zo]); }
  for (let k = 1; k < inset.length - 1; k++) tri(B[key], [...inset[0], zo], [...inset[k], zo], [...inset[k + 1], zo]);
  const lim = shrink(0.84), inside = (x, y) => lim.every((p, k) => { const q = lim[(k + 1) % lim.length]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) <= 0; });
  const R = rng(seed), s = 0.36;
  for (let y = -1.4; y > -h + 1; y -= 0.95) {
    let x = -a + 0.8;
    while (x < a - 0.8) {
      if (R() < 0.3) for (let j = 2 + Math.floor(R() * 3); j > 0; j--, x += 0.55) {
        if (!inside(x, y) || !inside(x + s, y + s)) continue;
        for (const z of [zo + out * 0.02, zi - out * 0.02]) quad(B.pocket, [x, y, z], [x + s, y, z], [x + s, y + s, z], [x, y + s, z]);
      }
      x += 0.55 * (1 + Math.floor(R() * 3));
    }
  }
}

// one Strauss heel-trunnion bascule from the shared design BAS: the static tower, piers, houses and links into S (their
// lacing bars into Sb); the leaf, the counterweight frame and the blocks as their own groups, turned by `angle`
function bascule(THREE, g, S, Sb, emit, lace, L, spec, angle, key) {
  const path = dense(L, spec.line), D = BAS, ST = "steelAir", F = S[ST];
  const heel = sub(path, spec.heel - 0.00001, spec.heel + 0.00001)[0];
  const toe = sub(path, spec.toe - 0.00001, spec.toe + 0.00001)[0];
  const X = heel.x, Yh = heel.y, Z = heel.z, len = toe.x - X, hw = D.hw, base = Yh + D.base, [lx, ly] = D.link;
  // heel pier under the tower (narrow enough for the blocks to pass outside it), and the rest pier at the toe
  box(S.pier, X + D.rear - 2.5, RIVER_Y, Z - D.side - 0.9, X + 2.5, base, Z + D.side + 0.9);
  box(S.pier, X + len - 1.5, RIVER_Y, Z - hw - 1.5, X + len + 4, Yh - 2.0, Z + hw + 1.5);

  // ---- the leaf, in its own frame: x along the leaf from the heel trunnion, y from the top of rail, z across ----
  const Lf = bucket(), Lb = [], M_ = Lf[ST], P = Math.max(4, Math.round(len / D.panel)), xs = [];
  for (let i = 0; i <= P; i++) xs.push(len * i / P);
  const topN = P - 1, H = (x) => D.h1 + (D.h2 - D.h1) * x / xs[topN], yb = D.yb;
  for (const z of [-hw, hw]) {
    const T = (i) => [xs[i], H(xs[i]), z], Bt = (i) => [xs[i], yb, z];
    mem(M_, Bt(0), [len, yb, z], 1.2, 0.8);                                            // bottom chord
    for (let i = 0; i < topN; i++) mem(M_, T(i), T(i + 1), 1.1, 0.8);                  // top chord
    mem(M_, Bt(0), T(0), 1.3, 0.9);                                                    // heel post
    mem(M_, T(topN), [len, yb, z], 1.1, 0.8);                                          // sloped end post
    for (let i = 0; i < topN; i++) {
      const down = i % 2 === 0;
      mem(M_, down ? T(i) : Bt(i), down ? Bt(i + 1) : T(i + 1), 0.9, 0.7);             // main diagonals (Warren)
      if (i > 0 && i < topN - 1) laced(M_, Lb, down ? Bt(i) : T(i), down ? T(i + 1) : Bt(i + 1), 0.5, 0.45); // light counters
    }
    for (let i = 1; i <= topN; i++) laced(M_, Lb, Bt(i), T(i), 0.8, 0.6, Z3, true);    // laced verticals
    for (let i = 0; i <= topN; i++) { gusset(M_, T(i), 2.2, 0.95); gusset(M_, Bt(i), 2.2, 0.95); }
    gusset(M_, [len, yb, z], 1.8, 0.95);
  }
  for (let i = 0; i <= P; i++) {
    const x = xs[i];
    mem(M_, [x, yb, -hw], [x, yb, hw], 1.0, 0.5, X3);                                  // floor beams
    if (i > topN) continue;
    const y = H(x);
    if (i === 0 || i === topN) {                                                       // portals at the heel and the end post
      laced(M_, Lb, [x, y - 1.0, -hw], [x, y - 1.0, hw], 1.6, 0.5, X3, true);
      for (const s of [-1, 1]) mem(M_, [x, y - 4.5, s * hw], [x, y - 1.8, s * (hw - 2.6)], 0.6, 0.5, X3);
    } else laced(M_, Lb, [x, y - 0.5, -hw], [x, y - 0.5, hw], 0.9, 0.4, X3);           // top struts
    if (i < topN) for (const s of [-1, 1]) mem(M_, [x, y, s * hw], [xs[i + 1], H(xs[i + 1]), -s * hw], 0.25, 0.25, Y3); // top laterals
  }
  for (const o of spec.tracks.length ? spec.tracks : [0]) for (const d of [-1, 1]) beam(M_, [0, -0.75, -o + d], [len, -0.75, -o + d], 0.3, 0.9); // stringers
  box(Lf.grating, 0, -0.32, -hw + 0.4, len, -0.22, hw - 0.4);
  if (spec.tracks.length) track(Lf, [0, len / 2, len].map((x) => ({ x, y: 0, z: 0, lon: 0 })), spec.tracks.map((o) => -o), false);
  cylZ(Lf.machinery, 0, 0, -hw - 0.7, hw + 0.7, 0.8);                                  // heel trunnion
  cylZ(Lf.machinery, lx, ly, -D.lz - 0.35, D.lz + 0.35, 0.45);                         // the links' pin
  const leaf = new THREE.Group(); leaf.name = `${key}-leaf`; leaf.position.set(X, Yh, Z); leaf.rotation.z = angle;
  emit(Lf, leaf); lace(Lb, leaf); g.add(leaf);

  // ---- the tower: two sides outside the leaf, an inclined front leg from the heel to the counterweight trunnion C, a
  // rear column, a top girder, a middle girder and laced X bracing; across the track only at the back and over C ----
  const C = [X + D.C[0], Yh + D.C[1]], xr = X + D.rear, ys = Yh + D.strut, x0 = X - 1.5, zs = D.side;
  const legX = (y) => x0 + (C[0] - x0) * (y - base) / (C[1] - base), xm = (xr + legX(ys)) / 2;
  for (const z of [Z - zs, Z + zs]) {
    const p = (x, y) => [x, y, z];
    mem(F, p(x0, base), p(...C), 1.5, 1.1);                                            // inclined front leg
    mem(F, p(xr, base), p(xr, C[1]), 1.4, 1.1);                                         // rear column
    mem(F, p(xr, C[1]), p(...C), 1.5, 1.1);                                             // top girder
    mem(F, p(xr, ys), p(legX(ys), ys), 1.1, 0.9);                                       // middle girder
    laced(F, Sb, p(xr, base), p(legX(ys), ys), 0.9, 0.6, Z3, true); laced(F, Sb, p(x0, base), p(xr, ys), 0.9, 0.6, Z3, true);
    laced(F, Sb, p(xr, ys), p(...C), 0.9, 0.6, Z3, true); laced(F, Sb, p(legX(ys), ys), p(xr, C[1]), 0.9, 0.6, Z3, true);
    laced(F, Sb, p(xm, base), p(xm, C[1]), 0.8, 0.6, Z3, true);
    for (const q of [p(x0 - 0.5, base + 1.2), p(xr, base + 1.2), p(xr, ys), p(legX(ys), ys), p(xr, C[1]), p(...C)]) gusset(F, q, 2.6, 1.2);
  }
  mem(F, [xr, ys, Z - zs], [xr, ys, Z + zs], 1.3, 1.0, X3);                             // rear portal: girders, laced X, knees
  mem(F, [xr, C[1], Z - zs], [xr, C[1], Z + zs], 1.3, 1.0, X3);
  for (const s of [-1, 1]) {
    laced(F, Sb, [xr, ys + 0.7, Z - s * zs], [xr, C[1] - 0.7, Z + s * zs], 1.0, 0.6, X3, true);
    mem(F, [xr, ys - 4, Z + s * zs], [xr, ys - 0.6, Z + s * (zs - 3)], 0.8, 0.7, X3);
  }
  mem(F, [C[0], C[1] + 1.0, Z - zs], [C[0], C[1] + 1.0, Z + zs], 1.4, 1.0, X3);         // strut over the trunnion
  cylZ(S.machinery, C[0], C[1], Z - D.tz - 0.7, Z + D.tz + 0.7, 0.8);                   // counterweight trunnion
  // machinery house on a platform at the middle girder, behind the leaf's swing and below the frame's
  box(S.grating, xr + 0.6, ys + 0.5, Z - zs, X - 17, ys + 0.65, Z + zs);
  mem(F, [X - 17.5, ys, Z - zs], [X - 17.5, ys, Z + zs], 1.0, 0.6, X3);
  house(S, "machinery", X - 27, X - 20, ys + 0.65, ys + 4.0, Z - 3.8, Z + 3.8);
  // operator's house on a bracket on the south side at deck level, outside the blocks' swing
  if (spec.house) {
    const z0 = Z + D.tz + 1.6;
    box(S.frame, X - 12, Yh - 1.1, Z + zs, X - 3.5, Yh - 0.6, z0 + 3.8);
    box(S.grating, X - 12, Yh - 0.6, Z + hw + 0.6, X - 3.5, Yh - 0.5, z0);
    house(S, "brick", X - 11.5, X - 4, Yh - 0.6, Yh + 3.6, z0, z0 + 3.6);
  }

  // ---- the counterweight frame, in its own frame from C: two heavy triangles (end E, Eb; top chord node M; the link pin
  // T over C) with laced sub-members, over the two blocks; turning through the leaf's angle ----
  const Ar = bucket(), Ab = [], A_ = Ar[ST], T = D.link, O = [0, 0];
  for (const z of [-D.tz, D.tz]) {
    const p = ([x, y]) => [x, y, z], mid = (u, v) => p([(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]);
    mem(A_, p(D.E), p(D.M), 1.3, 1.0); mem(A_, p(D.M), p(T), 1.3, 1.0);                // straight top chord
    mem(A_, p(D.Eb), p(O), 1.3, 1.0);                                                  // bottom chord
    mem(A_, p(D.E), p(D.Eb), 1.4, 1.1);                                                // end post over the block
    mem(A_, p(D.E), p(O), 1.1, 0.9); mem(A_, p(D.M), p(O), 1.1, 0.9);                 // heavy diagonals down to the trunnion
    mem(A_, p(O), p(T), 1.3, 1.0);                                                     // post up to the link pin
    for (const [a, b, c] of [[D.E, D.Eb, O], [D.E, O, D.M], [D.M, O, T]]) {             // laced sub-members in each triangle
      laced(A_, Ab, mid(a, b), mid(b, c), 0.7, 0.5); laced(A_, Ab, mid(b, c), mid(c, a), 0.7, 0.5); laced(A_, Ab, mid(c, a), mid(a, b), 0.7, 0.5);
      laced(A_, Ab, p(b), mid(c, a), 0.7, 0.5);
    }
    for (const q of [D.E, D.Eb, D.M, T, O]) gusset(A_, p(q), 2.6, 1.2);
  }
  mem(A_, [T[0], T[1], -D.tz], [T[0], T[1], D.tz], 1.1, 0.8, X3);                         // sway bracing between the trusses
  for (const s of [-1, 1]) laced(A_, Ab, [0.3, 3.5, -s * D.tz], [T[0] - 0.1, T[1] - 0.9, s * D.tz], 0.8, 0.5, X3); // (none at M: raised, it passes the machinery house)
  cylZ(Ar.machinery, T[0], T[1], -D.tz - 0.4, D.tz + 0.4, 0.45);                        // the links' pin
  for (const s of [-1, 1]) cylZ(Ar.machinery, D.Eb[0], D.Eb[1], s * D.tz - 1.4, s * D.tz + 1.4, 0.5); // the blocks' pins
  const arm = new THREE.Group(); arm.name = `${key}-counterweight-truss`; arm.position.set(C[0], C[1], Z); arm.rotation.z = angle;
  emit(Ar, arm); lace(Ab, arm); g.add(arm);
  // the two blocks hang on pins under the frame's end and stay plumb: grey on the south side, tan on the north
  const Cw = bucket(), [cl, ch, ct] = D.cwt;
  scultaSlab(THREE, Cw, "cwt", cl, ch, ct, D.tz); scultaSlab(THREE, Cw, "cwtTan", cl, ch, ct, -D.tz);   // v3b (was slab())
  const cw = new THREE.Group(); cw.name = `${key}-counterweights`; cw.position.set(D.Eb[0], D.Eb[1] - 0.7, 0); cw.rotation.z = -angle;
  emit(Cw, cw); arm.add(cw);
  // the links, heavy, parallel to the line from the heel trunnion to C: leaf pin + R(link) to C + R(link)
  const rv = [lx * Math.cos(angle) - ly * Math.sin(angle), lx * Math.sin(angle) + ly * Math.cos(angle)];
  for (const z of [Z - D.lz, Z + D.lz]) mem(F, [X + rv[0], Yh + rv[1], z], [C[0] + rv[0], C[1] + rv[1], z], 1.2, 0.5);
}

// The land the structures stand on, as closed rings of local metres [x0, z0, x1, z1, ..., x0, z0], for clearing the
// city layer's buildings and trees; the same rings serve as the footprints this model replaces.
export function stCharlesAirLineSite(origin = FILM_ORIGIN) {
  const L = local(origin), rings = [];
  const band = (line, l0, l1, r) => {
    const p = sub(dense(L, line, 6), l0, l1), a = offset(p, r), b = offset(p, -r).reverse(), ring = [...a, ...b, a[0]];
    rings.push(ring.flatMap((q) => [+q.x.toFixed(2), +q.z.toFixed(2)]));
  };
  band(AIR, -87.6442, -87.6366, 7); band(AIR, -87.6366, -87.63525, 12); band(AIR, -87.63395, -87.61985, 12);
  band(BOCT, -87.6392, -87.635, 5.5); band(BOCT, -87.6341, -87.6338, 5.5);
  const [x0, z0] = L(-87.6356, 41.86125), [x1, z1] = L(-87.6339, 41.86078);   // the bascules, towers and counterweights
  rings.push([x0, z0, x1, z0, x1, z1, x0, z1, x0, z0].map((v) => +v.toFixed(2)));
  return rings;
}
export const stCharlesAirLineFootprints = stCharlesAirLineSite;
// [west, south, east, north]
export const ST_CHARLES_AIR_LINE_BBOX = [-87.6445, 41.8589, -87.6197, 41.8615];

// a line smoothed twice at even points, its ends kept
function eased(path) { let p = path; for (let k = 0; k < 10; k++) p = p.map((q, i) => (i === 0 || i === p.length - 1 ? q : { x: (p[i - 1].x + 2 * q.x + p[i + 1].x) / 4, z: (p[i - 1].z + 2 * q.z + p[i + 1].z) / 4, y: (p[i - 1].y + 2 * q.y + p[i + 1].y) / 4, lon: (p[i - 1].lon + 2 * q.lon + p[i + 1].lon) / 4 })); return p; }
/* What atGrade draws between AT0 and AT1 (see JUNCTION) */
function junction(B, L) {
  const J = eased(dense(L, JUNCTION, 2)), M = (lon) => (lon + 87.6329) * 82920;     // M: metres east of -87.6329, for the widths below
  const ease = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  const west = (p) => 4 * (1 - ease(58, 122, M(p.lon))), east = (p) => 4 * ease(258, 289, M(p.lon));   // how far off the north track still is; how much of the south track's side is filled
  const across = (p) => 0.05 * ease(158, 168, M(p.lon)) * (1 - ease(188, 196, M(p.lon)));               // the ballast dips under the Rock Island's
  const metra = (p) => M(p.lon) > 173.9 && M(p.lon) < 182.2;                                         // the diamonds: longer, closer timbers over its ballast, and guard rails
  // fill, up to the abutments on Clark St
  for (const [a, b] of [[AT0, CLARK[0]], [CLARK[1], AT1]]) {
    const p = sub(J, a + 1e-9, b - 1e-9);
    sweep(B.fill, p, (q) => { const h = q.y - 0.65, n = 3.5 + west(q), s = 3.5 + east(q) - 1.05 * ease(92, 118, M(q.lon)) * (1 - ease(203.6, 203.7, M(q.lon))); return [[-s - h * 0.9, 0], [-s, h], [n, h], [n + h * 0.9, 0]]; }, false, true);
  }
  // ballast, ties and rails: the through track, and the north track that joins it from the west
  for (const [a, b, span] of [[AT0, CLARK[0], 0], [CLARK[0], CLARK[1], 1], [CLARK[1], AT1, 0]]) sweep(B.ballast, sub(J, a + 1e-9, b - 1e-9), (p) => { const t = p.y - 0.2 - across(p), n = 1.9 + west(p), k = span ? 0.3 : 0.5, d = span ? 0.21 : 0.45; return [[-1.9 - k, t - d], [-1.9, t], [n, t], [n + k, t - d]]; }, false);
  const rails = (path, off, skip) => {
    for (const r of [-0.7175, 0.7175]) {
      const t = (p, w) => off(p) + r + w;
      sweep(B.rail, path, (p) => [[t(p, -0.075), p.y - 0.17], [t(p, 0.075), p.y - 0.17], [t(p, 0.04), p.y - 0.01], [t(p, -0.04), p.y - 0.01]]);
      sweep(B.railTop, path, (p) => [[t(p, -0.037), p.y - 0.004], [t(p, 0.037), p.y - 0.004]], false);
    }
    walk(path, 0.6, (p, [nx, nz]) => { if (skip(p)) return; const o = off(p), D = path === J && metra(p), w = D ? 1.75 : 1.3, half = D ? 0.17 : 0.12, ex = -nz * half, ez = nx * half, y = p.y - (D ? 0.125 : 0.155 + across(p) * 0.6), c = (s, k) => [p.x + nx * (o + s) + k * ex, y, p.z + nz * (o + s) + k * ez]; quad(B.tie, c(w, 1), c(-w, 1), c(-w, -1), c(w, -1)); });
  };
  rails(J, () => 0, () => false);
  const D = J.filter((p) => M(p.lon) > 171.5 && M(p.lon) < 184.6);
  for (const g of [-0.86, -0.575, 0.575, 0.86]) sweep(B.rail, D, (p) => [[g - 0.045, p.y - 0.14], [g + 0.045, p.y - 0.14], [g + 0.045, p.y - 0.015], [g - 0.045, p.y - 0.015]]);
  rails(sub(J, AT0 + 1e-9, AT0 + (122 - 50) / 82920), west, (p) => west(p) < 1.35);
  // the span over Clark St: a plate girder each side and a shallow floor, on concrete abutments with bearing ledges
  const S = sub(J, CLARK[0] - 0.7 / 82920, CLARK[1] + 0.7 / 82920), hw = 3.2;
  sweep(B.deck, S, (p) => [[-hw, p.y - SPAN_SOFFIT], [hw, p.y - SPAN_SOFFIT], [hw, p.y - 0.4], [-hw, p.y - 0.4]], true, true);
  for (const s of [-hw, hw]) {
    sweep(B.girder, S, (p) => [[s - 0.18, p.y - SPAN_SOFFIT], [s + 0.18, p.y - SPAN_SOFFIT], [s + 0.18, p.y + 1.25], [s - 0.18, p.y + 1.25]], true, true);
    sweep(B.girder, S, (p) => [[s - 0.33, p.y + 1.25], [s + 0.33, p.y + 1.25], [s + 0.33, p.y + 1.36], [s - 0.33, p.y + 1.36]], true, true);
  }
  walk(S, 1.6, (p, nn) => { for (const k of [-1, 1]) { const s = k * (hw + 0.24); beam(B.girder, [p.x + nn[0] * s, p.y - SPAN_SOFFIT + 0.03, p.z + nn[1] * s], [p.x + nn[0] * s, p.y + 1.25, p.z + nn[1] * s], 0.14, 0.14); } }, 0.8);
  const n = normals(S);
  for (const [i, k] of [[0, 1], [S.length - 1, -1]]) { const p = S[i], u = [-n[i][1] * k, n[i][0] * k], c = (d, w, y) => [p.x + u[0] * d + n[i][0] * w, y, p.z + u[1] * d + n[i][1] * w]; beam(B.concrete, c(0.1, -hw - 0.35, (p.y - SPAN_SOFFIT) / 2), c(0.1, hw + 0.35, (p.y - SPAN_SOFFIT) / 2), 1.7, p.y - SPAN_SOFFIT - 0.01); }
}

export function buildStCharlesAirLine({ THREE, origin = FILM_ORIGIN, southUp = false, northUp = true, atGrade = false }) {
  const L = local(origin), g = new THREE.Group(); g.name = "st-charles-air-line";
  const std = (color, r = 0.85, m = 0) => new THREE.MeshStandardMaterial({ color, roughness: r, metalness: m, side: THREE.DoubleSide });
  // colours from the Commons photos (the 2012-2022 colour ones; HAER's are black and white)
  const MAT = {
    // v3: both bascules' steel near black, a very dark rusty brown-black (2014 and 2022 photos); steelBO no longer drawn
    steelAir: std(0x2a201b, 0.8, 0.15), steelBO: std(0x5d3b29, 0.88, 0.1), frame: std(0x2e231d, 0.8, 0.15), machinery: std(0x262120, 0.7, 0.2),
    grating: std(0x51463c, 0.8, 0.15), girder: std(0x553a2c, 0.82, 0.12), girderBO: std(0x6a4431, 0.9, 0.1), railing: std(0x3a3029, 0.7, 0.2),
    concrete: std(0xa69b88, 0.95), pier: std(0x7f7768, 0.95), deck: std(0xb2a994, 0.92), cwt: std(0xaeaaa1, 0.95), cwtTan: std(0xb09a74, 0.95), pocket: std(0x34302c, 1),
    ballast: std(0xb0aaa0, 1), weeds: std(0x77744a, 1), tie: std(0x3d3128, 1), rail: std(0x5e4a3e, 0.75, 0.2), railTop: std(0x9b958d, 0.5, 0.2),
    fill: std(0x6b6a47, 1), brick: std(0x7a4636, 0.9), roof: std(0x3b3634, 0.9), window: std(0x262b2f, 0.5, 0.1),
  };
  const emit = (B, parent) => {
    for (const [k, pos] of Object.entries(B)) {
      if (!pos.length) continue;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, MAT[k]); m.name = `${parent.name}-${k}`; parent.add(m);
    }
  };
  // the bascules' lacing bars: one InstancedMesh per group, of a unit bar (a flat bar on each face of its member)
  const barGeo = new THREE.BufferGeometry(), bp = [];
  for (const z of [-0.5, 0.5]) bp.push(0, -0.5, z, 1, -0.5, z, 1, 0.5, z, 0, -0.5, z, 1, 0.5, z, 0, 0.5, z);
  barGeo.setAttribute("position", new THREE.Float32BufferAttribute(bp, 3)); barGeo.computeVertexNormals();
  const lace = (bars, parent) => {
    if (!bars.length) return;
    const im = new THREE.InstancedMesh(barGeo, MAT.steelAir, bars.length), m = new THREE.Matrix4();
    bars.forEach(([p, q, n, w], i) => {
      const X = vsub(q, p), Y = vmul(vunit(vcross(n, X)), 0.13), Zc = vmul(n, w);
      m.set(X[0], Y[0], Zc[0], p[0], X[1], Y[1], Zc[1], p[1], X[2], Y[2], Zc[2], p[2], 0, 0, 0, 1); im.setMatrixAt(i, m);
    });
    im.frustumCulled = false; im.name = `${parent.name}-lacing`; parent.add(im);
  };
  const S = bucket(), Sb = [];
  // with atGrade, the pieces of the Air Line between AT0 and AT1 make way for junction()
  const cutOut = (parts) => parts.flatMap(([k, a, b]) => (b <= AT0 || a >= AT1 ? [[k, a, b]] : [[k, a, Math.min(b, AT0)], [k, Math.max(a, AT1), b]].filter((q) => q[2] - q[1] > 1e-6)));
  if (atGrade) junction(S, L);
  for (const [line, parts, hw, offs, ends] of [[AIR, atGrade ? cutOut(AIR_PARTS) : AIR_PARTS, 5, [-2, 2], [-87.63525, -87.63497, -87.63411, -87.63395]],
    [BOCT, BOCT_PARTS, 3.4, [], [-87.635, -87.63486, -87.63422, -87.6341]]]) {
    const path = dense(L, line);
    const deckOrWeeds = (p, ballast) => (offs.length ? track(S, p, offs, ballast) : weeds(S, p, hw));
    for (const [kind, l0, l1] of parts) {
      if (kind === "leaf") continue;
      const p = sub(path, l0, l1);
      if (kind === "fill") fill(S, p, hw + 0.5);
      else viaduct(S, p, hw, { ...KINDS[kind], avoid: STREETS, abut: [kind !== "bothrough", kind !== "boct" && l1 < -87.6352] });   // (none at the heel, nor between the B&OCT's two kinds)
      deckOrWeeds(p, true);
    }
    // short decks on the piers between the approaches and the leaf
    for (const [a, b] of [[ends[0], ends[1]], [ends[2], ends[3]]]) {
      const p = sub(path, a, b);
      viaduct(S, p, hw, { every: 1e9, depth: 1.6, gk: offs.length ? "girder" : "girderBO", abut: [false, false] });
      deckOrWeeds(p, true);
    }
  }
  bascule(THREE, g, S, Sb, emit, lace, L, LEAVES.south, southUp ? UP : 0, "air-line");
  bascule(THREE, g, S, Sb, emit, lace, L, LEAVES.north, northUp ? UP : 0, "boct");
  const sg = new THREE.Group(); sg.name = "st-charles-air-line-static"; emit(S, sg); lace(Sb, sg); g.add(sg);
  return g;
}
