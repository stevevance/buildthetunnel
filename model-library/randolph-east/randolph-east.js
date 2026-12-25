/*
 * The buildings on the north side of Randolph St from just east of Michigan Ave to Lake Shore Drive, one building
 * deep: One and Two Prudential Plaza (130 E Randolph, 180 N Stetson), the Aon Center (200 E Randolph), the Blue Cross
 * Blue Shield Tower (300 E Randolph, with its 2010 vertical addition), 340 on the Park, the Buckingham (360 E
 * Randolph), Outer Drive East (400 E Randolph), North Harbor Tower (175 N Harbor Dr) and Harbor Point (155 N Harbor
 * Dr), each with its podium or garage. Made for Chicago Cityscape's Real-Time Development Map; standalone, not in
 * the film. The Michigan Ave buildings (michigan-avenue) and the parks across Randolph (millennium-park,
 * maggie-daley-park) are other models. There is no surface parking here, so the builder has no parking option.
 *
 * Coordinates: local metres, x east, y up, z south, about RANDOLPH_EAST_CENTRE; correct for any origin. y = 0 is
 * 181.0 m NAVD88, the lower-level grade (Lower Randolph, Field Blvd, Harbor Dr's lower level and Michigan Ave's
 * kerb all read 180.6-182.1 m in the 2022 Cook County LiDAR bare earth). Upper Randolph and the plazas on its north
 * side are a deck 9-12 m above that (DTM 190-193 m between Stetson and Field). The buildings rise from y = 0, as they
 * do from the lower streets; the map has no terrain, so nothing floats.
 *
 * MEASURED
 *   - Footprints: OSM ways (outlines and building:parts), model-library/randolph-east/refs/osm-buildings.json; the way per mass is
 *     in R below. Converted to local metres by model-library/randolph-east/refs/generate.py.
 *   - Heights: 2022 Cook County LiDAR, ISGS DSM and DTM getSamples on a 4 m grid over the whole strip
 *     (model-library/randolph-east/refs/lidar-grid.csv, lidar-heights.txt, lidar-ascii.txt). Each roof is the mode of the DSM
 *     inside its OSM ring, minus 181.0:
 *       One Pru: tower west of lon -87.62306 179.8 (published 601 ft), the tower's east end 164.8, the 1990 annex
 *       49.5, the base 16.0. Aon: roof 344.4 (published 1,136 ft), the central mechanical screen 351.0. BCBS: the
 *       podium 26.4; the tower's two crossed rectangles 224.4 and 236.6 (sparse returns on the dark glass: 10 and 16
 *       hits; published 744 ft). 340 on the Park: 212.8 to the top of the crown (6 returns on the glass), its low
 *       east wing 52.0 (3 returns; OSM 40 m above the deck agrees), its garage 18.3. The Buckingham 128.2, its
 *       penthouse 133.3, its garage deck 10.5. Outer Drive East: the Randolph slab (south of lat 41.88485) 110.5,
 *       the north wing 99.5, the podium 21.7, the garage 21.0. North Harbor Tower 166.1, its penthouse 170.0, its
 *       podiums 16.4, 13.8 and 13.5. Harbor Point's podium 13.7.
 * ASSUMED
 *   - Two Prudential Plaza (dark granite and glass, few returns: 140 samples scattered 0-271 m): the shaft to 222,
 *     two setbacks (2.5 and 5 m in) to 232 and 240, the pyramid to 282 and the spire to 303 m (published 995 ft).
 *     The LiDAR's highest return, 270.9, falls on the pyramid. Its chevron gables are not drawn.
 *   - Harbor Point's tower 169.5 m (published 556 ft; the LiDAR's sparse returns reach only 141). One Pru's mast to
 *     278 m (published, OSM 278; the LiDAR misses it), 3 m square to 200 m, then a tapered pole.
 *   - 340 on the Park's crown: the top 9 m set 3 m in (photos show a stepped glass crown; no section to hand).
 *   - Aon's chevron piers: triangular in plan, 0.9 m wide, projecting 0.6 m, every 1.52 m on every face, from grade
 *     to the top of the screen. Storey heights and window proportions per building (LOOKS) from the building's
 *     storeys and its published height. Colours: Aon, Two Pru, BCBS (gray-blue glass, not black) and 340 on the Park
 *     from the Commons photos in model-library/randolph-east/refs/; One Pru, the Buckingham, Outer Drive East, North Harbor Tower
 *     and Harbor Point assumed (no usable open photo found).
 *
 * Sources: model-library/randolph-east/randolph-east.md. Counts are on the group as userData.counts (and in the randolph-east.json
 * sidecar): 2,499 triangles (109 instanced Aon piers), 16 materials, ten 512 px canvas facade textures.
 */
export const RANDOLPH_EAST_CENTRE = [-87.6195, 41.8852];
// [west, south, east, north]: Randolph's north kerb to the back of North Harbor Tower, One Pru to Harbor Point
export const RANDOLPH_EAST_BBOX = [-87.62386, 41.88456, -87.61440, 41.88584];

const [C0, C1] = RANDOLPH_EAST_CENTRE;
const KX = 111320 * Math.cos(C1 * Math.PI / 180), KZ = 111070;
const X = (lon) => (lon - C0) * KX, Z = (lat) => (C1 - lat) * KZ;
function shift(origin) {
  return [(C0 - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - C1) * KZ];
}

