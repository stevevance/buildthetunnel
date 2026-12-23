// The Logan Square Comfort Station, 2579 N Milwaukee Ave, Chicago: a small Tudor-style public building, now an art space.
// For Chicago Cityscape's Development Map; it stands on the square drawn by logan-square.
//   Measured: outline (OpenStreetMap way 163901275), ridge 6.85 m, eaves 3.2 m and roof slopes (2022 LiDAR).
//   From photos: the southwest front (W. LeMay, 2023) and the southeast end (the user's, 2025): brick, stucco, timbers, doors, windows.
//   Assumed: the northwest end mirrors the southeast one; the back is plain with three windows; the chimney's size.
import { shift, rings, arc, lancet, loganSquareKit } from "../_lib/logan-square-kit.js";
export const LOGAN_SQUARE_COMFORT_STATION_CENTRE = [-87.70630, 41.92859];
export const LOGAN_SQUARE_COMFORT_STATION_BBOX = [-87.70640, 41.92851, -87.70620, 41.92867];
const OUTLINE = [[142.9, -108.1], [140, -105.9], [139.4, -106.8], [135, -103.4], [135.9, -102.2], [133.4, -100.2], [138.3, -94], [148, -101.4]];
export function loganSquareComfortStationSite(origin = LOGAN_SQUARE_COMFORT_STATION_CENTRE) { return rings([OUTLINE], origin); }
export function loganSquareComfortStationBuildingFootprints(origin = LOGAN_SQUARE_COMFORT_STATION_CENTRE) { return rings([OUTLINE], origin); }

