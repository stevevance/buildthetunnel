// The 1901 Project: the United Center (1901 W Madison St, Near West Side) and the first two buildings of the mixed-use
// development planned on its parking lots, for the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a
// shareable module like obama-center.js and salt-shed.js. The site is about 2.9 km west of the tunnel under Clinton St
// and 3 km south-west of the Chicago/Halsted stop, so the film sees it from above, far off: in the ride at about
// 138-140 s (the river shot), and in the 360 view over Chicago/Halsted; not from the cab.
//
// Drawn (Steven, 2026-11-28: "the only objects that need to be rendered now"):
//   1. the United Center as it stands (HOK Sport, 1994; the east atrium and office building, 2017);
//   2. the Music Hall at the south-west corner (Damen Ave, Monroe St to Adams St), as designed;
//   3. the West Garage, west of the arena (Damen Ave, Madison St to Monroe St), as designed;
//   4. the ground between them: light concrete sidewalks (#e6e3dc) and plazas (#dedad2) only where the plans show paving,
//      a warmer paving on the winding walk and the courts, and the parks of the September 2026 landscape roof plan: the
//      West Park, the garage's park, the garden rooms north of the Music Hall, the event lawn, its paved circle and the
//      grove east of it, and the leaf-shaped beds between the garage and the arena;
//   5. street trees in grates every 9 m along all four streets, trees in the parks, and the Music Hall's terrace planters.
//      Three crown looks (round, upright, multi-stem), as instances, each turned, sized and tinted from a seed;
//      trees: false leaves them out.
// Updated 2026-12-23 (Steven approved the 12 details in refs/DETAILS-2026-12-23.md): the arena's round roof with its real
// lettering and the airline's globe, the Music Hall's scalloped upper walls and fan stair, the garage moved to the City's
// September 2026 plan, planted roofs, the parks, entrances with depth, rooftop units, the garage's facade.
// Not drawn: the rest of Phase 1 (the South Garage and its 233-room hotel, "Southeast Building (NIC)" on the September
// 2026 site plan), every later phase, and any person, car or parking lot.
//
// The baked version (parts/project-1901-baked.glb, 2026-12-13, by refs/bake.py) is of the model BEFORE this update.
//
// The project: United Center Joint Venture (the Reinsdorf and Wirtz families); master plan and Phase 1 architect RIOS,
// landscape Field Operations; attorney DLA Piper. $7 billion over 55 acres of the arena's own lots. Stadium
// Residential-Business Planned Development No. 522, as amended: introduced September 18, 2024 (O2024-0012317,
// application 22535); approved by the Chicago Plan Commission January 16, 2025; passed by the City Council February 19,
// 2025 (Journal pages 24683-24748). It allows 9,463 homes, 1,309 hotel rooms, 660 ft at the tallest, FAR 5.0; the
// Plan Commission deck adds 660,000 sq ft of office, 670,000 sq ft of retail and 25+ acres of open space.
//   Phases (the deck's "estimated phases", subject to the market), with the bulk table's limits per subarea:
//     A  2028  the arena's own block and the lots south and west of it: the West Garage, the Music Hall (6,000
//              seats), the South Garage and hotel (233 rooms), parks. 200 ft, no homes.
//     B  2031  north of Madison St, Damen Ave to Wood St: 400 ft, 798 homes, 228 hotel rooms.
//     C  2031  north of Warren Blvd: 310 ft, 2,457 homes.
//     D  2034  east of Wood St, Monroe St to Adams St: 485 ft, 1,551 homes, 248 hotel rooms.
//     E  2037  east of Wood St along Madison St to Ashland Ave: 660 ft, 2,310 homes, 600 hotel rooms.
//     F  2040  west of Damen Ave: 220 ft, 2,347 homes.
//   Phase 1 broke ground June 3, 2026 (WTTW); caisson permit March 25, 2026, the West Garage's foundation and tower
//   crane permits by May 2026 (Chicago YIMBY); the Music Hall is to open in 2028 (Sun-Times, September 18, 2026).
//
// Where the numbers come from:
//   - Primary source: the City's file for PD 522 (gisapps.chicago.gov/gisimages/zoning_pds/PD522.pdf, 172 pages, as of
//     October 5, 2026), which holds the February 19, 2025 ordinance and two minor changes to Subarea A since:
//       May 28, 2026 (exhibits revised April 21, 2026): the West Garage lost its Level 3 park and footbridge and gained
//       parking, its design and materials revised; the Music Hall moved about 50 ft east, lost its footbridge, its design
//       and materials revised. September 24, 2026 (exhibits of September 1): landscape changes, a new PD site plan
//       (PD1.00) and landscape roof plan. The model follows these latest sheets, not the January 2025 deck's designs.
//   - The Music Hall: RIOS's four elevations (rev. 04.21.2026): level 01 park 19'-0", balcony level 36'-0", lobby
//     roof 52'-5", top of roof 78'-6"; a brick-clad precast base with aluminum storefronts, Harvard brick infill and a
//     perforated metal screen; metal panel and embossed metal panel cladding above, all dark bronze-brown; a planted
//     terrace ("elevated park & plaza") on the base's roof along the north and west, reached by the "landscape feature
//     stair" at the north-west. The volumes' set-backs are scaled off the elevations (2.65 px/ft at 140 dpi): the
//     39 ft tier 19 to 122 m from the west end and 31 to 114 m from the north end; the hall 31.5 to 105.5 m and 37 to
//     108 m; the east block (66 ft) 105.5 to 122.5 m.
//     Refined 2026-12-03 to the four elevations (the east one, page 32, added) and BrickVisual's two exterior
//     renderings for RIOS (September 2026, published by the Sun-Times; model-library/project-1901/private/), the latest
//     sources. Measured off the elevations (0.115-0.118 m a pixel): the east lobby's glass 7.5 to 14.4 m up (the
//     model runs it from the terrace, 5.8 m) and 43.5 m wide, centred on the main doors' recess; the hall's top
//     74 ft at its north and south walls, 78'-6" over the middle half (a hipped top, east elevation); the loading
//     dock's two coiling doors, the first and third bays from Damen Ave on Adams St; the east block's cantilever to
//     about 3.5 m from the base's east wall (south elevation). From the renderings (not dimensioned): the main front
//     faces east onto the plaza south of the arena; the glass sits back under a lit soffit; the black marquee band
//     ("CHICAGO LOVES MUSIC") over the red main doors; "MUSIC HALL" in white letters above the glass's south end;
//     the front's top arches about 1 m and its wings sweep down to about 15.5 m at the ends (the April elevations
//     show plain steps there: the renderings, later, are followed); a perforated black guard round the terrace; the
//     cladding a patchwork of bronze panels, perforated and embossed.
//     Reshaped 2026-12-23: the scalloped outline (99 x 82 m) traced from the September 2026 landscape roof plan. The April
//     elevations agree with it: a tier 84 m north to south, 18-19 m in from the base's west wall. The heights are the
//     elevations'. The plan dimensions only the outline; how the hall (72 m) and the lobby block step in from it follows
//     the elevations' silhouettes, their curves assumed to follow the tier's. The plan stands about 5 m west of the
//     base's outline on OpenStreetMap, which the base keeps: the upper parts and the stair are moved with it.
//   - The West Garage: the September 2026 landscape roof plan, fitted to OpenStreetMap's arena and office building (rms
//     0.8 m): 90.6 x 104.2 m, turned 1.5 degrees, 13.6 m from the arena at the nearest (Steven, 2026-12-23: the City's
//     plan, not OpenStreetMap's construction outline, whose east wall is 2-3 m further east); RIOS's
//     sections and renderings (rev. 04.21.2026): level P2 18'-10", roof 29', building height low 42', high 47' (the
//     dark green stair and lift core on the south side); retail storefronts under a deep dark-brick band, an open
//     parking level behind slim posts, a dark fascia; "PARKING" signs on Madison St and facing the arena.
//   - The Music Hall's base: OpenStreetMap's outline (relation 21789622, way 1571540734), but for the fan stair's notch.
//   - The United Center: the footprint, the atrium and the office building are OpenStreetMap's (ways 205221993,
//     750458683, 750458682). Heights from Cook County's 2022 LiDAR (ISGS IL_Cook_DSM_2022 / DTM_2022, a 10 m grid;
//     ground 181.0 m NAVD88): the roof's crown 42.5 m, arching north-south; eaves 31.6 m; the four
//     corner blocks 23.9 m; the atrium 21.6 m; the office building 25.9 m, its equipment enclosure 31.5 m. The roof's
//     plan is off Cook County's 2025 orthophoto (refs/cook2025-arena.jpg): 160 x 122 m, the middle strip 57.8 m wide, the
//     east-west band 22 m, the words 71 m long, the globe's square 23.5 m; so are the planted roofs, the roof units, the
//     enclosure's outline and the south plaza's planters. The fronts are from Wikimedia Commons photographs (2006, 2015);
//     the atrium's and the office building's dark metal and blue glass, and the arena's plain corners, from Mapillary
//     (July 20, 2023, looked at only).
//   - The ground: the September 2026 landscape roof plan, traced (pl() below), for the parks, beds, courts and walks; the
//     film's own curbs (assets/city-wide.js, from OpenStreetMap) for the sidewalks' outer edges.
//   Assumed: the hall's and the lobby block's curves in plan, and the front's peak (shape from the renderings); which of
//   the Music Hall's roofs are planted; the roof membranes' color; the equipment screens' places and sizes; the stair's 16
//   steps, its pale concrete and its planters; the letters' and the marquee's sizes; the panels' sizes and tones; the
//   guard's height; the garage's bays (about 9 m), its shopfronts' set-back (0.9 m) and the depth of its open level (3 m);
//   the arena's window bays (20 m apart), its canopies' projection (1.5 to 3.9 m), its doors' number, the piers between
//   them, the light grime; the cooling units' height (2.8 m); the planting on the brown roofs; the roof units' heights.
//   On the ground: the plan has no legend, so what is lawn, bed or paving is read off its drawing; every tree's kind,
//   size and exact place; the paving's joints and tints; the benches; the boulders' shapes; the street trees' spacing.
//   Reference images: model-library/project-1901/project-1901.md
//   Size: 25,762 triangles (the trees' 412 instances counted each), 36 materials (one mesh per material, all signs on one
//   canvas, the trees six instanced meshes on two; canvas textures of 1024 px at most). Before this update: 19,303 and 39.
//
//   import * as THREE from "three";
//   import { buildProject1901, project1901Site } from "./project-1901.js";
//   scene.add(buildProject1901({ THREE }));
//   For the Development Map: buildProject1901({ THREE, origin: PROJECT_1901_CENTRE, trees }), PROJECT_1901_BBOX
//   (curb to curb) and project1901BuildingFootprints(origin) for `replaces`.
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront). Pass { origin: PROJECT_1901_CENTRE } to have the arena's middle at (0, 0, 0). It needs a browser (or
// another DOM with <canvas>): every facade, roof and sign is painted on a canvas in code. No Math.random.

export const PROJECT_1901_CENTRE = [-87.674174, 41.880678];          // the middle of the United Center's roof
const FILM_ORIGIN = [-87.620063, 41.863968];
export const PROJECT_1901_PHASES = { A: 2028, B: 2031, C: 2031, D: 2034, E: 2037, F: 2040 };   // the deck's estimate

const localiser = (origin) => {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
};
// Everything below is measured in the film's own metres (from FILM_ORIGIN); for another origin the whole model moves
// by the difference between the two origins' positions for the arena's middle.
const shift = (origin) => {
  const a = localiser(FILM_ORIGIN)(...PROJECT_1901_CENTRE), b = localiser(origin)(...PROJECT_1901_CENTRE);
  return [b[0] - a[0], b[1] - a[1]];
};

// What the model replaces, as [x0, x1, z0, z1] in the film's metres: the arena with its atrium and office building
// (the film's city files have the arena as one 28.8 m box and the other two as 6 m boxes), and the block west and
// south-west of it, Damen Ave's property line to the Music Hall's east wall (OpenStreetMap's two construction outlines
// and the two site offices, all 6 m boxes in the city files).
const SITE = [[-4576, -4343, -1926, -1787], [-4677, -4495, -1920, -1655]];
export function project1901Site(origin = FILM_ORIGIN) {            // the same as closed rings of local metres [x, z, ...]
  const [ox, oz] = shift(origin);
  return SITE.map(([x0, x1, z0, z1]) => [x0 + ox, z0 + oz, x1 + ox, z0 + oz, x1 + ox, z1 + oz, x0 + ox, z1 + oz, x0 + ox, z0 + oz]);
}

// OpenStreetMap's outlines (lon, lat), November 2026
const UC_OUTLINE = [[-87.67477, 41.881206], [-87.674976, 41.881201], [-87.674976, 41.881158], [-87.67507, 41.881155], [-87.675066, 41.881085],
  [-87.675125, 41.881084], [-87.675121, 41.880907], [-87.675105, 41.880906], [-87.675125, 41.880863], [-87.675139, 41.880826], [-87.675149, 41.880782],
  [-87.67518, 41.88078], [-87.67518, 41.880742], [-87.675179, 41.880667], [-87.675179, 41.880591], [-87.675178, 41.880549], [-87.675143, 41.880552],
  [-87.675132, 41.880507], [-87.67511, 41.88046], [-87.67509, 41.880426], [-87.675104, 41.880422], [-87.675103, 41.880245], [-87.675049, 41.880246],
  [-87.675045, 41.880174], [-87.674946, 41.880176], [-87.674944, 41.880135], [-87.674742, 41.880138], [-87.67474, 41.880117], [-87.674512, 41.880118],
  [-87.674489, 41.880119], [-87.674168, 41.880122], [-87.673856, 41.880127], [-87.673827, 41.880128], [-87.673601, 41.880133], [-87.673601, 41.880155],
  [-87.673393, 41.880157], [-87.673393, 41.880199], [-87.673293, 41.880199], [-87.673293, 41.880275], [-87.673254, 41.880275], [-87.673242, 41.880275],
  [-87.673244, 41.88037], [-87.673246, 41.880443], [-87.673247, 41.880454], [-87.673262, 41.880461], [-87.673231, 41.880526], [-87.673218, 41.880584],
  [-87.673187, 41.880585], [-87.673191, 41.880699], [-87.673196, 41.880814], [-87.673232, 41.880814], [-87.673247, 41.880879], [-87.673276, 41.880931],
  [-87.673255, 41.880937], [-87.67326, 41.881035], [-87.673263, 41.881114], [-87.673322, 41.881115], [-87.673322, 41.88118], [-87.673422, 41.881181],
  [-87.673421, 41.881226], [-87.673627, 41.881223], [-87.673626, 41.881241], [-87.673884, 41.881241], [-87.674213, 41.881239], [-87.674519, 41.88123],
  [-87.674769, 41.881226]];
