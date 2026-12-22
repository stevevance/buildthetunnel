// Shared dimensions for the ore walls: every number the parts need, measured once.
// Local metres round CENTRE: x east, z south, y up. y = 0 is 180.5 m NAVD88, the concrete path at the walls' east end.
// MEASURED = 2022 Cook County LiDAR (ISGS DTM and DSM), the 2025 Cook County orthophoto (0.11 m a pixel) or OpenStreetMap.
// ESTIMATED = scaled from a photograph in private/ against measured lengths, good to about 0.3 m. ASSUMED = no source.

export const CENTRE = [-87.5348, 41.7399];
export const BBOX = [-87.5396, 41.7393, -87.5298, 41.7406];
export const DATUM_NAVD88 = 180.5;

const y = (navd88) => +(navd88 - DATUM_NAVD88).toFixed(2);

// The real ground isn't flat: MEASURED bare earth, as y. The two ore yards between the walls are pits 3 m below the path.
// The Development Map's ground is flat at y = 0 and anything under it shows through, so by default the pits are drawn
// flat at y = 0 (opts.pits = false) and the walls stand 9.4 m above it. opts.pits = true drops the walls' feet to PIT_Y.
export const GROUND = {
  pit: y(177.5),           // yards between A and B, and between B and C (177.4-177.9 along 700 m)
  plaza: y(181.2),         // gravel and mulch south of A's east piece (181.0-181.35)
  path: 0,                 // concrete path east of the walls (180.4-180.7)
  southWest: y(181.0),     // south of A, x -390 to -260; it falls to 178.5 by x -190 and stays 178-179 until x 280
  northRoad: y(179.4),     // the old rail and truck road north of wall D, z -68
  causeway: y(179.2),      // a track crossing both yards at x 160 (about 8 m wide)
};

// The two high walls. MEASURED: axis z = z0 + slope * x; flat top 2.4 m wide; both faces lean in 0.16 m per metre of
// height, so a wall is 5.4 m wide at y = 0 (OSM draws 5.2). pieces: [x0, x1] of full height, either side of the breach.
export const BATTER = 0.16, TOP_HALF = 1.2;
export const WALLS = {
  A: { z0: 46.55, slope: -0.0159, top: y(189.85), pieces: [[-391, 315.6], [347, 381.6]] },    // south: the climbing wall
  B: { z0: -10.95, slope: -0.0155, top: y(190.02), pieces: [[-389.5, 315.8], [346.5, 381.6]] }, // north
};
export const axisZ = (w, x) => w.z0 + w.slope * x;
// half the wall's thickness at height h (metres above y = 0)
export const halfAt = (w, h) => TOP_HALF + BATTER * (w.top - h);
// Joints across both walls. MEASURED places (LiDAR dips and lines in the aerial); each is a notch in the top.
// Depth measured (1.0) at A -263.5, 114.5, 253 and B 252; the others are ASSUMED to be 0.4.
export const JOINTS = { A: [[-263.5, 1.0], [-67, 0.4], [114.5, 1.0], [253, 1.0]], B: [[-262, 0.4], [-67, 0.4], [115, 0.4], [252, 1.0]] };
export const JOINT_WIDTH = 1.2;
// The east end of each high wall: a block whose north face is vertical, standing out to the wall's foot line, 0.25 m
// above the wall's top. MEASURED plan and top; the south face keeps the wall's batter (photo).
export const END_BLOCK = { x0: 377.7, x1: 381.6, rise: 0.25 };
// Buttresses on B's SOUTH face. MEASURED: one every 7.26 m from x -341.75 to -22.3, 2.4 m wide, standing 3.5 m from the
// axis (vertical face), top y 7.4. Few or none east of that, and none on A. South-side trees hide some of them.
export const BUTTRESS = { wall: "B", x0: -341.75, pitch: 7.26, count: 45, width: 2.4, out: 3.5, top: y(187.9) };
// What is left in the breaches (x 315.6 to 347). MEASURED along the axis: [x, y of the top].
export const STUMPS = {
  A: [[315.6, 8.6], [316.4, 8.0], [317.1, 7.0], [318.2, 6.1], [320, 6.0], [322, 6.0], [324, 5.2], [326.5, 4.7], [328.4, 3.2],
    [329.6, 1.5], [332, 1.2], [334, 1.2], [335.5, 1.8], [337.2, 2.6], [339.3, 3.2], [342, 3.4], [345.3, 3.5], [346.1, 5.2], [347, 8.4]],
  B: [[315.8, 8.6], [316.3, 6.6], [317, 3.1], [318.4, 2.6], [320.6, 2.15], [322.3, 1.8], [323.4, 1.6]],   // past x 317 it is the first slab's top
};
// How the high walls round off at the breach, from the photos (LiDAR: the top is 0.9 m down at the broken edge).
// [metres in from the break, drop of the top, inset of each face]
export const SHOULDER = [[0, 1.0, 0.55], [0.3, 0.5, 0.3], [0.8, 0.17, 0.1], [1.5, 0, 0]];
// Fallen slabs in B's breach. MEASURED outlines (aerial); tops are planes simplified from the LiDAR, about +-0.5 m, and the two
// marked "raised" really lie below y = 0, down in the yard. ring: [x, z]; top: y at the ring's middle, then its rise per metre east and south
export const SLABS = [
  { ring: [[317.4, -14.5], [318.8, -18.3], [322.3, -18.0], [323.4, -16.7], [323.4, -13.6], [317.4, -13.8]], top: [2.36, -0.2, 0.3] },
  { ring: [[317.4, -13.8], [323.4, -13.6], [323.5, -11.8], [317.4, -12.4]], top: [2.4, -0.2, -0.5] },    // the same block, over its ridge
  { ring: [[324.1, -14.5], [329.1, -12.4], [327.1, -7.0], [323.1, -7.7], [322.3, -11.4], [323.8, -11.9]], top: [1.5, -0.02, 0.12] },
  { ring: [[316.4, -9.5], [318.6, -11.1], [322.0, -11.6], [323.0, -7.9], [320.2, -6.4], [317.5, -7.4]], top: [1.76, -0.08, 0.11] },
  { ring: [[321.0, -6.4], [322.8, -7.1], [327.1, -6.9], [326.9, -4.2], [324.2, -4.5]], top: [0.8, -0.1, 0.05] },       // raised
  { ring: [[335.2, -15.2], [341.1, -15.7], [341.5, -11.9], [338.3, -10.8], [336.6, -11.4]], top: [2.9, -0.1, -0.25] },
  { ring: [[342.2, -17.7], [346.2, -17.8], [346.3, -14.7], [342.4, -13.3]], top: [1.0, 0.15, -0.06] },                 // raised
  { ring: [[342.0, -12.6], [347.2, -14.3], [348.4, -12.8], [350.3, -5.9], [344.8, -4.2]], top: [1.8, -0.17, -0.24] },
  { ring: [[329.6, -13.3], [332.7, -13.9], [333.8, -11.4], [329.6, -9.7]], top: [1.0, -0.1, -0.2] },
];
// The spill of small blocks between the slabs. MEASURED outline (aerial); each block's place and size is ASSUMED.
export const SPILL = { count: 150, ring: [[329.6, -13.6], [335.2, -15.6], [337.2, -11.1], [341.4, -10.5], [341.2, -4.4], [338.3, -1.9], [331, -5.5], [332.7, -8.9], [329.9, -10]] };
// The low walls north of B. MEASURED axis, ends and top; thickness 1.2 to 1.4 from the LiDAR (+-0.3). Vertical faces.
// path: [x, z, y of the top] at each bend
export const LOW_WALLS = [
  { id: "C", half: 0.65, path: [[-373, -41.86, 5.7], [313, -53.52, 5.7]] },
  { id: "D", half: 0.65, path: [[-373, -51.64, 5.7], [313, -62.34, 5.7], [325, -59.6, 5.7], [331, -58.2, 4.3], [342.5, -55.6, 2.3]] },
  { id: "E", half: 0.45, path: [[167.5, -44.53, 5.4], [310, -47.03, 5.4], [321, -47.22, 3.5]] },
  { id: "E-return", half: 0.45, path: [[167.95, -50.3, 5.4], [167.95, -44.98, 5.4]] },          // joins E's west end to C
  { id: "cross", half: 0.6, path: [[-375.6, -2.4, 4.8], [-375.6, 49.8, 4.8]] },               // between B and A at the west end
  { id: "cross-stub", half: 0.6, path: [[-375.6, 55.2, 4.8], [-375.6, 59, 4.8]] },            // and out past A's south face
];

