/*
 * The Roosevelt Road bridge and viaduct, Chicago: the double-leaf bascule bridge over the South Branch of the Chicago
 * River (1928; deck trusses with an arched bottom chord, two round limestone bridge houses on opposite corners) and the
 * viaduct that carries Roosevelt Road (1200 S) over the Amtrak and Metra/BNSF yards west of the river and, on retained
 * fill with three short bridges, past The 78, Roosevelt Collection, the Rock Island tracks and Clark Street east of it.
 * One continuous deck from where the road leaves grade just west of Canal Street to where it is back at grade at State
 * Street, 990 m, with the Clark Street upper level (north bridge and south ramps), the Lumber Street ramp and the Canal
 * Street aprons. Drawn as it stands in 2026, leaves closed.
 *
 * Coordinates: local metres round ROOSEVELT_ROAD_BRIDGE_CENTRE (mid-span, where the leaves meet), x east, y up, z south;
 * the builder places the group at the centre's offset from `origin` (the film's origin by default). y = 0 is street
 * grade at both touchdowns and on Wells Street, 180.66 m NAVD88 (the same datum as Roosevelt Collection beside it).
 *
 * THE WATER: the river is really 5.07 m below y = 0 (175.59 m NAVD88, LiDAR; ROOSEVELT_ROAD_BRIDGE_RIVER_Y). The film
 * draws it 2.44 m below the street, so waterY defaults to -2.44: the piers and fenders start just under that. Pass
 * waterY: 0 for a map that draws the river flat at grade (nothing then goes below y = 0). previewWater: true adds a flat
 * strip of water between the piers at waterY + 0.02, for stills only.
 * THE YARDS: the tracks under the west viaduct are really 1.6-2.4 m below y = 0 (178.3-179.1 m), but the film's yard is
 * flat (roosevelt-yards.js lays its tracks at y = 0.15). From v4 the deck over the yards is raised by 0.15 m minus the real
 * ground (1.7-2.5 m, YARD_RAISE), so the bent caps' soffit stands 5.5-5.8 m over the film's tracks, as it does over the real
 * ones; the raise eases in from Canal St's junction to bent 2 and out from bent 11 to the west pier, so Canal St, the
 * bascule, the Lumber St ramp and everything east are unchanged. yardY (default 0) is still where the bent columns stand;
 * leave it at 0 with this deck (on a lowered yard the clearance would be 2 m too great).
 *
 * MEASURED
 *   - Deck heights: 2022 Cook County LiDAR (ISGS DSM), along the centreline every 5 m, median of 5 samples, every 15 m
 *     in PROFILE (model-library/roosevelt-road-bridge/refs/gen_data.py, lidar-centreline.csv): 0 at -87.63966, +0.8 at Canal St, +3.9
 *     at the west abutment, +5.4 to +5.8 over the yards, +6.3 to +7.2 on the bascule span, +7.2 to +8.0 from the river
 *     to the Rock Island bridge (7.4-8.0 along Roosevelt Collection), +6.8 at Clark St, 0 at -87.62772 (State St).
 *   - Deck edges (v5: ZN and ZS, from the 2025 orthophoto, checked against 8 LiDAR sections): 34-35.5 m on the fill east of the river, 32-33 m over the yards,
 *     25.5-27 m on the bascule span (OSM outline 1025326807: 28.9 m). Bare earth is under the deck (a structure) from
 *     -87.63803 to the river and at the Rock Island tracks; the rest is fill (DSM = DTM), with ground 7.5-8 m below on
 *     both sides east of the river. The river is 53 m wide between the pier faces.
 *   - Plan: OSM. Roosevelt Rd's two carriageways (centreline between them, CL); bridges 626360776 (yards, with the
 *     Lumber St ramp 24091240), 1025326807 (bascule, trunnion to trunnion 55.5 m), 1324080277 (22 m, just east of the
 *     east pier), 1243008260 (25 m, over Wells St), 626352672 (35 m, over the Rock Island's three tracks); retaining
 *     walls 1037810257, 1052113366-71, 1243008263/4, 1324080298/9; the two bridge houses 1324080274 (south-west) and
 *     1324080275 (north-east); Clark St's upper level (56150087, 904944345, bridge 626352351) and lower level (-1).
 *   - Bridge houses: LiDAR roofs +9.0 m (south-west) and +9.7 to +10.9 m (north-east, with its finial) above the deck,
 *     about 5.6 m across; no house on the north-west or south-east corner (LiDAR and OSM agree).
 *   - Clark St: LiDAR along both carriageways: +6.7 at Roosevelt, +5.0 at 41.86605 where the lower level comes out
 *     between two side ramps (8.5 and 9 m wide) that reach grade at 41.86506; north, a bridge from 41.86763 (+6.6) to
 *     41.86838 (+3.9), then fill to grade at 41.86927. Lumber St ramp: +6.1 at the deck to grade at 41.86648.
 *   - Yard tracks under the west viaduct: OSM, 32 tracks; the bents stand in the wider gaps between them (BENTS).
 * FROM PHOTOS (Commons, 2004-2023; model-library/roosevelt-road-bridge/roosevelt-road-bridge.md)
 *   - The bascule leaves are deck trusses, dark, deepest at the piers and shallow at mid-span, with a steel railing;
 *     stone piers with yellow fenders at the water; the bridge houses are round, battered limestone drums with a band
 *     of windows under a cornice and a low dome; small obelisks stand along the approaches.
 * ASSUMED
 *   - Which gaps hold the bents (not seen from above), 4 columns each, cap 1.5 m deep; one pier line under the Rock
 *     Island bridge at x 275.5; 3 bents under the Clark St bridge and the Lumber St ramp; girders 1.2 m deep.
 *   - Truss: 3 trusses a leaf, 6 panels, 6.2 m deep at the piers and 1.9 m at mid-span.
 *   - Heights of the obelisks (4.3 m and a globe), short posts (1.9 m and a globe), lamps (8.4 m), signals (7 m), planters (0.7 m) and island
 *     curbs (0.4 m); the short posts' exact spots (every 8.2 m); pilasters every 7.5 m on the retaining walls; parapets 0.8 m over the walk.
 *   - North side, Wells St to the Rock Island tracks: the sidewalk rises from the deck (7.4-8.0) to Roosevelt
 *     Collection's deck (8.4) at its south face (its site ring), 1.3-2.4 m north of the deck's own edge, on fill, so
 *     its podium wall is covered. East of the tracks a flat apron at deck level reaches Target's south wall (41.86758).
 *   - The piers and fill are drawn solid; Clark St's lower level is open for 14 m (south mouth) and 9.6 m (north), then dark.
 *
 * V2 (2026-12-04, after Steven's "the roosevelt/clark intersection needs to be improved"): Roosevelt Rd and Clark St's upper
 * level meet at deck level in one signalized junction (OSM has four signals there; LiDAR is level at +6.6 to +6.8 across it),
 * so the deck is one plain slab from x 333.5 to 367 with no lane lines, median, sidewalk or lamp posts through it: zebra
 * crosswalks and stop bars on all four legs, corner sidewalks with 2.6 m curb radii, four signal masts (positions assumed). The
 * same at Canal St (signalized, +0.8). Wells St does not meet the deck (it passes under the 25 m bridge), so nothing there.
 * Clark St's lower level is real (OSM layer -1 from 41.86603 to 41.86763; LiDAR -0.9 where it comes out): each end of the block
 * under the junction has a headwall with a dark opening and the lower roadway runs out at grade between the ramps. North leg:
 * the east carriageway (12.5 m) on a bridge then fill to grade at 41.86927 (LiDAR), the west ramp (9 m) on fill along Target's
 * east wall, level to z -66 then down to grade at z -208 (the Target model's own LiDAR figures; not re-measured here).
 *
 * V3 (2026-12-05, Steven: "the model shows green bike lanes, which roosevelt does not have"): from USDA NAIP through USGS's
 * USGSNAIPPlus image service (0.6 m; the Fire stadium site still bare, so before 2025) and the Commons photo of the Target's
 * corner: Roosevelt Rd is pale concrete with no bike lanes, three lanes each way and a narrow median (about 1 m in NAIP; it was
 * 2.4 m); the Clark and Canal junctions are concrete too. Clark St's upper block south of Roosevelt has its own texture
 * (it took Roosevelt's, squeezed): asphalt, two lanes each way and a raised 4 m planted median with shrubs, which NAIP shows
 * from about 10 m to 55 m south of the junction (drawn the block's length; past 55 m assumed). Turn lanes: NAIP shows
 * eastbound traffic queued in two lanes at Clark, but its lane lines aren't legible, so none are drawn.
 *
 * V4 (2026-12-08, Steven: "use the true height of the roosevelt road viaduct"): re-measured at each bent and each gap
 * (model-library/roosevelt-road-bridge/refs/measure_v4.py, measure-v4.csv): deck top (DSM) +4.7 at bent 1, +5.4 to +5.8 at bents 2-12;
 * the ground under the deck (DTM) -2.36 at bent 1 rising to -1.59 at bent 12 (and -1.51 at the west pier); the yard beside
 * it agrees within 0.2 m. The girders' and caps' undersides aren't seen by the LiDAR (first returns): 1.65 and 1.95 m below
 * the deck top (assumed), so the real clearance is 5.1 (bent 1), 5.5-5.8 (bents 2-12) to the caps and 0.3 m more to the
 * girders. The deck over the yards is now 1.7-2.5 m higher than the DSM (7.6-7.9); bent 1 and bent 12 come out 0.3 and 0.6 m
 * short of their real clearance (the eases). rooseveltRoadBents now gives each line's top and soffit
 * (model-library/roosevelt-road-bridge/refs/check_v4.mjs prints them against the real clearance).
 *
 * V5 (2026-12-23, twelve details Steven approved, refs/DETAILS-2026-12-23.md): the whole plan is traced from Cook County's 2025
 * orthophoto (CookOrtho2025, refs/cook2025-*.jpg, to about 0.5 m) and replaces what V2 and V3 say about lanes, medians, bike lanes, corners
 * and signals. V4's heights are unchanged. Roosevelt Rd: white-striped bike lanes with bike symbols both ways (no green; Steven, 2026-12-23),
 * turn lanes, the hatched median west of Clark St, the brick one with 7 planters east of it, 12 planters over the yards, red brick
 * sidewalks east of the river, the signalized Delano Ct junction, obelisks, posts and black gooseneck lamps. Clark St: two planted
 * islands, a mid-block crosswalk and bending ramps south; two open slots beside the northbound bridge north; gray concrete
 * with tire paths; ribbed walls, a metal rail and warm lights at the underpass (commons-07; its use at both mouths is assumed).
 *
 * Sources: model-library/roosevelt-road-bridge/roosevelt-road-bridge.md. Counts (tools/model-views.mjs --check): 57,665 triangles counting
 * the 1,293 instances, 31 materials (32 with previewWater), three canvas textures of 512 x 512. The same figures are in userData.counts.
 */
export const ROOSEVELT_ROAD_BRIDGE_CENTRE = [-87.634735, 41.867315];
export const ROOSEVELT_ROAD_BRIDGE_GROUND_NAVD88 = 180.66;
export const ROOSEVELT_ROAD_BRIDGE_RIVER_Y = -5.07;      // the real river below y = 0 (175.59 m NAVD88, 2022 LiDAR)
export const ROOSEVELT_ROAD_BRIDGE_TOUCHDOWNS = [[-87.63966, 41.86727], [-87.62772, 41.86742]];   // west, east [lon, lat]
const FILM_ORIGIN = [-87.620063, 41.863968];
const C = ROOSEVELT_ROAD_BRIDGE_CENTRE;
const KX = 111320 * Math.cos(C[1] * Math.PI / 180), KZ = 111070;
const X = (lon) => (lon - C[0]) * KX, Z = (lat) => (C[1] - lat) * KZ;
const lerp = (a, b, t) => a + (b - a) * t;
const interp = (pts, x) => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, v0] = pts[i - 1], [x1, v1] = pts[i]; return lerp(v0, v1, (x - x0) / (x1 - x0)); }
  return pts[pts.length - 1][1];
};

// ---------- the centreline (between OSM's two carriageways) and the deck's height along it (LiDAR) ----------
const CL = [[-87.63979, 41.867265], [-87.63923, 41.86727], [-87.6382, 41.867275], [-87.6352, 41.86731], [-87.6344, 41.86732],
  [-87.6333, 41.86733], [-87.6317, 41.86736], [-87.6304, 41.86738], [-87.6276, 41.86742]].map(([lon, lat]) => [X(lon), Z(lat)]);