// OSM rings, local metres about the centre, flat [x, z, ...], not closed (written by model-library/randolph-east/refs/generate.py)
// RINGS-BEGIN
const R = {
  pru1Base: [-286.71, 3.99, -286.97, -3.61, -298.31, -3.87, -301.4, -3.98, -329.78, -3.63, -333.11, -3.61, -356.45, -3.44, -359.19, -3.31, -358.43, 40.14, -357.78, 64.81, -332.84, 64.44, -324.62, 49.9, -344.14, 50.07, -344.15, 43.07, -346.78, 43.01, -347.23, 27.56, -330.35, 27.11, -330.44, 11.56, -301.62, 11.11, -301.1, 26.92, -296.65, 26.86, -297.09, 4.23], // way 685493612
  pru1Annex: [-272.68, 48.7, -282.38, 48.9, -282.32, 63.91, -244.21, 63.43, -245.98, 7.76, -245.98, 3.02, -283.37, 3.91, -286.71, 3.99, -297.09, 4.23, -296.65, 26.86, -272.7, 26.48], // way 685493610
  pru1Tower: [-344.14, 50.07, -344.15, 43.07, -346.78, 43.01, -347.23, 27.56, -330.35, 27.11, -330.44, 11.56, -301.62, 11.11, -301.1, 26.92, -296.65, 26.86, -272.7, 26.48, -272.68, 48.7, -282.38, 48.9, -304.43, 49.56, -324.62, 49.9], // way 685493609
  pru1Mast: [-291.53, 36.11, -292.21, 36.13, -292.86, 35.92, -293.4, 35.51, -293.76, 34.93, -293.89, 33.95, -293.69, 33.31, -293.27, 32.77, -292.82, 32.45, -292.17, 32.25, -291.62, 32.28, -290.98, 32.5, -290.46, 32.93, -290.06, 33.69, -290, 34.37, -290.17, 35.02, -290.56, 35.58, -291.12, 35.96], // way 685493614
  pru2: [-245.98, 3.02, -247.07, -52.4, -249.39, -52.36, -287.7, -52.05, -287, -23.7, -286.97, -3.61, -286.71, 3.99, -283.37, 3.91], // way 64388666 Two Prudential Plaza
  aon: [-192.67, 15.47, -192.61, 18.76, -190.29, 21.06, -168.53, 20.68, -147.87, 20.33, -145.65, 17.96, -145.7, 14.62, -142.46, 14.56, -140.15, 11.91, -140.7, -31.06, -143.26, -33.59, -146.59, -33.52, -146.66, -36.95, -148.9, -39.19, -169.42, -38.83, -191.34, -38.44, -193.61, -36.03, -193.56, -32.81, -196.68, -32.75, -199.29, -29.98, -199.28, -28.89, -199.1, 9.86, -199.09, 12.87, -195.87, 15.53], // way 64388609 Aon Center
  aonTop: [-185.41, -24.95, -184.81, 7.34, -180.86, 7.28, -153.85, 6.79, -154.45, -25.42], // way 284775635
  bcbsBase: [-79.93, 56.37, -79.98, 53.51, -80.36, 23.89, -67.53, 23.48, -67.01, 18.72, -57.03, 18.56, -56.34, 13.78, -55.93, 10.94, -13.21, 10.42, -12.9, 13.46, -12.46, 17.9, -1.88, 17.69, -1.3, 22.09, 11.41, 22.25, 11.71, 32.8, 12.32, 55.18, 9.8, 55.12, 8.08, 55.08, 3.36, 55.18, 4.09, 60, -33.32, 60.54, -71.45, 61.08, -71.33, 58.98, -71.23, 56.03], // way 95486960 Blue Cross-Blue Shield Tower
  bcbsA: [11.41, 22.25, -1.3, 22.09, -67.53, 23.48, -80.36, 23.89, -79.98, 53.51, -79.93, 56.37, -71.23, 56.03, 3.36, 55.18, 8.08, 55.08, 9.8, 55.12, 12.32, 55.18, 11.71, 32.8], // way 284779635
  bcbsB: [-67.01, 18.72, -67.53, 23.48, -70.93, 53.38, -71.23, 56.03, -71.33, 58.98, -71.45, 61.08, -58.01, 60.9, -33.32, 60.54, -9.89, 60.24, 4.09, 60, 3.36, 55.18, -1.3, 22.09, -1.88, 17.69, -12.46, 17.9, -57.03, 18.56], // way 284779637
  p340Garage: [31.94, 31.84, 34.05, 19.97, 49.12, 19.83, 64.54, 19.67, 69.98, 19.56, 70.21, 23.04, 70.24, 35.81, 64, 34.48, 50.99, 32.79, 36.62, 32.07], // way 1165302175
  p340Wing: [73.86, 55.44, 80.44, 55.32, 83.65, 55.27, 83.7, 43.96], // way 284789058
  p340: [27.51, 58.42, 28.71, 31.99, 31.94, 31.84, 36.62, 32.07, 50.99, 32.79, 64, 34.48, 70.24, 35.81, 74.6, 36.64, 87.53, 40.13, 83.7, 43.96, 83.65, 55.27, 80.44, 55.32, 73.86, 55.44, 70.59, 55.52, 70.73, 57.92], // way 95486949 340 on the Park
  buckPodium: [130.63, 7.46, 130.75, 11.32, 130.85, 15.27, 140.83, 15.19, 140.98, 25.04, 142.14, 25.01, 142.35, 26.8, 144.46, 26.98, 144.6, 33.2, 142.8, 33.27, 143.09, 52.58, 145.02, 52.5, 145.16, 58.64, 145.29, 61.98, 152.78, 61.93, 159.16, 54.56, 158.21, 7.01], // way 1178497724
  buck: [111.06, 61.01, 111.02, 52.4, 110.89, 46.69, 110.74, 25.7, 116.63, 25.57, 116.77, 26.81, 136.3, 26.69, 136.21, 25.15, 140.98, 25.04, 142.14, 25.01, 142.35, 26.8, 144.46, 26.98, 144.6, 33.2, 142.8, 33.27, 143.09, 52.58, 145.02, 52.5, 145.16, 58.64, 142.47, 58.84, 142.57, 60.79, 136.58, 60.83, 136.58, 59.1, 117.44, 59.41, 117.44, 60.97], // way 95486940 The Buckingham
  buckTop: [118.23, 38.47, 138.02, 38.41, 138.05, 47.35, 118.26, 47.4], // way 284790189
  odeGarage: [200.73, -12.56, 204.44, -12.41, 207.25, -11.42, 208.52, -10.64, 209.49, -10.04, 211.26, -8.44, 212.97, -6.14, 214.28, -3.15, 214.81, 0.08, 214.63, 2.97, 213.94, 5.49, 212.65, 8, 211, 10.06, 208.91, 11.8, 206.1, 13.25, 204.37, 13.69, 203.29, 13.97, 200.37, 14.07, 197.59, 13.57, 195.31, 12.67, 193.02, 11.22, 190.95, 9.2, 189.32, 6.7, 188.29, 3.9, 187.9, 0.98, 188.2, -2.17, 189.25, -5.2, 190.9, -7.79, 192.91, -9.79, 195.34, -11.35, 198.02, -12.34], // way 144697863
  odeBase: [196.69, 58.73, 196.36, 39.56, 197.52, 39.54, 197.5, 38.32, 200.97, 38.26, 200.98, 39.43, 209.64, 39.27, 209.62, 37.94, 214.81, 37.85, 214.84, 39.33, 218.66, 39.26, 232.78, 39, 231.96, -8.94, 242.47, -9.12, 242.4, -13.25, 247.15, -13.32, 250.88, -13.37, 251.01, -9.34, 254.18, -9.4, 254.11, -13.41, 255.94, -13.44, 264.49, -13.56, 265, 12.12, 258.34, 12.23, 258.42, 19.1, 258.58, 28.32, 258.61, 29.72, 258.81, 38.79, 264.08, 38.7, 280.25, 38.42, 280.24, 37.21, 285.63, 37.12, 285.65, 38.24, 293.85, 38.1, 293.82, 36.95, 297.43, 36.89, 297.44, 38.14, 298.79, 38.12, 299.12, 57.91, 297.97, 57.93, 298, 59.58, 294.28, 59.64, 294.25, 57.87, 285.81, 58, 285.84, 59.96, 280.58, 60.04, 280.55, 58.1, 272.44, 58.23, 272.47, 59.97, 268.3, 60.04, 268.27, 58.38, 264.46, 58.45, 263.03, 58.47, 259.97, 58.52, 260, 60.47, 255.2, 60.54, 255.17, 58.54, 253.28, 58.58, 253.3, 60.23, 249.04, 60.3, 249.01, 58.36, 246.36, 58.4, 246.39, 60.28, 242.55, 60.34, 242.52, 58.29, 239.89, 58.33, 239.93, 60.3, 236.15, 60.36, 236.11, 58.31, 232.57, 58.37, 230.54, 58.4, 215.2, 58.66, 215.23, 60.74, 210.1, 60.82, 210.06, 58.51, 201.55, 58.66, 201.58, 60.86, 197.86, 60.92, 197.82, 58.72], // way 95486950 Outer Drive East
  ode: [238.01, -6.91, 238.03, -6.01, 236.45, -5.98, 236.52, -2.32, 237.99, -2.35, 238.14, 5.61, 236.31, 5.65, 236.41, 10.55, 237.77, 10.53, 237.94, 19.48, 236.07, 19.51, 236.28, 30.39, 237.92, 30.36, 238.08, 38.9, 232.78, 39, 218.66, 39.26, 214.84, 39.33, 214.81, 37.85, 209.62, 37.94, 209.64, 39.27, 200.98, 39.43, 200.97, 38.26, 197.5, 38.32, 197.52, 39.54, 196.36, 39.56, 196.69, 58.73, 197.82, 58.72, 197.86, 60.92, 201.58, 60.86, 201.55, 58.66, 210.06, 58.51, 210.1, 60.82, 215.23, 60.74, 215.2, 58.66, 230.54, 58.4, 232.57, 58.37, 236.11, 58.31, 236.15, 60.36, 239.93, 60.3, 239.89, 58.33, 242.52, 58.29, 242.55, 60.34, 246.39, 60.28, 246.36, 58.4, 249.01, 58.36, 249.04, 60.3, 253.3, 60.23, 253.28, 58.58, 255.17, 58.54, 255.2, 60.54, 260, 60.47, 259.97, 58.52, 263.03, 58.47, 264.46, 58.45, 268.27, 58.38, 268.3, 60.04, 272.47, 59.97, 272.44, 58.23, 280.55, 58.1, 280.58, 60.04, 285.84, 59.96, 285.81, 58, 294.25, 57.87, 294.28, 59.64, 298, 59.58, 297.97, 57.93, 299.12, 57.91, 298.79, 38.12, 297.44, 38.14, 297.43, 36.89, 293.82, 36.95, 293.85, 38.1, 285.65, 38.24, 285.63, 37.12, 280.24, 37.21, 280.25, 38.42, 264.08, 38.7, 258.81, 38.79, 256.33, 38.83, 256.17, 29.76, 258.61, 29.72, 258.58, 28.32, 258.42, 19.1, 256.22, 19.14, 256.07, 10.73, 258.2, 10.68, 258.1, 5.3, 256.07, 5.34, 255.93, -2.7, 257.59, -2.72, 257.52, -6.51, 255.86, -6.48, 255.85, -7.24], // way 1178488621
  nhtPod1: [345.37, -42.86, 352.78, -42.86, 364.42, -43.05, 366.65, -43.08, 366.83, -31.58, 350.37, -31.32, 350.24, -39.89, 345.49, -39.82, 346, -41.04], // way 764398444
  nhtPod2: [368.94, -27.62, 369.05, -13.24, 349.27, -13.04, 348.85, -27.36], // way 764398445
  nhtPod3: [344.72, -68.79, 344.75, -64.6, 336.94, -64.55, 336.95, -62.52, 336.97, -58.79, 321.04, -58.7, 321.02, -64.32, 332.95, -64.39, 332.94, -66.34, 332.93, -68.72], // way 1178483418 North Harbor Tower
  nht: [345.37, -42.86, 346, -41.04, 345.49, -39.82, 345.06, -39.06, 345.99, -37.25, 345.15, -35.2, 346.06, -33.29, 345.24, -31.21, 346.12, -29.31, 345.32, -27.41, 346.19, -25.56, 345.41, -23.48, 346.26, -21.55, 345.49, -19.54, 346.33, -17.44, 345.58, -15.55, 346.39, -13.62, 345.68, -11.55, 346.48, -9.45, 345.77, -7.52, 346.53, -5.44, 345.73, -3.58, 343.72, -2.8, 341.92, -3.5, 339.72, -2.73, 338.02, -3.47, 335.71, -2.67, 333.92, -3.42, 331.79, -2.6, 329.98, -3.39, 327.93, -2.54, 326.02, -3.35, 323.75, -2.47, 321.84, -3.33, 321.09, -5.28, 322.02, -7.22, 321.04, -9.21, 321.96, -11.15, 321, -13.14, 321.89, -15.17, 320.95, -17.18, 321.82, -19.12, 320.9, -21.04, 321.75, -23.19, 320.85, -25.08, 321.69, -26.96, 320.8, -29.07, 321.62, -31.01, 320.75, -32.92, 321.55, -35.05, 320.71, -37.05, 321.48, -38.96, 320.66, -40.76, 321.43, -42.76, 320.61, -44.85, 321.35, -46.87, 320.56, -48.92, 323.28, -51.59, 325.16, -50.6, 327.09, -51.63, 329.12, -50.64, 331.28, -51.66, 333.14, -50.65, 334.98, -51.69, 336.93, -50.7, 338.85, -51.74, 341.12, -50.77, 343.14, -51.77, 345, -50.94, 345.78, -48.93, 344.82, -47.02, 345.86, -45.14], // way 95486955 North Harbor Tower
  nhtTop: [329.58, -33.05, 331.65, -33.73, 333.46, -32.93, 335.58, -33.8, 337.24, -33.19, 338.03, -31.06, 337.26, -29.27, 338.13, -27.21, 337.39, -25.2, 338.09, -23.12, 337.45, -21.36, 335.4, -20.39, 333.53, -21.15, 331.34, -20.36, 329.99, -21.21, 329.12, -22.71, 329.86, -24.87, 329.03, -27.1, 329.8, -29.07, 328.93, -31.17], // way 284811480
  hp: [405.18, 24.54, 392.44, 52.23, 391.2, 53.86, 389.61, 55.18, 387.76, 56.09, 385.75, 56.56, 383.68, 56.53, 382.11, 56.38, 379.84, 55.11, 378.27, 53.77, 377.04, 52.11, 376.24, 50.21, 375.89, 48.19, 376.02, 46.13, 376.64, 44.16, 377.67, 42.4, 379.11, 40.9, 380.05, 40.12, 362.05, 14.93, 361.25, 13.03, 360.91, 11, 361.04, 8.94, 361.65, 6.98, 362.69, 5.19, 364.12, 3.71, 365.85, 2.59, 367.8, 1.9, 369.84, 1.67, 371.9, 1.91, 373.83, 2.63, 375.55, 3.78, 376.95, 5.29, 377.98, 7.08, 378.55, 9.06, 378.66, 11.11, 407.63, 8.26, 409.68, 8.04, 411.74, 8.3, 413.67, 9.01, 415.38, 10.15, 416.79, 11.66, 417.81, 13.45, 418.39, 15.43, 418.5, 17.48, 418.12, 19.5, 417.29, 21.39, 416.05, 23.05, 414.46, 24.36, 412.61, 25.27, 410.59, 25.72, 408.53, 25.71, 406.52, 25.24], // way 95486952 Harbor Point
  hpTower: [398.96, 13.91, 376.46, 15.34, 375.56, 15.44, 374.72, 15.73, 373.98, 16.22, 373.36, 16.87, 372.9, 17.64, 372.64, 18.48, 372.59, 19.38, 372.73, 20.26, 373.08, 21.09, 387.12, 40.29, 387.8, 40.85, 388.6, 41.26, 389.48, 41.47, 390.36, 41.48, 391.24, 41.27, 392.04, 40.88, 392.73, 40.31, 393.27, 39.6, 402.61, 18.87, 402.78, 18, 402.73, 17.09, 402.49, 16.26, 402.03, 15.47, 401.43, 14.82, 400.7, 14.33, 399.84, 14.01], // way 284797357
};
// RINGS-END