// FOR THE FACADE. The climbing wall is A's east piece, SOUTH face. ESTIMATED from private/wttw-01.jpg, cpd-*.jpg.
export const CLIMB = {
  holds: { x0: 352, x1: 371, y0: 0.9, y1: 9.1 },          // colored holds: dense over 361-370, only below y 3.4 west of 360
  frame: { x0: 361, x1: 369.6, posts: 6, above: 2.6 },    // galvanized frame on the wall's top (streaks in the aerial, MEASURED x)
  box: { x0: 362.4, x1: 364.0, y0: 2.9, y1: 5.8, out: 1.1 },   // plank volume, wedge-shaped
  chute: { x0: 368.7, x1: 370.5, y0: 2.7, y1: 9.35, out: 0.8 }, // tall plank panel standing off the face
  topPlank: { x0: 360.5, x1: 371 },                       // timber board along the top edge
};

// FOR THE GROUNDS. MEASURED from the 2025 orthophoto; rings of [x, z].
export const SITE_PLAN = {
  mulch: { x0: 346.3, x1: 384.5, z0: 44.2, z1: 48.3 },    // fall zone under the climbing wall, timber edged
  gravel: [[338.5, 45], [385, 44], [392, 44], [391, 58], [386, 60], [378, 57.6], [352, 55.5], [338.5, 54.5]],  // round the mulch
  shade: { x0: 356, x1: 368.6, z0: 52.5, z1: 56.8 },      // slatted open structure; its height is unknown (3.3 ASSUMED)
  benches: [[351.1, 53.9], [356.9, 54.1], [367.2, 54.8], [372.4, 55.3]],   // the middle two under the shade; cpd-ore-wall.jpg shows four
  bikeRack: [376.4, 55.7],                                // a small pad of its own
  fence: [[338.7, 46], [338.7, 54]],                      // posts across the gravel's west edge
  // concrete path that was the mill's road: west lane from the north-west corner round to the plaza, and its east branch
  path: [[359, -51], [370, -38.7], [383.6, -25], [389.8, -11.4], [391.8, 6.3], [391.1, 36.3], [389.8, 56.8], [396.2, 56.8], [397.5, 36.3], [399, 6.3],
    [404.8, 6.3], [405.5, 22.7], [406.8, 43.2], [408.5, 62], [415, 62], [413, 43.2], [411.6, 22.7], [410.2, 6.3], [403, -11.4], [400, -25], [393.2, -38.7], [381.6, -51]],
  tracks: [[363.2, -50.3], [372.7, -41.4], [383.6, -31.9], [393.2, -21], [399.3, -10], [402, -0.5], [402.7, 5.6]],  // centre of two flangeways 1.4 m apart, grass in them
  mulchDisc: { x: 394.3, z: 31.8, r: 4.4 },               // orange-brown circle on the west lane
};

// a small seeded random, 0 to 1, so the model is the same every time
export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