export function buildLoganSquareComfortStation({ THREE, origin = LOGAN_SQUARE_COMFORT_STATION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "logan-square-comfort-station"; const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const K = loganSquareKit(THREE, root), { M, quad, tri, box, prism, panel, tube, flat, lathe } = K, W = 12.2, D = 7.9, RIDGE = 6.85, bw = (q) => [(q[0] + q[1]) / 2.2, q[2] / 2.2];
  // local axes: along the front from its northwest corner, into the building, up from the walk
  K.at(133.55, -100.35, -37.3, .17, () => {
    const mid = D / 2, slope = (RIDGE - 3.1) / (mid + .4), roofAt = (y) => RIDGE - slope * Math.abs(y - mid);
    // brick to 2.6 m, a stucco band with timbers, on every side
    K.sides(M.tanbrick, [[0, 0], [W, 0], [W, D], [0, D]], 0, 2.6, 2.2); prism(M.stucco, [[.03, .03], [W - .03, .03], [W - .03, D - .03], [.03, D - .03]], 2.6, 3.2); prism(M.rim, [[-.06, -.06], [W + .06, -.06], [W + .06, D + .06], [-.06, D + .06]], 0, .14);
    const rail = (z, h) => { for (const [a, b, c, d] of [[-.02, -.02, W + .02, .06], [-.02, D - .06, W + .02, D + .02], [-.02, -.02, .06, D + .02], [W - .06, -.02, W + .02, D + .02]]) box(M.timber, a, b, z, c, d, z + h); }; rail(2.56, .13); rail(3.08, .12);
    for (const x of [.03, 1.5, 2.8, 9.2, 10.5, W - .12]) { box(M.timber, x, -.02, 2.6, x + .13, .06, 3.1); box(M.timber, x, D - .06, 2.6, x + .13, D + .02, 3.1); }
    // the gable ends: stucco with timbers. `out` is the face's direction along the building
    for (const [x, out] of [[0, -1], [W, 1]]) { const p = (y, z, o = 0) => [x + out * o, y, z], face = (m, pts, o) => { for (let i = 1; i + 1 < pts.length; i++) { const t = [pts[0], pts[i], pts[i + 1]].map(([y, z]) => p(y, z, o)); tri(m, ...(out > 0 ? t : t.reverse()), bw); } };
      face(M.stucco, [[0, 3.15], [D, 3.15], [mid, RIDGE - .12]], -.02);
      const beam = (a, b, w) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / d * w / 2, nz = (b[0] - a[0]) / d * w / 2, c = [[a[0] - nx, a[1] - nz], [b[0] - nx, b[1] - nz], [b[0] + nx, b[1] + nz], [a[0] + nx, a[1] + nz]]; face(M.timber, c, .05); c.forEach((q, i) => { const r = c[(i + 1) % 4], e = [p(...q, -.02), p(...r, -.02), p(...r, .05), p(...q, .05)]; quad(M.timber, ...(out > 0 ? e : e.reverse())); }); };
      beam([.1, 3.2], [D - .1, 3.2], .2); beam([mid, 3.2], [mid, RIDGE - .35], .16); for (const g of [-1, 1]) { beam([mid + g * 1.25, 3.2], [mid + g * 1.25, roofAt(mid + 1.25) - .15], .14); beam([mid + g * 2.5, 3.2], [mid + g * 2.5, roofAt(mid + 2.5) - .15], .14); beam([mid + g * .1, 4.9], [mid + g * 1.2, 3.3], .12); }
      // a doorway and an arched window in the brick
      const w = (y0, y1, z0, z1, m, o) => { const e = [p(y0, z0, o), p(y1, z0, o), p(y1, z1, o), p(y0, z1, o)]; quad(m, ...(out > 0 ? e : e.reverse())); }; const s = out > 0 ? 1 : -1, y = (v) => mid + s * v;
      const pair = (a, b) => [Math.min(a, b), Math.max(a, b)]; let q = pair(y(-1.9), y(-.3)); w(q[0], q[1], .14, 2.2, M.timber, .03); w(q[0] + .1, mid + (q[0] + q[1]) / 2 - mid - .03, .16, 2.1, M.seat, .05); w((q[0] + q[1]) / 2 + .03, q[1] - .1, .16, 2.1, M.seat, .05);
      const c = y(1.7); for (const [m, r, o] of [[M.timber, .52, .03], [M.pane, .42, .05]]) { const t = [[c - r, .95 - (r - .42)], [c + r, .95 - (r - .42)], ...arc(c, 1.75, r, 0, 180, 8)]; face(m, t, o); } }
    // the bay: canted brick, a wide window of small panes, timbered gable above
    const bay = [[3.55, 0], [4.35, -.95], [7.85, -.95], [8.65, 0]]; K.sides(M.tanbrick, [...bay, [8.65, .3], [3.55, .3]], 0, 2.62, 2.2);
    box(M.stone, 4.9, -1.03, .84, 7.3, -.9, .94); box(M.shade, 4.98, -.97, .94, 7.22, -.9, 2.5); for (let i = 0; i < 7; i++) box(M.patina, 4.98 + i * .355, -1, .94, 5.02 + i * .355, -.96, 2.5); for (let i = 0; i < 5; i++) box(M.patina, 4.98, -1, .94 + i * .38, 7.22, -.965, .975 + i * .38);
    for (const g of [-1, 1]) { quad(M.pane, ...(g < 0 ? [[3.72, -.23, .95], [4.18, -.78, .95], [4.18, -.78, 2.45], [3.72, -.23, 2.45]] : [[8.02, -.78, .95], [8.48, -.23, .95], [8.48, -.23, 2.45], [8.02, -.78, 2.45]])); }
    const f = -1.12, gable = [[3.2, 2.62], [9, 2.62], [9, 3.3], [6.1, 6.5], [3.2, 3.3]]; panel(M.stucco, gable, f, 0); flat(M.timber, [[3.2, f], [9, f], [9, 0], [3.2, 0]], 2.6, undefined, [], true);
    const stick = (a, b, w) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / d * w / 2, nz = (b[0] - a[0]) / d * w / 2; panel(M.timber, [[a[0] - nx, a[1] - nz], [b[0] - nx, b[1] - nz], [b[0] + nx, b[1] + nz], [a[0] + nx, a[1] + nz]], f - .06, f + .02); };
    stick([3.2, 2.7], [9, 2.7], .16); stick([3.2, 3.52], [9, 3.52], .16); stick([6.1, 3.5], [6.1, 6.3], .13); stick([3.28, 2.7], [3.28, 3.5], .14); stick([8.92, 2.7], [8.92, 3.5], .14); for (const g of [-1, 1]) { stick([6.1 + g * .95, 2.75], [6.1 + g * .95, 5.3], .12); stick([6.1 + g * 1.9, 2.75], [6.1 + g * 1.9, 4.2], .12); stick([6.1 + g * .08, 3.6], [6.1 + g * .9, 4.95], .11); stick([6.1 + g * 1.02, 3.6], [6.1 + g * 1.8, 4.1], .11); stick([6.1 + g * 2.35, 2.75], [6.1 + g * 2.35, 3.45], .1); } stick([5.2, 3.1], [7, 3.1], .1);
    // two arched doors, their lamps, and steps
    for (const x of [2.2, 10]) { for (const [m, r, y] of [[M.timber, .56, -.05], [M.wood, .44, -.08]]) panel(m, [[x - r, .14], [x + r, .14], [x + r, 1.75 + (r - .44)], [x + r * .55, 2.02 + (r - .44)], [x, 2.14 + (r - .44)], [x - r * .55, 2.02 + (r - .44)], [x - r, 1.75 + (r - .44)]], y, .02); panel(M.pane, [[x - .27, .85], [x + .27, .85], [x + .27, 1.7], [x, 1.95], [x - .27, 1.7]], -.1, -.02); box(M.rim, x - .65, -.4, 0, x + .65, 0, .13); for (const g of [-1, 1]) lathe(M.black, [[.02, 1.62], [.13, 1.62], [.05, 1.78], [.05, 1.9], [0, 1.94]], 8, x + g * .78, -.12); }
    for (const x of [2.4, 6.1, 9.8]) { box(M.timber, x - .55, D - .02, .95, x + .55, D + .05, 2.4); quad(M.pane, [x + .45, D + .06, 1.05], [x - .45, D + .06, 1.05], [x - .45, D + .06, 2.3], [x + .45, D + .06, 2.3]); }
    // the roof: red tile, with the cross gable run back into the front slope
    const E = .35, y0 = -E, z0 = roofAt(y0), th = .12, tuv = (q) => [q[0] / 3, Math.hypot(q[1] - mid, q[2] - RIDGE) / 3];
    quad(M.tile, [-E, y0, z0], [W + E, y0, z0], [W + E, mid, RIDGE], [-E, mid, RIDGE], tuv); quad(M.tile, [W + E, D + E, z0], [-E, D + E, z0], [-E, mid, RIDGE], [W + E, mid, RIDGE], tuv);
    for (const x of [-E, W + E]) for (const g of [-1, 1]) { const a = [x, mid + g * (mid + E), z0], b = [x, mid, RIDGE], c = [x, mid, RIDGE - th], d = [x, mid + g * (mid + E), z0 - th]; quad(M.timber, ...((x < 0) === (g < 0) ? [b, a, d, c] : [a, b, c, d])); }
    quad(M.timber, [-E, y0, z0 - th], [W + E, y0, z0 - th], [W + E, y0, z0], [-E, y0, z0]); quad(M.timber, [W + E, D + E, z0 - th], [-E, D + E, z0 - th], [-E, D + E, z0], [W + E, D + E, z0]); flat(M.timber, [[-E, y0], [W + E, y0], [W + E, D + E], [-E, D + E]], z0 - th, undefined, [], true);
    tube(M.tile, [-E, mid, RIDGE + .02], [W + E, mid, RIDGE + .02], .1, .1, 6);
    const top = 6.62, low = 3.02, hw = 3.28, fy = f - .3, back = (z) => mid - (RIDGE - z) / slope; for (const g of [-1, 1]) { const a = [6.1 + g * hw, fy, low], b = [6.1, fy, top], c = [6.1, back(top), top], d = [6.1 + g * hw, back(low), low], guv = (q) => [q[1] / 3, Math.hypot(q[0] - 6.1, q[2] - top) / 3]; quad(M.tile, ...(g > 0 ? [a, d, c, b] : [b, c, d, a]), guv); const e = (q) => [q[0], q[1], q[2] - .14]; quad(M.timber, ...(g > 0 ? [b, e(b), e(a), a] : [a, e(a), e(b), b])); quad(M.timber, ...(g > 0 ? [e(b), e(c), e(d), e(a)] : [e(a), e(d), e(c), e(b)])); quad(M.timber, ...(g > 0 ? [e(a), e(d), d, a] : [a, d, e(d), e(a)])); }
    tube(M.tile, [6.1, fy, top + .02], [6.1, back(top), top + .02], .1, .1, 6); K.ball(M.tile, [6.1, fy, top + .1], [.16, .16, .16], 7, 5);
    box(M.tanbrick, 10.7, mid + .3, 5.6, 11.2, mid + .95, 7.35, 2.2); box(M.rim, 10.63, mid + .23, 7.35, 11.27, mid + 1.02, 7.47);
    for (const x of [-.12, W + .12]) tube(M.black, [x < 0 ? .1 : W - .1, -.1, 3], [x < 0 ? .1 : W - .1, -.1, .1], .05, .05, 6);
  });
  K.flush(); return root;
}
