// Halsted Pointe: Onni Group's riverfront development at 901 N Halsted St, on the former Greyhound bus garage site at the
// southern tip of Goose Island, between Halsted St (west), the North Branch Canal (east) and the North Branch of the
// Chicago River (south), across the river from Halsted Landing and two blocks north of Bally's Chicago. Planned
// Development 1522: five residential towers and a hotel round landscaped courts, a riverwalk, a lawn and a beach, as
// presented to the Chicago Plan Commission in November 2026 (the film shows a near future, as it does for Bally's). For the
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like museum-park.js.
//
// Where the numbers come from:
//   - Primary source: the City's deck for the Chicago Plan Commission hearing of November 19, 2026, "Halsted Pointe
//     Sub-Areas B, C, & D" (Department of Planning and Development, file 931_N_Halsted_CPC_Draft_for_posting.pdf; Onni
//     Group, SCB, Langan, DLA Piper): its site and ground floor plan, the level 3-7 and level 8 (amenity) plans, the
//     typical residential floor plans, the hotel floor plans, the north, east, south and west elevations, the building
//     sections, the facade materials and the landscape plan.
//       Towers (the deck's building data): B1 44 stories, 515 ft, 446 homes; B2 51 stories, 590 ft, 688 homes; C1 44
//       stories, 515 ft, 443 homes; C2 46 stories, 535 ft, 609 homes (its elevations give C1 and C2 45 stories and B2 686
//       homes); the hotel 13 stories, 178 ft, 162 keys (18 a floor on levels 3-11, a rooftop amenity floor and pool on
//       12). Heights are given above Chicago City Datum; the sections put the raised terrace the towers stand on at
//       +26 ft CCD (the riverwalk at +14 ft), so above the terrace B1 and C1 are 149.0 m, B2 171.9 m, C2 155.1 m and the
//       hotel 46.3 m. From the sections, scaled by B2's 590 ft over the CCD line: levels 1-2 9.1 m, the parking and
//       liner floors 3-7 to the podium deck at 26.9 m (88 ft), the double-height amenity level 8 to 32.9 m, then 3.09 m
//       stories. From the elevations: B1's and C1's crowns step in three times, 2.4-2.6 m each, to the top; B2's roof at
//       168.1 m under its mechanical screen; C2's southern quarter stops at 0.8 of its height (124.9 m).
//       Footprints: the level 3-7 plans give each pair's podium (B1 and B2 joined by a parking garage running down the
//       east side of the North Arrival Court; C2 and C1 by one over the walk between them), traced off the drawing; the
//       typical floor plans give the towers (B1 and C1 near-square, notched, 12 homes a floor; B2 and C2 bent bars, 16 a
//       floor, balconies along both long sides), each set on its elevator core where the ground and level 3-7 plans put it
//       and turned to match their corridors (they fit the level 8 plan's outlines). The traced towers come within 3% of
//       the deck's typical floors (10,937 and 13,328 sq ft). The plans are registered to OpenStreetMap's site (below) by a
//       least-squares fit to five corners: 0.119 m a pixel at 300 dpi (the deck's own scale bar, 80 ft = 205 px), turned
//       1.8 degrees, 1.2 m rms; the level 3-7 and level 8 plans to the site plan by their elevator cores (the same shift
//       for both pairs). The pools and roof terraces on the podiums come from the level 8 plans, the lawns, beach, courts
//       and round drive from the site plan, the hotel's bar and terrace from its floor plans.
//       Materials (the deck's facade material sheet and elevations): aluminum and glass walls; on B1 and C1 a dark-framed
//       grid with inset balconies over part of each face; brick and glass on the podiums and the hotel; a bronze metal
//       feature wall of vertical fins over the garages; aluminum storefronts; balconies with metal picket guardrails;
//       glass guardrails on the podium decks; metal-clad V columns.
//       Rebuilt December 23, 2026 to the deck's renderings (slides 9-15), elevations (21-24) and landscape plan (27); the list
//       is refs/DETAILS-2026-12-23.md. B2 and C2 run in glass and balconies down to level 3; the brick is only on the homes
//       round the garages' ends (B1's and C1's side), the fins on every other garage wall (level 3-7 plan).
//   - The site: OpenStreetMap, November 2026, through the Chicago Cityscape CLI: way 1187740901 (landuse=construction,
//     "Halsted Pointe", 31,100 m2, the reported 8 acres) and way 1561094811 (building=construction, "931 N Halsted
//     Street"). (OSM no longer maps the Greyhound garage.)
//   - Phase 1 (Subarea A, Hartshorne Plunkard Architecture; started April 2026, done September 2028 by the deck; outside
//     its scope): HPA's "Proposed Design Revisions - Subarea A" (April 20, 2023, as published by Urbanize Chicago, June 23,
//     2023): typical floor 125 x 118 ft over its balconies, 12'-11" off Halsted and 53'-4" off the north property line
//     (the City's site plan draws it there too, 7.1 m south of the north-west corner of OSM's outline, which is the
//     excavation), the tower on the north end of a 128 x 252 ft podium (floors 2-5, the pool deck on 6); the 46th floor at
//     480 ft and the top at 497 ft above the 1st floor (the terrace); the north third stepping down to a vertical-metal-
//     panel mechanical screen (422 to 460 ft, off the west elevation). Facade from the same sheets and HPA's renderings:
//     rectilinear corners, angled planes and balcony walls, a captured glass system in two glass and mullion colors,
//     champagne vertical metal panels folded round the podium over a glass storefront. CTBUH: 46 floors, 154.2 m (506 ft,
//     from the Halsted St entrance a level lower), 464 homes. The deck's elevations show its silhouette, which agrees.
//   - Phasing (the deck's timeline): A April 2026 - September 2028; B August 2027 - December 2030; C Q3-Q4 2029 - Q1-Q2
//     2033; D (the hotel) Q1 2032 - Q3 2033. (PD 1522 and Phase 1 were first approved September 14, 2021, with a 691 ft
//     tower on the south-east corner; this plan replaces it.)
//   Assumed: which way B1's and C1's notched sides face (the plans fix their cores and corridors, not that half-turn: B1's
//   faces the podium roof, C1's the Central Arrival Court, as the level 3-7 homes suggest); the balconies' depths (0.5-2 m)
//   and the exact rhythm of their waves; the frame's ribs (about 3 m apart, 0.8 m deep) and its bronze belts' spacing; the
//   smooth strip as the first 28% of each long face (the east and south elevations show it at the north and east ends); the
//   brick piers' spacing (about 4 m) and the fins' widths; the crowns' inset; the hotel's level 12 set back 1.4 m (slide 9
//   draws its roof out to the south face; the level 12 plan and elevations, followed here, put the pool there); Pointe Park
//   1.5 m up; the materials' colors, off sunset renderings; all furniture, people, cars, roof units and shrubs; the site as
//   level (y 0 is the terrace; Halsted St at its north end and the riverwalk are about 3.7 m lower). Not modeled, since
//   they lie outside the site outline over the river: the kayak dock and the water taxi stop.
//   124,455 triangles, 43 materials (one mesh each). Reference images: model-library/halsted-pointe/halsted-pointe.md
//
//   import * as THREE from "three";
//   import { buildHalstedPointe, halstedPointeSite } from "./halsted-pointe.js";
//   scene.add(buildHalstedPointe({ THREE }));                 // or { THREE, phases: [1] } for Phase 1 alone
//
// Phases: 1 = Subarea A (the HPA tower); 2 = Subarea B (B1, B2 and their podium); 3 = Subarea C (C1, C2, their podium,
// Pointe Park and Pointe Beach); 4 = Subarea D (the hotel and The Commons).
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront). Pass { origin: HALSTED_POINTE_CENTRE } to have it round (0, 0, 0). Heights are from the terrace (y 0).
// It needs a browser (or another DOM with <canvas>): the facades are painted on canvas textures.
export const HALSTED_POINTE_CENTRE = [-87.64677, 41.89899];
const FILM_ORIGIN = [-87.620063, 41.863968];

// [lon, lat] rings (the closing node left off). SITE and PHASE1 are OpenStreetMap's ways 1187740901 and 1561094811
// (PHASE1 from its north-west corner, down Halsted, then east: only that corner and the Halsted side are used); the rest
// come from the City's deck (see the top).
const SITE = [[-87.647792,41.899947],[-87.646376,41.899985],[-87.645505,41.898385],[-87.645431,41.898245],[-87.645603,41.898054],[-87.645769,41.898069],[-87.645792,41.898089],[-87.64764,41.898256],[-87.647699,41.898253],[-87.647701,41.898329],[-87.647726,41.898329],[-87.647726,41.898359],[-87.647741,41.898718],[-87.647753,41.899006],[-87.647788,41.89986],[-87.64779,41.899906]];
const PHASE1 = [[-87.647733,41.899864],[-87.647692,41.898979],[-87.646981,41.898997],[-87.647022,41.899882]];
// B1, B2, C1, C2: the towers' glass lines (C2_N, C2_S: C2's full-height part and its lower south wing); POD_B, POD_C: the
// podiums' levels 3-7; GROUND_*: levels 1-2 under them; HOTEL: its bar (levels 1-12), HOTEL_RETAIL its one-story wing
const PLAN = {
  B1: [[-87.646956,41.899841],[-87.646995,41.899832],[-87.647002,41.899847],[-87.647039,41.899839],[-87.646989,41.899711],[-87.646971,41.899714],[-87.646952,41.899665],[-87.646949,41.89965],[-87.646963,41.899646],[-87.646955,41.899625],[-87.646937,41.899628],[-87.646897,41.899527],[-87.646804,41.899547],[-87.64681,41.899577],[-87.646735,41.899593],[-87.646732,41.899611],[-87.64666,41.899625],[-87.646663,41.899637],[-87.646654,41.899643],[-87.646577,41.89966],[-87.646565,41.899655],[-87.646532,41.899662],[-87.6466,41.899856],[-87.646627,41.899903],[-87.64694,41.899833],[-87.646953,41.899834]],
  C1: [[-87.646353,41.898693],[-87.646329,41.898691],[-87.646306,41.898639],[-87.646289,41.898642],[-87.646281,41.898635],[-87.646255,41.898579],[-87.646261,41.89857],[-87.646249,41.898546],[-87.645993,41.898606],[-87.645932,41.898629],[-87.646042,41.898859],[-87.646041,41.898868],[-87.646032,41.898871],[-87.646046,41.898899],[-87.646027,41.898905],[-87.64604,41.898932],[-87.646208,41.898888],[-87.646203,41.898875],[-87.646268,41.898858],[-87.646288,41.898855],[-87.646294,41.898866],[-87.646321,41.898858],[-87.646316,41.898845],[-87.646449,41.89881],[-87.646418,41.898742],[-87.646378,41.898749]],
  GROUND_B1: [[-87.647,41.899802],[-87.646879,41.89945],[-87.646554,41.899559],[-87.646689,41.899914]],
  GROUND_B2: [[-87.646989,41.899225],[-87.64685,41.899105],[-87.646583,41.89916],[-87.646379,41.899161],[-87.646344,41.899192],[-87.646356,41.899464],[-87.646397,41.899496],[-87.646647,41.899487],[-87.646676,41.899467],[-87.646671,41.899343],[-87.646946,41.899255]],
  GROUND_C1: [[-87.646446,41.898767],[-87.646402,41.898542],[-87.646365,41.898517],[-87.645989,41.898599],[-87.64605,41.898848]],
  GROUND_C2: [[-87.647,41.898885],[-87.646952,41.898785],[-87.647015,41.898751],[-87.646962,41.898588],[-87.646946,41.898417],[-87.646916,41.898396],[-87.64661,41.8984],[-87.646501,41.898413],[-87.646468,41.898439],[-87.64658,41.89862],[-87.646679,41.89861],[-87.646811,41.898902],[-87.646852,41.898914]],
  HOTEL: [[-87.647704,41.898926],[-87.647683,41.89842],[-87.647446,41.898425],[-87.647468,41.898932]],
  HOTEL_RETAIL: [[-87.647459,41.898741],[-87.647446,41.898425],[-87.64737,41.898427],[-87.647383,41.898743]],
  POOL_B: [[-87.646755,41.899373],[-87.646715,41.899385],[-87.646711,41.899392],[-87.646768,41.899503],[-87.646775,41.899511],[-87.646782,41.899511],[-87.646825,41.899497],[-87.646834,41.899485],[-87.646781,41.899383],[-87.646771,41.899374]],
  TERRACE_B: [[-87.646428,41.899384],[-87.646428,41.899435],[-87.646536,41.899635],[-87.646708,41.899585],[-87.64669,41.899549],[-87.646662,41.89955],[-87.646657,41.899542],[-87.646654,41.899523],[-87.64667,41.899514],[-87.646665,41.8995],[-87.64666,41.899495],[-87.646656,41.8995],[-87.64664,41.899499],[-87.646625,41.899483],[-87.646628,41.899472],[-87.646642,41.899463],[-87.646641,41.899456],[-87.646635,41.899447],[-87.646613,41.899447],[-87.646601,41.89943],[-87.646601,41.899421],[-87.646614,41.899412],[-87.64661,41.899386],[-87.646599,41.89938]],
  POOL_C: [[-87.646495,41.898467],[-87.646352,41.898511],[-87.646347,41.898521],[-87.646367,41.898558],[-87.64653,41.898511],[-87.646531,41.898502],[-87.646514,41.898473]],
  TERRACE_C: [[-87.646627,41.89856],[-87.646593,41.898571],[-87.646587,41.898591],[-87.646579,41.898595],[-87.646552,41.8986],[-87.64654,41.898588],[-87.64652,41.898592],[-87.646519,41.898611],[-87.646497,41.898621],[-87.646484,41.898619],[-87.646476,41.898609],[-87.646455,41.89861],[-87.64645,41.898636],[-87.646418,41.898643],[-87.646409,41.898628],[-87.6464,41.898628],[-87.646359,41.89864],[-87.646398,41.898715],[-87.646439,41.898713],[-87.646483,41.898793],[-87.646687,41.898733],[-87.646686,41.898722],[-87.646651,41.898665],[-87.646647,41.898574]],
  LAWN_COMMONS: [[-87.647351,41.898668],[-87.647337,41.898356],[-87.647019,41.898393],[-87.647041,41.898676]],
  BEACH: [[-87.64567,41.898597],[-87.645751,41.898394],[-87.645882,41.898189],[-87.645917,41.898084],[-87.645597,41.898062],[-87.645435,41.898252]],
  PICKLE_1: [[-87.646592,41.899834],[-87.646586,41.8997],[-87.646466,41.899703],[-87.646472,41.899837]],
  PICKLE_2: [[-87.646854,41.898266],[-87.646851,41.898185],[-87.646621,41.898191],[-87.646625,41.898271]],
};
// The rest is in the City's plan's own pixels (slide 17 at 300 dpi, 0.119 m each) and placed by PX, a least-squares fit of that
// drawing to the four later towers' corners. B2 and C2 are given in meters from the center (x east, z south): the traced
// typical floors with their balcony notches (up to 2 m) squared off, since the glass runs straight behind the balconies.
const PX = [0.117734, -0.004065, -222.778908, -136.472647];
const B2_RING = [[-22.9, -27.3], [8.6, -40.4], [40.8, -40.8], [42.5, -20.3], [12.9, -20], [-14.8, -7.9]];
const C2_RING = [[-24.8, 15], [-4.6, 7.6], [7.4, 38.9], [7.2, 71.1], [-13.3, 72.2], [-13.1, 42.8]], C2_CUT = 55.9;   // C2_CUT: z where its lower south wing begins
// The garages between each pair of towers, levels 3-7: edges in order, each with its wall: brick (homes), fins (parking),
// or null (inside a tower)
const GARAGE_B = [[1668, 428, "brick"], [1965, 347, "brick"], [2035, 575, "fins"], [2140, 915, null], [1832, 915, "fins"], [1724, 592, "brick"]];
const GARAGE_C = [[1845, 1453, "fins"], [2190, 1336, "brick"], [2355, 1281, "brick"], [2430, 1570, "brick"], [2283, 1625, "brick"], [2291, 1661, "colonnade"], [2000, 1772, "brick"], [1985, 1742, "fins"], [1885, 1745, null]];
const COURT_N = [-87.646934, 41.899438], COURT_N_R = 13;                     // the North Arrival Court's round drive: center, radius m

