/*
 * The buildings on the east and south sides of Union Park, Chicago, as they stand in 2026: Evo Union Park and the brick
 * loft in its corner, Parq Fulton, 1415 W Randolph, the union halls on Washington (Plumbers, police, 1426-1440 and
 * Pipefitters), the harp factory on Ogden, the Union Park Hotel and its neighbor, and the Salvation Army. Drawn for Chicago
 * Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south. y = 0 is 181.6 m NAVD88 (the park's median 2022 LiDAR
 * ground; the ground beside the buildings is 181.16 to 181.62). The ground is flat.
 *
 * Measured: outlines (OpenStreetMap, 12 ways), roof heights (2022 ISGS LiDAR), Parq Fulton's 86.0 m top (published, 282 ft),
 *   setbacks, terraces, courtyards and roof parts (scaled from the 2025 Cook County orthophoto, about 1 m).
 * Counted on photos: floors and bays of Evo, Parq Fulton, the corner loft and the hotel's front.
 * Assumed: rear and side windows nobody photographed, ground floors, furniture, planting, roof units, single panes' tones.
 * The full list and every source are in union-park-east-south.md. About 115,000 triangles, 42 materials.
 */
export const UNION_PARK_EAST_SOUTH_CENTRE = [-87.66457, 41.88345];
export const UNION_PARK_EAST_SOUTH_GROUND_NAVD88 = 181.6;
const KZ = 111070, F0 = [-87.6637, 41.88435], KX0 = 111320 * Math.cos(F0[1] * Math.PI / 180);   // F0: the model's own zero point
// OpenStreetMap outlines this model replaces, in metres round F0
const OUT = {
  209828603: [[7.5, -13.1], [-92.6, -94.8], [-86.3, -102.9], [-44.1, -104.4], [32.2, -44.3]],
  209828570: [[64.4, -1.8], [63.8, -25.5], [63.7, -29.2], [83, -73.6], [99.9, -73.9], [101.3, -2.4]],
  209828583: [[63.2, 72.8], [63, 65], [59.8, 65.1], [58.7, 64.2], [45.4, 53.7], [45.2, 44.4], [71.7, 43.6], [72.5, 72.5]],
  1531809320: [[45.4, 53.7], [37.5, 64.3], [61.9, 80.9], [65.4, 77], [55.2, 69.9], [58.7, 64.2]],   // an open canopy behind 1415 W Randolph
  209828593: [[-13.6, 151.7], [-13.7, 146.5], [-21.9, 146.8], [-21.9, 150.8], [-29, 150.9], [-29.4, 143.4], [-36, 138.1], [-29.8, 129.6], [-29.5, 121.4], [-23.1, 121.2], [-23.2, 112.9], [-16.7, 112.6], [-16.8, 104.3], [-10.2, 104], [-10.1, 95.6], [-3.6, 95.7], [-3.7, 87.3], [10.1, 87], [10, 95.1], [16.6, 95.2], [17.8, 146.1], [4.6, 146.3], [4.9, 150.2], [-9.1, 150.3], [-9.1, 151.8]],
  209828580: [[43.4, 149.6], [43.5, 127.2], [48, 127.2], [47.9, 130.8], [61.1, 130.8], [61, 113.8], [50, 114], [50.1, 109.9], [72.9, 109.3], [73.1, 137.3], [65.7, 137.3], [65.8, 145.2], [69, 145.2], [69, 148.5], [66, 148.5], [66.1, 149.5]],
  209828571: [[77.2, 147.6], [76.3, 104.8], [55.7, 105.2], [55.4, 90.5], [100.7, 89.6], [102, 147.1]],
  209830034: [[-58.8, 215.6], [-59.9, 199.5], [-67.3, 199.6], [-67.5, 193.3], [-70.9, 193.4], [-70.5, 179.6], [-67.5, 178.5], [-22.1, 177.6], [-21.8, 193.9], [-29.3, 194.1], [-29.1, 202.4], [-36.8, 202.5], [-36.6, 214.2], [-53, 214.5]],
  209828712: [[-215.6, 264.2], [-216, 249.2], [-208.9, 249], [-209.1, 243.7], [-215.1, 243.8], [-215.5, 228.6], [-191.8, 228], [-191.4, 243.4], [-198.9, 243.6], [-198.7, 249.3], [-191.6, 249.1], [-191.3, 263.6]],
  209828488: [[-160.3, 304.5], [-160.4, 302.3], [-161.2, 300.8], [-162.5, 299.7], [-159.8, 295.2], [-154.2, 288.3], [-151.5, 285.5], [-148.4, 287.9], [-140, 276.7], [-137.9, 278.4], [-129.3, 267.4], [-125.8, 270], [-131.2, 277], [-113.5, 276.8], [-113.4, 285.5], [-98.8, 285.3], [-98.7, 303.7]],
  209828591: [[23.4, -55.4], [22.2, -104.3], [44.1, -104.8], [44.9, -74], [43.5, -68.7], [34.8, -47.8], [33, -47.6]],
  779960460: [[-216.4, 247.9], [-223.2, 247.9], [-223, 266], [-243.9, 266.2], [-244.4, 227.7], [-216.6, 227.4]],
};
// Evo's own frame: u southeast along Randolph from its west corner, v into the lot
const EU = [0.7747, 0.6323], EN = [0.6323, -0.7747], ev = (u, v) => [-92.6 + u * EU[0] + v * EN[0], -94.8 + u * EU[1] + v * EN[1]];
// The walks: each building's own, out to its curbs
const WALKS = [
  [ev(-4, -4.5), ev(134, -4.5), [17, -9], [37.5, -41], [34, -46], [32.2, -44.3], [-44.1, -104.4], [-43.6, -107.6], [-89, -106.6], [-98, -98.6]],
  [[34, -46], [37.5, -41], [48, -69], [48.4, -107.8], [22.2, -107.6], [22.2, -104.3], [44.1, -104.8], [44.9, -74], [43.5, -68.7], [34.8, -47.8], [33, -47.6]],
  [[60.6, 2.2], [60.2, -29.8], [80.6, -76.8], [103, -77], [104.6, 1.6]],
  [[43, 39.6], [74.5, 39], [74.9, 74], [66.4, 74.6], [67.4, 77.4], [62.4, 83], [35.4, 64.6], [43.2, 54]],
  [[-49, 141], [-8, 84], [12, 83.6], [19.2, 93], [20.2, 154.4], [-52, 155.4], [-51, 147]],
  [[41.6, 108], [54, 104.6], [53.8, 88.8], [104.4, 87.8], [105.8, 153.2], [41.6, 154.2]],
  [[-75, 172.4], [-19.6, 171.4], [-19.4, 196], [-27, 204.5], [-34.6, 217], [-61, 217.6], [-69, 201], [-74.6, 195]],
  [[-250, 221.6], [-189.4, 220.4], [-188.8, 265.6], [-250, 267.8]],
  [[-167, 300.6], [-129.6, 262.6], [-123, 268], [-127.4, 274.6], [-111.4, 274.4], [-111.2, 283], [-96.6, 283], [-96.4, 308.2], [-166, 309.2]],
];
const toLL = ([x, z]) => [F0[0] + x / KX0, F0[1] - z / KZ];
// [W, S, E, N]
export const UNION_PARK_EAST_SOUTH_BBOX = (() => {
  const p = WALKS.flat().map(toLL), a = p.map((q) => q[0]), b = p.map((q) => q[1]);
  return [Math.min(...a), Math.min(...b), Math.max(...a), Math.max(...b)].map((v) => +v.toFixed(6));
})();
const ringsOf = (list, origin) => { const k = 111320 * Math.cos(origin[1] * Math.PI / 180); return list.map((r) => [...r, r[0]].map(toLL).flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ])); };
// The ground the model covers, as flat closed rings [x0, z0, x1, z1, ..., x0, z0] round origin
export function unionParkEastSouthSite(origin = UNION_PARK_EAST_SOUTH_CENTRE) { return ringsOf(WALKS, origin); }
// For the map's `replaces`: the OpenStreetMap buildings this model stands for
export function unionParkEastSouthBuildingFootprints(origin = UNION_PARK_EAST_SOUTH_CENTRE) { return ringsOf(Object.values(OUT), origin); }

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// Smooth noise from the same values
const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };

