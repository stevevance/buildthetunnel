// Foundry Park: JDL Development and Kayne Anderson Real Estate's neighborhood on the old A. Finkl & Sons steel works
// along the North Branch at Cortland St (the reworked northern half of Lincoln Yards), as the plan has it built out:
// Phase 1 (Subarea D: the hotel, two brick apartment buildings and the 39-story tower around Central Square, which broke
// ground on October 21, 2026) and the later phases (Subareas A, B, C, E and F). For the cab-ride film
// (brag-output/2026-11-24-cab-ride-hyde-rogers), whose train stops at Clybourn, about 450 m west, and names Foundry Park on
// its closing card; a shareable module like museum-park.js and obama-center.js.
//
// Where the numbers come from:
//   - The plan: the City of Chicago's deck for the Chicago Plan Commission hearing of January 15, 2026 on Foundry Park
//     (the amendment of Planned Development 1439; JDL Development & Kayne Anderson, Hartshorne Plunkard Architecture,
//     Nudge Design; "2026-01-12_Foundry_Park_CPC_PD_PowerPoint.pdf", 68 slides, on chicago.gov with the Plan
//     Commission's materials). From it: the enlarged master plans (slides 15 to 18: every building's footprint, which
//     part is tower and which podium, and its stories), the infrastructure plan (slide 58: the streets), the massing
//     and program views (slides 12 to 14: maximum heights, setbacks and podiums), Phase 1's plans (slides 38 to 44:
//     garage levels, first, second, typical tower, typical upper and roof floors), its elevations on Southport,
//     Cortland and Kingsbury and its sections (slides 45 to 49), the facade axonometrics and materials board (slides 50
//     to 54), the open-space and riverwalk sheets (slides 21 to 34) and the renderings. Phase 1's footprints are traced
//     from the same sheets as Chicago YIMBY republished them at twice the deck's resolution ("Foundry Park Defined As It
//     Heads To Plan Commission", January 2026; 0.23 m a pixel); the rest from the deck's enlarged master plans (0.46 m a
//     pixel).
//   - Placement: OpenStreetMap, November 2026, through the Chicago Cityscape CLI: the centerlines of Southport Ave,
//     Cortland St, Kingsbury St, Dickens Ave, Dominick St and Elston Ave; the river banks (relation 3485552); the old
//     Finkl lots (ways 399145946, 399145725 and 947059562); and the Bloomingdale Line and the proposed 606 extension
//     south of Subarea F. OSM marks no construction on the site (only the Cortland St bridge's rehabilitation). Phase 1
//     is placed by six OSM street intersections and matches the Finkl lot within 3 m once drawn 3% shorter
//     north-south (the plan's Kingsbury runs at 45 degrees, OSM's at 43.6). C and E are placed from Phase 1 (within
//     0.6 m on shared corners). The deck's drawing does not fit OSM everywhere away from Phase 1, so: C.1's north end
//     is cut back to stay 9 m off OSM's Dickens Ave (the deck draws Dickens about 20 m farther north); the townhouses
//     (A) and houses (B) keep their fit to OSM's Dickens and Dominick, the townhouses moved 8 m west as the deck has
//     them; E.1 is moved 7 m east to keep the riverwalk on OSM's bank; and Subarea F is placed by the plan's own offsets
//     from Elston (F.2's west face 13 m off its centerline) and Cortland (F.1 10 m off), clear of the 606, with the
//     private drive between F.1 and F.2 4 m narrower than drawn.
//   - Heights and stories (the deck): D.4 39 stories to its roof at 520 ft (158.5 m): shops, two floors of offices and
//     studios and an amenity floor in a 60-65 ft podium, apartments and condominiums above, with one setback on its west
//     side at about 133 m, scaled from the elevations (slides 45-47); its crown 7 m more, by eye from the rendering.
//     D.2 13 stories, 169 ft 4 in (51.6 m), its 12th floor set back and a 13th-floor amenity room toward Kingsbury.
//     D.1, the hotel, 11 stories, 156 ft (47.5 m), 12 ft floors over a 20 ft base, its top floor (the restaurant) set
//     back 8 m from its south face over a terrace; its banquet wing 49 ft (15 m) with a terrace along its south edge.
//     D.3 8 stories, 116 ft (35.4 m) to its amenity penthouses, the roof at about 31 m. C.1, C.2 and C.3 12, 20 and 25
//     stories (at most 250, 275 and 325 ft), C.2 stepping down at its south end and C.3 at its north (the December 2026
//     aerials), on podiums of shops. E.1 30 stories (450 ft at most) on a two-story podium; E.2 7; E.3 24 and E.4 21
//     (375 and 350 ft at most), curved towers on podiums, E.3 stepping back at both ends and E.4 at its east end; E.5
//     a five-story office building; E.6 9 stories on a podium. F.1 a 12-story office building over a parking podium;
//     F.2 35 stories (450 ft at most) over a six-story podium of shops, parking and a fitness club, stepping down along
//     its northeast side. The townhouses 50 ft and the houses 55 ft at most. The deck's affordable-housing tables give
//     D.2 220 homes and D.3 252. Reporting since the plan (Urbanize Chicago and others, autumn 2026) gives Phase 1 as
//     709 mixed-income homes, a 183-key hotel and a 777-space garage; Block Club Chicago (October 22, 2026) gives
//     31 acres, up to 3,737 homes and a $201.6 million TIF that pays for the streets, parks and a possible 606
//     extension over the river.
//   - Design: the designer's renderings of December 2026 (as Chicago YIMBY republished them), which replace the deck's where
//     they differ (the hotel is limestone now, not red brick). D.1 pale limestone, arched at its base and top floor, with a
//     rounded corner; D.2 red-orange brick with pale gray ends and top floors over a brick arcade; D.3 brown-orange brick
//     piers and spandrels; D.4 a cast-stone frame in tiers, arched at the base and top two, a ribbed metal crown; C.1, C.2 and E.1
//     copper-colored frames; C.3, E.2, E.6 and F.2 black frames; E.3 and E.4 blue glass ringed by dark slabs, E.4 concave to
//     the river; E.5 brick; F.1 bronze fins over a garage of pale spandrels; the houses brick, limestone and gray; Central
//     Square's paving, lawn, canopy and fountain; the kids' park's passenger car.
//   Assumed: the floor heights other than the published totals; the C towers' steps (3 to 4 floors) and podiums (C.1 15 m, C.2 and
//   C.3 12 m), E.1's south part 3 floors lower and F.2's two steps (at 111 and 77 m), all by eye from the renderings; the other
//   podiums' heights; the curved towers' bows (E.3 3 m, E.4 7 m); bay widths, the depth of every pier and band, and colors; the
//   pools' sizes; all planting, furniture, lamps, cars and roof units.
//   About 143,300 triangles, 27 materials.
//   Reference images: model-library/foundry-park/foundry-park.md
//
//   import * as THREE from "three";
//   import { buildFoundryPark, foundryParkSite } from "./foundry-park.js";
//   scene.add(buildFoundryPark({ THREE }));                     // or { THREE, phases: [1] } for Phase 1 alone
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront). Pass { origin: FOUNDRY_PARK_CENTRE } to center the site on (0, 0, 0). `phases` lists what to build:
// 1 (Subarea D, Dominick St, the Southport Ave extension and Subarea B's riverwalk, the plan's Phase 1 scope) and/or 2
// (everything else); a subarea's letter ("A" to "F") adds that subarea alone. It needs a browser (or another DOM with
// <canvas>): the facades are painted on canvas textures.
export const FOUNDRY_PARK_CENTRE = [-87.66286, 41.91741];
const FILM_ORIGIN = [-87.620063, 41.863968];
const REF = [-87.663128, 41.917068];   // the centerlines of Southport Ave (extended) and Cortland St, where [e, s] = [0, 0]