// Heights, m above the terrace (see the top)
const P1_FLOOR = (k) => k <= 1 ? 0 : k <= 6 ? 5.5 + (k - 2) * 3.575 : 19.8 + (k - 6) * 3.1625;   // Phase 1, floor k
const P1_ROOF = 149.5, P1_TOP = 151.5, P1_NORTH = 128.7, P1_SCREEN = 140.2, P1_TERRACE = 139, P1_PODIUM = 20.5;
const P1_SOUTH = 7.1;                       // Phase 1's north face, south of OSM's corner (HPA's 53'-4" setback)
const BASE = 9.1, DECK = 26.9, AMENITY = 32.9, STORY = 3.09;   // the later towers: levels 1-2, podium deck, level 9
const B1_TOP = 149.0, C1_TOP = 149.0, CROWN = [[0, 1], [7.6, 0.88], [5.2, 0.76], [2.6, 0.45]];   // [m below the top, scale]
const B2_ROOF = 168.1, B2_TOP = 171.9, C2_ROOF = 153.9, C2_TOP = 155.1, C2_WING = 124.9;
const HOTEL_L12 = 39.4, HOTEL_ROOF = 43.5, HOTEL_SLAB = 44.0, HOTEL_TOP = 46.3, HOTEL_WING = 6.5;

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// The site as a closed ring of local meters [x, z, x, z, ...], for clearing OpenStreetMap's buildings (every part of the
// model lies inside it)
export function halstedPointeSite(origin = FILM_ORIGIN) {
  const L = local(origin), r = SITE.flatMap(([lon, lat]) => L(lon, lat));
  return [[...r, r[0], r[1]]];
}

