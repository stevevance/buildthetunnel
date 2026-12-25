// The interim parking lots at Bally's Chicago, either side of the tracks between Halsted St and Jefferson St, for the cab-ride
// film. From "Phase 1: Employee Parking Lot - South" and "- North" (Gensler, updated January 17, 2024; the north one is
// "Visitor Parking Lot - North" on the sheet for both) in the City's site plan approval of February 7, 2024 for PD 1426
// (https://gisapps.chicago.gov/gisimages/zoning_pds/PD1426.pdf, pages 94 to 96): the outlines, the tree islands, the planted
// edges, the south lot's driveway from Halsted and its shuttle loop. The approval of January 23, 2025 no longer has these
// sheets ("to be developed in future phases"), so the lots may not be built. In December 2026 the land was the casino's
// construction yard.
// The north lot is 7.5 m further east than drawn, up to Jefferson St's sidewalk as the 2025 plan has the street, and its
// track side follows the film's corridor, which is wider than today's railroad: up to about 10 m of the plan's lot is lost
// there, with its shortest column of stalls, and the islands at the columns' ends move with it.
// Assumed: the stalls' stripes (9 x 18 ft, in the rows the islands mark out), the parked cars, the light poles, the
// fence's height, the grass between the north lot and Jefferson's sidewalk.
//
// Plan coordinates are pixels of each sheet at 200 dpi (1 in = 100 ft), x east and y south; sw is where Halsted's and
// Erie's property lines meet, in the film's metres.
const PX = 0.1524, SW_PX = [212, 1405];
const FENCE = [[340, 80], [513, 452], [617, 630], [750, 845], [898, 1055], [1000, 1215], [1135, 1405]];   // the tracks' side
// planted areas, as polygons: the edges, the driveway's two sides, the loop's
const BEDS = [
  [[212, 80], [272, 80], [272, 122], [234, 122], [226, 1022], [248, 1022], [248, 1060], [436, 1060], [436, 908], [453, 908], [453, 1070], [436, 1092], [212, 1092]],
  [[308, 80], [340, 80], [356, 122], [308, 142]],
  [[212, 1142], [800, 1142], [835, 1122], [862, 1140], [879, 1170], [870, 1190], [858, 1165], [845, 1156], [248, 1156], [248, 1199], [212, 1199]],
  [[212, 1199], [224, 1199], [224, 1358], [248, 1358], [248, 1398], [1090, 1398], [1096, 1405], [212, 1405]],
  [[482, 908], [500, 908], [522, 922], [502, 934], [498, 1018], [484, 1018]], [[522, 922], [664, 922], [664, 932], [522, 932]],
  [[664, 922], [684, 906], [702, 920], [808, 1075], [800, 1105], [780, 1114], [762, 1100], [762, 1040], [742, 1008], [688, 932], [664, 932]],
  [[476, 1068], [732, 1068], [728, 1091], [484, 1091]], [[526, 995], [710, 995], [710, 1006], [526, 1006]],
];
// the rows' straight islands and the stubs between the edges' stalls [x, y of the middle, width, height], with round ends
const ISLANDS = [[307, 477, 20, 70], [307, 593, 20, 70], [307, 710, 20, 70], [425, 710, 15, 70], [307, 825, 20, 70], [458, 825, 15, 70], [307, 942, 20, 70],
  [305, 1253, 20, 32], [305, 1302, 20, 32], [510, 1253, 15, 32], [510, 1302, 15, 32], [730, 1253, 15, 32], [730, 1302, 15, 32],
  [240, 370, 32, 14], [234, 590, 30, 14], [234, 810, 30, 14], [512, 1172, 14, 36], [716, 1172, 14, 36], [495, 1382, 14, 36], [749, 1382, 14, 36]];
