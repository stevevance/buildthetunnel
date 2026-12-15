// Division/Orleans: a new CTA Brown Line station on the North Side Main Line at Division St, with a 30-story apartment
// tower over a new Near North Branch of the Chicago Public Library on the library's lot (310 W Division St). For the
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers: the hero 360 view at t = 231.65 s, whose camera is 380 m up
// at (-87.652685, 41.903321), near Division/Elston; the site is about 1.3 km due east of it) and Chicago Cityscape's
// Development Map. Nothing like it has been proposed: the design is ours, and
// every design dimension below is ASSUMED. Steven (2026-12-10): "plan a model to build a brown line station at
// division/orleans, with a high-rise apartment building in place of the existing chicago public library (but with a
// branch on the ground floor)"; "the ground floor of the high rise should have a station house with coffee shop, a tenant
// entry door, and a library entry door".
//
// What it draws:
//   - The el (option `el`; v3: 1.96 km): both tracks of the North Side Main Line (Brown and Purple Line Express) from
//     just south of the Chicago station (41.8950, over Franklin St), round the S-curve at Chicago Ave and Institute Pl,
//     north past Division to the curve west at 41.9095 and through Sedgwick to Hudson Ave (-87.6403), on OpenStreetMap's
//     alignment (ways listed at T_A / T_B): steel bents every 15 m (two columns and a cross girder), moved to the curbs
//     where a street passes under (17 streets, Superior to Hudson); four plate girders, deeper over each street (down to
//     3.9 m above it); ties, running rails and a third rail for each track. Not the 1900 structure's lattice details.
//     Options `elSouth` / `elNorth` (default true) draw the stretches south of 41.9030 and north of 41.9061 (with their
//     stations); off, the el is v2's Division stretch, for the Development Map. `el` is the master switch.
//   - The Chicago and Sedgwick stations (v3, with `el`), lighter than Division: two side platforms each, on their own
//     columns outside the deck, 130 m long (OSM: Chicago 41.89521-41.89652, so 130 m south from Chicago Ave's south
//     half; Sedgwick -87.63973 to -87.63816), concrete with a granite edge and tactile strip, mesh guardrails, a canopy
//     (75-78 m) with the brown band, three name signs a platform (Brown and Purple stripes); Chicago's glass station house
//     at street level under the platforms south of Chicago Ave (14 x 6 m, ASSUMED); Sedgwick's historic brick house
//     under the tracks on Sedgwick St's west side (12 x 9 m, 4.1 m tall, stone cornice, ASSUMED). No stairs, elevators,
//     riders or end gates there.
//   - The station (option `station`): two side platforms, 126 m long (8 cars of 14.63 m = 117.0 m, plus 9 m of stop margin),
//     from Division St's north lot line north, outside the deck on their own outer columns, as at Sedgwick and Chicago.
//     CTA's 2006-09 Brown Line look: concrete decks with a granite edge and a yellow tactile strip, mesh guardrails, a
//     60 m canopy on each platform, two glass windbreaks with benches each, "Division" signs, riders (assets/people.js).
//     Each of the four ends is closed (v2): a 2.4 m steel-framed mesh barrier across the platform with a padlocked staff
//     gate and a "No trespassing / Authorized personnel only" plate on both faces, and a finished end fascia (granite
//     cap, dark panel, the brown band). The barriers stand 0.1 m inside the slab's ends: 125.8 m of usable platform.
//   - The station house, inside the tower's ground floor at its west end, beside the el: a glass front on Division with
//     the CTA sign, and a coffee shop in the unpaid lobby (counter, menu board, three tables), two Ventra machines, the
//     customer assistant's kiosk and a line of fare gates (one wide, for wheelchairs, strollers and bikes).
//   - The tower (option `tower`): a 4-story podium on the whole lot (48.3 x 44.7 m, Cook County parcel 17-04-220-050,
//     which takes in both the library, OSM way 210680471, and the shed next to it, way 210680616) and 26 floors of
//     apartments above on a 30 x 24 m plate set to the lot's east side; instanced windows and balconies, a mechanical
//     crown. The ground floor's three doors, all on Division St (west to east): the CTA station house, the tenants' lobby
//     ("310 W Division"), the library ("Chicago Public Library / Near North Branch", double-height glass). The podium's
//     second floor is the library's (reading rooms over its entrance); floors 3-4 and the roof deck are the building's.
//     The podium's roof (v2) is the residents' amenity deck: pavers banded every 3 m, a glass guardrail 1.5 m in from the
//     parapet, two pergolas (lounge to the south, dining to the north) with 12 chaises and 4 tables of 4, 15 corten
//     planters with small trees along the rail, two planted beds (about 280 m², v1's lawn was 420), and a glass wall on
//     the tower's west face opening onto it.
//   - The street (option `street`): Division St's sidewalks and curbs from Orleans St to the lot's east line, Orleans St's
//     east sidewalk south of Division, zebra crosswalks at the Orleans intersection; (option `trees`) eight street trees.
//     No surface parking: the library's lot goes.
//
// Why the doors are where they are: the lot fronts only Division St. Orleans St ends at Division (north of it there is
// only the private North Orleans Ct, behind the 1201-1249 N Orleans apartments), and between the lot and Orleans stand
// the el and those apartments. So all three doors face Division, ordered by what each is next to: the station house at
// the west end, against the el, so riders walk the shortest way from its gates to the platforms and the 70 Division bus
// stops; the library at the east end, where its double-height glass gets the most frontage and the morning sun; the
// tenants' lobby between them, at the foot of the tower's core.
//
// How riders reach the platforms (paid area all the way, two elevators, so step-free to both platforms; ADA). v2 puts
// both platforms' stairs and elevators at their south ends, by Division St:
//   - The station house: the door from Division St and the coffee shop are in its unpaid east part; the fare line runs
//     north-south at x -4.6 (six turnstiles and the wide gate, z -14 to -22); the paid side is the house's west strip,
//     along the el, with the passage's door, the elevator and the stair all at its south end.
//   - Northbound (east platform): from the gates, a stair (up northward from z -19) and an elevator (by the west wall,
//     z -18.5 to -21.1) rise 6.7 m inside the podium to a glazed paid lobby on the second floor, at platform level, and a
//     4 m enclosed bridge at its south end (z -13.8 to -17.8) crosses from the podium's west wall to the platform's south
//     end. The podium's first floor is 6.7 m tall so that its second floor IS platform level: no extra rise.
//   - Southbound (west platform): a glazed passage at street level (z -13.4 to -17.4) runs west from the station house
//     under the el deck along the lot's south edge, just north of Division's sidewalk, between the bents at Division's
//     north curb (-9) and the next one north (-24); 4.1 m to the deck girders' underside. At its west end a glass elevator
//     (z -13.3 to -15.9) opens east onto the platform's south end, and a U stair (up north beside the platform, a landing,
//     back south outside it) lands at platform level just north of the elevator. The stair stands 2.4-4.8 m west of the
//     platform, outside the CTA right of way (to x -35.0), over the alley's east edge: about 3 m of alley is left beside it
//     before the 1201-1249 N Orleans apartments (x -38). ASSUMED, as is the easement it would need.
//   Why not a bridge over the tracks: it would have to clear the trains (about 4.5 m above the rail), so riders would
//   climb 11 m and come back down 4.5 m; the passage under the deck is level, about 21 m long, and needs no tall structure in
//   the 21 m CTA right of way. It is the CTA's usual arrangement for side platforms on the el (a station house at street
//   level, a stair and an elevator up to each platform, as at the rebuilt Brown Line stations), with the house folded into
//   the tower. The co-located library-and-housing precedents
//   are CPL's three of 2019 with CHA and DOH (Independence, Little Italy, Northtown): a branch on the ground floor with
//   its own street door, apartments above with theirs.
//
// Where the numbers come from:
//   - The el's alignment: OpenStreetMap (December 2026; ways 1217577704, 1217577711, "North Side Main Line", layer 2);
//     its centre is the mean of the two ways (their spacing in OSM is 3.2-3.6 m; drawn 3.7 m apart, assumed).
//   - Its height: Cook County 2022 LiDAR (ISGS IL_Cook_DSM_2022, IL_Cook_DTM_2022), model-library/division-orleans/refs/along.csv and
//     cross80.csv: the top of the deck (rails and ties) 5.6-5.8 m above the ground along all 260 m sampled (5.8 m at
//     Division), MEASURED; the deck 7 m wide (a cross-section 80 m north of Division), MEASURED; the ground 180.6-181.1 m
//     NAVD88 (180.9 at the site; DIVISION_ORLEANS_GROUND_NAVD88), MEASURED; no dip in Division St under the el.
//     Top of rail taken as 5.6 m. Column spacing: not readable in the DSM at this resolution; 15 m, ASSUMED.
//   - v3, the extension's height: the same LiDAR every 10 m along the whole centre line (model-library/division-orleans/refs/along-v3.csv,
//     .png): DSM minus DTM 6.5-6.6 m at the Chicago station, 6.0-6.3 on the S-curve, 5.5-6.0 from Chestnut to Elm, 5.6-5.9
//     north of Division, 5.9-6.2 at Sedgwick; ground 180.4-181.7 m NAVD88; MEASURED. Drawn (TOR_KNOTS) less 0.2 m as at
//     Division: top of rail 6.4 m at Chicago, 5.4-5.9 between, 5.8 at Sedgwick. The streets crossed (OSM centre lines):
//     Superior, Chicago, Institute, Chestnut, Locust, Walton, Oak, Wendell, Hill, Elm, Division, Goethe, Evergreen, Schiller,
//     Orleans, Sedgwick, Hudson; their widths ASSUMED.
//   - The lots: Cook County parcels (datacatalog.cookcountyil.gov dataset 77tz-riq7): the library's 17-04-220-050,
//     MEASURED; the CTA's right of way 17-04-500-070 (x -30.7 to -11.6 m, 21 m wide) and -068 to the north.
//   - The Red Line subway (OSM way 228237826, "State Street Subway", layer -2) runs west under Division St's centre line
//     here (0.5-2 m south of it). The tower's south wall is on the lot line, 12-14 m north of it; its foundations
//     (caissons, assumed) stay north of the lot line and clear the subway box. Not modeled.
//   - The neighbors (city layer, OSM): The Venetian (230 W Division, 15 floors) next door east, Atrium Village (9) and
//     Old Town Park (39) to the south-east, 1201-1249 N Orleans to the west across the el.
//   ASSUMED (the whole design): platform height 1.1 m above the rail (6.7 m), platform width 3.7 m, canopy 60 m long and
//   3.3 m high, windbreaks 6 x 2 m, the house's plan, the 6.7 m first floor, 3.6 m podium floors, 3.1 m tower floors
//   (4 + 26 = 30 stories, 98 m to the roof, 104 m to the crown), the tower's plate and place, the balconies, every
//   material and sign. Not checked against the zoning (the lot is in a PD-scale context; the tower needs a PD).
// Research: whether the Northwestern Elevated (1900) had a station at Division St is unconfirmed (Chicago-L.org's station
// index lists "Division" between Schiller and Oak, but its page is gone; no dates found); no CTA, City or CHA proposal for
// an infill station here was found. Sources: model-library/division-orleans/division-orleans.md.
//
//   import * as THREE from "three";
//   import { buildDivisionOrleans, divisionOrleansSite } from "./division-orleans.js";
//   scene.add(buildDivisionOrleans({ THREE }));
//
// Coordinates: local metres, x east, z south, y up (street level 0), from `origin` ([lon, lat]; by default the film's).
// Pass { origin: DIVISION_ORLEANS_CENTRE } to build round the site. Needs a browser (canvas sign textures).
// Checked by the coordinator (2026-12-10): the podium's footprint matches Cook County parcel 17-04-220-050 to within about
// 1 m against the USDA NAIP aerial (model-library/division-orleans/refs/footprint-check-naip.png, made by footprint-check.py; OSM's
// Division St centre line runs down the street's middle in the aerial, so the registration is good). Today the library
// (about 37 x 36 m) fills the lot's east three quarters and the west 12 m is a paved lot with the shed in its north-west
// corner; the podium, lot line to lot line, replaces both. North, the lot abuts the condo building on 17-04-220-059; east
// is the vacant 17-04-220-022. Platform length: CTA's 2600, 3200, 5000 and 7000 series cars are all 48 ft (14.63 m), so
// an 8-car train is 117.0 m; the 126 m platforms (125.8 m between the end barriers) fit it with about 9 m to spare.
// v2 (2026-12-10, Steven's review): the platforms' end caps; the west stair and elevator and the east bridge (with the
// podium's stair and elevator to it) moved to the south ends at Division St, the fare line turned north-south; the roof
// deck; this camera note corrected (v1 said the hero 360 camera was over Chicago/Halsted).
// v3 (2026-12-10, Steven: "extend the brown line tracks"): the el from Chicago to Sedgwick with both stations; its
// centre line is now the mean of the two OSM tracks by nearest point (it turns west at Sedgwick, so no longer sampled by
// z) and carries the measured height; girders, rails and platforms are bars extruded along it (one quad a side per
// vertex of the centre line simplified to 4 cm) and the bents instanced, which made the Division stretch lighter too.
// Ties: one per track every 0.6 m on the Division stretch (as v2), one across both tracks every 1.2 m beyond it.
// v4 (2026-12-11, for the walkthrough video, brag-output/2026-12-11-division-orleans): fixes seen at eye level. The station
// house's Division St doorway open (its glass ran across it) and its west wall open where the passage meets it; the
// Ventra machines moved from behind the coffee bar to the east wall north of it, with screens; a café table and a person
// moved out of the doorway; the U stair's inner guards on both lanes; lit ceilings (the station house, with light panels,
// and the passage) and a lit platform-canopy soffit, since the film's sky light leaves faces turned down black.
// v5 (2026-12-11, Steven's review of the walkthrough): the passage 1.4 m nearer Division St and 0.6 m wider (z -12.0..-16.6);
// a hall at its west end, the stair rising from its north side 4.8 m from the elevator (now in its south-west corner,
// door east), no divider (v4's stair foot was 1.5 m from the elevator, too tight for two-way traffic); one upper landing
// for the stair, the elevator and the platform. The blade sign redrawn after CTA's (lit, the name top to bottom, the
// line bars, the access symbol); the fare gates (readers, turnstile arms, lamps, the wide gate's leaf and post), the
// Ventra machines (header, lit screen, slots, tray) and the coffee bar (slatted counter, teal band, pastry case,
// register, back bar with espresso machine, grinders, brewer, shelves, pendants) refined, its menu Chicago/Halsted's.
// v6 (2026-12-11, Steven's review of v2): the gates' readers tilted toward riders coming in (east), not away; the Division
// canopy's posts at the platform's outer edge; the west stair's railings open steel pickets, not glass; the west
// elevator's doors (brushed steel, below and above), a lit sign over each and a call button beside each.
// v7 (2026-12-11): checked with tools/scene-lint.mjs, which now reads this model's own check area (root.userData.lintArea:
// the box, floor seeds and people); its signs are groups marked userData.sign. Fixed from its findings: people sunk 10-15
// cm into the floors (they stand on them now), one over the track, one in a parked car; two platform signs hung into
// the windbreaks' roofs; faces flush with what they're on (the blade sign, the Ventra machines, the window menu); and
// flicker where floors overlapped flush (the upper landing and the east bridge on the platforms), the stair's rails
// through its treads, its soffits flush with them, posts through the mid landing, a canopy post inside the elevator's,
// the ground floor's walls (which also stood 25 cm off the floor) and slab, sidewalks over curbs. The walkthrough's
// people are here now, behind the `walkthrough` option (cab-ride.js turns it on with ?walkthrough).
// v8 (2026-12-12, Steven's review): the platforms 28 m further south (z +15..-111), across Division St, with a U stair off
// each one's south end down to Division's south side (the east one on PD 136's CTA easement), each with a high-barrier
// turnstile and Ventra reader at its foot (an unstaffed auxiliary entrance; no elevator: the north house is the accessible
// entrance); the tactile edge blue and at the platform's edge (v1-v7 yellow, behind a granite band); a wall under each
// platform's track-side edge, between the track and the platform; the library beside the station house, behind glass
// with doors between them, its street entrance at its west end, the tenants' lobby moved to the east end (v1-v7: station,
// lobby, library); the landscaping: street trees with forked trunks and lobed crowns (two species) in planted pits with
// hoop edges, corten planters at the CTA's and library's doors, beds beside the south stairs. Checked with scene-lint.
// v9 (2026-12-12): a maintenance walkway of steel grating between the tracks, the whole length drawn.
// Counts (v3; v4-v9 add a few thousand boxes): 134,576 triangles (50,968 of them the six riders), 58 materials (9 of them sign textures); userData.counts.
// With elSouth and elNorth off: 108,654 and 55. (v1: 129,610 and 50; v2: 134,962 and 55.)
import { peopleKit } from "../_lib/people.js";

export const DIVISION_ORLEANS_CENTRE = [-87.6368, 41.9038];     // Division St's centre line, 22 m east of the el
export const DIVISION_ORLEANS_BBOX = [-87.64040, 41.89490, -87.63545, 41.91060];   // [W, S, E, N]: the model, sidewalks to the el's ends (v3: Chicago to Sedgwick)
export const DIVISION_ORLEANS_GROUND_NAVD88 = 180.9;            // m, the street at the site (2022 LiDAR DTM)
const FILM_ORIGIN = [-87.620063, 41.863968];

