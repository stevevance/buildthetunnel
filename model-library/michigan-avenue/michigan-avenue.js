/*
 * The buildings facing Michigan Avenue from Randolph St to Roosevelt Rd ("the Michigan Avenue streetwall"), for Chicago
 * Cityscape's Real-Time Development Map; standalone, not in the film. Built in three runs into this one module, each a
 * "segment" of BUILDINGS below:
 *   randolph-monroe   (run 1, built)  the west side, Randolph St to Monroe St, one building deep
 *   monroe-congress   (run 2, built)  the west side Monroe to Congress, plus the Art Institute on the east side
 *   congress-roosevelt(run 3, built)  the west side Congress Pkwy to Roosevelt Rd, one building deep
 *
 * Coordinates: local metres, x east, y up, z south, about `origin` (default MICHIGAN_AVENUE_CENTRE):
 * x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. y = 0 is the Michigan Ave sidewalk, which the 2022
 * Cook County LiDAR puts at 181.06-181.29 m NAVD88 (bare earth 4 m east of each facade) along this run; walls start
 * 0.5 m below it. Footprints are OSM's rings as they are (the street grid here is within 0.3 degrees of true north).
 *
 * MEASURED (run 1)
 *   - Footprints: OSM, the way or relation on each entry (model-library/michigan-avenue/refs/footprints.json, osm*.ql, 2026-12-13).
 *   - Heights: 2022 Cook County LiDAR, ISGS DSM minus the DTM on the sidewalk, sampled on a 3 m grid inside every
 *     footprint (model-library/michigan-avenue/refs/lidar-buildings.py, lidar-grid.csv, lidar-map.py). Each part's `top` is the
 *     median of its roof cells, rounded to 0.5 m; where a building steps, the parts' outlines are read off the 3 m
 *     grid (+-2 m). Ridge tops are the highest roof returns.
 * ASSUMED (from the Commons photos in model-library/michigan-avenue/refs/ and published storey counts; see SOURCES.md)
 *   - Storey counts, ground-storey heights, bay widths, mullions per bay, pier and cornice sizes, every material.
 *   - The Cultural Center's two domes (Tiffany, Healy & Millet) as low glass hipped skylight housings where the LiDAR
 *     reads 30-34 m over the 28 m roof; its light wells are roofed over. The 6 N Michigan tower top as a low hip.
 *   - Gable roofs of the University Club and the Monroe Building (ridges east-west, eaves and ridge from the LiDAR).
 *   - Party walls: plain common brick wherever a wall rises above a neighbour in the model.
 *
 * RUN 2 (monroe-congress): 112 S Michigan (Illinois Athletic Club), Lake View, Peoples Gas, Borg-Warner, Symphony Center
 * (Orchestra Hall and the hall behind), Railway Exchange (Santa Fe), Straus (310 S), 316 S, McCormick, Chicago Club,
 * Fine Arts annex, Fine Arts, the Auditorium (Michigan to Wabash, tower on Congress); and east of Michigan the Art
 * Institute (Allerton Building, the wings along and over the Metra tracks, the east wings round McKinlock Court, the
 * Modern Wing with its flying carpet) and its Columbus Drive building. 104 S (the Monroe Building) is run 1's.
 *   MEASURED: footprints from OSM (model-library/michigan-avenue/refs/footprints-run2*.json, osm-run2*.ql); every `top` from the 2022
 *     LiDAR (lidar-run2.py: medians of 3-5 m DSM cells above the sidewalk; text height maps for the parts' outlines):
 *     e.g. Peoples Gas 83.0, Borg-Warner 83.5, Railway Exchange 74.0, Straus 87.5 with its tower's pyramid to 128 and
 *     beehive to 137 (LiDAR max 137.1), McCormick 81.0, Fine Arts 47.0, Auditorium 43.5 / 47.0 front / tower 71.0 and
 *     74.5, Orchestra Hall 37.5 / hall 31.5; Allerton 19.5 over a court at 11.0, its skylights 23-25.5; Modern Wing
 *     19.5 and 21.0, the carpet 24.6-25.2 (LiDAR 24-27). Sidewalk in front of the museum 181.49 m NAVD88 (y = 0 is
 *     kept at the west sidewalk's level; the 0.3 m difference is not modelled).
 *   ASSUMED: the Straus Building's ring and parts (OSM has none; outline, light court and tower read off the LiDAR at
 *     3 m), its tower walls to 110 m; the Auditorium's theatre roofed over at 43.5 (the LiDAR reads 30-36 m inside);
 *     the Columbus Drive building's parts on the Michigan grade (its own grade is 1.4 m lower); the carpet's blade
 *     pitch (1.6 m) and posts (12 m grid); every storey count, bay, style and material (Commons photos for the
 *     Allerton, Modern Wing, Peoples Gas, Railway Exchange, Fine Arts; the rest assumed). No lions (artwork). The
 *     Nichols Bridgeway is the millennium-park model's: the Modern Wing's west wall is drawn plain where it lands.
 *   KIT ADDITIONS: style `front: "west"` (walls facing east become the plain `back`: the museum); extras
 *     { type: "pin", at: [lon, lat] x 1e6, y0, w, h, look } and { type: "carpet", rect, y0, y1, look, blade,
 *     posts: { rect, y0, step } }; look `aluminium`.
 *
 * RUN 3 (congress-roosevelt), north to south: Congress Plaza Hotel, 600 S (Columbia's Alexandroff Campus Center),
 * Spertus Institute, Columbia's 618 S and 624 S (South Campus), the Blackstone, the Hilton (the Stevens), Le Meridien
 * Essex, Essex on the Park, East-West University (816 S), Johnson Publishing (820 S), Crane Co. (836 S), the Standard
 * Oil Building (900 block), 1000M, the Graphic Arts Building (1006 S), Columbia's Music Center (1014 S), the Grant Park
 * Hotel (1100 S), 1130 S Michigan (Eleven Thirty), 1142 S, the Columbian. 20 buildings.
 *   1000M (1000 S Michigan, OSM way 1013794039) is its own model now, model-library/1000m-thousand-m/ (2026-12-15): its entry
 *     is gone from BUILDINGS, so this module no longer draws it, trims walls against it or hides OSM for it.
 *   MEASURED: footprints from OSM (footprints-run3.json from osm-run3.json via osm-run3.py); tops from the 2022 LiDAR
 *     (lidar-run3.py, 3-4 m DSM cells above the sidewalk DTM, which reads 180.59-181.08 m NAVD88 here, up to 0.6 m
 *     below y = 0; not modelled): Congress Plaza 46.5 north / 55.5 south / 42.0, 19.5, 14.5 and courts, from its 4 m
 *     map; 600 S 61.5; Spertus 49.5; 618 S 39.0; 624 S 56.5; Blackstone 80.0 eaves, mansard to 86.5 (LiDAR max 86.7);
 *     the Hilton 82.0 wings, 84-86 centre, its central block 106.0 (max 107.6), light courts 16.5, tiled from its 4 m
 *     map; Le Meridien Essex 40.5; 816 S 18.5; Johnson Publishing 52.5; Crane 49.0; Standard Oil 85.5 with a court at
 *     43.0 and 16.5; 1000M's podium 13.0; Graphic Arts 31.0; Music Center 15.5; Grant Park Hotel 28.0 / 10.5; 1130 S's
 *     garage 7.5; 1142 S 30.5; the Columbian's podium 26.0.
 *   ASSUMED: the glass towers' heights (the LiDAR has almost no returns on their glass: Essex on the Park reads 10-44 m):
 *     Essex on the Park 189 m and 1000M 240 m and the Columbian 158 m (OSM height tags), 1130 S 131.5 m (CTBUH,
 *     131.4 m, 43 floors); the towers' outlines on their podiums (1000M, 1130 S, the Columbian); the Standard Oil
 *     Building's ring and parts (OSM has none; read off the LiDAR probe, named from the Tichnor postcard); every storey
 *     count, bay, style and material (viewed: the Commons photos of the Blackstone, the Congress and 1000M, and the
 *     postcard for the Stevens' and Standard Oil's brick and terracotta; the rest assumed). Courts inside the Hilton and the Congress are walled
 *     in the building's own brick or stone (style `party`), the glass towers' exposed side walls in glass.
 *   Not built: Getz Theater, the Merle Reskin Theatre and the Hilton's garage and halls behind (they face Wabash or the
 *     side streets, not Michigan).
 *   OSM's rings overlap their neighbours by 1-1.5 m at most party lines here (and 5 m at 1000M / Graphic Arts); the
 *     kit's one-owner rule (below) trims the overlapping walls.
 *
 * THE KIT (for runs 2 and 3: read this header, the exports, KIT and STYLE; then append entries to BUILDINGS)
 *   A building entry:
 *     { id, name, seg, osm, ring: [[lon, lat] x 1e6 ...] (OSM outer ring, either winding, not closed),
 *       parts: [{ top, y0 = 0, rect: [w, s, e, n] x 1e6 (default: the whole ring), roof: { type: "gable"|"hip",
 *                 rise, along: "long"|"short" }, crown: true (pinnacles at its corners), style: {overrides} }],
 *       style: { ...STYLE overrides }, extras: [{ type: "hip", rect, y0, y1, look }] }
 *     Parts stand side by side from y0 (0 = the sidewalk) to top; a part on top of another sets y0 to the lower part's
 *     top. Every wall of every part is tested against all the parts of all the buildings: where another part stands
 *     outside it, the wall is a party wall (brick, no windows) from 0.1 m below that part's top; where the same
 *     building carries on above, the cornice is left off. So neighbours can share OSM edges without z-fighting.
 *   STYLE keys (defaults in STYLE): looks `stone`, `base` (ground storey piers and band), `back` (walls facing west,
 *     the alleys), `party`, `roof`; `floors` (above the ground storey, for the whole building), `ground` (ground
 *     storey, m), `bay` (target bay, m), `pier` [width, projection], `spandrel` (band height, m), `mullions` (per bay),
 *     `cornice` [height, projection] or null, `frieze` (band under the cornice, m), `arches` (round-arched ground storey
 *     openings, true/false), `columns` { y0, y1, r } (free-standing columns at each pier), `pinnacle` [w, h].
 *   NO FLICKER (the kit rule since 2026-12-13, after the scene linter's z-fighting report on run 1; run 3 keeps it): no
 *   two faces of the model may share a plane where they overlap, and offsets are 5 cm or more, never 1-2 mm. In
 *   buildPart: ground parts start 0.5 + 0.1 * (building index mod 4) m below grade, parts on parts 0.3 m down inside
 *   the part below; flat roof slabs sit ROOF_SINK (0.15 m) below the walls' top; party walls start 0.3 m below the
 *   neighbour's top; at a party end (the run beside is a party wall) piers and bands stop 11 cm short and cornices
 *   don't turn the corner; at a concave corner a N-S wall's boxes stop pd + 0.16 m short; every box on an E-W wall
 *   sits 7 cm lower than on a N-S wall; each kind of box has its own back plane (pier -0.1, mullion -0.15, arch -0.18,
 *   base pier -0.2, band -0.25, spandrel -0.3, frieze -0.35, cornice -0.4), and base piers are 12 cm wider than the
 *   piers on them. Bands and spandrels end 10 cm inside the end piers (not flush with their outer sides), and a run too
 *   short for that has none; each part's boxes are lifted 0, 12 or 24 cm (PART_DY by (building + part index) mod 3) so
 *   side-by-side parts of one height share no cornice or band plane; a ground part lower than its ground storey is all
 *   storefront (final pass, 2026-12-13). Flicker pass 2 (2026-12-13): ONE OWNER PER WALL STRETCH: where a wall lies inside
 *   another part on the same level that is taller (or as tall and earlier in BUILDINGS), that part owns the stretch and
 *   this wall leaves it out, cut exactly at that part's ring, its ends treated as party ends (slivers under 0.3 m go
 *   with it); corner blocks reach 0.5 m into the building, past every back plane; a run whose end piers meet has no
 *   band or spandrels; mullions on a ground part start 15 cm above the ground storey. New box kinds and extras follow
 *   the same rule. Check with `node model-library/michigan-avenue/refs/flicker-diag.mjs` (fast, local), then
 *   `node tools/scene-lint.mjs --query devmap-models=michigan-avenue --station michigan-avenue`.
 *   Looks are LOOKS keys; each becomes one shared material (matte: roughness >= 0.5, metalness <= 0.2).
 *   Repeated parts are instanced: KIT.box (unit box: piers, spandrels, mullions, cornices, bands), KIT.col (8-sided
 *   column), KIT.arch (round arch head with its opening), KIT.pin (pinnacle). Walls, roofs and roof forms are merged
 *   per material. Instance and triangle totals are on the group as userData.counts.
 *
 * REFINEMENT (2026-12-21; the list and its assumptions are in michigan-avenue.md, "Refinement, 2026-12-21")
 *   Sixteen entries now use STYLE.tiers instead of the floor grid: a facade in horizontal bands from the ground up, each with its
 *   own stone, bays and openings (see "Tiers" above tiersOf() for the keys). Tiers replace `floors`, `ground`, `arches` and
 *   `columns` for the street walls; a part without them sets `tiers: null`. STYLE.own: true gives walls over the building's
 *   own lower parts (light courts) windows; "all" gives them to walls over lower neighbours too. New roof type "mansard"
 *   (curved profile, dormers, cap); new extras: steps, balustrade, pediment, lion, ziggurat, block, folds.
 *   Aging: every look takes one of 3 tints by building, and a sooty version ("limestone!") under cornices and at the foot; looks
 *   in CLEAN don't. Rings are straightened (points under 0.25 m off the line dropped) before walls are drawn.
 *   Superseded above: the Blackstone's eaves (now 76.5 m, brick cap to 86.4), the Auditorium's raised attic (now one level cornice at
 *   46.0), the Chicago Club's hip (now flat at 39.0, attic 42.3, penthouse 47.5), "No lions".
 *
 * Sources: model-library/michigan-avenue/michigan-avenue.md. Counts by segment: randolph-monroe 38,983 / 43; monroe-congress 110,719 / 56;
 * congress-roosevelt 88,669 / 52 (triangles / materials), 2026-12-21. No textures.
 * No surface parking in these stretches (the option `parking` exists for the map's convention and draws nothing here).
 */
export const MICHIGAN_AVENUE_CENTRE = [-87.62495, 41.8825];
// [west, south, east, north]: the built segments, curb to curb: from Wabash Ave (the Auditorium) and the alleys to the
// Michigan Ave west curb, and across Michigan to Columbus Dr for the Art Institute (Monroe to Jackson); south to the
// Roosevelt Rd north curb
export const MICHIGAN_AVENUE_BBOX = [-87.62595, 41.86755, -87.62100, 41.88445];
export const MICHIGAN_AVENUE_SEGMENTS = {
  "randolph-monroe": { bbox: [-87.62535, 41.88045, -87.62455, 41.88445], side: "west" },
  "monroe-congress": { bbox: [-87.62595, 41.87575, -87.62100, 41.88070], side: "west, and the Art Institute east of Michigan" },
  "congress-roosevelt": { bbox: [-87.62535, 41.86755, -87.62428, 41.87570], side: "west" },
};

// ---- Looks: one material each ----
const LOOKS = {
  limestone: [0xd2cbbb, 0.85], buff: [0xc8b896, 0.85], cream: [0xe0d9c8, 0.8], whiteTerracotta: [0xe8e3d6, 0.75],
  marble: [0xeae6de, 0.7], redBrick: [0x8f5546, 0.9], brownTerracotta: [0x8a5a40, 0.85], greyStone: [0xb4ada0, 0.85],
  granite: [0x6a655e, 0.8], commonBrick: [0x8f7563, 0.95], glass: [0x2b323a, 0.55, 0.15], storefront: [0x3c4652, 0.5, 0.2],
  roof: [0x7a7770, 0.95], slate: [0x4d5257, 0.85], tile: [0x86483a, 0.85], skylight: [0x8ea2a6, 0.5, 0.15],
  bronze: [0x4a3f33, 0.6, 0.2], copper: [0x6f8f80, 0.75, 0.1], aluminium: [0xc9cccd, 0.6, 0.2],
  // the 2026-12-21 refinement, read off the wm*.jpg photos in daylight
  museumStone: [0xcfc5b2, 0.85], museumPanel: [0xb8ad9a, 0.9], hotelBrick: [0x96503f, 0.9], stevensBrick: [0x865c49, 0.9],
  paleStone: [0xd6cab0, 0.85], greenCopper: [0x6fa888, 0.75, 0.1], pinkGranite: [0xa07a70, 0.85], darkStone: [0x54443b, 0.9],
  darkGreen: [0x2a4a3f, 0.7], roughGranite: [0x7f7e7b, 0.95], sullivanStone: [0xcabfa8, 0.9], lantern: [0x8a99a4, 0.75],
  hallBrick: [0x7f4f43, 0.9], tealGlass: [0x3c858c, 0.5, 0.15], paleGlass: [0x9cc6de, 0.5, 0.1], paleGlassB: [0x86b2ce, 0.5, 0.1],
  fold: [0x4f7690, 0.6, 0.1], blueGreyGlass: [0x7893a5, 0.5, 0.1], tanConcrete: [0xb9a283, 0.9], clubStone: [0x85584a, 0.9],
  plumBrick: [0x5e362d, 0.9], columbiaBrick: [0x845547, 0.9], hedge: [0x4f6244, 0.95], white: [0xeeece4, 0.7], lionBronze: [0x74a897, 0.7, 0.15],
};
// Looks drawn in one shade everywhere: glass, metal, plain roofs and party walls, and the new buildings' materials
const CLEAN = new Set(["roof", "commonBrick", "storefront", "skylight", "aluminium", "tealGlass", "paleGlass", "paleGlassB", "fold", "blueGreyGlass", "white", "lionBronze", "darkGreen"]);
// Light aging (assumed): each building takes one of three slight tints, and "!" after a look is its sooty version, for the
// faces under cornices, the belts and the foot of the walls. Multipliers of [r, g, b]
const TINTS = [[1, 1, 1], [0.94, 0.935, 0.92], [1.04, 1.015, 0.975]], GLASS_TINTS = [[1.15, 1.18, 1.2], [1.45, 1.45, 1.42], [0.95, 0.98, 1.05]], SOOT = 0.8;
// ---- Style defaults (see the header) ----
const STYLE = { stone: "limestone", base: "granite", back: "commonBrick", party: "commonBrick", roof: "roof",
  floors: 10, ground: 5.5, bay: 6.0, pier: [1.0, 0.35], spandrel: 1.0, mullions: 0, cornice: [1.2, 0.9], frieze: 0,
  arches: false, columns: null, pinnacle: [0.9, 4.0], front: "east" };

