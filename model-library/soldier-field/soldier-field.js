// Soldier Field, on the lakefront at 18th St east of Lake Shore Drive: Holabird & Roche's 1924 stadium (its two Doric
// colonnades, their end pavilions and the old outer walls round the south end) with the 2003 seating bowl set inside the
// walls by Wood + Zapata and Lohan Caprile Goettsch. For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers),
// as a shareable module like museum-park.js and msi.js.
//
// What it draws, in the stadium's own frame (the field runs north-south, turned 4.2 degrees so its north end leans west):
//   - The colonnades, east and west: a 13.5 m stone base with tall windows over a 4.1 m ledge with doors, a double row of 22 fluted Doric columns
//     (9.4 m, 2 m thick), a frieze of triglyphs and roundels and a cornice at 28 m; at each end a pavilion, a 4 x 4 open
//     portico on a projecting base with a pediment at each end and a red tile roof (ridge 30.4 m).
//   - The old walls: the horseshoe round the south end, 13.5 m of stone with tall windows in threes, four tall piers and, at
//     the south, the entrance block under the name; the concourse deck on top with its parapet, flags and bench rows, and a
//     sunken walk inside it.
//   - The grounds (2025 aerial): the north plaza and the lawn on the garage (13.5 m, falling 2.5 m to the north) with its
//     clipped round trees, walk, sunken drive and paths; the hedged beds stepping down west of its wall; the grass berm behind
//     the north stand; the promenade, planters and trees round the south and east.
//   - The west grandstand (the "spaceship"): a saddle-shaped upper deck whose front rises from 10 m at the 50-yard line to
//     35 m at its tips, its back a silver rim (foot 37.6 m, crest 43 m) cantilevered out over the west colonnade, a ribbed
//     soffit sloping down to just clear the colonnade, the inclined glass wall under it, one strut to each rib (14 m apart),
//     and low white frames over the top row (44.5 m).
//   - The east side: the glass building of suites and club levels (roof 40.5 m, 14.5 m deep, its face bulging), which curves
//     round the south end (33-35 m there, thinner) on leaning struts and ends in a prow with a paler box behind it; an open gap
//     to the grandstand's south tip; floodlight racks and plant on its roof.
//   - The bowl: the field (turf, yard lines, end zones, goalposts), the lower bowl, the club tier on the east, the open north
//     stand (to 25 m) with the concourse building behind it, the south stand, and two video boards.
//
// Where the numbers come from:
//   - Footprints: OpenStreetMap, November 2026, through the Chicago Cityscape CLI: the stadium's outline (way 24587933,
//     simplified to 0.6 m: SF_RING below) and its parts (the colonnades 766776875/766776876 and their pavilions, the old
//     south wall 766776882, the north extensions 766776883/766776884, the bowl 766775009-766775012, the pitch 91535224),
//     which agree with the LiDAR to a metre or two.
//   - Heights and the bowl's shape: Cook County's 2022 LiDAR (ISGS, the DSM less the DTM; street grade 181.0 m NAVD88),
//     sampled on a 0.4-0.55 m grid in the stadium's frame: the colonnades' cornice 28.0 m and the pavilions' ridges 30.2 m;
//     the colonnade 9.5 m deep (its outer face 98.5 m from the field's centre line, the pavilions to 102.5 m, 110 m long);
//     the concourse decks and the north plaza 13.5 m; the east building's roof 40.2-40.5 m, its outer face 82 m out and
//     inner face 67.5 m; its south part 33-35 m, 7-9 m deep, 124 m south of midfield; the grandstand's rim crest 43 m, the
//     trough behind it 38 m, its frames 44-45 m, its outer edge 101 m west of the centre line at midfield, its tips 120 m north and south; its seats
//     rising 0.70 m per m, from 10 m at the front (u = -54) to 35 m; the front's rise to the tips (14 m at +-90 m, 22 m at
//     +-110 m); the north stand 0.42 m per m to 24.8 m at 131 m north; the south stand 0.405 m per m to 16.9 m; the east lower
//     bowl to 7 m and its club tier 13-20.7 m; the field 2 m below the street (here raised to the street: the film's ground
//     is a plane at y = 0); the old south wall's outer face 156.5 m south of midfield.
//   - Design, from photographs on Wikimedia Commons and the critics' and the Park Service's descriptions:
//       "Soldier Field W 2022.jpg" (Sea Cow, 2022, CC BY-SA 4.0): the east colonnade from the air, its 22 columns a row,
//       the pavilions' pediments and tile roofs, the windows of the base, the glass building's bands.
//       "Soldier Field on June 26, 2020.jpg" (Moses8910, CC BY-SA 4.0): the bowl from the south-east, the glass building
//       round the south end on its V-struts, the deck and flags on the old wall, the north board.
//       "Soldier field Chicago seen from the City of New Orleans (5105908725).jpg" (Loco Steve, 2010, CC BY 2.0) and
//       "Soldier Field Chicago, Illinois - panoramio.jpg" (Colin Andersen Photography, 2011, CC BY-SA 3.0): the west side
//       from the Metra Electric's tracks and from the 18th St bridge: the saucer over the west colonnade, its silver rim,
//       dark soffit, glass wall and struts, the low south wall, the glass to the right.
//       "Soldier-Field-01.jpg" (Ken Lund, 2013, CC BY-SA 2.0): the saucer from Lake Shore Drive, the white frames on top.
//       "Soldier Field west colonnade, photographed looking south in September 2024 (54285543867).jpg" (Nairn McWilliams,
//       CC BY-SA 2.0) and "Soldier Field, Lake Shore Drive, Chicago, IL; November 2023 (54216512611).jpg" (Warren LeMay,
//       CC BY-SA 2.0): the soffit's slats and ribs, the inclined glass wall, a pavilion on the north plaza.
//       "Soldier Field east side.JPG" (CC BY-SA 3.0) and "Soldier Field August 2010.JPG" (Michael Barera, CC BY-SA 4.0): a
//       pavilion close up (an open portico, pediment, a frieze of roundels) and the colonnade from below.
//       National Park Service, "Grant Park Stadium (Soldier Field)": the colonnades "formed by a double row of 32 columns";
//       the bowl "cantilevered and asymmetrical", its skyboxes rising "four stories beyond the original colonnades on the
//       east side", its "curving steel and glass skin". Blair Kamin (via Northwestern's Atlas blog, 2015): "the bulbous west
//       grandstand that weighs down brutally on Soldier Field's once-proud columns", the east "wall of 133 glass-clad
//       luxury suites".
//   Updated 2026-12-23 from the 2025 county aerial and the same LiDAR and photos: refs/DETAILS-2026-12-23.md lists what changed.
//   138,691 triangles, 40 materials.
//   Assumed: light aging (grime, uneven stone, patched paving); the rooftop units' places; the trees' shapes; the beds' levels
//   (LiDAR shows 1-4 m, not each step); the north bank from v = -242, where the real lawn runs on; the columns' diameter, entasis and capitals, the entablature's split (architrave 1.6 m, frieze 1.9 m, cornice
//   0.8 m), the pavilions' column layout and roofs' pitch; the windows' exact sizes; the soffit's slope
//   (down to just above the colonnade) and the glass wall's lean; the frames' shape; the east
//   building's storeys and bulge; the lower bowl under the overhang; the seats' shade; the boards'
//   sizes (dark, no artwork); the field's markings (no logos). The smaller dedication under the name isn't drawn: no photo
//   shows it legibly.
//   Reference images: model-library/soldier-field/soldier-field.md
//
//   import * as THREE from "three";
//   import { buildSoldierField, soldierFieldSite } from "./soldier-field.js";
//   scene.add(buildSoldierField({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). Pass { origin: SOLDIER_FIELD_CENTRE } to have midfield at (0, 0, 0). It needs a browser (or another DOM with
// <canvas>): the facades are painted on canvas textures.
export const SOLDIER_FIELD_CENTRE = [-87.616685, 41.862331];       // midfield, the 50-yard line
const FILM_ORIGIN = [-87.620063, 41.863968];
const TURN = 4.2 * Math.PI / 180;                                   // the field's axis, clockwise from north

// OpenStreetMap's outline of the stadium (way 24587933, simplified), [lon, lat]
const SF_RING = [[-87.615884,41.861131],[-87.615701,41.861287],[-87.615621,41.861374],[-87.61558,41.861443],[-87.615564,41.861439],[-87.615545,41.861472],[-87.615559,41.861476],[-87.615506,41.861605],[-87.615463,41.861596],[-87.615439,41.861676],[-87.615433,41.861893],[-87.615405,41.861894],[-87.615502,41.862866],[-87.615526,41.862865],[-87.61555,41.863074],[-87.615592,41.86307],[-87.615691,41.864073],[-87.615751,41.86407],[-87.615731,41.863655],[-87.615942,41.86374],[-87.616217,41.86372],[-87.616591,41.863713],[-87.617298,41.863675],[-87.617297,41.863688],[-87.617436,41.863682],[-87.617438,41.863665],[-87.617551,41.86366],[-87.617551,41.863672],[-87.617714,41.863632],[-87.617868,41.863563],[-87.617881,41.863532],[-87.617924,41.863951],[-87.618043,41.863944],[-87.617944,41.862944],[-87.617993,41.86294],[-87.617968,41.862745],[-87.617997,41.862743],[-87.617901,41.861764],[-87.617899,41.861747],[-87.617869,41.861748],[-87.617856,41.861655],[-87.617819,41.86154],[-87.617755,41.861417],[-87.617716,41.86143],[-87.617665,41.861358],[-87.617679,41.861349],[-87.617644,41.861306],[-87.617629,41.861314],[-87.617474,41.861171],[-87.617274,41.861053],[-87.61728,41.861044],[-87.617225,41.861021],[-87.617218,41.861029],[-87.617112,41.86099],[-87.616955,41.860949],[-87.616851,41.860929],[-87.616758,41.860922],[-87.616764,41.860877],[-87.616596,41.860867],[-87.616587,41.860878],[-87.616528,41.860881],[-87.616527,41.860872],[-87.616518,41.860872],[-87.616356,41.8609],[-87.616367,41.860944],[-87.616142,41.861001],[-87.615933,41.861103],[-87.615923,41.861094],[-87.615876,41.861121]];

