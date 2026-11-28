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
//   4. the ground between them (Steven, 2026-11-28: "draw the sidewalks and walkways between buildings"): the
//      sidewalks of Damen Ave, Madison St, Adams St and Wood St; the walk between the garage and the arena; the park
//      and plaza between the garage and the Music Hall; the Monroe St corridor along the arena's south side; the West
//      Park beside Damen Ave; the walk east of the Music Hall; the atrium's forecourts; planters and planting strips.
// Not drawn: the rest of Phase 1 (the South Garage and its 233-room hotel, "Southeast Building (NIC)" on the September
// 2026 site plan), every later phase, and any tree, person or car.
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
//     covers (30 m chamfers) is from the same grid. The look is from Wikimedia Commons photographs (refs/project-1901/
//     SOURCES.md): warm grey precast, tall dark window strips in threes between white pipes, small square windows
//     over them, a pale canopy band over a dark stone base, "UNITED CENTER" in blue under the eave, a white roof.
//   - The ground: the September 2026 landscape roof plan (1" = 150'; 0.327 m a pixel at 140 dpi) for what is paved,
//     planted or lawn between the three buildings and where the walks run; the film's own curbs (assets/city-wide.js,
//     from OpenStreetMap) for the sidewalks' outer edges; OpenStreetMap's lawns east and south of the office building
//     (drawn by the film itself) for the path between them and the notch in the south forecourt. The plan shows about
//     21 m between the garage and the arena where the model has 9 to 13 m (the garage placed from Damen Ave as on the
//     plan, the arena as OpenStreetMap has it): not settled.
//   Assumed: the Music Hall's north-south extents where no elevation dimensions them (the east block), its chamfered
//   corners (the west elevation shows shoulders; 7 m), which roofs are planted, the stair as ten plain steps; the
//   garage's bay width (8.8 m), its cores' plan sizes and the roof's stall lines; the United Center's window bays
//   (20 m apart), its doors, and the signs' sizes; no trees, people or cars. The film's ground is flat. On the ground:
//   the sidewalks' widths (they reach to the film's curbs, and its streets are narrower than the real ones); every
//   planter's and lawn's size and place (the plan's are free-form: these are plain rectangles in the same parts of
//   the site); the West Park as four lawns and a walk; the grove east of the Music Hall as three beds; the planting
//   strips along the curbs (14 m long, 5 m apart) standing in for the plan's street trees.
//   Reference images: refs/project-1901/SOURCES.md
//   Size: 2,136 triangles, 27 materials (one mesh per material; canvas textures of 1024 px at most).
//
//   import * as THREE from "three";
//   import { buildProject1901, project1901Site } from "./project-1901.js";
//   scene.add(buildProject1901({ THREE }));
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

// Heights, metres above the street
const UC = { corner: 23.9, crown: 42.3, parapet: 0.8, atrium: 21.5, office: 25.9, penthouse: 30.6 };
const MH = { base: 5.8, tier: 11.9, east: 20.1, hall: 23.9 };       // 19 ft, 39 ft, 66 ft, 78 ft 6 in
const WG = { shop: 4.4, band: 6.3, deck: 8.85, top: 9.75, coreLow: 12.8, coreHigh: 14.3 };   // P2 slab ~18'-10", roof 29', parapet 32', cores 42' and 47'

