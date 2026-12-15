/*
 * O'Hare Terminal 5 (the international terminal, Concourse M), Chicago O'Hare International Airport: Perkins & Will's
 * 1993 terminal as it stands after the 2020s expansion and modernization (HOK with Muller & Muller; $1.3B; the
 * L-shaped East Concourse extension's ten wide-body gates opened June 2022 to January 2023; ribbon cut 31 January 2023).
 * Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film.
 *
 * What's drawn: one building in five parts, all inside OSM's Terminal 5 outline:
 *   - the headhouse at the west point of the arrowhead plan, with the long departures hall along the landside frontage
 *     (glazed toward the curb, its roof rising along its length from about 13.5 m at the ends to 22 m mid-way, two
 *     skylight strips on it), a lower band behind it, the 13.5 m main block, and a lower skylit valley through it;
 *   - the northwest leg (gates M1 to M11) and the original south concourse (to about M25): 8.5-8.7 m side roofs with a
 *     raised central clerestory spine under a glazed barrel vault to 13.3 m;
 *   - the 2022 East Concourse extension: the bar at 11.2 m and the L's north pier under a white two-pitch roof (ridge
 *     14.5 m, rising to about 15.7 m at the southeast), with the chamfered inside corner at 10 m;
 *   - a retracted jet bridge (rotunda, tunnel, cab, drive leg) parked along the wall at every OSM gate position
 *     (builder option jetBridges, default true; InstancedMesh), and rooftop units (option rooftopUnits, default true).
 * Not drawn: aircraft, the apron, taxiways and paving, the main parking garage, the Terminal 5 parking garage, the ATS
 * people mover and its stations, the roadway viaducts (the departures deck and the lower arrivals road), the
 * departures-curb canopy over the roadway, the control towers (Concourse M West and East), cargo and hangar areas.
 * No surface parking lots. No people or cars.
 *
 * Coordinates: local metres, x east, y up, z south, about OHARE_TERMINAL_5_CENTRE; correct for any origin. y = 0 is
 * the departures curb (the upper roadway deck along the frontage), CURB_NAVD88 m NAVD88 (measured); the apron is
 * y = APRON (198.19 m NAVD88, about -4.6), the landside lower road and ground about -10.6 (192.2 m). Exterior walls
 * run down to -10.9 so the building meets either grade.
 *
 * MEASURED
 *   - Footprint: OSM relation 20178000 (Terminal 5 - International), its stitched outer ring, Douglas-Peucker 0.6 m
 *     (RING below); the garage (OSM relation 17707833) is a separate ring and is not included.
 *   - Gate positions: OSM aeroway=gate nodes M1-M40 (33 nodes; MARS pairs within 8 m merged, one bridge each).
 *   - Heights: 2022 Cook County LiDAR (ISGS DSM minus the DTM; model-library/ohare-terminal-5/refs/lidar-grid.csv on an 8 m grid,
 *     lidar-cross.csv and lidar-frontage.csv sections at 1.5-2 m). Apron 198.19 m (DTM median outside the outline).
 *     Above the apron: concourse side roofs 8-9 m, spines 13 m (8 m wide, centred in the leg and at z 200.5 in the
 *     south concourse); headhouse block 13-14 m; departures hall 15 m at its ends to 21-22 m mid-length, about 23 m
 *     deep, its glass 5.5 m inside OSM's frontage line; the lower band behind it 9-10 m; the valley 8-10 m about
 *     64-72 m in from the frontage; expansion bar 10.5-12 m; pier roof 8 m (west eaves) to 13-14 m (ridge) to 11-12 m
 *     (east eaves), 15 m at the southeast corner; departures deck 4.6 m (the curb datum).
 *   - The pier's north end (north of z = 46) reads as open ground in the spring 2022 DSM: it was under construction.
 *     It is drawn to the OSM outline with the pier's roof continued (FROM THE DESIGN AND PHOTOS, not measured).
 * FROM THE PHOTOS (model-library/ohare-terminal-5/ohare-terminal-5.md)
 *   - The glazed barrel-vault skylights over the concourse spines (wm-1), the hall's glazed landside wall and its
 *     two longitudinal skylights (wm-7), the white swept roof over the expansion's pier, tan lower walls on the
 *     expansion and white/grey panels with a glazing band on the original concourses (wm-4, wm-5, wm-11).
 * ASSUMED
 *   - The valley is drawn as a glazed ridge skylight (the LiDAR shows only the dip); the hall's roof is flat across
 *     with a 1.5 m overhang and a 0.9 m slab; the clerestory spine walls are glass from 8.4 to 12 m.
 *   - Jet bridges: rotunda 2.2 m radius 2.8 m off the wall, a 20.5 m tunnel 2.8 x 3.0 m, cab 3.5 m, floor about
 *     4 m above the apron, parked parallel to the wall. Rooftop units: sizes and spacing from a seed.
 *
 * Sources: model-library/ohare-terminal-5/ohare-terminal-5.md. Counts are on the group as userData.counts (and in
 * model-library/ohare-terminal-5/stills/ohare-terminal-5.json): 7,698 triangles (259 instances: 25 jet bridges in two InstancedMeshes, 146 hall mullion fins, 63 rooftop units),
 * 10 materials, 4 canvas textures (256 px). Lint: `node tools/scene-lint.mjs --query devmap-models=ohare-terminal-5
 * --station ohare-terminal-5` (no issues).
 */
