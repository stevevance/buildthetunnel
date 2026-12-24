/*
 * Six Corners Peoples Gas site (3955 N. Kilpatrick Ave), Portage Park, Chicago: two apartment buildings, a parking deck and four
 * one-story retail buildings on the old Peoples Gas lot, for Chicago Cityscape's Real-Time Development Map. This site only.
 *
 * Drawn as the City approved it on April 10, 2026 (minor change and site plan review for Planned Development 1595): the drawings of
 * HKM Architects + Planners dated November 6, 2025, for XRPR Portage Park, LLC (Prairie Ridge Development). Residential 1 is 4 stories,
 * Residential 2 is 2 and 3 stories. The permit applications of September 17, 2026 ask for 212 and 39 homes, 251 in all, and 162 deck
 * spaces; the approval allows up to 253 homes. Not used: the 346-home design of 2024 by another architect.
 *
 * Local metres: x east, y up, z south; y = 0 is the ground floor. Drawn in feet from the lot's north-west corner: u east along Irving
 * Park Rd, v south along Kilpatrick Ave, h up; the frame is turned 0.97 degree, parallel to the lot's Kilpatrick line.
 *
 *   MEASURED OR PRINTED
 *   - Place: Cook County's 2025 parcels (13-22-102-001, -002, -011, -012); the site plan's lot lines agree within 3 ft.
 *   - Printed: undersides of the roofs, 18 ft (retail), 34 ft (Residential 2) and 49 ft (Residential 1).
 *   SCALED (about 1 ft): every plan outline from the site plans; heights and windows of the drawn sides from the elevations. The
 *     elevations draw Residential 1's roof lower than the printed 49 ft (about 45 ft, parapets 48 to 50 ft); the model follows the drawing.
 *   TRACED (about 1 to 2 ft): the lots' curbs, islands, stalls, crossings, bike racks and trees, from the site and landscape plans.
 *   ASSUMED: every color (the public copy is black and white), the walls no elevation shows (most of Residential 1's west side, the
 *     courtyard, the walls over the deck, Residential 2's east side, the shops' parking side), roof units, the pool terrace's
 *     furniture, plant species' look, fences' exact runs.
 *
 * Sources and notes: model-library/six-corners-peoples-gas/six-corners-peoples-gas.md
 *   One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px, window bars painted.
 *
 *   import { buildSixCornersPeoplesGas, sixCornersPeoplesGasSite } from "./six-corners-peoples-gas.js";
 *   scene.add(buildSixCornersPeoplesGas({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_NW = [-87.7444803, 41.9533226], TURN = 0.0170;                    // the lot's north-west corner; its Kilpatrick line's turn
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
export const SIX_CORNERS_PEOPLES_GAS_CENTRE = [-87.743623, 41.952427];      // the middle of the site
export const SIX_CORNERS_PEOPLES_GAS_BBOX = [-87.74456, 41.95128, -87.74266, 41.95339];   // [west, south, east, north]
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = [(LOT_NW[0] - SIX_CORNERS_PEOPLES_GAS_CENTRE[0]) * KX(SIX_CORNERS_PEOPLES_GAS_CENTRE[1]), (SIX_CORNERS_PEOPLES_GAS_CENTRE[1] - LOT_NW[1]) * KY];
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];

const LOT = [[0, 0], [442.7, 0], [473.1, 83.9], [475.5, 609.8], [314.5, 610], [204.9, 739.2], [0, 565.7]];

// The site as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function sixCornersPeoplesGasSite(origin = SIX_CORNERS_PEOPLES_GAS_CENTRE) {
  const cx = (SIX_CORNERS_PEOPLES_GAS_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - SIX_CORNERS_PEOPLES_GAS_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const sixCornersPeoplesGasBuildingFootprints = sixCornersPeoplesGasSite;

// ---- Residential 1: heights in feet, plan outline clockwise from above, courtyard
const PITCH = 11.8, F = [0, 11.8, 23.6, 35.4], ROOF = 45.2, PAR = 48.2, TALL = 49.8, LOWROOF = 36, LOWPAR = 39.5;
const R1 = [[112.5, 309], [147, 309], [147, 314.5], [153, 314.5], [153, 316.5], [204, 316.5], [204, 314.5], [216.5, 314.5], [216.5, 316.5], [253, 316.5], [253, 300], [249.5, 300], [249.5, 294],
  [280, 294], [280, 295.3], [290, 295.3], [290, 297], [302.5, 297], [302.5, 295.3], [315.5, 295.3], [315.5, 297], [349, 297], [349, 295.3], [361.5, 295.3], [361.5, 297], [396, 297], [396, 291], [432.5, 291],
  [432.5, 323], [429.5, 323], [429.5, 333.5], [302.5, 333.5], [302.5, 529], [429.5, 529], [429.5, 539], [432.5, 539], [432.5, 572], [396, 572], [396, 566.5], [355, 566.5], [355, 571], [320, 571], [320, 566.5],
  [284.5, 566.5], [284.5, 592], [268, 592], [268, 594], [256, 594], [256, 592], [204, 592], [204, 584], [196, 584], [180.5, 598.5], [180.5, 607], [122, 607], [122, 591], [124, 591], [124, 557], [122, 557], [122, 544.5],
  [124, 544.5], [124, 510.5], [122, 510.5], [122, 504], [119, 504], [119, 435], [124, 435], [124, 400], [122, 400], [122, 388], [124, 388], [124, 353.5], [112.5, 353.5]];
const WING = [[118.5, 607], [186.5, 607], [186.5, 641.5], [118.5, 641.5]];  // the 3-story end toward Milwaukee Ave
const COURT = [[204, 384], [254, 384], [254, 374], [261.5, 374], [273, 386], [273, 397], [267, 397], [267, 511], [273, 511], [273, 523], [261.5, 534], [254, 534], [254, 524.5], [204, 524.5], [204, 534], [196, 534],
  [184.5, 523], [184.5, 511], [191.5, 511], [191.5, 397], [184.5, 397], [184.5, 386], [196, 374], [204, 374]];
/*
 * Windows by side: n narrow, t two lights, f two lights in a gray panel, d three lights with a balcony; then the place of its middle in
 * feet (u on the north and south sides, v on the east and west). White metal boxes on the second floor: from-to.
 */
const WIN = {
  N: "f426 d415.2 f403.7 n394 d386.2 d373.9 n366 n360 n354 n346.8 d340.3 d327.4 n319 n313.4 n307.7 n301.3 d294.4 d283.5 n273.5 d265.1 n255.7 n247.5 d240.4 d228 n220.9 n213.5 n208 n202 d195 n185.9 d177.6 d164.3 n156.5 n150 f141.3 d130.2 f118.8",
  S: "f141.3 f160.6 d171 f180.6 n200 d210.4 n219.6 d227.7 n235 d244.7 n254 n259.7 n265.4 n271.6 d279.7 n287.6 t296.5 n303 d311 f327 d338 f349 n359.5 d368 n375 d382.4 n391 f403.5 d415 f426",
  W: "f316 d330 f346 d364 d379 n391.5 n397 d407 n417 d427 f441.5 d452 f463 f476 d487 f497.5 n507.3 d518 n528 d538 n547.8 n553.5 d564 n574 d584 n599 f614 d624.5 f635",
  E: "f307 f555.5",
  C: "n209 d217 n229 d241 n249 d404 n414 d424 n438 d448 n460 d470 n482 d492 n503" };
const BOX = { N: [[367.6, 395.7], [321, 345.4], [222, 250], [158.5, 200]], S: [[215, 252.4], [291, 318.8], [357.5, 387.5]], W: [[356.5, 385.5], [402.5, 432.5], [513, 542.5]], E: [], C: [[211.5, 246], [418, 453.5], [464.5, 497]] };
const table = Object.fromEntries(Object.entries(WIN).map(([k, s]) => [k, s.split(" ").map((w) => [w[0], +w.slice(1)])]));
const HALF = { n: 1.2, t: 2.8, f: 2.8, d: 3.7 }, LIGHTS = { n: "o", t: "fo", f: "of", d: "fff" };

const rng = (seed) => () => {                                                 // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- geometry, in feet: x = u, y = h, z = v
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
function quad(T, a, b, c, d, n, uvs) {                                        // a-b-c-d facing n; uvs default to feet on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0], v[2]];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [v[0] * tx + v[2] * tz, v[1]]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "") {                          // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function beam(T, a, b, w) {                                                   // a square-section member from a to b
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s = unit(cross(d, ref)), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * w / 2);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
  quad(T, c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1), d);
}
// A wall's own frame from plan point a to b, left to right as seen from outside: at(s, y, out) is s feet along it, y up, `out` feet in front
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-d[1], 0, d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o], t = [d[0], 0, d[1]], m = t.map((v) => -v);
  return { L, n, at, t, m,
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1) => {                                      // a box standing off the wall from o0 to o1
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m); quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]); quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]);
    } };
}