// ---- the plan: meters [east, south] of REF ----
const FP = {
  // Subarea D (Phase 1): the hotel's tower (D1T), its set-back top floor (D1U) and banquet wing (ground D1Q, upper
  // floors D1W); the Kingsbury bar (D2); the L along Southport and Cortland (D3); the tower (D4T: typical floor, as traced) and its podium (D4Q); the roofs' penthouses; the lot (DSITE); Central Square
  D1T: [[13.4, -170.3], [37.1, -170.3], [54.5, -187.2], [17.9, -223.1], [16.1, -223.7], [14.5, -223.1], [13.6, -221.7], [13.4, -220]],
  D1Q: [[13.4, -170.3], [37.1, -170.3], [54.5, -187.2], [77, -163.8], [38.9, -127], [13.4, -127]],
  D1W: [[13.4, -170.3], [37.1, -170.3], [54.5, -187.2], [76, -166], [36.5, -139.2], [13.4, -139.2]],
  D1MECH: [[23, -203.9], [31.3, -203.9], [31.3, -190.4], [35, -190.4], [35, -181], [23, -181]],
  D2: [[86.3, -153.1], [144, -95.5], [125.3, -77.8], [68.4, -135.6]],
  D2AM: [[81.7, -133.8], [90.5, -141.7], [133.3, -100.2], [124.2, -91.7]],
  D2MECH: [[86, -136.3], [90.8, -140.3], [114.9, -116.9], [110.1, -112.5]],
  D3: [[13.4, -110.6], [37.1, -110.6], [37.1, -40.2], [94.6, -40.2], [94.6, -17.2], [13.4, -17.2]],
  D3PH: [[[17.3, -101.1], [30.4, -101.1], [30.4, -89.6], [17.3, -89.6]], [[25.7, -36.5], [84.5, -36.5], [84.5, -24.5], [25.7, -24.5]]],
  D4T: [[167.2, -17.2], [167.2, -36.3], [187.1, -55.5], [226.5, -19.9], [228.1, -18.3], [227.9, -17.2]],
  D4Q: [[108.1, -17.2], [108.1, -43.5], [153.7, -87.2], [187.1, -55.5], [167.2, -36.3], [167.2, -17.2]],
  DSITE: [[9.6, -234.7], [230.6, -15.5], [10, -15.5]],
  LAWN: [[51.1, -98.6], [76.1, -98.6], [76.1, -63.2], [51.1, -63.2]],
  GARDEN: [[79.9, -98.6], [102.5, -98.6], [102.5, -61.4], [79.9, -61.4]],
  PAVILION: [[56, -111.7], [71.8, -111.7], [71.8, -100.3], [56, -100.3]],
  BASIN: [63.7, -122.7],
  POOL_D1: [[22.9, -154.6], [37.5, -154.6], [37.5, -147.6], [22.9, -147.6]],
  POOL_D4: [[124.1, -37.8], [147, -37.8], [147, -30.1], [124.1, -30.1]],
  // Subarea C: three podiums along Southport, each with its tower in parts from north to south (tallest first)
  C1P: [[-58, -302], [-21.1, -302], [-21.1, -231.3], [-58, -231.3]],
  C1T: [[-46.8, -300.5], [-24.3, -300.5], [-24.3, -234], [-46.8, -234]],
  C2P: [[-59.4, -211.9], [-21.4, -211.9], [-22.1, -143.5], [-60.1, -143.5]],
  C2T: [[-47.9, -209.3], [-24.2, -209.3], [-25.2, -144.4], [-48.5, -144.4]],
  C3P: [[-60.6, -99], [-23, -99], [-23.9, -17.7], [-61.5, -17.7]],
  C3T: [[-49, -97.9], [-25.8, -97.9], [-26.1, -23.8], [-49.8, -23.8]],
  // Subarea A: the townhouses' four rows around their garden; Subarea B: the houses' row (its river and Dominick sides)
  A_N: [[-124.2, -301.8], [-66.8, -302], [-66.8, -289.6], [-124.2, -289.4]],
  A_E: [[-79.7, -280.7], [-66.7, -280.7], [-66.5, -245.8], [-79.5, -245.8]],
  A_S: [[-101.5, -237.3], [-66.5, -237.4], [-66.4, -225.4], [-101.4, -225.3]],
  A_W: [[-136.7, -283.2], [-126.4, -287.7], [-95.6, -230.2], [-105, -224.9]],
  A_GARDEN: [[-120, -286], [-83, -286], [-83, -241], [-98, -241]],
  B_ROW: { w0: [-186.9, -279.1], e0: [-159.7, -292], w1: [-119.9, -149.6], e1: [-90.8, -153.2] },
  // Subarea E: E.1's tower (north and south parts) on its podium, E.2, E.3 and E.4 (curved towers given by center,
  // direction, length, width and bow) on their podiums, E.5, E.6's tower on its podium
  E1T: [[[-19.9, 64.2], [-42.8, 63.6], [-42.3, 21.7], [-19.4, 22.3]], [[-19.9, 80.9], [-42.1, 80.9], [-42.8, 63.6], [-19.9, 64.2]]],
  E1P: [[-56.1, 18], [-15.7, 18.2], [-15.5, 96.1], [-41.6, 96.2], [-45.1, 83.9], [-49.6, 60.8], [-54.2, 42.3], [-56.1, 33.5]],
  E2: [[64.6, 43.6], [14.6, 43.7], [12.6, 42.1], [12.5, 18.5], [81.2, 17.7], [82.8, 21.1], [82.8, 31.8], [81, 35]],
  E3P: [[12.6, 68], [62.3, 67.2], [77.1, 63], [94.5, 75.2], [91.1, 81.5], [63.8, 99.1], [44.9, 107], [24.5, 111.7], [17.3, 104.6], [12.7, 97.2]],
  E3: { c: [63.7, 83.7], u: [0.844, -0.536], L: 62.5, W: 23, bow: 3 },
  E4P: [[119, 17.6], [158.7, 18.2], [197.6, 17.4], [197.6, 38.4], [195.5, 41.4], [178.6, 42.9], [147.9, 50.3], [128, 60.1], [122.9, 58.3], [118.5, 51.1], [114.8, 43.7], [114.8, 40.5], [119, 35.6]],
  E4: { c: [157.4, 36.9], u: [0.964, -0.266], L: 85.8, W: 22, bow: -7 },
  E5: [[228.9, 55.2], [210.5, 37], [210.5, 18], [261.1, 17.2], [263.7, 20.2], [260.9, 23.9]],
  E6T: [[258.6, 96.3], [238.4, 76.7], [282, 33.3], [301.7, 53]],
  E6P: [[238.4, 76.7], [282, 33.3], [310.3, 61.4], [267.2, 104.7]],
  // Subarea F (placed on OSM's streets; see the top): the office F.1 on its parking podium, F.2's podium, its tower and
  // the lower strip along its northeast side, the pools on the podium
  F1P: [[-201.7, 61.8], [-147.5, 46.4], [-131.3, 30.7], [-115.3, 84.3], [-133.7, 92.2], [-152.3, 98], [-152.8, 108.6], [-173.9, 114.7], [-176, 114], [-179.5, 105.5], [-199.3, 111.5], [-211.1, 75.9], [-202.6, 72.9]],
  F1: [[-173.9, 114.7], [-176, 114], [-179.5, 105.5], [-199.3, 111.5], [-200.9, 110.9], [-211.1, 75.9], [-202.6, 72.9], [-200.6, 70.8], [-202.9, 63], [-201.7, 61.8], [-147.5, 46.4], [-133.7, 92.2], [-152.3, 98], [-154, 99.6], [-152.1, 106.1], [-152.8, 108.6]],
  F2P: [[-200.5, 165.4], [-175.4, 155.1], [-124.7, 128], [-118.7, 124.8], [-107.8, 144.8], [-102.5, 144.5], [-85.1, 177.9], [-90.4, 182.7], [-167.6, 223.5], [-172, 221]],
  F2T: [[-165.7, 174.4], [-175.4, 155.1], [-118.7, 124.8], [-107.8, 144.8]],
  F2POOLS: [[-150, 203], [-118, 186]],
  // streets the plan adds: Southport Ave south to Cortland, Dominick St and its turn east to Southport, the alley
  SOUTHPORT: [[-5, -253.9], [-5, -1.7]],
  DOMINICK: [[-157.5, -306.1], [-124.9, -240.3], [-93.2, -176.2], [-83.2, -151.9], [-72.8, -131.1], [-54.8, -118.8], [-34.6, -116.2], [-1, -115.9]],
  ALLEY: [[-63.3, -301.7], [-63.3, -150], [-64.5, -138], [-68, -125.4]],
  // the kids' park between Dominick St, the alley and Subarea A
  KIDS: [[-99, -213], [-68, -213], [-68, -151], [-73, -152.5], [-81.5, -176]],
  // parks: Crescent Park and the dog park (C), Foundry Point (E), F's green between its buildings and the river
  CRESCENT: [[-61.6, -127.6], [-56.1, -105.5], [-55.6, -14.8], [-70, -13.5], [-79.9, -30.2], [-85.5, -70], [-97.3, -105.4], [-79.5, -127.6]],
  POINT: [[-58.6, 13.9], [-45.2, 13.9], [-44.8, 91.3], [4.6, 106.7], [4.7, 120], [-15.4, 133.3], [-33.4, 124.5], [-49.2, 106.8]],
  FGREEN: [[-131.3, 30.7], [-124.5, 30.5], [-111, 92], [-96, 145], [-107.8, 144.8], [-118.7, 124.8], [-140, 135], [-152.8, 108.6], [-133.7, 92.2], [-115.3, 84.3]],
  // the riverwalk (a 16 ft trail in a 30 ft setback, per the riverwalk sections), 9 m in from OSM's banks
  RW_C: [[-227.4, -304.1], [-155, -168.1], [-130, -140.5], [-106.2, -125.6], [-90.5, -95.3], [-82.3, -67.8], [-79, -55], [-70.5, -11.8]],
  RW_E: [[-78.7, 8.2], [-64.2, 17], [-39.5, 117.9], [-9.8, 140.5], [1.7, 138.8], [38.3, 126.8], [86.4, 90.6], [129, 68.2], [162.1, 58.6], [195.2, 67.7], [239.2, 104.8]],
  RW_F: [[-85.1, 166.2], [-106.9, 93.7], [-121, 29.9]],
  BANK_C: [[-235.4, -300.2], [-162.4, -162.9], [-136.2, -134], [-113.5, -120.3], [-98.8, -91.9], [-91.3, -55.9], [-85.3, -50.4], [-79.4, -10.5]],
  BANK_E: [[-75.9, 16.7], [-45.3, 124.7], [-12.5, 151.3], [-0.1, 152], [5, 147.2], [41.7, 135.1], [91, 98.3], [133.1, 76.3], [162.1, 67.6], [189.7, 74.8], [233.4, 111.7]],
  BANK_F: [[-76.4, 163.6], [-98.2, 91.4], [-115.2, 8]],
};
// The site, for clearing OpenStreetMap's buildings and trees: north of Cortland (A to D, Dickens Ave to the river and
// Kingsbury St), E (Cortland to the river), F (its lot west of the river)
const SITE = [
  [[-240, -310], [-2, -311], [-1, -256], [23, -232], [110, -146], [175, -84], [214, -46], [257, -5], [224, -5], [74, -2], [5, 0], [-43, 1], [-68, -3], [-85, -50], [-91, -56], [-91, -66], [-99, -92], [-114, -120], [-121, -123], [-136, -134], [-162, -163], [-187, -207], [-212, -257], [-226, -280], [-235, -300]],
  [[-72, 4], [5, 2], [74, 0], [224, -3], [257, -2], [295, 30], [316, 56], [288, 155], [278, 147], [233, 112], [190, 75], [162, 68], [133, 76], [91, 98], [47, 132], [25, 141], [5, 147], [-10, 152], [-19, 146], [-45, 125], [-56, 91], [-63, 63], [-70, 31], [-76, 17]],
  [[-98, 91], [-112, 28], [-125, 30], [-222, 62], [-215, 77], [-227, 84], [-246, 95], [-236, 113], [-224, 135], [-173, 226], [-70, 172], [-76, 164]],
];

