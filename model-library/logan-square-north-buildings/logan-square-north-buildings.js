// The nine buildings on the north side of Logan Square, Chicago (3100 to 3150 W Logan Blvd), as they stood in 2018-26: two
// yellow brick apartment houses, two graystones with round towers, the long red corner building with bowed bays, and four
// flats east of it. For Chicago Cityscape's Development Map. They stand behind the pavement that logan-square draws.
//
// Where the numbers come from (logan-square-north-buildings.md has the full list and the sources):
//   - Outlines: OpenStreetMap. Roof heights: 2022 Cook County LiDAR. Both measured.
//   - Fronts, floors, bays, trim and colors: read by eye from photographs, some from the air and some through trees, within
//     about 0.4 m. 3100's front is assumed: no source shows it.
//   - Assumed: back and side walls, most roof units, porches' exact sizes, the wear. No signs, lettering or names.
// About 56,000 triangles and 7 materials.
//
// Local metres, x east, y up, z south, from `origin` [lon, lat]. y = 0 is 181.96 m NAVD88, as in logan-square.
import { shift, bboxOf, flatRings, buildingsKit } from "../logan-square-buildings-kit/logan-square-buildings-kit.js";

export const LOGAN_SQUARE_NORTH_BUILDINGS_CENTRE = [-87.70595, 41.92895];
const CENTRE = LOGAN_SQUARE_NORTH_BUILDINGS_CENTRE;

/* ---- outlines, [east, north], clockwise (OpenStreetMap ways 163895825, -775, -723, -679, -433, -380, -355, -314, -277) ---- */
const L3146 = [[92.81, -53.15], [92.43, -45.95], [93.63, -45.23], [93.84, -37], [98.87, -36.73], [99.03, -35.66], [102.37, -35.53], [102.51, -36.91], [108, -36.8], [108.24, -45.03], [109.3, -46.11], [109.64, -45.77], [110.35, -52.66], [109.7, -52.66], [108.17, -54.32], [108.45, -57.68], [93.84, -58.03], [93.87, -54.22]];
const L3140 = [[110.35, -52.66], [109.64, -45.77], [110.52, -44.89], [110.55, -40.47], [113.14, -40.5], [113.31, -37.44], [115.76, -37.15], [115.91, -35.79], [119.11, -35.65], [119.25, -37.19], [121.39, -37.04], [121.67, -40.1], [124.71, -40.12], [124.82, -44.85], [125.88, -46.07], [125.99, -52.62], [124.47, -52.61], [124.73, -57.49], [122.15, -57.48], [122.14, -58.84], [110.88, -58.61], [110.91, -53.89], [111.99, -52.68]];
const L3136 = [[134.31, -58.48], [133.4, -58.32], [132.8, -57.56], [128.24, -57.37], [128.29, -50.5], [127.08, -49.13], [127.09, -47.15], [128.16, -46.39], [128.03, -44.26], [126.97, -43.18], [126.84, -40.6], [127.9, -39.69], [127.8, -34.35], [134.8, -34.1], [134.72, -44.62], [135.78, -45.23], [135.91, -49.04], [134.99, -49.95], [135.1, -55.44], [135.7, -56.05], [136, -56.81], [135.84, -57.72], [135.08, -58.33]];
const L3132 = [[144.36, -58.7], [143.45, -58.39], [142.69, -57.5], [138.12, -57.43], [138.02, -51.19], [136.81, -49.96], [136.85, -44.93], [137.93, -43.57], [137.81, -38.7], [144.96, -38.44], [145.3, -54.75], [146.06, -55.37], [146.51, -56.12], [146.5, -57.2], [146.03, -58.11], [145.27, -58.56]];
const L3116 = [[169.63, -63.24], [168.67, -63.71], [167.79, -63.54], [166.76, -62.5], [166.61, -61.47], [166.77, -60.34], [167.18, -59.87], [167.07, -52.99], [166.51, -52.27], [165.8, -51.07], [165.81, -49.87], [166.46, -48.92], [167.1, -48.28], [167.22, -43.16], [200.59, -42.05], [200.69, -49.88], [202.19, -51.57], [202.38, -58.21], [201.5, -59.08], [201.56, -62.75], [170.19, -62.92]];
const L3110 = [[206.13, -80.95], [203.86, -79.26], [203.72, -77.58], [204.49, -76.83], [204.4, -67.99], [203.64, -67.22], [203.66, -65.39], [204.58, -64.48], [204.61, -59.91], [216.48, -59.69], [216.64, -80.11], [215.87, -80.1], [215.26, -80.86], [213.13, -80.69], [212.37, -80.08], [208.72, -80.06], [208.11, -80.81]];
const L3108 = [[224.99, -82.16], [223.01, -82.14], [221.96, -80.6], [218.31, -80.58], [218.37, -72.2], [219.28, -72.21], [219.3, -68.85], [218.25, -67.63], [217.84, -61.22], [219.07, -59.56], [219.09, -56.97], [225.63, -57.01], [225.73, -64.33], [227.09, -65.41], [227.2, -71.35], [226.58, -72.72], [226.53, -80.79], [225.91, -80.79]];
const L3104 = [[230.32, -82.35], [228.81, -59.02], [235.82, -58.61], [236.77, -73.1], [237.37, -73.71], [237.67, -75.24], [236.45, -76.45], [236.72, -80.26], [233.52, -80.54], [233.66, -82.07]];
const L3100 = [[242.48, -82.44], [242.35, -80.76], [240.07, -80.89], [239.65, -74.64], [239.05, -74.03], [238.79, -67.93], [239.56, -66.86], [239.02, -56.81], [246.94, -56.26], [248.58, -82.03]];
const RINGS = [L3146, L3140, L3136, L3132, L3116, L3110, L3108, L3104, L3100];

