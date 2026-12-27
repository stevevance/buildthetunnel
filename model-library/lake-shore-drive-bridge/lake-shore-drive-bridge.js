/*
 * The Lake Shore Drive bridge over the Chicago River at its mouth: the Outer Drive Bridge (1937), officially the Link
 * Bridge and, since 1982, the Franklin Delano Roosevelt Memorial Bridge. A double-deck, double-leaf bascule (Chicago
 * type): two leaves of steel through-trusses with the upper deck (Lake Shore Drive, four lanes each way) on top and the
 * lower deck (Lower Lake Shore Drive) inside, two stone piers and four Art Deco bridge houses. Drawn as it stands in
 * 2026, leaves closed, with the Navy Pier Flyover's lower-level trail cantilevered off its east side. Made for Chicago
 * Cityscape's Real-Time Development Map; standalone, not in the film.
 *
 * Coordinates: local metres, x east, y up, z south, about LAKE_SHORE_DRIVE_BRIDGE_CENTRE (the middle of the span, where
 * the leaves meet), correct for any origin. Inside, everything is laid out in the bridge's own frame, a across (+ =
 * east) and s along (+ = south), turned 1.2 degrees from true north-south (OSM's bascule ways), then rotated into place.
 * y = 0 = 179.4 m NAVD88, the street grade at the north abutment (2022 LiDAR bare earth beside it, 179.6 m; the same
 * datum as 400 Lake Shore and DuSable Park).
 *
 * THE WATER: the river is really 3.53 m below y = 0 (175.87 m NAVD88, LiDAR). The map has no terrain and draws the river
 * flat at y = 0, so by default (waterY: 0) the piers and fenders start at y = 0 and nothing goes below it; the decks
 * and towers keep their true heights above grade, so the bridge looks 3.5 m shallower over the water than it is.
 * waterY: -3.53 (LAKE_SHORE_DRIVE_BRIDGE_RIVER_Y) draws the true river level (for a GLB or a scene with real water).
 * previewWater: true (v3, 2026-12-04) adds the water round the river mouth as OpenStreetMap draws it, at waterY, for
 * stills and the GLB, never the map: the Chicago River (relation 13730103, with the inlet round DuSable Park and the
 * channel under the drive to Ogden Slip), DuSable Harbor, Ogden Slip and Lake Michigan, clipped to WATER_BOX (940 x
 * 780 m round the bridge); the land between them at grade (y -0.05, just under the neighbouring models' own ground);
 * concrete bank walls from the water up to the land; and a skirt round the box's edge, so it reads as a cut-out block.
 * The rings are made by model-library/lake-shore-drive-bridge/refs/water-ref.py. A still made with it needs model-views.mjs's plain
 * ground lowered under the skirt (--ground -8), or the ground hides the water.
 *
 * MEASURED
 *   - Plan: OSM. The bascule ways (upper deck 377866951/377866952, lower deck 377866949/377866950) run between the
 *     trunnion lines 105 m apart and set the 1.2-degree skew; the bridge outline man_made=bridge 546969237 and the
 *     north pier 751520467; the four bridge houses, buildings 1554602673 (NW), 1554602674 (NE), 542088682 (SW) and
 *     751520451 (SE), each about 7.0 m across by 8.4 m along, centred 20.0-20.6 m either side of the axis and 43.6 m
 *     either side of mid-span.
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM and DTM, a 2 m grid over the whole bridge): upper deck +12.0 m on the
 *     span (+11.8 on the north approach, +11.3 on the south); the east lower-level trail +5.8 (taken as the lower deck
 *     level); all four bridge-house roofs +25.8 (+-0.1); the river -3.53; the river between the pier faces (bare
 *     earth falls to the water) from s = -33.5 to +33.5, a 67 m channel; upper deck edges a = +-15.6 (31.2 m).
 * FROM PHOTOS (HAER IL-54 photos 1 and 4, 1980s; Commons 2009-2022; see model-library/lake-shore-drive-bridge/lake-shore-drive-bridge.md)
 *   - Warren trusses with verticals, the upper deck on their top chord and the lower deck on their bottom chord, painted
 *     a dark red-brown; a curved plate-girder soffit under the lower deck, deepest at the piers; buff stone piers that
 *     rise from the water to the upper deck, each with a bridge house at its two outer corners; square towers with
 *     tall recessed window bays between stone fins, a stepped crown with small windows; yellow fender blocks at the
 *     pier corners; lamp posts along the upper deck.
 * ASSUMED
 *   - Truss: 8 panels of 4.19 m per leaf, top chord 10.6-11.3 m, bottom chord 5.2-5.8 m; trusses on the deck edges
 *     (a = +-15.3); soffit 1.6 m above the map's water at the piers, 4.2 m at mid-span.
 *   - Piers: stone flanks 8 m wide beside the decks, from the water to +11.2, 22.5 m deep (to s = +-56), the pier base
 *     below the lower deck to s = +-56, then a plain abutment to s = +-70 where the decks end. The east flanks have a
 *     portal for the lower-level trail (3 m wide, 3.2 m high). The south pier mirrors the north one.
 *   - Bridge houses: shaft from the deck (+11.2) to +23.4, crown band to +24.6, two setbacks to +25.8 (the measured
 *     roof); 3 window bays a side. The pier fronts below them are plain stone with a string course and coping.
 *   - Upper deck: 4 lanes each way of 3.55 m, a 0.7 m median barrier, a steel railing on a concrete curb, lamp posts
 *     every 24 m. The north approach is drawn flat at +12.0 (LiDAR 11.8); the south approach falls to +11.4.
 *
 * V2 (2026-12-03): THE APPROACHES AND THE NAVY PIER FLYOVER, laid out in REF metres along OSM's ways (see the run
 * tables below the OUTLINE), in their own child group.
 *   - North approach: the two upper carriageways (OSM 59583591 NB, 59583611 SB; layer 2, bridge=yes to Grand Ave) on
 *     girders and three-column bents, from the bridge's north end 244 m north to z = -305 REF (about 41.89125 N, just
 *     north of Illinois St), where LiDAR bare earth rises under the deck (+1 to +4 to +6 m): the drive continues on
 *     walled fill to Grand Ave, so it stops there on a square fill block. Deck tops, LiDAR DSM along each centreline:
 *     11.8 at the bridge, 11.3 at z -180, 10.2-10.4 at -240, 8.5 at -290, 7.9 at -305. Lanes 4 x 3.5 m; half width 8.4 m
 *     (LiDAR edges 8-9 m), the SB west edge kept 0.5 m off 400 Lake Shore's site.
 *   - The northbound exit to Illinois St (OSM 24800188): leaves the deck at z -100 (the deck widens over its gore),
 *     passes over the flyover at +10.0 and falls to +5.7 at its east end (x 97.5), where it stops on a fill block (it
 *     continues at grade as OSM 24800186). LiDAR along it.
 *   - South approach (OSM 377866954 + 59583596 NB, 995427059 + 377866953 SB): from the bridge's south end 152 m south to
 *     z = 230 REF, where the Upper Randolph / Wacker ramps split off (OSM 24952484, 24952506): the structure widens into
 *     that interchange there, so it is cut square on a bent. LiDAR 11.5 at the bridge to 9.8-10.1 at the cut; bare
 *     earth -1 to 0 under it all (open structure).
 *   - Lower Lake Shore Drive north of the bridge (OSM 133743736, 827643224, 1021843336): ASSUMED falling evenly from the
 *     bridge's lower deck (+5.8) to grade at z -243 (where OSM's lower-level bridge ways end, at Illinois St); slab on
 *     columns, then solid ramp fill below +2.4. LiDAR can't see it.
 *   - The Navy Pier Flyover (OSM 756335277; CDOT, finished 2021) from the east trail's portal (s = -56) north along the
 *     drive and over DuSable Park's west strip and entry plaza to z -265 (cut square on a bent; it goes on to Ohio St),
 *     and its branch east toward Navy Pier (OSM 267163766) to x 101, where OSM's at-grade connector takes over. Deck
 *     tops (LiDAR): 5.4 at the bridge, 5.0 at z -110, 4.5 at -200, rising to 7.2 at -265; branch 4.5 falling to 3.0 at
 *     its east end. 4.9 m wide (OSM outline 927021733); concrete deck on two steel girders; single columns with caps
 *     every 26 m (ASSUMED); light steel railings with mesh panels and a yellow centre line (Commons photos 7-8).
 *   - DuSable Park's pedestrian bridge: at its assumed north end (dusable-park.js BRIDGE_N, REF 99.9, -211.3) LiDAR
 *     shows open water (-3.6, the Ogden Slip's mouth), no deck. The nearest flyover deck is the branch's south edge
 *     at REF (100, -253.8) = DuSable-local (17.0, -120.5), deck top +3.0 m (LiDAR 2.9-3.2): 42.5 m further north
 *     and 3.5 m lower than assumed there.
 *   - ASSUMED: girder depth 1.1 m under a 0.9 m slab and fascia, bent spacing 25 m (flyover 26 m), column sizes,
 *     parapets 1.05 m, lamps every 36 m; no OSM building ways on these structures (only man_made=bridge outlines),
 *     so lakeShoreDriveBridgeBuildingFootprints is unchanged.
 *
 * Sources: model-library/lake-shore-drive-bridge/lake-shore-drive-bridge.md. Counts (waterY 0, no preview water): 21,740 triangles (1,430
 * instanced boxes among them), 14 materials, 27 meshes (v1: 7,676 / 12 / 17); group.userData.counts gives them for any
 * build, group.userData.plan the deck plans the site ring (SITE_REF) was made from. The v3 preview water (previewWater:
 * true) adds 538 triangles and 2 materials (water, land): 22,278 / 16 / 29 with waterY -3.53.
 */

