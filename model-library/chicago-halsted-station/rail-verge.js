/*
 * The rough ground beside the CrossTowner's and the freight track's rails, from the north portal to the Halsted St viaduct:
 * gravel by the ballast, then dirt, weeds and grass, with brush and a few small trees toward the edges. Two models draw it, each its own stretch,
 * and the stretches meet without a seam: chicago-halsted-station.js from row VERGE_STATION north, and Chicago Cityscape's
 * crosstowner-track-halsted.js south of it (January 1, 2027).
 *
 * What it's drawn from: Cook County's aerial photos of 2022 and 2025, which show this railroad's land as grass and brush west of the
 * rails and gravel and weeds along them. Looked at, not traced: the patches and each plant are made up. The edges are where the map's other
 * models begin (the Bally's parking lots of the 2024 plan, Jefferson St's sidewalk, the Halsted viaduct's wall), and
 * between Erie St and the Ohio St ramp the edge of the railroad's parcel (Cook County, 2025).
 */

// Every 5 m, south to north: [lng, lat] of the line, then metres from it: the ground's west edge, the edge of our own tracks' ballast or
// walls (the same on both sides), the freight track's middle and the ground's east edge
const ROWS = [
  [-87.6442168,41.8923442,18.2,6.2,9.2,36], [-87.6442547,41.8923791,18.2,6.2,9.6,36], [-87.6442926,41.892414,18.2,6.2,10,36], [-87.6443305,41.8924489,18.2,6.2,10.3,36],
  [-87.6443684,41.8924838,18.2,6.2,10.6,36], [-87.6444062,41.8925188,18.2,6.2,10.8,36], [-87.644444,41.8925537,18.2,6.2,11,36], [-87.6444818,41.8925887,18.2,6.2,11.1,36.5],
  [-87.6445195,41.8926237,18.2,6.2,11.1,36.3], [-87.6445572,41.8926588,18.2,6.2,11.1,35.8], [-87.6445947,41.8926939,18.2,6.2,11.1,35.3], [-87.6446322,41.8927291,18.2,6.2,11,35],
  [-87.6446696,41.8927643,18.2,6.2,10.9,34.5], [-87.644707,41.8927996,18.2,6.2,10.8,34], [-87.6447442,41.8928349,18.2,6.2,10.7,33.5], [-87.6447814,41.8928703,18.2,6.2,10.6,32.8],
  [-87.6448185,41.8929057,18.2,6.2,10.4,32.3], [-87.6448555,41.8929412,18.2,6.2,10.3,31.5], [-87.6448925,41.8929767,18.2,6.2,10.2,31], [-87.6449294,41.8930122,18.2,6.2,10.1,30.3],
  [-87.6449663,41.8930478,18.2,6.2,10,30], [-87.6450032,41.8930833,18.2,6.2,9.9,29.5], [-87.64504,41.8931189,18.2,6.2,9.9,29.3], [-87.6450769,41.8931545,18.2,6.2,9.8,29],
  [-87.6451137,41.89319,18.2,6.2,9.8,28.8], [-87.6451506,41.8932256,18.2,6.2,9.8,28.5], [-87.6451875,41.8932612,18.2,6.2,9.8,28.3], [-87.6452244,41.8932967,18.2,6.2,9.8,28.3],
  [-87.6452613,41.8933323,18.2,6.2,9.8,28], [-87.6452982,41.8933678,18.2,6.2,9.9,28], [-87.6453352,41.8934033,18.2,6.2,9.9,27.8], [-87.6453722,41.8934388,22,6.2,9.9,27.8],
  [-87.6454092,41.8934743,26,6.2,9.9,27.5], [-87.6454462,41.8935098,26,6.2,9.9,27.5], [-87.6454833,41.8935453,26,6.2,9.9,27.5], [-87.6455203,41.8935808,26,6.2,9.9,27.3],
  [-87.6455574,41.8936163,26,6.2,9.9,27.3], [-87.6455944,41.8936518,26,6.2,9.9,27], [-87.6456314,41.8936873,26.3,6.2,9.9,27], [-87.6456685,41.8937228,26.3,6.2,9.9,27],
  [-87.6457055,41.8937583,26,6.2,9.9,26.8], [-87.6457425,41.8937939,26,6.2,9.9,26.8], [-87.6457794,41.8938294,25.8,6.2,9.9,26.8], [-87.6458164,41.893865,25.8,6.2,9.9,26.5],
  [-87.6458533,41.8939005,25.5,4.3,9.9,26.3], [-87.6458903,41.8939361,25.3,4.3,9.9,26], [-87.6459272,41.8939717,25,4.3,9.9,25.8], [-87.645964,41.8940073,25,4.3,9.9,25.5],
  [-87.6460009,41.894043,25,4.3,9.9,25], [-87.6460377,41.8940786,25.3,4.3,9.9,24.8], [-87.6460745,41.8941143,25.3,4.4,9.9,24.5], [-87.6461113,41.89415,25.5,4.5,9.9,24.3],
  [-87.646148,41.8941857,25.5,4.7,9.9,24], [-87.6461847,41.8942214,25.8,4.8,9.9,23.5], [-87.6462213,41.8942572,25.8,5,9.8,23.3], [-87.6462578,41.8942931,25.8,5.2,9.8,23],
  [-87.6462942,41.894329,25.5,5.4,9.8,22.8], [-87.6463306,41.894365,25.5,5.7,9.8,22.8], [-87.6463668,41.8944011,25.3,5.9,9.9,22.5], [-87.6464028,41.8944372,25,6.1,9.9,22.3],
  [-87.6464387,41.8944735,24.5,6.4,10,23], [-87.6464744,41.8945099,23.8,6.6,10,23.8], [-87.6465099,41.8945464,23,6.8,10.1,24.8], [-87.6465452,41.894583,22,6.9,10.2,25.5],
  [-87.6465803,41.8946197,21,7.1,10.2,27.5], [-87.6466151,41.8946566,20.8,7.2,10.2,19.3], [-87.6466496,41.8946937,20.5,7.3,10.2,20.3], [-87.6466839,41.8947308,20.3,7.3,10.2,21],
  [-87.6467178,41.8947681,20,7.3,10.1,21.5], [-87.6467515,41.8948056,19.8,7.3,10.1,21.8], [-87.6467849,41.8948432,19.5,7.3,10,22.3], [-87.6468179,41.8948809,19.5,7.3,10,22.3],
  [-87.6468506,41.8949188,19,7.3,10,22], [-87.646883,41.8949569,18.5,7.3,9.9,22], [-87.646915,41.8949951,18,7.3,9.9,22], [-87.6469467,41.8950335,17.5,7.3,9.9,22.3],
  [-87.646978,41.895072,17,7.3,9.9,22], [-87.6470089,41.8951107,16.5,7.3,10,22], [-87.6470395,41.8951495,16.3,7.3,10,22], [-87.6470698,41.8951885,16.3,7.3,10,22],
  [-87.6470997,41.8952276,16.5,7.3,10,21.8], [-87.6471293,41.8952669,16.5,7.3,10,21.8], [-87.6471587,41.8953062,16.8,7.3,10,21.5], [-87.6471879,41.8953456,17,7.3,10,21.3],
  [-87.6472171,41.8953851,17.8,7.3,10,21], [-87.6472462,41.8954245,25,7.3,10,20.8], [-87.6472754,41.895464,27,7.3,9.9,20.8], [-87.6473048,41.8955033,24.3,7.3,9.9,20.5],
  [-87.6473345,41.8955425,21.5,7.3,10,20.3], [-87.6473644,41.8955816,18.8,7.3,10,20.3], [-87.6473944,41.8956206,15.9,7.3,10,20], [-87.6474241,41.8956598,13,7.3,10.1,20],
  [-87.6474534,41.8956992,12,7.3,10.1,19.8], [-87.6474821,41.8957389,12,7.3,10,19.5], [-87.6475102,41.8957789,12,7.3,10,19], [-87.6475378,41.8958191,12,7.3,9.9,18.5],
  [-87.6475655,41.8958593,12,7.3,9.8,18.3], [-87.6475935,41.8958994,12,7.3,9.8,17.8], [-87.6476223,41.8959393,12,7.3,9.8,17.3], [-87.6476521,41.8959787,12,7.3,9.9,17],
  [-87.647683,41.8960176,12,7.3,9.9,16.8], [-87.647715,41.896056,12,7.3,10,17.5], [-87.647748,41.896094,12,7.3,10,22.5], [-87.647782,41.8961314,12,7.3,10.1,20],
  [-87.6478169,41.8961684,12,7.3,10.1,20], [-87.6478527,41.8962049,12,7.3,10,20], [-87.6478893,41.8962409,12,7.3,10,20]];
