// River City, 800 S Wells St (Bertrand Goldberg, 1986): the one phase that was built of Goldberg's "city within a city" on
// the east bank of the Chicago River's South Branch between Polk St and Roosevelt Rd. For the Hyde Park to Rogers Park
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), seen from the air over the Clinton-Roosevelt crossing.
// Version 3 (2026-12-23): the S is redrawn at its true length (v1 and v2 had it squeezed to 0.747 north to south).
//
// What it draws:
//   - The S-shaped block: two curved slabs either side of River Road, a street under a ribbed skylight that slopes one way
//     (35.3 to 39.9 m). Each slab is a row of 14 narrow bays (6 m, rounded ends, trapezoid windows, white roofs with raised
//     rims) with, between them, wide bowed bays (long arched ribbon windows, a railed roof terrace), or recessed balconies
//     where the curve is tight. 8 to 15 floors over an open glazed base, on slender piers that curve into arches, with
//     balcony slabs at 2.6 and 8.5 m. Blank panelled walls and a strip of dark domed panes at both tips; dark RIVER CITY
//     letters on the tower's north-facing end; a salmon-paved deck with seven planted beds on the south curve.
//   - The 14 m plinth (OSM's "River City Self Park"): to Wells St, rock-faced stone with 4 wide and 18 narrow arches cut 0.45 m
//     deep, voussoirs, green-curtained glass, a plain base course, a two-step coping, a ledge with planters and lamps, the
//     upper storey's glass, coved overhang and railing; to the south, plain concrete panels, two beams, truck doors and
//     louvers; to the north a terrace (8.6 m) with an oval well, on round columns. On its roof the park: lawn, pale paths, a paved
//     court, the round pavilion, trees.
//   - The marina's docks (OSM piers) and boats, the harbour's edge, gardens and the surface lot (option parkingLots). The river's
//     water is the city layer's (y = -2.44); option waterLevel moves the docks, boats and the piers' feet.
//
// Where the numbers come from (refs/; lidar_grid.py, spine.py and gen_data.py make the data block below). y = 0 is 178.7 m NAVD88:
//   - Measured, OpenStreetMap: the S's outline (148788175), whose middle is the spine; the plinth, roof park, pavilion, docks, quay,
//     gardens, lot. Measured, 2022 Cook County LiDAR, placed by the extent its server returns: every bay's roof (whole floors
//     of 2.66 m over 13.7 m), the skylight's slope, the terrace, its well and corners, the ledge (4 m wide), the park, the trees.
//     refs/plan-v3-overlay.png lays the plan over both.
//   - Goldberg's drawings (1984; private reference): where the 28 narrow bays stand (park plan), the floor levels, the arches'
//     places and sizes (east elevation), the south wall (south elevation, as designed: no photo of it was found).
//   - Photos (Wikimedia Commons; USDA NAIP 2019) and Mapillary (2018, facts only): see river-city.md.
//   Assumed: the glass's setback, the piers' width (0.9 m), the arches' springing (11.2 m), the bays' bow (1.1 m), the recess of
//   the balconies and the stone arches, all window drawings, colors and weathering, the paths' exact lines, the beds'
//   shapes, the planters, shrubs, lamps and sidewalk trees, the pavilion's look, the lower plaza's outline, the boats.
//   Wells St is really 1.6 m above y = 0; the base course fills that. Left out: the walled yard south of the plinth, the stairs
//   at Polk St and at the north tip, the interior, the terrace's painted star (gone by 2019).
//
// Counts: 34,361 triangles (with the lot), 26 materials, one mesh per material, InstancedMesh for the boats, trees, shrubs
// and lamps; twelve canvas textures (1024 px and smaller).
//
//   import { buildRiverCity, riverCitySite } from "./river-city.js";
//   scene.add(buildRiverCity({ THREE, origin: city.origin }));
//
// Coordinates are local metres, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at
// the lakefront). Pass { origin: RIVER_CITY_CENTRE } to build round the S's middle. Needs a DOM <canvas> (the textures).
export const RIVER_CITY_CENTRE = [-87.63447, 41.87137];
const FILM_ORIGIN = [-87.620063, 41.863968];
const KX = 111320 * Math.cos(RIVER_CITY_CENTRE[1] * Math.PI / 180), KZ = 111070;
export const RIVER_CITY_GROUND_NAVD88 = 178.7;
const BASE = 13.7, FLOOR = 2.66, RIM = 0.5, HALF = 3, ATRIUM = 4, SKY_L = 35.3, SKY_R = 39.9;   // the S: where the bays start, a floor, a narrow bay's half width, River Road
const LV1 = 2.6, LV2 = 8.5, SPRING = 11.2, GLASS = 2.6;                                          // its base: the balcony slabs, the arches' springing, the glass's setback
const TER = 8.6, STONE = 8.0, GLZ = 11.6, FAS = 12.8, LEDGE = 4.0, STREET = 1.6, SILL = 2.1;     // the plinth's Wells St side (see the header)
const PODIUM_TOP = 14.0, ROT_TOP = 20.6, WATER = -2.44;
// the Wells St arches, south to north: [metres from the south end, wide?] (Goldberg's east elevation; see the header)
const ARCHES = [394, 422, -468, 512, 541, 570, 599, -650, 691, 719, 748, 777, -823, 867, 897, 928, 958, 988, 1017, -1062, 1107, 1137].map((p) => [(Math.abs(p) - 357) * 0.14336, p < 0]);

