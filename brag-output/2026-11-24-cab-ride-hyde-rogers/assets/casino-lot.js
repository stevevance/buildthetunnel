// The interim employee parking lot at Bally's Chicago, in the triangle between Halsted St, Erie St and the tracks, for the
// cab-ride film. From "Phase 1: Employee Parking Lot - South" (Gensler, updated January 17, 2024) in the City's site plan
// approval of February 7, 2024 for PD 1426 (https://gisapps.chicago.gov/gisimages/zoning_pds/PD1426.pdf, page 95): the
// triangle, the tree islands, the planted edges, the driveway from Halsted and the shuttle loop. The approval of January 23,
// 2025 no longer has this sheet, so the lot may not be built. In December 2026 the land was the casino's construction yard.
// Assumed: the stalls' stripes (9 x 18 ft, in the rows the islands mark out), the parked cars, the light poles, the
// fence's height.
//
// Plan coordinates are pixels of that sheet at 200 dpi (1 in = 100 ft), x east and y south; sw is where Halsted's and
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
// the rows' islands [x, y of the middle, width, height, lean], and the stubs between the edges' stalls
const ISLANDS = [[312, 330, 20, 125, 0], [366, 370, 26, 54, 8], [307, 477, 20, 70, 0], [422, 477, 26, 70, 16], [307, 593, 20, 70, 0], [489, 593, 26, 70, 16],
  [307, 710, 20, 70, 0], [425, 710, 15, 70, 0], [558, 710, 26, 70, 16], [307, 825, 20, 70, 0], [458, 825, 15, 70, 0], [629, 825, 28, 70, 16], [307, 942, 20, 70, 0],
  [305, 1253, 20, 32, 0], [305, 1302, 20, 32, 0], [510, 1253, 15, 32, 0], [510, 1302, 15, 32, 0], [730, 1253, 15, 32, 0], [730, 1302, 15, 32, 0], [938, 1253, 26, 32, 10], [964, 1301, 38, 30, 4],
  [240, 370, 32, 14, 0], [234, 590, 30, 14, 0], [234, 810, 30, 14, 0], [512, 1172, 14, 36, 0], [716, 1172, 14, 36, 0], [495, 1382, 14, 36, 0], [749, 1382, 14, 36, 0]];
const STUBS = [[410, 295], [498, 460], [602, 635], [735, 850], [880, 1060]];
// stalls: rows [x from, x to, y of the stalls' front, y of their back]
const ROWS = [[318, 408, 477, 441], [318, 408, 477, 513], [318, 475, 593, 557], [318, 475, 593, 629], [318, 543, 710, 674], [318, 543, 710, 746],
  [318, 614, 825, 789], [318, 614, 825, 861], [318, 432, 942, 906], [318, 432, 942, 978], [250, 845, 1157, 1193], [316, 925, 1277, 1241], [316, 943, 1277, 1313], [250, 1075, 1397, 1361]];
const HALSTED = [228, 130, 1018];                                  // x of the curb, y from, y to
const STALL = 18, DEEP = 36;                                       // 9 ft, 18 ft

export const CASINO_LOT_SITE = (sw) => [[212, 80], ...FENCE, SW_PX].flatMap(([x, y]) => [sw.x + (x - SW_PX[0]) * PX, sw.y + (y - SW_PX[1]) * PX]);