// ---- Run 1: Randolph St to Monroe St, west side, north to south ----
const BUILDINGS = [
  { id: "cultural-center", seg: "randolph-monroe", osm: "relation 15899437",
    name: "Chicago Cultural Center (Shepley, Rutan & Coolidge, 1897), 78 E Washington",
    ring: [[-87624719,41884173],[-87624696,41883380],[-87624913,41883379],[-87624913,41883394],[-87624973,41883395],[-87625039,41883393],[-87625038,41883378],[-87625255,41883375],[-87625261,41883691],[-87625237,41883691],[-87625238,41883783],[-87625243,41884048],[-87625268,41884049],[-87625270,41884176],[-87625274,41884358],[-87625081,41884359],[-87625082,41884382],[-87624994,41884384],[-87624905,41884385],[-87624903,41884364],[-87624715,41884363]],
    parts: [{ top: 28.0 }],
    style: { stone: "paleStone", base: "paleStone", back: "paleStone", floors: 3, ground: 8.5, bay: 7.4, pier: [1.6, 0.5], cornice: [1.6, 1.4, null, 0.95],
      tiers: [{ to: 6.6, look: "paleStone", bay: 5.3, pw: 3.6, rows: 1, sp: 3.4, end: 0.8, sill: true, belt: [0.6, 0.3] },
              { to: 15.4, look: "paleStone", kind: "a", bay: 5.3, pw: 1.7, rows: 2, recess: "bronze", crown: 0.9, mull: 1, mullLook: "bronze", end: 0.8, cornice: [0.6, 0.5] },
              { to: 24.0, look: "paleStone", bay: 2.65, pw: 0.95, rows: 2, sp: 0.8, recess: "bronze", end: 0.8, col: { r: 0.42 }, belt: [0.6, 0.4] },
              { to: 0, look: "paleStone", kind: "s" }] },
    extras: [{ type: "hip", rect: [-87625070, 41884215, -87624850, 41884320], y0: 27.6, y1: 33.5, look: "skylight" },   // Healy & Millet dome (GAR rotunda)
             { type: "hip", rect: [-87625060, 41883680, -87624870, 41883790], y0: 27.6, y1: 32.5, look: "skylight" }] },
  { id: "six-north", seg: "randolph-monroe", osm: "way 126982631",
    name: "6 N Michigan (Montgomery Ward Building, Richard E. Schmidt, 1899)",
    ring: [[-87624686,41882465],[-87624685,41882250],[-87624684,41882217],[-87625282,41882211],[-87625286,41882461]],
    parts: [{ top: 64.0 },
            { y0: 64.0, top: 80.0, rect: [-87625280, 41882290, -87624688, 41882440] },
            { y0: 80.0, top: 84.5, rect: [-87624840, 41882300, -87624690, 41882410], roof: { type: "hip", rise: 1.6 } }],
    style: { stone: "cream", floors: 20, ground: 6.0, bay: 4.6, mullions: 1, cornice: [1.4, 1.0], frieze: 0.8 } },
  { id: "twenty-north", seg: "randolph-monroe", osm: "way 126982634",
    name: "20 N Michigan (Hotel Thomas / Ward annex)",
    ring: [[-87624690,41882847],[-87624686,41882465],[-87625286,41882461],[-87625290,41882843]],
    parts: [{ top: 32.0, rect: [-87625075, 41882463, -87624688, 41882846] },
            { top: 37.0, rect: [-87625288, 41882461, -87625075, 41882845] }],
    style: { stone: "greyStone", floors: 8, ground: 5.0, bay: 4.2, cornice: [1.0, 0.7] } },
  { id: "thirty-north", seg: "randolph-monroe", osm: "way 126982630",
    name: "30 N Michigan (Michigan Boulevard Building, Jarvis Hunt, 1914)",
    ring: [[-87624690,41882847],[-87625057,41882845],[-87625058,41882870],[-87625291,41882871],[-87625293,41883122],[-87624692,41883125]],
    parts: [{ top: 85.5, rect: [-87625292, 41882871, -87625040, 41883122] },
            { top: 85.5, rect: [-87624890, 41882848, -87624691, 41883124] },
            { top: 85.5, rect: [-87625040, 41882846, -87624890, 41882970] },
            { top: 16.0, rect: [-87625040, 41882970, -87624890, 41883123] }],   // the light court on Washington
    style: { stone: "whiteTerracotta", floors: 20, ground: 6.0, bay: 4.4, mullions: 1, cornice: [1.5, 1.1], frieze: 1.0 } },
  { id: "willoughby", seg: "randolph-monroe", osm: "way 124873939",
    name: "Willoughby Tower (Samuel N. Crowen, 1929), 8 S Michigan",
    ring: [[-87625077,41882002],[-87624676,41882008],[-87624664,41881787],[-87624940,41881783],[-87624944,41881852],[-87625074,41881850]],
    parts: [{ top: 82.0 },
            { y0: 82.0, top: 91.0, rect: [-87625050, 41881790, -87624680, 41882000] },
            { y0: 91.0, top: 128.5, rect: [-87624935, 41881840, -87624705, 41881965], crown: true,
              style: { cornice: [1.2, 0.5], pinnacle: [1.4, 5.0] } }],
    style: { stone: "buff", floors: 34, ground: 7.0, bay: 3.6, pier: [0.9, 0.45], spandrel: 0.9, cornice: [1.0, 0.5] } },
  { id: "caa", seg: "randolph-monroe", osm: "way 147476152",
    name: "Chicago Athletic Association (Henry Ives Cobb, 1893), 12 S Michigan",
    ring: [[-87625251,41881553],[-87625295,41881553],[-87625302,41881777],[-87625130,41881777],[-87625128,41881726],[-87624938,41881727],[-87624940,41881783],[-87624664,41881787],[-87624660,41881560]],
    parts: [{ top: 52.0, rect: [-87625300, 41881555, -87625130, 41881776] },
            { top: 52.0, rect: [-87625130, 41881557, -87624725, 41881726] },
            { top: 52.0, rect: [-87624938, 41881726, -87624725, 41881784] },
            { top: 46.5, rect: [-87624725, 41881558, -87624662, 41881786], style: { stone: "marble", pier: [1.0, 0.4], cornice: [0.5, 0.35, "marble"], tiers: [
              { to: 5.4, look: "marble", bays: [[1, "w"], [1, "w"], [1.1, "a"], [1, "w"], [1, "w"]], bay: 4, pw: 2.4, rows: 1, sp: 2.4, drop: 0.6, mottle: 0.22, sill: true, belt: [0.3, 0.15] },
              { to: 10.0, look: "marble", kind: "p", bay: 1.9, pw: 0.85, rows: 1, crown: 0.7, mottle: 0.22, sill: true, belt: [0.5, 0.4] },
              { to: 23.0, look: "marble", bays: [[0.9, "s"], [1.7, "p"], [1.5, "s"], [1.45, "p"], [1.45, "p"], [1.45, "p"], [1.45, "p"], [1.45, "p"], [1.45, "p"], [1.5, "s"], [1.7, "p"], [0.9, "s"]], kind: "p", bay: 2, pw: 0.45, rows: 3, recess: "bronze", crown: 0.6, inlay: "redBrick", belt: [0.5, 0.35] },
              { to: 24.8, look: "marble", kind: "s", belt: [0.3, 0.2] },
              { to: 29.4, look: "marble", bays: [[0.9, "s"], [1.7, "w"], [1.5, "s"], [1.45, "w"], [1.45, "w"], [1.45, "w"], [1.45, "w"], [1.45, "w"], [1.45, "w"], [1.5, "s"], [1.7, "w"], [0.9, "s"]], bay: 2, pw: 0.5, rows: 1, sp: 1.4, inlay: "redBrick", belt: [0.3, 0.2] },
              { to: 38.4, look: "marble", bays: [[0.9, "s"], [1.7, "p"], [1.5, "s"], [1.45, "p"], [1.45, "p"], [1.45, "p"], [1.45, "p"], [1.45, "p"], [1.45, "p"], [1.5, "s"], [1.7, "p"], [0.9, "s"]], kind: "p", bay: 2, pw: 0.45, rows: 2, recess: "bronze", crown: 0.6, inlay: "redBrick", belt: [0.4, 0.3] },
              { to: 41.4, look: "marble", kind: "s", mottle: 0.15, cornice: [1.0, 1.1, "marble", 0.8] },
              { to: 0, look: "redBrick", kind: "s" }] } }],
    style: { stone: "redBrick", base: "greyStone", floors: 11, ground: 7.0, bay: 4.2, mullions: 1, cornice: [1.0, 0.6], frieze: 1.2 } },
  { id: "caa-annex", seg: "randolph-monroe", osm: "way 147476156",
    name: "Chicago Athletic Association annex, 71 E Madison",
    ring: [[-87625130,41881777],[-87625135,41881997],[-87625308,41881995],[-87625302,41881777]],
    parts: [{ top: 74.5 }],
    style: { stone: "redBrick", base: "greyStone", floors: 20, ground: 6.0, bay: 3.8, cornice: [1.0, 0.6] } },
  { id: "gage", seg: "randolph-monroe", osm: "way 124865450",
    name: "Gage Building (Holabird & Roche; facade Louis Sullivan, 1899), 18 S Michigan",
    ring: [[-87625251,41881553],[-87624660,41881560],[-87624657,41881397],[-87625249,41881389]],
    parts: [{ top: 51.0 }],
    style: { stone: "cream", base: "bronze", floors: 11, ground: 6.0, bay: 6.2, pier: [0.8, 0.3], mullions: 2, spandrel: 0.9,
      cornice: [1.6, 0.5], frieze: 1.8 } },
  { id: "keith", seg: "randolph-monroe", osm: "way 126982636",
    name: "Keith Building (Holabird & Roche, 1899), 24 S Michigan",
    ring: [[-87624657,41881397],[-87624659,41881225],[-87625245,41881218],[-87625249,41881389]],
    parts: [{ top: 32.5 }],
    style: { stone: "redBrick", base: "granite", floors: 6, ground: 5.5, bay: 6.3, mullions: 2, cornice: [1.0, 0.6] } },
  { id: "ascher", seg: "randolph-monroe", osm: "way 126982639",
    name: "Ascher Building (Holabird & Roche, 1899), 30 S Michigan",
    ring: [[-87624659,41881225],[-87624656,41881102],[-87625242,41881095],[-87625245,41881218]],
    parts: [{ top: 38.0 }],
    style: { stone: "brownTerracotta", base: "granite", floors: 7, ground: 5.5, bay: 4.5, mullions: 2, arches: true,
      cornice: [1.0, 0.7] } },
  { id: "university-club", seg: "randolph-monroe", osm: "way 126982632",
    name: "University Club of Chicago (Holabird & Roche, 1909), 76 E Monroe",
    ring: [[-87624656,41881102],[-87624652,41880915],[-87625283,41880908],[-87625287,41881096],[-87625242,41881095]],
    parts: [{ top: 57.0, roof: { type: "gable", rise: 8.5, along: "long" }, crown: true }],
    style: { stone: "greyStone", base: "greyStone", roof: "slate", floors: 13, ground: 6.0, bay: 3.6, pier: [0.8, 0.4],
      mullions: 1, arches: true, cornice: [0.8, 0.4], pinnacle: [0.8, 5.5] } },
  { id: "monroe-building", seg: "randolph-monroe", osm: "way 145498713",
    name: "Monroe Building (Holabird & Roche, 1912), 104 S Michigan",
    ring: [[-87624637,41880740],[-87625290,41880727],[-87625289,41880484],[-87624631,41880492]],
    parts: [{ top: 60.0, roof: { type: "gable", rise: 7.0, along: "long" } }],
    style: { stone: "brownTerracotta", base: "granite", roof: "tile", floors: 15, ground: 5.0, bay: 4.4, mullions: 1,
      arches: true, cornice: [0.9, 0.5] } },
  // ---- Run 2: Monroe St to Congress Pkwy, west side, north to south (104 S Michigan, the Monroe Building, is run 1's);
  //      then the Art Institute on the east side, whose Michigan front faces west (style.front) ----
  { id: "maclean", seg: "monroe-congress", osm: "way 145498712",
    name: "Illinois Athletic Club, now SAIC Maclean Center (Barnett, Haynes & Barnett, 1908), 112 S Michigan",
    ring: [[-87625277,41880484],[-87625270,41880285],[-87624646,41880294],[-87624648,41880322],[-87624648,41880355],[-87624648,41880361],[-87624650,41880391],[-87624649,41880399],[-87624650,41880426],[-87624650,41880432],[-87624652,41880492]],
    parts: [{ top: 70.0 }],
    style: { stone: "limestone", floors: 16, ground: 6.0, bay: 4.0, mullions: 1, cornice: [1.2, 0.8], frieze: 1.0 } },
  { id: "lake-view", seg: "monroe-congress", osm: "way 145498711",
    name: "Lake View Building (Jenney, Mundie & Jensen, 1906; top floors 1912), 116 S Michigan",
    ring: [[-87625270,41880285],[-87625267,41880179],[-87625029,41880183],[-87625028,41880208],[-87624878,41880211],[-87624877,41880185],[-87624643,41880189],[-87624643,41880211],[-87624645,41880274],[-87624646,41880294]],
    parts: [{ top: 68.5 }],
    style: { stone: "redBrick", floors: 16, ground: 5.5, bay: 4.2, mullions: 1, cornice: [1.0, 0.8] } },
  { id: "peoples-gas", seg: "monroe-congress", osm: "relation 15953438",
    name: "Peoples Gas Building (D. H. Burnham & Co., 1911), 122 S Michigan",
    ring: [[-87624625,41879644],[-87624643,41880189],[-87625267,41880179],[-87625256,41879635]],
    parts: [{ top: 83.0 }],
    style: { stone: "cream", floors: 18, ground: 9.5, bay: 4.6, mullions: 1, cornice: [2.0, 1.2], frieze: 1.5, columns: { y0: 0.2, y1: 9.4, r: 0.55 } } },
  { id: "borg-warner", seg: "monroe-congress", osm: "way 124873918",
    name: "Borg-Warner Building (A. Epstein & Sons, 1958), 200 S Michigan",
    ring: [[-87625243,41879450],[-87625201,41879451],[-87625118,41879452],[-87625014,41879454],[-87624620,41879460],[-87624620,41879447],[-87624620,41879438],[-87624619,41879385],[-87624618,41879363],[-87624615,41879267],[-87624615,41879248],[-87624613,41879178],[-87625236,41879165]],
    parts: [{ top: 83.5 }],
    style: { stone: "greyStone", floors: 21, ground: 5.0, bay: 3.0, pier: [0.35, 0.25], spandrel: 1.3, cornice: null } },
  { id: "symphony-center", seg: "monroe-congress", osm: "way 145493030",
    name: "Symphony Center: Orchestra Hall (D. H. Burnham & Co., 1904) and the hall behind it (additions by SOM, 1997), 220 S Michigan",
    ring: [[-87624606,41878846],[-87624608,41878957],[-87624610,41879012],[-87624610,41879018],[-87624611,41879072],[-87624612,41879156],[-87624613,41879178],[-87625236,41879165],[-87625325,41879161],[-87625328,41879232],[-87625586,41879228],[-87625571,41878828],[-87625567,41878734],[-87625298,41878739],[-87625299,41878800],[-87625325,41878800],[-87625326,41878839],[-87625233,41878840]],
    parts: [{ top: 31.5, rect: [-87625586, 41878840, -87624905, 41879170], style: { base: "hallBrick", tiers: null } },
            { top: 33.0, rect: [-87624915, 41878840, -87624606, 41879170] },
            { y0: 33.0, top: 37.5, rect: [-87624905, 41878852, -87624632, 41879158], style: { cornice: [0.6, 0.5, "limestone"], tiers: [{ to: 0, look: "hallBrick", bay: 4.7, pw: 2.3, rows: 1, sp: 1.6, frame: "white" }] } }],
    style: { stone: "hallBrick", base: "limestone", back: "commonBrick", floors: 7, ground: 6.0, bay: 5.0, cornice: [1.2, 1.2, "limestone", 1.0],
      tiers: [{ to: 4.8, look: "limestone", bay: 4.9, pw: 1.4, rows: 1, sp: 1.2, mull: 3, mullLook: "bronze", belt: [0.7, 0.35] },
              { to: 13.4, look: "limestone", bays: [[1, "w"], [1.35, "a"], [1.35, "a"], [1.35, "a"], [1, "w"]], bay: 5, pw: 2.7, rows: 1, sp: 2.4, drop: 1.6, crown: 1.2, mull: 2, mullLook: "darkGreen", quoin: "hallBrick", belt: [0.4, 0.2] },
              { to: 15.6, look: "limestone", kind: "s", belt: [0.5, 0.4], beltLook: "limestone" },
              { to: 28.6, look: "hallBrick", bay: 4.7, pw: 2.5, rows: 4, sp: 1.35, frame: "white", quoin: "limestone", belt: [0.4, 0.3], beltLook: "limestone" },
              { to: 0, look: "limestone", bay: 4.7, pw: 2.5, rows: 1, sp: 1.4, frame: "white" }] },
    extras: [{ type: "balustrade", look: "limestone", from: [-87624612, 41878850], to: [-87624612, 41879160], y: 33.25, h: 1.1 },
             // the three arched windows' balconies
             ...[41878936, 41879008, 41879080].flatMap((y) => [
               { type: "block", look: "limestone", rect: [-87624612, y - 29, -87624590, y + 29], y0: 5.48, y1: 5.8 },
               { type: "balustrade", look: "limestone", from: [-87624595, y - 27], to: [-87624595, y + 27], y: 5.75, h: 1.0 }])] },
  { id: "railway-exchange", seg: "monroe-congress", osm: "way 124873931",
    name: "Railway Exchange (Santa Fe) Building (D. H. Burnham & Co., 1904), 224 S Michigan",
    ring: [[-87624595,41878378],[-87624680,41878376],[-87624908,41878372],[-87624982,41878371],[-87625086,41878369],[-87625163,41878368],[-87625221,41878366],[-87625233,41878840],[-87624606,41878846],[-87624605,41878809],[-87624604,41878774],[-87624602,41878673],[-87624596,41878413]],
    parts: [{ top: 74.0 }],
    style: { stone: "whiteTerracotta", base: "whiteTerracotta", floors: 16, ground: 6.0, bay: 4.2, mullions: 1, cornice: [1.6, 1.2], frieze: 1.2 } },
  { id: "straus", seg: "monroe-congress", osm: "none (ring from the LiDAR)",
    name: "Straus Building, now Britannica / 310 S Michigan (Graham, Anderson, Probst & White, 1924); ring ASSUMED from the LiDAR (OSM has none)",
    ring: [[-87624578,41878085],[-87624580,41877756],[-87625210,41877760],[-87625208,41878085]],
    parts: [{ top: 87.5, rect: [-87625208, 41878020, -87624578, 41878085] },
            { top: 87.5, rect: [-87625208, 41877756, -87624578, 41877895] },
            { top: 87.5, rect: [-87625208, 41877895, -87625020, 41878020] },
            { top: 87.5, rect: [-87624820, 41877895, -87624578, 41878020] },
            { top: 26.0, rect: [-87625020, 41877895, -87624820, 41878020], style: { tiers: null } },
            { y0: 87.5, top: 110.0, rect: [-87624800, 41877880, -87624610, 41878060], style: { cornice: [1.2, 0.9, null, 1.2], tiers: [
              { to: 92, look: "limestone", kind: "s" },
              { to: 105, look: "limestone", kind: "a", bay: 3.4, pw: 1.5, end: 2.2, rows: 3, recess: "limestone!", crown: 0.8, belt: [0.6, 0.4] },
              { to: 0, look: "limestone", bay: 3.4, pw: 2.0, end: 2.2, rows: 1, sp: 1.8 }] } }],
    style: { own: true, stone: "limestone", back: "limestone", party: "limestone", floors: 24, ground: 7.0, bay: 4.4, cornice: [1.3, 1.0, null, 1.3],
      tiers: [{ to: 9.5, look: "limestone", kind: "a", bay: 5.6, pw: 1.9, rows: 1, crown: 1.0, belt: [0.6, 0.35] },
              { to: 17, look: "limestone", bay: 2.8, pw: 1.25, rows: 2, sp: 1.4, cornice: [0.6, 0.5] },
              { to: 69, look: "limestone", bay: 2.8, pw: 1.3, h: 3.5, sp: 1.35, belt: [0.7, 0.4] },
              { to: 82, look: "limestone", kind: "a", bay: 2.8, pw: 1.15, rows: 4, recess: "limestone!", crown: 0.7, col: { r: 0.26 }, belt: [0.5, 0.35] },
              { to: 0, look: "limestone", bay: 2.8, pw: 1.4, rows: 1, sp: 1.6 }] },
    extras: [{ type: "ziggurat", rect: [-87624792, 41877886, -87624618, 41878054], y0: 110, y1: 128, n: 7, min: 0.3, look: "limestone",
               lantern: [[2.5, 0.9, "limestone"], [2.0, 2.6], [2.3, 0.5, "limestone"], [1.9, 1.3], [1.45, 1.2], [0.9, 0.9], [0.3, 1.8]] }] },
  { id: "three-sixteen", seg: "monroe-congress", osm: "way 145493037",
    name: "316 S Michigan",
    ring: [[-87625210,41877743],[-87625206,41877608],[-87625184,41877608],[-87625183,41877596],[-87624579,41877608],[-87624579,41877629],[-87624579,41877732],[-87624580,41877754]],
    parts: [{ top: 26.0 }],
    style: { stone: "buff", floors: 6, ground: 5.0, bay: 4.5, cornice: [0.9, 0.6] } },
  { id: "mccormick", seg: "monroe-congress", osm: "way 124873926",
    name: "McCormick Building (Holabird & Roche, 1910-12), 332 S Michigan",
    ring: [[-87624579,41877608],[-87624574,41877608],[-87624573,41877490],[-87624573,41877462],[-87624573,41877433],[-87624573,41877392],[-87624573,41877365],[-87624573,41877339],[-87624572,41877323],[-87624572,41877288],[-87624571,41877224],[-87624570,41877110],[-87625128,41877094],[-87625190,41877092],[-87625192,41877314],[-87625063,41877316],[-87625048,41877317],[-87625036,41877317],[-87625026,41877317],[-87625024,41877265],[-87624890,41877268],[-87624888,41877307],[-87624919,41877308],[-87624923,41877380],[-87624889,41877381],[-87624892,41877504],[-87624953,41877502],[-87624952,41877372],[-87625043,41877371],[-87625055,41877371],[-87625070,41877370],[-87625197,41877367],[-87625206,41877608],[-87625184,41877608],[-87625183,41877596]],
    parts: [{ top: 81.0 }],
    style: { stone: "buff", back: "buff", floors: 19, ground: 5.5, bay: 4.4, mullions: 1, cornice: [1.2, 0.9], frieze: 0.8 } },
  { id: "chicago-club", seg: "monroe-congress", osm: "way 124873940",
    name: "Chicago Club (Granger & Bollenbacher, 1929), 81 E Van Buren",
    ring: [[-87624558,41876922],[-87624558,41876911],[-87624557,41876865],[-87624555,41876815],[-87624554,41876762],[-87624552,41876704],[-87625182,41876693],[-87625188,41876911],[-87625108,41876912],[-87625036,41876914],[-87624963,41876915],[-87624919,41876916],[-87624882,41876916],[-87624845,41876917],[-87624729,41876919],[-87624574,41876922]],
    parts: [{ top: 39.0 },
            { y0: 39.0, top: 42.3, rect: [-87624960, 41876775, -87624620, 41876875], style: { tiers: null, cornice: [0.4, 0.25], bay: 6, pier: [3.5, 0.2], ground: 39, spandrel: 1.2 } },
            { y0: 39.0, top: 47.5, rect: [-87625080, 41876715, -87624740, 41876765], style: { cornice: [0.5, 0.3], tiers: [{ to: 0, look: "clubStone", bay: 6, pw: 4.4, rows: 2, sp: 2.4 }] } }],
    style: { stone: "clubStone", base: "clubStone", back: "clubStone", party: "clubStone", floors: 7, ground: 6.5, bay: 4.5, pier: [1.2, 0.4], cornice: [0.8, 0.6, null, 1.2],
      tiers: [{ to: 7.4, look: "clubStone", kind: "a", bay: 5.0, pw: 1.5, rows: 1, crown: 1.2, mull: 1, belt: [0.5, 0.25] },
              { to: 12.6, look: "clubStone", kind: "a", bay: 2.5, pw: 1.2, rows: 1, crown: 0.9, sill: true },
              { to: 32, look: "clubStone", bay: 3.4, pw: 1.9, rows: 5, sp: 1.7, belt: [0.4, 0.2] },
              { to: 0, look: "clubStone", kind: "a", bay: 1.9, pw: 0.85, rows: 1, crown: 0.9, sill: true }] } },
  { id: "fine-arts-annex", seg: "monroe-congress", osm: "way 145204660",
    name: "Fine Arts Building annex, 408 S Michigan",
    ring: [[-87624549,41876620],[-87624552,41876689],[-87624552,41876704],[-87625182,41876693],[-87625180,41876609],[-87624798,41876616]],
    parts: [{ top: 25.0 }],
    style: { stone: "greyStone", floors: 5, ground: 5.0, bay: 4.0, cornice: [0.8, 0.5] } },
  { id: "fine-arts", seg: "monroe-congress", osm: "way 124873922",
    name: "Fine Arts Building (Studebaker Building, S. S. Beman, 1885; two storeys added 1898), 410 S Michigan",
    ring: [[-87624536,41876334],[-87624537,41876360],[-87624541,41876437],[-87624542,41876459],[-87624544,41876518],[-87624545,41876539],[-87624548,41876596],[-87624549,41876620],[-87624798,41876616],[-87624797,41876562],[-87624915,41876559],[-87624917,41876590],[-87625184,41876584],[-87625176,41876319],[-87624996,41876324],[-87625001,41876441],[-87624841,41876445],[-87624834,41876327],[-87624634,41876332]],
    parts: [{ top: 47.0 }],
    style: { stone: "darkStone", base: "pinkGranite", party: "commonBrick", floors: 10, ground: 6.5, bay: 4.5, pier: [1.2, 0.45], cornice: [1.3, 1.3, "greenCopper", 0.9],
      tiers: [{ to: 6.0, look: "pinkGranite", bays: [[1.05, "a"], [1.3, "w"], [1.3, "w"], [1.3, "w"], [1.05, "a"]], bay: 4.5, pw: 1.5, rows: 1, sp: 0.8, crown: 1.0, mull: 1, mullLook: "darkGreen", belt: [0.5, 0.3] },
              { to: 10.4, look: "pinkGranite", bays: [[1.05, "w"], [1.3, "w"], [1.3, "w"], [1.3, "w"], [1.05, "w"]], bay: 4.5, pw: 1.5, rows: 1, sp: 1.1, mull: 2, col: { r: 0.36, look: "pinkGranite" }, belt: [0.6, 0.5] },
              { to: 24.2, look: "paleStone", bays: [[1.05, "a"], [1.3, "o"], [1.3, "o"], [1.3, "o"], [1.05, "a"]], kind: "a", bay: 5, pw: 1.35, rows: 3, sp: 0.8, recess: "darkGreen", crown: 0.7, mull: 1, col: { r: 0.4, look: "pinkGranite" }, belt: [0.5, 0.3] },
              { to: 32.0, look: "paleStone", bays: [[1.05, "w"], [1.3, "w"], [1.3, "w"], [1.3, "w"], [1.05, "w"]], bay: 5, pw: 1.4, rows: 2, sp: 1.2, mull: 3, mottle: 0.12, belt: [0.5, 0.3] },
              { to: 40.0, look: "darkStone", bays: [[1.05, "w"], [1.3, "w"], [1.3, "w"], [1.3, "w"], [1.05, "w"]], bay: 5, pw: 1.3, rows: 2, sp: 1.1, mull: 3, mottle: 0.4, belt: [0.4, 0.3] },
              { to: 0, look: "darkStone", bays: [[1.05, "w"], [1.3, "w"], [1.3, "w"], [1.3, "w"], [1.05, "w"]], bay: 5, pw: 2.0, rows: 1, sp: 2.6, mull: 3, mottle: 0.4 }] } },
  { id: "auditorium", seg: "monroe-congress", osm: "way 124873917",
    name: "Auditorium Building (Adler & Sullivan, 1889; Roosevelt University), 430 S Michigan, Michigan to Wabash, with its tower on Congress",
    ring: [[-87624555,41876289],[-87624551,41876196],[-87624531,41876197],[-87624530,41876148],[-87624528,41876104],[-87624526,41876058],[-87624525,41876014],[-87624523,41875969],[-87624522,41875918],[-87624541,41875918],[-87624538,41875844],[-87624538,41875826],[-87625414,41875804],[-87625413,41875795],[-87625652,41875791],[-87625653,41875798],[-87625857,41875793],[-87625858,41875820],[-87625870,41876148],[-87625872,41876190],[-87625874,41876232],[-87625847,41876232],[-87625727,41876234],[-87625241,41876242],[-87625173,41876244],[-87625175,41876298],[-87625176,41876319],[-87624996,41876324],[-87624634,41876332],[-87624633,41876310],[-87624632,41876287]],
    parts: [{ top: 46.0 },
            { y0: 46.0, top: 71.0, rect: [-87625640, 41875797, -87625385, 41875905], style: { cornice: [1.0, 0.7, null, 1.2], tiers: [
              { to: 50.5, look: "sullivanStone", kind: "s" },
              { to: 62, look: "sullivanStone", bay: 2.6, pw: 1.1, rows: 3, sp: 1.2, recess: "sullivanStone!", col: { r: 0.3 } },
              { to: 0, look: "sullivanStone", bay: 2.6, pw: 1.3, rows: 2, sp: 1.8 }] } },
            { y0: 71.0, top: 74.5, rect: [-87625575, 41875815, -87625450, 41875885], roof: { type: "hip", rise: 1.5 }, style: { tiers: null, cornice: [0.5, 0.3] } }],
    style: { stone: "sullivanStone", base: "roughGranite", back: "sullivanStone", floors: 14, ground: 9.0, bay: 5.0, pier: [1.2, 0.45], cornice: [1.1, 0.9, null, 1.1],
      tiers: [{ to: 7.6, look: "roughGranite", bays: [[1, "w"], [2, "a"], [2, "a"], [2, "a"], [1, "w"]], min: 26, bay: 4.9, pw: 1.9, rows: 1, sp: 2.2, drop: 1.2, crown: 0.8, mull: 1, mottle: 0.3, sill: true, belt: [0.4, 0.2] },
              { to: 14.4, look: "roughGranite", bay: 4.9, pw: 2.2, rows: 2, sp: 1.3, mull: 1, mottle: 0.3, belt: [0.7, 0.35] },
              { to: 30.6, look: "sullivanStone", kind: "a", bay: 4.9, pw: 1.5, rows: 4, recess: "sullivanStone!", crown: 0.9, mull: 1, belt: [0.4, 0.2] },
              { to: 38.0, look: "sullivanStone", kind: "a", bay: 2.45, pw: 0.95, rows: 2, recess: "sullivanStone!", crown: 0.6, belt: [0.5, 0.3] },
              { to: 0, look: "sullivanStone", bay: 1.63, pw: 0.75, rows: 1, sp: 2.4, belt: null }] } },
  { id: "art-institute", seg: "monroe-congress", osm: "relation 1870546",
    name: "The Art Institute of Chicago, 111 S Michigan: the Allerton Building (Shepley, Rutan & Coolidge, 1893), Gunsaulus Hall over the tracks (1916), the east wings (1958-88) and the Modern Wing (Renzo Piano, 2009)",
    ring: [[-87621890,41878533],[-87621897,41878838],[-87621910,41879387],[-87621716,41879390],[-87621513,41879393],[-87621496,41879393],[-87621211,41879394],[-87621142,41879452],[-87621082,41879494],[-87621088,41879713],[-87621152,41879765],[-87621220,41879815],[-87621171,41879816],[-87621168,41879863],[-87621171,41879925],[-87621273,41879997],[-87621379,41880074],[-87621380,41880133],[-87621943,41880128],[-87622005,41880127],[-87622079,41880126],[-87622081,41880146],[-87622083,41880292],[-87621384,41880300],[-87621386,41880354],[-87621349,41880355],[-87621313,41880355],[-87621319,41880594],[-87621387,41880593],[-87621388,41880667],[-87621972,41880657],[-87621972,41880630],[-87621998,41880630],[-87622092,41880629],[-87622133,41880628],[-87622134,41880657],[-87622142,41880657],[-87622140,41880622],[-87622190,41880622],[-87622244,41880621],[-87622245,41880663],[-87622348,41880662],[-87622423,41880660],[-87622421,41880592],[-87622459,41880592],[-87622458,41880575],[-87622491,41880575],[-87622521,41880575],[-87622517,41880390],[-87622472,41880392],[-87622472,41880381],[-87622471,41880367],[-87622470,41880341],[-87622470,41880325],[-87622468,41880290],[-87622415,41880291],[-87622406,41879935],[-87622458,41879934],[-87622495,41879934],[-87622493,41879844],[-87622452,41879845],[-87622447,41879667],[-87623163,41879658],[-87623172,41879959],[-87623178,41880588],[-87623296,41880587],[-87623372,41880586],[-87623370,41880547],[-87623354,41880013],[-87624012,41880005],[-87624007,41879858],[-87624003,41879688],[-87624055,41879687],[-87624053,41879552],[-87624053,41879437],[-87624052,41879430],[-87624001,41879431],[-87623994,41879121],[-87623717,41879125],[-87623651,41879126],[-87623514,41879128],[-87623500,41879128],[-87623336,41879131],[-87623335,41879049],[-87623352,41879049],[-87623351,41879039],[-87623349,41878833],[-87623346,41878776],[-87623342,41878562],[-87623219,41878563],[-87623134,41878564],[-87623141,41878863],[-87623138,41878992],[-87623159,41879496],[-87622415,41879506],[-87622409,41879379],[-87622395,41879379],[-87622387,41878834],[-87622382,41878474],[-87622354,41878474],[-87622324,41878475],[-87621900,41878480],[-87621900,41878452],[-87621888,41878451]],
    parts: [{ top: 19.5, rect: [-87624005, 41879131, -87623810, 41880008] },          // Allerton: west range on Michigan
            { top: 19.5, rect: [-87623560, 41879131, -87623345, 41880008] },          //   east range
            { top: 19.5, rect: [-87623810, 41879860, -87623560, 41880008] },          //   north range
            { top: 19.5, rect: [-87623810, 41879131, -87623560, 41879640] },          //   south range
            { top: 11.0, rect: [-87623810, 41879640, -87623560, 41879860], style: { tiers: null, cornice: [0.8, 0.4] } },   // over Fullerton Hall
            { top: 21.0, rect: [-87624055, 41879437, -87623990, 41879687], roof: { type: "gable", rise: 3.4, along: "short" },
              style: { pier: [1.4, 0.8], cornice: [1.2, 1.1, null, 1.0], tiers: [
                { to: 7.6, look: "museumStone", glass: "glass", bays: [[2.1, "s"], [1.7, "a"], [1.7, "a"], [1.7, "a"], [2.1, "s"]], side: "s", bay: 6, pw: 1.7, sp: 1.0, rows: 1, crown: 1.2 },
                { to: 17.2, look: "museumStone", glass: "glass", bays: [[2.1, "s"], [1.7, "a"], [1.7, "a"], [1.7, "a"], [2.1, "s"]], side: "s", bay: 6, pw: 1.25, sp: 1.0, rows: 1, crown: 0.9, col: { r: 0.42 }, belt: [0.7, 0.35] },
                { to: 0, look: "museumStone", kind: "s" }] } }, // entrance pavilion
            { top: 16.5, rect: [-87623340, 41878570, -87623160, 41880580], style: { stone: "museumStone", base: "museumStone", back: "museumStone", tiers: null, floors: 2, ground: 5.0, bay: 6.0, pier: [0.9, 0.3], cornice: [0.9, 0.5] } },   // the wings along the tracks
            { top: 15.5, rect: [-87623165, 41879500, -87622410, 41879665], style: { ...{ stone: "museumStone", base: "museumStone", back: "museumStone", tiers: null, floors: 2, ground: 5.0, bay: 6.0, pier: [0.9, 0.3], cornice: [0.9, 0.5] }, arches: true } }, // Gunsaulus Hall, over the tracks
            { top: 19.0, rect: [-87622450, 41879500, -87622120, 41879940], style: { stone: "museumStone", base: "museumStone", back: "museumStone", tiers: null, floors: 2, ground: 5.0, bay: 6.0, pier: [0.9, 0.3], cornice: [0.9, 0.5] } },   // east wing, north
            { top: 13.5, rect: [-87622400, 41878480, -87621895, 41879500], style: { stone: "museumStone", base: "museumStone", back: "museumStone", tiers: null, floors: 2, ground: 5.0, bay: 6.0, pier: [0.9, 0.3], cornice: [0.9, 0.5] } },   // Rice Building
            { top: 13.5, rect: [-87622120, 41879735, -87621380, 41880125], style: { stone: "museumStone", base: "museumStone", back: "museumStone", tiers: null, floors: 2, ground: 5.0, bay: 6.0, pier: [0.9, 0.3], cornice: [0.9, 0.5] } },   // north of McKinlock Court
            { top: 10.5, rect: [-87621620, 41879395, -87621110, 41879735], style: { stone: "museumStone", base: "museumStone", back: "museumStone", tiers: null, floors: 2, ground: 5.0, bay: 6.0, pier: [0.9, 0.3], cornice: [0.9, 0.5] } },   // east of the court
            { top: 7.0, rect: [-87622090, 41879395, -87621620, 41879460], style: { stone: "museumStone", base: "museumStone", back: "museumStone", tiers: null, floors: 2, ground: 5.0, bay: 6.0, pier: [0.9, 0.3], cornice: [0.9, 0.5] } },    // south of the court
            { top: 19.5, rect: [-87622490, 41879940, -87622100, 41880585], style: { front: "east", stone: "aluminium", base: "aluminium", back: "aluminium", tiers: null, floors: 3, ground: 6.0, bay: 2.4, pier: [0.25, 0.7], spandrel: 0.5, mullions: 0, cornice: null, frieze: 0, arches: false, columns: null } },   // Modern Wing, west pavilion (the bridgeway lands on its west wall)
            { top: 21.0, rect: [-87622100, 41880295, -87621390, 41880660], style: { front: "east", stone: "aluminium", base: "aluminium", back: "aluminium", tiers: null, floors: 3, ground: 6.0, bay: 2.4, pier: [0.25, 0.7], spandrel: 0.5, mullions: 0, cornice: null, frieze: 0, arches: false, columns: null } }],
    style: { front: "west", stone: "museumStone", base: "museumStone", back: "museumStone", party: "museumStone", floors: 1, ground: 8.5, bay: 6.5, pier: [1.4, 0.45], cornice: [1.4, 1.1, null, 1.1],
      tiers: [{ to: 7.6, look: "museumStone", glass: "glass", bay: 6.6, pw: 4.0, end: 1.6, sp: 4.6, rows: 1, sill: true },
              { to: 15.8, look: "museumStone", blind: "museumPanel", kind: "a", bay: 6.6, pw: 1.9, end: 1.6, sp: 0.6, rows: 1, crown: 0.8, belt: [0.6, 0.25] },
              { to: 0, look: "museumStone", kind: "s" }] },
    extras: [{ type: "pediment", rect: [-87624055, 41879437, -87623990, 41879687], y: 21.3, rise: 3.4, look: "museumStone" },
             // the steps (OSM's flights, LiDAR's 0.8 and 1.6 m), the terraces beside them with their hedges and balustrades, and the lions
             { type: "steps", look: "museumStone", south: 41879400, north: 41879712, flights: [[-87624153, -87624131, 0, 0.8], [-87624131, -87624103, 0.8, 0.82], [-87624103, -87624080, 0.82, 1.6], [-87624080, -87624050, 1.6, 1.62]] },
             ...[[41879745, 41880000], [41879133, 41879368]].flatMap(([s, n]) => [
               { type: "block", rect: [-87624128, s, -87623996, n], y0: -0.55, y1: 1.5, look: "museumPanel" },
               { type: "block", rect: [-87624160, s + 6, -87624134, n - 6], y0: -0.45, y1: 1.25, look: "hedge" },
               { type: "balustrade", from: [-87624122, s + 6], to: [-87624122, n - 6], y: 1.45, h: 1.0, look: "museumStone" }]),
             { type: "lion", at: [-87624152, 41879729], up: 0.02 }, { type: "lion", at: [-87624152, 41879383], up: 0.12 },
             { type: "hip", rect: [-87623985, 41879150, -87623830, 41879990], y0: 19.3, y1: 23.0, look: "skylight" },   // gallery skylights
             { type: "hip", rect: [-87623540, 41879150, -87623365, 41879990], y0: 19.3, y1: 23.0, look: "skylight" },
             { type: "hip", rect: [-87623985, 41879520, -87623365, 41879610], y0: 19.3, y1: 25.5, look: "skylight" },
             { type: "carpet", rect: [-87622130, 41880150, -87621240, 41880690], y0: 24.6, y1: 25.2, look: "aluminium", blade: 1.6,
               posts: { rect: [-87622060, 41880330, -87621430, 41880630], y0: 20.9, step: 12 } }]  },
  { id: "ai-columbus", seg: "monroe-congress", osm: "way 1425661250",
    name: "The Art Institute's Columbus Drive building (Skidmore, Owings & Merrill, 1976; School of the Art Institute), 280 S Columbus",
    ring: [[-87621765,41878663],[-87621766,41878566],[-87621748,41878567],[-87621719,41878566],[-87621717,41878509],[-87621762,41878509],[-87621762,41878486],[-87621802,41878486],[-87621803,41878536],[-87621848,41878535],[-87621890,41878533],[-87621897,41878838],[-87621910,41879387],[-87621716,41879390],[-87621710,41879127],[-87621506,41879129],[-87621513,41879393],[-87621496,41879393],[-87621211,41879394],[-87621158,41879395],[-87621155,41879274],[-87621201,41879238],[-87621153,41879238],[-87621146,41879014],[-87621198,41878977],[-87621149,41878978],[-87621147,41878940],[-87621145,41878854],[-87621145,41878814],[-87621144,41878784],[-87621144,41878754],[-87621194,41878715],[-87621143,41878716],[-87621138,41878603],[-87621187,41878601],[-87621271,41878600],[-87621413,41878704],[-87621489,41878702],[-87621489,41878710],[-87621692,41878706],[-87621691,41878664]],
    parts: [{ top: 18.0, rect: [-87621490, 41878500, -87621145, 41879390] },
            { top: 4.5, rect: [-87621910, 41879060, -87621490, 41879390] },
            { top: 14.5, rect: [-87621910, 41878890, -87621490, 41879060] },
            { top: 7.5, rect: [-87621910, 41878485, -87621490, 41878890] }],
    style: { stone: "cream", base: "cream", back: "cream", floors: 3, ground: 5.0, bay: 7.5, pier: [0.6, 0.3], spandrel: 1.6, cornice: null } },
  // ---- Run 3: Congress Pkwy to Roosevelt Rd, west side, north to south ----
  { id: "congress-plaza", seg: "congress-roosevelt", osm: "way 147077307",
    name: "Congress Plaza Hotel (Clinton J. Warren, 1893, the Auditorium Annex; south wing Holabird & Roche, 1902-07), 520 S Michigan",
    ring: [[-87624506,41874540],[-87624701,41874536],[-87624771,41874534],[-87625107,41874526],[-87625136,41874525],[-87625139,41874639],[-87625127,41874640],[-87625130,41874678],[-87625141,41874678],[-87625142,41874725],[-87625154,41875139],[-87625157,41875256],[-87625165,41875589],[-87625165,41875612],[-87625017,41875615],[-87624533,41875624],[-87624533,41875602],[-87624532,41875563],[-87624531,41875545],[-87624524,41875339],[-87624523,41875305],[-87624521,41875228],[-87624518,41875151],[-87624510,41874778],[-87624507,41874624],[-87624507,41874612]],
    parts: [{ top: 46.5, rect: [-87625165, 41875480, -87624506, 41875624] },
            { top: 46.5, rect: [-87625165, 41875372, -87624972, 41875480] },
            { top: 16.5, rect: [-87624972, 41875372, -87624682, 41875480] },
            { top: 46.5, rect: [-87624682, 41875372, -87624506, 41875480] },
            { top: 46.5, rect: [-87625165, 41875300, -87624506, 41875372] },
            { top: 14.5, rect: [-87625165, 41875156, -87624506, 41875300] },
            { top: 55.5, rect: [-87625165, 41875048, -87624506, 41875156] },
            { top: 55.5, rect: [-87625165, 41874868, -87624924, 41875048] },
            { top: 9.0, rect: [-87624924, 41874868, -87624682, 41875048] },
            { top: 55.5, rect: [-87624682, 41874868, -87624506, 41875048] },
            { top: 42.0, rect: [-87625165, 41874724, -87624682, 41874868] },
            { top: 55.5, rect: [-87624682, 41874652, -87624506, 41874868] },
            { top: 6.0, rect: [-87625165, 41874652, -87624682, 41874724] },
            { top: 19.5, rect: [-87625165, 41874525, -87624506, 41874652] }],
    style: { stone: "greyStone", base: "greyStone", party: "greyStone", floors: 14, ground: 6.5, bay: 4.0, mullions: 1, cornice: [1.2, 0.9], frieze: 0.8 } },
  { id: "six-hundred", seg: "congress-roosevelt", osm: "way 147077310",
    name: "Columbia College's Alexandroff Campus Center, 600 S Michigan",
    ring: [[-87625135,41874347],[-87624816,41874354],[-87624497,41874362],[-87624495,41874165],[-87624494,41874140],[-87625126,41874128],[-87625127,41874162]],
    parts: [{ top: 61.5 }],
    style: { own: "all", stone: "plumBrick", base: "paleStone", party: "plumBrick", back: "commonBrick", floors: 14, ground: 6.0, bay: 4.5, cornice: [1.2, 0.9, "paleStone", 1.4],
      tiers: [{ to: 6.2, look: "paleStone", bay: 5.2, pw: 1.4, rows: 1, sp: 1.2, mull: 2, belt: [0.5, 0.3] },
              { to: 14.4, look: "paleStone", bay: 5.2, pw: 1.4, rows: 2, sp: 1.2, mull: 1, cornice: [0.6, 0.5] },
              { to: 52, look: "plumBrick", bay: 5.2, pw: 1.7, rows: 9, sp: 1.3, mull: 1, belt: [0.5, 0.3], beltLook: "paleStone" },
              { to: 0, look: "paleStone", bay: 5.2, pw: 1.5, rows: 2, sp: 1.3, mull: 1 }] } },
  { id: "spertus", seg: "congress-roosevelt", osm: "way 147077313",
    name: "Spertus Institute for Jewish Learning and Leadership (Krueck & Sexton, 2007), 610 S Michigan",
    ring: [[-87625126,41874128],[-87625124,41874073],[-87625118,41873904],[-87624486,41873918],[-87624490,41874017],[-87624481,41874018],[-87624477,41874054],[-87624473,41874090],[-87624493,41874094],[-87624494,41874140]],
    parts: [{ top: 49.0, rect: [-87625122, 41873911, -87624492, 41874134] }],
    style: { stone: "fold", base: "fold", party: "paleGlassB", back: "paleGlassB", floors: 10, ground: 6.0, bay: 3.0, pier: [0.2, 0.12], cornice: null,
      tiers: [{ to: 0, look: "fold", glass: "paleGlassB", bay: 3, pw: 0.12, rows: 1, sp: 0, lines: ["fold", 4.4] }] },
    extras: [{ type: "folds", from: [-87624492, 41874136], to: [-87624487, 41873909], dy: 2.25, dx: 1.55,
               pts: [[0, -0.5, 0.3], [0.27, -0.5, 0.7], [0.42, -0.5, 1.9], [0.62, -0.5, 1.7], [1, -0.5, 0.3],
                     [0, 15, 0.3], [0.3, 13, 1.3], [0.47, 17, 1.0], [0.66, 14, 1.4], [1, 11, 0.3],
                     [0, 34, 0.4], [0.24, 30, 0.5], [0.5, 33, 1.7], [0.74, 28, 0.6], [1, 33, 0.4],
                     [0, 48.6, 0.3], [0.13, 51.2, 1.2], [0.42, 52.2, 0.8], [0.47, 47.4, 0.35], [0.8, 48.4, 0.8], [0.83, 53, 1.1], [1, 52.4, 0.3]],
               tris: [[0, 1, 5], [1, 6, 5], [1, 2, 6], [2, 7, 6], [2, 3, 7], [3, 8, 7], [3, 4, 8], [4, 9, 8],
                      [5, 6, 11], [5, 11, 10], [6, 7, 11], [7, 12, 11], [7, 8, 12], [8, 13, 12], [8, 9, 13], [9, 14, 13],
                      [10, 11, 15], [11, 16, 15], [11, 12, 17], [11, 17, 16], [12, 18, 17], [12, 13, 18], [13, 19, 18], [13, 14, 19], [14, 21, 19], [21, 20, 19]] }] },
  { id: "six-eighteen", seg: "congress-roosevelt", osm: "way 147077309",
    name: "Columbia College's 618 S Michigan building",
    ring: [[-87625118,41873904],[-87625116,41873812],[-87625112,41873681],[-87624482,41873695],[-87624485,41873891],[-87624486,41873918]],
    parts: [{ top: 39.0 }],
    style: { stone: "buff", floors: 9, ground: 5.0, bay: 4.2, mullions: 1, cornice: [1.0, 0.7] } },
  { id: "six-twenty-four", seg: "congress-roosevelt", osm: "way 147077315",
    name: "Columbia College's South Campus Building, 624 S Michigan",
    ring: [[-87625112,41873681],[-87625109,41873462],[-87624479,41873475],[-87624480,41873584],[-87624482,41873665],[-87624482,41873695]],
    parts: [{ top: 56.5 }],
    style: { own: "all", stone: "columbiaBrick", base: "paleStone", party: "columbiaBrick", floors: 14, ground: 6.0, bay: 4.2, cornice: [1.0, 0.6, "columbiaBrick"],
      tiers: [{ to: 6.4, look: "paleStone", kind: "a", bay: 4.6, pw: 1.4, rows: 1, crown: 0.7, belt: [0.6, 0.35] },
              { to: 10.4, look: "paleStone", bay: 4.6, pw: 1.4, rows: 1, sp: 1.3, mull: 1, belt: [0.5, 0.3] },
              { to: 44, look: "columbiaBrick", bay: 4.6, pw: 1.5, rows: 9, sp: 1.2, frame: "paleStone", mull: 1, mullLook: "paleStone", belt: [0.6, 0.4], beltLook: "paleStone" },
              { to: 52.4, look: "paleStone", bay: 4.6, pw: 1.5, rows: 2, sp: 1.2, mull: 1, inlay: "columbiaBrick", belt: [0.4, 0.3] },
              { to: 0, look: "columbiaBrick", kind: "s" }] } },
  { id: "blackstone", seg: "congress-roosevelt", osm: "way 147077312",
    name: "The Blackstone (Marshall & Fox, 1910), 636 S Michigan",
    ring: [[-87625109,41873462],[-87625105,41873239],[-87624866,41873245],[-87624788,41873246],[-87624711,41873248],[-87624626,41873250],[-87624472,41873254],[-87624474,41873347],[-87624474,41873366],[-87624475,41873384],[-87624479,41873475]],
    parts: [{ top: 76.5, roof: { type: "mansard", prof: [[-0.55, 0.3], [0.1, 0.75], [0.45, 1.6], [0.8, 3.6], [1.3, 5.4], [2.2, 6.7], [3.6, 7.5]], cap: [5.2, 2.4, "hotelBrick"],
              dormers: [{ y: 0.9, n: 3.3, w: 1.7, h: 1.9 }, { y: 5.0, n: 4.2, w: 1.5, round: true }] } }],
    style: { own: "all", stone: "hotelBrick", base: "white", party: "hotelBrick", back: "hotelBrick", roof: "greenCopper", floors: 21, ground: 6.5, bay: 3.6, pier: [1.2, 0.35], cornice: [0.9, 0.7, "white", 1.4],
      tiers: [{ to: 10.6, look: "white", bays: [[1, "a"], [1, "a"], [1.9, "a"], [1, "a"], [1, "a"]], kind: "a", bay: 4.4, pw: 1.4, end: 1.2, rows: 1, crown: 0.7, mull: 1, mullLook: "darkGreen", belt: [0.6, 0.35] },
              { to: 14.4, look: "white", bay: 3.1, pw: 1.4, rows: 1, sp: 1.6, frame: "white", belt: [0.8, 0.4] },
              { to: 52.4, look: "hotelBrick", bay: 3.1, pw: 1.6, h: 3.45, sp: 1.35, frame: "white", quoin: "white", belt: [0.8, 0.5], beltLook: "white" },
              { to: 62.8, look: "white", bay: 3.1, pw: 1.75, h: 3.45, sp: 1.2, frame: "white", inlay: "hotelBrick", belt: [0.5, 0.3], beltLook: "white" },
              { to: 0, look: "white", kind: "a", bay: 3.1, pw: 1.6, h: 3.3, sp: 1.2, crown: 0.6, recess: "white", inlay: "hotelBrick" }] } },
  { id: "hilton", seg: "congress-roosevelt", osm: "way 145203365",
    name: "Hilton Chicago, built as the Stevens Hotel (Holabird & Roche, 1927), 720 S Michigan, Balbo to 8th St",
    ring: [[-87625103,41873058],[-87624998,41873061],[-87624962,41873062],[-87624873,41873064],[-87624764,41873066],[-87624722,41873067],[-87624686,41873068],[-87624638,41873069],[-87624610,41873070],[-87624464,41873074],[-87624461,41872971],[-87624461,41872964],[-87624460,41872951],[-87624460,41872931],[-87624459,41872909],[-87624457,41872827],[-87624452,41872699],[-87624450,41872607],[-87624449,41872582],[-87624449,41872565],[-87624448,41872523],[-87624448,41872485],[-87624448,41872462],[-87624447,41872439],[-87624446,41872345],[-87624444,41872279],[-87624444,41872266],[-87624443,41872216],[-87624441,41872094],[-87624440,41872016],[-87624439,41871995],[-87624439,41871970],[-87624562,41871968],[-87624588,41871967],[-87624690,41871965],[-87624845,41871962],[-87624872,41871961],[-87624918,41871960],[-87624936,41871960],[-87624964,41871959],[-87625081,41871957],[-87625087,41872208],[-87625090,41872339],[-87625091,41872407],[-87625096,41872680],[-87625098,41872815],[-87625099,41872845],[-87625099,41872863],[-87625100,41872882],[-87625103,41872996]],
    parts: [{ top: 82.0, rect: [-87625103, 41872930, -87624958, 41873074] },
            { top: 16.5, rect: [-87624958, 41872930, -87624862, 41873074] },
            { top: 82.0, rect: [-87624862, 41872930, -87624717, 41873074] },
            { top: 16.5, rect: [-87624717, 41872930, -87624620, 41873074] },
            { top: 82.0, rect: [-87624620, 41872930, -87624439, 41873074] },
            { top: 82.0, rect: [-87625103, 41872822, -87624439, 41872930] },
            { top: 16.5, rect: [-87625103, 41872714, -87624862, 41872822] },
            { top: 86.0, rect: [-87624862, 41872714, -87624717, 41872822] },
            { top: 16.5, rect: [-87624717, 41872714, -87624439, 41872822] },
            { top: 86.0, rect: [-87625103, 41872354, -87624669, 41872714] },
            { top: 84.0, rect: [-87624669, 41872606, -87624439, 41872714] },
            { top: 16.5, rect: [-87624669, 41872462, -87624439, 41872606] },
            { top: 84.0, rect: [-87624669, 41872354, -87624439, 41872462] },
            { top: 106.0, rect: [-87625007, 41872390, -87624813, 41872642], y0: 86.0, style: { stone: "paleStone", cornice: [1.3, 1.0, "paleStone", 1.4], tiers: [
              { to: 91, look: "paleStone", bay: 4.0, pw: 2.3, rows: 1, sp: 1.6 },
              { to: 101, look: "paleStone", bay: 4.0, pw: 1.5, rows: 3, sp: 1.2, recess: "bronze", cornice: [0.7, 0.6] },
              { to: 0, look: "paleStone", bay: 4.0, pw: 2.3, rows: 1, sp: 1.6 }] } },
            { top: 16.5, rect: [-87625103, 41872210, -87624862, 41872354] },
            { top: 86.0, rect: [-87624862, 41872210, -87624717, 41872354] },
            { top: 16.5, rect: [-87624717, 41872210, -87624439, 41872354] },
            { top: 82.0, rect: [-87625103, 41871957, -87624439, 41872210] }],
    style: { own: true, stone: "stevensBrick", base: "paleStone", party: "stevensBrick", back: "stevensBrick", floors: 25, ground: 8.0, bay: 4.0, cornice: [1.1, 0.9, "paleStone"],
      tiers: [{ to: 8, look: "paleStone", bay: 8.2, pw: 2.2, end: 0.6, kind: "a", rows: 1, crown: 0.8, belt: [0.5, 0.3] },
              { to: 15.6, look: "paleStone", bay: 4.1, pw: 2.0, rows: 2, sp: 1.4, cornice: [0.8, 0.6] },
              { to: -14.5, look: "stevensBrick", bay: 4.1, pw: 2.5, h: 3.25, sp: 1.5, cornice: [0.8, 0.5, "paleStone"] },
              { to: -11, look: "paleStone", bay: 4.1, pw: 2.3, rows: 1, sp: 1.5, belt: [0.4, 0.2] },
              { to: -4.2, look: "paleStone", bay: 4.1, pw: 1.7, rows: 2, sp: 1.3, recess: "bronze", cornice: [0.6, 0.45, "paleStone"] },
              { to: 0, look: "paleStone", bay: 4.1, pw: 2.4, rows: 1, sp: 1.6 }] } },
  { id: "essex", seg: "congress-roosevelt", osm: "way 150184506",
    name: "Le Meridien Essex, the former Essex Inn (1961), 800 S Michigan",
    ring: [[-87625031,41871627],[-87625033,41871769],[-87624877,41871771],[-87624670,41871774],[-87624617,41871775],[-87624563,41871776],[-87624474,41871777],[-87624471,41871633]],
    parts: [{ top: 40.5 }],
    style: { stone: "cream", floors: 13, ground: 5.0, bay: 3.0, pier: [0.35, 0.3], spandrel: 1.2, cornice: null } },
  { id: "essex-on-the-park", seg: "congress-roosevelt", osm: "way 530011771",
    name: "Essex on the Park (Pappageorge Haymes, 2019), 808 S Michigan; height from OSM (LiDAR has no returns on its glass)",
    ring: [[-87625031,41871627],[-87625045,41871627],[-87625040,41871420],[-87625038,41871336],[-87624434,41871348],[-87624436,41871442],[-87624436,41871475],[-87624436,41871506],[-87624438,41871566],[-87624439,41871602],[-87624453,41871601],[-87624453,41871617],[-87624454,41871633],[-87624471,41871633]],
    parts: [{ top: 181.0 },
            { y0: 181.0, top: 189.0, rect: [-87625030, 41871350, -87624640, 41871615] }],
    style: { own: "all", stone: "white", base: "white", party: "paleGlass", back: "white", floors: 55, ground: 6.0, bay: 3.0, pier: [0.25, 0.3], cornice: null,
      tiers: [{ to: 32, look: "white", glass: "blueGreyGlass", bay: 3, pw: 0.18, rows: 1, sp: 0, lines: ["white", 4], belt: [0.6, 0.15], beltLook: "white" },
              { to: 39, look: "white", glass: "tealGlass", bay: 6, pw: 0.9, rows: 1, sp: 0, belt: [0.8, 0.2], beltLook: "white" },
              { to: 0, look: "white", glass: "tealGlass", bay: 6, pw: 0.35, rows: 1, sp: 0, lines: ["paleGlassB", 3.25] }] } },
  { id: "east-west", seg: "congress-roosevelt", osm: "way 150184518",
    name: "East-West University, 816 S Michigan",
    ring: [[-87625038,41871336],[-87625037,41871316],[-87625037,41871305],[-87625036,41871294],[-87625033,41871194],[-87624431,41871206],[-87624433,41871310],[-87624434,41871348]],
    parts: [{ top: 18.5 }],
    style: { stone: "aluminium", base: "aluminium", party: "commonBrick", floors: 3, ground: 5.0, bay: 4.5, pier: [0.3, 0.25], cornice: null,
      tiers: [{ to: 4.8, look: "aluminium", glass: "storefront", bay: 3.8, pw: 0.35, rows: 1, sp: 0, belt: [0.6, 0.15], beltLook: "aluminium" },
              { to: 0, look: "aluminium", glass: "blueGreyGlass", bay: 1.9, pw: 0.16, rows: 1, sp: 0.6, lines: ["aluminium", 2.2] }] } },
  { id: "johnson-publishing", seg: "congress-roosevelt", osm: "way 150184507",
    name: "Johnson Publishing Company Building (John W. Moutoussamy, 1971), 820 S Michigan",
    ring: [[-87625033,41871194],[-87625030,41871070],[-87625028,41871006],[-87625010,41871005],[-87624423,41871019],[-87624424,41871047],[-87624426,41871104],[-87624430,41871181],[-87624431,41871206]],
    parts: [{ top: 52.5 }],
    style: { stone: "tanConcrete", base: "tanConcrete", party: "tanConcrete", back: "tanConcrete", floors: 10, ground: 6.0, bay: 3.5, pier: [0.6, 0.7], spandrel: 1.8, cornice: null,
      tiers: [{ to: 6, look: "tanConcrete", side: "s", bay: 7, pw: 0.8, end: 0.6, rows: 1, sp: 1.4, belt: null },
              { to: 0, look: "tanConcrete", side: "s", bay: 40, pw: 0.2, end: 0.9, rows: 10, sp: 2.1, mull: 8, mullLook: "bronze" }] } },
  { id: "crane", seg: "congress-roosevelt", osm: "way 150184510",
    name: "Crane Company Building (Holabird & Roche, 1913), 836 S Michigan",
    ring: [[-87625016,41870790],[-87624996,41870790],[-87624413,41870802],[-87624413,41870784],[-87624413,41870701],[-87624412,41870686],[-87624744,41870678],[-87625012,41870672],[-87625014,41870728]],
    parts: [{ top: 49.0 }],
    style: { stone: "greyStone", floors: 11, ground: 6.0, bay: 4.2, mullions: 1, cornice: [1.2, 0.9], frieze: 0.8 } },
  { id: "standard-oil", seg: "congress-roosevelt", osm: "none (ring from the LiDAR)",
    name: "Standard Oil Building, 900 block of S Michigan, south of 9th St (named on the Tichnor postcard, wm3-1.jpg); ring and parts ASSUMED from the LiDAR (OSM has none)",
    ring: [[-87625270,41870490],[-87624405,41870490],[-87624405,41870116],[-87625270,41870116]],
    parts: [{ top: 85.5, rect: [-87625270, 41870308, -87624405, 41870490] },
            { top: 85.5, rect: [-87625270, 41870116, -87624960, 41870308] },
            { top: 85.5, rect: [-87624719, 41870116, -87624405, 41870308] },
            { top: 43.0, rect: [-87624960, 41870236, -87624719, 41870308] },
            { top: 16.5, rect: [-87624960, 41870116, -87624719, 41870236] }],
    style: { stone: "whiteTerracotta", base: "whiteTerracotta", floors: 20, ground: 6.0, bay: 4.0, mullions: 1, cornice: [1.6, 1.2], frieze: 1.2 } },
  { id: "graphic-arts", seg: "congress-roosevelt", osm: "way 150720482",
    name: "Graphic Arts Building, 1006 S Michigan",
    ring: [[-87624853,41869548],[-87624857,41869760],[-87624728,41869762],[-87624391,41869766],[-87624391,41869722],[-87624390,41869627],[-87624389,41869558]],
    parts: [{ top: 31.0 }],
    style: { stone: "buff", floors: 7, ground: 5.0, bay: 4.0, mullions: 1, cornice: [1.0, 0.7] } },
  { id: "music-center", seg: "congress-roosevelt", osm: "way 150720486",
    name: "Columbia College Music Center, 1014-1016 S Michigan",
    ring: [[-87624850,41869389],[-87624586,41869396],[-87624376,41869401],[-87624378,41869538],[-87624379,41869558],[-87624389,41869558],[-87624853,41869548]],
    parts: [{ top: 15.5 }],
    style: { stone: "redBrick", floors: 3, ground: 4.5, bay: 4.5, cornice: [0.8, 0.5] } },
  { id: "grant-park-hotel", seg: "congress-roosevelt", osm: "way 147217807",
    name: "Best Western Grant Park Hotel, 1100 S Michigan",
    ring: [[-87624513,41869002],[-87624375,41869001],[-87624372,41869019],[-87624373,41869036],[-87624375,41869187],[-87624376,41869218],[-87624527,41869214],[-87624557,41869214],[-87624644,41869212],[-87624740,41869210],[-87624999,41869204],[-87624995,41869064],[-87625008,41869063],[-87625006,41869021],[-87625004,41868989]],
    parts: [{ top: 28.0, rect: [-87625008, 41869074, -87624373, 41869218] },
            { top: 10.5, rect: [-87625008, 41868989, -87624373, 41869074] }],
    style: { stone: "buff", floors: 8, ground: 4.5, bay: 4.0, cornice: [0.8, 0.5] } },
  { id: "eleven-thirty", seg: "congress-roosevelt", osm: "way 226830184",
    name: "1130 S Michigan (Eleven Thirty; Draper and Kramer, 1967): garage podium from the LiDAR; tower 131.4 m and 43 floors per CTBUH (LiDAR has no returns on it)",
    ring: [[-87624365,41868649],[-87624392,41868649],[-87624484,41868649],[-87624523,41868649],[-87624524,41868700],[-87624505,41868708],[-87624509,41868827],[-87624512,41868928],[-87624513,41869002],[-87625004,41868989],[-87624997,41868735],[-87624979,41868735],[-87624926,41868736],[-87624866,41868636],[-87624829,41868572],[-87624822,41868561],[-87624862,41868486],[-87624915,41868389],[-87624986,41868388],[-87624978,41868126],[-87624976,41868024],[-87624940,41868024],[-87624715,41868029],[-87624508,41868032],[-87624418,41868033],[-87624419,41868176],[-87624419,41868212],[-87624420,41868242],[-87624424,41868382],[-87624520,41868433],[-87624518,41868483],[-87624483,41868483],[-87624389,41868484],[-87624364,41868484]],
    parts: [{ top: 7.5 },
            { y0: 7.5, top: 131.5, rect: [-87624900, 41868500, -87624560, 41868960] }],
    style: { stone: "cream", base: "greyStone", floors: 42, ground: 4.5, bay: 3.5, pier: [0.4, 0.3], spandrel: 1.0, cornice: null } },
  { id: "eleven-forty-two", seg: "congress-roosevelt", osm: "way 147217800",
    name: "1142 S Michigan",
    ring: [[-87624354,41867900],[-87624354,41867922],[-87624355,41867967],[-87624356,41868033],[-87624418,41868033],[-87624508,41868032],[-87624507,41868008],[-87624532,41868008],[-87624556,41868024],[-87624715,41868020],[-87624712,41867937],[-87624692,41867938],[-87624691,41867922],[-87624563,41867924],[-87624533,41867943],[-87624512,41867932],[-87624512,41867896]],
    parts: [{ top: 30.5 }],
    style: { stone: "redBrick", floors: 7, ground: 5.0, bay: 4.0, cornice: [0.9, 0.6] } },
  { id: "columbian", seg: "congress-roosevelt", osm: "way 147217811",
    name: "The Columbian (2008), at Roosevelt Rd (OSM: 1180 S Michigan):podium from the LiDAR, tower to OSM's 158 m",
    ring: [[-87624710,41867890],[-87624512,41867896],[-87624354,41867900],[-87624353,41867873],[-87624350,41867760],[-87624350,41867739],[-87624349,41867719],[-87624347,41867644],[-87624347,41867624],[-87624600,41867620],[-87624964,41867614],[-87624965,41867661],[-87624967,41867734],[-87624969,41867884]],
    parts: [{ top: 26.0 },
            { y0: 26.0, top: 158.0, rect: [-87624880, 41867640, -87624400, 41867860] }],
    style: { stone: "buff", base: "greyStone", floors: 46, ground: 5.5, bay: 3.5, pier: [0.5, 0.3], spandrel: 0.8, cornice: [1.0, 0.6] } },
];

