// The CTA Blue Line's portal at Logan Square, Chicago, where the O'Hare branch climbs from the Milwaukee-Kimball subway (1970) to the
// Milwaukee 'L' structure: the walled cut with its two tracks, the CTA's long low equipment building beside it, the start
// of the steel structure, and a train. For Chicago Cityscape's Development Map, next to logan-square.
//   Measured (2022 LiDAR, along the tracks): the bed is 4.9 m below the street at the mouth, level with it 120 m on, and 3.7 m above
//     it at 210 m, a steady climb of about 1 in 22; walls 2.6 m above the ground, 8 m apart. Outlines and tracks: OpenStreetMap ways
//     1509363426, 23825786, 236279642, 1190012897 (the equipment building: 33 x 5.4 m, 3.4 m tall).
//   From photos: the cut, its end wall and the building's roof, from the user's 2017 and 2018 drone photos and the 2025 county aerial.
//   Assumed: the end wall's opening, the equipment building's walls and doors, the structure's columns, the train's details (a plain stainless-steel car, no lettering).
// It goes 5.4 m BELOW the map's ground. Ground is drawn on both sides of the cut so the map doesn't show through its walls.
import { shift, rings, beside, band, along, loganSquareKit } from "../_lib/logan-square-kit.js";
export const BLUE_LINE_PORTAL_LOGAN_SQUARE_CENTRE = [-87.70498, 41.92706];
export const BLUE_LINE_PORTAL_LOGAN_SQUARE_BBOX = [-87.70586, 41.92614, -87.70374, 41.92786];
const AXIS = [[192.1, -196.6], [225, -236.8], [249.5, -265.3], [274.8, -293.8], [294.5, -313.8], [314.2, -333.8], [345, -363.2]];
const BUILDING = [[191.1, -203.4], [212, -229], [207.5, -232.3], [186.8, -206.8]], WALL = 183;                        // the walls end 183 m from the mouth
const LAWN = [[179.1, -185.6], [199, -184.6], [203.2, -184.6], [246.4, -222.7], [233.8, -238.4]];
const upTo = (d) => { const o = []; let s = 0; AXIS.forEach((q, i) => { if (!i) { o.push(q); return; } const a = AXIS[i - 1], l = Math.hypot(q[0] - a[0], q[1] - a[1]); if (s < d) o.push(s + l <= d ? q : [a[0] + (q[0] - a[0]) * (d - s) / l, a[1] + (q[1] - a[1]) * (d - s) / l]); s += l; }); return o; };
export function blueLinePortalLoganSquareSite(origin = BLUE_LINE_PORTAL_LOGAN_SQUARE_CENTRE) { return rings([band(AXIS, -5, 5), BUILDING, LAWN], origin); }
export function blueLinePortalLoganSquareBuildingFootprints(origin = BLUE_LINE_PORTAL_LOGAN_SQUARE_CENTRE) { return rings([BUILDING], origin); }