// Facade looks: cladding and glass colours, bay width and storey height (m), window share of the bay [w, h]
const LOOKS = {
  pru1: { wall: "#cdc8bd", glass: "#3b4550", bay: 1.6, storey: 3.9, win: [0.6, 0.72], glassy: false },
  pru2: { wall: "#bab2a9", glass: "#36404b", bay: 1.5, storey: 3.7, win: [0.5, 0.62], glassy: false },
  aon: { wall: "#e9e8e3", glass: "#4b5661", bay: 1.52, storey: 3.8, win: [0.42, 0.9], glassy: false },
  bcbs: { wall: "#7d8a95", glass: "#4f6273", bay: 3.0, storey: 4.2, win: [0.9, 0.8], glassy: true },
  p340: { wall: "#8aa0aa", glass: "#55788a", bay: 1.5, storey: 3.1, win: [0.9, 0.84], glassy: true },
  buck: { wall: "#c8cccf", glass: "#536778", bay: 1.6, storey: 3.0, win: [0.84, 0.7], glassy: true },
  ode: { wall: "#e4e0d6", glass: "#39424d", bay: 3.0, storey: 2.7, win: [0.94, 0.48], glassy: false },
  nht: { wall: "#dbd4c6", glass: "#414a54", bay: 2.8, storey: 2.8, win: [0.78, 0.55], glassy: false },
  hp: { wall: "#d6d2ca", glass: "#2d3741", bay: 2.5, storey: 2.9, win: [0.7, 0.6], glassy: false },
  podium: { wall: "#a7a39b", glass: "#464c54", bay: 6.0, storey: 4.5, win: [0.6, 0.35], glassy: false },
};
const PLAIN = { roof: "#85888b", mech: "#6b6f74", mast: "#3a3c40", pier: "#eceae4", crown: "#b3aca4", spire: "#9a9ea3" };