// the islands at the rows' ends by the tracks: square to the stalls, stepped where the lower row runs on a stall further,
// and only the side to the aisle on the slant [x, y of the corner]
const STEPPED = [[398.5, 441], [466, 557], [534, 673.5], [602, 789]];
const STEP = [[0, 6], [6, 0], [15, 4], [47, 59], [41, 70], [32, 72], [18, 71], [18, 35], [0, 35]];
const ODD = [[[303, 285], [310, 270], [322, 270], [342, 305], [314, 322], [328, 356], [357, 341], [383, 390], [376, 396], [354, 396], [354, 360], [319, 360], [319, 396], [302, 396]],
  [[926, 1236], [932, 1233], [957, 1268], [926, 1268]], [[944, 1283], [964, 1283], [985, 1307], [985, 1316], [944, 1316]]];
const STUBS = [[410, 295, 0], [498, 460, 1], [602, 635, 2], [735, 850, 3], [880, 1060, 4]];   // square to the tracks' fence (and which part of it)
// stalls: rows [x from, x to, y of the stalls' front, y of their back], each filled from island to island
const ROWS = [[318, 398, 477, 441], [318, 416, 477, 513], [318, 465, 593, 557], [318, 483, 593, 629], [318, 417, 710, 674], [433, 533, 710, 674], [318, 417, 710, 746], [433, 551, 710, 746],
  [318, 450, 825, 789], [466, 601, 825, 789], [318, 450, 825, 861], [466, 619, 825, 861], [318, 435, 942, 906], [318, 435, 942, 978],
  [250, 504, 1157, 1193], [520, 708, 1157, 1193], [724, 844, 1157, 1193], [316, 502, 1277, 1241], [518, 722, 1277, 1241], [738, 925, 1277, 1241],
  [316, 502, 1277, 1313], [518, 722, 1277, 1313], [738, 943, 1277, 1313], [250, 487, 1397, 1361], [503, 741, 1397, 1361], [757, 1075, 1397, 1361]];
// the north lot: Halsted's and Chicago Ave's property lines meet at NW_PX, 313 m north of Erie's; moved EAST metres
const NW_PX = [67, 97], NORTH_BY = 313, EAST = 7.5;
const N_EDGE = [[82, 200], [82, 185], [168, 115], [380, 115], [610, 92], [682, 92]];   // its outline but for the tracks' side
const N_BEDS = [[...N_EDGE, [682, 130], [640, 130], [612, 140], [608, 106], [392, 127], [390, 165], [372, 165], [370, 128], [204, 128], [202, 160], [192, 165], [172, 135], [112, 182], [134, 215], [104, 215]],
  [[673, 170], [682, 170], [682, 1071], [673, 1071]]];
const N_ISLANDS = [[327, 223, 72, 24], [443, 218, 72, 24], [560, 204, 72, 26], [327, 397, 72, 15], [443, 397, 72, 15], [443, 583, 72, 15], [560, 447, 72, 15], [560, 668, 72, 15],
  [656, 190, 34, 20], [656, 414, 34, 14], [656, 634, 34, 14], [656, 837, 34, 14], [655, 1052, 36, 38]];
// its columns: x of the middle, and y from and to of each run of stalls (null: to the island at its south end)
const COLUMNS = [[327, [[236, 389], [405, null]]], [443, [[231, 389], [405, 575], [591, null]]], [560, [[218, 439], [455, 660], [676, null]]]];
const HALSTED = [228, 130, 1018];                                  // x of the curb, y from, y to
const STALL = 18, DEEP = 36;                                       // 9 ft, 18 ft

export const CASINO_LOT_SITES = (sw) => [[[212, 80], ...FENCE, SW_PX].flatMap(([x, y]) => [sw.x + (x - SW_PX[0]) * PX, sw.y + (y - SW_PX[1]) * PX]),
  [...N_EDGE, [682, 1262]].flatMap(([x, y]) => [sw.x + EAST + (x - NW_PX[0]) * PX, sw.y - NORTH_BY + (y - NW_PX[1]) * PX])];