export const LAKE_SHORE_DRIVE_BRIDGE_CENTRE = [-87.614086, 41.888424];
export const LAKE_SHORE_DRIVE_BRIDGE_RIVER_Y = -3.53;   // the river below y = 0 (175.87 m NAVD88, 2022 LiDAR)

const REF = [-87.6141, 41.8885];          // the OSM rings below are in metres about this point
const C = [1.2, 8.5];                     // the centre, in REF metres
const THETA = Math.atan2(2.2, 105.2);     // the axis' skew: south end 2.2 m east of the north end over 105.2 m (OSM)
const kOf = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);
const shift = (origin) => [(REF[0] - origin[0]) * kOf(origin[1]), (origin[1] - REF[1]) * 111070];
const toLL = (x, z) => [REF[0] + x / kOf(REF[1]), REF[1] - z / 111070];
// bridge frame (a, s) -> REF metres
const fromBridge = (a, s) => [C[0] + a * Math.cos(THETA) + s * Math.sin(THETA), C[1] - a * Math.sin(THETA) + s * Math.cos(THETA)];

// OSM bridge houses as lon/lat rings (closed); the map hides its own copies with these
const HOUSES_LL = [
  [[-87.614316, 41.888774], [-87.6143749, 41.8887728], [-87.6143877, 41.8887809], [-87.6143901, 41.8888388], [-87.6143771, 41.8888482], [-87.6143482, 41.8888492], [-87.6143198, 41.8888491], [-87.6143054, 41.8888427], [-87.6143032, 41.8887829], [-87.614316, 41.888774]],
  [[-87.6138228, 41.8887844], [-87.6138711, 41.8887836], [-87.6138835, 41.8887833], [-87.6138973, 41.8887916], [-87.6138995, 41.8888493], [-87.6138862, 41.8888587], [-87.6138739, 41.8888586], [-87.6138581, 41.8888591], [-87.6138289, 41.8888596], [-87.6138145, 41.8888531], [-87.6138123, 41.8887934], [-87.6138228, 41.8887844]],
  [[-87.6143566, 41.8880653], [-87.6142954, 41.8880664], [-87.6142826, 41.8880583], [-87.6142802, 41.8880004], [-87.6142932, 41.8879911], [-87.6143221, 41.8879901], [-87.6143505, 41.8879901], [-87.6143649, 41.8879966], [-87.6143672, 41.8880563], [-87.6143566, 41.8880653]],
  [[-87.6137878, 41.8880052], [-87.6138012, 41.8879972], [-87.6138279, 41.8879966], [-87.6138399, 41.887997], [-87.6138573, 41.8879965], [-87.6138713, 41.8880061], [-87.6138738, 41.888064], [-87.6138595, 41.8880729], [-87.6138414, 41.8880732], [-87.6138261, 41.8880736], [-87.6137986, 41.8880741], [-87.6137896, 41.8880684], [-87.6137878, 41.8880052]],
];

// v3 preview water and land (REF metres, made by model-library/lake-shore-drive-bridge/refs/water-ref.py from OSM; see the header).
// Each ring has its water (or land) on the left of every edge; together they tile WATER_BOX [x0, z0, x1, z1].
// water: 4 parts, 133 points; land: 2 parts, 135 points; box (-420, -380, 520, 400)
const WATER_BOX = [-420, -380, 520, 400];
const WATER_REF = [{"outer":[[-275.4,-208.8],[-276.5,-212.0],[-269.3,-214.4],[-269.5,-223.6],[-26.4,-228.8],[-26.0,-212.1],[43.9,-213.9],[43.7,-230.9],[216.6,-237.3],[221.4,-150.8],[233.9,-97.5],[232.5,-97.5],[232.7,-86.6],[284.6,-86.9],[515.4,-84.0],[518.7,-81.5],[520.0,-20.8],[520.0,22.0],[339.6,47.0],[337.3,48.1],[336.2,49.7],[335.6,52.0],[335.1,61.1],[308.7,60.4],[242.2,60.7],[242.4,70.0],[310.0,69.6],[310.0,122.6],[324.5,122.8],[324.4,125.2],[328.7,125.2],[328.8,122.9],[335.5,122.9],[335.4,137.6],[151.6,137.3],[151.6,132.1],[148.9,132.1],[148.9,130.7],[147.4,130.7],[147.4,132.0],[144.3,132.0],[144.3,130.7],[142.8,130.7],[142.8,132.0],[139.8,132.0],[139.8,130.6],[138.1,130.6],[138.1,132.0],[135.2,132.0],[135.2,130.6],[133.5,130.6],[133.5,131.9],[130.8,131.9],[130.8,130.5],[129.0,130.5],[129.0,131.9],[126.3,131.9],[126.3,130.4],[124.2,130.4],[124.2,131.8],[122.0,131.8],[122.0,127.5],[111.4,127.6],[111.7,61.9],[44.9,62.3],[27.3,45.8],[24.0,45.8],[23.9,41.3],[-17.3,42.1],[-21.3,46.5],[-24.2,46.7],[-52.3,64.0],[-88.9,64.8],[-111.5,64.1],[-138.0,62.4],[-260.0,54.3],[-317.7,51.0],[-338.5,49.3],[-420.0,35.9],[-420.0,-30.5],[-295.4,-18.1],[-258.0,-26.0],[-249.3,-26.8],[-212.5,-35.5],[-194.4,-40.2],[-145.8,-50.8],[-137.2,-52.3],[-127.8,-53.2],[-100.7,-54.1],[-89.8,-53.8],[-68.4,-51.7],[-68.3,-53.4],[-54.9,-50.7],[-19.5,-24.3],[22.2,-25.1],[22.1,-30.4],[25.0,-30.3],[40.1,-45.7],[129.4,-65.6],[124.6,-186.3],[117.4,-192.3],[114.8,-193.3],[-106.4,-189.5],[-179.0,-189.4],[-244.2,-187.9],[-268.6,-186.6],[-269.1,-196.5],[-276.1,-198.7],[-275.3,-202.1]],"holes":[]},{"outer":[[435.7,-281.4],[520.0,-283.1],[520.0,-104.9],[379.9,-106.7],[375.8,-280.1]],"holes":[]},{"outer":[[347.2,146.7],[368.0,146.6],[380.3,53.6],[520.0,34.2],[520.0,400.0],[340.4,400.0],[341.3,387.9],[341.8,367.6],[343.9,162.3],[344.1,155.1],[347.1,152.0]],"holes":[]},{"outer":[[326.3,332.9],[325.7,400.0],[110.9,400.0],[111.4,149.0],[121.7,149.0],[121.8,146.0],[329.4,146.4],[327.3,227.4]],"holes":[]}];
const LAND_REF = [{"outer":[[520.0,-380.0],[520.0,-283.1],[435.7,-281.4],[375.8,-280.1],[379.9,-106.7],[520.0,-104.9],[520.0,-20.8],[518.7,-81.5],[515.4,-84.0],[284.6,-86.9],[232.7,-86.6],[232.5,-97.5],[233.9,-97.5],[221.4,-150.8],[216.6,-237.3],[43.7,-230.9],[43.9,-213.9],[-26.0,-212.1],[-26.4,-228.8],[-269.5,-223.6],[-269.3,-214.4],[-276.5,-212.0],[-275.4,-208.8],[-275.3,-202.1],[-276.1,-198.7],[-269.1,-196.5],[-268.6,-186.6],[-244.2,-187.9],[-179.0,-189.4],[-106.4,-189.5],[114.8,-193.3],[117.4,-192.3],[124.6,-186.3],[129.4,-65.6],[40.1,-45.7],[25.0,-30.3],[22.1,-30.4],[22.2,-25.1],[-19.5,-24.3],[-54.9,-50.7],[-68.3,-53.4],[-68.4,-51.7],[-89.8,-53.8],[-100.7,-54.1],[-127.8,-53.2],[-137.2,-52.3],[-145.8,-50.8],[-194.4,-40.2],[-212.5,-35.5],[-249.3,-26.8],[-258.0,-26.0],[-295.4,-18.1],[-420.0,-30.5],[-420.0,-380.0]],"holes":[]},{"outer":[[520.0,22.0],[520.0,34.2],[380.3,53.6],[368.0,146.6],[347.2,146.7],[347.1,152.0],[344.1,155.1],[343.9,162.3],[341.8,367.6],[341.3,387.9],[340.4,400.0],[325.7,400.0],[326.3,332.9],[327.3,227.4],[329.4,146.4],[121.8,146.0],[121.7,149.0],[111.4,149.0],[110.9,400.0],[-420.0,400.0],[-420.0,35.9],[-338.5,49.3],[-317.7,51.0],[-260.0,54.3],[-138.0,62.4],[-111.5,64.1],[-88.9,64.8],[-52.3,64.0],[-24.2,46.7],[-21.3,46.5],[-17.3,42.1],[23.9,41.3],[24.0,45.8],[27.3,45.8],[44.9,62.3],[111.7,61.9],[111.4,127.6],[122.0,127.5],[122.0,131.8],[124.2,131.8],[124.2,130.4],[126.3,130.4],[126.3,131.9],[129.0,131.9],[129.0,130.5],[130.8,130.5],[130.8,131.9],[133.5,131.9],[133.5,130.6],[135.2,130.6],[135.2,132.0],[138.1,132.0],[138.1,130.6],[139.8,130.6],[139.8,132.0],[142.8,132.0],[142.8,130.7],[144.3,130.7],[144.3,132.0],[147.4,132.0],[147.4,130.7],[148.9,130.7],[148.9,132.1],[151.6,132.1],[151.6,137.3],[335.4,137.6],[335.5,122.9],[328.8,122.9],[328.7,125.2],[324.4,125.2],[324.5,122.8],[310.0,122.6],[310.0,69.6],[242.4,70.0],[242.2,60.7],[308.7,60.4],[335.1,61.1],[335.6,52.0],[336.2,49.7],[337.3,48.1],[339.6,47.0]],"holes":[]}];

