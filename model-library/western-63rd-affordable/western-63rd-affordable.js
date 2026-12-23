/*
 * 6301 S. Western Ave (2355 W. 63rd St), Chicago Lawn, Chicago: the 5-story affordable apartment building at the south-east corner of
 * Western Ave and 63rd St, for Chicago Cityscape's Real-Time Development Map. This building and its own site only.
 *
 * City permit 101067018 (October 7, 2025): 5 stories, 44 homes over one shop, 11 parking spaces. Southwest Organizing Project and
 * Brinshore Development; architect K2 Studio. Drawn FINISHED, from K2 Studio's set published in October 2025: site plan, floor plans,
 * four elevations and three renderings. The three-story building that stood here was demolished in 2026.
 *
 * Local metres: x east, y up, z south; y = 0 is the new ground-floor slab. The building is drawn in feet in its own frame: u east from
 * the Western Ave lot line, v south from the 63rd St lot line, h up; the frame is turned 1.14 degrees, parallel to the lot.
 *
 *   MEASURED OR PRINTED
 *   - Place: Cook County's 2025 parcel 20-19-100-001, from its north-west corner.
 *   - Printed on the drawings: 134 ft 9 in by 97 ft; the wing along Western Ave 55 ft 6 in deep; 4 ft behind; parapets 63 ft 1 in and
 *     61 ft 7 in, roof deck 58 ft 9 in.
 *   SCALED (about 0.4 ft either way): columns, walls, the 63rd St wing's slant, sidewalks, trees, planters and bus shelters from the site
 *     and floor plans; every window, opening, canopy, sunshade and the elevator overrun from the elevations. Their widths are fitted to
 *     the printed 134 ft 9 in and their heights to the printed levels: the two scales differ by 4.5 percent in the published copy.
 *   FROM THE RENDERINGS: colors, wood look, window frames, canopies, sunshades, planting, the "6301" and "2355 W 63RD ST" signs.
 *   ASSUMED: roof units, shades behind the glass, the refuse room's gates, plant species. The drawings leave a tall panel on the south
 *     wall for a mural; its design isn't legible, so plain colored bands stand in for it (mural: false leaves the panel blank).
 *   The renderings' "LEASE SPACE" sign is left out. `parking: false` leaves out the 11 spaces and their pavement.
 *
 * Sources and notes: model-library/western-63rd-affordable/western-63rd-affordable.md
 *   One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px. Window bars and panel joints are painted, so
 *   they blur with distance instead of shimmering.
 *
 *   import { buildWestern63rd, western63rdSite } from "./western-63rd-affordable.js";
 *   scene.add(buildWestern63rd({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_NW = [-87.6834292, 41.7790734], TURN = 1.14 * Math.PI / 180;      // the lot's north-west corner; its lines' turn
export const WESTERN_63RD_CENTRE = [-87.6832462, 41.7788911];              // the middle of the building
export const WESTERN_63RD_BBOX = [-87.68353, 41.77869, -87.68303, 41.77913];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Building feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = [(LOT_NW[0] - WESTERN_63RD_CENTRE[0]) * KX(WESTERN_63RD_CENTRE[1]), (WESTERN_63RD_CENTRE[1] - LOT_NW[1]) * KY];
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];
const LOT = [[0, 0], [101.4, 0], [101.4, 135.1], [0, 135.1]];

// The lot, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function western63rdSite(origin = WESTERN_63RD_CENTRE) {
  const cx = (WESTERN_63RD_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - WESTERN_63RD_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const western63rdFootprints = western63rdSite;                      // the name the Development Map's list uses

// ---- heights, feet above the ground-floor slab
const PITCH = 10.75, ROW = 17.6, WH = 7;                                    // floor to floor; the 2nd floor's window sill; the windows' height
const BASE = 14.2, RED = 26.75, HI = 63.08, LO = 61.58, ROOF = 58.75, OVER = 70;   // upper floors' underside, the wood-look box's, the two parapets, the roof, the elevator overrun
const L1 = 134.75, WING = 55.5;                                             // length on Western Ave; depth of the Western Ave wing
const KINK = [45.3, 0], NE = [97.2, 4.76], SE = [97.2, 55.6], IN = [WING, 51.8];   // the 63rd St wing's slanted outline: north wall's bend, its two east corners, the inside corner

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

export function buildWestern63rd({ THREE, origin = WESTERN_63RD_CENTRE, parking = true, mural = true } = {}) {   // parking: the 11 spaces, which the map leaves out
  const group = new THREE.Group();
  group.name = "western-63rd-affordable";
  group.position.set((WESTERN_63RD_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - WESTERN_63RD_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "western-63rd-affordable-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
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
  // The windows' lights: 8 narrow (an opening sash below), then 8 wide (two lights over one); black frames, sky above and dim rooms below
  const NL = 16;
  const glassTex = canvasTex(1024, 256, (g) => {
    const r = rng(6301);
    for (let i = 0; i < NL; i++) {
      const x = i * 64, k = 0.88 + r() * 0.24, v = g.createLinearGradient(0, 0, 0, 256), warm = i % 8 === 5;
      v.addColorStop(0, shade(0x7f9dbb, k)); v.addColorStop(0.55, shade(0x6585a4, k)); v.addColorStop(1, shade(warm ? 0x86735c : 0x4c6176, k));
      g.fillStyle = v; g.fillRect(x, 0, 64, 256);
      const drop = [0.3, 0, 0.62, 0.2, 0, 0.35, 0.12, 0][i % 8] * 256;
      if (drop) { g.fillStyle = "rgba(214,214,210,.6)"; g.fillRect(x, 0, 64, drop); g.fillStyle = "rgba(50,54,60,.35)"; g.fillRect(x, drop, 64, 3); }
      const e = i < 8 ? 6 : 4; g.fillStyle = "#17181a"; g.fillRect(x, 0, e, 256); g.fillRect(x + 64 - e, 0, e, 256); g.fillRect(x, 0, 64, 10); g.fillRect(x, 244, 64, 12);
      g.fillRect(x, 166, 64, 13); if (i >= 8) g.fillRect(x + 22, 0, 5, 170);
    }
  });
  // Shop and lobby glass: 8 tall lights with a transom bar, a dim warm room behind
  const shopTex = canvasTex(1024, 256, (g) => {
    const r = rng(41);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, "#8397a6"); v.addColorStop(0.4, "#6d7d88"); v.addColorStop(0.75, "#615f5b"); v.addColorStop(1, "#46433f");
      g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      for (let j = 0; j < 3; j++) { g.fillStyle = `rgba(255,226,176,${0.2 + r() * 0.3})`; g.fillRect(x + 12 + r() * 90, 20 + r() * 40, 14, 5); }
      g.fillStyle = "rgba(40,34,30,.35)"; g.fillRect(x, 205, 128, 5); for (let j = 0; j < 3; j++) g.fillRect(x + 12 + r() * 90, 205, 6, 51);
      g.fillStyle = "#17181a"; g.fillRect(x, 0, 5, 256); g.fillRect(x + 123, 0, 5, 256); g.fillRect(x, 0, 128, 6); g.fillRect(x, 84, 128, 8); g.fillRect(x, 246, 128, 10);
    }
  });
  // Cladding panels: six courses to a floor with dark joints between them, upright joints here and there; wood adds grain, stone adds speckle
  const panelTex = (hex, seed, { joint = 0.4, grain = 0, speck = 0, ph = PITCH } = {}) => canvasTex(1024, 512, (g) => {
    const r = rng(seed), n = 6, hh = 512 / n; g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 1024, 512);
    for (let j = 0; j < n; j++) {
      const cuts = [0, 230 + r() * 160, 560 + r() * 160, 1024];
      for (let i = 1; i < cuts.length; i++) {
        const a = cuts[i - 1], w = cuts[i] - a; g.fillStyle = shade(hex, 0.93 + r() * 0.14); g.fillRect(a, j * hh, w, hh);
        for (let q = 0; q < grain; q++) { const yy = j * hh + r() * hh; g.fillStyle = r() < 0.6 ? "rgba(70,20,4,.24)" : "rgba(255,150,90,.13)"; g.fillRect(a + r() * w * 0.4, yy, w * (0.3 + r() * 0.6), 1.5 + r() * 2.5); }
        g.fillStyle = shade(hex, joint); g.fillRect(a, j * hh, 3, hh);
      }
      for (let q = 0; q < speck; q++) { g.fillStyle = r() < 0.5 ? "rgba(90,92,96,.13)" : "rgba(255,255,255,.28)"; g.fillRect(r() * 1024, j * hh + r() * hh, 5, 4); }
      g.fillStyle = shade(hex, joint); g.fillRect(0, j * hh, 1024, 5);
    }
  }, 24, ph, ROW + WH);
  const ribTex = (hex, k) => canvasTex(256, 32, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = shade(hex, 1); g.fillRect(i * 32, 0, 24, 32); g.fillStyle = shade(hex, k); g.fillRect(i * 32 + 24, 0, 8, 32); } }, 5, 1);
  const slatTex = canvasTex(128, 32, (g) => { for (let i = 0; i < 4; i++) { g.fillStyle = "#7d5239"; g.fillRect(i * 32, 0, 19, 32); g.fillStyle = "#2c2522"; g.fillRect(i * 32 + 19, 0, 13, 32); } }, 2.4, 1);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.9 + r() * 0.18); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.76); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const paverTex = canvasTex(256, 256, (g) => { const r = rng(12); g.fillStyle = "#6f5a50"; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { g.fillStyle = shade(0x93705f, 0.9 + r() * 0.22); g.fillRect(i * 64 + (j % 2) * 32 + 1.5, j * 32 + 1.5, 61, 29); } }, 4, 4);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  // Stand-in for the mural: four curving upright bands in the building's own colors
  const muralTex = canvasTex(256, 1024, (g) => {
    g.fillStyle = "#cfa24e"; g.fillRect(0, 0, 256, 1024);
    [["#c98a2c", 60], ["#b5562c", 118], ["#7c3a26", 172], ["#5f6a6c", 216]].forEach(([c, x], i) => { g.fillStyle = c; g.beginPath(); g.moveTo(256, 0); g.lineTo(x, 0); g.bezierCurveTo(x + 70 - i * 12, 300, x - 66 + i * 10, 640, x + 14, 1024); g.lineTo(256, 1024); g.fill(); });
  });
  const signTex = (txt, w, px) => canvasTex(w, 96, (g) => { g.clearRect(0, 0, w, 96); g.fillStyle = "#1b1b1c"; g.font = `500 ${px}px 'DIN Condensed', 'Helvetica Neue', Helvetica, Arial, sans-serif`; g.textBaseline = "middle"; g.textAlign = "center"; g.fillText(txt, w / 2, 52, w - 8); });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 };
  mat("glass", 0x6d89a4, glassTex, { roughness: 0.5, metalness: 0.05, ...(glassTex ? { emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.22 } : {}) });
  mat("shop", 0x6b6f72, shopTex, { roughness: 0.5, metalness: 0.05, ...(shopTex ? { emissive: 0xffffff, emissiveMap: shopTex, emissiveIntensity: 0.28 } : {}) });
  mat("wood", 0xae552d, panelTex(0xae552d, 3, { joint: 0.35, grain: 26 }));   // the wood-look box on the corner
  mat("grey", 0x767472, panelTex(0x767472, 4, { joint: 0.5 }));               // the grey panels
  mat("white", 0xe6e6e3, panelTex(0xe6e6e3, 5, { joint: 0.26, speck: 260 })); // the pale panels, south end and ground floor
  mat("cream", 0xcfc8ba, ribTex(0xcfc8ba, 0.8));                              // the ribbed walls toward the parking court
  mat("gold", 0xc98323, null, metal); mat("gold-joint", 0x8f5a14, null, metal); mat("sage", 0xa6aa8d); mat("black", 0x222325, null, metal); mat("bronze", 0x5a3b28, null, metal);
  mat("cap", 0xc9c3b2, null, metal); mat("slat", 0x4a3428, slatTex); mat("brown", 0x7a5442, ribTex(0x7a5442, 0.75)); mat("soffit", 0x4c4d4f);
  if (mural) mat("mural", 0xc98a2c, muralTex); else mat("mural", 0xd8d0be);
  mat("sign-6301", 0x1b1b1c, signTex("6301", 224, 104), { transparent: true, alphaTest: 0.4 }); mat("sign-2355", 0x1b1b1c, signTex("2355 W 63RD ST", 640, 104), { transparent: true, alphaTest: 0.4 });
  mat("roof", 0xd6d4cd, speckle(0xd6d4cd, 6, false, 10)); mat("inner", 0xc2bfb7); mat("unit", 0x9a9e9e, null, metal); mat("fan", 0x3d4041, null, metal);
  mat("walk", 0xc4c0b6, speckle(0xc4c0b6, 7, true, 5)); mat("curb", 0xaca89f); mat("paver", 0x93705f, paverTex); mat("apron", 0xb5b1a7, speckle(0xb5b1a7, 8, false, 6)); mat("planter", 0x8e8f8a, speckle(0x8e8f8a, 9, false, 6)); mat("soil", 0x51463a);
  mat("bark", 0x5d4c3c); mat("steel", 0x8d9396, null, metal); mat("clear", 0x9fb3bf, null, { transparent: true, opacity: 0.35, depthWrite: false, side: THREE.DoubleSide, roughness: 0.6 });
  mat("leaf", 0x55783a, leafTex(0x55783a, 31), { roughness: 1 }); mat("grass", 0x9aa04e, leafTex(0x9aa04e, 32), { roughness: 1 }); mat("bloom", 0xa8485a, leafTex(0xa8485a, 33), { roughness: 1 });
  if (parking) { mat("asphalt", 0x6b6b69, speckle(0x6b6b69, 17, false, 8)); mat("paint", 0xe9e7df); }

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
    im.name = "western-63rd-affordable-" + name; body.add(im); tris += T.p.length / 9 * places.length;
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
  const inset = (r, k) => { const s = area(r) > 0 ? 1 : -1; return r.map((p, i) => {   // a square-cornered outline moved in by k
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], e = unit([p[0] - a[0], p[1] - a[1], 0]), f = unit([b[0] - p[0], b[1] - p[1], 0]);
    return [p[0] + k * s * (-e[1] - f[1]), p[1] + k * s * (e[0] + f[0])]; }); };
  // ---------------------------------------------------------------- walls with openings
  const gr = rng(63);
  // A stretch of wall with rectangular holes [s0, s1, y0, y1], and the holes' reveals, `deep` feet
  const wall = (f, m, s0, s1, y0, y1, o = 0, holes = [], deep = 0.35) => {
    const hs = holes.filter((h) => h[1] > s0 && h[0] < s1), ys = [...new Set([y0, y1, ...hs.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) {
      const mid = (ys[i - 1] + ys[i]) / 2; let s = s0;
      for (const h of hs.filter((q) => q[2] < mid && q[3] > mid).sort((a, b) => a[0] - b[0])) { if (h[0] > s + 0.01) f.flat(G(m), s, h[0], ys[i - 1], ys[i], o); s = h[1]; }
      if (s1 > s + 0.01) f.flat(G(m), s, s1, ys[i - 1], ys[i], o);
    }
    if (deep) for (const [a, b, c, d] of hs) {
      const T = G("black"), q = (p, n) => quad(T, ...p, n);
      q([f.at(a, c, o - deep), f.at(a, c, o), f.at(a, d, o), f.at(a, d, o - deep)], f.t); q([f.at(b, c, o - deep), f.at(b, c, o), f.at(b, d, o), f.at(b, d, o - deep)], f.m);
      q([f.at(a, c, o - deep), f.at(b, c, o - deep), f.at(b, c, o), f.at(a, c, o)], [0, 1, 0]); q([f.at(a, d, o - deep), f.at(b, d, o - deep), f.at(b, d, o), f.at(a, d, o)], [0, -1, 0]);
    }
  };
  // One window, of narrow (n) and wide (w) lights with a colored panel between two; trim: "box" a projecting bronze and gold surround, "shade"
  // a slatted sunshade above, "" just its black frame
  const light = (f, a, b, k, y, o) => { const c = (k === "w" ? 8 : 0) + Math.floor(gr() * 8), u0 = c / NL + 0.0005, u1 = (c + 1) / NL - 0.0005; f.flat(G("glass"), a, b, y, y + WH, o, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); };
  const window1 = (f, [a, b, k, trim], y, o, panel) => {
    const d = o - 0.45;
    if (k.length === 1) light(f, a, b, k, y, d);
    else {
      const nn = 3.15, w = [...k].map((c) => (c === "w" ? 4.75 : nn)), gap = b - a - w[0] - w[1]; light(f, a, a + w[0], k[0], y, d); light(f, b - w[1], b, k[1], y, d);
      f.bar(G(panel), a + w[0], a + w[0] + gap, y, y + WH, d, o - 0.08);
    }
    if (trim === "box") {                                                      // bronze outside, gold inside
      const e = 0.32, p = o + 0.62, q = G("bronze"), i = G("gold"), A = a - e, B2 = b + e, y0 = y - e, y1 = y + WH + e;
      f.bar(q, A, B2, y1 - e, y1, o, p); f.bar(q, A, B2, y0, y0 + e, o, p); f.bar(q, A, a, y, y + WH, o, p); f.bar(q, b, B2, y, y + WH, o, p);
      f.bar(i, a, a + 0.09, y, y + WH, d, p - 0.05); f.bar(i, b - 0.09, b, y, y + WH, d, p - 0.05); f.bar(i, a + 0.09, b - 0.09, y, y + 0.09, d, p - 0.05); f.bar(i, a + 0.09, b - 0.09, y + WH - 0.09, y + WH, d, p - 0.05);
    } else {
      const T = G("black"), e = 0.14, p = o + 0.08; f.bar(T, a - e, b + e, y + WH, y + WH + e, o, p); f.bar(T, a - e, b + e, y - e, y, o, p); f.bar(T, a - e, a, y, y + WH, o, p); f.bar(T, b, b + e, y, y + WH, o, p);
      if (trim === "shade") {
        const h = y + WH + 0.2, D = 2.5, A = a - 0.35, B2 = b + 0.35;
        f.bar(G("bronze"), A, B2, h, h + 0.42, o + D - 0.18, o + D); f.bar(G("bronze"), A, A + 0.18, h, h + 0.42, o, o + D - 0.18); f.bar(G("bronze"), B2 - 0.18, B2, h, h + 0.42, o, o + D - 0.18);
        for (const [yy, n] of [[h + 0.34, [0, 1, 0]], [h + 0.06, [0, -1, 0]]]) quad(G("slat"), f.at(A + 0.18, yy, o), f.at(B2 - 0.18, yy, o), f.at(B2 - 0.18, yy, o + D - 0.18), f.at(A + 0.18, yy, o + D - 0.18), n, [[A, 0], [B2, 0], [B2, D], [A, D]]);
      }
    }
  };
  // A stretch of an upper wall with its windows on the 2nd to 5th floors (or those listed)
  const upper = (f, m, s0, s1, y0, y1, ws, { o = 0, rows = [0, 1, 2, 3], panel = "black" } = {}) => {
    const ys = rows.map((i) => ROW + i * PITCH); wall(f, m, s0, s1, y0, y1, o, ws.flatMap((w) => ys.map((y) => [w[0], w[1], y, y + WH])), 0.45);
    for (const w of ws) for (const y of ys) window1(f, w, y, o, panel);
  };
  const shopLights = (f, a, b, y0, y1, n, o = 0) => { const w = (b - a) / n; for (let i = 0; i < n; i++) { const c = Math.floor(gr() * 8), u0 = c / 8 + 0.001, u1 = (c + 1) / 8 - 0.001; f.flat(G("shop"), a + i * w, a + (i + 1) * w, y0, y1, o, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); } };
  const doors = (f, a, b, o) => { f.bar(G("black"), a, a + 0.25, 0.3, 7.4, o, o + 0.12); f.bar(G("black"), b - 0.25, b, 0.3, 7.4, o, o + 0.12); const m = (a + b) / 2; f.bar(G("black"), m - 0.22, m + 0.22, 0.3, 7.4, o, o + 0.12); for (const s of [m - 0.42, m + 0.32]) f.bar(G("steel"), s, s + 0.1, 3, 4.4, o + 0.12, o + 0.25); };
  const SL = 0.4;                                                              // the slab stands on the sidewalk's level
  const TOPG = 11.1;                                                           // the shopfronts' and canopies' line

  const W = frame([0, 0], [0, L1]), N = frame([KINK[0], 0], [0, 0]), NS = frame(NE, KINK), E = frame(SE, NE), WS = frame(IN, SE), EB = frame([WING, L1], IN);
  const SB = frame([0, L1], [WING, L1]), SET = 1.2, ST2 = frame([0, L1 - SET], [WING, L1 - SET]);   // the stair's part of the south wall steps back

  // ---- Western Ave: the wood-look box (standing 0.35 ft out, 1 ft out on 63rd St), grey panels under it, the gold slot, the pale south end
  const RO = 0.35, RN = 1, rw = frame([-RO, -RN], [-RO, 94.5]), k = RN;       // the box's west face; its s is v + 1
  const wR = [[24, 27.6, "n", "box"], [36, 39.6, "n", "box"], [45, 54.5, "nw", ""], [60, 63.5, "n", "box"], [69, 78.4, "nw", ""], [84, 87.5, "n", "box"]].map(([a, b, ...r]) => [a + k, b + k, ...r]);
  const bay = [6.3 + k, 15.9 + k, "nw", ""];
  upper(rw, "wood", 0, 66.5 + k, RED, HI - 0.3, [bay, ...wR.slice(0, 4)], { rows: [1, 2, 3], panel: "gold" });
  upper(rw, "wood", 66.5 + k, 94.5 + k, BASE, HI - 0.3, wR.slice(4), { panel: "gold" });
  upper(W, "grey", 0, 66.5, BASE, RED, [[6.3, 15.9, "nw", ""], [24, 27.6, "n", "box"], [36, 39.6, "n", "box"], [45, 54.5, "nw", ""], [60, 63.5, "n", "box"]], { rows: [0], panel: "gold" });
  box(G("black"), -RO, 0, RED - 0.18, RED, -RN, 66.5, "XYz"); quad(G("wood"), [-RO, BASE, 66.5], [0, BASE, 66.5], [0, RED, 66.5], [-RO, RED, 66.5], [0, 0, -1]); quad(G("wood"), [-RO, BASE, 66.5], [0, BASE, 66.5], [0, BASE, 94.5], [-RO, BASE, 94.5], [0, -1, 0]);
  { // the black surround that ties three floors of corner windows together, grey panels between
    const [a, b] = bay, y0 = ROW + PITCH - 0.5, y1 = ROW + 3 * PITCH + WH + 0.5, T = G("black"), p = 2.1;
    rw.bar(T, a - 0.35, a, y0, y1, 0, p); rw.bar(T, b, b + 0.35, y0, y1, 0, p); rw.bar(T, a, b, y1 - 0.35, y1, 0, p); rw.bar(T, a, b, y0, y0 + 0.35, 0, p);
    for (const i of [1, 2]) rw.bar(G("grey"), a, b, ROW + i * PITCH + WH + 0.15, ROW + (i + 1) * PITCH - 0.15, 0.1, p - 0.12);
  }
  { // the slot between the two halves
    const a = 94.5, b = 97.4, d = 2.6; W.flat(G("gold"), a, b, BASE, LO - 0.3, -d); quad(G("wood"), [-RO, BASE, a], [d, BASE, a], [d, HI - 0.3, a], [-RO, HI - 0.3, a], [0, 0, 1]); quad(G("white"), [0, BASE, b], [d, BASE, b], [d, LO - 0.3, b], [0, LO - 0.3, b], [0, 0, -1]);
  }
  const wW = [[99.7, 103.1, "n", "shade"], [109, 118.3, "nw", "shade"], [124.3, 129.1, "w", "shade"]];
  upper(W, "white", 97.4, L1, BASE, LO - 0.3, wW, { panel: "grey" });
  const spandrels = (f, ws, o = 0) => { for (const [a, b] of ws) for (let i = 0; i < 3; i++) f.bar(G("grey"), a, b, ROW + i * PITCH + WH + 0.66, ROW + (i + 1) * PITCH - 0.14, o, o + 0.05); };
  spandrels(W, wW);

  // ---- 63rd St: the box's end, then grey panels round the bend and over the driveway
  const rn = frame([25.7, -RN], [-RO, -RN]); upper(rn, "wood", 0, rn.L, RED, HI - 0.3, [[6.2, 9.7, "n", "box"], [15.8, 19.3, "n", "box"]], { rows: [1, 2, 3], panel: "gold" });
  quad(G("wood"), [25.7, RED, -RN], [25.7, RED, 0], [25.7, HI - 0.3, 0], [25.7, HI - 0.3, -RN], [1, 0, 0]); box(G("black"), 0, 25.7, RED - 0.18, RED, -RN, 0, "ZYx");
  const nx = KINK[0] - 25.7; upper(N, "grey", 0, nx, BASE, LO - 0.3, [[6.7, 10.2, "n", "box"]], { panel: "gold" }); upper(N, "grey", nx, KINK[0], BASE, RED, [[25.8, 29.3, "n", "box"], [35.4, 38.9, "n", "box"]], { rows: [0], panel: "gold" });
  upper(NS, "grey", 0, NS.L, BASE, LO - 0.3, [[6.2, 11.1, "w", "box"], [16.4, 21.3, "w", "box"], [26.6, 35.8, "nw", ""], [42.2, 51.4, "wn", ""]], { panel: "gold" });
  // ---- the back: grey panels on the wing's end, pale ribbed walls round the parking court, the pale south end
  upper(E, "grey", 0, E.L, BASE, LO - 0.3, [[4.8, 9.6, "w", ""], [E.L - 5.9, E.L - 1.1, "w", ""]]);
  upper(WS, "cream", 0, WS.L, BASE, LO - 0.3, [[1, 5.9, "w", ""], [8.8, 18.3, "wn", ""], [20.7, 25.6, "w", ""], [31, 35.9, "w", ""]], { panel: "cream" });
  upper(EB, "cream", 0, EB.L, BASE, LO - 0.3, [[11.4, 20.9, "wn", ""], [26.6, 30.2, "n", ""], [35.1, 44.7, "nw", ""], [49, 52.6, "n", ""], [62.6, 71.3, "nn", ""], [75.3, 78.9, "n", ""]], { panel: "cream" });
  const sW = [[4.4, 9.3, "w", "shade"], [18, 22.9, "w", "shade"], [26.3, 29.8, "n", ""]];
  upper(SB, "white", 0, 33, BASE, LO - 0.3, sW); spandrels(SB, sW); quad(G("white"), [33, 0, L1 - SET], [33, 0, L1], [33, LO - 0.3, L1], [33, LO - 0.3, L1 - SET], [1, 0, 0]);
  upper(ST2, "cream", 33, WING, BASE, LO - 0.3, [[48.2, 51.7, "n", "shade"]]); quad(G("cream"), [WING, BASE, L1 - SET], [WING, BASE, L1], [WING, LO - 0.3, L1], [WING, LO - 0.3, L1 - SET], [-1, 0, 0]); quad(G("cream"), [WING - 0.35, BASE, L1], [WING, BASE, L1], [WING, LO - 0.3, L1], [WING - 0.35, LO - 0.3, L1], [0, 0, 1]); quad(G("cream"), [WING - 0.35, BASE, L1 - SET], [WING - 0.35, BASE, L1], [WING - 0.35, LO - 0.3, L1], [WING - 0.35, LO - 0.3, L1 - SET], [-1, 0, 0]);
  ST2.bar(G("mural"), 36.3, 45.9, 17.7, 56.6, 0, 0.12); ST2.flat(G("mural"), 36.3, 45.9, 17.7, 56.6, 0.13, [[0, 0], [1, 0], [1, 1], [0, 1]]);

  // ---- parapets and roof
  const lo = [[25.7, 0], KINK, NE, SE, IN, [WING, L1], [0, L1], [0, 97.4], [2.6, 97.4], [2.6, 94.5], [25.7, 94.5]], hi = [[-RO, -RN], [25.7, -RN], [25.7, 94.5], [-RO, 94.5]];
  plate("roof", lo, ROOF); plate("roof", hi, ROOF + 0.02);
  const parapet = (ring, top, skip = []) => ring.forEach((a, i) => { if (skip.includes(i)) return; const f = frame(ring[(i + 1) % ring.length], a); f.flat(G("inner"), 0, f.L, ROOF, top - 0.3, -0.9); });
  parapet(lo, LO, [9, 10]); parapet(hi, HI);
  const cap = (ring, top) => { const rr = inset(ring, 0.95), out = inset(ring, -0.12); plate("cap", out, top, { t: 0.4, holes: [rr] }); ringWall("cap", rr, top - 0.4, top, -1); };
  // the slanted wing's corners aren't square, so its caps are cut to the mitres here
  const mitre = (ring, d) => { const s = area(ring) > 0 ? 1 : -1; return ring.map((p, i) => { const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length], e = unit([p[0] - a[0], p[1] - a[1], 0]), f = unit([b[0] - p[0], b[1] - p[1], 0]), n1 = [-e[1] * s, e[0] * s], n2 = [-f[1] * s, f[0] * s], q = 1 + n1[0] * n2[0] + n1[1] * n2[1]; return [p[0] + d * (n1[0] + n2[0]) / q, p[1] + d * (n1[1] + n2[1]) / q]; }); };
  { const out = mitre(lo, -0.12), inn = mitre(lo, 0.95); out[0][0] = inn[0][0] = out[10][0] = inn[10][0] = 25.7; plate("cap", out, LO, { t: 0.4, holes: [inn] }); ringWall("cap", inn, LO - 0.4, LO, -1); }
  cap(hi, HI);
  for (const [p, q] of [[[25.76, 0.02], [25.76, 94.5]]]) quad(G("wood"), [p[0], LO - 0.3, p[1]], [q[0], LO - 0.3, q[1]], [q[0], HI - 0.3, q[1]], [p[0], HI - 0.3, p[1]], [1, 0, 0]);
  quad(G("inner"), [25.76, ROOF, 1], [25.76, ROOF, 94.5], [25.76, LO - 0.3, 94.5], [25.76, LO - 0.3, 1], [1, 0, 0]);
  box(G("cream"), 29.2, 42.9, ROOF, OVER - 0.8, 25.4, 34.4, "yY"); box(G("cap"), 29, 43.1, OVER - 0.8, OVER, 25.2, 34.6);
  // roof equipment, assumed: a condenser for each home, in rows on low rails, two ventilators, and small vents
  const cond = [], vents = []; for (let i = 0; i < 14; i++) for (const u of [33, 37.4]) cond.push([u, ROOF, 44 + i * 5.4]); for (let i = 0; i < 8; i++) for (const v of [22, 26.4]) cond.push([53 + i * 4.6, ROOF, v + i * 0.42]);
  inst("condensers", "unit", part((T) => box(T, -1.3, 1.3, 0.8, 3.7, -1.3, 1.3)), cond.map(([a, b, c]) => [a, b, c]));
  inst("condenser-fans", "fan", part((T) => { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, b = a + Math.PI / 5; T.p.push(0, 3.73, 0, Math.cos(b), 3.73, Math.sin(b), Math.cos(a), 3.73, Math.sin(a)); T.u.push(0, 0, 1, 0, 0, 1); } box(T, -1.2, -0.9, 0, 0.8, -1.5, 1.5, "yY"); box(T, 0.9, 1.2, 0, 0.8, -1.5, 1.5, "yY"); }), cond);
  for (const [u, v] of [[10, 30], [17, 58], [9, 84], [15, 112], [46, 118], [84, 42], [66, 40]]) vents.push([u, ROOF, v]);
  inst("vents", "unit", part((T) => { box(T, -0.5, 0.5, 0, 1.6, -0.5, 0.5, "y"); box(T, -0.8, 0.8, 1.6, 1.9, -0.8, 0.8); }), vents);
  for (const [a, b, c, d] of [[8, 16, 40, 48], [8, 16, 100.5, 108]]) { box(G("fan"), a + 0.3, b - 0.3, ROOF + 0.02, ROOF + 0.8, c + 0.3, d - 0.3, "yY"); box(G("unit"), a, b, ROOF + 0.8, ROOF + 4.4, c, d); box(G("fan"), a + 1, b - 1, ROOF + 4.4, ROOF + 4.7, c + 1, d - 1, "y"); }

  // ---------------------------------------------------------------- the ground floor
  const gw = (f, m, s0, s1, y1 = BASE, holes = [], o = 0, d = 0.4) => wall(f, m, s0, s1, 0, y1, o, holes, d);
  const fronts = [[24, 39.6, 5], [45, 54.5, 3], [60, 63.6, 1]];
  gw(W, "white", 16, 66.5, BASE, fronts.map(([a, b]) => [a, b, 0.9, TOPG])); for (const [a, b, n] of fronts) shopLights(W, a, b, 0.9, TOPG, n, -0.4);
  // the corner entrance: a gold pier, glass set back 4.35 ft on Western Ave
  const P = 4.35, wc = frame([P, 1.1], [P, 16]); shopLights(wc, 0, 14.9, SL, TOPG, 7); doors(wc, 5, 9.6, 0); wall(wc, "white", 0, 14.9, TOPG, BASE);
  quad(G("white"), [0, 0, 16], [P, 0, 16], [P, BASE, 16], [0, BASE, 16], [0, 0, -1]); box(G("gold"), 0, P, 0, BASE, 0, 1.1, "yY"); for (const y of [2, 3.85, 5.7, 7.55, 9.4]) box(G("gold-joint"), -0.02, P + 0.02, y, y + 0.08, -0.02, 1.12);
  shopLights(N, KINK[0] - 9.8, KINK[0] - P, SL, TOPG, 2, -0.1); wall(N, "white", KINK[0] - 9.8, KINK[0] - P, TOPG, BASE); gw(N, "white", 0, KINK[0] - 9.8, BASE, [[2.4, 5.3, SL, TOPG]]); shopLights(N, 2.4, 5.3, SL, TOPG, 1, -0.4); quad(G("white"), [9.8, 0, 0], [9.8, 0, 1], [9.8, TOPG, 1], [9.8, TOPG, 0], [-1, 0, 0]);
  // the second entrance: gold canopy, gold pier, doors set back 3.2 ft
  gw(W, "gold", 66.5, 69, TOPG); gw(W, "gold", 78.5, 83, TOPG); shopLights(W, 69, 78.5, SL, TOPG, 3, -0.4); const wd = frame([3.2, 83], [3.2, 97.4]); shopLights(wd, 0, 14.4, SL, TOPG, 5); doors(wd, 5.7, 11.5, 0); wall(W, "gold", 66.5, 97.4, TOPG, BASE);
  for (const v of [69, 78.5]) quad(G("gold"), [0, SL, v], [0.4, SL, v], [0.4, TOPG, v], [0, TOPG, v], [0, 0, v > 70 ? -1 : 1]);
  for (const [v, m, n] of [[83, "gold", 1], [97.4, "white", -1]]) quad(G(m), [0, 0, v], [3.2, 0, v], [3.2, TOPG, v], [0, TOPG, v], [0, 0, n]); quad(G("soffit"), [0, TOPG, 83], [3.2, TOPG, 83], [3.2, TOPG, 97.4], [0, TOPG, 97.4], [0, -1, 0]); quad(G("soffit"), [0, TOPG, 1.1], [P, TOPG, 1.1], [P, TOPG, 16], [0, TOPG, 16], [0, -1, 0]);
  quad(G("soffit"), [0, BASE, 94.5], [2.6, BASE, 94.5], [2.6, BASE, 97.4], [0, BASE, 97.4], [0, 1, 0]);
  gw(W, "white", 97.4, L1); gw(SB, "white", 0, 18);
  // canopies: gold round the corner and over the second entrance, sage over the homes' entrance
  const slab = (m, ring, y0, y1) => { plate(m, ring, y1); plate(m, ring, y0, { down: true }); ringWall(m, ring, y0, y1); };
  slab("gold", [[-2.6, -2.5], [25.7, -2.5], [25.7, -0.03], [-0.03, -0.03], [-0.03, 16], [-2.6, 16]], TOPG, BASE - 0.12); slab("gold", [[-2, 66.3], [-0.03, 66.3], [-0.03, 97.6], [-2, 97.6]], TOPG, BASE - 0.12);
  for (const v of [3.6, 9.7]) box(G("gold-joint"), -2.62, -2.6, TOPG, BASE - 0.12, v, v + 0.08, "X"); for (const u of [6.9, 16.3]) box(G("gold-joint"), u, u + 0.08, TOPG, BASE - 0.12, -2.52, -2.5, "Z"); for (const v of [76.6, 87]) box(G("gold-joint"), -2.02, -2, TOPG, BASE - 0.12, v, v + 0.08, "X");
  slab("sage", [[39.9, -3], [55.9, -3], [55.9, 8.8], [47.05, 8.8], [47.05, -0.03], [39.9, -0.03]], TOPG, BASE - 0.25); slab("sage", [[55.93, -0.6], [80, 1.4], [80, 11], [55.93, 11]], TOPG + 0.05, BASE - 0.3);
  const sign = (m, f, s0, s1, y0, y1, o) => f.flat(G(m), s0, s1, y0, y1, o, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  sign("sign-6301", W, -2, 2.6, 11.6, 13.6, 2.64); sign("sign-6301", N, KINK[0] - 2.6, KINK[0] + 2, 11.6, 13.6, 2.54); sign("sign-2355", N, -8.2, 3, 11.8, 13.4, 3.04);
  // the homes' lobby, behind the driveway's planter
  const ve = frame([47, 8.9], [47, 0]); quad(G("black"), [KINK[0], 0, 0], [47, 0, 0.02], [47, BASE, 0.02], [KINK[0], BASE, 0], [0, 0, -1]); shopLights(ve, 0.2, 8.7, SL, TOPG, 3); doors(ve, 2.4, 7.2, 0.02); wall(ve, "grey", 0, 8.9, TOPG, BASE);
  const ln = frame([WING, 8.9], [47, 8.9]); shopLights(ln, 0, ln.L, SL, TOPG, 3); wall(ln, "grey", 0, ln.L, TOPG, BASE);
  const eg = (v0, v1, m, holes = []) => gw(EB, m, L1 - v1, L1 - v0, BASE, holes);
  eg(8.9, IN[1], "white", [[L1 - 27, L1 - 9.4, SL, TOPG], [L1 - 45.6, L1 - 42, 4, 11]]); shopLights(EB, L1 - 27, L1 - 9.4, SL, TOPG, 5, -0.4); light(EB, L1 - 45.6, L1 - 42, "n", 4, -0.4);
  eg(IN[1], 123.3, "cream", [[23.6, 29.9, SL, TOPG], [62.6, 71.3, 4, 11]]); shopLights(EB, 23.6, 29.9, SL, TOPG, 2, -0.4); doors(EB, 23.6, 29.9, -0.4); window1(EB, [62.6, 71.3, "nn", ""], 4, 0, "cream");
  eg(123.3, L1, "white", [[1.4, 11.2, 0.3, BASE - 0.6]]); EB.flat(G("brown"), 1.4, 11.2, 0.3, 8, -0.4); EB.flat(G("slat"), 1.4, 11.2, 8, BASE - 0.6, -0.4); EB.bar(G("black"), 6.2, 6.4, 0.3, 8, -0.4, -0.25); EB.bar(G("black"), 1.4, 11.2, 8, 8.3, -0.4, -0.2);
  gw(SB, "white", 18, 33, BASE, [[18.3, 32.6, 0, BASE - 0.5]]); SB.flat(G("brown"), 18.3, 32.6, 0, 6.8, -0.4); SB.flat(G("slat"), 18.3, 32.6, 6.8, BASE - 0.5, -0.4); SB.bar(G("black"), 18.3, 32.6, 6.8, 7.1, -0.4, -0.15);
  gw(ST2, "cream", 33, WING, BASE, [[48.2, 53.4, 0, 11.3]], 0, 2.5); ST2.flat(G("black"), 48.2, 53.4, 0, 11.3, -2.5); ST2.bar(G("steel"), 48.9, 52.7, 0.3, 7.5, -2.5, -2.4); quad(G("cream"), [WING, 0, L1 - SET], [WING, 0, L1], [WING, BASE, L1], [WING, BASE, L1 - SET], [-1, 0, 0]);
  for (const [f, a, b] of [[W, 97.45, L1 + 0.1], [SB, -0.1, 32.95]]) f.bar(G("black"), a, b, BASE - 0.12, BASE + 0.16, -0.02, 0.1);
  for (const [f, a, b] of [[W, 16.1, 66.2], [N, 5.6, KINK[0] - 25.8]]) f.bar(G("black"), a, b, BASE - 0.1, BASE + 0.12, -0.02, 0.1);
  // under the 63rd St wing: its ceiling, columns, lights
  plate("soffit", [[47, 0.16], NE, SE, IN, [WING, 8.9], [47, 8.9]], BASE, { down: true });
  const cols = [[96.2, 5.6], [96.2, 29.6], [96.2, 54.5], [76, 4.2], [76, 29.6], [76, 53], [61.1, 3.4]]; for (const [u, v] of cols) box(G("grey"), u - 0.8, u + 0.8, 0, BASE, v - 0.8, v + 0.8, "yY");

  // ---------------------------------------------------------------- the site
  const WK = 0.35, CWx = -23.6, CN = -12.6, arc = (x, y, r, a0, a1, n = 9) => Array.from({ length: n }, (_, i) => { const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
  const treeAt = [[-18.8, 82.5], [-18.8, 107.5]], beds = [rect(-21.2, -16.4, 80, 85), rect(-21.6, -16.6, 102.6, 112.4)], strips = [[-23.1, -15.9, 64, 80], [-23.1, -15.9, 85, 94.5], [-23.1, -15.9, 100.4, 102.6], [-23.1, -15.9, 112.4, 117]];
  // sidewalks on Western Ave and 63rd St up to the driveway, a strip beyond it
  plate("walk", [...arc(CWx + 12, CN + 12, 12, 180, 270), [76.5, CN], [80, CN + 3.4], [80, 0], [0, 0], [0, 135.4], ...arc(CWx + 9, 126.4, 9, 90, 180, 7)], WK, { t: WK, edge: "curb", holes: beds.map((r) => [...r].reverse()) });
  for (const r of beds) plate("soil", r, WK - 0.1);
  for (const [a, b, c, d] of strips) plate("paver", rect(a, b, c, d), WK + 0.03); plate("paver", rect(47, 69, CN + 0.5, -6.3), WK + 0.03);
  plate("walk", rect(-0.02, P, 1.1, 16), SL - 0.01); plate("walk", rect(-0.02, 3.2, 83, 97.4), SL - 0.01); plate("paver", [[47, 0.02], [60, 0.02], [60, 8.88], [47, 8.88]], WK);
  // the driveway's apron across the sidewalk, and the islands its columns stand on
  plate("apron", [[80.05, CN + 1], [101, CN + 1], [101, 0.3], [80.05, 0.3]], 0.12, { t: 0.12, edge: "curb" });
  const isle = (r) => plate("paver", r, 0.45, { t: 0.45, edge: "curb" }); isle(rect(91, 101, 0.4, 11)); isle(rect(95.2, 101, 28.4, 30.8)); isle(rect(95.2, 101, 52.6, 56.4)); isle(rect(61, 78.8, 28.5, 32)); isle(rect(61, 78.8, 50.2, 55));
  plate("walk", rect(WING + 0.05, 60.9, 8.95, 123), WK, { t: WK, edge: "curb" }); plate("walk", rect(60, 79.8, 0.4, 5.9), WK, { t: WK, edge: "curb" }); plate("walk", rect(60, 60.9, 5.9, 8.95), WK, { t: WK, edge: "curb" });
  // the raised planter with its bench
  ringWall("planter", rect(60.9, 79.4, 0.9, 5.3), WK, 3.4); plate("planter", rect(60.9, 79.4, 0.9, 5.3), 3.4, { holes: [rect(61.5, 78.8, 1.5, 4.7).reverse()] }); ringWall("planter", rect(61.5, 78.8, 1.5, 4.7), 3, 3.4, -1); plate("soil", rect(61.5, 78.8, 1.5, 4.7), 3);
  box(G("bronze"), 62.6, 70, 1.5, 1.8, 5.35, 6.9); for (const u of [63.2, 69]) box(G("black"), u, u + 0.3, WK, 1.5, 5.5, 6.7, "yY");
  // bus shelters, one kept on Western Ave and one moved on 63rd St: posts, roof, glass, bench
  const shelter = (u0, u1, v0, v1, back) => {
    for (const u of [u0 + 0.2, u1 - 0.2]) for (const v of [v0 + 0.2, v1 - 0.2]) box(G("steel"), u - 0.13, u + 0.13, WK, 8.2, v - 0.13, v + 0.13, "yY");
    box(G("black"), u0 - 0.4, u1 + 0.4, 8.2, 8.75, v0 - 0.4, v1 + 0.4); const long = u1 - u0 > v1 - v0;
    if (long) { const v = back > 0 ? v1 - 0.2 : v0 + 0.2; quad(G("clear"), [u0 + 0.4, WK + 0.6, v], [u1 - 0.4, WK + 0.6, v], [u1 - 0.4, 7.8, v], [u0 + 0.4, 7.8, v], [0, 0, 1]); box(G("bronze"), u0 + 3, u1 - 2, WK + 1.4, WK + 1.65, v - 1.9, v - 0.5); for (const u of [u0 + 3.4, u1 - 2.6]) box(G("black"), u, u + 0.2, WK, WK + 1.4, v - 1.6, v - 0.8, "yY"); }
    else { const u = back > 0 ? u1 - 0.2 : u0 + 0.2; quad(G("clear"), [u, WK + 0.6, v0 + 0.4], [u, WK + 0.6, v1 - 0.4], [u, 7.8, v1 - 0.4], [u, 7.8, v0 + 0.4], [1, 0, 0]); box(G("bronze"), u - 1.9, u - 0.5, WK + 1.4, WK + 1.65, v0 + 3, v1 - 2); for (const v of [v0 + 3.4, v1 - 2.6]) box(G("black"), u - 1.6, u - 0.8, WK, WK + 1.4, v, v + 0.2, "yY"); }
  };
  shelter(-21.6, -16.8, 15.6, 27.8, 1); shelter(61.2, 74.4, -10.2, -5.8, 1);
  for (const v of [97, 98.6]) { beam(G("steel"), [-20.6, WK, v], [-20.6, WK + 2.8, v], 0.16); beam(G("steel"), [-18.6, WK, v], [-18.6, WK + 2.8, v], 0.16); beam(G("steel"), [-20.68, WK + 2.8, v], [-18.52, WK + 2.8, v], 0.16); }
  if (parking) {                                                              // the 11 spaces and the aisle, for places without the map's no-parking-lots rule
    plate("asphalt", [[61, 0.5], [101.2, 0.5], [101.2, 135], [WING + 0.1, 135], [WING + 0.1, 123.1], [61, 123.1]], 0.05);
    for (const v of [11, 17.2, 32.7, 41, 49.8, 55.5, 63.9, 72.4, 80.9, 89.4, 97.9, 106.4, 114.9, 123.4]) plate("paint", rect(61.2, 78.8, v, v + 0.33), 0.09);
  }

  // ---------------------------------------------------------------- planting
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
  const trees = treeAt.map(([u, v], i) => [u, WK - 0.1, v, i * 2.1, 0.86 + i * 0.1]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.6); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8], [-1, 0.4]]) beam(T, [0.15, 9, 0.1], [x, 17, z], 0.26); }), trees);
  inst("tree-crowns", "leaf", leaves(46, 7.2, 16, 1.9, 5), trees);
  const tuft = leaves(1, 1, 0.7, 1, 3), g1 = [], g2 = [], br = rng(19);
  for (let u = 62.4; u < 78.4; u += 1.7) for (const v of [2.3, 3.9]) (br() < 0.35 ? g2 : g1).push([u + br() * 0.4, 3, v, br() * 6, 0.75 + br() * 0.35]);
  for (let u = 63; u < 78; u += 2.6) for (const v of [51.6, 53.6]) if (Math.abs(u - 76) > 1.6) g1.push([u, 0.4, v, br() * 6, 0.8 + br() * 0.3]);
  inst("grasses", "grass", tuft, g1); inst("blooms", "bloom", tuft, g2);

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `western-63rd-affordable-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 5, homes: 44 };
  return group;
}
