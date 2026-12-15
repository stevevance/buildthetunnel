// River City, 800 S Wells St (Bertrand Goldberg, 1986): the one phase that was built of Goldberg's "city within a city" on
// the east bank of the Chicago River's South Branch between Polk St and Roosevelt Rd. For the Hyde Park to Rogers Park
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), seen from the air over the Clinton-Roosevelt crossing.
//
// What it draws:
//   - The S-shaped ("serpentine") residential block: two parallel curved slabs, each about 9-11 m deep, either side of a
//     6 m wide skylit atrium ("River Road", 10 storeys, glass-roofed), from Polk St at the north to the south tip. The
//     north curve wraps round the marina's harbour (concave to the river), the south curve round the plinth's courtyard
//     (concave to Wells St). Each slab is a row of Goldberg's rounded "silo" bays, about 6.4 m wide, each with one wide
//     round-cornered window per floor, standing on flared concrete columns over a glazed two-storey base (7.7 m). The bays
//     step: 9 floors (34 m) to 14 floors (48 m), as the LiDAR shows them bay by bay; two plain, taller (54 m) towers with
//     slot windows stand on the north curve's inner side, at Polk St.
//   - The 14 m plinth (OSM's "River City Self Park": parking and commercial floors) wrapping the S on its Wells St side,
//     with the rooftop park (Skyline Park; OSM "River Road Park") and its trees, and a round glazed pavilion on the roof.
//   - The plinth's Wells St (east) side, v2: a rock-faced stone wall of round arches (a wide glazed arch every third 28 ft
//     bay, narrow round-headed windows between), standing 2 m in front of the upper storey; on top of it a ledge with
//     planters and a railing, the upper storey's strip of glass, a coved concrete overhang, the park's fascia and picket
//     railing, the park's trees above, a row of sidewalk trees. The north 18 m is one storey lower: a terrace (8.6 m) with
//     an oval opening, open to the north under its slab on round columns with glass set back, a stone pier at Wells St;
//     the park's edge onto the terrace is glazed (the white-roofed pavilion). Two concrete stacks at the south-east corner.
//   - The marina: the floating docks (OSM piers) in the harbour and along the river, with boats moored at them, and the
//     harbour's edge (OSM quay). The river's water is the city layer's (y = -2.44); option waterLevel (default -2.44) moves
//     the docks and boats, e.g. to 0 for a map whose water is at ground level.
//   - Gardens to the south (OSM leisure=garden) and the surface lot (OSM "800 S Wells"; option parkingLots, on by default,
//     which a map can turn off), and trees at the 2022 LiDAR's tree tops.
//
// Where the numbers come from (model-library/river-city/refs/; the generator scripts there make the data block below):
//   - Measured, 2022 Cook County LiDAR (ISGS IL_Cook_DSM_2022 / IL_Cook_DTM_2022, 1 m grids, model-library/river-city/refs/lidar_grid.py):
//     the S's line (the spine, refined every ~2.6 m from a hand trace on lidar-hillshade.png, spine.py), each side's edge
//     (half widths 9.5-14 m), each bay's height (80th percentile of the DSM in the slab, snapped to whole floors), the two
//     54 m towers, the atrium roof (35-39 m), the plinth's roof (14.0 m over 178.7 m NAVD88, the site's ground), the
//     pavilion (20.6 m), the trees (local DSM peaks). Ground y = 0 is 178.7 m NAVD88 (Wells St is 180.3, the water 176.0).
//   - OSM (December 2026): the plinth (way 1576810827), the roof park (1576810868), the pavilion (1007423270), the docks
//     (man_made=pier areas), the quay (1004775756), the gardens and the lot (305815469). OSM's own outline of the tower
//     (148788175, "River City Apartments") is a loose envelope; the LiDAR's band is used instead.
//   - Photos (Wikimedia Commons, w_lemay, CC BY-SA 2.0, June 2024; model-library/river-city/river-city.md): the silo bays and their
//     windows, the flared columns over the glazed base, the two flat towers at Polk St, the buff concrete, the boats.
//   - Wikipedia ("River City (building)"): two 7- to 14-storey serpentine towers, the 10-storey skylit atrium, a 4-storey
//     plinth, a 70-slip marina, 449 apartments.
//   Assumed: the atrium's width (6 m; the LiDAR shows a 5-8 m lower strip) and its gabled glass roof, the base's height
//   (7.7 m) and its 1.6 m setback, the floor pitch (2.9 m), the bay width, the window shape, the column flare, the colors,
//   the pavilion's look, the boats (their number, sizes and places; 70 slips are not all filled), the docks' height.
//   Wells St side, measured: the terrace (8.5-9.0 m) and where it meets the park (z = -37), the ledge (8.5 m, 2 m east of
//   OSM's line), the pavilion's roof, the terrace's oval opening, the sidewalk trees (LiDAR). From Goldberg's east elevation
//   and park plan (bertrandgoldberg.org, private reference): the arcade of wide and narrow arches on 28 ft bays, the coved
//   soffit, the glass strip, the railings, the stacks. From David Wilson's 2004 photos (Commons, CC BY 2.0): the stone, the
//   glazed arches, the ledge's planters, the overhang and fascia, the open north end on columns. Assumed: which bays have
//   the wide arches, the arches' sizes, every height between the ledge and the park, the south end (plain stone, plain
//   wall above; no photo), the wall drawn from y = 0 (Wells St is really 1.6 m higher, so the stone is 1.6 m too tall).
//   Left out: the interior, signs (the "RIVER CITY" letters are on a tower's top, facing north), the terrace's painted
//   star (2014), the round-holed panel under the terrace, the riverwalk's railings.
//
// Counts: 11,886 triangles (with the lot), 19 materials, one mesh per material, InstancedMesh for the boats and trees;
// seven canvas textures (1024 px and smaller). Builds in well under a second.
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
const BASE = 7.7, FLOOR = 2.9, PARAPET = 0.6, ATRIUM = 3.0, BULGE = 1.1, BAY = 6.4, SETBACK = 1.6;
const TER = 8.6, STONE = 8.0, GLZ = 11.6, FAS = 12.8, LEDGE = 2.0, ZT = -37;   // the plinth's Wells St side (see the header)
const PODIUM_TOP = 14.0, ROT_TOP = 20.6, WATER = -2.44, TOWER_H = 51;

