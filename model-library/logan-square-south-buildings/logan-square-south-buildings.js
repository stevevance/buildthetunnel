// The buildings on the south and southeast sides of Logan Square, Chicago, as they stood in 2023-26: the Gilbert Building
// (2535-2547 N Kedzie Blvd, three stories with a hall upstairs) and its two-story annex, 3131 and 3129 W Logan Blvd, and
// the two old bank buildings in the point between Logan Boulevard and Milwaukee Avenue (2555-2569 and 2551-2553 N Milwaukee).
// For Chicago Cityscape's Development Map. It stands on the pavement that logan-square draws.
//
// Where the numbers come from (logan-square-south-buildings.md has the full list and the sources):
//   - Outlines: OpenStreetMap. Roof heights: 2022 Cook County LiDAR. Both measured.
//   - Fronts, floors, windows, trim and colors: read by eye from photographs, within about 0.3 m.
//   - Assumed: back and alley walls, most roof units, the wear. No signs, lettering or business names.
// About 50,000 triangles and 8 materials.
//
// Local metres, x east, y up, z south, from `origin` [lon, lat]. y = 0 is 181.96 m NAVD88, as in logan-square.
import { shift, bboxOf, flatRings, buildingsKit } from "../logan-square-buildings-kit/logan-square-buildings-kit.js";

export const LOGAN_SQUARE_SOUTH_BUILDINGS_CENTRE = [-87.70586, 41.92778];
const CENTRE = LOGAN_SQUARE_SOUTH_BUILDINGS_CENTRE;

/* ---- outlines, [east, north], clockwise (OpenStreetMap ways 163892517, 163895669, 163895636, 163892641, 163892633) ---- */
const GILBERT = [[97.7, -216.71], [96.34, -215.18], [95.78, -188.34], [97.01, -186.22], [133.84, -185.89], [134.0, -205.85], [133.54, -205.85], [133.52, -209.34], [120.43, -209.4], [120.38, -216.56]];
const L3131 = [[133.96, -215.69], [134.24, -185.94], [155.96, -185.8], [156.45, -215.34]];
const L3129 = [[157.12, -207.08], [156.58, -198.24], [157.95, -197.48], [157.66, -195.19], [156.76, -193.82], [156.36, -185.59], [163.82, -185.34], [164.36, -195.09], [163.13, -197.37], [163.52, -206.82]];
const BANK1 = [[251.13, -178.42], [240.44, -191.47], [234.45, -186.71], [206.89, -164.65], [206.38, -162.97], [207.7, -161.8], [243.34, -161.35], [250.95, -161.26]];
const BANK2 = [[240.44, -191.47], [251.13, -178.42], [250.95, -161.26], [266.08, -161.06], [266.53, -183.68], [265.67, -184.59], [252.24, -200.93]];
const RINGS = [GILBERT, L3131, L3129, BANK1, BANK2];

export const LOGAN_SQUARE_SOUTH_BUILDINGS_BBOX = bboxOf(RINGS);
export function loganSquareSouthBuildingsFootprints(origin = CENTRE) { return flatRings(RINGS, origin); }
export const loganSquareSouthBuildingsSite = loganSquareSouthBuildingsFootprints;

const C = {
  red: "#9b6457", redDeep: "#8d5b50", redNew: "#ae756b", redSide: "#c08872", buff: "#d3a470", orange: "#c08a62", orangeLight: "#d8b083", stone: "#cbc3b1", cream: "#dcd6c4", terra: "#a9b3a0", gold: "#b98a45", lime: "#cfc4aa", limeDark: "#b8ae97",
  common: "#b39c80", clay: "#94705d", iron: "#404347", black: "#3e4043", whiteFrame: "#dddcd6", darkFrame: "#45474a", brownFrame: "#4c423c", walnut: "#5d3a30", green: "#2f5b47", metal: "#a7abab", wood: "#8b7f70", awning: "#2f3133", mint: "#bcd0cb",
  roofGray: "#c3c6c8", roofWhite: "#d5d7d6", roofDark: "#8d8983", paver: "#c8ab95",
};