const zc = (x) => interp(CL, x);
// [x, y]: metres east of the centre, deck top above 180.66 m NAVD88 (gen_data.py)
const PROFILE = [[-408.1,0],[-393.1,0.23],[-378.1,0.73],[-363.1,0.85],[-348.1,0.94],[-333.1,1.37],[-318.1,1.93],[-303.1,2.54],[-288.1,3.25],[-273.1,3.88],[-258.1,4.52],[-243.1,5.08],[-228.1,5.41],[-213.1,5.46],[-198.1,5.52],[-183.1,5.57],[-168.1,5.57],[-153.1,5.62],[-138.1,5.65],[-123.1,5.68],[-108.1,5.72],[-93.1,5.76],[-78.1,5.79],[-63.1,5.83],[-48.1,6.07],[-33.1,6.32],[-18.1,6.94],[-3.1,7.18],[11.9,7.22],[26.9,7.18],[41.9,7.16],[56.9,7.16],[71.9,7.16],[86.9,7.19],[101.9,7.25],[116.9,7.37],[131.9,7.44],[146.9,7.5],[161.9,7.6],[176.9,7.65],[191.9,7.74],[206.9,7.82],[221.9,7.89],[236.9,7.98],[251.9,7.95],[266.9,7.89],[281.9,7.69],[296.9,7.52],[311.9,7.13],[326.9,6.91],[341.9,6.79],[356.9,6.76],[371.9,6.65],[386.9,6.57],[401.9,6.46],[416.9,6.22],[431.9,5.95],[446.9,5.51],[461.9,5.01],[476.9,4.43],[491.9,3.75],[506.9,3.15],[521.9,2.28],[536.9,1.68],[551.9,1.21],[566.9,0.77],[581.9,0]];
// The yard bents: [x at the deck's north edge, x at its south edge], the middle of a gap between two tracks (gen_data.py)
const BENTS = [[-253.4,-257.1],[-229.8,-226.3],[-203.5,-200.0],[-189.5,-185.6],[-175.6,-172.2],[-159.9,-156.3],[-143.5,-140.0],[-127.9,-124.4],[-113.1,-109.5],[-97.9,-94.3],[-80.7,-77.5],[-65.6,-62.4]];
// v4, the true height over the yards: the film's yard is flat (tracks at y = 0.15) but the real one is 1.6-2.4 m below y = 0,
// so over the yards the deck is raised by (0.15 - the real ground under it): [x, raise], the LiDAR DTM under the deck at
// each bent and gap (measure_v4.py, measure-v4.csv). The raise eases in from Canal St's junction (x -361.6, none) to bent 2
// and out from bent 11 to the bascule's west pier (x -39.4, none), so Canal St, the bascule and everything east are as measured.
const YARD_RAISE = [[-255.2,2.51],[-241.7,2.45],[-228.1,2.35],[-214.9,2.29],[-201.8,2.32],[-194.7,2.31],[-187.6,2.3],[-180.7,2.28],[-173.9,2.26],[-166,2.17],[-158.1,2.14],[-149.9,2.17],[-141.8,2.1],[-133.9,2.06],[-126.2,2.04],[-118.7,1.98],[-111.3,1.91],[-103.7,1.87],[-96.1,1.86],[-87.6,1.83],[-79.1,1.78],[-71.5,1.75],[-64,1.74],[-51.7,1.74],[-39.4,1.66]];
const RAISE_IN = [-361.6, -228.1], RAISE_OUT = [-79.1, -39.4];
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const yardRaise = (x) => x <= RAISE_IN[0] || x >= RAISE_OUT[1] ? 0 : interp(YARD_RAISE, x) * smooth(RAISE_IN[0], RAISE_IN[1], x) * (1 - smooth(RAISE_OUT[0], RAISE_OUT[1], x));
const deckY = (x) => interp(PROFILE, x) + yardRaise(x);
const SOFFIT = 1.65, CAP_SOFFIT = 1.95;   // the girders' underside and the bent caps' below the deck top (assumed: slab 0.45, girders 1.2, caps 1.5)

const XW = -408.1, XE = 581.9, X_ABUT_W = -268, X_PIER_W0 = -39.4, X_PIER_W1 = -26, X_PIER_E0 = 27, X_PIER_E1 = 46;
const X_B2 = 68.4, X_WELLS0 = 93.3, X_WELLS1 = 118.1, X_RI0 = 251.2, X_RI1 = 286, X_RI_PIER = 275.5, CANAL = -372.6;
const SPANS = [   // [x0, x1, kind, half width]
  [XW, X_ABUT_W, "fill", 17.4], [X_ABUT_W, X_PIER_W0, "viaduct", 16.2], [X_PIER_W0, X_PIER_W1, "pier", 14.8], [X_PIER_W1, X_PIER_E0, "bascule", 13.8],
  [X_PIER_E0, X_PIER_E1, "pier", 14.8], [X_PIER_E1, X_B2, "bridge", 17.4], [X_B2, X_WELLS0, "fill", 17.4], [X_WELLS0, X_WELLS1, "bridge", 17.4],
  [X_WELLS1, X_RI0, "fill", 17.4], [X_RI0, X_RI1, "bridge", 17.4], [X_RI1, XE, "fill", 17.4]];
const LUMBER = [-49, -41], TARGET_Z = -24.1;   // the south edge of the Target model (163 m south of 41.86900)
const CLARK_N_WEST = [[-35, 6.6], [-66, 6.6], [-95, 5.25], [-125, 3.85], [-152, 2.6], [-180, 1.3], [-208, 0]];   // the west ramp along Target's east wall
const RC_DECK = 8.4, RC_LINE = [[117.3, -20.55], [250.0, -22.8]];       // Roosevelt Collection's south face (its site ring) and deck
const rcZ = (x) => lerp(RC_LINE[0][1], RC_LINE[1][1], (x - RC_LINE[0][0]) / (RC_LINE[1][0] - RC_LINE[0][0]));
// v5, the plan: every edge and line below is [x, z] in local metres, traced from Cook County's 2025 orthophoto to about 0.5 m.
// The deck's outer edges, north and south (the fill, the yards' viaduct and the three short bridges; the bascule and its piers are zc -/+ half)
const ZN = [[-408.1, -12.6], [-361, -13.4], [-320, -13], [-296, -11.8], [-285, -11.9], [-228, -12.4], [-150, -13.6], [-39.4, -15.6], [46, -18.6], [60, -18.7], [80, -19.2], [100, -19.8],
  [118.1, rcZ(118.1) - 0.1], [251.2, rcZ(251.2) - 0.1], [262, -23.1], [286, -23.3], [290, TARGET_Z], [339, TARGET_Z], [363.4, -24.5], [369.5, -24.75], [400, -25.2], [450, -26], [500, -26.7], [540, -27.4], [581.9, -28.4]];
const ZS = [[-408.1, 21.5], [-361, 23], [-320, 23.2], [-290, 21.6], [-230, 20.3], [-150, 18.9], [-60, 17.7], [-39.4, 17.4], [46, 16.3], [60, 16.2], [100, 15.4], [140, 14.7], [180, 14], [200, 13.5], [250, 12.8],
  [300, 12], [330, 11.4], [370, 10.4], [400, 9.6], [450, 8.6], [500, 7.7], [540, 7], [581.9, 5.7]];
// The curbs
const CN = [[-408.1, -6.2], [-350, -6.8], [-290, -7.4], [-228, -9.3], [-150, -10.3], [-100, -11.1], [-60, -11.9], [-39.4, -11.8], [44, -11.9], [60, -12.2], [80, -13.4], [100, -14.6], [120, -15.6], [140, -16.3], [155, -16.8], [200, -18.5],
  [230, -19.1], [260, -19.5], [300, -20.3], [325, -20.8], [375, -21.8], [400, -22.4], [450, -23.3], [500, -24.3], [540, -24.9], [581.9, -26.2]];
const CS = [[-408.1, 17.2], [-350, 18.7], [-290, 18], [-228, 16.9], [-150, 16.2], [-100, 14.9], [-60, 13], [-45, 11.6], [-39.4, 11], [44, 10.6], [80, 10.9], [155, 11.3], [200, 10.8], [230, 10.2], [260, 9.7], [300, 8.8], [330, 8.1], [375, 7.2],
  [400, 6.7], [450, 5.5], [500, 4.4], [540, 3.7], [581.9, 3.2]];
// The outer height of the north sidewalk: 0.15 above the deck, up to Roosevelt Collection's deck beside it, down to Target's plaza
const plazaY = (x) => 6.75 + (339.03 - x) * 0.0154;
const walkN = (x) => { const d = deckY(x) + 0.15; if (x > 108 && x < 258) return lerp(d, RC_DECK - 0.02, x < 118.1 ? smooth(108, 118.1, x) : 1 - smooth(251.2, 258, x)); return x > 286 && x < 345 ? lerp(d, plazaY(x), smooth(286, 291, x) * (1 - smooth(339.1, 345, x))) : d; };
const DELANO = [160.5, 165.5, 195, 191.5];   // Delano Ct's mouth: [curb, back] of its west corner, then of its east corner
const JW = 334.5, JE = 370;                  // the Clark St junction: where Roosevelt Rd's own sidewalks stop
// Clark St south of Roosevelt Rd: outer edges and curbs, [z, x]; past z 142.5 the two ramps and the lower roadway between them
const S_OW = [[17.6, 339.7], [60, 340.3], [100, 340.7], [142.5, 341.9], [160, 342.9], [180, 344.5], [200, 345.8], [230, 348.3], [250.5, 350.5]];
const S_CW = [[17.6, 341.5], [30, 342.1], [60, 342.3], [70, 342.4], [77, 343], [85, 341.8], [142.5, 343.1], [160, 344.1], [180, 345.7], [200, 347], [230, 349.4], [250.5, 351.6]];
const S_CE = [[17.6, 362.7], [60, 363.2], [100, 363.4], [142.5, 365.4], [160, 366.3], [180, 367.9], [200, 368.9], [230, 370.4], [250.5, 371.8]];
const S_OE = [[17.6, 364.6], [50, 365.3], [90, 365.8], [142.5, 366.8], [160, 367.7], [180, 369.3], [200, 370.3], [220, 371.3], [250.5, 373.2]];
const S_WI = [[142.5, 348.8], [160, 349.4], [180, 350.2], [200, 351.4], [240, 354.2], [250.5, 355.4]];     // the west ramp's inner edge
const S_EI = [[142.5, 359.8], [160, 360.6], [180, 361.8], [200, 363], [240, 365.4], [250.5, 366.4]];     // the east ramp's inner edge
const S_CUT = 142.5, N_CUT = -35;                                                                        // the lower level's south and north mouths
// ... and north: the west ramp's outer and inner edges, the bridge's west and east edges, the lower roadway's east wall
const N_WW = [[-208, 335.05], [-124, 335.05], [-123.9, 334.92], [-62.01, 336.23], [-62, 338.95], [-24, 338.95]];
const N_WE = [[-208, 341.4], [-171, 342], [-130, 342.5], [-110, 343.1], [-90, 344], [-80, 344.7], [-70, 345.4], [-60, 345.8], [-35, 346.3]];
const N_BW = [[-217, 348.2], [-171, 349.5], [-130, 350.7], [-120, 351.3], [-100, 352], [-80, 352.3], [-60, 352.7], [-50, 353], [-45, 352], [-35, 350]];
const N_BE = [[-217, 354.8], [-170, 356], [-130, 356.9], [-80, 357.6], [-60, 358], [-35, 358.3]];
const N_EE = [[-217, 360], [-190, 360.3], [-130, 361.2], [-60, 362.2], [-35, 362.6]];
const on = (tab) => (v) => interp(tab, v);
const HOUSES = [[X(-87.63510), Z(41.867155)], [X(-87.63432), Z(41.867485)]];   // south-west, north-east
const STATIONS = [...new Set([...PROFILE.map((p) => p[0]), ...SPANS.flatMap((s) => [s[0], s[1]]), CANAL - 11, CANAL + 11, ...LUMBER, -386, -359, 108, 111, 114.5, 251.2, 254.5, 258, 290, 339, JW, JE, 369.5, DELANO[0], DELANO[2],
  X_RI_PIER, -13, 13.5, ...RAISE_IN, ...RAISE_OUT, -330, -300, -270, -71.5, -64, -56, -51.7, -45].map((v) => +v.toFixed(1)))].filter((x) => x >= XW && x <= XE).sort((a, b) => a - b);
const st = (x0, x1) => STATIONS.filter((x) => x >= x0 - 0.01 && x <= x1 + 0.01);
// Clark St's upper level, [z, y] going away from Roosevelt Rd (LiDAR)
const CLARK_S_BLOCK = [[38.3, 6.4], [61.6, 6.1], [86.1, 5.8], [109.4, 5.5], [140.5, 5.0]];
const CLARK_S_RAMP = [[140.5, 5.0], [154.9, 4.4], [170.5, 3.6], [187.2, 2.8], [202.7, 2.1], [218.3, 1.25], [234.9, 0.5], [250.5, 0]];
const CLARK_N_BRIDGE = [[-35, 6.6], [-46.1, 6.3], [-58.3, 6.2], [-70.5, 6.0], [-82.7, 5.7], [-93.8, 5.1], [-106.1, 4.5], [-118.3, 3.9]];
const CLARK_N_RAMP = [[-118.3, 3.9], [-130.5, 3.4], [-142.7, 2.8], [-153.8, 2.2], [-166.1, 1.7], [-178.3, 1.1], [-190.5, 0.7], [-202.7, 0.3], [-217.1, 0]];
const LUMBER_RAMP = [[26.1, 5.7], [35, 5.2], [42.8, 4.6], [50.5, 4.0], [58.3, 3.2], [66.1, 2.5], [75, 1.7], [82.7, 0.9], [92.7, 0]];

