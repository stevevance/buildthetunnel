// The nine buildings on the west side of Logan Square, Chicago (2534 to 2614 N Kedzie Blvd, without the church between 2606
// and 2614), as they stood in 2020-26: a yellow brick courtyard building, five brick two-flats, the seven-story apartment
// house at Wrightwood Avenue, a graystone house with a red tile roof, and a red brick three-flat. For Chicago Cityscape's
// Development Map. They stand behind the pavement that logan-square draws; minnekirken is the church.
//
// Where the numbers come from (logan-square-west-buildings.md has the full list and the sources):
//   - Outlines: OpenStreetMap. Roof heights: 2022 Cook County LiDAR. Both measured.
//   - Fronts, floors, bays, trim and colors: read by eye from photographs, some from the air and some through trees, within
//     about 0.4 m. 2544's and 2548's lower floors are assumed: trees hide them.
//   - Assumed: back and side walls, most roof units, porches' exact sizes, the wear. No signs, lettering or names.
// About 66,000 triangles and 7 materials.
//
// Local metres, x east, y up, z south, from `origin` [lon, lat]. y = 0 is 181.96 m NAVD88, as in logan-square.
import { shift, bboxOf, flatRings, buildingsKit } from "../logan-square-buildings-kit/logan-square-buildings-kit.js";

export const LOGAN_SQUARE_WEST_BUILDINGS_CENTRE = [-87.7082, 41.92825];
const CENTRE = LOGAN_SQUARE_WEST_BUILDINGS_CENTRE;

/* ---- outlines, [east, north], clockwise (OpenStreetMap ways 163892508, -604, -623, -634, -638, -642, -647, -661, -682) ---- */
const N2534 = [[-41.19, -189.33], [-39.66, -189.34], [-39.64, -185.68], [-11.63, -185.43], [-11.62, -184.21], [-3.4, -184.12], [-3.43, -187.16], [1.6, -187.05], [2.34, -189.64], [2.02, -191.47], [2.16, -193.3], [-4.39, -193.41], [-4.39, -194.32], [-32.09, -194.57], [-31.99, -201.74], [4.84, -201.39], [6.22, -200.34], [7.89, -200.35], [8.94, -201.27], [9.06, -207.07], [8.6, -207.07], [8.57, -211.33], [-0.41, -211.27], [-0.55, -210.2], [-40.88, -210.67]];
const N2544 = [[-21.5, -181.7], [-21.48, -180.48], [-32.45, -180.7], [-32.55, -174], [-30.26, -173.86], [-29.04, -172.8], [-23.71, -172.99], [-22.5, -173.77], [-9.11, -173.56], [-9.01, -180.27], [-10.69, -181.47]];
const N2548 = [[-10.47, -172.03], [-11.38, -171.87], [-12.14, -171.4], [-12.29, -170.95], [-13.66, -170.94], [-14.73, -171.54], [-15.94, -171.53], [-17, -171.21], [-17.46, -170.9], [-22.78, -170.87], [-23.86, -171.63], [-24.93, -171.91], [-26.14, -171.6], [-27.05, -170.99], [-30.1, -171.27], [-30.2, -164.11], [-10.41, -163.64], [-10.29, -168.67], [-9.53, -169.14], [-9.09, -169.9], [-9.09, -170.81], [-9.55, -171.57]];
const N2552 = [[-31.55, -163.18], [-31.68, -159.53], [-29.86, -159.54], [-29.98, -156.03], [-25.57, -155.91], [-24.81, -156.53], [-20.09, -156.41], [-19.33, -155.5], [-13.7, -155.54], [-12.94, -156.15], [-10.05, -156.02], [-9.95, -162.43], [-18.92, -162.66], [-20.13, -161.9], [-24.85, -162.02], [-25.77, -162.92]];
const N2554 = [[-26.02, -155.3], [-31.8, -155.25], [-31.78, -151.9], [-30.1, -151.92], [-30.09, -149.32], [-27.65, -149.34], [-27.64, -148.43], [-25.97, -148.45], [-25.06, -149.06], [-20.34, -148.94], [-19.88, -148.18], [-13.64, -148.08], [-12.89, -148.53], [-10.15, -148.56], [-10.19, -154.95], [-19.47, -154.89], [-20.99, -153.97], [-25.41, -154.39]];
const N2556 = [[-33.12, -148.09], [-33.26, -146.71], [-39.35, -146.82], [-39.45, -139.35], [-30.92, -139.1], [-30.01, -139.73], [-28.33, -138.52], [-26.51, -138.68], [-25.76, -139.45], [-13.42, -139.39], [-12.35, -138.03], [-10.98, -137.88], [-9.16, -138.96], [-8.88, -141.25], [-10.72, -142.91], [-10.59, -147.33], [-20.03, -147.57], [-21.23, -146.35], [-25.5, -146.31], [-25.36, -147.83]];
const N2600 = [[-48.09, -114.45], [-48.16, -102.56], [-15.13, -102.2], [-15.11, -99.75], [-5.23, -99.52], [-5.03, -113.85]];
const N2606 = [[-33.57, -96.59], [-33.68, -88.19], [-27.43, -88.16], [-27.34, -89.52], [-22.61, -89.42], [-21.35, -88.56], [-10.69, -88.39], [-10.63, -90.83], [-9.57, -90.89], [-9.5, -96.22]];
const N2614 = [[-15.83, -73.38], [-17.05, -72.46], [-25.57, -72.55], [-25.56, -71.17], [-29.97, -71.3], [-30.11, -68.86], [-28.13, -68.72], [-28.26, -65.68], [-8.78, -65.35], [-8.8, -67.94], [-7.59, -68.87], [-7.45, -71.01], [-8.52, -72.22], [-12.94, -72.18], [-13.71, -73.25]];
const RINGS = [N2534, N2544, N2548, N2552, N2554, N2556, N2600, N2606, N2614];

