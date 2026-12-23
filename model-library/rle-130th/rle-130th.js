// The CTA Red Line Extension's 130th Street station, the new southern terminal of the Red Line, between Altgeld Gardens
// (and the oval lawn of the park east of it) and the Kensington Branch, south of the E 130th St overpass. Walsh-VINCI
// Transit Community Partners (design-build, contract awarded August 2024); construction summer 2027 to spring 2029,
// service in 2030. Not part of the CrossTowner network and not in any film: a standalone model, for fun and for sharing as
// glTF, like salt-shed.js. Version 2 (November 28, 2026): rebuilt on the RLE parts kit (rle-kit.js) with the dimensions
// read from CTA's 2022 Final EIS plan-and-profile sheets (refs/rle/DIMENSIONS.md, dimensions.json).
// Version 3 (November 28, 2026): on kit v3 (the platform signs' address line "1300 E | 13000 S"; the E number is estimated
// from the longitude, 2.6 km east of State Street), lighter (37 people instead of 52, baked into one mesh and one material;
// the walk's trees at icosahedron detail 1), and the plaza's and the walk's trees 15 m tall with high crowns, as VIS02 draws
// them; re-checked against VIS01 and VIS02 with cameras solved by least squares (scratchpad rle/polish2/solve.py). It uses
// no kit pier or stair (the overpass is its own), and no rendering shows a standing monolith sign. 191,893 triangles,
// 64 materials (as exported to glTF).
// Version 4 (November 28, 2026): side platforms and a stub end (Steven, 2026-11-28: "it looks like 130th has side platforms
// and a stub end track whereas our flyover shows the track continuing beyond where it should"). Two side platforms, 520 ft
// (158.5 m) long and 4.4 m wide, outside Tracks 1 and 2, which stay 13'-0" apart (no swing); both tracks end in bumpers
// under the closed section at the entrance block's north face (about 289+99 at the bumper heads), and a concourse at
// platform level crosses the track ends to join the platforms; the yard lead ends in a bumper 6 m north of the west
// platform. Nothing runs on beside the stationhouse any more. The stationhouse, plaza, bus canopy and lot don't move.
// Version 5 (November 28, 2026): the buses lie along the sawtooth bays' long curbs, westbound with their doors at the curb
// (Steven: "buses pull in and are parallel to the long side of the sawtooth"), the teeth turned to suit. Nothing else moved:
// CTA's January 2026 site plan, georeferenced to OpenStreetMap's streets, puts the track ends about 130 m north of v4 and
// the 2022 sheets put them about 100 m south, so the station's position is unresolved (NOTES.md, "RLE 130th v5").
//
// What it draws, north to south:
//   - The E 130th St overpass (about 277+80 to 278+40), with the road 5.85 m over the top of rail, on fill either side.
//   - Three tracks on ballast on a low fill: the yard lead (west), Track 1 (southbound) and Track 2 (northbound), 3.96 m
//     apart under the overpass; a double crossover between Tracks 1 and 2 and a crossover from Track 1 to the yard lead,
//     between 278+80 and 284+40, just south of the overpass. The yard lead ends in a bumper north of the platforms (v4).
//     Third rail outside, with cover boards.
//   - Two side platforms (v4), 158.5 m, 4.4 m wide, 1.07 m over the rails, the west one against the station's west wall,
//     the east one with a glass railing on its back; their middle under open white canopies, their south part under a
//     closed white roof behind the station's red glass screen; the north 30 m open.
//   - The stub end: Tracks 1 and 2 end in bumpers under the closed section, and a concourse joins the two platforms across
//     the track ends and leads into the entrance block.
//   - The station's west wall along the tracks (dark brick, the red screen above it, the white "ALTGELD GARDENS" panel);
//     the entrance block (red brick, taller, its glass front under a dark canopy, the roundel and "130th Station"); and the
//     long dark-brick stationhouse to its south, beside the tail tracks.
//   - West of it: the plaza (pavers, brick seat terraces stepping down from the wall, round concrete seats, a grid of
//     trees, bollards, lights, bike racks), the tree-lined walk to the park road, the bus area with its flat white canopy
//     across the apron and five sawtooth bays on its south side, the park-and-ride lot north of the plaza, and the park road.
//
// Where the numbers come from:
//   - Track and heights: CTA, Red Line Extension Final EIS (August 2022), Appendix F plan and profile, sheets CT-1029 and
//     CT-1030 (refs/rle/DIMENSIONS.md and dimensions.json): stationing (south is +), three tracks 13'-0" (3.96 m) apart,
//     Track 2 swinging to 35'-2" (10.71 m) from Track 1 by 286+00, the full spread 286+00 to 293+40, the crossovers 278+80
//     to 284+40, the track ends at 293+40 (no bumpers labeled), the 130th St overpass at 277+80 to 278+40, and the profile:
//     top of rail (TOR) 12.17 ft north of 287+00, rising to 13.11 at 290+00 and back to 12.26 at 293+00, over existing
//     ground of 5.3 to 8.3 ft. The model's ground is flat, at 6.95 ft on the drawings' datum (the mean of the ground from
//     287+00 to 293+00), so the rails stand 1.59 to 1.88 m over it (the sheets give 1.46 to 2.15 m over the uneven ground),
//     and the overpass's road (31.35 ft) 7.44 m over it, 5.85 m over the rails.
//   - Where: the drawings' plan sheets (1 in = 50 ft, with their north arrow) put 130th St's overpass 466 m (278+10 to
//     293+40) and the diagonal road at about 281+10 375 m north of the track ends. Measured that way from OpenStreetMap's
//     E 130th St (ways 435502180, 773670630) and that road (24068369), where they cross the RLE construction ways, the track
//     ends fall 19 to 30 m north of OpenStreetMap's bumpers; the model takes 24 m. The tracks' line and heading (24.1
//     degrees east of south) and their offsets across still follow OpenStreetMap's ways 1523188664, 1524103136 and
//     1524103154, which agree with the drawings' spacing within 0.7 m. Chicago Cityscape's stations_cta (gid 149) and the
//     repo's RLE GTFS stop are 75 and 160 m off and aren't used.
//   - Design: CTA's renderings (transitchicago.com/rle/renderings): the plaza views of June 18, 2026 (VIS01 to VIS03), the
//     January 16, 2026 meeting board (site plan, aerial), and the April 8, 2025 stationhouse and aerial views. The site
//     plan gives the order (platform, closed section, entrance block, stationhouse along the tracks), the platform's length
//     (about 128 m, with the closed part), the bus canopy across the apron with the sawtooth bays on its south side. The
//     renderings give the massing, the materials and the plaza. Version 3 read an island from them and the 2022 drawings;
//     version 4 follows Steven's reading of the 2026 renderings (side platforms, a stub end): VIS01 and the January 2026
//     aerial show lawn and trees east of the closed section and no track beside the stationhouse, and the site plan's
//     track strip ends at the building's north end. June 2026 replaces January's kiss-and-ride loop with the parking
//     lot, and the April 2025 solar-panelled canopies with flat white roofs; this follows June 2026.
//   Assumed (in no published drawing): the platforms' height (1.07 m over TOR, the 7000-series floor), width (4.4 m, as in
//   the other three stations) and edges (1.55 m from the track centres); the stub end's exact position (the 2022 sheets
//   end all three tracks at about 293+20 to 293+50, beside where the stationhouse now stands; v4 ends them at the entrance
//   block, as the 2026 renderings show); the concourse across the track ends, and how riders get down from it to the
//   plaza (inside the entrance block, not modelled); the yard lead's end north of the platforms (no rendering shows a
//   third track beside the station); the crossovers' exact form (one double, one single); the
//   stationhouse's plan and heights (entrance block 8.2 m, the rest 6 m), read from the renderings and the site plan;
//   the west wall's 4 m offset from the yard lead (the site plan draws no yard lead, so the buildings move 4 m west for
//   it); the bus area, the lot, the plaza's layout, trees, lights, people and buses; the overpass's structure.
//   Left out: the Kensington Branch east of the tracks, the forest preserve road, signals, fare equipment, the inside.
//   Reference images: model-library/rle-130th/rle-130th.md.
//
//   import * as THREE from "three";
//   import { buildRle130th, RLE_130TH_CENTRE } from "./rle-130th.js";
//   scene.add(buildRle130th({ THREE, origin: RLE_130TH_CENTRE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). Pass { origin: RLE_130TH_CENTRE } to put the frame's origin (version 3's island centre line at 293+40; since
// version 4 the running tracks' centre line is at s = -3.375 and the stub end at t = -103.8) at (0, 0, 0), on the ground. (Version 1 put that point at OpenStreetMap's bumpers, 24 m further south-south-east.) It needs a
// browser (or another DOM with <canvas>): the textures are painted on canvas, here and in the kit. Nothing random.
//
// Version 8 (December 22, 2026): the finish 103rd and 111th Streets got (the kit's finish "fine"), for what this ground-level
// station has. The walls are fine brick (dark, and red round the entrance); the entrance's glass is a real recessed front on
// each side of its corner, on lit lobbies, between red piers (VIS02, VIS03); the stationhouse has windows with frames and
// glass; the screen over the west wall is see-through perforated red panels in frames; the platforms have picket railings,
// blue-and-white edges and white canopies with standing seams; the plaza (VIS02) has gravel tree pits, grey discs and a winding
// band in its paving, planted beds of grasses, warm brick terraces; leafy trees, softer asphalt, cars with cabins and wheels.
// Errors put right: the terraces hid the lower half of the white panel (steps 0.3 m, not 0.45); the overpass's side slopes faced inward and didn't show, and its ends stood open (now solid fill
// with wing walls); round seats, crossovers, stall paint and paving shared planes and flickered; the floating pieces. New option:
// parkingLot: false leaves out the park-and-ride (the Development Map draws no parking lots).
// 202,870 triangles, 55 materials.
//
// Version 9 (December 23, 2026): laid out again from CTA's January 2026 site plan and its renderings of June 18, 2026 (VIS01 to
// VIS03), read element by element. TP(x) and SP(y) below turn a pixel of the plan (private/130th-site-plan-20260116.png, 1954
// px wide) into this frame. What was wrong, and is now as CTA shows it:
//   - Where it stands. The plan's own inset names its streets: fitted to S Greenwood Ave's junctions with E 130th Pl and E 132nd
//     St, the entrance's north face is at t -200, not -95.5: about 104 m nearer 130th St, across from the middle of the park.
//     Where versions 4 to 8 stood, the plan's bus yard covers E 132nd St and its walk misses the park. The City's zoning map agrees: the T district made for the station
//     (SO2024-0013088) ends at the bus yard's south edge and reaches Greenwood Ave at the walk and the new street. (The frame and
//     RLE_130TH_CENTRE don't move; RLE_130TH_STATION is the entrance.)
//   - The tracks stop about 37 m short of the building, and an enclosed walk between the platforms leads on to it (columns
//     either side); the red screen is that enclosure's, 49 m long. The platforms are 520 ft still, now t -360.5 to -202.
//   - Heights, read off people beside the walls: the stationhouse 6.1 m (it was 8.2 and 6.0), its canopy 4.0 to 4.6 m, the
//     platform wall 3.0 m, the red screen to 4.9 m. So the platforms stand about 1.9 m over the plaza. The 2022 profile has
//     the rails 2 m over today's ground, so the plaza must be filled about a metre: G() takes the ground as 9.4 ft at the
//     station, easing to today's 5.9 ft north of the platforms.
//   - The entrance block: 10.7 m along the tracks and 19 m deep (it was 18 by 14), its doors on the north face by the plaza's
//     corner, five tall windows between piers on the west face and no doors there; the roundel nearest the corner on both.
//     A red link runs from it across the track ends. The stationhouse steps back twice, 77 m in all; the grey, low-gabled
//     annex east of it (VIS01) replaces a brick penthouse.
//   - The drop-off loop with its planted middle and trees, between two arms of the plaza (it was missing); the parking lot
//     north of the loop, not on it; the new street in front (10.7 m wide), the walk across it to S Greenwood Ave.
//   - The bus bays: five straight fingers parallel to the tracks, open at both ends, under the north part of a 43 m canopy,
//     with a crosswalk along the canopy between round islands, and a planted island at the west end (it had sawtooth bays).
//   - The low brick seat steps in front of the white panel, the planted bed along the wall north of it.
// No published drawing shows a stair, elevator or ramp here: riders reach the platforms from inside the building, and how
// isn't drawn. Assumed: that, the crossovers' places (squeezed between the overpass and the platforms, which the 2022 sheets
// had farther south), what the grey annex holds, the staff lot's shape, plants, lights, people, buses, cars.
// New option: surroundings: false leaves out the lawn, the woods and the 130th St overpass, for a scene that draws its own.
import { rleKit } from "../rle-kit/rle-kit.js";