const PRU_CUT = X(-87.62306), ODE_CUT = Z(41.88485);
// Each building's masses: ring, roof (y, m above 181.0 NAVD88), look, rank (each rank sets the walls 0.15 m further
// in, so a tower never shares a wall plane with its podium), optional clip [axis 0 x | 1 z, value, keep >=]
const BUILDINGS = [
  { name: "one-prudential-plaza", masses: [
    { ring: "pru1Base", top: 16.0, look: "podium", rank: 0 },
    { ring: "pru1Annex", top: 49.5, look: "pru1", rank: 1 },
    { ring: "pru1Tower", top: 164.8, look: "pru1", rank: 2, clip: [0, PRU_CUT, true] },
    { ring: "pru1Tower", top: 179.8, look: "pru1", rank: 3, clip: [0, PRU_CUT + 0.5, false] },
  ] },
  { name: "two-prudential-plaza", masses: [{ ring: "pru2", top: 222.0, look: "pru2", rank: 0 }] },
  { name: "aon-center", masses: [
    { ring: "aon", top: 344.4, look: "aon", rank: 0 },
    { ring: "aonTop", top: 351.0, look: "mech", rank: 1 },
  ] },
  { name: "blue-cross-blue-shield-tower", masses: [
    { ring: "bcbsBase", top: 26.4, look: "bcbs", rank: 0 },
    { ring: "bcbsA", top: 224.4, look: "bcbs", rank: 1 },
    { ring: "bcbsB", top: 236.6, look: "bcbs", rank: 2 },
  ] },
  { name: "340-on-the-park", masses: [
    { ring: "p340Garage", top: 18.3, look: "podium", rank: 0 },
    { ring: "p340Wing", top: 52.0, look: "p340", rank: 1 },
    { ring: "p340", top: 203.8, look: "p340", rank: 2 },
  ] },
  { name: "the-buckingham", masses: [
    { ring: "buckPodium", top: 10.5, look: "podium", rank: 0 },
    { ring: "buck", top: 128.2, look: "buck", rank: 1 },
    { ring: "buckTop", top: 133.3, look: "mech", rank: 2 },
  ] },
  { name: "outer-drive-east", masses: [
    { ring: "odeGarage", top: 21.0, look: "podium", rank: 0 },
    { ring: "odeBase", top: 21.7, look: "podium", rank: 1 },
    { ring: "ode", top: 99.5, look: "ode", rank: 2, clip: [1, ODE_CUT + 0.5, false] },
    { ring: "ode", top: 110.5, look: "ode", rank: 3, clip: [1, ODE_CUT, true] },
  ] },
  { name: "north-harbor-tower", masses: [
    { ring: "nhtPod3", top: 13.5, look: "podium", rank: 0 },
    { ring: "nhtPod2", top: 13.8, look: "podium", rank: 0 },
    { ring: "nhtPod1", top: 16.4, look: "podium", rank: 0 },
    { ring: "nht", top: 166.1, look: "nht", rank: 1 },
    { ring: "nhtTop", top: 170.0, look: "mech", rank: 2 },
  ] },
  { name: "harbor-point", masses: [
    { ring: "hp", top: 13.7, look: "podium", rank: 0 },
    { ring: "hpTower", top: 169.5, look: "hp", rank: 1 },
  ] },
];