// ---- the plan, in the stadium's frame: u east (across the field), v south (along it), meters from midfield ----
const DECK = 13.5, STY = 14.0;                                       // the concourse decks and plaza; the colonnades' floor
const COL = { inner: 89, outer: 98.5, half: 39.5 };                  // a colonnade's body (|u| from 89 to 98.5, |v| < 39.5)
const PAV = { inner: 85.5, outer: 102.5, v0: 39.5, v1: 55 };         // its pavilions (|v| 39.5 to 55)
const ORDER = { top: 23.4, arch: 25.0, frieze: 26.9, cornice: 27.7, roof: 28.0, ridge: 30.4, bays: 22 };
const TERRACE = { west: -101, east: 97.5, north: -242, bank: -268 };
// the old wall round the south end, its outer face (south half; the west half mirrors it)
const RING_PTS = [[102.5, 55], [101.5, 62], [99.5, 72], [97, 80], [91.6, 91.6], [84, 108], [74, 128], [56, 141], [39.6, 147.8], [20, 154], [0, 156.5]];
// the west grandstand's outer edge (north half; the south half mirrors it) and its front
const SAUCER_PTS = [[-101, 0], [-100.8, 10], [-100.2, 25], [-99, 40], [-97.5, 50], [-95.5, 57], [-93.5, 64], [-91.5, 72], [-89, 79], [-86, 85], [-82, 92], [-77, 99], [-71, 105.5], [-62, 112], [-54, 117], [-47, 120]];
const SAUCER_TIP = 119.5;
const frontU = (v) => -53 + 6.5 * Math.min(1, (v / 60) ** 2);       // the upper deck's front edge
const frontY = (v) => 10 + 22 * Math.min(1.13, Math.abs(v) / 112) ** 2.4;   // and its height: a saddle, rising to the tips
const RIM = 38, BACK = 36, SOFFIT = 37.6, CREST = 43;                 // the trough behind the rim; the top row; the fascia's foot and crest
const VOID = [[-46, 126.5], [-30, 135], [-14, 140], [0, 141.5], [14, 140.5], [30, 136], [44, 127]];   // the sunken walk's outer edge, inside the south wall
const PIERS = [[-88.4, 101.5], [-57.5, 140.3], [-16.5, 154.8], [16.5, 154.8], [57.5, 140.3], [88.4, 101.5]];   // the old wall's tall piers
// ---- the grounds, read off the 2025 aerial ----
const PLAZA = [[-90.1,-138.3],[-75.1,-148.4],[-59.9,-152.2],[-37.3,-154.2],[-14.4,-160],[7.6,-155.1],[29.8,-151.2],[66.9,-146.6],[87.1,-142.5]];   // the north plaza's edge with the lawn, west to east
const SLOT = {"l":[[-50.4,-153.7],[-36.7,-246.6]],"r":[[-39.1,-154.6],[-15.4,-243.3]],"walk":[[-59.8,-151.8],[-47,-247.3]]};   // the sunken drive's sides and the walk's west side, south end first
const PATHS = [[[-16.3,-165.8],[-14.1,-179.5],[-10.5,-193],[-4.6,-202.9],[1.9,-209.3],[12.2,-220.6]],[[1.9,-209.3],[4,-202.3],[8.5,-193.3],[17.4,-185.8],[30.7,-179.6],[49.3,-173.9],[57.6,-170.8]]];
const ROUND_TREES = [[-89.1,-241],[-89.1,-231.5],[-89.6,-222],[-89.3,-210],[-89.3,-203.1],[-89.3,-194.5],[-89.3,-186.7],[-89.4,-179],[-89.4,-171.2],[-89,-163.4],[-89.5,-154],[-80.1,-235.1],[-80.4,-225.7],[-80.8,-216.2],[-80.9,-207.1],[-81.2,-198.2],[-81.7,-189.6],[-81.7,-181.8],[-82,-174.1],[-82.2,-166.9],[-82.8,-155.6],[-70.2,-240.1],[-70.6,-230.1],[-71,-220.7],[-72.9,-211.3],[-73,-202.7],[-73.6,-193.8],[-73.9,-185.6],[-74.3,-178.4],[-74.8,-171],[-75.4,-163.3],[-60.7,-234],[-61.6,-225.7],[-63.1,-215.8],[-64.3,-206.1],[-65.1,-197.5],[-66,-189.3],[-67,-181.6],[-67.6,-174.4],[-68.7,-167.5],[-69.3,-161.1],[-50.5,-239],[-51.7,-229.9],[-54,-219.4],[-55.2,-209.9],[-56.5,-201.5],[-57.8,-193],[-58.9,-185.7],[-60.3,-178],[-61.7,-171.4],[-62.7,-164.1]];
const LAWN_TREES = [[-10.7,-159.8,9],[0.4,-158.2,9],[59.3,-155.7,7],[75.4,-171,9],[73.9,-181.6,8],[84.2,-153.9,7],[73,-204.1,8],[77.4,-162.6,8],[15.6,-237.5,9],[36,-236,8]], SMALL_TREES = [[24.8,-159.8],[32.1,-156.6],[38.8,-161],[45.1,-155.3],[49.1,-159.5]];   // [u, v, height]
const FOOT_TREES = [[-99.9,87.3,8],[-96,99.6,8],[-52.1,149.5,8],[-24.4,159.1,8],[32.5,158,8],[48.1,149.4,9],[74.6,130.8,10],[85.7,121.5,9],[89.8,111.3,10],[102,73,7],[102.3,84.2,7],[84,150.2,7],[75.4,170.1,8]];
const BEDS = [[-118.1,-244.8,-101.9,-231,4.4,0],[-118,-230.5,-102.3,-216.4,4.4,0],[-117.7,-215.5,-102.9,-201.5,4.4,0],[-117.3,-200,-102.5,-187.3,4,0],[-117.3,-186.2,-102.7,-173.1,3.6,1],[-117.5,-172.9,-103.2,-157.6,3.2,1],[-117.4,-156,-103,-145.5,2.8,2],[-117,-142.2,-103,-128.8,2.4,0],[-116.8,-126.7,-102.9,-113.6,1.9,1],[-116.8,-112.6,-103.5,-98.5,1.4,0],[-116.5,-97.4,-104.4,-79.3,0.9,1]];   // [u0, v0, u1, v1, level, 0 lawn / 1 lawn and shrub / 2 paved]
const APRON = [[-101.7,80.4],[-98.2,99.4],[-93.8,115.8],[-82.5,135.3],[-65.5,157.9],[-51.9,177.6],[-32.9,192.9],[-11.6,208.6],[14.5,210.5],[33.8,201.5],[53.6,186.5],[68.2,166.6],[86.3,149.2],[106.1,133.9],[114.9,116.9],[112.6,86.8],[108.8,56.6],[108.7,11.7],[110.5,-48]];   // the promenade's outer edge, from the west round the south to the east
const PLANTERS = [[[-55.6,145.5],[-45.9,141.8],[-33.5,150.2],[-42.2,157]],[[19.9,156.7],[33,152.1],[38.7,156.2],[25.5,162.7]],[[43.3,149.1],[54.9,143.2],[58.3,148.3],[46.6,154.9]]];
const lawnY = (v) => DECK - 2.5 * Math.max(0, Math.min(1, (-150 - v) / 92));   // the lawn falls away to the north
// the east building's outer face, from its north tip round the east side and the south end to the grandstand:
// [u, v, depth (to the inner face), roof]
const BAND_PTS = [[16, -123, 8, 32], [30, -119, 8, 33.5], [41.4, -113.7, 8.5, 35.6], [51, -107, 10, 36.5], [58.3, -100.9, 11.5, 37.5],
  [64, -92, 12.5, 38], [69.4, -82.7, 13.5, 38.3], [74.7, -62.7, 14, 39.1], [78.4, -45.2, 14.2, 39.4], [80.8, -29.4, 14.5, 39.7],
  [81.7, -14.4, 14.5, 40], [82, 0, 14.5, 40.3], [82.2, 14.5, 14.5, 40.4], [80.8, 29.4, 14.5, 40.1], [78.8, 45.5, 14.2, 39.7],
  [75.5, 63.3, 14, 39.3], [70.1, 83.5, 13, 38.6], [65, 95, 12.5, 38], [60.5, 104.8, 12, 37.5], [52, 112, 11, 36.5],
  [43.6, 119.8, 10, 35.3], [33, 122.5, 9, 35], [22, 124.6, 9, 34.8], [0, 124, 8, 33.3], [-21.4, 121.1, 8.5, 31.3],
  [-33, 118, 8, 30.5], [-41, 114.5, 7, 30]];
const FIELD = { a: 43.2, b: 68, p: 3.5 };                             // the field-level floor inside the bowl (a superellipse)
const NORTH_BACK = -131;                                             // the north stand's back

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// the stadium's frame to local meters
function frameToLocal(origin) {
  const [cx, cz] = local(origin)(...SOLDIER_FIELD_CENTRE), c = Math.cos(TURN), s = Math.sin(TURN);
  return (u, v) => [cx + u * c + v * s, cz - u * s + v * c];
}
// a Catmull-Rom curve through pts ([u, v, ...extra]), resampled every `step` meters (extras interpolated linearly)
function curve(pts, step) {
  const dense = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < 16; k++) {
      const t = k / 16, t2 = t * t, t3 = t2 * t;
      const cr = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      dense.push(p1.map((_, j) => (j < 2 ? cr(p0[j], p1[j], p2[j], p3[j]) : p1[j] + (p2[j] - p1[j]) * t)));
    }
  }
  dense.push([...pts[pts.length - 1]]);
  const out = [dense[0]];
  let acc = 0;
  for (let i = 1; i < dense.length; i++) {
    const a = dense[i - 1], b = dense[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let left = l;
    while (acc + left >= step) {
      const f = (l - left + step - acc) / l;
      out.push(a.map((x, j) => x + (b[j] - x) * f));
      left -= step - acc; acc = 0;
    }
    acc += left;
  }
  const last = dense[dense.length - 1], prev = out[out.length - 1];
  if (Math.hypot(last[0] - prev[0], last[1] - prev[1]) > step * 0.3) out.push(last); else out[out.length - 1] = last;
  return out;
}
const mirrorV = (pts) => [...pts.slice(1).reverse().map(([u, v, ...r]) => [u, -v, ...r]), ...pts];   // north half from the south half
const mirrorU = (pts) => [...pts.map(([u, v]) => [-u, v]), ...pts.slice(0, -1).reverse()];          // west half from the east half
// the podium's outline (the colonnades' and pavilions' bases, the old south wall, the north plaza), counterclockwise in
// u, v, with an `out` margin
function podium(out = 0) {
  const o = out, ring = curve(mirrorU(RING_PTS), 4).map(([u, v]) => {
    const l = Math.hypot(u / 1.4, v) || 1; return [u + (u / 1.4 / l) * o, v + (v / l) * o];
  });
  ring[0] = [-PAV.outer - o, PAV.v1]; ring[ring.length - 1] = [PAV.outer + o, PAV.v1];
  return [
    [-PAV.outer - o, -PAV.v1], [-PAV.outer - o, -PAV.v0], [-COL.outer - o, -PAV.v0], [-COL.outer - o, PAV.v0], [-PAV.outer - o, PAV.v0],
    ...ring,
    [PAV.outer + o, PAV.v0], [COL.outer + o, PAV.v0], [COL.outer + o, -PAV.v0], [PAV.outer + o, -PAV.v0], [PAV.outer + o, -PAV.v1],
    [TERRACE.east + o, -PAV.v1], [TERRACE.east + o, TERRACE.bank - o], [TERRACE.west - o, TERRACE.bank - o], [TERRACE.west - o, -PAV.v1],
  ];
}

// The ground OpenStreetMap's buildings give way to: OSM's outline of the stadium and the model's own footprint (with a
// 5 m margin), each a closed ring of local meters [x, z, x, z, ...]
export function soldierFieldSite(origin = FILM_ORIGIN) {
  const L = local(origin), F = frameToLocal(origin);
  const close = (r) => [...r, r[0], r[1]];
  return [close(SF_RING.flatMap(([lon, lat]) => L(lon, lat))), close(podium(5).flatMap(([u, v]) => F(u, v))),
    close([...APRON, [100, 0], [0, 140], [-90, 60]].flatMap(([u, v]) => F(u, v))),                    // the promenade
    close([[BEDS[0][0] - 5, BEDS[0][1] - 3], [-101, BEDS[0][1] - 3], [-101, BEDS[10][3] + 2], [BEDS[10][0] - 5, BEDS[10][3] + 2]].flatMap(([u, v]) => F(u, v)))];   // the planting beds
}