// ---- dimensions (bridge frame; see the header for measured vs assumed) ----
const UP = 12.0, UP_S = 11.4;             // upper deck top: span and north approach; south end
const LOW = 5.8;                          // lower deck / trail top
const FACE = 33.5, BACK = 56, END = 70;   // pier river face, back of the stone flanks, end of the decks
const DECK = 15.6, TRUSS = 15.3;          // half width of the decks; truss centre lines
const PANELS = 8, PANEL = FACE / PANELS;  // per leaf
const TOP_CH = [10.6, 11.3], BOT_CH = [5.2, 5.8];
const FLANK_TOP = 11.2, BASE_TOP = 4.6;
const W_OUT = -24.1, E_OUT = 23.5;        // outer faces of the west and east flanks (the bridge houses' outer walls)
const TOWERS = [[-20.6, -43.6], [20.0, -43.7], [-20.6, 43.6], [20.1, 43.5]];   // centres (a, s), from OSM
const T_HA = 3.5, T_HS = 4.2;             // half sizes across and along
const T_SHAFT = 23.4, T_BAND = 24.6, T_ROOF = 25.8;
const TRAIL = [16.2, 19.0, 9.0];          // the east trail portal: a from, a to, its head
const soffit = (s) => 4.2 - 2.6 * Math.pow(Math.min(1, Math.abs(s) / FACE), 2);

// one material per look (all matte: roughness >= 0.5, metalness <= 0.2)
const LOOKS = {
  stone: [0xc9bda2, 0.9], window: [0x454c53, 0.6], steel: [0x5c3029, 0.7], underside: [0x4a3530, 0.8],
  asphalt: [0x4b4c4e, 0.95], concrete: [0xaaa69d, 0.9], marking: [0xe6e4dc, 0.8], rail: [0x3d4044, 0.6],
  timber: [0x5b4a3b, 0.95], fender: [0xd9b22c, 0.7], pole: [0x8b8f93, 0.6], lamp: [0xf1eee2, 0.5], water: [0x55788c, 0.6],
  girder: [0x5a5e62, 0.7], flyrail: [0xc3c7ca, 0.5], land: [0x9a9c98, 1.0],
};

// the outline of the bridge itself (bridge frame)
const OUTLINE = [[W_OUT - 0.6, -END], [E_OUT + 0.6, -END], [E_OUT + 0.6, END], [W_OUT - 0.6, END]];

// ---- v2: the elevated approaches, the Illinois St exit ramp and the Navy Pier Flyover ----
/*
 * These follow OSM's curving ways, so they are laid out in REF metres (x east, z south about REF), not the bridge frame.
 * Each run is a list of stations [x, z, deck top y]: the centreline from OSM, the height from the 2022 LiDAR DSM along
 * it (model-library/lake-shore-drive-bridge/refs/lidar-grid-approaches.py, 3 m grid). The first two (or last two) stations of a run
 * that meets the bridge sit on the bridge's deck end and 2 m along its axis, so the joint is square to the bridge.
 */
const HW = 8.4;                                   // half width of a 4-lane carriageway (assumed; LiDAR edges 8-9 m)
const RAMP_HW = 4.3, FLY_HW = 2.45;               // the exit ramp (LiDAR ~9 m); the flyover (OSM outline 927021733, ~4.9 m)
const bEnd = (a, s, y) => [...fromBridge(a, s), y];
// north approach (OSM 59583591 NB, 59583611 SB), listed north from the bridge
const NB_N = [bEnd(7.8, -END, UP), bEnd(7.8, -END - 2, UP), [7.7, -80, 11.75], [7.4, -99.99, 11.7], [7.4, -100, 11.7], [7.2, -120, 11.65],
  [8.3, -140, 11.6], [10.3, -160, 11.45], [12, -182, 11.3], [13, -198, 11.15], [14.5, -215, 10.8], [15.3, -232, 10.45],
  [15.8, -245, 10.2], [15.5, -260, 9.9], [15.3, -275, 9.4], [15, -290, 8.5], [15, -305, 7.9]];
const SB_N = [bEnd(-7.8, -END, UP), bEnd(-7.8, -END - 2, UP), [-8.6, -80, 11.8], [-9.3, -100, 11.7], [-10, -120, 11.65],
  [-10.4, -140, 11.5], [-11, -160, 11.4], [-11, -181, 11.3], [-12, -200, 11.1], [-12, -220, 10.9], [-12, -233, 10.4],
  [-12, -248, 10.0], [-12, -268, 9.4], [-12, -288, 8.6], [-11.6, -305, 7.9]];
// south approach (OSM 377866954 + 59583596 NB, 995427059 + 377866953 SB), listed north toward the bridge
const NB_S = [[26.5, 230, 9.85], [24.6, 210, 10.05], [22.3, 190, 10.2], [19.9, 170, 10.4], [17.5, 150, 10.6], [15.1, 130, 10.9],
  [13.2, 110, 11.1], [12.1, 95, 11.2], bEnd(7.8, END + 2, UP_S), bEnd(7.8, END, UP_S)];
const SB_S = [[-1, 230, 10.1], [-1.5, 210, 10.1], [-2.2, 190, 10.25], [-2.7, 170, 10.45], [-3.2, 150, 10.65], [-3.7, 130, 10.85],
  [-4.2, 110, 11.05], [-4.8, 95, 11.2], bEnd(-7.8, END + 2, UP_S), bEnd(-7.8, END, UP_S)];
// the northbound exit to Illinois St (OSM 24800188), from where it leaves the deck to retained fill at its east end
const RAMP = [[17.4, -100, 11.7], [19, -109, 11.5], [21, -126, 11.15], [24, -146, 11.15], [26, -166, 11.1], [28, -182, 11.0],
  [30, -194, 10.9], [34, -211, 10.0], [41, -229, 9.2], [47, -237, 8.7], [54, -245, 8.2], [60, -251, 7.7], [69, -257, 7.2],
  [79, -261, 6.7], [86, -264, 6.2], [92, -266, 5.9], [97.5, -266.3, 5.7]];
// the Navy Pier Flyover (OSM 756335277) from the bridge's east trail, and its branch east toward Navy Pier (267163766)
const FLY = [bEnd(18.1, -BACK, LOW), bEnd(18.1, -BACK - 2, LOW - 0.05), [21.2, -61, 5.45], [23, -66, 5.35], [26.4, -76, 5.3],
  [30, -86, 5.2], [34, -97, 5.1], [35, -104, 5.05], [37, -110, 5.0], [37, -130, 4.8], [37, -150, 4.7], [37, -170, 4.6],
  [37, -190, 4.5], [37, -205, 4.5], [33, -223, 4.9], [31, -235, 5.6], [30, -245, 6.2], [29.6, -255, 6.7], [29.3, -265, 7.2]];
// The branch's first four stations are drawn, not OSM's: it starts on the flyover's own centreline and curves away, so the
// two decks merge into a fork (cut square at the flyover's edge, its corner stuck out and left a notch; 2026-12-26)
const BRANCH = [[37, -194, 4.5], [37, -200, 4.5], [37.9, -206, 4.52], [39.9, -212, 4.62], [42, -216, 4.6], [46, -225, 4.6], [53, -232, 4.5], [62, -241, 4.25], [69, -246, 4.0],
  [75, -249, 3.8], [83, -252, 3.5], [93, -255, 3.2], [101, -256.2, 3.0]];
const EDGE_400 = [[-17.2, -74.2], [-19.0, -90.9], [-20.0, -189.7], [-20.4, -201]];   // 400 Lake Shore's site, east edge (REF m;
// the last point carries the clearance past its NE corner)