// <data> written by model-library/river-city/refs/gen_data.py; local metres round RIVER_CITY_CENTRE, x east, z south
// the spine every ~2.6 m: [x, z, half width left, right, LiDAR slab height left, middle (the atrium), right]
const SPINE = [[-8.7, -37.4, 11.4, 11.1, 43.8, 48.6, 53.2], [-5.3, -37.8, 11.4, 11.1, 43.8, 48.6, 53.2], [-3.2, -38.1, 11.2, 10.7, 38.3, 39.6, 52.7], [-0.2, -38.1, 11.1, 10.4, 37.7, 37.0, 48.0], [2.8, -38.1, 11.1, 10.0, 40.1, 38.5, 48.1], [5.7, -37.4, 11.1, 10.2, 40.4, 38.5, 49.7], [8.5, -36.5, 11.3, 10.3, 37.8, 38.2, 53.6], [11.1, -35.5, 11.9, 10.3, 40.3, 41.0, 54.0], [13.5, -33.6, 12.4, 10.6, 40.4, 50.3, 54.5], [15.7, -31.6, 12.7, 11.5, 35.3, 39.5, 46.9], [17.5, -30.0, 13.1, 12.0, 36.4, 39.1, 45.8], [19.3, -29.0, 13.4, 12.5, 37.6, 38.5, 48.0], [20.8, -27.6, 13.5, 13.2, 37.7, 38.3, 47.9], [22.2, -25.3, 13.5, 13.5, 35.0, 38.3, 48.1], [23.3, -23.0, 13.7, 13.3, 35.2, 38.3, 48.0], [24.0, -20.8, 13.8, 13.4, 35.0, 38.2, 48.0], [24.4, -18.6, 13.9, 13.7, 35.0, 37.9, 48.0], [24.2, -15.9, 13.7, 13.9, 35.0, 38.3, 47.2], [23.8, -13.1, 13.5, 14.0, 34.9, 38.0, 43.2], [23.1, -10.8, 13.3, 14.0, 35.0, 38.0, 42.8], [22.0, -8.8, 13.1, 14.0, 35.3, 38.1, 43.5], [20.4, -7.0, 12.8, 14.0, 35.2, 38.1, 43.0], [18.7, -5.0, 12.6, 14.0, 35.1, 40.8, 46.1], [17.0, -3.5, 12.4, 14.0, 35.0, 42.3, 48.2], [15.4, -2.3, 12.2, 14.0, 35.0, 40.2, 48.1], [13.4, -1.4, 12.0, 14.0, 35.1, 38.6, 48.1], [11.0, -0.2, 11.9, 14.0, 35.1, 39.0, 46.3], [8.5, 1.0, 11.7, 13.8, 35.0, 39.0, 41.0], [6.2, 1.8, 11.7, 13.2, 35.0, 38.9, 40.8], [3.8, 2.2, 11.5, 12.7, 35.0, 39.1, 41.1], [1.2, 2.6, 11.3, 12.5, 37.6, 41.6, 42.9], [-1.8, 3.0, 11.4, 12.5, 37.5, 39.9, 42.8], [-4.8, 3.5, 11.4, 12.8, 37.3, 39.0, 41.2], [-8.0, 4.7, 11.0, 13.4, 37.6, 38.6, 42.8], [-10.2, 8.1, 10.7, 13.9, 36.0, 35.2, 41.2], [-12.5, 11.3, 11.4, 14.0, 40.2, 39.0, 42.8], [-14.6, 14.5, 11.8, 14.0, 40.2, 40.2, 42.8], [-17.4, 15.3, 12.3, 14.0, 42.8, 38.4, 42.8], [-19.6, 17.1, 13.3, 14.0, 42.7, 36.9, 40.3], [-21.2, 19.3, 14.0, 14.0, 42.7, 36.6, 40.6], [-22.4, 22.1, 14.0, 14.0, 42.8, 38.1, 40.8], [-23.3, 24.8, 14.0, 14.0, 43.1, 38.1, 42.7], [-23.5, 27.0, 14.0, 13.9, 43.2, 36.8, 40.4], [-23.1, 29.2, 14.0, 13.7, 43.1, 36.0, 40.6], [-22.0, 31.6, 14.0, 13.2, 42.0, 36.2, 40.3], [-21.1, 33.6, 14.0, 13.0, 40.2, 36.0, 40.5], [-20.1, 35.1, 14.0, 12.9, 40.7, 38.9, 40.6], [-18.8, 36.3, 14.0, 12.7, 42.3, 35.8, 40.4], [-17.0, 37.6, 13.9, 12.4, 40.8, 38.3, 40.4], [-14.9, 38.7, 13.4, 12.2, 48.0, 49.0, 40.7], [-13.0, 39.6, 12.9, 11.6, 48.7, 49.3, 40.5], [-11.0, 40.3, 12.2, 11.6, 48.7, 42.5, 40.3], [-8.5, 41.1, 11.7, 11.3, 47.7, 37.5, 40.2], [-5.8, 41.9, 11.2, 11.3, 44.3, 36.8, 40.5], [-3.3, 42.4, 11.2, 11.3, 43.0, 35.8, 40.4], [-0.6, 42.9, 11.1, 11.5, 43.5, 37.1, 42.3], [2.2, 42.9, 11.2, 11.3, 48.1, 41.6, 42.3], [4.3, 43.0, 11.3, 11.5, 48.0, 47.2, 40.5], [9.2, 43.3, 11.3, 11.5, 48.0, 47.2, 40.5]];
const PODIUM = [[62.1, -54.5], [38.4, -45.0], [35.0, -43.6], [17.0, -36.4], [18.9, -30.2], [13.9, -12.5], [1.5, -5.8], [3.5, 13.4], [5.7, 34.1], [6.1, 38.3], [8.0, 38.4], [9.3, 38.4], [15.2, 38.1], [19.3, 38.0], [26.8, 37.7], [28.3, 37.6], [44.9, 37.0], [51.2, 36.9], [63.9, 36.6]];                 // OSM 1576810827 (River City Self Park)
const ROOF_PARK = [[38.4, -45.0], [40.6, -38.7], [41.5, -29.1], [41.1, -19.7], [40.0, -13.8], [36.7, -7.0], [33.8, -1.7], [30.6, 2.2], [26.9, 5.5], [24.0, 3.1], [21.1, 6.8], [17.1, 8.2], [19.1, 11.1], [12.6, 15.7], [1.4, 17.5], [-3.6, 20.1], [-5.7, 24.4], [-5.4, 28.7], [-4.5, 31.9], [0.2, 34.5], [3.9, 34.4], [5.7, 34.1], [6.1, 38.3], [8.0, 38.4], [9.3, 38.4], [15.2, 38.1], [19.3, 38.0], [26.8, 37.7], [28.3, 37.6], [44.9, 37.0], [51.2, 36.9], [63.9, 36.6], [62.1, -54.5]];                 // OSM 1576810868 (River Road Park, rooftop)
const ROTUNDA = [33.6, 18.9, 7.1];                 // OSM 1007423270: centre and radius
const PIERS = [[[-32.4, -25.9], [-33.4, -25.7], [-34.8, -36.3], [-20.4, -38.2], [-21.2, -44.3], [-20.2, -44.5], [-19.4, -38.3], [-15.3, -38.8], [-16.0, -44.8], [-15.1, -44.9], [-14.2, -39.0], [-10.6, -39.4], [-10.6, -39.0], [-10.5, -38.5], [-13.9, -38.1], [-12.5, -28.3], [-13.5, -28.1], [-14.9, -37.9], [-22.5, -36.9], [-21.3, -27.5], [-22.2, -27.4], [-23.5, -36.7], [-33.4, -35.5]], [[-34.1, 49.8], [-32.5, 50.6], [-31.4, 51.9], [-30.6, 53.6], [-30.1, 55.4], [-30.5, 58.0], [-32.8, 60.5], [-36.8, 62.7], [-34.1, 66.8], [-29.0, 63.5], [-28.4, 64.4], [-33.5, 67.7], [-31.8, 70.1], [-26.8, 66.9], [-26.2, 67.9], [-31.2, 71.0], [-30.5, 72.2], [-12.0, 70.3], [-15.9, 65.3], [-15.1, 64.7], [-10.6, 70.2], [3.0, 68.8], [3.2, 70.5], [-27.8, 73.8], [-29.9, 75.4], [-32.6, 74.3], [-39.1, 64.4], [-39.7, 58.7], [-38.4, 59.6], [-36.9, 60.1], [-35.3, 60.0], [-33.9, 59.4], [-32.8, 58.5], [-32.0, 57.3], [-31.6, 56.0], [-31.7, 54.5], [-31.9, 53.6], [-32.3, 52.8], [-33.3, 51.7], [-34.1, 51.2], [-35.0, 50.8], [-39.9, 10.0], [-39.3, 9.8], [-38.2, 8.9], [-37.5, 7.7], [-37.1, 6.3], [-37.1, 4.9], [-37.4, 4.0], [-37.8, 3.2], [-38.8, 2.1], [-39.6, 1.6], [-40.4, 1.2], [-41.9, 1.0], [-43.4, 1.3], [-44.7, 2.0], [-45.7, 3.1], [-46.1, 4.1], [-50.5, -31.3], [-49.4, -32.1], [-43.0, -28.1], [-43.0, -27.1], [-46.3, -26.8], [-43.3, -0.2], [-41.0, -0.2], [-39.2, 0.3], [-37.1, 1.8], [-35.9, 4.0], [-35.6, 6.3], [-36.0, 8.1], [-37.1, 9.8], [-38.3, 10.8]], [[-18.9, -68.6], [-17.8, -58.4], [-18.6, -58.3], [-19.8, -68.5], [-19.4, -68.6]], [[-28.6, -67.2], [-27.4, -57.3], [-28.3, -57.1], [-29.6, -67.1], [-29.2, -67.2]], [[-38.6, -66.2], [-37.4, -50.6], [-38.4, -50.5], [-39.6, -66.1], [-39.1, -66.1]], [[-53.7, -65.8], [-52.2, -44.7], [-46.7, -40.9], [-47.0, -43.9], [-48.9, -46.5], [-50.8, -66.1], [-52.4, -66.0]], [[-32.3, -10.7], [-33.6, -10.5], [-32.8, -2.9], [-18.3, -4.5], [-17.7, 1.7], [-16.4, 1.5], [-17.1, -4.7], [-13.1, -5.1], [-12.5, 0.9], [-11.3, 0.8], [-11.9, -5.3], [-7.2, -5.8], [-7.3, -6.2], [-7.3, -6.7], [-11.9, -6.2], [-13.0, -16.0], [-13.7, -15.9], [-12.6, -6.0], [-20.7, -5.1], [-21.8, -14.7], [-22.4, -14.6], [-21.4, -5.1], [-31.5, -4.0]]];
const GARDENS = [[[-0.2, 94.2], [-5.2, 94.2], [-5.4, 90.6], [-10.4, 89.0], [-10.5, 87.6], [-8.3, 86.4], [-7.9, 86.2], [39.0, 85.3], [39.1, 88.9], [-0.4, 89.5]], [[41.2, 85.2], [41.2, 88.9], [41.9, 88.8], [42.0, 93.9], [45.4, 92.9], [45.4, 87.4]], [[31.5, 73.9], [30.2, 73.2], [29.4, 39.9], [31.0, 39.8]], [[61.2, 97.7], [61.2, 95.8], [68.4, 95.7], [68.4, 97.6]]];
const LOTS = [[[-20.0, 125.2], [-27.6, 77.2], [-5.6, 75.0], [-5.2, 79.7], [-4.9, 83.0], [-16.3, 84.5], [-14.6, 98.3], [-0.0, 98.2], [-0.2, 94.2], [-0.4, 89.5], [39.1, 88.9], [40.1, 88.9], [41.2, 88.9], [41.9, 88.8], [42.0, 93.9], [45.7, 102.5], [47.2, 99.8], [51.0, 97.6], [61.2, 97.7], [68.4, 97.6], [68.3, 123.8], [-9.1, 125.1]]];                 // OSM 305815469 (800 S Wells, surface)
const QUAY = [[-39.9, 10.0], [-39.3, 9.8], [-38.2, 8.9], [-37.5, 7.7], [-37.1, 6.3], [-37.1, 4.9], [-37.4, 4.0], [-37.8, 3.2], [-38.8, 2.1], [-39.6, 1.6], [-40.4, 1.2], [-41.9, 1.0], [-43.4, 1.3], [-44.7, 2.0], [-45.7, 3.1], [-46.1, 4.1], [-46.4, 4.5], [-46.5, 6.1], [-46.1, 7.7], [-45.2, 9.1], [-40.3, 53.1], [-40.9, 54.1], [-41.1, 55.8], [-40.7, 57.3], [-39.7, 58.7], [-38.4, 59.6], [-36.9, 60.1], [-35.3, 60.0], [-33.9, 59.4], [-32.8, 58.5], [-32.0, 57.3], [-31.6, 56.0], [-31.7, 54.5], [-31.9, 53.6], [-32.3, 52.8], [-33.3, 51.7], [-34.1, 51.2], [-35.0, 50.8], [-39.9, 10.0]];                 // OSM 1004775756, the harbour's edge
const TREES = [[55.9, -56.1, 0, 9.2], [64.9, -54.1, 0, 8.9], [27.0, -53.1, 0, 8.5], [33.0, -53.1, 0, 8.5], [37.0, -53.1, 0, 8.5], [43.0, -53.1, 0, 8.5], [47.9, -53.1, 0, 8.5], [13.0, -52.1, 0, 5.1], [23.0, -52.1, 0, 8.9], [43.0, -49.1, 0, 9.0], [64.9, -49.1, 0, 9.1], [24.0, -48.1, 0, 8.5], [29.0, -46.1, 0, 8.5], [35.0, -45.1, 0, 8.9], [46.9, -30.2, 14, 9.7], [45.0, -25.2, 14, 10.2], [60.9, -16.2, 14, 5.1], [43.0, -13.2, 14, 3.9], [51.9, -13.2, 14, 7.9], [48.9, -8.2, 14, 7.0], [42.0, -7.2, 14, 3.6], [60.9, -2.2, 14, 12.6], [58.9, 2.8, 14, 12.2], [32.0, 5.8, 14, 4.1], [40.0, 9.8, 14, 3.9], [52.9, 9.8, 14, 10.5], [54.9, 13.8, 14, 11.0], [62.9, 17.8, 14, 9.1], [46.9, 18.8, 14, 3.3], [49.9, 21.8, 14, 3.9], [58.9, 23.8, 14, 10.6], [57.9, 27.8, 14, 10.5], [41.0, 28.8, 14, 5.4], [47.9, 28.8, 14, 6.7], [22.0, 29.8, 14, 12.5], [32.0, 29.8, 14, 6.3], [65.9, 35.8, 0, 8.8], [-1.0, 62.8, 0, 10.7], [31.0, 65.8, 0, 10.7], [-4.0, 68.8, 0, 9.9], [31.0, 68.8, 0, 11.4], [15.0, 69.8, 0, 8.3], [44.0, 70.8, 0, 5.2], [22.0, 83.8, 0, 4.2], [67.9, 124.8, 0, 4.0]];                 // [x, z, base, height] from LiDAR peaks
const SITE = [[-58.0, -70.0], [-12.0, -70.0], [-12.0, -58.0], [66.0, -58.0], [66.0, 37.0], [44.0, 37.0], [44.0, 88.0], [69.0, 95.0], [69.0, 126.0], [-30.0, 126.0], [-50.0, 80.0], [-58.0, 0.0]];
// </data>