// Pale gray brick, 4 x 4 m a tile, tinted by each material: faint courses, uneven bricks, a little grime
function brickTexture(THREE, wear) {
  const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d"), css = (k) => { const v = Math.round(Math.min(255, 232 * k)); return `rgb(${v},${v},${v})`; };
  g.fillStyle = css(0.86); g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 64; r++) for (let i = -1; i < 20; i++) { g.fillStyle = css(1 + (rnd(i, r, 5) - 0.5) * wear); g.fillRect((i + (r % 2) / 2) * 25.6, r * 8, 24.4, 6.9); }
  for (let i = 0; i < 34; i++) { g.fillStyle = rnd(i, 2) > 0.5 ? `rgba(255,250,240,${wear * 0.12})` : `rgba(30,24,20,${wear * 0.14})`; g.fillRect(rnd(i, 3) * 430, rnd(i, 4) * 460, 30 + rnd(i, 5) * 80, 14 + rnd(i, 6) * 46); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

export function buildUnionParkEastSouth({ THREE, origin = UNION_PARK_EAST_SOUTH_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "union-park-east-south";
  root.position.set((F0[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - F0[1]) * KZ);

  // ---------- materials ----------
  const mats = {}, bags = {};
  const mat = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...o }); m.name = `upes-${name}`; mats[name] = m; bags[name] = { p: [], u: [], n: [] }; };
  const old = { map: brickTexture(THREE, 0.22) }, fresh = { map: brickTexture(THREE, 0.14) };
  mat("evobrick", 0xc67f69, fresh); mat("evobase", 0xa3806f, fresh); mat("parqbrick", 0xb98873, fresh);
  mat("red", 0xb96a54, old); mat("common", 0xd6ad86, old); mat("harp", 0x955a4d, old); mat("buff", 0xedd8b2, old); mat("orange", 0xdcae85, old);
  mat("side", 0xd2ad95, old); mat("tan", 0xd3b690, old); mat("ivybrick", 0xac6c56, old); mat("hallbrick", 0x826458, old); mat("graybrick", 0xc0af9b, old);
  mat("metal", 0x63676a); mat("metal2", 0x74787a); mat("panel", 0xaaa596); mat("copper", 0xaa6a4e); mat("copper2", 0x9c6148); mat("bronze", 0x655d58);
  mat("deep", 0x526269); mat("terra", 0xe6dfcd); mat("terra2", 0xcfc6b0); mat("stone", 0xcfc3ab); mat("shutter", 0xa6a8a6);
  mat("roof", 0xe2e1db); mat("roofgray", 0xb9b7b0); mat("roofdark", 0x77736c); mat("patch", 0x9a9890); mat("sedum", 0x7f8650); mat("sedum2", 0x6f6a47); mat("paving", 0xd6d2c8);
  mat("walk", 0xbfbcb3); mat("asphalt", 0x8b8a86); mat("grass", 0x74895a); mat("unit", 0xd3d4d0); mat("unitdark", 0x74787a); mat("wood", 0xa9784f); mat("water", 0x6fb3c2); mat("ivy", 0x5c7a3e); mat("trunk", 0x6d5d4e);
  mat("slab", 0xb9bab6);

  // ---------- geometry: every triangle goes in its material's bag ----------
  const tri = (m, a, b, c, ua, ub, uc) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const B = bags[m]; B.p.push(...a, ...b, ...c); B.u.push(...ua, ...ub, ...uc); for (let i = 0; i < 3; i++) B.n.push(nx, ny, nz);
  };
  const quad = (m, a, b, c, d, uv) => { tri(m, a, b, c, uv[0], uv[1], uv[2]); tri(m, a, c, d, uv[0], uv[2], uv[3]); };   // counter-clockwise from outside
  // A wall from p to q (left to right, seen from outside): s along it, y up, d outward
  const wall = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]];
    return { L, e, n, p, q, at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], turn: Math.atan2(-e[1], e[0]), id: Math.abs(Math.round(p[0] * 31 + p[1] * 17 + q[0] * 7)) };
  };
  const face = (m, w, s0, s1, y0, y1, d = 0) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) quad(m, w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1, d), w.at(s0, y1, d), [[s0 / 4, y0 / 4], [s1 / 4, y0 / 4], [s1 / 4, y1 / 4], [s0 / 4, y1 / 4]]); };
  const box = (m, w, s0, s1, y0, y1, d0, d1, skip = "") => {       // skip: faces left out (b back, d bottom, t top, l, r)
    const P = w.at, u = (a, b) => [[0, 0], [a / 4, 0], [a / 4, b / 4], [0, b / 4]], H = y1 - y0, S = s1 - s0, D = d1 - d0;
    face(m, w, s0, s1, y0, y1, d1);
    if (!skip.includes("b")) quad(m, P(s1, y0, d0), P(s0, y0, d0), P(s0, y1, d0), P(s1, y1, d0), u(S, H));
    if (!skip.includes("l")) quad(m, P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), u(D, H));
    if (!skip.includes("r")) quad(m, P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), u(D, H));
    if (!skip.includes("t")) quad(m, P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), u(S, D));
    if (!skip.includes("d")) quad(m, P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), u(S, D));
  };
  const flat = (m, pts, y, holes = []) => {                        // a level polygon, seen from above
    const v = [pts, ...holes].map((r) => r.map(([a, b]) => new THREE.Vector2(a, b))), all = [pts, ...holes].flat();
    for (const t of THREE.ShapeUtils.triangulateShape(v[0], v.slice(1))) {
      const [a, b, c] = t.map((i) => all[i]), up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0, o = up ? [a, b, c] : [a, c, b];
      tri(m, ...o.map((p) => [p[0], y, p[1]]), ...o.map((p) => [p[0] / 4, p[1] / 4]));
    }
  };
  // A flat shape standing on a wall, [s, y] points; with d0 it gets edges too
  const plate = (m, w, pts, d1, d0 = null) => {
    const v = pts.map(([a, b]) => new THREE.Vector2(a, b)), ccw = THREE.ShapeUtils.area(v) > 0;
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) { const o = t.map((i) => pts[i]), k = (o[1][0] - o[0][0]) * (o[2][1] - o[0][1]) - (o[1][1] - o[0][1]) * (o[2][0] - o[0][0]) > 0, q = k ? o : [o[0], o[2], o[1]]; tri(m, ...q.map((p) => w.at(p[0], p[1], d1)), ...q.map((p) => [p[0] / 4, p[1] / 4])); }
    if (d0 !== null) pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], [p, q] = ccw ? [a, b] : [b, a]; quad(m, w.at(p[0], p[1], d0), w.at(q[0], q[1], d0), w.at(q[0], q[1], d1), w.at(p[0], p[1], d1), [[0, 0], [1, 0], [1, 0.1], [0, 0.1]]); });
  };
  const area = (r) => r.reduce((t, p, i) => { const q = r[(i + 1) % r.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0);
  const orient = (r) => (area(r) > 0 ? [...r].reverse() : r);       // so each edge runs left to right seen from outside
  // The ring moved in by t, corners mitred
  const inset = (r, t) => r.map((p, i) => {
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], u = wall(a, p), v = wall(p, b), k = 1 + u.n[0] * v.n[0] + u.n[1] * v.n[1];
    return k < 0.05 ? [p[0] - v.n[0] * t, p[1] - v.n[1] * t] : [p[0] - (u.n[0] + v.n[0]) * t / k, p[1] - (u.n[1] + v.n[1]) * t / k];
  });
  /*
   * A block with walls, a roof at `top` and a parapet round it. base(i, w) gives where wall i starts (null leaves it out,
   * where a taller neighbor stands against it); front(i, w) draws a wall up to `top` itself and returns true.
   */
  const block = (m, ring, top, { y0 = 0, par = 0.5, cap = "metal", roof = "roof", base = null, front = null, holes = [], t = 0.3 } = {}) => {
    const r = orient(ring), inn = inset(r, t), out = inset(r, -0.05);
    r.forEach((p, i) => {
      const j = (i + 1) % r.length, w = wall(p, r[j]), from = base ? base(i, w) : y0; if (from === null) return;
      const lo = from === undefined ? y0 : from;
      if (front && front(i, w, lo)) { if (par) face(m, w, 0, w.L, top, top + par); } else face(m, w, 0, w.L, lo, top + par);
      if (!par) return;
      const a = inn[i], b = inn[j], c = out[i], d = out[j], h = top + par, u = [[0, 0], [1, 0], [1, 0.1], [0, 0.1]];
      quad(m, [b[0], top, b[1]], [a[0], top, a[1]], [a[0], h, a[1]], [b[0], h, b[1]], u);
      quad(cap, [c[0], h + 0.06, c[1]], [d[0], h + 0.06, d[1]], [b[0], h + 0.06, b[1]], [a[0], h + 0.06, a[1]], u);
      quad(cap, [c[0], h - 0.1, c[1]], [d[0], h - 0.1, d[1]], [d[0], h + 0.06, d[1]], [c[0], h + 0.06, c[1]], u);
      quad(cap, [b[0], h, b[1]], [a[0], h, a[1]], [a[0], h + 0.06, a[1]], [b[0], h + 0.06, b[1]], u);
    });
    if (roof) flat(roof, r, top, holes);
    return r;
  };
  const X = wall([0, 0], [1, 0]), E = wall(ev(0, 0), ev(1, 0));      // free boxes: s is x (or Evo's u); d is z (or minus Evo's v)
  const cube = (m, x0, x1, z0, z1, y0, y1, skip = "d") => box(m, X, x0, x1, y0, y1, z0, z1, skip);
  const cubeE = (m, u0, u1, v0, v1, y0, y1, skip = "d") => box(m, E, u0, u1, y0, y1, -v1, -v0, skip);

  // ---------- repeated parts, as instances ----------
  const panes = [], rails = [], parts = {};                         // parts: unit boxes by material
  const put = (m, w, s, y, d, W, H, D) => (parts[m] ||= []).push([w.at(s, y, d), w.turn, W, H, D]);
  const C3 = (h) => new THREE.Color(h), DEEP = C3(0x5b7373), SKY_LOW = C3(0xb4bfba), SKY_HIGH = C3(0x94aebb), CLOUD = C3(0xd3dadb), SHADE = C3(0xc3bfb0);
  /*
   * Calm glass: close tones of one slate blue-green with a painted sky and soft clouds, because the map takes real shine off.
   * shut: how many rooms have pale shades down.
   */
  const pane = (w, s0, s1, y0, y1, d, { shut = 0.12, lift = 0, tone = DEEP } = {}) => {
    const s = (s0 + s1) / 2, y = (y0 + y1) / 2, cloud = 0.65 * soft(s / 13 + y / 45, y / 11, 201 + w.id) + 0.35 * soft(s / 5, y / 5, 231 + w.id);
    const sky = SKY_LOW.clone().lerp(SKY_HIGH, Math.min(1, y / 70)).lerp(CLOUD, 0.8 * Math.min(1, Math.max(0, (cloud - 0.45) / 0.3)));
    const k = rnd(w.id + Math.round(s * 10), Math.round(y * 10), 4), c = tone.clone().lerp(sky, 0.26 + lift + (k - 0.5) * 0.08);
    if (rnd(w.id + Math.round(s / 2.2), Math.round(y / 2.8), 9) < shut) c.lerp(SHADE, 0.34);
    panes.push([w.at(s, y, d), w.turn, s1 - s0, y1 - y0, c]);
  };
  const rail = (w, s0, s1, y, d, h = 1.05, m = "metal") => { rails.push([w.at((s0 + s1) / 2, y + h / 2, d), w.turn, s1 - s0, h - 0.06]); put(m, w, (s0 + s1) / 2, y + h, d, s1 - s0, 0.06, 0.06); };
  /*
   * A curtain wall in columns: [type, width, material]. g glass; p a solid panel; r a balcony set back in the wall; b glass with
   * a balcony hung in front. Widths are stretched to fit. `lines` are the floors, bottom to top.
   */
  const curtain = (w, lines, cols, { band = "metal", bh = 0.34, step = 1.35, shut = 0.12, lift = 0, slab = "metal2", bd = 0.12, deep = 1.4, side = "metal2", s0 = 0, s1 = w.L } = {}) => {
    const k = (s1 - s0) / cols.reduce((t, c) => t + c[1], 0), lo = lines[0], hi = lines[lines.length - 1]; let s = s0;
    for (const [type, width, pm = "metal"] of cols) {
      const a = s, b = s + width * k; s = b;
      if (type === "p") { face(pm, w, a, b, lo, hi); continue; }
      const back = type === "r" ? -deep : 0, n = Math.max(1, Math.round((b - a) / step)), W = (b - a) / n;
      face("deep", w, a, b, lo, hi, back - 0.06);
      if (type === "r") { quad(side, w.at(a, lo, 0), w.at(a, lo, back), w.at(a, hi, back), w.at(a, hi, 0), [[0, 0], [1, 0], [1, 1], [0, 1]]); quad(side, w.at(b, lo, back), w.at(b, lo, 0), w.at(b, hi, 0), w.at(b, hi, back), [[0, 0], [1, 0], [1, 1], [0, 1]]); }
      for (let i = 0; i <= n; i++) if (type !== "r" || (i && i < n)) box(band, w, Math.max(a, a + i * W - 0.035), Math.min(b, a + i * W + 0.035), lo, hi, back - 0.05, back + 0.045, "bdt");
      for (let f = 0; f < lines.length - 1; f++) {
        for (let i = 0; i < n; i++) {
          const y0 = lines[f] + 0.02, y1 = lines[f + 1] - 0.02, p0 = a + i * W, p1 = p0 + W;
          pane(w, p0, p1, y0, y1, back, { shut, lift });
          if ((i + f) % 3 === 1 && type === "g") put(band, w, (p0 + p1) / 2, y0 + (y1 - y0) * 0.32, back + 0.02, W, 0.06, 0.07);   // a low sash
        }
        if (type === "r") { put(slab, w, (a + b) / 2, lines[f], -deep / 2, b - a, 0.22, deep - 0.06); rail(w, a + 0.04, b - 0.04, lines[f] + 0.12, 0.02); }
        if (type === "b" && f) { put("slab", w, (a + b) / 2, lines[f], 0.75, b - a, 0.2, 1.24); rail(w, a + 0.04, b - 0.04, lines[f] + 0.1, 1.32); for (const e of [a + 0.05, b - 0.05]) put("metal", w, e, lines[f] + 0.62, 0.74, 0.05, 1.05, 1.16); }
      }
      if (type === "r") put(slab, w, (a + b) / 2, hi - 0.12, -deep / 2, b - a, 0.22, deep - 0.06);
    }
    const D = Math.max(0.08, bd); for (const y of lines) if (bh) box(band, w, s0 - D + 0.02, s1 + D - 0.02, y - bh / 2, Math.min(y + bh / 2, hi + 0.01), -0.02, D, "b");   // carried round the corners
  };
  // Windows in a solid wall: a dark reveal, glass, a sash bar, a sill and (if given) a head
  const windows = (w, ss, ys, W, H, { sill = "terra2", head = null, bars = 1, shut = 0.25, reveal = "deep", split = true, d = 0 } = {}) => {
    for (const y of ys) for (const s of ss) {
      if (s - W / 2 < 0.2 || s + W / 2 > w.L - 0.2) continue;
      put(reveal, w, s, y + H / 2, d + 0.015, W + 0.14, H + 0.14, 0.05);
      const n = bars + 1; for (let i = 0; i < n; i++) { const a = s - W / 2 + i * W / n; if (split) { pane(w, a + 0.04, a + W / n - 0.04, y + 0.04, y + H / 2 - 0.03, d + 0.065, { shut: 0.05, lift: 0.02 }); pane(w, a + 0.04, a + W / n - 0.04, y + H / 2 + 0.03, y + H - 0.04, d + 0.065, { shut, lift: 0.05 }); } else pane(w, a + 0.04, a + W / n - 0.04, y + 0.04, y + H - 0.04, d + 0.065, { shut, lift: 0.04 }); }
      if (sill) put(sill, w, s, y - 0.12, d + 0.07, W + 0.3, 0.16, 0.16);
      if (head) put(head, w, s, y + H + 0.17, d + 0.035, W + 0.34, 0.24, 0.11);
    }
  };
  const spread = (L, n, e = 0) => Array.from({ length: n }, (_, i) => e + (L - 2 * e) * (i + 0.5) / n);
  const units = (list) => list.forEach(([x0, z0, a, b, y, h, m = "unit"]) => { cube(m, x0, x0 + a, z0, z0 + b, y + 0.18, y + h); cube("unitdark", x0 + 0.15, x0 + a - 0.15, z0 + 0.15, z0 + b - 0.15, y, y + 0.18, "dt"); if (a > 1.6 && b > 1.6) cube("unitdark", x0 + a * 0.28, x0 + a * 0.72, z0 + b * 0.28, z0 + b * 0.72, y + h, y + h + 0.16); });
  const unitsE = (list) => list.forEach(([u, v, a, b, y, h, m = "unit"]) => { cubeE(m, u, u + a, v, v + b, y, y + h); cubeE("unitdark", u + a * 0.25, u + a * 0.75, v + b * 0.25, v + b * 0.75, y + h, y + h + 0.15); });
  const blobs = [], stems = [];
  const bush = (x, y, z, r, k, h = 0.8) => blobs.push([x, y, z, r, r * h, r, k]);
  const tree = (x, z, r = 3, h = 8, y = 0.1) => {
    const k = Math.round(x * 3 + z * 7); stems.push([x, y, z, 0.13 + r * 0.035, h * 0.62]);
    for (let i = 0; i < 4; i++) { const a = i * 1.57 + rnd(k, i) * 1.2, q = i === 3 ? 0 : r * 0.42; blobs.push([x + Math.cos(a) * q, y + h * (i === 3 ? 0.8 : 0.58 + rnd(k, i, 2) * 0.12), z + Math.sin(a) * q, r * (0.62 + rnd(k, i, 3) * 0.16), h * 0.24, r * (0.62 + rnd(k, i, 4) * 0.16), k + i]); }
  };

  // ---------- ground ----------
  for (const r of WALKS) { const o = orient(r); flat("walk", o, 0.1); o.forEach((p, i) => face("walk", wall(p, o[(i + 1) % o.length]), 0, wall(p, o[(i + 1) % o.length]).L, 0.01, 0.1)); }
  const patch = (m, pts, y = 0.14) => flat(m, pts, y);

  // ==================== Evo Union Park ====================
  const LV = Array.from({ length: 11 }, (_, i) => 4.7 + 2.84 * i), EVO = 33.1, POD = 5.8;
  const evo = [[0, 0], [59, 0], [59, 13], [110.5, 13], [110.5, 32.5], [47, 32.5], [47, 18], [15, 18], [15, 11], [0, 11]].map(([u, v]) => ev(u, v));
  const upper = [POD, ...LV.slice(1)];
  block("metal", evo, EVO, {
    par: 0.55, base: (i) => [0, POD, POD, 20.8, 0, POD, POD, 0, 0, 0][i],
    front: (i, w, lo) => {
      if (i === 0) {                                               // Randolph: nine brick piers, eight glass bays
        const cols = [["p", 1.1, "evobrick"]]; for (let b = 0; b < 8; b++) cols.push(["g", 5.1], ["p", b === 7 ? 1.1 : 2.15, "evobrick"]);
        curtain(w, LV, cols, { bh: 0.36, bd: 0.05, lift: 0.04, shut: 0.16, step: 1.28 });
        const base = cols.map(([t, a]) => [t, a, "evobase"]); curtain(w, [0.1, LV[0]], base, { bh: 0.5, bd: 0.09, lift: -0.08, shut: 0, step: 1.7 });
      } else if (i === 1) curtain(w, upper, [["p", 1.2, "metal"], ["b", 4.6], ["g", 3], ["b", 3], ["p", 1.2]], { lift: 0.02 });
      else if (i === 2) {                                          // the east block: five wide bays of set-back balconies between pale side walls, in a dark grid
        const cols = [["p", 0.6]]; for (let b = 0; b < 5; b++) cols.push(["r", 8.5], ["p", 0.6]); cols.push(["p", 2.2], ["g", 1.3], ["p", 1.6]);
        curtain(w, upper, cols, { bh: 0.34, bd: 0.1, slab: "slab", side: "panel", deep: 1.9, step: 1.4, shut: 0.22 });
      } else if (i === 4) {
        const cols = []; for (let b = 0; b < 10; b++) cols.push(["p", 1.6], ["g", 2.6], ["p", 0.6, "panel"], ["g", 1.4]); cols.push(["p", 1.6]);
        curtain(w, [0.1, ...LV], cols, { bh: 0.3, bd: 0.06 });
      } else if (i === 9) curtain(w, [0.1, ...LV], [["b", 4.4], ["p", 0.8, "evobrick"], ["g", 5.8]], { lift: 0.03 });
      else if (i === 3) { face("metal2", w, 0, w.L, lo, EVO); windows(w, spread(w.L, 3, 3), LV.slice(6, 10).map((y) => y + 0.7), 1.7, 1.6, { sill: "metal", split: false }); }
      else { const n = Math.max(1, Math.round(w.L / 6)), cols = []; for (let b = 0; b < n; b++) cols.push(["p", 1.5], ["g", 3], ["p", 1.5]); curtain(w, lo ? upper : [0.1, ...LV], cols, { bh: 0.3, bd: 0.06 }); }
      return true;
    },
  });
  // The low north part on Lake Street, planted; and the podium under the pool
  block("evobase", [[15, 18], [47, 18], [47, 32.5], [47, 37.5], [31.5, 37.5], [15, 23.6]].map(([u, v]) => ev(u, v)), POD, {
    roof: "sedum", base: (i) => (i < 2 ? null : 0), front: (i, w) => { curtain(w, [0.1, 4.6], w.L > 8 ? [["p", 1.6, "evobase"], ["g", 4], ["p", 1.6, "evobase"], ["g", 4], ["p", 1.6, "evobase"], ["p", 4, "metal2"], ["p", 1.6, "evobase"]] : [["p", 1, "metal2"]], { bh: 0.3, shut: 0 }); face("evobase", w, 0, w.L, 4.6, POD); return true; },
  });
  unitsE([[39, 25, 5, 6, POD, 2.4, "unitdark"], [34, 21, 3, 3, POD, 1.6]]);
  block("evobase", [[59, 0], [110.5, 0], [110.5, 13], [59, 13]].map(([u, v]) => ev(u, v)), POD, {
    roof: "paving", par: 0.35, base: (i) => (i ? null : 0),
    front: (i, w) => { const cols = [["p", 1, "evobase"]]; for (let b = 0; b < 8; b++) cols.push(["g", 4.6], ["p", 1, b > 5 ? "evobase" : "metal"]); curtain(w, [0.1, 4.7], cols, { bh: 0.44, shut: 0, lift: -0.06, step: 1.55 }); face("metal", w, 0, w.L, 4.7, POD); rail(w, 0.2, w.L - 0.2, POD + 0.4, -0.15, 1.1); return true; },
  });
  { // the pool, traced from the county's 2025 aerial (u, v in metres along and into the terrace), with its paler rim; loungers, planters and a small lawn
    const TRACE = [[75.13,7.44],[74.83,5.94],[75.36,4.45],[76.48,3.1],[77.88,2.28],[79.29,2.11],[80.43,2.68],[81.17,3.77],[82.05,4.26],[83.34,4.0],[84.58,3.06],[85.75,2.38],[87.08,2.47],[88.03,3.53],[89.08,4.22],[90.31,4.03],[91.35,2.94],[92.32,2.11],[93.72,1.93],[95.12,2.58],[96.0,3.9],[95.96,5.58],[95.23,6.92],[93.79,7.71],[91.96,7.86],[90.52,7.25],[89.23,6.06],[87.83,5.41],[86.14,5.55],[84.62,6.27],[83.5,7.3],[82.29,7.63],[81.15,7.05],[80.05,6.01],[78.71,6.1],[77.39,6.98],[76.16,7.74]];
    // A smooth curve through the traced points, and the same curve pushed out by the rim's width
    const curve = [], N = TRACE.length;
    for (let i = 0; i < N; i++) {
      const [a, b, c, d] = [-1, 0, 1, 2].map((k) => TRACE[(i + k + N) % N]);
      for (const t of [0, 1 / 3, 2 / 3]) curve.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)));
    }
    let area = 0; for (let i = 0; i < curve.length; i++) { const a = curve[i], b = curve[(i + 1) % curve.length]; area += a[0] * b[1] - b[0] * a[1]; }
    const out = (w) => curve.map((q, i) => { const a = curve.at(i - 1), b = curve[(i + 1) % curve.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) * Math.sign(area); return ev(q[0] + dy / l * w, q[1] - dx / l * w); });
    flat("terra", out(0.38), POD + 0.05); flat("water", out(0), POD + 0.09);
    flat("grass", [[60, 1], [66.5, 1], [66.5, 9.5], [60, 9.5]].map(([u, v]) => ev(u, v)), POD + 0.08);
    for (let i = 0; i < 15; i++) { const u = 69 + i * 2.05; put("wood", E, u, POD + 0.25, -1.05, 0.62, 0.3, 1.75); if (i % 2) put("terra", E, u + 5, POD + 0.25, -11.6, 0.62, 0.3, 1.75); }
    for (let i = 0; i < 6; i++) { cubeE("metal2", 101.5 + (i % 3) * 2.9, 103.2 + (i % 3) * 2.9, 2 + (i > 2 ? 5 : 0), 3.7 + (i > 2 ? 5 : 0), POD, POD + 0.72); }
    for (let i = 0; i < 9; i++) { const [x, z] = ev(68 + i * 4.7, 12.2); cubeE("metal", 67.2 + i * 4.7, 68.8 + i * 4.7, 11.7, 12.7, POD, POD + 0.6); bush(x, POD + 0.9, z, 0.75, i); }
    // a pergola over the terrace's east end
    for (const u of [100.8, 109]) for (const v of [1.4, 10.8]) cubeE("metal", u, u + 0.18, v, v + 0.18, POD, POD + 2.9);
    for (let i = 0; i < 12; i++) cubeE("metal", 100.6 + i * 0.75, 100.72 + i * 0.75, 1, 11.4, POD + 2.9, POD + 3.1, "");
  }
  // On the roof: the penthouse and its canopy, the deck, planted strips, plant
  const pent = [[39, 1.6], [57.5, 1.6], [57.5, 16.4], [39, 16.4]].map(([u, v]) => ev(u, v));
  block("panel", pent, 37, { y0: EVO, par: 0.3, front: (i, w) => { curtain(w, [EVO, 36.4], i === 0 ? [["g", 9], ["p", 1.2, "panel"], ["g", 4], ["p", 2, "panel"]] : [["p", 2, "panel"], ["g", 5], ["p", 5, "panel"]], { shut: 0, bh: 0.3 }); face("metal", w, 0, w.L, 36.4, 37); return true; } });
  cubeE("metal", 32.4, 39, 1.8, 11, 36.55, 36.9, ""); for (const v of [2.2, 10.4]) cubeE("metal", 32.8, 33, v, v + 0.2, EVO, 36.55);
  flat("paving", [[17, 1.2], [38.6, 1.2], [38.6, 14], [17, 14]].map(([u, v]) => ev(u, v)), EVO + 0.05);
  for (const r of [[[0.8, 0.8], [11, 0.8], [11, 10.2], [0.8, 10.2]], [[16, 14.4], [38.6, 14.4], [38.6, 17.2], [16, 17.2]], [[73, 19.5], [98.5, 19.5], [98.5, 25], [73, 25]]]) flat("sedum", r.map(([u, v]) => ev(u, v)), EVO + 0.09);
  cubeE("metal", 11.6, 15.6, 2.4, 8.4, EVO, 35.6);
  for (let i = 0; i < 7; i++) { cubeE("wood", 18.5 + i * 2.8, 20.4 + i * 2.8, 2.4, 3.2, EVO + 0.05, EVO + 0.5); cubeE("metal2", 18.5 + i * 2.8, 20.4 + i * 2.8, 7, 7.9, EVO + 0.05, EVO + 0.75); const [x, z] = ev(19.5 + i * 2.8, 12.6); bush(x, EVO + 0.6, z, 0.8, i + 40); }
  unitsE([[63, 20, 3.4, 5.6, EVO, 1.7], [68, 21, 2.6, 2.6, EVO, 1.4, "unitdark"], [101, 17, 3, 3, EVO, 1.5], [51, 23, 6, 6, EVO, 3.1, "panel"], [104, 26, 2.2, 2.2, EVO, 1.2], [80, 28.4, 2, 2, EVO, 1.1], [88, 28.4, 2, 2, EVO, 1.1], [65, 28.6, 1.6, 1.6, EVO, 1]]);

  // ---------- the brick loft on the corner, joined to Evo ----------
  const loftRows = [0.95, 4.95, 8.95, 12.95, 16.95];
  const loft = [[110.5, 0], [129.2, 0], [129.2, 39.7], [110.5, 39.7], [110.5, 32.5], [110.5, 13]].map(([u, v]) => ev(u, v));
  block("common", loft, 20.8, {
    par: 0.55, cap: "terra2", base: (i) => [0, 0, 0, 0, null, POD][i],
    front: (i, w, lo) => {
      if (i === 0) {                                               // Randolph: red face brick, a narrow bay and three wide ones
        face("red", w, 0, w.L, lo, 20.8); for (const s of [0.35, 4, 8.4, 12.8, w.L - 0.6]) box("red", w, s - 0.35, s + 0.55, 5, 20.2, 0, 0.16, "b");
        windows(w, [6.35, 10.75, 15.3], loftRows, 2.2, 2.35, { sill: "terra2", head: "red" }); windows(w, [2.35], loftRows, 1.0, 1.7, { bars: 0, head: "red" });
        box("terra2", w, 0, w.L, 4.2, 4.5, 0, 0.12, "b");
        plate("red", w, [[0, 20.7], [w.L, 20.7], [w.L, 21.45], [w.L * 0.62, 22.1], [w.L * 0.38, 22.1], [0, 21.45]].map(([a, b]) => [Math.min(w.L - 0.04, Math.max(0.04, a)), b]), 0.1, -0.33); box("terra2", w, w.L * 0.38, w.L * 0.62, 22.1, 22.25, -0.28, 0.14);
      } else if (i === 1) {                                        // Ogden: tan common brick, blank at the corner below the top row
        face("common", w, 0, w.L, lo, 20.8); box("red", w, 0, 1.1, 0.1, 21.3, 0, 0.07, "b");
        const all = spread(w.L, 9, 1.4); windows(w, all, [16.95], 2.3, 2.3, {}); windows(w, all.slice(3), loftRows.slice(1, 4), 2.2, 2.35, {}); windows(w, all.slice(3), [0.95], 2.1, 1.7, {}); windows(w, all.slice(0, 3), [1.5], 1.2, 1.4, { bars: 0 });
        for (let k = 3; k <= 9; k++) { const s = 1.4 + (w.L - 2.8) * k / 9; box("common", w, s - 0.35, s + 0.35, 0.1, 20.2, 0, 0.13, "b"); }
        put("metal", w, w.L - 1.1, 1.35, 0.06, 1.3, 2.5, 0.1);
      } else if (i === 5) face("stone", w, 0, w.L, lo, 20.8);        // where the mural is: left plain
      else { face("common", w, 0, w.L, lo, 20.8); if (i === 2) windows(w, spread(w.L, 4, 1), loftRows.slice(1), 1.9, 2.1, {}); }
      return true;
    },
  });
  cubeE("red", 115, 119.4, 31, 35.2, 20.8, 25); for (const [a, b, c, d] of [[114.9, 115.4, 30.9, 31.4], [119, 119.5, 30.9, 31.4], [114.9, 115.4, 34.8, 35.3], [119, 119.5, 34.8, 35.3]]) cubeE("terra", a, b, c, d, 20.8, 25.05, "dt"); cubeE("red", 114.8, 119.6, 30.8, 35.4, 25.05, 25.4, "");
  unitsE([[114, 8, 2.6, 2, 20.8, 1.3], [121, 14, 1.8, 1.8, 20.8, 1.1], [123, 24, 2.4, 1.8, 20.8, 1.2], [115, 20, 1.2, 1.2, 20.8, 0.8]]);

  // ==================== the harp factory's building at Lake and Ogden ====================
  const hRows = [1, 5, 8.9, 12.8, 16.6];
  block("harp", OUT[209828591], 20, {
    par: 0.6, cap: "terra2", front: (i, w) => {
      const m = "harp"; face(m, w, 0, w.L, 0, 20); if (w.L < 3) return true;
      const west = w.n[0] < -0.7, n = Math.max(1, Math.round((w.L - 1) / 4.1)), ss = spread(w.L, n, 0.5);
      windows(w, ss, west ? hRows.slice(2) : hRows, west ? 1.6 : 2.4, west ? 1.9 : 2.4, { bars: west ? 0 : 1, sill: "terra2", head: west ? null : "harp" });
      if (!west) { for (let k = 0; k <= n; k++) { const s = 0.5 + (w.L - 1) * k / n; box(m, w, Math.max(0, s - 0.42), Math.min(w.L, s + 0.42), 0.1, 19.4, 0, 0.17, "b"); } box("terra2", w, 0, w.L, 4.1, 4.4, 0, 0.21, "b"); box("terra2", w, 0, w.L, 19.4, 19.75, 0, 0.21, "b"); }
      return true;
    },
  });
  units([[25, -92, 4, 5, 20, 2.2, "unitdark"], [25.5, -84, 3, 6, 20, 1.6], [30, -70, 2, 2, 20, 1.1], [36, -90, 2.4, 2.4, 20, 1.3], [35, -78, 1.4, 1.4, 20, 0.9]]);
  for (const x of [24.6, 28.8]) for (const z of [-99, -94.6]) cube("metal", x, x + 0.2, z, z + 0.2, 20, 23.2); cube("metal2", 24.4, 29.2, -99.2, -94.2, 23.2, 23.45, "");
  for (let i = 0; i < 26; i++) flat("roofgray", [[27 + rnd(i, 1) * 9, -100 + rnd(i, 2) * 40]].flatMap(([x, z]) => [[x, z], [x + 1 + rnd(i, 3) * 2, z], [x + 1 + rnd(i, 3) * 2, z + 0.5 + rnd(i, 4)], [x, z + 0.5 + rnd(i, 4)]]), 20.03 + i * 0.002);

  // ==================== Parq Fulton ====================
  const PT = 11.2, LOW = 53.7, AM = 58.5, HI = 82, TOP = 86, fl = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), LO14 = fl(PT, LOW, 14), UP7 = fl(AM, HI, 7);
  block("parqbrick", OUT[209828570], PT, {
    roof: "sedum2", par: 0.7, front: (i, w) => {
      const east = w.n[0] > 0.9, cols = [], n = Math.max(1, Math.round(w.L / 7));
      if (w.L < 5) cols.push(["p", 1, "parqbrick"]);
      else if (east) cols.push(["p", 6.5, "parqbrick"], ["p", 1.8], ["g", 2.8], ["p", 1.1, "parqbrick"], ["g", 2.8], ["p", 2.6, "parqbrick"], ["p", 1.6], ["p", 2.4, "parqbrick"], ["p", 1.6], ["p", 5, "parqbrick"], ["p", 6, "metal2"], ["p", 0.4], ["p", 6, "metal2"], ["p", 0.4], ["p", 6, "metal2"], ["p", 0.4], ["p", 6, "metal2"]);
      else { cols.push(["p", 1.1, "parqbrick"]); for (let b = 0; b < n; b++) cols.push(["g", 5.2], ["p", 1.5, "parqbrick"]); }
      curtain(w, [0.1, 4.6, 7.9, 10.4], cols, { bh: 0.32, bd: 0.03, shut: 0, step: 1.7, lift: -0.03 }); face("parqbrick", w, 0, w.L, 10.4, PT); return true;
    },
  });
  // the lower block, whose roof is the terrace
  block("metal", [[70, -4.5], [93.5, -4.5], [93.5, -28], [80.5, -28], [80.5, -36], [70, -36]], LOW, {
    y0: PT, par: 0.4, roof: "paving", base: (i) => (i === 2 || i === 3 ? null : PT),
    front: (i, w) => {
      const c = i === 0 ? [["g", 3.4], ["p", 0.5], ["r", 3.1], ["g", 2.4], ["p", 0.5], ["r", 3.1], ["g", 2.4], ["p", 0.5], ["r", 3.1], ["p", 0.5], ["g", 3.4]]
        : i === 1 ? [["g", 3], ["p", 1], ["r", 3], ["g", 3], ["p", 1], ["r", 3], ["g", 3], ["p", 2.6]] : i === 4 ? [["p", 3], ["g", 4], ["p", 3]]
        : [["g", 2.8], ["p", 0.6], ["r", 3], ["g", 2.6], ["p", 1.2], ["g", 2.6], ["r", 3], ["p", 0.6], ["g", 2.8], ["p", 1.2], ["r", 3], ["g", 3.4]];
      curtain(w, LO14, c, { bh: 0.3, bd: 0.09 }); rail(w, 0.1, w.L - 0.1, LOW + 0.45, -0.14, 1.2); return true;
    },
  });
  // the tall slab: apartments, a glassy amenity floor level with the terrace, more apartments, a dark crown
  const slab = [[80.5, -28], [93.5, -28], [99, -28], [99, -63.5], [80.5, -63.5], [80.5, -36]], wCols = [["g", 6.6], ["p", 2.3, "bronze"], ["g", 7.4], ["r", 3], ["g", 3.4], ["p", 2, "metal2"], ["g", 2.8]];
  block("bronze", slab, TOP - 0.8, {
    y0: PT, par: 0.8, base: (i) => (i === 0 || i === 5 ? LOW : PT),
    front: (i, w, lo) => {
      const up = i === 0 ? [["p", 1, "metal2"]] : i === 1 ? [["g", 5.5]] : i === 5 ? [["b", 4], ["g", 4]]
        : i === 2 ? [["g", 4.6], ["r", 3.2], ["p", 1.8, "bronze"], ["g", 3], ["r", 3.2], ["g", 3.4], ["p", 1.8, "bronze"], ["g", 3], ["r", 3.2], ["g", 3.4], ["p", 1.8, "bronze"], ["g", 3.4]]
        : i === 3 ? [["b", 4], ["g", 3], ["p", 4.4], ["g", 3], ["b", 4]] : wCols;
      if (lo < LOW) curtain(w, LO14, up, { bh: 0.3, bd: 0.09, lift: 0.03 });
      curtain(w, [LOW, AM], i === 0 ? [["g", 5], ["p", 1], ["g", 6]] : [["g", w.L]], { bh: 0.3, bd: 0.16, lift: 0.12, step: 1.8, shut: 0 });
      curtain(w, UP7, up, { bh: 0.3, bd: 0.09, lift: 0.06 }); face("bronze", w, 0, w.L, HI, TOP - 0.8);
      if (i === 0) for (let k = 1; k < 12; k++) box("metal", w, w.L * k / 12 - 0.04, w.L * k / 12 + 0.04, AM + 0.2, HI - 0.2, 0, 0.07, "bdt");
      return true;
    },
  });
  cube("roofgray", 81.5, 92.8, -40.8, -40.5, TOP - 0.8, TOP); units([[84, -59, 6, 9, TOP - 0.8, 2.6], [94, -52, 3.4, 6, TOP - 0.8, 1.9], [84, -37, 2, 2, TOP - 0.8, 1.2], [88, -37, 2, 2, TOP - 0.8, 1.2], [94, -34, 2.4, 2, TOP - 0.8, 1.1], [94.4, -60.5, 2.8, 3.4, TOP - 0.8, 3, "unitdark"]]);
  { // the terrace: an angular pool, a pergola against the tower, a lawn, loungers and planters
    const y = LOW + 0.06; flat("terra", [[73.6, -26.6], [80.4, -27.6], [80.6, -17.2], [73.8, -13.2]], y); flat("water", [[74.2, -25.9], [79.8, -26.8], [80, -17.6], [74.4, -14.3]], y + 0.04);
    flat("grass", [[86.6, -14.8], [93, -14.8], [93, -7], [86.6, -7]], y);
    for (const x of [82.4, 92.6]) for (const z of [-27, -17]) cube("metal", x, x + 0.25, z, z + 0.25, LOW, 57.1); cube("metal", 82, 93.2, -27.75, -27.45, 57.1, 57.4, ""); cube("metal", 82, 93.2, -16.8, -16.5, 57.1, 57.4, "");
    for (let i = 0; i < 15; i++) cube("metal2", 82.1 + i * 0.77, 82.35 + i * 0.77, -27.7, -16.8, 57.14, 57.36, "");
    for (let i = 0; i < 7; i++) { cube("wood", 71.3, 73, -27 + i * 1.9, -26.3 + i * 1.9, LOW, LOW + 0.4); cube("terra", 71.6 + i * 1.6, 72.3 + i * 1.6, -10.4, -8.7, LOW, LOW + 0.4); }
    for (let i = 0; i < 4; i++) { cube("wood", 82 + (i % 2) * 2.2, 83.6 + (i % 2) * 2.2, -13.6 + (i > 1 ? 3 : 0), -12 + (i > 1 ? 3 : 0), LOW, LOW + 0.7); }
    for (let i = 0; i < 8; i++) { cube("metal2", 71 + i * 2.8, 73 + i * 2.8, -5.9, -5.1, LOW, LOW + 0.6); bush(72 + i * 2.8, LOW + 0.95, -5.5, 0.85, i + 70); }
    tree(91, -9, 1.3, 3.4, LOW); tree(88, -12, 1.2, 3.2, LOW);
  }

  // ==================== 1415 W Randolph ====================
  block("ivybrick", [[57, 44], [71.7, 43.6], [72.5, 72.5], [63.2, 72.8], [63, 65], [59.8, 65.1], [57, 62.8]], 7.5, {
    roof: "roofdark", par: 0.5, cap: "terra2", front: (i, w) => {
      face("ivybrick", w, 0, w.L, 0, 7.5); if (w.L > 5) { windows(w, spread(w.L, Math.round(w.L / 3.6), 0.6), [4.5], 1.3, 1.7, {}); windows(w, spread(w.L, Math.round(w.L / 3.6), 0.6), [1.1], 1.5, 1.9, {}); }
      for (let k = 0; k < w.L * 1.5; k++) { const s = rnd(k, w.id, 1) * w.L, y = 0.5 + rnd(k, w.id, 2) * (3 + 4.4 * soft(s / 4, 1, w.id)); blobs.push([w.at(s, y, 0.05)[0], y, w.at(s, y, 0.05)[2], 0.7, 0.75, 0.7, k]); } return true; },
  });
  block("ivybrick", [[45.4, 53.7], [45.2, 44.4], [57, 44], [57, 62.8]], 4.4, { roof: "roofgray", par: 0.35, cap: "metal", base: (i, w) => (w.n[0] > 0.9 ? null : 0), front: (i, w) => { face("ivybrick", w, 0, w.L, 0, 4.4); windows(w, spread(w.L, Math.round(w.L / 3.4), 0.5), [1.2], 1.6, 1.9, {}); return true; } });
  cube("red", 63.4, 63.9, 46, 58, 7.5, 9); cube("red", 57.6, 61.6, 47, 51, 7.5, 10.2); flat("roofgray", [[57.9, 47.3], [61.3, 47.3], [61.3, 50.7], [57.9, 50.7]], 10.22);
  block("roof", OUT[1531809320], 3.6, { y0: 3.25, par: 0, roof: "roof" });   // the canopy behind it, on posts
  for (const [x, z] of [[45.4, 55], [39, 64], [46, 68.6], [53.6, 73.8], [61.4, 79.4], [63.8, 77], [54.4, 69.4]]) cube("metal", x, x + 0.18, z, z + 0.18, 0.1, 3.25, "dt");
  units([[65.5, 48, 2, 1.6, 7.5, 1.2], [67, 56, 1.8, 1.8, 7.5, 1.3], [66, 64, 2.4, 1.6, 7.5, 1.1, "unitdark"], [60, 55, 1.4, 1.4, 7.5, 1.6], [50, 49, 1.6, 1.4, 4.4, 1]]);

  // ==================== the low hall along Ogden, 1426-1440 W Washington ====================
  const yards = [[[-14.5, 128], [-7, 128], [-7, 136.5], [-14.5, 136.5]], [[-3, 111], [4, 111], [4, 117], [-3, 117]]];
  block("hallbrick", OUT[209828593], 3.9, {
    roof: "roof", par: 0.6, cap: "bronze", holes: yards, front: (i, w) => {
      face("hallbrick", w, 0, w.L, 0, 3.9); if (w.L < 5) return true;
      const long = w.L > 40, south = w.n[1] > 0.9 && w.p[1] > 140, n = long ? 9 : 1;   // dark brick between tall slots of glass
      if (long || south || w.n[0] < -0.5) windows(w, long ? spread(w.L, n, 2) : [w.L - 1.6], [0.35], long ? 2 : 1.7, 2.9, { sill: null, bars: long ? 1 : 0, split: false });
      box("bronze", w, 0, w.L, 3.55, 4.15, 0, 0.14, "b"); return true; },
  });
  for (const r of yards) { const o = orient(r); o.forEach((p, i) => { const q = o[(i + 1) % 4], w = wall(q, p); curtain(w, [0.1, 3.9], [["g", 1]], { bh: 0.3, bd: 0.05, shut: 0 }); }); flat("grass", r, 0.16); }
  tree(-10.7, 132, 3.1, 7.4); tree(0.5, 114, 2.5, 6.4); tree(-12.6, 134.4, 1.6, 5);
  block("graybrick", [[-6, 118.5], [7, 118.5], [7, 130], [-6, 130]], 6.9, { y0: 3.9, roof: "roofgray", par: 0.35 });
  units([[-1, 121, 3.4, 2.6, 6.9, 1.5], [3.4, 126, 2, 2, 6.9, 1], [8, 108, 2.4, 2, 3.9, 1.2], [-20, 140, 2, 2, 3.9, 1.1], [9, 137, 2.6, 2, 3.9, 1.2], [-2, 98, 1.8, 1.8, 3.9, 1]]);
  for (let i = 0; i < 34; i++) { const x = -25 + rnd(i, 21) * 38, z = 92 + rnd(i, 22) * 52; if (x < -23 + (138 - z) * 0.55 && z < 138 || (x > -16 && x < 8.5 && z > 109 && z < 138)) continue; const a = 0.9 + rnd(i, 23) * 2.6, b = 0.6 + rnd(i, 24) * 1.4; if (x + a > 15 || z + b > 145) continue; flat("patch", [[x, z], [x + a, z + b * 0.2], [x + a * 0.8, z + b], [x + a * 0.1, z + b * 0.8]], 3.93 + i * 0.002); }

  // ==================== the police union hall, 1412 W Washington ====================
  const fop = [[43.4, 149.6], [43.5, 127.2], [48, 127.2], [47.9, 130.8], [73, 130.8], [73.1, 137.3], [65.7, 137.3], [65.8, 145.2], [69, 145.2], [69, 148.5], [66, 148.5], [66.1, 149.5]];
  block("tan", fop, 12.7, {
    roof: "roofgray", par: 0.8, cap: "terra2", base: (i, w) => (w.n[1] < -0.9 && w.L > 20 ? 0 : 0), front: (i, w) => {
      face("tan", w, 0, w.L, 0, 12.7); const south = w.n[1] > 0.9 && w.L > 20, side = Math.abs(w.n[0]) > 0.9 && w.L > 6;
      if (south) { windows(w, spread(w.L, 6, 1), [5.1, 9], 2.1, 2.3, { sill: "terra", head: "terra" }); windows(w, [3.6, 7.3, 15.4, 19.1], [1], 2.2, 2.5, { sill: "terra", head: "terra" }); box("terra", w, 0, w.L, 4.1, 4.5, 0, 0.14, "b"); box("terra", w, 0, w.L, 12.1, 12.5, 0, 0.18, "b"); for (const s of [0.4, w.L - 0.4]) box("terra2", w, s - 0.4, s + 0.4, 0.1, 12.1, 0, 0.1, "b"); box("terra", w, 9.8, 12.9, 0.1, 3.7, 0, 0.22, "b"); put("deep", w, 11.35, 1.45, 0.25, 2, 2.7, 0.08); }
      else if (side) windows(w, spread(w.L, Math.round(w.L / 6), 1), [1.4, 5.3, 9.2], 1.3, 1.8, { bars: 0 });
      else if (w.L > 20) windows(w, [4, 21], [9.2], 1.2, 1.7, { bars: 0 });
      return true;
    },
  });
  // its low rear, open to a paved court on the west
  block("graybrick", [[50, 114], [50.1, 109.9], [72.9, 109.3], [73, 130.8], [61.1, 130.8], [61, 113.8]], 5.2, { roof: "roofgray", par: 0.45, cap: "copper2", base: (i, w) => (w.n[1] > 0.9 && w.p[1] > 125 ? null : 0), front: (i, w) => { face("graybrick", w, 0, w.L, 0, 5.2); if (w.L > 8) windows(w, spread(w.L, Math.round(w.L / 4.2), 0.8), [1.2], 1.4, 1.8, {}); return true; } });
  patch("paving", [[44, 114.4], [60.8, 114.4], [60.8, 127], [44, 127]]); units([[52, 134, 2.6, 2.2, 12.7, 1.4], [58, 133.4, 3.4, 3.4, 12.7, 2.2, "graybrick"], [50, 142, 2, 2, 12.7, 1.2], [59.5, 143, 2.6, 1.8, 12.7, 1.3], [64, 114, 2.4, 1.8, 5.2, 1.2], [66, 122, 2, 2, 5.2, 1.1]]);
  cube("metal", 55, 60.4, 139, 141.6, 12.7, 14.3);
  for (let i = 0; i < 3; i++) { cube("wood", 47 + i * 4, 48.6 + i * 4, 118, 119.6, 0.14, 0.9); } cube("graybrick", 43.6, 44, 114.2, 127.2, 0.1, 2.1);

  // ==================== the Plumbers' hall, 1400 W Washington ====================
  // Metal cladding: upright panels with fine joints in two close tones
  const clad = (w, s0, s1, y0, y1, a, b, step = 1.5) => { const n = Math.max(1, Math.round((s1 - s0) / step)), W = (s1 - s0) / n; for (let i = 0; i < n; i++) { const m = rnd(w.id + i, 3) < 0.4 ? b : a; face(m, w, s0 + i * W, s0 + (i + 1) * W, y0, y1); if (i) box("bronze", w, s0 + i * W - 0.02, s0 + i * W + 0.02, y0, y1, 0, 0.03, "bdt"); } };
  // a scatter of upright and square windows, as on its west wall: [along, up, width, height]
  const scatter = (w, list) => list.forEach(([s, y, W, H]) => { windows(w, [s], [y], W, H, { sill: null, bars: W > 3 ? 3 : 0, split: false, reveal: "metal2", shut: 0.4 }); });
  block("copper", [[55.7, 105.2], [55.4, 90.5], [100.7, 89.6], [101, 104.6], [76.3, 104.8]], 14.5, {
    par: 0.6, cap: "bronze", base: (i, w) => (w.n[1] > 0.9 && w.p[0] > 70 ? 9.6 : 0), front: (i, w, lo) => { const south = w.n[1] > 0.9; if (south) clad(w, 0, w.L, lo, 14.5, "metal", "bronze"); else { clad(w, 0, w.L, 4.2, 14.5, "copper", "copper2"); face("bronze", w, 0, w.L, 0, 4.2); if (w.L > 20) { windows(w, spread(w.L, 7, 2), [0.6], 4, 3, { sill: null, bars: 2, split: false }); windows(w, [8, 9.6, 21, 30, 31.6, 38], [7.2], 1, 3.2, { sill: null, bars: 0, split: false }); } } return true; },
  });
  block("metal", [[76.3, 105], [90.2, 104.8], [90.4, 127], [76.8, 127.2]], 18.8, {
    par: 0.5, base: (i, w) => (w.n[1] > 0.9 ? 14.5 : w.n[1] < -0.9 ? 14.5 : w.n[0] > 0.9 ? 9.6 : 0),
    front: (i, w, lo) => { clad(w, 0, w.L, lo, 18.8, "metal", "bronze"); if (w.n[0] < -0.9) scatter(w, [[2.6, 10.4, 0.9, 1.6], [6, 9.6, 1.8, 1.8], [6, 7.2, 1.2, 1.2], [9.4, 8, 0.8, 2.8], [11.4, 7.2, 0.8, 3.6], [13.2, 7.2, 0.8, 3.6], [16.4, 11.6, 1.6, 1.6], [18.6, 5.4, 0.9, 2.6], [20.2, 5.4, 0.9, 2.6]]); return true; },
  });
  block("bronze", [[90.2, 104.8], [101, 104.6], [101.6, 127], [90.4, 127]], 9.6, { roof: "paving", par: 0.5, base: (i, w) => (w.n[0] > 0.9 ? 0 : null), front: (i, w) => { clad(w, 0, w.L, 0, 9.6, "bronze", "metal"); scatter(w, [[4, 1.4, 1, 2.8], [6, 1.4, 1, 2.8], [10, 6, 1.6, 1.6], [14, 1.4, 1, 2.8], [18, 5.6, 0.9, 2.6]]); return true; } });
  block("copper", [[76.8, 127.2], [90.4, 127], [101.6, 127], [102, 147.1], [77.2, 147.6]], 14.5, {
    roof: "sedum", par: 0.55, cap: "bronze", base: (i, w) => (w.n[1] < -0.9 ? (w.p[0] > 95 ? 9.6 : null) : 0),
    front: (i, w, lo) => {
      if (w.n[1] < -0.9) { clad(w, 0, w.L, lo, 14.5, "metal", "bronze"); return true; }
      clad(w, 0, w.L, 5, 14.5, "copper", "copper2", 1.6);
      if (w.n[1] > 0.9) { curtain(w, [0.1, 4.7], [["g", 9], ["p", 0.5], ["g", 7], ["p", 5, "bronze"]], { shut: 0, step: 1.6 }); face("bronze", w, 0, w.L, 4.7, 5); box("bronze", w, 0, w.L, 4.75, 5.15, 0, 1.4, "b"); scatter(w, [[5, 8, 5, 3.4], [16, 7.4, 1, 4.4], [18, 7.4, 1, 4.4]]); }
      else { face("bronze", w, 0, w.L, 0, 5); scatter(w, [[4, 8.6, 1.6, 1.6], [7, 7, 0.9, 3.4], [9, 7, 0.9, 3.4], [14, 9.4, 1.8, 1.8]]); } return true; },
  });
  flat("sedum2", [[79, 105.8], [87, 105.8], [87, 109], [79, 109]], 18.84); flat("sedum", [[95, 106], [100, 106], [100, 113], [95, 113]], 9.65);
  units([[60, 95, 3, 2.4, 14.5, 1.4], [76, 94, 2.4, 2.4, 14.5, 1.3], [88, 95, 2, 2, 14.5, 1.2], [79, 112, 4, 5, 18.8, 2, "unitdark"], [84.6, 112, 3.6, 5, 18.8, 1.8], [80, 119.5, 7, 4.4, 18.8, 2.2], [94, 118, 2, 1.6, 9.6, 1]]);
  cube("stone", 79, 92, 150.4, 150.8, 0.1, 1.1); for (let i = 0; i < 6; i++) bush(80 + i * 2.2, 0.6, 151.6, 0.85, i + 90);

  // ==================== the Pipefitters' hall ====================
  block("hallbrick", [[-70.9, 193.4], [-70.5, 179.6], [-67.5, 178.5], [-45, 178.1], [-45, 194], [-67.5, 194]], 4.4, { roof: "roofdark", par: 0.4, cap: "bronze", base: (i, w) => (w.n[0] > 0.9 ? null : 0), front: (i, w) => { if (w.L < 6) return false; const n = Math.round(w.L / 3), c = []; for (let b = 0; b < n; b++) c.push(["p", 0.8, "hallbrick"], ["g", 2.2]); c.push(["p", 0.8, "hallbrick"]); curtain(w, [0.1, 3.9], c, { band: "bronze", shut: 0.1, bh: 0.3 }); face("bronze", w, 0, w.L, 3.9, 4.4); return true; } });
  for (let i = 0; i < 9; i++) cube("bronze", -68 + i * 2.55, -67.55 + i * 2.55, 176.9, 190.5, 4.4, 5.7);      // the dark beams over its roof and front
  for (let i = 0; i < 9; i++) cube("bronze", -68 + i * 2.55, -67.55 + i * 2.55, 176.9, 177.5, 0.1, 4.4, "dt");
  block("hallbrick", [[-45, 178.1], [-22.1, 177.6], [-21.8, 193.9], [-45, 194]], 5.7, { roof: "roofgray", par: 0.4, cap: "bronze", base: (i, w) => (w.n[0] < -0.9 ? 4.4 : 0), front: (i, w, lo) => { face("hallbrick", w, 0, w.L, lo, 5.7); if (lo) return true; const n = Math.round(w.L / 2.8); windows(w, spread(w.L, n, 0.6), [0.6], 1.2, 4, { sill: null, bars: 0, split: false }); for (let k = 0; k <= n; k++) { const s = 0.6 + (w.L - 1.2) * k / n; box("bronze", w, s - 0.14, s + 0.14, 0.1, 5.5, 0, 0.55, "b"); } return true; } });
  block("graybrick", [[-59.9, 199.5], [-67.3, 199.6], [-67.5, 194], [-29.3, 194], [-29.1, 202.4], [-36.8, 202.5], [-36.6, 214.2], [-59, 214.7]], 7.9, { roof: "roofgray", par: 0.45, cap: "bronze", base: (i, w) => (w.n[1] < -0.9 && w.L > 20 ? 4.4 : 0), front: (i, w, lo) => { face("graybrick", w, 0, w.L, lo, 7.9); if (!lo && w.L > 5) windows(w, spread(w.L, Math.round(w.L / 3.6), 0.5), [1, 4.6], 2.2, 1.8, { sill: "bronze", split: false }); return true; } });
  units([[-55, 203, 5, 3.6, 7.9, 1.8], [-45, 198, 3, 3, 7.9, 1.6, "unitdark"], [-42, 205, 2.2, 2.2, 7.9, 1.2], [-40, 183, 3, 2.4, 5.7, 1.3], [-32, 184, 2.6, 2.6, 5.7, 1.4]]); cube("unit", -51, -48.4, 180, 189, 5.8, 7); cube("metal2", -50.6, -48.8, 181, 188, 4.4, 5.8, "dt");

  // ==================== the Union Park Hotel ====================
  const HR = 19.7, hot = OUT[209828712], hy = [4.55, 7.55, 10.5, 13.45, 16.35];
  block("side", hot, HR, {
    roof: "roofdark", par: 0.7, cap: "terra2", front: (i, w) => {
      const north = w.n[1] < -0.9 && w.L > 20 && w.p[1] < 235;
      if (!north) { face("side", w, 0, w.L, 0, HR); if (w.L > 5) windows(w, spread(w.L, Math.round(w.L / 2.9), 0.5), [1.3, ...hy], 1.15, 1.65, { bars: 0, sill: "terra2" }); return true; }
      const L = w.L, c = L / 2, bays = [2.25, 5.3, 8.3, L - 8.3, L - 5.3, L - 2.25], mid = [c - 1.2, c + 1.2];
      face("buff", w, 0, L, 3.9, HR); face("stone", w, 0, L, 0, 3.9);
      const zig = (s0, s1, y0, y1, at) => { for (let k = 0; k < at.length; k++) { const n = 9, h = (y1 - y0) / n, a = 0.09; for (let j = 0; j < n; j++) { const p = at[k] + (j % 2 ? a : -a), q = at[k] + (j % 2 ? -a : a); plate("terra", w, [[p - 0.05, y0 + j * h], [p + 0.05, y0 + j * h], [q + 0.05, y0 + (j + 1) * h], [q - 0.05, y0 + (j + 1) * h]], 0.12); } } };
      for (const [n, s] of bays.entries()) {
        box("orange", w, s - 0.98, s + 0.98, 4.2, 20.95, 0, 0.06, "bd");
        windows(w, [s], hy, 1.66, 1.75, { sill: "terra", d: 0.06 });
        for (const e of [s - 1.12, s + 1.12]) box("terra", w, e - 0.14, e + 0.14, 3.9, 21, 0, 0.2, "b");
        for (const y of hy.slice(1)) { plate("terra", w, [[s - 0.24, y - 0.95], [s + 0.24, y - 0.95], [s + 0.3, y - 0.55], [s, y - 0.3], [s - 0.3, y - 0.55]], 0.12, 0.06); }
        const y = hy[4] + 1.8, arch = [[s - 0.98, y], [s + 0.98, y], [s + 0.92, y + 0.55], [s + 0.55, y + 0.98], [s, y + 1.3], [s - 0.55, y + 0.98], [s - 0.92, y + 0.55]]; plate("terra", w, arch, 0.17, 0.06);
        const inA = arch.map(([a, b]) => [s + (a - s) * 0.74, y + 0.06 + (b - y) * 0.74]); plate("buff", w, inA, 0.19);
        for (let k = 0; k < 7; k++) { const t = Math.PI * (k + 0.5) / 7, dx = Math.cos(t), dy = Math.sin(t), r = 0.62 + 0.24 * dy; plate("terra", w, [[s + dy * 0.02, y + 0.08 - dx * 0.02], [s + dx * r + dy * 0.055, y + 0.08 + dy * r - dx * 0.055], [s + dx * r - dy * 0.055, y + 0.08 + dy * r + dx * 0.055], [s - dy * 0.02, y + 0.08 + dx * 0.02]], 0.215); }
        zig(0, 0, 19.45, 20.75, [s - 0.6, s, s + 0.6]);
        plate("terra", w, [[s - 1.26, 20.95], [s + 1.26, 20.95], [s + 1.26, 21.25], [s + 0.84, 21.1], [s + 0.42, 21.34], [s, 21.1], [s - 0.42, 21.34], [s - 0.84, 21.1], [s - 1.26, 21.25]], 0.22, -0.2);
      }
      // stepped caps on the piers between bays
      for (const s of [0.45, 3.78, 6.8, 9.05, L - 9.05, L - 6.8, L - 3.78, L - 0.45]) { box("buff", w, s - 0.42, s + 0.42, 19.4, 21.1, 0, 0.12, "b"); plate("terra", w, [[s - 0.42, 20.9], [s + 0.42, 20.9], [s + 0.42, 21.5], [s + 0.2, 21.5], [s + 0.2, 21.75], [s - 0.2, 21.75], [s - 0.2, 21.5], [s - 0.42, 21.5]], 0.26, -0.2); box("terra", w, s - 0.13, s + 0.13, 19.3, 20.9, 0.12, 0.24, "b"); }
      // the center: paired windows between tall terra cotta piers, a peaked gable with zigzags
      box("orange", w, c - 2.3, c + 2.3, 4.2, 20, 0, 0.06, "bd"); windows(w, mid, hy, 1.34, 1.75, { sill: "terra", d: 0.06 });
      for (const s of [c - 2.3, c, c + 2.3]) { box("terra", w, s - 0.32, s + 0.32, 3.9, 19.2, 0, 0.3, "b"); plate("terra", w, [[s - 0.32, 19.2], [s + 0.32, 19.2], [s + 0.2, 19.9], [s, 20.7], [s - 0.2, 19.9]], 0.3, 0.05); }
      plate("orange", w, [[c - 2.75, 19.6], [c + 2.75, 19.6], [c + 2.75, 21.3], [c, 23.3], [c - 2.75, 21.3]], 0.08, -0.25);
      plate("terra", w, [[c - 2.9, 21.2], [c - 2.6, 21.7], [c - 2.35, 21.45], [c, 23.15], [c + 2.35, 21.45], [c + 2.6, 21.7], [c + 2.9, 21.2], [c + 2.9, 21.55], [c + 2.6, 22.15], [c + 2.3, 21.85], [c, 23.55], [c - 2.3, 21.85], [c - 2.6, 22.15], [c - 2.9, 21.55]], 0.16, -0.27);
      zig(0, 0, 20.3, 21.4, [c - 1.7, c - 1.1, c + 1.1, c + 1.7]); zig(0, 0, 20.9, 22.4, [c - 0.5, c, c + 0.5]);
      for (const s of mid) { const y = hy[4] + 1.8; plate("terra", w, [[s - 0.75, y], [s + 0.75, y], [s + 0.6, y + 0.55], [s, y + 0.95], [s - 0.6, y + 0.55]], 0.17, 0.06); plate("buff", w, [[s - 0.5, y + 0.08], [s + 0.5, y + 0.08], [s + 0.4, y + 0.42], [s, y + 0.7], [s - 0.4, y + 0.42]], 0.19); }
      // the ground floor: banded stone, dark base, shopfronts, the pointed entrance and its flat canopy
      for (const y of [1, 1.75, 2.5]) box("terra2", w, 0, L, y, y + 0.09, 0, 0.05, "b"); box("bronze", w, 0, L, 0.1, 0.55, 0, 0.09, "b"); box("terra", w, 0, L, 3.62, 4.12, 0, 0.24, "b");
      for (let k = 0; k < 28; k++) { const s = (k + 0.5) * L / 28; plate("terra2", w, [[s - 0.36, 3.7], [s, 4.02], [s + 0.36, 3.7]], 0.27); }
      windows(w, bays, [0.75], 2.1, 2.3, { sill: null, head: "terra2", split: false, bars: 1, shut: 0.05 });
      const pt = (k, h) => [[c - k, 0.1], [c + k, 0.1], [c + k, h * 0.62], [c + k * 0.8, h * 0.84], [c + k * 0.4, h * 0.96], [c, h], [c - k * 0.4, h * 0.96], [c - k * 0.8, h * 0.84], [c - k, h * 0.62]];
      box("bronze", w, c - 2.2, c + 2.2, 0.1, 3.55, 0, 0.12, "b"); plate("orange", w, pt(1.5, 3.45), 0.3, 0.12); plate("terra2", w, pt(1.2, 3.1), 0.34); plate("orange", w, pt(1, 2.85), 0.38); plate("deep", w, pt(0.8, 2.6), 0.42);
      box("metal", w, c - 2.7, c + 2.7, 3.2, 3.42, 0.45, 3.1, ""); for (const s of [c - 2.5, c + 2.5]) box("metal", w, s - 0.05, s + 0.05, 0.1, 3.2, 2.85, 2.95, "dt");
      return true;
    },
  });
  for (const r of [[[-213.6, 230.4], [-193.8, 230], [-193.6, 236.4], [-213.4, 236.8]], [[-213.8, 254], [-193.4, 253.6], [-193.2, 261.8], [-213.7, 262.2]]]) flat("sedum", r, HR + 0.05);
  block("side", [[-206.8, 238.4], [-200.4, 238.2], [-200.2, 252], [-206.6, 252.2]], 22.4, { y0: HR, par: 0.3, cap: "terra2" }); units([[-212, 238.6, 2.4, 2.4, HR, 1.4], [-197.6, 239, 2.2, 2.2, HR, 1.3], [-212, 251, 2, 2, HR, 1.1]]);

  // ==================== the tall buff building beside it ====================
  const nb = [2.0, 5.3, 8.4, 11.5, 14.6, 17.7, 20];
  const tall = (top) => (i, w) => {
    const street = w.L > 15; face("buff", w, 0, w.L, 0, top); if (w.L < 5) return true;
    const n = Math.round((w.L - 0.8) / 3.1), ss = spread(w.L, n, 0.4), ys = nb.slice(1, top > 20 ? 6 : 5); 
    for (const s of ss) { box("side", w, s - 0.82, s + 0.82, 4.9, ys[ys.length - 1] + 2.4, 0, 0.03, "bd"); }
    windows(w, ss, ys, 1.45, 1.85, { sill: "terra2", d: 0.03 }); windows(w, ss, [0.8], 2, 2.6, { sill: null, head: "terra", split: false });
    if (street) { for (let k = 0; k <= n; k++) { const s = 0.4 + (w.L - 0.8) * k / n; box("buff", w, Math.max(0, s - 0.48), Math.min(w.L, s + 0.48), 4.4, top + 0.3, 0, 0.24, "b"); put("terra", w, Math.min(w.L - 0.5, Math.max(0.5, s)), top + 0.45, 0.02, 0.9, 1.1, 0.5); } box("terra", w, 0.03, w.L - 0.03, 4, 4.36, 0, 0.3, "b"); }
    return true;
  };
  block("buff", [[-223.2, 247.9], [-223, 266], [-243.9, 266.2], [-244.4, 227.7], [-223.4, 227.5]], 22.9, { par: 0.6, cap: "terra2", front: (i, w) => tall(22.9)(i, w), base: (i, w) => 0 });
  block("buff", [[-223.2, 247.9], [-223.4, 227.5], [-216.6, 227.4], [-216.4, 247.9]], 19.3, { par: 0.5, cap: "terra2", base: (i, w) => (w.n[0] < -0.9 ? null : 0), front: tall(19.3) });
  units([[-240, 232, 2.6, 5, 22.9, 1.6], [-233, 238, 3.4, 3.4, 22.9, 2.4, "buff"], [-240, 248, 2.4, 2.4, 22.9, 1.3], [-232, 254, 2.2, 5, 22.9, 1.5], [-240, 259, 2, 2, 22.9, 1.1], [-221.6, 236, 2.4, 2.4, 19.3, 1.2]]);

  // ==================== the Salvation Army, 1 N Ogden ====================
  const apse = [[-160.3, 304.5], [-160.4, 302.3], [-161.2, 300.8], [-162.5, 299.7], [-159.8, 295.2], [-154.2, 288.3], [-151.5, 285.5], [-148.4, 287.9], [-145.6, 291], [-144, 295.4], [-143.6, 304.3]];
  const low = (top, pitch = 3.4) => (i, w, lo) => { face("graybrick", w, 0, w.L, lo, top); if (!lo && w.L > 5) { windows(w, spread(w.L, Math.round(w.L / pitch), 0.6), [1.1], 1.7, 1.7, { sill: "terra2" }); box("terra2", w, 0, w.L, top - 0.55, top - 0.3, 0, 0.07, "b"); } return true; };
  block("graybrick", apse, 5.6, { roof: "roofgray", par: 0.4, cap: "terra2", base: (i, w) => (w.n[0] > 0.9 ? null : 0), front: low(5.6, 4) });
  flat("bronze", [[-159.6, 303.6], [-159.7, 302], [-161, 299.6], [-158.6, 296.2], [-154, 296.8], [-150.6, 299.6], [-149.8, 303.7]], 5.64);
  block("graybrick", [[-148.4, 287.9], [-140, 276.7], [-137.9, 278.4], [-129.3, 267.4], [-125.8, 270], [-131.2, 277], [-138, 285.6], [-141, 289.6], [-145.6, 291]], 4.1, { roof: "roofgray", par: 0.35, cap: "terra2", base: (i, w) => (w.p[1] > 284 && w.q[1] > 285 ? null : 0), front: low(4.1) });
  block("graybrick", [[-131.2, 277], [-113.5, 276.8], [-113.4, 285.5], [-113.3, 290], [-141, 290], [-138, 285.6]], 4.1, { roof: "roofgray", par: 0.35, cap: "terra2", base: (i, w) => (w.n[1] > 0.9 || (w.n[0] < -0.5) ? null : w.p[1] > 285 && w.n[0] > 0.9 ? 3.9 : 0), front: low(4.1) });
  block("graybrick", [[-143.6, 304.3], [-144, 295.4], [-145.6, 291], [-141, 290], [-113.3, 290], [-113.2, 303.9]], 6.6, { roof: "roof", par: 0.4, cap: "terra2", base: (i, w) => (w.n[1] > 0.9 ? 0 : w.n[0] > 0.9 ? 3.9 : w.n[0] < -0.5 ? 5.6 : 4.1), front: low(6.6, 3.6) });
  block("graybrick", [[-113.4, 285.5], [-98.8, 285.3], [-98.7, 303.7], [-113.2, 303.9]], 3.9, { roof: "roofgray", par: 0.35, cap: "terra2", base: (i, w) => (w.n[0] < -0.9 ? null : 0), front: low(3.9) });
  units([[-136, 294, 3, 2.4, 6.6, 1.4], [-125, 295, 5, 1.6, 6.6, 1.2], [-118, 298, 2.4, 2.4, 6.6, 1.3], [-107, 292, 2.6, 2, 3.9, 1.1], [-122, 281, 2, 2, 4.1, 1.1], [-104, 299, 1.6, 1.6, 3.9, 0.9]]);

  // ==================== planting and street trees ====================
  patch("grass", [[15, -14], [21, -13.4], [34, -34], [31.4, -37.4]]); patch("asphalt", [[48, 33.2], [109.8, 33.2], [109.8, 37.6], [48, 37.6]].map(([u, v]) => ev(u, v)));
  tree(24, -23.5, 4, 10); tree(19, -14.6, 2.2, 6.4); tree(30, -33, 2.8, 7.6);
  for (let i = 0; i < 13; i++) if (![3, 8].includes(i)) { const [x, z] = ev(6 + i * 9.4, -3.1); patch("grass", [ev(4.8 + i * 9.4, -3.8), ev(7.2 + i * 9.4, -3.8), ev(7.2 + i * 9.4, -2.4), ev(4.8 + i * 9.4, -2.4)]); tree(x, z, 1.7 + rnd(i, 61) * 0.5, 5.4 + rnd(i, 62)); }
  for (const x of [68, 77, 86, 95]) { patch("grass", [[x - 1.3, -0.1], [x + 1.3, -0.1], [x + 1.3, 1.3], [x - 1.3, 1.3]]); tree(x, 0.6, 1.8, 5.8); }
  patch("grass", [[-47.6, 141.4], [-39.6, 131], [-37.8, 138.4], [-31, 144], [-31, 151], [-48, 152]]); tree(-41, 137, 2.6, 6.6); tree(-35.6, 147.6, 2.2, 6); for (let i = 0; i < 10; i++) bush(-46 + (i % 5) * 2.6, 0.55, 143.6 + (i > 4 ? 4.6 : 0) + rnd(i, 71), 1.2, i + 20);
  for (const [x, z] of [[-31.6, 126], [-25.6, 117], [-19, 108.6], [-12.6, 100], [-6, 91.6]]) { patch("grass", [[x - 1.8, z + 2.6], [x + 1.4, z - 1.8], [x + 2, z - 1.8], [x + 2, z + 2.6]]); tree(x, z, 1.9, 5.6); }
  for (const [a, b] of [[-26, 18], [42.4, 76], [78, 104]]) for (let x = a + 3; x < b; x += 8.4) { patch("grass", [[x - 1.5, 152], [x + 1.5, 152], [x + 1.5, 153.3], [x - 1.5, 153.3]], 0.15); tree(x, 152.6, 2, 6.2); }
  for (const x of [-68, -58, -48, -38, -28]) { patch("grass", [[x - 2.4, 172.9], [x + 2.4, 172.8], [x + 2.4, 174.6], [x - 2.4, 174.7]]); tree(x, 173.8, 2, 5.8); }
  for (const x of [-240, -228, -209, -198]) { patch("grass", [[x - 1.2, 222.2], [x + 1.2, 222.2], [x + 1.2, 223.6], [x - 1.2, 223.6]]); tree(x, 222.9, 2.3, 7.4); }
  patch("grass", [[-164.6, 299.6], [-151.6, 285.4], [-153, 284.4], [-165.6, 299]]); patch("grass", [[-139.6, 275.4], [-131, 264.6], [-133, 266], [-141, 274.6]]);
  for (const x of [-150, -138, -126, -114, -103]) { patch("grass", [[x - 1.6, 306], [x + 1.6, 306], [x + 1.6, 307.4], [x - 1.6, 307.4]]); tree(x, 306.7, 1.9, 5.6); }

  // ---------- meshes ----------
  for (const [name, b] of Object.entries(bags)) {
    if (!b.p.length) continue; const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
    const m = new THREE.Mesh(g, mats[name]); m.name = name; m.castShadow = m.receiveShadow = true; root.add(m);
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), S = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  const many = (name, geo, material, list, place, color = null) => { if (!list.length) return; const m = new THREE.InstancedMesh(geo, material, list.length); m.name = name; m.castShadow = m.receiveShadow = true; list.forEach((it, i) => { place(it); m.setMatrixAt(i, M.compose(V, Q, S)); if (color) m.setColorAt(i, color(it)); }); root.add(m); };
  const upright = ([p, turn, W, H, D = 1]) => { V.set(...p); Q.setFromAxisAngle(UP, turn); S.set(W, H, typeof D === "number" ? D : 1); }, cubeG = new THREE.BoxGeometry(1, 1, 1), sheet = new THREE.PlaneGeometry(1, 1);
  many("glass", sheet, Object.assign(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, metalness: 0 }), { name: "upes-glass" }), panes, upright, (it) => it[4]);
  many("rails", sheet, Object.assign(new THREE.MeshStandardMaterial({ color: 0xa9c0c2, roughness: 0.6, metalness: 0, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }), { name: "upes-rail" }), rails, upright);
  for (const [name, list] of Object.entries(parts)) many(`parts-${name}`, cubeG, mats[name], list, upright);
  const leaf = [0x6f8a4a, 0x7c9653, 0x648045, 0x869a5a].map(C3);
  const crown = new THREE.IcosahedronGeometry(1, 1), cp = crown.attributes.position;   // lumpy, so crowns don't read as balls
  for (let i = 0; i < cp.count; i++) { const a = cp.getX(i), b = cp.getY(i), c = cp.getZ(i), k = 0.86 + 0.3 * rnd(Math.round(a * 50), Math.round(b * 50), Math.round(c * 50)); cp.setXYZ(i, a * k, b * k, c * k); }
  many("leaves", crown, Object.assign(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 }), { name: "upes-leaf" }), blobs, ([x, y, z, a, b, c, k]) => { V.set(x, y, z); Q.setFromAxisAngle(UP, k * 1.3); S.set(a, b, c); }, (it) => leaf[Math.abs(it[6]) % 4]);
  many("trunks", new THREE.CylinderGeometry(0.7, 1, 1, 6), mats.trunk, stems, ([x, y, z, r, h]) => { V.set(x, y + h / 2, z); Q.identity(); S.set(r, h, r); });
  return root;
}