// clip(x, z) -> [x, z], pulled back to the railway's edge; free(x, z): clear of the railway. Returns { group, trees: [[x, z], ...] }.
export function buildCasinoLot({ THREE, sw, clip, free, grain, ground, hash }) {
  const group = new THREE.Group(); group.name = "casino-lot";
  const W = ([x, y]) => [sw.x + (x - SW_PX[0]) * PX, sw.y + (y - SW_PX[1]) * PX];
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
  sheet(flat([W([212, 80]), ...edge, W(SW_PX)], y0), 0x5b5d5f, "asphalt");

  // the planted beds: a curb, and grass inside it
  const curb = [], grass = [], sides = [], beds = [];
  const bed = (poly) => {
    const P = poly.map(W); if (!P.every(([x, z]) => free(x, z))) return;
    beds.push(P);
    curb.push(...flat(P, y0 + 0.14));
    let area = 0; P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % P.length]; area += x * v - u * z; });
    const s = area > 0 ? 1 : -1, n = P.length;
    const nrm = P.map(([x, z], i) => { const [u, v] = P[(i + 1) % n], l = Math.hypot(u - x, v - z) || 1; return [-(v - z) / l * s, (u - x) / l * s]; });
    grass.push(...flat(P.map(([x, z], i) => { const a = nrm[(i + n - 1) % n], b = nrm[i], k = 0.18 / Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]); return [x + (a[0] + b[0]) * k, z + (a[1] + b[1]) * k]; }), y0 + 0.17));
    P.forEach(([x, z], i) => { const [u, v] = P[(i + 1) % n], h = y0 + 0.14; sides.push(x, y0, z, u, y0, v, u, h, v, x, y0, z, u, h, v, x, h, z); });
  };
  BEDS.forEach(bed);
  for (const [x, y, w, h, lean] of ISLANDS) bed([[x - w / 2 - lean / 2, y - h / 2], [x + w / 2 - lean / 2, y - h / 2], [x + w / 2 + lean / 2, y + h / 2], [x - w / 2 + lean / 2, y + h / 2]]);
  sheet(curb, 0xb9b8b1, "concrete"); sheet(grass, 0x7fa56a, "grass");
  {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(sides, 3)); g.computeVertexNormals();
    group.add(new THREE.Mesh(g, std(0xaeada6)));
  }

  // the stalls: stripes, and a car in some of them
  const lines = [], cars = [];
  const inBed = (x, z) => beds.some((P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; });
  // a line of stalls: from a, along unit u for L pixels, each running DEEP the way of v
  let id = 0;
  const stalls = (a, u, v, L) => {
    const at = (s, t) => W([a[0] + u[0] * s + v[0] * t, a[1] + u[1] * s + v[1] * t]);
    const n = Math.floor(L / STALL), ok = [];
    for (let i = 0; i < n; i++) ok.push([[0.5, 0.5], [0.1, 0.1], [0.9, 0.1], [0.1, 0.9], [0.9, 0.9]].every(([p, q]) => { const [x, z] = at((i + p) * STALL, q * DEEP); return free(x, z) && !inBed(x, z); }));
    for (let i = 0; i <= n; i++) {
      if (!ok[i] && !ok[i - 1]) continue;
      const s = i * STALL, h = 0.33;                               // 4 in wide
      lines.push(...flat([at(s - h, 1), at(s + h, 1), at(s + h, DEEP), at(s - h, DEEP)], y0 + 0.02));
    }
    ok.forEach((good, i) => {
      id++;
      if (!good || hash(9.1e6 + id) > 0.55) return;
      const [x, z] = at((i + 0.5) * STALL, DEEP * 0.52), flip = hash(9.2e6 + id) < 0.25 ? 1 : 0;
      cars.push([x, z, Math.atan2(-v[1], v[0]) + Math.PI * flip + (hash(9.3e6 + id) - 0.5) * 0.05, hash(9.4e6 + id), hash(9.5e6 + id)]);
    });
  };
  for (const [x0, x1, f, b] of ROWS) stalls([x0, f], [1, 0], [0, Math.sign(b - f)], x1 - x0);
  stalls([HALSTED[0], HALSTED[1]], [0, 1], [1, 0], HALSTED[2] - HALSTED[1]);
  for (let i = 0; i < 5; i++) {                                    // along the tracks' fence, between its stubs
    const [ax, ay] = FENCE[i], [bx, by] = FENCE[i + 1], L = Math.hypot(bx - ax, by - ay), u = [(bx - ax) / L, (by - ay) / L], v = [-u[1], u[0]];
    const from = i === 0 ? 75 : 6;
    stalls([ax + u[0] * from + v[0] * 14, ay + u[1] * from + v[1] * 14], u, v, L - from - 6);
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

  // the fence: posts and three rails, along Halsted (but for the driveway), Erie and the tracks
  const runs = [[W([212, 80]), W([212, 1092])], [W([212, 1142]), W(SW_PX)], [W(SW_PX), edge[edge.length - 1]]];
  for (let i = 0; i < edge.length - 1; i++) runs.push([edge[i], edge[i + 1]]);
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
  const poles = [[307, 477], [307, 710], [425, 710], [629, 825], [307, 942], [510, 1277], [730, 1277]].map(W).filter(([x, z]) => free(x, z));
  const S = inst(new THREE.CylinderGeometry(0.07, 0.11, 8, 8), iron, poles.length), A = inst(box, iron, poles.length);
  poles.forEach(([x, z], i) => { o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); o.position.set(x, 4.1, z); o.updateMatrix(); S.setMatrixAt(i, o.matrix); o.position.set(x, 8.1, z); o.scale.set(0.3, 0.12, 2.6); o.updateMatrix(); A.setMatrixAt(i, o.matrix); });

  // the trees: down Halsted, both sides of the driveway, along Erie, and two to an island
  const T2 = [];
  for (let y = 130; y < 1010; y += 50) T2.push([219, y]);
  for (let x = 268; x < 440; x += 50) T2.push([x, 1077]);
  for (let x = 266; x < 830; x += 50) T2.push([x, 1149]);
  for (let x = 280; x < 1070; x += 50) T2.push([x, 1401]);
  for (let y = 1215; y < 1360; y += 50) T2.push([218, y]);
  for (let x = 506; x < 720; x += 50) T2.push([x, 1079]);
  T2.push([490, 942], [490, 985], [715, 942], [738, 982], [764, 1020], [776, 1080]);
  for (const [x, y, w, h, lean] of ISLANDS) if (h > 50) T2.push([x - lean / 3, y - h * 0.27], [x + lean / 3, y + h * 0.27]); else if (w < 36) T2.push([x, y]);
  group.userData.cars = cars.length;
  return { group, trees: T2.map(W).filter(([x, z]) => free(x, z)) };
}