// ---- Geometry helpers ----
function local(origin) {
  const [lon0, lat0] = origin, k = 111320 * Math.cos(lat0 * Math.PI / 180);
  return ([lon, lat]) => [(lon / 1e6 - lon0) * k, (lat0 - lat / 1e6) * 111070];
}
const soup = () => ({ p: [], n: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// a triangle facing `out` ([x, y, z]); flips itself if wound the other way
function tri(s, a, b, c, out) {
  let nn = cross(sub(b, a), sub(c, a));
  if (nn[0] * out[0] + nn[1] * out[1] + nn[2] * out[2] < 0) { [b, c] = [c, b]; nn = nn.map((v) => -v); }
  const l = Math.hypot(...nn) || 1;
  s.p.push(...a, ...b, ...c);
  for (let i = 0; i < 3; i++) s.n.push(nn[0] / l, nn[1] / l, nn[2] / l);
}
const quad = (s, a, b, c, d, out) => { tri(s, a, b, c, out); tri(s, a, c, d, out); };
function inside([x, z], ring) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x1, z1] = ring[i], [x2, z2] = ring[j];
    if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c;
  }
  return c;
}
// the oriented rectangle round a ring, along its first edge: { o, u, w, u0, u1, w0, w1, at(u, w) -> [x, z] }
function orect(r) {
  const d = [r[1][0] - r[0][0], r[1][1] - r[0][1]], l = Math.hypot(...d), u = [d[0] / l, d[1] / l], w = [-u[1], u[0]];
  const pu = r.map((p) => p[0] * u[0] + p[1] * u[1]), pw = r.map((p) => p[0] * w[0] + p[1] * w[1]);
  const R = { u, w, u0: Math.min(...pu), u1: Math.max(...pu), w0: Math.min(...pw), w1: Math.max(...pw) };
  R.at = (a, b) => [a * u[0] + b * w[0], a * u[1] + b * w[1]];
  return R;
}