// ---- Rings ----
const pts = (k) => { const f = R[k], r = []; for (let i = 0; i < f.length; i += 2) r.push([f[i], f[i + 1]]); return r; };
const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
// Drop repeated points, and turn the ring so its walls' outward normal is (dz, -dx) along each edge
function clean(r) {
  const o = [];
  for (const p of r) if (!o.length || Math.hypot(p[0] - o[o.length - 1][0], p[1] - o[o.length - 1][1]) > 0.05) o.push(p);
  while (o.length > 2 && Math.hypot(o[0][0] - o[o.length - 1][0], o[0][1] - o[o.length - 1][1]) <= 0.05) o.pop();
  return area(o) < 0 ? o.reverse() : o;
}
const outward = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
// Move every edge d metres in (mitred, the mitre capped at 4 d)
function inset(r, d) {
  if (!d) return r;
  const n = r.length;
  return r.map((q, i) => {
    const n1 = outward(r[(i - 1 + n) % n], q), n2 = outward(q, r[(i + 1) % n]);
    let mx = n1[0] + n2[0], mz = n1[1] + n2[1];
    const ml = Math.hypot(mx, mz);
    if (ml < 1e-6) return [q[0] - n1[0] * d, q[1] - n1[1] * d];
    mx /= ml; mz /= ml;
    const k = Math.min(d / Math.max(mx * n1[0] + mz * n1[1], 0.2), 4 * d);
    return [q[0] - mx * k, q[1] - mz * k];
  });
}
// Keep the part of a ring on one side of x = v (axis 0) or z = v (axis 1)
function clip(r, [ax, v, ge]) {
  const ins = (p) => (ge ? p[ax] >= v : p[ax] <= v), o = [];
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length], ia = ins(a), ib = ins(b);
    if (ia) o.push(a);
    if (ia !== ib) { const t = (v - a[ax]) / (b[ax] - a[ax]); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  });
  return o;
}
const centroid = (r) => { let x = 0, z = 0; r.forEach((p) => { x += p[0]; z += p[1]; }); return [x / r.length, z / r.length]; };

