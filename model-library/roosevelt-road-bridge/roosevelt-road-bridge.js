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
 *   - Deck edges: 33 LiDAR cross-sections: 33-34.5 m wide on the fill both sides of the river, 30 m over the yards,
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
 *   - The deck's layout (drawn on a 33 m section and squeezed on the narrower ones): 4.3 m sidewalks and three 3.9 m lanes
 *     each way; lamp posts every 28 m; obelisks at the abutments and the bare pier
 *     corners; pilasters every 7.5 m on the retaining walls; parapets 0.95 m.
 *   - North side, Wells St to the Rock Island tracks: the sidewalk rises from the deck (7.4-8.0) to Roosevelt
 *     Collection's deck (8.4) at its south face (its site ring), 1.3-2.4 m north of the deck's own edge, on fill, so
 *     its podium wall is covered. East of the tracks a flat apron at deck level reaches Target's south wall (41.86758).
 *   - The piers and fill are drawn solid; the lower Clark St portals are dark panels.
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
 * Sources: model-library/roosevelt-road-bridge/roosevelt-road-bridge.md. Counts (model-library/roosevelt-road-bridge/refs/export-glb.mjs): 12,835 triangles counting
 * the 193 instances (lamp posts, obelisks, pilasters), 21 materials (22 with previewWater), one mesh per material, two
 * canvas textures of 1024 x 128; builds in about 15 ms. The same figures are in the group's userData.counts.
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
  [XW, X_ABUT_W, "fill", 16.5], [X_ABUT_W, X_PIER_W0, "viaduct", 15], [X_PIER_W0, X_PIER_W1, "pier", 14.8], [X_PIER_W1, X_PIER_E0, "bascule", 13.8],
  [X_PIER_E0, X_PIER_E1, "pier", 14.8], [X_PIER_E1, X_B2, "bridge", 16.5], [X_B2, X_WELLS0, "fill", 16.5], [X_WELLS0, X_WELLS1, "bridge", 16.5],
  [X_WELLS1, X_RI0, "fill", 16.5], [X_RI0, X_RI1, "bridge", 16.5], [X_RI1, XE, "fill", 16.5]];