export const VERGE_STATION = 68;                                // the row where the station's stretch begins
const SHADE_X = -87.647560;                                     // west of here the ground is under the Halsted viaduct: bare
const KX = 111320 * Math.cos(41.8955 * Math.PI / 180), KZ = 111070;

// made-up but repeatable numbers, 0 to 1, by place, so that the two stretches agree where they meet
const hash = (a, b = 0) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const noise = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), s = (t) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const ease = (a, b, t) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };

// place(lng, lat) -> [x, z] in the model's metres; from and to are rows. Returns a group.
export function buildRailVerge({ THREE, place, from = 0, to = ROWS.length - 1 }) {
  const group = new THREE.Group(); group.name = "rail-verge";
  // the line's course at each row, and the unit vector to its right
  const P = ROWS.map(([lng, lat]) => place(lng, lat));
  const R = P.map((_, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  const between = (r, get) => { const i = Math.min(ROWS.length - 2, Math.floor(r)), t = r - i; return get(i) + (get(i + 1) - get(i)) * t; };
  const row = (r, k) => between(r, (i) => ROWS[i][k]);
  const spot = (r, side) => [between(r, (i) => P[i][0] + R[i][0] * side), between(r, (i) => P[i][1] + R[i][1] * side)];
  const shaded = (r, side) => row(r, 0) + between(r, (i) => R[i][0]) * side / KX < SHADE_X;

  // how green a spot is, 0 (gravel) to 1, by how far it is from the nearest ballast; the west side is the greener one
  const green = (r, side) => {
    if (shaded(r, side)) return 0.06;
    const ours = row(r, 3), fr = row(r, 4), t = side < 0 ? -side - ours : side < fr ? 0.3 : side - fr - 1.8;
    const big = noise(r * 0.62 + 7, side * 0.14 + 3), small = noise(r * 2.3, side * 0.5 + 40);
    return ease(0.5, side < 0 ? 3.2 : 5.5, t + (small - 0.5) * 2.6) * Math.min(1, 0.42 + big * 0.85);
  };

  /* the ground: a sheet on each side and one between the tracks, colored point by point */
  const SCALE = [0xa69e90, 0x9b9075, 0x9c9a68, 0x86965a, 0x718a4e].map((c) => new THREE.Color(c));
  const pos = [], color = [], index = [], tint = new THREE.Color();
  const sheet = (a, b, across) => {                               // from side a(r) to side b(r), `across` pieces wide
    const n = Math.round((to - from) * 3), first = pos.length / 3;
    for (let i = 0; i <= n; i++) {
      const r = from + (to - from) * i / n;
      for (let k = 0; k <= across; k++) {
        const side = a(r) + (b(r) - a(r)) * k / across, [x, z] = spot(r, side);
        const g = Math.min(3.999, 4 * green(r, side)), j = Math.floor(g);
        tint.copy(SCALE[j]).lerp(SCALE[j + 1], g - j).multiplyScalar(0.94 + 0.12 * hash(Math.round(r * 3), k + across * 7));
        pos.push(x, 0.012, z); color.push(tint.r, tint.g, tint.b);
        if (i < n && k < across) { const q = first + i * (across + 1) + k, w = q + across + 1; index.push(q, q + 1, w, q + 1, w + 1, w); }
      }
    }
  };
  sheet((r) => -row(r, 2), (r) => -row(r, 3), 14);
  sheet((r) => row(r, 3), (r) => Math.max(row(r, 3) + 0.05, row(r, 4) - 1.85), 1);
  sheet((r) => row(r, 4) + 1.85, (r) => row(r, 5), 12);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(color, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); g.setIndex(index);
  const ground = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, side: THREE.DoubleSide }));
  ground.name = "verge ground"; group.add(ground);

  /* the plants: weeds thinly everywhere that's green; brush and a few small trees well clear of the trains, thicker toward the edges */
  const weeds = [], brush = [], trees = [];
  for (let i = from; i < to; i++) for (let k = 0; k < 46; k++) {
    const r = i + hash(i, k), west = k < 26, lo = west ? row(r, 3) + 0.5 : row(r, 4) + 2.2, hi = (west ? row(r, 2) : row(r, 5)) - 0.5;
    const out = lo + (hi - lo) * hash(i + 0.37, k), side = west ? -out : out, gr = green(r, side), h = hash(i + 0.71, k);
    if (shaded(r, side)) continue;
    const spare = hi - out, [x, z] = spot(r, side), item = { x, z, h, k: hash(i + 0.13, k) };
    const clear = out - lo > 3 && spare > 1.2 && !(!west && Math.abs(out - 14) < 2.4);   // (the portal's fence and hedge, and the mezzanine's columns, stand about 13 to 15 m out on the east)
    const edge = ease(9, 1.5, spare);
    if (clear && h < (west ? 0.02 + 0.07 * edge : 0.03 * edge)) (hash(i + 0.9, k) < 0.16 ? trees : brush).push(item);
    else if (h < 0.25 + gr * 0.75) weeds.push(item);
  }
  const plant = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, flatShading: true, side: THREE.DoubleSide });
  const o = new THREE.Object3D();
  const copies = (name, geometry, list, set) => {
    if (!list.length) return;
    const m = new THREE.InstancedMesh(geometry, plant, list.length); m.name = name;
    list.forEach((item, i) => { o.rotation.set(0, item.k * 6.283, 0); tint.setHex(set(item)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, tint); });
    group.add(m);
  };
  const pick = (k, colors) => colors[Math.floor(k * 0.9999 * colors.length)];
  // a tuft: five blades leaning out from the middle
  const blades = []; for (let k = 0; k < 5; k++) { const a = k / 5 * 6.283, c = Math.cos(a), s = Math.sin(a); blades.push(-s * 0.16, 0, c * 0.16, s * 0.16, 0, -c * 0.16, c * 0.34, 0.8 + 0.3 * (k % 2), s * 0.34); }
  const tuft = new THREE.BufferGeometry(); tuft.setAttribute("position", new THREE.Float32BufferAttribute(blades, 3)); tuft.computeVertexNormals();
  copies("verge weeds", tuft, weeds, ({ x, z, h, k }) => { const w = 0.7 + h * 0.9; o.position.set(x, 0, z); o.scale.set(w, 0.35 + k * 0.5, w); return pick(h * 7.3 % 1, [0x8d9a58, 0x7f8f4e, 0xa39c66, 0x748a4a, 0x93894f]); });
  // brush and crowns: rough balls, two or three together
  const ball = new THREE.IcosahedronGeometry(1, 1), lobes = (list, n) => list.flatMap((t) => Array.from({ length: n }, (_, j) => ({ ...t, j })));
  const GREENS = [0x66803f, 0x748f4b, 0x5c7739, 0x80955a];
  copies("verge brush", ball, lobes(brush, 2), ({ x, z, k, j }) => {
    const a = k * 40, w = (0.7 + k * 0.8) * (j ? 0.75 : 1), away = j ? 1.1 * w : 0;
    o.position.set(x + Math.cos(a) * away, w * 0.5, z + Math.sin(a) * away); o.scale.set(w, w * 0.8, w); return pick((k * 13 + j * 0.3) % 1, GREENS);
  });
  copies("verge trunks", new THREE.CylinderGeometry(0.07, 0.12, 2.4, 5), trees, ({ x, z }) => { o.position.set(x, 1.2, z); o.scale.set(1, 1, 1); return 0x6b5a48; });
  copies("verge crowns", ball, lobes(trees, 3), ({ x, z, k, j }) => {
    const a = k * 40 + j * 2.1, w = (1.2 + k * 0.6) * (j ? 0.75 : 1), away = j ? 0.8 * w : 0;
    o.position.set(x + Math.cos(a) * away, 2.9 + k * 0.8 - (j ? 0.5 : 0), z + Math.sin(a) * away); o.scale.set(w, w * 1.05, w); return pick((k * 13 + j * 0.3) % 1, GREENS);
  });
  return group;
}

// The ground's outline from row `from` to row `to`, as [[lng, lat], ...]
export function railVergeOutline(from = 0, to = ROWS.length - 1) {
  const edge = (i, side) => {
    const a = ROWS[Math.max(0, i - 1)], b = ROWS[Math.min(ROWS.length - 1, i + 1)], e = (b[0] - a[0]) * KX, n = (b[1] - a[1]) * KZ, l = Math.hypot(e, n);
    return [ROWS[i][0] + n / l * side / KX, ROWS[i][1] - e / l * side / KZ];
  };
  const ring = [];
  for (let i = from; i <= to; i++) ring.push(edge(i, -ROWS[i][2]));
  for (let i = to; i >= from; i--) ring.push(edge(i, ROWS[i][5]));
  return ring;
}