export function buildSoldierField({ THREE, origin = FILM_ORIGIN }) {
  const [cx, cz] = local(origin)(...SOLDIER_FIELD_CENTRE), g = new THREE.Group();
  g.position.set(cx, 0, cz); g.rotation.y = TURN;                     // everything below is in the stadium's frame (x = u, z = v)
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)

  // ---- the textures, each painted once on a canvas and repeated by the surfaces' uv ----
  const canvas = (w, h, draw, repeat = true) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const STONE = "#cec6ba", STONE_D = "#bdb7ab", JOINT = "rgba(120,110,95,0.22)";
  const ashlar = (c, w, h, course, x0 = 0, y0 = 0, x1 = w, y1 = h) => {   // coursed stone in a rectangle, `course` px a course
    c.fillStyle = STONE; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? "90,80,70" : "255,255,250"},0.05)`; c.fillRect(x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), 3, 2); }
    c.fillStyle = JOINT;
    for (let y = y0, r = 0; y < y1; y += course, r++) {
      c.fillRect(x0, y, x1 - x0, 1);
      for (let x = x0 + (r % 2) * course; x < x1; x += course * 2) c.fillRect(x, y, 1, course);
    }
  };
  const grille = (c, x, y, w, h, soft = false) => {                   // a window: deep reveal, dark green metal grille
    c.fillStyle = "#a59f93"; c.fillRect(x - 3, y - 3, w + 6, h + 6);
    c.fillStyle = soft ? "#4f5d52" : "#2b3a30"; c.fillRect(x, y, w, h);
    c.strokeStyle = "rgba(120,150,125,0.55)"; c.lineWidth = 1;
    for (let k = 1; k < 4; k++) { c.beginPath(); c.moveTo(x + (w * k) / 4, y); c.lineTo(x + (w * k) / 4, y + h); c.stroke(); }
    for (let k = 1; k < 7; k++) { c.beginPath(); c.moveTo(x, y + (h * k) / 7); c.lineTo(x + w, y + (h * k) / 7); c.stroke(); }
    c.fillStyle = "rgba(0,0,0,0.25)"; c.fillRect(x, y, w, 3);
  };
  const T = {};
  T.stone = canvas(256, 256, (c, w, h) => ashlar(c, w, h, 32));      // 4.8 m x 4.8 m
  // the colonnades' bases: one column bay (3.59 m) by the base's 13.5 m; a tall window up, a small one low, a cornice band
  T.base = canvas(128, 480, (c, w, h) => {
    ashlar(c, w, h, 21);
    c.fillStyle = "#e0dbd0"; c.fillRect(0, 0, w, 18); c.fillStyle = "rgba(60,50,40,0.35)"; c.fillRect(0, 18, w, 5);   // the band at the top
    c.fillStyle = "#c9c3b7"; c.fillRect(0, 452, w, 28);                                                                // the plinth
    grille(c, 40, 112, 48, 118);                                                                                       // 7-10.4 m
    c.fillStyle = "rgba(70,60,50,0.16)"; for (let k = 0; k < 9; k++) c.fillRect(rnd() * w, 23, 2 + rnd() * 5, 30 + rnd() * 60);   // rain streaks
  });
  // a pavilion's base: one face, 15.5 m by 13.5 m; a tall window over a door
  T.pavBase = canvas(256, 224, (c, w, h) => {
    ashlar(c, w, h, 14);
    c.fillStyle = "#e0dbd0"; c.fillRect(0, 0, w, 9); c.fillStyle = "rgba(60,50,40,0.35)"; c.fillRect(0, 9, w, 3);
    c.fillStyle = "#c9c3b7"; c.fillRect(0, 210, w, 14);
    c.fillStyle = "#c6c0b3"; c.fillRect(100, 52, 56, 6);
    grille(c, 110, 62, 36, 70);
    c.fillStyle = "#3d5141"; c.fillRect(114, 176, 28, 34);
  });
  // the entablature's face: one bay (3.59 m) by 3.5 m: the architrave (taenia, guttae), the frieze's triglyphs and roundels
  T.frieze = canvas(256, 256, (c, w, h) => {
    c.fillStyle = "#d8d3c8"; c.fillRect(0, 0, w, h);
    const fr = 256 * (1.9 / 3.5);                                     // the frieze's share, at the top
    c.fillStyle = "#cdc7bb"; c.fillRect(0, fr, w, 10);                // the taenia
    c.fillStyle = "rgba(70,60,50,0.45)"; c.fillRect(0, fr + 10, w, 3);
    c.fillStyle = "rgba(70,60,50,0.18)"; c.fillRect(0, fr + 52, w, 2); // the architrave's fascia
    for (const x0 of [0, 128]) {
      const tw = 46, tx = x0 - tw / 2;                                // a triglyph over each column and one between
      for (const xx of [tx, tx + 256]) {
        c.fillStyle = "#c9c3b6"; c.fillRect(xx, 8, tw, fr - 8);
        c.fillStyle = "rgba(60,52,44,0.45)"; for (const k of [0.25, 0.5, 0.75]) c.fillRect(xx + tw * k - 3, 14, 6, fr - 16);
        c.fillStyle = "rgba(60,52,44,0.35)"; c.fillRect(xx + 4, fr + 13, tw - 8, 5);   // the guttae
      }
      const mx = x0 + 64;                                            // the metope: a roundel
      c.strokeStyle = "rgba(90,80,68,0.55)"; c.lineWidth = 5; c.beginPath(); c.arc(mx, fr / 2 + 4, 30, 0, Math.PI * 2); c.stroke();
      c.fillStyle = "rgba(255,255,248,0.35)"; c.beginPath(); c.arc(mx - 3, fr / 2 + 1, 18, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = "rgba(60,52,44,0.35)"; c.fillRect(0, 0, w, 6);
  });
  // the old south wall: 18 m by 13.5 m; a band at the top, small windows in pairs, a gate
  T.ring = canvas(512, 384, (c, w, h) => {                             // 18 m: three tall windows, twin slots, a door
    ashlar(c, w, h, 19);
    c.fillStyle = "#dbd4c8"; c.fillRect(0, 0, w, 14); c.fillStyle = "rgba(60,50,40,0.4)"; c.fillRect(0, 14, w, 5);
    c.fillStyle = "rgba(60,50,40,0.22)"; c.fillRect(0, 262, w, 3); c.fillStyle = "#c2baad"; c.fillRect(0, 360, w, 24);
    for (const x of [106, 256, 406]) { grille(c, x - 23, 122, 46, 98); for (const d of [-13, 13]) grille(c, x + d - 6, 290, 12, 20); }
    c.fillStyle = "#b3ac9f"; c.fillRect(160, 296, 42, 88); c.fillStyle = "#4a6350"; c.fillRect(166, 304, 30, 80); c.fillStyle = "#2f4236"; c.fillRect(180, 304, 2, 80);
    for (let k = 0; k < 26; k++) { c.fillStyle = "rgba(70,60,50,0.10)"; c.fillRect(rnd() * w, 19, 2 + rnd() * 8, 30 + rnd() * 90); }
  });
  T.ledge = canvas(256, 128, (c, w, h) => {                            // the ledge at the colonnade's foot: 8 m by 4.1 m
    ashlar(c, w, h, 16); c.fillStyle = "#dbd4c8"; c.fillRect(0, 0, w, 9); c.fillStyle = "rgba(60,50,40,0.4)"; c.fillRect(0, 9, w, 3);
    for (const x of [96, 142, 188]) grille(c, x, 46, 20, 26);
    c.fillStyle = "#4a6350"; c.fillRect(24, 40, 38, 88); c.fillStyle = "#2f4236"; c.fillRect(42, 40, 2, 88);
  });
  T.name = canvas(1024, 256, (c, w, h) => {                            // over the south entrance, 26 m by 6.5 m: the name and five roundels
    ashlar(c, w, h, 20); c.fillStyle = "#3b352e"; c.textAlign = "center"; c.font = "bold 64px Georgia, serif"; c.fillText("SOLDIER  FIELD", w / 2, 72);
    for (let k = 0; k < 5; k++) { const x = 192 + k * 160; c.fillStyle = "#a59c8f"; c.beginPath(); c.arc(x, 172, 40, 0, 7); c.fill(); c.fillStyle = "#4b463f"; c.beginPath(); c.arc(x, 172, 31, 0, 7); c.fill(); }
    for (const x of [272, 432, 592, 752]) grille(c, x - 13, 136, 26, 78);
  }, false);
  // the north plaza's walls: 9 m by 13.5 m of stone, a pier, a band at the top
  T.terrace = canvas(160, 240, (c, w, h) => {
    ashlar(c, w, h, 13);
    c.fillStyle = "#e0dbd0"; c.fillRect(0, 0, w, 10); c.fillStyle = "rgba(60,50,40,0.35)"; c.fillRect(0, 10, w, 4);
    c.fillStyle = "#c9c3b7"; c.fillRect(0, 226, w, 14);
    c.fillStyle = "#c4beb2"; c.fillRect(0, 14, 14, 212); c.fillStyle = "rgba(60,50,40,0.18)"; c.fillRect(14, 14, 3, 212);
  });
  T.tile = canvas(128, 128, (c, w, h) => {                            // red clay roof tile, 3 m square
    c.fillStyle = "#a65135"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 8) { c.fillStyle = "rgba(255,190,150,0.20)"; c.fillRect(x, 0, 3, h); c.fillStyle = "rgba(60,20,10,0.30)"; c.fillRect(x + 6, 0, 2, h); }
    for (let y = 0; y < h; y += 10) { c.fillStyle = "rgba(50,15,5,0.35)"; c.fillRect(0, y, w, 2); }
  });
  // the east building's glass: one storey (4.4 m) by 6 m; clear glass reflecting the sky, a white frit band, mullions
  const glassTex = (top, mid, low, band, mull) => canvas(256, 192, (c, w, h) => {
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(0.45, mid); gr.addColorStop(1, low);
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) { c.fillStyle = `rgba(${rnd() < 0.5 ? "20,50,55" : "255,255,255"},${0.01 + rnd() * 0.055})`; c.fillRect(k * 64, j * 46, 64, 46); }
    c.fillStyle = band; c.fillRect(0, h * 0.78, w, h * 0.22);
    c.fillStyle = "rgba(255,255,255,0.45)"; c.fillRect(0, h * 0.78, w, 4); c.fillStyle = "rgba(20,40,45,0.35)"; c.fillRect(0, h - 4, w, 4);
    c.fillStyle = mull; for (let k = 0; k < 4; k++) c.fillRect(k * 64, 0, 3, h); c.fillRect(0, 46, w, 2); c.fillRect(0, 96, w, 2);
  });
  T.glassE = glassTex("#a9c9c9", "#7ba7a8", "#5b8a8d", "#c3cbc9", "#d3dcdb");
  T.glassW = glassTex("#cfdcda", "#b7cbc9", "#a3bcbb", "#e2e6e4", "#f0f2f0");   // the paler box at the south-west end
  T.glassIn = glassTex("#7d939a", "#3d5157", "#2d3c42", "#8b969a", "#a8b0b2");
  T.glassS = canvas(128, 128, (c, w, h) => {                          // the grandstand's inclined glass: 4 m square, cable net
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5f7773"); gr.addColorStop(1, "#6f8680");
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(225,232,232,0.65)"; c.fillRect(0, 0, w, 3); c.fillRect(0, 64, w, 2); c.fillRect(0, 0, 2, h);
  });
  T.soffit = canvas(256, 128, (c, w, h) => {                          // dark ribbed metal, 15 m by 8 m: slats, one white rib
    c.fillStyle = "#77746d"; c.fillRect(0, 0, w, h);
    for (let k = 1; k < 4; k++) { c.fillStyle = "rgba(40,38,34,0.35)"; c.fillRect(k * 64, 0, 1, h); }
    for (let y = 0; y < h; y += 4) { c.fillStyle = "rgba(190,195,200,0.30)"; c.fillRect(0, y, w, 1); c.fillStyle = "rgba(30,32,36,0.25)"; c.fillRect(0, y + 2, w, 1); }
    c.fillStyle = "#c9c8c2"; c.fillRect(0, 0, 9, h);
  });
  T.fascia = canvas(256, 64, (c, w, h) => {                           // brushed silver panels, 9 m by 6 m
    const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#d9d9d5"); gr.addColorStop(0.5, "#c3c3be"); gr.addColorStop(1, "#a5a5a0");
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(80,85,90,0.35)"; for (let k = 0; k < 4; k++) c.fillRect(k * 64, 0, 1, h); c.fillRect(0, 0, 3, h); for (const f of [0.2, 0.42, 0.64]) c.fillRect(0, h * f, w, 1);
    for (let k = 0; k < 4; k++) { c.fillStyle = `rgba(60,60,55,${rnd() * 0.09})`; c.fillRect(k * 64, 0, 64, h); }
  });
  T.seats = canvas(256, 64, (c, w, h) => {                            // one row, 4 m of it: the seats' fronts (0-0.42), the tread behind
    c.fillStyle = "#7f8286"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#303b4d"; c.fillRect(0, h * 0.58, w, h * 0.42); c.fillStyle = "#4a5669"; c.fillRect(0, h * 0.34, w, h * 0.24);
    c.fillStyle = "rgba(10,14,24,0.55)"; for (let x = 0; x < w; x += 32) c.fillRect(x, h * 0.34, 4, h * 0.66);
  });
  T.deck = canvas(256, 256, (c, w, h) => {                            // concrete, 12 m square, 6 m joints
    c.fillStyle = "#b3b8c2"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(110,114,124,${0.08 + rnd() * 0.14})`; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 5 + rnd() * 16, 3 + rnd() * 7, rnd() * 3, 0, 7); c.fill(); }   // patches
    for (let i = 0; i < 1500; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? "60,60,60" : "255,255,255"},0.05)`; c.fillRect(rnd() * w, rnd() * h, 3, 3); }
    c.fillStyle = "rgba(80,80,80,0.25)"; c.fillRect(0, 0, w, 2); c.fillRect(0, 128, w, 2); c.fillRect(0, 0, 2, h); c.fillRect(128, 0, 2, h);
  });
  T.paving = canvas(256, 256, (c, w, h) => {                          // the promenades: tan concrete slabs, 12 m square, 3 m joints
    c.fillStyle = "#c2b6a7"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = `rgba(${rnd() < 0.5 ? "90,75,60" : "255,250,240"},${rnd() * 0.09})`; c.fillRect(x * 64, y * 64, 64, 64); }
    c.fillStyle = "rgba(90,80,70,0.35)"; for (let k = 0; k < 4; k++) { c.fillRect(k * 64, 0, 1, h); c.fillRect(0, k * 64, w, 1); }
  });
  T.grass = canvas(256, 256, (c, w, h) => {                           // lawn, 20 m square, mowing stripes
    c.fillStyle = "#6b8a4a"; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(255,255,220,0.07)"; c.fillRect(0, 0, w / 2, h);
    for (let i = 0; i < 2500; i++) { c.fillStyle = `rgba(${rnd() < 0.5 ? "30,50,20" : "200,230,150"},0.10)`; c.fillRect(rnd() * w, rnd() * h, 2, 2); }
  });
  // the field: the whole floor of the bowl (86.4 m by 136 m) on one texture, 1 px = 0.2 m
  T.field = canvas(432, 680, (c, w, h) => {
    const S = 5, X = (u) => (u + FIELD.a) * S, Y = (v) => (v + FIELD.b) * S;
    c.fillStyle = "#3f6a35"; c.fillRect(0, 0, w, h);                 // the surround
    const yd = 0.9144, half = 26.67 * yd, end = 60 * yd, ez = 50 * yd;
    for (let k = -12; k < 12; k++) { c.fillStyle = k % 2 ? "#4f8a3e" : "#5a9646"; c.fillRect(X(-half), Y(k * 5 * yd), 2 * half * S, 5 * yd * S); }
    for (const sg of [-1, 1]) {                                        // the end zones: navy, an orange border
      const y0 = Y(sg < 0 ? -end : ez), y1 = Y(sg < 0 ? -ez : end);
      c.fillStyle = "#44793a"; c.fillRect(X(-half), y0, 2 * half * S, y1 - y0);
      c.strokeStyle = "#f2f2ee"; c.lineWidth = 3; c.strokeRect(X(-half), y0, 2 * half * S, y1 - y0);
    }
    c.fillStyle = "#f2f2ee";
    for (let k = -10; k <= 10; k++) c.fillRect(X(-half), Y(k * 5 * yd) - 1, 2 * half * S, 2);   // the yard lines
    for (let k = -50; k <= 50; k++) for (const u of [-half, -3.08, 3.08, half - 0.6]) c.fillRect(X(u), Y(k * yd) - 0.5, 3, 1);   // hashes
    c.lineWidth = 3; c.strokeStyle = "#f2f2ee"; c.strokeRect(X(-half), Y(-end), 2 * half * S, 2 * end * S);
    c.fillStyle = "rgba(240,240,235,0.9)"; c.font = "bold 26px sans-serif"; c.textAlign = "center";
    for (let k = -4; k <= 4; k++) { const n = 50 - Math.abs(k) * 10; for (const u of [-half + 8, half - 8]) { c.save(); c.translate(X(u), Y(k * 10 * yd)); c.rotate(u < 0 ? Math.PI / 2 : -Math.PI / 2); c.fillText(String(n), 0, 9); c.restore(); } }
  }, false);
  T.board = canvas(256, 96, (c, w, h) => {                            // a video board, lit
    const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#141b26"); gr.addColorStop(0.5, "#24344c"); gr.addColorStop(1, "#17202e");
    c.fillStyle = gr; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(255,255,255,0.05)"; for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 1, h);   // (dark: no artwork)
    c.fillStyle = "#0d0f12"; c.fillRect(0, 0, w, 5); c.fillRect(0, h - 5, w, 5);
  }, false);
  T.flag = canvas(64, 40, (c, w, h) => {                              // the flags on the old wall's parapet
    for (let k = 0; k < 13; k++) { c.fillStyle = k % 2 ? "#f2f2f2" : "#b22234"; c.fillRect(0, (k * h) / 13, w, h / 13 + 1); }
    c.fillStyle = "#3c3b6e"; c.fillRect(0, 0, w * 0.42, h * 0.54);
  }, false);

  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, vertexColors: true, side: THREE.DoubleSide, ...o });
  const MAT = {
    stone: std({ map: T.stone, color: 0xffffff }),
    base: std({ map: T.base }), pavBase: std({ map: T.pavBase }), frieze: std({ map: T.frieze }), ring: std({ map: T.ring }),
    tile: std({ map: T.tile, roughness: 0.75 }),
    plain: std({ color: 0xd6d1c6 }),                                  // smooth stone (cornices, columns' abaci)
    shadow: std({ color: 0x77726a }),                                 // the colonnades' and porticos' back walls, in shade
    glassE: std({ map: T.glassE, roughness: 0.25, metalness: 0.15 }), glassIn: std({ map: T.glassIn, roughness: 0.3, metalness: 0.1 }),
    glassS: std({ map: T.glassS, roughness: 0.25, metalness: 0.15, emissive: 0xffffff, emissiveMap: T.glassS, emissiveIntensity: 0.12 }),
    soffit: std({ map: T.soffit, roughness: 0.6, emissive: 0xffffff, emissiveMap: T.soffit, emissiveIntensity: 0.16 }),
    fascia: std({ map: T.fascia, roughness: 0.32, metalness: 0.15, emissive: 0xffffff, emissiveMap: T.fascia, emissiveIntensity: 0.08 }),
    metal: std({ color: 0x7c8084, roughness: 0.5, metalness: 0.2 }), white: std({ color: 0xe9ebed, roughness: 0.5 }),
    roofE: std({ color: 0xd9dbdc, roughness: 0.8 }), dark: std({ color: 0x2c2f33 }), front: std({ color: 0x646972, roughness: 0.7 }), terrace: std({ map: T.terrace }),
    seats: std({ map: T.seats }), deck: std({ map: T.deck }), grass: std({ map: T.grass, roughness: 1 }),
    field: std({ map: T.field, roughness: 1 }), yellow: std({ color: 0xf0cf2e, roughness: 0.5 }), board: std({ map: T.board, emissive: 0xffffff, emissiveMap: T.board, emissiveIntensity: 0.55 }),
  };

  Object.assign(MAT, {
    ledge: std({ map: T.ledge }), name: std({ map: T.name }), glassW: std({ map: T.glassW, roughness: 0.35, metalness: 0.1 }),
    aisle: std({ color: 0xb5a98d, roughness: 0.95 }), seat: MAT.seats, paving: std({ map: T.paving }), drive: std({ color: 0x8b8a86 }),
    hedge: std({ color: 0x46632f, roughness: 1 }), roofD: std({ color: 0x4d5053, roughness: 0.9 }), ramp: std({ map: T.paving, color: 0xfff0dc }),
  }); delete MAT.seat;

  // ---- the geometry, gathered by material into one mesh each ----
  const B = {};
  const batch = (k) => B[k] || (B[k] = { p: [], t: [], c: [], i: [] });
  // a grid of quads: P[i][j] = [u, y, v], U[i][j] = [s, t] (texture), shade S (number or function (i, j))
  const grid = (k, P, U, S = 1) => {
    const b = batch(k), o = b.p.length / 3, nj = P[0].length;
    P.forEach((row, i) => row.forEach((q, j) => {
      b.p.push(q[0], q[1], q[2]); b.t.push(U[i][j][0], U[i][j][1]);
      const s = typeof S === "function" ? S(i, j) : S; b.c.push(s, s, s);
    }));
    for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < nj - 1; j++) {
      const a = o + i * nj + j; b.i.push(a, a + nj, a + 1, a + 1, a + nj, a + nj + 1);
    }
  };
  const quad = (k, a, b, c, d, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], s = 1) => grid(k, [[a, b], [d, c]], [[uv[0], uv[1]], [uv[3], uv[2]]], s);
  // a wall along the polyline pts ([u, v]) from y0 to y1 (numbers or functions of the point's index); texture u in
  // meters / tw from u0, v from (y - vy0) / th
  const wall = (k, pts, y0, y1, tw, th, { u0 = 0, vy0 = 0, s0 = 1, s1 = 1, closed = false } = {}) => {
    const q = closed ? [...pts, pts[0]] : pts, Y0 = typeof y0 === "function" ? y0 : () => y0, Y1 = typeof y1 === "function" ? y1 : () => y1;
    let acc = u0;
    const bot = [], top = [], ub = [], ut = [];
    q.forEach(([u, v], i) => {
      if (i) acc += Math.hypot(u - q[i - 1][0], v - q[i - 1][1]);
      const a = Y0(i), b = Y1(i);
      bot.push([u, a, v]); top.push([u, b, v]); ub.push([acc / tw, (a - vy0) / th]); ut.push([acc / tw, (b - vy0) / th]);
    });
    grid(k, [bot, top], [ub, ut], (i) => (i ? s1 : s0));
  };
  const box = (k, u0, u1, y0, y1, v0, v1, tile = 4, sTop = 1, sSide = 0.92, sBot = 0.55) => {
    const P = (a, b, c) => [a, b, c];
    const f = (pts, uvA, uvB, s) => quad(k, ...pts, [[0, 0], [uvA, 0], [uvA, uvB], [0, uvB]], s);
    const du = (u1 - u0) / tile, dy = (y1 - y0) / tile, dv = (v1 - v0) / tile;
    f([P(u0, y1, v0), P(u1, y1, v0), P(u1, y1, v1), P(u0, y1, v1)], du, dv, sTop);
    f([P(u0, y0, v0), P(u1, y0, v0), P(u1, y0, v1), P(u0, y0, v1)], du, dv, sBot);
    f([P(u0, y0, v0), P(u1, y0, v0), P(u1, y1, v0), P(u0, y1, v0)], du, dy, sSide);
    f([P(u0, y0, v1), P(u1, y0, v1), P(u1, y1, v1), P(u0, y1, v1)], du, dy, sSide);
    f([P(u0, y0, v0), P(u0, y0, v1), P(u0, y1, v1), P(u0, y1, v0)], dv, dy, sSide);
    f([P(u1, y0, v0), P(u1, y0, v1), P(u1, y1, v1), P(u1, y1, v0)], dv, dy, sSide);
  };
  // a flat polygon at height y (with holes), texture in meters / tile
  const flat = (k, outer, holes, y, tile, s = 1) => {
    const b = batch(k), o = b.p.length / 3, all = [outer, ...holes].flat();
    const tris = THREE.ShapeUtils.triangulateShape(outer.map(([u, v]) => new THREE.Vector2(u, v)), holes.map((h) => h.map(([u, v]) => new THREE.Vector2(u, v))));
    all.forEach(([u, v]) => { b.p.push(u, typeof y === "function" ? y(v) : y, v); b.t.push(u / tile, v / tile); b.c.push(s, s, s); });
    tris.forEach(([a, c, d]) => b.i.push(o + a, o + c, o + d));
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const rayHit = (pu, pv, du, dv, poly) => {                         // distance along a ray to a closed polygon
    let best = Infinity;
    for (let i = 0; i < poly.length; i++) {
      const [au, av] = poly[i], [bu, bv] = poly[(i + 1) % poly.length], eu = bu - au, ev = bv - av, den = du * ev - dv * eu;
      if (Math.abs(den) < 1e-9) continue;
      const t = ((au - pu) * ev - (av - pv) * eu) / den, s = ((au - pu) * dv - (av - pv) * du) / den;
      if (t > 0.01 && s >= 0 && s <= 1 && t < best) best = t;
    }
    return best;
  };

  // ======== the colonnades and their pavilions (sg = -1 west, +1 east) ========
  const TREES = [];                                                   // [u, y, v, height, 1 for a clipped round one]
  const columns = [], flags = [];                                     // [u, v] of each column and each flagpole
  const BAY = (2 * COL.half) / ORDER.bays;
  for (const sg of [-1, 1]) {
    const U = (u) => sg * u, lo = (a, b) => [Math.min(U(a), U(b)), Math.max(U(a), U(b))];
    // the base: its outer face (windows in each bay), the band and plinth as boxes, the stone elsewhere
    wall("base", [[U(COL.outer), -COL.half], [U(COL.outer), COL.half]], 0, DECK, BAY, DECK);
    { const [a, b] = lo(COL.outer + 0.03, COL.outer + 0.5); box("plain", a, b, 12.7, 13.5, -COL.half, COL.half, 4, 1, 0.97); }
    { // the ledge along its foot, 4.1 m high and 3.5 m deep (LiDAR), with doors and small windows, and hedges before it
      const [a, b] = lo(COL.outer + 0.02, COL.outer + 3.5), f = U(COL.outer + 3.52);
      box("plain", a, b, 0, 4.1, -COL.half + 0.02, COL.half - 0.02, 4, 1.04, 0.9);
      wall("ledge", [[f, -COL.half + 0.02], [f, COL.half - 0.02]], 0, 4.1, 7.9, 4.1);
      for (let k = 0; k < 5; k++) { const [h0, h1] = lo(COL.outer + 4, COL.outer + 4.9), v = -COL.half + 3 + k * 15.8; box("hedge", h0, h1, 0, 0.9, v, v + 11, 4, 1.1, 0.85); }
    }
    // the stylobate and the colonnade's floor
    { const [a, b] = lo(COL.inner, COL.outer + 0.3); box("plain", a, b, DECK, STY, -COL.half, COL.half, 4, 0.95, 0.9); }
    // the back wall (toward the bowl) and the dark recess behind the columns
    { const [a, b] = lo(COL.inner, COL.inner + 1.2); box("stone", a, b, STY, ORDER.top, -COL.half, COL.half, 4.8, 1, 0.9); }
    wall("shadow", [[U(COL.inner + 1.25), -COL.half], [U(COL.inner + 1.25), COL.half]], STY, ORDER.top, 4, 4);
    // the entablature: its block, its face (architrave and frieze), the cornice and the blocking course
    { const [a, b] = lo(COL.inner, COL.outer - 0.3); box("plain", a, b, ORDER.top, ORDER.frieze, -COL.half, COL.half, 4, 1, 0.9, 0.42); }
    wall("frieze", [[U(COL.outer - 0.28), -COL.half], [U(COL.outer - 0.28), COL.half]], ORDER.top, ORDER.frieze, BAY, ORDER.frieze - ORDER.top, { vy0: ORDER.top });
    { const [a, b] = lo(COL.inner - 0.4, COL.outer + 0.5); box("plain", a, b, ORDER.frieze, ORDER.cornice, -COL.half, COL.half, 4, 1, 1.0, 0.5); }
    { const [a, b] = lo(COL.inner, COL.outer); box("plain", a, b, ORDER.cornice, ORDER.roof, -COL.half, COL.half, 4, 0.95, 0.95); }
    { const [a, b] = lo(COL.inner + 0.9, COL.outer - 0.9), [p, q] = lo(COL.inner + 4.1, COL.inner + 5.6);   // the dark roof, its skylights
      box("roofD", a, b, ORDER.roof, ORDER.roof + 0.12, -COL.half + 0.8, COL.half - 0.8, 4, 1, 0.9);
      for (let k = 0; k < 8; k++) box("glassW", p, q, ORDER.roof + 0.12, ORDER.roof + 0.5, -36.5 + k * 9.3, -36.5 + k * 9.3 + 7.4, 6, 0.95, 0.8); }
    // the double row of columns
    for (let k = 0; k < ORDER.bays; k++) {
      const v = -COL.half + BAY * (k + 0.5);
      columns.push([U(COL.outer - 1.25), v], [U(COL.inner + 4.6), v]);
    }
    // the pavilions
    for (const sv of [-1, 1]) {
      const V = (v) => sv * v, [v0, v1] = [Math.min(V(PAV.v0), V(PAV.v1)), Math.max(V(PAV.v0), V(PAV.v1))];
      const [a, b] = lo(COL.outer, PAV.outer), [ia, ib] = lo(PAV.inner, PAV.outer), vm = (v0 + v1) / 2;
      // its base projects from the colonnade's: a face with a window and a door on each side
      box("stone", a, b, 0, DECK, v0, v1, 4.8, 1, 0.92);
      wall("pavBase", [[U(PAV.outer + 0.01), V(PAV.v0)], [U(PAV.outer + 0.01), V(PAV.v1)]], 0, DECK, PAV.v1 - PAV.v0, DECK);
      wall("pavBase", [[U(COL.outer), V(sv > 0 ? PAV.v1 : PAV.v1) + sv * 0.01], [U(PAV.outer), V(PAV.v1) + sv * 0.01]], 0, DECK, PAV.v1 - PAV.v0, DECK, { u0: -1.5 });
      { const [c0, c1] = lo(COL.outer, PAV.outer + 0.5); box("plain", c0, c1, 12.7, DECK, v0 - 0.4, v1 + 0.4, 4, 1, 0.97); }
      box("plain", ia, ib + (sg > 0 ? 0.3 : 0), DECK, STY, v0, v1, 4, 0.95, 0.9);
      // the portico: 4 columns on each face (12 in all), the ceiling, the entablature, cornice, pediments and the roof
      const cu = [PAV.inner + 1.2, PAV.inner + 6.2, PAV.outer - 6.2, PAV.outer - 1.2], cv = [PAV.v0 + 1.2, PAV.v0 + 5.6, PAV.v1 - 5.6, PAV.v1 - 1.2];
      for (const u of cu) for (const v of cv) if (u === cu[0] || u === cu[3] || v === cv[0] || v === cv[3]) columns.push([U(u), V(v)]);
      box("plain", ia, ib, ORDER.top, ORDER.frieze, v0, v1, 4, 1, 0.9, 0.42);
      for (const [p, q] of [[[ia, v0 - 0.01], [ib, v0 - 0.01]], [[ib, v1 + 0.01], [ia, v1 + 0.01]], [[ia - 0.01, v1], [ia - 0.01, v0]], [[ib + 0.01, v0], [ib + 0.01, v1]]])
        wall("frieze", [p, q], ORDER.top, ORDER.frieze, BAY * 1.2, ORDER.frieze - ORDER.top, { vy0: ORDER.top });
      box("plain", ia - 0.5, ib + 0.5, ORDER.frieze, ORDER.cornice, v0 - 0.5, v1 + 0.5, 4, 1, 1, 0.5);
      // the gable: ridge along u at the pavilion's middle, pediments at both ends
      const e0 = v0 - 0.6, e1 = v1 + 0.6, ry = ORDER.ridge;
      for (const [uu, s] of [[ia - 0.4, 1], [ib + 0.4, 1]]) {
        quad("plain", [uu, ORDER.cornice, e0], [uu, ORDER.cornice, e1], [uu, ry, vm], [uu, ry, vm], undefined, 0.95 * s);   // the pediment
      }
      quad("tile", [ia - 0.7, ORDER.cornice, e0], [ib + 0.7, ORDER.cornice, e0], [ib + 0.7, ry + 0.15, vm], [ia - 0.7, ry + 0.15, vm], [[0, 0], [(ib - ia) / 3, 0], [(ib - ia) / 3, 3], [0, 3]], 0.95);
      quad("tile", [ia - 0.7, ORDER.cornice, e1], [ib + 0.7, ORDER.cornice, e1], [ib + 0.7, ry + 0.15, vm], [ia - 0.7, ry + 0.15, vm], [[0, 0], [(ib - ia) / 3, 0], [(ib - ia) / 3, 3], [0, 3]], 0.85);
      box("plain", ia - 0.7, ib + 0.7, ry, ry + 0.4, vm - 0.3, vm + 0.3, 2);                       // the ridge
      for (const uu of [ia - 0.6, ib + 0.6]) {                         // acroteria at the apex and the corners
        box("plain", uu - 0.35, uu + 0.35, ry, ry + 1.3, vm - 0.5, vm + 0.5, 2);
        for (const vv of [e0 + 0.4, e1 - 0.4]) box("plain", uu - 0.3, uu + 0.3, ORDER.cornice, ORDER.cornice + 0.9, vv - 0.3, vv + 0.3, 2);
      }
    }
  }

  // ======== the podium: the old south wall, the north plaza's walls, the decks, the lawn and its bank ========
  const OUT = podium(0);
  {
    const ring = curve(mirrorU(RING_PTS), 3);
    wall("ring", ring, 0, DECK, 18, DECK, { u0: 4 });
    // its tall piers, each with a cap, and the entrance block at the south end with the name over it
    for (const [pu, pv] of PIERS) {
      const l = Math.hypot(pu / 1.4, pv), nu = pu / 1.4 / l, nv = pv / l, tu = nv, tv = -nu;
      const slab = (k, hw, d0, d1, y0, y1, sd) => {
        const c = [[-hw, d0], [hw, d0], [hw, d1], [-hw, d1]].map(([a, d]) => [pu + tu * a + nu * d, pv + tv * a + nv * d]);
        c.forEach((p, i) => wall(k, [p, c[(i + 1) % 4]], y0, y1, 4.8, 4.8, { s0: sd, s1: sd })); flat(k, c, [], y1, 4.8, 1.05);
      };
      slab("stone", 2.5, -1.6, 1.1, 0, DECK + 2.2, 0.97); slab("plain", 2.8, -1.9, 1.4, DECK + 2.2, DECK + 2.8, 1); slab("stone", 1.7, -1.2, 0.8, DECK + 2.8, DECK + 3.7, 0.95); slab("plain", 1.0, -0.7, 0.3, DECK + 3.7, DECK + 4.5, 1);
    }
    quad("name", [-13, 6.2, 157.35], [13, 6.2, 157.35], [13, 12.65, 157.35], [-13, 12.65, 157.35]);
    box("stone", -13.6, 13.6, 4.6, 12.68, 154, 157.3, 4.8, 1, 0.97);
    const front = curve([[-17.5, 159.4], [-9, 161.3], [0, 162], [9, 161.3], [17.5, 159.4]], 3);
    wall("ledge", [[-17.5, 153.5], ...front, [17.5, 153.5]], 0, 5, 7.9, 5); flat("roofE", [[-17.5, 153.5], ...front, [17.5, 153.5]], [], 5, 8, 1.02);
    box("dark", -4, 4, 0, 3.4, 161, 162.12, 4, 1, 0.8);              // the gate
    // its cornice band and the deck's parapet (with a flag every 12 m)
    const offs = (pts, d) => pts.map(([u, v], i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], du = b[0] - a[0], dv = b[1] - a[1], l = Math.hypot(du, dv) || 1;
      return [u + (dv / l) * d, v - (du / l) * d];
    });
    const out1 = offs(ring, -0.45), in1 = offs(ring, 0.3);
    wall("plain", out1, 12.7, DECK + 0.15, 4, 4, { s0: 0.9, s1: 1 });
    grid("plain", [out1.map(([u, v]) => [u, DECK + 0.15, v]), ring.map(([u, v]) => [u, DECK + 0.15, v])], [out1.map(() => [0, 0]), ring.map(() => [0, 1])], 1);
    wall("plain", ring, DECK, DECK + 1.1, 4, 4);
    wall("plain", in1, DECK, DECK + 1.1, 4, 4, { s0: 0.8, s1: 0.95 });
    grid("plain", [ring.map(([u, v]) => [u, DECK + 1.1, v]), in1.map(([u, v]) => [u, DECK + 1.1, v])], [ring.map(() => [0, 0]), in1.map(() => [0, 1])], 1.05);
    // the rows of the old stand that still step down inside the deck, as low benches
    for (let r = 0; r < 5; r++) {
      const a = offs(ring, 7 + r * 1.25), b = offs(ring, 7.45 + r * 1.25), sl = (q) => q.slice(9, -9);
      wall("deck", sl(a), DECK, DECK + 0.42, 4, 4, { s0: 0.66, s1: 0.76 }); wall("deck", sl(b), DECK, DECK + 0.42, 4, 4, { s0: 0.66, s1: 0.76 });
      grid("deck", [sl(a).map(([u, v]) => [u, DECK + 0.42, v]), sl(b).map(([u, v]) => [u, DECK + 0.42, v])], [sl(a).map(() => [0, 0]), sl(a).map(() => [0, 1])], 0.95);
    }
    for (let i = 2, acc = 0; i < ring.length - 2; i++) {
      acc += Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]);
      if (acc > 12) { acc = 0; flags.push(in1[i]); }
    }
  }
  // the north terrace's walls, west and east, from the pavilions to the bank, their tops following the lawn, with parapets
  for (const [u, s] of [[TERRACE.west, -1], [TERRACE.east, 1]]) {
    const vs = [-PAV.v1, -150, TERRACE.north], at = (d, y) => vs.map((v) => [u + s * d, lawnY(v) + y, v]), uv = (t) => vs.map((v) => [v / 9, t]);
    grid("terrace", [vs.map((v) => [u, 0, v]), at(0, -0.7)], [uv(0), vs.map((v) => [v / 9, (lawnY(v) - 0.7) / DECK])], 1);
    grid("plain", [at(0, -0.7), at(0.4, -0.7), at(0.4, 0.1), at(0.12, 0.1), at(0.12, 1.1), at(-0.4, 1.1), at(-0.4, -0.1)], [0, 0.1, 0.3, 0.4, 0.7, 0.8, 1].map(uv), (i) => [0.7, 0.75, 0.98, 1.02, 1, 1.05, 0.85][i]);
    quad("terrace", [u, 0, TERRACE.north], [u, 0, TERRACE.bank], [u, 0.02, TERRACE.bank], [u, lawnY(TERRACE.north), TERRACE.north], [[0, 0], [3, 0], [3, 0], [0, 0.8]]);
  }
  // the lawn on the garage, falling to the north, cut by the walk and the sunken drive; its bank; the paths and berm
  {
    const at = (l, v) => { const [[a, b], [c, d]] = l; return a + (c - a) * ((v - b) / (d - b)); }, N = TERRACE.north, Bk = TERRACE.bank;
    const sl = SLOT.l, sr = SLOT.r, sw = SLOT.walk, sEnd = Math.max(sl[0][1], sr[0][1]), cut = (f) => PLAZA.filter(f);
    const sideY = (u, v) => [u, lawnY(v), v];
    flat("grass", [[TERRACE.west, PLAZA[0][1]], ...cut(([u]) => u < sw[0][0] - 1), [sw[0][0], sw[0][1]], [at(sw, N), N], [TERRACE.west, N]], [], lawnY, 20);
    flat("ramp", [[sw[0][0], sw[0][1]], [sl[0][0] - 0.6, sEnd], [at(sl, N) - 0.6, N], [at(sw, N), N]], [], (v) => lawnY(v) + 0.03, 12);
    flat("grass", [[sr[0][0] + 0.6, sEnd], ...cut(([u]) => u > sr[0][0] + 1), [TERRACE.east, PLAZA[PLAZA.length - 1][1]], [TERRACE.east, N], [at(sr, N) + 0.6, N]], [], lawnY, 20);
    const dy = (v) => 7.8 - 0.6 * ((sEnd - v) / (sEnd - N));
    flat("drive", [[sl[0][0], sEnd], [sr[0][0], sEnd], [at(sr, N), N], [at(sl, N), N]], [], dy, 12);
    for (const [q, w] of [[sl, -0.6], [sr, 0.6]]) {
      const a = [q[0][0], sEnd], b = [at(q, N), N], a2 = [a[0] + w, a[1]], b2 = [b[0] + w, b[1]];
      quad("terrace", [a[0], dy(sEnd), a[1]], [b[0], dy(N), b[1]], [b[0], lawnY(N) + 0.9, b[1]], [a[0], DECK + 0.9, a[1]], [[0, 0], [10, 0], [10, 0.4], [0, 0.4]], 0.85);
      quad("plain", [a[0], DECK + 0.9, a[1]], [b[0], lawnY(N) + 0.9, b[1]], [b2[0], lawnY(N) + 0.9, b2[1]], [a2[0], DECK + 0.9, a2[1]]);
      quad("plain", [a2[0], DECK - 0.2, a2[1]], [b2[0], lawnY(N) - 0.2, b2[1]], [b2[0], lawnY(N) + 0.9, b2[1]], [a2[0], DECK + 0.9, a2[1]], undefined, 0.9);
    }
    quad("dark", [sl[0][0], dy(sEnd), sEnd], [sr[0][0], dy(sEnd), sEnd], [sr[0][0], DECK - 0.32, sEnd + 0.03], [sl[0][0], DECK - 0.32, sEnd + 0.03], undefined, 0.5);   // where it goes in under the plaza
    box("plain", sl[0][0] - 0.6, sr[0][0] + 0.6, DECK - 0.3, DECK + 0.9, sEnd, sEnd + 0.5, 4);
    const bank = (k, u0, u1, y0) => grid(k, [[[u0, y0, N], [u1, y0, N]], [[u0, 0.03, Bk], [u1, 0.03, Bk]]], [[[u0 / 20, 0], [u1 / 20, 0]], [[u0 / 20, 1.3], [u1 / 20, 1.3]]], 0.95);
    bank("grass", TERRACE.west, at(sw, N), lawnY(N)); bank("ramp", at(sw, N), at(sl, N), lawnY(N)); bank("drive", at(sl, N), at(sr, N), dy(N)); bank("grass", at(sr, N), TERRACE.east, lawnY(N));
    for (const q of [sl, sr]) quad("terrace", [at(q, N), dy(N) - 0.1, N], [at(q, N), lawnY(N) + 0.9, N], [at(q, N), 0.03, Bk], [at(q, N), 0.02, Bk], undefined, 0.85);
    for (const p of PATHS) { const c = curve(p, 3), n = c.map((_, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * 1.6, (b[0] - a[0]) / l * 1.6]; });
      const o = p === PATHS[0] ? 0.05 : 0.09;
      grid("ramp", [1, -1].map((s) => c.map(([u, v], i) => { const y = sideY(u + n[i][0] * s, v + n[i][1] * s); y[1] += o; return y; })), [c.map(() => [0, 0]), c.map(() => [0, 1])], 1); }
    // the grass berm behind the north stand, a hedge along its top
    const M = 20, bo = curve([[-52, -136.5], [-40, -146], [-20, -149.5], [6, -150], [32, -146], [54, -136], [66, -122]], 6), bi = bo.map((_, i) => { const t = i / (bo.length - 1); return [lerp(-50, 62, t), lerp(-136.2, -136.2, t) + 14 * Math.max(0, t - 0.8) * 5 * 0.8]; });
    grid("grass", [bo.map(([u, v]) => [u, DECK + 0.02, v]), bi.map(([u, v], i) => [u, DECK + 0.02 + 3.7 * Math.sin(Math.PI * Math.min(1, Math.max(0, i / (bo.length - 1)))) ** 0.5, v])], [bo.map(([u]) => [u / 20, 0]), bi.map(([u]) => [u / 20, 0.6])], 0.9);
    grid("grass", [bi.map(([u, v], i) => [u, DECK + 0.02 + 3.7 * Math.sin(Math.PI * i / (bo.length - 1)) ** 0.5, v]), bi.map(([u, v]) => [u, DECK, v + 0.3])], [bi.map(() => [0, 0]), bi.map(() => [0, 0.2])], 0.7);
    for (let i = 3; i < bi.length - 3; i++) { const a = bi[i], b = bi[i + 1], y = DECK + 3.2; box("hedge", Math.min(a[0], b[0]), Math.max(a[0], b[0]) + 0.2, y, y + 1.6 + 0.3 * rnd(), Math.min(a[1], b[1]) - 1.7, Math.max(a[1], b[1]) - 0.3, 4, 1.15, 0.85); }
    for (let k = 0; k < 8; k++) {                                      // the planters down the middle of the drive
      const t = 0.12 + k * 0.105, u = lerp((sl[0][0] + sr[0][0]) / 2, (at(sl, N) + at(sr, N)) / 2, t), v = lerp(sEnd, N, t);
      box("plain", u - 0.9, u + 0.9, dy(v) - 0.2, dy(v) + 0.6, v - 1.6, v + 1.6, 4); TREES.push([u, dy(v) + 0.4, v, 3, 0]);
    }
    // the planting beds west of the terrace's wall, stepping down to the south, each hedged
    BEDS.forEach(([u0, v0, u1, v1a, y, kind], k) => {
      const w = u0 - 4, vs = k ? (BEDS[k - 1][3] + v0) / 2 : v0 - 2.5, ve = k < BEDS.length - 1 ? (v1a + BEDS[k + 1][1]) / 2 : v1a + 2, v1 = Math.min(v1a, ve - 0.6);
      box("stone", w, TERRACE.west - 0.05, 0, y, vs, ve, 4.8, 0, 0.92); quad("paving", [w, y + 0.03, vs], [TERRACE.west - 0.05, y + 0.03, vs], [TERRACE.west - 0.05, y + 0.03, ve], [w, y + 0.03, ve], [[0, 0], [3, 0], [3, 2], [0, 2]]);
      box("plain", u0 - 0.5, u1 + 1.5, y, y + 0.55, ve - 0.45, ve - 0.05, 4);
      if (kind === 2) { box("plain", u0 + 3, u1 - 3, y, y + 0.5, v0 + 2, v0 + 3, 4); return; }
      quad("grass", [u0, y + 0.08, v0], [u1, y + 0.08, v0], [u1, y + 0.08, v1], [u0, y + 0.08, v1], [[0, 0], [1, 0], [1, 0.8], [0, 0.8]]);
      for (const [a, b, c, d] of [[u0, u1, v0, v0 + 1], [u0, u1, v1 - 1, v1], [u0, u0 + 1, v0 + 1, v1 - 1], [u1 - 1, u1, v0 + 1, v1 - 1]]) box("hedge", a, b, y, y + 1.1, c, d, 4, 1.15, 0.85);
      if (kind === 1) TREES.push([(u0 + u1) / 2, y, (v0 + v1) / 2, 5.5, 0]);
    });
    for (const [u, v] of ROUND_TREES) if (v < PLAZA[0][1]) TREES.push([u, lawnY(v), v, 5.2, 1]);
    for (const [u, v] of SMALL_TREES) TREES.push([u, lawnY(v), v, 4.2, 1]);
    for (const [u, v, h] of LAWN_TREES) TREES.push([u, lawnY(v), v, h, 0]);
    for (const [u, v, h] of FOOT_TREES) TREES.push([u, 0, v, h * 1.25, 0]);
    // the promenade round the south and east, its planters and lawn strips
    const ring = curve(mirrorU(RING_PTS), 4).filter(([u, v]) => v > 60 || u > 0).map(([u, v]) => [u * 0.99, v * 0.99]);
    flat("paving", [...APRON, [98, -53], [98, 54], ...ring.reverse().slice(1)], [], 0.05, 12);
    for (const q of PLANTERS) { flat("grass", q, [], 0.12, 20, 0.95); }
  }

  // ======== the east building (the glass band round the east side and the south end) ========
  const band = curve(BAND_PTS, 2.5);
  const bandN = band.map((p, i) => {                                  // the inward normal (toward the field)
    const a = band[Math.max(0, i - 1)], b = band[Math.min(band.length - 1, i + 1)], du = b[0] - a[0], dv = b[1] - a[1], l = Math.hypot(du, dv) || 1;
    return [-dv / l, du / l];
  });
  const footY = (i) => { const [u, v] = band[i], t = v < 95 ? 0 : u > 40 ? Math.min(1, (v - 95) / 14) : 1; return DECK + 3.8 * t * t * (3 - 2 * t); };   // its foot, raised at the south
  const legs = [];
  const bandIn = band.map(([u, v, w], i) => [u + bandN[i][0] * w, v + bandN[i][1] * w]);
  {
    // the outer face: glass storeys from the deck, bulging out by 1.5 m at mid-height, a white roof edge
    const rows = [[DECK, -1.6], [DECK + 4.4, -0.6], [DECK + 8.8, 0], [DECK + 13.2, 0.25], [DECK + 17.6, 0], [DECK + 22, -0.5], [null, -1.0]];
    const P = [], U = [];
    let acc = 0;
    band.forEach(([u, v, , r], i) => { if (i) acc += Math.hypot(u - band[i - 1][0], v - band[i - 1][1]); band[i].acc = acc; });
    rows.forEach(([y, off]) => {
      P.push(band.map(([u, v, , r], i) => { const yy = y === null ? r - 1.3 : Math.max(footY(i), Math.min(y, r - 1.3)); return [u - bandN[i][0] * off, yy, v - bandN[i][1] * off]; }));
      U.push(band.map(([u, v, , r], i) => [band[i].acc / 6, ((y === null ? r - 1.3 : Math.max(footY(i), Math.min(y, r - 1.3))) - DECK) / 4.4]));
    });
    grid("glassE", P, U, (i) => 0.92 + i * 0.03);
    // its underside at the south, where it stands clear on leaning struts
    grid("roofE", [P[0], bandIn.map(([u, v], i) => [u, footY(i), v])], [band.map((_, i) => [i / 3, 0]), band.map((_, i) => [i / 3, 1])], 0.6);
    band.forEach(([u, v, w], i) => {
      if (v < 100 || i % 3) return;
      const n = bandN[i], y0 = Math.abs(u) < 42 ? 0.7 : DECK, foot = [u + n[0] * w * 0.35, y0, v + n[1] * w * 0.35], t = [-n[1], n[0]];
      for (const d of [-2.6, 2.6]) legs.push([foot, [u + n[0] * 1.6 + t[0] * d, footY(i) + 0.1, v + n[1] * 1.6 + t[1] * d]]);
    });
    // the paler box behind the prow at its south-west end, the video board on its inner face
    box("glassW", -42, -3, 19, 35.7, 112.4, 119.6, 6, 1, 1); box("roofE", -42.3, -2.7, 35.6, 36, 112.1, 119.9, 4, 1, 1);
    // the low white wedge under the prow: a walk's sloping parapet
    const wg = [[-47, 125.5, 6.8], [-34, 131.4, 5], [-20, 134.6, 3.4], [-4, 136.4, 2.2], [12, 136, 1.3]];
    for (const d of [0, -4]) grid("roofE", [wg.map(([u, v]) => [u, DECK - 1.2, v + d]), wg.map(([u, v, h]) => [u, DECK + h, v + d])], [wg.map(([u]) => [u / 4, 0]), wg.map(([u, , h]) => [u / 4, h / 4])], (i) => 0.9 + 0.12 * i);
    grid("deck", [wg.map(([u, v, h]) => [u, DECK + Math.max(0.2, h - 1.1), v]), wg.map(([u, v, h]) => [u, DECK + Math.max(0.2, h - 1.1), v - 4])], [wg.map(([u]) => [u / 12, 0]), wg.map(([u]) => [u / 12, 0.3])], 1);
    grid("roofE", [wg.map(([u, v]) => [u, DECK - 1.2, v]), wg.map(([u, v]) => [u, DECK - 1.2, v - 4])], [wg.map(([u]) => [u / 4, 0]), wg.map(([u]) => [u / 4, 1])], 0.5);
    quad("roofE", [-47, DECK - 1.2, 125.5], [-47, DECK - 1.2, 121.5], [-47, DECK + 6.8, 121.5], [-47, DECK + 6.8, 125.5], undefined, 0.95);
    // the roof edge and the roof
    wall("roofE", band.map(([u, v], i) => [u + bandN[i][0] * 1.0, v + bandN[i][1] * 1.0]), (i) => band[i][3] - 1.3, (i) => band[i][3], 4, 4, { s0: 1, s1: 1.05 });
    grid("roofE", [band.map(([u, v, , r], i) => [u + bandN[i][0] * 1.0, r, v + bandN[i][1] * 1.0]), bandIn.map(([u, v], i) => [u, band[i][3], v])],
      [band.map((_, i) => [band[i].acc / 8, 0]), band.map((_, i) => [band[i].acc / 8, 1])], 1.0);
    // the inner face, toward the field: the suites' dark glass from the bowl's floor to the roof
    wall("glassIn", bandIn, 0, (i) => band[i][3], 6, 4.4, { s0: 0.7, s1: 1 });
    // its ends
    for (const i of [0, band.length - 1]) quad("glassE", [band[i][0], DECK, band[i][1]], [bandIn[i][0], DECK, bandIn[i][1]], [bandIn[i][0], band[i][3], bandIn[i][1]], [band[i][0], band[i][3], band[i][1]], [[0, 0], [2, 0], [2, 4], [0, 4]], 0.85);
    // rooftop plant, and the floodlight gantries along the inner edge on the east side
    for (let i = 4; i < band.length - 4; i += 2) {
      const [u, v, w, r] = band[i], q = 0.3 + 0.3 * rnd(), m = [u + bandN[i][0] * w * q, v + bandN[i][1] * w * q], x = rnd();
      if (x < 0.34) { const a = 0.7 + rnd() * 1.1, b = 0.7 + rnd() * 1; box(rnd() < 0.3 ? "metal" : "roofE", m[0] - a, m[0] + a, r - 0.15, r + 0.7 + rnd() * 0.9, m[1] - b, m[1] + b, 4, 1.02, 0.82); }
      else if (x < 0.8) box("metal", m[0] - 0.3, m[0] + 0.3, r - 0.15, r + 0.7, m[1] - 0.3, m[1] + 0.3, 4, 1.1, 0.8);   // a vent
      if (i % 6 === 0) grid("metal", [[u + bandN[i][0] * 1.4, v + bandN[i][1] * 1.4], [bandIn[i][0], bandIn[i][1]]].map(([a, c]) => [[a, r + 0.05, c], [a, r + 0.05, c + 0.18]]), [[[0, 0], [0, 1]], [[1, 0], [1, 1]]], 1.2);   // a roof seam
    }
    // the floodlight rack along the inner edge: posts, two rails and a close row of lamps, and a taller rack at midfield
    const rack = band.map((b, i) => [bandIn[i][0] - bandN[i][0] * 1.2, b[3], bandIn[i][1] - bandN[i][1] * 1.2]).filter((_, i) => Math.abs(band[i][1]) < 84 && band[i][0] > 50);
    for (const [y, h] of [[1.9, 0.16], [3.2, 0.16]]) grid("white", [rack.map(([u, r, v]) => [u, r + y, v]), rack.map(([u, r, v]) => [u, r + y + h, v])], [rack.map(() => [0, 0]), rack.map(() => [0, 1])], 1);
    rack.forEach(([u, r, v], i) => {
      box("white", u - 0.1, u + 0.1, r, r + 3.4, v - 0.1, v + 0.1, 2);
      if (i < rack.length - 1) for (const d of [0.6, 1.85]) for (const y of [2.1, 3.4]) box("metal", u - 0.75, u - 0.1, r + y, r + y + 0.6, v + d - 0.35, v + d + 0.35, 2, 1.25, 1.1);
    });
    for (const y of [40.5, 42.7, 44.9, 46.8]) box("white", 69.5, 71.5, y, y + 0.2, -11.5, -4.5, 2);
    for (const u of [69.6, 71.4]) for (const v of [-11.3, -8, -4.7]) box("white", u - 0.12, u + 0.12, 39.9, 47, v - 0.12, v + 0.12, 2);
  }

  // ======== the west grandstand: the saucer ========
  const sauc = curve(mirrorV(SAUCER_PTS), 1);
  const outerU = (v) => {                                             // its outer edge as a function of v
    const a = Math.max(-120, Math.min(120, v));
    for (let i = 1; i < sauc.length; i++) if (sauc[i][1] >= a) { const p = sauc[i - 1], q = sauc[i], t = (a - p[1]) / (q[1] - p[1] || 1); return lerp(p[0], q[0], t); }
    return sauc[sauc.length - 1][0];
  };
  const SV = [];                                                      // its stations, every 2 m, finer toward the tips
  for (let v = -SAUCER_TIP; v <= SAUCER_TIP + 0.01; v += Math.abs(v) > 100 ? 1 : 2) SV.push(v);
  const S = SV.map((v) => {
    const uo = outerU(v), uf = Math.max(uo + 0.4, frontU(v)), len = uf - uo;
    const ub = uo + Math.min(10, len * 0.5);                          // the top row
    const ug = uo + Math.min(20, len * 0.7);                          // where the glass meets the soffit
    const yf = Math.min(frontY(v), BACK - 0.5);
    const seatY = (u) => lerp(yf, BACK, (uf - u) / (uf - ub || 1));
    // the soffit runs straight from the fascia's foot down to the glass, but stays clear of the colonnade and the pavilions
    const u0 = uo + 0.7, av = Math.abs(v);
    const clear = (uObs, yObs) => SOFFIT + ((yObs - SOFFIT) * (ug - u0)) / (uObs - u0);
    const wc = Math.max(0, Math.min(1, (COL.half + 2 - av) / 3)), wp = Math.max(0, Math.min(1, (PAV.v1 + 2.5 - av) / 3)) * (1 - wc);
    let yg = Math.min(seatY(ug) - 5.4, 33);
    if (wc > 0) yg = Math.max(yg, lerp(yg, clear(-COL.inner, ORDER.roof + 0.6), wc));
    if (wp > 0) yg = Math.max(yg, lerp(yg, clear(-PAV.inner + 0.5, ORDER.ridge + 1.6), wp));
    const uFoot = ug + Math.min(6, (uf - ug) * 0.5);
    return { v, uo, uf, ub, ug, yf, yg, uFoot, seatY, len };
  });
  {
    // the seats, front to the top row
    const ROWS = 44, T2 = S.filter((_, i) => i % 2 === 0 || i === S.length - 1), sp = (s, f) => { const u = lerp(s.uf, s.ub, f); return [u, s.seatY(u), s.v]; };
    const step = (k, a, b, f0, f1, t, lift, sh) => {                  // one row between two stations: its riser and tread
      const p = [a, b].map((s) => { const A = sp(s, f0), C = sp(s, f1); return [[A[0] + lift, A[1], s.v], [A[0] + lift, C[1] + lift, s.v], [C[0] + lift, C[1] + lift, s.v]]; });
      quad(k, p[0][0], p[1][0], p[1][1], p[0][1], [[a.v / 4, 0], [b.v / 4, 0], [b.v / 4, 0.42], [a.v / 4, 0.42]], sh); quad(k, p[0][1], p[1][1], p[1][2], p[0][2], [[a.v / 4, 0.42], [b.v / 4, 0.42], [b.v / 4, 1], [a.v / 4, 1]], sh);
    };
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < T2.length - 1; i++) step("seats", T2[i], T2[i + 1], j / ROWS, (j + 1) / ROWS, 0, 0, 0.88 + 0.12 * (j / ROWS));
    const st = (v) => S.reduce((a, s) => (Math.abs(s.v - v) < Math.abs(a.v - v) ? s : a));
    for (let v = -108; v <= 108; v += 12) {                            // the aisles, and a vomitory beside each at the cross-aisle
      const a = st(v), b = { ...a, v: a.v + 1.3 };
      for (let j = 0; j < ROWS; j++) step("aisle", a, b, j / ROWS, (j + 1) / ROWS, 0, 0.07, j % 2 ? 0.94 : 1);
      if (Math.abs(v) < 100 && a.len > 20) { const q = sp(a, 0.34); box("aisle", q[0] - 2.6, q[0] + 0.6, q[1] - 0.4, q[1] + 2.6, a.v + 1.5, a.v + 4.7, 4, 1.05, 0.95); box("dark", q[0] + 0.5, q[0] + 0.68, q[1] - 0.2, q[1] + 2.1, a.v + 1.9, a.v + 4.3, 4); }
    }
    for (const w of [[0.325, 0.12], [0.36, 0.2]]) grid("aisle", [S.map((s) => { const q = sp(s, w[0]); return [q[0] + 0.1, q[1] + 0.5 + w[1], s.v]; }), S.map((s) => { const q = sp(s, w[0]); return [q[0] + 0.1, q[1] + 1.3 + w[1], s.v]; })], [S.map(() => [0, 0]), S.map(() => [0, 1])], 0.95);
    // the trough behind the rim, and the silver nose round it: foot at 37.6 m, crest at 43 m (LiDAR)
    const cr = (s) => Math.min(1, s.len / 16);                        // (slimmer at the tips)
    grid("roofE", S.map((s) => [[s.ub, BACK, s.v], [s.ub, RIM, s.v], [s.uo + 3.1 * cr(s), RIM, s.v]]), S.map((s) => [[s.v / 8, 0], [s.v / 8, 0.1], [s.v / 8, 1]]), 0.6);
    grid("fascia", S.map((s) => [[s.uo + 0.7, SOFFIT, s.v], [s.uo - 0.1, 37.75, s.v], [s.uo + 0.15 * cr(s), 38.9, s.v], [s.uo + 1.2 * cr(s), 41.2, s.v], [s.uo + 2.2 * cr(s), 42.6, s.v], [s.uo + 3 * cr(s), CREST, s.v]]),
      S.map((s) => [0, 0.2, 0.42, 0.64, 0.85, 1].map((t) => [s.v / 14, t])), (i, j) => [0.86, 0.97, 1.03, 1.08, 1.1, 1.1][j]);
    grid("roofE", S.map((s) => [[s.uo + 3 * cr(s), CREST, s.v], [s.uo + 3.1 * cr(s), RIM, s.v]]), S.map(() => [[0, 0], [0, 0.6]]), 0.72);
    // the soffit: from the fascia down and in to the glass, then under the seats to the front
    grid("soffit", S.map((s) => [[s.uo + 0.7, SOFFIT, s.v], [lerp(s.uo + 0.7, s.ug, 0.5), lerp(SOFFIT, s.yg, 0.5), s.v], [s.ug, s.yg, s.v], [s.uf, s.yf - 2, s.v]]),
      S.map((s) => [[s.v / 14, 0], [s.v / 14, (s.ug - s.uo) / 16], [s.v / 14, (s.ug - s.uo) / 8], [s.v / 14, (s.uf - s.uo) / 8]]), (i, j) => [0.9, 0.8, 0.72, 0.6][j]);
    // the front of the upper deck (a parapet) and the dark wall under it
    grid("front", S.map((s) => [[s.uf + 0.06, s.yf - 2, s.v], [s.uf + 0.06, s.yf + 0.8, s.v]]), S.map(() => [[0, 0], [0, 1]]), 1);
    grid("roofE", S.map((s) => [[s.uf + 0.06, s.yf + 0.8, s.v], [s.uf - 0.4, s.yf + 0.8, s.v]]), S.map(() => [[0, 0], [0, 1]]), 1);
    // (kept inside the glass wall's foot, which comes close to the front at the tips)
    const uw = (s) => Math.max(s.uf - 2, s.uFoot + 0.3);
    grid("dark", S.map((s) => [[uw(s), 0, s.v], [uw(s), Math.max(0.1, Math.min(DECK, s.yf - 2)), s.v]]), S.map(() => [[0, 0], [0, 1]]), 0.6);
    grid("front", S.map((s) => [[uw(s), Math.min(DECK, s.yf - 2), s.v], [uw(s), s.yf - 2, s.v]]), S.map(() => [[0, 0], [0, 1]]), 0.7);
    // the inclined glass wall under the soffit, its foot on the deck
    grid("glassS", S.map((s) => [[s.uFoot, DECK, s.v], [s.ug, s.yg, s.v]]), S.map((s) => [[s.v / 4, 0], [s.v / 4, (s.yg - DECK) / 4]]), (i, j) => 0.85 + 0.15 * j);
    // the tips' caps
    for (const s of [S[0], S[S.length - 1]]) {
      quad("fascia", [s.uo, SOFFIT, s.v], [s.uf, s.yf - 2, s.v], [s.uf, s.yf + 0.8, s.v], [s.uo, CREST, s.v], undefined, 0.9);
      // and the glass closing the concourse under the tip, from the deck to the soffit
      grid("glassS", [[[s.uFoot, DECK, s.v], [s.uf - 2, DECK, s.v]], [[s.ug, s.yg, s.v], [s.uf, s.yf - 2, s.v]]], [[[0, 0], [1, 0]], [[0, 2], [1, 2]]], 0.9);
    }
    // the north stand's west end, from the grandstand's north tip back to the stand's back wall
    wall("glassE", [[S[0].uf - 2, S[0].v], [S[0].uf - 2, NORTH_BACK]], DECK, (i) => (i ? 25.6 : S[0].yf - 2), 6, 4.4, { vy0: DECK });
    // the white frames: a rail over the top row at 44.5 m (LiDAR), propped from the trough, a beam down to the crest every 14 m
    const FR = S.filter((s) => s.len > 14), rl = (y) => FR.map((s) => [s.ub - 0.3, y, s.v]);
    for (const y of [41.6, 44.1]) grid("white", [rl(y), rl(y + 0.35)], [FR.map(() => [0, 0]), FR.map(() => [0, 1])], 1.05);
    for (let k = -8; k <= 8; k++) {
      const s = FR.reduce((a, q) => (Math.abs(q.v - k * 14) < Math.abs(a.v - k * 14) ? q : a)); if (Math.abs(s.v - k * 14) > 3) continue;
      box("white", s.ub - 0.55, s.ub - 0.05, BACK - 0.3, 44.4, s.v - 0.22, s.v + 0.22, 2, 1.1, 1);
      const a = [s.ub - 0.3, 43.7, s.v], b = [s.uo + 2.6, CREST - 0.1, s.v];
      for (const d of [-0.3, 0.3]) quad("white", [a[0], a[1], a[2] + d], [b[0], b[1], b[2] + d], [b[0], b[1] + 0.6, b[2] + d], [a[0], a[1] + 0.6, a[2] + d], undefined, 1.02);
      quad("white", [a[0], a[1] + 0.6, a[2] - 0.3], [b[0], b[1] + 0.6, b[2] - 0.3], [b[0], b[1] + 0.6, b[2] + 0.3], [a[0], a[1] + 0.6, a[2] + 0.3], undefined, 1.1);
    }
  }
  // its struts: one at each of the soffit's ribs, from the glass's foot up and out to the soffit
  const struts = [];
  {
    for (let k = -8; k <= 8; k++) {
      const s = S.reduce((a, q) => (Math.abs(q.v - k * 14) < Math.abs(a.v - k * 14) ? q : a)); if (s.len < 12) continue;
      const top = Math.max(s.uo + Math.min(14, s.len * 0.35), s.uFoot - 1.4 - 7.5), inset = top - s.uo;   // (leaning about 25 degrees)
      const ty = lerp(SOFFIT, s.yg, Math.min(1, (inset - 0.7) / Math.max(1, s.ug - s.uo - 0.7)));
      struts.push([[s.uFoot - 1.4, DECK, s.v], [top, ty - 0.1, s.v]]);
    }
  }

  // ======== the bowl: the field, the lower bowl and the end stands ========
  // the back of the seating: the east building's inner face, the grandstand's front (2 m under it), the north stand's back
  const tipIn = bandIn[0];
  const back = [...bandIn.map(([u, v]) => [u, v]), [S[S.length - 1].uf - 2, S[S.length - 1].v - 1.5],
    ...S.slice().reverse().map((s) => [s.uf - 2, s.v]), [S[0].uf - 2, NORTH_BACK], [tipIn[0], NORTH_BACK]];
  // the field's edge, as a superellipse resampled every ~1.6 m, and its outward normals
  const edge = [];
  {
    const dense = [];
    for (let k = 0; k < 2000; k++) {
      const t = (k / 2000) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
      dense.push([FIELD.a * Math.sign(c) * Math.abs(c) ** (2 / FIELD.p), FIELD.b * Math.sign(s) * Math.abs(s) ** (2 / FIELD.p)]);
    }
    let per = 0; dense.forEach((p, i) => { const q = dense[(i + 1) % dense.length]; per += Math.hypot(q[0] - p[0], q[1] - p[1]); });
    const n = Math.round(per / 1.6), step = per / n;
    let acc = 0, k = 0;
    for (let i = 0; i < n; i++) {
      const target = i * step;
      while (true) { const p = dense[k % 2000], q = dense[(k + 1) % 2000], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (acc + l >= target) { const f = (target - acc) / l; edge.push([lerp(p[0], q[0], f), lerp(p[1], q[1], f), target]); break; } acc += l; k++; }
    }
    edge.forEach((e) => {                                             // the normal: the superellipse's gradient
      const [u, v] = e, gu = Math.sign(u) * Math.abs(u / FIELD.a) ** (FIELD.p - 1) / FIELD.a, gv = Math.sign(v) * Math.abs(v / FIELD.b) ** (FIELD.p - 1) / FIELD.b, l = Math.hypot(gu, gv) || 1;
      e.push(gu / l, gv / l);
    });
    edge.push([...edge[0].slice(0, 2), per, ...edge[0].slice(3)]);
  }
  {
    // each side's rake, by the distance d out from the field's edge (LiDAR): east, lower bowl then a club tier; west, the
    // lower bowl (its back under the grandstand); north and south, single tiers
    const prof = (nu, nv, d) => {
      const wE = Math.max(0, nu) ** 2, wW = Math.max(0, -nu) ** 2, wS = Math.max(0, nv) ** 2, wN = Math.max(0, -nv) ** 2;
      const E = d < 12 ? 1.3 + 0.48 * d : d < 13 ? 7.06 + (d - 12) * 5.94 : 13 + 0.68 * (d - 13);
      const W = 1.3 + 0.48 * d, N = 1.3 + 0.42 * Math.max(0, d - 6), Sv = 1.3 + 0.405 * Math.max(0, d - 8);
      return (wE * E + wW * W + wS * Sv + wN * N) / (wE + wW + wS + wN);
    };
    const RD = 0.86, E = edge.filter((_, i) => i % 2 === 0 || i === edge.length - 1).map((e) => ({ e, m: Math.min(70, rayHit(e[0], e[1], e[3], e[4], back) + 0.3) }));
    const pt = (q, d, y, lift = 0) => { const [u, v, , nu, nv] = q.e; return [u + nu * (d - lift), y + lift, v + nv * (d - lift)]; };
    const row = (k, a, b, j, lift, sh) => {                            // a row between two stations, cut short at the stand's back
      if (j * RD >= a.m && j * RD >= b.m) return;
      const q = [a, b].map((s) => { const d0 = Math.min(j * RD, s.m), d1 = Math.min(d0 + RD, s.m), y0 = j ? prof(s.e[3], s.e[4], d0) : 0.06, y1 = prof(s.e[3], s.e[4], d1); return [pt(s, d0, y0, lift), pt(s, d0, y1, lift), pt(s, d1, y1, lift)]; });
      const t0 = a.e[2] / 4, t1 = (b.t ?? b.e[2]) / 4;
      quad(k, q[0][0], q[1][0], q[1][1], q[0][1], [[t0, 0], [t1, 0], [t1, 0.42], [t0, 0.42]], j ? sh : sh * 0.8); quad(k, q[0][1], q[1][1], q[1][2], q[0][2], [[t0, 0.42], [t1, 0.42], [t1, 1], [t0, 1]], sh);
    };
    for (let i = 0; i < E.length - 1; i++) {
      for (let j = 0; j < 82; j++) row("seats", E[i], E[i + 1], j, 0, 0.86 + 0.14 * Math.min(1, j / 40));
      if (i % 4) continue;                                             // an aisle, and in the north stand a vomitory on it
      const a = E[i], [u, v, s, nu, nv] = a.e, b = { m: a.m, e: [u - nv * 1.3, v + nu * 1.3, s, nu, nv] };
      for (let j = 0; j < 82; j++) row("aisle", a, b, j, 0.07, j % 2 ? 0.94 : 1);
      if (nv < -0.55 && a.m > 44 && Math.abs(u) < 45) { const d = 37, y = prof(nu, nv, d), [pu, , pv] = pt(a, d, 0); box("aisle", pu - 1.9, pu + 1.9, y - 1.2, y + 2, pv - 2.2, pv + 1.2, 4, 1.05, 0.95); box("dark", pu - 1.2, pu + 1.2, y - 0.6, y + 1.6, pv + 1.1, pv + 1.3, 4); }
    }
    // the field's floor
    flat("field", edge.slice(0, -1).map(([u, v]) => [u, v]), [], 0.06, 1);
    const fb = B.field; for (let k = 0; k < fb.p.length; k += 3) { fb.t[(k / 3) * 2] = (fb.p[k] + FIELD.a) / (2 * FIELD.a); fb.t[(k / 3) * 2 + 1] = 1 - (fb.p[k + 2] + FIELD.b) / (2 * FIELD.b); }
    // the goalposts at the end lines
    for (const sv of [-1, 1]) {
      const v = sv * 60 * 0.9144, yel = "yellow";
      box(yel, -0.2, 0.2, 0, 3.05, v + sv * 1.2 - 0.2, v + sv * 1.2 + 0.2, 1);
      box(yel, -0.15, 0.15, 2.9, 3.2, v - 0.15, v + sv * 1.2, 1);
      box(yel, -2.82, 2.82, 3.0, 3.25, v - 0.12, v + 0.12, 1);
      for (const u of [-2.82, 2.82]) box(yel, u - 0.1, u + 0.1, 3.0, 12.2, v - 0.1, v + 0.1, 1);
    }
    // the north stand's back wall and top, and the concourse building behind it (on the plaza)
    const nb = [[S[0].uf - 2, NORTH_BACK], [tipIn[0], NORTH_BACK]];
    wall("dark", nb, 0, DECK, 4, 4, { s0: 0.6, s1: 0.8 });
    wall("glassE", nb, DECK, 25.6, 6, 4.4, { vy0: DECK });
    box("roofE", nb[0][0] - 0.3, nb[1][0] - 0.55, 25.62, 26.0, NORTH_BACK - 0.55, NORTH_BACK + 0.4, 4);
    box("glassE", -49.8, tipIn[0] - 2, DECK - 0.3, 21.1, -136, NORTH_BACK - 0.02, 6, 1, 0.92); box("deck", -50.2, tipIn[0] - 1.5, 21, 21.35, -136.3, NORTH_BACK - 0.02, 4, 1, 1);
    for (let k = 0; k < 9; k++) box("metal", -44 + k * 6, -42.6 + k * 6, 21.25, 22.1, -134.6, -133.2, 4, 1.2, 0.7);   // its terrace's tables
    // the NE corner, where the north stand meets the east building's tip
    wall("glassIn", [[tipIn[0], NORTH_BACK], [tipIn[0], tipIn[1]]], 0, 26, 6, 4.4);
    wall("glassE", [[band[0][0], band[0][1]], [tipIn[0], NORTH_BACK]], DECK, (i) => (i ? 26 : band[0][3]), 6, 4.4, { vy0: DECK });
    box("roofE", tipIn[0] - 0.5, band[0][0] + 0.5, 25.6, 26.0, NORTH_BACK - 0.6, band[0][1], 4);
    // and the SW: the gap between the suite building's end and the grandstand's tip stays open above the stand's back wall
    const se = band[band.length - 1], st = S[S.length - 1];
    wall("front", [[bandIn[bandIn.length - 1][0], bandIn[bandIn.length - 1][1]], [st.uf - 1, st.v - 1]], 0, 19, 6, 4.4, { s0: 1.2, s1: 1.2 });
    // the video boards: north, over the north stand; south, on the east building's south end
    box("metal", -6.5, 22.5, 26.05, 35.0, NORTH_BACK - 1.6, NORTH_BACK - 0.6, 4, 1, 0.9);
    for (let u = -5; u <= 21; u += 4.3) { box("metal", u - 0.15, u + 0.15, 21.35, 34, NORTH_BACK - 3.4, NORTH_BACK - 3.1, 4); for (const y of [27, 30.5, 33.7]) box("metal", u - 0.1, u + 0.1, y, y + 0.25, NORTH_BACK - 3.4, NORTH_BACK - 1.6, 4); }   // its frame behind
    quad("board", [-6, 26, NORTH_BACK - 0.55], [22, 26, NORTH_BACK - 0.55], [22, 34.5, NORTH_BACK - 0.55], [-6, 34.5, NORTH_BACK - 0.55], [[0, 0], [1, 0], [1, 1], [0, 1]]);
    box("metal", -40, -8, 24.4, 35.2, 111.5, 112.35, 4, 1, 0.9);
    quad("board", [-9, 25, 111.45], [-39, 25, 111.45], [-39, 34.7, 111.45], [-9, 34.7, 111.45], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  }

  // ======== the decks: the concourse level round the bowl, from the podium's walls to the stands ========
  {
    const vo = curve(VOID, 4), iE0 = band.findIndex(([u, v]) => v > 60 && u < 44), iW = band.findIndex(([u, v], i) => i > iE0 && u < -38);
    // round the bowl: the suite building, but along the sunken walk's outer edge at the south
    const hole = [...band.slice(0, iE0).map(([u, v]) => [u, v]), ...vo.slice().reverse(), ...band.slice(iW).map(([u, v]) => [u, v]), ...S.slice().reverse().map((s) => [s.uFoot, s.v]),
      [S[0].uo + 1, NORTH_BACK - 0.5], [band[0][0], NORTH_BACK - 0.5]];
    wall("terrace", vo, 0.7, DECK, 9, DECK, { s0: 0.6, s1: 0.9 }); wall("metal", vo, DECK + 0.95, DECK + 1.1, 4, 4); for (const [u, v] of vo) box("metal", u - 0.05, u + 0.05, DECK, DECK + 1, v - 0.05, v + 0.05, 4);
    flat("deck", [...vo, ...bandIn.slice(iE0, iW).reverse().map(([u, v]) => [u, v]).reverse().sort((a, b) => a[0] - b[0]).reverse()], [], 0.7, 12, 0.5);
    const deckOut = [];
    OUT.forEach((p) => { if (p[1] >= -PAV.v1 - 0.01) deckOut.push(p); });
    const iE = deckOut.findIndex(([u, v]) => u === TERRACE.east && v === -PAV.v1), sEnd = Math.max(SLOT.l[0][1], SLOT.r[0][1]);
    deckOut.splice(iE + 1, 0, [TERRACE.east, PLAZA[PLAZA.length - 1][1]], ...PLAZA.filter(([u]) => u > SLOT.r[0][0] + 1).reverse(), [SLOT.r[0][0] + 0.6, sEnd], [SLOT.l[0][0] - 0.6, sEnd], SLOT.walk[0], ...PLAZA.filter(([u]) => u < SLOT.walk[0][0] - 1).reverse(), [TERRACE.west, PLAZA[0][1]]);
    flat("deck", deckOut, [hole], DECK, 12);
  }

  // ---- the meshes ----
  for (const [k, b] of Object.entries(B)) {
    if (!b.i.length) continue;
    // light aging (assumed): a slow drift in tone over stone, metal and paving, and grime at the foot of the stone walls
    const amt = { stone: 0.05, base: 0.06, ring: 0.06, plain: 0.05, pavBase: 0.05, terrace: 0.07, ledge: 0.05, fascia: 0.05, soffit: 0.07, deck: 0.05, roofE: 0.04, tile: 0.07, paving: 0.05, grass: 0.05 }[k];
    if (amt) for (let q = 0; q < b.p.length; q += 3) {
      const [x, y, z] = [b.p[q], b.p[q + 1], b.p[q + 2]], n = Math.sin(x * 0.19 + y * 0.31) * Math.sin(z * 0.23 - y * 0.17) + 0.5 * Math.sin(x * 0.53 + z * 0.47);
      const f = 1 + amt * 0.66 * n - (y < 0.6 && /stone|base|ring|terrace|ledge|pavBase/.test(k) ? 0.12 : 0);
      b.c[q] *= f; b.c[q + 1] *= f * (1 - amt * 0.12 * (1 - n)); b.c[q + 2] *= f * (1 - amt * 0.3 * (1 - n));
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3));
    geo.setIndex(b.i); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, MAT[k]); m.name = `soldier-field-${k}`;
    g.add(m);
  }
  // the columns: fluted, tapering shafts with an echinus and a square abacus, all one instanced mesh
  {
    const pos = [], idx = [], H = ORDER.top - STY, SH = H - 0.85, R0 = 1.0, R1 = 0.8, NF = 16, SEG = NF * 2, RINGS = 2;
    const ring = (y, r, fl) => { const o = pos.length / 3; for (let k = 0; k <= SEG; k++) { const t = (k / SEG) * Math.PI * 2, rr = r * (1 - fl * (k % 2)); pos.push(Math.cos(t) * rr, y, Math.sin(t) * rr); } return o; };
    const join = (a, b) => { for (let k = 0; k < SEG; k++) idx.push(a + k, b + k, a + k + 1, a + k + 1, b + k, b + k + 1); };
    let prev = ring(0, R0, 0.09);
    for (let r = 1; r <= RINGS; r++) { const t = r / RINGS, rr = lerp(R0, R1, t) + 0.05 * Math.sin(Math.PI * t); const o = ring(SH * t, rr, 0.09); join(prev, o); prev = o; }
    const neck = ring(SH, R1 * 0.97, 0); join(prev, neck);
    const ech = [[SH + 0.2, 0.96], [SH + 0.45, 1.12]];
    let p2 = neck; for (const [y, r] of ech) { const o = ring(y, r, 0); join(p2, o); p2 = o; }
    
    const shaft = new THREE.BufferGeometry();
    shaft.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); shaft.setIndex(idx); shaft.computeVertexNormals();
    const aba = new THREE.BoxGeometry(2.45, H - SH - 0.45, 2.45).toNonIndexed(); aba.translate(0, (H + SH + 0.45) / 2, 0);
    const sh = shaft.toNonIndexed();
    const merged = new THREE.BufferGeometry(), P = [...sh.attributes.position.array, ...aba.attributes.position.array], N = [...sh.attributes.normal.array, ...aba.attributes.normal.array];
    merged.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); merged.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3));
    const cols = new THREE.InstancedMesh(merged, new THREE.MeshStandardMaterial({ color: 0xd9d4c9, roughness: 0.8 }), columns.length);
    const o = new THREE.Object3D();
    columns.forEach(([u, v], i) => { o.position.set(u, STY, v); o.updateMatrix(); cols.setMatrixAt(i, o.matrix); });
    cols.name = "soldier-field-columns"; g.add(cols);
  }
  // the grandstand's struts, and the flagpoles and flags on the old wall
  {
    const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 10); cyl.translate(0, 0.5, 0);
    const st = new THREE.InstancedMesh(cyl, new THREE.MeshStandardMaterial({ color: 0xb9bfba, roughness: 0.6 }), struts.length + legs.length);
    const o = new THREE.Object3D(), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
    [...struts, ...legs].forEach(([a, b], i) => {
      d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = d.length(); d.normalize();
      o.position.set(...a); o.quaternion.setFromUnitVectors(up, d); { const w = i < struts.length ? 1 : 0.6; o.scale.set(w, l, w); } o.updateMatrix(); st.setMatrixAt(i, o.matrix);
    });
    st.name = "soldier-field-struts"; g.add(st);
    const pole = new THREE.CylinderGeometry(0.07, 0.11, 12, 6); pole.translate(0, 6, 0);
    const poles = new THREE.InstancedMesh(pole, new THREE.MeshStandardMaterial({ color: 0xcfd2d4, roughness: 0.4 }), flags.length);
    const fl = new THREE.PlaneGeometry(2.2, 1.3); fl.translate(1.15, 0, 0);
    const cloth = new THREE.InstancedMesh(fl, new THREE.MeshStandardMaterial({ map: T.flag, side: THREE.DoubleSide, roughness: 0.9 }), flags.length);
    flags.forEach(([u, v], i) => {
      o.position.set(u, DECK + 1.1, v); o.quaternion.identity(); o.scale.set(1, 1, 1); o.updateMatrix(); poles.setMatrixAt(i, o.matrix);
      o.position.set(u, DECK + 1.1 + 11.1, v); o.rotation.set(0, 0.6 + (i % 5) * 0.15, 0); o.updateMatrix(); cloth.setMatrixAt(i, o.matrix);
    });
    poles.name = "soldier-field-flagpoles"; cloth.name = "soldier-field-flags"; g.add(poles, cloth);
  }
  // the trees: clipped round ones on the north lawn, looser crowns elsewhere, one trunk mesh
  {
    const o = new THREE.Object3D(), col = new THREE.Color();
    const leaf = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, vertexColors: true }), bark = new THREE.MeshStandardMaterial({ color: 0x5d5045, roughness: 1 });
    // a crown: a loose one is a ball pushed in and out into clumps, a clipped one is smooth; both darker underneath
    const crown = (loose) => {
      const q = (loose ? new THREE.IcosahedronGeometry(1, 4) : new THREE.SphereGeometry(1, 14, 8)).toNonIndexed(), a = q.attributes.position.array, P = [], N = [], C = [], w = new THREE.Vector3(), n = new THREE.Vector3();
      const size = (d) => (loose ? 1 + 0.17 * Math.sin(d.x * 5.1 + 1) * Math.sin(d.y * 4.7 + 2) * Math.cos(d.z * 5.3) + 0.1 * Math.sin(d.x * 11 + d.y * 7) * Math.cos(d.z * 12 - d.y * 5) : 1);
      const at = (d) => { const k = size(d); return loose ? [d.x * k * 0.42, 0.58 + d.y * k * 0.42, d.z * k * 0.42] : [d.x * 0.44, 0.62 + d.y * 0.44, d.z * 0.44]; };
      const e = 0.12, t1 = new THREE.Vector3(), t2 = new THREE.Vector3(), up = new THREE.Vector3(0.3, 1, 0.2).normalize(), p1 = new THREE.Vector3(), p2 = new THREE.Vector3();
      for (let i = 0; i < a.length; i += 3) {
        w.set(a[i], a[i + 1], a[i + 2]).normalize(); const p = at(w); P.push(...p);
        t1.crossVectors(up, w).normalize(); t2.crossVectors(w, t1);     // the normal, from two points beside it on the lumpy surface
        const s1 = at(n.copy(w).addScaledVector(t1, e).normalize()), s2 = at(n.copy(w).addScaledVector(t2, e).normalize());
        p1.set(s1[0] - p[0], s1[1] - p[1], s1[2] - p[2]); p2.set(s2[0] - p[0], s2[1] - p[1], s2[2] - p[2]); n.crossVectors(p1, p2).normalize(); N.push(n.x, n.y, n.z);
        const c = (0.72 + 0.28 * (w.y * 0.5 + 0.5)) * (loose ? 0.45 + 0.55 * size(w) : 1); C.push(c, c, c * 0.92);
      }
      const g2 = new THREE.BufferGeometry();
      g2.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g2.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g2.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); return g2;
    };
    const trunk = new THREE.CylinderGeometry(0.022, 0.032, 0.45, 6); trunk.translate(0, 0.225, 0);
    const trunks = new THREE.InstancedMesh(trunk, bark, TREES.length); trunks.name = "soldier-field-trunks";
    [[0, crown(true)], [1, crown(false)]].forEach(([kind, geo]) => {
      const list = TREES.filter((t) => t[4] === kind), m = new THREE.InstancedMesh(geo, leaf, list.length);
      list.forEach(([u, y, v, h], i) => { const k = 0.92 + rnd() * 0.16; o.position.set(u, y, v); o.rotation.set(0, rnd() * 6.3, 0); o.scale.set(h * k, h * k * (kind ? 0.85 : 1), h * k); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, col.setHSL(0.255 + rnd() * 0.03, kind ? 0.4 : 0.36, (kind ? 0.17 : 0.16) + rnd() * 0.05)); });
      m.name = "soldier-field-trees" + kind; g.add(m);
    });
    TREES.forEach(([u, y, v, h], i) => { o.position.set(u, y, v); o.rotation.set(0, 0, 0); o.scale.set(h, h, h); o.updateMatrix(); trunks.setMatrixAt(i, o.matrix); });
    g.add(trunks);
  }
  g.traverse((ob) => { if (ob.isMesh) { ob.castShadow = !ob.material.transparent; ob.receiveShadow = true; } });
  return g;
}