// <data> written by model-library/river-city/refs/gen_data.py; local metres round RIVER_CITY_CENTRE, x east, z south
// the spine every 2.5 m, north tip to south tip: [x, z, half width left, right]
const SPINE = [[-10.7, -54.5, 15.3, 15.3], [-8.2, -55.0, 15.4, 15.2], [-5.7, -55.3, 15.4, 15.1], [-3.2, -55.3, 15.6, 15.2], [-0.7, -55.0, 15.6, 15.2], [1.7, -54.6, 15.7, 15.2], [4.2, -53.9, 15.6, 15.2], [6.5, -53.0, 15.7, 15.4], [8.8, -51.9, 15.6, 15.4], [10.9, -50.6, 15.7, 15.3], [12.9, -49.1, 15.6, 15.4], [14.8, -47.4, 15.5, 15.4], [16.5, -45.6, 15.4, 15.4], [17.9, -43.6, 15.4, 15.2], [19.2, -41.4, 15.3, 15.2], [20.5, -39.2, 15.3, 15.1], [21.5, -36.9, 15.4, 15.2], [22.1, -34.5, 15.4, 15.1], [22.4, -32.0, 15.3, 15.1], [22.6, -29.5, 15.2, 15.1], [22.8, -27.0, 15.3, 15.1], [22.8, -24.5, 15.2, 15.1], [22.1, -22.1, 15.3, 15.0], [21.3, -19.7, 15.2, 15.1], [20.5, -17.3, 15.3, 15.1], [19.5, -15.0, 15.2, 15.3], [18.1, -12.9, 15.4, 15.2], [16.5, -11.0, 15.3, 15.2], [14.9, -9.0, 15.4, 15.2], [13.2, -7.2, 15.3, 15.2], [11.2, -5.7, 15.4, 15.1], [9.0, -4.5, 15.3, 15.1], [6.8, -3.3, 15.4, 15.2], [4.5, -2.3, 15.3, 15.3], [2.1, -1.6, 15.4, 15.3], [-0.4, -1.3, 15.3, 15.3], [-2.8, -0.6, 15.2, 15.3], [-5.3, -0.2, 15.1, 15.4], [-7.7, 0.5, 15.1, 15.2], [-10.0, 1.6, 15.0, 15.3], [-12.2, 2.8, 15.0, 15.2], [-14.3, 4.1, 15.1, 15.4], [-16.3, 5.6, 15.2, 15.2], [-18.0, 7.4, 15.2, 15.4], [-19.6, 9.3, 15.2, 15.2], [-21.3, 11.3, 15.1, 15.3], [-22.7, 13.3, 15.1, 15.1], [-23.8, 15.5, 14.9, 15.2], [-24.6, 17.9, 14.9, 15.1], [-25.4, 20.3, 14.9, 15.1], [-25.8, 22.8, 15.0, 15.2], [-26.0, 25.3, 15.1, 15.3], [-25.6, 27.8, 15.1, 15.2], [-25.2, 30.2, 15.2, 15.3], [-24.7, 32.7, 15.2, 15.4], [-24.2, 35.1, 15.3, 15.4], [-23.3, 37.5, 15.2, 15.4], [-22.1, 39.7, 15.2, 15.4], [-20.8, 41.8, 15.3, 15.5], [-19.2, 43.8, 15.3, 15.5], [-17.5, 45.6, 15.4, 15.7], [-15.6, 47.2, 15.4, 15.7], [-13.5, 48.7, 15.3, 16.0], [-11.4, 50.0, 15.3, 15.9], [-9.1, 51.0, 15.2, 16.2], [-6.7, 51.8, 15.0, 16.1], [-4.3, 52.4, 14.9, 16.4], [-1.8, 52.8, 14.9, 16.3], [0.7, 53.0, 14.9, 16.2], [3.2, 52.9, 14.9, 15.9], [5.7, 52.6, 15.1, 15.8], [8.1, 52.0, 15.2, 15.5]];
// the narrow bays, left and right of the spine: [place along it (index), floors, floors of the wide bay after it]
const PODS = [[[1.25, 11, 9], [5.88, 10, 9], [9.27, 10, 8], [12.96, 9, 8], [16.35, 8, 8], [20.24, 8, 8], [24.03, 8, 8], [27.92, 8, 8], [31.31, 8, 8], [35.4, 9, 8], [43.48, 10, 9], [52.45, 11, 10], [60.63, 13, 11], [69.75, 13, 0]], [[1.25, 15, 13], [10.47, 15, 12], [18.45, 13, 11], [26.82, 13, 10], [34.6, 11, 10], [38.19, 11, 11], [42.38, 11, 10], [46.27, 10, 10], [50.06, 10, 10], [54.45, 10, 10], [57.94, 10, 10], [61.93, 10, 10], [65.81, 10, 10], [69.75, 10, 0]]];
const PODIUM = [[62.1, -54.5], [38.4, -45.0], [35.0, -43.6], [17.0, -36.4], [18.9, -30.2], [13.9, -12.5], [1.5, -5.8], [3.5, 13.4], [5.7, 34.1], [6.1, 38.3], [8.0, 38.4], [9.3, 38.4], [15.2, 38.1], [19.3, 38.0], [26.8, 37.7], [28.3, 37.6], [44.9, 37.0], [51.2, 36.9], [63.9, 36.6]];                 // OSM 1576810827 (River City Self Park)
const ROOF_PARK = [[38.4, -45.0], [40.6, -38.7], [41.5, -29.1], [41.1, -19.7], [40.0, -13.8], [36.7, -7.0], [33.8, -1.7], [30.6, 2.2], [26.9, 5.5], [24.0, 3.1], [21.1, 6.8], [17.1, 8.2], [19.1, 11.1], [12.6, 15.7], [1.4, 17.5], [-3.6, 20.1], [-5.7, 24.4], [-5.4, 28.7], [-4.5, 31.9], [0.2, 34.5], [3.9, 34.4], [5.7, 34.1], [6.1, 38.3], [8.0, 38.4], [9.3, 38.4], [15.2, 38.1], [19.3, 38.0], [26.8, 37.7], [28.3, 37.6], [44.9, 37.0], [51.2, 36.9], [63.9, 36.6], [62.1, -54.5]];                 // OSM 1576810868 (River Road Park, rooftop)
const ROTUNDA = [33.6, 18.9, 7.1];                 // OSM 1007423270: centre and radius
const PIERS = [[[-32.4, -25.9], [-33.4, -25.7], [-34.8, -36.3], [-20.4, -38.2], [-21.2, -44.3], [-20.2, -44.5], [-19.4, -38.3], [-15.3, -38.8], [-16.0, -44.8], [-15.1, -44.9], [-14.2, -39.0], [-10.6, -39.4], [-10.6, -39.0], [-10.5, -38.5], [-13.9, -38.1], [-12.5, -28.3], [-13.5, -28.1], [-14.9, -37.9], [-22.5, -36.9], [-21.3, -27.5], [-22.2, -27.4], [-23.5, -36.7], [-33.4, -35.5]], [[-34.1, 49.8], [-32.5, 50.6], [-31.4, 51.9], [-30.6, 53.6], [-30.1, 55.4], [-30.5, 58.0], [-32.8, 60.5], [-36.8, 62.7], [-34.1, 66.8], [-29.0, 63.5], [-28.4, 64.4], [-33.5, 67.7], [-31.8, 70.1], [-26.8, 66.9], [-26.2, 67.9], [-31.2, 71.0], [-30.5, 72.2], [-12.0, 70.3], [-15.9, 65.3], [-15.1, 64.7], [-10.6, 70.2], [3.0, 68.8], [3.2, 70.5], [-27.8, 73.8], [-29.9, 75.4], [-32.6, 74.3], [-39.1, 64.4], [-39.7, 58.7], [-38.4, 59.6], [-36.9, 60.1], [-35.3, 60.0], [-33.9, 59.4], [-32.8, 58.5], [-32.0, 57.3], [-31.6, 56.0], [-31.7, 54.5], [-31.9, 53.6], [-32.3, 52.8], [-33.3, 51.7], [-34.1, 51.2], [-35.0, 50.8], [-39.9, 10.0], [-39.3, 9.8], [-38.2, 8.9], [-37.5, 7.7], [-37.1, 6.3], [-37.1, 4.9], [-37.4, 4.0], [-37.8, 3.2], [-38.8, 2.1], [-39.6, 1.6], [-40.4, 1.2], [-41.9, 1.0], [-43.4, 1.3], [-44.7, 2.0], [-45.7, 3.1], [-46.1, 4.1], [-50.5, -31.3], [-49.4, -32.1], [-43.0, -28.1], [-43.0, -27.1], [-46.3, -26.8], [-43.3, -0.2], [-41.0, -0.2], [-39.2, 0.3], [-37.1, 1.8], [-35.9, 4.0], [-35.6, 6.3], [-36.0, 8.1], [-37.1, 9.8], [-38.3, 10.8]], [[-18.9, -68.6], [-17.8, -58.4], [-18.6, -58.3], [-19.8, -68.5], [-19.4, -68.6]], [[-28.6, -67.2], [-27.4, -57.3], [-28.3, -57.1], [-29.6, -67.1], [-29.2, -67.2]], [[-38.6, -66.2], [-37.4, -50.6], [-38.4, -50.5], [-39.6, -66.1], [-39.1, -66.1]], [[-53.7, -65.8], [-52.2, -44.7], [-46.7, -40.9], [-47.0, -43.9], [-48.9, -46.5], [-50.8, -66.1], [-52.4, -66.0]], [[-32.3, -10.7], [-33.6, -10.5], [-32.8, -2.9], [-18.3, -4.5], [-17.7, 1.7], [-16.4, 1.5], [-17.1, -4.7], [-13.1, -5.1], [-12.5, 0.9], [-11.3, 0.8], [-11.9, -5.3], [-7.2, -5.8], [-7.3, -6.2], [-7.3, -6.7], [-11.9, -6.2], [-13.0, -16.0], [-13.7, -15.9], [-12.6, -6.0], [-20.7, -5.1], [-21.8, -14.7], [-22.4, -14.6], [-21.4, -5.1], [-31.5, -4.0]]];
const GARDENS = [[[-0.2, 94.2], [-5.2, 94.2], [-5.4, 90.6], [-10.4, 89.0], [-10.5, 87.6], [-8.3, 86.4], [-7.9, 86.2], [39.0, 85.3], [39.1, 88.9], [-0.4, 89.5]], [[41.2, 85.2], [41.2, 88.9], [41.9, 88.8], [42.0, 93.9], [45.4, 92.9], [45.4, 87.4]], [[31.5, 73.9], [30.2, 73.2], [29.4, 39.9], [31.0, 39.8]], [[61.2, 97.7], [61.2, 95.8], [68.4, 95.7], [68.4, 97.6]], [[48.0, -67.1], [41.5, -67.1], [40.1, -66.4], [39.6, -65.2], [39.4, -64.1], [39.6, -62.9], [40.1, -61.8], [41.3, -61.3], [47.9, -61.4], [49.4, -62.0], [50.2, -63.2], [50.5, -64.5], [50.3, -65.7], [49.4, -66.7]]];
const LOTS = [[[-20.0, 125.2], [-27.6, 77.2], [-5.6, 75.0], [-5.2, 79.7], [-4.9, 83.0], [-16.3, 84.5], [-14.6, 98.3], [-0.0, 98.2], [-0.2, 94.2], [-0.4, 89.5], [39.1, 88.9], [40.1, 88.9], [41.2, 88.9], [41.9, 88.8], [42.0, 93.9], [45.7, 102.5], [47.2, 99.8], [51.0, 97.6], [61.2, 97.7], [68.4, 97.6], [68.3, 123.8], [-9.1, 125.1]]];                 // OSM 305815469 (800 S Wells, surface)
const QUAY = [[-39.9, 10.0], [-39.3, 9.8], [-38.2, 8.9], [-37.5, 7.7], [-37.1, 6.3], [-37.1, 4.9], [-37.4, 4.0], [-37.8, 3.2], [-38.8, 2.1], [-39.6, 1.6], [-40.4, 1.2], [-41.9, 1.0], [-43.4, 1.3], [-44.7, 2.0], [-45.7, 3.1], [-46.1, 4.1], [-46.4, 4.5], [-46.5, 6.1], [-46.1, 7.7], [-45.2, 9.1], [-40.3, 53.1], [-40.9, 54.1], [-41.1, 55.8], [-40.7, 57.3], [-39.7, 58.7], [-38.4, 59.6], [-36.9, 60.1], [-35.3, 60.0], [-33.9, 59.4], [-32.8, 58.5], [-32.0, 57.3], [-31.6, 56.0], [-31.7, 54.5], [-31.9, 53.6], [-32.3, 52.8], [-33.3, 51.7], [-34.1, 51.2], [-35.0, 50.8], [-39.9, 10.0]];                 // OSM 1004775756, the harbour's edge
const TREES = [[48.2, -0.2, 14, 13.7], [60.2, -8.2, 14, 13.3], [58.9, -42.9, 14, 13.2], [58.9, -0.2, 14, 12.8], [21.7, 35.3, 14, 12.6], [-2.2, 73.5, 0, 12.1], [31.0, 87.7, 0, 11.5], [55.5, 14.9, 14, 11.4], [-0.8, 78.9, 0, 11.1], [54.2, 6.9, 14, 10.8], [60.8, 34.4, 14, 10.6], [58.9, 27.3, 14, 10.5], [44.3, -38.4, 14, 10.2], [46.9, -44.7, 14, 9.9], [-4.1, 87.7, 0, 9.6], [-0.2, 88.6, 0, 9.6], [62.2, 18.4, 14, 9.5], [-5.5, 108.2, 0, 8.6], [15.1, 89.5, 0, 8.4], [52.2, -22.4, 14, 8.2], [12.4, 86.0, 0, 8.0], [48.2, 34.4, 14, 7.0], [48.9, -15.3, 14, 6.9], [50.9, 107.3, 0, 6.8], [31.7, 35.3, 14, 5.9], [41.6, 34.4, 14, 5.7], [45.6, 90.4, 0, 5.6], [60.8, -26.0, 14, 5.3], [50.9, 17.5, 14, 5.2], [39.6, 8.7, 14, 5.0], [67.5, 97.5, 0, 4.8], [0.5, 32.7, 14, 4.8], [-4.8, 25.5, 14, 4.6], [35.0, -1.1, 14, 4.2], [31.7, 2.4, 14, 4.1], [42.9, -21.5, 14, 4.1], [42.3, -13.6, 14, 3.8], [45.6, 12.2, 14, 3.7], [49.6, 25.5, 14, 3.6], [55.5, 21.1, 14, 3.4], [46.9, 21.1, 14, 3.2]];                 // [x, z, base, height] from LiDAR peaks
const SITE = [[-58.0, -72.0], [-14.0, -78.0], [69.0, -78.0], [69.0, 37.5], [44.0, 37.5], [44.0, 88.0], [69.0, 95.0], [69.0, 126.0], [-30.0, 126.0], [-50.0, 80.0], [-58.0, 0.0]];
// </data>

const toLonLat = ([x, z]) => [RIVER_CITY_CENTRE[0] + x / KX, RIVER_CITY_CENTRE[1] - z / KZ];
// [W, S, E, N] of everything drawn: the site, the sidewalk trees, the docks and the lot
export const RIVER_CITY_BBOX = (() => {
  const ll = [...SITE, [74.5, -78], ...PIERS.flat(), ...LOTS.flat()].map(toLonLat);
  const lons = ll.map((p) => p[0]), lats = ll.map((p) => p[1]);
  return [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)].map((v) => +v.toFixed(6));
})();
const offset = (origin) => {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(RIVER_CITY_CENTRE[0] - origin[0]) * k, (origin[1] - RIVER_CITY_CENTRE[1]) * KZ];
};
// The site as [x, z] pairs round origin: clears the city layer's buildings and trees (the S, the plinth, the pavilion,
// the marina and the lot; not The Reed to the north nor 1010 S Wells to the south)
export function riverCitySite(origin = FILM_ORIGIN) {
  const [ox, oz] = offset(origin);
  return SITE.map(([x, z]) => [x + ox, z + oz]);
}

