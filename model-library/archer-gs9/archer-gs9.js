/*
 * CREATE GS9: the Archer Avenue underpass at the Belt Railway of Chicago (Archer Heights / Garfield Ridge), as
 * proposed: Archer lowered under the two BRC tracks, which stay where they are. Standalone; not in the film.
 *
 * Coordinates: local metres, x east, y up, z south, round ARCHER_GS9_CENTRE. y = 0 is today's street at the ends of
 * the work, 183.51 m NAVD88 (the mean of Knox 183.58 and Kolmar 183.44). Inside, everything is laid out in skewed
 * coordinates: a along Archer (east-north-east), o across it (+ = south), with lines of constant a running due
 * north-south like the tracks, Knox and Kolmar. o is the true square offset from Archer's centreline.
 *
 * MEASURED
 *   - Archer, Knox, Kolmar and the tracks' lines: OpenStreetMap.
 *   - Rails: 2022 LiDAR bare earth, 184.70 m at the crossing (1.2 m above y = 0; today's road humps over the tracks),
 *     and the beds' grade, about 0.0035 up to the south. The land beside them is 0.3 to 0.6 m above y = 0 at +-20 m.
 *   - From CDOT's plans: four 11 ft lanes, 8 ft raised sidewalks, 14'-9" over the road, 11 ft over the sidewalks
 *     (November 12, 2025 deck, pp. 10-11).
 *   - Scaled from p. 19 of the 2018 deck (about +-2 m; the Knox-Kolmar distance is the scale): the outer walls (at the
 *     railroad, o = +-10.1 for |a| < 24, then splaying to +-15.4 at |a| = 92), the sidewalks' inner walls (to
 *     |a| = 66), the bridge's 14.7 m width, the intersections, the driveways and the pump station's place and plan size.
 *   - The neighboring buildings (group "gs9-buildings"; buildings: false leaves them out): footprints from OSM, which are the
 *     City's; roof heights, roof forms and rooftop equipment from the 2022 LiDAR surface (DSM), within about 0.3 m; roof colours
 *     from NAIP. Footprints agree with p. 19's aerial and NAIP to about 1 m; 5259 Archer is shifted 0.8 to 2.2 m east to the LiDAR.
 *     OSM 162165864 south of z = 110 is beyond the LiDAR sample: its height continues.
 * ASSUMED
 *   - Every facade (doors, windows, bays, canopies, materials), wall colours and 0.3 m parapets: restrained, by use. No signs.
 *   - CDOT recommended buying the lots of 5274 (S&L Cartage), 5285 (All Seasons), 5244-5260 (Ducky's) and 5243 (Moran)
 *     in 2018 (p. 30; the 2025 deck, p. 13, shows whole lots only for 5285 and 5244-5260). No drawing shows a building removed,
 *     so all are kept. p. 19's underground detention lies under the west third of 5244-5260: unresolved.
 *   - The corner sidewalks and the verges are trimmed to clear 5301, 5285 and 5244-5260 Archer.
 *   - The bridge: a single span (19.2 m clear, square), 1.85 m from top of rail to low chord (0.19 rail, 0.34 ties and
 *     ballast, 0.12 slab, 1.2 m steel girders), so the low chord is at y = -0.66.
 *   - The profile: low point y = -5.215 (E0 + LOW), 4.496 m under the low chord over the full width of the bridge; 6.5% grades; vertical curves 75.3 m (sag) and 37.6 m (crests), K = 19 ft/%
 *     (30 mph; the sag on comfort, as the underpass would be lit); the grade starts 118 m from the bridge. So Knox and
 *     Kolmar come out about 0.2 m lower than today and the cut is 0.6 m deep where the walls end.
 *   - The wall ends (2018 concept; final design may differ), sidewalk profile, parkway slopes, pump station height,
 *     railings, lamps, the walls' wave (after GS14) and all colours.
 *   - The map has no terrain, so the rise of the land toward the tracks is tapered to nothing outside the model.
 *
 * Every part is ordinary depth-tested, single-sided geometry, so on a flat map the pit's outsides never draw. The ground
 * apron round the cut hides its inside from lines of sight up to 70 degrees off vertical; it runs on
 * under the two buildings north of the cut, so that holds with or without them.
 *
 * Sources: model-library/archer-gs9/archer-gs9.md. 44,711 triangles, 37 materials, 38 meshes, no textures (32,676, 21, 21 without buildings).
 */
export const ARCHER_GS9_CENTRE = [-87.73804, 41.79945];
const FT = 0.3048, UX = 0.979, UZ = -0.2038, VZ = 1.0214, Z0 = 0.16;
const P = (a, o, y) => [UX * a, y, UZ * a + VZ * o + Z0];

// the profile
const LOW = -5.275, G = 0.065, H = 19 * 6.5 * FT / 1, L1 = H;        // H: sag's half length (K 19 x 13% / 2); L1: crest's length (K 19 x 6.5%)
const PVC = -LOW / G + L1 / 2 + H / 2;
export function archerGs9Road(a) {                                   // road, relative to the street at the ends
  const d = Math.abs(a);
  if (d < H) return LOW + G * d * d / (2 * H);
  if (d > PVC) return 0;
  if (d > PVC - L1) return -G * (PVC - d) ** 2 / (2 * L1);
  return LOW + G * (d - H / 2);
}
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v)), lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const E0 = 0.06;                                                     // the paving sits this far above the map
const LOWCHORD = -0.66, RAIL = 1.19, RAILG = 0.0035;
const AK = -103.7, AO = 103.0, HALF = 4.3, R = 4 * 11 * FT / 2, R2 = 9.2, CR = 7, WEND = 92.4, WE = 91.7, END = 150, SIDE = 58;
const BR = [-6.9, 7.8];
const wall = (a) => Math.abs(a) < 24 ? 9.6 : 9.6 + (Math.abs(a) - 24) / (WEND - 24) * 5.3;     // the outer wall's face
const inner = (a) => { const d = Math.abs(a); return d < 24 ? 6.8 : d < 66 ? 6.8 + (d - 24) / 42 * 3.1 : lerp(9.9, 10.3, (d - 66) / 26.4); };
const road = (a) => E0 + archerGs9Road(a);
const raise = (a) => { const d = Math.abs(a); return lerp(1.12, 0.12, smooth((d - 24) / 44)); };
const rise = (a) => 0.5 * clamp(1 - Math.abs(a + 0.5) / 45);         // the land's rise toward the tracks
export const ARCHER_GS9 = { LOWCHORD, R, wall, inner, road, raise, BR, PVC, G, H, L1 };
export function archerGs9Site(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), ox = (ARCHER_GS9_CENTRE[0] - origin[0]) * k, oz = (origin[1] - ARCHER_GS9_CENTRE[1]) * 111070;
  return [[-END, -12], [-92, -16], [-30, -14], [30, -24], [92, -19], [END, -12], [END, 12], [92, 19], [30, 24], [-30, 24], [-92, 19], [-END, 12]]
    .map(([a, o]) => { const p = P(a, o, 0); return [p[0] + ox, p[2] + oz]; });
}