export const OHARE_TERMINAL_5_CENTRE = [-87.887513, 41.975795];
// [west, south, east, north]: the terminal's outline plus 30 m (the jet bridges)
export const OHARE_TERMINAL_5_BBOX = [-87.893222, 41.973463, -87.881804, 41.978127];

// ---- Data from model-library/ohare-terminal-5/refs/gen_module.py: flat [x, z, ...] local metres about the centre ----
const RING = [-442.5, -224.3, -441.6, -221.6, -438.9, -219.8, -435.1, -211.8, -427.9, -194.8, -429.1, -194.3, -424.4, -184.5, -426.4, -183.7, -426.9, -184.8, -430.7, -183.0, -421.0, -158.8, -420.4, -159.1, -419.7, -157.7, -415.5, -159.5, -404.3, -134.7, -408.6, -132.8, -399.6, -112.6, -400.2, -112.3, -398.7, -108.8, -397.9, -109.0, -397.3, -107.6, -393.0, -109.5, -382.1, -84.6, -386.2, -82.6, -376.2, -58.6, -375.6, -59.0, -374.9, -57.4, -370.7, -59.3, -347.4, -6.8, -349.9, 14.9, -350.2, 35.6, -348.1, 54.7, -345.6, 67.8, -344.0, 71.3, -365.6, 93.2, -357.7, 113.7, -340.8, 144.4, -344.4, 147.6, -337.4, 157.1, -351.9, 174.6, -350.6, 176.0, -353.0, 179.0, -350.7, 180.9, -351.7, 182.0, -347.4, 186.0, -346.4, 185.0, -345.5, 185.8, -321.9, 209.9, -322.8, 210.8, -318.3, 215.1, -317.2, 213.9, -315.2, 215.9, -312.9, 213.9, -311.1, 215.0, -293.2, 201.2, -283.9, 207.8, -281.2, 204.0, -263.1, 214.7, -229.0, 229.0, -209.9, 210.6, -193.2, 213.6, -191.9, 216.1, -164.7, 220.8, -166.7, 217.9, -165.7, 217.1, -168.5, 213.2, -157.9, 213.6, -146.6, 212.4, -117.5, 207.9, -84.8, 207.5, -84.7, 212.2, -58.6, 212.9, -58.6, 212.1, -57.0, 212.1, -57.0, 207.5, -20.7, 207.3, -20.7, 211.9, 5.3, 212.7, 5.3, 212.1, 6.9, 212.1, 6.9, 207.3, 43.1, 207.3, 43.2, 211.9, 65.3, 211.9, 65.3, 212.6, 69.3, 212.6, 69.2, 211.9, 70.8, 211.9, 70.8, 207.2, 107.0, 207.1, 107.0, 211.8, 129.2, 211.8, 129.3, 212.5, 133.1, 212.6, 133.1, 211.7, 134.7, 211.7, 134.7, 207.0, 170.9, 207.0, 170.9, 211.7, 197.0, 211.7, 198.3, 214.4, 204.5, 216.1, 208.7, 215.0, 213.2, 212.1, 213.1, 206.3, 278.0, 205.9, 282.3, 212.8, 304.2, 212.5, 304.1, 205.4, 358.8, 205.1, 363.8, 212.5, 386.8, 212.3, 386.8, 205.2, 435.3, 205.0, 442.5, 196.5, 431.8, 149.2, 438.1, 147.6, 433.3, 125.8, 427.3, 123.5, 413.9, 69.1, 418.8, 62.2, 418.4, 59.5, 413.9, 41.3, 407.5, 42.7, 405.6, 35.1, 387.0, 58.4, 396.2, 97.5, 387.4, 99.7, 391.3, 116.2, 400.0, 113.8, 400.3, 119.7, 398.9, 123.6, 385.2, 140.8, 381.0, 137.4, 364.0, 158.8, 368.0, 162.0, 356.6, 177.0, 352.4, 180.3, 348.7, 181.8, 345.4, 182.1, 345.5, 174.0, 328.1, 174.0, 328.4, 182.4, 236.0, 182.8, 236.0, 174.1, 218.7, 174.3, 218.7, 182.8, 198.7, 182.8, 142.2, 189.8, -121.7, 190.3, -125.7, 186.4, -128.4, 185.6, -133.8, 186.4, -325.6, -4.7, -324.8, -7.1, -325.1, -11.8, -327.4, -15.4, -333.1, -17.8, -386.8, -140.2, -385.6, -140.8, -409.9, -193.8, -417.8, -190.2, -421.4, -197.8, -422.2, -197.4, -433.3, -221.7, -432.9, -224.7, -433.8, -227.1, -435.8, -228.7, -438.9, -229.0, -441.5, -227.4];
// [ref, x, z]: OSM aeroway=gate nodes (refs M...), MARS pairs within 8 m merged into one position
const GATES = [["M1/M2", -441.5, -227.4], ["M3", -426.3, -188.6], ["M4", -421.8, -160.6], ["M5/M6", -408.7, -144.6], ["M7", -399.5, -110.7], ["M8", -369.8, -57.2], ["M9", -355.1, -24.1], ["M10/M11", -348.2, 53.7], ["M14/15", -328.0, 161.8], ["M16/17", -298.9, 191.6], ["M18", -212.0, 212.3], ["M19", -147.7, 212.5], ["M20", -60.5, 212.8], ["M21", 3.4, 212.7], ["M24", 67.3, 212.6], ["M25", 131.2, 212.5], ["M26/M27", 205.5, 215.9], ["M28", 284.7, 212.8], ["M29", 302.3, 212.6], ["M30", 372.7, 212.4], ["M40", 406.7, 40.0], ["M39/M38", 416.9, 53.7], ["M32/M33", 424.6, 205.2], ["M37/M36", 437.0, 142.6], ["M35/M34", 440.5, 186.2]];
const CURB_NAVD88 = 202.72, APRON_NAVD88 = 198.19;