// ---- KIT: instanced parts and merged soups, per look ----
function makeKit() {
  const K = { soups: {}, inst: { box: {}, col: {}, arch: {}, pin: {}, ogive: {}, disc: {} }, looks: new Set() };
  // K.tint is the building being drawn's tint: "limestone" -> "limestone~1", "limestone!" -> "limestone~1!"
  K.tint = 0;
  const tone = (look) => { const d = look.endsWith("!"), l = d ? look.slice(0, -1) : look; return CLEAN.has(l) ? l : `${l}~${K.tint}${d ? "!" : ""}`; };
  K.soup = (look) => { look = tone(look); K.looks.add(look); return (K.soups[look] ||= soup()); };
  const add = (kind, look, v) => { look = tone(look); K.looks.add(look); (K.inst[kind][look] ||= []).push(v); };
  // a box: centre [x, y, z], size along the edge, up, out; turned ry about y
  K.box = (look, c, along, up, out, ry) => add("box", look, [c[0], c[1], c[2], along, up, out, ry]);
  K.col = (look, x, y0, z, r, h) => add("col", look, [x, y0, z, r * 2, h, r * 2, 0]);
  // a round arch head: springing at y, span w, its square top r + 0.25 w above; centre x, z; depth d out
  K.arch = (look, x, y, z, w, d, ry) => add("arch", look, [x, y, z, w, w, d, ry]);
  // a pointed arch head: springing at y, span w, its square top 0.95 w above
  K.ogive = (look, x, y, z, w, d, ry) => add("ogive", look, [x, y, z, w, w, d, ry]);
  // a round plate facing out: centre, diameter, thickness
  K.disc = (look, x, y, z, w, d, ry) => add("disc", look, [x, y, z, w, w, d, ry]);
  K.pin = (look, x, y, z, w, h) => add("pin", look, [x, y, z, w, h, w, 0]);
  return K;
}
function unitGeometries(THREE) {
  const g = {};
  g.box = new THREE.BoxGeometry(1, 1, 1);
  g.col = new THREE.CylinderGeometry(0.5, 0.5, 1, 8, 1, false).translate(0, 0.5, 0);
  // arch head: unit span (x -0.5..0.5), opening a half circle of radius 0.5 from y = 0, top at y = 0.62, depth z -0.5..0.5
  const sh = new THREE.Shape();
  sh.moveTo(-0.5, 0); sh.lineTo(-0.5, 0.62); sh.lineTo(0.5, 0.62); sh.lineTo(0.5, 0); sh.absarc(0, 0, 0.5, 0, Math.PI, false);
  g.arch = new THREE.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false, curveSegments: 6 }).translate(0, 0, -0.5);
  // pointed arch head: two arcs of radius 1 struck from the opposite springing points, meeting at y = 0.866; top at 0.95
  const og = new THREE.Shape(), N = 5;
  og.moveTo(-0.5, 0); og.lineTo(-0.5, 0.95); og.lineTo(0.5, 0.95); og.lineTo(0.5, 0);
  for (let i = 1; i <= N; i++) { const t = i / N * Math.PI / 3; og.lineTo(-0.5 + Math.cos(t), Math.sin(t)); }
  for (let i = N - 1; i > 0; i--) { const t = i / N * Math.PI / 3; og.lineTo(0.5 - Math.cos(t), Math.sin(t)); }
  g.ogive = new THREE.ExtrudeGeometry(og, { depth: 1, bevelEnabled: false }).translate(0, 0, -0.5);
  g.disc = new THREE.CylinderGeometry(0.5, 0.5, 1, 12, 1, false).rotateX(Math.PI / 2);
  // pinnacle: a square shaft (0..0.55) and a pyramid (to 1)
  const shaft = new THREE.BoxGeometry(1, 0.55, 1).translate(0, 0.275, 0);
  const cone = new THREE.ConeGeometry(0.62, 0.47, 4, 1).rotateY(Math.PI / 4).translate(0, 0.765, 0);
  g.pin = mergeTwo(THREE, shaft, cone);
  return g;
}
function mergeTwo(THREE, a, b) {
  const A = a.toNonIndexed(), B = b.toNonIndexed(), out = new THREE.BufferGeometry();
  for (const k of ["position", "normal"]) {
    const x = A.attributes[k].array, y = B.attributes[k].array, z = new Float32Array(x.length + y.length);
    z.set(x); z.set(y, x.length); out.setAttribute(k, new THREE.BufferAttribute(z, 3));
  }
  return out;
}

