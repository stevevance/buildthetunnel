// Howard/Clark: the CrossTowner's proposed X1 stop on the UP North line at Howard St, the Chicago-Evanston city line, the
// one after Rogers Park. For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like
// salt-shed.js. The station doesn't exist and has no plans or renderings: everything but the setting is assumed.
//
// The setting, measured:
//   - The line: OpenStreetMap (November 2026), "UP Kenosha Subdivision", two main tracks: the west one ways 59234120,
//     59234123 (the bridge over Howard St, bridge=viaduct) and 59234124; the east one 59233912, 59233938 (bridge) and
//     59233936. Dead straight here, bearing 350.3 degrees (9.7 west of north), the tracks 4.0 m apart centre to centre.
//     The CrossTowner GTFS's stop (analysis/crosstowner_xroutes_gtfs/stops.txt, howard-clark-1b2e) is at 42.019245,
//     -87.676962: 19 m south of Howard's centreline, 8 m west of the west track.
//   - Heights: Cook County's 2022 LiDAR (ISGS, IL_Cook_DTM_2022 and IL_Cook_DSM_2022, US survey feet x 0.3048006096).
//     y = 0 is Howard St under the bridge (183.85 m NAVD88). Along the line, 2 m steps, 2.0 m east of the west track:
//     the bed 188.85-188.95 m for 200 m either side (5.0-5.1 m up), Howard St 183.79-183.95 under it; the DSM on the
//     deck 188.85-189.0 (the rails: 5.15 m, RAIL). Across the line (square to it, 30 m and 60 m south of Howard and 40 m
//     north): a flat top from 6.5 m west of the middle to 4.4 m east, then earth slopes, trees on them in the DSM: to
//     the ground 17 m out on the west (183.0-183.4 m, so 5.6-6.2 m of fill) and 16-20 m out on the east, over a bench at
//     187 m (184.4-185.0 m, 4.2-4.5 m of fill). Along Howard (0.5 m steps): the street climbs eastward, 183.0 m at
//     Wolcott, 183.8-183.9 under the bridge, 184.9 at Clark/Chicago (47 m east of the line), 182.0 at Paulina. The deck
//     in the DSM: 11.9 m wide on Howard's centreline (from 7.3 m west of the middle to 4.4 m east), and 18.3 m long
//     along the line (42.019335-42.0195, as OSM has it), so the abutments are 18 m apart, square to Howard (a 9.7 degree
//     skew). The ground round it: the DTM on a 4 m grid (GRID, decimetres above y = 0), the fill taken out and the
//     ground either side of it run across.
//   - Streets: OpenStreetMap (ROADS: Howard St, Clark St, Chicago Ave, Birchwood, Wolcott, Clyde, Brummel, Paulina...).
//     The Clark/Chicago Ave junction is on Howard 47 m east of the line; the CTA's Howard station (Red, Purple, Yellow)
//     is 350 m east (its platforms, OSM ways 33805286 and 191733576, at -87.6736).
//   Not measured: the bridge's underside, so its clearance. The LiDAR sees only the deck's top, 5.1 m over the street;
//   assumed a ballasted deck-girder span 1.15 m deep from rail to soffit, leaving 4.0 m (13 ft 1 in) under it (SOFFIT).
//   No posted clearance seen (no allowed photo of the bridge was found).
//
// The station, assumed (no Metra, City, Evanston or CTA study of an infill stop here was found):
//   - Two side platforms flanking the tracks, 106 m long (PS0-PS1, the film's 105.7 m), from 11 m south of Howard's
//     centreline (just clear of the south abutment) south, so they abut Howard and the entrances come down onto its
//     south sidewalk. 4.95 m wide, their edges 1.65 m from each track (3.65 m from the middle, POUT 8.6 m), 1.10 m over
//     the rail for level boarding: the film's openStation dimensions. The fill widened for them between concrete
//     retaining walls, a 1.15 m parapet on top with the CrossTowner-teal band, a yellow tactile edge.
//   - On each side at the north end, an entrance to Howard St: a glass elevator tower (2.6 x 2.6 m) beside the
//     platform's north end, its upper door onto the platform and its lower door facing Howard's sidewalk; and an open
//     stair outside the retaining wall, 2.0 m wide, from a landing off the platform 31-33 m south of Howard down two
//     flights of 18 risers (a mid landing) toward Howard, ending 20 m south of it, with a paved walk on to the sidewalk.
//     Glass balustrades, steel handrails, concrete columns.
//   - Canopies over the middle 67 m of each platform (as at the film's other new stops: a roof sloping to the back, a
//     teal fascia, posts every 8.4 m, linear lights under it), and under them glass windbreaks: a glazed screen on the
//     parapet and glass wings every other bay, with benches between.
//   - Station names in the film's CrossTowner style (stationName in cab-ride.js: white Helvetica bold on #0B7285): along
//     the back of each platform facing the track, one hung for arriving trains, on the elevator towers facing Howard,
//     and on both faces of the bridge over Howard. A green exit sign and a CTA sign on each platform, and a pylon at
//     each entrance on Howard pointing east to the CTA's Howard station ("Red, Purple, Yellow Lines, 350 m, 5 min").
//   - Left out: fare machines, lighting columns, people, trees on the slopes, the Birchwood Ave bridge 170 m south.
//
// Sources: OpenStreetMap contributors (ODbL), via Overpass; ISGS / Cook County 2022 LiDAR (public); the CrossTowner GTFS
// (this repo). model-library/howard-clark/howard-clark.md.
//
//   import * as THREE from "three";
//   import { buildHowardClark, howardClarkSite } from "./howard-clark.js";
//   scene.add(buildHowardClark({ THREE }));                        // the station with its setting: terrain, fill, tracks, bridge, streets
//   scene.add(buildHowardClark({ THREE, film: true, railY: 5.0 })); // only the station, for a scene that draws its own line and ground
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront): x = (lon - lon0) 111320 cos(lat0), z = (lat0 - lat) 111070. Pass { origin: HOWARD_CLARK_CENTRE } to
// have the bridge's middle at (0, 0, 0). It needs a browser (or another DOM with <canvas>): the signs are canvas textures.
// Static parts are merged into one mesh per material.
export const HOWARD_CLARK_CENTRE = [-87.6768795, 42.019417];   // the line's middle (between the tracks) on Howard St's centreline
const FILM_ORIGIN = [-87.620063, 41.863968];
const BEAR = 9.7 * Math.PI / 180;                                  // the line runs 9.7 degrees west of north
const A = [-Math.sin(BEAR), -Math.cos(BEAR)], E = [Math.cos(BEAR), -Math.sin(BEAR)];   // along it (north) and across (east), as [x, z]
const RAIL = 5.15, BED = 4.95, PU = 1.10, TR = 2.0, PIN0 = 3.65, POUT = 8.6, PAR = 1.15;
const PS0 = -117, PS1 = -11;                                       // the platforms, metres along the line from Howard's centreline (+ north)
const CAN0 = -82, CAN1 = -15, POSTS = 8.375;                       // the canopies
const LAND = [-33, -31], STAIR_T = [11.8, 13.8];                   // the stair's top landing (along) and the stair (across)
const LIFT_S = [-14.2, -11.6], LIFT_T = [8.9, 11.5];               // the elevator tower
const DECK = [-7.3, 4.4], SOFFIT = 4.0, ABUT = 9.0;                // the bridge: its width (across), underside, abutments (world z = +-9)
const TOP = [-6.5, 4.4], TOE = [-17, 16], GW = -0.7, GE = 0.8;     // the fill: its top, its toes, the ground at them
const SPAN = [-175, 100];                                          // how much of the line is drawn
const sSouth = (t) => -(ABUT + 0.1685 * t) / 0.9857, sNorth = (t) => (ABUT - 0.1685 * t) / 0.9857;   // the abutments' faces, along, at t across
const GRID = "-11,-12,-13,-14,-13,-13,-15,-14,-14,-13,-12,-11,-10,-11,-11,-10,-10,-10,-9,-8,-9,-8,-5,-3,-1,1,4,6,8,10,12,15,13,12,11,9,8,10,9,10,21,21,21,21,21,20,20,21,20,21,20,20,20,21,21,21,20,21,21,21,21,-11,-12,-13,-14,-13,-13,-15,-14,-14,-13,-13,-11,-10,-10,-10,-10,-10,-10,-9,-7,-8,-8,-6,-3,-1,1,3,5,7,9,11,13,13,13,11,10,8,9,9,10,21,20,21,20,20,21,21,21,21,21,20,20,21,21,21,21,21,21,21,21,21,-11,-11,-12,-14,-14,-13,-15,-14,-14,-13,-12,-11,-10,-9,-10,-11,-9,-10,-9,-10,-9,-8,-6,-4,-2,0,2,4,6,9,11,13,14,13,11,10,8,9,9,10,17,21,21,21,21,21,21,21,22,21,21,20,21,20,21,21,20,21,21,21,20,-12,-12,-12,-12,-14,-13,-15,-13,-14,-13,-12,-10,-10,-10,-11,-11,-11,-10,-10,-11,-11,-9,-7,-5,-3,0,2,4,6,8,10,12,13,12,12,9,8,9,10,8,9,21,21,21,21,21,21,20,20,21,21,21,21,21,21,20,21,20,20,20,20,-12,-12,-13,-13,-13,-13,-14,-12,-13,-13,-12,-11,-10,-10,-10,-10,-10,-10,-10,-10,-9,-9,-7,-5,-3,-1,1,3,5,7,9,11,12,11,12,10,9,9,10,8,9,21,21,21,20,22,21,20,20,20,21,20,20,21,21,21,21,21,20,20,20,-12,-12,-13,-13,-12,-12,-13,-13,-13,-13,-12,-10,-10,-8,-7,-7,-7,-7,-7,-8,-9,-9,-7,-5,-3,-1,1,3,5,6,8,10,11,10,11,10,8,9,10,8,10,21,21,21,21,21,21,21,21,21,21,20,21,21,21,20,20,21,20,21,21,-11,-11,-11,-11,-12,-12,-15,-13,-13,-13,-12,-10,-9,-5,-5,-5,-5,-4,-5,-5,-7,-8,-7,-5,-4,-2,0,2,4,5,7,9,11,10,10,10,9,8,10,9,9,21,21,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,20,20,-12,-11,-11,-12,-12,-12,-13,-12,-12,-12,-12,-12,-11,-5,-5,-5,-5,-5,-4,-5,-6,-8,-8,-6,-4,-2,-1,1,3,5,6,8,10,9,10,10,9,7,9,9,9,21,20,20,20,20,20,20,21,21,21,20,21,21,21,21,21,21,20,21,20,-11,-11,-11,-11,-11,-12,-13,-12,-12,-12,-11,-11,-11,-5,-5,-5,-5,-5,-5,-4,-6,-8,-8,-6,-4,-3,-1,1,2,4,6,7,9,9,10,9,9,7,9,9,8,11,20,20,20,20,20,19,19,20,21,21,21,21,21,21,21,21,21,21,20,-11,-12,-12,-11,-11,-12,-13,-12,-12,-12,-11,-8,-9,-8,-6,-6,-6,-6,-6,-6,-7,-7,-8,-6,-5,-3,-1,1,2,4,6,7,9,9,10,9,9,7,8,9,7,10,21,20,21,21,20,19,19,19,19,20,21,21,21,21,21,21,21,21,20,-12,-13,-12,-11,-11,-12,-13,-12,-12,-12,-11,-9,-10,-10,-8,-8,-8,-8,-8,-8,-8,-8,-8,-6,-5,-3,-1,1,2,4,6,8,9,10,9,9,8,8,8,9,7,9,21,21,21,21,21,20,20,20,20,20,20,20,20,21,21,21,20,20,20,-14,-13,-12,-10,-10,-10,-12,-11,-11,-11,-10,-10,-10,-11,-10,-9,-10,-10,-10,-9,-8,-8,-7,-6,-5,-3,-1,0,2,3,5,6,8,9,8,9,9,8,8,9,8,9,14,20,20,21,21,21,21,21,21,20,20,20,20,21,20,21,21,20,21,-13,-13,-13,-12,-12,-11,-12,-11,-12,-11,-12,-11,-12,-12,-11,-11,-10,-10,-10,-9,-9,-9,-8,-7,-5,-3,-1,0,2,4,5,7,8,10,10,10,8,8,7,9,8,9,9,20,21,21,21,21,21,21,21,21,21,21,21,21,22,21,21,21,21,-12,-12,-11,-10,-11,-11,-12,-11,-12,-11,-9,-10,-10,-9,-9,-8,-8,-8,-8,-8,-7,-7,-6,-5,-3,-2,0,2,3,4,5,7,8,9,9,10,9,8,7,9,9,7,9,17,22,21,21,21,21,21,20,20,21,21,21,21,21,21,21,20,21,-12,-10,-9,-9,-10,-10,-13,-11,-12,-10,-9,-9,-9,-10,-6,-6,-6,-6,-6,-6,-5,-5,-5,-3,-2,-1,1,2,3,4,5,6,7,8,9,9,9,7,7,9,9,7,9,10,21,21,22,21,21,20,21,20,20,20,20,20,21,21,21,21,21,-11,-10,-9,-9,-10,-10,-12,-11,-11,-10,-9,-9,-9,-9,-5,-5,-5,-4,-4,-3,-3,-4,-4,-3,-2,0,1,2,3,4,5,6,8,9,10,9,9,9,7,9,10,8,9,11,11,11,10,11,11,13,14,-7,-6,-4,-6,-3,17,21,21,21,21,-11,-10,-10,-10,-10,-10,-12,-11,-10,-9,-9,-9,-9,-9,-4,-5,-2,-3,-4,-3,-3,-4,-3,-3,-1,0,1,2,3,5,6,8,10,11,13,11,10,8,7,9,10,9,8,9,8,8,8,7,7,8,5,-12,-12,-11,-9,-9,2,11,15,18,19,-10,-11,-11,-10,-10,-10,-12,-11,-11,-9,-9,-9,-9,-9,-5,-5,-3,-4,-3,-3,-3,-3,-3,-2,-1,0,2,3,5,6,8,10,12,14,15,13,11,8,9,8,10,9,7,9,8,7,7,7,7,7,8,-12,-12,-10,-8,-7,-1,7,12,14,15,-10,-11,-12,-10,-9,-9,-11,-10,-10,-9,-9,-8,-8,-8,-6,-7,-5,-4,-4,-4,-4,-3,-3,-2,-1,0,2,4,5,7,9,10,12,14,16,14,12,10,9,9,10,9,8,9,8,7,7,7,6,7,8,-12,-12,-10,-8,-6,-2,4,8,11,12,-10,-11,-11,-10,-10,-9,-11,-10,-10,-9,-8,-8,-8,-8,-7,-6,-5,-5,-5,-4,-4,-4,-3,-2,-2,0,2,3,5,7,8,10,12,13,15,14,12,11,7,8,10,10,8,9,8,7,8,7,7,7,7,-11,-11,-9,-6,-4,-2,3,6,8,9,-10,-11,-10,-10,-9,-9,-11,-10,-10,-9,-8,-8,-8,-8,-8,-7,-6,-6,-6,-5,-4,-4,-3,-2,-2,0,2,3,5,7,8,10,11,13,14,14,12,11,9,8,9,10,8,9,9,8,8,8,8,6,2,-10,-10,-6,-4,-2,0,1,4,5,6,-10,-10,-10,-10,-9,-8,-10,-10,-9,-9,-8,-8,-8,-8,-8,-8,-8,-7,-6,-6,-5,-4,-3,-2,-2,0,2,4,5,7,8,9,10,12,13,12,11,10,10,8,9,10,9,9,10,9,8,8,7,5,0,-7,-6,-2,0,1,1,-1,2,3,3,-10,-10,-10,-10,-9,-9,-10,-9,-10,-9,-9,-9,-9,-9,-9,-9,-8,-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,7,8,8,8,8,9,7,9,9,10,9,8,9,8,8,8,7,6,2,2,3,4,3,3,0,0,0,2,1,-11,-11,-10,-10,-10,-9,-9,-9,-9,-10,-10,-10,-10,-10,-10,-9,-9,-9,-8,-7,-7,-6,-4,-3,-2,-1,0,1,1,3,3,4,4,4,4,4,4,6,8,8,9,10,9,8,8,8,7,7,7,7,6,5,5,5,5,2,0,0,0,-1,-2,-9,-9,-9,-9,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-7,-7,-7,-6,-5,-5,-4,-3,-2,-2,-1,-1,0,0,1,1,0,0,2,3,3,5,6,7,9,10,10,10,9,8,8,8,7,7,6,5,5,5,4,3,2,1,0,-1,-2,-3,-9,-9,-9,-9,-9,-9,-9,-8,-8,-8,-8,-8,-8,-8,-7,-7,-7,-7,-6,-5,-4,-3,-3,-2,-2,-1,-1,-1,0,0,0,0,0,2,3,4,5,7,8,9,10,11,11,11,10,10,9,9,8,8,7,6,5,5,4,3,2,1,0,-1,-2,-11,-11,-12,-11,-11,-11,-12,-11,-10,-11,-10,-10,-10,-9,-8,-8,-8,-9,-8,-7,-7,-5,-5,-4,-3,-2,-1,-1,-1,-1,-1,0,0,2,3,3,4,6,8,9,10,11,11,11,11,10,9,9,8,7,7,6,6,5,4,3,2,1,0,-1,-2,-11,-10,-10,-10,-10,-9,-9,-9,-9,-9,-9,-9,-9,-10,-10,-10,-9,-9,-8,-7,-6,-6,-5,-3,-2,-1,0,0,1,0,0,1,2,2,2,2,3,5,6,7,8,10,11,10,10,8,7,6,6,6,6,4,3,2,2,1,1,0,-1,-2,-3,-11,-10,-9,-9,-9,-9,-8,-8,-8,-8,-8,-8,-8,-8,-10,-11,-8,-7,-7,-5,-4,-6,-5,-3,-2,-1,-1,-1,0,0,0,1,2,2,3,4,5,9,9,9,9,10,11,10,9,8,8,7,7,7,7,6,5,5,3,3,2,4,1,0,0,-11,-10,-9,-9,-10,-10,-8,-9,-9,-8,-8,-8,-9,-7,-11,-11,-9,-8,-6,-5,-4,-6,-6,-5,-4,-2,-2,-1,-1,0,1,2,3,4,5,6,7,8,8,9,11,9,10,10,9,9,8,7,8,7,7,6,5,4,4,4,5,5,4,3,3,-11,-16,-16,-15,-13,-12,-11,-9,-9,-9,-8,-9,-9,-9,-11,-12,-9,-8,-6,-6,-6,-7,-7,-6,-5,-3,-2,-1,-1,0,1,2,3,4,5,6,8,8,9,10,12,8,10,10,10,8,8,8,8,8,7,6,5,5,4,5,6,4,3,3,3,-11,-14,-16,-15,-14,-12,-11,-10,-9,-9,-9,-9,-9,-9,-11,-12,-10,-9,-5,-6,-5,-8,-9,-7,-6,-4,-3,-2,-1,0,1,2,4,5,6,8,9,11,9,11,12,10,9,10,10,8,9,8,8,8,7,6,5,5,5,5,6,4,4,4,3,-11,-13,-15,-15,-14,-13,-12,-10,-9,-9,-10,-9,-10,-9,-12,-12,-10,-8,-6,-6,-8,-8,-8,-7,-6,-5,-3,-2,-1,0,2,3,4,6,7,9,10,13,9,10,9,10,8,10,10,9,9,8,9,8,7,6,6,5,5,5,5,4,4,4,4,-11,-10,-10,-12,-13,-12,-12,-11,-10,-9,-9,-9,-10,-10,-11,-12,-10,-8,-7,-7,-7,-8,-8,-7,-7,-5,-4,-2,-1,0,2,3,5,6,7,8,9,10,13,9,12,11,8,10,10,9,8,9,10,9,8,6,6,6,6,6,5,4,4,4,3,-11,-12,-11,-12,-14,-12,-11,-10,-9,-10,-9,-9,-10,-10,-12,-12,-10,-10,-9,-9,-8,-8,-8,-8,-7,-6,-4,-3,-1,0,1,2,4,5,6,8,9,10,13,10,10,12,9,9,10,9,8,10,10,10,10,9,9,9,9,9,6,5,4,4,3,-11,-15,-15,-15,-14,-13,-12,-11,-11,-10,-9,-10,-11,-10,-12,-12,-11,-10,-10,-10,-9,-9,-9,-8,-7,-7,-4,-3,-2,-1,1,2,3,5,6,8,9,11,12,13,11,11,10,8,10,10,8,8,10,10,10,10,10,9,10,8,5,5,5,4,4,-12,-11,-13,-14,-13,-12,-12,-10,-10,-10,-10,-10,-11,-11,-12,-13,-12,-10,-11,-10,-10,-9,-9,-8,-8,-7,-5,-4,-3,-1,0,2,3,5,7,9,11,13,11,10,10,11,9,7,10,10,8,8,9,10,10,10,10,10,10,9,5,5,5,4,4,-11,-11,-11,-12,-12,-11,-10,-10,-10,-10,-10,-9,-11,-11,-12,-13,-12,-11,-11,-11,-10,-9,-9,-9,-8,-8,-6,-5,-3,-1,0,2,4,5,7,9,11,12,11,10,9,8,9,8,9,10,9,7,8,9,9,10,10,10,10,10,6,6,5,5,4,-12,-11,-11,-11,-11,-11,-10,-10,-10,-10,-10,-10,-11,-12,-12,-14,-12,-11,-11,-11,-9,-9,-9,-8,-8,-8,-7,-5,-4,-2,0,2,3,5,6,7,9,10,9,8,7,7,7,8,8,10,9,7,8,9,9,9,9,9,9,10,7,6,5,5,4,-12,-11,-11,-11,-11,-11,-10,-10,-10,-10,-10,-10,-12,-13,-13,-13,-12,-12,-11,-10,-10,-10,-9,-9,-9,-8,-7,-6,-4,-3,-2,0,1,2,4,5,6,7,8,7,7,6,6,8,8,9,10,8,7,8,8,9,9,9,9,9,7,6,5,4,4,-12,-11,-11,-11,-11,-11,-10,-10,-10,-10,-10,-10,-11,-11,-13,-14,-12,-12,-12,-11,-10,-9,-9,-9,-9,-8,-7,-7,-6,-4,-3,-2,0,1,2,4,5,6,7,10,11,10,5,6,9,9,9,8,6,8,8,8,9,9,8,8,7,6,5,4,3,-12,-11,-11,-11,-11,-11,-10,-10,-10,-10,-10,-10,-11,-12,-13,-14,-13,-12,-11,-11,-10,-10,-10,-10,-10,-9,-9,-7,-6,-5,-4,-3,-1,0,2,3,4,6,8,11,12,10,6,6,9,8,9,8,7,8,8,8,9,9,9,9,7,6,5,4,3,-12,-11,-11,-11,-11,-11,-10,-10,-10,-10,-10,-10,-12,-12,-13,-14,-13,-12,-11,-12,-10,-12,-10,-10,-11,-10,-9,-8,-7,-6,-5,-3,-2,0,1,3,4,6,7,10,8,6,6,5,8,8,9,9,7,7,8,8,8,9,9,10,7,6,5,4,3,-12,-11,-11,-11,-11,-11,-10,-10,-10,-10,-10,-10,-12,-11,-13,-14,-11,-12,-10,-12,-11,-11,-10,-11,-11,-11,-9,-8,-9,-7,-5,-4,-2,-1,1,2,4,5,7,7,7,7,6,6,7,8,8,9,8,6,8,8,8,8,9,9,7,6,5,4,3,-12,-11,-11,-11,-11,-11,-10,-10,-10,-10,-11,-11,-12,-13,-14,-14,-13,-12,-12,-12,-12,-12,-11,-11,-11,-11,-10,-10,-9,-7,-5,-4,-2,-1,1,2,4,5,6,7,6,6,6,6,7,8,8,8,8,6,8,8,7,7,8,8,8,6,5,4,3,-12,-11,-11,-11,-11,-11,-10,-10,-10,-11,-11,-12,-12,-12,-14,-15,-13,-12,-10,-10,-10,-10,-10,-10,-10,-10,-9,-9,-8,-6,-5,-4,-2,-1,1,2,3,5,6,7,7,7,7,6,9,8,7,8,8,7,8,8,5,5,5,5,5,7,5,5,4,-13,-12,-12,-12,-12,-13,-10,-10,-11,-11,-12,-11,-12,-12,-14,-15,-13,-12,-10,-9,-9,-10,-10,-10,-10,-10,-9,-8,-7,-6,-5,-4,-2,-1,0,2,3,5,6,7,8,7,8,8,9,10,7,8,8,7,6,6,6,5,5,5,5,5,5,4,4,-13,-12,-12,-12,-10,-11,-11,-12,-12,-12,-12,-10,-12,-12,-13,-15,-12,-12,-10,-9,-9,-10,-10,-10,-10,-10,-10,-9,-7,-7,-6,-4,-3,-1,0,1,3,4,6,7,9,9,9,9,9,9,8,7,8,8,6,7,6,6,6,6,6,6,5,5,4,-13,-13,-13,-13,-13,-12,-12,-12,-12,-12,-12,-12,-13,-13,-13,-14,-13,-12,-10,-8,-9,-10,-10,-11,-11,-10,-10,-9,-8,-8,-6,-5,-3,-2,0,1,3,4,6,7,9,9,9,9,9,9,8,6,8,8,7,6,8,8,8,6,6,6,7,5,4,-13,-12,-12,-12,-12,-12,-12,-11,-12,-11,-10,-11,-13,-13,-13,-14,-13,-12,-10,-9,-9,-10,-11,-11,-11,-11,-11,-10,-9,-8,-7,-5,-4,-2,-1,1,2,4,5,6,7,9,9,9,9,9,8,5,7,8,7,7,8,8,8,8,7,7,6,5,4,-13,-13,-13,-12,-12,-13,-13,-11,-11,-11,-11,-12,-13,-13,-13,-13,-13,-12,-10,-9,-10,-11,-11,-12,-12,-12,-11,-11,-10,-9,-7,-6,-4,-3,-1,0,1,3,4,6,6,9,9,9,9,9,9,7,6,8,7,6,7,8,8,8,8,7,5,5,3,-13,-13,-13,-12,-16,-15,-14,-13,-11,-11,-12,-12,-13,-13,-13,-13,-13,-12,-10,-9,-10,-11,-12,-12,-13,-13,-12,-12,-11,-9,-8,-7,-6,-4,-3,-1,0,2,3,5,6,8,9,9,9,9,8,7,6,7,7,6,7,8,8,8,7,8,5,4,3,-14,-13,-13,-13,-15,-15,-14,-13,-12,-12,-13,-13,-14,-14,-13,-13,-14,-14,-14,-14,-14,-14,-14,-14,-14,-14,-13,-12,-13,-11,-10,-8,-6,-5,-3,-2,0,2,3,5,6,7,9,9,9,8,8,8,5,7,7,6,7,8,8,8,7,8,5,5,3,-13,-12,-12,-14,-14,-13,-14,-13,-12,-12,-11,-11,-14,-13,-14,-14,-13,-14,-15,-14,-14,-14,-15,-15,-14,-14,-14,-13,-12,-11,-10,-8,-7,-5,-4,-2,0,1,3,5,7,7,8,10,9,8,8,9,6,7,7,6,4,8,8,8,8,9,6,5,4,-14,-13,-13,-14,-14,-13,-12,-12,-11,-11,-11,-13,-14,-14,-15,-15,-13,-14,-14,-14,-15,-15,-14,-15,-14,-14,-14,-12,-11,-11,-10,-9,-7,-5,-4,-2,0,1,3,5,7,8,8,8,7,8,7,8,7,6,7,7,5,6,7,8,7,7,6,5,4,-14,-13,-15,-15,-15,-14,-12,-12,-13,-13,-13,-13,-14,-14,-14,-15,-13,-13,-13,-14,-14,-14,-14,-14,-15,-14,-14,-11,-11,-12,-11,-9,-7,-5,-4,-2,0,2,3,5,6,7,7,6,6,7,6,6,8,6,7,7,5,5,7,7,7,7,7,6,5,-14,-13,-13,-14,-14,-13,-13,-14,-14,-14,-14,-15,-14,-14,-14,-16,-13,-13,-12,-11,-12,-12,-14,-14,-15,-15,-14,-11,-11,-11,-10,-9,-7,-5,-3,-2,0,2,3,5,6,7,6,6,6,6,5,5,5,6,6,7,5,3,6,7,8,7,7,5,4,-14,-15,-15,-14,-14,-14,-14,-13,-14,-14,-15,-14,-14,-15,-15,-16,-13,-13,-12,-11,-11,-12,-11,-12,-13,-14,-13,-11,-11,-11,-9,-7,-6,-4,-3,-1,0,2,3,4,5,6,6,5,5,5,6,4,4,7,5,6,5,3,5,7,8,8,6,5,3,-14,-14,-14,-15,-14,-13,-13,-13,-14,-14,-14,-15,-14,-15,-15,-16,-13,-13,-13,-11,-11,-12,-11,-11,-13,-13,-12,-9,-10,-10,-8,-7,-5,-4,-2,-1,0,1,2,3,4,5,5,4,4,4,4,4,3,7,4,6,6,4,5,7,8,8,6,4,2,-15,-14,-14,-14,-14,-15,-13,-14,-14,-15,-14,-15,-15,-15,-16,-17,-14,-13,-13,-12,-12,-11,-11,-11,-11,-13,-11,-8,-8,-9,-7,-6,-5,-4,-3,-1,0,1,2,2,3,4,5,3,3,3,3,5,3,5,4,5,6,5,5,6,8,8,5,4,3,-15,-14,-14,-14,-13,-14,-14,-13,-13,-13,-13,-14,-15,-15,-16,-17,-14,-13,-12,-12,-12,-11,-11,-10,-10,-11,-10,-7,-7,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,4,2,2,2,2,1,1,3,5,4,6,5,3,6,9,8,7,4,4,-15,-14,-15,-14,-14,-14,-14,-13,-13,-13,-14,-15,-15,-16,-16,-17,-14,-13,-12,-12,-11,-11,-11,-10,-10,-9,-8,-6,-7,-8,-7,-5,-4,-3,-3,-2,-1,0,1,1,2,3,3,2,0,1,1,0,1,2,6,3,5,6,4,5,7,6,5,4,5,-15,-15,-15,-15,-14,-15,-14,-14,-14,-14,-14,-15,-15,-15,-16,-17,-14,-13,-11,-11,-11,-11,-11,-10,-10,-7,-6,-6,-6,-7,-6,-5,-4,-4,-3,-2,-1,-1,0,1,1,2,2,2,1,1,1,1,1,2,5,2,5,6,5,4,7,8,5,4,4,-15,-14,-15,-14,-14,-14,-14,-14,-14,-14,-14,-15,-15,-16,-16,-17,-14,-13,-10,-10,-11,-11,-9,-10,-9,-8,-7,-5,-5,-7,-6,-6,-5,-4,-3,-2,-1,-1,0,1,1,2,2,2,1,2,2,3,4,6,5,4,4,5,5,4,6,6,5,5,5,-15,-14,-14,-14,-14,-15,-14,-14,-14,-15,-14,-14,-15,-16,-16,-17,-14,-12,-12,-12,-12,-11,-10,-10,-9,-8,-7,-6,-5,-6,-6,-5,-4,-3,-2,-1,0,0,0,1,1,1,1,3,3,4,5,3,4,4,5,4,4,5,6,5,5,7,6,5,5,-16,-15,-15,-15,-15,-15,-15,-15,-15,-15,-15,-15,-16,-17,-15,-16,-16,-14,-14,-13,-13,-12,-11,-11,-10,-9,-8,-8,-7,-6,-4,-3,-2,-2,-1,-1,-1,-1,0,0,0,0,1,2,2,3,3,3,3,4,4,3,4,5,5,5,4,7,8,7,6,-17,-17,-17,-17,-17,-18,-18,-18,-18,-17,-17,-17,-17,-16,-15,-15,-17,-17,-17,-15,-14,-14,-14,-13,-12,-12,-11,-10,-10,-8,-7,-5,-3,-3,-2,-2,-2,-2,-1,-1,-1,-1,0,0,0,1,1,1,2,2,2,3,4,5,5,5,4,4,5,5,6,-16,-16,-16,-16,-16,-16,-16,-16,-16,-16,-16,-16,-15,-15,-15,-15,-15,-15,-15,-14,-14,-13,-12,-12,-11,-11,-10,-9,-8,-7,-6,-5,-4,-4,-3,-3,-3,-2,-2,-1,-1,0,0,1,1,2,2,2,2,3,3,3,4,5,5,5,4,3,4,5,7,-17,-14,-15,-15,-15,-16,-15,-15,-15,-15,-15,-15,-16,-16,-15,-16,-16,-15,-15,-13,-13,-13,-12,-11,-11,-11,-10,-10,-9,-8,-6,-6,-4,-4,-3,-2,-2,-1,-1,-1,-1,-1,0,0,0,0,1,1,2,2,2,2,3,4,5,5,4,3,3,5,8,-16,-15,-15,-14,-15,-15,-15,-15,-15,-15,-14,-14,-14,-16,-15,-16,-15,-14,-14,-13,-12,-12,-11,-10,-10,-9,-9,-8,-8,-7,-5,-4,-3,-2,-2,-2,-2,-2,-1,-1,0,0,1,2,2,2,3,3,4,4,4,4,5,4,4,5,4,3,3,6,8,-15,-13,-13,-13,-13,-12,-13,-12,-13,-12,-11,-12,-14,-18,-15,-16,-15,-13,-9,-10,-10,-9,-9,-9,-8,-8,-8,-8,-7,-7,-5,-5,-3,-3,-2,-2,-1,-1,0,1,2,3,4,5,5,5,3,3,4,5,6,7,6,5,4,5,5,3,2,5,7";
const ROADS = [[16,[8.9,-203.2,9.2,-201.3,12.4,-182.6,21.4,-135.1,28.1,-98.5,35.9,-56.3,39.9,-30.9]],[9,[-62.5,-0.7,-62.6,9.0,-63.0,109.9,-63.6,159.0,-63.7,166.6,-63.7,175.6,-64.4,300.1,-64.4,308.6]],[9,[-625.5,162.5,-615.9,162.6,-574.8,162.9,-514.7,163.3,-506.2,163.4,-496.9,163.4,-403.3,164.1,-393.9,164.2,-385.4,164.3,-305.4,164.9,-295.6,164.9,-287.8,165.0,-262.6,165.2,-238.4,165.3,-188.5,165.7,-179.8,165.8,-171.1,165.8,-121.8,166.2,-72.6,166.6,-63.7,166.6,-55.3,166.7,-5.7,167.1,5.8,167.1,22.0,171.5]],[9,[-91.9,-198.3,-91.9,-189.8,-91.8,-50.6,-92.1,-12.9,-92.3,-1.1]],[14,[-178.3,-2.2,-120.8,-1.4,-112.9,-1.3,-92.3,-1.1,-71.5,-0.8,-62.5,-0.7,-58.5,-0.6,-33.7,-0.3,-27.4,-0.2,-19.1,-0.1,-8.4,0.0]],[14,[85.8,0.9,148.2,1.7,189.5,2.3]],[9,[49.7,167.5,87.7,167.1,98.0,167.1]],[16,[39.9,-30.9,44.5,-9.0,46.3,0.8]],[16,[85.2,126.4,90.8,144.2,94.9,157.4,98.0,167.1]],[16,[98.0,167.1,101.2,177.9,107.8,199.5]],[16,[46.3,0.8,48.4,10.5,54.7,30.1,60.5,48.4,65.7,64.7]],[16,[65.7,64.7,72.5,85.8,85.2,126.4]],[14,[24.5,0.5,37.0,0.6,46.3,0.8]],[14,[46.3,0.8,56.5,0.9,85.8,0.9]],[14,[5.9,0.2,24.5,0.5]],[9,[34.2,171.6,49.7,167.5]],[9,[22.0,171.5,34.2,171.6]],[14,[-8.4,0.0,5.9,0.2]]];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// The ground the station stands on, as a closed ring of local metres [x0, z0, x1, z1, ..., x0, z0], for clearing the
// city layer's buildings and trees: the platforms, the stairs and elevators and their walks to Howard St.
export function howardClarkSite(origin = FILM_ORIGIN) {
  const [cx, cz] = local(origin)(...HOWARD_CLARK_CENTRE);
  const P = (s, t) => [cx + s * A[0] + t * E[0], cz + s * A[1] + t * E[1]];
  const r = [P(PS0 - 2, -15.5), P(PS0 - 2, 15.5), P(-6, 15.5), P(-6, -15.5)].flat();
  return [[...r, r[0], r[1]]];
}