export function buildLoganSquareSouthBuildings({ THREE, origin = CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "logan-square-south-buildings"; const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const K = buildingsKit(THREE, root, C, 2547), { edge, run, box, block, wall, sweep, parapet, crest, flat, building, H, rows, trims, sill, lintel, pipe, patch, ac, vent, chimney, hatch, awning, even, sides, rounded, lathe, face3, archTrim, ground, merlons, dentils, column, rail, belt, at3, quad, zero } = K;
  const G = 0.17;                                                                                  // the pavement

  /* ==== the Gilbert Building, 2535-2547 N Kedzie Blvd: three stories, a round corner, tall arched windows ==== */
  {
    const f = C.black, Y = 15.3, TOP = 16.25, sharp = [[97.7, -216.71], [96.34, -215.18], [95.74, -186.25], [114.4, -186.06], [114.4, -208.8], [120.42, -208.8], [120.38, -216.56]];
    const { ring, centre } = rounded(sharp, 2, 3.0, 5);                                             // edges: 0 chamfer, 1 west, 2-6 the round corner, 7 north, 8 east, 9, 10, 11 south
    const F = ring.map((_, i) => edge(ring, i)), W = F[1].L, N = F[7].L;
    const bays = (L, n) => Array.from({ length: n }, (_, i) => 0.55 + (L - 0.95) * (i + 0.5) / n);
    const wb = bays(W, 7), nb = bays(N, 4), arch = (c, w = 0.62) => H("sash", c - w, c + w, 8.85, 12.55, { arch: 0.62, f, split: 0.55, blind: 0.5 });
    const low = (L, c, k) => { const w = [0.55, 1.35, 0.95][k]; return H("sash", c - w, c + w, 5.3, 7.3, { f, cols: k ? k === 1 ? 3 : 2 : 1 }); };
    const e = {};
    e[1] = { b: "face", color: C.red, soot: 15, holes: [...wb.map((c) => arch(c)), ...wb.map((c, i) => low(W, c, [0, 1, 2, 1, 2, 1, 0][i])), H("shop", 0.5, 5.2, G, 3.75, { panes: 3, f: C.whiteFrame, bulk: 0.4 }), H("shop", 6.0, 11.4, G, 3.6, { panes: 4, doors: [[8.2, 9.3]] }), H("shop", 12.2, 17.6, G, 3.6, { panes: 4, doors: [[14.4, 15.5]] }), H("door", 19.0, 21.0, G, 3.5, { arch: 1.0, f }), H("shop", 22.4, W - 0.6, G, 3.6, { panes: 3, doors: [[25, 26.1]] })] };
    e[7] = { b: "face", color: C.red, soot: 15, holes: [...nb.map((c) => arch(c)), ...nb.map((c, i) => low(N, c, [1, 1, 1, 0][i])), H("sash", 0.3, 0.3 + 0.01, 5.3, 5.31, { f })].slice(0, 8).concat([H("door", 0.75, 2.25, G, 3.55, { arch: 0.75, f }), H("shop", 3.1, 7.3, G, 3.75, { panes: 3, doors: [[3.1, 4.2]] }), H("shop", 8.4, N - 1.0, G, 3.75, { panes: 4, f: C.whiteFrame, bulk: 0.4 })]) };
    for (let k = 2; k <= 6; k++) { const L = F[k].L; e[k] = { b: "face", color: C.red, soot: 15, holes: k === 4 ? [H("sash", 0.03, L - 0.03, 8.85, 12.55, { arch: L / 2 - 0.03, f, split: 0.55 }), H("sash", 0.08, L - 0.08, 5.3, 7.3, { f }), H("shop", 0.04, L - 0.04, G, 3.0, { panes: 1, f: C.green, bulk: 0.9 })] : k === 3 || k === 5 ? [H("sash", 0.12, L - 0.12, 5.3, 7.3, { f }), H("shop", 0.04, L - 0.04, G, 3.0, { panes: 1, f: C.green, bulk: 0.9 })] : [] }; }
    e[0] = { holes: rows([[0.5, 1.5]], [[5.3, 7.0], [9.2, 11.4]], { t: "lite" }).map((h) => ({ ...h, t: "lite" })) };
    e[8] = { y0: 0, holes: even(2, 21, 6, 1.1).map(([a, b]) => H("lite", a, b, 9.4, 12.0, { arch: 0.4 })) }; e[10] = { holes: sides(F[10].L, [[1.4, 3.0], [5.3, 6.9], [9.2, 11.4]], { gap: 3 }) };
    e[9] = { holes: sides(F[9].L, [[1.4, 3.0], [5.3, 6.9], [9.2, 11.4]]) }; e[11] = { holes: sides(F[11].L, [[1.6, 3.2], [5.3, 6.9], [9.4, 11.9]], { gap: 3.6 }) };
    const round = {}; for (let k = 2; k <= 6; k++) round[k] = centre;
    building({ ring, roof: Y, top: TOP, coping: C.cream, roofCol: C.roofWhite, edges: e, side: { color: C.common }, round });
    // cream terra cotta: belts all round the two fronts, the cornice, the strips between the arches
    const front = run(ring, 7, 1), cr = C.cream;
    belt(front, 4.95, 0.16, 0.07, cr); belt(front, 7.42, 0.3, 0.1, cr); belt(front, 8.62, 0.2, 0.12, cr); sweep(front, [[0, 13.0], [0.045, 13.0], [0.045, 13.16], [0, 13.16]], "plain", cr);
    sweep(front, [[0, 14.55], [0.1, 14.6], [0.14, 14.78], [0.34, 14.9], [0.34, 15.06], [0, 15.12]], "plain", cr);
    sweep(front, [[0, 4.05], [0.06, 4.05], [0.06, 4.35], [0, 4.4]], "plain", C.redDeep);
    const strips = (Fw, bs, L) => {
      const mids = [0.22, ...bs.slice(1).map((b, i) => (b + bs[i]) / 2), L - 0.24];
      mids.forEach((u, i) => { const end = i === 0 || i === mids.length - 1; box(Fw, u - 0.22, u + 0.22, end ? 7.72 : 11.9, 14.56, -0.002, 0.1, cr); box(Fw, u - 0.12, u + 0.12, end ? 8.0 : 12.1, 14.3, 0.1, 0.13, C.stone, 0.02, 0.1); box(Fw, u - 0.3, u + 0.3, 15.1, TOP + 0.22, -0.3, 0.1, cr, 0.02, -0.3); });
      for (const c of bs) { archTrim(Fw, { u0: c - 0.62, u1: c + 0.62, y1: 12.55, arch: 0.62 }, C.redDeep, 0.24, 0.05); box(Fw, c - 0.16, c + 0.16, 12.5, 12.98, 0, 0.17, cr); for (const s of [-1, 1]) box(Fw, c + s * 1.07 - 0.45, c + s * 1.07 + 0.45, 11.72, 11.9, -0.002, 0.06, cr);
        const q = Fw.at(c, 13.85, 0); for (const [r, d, k] of [[0.36, 0.07, cr], [0.23, 0.1, C.limeDark]]) { const n = 14; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; quad("plain", [Fw.at(c, 13.85, d), Fw.at(c + r * Math.cos(a), 13.85 + r * Math.sin(a), d), Fw.at(c + r * Math.cos(b), 13.85 + r * Math.sin(b), d)], [Fw.nx, 0, Fw.nz], zero, k); } } }
    };
    strips(F[1], wb, W); strips(F[7], nb, N);
    box(F[1], wb[3] - 0.95, wb[3] + 0.95, 13.4, 14.35, -0.002, 0.12, cr);                          // the blank name panel in the middle
    { const m = F[4], L = m.L; archTrim(m, { u0: 0.05, u1: L - 0.05, y1: 12.55, arch: L / 2 - 0.05 }, C.redDeep, 0.22, 0.05); box(m, L / 2 - 0.16, L / 2 + 0.16, 12.5, 12.98, 0, 0.17, cr);
      for (const k of [3, 4, 5]) box(F[k], 0, F[k].L, 7.85, 8.5, -0.002, 0.09, cr); for (const k of [3, 5]) for (const u of [0.05, F[k].L - 0.05]) box(F[k], u - 0.08, u + 0.08, 5.1, 7.42, -0.002, 0.08, cr);
      // the corner's crest: a curved gable with carved scrolls, drawn as plain shapes
      const top = [[-1.1, TOP], [-0.95, 16.7], [-0.55, 16.85], [-0.4, 17.3], [0.0, 17.45], [0.12, 17.75], [0.45, 18.02], [L / 2, 18.12], [L - 0.45, 18.02], [L - 0.12, 17.75], [L, 17.45], [L + 0.4, 17.3], [L + 0.55, 16.85], [L + 0.95, 16.7], [L + 1.1, TOP]];
      crest({ ...m, at: (u, y, d = 0) => m.at(u, y, d - 0.05) }, top, 15.12, { color: C.red, coping: cr, t: 0.35, end: 15.12 }); box(m, L / 2 - 0.16, L / 2 + 0.16, 15.5, 17.5, 0, 0.2, cr); for (const s of [-1, 1]) { box(m, L / 2 + s * 0.42 - 0.26, L / 2 + s * 0.42 + 0.26, 15.9, 16.9, 0, 0.13, cr); box(m, L / 2 + s * 0.75 - 0.2, L / 2 + s * 0.75 + 0.2, 15.5, 16.1, 0, 0.1, cr); } }
    // the doorways: an arched cream frame on the Logan side and one on Kedzie; awnings
    for (const [w, a, b, y, ar] of [[F[7], 0.75, 2.25, 3.55, 0.75], [F[1], 19.0, 21.0, 3.5, 1.0]]) { archTrim(w, { u0: a, u1: b, y1: y, arch: ar }, cr, 0.4, 0.16, y - ar - G); box(w, a - 0.5, b + 0.5, y - ar - 0.12, y - ar + 0.05, 0, 0.24, cr); }
    awning(F[1], 6.0, 17.6, 4.0, 3.2, 1.6, ["#3c4a3c"], 0.2);
    for (const k of [3, 4, 5]) awning(F[k], 0, F[k].L, 3.75, 3.0, 0.75, [C.green], 0.25);
    for (const [x, n, s] of [[101.4, -192.5, 1.5], [108.7, -192.3, 1.5], [101.6, -206, 1.5], [108.6, -205.8, 1.5], [105.2, -213, 1.6]]) ac(x, n, Y, s); chimney(118.9, -209.7, Y, 0.9, 2.4, C.common); hatch(111.5, -199, Y, 1.4, 1.1); vent(104, -199, Y); vent(110, -211, Y); for (const u of [3.5, 14]) pipe(F[11], u, 14.8);
  }

  /* ==== its annex: two stories, five shops, shields along the parapet ==== */
  {
    const ring = [[114.4, -205.85], [114.4, -186.06], [134.23, -185.89], [134.03, -205.85]], Y = 8.1, TOP = 9.1, F1 = edge(ring, 1), L = F1.L, n = 6, bay = (i) => 0.35 + (L - 0.7) * i / n, f = C.black;
    const up = Array.from({ length: n }, (_, i) => H("sash", bay(i) + 0.42, bay(i + 1) - 0.42, 5.0, 6.95, { f, cols: 3, split: i % 2 ? 0.5 : 0 }));
    building({ ring, roof: Y, top: TOP, coping: C.terra, roofCol: C.roofWhite, gone: [0, 2], side: { color: C.common }, edges: {
      1: { b: "face", color: C.redDeep, soot: 8.6, holes: [...up, H("shop", 0.35, 4.6, G, 3.5, { panes: 3, doors: [[3.4, 4.6]] }), H("shop", 4.9, 9.6, G, 3.5, { panes: 4, doors: [[7.0, 8.0]] }), H("shop", 9.9, 13.6, G, 3.5, { panes: 3, bulkCol: C.walnut, doors: [[11.2, 12.4]] }), H("shop", 13.9, L - 0.35, G, 3.5, { panes: 4, doors: [[13.9, 15.0]] })] },
      3: { holes: sides(19.6, [[5.0, 6.6]], { gap: 3 }) } } });
    const line = run(ring, 1, 1); sweep(line, [[0, 3.62], [0.12, 3.66], [0.16, 3.95], [0.22, 4.0], [0.22, 4.1], [0, 4.14]], "plain", C.terra); belt(line, 4.82, 0.14, 0.08, C.cream); belt(line, 7.1, 0.16, 0.07, C.cream); belt(line, 7.42, 0.07, 0.05, C.cream);
    for (let i = 0; i <= n; i++) { const u = bay(i); box(F1, u - 0.17, u + 0.17, 4.96, 7.1, -0.002, 0.06, C.redDeep); box(F1, u - 0.13, u + 0.13, 7.6, TOP + 0.05, -0.002, 0.14, C.cream); }
    for (let i = 0; i < n; i++) { const c = (bay(i) + bay(i + 1)) / 2, S = [[-0.3, 9.3], [0.3, 9.3], [0.34, 8.7], [0.2, 8.2], [0, 8.02], [-0.2, 8.2], [-0.34, 8.7]]; for (const [k, d, q] of [[1, 0.1, C.terra], [0.62, 0.13, C.gold]]) for (let j = 1; j + 1 < S.length; j++) quad("plain", [S[0], S[j], S[j + 1]].map(([x, y]) => F1.at(c + x * k, 8.72 + (y - 8.72) * k, d)), [F1.nx, 0, F1.nz], zero, q);
      box(F1, c - 0.3, c + 0.3, TOP, 9.34, -0.2, 0.099, C.terra, 0.02, -0.2); }
    ac(119, -198, Y, 1.3); ac(122.2, -198.4, Y, 1.1); hatch(127, -193, Y, 1.6, 1.2); for (const x of [123.4, 125.2]) for (const nn of [-189.6, -191.6]) hatch(x, nn, Y, 1.1, 1.1, 0.3); vent(130.5, -200, Y); block(117.2, -201.4, Y, 1.0, 5.5, 0.7, C.metal);
    // the low back part
    building({ ring: [[120.43, -209.4], [120.43, -205.86], [133.54, -205.86], [133.52, -209.34]], roof: 4.1, top: 4.35, roofCol: C.roofDark, gone: [1], side: { color: C.common }, edges: { 3: { holes: [H("door", 2, 3.1, 0.04, 2.3, { glazed: false }), H("lite", 5, 6.4, 1.4, 2.6), H("door", 9, 10.8, 0.04, 2.5, { glazed: false })] } } });
  }

  /* ==== 3131 W Logan Blvd: five stories of condominiums over shops ==== */
  {
    const ring = [[134.03, -206.6], [134.24, -185.94], [155.96, -185.8], [156.3, -206.4]], Y = 17.5, TOP = 18.15, F1 = edge(ring, 1), L = F1.L, fl = [4.55, 7.8, 11.05, 14.3], wh = C.whiteFrame;
    const bal = (a, b) => fl.map((y) => H("loggia", a, b, y, y + 2.55, { color: C.redNew })), win = (a, b, c) => fl.map((y) => H("sash", a, b, y + 0.65, y + 2.35, { f: wh, cols: c }));
    const e1 = [...bal(0.75, 3.95), ...win(4.55, 5.65, 1), ...win(6.5, 8.1, 2), ...bal(8.9, 12.1), ...win(12.9, 14.5, 2), ...win(15.3, 16.9, 2), ...bal(17.75, 20.95), H("shop", 0.7, 5.3, G, 3.3, { panes: 4, f: wh, doors: [[3.9, 4.9]] }), H("shop", 6.0, 10.2, G, 3.3, { panes: 4, f: wh }), H("door", 10.8, 12.4, G, 2.9, { f: wh }), H("shop", 13.0, 17.4, G, 3.3, { panes: 4, f: wh, doors: [[13.6, 14.6]] }), H("shop", 18.0, L - 0.7, G, 3.3, { panes: 3, f: wh })];
    const east = [...sides(20.6, fl.map((y) => [y + 0.7, y + 2.1]), { gap: 5.6, w: 0.9, a: 1.5, z: 5 })], west = [...fl.slice(1).map((y) => H("loggia", 17.2, 20.0, y, y + 2.55, { color: C.redSide, r: 0.7 })), ...sides(16, fl.slice(1).map((y) => [y + 0.7, y + 2.1]), { gap: 5.6, w: 0.9, a: 1.5, z: 2 })];
    building({ ring, roof: Y, top: TOP, coping: C.stone, roofCol: C.paver, side: { b: "face", color: C.redSide }, edges: { 1: { color: C.redNew, holes: e1, soot: 99 }, 0: { y0: 7.9, holes: west, soot: 99 }, 2: { holes: east, soot: 99 }, 3: { color: C.redSide, holes: fl.flatMap((y) => even(0.8, L - 0.8, 6, 2.0).map(([a, b]) => H("lite", a, b, y + 0.2, y + 2.3, { cols: 2 }))), soot: 99 } } });
    const all = run(ring, 2, 0), front = run(ring, 1, 1); for (const y of fl) { belt(front, y - 0.62, 0.2, 0.07, C.stone); belt(front, y - 0.14, 0.12, 0.05, C.stone); } belt(all, 17.2, 0.55, 0.09, C.stone); belt(front, 3.45, 0.35, 0.09, C.stone);
    for (const u of [0.35, 6.0 - 0.35, 10.5, 12.7, 17.7, L - 0.35]) box(F1, u - 0.22, u + 0.22, G, 3.45, -0.002, 0.07, C.stone);
    // the roof terrace: the stair and machine house, units, a railing
    block(144.7, -195.4, Y, 11, 2.7, 2.7, "#d9d8d2"); flat([[139.1, -196.8], [139.1, -194], [150.3, -194], [150.3, -196.8]], Y + 2.71, "roof", C.roofWhite); block(147.6, -195.2, Y + 2.7, 2.4, 2.2, 1.4, "#cfcec8"); for (let i = 0; i < 8; i++) ac(140.5 + i * 1.15, -198.2, Y, 0.72); for (const [x, y] of [[140.5, -189], [149, -188.6]]) hatch(x, y, Y, 1.8, 0.7, 0.3);
    for (const [a, b] of [[137, -204], [152, -203.4], [153.5, -188.4]]) { block(a, b, Y, 1.7, 0.8, 0.72, C.wood); for (const s of [-0.75, 0.75]) block(a, b + s, Y, 1.5, 0.35, 0.42, C.wood); }
    const back = [run(ring, 1, 1), run(ring, 3, 3)]; for (const i of [0, 1, 2, 3]) rail(edge(ring, i), 0.15, edge(ring, i).L - 0.15, TOP + 0.06, -0.13, 0.55, 1.6, C.iron, -0.13);
    // the parking podium behind
    building({ ring: [[133.96, -215.69], [134.03, -206.61], [156.3, -206.41], [156.45, -215.34]], roof: 3.6, top: 4.4, coping: C.stone, roofCol: C.roofDark, gone: [1], side: { b: "face", color: C.redSide }, edges: { 3: { holes: [H("door", 2, 7, 0.05, 2.6, { glazed: false, f: "#8f928f" }), ...even(8.5, 21, 4, 1.6).map(([a, b]) => H("lite", a, b, 1.4, 2.4))] } } });
    for (let i = 0; i < 6; i++) { const x = 137 + i * 3.4; block(x, -211.2, 3.6, 1.3, 0.8, 0.72, C.wood); block(x + 1.4, -214, 3.6, 1.2, 0.5, 0.6, "#6d7a52"); }
  }

  /* ==== 3129 W Logan Blvd: three stories, honey brick, stone pilasters and a gable ==== */
  {
    const Y = 10.95, TOP = 11.35, F5 = edge(L3129, 5), L = F5.L, f = C.brownFrame, st = C.stone, nar = [1.05, 2.35], wide = [3.85, 6.45];
    const e = (t) => [H("sash", ...nar, 7.35, 9.35, { arch: 0.65, f }), H("sash", ...wide, 7.35, 9.35, { arch: 0.95, f, cols: 3, split: 0.66 }), H("sash", ...nar, 4.35, 6.15, { f }), H("sash", ...wide, 4.35, 6.15, { f, cols: 3, split: 0.7 }), H("door", 0.7, 1.75, G, 2.9, { f: C.walnut }), H("shop", 2.0, 5.6, G, 3.1, { panes: 4, f: C.walnut, bulk: 0.45, bulkCol: C.walnut }), H("door", 5.85, 6.85, G, 2.9, { f: C.walnut })];
    const fl = [[1.4, 2.9], [4.5, 6.0], [7.6, 9.1]], E = {}; L3129.forEach((_, i) => { const l = edge(L3129, i).L; if (i !== 5 && i !== 0 && i < 9) E[i] = { holes: i > 5 ? sides(l, fl, { gap: 3.1 }) : [] }; }); E[9] = { holes: sides(6.4, fl, { gap: 2.4 }) };
    E[5] = { b: "face", color: C.buff, holes: e(), soot: 10.2 };
    building({ ring: L3129, roof: Y, top: TOP, roofCol: C.roofWhite, side: { color: "#c9b28f" }, edges: E, crested: [5] });
    // the front's skyline: a low parapet over the narrow bay, a gable over the wide one
    crest(F5, [[0, 11.45], [3.15, 11.45], [3.151, 11.3], [5.2, 12.55], [L, 11.3]], Y, { color: C.buff, coping: st, t: 0.32, cap: 0.14, lip: 0.14 });
    for (const [a, b, t] of [[0, 0.5, 11.95], [2.85, 3.4, 11.95], [L - 0.5, L, 11.75]]) { box(F5, a, b, 3.62, 10.4, -0.002, 0.13, st); box(F5, a, b, G, 3.3, -0.002, 0.12, st); box(F5, a - 0.03, b + 0.03, 10.4, t, -0.34, 0.17, st, 0.02, -0.34); box(F5, a - 0.07, b + 0.07, t, t + 0.12, -0.38, 0.22, C.limeDark, 0.02, -0.38); for (let k = 0; k < 4; k++) box(F5, a + 0.08 + k * 0.1, a + 0.12 + k * 0.1, 2.75, 3.2, 0.12, 0.15, C.limeDark, 0.02, 0.12); }
    const line = [at3(F5, 0, 0), at3(F5, L, 0)]; sweep(line, [[0, 3.3], [0.16, 3.32], [0.18, 3.5], [0, 3.56]], "plain", st); sweep(line, [[0, 4.05], [0.14, 4.08], [0.2, 4.2], [0, 4.26]], "plain", st); sweep(line, [[0, 10.05], [0.12, 10.1], [0.2, 10.28], [0, 10.34]], "plain", st); belt(line, 6.42, 0.16, 0.05, st);
    // white brick teeth round the windows, white-edged panels
    for (const [[a, b], h] of [[nar, 0.65], [wide, 0.95]]) { archTrim(F5, { u0: a, u1: b, y1: 9.35, arch: h }, C.cream, 0.2, 0.05, 1.35, 14); for (let k = 0; k < 9; k++) for (const s of [a - 0.19 - (k % 2) * 0.07, b]) box(F5, s, s + 0.19 + (k % 2) * 0.07, 4.35 + k * 0.2, 4.45 + k * 0.2, -0.002, 0.04, C.cream);
      const m = (a + b) / 2; box(F5, m - 0.15, m + 0.15, 9.3, 9.75, 0, 0.12, st); for (const [x0, x1, y0, y1] of [[a, b, 6.75, 6.8], [a, b, 7.05, 7.1], [a, a + 0.05, 6.8, 7.05], [b - 0.05, b, 6.8, 7.05]]) box(F5, x0, x1, y0, y1, -0.002, 0.04, C.cream); }
    for (const [x, y, w, h] of [[5.2, 11.0, 1.1, 0.12], [5.2, 11.12, 0.55, 0.3], [5.2, 11.42, 0.22, 0.45], [4.8, 11.12, 0.16, 0.18], [5.6, 11.12, 0.16, 0.18]]) box(F5, x - w / 2, x + w / 2, y, y + h, 0, 0.07, st);
    for (const [x0, x1, y0, y1] of [[0.85, 2.55, 10.75, 10.8], [0.85, 2.55, 11.1, 11.15]]) box(F5, x0, x1, y0, y1, -0.002, 0.04, C.cream);
    ac(160.2, -196.4, Y, 1.2); ac(161.6, -198.2, Y, 0.8); chimney(157.4, -201, Y, 0.6, 1.2); vent(160, -190, Y); hatch(160.5, -203.5, Y, 1.2, 0.9);
  }

  /* ==== 2555-2569 N Milwaukee, the first bank: orange brick, a round corner with battlements, shops under black awnings ==== */
  {
    const sharp = [[251.13, -178.42], [240.44, -191.47], [234.45, -186.71], [203.33, -161.82], [243.34, -161.35], [250.95, -161.26]], { ring, centre } = rounded(sharp, 3, 1.95, 5);     // edges: 0, 1 the small one, 2 Milwaukee, 3-7 corner, 8 Logan, 9 Logan's small one
    const Y = 8.15, TOP = 9.15, F = ring.map((_, i) => edge(ring, i)), M = F[2], N = F[8], wh = C.whiteFrame, up = [4.95, 6.75], st = "#c9b79a", or = C.orange, lt = C.orangeLight;
    // upper windows by their middles; 1 single, 2 double; a front repeats the group between its raised pieces
    const wins = (list) => list.map(([c, k, h = 0]) => H("sash", c - (k === 2 ? 0.95 : 0.45), c + (k === 2 ? 0.95 : 0.45), up[0] + h, up[1], { f: wh, cols: k, split: k === 2 ? 0 : 0.5, blind: 0.6 }));
    const mw = wins([[1.5, 1], [4.2, 1], [5.6, 1], [7.5, 1], [12.0, 2], [14.8, 2], [17.4, 1], [19.0, 1], [22.0, 2], [24.8, 1], [26.4, 1], [28.6, 2]]).filter((h) => h.u1 < M.L - 0.4);
    const nw = wins([[2.0, 2], [4.9, 1], [7.4, 2], [11.5, 1], [13.2, 1], [15.4, 2], [19.2, 1], [21.4, 1], [23.2, 1, 0.5], [24.6, 1, 0.5], [27.2, 1], [29.2, 1], [32.2, 1]]).filter((h) => h.u1 < N.L - 0.4);
    const mc = [9.55], nc = [9.6, 17.4], shopRow = (a, b, doorAt) => H("shop", a, b, G, 3.35, { panes: Math.max(2, Math.round((b - a) / 1.3)), f: C.black, bulkCol: C.mint, bulk: 0.55, doors: doorAt ? [[doorAt, doorAt + 1.05]] : [] });
    const door = (c) => H("door", c - 0.6, c + 0.6, G, 2.75, { f: C.darkFrame }), niche = (c) => H("sash", c - 0.42, c + 0.42, 4.55, 6.15, { f: wh });
    const mShops = [[0.3, 4.4], [4.8, 8.6], [10.6, 14.6, 13.2], [15.0, 19.6, 17.0], [20.0, 24.6, 22.2], [25.0, 29.4, 27.0]], nShops = [[0.4, 4.6, 2.2], [5.0, 8.7], [10.6, 16.4, 13.4], [18.5, 23.2, 20.4], [23.7, 28.4], [28.9, N.L - 0.4]];
    const e = { 0: { holes: sides(F[0].L, [[4.9, 6.4]], { gap: 3.4 }) } };
    e[2] = { b: "face", color: or, holes: [...mw, ...mc.flatMap((c) => [door(c), niche(c)]), ...mShops.map((q) => shopRow(...q))], soot: 8.6 };
    e[8] = { b: "face", color: or, holes: [...nw, ...nc.flatMap((c) => [door(c), niche(c)]), ...nShops.map((q) => shopRow(...q))], soot: 8.6 };
    for (let k = 3; k <= 7; k++) { const L = F[k].L; e[k] = { b: "face", color: or, bands: [[4.05, st, "plain"]], soot: 8.6, holes: [...(k === 4 || k === 6 ? [H("sash", 0.08, L - 0.08, ...up, { f: wh })] : []), ...(k > 3 && k < 7 ? [H("shop", 0.1, L - 0.1, G, 3.2, { arch: L / 2 - 0.1, panes: 1, f: C.black, bulk: 0.3, trans: 0 })] : [])] }; }
    e[1] = { b: "face", color: C.orange, holes: [...wins([[2.0, 2], [5.5, 2]]), shopRow(0.4, 3.6, 0.6), shopRow(4.0, F[1].L - 0.4, 6.0)], soot: 8.6 };
    e[9] = { b: "face", color: C.orange, holes: [...wins([[1.8, 2], [5.4, 2]]), shopRow(0.4, 3.6, 2.2), shopRow(4.0, F[9].L - 0.4)], soot: 8.6 };
    const round = {}; for (let k = 3; k <= 7; k++) round[k] = centre;
    building({ ring, roof: Y, top: TOP, coping: st, roofCol: C.roofWhite, edges: e, side: { color: C.common }, round, gone: [0] }); parapet([sharp[1], sharp[0], sharp[5]], Y, 8.6, C.clay);
    const long = run(ring, 8, 2), all = run(ring, 9, 1);
    sweep(all, [[0, 3.95], [0.08, 3.98], [0.12, 4.12], [0.12, 4.22], [0, 4.28]], "plain", lt); belt(all, 4.42, 0.12, 0.05, lt); sweep(long, [[0, 7.62], [0.07, 7.64], [0.07, 7.74], [0, 7.76]], "plain", lt); sweep(long, [[0, 8.02], [0.18, 8.06], [0.22, 8.22], [0, 8.28]], "plain", lt);
    for (const [w, hs, cs] of [[M, mw, mc], [N, nw, nc]]) {
      dentils(w, 0.2, w.L - 0.2, 7.78, 0.24, 0.12, lt, 0.32);
      for (const h of hs) { box(w, h.u0 - 0.22, h.u1 + 0.22, h.y1, h.y1 + 0.28, -0.002, 0.05, lt); box(w, (h.u0 + h.u1) / 2 - 0.14, (h.u0 + h.u1) / 2 + 0.14, h.y1 + 0.28, h.y1 + 0.42, -0.002, 0.05, lt); sill(w, h, lt); dentils(w, h.u0, h.u1, h.y0 - 0.42, 0.28, 0.03, lt, 0.2); }
      for (const c of cs) { box(w, c - 1.0, c + 1.0, 3.62, 3.95, -0.002, 0.14, st); for (const s of [-1, 1]) { column(w, c + s * 0.82, 0.13, G, 3.4, 0.13, st); box(w, c + s * 0.98 - 0.16, c + s * 0.98 + 0.16, 4.3, 8.1, -0.002, 0.07, or); }
        archTrim(w, { u0: c - 0.5, u1: c + 0.5, y1: 6.95, arch: 0.5 }, lt, 0.26, 0.09, 0.4); box(w, c - 0.5, c + 0.5, 6.15, 6.35, -0.002, 0.07, lt); box(w, c - 1.15, c + 1.15, 8.28, 10.0, -0.3, 0.1, or, 0.02, -0.3); box(w, c - 1.2, c + 1.2, 9.2, 9.3, -0.32, 0.14, lt, 0.02, -0.32); merlons(w, c - 1.15, c + 1.15, 10.0, lt, 0.3, 0.2, 0.18); dentils(w, c - 0.8, c + 0.8, 8.6, 0.42, 0.14, lt, 0.3, 0.1); }
    }
    for (const [w, list, c] of [[M, mShops, 0], [N, nShops, 0]]) for (const [a, b] of list) awning(w, a - 0.1, b + 0.1, 3.75, 2.75, 1.05, [C.awning], 0.24);
    for (const w of [F[1], F[9]]) { const L = w.L; box(w, 0, L, 8.0, 8.14, -0.002, 0.1, lt); for (const u of [0.3, L / 2, L - 0.3]) box(w, u - 0.3, u + 0.3, 8.3, 9.62, -0.3, 0.06, or, 0.02, -0.3); }
    // the turret above the roof: brick drum, moulded rings, battlements, and the iron tripod
    const c = centre, R = 1.96; lathe("face", c, [[R, 8.2], [R, 10.3]], or, 28); lathe("common", c, [[R - 0.28, 10.3], [R - 0.28, 8.15]].reverse().map(([r, y]) => [r, y]), or, 28);
    for (const [y, h, o] of [[8.0, 0.22, 0.14], [8.75, 0.12, 0.08], [9.05, 0.12, 0.08], [9.85, 0.14, 0.12]]) lathe("plain", c, [[R, y], [R + o, y + 0.03], [R + o, y + h - 0.03], [R, y + h]], lt, 28);
    lathe("plain", c, [[R + 0.06, 10.3], [R - 0.3, 10.31]], st, 28); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * Math.PI, x = c[0] + (R - 0.12) * Math.cos(a), n = c[1] + (R - 0.12) * Math.sin(a); block(x, n, 10.3, 0.32, 0.4, 0.34, i % 2 ? st : lt, a); } for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * Math.PI; block(c[0] + (R + 0.02) * Math.cos(a), c[1] + (R + 0.02) * Math.sin(a), 9.22, 0.12, 0.16, 0.5, lt, a); }
    lathe("roof", c, [[R - 0.28, 9.3], [0, 9.35]], C.roofDark, 20); for (let i = 0; i < 3; i++) { const a = i * 2.1, n = 14; for (let k = 0; k < n; k++) { const t = 1 - k / n; block(c[0] + 1.1 * t * Math.cos(a), c[1] + 1.1 * t * Math.sin(a), 9.35 + k * 0.18, 0.1, 0.1, 0.24, C.iron); } }
    for (const k of [4, 5, 6, 7]) K.post(F[k], 0, 0.1, G, 2.55, 0.17, st);
    // roof: low walls between the old lots, light wells, units
    for (const [a, b] of [[[221.5, -161.7], [221.6, -170.2]], [[221.6, -170.2], [216.5, -172.3]], [[232.6, -161.6], [232.7, -172.4]], [[240.6, -176.6], [229.5, -181.8]]]) { const q = K.frame(a, b); box(q, 0, q.L, Y, Y + 0.5, -0.13, 0.13, C.clay, 0.03, -0.13); }
    for (const [x, n, w, d] of [[230.4, -168.2, 2.6, 1.6], [229, -176.6, 3.4, 1.8]]) { block(x, n, Y, w, d, 0.3, C.common); block(x, n, Y + 0.3, w - 0.3, d - 0.3, 0.02, "#33363a"); }
    for (const [x, n, s] of [[214, -165, 0.9], [218, -167, 1.1], [225.5, -166, 1.2], [235.6, -166.4, 1.3], [238, -168.5, 1], [225, -176, 1.1], [236, -182.5, 1.2], [246, -170, 1.1]]) ac(x, n, Y, s); for (const [x, n] of [[211.5, -164], [220, -164.5], [228, -172], [243, -176], [233, -179]]) vent(x, n, Y); chimney(216.8, -171.6, Y, 0.7, 1.6, or); chimney(240, -162.3, Y, 0.7, 1.7, or); chimney(224.5, -162.4, Y, 0.7, 1.6, or);
  }

  /* ==== 2551-2553 N Milwaukee, the second bank: a limestone front on each street, half columns and a big arched window ==== */
  {
    const ring = BANK2, st = C.lime, dk = C.limeDark, Y = 9.6, side = 10.35;
    const front = (i) => {
      const F = edge(ring, i), L = F.L, m = L / 2, f = C.brownFrame, a = [m - 1.5, m + 1.5], s1 = [2.95, 4.15], s2 = [L - 4.15, L - 2.95];
      wall(F, 0, 12.2, { b: "plain", color: st, soot: 10.4, wear: 0.8, holes: [H("sash", ...a, 5.55, 7.25, { arch: 1.5, f, cols: 3, split: 0 }), H("door", m - 1.05, m + 1.05, G, 4.0, { f, r: 0.4 }), H("sash", ...s1, 1.6, 3.6, { f }), H("sash", ...s2, 1.6, 3.6, { f }), H("sash", ...s1, 6.0, 7.75, { f, split: 0 }), H("sash", ...s2, 6.0, 7.75, { f, split: 0 })] });
      const line = [at3(F, 0, 0), at3(F, L, 0)];
      sweep(line, [[0, G], [0.14, G], [0.14, 0.75], [0, 0.85]], "plain", dk); sweep(line, [[0, 8.85], [0.2, 8.87], [0.2, 9.35], [0.1, 9.4], [0.1, 9.95], [0.5, 10.3], [0.55, 10.55], [0, 10.65]], "plain", st);
      dentils(F, 0.2, L - 0.2, 10.0, 0.18, 0.3, st, 0.36, 0.05); belt(line, 5.05, 0.16, 0.07, dk);
      // four half columns with scroll capitals, and flat piers at the ends
      for (const u of [2.15, 4.95, L - 4.95, L - 2.15]) { K.post(F, u, 0.12, 0.85, 7.55, 0.42, st); for (let k = -3; k <= 3; k++) box(F, u + k * 0.115 - 0.018, u + k * 0.115 + 0.018, 1.1, 8.2, 0.1, 0.12 + Math.sqrt(Math.max(0, 0.185 - (k * 0.115) ** 2)), dk, 0.02, 0.1); box(F, u - 0.55, u + 0.55, G, 0.88, 0, 0.62, st); box(F, u - 0.56, u + 0.56, 8.6, 8.87, 0, 0.6, st); for (const s of [-1, 1]) K.post(F, u + s * 0.42, 0.42, 8.32, 0.34, 0.17, dk); box(F, u - 0.42, u + 0.42, 8.4, 8.6, 0, 0.55, st); }
      for (const u of [0.75, L - 0.75]) { box(F, u - 0.5, u + 0.5, 0.85, 8.85, -0.002, 0.12, st); box(F, u - 0.56, u + 0.56, 8.5, 8.87, 0, 0.2, dk); }
      archTrim(F, { u0: a[0], u1: a[1], y1: 7.25, arch: 1.5 }, st, 0.42, 0.16); box(F, m - 0.22, m + 0.22, 7.2, 8.0, 0, 0.3, st); box(F, a[0] - 0.45, a[1] + 0.45, 5.35, 5.55, 0, 0.2, st);
      for (const s of [-1, 1]) box(F, m + s * 1.25 - 0.2, m + s * 1.25 + 0.2, G, 4.3, 0, 0.12, st); box(F, m - 1.7, m + 1.7, 4.0, 4.55, 0, 0.24, st); for (const q of [s1, s2]) { for (const k of [1.6, 6.0]) box(F, q[0] - 0.12, q[1] + 0.12, k - 0.16, k, -0.002, 0.12, dk); for (let k = 1; k < 5; k++) box(F, q[0] + k * 0.24 - 0.015, q[0] + k * 0.24 + 0.015, 1.6, 3.6, -0.05, 0.02, C.iron, 0.02, -0.05); }
      // the attic, its stepped middle, and its back
      box(F, 0, L, 12.0, 12.25, -0.4, 0.12, dk, 0.02, -0.4); box(F, m - 2.8, m + 2.8, 12.25, 12.85, -0.4, 0.04, st, 0.02, -0.4); box(F, m - 2.9, m + 2.9, 12.85, 12.95, -0.45, 0.1, dk, 0.02, -0.45);
      const N = [-F.nx, 0, -F.nz]; quad("common", [F.at(0, side, -0.4), F.at(L, side, -0.4), F.at(L, 12.0, -0.4), F.at(0, 12.0, -0.4)], N, [[0, 0], [L / 1.6, 0], [L / 1.6, 1.03], [0, 1.03]], C.common);
      quad("common", [F.at(0, side - 1, -0.4), F.at(L, side - 1, -0.4), F.at(L, side, -0.4), F.at(0, side, -0.4)], N, [[0, 0], [L / 1.6, 0], [L / 1.6, 0.6], [0, 0.6]], C.common);
      for (const [u, s] of [[0, -1], [L, 1]]) quad("common", [F.at(u, side - 0.3, 0), F.at(u, side - 0.3, -0.4), F.at(u, 12.0, -0.4), F.at(u, 12.0, 0)], [F.ux * s, 0, F.uz * s], [[0, 0], [0.25, 0], [0.25, 1.3], [0, 1.3]], C.common);
    };
    front(6); front(2);
    const E = [0, 1, 3, 4, 5]; for (const i of E) { const F = edge(ring, i); wall(F, i < 2 ? 8 : 0, side, { color: C.common, soot: 99, holes: i === 5 || i === 3 ? sides(F.L, [[1.8, 3.2], [5.6, 7.4]], { gap: 3.6 }) : [] }); }
    parapet(run(ring, 1, 0), Y - 0.2, side, C.clay, false, C.common); parapet(run(ring, 5, 3), Y - 0.2, side, C.clay, false, C.common);
    // the low-pitched roof follows the bend
    const w = [[250.95, -161.6], [251.13, -178.42], [240.75, -191.7]], r = [[258.5, -161.5], [258.7, -181], [246.6, -196]], ea = [[266.08, -161.4], [266.53, -184.2], [252.4, -200.6]];
    for (const k of [0, 1]) for (const [p, h] of [[w, Y], [ea, 9.9]]) { const A = [...p[k], h], B = [...p[k + 1], h], R0 = [...r[k], 10.8], R1 = [...r[k + 1], 10.8]; face3("roof", [A, B, R1], C.roofWhite, 6); face3("roof", [A, R1, R0], C.roofWhite, 6); }
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) block(258.6 + s * 1.9, -165.5 - i * 3.3, 10.35, 1.1, 1.1, 0.3, "#5f6a70"); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) block(255.4 - i * 2.1 + s * 1.5, -185 - i * 2.65 - s * 1.2, 10.3, 1.0, 1.0, 0.3, "#5f6a70", -0.68); vent(262.5, -176, 10.2, 0.3, 0.8);
  }
  /* ---- the strips of pavement between the walks logan-square draws and these walls ---- */
  ground([[94.2, -185.4], [94.2, -215], [96.6, -215], [97.5, -190], [99, -186.6], [164.4, -186.6], [164.4, -185.4]], false); ground([[204.6, -161.9], [207.4, -163.6], [210, -162.4], [266.2, -161.9], [266.2, -160.4], [204.2, -160.4]], false);
  K.finish();
  return root;
}