// ---- Walls, facades and roofs of one part ----
// All parts of all buildings, for the party-wall and carries-on tests
function partsOf(b, L) {
  // a ring's in-line points (under 0.25 m off the line) are dropped, so each front is one run of
  // bays and not one per OSM node; michiganAvenueBuildingFootprints() keeps every point
  const ring = straighten(b.ring.map(L));
  return b.parts.map((p, i) => {
    const r = p.rect ? [[p.rect[0], p.rect[3]], [p.rect[2], p.rect[3]], [p.rect[2], p.rect[1]], [p.rect[0], p.rect[1]]].map(L) : ring;
    return { b, bi: BUILDINGS.indexOf(b), i, ring: r, y0: p.y0 || 0, top: p.top, roof: p.roof, crown: p.crown, st: { ...STYLE, ...b.style, ...(p.style || {}) } };
  });
}

function straighten(ring) {
  let r = ring;
  for (let again = true; again;) {
    again = false;
    for (let i = 0; i < r.length && r.length > 4; i++) {
      const a = r[(i + r.length - 1) % r.length], p = r[i], b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / l < 0.25) { r = r.filter((q) => q !== p); again = true; break; }
    }
  }
  return r;
}
const ROOF_SINK = 0.15;   // flat roof slabs sit this far below the walls' top (the kit rule, see the header)
const PART_DY = 0.12;     // parts' boxes are lifted 0, 1 or 2 times this (the kit rule, see the header)
function buildPart(K, P, all) {
  const { ring, y0, top, st } = P, n = ring.length;
  const storey = (Math.max(...P.b.parts.map((q) => q.top)) - st.ground) / st.floors;
  const [pw, pd] = st.pier, [ch, co] = st.cornice || [0, 0];
  const edges = [];
  for (let i = 0; i < n; i++) {
    const a = ring[i], b = ring[(i + 1) % n], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 0.3) continue;
    const d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    let nrm = [d[1], -d[0]];
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (inside([mid[0] + nrm[0] * 0.05, mid[1] + nrm[1] * 0.05], ring)) nrm = [-nrm[0], -nrm[1]];
    // one owner per wall stretch (the kit rule, see the header): where the wall lies inside another part standing on the
    // same level that is taller (or as tall and earlier in BUILDINGS), that part's wall owns the stretch and this one
    // leaves it out, cut exactly where the wall line crosses that part's ring (OSM rings overlap by 1-1.5 m here)
    const owns = (q) => q !== P && q.y0 <= y0 + 0.5 && (q.top > top + 0.05 || (Math.abs(q.top - top) <= 0.05 && (q.bi < P.bi || (q.bi === P.bi && q.i < P.i))));
    const wl = (t) => [a[0] + (b[0] - a[0]) * t - nrm[0] * 0.05, a[1] + (b[1] - a[1]) * t - nrm[1] * 0.05];
    const ts = new Set();
    const m = Math.max(1, Math.ceil(len)), runs = [];
    for (let k = 0; k <= m; k++) ts.add(k / m);
    for (const q of all) if (owns(q)) for (let i = 0, j = q.ring.length - 1; i < q.ring.length; j = i++) {
      // where the wall line (5 cm inside) crosses the edge q.ring[j] -> q.ring[i]
      const [p0, p1] = [wl(0), wl(1)], r = [p1[0] - p0[0], p1[1] - p0[1]], c = q.ring[j], f = [q.ring[i][0] - c[0], q.ring[i][1] - c[1]];
      const den = r[0] * f[1] - r[1] * f[0];
      if (Math.abs(den) < 1e-9) continue;
      const t = ((c[0] - p0[0]) * f[1] - (c[1] - p0[1]) * f[0]) / den, u = ((c[0] - p0[0]) * r[1] - (c[1] - p0[1]) * r[0]) / den;
      if (t > 0 && t < 1 && u >= 0 && u <= 1) ts.add(t);
    }
    const tl = [...ts].sort((x, y) => x - y).filter((t, i, l) => i === 0 || t - l[i - 1] > 1e-6);
    // sample each piece: what stands outside (another part), whether this building carries on above, and who owns it
    for (let k = 0; k + 1 < tl.length; k++) {
      const t = (tl[k] + tl[k + 1]) / 2, p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      const po = [p[0] + nrm[0] * 0.6, p[1] + nrm[1] * 0.6], pi = [p[0] - nrm[0] * 0.4, p[1] - nrm[1] * 0.4];
      let occ = 0, cont = false, skip = false, own = false;
      for (const q of all) {
        if (q === P) continue;
        if (q.y0 <= y0 + 0.5 && q.top > y0 + 0.05 && q.top > occ && inside(po, q.ring)) { occ = q.top; own = !!st.own && (st.own === "all" || q.b === P.b) && q.top < top - 6; }
        if (q.b === P.b && Math.abs(q.y0 - top) < 0.05 && inside(pi, q.ring)) cont = true;
        if (!skip && owns(q) && inside(wl(t), q.ring)) skip = true;
      }
      // the party wall starts 0.3 m below the neighbour's top, under its sunk roof slab (ROOF_SINK); a stretch another
      // part owns counts as a party run for the ends beside it
      const v0 = occ > 0 ? Math.max(y0, occ - 0.3) : y0, key = skip ? "skip" : `${v0.toFixed(2)}|${cont}|${own}`;
      if (runs.length && runs[runs.length - 1].key === key) runs[runs.length - 1].t1 = tl[k + 1];
      else runs.push({ key, v0, cont, skip, own, party: skip || (occ > 0 && !own), t0: tl[k], t1: tl[k + 1] });
    }
    // a sliver under 0.3 m beside an owned stretch (where the rings' corners nearly meet) goes with it: its end piers
    // reached back over the owner's wall
    runs.forEach((r, i) => {
      if (!r.skip && (r.t1 - r.t0) * len < 0.3 && (runs[i - 1]?.skip || runs[i + 1]?.skip)) Object.assign(r, { skip: true, party: true, key: "skip" });
    });
    edges.push({ a, b, len, d, nrm, runs, ry: Math.atan2(-d[1], d[0]), ns: Math.abs(d[1]) > Math.abs(d[0]) });
  }
  const convexAt = (e, f) => (e.d[0] * f.d[1] - e.d[1] * f.d[0]) * (e.nrm[0] * e.d[1] - e.nrm[1] * e.d[0]) > 0;
  // no flicker (the kit rule, see the header): ground parts start 0.5-0.8 m below grade by building index, so touching
  // neighbours' bottom faces differ by 10 cm; a part on top of another starts 0.3 m down inside it, under its roof slab
  const yb = y0 === 0 ? -0.5 - 0.1 * (P.bi % 4) : y0 - 0.3;
  // the part's boxes are lifted 0, 12 or 24 cm by building and part index, so side-by-side parts of one top share no
  // cornice or band plane (lint 2026-12-13)
  const lift = PART_DY * ((P.bi + P.i) % 3);
  // a run's end is a party end where the run beside it (on this edge or the next) is a party wall: nothing reaches past it
  const partyEnd = (e, r, prev, next) => ({
    a: r.t0 > 0 ? true : !!prev.runs[prev.runs.length - 1]?.party,
    b: r.t1 < 1 ? true : !!next.runs[0]?.party });
  edges.forEach((e, ei) => {
    const prev = edges[(ei + edges.length - 1) % edges.length], next = edges[(ei + 1) % edges.length];
    for (const r of e.runs) {
      if (r.skip || r.v0 >= top - 0.05) continue;
      const s0 = r.t0 * e.len, s1 = r.t1 * e.len, P2 = (s, out = 0) => [e.a[0] + e.d[0] * s + e.nrm[0] * out, e.a[1] + e.d[1] * s + e.nrm[1] * out];
      const out3 = [e.nrm[0], 0, e.nrm[1]];
      const wall = (look, ya, yz) => {
        const p = P2(s0), q = P2(s1);
        quad(K.soup(look), [p[0], ya, p[1]], [q[0], ya, q[1]], [q[0], yz, q[1]], [p[0], yz, p[1]], out3);
      };
      const back = !r.own && (st.front === "west" ? e.nrm[0] > 0.7 : e.nrm[0] < -0.7);
      if (r.party) { wall(st.party, r.v0, top); continue; }
      const stone = back ? st.back : st.stone;
      const tiered = st.tiers && !back, tiers = tiered ? tiersOf(P, r.cont, yb) : null;
      // a ground part lower than the ground storey is all storefront (its glass would overlap the storefront of the part on it)
      if (tiered) { /* tierWall draws its own backing */ }
      else if (y0 === 0 && !back) { wall("storefront", yb, Math.min(st.ground, top)); if (top > st.ground) wall("glass", st.ground, top); }
      else wall("glass", yb, top);
      const runLen = s1 - s0, pe = partyEnd(e, r, prev, next), endA = r.t0 === 0 && !pe.a, endB = r.t1 === 1 && !pe.b;
      // every box on an E-W wall sits 7 cm lower than on a N-S wall, so boxes meeting at a corner share no horizontal plane;
      // plus the part's lift. The offsets are 0, 0.12, 0.24 and -0.07, 0.05, 0.17: 5 cm apart or more
      const dy = (e.ns ? 0 : -0.07) + lift;
      const box = (look, s, along, ya, yz, o0, o1) => {
        const c = P2(s, (o0 + o1) / 2);
        K.box(look, [c[0], (ya + yz) / 2 + dy, c[1]], along, yz - ya, o1 - o0, e.ry);
      };
      const yTop = r.cont || !ch ? top : top - ch + 0.1;
      const nb = Math.max(1, Math.round(runLen / (back ? st.bay * 1.3 : st.bay))), bw = runLen / nb;
      // piers, the end ones set in 6 cm (11 at a party end) so the corner block owns the corner and no face touches a
      // neighbour's; at a concave corner a N-S wall's boxes stop clear of the E-W wall's (pd + 0.16). Each kind of box
      // has its own back plane (-0.1 to -0.4 behind the wall) and base piers are 12 cm wider than the piers on them, so no
      // two of the building's own boxes share a face either
      const concave = (end) => e.ns && (end === "a" ? r.t0 === 0 && !convexAt(prev, e) : r.t1 === 1 && !convexAt(e, next));
      const inA = Math.max(pe.a ? 0.11 : 0.06, concave("a") ? pd + 0.16 : 0);
      const inB = Math.max(pe.b ? 0.11 : 0.06, concave("b") ? pd + 0.16 : 0);
      if (tiered) {
        tierWall(K, P, tiers, { e, r, s0, s1, inA, inB, dy, yb, box, P2, wall, out3, endA, endB, prev, next, convexAt });
        if (endB && next.runs[0] && !next.runs[0].party && convexAt(e, next)) for (const t of tiers) {
          // the corner block, one length per tier, in that tier's stone
          const IN = 0.5, oa = 1.5 * pd + 0.06, oo = 1.5 * pd + 0.08, ca = (oa - IN) / 2, c2 = (oo - IN) / 2;
          const lo = Math.max(t.y0, r.v0, next.runs[0].v0) + (t.first ? -0.1 : 0) + lift, hi = t.y1 + (t.last ? (ch && !r.cont ? 0.1 : -ROOF_SINK - 0.1) : 0) + lift;
          if (hi - lo > 0.2) K.box(t.look, [e.b[0] + next.nrm[0] * ca + e.nrm[0] * c2, (lo + hi) / 2, e.b[1] + next.nrm[1] * ca + e.nrm[1] * c2], oa + IN, hi - lo, oo + IN, e.ry);
        }
        continue;
      }
      for (let i = 0; i <= nb; i++) {
        const s = i === 0 ? s0 + pw / 2 + inA : i === nb ? s1 - pw / 2 - inB : s0 + i * bw;
        if (y0 === 0 && !back) box(`${st.base}!`, s + (i === 0 ? 0.12 : i === nb ? -0.12 : 0), pw + 0.12, yb, st.ground + 0.1, -0.2, pd + 0.05);
        box(stone, s, pw, y0 === 0 && !back ? st.ground : yb, yTop, -0.1, pd);
        if (st.columns && !back && y0 === 0 && i > 0 && i < nb) {
          const c = P2(s, pd + st.columns.r + 0.12);
          K.col(stone, c[0], st.columns.y0, c[1], st.columns.r, st.columns.y1 - st.columns.y0);
        }
      }
      // mullions, full height between the piers; on a ground part they start 15 cm above the ground storey, clear of the
      // base piers' tops (ground + 0.1), whose ends they touched (lint 2026-12-13)
      if (st.mullions && !back) for (let i = 0; i < nb; i++) for (let j = 1; j <= st.mullions; j++) {
        box(stone, s0 + (i + j / (st.mullions + 1)) * bw, 0.16, y0 === 0 ? st.ground + 0.15 : y0, yTop, -0.15, 0.12);
      }
      // the ground storey's band, then a spandrel at every storey line; each ends 10 cm inside the end pier (not flush with
      // its outer side, which flickered against the band's end: lint 2026-12-13), so the pier owns that plane. A run whose
      // end piers meet or overlap (shorter than 2 piers + 0.3 m) has none: the band's end met the far pier's inner side
      const sl = runLen - inA - inB - 0.2, sc = s0 + inA + 0.1 + sl / 2;
      if (sl > 2 * pw + 0.1) {
      if (y0 === 0) box(back ? stone : st.base, sc, sl, st.ground - 0.2, st.ground + st.spandrel * 0.9, -0.25, pd - 0.05);
      for (let y = st.ground + storey; y < yTop - 0.6; y += storey) {
        if (y < y0 + 0.3) continue;
        box(stone, sc, sl, y - st.spandrel * 0.4, y + st.spandrel * 0.6, -0.3, pd - 0.15);
      }
      }   // (a run too short for them has no band or spandrels)
      // round-arched ground storey openings, between the piers (back plane -0.18)
      if (st.arches && y0 === 0 && !back) for (let i = 0; i < nb; i++) {
        const w = bw - pw, c = P2(s0 + (i + 0.5) * bw, (pd - 0.15) / 2 - 0.18);
        K.arch(st.base === "bronze" ? stone : st.base, c[0], st.ground - 0.62 * w - 0.1, c[1], w + 0.1, pd - 0.15, e.ry);
      }
      // frieze and cornice; E-W cornices run 6 cm past N-S ones at corners and sit 7 cm lower, so no faces coincide.
      // A cornice turns only a free corner: at a party end it stops 10 cm short of the party line
      if (ch && !r.cont) {
        if (st.frieze || pw > 0.4) box(`${stone}!`, sc, sl, top - ch - (st.frieze || 0.45), top - ch + 0.05, -0.35, pd + 0.1);
        const ext = (atEnd, f, inset) => (!atEnd ? -inset : convexAt(atEnd === "a" ? f : e, atEnd === "a" ? e : f) ? pd + co + (e.ns ? -0.06 : 0.06) : -0.06);
        const xa = ext(endA ? "a" : null, prev, inA), xb = ext(endB ? "b" : null, next, inB);
        const ya = top - ch, yz = top + 0.3;   // dy lowers it on an E-W wall
        box(stone, (s0 - xa + s1 + xb) / 2, runLen + xa + xb, ya, yz, -0.4, pd + co);
      }
      // corner block at a convex corner where the next edge is also a facade; 10 cm deeper than the piers, and its top
      // 10 cm into the cornice (or, without one, 25 cm under the wall top: 10 cm under the sunk roof slab), so it shares no
      // face with them
      // Its outer faces stand 1.5 pd + 0.06 (along the edge) and 1.5 pd + 0.08 (out) from the walls; its inner faces reach
      // 0.5 m into the building, past every box's back plane (-0.1 to -0.4), which they met within 5 mm at -pd/2 - 0.08
      // (lint 2026-12-13)
      if (endB && next.runs[0] && !next.runs[0].party && convexAt(e, next)) {
        const p = e.b, nx = e.nrm, mx = next.nrm, cb = yb - 0.1 + lift, IN = 0.5;
        const ct = (ch && !r.cont ? yTop + 0.1 : yTop - ROOF_SINK - 0.1) + lift;
        const oa = 1.5 * pd + 0.06, oo = 1.5 * pd + 0.08, ca = (oa - IN) / 2, co2 = (oo - IN) / 2;
        const cc = [p[0] + mx[0] * ca + nx[0] * co2, p[1] + mx[1] * ca + nx[1] * co2];
        K.box(back ? st.back : stone, [cc[0], (cb + ct) / 2, cc[1]], oa + IN, ct - cb, oo + IN, e.ry);
      }
    }
  });
  // roof: flat, gable or hip. The flat slab is sunk ROOF_SINK below the walls' top, so no box top (piers, crowns, a
  // part standing on it) shares its plane
  const roofLook = st.roof;
  if (P.roof && P.roof.type === "mansard") mansard(K, P.roof, orect(ring), top, st);
  else if (P.roof) pitched(K, P.roof.type, orect(ring), top, P.roof.rise, P.roof.along, roofLook, st.stone);
  else {
    const S = K.soup(roofLook), yr = top - ROOF_SINK;
    // THREE.ShapeUtils is passed in via K
    for (const [i, j, k] of K.tri(ring)) tri(S, [ring[i][0], yr, ring[i][1]], [ring[j][0], yr, ring[j][1]], [ring[k][0], yr, ring[k][1]], [0, 1, 0]);
  }
  // pinnacles at the convex corners (and the gable peaks)
  if (P.crown) {
    const [w, h] = st.pinnacle;
    for (let i = 0; i < n; i++) {
      const e = edges.find((x) => x.a === ring[i]), f = edges.find((x) => x.b === ring[i]);
      if (!e || !f || !convexAt(f, e)) continue;
      const c = [ring[i][0] + (e.nrm[0] + f.nrm[0]) * 0.2, ring[i][1] + (e.nrm[1] + f.nrm[1]) * 0.2];
      K.pin(st.stone, c[0], top - 1.0, c[1], w, h);
    }
  }
}