// ---------- exports for the coordinator and the neighbours ----------
const offset = (origin) => {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(C[0] - origin[0]) * k, (origin[1] - C[1]) * KZ];
};
const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const SITE = (() => {
  const xs = [XW - 2, CANAL, -320, -285, X_ABUT_W, -150, X_PIER_W0, 27, 46, 100, 119, 252, 300, 360, 450, 540, XE + 2];
  const main = [...xs.map((x) => [x, interp(ZN, x) - 0.6]), ...xs.slice().reverse().map((x) => [x, interp(ZS, x) + 0.6])];
  return [main, rect(X_PIER_W0 - 2, X_PIER_E1 + 2, -24, 24), rect(334, 374.5, 8, 252), rect(332.5, 370, -36, -20), rect(332.5, 364, -219, -35),
    rect(X_RI1 - 1, 339, TARGET_Z - 0.5, -20), rect(LUMBER[0] - 1, -32, 14, 94), rect(CANAL - 12, CANAL + 12, -34.5, -10), rect(CANAL - 12, CANAL + 12, 20, 44),
    [[117.3, -17], [250, -20], [250, -23.5], [117.3, -21.2]]];
})();
const ring = (poly, origin) => { const [ox, oz] = offset(origin); const r = poly.flatMap(([x, z]) => [x + ox, z + oz]); return [...r, r[0], r[1]]; };
// The footprint (the deck's outline, the piers and bridge houses, the Clark St and Lumber St ramps, the aprons) as closed
// rings of local metres [x, z, ...] round origin: cut the flat street and clear the city layer's boxes and trees inside
export function rooseveltRoadBridgeSite(origin = FILM_ORIGIN) { return SITE.map((p) => ring(p, origin)); }
export const ROOSEVELT_ROAD_BRIDGE_BBOX = (() => {           // [W, S, E, N]
  const all = SITE.flat(), xs = all.map((p) => p[0]), zs = all.map((p) => p[1]);
  return [C[0] + Math.min(...xs) / KX, C[1] - Math.max(...zs) / KZ, C[0] + Math.max(...xs) / KX, C[1] - Math.min(...zs) / KZ].map((v) => +v.toFixed(6));
})();
// The buildings this replaces on a basemap: the two bridge houses (OSM 1324080274, 1324080275), as closed rings
export function rooseveltRoadBridgeBuildingFootprints(origin = ROOSEVELT_ROAD_BRIDGE_CENTRE) {
  return HOUSES.map(([hx, hz]) => ring(Array.from({ length: 8 }, (_, k) => [hx + 3.5 * Math.cos(k * Math.PI / 4), hz + 3.5 * Math.sin(k * Math.PI / 4)]), origin));
}
// The deck's centreline and height, west touchdown to east touchdown: [[x, z, y], ...] in local metres round origin
export function rooseveltRoadDeck(origin = FILM_ORIGIN) { const [ox, oz] = offset(origin); return STATIONS.map((x) => [x + ox, zc(x) + oz, deckY(x)]); }
// The deck's half width at x (local metres round the bridge's centre) and the structure there
export function rooseveltRoadSpanAt(x) { const s = SPANS.find((q) => x >= q[0] && x <= q[1]); return s ? { kind: s[2], half: s[3] } : null; }
// Every line of supports across Roosevelt Rd, west to east: { kind, a: [x, z] (north end), b: [x, z] (south end), top, soffit }
// round origin; top is the deck's top there, soffit the underside of what spans it (a bent's cap, else the girders)
export function rooseveltRoadBents(origin = FILM_ORIGIN) {
  const [ox, oz] = offset(origin), line = (kind, xn, xs, h) => {
    const top = deckY((xn + xs) / 2);
    return { kind, a: [xn + ox, zc(xn) - h + oz], b: [xs + ox, zc(xs) + h + oz], top: +top.toFixed(2), soffit: +(top - (kind === "bent" ? CAP_SOFFIT : SOFFIT)).toFixed(2) };
  };
  return [line("abutment", X_ABUT_W, X_ABUT_W, 16.2), ...BENTS.map(([n, s]) => line("bent", n, s, 14.2)), line("pier", X_PIER_W0, X_PIER_W0, 14.8), line("pier", X_PIER_W1, X_PIER_W1, 14.8),
    line("pier", X_PIER_E0, X_PIER_E0, 14.8), line("abutment", X_PIER_E1, X_PIER_E1, 17.4), line("abutment", X_B2, X_B2, 17.4), line("abutment", X_WELLS0, X_WELLS0, 17.4),
    line("abutment", X_WELLS1, X_WELLS1, 17.4), line("abutment", X_RI0, X_RI0, 17.4), line("bent", X_RI_PIER, X_RI_PIER, 15.7), line("abutment", X_RI1, X_RI1, 17.4)];
}

