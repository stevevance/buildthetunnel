/*
 * LeClaire Courts, first phase, Garfield Ridge, Chicago: the two 6-story apartment buildings on the west side of Cicero Ave between
 * 44th and 45th Sts, for Chicago Cityscape's Real-Time Development Map. These buildings and their own block only.
 *
 * City permits 101061913 (4809 W 44th St, the north building: 6 stories, 110 homes, 134 parking spaces) and 101061910 (4442 S Cicero
 * Ave, the south building: 6 stories, 73 homes), October 2025. Architect Solomon Cordwell Buenz (SCB); developers The Habitat Company and
 * Cabrera Capital Partners, with the Chicago Housing Authority. Drawn FINISHED: plans from SCB's Plan Commission presentation of December
 * 2023, looks from SCB's newer renderings of August 2024.
 *
 * Local metres: x east, y up, z south; y = 0 is the street. The block is drawn in feet in its own frame: u east from its west lot line
 * (La Crosse Ave), v south from its north lot line (44th St), h up; the frame is turned 1.05 degrees, parallel to the lot's Cicero Ave line.
 *
 *   MEASURED OR PRINTED
 *   - Place: Cook County's 2025 parcel 19-04-415-041, from its Cicero Ave line. The plan's 250.4 by 599.5 ft lot plus a 66 ft street is
 *     the parcel's 316.6 by 599.5 ft.
 *   - Printed: both buildings' height, 67 ft 6 in; the south building, 225 ft 2 in by 62 ft, its top floor 198 ft 4 in by 57 ft.
 *   SCALED (about 0.5 ft either way): both outlines, setbacks, walks, planting, trees, seat walls and fences from the site and floor plans;
 *     the north building's windows on 44th St and Cicero Ave near the corner, floor heights (10.3 ft, ground floor 16 ft) from the rendering.
 *   READ BY EYE from the aerial rendering: the south building's window columns, metal bay windows and dark recesses.
 *   ASSUMED: every wall facing the parking side (no picture shows them), roof units, doors behind, plant species, lamp posts, play equipment,
 *     shades and lights behind the glass. The two murals are plain stand-ins (mural: false leaves the wall): their artwork isn't copied.
 *   LEFT OUT: the parking lots (plain ground), the renderings' placeholder "SIGNAGE", later phases, the school and the medical building.
 *
 * Sources and notes: model-library/leclaire-courts/leclaire-courts.md
 * About 86,000 triangles and 35 materials. Window bars, brick and siding are painted, so they don't shimmer from afar.
 *
 *   import { buildLeclaireCourts, LECLAIRE_COURTS_CENTRE } from ".../leclaire-courts/leclaire-courts.js";
 *   scene.add(buildLeclaireCourts({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_NE = [-87.7434881, 41.8130119], TURN = 1.05 * Math.PI / 180;      // the lot's north-east corner, 44th St and Cicero Ave; its east line's turn
const LU = 250.4, LV = 599.5;                                               // the lot, feet
export const LECLAIRE_COURTS_CENTRE = [-87.7437, 41.81219];
export const LECLAIRE_COURTS_BBOX = [-87.74478, 41.8113, -87.74338, 41.81308];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Block feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = (() => {
  const x = (LOT_NE[0] - LECLAIRE_COURTS_CENTRE[0]) * KX(LECLAIRE_COURTS_CENTRE[1]), z = (LECLAIRE_COURTS_CENTRE[1] - LOT_NE[1]) * KY;
  return [x - LU * FT * CT, z + LU * FT * ST];
})();
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];

// Outlines, clockwise from above
const NORTH = [[78.5, 13.5], [233.2, 13.5], [233.2, 282.5], [170.8, 282.5], [170.8, 99.9], [173.7, 88.6], [88.6, 75.3], [78.5, 75.3]];
const SOUTH = [[171.6, 361.7], [233.6, 361.7], [233.6, 584.4], [201, 586.9], [171.6, 586.9]];

// The two buildings' outlines, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function leclaireCourtsSite(origin = LECLAIRE_COURTS_CENTRE) {
  const cx = (LECLAIRE_COURTS_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - LECLAIRE_COURTS_CENTRE[1]) * KY;
  return [NORTH, SOUTH].map((r) => [...r, r[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; }));
}
export const leclaireCourtsBuildingFootprints = leclaireCourtsSite;         // the name the Development Map's list uses

// ---- heights, feet
const F = [0, 0, 16, 26.3, 36.6, 46.9, 57.2, 67.5];                         // F[n] is the nth floor; F[7] is the roof
const WALK = 0.4;                                                           // the walks' height above the street
const SILL = 2.4, HEAD = 8.7, BELT = 13.7, G1 = 15.9;                       // a window's sill and head above its floor; the metal band over the ground floor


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

export function buildLeclaireCourts({ THREE, origin = LECLAIRE_COURTS_CENTRE, mural = true } = {}) {
  const group = new THREE.Group();
  group.name = "leclaire-courts";
  group.position.set((LECLAIRE_COURTS_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - LECLAIRE_COURTS_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "leclaire-courts-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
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
      v.addColorStop(0, "#8f8c86"); v.addColorStop(0.35, "#a08a6a"); v.addColorStop(0.75, "#94784f"); v.addColorStop(1, "#5a4c3e");
      g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      for (let j = 0; j < 3; j++) { g.fillStyle = `rgba(255,226,176,${0.25 + r() * 0.35})`; g.fillRect(x + 12 + r() * 90, 40 + r() * 60, 14, 5); }
      g.fillStyle = "rgba(40,34,30,.4)"; g.fillRect(x, 205, 128, 5); for (let j = 0; j < 3; j++) g.fillRect(x + 12 + r() * 90, 205, 6, 51);
      g.fillStyle = "rgba(200,214,226,.16)"; g.beginPath(); g.moveTo(x + 20, 0); g.lineTo(x + 70, 0); g.lineTo(x + 20, 256); g.lineTo(x, 256); g.lineTo(x, 60); g.fill();
      g.fillStyle = "#1d1e20"; g.fillRect(x, 0, 5, 256); g.fillRect(x + 123, 0, 5, 256); g.fillRect(x, 0, 128, 6); g.fillRect(x, 248, 128, 8);
    }
  });
  const brickTex = (hex, seed, vary) => canvasTex(512, 512, (g) => {          // brick with dark joints: 6 by 27 to a 6 ft tile
    const r = rng(seed); g.fillStyle = shade(hex, 0.6); g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 27; j++) for (let i = -1; i < 6; i++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 85.33 + (j % 2) * 42.7 + 1, j * 18.96 + 1.5, 83, 16); }
  }, 6, 6);
  const louverTex = canvasTex(32, 128, (g) => { for (let j = 0; j < 8; j++) { g.fillStyle = "#3a3b3d"; g.fillRect(0, j * 16, 32, 7); g.fillStyle = "#141516"; g.fillRect(0, j * 16 + 7, 32, 9); } }, 1, 4);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.76); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const woodTex = canvasTex(128, 128, (g) => { const r = rng(8); for (let i = 0; i < 8; i++) { g.fillStyle = shade(0xa87343, 0.85 + r() * 0.3); g.fillRect(i * 16, 0, 16, 128); g.fillStyle = "rgba(60,35,18,.55)"; g.fillRect(i * 16, 0, 1.5, 128); } }, 4, 4);
  const barsTex = (n, m) => canvasTex(256, 256, (g) => { g.clearRect(0, 0, 256, 256); g.fillStyle = "#17181a"; for (let i = 0; i < n; i++) g.fillRect(i * 256 / n, 0, 9, 256); for (let j = 0; j < m; j++) g.fillRect(0, j * 256 / m, 256, 9); }, 4, 4);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const seamTex = (hex, seed) => canvasTex(512, 256, (g) => {                 // standing seams 16 in apart
    const r = rng(seed); for (let i = 0; i < 12; i++) { const x = i * 512 / 12; g.fillStyle = shade(hex, 0.93 + r() * 0.14); g.fillRect(x, 0, 43, 256); g.fillStyle = shade(hex, 1.4); g.fillRect(x, 0, 3, 256); g.fillStyle = shade(hex, 0.6); g.fillRect(x + 3, 0, 3, 256); }
  }, 16, 10);
  const stripeTex = canvasTex(256, 256, (g) => {                              // red brick with every third course pushed out, as beside the narrow windows
    const r = rng(23); for (let j = 0; j < 8; j++) { g.fillStyle = shade(0xb87a6a, 0.9 + r() * 0.2); g.fillRect(0, j * 32, 256, 20); g.fillStyle = shade(0x74453a, 0.9 + r() * 0.2); g.fillRect(0, j * 32 + 20, 256, 12); }
  }, 6, 6.9);
  const sidingTex = canvasTex(256, 256, (g) => {                              // tan boards 6 in high
    const r = rng(29); for (let j = 0; j < 12; j++) { g.fillStyle = shade(0xd0ae86, 0.88 + r() * 0.24); g.fillRect(0, j * 21.33, 256, 22); g.fillStyle = shade(0x8a6c46, 1); g.fillRect(0, j * 21.33, 256, 3); }
  }, 6, 6);
  const panelTex = (hex, seed) => canvasTex(512, 256, (g) => {                // flat panels 10 by 5 ft with thin joints
    const r = rng(seed); for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { g.fillStyle = shade(hex, 0.95 + r() * 0.1); g.fillRect(i * 256, j * 128, 256, 128); }
    g.fillStyle = shade(hex, 0.6); for (let j = 0; j < 2; j++) g.fillRect(0, j * 128, 512, 4); for (let i = 0; i < 2; i++) g.fillRect(i * 256, 0, 4, 256);
  }, 14, 10.3);
  // The murals' stand-ins: soft upright bands of tone, no picture
  const muralTex = (cols, seed) => canvasTex(256, 512, (g) => {
    const r = rng(seed); g.fillStyle = cols[0]; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 15; i++) { g.fillStyle = cols[1 + i % (cols.length - 1)]; g.globalAlpha = 0.24; const x = r() * 256, y = 512 * i / 15; g.beginPath(); g.moveTo(-10, y); g.bezierCurveTo(x, y - 90, 256 - x, y + 90, 266, y - 10); g.lineTo(266, y + 14 + r() * 26); g.bezierCurveTo(256 - x, y + 130, x, y - 50, -10, y + 34); g.fill(); }
    g.globalAlpha = 1;
  });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 }, thin = { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.7 };
  mat("glass", 0x8c9cab, glassTex, { roughness: 0.5, metalness: 0.05, ...(glassTex ? { emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.2 } : {}) });
  mat("shop", 0x6b6b6a, shopTex, { roughness: 0.5, metalness: 0.05, ...(shopTex ? { emissive: 0xffffff, emissiveMap: shopTex, emissiveIntensity: 0.6 } : {}) });
  mat("red", 0xb87a6a, brickTex(0xb87a6a, 3, 0.34)); mat("stripe", 0x8a4d3f, stripeTex); mat("brown", 0x73574b, brickTex(0x73574b, 4, 0.3));
  mat("siding", 0xd0ae86, sidingTex); mat("tan", 0xbd9878, brickTex(0xbd9878, 5, 0.34)); mat("cream", 0xe0d8c4, panelTex(0xe0d8c4, 6));
  mat("pale", 0xcdccc8, brickTex(0xcdccc8, 7, 0.16)); mat("red-s", 0xa06a5c, brickTex(0xa06a5c, 8, 0.34));   // the north building's ground floor; the south building's brick
  mat("dark", 0x4a4d50, seamTex(0x4a4d50, 9), metal); mat("bay", 0x3d4144, null, metal); mat("trim", 0x3c4045, null, metal);
  mat("louver", 0x4a4d50, louverTex, metal); mat("wood", 0xa87343, woodTex, woodTex ? { emissive: 0xffffff, emissiveMap: woodTex, emissiveIntensity: 0.2 } : {});
  mat("roof", 0xc9c8c4, speckle(0xc9c8c4, 4, false, 10)); mat("unit", 0xa3a7a7, null, metal); mat("bulk", 0xdcdad2);
  mat("rail", 0x2a2b2d, barsTex(12, 0), { ...thin, ...(hasDom ? {} : { opacity: 0.4 }) });
  mat("walk", 0xc2beb3, speckle(0xc2beb3, 7, true, 5)); mat("paver", 0xaaa195, speckle(0xaaa195, 12, true, 2.5)); mat("curb", 0xaaa69c); mat("stone", 0xb5b2aa); mat("asphalt", 0x6b6b69, speckle(0x6b6b69, 17, false, 8)); mat("paint", 0xe9e7df);
  mat("lawn", 0x76964f, speckle(0x76964f, 16, false, 6)); mat("soil", 0x5a4c3b); mat("play", 0xb9ad96, speckle(0xb9ad96, 18, false, 6)); mat("teal", 0x2f8f86);
  mat("bark", 0x5d4c3c); mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.7 });
  if (mural) { mat("mural-n", 0x77726d, muralTex(["#4b4644", "#8d857f", "#b7afa8", "#645d59"], 51)); mat("mural-s", 0xb8604a, muralTex(["#a8432f", "#d98a4a", "#e6c9a0", "#4d8d89", "#7c2f33"], 52)); }
  const leafy = { roughness: 1 };
  mat("leaf", 0x61823c, leafTex(0x61823c, 31), leafy); mat("leafB", 0x76904a, leafTex(0x76904a, 32), leafy); mat("bloom", 0x9a6f9c, leafTex(0x9a6f9c, 33), leafy);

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
    im.name = "leclaire-courts-" + name; body.add(im); tris += T.p.length / 9 * places.length;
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
  // A window's lights, side by side, each a picture from the glass texture; around it a thin metal frame standing proud of the wall
  const lights = (f, [a, b, k], y0, y1, o, trim = true) => {
    const n = k.length, w = (b - a) / n;
    for (let i = 0; i < n; i++) { const c = (k[i] === "o" ? 8 : 0) + Math.floor(gr() * 8), u0 = c / NL + 0.0005, u1 = (c + 1) / NL - 0.0005; f.flat(G("glass"), a + i * w, a + (i + 1) * w, y0, y1, o - 0.35, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); }
    if (trim) { const T = G("trim"), e = 0.2; f.bar(T, a - e, b + e, y1, y1 + e, o, o + 0.14); f.bar(T, a - e, b + e, y0 - e, y0, o, o + 0.18); f.bar(T, a - e, a, y0, y1, o, o + 0.14); f.bar(T, b, b + e, y0, y1, o, o + 0.14); }
  };
  const shopLights = (f, a, b, y0, y1, n, o = 0) => { const w = (b - a) / n; for (let i = 0; i < n; i++) { const c = Math.floor(gr() * 8), u0 = c / 8 + 0.001, u1 = (c + 1) / 8 - 0.001; f.flat(G("shop"), a + i * w, a + (i + 1) * w, y0, y1, o, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); } };
  const door = (f, a, b, y1, o, leaves = 1, glazed = false) => {               // a door: leaf, frame, handle
    f.bar(G("trim"), a, b, 0.3, y1, o - 0.3, o + 0.04); const w = (b - a - 0.4) / leaves;
    for (let i = 0; i < leaves; i++) { const s = a + 0.2 + i * w; if (glazed) shopLights(f, s + 0.25, s + w - 0.25, 1, y1 - 0.5, 1, o + 0.06); else f.flat(G("unit"), s + w - 0.5, s + w - 0.35, 3, 4.2, o + 0.07); }
  };

  // ---------------------------------------------------------------- walls: every wall is given in block feet, from outside
  // A wall facing n, e, s or w at `pos`, running from a to b along the other axis; on(p, q) turns block feet into feet along the wall
  const side = (dir, pos, a, b) => {
    const f = { e: () => frame([pos, b], [pos, a]), w: () => frame([pos, a], [pos, b]), n: () => frame([b, pos], [a, pos]), s: () => frame([a, pos], [b, pos]) }[dir]();
    f.on = dir === "e" || dir === "n" ? (p, q) => [b - q, b - p] : (p, q) => [p - a, q - a];
    return f;
  };
  // A wall of one material with patches of others cut into it and holes for windows; no surface lies on another, so nothing flickers
  const clad = (f, base, y0, y1, patches, holes, deep = 0.4) => {
    const cut = (lo, hi, i) => [...new Set([lo, hi, ...[...patches, ...holes].flatMap((h) => [h[i], h[i + 1]])])].filter((t) => t >= lo - 1e-6 && t <= hi + 1e-6).sort((p, q) => p - q), xs = cut(0, f.L, 0), ys = cut(y0, y1, 2);
    const at = (r, x, y) => x > r[0] && x < r[1] && y > r[2] && y < r[3];
    for (let j = 1; j < ys.length; j++) {
      const y = (ys[j - 1] + ys[j]) / 2; let from = 0, was;
      for (let i = 1; i <= xs.length; i++) {
        const x = i < xs.length ? (xs[i - 1] + xs[i]) / 2 : null, m = x === null ? undefined : holes.some((h) => at(h, x, y)) ? null : (patches.findLast((p) => at(p, x, y))?.[4] ?? base);
        if (m !== was) { if (was) f.flat(G(was), from, xs[i - 1], ys[j - 1], ys[j]); from = xs[i - 1]; was = m; }
      }
    }
    for (const [a, b, c, d] of holes) {
      const T = G("trim"), q = (p, n) => quad(T, ...p, n), o = -deep;
      q([f.at(a, c, o), f.at(a, c), f.at(a, d), f.at(a, d, o)], f.t); q([f.at(b, c, o), f.at(b, c), f.at(b, d), f.at(b, d, o)], f.m);
      q([f.at(a, c, o), f.at(b, c, o), f.at(b, c), f.at(a, c)], [0, 1, 0]); q([f.at(a, d, o), f.at(b, d, o), f.at(b, d), f.at(a, d)], [0, -1, 0]);
    }
  };
  // Windows: [from, to, floors, lights]; floors as a string of digits. Patches: [from, to, low, high, material]
  const facade = (dir, pos, a, b, y0, y1, base, windows = [], patches = [], cope = true) => {
    const f = side(dir, pos, a, b), ws = windows.flatMap(([p, q, fl, k]) => [...fl].map((n) => [...f.on(p, q), F[+n] + SILL, F[+n] + HEAD, k || (q - p < 4.6 ? "o" : "fo")]));
    clad(f, base, y0, cope ? y1 - 0.8 : y1, patches.map(([p, q, c, d, m]) => [...f.on(p, q), c, d, m]), ws);
    for (const w of ws) lights(f, [w[0], w[1], w[4]], w[2], w[3], 0);
    if (cope) f.bar(G("trim"), 0.02, f.L - 0.02, y1 - 0.8, y1, -1, 0.3);
    return f;
  };
  const blank = (dir, pos, a, b, y0, y1, m) => side(dir, pos, a, b).flat(G(m), 0, Math.abs(b - a), y0, y1);
  // A flat roof with the inside faces of the parapets on the sides named
  const roof = (a, b, c, d, y, top, sides) => {
    plate("roof", rect(a, b, c, d), y);
    const T = G("roof"), hi = top - 0.8;
    if (sides.includes("n")) quad(T, [a, y, c + 1], [b, y, c + 1], [b, hi, c + 1], [a, hi, c + 1], [0, 0, 1]);
    if (sides.includes("s")) quad(T, [a, y, d - 1], [b, y, d - 1], [b, hi, d - 1], [a, hi, d - 1], [0, 0, -1]);
    if (sides.includes("w")) quad(T, [a + 1, y, c], [a + 1, y, d], [a + 1, hi, d], [a + 1, hi, c], [1, 0, 0]);
    if (sides.includes("e")) quad(T, [b - 1, y, c], [b - 1, y, d], [b - 1, hi, d], [b - 1, hi, c], [-1, 0, 0]);
  };
  // The ground floor: shopfronts [from, to, lights, door?] in a wall, a louver over each, the metal band above
  const base = (dir, pos, a, b, m, bays, { band = true, small = [], doors = [] } = {}) => {
    const f = side(dir, pos, a, b), hs = bays.map(([p, q]) => [...f.on(p, q), 0.9, 13.1]);
    const sm = small.map(([p, q]) => [...f.on(p, q), 4, 10.5]);
    clad(f, m, 0, BELT, [], [...hs, ...sm], 0.8);
    bays.forEach(([p, q, n, isDoor], i) => {
      const [s0, s1] = hs[i]; shopLights(f, s0, s1, 0.9, 10.6, n, -0.8); f.flat(G("louver"), s0, s1, 11, 13.1, -0.7); f.bar(G("trim"), s0, s1, 10.6, 11, -0.8, -0.45);
      if (isDoor) { const c = (s0 + s1) / 2; f.bar(G("trim"), c - 3.3, c - 3, 0.9, 8.4, -0.8, -0.5); f.bar(G("trim"), c + 3, c + 3.3, 0.9, 8.4, -0.8, -0.5); f.bar(G("trim"), c - 0.15, c + 0.15, 0.9, 8.4, -0.8, -0.5); f.bar(G("trim"), c - 3.3, c + 3.3, 8.4, 8.8, -0.8, -0.5); f.bar(G("trim"), c - 5, c + 5, 10.9, 11.6, 0, 4.2); }
    });
    for (const [s0, s1] of sm) shopLights(f, s0, s1, 4, 10.5, Math.max(1, Math.round((s1 - s0) / 5)), -0.8);
    for (const [p, q, leaves] of doors) { const [s0, s1] = f.on(p, q); door(f, s0, s1, 8, 0.1, leaves); }
    if (band) f.bar(G("trim"), 0, f.L, BELT, G1, -0.2, 0.35);
    return f;
  };

  // ---------------------------------------------------------------- the north building, 4809 W 44th St
  const NE = 233.2, NN = 13.5, NS = 282.5, NW = 78.5, BW = 170.8, WS = 75.3, CW = 199.3;   // its faces: Cicero, 44th St, south end, west end, the long wing's west face, the short wing's south face, the corner block's west end
  const band = (a, b, floors, m, lo = SILL, hi = HEAD) => [...floors].map((n) => [a, b, F[+n] + lo, F[+n] + hi, m]);
  const spandrel = (a, b, floors, m) => [...floors].map((n) => [a, b, F[+n] - 10.3 + HEAD, F[+n] + SILL, m]);   // between one floor's window and the next
  const ct = 60.8, cs = 60.4, cr = 58, w4 = 50.4;                              // tops: the corner, the south stretch, the cream recesses, the short wing
  // the corner of 44th and Cicero: red brick bands, tan boards between the windows
  facade("e", NE, NN, 73, G1, ct, "red", [[19.7, 27.2, "2345"], [36.7, 43.6, "2345"], [50.6, 54.1, "2345"], [62.5, 69.5, "2345"]], band(NN, 50.6, "2345", "siding"));
  const cf = facade("n", NN, CW, NE, G1, ct, "red", [[219.7, 229.2, "2345", "ffo"], [202.6, 205.6, "2345"]], band(229.2, NE, "2345", "siding"));
  if (mural) { const [s0, s1] = cf.on(206.2, 219.2); cf.bar(G("trim"), s0, s1, G1 + 1.2, 55.8, 0, 0.35); cf.flat(G("mural-n"), s0 + 0.25, s1 - 0.25, G1 + 1.5, 55.5, 0.5, [[0, 0], [1, 0], [1, 1], [0, 1]]); }
  blank("s", 73, 228.5, NE, G1, ct, "red"); blank("w", CW, NN, 16.5, G1, ct, "red");
  blank("w", CW, 16.5, 73, cr - 0.6, ct - 0.02, "red"); blank("s", 73, CW, 228.5, cr - 0.6, ct - 0.02, "red");
  // cream recess, the tall tan block, cream again
  facade("e", 228.5, 73, 96.5, G1, cr, "cream", [[76, 79.6, "2345"], [87.5, 91.5, "2345"]]);
  facade("e", NE, 96.5, 142, G1, 67.9, "tan", [[102, 109, "23456"], [115.7, 122.5, "23456"], [129.7, 136.7, "23456"]]);
  blank("n", 96.5, 228.5, NE, G1, 67.9, "tan"); blank("n", 96.5, 173.2, 228.5, cr - 0.6, 67.9, "tan"); blank("s", 142, 230.4, NE, G1, 67.9, "tan");
  facade("e", 230.4, 142, 153.6, G1, 67.5, "cream", [[144.5, 150.8, "23456"]]);
  // the long red stretch on Cicero: wide and narrow windows, brown brick between floors, striped brick beside the narrow ones
  const long = [[270.5, 278.5], [253, 256.5], [236.5, 243.5], [226, 229.5], [209.5, 216.5], [199, 202.5], [182.5, 189.5], [172, 175.5], [157.5, 164.5]];
  const pairs = [[226, 243.5], [199, 216.5], [172, 189.5]];
  const redPatch = (ps) => ps.flatMap(([a, b]) => [...spandrel(a, b, "345", "brown"), ...band(a, b, "2345", "stripe")]);
  facade("e", NE, 153.6, NS, G1, cs, "red", long.map((w) => [...w, "2345"]), [...redPatch(pairs), ...spandrel(270.5, NS, "345", "brown"), ...band(278.5, NS, "2345", "siding")]);
  blank("n", 153.6, 230.4, NE, G1, cs, "red");
  facade("s", NS, BW, NE, G1, cs, "red", [[221.5, 229, "2345"], [201.5, 205, "2345"], [193, 196.5, "2345"], [176, 183, "2345"]], [...spandrel(221.5, NE, "345", "brown"), ...band(229, NE, "2345", "siding")]);
  // the long wing's west face (no picture shows it: the same parts, evenly spaced)
  const wb = [[262, 269], [252, 255.5], [236.5, 243.5], [226.5, 230], [211, 218], [201, 204.5], [185.5, 192.5], [175.5, 179], [159.5, 166.5]];
  facade("w", BW, 150.6, NS, G1, cs, "red", wb.map((w) => [...w, "2345"]), redPatch([[252, 269], [226.5, 243.5], [201, 218], [175.5, 192.5]]));
  facade("w", 173.4, 140.7, 150.6, G1, 67.5, "cream", [[143.7, 147.5, "23456"]]);
  facade("w", BW, 99.9, 140.7, G1, cs, "red", [[106, 113, "2345"], [118.5, 122, "2345"], [128.5, 135.5, "2345"]], redPatch([[118.5, 135.5]]));
  blank("s", 140.7, BW, 173.4, G1, cs, "red"); blank("n", 150.6, BW, 173.4, G1, cs, "red"); blank("n", 99.9, BW, 173.7, G1, cs, "red");
  blank("w", 173.7, WS, 99.9, G1, cr, "cream");
  // the short wing on 44th St: three floors of brick, the fifth set back in cream
  const u = (s) => NE - s, uw = (list) => list.map(([a, b, ...r]) => [u(b), u(a), ...r]);
  facade("n", 16.5, 188, CW, G1, cr, "cream", uw([[36, 41, "2345"]])); blank("e", 188, NN, 16.5, G1, w4, "red");
  facade("n", NN, NW, 188, G1, w4, "red", uw([[50.3, 57.1, "234"], [64.8, 71.4, "234"], [79.7, 86.5, "234"], [94.4, 101.2, "234"], [109.8, 114, "234"], [122.4, 126.6, "234"], [140.5, 147.8, "234"]]),
    uw([...spandrel(50.3, 57.1, "34", "brown"), ...spandrel(64.8, 86.5, "34", "brown"), ...spandrel(94.4, 126.6, "34", "brown"), ...band(114, 122.4, "234", "stripe"), ...band(147.8, NE - NW, "234", "siding")]));
  facade("n", 16.5, 98.5, 188, w4 - 3, cr, "cream", uw([[50.3, 57.1, "5"], [64.8, 71.4, "5"], [79.7, 86.5, "5"], [94.4, 101.2, "5"], [109.8, 114, "5"], [122.4, 126.6, "5"]]));
  facade("w", 98.5, 16.5, 73, w4 - 3, cr, "cream", [[22, 29, "5"], [37, 40.5, "5"], [48, 51.5, "5"], [60, 67, "5"]]);
  facade("s", 73, 98.5, 173.7, w4 - 3, cr, "cream", [[104, 111, "5"], [119, 122.5, "5"], [131, 138, "5"], [150, 157, "5"]]);
  facade("w", NW, NN, WS, G1, w4, "red", [[17, 24, "234"], [35, 38.5, "234"], [48, 51.5, "234"], [64.5, 71.5, "234"]], [...spandrel(17, 24, "34", "brown"), ...spandrel(64.5, 71.5, "34", "brown"), ...spandrel(35, 51.5, "34", "brown"), ...band(38.5, 48, "234", "stripe")]);
  facade("s", WS, NW, 173.7, G1, w4, "red", [[83, 90, "234"], [97.5, 101, "234"], [108, 115, "234"], [123, 126.5, "234"], [134, 141, "234"], [152, 159, "234"]], [...spandrel(97.5, 115, "34", "brown"), ...band(101, 108, "234", "stripe"), ...spandrel(123, 141, "34", "brown"), ...band(126.5, 134, "234", "stripe")]);
  // the sixth floor, set back in cream
  facade("e", 230.4, 153.6, 262.3, F[6] + 0.2, 67.5, "cream", [[255, 259, "6"], [240.5, 244, "6"], [229, 232.5, "6"], [214.5, 218, "6"], [203, 206.5, "6"], [188.5, 192, "6"], [177, 180.5, "6"], [161, 168, "6"]]);
  facade("s", 262.3, 173.4, 230.4, F[6] + 0.2, 67.5, "cream", [[219, 226, "6"], [203, 210, "6"], [194.5, 198, "6"], [178, 185, "6"]]);
  facade("w", 173.4, 150.6, 262.3, F[6] + 0.2, 67.5, "cream", [[249, 256, "6"], [236, 239.5, "6"], [222, 229, "6"], [209, 212.5, "6"], [195, 202, "6"], [182, 185.5, "6"], [168, 175, "6"], [155, 158.5, "6"]]);
  facade("w", 173.4, 96.5, 140.7, F[6] + 0.2, 67.5, "cream", [[104, 111, "6"], [119, 122.5, "6"], [129, 136, "6"]]);
  // roofs
  roof(CW + 1, NE, NN, 73, 57.5, ct, "nes"); blank("e", CW + 1, NN + 1, 72, 57.5, ct - 0.8, "roof"); box(G("trim"), CW - 0.2, CW + 1, ct - 0.8, ct, NN + 1, 73.2); box(G("trim"), CW + 1, 228.5, ct - 0.8, ct, 72, 73.2);
  roof(98.5, CW, 16.5, 73, cr - 2.6, cr, "nsw"); roof(173.7, 228.5, 73, 96.5, cr - 2.6, cr, "ew"); roof(NW, 98.5, NN, WS, F[5] + 0.3, w4, "nsw"); plate("roof", rect(98.5, 188, NN, 16.5), F[5] + 0.3); plate("roof", rect(98.5, 173.7, 73, WS), F[5] + 0.3);
  roof(173.4, NE, 96.5, 142, 66.4, 67.9, "nesw"); roof(173.4, 230.4, 142, 262.3, 66.4, 67.5, "esw"); box(G("tan"), 173.4, NE, 67.1, 67.88, 141, 142, "ywxX");
  roof(BW, 230.4, 262.3, NS, F[6] + 0.3, cs, "sew"); plate("roof", rect(230.4, NE, 153.6, NS), F[6] + 0.3); plate("roof", rect(BW, 173.4, 99.9, 262.3), F[6] + 0.3);
  quad(G("roof"), [NE - 1, F[6] + 0.3, 153.6], [NE - 1, F[6] + 0.3, NS], [NE - 1, cs - 0.8, NS], [NE - 1, cs - 0.8, 153.6], [-1, 0, 0]);
  box(G("bulk"), 176, 199, 66.4, 73, 80, 96.4, "y"); box(G("bulk"), 176, 205, cr - 2.6, 66.6, 72.6, 96.4, "y"); box(G("bulk"), 163, 181, cr - 2.6, 66.6, 47, 72.6, "y");    // the elevators, the stair and the passage to it
  box(G("trim"), 175.7, 199.3, 73, 73.5, 79.7, 96.7);

  // the ground floor: pale brick piers, dark metal at the corner, wood under the entrance canopy
  base("e", NE, 34, 73, "pale", [[43, 57, 4, true], [61, 70, 3]]); base("e", NE, NN, 34, "trim", [[16.5, 32, 5]]);
  base("n", NN, CW, NE, "trim", [[218, 230.5, 4], [202, 216, 4]]); base("n", NN, 169.3, CW, "pale", [[186, 196, 3], [172, 182, 3]]); plate("roof", rect(188, CW, NN, 16.5), G1 - 0.05);
  base("e", 228.5, 73, 96.5, "pale", [[76, 93.5, 5]]); blank("s", 73, 228.5, NE, 0, BELT, "pale"); blank("n", 96.5, 228.5, NE, 0, BELT, "pale");
  box(G("trim"), 228.5, NE + 0.35, BELT, G1, 73, 96.5, "wY"); 
  base("e", NE, 96.5, 142, "pale", [[100, 110, 3], [114, 124, 3], [128, 138, 3]]);
  base("e", 230.4, 142, 153.6, "pale", [[144, 151.6, 2]]); box(G("trim"), 230.4, NE + 0.35, BELT, G1, 142, 153.6, "w"); blank("s", 142, 230.4, NE, 0, BELT, "pale"); blank("n", 153.6, 230.4, NE, 0, BELT, "pale");
  base("e", NE, 153.6, 262, "pale", [[157, 167, 3], [171, 181, 3], [184.5, 194, 3, true], [198, 208, 3], [212, 222, 3], [226, 236, 3], [240, 250, 3]]); base("e", NE, 262, NS, "trim", [[264.5, 279.5, 5]]);
  base("s", NS, 212, NE, "trim", [[214.5, 230, 5]]); base("s", NS, BW, 212, "pale", [[196, 207, 3, true], [176, 190, 4]]);
  // the residents' entrance on 44th St
  const en = side("n", 18.5, 148.6, 169.3); clad(en, "wood", 0, BELT, [], [[4, 16.5, 0.6, 9.4]], 0.3); shopLights(en, 4, 16.5, 0.6, 9.4, 4, -0.3);
  blank("e", 148.6, NN, 18.5, 0, BELT, "pale"); blank("w", 169.3, NN, 18.5, 0, BELT, "pale"); plate("wood", rect(148.6, 169.3, NN, 18.5), BELT, { down: true });
  box(G("trim"), 146.6, 171.3, 11.2, 12.8, 7.2, NN, "Z"); plate("wood", rect(146.8, 171.1, 7.4, NN), 11.18, { down: true }); box(G("wood"), 147.2, 148.4, WALK, 11.15, 7.8, 9.6, "yY"); side("n", NN, 148.6, 169.3).bar(G("trim"), 0, 20.7, BELT, G1, -0.2, 0.35);
  base("n", NN, NW, 148.6, "pale", [[131, 143, 3], [115, 127, 3], [99, 111, 3], [82.5, 95, 3]]);
  base("w", NW, NN, WS, "pale", [[18, 32, 4], [38, 50, 3, true], [56, 70, 4]]);
  base("s", WS, NW, 140.5, "pale", [[83, 96, 3], [101, 114, 3], [119, 132, 3]]);
  // behind: the lobby's one-story part, then plain brick with service doors
  base("w", 140.5, WS, 88.6, "pale", [[77.5, 86.5, 2, true]], { band: false }); base("s", 88.6, 140.5, 173.7, "pale", [], { band: false, small: [[146, 156], [160, 168]] }); plate("roof", rect(140.5, 173.7, WS, 88.6), G1 - 0.3);
  side("w", 140.5, WS, 88.6).bar(G("trim"), 0, 13.3, BELT, G1, -1, 0.35); side("s", 88.6, 140.5, 173.7).bar(G("trim"), 0, 33.2, BELT, G1, -1, 0.35);
  base("w", 173.7, 88.6, 99.9, "pale", [], { doors: [[92, 96, 1]] }); blank("n", 99.9, BW, 173.7, 0, BELT, "pale");
  base("w", BW, 99.9, 140.7, "pale", [], { small: [[104, 112]], doors: [[121, 128, 2]] }); base("w", 173.4, 140.7, 150.6, "pale", [], { doors: [[143, 148, 1]] }); base("w", BW, 150.6, NS, "pale", [[236, 249, 3, true], [256, 270, 4]], { small: [[157, 167], [190, 200], [208, 218]], doors: [[174, 181, 2]] });
  blank("s", 140.7, BW, 173.4, 0, BELT, "pale"); blank("n", 150.6, BW, 173.4, 0, BELT, "pale"); box(G("trim"), BW - 0.35, 173.4, BELT, G1, 140.7, 150.6, "X");

  // ---------------------------------------------------------------- the south building, 4442 S Cicero Ave
  const SE = 233.6, SW = 171.6, S0 = 361.7, S1 = 586.9, S1e = 584.4, E6 = 230.8, W6 = 174;   // faces: Cicero, west, north, south (and its eastern part); the top floor's east and west
  // A dark metal bay window over floors lo to hi at the window [a, b]
  const bayAt = (f, a, b, lo, hi) => {
    const y0 = F[lo] + 1, y1 = F[hi] + HEAD + 0.9, e = 0.7, o = 1.5;
    f.bar(G("bay"), a - e, b + e, y0, y1, 0, o);
    for (let n = lo; n <= hi; n++) lights(f, [a, b, "fo"], F[n] + SILL, F[n] + HEAD, o + 0.4, false);
    const T = G("trim"); f.bar(T, a - e, a, y0, y1, o, o + 0.35); f.bar(T, b, b + e, y0, y1, o, o + 0.35); f.bar(T, a, b, y0, y0 + 0.5, o, o + 0.35); f.bar(T, a, b, y1 - 0.5, y1, o, o + 0.35);
  };
  // A brick wall with window columns: [middle, bays as "54 2", width]; floors without a bay get a plain window
  const column = (dir, pos, a, b, top, cols) => {
    const w = 3.3, f = facade(dir, pos, a, b, G1, top, "red-s", cols.map(([c, bays]) => [c - w, c + w, [..."2345"].filter((n) => !bays.includes(n)).join("")]).filter((x) => x[2]));
    for (const [c, bays] of cols) for (const g of bays.split(" ").filter(Boolean)) { const n = [...g].map(Number), [p, q] = f.on(c - w, c + w); bayAt(f, p, q, Math.min(...n), Math.max(...n)); }
    return f;
  };
  const vs = (s) => S1 - s, st = 60.4, top6 = 67.5;
  column("e", SE, vs(43), S1e, st, [[vs(8.5), "432"], [vs(21.5), "54"], [vs(35), "54 2"]]);
  column("e", SE, vs(152.5), vs(55), st, [[vs(62), "54"], [vs(76), "2"], [vs(90), "432"], [vs(104), "54 2"], [vs(118), "3"], [vs(131.5), "54"], [vs(145.5), "32"]]);
  column("e", SE, S0, vs(164), st, [[vs(170.5), "54"], [vs(182.5), "2"], [vs(194.5), "43"], [vs(207), "543"], [vs(218.5), "5 32"]]);
  for (const [a, b] of [[vs(55), vs(43)], [vs(164), vs(152.5)]]) {            // the dark recesses, up into the top floor
    facade("e", E6, a, b, G1, top6, "dark", [[(a + b) / 2 - 4.2, (a + b) / 2 + 4.2, "23456", "ffo"]]); blank("n", b, E6, SE, G1, st, "red-s"); blank("s", a, E6, SE, G1, st, "red-s");
  }
  // south end: the eastern half set back a little, the mural between the two
  const sf = column("s", S1e, 208, SE, st, [[214, "54"], [227, "32"]]); blank("w", 208, 583, S1e, G1, st, "red-s"); blank("e", 201, 583, S1, G1, st, "red-s");
  const mf = facade("s", 583, 201, 208, G1, st, "dark"); if (mural) mf.flat(G("mural-s"), 0.4, 6.6, G1 + 1, 57.5, 0.3, [[0, 0], [0.4, 0], [0.4, 1], [0, 1]]);
  column("s", S1, SW, 201, st, [[178.5, "54 2"], [193, "432"]]);
  // north end, on the plaza
  column("n", S0, 202, SE, st, [[225.5, "43"], [210, "5 2"]]); column("n", 363.2, SW, 202, st, [[195, ""], [179.5, "54"]]); blank("w", 202, S0, 363.2, G1, st, "red-s");
  // the west side (no picture shows it: the same parts), with the elevators' dark recess
  const wc = [463, 448.4];
  column("w", SW, 363.2, wc[1], st, [[371.5, "43"], [385, "2"], [398.5, "54"], [412, "32"], [425.5, "5"], [439.5, "432"]]);
  column("w", SW, wc[0], S1, st, [[471.5, "54"], [485, "2"], [498.5, "432"], [512, "54"], [525.5, "3"], [539, "54 2"], [553, "32"], [566, "54"], [578.5, "2"]]);
  facade("w", W6, wc[1], wc[0], G1, top6, "dark", [[452.5, 459, "23456"]]); blank("s", wc[1], SW, W6, G1, st, "red-s"); blank("n", wc[0], SW, W6, G1, st, "red-s");
  // the top floor: dark standing seam, set back all round (198 ft 4 in long)
  const V6 = [378.7, 577];
  const six = (list) => list.map((c) => [c - 3, c + 3, "6"]);
  facade("e", E6, vs(43), V6[1], F[6] + 0.2, top6, "dark", six([vs(17), vs(30)])); facade("e", E6, vs(152.5), vs(55), F[6] + 0.2, top6, "dark", six([vs(62), vs(76), vs(90), vs(104), vs(118), vs(131.5), vs(145.5)])); facade("e", E6, V6[0], vs(164), F[6] + 0.2, top6, "dark", six([vs(171), vs(183), vs(195)]));
  facade("w", W6, V6[0], wc[1], F[6] + 0.2, top6, "dark", six([387, 400, 413, 426, 440])); facade("w", W6, wc[0], V6[1], F[6] + 0.2, top6, "dark", six([472, 486, 500, 514, 528, 542, 556, 569]));
  facade("s", V6[1], W6, E6, F[6] + 0.2, top6, "dark", six([183, 196, 211, 223])); facade("n", V6[0], W6, E6, F[6] + 0.2, top6, "dark", six([183, 196, 211, 223]));
  roof(W6, E6, ...V6, 66.4, top6, "nesw"); roof(SW, SE, S0, V6[0], F[6] + 0.3, st, "e"); plate("roof", [[SW, V6[1]], [SE, V6[1]], [SE, S1e], [208, S1e], [208, 583], [201, 583], [201, S1], [SW, S1]], F[6] + 0.3);
  for (const [a, b] of [[vs(152.5), vs(55)], [vs(43), S1e], [V6[0], vs(164)]]) { plate("roof", rect(E6, SE, a, Math.min(b, V6[1])), F[6] + 0.3); quad(G("roof"), [SE - 1, F[6] + 0.3, a], [SE - 1, F[6] + 0.3, b], [SE - 1, st - 0.8, b], [SE - 1, st - 0.8, a], [-1, 0, 0]); }
  for (const [a, b] of [[V6[0], wc[1]], [wc[0], V6[1]]]) plate("roof", rect(SW, W6, a, b), F[6] + 0.3);
  quad(G("roof"), [SW, F[6] + 0.3, S1 - 1], [201, F[6] + 0.3, S1 - 1], [201, st - 0.8, S1 - 1], [SW, st - 0.8, S1 - 1], [0, 0, -1]); quad(G("roof"), [208, F[6] + 0.3, S1e - 1], [SE, F[6] + 0.3, S1e - 1], [SE, st - 0.8, S1e - 1], [208, st - 0.8, S1e - 1], [0, 0, -1]); quad(G("roof"), [SW, F[6] + 0.3, 364.2], [SE, F[6] + 0.3, 364.2], [SE, st - 0.8, 364.2], [SW, st - 0.8, 364.2], [0, 0, 1]);
  box(G("dark"), 176, 190, 66.4, 72, 449, 462, "y"); box(G("trim"), 175.7, 190.3, 72, 72.5, 448.7, 462.3);

  // the ground floor: brick piers standing 2 ft in front of the shopfronts, dark metal at the 45th St corner
  const G2 = 231.5, piers = [[557.6, 562.2], [535.3, 537.9], [519, 523.9], [497, 499.4], [472.6, 477], [458.7, 461.3], [433.7, 437.8], [417.8, 422.5], [394.8, 397.2], [380.8, 385.4], [361.7, 365]];
  const open = piers.slice(1).map((p, i) => [p[1] + 0.3, piers[i][0] - 0.3]);
  base("e", G2, S0, 562.2, "trim", open.map(([a, b]) => [a, b, Math.max(2, Math.round((b - a) / 4)), a < 428 && b > 428]), { band: false });
  for (const [a, b] of piers) box(G("red-s"), G2, SE, 0, BELT, a, b, "wyY");
  side("e", SE, S0, S1e).bar(G("trim"), 0, S1e - S0, BELT, G1, -2.1, 0.35); plate("trim", rect(227, SE, S0, S1e), BELT - 0.02, { down: true });
  base("e", 227.5, 562.2, 580.4, "trim", [[565, 578, 4]], { band: false }); blank("s", 562.2, 227.5, SE, 0, BELT, "red-s"); box(G("trim"), 231.6, SE, 0, BELT, S1e - 2, S1e, "yY");
  base("s", 580.4, 205, 227.5, "trim", [[208, 224.5, 5, true]], { band: false }); side("s", S1e, 201, SE).bar(G("trim"), 0, SE - 201, BELT, G1, -4, 0.35); plate("trim", rect(201, SE, 580.4, S1e), BELT - 0.04, { down: true });
  box(G("red-s"), 200, 205, 0, BELT, 578, S1, "yY"); base("s", 584.3, 176.5, 200, "trim", [[179, 197, 5]], { band: false }); box(G("red-s"), SW, 176.5, 0, BELT, 580, S1, "yY"); side("s", S1, SW, 201).bar(G("trim"), 0, 201 - SW, BELT, G1, -2.6, 0.35);
  base("n", 363.8, SW, SE, "trim", [[215, 229.5, 4], [196, 210, 4], [176, 191, 4]], { band: false }); for (const [a, b] of [[SW, 174.5], [192.5, 194.8], [211.4, 213.6], [231, SE]]) box(G("red-s"), a, b, 0, BELT, S0, 363.8, "yYZ"); side("n", S0, SW, SE).bar(G("trim"), 0, SE - SW, BELT, G1, -2.1, 0.35);
  // behind: glass by the lobby, then the one-story service part with its flat roof, and the trash enclosure
  base("w", 174.6, 363.8, 461.3, "red-s", [[367, 380, 4], [386, 394.5, 2], [399, 416, 5], [423.5, 433, 3, true], [438, 458, 5]], { band: false }); side("w", SW, S0, 461.3).bar(G("trim"), 0, 461.3 - S0, BELT, G1, -3, 0.35);
  base("w", 165.9, 461.3, 555.4, "red-s", [], { band: false, small: [[466, 474], [480, 488]], doors: [[498, 505, 2], [530, 534, 1]] }); blank("n", 461.3, 165.9, SW + 3, 0, BELT, "red-s"); blank("s", 555.4, 165.9, SW + 0.5, 0, BELT, "red-s");
  plate("roof", rect(165.9, SW, 461.3, 555.4), G1 - 0.4); side("w", 165.9, 461.3, 555.4).bar(G("trim"), 0, 94.1, BELT, G1, -1, 0.35); side("n", 461.3, 165.9, SW).bar(G("trim"), 0, 5.7, BELT, G1, -1, 0.35); side("s", 555.4, 165.9, SW).bar(G("trim"), 0, 5.7, BELT, G1, -1, 0.35);
  base("w", SW, 555.4, 580, "red-s", [[560, 577, 5]], { band: false }); side("w", SW, 555.4, S1).bar(G("trim"), 0, S1 - 555.4, BELT, G1, -1, 0.35);
  ringWall("red-s", rect(147.7, 165.7, 510.2, 525), 0, 7.5); ringWall("red-s", rect(148.7, 165.7, 511.2, 524), 0, 7.5, -1); plate("trim", rect(147.7, 165.7, 510.2, 525), 7.52, { holes: [rect(148.7, 164.7, 511.2, 524)] });

  // roof units, both buildings
  const rr = rng(61), rtu = part((T) => { box(T, -3.4, 3.4, 0.8, 4.6, -2.2, 2.2, "y"); box(T, -3, 3, 0, 0.8, -1.8, 1.8, "yY"); }), fan = part((T) => box(T, -0.8, 0.8, 0, 1.6, -0.8, 0.8, "y"));
  inst("roof-units", "unit", rtu, [[205, 66.4, 118, 0], [205, 66.4, 160, 0], [205, 66.4, 205, 0], [205, 66.4, 244, 0], [140, 55.4, 44, 1.57], [116, 55.4, 44, 1.57], [205, 66.4, 400, 0], [205, 66.4, 432, 0], [205, 66.4, 486, 0], [205, 66.4, 540, 0]]);
  inst("roof-vents", "unit", fan, [...Array.from({ length: 14 }, (_, i) => [i % 2 ? 187 : 220, 66.4, 106 + i * 11.5 + rr() * 3]), ...Array.from({ length: 16 }, (_, i) => [i % 2 ? 187 : 219, 66.4, 385 + i * 11.8 + rr() * 3])]);

  // ---------------------------------------------------------------- the block: walks, planting, La Crosse Ave
  // The site plan's own picture coordinates to block feet
  const P = (list) => list.map(([x, y]) => [(y - 287) / 2.688, (1824 - x) / 2.697]), R = (x0, x1, y0, y1) => P([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  const K = WALK, arc = (x, y, r, a0, a1, k = 7) => Array.from({ length: k }, (_, i) => { const a = (a0 + (a1 - a0) * i / (k - 1)) * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
  const cw = -16.4, ce = 259.7, cn = -17.4, cS = 615.9, r0 = 14;               // curb lines
  const edge = [...arc(cw + r0, cn + r0, r0, 180, 270), ...arc(ce - r0, cn + r0, r0, 270, 360), ...arc(ce - r0, cS - r0, r0, 0, 90), ...arc(cw + r0, cS - r0, r0, 90, 180)];
  // the two parking lots and their drives, left out as plain ground
  const lots = [P([[271, 287], [304, 287], [304, 490], [332, 490], [332, 463], [422, 463], [422, 500], [462, 500], [462, 446], [411, 446], [411, 355], [462, 355], [462, 287], [521, 287], [521, 352], [548, 352], [548, 308], [847, 308], [847, 355], [893, 355], [893, 470], [847, 470], [847, 512], [925, 512], [925, 575], [893, 575], [893, 618], [687, 618], [687, 572], [578, 572], [578, 618], [270, 618], [270, 568], [207, 568], [207, 503], [271, 503]]),
    P([[965, 512], [1050, 512], [1050, 470], [1002, 470], [1002, 355], [1050, 355], [1050, 308], [1231, 308], [1231, 350], [1263, 350], [1263, 308], [1446, 308], [1446, 352], [1473, 352], [1473, 287], [1533, 287], [1533, 367], [1590, 367], [1590, 572], [1497, 572], [1497, 618], [1002, 618], [1002, 575], [965, 575]])];
  const curve = (pts) => pts.length < 3 ? pts : new THREE.CatmullRomCurve3(pts.map(([a, b]) => new THREE.Vector3(a, 0, b))).getPoints((pts.length - 1) * 5).map((p) => [p.x, p.z]);
  const wl = curve(P([[924, 815], [916, 845], [902, 875], [882, 904]])), wr = curve(P([[966, 815], [975, 845], [988, 875], [1008, 904]]));   // the plaza's two seat walls
  const tri = curve(P([[916, 908], [914, 896], [924, 874], [936, 856], [945, 850], [954, 856], [966, 874], [976, 896], [974, 908]]));
  const lawns = [R(211, 266, 291, 498), P([[309, 291], [457, 291], [457, 350], [406, 350], [406, 458], [309, 458]]),
    P([[852, 312], [888, 312], [888, 350], [852, 350]]), P([[898, 312], [920, 312], [920, 507], [852, 507], [852, 475], [898, 475]]), P([[1045, 312], [1007, 312], [1007, 350], [1045, 350]]), P([[992, 312], [970, 312], [970, 507], [1045, 507], [1045, 475], [992, 475]]),
    P([[241, 637], [461, 637], [461, 711], [322, 711], [296, 700], [283, 690], [241, 690]]), [...P([[493, 715], [493, 637]]), ...curve(P([[600, 637], [622, 645], [636, 660], [640, 680]])), ...P([[640, 715]])],
    [...P([[699, 750], [699, 643]]), ...curve(P([[890, 643], [908, 650], [920, 666], [923, 690]])), ...P([[923, 750]])],
    [...P([[1363, 638], [1490, 638]]), ...curve(P([[1497, 638], [1520, 646], [1532, 660], [1535, 680]])), ...P([[1535, 733], [1417, 733], [1417, 699], [1363, 699]])],
    R(1624, 1781, 300, 480), R(211, 230, 640, 860)];
  const beds = [R(552, 843, 290, 304), R(1054, 1227, 290, 304), R(1267, 1442, 290, 304), [...P([[852, 906], [852, 762], [924, 762]]), ...wl], [...P([[1058, 906], [1058, 762], [966, 762]]), ...wr].reverse(), tri,
    ...[[290, 440], [515, 655], [672, 770], [796, 846], [1066, 1165], [1190, 1310], [1330, 1395], [1412, 1520], [1545, 1665], [1700, 1785]].map(([a, b]) => R(a, b, 943, 962)), rect(82, 144, 7.6, 11.6)];
  const strips = [[308, 456], [527, 915], [975, 1466], [1540, 1745]].map(([a, b]) => R(a, b, 248, 267));   // the grass between La Crosse Ave and its walk
  const boxes = [...[416, 673, 740, 808, 880].map((y) => [175, y]), ...[362, 427, 658, 740, 834].map((y) => [1853, y])].map((p) => { const [[a, b]] = P([p]); return rect(a - 2.5, a + 2.5, b - 2.5, b + 2.5); });
  const play = P([[968, 748], [968, 690], [971, 668], [982, 650], [998, 643], [1335, 643], [1335, 727], [1222, 727], [1222, 748]]);
  const holes = [...lots, ...lawns, ...beds, ...strips, ...boxes, play], cw2 = (r) => (area(r) > 0 ? [...r].reverse() : r);
  plate("walk", edge, K, { t: K, edge: "curb", holes: holes.map(cw2) });
  for (const r of lots) ringWall("curb", r, 0, K, -1);
  for (const r of [...lawns, ...strips]) { plate("lawn", r, K - 0.1); ringWall("curb", r, K - 0.12, K, -1); }
  for (const r of [...beds, ...boxes]) { plate("soil", r, K - 0.1); ringWall("curb", r, K - 0.12, K, -1); }
  plate("play", play, K - 0.03); ringWall("curb", play, K - 0.05, K, -1);
  // La Crosse Ave: roadway, the raised crossing's stripes, the far curb with its grass and walk
  plate("asphalt", rect(-50.2, cw, cn, cS), 0.14); { const a = (1824 - 965) / 2.697, b = (1824 - 925) / 2.697; for (let x = -48.4; x < cw - 2; x += 4) plate("paint", rect(x, x + 2, a, b), 0.22); }
  const far = [[232, 300], [330, 440], [460, 700], [720, 915], [975, 1240], [1310, 1500], [1530, 1800]].map(([a, b]) => R(a, b, 127, 147));
  plate("walk", rect(-66.2, -50.2, 0, LV), K, { t: K, edge: "curb", holes: far.map(cw2) }); for (const r of far) { plate("lawn", r, K - 0.1); ringWall("curb", r, K - 0.12, K, -1); }
  // seat walls: concrete, 1.5 ft high, along the plaza's planters and the central walk
  const seat = (line, w = 1.3) => { for (let i = 1; i < line.length; i++) { const a = line[i - 1], b = line[i], f = frame(a, b); f.bar(G("stone"), -0.02, f.L + 0.02, K, K + 1.6, -w / 2, w / 2); f.flat(G("stone"), -0.02, f.L + 0.02, K, K + 1.6, -w / 2); quad(G("stone"), f.at(0, K, -w / 2), f.at(f.L, K, -w / 2), f.at(f.L, K + 1.6, -w / 2), f.at(0, K + 1.6, -w / 2), f.n.map((x) => -x)); } };
  seat(wl.slice(2)); seat(wr.slice(2)); seat(tri.slice(5, -5), 1); seat(P([[923, 330], [923, 468]])); seat(P([[967, 330], [967, 468]]));
  const fence = (pts, h = 4) => { for (let i = 1; i < pts.length; i++) { const f = frame(pts[i - 1], pts[i]); f.flat(G("rail"), 0, f.L, K + 0.2, K + h); f.bar(G("trim"), 0, f.L, K + h, K + h + 0.15, -0.08, 0.08); const n = Math.max(1, Math.round(f.L / 8)); for (let j = 0; j <= n; j++) f.bar(G("trim"), j * f.L / n - 0.12, j * f.L / n + 0.12, 0.2, K + h + 0.3, -0.12, 0.12); } };
  fence(P([[1622, 497], [1622, 298], [1783, 298], [1783, 497]])); fence(P([[697, 752], [697, 641], [890, 641]])); fence(P([[925, 700], [925, 752], [850, 752]])); fence(P([[966, 752], [966, 690]])); fence(P([[998, 641], [1337, 641], [1337, 729], [1224, 729], [1224, 744]])); fence(P([[966, 752], [1058, 752]]));
  for (const [a, b] of [[552, 843], [1054, 1227], [1267, 1442]]) fence(P([[a, 306], [b, 306]]));
  // play equipment for the day care: two decks with a roof, a bridge and a slide
  { const [[pu, pv]] = P([[1262, 690]]), T = G("teal");
    for (const d of [0, 14]) { box(G("wood"), pu - 3, pu + 3, 4.4, 4.8, pv + d - 3, pv + d + 3); for (const [x, z] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) box(T, pu + x - 0.2, pu + x + 0.2, K, 10, pv + d + z - 0.2, pv + d + z + 0.2, "yY"); box(T, pu - 3.8, pu + 3.8, 10, 10.4, pv + d - 3.8, pv + d + 3.8); }
    box(G("wood"), pu - 1.4, pu + 1.4, 4.2, 4.5, pv + 3, pv + 11, "zZ"); beam(T, [pu, 4.6, pv - 3], [pu, 0.9, pv - 11], 1.6); }
  // benches on the central walk, bike racks, lamp posts
  inst("benches", "wood", part((T) => { box(T, -3, 3, 1.3, 1.6, -0.8, 0.8); box(T, -2.6, -2.2, 0, 1.3, -0.6, 0.6, "yY"); box(T, 2.2, 2.6, 0, 1.3, -0.6, 0.6, "yY"); }), P([[930, 700], [960, 700], [930, 730], [1010, 757], [840, 757]]).map(([a, b], i) => [a, K, b, i < 3 ? 0 : 1.57]));
  const lampsAt = [...[320, 500, 660, 800, 1040, 1180, 1320, 1535, 1690].map((x) => [x, 972]), [930, 780], [960, 640], [930, 400], [960, 340]], lampP = P(lampsAt).map(([a, b]) => [a, K, b]);
  inst("lamp-posts", "trim", part((T) => { beam(T, [0, 0, 0], [0, 14, 0], 0.4); box(T, -0.5, 0.5, 0, 1, -0.5, 0.5, "y"); box(T, -0.8, 0.8, 15.4, 15.7, -0.8, 0.8); }), lampP); inst("lamp-lights", "light", part((T) => box(T, -0.55, 0.55, 14, 15.4, -0.55, 0.55, "Yy")), lampP);

  // ---------------------------------------------------------------- planting: trees where the site plan has them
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
  const tr = rng(77), big = P([...[374, 548, 615, 682, 750, 817, 885, 1015, 1082, 1150, 1217, 1285, 1352, 1419, 1637, 1705].map((x) => [x, 257]), ...[335, 407, 614, 744, 1092, 1318].map((x) => [x, 297]), [1578, 294], ...[545, 612, 693, 760, 828, 1079, 1149, 1216, 1284, 1351, 1430, 1497, 1565, 1633, 1701, 1768, 407].map((x) => [x, 951]),
    [345, 335], [317, 385], [334, 438], [385, 360], [235, 340], [232, 430], [250, 480], [911, 357], [911, 415], [911, 480], [979, 357], [979, 415], [979, 480], [378, 672], [534, 660], [760, 690], [865, 692], [910, 710], [990, 690], [1180, 670], [1302, 675], [1395, 665], [1464, 655], [1508, 703], [870, 828], [1022, 820], [1650, 330], [1750, 330], [1700, 440], ...[416, 673, 740, 808, 880].map((y) => [175, y]), ...[362, 427, 658, 740, 834].map((y) => [1853, y])]).map(([a, b], i) => [a, K - 0.1, b, i * 2.1, 0.7 + tr() * 0.24]);
  const young = P([[262, 146], [386, 137], ...[500, 580, 660, 754, 840, 895, 1000, 1090, 1182, 1340, 1433, 1568, 1660, 1750].map((x) => [x, 137]), [297, 663], [313, 697], [905, 800], [1045, 850], [946, 885]]).map(([a, b], i) => [a, K - 0.1, b, i * 1.7, 0.5 + tr() * 0.12]);
  const trees = [...big, ...young];
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 11, 0.1], 0.65); for (const [x, z] of [[2.6, 1], [-2.2, -0.8]]) beam(T, [0.15, 9, 0.1], [x, 17, z], 0.28); }), trees);
  inst("tree-crowns", "leaf", leaves(19, 7.4, 18, 3.5, 5), trees.filter((_, i) => i % 3 !== 1)); inst("tree-crowns-b", "leafB", leaves(19, 7, 18.5, 3.5, 9), trees.filter((_, i) => i % 3 === 1));
  const clump = part((T) => { const g = new THREE.IcosahedronGeometry(1, 0).attributes, k = [1.35, 0.95, 1.35]; T.n = []; for (let i = 0; i < g.position.count; i++) { const v = [g.position.getX(i), g.position.getY(i), g.position.getZ(i)]; T.p.push(v[0] * k[0], v[1] * k[1] + 0.6, v[2] * k[2]); T.u.push(g.uv.getX(i) * 2, g.uv.getY(i) * 2); T.n.push(...unit([v[0], v[1] + 0.4, v[2]])); } });
  const inside = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  const sets = [[], [], []], br = rng(19), names = ["leaf", "leafB", "bloom"];
  beds.forEach((r, k) => { const us = r.map((p) => p[0]), vv = r.map((p) => p[1]), step = 3.1; for (let a = Math.min(...us) + 1.4; a < Math.max(...us) - 0.6; a += step) for (let b = Math.min(...vv) + 1.4; b < Math.max(...vv) - 0.6; b += step) { const p = [a + (br() - 0.5) * 0.9, b + (br() - 0.5) * 0.9]; if ([[1, 0], [-1, 0], [0, 1], [0, -1]].every(([x, y]) => inside([p[0] + x, p[1] + y], r))) sets[k < 3 ? Math.floor(br() * 2) : Math.floor(br() * 3)].push([p[0], K - 0.1, p[1], br() * 6, 0.85 + br() * 0.5]); } });
  names.forEach((m, i) => inst("shrubs-" + m, m, clump, sets[i]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `leclaire-courts-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 6, homes: 183 };
  return group;
}