// x (and y) of a run at z, for runs monotonic in z; null outside it
function lerpAt(run, z) {
  for (let i = 0; i < run.length - 1; i++) {
    const [x0, z0, y0 = 0] = run[i], [x1, z1, y1 = 0] = run[i + 1];
    if (z0 !== z1 && (z - z0) * (z - z1) <= 0) { const t = (z - z0) / (z1 - z0); return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]; }
  }
  return null;
}
// a carriageway's stations with half widths: l (west, negative) and r (east); med = it abuts its partner at the midline
function carriageway(run, partner, side, ends) {
  return run.map(([x, z, y], i) => {
    if (ends.includes(i)) return { x, z, y, l: -7.8, r: 7.8, med: true };
    const p = lerpAt(partner, z), gap = p ? Math.abs(p[0] - x) : 99, med = gap < 2 * HW + 4, inner = med ? gap / 2 : HW;
    let outer = HW;
    if (side < 0) { const e = lerpAt(EDGE_400, z); if (e) outer = Math.min(outer, x - e[0] - 0.5); }
    return side < 0 ? { x, z, y, l: -outer, r: inner, med } : { x, z, y, l: -inner, r: outer, med };
  });
}
const NBN = carriageway(NB_N, SB_N, 1, [0, 1]), SBN = carriageway(SB_N, NB_N, -1, [0, 1]);
const NBS = carriageway(NB_S, SB_S, 1, [8, 9]), SBS = carriageway(SB_S, NB_S, -1, [8, 9]);
// the northbound deck widens east over the exit's gore, then abuts the ramp until the two part
for (const st of NBN.slice(2)) {
  if (st.z > -99.995) st.r = 7.8 + 6.5 * (NBN[0].z - st.z) / (NBN[0].z + 99.99);
  else { const rx = lerpAt(RAMP, st.z); if (rx && rx[0] - RAMP_HW - st.x < 11) { st.r = rx[0] - RAMP_HW - st.x; st.ramp = true; } }
}
const simple = (run, hw) => run.map(([x, z, y]) => ({ x, z, y, l: -hw, r: hw }));
// Lower Lake Shore Drive north of the bridge, under the upper decks: from the bridge's lower deck (+5.8) down to grade
// where OSM's lower-level bridge ways end (z -243, at Illinois St). Its line and fall are assumed; LiDAR can't see it.
const LOWER = [[0, -END, 15.6, 15.6], [0, -END - 2, 15.6, 15.6], [-0.55, -80, 15.55, 15.55], [-1.2, -100, 15.7, 15.7],
  [-1.8, -120, 15.8, 15.8], [-3.65, -150, 14.65, 14.65], [-5.3, -182, 13.3, 13.3], [-5.8, -215, 13.8, 13.8], [-5.8, -243, 13.8, 13.8]]
  .map(([x, z, l, r], i) => {
    const [bx, bz] = i < 2 ? fromBridge(x, z) : [x, z], zz = i < 2 ? bz : z, y = 5.8 - 5.55 * (NBN[0].z - zz) / (NBN[0].z + 243);
    return { x: bx, z: zz, y: Math.min(LOW, y), l: -l, r };
  });

/*
 * The plan outline of the whole model (REF metres), from the union of the bridge outline and every deck's plan
 * (group.userData.plan), buffered 0.25 m and simplified 0.3 m in shapely, holes joined to the outside by a zero-width
 * slit (so the hole between the ramp, the flyover and the drive over DuSable Park's west strip stays open).
 */
const SITE_REF = [[48.2, -223.5], [63.8, -239.0], [70.4, -243.7], [76.1, -246.5], [83.9, -249.4], [93.6, -252.4],
  [101.6, -253.6], [100.8, -258.9], [92.4, -257.6], [82.1, -254.6], [73.9, -251.5], [67.6, -248.3], [60.2, -243.0],
  [48.0, -230.8], [57.3, -241.9], [62.8, -247.4], [71.1, -253.0], [92.9, -261.5], [98.0, -261.8], [97.5, -270.9],
  [91.1, -270.5], [84.4, -268.2], [66.9, -261.0], [57.2, -254.6], [50.7, -248.1], [43.5, -239.9], [36.9, -231.0],
  [35.2, -226.5], [33.7, -235.4], [32.7, -245.2], [32.0, -265.3], [26.6, -265.2], [27.3, -244.8], [28.3, -234.6],
  [31.5, -217.2], [29.7, -212.4], [25.5, -194.9], [23.5, -182.6], [21.2, -163.5], [20.6, -181.4], [23.1, -214.4],
  [24.4, -244.9], [23.7, -305.2], [6.3, -305.2], [7.2, -245.1], [6.7, -232.4], [5.9, -215.6], [1.7, -160.8],
  [-1.0, -142.6], [-2.4, -160.1], [-2.4, -181.2], [-3.4, -200.2], [-3.4, -287.9], [-2.9, -305.0], [-20.2, -305.5],
  [-20.6, -288.1], [-20.6, -220.0], [-18.6, -119.8], [-17.2, -79.7], [-16.1, -61.4], [-25.2, -61.2], [-22.3, 79.3],
  [-13.2, 79.1], [-13.4, 95.3], [-9.6, 230.5], [7.7, 230.0], [5.9, 169.8], [7.2, 152.3], [11.3, 171.0],
  [17.9, 231.1], [35.1, 229.4], [33.2, 209.1], [23.7, 129.1], [20.7, 94.2], [18.5, 78.4], [27.0, 78.2],
  [24.1, -61.1], [36.6, -96.3], [37.6, -103.4], [32.4, -104.6], [31.4, -97.7], [18.7, -62.1], [15.6, -62.1],
  [15.5, -63.6], [18.9, -80.0], [23.5, -108.4], [28.5, -145.4], [32.5, -181.4], [34.3, -192.2], [34.3, -110.2],
  [32.4, -104.6], [37.6, -103.4], [39.7, -109.8], [39.7, -199.5], [40.5, -205.4], [42.4, -211.0], [44.5, -215.0]];

const r6 = (v) => Math.round(v * 1e6) / 1e6;
const SITE_LL = () => (SITE_REF ? SITE_REF.map(([x, z]) => toLL(x, z)) : OUTLINE.map(([a, s]) => toLL(...fromBridge(a, s))));
export const LAKE_SHORE_DRIVE_BRIDGE_BBOX = (() => {
  const ll = SITE_LL();
  return [r6(Math.min(...ll.map((p) => p[0]))), r6(Math.min(...ll.map((p) => p[1]))), r6(Math.max(...ll.map((p) => p[0]))), r6(Math.max(...ll.map((p) => p[1])))];
})();

// local metres round origin of a lon/lat point
const local = (origin, lon, lat) => [(lon - origin[0]) * kOf(origin[1]), (origin[1] - lat) * 111070];

// The four bridge houses (OSM) as flat closed rings [x, z, x, z, ...] of local metres round origin, so the map can hide
// the basemap's own boxes for them
// Two small OSM outlines against the NE bridge house's south side, also extruded by the basemap: way 1554602675 (a
// stair room) and way 1554602683 (building=yes)
const ANNEX_LL = [
  [[-87.6138517, 41.8889099], [-87.6138429, 41.8889035], [-87.6138243, 41.8888898], [-87.6138132, 41.8888816], [-87.6137518, 41.8889279],
    [-87.6137903, 41.8889562], [-87.6138517, 41.8889099]],
  [[-87.6138517, 41.8889099], [-87.6139015, 41.888909], [-87.6138995, 41.8888493], [-87.6138289, 41.8888596], [-87.6138132, 41.8888816],
    [-87.6138517, 41.8889099]],
];
export function lakeShoreDriveBridgeBuildingFootprints(origin = LAKE_SHORE_DRIVE_BRIDGE_CENTRE) {
  return HOUSES_LL.concat(ANNEX_LL).map((ring) => ring.flatMap(([lon, lat]) => local(origin, lon, lat).map((v) => +v.toFixed(2))));
}

// The model's whole outline as one flat closed ring [x, z, ...] round origin (clears the city layer under it)
export function lakeShoreDriveBridgeSite(origin = LAKE_SHORE_DRIVE_BRIDGE_CENTRE) {
  const [ox, oz] = shift(origin), out = [];
  const ring = SITE_REF || OUTLINE.map(([a, s]) => fromBridge(a, s));
  for (const [x, z] of ring.concat([ring[0]])) out.push(+(x + ox).toFixed(2), +(z + oz).toFixed(2));
  return out;
}