// ---------- the model ----------
export function buildRooseveltRoadBridge({ THREE, origin = FILM_ORIGIN, waterY = -2.44, yardY = 0, previewWater = false, lamps = true } = {}) {
  const group = new THREE.Group(); group.name = "roosevelt-road-bridge";
  const [ox, oz] = offset(origin); group.position.set(ox, 0, oz);
  const BASE = -0.3, WB = waterY < 0 ? waterY - 0.6 : waterY, YB = Math.min(BASE, yardY - 0.3);
  const B = {}, bat = (n) => B[n] || (B[n] = { pos: [], uv: [] });
  const quad = (b, p0, p1, p2, p3, uv) => {
    b.pos.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3);
    if (uv) b.uv.push(...uv[0], ...uv[1], ...uv[2], ...uv[0], ...uv[2], ...uv[3]);
  };
  const hexa = (b, lo, hi) => {
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(b, lo[i], lo[j], hi[j], hi[i]); }
    quad(b, hi[0], hi[1], hi[2], hi[3]); quad(b, lo[3], lo[2], lo[1], lo[0]);
  };
  const box = (b, x0, x1, y0, y1, z0, z1) => hexa(b, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]);
  const addGeo = (b, geo, x, y, z) => { const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position; for (let i = 0; i < p.count; i++) b.pos.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z); };
  const cyl = (b, x, z, y0, y1, r0, r1, seg = 16) => addGeo(b, new THREE.CylinderGeometry(r1, r0, y1 - y0, seg), x, (y0 + y1) / 2, z);
  // A ribbon of sections { a: [x, z], b: [x, z], top, bot }: two side walls, a top, end caps; lower drops the top a little
  const ribbon = (b, secs, { top = true, bottom = false, caps = true, lower = 0 } = {}) => {
    const P = (s, e, y) => [s[e][0], y, s[e][1]];
    for (let i = 0; i < secs.length - 1; i++) {
      const p = secs[i], q = secs[i + 1], pt = p.top - lower, qt = q.top - lower;
      quad(b, P(p, "a", p.bot), P(q, "a", q.bot), P(q, "a", qt), P(p, "a", pt));
      quad(b, P(q, "b", q.bot), P(p, "b", p.bot), P(p, "b", pt), P(q, "b", qt));
      if (top) quad(b, P(p, "a", pt), P(q, "a", qt), P(q, "b", qt), P(p, "b", pt));
      if (bottom) quad(b, P(p, "a", p.bot), P(p, "b", p.bot), P(q, "b", q.bot), P(q, "a", q.bot));
    }
    if (caps) for (const s of [secs[0], secs[secs.length - 1]]) if (s.top - lower - s.bot > 0.02) quad(b, P(s, "a", s.bot), P(s, "b", s.bot), P(s, "b", s.top - lower), P(s, "a", s.top - lower));
  };
  const ew = (xs, offA, offB, top, bot) => xs.map((x) => ({ a: [x, zc(x) + offA], b: [x, zc(x) + offB], top: top(x), bot: bot(x) }));
  const ns = (list, xa, xb, bot = () => BASE) => list.map(([z, y]) => ({ a: [typeof xa === "function" ? xa(z) : xa, z], b: [typeof xb === "function" ? xb(z) : xb, z], top: y, bot: bot(z, y) }));
  const plainTop = (b, secs, dy = 0) => { for (let i = 0; i < secs.length - 1; i++) { const p = secs[i], q = secs[i + 1]; quad(b, [p.a[0], p.top + dy, p.a[1]], [q.a[0], q.top + dy, q.a[1]], [q.b[0], q.top + dy, q.b[1]], [p.b[0], p.top + dy, p.b[1]]); } };
  const edgeWall = (b, secs, e, h = 0.95, t = 0.35, drop = 0) => {      // a parapet along edge a or b of a ribbon
    const o = e === "a" ? "b" : "a";
    ribbon(b, secs.map((s) => { const L = Math.hypot(s[o][0] - s[e][0], s[o][1] - s[e][1]); return { a: s[e], b: [lerp(s[e][0], s[o][0], t / L), lerp(s[e][1], s[o][1], t / L)], top: s.top + h, bot: s.top - drop }; }));
  };
  const runs = (xs, excl) => { const out = []; let cur = null; for (let i = 0; i < xs.length - 1; i++) { const m = (xs[i] + xs[i + 1]) / 2; if (excl.some(([a, c]) => m > a && m < c)) { cur = null; continue; } if (!cur) { cur = [xs[i]]; out.push(cur); } cur.push(xs[i + 1]); } return out; };
  const beam = (b, p, q, w, h) => {      // a truss member from p to q [x, y, z], w thick across, h deep in the vertical plane
    const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * h / 2, ny = dx / L * h / 2, w2 = w / 2;
    hexa(b, [[p[0] - nx, p[1] - ny, p[2] - w2], [q[0] - nx, q[1] - ny, q[2] - w2], [q[0] - nx, q[1] - ny, q[2] + w2], [p[0] - nx, p[1] - ny, p[2] + w2]],
      [[p[0] + nx, p[1] + ny, p[2] - w2], [q[0] + nx, q[1] + ny, q[2] - w2], [q[0] + nx, q[1] + ny, q[2] + w2], [p[0] + nx, p[1] + ny, p[2] + w2]]);
  };
  const bentAt = (pA, pB, yTop, capD, yBase, cols = 4) => {     // a cap beam from pA to pB [x, z] on square columns
    const b = bat("bent"), dx = pB[0] - pA[0], dz = pB[1] - pA[1], L = Math.hypot(dx, dz), nx = -dz / L * 0.65, nz = dx / L * 0.65;
    const r = (y) => [[pA[0] - nx, y, pA[1] - nz], [pA[0] + nx, y, pA[1] + nz], [pB[0] + nx, y, pB[1] + nz], [pB[0] - nx, y, pB[1] - nz]];
    hexa(b, r(yTop - capD), r(yTop));
    for (let k = 0; k < cols; k++) { const t = (k + 0.5) / cols, x = lerp(pA[0], pB[0], t), z = lerp(pA[1], pB[1], t); box(b, x - 0.55, x + 0.55, yBase, yTop - capD, z - 0.55, z + 0.55); }
  };
  // v5: surfaces drawn straight from the plan. H(x, z) is the road's height there: the deck, or Clark St's upper level on either side of it
  const znAt = (x) => interp(ZN, x), zsAt = (x) => interp(ZS, x), cnAt = (x) => interp(CN, x), csAt = (x) => interp(CS, x);
  const NWEST = CLARK_N_WEST.slice().reverse(), NEAST = [...CLARK_N_BRIDGE, ...CLARK_N_RAMP.slice(1)].reverse(), SOUTH = [...CLARK_S_BLOCK, ...CLARK_S_RAMP.slice(1)];
  const H = (x, z) => {
    const onClark = x > 334 && x < 374.5;
    if (onClark && z > zsAt(x)) return z >= 38.3 ? interp(SOUTH, z) : lerp(deckY(x), 6.4, smooth(zsAt(x), 38.3, z));
    if (onClark && z < znAt(x)) { const y = interp(x < 348.5 ? NWEST : NEAST, z); return z <= N_CUT ? y : lerp(deckY(x), 6.6, smooth(-znAt(x), -N_CUT, -z)); }
    if (x > DELANO[0] - 1 && x < DELANO[2] + 1 && z < cnAt(x)) return lerp(deckY(x), walkN(x) - 0.06, Math.min(1, (cnAt(x) - z) / (cnAt(x) - znAt(x))));
    return deckY(x);
  };
  const HL = () => 0.04;                                    // Clark St's lower level, at grade
  const at3 = (p, dy, h = H) => [p[0], h(p[0], p[1]) + dy, p[1]];
  const uvOf = (p, s) => [p[0] / s, -p[1] / s];
  // a surface between two edge lines A and B (lists of [x, z] of one length), dy above the road; uv in s metres a tile
  const sheet = (b, A, Bb, dy = 0, s = 0, h = H) => { for (let i = 0; i < A.length - 1; i++) quad(b, at3(A[i], dy, h), at3(A[i + 1], dy, h), at3(Bb[i + 1], dy, h), at3(Bb[i], dy, h), s ? [uvOf(A[i], s), uvOf(A[i + 1], s), uvOf(Bb[i + 1], s), uvOf(Bb[i], s)] : null); };
  const xLine = (xs, f) => xs.map((x) => [x, typeof f === "number" ? f : f(x)]), zLine = (zs, f) => zs.map((z) => [typeof f === "number" ? f : f(z), z]);
  const range = (a, c, d) => { const n = Math.max(1, Math.round(Math.abs(c - a) / d)); return Array.from({ length: n + 1 }, (_, i) => lerp(a, c, i / n)); };
  // the vertical face under a line, from lo to hi above the road (or down to y when yb is given)
  const face = (b, pts, lo, hi, yb = null, h = H) => { for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1]; quad(b, yb === null ? at3(p, lo, h) : [p[0], yb, p[1]], yb === null ? at3(q, lo, h) : [q[0], yb, q[1]], at3(q, hi, h), at3(p, hi, h)); } };
  const fine = (pts, d = 7.5) => { const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / d)); for (let k = 1; k <= n; k++) out.push([lerp(p[0], q[0], k / n), lerp(p[1], q[1], k / n)]); } return out; };
  const shift = (pts, d) => pts.map((p, i) => {             // the line moved d to its right (x east, z south), mitred
    const a = pts[Math.max(0, i - 1)], c = pts[Math.min(pts.length - 1, i + 1)], n1 = i ? [p[0] - a[0], p[1] - a[1]] : [c[0] - p[0], c[1] - p[1]], n2 = i < pts.length - 1 ? [c[0] - p[0], c[1] - p[1]] : n1;
    const l1 = Math.hypot(...n1) || 1, l2 = Math.hypot(...n2) || 1, u = [-n1[1] / l1, n1[0] / l1], v = [-n2[1] / l2, n2[0] / l2], k = d / Math.max(0.5, 1 + u[0] * v[0] + u[1] * v[1]);
    return [p[0] + (u[0] + v[0]) * k, p[1] + (u[1] + v[1]) * k];
  });
  const MARK = 0.06;                                        // paint above the road; yellow 2 cm higher, joints and tire paths lower, so none flicker
  const line = (b, pts, w = 0.15, h = H) => { const f = fine(pts); sheet(b, shift(f, -w / 2), shift(f, w / 2), b === yellow ? 0.08 : b === joint ? 0.04 : MARK, 0, h); };
  const dashes = (b, pts, onM = 3, every = 12, w = 0.13, h = H) => {
    let left = every / 2;
    for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]); let d = left; for (; d + onM <= L; d += every) line(b, [d, d + onM].map((t) => [lerp(p[0], q[0], t / L), lerp(p[1], q[1], t / L)]), w, h); left = Math.max(0, d - L); }
  };
  const wall = (b, pts, h0 = 0.95, t = 0.35, lo = -0.03, h = H) => {      // a parapet along a line, its thickness to the line's right
    const c = shift(pts, t);
    for (let i = 0; i < pts.length - 1; i++) hexa(b, [at3(pts[i], lo, h), at3(pts[i + 1], lo, h), at3(c[i + 1], lo, h), at3(c[i], lo, h)], [at3(pts[i], h0, h), at3(pts[i + 1], h0, h), at3(c[i + 1], h0, h), at3(c[i], h0, h)]);
  };
  const plate = (b, poly, dy, s = 0, h = H) => { for (const t of THREE.ShapeUtils.triangulateShape(poly.map((p) => new THREE.Vector2(p[0], p[1])), [])) for (const k of t) { b.pos.push(...at3(poly[k], dy, h)); if (s) b.uv.push(...uvOf(poly[k], s)); } };
  const ringOf = (poly) => [...poly, poly[0]];
  const inset = (poly, d) => { const n = poly.length, area = poly.reduce((a, p, i) => a + p[0] * poly[(i + 1) % n][1] - poly[(i + 1) % n][0] * p[1], 0); return shift([poly[n - 1], ...poly, poly[0]], area > 0 ? d : -d).slice(1, -1); };
  // paint: polygons in the lane's own axes, u along the way of travel, v to the driver's right
  const painter = (x, z, dir, k = 1) => { const T = { e: [1, 0], w: [-1, 0], n: [0, -1], s: [0, 1] }[dir], Rr = [-T[1], T[0]]; return (poly) => { const p = poly.map(([u, v]) => [x + (T[0] * u + Rr[0] * v) * k, z + (T[1] * u + Rr[1] * v) * k]); for (let i = 1; i < p.length - 1; i++) mark.pos.push(...at3(p[0], MARK), ...at3(p[i], MARK), ...at3(p[i + 1], MARK)); }; };
  const stroke = (put, [u0, v0], [u1, v1], w) => { const L = Math.hypot(u1 - u0, v1 - v0), a = -(v1 - v0) / L * w / 2, c = (u1 - u0) / L * w / 2; put([[u0 + a, v0 + c], [u1 + a, v1 + c], [u1 - a, v1 - c], [u0 - a, v0 - c]]); };
  const arrow = (x, z, dir, turn = 0) => { const put = painter(x, z, dir);   // turn: -1 left, 1 right, 0 straight on
    if (!turn) { put([[-1.4, -0.09], [0.4, -0.09], [0.4, 0.09], [-1.4, 0.09]]); put([[0.4, -0.42], [1.4, 0], [0.4, 0.42]]); return; }
    put([[-1.4, -0.09], [0.5, -0.09], [0.5, 0.09], [-1.4, 0.09]]); put([[0.28, 0.09 * turn], [0.5, 0.09 * turn], [0.7, 0.5 * turn], [0.48, 0.5 * turn]]); put([[0.05, 0.5 * turn], [1.15, 0.5 * turn], [0.6, 1.2 * turn]]); };
  const diamond = (x, z, dir) => { const put = painter(x, z, dir), o = [[-1.5, 0], [0, 0.45], [1.5, 0], [0, -0.45]], n = [[-1.1, 0], [0, 0.32], [1.1, 0], [0, -0.32]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; put([o[i], o[j], n[j], n[i]]); } };
  const GLYPH = { O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]], N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]], L: [[0, 1, 0, 0], [0, 0, 1, 0]], Y: [[0.5, 0, 0.5, 0.5], [0.5, 0.5, 0, 1], [0.5, 0.5, 1, 1]], B: [[0, 0, 0, 1], [0, 1, 1, 0.8], [1, 0.8, 0, 0.5], [0, 0.5, 1, 0.2], [1, 0.2, 0, 0]],
    U: [[0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, 1]], S: [[1, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0.5, 1, 0], [1, 0, 0, 0]], A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.25, 0.4, 0.75, 0.4]], E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, 0.5, 0.8, 0.5], [0, 0, 1, 0]] };
  const word = (text, x, z, dir) => { const put = painter(x, z, dir), n = text.length; [...text].forEach((c, i) => { const v0 = (i - n / 2) * 0.6 + 0.09; for (const [a, h0, c1, h1] of GLYPH[c]) stroke(put, [h0 * 2.2 - 1.1, v0 + a * 0.42], [h1 * 2.2 - 1.1, v0 + c1 * 0.42], 0.13); }); };
  const bike = (x, z, dir) => {                              // the rider seen from the side, upright to somebody riding up to it
    const put = painter(x, z, dir, 1.05);
    for (const v of [-0.34, 0.34]) for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, c = (k + 1) * Math.PI / 5, q = (t, r) => [-0.55 + Math.sin(t) * r * 1.25, v + Math.cos(t) * r]; put([q(a, 0.27), q(c, 0.27), q(c, 0.19), q(a, 0.19)]); }
    for (const [p, q] of [[[-0.55, -0.34], [0.05, -0.18]], [[0.05, -0.18], [-0.5, 0.02]], [[-0.5, 0.02], [0.05, 0.25]], [[0.05, -0.18], [0.05, 0.25]], [[0.2, 0.22], [-0.55, 0.34]]]) stroke(put, p, q, 0.08);
    stroke(put, [0.15, -0.2], [0.75, 0.05], 0.17); stroke(put, [0.7, 0.05], [0.3, 0.3], 0.1); put(Array.from({ length: 7 }, (_, k) => [1.0 + Math.sin(k * Math.PI * 2 / 7) * 0.17, 0.12 + Math.cos(k * Math.PI * 2 / 7) * 0.13]));
  };
  const seeded = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  const conc = bat("concrete"), stone = bat("stone"), steel = bat("steel"), girder = bat("girder"), slab = bat("slab"), par = bat("parapet"), walk = bat("sidewalk"), asph = bat("asphalt"), dark = bat("portal"), mark = bat("marking"), yellow = bat("yellow"), brick = bat("brick"), pave = bat("paving"), clark = bat("clark"), tyre = bat("tire"), joint = bat("joint"), mulch = bat("mulch"), ribbed = bat("ribbed");
  const NO_N = [[CANAL - 11, CANAL + 11], [X_WELLS1, X_RI0], [X_RI1, 369.5]], NO_S = [[CANAL - 11, CANAL + 11], LUMBER, [JW, JE]];
  const lampAt = [], twinAt = [], obeliskAt = [], postAt = [], pilasterAt = [], coverAt = [], shrubAt = [], glowAt = [];

  // ----- Roosevelt Rd, west to east -----
  const edges = (kind, w) => kind === "bascule" || kind === "pier" ? [(x) => zc(x) - w, (x) => zc(x) + w] : [znAt, zsAt];
  const across = (xs, n, f, top, bot) => xs.map((x) => ({ a: [x, n(x)], b: [x, f(x)], top: top(x), bot: bot(x) }));
  for (const [x0, x1, kind, w] of SPANS) {
    const xs = st(x0, x1), [zn, zs] = edges(kind, w), all = (top, bot, i = 0) => across(xs, (x) => zn(x) + i, (x) => zs(x) - i, top, bot);
    sheet(pave, xLine(xs, cnAt), xLine(xs, csAt), 0, 16);                                                   // the roadway, curb to curb
    if (kind === "fill") ribbon(conc, all(deckY, () => BASE), { top: false, lower: 0.03 });
    if (kind === "pier") ribbon(stone, all(deckY, () => WB), { top: false, lower: 0.03 });
    if (kind === "viaduct" || kind === "bridge") {
      ribbon(slab, all(deckY, (x) => deckY(x) - 0.45), { top: false, bottom: true, caps: false, lower: 0.03 });
      ribbon(girder, all((x) => deckY(x) - 0.45, (x) => deckY(x) - SOFFIT, 0.9), { top: false, bottom: true, caps: false });
    }
    // the sidewalks, a curb's height up: red brick east of the river, gray concrete west of it
    const wb = x0 >= X_PIER_E1 ? brick : walk, us = wb === brick ? 4 : 0;
    for (const run of runs(xs, [[-386, -359], [DELANO[0], DELANO[2]], [JW, 369.5]])) {
      const A = xLine(run, cnAt), C = xLine(run, zn);
      if (run[0] === DELANO[2]) C[0][0] = DELANO[3]; if (run.at(-1) === DELANO[0]) C.at(-1)[0] = DELANO[1];
      const h = (x, z) => Math.abs(z - cnAt(x)) < 0.02 ? deckY(x) + 0.15 : walkN(x);
      sheet(wb, A, C, 0, us, h); face(walk, A, 0, 0.15);
      for (const k of [0, run.length - 1]) if ([-386, -359, DELANO[0], DELANO[2]].includes(run[k])) quad(walk, at3(A[k], 0), at3(A[k], 0.15), [C[k][0], walkN(C[k][0]), C[k][1]], [C[k][0], deckY(C[k][0]), C[k][1]]);
    }
    for (const run of runs(xs, [[-386, -359], LUMBER, [JW, JE]])) { const A = xLine(run, csAt), C = xLine(run, zs); sheet(wb, A, C, 0.15, us); face(walk, A, 0, 0.15);
      for (const k of [0, run.length - 1]) if ([-386, -359, ...LUMBER].includes(run[k])) face(walk, [A[k], [C[k][0], C[k][1] - 0.4]], 0, 0.15); }
    if (kind === "bascule") {
      ribbon(steel, all(deckY, (x) => deckY(x) - 0.4), { top: false, bottom: true, caps: false, lower: 0.03 });
      for (const s of [-1, 1]) {
        ribbon(steel, ew(xs, s * w, s * (w - 0.3), (x) => deckY(x) - 0.4, (x) => deckY(x) - 1.1), { caps: false });          // fascia
        ribbon(steel, ew(xs, s * w, s * (w - 0.1), (x) => deckY(x) + 1.1, (x) => deckY(x) - 0.03));         // railing
      }
    } else for (const s of [-1, 1]) for (const run of runs(xs, s < 0 ? NO_N : NO_S)) {
      const e = s < 0 ? zn : zs, y = s < 0 ? walkN : (x) => deckY(x) + 0.15;
      ribbon(par, across(run, (x) => e(x) + s * 0.05, (x) => e(x) - s * 0.38, (x) => y(x) + 0.8, (x) => deckY(x) - (kind === "fill" || kind === "pier" ? 0.03 : 0.5)), { bottom: true });
    }
    if (kind === "fill") for (let x = x0 + 3; x < x1 - 1; x += 7.5) for (const s of [-1, 1]) {
      if ((s < 0 ? NO_N : NO_S).some(([a, c]) => x > a && x < c)) continue;
      const h = deckY(x) + 0.95 - BASE; if (h > 1.6) pilasterAt.push([x, BASE + h / 2, (s < 0 ? zn : zs)(x) + s * 0.1, h]);
    }
  }
  // Delano Ct's mouth: the roadway up to Roosevelt Collection's deck
  { const xs = st(DELANO[0], DELANO[2]); sheet(pave, xLine(xs, cnAt), xLine(xs, znAt), 0, 16); }

  // ----- Roosevelt Rd's paint, median and planters (Cook County 2025 orthophoto) -----
  const dbl = (pts) => { line(yellow, shift(fine(pts), -0.14), 0.12); line(yellow, shift(fine(pts), 0.14), 0.12); };
  const rows = (mat, list, f, ...rest) => { for (const p of list) f(mat, p, ...rest); };
  // bike lanes: white stripes on both sides, no green
  rows(mark, [[[56, -10.4], [100, -11.2], [157, -13.3]], [[56, -9.1], [100, -10.1], [157, -11.9]], [[66, 7.9], [155, 6.1]], [[66, 8.1], [100, 8.05], [155, 7.4]],
    [[215, -14.6], [240, -14.9], [333.5, -16.9]], [[215, -13.3], [240, -13.7], [333.5, -15.5]], [[199, 5], [240, 4.5], [333.8, 2.8]], [[199, 6.5], [240, 6], [333.8, 4.2]],
    [[370.2, -17.8], [450, -19.4], [XE, -22]], [[370.2, -16.5], [450, -18.1], [XE, -20.8]], [[371, 2], [450, 0.5], [XE, -1.3]], [[371, 3.4], [450, 1.8], [XE, 0]],
    [[-320, -3.6], [-230, -4.7], [-95, -7.6]], [[-335, 15.2], [-230, 13.6], [-160, 11.9], [-82, 10.5]]], line, 0.14);
  rows(mark, [[[-95, -7.6], [-40, -9.1], [20, -9.5], [56, -9.2]], [[-355, -3], [-320, -3.6]], [[-82, 10.5], [-45, 9.3], [20, 7.8], [66, 8]], [[-358, 15.6], [-335, 15.2]], [[199.5, -14.4], [215, -14.6]], [[199.5, -13.1], [215, -13.3]]], dashes, 1.2, 3.6, 0.14);
  bike(48, -10.6, "w"); arrow(44, -10.5, "w");
  for (const x of [-229, -118, 150, 214, 328, 382, 481, 545]) { const z = x < 0 ? interp([[-229, -6.4], [-118, -8.6]], x) : interp([[150, -12.35], [214, -13.9], [328, -16.1], [382, -17.4], [481, -19.4], [545, -20.7]], x); bike(x, z, "w"); arrow(x - 4, z, "w"); }
  for (const x of [-283, -178, 138, 212, 326.5, 387, 438, 490, 566]) { const z = x < 0 ? interp([[-283, 15.6], [-178, 14]], x) : interp([[138, 7.05], [212, 5.65], [326.5, 3.55], [387, 2.4], [438, 1.4], [490, 0.4], [566, -0.35]], x); bike(x, z, "e"); arrow(x + 4, z, "e"); }
  // through lanes
  rows(mark, [[[-355, -0.3], [-230, 0], [-200, -2.4], [-110, -3.6], [-45, -5], [45, -5.8], [156, -8.3]], [[200, -10.2], [333, -11.8]], [[371, -12.7], [450, -14.8], [XE, -17.2]],
    [[-355, 11.6], [-310, 11.1], [-240, 10], [-200, 8.9], [-100, 6.9], [-45, 5.4], [45, 4], [155, 2.7]], [[199, 1.7], [333, -0.4]], [[371, -1.6], [450, -3.2], [500, -4.4], [XE, -6.5]]], dashes);
  // left-turn lanes
  rows(mark, [[[57, 1.3], [155, -1.1]], [[287, -3.3], [333.8, -4]], [[370.2, -9.2], [401, -9.9]], [[-356, 3.8], [-333, 3.7]], [[548, -8.5], [XE, -9]]], line, 0.14);
  rows(mark, [[[45, 1.6], [57, 1.3]], [[248, -2.6], [287, -3.3]]], dashes, 1.2, 3.6, 0.14);
  // yellow: double lines, the hatched median west of Clark St, the edges of the raised ones
  const MN = [[200, -6.2], [240, -7], [270, -7.8], [280, -8], [333.8, -8.6]], MS = [[200, -1.7], [245, -2.4], [262, -4.3], [280, -6.3], [300, -7], [333.8, -7.4]];
  dbl([[43, -1.2], [60, -2.2], [156, -4.8]]); dbl(MN); dbl(MS); line(yellow, [[200, -6.2], [200, -1.7]], 0.15);
  for (let x = 204; x < 274; x += 6) { const a = interp(MN, x) + 0.35, c = interp(MS, x + 3) - 0.35; if (c - a > 0.6) line(yellow, [[x, a], [x + (c - a) * 0.75, c]], 0.3); }
  dbl([[-357, 7.9], [-321, 7.4]]); line(yellow, [[-321, 7.3], [-305, 3.4]], 0.15); line(yellow, [[-321, 7.5], [-305, 7.5]], 0.15);
  for (const x of [-317, -313, -309]) line(yellow, [[x - 2, 7.2], [x + 1, lerp(7.3, 3.4, (x + 322) / 16)]], 0.25);
  const E_N = [[370.5, -5.9], [389, -6.15], [400, -6.9], [420, -8.5], [440, -9.9], [470, -10.9], [500, -11.7], [540, -12.5]], E_S = [[370.5, -5.2], [389, -5.4], [400, -5.9], [450, -6.5], [500, -7.5], [520, -9.3], [540, -11]];
  const W_N = [[-305, 3.7], [-285, 3.4], [-228, 2.1], [-160, 0.5], [-90, -0.4], [-60, 0], [-52, 0.7]], W_S = [[-305, 7.2], [-290, 6.9], [-228, 5.9], [-155, 4.8], [-95, 3.6], [-60, 1.7], [-52, 1]];
  dbl([[540, -12.3], [XE, -13]]); dbl([[-51, 0.85], [28, -0.6]]); line(yellow, [[540, -11.2], [555, -11.9], [566, -12.5]], 0.12);
  const median = (N, S, top, s, x0, x1) => {
    const xs = [...new Set([x0, x1, ...STATIONS, ...N.map((p) => p[0]), ...S.map((p) => p[0])])].filter((x) => x >= x0 && x <= x1).sort((a, b) => a - b), A = xLine(xs, on(N)), C = xLine(xs, on(S));
    face(walk, A, 0, 0.18); face(walk, C, 0, 0.18); face(walk, [A[0], C[0]], 0, 0.18); face(walk, [A.at(-1), C.at(-1)], 0, 0.18);
    const wide = xs.every((x) => interp(S, x) - interp(N, x) > 0.5), Ai = wide ? shift(A, 0.16) : A, Ci = wide ? shift(C, -0.16) : C;      // a concrete curb round the brick
    if (wide) { sheet(walk, A, Ai, 0.18); sheet(walk, Ci, C, 0.18); } sheet(top, Ai, Ci, 0.18, s);
    line(yellow, shift(A, -0.2), 0.12); line(yellow, shift(C, 0.2), 0.12);
  };
  median(E_N, E_S, brick, 4, 370.5, 540); median(W_N, W_S, walk, 0, -305, -52);
  median([[28, -1.05], [43, -1.4]], [[28, -0.45], [43, -0.8]], walk, 0, 28.5, 42.5);
  const planter = (x, half, N, S, wide) => {
    const z = (interp(N, x) + interp(S, x)) / 2, y = deckY(x) + 0.15, t = 0.16;
    for (const [a, c, d, e] of [[-half, half, -wide, -wide + t], [-half, half, wide - t, wide], [-half, -half + t, -wide + t, wide - t], [half - t, half, -wide + t, wide - t]]) box(par, x + a, x + c, y, y + 0.72, z + d, z + e);
    box(mulch, x - half + t / 2, x + half - t / 2, y + 0.3, y + 0.6, z - wide + t / 2, z + wide - t / 2);
    for (let u = -half + 0.7; u < half - 0.4; u += 0.95) for (const v of [-0.55, 0.45]) { const r = seeded(x * 3 + u * 7 + v); coverAt.push([x + u + r * 0.2, y + 0.68, z + v * wide + r * 0.2, 0.58 + r * 0.22]); }
  };
  for (const x of [-295.3, -285, -275, -265, -254.6]) planter(x, 3.65, W_N, W_S, 1.25);
  for (const x of [-152.3, -142.5, -132.6, -122.8, -112.9, -103, -93.3]) planter(x, 3.65, W_N, W_S, 1.25);
  for (const [a, c] of [[450.2, 454.8], [457, 463.3], [465.5, 471.6], [473.9, 478.6], [480.4, 485], [486.4, 491], [492.4, 498.5]]) planter((a + c) / 2, (c - a) / 2, E_N, E_S, 1.35);
  // words, arrows and bus-lane diamonds
  for (const [x, z] of [[374, -20.2], [475, -22], [528.5, -23.2]]) { arrow(x, z, "w", 1); word("ONLY", x + 6.3, z, "w"); diamond(x + 12.3, z, "w"); }
  arrow(205.5, -16.8, "w", 1); word("ONLY", 212.5, -16.9, "w"); diamond(219.5, -17, "w"); arrow(572, -24.1, "w", 1); word("LANE", 577.5, -24.2, "w");
  for (const [x, z] of [[373.5, 5.2], [432, 3.8], [482.7, 2.7]]) { diamond(x, z, "e"); word("ONLY", x + 6, z, "e"); arrow(x + 11.8, z, "e", 1); }
  word("BUS", 541, 1.6, "e"); word("LANE", 546, 1.5, "e"); diamond(571, 1.1, "e"); word("ONLY", 577, 1, "e");
  word("ONLY", 61, 0, "e"); arrow(68.5, -0.2, "e", -1); word("ONLY", 281, -4.8, "e"); arrow(289, -5.1, "e", -1); word("ONLY", 397.5, -8.2, "w"); word("ONLY", 554, -10.3, "e"); arrow(561.5, -10.5, "e", -1); word("ONLY", -338, 5.6, "w");
  for (const x of [-288, -203, -156, -97, -40, 42.6, 142.3, 282.6, 503.3, 539.5]) line(joint, [[x, cnAt(x)], [x, csAt(x)]], 0.16);    // deck joints

  // ----- crosswalks (2 m ladder bars) and stop bars -----
  const bar = (x0, x1, z0, z1) => sheet(mark, [[x0, z0], [x1, z0]], [[x0, z1], [x1, z1]], MARK);
  const crossNS = (x, z0, z1, w = 2, lean = 0) => { for (let z = z0; z < z1 - 0.5; z += 1.25) bar(x + (z - z0) * lean, x + w + (z - z0) * lean, z, z + 0.65); };   // to walk north or south
  const crossEW = (x0, x1, z, w = 2) => { for (let x = x0; x < x1 - 0.5; x += 1.25) bar(x, x + 0.65, z, z + w); };                                               // to walk east or west
  crossNS(336.1, -20.9, 7.9); crossNS(365.6, -21.3, 7.4); crossEW(340, 361.4, -24.6, 1.95); crossEW(340.6, 363, 8.4, 2);
  bar(334.2, 334.75, -7.2, 7.8); bar(369.5, 370.05, -21.3, -6); bar(340, 346.4, -26.4, -25.8); bar(351.9, 362.5, 11.4, 12);
  crossNS(158, -16.6, 10.8, 1.7); crossNS(196.3, -18.2, 10.3, 1.7); crossEW(167, 191, -21.1, 2); bar(155.6, 156.2, -4.6, 10.9); bar(199, 199.6, -18.2, -6.4);
  crossNS(-387, -5.7, 16.6, 2); crossNS(-359.6, -6.3, 18.2, 2, -0.13); crossEW(-381, -361.5, -11.5); crossEW(-384, -365.4, 20.4); bar(-389.3, -388.7, 4.2, 16.4); bar(-357.2, -356.6, -6.2, 6.6);

  // ----- corners: raised, with curved curbs and red ramp panels -----
  const corner = (outer, curb, b = walk, s = 0) => { plate(b, [...outer, ...curb.slice().reverse()], 0.15, s); face(walk, fine(curb, 3), 0, 0.15); };
  const arc = (x, z, r, a0, a1, n = 6) => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n) * Math.PI / 180; return [x + r * Math.cos(a), z + r * Math.sin(a)]; });
  const panel = (poly) => plate(bat("ramp"), poly, 0.18);
  const NWc = [[JW, cnAt(JW)], [336.6, -21.2], [338, -21.9], [338.8, -23], [338.95, TARGET_Z]];
  { const h = (x, z) => lerp(deckY(x) + 0.15, walkN(x), Math.min(1, Math.max(0, (cnAt(x) - z) / (cnAt(x) - znAt(x))))); plate(walk, [[JW, znAt(JW)], ...NWc.slice().reverse()], 0, 0, h); face(walk, NWc, 0, 0.15); }
  const NEc = [[358, N_CUT], [358.3, -31], [359.2, -27.2], [360.2, -25.2], [361.7, -23.7], [364.3, -22.4], [369.5, cnAt(369.5)]], NEo = [[363.4, N_CUT], [363.4, -30], [364.3, -27.2], [366.4, -25.4], [369.5, znAt(369.5)]];
  corner(NEo, NEc); panel([[361, -25.4], [362.1, -24.3], [363.3, -25.5], [362.2, -26.6]]); panel([[365, -22.7], [367, -22.3], [367.2, -23.8], [365.6, -24.2]]);
  const SEc = [[362.7, 20], [362.65, 13.6], [363.2, 11.4], [364.7, 9.3], [367, 8], [JE, csAt(JE)]], SEo = [[364.6, 20], [364.65, 16.5], [365.6, 13], [367.4, 11.3], [JE, zsAt(JE)]];
  corner(SEo, SEc); panel([[364, 10.9], [365.3, 9.4], [366.5, 10.6], [365.2, 12]]);
  const SWc = [[JW, csAt(JW)], [336.8, 8.2], [338.8, 9.3], [340.2, 10.9], [341.1, 13], [341.5, 17.6], [341.6, 20]], SWo = [[JW, zsAt(JW)], [335, 14], [336.4, 16.6], [339.7, 17.6], [339.8, 20]];
  corner(SWo, SWc); panel([[338.2, 11.2], [339.5, 11], [340.3, 12.8], [339, 13.3]]);
  for (const o of [NEo, SEo, SWo]) { face(conc, o, 0, -0.03, BASE); }
  wall(par, NEo, 0.95, 0.35); wall(par, SEo.slice().reverse(), 0.95, 0.35); wall(par, SWo, 0.95, -0.35);
  for (const [xa, xm, zo, zi] of [[-386, -381.6, znAt, cnAt], [-359, -363.6, znAt, cnAt], [-386, -384.4, zsAt, csAt], [-359, -364.6, zsAt, csAt]]) {      // Canal St
    const sx = Math.sign(xm - xa), sz = Math.sign(zi(xa) - zo(xa)), r = Math.min(3, Math.abs(xm - xa) - 0.2), z0 = zo(xm), z1 = zi(xa);
    corner([[xa, zo(xa)]], [[xm, z0], ...Array.from({ length: 6 }, (_, i) => { const a = i / 5 * Math.PI / 2; return [xm - sx * r * (1 - Math.cos(a)), z1 - sz * r * (1 - Math.sin(a))]; }), [xa, z1]]);
  }
  { const xs = st(-386, -359); sheet(pave, xLine(xs, cnAt), xLine(xs, znAt), 0, 16); sheet(pave, xLine(xs, csAt), xLine(xs, zsAt), 0, 16); }

  // ----- signals: black masts, arms over the far side of each approach -----
  const greens = bat("green"), reds = bat("red");
  const mast = (x, z, dx, dz, len, fx, fz, lit) => {
    const y = H(x, z) + 0.15, hw = 0.17;
    cyl(steel, x, z, y, y + 0.5, 0.26, 0.2, 8); cyl(steel, x, z, y + 0.5, y + 7, 0.14, 0.1, 8);
    box(steel, Math.min(x, x + dx * len) - (dx ? 0 : 0.07), Math.max(x, x + dx * len) + (dx ? 0 : 0.07), y + 6.3, y + 6.46, Math.min(z, z + dz * len) - (dz ? 0 : 0.07), Math.max(z, z + dz * len) + (dz ? 0 : 0.07));
    for (const [d, h0] of [[len * 0.55, 5.35], [len * 0.97, 5.35], [0.32, 3.2]]) {
      const hx = x + dx * d, hz = z + dz * d; box(steel, hx - hw, hx + hw, y + h0, y + h0 + 1.05, hz - hw, hz + hw);
      const r = 0.11, px = hx + fx * (hw + 0.03), pz = hz + fz * (hw + 0.03), yy = y + h0 + (lit === greens ? 0.2 : 0.85);
      quad(lit, [px - fz * r, yy - r, pz - fx * r], [px + fz * r, yy - r, pz + fx * r], [px + fz * r, yy + r, pz + fx * r], [px - fz * r, yy + r, pz - fx * r]);
    }
  };
  mast(334, -21.7, 0, 1, 11, 1, 0, greens); mast(371.2, 8.1, 0, -1, 11, -1, 0, greens); mast(360.2, -29, -1, 0, 7.5, 0, 1, reds); mast(339.6, 16, 1, 0, 11, 0, -1, reds);
  mast(158.8, -18.2, 0, 1, 10, 1, 0, greens); mast(195.6, 11.6, 0, -1, 12, -1, 0, greens); mast(160.6, 12, 1, 0, 11, 0, -1, reds);
  mast(364.2, 74, -1, 0, 9.5, 0, 1, greens);
  mast(-384.6, -7.4, 0, 1, 9, 1, 0, greens); mast(-360.4, 19.6, 0, -1, 9, -1, 0, greens); mast(-360.6, -10.5, -1, 0, 8, 0, 1, reds); mast(-385, 20, 1, 0, 8, 0, -1, reds);

  // ----- obelisks, short posts and lamps along the parapets (positions from the orthophoto, heights assumed) -----
  const PAIRS = [45.6, 47.6, 142.8, 144.8, 282, 284, 329.4, 331.6, 372.6, 374.8], SINGLES = [67, 93, 118, 168, 193, 214, 236, 259, 306, 387, 412, 437, 462, 487, 512, 537, 562];
  const ob = [...PAIRS.map((x) => (x < 46 ? 46.7 : x)), ...SINGLES], shorts = []; for (let x = 53; x < 580; x += 8.2) if (!ob.some((o) => Math.abs(o - x) < 3.4) && (x < 329 || x > 377)) shorts.push(x);
  const bare = (x) => x < 108 || x > 371;                        // the north parapet is open only here (Roosevelt Collection and Target stand on the rest)
  for (const x of ob) { obeliskAt.push([x, deckY(x) + 0.13, zsAt(x) - 0.42]); if (bare(x)) obeliskAt.push([x, deckY(x) + 0.13, znAt(x) + 0.42]); }
  for (const x of shorts) { postAt.push([x, deckY(x) + 0.13, zsAt(x) - 0.22]); if (bare(x)) postAt.push([x, deckY(x) + 0.13, znAt(x) + 0.22]); }
  const LN = [-343, -315, -290, -266, -241, -227, -197, -168.5, -145.6, -126.4, -100.7, -78, -54.3, 56.5, 80, 104.5, 130, 230, 265, 299, 403, 436, 466, 502, 534, 566], LS = [-343, -308, -289, -265, -241, -226.4, -201.6, -161.3, -132.3, -110, -87.3, -62, 57, 80.5, 105, 130.5, 231, 266, 297, 403, 432, 464, 500, 532, 563];
  if (lamps) { for (const x of LN) lampAt.push([x, deckY(x) + 0.13, cnAt(x) - 0.7, -Math.PI / 2]); for (const x of LS) lampAt.push([x, deckY(x) + 0.13, csAt(x) + 0.7, Math.PI / 2]); }
  // the yard bents, the Rock Island pier
  for (const [xn, xs] of BENTS) bentAt([xn, zc(xn) - 14.2], [xs, zc(xs) + 14.2], deckY((xn + xs) / 2) - 0.45, 1.5, YB);
  bentAt([X_RI_PIER, zc(X_RI_PIER) - 15.7], [X_RI_PIER, zc(X_RI_PIER) + 15.7], deckY(X_RI_PIER) - 0.45, 1.5, BASE);

  // ----- the bascule span: trusses, floor beams, piers, bridge houses, fenders -----
  const NP = 6;
  for (const leaf of [-1, 1]) {
    const xp = leaf < 0 ? X_PIER_W1 : X_PIER_E0;
    const pt = (k, off) => { const t = k / NP, x = lerp(xp, 0.5, t); return { x, z: zc(x) + off, top: deckY(x) - 0.65, bot: deckY(x) - 1.9 - 4.3 * Math.pow(1 - t, 1.8) }; };
    for (const off of [-12.3, 0, 12.3]) for (let k = 0; k < NP; k++) {
      const a = pt(k, off), c = pt(k + 1, off);
      beam(steel, [a.x, a.top, a.z], [c.x, c.top, c.z], 0.45, 0.45);
      beam(steel, [a.x, a.bot, a.z], [c.x, c.bot, c.z], 0.5, 0.55);
      beam(steel, [a.x, a.bot, a.z], [a.x, a.top, a.z], 0.3, 0.3);
      if (k % 2 === 0) beam(steel, [a.x, a.top, a.z], [c.x, c.bot, c.z], 0.3, 0.3); else beam(steel, [a.x, a.bot, a.z], [c.x, c.top, c.z], 0.3, 0.3);
    }
    for (let k = 0; k <= NP; k++) { const a = pt(k, 0); box(steel, a.x - 0.15, a.x + 0.15, deckY(a.x) - 1.15, deckY(a.x) - 0.4, a.z - 12.3, a.z + 12.3); }
    // fenders at the channel corners
    const fx = leaf < 0 ? [X_PIER_W1 - 0.1, X_PIER_W1 + 1.8] : [X_PIER_E0 - 1.8, X_PIER_E0 + 0.1];
    for (const s of [-1, 1]) box(bat("fender"), fx[0], fx[1], WB, waterY + 2.2, zc(xp) + s * 13.2 - 1.6, zc(xp) + s * 13.2 + 1.6);
  }
  const house = (hx, hz, d) => {
    cyl(stone, hx, hz, WB, d + 0.8, 3.7, 3.5);                         // the bastion under it, from the water
    cyl(stone, hx, hz, d + 0.8, d + 5.2, 3.2, 2.75);                   // battered shaft
    cyl(bat("glass"), hx, hz, d + 5.15, d + 7.05, 2.6, 2.6);             // the window band
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8, px = hx + 2.62 * Math.cos(a), pz = hz + 2.62 * Math.sin(a); box(stone, px - 0.32, px + 0.32, d + 5.2, d + 7.0, pz - 0.32, pz + 0.32); }
    cyl(stone, hx, hz, d + 7.0, d + 7.6, 3.15, 3.25);                  // cornice
    cyl(bat("roof"), hx, hz, d + 7.55, d + 8.6, 3.0, 1.5);              // the low dome
    cyl(bat("roof"), hx, hz, d + 8.6, d + 9.1, 1.5, 0.35);
    cyl(bat("roof"), hx, hz, d + 9.1, d + 10.0, 0.14, 0.1, 6);         // finial
  };
  house(HOUSES[0][0], HOUSES[0][1], deckY(HOUSES[0][0])); house(HOUSES[1][0], HOUSES[1][1], deckY(HOUSES[1][0]));
  // the two bare pier corners: a square bay with an obelisk (north-west, south-east)
  { const zn = zc(-33) - 14.8, zs = zc(36.5) + 14.8;
    box(stone, -36.2, -29.6, WB, deckY(-33) - 0.02, zn - 3.6, zn + 0.5); box(stone, 33.3, 39.9, WB, deckY(36.5) - 0.02, zs - 0.5, zs + 3.6);
    obeliskAt.push([-32.9, deckY(-33), zn - 1.8], [36.6, deckY(36.5), zs + 1.8]); }

  // ----- Canal St: the cross street up to the deck (+0.8) -----
  { const y = deckY(CANAL), zn = znAt(CANAL), zs = zsAt(CANAL);
    ribbon(asph, ns([[zn, y], [zn - 20, 0.02]], CANAL - 11, CANAL + 11)); ribbon(asph, ns([[zs, y], [zs + 20, 0.02]], CANAL - 11, CANAL + 11)); }

  // ----- Lumber St ramp, south from the deck beside the west pier -----
  { const z0 = zsAt(-45), xc = (z) => lerp(-45, -37.5, (z - z0) / (92.7 - z0)), list = [[z0, deckY(-45)], ...LUMBER_RAMP];
    const up = ns(list.filter((p) => p[0] <= 75), (z) => xc(z) - 4, (z) => xc(z) + 4, (z, y) => y - 0.6), down = ns(list.filter((p) => p[0] >= 75), (z) => xc(z) - 4, (z) => xc(z) + 4);
    ribbon(slab, up, { bottom: true, caps: false, lower: 0.02 }); ribbon(conc, down, { lower: 0.02 });
    for (const secs of [up, down]) { plainTop(asph, secs); edgeWall(par, secs, "a"); edgeWall(par, secs, "b"); }
    for (const z of [32, 47, 62]) bentAt([xc(z) - 3.4, z], [xc(z) + 3.4, z], interp(list, z) - 0.6, 0.9, BASE, 2); }

  // ----- Clark St south of Roosevelt Rd: the block over the lower level, then two ramps with the lower roadway between them -----
  const tread = (pts, h = H) => { for (const d of [-0.85, 0.85]) { const f = fine(shift(pts, d), 12), b = tyre; sheet(b, shift(f, -0.24), shift(f, 0.24), 0.02, 0, h); } };
  const secs = (zs, a, b) => zs.map((z) => ({ a: [a(z), z], b: [b(z), z], top: H((a(z) + b(z)) / 2, z), bot: BASE }));
  const cuts = (z0, z1, ...tabs) => [...new Set([z0, z1, ...tabs.flat().map((p) => p[0]), ...range(z0, z1, 12)])].filter((z) => z >= z0 && z <= z1).sort((a, b) => a - b);
  // the lower level's mouth: ribbed walls, a slab over it, two rows of warm lights and the dark beyond
  const mouth = (xa, xb, z, d, depth, top) => {
    const ze = z + d * depth;
    for (const x of [xa, xb]) quad(ribbed, [x, BASE, z], [x, BASE, ze], [x, top, ze], [x, top, z], [[0, 0], [depth / 4, 0], [depth / 4, (top - BASE) / 4], [0, (top - BASE) / 4]]);
    quad(slab, [xa, top, z], [xb, top, z], [xb, top, ze], [xa, top, ze]); quad(dark, [xa, BASE, ze], [xb, BASE, ze], [xb, top, ze], [xa, top, ze]);
    for (let k = 0.8; k < depth - 0.4; k += 1.5) for (const x of [xa + 0.35, xb - 0.35]) glowAt.push([x, top - 0.45, z + d * k]);
  };
  // the trench's walls: ribbed concrete over a low barrier with a metal rail
  const trench = (pts, side, yTop) => {
    const f = fine(pts, 12), w = shift(f, side * 0.04), b = shift(f, side * 0.4), m = shift(f, side * 0.22); let u = 0;
    for (let i = 0; i < f.length - 1; i++) { const p = w[i], q = w[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]) / 4, yp = Math.max(0.05, yTop(p) - 0.12), yq = Math.max(0.05, yTop(q) - 0.12); quad(ribbed, [p[0], BASE, p[1]], [q[0], BASE, q[1]], [q[0], yq, q[1]], [p[0], yp, p[1]], [[u, 0], [u + L, 0], [u + L, (yq - BASE) / 4], [u, (yp - BASE) / 4]]); u += L; }
    for (let i = 0; i < f.length - 1; i++) {
      hexa(par, [[w[i][0], BASE, w[i][1]], [w[i + 1][0], BASE, w[i + 1][1]], [b[i + 1][0], BASE, b[i + 1][1]], [b[i][0], BASE, b[i][1]]].map((p) => p), [[w[i][0], 0.7, w[i][1]], [w[i + 1][0], 0.7, w[i + 1][1]], [b[i + 1][0], 0.7, b[i + 1][1]], [b[i][0], 0.7, b[i][1]]]);
      beam3(steel, [m[i][0], 0.95, m[i][1]], [m[i + 1][0], 0.95, m[i + 1][1]], 0.05);
    }
  };
  const beam3 = (b, p, q, w) => { const dx = q[0] - p[0], dz = q[2] - p[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L * w, nz = dx / L * w; hexa(b, [[p[0] - nx, p[1] - w, p[2] - nz], [q[0] - nx, q[1] - w, q[2] - nz], [q[0] + nx, q[1] - w, q[2] + nz], [p[0] + nx, p[1] - w, p[2] + nz]], [[p[0] - nx, p[1] + w, p[2] - nz], [q[0] - nx, q[1] + w, q[2] - nz], [q[0] + nx, q[1] + w, q[2] + nz], [p[0] + nx, p[1] + w, p[2] + nz]]); };
  { const xs = [JW, 336.5, 339.7, 345, 352, 358, 364.6, 367, JE], south = (x) => (x >= 339.7 && x <= 364.6 ? 20 : x < 339.7 ? lerp(zsAt(JW), 17.6, smooth(JW, 336.6, x)) : lerp(zsAt(JE), 13, 1 - smooth(364.6, 367.4, x)));
    for (const [a, b] of [[0, 2], [2, 6], [6, 8]]) { const q = xs.slice(a, b + 1); if (a === 2) sheet(clark, xLine(q, csAt), xLine(q, () => 20), 0, 16); else sheet(clark, xLine(q, csAt), xLine(q, (x) => Math.min(south(x), zsAt(x))), 0, 16); } }
  const zB = cuts(20, S_CUT, S_OW, S_CW, S_CE, S_OE, CLARK_S_BLOCK), zR = cuts(S_CUT, 250.5, S_OW, S_CW, S_CE, S_OE, S_WI, S_EI, CLARK_S_RAMP);
  sheet(clark, zLine(zB, on(S_CW)), zLine(zB, on(S_CE)), 0, 16);
  for (const [o, c] of [[S_OW, S_CW], [S_OE, S_CE]]) for (const z of [zB, zR]) { sheet(walk, zLine(z, on(o)), zLine(z, on(c)), 0.15); face(walk, zLine(z, on(c)), 0, 0.15); }
  sheet(clark, zLine(zR, on(S_CW)), zLine(zR, on(S_WI)), 0, 16); sheet(clark, zLine(zR, on(S_EI)), zLine(zR, on(S_CE)), 0, 16);
  for (const [z, a, b] of [[cuts(17.6, S_CUT, S_OW, S_OE, CLARK_S_BLOCK), S_OW, S_OE], [zR, S_OW, S_WI], [zR, S_EI, S_OE]]) ribbon(conc, secs(z, on(a), on(b)), { top: false, caps: false, lower: 0.03 });
  { const z = [...zB, ...zR.slice(1)]; wall(par, zLine(z, (v) => interp(S_OW, v) - 0.03), 0.95, -0.35); wall(par, zLine(z, (v) => interp(S_OE, v) + 0.03), 0.95, 0.35);
    wall(par, zLine(zR, on(S_WI)), 0.95, 0.3); wall(par, zLine(zR, on(S_EI)), 0.95, -0.3); }
  { const [xa, xb] = [interp(S_WI, S_CUT), interp(S_EI, S_CUT)], y = H(354, S_CUT);
    quad(conc, [xa, 4.1, S_CUT], [xb, 4.1, S_CUT], [xb, y - 0.03, S_CUT], [xa, y - 0.03, S_CUT]); box(par, xa, xb, y - 0.02, y + 0.95, S_CUT - 0.35, S_CUT + 0.05);
    mouth(xa, xb, S_CUT, -1, 14, 4.1);
    const zl = [S_CUT - 14, ...zR]; sheet(clark, zLine(zl, on(S_WI)), zLine(zl, on(S_EI)), 0, 16, HL);
    const mid = (a) => zLine(zR.filter((z) => z < 246), (z) => lerp(interp(S_WI, z), interp(S_EI, z), a));
    trench(zLine(zR.filter((z) => z < 226), on(S_WI)), -1, (p) => H(346, p[1])); trench(zLine(zR.filter((z) => z < 226), on(S_EI)), 1, (p) => H(368, p[1]));
    dashes(mark, mid(0.35), 3, 8.5, 0.14, HL); line(yellow, mid(0.63), 0.14, HL); tread(mid(0.2), HL); tread(mid(0.5), HL); tread(mid(0.8), HL); }
  // the two planted islands: a concrete curb, mulch, green groundcover and dark red shrubs
  const island = (poly, seed, n, reds2) => {
    face(par, ringOf(poly), 0, 0.42); const inn = inset(poly, 0.28), r = ringOf(poly), q = ringOf(inn);
    for (let i = 0; i < r.length - 1; i++) quad(par, at3(r[i], 0.42), at3(r[i + 1], 0.42), at3(q[i + 1], 0.42), at3(q[i], 0.42));
    plate(mulch, inn, 0.36);
    const zz = inn.map((p) => p[1]), z0 = Math.min(...zz), z1 = Math.max(...zz), span = (z) => { const xs = []; for (let i = 0; i < inn.length; i++) { const p = inn[i], k = inn[(i + 1) % inn.length]; if ((p[1] > z) !== (k[1] > z)) xs.push(lerp(p[0], k[0], (z - p[1]) / (k[1] - p[1]))); } return xs.sort((a, b) => a - b); };
    for (let i = 0; i < n; i++) { const z = lerp(z0 + 0.6, z1 - 0.6, Math.sqrt(seeded(seed + i)) * (seed > 50 ? 1 : 0) + seeded(seed + i) * (seed > 50 ? 0 : 1)), [a, c] = span(z); if (!(c - a > 0.9)) continue;
      const e = seeded(seed + i * 3 + 1), t = e < 0.36 ? e * 0.6 : e < 0.72 ? 1 - (e - 0.36) * 0.6 : e, x = lerp(a + 0.45, c - 0.45, t); coverAt.push([x, H(x, z) + 0.42, z, 0.55 + seeded(i + seed) * 0.4]); }
    for (const [x, z] of reds2) for (let k = 0; k < 7; k++) shrubAt.push([x + (seeded(z + k) - 0.5) * 1.5, H(x, z) + 0.62, z + (seeded(z + k + 9) - 0.5) * 3.4, 0.62 + seeded(k + z) * 0.3]);
  };
  const I1 = [[349.3, 23.3], [352.2, 23.3], [352.6, 34], [352.9, 48], [352.9, 66], [352.2, 74.5], [348.6, 74.5], [347.3, 56], [346.8, 35]], I2 = [[348.3, 104], [349.6, 104], [353.6, 118], [359.6, 142], [348.4, 142], [347.8, 122], [347.7, 110]];
  island(I1, 1, 260, [[349.7, 37], [349.4, 50], [350.7, 61]]); island(I2, 60, 330, [[349.7, 120], [352.6, 126.5], [352.2, 138.5], [355.2, 138.3]]);
  // its paint
  line(mark, [[355.8, 12], [355.8, 45]], 0.14); line(mark, [[359.3, 12], [359.3, 45]], 0.14); dashes(mark, [[360, 47], [360.3, 74]], 1.2, 5); dashes(mark, [[362, 78], [362.4, 140]], 1.6, 6);
  for (const [x, t] of [[354, -1], [357.6, 0], [361.1, 1]]) { arrow(x, 33.5, "n", t); word("ONLY", x, 40.5, "n"); }
  arrow(344.9, 88.5, "s"); crossEW(344.2, 363, 75.3, 1.9); bar(343.3, 346.6, 73.3, 73.8); bar(354.6, 362.6, 104, 104.5);
  line(yellow, [[351.9, 21.8], [351.8, 11.8], [351.1, 10.9], [350, 10.8], [348.8, 12.4], [347.6, 16.2], [346.6, 22], [346.2, 35], [346.6, 56], [347.3, 77], [347.2, 104], [347.2, 122], [347.9, S_CUT]], 0.14);
  line(yellow, [[353.4, 75], [353.5, 93], [354.3, 100], [357.6, 122], [360.4, 139]], 0.14); line(joint, [[349.8, 77.5], [349.8, 103.8]], 0.12);
  for (const [z, x0, x1] of [[14.6, 348.4, 351.6], [20, 347, 351.8]]) line(yellow, [[x0, z + 1.6], [x1, z - 0.6]], 0.26);
  for (let z = 80; z < 103; z += 5.8) { line(yellow, [[347.5, z + 1.3], [349.6, z - 0.9]], 0.26); line(yellow, [[350.1, z + 2], [interp([[75, 353.3], [93, 353.4], [103, 354.7]], z), z - 1.2]], 0.26); }
  for (let z = 107.5; z < 138; z += 6) { const a = interp([[104, 350], [118, 354], [142, 360]], z + 1.5), c = interp([[100, 354.3], [122, 357.6], [139, 360.4]], z - 1); if (c - a > 0.6) line(yellow, [[a, z + 1.5], [c, z - 1]], 0.26); }
  tread([[344.2, 20], [344.7, 60], [344.7, 100], [345.3, S_CUT]]); for (const x of [354, 357.6, 361.1]) tread([[x, 13], [x + 0.2, 72]]); tread([[357.5, 79], [359.2, 104], [361.4, 124], [362.6, S_CUT]]);
  tread(zLine(zR, (z) => lerp(interp(S_CW, z), interp(S_WI, z), 0.45))); tread(zLine(zR, (z) => lerp(interp(S_EI, z), interp(S_CE, z), 0.55)));
  line(joint, [[341.7, 21.3], [362.6, 21.3]], 0.14); for (const z of [188.5, 208]) { line(joint, [[interp(S_CW, z), z], [interp(S_WI, z) - 0.3, z]], 0.12); line(joint, [[interp(S_EI, z) + 0.3, z], [interp(S_CE, z), z]], 0.12); }

  // ----- Clark St north: the southbound ramp along Target, an open slot, the northbound bridge, a second slot -----
  { const q = [339, 345, 350, 354, 358, 363.4]; sheet(clark, xLine(q, cnAt), xLine(q, () => -29.5), 0, 16); sheet(clark, xLine(q, () => -29.5), xLine(q, () => N_CUT), 0, 16); sheet(clark, xLine([363.4, 366.4, 369.5], cnAt), xLine([363.4, 366.4, 369.5], znAt), 0, 16);
    sheet(clark, xLine([JW, 336.5, 339], cnAt), xLine([JW, 336.5, 339], () => TARGET_Z), -0.01, 16);
    ribbon(conc, secs([N_CUT, -31, -27.5, -24.2], () => 338.95, () => 363.4), { top: false, caps: false, lower: 0.03 }); }
  const zW1 = cuts(-61.99, N_CUT, N_WE, CLARK_N_WEST), zW2 = cuts(-208, -62.01, N_WE, N_WW.slice(1, 4), CLARK_N_WEST), zBr = cuts(-118.3, N_CUT, N_BW, N_BE, CLARK_N_BRIDGE), zF = cuts(-208, -118.3, N_BW, N_BE, CLARK_N_RAMP), zL = cuts(-208, N_CUT, N_WE, N_BW, N_BE, N_EE);
  const curbW = (z) => (z < -124 ? 338.3 : 338.6);
  sheet(clark, zLine(zW1, 338.95), zLine(zW1, on(N_WE)), 0, 16); sheet(clark, zLine(zW2, curbW), zLine(zW2, on(N_WE)), 0, 16); sheet(walk, zLine(zW2, on(N_WW)), zLine(zW2, curbW), 0.15); face(walk, zLine(zW2, curbW), 0, 0.15);
  ribbon(conc, secs(zW1, () => 338.95, on(N_WE)), { top: false, caps: false, lower: 0.03 }); ribbon(conc, secs(zW2, on(N_WW), on(N_WE)), { top: false, lower: 0.03 });
  sheet(clark, zLine(zBr, on(N_BW)), zLine(zBr, on(N_BE)), 0, 16); sheet(clark, zLine(zF, on(N_BW)), zLine(zF, on(N_BE)), 0, 16);
  const brS = secs(zBr, on(N_BW), on(N_BE)); ribbon(slab, brS.map((q) => ({ ...q, bot: q.top - 0.45 })), { top: false, bottom: true, caps: false, lower: 0.03 });
  ribbon(girder, secs(zBr, (z) => interp(N_BW, z) + 0.8, (z) => interp(N_BE, z) - 0.8).map((q) => ({ ...q, top: q.top - 0.45, bot: q.top - 1.65 })), { top: false, bottom: true, caps: false });
  ribbon(conc, secs(zF, on(N_BW), on(N_BE)), { top: false, lower: 0.03 });
  const zAw = [...zW2, ...zW1.slice(1)].filter((z) => z >= -196);
  wall(par, zLine(zAw, on(N_WE)), 0.95, 0.3); { const zf = zF.filter((z) => z >= -196); wall(par, zLine(zf, on(N_BW)), 0.95, -0.3); wall(par, zLine(zf, on(N_BE)), 0.95, 0.3); wall(par, zLine(zBr, (z) => interp(N_BW, z) - 0.05), 0.95, -0.35, -0.5); wall(par, zLine(zBr, (z) => interp(N_BE, z) + 0.05), 0.95, 0.35, -0.5); }
  for (const z of [-56, -77, -98]) bentAt([interp(N_BW, z) + 0.8, z], [interp(N_BE, z) - 0.8, z], H(354, z) - 0.45, 1.5, BASE, 2);
  { const top = 4.6, xa = 346.4, xb = 362.6, y = 6.57; mouth(xa, xb, N_CUT, 1, 9.6, top);
    quad(conc, [xa, top, N_CUT], [xb, top, N_CUT], [xb, y, N_CUT], [xa, y, N_CUT]); quad(conc, [xb, BASE, N_CUT], [363.4, BASE, N_CUT], [363.4, y, N_CUT], [xb, y, N_CUT]);
    box(par, 346.65, 349.6, 6.62, 7.55, N_CUT, N_CUT + 0.35); box(par, 358.7, 363.0, 6.77, 7.55, N_CUT, N_CUT + 0.35);
    const h = HL, zM = [N_CUT, -25.4]; sheet(clark, zLine(zM, xa), zLine(zM, xb), 0, 16, h);
    const zb = zL.filter((z) => z >= -118.3), zf = [...zL.filter((z) => z < -118.3), -118.3]; if (!zb.includes(-118.3)) zb.unshift(-118.3);
    sheet(clark, zLine(zb, on(N_WE)), zLine(zb, on(N_EE)), 0, 16, h); sheet(clark, zLine(zf, on(N_WE)), zLine(zf, on(N_BW)), 0, 16, h); sheet(clark, zLine(zf, on(N_BE)), zLine(zf, on(N_EE)), 0, 16, h);
    trench(zLine(zL.filter((z) => z > -160), on(N_WE)), 1, (p) => H(343, p[1]));
    wall(par, zLine(zL, (z) => interp(N_EE, z)), 1.1, 0.3, -0.34, h);
    dashes(mark, zLine(zL.filter((z) => z < -50), (z) => lerp(interp(N_WE, z), interp(N_BW, z), 0.55)), 3, 8.5, 0.14, h);
    for (const a of [0.28, 0.8]) tread(zLine(zL.filter((z) => z < -50), (z) => lerp(interp(N_WE, z), interp(N_BW, z), a)), h); }
  // its paint
  line(mark, [[342.8, -26.5], [342.9, -56]], 0.14); arrow(344.4, -46, "s", -1); word("ONLY", 344.2, -53, "s"); dashes(mark, zLine(zW2.filter((z) => z < -64), (z) => (curbW(z) + interp(N_WE, z)) / 2 + 0.6), 1.6, 6);
  line(yellow, [[352.9, -35], [351.5, -30], [349.8, -26.4], [348.6, -25.4], [347.2, -25.4], [346.4, -26.4], [346.2, -31], [346.4, -34.8]], 0.14); line(yellow, [[352.9, -35], [353.3, -45]], 0.14);
  for (const p of [[[346.6, -26.6], [351.4, -31]], [[346.5, -31.5], [349.2, -34.2]], [[350.4, -35.8], [352.8, -38]], [[352, -42], [353.1, -43]]]) line(yellow, p, 0.28);
  tread([[341.2, -28], [341, -62]]); tread([[344.6, -28], [343.8, -62]]); tread(zLine(zW2, (z) => (curbW(z) + interp(N_WE, z)) / 2)); tread([[355.6, -36], [355.8, -48], [355.1, -90], [353.9, -130], [352, -200]]);
  line(joint, [[339.2, -34.9], [346.2, -34.9]], 0.14); line(joint, [[350.1, -34.9], [358, -34.9]], 0.14); line(joint, [[351.7, -118.3], [356.7, -118.3]], 0.14);
  // twin-arm lamps on the trench walls, single ones on the east sidewalk
  if (lamps) {
    for (const [x, z, a] of [[349.25, 163, 0], [351.55, 199.5, 0], [354.4, 239.5, 0], [360.3, 159, 0], [362.8, 202, 0], [365.2, 240, 0], [342.95, -109, 0], [345.2, -71, 0], [357.1, -109.5, 0], [357.55, -71, 0], [342.1, -143, 0], [356.4, -143, 0]]) twinAt.push([x, H(x < 348.5 || z > 0 ? (z > 0 ? x : 343) : 354, z) + 0.9, z, a]);
    for (const z of [45, 108]) lampAt.push([interp(S_CE, z) + 0.7, H(364, z) + 0.13, z, Math.PI]);
  }

  if (previewWater) quad(bat("water"), [X_PIER_W1, waterY + 0.02, -170], [X_PIER_E0, waterY + 0.02, -170], [X_PIER_E0, waterY + 0.02, 170], [X_PIER_W1, waterY + 0.02, 170]);

  // ---------- materials (matte: roughness >= 0.5, metalness <= 0.2), one mesh each ----------
  const canvasTex = (draw) => {
    const W = 1024, H = 128, c = document.createElement("canvas"); c.width = W; c.height = H; draw(c.getContext("2d"), W, H);
    const t = new THREE.CanvasTexture(c); t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const noise = (g, W, H, n, a, seed) => { for (let i = 0; i < n; i++) { const v = seeded(seed + i), r = 3 + seeded(seed + i * 2 + 1) ** 2 * 40; g.fillStyle = v > 0.5 ? `rgba(255,255,255,${a * seeded(i + 3)})` : `rgba(40,38,34,${a * seeded(i + 5)})`; g.beginPath(); g.ellipse(seeded(seed + i * 5 + 2) * W, seeded(seed + i * 7 + 3) * H, r, r * (0.3 + seeded(i) * 0.7), v * 3, 0, 7); g.fill(); } };
  const square = (draw) => { const t = canvasTex((g) => { const c = g.canvas; c.width = c.height = 512; draw(g, 512, 512); }); t.wrapS = THREE.RepeatWrapping; return t; };
  const slabTex = square((g, W, H) => {                    // weathered concrete, 16 m a tile, joints every 4 m
    g.fillStyle = "#f1f0ed"; g.fillRect(0, 0, W, H); noise(g, W, H, 900, 0.022, 1); g.fillStyle = "rgba(60,58,54,0.2)"; for (let k = 0; k < 4; k++) { g.fillRect(k * W / 4, 0, 1.5, H); g.fillRect(0, k * H / 4, W, 1.5); }
  });
  const brickTex = square((g, W, H) => {                   // red brick in a two-tone checker, 4 m a tile of 2 m squares (2025 orthophoto; commons-12)
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#a5705f" : "#b58775"; g.fillRect(i * W / 2, j * H / 2, W / 2, H / 2); }
    for (let r = 0; r < 40; r++) for (let c = 0; c < 20; c++) { const v = seeded(r * 31 + c); g.fillStyle = v > 0.5 ? `rgba(255,235,220,${(v - 0.5) * 0.2})` : `rgba(50,20,15,${(0.5 - v) * 0.24})`; g.fillRect(c * W / 20 + (r % 2) * W / 40, r * H / 40, W / 20 - 1, H / 40 - 1); }
    noise(g, W, H, 60, 0.07, 400);
  });
  const ribTex = square((g, W, H) => {                     // ribbed concrete with water stains, 4 m a tile (commons-07)
    g.fillStyle = "#a59f92"; g.fillRect(0, 0, W, H);
    for (let k = 0; k < 8; k++) { g.fillStyle = "rgba(45,42,36,0.5)"; g.fillRect(0, k * H / 8, W, 7); g.fillStyle = "rgba(255,250,238,0.22)"; g.fillRect(0, k * H / 8 + 7, W, 5); }
    for (let k = 0; k < 26; k++) { g.fillStyle = `rgba(48,42,34,${0.05 + seeded(k) * 0.12})`; g.fillRect(seeded(k + 40) * W, 0, 4 + seeded(k + 80) * 22, H); }
  });
  const M = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, side: THREE.DoubleSide, ...extra });
  const MATS = { paving: M(0xa9a79d, { map: slabTex }), clark: M(0xafb0ac, { map: slabTex }), brick: M(0xffffff, { map: brickTex }), ribbed: M(0xffffff, { map: ribTex }), tire: M(0x9b9c99), joint: M(0x55534e), yellow: M(0xdcae3c), ramp: M(0x9c4a3e), mulch: M(0x5e4433), green: M(0x35c98a, { emissive: 0x1f9a62 }), red: M(0xe0402c, { emissive: 0xa8261a }), concrete: M(0xa9a59c), stone: M(0xcfc8b6), steel: M(0x2b2a2c, { roughness: 0.7, metalness: 0.15 }), girder: M(0x4d5a55, { roughness: 0.75, metalness: 0.1 }),
    slab: M(0x9a968e), parapet: M(0xc9c4b8), sidewalk: M(0xb8b5ad), asphalt: M(0x4b4c4f), portal: M(0x141416), marking: M(0xe9e7e0), bent: M(0x8f8b83), glass: M(0x27333a, { roughness: 0.5, metalness: 0.1 }),
    roof: M(0x7f8a80), fender: M(0xd9b21f), water: M(0x4a6f7a, { roughness: 0.5 }) };
  let triangles = 0; const used = new Set();
  for (const [name, b] of Object.entries(B)) {
    if (!b.pos.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
    if (b.uv.length) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    g.computeVertexNormals(); const m = new THREE.Mesh(g, MATS[name]); m.name = name; group.add(m); triangles += b.pos.length / 9; used.add(MATS[name]);
  }
  const instanced = (name, parts, mat, list, place) => {
    if (!list.length) return;
    const t = { pos: [], uv: [] }; parts(t);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(t.pos, 3)); g.computeVertexNormals();
    const im = new THREE.InstancedMesh(g, mat, list.length), m4 = new THREE.Matrix4(); im.name = name;
    list.forEach((p, i) => { place(m4, p); im.setMatrixAt(i, m4); }); im.instanceMatrix.needsUpdate = true; group.add(im); triangles += t.pos.length / 9 * list.length; used.add(mat);
  };
  const at = (m4, p) => m4.makeTranslation(p[0], p[1], p[2]);
  const LAMP = M(0x202224, { roughness: 0.65, metalness: 0.15 }), turned = (m4, p) => { m4.makeRotationY(p[3]); m4.setPosition(p[0], p[1], p[2]); }, sized = (m4, p) => { m4.makeRotationY(p[0] * 7 + p[2] * 3).scale(new THREE.Vector3(p[3], p[3] * 0.42, p[3])); m4.setPosition(p[0], p[1], p[2]); };
  // a black fluted pole with a flared base, a curved arm to local +x and a bell-shaped head (commons-12)
  const pole = (t) => { cyl(t, 0, 0, 0, 0.35, 0.34, 0.3, 8); cyl(t, 0, 0, 0.35, 1.2, 0.27, 0.17, 8); cyl(t, 0, 0, 1.2, 8, 0.12, 0.085, 8); cyl(t, 0, 0, 8, 8.4, 0.09, 0.02, 6); };
  const arm = (t, d) => { const P = [[0.05, 7.4], [0.7, 8.25], [1.5, 8.6], [2.3, 8.45], [2.6, 8.15]]; for (let i = 0; i < 4; i++) beam(t, [P[i][0] * d, P[i][1], 0], [P[i + 1][0] * d, P[i + 1][1], 0], 0.09, 0.09); cyl(t, 2.6 * d, 0, 7.45, 7.7, 0.34, 0.24, 8); cyl(t, 2.6 * d, 0, 7.7, 8.15, 0.2, 0.07, 8); };
  if (lamps) { instanced("lamps", (t) => { pole(t); arm(t, 1); }, LAMP, lampAt.map((p) => [p[0], p[1], p[2], -p[3]]), turned); instanced("twin-lamps", (t) => { pole(t); arm(t, 1); arm(t, -1); }, LAMP, twinAt, turned); }
  const LIME = M(0xd8d2c2), GLOBE = M(0xf2efe4, { roughness: 0.5 }), frustum = (t, y0, y1, r0, r1) => addGeo(t, new THREE.CylinderGeometry(r1 * Math.SQRT2, r0 * Math.SQRT2, y1 - y0, 4, 1, false, Math.PI / 4), 0, (y0 + y1) / 2, 0);
  instanced("obelisks", (t) => { frustum(t, 0, 1.25, 0.5, 0.5); frustum(t, 1.25, 1.4, 0.56, 0.5); frustum(t, 1.4, 4.1, 0.4, 0.24); frustum(t, 4.1, 4.3, 0.34, 0.34); }, LIME, obeliskAt, at);
  instanced("posts", (t) => { frustum(t, 0, 1.25, 0.32, 0.32); frustum(t, 1.25, 1.4, 0.38, 0.3); frustum(t, 1.4, 1.9, 0.2, 0.16); }, LIME, postAt, at);
  instanced("globes", (t) => addGeo(t, new THREE.SphereGeometry(0.27, 7, 4), 0, 0.24, 0), GLOBE, [...obeliskAt.map((p) => [p[0], p[1] + 4.3, p[2]]), ...postAt.map((p) => [p[0], p[1] + 1.9, p[2]])], at);
  instanced("groundcover", (t) => addGeo(t, new THREE.ConeGeometry(1, 1, 7, 1, true), 0, 0.3, 0), M(0x4c7a35), coverAt, sized);
  instanced("shrubs", (t) => addGeo(t, new THREE.IcosahedronGeometry(1, 0), 0, 0, 0), M(0x5a2430), shrubAt, (m4, p) => { m4.makeScale(p[3], p[3] * 0.95, p[3]); m4.setPosition(p[0], p[1], p[2]); });
  instanced("tunnel-lights", (t) => box(t, -0.12, 0.12, -0.06, 0.06, -0.3, 0.3), M(0xffd9a0, { emissive: 0xffa53a, emissiveIntensity: 1.4 }), glowAt, at);
  instanced("pilasters", (t) => box(t, -0.35, 0.35, -0.5, 0.5, -0.14, 0.14), MATS.parapet, pilasterAt, (m4, p) => { m4.makeScale(1, p[3], 1); m4.setPosition(p[0], p[1], p[2]); });
  group.userData.counts = { triangles: Math.round(triangles), materials: used.size, meshes: group.children.length };
  return group;
}
