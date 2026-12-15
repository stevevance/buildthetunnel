// The 1901 Project: the United Center (1901 W Madison St, Near West Side) and the first two buildings of the mixed-use
// development planned on its parking lots, for the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a
// shareable module like obama-center.js and salt-shed.js. The site is about 2.9 km west of the tunnel under Clinton St
// and 3 km south-west of the Chicago/Halsted stop, so the film sees it from above (the aerial shot over Chicago/Halsted
// and its 360 view), not from the cab.
//
// Drawn (Steven, 2026-11-28: "the only objects that need to be rendered now"):
//   1. the United Center as it stands (HOK Sport, 1994; the east atrium and office building, 2017);
//   2. the Music Hall at the south-west corner (Damen Ave, Monroe St to Adams St), as designed;
//   3. the West Garage, west of the arena (Damen Ave, Madison St to Monroe St), as designed;
//   4. the ground between them (Steven, 2026-11-28: "draw the sidewalks and walkways between buildings"; 2026-12-13:
//      light concrete, paving only the walks and plazas, landscaping): light concrete sidewalks on Damen Ave, Madison
//      St, Adams St and Wood St (#e6e3dc) and plazas (#dedad2): the walk between the garage and the arena, the walk in
//      front of the garage's shops and the plaza between the garage and the Music Hall, the Monroe St corridor along
//      the arena's south side, the atrium's forecourts, the walk east of the Music Hall, the West Park's walks. The rest
//      of the old lots is left undrawn, so the map's own ground shows.
//   5. the landscaping (2026-12-13): lawns with soft mowing stripes and planting beds in the West Park and the park
//      between the garage and the Music Hall, with clusters of shade trees; street trees in grates every 9 m along all
//      four streets; trees in grates in front of the garage's shops and down the Monroe St corridor; the grove east of
//      the Music Hall on three beds; on the Music Hall's terrace (pale pavers, #e2ded5), rows of low planters along the
//      guard and seven small multi-stem trees in planters. Three crown looks (round, upright, multi-stem; at most 72
//      triangles a crown), as instances, each turned, sized and tinted from a seed; `trees: false` leaves them out.
// Not drawn: the rest of Phase 1 (the South Garage and its 233-room hotel, "Southeast Building (NIC)" on the September
// 2026 site plan), every later phase, and any person, car or parking lot.
//
// A baked version (2026-12-13): model-library/project-1901/refs/bake.py bakes Cycles lighting (sky and sun from SUN, soft shadows, AO,
// bevels, concrete noise, grime) into unlit textures, as model-library/project-1901/parts/project-1901-baked.glb, in the same local
// axes and origin as this module built with { origin: PROJECT_1901_CENTRE }.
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
//     stair" at the north-west. The volumes' extents are scaled off the elevations (2.65 px/ft at 140 dpi): the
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
//   - The West Garage: the September 2026 site plan and landscape roof plan (parking on the roof), 88 x 103 m; RIOS's
//     sections and renderings (rev. 04.21.2026): level P2 18'-10", roof 29', building height low 42', high 47' (the
//     dark green stair and lift core on the south side); retail storefronts under a deep dark-brick band, an open
//     parking level behind slim posts, a dark fascia; "PARKING" signs on Madison St and facing the arena.
//   - Footprints and positions: the two City plans, registered on the PD's property lines (Damen Ave, Wood St,
//     Madison St, Adams St: OpenStreetMap's centre lines less half the right of way), 0.424 m a pixel at 110 dpi and
//     0.327 at 140 dpi. OpenStreetMap's own outlines of the two buildings under construction (November 2026, through
//     the Chicago Cityscape CLI) agree with them to 1-2 m: the Music Hall is OSM's outline (relation 21789622, way
//     1571540734); the garage's OSM outline (way 1571540732) matches on three sides but stops 21 m short of Madison
//     St, where both City plans carry the building to a 10 ft setback, so the plans are followed.
//   - The United Center: the footprint, the atrium and the office building are OpenStreetMap's (ways 205221993,
//     750458683, 750458682). Heights from Cook County's 2022 LiDAR (ISGS IL_Cook_DSM_2022 / DTM_2022, a 10 m grid;
//     ground 181.0 m NAVD88): the roof's crown 42.3 m, arching north-south (42.3 - 0.00255 dz^2) and falling to the east
//     and west ends beyond a middle part 60 m wide that stands about 1.6 m proud; the eaves 31-33 m; the four corner
//     blocks 23.9 m; the atrium 21.5 m; the office building 25.9 m, its penthouse 31.3 m. The octagon the high roof
//     covers (30 m chamfers) is from the same grid. The look is from Wikimedia Commons photographs (model-library/project-1901/refs/
//     SOURCES.md): warm grey precast, tall dark window strips in threes between white pipes, small square windows
//     over them, a pale canopy band over a dark stone base, "UNITED CENTER" in blue under the eave, a white roof.
//   - The ground: the September 2026 landscape roof plan (1" = 150'; 0.327 m a pixel at 140 dpi) for what is paved,
//     planted or lawn between the three buildings and where the walks run; the film's own curbs (assets/city-wide.js,
//     from OpenStreetMap) for the sidewalks' outer edges; OpenStreetMap's lawns east and south of the office building
//     (drawn by the film itself) for the path between them and the notch in the south forecourt. The plan shows about
//     21 m between the garage and the arena where the model has 9 to 13 m (the garage placed from Damen Ave as on the
//     plan, the arena as OpenStreetMap has it): not settled.
//   Assumed: the Music Hall's north-south extents where no elevation dimensions them (the east block), which roofs are
//   planted, the stair as ten plain steps with a stepped bed beside it; the roofs' light grey membrane (no source shows
//   them; the colour Steven's); the rooftop equipment screens' places and sizes; the wings' flare (shape and 15.5 m ends, from the
//   renderings' perspective); the letters' and the marquee's sizes; the panels' sizes and tones; the guard's height
//   (1.1 m); the soffit's depth (3 m); the canopy over the entry recess (4.4 m to the terrace); the
//   garage's bay width (8.8 m), its cores' plan sizes and the roof's stall lines; the United Center's window bays
//   (20 m apart), its doors, and the signs' sizes; no trees, people or cars. The film's ground is flat. On the ground:
//   the sidewalks' widths (they reach to the film's curbs, and its streets are narrower than the real ones); every
//   planter's and lawn's size and place (the plan's are free-form: these are plain rectangles in the same parts of
//   the site); the grove east of the Music Hall as three beds.
//   ASSUMED (2026-12-13, the landscaping, invented where the plans show none): the West Park as three lawns between a
//   walk along the hall and two cross walks; the park between the garage and the Music Hall as one lawn, the plaza east
//   of it paved; the beds' places and sizes; every tree's species look, place, size and tint (clusters on a jittered
//   7 m grid; the corridor's row 9 m apart, 27 m off the arena's south wall; the shops' row 9.5 m apart); the street
//   trees' spacing (9 m) and their places 1.3-1.6 m in from the film's curbs, in 1.5 m grates; the terrace's planters
//   (4 x 1.1 m, 0.55 m tall, 0.9 m in from the guard) and its seven trees' places; the paving's joints (2 m plazas,
//   1.5 m sidewalks, 0.6 x 1.2 m terrace pavers).
//   Reference images: model-library/project-1901/project-1901.md
//   Size: 19,303 triangles (the trees' instances counted each), 39 materials (one mesh per material, the trees six
//   instanced meshes on two; canvas textures of 1024 px at most). Before the landscaping (2026-12-13): 2,483 and 35;
//   before the Music Hall's refinement (2026-12-03): 2,136 and 27.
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