const UC_ATRIUM = [[-87.672895, 41.880445], [-87.673246, 41.880443], [-87.673247, 41.880454], [-87.673262, 41.880461], [-87.673231, 41.880526],
  [-87.673218, 41.880584], [-87.673187, 41.880585], [-87.673191, 41.880699], [-87.673196, 41.880814], [-87.673232, 41.880814], [-87.673247, 41.880879],
  [-87.673276, 41.880931], [-87.673255, 41.880937], [-87.67326, 41.881035], [-87.672939, 41.881082], [-87.672974, 41.880747]];
const UC_OFFICE = [[-87.672615, 41.880636], [-87.672583, 41.880635], [-87.672516, 41.88037], [-87.672875, 41.880364], [-87.672895, 41.880445],
  [-87.672974, 41.880747], [-87.672939, 41.881082], [-87.672926, 41.881177], [-87.672576, 41.88123], [-87.672608, 41.880707]];

/*
 * The September 2026 landscape roof plan's own frame (it stands 1.5 degrees off the compass): pl(u, v) turns a point of
 * the registered plan, in its 0.33 m pixels, into film metres [x, z]. (52, 49) is the garage's north-west corner; the
 * fit is to OpenStreetMap's arena and office building (rms 0.8 m). See project-1901.md, 2026-12-23.
 */
const pl = (u, v) => { const a = (u - 52) / 3.03, b = (v - 49) / 3.02; return [-4674.3 + 0.99952 * a + 0.0278 * b, -1909.7 - 0.0309 * a + 0.99961 * b]; };
// The Music Hall on that plan stands 5 m west of its outline on OpenStreetMap, which the base keeps: its upper parts are moved with it
const mh = (u, v) => pl(u + 16, v - 3);
const STAIR = { u: 220, v: 564, r0: 64, r1: 97, a0: -90, a1: -27 };  // the fan stair (plan pixels and degrees): its centre, top and foot
const stairAt = (r, deg) => pl(STAIR.u + r * Math.cos(deg * Math.PI / 180), STAIR.v + r * Math.sin(deg * Math.PI / 180));
// the West Garage's corners on the plan (90.6 x 104.2 m), grown by m metres; wg(a, b) is a point a metres east and b south of the first
const wg = (a, b) => [-4674.3 + 0.99952 * a + 0.0278 * b, -1909.7 - 0.0309 * a + 0.99961 * b], WGA = 90.6, WGB = 104.2;
const wgRect = (a0, a1, b0, b1) => [wg(a0, b0), wg(a1, b0), wg(a1, b1), wg(a0, b1)];
// The Music Hall's base (OpenStreetMap's outline, film metres, clockwise from the north-west corner, each point with
// the finish of the wall that starts there; see the Music Hall below) and the West Garage's rectangle [x0, x1, z0, z1]
const MH_BASE = [[-4632.6, -1774.7, "f"], [...stairAt(101, STAIR.a0), "b"], ...Array.from({ length: 8 }, (_, i) => [...stairAt(STAIR.r0, STAIR.a0 + (STAIR.a1 - STAIR.a0) * i / 7), "b"]),
  [...stairAt(STAIR.r1, STAIR.a1), "f"], [-4572.5, -1756.7, "r"], [-4538.5, -1757.4, "f"], [-4499.5, -1758.3, "f"], [-4498.7, -1722.9, "b"],
  [-4507.8, -1722.7, "e"], [-4507.2, -1697.0, "b"], [-4498.4, -1697.3, "f"], [-4497.6, -1659.3, "f"], [-4527.9, -1658.6, "r"], [-4576.4, -1657.6, "f"],
  [-4603.4, -1657.0, "d"], [-4613.4, -1656.8, "f"], [-4622.9, -1656.6, "d"], [-4629.9, -1656.4, "f"], [-4630.6, -1678.1, "b"], [-4631.6, -1726.4, "f"]];

// [west, south, east, north], curb to curb: Damen Ave's and Wood St's curbs, Madison St's and Adams St's (film metres
// -4684 to -4286 and -1930 to -1645)
export const PROJECT_1901_BBOX = (() => {
  const KX = 111320 * Math.cos(FILM_ORIGIN[1] * Math.PI / 180), r = (v) => Math.round(v * 1e6) / 1e6;
  return [r(FILM_ORIGIN[0] - 4687 / KX), r(FILM_ORIGIN[1] + 1642 / 111070), r(FILM_ORIGIN[0] - 4283 / KX), r(FILM_ORIGIN[1] + 1933 / 111070)];
})();

// Every building the model draws (the United Center, its atrium and office building, the Music Hall's base, the West
// Garage), for the Development Map's `replaces`: flat closed rings [x, z, x, z, ...] of local metres round origin, the
// same form as lakeShore400BuildingFootprints(). x east, z south. (The Music Hall's upper volumes stand inside its base.)
export function project1901BuildingFootprints(origin = FILM_ORIGIN) {
  const [ox, oz] = shift(origin), F = localiser(FILM_ORIGIN);
  const rings = [...[UC_OUTLINE, UC_ATRIUM, UC_OFFICE].map((r) => r.map(([lon, lat]) => F(lon, lat))), MH_BASE.map(([x, z]) => [x, z]),
    wgRect(0, WGA, 0, WGB)];
  return rings.map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}

// Heights, metres above the street
const UC = { corner: 23.9, crown: 42.5, parapet: 0.8, eaves: 31.6, atrium: 21.6, office: 25.9, penthouse: 31.5 };
const MH = { base: 5.8, tier: 11.9, east: 20.1, hall: 23.9 };       // 19 ft, 39 ft, 66 ft, 78 ft 6 in
const WG = { shop: 4.4, band: 6.3, deck: 8.85, top: 9.75, coreLow: 12.8, coreHigh: 14.3 };   // P2 slab ~18'-10", roof 29', parapet 32', cores 42' and 47'