// clip(x, z) -> [x, z], pulled back to the railway's west edge; lat(x, z): metres east of the line (west of it below 0; null
// far off); under(x, z, m): whether a point lies within m of a viaduct's deck or ramp, where no tree or car goes; rail(l): the line's course l metres east of it, [[x, z], ...] from south to north. Returns { group, trees: [[x, z], ...] }.
export function buildCasinoLot({ THREE, sw, clip, lat, rail, grain, ground, hash, under = () => false }) {
  const group = new THREE.Group(); group.name = "casino-lot";
  const free = (x, z) => { const l = lat(x, z); return l === null || Math.abs(l) > 20.2; };   // clear of the railway
  let frame = [SW_PX, sw.x, sw.y];                                // which sheet the plan coordinates are of (the south lot's first)
  const W = ([x, y]) => [frame[1] + (x - frame[0][0]) * PX, frame[2] + (y - frame[0][1]) * PX];
  const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 1, side: THREE.DoubleSide, ...extra });
  const y0 = 0.025;
  // the pavement, its track side sampled so that it follows the line where that is nearer
  const edge = [];
  for (let i = 0; i < FENCE.length - 1; i++) for (let k = 0; k < 12; k++) edge.push(clip(...W(FENCE[i].map((v, j) => v + (FENCE[i + 1][j] - v) * k / 12))));
  edge.push(clip(...W(FENCE[FENCE.length - 1])));
  const flat = (poly, y) => {
    const c = poly.map(([x, z]) => new THREE.Vector2(x, z)), pos = [];
    for (const t of THREE.ShapeUtils.triangulateShape(c, [])) for (const k of t) pos.push(c[k].x, y, c[k].y);
    return pos;
  };
  const mesh = (pos, material) => {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    // (all of it faces up, whichever way its triangles wind)
    g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((v, i) => (i % 3 === 1 ? 1 : 0)), 3));
    const m = ground(new THREE.Mesh(g, material)); m.receiveShadow = true; group.add(m); return m;
  };
  const up = (o) => ({ ...o, side: THREE.FrontSide });
  const face = (pos) => {                                          // wound to face up
    for (let i = 0; i < pos.length; i += 9) {
      const n = (pos[i + 5] - pos[i + 2]) * (pos[i + 6] - pos[i]) - (pos[i + 3] - pos[i]) * (pos[i + 8] - pos[i + 2]);
      if (n < 0) for (let k = 0; k < 3; k++) { const v = pos[i + 3 + k]; pos[i + 3 + k] = pos[i + 6 + k]; pos[i + 6 + k] = v; }
    }
    return pos;
  };
  const sheet = (pos, color, kind, extra) => mesh(face(pos), kind ? grain(std(color, up(extra)), kind) : std(color, up(extra)));
  const paving = flat([W([212, 80]), ...edge, W(SW_PX)], y0);

  // the planted beds: a curb, and grass inside it
  const curb = [], grass = [], sides = [], beds = [];
  const bed = (poly, world = false) => {
    const P = world ? poly : poly.map(W); if (!world && !P.every(([x, z]) => free(x, z))) return;
    beds.push(P);
    curb.push(...flat(P, y0 + 0.14));
    let area = 0; P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length]; area += x * v - u * z; });
    const s = area > 0 ? 1 : -1, n = P.length;
    const nrm = P.map(([x, z], i) => { const [u, v] = P[(i + 1) % n], l = Math.hypot(u - x, v - z) || 1; return [-(v - z) / l * s, (u - x) / l * s]; });
    grass.push(...flat(P.map(([x, z], i) => { const a = nrm[(i + n - 1) % n], b = nrm[i], k = 0.18 / Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]); return [x + (a[0] + b[0]) * k, z + (a[1] + b[1]) * k]; }), y0 + 0.17));
    P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % n], h = y0 + 0.14; sides.push(x, y0, z, u, y0, v, u, h, v, x, y0, z, u, h, v, x, h, z); });
  };
  BEDS.forEach((p) => bed(p));   // (not forEach(bed): the index would pass as `world`)
  const pill = (x, y, w, h, turn = 0) => {                          // a w x h island with round ends
    const r = Math.min(w, h) / 2, P = [], c = Math.cos(turn), s = Math.sin(turn);
    for (const [cx, cy, a] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let k = 0; k <= 3; k++) {
      const t = (a + k / 3) * Math.PI / 2, u = cx * (w / 2 - r) + Math.cos(t) * r, v = cy * (h / 2 - r) + Math.sin(t) * r;
      const q = [x + u * c - v * s, y + u * s + v * c], l = P[P.length - 1];
      if (!l || Math.hypot(q[0] - l[0], q[1] - l[1]) > 0.1) P.push(q);
    }
    if (Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) < 0.1) P.pop();
    return P;
  };
  for (const i of ISLANDS) bed(pill(...i));
  for (const [x, y] of STEPPED) bed(STEP.map(([u, v]) => [x + u, y + v]));
  ODD.forEach((p) => bed(p));
  for (const [x, y, i] of STUBS) bed(pill(x, y, 14, 36, Math.atan2(FENCE[i + 1][1] - FENCE[i][1], FENCE[i + 1][0] - FENCE[i][0])));

  // the stalls: stripes, and a car in some of them
  const lines = [], cars = [];
  const inBed = (x, z) => beds.some((P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; });
  // a line of stalls: from a, along unit u for L pixels, each running DEEP the way of v
  let id = 0;
  const stalls = (a, u, v, L, wide = STALL) => {
    const at = (s, t) => W([a[0] + u[0] * s + v[0] * t, a[1] + u[1] * s + v[1] * t]);
    const n = Math.floor(L / wide + 0.01), ok = [];
    for (let i = 0; i < n; i++) ok.push([[0.5, 0.5], [0.1, 0.1], [0.9, 0.1], [0.1, 0.9], [0.9, 0.9]].every(([p, q]) => { const [x, z] = at((i + p) * wide, q * DEEP); return free(x, z) && !under(x, z, 0.3) && !inBed(x, z); }));
    for (let i = 0; i <= n; i++) {
      if (!ok[i] && !ok[i - 1]) continue;
      const s = i * wide, h = 0.33;                               // 4 in wide
      lines.push(...flat([at(s - h, 1), at(s + h, 1), at(s + h, DEEP), at(s - h, DEEP)], y0 + 0.02));
    }
    ok.forEach((good, i) => {
      id++;
      if (!good || hash(9.1e6 + id) > 0.55) return;
      const [x, z] = at((i + 0.5) * wide, DEEP * 0.52), flip = hash(9.2e6 + id) < 0.25 ? 1 : 0;
      cars.push([x, z, Math.atan2(-v[1], v[0]) + Math.PI * flip + (hash(9.3e6 + id) - 0.5) * 0.05, hash(9.4e6 + id), hash(9.5e6 + id)]);
    });
  };
  for (const [x0, x1, f, b] of ROWS) stalls([x0, f], [1, 0], [0, Math.sign(b - f)], x1 - x0, (x1 - x0) / Math.floor((x1 - x0) / 17));
  stalls([HALSTED[0], HALSTED[1]], [0, 1], [1, 0], HALSTED[2] - HALSTED[1]);
  for (let i = 0; i < 5; i++) {                                    // along the tracks' fence, between its stubs
    const [ax, ay] = FENCE[i], [bx, by] = FENCE[i + 1], L = Math.hypot(bx - ax, by - ay), u = [(bx - ax) / L, (by - ay) / L], v = [-u[1], u[0]];
    const from = i === 0 ? 75 : 6;
    stalls([ax + u[0] * from + v[0] * 14, ay + u[1] * from + v[1] * 14], u, v, L - from - 6);
  }

  /* ---- the north lot ---- */
  const southRuns = [[W([212, 80]), W([212, 1092])], [W([212, 1142]), W(SW_PX)], [W(SW_PX), edge[edge.length - 1]]];
  for (let i = 0; i < edge.length - 1; i++) southRuns.push([edge[i], edge[i + 1]]);
  const T2 = [], trees = [], keep = () => { trees.push(...T2.map(W).filter(([x, z]) => free(x, z) && !under(x, z, 3.5))); T2.length = 0; };   // (T2: this sheet's)
  // the trees: down Halsted, both sides of the driveway, along Erie, and two to an island
  for (let y = 130; y < 1010; y += 50) T2.push([219, y]);
  for (let x = 268; x < 440; x += 50) T2.push([x, 1077]);
  for (let x = 266; x < 830; x += 50) T2.push([x, 1149]);
  for (let x = 280; x < 1070; x += 50) T2.push([x, 1401]);
  for (let y = 1215; y < 1360; y += 50) T2.push([218, y]);
  for (let x = 506; x < 720; x += 50) T2.push([x, 1079]);
  T2.push([490, 942], [490, 985], [715, 942], [738, 982], [764, 1020], [776, 1080]);
  for (const [x, y, w, h] of ISLANDS) if (h > 50) T2.push([x, y - 18], [x, y + 18]); else if (w < 30) T2.push([x, y]);
  for (const [x, y] of STEPPED) T2.push([x + 13, y + 18], [x + 31, y + 55]);
  T2.push([318, 292], [311, 370], [368, 370], [935, 1255], [962, 1301]);
  keep();
  const southPoles = [[307, 477], [307, 710], [425, 710], [624, 832], [307, 942], [510, 1277], [730, 1277]].map(W);
  frame = [NW_PX, sw.x + EAST, sw.y - NORTH_BY];
  const PXOF = ([x, z]) => [NW_PX[0] + (x - frame[1]) / PX, NW_PX[1] + (z - frame[2]) / PX];
  // its track side, from the south tip (where the corridor meets its east edge) to Halsted's end
  const inLot = ([x, y]) => x >= 82 && x <= 682 && y > 120 && y < 1330;
  const side = rail(19).filter((q) => inLot(PXOF(q))), inner = rail(20.5).filter((q) => inLot(PXOF(q)));
  const tip = [W([682, 0])[0], side[0][1]], top = [W([82, 0])[0], side[side.length - 1][1]];
  paving.push(...flat([tip, ...side, top, ...N_EDGE.slice(1).map(W)], y0));
  // (and its way out to Jefferson St, between the last island and the tip, over the grass by the sidewalk)
  const J = (y) => 102 + (y - 182) * PX * 0.055;                  // the sidewalk's west edge, metres east of Halsted's line
  const out = (y) => [sw.x + J(y) + 0.1, W([0, y])[1]];
  paving.push(...flat([W([681, 1071]), out(1071), out(1120), W([681, 1120])], y0));
  bed([W([683, 92]), out(92), out(1070), W([683, 1070])], true);
  bed([W([683, 1121]), out(1121), out(1240), W([683, 1240])], true);
  for (const p of N_BEDS) bed(p);
  for (const i of N_ISLANDS) bed(pill(...i));
  bed([...side.filter((q) => PXOF(q)[1] > 1121), ...[[600, 1121], [682, 1121]].map(W), tip], true);   // the planted tip
  const strip = side.filter((q) => PXOF(q)[1] <= 1121 && PXOF(q)[1] > 205), within = inner.filter((q) => PXOF(q)[1] <= 1121 && PXOF(q)[1] > 205);
  for (let i = 0; i < Math.min(strip.length, within.length) - 1; i++) bed([strip[i], strip[i + 1], within[i + 1], within[i]], true);
  // the island at each column's south end, the drive along the fence's stalls kept clear
  const hit = (x) => { for (let y = 1262; y > 150; y -= 2) { const l = lat(...W([x, y])); if (l === null || l > 33) return y; } return 150; };
  for (const [cx, runs] of COLUMNS) {
    const a = hit(cx - 36), b = hit(cx);
    bed([[cx - 36, a - 21], [cx, a - 21], [cx, b - 35], [cx + 36, b - 35], [cx + 36, b + 12], [cx + 30, b + 26], [cx + 18, b + 26], [cx - 36, a]]);
    T2.push([cx - 16, a - 2], [cx + 18, b - 4]);
    for (const [y0, y1] of runs) for (const [s, end] of [[-1, a - 22], [1, b - 36]]) {
      const L = (y1 ?? end) - y0; if (L < 17) continue;
      stalls([cx, y0], [0, 1], [s, 0], L, L / Math.floor(L / 17));
    }
  }
  for (const [y0, y1] of [[201, 406], [422, 626], [642, 829], [845, 1032]]) stalls([637, y0], [0, 1], [1, 0], y1 - y0, (y1 - y0) / Math.floor((y1 - y0) / 17));
  stalls([393, 166], [1, 0], [0, -1], 210); stalls([205, 166], [1, 0], [0, -1], 164);
  // along the fence: straight runs of stalls between stubs
  {
    const P = within.map(PXOF), n = 4;                             // from south to north
    for (let k = 0; k < n; k++) {
      const a = P[Math.floor(k * (P.length - 1) / n)], b = P[Math.floor((k + 1) * (P.length - 1) / n)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], v = [-u[1], u[0]];
      if (k) bed(pill(a[0] + v[0] * 20, a[1] + v[1] * 20, 14, 36, Math.atan2(u[1], u[0])));
      stalls([a[0] + u[0] * 9 + v[0] * 3, a[1] + u[1] * 9 + v[1] * 3], u, v, L - 18);
    }
  }
  for (let x = 190; x < 680; x += 50) T2.push([x, x < 380 ? 121 : 121 - (x - 380) * 0.09]);
  for (const [x, y, w] of N_ISLANDS) if (w === 72) T2.push([x - 19, y], [x + 19, y]); else T2.push([x - 6, y]);
  T2.push([381, 150], [198, 140], [640, 1150], [664, 1190]);
  keep();
  const northPoles = [[327, 397], [443, 397], [443, 583], [560, 447], [560, 668]].map(W);
  const northRuns = [[W([682, 92]), W([682, 1071])], [W([682, 1120]), tip], [top, W([82, 185])]];
  for (let i = 1; i < N_EDGE.length - 1; i++) northRuns.push([W(N_EDGE[i]), W(N_EDGE[i + 1])]);
  [tip, ...side, top].forEach((q, i, A) => { if (i) northRuns.push([A[i - 1], q]); });

  sheet(paving, 0x5b5d5f, "asphalt");
  sheet(curb, 0xb9b8b1, "concrete"); sheet(grass, 0x7fa56a, "grass");
  {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(sides, 3)); g.computeVertexNormals();
    group.add(new THREE.Mesh(g, std(0xaeada6)));
  }
  sheet(lines, 0xe6e6e0, null, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });

  // the cars: a body drawn in profile, the glass above it, four wheels
  const inst = (g, material, n, cast = true) => { const m = new THREE.InstancedMesh(g, material, n); m.castShadow = cast; m.receiveShadow = true; m.frustumCulled = false; group.add(m); return m; };
  const profile = (pts, width) => { const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: width, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.08, bevelSegments: 1 }); g.translate(0, 0, -width / 2); return g; };
  const body = profile([[-2.2, 0.35], [2.2, 0.35], [2.25, 0.68], [2.05, 0.86], [1.05, 0.97], [-1.95, 1.0], [-2.25, 0.85]], 1.62);
  const glass = profile([[-1.8, 0.98], [1.0, 0.96], [0.3, 1.42], [-1.25, 1.44]], 1.36);
  const roof = profile([[-1.22, 1.45], [0.26, 1.43], [0.1, 1.5], [-1.05, 1.52]], 1.3);
  const wheel = new THREE.CylinderGeometry(0.33, 0.33, 1.78, 12); wheel.rotateX(Math.PI / 2); wheel.translate(0, 0.33, 0);
  const paint = () => new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.15 });
  const B = inst(body, paint(), cars.length), R = inst(roof, paint(), cars.length);
  const G = inst(glass, new THREE.MeshStandardMaterial({ color: 0x27313a, roughness: 0.25, metalness: 0.2 }), cars.length);
  const T = inst(wheel, new THREE.MeshStandardMaterial({ color: 0x1b1c1e, roughness: 0.9 }), cars.length * 2, false);
  // (the film's shadow map trims a car's shadow away at this camera's height: a dark patch under each, on the side away from the sun)
  const D = inst(new THREE.PlaneGeometry(4.5, 1.95).rotateX(-Math.PI / 2), std(0x2b2c2e, { polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), cars.length, false);
  const PAINTS = [0xe8e9e8, 0xe8e9e8, 0x1f2124, 0x1f2124, 0x6f7478, 0x8f9498, 0xb9bdc0, 0x2f4a6b, 0x7d2424, 0x4a5a4c], o = new THREE.Object3D(), c = new THREE.Color();
  cars.forEach(([x, z, turn, p, s], i) => {
    const tall = s > 0.55 ? 1.18 : 1;                               // (some are SUVs)
    o.position.set(x, y0, z); o.rotation.set(0, turn, 0); o.scale.set(1, tall, 1); o.updateMatrix();
    for (const m of [B, R, G]) m.setMatrixAt(i, o.matrix);
    o.position.set(x - 0.4, y0 + 0.03, z - 0.44); o.scale.set(1, 1, 1); o.updateMatrix(); D.setMatrixAt(i, o.matrix);
    c.setHex(PAINTS[Math.floor(p * PAINTS.length)]); B.setColorAt(i, c); R.setColorAt(i, c);
    o.scale.set(1, 1, 1);
    [-1.38, 1.38].forEach((a, k) => { o.position.set(x + Math.cos(turn) * a, y0, z - Math.sin(turn) * a); o.updateMatrix(); T.setMatrixAt(i * 2 + k, o.matrix); });
  });

  // the fence: posts and three rails, round each lot, but for the ways in
  // (nor, round the south lot, inside Halsted's solid ramp: its wall closes the lot there; the north lot's fence runs on under the open deck)
  const runs = [...southRuns.flatMap((r) => {
    const [[ax, az], [bx, bz]] = r, n = Math.ceil(Math.hypot(bx - ax, bz - az) / 2.4), at = (i) => [ax + (bx - ax) * i / n, az + (bz - az) * i / n], hid = Array.from({ length: n }, (_, i) => under(...at(i), 0.2) || under(...at(i + 1), 0.2));
    if (!hid.some(Boolean)) return [r];
    const out = []; let from = null;
    for (let i = 0; i <= n; i++) if (i < n && !hid[i]) from ??= i; else if (from !== null) { out.push([at(from), at(i)]); from = null; }
    return out;
  }), ...northRuns];
  const posts = [], rails = [];
  for (const [[ax, az], [bx, bz]] of runs) {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 2.4)); if (L < 0.2) continue;
    for (let i = 0; i < n; i++) posts.push([ax + (bx - ax) * i / n, az + (bz - az) * i / n]);
    for (const h of [0.35, 0.9, 1.4]) rails.push([(ax + bx) / 2, h, (az + bz) / 2, L, Math.atan2(-(bz - az), bx - ax)]);
  }
  const iron = std(0x202326, { roughness: 0.7 }), box = new THREE.BoxGeometry(1, 1, 1);
  const P = inst(box, iron, posts.length), Q = inst(box, iron, rails.length);
  posts.forEach(([x, z], i) => { o.rotation.set(0, 0, 0); o.position.set(x, 0.78, z); o.scale.set(0.07, 1.5, 0.07); o.updateMatrix(); P.setMatrixAt(i, o.matrix); });
  rails.forEach(([x, y, z, L, a], i) => { o.rotation.set(0, a, 0); o.position.set(x, y, z); o.scale.set(L, 0.045, 0.045); o.updateMatrix(); Q.setMatrixAt(i, o.matrix); });

  // light poles on some of the islands: two heads each
  const poles = [...southPoles, ...northPoles].filter(([x, z]) => free(x, z));
  const S = inst(new THREE.CylinderGeometry(0.07, 0.11, 8, 8), iron, poles.length), A = inst(box, iron, poles.length);
  poles.forEach(([x, z], i) => { o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); o.position.set(x, 4.1, z); o.updateMatrix(); S.setMatrixAt(i, o.matrix); o.position.set(x, 8.1, z); o.scale.set(0.3, 0.12, 2.6); o.updateMatrix(); A.setMatrixAt(i, o.matrix); });

  group.userData.cars = cars.length;
  return { group, trees };
}