// ---- Triangle soups ----
const soup = () => ({ p: [], n: [], t: [] });
function tri(s, v, uv, want) {
  let [a, b, c] = v, [ua, ub, uc] = uv;
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
  const l = Math.hypot(...n);
  if (l < 1e-9) return;
  if (n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0) { [b, c] = [c, b]; [ub, uc] = [uc, ub]; n = n.map((x) => -x); }
  for (const p of [a, b, c]) s.p.push(...p);
  for (let i = 0; i < 3; i++) s.n.push(n[0] / l, n[1] / l, n[2] / l);
  for (const u of [ua, ub, uc]) s.t.push(...u);
}
// Walls from y0 to y1, the facade texture's 4 x 4 tile spanning 4 bays and 4 storeys
function walls(s, r, y0, y1, L) {
  const su = L ? 4 * L.bay : 20, sv = L ? 4 * L.storey : 20;
  let acc = 0;
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 0.01) return;
    const [nx, nz] = outward(a, b), w = [nx, 0, nz];
    const u0 = acc / su, u1 = (acc + len) / su, v0 = y0 / sv, v1 = y1 / sv;
    const A = [a[0], y0, a[1]], B = [b[0], y0, b[1]], At = [a[0], y1, a[1]], Bt = [b[0], y1, b[1]];
    tri(s, [A, At, B], [[u0, v0], [u0, v1], [u1, v0]], w);
    tri(s, [B, At, Bt], [[u1, v0], [u0, v1], [u1, v1]], w);
    acc += len;
  });
}
function roof(THREE, s, r, y) {
  const faces = THREE.ShapeUtils.triangulateShape(r.map(([x, z]) => new THREE.Vector2(x, z)), []);
  for (const [i, j, k] of faces) tri(s, [r[i], r[j], r[k]].map(([x, z]) => [x, y, z]), [r[i], r[j], r[k]].map(([x, z]) => [x / 20, z / 20]), [0, 1, 0]);
}
// A pyramid from a ring at y0 to an apex
function pyramid(s, r, y0, apex) {
  r.forEach((a, i) => {
    const b = r[(i + 1) % r.length], [nx, nz] = outward(a, b);
    tri(s, [[a[0], y0, a[1]], [b[0], y0, b[1]], apex], [[0, 0], [1, 0], [0.5, 1]], [nx, 0.5, nz]);
  });
}
// A tapered square post from y0 (half-width w0) to y1 (half-width w1) at (x, z)
function post(s, x, z, y0, y1, w0, w1) {
  const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  c.forEach((p, i) => {
    const q = c[(i + 1) % 4], m = [(p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2];
    const a0 = [x + p[0] * w0, y0, z + p[1] * w0], b0 = [x + q[0] * w0, y0, z + q[1] * w0];
    const a1 = [x + p[0] * w1, y1, z + p[1] * w1], b1 = [x + q[0] * w1, y1, z + q[1] * w1];
    tri(s, [a0, b0, a1], [[0, 0], [1, 0], [0, 1]], m);
    tri(s, [b0, b1, a1], [[1, 0], [1, 1], [0, 1]], m);
  });
  if (w1 > 0) tri(s, [[x - w1, y1, z - w1], [x + w1, y1, z - w1], [x + w1, y1, z + w1]], [[0, 0], [1, 0], [1, 1]], [0, 1, 0]),
    tri(s, [[x - w1, y1, z - w1], [x + w1, y1, z + w1], [x - w1, y1, z + w1]], [[0, 0], [1, 1], [0, 1]], [0, 1, 0]);
}
function toGeometry(THREE, s) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
  return g;
}