// The Music Hall's base (OpenStreetMap's outline, film metres, clockwise from the north-west corner, each point with
// the finish of the wall that starts there; see the Music Hall below) and the West Garage's rectangle [x0, x1, z0, z1]
const MH_BASE = [[-4632.6, -1774.7, "f"], [-4614.8, -1775.0, "b"], [-4614.6, -1766.8, "b"], [-4609.0, -1767.0, "b"], [-4604.3, -1764.7, "b"],
  [-4601.8, -1760.8, "b"], [-4601.7, -1755.9, "f"], [-4582.5, -1756.4, "r"], [-4538.5, -1757.4, "f"], [-4499.5, -1758.3, "f"], [-4498.7, -1722.9, "b"],
  [-4507.8, -1722.7, "e"], [-4507.2, -1697.0, "b"], [-4498.4, -1697.3, "f"], [-4497.6, -1659.3, "f"], [-4527.9, -1658.6, "r"], [-4576.4, -1657.6, "f"],
  [-4603.4, -1657.0, "d"], [-4613.4, -1656.8, "f"], [-4622.9, -1656.6, "d"], [-4629.9, -1656.4, "f"], [-4630.6, -1678.1, "b"], [-4631.6, -1726.4, "f"]];
const WG_RECT = [-4666, -4578, -1916, -1813];

// [west, south, east, north], curb to curb: Damen Ave's and Wood St's curbs, Madison St's and Adams St's (film metres
// -4684 to -4286 and -1930 to -1645)
export const PROJECT_1901_BBOX = (() => {
  const KX = 111320 * Math.cos(FILM_ORIGIN[1] * Math.PI / 180), r = (v) => Math.round(v * 1e6) / 1e6;
  return [r(FILM_ORIGIN[0] - 4684 / KX), r(FILM_ORIGIN[1] + 1645 / 111070), r(FILM_ORIGIN[0] - 4286 / KX), r(FILM_ORIGIN[1] + 1930 / 111070)];
})();

// Every building the model draws (the United Center, its atrium and office building, the Music Hall's base, the West
// Garage), for the Development Map's `replaces`: flat closed rings [x, z, x, z, ...] of local metres round origin, the
// same form as lakeShore400BuildingFootprints(). x east, z south. (The Music Hall's upper volumes stand inside its base.)
export function project1901BuildingFootprints(origin = FILM_ORIGIN) {
  const [ox, oz] = shift(origin), F = localiser(FILM_ORIGIN);
  const [x0, x1, z0, z1] = WG_RECT;
  const rings = [...[UC_OUTLINE, UC_ATRIUM, UC_OFFICE].map((r) => r.map(([lon, lat]) => F(lon, lat))), MH_BASE.map(([x, z]) => [x, z]),
    [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]];
  return rings.map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}