export function buildProject1901({ THREE, origin = FILM_ORIGIN, trees = true }) {
  const group = new THREE.Group();
  group.name = "project-1901";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  const F = localiser(FILM_ORIGIN), ll = (pts) => pts.map(([lon, lat]) => F(lon, lat));
  const SUN = new THREE.Vector3(0.42, 0.78, 0.46).normalize();     // from the south-east, high (the film's)
  const lit = (nx, nz) => 0.74 + 0.34 * Math.max(0, nx * SUN.x + nz * SUN.z);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const WHITE = [1, 1, 1];
  // the trees, planted as [x, y, z, scale] per crown kind and drawn at the end as instances
  const TREES = { round: [], upright: [], multi: [] }, plant = (kind, x, y, z, s) => TREES[kind].push([x, y, z, s]);
  const courses = (c, w, h, every, tone) => { c.fillStyle = tone; for (let y = 0; y < h; y += every) c.fillRect(0, y, w, every * 0.12); };

  // the United Center's wall, one 20 m bay from the street to 34 m up: with its window group, or plain (the corners)
  const ucWall = (c, win) => {
    c.fillStyle = "#ada597"; c.fillRect(0, 0, 20, 34);
    c.fillStyle = "rgba(90,84,74,0.32)";
    for (let y = 9.5; y < 34; y += 1.6) c.fillRect(0, y, 20, 0.07);
    for (let x = 0; x < 20; x += 5) c.fillRect(x, 9.5, 0.06, 24.5);
    c.fillStyle = "#5d5f61"; c.fillRect(0, 0, 20, 7.6);             // the dark stone base, its joints, light grime at the foot (assumed)
    c.fillStyle = "rgba(25,25,28,0.35)"; for (let y = 1.2; y < 7.6; y += 1.2) c.fillRect(0, y, 20, 0.05); for (let x = 0; x < 20; x += 2) c.fillRect(x, 0, 0.05, 7.6);
    c.fillStyle = "rgba(30,28,25,0.22)"; c.fillRect(0, 0, 20, 0.5); c.fillStyle = "rgba(60,52,42,0.055)"; for (let k = 0; k < 14; k++) c.fillRect(20 * hash(k * 3.3), 24 + 6 * hash(k), 0.25 + 0.5 * hash(k * 7), 4 + 4 * hash(k * 5));
    if (win) for (const [x0, x1] of [[1.2, 8.4], [11.6, 18.8]]) {   // two banks of doors, a window band over them
      c.fillStyle = "#26323c"; c.fillRect(x0, 0.05, x1 - x0, 4.1); c.fillStyle = "#33434f"; c.fillRect(x0 + 0.6, 5.2, x1 - x0 - 1.2, 1.3);
      c.fillStyle = "#cfd4d8"; for (let x = x0; x <= x1 + 0.01; x += 0.9) c.fillRect(x - 0.06, 0, 0.12, 4.15); c.fillRect(x0, 2.55, x1 - x0, 0.14); c.fillRect(x0, 4.05, x1 - x0, 0.14);
    }
    if (!win) { c.fillStyle = "#8b857a"; c.fillRect(0, 7.6, 20, 0.35); return; }   // (the corners have no canopy: Mapillary, 2023)
    c.fillStyle = "#d8dadb"; c.fillRect(0, 7.6, 20, 1.9);           // the canopy band
    c.fillStyle = "#9fa3a6"; c.fillRect(0, 7.6, 20, 0.25);
    if (!win) return;
    for (const x of [5.1, 8.7, 12.3]) {                             // three dark strips, a small square window over each
      c.fillStyle = "#3b3e44"; c.fillRect(x, 10.6, 2.6, 14.4);
      c.fillStyle = "rgba(150,156,162,0.35)";
      for (let y = 11.1; y < 25; y += 0.55) c.fillRect(x, y, 2.6, 0.06);
      for (let k = 0.52; k < 2.6; k += 0.52) c.fillRect(x + k, 10.6, 0.05, 14.4);
      c.fillStyle = "#6f8496"; c.fillRect(x + 0.3, 25.9, 2.0, 2.0);
      c.strokeStyle = "#e8eaec"; c.lineWidth = 0.09; c.strokeRect(x + 0.3, 25.9, 2.0, 2.0);
      c.beginPath(); c.moveTo(x + 0.3, 25.9); c.lineTo(x + 2.3, 27.9); c.moveTo(x + 2.3, 25.9); c.lineTo(x + 0.3, 27.9); c.stroke();
    }
    c.fillStyle = "#e6e8ea"; for (const x of [4.45, 8.05, 11.65, 15.25]) c.fillRect(x, 9.5, 0.32, 16.0);   // the white pipes
  };
  // Each facade or roof: one tile covers w x h metres, painted in metres with y up. fit: a whole number of tiles along
  // each wall; full: the tile's height is the wall's.
  const TILES = {
    ucwall: { w: 20, h: 34, px: [600, 1020], paint: (c) => ucWall(c, true) },
    ucplain: { w: 20, h: 34, px: [320, 544], paint: (c) => ucWall(c, false) },
    ucflat: { w: 8, h: 8, paint: (c) => { c.fillStyle = "#9c9d9b"; c.fillRect(0, 0, 8, 8); c.fillStyle = "#909290"; c.fillRect(0, 0, 8, 0.1); c.fillRect(0, 0, 0.1, 8); } },
    ucroof: { w: 164, h: 124, px: [1024, 768], paint: (c) => {      // the white membrane either side of the lettered strip: raised seams, light dirt
      c.fillStyle = "#e4e3dc"; c.fillRect(0, 0, 164, 124);
      for (let k = 0; k < 60; k++) { c.fillStyle = "rgba(120,112,96," + (0.02 + 0.03 * hash(k * 1.7)).toFixed(3) + ")"; c.fillRect(164 * hash(k * 0.37), 124 * hash(k * 0.71), 2 + 9 * hash(k * 2.9), 1 + 5 * hash(k * 4.3)); }
      c.fillStyle = "rgba(120,120,114,0.28)"; for (let y = 1; y < 124; y += 6.1) c.fillRect(0, y, 164, 0.28);
      c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(0, 51, 164, 22);
      c.fillStyle = "rgba(92,90,84,0.55)"; c.fillRect(0, 50.7, 164, 0.5); c.fillRect(0, 72.8, 164, 0.5);
    } },
    /*
     * The roof's raised middle strip, x across it and y from north to south, with the roof's real lettering as the 2025
     * orthophoto shows it: "UNITED" and "CENTER" read southward with their tops to the east, the airline's globe after them.
     */
    ucstrip: { w: 57.8, h: 122, px: [485, 1024], paint: (c) => {
      c.fillStyle = "#eeede7"; c.fillRect(0, 0, 57.8, 122);
      c.fillStyle = "rgba(120,120,114,0.2)"; for (let y = 1; y < 122; y += 6.1) c.fillRect(0, y, 57.8, 0.25);
      for (let k = 0; k < 26; k++) { c.fillStyle = "rgba(120,112,96," + (0.02 + 0.03 * hash(k * 2.7)).toFixed(3) + ")"; c.fillRect(57 * hash(k * 0.57), 120 * hash(k * 0.91), 1 + 5 * hash(k * 2.1), 2 + 7 * hash(k * 3.3)); }
      const word = (t, x) => {                                      // letters 10.6 m high over 71 m, from 11 m south of the roof's north edge
        c.save(); c.transform(0, 1, -1, 0, 28.9 + x, 11); c.font = '700 14.6px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.textBaseline = "alphabetic"; c.textAlign = "left";
        const ws = [...t].map((l) => c.measureText(l).width * 1.02), gap = (71 - ws.reduce((a, b) => a + b, 0)) / 5; let s = 0;
        [...t].forEach((l, i) => { c.save(); c.translate(s, 0); c.scale(1.02, 1); c.fillStyle = "#223f98"; c.fillText(l, 0, 0); c.restore(); s += ws[i] + gap; });
        c.restore();
      };
      word("UNITED", 3.8); word("CENTER", -11.2);
      c.save(); c.beginPath(); c.rect(28.9 - 8.6, 88.6, 23.6, 23.4); c.clip();
      c.fillStyle = "#3563b0"; c.fillRect(0, 80, 57.8, 42);
      c.translate(28.9 - 6, 94); c.rotate(-0.5); c.strokeStyle = "#f4f5f4"; c.lineWidth = 0.6;
      c.beginPath(); c.arc(0, 0, 17, 0, 7); c.stroke();
      for (const f of [0.18, 0.42, 0.64, 0.84]) { c.beginPath(); c.ellipse(0, 0, 17 * f, 17, 0, 0, 7); c.stroke(); }
      for (const f of [-0.6, -0.36, -0.12, 0.12, 0.36, 0.6, 0.82]) { const r = 17 * Math.sqrt(1 - f * f); c.beginPath(); c.ellipse(0, 17 * f, r, r * 0.22, 0, 0, Math.PI); c.stroke(); }
      c.restore();
    } },
    // the low brown planting on the atrium's and the office building's roofs (the planting itself assumed)
    ucplant: { w: 9, h: 9, paint: (c) => {
      c.fillStyle = "#6a5746"; c.fillRect(0, 0, 9, 9);
      for (let i = 0; i < 130; i++) { c.fillStyle = ["rgba(92,76,58,0.7)", "rgba(122,102,78,0.6)", "rgba(98,98,62,0.5)", "rgba(80,64,52,0.7)"][Math.floor(hash(i * 0.83) * 4)]; c.beginPath(); c.arc(9 * hash(i * 0.29), 9 * hash(i * 0.47), 0.15 + 0.4 * hash(i * 0.71), 0, 7); c.fill(); }
    } },
    metal: { w: 2, h: 2, px: [64, 64], paint: (c) => { c.fillStyle = "#dcdedf"; c.fillRect(0, 0, 2, 2); c.fillStyle = "rgba(110,114,118,0.3)"; c.fillRect(0, 0, 2, 0.05); } },   // the arena's canopies and pipes, posts, rails
    // the 2017 atrium and office building (Mapillary, 2023): blue curtain wall framed in dark grey metal, over a glazed ground floor
    glass: { w: 6, h: 25.9, px: [240, 1020], fit: true, full: true, paint: (c) => {
      const g = c.createLinearGradient(0, 7, 0, 24); g.addColorStop(0, "#3d6c98"); g.addColorStop(1, "#6d9cc6");
      c.fillStyle = "#454a51"; c.fillRect(0, 0, 6, 25.9); c.fillStyle = "#2c3a46"; c.fillRect(0, 0.2, 6, 5.2); c.fillStyle = g; c.fillRect(0, 7.5, 6, 16.4);
      c.fillStyle = "rgba(40,58,78,0.75)"; for (let y = 7.5; y < 24; y += 4.1) c.fillRect(0, y, 6, 0.16); for (let x = 0; x < 6; x += 1.5) { c.fillRect(x, 7.5, 0.07, 16.4); c.fillRect(x, 0, 0.09, 5.4); }
      c.fillStyle = "rgba(235,242,248,0.10)"; for (let k = 0; k < 9; k++) c.fillRect(1.5 * Math.floor(4 * hash(k * 1.9)), 7.5 + 4.1 * Math.floor(4 * hash(k * 3.7)), 1.5, 4.1);
    } },
    // the Music Hall
    mhframe: { w: 10, h: 5.8, fit: true, full: true, paint: (c) => {   // a brick-clad precast frame round a storefront
      c.fillStyle = "#b27a5e"; c.fillRect(0, 0, 10, 5.8); courses(c, 10, 5.8, 0.3, "rgba(120,70,50,0.25)");
      c.fillStyle = "#2a2d31"; c.fillRect(0.55, 0, 8.9, 4.7); c.fillStyle = "#3d4a55"; c.fillRect(0.55, 2.6, 8.9, 2.1);
      c.fillStyle = "rgba(230,180,110,0.22)"; c.fillRect(0.55, 0.2, 8.9, 2.3);
      c.fillStyle = "#17181a"; for (let x = 0.55; x <= 9.46; x += 1.483) c.fillRect(x - 0.04, 0, 0.08, 4.7); c.fillRect(0.55, 2.6, 8.9, 0.08);
    } },
    mhbrick: { w: 4, h: 4, paint: (c) => { c.fillStyle = "#9a5f47"; c.fillRect(0, 0, 4, 4); courses(c, 4, 4, 0.25, "rgba(90,45,30,0.3)"); } },
    mhribs: { w: 4, h: 5.8, full: true, paint: (c) => {              // the perforated metal screen: upright ribs
      for (let x = 0, i = 0; x < 4; x += 0.25, i++) { c.fillStyle = i % 2 ? "#5e3524" : "#7b4a33"; c.fillRect(x, 0, 0.26, 5.8); }
      c.fillStyle = "#4a2a1d"; c.fillRect(0, 5.5, 4, 0.3);
    } },
    /*
     * The upper volumes' cladding, as RIOS's elevations and BrickVisual's renderings show it: a patchwork of bronze-brown
     * metal panels in rows 3 m tall, some perforated (a fine grid of holes that glows when lit), some embossed (ribs).
     */
    mhpanel: { w: 24, h: 12, px: [1024, 512], paint: (c) => {
      const tones = ["#5d4130", "#573c2c", "#624533", "#523829", "#5a3f2f", "#604331"];
      c.fillStyle = "#4e3426"; c.fillRect(0, 0, 24, 12);
      let s = 1;
      for (let y = 0; y < 12; y += 3) {
        for (let x = 0; x < 24;) {
          const w = Math.min(24 - x, 3 + Math.floor(hash(s * 1.7) * 4) * 1.5); s++;
          c.fillStyle = tones[Math.floor(hash(s * 2.3) * tones.length)]; c.fillRect(x, y, w, 3);
          if (hash(s * 3.1) < 0.4) { c.fillStyle = "rgba(0,0,0,0.09)"; for (let k = 0.15; k < 3; k += 0.3) c.fillRect(x, y + k, w, 0.12); }   // embossed
          else {                                                    // perforated
            c.fillStyle = "rgba(235,170,110,0.10)";
            for (let yy = y + 0.12, r = 0; yy < y + 3; yy += 0.24, r++) for (let xx = x + 0.08 + (r % 2) * 0.12; xx < x + w; xx += 0.24) c.fillRect(xx, yy, 0.08, 0.08);
          }
          c.fillStyle = "rgba(15,8,5,0.6)"; c.fillRect(x, y, 0.06, 3);
          x += w;
        }
        c.fillStyle = "rgba(15,8,5,0.6)"; c.fillRect(0, y, 24, 0.06);
      }
    } },
    mhroofm: { w: 12, h: 12, paint: (c) => {                         // a light grey membrane roof (assumed), its sheets' seams
      c.fillStyle = "#c4c2bd"; c.fillRect(0, 0, 12, 12);
      for (let k = 0; k < 4; k++) { c.fillStyle = `rgba(0,0,0,${(0.015 + 0.025 * hash(k + 9.1)).toFixed(3)})`; c.fillRect(k * 3, 0, 3, 12); }
      c.fillStyle = "rgba(90,90,86,0.3)"; for (let x = 0; x < 12; x += 3) c.fillRect(x, 0, 0.06, 12);
      c.fillStyle = "#a9a7a2"; c.fillRect(5.7, 5.7, 0.6, 0.6);         // a drain
    } },
    mhglass: { w: 6, h: 8.6, fit: true, full: true, paint: (c) => {  // the east lobby's curtain wall, terrace to soffit
      const g = c.createLinearGradient(0, 0, 0, 8.6); g.addColorStop(0, "#6b5a48"); g.addColorStop(0.4, "#43494d"); g.addColorStop(1, "#2f3a42");
      c.fillStyle = g; c.fillRect(0, 0, 6, 8.6);
      c.fillStyle = "rgba(255,214,150,0.3)"; c.fillRect(0, 0.15, 6, 2.8);   // the lit lobby
      c.fillStyle = "rgba(255,230,180,0.25)"; c.fillRect(0, 4.1, 6, 2.2);    // the balcony level's lobby
      c.fillStyle = "#2a2724"; c.fillRect(0, 3.5, 6, 0.4);                    // its slab edge
      c.fillStyle = "rgba(25,25,26,0.7)"; c.fillRect(0, 1.0, 6, 0.06); c.fillRect(0, 4.9, 6, 0.06);   // the railings inside
      c.fillStyle = "#1c1c1e"; for (const x of [0, 1.5, 3, 4.5]) c.fillRect(x, 0, 0.09, 8.6); c.fillRect(0, 8.45, 6, 0.15);
    } },
    mhsoffit: { w: 3, h: 3, paint: (c) => {                          // the lit soffit over the lobby and the entry
      c.fillStyle = "#b8946e"; c.fillRect(0, 0, 3, 3); c.fillStyle = "#fff1cf"; c.beginPath(); c.arc(1.5, 1.5, 0.16, 0, 7); c.fill();
    } },
    mhentry: { w: 25.7, h: 4.4, px: [1024, 192], fit: true, full: true, paint: (c) => {   // the main doors, under the marquee
      c.fillStyle = "#9a5f47"; c.fillRect(0, 0, 25.7, 4.4); courses(c, 25.7, 4.4, 0.25, "rgba(90,45,30,0.3)");
      c.fillStyle = "#2b2f33"; c.fillRect(1.2, 0, 23.3, 4.0); c.fillStyle = "rgba(255,200,140,0.28)"; c.fillRect(1.2, 0.1, 23.3, 2.7);
      c.fillStyle = "#a8262b"; c.fillRect(9.5, 0, 6.7, 2.6);           // the red doors
      c.fillStyle = "#151515"; for (const x of [4.6, 5.8, 7.0, 17.8, 19.0, 20.2]) c.fillRect(x, 2.75, 0.9, 0.45);   // ticket windows' signs
      c.fillStyle = "#121314"; for (let x = 1.2; x <= 24.6; x += 1.554) c.fillRect(x - 0.04, 0, 0.08, 4.0); c.fillRect(1.2, 2.6, 23.3, 0.07);
    } },
    mhdock: { w: 9.5, h: 5.8, fit: true, full: true, paint: (c) => {  // the loading dock on Adams St: a coiling door in a brick frame
      c.fillStyle = "#b27a5e"; c.fillRect(0, 0, 9.5, 5.8); courses(c, 9.5, 5.8, 0.3, "rgba(120,70,50,0.25)");
      c.fillStyle = "#6c6e70"; c.fillRect(0.6, 0, 8.3, 4.6); c.fillStyle = "rgba(0,0,0,0.25)"; for (let y = 0.1; y < 4.6; y += 0.16) c.fillRect(0.6, y, 8.3, 0.05);
      c.fillStyle = "#3a3b3d"; c.fillRect(0.6, 4.45, 8.3, 0.15);
    } },
    mhrail: { w: 2, h: 1.1, px: [256, 128], full: true, paint: (c) => {   // the terrace's perforated black metal guard
      c.fillStyle = "#1c1a19"; c.fillRect(0, 0, 2, 1.1);
      c.fillStyle = "rgba(150,140,128,0.5)"; for (let y = 0.06; y < 1.0; y += 0.1) for (let x = 0.03; x < 2; x += 0.1) c.fillRect(x, y, 0.045, 0.045);
      c.fillStyle = "#2c2927"; c.fillRect(0, 1.03, 2, 0.07);
    } },
    mhscreen: { w: 3, h: 2.4, full: true, paint: (c) => {             // louvered screens round the rooftop equipment
      c.fillStyle = "#5f6163"; c.fillRect(0, 0, 3, 2.4); c.fillStyle = "rgba(0,0,0,0.3)"; for (let y = 0.1; y < 2.4; y += 0.2) c.fillRect(0, y, 3, 0.07);
      c.fillStyle = "rgba(0,0,0,0.4)"; c.fillRect(0, 0, 0.08, 2.4);
    } },
    // the terrace's pale pavers (also the feature stair and the marquee's top), 0.6 x 1.2 m, a few a shade different
    paver: { w: 7.2, h: 7.2, paint: (c) => {
      c.fillStyle = "#e2ded5"; c.fillRect(0, 0, 7.2, 7.2);
      for (let i = 0; i < 72; i++) if (hash(i * 1.37) < 0.22) { c.fillStyle = hash(i * 2.9) < 0.5 ? "#d9d4ca" : "#e9e6de"; c.fillRect((i % 6) * 1.2, Math.floor(i / 6) * 0.6, 1.2, 0.6); }
      c.fillStyle = "#cfcac0"; for (let k = 0; k < 7.2; k += 0.6) c.fillRect(0, k, 7.2, 0.04); for (let k = 0; k < 7.2; k += 1.2) c.fillRect(k, 0, 0.04, 7.2);
    } },
    sedum: { w: 8, h: 8, paint: (c) => {
      c.fillStyle = "#668a4a"; c.fillRect(0, 0, 8, 8);
      for (let i = 0; i < 90; i++) { c.fillStyle = hash(i * 0.7) < 0.5 ? "#5f8546" : "#7a9d56"; c.beginPath(); c.arc(8 * hash(i * 0.31), 8 * hash(i * 0.53), 0.3 + 0.5 * hash(i * 0.77), 0, 7); c.fill(); }
    } },
    // the West Garage
    gshop: { w: 8.8, h: 4.4, fit: true, full: true, paint: (c) => {  // a storefront between dark brick piers
      c.fillStyle = "#5e4c43"; c.fillRect(0, 0, 8.8, 4.4); courses(c, 8.8, 4.4, 0.3, "rgba(20,12,8,0.3)");
      c.fillStyle = "#22272b"; c.fillRect(0.5, 0, 7.8, 3.7); c.fillStyle = "#34424c"; c.fillRect(0.5, 2.4, 7.8, 1.3);
      c.fillStyle = "rgba(235,185,110,0.25)"; c.fillRect(0.5, 0.2, 7.8, 2.1);
      c.fillStyle = "#101112"; for (let x = 0.5; x <= 8.31; x += 1.3) c.fillRect(x - 0.04, 0, 0.08, 3.7); c.fillRect(0.5, 1.2, 7.8, 0.07); c.fillRect(0.5, 2.4, 7.8, 0.07);
    } },
    gwall: { w: 8.8, h: 4.4, fit: true, full: true, paint: (c) => {  // the service sides: brick, a roll-up door each bay
      c.fillStyle = "#5e4c43"; c.fillRect(0, 0, 8.8, 4.4); courses(c, 8.8, 4.4, 0.3, "rgba(20,12,8,0.3)");
      c.fillStyle = "#2b2624"; c.fillRect(2.4, 0, 4.0, 3.3); c.fillStyle = "rgba(0,0,0,0.3)"; for (let y = 0.3; y < 3.3; y += 0.3) c.fillRect(2.4, y, 4.0, 0.04);
    } },
    gband: { w: 4, h: 1.9, full: true, paint: (c) => { c.fillStyle = "#6a564b"; c.fillRect(0, 0, 4, 1.9); courses(c, 4, 1.9, 0.27, "rgba(20,12,8,0.3)"); } },
    gopen: { w: 8.8, h: 2.3, fit: true, full: true, paint: (c) => {  // the open parking level's dim inside, a lamp each bay
      c.fillStyle = "#34302d"; c.fillRect(0, 0, 8.8, 2.3); c.fillStyle = "#221f1d"; c.fillRect(0, 1.7, 8.8, 0.6); c.fillStyle = "rgba(255,232,190,0.75)"; c.fillRect(3.6, 1.95, 1.6, 0.09);
    } },
    gfascia: { w: 4, h: 1.2, full: true, paint: (c) => { c.fillStyle = "#54463e"; c.fillRect(0, 0, 4, 1.2); c.fillStyle = "#66574e"; c.fillRect(0, 1.08, 4, 0.12); } },
    gcore: { w: 3, h: 3, paint: (c) => { c.fillStyle = "#2f4a3d"; c.fillRect(0, 0, 3, 3); c.fillStyle = "rgba(0,0,0,0.3)"; for (let x = 0; x < 3; x += 0.75) c.fillRect(x, 0, 0.04, 3); } },
    gdeck: { w: 18.3, h: 2.7, px: [512, 64], paint: (c) => {         // the roof: two rows of stalls and the aisle between
      c.fillStyle = "#8f9193"; c.fillRect(0, 0, 18.3, 2.7); c.fillStyle = "#e8e8e6"; c.fillRect(0, 0, 5.5, 0.14); c.fillRect(12.8, 0, 5.5, 0.14);
    } },
    // the ground: light concrete for the public sidewalks (walk) and the project's plazas (plaza), lawns with soft
    // mowing stripes, planting beds (mulch and shrubs), tree grates
    walk: { w: 6, h: 6, paint: (c) => { c.fillStyle = "#e6e3dc"; c.fillRect(0, 0, 6, 6); c.fillStyle = "#d8d4cb"; for (let k = 0; k < 6; k += 1.5) { c.fillRect(k, 0, 0.05, 6); c.fillRect(0, k, 6, 0.05); } } },
    plaza: { w: 8, h: 8, paint: (c) => {
      c.fillStyle = "#dedad2"; c.fillRect(0, 0, 8, 8);
      for (let i = 0; i < 16; i++) { c.fillStyle = `rgba(${hash(i * 4.1) < 0.5 ? "255,255,250" : "150,145,135"},${(0.03 + 0.05 * hash(i * 1.9)).toFixed(3)})`; c.fillRect((i % 4) * 2, Math.floor(i / 4) * 2, 2, 2); }
      c.fillStyle = "#cdc9c0"; for (let k = 0; k < 8; k += 2) { c.fillRect(k, 0, 0.05, 8); c.fillRect(0, k, 8, 0.05); }
    } },
    lawn: { w: 8, h: 8, paint: (c) => {
      c.fillStyle = "#86ad6c"; c.fillRect(0, 0, 8, 8);
      for (let k = 0; k < 8; k += 4) { const g = c.createLinearGradient(k, 0, k + 2, 0); g.addColorStop(0, "rgba(60,90,40,0)"); g.addColorStop(0.5, "rgba(60,90,40,0.13)"); g.addColorStop(1, "rgba(60,90,40,0)"); c.fillStyle = g; c.fillRect(k, 0, 2, 8); }
      for (let i = 0; i < 60; i++) { c.fillStyle = hash(i * 0.91) < 0.5 ? "rgba(140,175,105,0.25)" : "rgba(95,130,70,0.2)"; c.fillRect(8 * hash(i * 0.37), 8 * hash(i * 0.61), 0.5, 0.5); }
    } },
    bed: { w: 6, h: 6, paint: (c) => {
      c.fillStyle = "#6e5a47"; c.fillRect(0, 0, 6, 6);
      for (let i = 0; i < 70; i++) { c.fillStyle = ["#58803f", "#6a9148", "#7d8f4c", "#9a7fa6"][Math.floor(hash(i * 0.83) * 3.3)]; c.beginPath(); c.arc(6 * hash(i * 0.29), 6 * hash(i * 0.47), 0.25 + 0.35 * hash(i * 0.71), 0, 7); c.fill(); }
    } },
    grate: { w: 1.5, h: 1.5, px: [64, 64], paint: (c) => {
      c.fillStyle = "#4a4b4c"; c.fillRect(0, 0, 1.5, 1.5); c.strokeStyle = "#2a2b2c"; c.lineWidth = 0.05;
      for (let r = 0.2; r < 0.75; r += 0.12) { c.beginPath(); c.arc(0.75, 0.75, r, 0, 7); c.stroke(); }
    } },
  };
  const tileTexture = (T) => {
    const [pw, ph] = T.px || [256, 256], cv = document.createElement("canvas");
    cv.width = pw; cv.height = ph;
    const c = cv.getContext("2d");
    c.scale(pw / T.w, ph / T.h); c.translate(0, T.h); c.scale(1, -1);
    T.paint(c);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };

  /* ---- geometry: one mesh per tile ---- */
  const acc = {};
  const put = (k, v, c, u, w) => { const g = acc[k] || (acc[k] = { pos: [], col: [], uvs: [] }); g.pos.push(v[0], v[1], v[2]); g.col.push(c[0], c[1], c[2]); g.uvs.push(u, w); };
  // A, B along the bottom, C above B, D above A
  const quad = (k, A, B, C, D, cl, ch, u0, u1, vA, vB, vC, vD) => {
    put(k, A, cl, u0, vA); put(k, B, cl, u1, vB); put(k, C, ch, u1, vC);
    put(k, A, cl, u0, vA); put(k, C, ch, u1, vC); put(k, D, ch, u0, vD);
  };
  // a ring of [x, z] points (not closed), turned clockwise seen from above, so each wall's normal points out
  const cw = (pts) => { let a = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a < 0 ? [...pts].reverse() : pts; };
  // The ring's walls from y0 to y1 in tile `side` (a key; or a function of each wall's ends and number giving a key or
  // { k, u0, u1 }), tinted `tint`, a little darker toward the foot (grad).
  const wall = (ring, y0, y1, side, tint = WHITE, grad = 0.92) => {
    const r = cw(ring); let run = 0;
    r.forEach((a, i) => {
      const b = r[(i + 1) % r.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len < 0.05) return;
      let s = typeof side === "function" ? side(a, b, i) : side;
      if (s == null) { run += len; return; }                       // (a gap: no wall on this side)
      if (typeof s === "string") s = { k: s };
      const T = TILES[s.k], k = lit((b[1] - a[1]) / len, -(b[0] - a[0]) / len), lo = tint.map((v) => v * k * grad), hi = tint.map((v) => v * k);
      const u0 = s.u0 ?? (T.fit ? 0 : run / T.w), u1 = s.u1 ?? (T.fit ? Math.max(1, Math.round(len / T.w)) : (run + len) / T.w);
      const v0 = T.full ? 0 : y0 / T.h, v1 = T.full ? 1 : y1 / T.h;
      quad(s.k, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], lo, hi, u0, u1, v0, v0, v1, v1);
      run += len;
    });
  };
  const cap = (ring, y, key, tint = WHITE) => {                      // its flat top
    const T = TILES[key], contour = ring.map(([x, z]) => new THREE.Vector2(x, z)), c = tint.map((v) => v * 1.06);
    for (const t of THREE.ShapeUtils.triangulateShape(contour, [])) for (const i of t) put(key, [ring[i][0], y, ring[i][1]], c, ring[i][0] / T.w, ring[i][1] / T.h);
  };
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const oct = (x0, x1, z0, z1, k) => [[x0 + k, z0], [x1 - k, z0], [x1, z0 + k], [x1, z1 - k], [x1 - k, z1], [x0 + k, z1], [x0, z1 - k], [x0, z0 + k]];
  const box = (x0, x1, z0, z1, y0, y1, side, top, tint) => { const r = rect(x0, x1, z0, z1); wall(r, y0, y1, side, tint); if (top) cap(r, y1, top, tint); };
  const grow = (r, m) => { const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]); return rect(Math.min(...xs) - m, Math.max(...xs) + m, Math.min(...zs) - m, Math.max(...zs) + m); };
  const dense = (pts, step) => {                                   // the same ring with a point every `step` metres or less
    const out = [];
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step)); for (let k = 0; k < n; k++) out.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]); });
    return out;
  };
  /*
   * A sign: text on a panel from A to B (left to right as it is read), y0 to y1, its edges running back into the wall
   * behind it. All signs share one canvas, a row each, and one mesh.
   */
  const SIGNS = [];
  const sign = (text, A, B, y0, y1, bg, fg, shade, spacing = 0) => {
    const id = [text, bg, spacing].join("|"), L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    let row = SIGNS.findIndex((s) => s.id === id);
    if (row < 0) row = SIGNS.push({ id, text, bg, fg, spacing, w: Math.min(1024, Math.round(120 * L / (y1 - y0))), quads: [] }) - 1;
    SIGNS[row].quads.push({ A, B, y0, y1, shade, n: [-(B[1] - A[1]) / L, (B[0] - A[0]) / L] });
  };
  // the same ring rounded off: a closed Catmull-Rom curve through its points, n steps to each
  const smooth = (pts, n = 3) => pts.flatMap((p1, i) => {
    const m = pts.length, p0 = pts[(i + m - 1) % m], p2 = pts[(i + 1) % m], p3 = pts[(i + 2) % m], out = [];
    for (let k = 0; k < n; k++) { const t = k / n; out.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (p2[a] - p0[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t * t + (3 * p1[a] - p0[a] - 3 * p2[a] + p3[a]) * t * t * t))); }
    return out;
  });
  const slab = (ring, y0, y1, side, top, tint) => { wall(ring, y0, y1, side, tint); if (top) cap(ring, y1, top, tint); };
  // a box w x d (metres) turned ang radians about its middle
  const turned = (x, z, w, d, ang) => [[-w, -d], [w, -d], [w, d], [-w, d]].map(([a, b]) => [x + (a * Math.cos(ang) - b * Math.sin(ang)) / 2, z + (a * Math.sin(ang) + b * Math.cos(ang)) / 2]);
  // a ring drawn in by d metres (mitred)
  const inset = (ring, d) => { const r = cw(ring), n = r.length; return r.map((p, i) => {
    const a = r[(i + n - 1) % n], b = r[(i + 1) % n], la = Math.hypot(p[0] - a[0], p[1] - a[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
    const n1 = [-(p[1] - a[1]) / la, (p[0] - a[0]) / la], n2 = [-(b[1] - p[1]) / lb, (b[0] - p[0]) / lb], k = d / Math.max(0.35, 1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
  }); };
  // the part of a ring between v0 and v1 of its second coordinate
  const band = (ring, v0, v1) => [[v0, 1], [v1, -1]].reduce((r, [v, s]) => r.flatMap((p, i) => {
    const q = r[(i + 1) % r.length], a = (p[1] - v) * s, b = (q[1] - v) * s, out = a >= 0 ? [p] : [];
    if ((a > 0 && b < 0) || (a < 0 && b > 0)) { const t = a / (a - b); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
    return out;
  }), ring);
  /*
   * A volume on a ring of plan points (u, v), at(u, v) giving metres: walls from y0 (or foot(v, edge)) to the top, which
   * follows top(v) and is cut into flat strips at vs; the walls stand up metres over the roof.
   */
  const volume = (ring, at, y0, top, side, roof, { vs = [], foot = () => y0, up = 0 } = {}) => {
    const T = TILES[side], R = TILES[roof], pts = []; let run = 0;
    ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], ts = vs.map((v) => (v - p[1]) / (q[1] - p[1])).filter((t) => t > 1e-6 && t < 1 - 1e-6).sort((a, b) => a - b); pts.push(p, ...ts.map((t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])); });
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length], a = at(...p), b = at(...q), len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < 0.02) return;
      const s = lit((b[1] - a[1]) / len, -(b[0] - a[0]) / len), lo = [s * 0.92, s * 0.92, s * 0.92], hi = [s, s, s], yb = foot((p[1] + q[1]) / 2, (p[0] + q[0]) / 2), ya = top(p[1]) + up, yc = top(q[1]) + up;
      quad(side, [a[0], yb, a[1]], [b[0], yb, b[1]], [b[0], yc, b[1]], [a[0], ya, a[1]], lo, hi, run / T.w, (run + len) / T.w, yb / T.h, yb / T.h, yc / T.h, ya / T.h);
      run += len;
    });
    const all = pts.map((p) => p[1]), cuts = [Math.min(...all), ...vs.filter((v) => v > Math.min(...all) + 0.01 && v < Math.max(...all) - 0.01).sort((a, b) => a - b), Math.max(...all)];
    for (let k = 0; k + 1 < cuts.length; k++) {
      const r = band(pts, cuts[k], cuts[k + 1]), dy = top(cuts[k + 1]) - top(cuts[k]), dz = (cuts[k + 1] - cuts[k]) / 3.02, L = Math.hypot(dy, dz) || 1;
      const s = 0.74 + 0.34 * Math.max(0, (SUN.y * dz - SUN.z * dy) / L), c = [s, s, s];
      for (const t of THREE.ShapeUtils.triangulateShape(r.map((p) => new THREE.Vector2(...p)), [])) for (const i of t) { const [x, z] = at(...r[i]); put(roof, [x, top(r[i][1]), z], c, x / R.w, z / R.h); }
    }
  };

  /* ---- 1. the United Center ---- */
  {
    const [UX, UZ] = F(...PROJECT_1901_CENTRE);                    // (-4486, -1856) in the film's metres
    // the whole footprint to the corner blocks' roofs
    const outline = ll(UC_OUTLINE), CX = UX - 1.5, plainU = (a, b) => { const ew = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]), k = ew ? 0 : 1, o = ew ? UX : UZ; return { k: "ucplain", u0: (a[k] - o) / 20, u1: (b[k] - o) / 20 }; };
    wall(outline, 0, UC.corner, plainU, WHITE, 1);
    cap(outline, UC.corner, "ucflat");
    /*
     * The four flat fronts, up to the eaves in front of the round roof: Madison St and the south side 100 m wide, five
     * bays of windows; the ends of the roof's east-west band (the orthophoto) 25 m wide.
     */
    const EAVE = UC.eaves + 0.3, Z0 = UZ - 62.9, Z1 = UZ + 62.9;
    for (const [x0, x1, z0, z1] of [[UX - 50, UX + 50, Z0, UZ - 45], [UX - 50, UX + 50, UZ + 45, Z1], [UX - 83.7, UX - 66, UZ - 11.4, UZ + 14.4], [UX + 66, UX + 82.1, UZ - 15.2, UZ + 10.2]]) {
      const ns = x1 - x0 > 90, west = x1 < UX - 60, y1 = ns ? EAVE : UC.eaves - 1;
      wall(rect(x0, x1, z0, z1), 0, y1, (a, b) => {
        const ew = Math.abs(b[0] - a[0]) > 1;
        if (ns && ew && (a[1] === Z0 || a[1] === Z1)) return { k: "ucwall", u0: (a[0] - UX) / 20 + 0.5, u1: (b[0] - UX) / 20 + 0.5 };
        if (west && !ew && a[0] === x0) return { k: "ucwall", u0: (a[1] - UZ - 1.5) / 20 + 0.5, u1: (b[1] - UZ - 1.5) / 20 + 0.5 };
        return plainU(a, b);
      }, WHITE, 1);
      cap(rect(x0, x1, z0, z1), y1, "ucflat");
    }
    /*
     * The round roof (the 2025 orthophoto): 160 x 122 m, a little squarer than an ellipse, with the lettered middle strip
     * 57.8 m wide standing 1.6 m proud and an east-west band 22 m wide; in columns, so the raised edges are sharp.
     */
    const RX = 80, RZ = 61, zAt = (d) => RZ * Math.pow(1 - Math.pow(Math.min(1, Math.abs(d) / RX), 2.15), 1 / 2.15);
    const half = [9.6, 19.2, 28.5, 28.9, 34, 41, 48, 54.5, 60.5, 66, 70.5, 74, 77, 79], cols = [...half.map((d) => -d).reverse(), 0, ...half];
    const roofY = (d, z) => { const a = Math.abs(d), dz = z - UZ; return UC.crown - 0.00255 * dz * dz - (a < 28.7 ? 0 : 1.6 + 0.0032 * Math.max(0, a - 25) ** 2) + (a > 28.7 && Math.abs(dz) < 11.1 ? 0.45 : 0); };
    const rows = (d) => { const Z = zAt(d), n = 5, out = []; for (let k = 0; k < n; k++) out.push(-Z + (Z - 11.3) * k / n); out.push(-11.3, -11, -4, 4, 11, 11.3); for (let k = 1; k <= n; k++) out.push(11.3 + (Z - 11.3) * k / n); return out; };
    const rv = (d, z) => {
      const e = 1.2, h = (x, w) => UC.crown - 0.00255 * w * w - 0.0032 * Math.max(0, Math.abs(x) - 25) ** 2, nx = -(h(d + e, z) - h(d - e, z)) / (2 * e), nz = 0.0051 * z;
      const s = 0.62 + 0.5 * Math.max(0, (nx * SUN.x + SUN.y + nz * SUN.z) / Math.hypot(nx, 1, nz));
      return { v: [CX + d, roofY(d, UZ + z), UZ + z], c: [s, s, s] };
    };
    for (let i = 0; i + 1 < cols.length; i++) {
      const d0 = cols[i], d1 = cols[i + 1], r0 = rows(d0), r1 = rows(d1), strip = Math.abs(d0 + d1) / 2 < 28.7, key = strip ? "ucstrip" : "ucroof", T = TILES[key];
      for (let k = 0; k + 1 < r0.length; k++) {
        const q = [[d0, r0[k]], [d1, r1[k]], [d1, r1[k + 1]], [d0, r0[k + 1]]], w = q.map(([d, z]) => rv(d, z));
        for (const n of [0, 1, 2, 0, 2, 3]) put(key, w[n].v, w[n].c, q[n][0] / T.w + 0.5, q[n][1] / T.h + 0.5);
      }
    }
    // its wall, up to a low parapet
    const edge = [...cols.map((d) => [d, -zAt(d)]), ...[...cols].reverse().map((d) => [d, zAt(d)])]; let run = 0;
    edge.forEach((a, i) => {
      const b = edge[(i + 1) % edge.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < 0.05) return;
      const k = lit((b[1] - a[1]) / len, -(b[0] - a[0]) / len), c = [k, k, k], ya = roofY(a[0], UZ + a[1]) + UC.parapet, yb = roofY(b[0], UZ + b[1]) + UC.parapet;
      quad("ucplain", [CX + a[0], UC.corner, UZ + a[1]], [CX + b[0], UC.corner, UZ + b[1]], [CX + b[0], yb, UZ + b[1]], [CX + a[0], ya, UZ + a[1]], c, c, run / 20, (run + len) / 20, UC.corner / 34, UC.corner / 34, yb / 34, ya / 34);
      run += len;
    });
    /*
     * The entrances (Wikimedia Commons, 2006 and 2015): on both long fronts a pale metal canopy bowed out over the doors,
     * white pipes standing off the wall between the window strips, and dark stone piers between the banks of doors.
     */
    for (const [z, s] of [[Z0, -1], [Z1, 1]]) {
      const out = (x) => 1.5 + 2.4 * Math.min(1, Math.cos(Math.PI * Math.max(0, Math.abs(x) - 9) / 80)), front = [];
      for (const x of [-49, -42, -34, -26, -17, -9, 9, 17, 26, 34, 42, 49]) front.push([UX + x, z + s * out(x)]);
      const ring = [[UX - 49, z - s * 0.2], ...front, [UX + 49, z - s * 0.2]];
      wall(ring, 7.6, 9.5, "metal"); cap(ring, 9.5, "metal"); cap(ring, 7.6, "metal", [0.62, 0.62, 0.62]);
      for (let bay = -2; bay <= 2; bay++) {
        const x0 = UX + bay * 20 - 10;
        for (const p of [4.61, 8.21, 11.81, 15.41]) box(x0 + p - 0.22, x0 + p + 0.22, Math.min(z - s * 0.1, z + s * 0.5), Math.max(z - s * 0.1, z + s * 0.5), 9.4, 26.2, "metal", "metal");
        for (const [a, b] of [[-0.9, 0.9], [8.7, 11.3]]) if (bay > -2 || a > 0) box(x0 + a, x0 + b, Math.min(z - s * 0.1, z + s * 0.6), Math.max(z - s * 0.1, z + s * 0.6), 0, 7.7, "ucflat", null, [0.62, 0.62, 0.63]);
      }
      // "UNITED CENTER" on the canopy, and in blue under the eave
      sign("UNITED CENTER", [UX - s * 8, z + s * 3.98], [UX + s * 8, z + s * 3.98], 7.85, 9.25, "#dcdedf", "#1f4fa3", lit(0, s), 10);
      sign("UNITED CENTER", [UX - s * 31, z + s * 0.12], [UX + s * 31, z + s * 0.12], 28.4, 31.2, "#ada597", "#1f4fa3", lit(0, s), 14);
    }
    // cooling units in three of the roof's corner wells (the orthophoto; their height assumed), three fans on each
    for (const [px, py, ang] of [[965, 113, -0.7], [492, 487, -0.7], [975, 470, 0.7]]) {
      const x = CX + (px - 727) * 0.2706, z = UZ + (py - 299.5) * 0.2706;
      slab(turned(x, z, 9.4, 5.4, ang), UC.corner, UC.corner + 2.8, "mhscreen", "ucflat");
      for (const o of [-3, 0, 3]) { const f = turned(x + o * Math.cos(ang), z + o * Math.sin(ang), 2.5, 2.5, ang), y = UC.corner + 3; wall(f, y - 0.25, y, "mhscreen"); quad("grate", ...f.map((p) => [p[0], y, p[1]]), WHITE, WHITE, 0, 1, 0, 0, 1, 1); }
    }
    /*
     * The 2017 east addition: the glass atrium and the office building, with low brown planting on both roofs inside pale
     * parapets, the roof units, and the angled open-topped equipment enclosure (the 2025 orthophoto; heights from LiDAR).
     */
    const atrium = ll(UC_ATRIUM), office = ll(UC_OFFICE), at = (px, py) => [CX + (px - 727) * 0.2706, UZ + (py - 299.5) * 0.2706];
    // (the atrium's walls along the arena's east side and the office building's west side stand in those walls: left out,
    // so no two share a plane)
    const onWall = (p) => [...office, ...outline].some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.05), shared = (a, b) => onWall(a) && onWall(b);
    const greenRoof = (ring, y) => {
      const o = cw(ring), i = inset(o, 0.7);
      o.forEach((p, k) => { const m = (k + 1) % o.length; quad("walk", ...[p, o[m], i[m], i[k]].map((q) => [q[0], y, q[1]]), WHITE, WHITE, 0, 1, 0, 0, 0.1, 0.1); });
      wall(i, y - 0.6, y, "walk", [0.8, 0.8, 0.8]); cap(i, y - 0.6, "ucplant");
    };
    wall(atrium, 0, UC.atrium, (a, b) => (shared(a, b) ? null : "glass")); greenRoof(atrium, UC.atrium);
    wall(office, 0, UC.office, "glass"); greenRoof(office, UC.office);
    // the dark metal frame's uprights at the street corners, standing 15 cm proud over the ground floor
    const frame = cw(office);
    frame.forEach((a, k) => {
      const b = frame[(k + 1) % frame.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1], -d[0]]; if (shared(a, b) || L < 8) return;
      const p = (s, o) => [a[0] + d[0] * s + n[0] * o, a[1] + d[1] * s + n[1] * o];
      for (const [s0, s1] of [[-0.14, 2], [L - 2, L + 0.14]]) slab([p(s0, 0.15), p(s1, 0.15), p(s1, -0.3), p(s0, -0.3)], 5.4, UC.office - 0.05, "ucflat", null, [0.2, 0.22, 0.25]);
    });
    const screen = [[1130, 137], [1177, 141], [1168, 270], [1193, 383], [1140, 392], [1117, 270]].map((p) => at(...p)), pale = [1.7, 1.7, 1.66];
    wall(screen, UC.office - 0.7, UC.penthouse, "mhscreen", pale); wall(inset(screen, 0.3), UC.office - 0.5, UC.penthouse - 0.05, "mhscreen", [1.3, 1.3, 1.3]); cap(inset(screen, 0.3), UC.office - 0.4, "ucflat");
    for (const [px, py, w, d, a] of [[1152, 165, 6, 9, 0], [1146, 205, 7, 10, 0], [1143, 250, 6, 10, 0.05], [1147, 290, 6, 8, -0.2], [1157, 325, 7, 9, -0.2], [1165, 362, 7, 8, -0.2]]) slab(turned(...at(px, py), w, d, a), UC.office - 0.4, UC.office + 2.6, "ucflat", "ucflat", [1.15, 1.15, 1.15]);
    for (const [px, py, w, d, a] of [[1047, 218, 13, 8, -0.2], [1058, 333, 14, 8, -0.2], [1053, 279, 3, 9, 0]]) slab(turned(...at(px, py), w, d, a), UC.atrium - 0.6, UC.atrium + 1.6, "ucflat", "ucflat", [1.25, 1.25, 1.25]);
    // the angled planters on the atrium's south plaza (the orthophoto; planting assumed)
    for (const [px, py] of [[1038, 437], [1066, 428], [1097, 443], [1052, 466], [1078, 458], [1040, 492], [1062, 402], [1090, 412]]) slab(turned(...at(px, py), 2.6, 6.2, px % 4 ? -0.35 : 0.5), 0, 0.6, "walk", "bed");
  }

  /* ---- 2. the Music Hall ---- */
  {
    // the base: OpenStreetMap's outline, clockwise from the north-west corner, with the walls' finishes off the four
    // elevations (f: frames with storefronts, b: brick infill, r: the perforated metal screen)
    /*
     * Refined 2026-12-03 to RIOS's elevations (rev. 04.21.2026, all four) and BrickVisual's renderings for RIOS
     * (September 2026: the east front at night, the view from the terrace): the main front faces east, onto the plaza
     * south of the arena, with a glazed lobby at the balcony level under a deep lit soffit, the marquee over the main
     * doors, "MUSIC HALL" in white letters by the glass, and wings whose tops sweep down to the sides. The base is
     * brick-clad precast with storefronts, a perforated metal screen, and the loading dock's two coiling doors on Adams
     * St; a terrace with a perforated black guard runs round its roof; the upper volumes are a patchwork of bronze metal
     * panels, perforated and embossed.
     *
     * The base: OpenStreetMap's outline, clockwise from the north-west corner, with the walls' finishes off the four
     * elevations (f: frames with storefronts, b: brick infill, r: the perforated metal screen, d: a coiling door at the
     * loading dock, e: the main doors in the east recess). South elevation, scaled at 0.1176 m a pixel: the coiling
     * doors are the first and third bays from Damen Ave.
     */
    const BASE = MH_BASE;
    const KEY = { f: "mhframe", b: "mhbrick", r: "mhribs", d: "mhdock", e: "mhentry" }, base = BASE.map(([x, z]) => [x, z]);
    wall(base, 0, MH.base, (a, b, i) => KEY[BASE[i][2]]);
    cap(base, MH.base, "paver");
    /*
     * The terrace's guard, round the base's roof: none along the head of the feature stair
     * or round the entry's recess, which the marquee's canopy bridges (the guard runs along its front instead).
     */
    const inRecess = (p) => p[0] > -4508.5 && p[0] < -4498 && p[1] > -1723.5 && p[1] < -1696.5;
    wall(base, MH.base, MH.base + 1.1, (a, b) => { const c = pl(STAIR.u, STAIR.v), top = (p) => Math.abs(Math.hypot(p[0] - c[0], p[1] - c[1]) - STAIR.r0 / 3.025) < 0.3; return (top(a) && top(b)) || (inRecess(a) && inRecess(b)) ? null : "mhrail"; });
    const tone = (s) => [s, s, s];
    // one upright face from A to B ([x, z]), y0 to y1, in tile k, with its shade
    const face = (k, A, B, y0, y1, s) => {
      const T = TILES[k], L = Math.hypot(B[0] - A[0], B[1] - A[1]), u1 = T.fit ? Math.max(1, Math.round(L / T.w)) : L / T.w;
      const v0 = T.full ? 0 : y0 / T.h, v1 = T.full ? 1 : y1 / T.h, lo = tone(s * 0.92), hi = tone(s);
      quad(k, [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], lo, hi, 0, u1, v0, v0, v1, v1);
    };
    /*
     * The terrace (assumed, after the landscape roof plan's "elevated park & plaza"): rows of low planters 0.9 m in from
     * the guard along the north and west edges, 4 m long with 0.8 m gaps; a few small multi-stem trees in square
     * planters; a bed at the south-west corner; and the pavilion. The guard's line slopes a little, so each planter is
     * placed off it: zN(x) along the north edge, xW(z) along the west.
     */
    const zN = (x) => (x > -4614.8 ? -1756.4 - 0.0218 * (x + 4586) : -1774.7), xW = (z) => -4632.6 + 0.0207 * (z + 1774.7);
    const PT = MH.base + 0.55;
    const row = (a, b, at) => { const n = Math.floor((b - a + 0.8) / 4.8); for (let k = 0; k < n; k++) at(a + k * 4.8, a + k * 4.8 + 4); };
    row(-4583, -4503, (x0, x1) => { const z = zN((x0 + x1) / 2) + 0.9; box(x0, x1, z, z + 1.1, MH.base, PT, "walk", "sedum"); });
    row(-4628.5, -4619, (x0, x1) => box(x0, x1, -1773.8, -1772.7, MH.base, PT, "walk", "sedum"));
    row(-1771, -1758.5, (z0, z1) => { const x = xW((z0 + z1) / 2) + 0.9; box(x, x + 1.1, z0, z1, MH.base, PT, "walk", "sedum"); });
    row(-1745.5, -1660, (z0, z1) => { const x = xW((z0 + z1) / 2) + 0.9; box(x, x + 1.1, z0, z1, MH.base, PT, "walk", "sedum"); });
    box(-4626, -4616, -1661.2, -1658.6, MH.base, MH.base + 0.4, "walk", "sedum");
    for (const [x, z] of [[-4623.5, -1765], [-4622.5, -1732], [-4622.5, -1704], [-4622.5, -1678], [-4588, -1750], [-4562, -1750.5], [-4536, -1751]]) {
      box(x - 1.1, x + 1.1, z - 1.1, z + 1.1, MH.base, MH.base + 0.7, "walk", "bed");
      plant("multi", x, MH.base + 0.5, z, 0.85);
    }
    box(-4629, -4619, -1756, -1747, MH.base, 11.6, "mhpanel", "mhroofm");
/*
     * The landscape feature stair (the September 2026 plan): a quarter fan up from the plaza on Monroe St to the terrace,
     * 32 m across its foot and 11 m deep, in 16 steps, with stepped planters down both its edges. (Pale concrete assumed.)
     */
    const sector = (r0, r1, a0, a1, y0, y1, side, top, n) => {
      const arc = (r) => Array.from({ length: n + 1 }, (_, i) => stairAt(r, a0 + (a1 - a0) * i / n)), out = arc(r1), inn = arc(r0);
      for (let i = 0; i < n; i++) {
        const [a, b, c, d] = [out[i], out[i + 1], inn[i + 1], inn[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), T = TILES[side], R = TILES[top], s = lit((b[1] - a[1]) / L, -(b[0] - a[0]) / L) * 0.86, k = [s, s, s];
        quad(side, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], k, k, i * L / T.w, (i + 1) * L / T.w, y0 / T.h, y0 / T.h, y1 / T.h, y1 / T.h);
        for (const p of [a, b, c, a, c, d]) put(top, [p[0], y1, p[1]], [1.05, 1.05, 1.05], p[0] / R.w, p[1] / R.h);
      }
      return [out, inn];
    };
    const STEPS = 16, dr = (STAIR.r1 - STAIR.r0) / STEPS;
    for (let i = 0; i < STEPS; i++) sector(STAIR.r0, STAIR.r1 - i * dr, STAIR.a0, STAIR.a1, i * MH.base / STEPS, (i + 1) * MH.base / STEPS - (i === STEPS - 1 ? 0.02 : 0), "paver", "paver", 9);
    for (let i = 0; i < 4; i++) for (const [a0, a1] of [[-89.4, -83], [-33.5, -27.6]]) {
      const r1 = STAIR.r1 - 1 - i * 8, y1 = (i + 1) * MH.base / 4 + 0.45, [o, n] = sector(r1 - 7.4, r1, a0, a1, i * MH.base / 4, y1, "walk", "sedum", 2);
      for (const e of [0, 2]) face("walk", o[e], n[e], i * MH.base / 4, y1, 0.85);
      face("walk", n[0], n[2], y1 - 1.6, y1, 0.8);
      if (i < 3) plant("multi", ...((p) => [p[0], y1 - 0.1, p[1]])(stairAt(r1 - 3.7, (a0 + a1) / 2)), 0.55);
    }
    /*
     * The upper volumes (reshaped 2026-12-23): scalloped in plan as on the September 2026 landscape roof plan, with the
     * April 2026 elevations' heights and set-backs, which it doesn't contradict: the plan's outline (99 x 82 m) is the
     * tier at the balcony level (39 ft; 84 m north to south on the west elevation); the hall (78'-6") stands in from it,
     * 13 m on the west and about 6 m north and south; the lobby block (66 ft) carries the curve on to the east.
     */
    const curve = (p, c, q, n = 6) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n; return [0, 1].map((a) => (1 - t) ** 2 * p[a] + 2 * t * (1 - t) * c[a] + t * t * q[a]); });
    const VC = 690, NORTH = [[205, 612], [298, 612], ...curve([298, 612], [325, 610], [342, 582]), [370, 582], ...curve([370, 582], [388, 581], [402, 568]), [420, 567], [436, 563], [455, 567], [480, 568],
      ...curve([480, 568], [483, 581], [494, 583], 4), ...curve([494, 583], [494, 607], [508, 620])];
    const flip = (r) => r.map(([u, v]) => [u, 2 * VC - v]).reverse();
    volume([...NORTH, [482, 620], [482, 760], ...flip(NORTH)], mh, MH.base, () => MH.tier - 0.5, "mhpanel", "mhroofm", { up: 0.5 });
    slab([mh(209, 617), mh(238, 617), mh(238, 763), mh(209, 763)], MH.tier - 0.5, MH.tier - 0.1, "sedum", "sedum");
    // the hall: its top is hipped a little, 74 ft at the north and south walls and 78'-6" over the middle half (the east elevation)
    const HALL = NORTH.map(([u, v]) => [244 + (u - 205) * 0.752, VC + (v - VC) * 0.84]);
    const hallTop = (v) => MH.hall - 0.6 - 1.4 * Math.min(1, Math.max(0, (Math.abs(v - VC) - 52) / 55));
    volume([...HALL, ...flip(HALL)], mh, MH.tier - 0.6, hallTop, "mhpanel", "mhroofm", { vs: [VC - 52, VC + 52], up: 0.6 });
    /*
     * The lobby block: its front comes to a shallow point over the main doors (the plan) under a top that peaks there and
     * sweeps down past the glass to about 51 ft at the ends (the renderings' wings). The lobby's glass, terrace to soffit
     * (19 to 47 ft), stands back under it.
     */
    const EAST = [[440, 580], [468, 579], [480, 580], ...curve([480, 580], [483, 592], [494, 594], 3), ...curve([494, 594], [495, 616], [508, 627], 4), [522, VC]];
    const LOBBY = [...EAST, ...flip(EAST.slice(0, -1))], G = [630, 750], GLASS = 497;
    const frontTop = (v) => { const d = Math.abs(v - VC) / 3.02; return d <= 21 ? MH.east - 0.4 + 1.9 * (1 - d / 21) ** 1.5 : 15.5 + (MH.east - 15.9) * (1 - (d - 21) / 15.5) ** 2; };
    const vs = [G[0], G[1], VC]; for (let k = 1; k <= 5; k++) vs.push(VC - k * 10.5, VC + k * 10.5); for (let k = 0; k < 5; k++) vs.push(VC - 63.4 - k * 9, VC + 63.4 + k * 9);
    volume(LOBBY, mh, MH.base, frontTop, "mhpanel", "mhroofm", { vs, up: 0.4, foot: (v, u) => (u > 500 && v > G[0] && v < G[1] ? 14.4 : MH.base) });
    const front = (v) => 508 + 14 * (1 - Math.abs(v - VC) / 63);      // the front's u at v
    face("mhglass", mh(GLASS, G[1]), mh(GLASS, G[0]), MH.base, 14.4, lit(1, 0));
    for (const v of G) face("mhpanel", mh(GLASS, v), mh(front(v), v), MH.base, 14.4, lit(0, v < VC ? 1 : -1));
    cap([mh(GLASS, G[0]), mh(front(G[0]), G[0]), mh(522, VC), mh(front(G[1]), G[1]), mh(GLASS, G[1])], 14.4, "mhsoffit");
    const onFront = (v) => mh(front(v) + 0.4, v);
    sign("MUSIC", onFront(748), onFront(722), 17.0, 19.3, "#4f3527", "#f6f1e7", lit(1, 0));
    sign("HALL", onFront(748), onFront(722), 14.7, 16.95, "#4f3527", "#f6f1e7", lit(1, 0));
        // the marquee: a canopy over the entry's recess at the terrace's level, its black band carried on past the doors
    box(-4508.6, -4497.95, -1723.4, -1696.5, 4.4, MH.base - 0.03, "mhrail", "paver");   // (its edges run on under the terrace)
    cap(rect(-4507.8, -4497.95, -1723.4, -1696.5), 4.4, "mhsoffit");
    face("mhrail", [-4497.95, -1722.8], [-4497.95, -1697.1], MH.base, MH.base + 1.1, lit(1, 0));
    sign("CHICAGO LOVES MUSIC", [-4497.8, -1697.25], [-4497.8, -1722.65], 4.45, 5.75, "#121315", "#f2f0ea", lit(1, 0), 6);
    // rooftop equipment behind louvered screens (assumed places; the south elevation shows them over the east end)
    box(-4549, -4535, -1712, -1693, MH.hall - 0.8, MH.hall + 2.0, "mhscreen", "mhroofm");
    box(-4522, -4514.5, -1694, -1686, 18.9, 22.4, "mhscreen", "mhroofm");
  }

  /* ---- 3. the West Garage ---- */
  {
    /*
     * Placed by the City's September 2026 plan (Steven, 2026-12-23), 5.5 m west and south of the 2025 drawing and turned
     * 1.5 degrees; OpenStreetMap's construction outline has its east wall 2-3 m further east. The facade (City file, pages
     * 23-24): shopfronts set back between dark brick piers, a deep brick band over them, the open parking level behind pale
     * posts and rails, a dark fascia.
     */
    const at = (m) => wgRect(-m, WGA + m, -m, WGB + m), SH = 0.9;    // the outline grown by m; the shopfronts' set-back
    wall(at(-SH), 0, WG.shop, (a, b, i) => (i === 1 || i === 2 ? "gshop" : "gwall"));
    cap(at(0.3), WG.shop, "gfascia", [0.7, 0.7, 0.7]); wall(at(0.3), WG.shop, WG.band, "gband"); cap(at(0.3), WG.band, "gfascia");
    wall(at(-3), WG.band, WG.deck - 0.25, "gopen"); cap(at(0.15), WG.deck - 0.25, "gfascia", [0.6, 0.6, 0.6]);
    wall(at(0.15), WG.deck - 0.25, WG.top, "gfascia"); wall(at(-0.15), WG.deck, WG.top, "gfascia", [0.8, 0.8, 0.8]);
    { const o = at(0.15), i = at(-0.15); o.forEach((p, k) => { const m = (k + 1) % 4; quad("gfascia", ...[p, o[m], i[m], i[k]].map((q) => [q[0], WG.top, q[1]]), WHITE, WHITE, 0, 1, 0.1, 0.1, 0.2, 0.2); }); }
    // the roof's parking deck, its stalls painted square to the building
    { const [a, b, c, d] = wgRect(0, WGA, 0, WGB).map((p) => [p[0], WG.deck, p[1]]), T = TILES.gdeck; quad("gdeck", a, b, c, d, WHITE, WHITE, 0, Math.round(WGA / T.w), 0, 0, WGB / T.h, WGB / T.h); }
    const CORE = [31.5, 51.5];                                      // the green core's place on the south side
    const post = (a, b, w, d, y0, y1, key) => slab(wgRect(a - w / 2, a + w / 2, b - d / 2, b + d / 2), y0, y1, key, key === "metal" ? null : key);
    for (const [n, along] of [[10, true], [12, false]]) for (let i = 0; i <= n; i++) for (const far of [0, 1]) {
      if (!along && (i === 0 || i === n)) continue;                  // (the corners' are the other sides')
      const s = (along ? WGA : WGB) * i / n, e = Math.min(Math.max(s, 0.45), (along ? WGA : WGB) - 0.45), o = far ? (along ? WGB : WGA) : 0, q = far ? -1 : 1;
      if (along && far && e > CORE[0] && e < CORE[1]) continue;
      const [a, b] = along ? [e, o + q * 0.35] : [o + q * 0.35, e], [pa, pb] = along ? [e, o + q * 0.5] : [o + q * 0.5, e];
      post(a, b, along ? 0.9 : 1.24, along ? 1.24 : 0.9, 0, WG.shop + 0.05, "gband");
      post(pa, pb, 0.34, 0.34, WG.band - 0.05, WG.deck - 0.2, "metal");
    }
    for (const y of [6.75, 7.05, 7.35]) for (const r of [wgRect(0.2, WGA - 0.2, 0.18, 0.24), wgRect(0.2, CORE[0], WGB - 0.24, WGB - 0.18), wgRect(CORE[1], WGA - 0.2, WGB - 0.24, WGB - 0.18), wgRect(0.18, 0.24, 0.2, WGB - 0.2), wgRect(WGA - 0.24, WGA - 0.18, 0.2, WGB - 0.2)]) wall(r, y, y + 0.06, "metal");
    // the stair and lift cores: the dark green one in the middle of the south side (42 ft, a part of it 47 ft), and
    // the one by the north-east corner
    slab(wgRect(...CORE, 90.5, WGB + 0.7), 0, WG.coreLow, "gcore", "gcore");
    slab(wgRect(41.5, CORE[1] - 0.05, 90.55, WGB + 0.65), WG.coreLow - 0.1, WG.coreHigh, "gcore", "gcore");
    slab(wgRect(71.3, 78, 21, 32.6), WG.deck - 0.1, 12.0, "gcore", "gcore");
    slab(wgRect(51.5, 62, 80.5, 83.5), WG.deck - 0.1, WG.deck + 1.5, "gfascia", "ucflat");   // (a small roof housing on the plan)
    sign("← PARKING", wg(54, SH - 0.1), wg(30, SH - 0.1), 1.9, 3.9, "#5e4c43", "#f1efe9", lit(0, -1));
    sign("PARKING", wg(WGA - SH + 0.1, 35), wg(WGA - SH + 0.1, 23), 1.5, 3.9, "#2f6b3f", "#bfe3b4", lit(1, 0));
  }

  /* ---- 4. the ground between them: the public sidewalks, and the project's walks, plazas and park ---- */
  {
    const Y = 0.06;                                                 // over the film's streets and lawns (0.02)
    const flat = (ring, key, y = Y) => cap(ring, y, key);
    /*
     * The sidewalks (concrete), each from the film's curb to the buildings' line. The film's streets are narrower than
     * the real ones, so these are wider than the plan's (Damen Ave's is 10.5 m there, Adams St's 5.6 m).
     */
    flat([[-4684, -1922], [-4666, -1922], [-4666, -1812], [-4675.5, -1812], [-4675.5, -1660], [-4678, -1660], [-4678.4, -1677], [-4679.4, -1726], [-4679.4, -1761], [-4680.2, -1775],
      [-4680.4, -1791], [-4681.2, -1818], [-4684, -1826]], "walk");                                          // Damen Ave, east side
    flat([[-4666, -1922], [-4648, -1922], [-4534, -1925], [-4450, -1926], [-4326, -1929], [-4289, -1930], [-4289, -1923.5], [-4350, -1923.5],
      [-4350, -1915], [-4584.5, -1915], [-4584.5, -1905], [-4666, -1905]], "walk");                                                              // Madison St, south side
    flat([[-4678, -1660], [-4460, -1660], [-4460, -1655.5], [-4388, -1655.5], [-4388, -1650.2], [-4482, -1648.2], [-4575, -1646.2], [-4657, -1644.6],
      [-4677.4, -1645.2]], "walk");                                                                          // Adams St, north side
    flat([[-4294.5, -1923.5], [-4289, -1923.5], [-4287, -1859], [-4286, -1788.8], [-4291.5, -1788.8], [-4292.5, -1859]], "walk");   // Wood St, west side
    flat(rect(-4388, -4291.5, -1792.2, -1788.8), "walk");           // the path between the two lawns south of the office building, to Wood St
    /*
     * The project's own paving (light concrete, only where the September 2026 plans show walks and plazas): the walk
     * between the garage and the arena; the walk in front of the garage's shops and the plaza east of the park between
     * the garage and the Music Hall; the Monroe St corridor along the arena's south side to Honore St; the event lawn's walks east of
     * the Music Hall; the forecourts of the atrium on Madison St and south of it (the notch is OpenStreetMap's lawn).
     * The rest of the old lots is left undrawn, so the map's own ground shows.
     */
    flat([[-4675.5, -1812], [-4584.5, -1812], [-4584.5, -1915], [-4551, -1915], [-4551, -1800], [-4393, -1800], [-4393, -1792.2], [-4388, -1792.2], [-4388, -1775],
      [-4460, -1775], [-4460, -1660], [-4675.5, -1660]], "plaza");
    flat(rect(-4421, -4382, -1915, -1893), "plaza");
    flat([[-4412, -1830], [-4348, -1830], [-4348, -1801], [-4375, -1801], [-4376, -1818], [-4393, -1801], [-4393, -1800], [-4412, -1800]], "plaza");
    const grate = (x, z) => box(x - 0.75, x + 0.75, z - 0.75, z + 0.75, Y, Y + 0.08, "grate", "grate");
    const treeInGrate = (x, z, kind, s) => { grate(x, z); plant(kind, x, Y, z, s); };
    /*
     * The parks, traced from the September 2026 landscape roof plan in its own pixels (pl): free-form lawns and leaf-shaped
     * beds behind low curbs. The plan has no legend for them: which is lawn, planting or paving is read off its drawing.
     */
    const ring = (pts) => smooth(pts.map((p) => pl(...p)));
    const lawn = (pts) => slab(ring(pts), 0, 0.2, "walk", "lawn"), bed = (pts, h = 0.4) => slab(ring(pts), 0, h, "walk", "bed"), sharp = (pts, h, top, tint) => slab(pts.map((p) => pl(...p)), 0, h, "walk", top, tint);
    const tree = (u, v, kind = "round", s = 1, y = 0.15) => { const [x, z] = pl(u, v); plant(kind, x, y, z, s * (0.9 + 0.2 * hash(u * 0.7 + v))); };
    const bench = (u, v, w, d, ang = 0) => slab(turned(...pl(u, v), w, d, ang + 0.03), 0, 0.5, "metal", "metal", [0.82, 0.78, 0.7]);
    // the West Park, north: a waisted lawn between two long beds
    lawn([[74, 456], [103, 456], [115, 470], [119, 487], [116, 505], [111, 522], [110, 540], [108, 556], [110, 570], [86, 576], [75, 566], [69, 545], [74, 525], [78, 505], [74, 485], [67, 469]]);
    bed([[47, 456], [64, 456], [60, 469], [68, 487], [71, 505], [66, 525], [61, 545], [66, 565], [76, 577], [48, 581]]);
    bed([[108, 453], [134, 453], [136, 466], [128, 480], [134, 494], [138, 505], [129, 515], [122, 525], [115, 521], [119, 505], [123, 488], [119, 470]]);
    bed([[121, 543], [137, 565], [133, 575], [115, 574]]);
    for (const [u, v, k] of [[54, 463], [60, 478, "upright"], [60, 500], [54, 520], [53, 548, "upright"], [58, 568], [120, 461], [127, 500], [122, 514, "multi"], [126, 565, "multi"], [97, 505]]) tree(u, v, k, 1.1);
    // the rounded court (25 x 37 m; the plan gives no use for it), benches on its long sides, and the smaller one south of it
    slab(smooth([[62, 595], [72, 591], [116, 584], [124, 588], [134, 636], [143, 684], [139, 690], [92, 699], [84, 696], [72, 640]].map((p) => pl(...p)), 2), 0, 0.2, "walk", "paver", [0.86, 0.79, 0.7]);
    for (const [u, v] of [[70, 627], [79, 672]]) bench(u, v, 0.9, 7, -0.17); for (const [u, v] of [[137, 636], [146, 685]]) bench(u, v, 0.9, 6, -0.17);
    bed([[47, 604], [60, 604], [68, 645], [78, 690], [72, 698], [60, 660]]);
    for (const [u, v, k] of [[139, 594], [147, 620, "upright"], [147, 632], [58, 640, "multi"], [66, 672], [50, 690]]) tree(u, v, k, 1);
    slab(smooth([[88, 713], [96, 709], [132, 703], [139, 707], [143, 731], [138, 736], [100, 743], [92, 739]].map((p) => pl(...p)), 2), 0, 0.2, "walk", "paver", [0.86, 0.79, 0.7]);
    slab(Array.from({ length: 12 }, (_, i) => pl(114 + 6 * Math.cos(i * Math.PI / 6), 723 + 6 * Math.sin(i * Math.PI / 6))), 0, 0.6, "walk", "sedum");
    // small planted plots between the court and Adams St, and the garden of round mounds
    for (const p of [[[84, 700], [106, 697], [104, 704], [88, 708]], [[120, 696], [146, 691], [147, 701], [124, 700]], [[50, 706], [69, 712], [66, 736], [54, 744], [47, 730]], [[50, 750], [68, 748], [74, 762], [60, 770], [49, 768]],
      [[49, 776], [66, 778], [68, 798], [56, 802], [47, 792]], [[104, 748], [126, 747], [130, 760], [112, 764]], [[134, 738], [147, 738], [148, 766], [138, 766]]]) bed(p);
    sharp([[84, 766], [145, 773], [136, 814], [75, 810]], 0.2, "paver", [0.86, 0.79, 0.7]);
    for (const [u, v, a, b] of [[124, 778, 15, 6], [95, 795, 10, 10], [122, 801, 11, 7]]) for (const [f, h] of [[1, 0.5], [0.55, 0.9]]) slab(Array.from({ length: 12 }, (_, i) => pl(u + f * a * Math.cos(i * Math.PI / 6), v + f * b * Math.sin(i * Math.PI / 6))), 0, h, "walk", f === 1 ? "bed" : "sedum");
    bed([[62, 812], [88, 815], [92, 826], [66, 826]]); bed([[104, 817], [146, 813], [148, 825], [106, 826]]);
    for (const [u, v, k] of [[93, 703], [137, 696, "multi"], [58, 722], [59, 758], [57, 788, "upright"], [116, 755, "multi"], [141, 745], [142, 760, "upright"], [76, 820], [140, 819]]) tree(u, v, k, 0.95);
    // the garage's park: a lawn with a row of four trees, curved beds along the shops and the easement's walk
    lawn([[124, 402], [160, 398], [212, 399], [236, 410], [242, 418], [226, 424], [180, 425], [128, 424], [116, 415]]);
    for (const u of [135, 158, 182, 206]) tree(u, 413, "round", 1.15);
    for (const p of [[[158, 375], [180, 372], [207, 374], [202, 385], [186, 391], [170, 388]], [[84, 420], [109, 396], [136, 384], [134, 394], [112, 411], [97, 424]], [[227, 384], [246, 392], [264, 405], [250, 407], [234, 398]],
      [[264, 385], [292, 383], [320, 385], [330, 408], [318, 407], [290, 405], [276, 396]], [[250, 421], [290, 420], [334, 419], [334, 426], [290, 427], [250, 427]], [[82, 373], [116, 373], [114, 385], [97, 390], [86, 384]], [[48, 402], [74, 398], [80, 408], [62, 422], [48, 424]]]) bed(p);
    for (const [u, v, k] of [[183, 380, "multi"], [60, 412], [100, 380, "multi"], [290, 394], [312, 396, "upright"], [110, 403, "multi"], [262, 424, "multi"], [320, 422, "multi"]]) tree(u, v, k, 0.9);
    for (const u of [54, 60, 66, 72]) bench(u, 384, 0.5, 4);           // (the plan's row of racks by Damen Ave)
    // north of the Music Hall: a leaf-shaped bed by the stair, then four garden rooms with tables and benches
    for (const p of [[[267, 459], [300, 461], [343, 460], [340, 477], [326, 498], [313, 501], [305, 485], [286, 471]], [[330, 511], [345, 487], [357, 479], [367, 490], [364, 511]], [[372, 458], [404, 458], [405, 474], [382, 477], [371, 468]],
      [[419, 460], [458, 459], [459, 481], [420, 480]], [[471, 458], [506, 458], [505, 467], [472, 467]], [[517, 460], [562, 458], [563, 484], [518, 481]]]) bed(p);
    for (const [u, v, k] of [[330, 468], [300, 466, "multi"], [352, 498], [387, 466], [438, 470], [545, 470], [372, 507], [430, 507], [487, 508], [554, 492], [480, 462, "multi"]]) { if (v > 490 && u > 360) treeInGrate(...pl(u, v), "round", 0.85); else tree(u, v, k, 0.95, 0.35); }
    for (const u0 of [390, 418, 471, 520]) for (let i = 0; i < 4; i++) for (const v of [490, 501]) if (Math.abs(u0 + i * 8 - 430) > 5 || v < 495) bench(u0 + i * 8 + 2, v, 0.8, 2.4);
    /*
     * Between the garage and the arena: a walk winding down from Madison St through leaf-shaped beds.
     */
    const line = [[334, 30], [345, 55], [357, 85], [364, 115], [362, 148], [350, 176], [335, 203], [331, 226], [338, 252], [353, 282], [366, 312], [369, 342], [362, 372], [354, 396]], way = [[], []];
    line.forEach((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L * 5, ny = (b[0] - a[0]) / L * 5; way[0].push([p[0] - nx, p[1] - ny]); way[1].unshift([p[0] + nx, p[1] + ny]); });
    slab(ring([...way[0], ...way[1]]), 0, 0.12, "paver", "paver", [0.84, 0.76, 0.66]);
    for (const p of [[[331, 98], [338, 86], [348, 100], [344, 118], [334, 112]], [[343, 128], [354, 128], [353, 150], [342, 170], [337, 150]], [[346, 190], [355, 205], [357, 224], [354, 248], [347, 256], [340, 240], [339, 212]],
      [[336, 280], [348, 296], [357, 314], [350, 330], [340, 324], [335, 302]], [[340, 340], [352, 336], [360, 346], [352, 366], [343, 360]], [[371, 116], [378, 116], [378, 142], [372, 158], [368, 150], [372, 132]], [[365, 270], [372, 274], [378, 300], [378, 334], [374, 312], [370, 290]]]) bed(p);
    for (const [u, v, k] of [[339, 103, "upright"], [346, 142, "upright"], [349, 215, "multi"], [348, 240, "upright"], [344, 305, "upright"], [349, 350, "multi"], [374, 128, "multi"]]) tree(u, v, k, 0.75, 0.35);
    /*
     * East of the Music Hall (the plan; the lawn in use for a concert on BrickVisual's terrace rendering): the event lawn,
     * 26 x 56 m, a paved circle in a small square with boulders, and a grove of four rows of six trees.
     */
    slab([[586, 494], [663, 494], [663, 660], [586, 660]].map((p) => pl(...p)), 0, 0.2, "walk", "lawn");
    slab(Array.from({ length: 20 }, (_, i) => pl(623 + 17 * Math.cos(i * Math.PI / 10), 691 + 17 * Math.sin(i * Math.PI / 10))), 0, 0.16, "walk", "paver", [0.86, 0.79, 0.7]);
    slab(Array.from({ length: 12 }, (_, i) => pl(623 + 5.5 * Math.cos(i * Math.PI / 6), 691 + 5.5 * Math.sin(i * Math.PI / 6))), 0, 0.55, "walk", "sedum");
    for (const [u, v, a] of [[592, 672, 0.4], [604, 668, 1.2], [642, 668, 0.2], [655, 673, 0.9], [592, 712, 1], [605, 715, 0.3], [641, 714, 1.3], [655, 709, 0.6]]) slab(smooth(turned(...pl(u, v), 2.4, 1.7, a), 2), 0, 0.7, "walk", "walk", [0.86, 0.85, 0.83]);
    for (const u of [594, 611, 637, 654]) for (let k = 0; k < 6; k++) treeInGrate(...pl(u, 726 + 17 * k), "round", 0.8 + 0.12 * hash(u + k));
    for (let x = -4496; x < -4398; x += 9) treeInGrate(x, -1783, "round", 0.85 + 0.25 * hash(x * 0.7));   // the Monroe St corridor's row, along the arena
    /*
     * Street trees in grates along the curbs, 9 m apart (ASSUMED: the plan's street trees, without their exact places),
     * a mix of round and upright crowns: `line` runs with the sidewalk on its left, the trees `o` metres in from the curb.
     */
    const streetTrees = (line, o = 1.6, step = 9) => {
      for (let i = 0; i + 1 < line.length; i++) {
        const [ax, az] = line[i], [bx, bz] = line[i + 1], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
        const n = Math.max(1, Math.floor(L / step)), lead = (L - (n - 1) * step) / 2;
        for (let k = 0; k < n; k++) {
          const s = lead + k * step, x = ax + ux * s + uz * o, z = az + uz * s - ux * o, h = hash(x * 0.17 + z * 0.29);
          treeInGrate(x, z, h < 0.62 ? "round" : "upright", 0.95 + 0.3 * hash(h * 91));
        }
      }
    };
    streetTrees([[-4684, -1914], [-4684, -1830]]);                  // Damen Ave, north and south of the Monroe St corridor
    streetTrees([[-4680.2, -1771], [-4679.4, -1722], [-4678.2, -1667]]);
    streetTrees([[-4296, -1929.8], [-4326, -1929], [-4450, -1926], [-4534, -1925], [-4648, -1922], [-4674, -1922]]);   // Madison St
    streetTrees([[-4668, -1645], [-4575, -1646.2], [-4482, -1648.2], [-4392, -1650.1]]);   // Adams St
    streetTrees([[-4289, -1920], [-4287, -1859], [-4286.2, -1800]], 1.3);   // Wood St
  }

  for (const [k, g] of Object.entries(acc)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.pos, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(g.col, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.uvs, 2));
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, map: tileTexture(TILES[k]), side: THREE.DoubleSide }));
    mesh.name = k;
    group.add(mesh);
  }
  {                                                                 // the signs: a row of the canvas each
    const cv = document.createElement("canvas"), P = [], U = [], C = []; cv.width = cv.height = 1024;
    const c = cv.getContext("2d");
    SIGNS.forEach((s, r) => {
      c.save(); c.translate(0, r * 128); c.fillStyle = s.bg; c.fillRect(0, 0, 1024, 128);
      c.fillStyle = s.fg; c.font = '700 92px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.textBaseline = "middle"; c.textAlign = "center";
      if (s.spacing && "letterSpacing" in c) c.letterSpacing = s.spacing + "px";
      const f = Math.min(1, s.w * 0.94 / c.measureText(s.text).width);
      c.translate(s.w / 2, 68); c.scale(f, 1); c.fillText(s.text, 0, 0); c.restore();
      const u1 = s.w / 1024, v0 = 1 - (r * 128 + 124) / 1024, v1 = 1 - (r * 128 + 4) / 1024, e = [0.002, v0 + 0.004];
      for (const q of s.quads) {
        const at = (p, y, back) => [p[0] - (back ? 0.5 * q.n[0] : 0), y, p[1] - (back ? 0.5 * q.n[1] : 0)], { A, B, y0, y1 } = q;
        const add = (pts, uv, k) => { for (const i of [0, 1, 2, 0, 2, 3]) { P.push(...pts[i]); U.push(...uv[i]); C.push(k, k, k); } }, edge = [e, e, e, e];
        add([at(A, y0), at(B, y0), at(B, y1), at(A, y1)], [[0, v0], [u1, v0], [u1, v1], [0, v1]], q.shade);
        for (const [a, b, ya, yb] of [[A, A, y0, y1], [B, B, y0, y1]]) add([at(a, ya), at(b, ya, 1), at(b, yb, 1), at(a, yb)], edge, q.shade * 0.85);
        for (const y of [y0, y1]) add([at(A, y), at(B, y), at(B, y, 1), at(A, y, 1)], edge, q.shade * 0.8);
      }
    });
    const t = new THREE.CanvasTexture(cv), geo = new THREE.BufferGeometry(); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    geo.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); geo.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, vertexColors: true, side: THREE.DoubleSide }));
    m.name = "signs"; group.add(m);
  }

  /*
   * The trees (ASSUMED species looks): a round crown, an upright one and a multi-stem one, each a trunk mesh and a
   * crown mesh of instances (under 80 triangles a crown), shaded toward the sun in their vertex colours; each instance
   * turned, sized and tinted from a seed.
   */
  if (trees) {
    const blob = (P, C, [cx, cy, cz, rx, ry, seg, rings], seed) => {
      const pt = (i, j) => {                                       // ring i (0 the top pole .. rings the bottom), step j
        const th = Math.PI * i / rings, ph = 2 * Math.PI * (j % seg) / seg + (i % 2) * Math.PI / seg;
        const r = i === 0 || i === rings ? 1 : 0.9 + 0.2 * hash(seed + i * 13.1 + (j % seg) * 3.7);
        return [Math.sin(th) * Math.cos(ph) * r, Math.cos(th) * r, Math.sin(th) * Math.sin(ph) * r];
      };
      const v = (n) => {
        P.push(cx + n[0] * rx, cy + n[1] * ry, cz + n[2] * rx);
        const s = Math.min(1.15, 0.6 + 0.42 * Math.max(0, n[0] * SUN.x + n[1] * SUN.y + n[2] * SUN.z) + 0.12 * n[1]);
        C.push(s, s, s);
      };
      for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) {
        const a = pt(i, j), b = pt(i, j + 1), c = pt(i + 1, j), d = pt(i + 1, j + 1);
        if (i > 0) { v(a); v(b); v(c); }
        if (i < rings - 1) { v(b); v(d); v(c); }
      }
    };
    const stem = (P, C, [x0, z0], [x1, y1, z1], r) => {            // a five-sided stem from the ground (sunk 0.3 m) to y1
      for (let j = 0; j < 5; j++) {
        const a = 2 * Math.PI * j / 5, b = 2 * Math.PI * (j + 1) / 5, s = lit(Math.cos((a + b) / 2), Math.sin((a + b) / 2));
        const q = [[x0 + r * Math.cos(a), -0.3, z0 + r * Math.sin(a)], [x0 + r * Math.cos(b), -0.3, z0 + r * Math.sin(b)],
          [x1 + 0.6 * r * Math.cos(b), y1, z1 + 0.6 * r * Math.sin(b)], [x1 + 0.6 * r * Math.cos(a), y1, z1 + 0.6 * r * Math.sin(a)]];
        for (const n of [0, 2, 1, 0, 3, 2]) { P.push(...q[n]); C.push(s, s, s); }
      }
    };
    const KINDS = {
      round: { crowns: [[0, 4.4, 0, 2.6, 2.2, 8, 5]], stems: [[[0, 0], [0, 3.4, 0], 0.17]], tints: ["#4f7a3a", "#5c8a42", "#678f45"] },
      upright: { crowns: [[0, 5.0, 0, 1.6, 3.3, 8, 5]], stems: [[[0, 0], [0, 3.0, 0], 0.15]], tints: ["#55803c", "#4a7034", "#5f8a3f"] },
      multi: { crowns: [[0.9, 3.5, 0, 1.5, 1.3, 6, 3], [-0.5, 3.8, 0.8, 1.4, 1.2, 6, 3], [-0.4, 3.3, -0.9, 1.3, 1.2, 6, 3]],
        stems: [[[0.15, 0], [0.7, 3.0, 0], 0.08], [[-0.1, 0.1], [-0.4, 3.3, 0.6], 0.08], [[-0.1, -0.1], [-0.3, 2.9, -0.7], 0.08]],
        tints: ["#6f9a4c", "#7fa452", "#86a04a"] },
    };
    const crownMat = new THREE.MeshBasicMaterial({ vertexColors: true }), barkMat = new THREE.MeshBasicMaterial({ vertexColors: true, color: "#5e4e40" });
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color(), tmp = new THREE.Color();
    for (const [kind, K] of Object.entries(KINDS)) {
      const list = TREES[kind];
      if (!list.length) continue;
      const parts = [["crown", crownMat], ["trunk", barkMat]].map(([part, mat]) => {
        const P = [], C = [];
        if (part === "crown") K.crowns.forEach((c, i) => blob(P, C, c, i * 7.7 + kind.length));
        else K.stems.forEach(([a, b, r]) => stem(P, C, a, b, r));
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
        geo.setAttribute("color", new THREE.Float32BufferAttribute(C, 3));
        const im = new THREE.InstancedMesh(geo, mat, list.length);
        im.name = `trees-${kind}-${part}`;
        group.add(im);
        return im;
      });
      list.forEach(([x, y, z, s], i) => {
        const h = hash(x * 0.37 + z * 0.53), hs = 0.88 + 0.24 * hash(h * 37.1);
        m4.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, 2 * Math.PI * h), new THREE.Vector3(s, s * hs, s));
        parts[0].setMatrixAt(i, m4); parts[1].setMatrixAt(i, m4);
        const t = hash(h * 53.9) * (K.tints.length - 1), k = Math.floor(t);
        col.set(K.tints[k]).lerp(tmp.set(K.tints[Math.min(k + 1, K.tints.length - 1)]), t - k);
        parts[0].setColorAt(i, col);
      });
    }
  }
  group.userData.site = project1901Site(origin);
  group.userData.phases = PROJECT_1901_PHASES;
  return group;
}