export const RLE_130TH_BBOX = [-87.59712, 41.65528, -87.59262, 41.66034];   // [west, south, east, north], round everything drawn
export const RLE_130TH_STATION = [-87.594422, 41.657585];        // v9: the entrance (s -20, t -200): the middle of what there is to see
export const RLE_130TH_CENTRE = [-87.593221, 41.656015];         // the frame's origin: v3's island centre line at 293+40
const FILM_ORIGIN = [-87.620063, 41.863968];

// ---- the station's own frame: t along the tracks (+ to the south-south-east, 0 at 293+40), s across (+ east-north-east)
const ANG = Math.atan2(0.408, 0.913);                            // 24.1 degrees east of south, from OpenStreetMap's tracks
const AX = [Math.sin(ANG), Math.cos(ANG)];                       // along, as [x, z]
const EX = [Math.cos(ANG), -Math.sin(ANG)];                      // across, to the east-north-east
const FT = 0.3048;
const T_OF = (sta) => (sta - 29340) * FT;                        // stationing (feet, e.g. 28600 for 286+00) to t
// track centres (s): all three straight, 13'-0" (3.96 m) apart. Version 4: side platforms outside the two running tracks,
// so Track 2 no longer swings east to 35'-2" for an island (s = 0 stays where version 3's island centre line was, so the
// frame and RLE_130TH_CENTRE don't move; the running tracks' centre line is now at s = -3.375)
const S_T1 = -10.71 / 2, S_YL = S_T1 - 3.96, S_T2N = S_T1 + 3.96;
const S_MID = (S_T1 + S_T2N) / 2;
const sT2 = () => S_T2N;
// top of rail over the model's ground, from the FEIS profile (TOR on Track 2, every 100 ft; the ground from G())
// v9: the ground's height (ft): 9.4 at the station (its plaza, filled about a metre), today's 5.9 north of the crossovers
const G = (t) => t > -365 ? 9.4 : t < -455 ? 5.9 : 5.9 + 3.5 * (t + 455) / 90;
const PROFILE = [[26700, 12.17], [28600, 12.17], [28700, 12.32], [28800, 12.62], [28900, 12.92], [29000, 13.11], [29100, 12.86],
  [29200, 12.56], [29300, 12.26], [29340, 12.20]];
const torY = (t) => {
  const sta = t / FT + 29340;
  if (sta <= PROFILE[0][0]) return (PROFILE[0][1] - G(t)) * FT;
  for (let i = 1; i < PROFILE.length; i++) if (sta <= PROFILE[i][0]) {
    const [a, ya] = PROFILE[i - 1], [b, yb] = PROFILE[i];
    return (ya + (yb - ya) * (sta - a) / (b - a) - G(t)) * FT;
  }
  return (PROFILE[PROFILE.length - 1][1] - G(t)) * FT;
};
const OVERPASS = { t: (T_OF(27780) + T_OF(27840)) / 2, w: 18.3, road: (31.35 - 5.9) * FT };
// ---- version 9: a pixel (x, y) of CTA's January 2026 site plan in this frame: x runs south along the tracks, y west across them.
// Its north face of the building (x 880) is at t -200, its track centre line (y 153) at the running tracks'; 0.102 m a pixel
// along and 0.097 across, from the plan's fit to S Greenwood Ave
const TP = (x) => -200 + (x - 880) * 0.102, SP = (y) => -3.7 + (153 - y) * 0.097;
const EN_T0 = TP(880);                                           // the entrance block's north face
const T_RAIL = TP(517);                                          // the running tracks' rail ends: -237.0
// two side platforms, 520 ft (158.5 m) long, 4.4 m wide, edges 1.55 m from the track centres (as in 103rd, 111th, Michigan),
// their south ends where the plan's building outline ends beside the red link
const PLAT = { t0: TP(860) - 158.5, t1: TP(860), w: 4.4, h: 1.07, eW: S_T1 - 1.55, eE: S_T2N + 1.55 };
const YL_END = PLAT.t0 - 6;                                      // the yard lead's rail end, north of the west platform
const SHED_T = TP(402);                                          // where the closed section (white roof, red screen) begins: -248.8
const WALL_S = PLAT.eW - PLAT.w - 0.35;                          // the west wall along the west platform's back: -11.65
const ROAD = [SP(1035), SP(925)];                                // the new street in front, across: -89.3 to -78.6
const LOOP = { t0: TP(552), t1: TP(748), top: SP(450), mouth: ROAD[1] };   // the drop-off loop
const PZ = { t0: TP(470), t1: TP(985) };                         // the plaza, along
const APRON_T1 = TP(1780);                                       // the bus yard's south edge: -108.2
const NORTH = -505;                                              // the model's north edge
const LAWN_T1 = APRON_T1 + 14;                                   // the lawn's south edge: short of E 132nd St
// a small building that stands on the plaza's site today (OpenStreetMap way 978925553), for maps to hide with the footprints
const GONE = [[-87.594603, 41.657817], [-87.594528, 41.657846], [-87.59446, 41.657749], [-87.594534, 41.65772], [-87.594603, 41.657817]];

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// The ground the model stands on, as closed rings of local meters [x0, z0, x1, z1, ..., x0, z0], for clearing OpenStreetMap's
// buildings: the station, its plaza, bus area and parking (one ring), and the tracks' right-of-way north of it to the
// overpass (another).
export function rle130thSite(origin = FILM_ORIGIN) {
  const [cx, cz] = local(origin)(...RLE_130TH_CENTRE);
  const P = (s, t) => [cx + s * EX[0] + t * AX[0], cz + s * EX[1] + t * AX[1]];
  const ring = (pts) => { const r = pts.flatMap(([s, t]) => P(s, t)); return [...r, r[0], r[1]]; };
  return [
    ring([[-92.5, -345], [12, -345], [12, -102], [-92.5, -102]]),
    ring([[-20, NORTH], [14, NORTH], [14, -345], [-20, -345]]),
  ];
}

// the station's buildings, for the Development Map's `replaces`, as closed rings of local meters: the entrance block, the
// stationhouse's two parts, and the closed section over the platforms' south end
export function rle130thBuildingFootprints(origin = RLE_130TH_CENTRE) {
  const [cx, cz] = local(origin)(...RLE_130TH_CENTRE), e = WALL_S + 0.2;
  return [[SP(428), e, EN_T0, PZ.t1], [SP(412), e, PZ.t1, TP(1355)], [SP(380), e, TP(1355), TP(1640)], [WALL_S - 0.45, PLAT.eE + PLAT.w + 0.3, SHED_T, EN_T0]]
    .map(([a, b, c, d]) => [[a, c], [b, c], [b, d], [a, d], [a, c]].flatMap(([s, t]) => [cx + s * EX[0] + t * AX[0], cz + s * EX[1] + t * AX[1]]))
    .concat([GONE.flatMap(([lon, lat]) => local(origin)(lon, lat))]);
}