// Heights, metres above the street
const UC = { corner: 23.9, crown: 42.3, parapet: 0.8, atrium: 21.5, office: 25.9, penthouse: 30.6 };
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
    c.fillStyle = "#63666a"; c.fillRect(0, 0, 20, 7.6);             // the dark stone base
    if (win) {                                                      // the doors' glass
      c.fillStyle = "#31404c"; c.fillRect(1.2, 0.3, 17.6, 3.6);
      c.fillStyle = "#c9ced2"; for (let x = 1.2; x <= 18.81; x += 1.6) c.fillRect(x - 0.05, 0.3, 0.1, 3.6);
      c.fillRect(1.2, 2.6, 17.6, 0.1);
    }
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
    ucwall: { w: 20, h: 34, px: [320, 544], paint: (c) => ucWall(c, true) },
    ucplain: { w: 20, h: 34, px: [320, 544], paint: (c) => ucWall(c, false) },
    ucflat: { w: 8, h: 8, paint: (c) => { c.fillStyle = "#9c9d9b"; c.fillRect(0, 0, 8, 8); c.fillStyle = "#909290"; c.fillRect(0, 0, 8, 0.1); c.fillRect(0, 0, 0.1, 8); } },
    ucroof: { w: 164, h: 124, px: [512, 384], paint: (c) => {       // the white roof: seams, the raised middle part, the ridge strip
      c.fillStyle = "#e6e5de"; c.fillRect(0, 0, 164, 124);
      c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(51, 0, 62, 124);
      c.fillStyle = "rgba(120,122,118,0.26)"; for (let x = 4; x < 164; x += 6.5) c.fillRect(x, 0, 0.35, 124);
      c.fillStyle = "rgba(110,112,108,0.5)"; c.fillRect(50.6, 0, 0.8, 124); c.fillRect(112.6, 0, 0.8, 124);
      c.fillStyle = "#d2d3cd"; c.fillRect(0, 59, 164, 6);
    } },
    glass: { w: 6, h: 4.3, paint: (c) => {                          // the atrium's curtain wall
      const g = c.createLinearGradient(0, 0, 0, 4.3); g.addColorStop(0, "#4f7189"); g.addColorStop(1, "#86a8bd");
      c.fillStyle = g; c.fillRect(0, 0, 6, 4.3);
      c.fillStyle = "#cfd8de"; for (let x = 0; x < 6; x += 1.5) c.fillRect(x, 0, 0.07, 4.3); c.fillRect(0, 0, 6, 0.14);
    } },
    office: { w: 6, h: 4.3, paint: (c) => {                         // the office building: precast with ribbon windows
      c.fillStyle = "#c2b8a6"; c.fillRect(0, 0, 6, 4.3); c.fillStyle = "#3d5263"; c.fillRect(0, 1.2, 6, 2.1);
      c.fillStyle = "#aeb6bb"; for (let x = 0; x < 6; x += 1.5) c.fillRect(x, 1.2, 0.07, 2.1);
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
    gopen: { w: 8.8, h: 2.3, fit: true, full: true, paint: (c) => {  // the open parking level: a pale post each bay, a cable rail
      c.fillStyle = "#2c2927"; c.fillRect(0, 0, 8.8, 2.3); c.fillStyle = "#b9b4ab"; c.fillRect(0, 0, 0.32, 2.3);
      c.fillStyle = "rgba(190,185,175,0.6)"; for (const y of [0.45, 0.75, 1.05]) c.fillRect(0, y, 8.8, 0.035);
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
  // a sign: `text` on a panel from A to B (left to right as it is read), y0 to y1
  const sign = (name, text, A, B, y0, y1, bg, fg, shade, spacing = 0) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), cv = document.createElement("canvas");
    cv.height = 128; cv.width = Math.min(1024, Math.round(128 * L / (y1 - y0)));
    const c = cv.getContext("2d");
    c.fillStyle = bg; c.fillRect(0, 0, cv.width, 128);
    c.fillStyle = fg; c.font = '700 92px "Helvetica Neue", Helvetica, Arial, sans-serif'; c.textBaseline = "middle"; c.textAlign = "center";
    if (spacing && "letterSpacing" in c) c.letterSpacing = spacing + "px";
    const tw = c.measureText(text).width, s = Math.min(1, cv.width * 0.94 / tw);
    c.translate(cv.width / 2, 68); c.scale(s, 1); c.fillText(text, 0, 0);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([A[0], y0, A[1], B[0], y0, B[1], B[0], y1, B[1], A[0], y0, A[1], B[0], y1, B[1], A[0], y1, A[1]], 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2));
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(shade, shade, shade), side: THREE.DoubleSide }));
    m.name = name; group.add(m);
  };

  /* ---- 1. the United Center ---- */
  {
    const [UX, UZ] = F(...PROJECT_1901_CENTRE);                    // (-4486, -1856) in the film's metres
    // the roof's height (the 2022 LiDAR): an arch north-south, falling away east and west of the raised middle
    const roofH = (x, z) => {
      const a = Math.abs(x - UX), dz = z - UZ;
      const e = a < 28 ? 0 : a < 34 ? 1.76 * (a - 28) / 6 : 1.5 + 0.0032 * (a - 25) ** 2;
      return UC.crown - 0.00255 * dz * dz - e;
    };
    // where the windows are: the middle of each long side and of each end; u runs with the wall so the groups are
    // centred (the ends get two, either side of their middle)
    const ucSide = (a, b) => {
      const ew = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]), mx = (a[0] + b[0]) / 2 - UX, mz = (a[1] + b[1]) / 2 - UZ;
      const win = ew ? Math.abs(mx) < 48 && Math.abs(mz) > 50 : Math.abs(mz) < 20 && Math.abs(mx) > 70, k = win ? "ucwall" : "ucplain";
      return ew ? { k, u0: (a[0] - UX) / 20 + 0.5, u1: (b[0] - UX) / 20 + 0.5 } : { k, u0: (a[1] - UZ) / 20, u1: (b[1] - UZ) / 20 };
    };
    const outline = ll(UC_OUTLINE);
    wall(outline, 0, UC.corner, ucSide, WHITE, 1);                 // the whole footprint to the corner blocks' roofs
    cap(outline, UC.corner, "ucflat");
    // the high part: an octagon on the footprint's four faces, its walls up to the roof's edge
    const OCT = [[UX - 51, UZ - 61.5], [UX + 51, UZ - 61.5], [UX + 78.5, UZ - 20], [UX + 78.5, UZ + 20], [UX + 51, UZ + 61.5], [UX - 51, UZ + 61.5], [UX - 81.5, UZ + 28], [UX - 81.5, UZ - 28]];
    const edge = dense(OCT, 7);
    edge.forEach((a, i) => {
      const b = edge[(i + 1) % edge.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), s = ucSide(a, b), k = lit((b[1] - a[1]) / len, -(b[0] - a[0]) / len), c = [k, k, k];
      const ya = roofH(a[0], a[1]) + UC.parapet, yb = roofH(b[0], b[1]) + UC.parapet;
      quad(s.k, [a[0], UC.corner, a[1]], [b[0], UC.corner, b[1]], [b[0], yb, b[1]], [a[0], ya, a[1]], c, c, s.u0, s.u1, UC.corner / 34, UC.corner / 34, yb / 34, ya / 34);
    });
    // the roof, as rings drawn in toward the middle
    const rv = ([x, z]) => {
      const e = 1.5, nx = -(roofH(x + e, z) - roofH(x - e, z)) / (2 * e), nz = -(roofH(x, z + e) - roofH(x, z - e)) / (2 * e);
      const s = 0.62 + 0.5 * Math.max(0, (nx * SUN.x + SUN.y + nz * SUN.z) / Math.hypot(nx, 1, nz));
      return { v: [x, roofH(x, z), z], c: [s, s, s], u: (x - UX) / 164 + 0.5, w: (z - UZ) / 124 + 0.5 };
    };
    const pull = (p, f) => [UX + (p[0] - UX) * f, UZ + (p[1] - UZ) * f], FS = [1, 0.88, 0.74, 0.6, 0.45, 0.3, 0.15, 0];
    for (let j = 0; j + 1 < FS.length; j++) edge.forEach((a, i) => {
      const b = edge[(i + 1) % edge.length], q = [rv(pull(a, FS[j])), rv(pull(b, FS[j])), rv(pull(b, FS[j + 1])), rv(pull(a, FS[j + 1]))];
      for (const n of [0, 1, 2, 0, 2, 3]) put("ucroof", q[n].v, q[n].c, q[n].u, q[n].w);
    });
    // "UNITED CENTER" under the eave on Madison St and on the south side (blue letters on the precast)
    sign("sign-uc-north", "UNITED CENTER", [UX + 31, UZ - 61.8], [UX - 31, UZ - 61.8], 29.4, 32.2, "#ada597", "#1f4fa3", lit(0, -1), 14);
    sign("sign-uc-south", "UNITED CENTER", [UX - 31, UZ + 61.8], [UX + 31, UZ + 61.8], 29.4, 32.2, "#ada597", "#1f4fa3", lit(0, 1), 14);
    // the 2017 east addition: the glass atrium and the office building, with its penthouse
    const atrium = ll(UC_ATRIUM), office = ll(UC_OFFICE);
    // (the atrium's walls along the arena's east side and the office building's west side stand in those walls: left out,
    // so no two share a plane)
    const onWall = (p) => [...office, ...outline].some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.05);
    wall(atrium, 0, UC.atrium, (a, b) => (onWall(a) && onWall(b) ? null : "glass")); cap(atrium, UC.atrium, "ucflat");
    wall(office, 0, UC.office, "office"); cap(office, UC.office, "ucflat");
    box(-4377, -4365, -1896, -1844, UC.office, UC.penthouse, "ucflat", "ucflat", [0.9, 0.9, 0.9]);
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
     * The terrace's guard, round the base's roof: none where the feature stair arrives (the base's wall at x -4601.7)
     * or round the entry's recess, which the marquee's canopy bridges (the guard runs along its front instead).
     */
    const inRecess = (p) => p[0] > -4508.5 && p[0] < -4498 && p[1] > -1723.5 && p[1] < -1696.5;
    wall(base, MH.base, MH.base + 1.1, (a, b) => ((Math.abs(a[0] + 4601.75) < 0.3 && Math.abs(b[0] + 4601.75) < 0.3) || (inRecess(a) && inRecess(b)) ? null : "mhrail"));
    const shade3 = (nx, ny, nz) => 0.74 + 0.34 * Math.max(0, nx * SUN.x + ny * SUN.y + nz * SUN.z), tone = (s) => [s, s, s];
    // one upright face from A to B ([x, z]), y0 to y1, in tile k, with its shade
    const face = (k, A, B, y0, y1, s) => {
      const T = TILES[k], L = Math.hypot(B[0] - A[0], B[1] - A[1]), u1 = T.fit ? Math.max(1, Math.round(L / T.w)) : L / T.w;
      const v0 = T.full ? 0 : y0 / T.h, v1 = T.full ? 1 : y1 / T.h, lo = tone(s * 0.92), hi = tone(s);
      quad(k, [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], lo, hi, 0, u1, v0, v0, v1, v1);
    };
    /*
     * A volume run west to east from x0 to x1, standing on y0, its top following `prof` ([z, y] from north to south):
     * its top in topKey(i) between points i and i + 1 (a roof key is mapped in plan, the cladding by height), its ends
     * and sides in `side`; foot(z, east) is where an end wall starts (higher over the east lobby's glass).
     */
    const prism = (x0, x1, y0, prof, topKey, side, foot = () => y0) => {
      const S = TILES[side];
      for (let i = 0; i + 1 < prof.length; i++) {
        const [za, ha] = prof[i], [zb, hb] = prof[i + 1], dz = zb - za, dh = hb - ha, L = Math.hypot(dz, dh);
        const k = topKey(i), T = TILES[k], c = tone(shade3(0, dz / L, -dh / L)), v = (z, h) => (k === side ? h / T.h : z / T.h);
        quad(k, [x0, ha, za], [x1, ha, za], [x1, hb, zb], [x0, hb, zb], c, c, x0 / T.w, x1 / T.w, v(za, ha), v(za, ha), v(zb, hb), v(zb, hb));
        for (const [x, nx, east] of [[x0, -1, false], [x1, 1, true]]) {
          const yb = foot((za + zb) / 2, east), s = lit(nx, 0);
          if (Math.max(ha, hb) <= yb) continue;
          quad(side, [x, yb, za], [x, yb, zb], [x, hb, zb], [x, ha, za], tone(s * 0.92), tone(s), za / S.w, zb / S.w, yb / S.h, yb / S.h, hb / S.h, ha / S.h);
        }
      }
      const [zn, hn] = prof[0], [zs, hs] = prof[prof.length - 1];
      face(side, [x0, zn], [x1, zn], y0, hn, lit(0, -1));
      face(side, [x0, zs], [x1, zs], y0, hs, lit(0, 1));
    };
    /*
     * The terrace (assumed, after the landscape roof plan's "elevated park & plaza"): rows of low planters 0.9 m in from
     * the guard along the north and west edges, 4 m long with 0.8 m gaps; a few small multi-stem trees in square
     * planters; a bed at the south-west corner; and the pavilion. The guard's line slopes a little, so each planter is
     * placed off it: zN(x) along the north edge, xW(z) along the west.
     */
    const zN = (x) => (x > -4614.8 ? -1755.9 - 0.0235 * (x + 4601.7) : -1774.7), xW = (z) => -4632.6 + 0.0207 * (z + 1774.7);
    const PT = MH.base + 0.55;
    const row = (a, b, at) => { const n = Math.floor((b - a + 0.8) / 4.8); for (let k = 0; k < n; k++) at(a + k * 4.8, a + k * 4.8 + 4); };
    row(-4598.5, -4503, (x0, x1) => { const z = zN((x0 + x1) / 2) + 0.9; box(x0, x1, z, z + 1.1, MH.base, PT, "walk", "sedum"); });
    row(-4628.5, -4617, (x0, x1) => box(x0, x1, -1773.8, -1772.7, MH.base, PT, "walk", "sedum"));
    row(-1771, -1758.5, (z0, z1) => { const x = xW((z0 + z1) / 2) + 0.9; box(x, x + 1.1, z0, z1, MH.base, PT, "walk", "sedum"); });
    row(-1745.5, -1660, (z0, z1) => { const x = xW((z0 + z1) / 2) + 0.9; box(x, x + 1.1, z0, z1, MH.base, PT, "walk", "sedum"); });
    box(-4626, -4616, -1661.2, -1658.6, MH.base, MH.base + 0.4, "walk", "sedum");
    for (const [x, z] of [[-4623.5, -1765], [-4622.5, -1732], [-4622.5, -1704], [-4622.5, -1678], [-4588, -1750], [-4562, -1750.5], [-4536, -1751]]) {
      box(x - 1.1, x + 1.1, z - 1.1, z + 1.1, MH.base, MH.base + 0.7, "walk", "bed");
      plant("multi", x, MH.base + 0.5, z, 0.85);
    }
    box(-4629, -4619, -1756, -1747, MH.base, 11.6, "mhpanel", "mhroofm");
    // the landscape feature stair, up from the plaza on Monroe St to the terrace, rising to the west, with a bed beside it
    // (each step and bed runs 10 cm into the higher one west of it, so neighbours share no wall; the bed stops 10 cm short
    // of the steps)
    for (let i = 0; i < 10; i++) box(-4601.7 + i * 1.9 - (i ? 0.1 : 0), -4601.7 + (i + 1) * 1.9, -1766.5, -1759.6, 0, MH.base * (10 - i) / 10, "paver", "paver");
    for (let i = 0; i < 5; i++) box(-4601.7 + i * 3.8 - (i ? 0.1 : 0), -4601.7 + (i + 1) * 3.8, -1759.5, -1756.6, 0, MH.base * (5 - i) / 5 + 0.4, "walk", "sedum");
    // the tier at the balcony level (39 ft) and its planted strip
    box(-4614, -4527.5, -1743.6, -1661.4, MH.base, MH.tier, "mhpanel", "mhroofm");
    box(-4612.5, -4603.5, -1740, -1665, MH.tier, MH.tier + 0.3, "sedum", "sedum");
    /*
     * The hall (78'-6"): on the east elevation its top rises from about 74 ft at the north and south walls to 78'-6"
     * over the middle half; the plain walls of the south and north elevations stand straight up from the tier.
     */
    const HZ = [-1737.9, -1667.2], hallProf = [];
    for (let k = 0; k <= 10; k++) {
      const z = HZ[0] + (HZ[1] - HZ[0]) * k / 10, d = Math.abs(z - (HZ[0] + HZ[1]) / 2);
      hallProf.push([z, MH.hall - 1.4 * Math.min(1, Math.max(0, (d - 17) / 18.35))]);
    }
    prism(-4601.5, -4527.5, MH.tier, hallProf, () => "mhroofm", "mhpanel");
    /*
     * The east front (the lobby block, 66 ft): its top arches about 1 m over the middle and, past the glass, sweeps
     * down in a flare to about 51 ft at the north and south ends (the renderings' wings; the April elevations show
     * plain steps there). Its face stands 3.5 m in from the base's east wall (the south elevation's cantilever); the
     * lobby's glass, terrace to soffit (19 to 47 ft), is set 3 m further back under the cladding.
     */
    const ZC = -1702.5, G = [-1723.4, -1679.9], frontProf = [];
    const frontH = (d) => (d <= 24 ? MH.east + 1.0 * (1 - (d / 24) ** 2) : 15.5 + (MH.east - 15.5) * (1 - (d - 24) / 17.1) ** 2);
    const zs = new Set([...G]);
    for (let k = 0; k <= 6; k++) { zs.add(ZC - 24 - 17.1 * k / 6); zs.add(ZC + 24 + 17.1 * k / 6); }
    for (let d = -20; d <= 20; d += 4) zs.add(ZC + d);
    for (const z of [...zs].sort((a, b) => a - b)) frontProf.push([z, frontH(Math.abs(z - ZC))]);
    // (its west end 10 cm inside the hall and the tier)
    prism(-4527.6, -4501, MH.base, frontProf, (i) => (Math.abs((frontProf[i][0] + frontProf[i + 1][0]) / 2 - ZC) > 24 ? "mhpanel" : "mhroofm"), "mhpanel",
      (z, east) => (east && z > G[0] && z < G[1] ? 14.4 : MH.base));
    face("mhglass", [-4504, G[1]], [-4504, G[0]], MH.base, 14.4, lit(1, 0));
    face("mhpanel", [-4504, G[0]], [-4501, G[0]], MH.base, 14.4, lit(0, -1));
    face("mhpanel", [-4504, G[1]], [-4501, G[1]], MH.base, 14.4, lit(0, 1));
    cap(rect(-4504, -4501, G[0], G[1]), 14.4, "mhsoffit");
    sign("sign-music", "MUSIC", [-4500.85, -1679.2], [-4500.85, -1688.2], 17.2, 19.9, "#4f3527", "#f6f1e7", lit(1, 0));
    sign("sign-hall", "HALL", [-4500.85, -1679.2], [-4500.85, -1688.2], 14.6, 17.1, "#4f3527", "#f6f1e7", lit(1, 0));
    // the marquee: a canopy over the entry's recess at the terrace's level, its black band carried on past the doors
    box(-4507.8, -4497.95, -1722.8, -1697.1, 4.4, MH.base, "mhrail", "paver");
    cap(rect(-4507.8, -4497.95, -1722.8, -1697.1), 4.4, "mhsoffit");
    face("mhrail", [-4497.95, -1722.8], [-4497.95, -1697.1], MH.base, MH.base + 1.1, lit(1, 0));
    sign("sign-marquee", "CHICAGO LOVES MUSIC", [-4497.8, -1679.9], [-4497.8, -1722.8], 4.45, 5.75, "#121315", "#f2f0ea", lit(1, 0), 6);
    // rooftop equipment behind louvered screens (assumed places; the south elevation shows them over the east end)
    box(-4549, -4535, -1712, -1693, MH.hall - 0.3, MH.hall + 2.4, "mhscreen", "mhroofm");
    box(-4524, -4515, -1692, -1684, 20.3, 22.6, "mhscreen", "mhroofm");
  }

  /* ---- 3. the West Garage ---- */
  {
    const G = rect(...WG_RECT);
    // shops on the south (the park and plaza) and the east (the arena); service doors on Damen Ave and Madison St
    wall(G, 0, WG.shop, (a, b, i) => (i === 1 || i === 2 ? "gshop" : "gwall"));
    wall(grow(G, 0.6), WG.shop, WG.band, "gband"); cap(grow(G, 0.6), WG.band, "gfascia");
    wall(grow(G, -0.4), WG.band, WG.deck - 0.25, "gopen");
    wall(grow(G, 0.4), WG.deck - 0.25, WG.top, "gfascia");
    cap(grow(G, 0.4), WG.deck, "gdeck");                            // the roof's parking deck, inside the fascia
    // the stair and lift cores: the dark green one in the middle of the south side (42 ft, a part of it 47 ft), and
    // the one by the north-east corner
    box(-4633.5, -4614.8, -1826, -1812.3, 0, WG.coreLow, "gcore", "gcore");
    box(-4624, -4614.8, -1826, -1812.3, WG.coreLow, WG.coreHigh, "gcore", "gcore");
    box(-4595.5, -4589, -1893.3, -1883.4, WG.deck, 12.0, "gcore", "gcore");
    sign("sign-parking-north", "← PARKING", [-4612, -1916.15], [-4636, -1916.15], 1.9, 3.9, "#5e4c43", "#f1efe9", lit(0, -1));
    sign("sign-parking-east", "PARKING", [-4577.85, -1875], [-4577.85, -1887], 1.5, 3.9, "#2f6b3f", "#bfe3b4", lit(1, 0));
  }

  /* ---- 4. the ground between them: the public sidewalks, and the project's walks, plazas and park ---- */
  {
    const Y = 0.06;                                                 // over the film's streets and lawns (0.02)
    const flat = (ring, key, y = Y) => cap(ring, y, key);
    /*
     * The sidewalks (concrete), each from the film's curb to the buildings' line. The film's streets are narrower than
     * the real ones, so these are wider than the plan's (Damen Ave's is 10.5 m there, Adams St's 5.6 m).
     */
    flat([[-4684, -1922], [-4666, -1922], [-4666, -1660], [-4678, -1660], [-4678.4, -1677], [-4679.4, -1726], [-4679.4, -1761], [-4680.2, -1775],
      [-4680.4, -1791], [-4681.2, -1818], [-4684, -1826]], "walk");                                          // Damen Ave, east side
    flat([[-4666, -1922], [-4648, -1922], [-4534, -1925], [-4450, -1926], [-4326, -1929], [-4289, -1930], [-4289, -1923.5], [-4350, -1923.5],
      [-4350, -1915], [-4666, -1915]], "walk");                                                              // Madison St, south side
    flat([[-4678, -1660], [-4460, -1660], [-4460, -1655.5], [-4388, -1655.5], [-4388, -1650.2], [-4482, -1648.2], [-4575, -1646.2], [-4657, -1644.6],
      [-4677.4, -1645.2]], "walk");                                                                          // Adams St, north side
    flat([[-4294.5, -1923.5], [-4289, -1923.5], [-4287, -1859], [-4286, -1788.8], [-4291.5, -1788.8], [-4292.5, -1859]], "walk");   // Wood St, west side
    flat(rect(-4388, -4291.5, -1792.2, -1788.8), "walk");           // the path between the two lawns south of the office building, to Wood St
    /*
     * The project's own ground (pavers): the walk between the garage and the arena; the park and plaza between the
     * garage and the Music Hall; the Monroe St corridor along the arena's south side to Honore St; the walk east of the
     * Music Hall; the forecourts of the atrium on Madison St and south of it (the notch is OpenStreetMap's lawn).
     */
    /*
     * The project's own paving (light concrete, only where the September 2026 plans show walks and plazas): the walk
     * between the garage and the arena; the walk in front of the garage's shops and the plaza east of the park between
     * the garage and the Music Hall; the Monroe St corridor along the arena's south side to Honore St; the walk east of
     * the Music Hall; the forecourts of the atrium on Madison St and south of it (the notch is OpenStreetMap's lawn).
     * The rest of the old lots is left undrawn, so the map's own ground shows.
     */
    flat(rect(-4578, -4551, -1915, -1800), "plaza");
    flat(rect(-4666, -4578, -1813, -1805), "plaza");
    flat(rect(-4624, -4578, -1805, -1775), "plaza");
    flat(rect(-4614.8, -4578, -1775, -1756), "plaza");
    flat(rect(-4578, -4500, -1800, -1757.5), "plaza");
    flat([[-4500, -1800], [-4393, -1800], [-4393, -1792.2], [-4388, -1792.2], [-4388, -1775], [-4500, -1775]], "plaza");
    flat(rect(-4500, -4460, -1775, -1660), "plaza");
    flat(rect(-4508.5, -4500, -1723.5, -1696.5), "plaza");          // (the recess in the Music Hall's east wall)
    flat(rect(-4421, -4382, -1915, -1893), "plaza");
    flat([[-4412, -1830], [-4348, -1830], [-4348, -1801], [-4375, -1801], [-4376, -1818], [-4393, -1801], [-4393, -1800], [-4412, -1800]], "plaza");
    /*
     * Landscape (ASSUMED where the plans show none; laid out to the plan's parts): the West Park between Damen Ave's
     * sidewalk and the Music Hall, a walk along the hall and two cross walks between three lawns, with beds and clusters
     * of shade trees; the park between the garage and the Music Hall, a lawn with a bed and a cluster of trees.
     */
    const bed = (x0, x1, z0, z1, h = 0.35) => box(x0, x1, z0, z1, Y, Y + h, "plaza", "bed");
    flat(rect(-4637, -4631, -1775, -1660), "plaza");
    flat(rect(-4666, -4637, -1746, -1742), "plaza"); flat(rect(-4666, -4637, -1692, -1688), "plaza");
    const LAWNS = [[-4666, -4637, -1775, -1746], [-4666, -4637, -1742, -1692], [-4666, -4637, -1688, -1660], [-4666, -4624, -1805, -1775]];
    for (const [x0, x1, z0, z1] of LAWNS) flat(rect(x0, x1, z0, z1), "lawn");
    bed(-4663, -4655, -1771, -1764); bed(-4650, -4640, -1722, -1713); bed(-4664, -4654, -1684, -1677); bed(-4641, -4634, -1801, -1794);
    // shade trees in clusters on the lawns: a jittered 8.5 m grid, a cell kept where a coarse seeded field says so
    LAWNS.forEach(([x0, x1, z0, z1], j) => {
      for (let x = x0 + 4; x < x1 - 3; x += 7) for (let z = z0 + 4; z < z1 - 3; z += 7) {
        const s = x * 0.13 + z * 0.71 + j * 17;
        if (hash(Math.floor((x - x0) / 14) * 3.1 + Math.floor((z - z0) / 14) * 7.7 + j) < 0.35 && hash(s) < 0.8) continue;
        if (hash(s * 1.3) < 0.12) continue;
        plant(hash(s * 2.1) < 0.72 ? "round" : "upright", x + (hash(s * 3.3) - 0.5) * 2.5, Y, z + (hash(s * 4.7) - 0.5) * 2.5, 1.0 + 0.4 * hash(s * 5.9));
      }
    });
    // planting beds: north of the Music Hall, down the walk beside the arena, beside and east of the Music Hall (the
    // plan's grove, its trees on the three beds)
    for (const [x0, x1] of [[-4574, -4560], [-4556, -4542], [-4538, -4524], [-4520, -4506]]) bed(x0, x1, -1772, -1765);
    for (const [z0, z1] of [[-1908, -1892], [-1884, -1868], [-1860, -1844], [-1836, -1820]]) bed(-4573.5, -4570.5, z0, z1);
    bed(-4497.5, -4494.5, -1771, -1727); bed(-4497.5, -4494.5, -1693, -1663);
    for (const x0 of [-4490, -4481, -4472]) {
      bed(x0, x0 + 3, -1711, -1664);
      for (let z = -1706.5; z < -1666; z += 9.5) plant(hash(x0 + z) < 0.5 ? "multi" : "round", x0 + 1.5, Y + 0.25, z, 0.75 + 0.25 * hash(z * 0.3 + x0));
    }
    // trees in grates: the walk in front of the garage's shops, and a row down the Monroe St corridor
    const grate = (x, z) => box(x - 0.75, x + 0.75, z - 0.75, z + 0.75, Y, Y + 0.08, "grate", "grate");
    const treeInGrate = (x, z, kind, s) => { grate(x, z); plant(kind, x, Y, z, s); };
    for (let x = -4660; x < -4582; x += 9.5) treeInGrate(x, -1808.2, "upright", 0.8 + 0.2 * hash(x));
    for (let x = -4572; x < -4398; x += 9) treeInGrate(x, -1783, "round", 0.85 + 0.25 * hash(x * 0.7));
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