// ---- Tiers: a facade in horizontal bands, each with its own stone, bays and openings (2026-12-21) ----
/*
 * STYLE.tiers is a list from the ground up. A tier ends at `to` (metres above the sidewalk; 0 or less counts down from the
 * part's top) and starts where the one below ended. Keys:
 *   look, bay (target m) or bays [[weight, kind], ...] (the avenue front only, when longer than `min`, default 14 m), pw (solid between
 *   openings, m), end (solid at each end, m), kind: "w" window, "a" round arch, "p" pointed arch, "o" round arch with a
 *   projecting bay window, "s" solid; side (another kind for the side streets' walls); rows or h (storey height), sp (solid between rows, m), recess (rows inside an arch are
 *   thin dark bars), crown (stone over an arch, m), blind (filled in: its look), glass, mull (upright bars per opening), frame
 *   (window frames' look), col { r, look } (columns at the bay lines), inlay (panel look on wide solids), quoin (corner
 *   blocks' look), lines [look, storey height] (glass walls), belt [h, out] or null, cornice [h, out, look, bracket spacing], mottle (share of stained stones)
 */
function tiersOf(P, cont, yb) {
  const { st, top, y0 } = P, end = top - (st.cornice && !cont ? st.cornice[0] : 0), out = [];
  let y = y0;
  for (const t of st.tiers) {
    const y1 = Math.min(end, t.to <= 0 ? top + t.to : t.to);
    if (y1 - y < 0.5) continue;
    out.push({ ...t, y0: out.length ? y : yb, g0: y, y1, first: !out.length });
    y = y1;
  }
  if (out.length) { const l = out[out.length - 1]; l.last = true; l.y1 = end; }
  return out;
}
const hash = (...v) => { let h = 2166136261; for (const x of v) h = Math.imul(h ^ (Math.round(x * 100) | 0), 16777619); return ((h ^ (h >>> 13)) >>> 0) % 1000 / 1000; };
function tierWall(K, P, tiers, F) {
  const { e, r, s0, s1, inA, inB, box, P2, wall, out3, dy } = F, { st } = P, pd = st.pier[1], A = s0 + inA, B = s1 - inB;
  // a flat strip `o` metres out from the wall
  const strip = (look, a, b, ya, yz, o) => {
    if (b - a < 0.02 || yz - ya < 0.02) return;
    const p = P2(a, o), q = P2(b, o); quad(K.soup(look), [p[0], ya, p[1]], [q[0], ya, q[1]], [q[0], yz, q[1]], [p[0], yz, p[1]], out3);
  };
  // a box all along the run that turns free corners (cornices)
  const crown = (look, ya, yz, o) => {
    const ext = (free, f, n, inset) => (!free ? -inset : F.convexAt(f, n) ? pd + o + (e.ns ? -0.06 : 0.06) : -0.06);
    const xa = ext(F.endA, F.prev, e, inA), xb = ext(F.endB, e, F.next, inB);
    box(look, (s0 - xa + s1 + xb) / 2, s1 - s0 + xa + xb, ya, yz, -0.4, pd + o);
  };
  const brackets = (look, ya, o, step) => {
    const n = Math.max(1, Math.round((B - A - 0.6) / step));
    for (let i = 0; i <= n; i++) box(look, A + 0.3 + i * (B - A - 0.6) / n, 0.32, ya - 0.45, ya + 0.1, -0.2, pd + o * 0.72);
  };
  tiers.forEach((t, ti) => {
    const y0 = Math.max(t.y0, r.v0), y1 = t.y1, dark = `${t.look}!`;
    if (y1 - y0 < 0.4 || B - A < 0.6) return;
    const pw = t.pw ?? 1, end = Math.min(t.end ?? 0, (B - A) / 4), sp = t.sp ?? 1, glass = t.glass || (t.first && P.y0 === 0 ? "storefront" : "glass");
    // the bays: [from, to, kind], then each opening
    const a0 = A + end, a1 = B - end, cells = [];
    if (t.bays && e.ns && B - A > (t.min ?? 14)) {
      const sum = t.bays.reduce((v, x) => v + x[0], 0); let x = a0;
      for (const [w, k] of t.bays) { const d = w / sum * (a1 - a0); cells.push([x, x + d, k]); x += d; }
    } else {
      // a short return (under 0.65 of a bay) is solid; `side` is another kind for the side streets' walls
      const kind = a1 - a0 < 0.65 * (t.bay ?? 5) && (t.bay ?? 5) < 20 ? "s" : (!e.ns && t.side) || t.kind || "w", n = Math.max(1, Math.round((a1 - a0) / (t.bay ?? 5)));
       for (let i = 0; i < n; i++) cells.push([a0 + i * (a1 - a0) / n, a0 + (i + 1) * (a1 - a0) / n, kind]); }
    const open = cells.filter((c) => c[2] !== "s" && c[1] - c[0] > pw + 0.3).map(([a, b, k]) => ({ a: a + pw / 2, b: b - pw / 2, k, w: b - a - pw }));
    // the backing: glass, or the filled-in stone
    wall(open.length ? t.blind || glass : dark, y0, y1);
    // the gaps left at a concave corner, in stone and not glass
    if (A - s0 > 0.2) strip(dark, s0, A + 0.05, y0, y1, 0.07);
    if (s1 - B > 0.2) strip(dark, B - 0.05, s1, y0, y1, 0.07);
    // solids between the openings, each with a dark foot at the ground
    let x = A; const solids = [];
    for (const c of [...open, { a: B, b: B }]) { if (c.a - x > 0.05) solids.push([x, c.a]); x = c.b; }
    const narrow = t.col && t.col.only;   // columns stand in for the inner piers
    solids.forEach(([a, b], i) => {
      if (narrow && i > 0 && i < solids.length - 1) return;
      box(t.look, (a + b) / 2, b - a, y0, y1, -0.1, pd);
      if (t.first && P.y0 === 0 && r.v0 <= 0) box(dark, (a + b) / 2 + (i ? 0 : 0.04) - (i === solids.length - 1 ? 0.04 : 0), b - a + 0.08, y0 - 0.06, 0.8, -0.2, pd + 0.07);
      if (t.inlay && b - a > 1.3) strip(t.inlay, a + 0.35, b - 0.35, y0 + 0.5, y1 - 0.5, pd + 0.05);
    });
    // storey lines
    const n = t.rows || Math.max(1, Math.round((y1 - t.g0) / (t.h || 3.6))), rh = (y1 - t.g0) / n;
    const arched = open.some((c) => c.k !== "w"), L0 = A + 0.1, L1 = B - 0.1;
    if (open.length) for (let k = 0; k <= n; k++) {
      const y = t.g0 + k * rh, ya = Math.max(y0, y - (k ? 0.4 * sp : 0)), yz = Math.min(y1, y + (k < n ? 0.6 * sp : 0));
      if (yz - ya < 0.05 || y < y0 - 0.01 || (k === 0 && t.first && !t.sill)) continue;
      if (t.recess && k > 0 && k < n) { for (const c of open) strip(t.recess, c.a, c.b, y - 0.35, y + 0.35, 0.09); continue; }
      if (k === n && arched) { for (const c of open) if (c.k === "w") box(t.look, (c.a + c.b) / 2, c.w + 0.1, y - 0.4 * sp - (t.drop ?? 0), y1, -0.3, pd - 0.05); continue; }
      box(t.look, (L0 + L1) / 2, L1 - L0, ya, yz, -0.3, pd - 0.05);
    }
    // level lines for glass walls: one flat strip per storey
    if (t.lines) for (let y = t.g0 + t.lines[1]; y < y1 - 0.5; y += t.lines[1]) if (y > y0) strip(t.lines[0], A, B, y - 0.16, y + 0.16, 0.08);
    // openings
    const top = y1 - (t.crown ?? 0.5);
    for (const c of open) {
      const m = (c.a + c.b) / 2, w = c.w; let spring = y1 - 0.4 * sp;
      if (c.k !== "w") {
        const f = c.k === "p" ? 0.95 : 0.62; spring = top - f * w;
        const q = P2(m, (pd - 0.28) / 2);
        (c.k === "p" ? K.ogive : K.arch)(t.look, q[0], spring + dy, q[1], w + 0.1, pd + 0.08, e.ry);
        if (y1 - top > 0.02) box(t.look, m, w + 0.12, top - 0.05, y1, -0.22, pd - 0.07);
      }
      if (c.k === "o") {   // the projecting bay window: a dark metal box with a wide pane per storey
        box("darkGreen", m, w * 0.82, y0 + 0.2, spring + 0.1, -0.12, pd + 0.55);
        for (let k = 0; k < n; k++) { const ya = t.g0 + k * rh + 0.9, yz = Math.min(spring - 0.4, t.g0 + (k + 1) * rh - 0.35);
          strip("blueGreyGlass", m - w * 0.33, m - w * 0.2, ya, yz, pd + 0.6); strip("blueGreyGlass", m - w * 0.17, m + w * 0.17, ya, yz, pd + 0.6); strip("blueGreyGlass", m + w * 0.2, m + w * 0.33, ya, yz, pd + 0.6); }
      }
      if (t.frame && c.k === "w") for (let k = 0; k < n; k++) {
        const ya = t.g0 + k * rh + 0.6 * sp, yz = t.g0 + (k + 1) * rh - 0.4 * sp; if (ya < y0) continue;
        strip(t.frame, c.a, c.b, ya - 0.02, yz, 0.06); strip("glass", c.a + 0.17, c.b - 0.17, ya + 0.17, (ya + yz) / 2 - 0.05, 0.12); strip("glass", c.a + 0.17, c.b - 0.17, (ya + yz) / 2 + 0.05, yz - 0.17, 0.12);
      }
      for (let j = 1; j <= (c.k === "o" ? 0 : t.mull || 0); j++) { const s = c.a + j * w / (t.mull + 1); strip(t.mullLook || t.look, s - 0.09, s + 0.09, y0, c.k === "w" ? y1 : spring, 0.17); }
    }
    // columns at the bay lines, with a square capital
    if (t.col && y0 <= t.g0 + 0.01) for (let i = 0; i + 1 < open.length; i++) {
      const g = open[i + 1].a - open[i].b; if (g > pw + 1.2) continue;
      const s = (open[i].b + open[i + 1].a) / 2, R = t.col.r, o = pd + (narrow ? -R + 0.05 : R * 0.45), h1 = open[i].k === "w" ? y1 - 0.3 : top - 0.62 * open[i].w;
      const q = P2(s, o); K.col(t.col.look || t.look, q[0], t.g0 + 0.15, q[1], R, h1 - t.g0 - 0.25);
      box(t.look, s, R * 2.7, h1 - 0.35, h1 + 0.12, -0.13, o + R * 1.3);
    }
    // corner blocks (quoins), alternately long and short
    if (t.quoin) for (let y = y0 + 0.2, k = 0; y + 0.7 < y1; y += 0.95, k++) for (const side of [0, 1]) {
      const w = k % 2 ? 0.9 : 1.5; box(t.quoin, side ? B - w / 2 - 0.05 : A + w / 2 + 0.05, w, y, y + 0.7, -0.14, pd + 0.06);
    }
    // stained and uneven stones: dark patches on the solids, from a seed
    if (t.mottle) solids.forEach(([a, b], i) => {
      for (let y = Math.max(y0, 0.9) + 0.35, k = 0; y + 0.6 < y1 - 0.3; y += 0.75, k++) for (let s = a + 0.08, j = 0; s + 0.35 < b; s += 0.9, j++) {
        if (hash(s, y, i, j) < t.mottle) strip(dark, s, Math.min(b - 0.08, s + 0.75), y, y + 0.55, pd + 0.05);
      }
    });
    // the soot under this tier's belt or cornice, on the stone only
    const room = !open.length ? 0.6 : arched ? Math.min(0.45, y1 - top) : 0.35 * sp;
    if ((t.last ? st.cornice && !r.cont : t.cornice) && room > 0.15) strip(dark, A + 0.05, B - 0.05, y1 - room, y1 + dy, pd + 0.04);
    if (t.last) return;
    if (t.cornice) { const [h, o, look, step] = t.cornice; crown(look || t.look, y1 - h / 2, y1 + h / 2, o); if (step) brackets(look || t.look, y1 - h / 2, o, step); }
    else if (t.belt !== null) { const [h, o] = t.belt || [0.4, 0.12]; box(t.beltLook || dark, (A + B) / 2, B - A - 0.1, y1 - h / 2, y1 + h / 2, -0.25, pd + o); }
  });
  if (st.cornice && !r.cont) {
    const [h, o, look, step] = st.cornice, c = look || tiers[tiers.length - 1].look;
    crown(c, P.top - h, P.top + 0.3, o); if (step) brackets(c, P.top - h, o, step);
  }
}
// ---- Roof pieces and set pieces ----
// a straight bar from p to q, w wide and h deep, ends open (raking cornices, tails)
function bar(S, p, q, w, h) {
  const d = sub(q, p), l = Math.hypot(...d), u = d.map((v) => v / l);
  let a = cross(u, [0, 1, 0]); const al = Math.hypot(...a); a = al < 1e-6 ? [1, 0, 0] : a.map((v) => v / al);
  const b = cross(a, u), at = (c, i, j) => c.map((v, k) => v + a[k] * i * w / 2 + b[k] * j * h / 2), C = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  C.forEach(([i, j], k) => { const [m, n] = C[(k + 1) % 4], o = a.map((v, z) => v * (i + m) + b[z] * (j + n)); quad(S, at(p, i, j), at(p, m, n), at(q, m, n), at(q, i, j), o); });
  for (const [c, o] of [[p, u.map((v) => -v)], [q, u]]) quad(S, ...C.map(([i, j]) => at(c, i, j)), o);
}
// a tube of n-sided rings [x, y, z, half-height, half-width] whose rings stand across the path in the plane (up or x, z)
function loft(S, rings, n = 8, closed = true) {
  const pts = rings.map((g, i) => {
    const a = rings[Math.max(0, i - 1)], b = rings[Math.min(rings.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, v = [-dy / l, dx / l];
    return Array.from({ length: n }, (_, k) => { const t = (k + 0.5) / n * 2 * Math.PI; return [g[0] + v[0] * Math.sin(t) * g[3], g[1] + v[1] * Math.sin(t) * g[3], g[2] + Math.cos(t) * g[4]]; });
  });
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < n; k++) {
    const m = (k + 1) % n, c = rings[i], q = [pts[i][k], pts[i][m], pts[i + 1][m], pts[i + 1][k]], o = [0, 1, 2].map((z) => (q[0][z] + q[1][z] + q[2][z] + q[3][z]) / 4 - (c[z] + rings[i + 1][z]) / 2);
    quad(S, ...q, o);
  }
  if (closed) for (const i of [0, rings.length - 1]) { const o = sub(rings[i].slice(0, 3), rings[i ? i - 1 : 1].slice(0, 3)); for (let k = 1; k + 1 < n; k++) tri(S, pts[i][0], pts[i][k], pts[i][k + 1], o); }
}
/*
 * A mansard over an oriented rectangle: roof.prof is [[inset, height], ...] from the eaves up, so the foot and the shoulder can
 * curve; a brick cap [inset, height, look]; and rows of dormers [{ y, n: spacing, w, h, round }] on all four sides
 */
function mansard(K, roof, R, y, st) {
  const S = K.soup(st.roof), at = (i, h) => [[R.u0 + i, R.w0 + i], [R.u1 - i, R.w0 + i], [R.u1 - i, R.w1 - i], [R.u0 + i, R.w1 - i]].map(([a, b]) => { const [x, z] = R.at(a, b); return [x, y + h, z]; });
  const cx = R.at((R.u0 + R.u1) / 2, (R.w0 + R.w1) / 2), P = roof.prof, rings = P.map(([i, h]) => at(i, h));
  for (let k = 0; k + 1 < rings.length; k++) for (let c = 0; c < 4; c++) {
    const d = (c + 1) % 4, q = [rings[k][c], rings[k][d], rings[k + 1][d], rings[k + 1][c]], m = [(q[0][0] + q[1][0]) / 2, (q[0][2] + q[1][2]) / 2], e = [q[1][0] - q[0][0], q[1][2] - q[0][2]];
    let o = [e[1], 0.3, -e[0]]; if (o[0] * (m[0] - cx[0]) + o[2] * (m[1] - cx[1]) < 0) o = [-o[0], 0.3, -o[2]];
    quad(S, ...q, [o[0], Math.hypot(...e) * 0.2, o[2]]);
  }
  quad(S, ...rings[rings.length - 1], [0, 1, 0]);
  const ry = Math.atan2(-R.u[1], R.u[0]), box = (look, i, ya, yz) => K.box(look, [cx[0], (ya + yz) / 2, cx[1]], R.u1 - R.u0 - 2 * i, yz - ya, R.w1 - R.w0 - 2 * i, ry);
  const [ci, ch, cl] = roof.cap, hy = y + P[P.length - 1][1]; box(cl, ci, hy - 0.3, hy + ch); box("roof", ci + 0.4, hy, hy + ch + 0.07);
  const inset = (h) => { for (let k = 0; k + 1 < P.length; k++) if (h <= P[k + 1][1]) return P[k][0] + (P[k + 1][0] - P[k][0]) * (h - P[k][1]) / (P[k + 1][1] - P[k][1]); return P[P.length - 1][0]; };
  const base = at(0, 0);
  for (let c = 0; c < 4; c++) {
    const a = base[c], b = base[(c + 1) % 4], len = Math.hypot(b[0] - a[0], b[2] - a[2]), d = [(b[0] - a[0]) / len, (b[2] - a[2]) / len];
    let nn = [d[1], -d[0]]; if (nn[0] * (a[0] - cx[0]) + nn[1] * (a[2] - cx[1]) < 0) nn = nn.map((v) => -v);
    const yaw = Math.atan2(nn[0], nn[1]);
    for (const m of roof.dormers) { const k = Math.max(1, Math.round((len - 3) / m.n)); for (let i = 0; i < k; i++) {
      const s = 1.5 + (i + 0.5) * (len - 3) / k, face = -inset(m.y) + 0.35, deep = 2.2, mid = face - deep / 2, p = (o) => [a[0] + d[0] * s + nn[0] * o, a[2] + d[1] * s + nn[1] * o], q = p(mid), f = p(face + 0.02);
      if (m.round) { K.disc("white", q[0], y + m.y, q[1], m.w, deep, yaw); K.disc("glass", f[0], y + m.y, f[1], m.w * 0.66, 0.2, yaw); continue; }
      K.box("white", [q[0], y + m.y + m.h / 2, q[1]], m.w, m.h, deep, yaw); K.disc("white", q[0], y + m.y + m.h, q[1], m.w * 0.98, deep - 0.12, yaw);
      K.box("glass", [f[0], y + m.y + m.h * 0.5, f[1]], m.w * 0.62, m.h * 0.8, 0.14, yaw); K.disc("glass", f[0], y + m.y + m.h * 0.9, f[1], m.w * 0.62, 0.2, yaw);
    } }
  }
}
// a stone railing from p to q ([x, z]) standing on y: posts, a foot, a rail and balusters
function balustrade(K, look, p, q, y, h = 1.0) {
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]), ry = Math.atan2(-(q[1] - p[1]), q[0] - p[0]), at = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], m = at(0.5);
  K.box(look, [m[0], y + 0.08, m[1]], l, 0.24, 0.42, ry); K.box(look, [m[0], y + h - 0.1, m[1]], l, 0.2, 0.46, ry);
  const n = Math.max(1, Math.round(l / 4)), b = Math.max(1, Math.round(l / 0.5));
  for (let i = 0; i <= n; i++) { const c = at(i / n); K.box(look, [c[0], y + h / 2 + 0.03, c[1]], 0.56, h + 0.18, 0.6, ry); }
  for (let i = 0; i < b; i++) { const c = at((i + 0.5) / b); K.box(look, [c[0], y + h / 2, c[1]], 0.2, h - 0.3, 0.2, ry); }
}
/*
 * One of the Art Institute's two lions, facing west (-x), on its plinth: about 2.9 m nose to rump and 2.6 m tall. Simple lofted
 * shapes, the one approved exception to the no-artwork rule. The south one strides with its head up, the north one's is level
 */
