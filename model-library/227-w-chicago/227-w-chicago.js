/*
 * 227 W. Chicago Ave, River North, Chicago: the 10-story apartment building at the south-east corner of Chicago Ave and Franklin St,
 * beside the Chicago Brown Line station, for Chicago Cityscape's Real-Time Development Map. This building and its own site only: the 'L'
 * structure and the station are not part of it.
 *
 * City permit 101068348 (September 30, 2025): 10 stories, no basement, 56 homes, one shop, 22 garage spaces, a roof deck. Architect
 * Jonathan Splitt Architects, developer Noah Properties. Drawn FINISHED, from the architect's set of March 27-28, 2025 (site plan,
 * tenth-floor plan, four elevations) and three renderings published in May and June 2025. Not the nine-story office building planned
 * here in 2019.
 *
 * Local metres: x east, y up, z south; y = 0 is grade. The building is drawn in feet in the lot's own frame: u east from the Franklin St
 * property line, v south from the Chicago Ave property line, h up; the frame is turned 1.08 degrees, parallel to the lot lines.
 *
 *   MEASURED OR PRINTED
 *   - Place: Cook County's 2025 parcel 17-09-202-026, from the lot's north-west corner. Its sides agree with the site plan's printed ones
 *     (112, 80.3, 15, 50, 127 and 130.3 ft) to within 0.7 ft.
 *   - Heights printed on the elevations: every floor, podium parapet 18 ft, main parapet 117 ft 4 in, upper roof 125 ft 8 in, its parapet
 *     130 ft 2 in, north-east block and stair 135 ft 4 in.
 *   SCALED (about 0.3 ft either way): plan outlines, piers, windows, balconies, shopfronts, garage doors, canopy, trellises, curbs.
 *   FROM THE RENDERINGS: colors, the dark panels on the south-west block's south side (its elevation shows brick), planters and ivy over
 *     the shopfronts, the second-floor terrace's rail, the brick stair head.
 *   ASSUMED: curtains and lights behind the glass, furniture, planting, equipment on the upper roof, the terrace's screen, bollards' look.
 *
 * Sources and notes: model-library/227-w-chicago/227-w-chicago.md
 *   About 32,000 triangles, 30 materials. One mesh per material, InstancedMesh for repeated planting, canvas textures up to 1024 px.
 *   Window bars and panel joints are painted, so they blur with distance instead of shimmering.
 *
 *   import { buildChicago227, chicago227Site } from "./227-w-chicago.js";
 *   scene.add(buildChicago227({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_NW = [-87.6355824, 41.8964457], TURN = 1.08 * Math.PI / 180;       // the lot's north-west corner; its north line's turn
export const CHICAGO_227_CENTRE = [-87.6353756, 41.8962702];                 // the middle of the building
export const CHICAGO_227_BBOX = [-87.63566, 41.89608, -87.63509, 41.89653];  // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Lot feet (u east from the Franklin St line, v south from the Chicago Ave line) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = [(LOT_NW[0] - CHICAGO_227_CENTRE[0]) * KX(CHICAGO_227_CENTRE[1]), (CHICAGO_227_CENTRE[1] - LOT_NW[1]) * KY];
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];

const LOT = [[0, 0], [112, 0], [112, 80], [127, 80], [127, 129.9], [0, 129.9]];

// The lot, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function chicago227Site(origin = CHICAGO_227_CENTRE) {
  const cx = (CHICAGO_227_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - CHICAGO_227_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const chicago227BuildingFootprints = chicago227Site;                  // the name the Development Map's list uses

// ---- heights, feet above grade, printed on the elevations
const F = [0, 0, 13.67, 26, 38.33, 50.67, 63, 75.33, 87.67, 100, 113.33];     // F[n] is the nth floor
const PITCH = 12.333, POD = 18, PAR = 117.33, ROOF = 125.67, PENT = 130.17, TOP = 135.33;   // podium parapet, main parapet, upper roof, its parapet, north-east block's parapet
const HEAD = 9.95, SILL = 2.45;                                               // window head and sill above a floor
const TY = [3, 4, 5, 6, 7, 8, 9];                                             // the typical upper floors

// ---- plan, feet
const W0 = 9.9, W1 = 15, E1 = 110, N0 = 1, N1 = 7, S0 = 68.6, S1 = 100, UE = 50;   // west walls, east wall, north walls, south walls, the south-west block's east wall
const PODIUM = [[1, 1], [110, 1], [110, 81.3], [126, 81.3], [126, 103.3], [105, 103.3], [105, 128.25], [1, 128.25]];

// Openings: "from-to" in feet along the wall as seen from outside, left to right, then the lights: f fixed, o opening, d door
const N_MAIN = "3.5-10.6ffo 12.1-19.2ffo 20.9-29.7fffo 31.2-40.0fffo 41.5-48.7ffo 50.2-57.3ffo";
const N_EAST = "3.5-9.8ffo 11.1-17.3ffo 19.0-25.3ffo";
const W_BAY = "3.6-11.3off 12.8-20.9dff 22.5-30.2ffo";                        // both brick-framed blocks on Franklin
const W_MID = "11.7-20.0ffd", W_MID_S = "2.7-7.8of 23.9-29.0of";
const S_WEST = "4.8-15.4offo", S_WEST_S = "20.9-25.9of 30.2-35.2of";
const S_MAIN = "21.9-30.2dff 36.0-44.3ffd", S_MAIN_S = "3.5-8.6of 12.1-17.3of 50.1-55.3of";
const wins = (s) => s.split(" ").filter(Boolean).map((w) => { const m = /^([\d.]+)-([\d.]+)(\w+)$/.exec(w); return [+m[1], +m[2], m[3]]; });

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

export function buildChicago227({ THREE, origin = CHICAGO_227_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "227-w-chicago";
  group.position.set((CHICAGO_227_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - CHICAGO_227_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "227-w-chicago-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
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
  /*
   * The windows' lights, four kinds of four: 0 fixed with a low row, 1 opening with a low row (the full-height bays), 2 fixed, 3 opening
   * or a door. Every light has the transom row along its top; pale curtains, sky or a lit room behind.
   */
  const glassTex = canvasTex(1024, 256, (g) => {
    const r = rng(227), bar = "#1b1b1d";
    for (let i = 0; i < 16; i++) {
      const x = i * 64, kind = i >> 2, k = 0.9 + r() * 0.24, v = g.createLinearGradient(0, 0, 0, 256), warm = i % 4 === 2;
      v.addColorStop(0, shade(0xa9b3c2, k)); v.addColorStop(0.5, shade(0x8492a3, k)); v.addColorStop(1, shade(warm ? 0x94806c : 0x606d7c, k));
      g.fillStyle = v; g.fillRect(x, 0, 64, 256);
      if (i % 4 !== 1) for (let j = 0; j < 9; j++) { const w = [64, 0, 26, 40][i % 4]; if (j * 7.2 < w) { g.fillStyle = `rgba(222,220,224,${j % 2 ? 0.5 : 0.36})`; g.fillRect(x + j * 7.2, 0, 7.2, 256); } }   // curtains
      g.fillStyle = bar; g.fillRect(x, 0, 4, 256); g.fillRect(x + 60, 0, 4, 256); g.fillRect(x, 0, 64, 7); g.fillRect(x, 249, 64, 7); g.fillRect(x, 48, 64, 8);   // frame and transom
      const low = kind < 2 ? 200 : 249;
      if (kind < 2) g.fillRect(x, 200, 64, 8);
      if (kind % 2) { g.fillRect(x, 54, 9, low - 54); g.fillRect(x + 55, 54, 9, low - 54); g.fillRect(x, 54, 64, 9); g.fillRect(x, low - 8, 64, 9); }   // the opening sash
    }
  });
  // Shop, lobby and glass doors: 8 tall lights, a dim warm room behind; the last two are door leaves
  const shopTex = canvasTex(1024, 256, (g) => {
    const r = rng(41);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, "#8d99a3"); v.addColorStop(0.4, "#71777b"); v.addColorStop(0.75, "#6b6156"); v.addColorStop(1, "#4b453f");
      g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      for (let j = 0; j < 3; j++) { g.fillStyle = `rgba(255,226,176,${0.25 + r() * 0.35})`; g.fillRect(x + 12 + r() * 90, 60 + r() * 50, 14, 5); }
      g.fillStyle = "rgba(40,34,30,.4)"; g.fillRect(x, 205, 128, 5); for (let j = 0; j < 3; j++) g.fillRect(x + 12 + r() * 90, 205, 6, 51);
      g.fillStyle = "rgba(200,214,226,.16)"; g.beginPath(); g.moveTo(x + 20, 0); g.lineTo(x + 70, 0); g.lineTo(x + 20, 256); g.lineTo(x, 256); g.lineTo(x, 60); g.fill();
      g.fillStyle = "#1b1b1d"; g.fillRect(x, 0, 5, 256); g.fillRect(x + 123, 0, 5, 256); g.fillRect(x, 0, 128, 6); g.fillRect(x, 248, 128, 8); g.fillRect(x, 34, 128, 7);
      if (i > 5) { g.fillRect(x, 40, 14, 216); g.fillRect(x + 114, 40, 14, 216); g.fillRect(x, 232, 128, 24); g.fillStyle = "#b9bcc0"; g.fillRect(x + (i % 2 ? 18 : 106), 120, 4, 62); }
    }
  });
  const brickTex = (hex, seed, vary, soldier) => canvasTex(512, 512, (g) => {   // 6 by 27 bricks to a 6 ft tile, or upright ones
    const r = rng(seed); g.fillStyle = shade(hex, 0.72); g.fillRect(0, 0, 512, 512);
    if (soldier) { for (let i = 0; i < 27; i++) for (let j = 0; j < 6; j++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 18.96 + 1.5, j * 85.33 + 1, 16, 83); } return; }
    for (let j = 0; j < 27; j++) for (let i = -1; i < 6; i++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 85.33 + (j % 2) * 42.7 + 1, j * 18.96 + 1.5, 83, 16); }
  }, 6, 6);
  const panelTex = (hex) => canvasTex(256, 256, (g) => {                       // metal panels: joints at each floor, at the window heads, and every 5 ft
    const r = rng(9), y = (h) => 256 * (1 - h / PITCH);
    for (let i = 0; i < 2; i++) for (const [a, b] of [[0, HEAD], [HEAD, PITCH]]) { g.fillStyle = shade(hex, 0.95 + r() * 0.12); g.fillRect(i * 128, y(b), 128, y(a) - y(b) + 1); }
    g.fillStyle = shade(hex, 0.45); g.fillRect(0, 0, 3, 256); g.fillRect(128, 0, 3, 256); g.fillRect(0, y(HEAD) - 1.5, 256, 3); g.fillRect(0, 253, 256, 3);
  }, 10, PITCH, F[3]);
  const doorTex = canvasTex(256, 256, (g) => { const r = rng(5); for (let i = 0; i < 4; i++) { g.fillStyle = shade(0x3b3a3a, 0.95 + r() * 0.12); g.fillRect(0, i * 64, 256, 64); g.fillStyle = "#1a1a1b"; g.fillRect(0, i * 64, 256, 4); } }, 8, 8);
  const louverTex = canvasTex(32, 128, (g) => { for (let j = 0; j < 8; j++) { g.fillStyle = "#3a3b3d"; g.fillRect(0, j * 16, 32, 7); g.fillStyle = "#141516"; g.fillRect(0, j * 16 + 7, 32, 9); } }, 1, 4);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.76); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const concTex = canvasTex(256, 512, (g) => { const r = rng(12); for (let j = 0; j < 2; j++) { g.fillStyle = shade(0xb3afa7, 0.94 + r() * 0.1); g.fillRect(0, j * 256, 256, 256); g.fillStyle = "rgba(90,86,80,.55)"; g.fillRect(0, j * 256, 256, 3); } g.fillStyle = "rgba(90,86,80,.4)"; g.fillRect(0, 0, 3, 512); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "70,66,60"},.07)`; g.fillRect(r() * 256, r() * 512, 8, 5); } }, 8, PITCH, F[3]);
  const meshTex = canvasTex(256, 256, (g) => {                                 // the balconies' dark metal mesh, see-through
    g.clearRect(0, 0, 256, 256); g.fillStyle = "rgba(58,61,66,.58)"; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(24,25,27,.95)"; g.fillRect(0, 0, 9, 256);
  }, 5, 5);
  const plankTex = canvasTex(256, 256, (g) => { const r = rng(8); for (let i = 0; i < 8; i++) { g.fillStyle = shade(0x8b8178, 0.88 + r() * 0.24); g.fillRect(0, i * 32, 256, 32); g.fillStyle = "rgba(50,34,22,.55)"; g.fillRect(0, i * 32, 256, 3); } }, 4, 4);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 };
  mat("glass", 0x8c9cab, glassTex, { roughness: 0.5, metalness: 0.05, ...(glassTex ? { emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.2 } : {}) });
  mat("shop", 0x6b6b6a, shopTex, { roughness: 0.5, metalness: 0.05, ...(shopTex ? { emissive: 0xffffff, emissiveMap: shopTex, emissiveIntensity: 0.3 } : {}) });
  mat("brick", 0x86675a, brickTex(0x86675a, 3, 0.3)); mat("brick-angled", 0x785b4f, brickTex(0x785b4f, 4, 0.3, true)); mat("brick-band", 0x5a4338);
  mat("brick-back", 0x6f564b, brickTex(0x6f564b, 6, 0.36));                    // the larger "utility" brick of the south and east walls
  mat("panel", 0x3c3a3b, panelTex(0x3c3a3b), metal); mat("trim", 0x2b2a2c, null, metal); mat("pier", 0x3a3432, null, { roughness: 0.7 });
  mat("steel", 0x6e3c29, null, metal);                                        // the shopfronts' painted channels
  mat("rail", 0x26272a, meshTex, { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.7, ...(hasDom ? {} : { opacity: 0.6 }) });
  mat("base", 0x2f2e2e, speckle(0x2f2e2e, 14, false, 4)); mat("coping", 0xb9b2a4); mat("concrete", 0xb3afa7, concTex); mat("garage", 0x3b3a3a, doorTex, metal); mat("louver", 0x26272a, louverTex, metal);
  mat("roof", 0xd6d3cc, speckle(0xd6d3cc, 4, false, 10)); mat("gravel", 0x9d9a95, speckle(0x9d9a95, 15, false, 4)); mat("paver", 0xa9a59d, speckle(0xa9a59d, 9, true, 2)); mat("plank", 0x8b8178, plankTex);
  mat("walk", 0xc2beb3, speckle(0xc2beb3, 7, true, 5)); mat("curb", 0xaaa69c); mat("soil", 0x54483a); mat("unit", 0x8f9494, null, metal); mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.7 });
  mat("cushion", 0xdedad2); mat("umbrella", 0xd23a2c); mat("bark", 0x5d4c3c);
  const leafy = { roughness: 1 };
  mat("leaf", 0x61823c, leafTex(0x61823c, 31), leafy); mat("leafB", 0x7b8f46, leafTex(0x7b8f46, 32), leafy);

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
    im.name = "227-w-chicago-" + name; body.add(im); tris += T.p.length / 9 * places.length;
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
  const leaves = (n, R, h, r0, seed) => {                                     // overlapping leafy blobs with smooth normals
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, 1), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.42) * R * 2.1 * (1.15 - k * 0.55), cx = Math.cos(a) * k * R * 0.72, cz = Math.sin(a) * k * R * 0.72, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i)), m = unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8]);
        T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * s * 0.9 + i * 0.37, uv.getY(j) * s * 0.6 + i * 0.21); T.n.push(...m);
      }
    }
    return T;
  };

  // ---------------------------------------------------------------- walls
  let pick = rng(2027);
  // A window: its lights side by side, set back in the wall, with the reveal's sides; low: the full-height bays' bottom row
  const windowAt = (f, [a, b, k], y0, y1, o = 0, low = false, set = 0.35) => {
    const n = k.length, w = (b - a) / n, i = o - set;
    [...k].forEach((c, j) => { const t = (low ? 0 : 8) + (c === "f" ? 0 : 4) + Math.floor(pick() * 4), u0 = t / 16 + 0.001, u1 = (t + 1) / 16 - 0.001; f.flat(G("glass"), a + j * w, a + (j + 1) * w, y0, y1, i, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); });
    reveal(f, a, b, y0, y1, i, o);
  };
  const reveal = (f, a, b, y0, y1, i, o, m = "trim") => {                     // the four sides of a recess from depth i out to o
    const T = G(m), up = [0, 1, 0], dn = [0, -1, 0];
    quad(T, f.at(a, y0, i), f.at(a, y0, o), f.at(a, y1, o), f.at(a, y1, i), f.t); quad(T, f.at(b, y0, i), f.at(b, y0, o), f.at(b, y1, o), f.at(b, y1, i), f.m);
    quad(T, f.at(a, y0, i), f.at(b, y0, i), f.at(b, y0, o), f.at(a, y0, o), up); quad(T, f.at(a, y1, i), f.at(b, y1, i), f.at(b, y1, o), f.at(a, y1, o), dn);
  };
  // Shop glass: n lights, or "dd" for a pair of door leaves in the middle
  const shopAt = (f, a, b, y0, y1, o, k) => { const n = k.length, w = (b - a) / n; [...k].forEach((c, j) => { const t = c === "d" ? 6 + (j % 2) : Math.floor(pick() * 6), u0 = t / 8 + 0.001, u1 = (t + 1) / 8 - 0.001; f.flat(G("shop"), a + j * w, a + (j + 1) * w, y0, y1, o, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); }); };
  // A wall face from s0 to s1 and y0 to y1 with holes [a, b, y0, y1] left open
  const fill = (m, f, s0, s1, y0, y1, holes = [], o = 0) => {
    const hs = holes.map(([a, b, c, d]) => [Math.max(a, s0), Math.min(b, s1), Math.max(c, y0), Math.min(d, y1)]).filter(([a, b, c, d]) => b > a && d > c);
    const ys = [...new Set([y0, y1, ...hs.flatMap((h) => [h[2], h[3]])])].sort((p, q) => p - q);
    for (let i = 0; i < ys.length - 1; i++) {
      const c = ys[i], d = ys[i + 1]; if (d - c < 1e-4) continue;
      let s = s0; for (const h of hs.filter((h) => h[2] < d - 1e-4 && h[3] > c + 1e-4).sort((p, q) => p[0] - q[0])) { if (h[0] - s > 1e-4) f.flat(G(m), s, h[0], c, d, o); s = Math.max(s, h[1]); }
      if (s1 - s > 1e-4) f.flat(G(m), s, s1, c, d, o);
    }
  };
  // One kind of window on a list of floors: draws them and gives back their holes
  const rows = (f, list, floors, y0, y1, o, low) => floors.flatMap((n) => wins(list).map((w) => { windowAt(f, w, F[n] + y0, F[n] + y1, o, low); return [w[0], w[1], F[n] + y0, F[n] + y1]; }));
  const bands = (f, s0, s1, list = [9, 7, 5, 3]) => { for (const n of list) for (const h of [8.05, 9.85]) f.bar(G("brick-band"), s0, s1, F[n] + h, F[n] + h + 0.22, 0, 0.06); };   // header courses on the piers
  const sconce = (f, s, y = 5.7) => { f.bar(G("trim"), s - 0.22, s + 0.22, y, y + 2.4, 0, 0.4); f.bar(G("light"), s - 0.16, s + 0.16, y - 0.12, y - 0.02, 0.05, 0.35); };
  // A parapet's cap along a line of plan points: walls on its inner side and a metal or stone coping; side 1 if the roof is to the right going along
  const parapet = (pts, y0, y1, { closed = false, m = "brick", cap = "trim", side = 1, w = 1, t = 0.35 } = {}) => {
    const n = pts.length, off = (k) => pts.map((p, i) => {
      const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], e = unit([p[0] - a[0], p[1] - a[1], 0]), g = unit([b[0] - p[0], b[1] - p[1], 0]), E = !closed && i === 0 ? g : e, H = !closed && i === n - 1 ? e : g, same = Math.abs(E[0] * H[0] + E[1] * H[1]) > 0.5;
      return same ? [p[0] - side * E[1] * k, p[1] + side * E[0] * k] : [p[0] - side * (E[1] + H[1]) * k, p[1] + side * (E[0] + H[0]) * k];
    });
    const inn = off(w), oc = off(-0.18), ic = off(w + 0.1), T = G(cap), N = closed ? n : n - 1;
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % n, d = unit([pts[j][0] - pts[i][0], pts[j][1] - pts[i][1], 0]), r = [-d[1] * side, 0, d[0] * side], P = (q, y) => [q[0], y, q[1]];
      quad(G(m), P(inn[i], y0), P(inn[j], y0), P(inn[j], y1), P(inn[i], y1), r);
      quad(T, P(oc[i], y1 + t), P(oc[j], y1 + t), P(ic[j], y1 + t), P(ic[i], y1 + t), [0, 1, 0]);
      quad(T, P(oc[i], y1), P(oc[j], y1), P(ic[j], y1), P(ic[i], y1), [0, -1, 0]);
      quad(T, P(oc[i], y1), P(oc[j], y1), P(oc[j], y1 + t), P(oc[i], y1 + t), r.map((v) => -v)); quad(T, P(ic[i], y1), P(ic[j], y1), P(ic[j], y1 + t), P(ic[i], y1 + t), r);
    }
    if (!closed) for (const [i, j] of [[0, 1], [n - 1, n - 2]]) { const d = unit([pts[i][0] - pts[j][0], 0, pts[i][1] - pts[j][1]]); quad(T, [oc[i][0], y1, oc[i][1]], [ic[i][0], y1, ic[i][1]], [ic[i][0], y1 + t, ic[i][1]], [oc[i][0], y1 + t, oc[i][1]], d); }
  };
  // A hung steel balcony: channel edge, boards, dark mesh rail; rods: the hangers of the south side's
  const balcony = (f, a, b, y, depth, { rods = false, ends = "ab" } = {}) => {
    f.bar(G("trim"), a, b, y - 1.45, y - 0.12, 0, depth);
    f.bar(G("plank"), a + 0.25, b - 0.25, y - 0.119, y, 0.02, depth - 0.25);
    const r0 = y + 0.12, r1 = y + 3.35, e = depth - 0.12, T = G("rail");
    f.flat(T, a + 0.12, b - 0.12, r0, r1, e);
    f.bar(G("trim"), a, b, r1, r1 + 0.18, depth - 0.24, depth);
    for (const [c, s] of [["a", a + 0.12], ["b", b - 0.12]]) if (ends.includes(c)) {
      quad(T, f.at(s, r0, 0.02), f.at(s, r0, e), f.at(s, r1, e), f.at(s, r1, 0.02), c === "a" ? f.m : f.t); f.bar(G("trim"), s - 0.12, s + 0.12, r1, r1 + 0.18, 0, depth - 0.24);
    }
    const n = Math.max(2, Math.round((b - a) / 5)); for (let i = 0; i <= n; i++) { const s = a + 0.12 + (b - a - 0.24) * i / n; f.bar(G("trim"), s - 0.09, s + 0.09, y - 0.1, r1, e - 0.09, e + 0.09); }
    if (rods) for (const s of [a + 0.3, b - 0.3]) beam(G("trim"), f.at(s, y + 9.2, 0), f.at(s, y - 0.2, depth - 0.3), 0.14);
  };
  const roundPier = (f, s, y0, y1, o, r = 0.62) => {                          // the dark cast-stone half-round piers
    const T = G("pier"), P = (i) => { const a = Math.PI * i / 6; return [s - Math.cos(a) * r, o + Math.sin(a) * r]; };
    for (let i = 0; i < 6; i++) { const [a, c] = P(i), [b, d] = P(i + 1), m = Math.PI * (i + 0.5) / 6, n = [0, 1, 2].map((k) => -f.t[k] * Math.cos(m) + f.n[k] * Math.sin(m)); quad(T, f.at(a, y0, c), f.at(b, y0, d), f.at(b, y1, d), f.at(a, y1, c), n); }
  };
  const wt = (u0, v0, u1, v1) => frame([u0, v0], [u1, v1]);

  // ---------------------------------------------------------------- Chicago Ave front: two brick frames over a two-story base, the notch between them
  const RE = 0.7;                                                             // how far the dark window wall sits behind the brick
  const northFrame = (f, list, piers, yTop, topFloor) => {
    const L = f.L, a = 3.46, b = L - 3.46, head = topFloor ? 127.3 : F[9] + HEAD;
    fill("brick", f, 0, L, 27.4, yTop, [[a, b, 27.4, head + 1.2]]);
    reveal(f, a, b, 27.4, head + 1.2, -RE, 0, "brick");
    const holes = [...rows(f, list, TY.slice(1), 0.05, HEAD, -RE, true), ...wins(list).map((w) => { windowAt(f, w, 27.6, F[3] + HEAD, -RE, true); return [w[0], w[1], 27.6, F[3] + HEAD]; })];
    if (topFloor) for (const w of wins(list)) { windowAt(f, w, 114.3, head, -RE, true); holes.push([w[0], w[1], 114.3, head]); }
    fill("panel", f, a, b, 27.4, head, holes, -RE);
    f.flat(G("trim"), a, b, head, head + 1.2, -RE); f.bar(G("trim"), a, b, head + 0.9, head + 1.19, -RE, -0.1);   // the exposed beam
    for (const s of piers) roundPier(f, s, 27.4, head, -RE);
    bands(f, 0, a); bands(f, b, L);
    // the base: angled brick standing 0.5 ft proud, on black stone
    const p = 4.72, q = 0.5; f.bar(G("brick-angled"), 0, L, 22.7, 26.7, 0, q); f.bar(G("brick"), 0, L, 26.7, 27.4, 0, q + 0.25);
    fill("brick", f, 0, L, 0, 27.4, [[p, L - p, 0, 22.7]]);
    for (const [c, d] of [[0, p], [L - p, L]]) { f.bar(G("brick-angled"), c, d, 4, 22.7, 0, q); f.bar(G("base"), c, d, 0, 4, 0, q + 0.12); sconce({ ...f, bar: (T, s0, s1, y0, y1, o0, o1) => f.bar(T, s0, s1, y0, y1, o0 + q, o1 + q) }, (c + d) / 2); }
    return p;
  };
  const baseBay = (f, a, b, upper, shops, mid = []) => {                       // between a base's piers: shopfront, channel, planter, second-floor windows
    const i = -0.9, T = G("trim");
    reveal(f, a, b, 0, 22.7, i, 0, "brick");
    fill("panel", f, a, b, 11.4, 22.7, wins(upper).map((w) => { windowAt(f, w, 15.8, 22.5, i); return [w[0], w[1], 15.8, 22.5]; }), i);
    f.bar(G("steel"), a, b, 10.05, 11.4, i, -0.15);
    f.flat(T, a, b, 9.85, 10.05, i); f.bar(G("base"), a, b, 0, 1, i, i + 0.12);
    for (const [c, d, k] of shops) { const door = k.includes("d"); if (door) f.bar(T, c, d, 0.08, 1.07, i + 0.02, i + 0.21); shopAt(f, c, d, door ? 0.15 : 1, 9.85, door ? i + 0.29 : i, k); }
    for (const s of mid) f.bar(G("steel"), s - 0.65, s + 0.65, 1, 22.7, i, -0.1);
    const cuts = [a, ...mid.flatMap((s) => [s - 0.75, s + 0.75]), b]; for (let j = 0; j < cuts.length; j += 2) { f.bar(T, cuts[j] + 0.3, cuts[j + 1] - 0.3, 13.6, 15.1, i, 0.35); troughs.push([f, cuts[j] + 1, cuts[j + 1] - 1]); }
  };
  const troughs = [];
  const nMain = wt(70.7, N0, W0, N0), nEast = wt(E1, N0, 81.2, N0);
  const pm = northFrame(nMain, N_MAIN, [11.35, 20.05, 30.45, 40.75, 49.45], PAR, false), pe = northFrame(nEast, N_EAST, [10.45, 18.15], TOP, true);
  baseBay(nMain, pm, nMain.L - pm, "4.9-8.3f 8.9-15.0ff 15.7-19.2f 20.9-26.9ff 27.8-32.9ff 34.0-39.8ff 41.6-44.9f 45.7-51.8ff 52.5-55.9f",
    [[pm, 8.9, "f"], [8.9, 15, "dd"], [15, 19.4, "f"], [20.7, 40.1, "ffff"], [41.4, 45.7, "f"], [45.7, 51.8, "dd"], [51.8, nMain.L - pm, "f"]], [20.05, 40.75]);
  baseBay(nEast, pe, nEast.L - pe, "4.9-10.8oo 11.3-17.3oo 17.8-23.9oo", [[pe, nEast.L - pe, "fff"]]);
  // the notch: the lobby door, then a glass bay with a balcony on each floor
  const nk = wt(81.2, N1, 70.7, N1), NL = nk.L;
  const nHoles = TY.map((n) => { windowAt(nk, [0.15, NL - 0.15, "fffd"], F[n] + 0.05, F[n] + HEAD, 0); return [0.15, NL - 0.15, F[n] + 0.05, F[n] + HEAD]; });
  windowAt(nk, [0.15, NL - 0.15, "foof"], 15.8, 21.6, 0); windowAt(nk, [0.15, NL - 0.15, "fff"], 114.3, 123.3, 0);
  fill("panel", nk, 0, NL, 11.4, PENT, [...nHoles, [0.15, NL - 0.15, 15.8, 21.6], [0.15, NL - 0.15, 114.3, 123.3]]);
  nk.flat(G("trim"), 0, NL, 10.05, 11.4); shopAt(nk, 0, 2, 0.15, 10.05, 0, "f"); shopAt(nk, 2, 8.5, 0.15, 10.05, 0, "dd"); shopAt(nk, 8.5, NL, 0.15, 10.05, 0, "f"); nk.flat(G("trim"), 0, NL, 0, 0.15);
  for (const n of TY) balcony(nk, 0.02, NL - 0.02, F[n], 5.4, { ends: "" });
  { const a = wt(70.7, N1, 70.7, N0), b = wt(81.2, N0, 81.2, 24); fill("brick", a, 0, a.L, 0, PAR); fill("brick", b, 0, 6, 0, TOP); fill("brick", b, 6, b.L, PENT, TOP); }

  // ---------------------------------------------------------------- Franklin St: two brick-framed blocks and the dark middle, over the podium
  const westBlock = (v0, v1) => {
    const f = wt(W0, v0, W0, v1), L = f.L, a = 3.46, b = L - 3.4, head = F[9] + HEAD;
    fill("brick", f, 0, L, 14, PAR, [[a, b, 14, head + 1.2]]); reveal(f, a, b, 14, head + 1.2, -RE, 0, "brick");
    fill("panel", f, a, b, 14, head, [2, ...TY].flatMap((n) => { const y = n === 2 ? 0.4 : 0.05; return rows(f, W_BAY, [n], y, HEAD, -RE); }), -RE);
    f.flat(G("trim"), a, b, head, head + 1.2, -RE); f.bar(G("trim"), a, b, head + 0.9, head + 1.19, -RE, -0.1);
    for (const s of [12.05, 21.7]) roundPier(f, s, 14, head, -RE, 0.55);
    bands(f, 0, a); bands(f, b, L);
    const inner = frame([W0 + RE, v0], [W0 + RE, v1]);
    for (const n of TY) balcony(inner, a + 0.05, b - 0.05, F[n], 5.5 + RE);
  };
  westBlock(N0, 34.7); westBlock(66.4, S1);
  { const f = wt(W1, 34.7, W1, 66.4), up = rows(f, W_MID_S, [2, ...TY], SILL, HEAD, 0), dn = rows(f, W_MID, [2, ...TY], 0.4, HEAD, 0);
    fill("panel", f, 0, f.L, 14, F[10], [...up, ...dn]); for (const n of TY) balcony(f, 10, 21.8, F[n], 5.4);
    for (const n of TY) for (const s of [9.2, 22.4]) f.bar(G("light"), s - 0.2, s + 0.2, F[n] + 7.4, F[n] + 7.9, 0, 0.25);
    for (const a of [wt(W0, 34.7, W1, 34.7), wt(W1, 66.4, W0, 66.4)]) fill("brick", a, 0, a.L, 14, PAR); }

  // ---------------------------------------------------------------- the south side
  { const f = wt(W0, S1, UE, S1), L = f.L, a = 4.8, b = 35.35, head = F[9] + HEAD;
    fill("brick", f, 0, L, 14, PAR, [[a, b, 14, head]]); reveal(f, a, b, 14, head, -0.4, 0, "brick");
    fill("panel", f, a, b, 14, head, [...[2, ...TY].flatMap((n) => rows(f, S_WEST, [n], n === 2 ? 0.4 : 0.05, HEAD, -0.4, true)), ...rows(f, S_WEST_S, [2, ...TY], SILL, HEAD, -0.4)], -0.4);
    bands(f, 0, a); bands(f, b, L); bands(f, a, b, []);
    const e = wt(UE, S1, UE, S0); fill("brick", e, 0, e.L, 14, PAR); bands(e, 0, 4.7);
    const g = wt(UE, S0, E1, S0), small = rows(g, S_MAIN_S, [2, ...TY], SILL, HEAD, 0), doors = rows(g, S_MAIN, [2, ...TY], 0.4, HEAD, 0);
    fill("brick-back", g, 0, g.L, 14, PAR, [...small, ...doors]);
    for (const n of [2, ...TY]) for (const [c, d] of wins(S_MAIN_S)) g.bar(G("coping"), c - 0.25, d + 0.25, F[n] + SILL - 0.35, F[n] + SILL, 0, 0.15);
    for (const n of TY) { balcony(g, 20, 32, F[n], 5.5, { rods: true }); balcony(g, 34, 46.1, F[n], 5.5, { rods: true }); for (const s of [19.2, 47]) g.bar(G("trim"), s - 0.25, s + 0.25, F[n] + 7.2, F[n] + 8, 0, 0.35); }
    // the east side, on the neighbor's lot line: brick, then the bare concrete of the elevator and stair, then brick
    const h = wt(E1, S0, E1, N0), c0 = S0 - 47.5, c1 = S0 - 22.1;
    fill("brick-back", h, 0, c0, 14.3, PAR); fill("concrete", h, c0, c0 + 10.1, 0, TOP); fill("concrete", h, c0 + 10.1, c1, 0, PENT + 0.3); fill("brick-back", h, c1, h.L - 3.4, 0, TOP); fill("brick", h, h.L - 3.4, h.L, 0, TOP); bands(h, h.L - 3.4, h.L); fill("brick-back", h, 0, c0, 0, 14.3); }

  // ---------------------------------------------------------------- the one-story podium
  { const f = wt(1, N0, 1, 128.25), T = G("trim"), dy = 10.05, bays = [[3.4, 16.2, "fff"], [17.6, 30.4, "fff"], [33.7, 48.9, "dfffd"], [50.3, 65.4, "ffff"], [68.8, 81.5, "fff"], [83, 95.7, "fff"], [99.1, 110.8, "l"], [112.3, 124, "ld"]];
    fill("brick", f, 0, f.L, 0, POD, bays.map(([a, b]) => [a, b, 0, 11.4]));
    for (const [a, b, k] of bays) {
      reveal(f, a, b, 0, 11.4, -0.8, 0, "brick"); f.bar(G("trim"), a, b, dy, 11.4, -0.8, -0.1); f.flat(G("trim"), a, b, 0, dy, -0.8);
      if (k[0] === "l") { const e = k[1] ? a + 5.9 : b; f.bar(G("base"), a, e, 0, 4, -0.8, -0.45); f.bar(G("louver"), a + 0.1, e - 0.1, 4, dy, -0.8, -0.6); if (k[1]) shopAt(f, e, b, 0.15, dy, -0.75, "dd"); } else { shopAt(f, a, b, 1, dy, -0.75, k.replace(/d/g, "f")); f.bar(G("base"), a, b, 0, 1, -0.8, -0.6); if (k[0] === "d") for (const s of [[a + 0.3, a + 3.4], [b - 3.4, b - 0.3]]) { f.bar(T, s[0] - 0.1, s[1] + 0.1, 0.08, 7.9, -0.79, -0.52); shopAt(f, s[0], s[1], 0.12, 7.7, -0.44, "d"); } }
    }
    const solid = [[0, 3.4], [30.4, 33.7], [65.4, 68.8], [95.7, 99.1], [124, f.L]];
    for (const [a, b] of solid) { f.bar(G("base"), a, b, 0, 4, 0, 0.14); f.bar(G("brick-band"), a, b, 4.15, 4.35, 0, 0.06); f.bar(G("brick-band"), a, b, 10.1, 10.3, 0, 0.06); sconce(f, (a + b) / 2); }
    for (const [a, b] of [[16.2, 17.6], [48.9, 50.3], [81.5, 83], [110.8, 112.3]]) f.bar(G("base"), a, b, 0, 2, 0, 0.14);
    // the end of the podium on Chicago Ave
    const n = wt(W0, N0, 1, N0); fill("brick", n, 0, n.L, 0, POD, [[0.3, 5.4, 0, 11.4]]); reveal(n, 0.3, 5.4, 0, 11.4, -0.8, 0, "brick"); n.bar(T, 0.3, 5.4, dy, 11.4, -0.8, -0.1); shopAt(n, 0.3, 5.4, 1, dy, -0.8, "f"); n.bar(G("base"), 0.3, 5.4, 0, 1, -0.8, -0.6);
    n.bar(G("base"), 5.4, n.L, 0, 4, 0, 0.14); n.bar(G("brick-band"), 5.4, n.L, 10.1, 10.3, 0, 0.06); sconce(n, 7.2);
    // the alley: four garage doors
    const g = wt(1, 128.25, 105, 128.25), doors = [[9.7, 33.8], [35.1, 59.2], [60.5, 84.7], [86.3, 102.4]];
    fill("brick", g, 0, 3.4, 0, POD); fill("brick-back", g, 3.4, g.L, 0, POD, doors.map(([a, b]) => [a, b, 0, 8])); g.bar(G("base"), 0, 3.4, 0, 4, 0, 0.14);
    for (const [a, b] of doors) { reveal(g, a, b, 0, 8, -0.7, 0, "brick-back"); g.flat(G("garage"), a, b, 0, 8, -0.7); const s = (a + b) / 2; g.bar(T, s - 0.7, s + 0.7, 10, 10.4, 0, 0.7); }
    const e = wt(105, 128.25, 105, 103.3); fill("brick-back", e, 0, e.L, 0, POD, [[2, 8.3, 0, 7.2]]); reveal(e, 2, 8.3, 0, 7.2, -0.3, 0); e.flat(G("garage"), 2, 8.3, 0, 7.2, -0.3); e.bar(T, 10.5, 11.7, 10, 10.4, 0, 0.6);
    for (const p of [[105, 103.3, 126, 103.3], [126, 103.3, 126, 81.3], [126, 81.3, 110, 81.3], [110, 81.3, 110, S0]]) { const w = wt(...p); fill("brick-back", w, 0, w.L, 0, POD); }
    parapet([[W0, 1], [1, 1], [1, 128.25], [105, 128.25], [105, 103.3], [126, 103.3], [126, 81.3], [110, 81.3], [110, S0]], 14.3, POD, { side: -1, cap: "trim", t: 0.6 });
    // its roof: pavers behind the parapet on Franklin and south of the building, gravel beyond the rail
    plate("paver", [[2, 2], [W0, 2], [W0, 34.7], [W1, 34.7], [W1, 66.4], [W0, 66.4], [W0, 100], [2, 100]], 14.3);
    plate("gravel", [[2, 100], [UE, 100], [UE, 93], [125, 93], [125, 102.3], [104, 102.3], [104, 127.25], [2, 127.25]], 14.3);
    plate("paver", [[UE, S0], [109, S0], [109, 82.3], [125, 82.3], [125, 93], [UE, 93]], 14.3);
    const r = wt(UE, 93, 125, 93); r.flat(G("rail"), 0, r.L, 14.7, 17.9); r.bar(T, 0, r.L, 17.9, 18.15, -0.12, 0.12); r.bar(T, 0, r.L, 14.5, 14.7, -0.1, 0.1); for (let i = 0; i <= 15; i++) r.bar(T, i * 5 - (i ? 0.12 : 0), i * 5 + (i < 15 ? 0.12 : 0), 14.3, 18.15, -0.13, 0.13); }

  // ---------------------------------------------------------------- the tenth floor, its hat of a canopy, and the roofs
  const RD = 113.6;                                                           // the ninth floor's roofs and the deck
  plate("roof", [[W0 + 1, 2], [69.7, 2], [69.7, N1], [W1, N1], [W1, 34.7], [W0 + 1, 34.7]], RD);
  plate("roof", [[W0 + 1, 67.4], [W1, 67.4], [W1, S0], [UE - 1, S0], [UE - 1, 99], [W0 + 1, 99]], RD);
  parapet([[70.7, N1], [70.7, N0], [W0, N0], [W0, 34.7], [W1, 34.7]], RD, PAR, { side: -1 });
  parapet([[W1, 66.4], [W0, 66.4], [W0, S1], [UE, S1], [UE, S0]], RD, PAR, { side: -1 });
  parapet([[UE, S0], [E1, S0], [E1, 47.6]], RD, PAR, { side: -1, m: "brick-back" });
  { const n = wt(70.7, N1, W1, N1), w = wt(W1, N1, W1, S0), s = wt(W1, S0, UE, S0), e = wt(UE, S0, UE, 45.4), d = wt(UE, 45.4, 89.4, 45.4), T = G("trim");
    const put = (f, list, y0, y1, low) => wins(list).map((x) => { windowAt(f, x, y0, y1, 0, low); return [x[0], x[1], y0, y1]; });
    fill("panel", n, 0, n.L, RD, PENT, [...put(n, "10.9-19.1fff 21.2-29.6fff 31.7-39.6fff 41.7-49.8fff", 116.3, 123.3), ...put(n, "2.2-8.1ffd", RD + 0.2, 123.3)]);
    fill("panel", w, 0, w.L, F[10], PENT, [...put(w, "4.2-12.1fff 16.6-24.5fff 30.4-35.5of 39.4-47.8fff 51.7-56.8of", 116.3, 123.3)]);
    fill("panel", s, 0, s.L, RD, PENT, put(s, "1.8-5.2d", RD + 0.2, 121.5)); fill("panel", e, 0, e.L, RD, PENT);
    fill("panel", d, 0, d.L, RD, PENT, put(d, "1.9-7.9dff 11.3-17.4fff 21.2-31.5fddf", RD + 0.2, 123.3));
    // the canopy: 4 ft out over the north, west and south-west sides
    plate("trim", [[81.2, 3], [11, 3], [11, 72.6], [UE, 72.6], [UE, S0], [W1, S0], [W1, N1], [81.2, N1]], 127.3); plate("trim", [[81.2, 3], [11, 3], [11, 72.6], [UE, 72.6], [UE, S0], [W1, S0], [W1, N1], [81.2, N1]], 125.8, { down: true });
    for (const [p, q] of [[[81.2, 3], [11, 3]], [[11, 3], [11, 72.6]], [[11, 72.6], [UE, 72.6]], [[UE, 72.6], [UE, S0]]]) { const f = frame(p, q); f.flat(T, 0, f.L, 125.8, 127.3); }
    // roofs: the tenth floor's, the north-east block's and the elevators'; the stair's brick head by the deck
    plate("roof", [[W1 + 1, N1 + 1], [81.2, N1 + 1], [81.2, 24], [89.4, 24], [89.4, 44.4], [UE - 1, 44.4], [UE - 1, S0 - 1], [W1 + 1, S0 - 1]], ROOF);
    parapet([[81.2, N1], [W1, N1], [W1, S0], [UE, S0], [UE, 45.4], [89.4, 45.4]], ROOF, PENT, { side: -1, m: "roof" });
    plate("roof", rect(82.2, 109, 2, 23), 131.8); parapet([[81.2, N0], [81.2, 24], [E1, 24], [E1, N0]], 131.8, TOP, { closed: true, side: -1 });
    const b = wt(81.2, 24, E1, 24); fill("brick", b, 0, b.L, ROOF, TOP);
    plate("roof", rect(89.4, E1, 24, 37.4), PENT + 0.3); for (const f of [wt(89.4, 24, 89.4, 37.4)]) fill("panel", f, 0, f.L, ROOF, PENT + 0.3);
    const st = [wt(89.4, 37.4, 89.4, 47.8), wt(89.4, 47.8, E1, 47.8), wt(E1, 37.4, 89.4, 37.4)]; fill("brick-back", st[0], 0, 8, ROOF, TOP); fill("brick-back", st[0], 8, 10.4, RD, TOP); fill("brick-back", st[1], 0, st[1].L, RD, TOP); fill("brick-back", st[2], 0, st[2].L, PENT + 0.3, TOP);
    plate("roof", rect(90.4, 109, 38.4, 46.8), 134.4); parapet([[89.4, 37.4], [E1, 37.4], [E1, 47.8], [89.4, 47.8]], 134.4, TOP, { closed: true, side: 1, m: "brick-back" });
    // small equipment behind the parapet
    for (let i = 0; i < 10; i++) { const u = 22 + (i % 5) * 5, v = 26 + (i > 4 ? 6 : 0); box(G("unit"), u, u + 3, ROOF + 0.4, ROOF + 3.4, v, v + 3, "y"); box(T, u + 0.4, u + 2.6, ROOF + 3.4, ROOF + 3.5, v + 0.4, v + 2.6, "y"); }
    box(G("unit"), 56, 66, ROOF + 0.5, ROOF + 4.3, 24, 31, "y"); box(G("unit"), 66, 71, ROOF + 0.5, ROOF + 2.8, 25.5, 29.5, "yx"); box(T, 56.9, 59.9, ROOF + 3.4, ROOF + 5.6, 38.4, 41.4, "y"); }

  // the roof deck: pavers, board floors under two trellises, grills, tables
  plate("paver", [[62.4, 46.4], [89.4, 46.4], [89.4, 47.8], [89.6, 47.8], [89.6, 62.1], [109, 62.1], [109, 67.6], [62.4, 67.6]], RD); plate("roof", [[UE, 45.4], [89.4, 45.4], [89.4, 46.4], [UE, 46.4]], RD);
  plate("plank", rect(UE, 62.4, 46.4, 67.6), RD); plate("plank", rect(89.6, 109, 47.8, 62.1), RD);
  const trellis = (a, b, c, d, alongU) => { const T = G("trim"), y = RD + 9; for (const u of [a + 0.3, b - 0.3]) for (const v of [c + 0.3, d - 0.3]) box(T, u - 0.25, u + 0.25, RD, y, v - 0.25, v + 0.25, "yY");
    for (const v of [c + 0.3, d - 0.3]) box(T, a, b, y, y + 0.7, v - 0.2, v + 0.2); for (const u of [a + 0.3, b - 0.3]) box(T, u - 0.2, u + 0.2, y + 0.02, y + 0.68, c + 0.5, d - 0.5, "zZ");
    if (alongU) for (let v = c + 1.6; v < d - 1; v += 1.5) box(G("plank"), a, b, y + 0.72, y + 1.1, v - 0.12, v + 0.12); else for (let u = a + 1.6; u < b - 1; u += 1.5) box(G("plank"), u - 0.12, u + 0.12, y + 0.72, y + 1.1, c, d); };
  trellis(50.8, 62.2, 47, 66.4, true); trellis(89.8, 108.6, 48.6, 62, false);
  const grill = (u, v, w, d) => { box(G("base"), u, u + w, RD, RD + 3, v, v + d, "y"); box(G("unit"), u + w * 0.2, u + w * 0.8, RD + 3, RD + 4, v + d * 0.2, v + d * 0.8, "y"); }; grill(50.4, 54.5, 2.2, 7.5); grill(96, 48.2, 7.5, 2.2);
  const sofa = (u, v, w, d, y) => { box(G("base"), u, u + w, y, y + 0.8, v, v + d, "y"); box(G("cushion"), u + 0.1, u + w - 0.1, y + 0.8, y + 1.4, v + 0.1, v + d - 0.1, "y"); }, table = (u, v, y, h = 2.4, r = 1.6) => { box(G("trim"), u - 0.15, u + 0.15, y, y + h, v - 0.15, v + 0.15, "yY"); box(G("plank"), u - r, u + r, y + h, y + h + 0.15, v - r, v + r); for (const [a, b] of [[r + 0.5, 0], [-r - 0.5, 0], [0, r + 0.5], [0, -r - 0.5]]) box(G("trim"), u + a - 0.65, u + a + 0.65, y, y + 1.5, v + b - 0.65, v + b + 0.65, "y"); };
  sofa(55.5, 49, 2.6, 7, RD); sofa(55.5, 58, 2.6, 7, RD); table(95, 56.5, RD); table(103.5, 56.5, RD); table(70, 60, RD); table(78, 60, RD); table(86, 60, RD); sofa(66, 47.2, 7, 2.4, RD); sofa(100, 64, 7, 2.4, RD);
  // the second-floor terraces
  table(103, 86, 14.3); table(118, 88, 14.3); sofa(59, 85, 6.5, 2.4, 14.3); sofa(84, 85, 6.5, 2.4, 14.3); table(73, 77, 14.3, 2.4, 1.3); table(5.6, 20, 14.3, 2.4, 1); table(5.6, 84, 14.3, 2.4, 1); sofa(3, 48, 2.3, 6, 14.3);
  { const T = G("umbrella"), c = [103, 23.6, 86], n = 8; for (let i = 0; i < n; i++) { const p = (k) => { const a = k * 2 * Math.PI / n + 0.3; return [c[0] + Math.cos(a) * 4.6, 21.9, c[2] + Math.sin(a) * 4.6]; }, m = (i + 0.5) * 2 * Math.PI / n + 0.3; quad(T, c, p(i), p(i + 1), c, [Math.cos(m) * 0.4, 1, Math.sin(m) * 0.4]); quad(T, [c[0], c[1] - 0.06, c[2]], p(i), p(i + 1), [c[0], c[1] - 0.06, c[2]], [-Math.cos(m) * 0.4, -1, -Math.sin(m) * 0.4]); } box(G("trim"), 102.92, 103.08, 16.8, 23.4, 85.92, 86.08, "yY"); }
  // privacy screens between the second-floor terraces
  box(G("trim"), 82.9, 83.1, 14.3, 20.3, S0, 78, "yz"); 

  // ---------------------------------------------------------------- the ground: sidewalks to the curb, the transformer and loading space
  const WK = 0.45, arc = (cx, cy, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  const curbLine = [[112, -14], ...arc(75.4, -18.5, 4.5, 90, 142, 6), ...arc(61, -20.5, 5.5, -38, -90, 6), ...arc(35, -20.5, 5.5, -90, -118, 4), ...arc(8.5, 11.5, 22.8, -118, -180, 10), [-14.3, 128.5]];
  const walk = [[1, 128.5], [1, 1], [112, 1], ...curbLine];
  plate("walk", walk, WK); for (let i = 0; i < curbLine.length - 1; i++) { const f = frame(curbLine[i + 1], curbLine[i]); const g = f.n[0] * (curbLine[i][0] - 50) + f.n[2] * (curbLine[i][1] - 60) > 0 ? f : frame(curbLine[i], curbLine[i + 1]); g.flat(G("curb"), 0, g.L, 0, WK); }
  { const f = frame([-14.3, 128.5], [1, 128.5]); f.flat(G("curb"), 0, f.L, 0, WK); const e = frame([112, 1], [112, -14]); e.flat(G("curb"), 0, e.L, 0, WK); }
  plate("walk", rect(105, 127, 103.3, 129.7), 0.3, { t: 0.3, edge: "curb" });
  box(G("coping"), 107.4, 116.6, 0.3, 0.8, 105.6, 113.9, "y"); box(G("unit"), 108.2, 115.8, 0.8, 6.2, 106.3, 113.2, "y"); box(G("trim"), 108.1, 115.9, 6.2, 6.4, 106.2, 113.3, "y");
  for (const [u, v] of [[107.3, 115.3], [109.7, 115.3], [112.1, 115.3], [114.5, 115.3], [116.9, 115.3], [116.9, 112.5], [116.9, 109.5], [116.9, 106.5]]) box(G("curb"), u - 0.25, u + 0.25, 0.3, 3.8, v - 0.25, v + 0.25, "y");

  // ---------------------------------------------------------------- planting
  const trees = [[99.9, WK - 0.1, -9, 0.4, 1.0], [-10.7, WK - 0.1, 90.4, 2.1, 0.92]];
  for (const [u, , v] of trees) { plate("soil", rect(u - 2.4, u + 2.4, v - 2.4, v + 2.4), WK + 0.03); }
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.65); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8], [-1, 0.4]]) beam(T, [0.15, 9, 0.1], [x, 18, z], 0.28); }), trees);
  inst("tree-crowns", "leaf", leaves(20, 7.6, 17.5, 2.7, 5), trees);
  const small = [[5.4, 38], [5.8, 43], [5.4, 57.5], [6, 63], [5.2, 95.5]].map(([u, v], i) => [u, 14.3, v, i * 2.1, 1.15 + (i % 3) * 0.16]);   // slim trees in tubs on the Franklin St terrace
  inst("tubs", "base", part((T) => box(T, -1.4, 1.4, 0, 2, -1.4, 1.4, "y")), small); inst("terrace-trunks", "bark", part((T) => beam(T, [0, 1.9, 0], [0.1, 8, 0], 0.25)), small); inst("terrace-crowns", "leafB", leaves(9, 2.5, 9, 1.35, 7), small);
  const clump = leaves(1, 1.2, 0.8, 1.2, 3), sets = [[], []], br = rng(19), sow = (u, y, v, k) => sets[br() < 0.6 ? 0 : 1].push([u, y, v, br() * 6, k * (0.8 + br() * 0.4)]);
  for (const [f, a, b] of troughs) for (let s = a; s <= b; s += 1.25) { const p = f.at(s, 0, -0.2), q = f.at(s + 0.5, 0, 0.25); sow(p[0], 14.6, p[2], 0.75); sow(q[0], 13.7, q[2], 0.6); if (br() < 0.7) sow(q[0], 12.8 - br() * 0.9, q[2], 0.5); }   // ivy spilling from the planters over the shopfronts
  for (const [u, v] of [[53, 91], [56, 91], [71, 91], [90, 91], [112, 91], [122, 84]]) { box(G("cushion"), u - 1, u + 1, 14.3, 16, v - 1, v + 1, "y"); sow(u, 15.8, v, 1.2); }
  for (const [u, v] of [[64, 66], [83, 66], [87.5, 66]]) { box(G("base"), u - 1, u + 1, RD, RD + 1.8, v - 1, v + 1, "y"); sow(u, RD + 1.7, v, 1.15); }
  ["leaf", "leafB"].forEach((m, i) => inst("shrubs-" + m, m, clump, sets[i]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `227-w-chicago-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 10, homes: 56 };
  return group;
}
