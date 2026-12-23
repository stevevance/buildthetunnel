// Minnekirken, the Norwegian Lutheran Memorial Church, 2614 N Kedzie Blvd, Chicago (1912), and the Paseo Prairie Garden beside
// it. For Chicago Cityscape's Development Map; both stand on pavement drawn by logan-square, next to la-placita's station entrance.
//   Measured (2022 LiDAR, OpenStreetMap way 163897282): 12.4 x 27.6 m, eaves 9.3 m, ridge 16.0 m, top of the cross 33.1 m.
//   From photos: the front, from C. Highsmith's (public domain), P. Capper's and K. Emery's; the roof, side and garden from the
//     user's drone photo of April 2020. Garden outline: OpenStreetMap way 150435195; its trees: 2022 LiDAR.
//   Assumed: the side windows and buttresses, the back wall, the plants' kinds. The name over the door is left out.
import { shift, rings, seeded, arc, beside, smooth, lancet, loganSquareKit } from "../_lib/logan-square-kit.js";
export const MINNEKIRKEN_CENTRE = [-87.70793, 41.92890];
export const MINNEKIRKEN_BBOX = [-87.70846, 41.92870, -87.70762, 41.92916];
const CHURCH = [[-37.1, -87.1], [-37.1, -82.5], [-34.2, -82.4], [-34.3, -74.8], [-6.7, -74.4], [-6.5, -86.7]];
const GARDEN = smooth([[16.3, -39.6], [9.4, -45.6], [3.9, -52.8], [3.8, -62], [4.6, -66.6], [10, -67.3], [25, -67.2], [29.2, -64.8], [30.4, -60], [30.3, -51.2], [27.4, -46.6], [21, -41.6]], 2, true);
export function minnekirkenSite(origin = MINNEKIRKEN_CENTRE) { return rings([CHURCH, GARDEN], origin); }
export function minnekirkenBuildingFootprints(origin = MINNEKIRKEN_CENTRE) { return rings([CHURCH], origin); }