export const LOGAN_SQUARE_WEST_BUILDINGS_BBOX = bboxOf(RINGS, 4.5);
export function loganSquareWestBuildingsFootprints(origin = CENTRE) { return flatRings(RINGS, origin); }
export const loganSquareWestBuildingsSite = loganSquareWestBuildingsFootprints;

const C = {
  yellow: "#d3b987", yellowDeep: "#bfa676", tower: "#a76a5d", towerDeep: "#97594d", orangeRed: "#b98067", brown: "#96746a", brownDark: "#8b6d65", brownRed: "#9f7265", red: "#a4584d", gray: "#b9b1a4",
  common: "#b39c80", commonGray: "#a49c90", clay: "#94705d", stone: "#cdc5b4", cream: "#dcd6c4", terra: "#ddd8ca", whiteFrame: "#dddcd6", darkFrame: "#45474a", brownFrame: "#5a4038", black: "#3e4043", iron: "#404347", metal: "#a7abab", wood: "#7d5b48", oak: "#8a5a3a", lap: "#c0a874",
  tile: "#a24a42", greenTile: "#4f7f69", roofGray: "#c3c6c8", roofWhite: "#d5d7d6", roofDark: "#77746f", coping: "#5a5452",
};

export function buildLoganSquareWestBuildings({ THREE, origin = CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "logan-square-west-buildings"; const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const K = buildingsKit(THREE, root, C, 2606), { edge, run, box, block, wall, sweep, crest, flat, building, H, sill, lintel, pipe, ac, vent, chimney, hatch, even, sides, archTrim, ground, yardFence, frame, dentils, rail, belt, steps, face3, at3, turret, bay, veranda, porch } = K;
  const fill = (ring, floors, given, opt = {}) => { const E = {}; ring.forEach((_, i) => { if (!(i in given)) E[i] = { holes: sides(edge(ring, i).L, floors, opt) }; }); return { ...E, ...given }; };
  const dress = (F, hs, c) => hs.forEach((h) => { sill(F, h, c); if (!h.arch) lintel(F, h, c); });
  const cellar = (list, y = [0.35, 0.95]) => list.map(([a, b]) => H("lite", a, b, y[0], y[1], { f: C.darkFrame }));

  /* ==== 2534-2542: a yellow brick courtyard building, three floors over a cellar, stone balustrades on its two front wings ==== */
  {
    const ring = N2534, n = ring.length, Y = 12.25, TOP = 13.05, fl = [[1.8, 3.6], [5.3, 7.1], [8.8, 10.6]], f = C.brownFrame, y = C.yellow, face = {};
    const win = (list, o = {}) => ({ b: "face", color: y, soot: 12.4, ...o, holes: [...list.flatMap(([a, b, c = 1]) => fl.map(([p, q]) => H("sash", a, b, p, q, { f, cols: c }))), ...cellar(list.map(([a, b]) => [a + 0.1, b - 0.1])), ...(o.more || [])] });
    // the north wing's end, the south wing's end, and the walls round the court
    face[7] = win([[0.75, 1.95]]); face[8] = win([[0.4, 1.45]]); face[9] = win([[0.4, 1.45]]); face[6] = win([[0.9, 1.9], [3.0, 4.2]]);
    face[15] = win([[0.35, 1.35]]); face[16] = win([[0.35, 1.3]]); face[17] = win([[0.2, 1.15]]); face[18] = win([[0.7, 1.7], [2.3, 4.1, 2], [4.6, 5.4]]); face[20] = win([[0.7, 1.7], [2.4, 3.5]]); face[21] = win([[1.2, 2.2], [4.0, 5.0], [6.8, 7.8]]); face[19] = win([]);
    const doors = (L, list) => list.map((c) => H("door", c - 0.65, c + 0.65, 0.3, 2.7, { f: C.oak }));
    for (const i of [10, 12, 13, 14]) { const L = edge(ring, i).L, ds = i === 13 ? [3.6] : i === 12 ? [7, 20] : i === 14 ? [9, 22, 33] : []; const m = Math.max(1, Math.round(L / 2.6)); face[i] = { b: "face", color: y, soot: 12.4, holes: [...even(0.3, L - 0.3, m, 1.0).filter(([a, b]) => !ds.some((c) => Math.abs((a + b) / 2 - c) < 1.3)).flatMap(([a, b]) => fl.map(([p, q]) => H("lite", a, b, p, q))), ...doors(L, ds)] }; }
    building({ ring, roof: Y, top: TOP, coping: C.cream, roofCol: C.roofWhite, side: { color: C.common }, edges: fill(ring, fl, face, { gap: 2.9 }) });
    for (const [i, j] of [[10, 6], [21, 14]]) { const line = run(ring, i, j); for (const [h, t, o] of [[1.15, 0.2, 0.07], [4.7, 0.14, 0.05], [11.35, 0.26, 0.14]]) belt(line, h, t, o, C.cream); }
    for (const i of [6, 7, 8, 9, 15, 16, 17, 18, 20]) { const F = edge(ring, i); dress(F, (face[i].holes || []).filter((h) => h.t === "sash"), C.cream); if (F.L > 2) { box(F, 0.5, F.L - 0.5, TOP + 0.55, TOP + 0.68, -0.28, 0.04, C.cream, 0.02, -0.28); for (let k = 0; k * 0.3 < F.L - 1.2; k++) box(F, 0.6 + k * 0.3, 0.74 + k * 0.3, TOP + 0.07, TOP + 0.55, -0.2, -0.05, C.cream, 0.02, -0.2); } for (const u of [0.05, F.L - 0.05]) box(F, u - 0.28, u + 0.28, TOP + 0.05, TOP + 0.75, -0.3, 0.05, C.cream, 0.02, -0.3); }
    // brown roof decks with rails, and rows of cooling units (from the aerials)
    for (const [x, m, w, d] of [[-24.2, -187.9, 5.2, 4.2], [-12.4, -189, 5, 6.5], [-37.2, -194.6, 6, 4.8], [-24.5, -207, 5.2, 4.8], [-0.4, -207, 5, 5]]) { block(x, m, Y + 0.25, w, d, 0.14, C.wood); for (const s of [-1, 1]) { block(x, m + s * d / 2, Y + 1.25, w, 0.07, 0.07, C.wood); block(x + s * w / 2, m, Y + 1.25, 0.07, d, 0.07, C.wood); for (let k = 0; k <= 4; k++) { block(x - w / 2 + k * w / 4, m + s * d / 2, Y + 0.3, 0.08, 0.08, 1.0, C.wood); block(x + s * w / 2, m - d / 2 + k * d / 4, Y + 0.3, 0.08, 0.08, 1.0, C.wood); } } block(x + 0.4, m, Y + 0.4, 1.3, 0.8, 0.7, "#8a8d8c"); block(x - w / 2 + 0.7, m + d / 2 - 0.7, Y + 0.05, 1.6, 1.2, 2.3, C.commonGray); }
    for (const [x, m] of [[-32, -188], [-30.6, -188], [-18.5, -190.5], [-17.2, -190.5], [-5.5, -190], [-32, -205], [-30.7, -205], [-17.8, -204], [-16.5, -204], [-10, -206.5], [-8.7, -206.5], [-36, -201.5]]) ac(x, m, Y, 0.85); for (const [x, m] of [[-34, -191.5], [-7, -187.5], [-14, -208], [3.5, -204]]) vent(x, m, Y);
    // the court's walk
    ground([[-32.05, -201.7], [-5.4, -201.5], [-5.4, -194.4], [-32.05, -194.5]]); flat([[-31.9, -197.2], [-31.9, -199.2], [9.0, -198.9], [9.0, -196.9]], 0.215, "plain", "#c4c0b6"); for (let k = 0; k < 9; k++) for (const s of [-1, 1]) block(-29 + k * 3.6, -198.0 + s * 2.1, 0, 2.9, 1.0, 0.7 + (k * 7 % 3) * 0.06, k % 2 ? "#6b8450" : "#728c55"); porch(edge(ring, 24), 3, 7.5, [4.2, 7.7], 1.9);
  }

  /* ---- the two-flats: a flat or shaped front, a porch on one side, a bay or a tower on the other ---- */
  const flats2 = [[1.8, 3.65], [5.25, 7.05]], belts2 = [[1.2, 0.18, 0.07], [4.5, 0.16, 0.06], [7.6, 0.18, 0.08]];
  const pair = (F, L, a, b, o) => { const hs = [H("sash", a, a + 0.95, 5.25, 7.05, o), H("sash", b, b + 0.95, 5.25, 7.05, o)]; return hs; };

  /* ==== 2544: red-brown brick, a rounded left corner (assumed below the trees) ==== */
  {
    const T = [-10.35, -179.95], ring = [[-10.9, -181.4], ...N2544.slice(0, 9), [-9.01, -180.2]], n = ring.length, F = edge(ring, 9), L = F.L, Y = 8.65, TOP = 9.3, f = C.whiteFrame, r = C.brownRed;
    const hs = pair(F, L, 2.8, 4.7, { f });
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.roofWhite, side: { color: C.common }, edges: fill(ring, flats2, { 9: { b: "face", color: r, soot: 9, holes: [...hs, H("door", 4.7, 5.8, 1.45, 3.65, { f: C.oak }), H("sash", 2.9, 3.9, 1.85, 3.65, { f }), ...cellar([[2.9, 3.8]])] }, 10: { b: "face", color: r } }) });
    dress(F, [...hs], C.stone); for (const q of belts2) belt(run(ring, 9, 9), ...q, C.stone); turret(T, 1.45, 0, TOP + 0.12, { n: 7, a0: 205, a1: 400, floors: flats2, wins: [2, 4, 6], color: r, trim: C.stone, f, belts: [...belts2, [8.7, 0.2, 0.12]], roof: Y });
    veranda(F, 2.55, L - 0.15, 1.7, 1.4, 3.85, { color: C.stone, base: r, hip: 0.55, roofCol: C.coping, posts: 3, stairs: [4.55, 5.9] }); chimney(-20, -174.4, Y, 0.6, 1.2); vent(-16, -177, Y); vent(-26, -176, Y); hatch(-22, -178.5, Y, 1.2, 0.9); porch(edge(ring, 3), 0.8, 4.8, [1.5, 4.9], 1.9);
  }
  /* ==== 2548: dark red-brown brick, a slim corner tower with a black pointed roof ==== */
  {
    const T = [-10.55, -170.35], ring = [[-10.9, -171.75], ...N2548.slice(1, 17), [-10.32, -170.6]], n = ring.length, F = edge(ring, 16), L = F.L, Y = 8.65, TOP = 9.3, f = C.whiteFrame, r = C.brown;
    const hs = pair(F, L, 1.9, 4.4, { f });
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.roofWhite, side: { color: C.common }, crested: [16], edges: fill(ring, flats2, { 16: { b: "face", color: r, soot: 9, holes: [...hs, H("door", 4.6, 5.7, 1.45, 3.65, { f: C.oak }), H("sash", 2.2, 3.4, 1.85, 3.65, { f }), ...cellar([[2.3, 3.2]])] }, 17: { b: "face", color: r } }) });
    crest(F, [[0, 9.35], [2.2, 9.35], [2.21, 9.6], [2.7, 9.75], [3.9, 10.35], [5.1, 9.75], [5.6, 9.6], [5.61, 9.35], [L, 9.35]], Y, { color: r, coping: C.stone });
    dress(F, [...hs], C.stone); for (const q of belts2) belt(run(ring, 16, 16), ...q, C.stone); turret(T, 1.5, 0, 9.5, { n: 7, a0: 200, a1: 410, floors: flats2, wins: [1, 3, 5], color: r, trim: C.stone, f, belts: [...belts2, [8.7, 0.24, 0.12]], crown: "cone", coneCol: C.coping, cone: 2.5 });
    veranda(F, 2.0, L - 0.15, 1.7, 1.4, 3.85, { color: C.stone, base: r, hip: 0.6, roofCol: C.coping, posts: 3, stairs: [4.5, 5.85] }); chimney(-19, -164.5, Y, 0.6, 1.3); vent(-15, -167, Y); vent(-24, -168, Y); hatch(-23, -166, Y, 1.2, 0.9); porch(edge(ring, 14), 1.0, 5.2, [1.5, 4.9], 1.9);
  }
  /* ==== 2552: brown brick, a straight pale cornice, an angled bay and a porch ==== */
  {
    const ring = N2552, F = edge(ring, 10), L = F.L, Y = 8.6, TOP = 9.35, f = C.whiteFrame, r = C.brownDark, hs = pair(F, L, 3.7, 5.15, { f });
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.roofWhite, side: { color: C.common }, edges: fill(ring, flats2, { 10: { b: "face", color: r, soot: 9, holes: [...hs, H("door", 4.9, 6.0, 1.45, 3.65, { f: C.oak }), H("sash", 3.65, 4.5, 1.85, 3.65, { f })] } }) });
    const line = run(ring, 10, 10); dress(F, hs, C.stone); for (const q of belts2) belt(line, ...q, C.stone); sweep(line, [[0, 8.45], [0.16, 8.5], [0.34, 8.8], [0.34, 8.95], [0, 9.0]], "plain", C.cream); dentils(F, 0.1, L - 0.1, 8.25, 0.2, 0.14, C.cream, 0.4);
    bay(F, 0.25, 3.3, 1.0, 0.95, 0, 8.4, { floors: flats2, color: r, trim: C.stone, f, cols: 1, cap: C.coping, belts: belts2 }); veranda(F, 3.45, L - 0.05, 1.7, 1.4, 3.85, { color: C.stone, base: r, hip: 0.5, roofCol: C.coping, posts: 2, r: 0.17, stairs: [4.75, 6.0] });
    chimney(-20, -157.2, Y, 0.6, 1.2); vent(-15, -159, Y); vent(-23, -159, Y); hatch(-27, -158, Y, 1.3, 1); porch(edge(ring, 0), 0.2, 3.4, [1.5, 4.9], 1.8);
  }
  /* ==== 2554: dark brown brick, a curved gable with a round medallion, an angled bay at the right, tall front steps ==== */
  {
    const ring = N2554, F = edge(ring, 13), L = F.L, Y = 8.6, TOP = 9.3, f = C.whiteFrame, r = C.brownDark, hs = [H("sash", 0.8, 1.7, 5.4, 7.0, { f }), H("sash", 1.95, 2.5, 5.4, 7.0, { f })];
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.roofWhite, side: { color: C.common }, crested: [13], edges: fill(ring, flats2, { 13: { b: "face", color: r, soot: 9, holes: [...hs, H("door", 1.5, 2.6, 1.45, 3.75, { f: C.oak }), ...cellar([[0.5, 1.2]])] } }) });
    const g = [[0, 9.4], [0.7, 9.4], [0.71, 9.75], [1.9, 9.8], [2.3, 10.0], [2.6, 10.35], [2.95, 10.6], [3.2, 10.65], [3.45, 10.6], [3.8, 10.35], [4.1, 10.0], [4.5, 9.8], [5.68, 9.75], [5.69, 9.4], [L, 9.4]]; crest(F, g, Y, { color: r, coping: C.stone });
    for (const [q, d, k] of [[0.42, 0.06, C.stone], [0.26, 0.09, r]]) for (let i = 0; i < 16; i++) { const a = i / 8 * Math.PI, b = (i + 1) / 8 * Math.PI; K.quad("plain", [F.at(3.2, 9.95, d), F.at(3.2 + q * Math.cos(a), 9.95 + q * Math.sin(a), d), F.at(3.2 + q * Math.cos(b), 9.95 + q * Math.sin(b), d)], [F.nx, 0, F.nz], K.zero, k); }
    dress(F, hs, C.stone); for (const q of [...belts2, [8.55, 0.18, 0.16]]) belt(run(ring, 13, 13), ...q, C.stone); bay(F, 3.05, L - 0.25, 1.0, 0.95, 0, 8.3, { floors: flats2, color: r, trim: C.stone, f, cols: 2, cap: C.coping, belts: belts2 });
    box(F, 1.2, 2.9, 0, 1.4, 0.002, 1.3, r, 0.02, 0.002); box(F, 1.15, 2.95, 1.4, 1.5, 0, 1.35, C.stone, 0.02, 0.002); steps(F, 1.45, 2.65, 1.4, 1.3, C.stone); box(F, 1.2, 1.4, 3.85, 4.2, 0, 0.5, C.stone); box(F, 2.7, 2.9, 3.85, 4.2, 0, 0.5, C.stone); box(F, 1.05, 3.02, 4.2, 4.42, 0, 0.75, C.stone);
    chimney(-15.5, -148.8, Y, 0.6, 1.2); vent(-13, -152, Y); vent(-22, -152, Y); hatch(-26, -151, Y, 1.3, 1); ac(-18, -151, Y, 0.9); porch(edge(ring, 1), 0.2, 3.1, [1.5, 4.9], 1.8);
  }
  /* ==== 2556: brown brick on the corner, a round tower under a green pointed roof, green tile over the front, a green-roofed porch ==== */
  {
    const T = [-10.75, -139.75], ring = [...N2556.slice(0, 10), [-10.8, -139.36], [-10.65, -142.9], ...N2556.slice(15)], F = edge(ring, 11), L = F.L, Y = 8.55, TOP = 9.15, f = C.whiteFrame, r = C.brown, i0 = 11, Nw = edge(ring, 9), mid = [[1.8, 3.65], [5.25, 7.05]];
    const hs = [H("sash", 0.6, 1.9, 5.35, 6.95, { f, cols: 2 }), H("sash", 2.5, 3.1, 5.6, 6.8, { f })];
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.roofWhite, side: { color: C.common }, crested: [11], edges: fill(ring, mid, { 11: { b: "face", color: r, soot: 8.5, holes: [...hs, H("door", 1.6, 2.7, 1.45, 3.65, { f: C.oak }), H("sash", 0.4, 1.2, 1.85, 3.65, { f })] }, 10: { b: "face", color: r, holes: [] }, 9: { b: "face", color: r, holes: sides(Nw.L, [...mid, [0.35, 0.9]], { gap: 2.6, z: 2.2 }) }, 8: { b: "face", color: r }, 7: { b: "face", color: r }, 6: { b: "face", color: r, holes: mid.map(([p, q]) => H("sash", 0.35, 1.45, p, q, { f })) }, 5: { b: "face", color: r } }) });
    const line = run(ring, 11, 8); dress(F, hs, C.stone); for (const q of [[1.2, 0.22, 0.07], [4.5, 0.26, 0.06], [7.55, 0.26, 0.08]]) belt(line, ...q, C.stone);
    turret(T, 1.95, 0, 10.0, { n: 10, a0: 170, a1: 460, floors: mid, wins: [3, 5, 7], color: r, trim: C.stone, f, belts: [[1.2, 0.22, 0.07], [4.5, 0.26, 0.06], [7.55, 0.26, 0.08], [9.1, 0.2, 0.1], [9.75, 0.2, 0.18]], crown: "cone", coneCol: C.greenTile, cone: 2.75 });
    { const a = at3(F, -0.05, 0.4), b = at3(F, L - 1.2, 0.4), c = at3(F, L - 1.2, -1.3), d = at3(F, -0.05, -1.3); face3("roof", [[...a, 8.1], [...b, 8.1], [...c, 9.5], [...d, 9.5]], C.greenTile, 3); box(F, -0.05, L - 1.2, 7.95, 8.1, 0, 0.42, C.cream, 0.02, 0.002); K.quad("common", [F.at(-0.05, Y, -1.3), F.at(L - 1.2, Y, -1.3), F.at(L - 1.2, 9.5, -1.3), F.at(-0.05, 9.5, -1.3)], [-F.nx, 0, -F.nz], [[0, 0], [2.7, 0], [2.7, 0.6], [0, 0.6]], C.common); K.quad("face", [F.at(-0.05, 7.9, 0.4), F.at(-0.05, 8.1, 0.4), F.at(-0.05, 9.5, -1.3), F.at(-0.05, 7.9, -1.3)], [-F.ux, 0, -F.uz], K.zero, r); }
    veranda(F, 0.1, 3.75, 1.9, 1.4, 3.9, { color: C.cream, base: C.stone, hip: 0.75, roofCol: C.greenTile, posts: 3, r: 0.13, stairs: [0.5, 1.9] });
    building({ ring: [[-39.35, -146.75], [-39.45, -139.35], [-31.0, -139.15], [-31.1, -146.7]], roof: 3.4, top: 3.9, coping: C.cream, roofCol: C.roofDark, gone: [2], side: { color: C.common } });
    block(-32.4, -145.1, Y, 3.6, 3.2, 2.7, C.commonGray); K.quad("roof", [[-34.3, Y + 2.72, 143.4], [-30.5, Y + 2.72, 143.4], [-30.5, Y + 2.72, 146.8], [-34.3, Y + 2.72, 146.8]], [0, 1, 0], [[0, 0], [0.6, 0], [0.6, 0.6], [0, 0.6]], C.roofWhite); block(-30.55, -145.1, Y + 0.05, 0.06, 0.95, 2.1, C.whiteFrame);
    ac(-22, -143.6, Y, 1.1); ac(-20.4, -143.6, Y, 0.9); chimney(-17.5, -140.2, Y, 0.7, 1.6, r); vent(-15, -144.5, Y); vent(-25, -142, Y);
  }

  /* ==== 2600 N Kedzie: seven stories, red-orange brick in a frame of cream terra cotta, a stone ground floor ==== */
  {
    const ring = N2600, Y = 21.05, TOP = 21.95, F = edge(ring, 4), S = edge(ring, 5), L = F.L, SL = S.L, f = C.whiteFrame, t = C.terra, r = C.tower, fl = Array.from({ length: 6 }, (_, k) => [4.35 + k * 2.88, 6.1 + k * 2.88]);
    const fw = [], pairs = [5.0, 9.3]; for (const [a, b] of fl) { fw.push(H("sash", 1.45, 2.45, a, b, { f }), H("sash", L - 2.45, L - 1.45, a, b, { f })); for (const c of pairs) for (const s of [-1, 1]) fw.push(H("sash", c + s * 0.62 - 0.5, c + s * 0.62 + 0.5, a, b, { f })); }
    const arches = [3.0, 7.15].map((c) => H("sash", c - 0.95, c + 0.95, 0.9, 3.05, { f: C.whiteFrame, cols: 3, arch: 0.45, split: 0 })), base = [[3.7, C.stone, "plain"]];
    // the long south side: strips at both ends, two columns of paired windows with small balconies, plain windows between
    const sw = [], bal = [12.6, 34.2], sPairs = bal, singles = [4.6, 6.9, 9.2, 16.0, 18.4, 20.8, 23.2, 25.6, 28.0, 30.4, 37.6, 39.6].map((u, i) => [SL - 43.1 + u, i % 3 === 1 ? 0.34 : 0.5]);
    for (const [a, b] of fl) { for (const u of [1.9, SL - 1.9]) sw.push(H("sash", u - 0.45, u + 0.45, a, b, { f })); for (const c of sPairs) for (const s of [-1, 1]) sw.push(H("lite", c + s * 0.6 - 0.48, c + s * 0.6 + 0.48, a, b)); for (const [c, w] of singles) sw.push(H("lite", c - w, c + w, w < 0.4 ? a + 0.6 : a, b)); }
    const sg = [...even(3.6, SL - 3.6, 13, 1.1).filter((_, i) => i !== 3).map(([a, b]) => H("lite", a, b, 1.2, 2.8)), H("sash", 1.3, 2.4, 1.0, 2.95, { f, arch: 0.4 }), H("sash", SL - 2.5, SL - 1.2, 0.9, 3.05, { f, arch: 0.4 }), H("door", 12.0, 13.4, 0.17, 2.7, { f: C.oak })];
    const rear = Array.from({ length: 7 }, (_, k) => [k ? 4.35 + (k - 1) * 2.88 : 1.2, k ? 6.0 + (k - 1) * 2.88 : 2.7]);
    building({ ring, roof: Y, top: TOP, coping: t, roofCol: C.roofDark, side: { color: C.commonGray, soot: 99 }, edges: { 4: { b: "face", color: r, bands: base, soot: 21.6, holes: [...fw, ...arches, H("door", 10.6, 12.2, 0.17, 3.0, { f: C.whiteFrame, arch: 0.45 }), H("sash", 9.0, 9.9, 1.0, 2.8, { f })] }, 5: { b: "face", color: C.orangeRed, bands: [[3.7, C.orangeRed]], soot: 21.6, holes: [...sw, ...sg] },
      3: { b: "face", color: r, soot: 21.6, holes: rear.slice(1).map(([a, b]) => H("lite", 1.3, 2.3, a, b)) }, 2: { b: "face", color: r }, 1: { color: C.commonGray, soot: 99, holes: sides(edge(ring, 1).L, rear, { gap: 2.75, w: 1.0 }) }, 0: { color: C.commonGray, soot: 99, holes: sides(edge(ring, 0).L, rear, { gap: 3.0 }) } } });
    const both = run(ring, 5, 4).slice(0, 3); const line = [at3(S, 0, 0), at3(S, SL, 0), at3(F, L, 0)];
    sweep(line, [[0, 3.55], [0.12, 3.6], [0.2, 3.8], [0.1, 3.9], [0, 3.95]], "plain", C.stone); sweep(line, [[0, 19.95], [0.1, 20.0], [0.12, 20.2], [0.3, 20.35], [0.3, 20.48], [0, 20.55]], "plain", t); belt([at3(F, 0, 0), at3(F, L, 0)], 0.1, 0.7, 0.1, C.stone);
    // cream strips with a red band beside them, tops with little finials
    const strip = (W, u0, u1) => { for (let k = 0; k < 6; k++) { const top = k < 5 ? 6.1 + k * 2.88 + 1.13 : 19.95; box(W, u0, u1, 6.1 + k * 2.88, top, -0.002, 0.08, t); box(W, (u0 + u1) / 2 - 0.32, (u0 + u1) / 2 + 0.32, 6.3 + k * 2.88, top - 0.2, 0.08, 0.11, C.stone, 0.02, 0.08); } for (const [a, b] of [[u0, (u0 + u1) / 2 - 0.5], [(u0 + u1) / 2 + 0.5, u1]]) box(W, a, b, 3.95, 19.95, -0.002, 0.075, t); };
    strip(F, 1.0, 2.9); strip(F, L - 2.9, L - 1.0); strip(S, SL - 2.75, SL - 1.05); strip(S, 1.05, 2.75);
    for (const [W, spans] of [[F, [[0, 3.3], [L - 3.3, L]]], [S, [[SL - 3.2, SL], [0, 3.2]]]]) for (const [a, b] of spans) { box(W, a - 0.04, b + 0.04, 20.56, 22.85, -0.34, 0.04, r, 0.01, -0.34); box(W, a - 0.08, b + 0.08, 22.85, 23.0, -0.4, 0.1, t, 0.02, -0.4); for (const u of [a + 0.2, (a + b) / 2, b - 0.2]) { box(W, u - 0.14, u + 0.14, 22.2, 23.35, -0.1, 0.12, t, 0.02, -0.1); } box(W, a + 0.05, a + 0.3, 3.95, 19.95, -0.002, 0.03, C.towerDeep); }
    for (const c of pairs) for (const [a, b] of fl) { box(F, c - 1.35, c + 1.35, a - 0.34, a - 0.16, 0, 0.5, t); for (const s of [-1, 0, 1]) box(F, c + s * 1.1 - 0.09, c + s * 1.1 + 0.09, a - 0.62, a - 0.34, 0, 0.32, t); rail(F, c - 1.28, c + 1.28, a - 0.16, 0.44, 0.55, 0.3); }
    for (const c of bal) { for (const [a] of fl) { box(S, c - 1.3, c + 1.3, a - 0.34, a - 0.16, 0, 0.45, C.stone); rail(S, c - 1.22, c + 1.22, a - 0.16, 0.4, 0.5, 0.4); } box(S, c - 1.7, c + 1.7, 20.56, 22.4, -0.34, 0.04, r, 0.01, -0.34); box(S, c - 1.75, c + 1.75, 22.4, 22.52, -0.38, 0.1, t, 0.02, -0.38); for (const s of [-1, 1]) box(S, c + s * 1.55 - 0.13, c + s * 1.55 + 0.13, 22.0, 22.85, -0.1, 0.12, t, 0.02, -0.1); }
    dress(S, sw.filter((h) => h.t === "lite"), C.stone); arches.forEach((h) => archTrim(F, h, C.cream, 0.18, 0.08, 1.2, 8)); archTrim(F, { u0: 10.6, u1: 12.2, y1: 3.0, arch: 0.45 }, C.cream, 0.25, 0.15, 2.3, 8); for (let k = 1; k < 7; k++) box(F, 0, L, 0.85 + k * 0.38, 0.87 + k * 0.38, -0.002, 0.012, "#b6ad9b");
    // back walls: the frame's pale bands, the stair and tank house, a chimney, vents
    const W1 = edge(ring, 1); for (let k = 0; k < 7; k++) box(W1, 0, W1.L, 3.6 + k * 2.88, 3.85 + k * 2.88, -0.002, 0.03, "#b8b0a2"); block(-12, -106.2, Y, 4.6, 4.6, 3.0, "#d9d8d3"); block(-12, -106.2, Y + 3.0, 4.6, 4.6, 1.1, r); flat([[-14.3, -108.5], [-14.3, -103.9], [-9.7, -103.9], [-9.7, -108.5]], Y + 4.11, "roof", C.roofDark); block(-14.2, -110.4, Y, 2.6, 2.4, 1.6, "#cfcec8"); chimney(-46.8, -103.6, Y, 1.3, 3.0, C.orangeRed);
    for (const [x, m] of [[-20, -112], [-27, -106], [-33, -111], [-40, -105.5], [-43, -112], [-24, -104]]) vent(x, m, Y, 0.22, 0.9); hatch(-30, -108, Y, 1.4, 1.0); hatch(-18.5, -105, Y, 1.6, 1.0); pipe(W1, 9.2, 20.8, "#7d7f7e");
  }

  /* ==== 2606: a gray stone house, red tile hipped roof with deep eaves, a tiled porch at the right ==== */
  {
    const ring = [[-33.57, -96.45], [-33.68, -88.19], [-27.43, -88.16], [-27.34, -89.52], [-22.61, -89.42], [-21.35, -88.56], [-10.69, -88.39], [-10.55, -96.3]], F = edge(ring, 6), L = F.L, Y = 8.4, f = C.whiteFrame, g = C.gray, T1 = 8.75, fl = [[1.85, 3.65], [5.3, 7.0]];
    const hs = [H("sash", 4.3, 5.2, 5.3, 7.0, { f }), H("sash", 6.0, 6.9, 5.3, 7.0, { f })];
    building({ ring, roof: Y, top: T1, coping: C.clay, roofCol: C.roofDark, side: { color: C.common }, crested: [6], edges: fill(ring, fl, { 6: { b: "plain", color: g, soot: 8.2, holes: [...hs, H("door", 5.7, 6.9, 1.35, 3.6, { f: C.oak }), H("sash", 4.2, 5.2, 1.85, 3.6, { f })] } }) });
    dress(F, hs, C.stone); for (const q of [[1.15, 0.18, 0.08], [4.4, 0.16, 0.06]]) belt(run(ring, 6, 6), ...q, C.stone);
    bay(F, 0.25, 3.55, 1.05, 1.0, 0, 8.05, { floors: fl, b: "plain", color: g, trim: C.stone, f, cols: 1, cap: C.tile, lip: 0.05, belts: [[1.15, 0.18, 0.08], [4.4, 0.16, 0.06]] });
    // the hipped roof covers the front 5 m, its peak near the front (LiDAR: eaves 8.2 m, peak 10.8 m)
    { const q = (u, d) => at3(F, u, d), a = q(-0.35, 1.45), b = q(L + 0.35, 1.45), c = q(L + 0.35, -5.2), d = q(-0.35, -5.2), p = q(L / 2, -1.9), e = 8.25, h = 10.85; for (const [m, n] of [[a, b], [b, c], [c, d], [d, a]]) face3("roof", [[...m, e], [...n, e], [...p, h]], C.tile, 2.2); sweep([d, a, b, c], [[-1.2, e - 0.24], [0, e - 0.24], [0.03, e - 0.02], [0, e]], "plain", C.cream); flat([a, b, c, d], e - 0.24, "plain", C.cream, -1); }
    veranda(F, 3.8, L - 0.05, 2.1, 1.3, 3.9, { color: C.stone, base: g, hip: 1.0, roofCol: C.tile, posts: 3, r: 0.17, stairs: [5.6, 7.0] });
    chimney(-20, -89.2, Y, 0.7, 1.7); vent(-24, -93, Y); vent(-18, -95, Y); hatch(-27, -92, Y, 1.3, 1); porch(edge(ring, 0), 2.0, 6.4, [1.4, 4.7], 2.0);
  }

  /* ==== 2614: red brick three-flat, an angled bay at the left, a curved gable, a columned porch at the right ==== */
  {
    const ring = N2614, Y = 11.7, TOP = 12.35, fl = [[1.85, 3.7], [5.25, 7.05], [8.65, 10.45]], f = C.whiteFrame, r = C.red, F8 = edge(ring, 8), w = (a, b) => ({ b: "face", color: r, soot: 11.6, holes: [...fl.map(([p, q]) => H("sash", a, b, p, q, { f })), ...cellar([[a + 0.1, b - 0.1]])] });
    // OpenStreetMap's front: the bay is edges 9 to 11, the flat part with the door edge 8
    building({ ring, roof: Y, top: TOP, coping: C.cream, roofCol: C.roofWhite, side: { color: C.common }, crested: [10], edges: fill(ring, fl, { 9: w(0.3, 1.2), 10: w(0.4, 1.75), 11: w(0.35, 1.25), 8: { b: "face", color: r, soot: 11.6, holes: [...fl.slice(1).map(([p, q]) => H("sash", 0.7, 1.75, p, q, { f })), H("door", 0.6, 1.8, 1.45, 3.7, { f: C.oak })] }, 2: { b: "plain", color: C.lap }, 3: { b: "plain", color: C.lap, holes: sides(4.4, fl, { gap: 2.2 }) }, 4: { b: "plain", color: C.lap, holes: fl.map(([p, q]) => H("lite", 0.7, 1.7, p, q)) }, 5: { b: "plain", color: C.lap }, 6: { b: "plain", color: C.lap, holes: fl.map(([p, q]) => H("lite", 0.8, 2.2, p, q, { cols: 2 })) } }) });
    const line = run(ring, 11, 8), F10 = edge(ring, 10); for (const q of [[1.2, 0.2, 0.07], [4.5, 0.14, 0.05], [7.9, 0.14, 0.05], [11.1, 0.28, 0.16]]) belt(line, ...q, C.cream); dentils(F8, 0.1, 2.5, 10.9, 0.2, 0.12, C.cream, 0.35); for (const i of [8, 9, 10, 11]) dress(edge(ring, i), fl.slice(i === 8 ? 1 : 0).map(([p, q]) => H("sash", i === 8 ? 0.7 : 0.35, i === 10 ? 1.8 : i === 8 ? 1.75 : 1.2, p, q)), C.cream);
    crest(F10, [[0, 12.4], [0.2, 12.45], [0.45, 12.9], [0.75, 13.2], [1.07, 13.28], [1.4, 13.2], [1.7, 12.9], [1.95, 12.45], [F10.L, 12.4]], Y, { color: r, coping: C.cream }); box(F10, 0.85, 1.3, 12.35, 12.85, 0, 0.06, C.cream);
    veranda(F8, 0.1, 2.5, 1.2, 1.4, 3.95, { tread: 0.19, color: "#8d8f8e", base: C.stone, hip: 0.6, roofCol: C.coping, posts: 2, r: 0.14, stairs: [0.55, 1.85] });
    chimney(-16, -66.3, Y, 0.7, 1.4, r); vent(-13, -69, Y); vent(-22, -69, Y); hatch(-19, -70.5, Y, 1.4, 1); ac(-24.5, -68, Y, 0.9);
  }
  /* ---- front yards and side walks, from the walks logan-square draws back past the fronts ---- */
  ground([[-39.4, -133.6], [-39.4, -139.5], [-12.1, -139.5], [-12.1, -184.2], [-5.4, -184.2], [-5.4, -133.6]]); ground([[-33, -185.6], [-11.7, -185.6], [-11.7, -184.2], [-12.1, -184.2], [-12.1, -139.5], [-33, -139.5]], false);
  ground([[-48.1, -117.6], [-6.2, -117.6], [-6.2, -114], [-48.1, -114.3]]); ground([[-12, -99.7], [-6.2, -99.7], [-6.2, -87.2], [-12, -87.2]]); ground([[-33.6, -102.3], [-12, -102.3], [-12, -87.2], [-33.6, -87.2]], false); ground([[-9.6, -74.4], [-6.2, -74.4], [-6.2, -65.2], [-9.6, -65.2]]); ground([[-28.2, -74.4], [-9.6, -74.4], [-9.6, -72.3], [-28.2, -72.3]], false);
  yardFence([-5.6, -183.9], [-5.6, -133.9], [[4.1, 10.5], [12.1, 19.6], [24.6, 29.2], [30.2, 32.8], [36.8, 39.2]]); yardFence([-6.4, -98.6], [-6.4, -88.2], [[7.2, 9.8]]); yardFence([-6.35, -74.2], [-6.35, -68.6]);
  K.finish();
  return root;
}