export function buildLakeShoreDriveBridge({ THREE, origin = LAKE_SHORE_DRIVE_BRIDGE_CENTRE, waterY = 0, previewWater = false } = {}) {
  const M = {};
  for (const [name, [color, rough]] of Object.entries(LOOKS)) {
    M[name] = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: ["steel", "rail", "girder", "flyrail"].includes(name) ? 0.15 : 0 });
    M[name].name = `lsd-bridge-${name}`;
  }
  const parts = {};          // material -> [BufferGeometry] (merged at the end)
  const inst = {};           // material -> [Matrix4] (unit boxes, instanced)
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();

  // an axis-aligned box from (a0, y0, s0) to (a1, y1, s1), merged into material m
  function box(m, a0, a1, y0, y1, s0, s1) {
    if (a1 - a0 < 1e-3 || y1 - y0 < 1e-3 || s1 - s0 < 1e-3) return;
    const g = unit.clone(); g.scale(a1 - a0, y1 - y0, s1 - s0); g.translate((a0 + a1) / 2, (y0 + y1) / 2, (s0 + s1) / 2);
    (parts[m] ||= []).push(g);
  }
  // a box mirrored to the south (s -> -s)
  function box2(m, a0, a1, y0, y1, s0, s1) { box(m, a0, a1, y0, y1, s0, s1); box(m, a0, a1, y0, y1, -s1, -s0); }
  // an instanced unit box: centre, size, rotation about the a axis (radians)
  function ibox(m, a, y, s, sa, sy, ss, rx = 0) {
    e.set(rx, 0, 0); q.setFromEuler(e); m4.compose(v.set(a, y, s), q, sc.set(sa, sy, ss)); (inst[m] ||= []).push(m4.clone());
  }
  // a member from (s0, y0) to (s1, y1) at across a, thickness ta (across) by tt (in its plane)
  function member(m, a, s0, y0, s1, y1, ta, tt) {
    const L = Math.hypot(s1 - s0, y1 - y0);
    ibox(m, a, (y0 + y1) / 2, (s0 + s1) / 2, ta, tt, L, -Math.atan2(y1 - y0, s1 - s0));
  }

  // ---------- piers (north side built, south mirrored) ----------
  const W0 = waterY;
  // pier base below the lower deck: river face to the back of the flanks, then a plain abutment to the deck ends
  box2("stone", W_OUT, E_OUT, W0, BASE_TOP, -47.8, -FACE);
  box2("stone", -19.6, 19.4, W0, BASE_TOP, -BACK, -47.8);
  box2("concrete", -DECK, DECK, 0, BASE_TOP, -END, -BACK);
  // stone flanks beside the decks, up to just under the upper deck
  box2("stone", W_OUT, -DECK, BASE_TOP, FLANK_TOP, -47.8, -FACE);
  box2("stone", -19.6, -DECK, BASE_TOP, FLANK_TOP, -BACK, -47.8);
  // east flanks, with the lower-level trail's portal through them
  const [p0, p1, ph] = TRAIL;
  for (const [s0, s1, aOut] of [[-47.8, -FACE, E_OUT], [-BACK, -47.8, 19.4]]) {
    box2("stone", DECK, aOut, BASE_TOP, LOW - 0.5, s0, s1);
    box2("stone", DECK, p0, LOW - 0.5, ph, s0, s1);
    box2("stone", p1, aOut, LOW - 0.5, ph, s0, s1);
    box2("stone", DECK, aOut, ph, FLANK_TOP, s0, s1);
  }
  // string course at the lower deck, coping at the top, on the river faces and outer sides
  for (const y of [BASE_TOP - 0.3, FLANK_TOP - 0.45]) {
    box2("stone", W_OUT - 0.15, -DECK, y, y + 0.35, -FACE - 0.0, -FACE + 0.15);
    box2("stone", DECK, E_OUT + 0.15, y, y + 0.35, -FACE - 0.0, -FACE + 0.15);
    box2("stone", W_OUT - 0.15, W_OUT, y, y + 0.35, -47.8, -FACE);
    box2("stone", E_OUT, E_OUT + 0.15, y, y + 0.35, -47.8, -FACE);
  }
  // plain walls closing the space between the decks over the abutments
  box2("stone", -DECK, -DECK + 0.4, BASE_TOP, UP - 0.7, -END, -BACK);
  box2("stone", DECK - 0.4, DECK, BASE_TOP, UP - 0.7, -END, -BACK);
  // fenders: a timber wale along each river face, yellow blocks at the corners
  box2("timber", W_OUT, E_OUT, W0, W0 + 2.0, -FACE, -FACE + 0.5);
  for (const a of [W_OUT + 0.7, E_OUT - 0.7]) box2("fender", a - 0.75, a + 0.75, W0, W0 + 1.7, -FACE + 0.5, -FACE + 2.0);

  // ---------- bridge houses ----------
  for (const [ac, scn] of TOWERS) {
    const a0 = ac - T_HA, a1 = ac + T_HA, s0 = scn - T_HS, s1 = scn + T_HS, R = 0.25, P = 1.1;
    box("stone", a0 + R, a1 - R, FLANK_TOP, T_SHAFT, s0 + R, s1 - R);                     // the core, recessed
    for (const [ca, cs] of [[a0, s0], [a1 - P, s0], [a0, s1 - P], [a1 - P, s1 - P]]) box("stone", ca, ca + P, FLANK_TOP, T_SHAFT, cs, cs + P);   // corner piers
    box("stone", a0 - 0.35, a1 + 0.35, FLANK_TOP, FLANK_TOP + 1.6, s0 - 0.35, s1 + 0.35);   // pedestal
    box("stone", a0 - 0.15, a1 + 0.15, FLANK_TOP + 1.6, FLANK_TOP + 1.9, s0 - 0.15, s1 + 0.15);   // base course
    box("stone", a0, a1, T_SHAFT, T_BAND, s0, s1);                                        // crown band
    box("stone", a0 + 0.4, a1 - 0.4, T_BAND, T_BAND + 0.7, s0 + 0.4, s1 - 0.4);           // setbacks
    box("stone", a0 + 0.9, a1 - 0.9, T_BAND + 0.7, T_ROOF, s0 + 0.9, s1 - 0.9);
    // each face: 3 window bays between 2 fins; small crown windows above
    const faces = [[a0, a1, s0, -1], [a0, a1, s1, 1]];          // faces across (normal along s)
    for (const [f0, f1, sf, n] of faces) {
      const inner = f0 + P, outer = f1 - P, bw = (outer - inner) / 3;
      for (let i = 0; i < 3; i++) {
        const b0 = inner + i * bw + (i ? 0.22 : 0.12), b1 = inner + (i + 1) * bw - (i < 2 ? 0.22 : 0.12);
        const sIn = sf - n * R + n * 0.02;
        box("window", (b0 + b1) / 2 - (b1 - b0) * 0.24, (b0 + b1) / 2 + (b1 - b0) * 0.24, 13.6, 22.2, Math.min(sIn, sIn + n * 0.05), Math.max(sIn, sIn + n * 0.05));
        const cw = Math.min(0.8, (b1 - b0) * 0.6), cm = (b0 + b1) / 2;
        box("window", cm - cw / 2, cm + cw / 2, 23.7, 24.3, Math.min(sf, sf + n * 0.05), Math.max(sf, sf + n * 0.05));
        if (i) box("stone", inner + i * bw - 0.22, inner + i * bw + 0.22, FLANK_TOP + 0.5, T_SHAFT, Math.min(sf - n * R, sf), Math.max(sf - n * R, sf));
      }
    }
    const sides = [[s0, s1, a0, -1], [s0, s1, a1, 1]];          // faces along (normal across)
    for (const [f0, f1, af, n] of sides) {
      const inner = f0 + P, outer = f1 - P, bw = (outer - inner) / 3;
      for (let i = 0; i < 3; i++) {
        const b0 = inner + i * bw + (i ? 0.22 : 0.12), b1 = inner + (i + 1) * bw - (i < 2 ? 0.22 : 0.12);
        const aIn = af - n * R + n * 0.02;
        box("window", Math.min(aIn, aIn + n * 0.05), Math.max(aIn, aIn + n * 0.05), 13.6, 22.2, (b0 + b1) / 2 - (b1 - b0) * 0.24, (b0 + b1) / 2 + (b1 - b0) * 0.24);
        const cw = Math.min(0.8, (b1 - b0) * 0.6), cm = (b0 + b1) / 2;
        box("window", Math.min(af, af + n * 0.05), Math.max(af, af + n * 0.05), 23.7, 24.3, cm - cw / 2, cm + cw / 2);
        if (i) box("stone", Math.min(af - n * R, af), Math.max(af - n * R, af), FLANK_TOP + 0.5, T_SHAFT, inner + i * bw - 0.22, inner + i * bw + 0.22);
      }
    }
  }

  // ---------- upper deck ----------
  // span and north approach flat at UP; the south approach falls to UP_S at the end (a tilted run)
  const slabs = [[-END, FACE, UP, UP], [FACE, END, UP, UP_S]];
  for (const [s0, s1, y0, y1] of slabs) {
    const L = s1 - s0, tilt = Math.atan2(y0 - y1, L), mid = (s0 + s1) / 2, ym = (y0 + y1) / 2;
    const run = (m, a0, a1, top, bot) => ibox(m, (a0 + a1) / 2, ym - (top + bot) / 2, mid, a1 - a0, bot - top, L, tilt);
    run("concrete", -DECK, DECK, 0.05, 0.75);               // slab (below the wearing course)
    run("asphalt", -DECK + 0.6, DECK - 0.6, -0.0, 0.05);    // driving surface
    run("concrete", -DECK, -DECK + 0.6, -0.35, 0.05);       // curbs
    run("concrete", DECK - 0.6, DECK, -0.35, 0.05);
    run("concrete", -0.35, 0.35, -0.8, 0.0);                // median barrier
    run("rail", -DECK + 0.2, -DECK + 0.3, -1.45, -1.3);      // top rails
    run("rail", DECK - 0.3, DECK - 0.2, -1.45, -1.3);
    run("rail", -DECK + 0.2, -DECK + 0.3, -0.85, -0.75);     // mid rails
    run("rail", DECK - 0.3, DECK - 0.2, -0.85, -0.75);
  }
  const deckY = (s) => (s <= FACE ? UP : UP + (UP_S - UP) * (s - FACE) / (END - FACE));
  // railing posts every 2.4 m on both curbs
  for (let s = -END + 0.6; s < END; s += 2.4) for (const a of [-DECK + 0.25, DECK - 0.25]) ibox("rail", a, deckY(s) + 0.35 + 0.55, s, 0.12, 1.1, 0.12);
  // lane dashes, 3 a side, 3 m every 12 m
  for (let s = -END + 4; s < END - 2; s += 12) for (let k = 1; k <= 3; k++) for (const sg of [-1, 1]) ibox("marking", sg * (0.65 + 3.55 * k), deckY(s) + 0.06, s, 0.15, 0.02, 3.0);
  // lamp posts, both sides every 24 m, an arm out over the road
  for (const s of [-60, -36, -12, 12, 36, 60]) for (const sg of [-1, 1]) {
    const a = sg * (DECK - 0.3), y = deckY(s) + 0.35;
    ibox("pole", a, y + 4.75, s, 0.24, 9.5, 0.24);
    ibox("pole", a - sg * 1.0, y + 9.4, s, 2.0, 0.14, 0.14);
    ibox("lamp", a - sg * 1.9, y + 9.25, s, 0.7, 0.18, 0.35);
  }

  // ---------- lower deck and the east trail ----------
  box("concrete", -DECK, DECK, BOT_CH[0] - 0.6, LOW - 0.05, -END, END);
  box("asphalt", -DECK + 0.6, DECK - 0.6, LOW - 0.05, LOW, -END, END);
  box("concrete", DECK, p1 + 0.6, LOW - 0.5, LOW, -BACK, BACK);          // the trail, on the span and through the portals
  for (let s = -FACE; s <= FACE; s += 2.4) ibox("rail", p1 + 0.45, LOW + 0.55, s, 0.1, 1.1, 0.1);
  box("rail", p1 + 0.4, p1 + 0.5, LOW + 1.05, LOW + 1.18, -FACE, FACE);
  // trail brackets under the cantilever, one per truss panel point
  for (let k = -PANELS; k <= PANELS; k++) member("steel", (DECK + p1 + 0.6) / 2, k * PANEL, LOW - 0.5, k * PANEL, LOW - 1.3, p1 + 0.6 - DECK, 0.3);

  // ---------- the leaves: trusses, chords, soffit girders ----------
  for (const a of [-TRUSS, TRUSS]) {
    for (const sg of [-1, 1]) {
      const s0 = sg < 0 ? -FACE : 0.05, s1 = sg < 0 ? -0.05 : FACE;
      box("steel", a - 0.35, a + 0.35, TOP_CH[0], TOP_CH[1], s0, s1);
      box("steel", a - 0.35, a + 0.35, BOT_CH[0], BOT_CH[1], s0, s1);
    }
    for (let k = -PANELS; k <= PANELS; k++) {
      const s = k * PANEL;
      if (k !== 0) member("steel", a, s, BOT_CH[1], s, TOP_CH[0], 0.45, 0.5);                         // verticals
      if (k < PANELS) {                                                                                // diagonals, Warren, mirrored at mid-span
        const sA = s, sB = s + PANEL, up = (k + PANELS) % 2 === 0;
        member("steel", a, sA, up ? BOT_CH[1] : TOP_CH[0], sB, up ? TOP_CH[0] : BOT_CH[1], 0.4, 0.45);
      }
    }
    member("steel", a, -0.05, BOT_CH[1], -0.05, TOP_CH[0], 0.45, 0.25);                                // the two leaves' end posts at the joint
    member("steel", a, 0.05, BOT_CH[1], 0.05, TOP_CH[0], 0.45, 0.25);
  }
  // curved plate girders under the lower deck (outer pair and two inner), deepest at the piers
  const girder = (a, t) => {
    const shp = new THREE.Shape(), N = 24;
    shp.moveTo(-FACE, BOT_CH[0]);
    for (let i = 0; i <= N; i++) { const s = -FACE + (2 * FACE * i) / N; shp.lineTo(s, soffit(s)); }
    shp.lineTo(FACE, BOT_CH[0]); shp.closePath();
    const g = new THREE.ExtrudeGeometry(shp, { depth: t, bevelEnabled: false, curveSegments: 1 });
    g.rotateY(Math.PI / 2); g.translate(a - t / 2, 0, 0);   // shape x -> z = -s, which is the same girder: it is symmetric
    return g;
  };
  for (const a of [-TRUSS, -5.2, 5.2, TRUSS]) (parts.underside ||= []).push(girder(a, 0.45));
  // the leaves' floor between the girders, and floor beams at the panel points
  box("underside", -TRUSS, TRUSS, BOT_CH[0] - 0.6, BOT_CH[0] - 0.0, -FACE, FACE);
  for (let k = -PANELS + 1; k < PANELS; k++) {
    const s = k * PANEL, d = Math.min(1.2, BOT_CH[0] - 0.6 - soffit(s));
    if (d > 0.1) ibox("underside", 0, BOT_CH[0] - 0.6 - d / 2, s, 2 * TRUSS, d, 0.35);
  }

  // ---------- v2: approaches, exit ramp, lower drive and the Navy Pier Flyover (REF metres) ----------
  const parts2 = {}, inst2 = {}, plan = [];
  const e2 = new THREE.Euler(0, 0, 0, "YXZ");
  // a beam whose centreline runs from (x0, y0, z0) to (x1, y1, z1), w across, h tall (instanced)
  function obox(m, x0, y0, z0, x1, y1, z1, w, h) {
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, L = Math.hypot(dx, dy, dz);
    if (L < 1e-3) return;
    e2.set(-Math.asin(dy / L), Math.atan2(dx, dz), 0); q.setFromEuler(e2);
    m4.compose(v.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), q, sc.set(w, h, L)); (inst2[m] ||= []).push(m4.clone());
  }
  // an upright box from y0 to y1, turned to yaw (radians about y)
  function vbox(m, x, z, y0, y1, sx, sz, yaw) {
    if (y1 - y0 < 0.05) return;
    e2.set(0, yaw, 0); q.setFromEuler(e2); m4.compose(v.set(x, (y0 + y1) / 2, z), q, sc.set(sx, y1 - y0, sz)); (inst2[m] ||= []).push(m4.clone());
  }
  // unit direction d and its normal n = (-dz, dx) at station i (n points east on a northward run)
  const dirAt = (S, i) => {
    const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)], L = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    const dx = (b.x - a.x) / L, dz = (b.z - a.z) / L; return [dx, dz, -dz, dx];
  };
  // a solid band along stations S between offsets l..r (per station) and heights yb..yt: top, bottom, both sides, end caps,
  // merged into topM (top face) and sideM (the rest). lo/hi pick the stations used.
  function band(topM, sideM, S, f, lo = 0, hi = S.length - 1, rec = false) {
    const P = [];
    for (let i = lo; i <= hi; i++) {
      const st = S[i], [, , nx, nz] = dirAt(S, i), [l, r, yb, yt] = f(st, i);
      P.push({ L: [st.x + l * nx, st.z + l * nz], R: [st.x + r * nx, st.z + r * nz], yb, yt });
    }
    const top = [], side = [];
    const tri = (arr, a, b, c) => arr.push(...a, ...b, ...c);
    const quad = (arr, a, b, c, d) => { tri(arr, a, b, c); tri(arr, a, c, d); };
    const V = (p, y) => [p[0], y, p[1]];
    for (let i = 0; i < P.length - 1; i++) {
      const A = P[i], B = P[i + 1];
      quad(top, V(A.L, A.yt), V(A.R, A.yt), V(B.R, B.yt), V(B.L, B.yt));
      quad(side, V(A.L, A.yb), V(B.L, B.yb), V(B.R, B.yb), V(A.R, A.yb));
      quad(side, V(A.R, A.yb), V(B.R, B.yb), V(B.R, B.yt), V(A.R, A.yt));
      quad(side, V(A.L, A.yb), V(A.L, A.yt), V(B.L, B.yt), V(B.L, B.yb));
    }
    const F = P[0], E = P[P.length - 1];
    quad(side, V(F.L, F.yb), V(F.R, F.yb), V(F.R, F.yt), V(F.L, F.yt));
    quad(side, V(E.L, E.yb), V(E.L, E.yt), V(E.R, E.yt), V(E.R, E.yb));
    for (const [m, arr] of [[topM, top], [sideM, side]]) {
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3)); (parts2[m] ||= []).push(g);
    }
    if (rec) plan.push(P.map((p) => p.L).concat(P.map((p) => p.R).reverse()));
  }
  // walk a run every `step` metres from `start`, calling fn(x, z, y, dx, dz, segment index)
  function along(S, step, start, fn) {
    let next = start, acc = 0;
    for (let i = 0; i < S.length - 1; i++) {
      const a = S[i], b = S[i + 1], L = Math.hypot(b.x - a.x, b.z - a.z);
      while (L > 1e-6 && next <= acc + L) {
        const t = (next - acc) / L;
        fn(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t, a.y + (b.y - a.y) * t, (b.x - a.x) / L, (b.z - a.z) / L, i, t);
        next += step;
      }
      acc += L;
    }
  }
  const at = (S, i, t, k) => S[i][k] + (S[i + 1][k] - S[i][k]) * t;   // a station field interpolated within segment i
  // a beam along segment i of S at offset key (or function) k, from y+y0 to y+y1
  function edgeBeam(m, S, i, off, y0, y1, w) {
    const a = S[i], b = S[i + 1], [, , ax, az] = dirAt(S, i), [, , bx, bz] = dirAt(S, i + 1), oa = off(a), ob = off(b);
    if (Math.hypot(b.x - a.x, b.z - a.z) < 0.1) return;   // the zero-length step where the exit ramp takes over
    obox(m, a.x + oa * ax, a.y + (y0 + y1) / 2, a.z + oa * az, b.x + ob * bx, b.y + (y0 + y1) / 2, b.z + ob * bz, w, y1 - y0);
  }
  function lampAt(x, z, y, ix, iz) {   // a lamp post at (x, z) on a deck at y, its arm reaching (ix, iz) inward
    vbox("pole", x, z, y, y + 9.5, 0.24, 0.24, 0);
    obox("pole", x, y + 9.4, z, x + ix * 2.0, y + 9.4, z + iz * 2.0, 0.14, 0.14);
    vbox("lamp", x + ix * 1.9, z + iz * 1.9, y + 9.16, y + 9.34, 0.7, 0.35, Math.atan2(ix, iz));
  }
  const DECK_T = 0.9, GIRD = 1.1;      // deck slab and fascia depth; girder depth below it (assumed, from photo 7)
  // one upper-deck carriageway: slab, girders, fill at a square end, parapets, median, lane dashes, lamps, pier bents
  function carriage(S, { fillEnd = null, outer, innerSide, rampEdge = () => false }) {
    const nSeg = S.length - 1, isFill = (i) => fillEnd === "end" ? i === nSeg - 1 : fillEnd === "start" ? i === 0 : false;
    band("asphalt", "concrete", S, (s) => [s.l, s.r, s.y - DECK_T, s.y], 0, nSeg, true);
    // girders, except under a fill segment
    const gLo = fillEnd === "start" ? 1 : 0, gHi = fillEnd === "end" ? nSeg - 1 : nSeg;
    band("girder", "girder", S, (s) => [s.l + 0.7, s.r - 0.7, s.y - DECK_T - GIRD, s.y - DECK_T], gLo, gHi);
    if (fillEnd === "end") band("concrete", "concrete", S, (s) => [s.l, s.r, 0, s.y - DECK_T], nSeg - 1, nSeg);
    if (fillEnd === "start") band("concrete", "concrete", S, (s) => [s.l, s.r, 0, s.y - DECK_T], 0, 1);
    for (let i = 0; i < nSeg; i++) {
      const a = S[i], b = S[i + 1];
      // outer parapet (concrete, 1.05 m) unless the edge abuts the exit ramp
      if (!(rampEdge(a) && rampEdge(b))) edgeBeam("concrete", S, i, (s) => (outer < 0 ? s.l + 0.25 : s.r - 0.25), 0, 1.05, 0.5);
      // inner edge: a median barrier where the two carriageways abut, otherwise a parapet
      if (a.med && b.med) { if (innerSide > 0) edgeBeam("concrete", S, i, (s) => s.r, 0, 0.85, 0.6); }
      else edgeBeam("concrete", S, i, (s) => (innerSide < 0 ? s.l + 0.25 : s.r - 0.25), 0, 1.05, 0.5);
    }
    // lane lines: 4 lanes of 3.5 m about the centreline, 3 m dashes every 12 m
    along(S, 12, 4, (x, z, y, dx, dz) => {
      for (const o of [-3.5, 0, 3.5]) obox("marking", x - dz * o, y + 0.03, z + dx * o, x - dz * o + dx * 3, y + 0.03, z + dx * o + dz * 3, 0.15, 0.02);
    });
    // lamps on the outer edge every 36 m
    along(S, 36, 14, (x, z, y, dx, dz, i, t) => {
      const off = outer < 0 ? at(S, i, t, "l") + 0.4 : at(S, i, t, "r") - 0.4, nx = -dz, nz = dx;
      lampAt(x + nx * off, z + nz * off, y + 0.4, -Math.sign(outer) * nx, -Math.sign(outer) * nz);
    });
    // pier bents every 25 m: a cap across under the girders on three square columns (assumed spacing)
    along(S, 25, 12, (x, z, y, dx, dz, i, t) => {
      if (isFill(i)) return;
      const l = at(S, i, t, "l"), r = at(S, i, t, "r"), nx = -dz, nz = dx, yc = y - DECK_T - GIRD - 0.65;
      obox("concrete", x + nx * (l + 0.8), yc, z + nz * (l + 0.8), x + nx * (r - 0.8), yc, z + nz * (r - 0.8), 1.4, 1.3);
      for (const o of [l + 2.2, (l + r) / 2, r - 2.2]) vbox("concrete", x + nx * o, z + nz * o, 0, yc - 0.65, 1.1, 1.1, Math.atan2(dx, dz));
    });
  }
  carriage(SBN, { fillEnd: "end", outer: -1, innerSide: 1 });
  carriage(NBN, { fillEnd: "end", outer: 1, innerSide: -1, rampEdge: (s) => !!s.ramp });
  carriage(SBS, { outer: -1, innerSide: 1 });
  carriage(NBS, { outer: 1, innerSide: -1 });
  // a bent under each square cut end of the south approach (it continues on structure into the Randolph interchange)
  for (const S of [SBS, NBS]) {
    const s = S[0], [dx, dz, nx, nz] = dirAt(S, 0), x = s.x + dx * 0.9, z = s.z + dz * 0.9, yc = s.y - DECK_T - GIRD - 0.65;
    obox("concrete", x + nx * (s.l + 0.8), yc, z + nz * (s.l + 0.8), x + nx * (s.r - 0.8), yc, z + nz * (s.r - 0.8), 1.4, 1.3);
    for (const o of [s.l + 2.2, (s.l + s.r) / 2, s.r - 2.2]) vbox("concrete", x + nx * o, z + nz * o, 0, yc - 0.65, 1.1, 1.1, Math.atan2(dx, dz));
  }

  // the Illinois St exit ramp: deck, girders, fill at its east end, parapets, single-column bents (none on the flyover)
  const RS = simple(RAMP, RAMP_HW), FS = simple(FLY, FLY_HW), BS = simple(BRANCH, FLY_HW);
  const distTo = (S, x, z) => {
    let d = 1e9;
    for (let i = 0; i < S.length - 1; i++) {
      const a = S[i], b = S[i + 1], vx = b.x - a.x, vz = b.z - a.z, t = Math.max(0, Math.min(1, ((x - a.x) * vx + (z - a.z) * vz) / (vx * vx + vz * vz)));
      d = Math.min(d, Math.hypot(a.x + vx * t - x, a.z + vz * t - z));
    }
    return d;
  };
  {
    const n = RS.length - 1;
    band("asphalt", "concrete", RS, (s) => [s.l, s.r, s.y - DECK_T, s.y], 0, n, true);
    band("girder", "girder", RS, (s) => [s.l + 0.6, s.r - 0.6, s.y - DECK_T - GIRD, s.y - DECK_T], 0, n - 1);
    band("concrete", "concrete", RS, (s) => [s.l, s.r, 0, s.y - DECK_T], n - 1, n);
    for (let i = 0; i < n; i++) {
      edgeBeam("concrete", RS, i, (s) => s.r - 0.25, 0, 1.05, 0.5);
      if (RS[i].z < -170) edgeBeam("concrete", RS, i, (s) => s.l + 0.25, 0, 1.05, 0.5);
    }
    along(RS, 24, 14, (x, z, y, dx, dz, i) => {
      if (i >= n - 1 || distTo(FS, x, z) < 5 || distTo(BS, x, z) < 5) return;
      const nx = -dz, nz = dx, yc = y - DECK_T - GIRD - 0.6;
      obox("concrete", x - nx * 3.4, yc, z - nz * 3.4, x + nx * 3.4, yc, z + nz * 3.4, 1.3, 1.2);
      vbox("concrete", x, z, 0, yc - 0.6, 1.3, 1.3, Math.atan2(dx, dz));
    });
  }

  // Lower Lake Shore Drive north of the bridge: a slab on columns, then solid ramp fill where it nears grade
  {
    const LS = LOWER, n = LS.length - 1;
    band("asphalt", "concrete", LS, (s) => [s.l, s.r, s.y > 2.4 ? s.y - 0.8 : 0, s.y], 0, n);
    for (let i = 0; i < n; i++) for (const side of [-1, 1]) edgeBeam("concrete", LS, i, (s) => (side < 0 ? s.l + 0.2 : s.r - 0.2), 0, 0.85, 0.4);
    along(LS, 20, 18, (x, z, y, dx, dz, i, t) => {
      if (y < 2.6) return;
      const l = at(LS, i, t, "l"), r = at(LS, i, t, "r"), nx = -dz, nz = dx;
      for (const o of [l + 2.5, (l + r) / 2 - 3, (l + r) / 2 + 3, r - 2.5]) vbox("concrete", x + nx * o, z + nz * o, 0, y - 0.8, 0.8, 0.8, Math.atan2(dx, dz));
    });
  }

  // the Navy Pier Flyover and its branch: concrete deck on two steel girders, single columns with caps, light steel
  // railings (posts every 2 m, a top rail and a mesh panel), a yellow centre line
  // whether (x, z) is within r metres of a run's centreline
  const near = (run, x, z, r) => run.some((a, i) => {
    const b = run[i + 1];
    if (!b) return false;
    const dx = b.x - a.x, dz = b.z - a.z, t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz)));
    return Math.hypot(a.x + dx * t - x, a.z + dz * t - z) < r;
  });
  /*
   * Where the branch leaves, each run's railing stops at the other's deck. The branch's gives way a little sooner, so
   * where the two decks lie together only the flyover's is drawn.
   */
  for (const [S, other, reach] of [[FS, BS, FLY_HW - 0.2], [BS, FS, FLY_HW - 0.05]]) {
    const n = S.length - 1;
    band("concrete", "concrete", S, (s) => [s.l, s.r, s.y - 0.3, s.y], 0, n, true);
    for (let i = 0; i < n; i++) {
      for (const o of [-1.4, 1.4]) edgeBeam("girder", S, i, () => o, -1.4, -0.3, 0.45);
      edgeBeam("fender", S, i, () => 0, 0.0, 0.02, 0.12);
      for (const side of [-1, 1]) {
        // the railing's line along this segment, checked every 0.2 m; one top rail and one panel per stretch that's clear
        const a = S[i], b = S[i + 1], [, , ax, az] = dirAt(S, i), [, , bx, bz] = dirAt(S, i + 1);
        const p = [a.x + side * (a.r - 0.12) * ax, a.y, a.z + side * (a.r - 0.12) * az];
        const r = [b.x + side * (b.r - 0.12) * bx, b.y, b.z + side * (b.r - 0.12) * bz];
        const pt = (t) => p.map((c, k) => c + (r[k] - c) * t), steps = Math.max(1, Math.ceil(Math.hypot(r[0] - p[0], r[2] - p[2]) / 0.2));
        let from = null;
        for (let k = 0; k <= steps; k++) {
          const [x, , z] = pt((k + 0.5) / steps), clear = k < steps && !near(other, x, z, reach);
          if (clear && from === null) from = k / steps;
          if (!clear && from !== null) {
            const [x0, y0, z0] = pt(from), [x1, y1, z1] = pt(k / steps);
            obox("flyrail", x0, y0 + 1.1, z0, x1, y1 + 1.1, z1, 0.1, 0.1);
            obox("flyrail", x0, y0 + 0.56, z0, x1, y1 + 0.56, z1, 0.03, 0.88);
            from = null;
          }
        }
      }
    }
    along(S, 2, 0.6, (x, z, y, dx, dz) => {
      for (const side of [-1, 1]) {
        const px = x - dz * side * (FLY_HW - 0.12), pz = z + dx * side * (FLY_HW - 0.12);
        if (near(other, px, pz, reach)) continue;
        vbox("flyrail", px, pz, y, y + 1.15, 0.08, 0.08, Math.atan2(dx, dz));
      }
    });
    along(S, 26, S === FS ? 16 : 27.7, (x, z, y, dx, dz) => {   // (the branch's first is clear of the fork)
      const nx = -dz, nz = dx, yc = y - 1.4 - 0.4;
      obox("concrete", x - nx * 2.0, yc, z - nz * 2.0, x + nx * 2.0, yc, z + nz * 2.0, 1.0, 0.8);
      vbox("concrete", x, z, 0, yc - 0.4, 0.9, 0.9, Math.atan2(dx, dz));
    });
    // a bent under the square cut end
    const s = S[n], [dx, dz] = dirAt(S, n), x = s.x - dx * 0.8, z = s.z - dz * 0.8, yc = s.y - 1.8;
    obox("concrete", x + dz * 2.0, yc, z - dx * 2.0, x - dz * 2.0, yc, z + dx * 2.0, 1.0, 0.8);
    vbox("concrete", x, z, 0, yc - 0.4, 0.9, 0.9, Math.atan2(dx, dz));
  }

  /*
   * ---------- preview water (v3): OSM's water at waterY, the land between at grade, bank walls (REF metres) ----------
   * For stills and the GLB, not the map. WATER_REF and LAND_REF tile WATER_BOX. Bank walls rise from the water to the
   * land, set 5 cm back (toward the land) so they hide inside the piers' river faces; a skirt runs round the box's edge
   * from SKIRT up to whichever surface meets it there.
   */
  if (previewWater) {
    const LAND_Y = -0.05, SKIRT = W0 - 4.5, tris = { water: [], land: [], concrete: [] };
    // both ends of the edge pq on the same side of WATER_BOX
    const onBox = (p, q) => [0, 2].some((k) => Math.abs(p[0] - WATER_BOX[k]) < 0.05 && Math.abs(q[0] - WATER_BOX[k]) < 0.05)
      || [1, 3].some((k) => Math.abs(p[1] - WATER_BOX[k]) < 0.05 && Math.abs(q[1] - WATER_BOX[k]) < 0.05);
    // a flat region ({ outer, holes } of [x, z]) at height y, each triangle wound to face up
    const flat = (list, { outer, holes }, y) => {
      const V = (r) => r.map(([x, z]) => new THREE.Vector2(x, z)), all = [outer, ...holes].flat();
      for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V(outer), holes.map(V))) {
        const [A, Bp, Cp] = [all[i], all[j], all[k]];
        const up = (Bp[1] - A[1]) * (Cp[0] - A[0]) - (Bp[0] - A[0]) * (Cp[1] - A[1]) > 0;
        for (const P of up ? [A, Bp, Cp] : [A, Cp, Bp]) list.push(P[0], y, P[1]);
      }
    };
    // a wall along the edge pq from y0 to y1, facing the edge's left (faceLeft) or right, moved `back` metres to its right
    const wall = (p, q, y0, y1, faceLeft, back = 0) => {
      const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1, ox = (dz / l) * back, oz = (-dx / l) * back;
      const a = [p[0] + ox, y0, p[1] + oz], b = [q[0] + ox, y0, q[1] + oz], c = [q[0] + ox, y1, q[1] + oz], d = [p[0] + ox, y1, p[1] + oz];
      for (const P of faceLeft ? [a, b, c, a, c, d] : [a, c, b, a, d, c]) tris.concrete.push(...P);
    };
    // each ring's edges: the water's are banks (facing the water, on their left) or, on the box's edge, skirt; the land's
    // only skirt
    const edges = (rings, fn) => { for (const r of rings) for (const ring of [r.outer, ...r.holes]) ring.forEach((p, i) => fn(p, ring[(i + 1) % ring.length])); };
    edges(WATER_REF, (p, q) => (onBox(p, q) ? wall(p, q, SKIRT, W0, false) : wall(p, q, W0, LAND_Y, true, 0.05)));
    edges(LAND_REF, (p, q) => { if (onBox(p, q)) wall(p, q, SKIRT, LAND_Y, false); });
    WATER_REF.forEach((r) => flat(tris.water, r, W0));
    LAND_REF.forEach((r) => flat(tris.land, r, LAND_Y));
    for (const [m, arr] of Object.entries(tris)) {
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
      (parts2[m] ||= []).push(g);
    }
  }

  // ---------- assemble ----------
  const inner = new THREE.Group(); inner.name = "lake-shore-drive-bridge-frame";
  inner.rotation.y = THETA;
  let tris = 0, meshes = 0;
  const assemble = (parts, inst, inner) => {
  for (const [m, list] of Object.entries(parts)) {
    let n = 0; for (const g of list) n += (g.index ? g.toNonIndexed() : g).attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
    for (const g0 of list) {
      const g = g0.index ? g0.toNonIndexed() : g0; g.computeVertexNormals();
      pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    const mesh = new THREE.Mesh(geo, M[m]); mesh.name = `lsd-bridge-${m}`; inner.add(mesh);
    tris += n / 3; meshes++;
  }
  for (const [m, list] of Object.entries(inst)) {
    const im = new THREE.InstancedMesh(unit, M[m], list.length); im.name = `lsd-bridge-${m}-instanced`;
    list.forEach((mx, i) => im.setMatrixAt(i, mx)); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.computeBoundingBox?.();
    inner.add(im); tris += 12 * list.length; meshes++;
  }
  };
  assemble(parts, inst, inner);
  // the v2 parts are in REF metres: their group sits at -C inside the model's group (which is at C + shift)
  const app = new THREE.Group(); app.name = "lake-shore-drive-approaches-and-flyover";
  app.position.set(-C[0], 0, -C[1]);
  assemble(parts2, inst2, app);
  const group = new THREE.Group(); group.name = "lake-shore-drive-bridge";
  const [ox, oz] = shift(origin);
  group.position.set(C[0] + ox, 0, C[1] + oz);
  group.add(inner, app);
  const used = new Set([...Object.keys(parts), ...Object.keys(inst), ...Object.keys(parts2), ...Object.keys(inst2)]);
  group.userData.counts = { triangles: Math.round(tris), materials: used.size, meshes };
  // the plan of every deck, REF metres (the source of SITE_REF)
  group.userData.plan = plan.concat([OUTLINE.map(([a, s]) => fromBridge(a, s))]);
  return group;
}