export function buildRle130th({ THREE, origin = FILM_ORIGIN, parkingLot = true, surroundings = true, train = false, makeTrain = null }) {
  const [cx, cz] = local(origin)(...RLE_130TH_CENTRE);
  const K = rleKit({ THREE, finish: "fine" });
  const g = new THREE.Group();
  g.name = "rle-130th";
  g.position.set(cx, 0, cz);
  const f = new THREE.Group();                                   // the station's frame: local x = s, local z = t
  f.rotation.y = ANG;
  g.add(f);
  const kf = new THREE.Group();                                  // the kit's frame inside it: kit x = -t (north), kit z = s
  kf.rotation.y = Math.PI / 2;
  f.add(kf);
  const kitParts = new THREE.Group(); kitParts.name = "kit-parts"; kf.add(kitParts);
  const loose = new THREE.Group(); loose.name = "trees-people"; kf.add(loose);   // kept as they are (vertex colours, matcaps)
  // place a kit part at (s, y, t), its +x turned to point along (ds, dt) (default: north, up the line)
  const put = (o, s, y, t, dir = [0, -1], into = kitParts) => {
    o.position.set(-t, y, s); o.rotation.y = Math.atan2(-dir[0], -dir[1]); into.add(o); return o;
  };

  // the kit's boxes, instanced, given in this frame: s0..s1, y0..y1, t0..t1 (the kit's x is -t, its z is s)
  const kb = K.builder("fittings"), ib = (k, s0, s1, y0, y1, t0, t1) => K.ibox(kb, k, -t1, -t0, y0, y1, s0, s1);
  const beds = K.builder("beds"), plants = (s0, s1, t0, t1, y, seed, n = 1.6, size = 1) => K.plantBed(beds, -t1, -t0, s0, s1, y, seed, n, size);

  // ======== textures, painted in code ========
  const canvas = (w, h) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; return [cv, cv.getContext("2d")]; };
  const texOf = (cv, repeat = true) => {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const hash = K.hash;
  const grid = (base, line, n, noise) => {                       // pavers, concrete, asphalt: n x n cells a repeat
    const [cv, c] = canvas(256, 256);
    c.fillStyle = base; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 400 * noise; i++) { c.fillStyle = `rgba(${hash(i) > 0.5 ? "255,255,255" : "0,0,0"},0.07)`; c.fillRect(hash(i + 1) * 256, hash(i + 2) * 256, 2, 2); }
    c.strokeStyle = line; c.lineWidth = 1.5;
    for (let i = 0; i <= n; i++) { const p = i * 256 / n; c.beginPath(); c.moveTo(p, 0); c.lineTo(p, 256); c.moveTo(0, p); c.lineTo(256, p); c.stroke(); }
    return texOf(cv);
  };
  const roundel = (c, x, y, r) => {
    c.fillStyle = "#ffffff"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = "#c60c30"; c.beginPath(); c.arc(x, y, r * 0.86, 0, 7); c.fill();
    c.fillStyle = "#ffffff"; c.font = `italic bold ${r * 0.9}px Helvetica, Arial, sans-serif`;
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("cta", x, y + r * 0.04);
  };
  // on the red brick: "130th Station" and the roundel, 6.5 m x 1.3 m, the roundel toward the plaza's corner on both faces (VIS02, VIS03)
  const signTex = (left) => {
    const [cv, c] = canvas(1024, 205);
    c.clearRect(0, 0, 1024, 205);
    c.fillStyle = "#ffffff"; c.font = "500 78px Helvetica, Arial, sans-serif"; c.textAlign = left ? "left" : "right"; c.textBaseline = "middle";
    c.fillText("130th Station", left ? 215 : 809, 106);
    roundel(c, left ? 102 : 922, 102, 96);
    return texOf(cv, false);
  };
  const muralTex = (() => {                                      // the white panel on the wall by the terraces
    const [cv, c] = canvas(1024, 160);
    c.fillStyle = "#efeeea"; c.fillRect(0, 0, 1024, 160);
    c.fillStyle = "#8c8a86"; c.font = "bold 74px Helvetica, Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("ALTGELD GARDENS", 512, 84);
    return texOf(cv, false);
  })();
  const grassTex = (() => {                                      // mown lawn, 8 m
    const [cv, c] = canvas(256, 256); c.fillStyle = "#829e54"; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 5000; i++) { c.fillStyle = hash(i) > 0.5 ? "rgba(45,75,25,0.16)" : "rgba(180,195,105,0.14)"; c.fillRect(hash(i + 7) * 256, hash(i + 13) * 256, 2, 3); }
    return texOf(cv);
  })();
  const gravelTex = (() => { const [cv, c] = canvas(128, 128); c.fillStyle = "#a9a7a2"; c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 2600; i++) { c.fillStyle = ["rgba(60,58,55,0.35)", "rgba(255,255,255,0.35)", "rgba(120,115,108,0.4)"][Math.floor(hash(i * 1.7) * 3)]; c.fillRect(hash(i + 3) * 128, hash(i + 11) * 128, 2.5, 2.5); } return texOf(cv); })();
  /*
   * The white roofs after about a year outdoors: grayed by soot, blotchy, darker along the seams, with rings where water
   * stood and faint streaks. ROOF_M metres a repeat; everything wraps round the edges, so the repeats don't show.
   */
  const ROOF_M = 32;
  const roofTex = (() => {
    const N = 1024, [cv, c] = canvas(N, N); c.fillStyle = "#b1aea6"; c.fillRect(0, 0, N, N);   // (the scene's sun lifts it to a light gray)
    const wrap = (x, y, r, paint) => { for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) if (x + dx > -r && x + dx < N + r && y + dy > -r && y + dy < N + r) paint(x + dx, y + dy); };
    for (let i = 0; i < 90; i++) {                                // broad soot and paler patches
      const r = 45 + hash(i + 0.3) * 120, dark = hash(i + 0.7) < 0.62, a = 0.07 + 0.11 * hash(i + 0.9);
      wrap(hash(i + 0.1) * N, hash(i + 0.2) * N, r, (x, y) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, dark ? `rgba(92,87,78,${a})` : `rgba(240,239,234,${a})`); g.addColorStop(1, dark ? "rgba(92,87,78,0)" : "rgba(240,239,234,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); });
    }
    for (let i = 0; i < 16; i++) {                                // dried puddles: a faint rim round a dusty middle
      const r = 14 + hash(i + 40.3) * 34, q = 0.6 + 0.4 * hash(i + 40.6);
      wrap(hash(i + 40.1) * N, hash(i + 40.2) * N, r + 4, (x, y) => { c.beginPath(); c.ellipse(x, y, r, r * q, hash(i + 40.9) * 3, 0, 7); c.fillStyle = "rgba(82,74,58,0.12)"; c.fill(); c.strokeStyle = "rgba(70,62,48,0.2)"; c.lineWidth = 3; c.stroke(); });
    }
    for (let i = 0; i < 130; i++) { const y = hash(i + 60.1) * N, x = hash(i + 60.2) * N, l = 50 + hash(i + 60.3) * 170; c.fillStyle = `rgba(84,79,70,${0.06 + 0.09 * hash(i + 60.4)})`; for (const dx of [-N, 0]) c.fillRect(x + dx, y, l, 1.5 + hash(i + 60.5) * 4); }   // streaks
    for (let i = 0; i < 10; i++) { const y = (i + 0.5) * N / 10; c.fillStyle = "rgba(74,68,58,0.2)"; c.fillRect(0, y - 4, N, 9); c.fillStyle = "rgba(58,54,46,0.38)"; c.fillRect(0, y, N, 1.5); }   // the sheets' seams, 3.2 m apart, holding dirt
    return texOf(cv);
  })();
  const M = {};
  const mat = (k, o, map, scale) => { M[k] = { m: new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o, map: map || null }), scale: scale || null }; M[k].m.name = `rle-130th-${k}`; };
  // the kit's materials where it has the look; [the kit's, metres a repeat]
  const use = (k, m, t = 1) => { M[k] = { m, scale: [t, t] }; };
  use("brickDark", K.brick("#61585c"), 2); use("brickRed", K.brick("#b22c2b"), 2); use("brickWarm", K.brick("#ad6a54"), 2);
  use("coping", K.M.white); use("white", K.M.white); use("steel", K.M.darkSteel); use("concrete", K.M.formed, 3); use("walk", K.M.walk, 6);
  use("asphalt", K.M.asphalt, 8); use("bridge", K.M.formed, 3); use("glass", K.M.windscreen); use("disc", K.M.under); use("bed", K.M.bed, 3);
  mat("roof", { roughness: 0.9 }, roofTex, [ROOF_M, ROOF_M]);
  mat("paleMetal", { color: 0xd9d8d3, roughness: 0.75 });          // the annex's walls
  mat("pavers", {}, grid("#c4c3be", "#adaca7", 6, 2), [3.6, 3.6]);
  mat("paversWarm", {}, grid("#cbab92", "#b39078", 8, 2), [2.4, 2.4]);
  mat("grass", {}, grassTex, [8, 8]);
  mat("fill", { color: 0xe6e2c4 }, M.grass.m.map, [8, 8]);                              // the grassed slopes of the track fill
  mat("subgrade", { color: 0x7d776d });
  mat("signN", { roughness: 0.6, transparent: true, alphaTest: 0.4 }, signTex(false)); mat("signW", { roughness: 0.6, transparent: true, alphaTest: 0.4 }, signTex(true));
  mat("mural", {}, muralTex);
  mat("gravel", {}, gravelTex, [1.5, 1.5]);
  mat("yellow", { color: 0xd9ab2c });

  // ======== geometry of our own, collected a material at a time in the frame's coordinates (s, y, t) ========
  const B = {};
  const bin = (k) => B[k] || (B[k] = { p: [], n: [], u: [] });
  const face = (k, a, b, c, d, n, uv) => {                       // a quad a-b-c-d, counter-clockwise seen from n
    const q = bin(k);
    for (const [p, w] of [[a, uv[0]], [b, uv[1]], [c, uv[2]], [a, uv[0]], [c, uv[2]], [d, uv[3]]]) {
      q.p.push(p[0], p[1], p[2]); q.n.push(n[0], n[1], n[2]); q.u.push(w[0], w[1]);
    }
  };
  // a box centered at (s, y, t) with sizes (ws, h, wt), y its bottom, turned `yaw` about its vertical axis
  const box = (k, s, y, t, ws, h, wt, o = {}) => {
    const yaw = o.yaw || 0, cs = Math.cos(yaw), sn = Math.sin(yaw);
    const sc = M[k].scale || [1, 1], whole = !!o.whole;
    const P = (a, b, c) => [s + a * cs + c * sn, y + b, t - a * sn + c * cs];
    const R = (v) => [v[0] * cs + v[2] * sn, v[1], -v[0] * sn + v[2] * cs];
    const hx = ws / 2, hz = wt / 2;
    const uv = (w, hh) => whole ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[0, 0], [w / sc[0], 0], [w / sc[0], hh / sc[1]], [0, hh / sc[1]]];
    const F = o.faces || (y <= 0.001 ? "nsewt" : "nsewtb");      // (v8: no underside on the ground)
    if (F.includes("e")) face(k, P(hx, 0, hz), P(hx, 0, -hz), P(hx, h, -hz), P(hx, h, hz), R([1, 0, 0]), uv(wt, h));
    if (F.includes("w")) face(k, P(-hx, 0, -hz), P(-hx, 0, hz), P(-hx, h, hz), P(-hx, h, -hz), R([-1, 0, 0]), uv(wt, h));
    if (F.includes("s")) face(k, P(-hx, 0, hz), P(hx, 0, hz), P(hx, h, hz), P(-hx, h, hz), R([0, 0, 1]), uv(ws, h));
    if (F.includes("n")) face(k, P(hx, 0, -hz), P(-hx, 0, -hz), P(-hx, h, -hz), P(hx, h, -hz), R([0, 0, -1]), uv(ws, h));
    if (F.includes("t")) face(k, P(-hx, h, hz), P(hx, h, hz), P(hx, h, -hz), P(-hx, h, -hz), [0, 1, 0], uv(ws, wt));
    if (F.includes("b")) face(k, P(-hx, 0, -hz), P(hx, 0, -hz), P(hx, 0, hz), P(-hx, 0, hz), [0, -1, 0], uv(ws, wt));
  };
  const span = (k, s0, s1, y0, y1, t0, t1, o) => box(k, (s0 + s1) / 2, y0, (t0 + t1) / 2, s1 - s0, y1 - y0, t1 - t0, o);
  const flat = (k, s0, s1, t0, t1, y) => span(k, s0, s1, y - 0.01, y, t0, t1, { faces: "t" });
  // a flat sign or panel on a wall: facing -s (west), +t (south), +s or -t, its center at (s, y, t), w wide and h tall
  const panel = (k, side, s, y, t, w, h) => {
    const d = 0.04;
    if (side === "w") box(k, s - d / 2, y - h / 2, t, d, h, w, { faces: "w", whole: true });
    if (side === "e") box(k, s + d / 2, y - h / 2, t, d, h, w, { faces: "e", whole: true });
    if (side === "s") box(k, s, y - h / 2, t + d / 2, w, h, d, { faces: "s", whole: true });
    if (side === "n") box(k, s, y - h / 2, t - d / 2, w, h, d, { faces: "n", whole: true });
  };
  // a flat-topped prism over a convex outline [[s, t], ...], y0 to y1
  const prism = (k, pts, y0, y1) => {
    const area = pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0);
    const P = area > 0 ? pts : [...pts].reverse(), q = bin(k), sc = M[k].scale || [1, 1];
    for (let i = 1; i + 1 < P.length; i++) for (const p of [P[0], P[i + 1], P[i]]) { q.p.push(p[0], y1, p[1]); q.n.push(0, 1, 0); q.u.push(p[0] / sc[0], p[1] / sc[1]); }
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], n = [b[1] - a[1], 0, -(b[0] - a[0])], l = Math.hypot(n[0], n[2]);
      face(k, [b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], [n[0] / l, 0, n[2] / l], [[0, 0], [l / sc[0], 0], [l / sc[0], (y1 - y0) / sc[1]], [0, (y1 - y0) / sc[1]]]);
    }
  };
  // a cross-section [[s, y], ...] (a closed outline, counter-clockwise seen from the north) swept from t0 to t1, with the
  // section's s shifted by ds(t); used for the track fill and the overpass's road fill. Sides only (and the top as drawn)
  const sweep = (k, sec, t0, t1, n, ds = () => 0, dy = () => 0) => {
    for (let i = 0; i < n; i++) {
      const ta = t0 + (t1 - t0) * i / n, tb = t0 + (t1 - t0) * (i + 1) / n;
      for (let j = 0; j + 1 < sec.length; j++) {
        const [s0, y0] = sec[j], [s1, y1] = sec[j + 1];
        const a = [s0 + ds(ta, s0), y0 + dy(ta, y0), ta], b = [s1 + ds(ta, s1), y1 + dy(ta, y1), ta], c = [s1 + ds(tb, s1), y1 + dy(tb, y1), tb], d = [s0 + ds(tb, s0), y0 + dy(tb, y0), tb];
        const nn = [-(y1 - y0), s1 - s0, 0], l = Math.hypot(nn[0], nn[1]) || 1;
        face(k, a, d, c, b, [nn[0] / l, nn[1] / l, 0], [[0, 0], [tb - ta, 0], [tb - ta, Math.hypot(s1 - s0, y1 - y0)], [0, Math.hypot(s1 - s0, y1 - y0)]]);
      }
    }
  };

  // v9: a flat outline [[s, t], ...] of any shape at height y, with holes; and a kerb along a path, w wide, its top at y
  const sheet = (k, pts, y, holes = []) => {
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), q = bin(k), sc = M[k].scale || [1, 1], c = V(pts), h = holes.map(V);
    if (THREE.ShapeUtils.isClockWise(c)) c.reverse(); for (const r of h) if (!THREE.ShapeUtils.isClockWise(r)) r.reverse();
    const all = [c, ...h].flat();
    for (const f of THREE.ShapeUtils.triangulateShape(c, h)) for (const i of [f[0], f[2], f[1]]) { q.p.push(all[i].x, y, all[i].y); q.n.push(0, 1, 0); q.u.push(all[i].x / sc[0], all[i].y / sc[1]); }
  };
  const kerb = (path, y = 0.15, w = 0.15) => {
    const off = path.map((p, i) => { const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / l * w, p[1] + (b[0] - a[0]) / l * w]; });
    for (let i = 1; i < path.length; i++) {
      const [a, b, c, d] = [path[i - 1], path[i], off[i], off[i - 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l], uv = [[0, 0], [l / 3, 0], [l / 3, 0.05], [0, 0.05]];
      face("concrete", [a[0], y, a[1]], [d[0], y, d[1]], [c[0], y, c[1]], [b[0], y, b[1]], [0, 1, 0], uv);
      face("concrete", [a[0], 0, a[1]], [a[0], y, a[1]], [b[0], y, b[1]], [b[0], 0, b[1]], n, uv); face("concrete", [d[0], 0, d[1]], [c[0], 0, c[1]], [c[0], y, c[1]], [d[0], y, d[1]], [-n[0], 0, -n[2]], uv);
    }
  };
  const arc = (s, t, r, a0, a1, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [s + r * Math.cos(a), t + r * Math.sin(a)]; });
  for (const k of ["concrete"]) M[k].m.side = THREE.DoubleSide;

  // ======== the ground: lawn under the whole site ========
  if (surroundings) flat("grass", -112, 40, NORTH, LAWN_T1, 0);

  // ======== the track fill: a low embankment, its top 0.5 m under the rails, 2:1 grassed slopes ========
  {
    const tEnd = EN_T0 + 1, n = 60;                               // to the entrance block (v4: no tail tracks beyond)
    // (v8: from the platforms' north end on, the station's west wall holds the fill in; its slope ran on through the wall and
    // over the terraces and the entrance's corner)
    const ts = Array.from({ length: n + 1 }, (_, i) => NORTH + (tEnd - NORTH) * i / n), cutT = PLAT.t0 + 0.02; ts.push(cutT); ts.sort((a, b) => a - b);
    { const h = torY(cutT) - 0.5, w0 = S_YL - 3.0; face("fill", [w0 - 2 * h, 0, cutT], [w0, 0, cutT], [w0, h, cutT], [w0, h, cutT], [0, 0, 1], [[0, 0], [0.5, 0], [0.5, 0.2], [0.5, 0.2]]); }
    for (let i = 0; i <= n; i++) {
      const ta = ts[i], tb = ts[i + 1], held = ta >= cutT - 0.001;
      const sec = (t) => { const w0 = held ? WALL_S - 0.1 : S_YL - 3.0, w1 = PLAT.eE + PLAT.w + 1.0, h = torY(t) - 0.5; return [[held ? w0 - 0.01 : w0 - 2 * h, 0], [w0, h], [w1, h], [w1 + 2 * h, 0]]; };
      const A = sec(ta), Bq = sec(tb);
      for (let j = 0; j < 3; j++) {
        const k = j === 1 ? "subgrade" : "fill";
        const a = [A[j][0], A[j][1], ta], b = [A[j + 1][0], A[j + 1][1], ta], c = [Bq[j + 1][0], Bq[j + 1][1], tb], d = [Bq[j][0], Bq[j][1], tb];
        const nn = [-(A[j + 1][1] - A[j][1]), A[j + 1][0] - A[j][0], 0], l = Math.hypot(nn[0], nn[1]);
        face(k, a, d, c, b, [nn[0] / l, nn[1] / l, 0], [[0, 0], [1.06, 0], [1.06, 0.35], [0, 0.35]]);
      }
      if (i === n) { const q = Bq; face("fill", [q[0][0], 0, tb], [q[3][0], 0, tb], [q[2][0], q[2][1], tb], [q[1][0], q[1][1], tb], [0, 0, 1], [[0, 0], [1, 0], [1, 1], [0, 1]]); }
    }
  }

  // ======== the tracks: the kit's ballasted track, chained in short straight pieces along each centre line ========
  // A piece's rails sit at the profile's height at its middle; the line itself is straight here (OpenStreetMap's ways bend
  // less than 0.3 m over the model's 500 m), so only Track 2's swing and the crossovers need the short pieces.
  const trackPath = (path, side, step, dy = 0) => {                      // path: [[s, t], ...]; side: the third rail "inside"/"outside"/"none"
    for (let i = 0; i + 1 < path.length; i++) {
      const [sa, ta] = path[i], [sb, tb] = path[i + 1];
      const L = Math.hypot(sb - sa, tb - ta), n = Math.max(1, Math.ceil(L / step));
      for (let j = 0; j < n; j++) {
        const s0 = sa + (sb - sa) * j / n, t0 = ta + (tb - ta) * j / n, s1 = sa + (sb - sa) * (j + 1) / n, t1 = ta + (tb - ta) * (j + 1) / n;
        const l = Math.hypot(s1 - s0, t1 - t0), tm = (t0 + t1) / 2;
        const p = K.ballastedTrack({ length: l + 0.02, tracks: [0], railTop: 0.5, thirdRail: side });
        put(p, (s0 + s1) / 2, (torY(t0) + torY(t1)) / 2 - 0.5 + dy, tm, [s0 - s1, t0 - t1]).rotation.z = Math.atan2(torY(t0) - torY(t1), l);   // (v9: pitched)
      }
    }
  };
  trackPath([[S_YL, NORTH], [S_YL, -455], [S_YL, YL_END]], "inside", 15);                       // the yard lead (third rail to the west), a stub
  trackPath([[S_T1, NORTH], [S_T1, -460]], "inside", 15); trackPath([[S_T1, -460], [S_T1, -455], [S_T1, -370]], "none", 15); trackPath([[S_T1, -370], [S_T1, -365], [S_T1, T_RAIL]], "inside", 15);   // (v9: no third rail through the crossovers)
                                          // Track 1, to the stub end
  trackPath([[S_T2N, NORTH], [S_T2N, -455], [S_T2N, -365], [S_T2N, T_RAIL]], "outside", 15);                    // Track 2, the same
  // crossovers: a double crossover between Tracks 1 and 2 (279+00 to 280+80), and Track 1 to the yard lead (282+60 to 284+00)
  // (v9: between the overpass and the platforms' new north end, a little closer together than the 2022 sheets had them)
  const XA = [-454, -406], XB = [-401, -376];
  trackPath([[S_T1, XA[0]], [S_T2N, XA[1]]], "none", 60, -0.012);   // (v8: 4 and 8 mm lower, so rails that cross don't share a plane)
  trackPath([[S_T2N, XA[0]], [S_T1, XA[1]]], "none", 60, -0.018);
  trackPath([[S_T1, XB[0]], [S_YL, XB[1]]], "none", 60, -0.012);
  // bumpers at the ends: their heads face north, their frames run back to the end of the rails
  for (const [s, t] of [[S_T1, T_RAIL], [S_T2N, T_RAIL], [S_YL, YL_END]]) put(K.bumper({ tor: 0.5 }), s, torY(t) - 0.478, t - 2.6, [0, 1]);

  // ======== the side platforms (kit), their canopies (kit), the stub-end concourse and the closed section ========
  // v4: two side platforms outside Tracks 1 and 2, the west one backing onto the station's west wall, the east one onto the
  // lawn; the tracks end in bumpers at T_RAIL and a concourse at platform level crosses the track ends to join the two
  // platforms and lead into the entrance block (how it gets down to the plaza, inside the block, is not modelled)
  const pmid = (PLAT.t0 + PLAT.t1) / 2, plen = PLAT.t1 - PLAT.t0;
  const yN = torY(PLAT.t0), yS = torY(PLAT.t1), ymid = (yN + yS) / 2, grade = Math.atan2(yS - yN, plen);
  const platTop = (t) => yN + (yS - yN) * (t - PLAT.t0) / plen + PLAT.h;  // the walking surface at t
  // the renderings' roofs are white; these are the same aged white, at the scale of the kit's canopies (4 m a repeat)
  const whiteRoof = M.roof.m.clone(); whiteRoof.name = "rle-130th-roof-canopy"; whiteRoof.map = roofTex.clone(); whiteRoof.map.repeat.set(4 / ROOF_M, 4 / ROOF_M); whiteRoof.map.needsUpdate = true;
  const tc0 = SHED_T - 91, tc1 = SHED_T;                          // the open canopies: 91 m, as the site plan draws them; the north end open
  for (const [se, dir, rz] of [[PLAT.eW, [0, 1], grade], [PLAT.eE, [0, -1], -grade]]) {   // west (facing -s), east (+s)
    const p = K.platform({ kind: "side", length: plen, width: PLAT.w, tor: 0.5, height: PLAT.h, base: -(ymid - 0.5), name: "130th",
      railing: false, screens: [[-plen / 2 + 50, -plen / 2 + 62], [-plen / 2 + 80, -plen / 2 + 92]], signHeight: 2.4,
      grid: "1300 E | 13000 S" });
    put(p, se, ymid - 0.5, pmid, dir); p.rotation.z = rz;
    const c = K.canopy({ length: tc1 - tc0, kind: "single", width: PLAT.w + 0.3, clear: 3.0, bay: 9, pitch: 0.25 });
    put(c, se, platTop((tc0 + tc1) / 2), (tc0 + tc1) / 2, dir); c.rotation.z = rz;
    c.traverse((o) => { if (o.isMesh && o.material === K.M.roof) o.material = whiteRoof; });
  }
  const BACK_E = PLAT.eE + PLAT.w, BACK_W = PLAT.eW - PLAT.w;     // the platforms' back edges (s)
  // railings: the east platform's back edge under the open sky and canopy (glass in steel), both platforms' north ends
  // (v8: the kit's white picket railing)
  { const at = (s, t) => [-t, platTop(t), s];
    K.picketRail(kb, at(BACK_E - 0.06, PLAT.t0 + 0.06), at(BACK_E - 0.06, SHED_T));
    for (const [a, b] of [[BACK_W + 0.1, PLAT.eW - 0.1], [PLAT.eE + 0.1, BACK_E - 0.1]]) K.picketRail(kb, at(a, PLAT.t0 + 0.06), at(b, PLAT.t0 + 0.06)); }
  // the strip between the west platform's back and the wall, just under the platform's surface
  span("concrete", WALL_S - 0.05, BACK_W, 0, Math.min(platTop(PLAT.t0), platTop(PLAT.t1)) - 0.03, PLAT.t0 + 0.05, PLAT.t1);
  // v9: past the track ends a floor at platform level joins the two platforms and leads on to the building (the plan's walk
  // between two rows of columns); a guard along its north edge, over the rail ends
  const yC = platTop(PLAT.t1), TC0 = T_RAIL + 0.4;
  span("concrete", PLAT.eW, PLAT.eE, 0, yC, TC0, PLAT.t1);
  span("glass", PLAT.eW, PLAT.eE, yC, yC + 1.1, TC0, TC0 + 0.06);
  for (let k = 0; k <= 4; k++) { const s = PLAT.eW + 0.05 + k * (PLAT.eE - PLAT.eW - 0.1) / 4; ib("darkSteel", s - 0.03, s + 0.03, yC - 0.05, yC + 1.1, TC0 - 0.02, TC0 + 0.08); }
  span("steel", PLAT.eW, PLAT.eE, yC + 1.1, yC + 1.16, TC0 - 0.01, TC0 + 0.07);
  span("brickDark", SP(130) - 0.05, BACK_E + 0.32, 0, platTop(SHED_T) + 3.02, (PLAT.t1 - 0.01) - 0.22, (PLAT.t1 - 0.01));   // its south end, beside the red link
  for (let x = 535; x < 850; x += 65) for (const y of [135, 173]) ib("steel", SP(y) - 0.15, SP(y) + 0.15, yC, platTop(SHED_T) + 3.02, TP(x) - 0.15, TP(x) + 0.15);
  const SHED_E = PLAT.t1 - 0.02;                                 // v9: the closed section stops at the red link's face
  const shedY = platTop(SHED_T) + 3.0;                            // the closed section's roof (underside), level with the canopies
  span("roof", WALL_S - 0.3, BACK_E + 0.4, shedY, shedY + 0.45, SHED_T, SHED_E);
  span("white", WALL_S - 0.42, BACK_E + 0.52, shedY + 0.2, shedY + 0.72, SHED_T - 0.05, SHED_T + 0.3);
  for (let t = SHED_T + 0.9; t < SHED_E - 0.2; t += 0.62) ib(M.roof.m, WALL_S + 0.12, BACK_E + 0.28, shedY + 0.43, shedY + 0.52, t - 0.015, t + 0.015);   // standing seams
  span("white", BACK_E + 0.3, BACK_E + 0.5, shedY - 0.2, shedY + 0.7, SHED_T, SHED_E);
  span("brickRed", WALL_S - 0.45, WALL_S + 0.1, shedY + 0.2, shedY + 0.75, SHED_T, SHED_E);   // the red parapet over the screen
  for (let t = SHED_T + 4; t < PLAT.t1; t += 9) box("white", BACK_E - 0.3, platTop(t), t, 0.35, shedY - platTop(t) + 0.05, 0.35);   // columns on the east platform
  span("brickDark", BACK_E, BACK_E + 0.3, 0, platTop(SHED_T) + 1.1, SHED_T, SHED_E);          // the closed section's east wall
  for (let t = SHED_T; t <= SHED_E; t += 2.25) ib("darkSteel", BACK_E + 0.2, BACK_E + 0.34, platTop(SHED_T) + 1.05, shedY + 0.02, Math.min(t, SHED_E - 0.05) - 0.035, Math.min(t, SHED_E - 0.05) + 0.035);
  span("glass", BACK_E + 0.25, BACK_E + 0.28, platTop(SHED_T) + 1.1, shedY, SHED_T, SHED_E);    // and its glass above

  // ======== the west wall: dark brick to above the platform, the red screen over it to the roofs ========
  const WALL_H = 3.0;                                             // v9 (VIS02, VIS03: 1.7 people high)
  span("brickDark", WALL_S - 0.45, WALL_S, 0, WALL_H, PLAT.t0, EN_T0);
  span("coping", WALL_S - 0.5, WALL_S + 0.05, WALL_H - 0.02, WALL_H + 0.12, PLAT.t0 - 0.03, EN_T0 - 0.02);
  span("concrete", WALL_S - 0.5, WALL_S - 0.4, 0, 0.3, PLAT.t0, EN_T0);                       // its base course
  // v8: perforated panels, see-through, in frames 1.5 m apart, heavier every third, a rail at mid height (VIS03)
  { const y0 = WALL_H + 0.12, y1 = shedY + 0.2, sc = WALL_S - 0.38, n = Math.round((SHED_E - SHED_T) / 1.5), st = (SHED_E - SHED_T) / n, u = (SHED_E - SHED_T) / 0.45, v = (y1 - y0) / 0.45;
    kb.quad("redMesh", [-SHED_T, y0, sc], [-SHED_E, y0, sc], [-SHED_E, y1, sc], [-SHED_T, y1, sc], 1, [[0, 0], [u, 0], [u, v], [0, v]]);
    for (let i = 0; i <= n; i++) { const t = Math.max(SHED_T + 0.05, Math.min(SHED_E - 0.05, SHED_T + i * st)), w = i % 3 ? 0.03 : 0.055; ib("redSolid", sc - 0.05, sc + 0.06, y0 - 0.02, y1 + 0.02, t - w, t + w); if (i % 3 === 0) ib("darkSteel", sc + 0.06, sc + 0.2, y0 - 0.02, y1 + 0.02, t - 0.06, t + 0.06); }
    for (const y of [y0, (y0 + y1) / 2, y1 - 0.1]) ib("redSolid", sc - 0.03, sc + 0.04, y, y + 0.08, SHED_T, SHED_E); }
  for (let t = PLAT.t0; t <= SHED_T; t += 3) ib("steel", WALL_S - 0.3, WALL_S - 0.18, WALL_H + 0.1, platTop(PLAT.t0) + 2.66, t - 0.035 + 0.04, t + 0.035 + 0.04);
  ib("steel", WALL_S - 0.31, WALL_S - 0.17, platTop(PLAT.t0) + 2.6, platTop(PLAT.t0) + 2.68, PLAT.t0, SHED_T);
  span("glass", WALL_S - 0.26, WALL_S - 0.23, WALL_H + 0.1, platTop(PLAT.t0) + 2.6, PLAT.t0, SHED_T);     // a glass screen above the wall
  panel("mural", "w", WALL_S - 0.45, 1.68, EN_T0 - 13.5, 18, 2.5);   // v9: nearly to the building (VIS02)

  // ======== the entrance block, the red link and the stationhouse (v9: the plan's outline, the renderings' heights) ========
  const EN = { s0: SP(428), s1: WALL_S + 0.2, t0: EN_T0, t1: PZ.t1, h: 6.1 }, GH = 4.0;   // GH: the glass's height, up to the canopy
  // red brick; the doors in the north face by the plaza's corner (VIS03), five tall windows between piers in the west one (VIS02)
  const ENW = [EN.t0 + 1.0, EN.t0 + 9.6], ENN = [EN.s0 + 1.7, EN.s0 + 7.7];
  span("brickRed", EN.s0, EN.s1, 0, EN.h, EN.t0, EN.t1, { faces: "es" });
  for (const [a, b, y0, y1] of [[EN.t0, ENW[0], 0, EN.h], [ENW[1], EN.t1, 0, EN.h], [ENW[0], ENW[1], GH, EN.h]]) span("brickRed", EN.s0, EN.s1, y0, y1, a, b, { faces: "w" });
  for (const [a, b, y0, y1] of [[EN.s0, ENN[0], 0, EN.h], [ENN[1], EN.s1, 0, EN.h], [ENN[0], ENN[1], GH, EN.h]]) span("brickRed", a, b, y0, y1, EN.t0, EN.t1, { faces: "n" });
  put(K.glassFront({ width: 8.6, height: GH, brick: "#b22c2b", recess: 0.5, lobby: 4.5, canopy: false }), EN.s0, 0, (ENW[0] + ENW[1]) / 2, [0, 1]);
  put(K.glassFront({ width: 6, height: GH, brick: "#b22c2b", recess: 0.6, lobby: 3.2, canopy: false }), (ENN[0] + ENN[1]) / 2, 0, EN.t0, [-1, 0]);
  for (let i = 1; i < 5; i++) span("brickRed", EN.s0 + 0.02, EN.s0 + 0.62, 0.02, GH, ENW[0] + i * 1.72 - 0.38, ENW[0] + i * 1.72 + 0.38);
  // the link across the track ends, as tall (VIS01)
  span("brickRed", WALL_S + 0.15, SP(130), 0, EN.h - 0.02, TP(860) + 0.05, TP(935), { faces: "nesw" });
  // roofs: white, behind a dark metal coping (the June 2026 renderings; it was white in April 2025)
  const lid = (s0, s1, t0, t1, h) => {
    for (const [a, b, c, d] of [[s0 - 0.08, s1 + 0.08, t0 - 0.08, t0 + 0.24], [s0 - 0.08, s1 + 0.08, t1 - 0.24, t1 + 0.08], [s0 - 0.08, s0 + 0.24, t0 + 0.24, t1 - 0.24], [s1 - 0.24, s1 + 0.08, t0 + 0.24, t1 - 0.24]]) span("steel", a, b, h - 0.08, h + 0.12, c, d);
    span("roof", s0 + 0.1, s1 - 0.1, h - 0.07, h - 0.03, t0 + 0.1, t1 - 0.1, { faces: "t" });
  };
  lid(EN.s0, EN.s1, EN.t0, EN.t1, EN.h); lid(WALL_S + 0.35, SP(130), TP(860) + 0.05, TP(935), EN.h - 0.02);
  span("steel", EN.s0 - 2.2, EN.s0, GH, GH + 0.58, EN.t0 - 2.2, EN.t1 - 0.3);       // the canopy round the corner
  span("steel", EN.s0, EN.s0 + 9.4, GH, GH + 0.58, EN.t0 - 2.2, EN.t0);
  panel("signW", "w", EN.s0, 5.32, EN.t0 + 4.0, 6.4, 1.28);
  panel("signN", "n", EN.s0 + 4.0, 5.32, EN.t0, 6.4, 1.28);
  // the stationhouse: two lengths of dark brick, stepping back; tall narrow windows, mostly in pairs (VIS02)
  const SH = [{ s0: SP(412), t0: EN.t1, t1: TP(1355) }, { s0: SP(380), t0: TP(1355), t1: TP(1640) }], SH_H = 5.95;
  for (const p of SH) {
    span("brickDark", p.s0, WALL_S + 0.2, 0, SH_H, p.t0, p.t1, { faces: "sew" });
    lid(p.s0, WALL_S + 0.2, p.t0 + 0.02, p.t1, SH_H);
    span("concrete", p.s0 - 0.05, p.s0 + 0.05, 0, 0.3, p.t0 + 0.05, p.t1 + 0.05);
    const n = Math.floor((p.t1 - p.t0 - 6) / 1.75); for (let i = 0; i < n; i++) { if (i % 3 === 2) continue; const t = p.t0 + 5 + i * 1.75;
      ib("steel", p.s0 - 0.05, p.s0 + 0.05, 0.65, 2.95, t - 0.5, t + 0.5); ib("busGlass", p.s0 - 0.075, p.s0 + 0.03, 0.75, 2.85, t - 0.4, t + 0.4); ib("steel", p.s0 - 0.1, p.s0, 2.1, 2.16, t - 0.4, t + 0.4); ib("steel", p.s0 - 0.13, p.s0, 0.58, 0.66, t - 0.56, t + 0.56); }
  }
  ib("darkSteel", SH[0].s0 - 0.06, SH[0].s0 + 0.1, 0, 2.3, EN.t1 + 1.2, EN.t1 + 2.3);   // a staff door beside the entrance block (VIS02)
  for (const [q, n] of [[SH[0], 4], [SH[1], 3]]) for (let i = 0; i < n; i++) { const t = q.t0 + (i + 0.5) * (q.t1 - q.t0) / n; ib("darkSteel", -21.4, -20.4, SH_H - 0.26, SH_H + 0.1, t - 0.5, t + 0.5); }   // roof vents (VIS01)
  ib("darkSteel", -22.5, -21.5, EN.h - 0.26, EN.h + 0.1, -195.3, -194.3);
  // the grey annex between the stationhouse and the woods (VIS01): pale metal walls, a low white gable. What it holds isn't said
  { const a = WALL_S + 0.35, b = -4.8, c = TP(935) + 1.2, d = c + 21, m = (a + b) / 2;
    span("paleMetal", a, b, 0, 4.7, c, d, { faces: "nsew" }); span("concrete", a - 0.02, b + 0.06, 0, 0.25, c - 0.05, d + 0.05);
    for (const [x, y, nx] of [[a - 0.15, m, -1], [b + 0.25, m, 1]]) { const q = [[x, 4.72, c - 0.2], [x, 4.72, d + 0.2], [y, 5.7, d + 0.2], [y, 5.7, c - 0.2]]; if (nx < 0) q.splice(0, 4, q[1], q[2], q[3], q[0]); else q.reverse(); face("roof", ...q, [nx * 0.26, 0.966, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]); }
    for (const [t, n] of [[c, -1], [d, 1]]) { const q = bin("paleMetal"); for (const p of n < 0 ? [[b, 4.7], [a, 4.7], [m, 5.68]] : [[a, 4.7], [b, 4.7], [m, 5.68]]) { q.p.push(p[0], p[1], t); q.n.push(0, 0, n); q.u.push(0, 0); } }
    for (let t = c + 1.5; t < d; t += 1.5) ib("steel", b - 0.02, b + 0.04, 0.25, 4.65, t - 0.03, t + 0.03); }

  // ======== the plaza, the drop-off loop, the new street ========
  // the plaza's two arms round the loop, its south-west corner rounded; the loop, a half circle at the station's end
  const PV = 0.09, LC = (LOOP.t0 + LOOP.t1) / 2, LR = (LOOP.t1 - LOOP.t0) / 2, LS = LOOP.top - LR;
  const half = arc(LS, LC, LR, -Math.PI / 2, Math.PI / 2, 24);                       // round the loop's head, north side to south
  const loopEdge = [[ROAD[1], LOOP.t0], ...half, [ROAD[1], LOOP.t1]];
  sheet("pavers", [[WALL_S - 0.45, PZ.t0], [ROAD[1], PZ.t0], ...loopEdge, ...arc(ROAD[1] + 8, PZ.t1 - 8, 8, Math.PI, Math.PI / 2, 12), [EN.s0, PZ.t1], [EN.s0, EN.t0], [WALL_S - 0.45, EN.t0]], PV);
  sheet("asphalt", loopEdge, 0.03);
  kerb(loopEdge.slice().reverse(), 0.13); kerb([[ROAD[1], PZ.t0], [ROAD[1], LOOP.t0]], 0.13);
  kerb([[ROAD[1], LOOP.t1], [ROAD[1], TP(797)]], 0.13); kerb([...arc(ROAD[1] + 8, PZ.t1 - 8, 8, Math.PI, Math.PI / 2, 12), [SP(540), PZ.t1]], 0.13);
  // the loop's planted middle
  const MD = [SP(900), SP(535), TP(640), TP(662)];
  { const r = (MD[3] - MD[2]) / 2, c = (MD[2] + MD[3]) / 2, o = [...arc(MD[1] - r, c, r, -Math.PI / 2, Math.PI / 2, 8), ...arc(MD[0] + r, c, r, Math.PI / 2, Math.PI * 1.5, 8)]; kerb([...o, o[0]].reverse(), 0.17); sheet("bed", o, 0.14); plants(MD[0] + 1, MD[1] - 1, MD[2] + 0.3, MD[3] - 0.3, 0.13, 21, 1.3, 0.9); }
  // the new street, from E 130th Pl's old loop road to the bus yard, a white line down it, its crosswalks (VIS01)
  flat("asphalt", ROAD[0], ROAD[1], -345, APRON_T1, 0.03);
  const RM = (ROAD[0] + ROAD[1]) / 2, XW = [TP(800), TP(882)];
  for (const [a, b] of [[-338, TP(530)], [TP(965), TP(1130)]]) flat("white", RM - 0.07, RM + 0.07, a, b, 0.055);
  for (let t = XW[0]; t < XW[1] - 0.4; t += 1.36) flat("white", ROAD[0] + 0.5, ROAD[1] - 0.5, t, t + 0.68, 0.055);
  for (let t = LOOP.t0 + 0.8; t < LOOP.t1 - 0.8; t += 1.1) flat("white", ROAD[1] - 0.2, ROAD[1] + 2.0, t, t + 0.55, 0.055);
  flat("white", RM + 0.2, ROAD[1] - 0.6, TP(930), TP(935), 0.055); flat("white", ROAD[0] + 0.6, RM - 0.2, TP(513), TP(519), 0.055);
  // its far side: a kerb, a strip of grass, a sidewalk; and the walk on to S Greenwood Ave
  kerb([[ROAD[0], APRON_T1], [ROAD[0], -340]], 0.13); flat("grass", ROAD[0] - 1.0, ROAD[0] - 0.15, -340, APRON_T1, 0.1); flat("walk", ROAD[0] - 3.2, ROAD[0] - 1.0, -340, APRON_T1 + 3, 0.1);
  flat("pavers", ROAD[0] - 1.05, ROAD[0] - 0.15, TP(775), TP(908), 0.115); flat("pavers", -110.6, ROAD[0] - 1.0, TP(775), TP(908), 0.115);

  // ======== the seat steps and the planting along the wall (VIS01, VIS03) ========
  { const w = WALL_S - 0.45, ta = -231, tb = EN_T0 - 3.5;
    sheet("paversWarm", [[w - 4.2, ta - 9], [w - 15, ta - 9], [w - 15, ta + 5], [w - 12.6, ta + 5], [w - 12.6, tb], [w - 4.2, tb]], PV + 0.022);
    for (let i = 0; i < 3; i++) span("brickWarm", w - 4.2 - 1.5 * (i + 1), w - 4.2 - 1.5 * i, 0, 0.32 * (3 - i), ta + 5 + i * 2.2, tb - 3 - i * 1.6);   // three low steps before the white panel
    for (const [a, b, c, d, h] of [[-10.5, -8.8, 6.5, 14, 0.46], [-14.6, -13, -8, -1.5, 0.46], [-13, -11.6, -7, -0.6, 0.85], [-12.2, -10.6, 17.5, 22.5, 0.46], [-8.6, -7, -6, 1.2, 0.5]]) span("brickWarm", w + a, w + b, 0, h, ta + c, ta + d);
    span("brickWarm", w - 4.2, w - 0.05, 0, 0.5, PZ.t0 + 0.2, ta + 4.6); span("bed", w - 3.95, w - 0.07, 0.4, 0.53, PZ.t0 + 0.45, ta + 4.35, { faces: "t" }); plants(w - 3.8, w - 0.3, PZ.t0 + 0.7, ta + 4.1, 0.52, 4, 1.6, 1.15);
    flat("bed", w - 5, w - 0.05, SHED_T - 22, PZ.t0 - 0.1, 0.09); plants(w - 4.6, w - 0.4, SHED_T - 21.5, PZ.t0 - 0.4, 0.08, 31, 1.2, 1.1);
    flat("bed", w - 12.4, w - 7.4, PZ.t0 + 0.4, ta - 2.6, 0.13); plants(w - 12, w - 7.8, PZ.t0 + 0.8, ta - 3, 0.12, 33, 1.4, 1); }
  // round concrete seats, gravel tree pits, discs and a winding band in the paving (VIS02)
  for (const [s, t] of [[-57, -206.4], [-59.2, -204.2], [-61.5, -206.2], [-45.4, -207.4], [-46.6, -205.2]]) kb.cyl("formed", -t, s, 0.8, 0, 0.5, 24);
  const PITS = []; for (let i = 0; i < 5; i++) PITS.push([-39.5 - i * 8, TP(792)], [-43.5 - i * 7.6, TP(905)]); for (let i = 0; i < 5; i++) PITS.push([-40 - i * 8, TP(510)]);
  for (const [s, t] of PITS) flat("gravel", s - 1.4, s + 1.4, t - 1.4, t + 1.4, PV + 0.022);
  const disc = (s, t, rr) => sheet("disc", arc(s, t, rr, 0, Math.PI * 2 * 27 / 28, 27), PV + 0.03);
  for (const [s, t, rr] of [[-104, -201.4, 1.5], [-97, -207.6, 1.1], [-73, -201.8, 1.6], [-68, -207.6, 1], [-52, -201.5, 1.5], [-41, -203.6, 1.1], [-36, -207, 1.4], [-64.5, -199.8, 1]]) disc(s, t, rr);
  { const bt = (s) => -203.6 + 1.5 * Math.sin((s + 95) / 7.2), N = 48, at = (i) => -77.5 + i * 43 / N; for (let i = 0; i < N; i++) { const a = at(i), b = at(i + 1); face("disc", [a, PV + 0.026, bt(a) + 0.36], [b, PV + 0.026, bt(b) + 0.36], [b, PV + 0.026, bt(b) - 0.36], [a, PV + 0.026, bt(a) - 0.36], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]); } }
  // a raised planter: a concrete kerb 0.45 m high round grasses (along the plaza's edge to the bus yard, and round its corner)
  const planter = (s0, s1, t0, t1, seed) => { for (const [a, b, c, d] of [[s0, s1, t0, t0 + 0.2], [s0, s1, t1 - 0.2, t1], [s0, s0 + 0.2, t0 + 0.2, t1 - 0.2], [s1 - 0.2, s1, t0 + 0.2, t1 - 0.2]]) span("concrete", a, b, 0, 0.5, c, d); span("bed", s0 + 0.2, s1 - 0.2, 0.3, 0.4, t0 + 0.2, t1 - 0.2, { faces: "t" }); plants(s0 + 0.35, s1 - 0.35, t0 + 0.35, t1 - 0.35, 0.39, seed, 1.7, 0.85); };
  planter(SP(795), SP(540), TP(966), TP(985), 41); planter(SP(492), SP(474), TP(1005), TP(1135), 43);

  // ======== the bus yard: the apron, five straight fingers under a canopy, the planted island (the plan, VIS01) ========
  const CB = [SP(490), SP(462)];                                   // its kerb by the stationhouse: north part, south part
  const apron = [[ROAD[1], PZ.t1 + 0.1], [SP(540), PZ.t1 + 0.1], ...arc(CB[0] - 5, PZ.t1 + 5.1, 5, -Math.PI / 2, 0, 8), [CB[0], TP(1412)], [CB[1], TP(1440)], ...arc(CB[1] - 2, APRON_T1 - 2, 2, 0, Math.PI / 2, 6), [ROAD[1], APRON_T1]];
  flat("asphalt", ROAD[1] - 0.02, ROAD[1] + 8.5, PZ.t1 - 8.5, PZ.t1 + 0.12, 0.026);   // (and round the plaza's corner)
  sheet("asphalt", apron, 0.03); kerb(apron.slice(1, -1).reverse(), 0.13);
  // the sidewalk between it and the stationhouse, with trees in square beds along the south part
  sheet("pavers", [[EN.s0, PZ.t1], [SP(540), PZ.t1], ...apron.slice(2, -7), [CB[1], TP(1700)], [SH[1].s0, TP(1700)], [SH[1].s0, SH[1].t0], [SH[0].s0, SH[0].t0]], PV);
  const WALKTREES = [1420, 1490, 1560, 1630].map((x) => [SH[1].s0 - 3.1, TP(x)]); for (const [s, t] of WALKTREES) flat("grass", s - 1.1, s + 1.1, t - 1.1, t + 1.1, PV + 0.022);
  const FING = [547, 613, 679, 745, 807].map(SP), FW = 1.25, FT0 = TP(1200), FT1 = [TP(1485), ...Array(4).fill(TP(1420))], IT = TP(1163);
  const raised = (o, y = 0.16) => { sheet("concrete", o, y); kerb([...o, o[0]].reverse(), y); };
  FING.forEach((f, i) => {
    raised([[f - FW, FT0], ...arc(f, FT1[i] - FW, FW, Math.PI, 0, 8), [f + FW, FT0]]);           // the finger, round at its south end
    raised(arc(f, IT, 1.35, 0, Math.PI * 2 * 19 / 20, 19));                                      // the round island north of the crosswalk
    // a windbreak at the finger's head: a frame with dark glass (VIS01)
    const a = TP(1262), b = a + 3; for (const t of [a, b]) ib("steel", f - 0.9, f + 0.9, 0.16, 2.5, t - 0.05, t + 0.05); ib("steel", f - 0.95, f + 0.95, 2.45, 2.58, a - 0.1, b + 0.1); ib("windscreen", f - 0.02, f + 0.02, 0.35, 2.4, a + 0.05, b - 0.05);
  });
  // the crosswalk along the canopy's north side, across each lane
  { const e = [CB[0], ...FING, SP(870)]; for (let i = 0; i + 1 < e.length; i++) { const a = e[i + 1] + (i + 2 < e.length ? FW : 0) + 0.3, b = e[i] - (i ? FW : 0) - 0.3; for (let s = a; s < b - 0.4; s += 1.1) flat("white", s, s + 0.55, TP(1172), TP(1196), 0.055); } }
  // the canopy: white, 43 m long, its valley near the north edge (VIS01); columns on every other island and at both ends
  const BC = { s0: SP(902), s1: SP(455), t0: TP(1155), t1: TP(1270) };
  { const sec = [[BC.t0, 5.35], [BC.t0 + 1.9, 4.95], [BC.t1, 5.75]], uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (let i = 0; i < 2; i++) { const [ta, ya] = sec[i], [tb, yb] = sec[i + 1], l = Math.hypot(tb - ta, yb - ya), n = [0, (tb - ta) / l, -(yb - ya) / l], rv = [[0, ta], [0, tb], [BC.s1 - BC.s0, tb], [BC.s1 - BC.s0, ta]].map((q) => q.map((v) => v / ROOF_M));
      face("roof", [BC.s0, ya + 0.3, ta], [BC.s0, yb + 0.3, tb], [BC.s1, yb + 0.3, tb], [BC.s1, ya + 0.3, ta], n, rv); face("white", [BC.s0, ya, ta], [BC.s1, ya, ta], [BC.s1, yb, tb], [BC.s0, yb, tb], n.map((q) => -q), uv);
      for (const [s, nx] of [[BC.s0, -1], [BC.s1, 1]]) face("white", ...(nx < 0 ? [[s, ya, ta], [s, yb, tb], [s, yb + 0.3, tb], [s, ya + 0.3, ta]] : [[s, yb, tb], [s, ya, ta], [s, ya + 0.3, ta], [s, yb + 0.3, tb]]), [nx, 0, 0], uv); }
    span("white", BC.s0 - 0.05, BC.s1 + 0.05, 5.0, 5.72, BC.t0 - 0.12, BC.t0 + 0.02); span("white", BC.s0 - 0.05, BC.s1 + 0.05, 5.5, 6.1, BC.t1 - 0.02, BC.t1 + 0.12);
    const pitch = Math.atan2(0.8, BC.t1 - BC.t0 - 1.9), L = Math.hypot(0.8, BC.t1 - BC.t0 - 1.9), O = [(BC.t0 + 1.9 + BC.t1) / 2, 5.65];
    for (let s = BC.s0 + 0.6; s < BC.s1; s += 0.9) K.strut(kb, "steel", [-(BC.t0 + 1.95), 5.27, s], [-(BC.t1 - 0.05), 6.07, s], 0.03, 0.05);   // its standing seams
    for (const f of [CB[0] + 1.1, FING[1], FING[3], SP(885)]) for (const [t, h] of [[IT + 0.1, 5.1], [TP(1250), 5.6]]) { box("white", f, 0.1, t, 0.42, h - 0.1, 0.42); ib("steel", f - 0.16, f + 0.16, h - 0.35, h + 0.02, Math.min(t, O[0]) - 0.6, Math.min(t, O[0]) + 0.6); }
    for (const f of [FING[0], FING[2], FING[4]]) { kb.cyl("darkSteel", -IT, f, 0.07, 0.16, 5.1, 8); ib("darkSteel", f - 0.35, f + 0.35, 2.9, 3.3, IT - 0.05, IT + 0.05); } }
  // the island at its west end
  { const a = SP(960), b = SP(870), c = TP(1156), d = TP(1487), o = [[b, c], [b, d - 1.5], ...arc(b - 1.5, d - 1.5, 1.5, 0, Math.PI / 2, 5), ...arc(a + 2, d - 2, 2, Math.PI / 2, Math.PI, 5), [a, c + 9], [b - 5.5, c]]; sheet("grass", o, 0.14); kerb([...o, o[0]], 0.16); }
  // the drive round the south end to the staff lot by the woods, two transformers, the sidewalk along the yard's south edge
  flat("asphalt", CB[1], -10, APRON_T1 - 4.2, APRON_T1 + 3, 0.03); flat("asphalt", -10, 3, TP(1290), APRON_T1 + 3, 0.03);
  for (const [x0, x1, y0, y1, h] of [[1668, 1698, 243, 278, 1.7], [1702, 1745, 238, 284, 2.1]]) { ib("formed", SP(y1) - 0.3, SP(y0) + 0.3, 0.015, 0.14, TP(x0) - 0.3, TP(x1) + 0.3); ib("steel", SP(y1), SP(y0), 0.13, h, TP(x0), TP(x1)); }
  flat("walk", ROAD[0] - 3.2, CB[1], APRON_T1 + 0.3, APRON_T1 + 2.6, 0.1);

  // ======== the park-and-ride, north of the plaza (VIS01), and the staff's stalls by the woods ========
  const LOT = { t0: -322, t1: PZ.t0, s0: ROAD[1] + 3.6, s1: -21 }, STALL = [];
  span("bed", ROAD[1] + 0.2, LOT.s0 - 0.6, 0, 0.12, LOT.t0 + 9, PZ.t0 - 0.4, { faces: "t" }); plants(ROAD[1] + 0.5, LOT.s0 - 0.8, LOT.t0 + 9.4, PZ.t0 - 0.8, 0.11, 51, 1.0, 1.1); kerb([[ROAD[1], PZ.t0], [ROAD[1], LOT.t0 + 9]].reverse(), 0.13);
  if (parkingLot) {
    flat("asphalt", LOT.s0, LOT.s1, LOT.t0, LOT.t1, 0.03); flat("asphalt", ROAD[1], LOT.s0, LOT.t0, LOT.t0 + 8.5, 0.03);
    for (const [a, b] of [[-247.4, -242], [-265, -259.6], [-259.6, -254.2], [-282.6, -277.2], [-277.2, -271.8], [-300.2, -294.8], [-294.8, -289.4], [-321.6, -316.2]]) STALL.push([a, b, LOT.s0 + 6, LOT.s1 - 6]);
    STALL.push([TP(1300), TP(1300) + 5.4, -9.4, -4], [TP(1300) + 11, TP(1300) + 16.4, -9.4, 2.4], [TP(1300) + 16.4, TP(1300) + 21.8, -9.4, 2.4]);
    for (const [a, b, c, d] of STALL) for (let q = c; q <= d + 0.01; q += 2.7) flat("white", q - 0.05, q + 0.05, a, b, 0.052);
    for (const t of [-259.6, -277.2, -294.8]) for (const [a, b] of [[LOT.s0 + 2.4, LOT.s0 + 5.6], [-49, -46], [LOT.s1 - 5.6, LOT.s1 - 2.4]]) { const o = [[a, t - 5], [b, t - 5], [b, t + 5], [a, t + 5]]; sheet("grass", o, 0.15); kerb([...o, o[0]], 0.17); }
    // the cars, about half full, the same every build: a body, a tapered glass cabin, a roof, two axles of wheels
    const UB = new THREE.BoxGeometry(1, 1, 1), cab = new THREE.BoxGeometry(1, 1, 1), axle = new THREE.CylinderGeometry(0.33, 0.33, 1, 8); axle.rotateX(Math.PI / 2);
    { const a = cab.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) > 0) { a.setX(i, a.getX(i) * 0.7); a.setZ(i, a.getZ(i) * 0.84); } cab.computeVertexNormals(); }
    const cars = K.builder("cars"), paints = ["#9aa1a8", "#3e4653", "#a83a32", "#eeeeea", "#70777d", "#e6e6e2", "#2e3134"].map((c) => new THREE.Color(c)), O = new THREE.Object3D();
    const at = (k, geo, x, y, z, l, h, w, tint) => { O.position.set(x, y, z); O.scale.set(l, h, w); O.updateMatrix(); cars.inst(k, geo, O.matrix.clone(), tint); };   // x along the car
    let car = 0;
    STALL.forEach(([a, b, c0, d0], row) => { for (let q = c0 + 1.35; q < d0; q += 2.7) {
      car++; if (hash(car * 1.7) < 0.5 || Math.abs(q + 47.5) < 3) continue;
      const tc = (a + b) / 2, d = row % 2 ? 0.2 : -0.2, c = paints[Math.floor(hash(car + 9) * paints.length)], suv = hash(car + 4) > 0.5 ? 0.18 : 0;
      at("white", UB, tc, 0.62, -q, 4.5, 0.62, 1.8, c); at("busGlass", cab, tc + d, 1.17 + suv / 2, -q, suv ? 3.3 : 2.7, 0.52 + suv, 1.66); at("white", UB, tc + d, 1.435 + suv, -q, (suv ? 3.3 : 2.7) * 0.72, 0.07, 1.42, c);
      for (const e of [-1.4, 1.4]) at("black", axle, tc + e, 0.36, -q, 1, 1, 1.84);
    } });
    put(cars.done(), 0, 0, 0, [0, 1]); }                            // (its x is t, its z is -s)

  // ======== the 130th St overpass: a deck over the three tracks, the road on fill either side ========
  if (surroundings) {
    const t0 = OVERPASS.t - OVERPASS.w / 2, t1 = OVERPASS.t + OVERPASS.w / 2, yr = OVERPASS.road;
    const a0 = S_YL - 7, a1 = S_T2N + 9;                          // the abutments
    span("bridge", a0, a1, yr - 1.6, yr, t0, t1);                  // the deck and its girders
    for (const tt of [t0 + 0.25, t1 - 0.25]) span("bridge", a0 - 40, a1 + 30, yr - 0.05, yr + 1.0, tt - 0.25, tt + 0.25);   // parapets
    flat("asphalt", a0 - 40, a1 + 30, t0 + 0.5, t1 - 0.5, yr + 0.02);
    for (const [s0, s1] of [[a0 - 1.2, a0], [a1, a1 + 1.2]]) span("bridge", s0, s1, 0, yr - 1.6, t0 - 0.5, t1 + 0.5);
    // girders under the deck, the road's lines
    for (let i = 0; i < 8; i++) { const t = t0 + 1.2 + i * (t1 - t0 - 2.4) / 7; ib("formed", a0 + 0.02, a1 - 0.02, yr - 2.1, yr - 1.55, t - 0.25, t + 0.25); }
    const tm = (t0 + t1) / 2; for (const d of [-0.14, 0.14]) flat("yellow", a0 - 40, a1 + 30, tm + d - 0.05, tm + d + 0.05, yr + 0.045); for (let s = a0 - 39; s < a1 + 27; s += 6) for (const d of [-3.6, 3.6]) flat("white", s, s + 2.4, tm + d - 0.06, tm + d + 0.06, yr + 0.045);
    // the road's fill, sloping 2:1 away from the deck's edges. v8: solid, its slopes facing out (they faced in, and didn't show),
    // a concrete wing wall at the abutment's end and a grassed face where the model stops
    const g2 = 2 * yr, slopeN = [0, 0.894, -0.447], slopeS = [0, 0.894, 0.447], uvF = (w) => [[0, 0], [w / 8, 0], [w / 8, 2.08], [0, 2.08]];
    for (const [s0, s1] of [[a0 - 40, a0 - 1.2], [a1 + 1.2, a1 + 30]]) {
      face("fill", [s1, 0, t0 - g2], [s0, 0, t0 - g2], [s0, yr, t0], [s1, yr, t0], slopeN, uvF(s1 - s0)); face("fill", [s0, 0, t1 + g2], [s1, 0, t1 + g2], [s1, yr, t1], [s0, yr, t1], slopeS, uvF(s1 - s0));
      flat("fill", s0, s1, t0, t1, yr);
      const k = (s) => (s === a0 - 1.2 || s === a1 + 1.2) ? "bridge" : "fill";
      face(k(s0), [s0, 0, t0 - g2], [s0, 0, t1 + g2], [s0, yr, t1], [s0, yr, t0], [-1, 0, 0], [[0, 0], [16, 0], [11, 2.5], [5, 2.5]]);
      face(k(s1), [s1, 0, t1 + g2], [s1, 0, t0 - g2], [s1, yr, t0], [s1, yr, t1], [1, 0, 0], [[0, 0], [16, 0], [11, 2.5], [5, 2.5]]);
    }
  }


  // ======== kit furniture: lights, bollards, bikes, buses, a train ========
  for (const [s, t, d] of [[-90.0, -318, 1], [-90.0, -290, 1], [-90.0, -262, 1], [-90.0, -234, 1], [-90.0, -192, 1], [-90.0, -164, 1], [-90.0, -136, 1], [-31.5, -183.5, -1], [-78, -166, 1], [-77, -146, 1], [-93.5, APRON_T1 + 1.4, 1]]) put(K.lightPole({ height: 8 }), s, 0.05, t, [d, 0]);
  if (parkingLot) for (const t of [-259.6, -277.2, -294.8]) for (const s of [LOT.s0 + 4, -47.5, LOT.s1 - 4]) put(K.lightPole({ height: 8 }), s, 0.15, t + 3.6, [1, 0]);
  for (const [s, t] of [[-36, -211.8], [-52, -211.8], [-68, -211.8], [-48, -193.2], [-64, -193.2], [-47, -235.6], [-66, -235.6], [-28.5, -222], [-28.5, -236]]) put(K.lightPole({ height: 6 }), s, 0.08, t, [1, 0]);
  { const B0 = [], along = (a, b, st) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / st)); for (let i = 0; i <= n; i++) B0.push([a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); };
    along([ROAD[1] + 1.5, LOOP.t1 + 0.8], [LS, LOOP.t1 + 0.8], 2.6); along([ROAD[1] + 1.5, LOOP.t0 - 0.8], [LS, LOOP.t0 - 0.8], 2.6); B0.push(...arc(LS, LC, LR + 0.8, -Math.PI / 2 + 0.24, Math.PI / 2 - 0.24, 11));   // round the loop
    along([ROAD[1] + 0.9, LOOP.t1 + 2.2], [ROAD[1] + 0.9, XW[0] - 0.6], 1.8); along([ROAD[1] + 0.9, XW[1] + 0.8], [ROAD[1] + 0.9, PZ.t1 - 8], 1.8); B0.push(...arc(ROAD[1] + 8, PZ.t1 - 8, 7.1, Math.PI - 0.2, Math.PI / 2 + 0.1, 5));
    along([ROAD[1] + 0.9, PZ.t0 + 1], [ROAD[1] + 0.9, LOOP.t0 - 1.6], 2.2); along([CB[1] + 0.7, TP(1445)], [CB[1] + 0.7, TP(1690)], 2.4);
    for (const [s, t] of B0) put(K.bollard(), s, 0.08, t); }
  for (const s of [-57.5, -62]) put(K.bikeRack({ n: 5, spacing: 0.85 }), s, 0.09, TP(954), [-1, 0]);     // on the plaza's south edge (VIS02)
  for (const s of [-64, -69.5]) put(K.bikeRack({ n: 5, spacing: 0.9 }), s, 0.09, PZ.t0 + 1.4, [-1, 0]);     // and the north arm's (VIS01)
  for (const [s, t] of [[EN.s0 + 9.6, EN.t0 - 1.2], [EN.s0 + 10.6, EN.t0 - 1.2], [-50, IT]]) put(K.trashCan(), s, 0.09, t);
  // CTA buses: three in the bays heading north, their doors (on their right) at a finger; one leaving across the yard to the street,
  // one on the street
  for (const [i, route, num] of [[0, "34", "8858"], [2, "N5", "6020"], [3, "111A", "8211"]]) put(K.bus({ route, dest: "130th / ALTGELD", number: num }), FING[i] - FW - 0.3 - 1.3, 0.03, TP(1262) + 7.5, [0, -1]);
  put(K.bus({ route: "34", dest: "SOUTH MICHIGAN", number: "6058" }), -62, 0.03, TP(1075), [-1, 0]);
  put(K.bus({ route: "N5", dest: "130th / ALTGELD", number: "7820" }), RM - 2.7, 0.03, TP(420), [0, 1]);
  // a stopped train on Track 1, its front 2 m short of the bumper (for a scene; the library's default has none)
  if (train) { const o = (makeTrain || K.train)({ cars: 8, number: 7101, dest: "95th/Dan Ryan" }), bb = new THREE.Box3().setFromObject(o), len = bb.max.x - bb.min.x; put(o, S_T1, torY(T_RAIL - 60), T_RAIL - 4.6 - len / 2, [0, 1]); }

  // ======== trees (kit) ========
  const spots = [];
  let ti = 0;
  const tr = (s, t, h = 9, c = 3, detail = 1) => spots.push({ x: -t, z: s, height: h * (0.9 + 0.2 * hash(ti * 3.1)), crown: c * (0.9 + 0.2 * hash(ti * 5.3)), seed: ++ti, detail });
  for (const [s, t] of PITS) tr(s, t, 7.6, 2.1, 2);                                          // the plaza's trees, in their gravel
  for (let i = 0; i < 6; i++) tr(MD[0] + 3 + i * 5.9, (MD[2] + MD[3]) / 2, 8.5, 2.4);        // the loop's
  for (const t of [TP(757), TP(927)]) for (const s of [-94.8, -100.8, -106.8]) tr(s, t, 9, 2.7);   // beside the walk to Greenwood
  for (const [s, t] of WALKTREES) tr(s, t, 7.5, 2.1);
  for (const [s, t] of [[-76.5, -166], [-76, -157], [-78.5, -149], [-77, -142]]) tr(s, t, 9, 2.7);   // the bus yard's island
  for (let i = 0; i < 6; i++) tr(WALL_S - 3.4 - (i % 2) * 5.5, SHED_T - 16 + i * 6.4, 9, 2.6);   // along the wall
  if (parkingLot) { for (const t of [-259.6, -277.2, -294.8]) for (const s of [LOT.s0 + 4, -47.5, LOT.s1 - 4]) tr(s, t - 2, 8, 2.5); }
  for (let t = -306; t < -246; t += 12) tr(ROAD[1] + 1.8, t, 8, 2.4);                       // the hedge by the street
  if (surroundings) for (let i = 0; NORTH + 30 + i * 26 < LAWN_T1; i++) tr(16 + 18 * hash(i * 4.1), NORTH + 20 + i * 26 + 5 * hash(i * 1.9), 12, 4);         // east of the tracks (woods)
  loose.add(K.trees(spots));

  // ======== people (kit, from people.js) ========
  const crowds = new THREE.Group(); crowds.name = "people"; loose.add(crowds);
  const people = (n, s, t, ws, wt, seed, y = 0.095, walkers = 0.5) => { const c = K.crowd({ n, width: wt, depth: ws, seed, walkers }); put(c, s, y, t, [0, -1], crowds); };
  people(10, -52, -204, 38, 9, 3);                               // the plaza
  people(4, -29, -211, 4, 14, 5, 0.115);                         // by the seat steps
  people(3, -36.5, -237.6, 6, 5, 6);                             // the north arm
  people(4, -101, -204, 14, 9, 7, 0.12, 0.8);                    // the walk
  people(3, FING[1], -155, 1.4, 8, 9, 0.17, 0.2); people(2, FING[3], -157, 1.4, 6, 10, 0.17, 0.2);   // waiting for buses
  people(3, -32.5, -168, 2.4, 20, 12);                           // on the stationhouse's sidewalk
  people(5, PLAT.eE + 2.4, PLAT.t1 - 70, 2.4, 60, 11, platTop(PLAT.t1 - 70) + 0.012, 0.3);   // on the platforms
  people(4, PLAT.eW - 2.4, PLAT.t1 - 75, 2.4, 60, 13, platTop(PLAT.t1 - 75) + 0.012, 0.3);
  loose.remove(crowds); loose.add(K.bake(crowds, "people"));   // one mesh and one material for all the people (v3)

  // ======== one mesh per material for our own geometry; the kit parts baked by material ========
  for (const [k, q] of Object.entries(B)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.u, 2));
    const mesh = new THREE.Mesh(geo, M[k].m);
    mesh.name = k;
    f.add(mesh);
  }
  kitParts.add(kb.done()); kitParts.add(beds.done());
  const baked = K.bake(kitParts, "kit-parts");
  kf.remove(kitParts);
  kf.add(baked);
  return g;
}