// OpenStreetMap's two tracks (v3: Franklin St south of the Chicago station, round the S-curve at Chicago Ave and
// Institute Pl, north on the alley west of Orleans, round the curve west at Sedgwick to Hudson Ave), south to north,
// [lon, lat]: ways 1333501901, 1217577707, 1217577706, 1217577704, 59221035 and 1217577709, 33704092, 1217577691,
// 1217577711, 1217577713 (model-library/division-orleans/refs/tracks-v3.mjs), clipped at 41.89495 and -87.6403
const T_A = [[-87.6356477,41.8949500],[-87.6356536,41.8951846],[-87.6356819,41.8963070],[-87.6356827,41.8963571],[-87.6356852,41.8963864],[-87.6356950,41.8964453],[-87.6357381,41.8965588],[-87.6357711,41.8966117],[-87.6358135,41.8966684],[-87.6358802,41.8967294],[-87.6359222,41.8967629],[-87.6362928,41.8970589],[-87.6363337,41.8970915],[-87.6363675,41.8971218],[-87.6364339,41.8971870],[-87.6364713,41.8972337],[-87.6365012,41.8972849],[-87.6365210,41.8973315],[-87.6365324,41.8973662],[-87.6365447,41.8974286],[-87.6365538,41.8975476],[-87.6365581,41.8977157],[-87.6365724,41.8981037],[-87.6365848,41.8984351],[-87.6365989,41.8987797],[-87.6366453,41.8999962],[-87.6366839,41.9009615],[-87.6366929,41.9012461],[-87.6366938,41.9012762],[-87.6366918,41.9013361],[-87.6366849,41.9013899],[-87.6366767,41.9014511],[-87.6366626,41.9015212],[-87.6366316,41.9016239],[-87.6364767,41.9021152],[-87.6364652,41.9021717],[-87.6364591,41.9022176],[-87.6364578,41.9022838],[-87.6364642,41.9023462],[-87.6364737,41.9024024],[-87.6364918,41.9024649],[-87.6365208,41.9025309],[-87.6365583,41.9025968],[-87.6366502,41.9027178],[-87.6368047,41.9029190],[-87.6368812,41.9030195],[-87.6369192,41.9030764],[-87.6369481,41.9031278],[-87.6369714,41.9031775],[-87.6369954,41.9032474],[-87.6370100,41.9033050],[-87.6370204,41.9033570],[-87.6370245,41.9034363],[-87.6370366,41.9037031],[-87.6370946,41.9047139],[-87.6371053,41.9048817],[-87.6371111,41.9050519],[-87.6371290,41.9057356],[-87.6371314,41.9058218],[-87.6371443,41.9064426],[-87.6371721,41.9071152],[-87.6371982,41.9077036],[-87.6372235,41.9083496],[-87.6372459,41.9088658],[-87.6372707,41.9094357],[-87.6372784,41.9096350],[-87.6372881,41.9097913],[-87.6373102,41.9099018],[-87.6373243,41.9099551],[-87.6373670,41.9100507],[-87.6374059,41.9101104],[-87.6374408,41.9101534],[-87.6374819,41.9101954],[-87.6375212,41.9102297],[-87.6375957,41.9102842],[-87.6377008,41.9103397],[-87.6377978,41.9103768],[-87.6378786,41.9104001],[-87.6379339,41.9104129],[-87.6379958,41.9104229],[-87.6380481,41.9104300],[-87.6381012,41.9104335],[-87.6381845,41.9104343],[-87.6393016,41.9104184],[-87.6394484,41.9104204],[-87.6396303,41.9104283],[-87.6397639,41.9104326],[-87.6399412,41.9104382],[-87.6400923,41.9104360],[-87.6403000,41.9104329]];
const T_B = [[-87.6356889,41.8949500],[-87.6356952,41.8951839],[-87.6356985,41.8953070],[-87.6357270,41.8963565],[-87.6357307,41.8964019],[-87.6357437,41.8964600],[-87.6357770,41.8965475],[-87.6357879,41.8965665],[-87.6358382,41.8966371],[-87.6359094,41.8967055],[-87.6359542,41.8967414],[-87.6363178,41.8970341],[-87.6363981,41.8970988],[-87.6364828,41.8971803],[-87.6365129,41.8972157],[-87.6365498,41.8972761],[-87.6365643,41.8973097],[-87.6365764,41.8973534],[-87.6365881,41.8974175],[-87.6365947,41.8975473],[-87.6365977,41.8976428],[-87.6366153,41.8981044],[-87.6366292,41.8984423],[-87.6366499,41.8989798],[-87.6366749,41.8996626],[-87.6367038,41.9003796],[-87.6367268,41.9009610],[-87.6367388,41.9012464],[-87.6367388,41.9012825],[-87.6367355,41.9013559],[-87.6367290,41.9014170],[-87.6367205,41.9014671],[-87.6367087,41.9015241],[-87.6366966,41.9015658],[-87.6366667,41.9016620],[-87.6365760,41.9019461],[-87.6365407,41.9020657],[-87.6365131,41.9021529],[-87.6365066,41.9021954],[-87.6365013,41.9022502],[-87.6365039,41.9023133],[-87.6365105,41.9023589],[-87.6365264,41.9024270],[-87.6365483,41.9024866],[-87.6365730,41.9025401],[-87.6366048,41.9025901],[-87.6367421,41.9027716],[-87.6369220,41.9030048],[-87.6369603,41.9030622],[-87.6369855,41.9031087],[-87.6370100,41.9031615],[-87.6370296,41.9032113],[-87.6370479,41.9032752],[-87.6370613,41.9033402],[-87.6370652,41.9033890],[-87.6370681,41.9034366],[-87.6370803,41.9037020],[-87.6370893,41.9039105],[-87.6370960,41.9040683],[-87.6371370,41.9047129],[-87.6371468,41.9048664],[-87.6371547,41.9050496],[-87.6371709,41.9057337],[-87.6371739,41.9058239],[-87.6371912,41.9064426],[-87.6372169,41.9071125],[-87.6372412,41.9077036],[-87.6372676,41.9083492],[-87.6372894,41.9088658],[-87.6373135,41.9094354],[-87.6373227,41.9096353],[-87.6373321,41.9097887],[-87.6373457,41.9098780],[-87.6373672,41.9099470],[-87.6374082,41.9100377],[-87.6374467,41.9100949],[-87.6374743,41.9101313],[-87.6375162,41.9101758],[-87.6375640,41.9102169],[-87.6376394,41.9102682],[-87.6377409,41.9103195],[-87.6378347,41.9103543],[-87.6379183,41.9103762],[-87.6379967,41.9103914],[-87.6381002,41.9104025],[-87.6381975,41.9104039],[-87.6382736,41.9104021],[-87.6392736,41.9103861],[-87.6394445,41.9103884],[-87.6397653,41.9104023],[-87.6399779,41.9104055],[-87.6400903,41.9104038],[-87.6403000,41.9104006]];
// Cook County parcel 17-04-220-050 (the library's lot), [lon, lat]
const LOT = [[-87.6363453, 41.9039181], [-87.6369275, 41.9039091], [-87.6369403, 41.9043073], [-87.6363583, 41.9043162]];

const Z_S = 88.9, Z_N = -244.2;                 // the el's ends (41.9030, 41.9060) in the site frame
const TOR = 5.6, PLAT = 6.7, PW = 3.7, PIN = 3.55;  // top of rail; platform top; platform width; its track edge off the centre line
const P_S = 15, P_N = -111;                     // the platforms' south and north ends (z) (v8: 28 m further south, across Division St, to stairs on its south side; v1-v7 -13 and -139)
const GF = 6.7, PF = 3.6, NPOD = 3, TF = 3.1, NT = 26;   // first floor; podium floors above it; tower floor; tower floors
const LX0 = -11.4, LX1 = 36.2, LZ0 = -11.9, LZ1 = -56.6; // the podium (the lot, less a hair at the shared walls)
const TX0 = 5.5, TX1 = 35.5, TZ0 = -17, TZ1 = -41;       // the tower's plate
const PASS = [-12.0, -16.6];                    // the passage under the el (z), along the lot's south edge, between the bents at -9 and -24 (v5: 1.4 m nearer Division and 0.6 m wider; v2-v4 -13.4..-17.4)
const SST = 7.2;                                // (v8) the south stairs' reach south of the platforms' south ends
const BRIDGE = [-13.8, -17.8];                  // the bridge to the east platform (z), at its south end

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
const S = local(DIVISION_ORLEANS_CENTRE);

// the el's centre line (v3): track A resampled every 0.5 m, each point averaged with its nearest point on track B (the
// line turns west at Sedgwick, so it is no longer sampled by z), with its arc length s from the south end and its top of
// rail y
const TA = T_A.map((p) => S(...p)), TB = T_B.map((p) => S(...p));
const nearOn = (t, x, z) => {
  let best = null, bd = Infinity;
  for (let i = 0; i < t.length - 1; i++) {
    const [ax, az] = t[i], [bx, bz] = t[i + 1], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
    const f = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2)), px = ax + dx * f, pz = az + dz * f, d = (px - x) ** 2 + (pz - z) ** 2;
    if (d < bd) { bd = d; best = [px, pz]; }
  }
  return best;
};
// the top of rail above the street (v3): the 2022 LiDAR's DSM minus DTM on the centre line every 10 m
// (model-library/division-orleans/refs/along-v3.csv), less 0.2 m as at Division (v1 measured 5.8 there and drew the rail at 5.6), as
// [lat, m] knots; held at 5.6 m along the Division stretch (41.9030-41.9061) so its station is unchanged
const TOR_KNOTS = [[41.8949, 6.4], [41.8966, 6.4], [41.8970, 5.9], [41.8982, 5.9], [41.8990, 5.6], [41.8996, 5.4], [41.9003, 5.5],
  [41.9012, 5.6], [41.9017, 5.75], [41.9022, 5.8], [41.90300, 5.6], [41.9061, 5.6], [41.9075, 5.65], [41.9090, 5.7], [41.9100, 5.75], [41.9104, 5.8], [42, 5.8]];
const torAtLat = (lat) => { for (let i = 0; i < TOR_KNOTS.length - 1; i++) { const [a, ya] = TOR_KNOTS[i], [b, yb] = TOR_KNOTS[i + 1]; if (lat <= b) return ya + (yb - ya) * Math.max(0, (lat - a) / (b - a)); } return 5.8; };
const CL = [];
{
  let acc = 0, next = 0;
  const push = (x, z) => { const q = nearOn(TB, x, z), cx = (x + q[0]) / 2, cz = (z + q[1]) / 2; CL.push({ x: cx, z: cz, y: torAtLat(DIVISION_ORLEANS_CENTRE[1] - cz / 111070) }); };
  for (let i = 0; i < TA.length - 1; i++) {
    const [ax, az] = TA[i], [bx, bz] = TA[i + 1], L = Math.hypot(bx - ax, bz - az);
    while (next <= acc + L) { const f = (next - acc) / (L || 1); push(ax + (bx - ax) * f, az + (bz - az) * f); next += 0.5; }
    acc += L;
  }
  const [lx, lz] = TA[TA.length - 1]; push(lx, lz);
}
CL[0].s = 0;
for (let i = 1; i < CL.length; i++) CL[i].s = CL[i - 1].s + Math.hypot(CL[i].x - CL[i - 1].x, CL[i].z - CL[i - 1].z);
const LEN = CL[CL.length - 1].s;
// position, top of rail (y) and frame at arc length s: t points north along the line, r to its right (east; north on the
// westward stretch at Sedgwick)
function at(s, off = 0) {
  s = Math.max(0, Math.min(LEN, s));
  let lo = 0, hi = CL.length - 2;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (CL[m].s <= s) lo = m; else hi = m - 1; }
  const a = CL[lo], b = CL[lo + 1], f = (s - a.s) / (b.s - a.s || 1);
  const L = Math.hypot(b.x - a.x, b.z - a.z) || 1, tx = (b.x - a.x) / L, tz = (b.z - a.z) / L;
  const rx = -tz, rz = tx;
  return { x: a.x + (b.x - a.x) * f + rx * off, z: a.z + (b.z - a.z) * f + rz * off, y: a.y + (b.y - a.y) * f, tx, tz, rx, rz };
}
// arc length at z (the Division stretch only, where z falls monotonically), and nearest to a [lon, lat]
const sAtZ = (z) => { for (let i = 0; i < CL.length - 1; i++) if (CL[i + 1].z <= z) return CL[i].s + (CL[i].z - z) / (CL[i].z - CL[i + 1].z) * (CL[i + 1].s - CL[i].s); return LEN; };
const sNear = (lon, lat) => { const [x, z] = S(lon, lat); let bi = 0, bd = Infinity; CL.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; bi = i; } }); return CL[bi].s; };
export const divisionOrleansCentreline = () => CL.map((p) => [p.x, p.z]);
const sZS = sAtZ(Z_S), sZN = sAtZ(Z_N);          // the Division stretch (v1-v2's whole el)
// the streets under the el (OSM centre lines crossing it), with half their curb-to-curb width (ASSUMED, 4.5-8 m)
const XING = [["Superior", -87.63568, 41.89558, 5.5], ["Chicago", -87.63577, 41.89657, 8], ["Institute", -87.63656, 41.89739, 4.5],
  ["Chestnut", -87.63660, 41.89817, 5.5], ["Locust", -87.63663, 41.89895, 4.5], ["Walton", -87.63666, 41.89973, 5.5], ["Oak", -87.63669, 41.90050, 5.5],
  ["Wendell", -87.63672, 41.90130, 4.5], ["Hill", -87.63651, 41.90207, 4.5], ["Elm", -87.63677, 41.90285, 5.5], ["Goethe", -87.63715, 41.90569, 5.5],
  ["Evergreen", -87.63718, 41.90667, 5.5], ["Schiller", -87.63722, 41.90763, 5.5], ["Orleans", -87.63760, 41.91026, 5.5], ["Sedgwick", -87.63856, 41.91041, 6],
  ["Hudson", -87.63977, 41.91042, 5]].map(([name, lon, lat, hw]) => ({ name, s: sNear(lon, lat), hw }));
// the two stations' platforms (s ranges): Chicago, 130 m south from Chicago Ave's south half (OSM ways 190663109 and
// 190663111 run 41.89521-41.89652); Sedgwick, OSM ways 190640266 and 190640272 (-87.63973 to -87.63816, 130 m)
const CHI = [sNear(-87.6357, 41.8965) - 130, sNear(-87.6357, 41.8965)];
const SED = [sNear(-87.63816, 41.9104), sNear(-87.63973, 41.9104)];
const inStation = (s) => (s >= CHI[0] - 1 && s <= CHI[1] + 1) || (s >= SED[0] - 1 && s <= SED[1] + 1);

// The footprints that clear the city layer's buildings and trees (rings [x0, z0, x1, z1, ..., x0, z0], local metres from
// `origin`): the library's lot (OSM ways 210680471 and 210680616), and the el with its platforms, the whole length drawn
// (v3: pass the builder's elSouth / elNorth to match it).
export function divisionOrleansSite(origin = FILM_ORIGIN, { elSouth = true, elNorth = true } = {}) {
  const L = local(origin), [ox, oz] = L(...DIVISION_ORLEANS_CENTRE);
  const lot = LOT.map((p) => L(...p)).flat();
  const s0 = elSouth ? 0 : sZS, s1 = elNorth ? LEN : sZN;
  const div = (s) => s >= sZS - 1 && s <= sZN + 1, st = (z) => z <= P_S + 1 && z >= P_N - 1;
  const sst = (z) => z <= P_S + SST + 1 && z >= P_S - 2;   // (v8) the south stairs, either side
  const he = (p) => (div(p.s) ? (sst(p.z) ? PIN + PW + 2.6 : st(p.z) ? PIN + PW + 0.4 : 4.2) : inStation(p.s) ? PIN + PW + 1.2 : 4.4);
  const hw = (p) => (div(p.s) ? (p.z <= -11 && p.z >= -28 ? PIN + PW + 5.8 : sst(p.z) ? PIN + PW + 2.6 : st(p.z) ? PIN + PW + 0.6 : 4.2)   // (the west stair and hall)
    : inStation(p.s) ? PIN + PW + 1.2 : 4.4);
  const east = [], west = [];
  const pts = CL.filter((p, i) => p.s >= s0 && p.s <= s1 && (i % 8 === 0 || i === CL.length - 1));
  for (const p of pts) {
    const e = he(p), w = hw(p), f = at(p.s);
    east.push(ox + p.x + f.rx * e, oz + p.z + f.rz * e); west.unshift(ox + p.x - f.rx * w, oz + p.z - f.rz * w);
  }
  const el = [...east, ...west]; el.push(el[0], el[1]);
  return [[...lot, lot[0], lot[1]], el];
}