export function buildSixCornersPeoplesGas({ THREE, origin = SIX_CORNERS_PEOPLES_GAS_CENTRE, parking = true, trees: withTrees = true } = {}) {   // parking: false leaves out the surface lots; trees: false to see the walls
  const group = new THREE.Group();
  group.name = "six-corners-peoples-gas";
  group.position.set((SIX_CORNERS_PEOPLES_GAS_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - SIX_CORNERS_PEOPLES_GAS_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "six-corners-peoples-gas-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  // A canvas texture; w and h are the feet it covers, y0 the height its bottom edge starts from
  const canvasTex = (cw, ch, draw, w = 1, h = 1, y0 = 0) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.offset.set(0, -(y0 / h) % 1); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  // The windows' lights: 8 fixed, then 8 with an opening sash along the bottom; pale shades part way down, sky or a lit room below
  const NL = 16;
  const glassTex = canvasTex(1024, 256, (g) => {
    const r = rng(310);
    for (let i = 0; i < NL; i++) {
      const x = i * 64, k = 0.86 + r() * 0.24, v = g.createLinearGradient(0, 0, 0, 256), warm = i % 8 === 5;
      v.addColorStop(0, shade(0x9ba7b2, k)); v.addColorStop(0.5, shade(0x778693, k)); v.addColorStop(1, shade(warm ? 0x9a7d5c : 0x56626e, k));
      g.fillStyle = v; g.fillRect(x, 0, 64, 256);
      const drop = [0.5, 0.45, 0.72, 0.2, 0.5, 0.35, 0, 0.6][i % 8] * 256;                                                                  // the shade
      g.fillStyle = "rgba(214,212,208,.72)"; g.fillRect(x, 0, 64, drop); g.fillStyle = "rgba(60,64,70,.35)"; g.fillRect(x, drop, 64, 3);
      g.fillStyle = "#1d1e20"; g.fillRect(x, 0, 4, 256); g.fillRect(x + 60, 0, 4, 256); g.fillRect(x, 0, 64, 7); g.fillRect(x, 249, 64, 7);   // the frame
      if (i >= 8) { g.fillRect(x, 178, 64, 12); g.fillRect(x, 178, 8, 78); g.fillRect(x + 56, 178, 8, 78); g.fillRect(x, 246, 64, 10); }      // the opening sash
    }
  });
  // Shop and lobby glass: 8 tall lights, a dim warm room behind
  const shopTex = canvasTex(1024, 256, (g) => {
    const r = rng(41);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, "#8d99a3"); v.addColorStop(0.4, "#71777b"); v.addColorStop(0.75, "#6b6156"); v.addColorStop(1, "#4b453f");
      g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      for (let j = 0; j < 3; j++) { g.fillStyle = `rgba(255,226,176,${0.25 + r() * 0.35})`; g.fillRect(x + 12 + r() * 90, 40 + r() * 60, 14, 5); }
      g.fillStyle = "rgba(40,34,30,.4)"; g.fillRect(x, 205, 128, 5); for (let j = 0; j < 3; j++) g.fillRect(x + 12 + r() * 90, 205, 6, 51);
      g.fillStyle = "rgba(200,214,226,.16)"; g.beginPath(); g.moveTo(x + 20, 0); g.lineTo(x + 70, 0); g.lineTo(x + 20, 256); g.lineTo(x, 256); g.lineTo(x, 60); g.fill();
      g.fillStyle = "#1d1e20"; g.fillRect(x, 0, 5, 256); g.fillRect(x + 123, 0, 5, 256); g.fillRect(x, 0, 128, 6); g.fillRect(x, 248, 128, 8);
    }
  });
  const seamTex = (hex, seed) => canvasTex(512, 512, (g) => {                 // standing seams 16 in apart, a joint at each floor
    const r = rng(seed); for (let i = 0; i < 12; i++) { const x = i * 512 / 12; g.fillStyle = shade(hex, 0.95 + r() * 0.1); g.fillRect(x, 0, 43, 512); g.fillStyle = shade(hex, 1.5); g.fillRect(x, 0, 3, 512); g.fillStyle = shade(hex, 0.5); g.fillRect(x + 3, 0, 4, 512); }
    g.fillStyle = shade(hex, 0.62); g.fillRect(0, 508, 512, 4);
  }, 16, PITCH, F[3]);
  const brickTex = (hex, seed, vary) => canvasTex(512, 512, (g) => {          // brick with dark joints: 6 by 27 to a 6 ft tile
    const r = rng(seed); g.fillStyle = shade(hex, 0.6); g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 27; j++) for (let i = -1; i < 6; i++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 85.33 + (j % 2) * 42.7 + 1, j * 18.96 + 1.5, 83, 16); }
  }, 6, 6);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.76); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const barsTex = (n, m) => canvasTex(256, 256, (g) => { g.clearRect(0, 0, 256, 256); g.fillStyle = "#17181a"; for (let i = 0; i < n; i++) g.fillRect(i * 256 / n, 0, 9, 256); for (let j = 0; j < m; j++) g.fillRect(0, j * 256 / m, 256, 9); }, 4, 4);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const lapTex = (hex, seed) => canvasTex(256, 256, (g) => {                  // lap siding, 8 boards to 5 ft
    const r = rng(seed); for (let j = 0; j < 8; j++) { g.fillStyle = shade(hex, 0.95 + r() * 0.1); g.fillRect(0, j * 32, 256, 32); g.fillStyle = shade(hex, 0.7); g.fillRect(0, j * 32 + 29, 256, 3); }
  }, 8, 5);
  const panelTex = canvasTex(256, 256, (g) => { g.fillStyle = "#e4e1d9"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#b9b6ae"; g.fillRect(0, 0, 256, 2.5); g.fillRect(0, 0, 2.5, 256); }, 7.6, 6.4);
  const waterTex = canvasTex(128, 128, (g) => { const r = rng(12); g.fillStyle = "#5fb0c4"; g.fillRect(0, 0, 128, 128); g.strokeStyle = "rgba(220,245,250,.35)"; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(r() * 128, r() * 128, 6 + r() * 12, r() * 6, r() * 6 + 2); g.stroke(); } }, 12, 12);

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 }, thin = { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.7 };
  mat("glass", 0x8c9cab, glassTex, { roughness: 0.5, metalness: 0.05, ...(glassTex ? { emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.2 } : {}) });
  mat("shop", 0x6b6b6a, shopTex, { roughness: 0.5, metalness: 0.05, ...(shopTex ? { emissive: 0xffffff, emissiveMap: shopTex, emissiveIntensity: 0.3 } : {}) });
  mat("brick", 0x5e504a, brickTex(0x5e504a, 3, 0.36)); mat("fiber", 0x8f8a82, lapTex(0x8f8a82, 4)); mat("panel", 0xe4e1d9, panelTex, { roughness: 0.6 });
  mat("siding", 0x64666a, seamTex(0x64666a, 5), metal); mat("precast", 0x625e5b, speckle(0x625e5b, 21, true, 12)); mat("fin", 0xb7b5b0, null, metal);
  mat("trim", 0x2b2c2f, null, metal); mat("coping", 0x3b3b3d, null, metal); mat("rail", 0x222326, barsTex(12, 0), { ...thin, ...(hasDom ? {} : { opacity: 0.4 }) });
  mat("roof", 0xd9d6cf, speckle(0xd9d6cf, 4, false, 10)); mat("deck", 0xb5b1a8, speckle(0xb5b1a8, 9, true, 18)); mat("paint", 0xe9e7df); mat("access", 0x2f64a8); mat("unit", 0x9a9e9f, null, metal);
  mat("walk", 0xc2beb3, speckle(0xc2beb3, 7, true, 5)); mat("paver", 0xa39a8e, speckle(0xa39a8e, 8, true, 2)); mat("asphalt", 0x6b6b69, speckle(0x6b6b69, 17, false, 8)); mat("lawn", 0x7c9a55, speckle(0x7c9a55, 16, false, 6)); mat("mulch", 0x66543f, speckle(0x66543f, 18, false, 4));
  mat("water", 0x5fb0c4, waterTex, { roughness: 0.5 }); mat("cushion", 0xdedad2); mat("canvas", 0xb9b2a4); mat("bark", 0x5d4c3c);
  const leafy = { roughness: 1 };
  mat("leaf", 0x61823c, leafTex(0x61823c, 31), leafy); mat("leafB", 0x7b8f46, leafTex(0x7b8f46, 32), leafy); mat("spruce", 0x3f5f41, leafTex(0x3f5f41, 33), leafy);

  const B = {}, G = (m) => (B[m] ??= T0());
  let tris = 0;
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p.map((v) => v * FT), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  const dummy = new THREE.Object3D();
  const inst = (name, m, T, places) => {                                      // one part repeated: [u, h, v, turn, scale]
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0, k = 1], i) => { dummy.scale.setScalar(k); dummy.position.set(x * FT, y * FT, z * FT); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = "six-corners-peoples-gas-" + name; body.add(im); tris += T.p.length / 9 * places.length;
  };
  const part = (draw) => { const T = T0(); draw(T); return T; };
  const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const ringWall = (m, ring, y0, y1, out = 1) => {                            // the upright faces round a plan outline, facing out (or in)
    const s = area(ring) > 0 ? out : -out;
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 0.01) quad(G(m), [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [(b[1] - a[1]) / l * s, 0, -(b[0] - a[0]) / l * s]); });
  };
  // A level plate from a plan outline (and holes): its top, or its underside when down is set, and its outer edge if t
  const plate = (m, ring, y, { t = 0, edge = m, holes = [], down = false } = {}) => {
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = [ring, ...holes].flat(), T = G(m);
    for (const f of THREE.ShapeUtils.triangulateShape(V(ring), holes.map(V))) {
      let [a, b, c] = f.map((i) => all[i]);
      if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) !== down) [b, c] = [c, b];
      for (const q of [a, b, c]) { T.p.push(q[0], y, q[1]); T.u.push(q[0], q[1]); }
    }
    if (t) ringWall(edge, ring, y - t, y);
  };
  const rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  // ---------------------------------------------------------------- walls with openings
  const gr = rng(101);
  // A stretch of wall with rectangular holes [s0, s1, y0, y1], and the holes' reveals, `deep` feet
  const wall = (f, m, s0, s1, y0, y1, o = 0, holes = [], deep = 0.35) => {
    const hs = holes.filter((h) => h[1] > s0 && h[0] < s1), ys = [...new Set([y0, y1, ...hs.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) {
      const mid = (ys[i - 1] + ys[i]) / 2; let s = s0;
      for (const h of hs.filter((q) => q[2] < mid && q[3] > mid).sort((a, b) => a[0] - b[0])) { if (h[0] > s + 0.01) f.flat(G(m), s, h[0], ys[i - 1], ys[i], o); s = h[1]; }
      if (s1 > s + 0.01) f.flat(G(m), s, s1, ys[i - 1], ys[i], o);
    }
    if (deep) for (const [a, b, c, d] of hs) {
      const T = G("trim"), q = (p, n) => quad(T, ...p, n);
      q([f.at(a, c, o - deep), f.at(a, c, o), f.at(a, d, o), f.at(a, d, o - deep)], f.t); q([f.at(b, c, o - deep), f.at(b, c, o), f.at(b, d, o), f.at(b, d, o - deep)], f.m);
      q([f.at(a, c, o - deep), f.at(b, c, o - deep), f.at(b, c, o), f.at(a, c, o)], [0, 1, 0]); q([f.at(a, d, o - deep), f.at(b, d, o - deep), f.at(b, d, o), f.at(a, d, o)], [0, -1, 0]);
    }
  };
  // A window's lights, side by side, each a picture from the glass texture; under it a thin metal sill standing proud of the wall
  const lights = (f, [a, b, k], y0, y1, o, trim = true) => {
    const n = k.length, w = (b - a) / n;
    for (let i = 0; i < n; i++) { const c = (k[i] === "o" ? 8 : 0) + Math.floor(gr() * 8), u0 = c / NL + 0.0005, u1 = (c + 1) / NL - 0.0005; f.flat(G("glass"), a + i * w, a + (i + 1) * w, y0, y1, o - 0.35, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); }
    if (trim) { const T = G("trim"), e = 0.2;  f.bar(T, a - e, b + e, y0 - e, y0, o, o + 0.18); }
  };
  const shopLights = (f, a, b, y0, y1, n, o = 0) => { const w = (b - a) / n; for (let i = 0; i < n; i++) { const c = Math.floor(gr() * 8), u0 = c / 8 + 0.001, u1 = (c + 1) / 8 - 0.001; f.flat(G("shop"), a + i * w, a + (i + 1) * w, y0, y1, o, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); } };
  const door = (f, a, b, y1, o, leaves = 1, glazed = false) => {               // a door: leaf, frame, handle
    f.bar(G("trim"), a, b, 0.3, y1, o - 0.3, o + 0.04); const w = (b - a - 0.4) / leaves;
    for (let i = 0; i < leaves; i++) { const s = a + 0.2 + i * w; if (glazed) shopLights(f, s + 0.25, s + w - 0.25, 1, y1 - 0.5, 1, o + 0.06); else f.flat(G("unit"), s + w - 0.5, s + w - 0.35, 3, 4.2, o + 0.07); }
  };
  const cap = (f, s0, s1, y, o = 0) => { f.bar(G("coping"), s0, s1, y - 0.6, y, o - 1, o + 0.25); };
  // A balcony (or, at depth 0.5, a rail across a door): slab, rail panels, top rail
  const balcony = (f, c, w, y, o, deep = 4.6) => {
    const a = c - w / 2, b = c + w / 2, T = G("trim"), R = G("rail"), e = o + deep, r0 = y + 0.2, r1 = y + 3.5;
    if (deep > 1) f.bar(T, a, b, y - 0.55, y, o + 0.02, e);
    quad(R, f.at(a, r0, e - 0.1), f.at(b, r0, e - 0.1), f.at(b, r1, e - 0.1), f.at(a, r1, e - 0.1), f.n);
    if (deep > 1) for (const s of [a + 0.1, b - 0.1]) quad(R, f.at(s, r0, o), f.at(s, r0, e - 0.1), f.at(s, r1, e - 0.1), f.at(s, r1, o), f.t);
    beam(T, f.at(a, r1, e - 0.1), f.at(b, r1, e - 0.1), 0.2);
    if (deep > 1) for (const s of [a + 0.1, b - 0.1]) { beam(T, f.at(s, r1, o), f.at(s, r1, e - 0.1), 0.2); beam(T, f.at(s, y, e - 0.1), f.at(s, r1, e - 0.1), 0.2); }
  };
  const SILL = 1.5, HEAD = 8.1;
  const opening = (k, c, y) => [c - HALF[k], c + HALF[k], y + (k === "d" ? 0.3 : SILL), y + HEAD];
  const glaze = (f, k, c, y, o) => { const [a, b, lo, hi] = opening(k, c, y); lights(f, [a, b, LIGHTS[k]], lo, hi, o); };
  // A metal box standing `out` feet off the wall from h y0 to y1, its windows w: [kind, middle]; closed at the ends named in `ends`
  const whiteBox = (f, a, b, y0, y1, out, w, floor, ends = "ab") => {
    wall(f, "panel", a, b, y0, y1, out, w.map(([k, c]) => opening(k, c, floor)));
    for (const [k, c] of w) { glaze(f, k, c, floor, out); if (k === "d") balcony(f, c, 8.4, floor + 0.3, out, 0.5); }
    const T = G("panel"), C = G("coping");
    if (ends.includes("a")) quad(T, f.at(a, y0, 0), f.at(a, y0, out), f.at(a, y1, out), f.at(a, y1, 0), f.m);
    if (ends.includes("b")) quad(T, f.at(b, y0, 0), f.at(b, y0, out), f.at(b, y1, out), f.at(b, y1, 0), f.t);
    quad(C, f.at(a, y1, 0), f.at(b, y1, 0), f.at(b, y1, out), f.at(a, y1, out), [0, 1, 0]); quad(C, f.at(a, y0, 0), f.at(b, y0, 0), f.at(b, y0, out), f.at(a, y0, out), [0, -1, 0]);
  };

  // ---------------------------------------------------------------- Residential 1
  /*
   * One straight wall of the outline, p to q left to right from outside. ws: windows [kind, feet along it]; bx: its white boxes; floors:
   * how many; from: the lowest floor drawn. Gray siding fills the third floor over a box and the strips behind the f windows.
   */
  const aptWall = (p, q, ws, bx, { floors = 4, top = PAR, m = "brick", from = 0, y0 = F[from], entry = null, lowest = 0 } = {}) => {
    const f = frame(p, q), L = f.L, strips = ws.filter((w) => w[0] === "f").map((w) => [Math.max(0, w[1] - 4), Math.min(L, w[1] + 4)]);
    for (let i = from; i < floors; i++) {
      const lo = i === from ? y0 : F[i], hi = i < floors - 1 ? F[i + 1] : top - 0.6, grays = [...(i < lowest ? [] : strips), ...(i === 2 ? bx : [])], loading = (c) => i === 0 && p[1] === 297 && p[0] === 349 && c > 2 && c < 29,   // plain brick by the loading spaces
        here = ws.filter(([, c]) => !(entry && i < 2) && i >= lowest && !loading(c)), holes = here.map(([k, c]) => opening(k, c, F[i]));
      const cuts = [0, L, ...grays.flat(), ...(i === 1 ? bx.flat() : [])].filter((s) => s >= 0 && s <= L).sort((a, b) => a - b);
      for (let j = 1; j < cuts.length; j++) {
        const a = cuts[j - 1], b = cuts[j], mid = (a + b) / 2; if (b - a < 0.01) continue;
        if (i === 1 && bx.some((x) => mid > x[0] && mid < x[1])) continue;
        const gray = grays.some((x) => mid > x[0] && mid < x[1]), hs = holes.filter((h) => h[0] >= a - 0.02 && h[1] <= b + 0.02);
        if (gray && i === floors - 1 && strips.length) { wall(f, "fiber", a, b, lo, F[i] + 9.6, 0, hs); wall(f, m, a, b, F[i] + 9.6, hi); } else wall(f, gray ? "fiber" : m, a, b, lo, hi, 0, hs);
      }
      for (const [k, c] of here) if (!(i === 1 && bx.some((x) => c > x[0] && c < x[1]))) { glaze(f, k, c, F[i], 0); if (k === "d" && i > 0) balcony(f, c, 9.4, F[i] + 0.25, 0); }
    }
    for (const [a, b] of bx) whiteBox(f, a, b, 10.2, 23.7, 1.4, ws.filter((w) => w[1] > a && w[1] < b), F[1]);
    cap(f, 0, L, top);
    const rf = floors === 4 ? ROOF : LOWROOF; quad(G("roof"), f.at(0, rf, -1), f.at(L, rf, -1), f.at(L, top - 0.6, -1), f.at(0, top - 0.6, -1), f.n.map((v) => -v));
    return f;
  };
  const sideOf = (p, q) => {                                                   // which side of the building the wall from p to q (seen from outside) is on
    if (Math.abs(p[0] - q[0]) > 0.1 && Math.abs(p[1] - q[1]) > 0.1) return "";
    return p[1] === q[1] ? (q[0] < p[0] ? "N" : "S") : (q[1] < p[1] ? "E" : "W");
  };
  const pick = (T, B, p, q) => {                                               // the windows and boxes of a table that fall on that wall, as feet along it
    const ax = p[1] === q[1] ? 0 : 1, s = (c) => Math.abs(c - p[ax]), lo = Math.min(p[ax], q[ax]), hi = Math.max(p[ax], q[ax]);
    return [T.filter(([k, c]) => c - HALF[k] > lo + 0.2 && c + HALF[k] < hi - 0.2).map(([k, c]) => [k, s(c)]), B.filter(([a, b]) => a >= lo && b <= hi).map(([a, b]) => [s(a), s(b)].sort((x, y) => x - y))];
  };
  const isTall = (p, q) => { const d = sideOf(p, q); return Boolean(d) && pick(table[d], [], p, q)[0].some((w) => w[0] === "f"); };
  const edges = R1.map((q, i) => [R1[(i + 1) % R1.length], q]);
  edges.forEach(([p, q], i) => {
    const d = sideOf(p, q), len = Math.hypot(p[0] - q[0], p[1] - q[1]);
    if (p[1] === 607 && q[1] === 607) { aptWall(p, q, [["n", 22], ["n", 47]], [], { from: 3, y0: LOWROOF, m: "siding" }); return; }          // the fourth floor, set back over the wing
    if (p[0] >= 302 && q[0] >= 302 && Math.min(p[1], q[1]) >= 333 && Math.max(p[1], q[1]) <= 529) {                                          // over the deck: metal siding
      const ws = d === "E" ? [] : [12, 30, 42, 60, 72, 90, 102, 118].map((s, j) => [j % 2 ? "t" : "n", s]); aptWall(p, q, ws, [], { from: 2, y0: 24, m: "siding" }); return; }
    if (d === "E" && len > 25) { const [ws] = pick(table.E, [], p, q); aptWall(p, q, ws, [], { top: TALL, lowest: 1 }); return; }
    const tall = isTall(p, q) || (len < 7 && [edges[(i + 1) % edges.length], edges[(i + edges.length - 1) % edges.length]].some((e) => isTall(...e)));
    if (!d) { aptWall(p, q, [["t", len / 2]], []); return; }
    const [ws, bx] = d === "E" ? [[], []] : pick(table[d], BOX[d], p, q);
    aptWall(p, q, ws, bx, { top: tall ? TALL : PAR, entry: d === "N" && p[1] === 294 });
  });
  WING.forEach((q, i) => { const p = WING[(i + 1) % 4], d = sideOf(p, q); if (d === "N") return; aptWall(p, q, d === "E" ? [["n", 8], ["t", 20]] : pick(table[d], [], p, q)[0], [], { floors: 3, top: LOWPAR }); });
  { const f = frame([124, 607], [118.5, 607]); f.flat(G("brick"), 0, 5.5, 0, LOWPAR - 0.6); cap(f, 0, 5.5, LOWPAR); const g = frame([186.5, 607], [180.5, 607]); g.flat(G("brick"), 0, 6, 0, LOWPAR - 0.6); cap(g, 0, 6, LOWPAR); }
  COURT.forEach((p, i) => { const q = COURT[(i + 1) % COURT.length], d = sideOf(p, q), len = Math.hypot(p[0] - q[0], p[1] - q[1]); if (!d) aptWall(p, q, [["t", len / 2]], []); else aptWall(p, q, ...(len > 20 ? pick(table.C, BOX.C, p, q) : [[], []])); });
  plate("roof", R1, ROOF, { holes: [COURT] }); plate("roof", WING, LOWROOF);

  // the main entrance: a white two-story panel with a brick porch in front, on the north side
  { const f = frame([289, 294], [249.5, 294]), g = frame([281, 290], [249.5, 290]);
    wall(f, "panel", 0, 32, 0, 23.2, 1.6, [[21, 26.6, 16.6, 21.4]]); lights(f, [21, 26.6, "ff"], 16.6, 21.4, 1.6);
    quad(G("panel"), f.at(0, 0, -3), f.at(0, 0, 1.6), f.at(0, 23.2, 1.6), f.at(0, 23.2, -3), f.m); quad(G("panel"), f.at(32, 15, 0), f.at(32, 15, 1.6), f.at(32, 23.2, 1.6), f.at(32, 23.2, 0), f.t);
    quad(G("coping"), f.at(0, 23.2, -3), f.at(32, 23.2, -3), f.at(32, 23.2, 1.6), f.at(0, 23.2, 1.6), [0, 1, 0]);
    wall(g, "brick", 0, 31.5, 0, 15.3, 0, [[4, 12, 0.6, 9.6], [15, 21, 0.6, 9.6], [23, 29, 0.6, 9.6]]); shopLights(g, 4, 12, 0.6, 9.6, 2, -0.35); shopLights(g, 15, 21, 0.6, 9.6, 2, -0.35); shopLights(g, 23, 29, 0.6, 9.6, 2, -0.35);
    quad(G("brick"), g.at(0, 0, -4), g.at(0, 0, 0), g.at(0, 15.3, 0), g.at(0, 15.3, -4), g.m); quad(G("brick"), g.at(31.5, 0, -4), g.at(31.5, 0, 0), g.at(31.5, 15.3, 0), g.at(31.5, 15.3, -4), g.t);
    quad(G("roof"), g.at(0, 15.3, -4), g.at(31.5, 15.3, -4), g.at(31.5, 15.3, 0), g.at(0, 15.3, 0), [0, 1, 0]); cap(g, 0, 31.5, 15.9);
    const n = frame([253, 300.2], [253, 316.3]); n.flat(G("panel"), 0.2, 15.9, 0.02, 10.6, 0.12); shopLights(n, 2, 14, 0.7, 9.4, 3, 0.2); box(G("trim"), 231, 253, 10.8, 11.6, 299, 315.6);   // doors in the notch, under a canopy
    beam(G("trim"), [232, 0, 300], [232, 10.8, 300], 0.6); }

  // the parking deck: precast walls with metal fins, two levels over the ground one, a ramp well in the top level
  const DK = 24.4, DP = 28;
  { const e = frame([424.5, 529], [424.5, 333.5]), dr = [151, 175, 0.2, 13];
    wall(e, "precast", 0, e.L, 0, DP, 0, [dr], 1); e.flat(G("trim"), dr[0], dr[1], dr[2], dr[3], -0.9); for (let y = 2.3; y < 13; y += 2.1) e.bar(G("siding"), dr[0], dr[1], y, y + 0.15, -0.9, -0.8);
    inst("deck-fins", "fin", part((T) => box(T, 0, 1.1, 5, DP - 0.4, -0.16, 0.16, "xy")), Array.from({ length: 46 }, (_, i) => i).map((i) => [424.5, 0, 336.5 + i * 4.2]).filter((p) => p[2] < 353 || p[2] > 379));
    inst("deck-fins-door", "fin", part((T) => box(T, 0, 1.1, 14, DP - 0.4, -0.16, 0.16, "xy")), [0, 1, 2, 3, 4, 5].map((i) => [424.5, 0, 355 + i * 4.3]));
    cap(e, 0, e.L, DP + 0.3); quad(G("precast"), e.at(0, DK, -1), e.at(e.L, DK, -1), e.at(e.L, DP - 0.3, -1), e.at(0, DP - 0.3, -1), e.n.map((v) => -v));
    const well = rect(364, 405, 378, 435); plate("deck", rect(302.5, 424.5, 333.5, 529), DK, { holes: [well] });
    ringWall("precast", well, 12.5, DK + 3.2, -1); ringWall("precast", rect(363.2, 405.8, 377.2, 435.8), DK, DK + 3.2);
    for (const r of [rect(363.2, 405.8, 377.2, 378), rect(363.2, 405.8, 435, 435.8), rect(363.2, 364, 378, 435), rect(405, 405.8, 378, 435)]) plate("precast", r, DK + 3.2);
    quad(G("deck"), [364, 12.7, 378], [405, 12.7, 378], [405, 21, 435], [364, 21, 435], [0, 1, 0]);
    const stripe = (a, b, c, d) => plate("paint", rect(a, b, c, d), DK + 0.12);
    for (let v = 362; v < 506; v += 8.5) stripe(303.5, 321, v, v + 0.4); for (let v = 378; v < 488; v += 8.5) stripe(344.5, 361.5, v, v + 0.4); for (let u = 325; u < 402; u += 8.5) { stripe(u, u + 0.4, 335, 352); stripe(u, u + 0.4, 511, 528); } for (let v = 443; v < 505; v += 8.5) stripe(406.5, 423, v, v + 0.4);
    box(G("siding"), 303, 313, DK, 34, 508, 528.6, "xZy"); plate("roof", rect(303, 313, 508, 528.6), 34.02); box(G("siding"), 414, 423.2, DK, 34, 518, 528.6, "Zy"); }

  // rooftop: elevator overruns the elevations show, condensers in rows (assumed)
  for (const [a, b, c, d, h] of [[311, 344, 308, 320, 50.6], [262, 275, 312, 324, 51.4], [180, 192, 330, 343, 51.4], [150, 162, 560, 574, 51.4]]) { box(G("siding"), a, b, ROOF, h, c, d, "yY"); plate("roof", rect(a - 0.3, b + 0.3, c - 0.3, d + 0.3), h + 0.35, { t: 0.45, edge: "coping" }); }
  const cond = [];
  const rowOf = (a, b, c, step, along) => { for (let s = a; s <= b; s += step) cond.push(along ? [s, ROOF, c, 0] : [c, ROOF, s, 0]); };
  rowOf(350, 422, 311, 5.2, 1); rowOf(350, 422, 315.5, 5.2, 1); rowOf(200, 255, 345, 5.2, 1); rowOf(200, 255, 349.5, 5.2, 1); rowOf(350, 550, 155, 5.2, 0); rowOf(350, 550, 159.5, 5.2, 0); rowOf(365, 545, 284, 5.2, 0); rowOf(365, 545, 288.5, 5.2, 0); rowOf(300, 422, 548, 5.2, 1); rowOf(300, 422, 552.5, 5.2, 1);
  inst("condensers", "unit", part((T) => { box(T, -1.4, 1.4, 0.4, 3.2, -1.4, 1.4, "yY"); quad(T, [-1.4, 3.2, -1.4], [1.4, 3.2, -1.4], [1.4, 3.2, 1.4], [-1.4, 3.2, 1.4], [0, 1, 0]); }), cond);
  inst("condenser-fans", "trim", part((T) => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, b = a + Math.PI / 4; T.p.push(0, 3.35, 0, Math.cos(b), 3.35, Math.sin(b), Math.cos(a), 3.35, Math.sin(a)); T.u.push(0, 0, 1, 0, 0, 1); } }), cond);

  // ---------------------------------------------------------------- Residential 2: homes with their own doors, 2 and 3 stories
  const A0 = 15.5, A1 = 74, V0 = 306, V1 = 549.5, G2 = [0, 11.6, 23.4], R2 = 25, P2 = 29, R3 = 34, P3 = 38, TOPS = [[327, 355.5], [396.5, 452], [472, 528]];
  const LOWW = "n310.5 n317 n324.5 n330 t336 n343.8 t351 t359.5 n367 n374.3 n379 n385 n393.5 t401 n408.4 n415.5 n421.5 t428.5 n434.4 n440.5 t447.5 t456 n463.5 n469.8 n475.5 t481 n488.7 t495.5 t504.5 n511.5 t519.5 n525.3 n531 n537 t543.3".split(" ").map((w) => [w[0], +w.slice(1)]);
  const TOPW = "n330 t336 n343 t350.5 t401 n408.4 n415.5 n421.5 n427.5 t434 n440.8 t447.5 n475 t481 n487.5 t495 n502.5 n508 n513.2 t519.5 n525.3".split(" ").map((w) => [w[0], +w.slice(1)]);
  const WB = [[V0, 321.8], [340.3, 370.4], [381.6, 411.8], [437.2, 467], [485.3, 515], [533.7, V1]];
  for (const west of [1, 0]) {
    const f = west ? frame([A0, V0], [A0, V1]) : frame([A1, V1], [A1, V0]), s = (v) => (west ? v - V0 : V1 - v), span = (a, b) => [s(a), s(b)].sort((x, y) => x - y), L = f.L;
    wall(f, "brick", 0, L, 0, 10.4, 0, LOWW.map(([k, c]) => opening(k, s(c), 0)));
    for (const [k, c] of LOWW) glaze(f, k, s(c), 0, 0);
    let at = V0; const mids = [];
    for (const [a, b] of [...WB, [V1, V1]]) { if (a > at + 0.1) mids.push([at, a]); at = b; }
    for (const [a, b] of mids) { const cuts = [a, b, ...TOPS.flat().filter((v) => v > a && v < b)].sort((x, y) => x - y);   // between the boxes: brick under a third floor, gray siding elsewhere
      for (let j = 1; j < cuts.length; j++) { const [c, d] = [cuts[j - 1], cuts[j]], up = TOPS.some((t) => (c + d) / 2 > t[0] && (c + d) / 2 < t[1]), hs = LOWW.filter((w) => w[1] > c && w[1] < d);
        wall(f, up ? "brick" : "fiber", ...span(c, d), 10.4, 23.2, 0, hs.map(([k, v]) => opening(k, s(v), G2[1]))); for (const [k, v] of hs) { glaze(f, k, s(v), G2[1], 0); if (k === "t") balcony(f, s(v), 7.4, G2[1] + 0.3, 0, 3.6); } } }
    for (const [a, b] of WB) { const lo = a === V0 ? a - 1.4 : a, hi = b === V1 ? b + 1.4 : b; whiteBox(f, ...span(lo, hi), 10.4, 23.8, 1.4, LOWW.filter((w) => w[1] > a && w[1] < b).map(([k, v]) => [k, s(v)]), G2[1]); }
    const up = [V0, ...TOPS.flat(), V1];
    for (let j = 1; j < up.length; j++) { const hs = j % 2 ? [] : TOPW.filter((w) => w[1] > up[j - 1] && w[1] < up[j]), t = j % 2 ? P2 : P3, sp = span(up[j - 1], up[j]);
      wall(f, j % 2 ? "fiber" : "brick", ...sp, 23.2, t - 0.6, 0, hs.map(([k, v]) => opening(k, s(v), G2[2]))); for (const [k, v] of hs) glaze(f, k, s(v), G2[2], 0); cap(f, ...sp, t);
      const r = j % 2 ? R2 : R3; quad(G("roof"), f.at(sp[0], r, -1), f.at(sp[1], r, -1), f.at(sp[1], t - 0.6, -1), f.at(sp[0], t - 0.6, -1), f.n.map((v) => -v)); }
  }
  for (const north of [1, 0]) {                                                 // the two ends
    const f = north ? frame([A1, V0], [A0, V0]) : frame([A0, V1], [A1, V1]), L = f.L, w1 = [["n", 8], ["t", 20.5], ["t", 37.5], ["n", 50.5]];
    wall(f, "brick", 0, L, 0, 10.4, 0, w1.map(([k, c]) => opening(k, c, 0))); for (const [k, c] of w1) glaze(f, k, c, 0, 0);
    wall(f, "fiber", 15.4, 25.4, 10.4, 23.2, 0, [opening("t", 20.5, G2[1])]); wall(f, "brick", 25.4, 43.8, 10.4, 23.2, 0, [opening("t", 37.5, G2[1])]); glaze(f, "t", 20.5, G2[1], 0); glaze(f, "t", 37.5, G2[1], 0); balcony(f, 37.5, 7.4, G2[1] + 0.3, 0, 3.6);
    whiteBox(f, 0, 15.4, 10.4, 23.8, 1.4, [["n", 8]], G2[1], "b"); whiteBox(f, 43.8, L, 10.4, 23.8, 1.4, [["n", 50.5]], G2[1], "a");
    f.flat(G("fiber"), 0, L, 23.2, P2 - 0.6); cap(f, 0, L, P2); quad(G("roof"), f.at(0, R2, -1), f.at(L, R2, -1), f.at(L, P2 - 0.6, -1), f.at(0, P2 - 0.6, -1), f.n.map((v) => -v));
  }
  { const up = [V0, ...TOPS.flat(), V1];
    for (let j = 1; j < up.length; j++) plate("roof", rect(A0, A1, up[j - 1], up[j]), j % 2 ? R2 : R3);
    for (const [a, b] of TOPS) for (const f of [frame([A1, a], [A0, a]), frame([A0, b], [A1, b])]) { f.flat(G("siding"), 0, f.L, R2, P3 - 0.6); cap(f, 0.3, f.L - 0.3, P3); quad(G("roof"), f.at(0, R3, -1), f.at(f.L, R3, -1), f.at(f.L, P3 - 0.6, -1), f.at(0, P3 - 0.6, -1), f.n.map((v) => -v));
      for (const c of [14, 44]) { f.flat(G("glass"), c - 2.6, c + 2.6, R2 + 0.6, R2 + 7.4, 0.12, [[0.0005, 0], [0.062, 0], [0.062, 1], [0.0005, 1]]); f.bar(G("trim"), c - 2.9, c + 2.9, R2 + 7.4, R2 + 7.8, 0, 0.3); } }
    const c2 = []; for (const [a, b] of TOPS) for (let v = a + 5; v < b - 4; v += 5.6) c2.push([41.5, R3, v, 0], [47.5, R3, v, 0]);
    inst("condensers-2", "unit", part((T) => box(T, -1.4, 1.4, 0.3, 3, -1.4, 1.4, "y")), c2); }

  // ---------------------------------------------------------------- the shops
  // Parts of a shop front, in feet along it: S glass with an awning and gray piers, O a plain opening in brick, P a white portal, D a service door
  const TOPR = 23.6, SF = 12.3;
  const shopWall = (p, q, parts = [], m = "brick") => {
    const f = frame(p, q), L = f.L, holes = [];
    const run = (a, b, y0, y1, o) => shopLights(f, a, b, y0, y1, Math.max(2, Math.round((b - a) / 5)), o);
    const awning = (a, b, o, deep = 4.5) => { f.bar(G("trim"), a, b, 13.1, 13.7, o, o + deep); for (let s = a + 1.5; s < b; s += 8) beam(G("trim"), f.at(s, 13.6, o + deep - 0.4), f.at(s, 16.6, o + 0.05), 0.14); };
    for (const [k, a, b] of parts) {
      if (k === "S") { const n = Math.max(1, Math.round((b - a) / 19)), w = (b - a) / n; for (let i = 0; i < n; i++) holes.push([a + i * w + (i ? 1.5 : 0), a + (i + 1) * w - (i < n - 1 ? 1.5 : 0), 0.4, SF]); awning(a - 0.6, b + 0.6, 0);
        for (let i = 1; i < n; i++) f.bar(G("fiber"), a + i * w - 1.6, a + i * w + 1.6, 0, 13.1, 0, 0.18); }
      if (k === "O") holes.push([a, b, 0.4, SF]);
      if (k === "D") f.bar(G("siding"), a, b, 0.3, 8, 0, 0.12);
    }
    const P = parts.filter((x) => x[0] === "P"), cuts = [0, ...P.flatMap((x) => [Math.max(0, x[1]), Math.min(L, x[2])]), L];
    for (let i = 1; i < cuts.length; i += 2) if (cuts[i] - cuts[i - 1] > 0.05) wall(f, m, cuts[i - 1], cuts[i], 0, TOPR - 0.6, 0, holes, 0.6);
    for (const h of holes) run(h[0], h[1], h[2], h[3], -0.5);
    for (const [, a, b] of P) {                                                 // the portal: white frame 2 ft proud, siding and glass set back in it
      const o = 2, t = 26.4, x0 = a + 4, x1 = b - 4, y = 20.6, T = G("panel");
      wall(f, "panel", a, b, 0, t, o, [[x0, x1, -0.01, y]], 0);
      quad(T, f.at(a, 0, 0), f.at(a, 0, o), f.at(a, t, o), f.at(a, t, 0), f.m); quad(T, f.at(b, 0, 0), f.at(b, 0, o), f.at(b, t, o), f.at(b, t, 0), f.t);
      quad(T, f.at(x0, 0, -1), f.at(x0, 0, o), f.at(x0, y, o), f.at(x0, y, -1), f.t); quad(T, f.at(x1, 0, -1), f.at(x1, 0, o), f.at(x1, y, o), f.at(x1, y, -1), f.m); quad(T, f.at(x0, y, -1), f.at(x1, y, -1), f.at(x1, y, o), f.at(x0, y, o), [0, -1, 0]);
      quad(G("coping"), f.at(a, t, -1.2), f.at(b, t, -1.2), f.at(b, t, o), f.at(a, t, o), [0, 1, 0]); f.flat(T, a, b, TOPR - 2, t, -1.2); const ba = f.n.map((v) => -v); quad(T, f.at(a, TOPR - 3, -1.2), f.at(b, TOPR - 3, -1.2), f.at(b, t, -1.2), f.at(a, t, -1.2), ba);
      quad(T, f.at(a, 19, -1.2), f.at(a, 19, 0), f.at(a, t, 0), f.at(a, t, -1.2), f.m); quad(T, f.at(b, 19, -1.2), f.at(b, 19, 0), f.at(b, t, 0), f.at(b, t, -1.2), f.t);
      f.flat(G("fiber"), x0, x1, SF + 0.8, y, -0.98); run(x0, x1, 0.4, SF, -0.95); f.bar(G("trim"), x0, x1, SF, SF + 0.8, -0.98, -0.7); f.bar(G("trim"), x0, x1, 13.2, 13.8, -0.9, 3.2); f.flat(G("trim"), x0, x1, 0, 0.4, -0.95);
    }
    for (let i = 1; i < cuts.length; i += 2) if (cuts[i] - cuts[i - 1] > 0.05) { cap(f, cuts[i - 1], cuts[i], TOPR); quad(G("roof"), f.at(cuts[i - 1], 19.4, -1), f.at(cuts[i], 19.4, -1), f.at(cuts[i], TOPR - 0.6, -1), f.at(cuts[i - 1], TOPR - 0.6, -1), f.n.map((v) => -v)); }
  };
  const shop = (ring, fronts, units) => {                                       // ring clockwise from above; fronts[i] is the wall from point i+1 to point i, left to right from outside
    ring.forEach((q, i) => shopWall(ring[(i + 1) % ring.length], q, fronts[i] || []));
    plate("roof", ring, 19.4); units.forEach(([u, v]) => { box(G("unit"), u - 4, u + 4, 19.9, 24.4, v - 2.6, v + 2.6, "y"); box(G("trim"), u - 3.2, u + 3.2, 24.4, 24.7, v - 1.9, v + 1.9, "y"); box(G("unit"), u + 4, u + 6.4, 19.9, 22.6, v - 1.6, v + 1.6, "yx"); });
  };
  shop([[302, 3], [441, 3], [466, 69], [468.5, 69], [468.5, 96.5], [432, 96.5], [432, 90], [302, 90]],                                      // A
    { 0: [["S", 19, 104], ["O", 111.4, 131.4]], 4: [["D", 8, 14], ["D", 20, 28]], 6: [["S", 12, 118]], 7: [["P", 0.05, 30], ["S", 38, 80]] }, [[330, 28], [360, 60], [395, 30], [425, 62], [340, 62]]);
  shop([[93.8, 3], [233.3, 3], [233.3, 59], [93.8, 59]], { 0: [["P", 0.05, 30.7], ["S", 34, 108], ["O", 114.8, 134.8]], 1: [["O", 6, 24]], 2: [["S", 10, 88], ["P", 104, 134]], 3: [["O", 18, 48]] }, [[118, 32], [155, 30], [190, 32], [218, 30]]);   // B
  shop([[3, 3], [71.4, 3], [71.4, 59], [3, 59]], { 0: [["S", 4.5, 36], ["P", 39.4, 68.35]], 1: [["O", 18, 48]], 2: [["S", 26, 62], ["D", 8, 13]], 3: [["O", 6, 26], ["S", 34, 51]] }, [[28, 34], [52, 30]]);   // C
  shop([[3, 105], [51.6, 105], [51.6, 232.6], [3, 232.6]], { 1: [["S", 12, 100]], 2: [["P", 0.05, 27], ["O", 31, 45]], 3: [["O", 5, 25.5], ["S", 34, 95], ["P", 97, 127.5]], 0: [["D", 10, 16]] }, [[27, 128], [27, 165], [27, 202]]);   // D
  for (const r of [[2.5, 51.6, 84.7, 85.7], [2.5, 3.5, 85.7, 105], [50.6, 51.6, 85.7, 92]]) { box(G("brick"), r[0], r[1], 0, 8, r[2], r[3], "yY"); plate("coping", rect(r[0] - 0.15, r[1] + 0.15, r[2] - 0.15, r[3] + 0.15), 8.25, { t: 0.3 }); }   // the trash enclosure

  // ---------------------------------------------------------------- ground
  const WK = 0.65, LW = 0.42, AS = 0.2;
  const ground = (m, ring, y, holes) => plate(m, ring, y, { t: y, edge: m === "asphalt" ? "asphalt" : "walk", holes });
  ground("walk", [[-17, -18], [436, -18], [442.7, 0], [473, 84], [471, 84], [466, 69], [441, 3], [302, 3], [302, 90], [432, 90], [432, 96.6], [438.5, 96.6], [438.5, 193], [437.6, 195], [436, 195], [435, 193], [435, 140], [433.5, 131], [427, 118.5], [415, 108.5], [402, 104.8],
    [300, 104.8], [292, 103], [285, 97], [282, 88], [282.5, -8], [257, -8], [257, 66], [254, 77], [245, 86], [236, 88], [224, 88], [220, 86], [219, 82], [219, 70.5], [103, 70.5], [103, 86], [101, 87.8], [88, 91], [51.7, 91], [51.7, 107], [58, 107], [63, 109.5], [65.5, 114], [66, 118], [66, 238], [64, 245], [58, 250.5], [50, 252], [-17, 252]], WK,
    [rect(3, 71.4, 3, 59), rect(93.8, 233.3, 3, 59), rect(2.5, 51.6, 84.7, 232.6), ...[[10, 92], [96, 158], [162, 240]].map(([a, b]) => rect(a, b, -14, -6)), rect(296, 425, -14, -6), ...[[2, 58], [66, 122], [126, 226]].map(([a, b]) => rect(-14, -6, a, b))]);
  const bed = (r, m = "lawn") => plate(m, r, LW);
  for (const [a, b] of [[10, 92], [96, 158], [162, 240], [296, 425]]) bed(rect(a, b, -14, -6)); for (const [a, b] of [[2, 58], [66, 122], [126, 226]]) bed(rect(-14, -6, a, b));
  const EAST = [[465.5, 275], [465.5, 354], [471, 378], [471, 526.5]];            // the east lane's outer curb
  if (parking) ground("asphalt", [[-17, 251], [50, 251], [60, 240], [60, 106], [3.5, 106], [3.5, 85.7], [100, 85.7], [100, 69], [222, 69], [222, 80], [240, 80], [251, 70], [251, -7.98], [284, -7.98], [284, 92], [300, 102], [400, 102], [434, 112], [434, 96.6], [455, 96.6], [455, 178],
    [471.5, 178], [471.5, 243], [455, 245], [462, 256], [466, 266], ...EAST, [423.6, 526.5], [423.6, 352], [438, 340], [438, 290], [221, 284], [221, 293], [196, 293], [196, 284], [-17, 284]], AS);
  else { ground("asphalt", [[-17, 251], [462, 251], [466, 266], ...EAST, [441, 526.5], [441, 284], [-17, 284]], AS); ground("asphalt", rect(196, 221, 284, 293), AS); ground("asphalt", rect(256, 284, -7.98, 95), AS); ground("asphalt", rect(423.6, 441, 352, 376.5), AS); }
  const paint = (r) => plate("paint", r, AS + 0.15), turf = (r) => plate("lawn", r, WK + 0.08, { t: 0.55, edge: "walk" }), kerb = (r) => plate("walk", r, WK, { t: 0.5 });
  // A crossing from a to b, `wide` feet across: bars 2 ft wide, 4 ft apart, lying along the way the cars go
  const crossing = (a, b, wide) => { const f = frame(a, b), p = (s, o) => { const q = f.at(s, 0, o); return [q[0], q[2]]; }; for (let s = 1; s < f.L - 1.5; s += 4) paint([p(s, -wide / 2), p(s + 2, -wide / 2), p(s + 2, wide / 2), p(s, wide / 2)]); };
  crossing([60, 252], [60, 275.4], 5.5); crossing([231.4, 252], [231.4, 275.4], 5.5); plate("paver", rect(-7, -1, 252.02, 275.4), AS + 0.3, { t: 0.3 });   // the last: the raised crossing on Kilpatrick's sidewalk
  // The drive's south side: planted strips, the drop-off between them, two accessible stalls, the loading pocket, the curve into the east lane
  kerb([[-17, 275.5], [0, 275.5], [0, 283.5], [196, 283.5], [196, 286], [0.02, 286], [-17, 286]]); kerb([[56.5, 275.4], [63, 275.4], [63, 283.5], [56.5, 283.5]]);
  turf([[0, 275.5], [56.4, 275.5], [56.4, 283.4], [0, 283.4]]); turf([[63.1, 275.5], [68, 275.5], [78, 283.4], [63.1, 283.4]]); turf([[108.5, 283.4], [117, 275.5], [132, 275.5], [143, 283.4]]);
  turf([[181.5, 283.4], [189, 275.5], [194, 275.5], [196, 278], [196, 283.4]]); kerb([[221, 286], [221, 278], [223.5, 275.5], [234, 275.5], [234, 286]]);
  turf(rect(234.1, 289.5, 275.5, 286)); kerb(rect(289.6, 349, 284.5, 286)); turf([[349, 286], [349, 283], [354, 275.5], [412, 275.5], [422, 277], [430, 281], [435, 286]]);
  turf([[423.6, 333.6], [439.6, 333.6], [439.6, 343], [436.5, 350], [431, 352], [423.6, 352]]);
  // the lot's east edge: planted, from the last stalls down to the lawn behind the deck
  turf([[475, 242], [451, 242], [448.5, 245], [449, 250], [452, 253.5], [460, 259], [464.5, 267], ...EAST, [475.4, 526.5]]); turf(rect(423.6, 475.4, 526.5, 529.05));
  turf(rect(251.2, 256.4, 4, 60)); turf(rect(283.2, 288.6, 4, 86)); turf(rect(1, 52, 242, 250.8));
  // Residential 1 and 2's grounds: one lawn with the walks laid on it, down to the lot lines
  const sidewalk = [[-17, 286], [0, 286], [0, 565.7], [204.9, 739.2], [196, 749.5], [-17, 572]];
  ground("walk", sidewalk, WK, [[[-14, 292], [-6, 292], [-6, 372], [-14, 372]], [[-14, 380], [-6, 380], [-6, 460], [-14, 460]], [[-14, 468], [-6, 468], [-6, 548], [-14, 548]], ...[[18, 60], [66, 108], [114, 156], [162, 200]].map(([a, b]) => { const w = (s, o) => [s * 0.763 - o * 0.646, 565.7 + s * 0.646 + o * 0.763]; const k = 1.31; return [w(a * k, 5), w(b * k, 5), w(b * k, 9.6), w(a * k, 9.6)]; })]);
  for (const [a, b] of [[292, 372], [380, 460], [468, 548]]) bed(rect(-14, -6, a, b));
  for (const [a, b] of [[18, 60], [66, 108], [114, 156], [162, 200]]) { const w = (s, o) => [s * 0.763 - o * 0.646, 565.7 + s * 0.646 + o * 0.763], k = 1.31; bed([w(a * k, 5), w(b * k, 5), w(b * k, 9.6), w(a * k, 9.6)]); }
  plate("lawn", [[0.02, 286], [196, 286], [196, 293], [221, 293], [221, 286], [435, 286], [438, 291], [439.6, 298], [439.6, 333.5], [429.5, 333.5], [423.5, 333.5], [423.5, 529.1], [475, 529.1], [475.5, 609.8], [314.5, 610], [204.9, 739.2], [0.02, 565.7]], LW, { t: LW, edge: "walk", holes: [COURT.map((p) => p)] });
  plate("lawn", COURT, LW);
  const path = (a, b, c, d) => plate("walk", rect(a, b, c, d), WK, { t: 0.3 });
  for (const r of [[6, 195.9, 286.05, 289.5], [221.1, 434, 286.05, 289.5], [190, 195.9, 289.5, 293.05], [221.1, 249, 289.5, 293.05], [190, 249, 293.05, 297.5], [88, 97, 289.5, 602], [205, 249, 297.5, 316], [250, 440, 289.5, 290], [433, 438, 291, 332], [97, 112, 344, 351], [77, 102, 602, 620], [200, 284, 592.5, 607], [286, 432, 572.5, 588], [433, 438, 573, 596], [310, 438, 596, 600], [0.05, 77, 552, 556]]) path(...r);
  plate("walk", [[88, 620], [97, 620], [97, 641], [88, 633.5]], WK, { t: 0.3 }); plate("walk", [[284.6, 592], [289, 592], [310, 600], [306, 604], [240, 684], [235.5, 680], [294, 607], [284.6, 603]], WK, { t: 0.3 });
  // each home's walk, stoop and low planted yard, both sides of Residential 2, and Residential 1's patios on the west
  const doors = [317, 330, 343.8, 367, 379, 393.5, 415.5, 434.4, 463.5, 475.5, 488.7, 511.5, 525.3, 537];
  for (const v of doors) { path(0.05, 15.4, v - 1.6, v + 1.6); path(74.1, 87.9, v - 1.6, v + 1.6); for (const [a, b] of [[12.4, 15.3], [74.2, 77]]) box(G("precast"), a, b, 0.5, 1.1, v - 2, v + 2, "y"); }
  for (const v of [364, 379, 407, 427, 452, 487, 518, 538, 564, 584]) path(110, v > 435 && v < 504 ? 118.9 : 121.9, v - 5, v + 5);
  // fences: iron pickets with posts, 4 ft high
  const fence = (a, b, h = 4) => { const f = frame(a, b); quad(G("rail"), f.at(0, WK + 0.2, 0), f.at(f.L, WK + 0.2, 0), f.at(f.L, WK + h, 0), f.at(0, WK + h, 0), f.n); beam(G("trim"), f.at(0, WK + h, 0), f.at(f.L, WK + h, 0), 0.18); const n = Math.max(1, Math.round(f.L / 8)); for (let i = 0; i <= n; i++) beam(G("trim"), f.at(i * f.L / n, 0.3, 0), f.at(i * f.L / n, WK + h + 0.2, 0), 0.25); };
  for (const [u, lo, hi] of [[4, 292, 552], [86, 306, 550]]) { let at = lo; for (const v of [...doors, 999]) { const e = v > 900 ? hi : v - 2; if (e - at > 1.5) fence([u, at], [u, e]); at = v + 2; } }
  fence([4, 292], [82, 292]); fence([103, 292], [204, 292]); fence([1.5, 565], [76, 628], 5); fence([99, 648], [203, 736], 5); fence([205.5, 736], [313.5, 609], 5); fence([315, 608.5], [474, 608.5], 5);
  // the two gateways to the private walk between the buildings: brick posts and a metal head, no lettering
  for (const [v, a, b] of [[298, 84, 102], [612, 78, 102]]) { for (const u of [a, b]) { box(G("brick"), u - 1.3, u + 1.3, 0.4, 17, v - 1.3, v + 1.3, "yY"); plate("coping", rect(u - 1.5, u + 1.5, v - 1.5, v + 1.5), 17.4, { t: 0.5 }); } box(G("trim"), a + 1.3, b - 1.3, 14.4, 15.4, v - 0.5, v + 0.5, "xX"); fence([a + 1.3, v], [(a + b) / 2 - 2.5, v], 7); fence([(a + b) / 2 + 2.5, v], [b - 1.3, v], 7); }

  // the courtyard: pool terrace, loungers, umbrellas; the lawn's shelters by Milwaukee Ave
  plate("paver", rect(208, 251, 443, 508), WK + 0.1, { t: 0.4 }); plate("paver", rect(206, 257, 400, 428), WK + 0.1, { t: 0.4 }); path(228, 235, 384.2, 400); path(228, 235, 428, 443); path(228, 235, 508, 524.3);
  plate("walk", rect(221.5, 242.5, 455.5, 498.5), WK + 0.35, { t: 0.3, holes: [rect(223.5, 240.5, 457.5, 496.5)] }); plate("water", rect(223.5, 240.5, 457.5, 496.5), WK + 0.25);
  const lounge = []; for (let v = 459; v < 497; v += 4.6) lounge.push([215, WK + 0.1, v, 0], [247, WK + 0.1, v, Math.PI]);
  inst("loungers", "cushion", part((T) => { box(T, -1.2, 3, 0.9, 1.25, -1, 1, "y"); quad(T, [-1.2, 1.25, -1], [-1.2, 1.25, 1], [-3, 2.7, 1], [-3, 2.7, -1], [0.6, 0.8, 0]); for (const x of [-1, 2.8]) box(T, x - 0.1, x + 0.1, 0, 0.9, -0.9, 0.9, "yY"); }), lounge);
  const shade8 = part((T) => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, b = a + Math.PI / 4, c = (t) => [Math.cos(t) * 4.4, 7.4, Math.sin(t) * 4.4]; quad(T, [0, 9, 0], c(b), c(a), [0, 9, 0], [Math.cos(a + 0.39) * 0.3, 1, Math.sin(a + 0.39) * 0.3]); quad(T, [0, 8.9, 0], c(a), c(b), [0, 8.9, 0], [0, -1, 0]); } });
  const parasols = [[212, 450], [247, 450], [212, 503], [247, 503], [213, 408], [250, 420], [78, 72], [84, 60 + 14], [242, 24], [242, 44], [84, 24], [84, 44]].map(([u, v]) => [u, WK, v]);
  inst("parasols", "canvas", shade8, parasols); inst("parasol-poles", "trim", part((T) => { beam(T, [0, 0, 0], [0, 9, 0], 0.22); box(T, -1.5, 1.5, 2.3, 2.5, -1.5, 1.5); }), parasols);
  for (const [u, v, r] of [[60, 570, 0], [241, 628, 0.75]]) { const c = Math.cos(r), s = Math.sin(r), at = (x, y, z) => [u + x * c - z * s, y, v + x * s + z * c]; plate("paver", [[-12, -11], [12, -11], [12, 11], [-12, 11]].map(([x, z]) => { const p = at(x, 0, z); return [p[0], p[2]]; }), WK + 0.12, { t: 0.4 });
    for (const [x, z] of [[-7, -7], [7, -7], [7, 7], [-7, 7]]) beam(G("trim"), at(x, WK, z), at(x, 10, z), 0.5); for (let x = -8; x <= 8; x += 2) beam(G("fin"), at(x, 10.6, -8.5), at(x, 10.6, 8.5), 0.45); for (const z of [-7, 7]) beam(G("trim"), at(-8.5, 10.1, z), at(8.5, 10.1, z), 0.55); }

  // the surface lots, traced from the approved site plan: stalls 8.5 x 18 ft, islands, accessible stalls, the walk through the middle
  if (parking) {
    const st = (a, b, c, d) => paint(rect(a, b, c, d)), W = 0.35, TOP = 121.3, END = 242, P8 = (END - TOP) / 14, TOP2 = 138.2, P12 = (END - TOP2) / 12;
    // An island with its two outer corners rounded: n rounds the north side, s the south side (feet of radius)
    const isl = (a, b, c, d, n = 0, z = 0) => {
      const arc = (u, v, r, t) => r ? [0, 1, 2, 3, 4].map((i) => { const q = (t + i / 4) * Math.PI / 2; return [u + Math.cos(q) * r, v + Math.sin(q) * r]; }) : [[u, v]];
      return [...arc(a + n, c + n, n, 2), ...arc(b - n, c + n, n, 3), ...arc(b - z, d - z, z, 0), ...arc(a + z, d - z, z, 1)];
    };
    // Lines between stalls `from` to `to` of a row whose first line is at v0
    const lines = (a, b, v0, p, from, to) => { for (let i = from; i <= to; i++) st(a, b, v0 + i * p - W / 2, v0 + i * p + W / 2); };
    // Diagonal hatching clipped to a rectangle, and the square that marks an accessible stall
    const hatch = (a, b, c, d) => { for (let k = a + c + 2; k < b + d; k += 3) { const cut = (t) => { const u0 = Math.max(a, t - d), u1 = Math.min(b, t - c); return [[u0, t - u0], [u1, t - u1]]; }, [p, q] = cut(k), [r, e] = cut(Math.min(k + 0.7, b + d - 0.01)); paint([p, q, e, r]); } st(a, a + W, c, d); st(b - W, b, c, d); st(a, b, c, c + W); st(a, b, d - W, d); };
    const badge = (u, v) => plate("access", rect(u - 2.3, u + 2.3, v - 2.3, v + 2.3), AS + 0.16);
    // the west half: two double rows and a single one
    for (const [u, mid] of [[107.8, true], [167.8, false]]) {
      st(u - W / 2, u + W / 2, TOP, END); lines(u - 18, u + 18, TOP, P8, 1, 13);
      turf(isl(u - 17, u + 17, TOP - 9.2, TOP, 7)); turf(isl(u - 17, u + 17, END, END + 9.4, 0, 7)); if (mid) turf(isl(u - 18, u + 18, TOP + 7 * P8, TOP + 8 * P8, 2.5, 2.5));
    }
    lines(210, 228, TOP, P8, 1, 13); st(228, 228.4, TOP, END);
    turf([[211, TOP], [211, 118], [214, 114], [219, 112.1], [228.4, 113], [228.4, TOP]]); turf([[228.4, END], [211, END], [211.5, 246], [215, 250], [219, 251.4], [228.4, 251.4]]); turf([[228.4, TOP + 7 * P8], [212, TOP + 7 * P8], [210, 183.6], [210, 188.3], [212, TOP + 8 * P8], [228.4, TOP + 8 * P8]]);
    kerb(rect(228.4, 234.3, 113, 251.4)); turf([[234.4, 116], [238, 119], [241, 124], [242.6, 131], [242.6, 240], [241.5, 246], [238, 250], [234.4, 251.4]]);   // the walk through the lot and its planted side
    // the east half
    st(283.7 - W / 2, 283.7 + W / 2, TOP2, END); lines(265.7, 301.7, TOP2, P12, 1, 11); turf(isl(266.7, 300.7, TOP2 - 9.2, TOP2, 7)); turf(isl(265.7, 301.7, TOP2 + 5 * P12, TOP2 + 6 * P12, 2.5, 2.5)); turf(isl(266.7, 300.7, END, END + 9.4, 0, 7));
    st(343.8 - W / 2, 343.8 + W / 2, TOP2 + P12, END); lines(325.8, 361.8, TOP2, P12, 2, 11); turf(isl(325.8, 341, TOP2 - 10, TOP2)); turf(isl(346.6, 361.8, TOP2 - 10, TOP2)); kerb(rect(341.02, 346.58, TOP2 - 10, TOP2)); turf(isl(326.8, 360.8, END, END + 9.4, 0, 7));
    for (const [a, b] of [[325.8, 343.6], [344, 361.8]]) { hatch(a, b, TOP2 + 0.1, TOP2 + P12); badge((a + b) / 2, TOP2 + 1.5 * P12); }
    lines(385, 403, TOP2, P12, 1, 11); st(402.7, 403, TOP2, END);
    turf([[387.5, TOP2], [387.5, 134], [391, 130], [397, 128.8], [403, 130], [409, 134], [412.5, 140], [413, 146], [413, 236], [412, 243], [408, 248.5], [401, 251.4], [393, 251], [389, 248], [387.5, 244], [387.5, END], [403, END], [403, TOP2]]);
    // behind the shops: accessible stalls at both ends of two aisles, then eight more
    for (const [a, b] of [[111, 119.5], [135, 143.5]]) hatch(a, b, 70.6, 88); for (const u of [107, 123.4, 131.2, 147.5]) badge(u, 79); st(127.1, 127.45, 70.6, 88); for (let i = 0; i < 8; i++) st(151.5 + i * 8.44, 151.85 + i * 8.44, 70.6, 88);
    // by the loading dock: its apron, the trash enclosure, seven stalls
    kerb([[454, 96.7], [471, 96.7], [471, 181], [456, 181], [454, 179]]); turf(rect(459, 474.2, 143, 180.8)); st(438.6, 454, 168, 168.4); for (let i = 1; i < 7; i++) st(453, 471, 181 + i * 8.7, 181.35 + i * 8.7); kerb(rect(471, 474.6, 181, 241.9));
    for (const r of [[461, 471, 109.4, 110.2], [461, 461.8, 97, 109.4], [470.2, 471, 97, 109.4]]) { box(G("brick"), r[0], r[1], 0, 6.5, r[2], r[3], "yY"); plate("coping", rect(...r), 6.55); }
    crossing([231.4, 88.2], [231.4, 112.9], 5.5); crossing([252, 80], [283.5, 94], 5.5); crossing([343.8, 105], [343.8, 128.1], 5);
    // the drop-off's two accessible stalls, and the 16 stalls along the deck
    hatch(204.4, 212.6, 275.6, 292.9); badge(200.2, 284.5); badge(216.8, 284.5);
    turf([[423.6, 376.6], [440, 376.6], [444.5, 378], [446, 381], [444.5, 385.2], [423.6, 385.2]]); kerb(rect(423.6, 430.5, 385.22, 522)); turf([[423.6, 522], [442, 522], [445.5, 523.5], [446.5, 526.4], [423.6, 526.4]]);
    for (let i = 1; i < 16; i++) st(430.5, 448.5, 385.2 + i * 8.55, 385.55 + i * 8.55);
    // bike racks where the plan has them: 11 by the plaza, 9 south of building D, 15 and 10 at building A
    const racks = [...Array.from({ length: 11 }, (_, i) => [29 + i * 2.1, WK, 81.5, 0]), ...Array.from({ length: 9 }, (_, i) => [33 + i * 2, WK, 236.5, 0]), ...Array.from({ length: 15 }, (_, i) => [297.5, WK, 61 + i * 1.95, Math.PI / 2]), ...Array.from({ length: 10 }, (_, i) => [435.2, WK, 98 + i * 1.3, Math.PI / 2])];
    inst("bike-racks", "trim", part((T) => { for (const z of [-1.3, 1.3]) beam(T, [0, 0, z], [0, 2.9, z], 0.18); beam(T, [0, 2.9, -1.38], [0, 2.9, 1.38], 0.18); }), racks);
  }

  // ---------------------------------------------------------------- planting, from the landscape plan
  const leaves = (n, R, h, r0, seed) => {                                     // overlapping leafy blobs with smooth normals
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, 0), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.42) * R * 2.1 * (1.15 - k * 0.55), cx = Math.cos(a) * k * R * 0.72, cz = Math.sin(a) * k * R * 0.72, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i)), m = unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8]);
        T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * s * 0.9 + i * 0.37, uv.getY(j) * s * 0.6 + i * 0.21); T.n.push(...m);
      }
    }
    return T;
  };
  const tr = rng(77), at = (s) => s.split(" ").map((p) => p.split(",").map(Number)).map(([x, y]) => [(x - 187) / 2.22, (y - 163) / 2.2]);   // the plan sheet's pixels to feet
  const street = [...[250, 295, 347, 408, 460, 510, 575, 628, 673, 863, 907, 962, 1013, 1070, 1120].map((x) => [(x - 187) / 2.22, -10]), ...[185, 235, 285, 350, 407, 453, 500, 560, 622].map((y) => [-10, (y - 163) / 2.2]), ...[840, 890, 940, 988, 1043, 1098, 1153, 1207, 1253, 1315].map((y) => [-10, (y - 163) / 2.2]), ...[34, 62, 100, 128, 160, 190, 222, 250].map((s) => [s * 0.763 - 7.3 * 0.646, 565.7 + s * 0.646 + 7.3 * 0.763])];
  const yard = at("193,785 247,785 302,785 228,817 283,817 339,817 445,790 480,790 516,815 552,815 587,815 716,777 760,777 805,777 985,780 1030,780 1073,780 1117,780 345,345 413,853 413,910 413,1005 413,1061 413,1125 413,1192 413,1258 417,1332 422,1473 422,1560 350,1397 350,1473 208,1407 641,1038 768,1038 655,1132 742,1132 634,1305 755,1305 1167,1340 1199,1348 1227,1338 873,1493 923,1493 899,1513 976,1510 1010,1496 1040,1505 1094,1500 1116,1500 1142,1510 848,1540 819,1575 780,1600 624,1574 606,1617 588,1690 560,1700");
  const lotTrees = at((parking ? "407,420 447,420 540,420 580,420 673,422 713,455 713,510 713,565 713,621 713,677 407,572 447,572 673,572 407,707 447,707 540,707 580,707 673,707 801,457 835,457 797,571 835,571 795,707 835,707 928,457 972,457 929,707 969,707 1066,458 1066,707 1088,498 1088,553 1088,609 1088,664 1213,490 1213,547 1163,1003 1160,1326 " : "") + "192,706 247,706 302,706 608,783 683,340 718,327 400,338 749,181 749,231 749,286 818,181 818,231 818,286 818,342 1119,396 1207,707 1228,745 1228,800 1228,856 1228,912 1228,967 1157,914");
  const trees = (withTrees ? [...street, ...yard, ...lotTrees] : [[40, 575]]).map(([u, v], i) => [u, LW - 0.1, v, i * 2.1, 0.78 + tr() * 0.3]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.6); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8]]) beam(T, [0.15, 9, 0.1], [x, 17, z], 0.26); }), trees);
  inst("tree-crowns", "leaf", leaves(23, 7.6, 16.5, 2.75, 5), trees.filter((_, i) => i % 3 !== 1)); inst("tree-crowns-b", "leafB", leaves(23, 7.2, 17, 2.75, 9), trees.filter((_, i) => i % 3 === 1));
  const spruces = at("255,1425 280,1415 262,1448 290,1440 275,1470 315,1455 318,1482 490,1610 512,1622 497,1640 525,1645 545,1665 770,1625 745,1640 755,1660 720,1665 732,1690 690,1690 700,1715 663,1710 675,1735 640,1745 1205,1385 1225,1410 1210,1435 1225,1455 1207,1485").slice(0, withTrees ? 99 : 1).map(([u, v], i) => [u, LW, v, i, 0.75 + tr() * 0.4]);
  inst("spruces", "spruce", part((T) => { for (const [y, h, r] of [[2, 9, 5.4], [7, 8, 4.3], [12, 7.5, 3]]) for (let i = 0; i < 9; i++) { const a = i * 0.698, b = a + 0.698, p = (t, k) => [Math.cos(t) * r * k, y, Math.sin(t) * r * k]; quad(T, [0, y + h, 0], p(b, 1), p(a, 1), [0, y + h, 0], [Math.cos(a + 0.35), 0.5, Math.sin(a + 0.35)]); quad(T, [0, y, 0], p(a, 1), p(b, 1), [0, y, 0], [0, -1, 0]); } }), spruces);
  const clump = part((T) => { const s = leaves(1, 1.2, 0.8, 1.2, 3); T.p = s.p; T.u = s.u; T.n = s.n; }), sets = [[], []], br = rng(19);
  const sow = (a, b, c, d, step) => { for (let u = a; u <= b + 0.01; u += step) for (let v = c; v <= d + 0.01; v += step) sets[br() < 0.6 ? 0 : 1].push([u + (br() - 0.5) * 0.6, LW, v + (br() - 0.5) * 0.6, br() * 6, 0.8 + br() * 0.5]); };
  let prev = 306; for (const v of [...doors, 551]) { if (v - prev > 9) { sow(7, 7, prev + 3, v - 3, 3.2); sow(82, 82, prev + 3, v - 3, 3.2); } prev = v; }
  sow(114, 202, 303, 303, 3.6); sow(292, 428, 292.5, 292.5, 4);

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `six-corners-peoples-gas-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  ["leaf", "leafB"].forEach((m, i) => { const g = geoOf(clump), im = new THREE.InstancedMesh(g, M[m], sets[i].length), o = new THREE.Object3D(); sets[i].forEach(([x, y, z, r, k], j) => { o.position.set(x * FT, y * FT, z * FT); o.rotation.set(0, r, 0); o.scale.setScalar(k); o.updateMatrix(); im.setMatrixAt(j, o.matrix); }); im.name = "six-corners-peoples-gas-shrubs-" + m; body.add(im); tris += clump.p.length / 9 * sets[i].length; });
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 4, homes: 251 };
  return group;
}