// The buildings: [OSM way, wall, [[roof material, roof, a facade code per edge, x, z, ...]], [rooftop unit: x, z, w, d, top, roof]].
// roof: f flat [h], h hip [eave, ridge], g gable [dir, eave, ridge], p profile [dir, [u, h]...]. Heights are LiDAR's above y = 0. Facade
// codes (assumed): G glazed front (g with a canopy), B overhead doors, C car-wash bays, D dock, W windows, R and H dwellings, - piers, . a shared wall.
const BUILDINGS = [
  [162169418,"bpaint",[["rlight",["f",4.65],"----GB",[-110.1,73.48,-114.21,73.61,-114.34,70.55,-125.14,70.63,-125.68,38.77,-110.77,38.57]]],[[-116.9,44.8,2.0,2.0,5.6,4.7],[-119.2,49.5,3.0,0.5,5.2,4.6],[-118.3,64.7,3.5,0.5,5.4,4.7]]],
  [162169411,"bpaint",[["rdark",["f",3.0],"g---",[-112.83,6.55,-118.16,6.82,-118.14,4.08,-112.81,3.97]]],[]],
  [162165863,"bblock",[["rtan",["h",7.0,9.8],"-.-B",[-72.17,46.62,-71.74,61.5,-90.45,61.5,-90.9,47.25]],["rlight",["p",1,0,[[-95,5.2],[-87.2,5.4],[-79.8,7.6],[-68,4.5]]],"B-B-.-",[-71.07,84.72,-86.9,85.22,-87.53,67.09,-90.27,67.22,-90.45,61.5,-71.74,61.5]]],[]],
  [162169409,"bbrick",[["rdark",["f",4.1],"WWD---DW----",[-29.79,-8.72,-47.78,-4.58,-49.4,-11.75,-41.32,-13.53,-41.62,-14.59,-39.94,-15.04,-39.64,-13.82,-31.57,-15.59,-30.68,-12.08,-29.46,-12.37,-29.17,-10.85,-30.23,-10.71]]],[]],
  [162169410,"bbrick",[["rdark",["p",1,0,[[-27,5.5],[-22.5,6.4],[-19,6.85],[-15.5,6.4],[-10,5.4]]],"WD-.----",[-11.97,-11.04,-24.9,-10.66,-26.05,-44.05,-26.6,-44.03,-26.6,-49.96,-11.69,-50.5,-10.28,-12.55,-12.12,-12.41]],["rlight",["f",6.8],"-.WD",[-32.55,-49.74,-26.6,-49.96,-26.6,-44.03,-32.29,-43.79]]],[[-18.5,-40.3,2.0,5,7.3,6.7],[-17.8,-21.6,2.5,5,7.5,6.7]]],
  [162165864,"bmetal",[["rwhite",["p",1,0,[[-51,8.3],[-46,9.0],[-40,9.7],[-37,10.2],[-33,9.4],[-31,8.8]]],"g..-D",[-46.88,42.22,-31.0,39.31,-31.0,50.0,-50.08,50.0,-50.12,48.59]],["rwhite",["p",1,0,[[-51,7.2],[-46,8.0],[-40,8.6],[-37,9.15],[-33,8.6],[-31,8.2]]],"D..-D-",[-50.0,52.71,-50.08,50.0,-31.0,50.0,-31.0,105.53,-44.74,105.94,-45.92,56.7]],["rwhite",["f",5.4],"D-D-D-.-g---.-g-.---",[-23.44,132.1,-23.6,125.18,-28.07,125.25,-28.19,116.4,-30.51,116.77,-30.95,105.53,-31.0,105.53,-31.0,39.31,-29.2,38.99,-23.73,38.87,-23.73,38.42,-22.96,38.42,-22.96,38.3,-15.81,38.3,-15.81,38.62,-10.79,38.51,-10.79,38.3,-9.46,38.3,-8.7,66.11,-13.23,131.65]],["rdark",["f",4.6],"-.-----g----",[-17.01,36.48,-16.88,38.3,-22.96,38.3,-22.95,36.59,-23.41,36.59,-23.55,35.22,-22.64,35.22,-22.64,35.83,-17.31,35.72,-17.31,35.11,-16.25,35.11,-16.26,36.33]]],[[-15.3,45.3,2.0,3.0,7.0,5.5],[-45.6,47.0,3.0,3.0,10.5,9.2],[-16.1,48.8,1.5,2.5,6.7,5.5],[-15.8,56.9,2.0,2.0,6.8,5.5],[-38.0,61.1,2.5,2.0,9.8,9.0],[-32.7,63.6,1.5,3.0,10.3,9.0],[-35.0,69.6,1.5,2.5,10.2,9.1],[-18.7,69.4,1.0,1.5,6.5,5.5],[-21.1,72.9,2.0,2.5,6.6,5.7],[-20.5,84.4,2.0,4.0,7.0,5.7],[-28.9,85.1,1.5,2.5,8.6,7.9],[-28.9,89.4,1.5,3.0,9.1,8.0],[-14.2,91.0,2.0,4.5,6.7,5.3],[-41.5,101.7,1.5,2.0,9.4,8.3],[-21.7,102.9,1.5,1.5,6.3,5.4]]],
  [162169311,"bblock",[["rdark",["f",3.85],"C-C-.",[38.6,-52.71,29.56,-52.5,29.31,-60.73,38.6,-60.98,38.6,-61.37]],["rdark",["f",3.85],"C.C-",[90.59,-53.91,42.9,-52.81,42.9,-61.26,90.35,-62.3]],["rdark",["f",4.75],"C.C.",[42.9,-52.81,38.6,-52.71,38.61,-63.42,42.87,-63.54]]],[]],
  [162172323,"bpaint",[["rwhite",["f",3.8],"gB.-",[49.4,37.87,71.16,37.39,71.59,61.6,49.77,61.6]],["rwhite",["f",5.0],"-.BB",[51.39,75.28,51.17,61.6,72.99,61.6,73.24,75.56]]],[[60.2,46.0,3.0,4.0,5.5,3.8],[62.1,59.7,1.5,1.5,5.5,4.4],[61.5,63.8,5,2.0,6.1,5.0]]],
  [162168318,"bblock",[["rwhite",["f",5.1],"gB--",[126.21,-77.28,110.69,-76.94,110.36,-94.76,125.73,-95.12]]],[[118.1,-86.1,3.0,1.5,6.2,5.2]]],
  [162169297,"bblock",[["rwhite",["p",1,0,[[111,4.4],[114.5,5.1],[118,5.4],[121,5.1],[123.8,4.5],[131,4.3]]],"--.BG-",[123.8,-10.61,128.26,0.0,129.85,8.0,112.3,8.0,112.05,-10.33,123.77,-10.4]],["rlight",["f",4.1],"B.----",[112.46,19.09,112.3,8.0,129.85,8.0,130.32,10.37,116.93,10.58,117.02,18.97]]],[]],
  [162169273,"bpaint",[["rlight",["p",0.2,0.98,[[-40,4.8],[16,4.6],[40,3.8]]],"-------G-D---",[130.09,-0.44,128.26,0.0,123.8,-10.61,123.78,-11.25,123.93,-11.86,124.17,-12.23,124.79,-12.83,125.0,-12.92,133.24,-14.75,138.09,8.91,131.39,10.39,130.22,3.98,130.98,2.75]]],[]],
  [162169282,"bbrick",[["rlight",["f",3.4],"D.W-",[128.88,-73.11,128.92,-68.3,110.48,-68.3,110.38,-72.65]],["rlight",["f",6.0],"D.W.",[128.92,-68.3,129.14,-44.7,111.0,-44.7,110.48,-68.3]],["rlight",["f",3.8],"GW.D",[129.18,-40.06,111.1,-39.86,111.0,-44.7,129.14,-44.7]]],[[119.8,-66.3,15,2.6,6.25,6.0],[119.8,-60.8,15,2.6,6.25,6.0],[119.8,-51.7,15,6.5,6.25,6.0]]],
  [162169244,"bbrick",[["rbrown",["g",0.978,-0.21,8.2,9.3],"R-R-",[154.86,4.6,146.63,6.22,142.8,-12.71,150.89,-14.33]]],[[148.2,-9.3,1.5,2.5,9.3,8.8],[148.9,-4.6,1.0,2.5,9.4,8.9],[150.0,0.7,2.5,4.5,9.3,8.8]]],
  [162169216,"bbrick",[["rbrown",["g",0.978,-0.21,8.2,9.3],"R-R-",[164.31,2.69,155.78,4.45,151.79,-14.16,160.33,-16.08]]],[[157.5,-10.6,1.5,3.5,9.3,8.8],[158.6,-4.3,1.5,5,9.3,8.8],[159.4,-0.3,1.5,2.0,9.3,8.7]]],
  [162169199,"bbrick",[["rlight",["g",0.978,-0.21,8.2,9.3],"R-R-",[173.3,0.92,165.07,2.54,161.39,-16.08,169.63,-17.69]]],[[166.6,-12.4,2.0,3.5,9.3,8.8],[167.7,-7.4,1.5,5,9.4,8.9],[168.8,-2.4,1.5,3.5,9.3,8.8]]],
  [162169469,"bbrick",[["rlight",["p",0.978,-0.21,[[-158,7.3],[-151.8,8.7],[-146.5,6.4]]],"R---.---",[-146.85,17.45,-156.14,19.36,-159.68,2.11,-159.36,1.2,-161.41,-8.5,-154.43,-8.5,-152.07,3.23,-149.94,2.79]],["rdark",["f",3.2],"-.--",[-155.45,-13.55,-154.43,-8.5,-161.41,-8.5,-162.17,-12.07]]],[[-155.3,4.0,5,5,8.8,8.1],[-150.6,10.7,2.0,2.5,8.2,7.1]]],
  [162169479,"bblock",[["rdark",["f",3.6],"----g",[-162.39,20.85,-162.99,20.99,-166.97,1.3,-160.57,-0.18,-156.45,19.66]]],[[-161.4,9.1,1.5,1.5,4.8,3.5]]],
  [162169509,"bblock",[["rlight",["f",4.9],"--gB-B",[-177.9,85.97,-187.5,87.88,-191.63,68.34,-156.88,61.11,-153.79,76.37,-178.79,81.54]]],[]],
  [162168389,"bblock",[["rlight",["f",6.1],"-..-",[-151.33,-60.16,-146.5,-60.38,-146.5,-51.2,-151.17,-51.2]],["rlight",["f",3.8],"-..-----",[-142.7,-53.7,-142.72,-51.2,-146.5,-51.2,-146.5,-60.38,-142.65,-60.56,-142.66,-59.03,-140.84,-59.18,-140.72,-53.68]],["rwhite",["f",6.2],"-.-.--.-",[-112.84,-36.42,-113.09,-36.2,-150.9,-36.2,-151.17,-51.2,-142.72,-51.2,-142.72,-50.96,-124.92,-51.2,-113.19,-51.2]],["rwhite",["f",4.9],"g--.g",[-116.97,-32.8,-148.21,-26.3,-150.78,-29.68,-150.9,-36.2,-113.09,-36.2]]],[[-141.9,-37.9,2.0,1.5,6.7,6.1],[-144.9,-33.7,3.0,3.0,5.0,4.0]]],
  [162169001,"bbrick",[["rlight",["f",6.8],"H-HH",[-115.11,93.71,-131.54,94.21,-131.8,86.89,-115.21,86.4]]],[[-123.2,90.5,5,4.0,7.8,6.8]]],
  [162169024,"bpaint",[["rbrown",["g",1,0,5.4,7.0],"H-HH",[-113.49,102.42,-131.6,102.74,-131.86,94.82,-113.59,94.49]]],[[-128.8,98.8,4.0,4.5,6.4,5.4],[-116.4,98.8,3.5,4.5,6.5,5.4]]],
  [162168672,"bpaint",[["rdark",["f",4.6],"HH-HH.",[122.6,42.18,113.66,42.42,113.53,39.36,114.45,39.37,114.34,33.12,122.6,32.81]],["rbrown",["g",1,0,6.2,8.8],"H.H-",[131.78,41.93,122.6,42.18,122.6,32.81,131.53,32.48]]],[[118.1,37.3,5,5,5.8,4.3]]],
  [162168916,"bbrick",[["rbrown",["f",5.8],"HHH---",[135.46,59.63,117.96,59.82,117.86,52.05,136.58,51.87,136.56,53.55,135.34,53.54]]],[[126.7,56.0,5,2.5,6.4,5.9]]]
];
// The modeled buildings' footprints, as flat closed rings of local metres around origin: a map can hide its own copies of them
export function archerGs9BuildingFootprints(origin = ARCHER_GS9_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), ox = (ARCHER_GS9_CENTRE[0] - origin[0]) * k, oz = (origin[1] - ARCHER_GS9_CENTRE[1]) * 111070;
  return BUILDINGS.flatMap(([, , parts]) => parts.map(([, , , flat]) => [...flat, flat[0], flat[1]].map((v, i) => v + (i % 2 ? oz : ox))));
}