export function buildMinnekirken({ THREE, origin = MINNEKIRKEN_CENTRE, trees = true } = {}) {
  const root = new THREE.Group(); root.name = "minnekirken"; const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const K = loganSquareKit(THREE, root), { M, quad, tri, box, prism, panel, tube, flat, lathe, sides } = K, C = .17, bw = (q) => [(q[0] + q[1]) / 2.2, q[2] / 2.2], W = 12.4, X = 6.2;
  // local axes: along the front from its south corner (left, seen from the street), into the church, up from the walk
  K.at(-6.6, -86.85, 90, .1, () => {
    // ---------- nave ----------
    const L = 27.6, EAVE = 9.3, RIDGE = 15.95, s = (RIDGE - EAVE) / X, th = .16, o = .3;
    sides(M.tanbrick, [[.15, .5], [W - .15, .5], [W - .15, L], [.15, L]], 0, EAVE, 2.2);
    panel(M.redbrick, [[.15, 0], [W - .15, 0], [W - .15, EAVE + 1.2], [8.9, 14], [3.5, 14], [.15, EAVE + 1.2]], .3, .47, bw);
    tri(M.tanbrick, [W - .15, L, EAVE], [.15, L, EAVE], [X, L, RIDGE - .1], bw);
    const z0 = EAVE - o * s, suv = (q) => [q[1] / 5, Math.hypot(q[0] - X, q[2] - RIDGE) / 5]; quad(M.slate, [-o + .15, L + .2, z0], [-o + .15, .5, z0], [X, .5, RIDGE], [X, L + .2, RIDGE], suv); quad(M.slate, [W + o - .15, .5, z0], [W + o - .15, L + .2, z0], [X, L + .2, RIDGE], [X, .5, RIDGE], suv);
    for (const g of [-1, 1]) { const a = [X + g * (X + .15), .5, z0], b = [X + g * (X + .15), L + .2, z0], d = (q) => [q[0], q[1], q[2] - th]; quad(M.copper, ...(g < 0 ? [b, a, d(a), d(b)].reverse() : [a, b, d(b), d(a)].reverse())); const e = [X, L + .2, RIDGE]; quad(M.stone, ...(g < 0 ? [b, d(b), d(e), e] : [e, d(e), d(b), b])); }
    tube(M.copper, [X, .5, RIDGE + .02], [X, L + .2, RIDGE + .02], .09, .09, 6);
    for (const y of [9.5, 17.5]) { box(M.steel, X - .35, y - .35, RIDGE - .4, X + .35, y + .35, RIDGE + .35); lathe(M.steel, [[.3, RIDGE + .35], [.3, RIDGE + .75], [.55, RIDGE + .8], [.55, RIDGE + 1.05], [.1, RIDGE + 1.5], [.02, RIDGE + 1.8]], 12, X, y); }
    // the sides: buttresses with stone caps and pointed windows between them
    for (const g of [0, 1]) for (let i = 0; i < 7; i++) { const y = 3.4 + i * 3.9, x = g ? W - .15 : .15, f = g ? 1 : -1, y1 = Math.min(y + 1.95, L - .8); box(M.tanbrick, Math.min(x, x + f * .55), y - .3, 0, Math.max(x, x + f * .55), y + .3, 6.4, 2.2); quad(M.stone, ...(g ? [[x + .58, y - .34, 6.35], [x + .58, y + .34, 6.35], [x, y + .34, 7.2], [x, y - .34, 7.2]] : [[x - .58, y + .34, 6.35], [x - .58, y - .34, 6.35], [x, y - .34, 7.2], [x, y + .34, 7.2]]));
      if (i < 6) for (const [m, w, h, d, z] of [[M.stone, 1.15, 4.5, .04, 2.9], [M.pane, .85, 4.15, .08, 3.05]]) { const r = lancet(0, z, w, h).map(([q, u]) => [x + f * d, y1 - f * q * -1, u]); for (let k = 1; k + 1 < r.length; k++) tri(m, ...(g ? [r[0], r[k], r[k + 1]] : [r[0], r[k + 1], r[k]].map((c) => [c[0], 2 * y1 - c[1], c[2]]).reverse().reverse())); } }
    // the low room at the back, on the south side
    box(M.tanbrick, -.2, L, 0, 4.4, 30.4, 3.7, 2.2); box(M.stone, -.3, L, 3.7, 4.5, 30.5, 3.85);

    // ---------- the front: two gabled wings, the porch, and the tower ----------
    const win = (x, z, w, h, y, f = .13) => { panel(M.stone, lancet(x, z - f, w + 2 * f, h + 2.4 * f), y - .07, y + .02); panel(M.pane, lancet(x, z, w, h), y - .1, y); if (w > .7) tube(M.stone, [x, y - .12, z], [x, y - .12, z + h * .8], .04, .04, 4); };
    const hood = (x, z, w, y) => { lathe(M.stone, [[0, z + .72], [.09, z + .8], [.04, z + .9], [.12, z + 1], [0, z + 1.2]], 6, x, y - .12); };
    // stone copings along a gable, from its foot to its point and down
    const coping = (m, pts, y0, y1, w) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / d * w, (b[0] - a[0]) / d * w]; panel(m, [[a[0], a[1]], [b[0], b[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]], y0, y1); } };
    const finial = (x, y, z, m = M.stone, k = 1) => lathe(m, [[.13 * k, z], [.07 * k, z + .25 * k], [.05 * k, z + .4 * k], [.17 * k, z + .52 * k], [.05 * k, z + .64 * k], [.12 * k, z + .78 * k], [.02 * k, z + 1.05 * k]], 7, x, y);
    for (const side of [0, 1]) { const m = (x) => side ? W - x : x, P = (r) => r.map(([x, z]) => [m(x), z]), up = (r) => side ? r.reverse() : r;
      panel(M.redbrick, P([[0, 0], [3.4, 0], [3.4, 10.8], [1.95, 13.5], [.45, 10.8], [0, 10.8]]), -.05, .55, bw); coping(M.stone, up(P([[.3, 10.65], [1.95, 13.62], [3.5, 10.7]])), -.17, .5, .22); finial(m(1.95), .1, 13.75); finial(m(.12), .15, 10.95, M.stone, .8); box(M.stone, Math.min(m(-.08), m(.5)), -.15, 10.75, Math.max(m(-.08), m(.5)), .5, 10.95);
      box(M.redbrick, Math.min(m(0), m(.42)), -.32, 0, Math.max(m(0), m(.42)), .1, 8.2, 2.2); box(M.stone, Math.min(m(-.03), m(.45)), -.36, 7.7, Math.max(m(-.03), m(.45)), .1, 8.25); box(M.stone, Math.min(m(-.1), m(.6)), -.42, 0, Math.max(m(-.1), m(.6)), .1, .85);
      for (const x of [1.32, 2.5]) { win(m(x), 3, .56, 3.9, -.05); hood(m(x), 6.75, .74, -.05); win(m(x), .5, .66, 1.15, -.05, .16); hood(m(x), 1.75, .7, -.05); } win(m(1.95), 8.2, .56, 1.7, -.05); hood(m(1.95), 9.75, .74, -.05); box(M.stone, Math.min(m(.4), m(3.35)), -.1, 2.62, Math.max(m(.4), m(3.35)), 0, 2.76);
      // brick corbels stepping up under the coping, each with a stone foot
      for (const [x, z] of [[.5, 9.6], [.95, 10.5], [1.4, 11.3], [1.95, 11.9], [2.5, 11.3], [2.95, 10.5]]) { box(M.redbrick, m(x) - .09, -.14, z, m(x) + .09, 0, z + .8, 2.2); box(M.stone, m(x) - .12, -.17, z - .14, m(x) + .12, 0, z); }
      // the porch's outer piers, stepping back in stone scrolls
      box(M.redbrick, Math.min(m(3.25), m(4.15)), -.75, 0, Math.max(m(3.25), m(4.15)), .3, 9.2, 2.2); box(M.stone, Math.min(m(3.15), m(4.25)), -.85, 0, Math.max(m(3.15), m(4.25)), .3, .95); panel(M.stone, up(P([[3.2, 9.2], [4.2, 9.2], [4.2, 10.3], [3.9, 11.4], [3.25, 11.1]])), -.6, .3); }
    // porch: a deep pointed doorway in stone
    panel(M.redbrick, [[4.1, 0], [8.3, 0], [8.3, 8.9], [4.1, 8.9]], -.6, .3, bw); box(M.stone, 4, -.78, 8.75, 8.4, .1, 9.05); for (let i = 0; i < 8; i++) box(M.stone, 4.25 + i * .53, -.7, 8.5, 4.43 + i * .53, -.55, 8.75);
    panel(M.stone, lancet(X, 0, 4.1, 7, 9), -.86, -.5); panel(M.granite, lancet(X, 0, 3.3, 6.2, 9), -.9, -.5); panel(M.stone, lancet(X, 0, 2.75, 5.7, 9), -.94, -.5); panel(M.pane, lancet(X, 3.35, 1.95, 2.35, 8), -.98, -.5); for (const x of [-.45, 0, .45]) tube(M.stone, [X + x, -1, 3.35], [X + x, -1, x ? 4.7 : 5.5], .035, .035, 4); box(M.stone, X - 1.25, -1, 3, X + 1.25, -.5, 3.3);
    box(M.wood, X - .98, -.98, .2, X + .98, -.6, 2.9); box(M.shade, X - .015, -1.01, .2, X + .015, -.6, 2.9); for (const g of [-1, 1]) { for (const z of [.6, 1.5, 2.4]) box(M.black, X + g * .5 - .4, -1.03, z, X + g * .5 + .4, -.6, z + .05); for (const q of [1.2, 1.5, 1.8]) tube(M.stone, [X + g * q, -.95, .2], [X + g * q, -.95, 3], .07, .07, 7); }
    box(M.rim, X - 1.9, -1.5, 0, X + 1.9, -.4, .16); finial(X, -.7, 7.1, M.stone, 1.4);
    // tower: brick shaft with a traceried window, a gable on each face, corner turrets
    const T = 2.5, TY = 2.35, z1 = 17; sides(M.redbrick, [[X - T, TY - T], [X + T, TY - T], [X + T, TY + T], [X - T, TY + T]], 8.8, z1, 2.2);
    { const y = TY - T, a = arc(X, 10.2, 1.75, 0, 180, 12, 1.75), f = arc(X, 10.2, 1.5, 0, 180, 12, 1.5); panel(M.stone, [[X - 1.75, 9.1], [X + 1.75, 9.1], ...a], y - .1, y); panel(M.pane, [[X - 1.5, 9.25], [X + 1.5, 9.25], ...f], y - .13, y); for (const x of [-.78, 0, .78]) tube(M.stone, [X + x, y - .15, 9.25], [X + x, y - .15, x ? 11.1 : 11.6], .05, .05, 4); for (const x of [-.4, .4]) { const c = arc(X + x, 10.9, .36, 0, 360, 10); c.slice(1).forEach((q, i) => tube(M.stone, [c[i][0], y - .15, c[i][1]], [q[0], y - .15, q[1]], .04, .04, 4)); } finial(X, y - .1, 12.1, M.stone, 1.1);
      panel(M.stone, lancet(X, 14, .95, 2.75), y - .1, y); panel(M.shade, lancet(X, 14.15, .68, 2.4), y - .13, y); for (let i = 0; i < 7; i++) box(M.stone, X - .33, y - .17, 14.25 + i * .28, X + .33, y - .1, 14.33 + i * .28); finial(X, y - .1, 17, M.stone, 1);
      for (const g of [-1, 1]) for (const [x, z] of [[.62, 16.4], [1.02, 15.5], [1.42, 14.6], [1.82, 13.7]]) { box(M.redbrick, X + g * x - .08, y - .1, z, X + g * x + .08, y, z + 1.1, 2.2); box(M.stone, X + g * x - .12, y - .13, z - .15, X + g * x + .12, y, z); } }
    // each face's gable in turn, turned about the tower's middle
    const turn = (k, f) => { const c = [[1, 0], [0, 1], [-1, 0], [0, -1]][k]; return f((x, y, z) => [X + x * c[0] - y * c[1], TY + x * c[1] + y * c[0], z]); };
    for (let k = 0; k < 4; k++) turn(k, (p) => { const y = -T; tri(M.redbrick, p(-T, y, z1), p(T, y, z1), p(0, y, 20.6), (q) => [(q[0] + q[1]) / 2.2, q[2] / 2.2]);
      for (const g of [-1, 1]) { const a = [g * (T + .12), z1 - .25], b = [0, 20.8], e = [g * T * .3, z1 - .25]; const f = (q, d) => p(q[0], y - .16 + d, q[1]), A = [a[0], a[1] - .3], B = [b[0], b[1] - .34]; quad(M.copper, ...(g > 0 ? [f(A, 0), f(a, 0), f(b, 0), f(B, 0)] : [f(B, 0), f(b, 0), f(a, 0), f(A, 0)])); quad(M.copper, ...(g > 0 ? [f(a, 0), p(a[0], -.2, a[1]), p(0, -.2, b[1]), f(b, 0)] : [f(b, 0), p(0, -.2, b[1]), p(a[0], -.2, a[1]), f(a, 0)])); } });
    for (const gx of [-1, 1]) for (const gy of [-1, 1]) { const x = X + gx * (T + .02), y = TY + gy * (T + .02); lathe(M.redbrick, [[.1, 14.6], [.36, 15.4], [.36, 17.7]], 8, x, y); lathe(M.shade, [[.46, 17.65], [.46, 17.8], [.2, 19.2], [.05, 19.9]], 8, x, y); lathe(M.copper, [[.06, 19.85], [.1, 20], [.01, 20.4]], 6, x, y); }
    finial(X, TY - T, 20.75, M.copper, 1.3);
    // the spire: eight-sided, slate, with four copper dormers, a copper tip and the cross
    const slate = (r0, za, r1, zb, m) => { for (let i = 0; i < 8; i++) { const a = (i + .5) * Math.PI / 4, b = a + Math.PI / 4; quad(m, [X + Math.cos(a) * r0, TY + Math.sin(a) * r0, za], [X + Math.cos(b) * r0, TY + Math.sin(b) * r0, za], [X + Math.cos(b) * r1, TY + Math.sin(b) * r1, zb], [X + Math.cos(a) * r1, TY + Math.sin(a) * r1, zb], (q) => [Math.atan2(q[1] - TY, q[0] - X), q[2] / 5]); } };
    slate(2.75, 16.9, .42, 29.6, M.slate); slate(.46, 29.55, .2, 31.1, M.copper); lathe(M.copper, [[.2, 31.05], [.3, 31.2], [.24, 31.4], [.08, 31.5]], 8, X, TY);
    box(M.copper, X - .08, TY - .08, 31.4, X + .08, TY + .08, 33.05); box(M.copper, X - .6, TY - .08, 32.25, X + .6, TY + .08, 32.42);
    for (let k = 0; k < 4; k++) turn(k, (p) => { const r = 1.42; const q = [p(-.42, -r - .12, 23.5), p(.42, -r - .12, 23.5), p(0, -r - .12, 24.8), p(0, -.95, 24.8), p(-.42, -r + .25, 23.5), p(.42, -r + .25, 23.5)]; tri(M.copper, q[0], q[1], q[2]); quad(M.copper, q[1], q[5], q[3], q[2]); quad(M.copper, q[4], q[0], q[2], q[3]); quad(M.copper, q[4], q[5], q[1], q[0]); });
  });
  // the notice board by the walk, left blank
  K.at(-5.7, -74.9, 90, C, () => { for (const x of [-.6, .6]) tube(M.timber, [x, 0, 0], [x, 0, 1.9], .05, .05, 4); box(M.timber, -.75, -.06, .9, .75, .06, 2); box(M.stone, -.65, -.1, 1, .65, -.05, 1.85); });

  // ---------- the Paseo Prairie Garden: mulched beds, brick paths, prairie plants ----------
  const r = seeded(77), PATHS = [smooth([[16.8, -69], [16.8, -64.6], [15.4, -61], [11.8, -57.6], [9.6, -53.4], [9.2, -49.6], [7.4, -46.6]], 2), smooth([[16.8, -64.6], [19.6, -61.4], [24, -59.6], [28, -58.8], [31.6, -58.6]], 2)];
  sides(M.rim, GARDEN, .1, C + .12); flat(M.mulch, GARDEN, C + .1, K.tile(5)); K.lane(M.rim, beside([...K.ccw(GARDEN), K.ccw(GARDEN)[0]], .06), .16, C + .13);
  PATHS.forEach((p, i) => K.lane(M.paver, p, 1.7, C + .15 + i * .012, K.tile(2.6))); K.lane(M.paver, [[16.8, -64.2], [16.8, -69]], 3.2, C + .175, K.tile(2.6));
  const inside = (p, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if ((q[i][1] > p[1]) !== (q[j][1] > p[1]) && p[0] < (q[j][0] - q[i][0]) * (p[1] - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) c = !c; return c; };
  const plants = []; for (let i = 0; i < 900 && plants.length < 260; i++) { const p = [3 + r() * 28, -68 + r() * 29]; if (inside(p, beside(K.ccw(GARDEN), .7, true)) && Math.hypot(p[0] - 17.5, p[1] + 52) > 4.6 && PATHS.every((q) => q.every((c) => Math.hypot(c[0] - p[0], c[1] - p[1]) > 1.5)) && Math.hypot(p[0] - 16.8, p[1] + 67) > 2.6) plants.push([p[0], p[1], C + .1, r() * 6, .7 + r() * .8]); }
  const tuft = (m, h, seed) => { const q = seeded(seed); for (let i = 0; i < 16; i++) { const a = i * 2.4, d = .1 + q() * .22, t = a + (q() - .5), hh = h * (.7 + q() * .5), w = .05 + q() * .04; tri(m, [Math.cos(a) * .06 - Math.sin(a) * w, Math.sin(a) * .06 + Math.cos(a) * w, 0], [Math.cos(a) * .06 + Math.sin(a) * w, Math.sin(a) * .06 - Math.cos(a) * w, 0], [Math.cos(t) * d * 1.6, Math.sin(t) * d * 1.6, hh]); } };
  K.repeat("prairie grasses", plants.filter((_, i) => i % 3 === 0), () => tuft(M.leaf, .8, 5)); K.repeat("perennials", plants.filter((_, i) => i % 3 === 1), () => { tuft(M.shrub, .5, 6); K.ball(M.shrub, [0, 0, .16], [.3, .3, .2], 6, 3); }); K.repeat("flowers", plants.filter((_, i) => i % 3 === 2), () => { tuft(M.shrub, .5, 8); const q = seeded(9); for (let i = 0; i < 7; i++) { const a = i * 2.4, d = .08 + q() * .2, x = Math.cos(a) * d, n = Math.sin(a) * d, z = .5 + q() * .2; tri(M.bloom, [x - .05, n - .04, z], [x + .05, n - .04, z], [x, n + .06, z + .02]); } });
  if (trees) { K.trees([[7.4, -61.4, 9.8], [13, -50.4, 10.3], [24, -53.6, 9.5], [26.4, -50, 9.1], [21.6, -64, 3.2], [16.8, -44.6, 7]], () => C + .1); K.trees([[-3.6, -71.4, 8]], () => C); }
  K.flush(); return root;
}