export function buildDivisionOrleans({ THREE, origin = FILM_ORIGIN, station = true, tower = true, el = true, elSouth = true, elNorth = true, trees = true, street = true, walkthrough = false }) {
  const root = new THREE.Group();
  root.name = "division-orleans";
  const [ox, oz] = local(origin)(...DIVISION_ORLEANS_CENTRE);
  root.position.set(ox, 0, oz);

  // materials: one per look, matte (the Development Map: roughness >= 0.5, metalness <= 0.2)
  const M = {};
  const mat = (name, color, o = {}) => M[name] || (M[name] = new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0.05, ...o, name }));
  const glass = (name, color, opacity) => mat(name, color, { roughness: 0.5, metalness: 0.2, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });
  // merged static geometry: per material, a list of boxes
  const parts = new Map();
  const add = (g, m) => { if (!parts.has(m)) parts.set(m, []); parts.get(m).push(g); };
  const tmp = new THREE.Object3D();
  // an axis-aligned box: centre (x, y, z), size (w, h, d), turned ry about y
  const box = (m, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    tmp.position.set(x, y, z); tmp.rotation.set(rx, ry, rz, "YXZ"); tmp.scale.set(1, 1, 1); tmp.updateMatrix();
    g.applyMatrix4(tmp.matrix); add(g, m);
  };
  // a box spanning y0..y1 between two plan points (a, b), w wide
  const span = (m, ax, az, bx, bz, y0, y1, w) => {
    const L = Math.hypot(bx - ax, bz - az); if (L < 1e-3) return;
    box(m, (ax + bx) / 2, (y0 + y1) / 2, (az + bz) / 2, L, y1 - y0, w, Math.atan2(-(bz - az), bx - ax));
  };
  // a box along the el between arc lengths s0..s1 at offset off, split into <= 4 m pieces (they follow the curve)
  const along = (m, s0, s1, off, y0, y1, w, step = 4) => {
    const n = Math.max(1, Math.ceil((s1 - s0) / step));
    for (let k = 0; k < n; k++) { const a = at(s0 + (s1 - s0) * k / n, off), b = at(s0 + (s1 - s0) * (k + 1) / n, off); span(m, a.x, a.z, b.x, b.z, y0, y1, w); }
  };
  // a railing of open steel pickets (v6): a handrail at 1.05 m, a bottom rail at 0.25 m, posts every 1.5 m and pickets 0.12 m
  // apart, from [x, z, y] to [x, z, y] (y: the stair's pitch line or the landing's floor)
  const picket = ([ax, az, ay], [bx, bz, by]) => {
    const PICK = mat("stair-railing", 0x33383c, { roughness: 0.5, metalness: 0.3 });
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 0.12)), every = Math.round(1.5 / (L / n));
    for (const h of [0.25, 1.05]) {
      if (Math.abs(by - ay) < 1e-3) span(PICK, ax, az, bx, bz, ay + h - 0.025, ay + h + 0.025, 0.05);
      else { const d = Math.hypot(L, by - ay), q = [(bx - ax) / L, (bz - az) / L];
        // (a sloped rail: along the run, tilted up by its pitch; Euler YXZ: turned to the run, then tilted about its local z)
        box(PICK, (ax + bx) / 2, (ay + by) / 2 + h, (az + bz) / 2, d, 0.05, 0.05, Math.atan2(-q[1], q[0]), 0, Math.atan2(by - ay, L)); }
    }
    for (let k = 0; k <= n; k++) {
      const f = k / n, post = k % every === 0 || k === n;
      box(PICK, ax + (bx - ax) * f, ay + (by - ay) * f + 0.575, az + (bz - az) * f, post ? 0.06 : 0.02, 0.95, post ? 0.06 : 0.02);
    }
  };
  const inst = [];   // [geometry, material, matrices]
  const instanced = (geo, m, mats) => { if (mats.length) inst.push([geo, m, mats]); };
  const mtx = (x, y, z, ry = 0, sx = 1, sy = 1, sz = 1) => { tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(sx, sy, sz); tmp.updateMatrix(); return tmp.matrix.clone(); };

  // canvas signs
  const sign = (wM, hM, draw) => {
    const W = 1024, H = Math.max(64, Math.round(W * hM / wM)), cv = document.createElement("canvas");
    cv.width = W; cv.height = H; draw(cv.getContext("2d"), W, H);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7, metalness: 0 });
  };
  const lit = (m, k = 0.6) => { m.emissive = new THREE.Color(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = k; return m; };   // (v5) a sign lit from within
  const font = (x, px, w = "bold") => { x.font = `${w} ${Math.round(px)}px Helvetica, Arial, sans-serif`; };
  const signs = [];   // [material, w, h, x, y, z, ry]
  // (v7: each sign a group marked userData.sign = { w, h } round its face, a plane facing the group's +z, so the film's
  // tools/scene-lint.mjs checks it)
  const plane = (m, w, h, x, y, z, ry) => { const g = new THREE.Group(), p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); g.position.set(x, y, z); g.rotation.y = ry; g.userData.sign = { w, h }; g.add(p); root.add(g); };

  const STEEL = mat("el-steel", 0x3d4246);              // the el's structure, CTA's dark gray
  const CONC = mat("concrete", 0xb8b4ab, { roughness: 0.9 });
  const SIDEWALK = mat("sidewalk", 0xc4c0b6, { roughness: 0.95 });

  // ---------------------------------------------------------------- the el
  // v3: from just south of the Chicago station (41.8950) to just west of Sedgwick (Hudson Ave), on OSM's alignment, at
  // the LiDAR's height (at(s).y); `elSouth` / `elNorth` draw the stretches south of 41.9030 and north of 41.9061
  const sDiv = sAtZ(0), sLo = elSouth ? 0 : sZS, sHi = elNorth ? LEN : sZN;
  const bents = [];
  for (let z = 7; z <= Z_S - 4; z += 15) bents.push(sAtZ(z));
  for (let z = -9; z >= Z_N + 4; z -= 15) bents.push(sAtZ(z));
  // v3: on from the Division stretch's end bents every 15 m, but never in a street: a bent at each curb instead
  const walk = (from, to, dir) => {
    let s = from;
    for (;;) {
      let n = s + dir * 15;
      const c = XING.find((q) => Math.abs(n - q.s) <= q.hw + 0.8);
      if (c) { const near = c.s - dir * (c.hw + 0.8); if (Math.abs(near - s) > 4) bents.push(near); n = c.s + dir * (c.hw + 0.8); }
      if (dir > 0 ? n > to - 2 : n < to + 2) break;
      bents.push(n); s = n;
    }
  };
  if (el && elSouth) walk(Math.min(...bents), sLo, -1);
  if (el && elNorth) walk(Math.max(...bents), sHi, 1);
  // a w x (y1 - y0) bar along the el between arc lengths s0..s1 at offset off, its heights given as at Division (top of
  // rail 5.6) and carried on the measured profile; one quad per side per kept vertex of the centre line (simplified to
  // 4 cm), top and sides, the bottom if `under`, and end caps
  const keep = new Uint8Array(CL.length); keep[0] = keep[CL.length - 1] = 1;
  for (const stk = [[0, CL.length - 1]]; stk.length;) {
    const [a, b] = stk.pop(), A = CL[a], B = CL[b], dx = B.x - A.x, dz = B.z - A.z, dyy = B.y - A.y, L2 = dx * dx + dz * dz || 1;
    let dm = 0, im = -1;
    for (let i = a + 1; i < b; i++) { const P = CL[i], f = ((P.x - A.x) * dx + (P.z - A.z) * dz) / L2, d = Math.hypot(P.x - A.x - dx * f, P.z - A.z - dz * f, 3 * (P.y - A.y - dyy * f)); if (d > dm) { dm = d; im = i; } }
    if (dm > 0.04 && im > 0) { keep[im] = 1; stk.push([a, im], [im, b]); }
  }
  const KS = CL.filter((p, i) => keep[i]).map((p) => p.s);
  const extrude = (m, s0, s1, off, y0, y1, w, under = false) => {
    s0 = Math.max(s0, 0); s1 = Math.min(s1, LEN); if (s1 - s0 < 0.1) return;
    const ss = [s0, ...KS.filter((s) => s > s0 + 0.05 && s < s1 - 0.05), s1], pos = [], nor = [];
    const quad = (a, b, c, d) => {
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1;
      pos.push(...a, ...b, ...c, ...a, ...c, ...d); for (let k = 0; k < 6; k++) nor.push(n[0] / l, n[1] / l, n[2] / l);
    };
    const sec = (F) => { const p = (o, y) => [F.x + F.rx * o, y + F.y - TOR, F.z + F.rz * o]; return [p(off - w / 2, y0), p(off + w / 2, y0), p(off - w / 2, y1), p(off + w / 2, y1)]; };
    let [a0, b0, c0, d0] = sec(at(ss[0]));
    quad(a0, b0, d0, c0);
    for (let k = 1; k < ss.length; k++) {
      const [a1, b1, c1, d1] = sec(at(ss[k]));
      quad(c0, d0, d1, c1); quad(b0, b1, d1, d0); quad(a1, a0, c0, c1); if (under) quad(a0, a1, b1, b0);
      [a0, b0, c0, d0] = [a1, b1, c1, d1];
    }
    quad(b0, a0, c0, d0);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); add(g, m);
  };
  // a box with only some faces (0 +x, 1 -x, 2 +y, 3 -y, 4 +z, 5 -z), for instanced parts whose other faces never show
  const trim = (g, faces) => { const idx = g.index.array, out = []; for (const f of faces) out.push(...idx.slice(f * 6, f * 6 + 6)); g.setIndex(out); return g; };
  const cols = [], colGeo = trim(new THREE.BoxGeometry(0.55, 1, 0.55), [0, 1, 4, 5]);
  if (el) {
    const TIE = mat("ties", 0x4a3b2e, { roughness: 0.95 }), RAIL = mat("rail", 0x6b6662, { roughness: 0.55, metalness: 0.2 });
    const COVER = mat("third-rail-cover", 0xd8cfa6, { roughness: 0.8 });
    const foots = [], caps = [];
    for (const s of bents) {
      if (s < sLo - 1 || s > sHi + 1) continue;
      const F = at(s), dy = F.y - TOR, h = 3.7 + dy;
      for (const off of [-3.1, 3.1]) { const x = F.x + F.rx * off, z = F.z + F.rz * off; cols.push(mtx(x, h / 2, z, Math.atan2(-F.tz, F.tx), 1, h, 1)); foots.push(mtx(x, 0.15, z, Math.atan2(-F.tz, F.tx))); }
      caps.push(mtx(F.x, 3.65 + dy, F.z, Math.atan2(-F.rz, F.rx), 7.2, 0.9, 0.6));
    }
    instanced(trim(new THREE.BoxGeometry(1.1, 0.3, 1.1), [0, 1, 2, 4, 5]), CONC, foots);
    instanced(new THREE.BoxGeometry(1, 1, 1), STEEL, caps);
    // four plate girders and the deck's edge angles; deeper girders (to 3.9 m above the street, ASSUMED) over each street
    for (const off of [-2.6, -1.1, 1.1, 2.6]) extrude(STEEL, sLo, sHi, off, 4.1, 5.27, 0.4, true);
    for (const off of [-3.5, 3.5]) extrude(STEEL, sLo, sHi, off, 4.9, 5.3, 0.15, true);
    for (const q of XING) {
      if (q.s < sLo || q.s > sHi || (q.s > sZS && q.s < sZN)) continue;
      const yb = 3.9 - (at(q.s).y - TOR); if (yb > 3.98) continue;
      for (const off of [-2.6, -1.1, 1.1, 2.6]) extrude(STEEL, q.s - q.hw - 0.8, q.s + q.hw + 0.8, off, Math.max(yb, 3.4), 4.12, 0.42, true);
    }
    // ties: one per track every 0.6 m along the Division stretch (as v2); beyond it, ties across both tracks every 1.2 m
    // (v3, to fit the triangle budget; they read the same from the air)
    const ties = [], tieGeo = trim(new THREE.BoxGeometry(2.6, 0.18, 0.23), [2, 4, 5]), wide = [], wideGeo = trim(new THREE.BoxGeometry(6.2, 0.18, 0.25), [2, 4, 5]);
    for (const t of [-1.85, 1.85]) for (let s = Math.max(sZS, sLo) + 0.3; s < Math.min(sZN, sHi); s += 0.6) { const p = at(s, t); ties.push(mtx(p.x, 5.36 + p.y - TOR, p.z, Math.atan2(-p.tz, p.tx) + Math.PI / 2)); }
    for (let s = sLo + 0.6; s < sHi; s += 1.2) { if (s > sZS && s < sZN) continue; const p = at(s); wide.push(mtx(p.x, 5.36 + p.y - TOR, p.z, Math.atan2(-p.tz, p.tx) + Math.PI / 2)); }
    for (const t of [-1.85, 1.85]) {
      for (const g of [-0.7175, 0.7175]) extrude(RAIL, sLo, sHi, t + g, 5.45, TOR, 0.07);
      const tr = t < 0 ? 1.25 : -1.25;   // the third rail between the tracks (away from the side platforms)
      extrude(RAIL, sLo, sHi, t + tr, 5.45, 5.55, 0.08); extrude(COVER, sLo, sHi, t + tr, 5.62, 5.65, 0.25);
    }
    instanced(tieGeo, TIE, ties); instanced(wideGeo, TIE, wide);
    // (v9, Steven 2026-12-12: "decking between the two tracks, because sometimes employees have to walk here for
    // maintenance") a walkway of galvanized steel grating down the middle, between the third rails' covers (0.84 m wide, on
    // the ties, 5.40-5.47 m), on a steel stringer each side where the Division stretch's ties stop short of the middle;
    // cross bars every 0.6 m to read as grating
    const GRATE = mat("walkway-grating", 0x8c8f8f, { roughness: 0.7, metalness: 0.35 });
    extrude(GRATE, sLo, sHi, 0, 5.40, 5.47, 0.84, true);
    for (const o of [-0.38, 0.38]) extrude(STEEL, Math.max(sZS, sLo), Math.min(sZN, sHi), o, 5.27, 5.40, 0.08, true);
    const bars = [];
    for (let s = sLo + 0.3; s < sHi; s += 0.6) { const p = at(s); bars.push(mtx(p.x, 5.475 + p.y - TOR, p.z, Math.atan2(-p.tz, p.tx) + Math.PI / 2)); }
    instanced(trim(new THREE.BoxGeometry(0.84, 0.012, 0.03), [2, 4, 5]), mat("walkway-bar", 0x6f7272, { roughness: 0.6, metalness: 0.4 }), bars);

    // v3: the Chicago and Sedgwick stations, as rebuilt in the Brown Line Capacity Expansion (2006-09), kept lighter
    // than Division: side platforms outside the deck on their own columns, CTA's concrete deck with a granite edge and
    // tactile strip, mesh guardrails, a canopy with the brown band, name signs; no riders, windbreaks or end gates
    const PLATE = mat("platform", 0xa9a59d, { roughness: 0.9 }), GRANITE = mat("granite-edge", 0x8b8885, { roughness: 0.7 });
    const TACT = mat("tactile", 0xe4b521, { roughness: 0.8 }), MESH = glass("guard-mesh", 0x2f3336, 0.55);
    const RAILM = mat("rail-steel", 0x6e7377, { roughness: 0.5, metalness: 0.2 }), ROOF = mat("canopy-roof", 0x4d5357, { roughness: 0.6, metalness: 0.15 });
    const BROWN = mat("brown-line", 0x62361b, { roughness: 0.6 }), FRAME = FRAME0(), SG = SGLASS0();
    const posts = [];
    const nameSign = (name) => sign(3.2, 0.5, (x, W, H) => {
      x.fillStyle = "#1d1f21"; x.fillRect(0, 0, W, H); x.fillStyle = "#62361b"; x.fillRect(0, H * 0.84, W * 0.5, H * 0.16);
      x.fillStyle = "#522398"; x.fillRect(W * 0.5, H * 0.84, W * 0.5, H * 0.16);   // the Brown and Purple lines
      x.fillStyle = "#fff"; font(x, H * 0.56); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(name, W / 2, H * 0.42);
    });
    const sideStation = (sA, sB, cA, cB, signM) => {
      for (const side of [-1, 1]) {
        extrude(PLATE, sA, sB, side * (PIN + PW / 2), PLAT - 0.35, PLAT, PW, true);
        extrude(mat("tactile-blue", 0x1f5fae, { roughness: 0.8 }), sA, sB, side * (PIN + 0.3), PLAT, PLAT + 0.015, 0.6);   // (v8: blue, at the edge)
        extrude(mat("fascia", 0x55504a, { roughness: 0.7 }), sA, sB, side * (PIN + 0.05), 4.9, PLAT - 0.35, 0.1);   // (v8) the wall under the edge
        extrude(MESH, sA, sB, side * (PIN + PW - 0.05), PLAT, PLAT + 1.1, 0.04);
        extrude(RAILM, sA, sB, side * (PIN + PW - 0.05), PLAT + 1.1, PLAT + 1.16, 0.07);
        extrude(ROOF, cA, cB, side * (PIN + PW / 2 + 0.3), PLAT + 3.0, PLAT + 3.2, PW + 0.6, true);
        extrude(BROWN, cA, cB, side * (PIN + PW + 0.62), PLAT + 2.85, PLAT + 3.2, 0.04);
        for (let s = cA + 1; s < cB; s += 7.5) { const F = at(s, side * (PIN + PW - 0.5)); posts.push(mtx(F.x, PLAT + 1.5 + F.y - TOR, F.z, 0, 1, 3.0, 1)); }
        for (const f of [0.2, 0.5, 0.8]) {   // name signs hung under the canopy, facing the track, and their backs
          const F = at(cA + (cB - cA) * f, side * (PIN + 1.0)), nx = -F.rx * side, nz = -F.rz * side, y = PLAT + 2.55 + F.y - TOR;
          signs.push([signM, 3.2, 0.5, F.x + nx * 0.02, y, F.z + nz * 0.02, Math.atan2(nx, nz)], [signM, 3.2, 0.5, F.x - nx * 0.02, y, F.z - nz * 0.02, Math.atan2(-nx, -nz)]);
        }
        for (const s of bents) if (s >= sA - 1 && s <= sB + 1) {   // the platform's own columns, and a beam back to the bent
          const F = at(s, side * (PIN + PW - 0.4)), h = PLAT - 0.35 + F.y - TOR, a = at(s, side * 3.1);
          cols.push(mtx(F.x, h / 2, F.z, Math.atan2(-F.tz, F.tx), 1, h, 1)); span(STEEL, a.x, a.z, F.x, F.z, h - 0.6, h, 0.4);
        }
      }
    };
    if (elSouth) {
      // Chicago (300 W Chicago Ave): the platforms over Franklin St and Superior St; the station house at street level under
      // them on Chicago Ave's south side (glass and steel, 14 x 6 m, ASSUMED from the 2009 design's look)
      const signM = nameSign("Chicago"), cN = XING.find((q) => q.name === "Chicago").s;
      sideStation(CHI[0], CHI[1], CHI[1] - 80, CHI[1] - 2, signM);
      const h1 = cN - 9.5, h0 = h1 - 14, F = at((h0 + h1) / 2), ry = Math.atan2(-F.tz, F.tx);
      box(SG, F.x, 2.0, F.z, 14, 4.0, 6.0, ry); box(FRAME, F.x, 4.15, F.z, 14.4, 0.3, 6.4, ry);
      for (let k = 0; k <= 7; k++) for (const o of [-3.02, 3.02]) { const p = at(h0 + k * 2, o); box(FRAME, p.x, 2.0, p.z, 0.12, 4.0, 0.12, ry); }
      const N = at(h1 + 0.06); signs.push([signM, 3.2, 0.5, N.x, 3.4, N.z, Math.atan2(N.tx, N.tz)]);
    }
    if (elNorth) {
      // Sedgwick (1536 N Sedgwick St): the platforms on the westward stretch, over Sedgwick St; the historic 1900 station
      // house (restored 2009) at street level under the tracks on Sedgwick's west side, brick with a stone cornice
      // (12 x 9 m, 4.1 m tall, ASSUMED)
      const signM = nameSign("Sedgwick"), cS = XING.find((q) => q.name === "Sedgwick").s;
      sideStation(SED[0], SED[1], SED[0] + 8, SED[0] + 83, signM);
      const BRICK = mat("brick-historic", 0x8a4a35, { roughness: 0.9 });
      const h0 = cS + 6.8, h1 = h0 + 12, F = at((h0 + h1) / 2), ry = Math.atan2(-F.tz, F.tx);
      box(BRICK, F.x, 2.0, F.z, 12, 4.0, 9, ry); box(CONC, F.x, 4.1, F.z, 12.4, 0.25, 9.4, ry); box(CONC, F.x, 0.5, F.z, 12.1, 1.0, 9.1, ry);
      const E = at(h0 - 0.06), ex = -E.tx, ez = -E.tz;   // the front, facing Sedgwick St (east)
      for (const o of [-2.8, 0, 2.8]) { const p = at(h0 - 0.08, o); box(FRAME, p.x, o ? 2.2 : 1.4, p.z, 0.06, o ? 1.6 : 2.6, o ? 1.4 : 1.8, ry); }
      signs.push([signM, 3.2, 0.5, E.x + ex * 0.06, 3.35, E.z + ez * 0.06, Math.atan2(ex, ez)]);
    }
    instanced(new THREE.BoxGeometry(0.25, 1, 0.25), FRAME, posts);
  }
  instanced(colGeo, STEEL, cols);

  // ---------------------------------------------------------------- the station: platforms
  const P = peopleKit({ THREE }), crowd = [];
  const lintPeople = [];   // (v7) where each person stands and what kind (for the linter's radii), in the site's frame
  const floorY = (x, z) => (z > LZ0 ? 0.15 : x > LX0 ? 0.1 : 0.12);   // (v7) street level: the sidewalks, the ground floor, the passage and hall
  const person = (g, x, z, ry, y = null, kind = "standing") => { y ??= floorY(x, z); g.position.set(x, y, z); g.rotation.y = ry; crowd.push(g); lintPeople.push({ position: [x, y, z], kind, radius: { wheelchair: 0.6, stroller: 0.7 }[kind] ?? 0.3 }); };
  if (station) {
    const sS = sAtZ(P_S), sN = sAtZ(P_N);
    const PLATE = mat("platform", 0xa9a59d, { roughness: 0.9 }), GRANITE = mat("granite-edge", 0x8b8885, { roughness: 0.7 });
    const TACT = mat("tactile", 0xe4b521, { roughness: 0.8 }), FASCIA = mat("fascia", 0x55504a, { roughness: 0.7 }), TACTB = mat("tactile-blue", 0x1f5fae, { roughness: 0.8 });
    const MESH = glass("guard-mesh", 0x2f3336, 0.55), RAILM = mat("rail-steel", 0x6e7377, { roughness: 0.5, metalness: 0.2 });
    const ROOF = mat("canopy-roof", 0x4d5357, { roughness: 0.6, metalness: 0.15 }), SOFFIT = mat("canopy-soffit", 0xd9d6cf, { roughness: 0.7, emissive: 0xd9d6cf, emissiveIntensity: 0.3 });   // (v4: lit, as the viaducts' soffits are; the sky light leaves faces turned down black)
    const WB = glass("windbreak-glass", 0xc9dde3, 0.35), WOOD = mat("wood", 0x9a6b43, { roughness: 0.75 });
    const BROWN = mat("brown-line", 0x62361b, { roughness: 0.6 });
    const nameSign = sign(3.0, 0.5, (x, W, H) => {
      x.fillStyle = "#2b2d2f"; x.fillRect(0, 0, W, H); x.fillStyle = "#62361b"; x.fillRect(0, 0, H * 0.35, H); x.fillStyle = "#522398"; x.fillRect(W - H * 0.35, 0, H * 0.35, H);
      x.fillStyle = "#fff"; x.textBaseline = "middle"; font(x, H * 0.62); x.fillText("Division", H * 0.6, H / 2);
    });
    const FRAME = mat("station-frame", 0x2c3034, { roughness: 0.6, metalness: 0.15 });
    const keepOut = sign(0.6, 0.45, (x, W, H) => {   // the end gates' sign (CTA's black-on-white staff-only plate, red band)
      x.fillStyle = "#f4f2ee"; x.fillRect(0, 0, W, H); x.fillStyle = "#c8102e"; x.fillRect(0, 0, W, H * 0.3);
      x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; font(x, H * 0.16); x.fillText("NO TRESPASSING", W / 2, H * 0.155);
      x.fillStyle = "#1d1f21"; font(x, H * 0.12); x.fillText("Authorized personnel only", W / 2, H * 0.47);
      font(x, H * 0.085, "normal"); x.fillText("Do not enter the track area", W / 2, H * 0.64); x.fillText("Violators will be prosecuted", W / 2, H * 0.76);
      x.fillStyle = "#00a1de"; x.beginPath(); x.arc(W / 2, H * 0.9, H * 0.065, 0, 7); x.fill(); x.fillStyle = "#fff"; font(x, H * 0.05); x.fillText("cta", W / 2, H * 0.905);
    });
    const posts = [], postGeo = new THREE.BoxGeometry(0.06, 1.1, 0.06);
    for (const side of [1, -1]) {
      const o0 = side * PIN, o1 = side * (PIN + PW), om = (o0 + o1) / 2;
      along(PLATE, sS, sN, om, PLAT - 0.3, PLAT, PW);
      along(TACTB, sS, sN, side * (PIN + 0.3), PLAT, PLAT + 0.012, 0.6);   // (v8: blue, at the edge; v1-v7 yellow, behind a granite band)
      along(FASCIA, sS, sN, side * (PIN + 0.05), 4.95, PLAT - 0.33, 0.1);   // (v8) the wall between the track and the platform, under its edge
      along(FASCIA, sS, sN, o1, PLAT - 0.9, PLAT - 0.31, 0.12);   // (v7: below the slab's edge, which it overlapped)
      along(STEEL, sS, sN, side * (PIN + PW - 0.4), PLAT - 0.9, PLAT - 0.3, 0.35);   // the outer stringer
      for (const s of bents) if (s >= sS - 1 && s <= sN + 1) {
        const p = at(s, side * (PIN + PW - 0.4)); box(STEEL, p.x, (PLAT - 0.3) / 2, p.z, 0.4, PLAT - 0.9, 0.4, Math.atan2(-p.tz, p.tx));   // (v7: on its footing, not down through it)
        box(CONC, p.x, 0.19, p.z, 0.9, 0.22, 0.9);   // (v8: its underside off the ground's and the sidewalk's)
        const a = at(s, side * 3.3), b = at(s, side * (PIN + PW - 0.2)); span(STEEL, a.x, a.z, b.x, b.z, PLAT - 0.95, PLAT - 0.3, 0.3);
      }
      // the guardrail along the outer edge, with gaps for the west stair and elevator and the east bridge
      const gaps = side > 0 ? [[BRIDGE[1] - 0.2, BRIDGE[0] + 0.2]] : [[-21.6, -12.2]];   // west: the stair and elevator's upper landing (v5)
      const runs = [[sS, sN]];
      for (const [z1, z0] of gaps) { const r = runs.pop(), a = sAtZ(z0), b = sAtZ(z1); runs.push([r[0], a], [b, r[1]]); }
      for (const [a, b] of runs) {
        along(MESH, a, b, side * (PIN + PW - 0.1), PLAT + 0.1, PLAT + 1.05, 0.02, 6);
        along(RAILM, a, b, side * (PIN + PW - 0.1), PLAT + 1.05, PLAT + 1.1, 0.06, 6);
        for (let s = a; s <= b; s += 1.6) { const p = at(s, side * (PIN + PW - 0.1)); posts.push(mtx(p.x, PLAT + 0.55, p.z)); }
      }
      // the canopy over the platform's south 60 m: posts at its outer edge, a roof rising toward the track
      const cS = sAtZ(12), cN = sAtZ(-58);   // (v8: z +12..-58, over Division and the north access; v1-v7 -16..-76)
      for (let s = cS; s <= cN + 0.1; s += 6) {
        const p = at(s, side * (PIN + PW - 0.12)); box(STEEL, p.x, PLAT + 1.65, p.z, 0.25, 3.3, 0.25);   // (v6: at the outer edge, by the guardrail; v1-v5 0.7 m in)
        const a = at(s, side * (PIN + 0.4)), b = at(s, side * (PIN + PW + 0.2)); span(STEEL, a.x, a.z, b.x, b.z, PLAT + 3.05, PLAT + 3.3, 0.18);
      }
      const tilt = side * 0.06;
      for (let k = 0; k < 15; k++) {
        const a = at(cS + (cN - cS) * k / 15, side * (PIN + PW / 2 - 0.1)), b = at(cS + (cN - cS) * (k + 1) / 15, side * (PIN + PW / 2 - 0.1));
        const L = Math.hypot(b.x - a.x, b.z - a.z), ry = Math.atan2(-(b.z - a.z), b.x - a.x);
        box(ROOF, (a.x + b.x) / 2, PLAT + 3.45, (a.z + b.z) / 2, L, 0.12, PW + 0.8, ry, tilt);
        box(SOFFIT, (a.x + b.x) / 2, PLAT + 3.37, (a.z + b.z) / 2, L - 0.03, 0.04, PW + 0.6, ry, tilt);
      }
      along(ROOF, cS, cN, side * (PIN + 0.05), PLAT + 3.3, PLAT + 3.75, 0.1);   // the fascia toward the track
      // "Division" signs hung under the canopy, both faces, every 18 m; and on the windbreaks
      for (const s of [3, -22, -50].map(sAtZ)) {   // (v7: clear of the windbreaks; v1-v6 hung one into one's roof at z -40)
        const p = at(s, side * (PIN + PW / 2)), ry = Math.atan2(-p.tz, p.tx);
        box(STEEL, p.x, PLAT + 2.95, p.z, 3.1, 0.05, 0.05, ry);
        signs.push([nameSign, 3.0, 0.5, p.x + p.rx * 0.03, PLAT + 2.6, p.z + p.rz * 0.03, ry]);
        signs.push([nameSign, 3.0, 0.5, p.x - p.rx * 0.03, PLAT + 2.6, p.z - p.rz * 0.03, ry + Math.PI]);
      }
      // two windbreaks: glass on three sides at the back of the platform, a bench inside
      for (const z of [-36, -62]) {
        const s0 = sAtZ(z), s1 = sAtZ(z - 6), ob = side * (PIN + PW - 0.35), of = side * (PIN + PW - 2.1);
        along(WB, s0, s1, ob, PLAT, PLAT + 2.5, 0.03, 6);
        for (const s of [s0, s1]) { const a = at(s, ob), b = at(s, of); span(WB, a.x, a.z, b.x, b.z, PLAT, PLAT + 2.5, 0.03); for (const q of [a, b]) box(STEEL, q.x, PLAT + 1.3, q.z, 0.08, 2.6, 0.08); }
        along(STEEL, s0, s1, (ob + of) / 2, PLAT + 2.5, PLAT + 2.6, Math.abs(ob - of) + 0.1, 6);
        along(WOOD, s0 + 0.5, s1 - 0.5, side * (PIN + PW - 0.75), PLAT + 0.42, PLAT + 0.48, 0.45, 6);
        const p = at((s0 + s1) / 2, ob - side * 0.03);
        signs.push([nameSign, 1.8, 0.3, p.x, PLAT + 1.9, p.z, Math.atan2(-p.tz, p.tx) + (side > 0 ? Math.PI : 0)]);
      }
      // brown stripe on the platform fascia toward the street side
      along(BROWN, sS, sN, side * (PIN + PW + 0.065), PLAT - 0.45, PLAT - 0.35, 0.01);
      // the ends (v2): a 2.4 m barrier across the platform, steel-framed mesh like the guardrails, with a locked staff gate
      // and its sign; and a finished fascia across the slab's end (a granite cap, the dark panel, the brown band)
      for (const [s, dir] of [[sS, 1], [sN, -1]]) {        // dir: +1 when the platform lies north of this end
        const bAt = (t, d = 0.1) => at(s + dir * d, side * (PIN + 0.05 + (PW - 0.1) * t));
        if (dir > 0) {                                         // (v8) the south end: no barrier, the stair down; only the fascia
          const f0 = at(s - 0.06, side * (PIN - 0.02)), f1 = at(s - 0.06, side * (PIN + PW + 0.08));
          span(FASCIA, f0.x, f0.z, f1.x, f1.z, PLAT - 0.9, PLAT - 0.31, 0.12); continue;
        }
        const a = bAt(0), b = bAt(1), g0 = bAt(0.36), g1 = bAt(0.66);
        span(MESH, a.x, a.z, g0.x, g0.z, PLAT + 0.15, PLAT + 2.35, 0.03); span(MESH, g1.x, g1.z, b.x, b.z, PLAT + 0.15, PLAT + 2.35, 0.03);
        span(MESH, g0.x, g0.z, g1.x, g1.z, PLAT + 0.15, PLAT + 2.2, 0.03);                                    // the gate leaf
        for (const y of [PLAT + 0.1, PLAT + 1.15, PLAT + 2.4]) { span(FRAME, a.x, a.z, g0.x, g0.z, y - 0.05, y + 0.05, 0.08); span(FRAME, g1.x, g1.z, b.x, b.z, y - 0.05, y + 0.05, 0.08); }
        for (const y of [PLAT + 0.12, PLAT + 1.15, PLAT + 2.2]) span(FRAME, g0.x, g0.z, g1.x, g1.z, y - 0.04, y + 0.04, 0.06);
        for (const q of [a, g0, g1, b]) box(FRAME, q.x, PLAT + 1.25, q.z, 0.1, 2.5, 0.1);
        span(FRAME, g0.x, g0.z, g1.x, g1.z, PLAT + 2.4, PLAT + 2.5, 0.1);                                    // the head over the gate
        const lk = bAt(0.62, 0.1 - dir * 0.06); box(TACT, lk.x, PLAT + 1.05, lk.z, 0.1, 0.18, 0.08);          // the padlocked hasp
        const nx = -dir * a.tx, nz = -dir * a.tz, ry = Math.atan2(nx, nz), sc = bAt(0.51);                     // the sign, on both faces of the gate
        signs.push([keepOut, 0.6, 0.45, sc.x + nx * 0.03, PLAT + 1.55, sc.z + nz * 0.03, ry], [keepOut, 0.6, 0.45, sc.x - nx * 0.03, PLAT + 1.55, sc.z - nz * 0.03, ry + Math.PI]);
        const f0 = at(s - dir * 0.06, side * (PIN - 0.02)), f1 = at(s - dir * 0.06, side * (PIN + PW + 0.08));
        span(FASCIA, f0.x, f0.z, f1.x, f1.z, PLAT - 0.9, PLAT - 0.05, 0.12);
        span(GRANITE, f0.x, f0.z, f1.x, f1.z, PLAT - 0.05, PLAT + 0.02, 0.2);
        const f2 = at(s - dir * 0.125, side * (PIN - 0.02)), f3 = at(s - dir * 0.125, side * (PIN + PW + 0.08));
        span(BROWN, f2.x, f2.z, f3.x, f3.z, PLAT - 0.45, PLAT - 0.35, 0.01);
      }
      // riders
      const zs = side > 0 ? [-22, -48] : [-38];   // a few riders only: each is about 8,000 triangles
      zs.forEach((z, k) => {
        const p = at(sAtZ(z), side * (PIN + 1.6 + (k % 3) * 0.5)), face = Math.atan2(-p.rx * side, -p.rz * side);
        person(P.crowd(k * 7 + (side > 0 ? 3 : 11)), p.x, p.z, face + (k % 2 ? 0.6 : -0.4), PLAT);
      });
    }
    instanced(postGeo, RAILM, posts);

    // ------------------------------------------------------------ v8: the south stairs, to Division St's south side
    // (Steven, 2026-12-12: "change where the platform is centered so that the platform is also accessible from stairs on
    // the south side of Division Street"; "just across Division", "stairs both sides, aux entrance".) Off each platform's
    // south end (z +15, 7 m past Division's south curb), a U stair: lane 1 carries on south from the platform (offsets
    // 4.8..7.0 from the centre line), down to a landing; lane 2, outside the platform's line (7.25..9.45), comes back north
    // down to a paved pad behind the sidewalk, where a high-barrier turnstile (CTA's unstaffed auxiliary entrance: a
    // full-height rotogate with a Ventra reader) lets riders in and out; picket railings, a canopy over each stair. The east
    // one stands on PD 136's CTA easement at Atrium Village's north-west corner; the west one beside the L, partly outside
    // the CTA's right of way (ASSUMED, as for the north-west stair). No elevator: the north entrance is the accessible one.
    {
      const STEP2 = mat("stair-tread", 0x8d8a85, { roughness: 0.8 }), PAVE2 = mat("sidewalk", 0xc4c0b6, { roughness: 0.95 });
      const RF = mat("canopy-roof", 0x4d5357, { roughness: 0.6, metalness: 0.15 }), SF = SOFFIT, DK = mat("fixture-dark", 0x25282b, { roughness: 0.6, metalness: 0.2 });
      const GATE2 = mat("fare-gate", 0xa7adb1, { roughness: 0.35, metalness: 0.55 }), RD = mat("ventra-reader", 0x5fc1e8, { roughness: 0.5, emissive: 0x5fc1e8, emissiveIntensity: 0.9 });
      const sS = sAtZ(P_S), run = 0.28, n = 19, G = 0.15, ML = 3.35, r1 = (PLAT - ML) / n, r2 = (ML - G) / n, L = (n - 1) * run, LW = 1.8;
      const auxSign = lit(sign(1.6, 0.5, (x, W, H) => {
        x.fillStyle = "#1c1f22"; x.fillRect(0, 0, W, H); x.fillStyle = "#00a1de"; x.beginPath(); x.arc(H * 0.5, H * 0.5, H * 0.34, 0, 7); x.fill();
        x.fillStyle = "#fff"; font(x, H * 0.26); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("cta", H * 0.5, H * 0.52);
        x.textAlign = "left"; font(x, H * 0.34); x.fillText("Division", H * 1.0, H * 0.36); font(x, H * 0.17, "normal"); x.fillStyle = "#d8dde0"; x.fillText("Entrance · Ventra card or contactless", H * 1.0, H * 0.74);
      }), 0.5);
      const treads = [];
      for (const side of [1, -1]) {
        const o1 = [4.8, 7.0], o2 = [7.25, 9.45], m1 = side * (o1[0] + o1[1]) / 2, m2 = side * (o2[0] + o2[1]) / 2, w = 2.2;
        const tread = (s, off, y, h) => { const F = at(s, off); treads.push(mtx(F.x, y, F.z, Math.atan2(-F.tz, F.tx), run, h, w)); };
        for (let k = 0; k < n - 1; k++) tread(sS - run * (k + 0.5), m1, PLAT - r1 * (k + 1) - r1 / 2 + r1 / 2 - 0.1, 0.2);   // lane 1, down south (each tread 0.2 thick)
        for (let j = 0; j < n - 1; j++) tread(sS - run * (j + 0.5), m2, G + r2 * (j + 1) - 0.1, 0.2);                          // lane 2, down north to the pad
        { const F = at(sS - L - LW / 2, side * 7.125); box(STEP2, F.x, ML - 0.1, F.z, LW, 0.2, 4.65, Math.atan2(-F.tz, F.tx)); }   // the landing
        // soffits under the flights, and posts under the landing's outer corners
        for (const [off, y0, y1] of [[m1, ML, PLAT], [m2, G, ML]]) {
          const F = at(sS - L / 2, off), ang = Math.atan2(y1 - y0, L) * (off === m1 ? 1 : -1);
          box(STEEL, F.x, (y0 + y1) / 2 - 0.25, F.z, Math.hypot(L, y1 - y0), 0.2, w - 0.04, Math.atan2(-F.tz, F.tx), 0, ang);
        }
        for (const off of [side * 4.9, side * 9.35]) { const F = at(sS - L - LW + 0.15, off); box(STEEL, F.x, (ML - 0.2) / 2, F.z, 0.2, ML - 0.2, 0.2); }
        // railings: both sides of each flight, the landing's south edge, across the platform's end beside the stair
        const P3 = (s2, off, y) => { const F = at(s2, side * off); return [F.x, F.z, y]; };
        picket(P3(sS, 4.76, PLAT - r1), P3(sS - L, 4.76, ML)); picket(P3(sS, 7.04, PLAT - r1), P3(sS - L, 7.04, ML));
        picket(P3(sS - L, 7.21, ML), P3(sS, 7.21, G + r2)); picket(P3(sS - L, 9.49, ML), P3(sS, 9.49, G + r2));
        picket(P3(sS - L - LW, 4.76, ML), P3(sS - L - LW, 9.49, ML));
        picket(P3(sS + 0.05, PIN + 0.05, PLAT), P3(sS + 0.05, 4.76, PLAT)); picket(P3(sS + 0.05, 7.04, PLAT), P3(sS + 0.05, PIN + PW - 0.25, PLAT));
        // the canopy over the stair, lit underneath, on posts at its outer corners
        { const F = at(sS - (L + LW) / 2 + 0.5, side * 7.1), ry = Math.atan2(-F.tz, F.tx), CL2 = L + LW + 1.4;
          box(RF, F.x, PLAT + 3.15, F.z, CL2, 0.12, 5.4, ry); box(SF, F.x, PLAT + 3.08, F.z, CL2 - 0.1, 0.02, 5.3, ry);
          for (const ds of [0.4, -(L + LW) + 0.2]) { const Q = at(sS + ds, side * 9.7); box(STEEL, Q.x, (PLAT + 3.1 + 0.05) / 2, Q.z, 0.15, PLAT + 3.05, 0.15); } }
        // the pad behind the sidewalk, from the sidewalk (z +10.8) to the stair's foot, fenced, with the turnstile across it
        const zs = 10.8, sp = sAtZ(zs), pw2 = sp - sS;
        { const F = at((sp + sS) / 2, side * 8.35); box(PAVE2, F.x, G / 2, F.z, pw2 + 0.1, G, 3.0, Math.atan2(-F.tz, F.tx)); }
        const zt = sAtZ(12.6);                                   // the turnstile's line, 1.8 m in from the sidewalk
        picket(P3(sS, 6.85, G), P3(zt - 0.1, 6.85, G)); picket(P3(sS, 9.85, G), P3(zt - 0.1, 9.85, G));   // the pad's sides, inside the turnstile
        // the rotogate: a cage 1.7 m wide, 2.3 m tall, a post with three rows of arms, a lit reader on the entry (sidewalk) side,
        // a fixed fence beside it; and the entrance sign over it, facing the sidewalk
        { const C = at(zt, side * 8.0), ry = Math.atan2(-C.tz, C.tx), Fr = FRAME0();
          for (const [ds, off] of [[0.85, 7.15], [0.85, 8.85], [-0.85, 7.15], [-0.85, 8.85]]) { const Q = at(zt + ds, side * off); box(Fr, Q.x, G + 1.15, Q.z, 0.1, 2.3, 0.1); }
          { const Q = at(zt, side * 8.0); box(Fr, Q.x, G + 2.33, Q.z, 1.8, 0.08, 1.8, ry); box(GATE2, Q.x, G + 1.1, Q.z, 0.12, 2.1, 0.12);
            for (let y = G + 0.3; y < G + 2.0; y += 0.15) for (const a of [0, 2.094, 4.189]) box(GATE2, Q.x + Math.cos(ry + a) * 0.38, y, Q.z - Math.sin(ry + a) * 0.38, 0.7, 0.035, 0.035, ry + a); }
          for (const off of [7.15, 8.85]) { const a2 = at(zt + 0.85, side * off), b2 = at(zt - 0.85, side * off); span(Fr, a2.x, a2.z, b2.x, b2.z, G + 0.1, G + 2.3, 0.05); }
          const Rq = at(zt + 1.1, side * 8.95); box(GATE2, Rq.x, G + 0.6, Rq.z, 0.12, 1.2, 0.12); box(RD, Rq.x, G + 1.21, Rq.z, 0.14, 0.012, 0.12);
          for (const [o0, o3] of [[6.85, 7.15], [8.85, 9.85]]) { const a3 = at(zt, side * o0), b3 = at(zt, side * o3); span(Fr, a3.x, a3.z, b3.x, b3.z, G, G + 2.3, 0.06); }   // the fence either side
          const Sg = at(zt + 0.9, side * 8.0); signs.push([auxSign, 1.6, 0.5, Sg.x + C.tx * 0.035, G + 2.65, Sg.z + C.tz * 0.035, Math.atan2(C.tx, C.tz)]);
          box(Fr, Sg.x, G + 2.65, Sg.z, 1.7, 0.6, 0.03, ry + Math.PI / 2); }
      }
      instanced(new THREE.BoxGeometry(1, 1, 1), STEP2, treads);
    }

    // ------------------------------------------------------------ the east bridge, the west passage, stair and elevator
    const SGLASS = glass("station-glass", 0xb7ccd2, 0.3), FLOOR = mat("terrazzo", 0xd7d2c7, { roughness: 0.7 });
    const zb = (BRIDGE[0] + BRIDGE[1]) / 2, bw = BRIDGE[0] - BRIDGE[1];
    const pe = at(sAtZ(zb), PIN + PW - 0.1);
    box(FLOOR, (pe.x + LX0) / 2, PLAT - 0.206, zb, LX0 - pe.x, 0.4, bw);   // (v7: 6 mm under the platform's floor it overlaps: no flicker, too small a step to see)
    for (const z of BRIDGE) { box(SGLASS, (pe.x + LX0) / 2, PLAT + 1.4, z, LX0 - pe.x, 2.8, 0.03); }
    box(FRAME, (pe.x + LX0) / 2, PLAT + 2.95, zb, LX0 - pe.x + 0.2, 0.3, bw + 0.3);
    // the passage under the el, at street level, along the lot's south edge just north of Division's sidewalk (v2; v5: 1.4 m
    // nearer the street and 0.6 m wider, z -12.0..-16.6, for two-way traffic). v5: at its west end a hall at the stair's foot.
    // The stair rises from the hall's north side and the elevator stands in its south-west corner, its door facing east down
    // the passage, 4.8 m from the stair's foot with no wall between (v4 had the foot 1.5 m from the elevator, behind a glass
    // divider, with no room to turn). Upstairs, one landing serves the stair, the elevator and the platform's south end.
    const zp = (PASS[0] + PASS[1]) / 2, pw = PASS[0] - PASS[1];
    const pwx = at(sAtZ(-15), -(PIN + PW + 0.25)).x;          // the west platform's outer edge (plus 0.25 m)
    const HX = pwx - 5.0, HN = -19.6;                         // the hall's west wall (over the alley's east edge) and its north side, the stair's foot
    const A = [pwx - 2.4, pwx - 0.2], B = [pwx - 4.8, pwx - 2.6];   // the stair's lanes: A up north beside the platform, B back south outside it
    box(FLOOR, (pwx + LX0) / 2, 0.06, zp, LX0 - pwx, 0.12, pw);
    box(FLOOR, (HX + pwx) / 2, 0.06, (PASS[0] + HN) / 2, pwx - HX, 0.12, PASS[0] - HN);
    for (const [ax, az, bx, bz] of [[LX0, PASS[0], HX, PASS[0]], [LX0, PASS[1], pwx, PASS[1]], [pwx, PASS[1], pwx, HN], [HX, PASS[0], HX, HN], [HX, HN, A[0], HN]])
      span(SGLASS, ax, az, bx, bz, 0.1, 3.1, 0.03);
    for (let x = LX0 - 2; x > HX + 0.5; x -= 2.5) box(FRAME, x, 1.6, PASS[0], 0.1, 3.0, 0.1);
    for (let x = LX0 - 2; x > pwx + 0.5; x -= 2.5) box(FRAME, x, 1.6, PASS[1], 0.1, 3.0, 0.1);
    for (const [x, z] of [[pwx, PASS[1]], [pwx, HN], [HX, PASS[0]], [HX, HN], [A[0], HN]]) box(FRAME, x, 1.6, z, 0.12, 3.0, 0.12);
    box(FRAME, (pwx + LX0) / 2, 3.2, zp, LX0 - pwx, 0.3, pw + 0.3);
    box(FRAME, (HX + pwx) / 2, 3.2, (PASS[0] + HN) / 2, pwx - HX + 0.3, 0.3, PASS[0] - HN + 0.3);
    // (v4) the ceilings, lit, and light strips
    box(CEIL0(), (pwx + LX0) / 2, 3.03, zp, LX0 - pwx, 0.04, pw - 0.1); box(LAMP0(), (pwx + LX0) / 2, 3.0, zp, LX0 - pwx - 1.0, 0.03, 0.25);
    box(CEIL0(), (HX + pwx) / 2, 3.03, (PASS[0] + HN) / 2, pwx - HX - 0.1, 0.04, PASS[0] - HN - 0.1);
    for (const x of [HX + 1.4, pwx - 1.2]) box(LAMP0(), x, 3.0, (PASS[0] + HN) / 2, 0.25, 0.03, PASS[0] - HN - 1.2);
    // the west elevator: a glass shaft in the hall's south-west corner; its doors face east, down the passage below and onto
    // the upper landing above
    const ex0 = HX + 0.1, ex1 = ex0 + 2.6, ez1 = PASS[0] - 0.2, ez0 = ez1 - 2.6;
    for (const [x, z] of [[ex0, ez0], [ex0, ez1], [ex1, ez0], [ex1, ez1]]) box(FRAME, x, (PLAT + 3.4) / 2, z, 0.15, PLAT + 3.4, 0.15);
    box(SGLASS, ex0, (PLAT + 3.2) / 2, (ez0 + ez1) / 2, 0.03, PLAT + 3.2, 2.6); box(SGLASS, (ex0 + ex1) / 2, (PLAT + 3.2) / 2, ez0, 2.6, PLAT + 3.2, 0.03);
    box(SGLASS, (ex0 + ex1) / 2, (PLAT + 3.2) / 2, ez1, 2.6, PLAT + 3.2, 0.03); box(SGLASS, ex1, (3.4 + PLAT - 0.2) / 2, (ez0 + ez1) / 2, 0.03, PLAT - 3.6, 2.6);
    box(FRAME, (ex0 + ex1) / 2, PLAT + 3.5, (ez0 + ez1) / 2, 3.0, 0.3, 3.0);
    box(mat("elevator-car", 0x9ea3a6, { roughness: 0.5, metalness: 0.2 }), (ex0 + ex1) / 2, PLAT + 1.2, (ez0 + ez1) / 2, 2.0, 2.4, 2.0);
    // (v6) its doors, east, below and above: brushed-steel leaves in a frame, glass either side and over them, a lit sign over
    // each door (the access symbol, "Elevator", where it goes) and a call button beside it (up below, down above)
    { const DOOR = mat("elevator-door", 0xb9bec2, { roughness: 0.3, metalness: 0.6 }), FR = FRAME0(), BTN = mat("call-button", 0xfff3e0, { roughness: 0.4, emissive: 0xfff3e0, emissiveIntensity: 1.0 });
      const zc = (ez0 + ez1) / 2, dw = 1.1, dh = 2.2, xf = ex1 + 0.02;
      const elevSign = (to) => lit(sign(1.4, 0.4, (x, W, H) => {
        x.fillStyle = "#1c1f22"; x.fillRect(0, 0, W, H);
        const sz = H * 0.7, ys = H * 0.15, cx = H * 0.15 + sz / 2;      // the access symbol, white on blue
        x.fillStyle = "#1f5fae"; x.fillRect(H * 0.15, ys, sz, sz); x.strokeStyle = "#fff"; x.fillStyle = "#fff"; x.lineWidth = sz * 0.07; x.lineCap = "round";
        x.beginPath(); x.arc(cx - sz * 0.05, ys + sz * 0.17, sz * 0.07, 0, 7); x.fill();
        x.beginPath(); x.moveTo(cx - sz * 0.08, ys + sz * 0.3); x.lineTo(cx - sz * 0.05, ys + sz * 0.58); x.lineTo(cx + sz * 0.17, ys + sz * 0.58); x.lineTo(cx + sz * 0.27, ys + sz * 0.8); x.stroke();
        x.beginPath(); x.moveTo(cx - sz * 0.07, ys + sz * 0.42); x.lineTo(cx + sz * 0.12, ys + sz * 0.42); x.stroke();
        x.beginPath(); x.arc(cx - sz * 0.07, ys + sz * 0.64, sz * 0.2, -1.1, 3.6); x.stroke();
        x.fillStyle = "#fff"; x.textBaseline = "middle"; font(x, H * 0.36); x.fillText("Elevator", H * 1.05, H * 0.38);
        font(x, H * 0.2, "normal"); x.fillStyle = "#d8dde0"; x.fillText(to, H * 1.05, H * 0.74);
      }), 0.55);
      for (const [y0, top, to] of [[0.12, 3.4, "to Loop-bound trains"], [PLAT, PLAT + 3.2, "to Division St"]]) {
        box(DOOR, xf, y0 + dh / 2, zc - dw / 4, 0.04, dh, dw / 2 - 0.01); box(DOOR, xf, y0 + dh / 2, zc + dw / 4, 0.04, dh, dw / 2 - 0.01);
        box(FR, xf + 0.02, y0 + dh + 0.05, zc, 0.06, 0.1, dw + 0.2); for (const d of [-1, 1]) box(FR, xf + 0.02, y0 + dh / 2, zc + d * (dw / 2 + 0.05), 0.06, dh, 0.1);
        for (const d of [-1, 1]) box(SGLASS, ex1, (y0 + top) / 2, zc + d * (dw / 2 + 0.1 + (1.3 - dw / 2 - 0.1) / 2), 0.03, top - y0, 1.3 - dw / 2 - 0.1);
        box(SGLASS, ex1, (y0 + dh + 0.1 + top) / 2, zc, 0.03, top - y0 - dh - 0.1, dw + 0.2);
        signs.push([elevSign(to), 1.4, 0.4, xf + 0.06, y0 + dh + 0.42, zc, Math.PI / 2]);
        const bz = zc + dw / 2 + 0.35;                                  // the call button's plate, on the glass beside the door
        box(CHROME0(), xf + 0.02, y0 + 1.05, bz, 0.02, 0.3, 0.13); box(BTN, xf + 0.035, y0 + 1.07, bz, 0.01, 0.06, 0.06);
      }
    }
    // the west stair, a U: up north from the hall (lane A, next to the platform) to a mid landing, then back south (lane B,
    // outside A) to the upper landing, which crosses to the platform's south end and to the elevator's door
    const STEP = mat("stair-tread", 0x8d8a85, { roughness: 0.8 });
    const n1 = 19, n2 = 19, rise = PLAT / (n1 + n2), run = 0.28;
    const am = (A[0] + A[1]) / 2, bm = (B[0] + B[1]) / 2, sw = 2.2, L1 = n1 * run, zl = HN - L1;   // zl: the mid landing's south edge
    for (let k = 0; k < n1; k++) box(STEP, am, rise * (k + 0.5), HN - run * (k + 0.5), sw, rise, run);
    box(STEP, (B[0] + A[1]) / 2, rise * n1 - 0.1, zl - 0.9, A[1] - B[0], 0.2, 1.8);
    for (let k = 0; k < n2; k++) box(STEP, bm, rise * (n1 + k + 0.5), zl + run * (k + 0.5), sw, rise, run);
    const UZ0 = PASS[0] - 0.4, UZ1 = HN - 1.8;                // the upper landing: z -12.4..-21.4, from the elevator's door to the platform
    const xe = at(sAtZ(UZ1), -(PIN + PW)).x - 0.02;             // (v7) to just short of the platform's outer edge, where it is furthest west,
    box(STEP, (ex1 + xe) / 2, PLAT - 0.15, (UZ0 + UZ1) / 2, xe - ex1, 0.3, UZ0 - UZ1);   // then a strip along the edge itself
    along(STEP, sAtZ(UZ0), sAtZ(UZ1), -(PIN + PW + 0.15), PLAT - 0.3, PLAT, 0.3);
    box(STEP, (B[0] + ex1) / 2, PLAT - 0.15, (HN + ez0) / 2, ex1 - B[0], 0.3, ez0 - HN);   // and over lane B's top, north of the shaft
    { const ang = Math.atan2(rise * n1, L1), zm = (HN + zl) / 2;   // the steel soffit under each flight, posts under the landings
      box(STEEL, am, rise * n1 / 2 - 0.25, zm, sw - 0.04, 0.2, Math.hypot(L1, rise * n1), 0, ang);
      box(STEEL, bm, rise * n1 * 1.5 - 0.25, zm, sw - 0.04, 0.2, Math.hypot(L1, rise * n2), 0, -ang);
      for (const x of [B[0] + 0.15, A[1] - 0.15]) box(STEEL, x, (rise * n1 - 0.2) / 2, zl - 1.65, 0.25, rise * n1 - 0.2, 0.25);   // (v7: up to its underside; v5-v6 poked through it)
      for (const [x, z] of [[B[0] + 0.15, ez0 - 0.2], [B[1] + 0.1, UZ1 + 0.15], [pwx, UZ1 + 0.15], [pwx, UZ0 - 0.15]]) box(STEEL, x, (PLAT - 0.3) / 2, z, 0.2, PLAT - 0.3, 0.2);
      // the railings (v6: open steel pickets, not v1-v5's glass panels): a handrail at 1.05 m, a bottom rail, posts every
      // 1.5 m and pickets 0.12 m apart; on both sides of each flight, the mid landing's north edge, the upper landing's
      // open edges. picket(a, b): from [x, z, y] to [x, z, y] (y: the stair's pitch line or the landing's floor)
      for (const x of [A[0] - 0.04, A[1] + 0.04]) picket([x, HN, 0], [x, zl, rise * n1]);   // (v7: 4 cm outside the treads; v6 ran through them)
      for (const x of [B[0] - 0.04, B[1] + 0.04]) picket([x, zl, rise * n1], [x, HN, PLAT]);
      picket([B[0], zl - 1.8, rise * n1], [A[1], zl - 1.8, rise * n1]);   // the mid landing's north edge
      for (const [ax, az, bx, bz] of [[B[0], HN, B[0], ez0], [ex1, UZ0, xe, UZ0], [A[0], UZ1, pwx + 0.25, UZ1]])
        picket([ax, az, PLAT], [bx, bz, PLAT]);   // the upper landing's open edges
      // a canopy over the whole stair and the upper landing, lit underneath, on posts at its outer corners
      const cz0 = PASS[0] - 0.2, cz1 = zl - 1.8;
      box(ROOF, (B[0] + pwx) / 2, PLAT + 3.15, (cz0 + cz1) / 2, pwx - B[0] + 0.6, 0.12, cz0 - cz1 + 0.3);
      box(SOFFIT, (B[0] + pwx) / 2, PLAT + 3.08, (cz0 + cz1) / 2, pwx - B[0] + 0.5, 0.02, cz0 - cz1 + 0.2);
      for (const z of [ez0 - 0.3, cz1]) box(STEEL, B[0] - 0.15, (PLAT + 3.1) / 2, z, 0.15, PLAT + 3.1, 0.15); }   // (v7: the south one off the elevator's corner post)
    // a rider in the west elevator
    person(P.wheelchairUser ? P.wheelchairUser(5) : P.crowd(5), (ex0 + ex1) / 2, (ez0 + ez1) / 2, Math.PI / 2, PLAT, "wheelchair");
  }

  // ---------------------------------------------------------------- the tower and its ground floor
  const zF = LZ0;   // the Division St face
  if (tower) {
    const BRICK = mat("podium-terracotta", 0xa4553a, { roughness: 0.85 }), PRECAST = mat("tower-precast", 0xd9d5cc, { roughness: 0.8 });
    const DARKG = mat("window-glass", 0x465661, { roughness: 0.5, metalness: 0.2 }), MULL = mat("mullion", 0x3a3d40, { roughness: 0.6, metalness: 0.15 });
    const SHOPG = glass("storefront-glass", 0xaec4cb, 0.28), STONE = mat("limestone", 0xcfc7b4, { roughness: 0.85 });
    const INTW = mat("interior-wall", 0xece8df, { roughness: 0.9 }), FLOOR2 = mat("interior-floor", 0xbfb2a0, { roughness: 0.8 });
    const CPLB = mat("library-wood", 0xb8875a, { roughness: 0.75 }), CROWN = mat("crown-louvers", 0x6f7376, { roughness: 0.6, metalness: 0.15 });
    const ROOFD = mat("roof-deck", 0x8f8a80, { roughness: 0.95 }), GREEN = mat("green-roof", 0x6f8a4e, { roughness: 1 });
    const H2 = GF + NPOD * PF;                       // the podium's roof, 17.5 m
    const W = LX1 - LX0, D = LZ0 - LZ1;
    // the ground floor: floor, ceiling slab, back and side walls, the walls between the three uses
    box(FLOOR2, (LX0 + LX1) / 2, 0.05, (LZ0 + LZ1) / 2, W, 0.1, D);
    box(CONC, (LX0 + LX1) / 2, GF - 0.25, (LZ0 + LZ1) / 2, W - 0.8, 0.5, D - 0.8);   // (v7: inside the outer walls; v1-v6 flush with them: flicker)
    box(BRICK, (LX0 + LX1) / 2, GF / 2, LZ1 + 0.2, W, GF, 0.4);
    box(BRICK, LX1 - 0.2, GF / 2, (LZ0 + LZ1) / 2, 0.4, GF, D);
    box(BRICK, LX0 + 0.2, GF / 2, (-42 + LZ1) / 2, 0.4, GF, -42 - LZ1);   // the west wall behind the station
    // v8 (Steven, 2026-12-12: the library entrance "should also be visible from the station house and cafe area"): the
    // library beside the station house, the tenants' lobby at the east end (v1-v7: station, lobby, library)
    const XS = 4.0, XL = 28.2;                       // the station house | the library | the tenants' lobby
    box(INTW, XL, (GF - 0.4) / 2, (LZ0 + LZ1) / 2, 0.3, GF - 0.6, D - 0.8);   // (v7: floor to slab; v1-v6 stood 25 cm off the floor)
    // between the station house and the library: glass, but for the coffee bar's back wall (z -14.7..-22.1); in its front
    // part, by Division St, glass doors from the station house's unpaid side into the library's entrance hall
    { const MULLI = mat("mullion", 0x3a3d40), WZ0 = -14.7, WZ1 = -22.1, DZ0 = -12.6, DZ1 = -14.4, gh = GF - 0.5;
      box(INTW, XS, (gh + 0.1) / 2, (WZ0 + WZ1) / 2, 0.3, gh - 0.1, WZ0 - WZ1);
      box(SGLASS0(), XS, gh / 2, (LZ0 - 0.1 + DZ0) / 2, 0.03, gh, LZ0 - 0.1 - DZ0); box(SGLASS0(), XS, gh / 2, (DZ1 + WZ0) / 2, 0.03, gh, DZ1 - WZ0);
      box(SGLASS0(), XS, (2.4 + gh) / 2, (DZ0 + DZ1) / 2, 0.03, gh - 2.4, DZ0 - DZ1);
      box(SGLASS0(), XS, gh / 2, (WZ1 + LZ1 + 0.4) / 2, 0.03, gh, WZ1 - LZ1 - 0.4);
      for (const z of [DZ0, DZ1]) box(MULLI, XS, 1.25, z, 0.12, 2.3, 0.12); box(MULLI, XS, 2.45, (DZ0 + DZ1) / 2, 0.12, 0.1, DZ0 - DZ1);
      for (let z = WZ1 - 1.5; z > LZ1 + 1; z -= 1.5) box(MULLI, XS, gh / 2, z, 0.08, gh, 0.08);
      box(MULLI, XS, gh / 2, LZ0 - 0.6, 0.08, gh, 0.08);
      const inner = lit(sign(1.6, 0.4, (x, W, H) => { x.fillStyle = "#1f2a44"; x.fillRect(0, 0, W, H); x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; font(x, H * 0.42); x.fillText("Library", W / 2, H * 0.52); }), 0.4);
      signs.push([inner, 1.6, 0.4, XS - 0.03, 2.75, (DZ0 + DZ1) / 2, -Math.PI / 2], [inner, 1.6, 0.4, XS + 0.03, 2.75, (DZ0 + DZ1) / 2, Math.PI / 2]); }
    box(INTW, (LX0 + 0.4 + XS) / 2, (GF - 0.4) / 2, -42, XS - LX0 - 0.4, GF - 0.6, 0.3);   // the station's back wall (v7: floor to slab, inside the west wall)
    box(INTW, (XL + LX1 - 0.4) / 2, (GF - 0.4) / 2, -24, LX1 - 0.4 - XL, GF - 0.6, 0.3);   // the lobby's back wall (the core behind)
    // the Division St front: piers, glass, and a band over the first floor
    for (const x of [LX0 + 0.3, XS, XL, LX1 - 0.3]) box(STONE, x, (GF + 0.1) / 2, zF + 0.1, 0.8, GF - 0.1, 0.6);
    box(STONE, (LX0 + LX1) / 2, GF + 0.3, zF + 0.1, W, 0.6, 0.6);
    // station house front: glass, mullions every 1.5 m, a door at x -3.5..0.5 (v2: in the unpaid east part), the CTA sign band
    // (v4: the doorway open, x -3.5..0.5 below the transom at 2.6 m, its leaves slid aside behind the glass; v3's glass ran
    // across it)
    const D0 = -3.5, D1 = 0.5, G0 = LX0 + 0.4, G1 = XS - 0.4;
    box(SHOPG, (G0 + D0) / 2, GF / 2, zF - 0.1, D0 - G0, GF, 0.03); box(SHOPG, (D1 + G1) / 2, GF / 2, zF - 0.1, G1 - D1, GF, 0.03);
    box(SHOPG, (D0 + D1) / 2, (2.6 + GF) / 2, zF - 0.1, D1 - D0, GF - 2.6, 0.03);
    for (const [x, d] of [[D0 - 1.0, -1], [D1 + 1.0, 1]]) { box(SHOPG, x, 1.3, zF - 0.25, 2.0, 2.5, 0.03); box(MULL, x + d * 0.95, 1.3, zF - 0.25, 0.08, 2.5, 0.08); }
    for (let x = LX0 + 1.8; x < XS - 0.6; x += 1.5) {
      if (x > D0 + 0.05 && x < D1 - 0.05) box(MULL, x, (2.6 + GF) / 2, zF, 0.08, GF - 2.6, 0.15);
      else box(MULL, x, GF / 2, zF, 0.08, GF, 0.15);
    }
    for (const x of [D0, D1]) box(MULL, x, 1.35, zF, 0.12, 2.5, 0.18);   // the jambs
    box(MULL, (LX0 + XS) / 2, 2.6, zF, XS - LX0 - 0.8, 0.12, 0.18);
    box(MULL, -1.5, 2.9, zF + 0.8, 5.0, 0.15, 1.6);                        // a canopy over its door
    const ctaSign = sign(9.0, 1.0, (x, W, H) => {
      x.fillStyle = "#2b2d2f"; x.fillRect(0, 0, W, H);
      x.fillStyle = "#00a1de"; x.beginPath(); x.arc(H * 0.5, H * 0.5, H * 0.36, 0, 7); x.fill();
      x.fillStyle = "#fff"; font(x, H * 0.3); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("cta", H * 0.5, H * 0.52);
      x.textAlign = "left"; font(x, H * 0.5); x.fillText("Division", H * 1.05, H * 0.42);
      x.fillStyle = "#62361b"; x.fillRect(H * 1.05, H * 0.74, W * 0.28, H * 0.16); x.fillStyle = "#522398"; x.fillRect(H * 1.05 + W * 0.29, H * 0.74, W * 0.28, H * 0.16);
      x.fillStyle = "#fff"; font(x, H * 0.13); x.fillText("Brown Line", H * 1.1, H * 0.825); x.fillText("Purple Line", H * 1.1 + W * 0.29, H * 0.825);
    });
    signs.push([ctaSign, 9.0, 1.0, (LX0 + XS) / 2, 5.1, zF + 0.12, 0]);
    // a blade sign at the corner, to be seen down Division both ways and from under the el. v5, after CTA's: a slim dark
    // aluminum cabinet lit from within, 0.9 x 3.0 m, on two arms off the corner pier 3.0-6.0 m up; the CTA mark at its
    // head, "Division" reading top to bottom, the Brown and Purple Line bars, and the access symbol (the station is
    // step-free); the same on both faces
    const BX = LX0 + 0.3, BW = 0.9, BH = 3.0, BY = 4.5, BZ = zF + 0.65 + BW / 2;
    box(MULL, BX, BY, BZ, 0.16, BH + 0.08, BW + 0.08);
    box(mat("blade-edge", 0x8f9499, { roughness: 0.4, metalness: 0.5 }), BX, BY, BZ, 0.12, BH + 0.12, BW + 0.12);
    for (const y of [BY + BH / 2 - 0.35, BY - BH / 2 + 0.35]) box(MULL, BX, y, (zF + BZ - BW / 2) / 2, 0.06, 0.08, BZ - BW / 2 - zF);
    const blade = lit(sign(BW, BH, (x, W, H) => {
      x.fillStyle = "#1c1f22"; x.fillRect(0, 0, W, H);
      x.strokeStyle = "#3a3f44"; x.lineWidth = W * 0.02; x.strokeRect(W * 0.04, W * 0.04, W * 0.92, H - W * 0.08);
      x.fillStyle = "#00a1de"; x.beginPath(); x.arc(W / 2, W * 0.5, W * 0.33, 0, 7); x.fill();
      x.fillStyle = "#fff"; font(x, W * 0.27); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("cta", W / 2, W * 0.52);
      x.fillStyle = "#ffffff"; x.fillRect(W * 0.18, W * 0.98, W * 0.64, W * 0.012);
      const room = H - W * 1.85; font(x, W * 0.4); const fs = W * 0.4 * Math.min(1, room * 0.9 / x.measureText("Division").width);   // the name, as big as fits
      x.save(); x.translate(W * 0.5, W * 1.07 + room / 2); x.rotate(Math.PI / 2); font(x, fs); x.fillText("Division", 0, 0); x.restore();
      const yb = H - W * 0.68;
      x.fillStyle = "#62361b"; x.fillRect(W * 0.14, yb, W * 0.34, W * 0.11); x.fillStyle = "#522398"; x.fillRect(W * 0.52, yb, W * 0.34, W * 0.11);
      const ys = H - W * 0.46, sz = W * 0.32, cx = W / 2;           // the access symbol, white on blue
      x.fillStyle = "#1f5fae"; x.fillRect(cx - sz / 2, ys, sz, sz); x.strokeStyle = "#fff"; x.fillStyle = "#fff"; x.lineWidth = sz * 0.07; x.lineCap = "round";
      x.beginPath(); x.arc(cx - sz * 0.05, ys + sz * 0.17, sz * 0.07, 0, 7); x.fill();
      x.beginPath(); x.moveTo(cx - sz * 0.08, ys + sz * 0.3); x.lineTo(cx - sz * 0.05, ys + sz * 0.58); x.lineTo(cx + sz * 0.17, ys + sz * 0.58); x.lineTo(cx + sz * 0.27, ys + sz * 0.8); x.stroke();
      x.beginPath(); x.moveTo(cx - sz * 0.07, ys + sz * 0.42); x.lineTo(cx + sz * 0.12, ys + sz * 0.42); x.stroke();
      x.beginPath(); x.arc(cx - sz * 0.07, ys + sz * 0.64, sz * 0.2, -1.1, 3.6); x.stroke();
    }), 0.55);
    signs.push([blade, BW, BH, BX + 0.095, BY, BZ, Math.PI / 2], [blade, BW, BH, BX - 0.095, BY, BZ, -Math.PI / 2]);
    // the west wall by the el: glass on both floors where the station is (the passage's door, the elevator lobby)
    // (v4: open below 3.35 m where the passage meets it, z -13.4..-17.4; v3's glass ran unbroken across the passage's end)
    const WH = GF + 3.6, OT = 3.35;
    box(SGLASS0(), LX0 + 0.02, WH / 2, (LZ0 + PASS[0]) / 2, 0.03, WH, PASS[0] - LZ0);
    box(SGLASS0(), LX0 + 0.02, WH / 2, (PASS[1] - 42) / 2, 0.03, WH, PASS[1] + 42);
    box(SGLASS0(), LX0 + 0.02, (OT + WH) / 2, (PASS[0] + PASS[1]) / 2, 0.03, WH - OT, PASS[0] - PASS[1]);
    box(MULL, LX0 - 0.05, OT, (PASS[0] + PASS[1]) / 2, 0.15, 0.15, PASS[0] - PASS[1]);
    for (let zz = LZ0 - 1.5; zz > -42; zz -= 1.5) {
      if (zz < PASS[0] + 0.1 && zz > PASS[1] - 0.1) box(MULL, LX0 - 0.05, (OT + WH) / 2, zz, 0.15, WH - OT, 0.08);
      else box(MULL, LX0 - 0.05, WH / 2, zz, 0.15, WH, 0.08);
    }
    // inside the station house: the coffee shop, Ventra machines, the kiosk, the fare gates; the paid side's stair and lift
    const COUNTER = mat("coffee-counter", 0x6b4a32, { roughness: 0.7 }), VENTRA = mat("ventra", 0x1f6fa8, { roughness: 0.6 });
    const GATE = mat("fare-gate", 0xa7adb1, { roughness: 0.35, metalness: 0.55 }), DARK = mat("fixture-dark", 0x25282b, { roughness: 0.6, metalness: 0.2 });
    const SLAT = mat("coffee-slat", 0x8a5f3c, { roughness: 0.7 }), TEAL = mat("coffee-teal", 0x15a3bb, { roughness: 0.6 });
    const CHROME = mat("coffee-steel", 0xc4c8cb, { roughness: 0.3, metalness: 0.6 }), CUP = mat("cup", 0xf1eee8, { roughness: 0.6 });
    const LIT = (name, color, k = 1.0) => mat(name, color, { roughness: 0.5, emissive: color, emissiveIntensity: k });
    // v5: the coffee bar, refined, as the same stand as Chicago/Halsted's (teal band, its menu and prices): the counter along
    // the east wall (x 1.4..2.3, z -15.0..-21.6), wood slats over a dark kick, a teal band, a pale stone top; on it the
    // register and a glass pastry case; a 0.9 m aisle behind it, then the back bar on the wall (x 3.2..3.85) with the
    // espresso machine, two grinders, the drip brewer and its airpots, shelves of cups, and the menu over it; three
    // pendant lamps over the counter
    const CZ0 = -15.0, CZ1 = -21.6, CL = CZ0 - CZ1, CM = (CZ0 + CZ1) / 2;
    box(DARK, 1.9, 0.06, CM, 0.8, 0.12, CL - 0.1); box(COUNTER, 1.88, 0.55, CM, 0.84, 0.86, CL);
    for (let z = CZ0 - 0.08; z > CZ1 + 0.05; z -= 0.13) box(SLAT, 1.45, 0.54, z, 0.04, 0.8, 0.07);
    box(TEAL, 1.44, 1.0, CM, 0.03, 0.1, CL); box(STONE, 1.86, 1.08, CM, 1.08, 0.05, CL + 0.1);
    box(DARK, 1.9, 1.17, -16.0, 0.06, 0.12, 0.06); box(DARK, 1.88, 1.28, -16.0, 0.02, 0.2, 0.28, 0, 0, 0.35); box(DARK, 1.92, 1.115, -16.0, 0.16, 0.02, 0.16);   // the register, a screen on a stand
    box(CHROME, 1.85, 1.13, -20.5, 0.75, 0.06, 1.7); box(glass("pastry-glass", 0xdfeef0, 0.25), 1.85, 1.35, -20.5, 0.72, 0.44, 1.66);   // the pastry case
    box(CHROME, 1.85, 1.33, -20.5, 0.68, 0.02, 1.6);
    const PASTRY = [0xc8873e, 0xe0b46a, 0x8a4f2a, 0xd9a05b];
    for (let k = 0; k < 10; k++) box(mat(`pastry-${k % 4}`, PASTRY[k % 4], { roughness: 0.8 }), 1.68 + (k % 2) * 0.3, k < 6 ? 1.2 : 1.38, -21.15 + (k % 5) * 0.32, 0.2, 0.07, 0.18);
    for (const z of [-17.4, -17.55]) for (let n = 0; n < 4; n++) box(CUP, 1.75, 1.15 + n * 0.1, z, 0.09, 0.1, 0.09);   // cup stacks
    box(COUNTER, 3.52, 0.45, CM, 0.62, 0.9, CL); box(STONE, 3.5, 0.92, CM, 0.7, 0.04, CL + 0.05);                   // the back bar
    box(CHROME, 3.45, 1.2, -17.0, 0.5, 0.52, 0.95); box(DARK, 3.19, 1.24, -17.0, 0.02, 0.3, 0.85);                 // the espresso machine
    for (const z of [-16.75, -17.25]) { box(CHROME, 3.15, 1.02, z, 0.1, 0.08, 0.1); box(DARK, 3.05, 1.0, z, 0.16, 0.03, 0.04); }
    for (let k = 0; k < 4; k++) box(CUP, 3.42 + (k % 2) * 0.12, 1.5, -16.75 - Math.floor(k / 2) * 0.4, 0.09, 0.09, 0.09);
    for (const z of [-15.8, -16.2]) { box(DARK, 3.5, 1.12, z, 0.28, 0.38, 0.22); box(glass("hopper", 0x5b3a26, 0.6), 3.5, 1.42, z, 0.2, 0.22, 0.18); }   // two grinders
    box(CHROME, 3.5, 1.22, -18.4, 0.42, 0.56, 0.42); for (const z of [-19.0, -19.35, -19.7]) box(CHROME, 3.45, 1.12, z, 0.2, 0.36, 0.2);   // the brewer, airpots
    for (const y of [1.75, 2.15]) { box(COUNTER, 3.72, y, CM, 0.26, 0.04, CL); for (let z = CZ0 - 0.4; z > CZ1 + 0.3; z -= 0.45) box(CUP, 3.72, y + 0.07, z, 0.1, 0.1, 0.1); }
    const pend = [], shade = [], glow = [];
    for (const z of [-16.2, -18.3, -20.4]) { box(DARK, 1.86, (GF - 0.55 + 2.75) / 2, z, 0.015, GF - 0.55 - 2.75, 0.015); pend.push(mtx(1.86, 2.62, z)); glow.push(mtx(1.86, 2.48, z)); }
    instanced(new THREE.CylinderGeometry(0.07, 0.22, 0.26, 18, 1, true), mat("pendant", 0x15a3bb, { roughness: 0.5, side: THREE.DoubleSide }), pend);
    instanced(new THREE.CylinderGeometry(0.2, 0.2, 0.01, 18), LAMP0(), glow);
    // the menu: Chicago/Halsted's board (model-library/chicago-halsted-station/chicago-halsted-station.js), its items and prices
    const menu = lit(sign(2.4, 0.9, (c, W, H) => {
      const u = W / 1024;
      c.fillStyle = "#1d2a2e"; c.fillRect(0, 0, W, H); c.fillStyle = "#15a3bb"; c.fillRect(0, 0, W, 14 * u);
      c.fillStyle = "#f3ecdf"; c.textBaseline = "middle"; c.font = `700 ${84 * u}px Helvetica, Arial, sans-serif`; c.fillText("Coffee", 48 * u, 104 * u);
      c.font = `500 ${40 * u}px Helvetica, Arial, sans-serif`;
      [["Drip", "2.50"], ["Latte", "4.25"], ["Cold brew", "4.00"], ["Pastries", "3.50"]].forEach(([w, pr], k) => {
        const x = (48 + (k % 2) * 480) * u, y = (222 + Math.floor(k / 2) * 76) * u; c.textAlign = "left"; c.fillText(w, x, y); c.textAlign = "right"; c.fillText(pr, x + 420 * u, y); });
    }), 0.35);
    signs.push([menu, 2.4, 0.9, 3.8, 3.05, CM, -Math.PI / 2]);
    signs.push([menu, 1.2, 0.45, 1.65, 3.6, zF - 0.2, 0]);          // the same, in the Division window, seen from the street (v7: between two mullions)
    for (const [tx, tz] of [[-1.8, -34.5], [1.2, -28.5], [-2.0, -30.0]]) {   // (v4: v3's first table stood in the doorway, at -2.4, -14.8)
      box(CONC, tx, 0.37, tz, 0.08, 0.74, 0.08); box(COUNTER, tx, 0.75, tz, 0.8, 0.04, 0.8);
      for (const d of [-0.6, 0.6]) box(COUNTER, tx + d, 0.23, tz, 0.4, 0.46, 0.4);
    }
    // the two Ventra vending machines on the east wall north of the coffee bar, facing west (v4: moved from behind its
    // counter). v5, refined: a charcoal cabinet on a plinth, a lit blue header with the name, a recessed face with the lit
    // touch screen, a card reader, card and cash slots and a tray, under a small hood
    const vFace = lit(sign(0.8, 1.3, (x, W, H) => {
      x.fillStyle = "#30353a"; x.fillRect(0, 0, W, H); x.fillStyle = "#1a1d20"; x.fillRect(W * 0.1, H * 0.04, W * 0.8, H * 0.38);
      x.fillStyle = "#0b3f6b"; x.fillRect(W * 0.125, H * 0.06, W * 0.75, H * 0.34); x.fillStyle = "#fff"; font(x, H * 0.04); x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText("Welcome", W / 2, H * 0.11);
      ["Buy a Ventra card", "Add value", "Buy a pass"].forEach((t, k) => { x.fillStyle = "#5fc1e8"; x.fillRect(W * 0.2, H * (0.16 + k * 0.075), W * 0.6, H * 0.058); x.fillStyle = "#0b3f6b"; font(x, H * 0.024); x.fillText(t, W / 2, H * (0.19 + k * 0.075)); });
      x.fillStyle = "#d9dee2"; font(x, H * 0.028, "normal"); x.textAlign = "center"; x.textBaseline = "middle";
      x.fillText("Tap card here", W * 0.3, H * 0.5); x.fillStyle = "#0e0f10"; x.fillRect(W * 0.16, H * 0.53, W * 0.28, H * 0.1);
      x.strokeStyle = "#5fc1e8"; x.lineWidth = W * 0.012; x.beginPath(); x.arc(W * 0.3, H * 0.58, W * 0.07, 0, 7); x.stroke();
      x.fillStyle = "#d9dee2"; x.fillText("Cards", W * 0.7, H * 0.5); x.fillText("Cash", W * 0.7, H * 0.64);
      x.fillStyle = "#0e0f10"; x.fillRect(W * 0.58, H * 0.54, W * 0.24, H * 0.02); x.fillRect(W * 0.58, H * 0.68, W * 0.24, H * 0.025);
      x.fillStyle = "#0e0f10"; x.fillRect(W * 0.62, H * 0.76, W * 0.16, H * 0.04); x.fillRect(W * 0.25, H * 0.82, W * 0.5, H * 0.1);
    }), 0.3);   // (v7: the screen drawn in, the face lit a little; v5-v6 had a screen plane and a tray box on it)
    const vHead = lit(sign(0.95, 0.26, (x, W, H) => { x.fillStyle = "#1f6fa8"; x.fillRect(0, 0, W, H); x.fillStyle = "#fff"; font(x, H * 0.55); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("Ventra", W / 2, H * 0.52); }), 0.5);
    for (const vz of [-24.0, -25.2]) {
      box(DARK, 3.55, 0.15, vz, 0.56, 0.1, 0.96); box(mat("ventra-body", 0x3b4046, { roughness: 0.55, metalness: 0.25 }), 3.55, 1.1, vz, 0.55, 1.8, 0.95);   // (v7: on its plinth)
      box(VENTRA, 3.51, 2.03, vz, 0.58, 0.26, 0.97); box(DARK, 3.24, 1.82, vz, 0.12, 0.04, 0.9);   // the header, the hood
      signs.push([vFace, 0.8, 1.3, 3.26, 1.05, vz, -Math.PI / 2], [vHead, 0.95, 0.26, 3.195, 2.03, vz, -Math.PI / 2]);
    }
    // v2: the fare line runs north-south at x -4.6, so the paid side is the house's west strip (x -11.4..-4.6), along the el,
    // with the passage's door (west wall), the elevator and the stair to the second floor all at its south end. v5, refined
    // after CTA's turnstiles: brushed-steel cabinets with a dark top, a lit Ventra reader at each one's entry (east) end, a
    // turnstile arm across each lane 0.9 m up, a green arrow and a red X at each end; the wide gate a swinging glass leaf
    // with its own reader post
    box(GATE, -3.3, 0.6, -25.0, 1.6, 1.2, 2.0); box(DARK, -3.3, 1.23, -25.0, 1.7, 0.06, 2.1);          // the customer assistant's kiosk
    const READER = LIT("ventra-reader", 0x5fc1e8, 0.9), GO = LIT("lamp-go", 0x3ddc84, 1.2), STOP = LIT("lamp-stop", 0xe0393e, 1.0), ARM = CHROME;
    const cabs = [0, 1, 2, 3, 4, 5].map((k) => -14.3 - k * 1.15).concat([-21.9]);
    cabs.forEach((cz, k) => {
      box(GATE, -4.6, 0.47, cz, 1.7, 0.94, 0.24); box(DARK, -4.6, 0.97, cz, 1.74, 0.06, 0.3);
      box(DARK, -3.95, 1.07, cz, 0.26, 0.1, 0.22, 0, 0, -0.35); box(READER, -3.93, 1.124, cz, 0.2, 0.012, 0.17, 0, 0, -0.35);   // the reader, tilted up toward the rider coming from the east (v6: v5 tilted it west)
      box(GO, -3.74, 0.82, cz, 0.02, 0.07, 0.07); box(STOP, -5.46, 0.82, cz, 0.02, 0.07, 0.07);
      if (k < 5) {                                                     // the turnstile into the lane to its north
        box(DARK, -4.45, 0.9, cz - 0.16, 0.16, 0.16, 0.1);
        box(ARM, -4.45, 0.9, cz - 0.16 - 0.36, 0.045, 0.045, 0.62);
        box(ARM, -4.45, 0.683, cz - 0.285, 0.045, 0.045, 0.5, 0, -1.047);   // and one of its other two arms, down into the lane
      }
    });
    box(GLASSG(), -4.75, 0.8, -21.0, 0.03, 0.9, 1.35); box(DARK, -4.75, 1.27, -21.0, 0.05, 0.04, 1.35);   // the wide gate's leaf
    box(GATE, -3.7, 0.55, -20.35, 0.12, 1.1, 0.12); box(READER, -3.7, 1.12, -20.35, 0.16, 0.012, 0.14);   // its reader post
    box(VENTRA, -4.6, 2.6, -18.1, 0.1, 0.4, 8.5);                                                    // the fare line's header
    box(SGLASS0(), -4.6, GF / 2, -32.05, 0.03, GF, 19.9); box(SGLASS0(), -4.6, GF / 2, -13.0, 0.03, GF, 2.2);   // the paid side's glass wall
    // the paid side: the stair (x -7.2..-5.0, up northward from z -19) and the elevator (by the west wall) to the
    // second-floor lobby, whose south end opens onto the bridge
    { const n = 38, r = PLAT / n; let zz = -19.0, yy = 0;
      for (let k = 0; k < n; k++) { if (k === 19) { box(mat("stair-tread", 0x8d8a85), -6.1, yy - 0.1, zz - 0.8, 2.2, 0.2, 1.6); zz -= 1.6; } box(mat("stair-tread", 0x8d8a85), -6.1, yy + r / 2, zz - 0.14, 2.2, r, 0.28); yy += r; zz -= 0.28; } }
    box(mat("elevator-car", 0x9ea3a6), -9.7, 1.2, -19.8, 2.0, 2.4, 2.0);
    for (const [ex, ez] of [[-11.0, -18.5], [-8.4, -18.5], [-11.0, -21.1], [-8.4, -21.1]]) box(FRAME0(), ex, (PLAT + 3) / 2, ez, 0.12, PLAT + 3, 0.12);
    box(SGLASS0(), -9.7, (PLAT + 3) / 2, -21.1, 2.6, PLAT + 3, 0.03); box(SGLASS0(), -8.4, (PLAT + 3) / 2, -19.8, 0.03, PLAT + 3, 2.6);
    box(FLOOR2, (LX0 - 3.2) / 2, PLAT - 0.2, (LZ0 - 42) / 2, -3.2 - LX0, 0.4, LZ0 + 42);   // the second-floor lobby (paid), at platform level
    // (v4) the station house's ceiling, lit (the sky light leaves faces turned down black), less the paid side's stair well
    // (x -7.3..-4.6, z -18.9..-31.4), with light panels in rows
    for (const [x0, x1, z0, z1] of [[-4.6, XS - 0.15, LZ0 - 0.1, -41.85], [LX0 + 0.15, -7.3, LZ0 - 0.1, -41.85], [-7.3, -4.6, LZ0 - 0.1, -18.9], [-7.3, -4.6, -31.4, -41.85]])
      box(CEIL0(), (x0 + x1) / 2, GF - 0.53, (z0 + z1) / 2, x1 - x0, 0.04, z0 - z1);
    for (let z = -14.5; z > -41; z -= 3.2) for (const x of [-2.6, 0.4, -9.8]) if (x > -5 || z > -18 || z < -32) box(LAMP0(), x, GF - 0.56, z, 0.3, 0.03, 2.2);
    // (v8) the library's ceiling (over its front, the mezzanine's underside over its back) and the lobby's, lit
    box(CEIL0(), (XS + XL) / 2, GF - 0.53, (LZ0 - 0.1 - 35.9) / 2, XL - XS - 0.3, 0.04, LZ0 - 0.1 + 35.9);
    box(CEIL0(), (XS + XL) / 2, 3.43, -46, XL - XS - 0.9, 0.04, 19.8);
    box(CEIL0(), (XL + LX1) / 2, GF - 0.53, (LZ0 - 24) / 2 - 0.05, LX1 - XL - 0.6, 0.04, LZ0 - 24 - 0.3);
    for (let z = -14.5; z > -35; z -= 3.2) for (let x = XS + 3; x < XL - 1; x += 4) box(LAMP0(), x, GF - 0.56, z, 0.3, 0.03, 2.2);
    for (let z = -38.5; z > -55; z -= 3.2) for (let x = XS + 3; x < XL - 1; x += 4) box(LAMP0(), x, 3.4, z, 0.3, 0.03, 2.2);
    box(SGLASS0(), (LX0 - 3.2) / 2, GF + PF / 2, LZ0 - 0.1, -3.2 - LX0, PF, 0.03);   // the lobby's Division side
    // the tenants' lobby (v8: at the east end): a stone surround, a glass door, a canopy, the address
    const TL = (XL + LX1) / 2, TW2 = LX1 - XL;
    box(SHOPG, TL, 2.0, zF - 0.1, TW2 - 0.8, 4.0, 0.03);
    box(STONE, TL, (GF + 4.0) / 2, zF + 0.05, TW2 - 0.8, GF - 4.0, 0.5);
    for (const d of [-1.6, 0, 1.6]) box(MULL, TL + d, 2.0, zF, 0.08, 4.0, 0.12);
    box(MULL, TL, 4.25, zF + 1.1, TW2 - 1.0, 0.25, 2.2);
    const addr = sign(5.0, 0.6, (x, W, H) => { x.fillStyle = "#cfc7b4"; x.fillRect(0, 0, W, H); x.fillStyle = "#2a2a2a"; font(x, H * 0.6, "300"); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("310 W DIVISION", W / 2, H / 2); });
    signs.push([addr, 5.0, 0.6, TL, 5.2, zF + 0.31, 0]);
    box(INTW, TL, 1.05, -21, 3.0, 1.9, 0.6);   // the lobby desk
    // the library (v8: beside the station house): double-height glass between timber fins, the entrance at its west end
    // (x 6.6..9.4, by the station's door; v1-v7 in its middle), the sign over the glass; inside the entrance, its hall
    // meets the glass doors from the station house
    const LD0 = 6.6, LD1 = 9.4;
    box(SHOPG, (XS + 0.4 + LD0) / 2, GF / 2, zF - 0.1, LD0 - XS - 0.4, GF, 0.03); box(SHOPG, (LD1 + XL - 0.4) / 2, GF / 2, zF - 0.1, XL - 0.4 - LD1, GF, 0.03);
    box(SHOPG, (LD0 + LD1) / 2, (3.0 + GF) / 2, zF - 0.1, LD1 - LD0, GF - 3.0, 0.03);
    for (let x = XS + 1.4; x < XL - 0.6; x += 1.2) if (x < LD0 - 0.1 || x > LD1 + 0.1) box(CPLB, x, GF / 2, zF + 0.15, 0.12, GF, 0.45); else box(CPLB, x, (3.0 + GF) / 2, zF + 0.15, 0.12, GF - 3.0, 0.45);
    for (const x of [LD0, LD1]) box(MULL, x, 1.55, zF, 0.12, 2.9, 0.18);
    box(MULL, (LD0 + LD1) / 2, 3.2, zF + 1.25, 4.6, 0.15, 2.4);
    const cpl = sign(10.0, 1.2, (x, W, H) => {
      x.fillStyle = "#1f2a44"; x.fillRect(0, 0, W, H); x.fillStyle = "#fff"; x.textBaseline = "middle";
      font(x, H * 0.36); x.fillText("Chicago Public Library", H * 0.3, H * 0.33); font(x, H * 0.3, "normal"); x.fillText("Near North Branch", H * 0.3, H * 0.74);
      x.fillStyle = "#d22630"; x.fillRect(W - H * 0.55, H * 0.2, H * 0.06, H * 0.6); x.fillRect(W - H * 0.42, H * 0.2, H * 0.06, H * 0.6); x.fillRect(W - H * 0.29, H * 0.2, H * 0.06, H * 0.6);
    });
    signs.push([cpl, 10.0, 1.2, (XS + XL) / 2 + 1, 5.6, zF + 0.42, 0]);
    // inside the library: shelves and tables, a stair to the reading rooms over the entrance
    for (let k = 0; k < 5; k++) box(CPLB, XS + 3.5 + k * 4.2, 0.8, -36, 0.5, 1.6, 9.0);
    for (const [tx, tz] of [[12, -19], [18, -19], [24, -19], [24, -26]]) { box(CPLB, tx, 0.75, tz, 2.4, 0.06, 1.2); box(CONC, tx, 0.37, tz, 0.15, 0.74, 0.15); }
    box(CONC, (XS + XL) / 2, 3.6, -46, XL - XS - 0.6, 0.3, 20);   // the mezzanine over the stacks' back half
    // the podium above the first floor: terracotta with punched windows on every face
    const H1 = H2 - GF - PF;   // floors 3-4 on the whole lot; floor 2 less the station's glazed lobby (x < -3.2, z > -42)
    box(BRICK, (LX0 + LX1) / 2, GF + PF + H1 / 2, (LZ0 + LZ1) / 2, W, H1, D);
    box(BRICK, (-3.2 + LX1) / 2, GF + PF / 2, (LZ0 + LZ1) / 2, LX1 + 3.2, PF, D);
    box(BRICK, (LX0 - 3.2) / 2, GF + PF / 2, (-42 + LZ1) / 2, -3.2 - LX0, PF, -42 - LZ1);
    box(STONE, (LX0 + LX1) / 2, H2 + 0.55, LZ0 + 0.15, W + 0.2, 1.1, 0.3); box(STONE, (LX0 + LX1) / 2, H2 + 0.55, LZ1 - 0.15, W + 0.2, 1.1, 0.3);
    box(STONE, LX0 - 0.15, H2 + 0.55, (LZ0 + LZ1) / 2, 0.3, 1.1, D); box(STONE, LX1 + 0.15, H2 + 0.55, (LZ0 + LZ1) / 2, 0.3, 1.1, D);
    box(ROOFD, (LX0 + LX1) / 2, H2 + 0.02, (LZ0 + LZ1) / 2, W - 0.3, 0.04, D - 0.3);
    // the residents' roof deck (v2), on the podium round the tower: pavers banded every 3 m, a glass guardrail 1.5 m in
    // from the parapet, two pergolas (the lounge at the south, the dining terrace at the north), chaises, tables and
    // chairs, corten planters with small trees along the rail, and two planted beds (smaller than v1's lawn); the
    // tower's fifth floor opens onto it through a glass wall on its west face
    {
      const PAVE = mat("roof-pavers", 0xcbc3b2, { roughness: 0.9 }), BAND = mat("paver-band", 0x8e877b, { roughness: 0.9 });
      const WOOD2 = mat("wood", 0x9a6b43, { roughness: 0.75 }), FAB = mat("lounge-fabric", 0x3f6b6e, { roughness: 0.9 });
      const POT = mat("planter-corten", 0x7a4a2c, { roughness: 0.8 }), RG = glass("balcony-glass", 0xa9c0c6, 0.4), FR = FRAME0();
      const BARK = mat("bark", 0x5a4636, { roughness: 1 }), LEAF = mat("leaves", 0x5d7a3a, { roughness: 1, flatShading: true });
      const g = 1.5, rx0 = LX0 + g, rx1 = LX1 - g, rz0 = LZ0 - g, rz1 = LZ1 + g, yd = H2 + 0.12;   // the rail's line; the deck's top
      for (const [x0, x1, z0, z1] of [[rx0, TX0, rz0, rz1], [TX0, rx1, rz0, TZ0], [TX0, rx1, TZ1, rz1]]) {
        box(PAVE, (x0 + x1) / 2, yd - 0.04, (z0 + z1) / 2, x1 - x0, 0.08, z0 - z1);
        for (let x = x0 + 3; x < x1 - 0.5; x += 3) box(BAND, x, yd + 0.005, (z0 + z1) / 2, 0.12, 0.01, z0 - z1);
        for (let z = z0 - 3; z > z1 + 0.5; z -= 3) box(BAND, (x0 + x1) / 2, yd + 0.005, z, x1 - x0, 0.01, 0.12);
      }
      const rail = (ax, az, bx, bz) => { span(RG, ax, az, bx, bz, yd, yd + 1.1, 0.03); span(FR, ax, az, bx, bz, yd + 1.1, yd + 1.16, 0.08); };
      rail(rx0, rz0, rx1, rz0); rail(rx0, rz1, rx1, rz1); rail(rx0, rz0, rx0, rz1); rail(rx1, rz0, rx1, TZ0); rail(rx1, TZ1, rx1, rz1);
      const pergola = (x0, x1, z0, z1) => {
        for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) box(FR, x, yd + 1.4, z, 0.18, 2.8, 0.18);
        for (const z of [z0, z1]) box(FR, (x0 + x1) / 2, yd + 2.7, z, x1 - x0 + 0.4, 0.25, 0.15);
        for (let x = x0; x <= x1 + 0.01; x += 0.5) box(WOOD2, x, yd + 2.92, (z0 + z1) / 2, 0.08, 0.2, z0 - z1 + 0.6);
      };
      pergola(-8.5, -0.5, -15.0, -22.0); pergola(-8.0, 1.0, -40.5, -47.5);
      // planted beds in a concrete curb
      for (const [x0, x1, z0, z1] of [[-7.0, 2.5, -25.5, -36.5], [8.0, 33.0, -43.5, -50.5]]) {
        box(GREEN, (x0 + x1) / 2, yd + 0.22, (z0 + z1) / 2, x1 - x0, 0.44, z0 - z1);
        for (const z of [z0, z1]) box(CONC, (x0 + x1) / 2, yd + 0.25, z, x1 - x0 + 0.3, 0.5, 0.15);
        for (const x of [x0, x1]) box(CONC, x, yd + 0.25, (z0 + z1) / 2, 0.15, 0.5, z0 - z1);
      }
      // furniture, instanced: chaises (seat and tilted back), dining tables, cube chairs with backs
      const seatG = new THREE.BoxGeometry(0.7, 0.32, 1.9).translate(0, 0.16, 0);
      const backG = new THREE.BoxGeometry(0.7, 0.08, 0.75).rotateX(0.9).translate(0, 0.61, -0.72);
      const chaise = [];
      for (let x = -7.7; x <= -1.2; x += 1.1) chaise.push(mtx(x, yd, -18.5));
      for (let x = -7.5; x <= 0.6; x += 1.35) chaise.push(mtx(x, yd, -51.5));
      instanced(seatG, FAB, chaise); instanced(backG, FAB, chaise);
      const topG = new THREE.CylinderGeometry(0.55, 0.55, 0.05, 14).translate(0, 0.74, 0), stemG = new THREE.CylinderGeometry(0.05, 0.2, 0.72, 6).translate(0, 0.36, 0);
      const cSeatG = new THREE.BoxGeometry(0.45, 0.45, 0.45).translate(0, 0.225, 0), cBackG = new THREE.BoxGeometry(0.45, 0.45, 0.06).translate(0, 0.67, 0.2);
      const tables = [], chairs = [];
      for (const tx of [-5.5, -1.5]) for (const tz of [-42.5, -45.7]) {
        tables.push(mtx(tx, yd, tz));
        chairs.push(mtx(tx, yd, tz + 0.8, 0), mtx(tx, yd, tz - 0.8, Math.PI), mtx(tx + 0.8, yd, tz, Math.PI / 2), mtx(tx - 0.8, yd, tz, -Math.PI / 2));
      }
      instanced(topG, WOOD2, tables); instanced(stemG, FR, tables); instanced(cSeatG, FAB, chairs); instanced(cBackG, FAB, chairs);
      // planters with small trees, along the rail
      const spots = [[-8.9, -25], [-8.9, -30.5], [-8.9, -36], ...[2, 8, 14, 20, 26, 32].map((x) => [x, -14.4]), ...[-6, 0, 10, 16, 22, 28].map((x) => [x, -54.1])];
      const pots = [], trunks = [], crowns = [];
      spots.forEach(([x, z], k) => { const h = 1.6 + (k * 7 % 5) * 0.15; pots.push(mtx(x, yd, z)); trunks.push(mtx(x, yd + 0.8 + h / 2, z, 0, 1, h, 1)); crowns.push(mtx(x, yd + 0.8 + h + 0.7, z, k, 0.95 + (k % 3) * 0.1, 1.15, 0.95 + (k % 2) * 0.1)); });
      instanced(new THREE.BoxGeometry(1.2, 0.8, 1.2).translate(0, 0.4, 0), POT, pots);
      instanced(new THREE.CylinderGeometry(0.06, 0.09, 1, 6), BARK, trunks);
      instanced(new THREE.IcosahedronGeometry(1, 1), LEAF, crowns);
      // the tower's glass wall onto the deck, under a steel head
      box(SHOPG, TX0 - 0.2, H2 + 1.45, -29, 0.04, 2.7, 8.0); box(MULL, TX0 - 0.25, H2 + 2.85, -29, 0.12, 0.15, 8.2);
      for (let z = -25; z >= -33; z -= 2) box(MULL, TX0 - 0.22, H2 + 1.45, z, 0.08, 2.7, 0.08);
    }
    const win = [], winGeo = new THREE.BoxGeometry(1.0, 1.0, 0.16);
    const face = (x0, z0, x1, z1, yb, nf, fh, bay, ww, wh, out) => {   // windows along a face, outward normal `out` (radians)
      const L = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(L / bay), ry = Math.atan2(-(z1 - z0), x1 - x0);
      const nx = Math.sin(out), nz = Math.cos(out);
      for (let f = 0; f < nf; f++) for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n; win.push(mtx(x0 + (x1 - x0) * t + nx * 0.02, yb + f * fh + fh * 0.55, z0 + (z1 - z0) * t + nz * 0.02, ry, ww, wh, 1));
      }
    };
    face(-3.2, LZ0, LX1, LZ0, GF, 1, PF, 2.4, 1.6, 2.1, 0);
    face(LX0, LZ0, LX1, LZ0, GF + PF, NPOD - 1, PF, 2.4, 1.6, 2.1, 0);
    face(LX0, LZ1, LX1, LZ1, GF, NPOD, PF, 2.4, 1.6, 2.1, Math.PI);
    face(LX1, LZ0, LX1, LZ1, GF, NPOD, PF, 2.4, 1.6, 2.1, Math.PI / 2);
    face(LX0, -42, LX0, LZ1, GF, NPOD, PF, 2.4, 1.6, 2.1, -Math.PI / 2);
    face(LX0, LZ0, LX0, -42, GF + PF, NPOD - 1, PF, 2.4, 1.6, 2.1, -Math.PI / 2);
    // the tower: precast frame, a slab band each floor, windows in 1.6 m bays, balconies south and west, the crown
    const TW = TX1 - TX0, TD = TZ0 - TZ1, HT = NT * TF, TOP = H2 + HT;
    box(PRECAST, (TX0 + TX1) / 2, H2 + HT / 2, (TZ0 + TZ1) / 2, TW, HT, TD);
    for (let f = 1; f <= NT; f++) box(PRECAST, (TX0 + TX1) / 2, H2 + f * TF - 0.1, (TZ0 + TZ1) / 2, TW + 0.24, 0.3, TD + 0.24);
    face(TX0, TZ0 + 0.12, TX1, TZ0 + 0.12, H2, NT, TF, 1.6, 1.45, 2.5, 0);
    face(TX0, TZ1 - 0.12, TX1, TZ1 - 0.12, H2, NT, TF, 1.6, 1.45, 2.5, Math.PI);
    face(TX1 + 0.12, TZ0, TX1 + 0.12, TZ1, H2, NT, TF, 1.6, 1.45, 2.5, Math.PI / 2);
    face(TX0 - 0.12, TZ0, TX0 - 0.12, TZ1, H2, NT, TF, 1.6, 1.45, 2.5, -Math.PI / 2);
    instanced(winGeo, DARKG, win);
    const balc = [], rails = [], bGeo = new THREE.BoxGeometry(3.0, 0.2, 1.5), rGeo = new THREE.BoxGeometry(3.0, 1.05, 0.03);
    for (let f = 1; f < NT; f++) {
      const y = H2 + f * TF, shift = (f % 2) * 1.6;
      for (let x = TX0 + 2.6 + shift; x < TX1 - 2; x += 6.4) { balc.push(mtx(x, y + 0.1, TZ0 + 0.75)); rails.push(mtx(x, y + 0.72, TZ0 + 1.48)); }
      for (let z = TZ0 - 2.6 - shift; z > TZ1 + 2; z -= 6.4) { balc.push(mtx(TX0 - 0.75, y + 0.1, z, Math.PI / 2)); rails.push(mtx(TX0 - 1.48, y + 0.72, z, Math.PI / 2)); }
    }
    instanced(bGeo, CONC, balc); instanced(rGeo, glass("balcony-glass", 0xa9c0c6, 0.4), rails);
    box(PRECAST, (TX0 + TX1) / 2, TOP + 0.6, (TZ0 + TZ1) / 2, TW + 0.3, 1.2, TD + 0.3);           // the parapet
    box(ROOFD, (TX0 + TX1) / 2, TOP + 0.05, (TZ0 + TZ1) / 2, TW, 0.1, TD);
    box(CONC, (TX0 + TX1) / 2, TOP + 3, (TZ0 + TZ1) / 2, TW - 8, 6, TD - 8);                       // the mechanical penthouse
    for (let k = 0; k < 8; k++) {   // its louvered screen
      const yy = TOP + 1.2 + k * 0.62;
      box(CROWN, (TX0 + TX1) / 2, yy, TZ0 - 2.5, TW - 4, 0.35, 0.1, 0, -0.5); box(CROWN, (TX0 + TX1) / 2, yy, TZ1 + 2.5, TW - 4, 0.35, 0.1, 0, 0.5);
      box(CROWN, TX0 + 2.5, yy, (TZ0 + TZ1) / 2, 0.1, 0.35, TD - 4, 0, 0, 0.5); box(CROWN, TX1 - 2.5, yy, (TZ0 + TZ1) / 2, 0.1, 0.35, TD - 4, 0, 0, -0.5);
    }
    for (const [x, z] of [[TX0 + 2.5, TZ0 - 2.5], [TX1 - 2.5, TZ0 - 2.5], [TX0 + 2.5, TZ1 + 2.5], [TX1 - 2.5, TZ1 + 2.5]]) box(CROWN, x, TOP + 3.6, z, 0.25, 4.8, 0.25);
    // people at the doors and in the coffee shop
    person(P.crowd(23), -6.5, zF + 3.9, Math.PI);   // (v4: at the curb; v3's stood in the doorway)
    person(P.crowd(64), 1.0, -18.6, Math.PI / 2);
  }
  function CEIL0() { return mat("ceiling", 0xe4e1da, { roughness: 0.9, emissive: 0xe4e1da, emissiveIntensity: 0.32 }); }
  function LAMP0() { return mat("light-panel", 0xffffff, { roughness: 0.4, emissive: 0xfff3e0, emissiveIntensity: 1.0 }); }
  function CHROME0() { return mat("coffee-steel", 0xc4c8cb, { roughness: 0.3, metalness: 0.6 }); }
  function SGLASS0() { return glass("station-glass", 0xb7ccd2, 0.3); }
  function FRAME0() { return mat("station-frame", 0x2c3034, { roughness: 0.6, metalness: 0.15 }); }
  function GLASSG() { return glass("station-glass", 0xb7ccd2, 0.3); }

  // ---------------------------------------------------------------- the street
  if (street) {
    const CURB = mat("curb", 0xd0ccc2, { roughness: 0.9 }), ZEBRA = mat("crosswalk", 0xeeeeea, { roughness: 0.8 });
    const XW = -62, XE = 37;
    box(SIDEWALK, (XW + XE) / 2, 0.075, -9.625, XE - XW, 0.15, 4.55);          // Division's north sidewalk, lot line to curb (v7: to the curb's back, not under it)
    box(SIDEWALK, (XW + 4 + XE) / 2, 0.075, 8.575, XE - XW - 4, 0.15, 4.45);   // the south sidewalk
    box(CURB, (XW + XE) / 2, 0.08, -7.25, XE - XW, 0.16, 0.2); box(CURB, (XW + 4 + XE) / 2, 0.08, 6.25, XE - XW - 4, 0.16, 0.2);
    box(SIDEWALK, -45.8, 0.075, 25.5, 4.0, 0.15, 29);                            // Orleans St's east sidewalk, south of Division
    for (let k = 0; k < 8; k++) box(ZEBRA, -45.8, 0.02, -6.2 + k * 1.6, 3.6, 0.03, 0.6, 0);   // across Division, Orleans' east leg
    for (let k = 0; k < 7; k++) box(ZEBRA, -59 + k * 1.6, 0.02, 8.6, 0.6, 0.03, 3.6);       // across Orleans, south of Division
    if (station) for (let k = 0; k < 8; k++) box(ZEBRA, -16.5, 0.02, -6.2 + k * 1.6, 3.6, 0.03, 0.6);   // across Division at the station (under the el)
  }
  if (trees) {
    // v8 (Steven, 2026-12-12: "refine the landscaping"): the street trees in planted pits, not grates. Honeylocusts (light,
    // fine leaves) and lindens (darker), alternating, the city's usual parkway trees (ASSUMED): a trunk forking into three
    // limbs, a crown of five lobes; each in a 3.0 x 1.4 m pit along the curb, mulched, with groundcover clumps and a few
    // perennials (purple and yellow) inside a low steel hoop edge. Corten planters with shrubs either side of the CTA's and
    // the library's doors, and planted beds beside the south stairs' pads. Seeded, no randomness.
    const BARK = mat("bark", 0x5a4636, { roughness: 1 }), LEAF = mat("leaves", 0x5d7a3a, { roughness: 1, flatShading: true });
    const LEAF2 = mat("leaves-light", 0x7f9a48, { roughness: 1, flatShading: true }), SOIL = mat("mulch", 0x4b3a2c, { roughness: 1 });
    const GC = mat("groundcover", 0x4d6a33, { roughness: 1, flatShading: true }), SHRUB = mat("shrub", 0x3c5a2c, { roughness: 1, flatShading: true });
    const FL1 = mat("flower-purple", 0x7b5aa6, { roughness: 0.9 }), FL2 = mat("flower-yellow", 0xd9b43a, { roughness: 0.9 });
    const HOOP = mat("tree-hoop", 0x2a2d30, { roughness: 0.6, metalness: 0.3 }), CORTEN = mat("planter-corten", 0x7a4a2c, { roughness: 0.8 });
    const rnd = (k) => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
    const spots = [[-0.8, -8.15], [25.6, -8.15], [37.5, -8.15], [-38, -8.15],   // (v8: none in front of the library's sign or the tenants' door; v7: nearer the curb)
      [-6, 7.4], [10, 7.4], [26, 7.4]];
    const tr = [], limbs = [], lobes = [[], []], gc = [], fl = [[], []], shrubs = [];
    const tilted = (x, y, z, len, tilt, yaw, sx = 1) => { tmp.position.set(x, y, z); tmp.rotation.set(0, yaw, tilt, "YXZ"); tmp.scale.set(sx, len, sx); tmp.updateMatrix(); return tmp.matrix.clone(); };
    spots.forEach(([x, z], k) => {
      const h = 7.5 + rnd(k) * 2.5, fork = 0.15 + h * 0.32, sp = k % 2;            // height; where the trunk forks; species
      tr.push(mtx(x, 0.15 + (fork - 0.15) / 2, z, 0, 1, fork - 0.15, 1));
      for (let j = 0; j < 3; j++) {                                                 // three limbs, leaning out
        const yaw = j * 2.094 + rnd(k + j) , a = 0.45 + rnd(k * 3 + j) * 0.2, len = h * 0.28;
        const dx = -Math.sin(a) * Math.cos(yaw), dz = Math.sin(a) * Math.sin(yaw), dy = Math.cos(a);
        limbs.push(tilted(x + dx * len / 2, fork + dy * len / 2, z + dz * len / 2, len, a, yaw, 0.6));
      }
      const cy = fork + h * 0.3, R = sp ? 2.0 : 2.4;                                 // the crown: four lobes round a top one
      for (let j = 0; j < 4; j++) { const t = j * 1.571 + rnd(k + 9) ; lobes[sp].push(mtx(x + Math.cos(t) * R * 0.55, cy + (rnd(k * 7 + j) - 0.5) * 0.6, z + Math.sin(t) * R * 0.55, t, R * 0.8, R * 0.62, R * 0.8)); }
      lobes[sp].push(mtx(x, cy + R * 0.5, z, k, R * 0.75, R * 0.6, R * 0.75));
      // the pit: mulch 1 cm proud of the sidewalk, groundcover, perennials, a hoop edge (0.45 m) round it
      const PX = 1.5, PZ = 0.7;
      box(SOIL, x, 0.155, z, PX * 2, 0.03, PZ * 2);
      for (let j = 0; j < 7; j++) { const gx = x + (rnd(k * 11 + j) - 0.5) * (PX * 2 - 0.5), gz = z + (rnd(k * 13 + j) - 0.5) * (PZ * 2 - 0.4);
        if (Math.hypot(gx - x, gz - z) > 0.35) gc.push(mtx(gx, 0.2, gz, j, 0.34, 0.16, 0.3)); }
      for (let j = 0; j < 6; j++) { const gx = x + (rnd(k * 17 + j) - 0.5) * (PX * 2 - 0.6), gz = z + (rnd(k * 19 + j) - 0.5) * (PZ * 2 - 0.5);
        if (Math.hypot(gx - x, gz - z) > 0.35) fl[j % 2].push(mtx(gx, 0.36, gz, 0, 0.07, 0.07, 0.07)); }
      for (const [ax, az, bx, bz] of [[x - PX, z - PZ, x + PX, z - PZ], [x - PX, z + PZ, x + PX, z + PZ], [x - PX, z - PZ, x - PX, z + PZ], [x + PX, z - PZ, x + PX, z + PZ]]) span(HOOP, ax, az, bx, bz, 0.41, 0.45, 0.025);
      for (const [px, pz] of [[x - PX, z - PZ], [x + PX, z - PZ], [x - PX, z + PZ], [x + PX, z + PZ], [x, z - PZ], [x, z + PZ]]) box(HOOP, px, 0.3, pz, 0.025, 0.3, 0.025);
    });
    // corten planters with shrubs, against the glass either side of the CTA's door and the library's
    if (tower) for (const px of [-8.2, 2.4, 5.3, 10.7]) {
      box(CORTEN, px, 0.45, zF + 0.55, 1.2, 0.6, 0.7); box(SOIL, px, 0.76, zF + 0.55, 1.1, 0.02, 0.6);
      for (let j = 0; j < 3; j++) shrubs.push(mtx(px - 0.35 + j * 0.35, 1.0 + rnd(px + j) * 0.1, zF + 0.55, j, 0.32, 0.3 + rnd(px * 3 + j) * 0.08, 0.3));
    }
    // beds beside the south stairs' pads (outside their fences, from the sidewalk to the stairs' feet): mulch and shrubs
    if (station) for (const side of [1, -1]) {
      const s0 = sAtZ(10.9), s1 = sAtZ(P_S), F = at((s0 + s1) / 2, side * 10.75), ry = Math.atan2(-F.tz, F.tx);
      box(SOIL, F.x, 0.155, F.z, s0 - s1, 0.03, 1.6, ry);
      for (let j = 0; j < 6; j++) { const Q = at(s1 + (s0 - s1) * (j + 0.5) / 6, side * (10.45 + (j % 2) * 0.6)); shrubs.push(mtx(Q.x, 0.45, Q.z, j, 0.5, 0.42 + rnd(j + side) * 0.1, 0.5)); }
    }
    instanced(new THREE.CylinderGeometry(0.13, 0.19, 1, 8), BARK, tr);
    instanced(new THREE.CylinderGeometry(0.09, 0.13, 1, 6), BARK, limbs);
    instanced(new THREE.IcosahedronGeometry(1, 1), LEAF, lobes[0]); instanced(new THREE.IcosahedronGeometry(1, 1), LEAF2, lobes[1]);
    instanced(new THREE.IcosahedronGeometry(1, 0), GC, gc); instanced(new THREE.IcosahedronGeometry(1, 0), SHRUB, shrubs);
    instanced(new THREE.IcosahedronGeometry(1, 0), FL1, fl[0]); instanced(new THREE.IcosahedronGeometry(1, 0), FL2, fl[1]);
  }

  // ---------------------------------------------------------------- the walkthrough's people (v7, option `walkthrough`)
  // More people, standing (assets/people.js has no walk cycle), seeded, for brag-output/2026-12-11-division-orleans's
  // walkthrough (which builds the film with ?walkthrough): on the sidewalks, in the coffee shop, at the Ventra machines
  // and the gates' paid side, at the west elevator, on the platform. [kind (null: anyone), seed, x, z, facing, y]
  if (walkthrough) for (const [kind, seed, x, z, ry, y = null] of [
    [null, 31, -40.5, -10.6, Math.PI / 2], ["commuter", 4, 9.0, -9.6, -Math.PI / 2], [null, 52, 14.5, -9.2, Math.PI], ["student", 8, -8.0, 9.4, 0], [null, 77, -6.6, 8.4, -0.3],
    ["nurse", 12, 0.9, -20.0, Math.PI / 2], [null, 45, 2.7, -24.1, Math.PI / 2], ["dress", 6, 0.6, -28.5, Math.PI / 2], [null, 93, -2.0, -30.8, 0],
    ["commuter", 19, -7.6, -21.0, -Math.PI / 2], ["parent", 22, -30.4, -13.4, -Math.PI / 2],
    ["student", 27, -27.75, -23.5, Math.PI / 2, PLAT], ["elder", 3, -27.85, -27.8, Math.PI / 2 - 0.5, PLAT], [null, 61, -28.6, -52.0, Math.PI / 2, PLAT], ["parent", 14, -28.6, -58.0, Math.PI, PLAT],
  ]) person(kind ? P.person(kind, seed) : P.crowd(seed), x, z, ry, y, kind === "parent" ? "stroller" : "standing");

  // ---------------------------------------------------------------- what the linter checks (v7)
  // tools/scene-lint.mjs reads userData.lintArea off any object in the scene: a box in the object's own frame, where to
  // start the floors' walk (seeds: the sidewalk, the station house, both platforms) and the people. Here: the station,
  // the tower's ground floor, the passage, hall and stairs, both platforms and the sidewalks.
  if (station || tower) root.userData.lintArea = { name: "Division/Orleans", min: [-45, -1, -120], max: [40, 20, 30],
    seeds: [[-1.5, 0.15, -9.5], [-1.0, 0.1, -16.0], [-28.0, PLAT, -40.0], [-17.0, PLAT, -40.0], [-20.0, 0.15, 9.0]], people: lintPeople };

  // ---------------------------------------------------------------- merge
  for (const [m, list] of parts) {
    let nv = 0; for (const g of list) nv += g.index ? g.index.count : g.attributes.position.count;
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2);
    let o = 0;
    for (const g0 of list) {
      const g = g0.index ? g0.toNonIndexed() : g0, n = g.attributes.position.count;
      pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); uv.set(g.attributes.uv.array, o * 2); o += n;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    const mesh = new THREE.Mesh(geo, m); mesh.name = m.name; if (m.transparent) mesh.renderOrder = 2; root.add(mesh);
  }
  for (const [geo, m, mats] of inst) {
    const im = new THREE.InstancedMesh(geo, m, mats.length); mats.forEach((x, i) => im.setMatrixAt(i, x)); im.name = m.name; if (m.transparent) im.renderOrder = 2;
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); root.add(im);
  }
  for (const [m, w, h, x, y, z, ry] of signs) plane(m, w, h, x, y, z, ry);
  if (crowd.length) { const b = P.bake(crowd); b.name = "riders"; root.add(b); }

  // counts
  let tris = 0; const mset = new Set();
  root.traverse((o) => { if (o.isMesh) { const g = o.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3; tris += n * (o.isInstancedMesh ? o.count : 1); (Array.isArray(o.material) ? o.material : [o.material]).forEach((q) => mset.add(q)); } });
  const rider = root.getObjectByName("riders"), rg = rider && rider.geometry;
  root.userData.counts = { triangles: Math.round(tris), materials: mset.size, riders: crowd.length, riderTriangles: rg ? (rg.index ? rg.index.count : rg.attributes.position.count) / 3 : 0 };
  return root;
}