export function buildHowardClark({ THREE, origin = FILM_ORIGIN, film = false, railY = RAIL }) {
  const [cx, cz] = local(origin)(...HOWARD_CLARK_CENTRE);
  const root = new THREE.Group();
  root.name = "howard-clark";
  const OFF = film ? 0.1 : 0;                                        // (the film's track runs 0.06-0.14 m east of the line drawn here: keep the platforms clear of the train)
  root.position.set(cx + OFF * E[0], 0, cz + OFF * E[1]);
  const PIN = film ? 3.69 : PIN0;                                    // the platforms' edges (4 cm back in the film, where the track bends a little beside them)
  const RY = film ? railY : RAIL, P = RY + PU, G = film ? 0 : -1.5;   // the rail, the platforms, where walls start below ground
  const gy = (sg) => (film ? 0 : sg < 0 ? -0.1 : 0.15);               // the ground at each entrance (the DTM: -0.2 to 0.2)

  // ---- materials (shared) ----
  const std = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o }); m.name = name; return m; };
  const M = {
    conc: std("concrete", 0xb4b7b0), paving: std("paving", 0x9da19c), face: std("platform-face", 0x3a3d3f),
    yellow: std("tactile", 0xf4c400, { roughness: 0.7 }), teal: std("teal", 0x15a3bb, { roughness: 0.6 }),
    steel: std("steel", 0x3a3e42, { roughness: 0.5, metalness: 0.4 }), rail: std("handrail", 0x9ea3a6, { roughness: 0.35, metalness: 0.6 }),
    roof: std("canopy", 0xc3c9cb, { roughness: 0.8, emissive: 0xc3c9cb, emissiveIntensity: 0.2, side: THREE.DoubleSide }),
    light: std("light", 0xfffaf0, { emissive: 0xfffaf0, emissiveIntensity: 1.2 }),
    glass: std("glass", 0xbfe3ea, { roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide }),
    door: std("door", 0x8d9396, { roughness: 0.4, metalness: 0.5 }), bench: std("bench", 0x6b5a45, { roughness: 0.7 }),
    earth: std("fill", 0x7b8a5a, { roughness: 1 }), ballast: std("ballast", 0x6f675e, { roughness: 1 }), tie: std("ties", 0x4a3f36, { roughness: 1 }),
    track: std("rails", 0x8a8784, { roughness: 0.4, metalness: 0.7 }), girder: std("girder", 0x46504d, { roughness: 0.6, metalness: 0.3 }),
    ground: std("ground", 0x8d9670, { roughness: 1 }), asphalt: std("asphalt", 0x55585b, { roughness: 0.95, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  };

  // ---- signs: canvas textures, one material each ----
  const canvasMat = (name, w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const c = cv.getContext("2d"); draw(c);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.25 });
    m.name = name; return m;
  };
  const fit = (c, text, maxW, size, font) => { do { c.font = font.replace("%", size); size -= 4; } while (c.measureText(text).width > maxW && size > 20); };
  const NAME = "Howard/Clark";
  M.name = canvasMat("sign-name", 1024, 256, (c) => {                // cab-ride.js stationName
    c.fillStyle = "#0B7285"; c.fillRect(0, 0, 1024, 256);
    c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
    fit(c, NAME, 940, 150, "700 %px Helvetica, Arial, sans-serif"); c.fillText(NAME, 512, 134);
  });
  M.exit = canvasMat("sign-exit", 1024, 256, (c) => {                // cab-ride.js exitSign, the arrow straight ahead
    c.fillStyle = "#0a7d3b"; c.fillRect(0, 0, 1024, 256);
    c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = "left";
    c.font = "700 130px Helvetica, Arial, sans-serif"; c.fillText("Exit", 60, 100);
    fit(c, "Howard St · Elevator", 640, 58, "500 %px Helvetica, Arial, sans-serif"); c.fillText("Howard St · Elevator", 62, 200);
    c.strokeStyle = "#fff"; c.lineWidth = 26; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(880, 220); c.lineTo(880, 40); c.moveTo(800, 120); c.lineTo(880, 40); c.lineTo(960, 120); c.stroke();
  });
  // the way to the CTA: dark gray (as CTA's signs), the three lines' colours, an arrow east (`right`: pointing right)
  const cta = (right) => (c, W, H, y0) => {
    c.fillStyle = "#2b2d2f"; c.fillRect(0, y0, W, H);
    c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = right ? "left" : "right";
    const x = right ? 40 : W - 40;
    fit(c, "CTA Howard", W - 260, 110, "700 %px Helvetica, Arial, sans-serif"); c.fillText("CTA Howard", x, y0 + H * 0.3);
    ["#c60c30", "#522398", "#f9e300"].forEach((col, k) => {
      c.fillStyle = col; c.beginPath(); c.arc(right ? 70 + k * 80 : W - 70 - k * 80, y0 + H * 0.68, 30, 0, 7); c.fill();
    });
    c.fillStyle = "#fff"; c.font = "500 50px Helvetica, Arial, sans-serif";
    c.fillText("Red · Purple · Yellow  350 m", right ? 300 : W - 300, y0 + H * 0.68);
    const ax = (v) => (right ? v : W - v);
    c.strokeStyle = "#fff"; c.lineWidth = 24; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(ax(W - 210), y0 + H * 0.3); c.lineTo(ax(W - 50), y0 + H * 0.3);
    c.moveTo(ax(W - 110), y0 + H * 0.3 - 60); c.lineTo(ax(W - 50), y0 + H * 0.3); c.lineTo(ax(W - 110), y0 + H * 0.3 + 60); c.stroke();
  };
  M.ctaR = canvasMat("sign-cta-r", 1024, 256, (c) => cta(true)(c, 1024, 256, 0));
  M.ctaL = canvasMat("sign-cta-l", 1024, 256, (c) => cta(false)(c, 1024, 256, 0));
  // the pylons at the entrances: the name, CrossTowner, and the way to the CTA
  const pylon = (right) => (c) => {
    c.fillStyle = "#0B7285"; c.fillRect(0, 0, 512, 1024);
    c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
    fit(c, NAME, 470, 96, "700 %px Helvetica, Arial, sans-serif"); c.fillText(NAME, 256, 150);
    c.font = "italic 700 64px Helvetica, Arial, sans-serif"; c.fillText("CrossTowner", 256, 300);
    c.font = "500 44px Helvetica, Arial, sans-serif"; c.fillText("X1 · Platforms, elevator", 256, 390);
    c.save(); c.translate(0, 520); c.scale(0.5, 1.6); cta(right)(c, 1024, 256, 0); c.restore();
  };
  M.pylonR = canvasMat("sign-pylon-r", 512, 1024, pylon(true));
  M.pylonL = canvasMat("sign-pylon-l", 512, 1024, pylon(false));

  // ---- one batch per material: everything static is merged ----
  const lists = new Map();
  const m4 = new THREE.Matrix4(), qt = new THREE.Quaternion(), eu = new THREE.Euler(), v3 = new THREE.Vector3(), sc = new THREE.Vector3();
  const BOX = new THREE.BoxGeometry(1, 1, 1).toNonIndexed(), PLANE = new THREE.PlaneGeometry(1, 1).toNonIndexed();
  const put = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0, frame = true) => {
    const g = geo.clone();
    m4.compose(v3.set(x, y, z), qt.setFromEuler(eu.set(rx, ry, rz, "YXZ")), sc.set(sx, sy, sz));
    g.applyMatrix4(m4);
    const key = (frame ? "f:" : "w:") + mat.name;
    if (!lists.has(key)) lists.set(key, { mat, frame, geos: [] });
    lists.get(key).geos.push(g);
  };
  // in the line's frame: s along (north +), t across (east +), y up. box(t0, t1, y0, y1, s0, s1)
  const box = (t0, t1, y0, y1, s0, s1, mat) => put(BOX, mat, (t0 + t1) / 2, (y0 + y1) / 2, -(s0 + s1) / 2, Math.abs(t1 - t0), Math.abs(y1 - y0), Math.abs(s1 - s0));
  // a beam from (t0, y0, s0) to (t1, y1, s1), w wide and h deep (sloping along s)
  const beam = (t, y0, y1, s0, s1, w, h, mat) => {
    const L = Math.hypot(y1 - y0, s1 - s0), a = Math.atan2(y1 - y0, s1 - s0);
    put(BOX, mat, t, (y0 + y1) / 2, -(s0 + s1) / 2, w, h, L, a, 0, 0);
  };
  // a sign: a w x h plane at (t, y, s) facing `face` ("+t", "-t", "+s", "-s"), double-sided with `back`
  const FACE = { "+t": Math.PI / 2, "-t": -Math.PI / 2, "+s": Math.PI, "-s": 0 };
  const sign = (mat, w, h, t, y, s, face, back) => {
    const ry = FACE[face];
    put(PLANE, mat, t + 0.012 * Math.sin(ry), y, -s + 0.012 * Math.cos(ry), w, h, 1, 0, ry, 0);
    if (back) put(PLANE, back, t - 0.012 * Math.sin(ry), y, -s - 0.012 * Math.cos(ry), w, h, 1, 0, ry + Math.PI, 0);
  };

  // ---- the setting (not in the film, which draws its own line, bridge, streets and ground) ----
  if (!film) {
    // the ground: the 2022 DTM on a 4 m grid, the fill taken out (world-aligned, metres from the centre)
    const H = GRID.split(",").map((v) => +v / 10), NX = 61, NZ = 71, ST = 4, X0 = -120, Z0 = -100;
    const hAt = (x, z) => {
      const i = Math.min(Math.max((x - X0) / ST, 0), NX - 1.001), j = Math.min(Math.max((z - Z0) / ST, 0), NZ - 1.001);
      const i0 = Math.floor(i), j0 = Math.floor(j), fi = i - i0, fj = j - j0, h = (a, b) => H[b * NX + a];
      return (h(i0, j0) * (1 - fi) + h(i0 + 1, j0) * fi) * (1 - fj) + (h(i0, j0 + 1) * (1 - fi) + h(i0 + 1, j0 + 1) * fi) * fj;
    };
    const gp = [], gi = [];
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) gp.push(X0 + i * ST, H[j * NX + i], Z0 + j * ST);
    for (let j = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) { const a = j * NX + i; gi.push(a, a + NX, a + 1, a + 1, a + NX, a + NX + 1); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(gp, 3)); gg.setIndex(gi); gg.computeVertexNormals();
    const ground = new THREE.Mesh(gg, M.ground); ground.name = "ground"; root.add(ground);
    // the streets, draped on it
    const rp = [], ri = [];
    for (const [w, pts] of ROADS) {
      const line = [];
      for (let k = 0; k + 3 < pts.length; k += 2) {
        const [x0, z0, x1, z1] = pts.slice(k, k + 4), n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 3));
        for (let q = 0; q < n; q++) line.push([x0 + (x1 - x0) * q / n, z0 + (z1 - z0) * q / n]);
      }
      line.push(pts.slice(-2));
      line.forEach(([x, z], k) => {
        const a = line[Math.max(k - 1, 0)], b = line[Math.min(k + 1, line.length - 1)], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz) || 1;
        const nx = -dz / L * w / 2, nz = dx / L * w / 2, base = rp.length / 3;
        rp.push(x + nx, hAt(x + nx, z + nz) + 0.06, z + nz, x - nx, hAt(x - nx, z - nz) + 0.06, z - nz);
        if (k) ri.push(base - 2, base - 1, base, base, base - 1, base + 1);
      });
    }
    const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.Float32BufferAttribute(rp, 3)); rg.setIndex(ri); rg.computeVertexNormals();
    const roads = new THREE.Mesh(rg, M.asphalt); roads.name = "streets"; root.add(roads);
    // the fill: earth slopes to its toes, its ends square to Howard (the abutments) or across the line
    const PROF = [[TOE[0], G], [TOE[0], GW], [TOP[0], BED], [TOP[1], BED], [TOE[1], GE], [TOE[1], G]];
    // (between the platforms and the bridge, retained: walls in line with the platforms', so the entrances' walks are clear)
    const NECK = [[-POUT - 0.3, G], [-POUT - 0.3, BED], [POUT + 0.3, BED], [POUT + 0.3, G]];
    const loft = (sA, sB, mat, cap, prof = PROF) => {   // a profile swept from sA(t) to sB(t), with end caps
      const pos = [], tri = (p, q, r) => pos.push(...p, ...q, ...r), V = (t, y, s) => [t, y, -s];
      for (let k = 0; k < prof.length; k++) {
        const [t0, y0] = prof[k], [t1, y1] = prof[(k + 1) % prof.length];
        tri(V(t0, y0, sA(t0)), V(t1, y1, sA(t1)), V(t1, y1, sB(t1))); tri(V(t0, y0, sA(t0)), V(t1, y1, sB(t1)), V(t0, y0, sB(t0)));
      }
      const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
      put(geo, mat, 0, 0, 0);
      const capPos = [];
      for (const sF of [sA, sB]) for (let k = 1; k + 1 < prof.length; k++) capPos.push(...V(prof[0][0], prof[0][1], sF(prof[0][0])), ...V(prof[k][0], prof[k][1], sF(prof[k][0])), ...V(prof[k + 1][0], prof[k + 1][1], sF(prof[k + 1][0])));
      const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.Float32BufferAttribute(capPos, 3)); cg.computeVertexNormals();
      cg.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(capPos.length / 3 * 2), 2));
      put(cg, cap, 0, 0, 0);
    };
    const at = (s) => () => s;
    M.conc.side = THREE.DoubleSide;
    loft(at(SPAN[0]), at(PS0), M.earth, M.conc);       // south of the platforms
    loft(at(PS1), sSouth, M.conc, M.conc, NECK);       // between them and the bridge
    loft(sNorth, at(SPAN[1]), M.earth, M.conc);        // north of Howard
    // under the platforms, the fill between them: the track bed
    box(-PIN, PIN, G, BED, PS0, PS1, M.earth);
    // the bridge: a deck-girder span, its fascia girders on both sides, the name on each over Howard
    {
      const pr = [[DECK[0], SOFFIT], [DECK[0], BED], [DECK[1], BED], [DECK[1], SOFFIT]], pos = [];
      const V = (t, y, s) => [t, y, -s];
      for (let k = 0; k < 4; k++) {
        const [t0, y0] = pr[k], [t1, y1] = pr[(k + 1) % 4];
        pos.push(...V(t0, y0, sSouth(t0)), ...V(t1, y1, sSouth(t1)), ...V(t1, y1, sNorth(t1)), ...V(t0, y0, sSouth(t0)), ...V(t1, y1, sNorth(t1)), ...V(t0, y0, sNorth(t0)));
      }
      const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
      put(geo, M.girder, 0, 0, 0);
      for (const [t, sg] of [[DECK[0] - 0.15, -1], [DECK[1] + 0.15, 1]]) {
        const s0 = sSouth(t) - 0.5, s1 = sNorth(t) + 0.5;
        box(t - 0.15, t + 0.15, SOFFIT - 0.15, RY + 0.45, s0, s1, M.girder);
        for (let s = s0 + 1.5; s < s1 - 1; s += 1.8) box(t + sg * 0.15, t + sg * 0.2, SOFFIT, RY + 0.4, s - 0.1, s + 0.1, M.girder);   // stiffeners
        sign(M.name, 4.4, 1.1, t + sg * 0.21, (SOFFIT + RY + 0.45) / 2, (s0 + s1) / 2, sg > 0 ? "+t" : "-t");
      }
      for (const tt of [DECK[0] + 0.3, DECK[1] - 0.3]) box(tt - 0.04, tt + 0.04, BED, BED + 1.0, sSouth(tt), sNorth(tt), M.rail);   // walkway rails
    }
    // the track: ballast, ties, rails
    box(-TR - 1.6, TR + 1.6, BED - 0.02, BED + 0.05, SPAN[0], SPAN[1], M.ballast);
    for (const tc of [-TR, TR]) for (const g of [-0.7175, 0.7175]) box(tc + g - 0.035, tc + g + 0.035, RY - 0.15, RY, SPAN[0], SPAN[1], M.track);
    const nTies = Math.floor((SPAN[1] - SPAN[0]) / 0.6), ties = new THREE.InstancedMesh(new THREE.BoxGeometry(2.6, 0.12, 0.23), M.tie, 2 * nTies);
    for (let k = 0; k < nTies; k++) for (const [i, tc] of [[0, -TR], [1, TR]]) {
      m4.compose(v3.set(tc, RY - 0.21, -(SPAN[0] + 0.3 + k * 0.6)), qt.identity(), sc.set(1, 1, 1)); ties.setMatrixAt(2 * k + i, m4);
    }
    ties.name = "ties"; ties.instanceMatrix.needsUpdate = true;
    const tg = new THREE.Group(); tg.rotation.y = BEAR; tg.add(ties); root.add(tg);
  }

  // ---- the station ----
  for (const sg of [-1, 1]) {
    const T = (t) => sg * t, B = (t0, t1, y0, y1, s0, s1, m) => box(T(t0), T(t1), y0, y1, s0, s1, m);
    const g0 = gy(sg);
    // the platform: on fill between the retaining walls, paved, its face to the track, the tactile edge
    B(PIN, POUT + 0.3, G, P - 0.03, PS0, PS1, M.conc);
    B(PIN, POUT, P - 0.03, P, PS0, PS1, M.paving);
    B(PIN - 0.02, PIN, RY - 0.15, P, PS0, PS1, M.face);
    B(PIN + 0.08, PIN + 0.68, P, P + 0.012, PS0, PS1, M.yellow);
    // the parapet at its back, with the teal band, broken for the stair's landing and the elevator's door
    const gaps = [[PS0, LAND[0]], [LAND[1], LIFT_S[0] + 0.4], [LIFT_S[1] - 0.4, PS1]];
    for (const [a, b] of gaps) {
      B(POUT, POUT + 0.3, P, P + PAR, a, b, M.conc);
      B(POUT - 0.03, POUT, P + 0.85, P + 1.1, a, b, M.teal);
    }
    // the ends: a railing across the south end, the north end's wall
    B(PIN + 0.3, POUT, P, P + 0.05, PS0 + 0.15, PS0 + 0.2, M.rail);
    B(PIN + 0.3, POUT, P + 1.0, P + 1.06, PS0 + 0.1, PS0 + 0.25, M.rail);
    for (let t = PIN + 0.4; t <= POUT; t += 1.2) B(t, t + 0.06, P, P + 1.06, PS0 + 0.14, PS0 + 0.2, M.rail);
    B(PIN + 0.3, POUT, P, P + 1.0, PS1 - 0.04, PS1, M.glass);
    B(PIN + 0.3, POUT, P + 1.0, P + 1.06, PS1 - 0.08, PS1, M.rail);
    // the canopy: a roof sloping to the back, the teal fascia, posts, lights under it
    {
      const yF = RY + 4.45, yB = RY + 4.15, tm = (4.2 + POUT + 0.3) / 2, w = POUT + 0.3 - 4.2, ang = Math.atan2(yF - yB, w);
      put(BOX, M.roof, T(tm), (yF + yB) / 2, -(CAN0 + CAN1) / 2, Math.hypot(w, yF - yB), 0.12, CAN1 - CAN0, 0, 0, -sg * ang);
      B(4.17, 4.23, yF - 0.22, yF + 0.04, CAN0, CAN1, M.teal);
      for (let s = CAN0 + 0.5; s <= CAN1; s += POSTS) {
        B(POUT - 0.55, POUT - 0.35, P, yB + 0.06, s - 0.1, s + 0.1, M.steel);
        B(4.3, POUT - 0.35, yF - 0.3 * (POUT - 0.45 - 4.2) / w - 0.25, yF - 0.3 * (POUT - 0.45 - 4.2) / w - 0.13, s - 0.08, s + 0.08, M.steel);   // a roof beam
      }
      for (let s = CAN0 + 0.5 + POSTS / 2; s < CAN1; s += POSTS) B(5.7, 5.9, yF - 0.14 - 0.1, yF - 0.14 - 0.04, s - 1.6, s + 1.6, M.light);
      // windbreaks: a glazed screen on the parapet under the canopy, glass wings every other bay, benches between
      for (const [a, b] of [[CAN0 + 0.6, LAND[0]], [LAND[1], CAN1 - 0.6]]) {
        B(POUT + 0.1, POUT + 0.14, P + PAR, yB - 0.1, a, b, M.glass);
        B(POUT + 0.08, POUT + 0.16, yB - 0.12, yB - 0.06, a, b, M.steel);
      }
      for (let s = CAN0 + 0.5 + POSTS; s < CAN1 - 1; s += 2 * POSTS) {
        if (s > LAND[0] - 2 && s < LAND[1] + 2) continue;
        B(POUT - 1.7, POUT - 0.05, P + 0.15, P + 2.3, s - 0.02, s + 0.02, M.glass);
        B(POUT - 1.7, POUT - 1.66, P, P + 2.3, s - 0.04, s + 0.04, M.steel);
        for (const ds of [-3, 3]) {
          B(POUT - 0.75, POUT - 0.3, P + 0.42, P + 0.47, s + ds - 1.1, s + ds + 1.1, M.bench);
          for (const e of [-0.9, 0.9]) B(POUT - 0.6, POUT - 0.45, P, P + 0.42, s + ds + e - 0.05, s + ds + e + 0.05, M.steel);
        }
      }
      // signs: the name along the back facing the track, on two posts; one hung for arriving trains; the exit, the CTA
      for (let s = PS0 + 8; s < PS1 - 6; s += 15) {
        if (s > LAND[0] - 3 && s < LAND[1] + 3) continue;
        sign(M.name, 2.9, 0.72, T(POUT - 0.16), RY + 2.75, s, sg > 0 ? "-t" : "+t");
        for (const e of [-1.2, 1.2]) B(POUT - 0.12, POUT - 0.06, P + PAR, RY + 3.05, s + e - 0.03, s + e + 0.03, M.steel);
      }
      const hung = (mat, back, s) => {
        sign(mat, 3.0, 0.75, T(6.6), RY + 3.75, s, "-s", back);
        for (const t of [5.4, 7.8]) B(t - 0.02, t + 0.02, RY + 4.12, yF - 0.3 * (t - 4.2) / w - 0.05, s - 0.02, s + 0.02, M.steel);
      };
      hung(M.name, M.name, sg < 0 ? CAN0 + 4 : CAN1 - 4);
      hung(M.exit, M.exit, LAND[0] - 3);
      hung(M.ctaR, M.ctaL, LAND[0] - 9);
    }
    // the elevator: a glass tower beside the platform's north end, its door onto the platform and its door to Howard St
    {
      const [s0, s1] = LIFT_S, [t0, t1] = LIFT_T, top = P + 3.4;
      for (const [t, s] of [[t0, s0], [t0, s1], [t1, s0], [t1, s1]]) B(t - 0.1, t + 0.1, g0 - 0.3, top, s - 0.1, s + 0.1, M.steel);
      B(t0 + 0.05, t1 - 0.05, g0 - 0.3, top, s0 + 0.05, s1 - 0.05, M.glass);
      B(t0 + 0.4, t1 - 0.4, g0, top - 0.2, s0 + 0.4, s1 - 0.4, M.steel);                 // the car's rails and counterweight, inside
      B(t0 - 0.02, t0 + 0.04, P, P + 2.2, (s0 + s1) / 2 - 0.55, (s0 + s1) / 2 + 0.55, M.door);
      B(t0 + 0.4, t1 - 0.4, g0, g0 + 2.2, s1 - 0.04, s1 + 0.02, M.door);
      B(t0 - 0.15, t1 + 0.15, top, top + 0.6, s0 - 0.15, s1 + 0.15, M.steel);
      B(t0 - 0.16, t1 + 0.16, top + 0.4, top + 0.5, s0 - 0.16, s1 + 0.16, M.teal);
      sign(M.name, 2.5, 0.62, T((t0 + t1) / 2), top - 0.45, s1 + 0.07, "+s");
      sign(M.name, 2.5, 0.62, T(t1 + 0.07), top - 0.45, (s0 + s1) / 2, sg > 0 ? "+t" : "-t");
      B(t0 - 0.2, t1 + 0.2, g0 + 2.6, g0 + 2.75, s1, s1 + 1.4, M.steel);                 // a little canopy over the street door
      B(POUT, t0, P - 0.25, P, (s0 + s1) / 2 - 0.9, (s0 + s1) / 2 + 0.9, M.paving);      // the threshold over the wall
    }
    // the stair: a landing off the platform, two flights down toward Howard, columns, glass balustrades, handrails
    {
      const [ta, tb] = STAIR_T, N = 18, rise = (P - g0) / (2 * N), go = 0.28, W1 = (N - 1) * go, MID = 1.8;
      const sTop = LAND[1], sMid = sTop + W1, sLow = sMid + MID, sFoot = sLow + W1;
      B(POUT, tb, P - 0.3, P, LAND[0], LAND[1], M.paving);                                // the top landing
      B(ta, tb, P - (N) * rise - 0.3, P - N * rise, sMid, sLow, M.paving);                // the mid landing
      for (let k = 0; k < N; k++) {
        B(ta, tb, P - (k + 1) * rise, P - k * rise, sTop + k * go - 0.0, sTop + (k + 1) * go, M.conc);
        B(ta, tb, P - N * rise - (k + 1) * rise, P - N * rise - k * rise, sLow + k * go, sLow + (k + 1) * go, M.conc);
      }
      const yA = P, yM = P - N * rise, yF = g0;
      for (const t of [ta + 0.05, tb - 0.05]) {
        beam(T(t), yA - 0.35, yM - 0.35, sTop, sMid, 0.12, 0.45, M.steel);                // stringers
        beam(T(t), yM - 0.35, yF - 0.2, sLow, sFoot, 0.12, 0.45, M.steel);
        beam(T(t), yA + 0.55, yM + 0.55, sTop, sMid, 0.02, 0.9, M.glass);                 // balustrades
        beam(T(t), yM + 0.55, yF + 0.55, sLow, sFoot, 0.02, 0.9, M.glass);
        beam(T(t), yA + 1.02, yM + 1.02, sTop, sMid, 0.06, 0.06, M.rail);                 // handrails
        beam(T(t), yM + 1.02, yF + 1.02, sLow, sFoot, 0.06, 0.06, M.rail);
        B(t - 0.03, t + 0.03, yM, yM + 1.05, sMid, sLow, M.glass);
      }
      B(tb - 0.03, tb + 0.03, yM + 1.0, yM + 1.06, sMid, sLow, M.rail);
      B(POUT + 0.3, tb, P, P + 1.0, LAND[0] - 0.03, LAND[0] + 0.03, M.glass);           // the landing's guards
      B(POUT + 0.3, tb, P + 1.0, P + 1.06, LAND[0] - 0.04, LAND[0] + 0.04, M.rail);
      B(POUT + 0.3, ta, P, P + 1.0, LAND[1] - 0.03, LAND[1] + 0.03, M.glass);
      B(POUT + 0.3, ta, P + 1.0, P + 1.06, LAND[1] - 0.04, LAND[1] + 0.04, M.rail);
      B(tb - 0.03, tb + 0.03, P, P + 1.06, LAND[0], LAND[1], M.glass);
      for (const [t, s, y] of [[ta + 0.2, LAND[0] + 0.2, P - 0.3], [tb - 0.2, LAND[0] + 0.2, P - 0.3], [ta + 0.2, sLow - 0.2, yM - 0.3], [tb - 0.2, sLow - 0.2, yM - 0.3]])
        B(t - 0.17, t + 0.17, g0 - 0.3, y, s - 0.17, s + 0.17, M.conc);                   // columns
      // the walk from the stair's foot and the elevator's door to Howard's sidewalk
      B(POUT + 0.3, tb + 0.8, g0 - 0.2, g0 + 0.05, sFoot, sg < 0 ? -5 : -9.2, M.paving);
      // a pylon on the walk: the name, CrossTowner, and the way east to the CTA's Howard station
      const ps = sg < 0 ? -9 : -11.2, pt = tb + 1.3;
      B(pt - 0.1, pt + 0.1, g0, g0 + 3.4, ps - 0.35, ps + 0.35, M.steel);
      sign(M.pylonL, 1.2, 2.4, T(pt), g0 + 1.9, ps + 0.36, "+s");                         // faces north (seen from Howard): east is to the left
      sign(M.pylonR, 1.2, 2.4, T(pt), g0 + 1.9, ps - 0.36, "-s");
    }
  }

  // ---- merge the batches ----
  const frameG = new THREE.Group(); frameG.rotation.y = BEAR; root.add(frameG);
  for (const [key, { mat, frame, geos }] of lists) {
    let n = 0; for (const g of geos) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    let o = 0;
    for (const g of geos) {
      if (!g.attributes.normal) g.computeVertexNormals();
      pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
      if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
      o += g.attributes.position.count; g.dispose();
    }
    const bg = new THREE.BufferGeometry();
    bg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); bg.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); bg.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    const mesh = new THREE.Mesh(bg, mat); mesh.name = key.slice(2);
    if (mat.transparent) mesh.renderOrder = 2;
    (frame ? frameG : root).add(mesh);
  }
  BOX.dispose(); PLANE.dispose();
  return root;
}