export function buildProject1901({ THREE, origin = FILM_ORIGIN }) {
  const group = new THREE.Group();
  group.name = "project-1901";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  const F = localiser(FILM_ORIGIN), ll = (pts) => pts.map(([lon, lat]) => F(lon, lat));
  const SUN = new THREE.Vector3(0.42, 0.78, 0.46).normalize();     // from the south-east, high (the film's)
  const lit = (nx, nz) => 0.74 + 0.34 * Math.max(0, nx * SUN.x + nz * SUN.z);
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const WHITE = [1, 1, 1];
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
      c.fillStyle = "#c08a6c"; c.fillRect(0, 0, 10, 5.8); courses(c, 10, 5.8, 0.3, "rgba(120,70,50,0.25)");
      c.fillStyle = "#2a2d31"; c.fillRect(0.55, 0, 8.9, 4.7); c.fillStyle = "#3d4a55"; c.fillRect(0.55, 2.6, 8.9, 2.1);
      c.fillStyle = "rgba(230,180,110,0.22)"; c.fillRect(0.55, 0.2, 8.9, 2.3);
      c.fillStyle = "#17181a"; for (let x = 0.55; x <= 9.46; x += 1.483) c.fillRect(x - 0.04, 0, 0.08, 4.7); c.fillRect(0.55, 2.6, 8.9, 0.08);
    } },
    mhbrick: { w: 4, h: 4, paint: (c) => { c.fillStyle = "#a5664c"; c.fillRect(0, 0, 4, 4); courses(c, 4, 4, 0.25, "rgba(90,45,30,0.3)"); } },
    mhribs: { w: 4, h: 5.8, full: true, paint: (c) => {              // the perforated metal screen: upright ribs
      for (let x = 0, i = 0; x < 4; x += 0.25, i++) { c.fillStyle = i % 2 ? "#5e3524" : "#7b4a33"; c.fillRect(x, 0, 0.26, 5.8); }
      c.fillStyle = "#4a2a1d"; c.fillRect(0, 5.5, 4, 0.3);
    } },
    mhmetal: { w: 9, h: 6, paint: (c) => metal(c, "#6b4a3b", 1) },   // metal panel cladding
    mhdark: { w: 9, h: 6, paint: (c) => metal(c, "#4d382d", 2) },    // embossed metal panel cladding, darker in the drawings
    mhroof: { w: 8, h: 8, paint: (c) => { c.fillStyle = "#5b5550"; c.fillRect(0, 0, 8, 8); c.fillStyle = "#544e49"; c.fillRect(0, 0, 8, 0.12); c.fillRect(0, 0, 0.12, 8); } },
    paver: { w: 8, h: 8, paint: (c) => { c.fillStyle = "#b5b1a7"; c.fillRect(0, 0, 8, 8); c.fillStyle = "#a5a197"; for (let k = 0; k < 8; k++) { c.fillRect(k, 0, 0.05, 8); c.fillRect(0, k, 8, 0.05); } } },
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
    // the ground: the public sidewalks' concrete and the lawns (the plazas reuse the terrace's pavers and planting)
    walk: { w: 6, h: 6, paint: (c) => { c.fillStyle = "#c4c1b8"; c.fillRect(0, 0, 6, 6); c.fillStyle = "#b2afa6"; for (let k = 0; k < 6; k += 1.5) { c.fillRect(k, 0, 0.05, 6); c.fillRect(0, k, 6, 0.05); } } },
    lawn: { w: 8, h: 8, paint: (c) => { c.fillStyle = "#7fa56a"; c.fillRect(0, 0, 8, 8); c.fillStyle = "rgba(255,255,255,0.05)"; for (let k = 0; k < 8; k += 2) c.fillRect(k, 0, 1, 8); } },
  };
  function metal(c, base, s) {                                     // panels 3 m x 2 m, each a little off the next
    c.fillStyle = base; c.fillRect(0, 0, 9, 6);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      c.fillStyle = `rgba(${hash(s + i * 3 + j + 0.5) < 0.5 ? "255,220,190" : "0,0,0"},${(0.006 + 0.014 * hash(s * 5 + i + j * 7.3)).toFixed(3)})`;
      c.fillRect(i * 3, j * 2, 3, 2);
    }
    c.fillStyle = "rgba(20,10,8,0.55)";
    for (let x = 0; x < 9; x += 3) c.fillRect(x, 0, 0.06, 6);
    for (let y = 0; y < 6; y += 2) c.fillRect(0, y, 9, 0.06);
  }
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
    wall(atrium, 0, UC.atrium, "glass"); cap(atrium, UC.atrium, "ucflat");
    wall(office, 0, UC.office, "office"); cap(office, UC.office, "ucflat");
    box(-4377, -4365, -1896, -1844, UC.office, UC.penthouse, "ucflat", "ucflat", [0.9, 0.9, 0.9]);
  }

  /* ---- 2. the Music Hall ---- */
  {
    // the base: OpenStreetMap's outline, clockwise from the north-west corner, with the walls' finishes off the four
    // elevations (f: frames with storefronts, b: brick infill, r: the perforated metal screen)
    const BASE = [[-4632.6, -1774.7, "f"], [-4614.8, -1775.0, "b"], [-4614.6, -1766.8, "b"], [-4609.0, -1767.0, "b"], [-4604.3, -1764.7, "b"],
      [-4601.8, -1760.8, "b"], [-4601.7, -1755.9, "f"], [-4582.5, -1756.4, "r"], [-4538.5, -1757.4, "f"], [-4499.5, -1758.3, "f"], [-4498.7, -1722.9, "b"],
      [-4507.8, -1722.7, "b"], [-4507.2, -1697.0, "b"], [-4498.4, -1697.3, "f"], [-4497.6, -1659.3, "f"], [-4527.9, -1658.6, "r"], [-4576.4, -1657.6, "f"],
      [-4629.9, -1656.4, "f"], [-4630.6, -1678.1, "b"], [-4631.6, -1726.4, "f"]];
    const KEY = { f: "mhframe", b: "mhbrick", r: "mhribs" }, base = BASE.map(([x, z]) => [x, z]);
    wall(base, 0, MH.base, (a, b, i) => KEY[BASE[i][2]]);
    cap(base, MH.base, "paver");
    // the terrace's planting, along the north and west edges, and the pavilion on it
    box(-4598, -4514, -1755.5, -1747, MH.base, MH.base + 0.35, "sedum", "sedum");
    box(-4630.5, -4617.5, -1744, -1672, MH.base, MH.base + 0.35, "sedum", "sedum");
    box(-4629, -4619, -1756, -1747, MH.base, 11.6, "mhdark", "mhroof");
    // the landscape feature stair, up from the plaza on Monroe St to the terrace, rising to the west
    for (let i = 0; i < 10; i++) box(-4601.7 + i * 1.9, -4601.7 + (i + 1) * 1.9, -1766.5, -1756.6, 0, MH.base * (10 - i) / 10, "paver", "paver");
    // the tier at the balcony level, the hall, and the east block
    box(-4614, -4510.5, -1743.6, -1661.4, MH.base, MH.tier, "mhmetal", "mhroof");
    box(-4612.5, -4603.5, -1740, -1665, MH.tier, MH.tier + 0.3, "sedum", "sedum");
    const hall = oct(-4601.5, -4527.5, -1737.9, -1667.2, 7);
    wall(hall, MH.tier, MH.hall, (a, b, i) => (i % 2 ? "mhdark" : "mhmetal"));
    cap(hall, MH.hall - 0.4, "mhroof");
    box(-4527.5, -4510.5, -1740, -1668, MH.tier, MH.east, "mhdark", "mhroof");
  }

  /* ---- 3. the West Garage ---- */
  {
    const G = rect(-4666, -4578, -1916, -1813);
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
    const planter = (x0, x1, z0, z1, top = "sedum", h = 0.45) => box(x0, x1, z0, z1, Y, Y + h, "walk", top);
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
    flat(rect(-4578, -4551, -1915, -1800), "paver");
    flat(rect(-4666, -4578, -1813, -1775), "paver");
    flat(rect(-4614.8, -4578, -1775, -1756), "paver");
    flat(rect(-4578, -4500, -1800, -1757.5), "paver");
    flat([[-4500, -1800], [-4393, -1800], [-4393, -1792.2], [-4388, -1792.2], [-4388, -1775], [-4500, -1775]], "paver");
    flat(rect(-4500, -4460, -1775, -1660), "paver");
    flat(rect(-4508.5, -4500, -1723.5, -1696.5), "paver");          // (the recess in the Music Hall's east wall)
    flat(rect(-4421, -4382, -1915, -1893), "paver");
    flat([[-4412, -1830], [-4348, -1830], [-4348, -1801], [-4375, -1801], [-4376, -1818], [-4393, -1801], [-4393, -1800], [-4412, -1800]], "paver");
    // the West Park, between Damen Ave's sidewalk and the Music Hall: a walk along the hall, four lawns (schematic)
    flat(rect(-4666, -4629, -1775, -1660), "paver");
    for (const [z0, z1] of [[-1771.5, -1748], [-1744, -1720], [-1716, -1692], [-1688, -1664]]) planter(-4663.5, -4640.5, z0, z1, "lawn", 0.15);
    // planters: south of the garage, north of the Music Hall, down the walk beside the arena, east of the Music Hall
    for (const [x0, x1] of [[-4662, -4648], [-4645, -4636], [-4632, -4618], [-4614, -4600], [-4596, -4582]]) planter(x0, x1, -1810.5, -1801);
    for (const [x0, x1] of [[-4574, -4560], [-4556, -4542], [-4538, -4524], [-4520, -4506]]) planter(x0, x1, -1778, -1766);
    for (const [z0, z1] of [[-1908, -1892], [-1884, -1868], [-1860, -1844], [-1836, -1820]]) planter(-4573.5, -4570.5, z0, z1);
    planter(-4497.5, -4494.5, -1771, -1727); planter(-4497.5, -4494.5, -1693, -1663);
    for (const x0 of [-4490, -4481, -4472]) planter(x0, x0 + 3, -1711, -1664);   // (the plan's grove of trees in the paving, as three beds)
    /*
     * Planting strips along a curb, between it and the sidewalk: `line` runs with the sidewalk on its left, each strip
     * `len` long and `gap` from the next, from o0 to o1 metres in from the curb.
     */
    const parkway = (line, o0 = 0.7, o1 = 2.5, len = 14, gap = 5) => {
      for (let i = 0; i + 1 < line.length; i++) {
        const [ax, az] = line[i], [bx, bz] = line[i + 1], L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
        const n = Math.floor((L - gap) / (len + gap)), lead = (L - n * len - (n - 1) * gap) / 2;
        const P = (s, o) => [ax + ux * s + uz * o, az + uz * s - ux * o];
        for (let k = 0; k < n; k++) { const s = lead + k * (len + gap); flat([P(s, o0), P(s + len, o0), P(s + len, o1), P(s, o1)], "lawn", Y + 0.03); }
      }
    };
    parkway([[-4684, -1914], [-4684, -1830]]);                      // Damen Ave, north and south of the Monroe St corridor
    parkway([[-4680.2, -1771], [-4679.4, -1722], [-4678.2, -1667]]);
    parkway([[-4296, -1929.8], [-4326, -1929], [-4450, -1926], [-4534, -1925], [-4648, -1922], [-4674, -1922]]);   // Madison St
    parkway([[-4668, -1645], [-4575, -1646.2], [-4482, -1648.2], [-4392, -1650.1]]);   // Adams St
    parkway([[-4286.2, -1800], [-4287, -1859], [-4289, -1920]]);    // Wood St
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
  group.userData.site = project1901Site(origin);
  group.userData.phases = PROJECT_1901_PHASES;
  return group;
}
