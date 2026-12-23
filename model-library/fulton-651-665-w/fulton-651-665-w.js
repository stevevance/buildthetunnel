/*
 * 651-665 W Fulton Market (657 W Fulton St), Chicago: the seven-storey brick building of homes over shops, built 2005-2008,
 * with a rounded corner at Union Avenue beside the Kennedy Expressway. Made for Chicago Cityscape's Real-Time Development Map.
 *
 * DRAWN: the red brick floors under a tan brick top floor, stone bands and window surrounds, tall window groups with pale
 * panels, the curved corner bay under its deep eave, recessed balconies with railings, the shop floor on Fulton Market with
 * its rounded garden wall, the terraces, the low garage part on the south, and the roof with its stair house and condensers.
 * NOT DRAWN: public walks, street trees, shop names, neighbours, people, cars.
 *
 * Coordinates: local metres, x east, y up, z south, about FULTON_651_CENTRE. y = 0 is the walk: 180.7 m NAVD88 (2022 LiDAR).
 *
 * MEASURED: outline, bays and steps (the County's 2025 aerial, OpenStreetMap and the 2022 LiDAR);
 *   the lot (Cook County parcels 17-09-312-008 and -010); main roof 24.1 m, stair house 29.6 m, terraces 4.3 m (2022 LiDAR); seven storeys (permits
 *   100212897 and others); condensers and stair house positions (the 2025 aerial).
 * SCALED FROM A PHOTO (w_lemay, 2024): the west front and the corner, window groups, bands, eave, balconies, colours.
 * ASSUMED: the north front east of its second bay, repeated from the bays the photo shows; the shop floor's openings; the
 *   west front's ground floor, behind trees in the photo; the whole south side; planting and terrace furniture.
 *
 * Sources and notes: model-library/fulton-651-665-w/fulton-651-665-w.md
 * About 25,000 triangles, 9 materials, small canvas textures.
 */
export const FULTON_651_CENTRE = [-87.64515, 41.88648];
export const FULTON_651_BBOX = [-87.64556, 41.88630, -87.64474, 41.88671];   // [west, south, east, north]

const KZ = 111070, TAU = Math.PI * 2;
const F2 = 4.6, FH = 3.25, BAND = 20.75, F7 = 20.85, ROOF = 24.1, TERR = 4.3;   // floor 2, storey, stone band, floor 7, roof, terraces
const fl = (n) => F2 + (n - 2) * FH;

/*
 * The rounded corner by arc length, t = 0 to 1: a short straight wall on the west, a quarter circle, a straight wall on the
 * north. Gives a point and the outward normal, d out from the wall.
 */
const CW = -24.5, CN = -18.5, CR = 2.8, CS = -13.27, CE = -19.2, CL = [CS - CN - CR, CR * Math.PI / 2, CE - CW - CR], CT = CL[0] + CL[1] + CL[2];
function corner(t, d = 0) {
  const s = t * CT; if (s <= CL[0]) return [CW - d, CS - s, -1, 0]; if (s >= CL[0] + CL[1]) return [CW + CR + s - CL[0] - CL[1], CN - d, 0, -1];
  const a = (s - CL[0]) / CR, c = Math.cos(a), n = Math.sin(a); return [CW + CR - (CR + d) * c, CN + CR - (CR + d) * n, -c, -n];
}
// The upper floors, clockwise seen from above, [x, z]; the corner's curve runs from point 2 to point 3
const W0 = [[-28.1, -8.77], [-28.1, -13.3], [-24.5, -13.3], [-19.2, -18.5], [-19.2, -16.3], [-16.1, -16.3], [-16.1, -18.7], [-12, -18.7], [-12, -17.2], [-9.48, -17.2], [-9.48, -19.17], [-4.05, -19.17], [-4.05, -16], [12.77, -16], [12.77, -19.4], [16.7, -19.4], [16.7, -17.36], [21.33, -17.36], [21.33, -19.17], [24.88, -19.17], [24.88, -14.45], [32.4, -14.45], [32.78, 2.4], [25.65, 2.4], [25.65, 5.75], [22, 5.75], [22, 3.6], [16.7, 3.6], [16.7, 5.75], [13, 5.75], [13, 2.45], [-3.75, 2.45], [-3.75, 12], [-21.02, 12], [-21.02, 5.9], [-24.95, 5.9], [-24.95, -4.37], [-27.05, -4.37], [-27.05, -8.77]];
const CURVE = 36;
const OUTLINE = [...W0.slice(0, 2), ...Array.from({ length: CURVE + 1 }, (_, i) => corner(i / CURVE).slice(0, 2)), ...W0.slice(4)];
// The garden wall over the shops: from the west, round its own corner, then along Fulton Market
const G = [[-29.5, -13.3], ...Array.from({ length: 17 }, (_, i) => { const a = i / 16 * Math.PI / 2; return [-24.3 - 5.2 * Math.cos(a), -18.35 - 5.2 * Math.sin(a)]; }), [32.2, -23.2]];

function shift(origin) {
  return [(FULTON_651_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - FULTON_651_CENTRE[1]) * KZ];
}
// Seeded random (mulberry32), so every build is the same
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// Smooth value noise, 0 to 1: the slow change of tone across an old wall
const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), f = (t) => t * t * (3 - 2 * t), a = f(x - i), b = f(y - j);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
}
// Small canvas textures; none in Node, where the materials keep their plain colours
function canvas(THREE, w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16;
  return t;
}
/*
 * Window lights, eight to a tile: four of glass (one with curtains, one with a blind half down), and a pale panel below
 * each. Frames are painted, so they fade evenly with distance instead of shimmering.
 */