export const LOGAN_SQUARE_NORTH_BUILDINGS_BBOX = bboxOf(RINGS, 6.6);
export function loganSquareNorthBuildingsFootprints(origin = CENTRE) { return flatRings(RINGS, origin); }
export const loganSquareNorthBuildingsSite = loganSquareNorthBuildingsFootprints;

const C = {
  yellow: "#d8c092", yellowDeep: "#c3aa7c", gray: "#bdb5a5", grayPale: "#cbc4b5", grayDark: "#9a9182", red: "#a06a5e", redDeep: "#8f5d53", redWarm: "#b07667", brown: "#8c6457", pale: "#d9d2c5", painted: "#d8d2c6",
  common: "#b39c80", commonWarm: "#b8937a", clay: "#94705d", stone: "#cdc5b4", cream: "#dcd6c4", whiteFrame: "#dddcd6", darkFrame: "#45474a", brownFrame: "#5a4038", black: "#3e4043", iron: "#404347", metal: "#a7abab", wood: "#8b7f70", oak: "#8a5a3a", tar: "#6d6a67",
  roofGray: "#c3c6c8", roofWhite: "#d5d7d6", roofDark: "#8d8983", coping: "#5a5452",
};

export function buildLoganSquareNorthBuildings({ THREE, origin = CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "logan-square-north-buildings"; const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const K = buildingsKit(THREE, root, C, 3150), { edge, run, box, block, wall, sweep, crest, flat, frame, building, H, rows, sill, lintel, surround, pipe, ac, vent, chimney, hatch, even, sides, smoothRound, archTrim, ground, yardFence, merlons, dentils, column, rail, belt, steps, at3, turret, bay, veranda, porch } = K;
  const G = 0.17;
  // plain light windows on every wall not listed in `given`
  const fill = (ring, floors, given, opt = {}) => { const E = {}; ring.forEach((_, i) => { if (!(i in given)) E[i] = { holes: sides(edge(ring, i).L, floors, opt) }; }); return { ...E, ...given }; };
  const dress = (F, hs, c) => hs.forEach((h) => { sill(F, h, c); if (!h.arch) lintel(F, h, c); });
  // the small high windows of a raised cellar
  const cellar = (F, list, y = [0.35, 0.95]) => list.map(([a, b]) => H("lite", a, b, y[0], y[1], { f: C.darkFrame }));

  /* ==== 3146-3150: yellow brick, three floors over a raised cellar, two angled bays with small flat roofs, a hooded door ==== */
  {
    const ring = L3146, Y = 12.0, TOP = 12.85, fl = [[1.75, 3.55], [5.25, 7.05], [8.75, 10.5]], f = C.brownFrame, y = C.yellow, F = edge(ring, 15), L = F.L, m = L / 2;
    const flats = fl.flatMap(([a, b], k) => [[5.75, 6.55], [L - 6.55, L - 5.75]].map(([p, q]) => H("sash", p, q, a, b, { f }))).concat(fl.slice(1).map(([a, b]) => H("sash", m - 0.5, m + 0.5, a - 0.6, b - 0.6, { f })));
    const ends = [[0.35, 1.05], [L - 1.05, L - 0.35]].flatMap(([p, q]) => fl.map(([a, b]) => H("sash", p, q, a, b, { f })));
    building({ ring, roof: Y, top: TOP, coping: C.cream, roofCol: C.roofGray, side: { color: C.common }, edges: fill(ring, fl, { 15: { b: "face", color: y, holes: [...flats, ...ends, H("door", m - 0.75, m + 0.75, 0.75, 3.05, { f: C.oak })], soot: 11.8 }, 12: { b: "face", color: y }, 13: { b: "face", color: y, holes: fl.map(([a, b]) => H("sash", 0.55, 1.7, a, b, { f })) }, 14: { b: "face", color: y, holes: fl.map(([a, b]) => H("sash", 1.1, 2.2, a, b, { f })) }, 16: { b: "face", color: y, holes: fl.map(([a, b]) => H("lite", 1.2, 2.3, a, b)) } }) });
    dress(F, [...flats, ...ends], C.cream);
    for (const [a, b] of [[1.45, 5.35], [L - 5.35, L - 1.45]]) bay(F, a, b, 1.05, 1.0, 0, 11.35, { floors: fl, color: y, trim: C.cream, f, cols: 1, wide: 0.62, cap: C.coping, lip: 0.38, belts: [[0.95, 0.2, 0.07], [4.35, 0.14, 0.05], [7.9, 0.14, 0.05]] });
    const line = run(ring, 15, 15); belt(line, 0.98, 0.2, 0.06, C.cream); belt(line, 11.3, 0.24, 0.12, C.cream); dentils(F, 0.2, L - 0.2, 11.62, 0.42, 0.04, C.yellowDeep, 0.5); archTrim(F, { u0: m - 0.8, u1: m + 0.8, y1: 3.95, arch: 0.85 }, C.cream, 0.28, 0.24, 2.3); box(F, m - 1.05, m + 1.05, 3.05, 3.2, 0, 0.3, C.cream); steps(F, m - 0.85, m + 0.85, 0.75, 0.05, C.stone);
    crest(F, [[m - 2.2, TOP], [m - 1.6, TOP + 0.4], [m + 1.6, TOP + 0.4], [m + 2.2, TOP]], TOP - 0.05, { color: y, coping: C.cream });
    hatch(100.2, -46.8, Y, 1.7, 4.0, 0.35, "#30343a"); for (const [x, n] of [[97, -40], [105, -41], [96.5, -51]]) vent(x, n, Y); chimney(93.9, -44, Y, 0.8, 1.6); ac(104.5, -47.5, Y, 0.9); ac(105.8, -47.6, Y, 0.9); porch(edge(ring, 8), 0.8, 4.8, [4.7, 8.2], 1.9);
  }

  /* ==== 3140-3144: yellow brick, flat front, segment-arched windows and a patterned parapet ==== */
  {
    const ring = L3140, Y = 11.55, TOP = 12.6, fl = [[1.75, 3.5], [5.1, 6.85], [8.45, 10.15]], f = C.brownFrame, y = "#d3ba89", F = edge(ring, 19), L = F.L, m = L / 2;
    const hs = fl.flatMap(([a, b], k) => [[0.75, 1.85, 1], [2.6, 4.1, 2], [L - 4.1, L - 2.6, 2], [L - 1.85, L - 0.75, 1]].map(([p, q, c]) => H("sash", p, q, a, b, { f, cols: c, ...(k === 1 ? { arch: 0.28 } : {}) }))).concat([H("sash", m - 0.6, m + 0.6, 4.7, 6.5, { f }), H("sash", m - 0.6, m + 0.6, 8.0, 9.8, { f })]);
    const E17 = edge(ring, 17);
    building({ ring, roof: Y, top: TOP, coping: C.cream, roofCol: C.roofGray, side: { color: C.common }, edges: fill(ring, fl, { 19: { b: "face", color: y, soot: 11.4, holes: [...hs, H("door", m - 0.75, m + 0.75, 0.75, 3.0, { f: C.oak }), ...cellar(F, [[1.0, 1.8], [2.9, 3.8], [L - 3.8, L - 2.9], [L - 1.8, L - 1.0]])] }, 17: { b: "face", color: y, holes: fl.map(([a, b]) => H("sash", 0.7, 1.8, a, b, { f })) }, 16: { b: "face", color: y, holes: fl.map(([a, b]) => H("sash", 1.6, 3.0, a, b, { f })) }, 18: { b: "face", color: y }, 20: { b: "face", color: y, holes: fl.map(([a, b]) => H("lite", 1.5, 2.6, a, b)) } }) });
    dress(F, hs, C.cream); hs.filter((h) => h.arch).forEach((h) => archTrim(F, h, C.cream, 0.2, 0.05, 0, 8)); dress(E17, fl.map(([a, b]) => H("sash", 0.7, 1.8, a, b)), C.cream);
    const line = run(ring, 19, 17); belt(line, 1.12, 0.2, 0.07, C.cream); belt(line, 10.75, 0.2, 0.1, C.cream); for (let r = 0; r < 3; r++) dentils(F, 0.3, L - 0.3, 11.15 + r * 0.36, 0.2, 0.05, r % 2 ? C.cream : C.yellowDeep, 0.6);
    box(F, m - 1.15, m - 0.85, 0.7, 3.1, 0, 0.35, C.cream); box(F, m + 0.85, m + 1.15, 0.7, 3.1, 0, 0.35, C.cream); box(F, m - 1.3, m + 1.3, 3.1, 3.5, 0, 0.5, C.cream); steps(F, m - 0.85, m + 0.85, 0.75, 0.05, C.stone); crest(F, [[m - 1.8, TOP], [m - 1.79, TOP + 0.45], [m + 1.79, TOP + 0.45], [m + 1.8, TOP]], TOP - 0.05, { color: y, coping: C.cream });
    hatch(117.3, -46.2, Y, 3.4, 1.8, 0.35, "#30343a"); block(116.9, -48.6, Y, 0.9, 0.9, 1.5, C.common); for (const [x, n] of [[114, -43], [121, -42], [122, -54], [113.5, -55]]) vent(x, n, Y); hatch(117, -52, Y, 1.2, 0.8); porch(edge(ring, 8), 0.2, 3.1, [4.6, 7.9], 1.6);
  }

  // a graystone's face: rough stone courses at the cellar, belts, windows with sills
  const stoneBelts = [[1.2, 0.18, 0.08], [4.55, 0.14, 0.06], [7.95, 0.14, 0.06]];
  /* ==== 3136: graystone, a battlemented round tower at the right, a columned porch with a balustrade over it ==== */
  {
    const T = [134.55, -57.0], ring = [[134.6, -57.46], [128.24, -57.37], ...L3136.slice(4, 18), [135.1, -57.0]], n = ring.length, F = edge(ring, 0), L = F.L, Y = 12.2, TOP = 13.0, fl = [[1.8, 3.75], [5.2, 7.1], [8.6, 10.4]], f = C.whiteFrame, g = C.grayPale;
    const hs = [H("sash", 1.4, 3.4, 5.2, 7.1, { f, cols: 2 }), H("sash", 1.7, 3.1, 8.6, 10.4, { f, cols: 2 }), H("door", 0.9, 2.1, 1.45, 3.75, { f: C.oak }), H("sash", 2.7, 3.7, 1.9, 3.7, { f })];
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.roofWhite, side: { color: C.common }, edges: fill(ring, fl, { 0: { color: g, b: "face", holes: [...hs, ...cellar(F, [[2.7, 3.7]])] }, [n - 1]: {}, [n - 2]: { holes: sides(edge(ring, n - 2).L, fl, { z: 1.4 }) } }) });
    dress(F, hs.slice(0, 2), C.stone); for (const q of stoneBelts) belt(run(ring, 0, 0), ...q, C.stone); for (let k = 0; k < 24; k++) if (k * 0.5 % 3.4 > 0.4) box(F, 0, L - 1.3, 0.42 + k * 0.5, 0.44 + k * 0.5, -0.002, 0.012, C.grayDark);
    turret(T, 1.42, 0, 13.35, { n: 9, a0: 175, a1: 400, floors: [[1.75, 3.7], [5.2, 7.05], [8.6, 10.4]], wins: [2, 4, 6], b: "face", color: g, trim: C.stone, f, belts: [...stoneBelts, [11.2, 0.3, 0.16], [12.2, 0.14, 0.08], [12.95, 0.2, 0.12]], crown: "merlons", roof: 12.4 }); merlons(F, 0.1, L - 1.6, TOP + 0.07, C.stone, 0.42, 0.36, 0.34); belt(run(ring, 0, 0), 11.2, 0.3, 0.14, C.stone);
    veranda(F, 0.5, 4.0, 1.15, 1.4, 4.0, { tread: 0.21, color: C.stone, hip: 0, posts: 3, r: 0.15, stairs: [0.85, 2.2] }); for (let i = 0; i < 13; i++) box(F, 0.5 + i * 0.285, 0.6 + i * 0.285, 4.45, 5.05, 1.17, 1.29, C.stone, 0.02, 1.17); box(F, 0.35, 4.15, 5.05, 5.17, 1.11, 1.35, C.stone, 0.02, 1.11);
    vent(131, -42, Y); vent(130.5, -50, Y); chimney(127.6, -44.6, Y, 0.6, 1.3); chimney(134.4, -47, Y, 0.6, 1.2); ac(132, -45, Y, 0.9);
  }

  /* ==== 3132-3134: graystone, a gable over the front, a round tower at the right, a black-roofed porch ==== */
  {
    const T = [145.0, -57.05], ring = [[145.05, -57.5], [138.12, -57.43], ...L3132.slice(4, 11), [145.45, -57.0]], n = ring.length, F = edge(ring, 0), L = F.L, Y = 12.0, TOP = 12.7, fl = [[1.8, 3.7], [5.2, 7.0], [8.6, 10.3]], f = C.darkFrame, g = C.gray;
    const hs = [H("sash", 0.9, 2.1, 5.2, 7.0, { f }), H("sash", 2.75, 3.3, 5.9, 7.0, { f }), H("sash", 3.9, 5.0, 5.2, 7.0, { f }), H("sash", 0.9, 2.1, 8.6, 10.3, { f }), H("sash", 2.75, 3.3, 9.2, 10.3, { f }), H("sash", 3.9, 5.0, 8.6, 10.3, { f }), H("door", 0.95, 2.05, 1.45, 3.7, { f: C.oak }), H("sash", 3.4, 4.6, 1.8, 3.7, { f })];
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.roofWhite, side: { color: C.common }, crested: [0], edges: fill(ring, fl, { 0: { color: g, b: "face", holes: [...hs, ...cellar(F, [[3.6, 4.5]])] }, [n - 1]: {}, [n - 2]: { holes: sides(edge(ring, n - 2).L, fl, { z: 1.6, gap: 3.0 }) } }) });
    crest(F, [[0, TOP], [0.6, TOP], [3.0, 14.15], [5.4, TOP], [L, TOP]], Y, { color: g, coping: C.stone, t: 0.3, cap: 0.16, lip: 0.18 }); box(F, 2.72, 3.28, 12.6, 13.15, 0, 0.06, C.stone);
    dress(F, [...hs.slice(0, 6), hs[7]], C.stone); for (const q of [...stoneBelts, [11.5, 0.22, 0.14]]) belt(run(ring, 0, 0), ...q, C.stone); for (let k = 0; k < 23; k++) if (k * 0.5 % 3.4 > 0.4) box(F, 0, L - 1.4, 0.42 + k * 0.5, 0.44 + k * 0.5, -0.002, 0.012, C.grayDark);
    turret(T, 1.5, 0, 12.75, { n: 9, a0: 175, a1: 400, floors: fl, wins: [2, 4, 6], b: "face", color: g, trim: C.stone, f, belts: [...stoneBelts, [11.5, 0.25, 0.18], [12.5, 0.2, 0.12]], roof: 12.1 });
    veranda(F, 0.45, 3.0, 1.15, 1.4, 3.75, { tread: 0.21, color: C.coping, base: C.stone, hip: 0.75, roofCol: C.coping, posts: 2, r: 0.1, stairs: [0.8, 2.1] });
    hatch(140.5, -46, Y, 1.4, 1.6, 0.35, "#30343a"); hatch(142, -51.5, Y, 1.1, 1.0, 0.35, "#30343a"); for (const [x, m] of [[142.8, -52.2], [142.2, -53.6]]) { block(x, m, Y, 0.7, 0.7, 0.45, C.wood); block(x + 0.6, m, Y, 0.4, 0.4, 0.8, "#4d7d86"); } chimney(144.6, -44, Y, 0.7, 1.5); chimney(137.3, -46, Y, 0.6, 1.2); vent(139.5, -54, Y);
  }

  /* ==== 3116-3124: long red brick corner building; three bowed bays under black caps, pale wavy belts, a round corner ==== */
  {
    const T = [168.35, -61.85], ring = [[168.4, -62.9], [167.15, -61.6], [167.07, -52.99], ...L3116.slice(8, 19), [201.56, -62.75]], n = ring.length, F = edge(ring, n - 1), L = F.L, Y = 11.9, TOP = 12.95, fl = [[1.9, 3.6], [5.3, 7.0], [8.7, 10.4]], f = C.whiteFrame, r = C.red, p = C.pale, W = edge(ring, 1);
    const bows = [8.6, 16.9, 25.2], doors = [12.75, 21.05], hs = [];
    for (const c of [2.9, 5.0, 29.0, 31.2]) for (const [a, b] of fl) hs.push(H("sash", c - 0.5, c + 0.5, a, b, { f })); for (const c of doors) for (const [a, b] of fl) { for (const s of [-1, 1]) hs.push(H("sash", c + s * 1.55 - 0.32, c + s * 1.55 + 0.32, a, b, { f })); if (a > 4) hs.push(H("sash", c - 0.5, c + 0.5, a - 0.7, b - 0.7, { f })); }
    const belts = [[1.25, 0.24, 0.09], [4.55, 0.3, 0.09], [7.95, 0.3, 0.09], [11.0, 0.22, 0.12]];
    const E = fill(ring, fl, { [n - 1]: { b: "face", color: r, soot: 12, holes: [...hs, ...doors.map((c) => H("door", c - 0.7, c + 0.7, 0.6, 2.9, { f: C.oak })), ...cellar(F, [[2.5, 3.3], [4.6, 5.4], [28.6, 29.4], [30.8, 31.6]])] }, 0: {}, 1: { b: "face", color: r, holes: even(0.7, W.L - 1.4, 3, 1.0).flatMap(([a, b]) => fl.map(([q, s]) => H("sash", a, b, q, s, { f }))) }, 2: { b: "face", color: r }, 3: { b: "face", color: r }, 4: { b: "face", color: r, holes: fl.map(([a, b]) => H("sash", 0.18, 1.02, a, b, { f })) }, 5: { b: "face", color: r }, 6: { b: "face", color: r }, 7: { b: "face", color: r, holes: even(0.4, 4.9, 2, 0.95).flatMap(([a, b]) => fl.map(([q, s]) => H("sash", a, b, q, s, { f }))) } });
    building({ ring, roof: Y, top: TOP, coping: C.coping, roofCol: C.tar, side: { color: C.common }, edges: E });
    dress(F, hs, p); const west = run(ring, 7, 1), front = [at3(F, 1.2, 0), at3(F, L, 0)]; for (const q of belts) { belt(front, ...q, p); belt(west, ...q, p); }
    turret(T, 1.72, 0, TOP + 0.08, { n: 8, a0: 95, a1: 330, floors: fl, wins: [1, 3, 5, 6], b: "face", color: r, trim: p, f, belts, roof: Y + 0.1 });
    // each bow: a shallow arc of five facets, smooth-shaded, a black cap over it
    for (const c of bows) {
      const w = 2.15, dep = 0.95, R = (w * w + dep * dep) / (2 * dep), a0 = Math.asin(w / R), P = (k) => { const a = -a0 + 2 * a0 * k / 5; return [c + R * Math.sin(a), R * Math.cos(a) - (R - dep)]; }, q = Array.from({ length: 6 }, (_, k) => at3(F, ...P(k))), cen = at3(F, c, -(R - dep));
      for (let k = 0; k < 5; k++) { const E1 = smoothRound(frame(q[k], q[k + 1]), cen), h = k % 2 ? fl.map(([a, b]) => H("sash", 0.05, E1.L - 0.05, a, b, { f })) : k === 2 ? fl.map(([a, b]) => H("sash", 0.12, E1.L - 0.12, a, b, { f })) : []; wall(E1, 0, 11.6, { b: "face", color: r, holes: h, soot: 11.6 }); for (const o of h) { sill(E1, o, p); lintel(E1, o, p); } }
      for (const z of belts.slice(0, 3)) belt(q, ...z, p); const big = Array.from({ length: 9 }, (_, k) => { const a = -a0 * 1.06 + 2.12 * a0 * k / 8; return at3(F, c + (R + 0.35) * Math.sin(a), Math.max(0, (R + 0.35) * Math.cos(a) - (R - dep))); }); sweep(big, [[-0.4, 11.42], [0, 11.42], [0.05, 11.62], [0, 11.68]], "plain", C.coping); flat(big, 11.68, "plain", C.coping); flat(q, 11.42, "plain", C.coping, -1);
    }
    for (const c of doors) { for (const s of [-1, 1]) column(F, c + s * 0.95, 0.3, 0.17, 3.0, 0.16, p); box(F, c - 1.25, c + 1.25, 3.17, 3.7, 0, 0.55, p); box(F, c - 1.35, c + 1.35, 3.7, 3.85, 0, 0.65, C.cream); steps(F, c - 0.75, c + 0.75, 0.6, 0.02, C.stone, 0); crest(F, [[c - 2.0, TOP], [c - 1.2, TOP + 0.45], [c + 1.2, TOP + 0.45], [c + 2.0, TOP]], TOP - 0.05, { color: r, coping: C.coping }); }
    for (const [x, s] of [[180, 7.6], [192.6, 7.6]]) { block(x, -48.5, Y, 2.0, s, 0.3, C.common); block(x, -48.5, Y + 0.3, 1.6, s - 0.4, 0.02, "#2d3034"); } for (const [x, m] of [[173.6, -54.8], [186.5, -54.6]]) { block(x, m, Y, 2.2, 2.0, 0.55, C.coping); block(x, m, Y + 0.55, 1.8, 1.6, 0.06, "#aab6ba"); }
    for (const x of [173.4, 180, 186.4, 192.8]) block(x, -57.8, Y, 0.3, 9, 0.28, C.coping); for (const [x, m] of [[175, -47], [184, -50], [196.5, -49], [183, -58.5], [190, -53], [198, -56]]) vent(x, m, Y, 0.2, 0.8); chimney(186.2, -43.2, Y, 0.9, 1.6); chimney(174, -43.8, Y, 0.9, 1.6);
  }

  /* ==== 3110: red brick, three low floors, two angled bays, black coping ==== */
  {
    const ring = L3110, Y = 9.2, TOP = 9.85, fl = [[1.15, 2.7], [4.0, 5.55], [6.9, 8.4]], f = C.darkFrame, r = C.redWarm, w = (i, a, b, c = 1) => ({ b: "face", color: r, soot: 9.8, holes: fl.map(([p, q]) => H("sash", a, b, p, q, { f, cols: c })) }), L14 = edge(ring, 14).L;
    const E = fill(ring, fl, { 16: w(16, 0.25, 1.75, 2), 0: w(0, 0.75, 2.05, 1), 1: w(1, 0.35, 1.3), 2: { b: "face", color: r }, 12: w(12, 0.3, 1.8, 2), 15: { b: "face", color: r }, 13: { b: "face", color: r }, 11: { b: "face", color: r }, 10: { b: "face", color: r }, 3: { b: "face", color: r, holes: sides(8.8, fl, { gap: 2.9 }) }, 4: { b: "face", color: r }, 5: { b: "face", color: r, holes: fl.map(([p, q]) => H("lite", 0.4, 1.4, p, q)) }, 6: { b: "face", color: r },
      14: { b: "face", color: r, soot: 9.8, holes: [...fl.slice(1).map(([p, q]) => H("sash", 0.4, 1.3, p, q, { f })), ...fl.slice(1).map(([p, q]) => H("sash", 2.4, 3.3, p, q, { f })), H("door", 1.2, 2.5, 0.35, 2.6, { f: C.oak })] } });
    building({ ring, roof: Y, top: TOP, coping: C.coping, roofCol: C.roofWhite, side: { color: C.common }, edges: E }); const line = run(ring, 1, 10);
    for (const y of [0.95, 3.75, 6.65]) belt(line, y, 0.12, 0.04, C.redDeep); belt(line, 8.75, 0.14, 0.05, C.pale); const M = edge(ring, 14); box(M, 0.85, 1.1, 0.17, 2.75, 0, 0.2, C.pale); box(M, 2.6, 2.85, 0.17, 2.75, 0, 0.2, C.pale); box(M, 0.75, 2.95, 2.75, 3.1, 0, 0.45, C.pale); steps(M, 1.15, 2.55, 0.35, 0.05, C.stone, 0);
    chimney(209.6, -69.7, Y, 0.7, 1.0, r); hatch(209.4, -64, Y, 0.9, 0.9, 0.2, "#b06a5c"); for (const [x, m] of [[208, -73], [212, -70], [211, -75], [207, -66]]) vent(x, m, Y);
  }

  /* ==== 3108: pale painted stone front, an angled bay at the right, a porch at the left; tan brick sides ==== */
  {
    const ring = L3108, Y = 12.3, TOP = 13.1, fl = [[1.9, 3.8], [5.3, 7.2], [8.8, 10.6]], f = C.darkFrame, p = C.painted, F = edge(ring, 2), L = F.L;
    const w = (a, b) => ({ b: "plain", color: p, soot: 12.3, holes: [...fl.map(([q, s]) => H("sash", a, b, q, s, { f })), ...cellar(null, [[a + 0.1, b - 0.1]], [0.3, 1.0])] }), top = [H("sash", 0.75, 1.65, 5.3, 7.2, { f }), H("sash", 2.05, 2.95, 5.3, 7.2, { f }), H("sash", 0.75, 1.65, 8.8, 10.6, { f }), H("sash", 2.05, 2.95, 8.8, 10.6, { f })];
    building({ ring, roof: Y, top: TOP, coping: C.clay, roofCol: C.roofGray, side: { color: C.commonWarm }, edges: fill(ring, fl, { 0: w(0.45, 1.55), 1: w(0.45, 1.4), 17: w(0.4, 1.25), 16: { b: "plain", color: p }, 2: { b: "plain", color: p, soot: 12.3, holes: [...top, H("door", 0.8, 1.9, 1.5, 3.75, { f: C.oak }), H("sash", 2.4, 3.3, 1.9, 3.7, { f })] } }) });
    const line = run(ring, 2, 16); for (const q of [[1.2, 0.2, 0.08], [4.6, 0.16, 0.07], [8.1, 0.16, 0.07]]) belt(line, ...q, C.cream); sweep(line, [[0, 11.7], [0.14, 11.78], [0.3, 12.0], [0.3, 12.16], [0, 12.2]], "plain", C.cream); for (const i of [0, 1, 17]) dress(edge(ring, i), fl.map(([q, s]) => H("sash", 0.4, i === 0 ? 1.6 : 1.3, q, s)), C.cream); dress(F, top, C.cream);
    crest(F, [[0.15, TOP], [0.3, TOP + 0.5], [1.85, TOP + 0.95], [3.4, TOP + 0.5], [3.55, TOP]], TOP - 0.1, { b: "plain", color: p, coping: C.cream, cap: 0.12, lip: 0.12 });
    veranda(F, 0.2, 3.35, 1.7, 1.45, 4.0, { color: C.cream, base: C.stone, hip: 0, posts: 2, r: 0.15, stairs: [0.65, 1.95] });
    ac(222.4, -61.5, Y, 1); ac(223.8, -61.7, Y, 0.8); chimney(218.8, -70.5, Y, 0.7, 1.4, C.commonWarm); chimney(226.9, -68, Y, 0.6, 1.2, C.commonWarm); vent(221.5, -74, Y); vent(224, -68, Y); vent(222, -66, Y);
  }

  /* ==== 3104: dark graystone, two floors over a cellar, a porch at the left and an angled bay at the right ==== */
  {
    const ring = [[230.2, -80.6], ...L3104.slice(1, 8)], n = ring.length, F = edge(ring, n - 1), L = F.L, Y = 8.55, TOP = 9.3, fl = [[1.8, 3.7], [5.3, 7.1]], f = C.whiteFrame, g = "#aaa08f";
    const hs = [H("sash", 0.55, 1.35, 5.3, 7.1, { f }), H("sash", 1.7, 2.5, 5.3, 7.1, { f })];
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.roofWhite, side: { color: C.common }, edges: fill(ring, fl, { [n - 1]: { b: "face", color: g, soot: 9, holes: [...hs, H("door", 0.6, 1.7, 1.45, 3.7, { f: C.oak }), H("sash", 2.0, 2.75, 1.9, 3.7, { f })] } }) });
    dress(F, hs, C.stone); const line = run(ring, n - 1, n - 1); for (const q of [[1.2, 0.18, 0.08], [4.6, 0.16, 0.07]]) belt(line, ...q, C.stone); sweep(line, [[0, 7.95], [0.12, 8.0], [0.26, 8.25], [0.26, 8.4], [0, 8.45]], "plain", C.stone); dentils(F, 0.1, 3.0, 7.75, 0.2, 0.12, C.stone, 0.35);
    bay(F, 3.15, L - 0.15, 0.95, 0.85, 0, 9.0, { floors: fl, color: g, trim: C.stone, f, cols: 1, cap: C.coping, lip: 0.24, belts: [[1.2, 0.18, 0.08], [4.6, 0.16, 0.07], [7.95, 0.3, 0.16]] }); veranda(F, 0.1, 2.95, 1.6, 1.4, 3.95, { color: C.stone, hip: 0, posts: 2, r: 0.16, stairs: [0.45, 1.75] }); for (let i = 0; i < 10; i++) box(F, 0.12 + i * 0.3, 0.24 + i * 0.3, 4.38, 4.95, 1.62, 1.76, C.stone, 0.02, 1.62); box(F, 0, 3.05, 4.95, 5.07, 1.55, 1.82, C.stone, 0.02, 1.55);
    hatch(232.5, -66, Y, 1.2, 0.9); chimney(236, -70, Y, 0.6, 1.2); vent(233, -74, Y); vent(231.5, -70, Y); ac(233.4, -62, Y, 0.9);
  }

  /* ==== 3100: red-brown brick two-flat on the corner. Its front is assumed ==== */
  {
    const ring = [[240.05, -80.9], ...L3100.slice(3, 9), [248.5, -80.9]], n = ring.length, F = edge(ring, n - 1), L = F.L, E1 = edge(ring, n - 2), Y = 8.35, TOP = 9.1, fl = [[1.8, 3.6], [5.2, 7.0]], f = C.whiteFrame, r = C.brown;
    const hs = [H("sash", 0.7, 1.6, 5.2, 7.0, { f }), H("sash", 2.2, 3.1, 5.2, 7.0, { f })];
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.roofWhite, side: { color: C.common }, edges: fill(ring, fl, { [n - 1]: { b: "face", color: r, soot: 9, holes: [...hs, H("door", 0.8, 1.9, 1.35, 3.6, { f: C.oak }), H("sash", 2.4, 3.3, 1.8, 3.6, { f })] }, [n - 2]: { b: "face", color: r, holes: sides(E1.L, [...fl, [0.35, 0.9]], { gap: 3.4, w: 0.95 }) } }) });
    dress(F, hs, C.stone); const line = run(ring, n - 1, n - 2); for (const q of [[1.15, 0.18, 0.07], [4.5, 0.16, 0.05], [7.7, 0.2, 0.12]]) belt(line, ...q, C.stone); bay(F, 4.0, L - 0.5, 0.95, 0.95, 0, 8.75, { floors: fl, color: r, trim: C.stone, f, cols: 2, cap: C.coping, belts: [[1.15, 0.18, 0.07], [4.5, 0.16, 0.05], [7.7, 0.2, 0.12]] });
    veranda(F, 0.35, 3.6, 1.7, 1.3, 3.9, { color: C.cream, base: r, hip: 0.6, roofCol: C.coping, posts: 3, r: 0.12, stairs: [0.75, 2.0] }); crest(F, [[1.0, TOP], [2.2, TOP + 0.6], [3.4, TOP]], TOP - 0.05, { color: r, coping: C.stone });
    chimney(247.2, -66, Y, 0.7, 1.4, r); vent(243, -72, Y); vent(244, -64, Y); hatch(242.6, -60, Y, 1.2, 0.9); ac(244.8, -60.5, Y, 0.9); porch(edge(ring, n - 3), 1.2, 5.6, [1.5, 4.8], 2.0);
  }
  /* ---- front yards and side walks, from the walks logan-square draws back past the fronts ---- */
  ground([[93.9, -60.3], [147.6, -60.3], [147.6, -56.6], [93.9, -56.6]]); ground([[93.9, -56.6], [147.6, -56.6], [147.6, -34], [98.8, -34], [98.8, -44], [93.9, -44]], false);
  ground([[202.4, -87.2], [249.3, -87.2], [249.3, -79.3], [202.4, -79.3]]); ground([[202.4, -79.3], [249.3, -79.3], [249.3, -56], [202.4, -56]], false);
  const path = (x, n0, n1, w = 1.5) => box(frame([x - w / 2, n0], [x + w / 2, n0]), 0, w, 0.05, 0.2, 0, n0 - n1, "#c3c0b7", 0.02, 0);
  path(101.15, -59.2, -60.3); path(116.5, -60, -60.3); path(210.55, -80.7, -87.2); path(219.6, -84.6, -87.2); path(231.3, -84.4, -87.2); path(241.4, -84.8, -87.2);
  yardFence([94.1, -60.15], [147.4, -60.15], [[6.2, 7.9], [21.5, 23.3], [34.6, 36.9], [44.4, 46.7]]); yardFence([203.0, -86.9], [249.2, -86.9], [[6.7, 8.4], [15.8, 17.4], [27.5, 29.1], [37.6, 39.2]]);
  K.finish();
  return root;
}