// ---- Colours and facade textures (no Math.random: window tints from a hash of the look and cell) ----
const hash = (...k) => { let h = 2166136261; for (const v of k) { h ^= v; h = Math.imul(h, 16777619); } return ((h >>> 0) % 10007) / 10007; };
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
const shade = (h, f) => hex(rgb(h).map((v) => v * f));
const mix = (L) => { const a = L.win[0] * L.win[1], w = rgb(L.wall), g = rgb(L.glass); return hex(w.map((v, i) => v * (1 - a) + g[i] * a)); };
function facade(THREE, L, seed) {
  if (typeof document === "undefined") return null;
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d"), cw = S / 4;
  g.fillStyle = L.wall; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const w = cw * L.win[0], h = cw * L.win[1];
    g.fillStyle = shade(L.glass, 0.82 + 0.4 * hash(seed, i, j));
    g.fillRect(i * cw + (cw - w) / 2, j * cw + (cw - h) * 0.35, w, h);
    if (L.glassy) { g.fillStyle = shade(L.wall, 0.8); g.fillRect(i * cw + (cw - w) / 2 + w / 2 - 1, j * cw, 2, cw); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// skip: names of BUILDINGS to leave out, where a detailed model of its own stands instead
export function buildRandolphEast({ THREE, origin = RANDOLPH_EAST_CENTRE, skip = [] } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2, so MapLibre shows no white streaks)
  // Glass at 0.7 / 0.1: at 0.55 / 0.15 the dark towers glared on the Development Map (2026-12-12)
  const M = {};
  Object.entries(LOOKS).forEach(([k, L], i) => {
    const map = facade(THREE, L, i + 1);
    M[k] = new THREE.MeshStandardMaterial({ name: `re-${k}`, color: map ? 0xffffff : mix(L), map,
      roughness: L.glassy ? 0.7 : 0.8, metalness: L.glassy ? 0.1 : 0.05 });
  });
  for (const [k, c] of Object.entries(PLAIN)) {
    M[k] = new THREE.MeshStandardMaterial({ name: `re-${k}`, color: c, roughness: k === "mast" ? 0.6 : 0.85, metalness: k === "mast" || k === "spire" ? 0.2 : 0 });
  }
  const s = Object.fromEntries(Object.keys(M).map((k) => [k, soup()]));

  for (const b of BUILDINGS.filter((b) => !skip.includes(b.name))) for (const m of b.masses) {
    // Inset first, then clip: clipped the other way round, the inset pulled both halves of a split tower back from
    // the cut and left a 0.25 m see-through slot to the lower half's roof (a white streak down One Pru's south face)
    let r = inset(clean(pts(m.ring)), 0.15 * m.rank);
    if (m.clip) r = clean(clip(r, m.clip));
    walls(s[m.look], r, 0, m.top, LOOKS[m.look]);
    roof(THREE, s.roof, r, m.top);
  }
  // Two Prudential Plaza's crown: two setbacks, the pyramid and the spire (assumed, see the header)
  if (!skip.includes("two-prudential-plaza")) {
  const p2 = clean(pts("pru2"));
  [[2.5, 232.0], [5.0, 240.0]].reduce((y0, [d, y1]) => {
    const r = inset(p2, d); walls(s.pru2, r, y0 - 0.3, y1, LOOKS.pru2); roof(THREE, s.roof, r, y1); return y1;
  }, 222.0);
  const [px, pz] = centroid(p2);
  pyramid(s.crown, inset(p2, 6.5), 239.8, [px, 282.0, pz]);
  post(s.spire, px, pz, 279.0, 303.0, 0.9, 0.05);
  }
  // 340 on the Park's crown, set 3 m in
  const c340 = inset(clean(pts("p340")), 3.0);
  walls(s.p340, c340, 203.5, 212.8, LOOKS.p340); roof(THREE, s.roof, c340, 212.8);
  // One Prudential Plaza's mast, on its OSM node ring (published 278 m)
  if (!skip.includes("one-prudential-plaza")) {
  const [mx, mz] = centroid(clean(pts("pru1Mast")));
  post(s.mast, mx, mz, 179.5, 200.0, 1.5, 1.5);
  post(s.mast, mx, mz, 199.8, 278.0, 0.6, 0.12);
  }

  const group = new THREE.Group();
  group.name = "randolph-east";
  const counts = { triangles: 0, materials: 0, instances: 0 };
  for (const [k, so] of Object.entries(s)) {
    if (!so.p.length) continue;
    const mesh = new THREE.Mesh(toGeometry(THREE, so), M[k]);
    mesh.name = `randolph-east-${k}`; group.add(mesh);
    counts.triangles += so.p.length / 9; counts.materials++;
  }
  // Aon Center's chevron piers: a triangular prism (0.9 m wide, 0.6 m out, sunk 0.1 m into the wall), 1 m tall,
  // scaled per instance, every 1.52 m along each face from grade to the top of the screen
  const pr = soup(), A = [-0.45, -0.1], Bp = [0.45, -0.1], P = [0, 0.6];
  [[A, P], [P, Bp]].forEach(([a, b]) => {
    const w = [(a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2 - 0.17];
    tri(pr, [[a[0], 0, a[1]], [b[0], 0, b[1]], [a[0], 1, a[1]]], [[0, 0], [1, 0], [0, 1]], w);
    tri(pr, [[b[0], 0, b[1]], [b[0], 1, b[1]], [a[0], 1, a[1]]], [[1, 0], [1, 1], [0, 1]], w);
  });
  tri(pr, [[A[0], 1, A[1]], [Bp[0], 1, Bp[1]], [P[0], 1, P[1]]], [[0, 0], [1, 0], [0.5, 1]], [0, 1, 0]);
  const aon = clean(pts("aon")), piers = [];
  if (!skip.includes("aon-center")) aon.forEach((a, i) => {
    const b = aon[(i + 1) % aon.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (len < 4) return;
    const n = Math.floor(len / 1.52), [nx, nz] = outward(a, b);
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n;
      piers.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(nx, nz)]);
    }
  });
  const pm = new THREE.InstancedMesh(toGeometry(THREE, pr), M.pier, piers.length), o = new THREE.Object3D();
  piers.forEach(([x, z, ry], i) => { o.position.set(x, 0, z); o.rotation.set(0, ry, 0); o.scale.set(1, 350.9, 1); o.updateMatrix(); pm.setMatrixAt(i, o.matrix); });
  pm.name = "randolph-east-aon-piers"; group.add(pm);
  counts.triangles += piers.length * pr.p.length / 9; counts.instances = piers.length;
  if (!s.pier.p.length) counts.materials++;

  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  return group;
}