// ---------- the spine: points, tangents, normals (n points to the right of the walk, north tip to south tip) ----------
const SP = SPINE.map(([x, z, wl, wr]) => ({ x, z, w: [wl, wr] }));
SP.forEach((p, i) => {
  const a = SP[Math.max(0, i - 1)], b = SP[Math.min(SP.length - 1, i + 1)];
  const tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz);
  p.t = [tx / l, tz / l]; p.n = [-tz / l, tx / l];
});
// the spine at fractional index f: its point, normal, tangent and half widths
const along = (f) => {
  const i = Math.min(SP.length - 2, Math.max(0, Math.floor(f))), u = Math.min(1, Math.max(0, f - i)), a = SP[i], b = SP[i + 1];
  const L = (p, q) => p + (q - p) * u;
  const n = [L(a.n[0], b.n[0]), L(a.n[1], b.n[1])], nl = Math.hypot(...n);
  return { x: L(a.x, b.x), z: L(a.z, b.z), n: [n[0] / nl, n[1] / nl], t: [n[1] / nl, -n[0] / nl], w: [L(a.w[0], b.w[0]), L(a.w[1], b.w[1])] };
};
// The S's outline (both slabs at full width), as [x, z] round RIVER_CITY_CENTRE
const BAND = [...SP.map((p) => [p.x - p.n[0] * p.w[0], p.z - p.n[1] * p.w[0]]), ...SP.slice().reverse().map((p) => [p.x + p.n[0] * p.w[1], p.z + p.n[1] * p.w[1]])];
const circle = (cx, cz, r, n = 24, rz = r) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(2 * Math.PI * i / n), cz + rz * Math.sin(2 * Math.PI * i / n)]);
const inside = (x, z, poly) => { let s = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) s = !s; } return s; };
// The modeled buildings' footprints (the S, the plinth, the pavilion), as flat closed rings of local metres round origin:
// a map can hide its own copies of them (OSM 148788175, 1576810827, 1007423270, 1576827392)
export function riverCityBuildingFootprints(origin = RIVER_CITY_CENTRE) {
  const [ox, oz] = offset(origin);
  return [BAND, PODIUM, circle(ROTUNDA[0], ROTUNDA[1], ROTUNDA[2])].map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}

// ---------- canvas textures ----------
function canvasTex(THREE, w, h, paint) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  paint(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
function speckle(g, w, h, n, a) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? "60,50,40" : "255,250,240"},${a * rnd()})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } }
function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r * 0.5); g.arcTo(x, y + h, x, y, r * 0.5); g.arcTo(x, y, x + w, y, r); g.closePath(); }
// Weathered buff concrete: a base color, mottling, and pale and dark streaks running down from the sills
const CONC = "#c9bda6";
function concrete(g, w, h, streaks) {
  g.fillStyle = CONC; g.fillRect(0, 0, w, h); speckle(g, w, h, w * h / 220, 0.14);
  for (let i = 0; i < streaks; i++) {
    const x = rnd() * w, y = rnd() * h, l = h * (0.08 + 0.2 * rnd()), k = rnd() < 0.5 ? "240,234,220" : "92,82,68", gr = g.createLinearGradient(0, y, 0, y + l);
    gr.addColorStop(0, `rgba(${k},${0.1 + 0.14 * rnd()})`); gr.addColorStop(1, `rgba(${k},0)`); g.fillStyle = gr; g.fillRect(x, y, 2 + 7 * rnd(), l);
  }
}
const pane = (g, x, y, w, h) => { const t = rnd(); g.fillStyle = t < 0.3 ? "rgba(214,216,208,0.75)" : t < 0.5 ? "rgba(150,165,178,0.6)" : "rgba(20,28,38,0.25)"; g.fillRect(x, y, w, t < 0.3 ? h * (0.35 + 0.65 * rnd()) : h); };
// four floors of a bay (so the curtains differ), one window to a floor. narrow: a trapezoid with sloped, rounded shoulders;
// wide: a long ribbon under an arched head
const paintBay = (wide) => (g, w, h) => {
  concrete(g, w, h, 70);
  for (let f = 0; f < 4; f++) {
    const H = h / 4, y0 = f * H + H * 0.17, y1 = f * H + H * 0.72, a = w * (wide ? 0.05 : 0.17), b = w - a;
    const path = (e) => {
      g.beginPath(); g.moveTo(a - e, y1 + e * 0.6);
      if (wide) { g.lineTo(a - e, y0 + H * 0.17 - e); g.quadraticCurveTo(w / 2, y0 - H * 0.13 - e, b + e, y0 + H * 0.17 - e); }
      else { const s = w * 0.12; g.lineTo(a - e, y1 - H * 0.16); g.quadraticCurveTo(a + s * 0.2 - e, y0 - e, a + s * 1.25, y0 - e); g.lineTo(b - s * 1.25, y0 - e); g.quadraticCurveTo(b - s * 0.2 + e, y0 - e, b + e, y1 - H * 0.16); }
      g.lineTo(b + e, y1 + e * 0.6); g.closePath();
    };
    path(5); g.fillStyle = "#a5997f"; g.fill();
    g.save(); path(0); g.clip();
    const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, "#2d3640"); gr.addColorStop(0.35, "#5d7084"); gr.addColorStop(1, "#46535f"); g.fillStyle = gr; g.fillRect(0, y0 - 9, w, y1 - y0 + 12);
    const n = wide ? 7 : 4, pw = (b - a) / n;
    for (let i = 0; i < n; i++) pane(g, a + i * pw, y0 - 6, pw, y1 - y0 + 6);
    g.fillStyle = "#2b2a28"; for (let i = 1; i < n; i++) g.fillRect(a + i * pw - 2, y0 - 9, 4, y1 - y0 + 12);
    g.fillStyle = "rgba(20,18,15,0.45)"; g.fillRect(0, y0 - 9, w, wide ? 13 : 9);
    g.restore();
    g.fillStyle = "rgba(85,74,58,0.4)"; g.fillRect(0, (f + 1) * H - 3, w, 3);          // the pour's joint at each floor
    g.fillStyle = "rgba(255,250,238,0.28)"; g.fillRect(a, y1 + 4, b - a, 5);
  }
};
// the recessed bays on the curves' inner sides: a balcony a floor, its railing over a dark opening (four floors)
const paintBalcony = (g, w, h) => {
  g.fillStyle = "#3a3d3f"; g.fillRect(0, 0, w, h); const H = h / 4;
  for (let f = 0; f < 4; f++) {
    for (let i = 0; i < 3; i++) pane(g, i * w / 3 + 4, f * H + H * 0.12, w / 3 - 8, H * 0.7);
    g.fillStyle = CONC; g.fillRect(0, (f + 1) * H - H * 0.14, w, H * 0.14);
    g.fillStyle = "#26282a"; for (let i = 0; i < 16; i++) g.fillRect(i * w / 16, f * H + H * 0.48, 3, H * 0.38); g.fillRect(0, f * H + H * 0.46, w, 5);
  }
};
// blank concrete in panels 3 m by one floor (two by two a tile)
const paintPanel = (g, w, h) => {
  concrete(g, w, h, 45);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = `rgba(${rnd() < 0.5 ? "80,70,55" : "255,250,238"},${0.05 * rnd()})`; g.fillRect(i * w / 2, j * h / 2, w / 2, h / 2); }
  g.fillStyle = "rgba(80,70,56,0.5)"; for (let i = 0; i < 2; i++) { g.fillRect(i * w / 2, 0, 2, h); g.fillRect(0, i * h / 2, w, 2); }
};
// dark glass in a frame: the base's plate glass (one tile 6 m by a storey) and the strips of domed panes at the tips
const paintBase = (g, w, h) => {
  g.fillStyle = "#4a5a62"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) { const t = rnd(); g.fillStyle = t < 0.5 ? "rgba(150,180,185,0.25)" : "rgba(10,16,22,0.3)"; g.fillRect(i * w / 4, 0, w / 4, h); }
  g.fillStyle = "rgba(190,205,210,0.16)"; g.fillRect(0, 0, w, h * 0.4);
  g.fillStyle = "#59564f"; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, 0, 5, h); g.fillRect(0, h * 0.72, w, 5);
};
const paintDome = (g, w, h) => {
  g.fillStyle = "#23272b"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const cx = (i + 0.5) * w / 2, cy = (j + 0.5) * h / 2, r = g.createRadialGradient(cx - w * 0.07, cy - h * 0.09, 2, cx, cy, w * 0.3);
    r.addColorStop(0, "#9fb0bd"); r.addColorStop(0.35, "#51616d"); r.addColorStop(1, "#2b333a"); g.fillStyle = r; g.fillRect(i * w / 2 + 6, j * h / 2 + 6, w / 2 - 12, h / 2 - 12);
  }
};
// the plinth's back walls
const paintPodium = (g, w, h) => { concrete(g, w, h, 20); g.fillStyle = "#3d3f40"; g.fillRect(w * 0.04, h * 0.3, w * 0.92, h * 0.48); };
// the Wells St arches' glass: pale green curtains behind tinted panes, dark mullions (one tile, one arch)
const paintArchGlass = (n) => (g, w, h) => {
  g.fillStyle = "#9bb9ad"; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 4) { const t = rnd(); g.fillStyle = `rgba(${t < 0.5 ? "40,66,60" : "190,216,204"},${0.22 * rnd()})`; g.fillRect(x, 0, 4, h); }
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(15,25,28,0.4)"); gr.addColorStop(0.45, "rgba(15,25,28,0.1)"); gr.addColorStop(1, "rgba(15,25,28,0.25)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "#23221f"; for (let i = 0; i <= n; i++) g.fillRect(i * w / n - 4, 0, 8, h); if (n > 1) g.fillRect(0, h * 0.4, w, 7);
};
// the tower's letters: dark, on nothing
const paintSign = (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#2a2623"; g.font = `900 ${h * 0.46}px Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("RIVER", w / 2, h * 0.27, w * 0.96); g.fillText("CITY", w / 2, h * 0.75, w * 0.8); };

// The Wells St wall: rock-faced ashlar in courses (sx, sy: pixels per metre along and up); its own generator, so the
// rest of the model's seeded sequence stays as it was.
let seed2 = 11;
const rnd2 = () => ((seed2 = (seed2 * 16807) % 2147483647) / 2147483647);
function paintAshlar(g, w, h, sx, sy) {
  g.fillStyle = "#b4a792"; g.fillRect(0, 0, w, h);
  const ch = 0.5 * sy;
  for (let r = 0, y = h; y > 0; r++, y -= ch) {
    let x = -(r % 2) * 0.45 * sx;
    while (x < w) {
      const bw = (0.7 + 0.7 * rnd2()) * sx, x1 = Math.min(w, x + bw), x0 = Math.max(0, x), t = rnd2();
      g.fillStyle = `rgb(${Math.round(170 + 26 * t)},${Math.round(158 + 24 * t)},${Math.round(138 + 22 * t)})`; g.fillRect(x0, y - ch, x1 - x0, ch);
      g.fillStyle = "rgba(255,248,235,0.20)"; g.fillRect(x0 + 2, y - ch + 2, x1 - x0 - 4, ch * 0.3);
      g.fillStyle = "rgba(60,50,40,0.22)"; g.fillRect(x0 + 2, y - ch * 0.32, x1 - x0 - 4, ch * 0.3 - 2);
      g.fillStyle = "rgba(70,60,50,0.55)"; g.fillRect(x0, y - 2, x1 - x0, 2); g.fillRect(x1 - 2, y - ch, 2, ch);
      x += bw;
    }
  }
  for (let i = 0; i < w * h / 250; i++) { g.fillStyle = `rgba(${rnd2() < 0.5 ? "60,50,40" : "255,250,240"},${0.2 * rnd2()})`; g.fillRect(rnd2() * w, rnd2() * h, 2, 2); }
}
// a picket railing, one metre of it (transparent between the bars)
const paintRail = (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#3b3f42"; for (let i = 0; i < 8; i++) g.fillRect(i * w / 8 + 1, 0, 2, h); g.fillRect(0, 0, w, 5); g.fillRect(0, h - 6, w, 3); };

// ---------- geometry accumulator: one bin per material; every triangle given an intended normal, winding fixed to it ----------
function makeAcc() {
  const bins = new Map();
  const bin = (m) => { if (!bins.has(m)) bins.set(m, { p: [], n: [], uv: [] }); return bins.get(m); };
  // a, b, c: [x, y, z]; na/nb/nc: normals; ua/ub/uc: uv
  const tri = (m, a, b, c, na, nb = na, nc = na, ua = [0, 0], ub = [0, 0], uc = [0, 0]) => {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const gn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const s = gn[0] * (na[0] + nb[0] + nc[0]) + gn[1] * (na[1] + nb[1] + nc[1]) + gn[2] * (na[2] + nb[2] + nc[2]);
    if (Math.hypot(...gn) < 1e-9) return;
    const B = bin(m);
    if (s >= 0) { B.p.push(...a, ...b, ...c); B.n.push(...na, ...nb, ...nc); B.uv.push(...ua, ...ub, ...uc); }
    else { B.p.push(...a, ...c, ...b); B.n.push(...na, ...nc, ...nb); B.uv.push(...ua, ...uc, ...ub); }
  };
  const quad = (m, a, b, c, d, na, nb, nc, nd, uv) => {
    nb = nb || na; nc = nc || nb; nd = nd || na; uv = uv || [[0, 0], [0, 0], [0, 0], [0, 0]];
    tri(m, a, b, c, na, nb, nc, uv[0], uv[1], uv[2]); tri(m, a, c, d, na, nc, nd, uv[0], uv[2], uv[3]);
  };
  // a vertical wall along a polyline pts ([x, z]) from y0 to y1, facing `out` (a function of the segment's own normal)
  const wall = (m, pts, y0, y1, uScale, vScale, closed = false, outward = 1) => {
    const n = closed ? pts.length : pts.length - 1; let u = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-6) continue;
      const nn = [outward * (b[1] - a[1]) / L, 0, -outward * (b[0] - a[0]) / L];
      quad(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], nn, nn, nn, nn,
        [[u / uScale, y0 / vScale], [(u + L) / uScale, y0 / vScale], [(u + L) / uScale, y1 / vScale], [u / uScale, y1 / vScale]]);
      u += L;
    }
  };
  // a flat polygon (with holes) at height y, normal up (+1) or down (-1)
  const flat = (THREE, m, ring, y, up = 1, holes = [], uvScale = 0) => {
    const v2 = (r) => r.map(([x, z]) => new THREE.Vector2(x, z));
    const all = [...ring, ...holes.flat()];
    const tris = THREE.ShapeUtils.triangulateShape(v2(ring), holes.map(v2));
    const nn = [0, up, 0], uv = (p) => (uvScale ? [p[0] / uvScale, p[1] / uvScale] : [0, 0]);
    for (const [i, j, k] of tris) tri(m, [all[i][0], y, all[i][1]], [all[j][0], y, all[j][1]], [all[k][0], y, all[k][1]], nn, nn, nn, uv(all[i]), uv(all[j]), uv(all[k]));
  };
  const build = (THREE, mats, ox, oz) => {
    const meshes = [];
    for (const [m, B] of bins) {
      if (!B.p.length) continue;
      for (let i = 0; i < B.p.length; i += 3) { B.p[i] += ox; B.p[i + 2] += oz; }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
      geo.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(B.uv, 2));
      const mesh = new THREE.Mesh(geo, mats[m]); mesh.name = `river-city-${m}`; mesh.castShadow = mesh.receiveShadow = true; meshes.push(mesh);
    }
    return meshes;
  };
  return { tri, quad, wall, flat, build };
}