const APRON = APRON_NAVD88 - CURB_NAVD88; // y of the apron
const Y = (h) => APRON + h; // a height above the apron, as y
const BASE = -10.9; // exterior walls start here (below the landside road)

const shift = (origin) => {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(OHARE_TERMINAL_5_CENTRE[0] - origin[0]) * k, (origin[1] - OHARE_TERMINAL_5_CENTRE[1]) * 111070];
};
const PTS = []; for (let i = 0; i < RING.length; i += 2) PTS.push([RING[i], RING[i + 1]]);

function inside(poly, x, z) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [x1, z1] = poly[i], [x2, z2] = poly[j];
    if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) c = !c;
  }
  return c;
}
function edgeDist(poly, x, z) {
  let best = 1e9;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [x1, z1] = poly[j], [x2, z2] = poly[i], dx = x2 - x1, dz = z2 - z1, L = dx * dx + dz * dz || 1e-9;
    const t = Math.max(0, Math.min(1, ((x - x1) * dx + (z - z1) * dz) / L));
    best = Math.min(best, Math.hypot(x - x1 - t * dx, z - z1 - t * dz));
  }
  return best;
}
const hash = (i) => { let h = Math.imul(i + 0x9e3779b9, 2654435761) >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; return (h >>> 0) / 4294967296; };

// ---- Frames. The frontage: s along it from its southeast end (x -122, z 190) toward the northwest, d into the
// building. The northwest leg's axis A. The pier's ridge line x = 410 + 8 (z - 40) / 150. ----
const U = [-0.7215, -0.6925], N = [-0.6925, 0.7215], F0 = [-122, 190];
const sOf = (x, z) => U[0] * (x - F0[0]) + U[1] * (z - F0[1]);
const dOf = (x, z) => N[0] * (x - F0[0]) + N[1] * (z - F0[1]);
const SD = (s, d) => [F0[0] + s * U[0] + d * N[0], F0[1] + s * U[1] + d * N[1]];
const A = [-0.4002, -0.9164], LEG_C = A[0] * -340 + A[1] * -8;
const xr = (z) => 410 + 8 * (z - 40) / 150;
// half-planes kept where nx x + nz z >= c
const hp = (nx, nz, c) => ({ n: [nx, nz], c });
const X_GE = (v) => hp(1, 0, v), X_LT = (v) => hp(-1, 0, -v), Z_GE = (v) => hp(0, 1, v), Z_LT = (v) => hp(0, -1, -v);
const nF = N[0] * F0[0] + N[1] * F0[1], uF = U[0] * F0[0] + U[1] * F0[1];
const D_GE = (v) => hp(N[0], N[1], v + nF), D_LT = (v) => hp(-N[0], -N[1], -(v + nF));
const S_GE = (v) => hp(U[0], U[1], v + uF), S_LT = (v) => hp(-U[0], -U[1], -(v + uF));
const LEG = hp(A[0], A[1], LEG_C), NOT_LEG = hp(-A[0], -A[1], -LEG_C);
const RIDGE_W = hp(-1, 8 / 150, -(410 - 8 * 40 / 150)), RIDGE_E = hp(1, -8 / 150, 410 - 8 * 40 / 150);
const HH = [NOT_LEG, X_LT(-125)];
const flat = (h) => () => h;
// Each zone: the part of the outline inside its half-planes, extruded to its roof height h(x, z) above the apron
const ZONES = [
  { k: "leg", hp: [LEG], h: flat(8.5), wall: "facade" },
  { k: "bar", hp: [X_GE(-125), X_LT(205)], h: flat(8.7), wall: "facade" },
  { k: "hall-base", hp: [...HH, D_LT(29), S_GE(30), S_LT(260)], h: flat(9.0), wall: "glass" },
  { k: "hall-back", hp: [...HH, D_GE(29), D_LT(36), S_GE(30), S_LT(260)], h: flat(9.5), wall: "facade" },
  { k: "head-nw", hp: [...HH, D_LT(36), S_GE(260)], h: flat(13.5), wall: "facade" },
  { k: "head-se", hp: [...HH, D_LT(36), S_LT(30)], h: flat(13.5), wall: "facade" },
  { k: "head-1", hp: [...HH, D_GE(36), D_LT(64)], h: flat(13.5), wall: "facade" },
  { k: "valley", hp: [...HH, D_GE(64), D_LT(72), S_GE(20), S_LT(270)], h: flat(9.5), wall: "facade" },
  { k: "head-2", hp: [...HH, D_GE(64), D_LT(72), S_LT(20)], h: flat(13.5), wall: "facade" },
  { k: "head-3", hp: [...HH, D_GE(64), D_LT(72), S_GE(270)], h: flat(13.5), wall: "facade" },
  { k: "head-4", hp: [...HH, D_GE(72)], h: flat(13.5), wall: "facade" },
  { k: "exp-bar", hp: [X_GE(205), X_LT(346)], h: flat(11.2), wall: "tan" },
  { k: "exp-end", hp: [X_GE(346), Z_GE(184)], h: flat(11.2), wall: "tan" },
  { k: "exp-corner", hp: [X_GE(346), X_LT(388), Z_LT(184)], h: flat(10.0), wall: "tan", roof: "white" },
  { k: "pier-w", hp: [X_GE(388), Z_LT(184), RIDGE_W], h: (x, z) => 14.5 - 0.30 * (xr(z) - x) + 0.008 * (z - 40), wall: "tan", roof: "white" },
  { k: "pier-e", hp: [X_GE(388), Z_LT(184), RIDGE_E], h: (x, z) => 14.5 - 0.15 * (x - xr(z)) + 0.008 * (z - 40), wall: "tan", roof: "white" },
];
const inZone = (zn, x, z) => zn.hp.every(({ n, c }) => n[0] * x + n[1] * z >= c - 1e-9);
const zoneAt = (x, z) => inside(PTS, x, z) ? ZONES.find((zn) => inZone(zn, x, z)) : null;
function clip(poly, { n, c }) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const fa = n[0] * a[0] + n[1] * a[1] - c, fb = n[0] * b[0] + n[1] * b[1] - c;
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); }
  }
  return out;
}
// The concourse spines: [x0, z0, x1, z1] centrelines, 8 m wide
const SPINES = [[-131, 200.5, 203, 200.5], [-335.9, -3.4, -419.5, -187.5]];
const SPINE_W = 8, SPINE_TOP = 12.0, SPINE_RISE = 1.3, PARAPET = 0.6;
const HALL = { s0: 35, s1: 255, dEdge: 4.0, dGlass: 5.5, dBack: 28.7, slab: 0.9, h: (s) => 22 - 7 * ((s - 145) / 100) ** 2 };