// Every ring the model draws, by building (west to east)
const DRAWN = BUILDINGS.map((b) => [...new Set(b.masses.map((m) => m.ring))]);
DRAWN[0].push("pru1Mast");

// The model's site, one ring of [x, z] local metres round origin: from Randolph's north kerb back to 1 m behind each
// building, dipping to 2 m behind the kerb across the street mouths between them. Clears the city layer there.
export function randolphEastSite(origin = RANDOLPH_EAST_CENTRE) {
  const [ox, oz] = shift(origin), zk = Z(41.88456), top = [];
  const boxes = DRAWN.map((ks) => {
    const all = ks.flatMap((k) => pts(k));
    return [Math.min(...all.map((p) => p[0])) - 1, Math.max(...all.map((p) => p[0])) + 1, Math.min(...all.map((p) => p[1])) - 1];
  }).sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const b of boxes) {
    const p = merged[merged.length - 1];
    if (p && b[0] <= p[1]) { p[1] = Math.max(p[1], b[1]); p[2] = Math.min(p[2], b[2]); } else merged.push([...b]);
  }
  merged.forEach(([x0, x1, zn], i) => {
    if (i) top.push([x0, zk - 2]);
    top.push([x0, zn], [x1, zn]);
    if (i < merged.length - 1) top.push([x1, zk - 2]);
  });
  const ring = [[merged[0][0], zk], ...top, [merged[merged.length - 1][1], zk]];
  return ring.map(([x, z]) => [x + ox, z + oz]);
}

// Every building ring the model draws (OSM outlines and parts) for the Development Map's `replaces`, so it can hide
// the basemap's own extrusions there: flat closed rings [x, z, x, z, ...] of local metres round origin, the same
// form as lakeShore400BuildingFootprints(). x east, z south.
export function randolphEastBuildingFootprints(origin = RANDOLPH_EAST_CENTRE) {
  const [ox, oz] = shift(origin);
  return DRAWN.flat().map((k) => { const r = pts(k); return [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]); });
}