export function buildRiverCity({ THREE, origin = FILM_ORIGIN, parkingLots = true, waterLevel = WATER } = {}) {
  const WL = waterLevel, FOOT = Math.min(0, WL - 0.5);      // the piers stand in the river: carried down past the water
  const [ox, oz] = offset(origin);
  seed = 7; seed2 = 11;
  const std = (name, o) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, ...o }); m.name = `river-city-${name}`; return m; };
  const tex = (w, h, p) => canvasTex(THREE, w, h, p);
  const mats = {
    bay: std("bay", { map: tex(512, 1024, paintBay(false)) }),
    ribbon: std("ribbon", { map: tex(512, 1024, paintBay(true)) }),
    balcony: std("balcony", { map: tex(256, 512, paintBalcony) }),
    panel: std("panel", { map: tex(512, 512, paintPanel) }),
    dome: std("dome", { map: tex(256, 256, paintDome), roughness: 0.55 }),
    base: std("base", { map: tex(512, 256, paintBase), roughness: 0.55, metalness: 0.1 }),
    podium: std("podium", { map: tex(256, 128, paintPodium) }),
    concrete: std("concrete", { color: 0xc6baa4 }),
    dark: std("dark", { color: 0x34363a }),
    roof: std("roof", { color: 0xc9c4b8 }),
    white: std("white", { color: 0xe9e7e0 }),
    pavers: std("pavers", { color: 0xc79a80 }),
    skylight: std("skylight", { color: 0x46545f, roughness: 0.5, metalness: 0.2 }),
    paving: std("paving", { color: 0xaaa69c }),
    path: std("path", { color: 0xcfc7b6 }),
    lawn: std("lawn", { color: 0x6f8a52 }),
    dock: std("dock", { color: 0x9a948a }),
    asphalt: std("asphalt", { color: 0x5f6163 }),
    stone: std("stone", { map: tex(512, 512, (g, w, h) => paintAshlar(g, w, h, 80, 128)), roughness: 0.95 }),
    archwide: std("archwide", { map: tex(256, 256, paintArchGlass(4)), roughness: 0.55 }),
    archnarrow: std("archnarrow", { map: tex(128, 256, paintArchGlass(1)), roughness: 0.55 }),
    rail: std("rail", { map: tex(64, 64, paintRail), transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.2 }),
    sign: std("sign", { map: tex(256, 256, paintSign), transparent: true, alphaTest: 0.4, roughness: 0.6 }),
  };
  const A = makeAcc();
  const P3 = (p, y) => [p[0], y, p[1]];
  const UP = [0, 1, 0], DN = [0, -1, 0], neg = (n) => [-n[0], -n[1], -n[2]];
  const inPark = (x, z) => inside(x, z, PODIUM) || inside(x, z, ROOF_PARK);
  const roofY = (n) => BASE + n * FLOOR;
  const shrubs = [];                                          // [x, y, z, radius, height]

  // ---- the two slabs: narrow bays (pods) and, between them, wide bays or recessed balconies ----
  // the arcade under a run of face points: an arch between two piers, its soffit running back to the glass
  const arcade = (pts, nrm) => {
    const n = pts.length - 1, m = pts[n >> 1]; if (inPark(m[0] - nrm[n >> 1][0], m[1] - nrm[n >> 1][2])) return;
    const y = (j) => SPRING + (BASE - 0.25 - SPRING) * Math.sqrt(Math.max(0, 1 - (2 * j / n - 1) ** 2));
    const back = (j) => [pts[j][0] - nrm[j][0] * GLASS, pts[j][1] - nrm[j][2] * GLASS];
    for (let j = 0; j < n; j++) {
      A.quad("concrete", P3(pts[j], y(j)), P3(pts[j + 1], y(j + 1)), P3(pts[j + 1], BASE), P3(pts[j], BASE), nrm[j], nrm[j + 1], nrm[j + 1], nrm[j]);
      A.quad("concrete", P3(pts[j], y(j)), P3(pts[j + 1], y(j + 1)), P3(back(j + 1), y(j + 1)), P3(back(j), y(j)), DN);
    }
  };
  for (const side of [0, 1]) {
    const sg = side ? 1 : -1, row = PODS[side], last = row.length - 1;
    const pods = row.map(([f, n, after], k) => {
      const q = along(f), W = q.w[side], at = (o, e) => [q.x + sg * q.n[0] * (W + o) + q.t[0] * e, q.z + sg * q.n[1] * (W + o) + q.t[1] * e];
      return { f, n, after, k, q, W, at, out: [sg * q.n[0], 0, sg * q.n[1]], T: [q.t[0], 0, q.t[1]] };
    });
    const face = (f, o) => { const q = along(f); return [q.x + sg * q.n[0] * (q.w[side] + o), q.z + sg * q.n[1] * (q.w[side] + o)]; };
    const nrmAt = (f) => { const q = along(f); return [sg * q.n[0], 0, sg * q.n[1]]; };
    const deck = (k) => side === 1 && k >= 7 ? "pavers" : "roof";
    // the wide bays
    for (let k = 0; k < last; k++) {
      const a = pods[k], b = pods[k + 1], top = roofY(a.after), rel = (p, f) => { const x = face(f, -0.6); return (x[0] - p.q.x) * p.q.t[0] + (x[1] - p.q.z) * p.q.t[1]; };
      let fa = a.f, fb = b.f; while (rel(a, fa) < HALF - 0.1 && fa < b.f) fa += 0.02; while (rel(b, fb) > -HALF + 0.1 && fb > a.f) fb -= 0.02;
      const p0 = face(fa, 0), p1 = face(fb, 0), gap = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), recess = gap < 4.6, n = recess ? 4 : 10;
      const mat = recess ? "balcony" : "ribbon", pts = [], nr = [], inn = [], v0 = ((k * 3 + side) % 4) / 4, v1 = v0 + a.after / 4;
      for (let j = 0; j <= n; j++) {
        const u = j / n, f = fa + (fb - fa) * u; pts.push(face(f, recess ? -1.7 : -0.5 + 1.1 * Math.sin(Math.PI * u)));
        const q = along(f), d = recess ? 0 : 1.1 * Math.PI / gap * Math.cos(Math.PI * u), x = sg * q.n[0] - d * q.t[0], z = sg * q.n[1] - d * q.t[1], l = Math.hypot(x, z); nr.push([x / l, 0, z / l]);
        const g = along(a.f + (b.f - a.f) * u); inn.push([g.x + sg * g.n[0] * ATRIUM, g.z + sg * g.n[1] * ATRIUM]);
      }
      const sky = side ? SKY_R - 0.4 : SKY_L - 0.8;
      for (let j = 0; j < n; j++) {
        A.quad(mat, P3(pts[j], BASE), P3(pts[j + 1], BASE), P3(pts[j + 1], top), P3(pts[j], top), nr[j], nr[j + 1], nr[j + 1], nr[j], [[j / n, v0], [(j + 1) / n, v0], [(j + 1) / n, v1], [j / n, v1]]);
        A.quad(deck(k), P3(pts[j], top), P3(pts[j + 1], top), P3(inn[j + 1], top), P3(inn[j], top), UP);
        if (top > sky) A.quad("concrete", P3(inn[j], sky), P3(inn[j + 1], sky), P3(inn[j + 1], top), P3(inn[j], top), neg(nr[j]));
        const i0 = [pts[j][0] - nr[j][0] * 0.15, pts[j][1] - nr[j][2] * 0.15], i1 = [pts[j + 1][0] - nr[j + 1][0] * 0.15, pts[j + 1][1] - nr[j + 1][2] * 0.15], L = Math.hypot(i1[0] - i0[0], i1[1] - i0[1]);
        A.quad("rail", P3(i0, top), P3(i1, top), P3(i1, top + 1.05), P3(i0, top + 1.05), nr[j], nr[j + 1], nr[j + 1], nr[j], [[0, 0], [L, 0], [L, 1], [0, 1]]);
      }
      for (const [j, d] of [[0, -1], [n, 1]]) {            // a wide bay's shoulders, back to the narrow bay's side
        const p = pts[j], b = [p[0] - nrmAt(j ? fb : fa)[0] * 1.6, p[1] - nrmAt(j ? fb : fa)[2] * 1.6], t = along(j ? fb : fa).t; if (!recess) A.quad("concrete", P3(p, BASE), P3(b, BASE), P3(b, top), P3(p, top), [d * t[0], 0, d * t[1]]);
      }
      arcade(pts, nr);
    }
    // the narrow bays: rounded at both ends, blank sides, standing above their neighbours under a white roof with a raised rim
    for (const p of pods) {
      const { k, at, W, out, T, q } = p, before = k ? pods[k - 1].after : 0, after = k < last ? p.after : 0, tip = k === 0 || k === last;
      const flush = !tip && p.n <= Math.max(before, after), top = roofY(p.n) + 0.04, L = W - ATRIUM + 0.05, N = 12;
      const curve = (e) => 2.0 * Math.abs(e / HALF) ** 3;
      const front = Array.from({ length: N + 1 }, (_, j) => { const e = -HALF + 2 * HALF * j / N; return [0.4 - curve(e), e]; });
      const back = Array.from({ length: 9 }, (_, j) => { const e = HALF - 2 * HALF * j / 8; return [-L + curve(e), e]; });
      const vec = (o, e) => { const l = Math.hypot(o, e); return [(out[0] * o + T[0] * e) / l, 0, (out[2] * o + T[2] * e) / l]; };
      const slope = (e) => Math.sign(e) * 6 * (e / HALF) ** 2 / HALF;
      const rise = top + (flush ? 0 : RIM), fl = (n) => (n ? roofY(n) - 0.3 : BASE);
      const v0 = ((k * 5 + 2 * side) % 4) / 4, v1 = v0 + p.n / 4;
      const pts = front.map(([o, e]) => at(o, e)), nr = front.map(([, e]) => vec(1, slope(e)));
      const len = [0]; for (let j = 1; j <= N; j++) len.push(len[j - 1] + Math.hypot(front[j][0] - front[j - 1][0], front[j][1] - front[j - 1][1]));
      for (let j = 0; j < N; j++) {
        const u0 = len[j] / len[N], u1 = len[j + 1] / len[N];
        A.quad("bay", P3(pts[j], BASE), P3(pts[j + 1], BASE), P3(pts[j + 1], roofY(p.n)), P3(pts[j], roofY(p.n)), nr[j], nr[j + 1], nr[j + 1], nr[j], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
        A.quad("concrete", P3(pts[j], roofY(p.n)), P3(pts[j + 1], roofY(p.n)), P3(pts[j + 1], rise), P3(pts[j], rise), nr[j], nr[j + 1], nr[j + 1], nr[j]);
      }
      const uv = (s, y) => [s / 6, (y - BASE) / (2 * FLOOR)];
      for (const [e, y0] of [[-HALF, fl(before)], [HALF, fl(after)]]) {
        const a = at(-1.6, e), b = at(-L + 2, e), s = L - 3.6; if (y0 >= rise) continue;
        A.quad("panel", P3(a, y0), P3(b, y0), P3(b, rise), P3(a, rise), vec(0, e), undefined, undefined, undefined, [uv(0, y0), uv(s, y0), uv(s, rise), uv(0, rise)]);
      }
      const yb = tip ? BASE : (side ? SKY_R : SKY_L) - 0.8;
      if (!flush) for (let j = 0; j < 8; j++) {
        const [a, b] = [back[j], back[j + 1]], na = vec(-1, slope(a[1])), nb = vec(-1, slope(b[1]));
        A.quad("panel", P3(at(...a), yb), P3(at(...b), yb), P3(at(...b), rise), P3(at(...a), rise), na, nb, nb, na, [uv(a[1], yb), uv(b[1], yb), uv(b[1], rise), uv(a[1], rise)]);
      }
      const ring = [...front, ...back];
      if (flush) {
        A.flat(THREE, deck(k), ring.map((r) => at(...r)), top, 1);
        for (let j = 0; j < N; j++) A.quad("rail", P3(pts[j], top), P3(pts[j + 1], top), P3(pts[j + 1], top + 1.05), P3(pts[j], top + 1.05), nr[j], nr[j + 1], nr[j + 1], nr[j], [[j / 2, 0], [j / 2 + 0.5, 0], [j / 2 + 0.5, 1], [j / 2, 1]]);
      } else {
        const s = 1 - 0.4 / HALF, inner = ring.map(([o, e]) => { const m = (0.4 - L) / 2, h = (L + 0.4) / 2; return at(m + (o - m) * (h - 0.4) / h, e * s); }), outer = ring.map((r) => at(...r));
        A.flat(THREE, "white", inner, top, 1);
        for (let j = 0; j < ring.length; j++) { const i = (j + 1) % ring.length; A.quad("white", P3(outer[j], rise), P3(outer[i], rise), P3(inner[i], rise), P3(inner[j], rise), UP); }
        const mid = at((0.4 - L) / 2, 0);
        for (let j = 0; j < ring.length; j++) { const i = (j + 1) % ring.length, x = mid[0] - (inner[i][0] + inner[j][0]) / 2, z = mid[1] - (inner[i][1] + inner[j][1]) / 2, l = Math.hypot(x, z); A.quad("white", P3(inner[j], top), P3(inner[i], top), P3(inner[i], rise), P3(inner[j], rise), [x / l, 0, z / l]); }
      }
      arcade(pts, nr);
      // the slender piers at the bay's two edges (and under a tip's blank wall)
      const feet = [[-0.75, -HALF], [-0.75, HALF]]; if (tip) for (const o of [-6, -10.6]) feet.push([o, k ? HALF - 0.5 : -HALF + 0.5]);
      for (const [o, e] of feet) {
        const c = at(o, e); if (inPark(c[0], c[1])) continue;
        const y1 = o < -1 ? BASE : SPRING + 1.4, cs = [[o - 0.55, e - 0.45], [o + 0.55, e - 0.45], [o + 0.55, e + 0.45], [o - 0.55, e + 0.45]].map((r) => at(...r));
        for (const [i, j, nn] of [[0, 1, neg(T)], [1, 2, out], [2, 3, T], [3, 0, neg(out)]]) A.quad("concrete", P3(cs[i], FOOT), P3(cs[j], FOOT), P3(cs[j], y1), P3(cs[i], y1), nn);
      }
      // the tower with the letters (its inner end faces north)
      if (side === 1 && k === 1) for (let j = 0; j < 8; j++) {
        const e0 = -2 + j / 2, e1 = e0 + 0.5, a = at(-L + curve(e0) - 0.08, e0), b = at(-L + curve(e1) - 0.08, e1), y0 = roofY(p.n) - 4.3, y1 = roofY(p.n) - 0.5;
        A.quad("sign", P3(a, y0), P3(b, y0), P3(b, y1), P3(a, y1), neg(out), undefined, undefined, undefined, [[1 - j / 8, 0], [1 - (j + 1) / 8, 0], [1 - (j + 1) / 8, 1], [1 - j / 8, 1]]);
      }
    }
    // two small roof houses on the south deck (LiDAR)
    if (side === 1) for (const [f, o0, o1, e0, e1, yy] of [[50.1, -10.6, -5.6, -2.6, 2.6, 3.0], [66.6, -8, -4.5, -2.2, 2.2, 2.8]]) {
      const q = along(f), W = q.w[1], at = (o, e) => [q.x + q.n[0] * (W + o) + q.t[0] * e, q.z + q.n[1] * (W + o) + q.t[1] * e], c = [at(o0, e0), at(o1, e0), at(o1, e1), at(o0, e1)], y0 = roofY(10), T = [q.t[0], 0, q.t[1]], O = [q.n[0], 0, q.n[1]];
      for (const [i, j, nn] of [[0, 1, neg(T)], [1, 2, O], [2, 3, T], [3, 0, neg(O)]]) A.quad("panel", P3(c[i], y0), P3(c[j], y0), P3(c[j], y0 + yy), P3(c[i], y0 + yy), nn, undefined, undefined, undefined, [[0, 0], [0.8, 0], [0.8, 0.5], [0, 0.5]]);
      A.quad("white", ...c.map((p) => P3(p, y0 + yy)), UP);
    }
  }
  // the south deck's planted beds (NAIP 2019): a low curb, soil and shrubs
  for (const [x, z, a, b, r] of [[-29.8, 10.4, 2.6, 1.5, 0.9], [-37.4, 21.4, 2.2, 1.1, 1.5], [-37.0, 34.6, 2.4, 1.2, 1.7], [-31, 32.8, 2.8, 1.6, 0.4], [-30.6, 47.8, 2.8, 1.3, 0.8], [-24.4, 45.6, 3.4, 1.7, 0.8], [-19, 53.3, 3.4, 1.8, 0.5]]) {
    const y = roofY(10) + 0.04, c = Math.cos(r), s = Math.sin(r), ring = circle(0, 0, a, 14, b).map(([u, v]) => [x + u * c - v * s, z + u * s + v * c]);
    A.wall("concrete", ring, y, y + 0.55, 4, 1, true, 1); A.flat(THREE, "lawn", ring, y + 0.55, 1);
    for (let i = 0; i < 5; i++) { const u = (i - 2) * a * 0.38, v = (rnd2() - 0.5) * b * 0.7; shrubs.push([x + u * c - v * s, y + 0.75, z + u * s + v * c, 0.6 + 0.4 * rnd2(), 0.7 + 0.8 * rnd2()]); }
  }
  // ---- the open glazed base: glass set back behind the piers, two balcony slabs with railings, a dark undercroft ----
  {
    const off = (side, d) => SP.map((p) => { const s = (side ? 1 : -1) * (p.w[side] - d); return [p.x + p.n[0] * s, p.z + p.n[1] * s]; });
    for (const side of [0, 1]) {
      const sg = side ? 1 : -1, G = off(side, GLASS), E = off(side, 0.5), D = off(side, GLASS + 1.6);
      let u = 0;
      for (let i = 0; i < SP.length - 1; i++) {
        const nn = [sg * SP[i].n[0], 0, sg * SP[i].n[1]], u1 = u + Math.hypot(G[i + 1][0] - G[i][0], G[i + 1][1] - G[i][1]), a = u / 6, b = u1 / 6; u = u1;
        if (inPark(...E[i]) && inPark(...E[i + 1])) continue;
        const end = i === 0 || i === SP.length - 2;           // the tips' own glass closes the ends
        if (!end) A.quad("base", P3(G[i], LV1), P3(G[i + 1], LV1), P3(G[i + 1], BASE), P3(G[i], BASE), nn, nn, nn, nn, [[a, 0], [b, 0], [b, 2], [a, 2]]);
        if (!end) A.quad("dark", P3(D[i], FOOT), P3(D[i + 1], FOOT), P3(D[i + 1], LV1 - 0.45), P3(D[i], LV1 - 0.45), nn);
        for (const y of [LV1, LV2]) {
          const I = y === LV1 ? D : G;
          A.quad("concrete", P3(I[i], y), P3(I[i + 1], y), P3(E[i + 1], y), P3(E[i], y), UP); A.quad("concrete", P3(I[i], y - 0.45), P3(I[i + 1], y - 0.45), P3(E[i + 1], y - 0.45), P3(E[i], y - 0.45), DN);
          A.quad("concrete", P3(E[i], y - 0.45), P3(E[i + 1], y - 0.45), P3(E[i + 1], y), P3(E[i], y), nn);
          const L = Math.hypot(E[i + 1][0] - E[i][0], E[i + 1][1] - E[i][1]); A.quad("rail", P3(E[i], y), P3(E[i + 1], y), P3(E[i + 1], y + 1.05), P3(E[i], y + 1.05), nn, nn, nn, nn, [[0, 0], [L, 0], [L, 1], [0, 1]]);
        }
      }
    }
    // the tips: glass and slab edges under the blank walls; above, the recessed strip of dark domed panes
    for (const [f, d, fd] of [[1.1, -1, 1.0], [SP.length - 2.1, 1, SP.length - 2]]) {
      const q = along(f), nn = [d * q.t[0], 0, d * q.t[1]], pt = (s, a = 0) => [q.x + q.n[0] * s + d * q.t[0] * a, q.z + q.n[1] * s + d * q.t[1] * a], a = -q.w[0] + GLASS, b = q.w[1] - GLASS, W = b - a;
      A.quad("base", P3(pt(a), LV1), P3(pt(b), LV1), P3(pt(b), BASE), P3(pt(a), BASE), nn, nn, nn, nn, [[0, 0], [W / 6, 0], [W / 6, 2], [0, 2]]);
      A.quad("dark", P3(pt(a + 1.6), FOOT), P3(pt(b - 1.6), FOOT), P3(pt(b - 1.6), LV1 - 0.45), P3(pt(a + 1.6), LV1 - 0.45), nn);
      for (const y of [LV1, LV2]) { A.quad("concrete", P3(pt(a), y), P3(pt(b), y), P3(pt(b, 2.3), y), P3(pt(a, 2.3), y), UP); A.quad("concrete", P3(pt(a), y - 0.45), P3(pt(b), y - 0.45), P3(pt(b, 2.3), y - 0.45), P3(pt(a, 2.3), y - 0.45), DN); A.quad("concrete", P3(pt(a, 2.3), y - 0.45), P3(pt(b, 2.3), y - 0.45), P3(pt(b, 2.3), y), P3(pt(a, 2.3), y), nn); }
      const g = along(fd), gp = (s) => [g.x + g.n[0] * s, g.z + g.n[1] * s], S = ATRIUM + 0.4;
      A.quad("dome", P3(gp(-S), BASE), P3(gp(S), BASE), P3(gp(S), SKY_R + 0.1), P3(gp(-S), SKY_L + 0.1), nn, nn, nn, nn, [[0, 0], [2, 0], [2, 5], [0, 4.1]]);
    }
    A.flat(THREE, "concrete", BAND, BASE - 0.02, 1); A.flat(THREE, "concrete", BAND, BASE - 0.06, -1);
  }
  // ---- River Road's skylight: dark ribbed glass sloping one way, up from the left slab to the right, with white ribs ----
  {
    const n = 2 * (SP.length - 3), pt = (q, s, up = 0) => { const v = (s + ATRIUM) / (2 * ATRIUM); return [q.x + q.n[0] * s, SKY_L + (SKY_R - SKY_L) * v + up, q.z + q.n[1] * s]; };
    const sl = Math.hypot(2 * ATRIUM, SKY_R - SKY_L), nu = (q) => [-q.n[0] * (SKY_R - SKY_L) / sl, 2 * ATRIUM / sl, -q.n[1] * (SKY_R - SKY_L) / sl];
    for (let i = 0; i < n; i++) {
      const a = along(1 + i / 2), b = along(1.5 + i / 2), na = nu(a), nb = nu(b);
      A.quad("skylight", pt(a, -ATRIUM), pt(b, -ATRIUM), pt(b, ATRIUM), pt(a, ATRIUM), na, nb, nb, na);
      A.quad("concrete", [pt(a, -ATRIUM)[0], SKY_L - 0.8, pt(a, -ATRIUM)[2]], [pt(b, -ATRIUM)[0], SKY_L - 0.8, pt(b, -ATRIUM)[2]], pt(b, -ATRIUM), pt(a, -ATRIUM), [-a.n[0], 0, -a.n[1]]);
      const h = 0.13, t = [a.t[0] * h, a.t[1] * h], m = (p, k) => [p[0] + t[0] * k, p[1], p[2] + t[1] * k], lo = pt(a, -ATRIUM), hi = pt(a, ATRIUM), lu = pt(a, -ATRIUM, 0.22), hu = pt(a, ATRIUM, 0.22);
      A.quad("white", m(lu, -1), m(lu, 1), m(hu, 1), m(hu, -1), na);
      for (const k of [-1, 1]) A.quad("white", m(lo, k), m(hi, k), m(hu, k), m(lu, k), [k * a.t[0], 0, k * a.t[1]]);
    }
  }
  // ---- the plinth (River City Self Park and the commercial floors), its terrace and roof park ----
  const PAR = PODIUM_TOP + 0.3, pc = [30, 0];
  const frame = (a, b) => {   // P(s, d, y): s metres along a -> b, d metres outward, y up
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    let n = [t[1], -t[0]]; if ((a[0] - pc[0]) * n[0] + (a[1] - pc[1]) * n[1] < 0) n = [-n[0], -n[1]];
    return { L, t, n, N: [n[0], 0, n[1]], T: [t[0], 0, t[1]], B: [-t[0], 0, -t[1]], P: (s, d, y) => [a[0] + t[0] * s + n[0] * d, y, a[1] + t[1] * s + n[1] * d] };
  };
  // a strip from s0 to s1, each end mitred (m, the tangent of half the corner) or square (0); returns q(material, d0, y0, d1, y1, normal0, normal1, uv(s, y))
  const strip = (F, s0, s1, m0 = 0, m1 = 0) => (m, d0, y0, d1, y1, n0, n1 = n0, uv) => {
    const a0 = s0 - m0 * d0, b0 = s1 + m1 * d0, a1 = s0 - m0 * d1, b1 = s1 + m1 * d1;
    A.quad(m, F.P(a0, d0, y0), F.P(b0, d0, y0), F.P(b1, d1, y1), F.P(a1, d1, y1), n0, n0, n1, n1, uv ? [uv(a0, y0), uv(b0, y0), uv(b1, y1), uv(a1, y1)] : undefined);
  };
  const rail = (F, s0, s1, d, y, m0 = 0, m1 = 0) => strip(F, s0, s1, m0, m1)("rail", d, y, d, y + 1.05, F.N, F.N, (s, yy) => [s, (yy - y) / 1.05]);
  const box = (m, F, sc, dc, ls, ld, y0, y1) => {
    const a = sc - ls / 2, b = sc + ls / 2, c = dc - ld / 2, e = dc + ld / 2;
    A.quad(m, F.P(a, e, y0), F.P(b, e, y0), F.P(b, e, y1), F.P(a, e, y1), F.N); A.quad(m, F.P(a, c, y0), F.P(b, c, y0), F.P(b, c, y1), F.P(a, c, y1), neg(F.N));
    A.quad(m, F.P(a, c, y0), F.P(a, e, y0), F.P(a, e, y1), F.P(a, c, y1), F.B); A.quad(m, F.P(b, c, y0), F.P(b, e, y0), F.P(b, e, y1), F.P(b, c, y1), F.T);
    A.quad(m, F.P(a, c, y1), F.P(b, c, y1), F.P(b, e, y1), F.P(a, e, y1), UP);
  };
  const cyl = (m, x, z, r, y0, y1, n = 12, cap = false) => {
    for (let i = 0; i < n; i++) {
      const a0 = i / n * 2 * Math.PI, a1 = (i + 1) / n * 2 * Math.PI, n0 = [Math.cos(a0), 0, Math.sin(a0)], n1 = [Math.cos(a1), 0, Math.sin(a1)];
      const p0 = [x + r * n0[0], z + r * n0[2]], p1 = [x + r * n1[0], z + r * n1[2]];
      A.quad(m, [p0[0], y0, p0[1]], [p1[0], y0, p1[1]], [p1[0], y1, p1[1]], [p0[0], y1, p0[1]], n0, n1, n1, n0);
      if (cap) A.tri(m, [x, y1, z], [p0[0], y1, p0[1]], [p1[0], y1, p1[1]], UP);
    }
  };
  const lamps = [];
  const SE = PODIUM[PODIUM.length - 1], KN = PODIUM[0], NEc = [KN[0] - 0.45, -77.3], NWc = [24.5, -77];   // the terrace's corners: LiDAR
  const Fw = frame(SE, NEc), sT = SE[1] - KN[1];
  {
    // Wells St: a plain base course, rock-faced stone with real arches (S to N, metres from the south end), a two-step coping, the ledge
    const st = (s, y) => [s / 6.4, y / 4], qw = strip(Fw, 0, Fw.L);
    qw("concrete", LEDGE + 0.1, 0, LEDGE + 0.1, STREET, Fw.N); qw("concrete", LEDGE + 0.1, STREET, LEDGE, STREET, UP);
    const V2 = (s, y) => new THREE.Vector2(s, y), holes = ARCHES.map(([c, wide]) => {
      const r = wide ? 3.4 : 1.3, spring = wide ? 3.95 : 5.3, n = wide ? 14 : 8;
      return { c, wide, r, spring, n, pts: [[c + r, SILL], ...Array.from({ length: n + 1 }, (_, i) => [c + r * Math.cos(i / n * Math.PI), spring + r * Math.sin(i / n * Math.PI)]), [c - r, SILL]] };
    });
    const outer = [[0, STREET], [Fw.L, STREET], [Fw.L, STONE], [0, STONE]], all = [...outer, ...holes.flatMap((h) => h.pts)];
    for (const t of THREE.ShapeUtils.triangulateShape(outer.map((p) => V2(...p)), holes.map((h) => h.pts.map((p) => V2(...p))))) { const p = t.map((i) => all[i]); A.tri("stone", ...p.map(([s, y]) => Fw.P(s, LEDGE, y)), Fw.N, Fw.N, Fw.N, ...p.map((q) => st(...q))); }
    for (const h of holes) {
      const DEEP = 0.45, m = h.wide ? "archwide" : "archnarrow", H = h.spring + h.r - SILL, guv = ([s, y]) => [(s - h.c + h.r) / (2 * h.r), (y - SILL) / H];
      for (let i = 0; i < h.pts.length; i++) {
        const a = h.pts[i], b = h.pts[(i + 1) % h.pts.length], mx = h.c - (a[0] + b[0]) / 2, sill = i === h.pts.length - 1;
        const my = sill ? 1 : (a[1] + b[1]) / 2 > h.spring ? h.spring - (a[1] + b[1]) / 2 : 0, l = Math.hypot(sill ? 0 : mx, my) || 1, nn = [Fw.T[0] * (sill ? 0 : mx) / l, my / l, Fw.T[2] * (sill ? 0 : mx) / l];
        A.quad(sill ? "concrete" : "stone", Fw.P(a[0], LEDGE, a[1]), Fw.P(b[0], LEDGE, b[1]), Fw.P(b[0], LEDGE - DEEP, b[1]), Fw.P(a[0], LEDGE - DEEP, a[1]), nn, undefined, undefined, undefined, [[0, a[1] / 4], [0, b[1] / 4], [0.07, b[1] / 4], [0.07, a[1] / 4]]);
        if (i > 0 && i < h.pts.length - 1) A.tri(m, Fw.P(...[h.pts[0][0], LEDGE - DEEP, h.pts[0][1]]), Fw.P(a[0], LEDGE - DEEP, a[1]), Fw.P(b[0], LEDGE - DEEP, b[1]), Fw.N, Fw.N, Fw.N, guv(h.pts[0]), guv(a), guv(b));
      }
      box("concrete", Fw, h.c, LEDGE - 0.1, 2 * h.r + 0.5, 0.6, SILL - 0.3, SILL + 0.02);
      // the voussoirs: rough blocks, each standing out a little differently
      const nv = h.wide ? 15 : 9;
      for (let i = 0; i < nv; i++) {
        const a0 = (i + 0.04) / nv * Math.PI, a1 = (i + 0.96) / nv * Math.PI, d = LEDGE + 0.07 + 0.13 * rnd2(), R0 = h.r, R1 = h.r + 0.5 + 0.14 * rnd2();
        const c = [[R0, a0], [R0, a1], [R1, a1], [R1, a0]].map(([r, a]) => [h.c + r * Math.cos(a), h.spring + r * Math.sin(a)]), o = rnd2();
        A.quad("stone", ...c.map(([s, y]) => Fw.P(s, d, y)), Fw.N, undefined, undefined, undefined, [[o, o], [o, o + 0.12], [o + 0.1, o + 0.12], [o + 0.1, o]]);
        for (let e = 0; e < 4; e++) { const p = c[e], q = c[(e + 1) % 4], x = (p[0] + q[0] - (c[0][0] + c[2][0])) / 2, y = (p[1] + q[1] - (c[0][1] + c[2][1])) / 2, l = Math.hypot(x, y); A.quad("stone", Fw.P(p[0], LEDGE, p[1]), Fw.P(q[0], LEDGE, q[1]), Fw.P(q[0], d, q[1]), Fw.P(p[0], d, p[1]), [Fw.T[0] * x / l, y / l, Fw.T[2] * x / l]); }
      }
    }
    for (const [d, y0, y1, dn] of [[LEDGE + 0.22, STONE, STONE + 0.3, LEDGE], [LEDGE + 0.45, STONE + 0.3, TER, LEDGE + 0.22]]) { qw("concrete", dn, y0, d, y0, DN); qw("concrete", d, y0, d, y1, Fw.N); }
    qw("paving", LEDGE + 0.45, TER, 0, TER, UP); rail(Fw, 0, Fw.L, LEDGE - 0.75, TER);
    for (const [s, n] of [[0, Fw.B], [Fw.L, Fw.T]]) {
      A.quad("stone", Fw.P(s, 0, 0), Fw.P(s, LEDGE, 0), Fw.P(s, LEDGE, STONE), Fw.P(s, 0, STONE), n, n, n, n, [st(0, 0), st(LEDGE, 0), st(LEDGE, STONE), st(0, STONE)]);
      A.quad("concrete", Fw.P(s, 0, STONE), Fw.P(s, LEDGE + 0.45, STONE), Fw.P(s, LEDGE + 0.45, TER), Fw.P(s, 0, TER), n);
    }
    // the upper storey: glass on the line, the coved soffit, the fascia, the parapet and its railing
    const R = FAS - GLZ, cove = (a) => [R - R * Math.cos(a), GLZ + R * Math.sin(a)];
    const upper = (F, s0, s1, m0 = 0, m1 = 0) => {
      const q = strip(F, s0, s1, m0, m1);
      q("base", 0, TER, 0, GLZ, F.N, F.N, (s, y) => [s / 6, (y - TER) / (GLZ - TER)]);
      for (let i = 0; i < 5; i++) { const a0 = i / 5 * Math.PI / 2, a1 = (i + 1) / 5 * Math.PI / 2, nr = (a) => [F.n[0] * Math.cos(a), -Math.sin(a), F.n[1] * Math.cos(a)]; q("concrete", ...cove(a0), ...cove(a1), nr(a0), nr(a1)); }
      q("concrete", R, FAS, R + 0.4, FAS, DN); q("white", R + 0.4, FAS, R + 0.4, PAR, F.N); q("white", R + 0.4, PAR, R + 0.1, PAR, UP);
      q("concrete", R + 0.1, PAR, R + 0.1, PODIUM_TOP, neg(F.N)); q("paving", R + 0.1, PODIUM_TOP, 0, PODIUM_TOP, UP);
      rail(F, s0, s1, R + 0.25, PAR, m0, m1);
      for (const [s, n, m] of [[s0, F.B, m0], [s1, F.T, m1]]) if (!m) {   // a square end's cap
        const pts = [0, 1, 2, 3, 4, 5].map((i) => cove(i / 5 * Math.PI / 2)).concat([[R + 0.4, FAS], [R + 0.4, PAR]]);
        for (let i = 0; i + 1 < pts.length; i++) A.tri("concrete", F.P(s, 0, PAR), F.P(s, ...pts[i]), F.P(s, ...pts[i + 1]), n);
      }
    };
    const Fp = frame(KN, PODIUM[1]), mit = Math.tan(Math.acos(Fw.n[0] * Fp.n[0] + Fw.n[1] * Fp.n[1]) / 2);
    upper(Fw, 0, sT, 0, mit); upper(Fp, 0, Fp.L + 2, mit, 0);
    // the pavilion's white roof along the terrace
    { const c = [[0.6, -0.4], [Fp.L, -0.4], [Fp.L, -4.4], [2.4, -4.4]].map(([s, d]) => Fp.P(s, d, 0)).map((p) => [p[0], p[2]]); A.flat(THREE, "white", c, PODIUM_TOP + 0.5, 1); A.wall("white", c, PODIUM_TOP, PODIUM_TOP + 0.5, 4, 1, true, 1); A.wall("white", c, PODIUM_TOP, PODIUM_TOP + 0.5, 4, 1, true, -1); }
    // the ledge: planters with trailing shrubs, slim globe-topped lamps
    for (let s = 5.2; s < Fw.L - 2; s += 8.53) {
      box("concrete", Fw, s, LEDGE - 0.15, 3.4, 0.7, TER, TER + 0.35);
      for (let i = 0; i < 4; i++) { const p = Fw.P(s - 1.3 + i * 0.85 + 0.3 * rnd2(), LEDGE + 0.05 + 0.3 * rnd2(), 0); shrubs.push([p[0], TER + 0.3 + 0.2 * rnd2(), p[2], 0.5 + 0.2 * rnd2(), 0.45 + 0.4 * rnd2()]); }
      const l = Fw.P(s + 4.2, LEDGE - 0.4, 0); cyl("dark", l[0], l[2], 0.06, TER, TER + 3.0, 6); lamps.push([l[0], TER + 3.15, l[2]]);
    }
    // the south wall (Goldberg's south elevation): vertical concrete panels, beams at two levels, truck doors, the car park's door, louvers
    const Fs = frame([8, 38.3], SE), qs = strip(Fs, 0, Fs.L);
    qs("panel", 0, -3.6, 0, PAR, Fs.N, Fs.N, (s, y) => [s / 3, y / 10.64]); qs("concrete", 0, PAR, -0.3, PAR, UP); rail(Fs, 0, Fs.L, -0.15, PAR);
    for (const y of [LV1, TER]) { qs("concrete", 0, y - 0.6, 0.4, y - 0.6, DN); qs("concrete", 0.4, y - 0.6, 0.4, y, Fs.N); qs("concrete", 0.4, y, 0, y, UP); }
    const door = (m, a, b, y0, y1) => strip(Fs, a - 8, b - 8)(m, 0.04, y0, 0.04, y1, Fs.N);
    door("dark", 10, 18, -3.6, -0.8); door("white", 28.6, 32.4, -0.8, 1.95); door("white", 34, 37.8, -0.8, 1.95); door("dark", 39.6, 40.7, -0.8, 1.5); for (const a of [47, 53, 59]) door("dark", a, a + 1.8, 0.5, 1.4);
    // the terrace: a slab on round columns, open to the north with glass set back, a stone pier at Wells St, an oval well
    const Fn = frame(NEc, NWc), qn = strip(Fn, 0, Fn.L), SOF = TER - 1.0;
    qn("concrete", 0, SOF, 0, TER + 0.15, Fn.N); qn("concrete", 0, SOF, -3.2, SOF, DN); qn("base", -3.2, 0, -3.2, SOF, Fn.N, Fn.N, (s, y) => [s / 6, y / SOF]);
    strip(Fn, 0, 3)("stone", 0.05, 0, 0.05, SOF, Fn.N, Fn.N, st);
    A.quad("stone", Fn.P(3, 0.05, 0), Fn.P(3, -3.2, 0), Fn.P(3, -3.2, SOF), Fn.P(3, 0.05, SOF), Fn.T, Fn.T, Fn.T, Fn.T, [st(0, 0), st(3.2, 0), st(3.2, SOF), st(0, SOF)]);
    for (let s = 9; s < Fn.L - 1; s += 7.4) { const p = Fn.P(s, -0.7, 0); cyl("white", p[0], p[2], 0.38, 0, SOF); }
    rail(Fn, 0, Fn.L, -0.1, TER + 0.15);
    const oval = circle(45, -64.2, 7.3, 28, 3.6), W2 = [18.5, -68];
    A.flat(THREE, "paving", [NEc, NWc, W2, [24, -56], [33, -44], PODIUM[1], KN], TER, 1, [oval.slice().reverse()]);
    A.wall("concrete", oval, 3, TER + 0.5, 4, 4, true, -1); A.wall("concrete", oval, TER, TER + 0.5, 4, 4, true, 1); A.flat(THREE, "lawn", oval, 3.2, 1);
    for (const o of [1, -1]) A.wall("concrete", [NWc, W2], 0, TER + 0.15, 4, 4, false, o);
    // the lower plaza at the S's north foot (LiDAR: 2.7 m)
    const PL = [[-9, -76.4], [24.4, -76.8], [18.5, -68], [6, -66], [-8, -68]]; A.flat(THREE, "paving", PL, 2.7, 1); for (const o of [1, -1]) A.wall("concrete", PL.slice(0, 2), 0, 2.7, 4, 4, false, o), A.wall("concrete", [PL[0], PL[4]], 0, 2.7, 4, 4, false, o);
    // the roof park (Goldberg's plan, NAIP 2019): lawn, a paved court round the pavilion, a loop of pale paths, two concrete stacks
    A.flat(THREE, "paving", PODIUM, PODIUM_TOP, 1); A.flat(THREE, "lawn", ROOF_PARK, PODIUM_TOP + 0.06, 1);
    A.flat(THREE, "path", circle(43, 17.5, 16.5, 32, 9.8), PODIUM_TOP + 0.12, 1); A.flat(THREE, "lawn", circle(50.5, 17.5, 6.2, 24, 5.6), PODIUM_TOP + 0.18, 1);
    for (const [y, pts] of [[0.15, [[36, 9], [39, 0], [43, -9], [46.5, -18], [46.5, -29], [49, -34.5], [54, -36.5], [59, -34], [60.5, -28], [59, -21.5], [53.5, -18.5], [46.5, -18]]], [0.21, [[57, 21], [58.5, 27], [54, 32.5], [44, 33.5], [30, 33]]]]) {
      const c = []; for (let i = 0; i + 1 < pts.length; i++) for (let u = 0; u < 1; u += 0.25) { const g = (k) => pts[Math.max(0, Math.min(pts.length - 1, k))], [a, b, d, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; c.push([0, 1].map((x) => 0.5 * (2 * b[x] + (d[x] - a[x]) * u + (2 * a[x] - 5 * b[x] + 4 * d[x] - e[x]) * u * u + (3 * b[x] - a[x] - 3 * d[x] + e[x]) * u ** 3))); }
      c.push(pts[pts.length - 1]);
      const nm = c.map((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * 1.1, (b[0] - a[0]) / l * 1.1]; });
      for (let i = 0; i + 1 < c.length; i++) A.quad("path", [c[i][0] - nm[i][0], PODIUM_TOP + y, c[i][1] - nm[i][1]], [c[i + 1][0] - nm[i + 1][0], PODIUM_TOP + y, c[i + 1][1] - nm[i + 1][1]], [c[i + 1][0] + nm[i + 1][0], PODIUM_TOP + y, c[i + 1][1] + nm[i + 1][1]], [c[i][0] + nm[i][0], PODIUM_TOP + y, c[i][1] + nm[i][1]], UP);
    }
    cyl("concrete", 59.6, 34.2, 1.6, PODIUM_TOP, PODIUM_TOP + 3.4, 16, true); cyl("concrete", 55.8, 34.4, 1.6, PODIUM_TOP, PODIUM_TOP + 3.4, 16, true);
  }
  // trees: the LiDAR's, and a row on the Wells St sidewalk
  const TREES2 = [...TREES, ...Array.from({ length: 13 }, (_, k) => { const p = Fw.P(5 + k * 8.53, LEDGE + 2.6, 0); return [p[0], p[2], 0, 5.0 + (k * 7 % 5) * 0.35]; })];
  {
    const [cx, cz, r] = ROTUNDA, ring = circle(cx, cz, r, 28), cap = circle(cx, cz, r + 0.6, 28);
    A.wall("base", ring, PODIUM_TOP, ROT_TOP - 0.8, 4, ROT_TOP - PODIUM_TOP, true, 1); A.wall("base", ring, PODIUM_TOP, ROT_TOP - 0.8, 4, ROT_TOP - PODIUM_TOP, true, -1);
    A.wall("concrete", cap, ROT_TOP - 0.8, ROT_TOP, 4, 1, true, -1); A.wall("concrete", cap, ROT_TOP - 0.8, ROT_TOP, 4, 1, true, 1);
    A.flat(THREE, "white", cap, ROT_TOP, 1, [circle(cx, cz, r * 0.45, 28).reverse()]);
    for (const o of [1, -1]) A.wall("concrete", circle(cx, cz, r * 0.45, 28), ROT_TOP - 0.1, ROT_TOP + 0.3, 4, 1, true, o);
    A.flat(THREE, "skylight", circle(cx, cz, r * 0.45, 28), ROT_TOP + 0.3, 1);
  }
  // ---- the marina: docks (OSM piers) and the harbour's edge. A dock's side that lies on the quay's line is the quay's wall ----
  const onQuay = (p) => QUAY.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.15);
  for (const p of PIERS) {
    A.flat(THREE, "dock", p, WL + 0.55, 1);
    p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (WL < -0.5 && onQuay(a) && onQuay(b)) return; for (const o of [1, -1]) A.wall("dock", [a, b], WL - 0.1, WL + 0.55, 4, 1, false, o); });
  }
  if (WL < -0.5) for (const o of [1, -1]) A.wall("concrete", QUAY, WL - 0.4, 0.15, 4, 1, false, o);
  // ---- gardens and the surface lot ----
  for (const p of GARDENS) A.flat(THREE, "lawn", p, 0.05, 1);
  if (parkingLots) for (const p of LOTS) A.flat(THREE, "asphalt", p, 0.04, 1);

  const g = new THREE.Group(); g.name = "river-city";
  for (const m of A.build(THREE, mats, ox, oz)) g.add(m);

  // ---- boats, moored along the docks' edges that face open water ----
  {
    const near = (x, z) => { let d = 1e9; for (const p of SP) d = Math.min(d, Math.hypot(p.x - x, p.z - z) - Math.max(...p.w)); return d; };
    const inPoly = (x, z, poly) => { let s = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) s = !s; } return s; };
    const spots = [];
    for (const p of PIERS) for (let i = 0; i < p.length; i++) {
      const a = p[i], b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 9) continue;
      const t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
      for (let s = 6; s < L - 5; s += 12 + 4 * rnd()) for (const sg of [-1, 1]) {
        const x = a[0] + t[0] * s - sg * t[1] * 2.8, z = a[1] + t[1] * s + sg * t[0] * 2.8;
        if (near(x, z) < 2 || PIERS.some((q) => inPoly(x, z, q)) || inPoly(x, z, PODIUM) || x > -8) continue;
        if (spots.some((o) => Math.hypot(o[0] - x, o[1] - z) < 8)) continue;
        if (rnd() < 0.75) spots.push([x, z, Math.atan2(t[1], t[0]), 8 + 6 * rnd()]);
      }
    }
    const hull = new THREE.BufferGeometry();
    { // a hull 1 m long (x), 0.32 wide, pointed bow at +x; scaled per boat
      const v = [], q = [[-0.5, -0.16], [0.25, -0.16], [0.5, 0], [0.25, 0.16], [-0.5, 0.16]];
      const top = 0.12, bot = -0.04;
      for (let i = 0; i < 5; i++) { const a = q[i], b = q[(i + 1) % 5]; v.push(a[0], bot, a[1] * 0.7, b[0], bot, b[1] * 0.7, b[0], top, b[1], a[0], bot, a[1] * 0.7, b[0], top, b[1], a[0], top, a[1]); }
      for (let i = 1; i < 4; i++) v.push(q[0][0], top, q[0][1], q[i + 1][0], top, q[i + 1][1], q[i][0], top, q[i][1]);
      v.push(-0.3, top, -0.11, 0.12, top, -0.11, 0.12, top + 0.09, -0.11, -0.3, top, -0.11, 0.12, top + 0.09, -0.11, -0.3, top + 0.09, -0.11,
        -0.3, top, 0.11, 0.12, top + 0.09, 0.11, 0.12, top, 0.11, -0.3, top, 0.11, -0.3, top + 0.09, 0.11, 0.12, top + 0.09, 0.11,
        -0.3, top + 0.09, -0.11, 0.12, top + 0.09, -0.11, 0.12, top + 0.09, 0.11, -0.3, top + 0.09, -0.11, 0.12, top + 0.09, 0.11, -0.3, top + 0.09, 0.11,
        0.12, top, -0.11, 0.12, top, 0.11, 0.12, top + 0.09, 0.11, 0.12, top, -0.11, 0.12, top + 0.09, 0.11, 0.12, top + 0.09, -0.11);
      hull.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); hull.computeVertexNormals();
    }
    const hm = std("hull", { color: 0xeeeeea, side: THREE.DoubleSide });
    const boats = new THREE.InstancedMesh(hull, hm, spots.length); boats.name = "river-city-boats";
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), Sc = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);
    spots.forEach(([x, z, a, L], i) => { M.compose(V.set(x + ox, WL + 0.25, z + oz), Q.setFromAxisAngle(Y, -a + (i % 2 ? Math.PI : 0)), Sc.set(L, L * 0.9, L)); boats.setMatrixAt(i, M); });
    boats.castShadow = true; g.add(boats);
  }
  // ---- trees (three lobes a crown, tints and sizes varied by a seed), shrubs and lamp globes ----
  {
    const crown = new THREE.IcosahedronGeometry(1, 1), trunk = new THREE.CylinderGeometry(0.12, 0.17, 1, 5), small = new THREE.IcosahedronGeometry(1, 0);
    trunk.translate(0, 0.5, 0);
    const cm = std("tree", { color: 0xffffff, flatShading: true }), tm = std("trunk", { color: 0x5a4a3a }), lm = std("lamp", { color: 0xf3f0e6, roughness: 0.5 });
    const C = new THREE.InstancedMesh(crown, cm, TREES2.length * 3), T = new THREE.InstancedMesh(trunk, tm, TREES2.length), S = new THREE.InstancedMesh(small, cm, shrubs.length), G = new THREE.InstancedMesh(small, lm, lamps.length);
    C.name = "river-city-trees"; T.name = "river-city-trunks"; S.name = "river-city-shrubs"; G.name = "river-city-lamps";
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), Sc = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), col = new THREE.Color(), GREENS = [0x5d7a3e, 0x6b8745, 0x506f3a, 0x7b8c48, 0x5a7d4a];
    TREES2.forEach(([x, z, y0, h], i) => {
      const hh = Math.max(3.5, Math.min(12.5, h)), r = i < TREES.length ? Math.max(1.5, hh * (0.27 + 0.06 * rnd2())) : 1.15 + 0.35 * rnd2(), a = rnd2() * 6.28; col.setHex(GREENS[Math.floor(rnd2() * 5)]);
      for (let k = 0; k < 3; k++) {
        const s = k ? 0.68 + 0.14 * rnd2() : 1, d = k ? r * 0.6 : 0, b = a + k * 2.6; Q.setFromAxisAngle(Y, b);
        M.compose(V.set(x + ox + d * Math.cos(b), y0 + hh - r * (k ? 1.35 + 0.4 * rnd2() : 1), z + oz + d * Math.sin(b)), Q, Sc.set(r * s, r * s, r * s)); C.setMatrixAt(i * 3 + k, M); C.setColorAt(i * 3 + k, col);
      }
      M.compose(V.set(x + ox, y0, z + oz), Q.identity(), Sc.set(1, hh - r * 1.2, 1)); T.setMatrixAt(i, M);
    });
    shrubs.forEach(([x, y, z, r, h], i) => { M.compose(V.set(x + ox, y, z + oz), Q.setFromAxisAngle(Y, i), Sc.set(r, h, r)); S.setMatrixAt(i, M); S.setColorAt(i, col.setHex(GREENS[(i * 7) % 5])); });
    lamps.forEach(([x, y, z], i) => { M.compose(V.set(x + ox, y, z + oz), Q.identity(), Sc.set(0.24, 0.24, 0.24)); G.setMatrixAt(i, M); });
    C.castShadow = T.castShadow = true; g.add(C, T, S, G);
  }
  g.userData = { centre: RIVER_CITY_CENTRE, bbox: RIVER_CITY_BBOX, groundNavd88: RIVER_CITY_GROUND_NAVD88 };
  return g;
}