const CLARK_N = [333.5, 362], CLARK_S = [341.5, 367], LUMBER = [-49, -41], TARGET_Z = -24.2;   // the south edge of the Target model (163 m south of 41.86900)
const JUNCTIONS = [[CANAL - 11, CANAL + 11], [CLARK_N[0], CLARK_S[1]]];   // one plain slab each: Canal St, Clark St
const CLARK_N_WEST = [[-35, 6.6], [-66, 6.6], [-95, 5.25], [-125, 3.85], [-152, 2.6], [-180, 1.3], [-208, 0]];   // the west ramp along Target's east wall
const RC_DECK = 8.4, RC_LINE = [[117.3, -20.55], [250.0, -22.8]];       // Roosevelt Collection's south face (its site ring) and deck
const rcZ = (x) => lerp(RC_LINE[0][1], RC_LINE[1][1], (x - RC_LINE[0][0]) / (RC_LINE[1][0] - RC_LINE[0][0]));
const HOUSES = [[X(-87.63510), Z(41.867155)], [X(-87.63432), Z(41.867485)]];   // south-west, north-east
const STATIONS = [...new Set([...PROFILE.map((p) => p[0]), ...SPANS.flatMap((s) => [s[0], s[1]]), CANAL - 11, CANAL + 11, ...LUMBER, ...CLARK_N, ...CLARK_S,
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
  const xs = [XW - 2, CANAL, X_ABUT_W, X_PIER_W0, 27, 119, 252, 360, XE + 2];
  const main = [...xs.map((x) => [x, zc(x) - 17.6]), ...xs.slice().reverse().map((x) => [x, zc(x) + 17.6])];
  return [main, rect(X_PIER_W0 - 2, X_PIER_E1 + 2, -24, 24), rect(CLARK_S[0] - 1, CLARK_S[1] + 7.5, 8, 252), rect(CLARK_N[0] - 1, CLARK_N[1] + 1, -219, -20),
    rect(X_RI1 - 1, CLARK_N[0] + 1, TARGET_Z - 0.5, -20), rect(LUMBER[0] - 1, -32, 14, 94), rect(CANAL - 12, CANAL + 12, -33, -10), rect(CANAL - 12, CANAL + 12, 20, 43),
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
  return [line("abutment", X_ABUT_W, X_ABUT_W, 15), ...BENTS.map(([n, s]) => line("bent", n, s, 14.2)), line("pier", X_PIER_W0, X_PIER_W0, 14.8), line("pier", X_PIER_W1, X_PIER_W1, 14.8),
    line("pier", X_PIER_E0, X_PIER_E0, 14.8), line("abutment", X_PIER_E1, X_PIER_E1, 16.5), line("abutment", X_B2, X_B2, 16.5), line("abutment", X_WELLS0, X_WELLS0, 16.5),
    line("abutment", X_WELLS1, X_WELLS1, 16.5), line("abutment", X_RI0, X_RI0, 16.5), line("bent", X_RI_PIER, X_RI_PIER, 15.7), line("abutment", X_RI1, X_RI1, 16.5)];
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
  const roadTop = (secs, name = "road") => {      // the marked road surface: u across (edge a to edge b), v along (12 m a tile)
    let v = 0; const b = bat(name);
    for (let i = 0; i < secs.length - 1; i++) {
      const p = secs[i], q = secs[i + 1], d = Math.hypot(q.a[0] - p.a[0], q.a[1] - p.a[1]) / 12;
      quad(b, [p.a[0], p.top, p.a[1]], [q.a[0], q.top, q.a[1]], [q.b[0], q.top, q.b[1]], [p.b[0], p.top, p.b[1]], [[0, v], [0, v + d], [1, v + d], [1, v]]); v += d;
    }
  };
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
  const conc = bat("concrete"), stone = bat("stone"), steel = bat("steel"), girder = bat("girder"), slab = bat("slab"), par = bat("parapet"), walk = bat("sidewalk"), asph = bat("asphalt"), dark = bat("portal");
  const NO_N = [[CANAL - 11, CANAL + 11], [X_WELLS1, X_RI0], [X_RI1, CLARK_N[1]]], NO_S = [[CANAL - 11, CANAL + 11], LUMBER, CLARK_S];
  const lampAt = [], obeliskAt = [], pilasterAt = [];

  // ----- Roosevelt Rd, west to east -----
  for (const [x0, x1, kind, w] of SPANS) {
    const xs = st(x0, x1), top = ew(xs, -w, w, deckY, () => BASE);
    for (const run of runs(xs, JUNCTIONS)) roadTop(ew(run, -w, w, deckY, () => BASE));
    for (const [a, c] of JUNCTIONS) { const jx = xs.filter((x) => x >= a - 0.01 && x <= c + 0.01); if (jx.length > 1) plainTop(bat("paving"), ew(jx, -w, w, deckY, () => BASE)); }
    if (kind === "fill") ribbon(conc, top, { top: false, lower: 0.03 });
    if (kind === "pier") ribbon(stone, ew(xs, -w, w, deckY, () => WB), { top: false, lower: 0.03 });
    if (kind === "viaduct" || kind === "bridge") {
      ribbon(slab, ew(xs, -w, w, deckY, (x) => deckY(x) - 0.45), { top: false, bottom: true, lower: 0.03 });
      ribbon(girder, ew(xs, -w + 0.9, w - 0.9, (x) => deckY(x) - 0.45, (x) => deckY(x) - SOFFIT), { top: false, bottom: true });
    }
    if (kind === "bascule") {
      ribbon(steel, ew(xs, -w, w, deckY, (x) => deckY(x) - 0.4), { top: false, bottom: true, lower: 0.03 });
      for (const s of [-1, 1]) {
        ribbon(steel, ew(xs, s * w, s * (w - 0.3), (x) => deckY(x) - 0.4, (x) => deckY(x) - 1.1));          // fascia
        ribbon(steel, ew(xs, s * w, s * (w - 0.1), (x) => deckY(x) + 1.1, deckY));                          // railing
      }
    } else for (const s of [-1, 1]) for (const run of runs(xs, s < 0 ? NO_N : NO_S)) {
      ribbon(par, ew(run, s * w, s * (w - 0.38), (x) => deckY(x) + 0.95, (x) => deckY(x) - (kind === "fill" || kind === "pier" ? 0.03 : 0.5)), { bottom: true });
    }
    if (kind === "fill") for (let x = x0 + 3; x < x1 - 1; x += 7.5) for (const s of [-1, 1]) {
      if ((s < 0 ? NO_N : NO_S).some(([a, c]) => x > a && x < c)) continue;
      const h = deckY(x) + 0.95 - BASE; if (h > 1.6) pilasterAt.push([x, BASE + h / 2, zc(x) + s * (w + 0.1), h]);
    }
    if (kind !== "bascule") for (let x = Math.ceil(x0 / 28) * 28; x < x1; x += 28) for (const s of [-1, 1]) if (!JUNCTIONS.some(([a, c]) => x > a - 5 && x < c + 5)) lampAt.push([x, deckY(x) + (s < 0 && x > X_WELLS1 && x < X_RI0 ? 0.4 : 0), zc(x) + s * (w - 1.3)]);
  }
  // ----- the junctions: a plain slab (above), crosswalks and stop bars on every leg, corner sidewalks with curb radii, signal masts -----
  const mark = bat("marking"), P3 = (x, off, dy = 0.07) => [x, deckY(x) + dy, zc(x) + off];
  const stripe = (xa, xb, oa, ob) => quad(mark, P3(xa, oa), P3(xb, oa), P3(xb, ob), P3(xa, ob));
  const pad = (xa, xb, oa, ob, rx, ro) => {          // a corner sidewalk; (rx, ro) is its corner in the junction, rounded
    if (Math.abs(xb - xa) < 1.5) return;
    const ox = rx === xa ? xb : xa, oo = ro === oa ? ob : oa, sx = Math.sign(ox - rx), so = Math.sign(oo - ro), r = Math.min(2.6, Math.abs(xb - xa) - 0.4, Math.abs(ob - oa) - 0.4);
    const V = [[rx, oo]]; for (let k = 0; k <= 5; k++) { const t = k / 5 * Math.PI / 2; V.push([rx + sx * r * (1 - Math.cos(t)), ro + so * r * (1 - Math.sin(t))]); } V.push([ox, ro]);
    for (let i = 0; i < V.length - 1; i++) walk.pos.push(...P3(ox, oo, 0.06), ...P3(V[i][0], V[i][1], 0.06), ...P3(V[i + 1][0], V[i + 1][1], 0.06));
  };
  const junction = (x0, x1, w, mN, mS) => {        // mN, mS: the cross street's roadway [xa, xb] at the north and south mouths
    for (const [xa, xb] of [[x0 + 0.6, x0 + 3.6], [x1 - 3.6, x1 - 0.6]]) for (let o = -11.6; o < 11.2; o += 1.6) stripe(xa, xb, o, o + 0.7);    // across Roosevelt Rd
    stripe(x0 - 1.4, x0 - 0.8, 1.3, 12.1); stripe(x1 + 0.8, x1 + 1.4, -12.1, -1.3);                                                             // its stop bars
    for (const [m, s] of [[mN, -1], [mS, 1]]) {
      const oa = s < 0 ? -w : w - 4.3, ob = oa + 4.3, ro = s < 0 ? ob : oa, mid = (m[0] + m[1]) / 2;
      for (let x = m[0] + 0.5; x < m[1] - 0.8; x += 1.6) stripe(x, x + 0.7, s * (w - 3.7), s * (w - 0.7));                                      // across the cross street
      if (s < 0) stripe(m[0], mid - 0.6, -w - 1.4, -w - 0.8); else stripe(mid + 0.6, m[1], w + 0.8, w + 1.4);                                   // its stop bars
      pad(x0, m[0], oa, ob, m[0], ro); pad(m[1], x1, oa, ob, m[1], ro);
    }
    for (const [x, o, d] of [[x0 + 0.8, -w + 0.8, 1], [x1 - 0.8, -w + 0.8, 1], [x0 + 0.8, w - 0.8, -1], [x1 - 0.8, w - 0.8, -1]]) {             // signal masts
      const y = deckY(x), z = zc(x) + o;
      box(steel, x - 0.13, x + 0.13, y, y + 6.6, z - 0.13, z + 0.13); box(steel, x - 0.09, x + 0.09, y + 6.3, y + 6.5, Math.min(z, z + d * 9), Math.max(z, z + d * 9));
      for (const f of [4.5, 8]) box(steel, x - 0.2, x + 0.2, y + 5.3, y + 6.3, z + d * f - 0.2, z + d * f + 0.2);
    }
  };
  junction(CLARK_N[0], CLARK_S[1], 16.5, [CLARK_N[0] + 1, CLARK_N[1] - 1], [CLARK_S[0] + 3, CLARK_S[1] - 3]);
  junction(CANAL - 11, CANAL + 11, 16.5, [CANAL - 8, CANAL + 8], [CANAL - 8, CANAL + 8]);
  // the yard bents, the west abutment's obelisks, the Rock Island pier
  for (const [xn, xs] of BENTS) bentAt([xn, zc(xn) - 14.2], [xs, zc(xs) + 14.2], deckY((xn + xs) / 2) - 0.45, 1.5, YB);
  bentAt([X_RI_PIER, zc(X_RI_PIER) - 15.7], [X_RI_PIER, zc(X_RI_PIER) + 15.7], deckY(X_RI_PIER) - 0.45, 1.5, BASE);
  for (const x of [X_ABUT_W, X_PIER_E1, X_B2, X_WELLS0, X_WELLS1, X_RI0, X_RI1]) for (const s of [-1, 1]) obeliskAt.push([x, deckY(x) + 0.95, zc(x) + s * 16.3]);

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
    const fx = leaf < 0 ? [X_PIER_W1, X_PIER_W1 + 1.8] : [X_PIER_E0 - 1.8, X_PIER_E0];
    for (const s of [-1, 1]) box(bat("fender"), fx[0], fx[1], WB, waterY + 2.2, zc(xp) + s * 13.2 - 1.6, zc(xp) + s * 13.2 + 1.6);
  }
  const house = (hx, hz, d) => {
    cyl(stone, hx, hz, WB, d + 0.8, 3.7, 3.5);                         // the bastion under it, from the water
    cyl(stone, hx, hz, d + 0.8, d + 5.2, 3.2, 2.75);                   // battered shaft
    cyl(bat("glass"), hx, hz, d + 5.2, d + 7.0, 2.6, 2.6);             // the window band
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8, px = hx + 2.62 * Math.cos(a), pz = hz + 2.62 * Math.sin(a); box(stone, px - 0.32, px + 0.32, d + 5.2, d + 7.0, pz - 0.32, pz + 0.32); }
    cyl(stone, hx, hz, d + 7.0, d + 7.6, 3.15, 3.25);                  // cornice
    cyl(bat("roof"), hx, hz, d + 7.6, d + 8.6, 3.0, 1.5);              // the low dome
    cyl(bat("roof"), hx, hz, d + 8.6, d + 9.1, 1.5, 0.35);
    cyl(bat("roof"), hx, hz, d + 9.1, d + 10.0, 0.14, 0.1, 6);         // finial
  };
  house(HOUSES[0][0], HOUSES[0][1], deckY(HOUSES[0][0])); house(HOUSES[1][0], HOUSES[1][1], deckY(HOUSES[1][0]));
  // the two bare pier corners: a square bay with an obelisk (north-west, south-east)
  { const zn = zc(-33) - 14.8, zs = zc(36.5) + 14.8;
    box(stone, -36.2, -29.6, WB, deckY(-33) - 0.02, zn - 3.6, zn + 0.5); box(stone, 33.3, 39.9, WB, deckY(36.5) - 0.02, zs - 0.5, zs + 3.6);
    obeliskAt.push([-32.9, deckY(-33), zn - 1.8], [36.6, deckY(36.5), zs + 1.8]); }

  // ----- north side, Wells St to the Rock Island tracks: the sidewalk up to Roosevelt Collection's deck at its south face -----
  { const xs = st(X_WELLS1, X_RI0), za = (x) => zc(x) - 16.5 + 3.8, T = RC_DECK - 0.02;
    for (let i = 0; i < xs.length - 1; i++) {
      const p = xs[i], q = xs[i + 1];
      quad(walk, [p, deckY(p) + 0.04, za(p)], [q, deckY(q) + 0.04, za(q)], [q, T, rcZ(q)], [p, T, rcZ(p)]);
      quad(walk, [p, T, rcZ(p)], [q, T, rcZ(q)], [q, T, rcZ(q) - 0.6], [p, T, rcZ(p) - 0.6]);
    }
    ribbon(conc, ew(xs, -16.5, -16.5, deckY, () => BASE).map((s) => ({ ...s, b: [s.a[0], rcZ(s.a[0]) - 0.6] })), { lower: 0.03 });
    for (const x of [X_WELLS1, X_RI0]) {                              // the ends, closed
      const e = [x, deckY(x) - 0.03, za(x)], a = [x, deckY(x) + 0.04, za(x)], r = [x, T, rcZ(x)], r2 = [x, T, rcZ(x) - 0.6], d = [x, deckY(x) - 0.03, rcZ(x) - 0.6];
      conc.pos.push(...e, ...a, ...r, ...e, ...r, ...r2, ...e, ...r2, ...d);
    } }
  // east of the tracks: the apron to Target's south wall
  ribbon(walk, st(X_RI1, CLARK_N[0]).map((x) => ({ a: [x, zc(x) - 16.5], b: [x, TARGET_Z], top: deckY(x), bot: BASE })), { lower: 0.01 });

  // ----- Canal St: the cross street up to the deck (+0.8) -----
  { const y = deckY(CANAL), zn = zc(CANAL) - 16.5, zs = zc(CANAL) + 16.5;
    ribbon(asph, ns([[zn, y], [zn - 20, 0.02]], CANAL - 11, CANAL + 11)); ribbon(asph, ns([[zs, y], [zs + 20, 0.02]], CANAL - 11, CANAL + 11)); }

  // ----- Lumber St ramp, south from the deck beside the west pier -----
  { const z0 = zc(-45) + 15, xc = (z) => lerp(-45, -37.5, (z - z0) / (92.7 - z0)), list = [[z0, deckY(-45)], ...LUMBER_RAMP];
    const up = ns(list.filter((p) => p[0] <= 75), (z) => xc(z) - 4, (z) => xc(z) + 4, (z, y) => y - 0.6), down = ns(list.filter((p) => p[0] >= 75), (z) => xc(z) - 4, (z) => xc(z) + 4);
    ribbon(slab, up, { bottom: true, lower: 0.02 }); ribbon(conc, down, { lower: 0.02 });
    for (const secs of [up, down]) { plainTop(asph, secs); edgeWall(par, secs, "a"); edgeWall(par, secs, "b"); }
    for (const z of [32, 47, 62]) bentAt([xc(z) - 3.4, z], [xc(z) + 3.4, z], interp(list, z) - 0.6, 0.9, BASE, 2); }

  // ----- Clark St's upper level: south block over the lower level, the two south ramps, the north bridge and ramp -----
  { const [sa, sb] = CLARK_S, z0 = zc(354) + 16.5, block = ns([[z0, deckY(354)], ...CLARK_S_BLOCK], sa, sb);
    ribbon(conc, block, { top: false, lower: 0.03 }); roadTop(block, "clarkRoad"); edgeWall(par, block, "a"); edgeWall(par, block, "b");
    const med = ns([[z0 + 4, deckY(354)], ...CLARK_S_BLOCK.slice(0, -1), [CLARK_S_BLOCK.at(-1)[0] - 4, CLARK_S_BLOCK.at(-1)[1]]], sa + 10.75, sa + 14.75, (z, y) => y);
    ribbon(bat("planter"), med.map((q) => ({ ...q, top: q.top + 0.18 })), { caps: true });                     // the raised, planted median (NAIP)
    for (let z = z0 + 7; z < CLARK_S_BLOCK.at(-1)[0] - 6; z += 4.5) { const y = interp(CLARK_S_BLOCK, z) + 0.18, x = sa + 12.75 + ((z * 7) % 3 - 1) * 0.6; box(bat("shrub"), x - 0.7, x + 0.7, y, y + 0.9, z - 0.7, z + 0.7); }
    const sh = (z) => 5 * (z - 140.5) / 110;
    for (const secs of [ns(CLARK_S_RAMP, sa, sa + 8.5), ns(CLARK_S_RAMP, (z) => sb - 8.5 + sh(z), (z) => sb + sh(z))]) { ribbon(conc, secs, { top: false, lower: 0.03 }); plainTop(asph, secs); edgeWall(par, secs, "a"); edgeWall(par, secs, "b"); }
    quad(dark, [sa + 8.7, BASE, 140.56], [sb - 8.7, BASE, 140.56], [sb - 8.7, 4.2, 140.56], [sa + 8.7, 4.2, 140.56]);      // the lower level's south portal
    box(par, sa + 8.5, sb - 8.5, 5.0, 5.95, 140.15, 140.5);                                                               // the headwall's parapet over it
    quad(asph, [sa + 8.5, 0.04, 140.6], [sb - 8.5, 0.04, 140.6], [sb - 3.5, 0.04, 250.5], [sa + 8.5, 0.04, 250.5]);       // the lower roadway, out between the ramps
    // north: the east carriageway on a bridge then fill, the west ramp on fill along Target's east wall, the lower level between them
    const [na, nb] = CLARK_N, ea = nb - 12.5, wb = na + 9, zn = zc(348.5) - 16.5, fill = ns([[zn, deckY(348.5)], CLARK_N_BRIDGE[0]], na, nb);
    const br = ns(CLARK_N_BRIDGE, ea, nb, (z, y) => y - 0.45), ramp = ns(CLARK_N_RAMP, ea, nb), west = ns(CLARK_N_WEST, na, wb);
    ribbon(conc, fill, { top: false, lower: 0.03 }); plainTop(asph, fill); edgeWall(par, fill, "b");
    ribbon(slab, br, { top: false, bottom: true, lower: 0.03 }); ribbon(conc, ramp, { top: false, lower: 0.03 }); ribbon(conc, west, { top: false, lower: 0.03 });
    ribbon(girder, ns(CLARK_N_BRIDGE, ea + 0.9, nb - 0.9, (z, y) => y - 1.65).map((q) => ({ ...q, top: q.top - 0.45 })), { top: false, bottom: true });
    for (const secs of [br, ramp, west]) { plainTop(asph, secs); edgeWall(par, secs, "a", 0.95, 0.35, secs === br ? 0.45 : 0); edgeWall(par, secs, "b", 0.95, 0.35, secs === br ? 0.45 : 0); }
    for (const z of [-56, -77, -98]) bentAt([ea + 0.8, z], [nb - 0.8, z], interp(CLARK_N_BRIDGE.slice().reverse(), z) - 0.45, 1.5, BASE, 2);
    box(par, wb, ea, 6.6, 7.55, -35.2, -34.85);
    quad(dark, [wb + 0.4, BASE, -35.06], [ea - 0.4, BASE, -35.06], [ea - 0.4, 4.3, -35.06], [wb + 0.4, 4.3, -35.06]);     // the lower level's north portal
    quad(asph, [wb, 0.04, -35.1], [ea, 0.04, -35.1], [ea, 0.04, -208], [wb, 0.04, -208]); }

  if (previewWater) quad(bat("water"), [X_PIER_W1, waterY + 0.02, -170], [X_PIER_E0, waterY + 0.02, -170], [X_PIER_E0, waterY + 0.02, 170], [X_PIER_W1, waterY + 0.02, 170]);

  // ---------- materials (matte: roughness >= 0.5, metalness <= 0.2), one mesh each ----------
  const canvasTex = (draw) => {
    const W = 1024, H = 128, c = document.createElement("canvas"); c.width = W; c.height = H; draw(c.getContext("2d"), W, H);
    const t = new THREE.CanvasTexture(c); t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const PAVING = "#a19e97";
  const tex = canvasTex((g, W, H) => {        // Roosevelt Rd on a 33 m section: concrete, three lanes each way, a 1 m median, no bike lanes (NAIP)
    const f = (m) => m / 33 * W;
    g.fillStyle = "#b8b5ad"; g.fillRect(0, 0, W, H);                                               // sidewalks
    g.fillStyle = PAVING; g.fillRect(f(4.3), 0, f(24.4), H);                                       // the concrete roadway
    g.fillStyle = "#8c8982"; g.fillRect(f(4.3) - 3, 0, 3, H); g.fillRect(f(28.7), 0, 3, H);        // curbs
    g.fillStyle = "#c6c2b8"; g.fillRect(f(16.0), 0, f(1.0), H);                                    // the median
    g.fillStyle = "#86837c"; g.fillRect(f(16.0) - 2, 0, 2, H); g.fillRect(f(17.0), 0, 2, H);      // its curbs
    g.fillStyle = "#ecebe6"; for (const m of [8.2, 12.1, 20.9, 24.8]) g.fillRect(f(m) - 1.5, 0, 3, H * 0.28);   // lane dashes, 3.4 m in 12
  });
  const clarkTex = canvasTex((g, W, H) => {   // Clark St's upper level south of Roosevelt, 25.5 m: asphalt, two lanes each way, a 4 m planted median (NAIP)
    const f = (m) => m / 25.5 * W;
    g.fillStyle = "#b8b5ad"; g.fillRect(0, 0, W, H);                                               // sidewalks
    g.fillStyle = "#4b4c4f"; g.fillRect(f(2.4), 0, f(20.7), H);                                    // asphalt
    g.fillStyle = "#8c8982"; g.fillRect(f(2.4) - 3, 0, 3, H); g.fillRect(f(23.1), 0, 3, H);        // curbs
    g.fillStyle = "#6b6553"; g.fillRect(f(10.75), 0, f(4.0), H);                                   // under the raised median
    g.fillStyle = "#b3afa6"; g.fillRect(f(10.75) - 3, 0, 3, H); g.fillRect(f(14.75), 0, 3, H);    // its curbs
    g.fillStyle = "#d9b43a"; g.fillRect(f(10.45) - 1, 0, 2, H); g.fillRect(f(15.05) - 1, 0, 2, H); // yellow edge lines along the median
    g.fillStyle = "#ecebe6"; for (const m of [6.6, 18.9]) g.fillRect(f(m) - 1.5, 0, 3, H * 0.28);  // lane dashes
  });
  const M = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, side: THREE.DoubleSide, ...extra });
  const MATS = { road: M(0xffffff, { map: tex }), clarkRoad: M(0xffffff, { map: clarkTex }), paving: M(PAVING), planter: M(0x6b6553), shrub: M(0x4a6a3a), concrete: M(0xa9a59c), stone: M(0xcfc8b6), steel: M(0x2b2a2c, { roughness: 0.7, metalness: 0.15 }), girder: M(0x4d5a55, { roughness: 0.75, metalness: 0.1 }),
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
  if (lamps) instanced("lamps", (t) => { cyl(t, 0, 0, 0, 7.6, 0.14, 0.09, 6); box(t, -0.2, 0.2, 7.6, 7.9, -0.2, 0.2); }, M(0x2f3335, { roughness: 0.7, metalness: 0.15 }), lampAt, at);
  instanced("obelisks", (t) => { box(t, -0.6, 0.6, 0, 0.9, -0.6, 0.6); addGeo(t, new THREE.CylinderGeometry(0.24, 0.48, 4.6, 4, 1, false, Math.PI / 4), 0, 3.2, 0); addGeo(t, new THREE.ConeGeometry(0.34, 0.6, 4, 1, false, Math.PI / 4), 0, 5.8, 0); },
    M(0xd8d2c2), obeliskAt, at);
  instanced("pilasters", (t) => box(t, -0.35, 0.35, -0.5, 0.5, -0.14, 0.14), MATS.parapet, pilasterAt, (m4, p) => { m4.makeScale(1, p[3], 1); m4.setPosition(p[0], p[1], p[2]); });
  group.userData.counts = { triangles: Math.round(triangles), materials: used.size, meshes: group.children.length };
  return group;
}