function lion(K, x, z, yb, up) {
  const h = 1.5; K.box("granite", [x, yb + h / 2 - 0.1, z], 3.5, h + 0.2, 1.5, 0); K.box("granite!", [x, yb + 0.1, z], 3.8, 0.5, 1.8, 0);
  const S = K.soup("lionBronze"), y = yb + h, T = (g) => [x + g[0], y + g[1], z + (g[2] || 0), g[3], g[4]];
  K.box("lionBronze", [x, y + 0.05, z], 3.1, 0.16, 1.15, 0);
  loft(S, [[1.25, 1.35, 0, 0.18, 0.16], [1.1, 1.36, 0, 0.36, 0.32], [0.6, 1.33, 0, 0.36, 0.31], [0, 1.36, 0, 0.4, 0.34], [-0.5, 1.45, 0, 0.5, 0.4], [-0.85, 1.5, 0, 0.38, 0.32]].map(T), 10);          // body
  loft(S, [[-0.1, 1.6, 0, 0.4, 0.34], [-0.45, 1.75, 0, 0.66, 0.52], [-0.78, 1.95 + up / 2, 0, 0.74, 0.58], [-1.0, 2.1 + up, 0, 0.6, 0.5], [-1.16, 2.16 + up, 0, 0.36, 0.32]].map(T), 10);                                            // mane
  loft(S, [[-0.95, 2.14 + up, 0, 0.32, 0.27], [-1.22, 2.2 + up * 1.3, 0, 0.29, 0.24], [-1.4, 2.14 + up * 1.7, 0, 0.19, 0.16], [-1.58, 2.12 + up * 2, 0, 0.14, 0.13]].map(T), 8);                   // head and muzzle
  for (const s of [-1, 1]) {
    loft(S, [[-1.16, 2.38 + up, s * 0.24, 0.1, 0.09], [-1.1, 2.56 + up, s * 0.28, 0.04, 0.04]].map(T), 5);                                                                                            // ear
    const f = s * 0.16;   // a stride: one foreleg and the other hind leg forward
    loft(S, [[-0.6, 1.5, s * 0.24, 0.25, 0.17], [-0.68 - f, 0.85, s * 0.25, 0.15, 0.13], [-0.7 - f * 1.6, 0.3, s * 0.25, 0.11, 0.11], [-0.76 - f * 1.6, 0.1, s * 0.25, 0.16, 0.15]].map(T), 7);           // foreleg
    loft(S, [[0.95, 1.4, s * 0.2, 0.33, 0.18], [0.88 + f, 0.9, s * 0.24, 0.24, 0.15], [1.12 + f, 0.5, s * 0.24, 0.11, 0.1], [1.0 + f, 0.1, s * 0.24, 0.15, 0.14]].map(T), 7);                              // hind leg
    K.box("lionBronze", [x - 0.86 - f * 1.6, y + 0.18, z + s * 0.25], 0.42, 0.18, 0.28, 0); K.box("lionBronze", [x + 0.9 + f, y + 0.18, z + s * 0.24], 0.42, 0.18, 0.28, 0);                                         // paws
  }
  loft(S, [[1.2, 1.5, 0, 0.07, 0.07], [1.5, 1.3, 0, 0.06, 0.06], [1.58, 0.85, 0.02, 0.05, 0.05], [1.46, 0.45, 0.05, 0.05, 0.05], [1.62, 0.25, 0.08, 0.1, 0.1]].map(T), 5);                                    // tail
}
// Set pieces an entry's `extras` can name
const EXTRAS = {
  lion: (K, x, L) => { const [a, b] = L(x.at); lion(K, a, b, 0, x.up); },
  balustrade: (K, x, L) => balustrade(K, x.look, L(x.from), L(x.to), x.y, x.h),
  // a pediment on the west face of `rect`: a stone triangle with raking cornices, eaves at y, `rise` high
  pediment: (K, x, L) => {
    const [px, z0] = L([x.rect[0], x.rect[3]]), [, z1] = L([x.rect[0], x.rect[1]]), m = (z0 + z1) / 2, o = px - 0.75, S = K.soup(x.look);
    tri(K.soup(`${x.look}!`), [px - 0.4, x.y, z0], [px - 0.4, x.y, z1], [px - 0.4, x.y + x.rise, m], [-1, 0, 0]);
    for (const z of [z0 - 1, z1 + 1]) bar(S, [o + 0.6, x.y + 0.1, z], [o + 0.6, x.y + x.rise + 0.55, m], 2.4, 0.6);
    K.pin(x.look, o + 0.7, x.y + x.rise + 0.6, m, 0.8, 1.6);
  },
  // flights of steps up to the east: [[west, east, y0, y1], ...] between `south` and `north`, each tread a box down to the ground
  steps: (K, x, L) => { for (const [w, e, ya, yz] of x.flights) {
    const [x0, z0] = L([w, x.north]), [x1, z1] = L([e, x.south]), n = Math.max(1, Math.round((yz - ya) / 0.16));
    for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, y = ya + (yz - ya) * (i + 1) / n, b = i === n - 1 ? x1 + 0.0 : x0 + (x1 - x0) * (i + 1) / n + 0.06;
      K.box(x.look, [(a + b) / 2, y / 2 - 0.2 + i * 0.0, (z0 + z1) / 2], b - a, y + 0.4, z1 - z0 - i * 0.02, 0); }
  } },
  // a stepped pyramid with corner blocks and a round lantern
  ziggurat: (K, x, L) => {
    const [w, n] = L([x.rect[0], x.rect[3]]), [e, s] = L([x.rect[2], x.rect[1]]), cx = (w + e) / 2, cz = (n + s) / 2, hx = (e - w) / 2, hz = (s - n) / 2;
    for (let i = 0; i < x.n; i++) { const f = 1 - (1 - x.min) * i / (x.n - 1), y = x.y0 + (x.y1 - x.y0) * i / x.n, h = (x.y1 - x.y0) / x.n;
      K.box(i % 2 ? `${x.look}!` : x.look, [cx, y + h / 2 - 0.15, cz], hx * 2 * f, h + 0.3, hz * 2 * f, 0); }
    for (const a of [-1, 1]) for (const b of [-1, 1]) { K.box(x.look, [cx + a * (hx - 1.7), x.y0 + 1.6, cz + b * (hz - 1.7)], 2.8, 4.0, 2.8, 0); K.pin(x.look, cx + a * (hx - 1.7), x.y0 + 3.5, cz + b * (hz - 1.7), 1.5, 2.6); }
    let y = x.y1 - 0.2; for (const [r, h, c] of x.lantern) { K.col(c || "lantern", cx, y, cz, r, h + 0.1); y += h; }
  },
  // a plain box on a roof or wall (attics, lift houses, blank sign frames)
  block: (K, x, L) => { const [w, n] = L([x.rect[0], x.rect[3]]), [e, s] = L([x.rect[2], x.rect[1]]); K.box(x.look, [(w + e) / 2, (x.y0 + x.y1) / 2, (n + s) / 2], e - w, x.y1 - x.y0, s - n, 0); },
  folds: (K, x, L) => folds(K, x, L),
};
/*
 * Spertus's folded glass front: a net of [across 0-1, y, out] points over the wall line from -> to, in triangles, with the frame lines
 * drawn on each triangle (level every x.dy, upright every x.dx) and the folds as bars; its open edges are closed back to the wall
 */