export function buildArcherGs9({ THREE, origin = ARCHER_GS9_CENTRE, apron = true, buildings = true } = {}) {
  const COL = { road: 0x55585b, white: 0xe8e8e2, yellow: 0xd9a521, curb: 0xb4b2aa, walk: 0xc4c0b6, drive: 0xa9a6a0, grass: 0x7f9163, wall: 0xb0aca2, wave: 0xc9c4b8, coping: 0xa29e95,
    lot: 0x9b9c99, ballast: 0x8d857c, tie: 0x5d5148, rail: 0x6b625c, steel: 0x8e2f2a, metal: 0x6f767b, deck: 0x9c998f, brick: 0xa58f78, roof: 0x7d7f80, door: 0x4b5a63, lamp: 0xf2efe2,
    bbrick: 0x93705f, bblock: 0xc3b69f, bmetal: 0xc8cbc8, bpaint: 0xdad7cd, bbase: 0x9d9a92, bglass: 0x41525d, bframe: 0x5d6468, bdoor: 0x8f989c, bdark: 0x33373a, bawn: 0x566158, bmech: 0xaeb2b3, rdark: 0x5a5a5c, rlight: 0xb4b4b0, rwhite: 0xdfe0dc, rtan: 0xa8957a, rbrown: 0x6e4b3c };
  let bin = {};
  const tri = (m, p, q, r, hint) => {
    const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    if (Math.hypot(...n) < 1e-6) return;
    const flip = n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0;
    (bin[m] ||= []).push(...p, ...(flip ? r : q), ...(flip ? q : r));
  };
  const quad = (m, p, q, r, s, hint) => { tri(m, p, q, r, hint); tri(m, p, r, s, hint); };
  const UP = [0, 1, 0];
  // a surface over stations as and offsets os: f(a, o) -> y
  const grid = (m, as, os, f) => { for (let i = 1; i < as.length; i++) for (let j = 1; j < os.length; j++) {
    const [a, b] = [as[i - 1], as[i]], [c, d] = [os[j - 1], os[j]];
    quad(m, P(a, c, f(a, c)), P(b, c, f(b, c)), P(b, d, f(b, d)), P(a, d, f(a, d)), UP); } };
  const steps = (a, b, s, extra = []) => { const n = Math.max(1, Math.round((b - a) / s)), v = extra.filter((e) => e > a && e < b); for (let i = 0; i <= n; i++) v.push(a + (b - a) * i / n); return [...new Set(v.map((x) => +x.toFixed(3)))].sort((x, y) => x - y); };
  // a box along p -> q (w across, h high, bottom at the points' y)
  const beam = (m, p, q, w, h, w2 = 0, ends = true) => {
    const dx = q[0] - p[0], dz = q[2] - p[2], l = Math.hypot(dx, dz) || 1, nx = -dz / l * w / 2, nz = dx / l * w / 2;
    const c = (o, s, y) => [o[0] + nx * s, o[1] + y, o[2] + nz * s], N = [nx, 0, nz], M = [-nx, 0, -nz];
    quad(m, c(p, -1, h), c(q, -1, h), c(q, 1, h), c(p, 1, h), UP); quad(m, c(p, -1, 0), c(q, -1, 0), c(q, 1, 0), c(p, 1, 0), [0, -1, 0]);
    quad(m, c(p, 1, 0), c(q, 1, 0), c(q, 1, h), c(p, 1, h), N); quad(m, c(p, -1, 0), c(q, -1, 0), c(q, -1, h), c(p, -1, h), M);
    if (ends) { quad(m, c(p, -1, 0), c(p, 1, 0), c(p, 1, h), c(p, -1, h), [-dx, 0, -dz]); quad(m, c(q, -1, 0), c(q, 1, 0), c(q, 1, h), c(q, -1, h), [dx, 0, dz]); }
  };
  const post = (m, p, w, h) => beam(m, [p[0] - w / 2, p[1], p[2]], [p[0] + w / 2, p[1], p[2]], w, h);
  const railing = (path, h, bars) => { for (let i = 0; i < path.length; i++) { post("metal", path[i], 0.07, h); if (i) for (const b of bars) beam("metal", [path[i - 1][0], path[i - 1][1] + b, path[i - 1][2]], [path[i][0], path[i][1] + b, path[i][2]], 0.05, 0.05, 0, false); } };
  const nearest = (a) => (a < 0 ? AK : AO);

  let stations;
  // ---- Archer's road, its lane lines built into the surface -------------------------------------------------------
  {
    const X = [AK - 9.6, AK - 7, AO + 7, AO + 9.6];                  // crosswalks over Archer, outside Knox and Kolmar
    const as = steps(-END, END, 1.5, [...X, AK - HALF, AK + HALF, AO - HALF, AO + HALF, -110.7, 110]); stations = as;
    const L = 11 * FT, w = 0.06;
    for (let i = 1; i < as.length; i++) {
      const a = as[i - 1], b = as[i], m = (a + b) / 2, d = Math.abs(m), f = (x) => road(x), A = [a, b];
      const out = m < AK - HALF || m > AO + HALF, box = Math.abs(m - AK) < HALF || Math.abs(m - AO) < HALF, W = out || box ? R2 : R;
      if ((m > X[0] && m < X[1]) || (m > X[2] && m < X[3])) { for (let o = -W; o < W - 0.01; o += W / 15) grid(Math.round((o + W) / (W / 15)) % 2 ? "white" : "road", A, [o, o + W / 15], f); continue; }
      if (box) { grid("road", A, [-W, 0, W], f); continue; }
      const dash = Math.floor((m + 300) / 3) % 4 === 0;
      const os = [-W, -L - w, -L + w, -0.2, -0.08, 0.08, 0.2, L - w, L + w, W], mt = ["road", dash ? "white" : "road", "road", "yellow", "road", "yellow", "road", dash ? "white" : "road", "road"];
      for (let j = 0; j < mt.length; j++) grid(mt[j], A, [os[j], os[j + 1]], f);
    }
  }
  // ---- inside the walls: curb, parkway, the sidewalk's wall and lip, sidewalk, outer wall ------------------------
  const lipH = (a) => 0.15 * clamp((70 - Math.abs(a)) / 4), LIP = 0.26, WT = 0.5, PARA = 0.5;
  const ground = (a) => E0 + rise(a);
  const top = (a) => ground(a) + PARA;
  const st = steps(-WEND, WE, 1.4, [-66, -24, BR[0], BR[1], 24, 66, -70, 70]);
  for (const s of [-1, 1]) {
    const sec = (a) => {
      const r = road(a), I = inner(a), walk = r + raise(a), l = lipH(a), W = wall(a);
      const S = Math.abs(a) < 66 ? W : lerp(W, I + LIP + 8 * FT + 0.05, smooth((Math.abs(a) - 66) / 6));
      const base = Math.min(walk, r + 0.12 + 0.3 * (raise(a) - 0.12) * clamp((I - R) / 1.5));
      return [[R, r], [R, r + 0.12], [Math.min(R + 0.15, (R + I) / 2), r + 0.12], [I, base], [I, walk + l], [I + LIP, walk + l], [I + LIP, walk], [S, walk], [W, Math.max(walk, walk + (W - S) * 0.12)], [W, (a > BR[0] - 0.01 && a < BR[1] + 0.01) ? LOWCHORD : top(a)]];
    };
    const mats = ["curb", "curb", "grass", "wall", "coping", "wall", "walk", "grass", "wall"];
    const hint = [[0, 0, -s], UP, [0, 1, -s * 0.01], [0, 0, -s], UP, [0, 0, s], UP, UP, [0, 0, -s]];
    for (let i = 1; i < st.length; i++) {
      const a = st[i - 1], b = st[i], p = sec(a), q = sec(b);
      if (a >= BR[0] - 0.01 && b <= BR[1] + 0.01) { /* under the bridge: to the beam seat */ } else { if (Math.abs(a - BR[1]) < 0.01) p[9][1] = top(a); if (Math.abs(b - BR[0]) < 0.01) q[9][1] = top(b); }
      for (let j = 0; j < mats.length; j++) {
        const m = mats[j] === "grass" && Math.abs(a + b) < 48 && j === 2 ? "curb" : mats[j];
        quad(m, P(a, s * p[j][0], p[j][1]), P(b, s * q[j][0], q[j][1]), P(b, s * q[j + 1][0], q[j + 1][1]), P(a, s * p[j + 1][0], p[j + 1][1]), hint[j]);
      }
      if (a >= BR[0] - 0.01 && b <= BR[1] + 0.01) continue;
      // coping and the parapet's back, down to the ground beside it
      const c = (x, o, y) => P(x, s * o, y);
      quad("coping", c(a, wall(a), top(a)), c(b, wall(b), top(b)), c(b, wall(b) + WT, top(b)), c(a, wall(a) + WT, top(a)), UP);
      quad("wall", c(a, wall(a) + WT, top(a)), c(b, wall(b) + WT, top(b)), c(b, wall(b) + WT, 0), c(a, wall(a) + WT, 0), [0, 0, s]);
      // the wave, after GS14's walls: a paler band and one under it, where the wall is tall enough
      for (const [f0, w0, per] of [[0.60, 0.32, 13], [0.42, 0.16, 13]]) {
        const y = (x) => { const lo = road(x) + raise(x), hi = top(x); return lo + (hi - lo) * f0 + 0.3 * Math.sin(x * 2 * Math.PI / per) * clamp((hi - lo - 1.3) / 2); };
        if (top(a) - road(a) - raise(a) < 1.6 || top(b) - road(b) - raise(b) < 1.6) continue;
        quad("wave", c(a, wall(a) - 0.04, y(a)), c(b, wall(b) - 0.04, y(b)), c(b, wall(b) - 0.04, y(b) + w0), c(a, wall(a) - 0.04, y(a) + w0), [0, 0, -s]);
      }
    }
    // the parapet's ends, at the bridge (they stop against it) and at the outer ends
    for (const e of [-1, 1]) { const a = e < 0 ? -WEND : WE, t = top(a), c = (o, y) => P(a, s * o, y); quad("wall", c(wall(a), road(a)), c(wall(a) + WT, road(a) + 0.2), c(wall(a) + WT, t), c(wall(a), t), [e, 0, 0]); }
    // railings: on the sidewalk's wall, and on the parapet
    const path = (from, to, f) => steps(from, to, 2.4).map(f);
    railing(path(-69, 69, (a) => P(a, s * (inner(a) + LIP / 2), road(a) + raise(a) + lipH(a) - 0.01)), 1.07, [0.35, 0.68, 1.02]);
    for (const [x, y] of [[-WEND, BR[0] - 0.4], [BR[1] + 0.4, WE]]) railing(path(x, y, (a) => P(a, s * (wall(a) + WT / 2), top(a) - 0.01)), 0.62, [0.28, 0.57]);
    // lamps, on the sidewalk's wall
    for (const a of [-84, -60, -36, 36, 60, 84]) {
      const I = inner(a), b = P(a, s * (Math.abs(a) > 70 ? I - 0.6 : I + LIP / 2), road(a) + (Math.abs(a) > 70 ? 0.12 : raise(a) + lipH(a) - 0.02)); post("metal", b, 0.18, 8.5);
      const e = P(a, s * (I - 2.6), b[1] + 8.4), t = [b[0], b[1] + 8.4, b[2]]; beam("metal", t, e, 0.1, 0.1); beam("lamp", [e[0] - 0.12, e[1] - 0.06, e[2]], [e[0] + 0.5 * (b[0] - e[0]) * 0.4, e[1] - 0.06, e[2] + 0.2 * (b[2] - e[2])], 0.28, 0.06);
    }
  }
  // ---- the intersections: side street, corners, parkways and sidewalks, back to today's grade --------------------
  const fade = (o) => 1 - smooth((Math.abs(o) - 14) / 31);
  for (const ac of [AK, AO]) for (const s of [-1, 1]) {
    const inw = ac < 0 ? 1 : -1;                                      // which way the bridge is
    const base = (a, o) => { const t = smooth((Math.abs(o) - 14) / 6); return E0 + lerp(archerGs9Road(a), archerGs9Road(ac), t) * fade(o); };
    const oc = (v) => s * v, side = (m, u0, u1, d0, d1, f) => { const as = u0 === u1 ? [u0] : steps(Math.min(u0, u1), Math.max(u0, u1), 2); grid(m, as, steps(Math.min(d0, d1), Math.max(d0, d1), 2).map(oc).sort((x, y) => x - y), f); };
    // the road, with a crosswalk and a centre line
    for (let x = -HALF; x < HALF - 0.01; x += HALF / 5) { grid("road", [ac + x, ac + x + HALF / 5], [oc(R2), oc(R2 + 2)].sort((p, q) => p - q), base); grid(Math.round((x + HALF) / (HALF / 5)) % 2 ? "road" : "white", [ac + x, ac + x + HALF / 5], [oc(R2 + 2), oc(R2 + 4.6)].sort((p, q) => p - q), base); }
    const d0 = R2 + 4.6; side("road", ac - HALF, ac - 0.07, d0, SIDE, base); side("road", ac + 0.07, ac + HALF, d0, SIDE, base);
    const os = steps(d0, SIDE, 2); for (let i = 1; i < os.length; i++) grid(i % 4 === 1 ? "yellow" : "road", [ac - 0.07, ac + 0.07], [oc(os[i - 1]), oc(os[i])].sort((p, q) => p - q), base);
    for (const e of [-1, 1]) {
      const R0 = e === inw ? R : R2, cx = ac + e * HALF, K = 12, O = [cx + e * CR, R0 + CR];
      const arc = (i) => { const t = i / K * Math.PI / 2; return [O[0] - e * CR * Math.sin(t), O[1] - CR * Math.cos(t)]; };
      const pt = ([a, o], h) => P(a, oc(o), base(a, oc(o)) + h);
      const C = [cx, R0];
      // the road in the corner: its edge along Archer takes Archer's own stations, so no crack shows between them
      const run = [...new Set([C[0], arc(0)[0], ...stations])].filter((v) => v >= Math.min(C[0], arc(0)[0]) - 1e-6 && v <= Math.max(C[0], arc(0)[0]) + 1e-6).sort((x, y) => x - y);
      for (let i = 1; i < run.length; i++) tri("road", pt([run[i - 1], R0], 0), pt([run[i], R0], 0), pt(arc(1), 0), UP);
      for (let i = 0; i < K; i++) {
        if (i) tri("road", pt(C, 0), pt(arc(i), 0), pt(arc(i + 1), 0), UP);
        const p = arc(i), q = arc(i + 1), mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        quad("curb", pt(p, 0), pt(q, 0), pt(q, 0.12), pt(p, 0.12), [mid[0] - O[0], 0, oc(mid[1] - O[1]) * 0.9 - 0.2 * (mid[0] - O[0])]);
        // the corner: a ring of curb, then walk to the corner's far point
        // (outside the walls the corner's walk ends at the two sidewalks' backs, the ROW lines: buildings stand there)
        const lim = (v) => { if (e === inw) return 1; const u = e * (v[0] - cx), U1 = 4.1, O1 = R2 + 2.8; return clamp(Math.min(1, Math.max(u >= U1 ? 0 : (U1 - u) / (CR - u), v[1] >= O1 ? 0 : (O1 - v[1]) / (O[1] - v[1])))); };
        const k = (v, t) => { const l = t * lim(v); return [lerp(v[0], O[0], l), lerp(v[1], O[1], l)]; };
        quad("curb", pt(p, 0.12), pt(q, 0.12), pt(k(q, 0.03), 0.12), pt(k(p, 0.03), 0.12), UP);
        for (const [t0, t1] of [[0.03, 0.35], [0.35, 0.68]]) quad("walk", pt(k(p, t0), 0.12), pt(k(q, t0), 0.12), pt(k(q, t1), 0.12), pt(k(p, t1), 0.12), UP);
        quad("walk", pt(k(p, 0.68), 0.12), pt(k(q, 0.68), 0.12), pt(k(q, 1), 0.12), pt(k(p, 1), 0.12), UP);
      }
      // along the side street: curb, parkway, sidewalk, then a verge up to the land (p. 19's driveways in "drive")
      const from = R0 + CR, drives = ac === AK ? (e < 0 ? (s < 0 ? [[51, 55]] : [[50, 54]]) : []) : (e > 0 ? (s < 0 ? [[33, 38], [49, 53]] : [[17, 21], [27, 31], [50, 54]]) : (s < 0 ? [[22, 27]] : [[28, 33]]));
      const brk = [...new Set([from, SIDE, ...steps(from, SIDE, 2), ...drives.flat()])].filter((v) => v >= from && v <= SIDE).sort((p, q) => p - q);
      const outY = (a, o) => lerp(base(a, o) + 0.12, E0, clamp((Math.abs(o) - from) / 1.7));
      for (let i = 1; i < brk.length; i++) {                         // (the outer verge is narrow: buildings stand just behind)
        const O2 = [oc(brk[i - 1]), oc(brk[i])].sort((p, q) => p - q), dm = (brk[i - 1] + brk[i]) / 2, dr = drives.some(([x, y]) => dm > x && dm < y);
        const A = (u, v) => [cx + e * u, cx + e * v].sort((p, q) => p - q), h = (a, o) => base(a, o) + 0.12;
        const cu = cx; quad("curb", P(cu, O2[0], base(cu, O2[0])), P(cu, O2[1], base(cu, O2[1])), P(cu, O2[1], base(cu, O2[1]) + 0.12), P(cu, O2[0], base(cu, O2[0]) + 0.12), [-e, 0, 0]);
        grid(dr ? "drive" : "curb", A(0, 0.15), O2, h); grid(dr ? "drive" : "grass", A(0.15, 2.3), O2, h);
        grid(dr ? "drive" : "walk", A(2.3, 4.1), O2, h);
        // the verge narrows to clear the buildings behind it (All Seasons 0.2 m, Ducky's 0.4 m, Goodyear 0.1 m)
        const v0 = cx + e * 4.1, v1 = (o) => cx + e * (e === inw ? lerp(CR, ac === AO && s < 0 ? 5.7 : 6.25, smooth((Math.abs(o) - from - 2) / 7)) : 4.35);
        quad(dr ? "drive" : "grass", P(v0, O2[0], h(v0, O2[0])), P(v0, O2[1], h(v0, O2[1])), P(v1(O2[1]), O2[1], outY(v1(O2[1]), O2[1])), P(v1(O2[0]), O2[0], outY(v1(O2[0]), O2[0])), UP);
      }
      // Archer beyond the corners, outside the walls' limits: curb and sidewalk (p. 19 shows driveways here too)
      if (e !== inw) {
        const a0 = cx + e * CR, a1 = e * END, as = steps(Math.min(a0, a1), Math.max(a0, a1), 1.5), f = (a) => road(a) + 0.12;
        const dr = ac === AK ? (s < 0 ? [[-139, -135], [-122, -117]] : [[-END, -145]]) : (s < 0 ? [[139, 145]] : []);
        for (let i = 1; i < as.length; i++) {
          const A = [as[i - 1], as[i]], m = (A[0] + A[1]) / 2, d = dr.some(([x, y]) => m > x && m < y);
          quad("curb", P(A[0], oc(R2), road(A[0])), P(A[1], oc(R2), road(A[1])), P(A[1], oc(R2), f(A[1])), P(A[0], oc(R2), f(A[0])), [0, 0, -s]);
          grid(d ? "drive" : "curb", A, [oc(R2), oc(R2 + 0.15)].sort((p, q) => p - q), f); grid(d ? "drive" : "walk", A, [oc(R2 + 0.15), oc(R2 + 2.8)].sort((p, q) => p - q), f);
        }
      }
    }
  }
  // ---- the ground apron, over the pit's sides ---------------------------------------------------------------------
  // (it runs on under the two buildings north of the cut, so the pit stays covered whether or not they are drawn)
  const reach = (a) => wall(a) + WT + clamp(1.85 * (ground(a) - road(a)) + 2, 3, 13.5);
  const apronY = (x, z) => { const a = x / UX, o = Math.abs((z - Z0 - UZ * a) / VZ), o0 = wall(a) + WT; return a < -WEND || a > WE || o < o0 || o > reach(a) ? 0 : lerp(ground(a), 0.05, smooth(((o - o0) / (reach(a) - o0) - 0.25) / 0.75)); };
  if (apron) for (const s of [-1, 1]) {
    const as = steps(-WEND, WE, 1.4, [BR[0], BR[1], -9, 9]);
    for (let i = 1; i < as.length; i++) {
      const a = as[i - 1], b = as[i]; if (b - a < 0.01) continue; const m = (a + b) / 2, n = 7, e = 0.004, ra = reach(a + e), rb = reach(b - e);
      const abut = m > BR[0] && m < BR[1];
      const pt = (x, w, t) => { const o0 = abut ? 10.1 : wall(x) + WT, o = lerp(o0, w, t); return P(x, s * o, lerp(ground(x), 0.05, smooth((t - 0.25) / 0.75))); };
      for (let j = 0; j < n; j++) { const t0 = j / n, t1 = (j + 1) / n; quad(Math.abs(m) < 9 ? "ballast" : j === 0 && m > 9 ? "grass" : "lot", pt(a, ra, t0), pt(b, rb, t0), pt(b, rb, t1), pt(a, ra, t1), UP); }
    }
  }
  // ---- the bridge ---------------------------------------------------------------------------------------------------
  const railY = (o) => RAIL + RAILG * clamp(Math.abs(o) - 10, 0) * Math.sign(o);
  {
    const [b0, b1] = BR, S = 9.95, slab = LOWCHORD + 1.2, D = slab + 0.12, seat = 9.6;
    const bx = (m, a0, a1, o0, o1, y0, y1) => {                       // a skewed box
      const c = (a, o, y) => P(a, o, y);
      quad(m, c(a0, o0, y1), c(a1, o0, y1), c(a1, o1, y1), c(a0, o1, y1), UP); quad(m, c(a0, o0, y0), c(a1, o0, y0), c(a1, o1, y0), c(a0, o1, y0), [0, -1, 0]);
      quad(m, c(a0, o0, y0), c(a0, o1, y0), c(a0, o1, y1), c(a0, o0, y1), [-1, 0, 0]); quad(m, c(a1, o0, y0), c(a1, o1, y0), c(a1, o1, y1), c(a1, o0, y1), [1, 0, 0]);
      quad(m, c(a0, o0, y0), c(a1, o0, y0), c(a1, o0, y1), c(a0, o0, y1), [0, 0, -1]); quad(m, c(a0, o1, y0), c(a1, o1, y0), c(a1, o1, y1), c(a0, o1, y1), [0, 0, 1]);
    };
    for (let i = 0; i < 9; i++) {                                     // girders: flanges and web; fascias with stiffeners
      const a = lerp(b0 + 0.3, b1 - 0.3, i / 8);
      bx("steel", a - 0.2, a + 0.2, -S, S, LOWCHORD, LOWCHORD + 0.05); bx("steel", a - 0.03, a + 0.03, -S, S, LOWCHORD + 0.05, slab - 0.05); bx("steel", a - 0.2, a + 0.2, -S, S, slab - 0.05, slab);
      if (i === 0 || i === 8) for (let o = -9; o <= 9.01; o += 1.5) bx("steel", i ? a + 0.03 : a - 0.17, i ? a + 0.17 : a - 0.03, o - 0.02, o + 0.02, LOWCHORD + 0.05, slab - 0.05);
    }
    bx("deck", b0, b1, -S, S, slab, D);
    for (const [x, y] of [[b0, b0 + 0.3], [b1 - 0.3, b1]]) bx("deck", x, y, -10.1, 10.1, D, D + 0.5);          // ballast curbs
    bx("ballast", b0 + 0.3, b1 - 0.3, -10.1, 10.1, D, RAIL - 0.19 - 0.04);
    for (const s of [-1, 1]) {                                        // seats and backwalls, wing ends against the parapets
      const o2 = [s * seat, s * 10.1].sort((p, q) => p - q);
      grid("coping", [b0, b1], o2, () => LOWCHORD - 0.005);
      const c = (a, o, y) => P(a, s * o, y);
      quad("wall", c(b0, S, LOWCHORD), c(b1, S, LOWCHORD), c(b1, S, D), c(b0, S, D), [0, 0, -s]);
      quad("wall", c(b0, 10.1, 0.1), c(b1, 10.1, 0.1), c(b1, 10.1, D + 0.5), c(b0, 10.1, D + 0.5), [0, 0, s]);
      for (const [a, e] of [[b0, -1], [b1, 1]]) {                     // pilasters where bridge, abutment and parapet meet
        const u = [a, a + e * 0.45].sort((p, q) => p - q); bx("wall", u[0], u[1], Math.min(s * 9.45, s * 10.3), Math.max(s * 9.45, s * 10.3), 0.1, RAIL + 0.25);
        const y = road(a) + 1.0; quad("wall", c(u[0], 9.45, y), c(u[1], 9.45, y), c(u[1], 9.45, 0.1), c(u[0], 9.45, 0.1), [0, 0, -s]);
        for (const [v, h] of [[u[0], -1], [u[1], 1]]) quad("wall", c(v, 9.45, y), c(v, 9.6, y), c(v, 9.6, 0.1), c(v, 9.45, 0.1), [h, 0, 0]);
        bx("coping", u[0] - 0.04, u[1] + 0.04, Math.min(s * 9.4, s * 10.35), Math.max(s * 9.4, s * 10.35), RAIL + 0.25, RAIL + 0.37);
      }
    }
    for (const a of [b0 + 0.15, b1 - 0.15]) railing(steps(-9.6, 9.6, 2.2).map((o) => P(a, o, D + 0.49)), 1.07, [0.35, 0.68, 1.02]);
    // the tracks' beds beyond the bridge: ballast, sloped at the sides and the far ends
    const FAR = 46;
    for (const s of [-1, 1]) {
      const t = (a, o) => railY(o) - 0.23, c = (a, o, y) => P(a, s * o, y), os = steps(10.1, FAR, 3), eL = (o) => lerp(b0 + 0.3, -5, smooth((o - 10.1) / 14)), eR = (o) => lerp(b1 - 0.3, 3.9, smooth((o - 10.1) / 14));
      const bot = 0.05;
      for (let i = 1; i < os.length; i++) {
        const [p, q] = [os[i - 1], os[i]], yp = t(0, s * p), yq = t(0, s * q);
        quad("ballast", c(eL(p), p, yp), c(eR(p), p, yp), c(eR(q), q, yq), c(eL(q), q, yq), UP);
        quad("ballast", c(eL(p), p, yp), c(eL(q), q, yq), c(eL(q) - 1.7, q, bot), c(eL(p) - 1.7, p, bot), [-1, 1, 0]);
        quad("ballast", c(eR(p), p, yp), c(eR(q), q, yq), c(eR(q) + 1.7, q, bot), c(eR(p) + 1.7, p, bot), [1, 1, 0]);
      }
      const ye = t(0, s * FAR); quad("ballast", c(-5, FAR, ye), c(3.9, FAR, ye), c(5.6, FAR + 1.7, bot), c(-6.7, FAR + 1.7, bot), [0, 1, s]);
      for (const e of [-5, 3.9]) { const x = e < 0 ? e - 1.7 : e + 1.7; tri("ballast", c(e, FAR, ye), c(x, FAR, bot), c(x, FAR + 1.7, bot), [0, 1, s]); }
    }
    // rails and ties: two tracks (OSM), due north-south
    const ta = [-2.5 / UX, 1.4 / UX], sl = [-0.02, 0.017];
    ta.forEach((a0, k) => {
      const at = (o) => a0 + sl[k] * o * (Math.abs(o) > 10 ? 0.6 : 0.4), O = FAR - 0.4;
      for (const g of [-0.7525, 0.7525]) { const n = [-O, -22, -10.1, 10.1, 22, O]; for (let i = 1; i < n.length; i++) beam("rail", (([x, y, z]) => [x + g, y, z])(P(at(n[i - 1]), n[i - 1], railY(n[i - 1]) - 0.19)), (([x, y, z]) => [x + g, y, z])(P(at(n[i]), n[i], railY(n[i]) - 0.19)), 0.075, 0.19); }
      for (let o = -O + 0.3; o < O; o += 0.6) { const p = P(at(o), o, railY(o) - 0.33); beam("tie", [p[0] - 1.3, p[1], p[2]], [p[0] + 1.3, p[1], p[2]], 0.23, 0.14); }
    });
    // ---- the pump station: a plain box (p. 19: 7.3 x 5.6 m)
    const pa = 41.1, po = -28, y0 = 0.05, y1 = 3.6;
    bx("brick", pa - 3.65, pa + 3.65, po - 2.8, po + 2.8, y0 - 0.04, y1); bx("roof", pa - 3.8, pa + 3.8, po - 2.95, po + 2.95, y1, y1 + 0.25);
    bx("door", pa - 1.2, pa + 1.2, po + 2.8, po + 2.86, y0, 2.6); bx("lot", pa - 5.5, pa + 5.5, po - 4.4, po + 4.6, 0.02, 0.07);
  }
  // ---- the neighboring buildings: OSM footprints, LiDAR heights; facades assumed (see BUILDINGS) ----------------------
  const siteBin = bin; bin = {};
  if (buildings) for (const [, wallMat, parts, units] of BUILDINGS) {
    for (const [roofMat, roof, codes, flat] of parts) {
      const pts = []; for (let i = 0; i < flat.length; i += 2) pts.push([flat[i], flat[i + 1]]);
      const N = pts.length, prof = roof[0] === "p" ? roof[3] : null, dir = roof[0] === "p" || roof[0] === "g" ? [roof[1], roof[2]] : [1, 0];
      const u = (p) => p[0] * dir[0] + p[1] * dir[1], us = pts.map(u), lo = Math.min(...us), hi = Math.max(...us);
      const pr = prof || (roof[0] === "g" ? [[lo, roof[3]], [(lo + hi) / 2, roof[4]], [hi, roof[3]]] : null);
      const hAt = (p) => { if (!pr) return roof[1] + (roof[0] === "f" ? 0.3 : 0); const v = u(p); let i = 1; while (i < pr.length - 1 && v > pr[i][0]) i++; return lerp(pr[i - 1][1], pr[i][1], clamp((v - pr[i - 1][0]) / (pr[i][0] - pr[i - 1][0]))); };
      // walls, split where the roof's slope changes
      for (let i = 0; i < N; i++) {
        const p = pts[i], q = pts[(i + 1) % N], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz), n = [dz / l, 0, -dx / l];
        const at = (t) => [p[0] + dx * t, p[1] + dz * t], ts = [0, 1];
        if (pr) for (const [b] of pr) { const t = (b - u(p)) / (u(q) - u(p)); if (t > 0.001 && t < 0.999) ts.push(t); }
        ts.sort((x, y) => x - y);
        for (let k = 1; k < ts.length; k++) { const a = at(ts[k - 1]), b = at(ts[k]); quad(wallMat, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], hAt(b), b[1]], [a[0], hAt(a), a[1]], n); }
        const c = codes[i]; if (c === "." || l < 0.6) continue;
        // a box on the wall: t0..t1 along it (m), y0..y1, d deep
        const W = (t, y, d) => [p[0] + dx / l * t + n[0] * d, y, p[1] + dz / l * t + n[2] * d];
        const bx = (m, t0, t1, y0, y1, d, d0 = 0) => {
          quad(m, W(t0, y0, d), W(t1, y0, d), W(t1, y1, d), W(t0, y1, d), n); quad(m, W(t0, y1, d0), W(t1, y1, d0), W(t1, y1, d), W(t0, y1, d), UP);
          quad(m, W(t0, y0, d0), W(t1, y0, d0), W(t1, y0, d), W(t0, y0, d), [0, -1, 0]); const e = [dx / l, 0, dz / l];
          quad(m, W(t0, y0, d0), W(t0, y0, d), W(t0, y1, d), W(t0, y1, d0), [-e[0], 0, -e[2]]); quad(m, W(t1, y0, d0), W(t1, y0, d), W(t1, y1, d), W(t1, y1, d0), e);
        };
        const open = (m, t0, t1, y0, y1) => { bx("bframe", t0 - 0.08, t1 + 0.08, y0 - (m === "bglass" ? 0.08 : 0), y1 + 0.1, 0.08); quad(m, W(t0, y0, 0.13), W(t1, y0, 0.13), W(t1, y1, 0.13), W(t0, y1, 0.13), n); };
        const g = Math.max(0.05, apronY(...at(0.5)), apronY(...at(0.02)), apronY(...at(0.98))), top = Math.min(hAt(p), hAt(q)), each = (from, to, w, f) => { const k = Math.max(1, Math.floor((to - from) / w)); for (let j = 0; j < k; j++) f(from + (to - from) * (j + 0.5) / k, j, k); };
        // openings break the plinth, so it is drawn only where a facade has none at the ground
        if ("-WRH".includes(c)) bx("bbase", 0, l, 0, g + 0.45, 0.05);
        if (!pr && roof[0] === "f") bx("coping", 0, l, top - 0.16, top, 0.06);
        const y2 = Math.min(g + 2.7, top - 0.7);
        if (c === "-") { if (l > 9) each(0.4, l - 0.4, 6, (t) => bx(wallMat, t - 0.25, t + 0.25, g + 0.45, top - 0.3, 0.12)); }
        else if (c === "G" || c === "g") {                                          // glazed bays, a door in the middle one, a plain canopy
          each(0.5, l - 0.5, 3.2, (t, j, k) => { if (j === (k >> 1)) { open("bglass", t - 0.95, t + 0.95, g, g + 2.3); bx("bframe", t - 0.04, t + 0.04, g, g + 2.3, 0.16); } else { bx("bbase", t - 1.4, t + 1.4, 0, g + 0.5, 0.06); open("bglass", t - 1.3, t + 1.3, g + 0.6, y2); bx("bframe", t - 0.04, t + 0.04, g + 0.6, y2, 0.16); } });
          if (top - y2 > 0.55 && l > 4) bx("bawn", 0.4, l - 0.4, y2 + 0.2, y2 + 0.4, c === "g" ? 0.9 : 0.2);
        } else if (c === "B" || c === "C") {                           // overhead doors; car-wash bays stand open, so dark
          const w = c === "C" ? 4.7 : 5, hw = c === "C" ? 1.75 : 1.65, yt = Math.min(g + 3.3, top - 0.6); each(0.4, l - 0.4, w, (t) => { open(c === "C" ? "bdark" : "bdoor", t - hw, t + hw, g, yt); if (c === "B") { for (let y = g + 0.66; y < yt - 0.2; y += 0.66) bx("bframe", t - hw, t + hw, y - 0.02, y + 0.02, 0.15, 0.1); } else bx(wallMat, t + 2.05, t + 2.45, g, top - 0.35, 0.22); });
        } else if (c === "D") { const t = l * 0.35; open("bdoor", t - 1.7, t + 1.7, g, Math.min(g + 3.6, top - 0.5)); open("bdoor", Math.min(l - 1.4, t + 3), Math.min(l - 0.4, t + 4), g, g + 2.1); each(Math.min(l - 1.5, t + 5), l - 0.5, 4.5, (v) => { if (l - t > 8) open("bglass", v - 0.7, v + 0.7, g + 1.4, g + 2.4); }); }
        else if (c === "W") each(0.6, l - 0.6, 3.6, (t, j, k) => { if (j === (k >> 1) && k > 2) open("bdoor", t - 0.5, t + 0.5, g, g + 2.1); else open("bglass", t - 0.75, t + 0.75, g + 1.1, Math.min(g + 2.5, top - 0.5)); });
        else if (c === "R" || c === "H") { const fl = Math.max(1, Math.round(top / 2.9)); for (let k = 0; k < fl; k++) each(0.6, l - 0.6, 2.5, (t, j, m) => { const y = 0.95 + k * (top - 0.3) / fl; if (!k && j === m - 1) open("bdoor", t - 0.5, t + 0.5, 0.45, 2.4); else if (y + 1.4 < top) open("bglass", t - 0.55, t + 0.55, y, y + 1.4); }); }
      }
      // the roof
      const fan = (m, poly, y) => { if (poly.length < 3) return; for (const t of THREE.ShapeUtils.triangulateShape(poly.map((p) => new THREE.Vector2(p[0], p[1])), [])) tri(m, ...t.map((k) => [poly[k][0], y(poly[k]), poly[k][1]]), UP); };
      if (roof[0] === "f") {                                           // flat, behind a 0.3 m parapet
        const T = 0.25, ins = pts.map((p, i) => { const a = pts[(i + N - 1) % N], b = pts[(i + 1) % N], l1 = Math.hypot(p[0] - a[0], p[1] - a[1]), l2 = Math.hypot(b[0] - p[0], b[1] - p[1]); const n1 = [(p[1] - a[1]) / l1, -(p[0] - a[0]) / l1], n2 = [(b[1] - p[1]) / l2, -(b[0] - p[0]) / l2], d = 1 + n1[0] * n2[0] + n1[1] * n2[1]; return [p[0] - T * (n1[0] + n2[0]) / Math.max(d, 0.4), p[1] - T * (n1[1] + n2[1]) / Math.max(d, 0.4)]; });
        fan(roofMat, ins, () => roof[1]); const yt = roof[1] + 0.3;
        for (let i = 0; i < N; i++) { const j = (i + 1) % N, [p, q, a, b] = [pts[i], pts[j], ins[i], ins[j]], n = [-(q[1] - p[1]), 0, q[0] - p[0]]; quad("coping", [p[0], yt, p[1]], [q[0], yt, q[1]], [b[0], yt, b[1]], [a[0], yt, a[1]], UP); quad(wallMat, [a[0], roof[1], a[1]], [b[0], roof[1], b[1]], [b[0], yt, b[1]], [a[0], yt, a[1]], n); }
      } else if (roof[0] === "h") {                                    // hip, ridge along x
        const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), k = (z1 - z0) / 2, zm = (z0 + z1) / 2;
        for (let i = 0; i < N; i++) { const p = pts[i], q = pts[(i + 1) % N], r = (v) => [clamp(v[0], x0 + k, x1 - k), roof[2], zm]; quad(roofMat, [p[0], roof[1], p[1]], [q[0], roof[1], q[1]], r(q), r(p), UP); }
      } else for (let i = 1; i < pr.length; i++) {                     // a gable, or a curve in strips
        let poly = pts; for (const [b, s] of [[pr[i - 1][0], 1], [pr[i][0], -1]]) { const out = []; poly.forEach((p, k) => { const q = poly[(k + 1) % poly.length], dp = s * (u(p) - b), dq = s * (u(q) - b); if (dp >= 0) out.push(p); if (dp * dq < 0) { const t = dp / (dp - dq); out.push([lerp(p[0], q[0], t), lerp(p[1], q[1], t)]); } }); poly = out; }
        fan(roofMat, poly, hAt);
      }
    }
    for (const [x, z, w, d, y1, y0] of units) {                        // rooftop equipment where the LiDAR shows something standing up
      const m = y1 - y0 < 0.3 ? "bdark" : "bmech", a = [x - w / 2, z - d / 2], b = [x + w / 2, z + d / 2], y = y0 - 0.1;
      quad(m, [a[0], y1, a[1]], [b[0], y1, a[1]], [b[0], y1, b[1]], [a[0], y1, b[1]], UP); quad(m, [a[0], y, a[1]], [b[0], y, a[1]], [b[0], y1, a[1]], [a[0], y1, a[1]], [0, 0, -1]); quad(m, [a[0], y, b[1]], [b[0], y, b[1]], [b[0], y1, b[1]], [a[0], y1, b[1]], [0, 0, 1]);
      quad(m, [a[0], y, a[1]], [a[0], y, b[1]], [a[0], y1, b[1]], [a[0], y1, a[1]], [-1, 0, 0]); quad(m, [b[0], y, a[1]], [b[0], y, b[1]], [b[0], y1, b[1]], [b[0], y1, a[1]], [1, 0, 0]);
    }
  }
  // ---- merge: one mesh per material (the buildings' own in the group "gs9-buildings") ------------------------------
  const g = new THREE.Group(); g.name = "archer-gs9";
  const mats = {}, mat = (k) => (mats[k] ||= new THREE.MeshStandardMaterial({ name: `gs9-${k}`, color: COL[k], roughness: 0.92, metalness: 0, side: THREE.FrontSide }));
  const bg = new THREE.Group(); bg.name = "gs9-buildings"; if (buildings) g.add(bg);
  for (const [set, group, pre] of [[siteBin, g, "gs9-"], [bin, bg, "gs9-bldg-"]]) for (const [k, v] of Object.entries(set)) {
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat(k)); mesh.name = pre + k; group.add(mesh);
  }
  const kx = 111320 * Math.cos(origin[1] * Math.PI / 180);
  g.position.set((ARCHER_GS9_CENTRE[0] - origin[0]) * kx, 0, (origin[1] - ARCHER_GS9_CENTRE[1]) * 111070);
  return g;
}