const windowLights = (THREE) => canvas(THREE, 512, 512, (g) => {
  for (let k = 0; k < 4; k++) {
    const x = k * 128, s = g.createLinearGradient(0, 0, 60, 330);
    s.addColorStop(0, ["#6f8a90", "#86999c", "#5d747b", "#7c9296"][k]); s.addColorStop(1, ["#36474c", "#5d6f72", "#2f3f45", "#44555a"][k]);
    g.fillStyle = s; g.fillRect(x, 0, 128, 336);
    if (k === 1) { g.fillStyle = "rgba(226,224,214,0.5)"; g.fillRect(x + 12, 92, 40, 236); g.fillRect(x + 78, 92, 38, 236); }
    if (k === 3) { g.fillStyle = "rgba(232,230,220,0.62)"; g.fillRect(x + 12, 92, 104, 96); }
    g.fillStyle = "#c3c6c1"; g.fillRect(x, 0, 128, 10); g.fillRect(x, 326, 128, 10); g.fillRect(x, 76, 128, 12); g.fillRect(x, 0, 8, 336); g.fillRect(x + 120, 0, 8, 336);
    g.fillStyle = "#aeb6bc"; g.fillRect(x, 336, 128, 176);
    g.fillStyle = "#dadcd8"; g.fillRect(x, 336, 128, 9); g.fillRect(x, 402, 128, 9); g.fillRect(x, 503, 128, 9); g.fillRect(x, 336, 7, 176); g.fillRect(x + 121, 336, 7, 176);
  }
});
const brickwork = (THREE) => canvas(THREE, 512, 512, (g) => {
  g.fillStyle = "#c4beb8"; g.fillRect(0, 0, 512, 512); const r = rng(4);
  for (let j = 0; j < 32; j++) for (let i = -1; i < 12; i++) { const s = 212 + Math.round(r() * 43); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect((i + (j % 2) / 2) * 42.67 + 1, j * 16 + 1, 41, 14); }
});
const pickets = (THREE) => canvas(THREE, 128, 64, (g) => {
  g.clearRect(0, 0, 128, 64); g.fillStyle = "rgba(255,255,255,1)";
  for (let x = 4; x < 128; x += 16) g.fillRect(x, 0, 4, 64);
});
const gravel = (THREE) => canvas(THREE, 256, 256, (g) => {
  g.fillStyle = "#e6e6e6"; g.fillRect(0, 0, 256, 256); const r = rng(8);
  for (let i = 0; i < 2600; i++) { const s = 200 + Math.round(r() * 55); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(r() * 254, r() * 254, 3, 3); }
});
const slats = (THREE) => canvas(THREE, 64, 128, (g) => {
  g.fillStyle = "#a9adb0"; g.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 128; y += 21.33) { g.fillStyle = "#ffffff"; g.fillRect(0, y, 64, 14); }
});
const joints = (THREE) => canvas(THREE, 128, 128, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#c9c4bc"; g.fillRect(0, 0, 128, 2); g.fillRect(0, 0, 2, 128); });

export function buildFulton651({ THREE, origin = FULTON_651_CENTRE, rooftop = true, landscape = true } = {}) {
  const inner = new THREE.Group(), r = rng(651);
  const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t), tint = (a, f) => a.map((x) => x * f);
  const std = (o) => new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.85, metalness: 0, ...o });
  /* ---- materials: one per look; the shades within a look are vertex colours ---- */
  const MAT = {
    brick: std({ roughness: 0.95, map: brickwork(THREE) }), window: std({ roughness: 0.5, metalness: 0.1, map: windowLights(THREE) }), stone: std({ roughness: 0.9 }), matte: std({ roughness: 1 }),
    metal: std({ roughness: 0.6, metalness: 0.15 }), gravel: std({ roughness: 1, map: gravel(THREE) }), panel: std({ roughness: 0.7, map: slats(THREE) }), panel2: std({ roughness: 0.9, map: joints(THREE) }),
    rail: std({ roughness: 0.6, map: pickets(THREE), transparent: true, side: THREE.DoubleSide, depthWrite: false }),
  };
  const UV = { brick: 1 / 2.4, gravel: 1 / 3, panel: 1, panel2: 1 / 2.4 };   // texture tiles to the metre
  const BUF = Object.fromEntries(Object.keys(MAT).map((k) => [k, { p: [], n: [], c: [], t: [], i: [] }]));

  // One four-sided face; `out` is the way it faces, and sets the winding. Colours and normals can be given per corner.
  function quad(mat, P, out, c, uv = null, N = null) {
    const b = BUF[mat], k = b.p.length / 3, four = Array.isArray(c[0]), s = UV[mat] || 0.5;
    const e1 = P[1].map((x, i) => x - P[0][i]), e2 = P[3].map((x, i) => x - P[0][i]), e3 = P[2].map((x, i) => x - P[0][i]);
    const cross = (a, d) => [a[1] * d[2] - a[2] * d[1], a[2] * d[0] - a[0] * d[2], a[0] * d[1] - a[1] * d[0]];
    let n = cross(e1, e2); if (Math.hypot(...n) < 1e-9) n = cross(e1, e3);
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    const same = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] >= 0; if (!same) n = n.map((x) => -x);
    P.forEach((p, i) => {
      b.p.push(...p); b.n.push(...(N ? N[i] : n)); b.c.push(...(four ? c[i] : c));
      if (uv) b.t.push(...uv[i]); else if (Math.abs(n[1]) > 0.7) b.t.push(p[0] * s, p[2] * s); else b.t.push((Math.abs(n[0]) > Math.abs(n[2]) ? p[2] : p[0]) * s, p[1] * s);
    });
    b.i.push(...(same ? [k, k + 1, k + 2, k, k + 2, k + 3] : [k, k + 2, k + 1, k, k + 3, k + 2]));
  }
  // An upright box; `no` lists faces to leave out: w e n s t b
  function box(mat, x0, x1, y0, y1, z0, z1, c, no = "b") {
    const f = [["w", [x0, z0], [x0, z1], [-1, 0, 0]], ["e", [x1, z0], [x1, z1], [1, 0, 0]], ["n", [x0, z0], [x1, z0], [0, 0, -1]], ["s", [x0, z1], [x1, z1], [0, 0, 1]]];
    for (const [k, a, b, o] of f) if (!no.includes(k)) quad(mat, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], o, c);
    if (!no.includes("t")) quad(mat, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], c);
    if (!no.includes("b")) quad(mat, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], c);
  }
  // A flat face of any outline, looking up (or down)
  function flat(mat, pts, y, c, up = true) {
    const b = BUF[mat], k = b.p.length / 3, s = UV[mat] || 0.5;
    const v = pts.map(([x, z]) => new THREE.Vector2(x, z)), cw = THREE.ShapeUtils.isClockWise(v);
    for (const [x, z] of pts) { b.p.push(x, y, z); b.n.push(0, up ? 1 : -1, 0); b.c.push(...c); b.t.push(x * s, z * s); }
    for (const [i, j, m] of THREE.ShapeUtils.triangulateShape(cw ? v.slice().reverse() : v, [])) {
      const f = cw ? [i, j, m].map((q) => pts.length - 1 - q) : [i, j, m];
      b.i.push(...(up ? [k + f[0], k + f[2], k + f[1]] : [k + f[0], k + f[1], k + f[2]]));
    }
  }
  // Upright sides round an outline, and its top
  function prism(mat, pts, y0, y1, c, topMat = mat, topC = c) {
    const area = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dz = q[1] - p[1], g = area > 0 ? 1 : -1;
      if (Math.hypot(dx, dz) > 1e-4) quad(mat, [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], [dz * g, 0, -dx * g], c); });
    if (topMat) flat(topMat, pts, y1, topC);
  }
  // An upright cylinder, smooth; r1 is its radius at the top
  function cyl(mat, x, z, rad, y0, y1, c, n = 20, cap = true, r1 = rad) {
    const pt = (i, y, q) => [x + q * Math.cos(i / n * TAU), y, z + q * Math.sin(i / n * TAU)], nn = (i) => [Math.cos(i / n * TAU), 0, Math.sin(i / n * TAU)];
    for (let i = 0; i < n; i++) quad(mat, [pt(i, y0, rad), pt(i + 1, y0, rad), pt(i + 1, y1, r1), pt(i, y1, r1)], nn(i + 0.5), c, [[i / n * 4, y0 / 3], [(i + 1) / n * 4, y0 / 3], [(i + 1) / n * 4, y1 / 3], [i / n * 4, y1 / 3]], [nn(i), nn(i + 1), nn(i + 1), nn(i)]);
    if (cap) flat(mat, Array.from({ length: n }, (_, i) => { const p = pt(i, 0, r1); return [p[0], p[2]]; }), y1, c);
  }
  // A round bar between two points
  function rod(mat, a, b, rad, c, n = 5) {
    const d = b.map((x, i) => x - a[i]), l = Math.hypot(...d), t = d.map((x) => x / l), h = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const X = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], u0 = X(t, h), ul = Math.hypot(...u0), u = u0.map((x) => x / ul), v = X(t, u);
    const w = (i) => { const k = i / n * TAU; return u.map((x, j) => x * Math.cos(k) + v[j] * Math.sin(k)); };
    for (let i = 0; i < n; i++) { const p = w(i), q = w(i + 1); quad(mat, [a.map((x, j) => x + p[j] * rad), b.map((x, j) => x + p[j] * rad), b.map((x, j) => x + q[j] * rad), a.map((x, j) => x + q[j] * rad)], w(i + 0.5), c, null, [p, p, q, q]); }
  }
  /*
   * A wall's own frame, from p to q clockwise round the building (seen from above): u along it, d out from it.
   * `wall` draws its brick with holes cut for windows and doors, each hole with its reveals.
   */
  function frame(p, q) {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]), a = [(q[0] - p[0]) / len, (q[1] - p[1]) / len], o = [a[1], -a[0]];
    const at = (u, y, d = 0) => [p[0] + a[0] * u + o[0] * d, y, p[1] + a[1] * u + o[1] * d], O = [o[0], 0, o[1]], A = [a[0], 0, a[1]], B = A.map((x) => -x);
    const face = (mat, u0, u1, y0, y1, d, c, uv) => quad(mat, [at(u0, y0, d), at(u1, y0, d), at(u1, y1, d), at(u0, y1, d)], O, c, uv);
    const bar = (mat, u0, u1, y0, y1, d0, d1, c, ends = true) => {
      face(mat, u0, u1, y0, y1, d1, c);
      if (ends) { quad(mat, [at(u0, y0, d0), at(u0, y0, d1), at(u0, y1, d1), at(u0, y1, d0)], B, c); quad(mat, [at(u1, y0, d0), at(u1, y0, d1), at(u1, y1, d1), at(u1, y1, d0)], A, c); }
      quad(mat, [at(u0, y1, d0), at(u1, y1, d0), at(u1, y1, d1), at(u0, y1, d1)], [0, 1, 0], c); quad(mat, [at(u0, y0, d0), at(u1, y0, d0), at(u1, y0, d1), at(u0, y0, d1)], [0, -1, 0], c);
    };
    // holes: [u0, u1, y0, y1, depth]; cuts: heights where the colour changes; c(u, y, middle height) gives a corner's colour
    const wall = (mat, y0, y1, holes, cuts, c, step = 6) => {
      const uniq = (v, lo, hi) => [...new Set([lo, hi, ...v.filter((x) => x > lo + 0.01 && x < hi - 0.01)].map((x) => Math.round(x * 1000) / 1000))].sort((m, n) => m - n);
      const grid = (hi, lo = 0) => Array.from({ length: Math.max(0, Math.ceil((hi - lo) / step) - 1) }, (_, i) => lo + (i + 1) * (hi - lo) / Math.ceil((hi - lo) / step));
      const U = uniq([...holes.flatMap((h) => [h[0], h[1]]), ...grid(len)], 0, len), Y = uniq([...cuts, ...holes.flatMap((h) => [h[2], h[3]]), ...grid(y1, y0)], y0, y1);
      for (let i = 0; i < U.length - 1; i++) { let run = null;
        const put = () => { if (run) { const m = (run[0] + run[1]) / 2; face(mat, U[i], U[i + 1], run[0], run[1], 0, [c(U[i], run[0], m), c(U[i + 1], run[0], m), c(U[i + 1], run[1], m), c(U[i], run[1], m)]); run = null; } };
        for (let j = 0; j < Y.length - 1; j++) {
          const um = (U[i] + U[i + 1]) / 2, ym = (Y[j] + Y[j + 1]) / 2;
          if (holes.some((h) => um > h[0] && um < h[1] && ym > h[2] && ym < h[3])) { put(); continue; }
          if (run && (cuts.some((k) => Math.abs(k - Y[j]) < 0.002) || Y[j + 1] - run[0] > step + 0.01)) put();
          if (run) run[1] = Y[j + 1]; else run = [Y[j], Y[j + 1]];
        }
        put();
      }
      for (const [u0, u1, a0, a1, dep] of holes) { const k = c(u0, (a0 + a1) / 2, (a0 + a1) / 2).map((v) => v * 0.8);
        quad(mat, [at(u0, a0, 0), at(u0, a0, -dep), at(u0, a1, -dep), at(u0, a1, 0)], A, k); quad(mat, [at(u1, a0, 0), at(u1, a0, -dep), at(u1, a1, -dep), at(u1, a1, 0)], B, k);
        quad(mat, [at(u0, a1, 0), at(u1, a1, 0), at(u1, a1, -dep), at(u0, a1, -dep)], [0, -1, 0], k); quad(mat, [at(u0, a0, 0), at(u1, a0, 0), at(u1, a0, -dep), at(u0, a0, -dep)], [0, 1, 0], k); }
    };
    return { len, at, O, A, B, face, bar, wall };
  }
  const C = { red: col("#91584c"), tan: col("#c8b48e"), stone: col("#ece7db"), line: col("#8e9294"), slab: col("#d8d5cb"), rail: col("#c4c9ca"), roof: col("#b7afa2"), dark: col("#33363a"), cap: col("#dcd8cd"), soil: col("#77664f"), deck: col("#7d6453"), walk: col("#c9c5bc"), white: col("#e4e4e0"), unit: col("#c0c2c0"), leafA: col("#5f7d3d"), leafB: col("#7d9650") };
  // Brick: red below the band, tan above it, slightly uneven, with grime under the band and near the ground
  const brickC = (seed) => (u, y, m) => { const b = m > BAND ? C.tan : C.red, n = 0.93 + 0.13 * noise(u / 3.1 + seed * 7.7, y / 3.7 + seed); return tint(b, n * (y < 0.3 ? 0.86 : 1) * (y > BAND - 0.6 && y <= BAND ? 0.94 : 1)); };

  /*
   * A row of window lights in a wall's frame. Each light is one quad on its own cell of the tile.
   */
  function lights(f, u0, u1, y0, y1, d, panel = false, w = 0.85) {
    const n = Math.max(1, Math.round((u1 - u0) / w)), blind = r() < 0.35 ? 3 : r() < 0.4 ? 1 : 0;
    for (let i = 0; i < n; i++) { const k = panel ? i % 4 : r() < 0.25 ? 2 : blind, x = k / 4, v = panel ? [0.003, 0.341] : [0.345, 0.997], a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n;
      f.face("window", a, b, y0, y1, d, C.glass || (C.glass = [1, 1, 1]), [[x + 0.004, v[0]], [x + 0.246, v[0]], [x + 0.246, v[1]], [x + 0.004, v[1]]]); }
  }
  const TALL = [fl(2) + 0.35, fl(6) + 2.45];
  /*
   * A window column: floors 2 to 6 in one stone surround with pale panels between, floor 7 on its own under a lintel.
   * Returns the holes to cut, then draws what goes in them.
   */
  const colHoles = (a, b) => [[a, b, ...TALL, 0.16], [a, b, F7 + 0.3, F7 + 2.35, 0.16]];
  function column(f, a, b) {
    for (let n = 2; n <= 6; n++) { lights(f, a, b, fl(n) + 0.35, fl(n) + 2.45, -0.14); if (n < 6) lights(f, a, b, fl(n) + 2.45, fl(n + 1) + 0.35, -0.12, true); }
    const s = 0.24, d = 0.07; f.bar("stone", a - s, a, TALL[0] - s, TALL[1] + s, 0, d, C.stone); f.bar("stone", b, b + s, TALL[0] - s, TALL[1] + s, 0, d, C.stone);
    f.bar("stone", a, b, TALL[1], TALL[1] + s, 0, d, C.stone, false); f.bar("stone", a, b, TALL[0] - s, TALL[0], 0, d + 0.03, C.stone, false);
    lights(f, a, b, F7 + 0.3, F7 + 2.35, -0.14); f.bar("stone", a - 0.14, b + 0.14, F7 + 2.35, F7 + 2.65, 0, 0.09, C.stone); f.bar("stone", a - 0.06, b + 0.06, F7 + 0.16, F7 + 0.3, 0, 0.08, C.stone);
  }
  // Separate small windows, one to a floor
  const smallHoles = (a, b) => [2, 3, 4, 5, 6, 7].map((n) => [a, b, fl(n) + 1.25 + (n > 6 ? 0.1 : 0), fl(n) + 2.15 + (n > 6 ? 0.1 : 0), 0.14]);
  function smalls(f, a, b) { for (const [u, v, y0, y1] of smallHoles(a, b)) { lights(f, u, v, y0, y1, -0.12); f.bar("stone", u - 0.06, v + 0.06, y0 - 0.12, y0, 0, 0.05, C.stone); } }
  // Glass doors onto a balcony, one to a floor
  const doorHoles = (a, b, from = 2) => [2, 3, 4, 5, 6, 7].filter((n) => n >= from).map((n) => [a, b, fl(n) + 0.12 + (n > 6 ? 0.1 : 0), fl(n) + 2.4, 0.14]);
  function doors(f, a, b, from = 2) { for (const [u, v, y0, y1] of doorHoles(a, b, from)) lights(f, u, v, y0, y1, -0.12, false, 0.95); }
  /*
   * A balcony on the outside of a wall's frame: concrete slab and a pale metal railing. `ends` are the open ends: l, r.
   */
  function balcony(f, a, b, y, dep, ends = "lr") {
    f.bar("stone", a, b, y - 0.24, y, 0, dep, C.slab); const h = 1.05, e = dep - 0.07;
    const pane = (P, len, out) => quad("rail", P, out, C.rail, [[0, 0], [len, 0], [len, 1], [0, 1]]);
    pane([f.at(a + 0.05, y + 0.08, e), f.at(b - 0.05, y + 0.08, e), f.at(b - 0.05, y + h, e), f.at(a + 0.05, y + h, e)], (b - a) * 1.1, f.O);
    f.bar("metal", a + 0.03, b - 0.03, y + h, y + h + 0.06, e - 0.03, e + 0.03, C.rail); f.bar("metal", a + 0.03, b - 0.03, y + 0.06, y + 0.1, e - 0.02, e + 0.02, C.rail, false);
    for (let i = 0, n = Math.max(1, Math.round((b - a) / 1.5)); i <= n; i++) { const u = a + 0.06 + (b - a - 0.12) * i / n; f.bar("metal", u - 0.03, u + 0.03, y, y + h, e - 0.03, e + 0.03, C.rail); }
    for (const [k, u] of [["l", a + 0.05], ["r", b - 0.05]]) if (ends.includes(k)) { pane([f.at(u, y + 0.08, 0), f.at(u, y + 0.08, e), f.at(u, y + h, e), f.at(u, y + h, 0)], dep * 1.1, k === "l" ? f.B : f.A); f.bar("metal", u - 0.025, u + 0.025, y + h, y + h + 0.06, 0, e - 0.03, C.rail, false); }
  }
  /*
   * One upper wall: brick from its foot to the parapet, a stone band, the grey string course and a stone cap.
   */
  let seed = 0;
  function upper(p, q, { cols = [], small = [], door = [], y0 = 0, top = 25.0, from = 2, string = true } = {}) {
    const f = frame(p, q); seed++;
    f.wall("brick", y0, top, [...cols.flatMap(([a, b]) => colHoles(a, b)), ...small.flatMap(([a, b]) => smallHoles(a, b)), ...door.flatMap(([a, b]) => doorHoles(a, b, from))].filter((h) => h[2] > y0), [BAND], brickC(seed));
    // The band and string course stop at the wall's ends where walls meet, so they never cross
    f.bar("stone", 0, f.len, BAND - 0.18, BAND + 0.18, 0, 0.1, C.stone); if (string) { f.bar("stone", 0, f.len, ROOF - 0.1, ROOF + 0.06, 0, 0.12, C.line); f.bar("stone", 0, f.len, ROOF + 0.12, ROOF + 0.24, 0, 0.17, C.line); }
    for (const [a, b] of cols) column(f, a, b); for (const [a, b] of small) smalls(f, a, b); for (const [a, b] of door) doors(f, a, b, from);
    f.bar("stone", 0.02, f.len - 0.02, top - 0.02, top + 0.14, -0.34, 0.1, C.cap);
    quad("brick", [f.at(0, ROOF, -0.3), f.at(f.len, ROOF, -0.3), f.at(f.len, top, -0.3), f.at(0, top, -0.3)], f.O.map((x) => -x), tint(C.tan, 0.85));
    return f;
  }
  const P = (i, j) => [W0[i], W0[j]], HI = 25.5, MID = 24.95;
  const stack = (f, a, b, dep, ends, from = 2) => { for (let n = from; n <= 7; n++) balcony(f, a, b, fl(n) + (n > 6 ? 0.08 : 0), dep, ends); };

  /* ================= toward the expressway: the west front and the corner ================= */
  upper(...P(38, 0), { top: HI }); upper(...P(0, 1), { cols: [[1.25, 3.35]], top: HI });
  upper(...P(1, 2), { small: [[0.62, 1.17], [2.05, 2.6]], top: HI });
  upper(...P(37, 38), { cols: [[1.5, 3.8]], top: HI });
  { // the notch balcony by the second bay, the narrow window and the wide one
    const f = upper(...P(35, 36), { cols: [[0.65, 2.75], [4.3, 5.6]], door: [[6.9, 9.7]] }); stack(f, 6.45, 10.25, 1.35, "l");
    upper(...P(36, 37), { top: HI });
    // the corner balconies at the south end, behind a brick pier, with the parapet carried across them
    const g = upper(...P(33, 34), { door: [[1.2, 5.2]] }); stack(g, 0.62, 6.08, 2.3, ""); upper(...P(34, 35), { small: [[1.5, 1.95]] });
    const c = brickC(90), pier = [[-23.55, 11.38, -21.0, 12.02]]; for (const [x0, z0, x1, z1] of pier) { const e = [[x0, z1], [x0, z0], [x1, z0], [x1, z1]]; for (let i = 0; i < 4; i++) { const w = frame(e[i], e[(i + 1) % 4]); w.wall("brick", 0, 25, [], [BAND], c); w.bar("stone", 0, w.len, BAND - 0.18, BAND + 0.18, 0, 0.1, C.stone); w.bar("stone", 0, w.len, 24.98, 25.14, -0.3, 0.1, C.cap); } }
    const b = frame([-23.55, 11.36], [-23.55, 5.94]); b.bar("brick", 0, b.len, 23.55, 25, -0.4, 0, C.tan); b.bar("stone", 0, b.len, 24.98, 25.14, -0.5, 0.1, C.cap); b.bar("stone", 0, b.len, ROOF - 0.1, ROOF + 0.2, 0, 0.14, C.line);
  }
  { /* the curved corner: wall, one wide curved window group, band, eave and parapet, all with smooth normals */
    const T0 = 0.2, T1 = 0.77, top = 26.3, c = brickC(41), n = 48;
    const strip = (mat, t0, t1, d, y0, y1, cf, uv = null, m = Math.max(2, Math.round((t1 - t0) * n)), inward = false) => { for (let i = 0; i < m; i++) { const a = t0 + (t1 - t0) * i / m, b = t0 + (t1 - t0) * (i + 1) / m, A = corner(a, d), B = corner(b, d), g = inward ? -1 : 1, N = (q) => [q[2] * g, 0, q[3] * g], k = (t, y) => typeof cf === "function" ? cf(t * CT, y, (y0 + y1) / 2) : cf, U = (t) => t * CT / 2.4;
      quad(mat, [[A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]]], [A[2] * g, 0, A[3] * g], [k(a, y0), k(b, y0), k(b, y1), k(a, y1)], uv ? uv(a, b) : [[U(a), y0 / 2.4], [U(b), y0 / 2.4], [U(b), y1 / 2.4], [U(a), y1 / 2.4]], [N(A), N(B), N(B), N(A)]); } };
    const ledge = (t0, t1, d0, d1, y, k, up) => { const m = Math.max(2, Math.round((t1 - t0) * n)); for (let i = 0; i < m; i++) { const a = t0 + (t1 - t0) * i / m, b = t0 + (t1 - t0) * (i + 1) / m, [p, q, s, t] = [corner(a, d0), corner(b, d0), corner(b, d1), corner(a, d1)]; quad("stone", [p, q, s, t].map((v) => [v[0], y, v[1]]), [0, up ? 1 : -1, 0], k); } };
    const ring = (mat, t0, t1, y0, y1, d0, d1, k) => { strip(mat, t0, t1, d1, y0, y1, k); ledge(t0, t1, d0, d1, y1, k, true); ledge(t0, t1, d0, d1, y0, k, false); for (const [t, s] of [[t0, -1], [t1, 1]]) { const A = corner(t, d0), B = corner(t, d1); quad(mat, [[A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]]], [A[3] * -s, 0, A[2] * s].map((v) => -v), k); } };
    const seven = [F7 + 0.3, F7 + 2.35];
    for (const [y0, y1] of [[TERR, BAND], [BAND, top]]) { strip("brick", 0, T0, 0, y0, y1, c); strip("brick", T1, 1, 0, y0, y1, c); }
    for (const [y0, y1] of [[TERR, TALL[0]], [TALL[1], BAND], [BAND, seven[0]], [seven[1], top]]) strip("brick", T0, T1, 0, y0, y1, c);
    const L = 7, span = (i) => [T0 + (T1 - T0) * i / L, T0 + (T1 - T0) * (i + 1) / L];
    const pane = (y0, y1, d, panel) => { const bl = r() < 0.4 ? 3 : 0; for (let i = 0; i < L; i++) { const [a, b] = span(i), k = (panel ? i % 4 : r() < 0.3 ? 1 : bl) / 4, v = panel ? [0.003, 0.341] : [0.345, 0.997]; strip("window", a, b, d, y0, y1, [1, 1, 1], (p, q) => { const x = (t) => k + 0.004 + 0.242 * (t - a) / (b - a); return [[x(p), v[0]], [x(q), v[0]], [x(q), v[1]], [x(p), v[1]]]; }, 3); } };
    for (let m = 2; m <= 6; m++) { pane(fl(m) + 0.35, fl(m) + 2.45, -0.12, false); if (m < 6) pane(fl(m) + 2.45, fl(m + 1) + 0.35, -0.1, true); } pane(...seven, -0.12, false);
    for (const [y0, y1] of [TALL, seven]) { ledge(T0, T1, -0.13, 0, y0, C.stone, true); ledge(T0, T1, -0.13, 0, y1, C.stone, false); for (const t of [T0, T1]) { const A = corner(t, -0.13), B = corner(t, 0), s = t === T0 ? 1 : -1; quad("stone", [[A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]]], [-A[3] * s, 0, A[2] * s], C.stone); } }
    // two broad mullions in the group, as in the photo
    for (const [y0, y1] of [TALL, seven]) for (const i of [2, 5]) { const t = T0 + (T1 - T0) * i / L; strip("stone", t - 0.012, t + 0.012, -0.04, y0, y1, C.stone, null, 2); }
    const s = 0.035; ring("stone", T0 - s, T0, TALL[0] - 0.24, TALL[1] + 0.24, 0, 0.07, C.stone); ring("stone", T1, T1 + s, TALL[0] - 0.24, TALL[1] + 0.24, 0, 0.07, C.stone); ring("stone", T0, T1, TALL[1], TALL[1] + 0.24, 0, 0.07, C.stone); ring("stone", T0, T1, TALL[0] - 0.24, TALL[0], 0, 0.1, C.stone);
    ring("stone", T0 - 0.02, T1 + 0.02, seven[1], seven[1] + 0.3, 0, 0.09, C.stone); ring("stone", T0 - 0.01, T1 + 0.01, seven[0] - 0.14, seven[0], 0, 0.08, C.stone); ring("stone", 0, 1, BAND - 0.18, BAND + 0.18, 0, 0.1, C.stone);
    ring("stone", 0, 1, top - 0.02, top + 0.16, -0.34, 0.1, C.cap); ring("stone", 0, 1, top - 0.72, top - 0.62, 0, 0.06, C.stone); strip("brick", 0, 1, -0.3, ROOF, top, tint(C.tan, 0.85), null, undefined, true);
  }

  /* ================= Fulton Market St: bays, balconies between them, and the long middle wall ================= */
  const inBay = { top: 24.95 };
  upper(...P(3, 4), inBay); { const f = upper(...P(4, 5), { door: [[0.45, 2.65]], ...inBay }); stack(f, 0.03, 3.07, 1.75, ""); } upper(...P(5, 6), inBay);
  upper(...P(6, 7), { cols: [[1.0, 3.1]], top: HI }); upper(...P(7, 8), inBay);
  { const f = upper(...P(8, 9), { door: [[0.4, 2.12]], ...inBay }); stack(f, 0.03, 2.49, 1.7, ""); } upper(...P(9, 10), inBay);
  upper(...P(10, 11), { cols: [[1.1, 4.33]], top: HI }); upper(...P(11, 12), { small: [[1.3, 1.75]], ...inBay });
  { const f = upper(...P(12, 13), { cols: [[4.3, 5.7], [7.3, 9.5], [11.1, 12.5]], door: [[0.7, 3.2], [13.6, 16.1]] }); stack(f, 0.03, 3.55, 1.8, "r", 3); stack(f, 13.25, 16.79, 1.8, "l", 3); }
  upper(...P(13, 14), { small: [[1.5, 1.95]], ...inBay }); upper(...P(14, 15), { cols: [[0.95, 2.98]], top: HI }); upper(...P(15, 16), inBay);
  { const f = upper(...P(16, 17), { door: [[0.7, 3.93]], ...inBay }); stack(f, 0.03, 4.6, 1.6, ""); } upper(...P(17, 18), inBay);
  upper(...P(18, 19), { cols: [[0.8, 2.75]], top: HI }); upper(...P(19, 20), { small: [[1.6, 2.05], [2.9, 3.35]], ...inBay });
  { const f = upper(...P(20, 21), { cols: [[4.7, 6.7]], door: [[0.6, 3.4]] }); stack(f, 0.03, 3.8, 1.9, "r", 3); }
  // The deep eave: round the corner and over the first bays, and again over the two bays at the east end (assumed)
  const eave = (outer, inside) => { const y0 = 24.31, y1 = 24.5; prism("metal", [...outer, ...inside], y0, y1, C.line); flat("metal", [...outer, ...inside], y0, tint(C.line, 0.72), false); };
  const outer = [...Array.from({ length: CURVE + 1 }, (_, i) => corner(i / CURVE, 1.05).slice(0, 2)), [-3.4, -19.55], [-3.4, -16.1]];
  eave(outer, [...W0.slice(4, 13).reverse(), ...Array.from({ length: CURVE + 1 }, (_, i) => corner(1 - i / CURVE, 0.02).slice(0, 2))].map(([x, z]) => [x, z]));
  eave([[12.1, -16.1], [12.1, -20.4], [25.5, -20.3], [25.5, -14.55]], W0.slice(13, 21).reverse());
  for (let i = 0; i < 9; i++) { const [x, z, a, b] = corner(0.06 + i * 0.11, 0.05), p = [x + a * 0.8, z + b * 0.8], t = [-b * 0.07, a * 0.07], pts = [[x + t[0], z + t[1]], [p[0] + t[0], p[1] + t[1]], [p[0] - t[0], p[1] - t[1]], [x - t[0], z - t[1]]]; prism("metal", pts, 24.02, 24.3, tint(C.line, 0.6), null); flat("metal", pts, 24.02, tint(C.line, 0.5), false); }
  for (const [x0, x1, z] of [[-15.95, -12.1, -18.7], [-9.3, -4.2, -19.17], [12.95, 16.6, -19.4], [21.5, 24.75, -19.17]]) for (let i = 0, n = Math.round((x1 - x0) / 0.85); i <= n; i++) { const x = x0 + 0.1 + (x1 - x0 - 0.2) * i / n; box("metal", x - 0.07, x + 0.07, 24.02, 24.3, z - 0.55, z - 0.01, tint(C.line, 0.6), "tsb"); quad("metal", [[x - 0.07, 24.02, z - 0.55], [x + 0.07, 24.02, z - 0.55], [x + 0.07, 24.02, z], [x - 0.07, 24.02, z]], [0, -1, 0], tint(C.line, 0.5)); }

  /* ================= east party wall and the south side (assumed, from the outline and the aerial) ================= */
  { const f = frame(W0[21], W0[22]); f.wall("brick", 0, MID, [], [], () => tint(C.tan, 0.82)); f.bar("stone", 0, f.len, MID - 0.02, MID + 0.14, -0.34, 0.06, C.cap); quad("brick", [f.at(0, ROOF, -0.3), f.at(f.len, ROOF, -0.3), f.at(f.len, MID, -0.3), f.at(0, MID, -0.3)], f.B, tint(C.tan, 0.85), null); }
  const S = { y0: TERR, string: false };
  { const f = upper(...P(22, 23), { ...S, cols: [[0.9, 2.4]], door: [[3.6, 6.4]] }); stack(f, 3.3, 7.1, 1.7, "l", 3); }
  upper(...P(23, 24), S); upper(...P(24, 25), { ...S, cols: [[0.8, 2.85]] }); upper(...P(25, 26), S); { const f = upper(...P(26, 27), { ...S, door: [[0.8, 4.5]] }); stack(f, 0.03, 5.27, 1.9, "", 3); } upper(...P(27, 28), S); upper(...P(28, 29), { ...S, cols: [[0.85, 2.85]] }); upper(...P(29, 30), S);
  { const f = upper(...P(30, 31), { ...S, cols: [[4.3, 5.7], [7.3, 9.5], [11.1, 12.5]], door: [[0.7, 3.2], [13.6, 16.1]] }); stack(f, 0.03, 3.55, 1.8, "r", 3); stack(f, 13.25, 16.7, 1.8, "l", 3); }
  upper(...P(31, 32), { ...S, cols: [[2.2, 4.2], [6.2, 7.6]] }); upper(...P(32, 33), { string: false, cols: [[1.3, 3.3], [5.0, 7.0], [10.3, 12.3], [14.0, 16.0]] });

  /* ================= the ground floor ================= */
  { // shops on Fulton Market, their brick front carried up as the garden wall
    const top = 5.15, NL = G.length; let u = 0;
    for (let i = 0; i < NL - 1; i++) {
      const long = i === NL - 2, f = frame(G[i], G[i + 1]), c0 = brickC(60), c = (a, y, m) => c0(a + u, y, m), bays = [];
      if (long) { const n = 11, w = f.len / n; for (let k = 0; k < n; k++) bays.push([k * w + 0.55, (k + 1) * w - 0.55]); }
      f.wall("brick", 0, top, bays.map(([a, b]) => [a, b, 0.35, 3.05, 0.22]), [], c);
      for (const [a, b] of bays) { lights(f, a, b, 0.35, 3.05, -0.2, false, 1.15); f.bar("stone", a - 0.2, b + 0.2, 3.05, 3.38, 0, 0.07, C.stone); }
      if (!long && i > 1 && i < NL - 3) { f.face("window", 0, f.len, 0.35, 3.05, 0.02, [1, 1, 1], [[(i % 3) / 4 + 0.004, 0.345], [(i % 3) / 4 + 0.246, 0.345], [(i % 3) / 4 + 0.246, 0.997], [(i % 3) / 4 + 0.004, 0.997]]); f.bar("stone", 0, f.len, 3.05, 3.38, 0, 0.07, C.stone, false); }
      f.bar("stone", 0, f.len, 0, 0.35, 0, 0.05, tint(C.stone, 0.86), i === 0 || long); f.bar("stone", 0, f.len, 4.25, 4.45, 0, 0.1, C.stone, i === 0 || long); f.bar("stone", 0, f.len, top - 0.02, top + 0.12, -0.36, 0.08, C.cap, i === 0 || long);
      quad("brick", [f.at(0, TERR, -0.3), f.at(f.len, TERR, -0.3), f.at(f.len, top, -0.3), f.at(0, top, -0.3)], f.O.map((x) => -x), tint(C.red, 0.8)); u += f.len;
    }
    const e = frame([32.2, -23.2], [32.4, -14.45]); e.wall("brick", 0, top, [], [], brickC(61)); quad("brick", [e.at(0, TERR, -0.05), e.at(e.len, TERR, -0.05), e.at(e.len, top, -0.05), e.at(0, top, -0.05)], e.B, tint(C.red, 0.8));
    const w = frame([-28.1, -13.32], [-29.5, -13.3]); w.wall("brick", 0, top, [], [], brickC(62));
    // the terrace floor, dark decking, and the long planter behind the wall
    flat("matte", [...G, [32.4, -14.45], ...W0.slice(4, 21).reverse(), ...Array.from({ length: CURVE + 1 }, (_, i) => corner(1 - i / CURVE).slice(0, 2)), [-28.1, -13.3]], TERR, C.deck);
    const inset = (d) => [...Array.from({ length: 17 }, (_, i) => { const a = i / 16 * Math.PI / 2; return [-24.3 - (5.2 - d) * Math.cos(a), -18.35 - (5.2 - d) * Math.sin(a)]; }), [32.2, -23.2 + d]], o = inset(0.32), v = inset(2.35);
    prism("stone", [...o, ...v.reverse()], TERR, 4.95, tint(C.stone, 0.8), "matte", C.soil);
    // low fences between the terraces, a few tables
    for (const x of [-14.6, -6.8, 4.2, 14.7, 23.1]) box("metal", x - 0.03, x + 0.03, TERR, TERR + 1.7, -20.85, -19.6, C.dark);
    for (const [x, z] of [[-1.5, -18.6], [2.0, -18.5], [7.4, -18.6], [10.8, -18.5], [28, -17.5]]) { cyl("metal", x, z, 0.45, TERR + 0.68, TERR + 0.73, C.white, 12); cyl("metal", x, z, 0.04, TERR, TERR + 0.68, C.dark, 6, false); for (const s of [-0.8, 0.8]) box("metal", x + s - 0.22, x + s + 0.22, TERR, TERR + 0.45, z - 0.22, z + 0.22, C.dark); }
  }
  { // the low garage part along the south lot line, with terraces on its roof
    const L = [[33.05, 2.4], [33.2, 18.85], [-15.7, 19.1], [-15.7, 12]], c = brickC(70), f = frame(L[1], L[2]), w = frame(L[2], L[3]), e = frame([32.78, 2.4], L[1]);
    f.wall("brick", 0, 4.6, [], [], c); w.wall("brick", 0, 4.6, [[1.4, 6.2, 0.02, 2.9, 0.3]], [], c); w.face("panel", 1.4, 6.2, 0.02, 2.9, -0.28, C.white); e.wall("brick", 0, 4.6, [], [], c);
    for (const k of [f, w, e]) { k.bar("stone", 0, k.len, 4.58, 4.72, -0.3, 0.06, C.cap); quad("brick", [k.at(0, TERR, -0.25), k.at(k.len, TERR, -0.25), k.at(k.len, 4.6, -0.25), k.at(0, 4.6, -0.25)], k.O.map((x) => -x), tint(C.red, 0.8)); }
    flat("gravel", [[-3.75, 9.6], [33.1, 9.3], L[1], L[2], L[3], [-3.75, 12]], TERR, C.roof);
    flat("matte", [[-3.75, 2.45], [13, 2.45], [13, 5.75], [16.7, 5.75], [16.7, 3.6], [22, 3.6], [22, 5.75], [25.65, 5.75], [25.65, 2.4], [32.78, 2.4], [33.1, 9.3], [-3.75, 9.6]], TERR, C.deck);
    box("metal", -3.7, 33.0, TERR, TERR + 1.5, 9.42, 9.48, tint(C.deck, 0.75)); for (const x of [4.6, 14.9, 24]) box("metal", x - 0.03, x + 0.03, TERR, TERR + 1.6, 5.8, 9.42, tint(C.deck, 0.75));
    for (const [x, z] of [[0, 6.2], [8.4, 6.4], [19.3, 7.2], [29, 6.4]]) { cyl("metal", x, z, 0.45, TERR + 0.68, TERR + 0.73, C.white, 12); for (const s of [-0.8, 0.8]) box("metal", x + s - 0.22, x + s + 0.22, TERR, TERR + 0.45, z - 0.22, z + 0.22, C.dark); }
  }
  { // the west front's foot: a stone base and louvred garage openings (assumed: trees hide it)
    for (const [a, b] of [P(0, 1), P(37, 38), P(35, 36)]) { const f = frame(a, b); f.bar("stone", 0, f.len, 0, 0.7, 0, 0.09, tint(C.stone, 0.86)); f.bar("stone", 0, f.len, 4.25, 4.45, 0, 0.1, C.stone); }
    for (const [a, b, u, v] of [[...P(0, 1), 1.25, 3.35], [...P(37, 38), 1.5, 3.8], [...P(35, 36), 0.65, 2.75], [...P(35, 36), 4.0, 5.9]]) { const f = frame(a, b); f.bar("stone", u - 0.15, v + 0.15, 1.2, 3.25, 0, 0.06, C.stone); f.face("panel", u, v, 1.35, 3.1, 0.08, tint(C.line, 0.75)); }
  }

  /* ================= the roof ================= */
  flat("gravel", OUTLINE, ROOF, C.roof); flat("gravel", [[-23.55, 12], [-21.02, 12], [-21.02, 5.9], [-23.55, 5.9]], ROOF - 0.5, C.roof, false);
  if (rooftop) {
    // stair and elevator house: pale tan panels, two louvres toward the west and the north
    const x0 = -16.27, x1 = -10.3, z0 = -5.1, z1 = 0.55, top = 29.6, p = col("#c9ab8c");
    box("panel2", x0, x1, ROOF, top, z0, z1, p, "tb"); flat("matte", [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], top - 0.25, C.white); for (const [a, b, c, d] of [[x0 - 0.08, x0 + 0.2, z0 - 0.08, z1 + 0.08], [x1 - 0.2, x1 + 0.08, z0 - 0.08, z1 + 0.08], [x0 + 0.2, x1 - 0.2, z0 - 0.08, z0 + 0.2], [x0 + 0.2, x1 - 0.2, z1 - 0.2, z1 + 0.08]]) box("stone", a, b, top - 0.12, top + 0.1, c, d, tint(p, 0.92), "");
    const W = frame([x0, z1], [x0, z0]), N = frame([x0, z0], [x1, z0]); for (const f of [W, N]) for (const u of [0.75, 3.15]) { f.bar("panel2", u - 0.08, u + 1.88, 27.1, 28.9, 0, 0.05, tint(p, 0.85)); f.face("panel", u, u + 1.8, 27.2, 28.8, 0.07, tint(C.dark, 1.5)); }
    N.face("matte", 2.55, 2.55 + 0.45, ROOF, ROOF + 2.1, 0.03, tint(p, 0.7));
    // the large unit, its duct, and the condensers in their clusters, where the aerial shows them
    box("metal", -5.0, -1.6, ROOF, ROOF + 1.6, -9.6, -7.5, C.white); box("metal", -1.6, 2.4, ROOF + 0.25, ROOF + 0.85, -9.0, -8.3, C.unit); box("metal", -0.7, -0.1, ROOF + 0.3, ROOF + 0.95, -14.6, -9.0, C.unit);
    const pairs = [[-11.6, -11.6, 3, 2], [-6.2, -13.0, 4, 2], [-17.6, 3.0, 2, 3], [-17.9, -4.4, 1, 4], [-16.9, 5.0, 1, 3], [-9.2, 3.4, 2, 4], [-12.6, 6.4, 1, 1], [-8.4, -4.6, 3, 2], [-4.9, -3.6, 1, 2], [0.8, -11.2, 3, 2], [7.9, -11.1, 2, 3], [0.9, -5.2, 3, 3], [7.8, -5.0, 2, 3], [14.0, -8.8, 1, 3], [16.0, -13.7, 2, 3], [16.0, -3.0, 2, 3], [24.4, -8.9, 2, 2], [28.0, -11.3, 3, 2], [27.1, -7.6, 3, 1], [31.0, -5.6, 1, 4]];
    for (const [x, z, nx, nz] of pairs) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { if (r() < 0.12) continue; const a = x + i * 0.98, b = z + j * 0.98; box("metal", a, a + 0.76, ROOF + 0.12, ROOF + 0.95, b, b + 0.76, tint(C.unit, 0.86 + r() * 0.2)); cyl("matte", a + 0.38, b + 0.38, 0.29, ROOF + 0.95, ROOF + 0.98, C.dark, 10); }
    for (let i = 0; i < 16; i++) { const x = -14 + r() * 44, z = -13 + r() * 13; if (x < -9 && z > -7) continue; cyl("metal", x, z, 0.09, ROOF, ROOF + 0.6, C.unit, 6); }
  }

  /* ================= planting and paving inside the lot ================= */
  if (landscape) {
    const y = 4.95; for (let x = -23; x < 31.5; x += 1.15) shrub(x + r() * 0.5, y - 0.05, -22.0 + r() * 0.5, 0.34 + r() * 0.22); for (let i = 1; i < 8; i++) { const a = i / 8 * Math.PI / 2; shrub(-24.3 - 3.9 * Math.cos(a), y - 0.05, -18.35 - 3.9 * Math.sin(a), 0.4 + r() * 0.2); }
    // paving to the lot line on Fulton Market, a planted strip on the west, the paved drive at the south-west
    const X = (z) => -27.2 - (z + 0.42) * 0.2235;   // the west lot line
    prism("matte", [[-32.5, -24.6], [32.1, -24.75], [32.1, -23.28], ...G.slice(1, -1).reverse().map(([a, b]) => [a - (a < -24.31 ? 0.07 : 0), b - 0.07]), [-29.6, -13.36], [X(-13.36), -13.36]], 0, 0.06, C.walk);
    prism("matte", [[X(-13.2) + 0.03, -13.2], [-28.2, -13.2], [-28.2, -8.65], [-27.16, -8.65], [-27.16, -4.25], [-25.06, -4.25], [-25.06, 5.95], [X(5.95) + 0.03, 5.95]], 0, 0.1, C.soil);
    for (let z = -12.6; z < 5.6; z += 0.8) { const a = X(z) + 0.45, b = (z < -8.7 ? -28.6 : z < -4.4 ? -27.55 : -25.5); if (b > a) for (let x = a; x < b + 0.3; x += 0.85) shrub(x, 0.05, z + r() * 0.3, 0.32 + r() * 0.2); }
    prism("matte", [[X(6.0) + 0.03, 6.0], [-23.6, 6.0], [-23.6, 12.1], [-15.8, 12.1], [-15.8, 19.1], [X(19.1) + 0.03, 19.1]], 0, 0.05, tint(C.walk, 0.96));
  }
  function shrub(x, y, z, rad) {
    const c = tint(mix(C.leafA, C.leafB, r()), 0.85 + r() * 0.3), sd = r() * 9, nA = 7, nB = 4;
    const pt = (i, j) => { const a = i / nA * TAU, b = -Math.PI / 2 + j / nB * Math.PI, w = rad * (1 + 0.16 * Math.sin((i % nA) * 1.9 + sd + j * 1.7)); return [x + w * Math.cos(b) * Math.cos(a), y + rad * 0.6 + w * 0.85 * Math.sin(b), z + w * Math.cos(b) * Math.sin(a)]; };
    const nrm = (p) => { const d = [p[0] - x, (p[1] - y - rad * 0.6) / 0.72, p[2] - z], l = Math.hypot(...d) || 1; return d.map((v) => v / l); };
    for (let i = 0; i < nA; i++) for (let j = 1; j < nB; j++) { const q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], a = (i + 0.5) / nA * TAU, b = -Math.PI / 2 + (j + 0.5) / nB * Math.PI; quad("matte", q, [Math.cos(b) * Math.cos(a), Math.sin(b), Math.cos(b) * Math.sin(a)], q.map((p) => tint(c, 0.8 + 0.3 * (p[1] - y) / (2 * rad))), null, q.map(nrm)); }
  }

  /* ---- one mesh per material ---- */
  let triangles = 0, materials = 0;
  for (const [k, b] of Object.entries(BUF)) {
    if (!b.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); if (MAT[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, MAT[k]); m.name = k; m.castShadow = k !== "rail"; m.receiveShadow = true; inner.add(m);
    triangles += b.i.length / 3; materials++;
  }
  const group = new THREE.Group(); group.name = "fulton-651-665-w";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials };
  return group;
}

const ring = (pts, origin) => { const [ox, oz] = shift(origin); return pts.map(([x, z]) => [x + ox, z + oz]); };
// The lot, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function fulton651Site(origin = FULTON_651_CENTRE) {
  return ring([[-32.55, -24.63], [32.2, -24.8], [33.2, 19.0], [-22.8, 19.3]], origin);
}
// The building as one flat closed ring [x, z, x, z, ...] of local metres round origin, so the map can hide its own copy
export function fulton651BuildingFootprints(origin = FULTON_651_CENTRE) {
  const pts = [[-28.1, -8.77], [-28.1, -13.3], ...G, [32.2, -23.2], [33.2, 18.85], [-15.7, 19.1], [-15.7, 12], [-23.55, 12], [-23.55, 5.9], [-24.95, 5.9], [-24.95, -4.37], [-27.05, -4.37], [-27.05, -8.77]];
  return [ring([...pts, pts[0]], origin).flat()];
}