// ---- Canvas textures (each at most 512 px) ----
function canvasTex(THREE, w, h, paint) {
  if (typeof document === "undefined") return null;
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  paint(cv.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
// one tile = 4 m along the wall by 4.5 m up: solid panel, a glazing band from 1.6 to 3.4 m with mullions, panel
const facadePaint = (panel, seam) => (g, w, h) => {
  g.fillStyle = panel; g.fillRect(0, 0, w, h);
  g.fillStyle = "#3e4a55"; g.fillRect(0, h * (1 - 3.4 / 4.5), w, h * 1.8 / 4.5);
  g.fillStyle = seam; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, h * (1 - 3.4 / 4.5), 3, h * 1.8 / 4.5);
  g.fillRect(0, h * (1 - 1.0 / 4.5), w, 2); g.fillRect(0, h * (1 - 4.2 / 4.5), w, 2);
};
// roof membrane: one tile = 12 m square, seams every 3 m (off the tile edge, so untextured faces read plain), a few
// darker patches from a seed
const roofPaint = (g, w, h) => {
  g.fillStyle = "#e4e6e6"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(90,95,98,${0.04 + 0.05 * hash(i)})`; g.fillRect(hash(i + 10) * w * 0.8, hash(i + 20) * h * 0.8, w * 0.25, h * 0.2); }
  g.fillStyle = "rgba(120,125,128,0.35)";
  for (let i = 0; i < 4; i++) { g.fillRect((i + 0.5) * w / 4, 0, 2, h); g.fillRect(0, (i + 0.5) * h / 4, w, 1); }
};
// curtain wall: one tile = 6 m by 6 m, mullions 1.5 m apart, transoms 3 m
const glassPaint = (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#6f8494"); gr.addColorStop(1, "#4a5b68");
  g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = "#c9d0d4";
  for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, 0, 3, h);
  for (let j = 0; j < 2; j++) g.fillRect(0, j * h / 2, w, 3);
};

export function buildOhareTerminal5({ THREE, origin = OHARE_TERMINAL_5_CENTRE, jetBridges = true, rooftopUnits = true } = {}) {
  const std = (name, o) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.7, metalness: 0.05, ...o }); m.name = name; return m; };
  const roofTex = canvasTex(THREE, 256, 256, roofPaint);
  const M = {
    roof: std("t5-roof", { color: 0xbcc0c2, roughness: 0.85, map: roofTex }),
    white: std("t5-roof-white", { color: 0xffffff, roughness: 0.6, map: roofTex }),
    facade: std("t5-facade", { color: 0xffffff, map: canvasTex(THREE, 256, 256, facadePaint("#d9dcdc", "#9aa3a8")) }),
    tan: std("t5-facade-tan", { color: 0xffffff, map: canvasTex(THREE, 256, 256, facadePaint("#c9b48f", "#8f826a")) }),
    glass: std("t5-glass", { color: 0xffffff, roughness: 0.5, metalness: 0.2, map: canvasTex(THREE, 256, 256, glassPaint) }),
    skylight: std("t5-skylight", { color: 0x9fb3bf, roughness: 0.5, metalness: 0.2 }),
    metal: std("t5-metal", { color: 0xd6dadb, roughness: 0.6, metalness: 0.15 }),
    bridge: std("t5-jet-bridge", { color: 0xc8ccce, roughness: 0.6, metalness: 0.15 }),
    bridgeDark: std("t5-jet-bridge-dark", { color: 0x464c52, roughness: 0.7, metalness: 0.1 }),
    unit: std("t5-rooftop-unit", { color: 0x9ca2a5, roughness: 0.75, metalness: 0.1 }),
  };
  const B = {}; // material key -> { p: [], uv: [] }
  const buf = (k) => (B[k] ||= { p: [], uv: [] });
  const tri = (k, a, b, c, ua = [0, 0], ub = [0, 0], uc = [0, 0]) => { const o = buf(k); o.p.push(...a, ...b, ...c); o.uv.push(...ua, ...ub, ...uc); };
  const UP = [0, 1, 0];
  const quad = (k, a, b, c, d, uv, hint) => { // a b c d counter-clockwise seen from the front, or turned to face hint
    let [ua, ub, uc, ud] = uv || [[0, 0], [0, 0], [0, 0], [0, 0]];
    if (hint) {
      const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { [b, d] = [d, b]; [ub, ud] = [ud, ub]; }
    }
    tri(k, a, b, c, ua, ub, uc); tri(k, a, c, d, ua, uc, ud);
  };
  // a vertical wall from (ax, az) to (bx, bz), outward normal (ox, oz); bottoms and tops as y; tile tw x th m
  const wall = (k, ax, az, bx, bz, ox, oz, ya0, yb0, ya1, yb1, tw = 4, th = 4.5) => {
    if (Math.max(ya1 - ya0, yb1 - yb0) < 0.01) return;
    const ex = bx - ax, ez = bz - az;
    if (-ez * ox + ex * oz < 0) { [ax, bx] = [bx, ax]; [az, bz] = [bz, az]; [ya0, yb0] = [yb0, ya0]; [ya1, yb1] = [yb1, ya1]; }
    const L = Math.hypot(ex, ez) / tw, v = (y) => (y - APRON) / th;
    quad(k, [ax, ya0, az], [bx, yb0, bz], [bx, yb1, bz], [ax, ya1, az], [[0, v(ya0)], [L, v(yb0)], [L, v(yb1)], [0, v(ya1)]]);
  };
  // an up-facing (or down-facing) polygon at heights y(x, z)
  const cap = (k, poly, yf, up = true) => {
    const ids = THREE.ShapeUtils.triangulateShape(poly.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const [i, j, l] of ids) {
      const a = poly[i], b = poly[j], c = poly[l];
      const ny = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]);
      const P = (q) => [q[0], yf(q[0], q[1]), q[1]];
      const T = (q) => [q[0] / 12, q[1] / 12]; // roof membrane tile 12 m
      if ((ny > 0) === up) tri(k, P(a), P(b), P(c), T(a), T(b), T(c)); else tri(k, P(a), P(c), P(b), T(a), T(c), T(b));
    }
  };

  // ---- The zones: roofs, outer walls, and the steps between zones ----
  const polys = {};
  for (const zn of ZONES) {
    let P = PTS.slice();
    for (const h of zn.hp) { P = clip(P, h); if (P.length < 3) break; }
    if (P.length < 3) continue;
    P = P.filter((p, i) => Math.hypot(p[0] - P[(i + 1) % P.length][0], p[1] - P[(i + 1) % P.length][1]) > 0.02);
    polys[zn.k] = P;
    const yf = (x, z) => Y(zn.h(x, z));
    cap(zn.roof || "roof", P, yf);
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], ex = b[0] - a[0], ez = b[1] - a[1], L = Math.hypot(ex, ez);
      if (L < 0.02) continue;
      const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
      let ox = ez / L, oz = -ex / L;
      if (inside(P, mx + ox * 0.05, mz + oz * 0.05)) { ox = -ox; oz = -oz; }
      const cut = zn.hp.some(({ n, c }) => Math.abs(n[0] * a[0] + n[1] * a[1] - c) < 1e-6 && Math.abs(n[0] * b[0] + n[1] * b[1] - c) < 1e-6);
      const ya = yf(a[0], a[1]), yb = yf(b[0], b[1]);
      if (cut) {
        if (!inside(PTS, mx, mz)) continue; // a clipping bridge outside the outline
        const nb = zoneAt(mx + ox * 0.4, mz + oz * 0.4);
        if (!nb) continue;
        const na = Y(nb.h(a[0], a[1])), nbb = Y(nb.h(b[0], b[1]));
        if (ya > na + 0.01 || yb > nbb + 0.01) wall(zn.wall === "glass" ? "facade" : zn.wall, a[0], a[1], b[0], b[1], ox, oz, Math.min(na, ya), Math.min(nbb, yb), ya, yb);
      } else if (zn.wall === "glass") wall("glass", a[0], a[1], b[0], b[1], ox, oz, BASE, BASE, ya, yb, 6, 6);
      else wall(zn.wall, a[0], a[1], b[0], b[1], ox, oz, BASE, BASE, ya + PARAPET, yb + PARAPET); // the outer face runs up as the parapet
    }
  }

  // ---- The concourse spines: clerestory glass, a glazed barrel vault, metal end caps ----
  for (const [x0, z0, x1, z1] of SPINES) {
    const L = Math.hypot(x1 - x0, z1 - z0), tx = (x1 - x0) / L, tz = (z1 - z0) / L, nx = -tz, nz = tx, hw = SPINE_W / 2;
    const zb = zoneAt(x0 + tx * 20, z0 + tz * 20), yb = Y(zb.h(0, 0)) - 0.3, yt = Y(SPINE_TOP);
    const P = (u, v, y) => [x0 + tx * u + nx * v, y, z0 + tz * u + nz * v];
    for (const sg of [1, -1]) wall("glass", ...[P(0, sg * hw, 0), P(L, sg * hw, 0)].flatMap((p) => [p[0], p[2]]), nx * sg, nz * sg, yb, yb, yt, yt, 6, 6);
    const K = 8, arc = [];
    for (let i = 0; i <= K; i++) { const a = Math.PI * (0.5 - i / K) * 0.9; arc.push([hw * Math.sin(a) / Math.sin(Math.PI * 0.45), yt + SPINE_RISE * (Math.cos(a) - Math.cos(Math.PI * 0.45)) / (1 - Math.cos(Math.PI * 0.45))]); }
    for (let i = 0; i < K; i++) {
      const [va, ya] = arc[i], [vb, yb2] = arc[i + 1];
      quad("skylight", P(0, va, ya), P(L, va, ya), P(L, vb, yb2), P(0, vb, yb2), null, UP);
    }
    for (const [u, sg] of [[0, -1], [L, 1]]) {
      wall("metal", ...[P(u, -hw, 0), P(u, hw, 0)].flatMap((p) => [p[0], p[2]]), tx * sg, tz * sg, yb, yb, yt, yt);
      for (let i = 0; i < K; i++) {
        const a = P(u, arc[i][0], arc[i][1]), b = P(u, arc[i + 1][0], arc[i + 1][1]), c = P(u, 0, yt);
        const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), 0, (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])];
        if (cr[0] * tx * sg + cr[2] * tz * sg >= 0) tri("metal", a, b, c); else tri("metal", a, c, b);
      }
    }
  }

  // ---- The departures hall: a slab roof rising along its length, glass walls, two skylight strips ----
  {
    const { s0, s1, dEdge, dGlass, dBack, slab } = HALL, n = 20, yb = Y(9.0) - 0.3;
    const at = (s, d, y) => { const [x, z] = SD(s, d); return [x, y, z]; };
    for (let i = 0; i < n; i++) {
      const sa = s0 + (s1 - s0) * i / n, sb = s0 + (s1 - s0) * (i + 1) / n, ya = Y(HALL.h(sa)), yb2 = Y(HALL.h(sb));
      // roof top (normal up), underside (down), front and back fascias
      quad("roof", at(sa, dEdge, ya), at(sa, dBack, ya), at(sb, dBack, yb2), at(sb, dEdge, yb2), null, UP);
      quad("metal", at(sa, dEdge, ya - slab), at(sb, dEdge, yb2 - slab), at(sb, dBack, yb2 - slab), at(sa, dBack, ya - slab), null, [0, -1, 0]);
      const [fax, faz] = SD(sa, dEdge), [fbx, fbz] = SD(sb, dEdge), [bax, baz] = SD(sa, dBack), [bbx, bbz] = SD(sb, dBack);
      wall("metal", fax, faz, fbx, fbz, -N[0], -N[1], ya - slab, yb2 - slab, ya, yb2);
      wall("metal", bax, baz, bbx, bbz, N[0], N[1], ya - slab, yb2 - slab, ya, yb2);
      const [gax, gaz] = SD(sa, dGlass), [gbx, gbz] = SD(sb, dGlass);
      wall("glass", gax, gaz, gbx, gbz, -N[0], -N[1], yb, yb, ya - slab, yb2 - slab, 6, 6);
      wall("glass", bax, baz, bbx, bbz, N[0], N[1], yb, yb, ya - slab, yb2 - slab, 6, 6);
      // skylight strips, 0.45 m proud, sunk 0.2 m into the roof, stopping 0.4 m short of the hall's ends
      const ka = Math.max(sa, s0 + 0.4), kb = Math.min(sb, s1 - 0.4), ka_y = Y(HALL.h(ka)), kb_y = Y(HALL.h(kb));
      for (const [d0, d1] of [[11, 14], [19, 22]]) {
        quad("skylight", at(ka, d0, ka_y + 0.45), at(ka, d1, ka_y + 0.45), at(kb, d1, kb_y + 0.45), at(kb, d0, kb_y + 0.45), null, UP);
        const [p0x, p0z] = SD(ka, d0), [q0x, q0z] = SD(kb, d0), [p1x, p1z] = SD(ka, d1), [q1x, q1z] = SD(kb, d1);
        wall("skylight", p0x, p0z, q0x, q0z, -N[0], -N[1], ka_y - 0.2, kb_y - 0.2, ka_y + 0.45, kb_y + 0.45);
        wall("skylight", p1x, p1z, q1x, q1z, N[0], N[1], ka_y - 0.2, kb_y - 0.2, ka_y + 0.45, kb_y + 0.45);
      }
    }
    for (const [s, sg] of [[s0, -1], [s1, 1]]) {
      const y = Y(HALL.h(s)), [ex, ez] = SD(s, dEdge), [gx, gz] = SD(s, dGlass), [bx, bz] = SD(s, dBack);
      wall("metal", ex, ez, bx, bz, U[0] * sg, U[1] * sg, y - slab, y - slab, y, y);
      wall("glass", gx, gz, bx, bz, U[0] * sg, U[1] * sg, yb, yb, y - slab, y - slab, 6, 6);
      const sk = s - sg * 0.4, yk = Y(HALL.h(sk));
      for (const [d0, d1] of [[11, 14], [19, 22]]) { const [ax, az] = SD(sk, d0), [cx, cz] = SD(sk, d1); wall("skylight", ax, az, cx, cz, U[0] * sg, U[1] * sg, yk - 0.2, yk - 0.2, yk + 0.45, yk + 0.45); }
    }
  }

  // ---- The valley's ridge skylight (assumed glazed), kept inside the outline ----
  if (polys.valley) {
    const ss = polys.valley.map(([x, z]) => sOf(x, z));
    let sa = Math.min(...ss) + 4, sb = Math.max(...ss) - 4;
    const ok = (s) => [65.5, 70.5].every((d) => { const [x, z] = SD(s, d); return inside(PTS, x, z) && edgeDist(PTS, x, z) > 1; });
    while (sa < sb && !ok(sa)) sa += 1;
    while (sb > sa && !ok(sb)) sb -= 1;
    if (sb - sa > 10) {
      const y0 = Y(9.5) - 0.2, y1 = Y(9.5) + 1.4, at = (s, d, y) => { const [x, z] = SD(s, d); return [x, y, z]; };
      quad("skylight", at(sa, 65.5, y0), at(sa, 68, y1), at(sb, 68, y1), at(sb, 65.5, y0), null, UP);
      quad("skylight", at(sa, 68, y1), at(sa, 70.5, y0), at(sb, 70.5, y0), at(sb, 68, y1), null, UP);
      for (const [s, sg] of [[sa, -1], [sb, 1]]) { // end gables, facing out along the frontage
        const a = at(s, 65.5, y0), b = at(s, 70.5, y0), c = at(s, 68, y1);
        const cx = (b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), cz = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        if ((cx * U[0] + cz * U[1]) * sg >= 0) tri("metal", a, b, c); else tri("metal", a, c, b);
      }
    }
  }

  const group = new THREE.Group(); group.name = "ohare-terminal-5";
  const inner = new THREE.Group(); group.add(inner);
  const counts = { triangles: 0, instances: 0, materials: 0 };
  const used = new Set();
  for (const [k, o] of Object.entries(B)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(o.uv, 2));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, M[k]); mesh.name = "t5-" + k; inner.add(mesh);
    counts.triangles += o.p.length / 9; used.add(k);
  }
  const addInst = (name, geom, mat, mats) => {
    if (!mats.length) return;
    const im = new THREE.InstancedMesh(geom, M[mat], mats.length); im.name = name;
    mats.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere?.();
    inner.add(im); used.add(mat);
    counts.triangles += mats.length * (geom.index ? geom.index.count : geom.attributes.position.count) / 3; counts.instances += mats.length;
  };
  const merge = (list) => { // concatenate non-indexed geometries (position, normal)
    const ps = [], ns = [];
    for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0; ps.push(...g.attributes.position.array); ns.push(...g.attributes.normal.array); }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(ps, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(ns, 3));
    return g;
  };
  const box = (sx, sy, sz, x, y, z) => new THREE.BoxGeometry(sx, sy, sz).translate(x, y, z);

  // ---- Jet bridges: one per gate position, parked parallel to the wall (local x along the wall, z out of it) ----
  if (jetBridges) {
    const body = merge([
      new THREE.CylinderGeometry(2.2, 2.2, 3.4, 14).translate(0, Y(5.3), 0),
      box(20.5, 3.0, 2.8, 1.8 + 10.25, Y(5.4), 0),
      box(3.5, 3.4, 3.4, 23.75, Y(5.4), 0),
    ]);
    const dark = merge([
      new THREE.CylinderGeometry(0.45, 0.45, 3.7, 8).translate(0, Y(1.85), 0),
      box(0.5, 4.0, 0.5, 17, Y(2.0), 1.0), box(0.5, 4.0, 0.5, 17, Y(2.0), -1.0),
      box(1.2, 0.8, 3.0, 17, Y(0.4), 0),
      box(0.46, 1.2, 3.52, 25.33, Y(6.0), 0),
    ]);
    const mats = bridgePlacements(THREE).map(({ m }) => m);
    addInst("t5-jet-bridges", body, "bridge", mats);
    addInst("t5-jet-bridge-legs", dark, "bridgeDark", mats);
  }

  // ---- The hall's curtain wall: vertical mullion fins every 1.5 m, 0.45 m deep, stopping 5 cm short of the glass ----
  {
    const { s0, s1, dGlass, slab } = HALL, mats = [], q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-U[1], U[0]));
    const y0 = Y(9.0) - 0.1;
    for (let s = s0 + 0.75; s < s1 - 0.5; s += 1.5) {
      const y1 = Y(HALL.h(s)) - slab - 0.05, [x, z] = SD(s, dGlass - 0.05 - 0.225);
      mats.push(new THREE.Matrix4().compose(new THREE.Vector3(x, (y0 + y1) / 2, z), q, new THREE.Vector3(0.12, y1 - y0, 0.45)));
    }
    addInst("t5-hall-mullions", new THREE.BoxGeometry(1, 1, 1), "metal", mats);
  }

  // ---- Rooftop units on the flat roofs (not on the hall, the valley, the spines or the pier) ----
  if (rooftopUnits) {
    const skip = new Set(["hall-base", "hall-back", "valley", "exp-corner", "pier-w", "pier-e"]);
    const nearSpine = (x, z) => SPINES.some(([x0, z0, x1, z1]) => {
      const dx = x1 - x0, dz = z1 - z0, L = dx * dx + dz * dz, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / L));
      return Math.hypot(x - x0 - t * dx, z - z0 - t * dz) < 6.5;
    });
    const mats = [], q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
    let i = 0;
    for (let x = -450; x <= 450; x += 13) for (let z = -240; z <= 240; z += 11) {
      i++;
      const jx = x + (hash(i * 3) - 0.5) * 6, jz = z + (hash(i * 3 + 1) - 0.5) * 5;
      if (hash(i * 3 + 2) > 0.42) continue;
      const zn = zoneAt(jx, jz);
      if (!zn || skip.has(zn.k) || nearSpine(jx, jz) || edgeDist(PTS, jx, jz) < 4) continue;
      const w = 2.4 + hash(i * 7) * 3.2, d = 1.8 + hash(i * 7 + 1) * 1.8, h = 1.3 + hash(i * 7 + 2) * 0.9;
      const ang = zn.k === "leg" ? Math.atan2(-A[1], A[0]) : zn.k.startsWith("head") ? Math.atan2(-U[1], U[0]) : 0;
      q.setFromAxisAngle(up, ang);
      mats.push(new THREE.Matrix4().compose(new THREE.Vector3(jx, Y(zn.h(jx, jz)) - 0.15 + h / 2, jz), q, new THREE.Vector3(w, h, d)));
    }
    addInst("t5-rooftop-units", new THREE.BoxGeometry(1, 1, 1), "unit", mats);
  }

  counts.materials = used.size;
  const [ox, oz] = shift(origin);
  /*
   * The Development Map's ground is y = 0, and the apron sits below the departures deck (y = APRON), so the model is
   * lifted to put the apron on the map's ground.
   */
  inner.position.set(ox, -APRON, oz);
  group.userData.counts = counts;
  return group;
}

// Each gate position's bridge: the nearest wall of 3 m or more, out from it, parked along it in the direction that
// keeps the tunnel clear of the building. Returns [{ ref, m (Matrix4), rect [[x, z] x4] }].
function bridgePlacements(THREE) {
  const out = [], fars = [];
  GATES.forEach(([ref, gx, gz], gi) => {
    let best = null;
    for (let i = 0, j = PTS.length - 1; i < PTS.length; j = i++) {
      const [x1, z1] = PTS[j], [x2, z2] = PTS[i], dx = x2 - x1, dz = z2 - z1, L = Math.hypot(dx, dz);
      if (L < 3) continue;
      const t = Math.max(0, Math.min(1, ((gx - x1) * dx + (gz - z1) * dz) / (L * L))), fx = x1 + t * dx, fz = z1 + t * dz, dd = Math.hypot(gx - fx, gz - fz);
      if (!best || dd < best.dd) best = { dd, fx, fz, tx: dx / L, tz: dz / L };
    }
    let { fx, fz, tx, tz } = best, nx = tz, nz = -tx;
    if (inside(PTS, fx + nx * 3, fz + nz * 3)) { nx = -nx; nz = -nz; }
    const score = (sg) => {
      let s = 0;
      for (const u of [4, 10, 16, 22, 26]) { const x = fx + nx * 2.8 + tx * sg * u, z = fz + nz * 2.8 + tz * sg * u; if (!inside(PTS, x, z) && edgeDist(PTS, x, z) > 1.6) s += 1; }
      const x = fx + nx * 2.8 + tx * sg * 25, z = fz + nz * 2.8 + tz * sg * 25;
      if (fars.some(([a, b]) => Math.hypot(a - x, b - z) < 12)) s -= 3;
      return s + (gi % 2 ? 0.1 * sg : -0.1 * sg);
    };
    const sg = score(1) >= score(-1) ? 1 : -1, dx = tx * sg, dz = tz * sg;
    const cx = fx + nx * 2.8, cz = fz + nz * 2.8;
    fars.push([cx + dx * 25, cz + dz * 25]);
    // basis: x along (dx, dz), y up, z = x cross y = (-dz, 0, dx); the bridge is symmetric about its centreline
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(dx, 0, dz), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-dz, 0, dx));
    m.setPosition(cx, 0, cz);
    const P = (u, v) => [cx + dx * u - dz * v, cz + dz * u + dx * v];
    out.push({ ref, m, rect: [P(-2.4, -2.4), P(25.7, -2.4), P(25.7, 2.4), P(-2.4, 2.4)] });
  });
  return out;
}
// the bridge rectangles without THREE (for the footprints): same placement maths
function bridgeRects() {
  const fake = { Matrix4: class { makeBasis() { return this; } setPosition() { return this; } }, Vector3: class {} };
  return bridgePlacements(fake).map((b) => b.rect);
}

// The terminal's outline (OSM relation 20178000, simplified), one ring of [x, z] local metres round origin: clears the
// city layer's buildings and trees
export function ohareTerminal5Site(origin = OHARE_TERMINAL_5_CENTRE) {
  const [ox, oz] = shift(origin);
  return PTS.map(([x, z]) => [x + ox, z + oz]);
}

// Every building the model draws, for the Development Map's `replaces`: the terminal's outline and (with jetBridges,
// the default) each jet bridge's rectangle. Flat closed rings [x, z, x, z, ...] of local metres round origin, first point
// repeated last, the same form as lakeShore400BuildingFootprints(). x east, z south.
export function ohareTerminal5BuildingFootprints(origin = OHARE_TERMINAL_5_CENTRE, { jetBridges = true } = {}) {
  const [ox, oz] = shift(origin);
  const rings = [PTS, ...(jetBridges ? bridgeRects() : [])];
  return rings.map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}