export function buildHalstedPointe({ THREE, origin = FILM_ORIGIN, phases = [1, 2, 3, 4] } = {}) {
  const want = new Set(phases);
  const L = local(origin), [cx, cz] = L(...HALSTED_POINTE_CENTRE), g = new THREE.Group();
  g.name = "Halsted Pointe"; g.position.set(cx, 0, cz);
  g.userData.site = halstedPointeSite(origin);
  const ring = (r) => r.map(([lon, lat]) => { const [x, z] = L(lon, lat); return [x - cx, z - cz]; });
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)

  // ---- geometry goes into one bucket per material, merged into a single mesh each at the end ----
  const BK = {};
  const bucket = (k) => BK[k] || (BK[k] = { pos: [], nor: [], uv: [], col: [] });
  // a triangle with per-vertex [x, y, z], uv and shade; wound so its front faces along n
  const tri = (k, a, b, c, n, ua = [0, 0], ub = [0, 0], uc = [0, 0], sa = 1, sb = 1, sc = 1) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const d = (uy * vz - uz * vy) * n[0] + (uz * vx - ux * vz) * n[1] + (ux * vy - uy * vx) * n[2];
    if (d < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; [sb, sc] = [sc, sb]; }
    const B = bucket(k);
    for (const [p, u, s] of [[a, ua, sa], [b, ub, sb], [c, uc, sc]]) { B.pos.push(p[0], p[1], p[2]); B.nor.push(n[0], n[1], n[2]); B.uv.push(u[0], u[1]); if (typeof s === "number") B.col.push(s, s, s); else B.col.push(s[0], s[1], s[2]); }
  };
  const quad = (k, a, b, c, d, n, ua, ub, uc, ud, sa = 1, sb = 1, sc = 1, sd = 1) => { tri(k, a, b, c, n, ua, ub, uc, sa, sb, sc); tri(k, a, c, d, n, ua, uc, ud, sa, sc, sd); };
  const area2 = (pts) => { let a = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; } return a; };
  const outward = (pts) => area2(pts) < 0 ? [...pts].reverse() : pts;   // so (dz, -dx) points out of every edge
  const glassShade = (y) => 0.86 + 0.24 * Math.min(1, y / 200);           // glass reflects more sky higher up
  // one wall panel from p to q (on the ring `out`, +1 if the ring runs so (dz, -dx) points out, else -1)
  const panel = (k, p, q, y0, y1, out, s0, uvOf, shade) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
    if (l < 1e-6) return;
    const n = [out * dz / l, 0, -out * dx / l];
    quad(k, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], n,
      uvOf(s0, y0), uvOf(s0 + l, y0), uvOf(s0 + l, y1), uvOf(s0, y1), shade(y0), shade(y0), shade(y1), shade(y1));
  };
  // walls round a ring from y0 to y1, edge i in material keyOf(i, length) (or one material); uvOf(s, y) gives the uv
  // at s meters round the ring
  const walls = (k, pts, y0, y1, uvOf, shade = () => 1) => {
    const out = area2(pts) < 0 ? -1 : 1;
    let s = 0;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
      panel(typeof k === "function" ? k(i, l) : k, p, q, y0, y1, out, s, uvOf, shade);
      s += l;
    }
  };
  const tiled = (tw, th, vy0 = 0) => (s, y) => [s / tw, (y - vy0) / th];
  // a flat face over a ring at height y, facing up (or down), uv in meters / tile
  const cap = (k, pts, y, up = true, tile = 8) => {
    const c = pts.map(([x, z]) => new THREE.Vector2(x, z));
    const n = [0, up ? 1 : -1, 0];
    for (const t of THREE.ShapeUtils.triangulateShape(c, [])) {
      const [a, b, d] = t.map((i) => [c[i].x, y, c[i].y]);
      tri(k, a, b, d, n, [a[0] / tile, a[2] / tile], [b[0] / tile, b[2] / tile], [d[0] / tile, d[2] / tile]);
    }
  };
  const prism = (k, pts, y0, y1, uvOf, shade, roof = "roof", bottom = null) => {
    walls(k, pts, y0, y1, uvOf, shade);
    if (roof) cap(roof, pts, y1, true);
    if (bottom) cap(bottom, pts, y0, false);
  };
  // a convex ring moved out by d meters (its edges pushed out and met again)
  const grow = (pts, d) => {
    pts = outward(pts);
    const n = pts.length, lines = [];
    for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); const nx = (q[1] - p[1]) / l, nz = -(q[0] - p[0]) / l; lines.push([p[0] + nx * d, p[1] + nz * d, q[0] - p[0], q[1] - p[1]]); }
    return lines.map((a, i) => {
      const b = lines[(i + n - 1) % n], den = a[2] * b[3] - a[3] * b[2];
      if (Math.abs(den) < 1e-9) return [a[0], a[1]];
      const t = ((b[0] - a[0]) * b[3] - (b[1] - a[1]) * b[2]) / den;
      return [a[0] + a[2] * t, a[1] + a[3] * t];
    });
  };
  // the part of a four-cornered ring [p0, p1, p2, p3] between fractions a0..a1 along p0->p1 and b0..b1 along p0->p3
  const sub = (r, a0, a1, b0, b1) => {
    const at = (a, b) => [0, 1].map((i) => r[0][i] * (1 - a) * (1 - b) + r[1][i] * a * (1 - b) + r[2][i] * a * b + r[3][i] * (1 - a) * b);
    return [at(a0, b0), at(a1, b0), at(a1, b1), at(a0, b1)];
  };
  // a ring scaled about its center
  const shrink = (r, k) => { const m = r.reduce((s, p) => [s[0] + p[0] / r.length, s[1] + p[1] / r.length], [0, 0]); return r.map(([x, z]) => [m[0] + (x - m[0]) * k, m[1] + (z - m[1]) * k]); };

  // ---- the facades, each painted once on a canvas and repeated by the walls' uv ----
  const canvas = (draw, w = 512, h = 512) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const sky = (c, x, y, w, h, tone, top = "#a9bccb") => { const gr = c.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, top); gr.addColorStop(0.35, tone); gr.addColorStop(1, tone); c.fillStyle = gr; c.fillRect(x, y, w, h); };
  // the aluminum and glass walls: tall 1.5 m panes, a thin light mullion between, a slab line at each floor, some panes
  // with blinds down, and the sky's broad soft reflections across many floors (12 m by eight stories)
  const glassTex = canvas((c, W, H) => {
    const n = 8, pw = W / n, ph = H / n, tones = [[146, 166, 181], [151, 171, 185], [141, 161, 177], [156, 175, 188]];
    for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) {
      const t = tones[Math.floor(rnd() * 4)], f = 1 + 0.045 * Math.sin((k / n + r / n) * Math.PI * 2) + 0.03 * Math.sin((2 * k / n - r / n) * Math.PI * 2);
      const g2 = c.createLinearGradient(0, r * ph, 0, (r + 1) * ph), v = (m) => "rgb(" + t.map((x) => Math.round(Math.min(255, x * f * m))).join(",") + ")";
      g2.addColorStop(0, v(1.1)); g2.addColorStop(0.5, v(1)); g2.addColorStop(1, v(0.9)); c.fillStyle = g2; c.fillRect(k * pw, r * ph, pw, ph);
      if (rnd() < 0.13) { c.fillStyle = "rgba(226,226,216,0.2)"; c.fillRect(k * pw, r * ph, pw, ph * (0.3 + 0.4 * rnd())); }
    }
    for (let r = 0; r < n; r++) { c.fillStyle = "#54646f"; c.fillRect(0, (r + 1) * ph - 11, W, 11); c.fillStyle = "#b5c2ca"; c.fillRect(0, (r + 1) * ph - 13, W, 2); }
    c.fillStyle = "#c3ced5"; for (let k = 0; k < n; k++) c.fillRect(k * pw, 0, 4, H);
  }, 1024, 1024);
  // behind B1's and C1's dark frame: bays by turns light glass and a dark balcony recess (four bays by four stories; the
  // frame, the slabs and the railings are modeled)
  const frameTex = canvas((c, W, H) => {
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) {
      const x = k * W / 4, y = r * H / 4, w = W / 4, h = H / 4, deep = (k % 2) === 1;
      sky(c, x, y, w, h, deep ? ["#4f5a63", "#485460"][Math.floor(rnd() * 2)] : ["#8499a8", "#8fa3b1", "#7a90a0"][Math.floor(rnd() * 3)], deep ? "#2b3238" : "#b7c5cf");
      if (deep) { c.fillStyle = "rgba(0,0,0,0.35)"; c.fillRect(x, y, w, h * 0.3); if (rnd() < 0.3) { c.fillStyle = "rgba(214,178,122,0.3)"; c.fillRect(x + w * 0.1, y + h * 0.3, w * 0.4, h * 0.6); } }
      c.fillStyle = deep ? "#22262a" : "#39393a"; c.fillRect(x + w / 2 - 3, y, 6, h);
    }
  });
  // the podiums' homes behind the brick: dark-framed windows, two bays by two floors
  const brickTex = canvas((c, W, H) => {
    for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) {
      const x = k * W / 2, y = r * H / 2, w = W / 2, h = H / 2;
      sky(c, x, y, w, h, ["#53626d", "#495862", "#5d6c76"][Math.floor(rnd() * 3)], "#97a8b4");
      if (rnd() < 0.5) { c.fillStyle = "rgba(222,190,140,0.28)"; c.fillRect(x + w * 0.52, y + h * 0.35, w * 0.4, h * 0.6); }
      c.fillStyle = "#2f2b28"; for (const f of [0.02, 0.5, 0.74]) c.fillRect(x + w * f - 4, y, 9, h); c.fillRect(x, y + h - 26, w, 26); c.fillRect(x, y + h * 0.66, w * 0.5, 6);
    }
  });
  // levels 1-2: tall glass shopfronts and lobbies, bronze mullions, lit rooms lower down (6 m by the 9.1 m base)
  const baseTex = canvas((c, W, H) => {
    const g2 = c.createLinearGradient(0, 0, 0, H); g2.addColorStop(0, "#6d7e8a"); g2.addColorStop(0.4, "#5a6872"); g2.addColorStop(0.62, "#8d7558"); g2.addColorStop(1, "#c7a678");
    c.fillStyle = g2; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 7; k++) { c.fillStyle = "rgba(48,36,26," + (0.2 + 0.25 * rnd()).toFixed(2) + ")"; c.fillRect(rnd() * W * 0.9, H * (0.72 + 0.1 * rnd()), 14 + rnd() * 50, H * 0.3); }
    c.fillStyle = "#ffe3b0"; for (let k = 0; k < 9; k++) c.fillRect(20 + k * W / 9, H * (0.56 + 0.05 * (k % 2)), 6, 6);   // pendant lamps
    c.fillStyle = "#7c5f45"; for (let k = 0; k < 4; k++) c.fillRect(k * W / 4, 0, 11, H);
    c.fillStyle = "#3a3028"; c.fillRect(0, H * 0.43, W, 16); c.fillRect(0, H * 0.7, W, 5); c.fillRect(0, 0, W, 14); c.fillRect(0, H - 12, W, 12);
  });
  // pickleball: blue inside green-gray, the lines white (one court; two side by side on each pad)
  const courtTex = canvas((c, W, H) => {
    c.fillStyle = "#6f8798"; c.fillRect(0, 0, W, H); c.fillStyle = "#24538a"; c.fillRect(W * 0.08, H * 0.1, W * 0.84, H * 0.8);
    c.strokeStyle = "#eef2f4"; c.lineWidth = 5; c.strokeRect(W * 0.08, H * 0.1, W * 0.84, H * 0.8);
    c.beginPath(); for (const f of [0.36, 0.5, 0.64]) { c.moveTo(W * f, H * 0.1); c.lineTo(W * f, H * 0.9); } c.moveTo(W * 0.08, H / 2); c.lineTo(W * 0.36, H / 2); c.moveTo(W * 0.64, H / 2); c.lineTo(W * 0.92, H / 2); c.stroke();
  }, 256, 256);
  // unit paving (4 m)
  const paverTex = canvas((c, W, H) => {
    for (let r = 0; r < 8; r++) for (let k = 0; k < 4; k++) { const v = 214 + Math.floor(rnd() * 34); c.fillStyle = "rgb(" + v + "," + v + "," + (v - 4) + ")"; c.fillRect(((k + (r % 2) / 2) * W / 4) % W, r * H / 8, W / 4 - 2, H / 8 - 2); if (r % 2 && k === 3) c.fillRect(0, r * H / 8, W / 8 - 2, H / 8 - 2); }
  }, 256, 256);
  // leaves: light and dark flecks over the planting's own greens (2.5 m)
  const leafTex = canvas((c, W, H) => {
    c.fillStyle = "#c4c8b8"; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 900; k++) { const v = rnd(), x = rnd() * W, y = rnd() * H, q = 4 + rnd() * 9; c.fillStyle = v < 0.45 ? "rgba(60,70,48,0.55)" : v < 0.8 ? "rgba(255,255,236,0.6)" : "rgba(255,240,170,0.5)"; c.beginPath(); c.ellipse(x, y, q, q * 0.55, rnd() * 3, 0, 7); c.fill(); }
  }, 256, 256);
  // the seawall: steel sheet piles (3 m)
  const pileTex = canvas((c, W, H) => {
    for (let k = 0; k < 4; k++) { const x = k * W / 4; c.fillStyle = "#5b4334"; c.fillRect(x, 0, W / 8, H); c.fillStyle = "#36281f"; c.fillRect(x + W / 8, 0, W / 8, H); c.fillStyle = "#6f5442"; c.fillRect(x, 0, 3, H); }
  }, 128, 64);
  // shopfronts: lit interiors behind bronze mullions, a transom, a dark band at the top (6 m by 6 m)
  const storeTex = canvas((c, W, H) => {
    // glass reflecting the street above, lit rooms behind it lower down
    const gr = c.createLinearGradient(0, H * 0.12, 0, H); gr.addColorStop(0, "#8ea2b1"); gr.addColorStop(0.35, "#5a6b78"); gr.addColorStop(0.6, "#8a7158"); gr.addColorStop(1, "#c9a777");
    c.fillStyle = gr; c.fillRect(0, 0, W, H);
    for (let k = 0; k < 4; k++) { c.fillStyle = `rgba(40,30,22,${0.15 + 0.2 * rnd()})`; c.fillRect(k * W / 4 + 20 + rnd() * 40, H * 0.62, 30 + rnd() * 50, H * 0.38); }
    c.fillStyle = "#33302c"; c.fillRect(0, 0, W, H * 0.12); c.fillRect(0, H * 0.3, W, 5);   // the band over the shops, a transom
    c.fillStyle = "#2d2925"; for (let k = 0; k < 4; k++) c.fillRect(k * W / 4, 0, 6, H);
  });
  // vertical metal panels, champagne (the mechanical screens; 4 m by 6 m)
  const screenTex = canvas((c, W, H) => {
    for (let k = 0; k < 16; k++) { const gr = c.createLinearGradient(k * W / 16, 0, (k + 1) * W / 16, 0); gr.addColorStop(0, "#e2d8c2"); gr.addColorStop(0.6, "#b8ab90"); gr.addColorStop(1, "#8d8270"); c.fillStyle = gr; c.fillRect(k * W / 16, 0, W / 16, H); }
  });
  // Phase 1's podium: champagne fins in three folded bands over floors 2-5 (3 m wide, the band's height)
  // (each fin a lit face and a shaded one, 0.19 m apart; the bands' depths are geometry, below)
  const finsTex = canvas((c, W, H) => {
    for (let k = 0; k < 16; k++) {
      const x0 = k * W / 16, x1 = (k + 1) * W / 16, gr = c.createLinearGradient(x0, 0, x1, 0);
      gr.addColorStop(0, "#ece2cc"); gr.addColorStop(0.45, "#d2c6aa"); gr.addColorStop(0.5, "#8c8170"); gr.addColorStop(1, "#a89c84");
      c.fillStyle = gr; c.fillRect(x0, 0, x1 - x0, H);
    }
    c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(0, H - 6, W, 6); c.fillStyle = "rgba(255,255,255,0.25)"; c.fillRect(0, 0, W, 4);
  });
  // metal picket guardrails, open between (1 m wide, the rail's 1.07 m high); tinted by each material
  const picketTex = canvas((c, W, H) => {
    c.clearRect(0, 0, W, H); c.fillStyle = "#ffffff"; c.fillRect(0, 0, W, H * 0.09); c.fillRect(0, H * 0.93, W, H * 0.07);
    for (let k = 0; k < 8; k++) c.fillRect(k * W / 8, 0, W / 8 * 0.36, H);
  }, 128, 128);

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const MATS = {
    p1: null,   // (below: its atlas)
    fins: std({ map: finsTex, roughness: 0.7, metalness: 0.15 }),
    store: std({ map: storeTex, roughness: 0.35, metalness: 0.15 }),
    glass: std({ map: glassTex, roughness: 0.55, metalness: 0.05, vertexColors: true }),   // matte enough that the sun leaves no white streak (Steven, 2026-12-03: "make it less shiny")
    frame: std({ map: frameTex, roughness: 0.55, metalness: 0.1, vertexColors: true }),
    brick: std({ map: brickTex, roughness: 0.85 }),
    base: std({ map: baseTex, roughness: 0.6, metalness: 0.1 }),
    screen: std({ map: screenTex, roughness: 0.7, metalness: 0.15 }),
    slab: std({ color: 0xeeede8, roughness: 0.6 }),
    soffit: std({ color: 0xcfb08a, roughness: 0.7, emissive: 0x2c2217 }),        // the undulating balconies' warm undersides (the renderings)
    soffitLight: std({ color: 0xd9d9d4, roughness: 0.7 }),
    rail: std({ color: 0xcfdde4, transparent: true, opacity: 0.32, roughness: 0.1, metalness: 0.3, side: THREE.DoubleSide, depthWrite: false }),
    picket: std({ map: picketTex, color: 0xd6c3a6, transparent: true, depthWrite: false, roughness: 0.6, metalness: 0.15, side: THREE.DoubleSide }),   // champagne (blended, so the rails don't vanish or shimmer far off)
    picketDark: std({ map: picketTex, color: 0x3a3633, transparent: true, depthWrite: false, roughness: 0.6, metalness: 0.15, side: THREE.DoubleSide }),
    fascia: std({ color: 0xcbb79a, roughness: 0.6, metalness: 0.1 }),       // B2's and C2's balcony edges, the V columns
    dark: std({ color: 0x5a514a, roughness: 0.6, metalness: 0.15 }),         // B1's and C1's frame and balconies
    masonry: std({ color: 0xb59b7d, roughness: 0.9 }),                       // the podiums' brick piers and bands
    charcoal: std({ color: 0x45454a, roughness: 0.75 }),                    // the hotel's brick
    finA: std({ color: 0xa27a56, roughness: 0.55, metalness: 0.2 }), finB: std({ color: 0x6f5340, roughness: 0.6, metalness: 0.2 }),   // the garages' fins, by turns lighter and darker
    finBack: std({ color: 0x2c2724, roughness: 0.9 }),
    timber: std({ color: 0xa9794e, roughness: 0.85 }), timberLight: std({ color: 0xc79a6b, roughness: 0.85 }), corten: std({ color: 0x8a5a3c, roughness: 0.8 }),
    road: std({ color: 0x86847f, roughness: 0.95 }), walk: std({ map: paverTex, color: 0xc2a489, roughness: 0.95 }),
    pile: std({ map: pileTex, roughness: 0.85 }),
    hedge: std({ map: leafTex, color: 0xffffff, roughness: 1, vertexColors: true }),
    paint: std({ color: 0xffffff, roughness: 0.75, vertexColors: true }),     // small colored things: umbrellas, people, cars, boulders
    roof: std({ color: 0x8f9396, roughness: 0.9 }),
    deck: std({ color: 0xa98b68, roughness: 0.85 }),
    green: std({ color: 0x6a8a4c, roughness: 1 }),
    water: std({ color: 0x4fb0c6, roughness: 0.12, metalness: 0.1 }),
    bronze: std({ color: 0x8c6b4f, roughness: 0.45, metalness: 0.5 }),
    paving: std({ map: paverTex, color: 0xd3cabb, roughness: 0.95 }),
    lawn: std({ color: 0x7d9a50, roughness: 1 }),
    sand: std({ color: 0xe2d2ab, roughness: 1 }),
    stone: std({ color: 0xbab2a0, roughness: 0.9 }),
    court: std({ map: courtTex, roughness: 0.9 }),
    pavers: std({ map: paverTex, color: 0x9c9994, roughness: 0.95 }),
    trunk: std({ color: 0x605747, roughness: 1 }),
    canopy: std({ map: leafTex, color: 0xffffff, roughness: 0.95, vertexColors: true }),
  };

  // Phase 1's frame: from OSM's north-west corner, u meters east (square to Halsted), v meters south along Halsted, its
  // north face P1_SOUTH south of that corner
  const P1R = ring(PHASE1), P1O = P1R[0], P1L = Math.hypot(P1R[1][0] - P1O[0], P1R[1][1] - P1O[1]);
  const P1T = [(P1R[1][0] - P1O[0]) / P1L, (P1R[1][1] - P1O[1]) / P1L], P1S = [P1T[1], -P1T[0]];
  const at = (u, v) => [P1O[0] + u * P1S[0] + (v + P1_SOUTH) * P1T[0], P1O[1] + u * P1S[1] + (v + P1_SOUTH) * P1T[1]];
  const box = (u0, u1, v0, v1) => [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];

  // ---- helpers for the modeled facades and grounds ----
  const Z4 = [[0, 0], [0, 0], [0, 0], [0, 0]];
  const rgb = (hex, m = 1) => { const c = new THREE.Color(hex); return [c.r * m, c.g * m, c.b * m]; };
  // a four-cornered face, its normal worked out and turned to the side of hint
  const face = (k, a, b, c, d, hint, uv = Z4, col = 1) => {
    const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], v = [d[0] - b[0], d[1] - b[1], d[2] - b[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = Math.hypot(...n) || 1, sg = n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0 ? -1 : 1; n = n.map((x) => x * sg / l);
    quad(k, a, b, c, d, n, ...uv, col, col, col, col);
  };
  // a ring by distance along it: at(s) gives the point, and the way out (at a corner, the miter)
  const perim = (r0) => {
    const pts = outward(r0), n = pts.length, E = pts.map((p, i) => { const q = pts[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, l, e: [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n: [(q[1] - p[1]) / l, -(q[0] - p[0]) / l] }; });
    const S0 = [0]; E.forEach((q) => S0.push(S0[S0.length - 1] + q.l));
    const len = S0[n], turn = E.map((q, i) => { const o = E[(i + n - 1) % n]; return Math.atan2(o.e[0] * q.e[1] - o.e[1] * q.e[0], o.e[0] * q.e[0] + o.e[1] * q.e[1]); });   // over 0: an outer corner
    const at = (s) => {
      s = ((s % len) + len) % len;
      let i = 0; while (i + 1 < n && S0[i + 1] <= s + 1e-6) i++;
      const q = E[i], t = s - S0[i];
      if (Math.abs(t) < 1e-5 || len - s < 1e-5) { const j = len - s < 1e-5 ? 0 : i, a = E[(j + n - 1) % n].n, b = E[j].n, k = 1 / (1 + a[0] * b[0] + a[1] * b[1]); return { x: pts[j][0], z: pts[j][1], nx: (a[0] + b[0]) * k, nz: (a[1] + b[1]) * k }; }
      return { x: q.p[0] + q.e[0] * t, z: q.p[1] + q.e[1] * t, nx: q.n[0], nz: q.n[1] };
    };
    return { pts, n, E, S0, len, turn, at };
  };
  // one wall from p to q (the building on its right as seen from above, north up): e along it, n out of it
  const wall = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return { p, l, e: [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n: [(q[1] - p[1]) / l, -(q[0] - p[0]) / l] }; };
  const on = (E, s, d) => [E.p[0] + E.e[0] * s + E.n[0] * d, E.p[1] + E.e[1] * s + E.n[1] * d];
  // a box standing on a wall: s0..s1 along it, y0..y1 up, out to d; sides: which of its faces to draw
  const lug = (k, E, s0, s1, y0, y1, d, sides = "ftbse", d0 = 0) => {
    const a = on(E, s0, d0), b = on(E, s1, d0), c = on(E, s1, d), f = on(E, s0, d), P3 = (p, y) => [p[0], y, p[1]], n = [E.n[0], 0, E.n[1]], e = [E.e[0], 0, E.e[1]], m = [-e[0], 0, -e[2]];
    if (sides.includes("f")) quad(k, P3(f, y0), P3(c, y0), P3(c, y1), P3(f, y1), n, ...Z4);
    if (sides.includes("t")) quad(k, P3(a, y1), P3(b, y1), P3(c, y1), P3(f, y1), [0, 1, 0], ...Z4);
    if (sides.includes("b")) quad(k, P3(a, y0), P3(b, y0), P3(c, y0), P3(f, y0), [0, -1, 0], ...Z4);
    if (sides.includes("s")) quad(k, P3(a, y0), P3(f, y0), P3(f, y1), P3(a, y1), m, ...Z4);
    if (sides.includes("e")) quad(k, P3(b, y0), P3(c, y0), P3(c, y1), P3(b, y1), e, ...Z4);
  };
  // a square post between two points
  const strut = (k, a, ya, b, yb, w) => {
    const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d), e = l > 0.01 ? [d[0] / l, d[1] / l] : [1, 0], n = [e[1], -e[0]], c = (p, y, i) => { const [u, v] = [[1, 1], [-1, 1], [-1, -1], [1, -1]][i % 4]; return [p[0] + (e[0] * u + n[0] * v) * w / 2, y, p[1] + (e[1] * u + n[1] * v) * w / 2]; };
    for (let i = 0; i < 4; i++) { const h = [[0, 1], [-1, 0], [0, -1], [1, 0]][i]; face(k, c(a, ya, i), c(a, ya, i + 1), c(b, yb, i + 1), c(b, yb, i), [e[0] * h[0] + n[0] * h[1], 0, e[1] * h[0] + n[1] * h[1]]); }
  };
  const boxAt = (k, x, z, ex, ez, l, w, y0, y1, col = 1) => {                    // a free box, l along (ex, ez), w across
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + ex * a * l / 2 - ez * b * w / 2, z + ez * a * l / 2 + ex * b * w / 2]);
    for (let i = 0; i < 4; i++) { const p = c[i], q = c[(i + 1) % 4]; face(k, [p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], [p[0] + q[0] - 2 * x, 0, p[1] + q[1] - 2 * z], Z4, col); }
    face(k, ...c.map((p) => [p[0], y1, p[1]]), [0, 1, 0], Z4, col);
  };
  // a roof behind its parapet: the roof h below the top, the parapet's inner face, a coping
  const roofTop = (r, y, h = 1.1, w = 0.35, k = "roof") => {
    const o = outward(r), q = grow(o, -w), n = o.length;
    cap(k, q, y - h, true);
    for (let i = 0; i < n; i++) {
      const a = o[i], b = o[(i + 1) % n], c = q[(i + 1) % n], d = q[i];
      quad("soffitLight", [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], [0, 1, 0], ...Z4);
      panel("soffitLight", d, c, y - h, y, -1, 0, () => [0, 0], () => 1);
    }
  };
  // planting: a lumpy ball of leaves, a tree of three, a shrub, a planter or bed with shrubs along it
  const ICO1 = new THREE.IcosahedronGeometry(1, 1), ICO0 = new THREE.IcosahedronGeometry(1, 0);
  const lump = (geo, k, x, y, z, rx, ry, col, rough = 0.16) => {
    const a = geo.attributes.position.array, B = bucket(k), q = rnd() * 9;
    for (let i = 0; i < a.length; i += 3) {
      const f = 1 + rough * Math.sin(a[i] * 5.1 + q) * Math.cos(a[i + 2] * 4.3 + a[i + 1] * 3.7 + q), v = 0.78 + 0.3 * (a[i + 1] * 0.5 + 0.5);
      B.pos.push(x + a[i] * rx * f, y + a[i + 1] * ry * f, z + a[i + 2] * rx * f); B.nor.push(a[i], a[i + 1], a[i + 2]); B.uv.push((a[i] + a[i + 2] * 0.7) * rx / 2.5, (a[i + 1] * ry + a[i + 2] * 0.5 * rx) / 2.5); B.col.push(col[0] * v, col[1] * v, col[2] * v);
    }
  };
  const leaf = () => { const w = rnd(); return [0.13 + 0.1 * w, 0.24 + 0.09 * rnd(), 0.058 + 0.035 * rnd()]; };
  const tree = (x, z, y = 0.05, k = 1) => {
    k *= 0.85 + 0.35 * rnd(); const g2 = leaf(), a = rnd() * 6.28, lean = 0.3 * k;
    strut("trunk", [x, z], y, [x + Math.cos(a) * lean, z + Math.sin(a) * lean], y + 3.6 * k, 0.26 * k);
    lump(ICO1, "canopy", x, y + 5.6 * k, z, 1.85 * k, 2.4 * k, g2, 0.22);
    for (let i = 0; i < 4; i++) { const t = a + i * 1.65, d = (1.35 + 0.5 * rnd()) * k, q = (1.1 + 0.45 * rnd()) * k; lump(k > 0.75 && i < 2 ? ICO1 : ICO0, "canopy", x + Math.cos(t) * d, y + (4.1 + 2.1 * rnd()) * k, z + Math.sin(t) * d, q, q * 0.95, g2.map((c) => c * (0.84 + 0.34 * rnd())), 0.22); }
  };
  const shrub = (x, z, y, r) => lump(ICO0, "hedge", x, y + r * 0.4, z, r, r * 0.75, rnd() < 0.12 ? [0.36, 0.16, 0.12] : leaf().map((c) => c * 1.15));
  const planter = (r, y, h, step = 1.9) => {
    prism("soffitLight", r, y, y + h * 0.6, () => [0, 0], undefined, "green");
    const R = perim(grow(r, -0.55)); for (let s = 0.4; s < R.len; s += step) { const q = R.at(s); shrub(q.x, q.z, y + h * 0.55, 0.5 + 0.3 * rnd()); }
  };
  // furniture and life, all assumed: loungers, umbrellas, tables, people, cars
  const lounger = (x, z, y, [ex, ez], c = "#e8dcc4") => { boxAt("paint", x, z, ex, ez, 1.9, 0.65, y + 0.18, y + 0.36, rgb(c)); boxAt("paint", x + ex * 0.75, z + ez * 0.75, ex, ez, 0.4, 0.65, y + 0.36, y + 0.75, rgb(c, 0.95)); };
  const umbrella = (x, z, y, r, c1, c2, h = 2.5) => {
    strut("timber", [x, z], y, [x, z], y + h, 0.08);
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, b = a + Math.PI / 4, P3 = (t) => [x + Math.cos(t) * r, y + h - 0.35, z + Math.sin(t) * r], T0 = [x, y + h + 0.25, z], m = (a + b) / 2, col = rgb(i % 2 ? c2 : c1);
      tri("paint", P3(a), P3(b), T0, [Math.cos(m) * 0.35, 0.94, Math.sin(m) * 0.35], [0, 0], [0, 0], [0, 0], col, col, col);
      const lo = col.map((q) => q * 0.55); tri("paint", P3(a), P3(b), [x, y + h + 0.2, z], [0, -1, 0], [0, 0], [0, 0], [0, 0], lo, lo, lo); }
  };
  const table = (x, z, y) => { const a = rnd() * 3; boxAt("timber", x, z, Math.cos(a), Math.sin(a), 0.9, 0.9, y + 0.68, y + 0.75); strut("dark", [x, z], y, [x, z], y + 0.68, 0.1); for (const d of [-1, 1]) boxAt("dark", x + Math.cos(a) * d, z + Math.sin(a) * d, Math.cos(a), Math.sin(a), 0.42, 0.42, y, y + 0.46); };
  const COATS = ["#39424e", "#a58a6c", "#7d3b34", "#d8d2c6", "#4f6a86", "#2c2c30", "#8c8f7c", "#c9a05c"];
  const person = (x, z, y = 0.13) => {
    const a = rnd() * 6.28, e = [Math.cos(a), Math.sin(a)], c = COATS[Math.floor(rnd() * 8)], h = 0.94 + 0.12 * rnd();
    boxAt("paint", x, z, ...e, 0.22, 0.32, y, y + 0.82 * h, rgb(COATS[Math.floor(rnd() * 6)], 0.6)); boxAt("paint", x, z, ...e, 0.26, 0.46, y + 0.82 * h, y + 1.45 * h, rgb(c)); boxAt("paint", x, z, ...e, 0.2, 0.18, y + 1.48 * h, y + 1.72 * h, rgb("#8a6248"));
  };
  const car = (x, z, [ex, ez], c) => { boxAt("paint", x, z, ex, ez, 4.6, 1.82, 0.35, 0.95, rgb(c)); boxAt("paint", x - ex * 0.2, z - ez * 0.2, ex, ez, 2.5, 1.6, 0.95, 1.48, rgb("#20262c")); for (const d of [-1.4, 1.4]) boxAt("paint", x + ex * d, z + ez * d, ex, ez, 0.66, 1.7, 0.1, 0.5, rgb("#17181a")); };
  const px = (x, z) => [PX[0] * x - PX[1] * z + PX[2], PX[1] * x + PX[0] * z + PX[3]];
  const pxr = (r) => r.map(([x, z]) => px(x, z));
  const inRing = (x, z, p) => { let hit = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) hit = !hit; } return hit; };
  const edgeDist = (x, z, p) => { let m = 1e9; p.forEach((a, i) => { const b = p[(i + 1) % p.length], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1, k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / l2)); m = Math.min(m, Math.hypot(x - a[0] - k * dx, z - a[1] - k * dz)); }); return m; };
  // the part of a ring north of z = c (or south of it)
  const clipZ = (r, c, north) => { const o = [], inn = (p) => north ? p[1] <= c : p[1] >= c; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; if (inn(p)) o.push(p); if (inn(p) !== inn(q)) { const t = (c - p[1]) / (q[1] - p[1]); o.push([p[0] + (q[0] - p[0]) * t, c]); } }); return o; };

  // ---- Phase 1 (Subarea A, HPA) ----
  if (want.has(1)) {
    // the tower's glass line (the balconies stand out 1.3-1.4 m to the 125 x 118 ft of the typical floor)
    const U0 = 1.3, U1 = 36.8, V0 = 1.4, V1 = 34.6, VN = 14;              // VN: the north third steps down
    const W = U1 - U0, D = V1 - V0;
    // each face's two corner balcony stacks run from its corners to fractions a and b of it; the plain glass between
    // (the lighter glass) narrows downward on the north and south faces and widens on the east and west, so the
    // angled planes turn as the tower rises
    const uLR = (f, y) => { const k = Math.min(1, Math.max(0, (y - 20) / 120)), w = f % 2 === 0 ? 0.16 + 0.16 * k : 0.34 - 0.14 * k; return [0.5 - w, 0.5 + w]; };
    // the atlas: the four faces side by side (N, E, S, W, each a quarter), the tower's full height up the canvas
    const AW = 2048, AH = 2048;
    const atlas = canvas((c) => {
      for (let f = 0; f < 4; f++) {
        const x0 = f * AW / 4, fw = AW / 4, len = f % 2 ? D : W, cols = Math.round(len / 1.5), pw = fw / cols;
        const yPx = (y) => AH - y / P1_ROOF * AH;
        for (let k = 1; k <= 46; k++) {
          const ya = P1_FLOOR(k), yb = k < 46 ? P1_FLOOR(k + 1) : P1_ROOF, top = yPx(yb), h = yPx(ya) - top;
          const [a, b] = uLR(f, (ya + yb) / 2);
          for (let col = 0; col < cols; col++) {
            const m = (col + 0.5) / cols, inMid = m > a && m < b;
            const tone = inMid ? ["#9cafbf", "#a5b7c6", "#95a9ba"][Math.floor(rnd() * 3)] : ["#3b5064", "#43586c", "#364b5f"][Math.floor(rnd() * 3)];
            sky(c, x0 + col * pw, top, pw, h, tone, inMid ? "#cbd7e0" : "#7d93a5");
            if (!inMid && k >= 7) { c.fillStyle = "rgba(10,16,24,0.35)"; c.fillRect(x0 + col * pw, top, pw, h * 0.35); c.fillStyle = "rgba(205,218,226,0.22)"; c.fillRect(x0 + col * pw, top + h * 0.62, pw, h * 0.38); }
          }
          c.fillStyle = "#1d2a36"; c.fillRect(x0, top + h - 2, fw, 2);              // the slab edge
          // the angled mullions: the edges of the lighter plane, slanting with it
          c.fillStyle = "#c9d3da"; c.fillRect(x0 + a * fw - 2, top, 4, h); c.fillRect(x0 + b * fw - 2, top, 4, h);
          if (f % 2 && k >= 7) { c.fillStyle = "#34444f"; c.fillRect(x0 + fw * 0.46, top, fw * 0.08, h); c.fillStyle = "rgba(205,216,224,0.55)"; c.fillRect(x0 + fw * 0.46, top + h * 0.6, fw * 0.08, 4); c.fillStyle = "#cfd8de"; c.fillRect(x0 + fw * 0.46, top + h - 5, fw * 0.08, 3); }   // the inset balconies' slot
        }
        c.fillStyle = "rgba(210,220,226,0.55)"; for (let col = 0; col <= cols; col++) c.fillRect(x0 + col * pw - 1, 0, 2, AH);   // mullions
      }
    }, AW, AH);
    atlas.wrapS = atlas.wrapT = THREE.ClampToEdgeWrapping;
    MATS.p1 = std({ map: atlas, roughness: 0.45, metalness: 0.15, vertexColors: true });
    // a glass block of the tower, its faces textured from the atlas by where they lie on the full faces
    const p1Block = (u0, u1, v0, v1, y0, y1, ySouth = y0) => {
      const fa = [(u) => (u - U0) / W, (v) => (v - V0) / D, (u) => (U1 - u) / W, (v) => (V1 - v) / D];
      const faces = [[[u0, v0], [u1, v0], 0], [[u1, v0], [u1, v1], 1], [[u1, v1], [u0, v1], 2], [[u0, v1], [u0, v0], 3]];
      for (const [[ua, va], [ub, vb], f] of faces) {
        const pa = at(ua, va), pb = at(ub, vb), dx = pb[0] - pa[0], dz = pb[1] - pa[1], l = Math.hypot(dx, dz), n = [dz / l, 0, -dx / l];
        const yb = f === 2 ? ySouth : y0;
        const A = fa[f](f % 2 ? va : ua), B = fa[f](f % 2 ? vb : ub);
        const U = (a) => (f + 0.002 + 0.996 * a) / 4, Vv = (y) => y / P1_ROOF;
        quad("p1", [pa[0], yb, pa[1]], [pb[0], yb, pb[1]], [pb[0], y1, pb[1]], [pa[0], y1, pa[1]], n,
          [U(A), Vv(yb)], [U(B), Vv(yb)], [U(B), Vv(y1)], [U(A), Vv(y1)], glassShade(yb), glassShade(yb), glassShade(y1), glassShade(y1));
      }
      cap("roof", box(u0, u1, v0, v1), y1, true);
    };
    p1Block(U0, U1, V0, V1, 0, P1_NORTH, P1_PODIUM);
    p1Block(U0, U1, VN, V1, P1_NORTH, P1_TERRACE);
    const UT0 = U0 + 0.18 * W, UT1 = U1 - 0.18 * W;                       // the top floors: the middle, its corners terraces
    p1Block(UT0, UT1, VN, V1, P1_TERRACE, P1_ROOF);
    // the mechanical screens: over the north third (422-460 ft) and the roof's (to 497 ft), vertical metal panels
    prism("screen", box(U0 + 0.9, U1 - 0.9, V0 + 0.9, VN), P1_NORTH, P1_SCREEN, tiled(4, 6), undefined, "roof");
    prism("screen", box(UT0 + 2, UT1 - 2, VN + 2.5, V1 - 2.5), P1_ROOF, P1_TOP, tiled(4, 6), undefined, "roof");
    // the terraces' planters and rails
    // (rails on the three open sides only: the fourth is the glass of the floors above)
    for (const [a, b, out] of [[U0, UT0, U0 + 0.3], [UT1, U1, U1 - 0.3]]) {
      cap("deck", box(a, b, VN, V1), P1_TERRACE + 0.02, true);
      const o0 = out < (a + b) / 2 ? a + 0.3 : b - 1.5, o1 = o0 + 1.2;
      prism("green", box(o0, o1, VN + 0.4, V1 - 0.4), P1_TERRACE, P1_TERRACE + 0.9, () => [0, 0], undefined, "green");
      prism("green", box(Math.min(a, b) + 0.4, Math.max(a, b) - 0.4, V1 - 1.6, V1 - 0.4), P1_TERRACE, P1_TERRACE + 0.9, () => [0, 0], undefined, "green");
      const x = out < (a + b) / 2 ? a : b, inner = out < (a + b) / 2 ? b : a;
      for (const [p, q] of [[at(x, VN), at(x, V1)], [at(x, V1), at(inner, V1)], [at(inner, VN), at(x, VN)]]) {
        const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
        quad("rail", [p[0], P1_TERRACE, p[1]], [q[0], P1_TERRACE, q[1]], [q[0], P1_TERRACE + 1.1, q[1]], [p[0], P1_TERRACE + 1.1, p[1]], [dz / l, 0, -dx / l], [0, 0], [0, 0], [0, 0], [0, 0]);
      }
    }
    // the balcony stacks: a slab 0.22 m thick and a glass rail at each floor, at the corners of each face, out to the
    // balcony line; each face's first stack also covers the corner past its start
    const corners = [[U0, V0], [U1, V0], [U1, V1], [U0, V1]];
    for (let f = 0; f < 4; f++) {
      const [ua, va] = corners[f], [ub, vb] = corners[(f + 1) % 4], len = f % 2 ? D : W;
      const e = [(ub - ua) / len, (vb - va) / len], nrm = [e[1], -e[0]];       // along the face, and out (u, v)
      const dep = f % 2 ? 1.3 : 1.4;
      for (let k = 7; k <= 45; k++) {
        const y = P1_FLOOR(k), [a, b] = uLR(f, y + 1.6);
        // where the crown steps: no balconies over the north third above it, none over the corners above the terraces
        const northEnd = (frac) => (f === 0) || (f === 1 && frac < 0.5) || (f === 3 && frac > 0.5);
        for (const [f0, f1] of [[-dep / len, a], [b, 1]]) {
          const mid = (f0 + f1) / 2;
          if (northEnd(mid) ? y > P1_NORTH - 3.2 : y > P1_TERRACE - 3.2) continue;
          if (f1 - f0 < 0.02) continue;
          const p0 = [ua + e[0] * f0 * len, va + e[1] * f0 * len], p1 = [ua + e[0] * f1 * len, va + e[1] * f1 * len];
          const q0 = [p0[0] + nrm[0] * dep, p0[1] + nrm[1] * dep], q1 = [p1[0] + nrm[0] * dep, p1[1] + nrm[1] * dep];
          const R = [at(...p0), at(...p1), at(...q1), at(...q0)];
          slab(R, y, 0.22, [1, 2, 3]);
        }
      }
    }
    // the podium: a glass storefront, two folded bands of champagne fins with a glass ribbon between them, their edges
    // rising and falling and the walls leaning in and out, and the sixth-floor pool deck
    const pod = box(0.4, 39.1, V1, 76.8);
    walls("store", pod, 0, 5.5, tiled(6, 6)); walls("glass", pod, 5.5, P1_PODIUM, tiled(12, 8 * 3.575, 5.5), glassShade);
    {
      const R = perim(pod), N = Math.round(R.len / 2.6), S = [];
      const base = [...Array(N).keys()].map((i) => i * R.len / N).concat(R.S0.slice(1, -1)).sort((a, b) => a - b);
      for (const v of base) if (!S.length || v - S[S.length - 1] > 0.4) S.push(v); S.push(R.len);
      const wv = (v, n, ph) => Math.sin(v / R.len * Math.PI * 2 * n + ph);
      for (const [lo, hi, d] of [[(v) => 5 + 0.7 * wv(v, 5, 0), (v) => 10 + 1.1 * wv(v, 3, 1), (v) => 0.75 + 0.45 * wv(v, 5, 2)],
        [(v) => 13 + 1.1 * wv(v, 3, 2.4), (v) => P1_PODIUM + 0.5 + 0.5 * wv(v, 5, 1), (v) => 0.8 + 0.45 * wv(v, 4, 4)]]) {
        for (let i = 0; i + 1 < S.length; i++) {
          const a = R.at(S[i]), b = R.at(S[i + 1] === R.len ? 0 : S[i + 1]), va = S[i], vb = S[i + 1] === R.len ? 0 : S[i + 1];
          const pt = (q, v, y, o) => [q.x + q.nx * o, y, q.z + q.nz * o], hint = [a.nx + b.nx, 0, a.nz + b.nz];
          const A0 = pt(a, va, lo(va), d(va)), B0 = pt(b, vb, lo(vb), d(vb)), A1 = pt(a, va, hi(va), d(va) + 0.35), B1p = pt(b, vb, hi(vb), d(vb) + 0.35);
          face("fins", A0, B0, B1p, A1, hint, [[S[i] / 3, 0], [S[i + 1] / 3, 0], [S[i + 1] / 3, 1], [S[i] / 3, 1]]);
          face("screen", A1, B1p, pt(b, vb, hi(vb), -0.05), pt(a, va, hi(va), -0.05), [0, 1, 0]);
          face("screen", A0, B0, pt(b, vb, lo(vb), -0.05), pt(a, va, lo(va), -0.05), [0, -1, 0]);
        }
      }
    }
    cap("deck", pod, P1_PODIUM + 0.03, true);
    cap("water", box(9, 21, 50, 68), P1_PODIUM + 0.12, true);
    for (const [a, b, c2, d] of [[2, 5, 40, 74], [33.5, 36.5, 40, 74], [7, 32, 71.5, 74]]) planter(box(a, b, c2, d), P1_PODIUM, 0.8);
    for (let v = 42; v < 74; v += 6.5) for (const u of [3.5, 35]) tree(...at(u, v), P1_PODIUM + 0.7, 0.55);
    for (let v = 51; v < 68; v += 3) { lounger(...at(23, v), P1_PODIUM + 0.03, P1S); if (v % 2) umbrella(...at(25.5, v), P1_PODIUM + 0.03, 1.5, "#e9e4d8", "#cbb99a"); }
    for (const u of [24, 29]) prism("timber", box(u, u + 3.6, 40, 44), P1_PODIUM + 2.6, P1_PODIUM + 2.8, () => [0, 0], undefined, "timber", "timber");
    for (const u of [24.2, 27.4, 29.2, 32.4]) for (const v of [40.2, 43.8]) strut("dark", [...at(u, v)], P1_PODIUM, [...at(u, v)], P1_PODIUM + 2.6, 0.16);
  }

  // ---- a slab: a ring [p0, p1, p2, p3] (p0-p1 against the building), 0.22 m thick, with a glass rail on the edges
  //      listed in `railEdges` (edge i runs from point i to i+1) ----
  function slab(R, y, th, railEdges) {
    cap("slab", R, y + th, true); cap("soffitLight", R, y, false);
    const pts = outward(R);
    walls("slab", R, y, y + th, () => [0, 0]);
    for (const i of railEdges) {
      const a = R[i], b = R[(i + 1) % R.length], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
      if (l < 1e-3) continue;
      quad("rail", [a[0], y + th, a[1]], [b[0], y + th, b[1]], [b[0], y + th + 1.07, b[1]], [a[0], y + th + 1.07, a[1]], [dz / l, 0, -dx / l], [0, 0], [0, 0], [0, 0], [0, 0]);
    }
    return pts;
  }

  // ---- the later towers ----
  const T = (k) => ring(PLAN[k]);
  const levels = (y1) => { const f = [0, 1, 2, 3, 4, 5].map((k) => BASE + k * (DECK - BASE) / 5); f.push(DECK + 3); for (let y = AMENITY; y < y1 - 3 * STORY; y += STORY) f.push(y); return f; };   // B2's and C2's balcony floors
  const GROUND = { B: ["GROUND_B1", "GROUND_B2"], C: ["GROUND_C2", "GROUND_C1"] };
  const glassUv = tiled(12, 8 * STORY, AMENITY);
  // champagne V columns under a tower's overhang: along the ring w m in, wherever the ground floor stands back
  const vColumns = (r, grounds) => {
    const R = perim(grow(r, -1.3)), G = grounds.map(T), nc = Math.round(R.len / 8.5);
    for (let i = 0; i < nc; i++) {
      const s = (i + 0.5) * R.len / nc, m = R.at(s), a = R.at(s - 2.1), b = R.at(s + 2.1);
      if (G.some((p) => [m, a, b].some((q) => inRing(q.x, q.z, p)) || edgeDist(m.x, m.z, p) < 0.8)) continue;
      const f = (q, t) => [m.x + (q.x - m.x) * t, m.z + (q.z - m.z) * t];
      strut("fascia", f(a, 0.12), 0, f(a, 1), BASE, 0.5); strut("fascia", f(b, 0.12), 0, f(b, 1), BASE, 0.5);
    }
  };
  // B2 and C2: balconies in groups, as strips of slab, warm underside, champagne edge and picket rail; a faceted stack
  // round each corner (6.5 m a side) and an undulating field along the middle of each long face, clear glass between
  const groupedBalconies = (r, floors, phase, keep = () => true) => {
    const R = perim(r), sharp = []; R.turn.forEach((t, i) => { if (t > 0.6) sharp.push(R.S0[i]); });
    const groups = [], LC = 6.5, GAP = 4.2;
    sharp.forEach((s, i) => {
      const next = i + 1 < sharp.length ? sharp[i + 1] : sharp[0] + R.len, prev = i ? sharp[i - 1] : sharp[sharp.length - 1] - R.len;
      const la = Math.min(LC, (s - prev) / 2 - 0.8), lb = Math.min(LC, (next - s) / 2 - 0.8);
      groups.push({ s: [s - la, s - la * 0.45, s, s + lb * 0.45, s + lb], corner: true });
      const a = s + LC + GAP, b = next - LC - GAP;
      if (b - a > 6) {
        const m = Math.round((b - a) / 3), list = [...Array(m + 1).keys()].map((k) => a + (b - a) * k / m);
        R.S0.slice(0, -1).forEach((v) => { for (const w of [v, v + R.len]) if (w > a + 0.3 && w < b - 0.3) { const j = list.findIndex((q) => Math.abs(q - w) < 1.5); if (j > 0 && j < m) list[j] = w; } });
        groups.push({ s: list });
      }
    });
    const tw = (v) => { v = v - Math.floor(v); return v < 0.5 ? v * 2 : 2 - v * 2; };
    for (const G2 of groups) for (const y of floors) {
      const fl = Math.round((y - BASE) / STORY), P = G2.s.map((s) => R.at(s));
      const K = P.map((p) => keep(p.x, p.z, y));
      if (!K.some((k) => k)) continue;
      const n = P.length, D = G2.corner
        ? [0.55, 1.95 - 0.45 * (fl % 2), 1.35, 1.5 + 0.45 * (fl % 2), 0.55]
        : G2.s.map((s, j) => j === 0 || j === n - 1 ? 0.5 : 0.6 + 1.35 * tw(s / 11.5 + phase + 0.055 * fl + 0.16 * Math.sin(fl * 0.33)));
      const O = P.map((p, j) => [p.x + p.nx * D[j], p.z + p.nz * D[j]]), I = P.map((p) => [p.x - p.nx * 0.05, p.z - p.nz * 0.05]), th = 0.34, V = (p, h) => [p[0], y + h, p[1]];
      for (let j = 0; j + 1 < n; j++) {
        if (!K[j] || !K[j + 1]) continue;
        const hint = [P[j].nx + P[j + 1].nx, 0, P[j].nz + P[j + 1].nz], el = Math.hypot(O[j + 1][0] - O[j][0], O[j + 1][1] - O[j][1]);
        quad("slab", V(I[j], th), V(I[j + 1], th), V(O[j + 1], th), V(O[j], th), [0, 1, 0], ...Z4);
        quad("soffit", V(I[j], 0), V(I[j + 1], 0), V(O[j + 1], 0), V(O[j], 0), [0, -1, 0], ...Z4);
        face("fascia", V(O[j], 0), V(O[j + 1], 0), V(O[j + 1], th), V(O[j], th), hint);
        face("picket", V(O[j], th), V(O[j + 1], th), V(O[j + 1], th + 1.07), V(O[j], th + 1.07), hint, [[0, 0], [el, 0], [el, 1], [0, 1]]);
      }
      for (let j = 0; j < n; j++) for (const o of [j - 1, j + 1]) if (K[j] && !K[o] && K[2 * j - o]) face("fascia", V(I[j], 0), V(O[j], 0), V(O[j], th), V(I[j], th), [P[j].x - P[2 * j - o].x, 0, P[j].z - P[2 * j - o].z]);
    }
  };
  // B1 and C1: the walls of a face 8 m or longer are, going round, a smooth glass strip (28%) with a stack of small dark
  // balconies, then the dark frame: ribs, a band at each floor, a railing in every second bay, a bronze belt every eight
  const framedTower = (r, top) => {
    const R = perim(r), body = top - CROWN[1][0], tier1 = body - 27, tier2 = body - 6, nF = Math.floor((tier2 - AMENITY) / STORY);
    cap("soffit", R.pts, AMENITY, false);
    for (const E of R.E) {
      const uv0 = E.l * 0.28, long = E.l >= 8, w = { ...E }, P2 = (s) => on(w, s, 0);
      const strip = (k, a, b, y0, y1, uv) => panel(k, P2(a), P2(b), y0, y1, 1, 0, uv, glassShade);
      if (!long) { strip("glass", 0, E.l, AMENITY, body, glassUv); continue; }
      const nb = Math.max(2, Math.round((E.l - uv0) / 3)), bw = (E.l - uv0) / nb, yT = AMENITY + nF * STORY;
      strip("glass", 0, uv0, AMENITY, body, glassUv);
      strip("frame", uv0, E.l, AMENITY, yT, (s, y) => [s / bw / 4, (y - AMENITY) / (4 * STORY)]);
      strip("glass", uv0, E.l, yT, body, glassUv);
      for (let i = 0; i <= nb; i++) { const s = uv0 + i * bw, y1 = i <= 1 || i === nb ? tier1 : yT + 0.5; lug("dark", w, Math.max(0, s - 0.17), Math.min(E.l, s + 0.17), AMENITY - 0.4, y1, 0.8, "fsetb"); }
      for (let f = 0; f <= nF; f++) {
        const y = AMENITY + f * STORY, up = y > tier1, a = up ? uv0 + bw : uv0, b = up ? E.l - bw : E.l;
        if (b - a < 1) continue;
        lug("dark", w, a, b, y - 0.25, y + 0.25, 0.6, "ftb");
        if (f % 8 === 0 && !up) lug("bronze", w, a, b, y - 0.14, y + 0.14, 0.9, "ftbse", 0.81);
        if (f < nF) for (let i = up ? 1 : 0; i < (up ? nb - 1 : nb); i++) if (i % 2 === 1) { const p = on(w, uv0 + i * bw, 0.55), q = on(w, uv0 + (i + 1) * bw, 0.55); quad("picketDark", [p[0], y + 0.25, p[1]], [q[0], y + 0.25, q[1]], [q[0], y + 1.3, q[1]], [p[0], y + 1.3, p[1]], [w.n[0], 0, w.n[1]], [0, 0], [bw, 0], [bw, 1], [0, 1]); }
      }
      for (let f = 1; f < nF - 1; f++) {                                     // the smooth strip's balconies
        const y = AMENITY + f * STORY, a = 0.5, b = Math.min(uv0 - 0.6, 3.6), d = 1.45, c = [on(w, a, 0), on(w, a, d), on(w, b, d), on(w, b, 0)];
        lug("dark", w, a, b, y - 0.1, y + 0.14, d);
        for (let j = 0; j < 3; j++) { const p = c[j], q = c[j + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]); face("picketDark", [p[0], y + 0.14, p[1]], [q[0], y + 0.14, q[1]], [q[0], y + 1.2, q[1]], [p[0], y + 1.2, p[1]], [w.n[0], 0, w.n[1]], [[0, 0], [l, 0], [l, 1], [0, 1]]); }
      }
    }
    // level 8: the amenity floor's tall glass, set back behind columns
    const am = grow(r, -1.5); walls("base", am, DECK, AMENITY, (s, y) => [s / 6, 0.42 + 0.58 * (y - DECK) / 6]);
    const C2p = perim(grow(r, -0.55)), nc = Math.round(C2p.len / 7);
    for (let i = 0; i < nc; i++) { const q = C2p.at((i + 0.3) * C2p.len / nc); strut("soffitLight", [q.x, q.z], DECK, [q.x, q.z], AMENITY, 0.55); }
    // the crown: three steps in, each behind a parapet, the last a metal screen
    roofTop(r, body, 0.9);
    for (let i = 1; i < CROWN.length; i++) {
      const s = shrink(r, CROWN[i][1]), y0 = top - CROWN[i][0] - 0.9, y1 = i + 1 < CROWN.length ? top - CROWN[i + 1][0] : top;
      if (i === CROWN.length - 1) walls("screen", s, y0, y1, tiled(4, 6)); else walls("glass", s, y0, y1, glassUv, glassShade);
      roofTop(s, y1, 0.8, 0.25);
    }
  };
  const smoothTower = (r, y0, y1) => walls("glass", outward(r), y0, y1, glassUv, glassShade);
  const units = (r, k, y, n) => { const s = perim(shrink(r, k)); for (let i = 0; i < n; i++) { const q = s.at((i + 0.4) * s.len / n), e = s.E[0].e; boxAt("soffitLight", q.x, q.z, ...e, 3 + rnd(), 2.1, y, y + 1.5 + 0.7 * rnd()); } };

  // a podium: levels 1-2 on the ground floors' outlines; the garage between the towers with its brick or fin walls; the
  // pool deck on top
  const podium = (grounds, G2, pool, terrace) => {
    for (const k of grounds) prism("base", T(k), 0, BASE - 0.03, (s, y) => [s / 6, y / BASE], undefined, "roof");
    const pts = G2.map(([x, z]) => px(x, z)), F = (DECK - BASE) / 5;
    cap("soffit", pts, BASE, false); cap("deck", pts, DECK, true);
    G2.forEach(([, , kind], i) => {
      if (!kind) return;
      const p = pts[i], q = pts[(i + 1) % pts.length], E = wall(p, q), n = [E.n[0], 0, E.n[1]];
      if (kind === "fins") {
        // folded fins of uneven width and depth, their ridges leaning one way and the other up the wall
        panel("finBack", p, q, BASE, DECK + 1.1, 1, 0, () => [0, 0], () => 1);
        for (let s = 0.1, j = 0; s < E.l - 0.5; j++) {
          const w = Math.min(0.55 + 0.75 * rnd(), E.l - s), d = 0.35 + 0.6 * rnd(), r0 = 0.2 + 0.6 * rnd(), r1 = 1 - r0, ym = BASE + (0.35 + 0.3 * rnd()) * (DECK - BASE), k = j % 2 ? "finA" : rnd() < 0.5 ? "finA" : "finB", top = DECK + 0.4 + 0.9 * rnd();
          for (const [ya, yb, ra, rb] of [[BASE - 0.35, ym, r0, r1], [ym, top, r1, r0]]) {
            const v = (t, y, o) => { const c = on(E, s + t * w, o); return [c[0], y, c[1]]; };
            face(k, v(0, ya, 0.05), v(ra, ya, d), v(rb, yb, d), v(0, yb, 0.05), n); face(k, v(ra, ya, d), v(1, ya, 0.05), v(1, yb, 0.05), v(rb, yb, d), n);
          }
          s += w + 0.12 + 0.2 * rnd();
        }
        return;
      }
      // brick: deep piers about 4 m apart over three floors, a band, two lighter floors under a cornice
      const nb = Math.max(1, Math.round(E.l / 4)), bw = E.l / nb, mid = BASE + 3 * F, foot = kind === "colonnade" ? 0 : BASE;
      panel("brick", p, q, BASE, DECK, 1, 0, (s, y) => [s / bw / 2, (y - BASE) / (2 * F)], () => 1);
      for (let j = 0; j <= nb; j++) {
        const s = j * bw, a = j ? s - 0.45 : 0, b = j < nb ? s + 0.45 : E.l + 0.6;
        lug("masonry", E, a, b, BASE, mid, 0.6, "fseb"); if (!foot) boxAt("masonry", ...on(E, Math.min(E.l - 0.4, Math.max(0.4, s)), 0), ...E.e, 0.9, 1, 0, BASE - 0.12);
        lug("masonry", E, j ? s - 0.24 : 0, j < nb ? s + 0.24 : E.l + 0.42, mid, DECK, 0.42, "fse");
      }
      for (const [y, h, d] of [[BASE - 0.1, 1.2, 0.52], [mid - 0.55, 1.1, 0.72], [DECK - 0.5, 1.4, 0.55]]) lug("masonry", E, 0, E.l + d, y, y + h, d);
      for (const k of [1, 2, 4]) lug("dark", E, 0, E.l, BASE + k * F - 0.3, BASE + k * F + 0.12, 0.2, "ftb");
    });
    // the pool deck: glass guardrails, the pool in its coping with loungers and umbrellas along it, the planted terrace
    pts.forEach((p, i) => { if (!G2[i][2]) return; const E = wall(p, pts[(i + 1) % pts.length]), a = on(E, 0, -0.4), b = on(E, E.l, -0.4), y = G2[i][2] === "fins" ? 1.1 : 0.9; quad("rail", [a[0], DECK + y, a[1]], [b[0], DECK + y, b[1]], [b[0], DECK + 1.6, b[1]], [a[0], DECK + 1.6, a[1]], [E.n[0], 0, E.n[1]], ...Z4); });
    const pl = T(pool), hull = perim(pl); cap("slab", grow(pl, 0.55), DECK + 0.1, true); cap("water", pl, DECK + 0.2, true);
    const longest = hull.E.reduce((m, q) => q.l > m.l ? q : m), far = hull.E.filter((q) => q.l > longest.l * 0.6);
    for (const E of far) for (let s = 1; s < E.l - 0.5; s += 1.7) { const [x, z] = on(E, s, 2.2); if (inRing(x, z, pts) && edgeDist(x, z, pts) > 1.2 && !inRing(x, z, T(terrace))) { lounger(x, z, DECK, E.n); if (Math.round(s / 1.7) % 3 === 1) umbrella(...on(E, s + 0.8, 3.2), DECK, 1.4, "#efe9dc", "#d8c6a6"); } }
    const te = T(terrace), TR = perim(te); cap("green", te, DECK + 0.16, true);
    for (let s = 0; s < TR.len; s += 1.7) { const q = TR.at(s); shrub(q.x - q.nx * 0.5, q.z - q.nz * 0.5, DECK + 0.1, 0.6 + 0.35 * rnd()); }
    for (let s = 3; s < TR.len; s += 9) { const q = TR.at(s); tree(q.x - q.nx * 1.8, q.z - q.nz * 1.8, DECK + 0.1, 0.62); }
    for (let k = 0; k < 7; k++) { const q = TR.at(k * TR.len / 7), m = shrink(te, 0.4)[k % te.length]; person(q.x + q.nx * 1.4, q.z + q.nz * 1.4, DECK); if (k % 2) table(...m, DECK + 0.16); }
  };

  if (want.has(2)) {
    podium(GROUND.B, GARAGE_B, "POOL_B", "TERRACE_B");
    framedTower(T("B1"), B1_TOP);
    const r = B2_RING; cap("soffit", r, BASE, false); smoothTower(r, BASE, B2_ROOF); roofTop(r, B2_ROOF, 1.4);
    prism("screen", shrink(r, 0.45), B2_ROOF - 1.4, B2_TOP, tiled(4, 6), undefined, "roof"); units(r, 0.7, B2_ROOF - 1.4, 7);
    vColumns(r, GROUND.B); groupedBalconies(r, levels(B2_ROOF), 0.1);
  }
  if (want.has(3)) {
    podium(GROUND.C, GARAGE_C, "POOL_C", "TERRACE_C");
    framedTower(T("C1"), C1_TOP);
    // C2: its southern quarter stops lower (the west elevation)
    const r = C2_RING, nr = clipZ(r, C2_CUT, true), so = clipZ(r, C2_CUT, false);
    cap("soffit", r, BASE, false); smoothTower(r, BASE, C2_WING); roofTop(so, C2_WING, 1.2); smoothTower(nr, C2_WING - 1.2, C2_ROOF); roofTop(nr, C2_ROOF, 1.4);
    prism("screen", shrink(nr, 0.5), C2_ROOF - 1.4, C2_TOP + 0.6, tiled(4, 6), undefined, "roof"); units(nr, 0.74, C2_ROOF - 1.4, 6);
    const w = perim(shrink(so, 0.7)); for (let s = 0; s < w.len; s += 2.4) { const q = w.at(s); shrub(q.x, q.z, C2_WING - 1.2, 0.8); }
    vColumns(r, GROUND.C); groupedBalconies(r, levels(C2_ROOF), 0.55, (x, z, y) => y < C2_WING - 2 * STORY || (z < C2_CUT - 0.5 && y > 0));
  }
  if (want.has(4)) {
    // the hotel: charcoal brick piers standing out from two-story glazing, a bronze band at the floor between, brick bands
    // over each pair of floors; the rooftop floor in glass under a wide thin bronze roof; the pool deck at its south end
    const h = outward(T("HOTEL")), R = perim(h), G5 = (HOTEL_L12 - 6.5) / 5;
    walls("store", h, 0, 6.5, tiled(6, 6.5)); walls("glass", h, 6.5, HOTEL_L12, tiled(12, 4 * G5, 6.5), glassShade);
    for (const E of R.E) {
      const wide = E.l > 30, cuts = wide ? [...Array(10).keys()].map((i) => i * E.l / 9) : [0, E.l * 0.24, E.l * 0.76, E.l];
      cuts.forEach((s, i) => { const last = i === cuts.length - 1; lug("charcoal", E, i ? s - (last ? 1 : 0.55) : 0, last ? E.l + 0.55 : s + (i ? 0.55 : 1), 0, HOTEL_L12 + 0.2, 0.55, "fset"); });
      for (let k = 0; k <= 5; k++) { const y = 6.5 + k * G5; lug("charcoal", E, 0, E.l + 0.42, y - 0.5, y + (k === 5 ? 1 : 0.4), 0.42, "ftbe"); if (k < 5) lug("bronze", E, 0, E.l, y + G5 / 2 - 0.3, y + G5 / 2 + 0.3, 0.25, "ftb"); }
      if (!wide) for (let k = 0; k < 5; k++) lug("bronze", E, cuts[1], cuts[2], 6.5 + k * G5 + 0.41, 6.5 + k * G5 + 0.6, 0.62, "ftbse");
    }
    cap("deck", h, HOTEL_L12, true);
    const l12 = sub(T("HOTEL"), 0.07, 0.93, 0.09, 0.66);
    prism("glass", l12, HOTEL_L12, HOTEL_ROOF, tiled(12, 8 * STORY), glassShade, null);
    prism("bronze", grow(l12, 2), HOTEL_ROOF, HOTEL_SLAB, () => [0, 0], undefined, "roof", "soffit");
    prism("screen", sub(T("HOTEL"), 0.3, 0.7, 0.25, 0.45), HOTEL_SLAB, HOTEL_TOP, tiled(4, 6), undefined, "roof");
    const pl = sub(T("HOTEL"), 0.3, 0.7, 0.76, 0.9); cap("slab", grow(pl, 0.6), HOTEL_L12 + 0.1, true); cap("water", pl, HOTEL_L12 + 0.2, true);
    const PE = perim(pl); for (const E of PE.E) for (let s = 1; s < E.l; s += 2) lounger(...on(E, s, 1.9), HOTEL_L12, E.n);
    walls("rail", grow(h, -0.5), HOTEL_L12, HOTEL_L12 + 1.7, () => [0, 0]);
    for (const [a, b, c, d] of [[0.06, 0.94, 0.93, 0.97], [0.03, 0.08, 0.7, 0.92]]) planter(sub(T("HOTEL"), a, b, c, d), HOTEL_L12, 0.9);
    // the one-story retail wing, a dining terrace on top
    const wr = T("HOTEL_RETAIL"), wo = outward(wr); walls("store", wo, 0, HOTEL_WING - 0.7, tiled(6, 5.8)); prism("bronze", grow(wo, 0.5), HOTEL_WING - 0.7, HOTEL_WING, () => [0, 0], undefined, "deck", "soffit");
    walls("rail", grow(wo, 0.3), HOTEL_WING, HOTEL_WING + 1.1, () => [0, 0]);
    for (let k = 0; k < 9; k++) { const c = sub(wr, 0.3, 0.7, 0.08 + k * 0.1, 0.09 + k * 0.1); (k % 2 ? umbrella(...c[0], HOTEL_WING, 1.4, "#efe9dc", "#d8c6a6") : 0); table(...c[k % 2], HOTEL_WING); }
  }

  // ---- the ground, from the site and landscape plans: paving, drives, courts, lawns, Pointe Park and Pointe Beach, the
  //      riverwalk along its seawall, planting, furniture and people. The terraces' real fall to the river (3.7 m) isn't modeled ----
  const site = ring(SITE), SR = perim(site);
  cap("paving", site, 0.05, true, 6);
  // s along a site edge, d in from it
  const inn = (i, s, d) => { const E = SR.E[i]; return [E.p[0] + E.e[0] * s - E.n[0] * d, E.p[1] + E.e[1] * s - E.n[1] * d]; };
  const canalE = SR.E.reduce((m, q, i) => q.l > 60 && q.n[0] > 0.6 ? i : m, 0), riverE = SR.E.reduce((m, q, i) => q.l > 60 && q.n[1] > 0.9 ? i : m, 0);
  const NS = SR.n, water = []; for (let i = canalE; ; i = (i + 1) % NS) { water.push(i); if (i === riverE) break; }
  const pad = (k, r, y) => cap(k, r, y, true, 4);
  if (want.has(1) || want.has(2)) {
    // the Boulevard, the drive between Phase 1 and the later towers, the north lane, and the Crossroads' paving
    pad("road", [at(44.5, -6), at(52.5, -6), at(52.5, 80), at(44.5, 80)], 0.1);
    pad("road", [at(1, -6.3), at(44.4, -6.3), at(44.4, -1.6), at(1, -1.6)], 0.1);
    pad("road", [at(1, 81), at(42, 81), at(42, 91), at(1, 91)], 0.1);
    pad("walk", [at(42.1, 80.1), at(54, 80.1), at(54, 91), at(42.1, 91)], 0.1);
    for (const [u, v, d, c] of [[46.6, 20, 1, "#c9ccd0"], [50.4, 48, -1, "#2f3a48"], [46.6, 66, 1, "#7d2f2b"], [51.4, 9, -1, "#e6e4df"]]) car(...at(u, v), [P1T[0] * d, P1T[1] * d], c);
    for (const [u, v, d, c] of [[10, 83.4, 1, "#e6e4df"], [27, 88.6, -1, "#4b5560"], [17, 88.6, -1, "#a9adb0"]]) car(...at(u, v), [P1S[0] * d, P1S[1] * d], c);
  }
  const G0 = 0.13;
  if (want.has(4)) {
    // the hotel court with its green island, and The Commons: a lawn between hedges
    pad("pavers", pxr([[1450, 1238], [1600, 1238], [1600, 1440], [1450, 1440]]), G0);
    planter(pxr([[1500, 1290], [1550, 1290], [1550, 1345], [1500, 1345]]), 0.05, 0.7); tree(...px(1525, 1318), 0.4, 0.95);
    car(...px(1475, 1330), [P1T[0], P1T[1]], "#23272c"); car(...px(1577, 1380), [-P1T[0], -P1T[1]], "#d9d6cf");
    cap("lawn", T("LAWN_COMMONS"), 0.17, true);
    const lc = perim(T("LAWN_COMMONS")); for (const E of lc.E) if (E.l > 26) for (let s = 0.6; s < E.l; s += 1.7) shrub(...on(E, s, 0.7), 0.1, 0.65 + 0.3 * rnd());
    for (let k = 0; k < 9; k++) { const q = sub(T("LAWN_COMMONS"), 0.2 + 0.6 * rnd(), 1, 0.1 + 0.8 * rnd(), 1)[0]; person(...q, 0.18); }
  }
  if (want.has(2)) {
    const [ox, oz] = ring([COURT_N])[0], disc = (r) => [...Array(40).keys()].map((k) => [ox + r * Math.cos(k / 40 * Math.PI * 2), oz + r * Math.sin(k / 40 * Math.PI * 2)]);
    pad("pavers", disc(COURT_N_R), G0); pad("road", disc(COURT_N_R - 3.4), G0 + 0.07); pad("pavers", disc(COURT_N_R - 8.6), G0 + 0.14);
    planter(disc(2.4).filter((_, i) => i % 4 === 0), G0 + 0.14, 0.7, 1.1); tree(ox, oz, 0.6, 0.9);
    // the bark parks north of B1, the paseo's double row of small trees east of the round court
    pad("lawn", pxr([[1700, 372], [1960, 300], [1962, 336], [1706, 408]]), G0 + 0.04);
    for (let k = 0; k < 5; k++) { tree(...px(1955 + k * 27, 748 - k * 9), 0.05, 0.55); tree(...px(1970 + k * 27, 803 - k * 9), 0.05, 0.55); }
  }
  const canopy = (x, z, ex, ez, l, w) => { boxAt("bronze", x, z, ex, ez, l, w, 3.5, 3.85); face("soffit", ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [x + ex * a * l / 2 - ez * b * w / 2, 3.5, z + ez * a * l / 2 + ex * b * w / 2]), [0, -1, 0]); };
  if (want.has(2)) for (const [x, z] of [[1893, 690], [1880, 885]]) canopy(...px(x, z), 0.95, -0.32, 5, 2.6);   // (over the lobby doors the plan marks)
  if (want.has(3)) {
    for (const [x, z] of [[1700, 1395], [1862, 1370], [2095, 1488]]) canopy(...px(x, z), 0.35, 0.94, 5, 2.6);
    // the Central Arrival Court with its two green islands, the Piazza's tables, the Canal Steps
    pad("pavers", pxr([[1880, 1212], [2000, 1168], [2100, 1395], [2058, 1470], [1935, 1540], [1905, 1440]]), G0);
    for (const [x, z] of [[1925, 1287], [1972, 1445]]) { planter(pxr([[x - 32, z - 28], [x + 22, z - 45], [x + 40, z + 22], [x - 14, z + 40]]), 0.05, 0.7); tree(...px(x - 10, z - 14), 0.4, 0.9); tree(...px(x + 14, z + 12), 0.4, 0.75); }
    car(...px(1890, 1232), [0.75, 0.66], "#cfd2d4"); car(...px(2035, 1330), [0.36, 0.93], "#2c3138");
    pad("walk", pxr([[2028, 1165], [2205, 1112], [2226, 1240], [2062, 1290]]), G0);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const q = px(2060 + i * 33 + j * 8, 1178 + j * 34 - i * 9); table(...q, G0); if ((i + j) % 2) umbrella(...q, G0, 1.5, "#efe9dc", "#c98e5e"); if (rnd() < 0.7) person(q[0] + 1.2, q[1] + 0.8); }
    for (let k = 0; k < 5; k++) { const a = 2245 + k * 30, w = 34; prism(k % 2 ? "timber" : "stone", pxr([[a, 1080 - k * 6], [a + w - 4.2, 1074 - k * 6], [a + w + 28, 1236 - k * 4], [a + 32, 1242 - k * 4]]), 0.05, 1.45 - k * 0.27, () => [0, 0], undefined, k % 2 ? "timber" : "stone"); }
    for (let k = 0; k < 8; k++) person(...px(2262 + k * 17, 1105 + (k * 47) % 110), [1.45, 1.45, 1.18, 1.18, 0.91, 0.91, 0.64, 0.37][k]);
    // the playground: a soft ochre ground, mounds and a climbing frame
    pad("sand", pxr([[2405, 1330], [2470, 1300], [2520, 1440], [2445, 1465]]), G0);
    for (const [x, z] of [[2440, 1350], [2475, 1400]]) lump(ICO1, "hedge", ...[px(x, z)].flatMap(([a, b]) => [a, 0.1, b]), 2.2, 0.9, [0.16, 0.24, 0.05], 0.05);
    { const [a, b] = px(2458, 1435); for (const [u, v] of [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]]) strut("corten", [a + u, b + v], 0.1, [a + u * 0.4, b + v * 0.4], 3, 0.14); boxAt("corten", a, b, 1, 0, 1.6, 1.6, 1.7, 1.85); }
    // Pointe Park: an oval lawn 1.5 m up behind a weathering-steel edge, the splash pool, timber terraces down to a ledge
    // of boulders, and the beach with its red and white umbrellas
    const LH = 1.5, lawn = pxr([[2170, 1838], [2285, 1765], [2350, 1668], [2470, 1622], [2540, 1630], [2545, 1688], [2430, 1762], [2372, 1850], [2318, 1940], [2225, 1950]]);
    prism("corten", lawn, 0.05, LH + 0.12, () => [0, 0], undefined, null); cap("lawn", lawn, LH, true);
    for (let i = 0; i < 26; i++) { const q = perim(grow(lawn, -0.7)).at(i * 4.1); if (i % 7 && !(i > 10 && i < 18)) shrub(q.x, q.z, LH, 0.55 + 0.3 * rnd()); }
    { const [a, b] = px(2425, 1712), e = [...Array(20).keys()].map((k) => { const t = k / 20 * Math.PI * 2, u = 5.4 * Math.cos(t), v = 2.3 * Math.sin(t); return [a + u * 0.86 + v * 0.5, b - u * 0.5 + v * 0.86]; }); cap("slab", grow(e, 0.4), LH + 0.09, true); cap("water", e, LH + 0.18, true); }
    const A = pxr([[2545, 1688], [2430, 1762], [2372, 1850], [2318, 1940]]), Bq = pxr([[2622, 1735], [2560, 1862], [2482, 1972], [2425, 2032]]), mix = (i, t) => [A[i][0] + (Bq[i][0] - A[i][0]) * t, A[i][1] + (Bq[i][1] - A[i][1]) * t];
    for (let k = 0; k < 6; k++) { const a = k / 6, b = (k + 1) / 6; prism("timber", outward([0, 1, 2, 3].map((i) => mix(i, a)).concat([3, 2, 1, 0].map((i) => mix(i, b)))), 0.05, LH - 0.1 - k * 0.2, () => [0, 0], undefined, k % 2 ? "timber" : "timberLight"); }
    for (let k = 0; k < 16; k++) { const i = k % 3, f = rnd(), t = 0.1 + 0.8 * rnd(), p = mix(i, t), q = mix(i + 1, t), y = LH - 0.1 - Math.floor(t * 6) * 0.2; if (k < 11) person(p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, y); else lounger(p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, y, [0.8, 0.6]); }
    const beach = T("BEACH"), inB = grow(outward(site), -2.4); cap("sand", beach, 0.17, true);
    for (let i = 0; i < 3; i++) for (let k = 0; k < 13; k++) { const f = (k + rnd() * 0.5) / 13, p = Bq[i], q = Bq[i + 1], g3 = 0.42 + 0.12 * rnd(); lump(ICO0, "paint", p[0] + (q[0] - p[0]) * f + rnd() * 1.4, 0.2, p[1] + (q[1] - p[1]) * f + rnd() * 1.4, 0.9 + 0.5 * rnd(), 0.65 + 0.3 * rnd(), [g3, g3 * 0.93, g3 * 0.82], 0.25); }
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
      const [x, z] = px(2440 + i * 42 + (j % 2) * 20, 1700 + j * 47), dB = Bq.reduce((m, p, n) => n ? Math.min(m, edgeDist(x, z, [Bq[n - 1], p])) : m, 99);
      if (!inRing(x, z, beach) || !inRing(x, z, inB) || dB < 3.6 || edgeDist(x, z, site) < 4) continue;
      umbrella(x, z, 0.17, 1.9, "#f4f1ea", "#c8322b", 2.6); for (const d of [-0.9, 0.9]) lounger(x + d, z + 0.6, 0.17, [0.3, 0.95], "#c59a68"); if (rnd() < 0.6) person(x + 2, z + 1.2, 0.17);
    }
  }
  for (const [k, w] of [["PICKLE_1", 2], ["PICKLE_2", 3]]) if (want.has(w)) {
    const r = grow(T(k), -0.2), P3 = (i, y = 0.17) => [r[i][0], y, r[i][1]], e = Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]) > Math.hypot(r[2][0] - r[1][0], r[2][1] - r[1][1]);
    quad("court", P3(0), P3(1), P3(2), P3(3), [0, 1, 0], ...(e ? [[0, 0], [2, 0], [2, 1], [0, 1]] : [[0, 0], [0, 1], [2, 1], [2, 0]]));
    walls("picketDark", grow(r, 0.3), 0.05, 2.6, (s, y) => [s, (y - 0.05) / 2.55]);
  }
  // the seawall and the riverwalk: sheet piles down to the water with greenery hanging over them, a planted strip and a
  // bronze picket railing at the edge, the winding walk, beds and benches along it
  for (const i of water) {
    const E = SR.E[i], ph = i === canalE ? 3 : i === riverE ? 2 : 3; if (!want.has(3) && !want.has(4) && !want.has(ph)) continue;
    panel("pile", E.p, on(E, E.l, 0), -2.9, 0.3, 1, 0, (s, y) => [s / 3, y / 3], () => 1);
    if (E.l < 3) continue;
    face("corten", ...[inn(i, 0, 0), inn(i, E.l, 0), inn(i, E.l, 0.4), inn(i, 0, 0.4)].map((p) => [p[0], 0.3, p[1]]), [0, 1, 0]);
    panel("corten", inn(i, 0, 0.4), inn(i, E.l, 0.4), 0.05, 0.3, -1, 0, () => [0, 0], () => 1);
    { const r = [inn(i, 0.4, 0.5), inn(i, E.l - 0.4, 0.5), inn(i, E.l - 0.4, 1.35), inn(i, 0.4, 1.35)]; prism("green", r, 0.05, 0.55, () => [0, 0], undefined, "green"); }
    for (let s = 1.5; s < E.l - 1; s += 1.7 + 1.6 * rnd()) shrub(...inn(i, s, 0.95), 0.4, 0.45 + 0.35 * rnd());
    for (let s = 0.8; s < E.l - 0.4; s += 1 + 1.3 * rnd()) { const h = rnd(); lump(ICO0, "hedge", ...[inn(i, s, 0.15)].flatMap(([x, z]) => [x, 0.1 - 0.5 * h, z]), 0.8, 0.55 + 0.55 * h, leaf()); }
    const a = inn(i, 0.3, 1.5), b = inn(i, E.l - 0.3, 1.5); quad("picket", [a[0], 0.05, a[1]], [b[0], 0.05, b[1]], [b[0], 1.2, b[1]], [a[0], 1.2, a[1]], [E.n[0], 0, E.n[1]], [0, 0], [E.l, 0], [E.l, 1], [0, 1]);
  }
  for (const [i, s0, s1] of [[canalE, 4, SR.E[canalE].l * 0.83], [riverE, SR.E[riverE].l * 0.13, SR.E[riverE].l - 9]]) {
    if (!want.has(3)) continue;
    const c = (s) => 5.4 + 1.5 * Math.sin(s / 13), n = Math.round((s1 - s0) / 4);
    for (let k = 0; k < n; k++) { const a = s0 + (s1 - s0) * k / n, b = s0 + (s1 - s0) * (k + 1) / n, r = [inn(i, a, c(a) - 1.7), inn(i, b, c(b) - 1.7), inn(i, b, c(b) + 1.7), inn(i, a, c(a) + 1.7)]; face("walk", ...r.map((p) => [p[0], 0.24, p[1]]), [0, 1, 0], r.map((p) => [p[0] / 4, p[1] / 4])); }
    for (let s = s0; s < s1; s += 1.5) for (const d of [c(s) - 2.7, c(s) + 2.9]) { const [x, z] = inn(i, s + rnd(), d); if (d > 2.2 && rnd() < 0.72 && !["PICKLE_1", "PICKLE_2"].some((k) => inRing(x, z, grow(T(k), 1)))) shrub(x, z, 0.05, 0.5 + 0.45 * rnd()); }
    for (let s = s0 + 5; s < s1; s += 13) { const [x, z] = inn(i, s, c(s) + 1.3), e = SR.E[i].e; boxAt("timber", x, z, ...e, 2.2, 0.5, 0.42, 0.52); for (const d of [-0.8, 0.8]) boxAt("dark", x + e[0] * d, z + e[1] * d, ...e, 0.1, 0.44, 0.24, 0.42); }
    for (let k = 0; k < 15; k++) { const s = s0 + (s1 - s0) * rnd(); person(...inn(i, s, c(s) - 1 + 1.8 * rnd()), 0.24); }
  }
  if (want.has(4)) {
    // the planter wall by the Halsted St bridge, its words as the City's rendering shows them (slide 9)
    const l = 15, w = wall(inn(riverE, SR.E[riverE].l - 3, 2.6), inn(riverE, SR.E[riverE].l - 3 - l, 2.6)), E = { p: on(w, l, 0), l, e: w.e.map((v) => -v), n: SR.E[riverE].n };
    const sign = canvas((c, W, H) => { c.fillStyle = "#a88a6c"; c.fillRect(0, 0, W, H); c.fillStyle = "#f6f2ea"; c.font = "bold 62px Helvetica, Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("HALSTED POINTE", W * 0.5, H * 0.5, W * 0.6); }, 1024, 128);
    MATS.sign = std({ map: sign, roughness: 0.8 });
    const a = inn(riverE, SR.E[riverE].l - 3 - l, 2.6), b = inn(riverE, SR.E[riverE].l - 3, 2.6), a2 = inn(riverE, SR.E[riverE].l - 3 - l, 4.6), b2 = inn(riverE, SR.E[riverE].l - 3, 4.6), n = [E.n[0], 0, E.n[1]], y = 1.95;
    const [L1, R1] = [b, a];                                                  // seen from the river, west is on the left
    quad("sign", [L1[0], 0.05, L1[1]], [R1[0], 0.05, R1[1]], [R1[0], y, R1[1]], [L1[0], y, L1[1]], n, [0, 0], [1, 0], [1, 1], [0, 1]);
    face("corten", [a[0], 0.05, a[1]], [a2[0], 0.05, a2[1]], [a2[0], y, a2[1]], [a[0], y, a[1]], [a[0] - b[0], 0, a[1] - b[1]]); face("corten", [b[0], 0.05, b[1]], [b2[0], 0.05, b2[1]], [b2[0], y, b2[1]], [b[0], y, b[1]], [b[0] - a[0], 0, b[1] - a[1]]);
    face("corten", [a2[0], 0.05, a2[1]], [b2[0], 0.05, b2[1]], [b2[0], y, b2[1]], [a2[0], y, a2[1]], [-n[0], 0, -n[2]]); face("green", ...[a, b, b2, a2].map((p) => [p[0], y, p[1]]), [0, 1, 0]);
    for (let s = 0.5; s < l; s += 0.95) shrub(...inn(riverE, SR.E[riverE].l - 3 - s, 3 + 1.2 * rnd()), y - 0.1, 0.55 + 0.35 * rnd());
  }
  {
    // trees where the landscape plan draws them (plan pixels), none under a building or on a court
    const spots = pxr([[2060, 400], [2095, 445], [2110, 500], [2140, 590], [2080, 650], [2120, 645], [2150, 545], [2170, 620], [2205, 660], [2240, 700], [2262, 750], [2275, 805], [2262, 870], [2275, 935], [2345, 870], [2365, 960], [2300, 1000], [2480, 1232], [2476, 1280], [2520, 1362], [2535, 1425], [2572, 1500], [2600, 1562],
      [1800, 1178], [1925, 1118], [2030, 1108], [2085, 1110], [2135, 1100], [2180, 1088], [1700, 1232], [1640, 1290], [1470, 1262], [1582, 1262], [1470, 1428], [1520, 1450], [1570, 1428], [2100, 1318], [2145, 1302], [2190, 1290], [2240, 1275],
      [2062, 1792], [2112, 1778], [2165, 1757], [2215, 1742], [2265, 1720], [2095, 1825], [2150, 1802], [1210, 1815], [1250, 1825], [1300, 1830], [1355, 1885], [1395, 1895], [1440, 1905], [1500, 1912], [1545, 1925], [1595, 1935], [1965, 1965], [1990, 2000], [2040, 1985], [2110, 2010], [2160, 2025], [2335, 2030], [2365, 2045],
      [1440, 1845], [1560, 1858], [1690, 1868], [1755, 1872], [1825, 1868], [1900, 1872], [1960, 1862], [2520, 1650], [2495, 1640], [2255, 1930], [2230, 1905]]);
    for (let y = 1520; y < 1790; y += 44) spots.push(px(1462, y), px(1642, y));
    for (let v = 4; v < 80; v += 8.5) spots.push(at(41.9, v), at(55.2, v + 3));
    for (let v = 3; v < 78; v += 9) spots.push(at(-2.6, v));
    for (let u = 5; u < 40; u += 7) spots.push(at(u, 79.2), at(u, 93.3));
    const bld = [["A", box(0, 39.5, 0, 77)], ["B", B2_RING], ["B", T("B1")], ["B", pxr(GARAGE_B)], ["B", T("GROUND_B1")], ["B", T("GROUND_B2")], ["C", C2_RING], ["C", T("C1")], ["C", pxr(GARAGE_C)], ["C", T("GROUND_C2")], ["C", T("GROUND_C1")], ["D", T("HOTEL")], ["D", T("HOTEL_RETAIL")]];
    const courts = [T("PICKLE_1"), T("PICKLE_2")], centers = { 1: at(20, 40), 2: B2_RING[1], 3: T("C1")[0], 4: T("HOTEL")[0] };
    for (const [x, z] of spots) {
      if (!inRing(x, z, site) || edgeDist(x, z, site) < 0.9 || bld.some(([, p]) => inRing(x, z, p) || edgeDist(x, z, p) < 2.6) || courts.some((p) => inRing(x, z, p) || edgeDist(x, z, p) < 1.5)) continue;
      const ph = Object.entries(centers).sort((a, b) => Math.hypot(x - a[1][0], z - a[1][1]) - Math.hypot(x - b[1][0], z - b[1][1]))[0][0];
      if (!want.has(+ph)) continue;
      const high = want.has(3) && inRing(x, z, pxr([[2170, 1838], [2285, 1765], [2350, 1668], [2470, 1622], [2540, 1630], [2545, 1688], [2430, 1762], [2372, 1850], [2318, 1940], [2225, 1950]]));
      tree(x, z, high ? 1.4 : 0.05, 1); if (rnd() < 0.6) shrub(x + 1.1, z + 0.7, high ? 1.45 : 0.05, 0.6);
    }
    for (let k = 0; k < 26; k++) { const [x, z] = [px(1880 + 200 * rnd(), 1200 + 300 * rnd()), px(1450 + 150 * rnd(), 1230 + 220 * rnd()), at(-2 + 1.6 * rnd(), 78 * rnd()), px(1700 + 200 * rnd(), 1850 + 40 * rnd())][k % 4]; if (inRing(x, z, site)) person(x, z); }
  }

  // ---- one mesh per material ----
  for (const [k, b] of Object.entries(BK)) {
    if (!b.pos.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(b.col, 3));
    const m = new THREE.Mesh(geo, MATS[k]); m.name = k;
    m.castShadow = !MATS[k].transparent && !["paving", "lawn", "sand", "court", "pavers", "road", "walk"].includes(k); m.receiveShadow = true;
    g.add(m);
  }
  return g;
}