const toLonLat = ([x, z]) => [RIVER_CITY_CENTRE[0] + x / KX, RIVER_CITY_CENTRE[1] - z / KZ];
// [W, S, E, N] of everything drawn: the site, the docks and the lot
export const RIVER_CITY_BBOX = (() => {
  const ll = [...SITE, ...PIERS.flat(), ...LOTS.flat()].map(toLonLat);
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
const SP = SPINE.map(([x, z, wl, wr, hl, hm, hr]) => ({ x, z, w: [wl, wr], h: [hl, hr], hm }));
SP.forEach((p, i) => {
  const a = SP[Math.max(0, i - 1)], b = SP[Math.min(SP.length - 1, i + 1)];
  const tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz);
  p.t = [tx / l, tz / l]; p.n = [-tz / l, tx / l];
});
// a point at offset s (metres, + to the right) from the spine at fractional index f
const along = (f) => {
  const i = Math.min(SP.length - 2, Math.max(0, Math.floor(f))), u = Math.min(1, Math.max(0, f - i)), a = SP[i], b = SP[i + 1];
  const L = (p, q) => p + (q - p) * u;
  const n = [L(a.n[0], b.n[0]), L(a.n[1], b.n[1])], nl = Math.hypot(...n);
  return { x: L(a.x, b.x), z: L(a.z, b.z), n: [n[0] / nl, n[1] / nl], t: [n[1] / nl, -n[0] / nl], w: [L(a.w[0], b.w[0]), L(a.w[1], b.w[1])], hm: L(a.hm, b.hm) };
};
// The tower band's outline (both slabs at full width), as [x, z] round RIVER_CITY_CENTRE
const BAND = [...SP.map((p) => [p.x - p.n[0] * p.w[0], p.z - p.n[1] * p.w[0]]), ...SP.slice().reverse().map((p) => [p.x + p.n[0] * p.w[1], p.z + p.n[1] * p.w[1]])];
const circle = (cx, cz, r, n = 24) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos(2 * Math.PI * i / n), cz + r * Math.sin(2 * Math.PI * i / n)]);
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
// one silo bay, one floor: buff concrete, one wide window with round top corners (the bottom of the tile is the spandrel)
const paintBay = (g, w, h) => {
  g.fillStyle = "#d3c7b1"; g.fillRect(0, 0, w, h); speckle(g, w, h, 900, 0.18);
  const x0 = w * 0.17, x1 = w * 0.83, y0 = h * 0.17, y1 = h * 0.66;
  roundRect(g, x0 - 6, y0 - 6, x1 - x0 + 12, y1 - y0 + 12, h * 0.25); g.fillStyle = "#bdb19b"; g.fill();
  const sh = g.createLinearGradient(0, 0, w, 0); sh.addColorStop(0, "rgba(70,60,50,0.22)"); sh.addColorStop(0.2, "rgba(0,0,0,0)"); sh.addColorStop(0.8, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(70,60,50,0.22)"); g.fillStyle = sh; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, "#8195a8"); gr.addColorStop(0.5, "#56687a"); gr.addColorStop(1, "#38434f");
  roundRect(g, x0, y0, x1 - x0, y1 - y0, h * 0.22); g.fillStyle = gr; g.fill();
  g.fillStyle = "rgba(205,210,212,0.75)"; g.fillRect(w * 0.37, y0, 3, y1 - y0); g.fillRect(w * 0.63, y0, 3, y1 - y0); g.fillRect(x0, y0 + (y1 - y0) * 0.72, x1 - x0, 3);
  g.fillStyle = "rgba(90,80,65,0.35)"; g.fillRect(0, h - 3, w, 3); g.fillRect(0, 0, 2, h); g.fillRect(w - 2, 0, 2, h);
};
// the plain towers at Polk St: concrete with one tall slot window per floor
const paintTower = (g, w, h) => { g.fillStyle = "#d0c4ae"; g.fillRect(0, 0, w, h); speckle(g, w, h, 500, 0.16); g.fillStyle = "#33404d"; g.fillRect(w * 0.44, h * 0.08, w * 0.12, h * 0.72); g.fillStyle = "rgba(90,80,65,0.3)"; g.fillRect(0, h - 2, w, 2); };
// the glazed base: dark glass between mullions, a spandrel band at mid height
const paintBase = (g, w, h) => {
  g.fillStyle = "#2f3a44"; g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(160,180,195,0.18)"; g.fillRect(0, 0, w, h * 0.45);
  g.fillStyle = "#8f8a80"; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, 0, 4, h); g.fillRect(0, h * 0.47, w, h * 0.06); g.fillRect(0, 0, w, 6);
};
// the plinth's walls: concrete bands with the parking decks' dark openings (one tile 10 m along, 3.5 m tall)
const paintPodium = (g, w, h) => { g.fillStyle = "#c9bea9"; g.fillRect(0, 0, w, h); speckle(g, w, h, 500, 0.15); g.fillStyle = "#3d3f40"; g.fillRect(w * 0.04, h * 0.3, w * 0.92, h * 0.48); g.fillStyle = "#b5aa95"; g.fillRect(w * 0.49, h * 0.3, w * 0.02, h * 0.48); };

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
// one 25.6 m run of the wall (three 28 ft bays), 8 m tall: a wide glazed arch, then four narrow round-headed windows
const paintStoneArches = (g, w, h) => {
  const sx = w / 25.6, sy = h / STONE;
  paintAshlar(g, w, h, sx, sy);
  const arch = (cx, half, sill, spring, mull) => {
    const X = cx * sx, Y = (m) => h - m * sy, rx = half * sx, ry = half * sy, V = 0.45;
    const path = (gr) => { g.beginPath(); g.moveTo(X - rx - gr * sx, Y(sill)); g.lineTo(X - rx - gr * sx, Y(spring)); g.ellipse(X, Y(spring), rx + gr * sx, ry + gr * sy, 0, Math.PI, 2 * Math.PI); g.lineTo(X + rx + gr * sx, Y(sill)); g.closePath(); };
    path(V); g.fillStyle = "#c0b49f"; g.fill(); g.strokeStyle = "rgba(70,60,50,0.55)"; g.lineWidth = 2; g.stroke();
    for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI, c = Math.cos(a), s = Math.sin(a); g.beginPath(); g.moveTo(X + c * rx, Y(spring) + s * ry); g.lineTo(X + c * (rx + V * sx), Y(spring) + s * (ry + V * sy)); g.stroke(); }
    for (let m = sill + 0.5; m < spring; m += 0.5) { g.fillStyle = "rgba(70,60,50,0.5)"; g.fillRect(X - rx - V * sx, Y(m), V * sx, 2); g.fillRect(X + rx, Y(m), V * sx, 2); }
    path(0); const gr = g.createLinearGradient(0, Y(spring + half), 0, Y(sill)); gr.addColorStop(0, "#a3bab2"); gr.addColorStop(1, "#6b8680"); g.fillStyle = gr; g.fill();
    g.save(); path(0); g.clip();
    g.fillStyle = "rgba(30,26,22,0.5)"; g.fillRect(X - rx, Y(spring + half), 0.16 * sx, (spring + half - sill) * sy);
    g.strokeStyle = "rgba(30,26,22,0.5)"; g.lineWidth = 0.34 * sy; g.beginPath(); g.ellipse(X, Y(spring), rx, ry, 0, Math.PI, 2 * Math.PI); g.stroke();
    g.fillStyle = "#4d5653";
    for (let i = 1; i <= mull; i++) g.fillRect(X - rx + i * 2 * rx / (mull + 1) - 2, Y(spring + half), 4, (spring + half - sill) * sy);
    if (mull) g.fillRect(X - rx, Y(spring) - 2, 2 * rx, 4);
    g.restore();
    g.fillStyle = "#c9bfac"; g.fillRect(X - rx - 0.2 * sx, Y(sill), 2 * rx + 0.4 * sx, 0.2 * sy);
  };
  arch(4.27, 2.4, 0.45, 3.9, 3);
  for (const c of [10.66, 14.93, 19.2, 23.47]) arch(c, 0.7, 1.3, 4.3, 0);
};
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
  const WL = waterLevel;
  const [ox, oz] = offset(origin);
  seed = 7; seed2 = 11;
  const std = (name, o) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o }); m.name = `river-city-${name}`; return m; };
  const tex = (w, h, p) => canvasTex(THREE, w, h, p);
  const mats = {
    bay: std("bay", { map: tex(512, 256, paintBay) }),
    tower: std("tower", { map: tex(128, 128, paintTower) }),
    base: std("base", { map: tex(256, 256, paintBase), roughness: 0.55, metalness: 0.15 }),
    podium: std("podium", { map: tex(256, 128, paintPodium) }),
    concrete: std("concrete", { color: 0xcdc2ad }),
    roof: std("roof", { color: 0xaaa293 }),
    skylight: std("skylight", { color: 0xa9bccb, roughness: 0.5, metalness: 0.2, emissive: 0x1d2730 }),
    paving: std("paving", { color: 0xb3ab9c }),
    lawn: std("lawn", { color: 0x6f8a52 }),
    dock: std("dock", { color: 0x9a948a }),
    asphalt: std("asphalt", { color: 0x5f6163 }),
    stone: std("stone", { map: tex(1024, 512, paintStoneArches), roughness: 0.95 }),
    stoneplain: std("stoneplain", { map: tex(256, 256, (g, w, h) => paintAshlar(g, w, h, 40, 64)), roughness: 0.95 }),
    rail: std("rail", { map: tex(64, 64, paintRail), transparent: true, depthWrite: false, side: THREE.DoubleSide, roughness: 0.6, metalness: 0.2 }),
    white: std("white", { color: 0xe6e3da }),
    shrub: std("shrub", { color: 0x5f7a3c }),
  };
  const A = makeAcc();
  const P3 = (p, y) => [p[0], y, p[1]];

  // ---- the two slabs, bay by bay ----
  // arc length along each side's face, by spine index
  for (const side of [0, 1]) {
    const sg = side ? 1 : -1;
    const face = SP.map((p) => [p.x + sg * p.n[0] * p.w[side], p.z + sg * p.n[1] * p.w[side]]);
    const S = [0]; for (let i = 1; i < face.length; i++) S.push(S[i - 1] + Math.hypot(face[i][0] - face[i - 1][0], face[i][1] - face[i - 1][1]));
    const total = S[S.length - 1], nb = Math.max(1, Math.round(total / BAY)), Lb = total / nb;
    const fAt = (s) => { let i = 1; while (i < S.length - 1 && S[i] < s) i++; return i - 1 + (s - S[i - 1]) / (S[i] - S[i - 1] || 1); };
    // each bay's height: the LiDAR samples within it, median, snapped to floors (a plain tower above TOWER_H)
    const bays = [];
    for (let k = 0; k < nb; k++) {
      const f0 = fAt(k * Lb), f1 = fAt((k + 1) * Lb);
      const hs = SP.slice(Math.floor(f0), Math.ceil(f1) + 1).map((p) => p.h[side]).sort((a, b) => a - b);
      const H = hs[Math.floor(hs.length / 2)];
      const tower = H > TOWER_H;
      const top = tower ? Math.round(H * 2) / 2 : BASE + Math.min(15, Math.max(5, Math.round((H - BASE - PARAPET) / FLOOR))) * FLOOR + PARAPET;
      bays.push({ f0, f1, s0: k * Lb, top, tower });
    }
    const SEG = 8;
    bays.forEach((b, k) => {
      const mat = b.tower ? "tower" : "bay", bulge = b.tower ? 0 : BULGE;
      const out = [], inn = [], nrm = [], soff = [];
      for (let j = 0; j <= SEG; j++) {
        const u = j / SEG, q = along(fAt(b.s0 + u * Lb)), r = q.w[side] + bulge * Math.sin(Math.PI * u);
        const dr = bulge * Math.PI / Lb * Math.cos(Math.PI * u);
        out.push([q.x + sg * q.n[0] * r, q.z + sg * q.n[1] * r]);
        inn.push([q.x + sg * q.n[0] * ATRIUM, q.z + sg * q.n[1] * ATRIUM]);
        soff.push([q.x + sg * q.n[0] * (q.w[side] - SETBACK), q.z + sg * q.n[1] * (q.w[side] - SETBACK)]);
        const nx = sg * q.n[0] - dr * q.t[0], nz = sg * q.n[1] - dr * q.t[1], l = Math.hypot(nx, nz);
        nrm.push([nx / l, 0, nz / l]);
      }
      const v1 = (b.top - BASE) / FLOOR, us = b.tower ? 2 : 1;
      for (let j = 0; j < SEG; j++) {
        // the face (windows from the base up), the roof, the atrium-side wall, the soffit over the base
        A.quad(mat, P3(out[j], BASE), P3(out[j + 1], BASE), P3(out[j + 1], b.top), P3(out[j], b.top), nrm[j], nrm[j + 1], nrm[j + 1], nrm[j],
          [[us * j / SEG, 0], [us * (j + 1) / SEG, 0], [us * (j + 1) / SEG, v1], [us * j / SEG, v1]]);
        A.quad("roof", P3(out[j], b.top), P3(out[j + 1], b.top), P3(inn[j + 1], b.top), P3(inn[j], b.top), [0, 1, 0]);
        const ni = [-nrm[j][0], 0, -nrm[j][2]];
        A.quad(b.tower ? "tower" : "bay", P3(inn[j], BASE), P3(inn[j + 1], BASE), P3(inn[j + 1], b.top), P3(inn[j], b.top), ni, ni, ni, ni,
          [[j / SEG, 0], [(j + 1) / SEG, 0], [(j + 1) / SEG, v1], [j / SEG, v1]]);
        A.quad("concrete", P3(out[j], BASE), P3(out[j + 1], BASE), P3(soff[j + 1], BASE), P3(soff[j], BASE), [0, -1, 0]);
      }
      // the ends of the bay: down to the lower neighbour's roof (or to the base at the slab's ends)
      for (const [j, nbr, dir] of [[0, bays[k - 1], -1], [SEG, bays[k + 1], 1]]) {
        const y0 = nbr ? Math.max(BASE, nbr.top) : BASE; if (y0 >= b.top - 0.01) continue;
        const q = along(fAt(b.s0 + (j / SEG) * Lb)), nn = [dir * q.t[0], 0, dir * q.t[1]];
        const w = Math.hypot(out[j][0] - inn[j][0], out[j][1] - inn[j][1]);
        A.quad(mat, P3(inn[j], y0), P3(out[j], y0), P3(out[j], b.top), P3(inn[j], b.top), nn, nn, nn, nn,
          [[0, (y0 - BASE) / FLOOR], [w / 7, (y0 - BASE) / FLOOR], [w / 7, v1], [0, v1]]);
      }
      // a flared column under the joint at the bay's start (and under the slab's last joint)
      for (const j of k === nb - 1 ? [0, SEG] : [0]) {
        const q = along(fAt(b.s0 + (j / SEG) * Lb)), c = (s, a) => [q.x + sg * q.n[0] * s + q.t[0] * a, q.z + sg * q.n[1] * s + q.t[1] * a];
        const w0 = q.w[side], foot = [c(w0 - 1.4, -0.45), c(w0 - 1.4, 0.45), c(w0 - 0.5, 0.45), c(w0 - 0.5, -0.45)];
        const head = [c(w0 - 1.5, -1.4), c(w0 - 1.5, 1.4), c(w0 + 0.1, 1.4), c(w0 + 0.1, -1.4)];
        for (let e = 0; e < 4; e++) {
          const a0 = foot[e], a1 = foot[(e + 1) % 4], b1 = head[(e + 1) % 4], b0 = head[e];
          const mx = (a0[0] + a1[0]) / 2 - q.x - sg * q.n[0] * (w0 - 0.95), mz = (a0[1] + a1[1]) / 2 - q.z - sg * q.n[1] * (w0 - 0.95), l = Math.hypot(mx, mz);
          const nn = [mx / l, 0, mz / l];
          A.quad("concrete", P3(a0, 0), P3(a1, 0), P3(b1, BASE - 0.05), P3(b0, BASE - 0.05), nn);
        }
      }
    });
  }
  // ---- the glazed base under both slabs (the atrium's floor too), set back from the bays' line ----
  {
    const L = SP.map((p) => [p.x - p.n[0] * (p.w[0] - SETBACK), p.z - p.n[1] * (p.w[0] - SETBACK)]);
    const R = SP.map((p) => [p.x + p.n[0] * (p.w[1] - SETBACK), p.z + p.n[1] * (p.w[1] - SETBACK)]);
    const ring = [...L, ...R.slice().reverse()];
    A.wall("base", ring, 0, BASE, 3, BASE, true, -1);
    A.wall("base", ring, 0, BASE, 3, BASE, true, 1);
    A.flat(THREE, "concrete", ring, BASE - 0.02, 1);
  }
  // ---- River Road: the atrium's gabled glass roof along the spine ----
  {
    for (let i = 0; i < SP.length - 1; i++) {
      const pa = SP[i], pb = SP[i + 1];
      const ye = (p) => Math.min(39, Math.max(35, p.hm)) - 0.6;
      const pt = (p, s, y) => [p.x + p.n[0] * s, y, p.z + p.n[1] * s];
      for (const sg of [-1, 1]) {
        const nn = [sg * pa.n[0] * 0.45, 0.89, sg * pa.n[1] * 0.45];
        A.quad("skylight", pt(pa, sg * ATRIUM, ye(pa)), pt(pb, sg * ATRIUM, ye(pb)), pt(pb, 0, ye(pb) + 1.4), pt(pa, 0, ye(pa) + 1.4), nn);
      }
    }
    for (const [p, d] of [[SP[0], -1], [SP[SP.length - 1], 1]]) {
      const y = Math.min(39, Math.max(35, p.hm)) - 0.6, pt = (s, yy) => [p.x + p.n[0] * s, yy, p.z + p.n[1] * s], nn = [d * p.t[0], 0, d * p.t[1]];
      A.tri("skylight", pt(-ATRIUM, y), pt(ATRIUM, y), pt(0, y + 1.4), nn);
      A.quad("base", pt(-ATRIUM, BASE), pt(ATRIUM, BASE), pt(ATRIUM, y), pt(-ATRIUM, y), nn, nn, nn, nn, [[0, 0], [2, 0], [2, 4], [0, 4]]);
    }
  }
  // ---- the plinth (River City Self Park and the commercial floors), its roof park and the pavilion ----
  // Wells St side (east): a rock-faced stone wall of round arches LEDGE in front of the upper storey, a ledge with planters
  // and a railing, the upper storey's strip of glass, a coved overhang and the park's fascia and railing. North of ZT the
  // roof is a terrace one storey lower (TER), open to Polk St under a slab on round columns; the park's edge onto it is
  // glazed (the white-roofed pavilion). The rest of the walls (behind the S) keep the plain bands.
  const UP = [0, 1, 0], DN = [0, -1, 0], PAR = PODIUM_TOP + 0.3;
  const inside = (x, z, poly) => { let s = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) s = !s; } return s; };
  const pc = PODIUM.reduce((s, p) => [s[0] + p[0] / PODIUM.length, s[1] + p[1] / PODIUM.length], [0, 0]);
  const frame = (a, b) => {   // P(s, d, y): s metres along a -> b, d metres outward, y up
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    let n = [t[1], -t[0]]; if ((a[0] - pc[0]) * n[0] + (a[1] - pc[1]) * n[1] < 0) n = [-n[0], -n[1]];
    return { L, t, n, N: [n[0], 0, n[1]], T: [t[0], 0, t[1]], B: [-t[0], 0, -t[1]], P: (s, d, y) => [a[0] + t[0] * s + n[0] * d, y, a[1] + t[1] * s + n[1] * d] };
  };
  // a strip from s0 to s1, each end mitred (m = 1) or square (0); returns q(material, d0, y0, d1, y1, normal0, normal1, uv(s, y))
  const strip = (F, s0, s1, m0 = 0, m1 = 0) => (m, d0, y0, d1, y1, n0, n1 = n0, uv) => {
    const a0 = s0 - m0 * d0, b0 = s1 + m1 * d0, a1 = s0 - m0 * d1, b1 = s1 + m1 * d1;
    A.quad(m, F.P(a0, d0, y0), F.P(b0, d0, y0), F.P(b1, d1, y1), F.P(a1, d1, y1), n0, n0, n1, n1, uv ? [uv(a0, y0), uv(b0, y0), uv(b1, y1), uv(a1, y1)] : undefined);
  };
  const rail = (F, s0, s1, d, y, m0 = 0, m1 = 0) => strip(F, s0, s1, m0, m1)("rail", d, y, d, y + 1.05, F.N, F.N, (s, yy) => [s, (yy - y) / 1.05]);
  const box = (m, F, sc, dc, ls, ld, y0, y1) => {
    const a = sc - ls / 2, b = sc + ls / 2, c = dc - ld / 2, e = dc + ld / 2;
    A.quad(m, F.P(a, e, y0), F.P(b, e, y0), F.P(b, e, y1), F.P(a, e, y1), F.N);
    A.quad(m, F.P(a, c, y0), F.P(b, c, y0), F.P(b, c, y1), F.P(a, c, y1), [-F.N[0], 0, -F.N[2]]);
    A.quad(m, F.P(a, c, y0), F.P(a, e, y0), F.P(a, e, y1), F.P(a, c, y1), F.B);
    A.quad(m, F.P(b, c, y0), F.P(b, e, y0), F.P(b, e, y1), F.P(b, c, y1), F.T);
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
  // the stone wall, its coping and the ledge behind it
  const lower = (F, s0, s1, arches) => {
    const q = strip(F, s0, s1);
    q(arches ? "stone" : "stoneplain", LEDGE, 0, LEDGE, STONE, F.N, F.N, arches ? (s, y) => [(s - 1) / 25.6, y / STONE] : (s, y) => [s / 6.4, y / 4]);
    q("concrete", LEDGE, STONE, LEDGE + 0.25, STONE, DN); q("concrete", LEDGE + 0.25, STONE, LEDGE + 0.25, TER, F.N); q("paving", LEDGE + 0.25, TER, 0, TER, UP);
    for (const [s, n] of [[s0, F.B], [s1, F.T]]) {
      A.quad("stoneplain", F.P(s, 0, 0), F.P(s, LEDGE, 0), F.P(s, LEDGE, STONE), F.P(s, 0, STONE), n, n, n, n, [[0, 0], [LEDGE / 6.4, 0], [LEDGE / 6.4, STONE / 4], [0, STONE / 4]]);
      A.quad("concrete", F.P(s, 0, STONE), F.P(s, LEDGE + 0.25, STONE), F.P(s, LEDGE + 0.25, TER), F.P(s, 0, TER), n);
    }
    rail(F, s0, s1, LEDGE + 0.1, TER);
  };
  // the upper storey: glass on the line, the coved soffit, the fascia, the parapet and its railing
  const R = FAS - GLZ, cove = (a) => [R - R * Math.cos(a), GLZ + R * Math.sin(a)];
  const upper = (F, s0, s1, m0 = 0, m1 = 0) => {
    const q = strip(F, s0, s1, m0, m1);
    q("base", 0, TER, 0, GLZ, F.N, F.N, (s, y) => [s / 6, 0.55 + 0.45 * (y - TER) / (GLZ - TER)]);
    for (let i = 0; i < 5; i++) {
      const a0 = i / 5 * Math.PI / 2, a1 = (i + 1) / 5 * Math.PI / 2, nr = (a) => [F.n[0] * Math.cos(a), -Math.sin(a), F.n[1] * Math.cos(a)];
      q("concrete", ...cove(a0), ...cove(a1), nr(a0), nr(a1));
    }
    q("concrete", R, FAS, R + 0.4, FAS, DN); q("concrete", R + 0.4, FAS, R + 0.4, PAR, F.N); q("concrete", R + 0.4, PAR, R + 0.1, PAR, UP);
    q("concrete", R + 0.1, PAR, R + 0.1, PODIUM_TOP, [-F.N[0], 0, -F.N[2]]); q("paving", R + 0.1, PODIUM_TOP, 0, PODIUM_TOP, UP);
    rail(F, s0, s1, R + 0.25, PAR, m0, m1);
    for (const [s, n, m] of [[s0, F.B, m0], [s1, F.T, m1]]) if (!m) {   // a square end's cap
      const pts = [0, 1, 2, 3, 4, 5].map((i) => cove(i / 5 * Math.PI / 2)).concat([[R + 0.4, FAS], [R + 0.4, PAR]]);
      for (let i = 0; i + 1 < pts.length; i++) A.tri("concrete", F.P(s, 0, PAR), F.P(s, ...pts[i]), F.P(s, ...pts[i + 1]), n);
    }
  };
  const Fw = frame(PODIUM[PODIUM.length - 1], PODIUM[0]), sT = Fw.L * (PODIUM[PODIUM.length - 1][1] - ZT) / (PODIUM[PODIUM.length - 1][1] - PODIUM[0][1]);
  const xE = Fw.P(sT, 0, 0)[0], NW = [18.5, ZT];
  const TERRACE = [PODIUM[0], PODIUM[1], PODIUM[2], NW, [xE, ZT]], PARK = [[xE, ZT], NW, ...PODIUM.slice(3)];
  {
    // Wells St
    lower(Fw, 0, Fw.L, true); upper(Fw, 0, sT, 0, 1);
    for (let s = 9.53; s < Fw.L - 2; s += 8.53) { box("concrete", Fw, s, 1.0, 2.6, 0.8, TER, TER + 0.5); box("shrub", Fw, s, 1.0, 2.4, 1.0, TER + 0.5, TER + 1.15); }
    // the park's glazed edge onto the terrace (the pavilion) and its white roof
    const Fp = frame([xE, ZT], NW); upper(Fp, 0, Fp.L, 1, 0);
    A.flat(THREE, "white", [NW, [xE, ZT], [xE + 0.08, ZT + 4], [NW[0] + 1.5, ZT + 4]], PODIUM_TOP + 0.1, 1);
    // the south end: plain stone, the coping, a plain upper wall (assumed)
    const Fs = frame(PODIUM[9], PODIUM[PODIUM.length - 1]), qs = strip(Fs, 0, Fs.L);
    qs("stoneplain", 0, 0, 0, STONE, Fs.N, Fs.N, (s, y) => [s / 6.4, y / 4]); qs("concrete", 0, STONE, 0.25, STONE, DN); qs("concrete", 0.25, STONE, 0.25, TER, Fs.N); qs("concrete", 0.25, TER, 0, TER, UP);
    qs("concrete", 0, TER, 0, PAR, Fs.N); qs("concrete", 0, PAR, -0.3, PAR, UP); rail(Fs, 0, Fs.L, -0.15, PAR);
    // the north end, facing Polk St: the terrace's slab on round columns, glass set back under it, a stone pier at Wells St
    const Fn = frame(PODIUM[0], NW), qn = strip(Fn, 0, Fn.L), SOF = TER - 1.0;
    qn("concrete", 0, SOF, 0, TER + 0.15, Fn.N); qn("concrete", 0, SOF, -3.2, SOF, DN);
    qn("base", -3.2, 0, -3.2, SOF, Fn.N, Fn.N, (s, y) => [s / 6, y / SOF]);
    strip(Fn, 0, 3)("stoneplain", 0.02, 0, 0.02, SOF, Fn.N, Fn.N, (s, y) => [s / 6.4, y / 4]);
    A.quad("stoneplain", Fn.P(3, 0.02, 0), Fn.P(3, -3.2, 0), Fn.P(3, -3.2, SOF), Fn.P(3, 0.02, SOF), Fn.T, Fn.T, Fn.T, Fn.T, [[0, 0], [0.5, 0], [0.5, SOF / 4], [0, SOF / 4]]);
    for (let s = 9; s < Fn.L - 1; s += 7.4) { const p = Fn.P(s, -0.7, 0); cyl("white", p[0], p[2], 0.38, 0, SOF); }
    rail(Fn, 0, Fn.L, -0.1, TER + 0.15);
    // the walls behind the S
    const west = [NW, ...PODIUM.slice(3, 10)];
    A.wall("podium", west, 0, PODIUM_TOP, 10, 3.5, false, 1); A.wall("podium", west, 0, PODIUM_TOP, 10, 3.5, false, -1);
    // roofs: the terrace with its oval opening, the park, the lawn (clipped to the park), two concrete stacks at the south-east corner
    A.flat(THREE, "paving", TERRACE, TER, 1); A.flat(THREE, "paving", PARK, PODIUM_TOP, 1);
    A.flat(THREE, "asphalt", Array.from({ length: 24 }, (_, i) => [45 + 5.5 * Math.cos(i / 12 * Math.PI), -43.6 + 2.2 * Math.sin(i / 12 * Math.PI)]), TER + 0.05, 1);
    const zc = ZT + 4, lawn = [];
    for (let i = 0; i < ROOF_PARK.length; i++) { const a = ROOF_PARK[i], b = ROOF_PARK[(i + 1) % ROOF_PARK.length], ia = a[1] >= zc, ib = b[1] >= zc; if (ia) lawn.push(a); if (ia !== ib) { const t = (zc - a[1]) / (b[1] - a[1]); lawn.push([a[0] + (b[0] - a[0]) * t, zc]); } }
    A.flat(THREE, "lawn", lawn, PODIUM_TOP + 0.06, 1);
    cyl("concrete", 59.6, 31.4, 2.0, PODIUM_TOP, PODIUM_TOP + 3.4, 16, true); cyl("concrete", 59.4, 26.2, 2.0, PODIUM_TOP, PODIUM_TOP + 3.4, 16, true);
  }
  // trees: drop the LiDAR "tree tops" that are really the terrace and the ledge, add the Wells St sidewalk's row
  const TREES2 = [...TREES.filter(([x, z, y0]) => !(y0 < 1 && (inside(x, z, PODIUM) || inside(x - 3, z, PODIUM)))),
    ...Array.from({ length: 10 }, (_, k) => { const p = Fw.P(6 + k * 8.53, LEDGE + 2.9, 0); return [p[0], p[2], 0, 6.2 + (k % 3) * 0.7]; })];
  {
    const [cx, cz, r] = ROTUNDA, ring = circle(cx, cz, r, 28), cap = circle(cx, cz, r + 0.6, 28);
    A.wall("base", ring, PODIUM_TOP, ROT_TOP - 0.8, 4, ROT_TOP - PODIUM_TOP, true, -1);
    A.wall("concrete", cap, ROT_TOP - 0.8, ROT_TOP, 4, 1, true, -1);
    A.flat(THREE, "roof", cap, ROT_TOP, 1, [circle(cx, cz, r * 0.45, 28).reverse()]);
    A.flat(THREE, "skylight", circle(cx, cz, r * 0.45, 28), ROT_TOP + 0.3, 1);
  }
  // ---- the marina: docks (OSM piers) and the harbour's edge ----
  for (const p of PIERS) {
    A.flat(THREE, "dock", p, WL + 0.55, 1);
    A.wall("dock", p, WL - 0.1, WL + 0.55, 4, 1, true, 1); A.wall("dock", p, WL - 0.1, WL + 0.55, 4, 1, true, -1);
  }
  if (WL < -0.5) { A.wall("concrete", QUAY, WL - 0.4, 0.15, 4, 1, false, 1); A.wall("concrete", QUAY, WL - 0.4, 0.15, 4, 1, false, -1); }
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
        if (near(x, z) < 4 || PIERS.some((q) => inPoly(x, z, q)) || inPoly(x, z, PODIUM) || x > -8) continue;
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
  // ---- trees (the LiDAR's tree tops: on the roof park and on the ground) ----
  {
    const crown = new THREE.IcosahedronGeometry(1, 1), trunk = new THREE.CylinderGeometry(0.12, 0.16, 1, 5);
    trunk.translate(0, 0.5, 0);
    const cm = std("tree", { color: 0x5d7a3e, flatShading: true }), tm = std("trunk", { color: 0x5a4a3a });
    const C = new THREE.InstancedMesh(crown, cm, TREES2.length), T = new THREE.InstancedMesh(trunk, tm, TREES2.length);
    C.name = "river-city-trees"; T.name = "river-city-trunks";
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), Sc = new THREE.Vector3();
    TREES2.forEach(([x, z, y0, h], i) => {
      const hh = Math.max(3, Math.min(14, h)), r = Math.max(1.4, hh * 0.32);
      M.compose(V.set(x + ox, y0 + hh - r * 0.9, z + oz), Q.identity(), Sc.set(r, r * 0.9, r)); C.setMatrixAt(i, M);
      M.compose(V.set(x + ox, y0, z + oz), Q.identity(), Sc.set(1, hh - r * 1.2, 1)); T.setMatrixAt(i, M);
    });
    C.castShadow = T.castShadow = true; g.add(C, T);
  }
  g.userData = { centre: RIVER_CITY_CENTRE, bbox: RIVER_CITY_BBOX, groundNavd88: RIVER_CITY_GROUND_NAVD88 };
  return g;
}