export function buildBlueLinePortalLoganSquare({ THREE, origin = BLUE_LINE_PORTAL_LOGAN_SQUARE_CENTRE, train = true, trees = true } = {}) {
  const root = new THREE.Group(); root.name = "blue-line-portal-logan-square"; const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const K = loganSquareKit(THREE, root), { M, quad, tri, box, prism, tube, flat, sides, lane } = K, C = .17, HALF = 3.65, TH = .45, TOP = 2.6;
  // height of the track bed, d metres from the mouth
  const bed = (d) => d < 120 ? -4.9 + d * .0415 : .08 + (d - 120) * .0405, END = 224;
  // a point d metres along the line, s metres to its left (northeast), and the heading there
  const S = [0]; AXIS.forEach((q, i) => { if (i) S.push(S[i - 1] + Math.hypot(q[0] - AXIS[i - 1][0], q[1] - AXIS[i - 1][1])); });
  // the line bends gently: blend the headings near each vertex so track and walls stay smooth
  const raw = (d) => { let i = 1; while (i < S.length - 1 && d > S[i]) i++; const a = AXIS[i - 1], b = AXIS[i], t = (d - S[i - 1]) / (S[i] - S[i - 1]); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  const mid = (d) => { const w = d < 8 || d > S.at(-1) - 8 ? 0 : 8, p = [-1, -.5, 0, .5, 1].map((k) => raw(d + k * w)); return [p.reduce((t, q) => t + q[0], 0) / 5, p.reduce((t, q) => t + q[1], 0) / 5]; };
  const at = (d, s, y) => { const a = mid(Math.max(0, d - .5)), b = mid(d + .5), l = Math.hypot(b[0] - a[0], b[1] - a[1]), c = mid(d), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return [c[0] - u[1] * s, c[1] + u[0] * s, y, Math.atan2(u[1], u[0])]; };
  // a strip along the line between two offsets, sampled every `step` metres; y0 and y1 are heights at each edge
  const sheet = (m, d0, d1, s0, y0, s1, y1, uv, step = 6) => { const n = Math.max(1, Math.round((d1 - d0) / step)), f = (v, d) => typeof v === "function" ? v(d) : v, g = (v, w) => uv ? (q, i) => [w[0] / uv, w[1] / uv] : undefined; for (let i = 0; i < n; i++) { const a = d0 + (d1 - d0) * i / n, b = d0 + (d1 - d0) * (i + 1) / n, P = [[a, s0, f(y0, a)], [b, s0, f(y0, b)], [b, s1, f(y1, b)], [a, s1, f(y1, a)]], Q = P.map((p) => at(...p).slice(0, 3)), k = new Map(Q.map((q, j) => [q, [P[j][0] / (uv || 1), (P[j][1] + P[j][2]) / (uv || 1)]])); quad(m, ...Q, uv ? (q) => k.get(q) : undefined); } };

  // ---------- the cut: walls, floor, end wall ----------
  sheet(M.ballast, 0, WALL + 1, -HALF, bed, HALF, bed, 5);
  for (const g of [-1, 1]) { const a = g * HALF, b = g * (HALF + TH), low = (d) => Math.min(-.1, bed(d) - .3), flip = (m, d0, d1, s0, y0, s1, y1, uv) => g > 0 ? sheet(m, d0, d1, s0, y0, s1, y1, uv) : sheet(m, d0, d1, s1, y1, s0, y0, uv);
    flip(M.conc, 0, WALL, a, low, a, (d) => Math.max(TOP, bed(d) + .25), 5); flip(M.conc, 0, WALL, a, (d) => Math.max(TOP, bed(d) + .25), b, (d) => Math.max(TOP, bed(d) + .25), 5); flip(M.conc, 0, WALL, b, (d) => Math.max(TOP, bed(d) + .25), b, 0, 5);
    flip(M.rim, 0, WALL, g * (HALF - .07), TOP + .27, g * (HALF + TH + .07), TOP + .27, 5); flip(M.rim, 0, WALL, g * (HALF - .07), (d) => Math.max(TOP, bed(d) + .25) - .02, g * (HALF - .07), TOP + .27, 5); flip(M.rim, 0, WALL, g * (HALF + TH + .07), TOP + .27, g * (HALF + TH + .07), TOP - .02, 5);
    // shallow pilasters every 9 m inside the cut
    for (let d = 9; d < WALL - 5; d += 9) { const p = [at(d - .2, a, 0), at(d + .2, a, 0), at(d + .2, a - g * .1, 0), at(d - .2, a - g * .1, 0)].map((q) => q.slice(0, 2)); sides(M.conc, p, bed(d) - .05, TOP - .05, 5); } }
  // the end wall over the tunnel's mouth, and the tunnel's first metres, dark
  { const e = at(0, 0, 0), deg = e[3] * 180 / Math.PI; K.at(e[0], e[1], deg, 0, () => { const w = HALF + TH; box(M.conc, -.5, -w, -.35, 0, w, TOP, 5); box(M.rim, -.57, -w - .07, TOP, .07, w + .07, TOP + .27); for (const s of [-1, 1]) box(M.conc, -.5, Math.min(s * HALF, s * w), -5.2, 0, Math.max(s * HALF, s * w), -.35, 5); box(M.conc, -.5, -.2, -4.9, .02, .2, -.35, 5);
    quad(M.shade, [-6, -HALF, -4.95], [-6, HALF, -4.95], [-6, HALF, -.3], [-6, -HALF, -.3]); quad(M.shade, [-6, -HALF, -4.95], [-.5, -HALF, -4.95], [-.5, HALF, -4.95], [-6, HALF, -4.95]); quad(M.shade, [-.5, -HALF, -4.95], [-6, -HALF, -4.95], [-6, -HALF, -.3], [-.5, -HALF, -.3]); quad(M.shade, [-6, HALF, -4.95], [-.5, HALF, -4.95], [-.5, HALF, -.3], [-6, HALF, -.3]); }); }

  // ---------- tracks: ties, running rails, the third rail and a middle walkway ----------
  const G = [-1.9, 1.9], ties = []; for (let d = .4; d < END; d += .62) for (const s of G) { const q = at(d, s, bed(d) + .02); ties.push([q[0], q[1], q[2], q[3]]); }
  K.repeat("ties", ties, () => box(M.tie, -.11, -1.25, 0, .11, 1.25, .14, 0, false));
  for (const s of G) { for (const r of [-.7175, .7175]) { const y = (h) => (d) => bed(d) + h; sheet(M.rail, 0, END, s + r - .035, y(.31), s + r + .035, y(.31)); sheet(M.rail, 0, END, s + r + .035, y(.31), s + r + .035, y(.14)); sheet(M.rail, 0, END, s + r - .035, y(.14), s + r - .035, y(.31)); }
    const o = s + Math.sign(s) * 1.22; sheet(M.steel, 0, END, o - .05, (d) => bed(d) + .42, o + .05, (d) => bed(d) + .42); for (const k of [-1, 1]) sheet(M.steel, 0, END, ...(k < 0 ? [o - .05, (d) => bed(d) + .2, o - .05, (d) => bed(d) + .42] : [o + .05, (d) => bed(d) + .42, o + .05, (d) => bed(d) + .2])); }

  // ---------- past the walls: the abutment and the first of the steel structure ----------
  { const e = at(WALL, 0, 0), h = bed(WALL); K.at(e[0], e[1], e[3] * 180 / Math.PI, 0, () => { box(M.conc, -.6, -HALF - TH, 0, .4, HALF + TH, h - .32, 5); }); }
  for (const s of [-1.9 - .75, -1.9 + .75, 1.9 - .75, 1.9 + .75]) { sheet(M.steelbrown, WALL, END, s - .16, (d) => bed(d) - .01, s + .16, (d) => bed(d) - .01); for (const k of [-1, 1]) sheet(M.steelbrown, WALL, END, ...(k < 0 ? [s - .16, (d) => bed(d) - .75, s - .16, (d) => bed(d) - .01] : [s + .16, (d) => bed(d) - .01, s + .16, (d) => bed(d) - .75])); sheet(M.steelbrown, WALL, END, s + .16, (d) => bed(d) - .75, s - .16, (d) => bed(d) - .75); }
  for (const d of [197, 210, 223]) { const e = at(d, 0, 0), h = bed(d) - .75; K.at(e[0], e[1], e[3] * 180 / Math.PI, 0, () => { box(M.steelbrown, -.2, -3.7, h - .55, .2, 3.7, h); for (const s of [-2.9, 2.9]) { box(M.steelbrown, -.19, s - .19, .3, .19, s + .19, h - .55); box(M.conc, -.5, s - .5, 0, .5, s + .5, .3); } }); }
  // walkways with railings along both sides of the structure
  for (const g of [-1, 1]) { const f = (m, s0, y0, s1, y1) => g > 0 ? sheet(m, WALL, END, s0, y0, s1, y1) : sheet(m, WALL, END, s1, y1, s0, y0); f(M.tie, g * 3.15, (d) => bed(d) + .16, g * 3.95, (d) => bed(d) + .16); for (let d = WALL + 1; d < END; d += 3) { const p = at(d, g * 3.9, bed(d) + .1), q = at(Math.min(END, d + 3), g * 3.9, bed(Math.min(END, d + 3)) + .1); tube(M.steelbrown, [p[0], p[1], p[2] - .1], [p[0], p[1], p[2] + 1.1], .035, .035, 4); for (const h of [.6, 1.1]) tube(M.steelbrown, [p[0], p[1], p[2] + h], [q[0], q[1], q[2] + h], .025, .025, 4); } }

  // ---------- the CTA's equipment building: long, low, flat-roofed ----------
  { const a = BUILDING[3], b = BUILDING[2], deg = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, W = Math.hypot(b[0] - a[0], b[1] - a[1]), D = 5.3; K.at(a[0], a[1], deg, 0, () => { box(M.stone, 0, 0, 0, W, D, 3.15); box(M.conc, -.12, -.12, 3.15, W + .12, D + .12, 3.42); flat(M.roofing, [[.2, .2], [W - .2, .2], [W - .2, D - .2], [.2, D - .2]], 3.45); for (const y of [1.75, 3.5]) box(M.deep, .2, y - .03, 3.45, W - .2, y + .03, 3.47); box(M.steel, 1.5, D - .75, 3.45, W - 1, D - .35, 3.75); box(M.steel, 5, 1.6, 3.45, 6, 2.5, 4.05);
    for (let i = 0; i < 8; i++) box(M.conc, 2 + i * 4 - .2, -.08, 0, 2 + i * 4 + .2, 0, 3.15); for (const x of [7.4, 23.4]) { box(M.steel, x, -.05, .1, x + 1.1, 0, 2.3); } for (let i = 0; i < 3; i++) box(M.steel, 11 + i * 4, -.04, 2.1, 12.4 + i * 4, 0, 2.7); }); }

  // ---------- ground on both sides ----------
  const wallE = (d) => at(d, HALF + TH - .1, 0).slice(0, 2), wallW = (d) => at(d, -HALF - TH + .1, 0).slice(0, 2), run = (f, a, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  const nw = [at(-0, HALF + TH - .1, 0), at(0, -HALF - TH + .1, 0)], u = at(0, 0, 0)[3], back = (q) => [q[0] - Math.cos(u) * .45, q[1] - Math.sin(u) * .45];
  const east = [[179.1, -185.6], [199, -184.6], [203.2, -184.6], [246.4, -222.7], [235.4, -236.4], ...run(wallE, 54, 0, 10), back(nw[0]), back(nw[1]), ...run(wallW, 0, 6, 2), [190.6, -203.1], [186.6, -206.6], [183, -210.4], [179, -210.4]];
  flat(M.grass, east, C, K.tile(6)); sides(M.rim, east, 0, C);
  // gravel and alley beside the cut on the southwest, and on the northeast (part of it under the buildings there), out to where the line is up on its own
  flat(M.gravel, [...run(wallW, 6, 150, 24), ...run((d) => at(d, -8.6, 0).slice(0, 2), 150, 44, 16), [207.6, -232.6], [204.6, -235.2], [182.4, -211], [186.6, -206.6], [190.6, -203.1]], .05, K.tile(7)); flat(M.gravel, [...run(wallE, 54.2, 150, 16), ...run((d) => at(d, HALF + TH + 7, 0).slice(0, 2), 150, 54.2, 16)], .05, K.tile(7));
  flat(M.gravel, [...run((d) => at(d, -5, 0).slice(0, 2), WALL + .5, END, 6), ...run((d) => at(d, 5, 0).slice(0, 2), END, WALL + .5, 6)], .04, K.tile(7));
  // the fence between the lawn and Milwaukee Avenue's walk (OpenStreetMap way 1509363431)
  { const a = [210.3, -194.4], b = [245.6, -223], n = 14; for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; tube(M.black, [x, y, C], [x, y, C + 1.5], .035, .035, 4); } for (const h of [.25, 1.45]) tube(M.black, [...a, C + h], [...b, C + h], .02, .02, 4); }

  // ---------- a train climbing out: four stainless-steel cars, no lettering ----------
  const car = () => { const L2 = 7.2, W2 = 1.4, z0 = .95, z1 = 3.55, uv = undefined; const prof = [[-W2 + .06, z0], [W2 - .06, z0], [W2, 1.2], [W2, 2.95], [W2 - .22, 3.35], [W2 - .7, z1], [-W2 + .7, z1], [-W2 + .22, 3.35], [-W2, 2.95], [-W2, 1.2]];
    prof.forEach((a, i) => { const b = prof[(i + 1) % prof.length]; quad(i > 2 && i < 7 ? M.roofing : M.steel, [L2, a[0], a[1]], [L2, b[0], b[1]], [-L2, b[0], b[1]], [-L2, a[0], a[1]], uv); }); for (const x of [-1, 1]) for (let i = 1; i + 1 < prof.length; i++) { const t = [prof[0], prof[i], prof[i + 1]].map(([y, z]) => [x * L2, y, z]); tri(M.steel, ...(x > 0 ? t : t.reverse())); }
    for (const g of [-1, 1]) { const f = (m, x0, x1, a, b, o = .02) => { const y = g * (W2 + o), e = [[x0, y, a], [x1, y, a], [x1, y, b], [x0, y, b]]; quad(m, ...(g < 0 ? e : e.reverse())); }; for (const [a, b] of [[-6.4, -4.6], [-2.2, -.2], [.2, 2.2], [4.6, 6.4]]) f(M.pane, a, b, 1.95, 2.85); for (const x of [-3.4, 3.4]) { f(M.seat, x - .8, x + .8, 1.02, 3, .015); f(M.pane, x - .62, x - .08, 1.9, 2.85, .035); f(M.pane, x + .08, x + .62, 1.9, 2.85, .035); } for (const z of [1.35, 1.5, 1.65]) f(M.deep, -7.1, 7.1, z, z + .025, .012); }
    for (const x of [-1, 1]) { const f = (y0, y1, a, b) => { const e = [[x * (L2 + .02), y0, a], [x * (L2 + .02), y1, a], [x * (L2 + .02), y1, b], [x * (L2 + .02), y0, b]]; quad(M.pane, ...(x > 0 ? e : e.reverse())); }; f(-1.15, -.45, 1.95, 2.9); f(.45, 1.15, 1.95, 2.9); f(-.3, .3, 1.9, 2.9); box(M.black, x * 4.8 - 1.2, -1.1, .32, x * 4.8 + 1.2, 1.1, .88); box(M.black, Math.min(x * L2, x * 7.45), -.2, 1, Math.max(x * L2, x * 7.45), .2, 1.2); } box(M.deep, -2.6, -1.2, .5, 2.6, 1.2, .9); box(M.roofing, -5, -.6, 3.55, -2.5, .6, 3.8); box(M.roofing, 2.5, -.6, 3.55, 5, .6, 3.8); };
  if (train) for (let i = 0; i < 4; i++) { const d = 88 + i * 14.9, p = at(d, -1.9, bed(d)), o = new THREE.Group(); const keep = root.children.length; K.repeat("train", [[0, 0, 0]], car); const parts = root.children.slice(keep); parts.forEach((q) => { root.remove(q); o.add(q); }); o.position.set(p[0], p[2], -p[1]); o.rotation.set(0, p[3], Math.atan(.041), "YXZ"); o.name = "train"; root.add(o); }
  if (trees) K.trees([[214.4, -196.6, 9.2], [221.4, -202.8, 8.8], [227.4, -207.8, 7.9], [234.6, -213.8, 7.4], [183, -192, 5]], () => C);
  K.flush(); return root;
}