function toLocal(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070, KR = 111320 * Math.cos(REF[1] * Math.PI / 180);
  const L = (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
  const [rx, rz] = L(...REF);
  return { L, P: ([e, s]) => [rx + e * KX / KR, rz + s] };          // [east, south] of REF to local [x, z]
}
// The site as closed rings of local meters [x, z, x, z, ...], for clearing OpenStreetMap's buildings
export function foundryParkSite(origin = FILM_ORIGIN) {
  const { P } = toLocal(origin);
  return SITE.map((ring) => { const r = ring.flatMap((p) => P(p)); return [...r, r[0], r[1]]; });
}

export function buildFoundryPark({ THREE, origin = FILM_ORIGIN, phases = [1, 2] }) {
  const { L, P: toXZ } = toLocal(origin), [gx, gz] = L(...FOUNDRY_PARK_CENTRE), g = new THREE.Group();
  g.name = "foundry-park";
  g.position.set(gx, 0, gz);
  const P = (p) => { const [x, z] = toXZ(p); return [x - gx, z - gz]; };   // [east, south] to the group's [x, z]
  const R = (ring) => ring.map(P);
  const want = (phase, sub) => phases.includes(phase) || phases.includes(sub);
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)

  // ---- the facades, each painted once on a canvas and repeated by the walls' uv (u in tiles along the wall, v up) ----
  const canvas = (draw, size = 512) => {
    const cv = document.createElement("canvas"); cv.width = cv.height = size;
    const c = cv.getContext("2d"); draw(c, size);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const glassFill = (c, x, y, w, h, tone) => {                   // a pane: the sky reflected at its top, darker below
    const gr = c.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, "#a8bccb"); gr.addColorStop(0.35, tone); gr.addColorStop(1, tone);
    c.fillStyle = gr; c.fillRect(x, y, w, h);
  };
  const brickBase = (c, S, brick, course = 12) => {              // a brick wall: tone speckle and faint coursing
    c.fillStyle = brick; c.fillRect(0, 0, S, S);
    for (let i = 0; i < 2600; i++) { const v = rnd(); c.fillStyle = v < 0.5 ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.05)"; c.fillRect(rnd() * S, rnd() * S, 9 + rnd() * 6, course / 2); }
    c.fillStyle = "rgba(220,210,195,0.10)"; for (let y = 0; y < S; y += course) c.fillRect(0, y, S, 1.5);
  };
  // The windows behind the modeled frames: 4 bays x 4 floors a tile, one window a cell, inset by `side` and `head`, over a
  // spandrel `sp` of the floor's height, split into mx x my panes. The piers and bands in front of them are geometry.
  const win = ({ wall, side = 0.1, head = 0.06, sp = 0.2, mx = 4, my = 3, frame = "#2b2d2f", fw = 3, tones, sky = "#b7cad6", blinds = 0.12 }) => canvas((c, S) => {
    c.fillStyle = wall; c.fillRect(0, 0, S, S);
    const q = S / 4;
    for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) {
      const x = (k + side) * q, y = (r + head) * q, w = q * (1 - 2 * side), h = q * (1 - head - sp);
      c.fillStyle = frame; c.fillRect(x - 3, y - 3, w + 6, h + 6);
      for (let i = 0; i < mx; i++) {                              // each pane its own tone, some with a blind part way down
        const px = x + w * i / mx, pw = w / mx, t = tones[Math.floor(rnd() * tones.length)], gr = c.createLinearGradient(0, y, 0, y + h);
        gr.addColorStop(0, sky); gr.addColorStop(0.5, t); gr.addColorStop(1, t); c.fillStyle = gr; c.fillRect(px, y, pw, h);
        if (rnd() < blinds) { c.fillStyle = "rgba(232,226,212,0.6)"; c.fillRect(px, y, pw, h * (0.2 + rnd() * 0.5)); }
      }
      c.fillStyle = frame;
      for (let i = 1; i < mx; i++) c.fillRect(x + w * i / mx - fw / 2, y, fw, h);
      for (let i = 1; i < my; i++) c.fillRect(x, y + h * i / my - fw / 2, w, fw);
    }
  });
  // shopfronts: a tall window a bay with a transom and a warm interior
  const shops = canvas((c, S) => {
    c.fillStyle = "#33363a"; c.fillRect(0, 0, S, S);
    for (let k = 0; k < 4; k++) {
      const q = S / 4, x = k * q + 8, w = q - 16, gr = c.createLinearGradient(0, 0, 0, S);
      gr.addColorStop(0, "#8fa3ae"); gr.addColorStop(0.3, "#5a6a72"); gr.addColorStop(0.55, ["#8a7458", "#6f6a5e", "#94795a", "#776b58"][k]); gr.addColorStop(1, "#4b4640");
      c.fillStyle = gr; c.fillRect(x, S * 0.1, w, S * 0.86);
      c.fillStyle = "#2b2d2f"; c.fillRect(x, S * 0.32, w, 8); for (const f of [0.33, 0.66]) c.fillRect(x + w * f - 2, S * 0.1, 4, S * 0.86);
      for (let i = 0; i < 4; i++) { c.fillStyle = "rgba(255,226,170,0.75)"; c.fillRect(x + w * (0.12 + i * 0.24), S * 0.4, 7, 7); }
    }
  });
  const garage = canvas((c, S) => {                               // F.1's parking levels: copper-colored screens and dark gaps
    c.fillStyle = "#3f3a37"; c.fillRect(0, 0, S, S);
    for (let k = 0; k < 24; k++) if (rnd() < 0.72) { c.fillStyle = ["#a4593a", "#8e4d33", "#b56a45"][Math.floor(rnd() * 3)]; c.fillRect(k * S / 24, 0, S / 24 - 2, S); }
  }, 256);

  // [texture, tile width m, tile height m, glassy, metalness]; `fit` in walls() makes the tile four of the wall's own bays
  const FACADES = {
    wStone: [win({ wall: "#d3cec3", side: 0.16, sp: 0.2, mx: 2, my: 2, tones: ["#5f7788", "#6b8394", "#566c7c"] }), 12, 14, false],
    wRed: [win({ wall: "#a2634d", side: 0.13, sp: 0.2, mx: 3, my: 2, tones: ["#566e7f", "#64798a", "#4c616f"] }), 12, 14, false],
    wBrown: [win({ wall: "#a06d50", side: 0.13, sp: 0.2, mx: 6, my: 3, fw: 2, tones: ["#5d6f79", "#6a7a82", "#52636d"], sky: "#a9b9c2" }), 12, 14, false],
    wCream: [win({ wall: "#dcd6ca", side: 0.05, head: 0.04, sp: 0.1, mx: 3, my: 2, tones: ["#6b8598", "#7a93a5", "#5d788b", "#87a0b0"] }), 12, 14, true, 0.05],
    wCopper: [win({ wall: "#94604e", side: 0.04, head: 0.04, sp: 0.12, mx: 3, my: 2, tones: ["#869eac", "#95abb8", "#768f9e"], frame: "#5b4036" }), 12, 14, true, 0.05],
    wBlack: [win({ wall: "#5c646b", side: 0.03, head: 0.03, sp: 0.1, mx: 4, my: 2, fw: 2, tones: ["#93adbc", "#a5bdca", "#83a0b0", "#b8cad4"], sky: "#dbe7ed" }), 12, 14, true, 0.05],
    wBlue: [win({ wall: "#7d97a8", side: 0, head: 0, sp: 0.05, mx: 2, my: 1, fw: 2, tones: ["#8dabbf", "#9db8c9", "#7f9fb4", "#aac1cf"], sky: "#c9dae4", frame: "#4b5860" }), 12, 14, true, 0.05],
    wOffice: [win({ wall: "#b9b3a9", side: 0.02, head: 0.02, sp: 0.06, mx: 3, my: 1, tones: ["#8b989c", "#9aa39f", "#7c8b92", "#a59f92"], sky: "#c6d0d3", frame: "#5a4a40" }), 12, 14, true, 0.05],
    shops: [shops, 20, 6.1, true, 0], garage: [garage, 9, 2.8, false],
    railing: [canvas((c, S) => { c.clearRect(0, 0, S, S); c.fillStyle = "rgba(48,51,54,0.95)"; c.fillRect(0, 0, S, 6); c.fillRect(0, S - 6, S, 4); for (let k = 0; k < 16; k++) c.fillRect(k * S / 16, 0, 2, S); }, 64), 1.8, 1.05, false],
  };
  const MATS = {};
  for (const [k, [map, , , glassy, metal]] of Object.entries(FACADES))
    MATS[k] = new THREE.MeshStandardMaterial({ map, roughness: glassy ? 0.5 : 0.85, metalness: metal ?? 0, vertexColors: true });
  Object.assign(MATS.railing, { transparent: true, alphaTest: 0.3, side: THREE.DoubleSide });
  const TRIM = new THREE.MeshStandardMaterial({ roughness: 0.85, vertexColors: true });      // every modeled part, colored by vertex
  const PAINT = new THREE.MeshStandardMaterial({ roughness: 0.95, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  // roofs and ground (uv in meters / 8)
  const greenRoof = canvas((c, S) => {
    c.fillStyle = "#6b7f45"; c.fillRect(0, 0, S, S);
    for (let i = 0; i < 260; i++) { c.fillStyle = ["#8b9a4c", "#a39a48", "#56703c", "#7d8f5a", "#9aa35a"][Math.floor(rnd() * 5)]; c.beginPath(); c.arc(rnd() * S, rnd() * S, 6 + rnd() * 26, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = "rgba(210,205,190,0.45)"; c.fillRect(0, 0, S, 4); c.fillRect(0, 0, 4, S);       // paths through the beds
  }, 256);
  greenRoof.repeat.set(0.5, 0.5);
  const deck = canvas((c, S) => {
    c.fillStyle = "#cfc9bc"; c.fillRect(0, 0, S, S);
    c.fillStyle = "rgba(0,0,0,0.08)"; for (let i = 0; i < S; i += 32) { c.fillRect(i, 0, 2, S); c.fillRect(0, i, S, 2); }
    for (let i = 0; i < 7; i++) { c.fillStyle = "#6f8649"; c.fillRect(rnd() * S * 0.8, rnd() * S * 0.8, S * (0.06 + rnd() * 0.12), S * (0.04 + rnd() * 0.08)); }   // planters
    c.fillStyle = "#e9e4d8"; for (let i = 0; i < 10; i++) c.fillRect(rnd() * S, rnd() * S, 10, 4);                          // loungers
  }, 256);
  deck.repeat.set(1 / 3, 1 / 3);
  const lawnTex = canvas((c, S) => {
    c.fillStyle = "#6f8f45"; c.fillRect(0, 0, S, S);
    for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)"; c.fillRect(k * S / 8, 0, S / 8, S); }
  }, 256);
  const pavingTex = canvas((c, S) => {
    c.fillStyle = "#a9705f"; c.fillRect(0, 0, S, S);              // Central Square's red-brick paving
    for (let i = 0; i < 700; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(90,45,35,0.16)" : "rgba(235,200,180,0.14)"; c.fillRect(Math.floor(rnd() * 32) * 8, Math.floor(rnd() * 64) * 4, 8, 4); }
    c.fillStyle = "rgba(225,205,190,0.5)"; c.fillRect(0, 0, S, 5); c.fillRect(0, 0, 5, S);
  }, 256);
  const flat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.95, ...o });
  const ROOFS = {
    roof: flat({ color: 0x8e9294 }), pale: flat({ color: 0xd2ccc4 }), green: flat({ map: greenRoof }), deck: flat({ map: deck }),
    pool: new THREE.MeshStandardMaterial({ color: 0x4f9fc0, roughness: 0.15, metalness: 0.1 }),
    lawn: flat({ map: lawnTex }), paving: flat({ map: pavingTex }), meadow: flat({ color: 0x5f7a3c }), bed: flat({ color: 0x55703a }),
    asphalt: flat({ color: 0x3c3f42 }), walk: flat({ color: 0xbdb7ac }), trail: flat({ color: 0xcfc8b8 }), water: new THREE.MeshStandardMaterial({ color: 0x6a8fa0, roughness: 0.1 }),
    tree: new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true }), trunk: flat({ color: 0x4a3b2e }),
  };
  // the ground's layers lie a few centimeters apart; offsets keep them from flickering against each other far off
  for (const [k, o] of [["walk", 1], ["meadow", 1], ["paving", 2], ["asphalt", 3], ["lawn", 4], ["bed", 4], ["trail", 4]])
    Object.assign(ROOFS[k], { polygonOffset: true, polygonOffsetFactor: -o, polygonOffsetUnits: -o });

  // ---- the batches: one merged geometry per material (few draw calls) ----
  const B = new Map();
  const batch = (mat) => { let b = B.get(mat); if (!b) B.set(mat, b = { p: [], n: [], u: [], c: [] }); return b; };
  const outward = (pts) => {                                      // the ring turned so (dz, -dx) points out of every edge
    let a = 0;
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p[0] * q[1] - q[0] * p[1]; }
    return a < 0 ? [...pts].reverse() : pts;
  };
  // walls around a ring from y0 to y1; u in meters / tw along the wall, v = (y - vb) / th; tint a color multiplier
  const walls = (pts, y0, y1, face, { tint = [1, 1, 1], vb = y0, fit = 0, fh = 0, sel = null } = {}) => {
    if (y1 <= y0) return;
    const [, tw, th0, glassy] = FACADES[face], b = batch(MATS[face]), th = fh ? 4 * fh : th0;
    pts = outward(pts);
    const n = pts.length, en = [];
    for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1; en.push([dz / l, -dx / l, l]); }
    const shade = (y) => glassy ? 0.85 + 0.25 * Math.min(1, y / 160) : 1;
    let u = 0;
    for (let i = 0; i < n; i++) {
      const p = pts[i], q = pts[(i + 1) % n], e = en[i], pe = en[(i + n - 1) % n], ne = en[(i + 1) % n];
      if (e[2] < 0.05 || (sel && !sel(e[2], e))) continue;
      const avg = (o) => { const d = e[0] * o[0] + e[1] * o[1]; if (d < 0.82) return [e[0], e[1]]; const x = e[0] + o[0], z = e[1] + o[1], l = Math.hypot(x, z); return [x / l, z / l]; };
      const n0 = avg(pe), n1 = avg(ne), v0 = (y0 - vb) / th, v1 = (y1 - vb) / th, u0 = fit ? i / 4 : u / tw, u1 = fit ? u0 + Math.max(1, Math.round(e[2] / fit)) / 4 : (u + e[2]) / tw;
      for (const [pt, y, nn, uu, vv] of [[p, y0, n0, u0, v0], [q, y1, n1, u1, v1], [q, y0, n1, u1, v0], [p, y0, n0, u0, v0], [p, y1, n0, u0, v1], [q, y1, n1, u1, v1]]) {
        b.p.push(pt[0], y, pt[1]); b.n.push(nn[0], 0, nn[1]); b.u.push(uu, vv); const s = shade(y); b.c.push(s * tint[0], s * tint[1], s * tint[2]);
      }
      u += e[2];
    }
  };
  // a flat polygon (with holes) at height y, facing up (or down)
  const cap = (pts, y, mat, holes = [], down = false) => {
    const b = batch(mat), V = (q) => new THREE.Vector2(q[0], q[1]);
    const all = [...pts, ...holes.flat()];
    const faces = THREE.ShapeUtils.triangulateShape(pts.map(V), holes.map((h) => h.map(V)));
    for (const f of faces) {
      let [a, c2, d] = f.map((i) => all[i]);
      const cr = (c2[0] - a[0]) * (d[1] - a[1]) - (c2[1] - a[1]) * (d[0] - a[0]);   // < 0: the face points up (y up, z south)
      if ((cr > 0) !== down) [c2, d] = [d, c2];
      for (const q of [a, c2, d]) { b.p.push(q[0], y, q[1]); b.n.push(0, down ? -1 : 1, 0); b.u.push(q[0] / 8, -q[1] / 8); b.c.push(1, 1, 1); }
    }
  };
  // a prism with its roof; `face` may be [[y, face], ...] bands from y0 (each band up to the next's y, the last to y1)
  const prism = (pts, y0, y1, face, roof, opts = {}) => {
    const bands = Array.isArray(face) ? face : [[y0, face]];
    bands.forEach(([y, f], i) => walls(pts, Math.max(y, y0), i + 1 < bands.length ? bands[i + 1][0] : y1, f, { ...opts, vb: opts.vb ?? y }));
    if (roof) cap(pts, y1, ROOFS[roof]);
  };
  // a ribbon along a polyline, `w` wide, flat at y
  const ribbon = (line, w, y, mat) => {
    const b = batch(mat);
    for (let i = 0; i + 1 < line.length; i++) {
      const p = line[i], q = line[i + 1], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l * w / 2, nz = dx / l * w / 2;
      const A = [p[0] + nx, p[1] + nz], Bq = [p[0] - nx, p[1] - nz], C = [q[0] - nx, q[1] - nz], D = [q[0] + nx, q[1] + nz];
      for (const t of [[A, C, Bq], [A, D, C]]) {
        let [a, c2, d] = t;
        const cr = (c2[0] - a[0]) * (d[1] - a[1]) - (c2[1] - a[1]) * (d[0] - a[0]);
        if (cr > 0) [c2, d] = [d, c2];
        for (const v of [a, c2, d]) { b.p.push(v[0], y, v[1]); b.n.push(0, 1, 0); b.u.push(v[0] / 8, -v[1] / 8); b.c.push(1, 1, 1); }
      }
    }
  };
  // polygon helpers: the centroid, a copy scaled about it, the part on the inner side of a line moved in by d
  const centroid = (pts) => { let x = 0, z = 0; for (const p of pts) { x += p[0]; z += p[1]; } return [x / pts.length, z / pts.length]; };
  const scaled = (pts, f) => { const [cx, cz] = centroid(pts); return pts.map(([x, z]) => [cx + (x - cx) * f, cz + (z - cz) * f]); };
  const clip = (pts, a, b, d) => {                                // keep the side of line a->b that holds the centroid, moved in by d
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); let nx = -dz / l, nz = dx / l;
    const [cx, cz] = centroid(pts); if ((cx - a[0]) * nx + (cz - a[1]) * nz < 0) { nx = -nx; nz = -nz; }
    const side = (p) => (p[0] - a[0]) * nx + (p[1] - a[1]) * nz - d, out = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length], sp = side(p), sq = side(q);
      if (sp >= 0) out.push(p);
      if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
    }
    return out;
  };
  const rectAt = ([cx, cz], ux, uz, lu, lv) => [[cx - ux * lu / 2 + uz * lv / 2, cz - uz * lu / 2 - ux * lv / 2], [cx + ux * lu / 2 + uz * lv / 2, cz + uz * lu / 2 - ux * lv / 2], [cx + ux * lu / 2 - uz * lv / 2, cz + uz * lu / 2 + ux * lv / 2], [cx - ux * lu / 2 - uz * lv / 2, cz - uz * lu / 2 + ux * lv / 2]];
  const grow = (pts, d) => {                                      // the ring moved d m outward (mitred corners, capped)
    const o = outward(pts), n = o.length;
    return o.map((p, i) => {
      const a = o[(i + n - 1) % n], b = o[(i + 1) % n];
      const e1 = [p[1] - a[1], a[0] - p[0]], e2 = [b[1] - p[1], p[0] - b[0]], l1 = Math.hypot(...e1) || 1, l2 = Math.hypot(...e2) || 1;
      let nx = e1[0] / l1 + e2[0] / l2, nz = e1[1] / l1 + e2[1] / l2; const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l;
      const m = Math.min(3, 1 / Math.max(0.35, nx * e1[0] / l1 + nz * e1[1] / l1));
      return [p[0] + nx * d * m, p[1] + nz * d * m];
    });
  };
  // ---- modeled parts, one mesh colored by vertex: colors are hex, faces wound to match their normals ----
  const RGB = new Map(), rgb = (h) => { let c = RGB.get(h); if (!c) { const k = new THREE.Color(h); RGB.set(h, c = [k.r, k.g, k.b]); } return c; };
  const tri = (A, B2, C, n, col, mat = TRIM) => {
    const b = batch(mat), ux = B2[0] - A[0], uy = B2[1] - A[1], uz = B2[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
    if ((uy * vz - uz * vy) * n[0] + (uz * vx - ux * vz) * n[1] + (ux * vy - uy * vx) * n[2] < 0) [B2, C] = [C, B2];
    const k = rgb(col); for (const v of [A, B2, C]) { b.p.push(...v); b.n.push(...n); b.u.push(0, 0); b.c.push(...k); }
  };
  const quad = (a, b, c, d, n, col, mat) => { tri(a, b, c, n, col, mat); tri(a, c, d, n, col, mat); };
  const UP = [0, 1, 0], DOWN = [0, -1, 0], at3 = (p, y) => [p[0], y, p[1]];
  const face = (p, q, y0, y1, col, mat) => { const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz); if (l > 0.01 && y1 > y0) quad(at3(p, y0), at3(q, y0), at3(q, y1), at3(p, y1), [dz / l, 0, -dx / l], col, mat); };
  const flatTop = (pts, y, col, n = UP, mat) => { const f = THREE.ShapeUtils.triangulateShape(pts.map((q) => new THREE.Vector2(q[0], q[1])), []); for (const t of f) tri(...t.map((i) => at3(pts[i], y)), n, col, mat); };
  // a closed block on a ring; a box by its center, its direction, its length and width
  const block = (pts, y0, y1, col, top = col, under = false) => { const o = outward(pts); o.forEach((p, i) => face(p, o[(i + 1) % o.length], y0, y1, col)); if (top != null) flatTop(o, y1, top); if (under) flatTop(o, y0, col, DOWN); };
  const box = (x, z, ux, uz, lu, lv, y0, y1, col, top, under) => block(rectAt([x, z], ux, uz, lu, lv), y0, y1, col, top, under);
  // a band standing d m proud of a wall; a parapet with its coping and inner face
  const band = (pts, y0, y1, d, col) => {
    const o = outward(pts), r = grow(o, d);
    o.forEach((p, i) => { const j = (i + 1) % o.length; if (Math.hypot(o[j][0] - p[0], o[j][1] - p[1]) < 0.02) return; face(r[i], r[j], y0, y1, col); quad(at3(p, y1), at3(o[j], y1), at3(r[j], y1), at3(r[i], y1), UP, col); quad(at3(p, y0), at3(o[j], y0), at3(r[j], y0), at3(r[i], y0), DOWN, col); });
  };
  const parapet = (pts, y, d, col, h = 1.1, below = 0.7) => {
    const o = outward(pts), r = grow(o, d), q = grow(o, -0.3);
    o.forEach((p, i) => { const j = (i + 1) % o.length; if (Math.hypot(o[j][0] - p[0], o[j][1] - p[1]) < 0.02) return; face(r[i], r[j], y - below, y + h, col); face(q[j], q[i], y, y + h, col);
      quad(at3(q[i], y + h), at3(q[j], y + h), at3(r[j], y + h), at3(r[i], y + h), UP, col); quad(at3(p, y - below), at3(o[j], y - below), at3(r[j], y - below), at3(r[i], y - below), DOWN, col); });
  };
  // the piers on a wall: one at every bay line and one wrapped round each corner, w wide and d deep; thin ones between
  const piers = (pts, y0, y1, bay, w, d, col, { minor = 0, mw = 0.2, md = 0.15, sel = null, corners = true } = {}) => {
    const o = outward(pts), n = o.length, E = o.map((p, i) => { const q = o[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-6; return { p, l, u: [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n: [(q[1] - p[1]) / l, -(q[0] - p[0]) / l] }; });
    const pier = (e, s, ww, dd) => {
      const a = [e.p[0] + e.u[0] * (s - ww / 2), e.p[1] + e.u[1] * (s - ww / 2)], b = [a[0] + e.u[0] * ww, a[1] + e.u[1] * ww], a2 = [a[0] + e.n[0] * dd, a[1] + e.n[1] * dd], b2 = [b[0] + e.n[0] * dd, b[1] + e.n[1] * dd];
      face(a, a2, y0, y1, col); face(a2, b2, y0, y1, col); face(b2, b, y0, y1, col);
    };
    E.forEach((e, i) => {
      const on = !sel || sel(e.l, e.n);
      if (on && e.l > 2.2) { const k = Math.max(1, Math.round(e.l / bay)), g = e.l / k; for (let j = 0; j < k; j++) { if (j) pier(e, j * g, w, d); for (let m = 1; m <= minor; m++) pier(e, (j + m / (minor + 1)) * g, mw, md); } }
      const f = E[(i + n - 1) % n]; if (!corners || !(on || (sel && sel(f.l, f.n))) || e.u[0] * f.u[0] + e.u[1] * f.u[1] > 0.82) return;
      const cw = Math.min(w, e.l / 2, f.l / 2), P0 = e.p, dn = f.u[0] * e.u[1] - f.u[1] * e.u[0], k = 1 / Math.max(0.35, 1 + f.n[0] * e.n[0] + f.n[1] * e.n[1]), m = [P0[0] + (f.n[0] + e.n[0]) * d * k, P0[1] + (f.n[1] + e.n[1]) * d * k];
      if (dn < 0) return;      // (an inside corner needs no pier)
      const a = [P0[0] - f.u[0] * cw, P0[1] - f.u[1] * cw], b = [P0[0] + e.u[0] * cw, P0[1] + e.u[1] * cw], a2 = [a[0] + f.n[0] * d, a[1] + f.n[1] * d], b2 = [b[0] + e.n[0] * d, b[1] + e.n[1] * d];
      face(a, a2, y0, y1, col); face(a2, m, y0, y1, col); face(m, b2, y0, y1, col); face(b2, b, y0, y1, col);
    });
  };
  // round-headed openings along a wall: in each bay a plate d m proud from the arch up to yTop, with the arch's soffit
  const arches = (pts, bay, w, yTop, d, col, { sel = null, rise = 1, lift = 0.5 } = {}) => {
    const o = outward(pts), n = o.length;
    for (let i = 0; i < n; i++) {
      const p = o[i], q = o[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 3) continue;
      const u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], nn = [u[1], -u[0]]; if (sel && !sel(l, nn)) continue;
      const k = Math.max(1, Math.round(l / bay)), g = l / k, r = (g - w) / 2, S = 10;
      const V = (s, y, dd) => [p[0] + u[0] * s + nn[0] * dd, y, p[1] + u[1] * s + nn[1] * dd];
      for (let j = 0; j < k; j++) {
        const c = (j + 0.5) * g, A = (t) => [c - r * Math.cos(t), yTop - lift - r * rise + r * rise * Math.sin(t)];
        for (let m = 0; m < S; m++) {
          const [s0, h0] = A(Math.PI * m / S), [s1, h1] = A(Math.PI * (m + 1) / S), t = Math.PI * (m + 0.5) / S;
          quad(V(s0, h0, d), V(s1, h1, d), V(s1, yTop, d), V(s0, yTop, d), [nn[0], 0, nn[1]], col);
          quad(V(s0, h0, 0), V(s1, h1, 0), V(s1, h1, d), V(s0, h0, d), [u[0] * Math.cos(t), -Math.sin(t), u[1] * Math.cos(t)], col);
        }
      }
    }
  };
  // a framed wall: windows, piers, a band at every `every` floors and thinner ones between
  const facade = (pts, y0, y1, tex, { bay, floors, w = 0.8, d = 0.4, col, every = 1, bh = 0.6, bd = 0.25, slim = 0, minor = 0, sel = null, vert = {} }) => {
    const fh = (y1 - y0) / floors;
    walls(pts, y0, y1, tex, { fit: bay, fh, vb: y0, sel });
    piers(pts, y0, y1, bay, w, d, col, { minor, sel, ...vert });
    if (!sel) for (let k = 1; k < floors; k++) { const h = k % every ? slim : bh; if (h) band(pts, y0 + k * fh - h / 2, y0 + k * fh + h / 2, k % every ? 0.1 : bd, col); }
    else for (let k = 1; k < floors; k++) bandOn(pts, y0 + k * fh - bh / 2, y0 + k * fh + bh / 2, bd, col, sel);
  };
  const bandOn = (pts, y0, y1, d, col, sel) => { const o = outward(pts); o.forEach((p, i) => { const q = o[(i + 1) % o.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l]; if (!sel(l, n)) return; const a = [p[0] + n[0] * d, p[1] + n[1] * d], b = [q[0] + n[0] * d, q[1] + n[1] * d]; face(p, a, y0, y1, col); face(a, b, y0, y1, col); face(b, q, y0, y1, col); quad(at3(p, y1), at3(q, y1), at3(b, y1), at3(a, y1), UP, col); quad(at3(p, y0), at3(q, y0), at3(b, y0), at3(a, y0), DOWN, col); }); };
  // the street floor: shopfronts between piers under a sign band, some bays with a fabric awning
  const shopBase = (pts, y1, { bay = 5.5, w = 0.9, d = 0.4, col, awn = null }) => {
    walls(pts, 0, y1, "shops", { fit: bay }); piers(pts, 0, y1, bay, w, d, col); band(pts, y1 - 0.9, y1, d + 0.12, col);
    if (awn == null) return;
    const o = outward(pts);
    o.forEach((p, i) => {
      const q = o[(i + 1) % o.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), k = Math.round(l / bay), g = l / k; if (l < 12) return;
      const u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [u[1], -u[0]], V = (s, y, dd) => [p[0] + u[0] * s + n[0] * dd, y, p[1] + u[1] * s + n[1] * dd];
      for (let j = 0; j < k; j++) if (rnd() < 0.45) { const a = j * g + w / 2 + 0.1, b = (j + 1) * g - w / 2 - 0.1; quad(V(a, 4.3, 0), V(b, 4.3, 0), V(b, 3.3, d + 1.3), V(a, 3.3, d + 1.3), [n[0] * 0.6, 0.8, n[1] * 0.6], awn); quad(V(a, 3.3, d + 1.3), V(b, 3.3, d + 1.3), V(b, 3.0, d + 1.3), V(a, 3.0, d + 1.3), [n[0], 0, n[1]], awn); quad(V(a, 4.28, 0), V(b, 4.28, 0), V(b, 3.28, d + 1.3), V(a, 3.28, d + 1.3), [-n[0] * 0.6, -0.8, -n[1] * 0.6], awn); }
    });
  };
  // balconies stacked on the wall p-q at fraction f: slabs with a railing round three sides
  const balconies = (p, q, f, y0, y1, step, wide = 3.6, deep = 1.7, col = "#4a4d50", out = null) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; let n = [u[1], -u[0]]; if (out && (n[0] * out[0] + n[1] * out[1]) < 0) n = [-n[0], -n[1]];
    const V = (s, dd) => [p[0] + u[0] * (l * f + s) + n[0] * dd, p[1] + u[1] * (l * f + s) + n[1] * dd], r = [V(-wide / 2, 0), V(wide / 2, 0), V(wide / 2, deep), V(-wide / 2, deep)];
    for (let y = y0; y <= y1; y += step) { block(r, y - 0.22, y, col, "#b9b5ad", true); railing([r[1], r[2], r[3], r[0]], y); }
  };
  const railing = (line, y) => { const b = batch(MATS.railing); for (let i = 0; i + 1 < line.length; i++) { const p = line[i], q = line[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / l, 0, -(q[0] - p[0]) / l]; for (const [v, yy, uu, vv] of [[p, y, 0, 0], [q, y, l / 1.8, 0], [q, y + 1.05, l / 1.8, 1], [p, y, 0, 0], [q, y + 1.05, l / 1.8, 1], [p, y + 1.05, 0, 1]]) { b.p.push(v[0], yy, v[1]); b.n.push(...n); b.u.push(uu, vv); b.c.push(1, 1, 1); } } };
  // a corner of a ring rounded to radius r
  const fillet = (ring, i, r, k = 8) => {
    const n = ring.length, P0 = ring[i], a = ring[(i + n - 1) % n], b = ring[(i + 1) % n], la = Math.hypot(a[0] - P0[0], a[1] - P0[1]), lb = Math.hypot(b[0] - P0[0], b[1] - P0[1]);
    const ua = [(a[0] - P0[0]) / la, (a[1] - P0[1]) / la], ub = [(b[0] - P0[0]) / lb, (b[1] - P0[1]) / lb], half = Math.acos(ua[0] * ub[0] + ua[1] * ub[1]) / 2, t = r / Math.tan(half);
    const bx = ua[0] + ub[0], bz = ua[1] + ub[1], bl = Math.hypot(bx, bz), c = [P0[0] + bx / bl * r / Math.sin(half), P0[1] + bz / bl * r / Math.sin(half)];
    const s = [P0[0] + ua[0] * t, P0[1] + ua[1] * t], e = [P0[0] + ub[0] * t, P0[1] + ub[1] * t], a0 = Math.atan2(s[1] - c[1], s[0] - c[0]); let da = Math.atan2(e[1] - c[1], e[0] - c[0]) - a0; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
    const arc = Array.from({ length: k + 1 }, (_, j) => [c[0] + r * Math.cos(a0 + da * j / k), c[1] + r * Math.sin(a0 + da * j / k)]);
    return { ring: [...ring.slice(0, i), ...arc, ...ring.slice(i + 1)], arc };
  };
  const quadAt = ([a, b, c, d], t0, t1) => { const m = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; return [m(a, d, t0), m(b, c, t0), m(b, c, t1), m(a, d, t1)]; };
  // roofs: a mechanical screen of ribbed metal with units inside, sedum, planters and small trees, pools with loungers
  const longAxis = (pts) => { let best = [1, 0], m = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > m) { m = l; best = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; } }); return best; };
  const screen = (pts, y, h, col = "#8b8f91", rib = 1.5) => {
    const o = outward(pts), q = grow(o, -0.25); o.forEach((p, i) => { const j = (i + 1) % o.length; face(p, o[j], y, y + h, col); face(q[j], q[i], y, y + h, col); quad(at3(q[i], y + h), at3(q[j], y + h), at3(o[j], y + h), at3(p, y + h), UP, col); });
    if (rib) piers(pts, y, y + h - 0.05, rib, 0.25, 0.14, col, { corners: false });
    const [ux, uz] = longAxis(o), [cx, cz] = centroid(o); flatTop(q, y + 0.35, "#9da0a1");
    for (const s of [-1, 0, 1]) { const x = cx + ux * s * 6.5, z = cz + uz * s * 6.5; if (pointIn(x + ux * 2.4, z + uz * 2.4, q) && pointIn(x - ux * 2.4, z - uz * 2.4, q)) box(x, z, ux, uz, 4.4, 2.4, y + 0.35, y + Math.min(2.6, h - 0.2), "#b9bcbc", "#85898b"); }
  };
  const sedum = (pts, y, inset = 1.6) => cap(grow(pts, -inset), y + 0.15, ROOFS.green);
  const terrace = (outer, avoid, y, { step = 6, trees = 0.4, inset = 1.8 } = {}) => {     // planters, some with a small tree, on a deck
    const inn = grow(outer, -inset), keep = avoid.map((r) => grow(r, 1.6)), [ux, uz] = longAxis(outer), [cx, cz] = centroid(outer);
    for (let i = -16; i <= 16; i++) for (let j = -16; j <= 16; j++) {
      const x = cx + ux * i * step - uz * j * step * 0.7, z = cz + uz * i * step + ux * j * step * 0.7, r = rectAt([x, z], ux, uz, 2.6 + rnd() * 2, 1.3);
      if (!r.every((p) => pointIn(p[0], p[1], inn) && !keep.some((k) => pointIn(p[0], p[1], k)))) continue;
      const v = rnd(); if (v > 0.86) continue;
      block(r, y, y + 0.6, "#a59d8f", v < 0.3 ? "#6f8a45" : "#58743a"); if (v < trees) tree(x, z, 3.4 + rnd() * 1.4, 1.25 + rnd() * 0.5, y + 0.5);
    }
  };
  const umbrella = (x, z, y, col, r = 1.5) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, b = a + Math.PI / 4; tri([x, y + 2.9, z], [x + r * Math.cos(a), y + 2.35, z + r * Math.sin(a)], [x + r * Math.cos(b), y + 2.35, z + r * Math.sin(b)], [0, 1, 0], col); tri([x, y + 2.88, z], [x + r * Math.cos(a), y + 2.33, z + r * Math.sin(a)], [x + r * Math.cos(b), y + 2.33, z + r * Math.sin(b)], DOWN, col); } box(x, z, 1, 0, 0.08, 0.08, y, y + 2.6, "#e4e2dc", null); };
  const pool = (pts, y, sides = [-1, 1]) => {
    block(grow(pts, 1.1), y, y + 0.2, "#e6e1d6"); cap(pts, y + 0.26, ROOFS.pool);
    const [ux, uz] = longAxis(pts), [cx, cz] = centroid(pts), L = Math.max(...pts.map((p) => Math.abs((p[0] - cx) * ux + (p[1] - cz) * uz))), Wd = Math.max(...pts.map((p) => Math.abs((p[1] - cz) * ux - (p[0] - cx) * uz)));
    for (const s of sides) for (let t = -L; t <= L; t += 1.7) { const x = cx + ux * t - uz * s * (Wd + 2.9), z = cz + uz * t + ux * s * (Wd + 2.9); box(x, z, -uz, ux, 1.9, 0.7, y + 0.02, y + 0.36, "#f1ede4"); if (Math.round((t + L) / 1.7) % 4 === 2) umbrella(x + ux * 0.85, z + uz * 0.85, y, "#efe9dc", 1.2); }
  };
  // street furniture: a lamp with a globe, a car
  const lamp = (x, z) => { box(x, z, 1, 0, 0.16, 0.16, 0, 4.3, "#3f5650", null); const r = 0.36, y = 4.55, e = [[r, 0], [0, r], [-r, 0], [0, -r]]; for (let i = 0; i < 4; i++) { const a = e[i], b = e[(i + 1) % 4], n = [(a[0] + b[0]) / r / 1.5, 0.5, (a[1] + b[1]) / r / 1.5]; tri([x + a[0], y, z + a[1]], [x + b[0], y, z + b[1]], [x, y + r, z], n, "#fff6e2"); tri([x + a[0], y, z + a[1]], [x + b[0], y, z + b[1]], [x, y - r, z], [n[0], -0.5, n[2]], "#fff6e2"); } };
  const car = (x, z, ux, uz) => { const c = ["#e8e8e6", "#3b4046", "#9aa0a5", "#27496b", "#7c2f2a", "#c9ccce"][Math.floor(rnd() * 6)]; box(x, z, ux, uz, 3.9, 1.7, 0.12, 0.4, "#1d1f21", null); box(x, z, ux, uz, 4.5, 1.8, 0.4, 0.95, c); box(x - ux * 0.2, z - uz * 0.2, ux, uz, 2.4, 1.55, 0.95, 1.5, "#2e363c", c); };
  const along = (line, step, off, fn) => { for (let i = 0; i + 1 < line.length; i++) { const p = line[i], q = line[i + 1], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz); for (let s = step / 2; s < l; s += step) fn(p[0] + dx * s / l - dz / l * off, p[1] + dz * s / l + dx / l * off, dx / l, dz / l); } };
  const blob = (x, z, r, y, h, col) => { const j = 0.8 + rnd() * 0.4, a0 = rnd() * 6; for (let k = 0; k < 5; k++) { const a = a0 + k * 1.2566, b = a + 1.2566, A = [x + r * Math.cos(a), y, z + r * j * Math.sin(a)], B2 = [x + r * Math.cos(b), y, z + r * j * Math.sin(b)], A1 = [x + r * 0.75 * Math.cos(a), y + h * 0.65, z + r * 0.75 * j * Math.sin(a)], B1 = [x + r * 0.75 * Math.cos(b), y + h * 0.65, z + r * 0.75 * j * Math.sin(b)], m = (a + b) / 2, n = [Math.cos(m) * 0.9, 0.4, Math.sin(m) * 0.9]; quad(A, B2, B1, A1, n, col); tri(A1, B1, [x, y + h, z], [Math.cos(m) * 0.4, 0.9, Math.sin(m) * 0.4], col); } };
  const paint = (r, y, col) => flatTop(r, y, col, UP, PAINT);
  const crosswalk = (x, z, ux, uz, len, y = 0.17) => { for (let t = -len / 2 + 0.6; t < len / 2; t += 1.2) paint(rectAt([x + ux * t, z + uz * t], ux, uz, 0.55, 3), y, "#e9e7e0"); };
  const pointIn = (x, z, pts) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, zi] = pts[i], [xj, zj] = pts[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };

  // ---- trees: a low faceted crown on a trunk, merged ----
  const ball = (d) => { const g0 = new THREE.IcosahedronGeometry(1, d), g1 = g0.index ? g0.toNonIndexed() : g0; return { p: g1.attributes.position.array, n: g1.attributes.normal.array }; }, icoB = ball(1), icoS = ball(0);
  const footprints = [];                                          // (trees keep out of the buildings)
  const tree = (x, z, h = 9 + rnd() * 4, r = 2.6 + rnd() * 1.4, y0 = 0) => {   // (y0 above 0: on a roof)
    if (!y0 && footprints.some((f) => pointIn(x, z, f))) return;
    const s0 = rnd() * 9, ball = y0 ? icoS : icoB;
    const b = batch(ROOFS.tree), t = batch(ROOFS.trunk), cy = h - r * 0.9;
    const tone = [[0.33, 0.45, 0.2], [0.29, 0.41, 0.19], [0.38, 0.48, 0.22], [0.3, 0.38, 0.2]][Math.floor(rnd() * 4)], k = 0.85 + rnd() * 0.3;
    for (let i = 0; i < ball.p.length; i += 3) {                  // lumpy (the same bump wherever faces share a corner), darker below
      const X = ball.p[i], Y = ball.p[i + 1], Z = ball.p[i + 2], q = r * (1 + 0.1 * Math.sin(X * 5 + s0) * Math.cos(Z * 4.3 + s0 * 2) + 0.08 * Math.sin(Y * 6 + s0)), d = k * (0.82 + 0.26 * Y);
      b.p.push(x + X * q, y0 + cy + Y * q * 1.12, z + Z * q); b.n.push(ball.n[i], ball.n[i + 1], ball.n[i + 2]); b.u.push(0, 0); b.c.push(tone[0] * d, tone[1] * d, tone[2] * d);
    }
    const w = 0.18;                                               // the trunk: four sides
    for (const [ax, az, bx, bz, nx, nz] of [[-w, -w, w, -w, 0, -1], [w, -w, w, w, 1, 0], [w, w, -w, w, 0, 1], [-w, w, -w, -w, -1, 0]])
      for (const [px, pz, py] of [[ax, az, 0], [bx, bz, cy], [bx, bz, 0], [ax, az, 0], [ax, az, cy], [bx, bz, cy]]) { t.p.push(x + px, y0 + py, z + pz); t.n.push(nx, 0, nz); t.u.push(0, 0); t.c.push(1, 1, 1); }
  };
  const treeLine = (line, step, off = 0, jit = 1) => {           // trees every `step` m along a polyline, `off` m to its left
    for (let i = 0; i + 1 < line.length; i++) {
      const p = line[i], q = line[i + 1], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz);
      for (let s = (i ? 0 : step / 2); s < l; s += step) tree(p[0] + dx * s / l - dz / l * off + (rnd() - 0.5) * jit, p[1] + dz * s / l + dx / l * off + (rnd() - 0.5) * jit);
    }
  };
  const treeFill = (pts, step) => {                              // trees on a jittered grid inside a polygon
    const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
    for (let x = Math.min(...xs) + step / 2; x < Math.max(...xs); x += step) for (let z = Math.min(...zs) + step / 2; z < Math.max(...zs); z += step) {
      const px = x + (rnd() - 0.5) * step * 0.7, pz = z + (rnd() - 0.5) * step * 0.7;
      if (pointIn(px, pz, pts)) tree(px, pz);
    }
  };
  const offsetLine = (line, d) => line.map((p, i) => {            // a polyline moved d m to its left
    const a = line[Math.max(i - 1, 0)], b = line[Math.min(i + 1, line.length - 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1;
    return [p[0] - dz / l * d, p[1] + dx / l * d];
  });
  const strip = (a, b) => [...a, ...[...b].reverse()];           // the polygon between two polylines

  // a curved tower's footprint: a slab `W` wide around an axis through center `c` along `u`, `Lt` long overall, its
  // middle bowed `bow` m toward the river (south) and its rounded ends cut back by `tw` (west) and `te` (east) meters
  const slab = ({ c, u, L: Lt, W, bow }, { tw = 0, te = 0, dw = 0, n = 16 } = {}) => {
    const half = (Lt - W) / 2, [ax, az] = P([c[0] - u[0] * half, c[1] - u[1] * half]), [bx2, bz2] = P([c[0] + u[0] * half, c[1] + u[1] * half]);
    const dx = bx2 - ax, dz = bz2 - az, len = Math.hypot(dx, dz);
    let nx = -dz / len, nz = dx / len; if (nz < 0) { nx = -nx; nz = -nz; }   // (toward the south, the river)
    const at = (t) => [ax + dx * t + nx * bow * 4 * t * (1 - t), az + dz * t + nz * bow * 4 * t * (1 - t)];
    const tan = (t) => { const tx = dx + nx * bow * 4 * (1 - 2 * t), tz = dz + nz * bow * 4 * (1 - 2 * t), m = Math.hypot(tx, tz); return [tx / m, tz / m]; };
    const hw = (W - dw) / 2, t0 = tw / len, t1 = 1 - te / len, side = [], other = [];
    for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, [px, pz] = at(t), [tx, tz] = tan(t); side.push([px - tz * hw, pz + tx * hw]); other.push([px + tz * hw, pz - tx * hw]); }
    const capEnd = (t, from) => { const [px, pz] = at(t), [tx, tz] = tan(t), out = []; for (let k = 1; k < 8; k++) { const a2 = from + Math.PI * k / 8; out.push([px + (Math.cos(a2) * -tz + Math.sin(a2) * tx) * hw, pz + (Math.cos(a2) * tx + Math.sin(a2) * tz) * hw]); } return out; };
    return [...side, ...capEnd(t1, 0), ...[...other].reverse(), ...capEnd(t0, Math.PI)];
  };
  // a curved tower in tiers [[y1, cut], ...] (cut: { tw, te, dw }) from the ground: blue glass ringed at every floor by a dark
  // slab with a glass rail, a planted terrace on every step
  const curved = (spec, tiers, fh) => {
    let y0 = 0;
    tiers.forEach(([y1, cut], i) => {
      const f = slab(spec, { ...cut, n: 9 }), last = i === tiers.length - 1, next = last ? null : slab(spec, { ...tiers[i + 1][1], n: 9 });
      if (i === 0) { footprints.push(f); walls(f, 0, 6, "shops", {}); }
      walls(f, Math.max(y0, 6), y1, "wBlue", { vb: 6, fh });
      cap(f, y1, last ? ROOFS.green : ROOFS.deck);
      for (let y = Math.max(y0, 6 - fh) + fh; y < y1 + 0.1; y += fh) band(f, y - 0.2, y + 0.12, 1.1, "#5a5f63");
      if (next) terrace(f, [next], y1, { step: 3.2, trees: 0.6, inset: 0.6 }); else screen(scaled(f, 0.5), y1, 3.2, "#55595c", 0);
      y0 = y1;
    });
  };

  const brick0 = "#a66a54";
  // ================= Phase 1: Subarea D =================
  if (want(1, "D")) {
    const D1T = R(FP.D1T), D1Q = R(FP.D1Q), D1W = R(FP.D1W), D2 = R(FP.D2), D3 = R(FP.D3), D4T = R(FP.D4T), D4Q = R(FP.D4Q);
    footprints.push(D1T, D1Q, grow(D2, 1.6), D3, D4T, D4Q);
    const stone = "#dcd7cc", cast = "#e6e1d6", brick = "#ab6d56", brown = "#ab7759", pale = "#cfcdc8";
    // D.1, the hotel (11 stories, 156 ft): a pale limestone flatiron with a rounded corner at Southport and Kingsbury, an
    // arched base, paired windows between piers, and the restaurant's arched top floor set back 8 m from the south face
    const D1r = fillet(R([[13.4, -170.3], [37.1, -170.3], [54.5, -187.2], [13.4, -227.6]]), 3, 3.6, 4), D1T2 = D1r.ring, D1U2 = fillet(R([[13.4, -178.2], [33.5, -178.2], [48.6, -192.6], [13.4, -227.6]]), 3, 3.6, 4).ring;
    walls(D1T2, 0, 8, "shops", { fit: 5 }); piers(D1T2, 0, 8, 5, 1.1, 0.5, stone); arches(D1T2, 5, 1.1, 8, 0.3, stone, { rise: 0.8 });
    band(D1T2, 7.9, 9, 0.85, stone); band(D1T2, 0, 0.7, 0.55, "#b9b3a6");
    facade(D1T2, 9, 42.4, "wStone", { bay: 5, floors: 9, w: 1, d: 0.4, col: stone, bh: 0.7, bd: 0.2, minor: 1 });
    band(D1T2, 12.3, 13, 0.6, stone); band(D1T2, 38.3, 38.9, 0.6, stone);
    for (const [ring, y0, y1] of [[D1T2, 0.7, 42.4], [D1U2, 43, 47.4]]) {               // (piers round the curved corner, one at each facet)
      const o = outward(ring); o.forEach((p, i) => { const a = o[(i + o.length - 1) % o.length], q = o[(i + 1) % o.length], la = Math.hypot(p[0] - a[0], p[1] - a[1]), lq = Math.hypot(q[0] - p[0], q[1] - p[1]); if (la > 3 && lq > 3) return; const ux = (p[0] - a[0]) / la + (q[0] - p[0]) / lq, uz = (p[1] - a[1]) / la + (q[1] - p[1]) / lq, l = Math.hypot(ux, uz); box(p[0], p[1], ux / l, uz / l, 0.62, 0.72, y0, y1, stone, null); });
    }
    cap(D1T2, 42.4, ROOFS.deck); parapet(D1T2, 42.4, 0.75, stone, 0.6, 0.8);
    walls(D1U2, 42.4, 47.5, "shops", { fit: 5 }); piers(D1U2, 43.05, 47.5, 5, 1, 0.3, stone); arches(D1U2, 5, 1, 47.4, 0.2, stone, { rise: 0.9 });
    cap(D1U2, 47.5, ROOFS.roof); parapet(D1U2, 47.5, 0.8, stone, 0.9, 0.7);
    screen(R(FP.D1MECH), 47.5, 3.5, "#c9c8c4");
    terrace(D1T2, [D1U2], 42.4, { step: 4, trees: 0.6, inset: 1.2 });
    band(D1r.arc.length ? [...D1r.arc, centroid(D1T2)] : D1T2, 6.2, 6.4, 1.4, "#54585a");                     // (the corner entrance's canopy)
    // its banquet wing (49 ft): the same arches, a pool deck and planting beds on its roof
    shopBase(D1Q, 6.1, { bay: 5.2, col: stone }); cap(D1Q, 6.1, ROOFS.deck);
    walls(D1W, 6.1, 15, "wStone", { fit: 5.2, fh: 8.9 }); piers(D1W, 6.1, 15, 5.2, 1.1, 0.45, stone); arches(D1W, 5.2, 1.1, 14.4, 0.25, stone); band(D1W, 6.1, 7.2, 0.3, stone);
    cap(D1W, 15, ROOFS.deck); parapet(D1W, 15, 0.8, stone);
    pool(R(FP.POOL_D1), 15); terrace(D1W, [D1T2, grow(R(FP.POOL_D1), 5)], 15, { step: 5, trees: 0.6 });
    // D.2 along Kingsbury (13 stories, 169 ft 4 in; 220 homes): red-orange brick on its long sides, pale gray at its ends and
    // round its top floors (the 12th set back), balcony stacks, over a brick arcade whose roof is a planted terrace
    const D2o = outward(D2), D2g = grow(D2, 1.6), long = (l) => l > 40, short = (l) => l <= 40;
    walls(D2g, 0, 6.3, "shops", { fit: 5.6 }); piers(D2g, 0, 6.3, 5.6, 1.2, 0.4, brick); arches(D2g, 5.6, 1.2, 6.1, 0.2, brick, { rise: 0.35, lift: 0.7 });
    band(D2g, 6, 7.1, 0.6, stone); cap(D2g, 6.9, ROOFS.deck);
    along([...D2g, D2g[0]], 3.2, 0, (x, z, ux, uz) => { box(x + uz * -0.45, z + ux * 0.45, ux, uz, 2.3, 0.6, 6.92, 7.6, "#8f5a47", "#58743a"); });
    const D2f = { bay: 5.6, floors: 9, w: 0.95, d: 0.35, bh: 0.95, bd: 0.18 };
    facade(D2, 6.9, 38.7, "wRed", { ...D2f, col: brick, sel: long, vert: { corners: false } });
    facade(D2, 6.9, 38.7, "wStone", { ...D2f, col: pale, sel: short });
    facade(D2, 38.7, 42.1, "wStone", { ...D2f, floors: 1, col: pale }); band(D2, 38.3, 39.1, 0.55, stone); cap(D2, 42.1, ROOFS.deck); parapet(D2, 42.1, 0.5, pale, 0.9, 0.6);
    const D2b = grow(D2, -1.4); facade(D2b, 42.1, 45.5, "wStone", { ...D2f, floors: 1, col: pale }); cap(D2b, 45.5, ROOFS.roof); parapet(D2b, 45.5, 0.55, stone);
    D2o.forEach((p, i) => { const q = D2o[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]); for (const f of l > 40 ? [0.035, 0.27, 0.43, 0.8, 0.965] : [0.12, 0.88]) balconies(p, q, f, 10.45, 38, 3.533, 3.4, 1.7); });
    sedum(D2b, 45.5); const D2am = R(FP.D2AM); walls(D2am, 45.5, 51.6, "shops", { fit: 6 }); piers(D2am, 45.5, 51.6, 6, 1, 0.25, "#dedcd6"); cap(D2am, 51.6, ROOFS.pale); parapet(D2am, 51.6, 0.7, "#dedcd6", 0.4, 0.8);
    screen(R(FP.D2MECH), 51.6, 2.4, "#c9c8c4"); terrace(D2b, [D2am], 45.5, { step: 4, trees: 0.75, inset: 1 });
    // D.3, the L along Southport and Cortland (8 stories, 116 ft to its penthouses; 252 homes): a warehouse of brown-orange
    // brick, its piers proud of the spandrels and up past the roof, dark balcony stacks on the square, a planted roof
    shopBase(D3, 6.1, { bay: 5.8, w: 1.2, d: 0.55, col: brown, awn: "#6e2f2b" });
    facade(D3, 6.1, 30.6, "wBrown", { bay: 5.8, floors: 7, w: 1.2, d: 0.55, col: brown, bh: 1.05, bd: 0.2 });
    band(D3, 6, 6.5, 0.8, "#c49a7c"); cap(D3, 30.6, ROOFS.deck); parapet(D3, 30.6, 0.67, brown, 1.2, 0.9); band(D3, 31.5, 31.85, 0.85, "#c49a7c"); piers(D3, 30.6, 32.5, 5.8, 1.35, 0.95, brown);
    sedum(D3, 30.6, 2);
    const D3c = R([[37.1, -110.6], [37.1, -40.2], [94.6, -40.2]]), toSq = [1, -1];
    for (const f of [0.12, 0.37, 0.62, 0.87]) { balconies(D3c[0], D3c[1], f, 9.6, 28, 3.5, 3.8, 1.8, "#3f4246", toSq); balconies(D3c[1], D3c[2], f, 9.6, 28, 3.5, 3.8, 1.8, "#3f4246", toSq); }
    const PH = FP.D3PH.map(R); PH.forEach((r, i) => { walls(r, 30.6, 35.4, "wBrown", { fit: 5.8, fh: 4.8 }); piers(r, 30.6, 35.4, 5.8, 1.6, 0.25, i ? brown : "#e2dfd8"); cap(r, 35.4, ROOFS.pale); parapet(r, 35.4, 0.4, i ? brown : "#e2dfd8", 0.4, 0.7); });
    screen(R([[45, -34.5], [66, -34.5], [66, -26.5], [45, -26.5]]), 35.4, 2, "#b9bbba"); terrace(D3, PH, 30.6, { step: 4.6, trees: 0.6, inset: 2.4 });
    // D.4, One Foundry Park (39 stories, 520 ft): a cast-stone frame over glass in tiers of five or six floors, arched at the
    // base and in the top two tiers, a rounded corner of balconies at Cortland and Kingsbury, one setback on its west side at
    // about 133 m, and a ribbed metal crown. Its podium: shops and two floors of studios to 65 ft, set back 8 m from the
    // northwest over a terrace, with the residents' pool and gardens on its roof
    const D4Q2 = clip(D4Q, P(FP.D4Q[1]), P(FP.D4Q[2]), 8.4);
    shopBase(D4Q, 6.1, { bay: 5.6, col: cast, awn: "#5c6a5a" }); cap(D4Q, 6.1, ROOFS.deck); terrace(D4Q, [D4Q2], 6.1, { step: 4.5 });
    facade(D4Q2, 6.1, 19.8, "wStone", { bay: 5.6, floors: 3, w: 0.95, d: 0.35, col: cast, bh: 0.8, bd: 0.2, minor: 1 });
    cap(D4Q2, 19.8, ROOFS.deck); parapet(D4Q2, 19.8, 0.6, cast);
    const tip = fillet(R([[167.2, -17.2], [167.2, -36.3], [187.1, -55.5], [229.2, -17.2]]), 3, 4.2), T = tip.ring;
    pool(R(FP.POOL_D4), 19.8); terrace(D4Q2, [T, grow(R(FP.POOL_D4), 5)], 19.8, { step: 5.2, trees: 0.55 });
    const tipOf = (ring) => { let i = 0; ring.forEach((p, k) => { if (p[0] > ring[i][0]) i = k; }); return fillet(ring, i, 4.2); }, Tc = clip(R([[167.2, -17.2], [167.2, -36.3], [187.1, -55.5], [229.2, -17.2]]), P([167.2, -17.2]), P([167.2, -36.3]), 4.8), top = tipOf(Tc);
    walls(T, 0, 6.1, "shops", { fit: 5.6 }); piers(T, 0, 6.1, 5.6, 1.2, 0.6, cast); band(T, 5.3, 6.3, 0.8, cast);
    walls(T, 6.3, 20.6, "wCream", { fit: 5.6, fh: 4.77 }); piers(T, 6.3, 20.6, 5.6, 1.2, 0.6, cast, { minor: 1, mw: 0.3, md: 0.2 }); arches(T, 5.6, 1.2, 20.6, 0.4, cast); for (const y of [11, 15.6]) band(T, y, y + 0.7, 0.15, cast);
    band(T, 20.5, 21.7, 0.95, cast);
    const tier = (ring, y0, y1, n, arched, lines) => {
      const fh = (y1 - y0) / n; walls(ring, y0, y1, "wCream", { fit: 5.6, fh }); piers(ring, y0, y1, 5.6, 1.15, 0.5, cast, { minor: 2, mw: 0.26, md: 0.2 });
      if (lines) for (let k = 1; k < n; k++) band(ring, y0 + k * fh - 0.28, y0 + k * fh + 0.28, 0.13, cast);
      if (arched) arches(ring, 5.6, 1.15, y1 - 0.6, 0.32, cast, { lift: 0.3 });
      band(ring, y1 - 0.75, y1 + 0.55, 0.72, cast);
    };
    tier(T, 21.7, 25.6, 1, false, false); tier(T, 25.6, 43.6, 5, false, true); tier(T, 43.6, 61.6, 5, false, true); tier(T, 61.6, 79.6, 5, false, true); tier(T, 79.6, 97.8, 5, false, true);
    tier(T, 97.8, 115.4, 5, false, false); tier(T, 115.4, 133, 5, true, false);
    cap(T, 133, ROOFS.deck); tier(top.ring, 133, 158.5, 6, true, false);
    { const step = 3.55, arc = tip.arc, near = arc.map(([x, z], i) => { const a = arc[Math.max(0, i - 1)], b = arc[Math.min(arc.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), [cx, cz] = centroid(T); let n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; if (n[0] * (x - cx) + n[1] * (z - cz) < 0) n = [-n[0], -n[1]]; return [x + n[0] * 1.5, z + n[1] * 1.5]; });
      for (let y = 29.2; y < 156; y += step) { block([...near, ...[...arc].reverse()], y - 0.24, y, "#d8d3c8", "#c4bfb4", true); railing(near, y); } }     // the corner's curved balconies
    { const To = [P([167.2, -36.3]), P([187.1, -55.5])], nw = [-1, -1]; for (const f of [0.1, 0.9]) balconies(To[0], To[1], f, 29.2, 131, 3.6, 3.2, 1.6, "#d8d3c8", nw); }
    cap(top.ring, 158.5, ROOFS.roof); const crown = grow(top.ring, -0.4); screen(crown, 159.05, 6.6, "#c3c1ba", 0.9); cap(grow(crown, -0.3), 163.8, ROOFS.roof); screen(scaled(top.ring, 0.4), 163.8, 1.85, "#a9abaa", 0);
    // Central Square: red-brick paving across the block, the great lawn, beds and a grid of trees in the gardens, a steel
    // canopy, the splash fountain, lamps with globes, umbrellas and planters
    cap(R(FP.DSITE), 0.1, ROOFS.paving);
    const lawn = R(FP.LAWN), pav = R(FP.PAVILION), [g0, g1] = [FP.GARDEN[0], FP.GARDEN[2]];
    block(grow(lawn, 0.5), 0, 0.3, "#cfc6b6"); cap(lawn, 0.36, ROOFS.lawn);
    for (let e = g0[0] + 1; e < g1[0] - 3; e += 7.5) for (let s = g0[1] + 1; s < g1[1] - 4; s += 9.5) { const r = R([[e, s], [e + 5.5, s], [e + 5.5, s + 7.5], [e, s + 7.5]]); block(r, 0, 0.5, "#a79d90", "#55703a"); for (let k = 0; k < 6; k++) { const [x, z] = P([e + 0.9 + rnd() * 3.7, s + 0.9 + rnd() * 5.7]); blob(x, z, 0.7 + rnd() * 0.4, 0.5, 0.6 + rnd() * 0.4, ["#6d8a4a", "#7d6f9c", "#c9b25a", "#54723c"][Math.floor(rnd() * 4)]); } }
    { const [a, b, c2, d] = pav, m = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], Hh = (t) => 4.2 + 1.5 * Math.abs(2 * t - 1) ** 1.6, N = 10;     // (a shallow butterfly roof on raking posts)
      const A = grow(pav, 1.2), G = A.length === 4 ? A : pav;
      for (let i = 0; i < N; i++) { const t0 = i / N, t1 = (i + 1) / N, p = [m(G[0], G[1], t0), m(G[0], G[1], t1), m(G[3], G[2], t1), m(G[3], G[2], t0)], y = [Hh(t0), Hh(t1), Hh(t1), Hh(t0)], q = p.map((v, k) => [v[0], y[k], v[1]]), lo = q.map((v) => [v[0], v[1] - 0.22, v[2]]); quad(...q, UP, i % 2 ? "#6f7f7a" : "#7c8c87"); quad(...lo, DOWN, "#566460"); quad(q[0], q[1], lo[1], lo[0], [0, 0, -1], "#4a5653"); quad(q[3], q[2], lo[2], lo[3], [0, 0, 1], "#4a5653"); }
      for (const p of [m(a, b, 0.15), m(a, b, 0.85), m(d, c2, 0.15), m(d, c2, 0.85)]) box(p[0], p[1], 1, 0, 0.32, 0.32, 0, 4.5, "#4a5653", null); }
    footprints.push(pav);
    { const [bx, bz] = P(FP.BASIN), circ = (r, n = 20) => Array.from({ length: n }, (_, i) => [bx + r * Math.cos(i / n * Math.PI * 2), bz + r * Math.sin(i / n * Math.PI * 2)]); block(circ(6), 0, 0.14, "#8f5f52"); cap(circ(5.6), 0.2, ROOFS.water); footprints.push(circ(6.5));
      for (let i = 0; i < 9; i++) { const r = i ? 3.6 : 0, a = i * Math.PI / 4, x = bx + r * Math.cos(a), z = bz + r * Math.sin(a), h = i ? 1.6 + (i % 2) * 0.8 : 3.2; for (let k = 0; k < 4; k++) { const c = k * Math.PI / 2, d = c + Math.PI / 2, q = (t, rr, y) => [x + rr * Math.cos(t), y, z + rr * Math.sin(t)]; tri(q(c, 0.16, 0.2), q(d, 0.16, 0.2), [x, h, z], [Math.cos(c + 0.785), 0.2, Math.sin(c + 0.785)], "#f2f7f9"); } } }
    treeLine(R([[47.5, -100], [47.5, -60]]), 8); treeLine(R([[78, -100], [78, -60]]), 8); treeLine(R([[50, -57.5], [104, -57.5]]), 8);
    for (let e = g0[0] + 7; e < g1[0]; e += 7.5) treeLine(R([[e, g0[1]], [e, g1[1]]]), 9.5, 0, 0.5);
    for (const [e, s] of [[44, -104], [44, -80], [44, -52], [78, -104], [104, -100], [104, -62], [78, -54], [58, -132], [72, -128], [108, -82]]) lamp(...P([e, s]));
    for (const [e, s] of [[42, -96], [42, -90], [42, -72], [42, -66], [56, -48], [62, -48], [68, -48], [74, -48], [98, -106], [103, -101], [84, -120], [89, -115]]) { const [x, z] = P([e, s]); umbrella(x, z, 0.1, e < 50 ? "#efe9dc" : "#35563f"); box(x, z, 1, 0, 0.9, 0.9, 0.7, 0.78, "#5a5f5c", "#a9a294", true); }
    // the sidewalks round the block: street trees, planting strips, lamps
    const SW = [[[9.5, -222], [9.5, -20], 0], [[14, -11.5], [224, -11.5], 0], [[12, -239], [235, -19], -4.5]];
    for (const [a, b, off] of SW) { const ln = R([a, b]); treeLine(ln, 9, off); along(ln, 9, off, (x, z, ux, uz) => { const c = [x + ux * 4.5, z + uz * 4.5]; if (!footprints.some((f) => pointIn(c[0], c[1], f))) box(c[0], c[1], ux, uz, 4.6, 1.5, 0.05, 0.38, "#9b9184", "#5d7a40"); }); along(ln, 27, off, (x, z, ux, uz) => lamp(x + ux * 1.6, z + uz * 1.6)); }
  }
  // Phase 1's streets: Southport Ave south to Cortland (wide, with green bike lanes) and Dominick St (with its turn to
  // Southport), new; and Subarea B's riverwalk
  const street = (line, w, walk, bikes) => {
    ribbon(line, walk, 0.05, ROOFS.walk); ribbon(line, w, 0.12, ROOFS.asphalt);
    along(line, 6, 0, (x, z, ux, uz) => paint(rectAt([x, z], ux, uz, 2.6, 0.14), 0.17, "#d9b25a"));
    if (bikes) for (const s of [-1, 1]) along(line, 4, s * (w / 2 - 1.1), (x, z, ux, uz) => paint(rectAt([x, z], ux, uz, 3.98, 1.5), 0.165, "#5f9a62"));
    for (const s of [-1, 1]) {
      along(line, 9, s * (walk / 2 - 3.2), (x, z, ux, uz) => box(x + ux * 4.5, z + uz * 4.5, ux, uz, 4.4, 1.3, 0.05, 0.4, "#9b9184", "#5d7a40"));
      along(line, 7.5, s * (w / 2 - (bikes ? 3.1 : 1.2)), (x, z, ux, uz) => { if (rnd() < 0.55) car(x, z, ux * s, uz * s); });
      along(line, 27, s * (walk / 2 - 3.2), (x, z) => lamp(x, z));
    }
  };
  // the river's edge: a planted bank with boulders and shrubs, the trail, its lamps and benches
  const riverwalk = (line, edge) => {
    const rw = R(line), bank = R(edge);
    cap(strip(offsetLine(rw, 2.5), bank), 0.08, ROOFS.meadow); ribbon(rw, 4.9, 0.14, ROOFS.trail);
    treeLine(rw, 9, -5, 2); treeLine(rw, 11, 7, 2);
    along(bank, 2.6, 0, (x, z) => { const v = rnd(); if (v < 0.6) blob(x + rnd() - 0.5, z + rnd() - 0.5, 0.6 + rnd() * 0.8, 0, 0.5 + rnd() * 0.6, ["#b3aca0", "#a19a8e", "#c2bbae"][Math.floor(rnd() * 3)]); });
    along(rw, 4, 4.4, (x, z) => { const v = rnd(); if (v < 0.7) blob(x + rnd() * 2 - 1, z + rnd() * 2 - 1, 0.7 + rnd() * 0.6, 0, 0.6 + rnd() * 0.6, ["#5f7d3f", "#6f8a4a", "#8a7fa3", "#7b9150"][Math.floor(rnd() * 4)]); });
    along(rw, 30, -3, (x, z) => lamp(x, z)); along(rw, 30, 3, (x, z, ux, uz) => box(x + ux * 8, z + uz * 8, ux, uz, 2.2, 0.5, 0.15, 0.6, "#8a6644"));
  };
  if (want(1, "D") || want(1, "B")) {
    const SP = R(FP.SOUTHPORT), DM = R(FP.DOMINICK);
    street(SP, 16, 29, true); street(DM, 10, 18, false);
    treeLine(SP, 9, 12); treeLine(DM, 9, 7.6); treeLine(DM, 9, -7.6);
    for (const [e, s] of [[-5, -13], [-5, -104], [-5, -128], [-5, -245]]) crosswalk(...P([e, s]), 1, 0, 15);
    crosswalk(...P([-22, -116]), 0, 1, 9);
    riverwalk(FP.RW_C.slice(0, 3), FP.BANK_C.slice(0, 3));
  }

  // ================= the later phases (from the master plan and the December 2026 renderings; simpler) =================
  // Subarea A, Foundry Park Place: 28 townhouses round a private garden: pale stone, two-story dark bays, a planted
  // terrace round a dark set-back top floor (50 ft at most)
  if (want(2, "A")) {
    for (const k of ["A_N", "A_E", "A_S", "A_W"]) {
      const r = R(FP[k]), o = outward(r); footprints.push(r);
      walls(r, 0, 10.6, "wStone", { fit: 2.6, fh: 3.53 }); band(r, 3.4, 3.65, 0.12, "#e0dbd0"); band(r, 0, 0.5, 0.15, "#b7b0a3"); cap(r, 10.6, ROOFS.deck); parapet(r, 10.6, 0.4, "#e0dbd0", 0.9, 0.6);
      o.forEach((p, i) => { const q = o[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; if (l < 20) return; const n = Math.round(l / 5.2); for (let j = 0; j < n; j++) { const s = (j + 0.5) * l / n, c = [p[0] + u[0] * s + u[1] * 0.4, p[1] + u[1] * s - u[0] * 0.4], b = rectAt(c, u[0], u[1], 2.9, 0.8); block(b, 3.5, 10.1, "#3a3b3d", "#3a3b3d", true); for (const y of [4.3, 7.6]) { const a = grow(b, 0.03), oa = outward(a); oa.forEach((g, m) => { const h = oa[(m + 1) % 4]; face([g[0] + (h[0] - g[0]) * 0.1, g[1] + (h[1] - g[1]) * 0.1], [g[0] + (h[0] - g[0]) * 0.9, g[1] + (h[1] - g[1]) * 0.9], y, y + 1.9, "#8299a8"); }); } } });
      const up = grow(r, -2.6); block(up, 10.6, 13.8, "#626364", "#808384"); terrace(r, [grow(up, -1.4)], 10.6, { step: 3.4, trees: 0.25, inset: 0.4 });
    }
    const gdn = R(FP.A_GARDEN); cap(gdn, 0.12, ROOFS.lawn); treeFill(gdn, 11);
    ribbon(R(FP.ALLEY), 6, 0.12, ROOFS.asphalt);
    // the kids' park: play surfacing, a green passenger car on a deck, mounds, a timber play tower and boulders
    const kids = R(FP.KIDS), [kx, kz] = P([-79.5, -196]); cap(kids, 0.13, ROOFS.trail); block(rectAt([kx, kz], 1, 0, 19, 6), 0, 0.6, "#a5835c"); footprints.push(rectAt([kx, kz], 1, 0, 21, 8));
    box(kx, kz, 1, 0, 16.5, 2.9, 1.1, 3.9, "#2f5a45", "#8d9391", true); box(kx, kz, 1, 0, 15.5, 1.7, 3.9, 4.5, "#5d6663", "#a3a9a7"); for (const s of [-5.5, 5.5]) box(kx + s, kz, 1, 0, 2.4, 2, 0.6, 1.1, "#2b2d2e", null);
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) box(kx - 6.6 + i * 1.9, kz + s * 1.46, 1, 0, 1.1, 0.06, 2.3, 3.3, "#c3d2d8", null);
    for (const [e, s, c] of [[-84, -187, "#d8612f"], [-79, -184, "#e2b23a"], [-74, -188, "#c23f35"], [-78, -180, "#d8612f"]]) blob(...P([e, s]), 1.3, 0.14, 0.7, c);
    for (const [e, s] of [[-73, -172], [-70.5, -172], [-73, -169.5], [-70.5, -169.5]]) box(...P([e, s]), 1, 0, 0.25, 0.25, 0.1, 3.6, "#9a6b42", null); box(...P([-71.75, -170.75]), 1, 0, 3, 3, 1.6, 1.8, "#a87a4e", "#a87a4e", true); block(R([[-73.4, -172.4], [-70.1, -172.4], [-70.1, -169.1], [-73.4, -169.1]]), 3.6, 3.8, "#b5895b", "#b5895b", true);
    for (let i = 0; i < 12; i++) blob(...P([-90 + i * 1.7, -190.5 + Math.sin(i) * 0.7]), 0.7, 0.13, 0.7, "#b3aca0"); treeLine(kids, 7, 1.5, 1);
  }
  // Subarea B: 19 houses on the river (55 ft at most): brick, limestone and gray fronts in turn on Dominick St, dark set-back top
  // floors with terraces, stoops down to gardens on the river
  if (want(2, "B")) {
    const { w0, e0, w1, e1 } = FP.B_ROW, lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    for (let i = 0; i < 19; i++) {
      const t0 = i / 19 + 0.002, t1 = (i + 1) / 19 - 0.002, fa = lerp(e0, e1, t0), fb = lerp(e0, e1, t1), ba = lerp(w0, w1, t0), bb = lerp(w0, w1, t1), Q = (f0, f1) => R([lerp(fa, ba, f0), lerp(fb, bb, f0), lerp(fb, bb, f1), lerp(fa, ba, f1)]);
      const k = [0, 1, 2, 1, 0, 2][i % 6], tone = ["#a66a54", "#dcd7cc", "#8d8a85"][k], h = [10.8, 11.2, 10.5][(i * 2) % 3], r = Q(0, 0.56), up = Q(0.1, 0.46);
      footprints.push(r); walls(r, 0, h, k ? "wStone" : "wRed", { fit: 2.9, fh: h / 3, tint: k === 2 ? [0.55, 0.55, 0.56] : [1, 1, 1] }); band(r, 0, 0.6, 0.12, tone); band(r, h / 3 - 0.15, h / 3 + 0.15, 0.1, tone); cap(r, h, ROOFS.deck); parapet(r, h, 0.3, tone, 0.8, 0.7);
      block(up, h, h + 3, "#3f4144", "#6f7274"); block(Q(0.24, 0.32), h + 3, h + 3.5, "#8d9193");
      block(Q(0.56, 0.62), 0, 1.9, tone, "#cfc9bc"); block(Q(0.62, 0.655), 0, 1.25, "#cfc9bc"); block(Q(0.655, 0.69), 0, 0.6, "#cfc9bc");
      cap(Q(0.7, 0.98), 0.12, ROOFS.lawn); const [x, z] = centroid(Q(0.8, 0.95)); if (i % 2) blob(x, z, 1.4, 0.1, 1.3, "#5f7d3f");
    }
  }
  // Subarea C: three slabs along Southport, 12, 20 and 25 stories, getting taller to the south: C.1 and C.2 in copper-colored
  // frames, C.3 in black, over podiums of shops and terraces. C.2 steps down 3 floors at its south end, C.3 at its north;
  // Crescent Park and the dog park between them and the river, and its riverwalk
  if (want(2, "C")) {
    const copper = "#a96f59", black = "#5a6168", C1P = R(FP.C1P), C2P = R(FP.C2P), C3P = R(FP.C3P), C1T = R(FP.C1T), C2T = R(FP.C2T), C3T = R(FP.C3T);
    footprints.push(C1P, C2P, C3P);
    shopBase(C1P, 5.6, { bay: 5.5, w: 1.1, col: brick0 }); facade(C1P, 5.6, 15, "wRed", { bay: 5.5, floors: 3, w: 1.1, d: 0.4, col: brick0, bh: 0.9 }); cap(C1P, 15, ROOFS.deck); parapet(C1P, 15, 0.55, "#c49a7c");
    for (const r of [C2P, C3P]) { walls(r, 0, 12, "wBlack", { fit: 7.4, fh: 6 }); piers(r, 0, 12, 7.4, 1.2, 0.6, "#cfcac0"); band(r, 5.4, 6.4, 0.5, "#cfcac0"); cap(r, 12, ROOFS.deck); parapet(r, 12, 0.75, "#cfcac0", 1, 1.1); }
    const slabTower = (ring, y0, yl, h, fh, tex, col, t0, t1, bay, every) => {       // (all of it to yl, the part t0-t1 to h)
      const f = (a, b) => Math.round((b - a) / fh), main = quadAt(ring, t0, t1), o = { bay, w: 1, d: 0.5, col, every, bh: 0.95, bd: 0.4, slim: 0.35, minor: 1 };
      facade(ring, y0, yl, tex, { ...o, floors: f(y0, yl) }); parapet(ring, yl, 0.62, col); cap(ring, yl, h > yl ? ROOFS.deck : ROOFS.roof); if (h > yl) { terrace(ring, [main], yl, { step: 3.6, trees: 0.7 }); facade(main, yl, h, tex, { ...o, floors: f(yl, h) }); cap(main, h, ROOFS.roof); parapet(main, h, 0.62, col); }
      sedum(main, h, 1.4); return main;
    };
    const m1 = slabTower(C1T, 15, 44, 44, 3.3, "wCopper", copper, 0, 1, 7.4, 2), m2 = slabTower(C2T, 12, 59, 70, 3.35, "wCopper", copper, 0, 0.857, 7.2, 2), m3 = slabTower(C3T, 12, 76.5, 87, 3.4, "wBlack", black, 0.123, 1, 4.6, 4);
    screen(scaled(quadAt(m1, 0.1, 0.8), 0.72), 44, 4, "#94604e"); screen(quadAt(m2, 0.02, 0.62), 70, 4.6, copper); screen(quadAt(m3, 0.4, 0.98), 87, 4.6, "#454a4f");
    terrace(C1P, [C1T], 15, { step: 5, trees: 0.4 }); terrace(C2P, [C2T], 12, { step: 5, trees: 0.4 }); terrace(C3P, [C3T], 12, { step: 5, trees: 0.4 });
    const cres = R(FP.CRESCENT); cap(cres, 0.12, ROOFS.lawn); treeFill(cres, 13); ribbon(R([[-60, -117], [-74, -96], [-73, -62], [-61, -24]]), 2.6, 0.16, ROOFS.trail);
    riverwalk(FP.RW_C.slice(2), FP.BANK_C.slice(2));
  }
  // Subarea E, south of Cortland along the river: E.1 (30 stories, a copper frame with a glass side of balconies to the south) by
  // the bridge, E.2 (7, black), the curved E.3 (24) and E.4 (21) in blue glass, the brick office building E.5 (5) and the black E.6
  // (9); Foundry Point at the tip and the riverwalk, which carries the 606
  if (want(2, "E")) {
    const E1P = R(FP.E1P), E2 = R(FP.E2), E5 = R(FP.E5), E6T = R(FP.E6T), E6P = R(FP.E6P), E3P = R(FP.E3P), E4P = R(FP.E4P), copper = "#a96f59", black = "#585e64", E1N = R(FP.E1T[0]), E1S = R(FP.E1T[1]);
    footprints.push(E1P, E2, E5, E6P, E3P, E4P);
    const low = (r, y1, tex, col, floors, bay, top = "green") => { shopBase(r, 5.6, { bay, w: 1, col }); facade(r, 5.6, y1, tex, { bay, floors, w: 1, d: 0.45, col, bh: 0.9, bd: 0.25 }); cap(r, y1, ROOFS[top === "green" ? "roof" : "deck"]); parapet(r, y1, 0.6, col); if (top === "green") sedum(r, y1); };
    low(E1P, 9.6, "wCopper", copper, 1, 6.4, "deck");
    facade(E1N, 9.6, 104, "wCopper", { bay: 7.4, floors: 28, w: 1.15, d: 0.6, col: copper, every: 7, bh: 1.1, bd: 0.5, slim: 0.35, minor: 1 }); cap(E1N, 104, ROOFS.roof); parapet(E1N, 104, 0.72, copper, 2.2, 1.6); screen(scaled(E1N, 0.5), 104, 5, "#8b8f91");
    walls(E1S, 9.6, 93.9, "wBlue", { fit: 5.6, fh: 3.37 }); cap(E1S, 93.9, ROOFS.deck); terrace(E1S, [E1N], 93.9, { step: 3.5, trees: 0.7 });
    for (let y = 9.6 + 3.37; y < 95; y += 3.37) band(grow(E1S, -0.05), y - 0.25, y + 0.1, 0.95, "#4a4d50");
    terrace(E1P, [E1N, E1S], 9.6, { step: 5 });
    low(E2, 27, "wBlack", black, 6, 6.4); { const r = scaled(E2, 0.42); block(r, 27, 30.6, "#d6d1c6", "#c9c5bc"); terrace(E2, [r], 27, { step: 5.5 }); }
    low(E5, 22, "wBrown", "#ab7759", 4, 6.2); screen(scaled(E5, 0.35), 22, 3, "#6d6f70");
    low(E6P, 9, "wBlack", black, 1, 6, "deck"); facade(E6T, 9, 33, "wBlack", { bay: 6, floors: 6, w: 0.9, d: 0.5, col: black, bh: 0.9, bd: 0.4, minor: 1 }); cap(E6T, 33, ROOFS.roof); parapet(E6T, 33, 0.62, black); sedum(E6T, 33); screen(scaled(E6T, 0.4), 33, 3, "#a9abaa"); terrace(E6P, [E6T], 9);
    const e3 = slab(FP.E3, { n: 9 }), e4 = slab(FP.E4, { n: 9 });
    low(E3P, 8.4, "wBlack", "#55534f", 1, 6, "deck"); low(E4P, 8.4, "wBlack", "#55534f", 1, 6, "deck"); terrace(E3P, [grow(e3, 1)], 8.4); terrace(E4P, [grow(e4, 1)], 8.4);
    curved(FP.E3, [[79.5, {}], [83, { tw: 3.8, te: 3.8, dw: 2 }], [86.5, { tw: 7.6, te: 7.6, dw: 4 }]], 3.5);
    curved(FP.E4, [[65.5, {}], [69, { te: 6.8 }], [72.5, { te: 13.6 }], [76, { te: 20.4 }]], 3.5);
    const pt = R(FP.POINT); cap(pt, 0.12, ROOFS.lawn); treeFill(pt, 12); ribbon(R([[-46, 100], [-28, 110], [-8, 112], [3, 122]]), 2.6, 0.16, ROOFS.trail);
    riverwalk(FP.RW_E, FP.BANK_E); treeLine(R([[0, 9], [200, 9]]), 9); treeLine(R([[4, 14], [200, 14]]), 9);
  }
  // Subarea F, across the river: the office building F.1 (12 stories): five garage levels of pale spandrels over copper-colored
  // screens, then bronze fins between pale slabs; and F.2 (35 stories), a black frame over sky-reflecting glass, stepping down
  // twice at its river end, on a six-story podium framed in white with the pool deck on its roof; the green, the riverwalk
  if (want(2, "F")) {
    const F1P = R(FP.F1P), F1 = R(FP.F1), F2P = R(FP.F2P), F2T = R(FP.F2T), black = "#586067", white = "#dedbd3", lvl = 2.8;
    footprints.push(F1P, F2P);
    walls(F1P, 0, 14, "garage"); for (let k = 0; k <= 5; k++) band(F1P, Math.max(0, k * lvl - 0.55), k * lvl + (k === 5 ? 1 : 0.65), 0.35, "#cbc6bc"); piers(F1P, 0, 14, 9, 0.7, 0.2, "#bdb8ae");
    cap(F1P, 14, ROOFS.deck); terrace(F1P, [F1], 14, { step: 5 });
    walls(F1, 14, 50, "wOffice", { fit: 6, fh: 4 }); piers(F1, 14, 50, 6, 0.75, 0.3, "#8d6150", { minor: 2, mw: 0.45, md: 0.24 }); for (let k = 1; k < 9; k++) band(F1, 14 + k * 4 - 0.3, 14 + k * 4 + 0.3, 0.5, "#d3cec4"); band(F1, 14, 14.6, 0.5, "#d3cec4");
    cap(F1, 50, ROOFS.roof); parapet(F1, 50, 0.6, "#5a4a42", 1.4, 1.3); sedum(F1, 50, 2.5); screen(scaled(F1, 0.42), 50, 4.6, "#a9a7a2");
    shopBase(F2P, 6.5, { bay: 7.2, w: 1.1, d: 0.55, col: white }); facade(F2P, 6.5, 26, "wBlack", { bay: 7.2, floors: 5, w: 1.1, d: 0.55, col: white, bh: 0.9, bd: 0.4, minor: 1 }); cap(F2P, 26, ROOFS.deck); parapet(F2P, 26, 0.75, white, 1.1, 1.2);
    const parts = [[1, 26, 77.2, 15], [0.9, 77.2, 111.3, 10], [0.8, 111.3, 122, 3]];
    parts.forEach(([t, y0, y1, floors], i) => {
      const r = quadAt(F2T, 0, t); facade(r, y0, y1, "wBlack", { bay: 6.4, floors, w: 0.8, d: 0.55, col: black, every: 5, bh: 1, bd: 0.45, slim: 0.32, minor: 1 });
      cap(r, y1, i === 2 ? ROOFS.roof : ROOFS.deck); parapet(r, y1, 0.68, black, 1.1, 0.8);
      if (i < 2) terrace(r, [quadAt(F2T, 0, parts[i + 1][0])], y1, { step: 3.4, trees: 0.7, inset: 1.2 });
      else { sedum(r, y1); screen(quadAt(scaled(r, 0.78), 0.06, 0.8), y1, 5, "#454a4f"); }
    });
    const [sx, sz] = [0.884, -0.467], pools = FP.F2POOLS.map((c) => R(rectAt(c, sx, sz, 22, 8)));
    for (const r of pools) pool(r, 26);
    terrace(F2P, [F2T, ...pools.map((r) => grow(r, 5))], 26, { step: 5, trees: 0.65 });
    const fg = R(FP.FGREEN); cap(fg, 0.12, ROOFS.lawn); treeFill(fg, 11);
    riverwalk(FP.RW_F, FP.BANK_F);
  }

  // ---- the merged meshes ----
  for (const [mat, b] of B) {
    if (!b.p.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3));
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = !mat.transparent && mat !== ROOFS.lawn && mat !== ROOFS.paving && mat !== PAINT; m.receiveShadow = true;
    g.add(m);
  }
  return g;
}