function folds(K, x, L) {
  const a = L(x.from), b = L(x.to), len = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], nn = d[1] > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
  const at = ([s, y, o]) => [a[0] + d[0] * s * len + nn[0] * o, y, a[1] + d[1] * s * len + nn[1] * o], out = [nn[0], 0, nn[1]], F = K.soup("fold");
  const shift = (p, v, k) => p.map((c, i) => c + v[i] * k), seen = new Set();
  for (const t of x.tris) {
    const n2 = t.map((i) => x.pts[i]), p = n2.map(at); let nr = cross(sub(p[1], p[0]), sub(p[2], p[0])); if (nr[0] * out[0] + nr[2] * out[2] < 0) nr = nr.map((v) => -v);
    const l = Math.hypot(...nr); nr = nr.map((v) => v / l); tri(K.soup((t[0] + t[1] + t[2]) % 2 ? "paleGlass" : "paleGlassB"), ...p, nr);
    // level (axis 1) and upright (axis 0) lines cut by the triangle
    for (const [ax, step, w] of [[1, x.dy, 0.07], [0, x.dx / len, 0.045]]) {
      const v = n2.map((q) => q[ax]); for (let c = Math.ceil(Math.min(...v) / step) * step; c < Math.max(...v); c += step) {
        const hit = []; for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; if ((v[i] - c) * (v[j] - c) < 0) { const f = (c - v[i]) / (v[j] - v[i]); hit.push(p[i].map((q, k) => q + (p[j][k] - q) * f)); } }
        if (hit.length < 2) continue;
        const [q, r] = hit.map((h) => shift(h, nr, 0.05)), e = sub(r, q), m = cross(nr, e), ml = Math.hypot(...m) || 1; if (ml < 0.05) continue;
        const g = m.map((u) => u / ml); quad(F, shift(q, g, w), shift(r, g, w), shift(r, g, -w), shift(q, g, -w), nr);
      }
    }
    for (let i = 0; i < 3; i++) { const k = [t[i], t[(i + 1) % 3]].sort((q, r) => q - r).join("-"); if (seen.has(k)) seen.delete(k); else seen.add(k);
      if (!x.plain?.includes(k)) bar(F, shift(p[i], nr, 0.02), shift(p[(i + 1) % 3], nr, 0.02), 0.16, 0.16); }
  }
  for (const k of seen) { const [i, j] = k.split("-").map(Number), p = x.pts[i], q = x.pts[j], S = K.soup("paleGlassB"), P0 = at(p), P1 = at(q), Q0 = at([p[0], p[1], -0.6]), Q1 = at([q[0], q[1], -0.6]);
    const m = [(p[0] + q[0]) / 2 - 0.5, (p[1] + q[1]) / 2 - 25], o = Math.abs(p[0] - q[0]) < 0.01 ? [d[0] * m[0], 0, d[1] * m[0]] : [0, m[1], 0]; quad(S, P0, P1, Q1, Q0, o);
    if (p[1] > 40 && q[1] > 40) quad(S, Q0, Q1, [Q1[0], 48, Q1[2]], [Q0[0], 48, Q0[2]], [-nn[0], 0, -nn[1]]); }
}

// a gable or hip over an oriented rectangle, eaves at y, ridge `rise` higher; gable ends in `endLook`
function pitched(K, type, R, y, rise, along, look, endLook) {
  const long = R.u1 - R.u0 >= R.w1 - R.w0;
  const alongU = (along === "short") ? !long : long;
  // work in (a, b): a along the ridge
  const [a0, a1, b0, b1] = alongU ? [R.u0, R.u1, R.w0, R.w1] : [R.w0, R.w1, R.u0, R.u1];
  const P = (a, b, yy) => { const [x, z] = alongU ? R.at(a, b) : R.at(b, a); return [x, yy, z]; };
  const bm = (b0 + b1) / 2, half = (b1 - b0) / 2;
  const inset = type === "hip" ? Math.min(half, (a1 - a0) / 2) : 0;
  const r0 = P(a0 + inset, bm, y + rise), r1 = P(a1 - inset, bm, y + rise);
  const S = K.soup(look), up = (n) => [n[0], 1, n[2]];
  const wdir = alongU ? [R.w[0], 0, R.w[1]] : [R.u[0], 0, R.u[1]], udir = alongU ? [R.u[0], 0, R.u[1]] : [R.w[0], 0, R.w[1]];
  quad(S, P(a0, b0, y), P(a1, b0, y), r1, r0, up(wdir.map((v) => -v)));
  quad(S, P(a0, b1, y), P(a1, b1, y), r1, r0, up(wdir));
  const E = type === "hip" ? S : K.soup(endLook);
  tri(E, P(a0, b0, y), P(a0, b1, y), r0, type === "hip" ? up(udir.map((v) => -v)) : udir.map((v) => -v));
  tri(E, P(a1, b0, y), P(a1, b1, y), r1, type === "hip" ? up(udir) : udir);
  if (type === "gable" && K.crownPeaks) { K.pin(endLook, r0[0], r0[1] - 1.2, r0[2], 0.9, 4.5); K.pin(endLook, r1[0], r1[1] - 1.2, r1[2], 0.9, 4.5); }
}

// a "flying carpet" canopy (the Modern Wing's): a thin slab from y0 to y1 over rect r ([x, z] corners NW, NE, SE, SW),
// blades running north-south every x.blade metres sunk 0.1 m into its top, and posts on a x.posts.step grid inside
// x.posts.rect from x.posts.y0 up into the slab's underside
function carpet(K, x, r, L) {
  const [w, n] = r[0], [e, s] = r[2], ys = (x.y0 + x.y1) / 2;
  K.box(x.look, [(w + e) / 2, ys, (n + s) / 2], e - w, x.y1 - x.y0, s - n, 0);
  const nb = Math.floor((e - w) / x.blade);
  for (let i = 1; i < nb; i++) K.box(x.look, [w + i * (e - w) / nb, x.y1 + 0.25, (n + s) / 2], s - n - 0.3, 0.7, 0.08, -Math.PI / 2);
  const P = x.posts, [pw, pn] = L([P.rect[0], P.rect[3]]), [pe, ps] = L([P.rect[2], P.rect[1]]);
  const nx = Math.max(1, Math.round((pe - pw) / P.step)), nz = Math.max(1, Math.round((ps - pn) / P.step));
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
    K.col(x.look, pw + i * (pe - pw) / nx, P.y0, pn + j * (ps - pn) / nz, 0.18, x.y0 + 0.1 - P.y0);
  }
}

function toGeometry(THREE, s) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
  return g;
}

export function buildMichiganAvenue({ THREE, origin = MICHIGAN_AVENUE_CENTRE, segments = Object.keys(MICHIGAN_AVENUE_SEGMENTS),
  parking = false } = {}) {
  const L = local(origin);
  const blds = BUILDINGS.filter((b) => segments.includes(b.seg));
  const all = blds.flatMap((b) => partsOf(b, L));
  const K = makeKit();
  K.tri = (ring) => THREE.ShapeUtils.triangulateShape(ring.map(([x, z]) => new THREE.Vector2(x, z)), []);
  for (const P of all) { K.tint = P.bi % 3; K.crownPeaks = !!P.crown; buildPart(K, P, all); }
  for (const b of blds) for (const x of b.extras || []) {
    K.crownPeaks = false; K.tint = BUILDINGS.indexOf(b) % 3;
    if (EXTRAS[x.type]) { EXTRAS[x.type](K, x, L); continue; }
    if (x.type === "pin") { const [px, pz] = L(x.at); K.pin(x.look, px, x.y0, pz, x.w, x.h); continue; }
    const r = [[x.rect[0], x.rect[3]], [x.rect[2], x.rect[3]], [x.rect[2], x.rect[1]], [x.rect[0], x.rect[1]]].map(L);
    if (x.type === "carpet") { carpet(K, x, r, L); continue; }
    pitched(K, x.type, orect(r), x.y0, x.y1 - x.y0, "long", x.look, x.look);
  }
  void parking;   // no surface parking in the built segments

  const mats = {};
  const mat = (look) => (mats[look] ||= (() => {
    const [, base, tint, soot] = look.match(/^(\w+?)(?:~(\d))?(!)?$/), [hex, roughness, metalness = 0] = LOOKS[base];
    const m = (base === "glass" ? GLASS_TINTS : TINTS)[+(tint || 0)], k = soot ? SOOT : 1, color = new THREE.Color(hex);
    if (!CLEAN.has(base)) color.setRGB(Math.min(1, color.r * m[0] * k), Math.min(1, color.g * m[1] * k), Math.min(1, color.b * m[2] * k));
    return new THREE.MeshStandardMaterial({ name: `michigan-avenue-${look}`, color, roughness, metalness,
      side: look === "skylight" ? THREE.DoubleSide : THREE.FrontSide });
  })());
  const group = new THREE.Group();
  group.name = "michigan-avenue";
  const counts = { triangles: 0, materials: 0, instances: 0, buildings: blds.length };
  for (const [look, s] of Object.entries(K.soups)) {
    if (!s.p.length) continue;
    const m = new THREE.Mesh(toGeometry(THREE, s), mat(look));
    m.name = `michigan-avenue-${look}`; group.add(m);
    counts.triangles += s.p.length / 9;
  }
  const G = unitGeometries(THREE), o = new THREE.Object3D();
  for (const [kind, byLook] of Object.entries(K.inst)) for (const [look, list] of Object.entries(byLook)) {
    const im = new THREE.InstancedMesh(G[kind], mat(look), list.length);
    list.forEach(([x, y, z, sx, sy, sz, ry], i) => {
      o.position.set(x, y, z); o.rotation.set(0, ry, 0); o.scale.set(sx, sy, sz); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    });
    im.name = `michigan-avenue-${kind}-${look}`; group.add(im);
    const g = G[kind], t = (g.index ? g.index.count : g.attributes.position.count) / 3;
    counts.triangles += t * list.length; counts.instances += list.length;
  }
  counts.triangles = Math.round(counts.triangles);
  counts.materials = Object.keys(mats).length;
  group.userData.counts = counts;
  return group;
}

// The built segments' strip, from the alleys (and Wabash at the Auditorium) to the Michigan Ave facades plus 0.5 m; with
// the Art Institute, the ring steps across Michigan between its north and south ends (as federalPlazaSite takes in
// Dearborn St) to take in the museum's block to its east wall plus 0.5 m. South of Congress (run 3) the facades stand
// about 8 m further east, so the strip's east edge steps out there to them plus 0.5 m. One ring of [x, z] local metres
// round origin: clears the city layer's buildings and trees there
export function michiganAvenueSite(origin = MICHIGAN_AVENUE_CENTRE, { segments = Object.keys(MICHIGAN_AVENUE_SEGMENTS) } = {}) {
  const L = local(origin), sel = BUILDINGS.filter((b) => segments.includes(b.seg));
  const box = (bs) => { const p = bs.flatMap((b) => b.ring), xs = p.map((q) => q[0]), ys = p.map((q) => q[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; };
  const eastB = sel.filter((b) => b.ring.every((p) => p[0] > -87624300)), westB = sel.filter((b) => !eastB.includes(b));
  if (!westB.length) { const [w, s, e, n] = box(eastB); return [[w - 6, n], [e + 6, n], [e + 6, s], [w - 6, s]].map(L); }
  const southB = westB.filter((b) => b.seg === "congress-roosevelt"), northB = westB.filter((b) => !southB.includes(b));
  const south = southB.length ? box(southB) : null;
  if (!northB.length) { const [w, s, e, n] = south; return [[w, n], [e + 6, n], [e + 6, s], [w, s]].map(L); }
  const [w0, s0, e0, n] = box(northB), e = e0 + 6;
  const w = south ? Math.min(w0, south[0]) : w0;
  const tail = south ? [[e, s0], [south[2] + 6, s0], [south[2] + 6, south[1]], [w, south[1]]] : [[e, s0], [w, s0]];
  if (!eastB.length) return [[w, n], [e, n], ...tail].map(L);
  const [, es, ee, en] = box(eastB);
  return [[w, n], [e, n], [e, en], [ee + 6, en], [ee + 6, es], [e, es], ...tail].map(L);
}

// Every building the model draws (its OSM outer ring), for the Development Map's `replaces`: flat closed rings
// [x, z, x, z, ...] of local metres round origin, the same form as lakeShore400BuildingFootprints(). x east, z south.
export function michiganAvenueBuildingFootprints(origin = MICHIGAN_AVENUE_CENTRE, { segments = Object.keys(MICHIGAN_AVENUE_SEGMENTS) } = {}) {
  const L = local(origin);
  return BUILDINGS.filter((b) => segments.includes(b.seg)).map((b) => [...b.ring, b.ring[0]].map(L).flatMap(([x, z]) => [x, z]));
}
