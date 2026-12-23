// 370 N. Morgan St, Fulton Market, Chicago: the apartment tower under construction at the south-west corner of Kinzie and Morgan
// Sts, for Chicago Cityscape's Real-Time Development Map. The building and its own site only; Planned Development 1578's
// other two sites (400 and 401 N. Morgan) aren't part of it.
//
// City permit 101059401 (July 14, 2025): 31 stories, 493 homes, ground-floor retail, 190 parking spaces on levels 2 to 4.
// Developer Vista Property, architect Antunovich Associates, contractor Skender. Drawn FINISHED, from the exhibits of the
// amended planned development (SO2026-0027120, passed September 23, 2026): site plan, landscape plan and all four elevations.
//
// Local metres: x east, y up, z south; y = 0 is Level 1 (Morgan St's ground, about 180.3 m NAVD88). The building is drawn in feet in its own frame: u east from the
// west face, v south from the north face, h up; the frame is turned 0.83 degrees, parallel to the lot's north line.
//
//   MEASURED OR PRINTED
//   - Place: Cook County's 2025 parcels (PIN 17-08-403-002 and the north 13 ft of -004) and the site plan's printed distances
//     from the lot lines: 2'-8" west, 21'-1" east, about 13'-2" north, 2'-11" south.
//   - Plan: 228 ft (north) and 242 ft (south, ground floor) by 118'-2", printed on the site plan.
//   - Height: 380 ft, the planned development's limit for this site and the height the press was given. The elevations' own
//     label reads +390'-0", and by their scale bar they measure 362 ft, so they were stretched 4.8% upward. That gives a
//     typical floor of 10'-3"; a photo of the frame of November 2025, solved for its camera, gives 10'-3" too.
//   SCALED from the elevations (about 0.5 ft either way): every floor, the two towers' outlines (0 to 116.6 by 38 to 107.5 ft,
//     and 78 to 227.6 by 12.5 to 81 ft, over a 4-story podium), the setback at the 22nd floor, balconies, bays, podium openings,
//     storefronts, doors, canopy and its V-shaped column. Kinzie St's tree beds from the 2026 plan, Morgan St's from the 2024 one.
//   FROM THE RENDERINGS (October 2024): colours, the west tower's cut north-west corner, the green podium roof, the canopy's
//     sign, brick paving at the door, the pool deck with its sunbeds and cabanas.
//   ASSUMED: which windows open, curtains, roof units, where things stand on the pool deck, terrace dividers, exact bed shapes
//     and species, benches, the depth of the top amenity floors' east extension. The rendering's red sculpture is left out.
//
// Sources and notes: model-library/370-n-morgan/370-n-morgan.md
//   Size: about 83,000 triangles, 32 materials; one mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px.
//
//   import { buildMorgan370, morgan370Site } from "./370-n-morgan.js";
//   scene.add(buildMorgan370({ THREE, origin: city.origin }));

const FT = 0.3048;
const LOT_NW = [-87.6532897, 41.8889444], TURN = 0.83 * Math.PI / 180;    // the lot's north-west corner; its north line's turn
const NW = [2.67, 13.2];                                                  // the building's north-west corner from it, feet east and south
export const MORGAN_370_CENTRE = [-87.652831, 41.8887512];               // the middle of the building (u 121, v 59)
export const MORGAN_370_BBOX = [-87.65338, 41.88852, -87.65227, 41.88902];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Building feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = (() => {
  const x = (LOT_NW[0] - MORGAN_370_CENTRE[0]) * KX(MORGAN_370_CENTRE[1]), z = (MORGAN_370_CENTRE[1] - LOT_NW[1]) * KY;
  const [a, b] = NW.map((f) => f * FT);
  return [x + a * CT + b * ST, z - a * ST + b * CT];
})();
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];

const LOT = [[-2.7, -13.2], [249.1, -13.2], [250.1, 121.1], [-1.4, 121.1]];   // the lot, building feet

// The lot, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function morgan370Site(origin = MORGAN_370_CENTRE) {
  const cx = (MORGAN_370_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - MORGAN_370_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const morgan370BuildingFootprints = morgan370Site;                    // the name the Development Map's list uses

// ---- heights, feet above Level 1: the elevations' floor lines, stretched to 380 ft
const F = [0, 0, 20.1, 32.8, 43.3, 55.4, 69.9, 80, 90.1, 100.4, 110.5, 120.9, 131, 141.3, 151.7, 161.9, 172.2, 184, 194, 204.7, 215, 225, 237, 247, 257, 267.4,
  277.6, 288, 298, 310, 326, 343.4, 360.7];                                   // F[n] is the nth floor; F[32] the roof behind the top screen
const TOP = 380, CAP = 57, BAND = [15.1, 20.1];
const THICK_W = new Set([6, 10, 18, 26]), THICK_E = new Set([6, 14, 22]);     // floors with the deeper dark metal band, by tower

// ---- plan, building feet. Glass lines run clockwise seen from above, so the outside is on the left hand's side (dv, -du)
const LOW = [[6.7, 38], [72.7, 38], [72.7, 23], [78, 23], [78, 12.5], [227.6, 12.5], [227.6, 22.5], [233.3, 22.5], [233.3, 70], [227.6, 70], [227.6, 81],
  [122.5, 81], [122.5, 96], [116.6, 96], [116.6, 107.5], [10.2, 107.5], [10.2, 101], [0, 101], [0, 49], [6.7, 49]];
const UP = [...LOW.slice(0, 6), [227.6, 81], ...LOW.slice(11)];
const PENT = [[6.7, 38], [116.6, 38], [116.6, 45], [125, 45], [125, 100], [116.6, 100], [116.6, 107.5], [0, 107.5], [0, 49]];
const CROWN = [[6.7, 38], [116.6, 38], [116.6, 107.5], [0, 107.5], [0, 49]];
const soft = (x, y, r, dx, dy) => [0, 0.5, 1].map((t) => [x + dx * r * (1 - Math.sin(t * Math.PI / 2)), y + dy * r * (1 - Math.cos(t * Math.PI / 2))]);   // a rounded slab corner
const NWC = [...soft(0, 38, 4, 1, 1)].reverse(), NWE = [...soft(72.7, 12.5, 4, 1, 1)].reverse();
const SLAB_E = [[233.3, 12.5], [233.3, 81]], SLAB_UP = [[227.6, 12.5], [227.6, 81]];
const slabOf = (east) => [...NWC, [72.7, 38], ...NWE, ...east, [122.5, 81], [122.5, 107.5], [0, 107.5]];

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
function quad(T, a, b, c, d, n, uvs) {                                        // a-b-c-d facing n; uvs default to metres on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0] * FT, v[2] * FT];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [(v[0] * tx + v[2] * tz) * FT, v[1] * FT]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "") {                          // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  [x0, x1] = [Math.min(x0, x1), Math.max(x0, x1)]; [z0, z1] = [Math.min(z0, z1), Math.max(z0, z1)];
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function beam(T, a, b, w, h = w) {                                            // a square-section member from a to b
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s = unit(cross(d, ref)), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * h / 2);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
  quad(T, c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1), neg(d)); quad(T, c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1), d);
}
// A wall's own frame from plan point a to b: at(s, y, out) is s feet along it, y up, `out` feet in front of it
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1], 0, -d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o];
  return { L, n, at,
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1, caps = true) => {                         // a box standing off the wall from o0 to o1; caps: its top and bottom
      const t = [d[0], 0, d[1]], m = t.map((v) => -v);
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m); quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      if (caps) { quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]); quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]); }
    } };
}

export function buildMorgan370({ THREE, origin = MORGAN_370_CENTRE, parking = false } = {}) {   // parking: the map's switch for surface lots; there are none here
  const group = new THREE.Group();
  group.name = "370-n-morgan";
  group.position.set((MORGAN_370_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - MORGAN_370_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "370-n-morgan-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  const canvasTex = (w, h, draw, rx = 1, ry = 1) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  // The towers' glass: 16 lights in a row, 8 fixed and 8 with an opening sash; sky above, curtains or a dark room behind
  const NL = 16;
  const glassTex = canvasTex(1024, 256, (g) => {
    const r = rng(370);
    for (let i = 0; i < NL; i++) {
      const x = i * 64, k = 0.8 + r() * 0.36, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, shade(0xd3e0e9, k)); v.addColorStop(0.45, shade(0xadc1cf, k)); v.addColorStop(1, shade(0x8499a8, k));
      g.fillStyle = v; g.fillRect(x, 0, 64, 256);
      if (i % 4 === 1) { g.fillStyle = "rgba(225,230,232,.42)"; g.fillRect(x, 0, 64, 256); for (let j = 0; j < 8; j++) { g.fillStyle = "rgba(90,104,116,.16)"; g.fillRect(x + j * 8, 0, 3, 256); } }   // a curtain
      if (i % 4 === 2) { g.fillStyle = "rgba(222,227,228,.4)"; g.fillRect(x, 0, 64, 70 + r() * 90); }                                       // a shade part way down
      if (i % 4 === 3) { g.fillStyle = "rgba(32,42,52,.3)"; g.fillRect(x, 60, 64, 196); }
      if (i >= 8) { g.strokeStyle = "#2a2d30"; g.lineWidth = 7; g.strokeRect(x + 6, 86, 52, 104); }                                         // the opening sash
      g.fillStyle = "#2a2d30"; g.fillRect(x, 0, 3, 256); g.fillRect(x + 61, 0, 3, 256);                                                    // the mullions: painted, so they blur with distance instead of shimmering
    }
  });
  const brickTex = (hex, seed, vary) => canvasTex(512, 512, (g) => {          // Norman brick, 12 by 2 2/3 in with joints: 6 by 27 to a 1.83 m tile
    const r = rng(seed); g.fillStyle = shade(hex, 0.78); g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 27; j++) for (let i = -1; i < 6; i++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 85.33 + (j % 2) * 42.7 + 1, j * 18.96 + 1.5, 83, 16); }
  }, 1 / 1.83, 1 / 1.83);
  const ribTex = canvasTex(64, 256, (g) => {                                  // the base's band: brick courses in and out, 4 to 0.8 m
    for (let j = 0; j < 4; j++) { g.fillStyle = shade(0x7d7166, 1.05); g.fillRect(0, j * 64, 64, 36); g.fillStyle = shade(0x7d7166, 0.62); g.fillRect(0, j * 64 + 36, 64, 28); }
  }, 1 / 0.8, 1 / 0.8);
  const perfTex = canvasTex(64, 64, (g) => { g.fillStyle = "#948979"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#6b6256"; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(8 + i * 16, 8 + j * 16, 4.5, 0, 7); g.fill(); } }, 1 / 0.3, 1 / 0.3);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.86 + r() * 0.26); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.74); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, 1 / w, 1 / w);
  const paverTex = canvasTex(256, 256, (g) => {                               // brick paving at the door, 0.2 by 0.1 m
    const r = rng(12); g.fillStyle = "#6d635a"; g.fillRect(0, 0, 256, 256);
    for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { g.fillStyle = shade(0x9a8a7c, 0.82 + r() * 0.34); g.fillRect(i * 32 + (j % 2) * 16 + 1, j * 16 + 1, 30, 14); }
  }, 1 / 1.6, 1 / 1.6);
  const deckTex = canvasTex(256, 256, (g) => { const r = rng(5); g.fillStyle = "#a99f90"; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = shade(0xcdbfa9, 0.9 + r() * 0.2); g.fillRect(i * 64 + 1, j * 64 + 1, 62, 62); } }, 1 / 2.4, 1 / 2.4);
  const woodTex = canvasTex(128, 128, (g) => { const r = rng(8); for (let i = 0; i < 8; i++) { g.fillStyle = shade(0xb27a48, 0.85 + r() * 0.3); g.fillRect(i * 16, 0, 16, 128); g.fillStyle = "rgba(60,35,18,.5)"; g.fillRect(i * 16, 0, 1.5, 128); } }, 1 / 1.2, 1 / 1.2);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const signTex = canvasTex(512, 128, (g) => { g.clearRect(0, 0, 512, 128); g.fillStyle = "#4b4f54"; g.font = "600 118px Georgia, 'Times New Roman', serif"; g.textBaseline = "middle"; g.textAlign = "center"; g.fillText("370NM", 256, 70, 500); });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const see = (opacity) => ({ transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, roughness: 0.5, metalness: 0.1 });
  mat("glass", 0x9fb1bf, glassTex, { roughness: 0.5, metalness: 0.05, ...(glassTex ? { emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.22 } : {}) });
  mat("frame", 0x2d2f31, null, { roughness: 0.6, metalness: 0.2 });           // dark metal: slab covers, panels, mullions
  mat("rail", 0xb8ccd4, null, see(0.34));
  mat("concrete", 0xb4b1a9); mat("soffit", 0xc6c4bd);
  mat("brick", 0xc6b49b, brickTex(0xc6b49b, 3, 0.26)); mat("coping", 0xc9b99f);
  mat("ribbed", 0x7d7166, ribTex); mat("granite", 0x9a948b, speckle(0x9a948b, 6, false, 1.2));
  mat("perforated", 0x8c8172, perfTex, { roughness: 0.6, metalness: 0.2 }); mat("etched", 0xb4c4ca, null, { roughness: 0.55, metalness: 0.1 });
  mat("shop", 0x8ba0ac, null, { roughness: 0.5, metalness: 0.1 }); mat("door", 0x85868a, null, { roughness: 0.6, metalness: 0.2 });
  mat("canopy", 0x26323d, null, { roughness: 0.55, metalness: 0.2 }); mat("wood", 0xb27a48, woodTex);
  mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.7 });
  mat("sign", 0x4b4f54, signTex, { transparent: true, alphaTest: 0.4, side: THREE.DoubleSide });
  mat("sedum", 0x6f9440, speckle(0x6f9440, 9, false, 2)); mat("deck", 0xcdbfa9, deckTex); mat("roof", 0xc3c2bc, speckle(0xc3c2bc, 4, false, 3));
  mat("unit", 0xa9adad, null, { roughness: 0.65, metalness: 0.2 }); mat("water", 0x3f8fc0, null, { roughness: 0.5, metalness: 0.05 });
  mat("cushion", 0xf0eee8); mat("walk", 0xc2beb3, speckle(0xc2beb3, 7, true, 1.5)); mat("curb", 0xaaa69c); mat("drive", 0xaeaaa1, speckle(0xaeaaa1, 14, true, 3));
  mat("paver", 0x9a8a7c, paverTex); mat("soil", 0x54483a); mat("bark", 0x5d4c3c);
  const leafy = hasDom ? { alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 } : { roughness: 1 };
  mat("leaf", 0x5d7f3b, leafTex(0x5d7f3b, 31), leafy); mat("leafB", 0x7b8f46, leafTex(0x7b8f46, 32), leafy); mat("bloom", 0x86799a, leafTex(0x86799a, 33), leafy);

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
    im.name = "370-n-morgan-" + name; body.add(im); tris += T.p.length / 9 * places.length;
  };
  const part = (draw) => { const T = T0(); draw(T); return T; };
  // A level plate from a plan outline (and holes): its top, and its underside and edge if it has a thickness
  const plate = (m, ring, y, { t = 0, edge = m, under = m, holes = [], sides = true } = {}) => {
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = [ring, ...holes].flat(), tri = THREE.ShapeUtils.triangulateShape(V(ring), holes.map(V));
    const put = (T, h, n) => { for (const f of tri) { let [a, b, c] = f.map((i) => all[i]); if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) === (n > 0)) [b, c] = [c, b]; for (const q of [a, b, c]) { T.p.push(q[0], h, q[1]); T.u.push(q[0] * FT, q[1] * FT); } } };
    put(G(m), y, 1);
    if (t) { put(G(under), y - t, -1); if (sides) for (const [r, out] of [[ring, 1], ...holes.map((h) => [h, -1])]) ringWall(edge, r, y - t, y, out); }
  };
  const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const ringWall = (m, ring, y0, y1, out = 1) => {                            // the upright faces round a plan outline, facing out (or in)
    const s = area(ring) > 0 ? out : -out;
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 0.01) quad(G(m), [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [(b[1] - a[1]) / l * s, 0, -(b[0] - a[0]) / l * s]); });
  };
  const guard = (pts, y, h = 3.6) => {                                        // a glass guardrail with a dark top rail, along plan points
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [pts[i - 1], pts[i]], f = frame(a, b);
      f.flat(G("rail"), 0, f.L, y + 0.15, y + h - 0.12); f.bar(G("frame"), 0, f.L, y + h - 0.16, y + h, -0.08, 0.08);
    }
  };

  // ---------------------------------------------------------------- the towers' glass walls
  const gr = rng(101), IN = 0.45;                                             // the glass stands 0.45 ft behind the slab covers
  const glassWall = (ring, floors, { width = 2.86, closed = true, sash = true } = {}) => {   // floors: [[bottom, top], ...]
    const lo = floors[0][0], hi = floors[floors.length - 1][1], n = closed ? ring.length : ring.length - 1;
    for (let i = 0; i < n; i++) {
      const f = frame(ring[i], ring[(i + 1) % ring.length]), k = Math.max(1, Math.round(f.L / width)), w = f.L / k;
      for (let j = 0; j < k; j++) {
        const opens = sash && j % 3 === 1;
        for (const [y0, y1] of floors) { const c = Math.floor(gr() * 8) + (opens ? 8 : 0), e = 0.004 / NL; f.flat(G("glass"), j * w, (j + 1) * w, y0, y1, -IN, [[c / NL + e, 0], [(c + 1) / NL - e, 0], [(c + 1) / NL - e, 1], [c / NL + e, 1]]); }
        if (j && !hasDom) f.bar(G("frame"), j * w - 0.11, j * w + 0.11, lo, hi, -IN, -0.1, false);
      }
      f.bar(G("frame"), -0.02, 0.62, lo, hi, -IN - 0.2, -0.05, false); f.bar(G("frame"), f.L - 0.62, f.L + 0.02, lo, hi, -IN - 0.2, -0.05, false);   // corner posts
    }
  };
  const SL = 1.15, gaps = (a, b) => { const r = []; for (let n = a; n <= b; n++) r.push([F[n], F[n + 1] - SL]); return r; };
  glassWall(LOW, gaps(5, 21)); glassWall(UP, gaps(22, 29).slice(0, 8));
  glassWall(PENT, [[F[30], F[31] - SL], [F[31], F[32] - SL]], { sash: false });
  glassWall(CROWN, [[F[32], 369.3], [369.9, TOP - 4.4]], { sash: false });
  { const back = T0(); for (let i = 0; i < CROWN.length; i++) { const f = frame(CROWN[(i + 1) % CROWN.length], CROWN[i]); f.flat(back, 0, f.L, F[32], TOP - 4.4, IN + 0.25); } G("frame").p.push(...back.p); G("frame").u.push(...back.u); }   // the screen's inside
  for (let i = 0; i < CROWN.length; i++) { const f = frame(CROWN[i], CROWN[(i + 1) % CROWN.length]); f.bar(G("frame"), 0, f.L, 369.3, 369.9, -IN, 0); }
  plate("frame", CROWN, TOP, { t: 4.4, holes: [[[7.4, 39.2], [115.4, 39.2], [115.4, 106.3], [1.2, 106.3], [1.2, 49.4]]] });   // the dark cap

  // ---- slabs, with the deeper bands
  const deck = (ring, n, holes) => plate("concrete", ring, F[n], { t: SL, edge: "frame", under: "soffit", holes });
  for (let n = 7; n <= 22; n++) deck(slabOf(SLAB_E), n);
  for (let n = 23; n <= 29; n++) deck(slabOf(SLAB_UP), n);
  deck([...NWC, [72.7, 38], ...NWE, [233.3, 12.5], [233.3, 87.5], [122.5, 87.5], [122.5, 107.5], [0, 107.5]], 6);      // the 6th floor's south terrace hangs over
  const E_ROOF = [[72.7, 38], ...NWE, [227.6, 12.5], [227.6, 81], [116.6, 81], [116.6, 38]], W30 = [[6.7, 38], [116.6, 38], [116.6, 81], [122.5, 81], [122.5, 107.5], [0, 107.5], [0, 49]];
  plate("deck", E_ROOF, F[30], { t: 3, edge: "frame", under: "soffit" }); plate("concrete", W30, F[30], { t: SL, edge: "frame", under: "soffit" });
  plate("concrete", PENT, F[31], { t: SL, edge: "frame", under: "soffit" }); plate("roof", PENT, F[32], { t: SL, edge: "frame", under: "soffit" });
  const deepBand = (pts, n) => { for (let i = 1; i < pts.length; i++) { const f = frame(pts[i - 1], pts[i]); f.bar(G("frame"), 0, f.L, F[n] - 1.9, F[n] + 0.35, -IN, 0.2); } };
  for (const n of THICK_W) { if (n > 6) { deepBand([[4, 38], [72.7, 38]], n); deepBand([[122.5, 107.5], [0, 107.5]], n); deepBand([[0, 107.5], [0, 42]], n); } }
  for (const n of THICK_E) { if (n > 6) { deepBand([[76.7, 12.5], [n > 21 ? 227.6 : 233.3, 12.5]], n); deepBand([[n > 21 ? 227.6 : 233.3, 81], [122.5, 81]], n); if (n < 22) deepBand([[233.3, 12.5], [233.3, 81]], n); } }
  // ---- the dark panels over the columns, floor to roof
  const strip = (a, b, list, y0, y1, w = 2.1) => { const f = frame(a, b), dx = Math.sign(b[0] - a[0]) || Math.sign(b[1] - a[1]), o = b[0] === a[0] ? a[1] : a[0]; for (const c of list) { const s = (c - o) * dx; f.bar(G("frame"), s - w / 2, s + w / 2, y0, y1, -IN, 0.14); } };
  strip([0, 38], [72.7, 38], [7.8, 30.5, 58.4], F[5], TOP - 4.4); strip([72.7, 38], [116.6, 38], [86.3, 115.4], F[30] + 0.02, TOP - 4.4);
  strip([122.5, 107.5], [0, 107.5], [115.4, 85.7, 57.9, 30.1, 11.3], F[5], TOP - 4.4); strip([0, 107.5], [0, 38], [100, 71.2, 50.1], F[5], TOP - 4.4);
  strip([72.7, 12.5], [233.3, 12.5], [79.1, 86.2, 114, 141.8, 169.5, 197.5, 226.5], F[5], F[30] - 3); strip([233.3, 81], [122.5, 81], [226.5, 197, 169, 141], F[5], F[30] - 3);
  strip([227.6, 12.5], [227.6, 81], [13.6, 47, 79.9], F[22], F[30] - 3); strip([116.6, 38], [116.6, 107.5], [39.1, 106.4], F[31] + 17.4, TOP - 4.4);

  // ---- balconies: guardrails at the slabs' open corners, and doors
  for (let n = 6; n <= 29; n++) {
    const y = F[n], g = 0.25;
    guard([[g, 49], ...[...NWC].map(([a, b]) => [a + g, b + g]), [6.7, 38 + g]], y); guard([[10.2, 107.5 - g], [g, 107.5 - g], [g, 101]], y); guard([[122.5 - g, 96], [122.5 - g, 107.5 - g], [116.6, 107.5 - g]], y);
    guard([[72.7 + g, 23], ...NWE.map(([a, b]) => [a + g, b + g]), [78, 12.5 + g]], y);
    if (n <= 21) { guard([[227.6, 12.5 + g], [233.3 - g, 12.5 + g], [233.3 - g, 22.5]], y); guard([[233.3 - g, 70], [233.3 - g, n === 6 ? 87.2 : 81 - g], ...(n === 6 ? [[122.8, 87.2], [122.8, 81]] : [[227.6, 81 - g]])], y); }
    if (n === 22) guard([[227.6, 12.8], [233, 12.8], [233, 80.7], [227.6, 80.7]], y);
    if (n >= 23) for (const [v0, v1] of [[12.5, 8.9], [81, 84.6]]) {          // the upper floors' balconies stand off the north and south faces
      box(G("concrete"), 204, 215.5, y - 0.7, y, v0, v1, v1 < v0 ? "Z" : "z"); guard(v1 < v0 ? [[204.2, v0], [204.2, v1 + g], [215.3, v1 + g], [215.3, v0]] : [[215.3, v0], [215.3, v1 - g], [204.2, v1 - g], [204.2, v0]], y);
    }
  }

  // ---------------------------------------------------------------- the podium: brick, with tall openings through levels 2 to 4
  const floorsP = [[F[2] + 0.9, F[3] - 0.7], [F[3] + 0.5, F[4] - 0.7], [F[4] + 0.5, CAP - 3.7]];
  const brickWall = (a, b, opens) => {                                        // opens: [from, width] along the wall; glass on the left, metal on the right, as drawn
    const f = frame(a, b), y0 = BAND[1], y1 = CAP - 2.6, D = -1.1; let s = 0;
    const o = opens.map(([p, w]) => [f.L - p - w, w]).sort((p, q) => p[0] - q[0]);   // (the elevations read left to right from outside, which is b to a)
    for (const [p, w] of [...o, [f.L, 0]]) { if (p > s) f.flat(G("brick"), s, p, y0, y1); s = p + w; }
    for (const [p, w] of o) {
      const glass = p + w * 0.52;                                             // from here to p + w: the window; the rest is perforated metal
      f.flat(G("perforated"), p, glass, y0, y1, -0.7); f.flat(G("frame"), glass, p + w, y0, y1, D - 0.02);
      for (const [q0, q1] of floorsP) { f.flat(G("etched"), glass + 0.25, p + w - 0.25, q0 + 1.6, q1, D + 0.05); f.flat(G("etched"), glass + 0.25, p + w - 0.25, q0, q0 + 1.35, D + 0.05); }
      const t = [f.at(1, 0)[0] - f.at(0, 0)[0], 0, f.at(1, 0)[2] - f.at(0, 0)[2]], m = t.map((v) => -v);
      const rev = (mt, x, o0, o1, n) => quad(G(mt), f.at(x, y0, o0), f.at(x, y0, o1), f.at(x, y1, o1), f.at(x, y1, o0), n);
      rev("brick", p, -0.7, -0.01, t); rev("brick", p + w, D - 0.02, 0, m); rev("frame", glass, D - 0.02, -0.7, t);
      quad(G("coping"), f.at(p, y0, D), f.at(p + w, y0, D), f.at(p + w, y0, 0), f.at(p, y0, 0), [0, 1, 0]); quad(G("brick"), f.at(p, y1, D), f.at(p + w, y1, D), f.at(p + w, y1, 0), f.at(p, y1, 0), [0, -1, 0]);
    }
    for (const x of [1.6, f.L - 1.6]) f.flat(G("ribbed"), x - 0.14, x + 0.14, y0, y1, 0.08);   // the corner piers' joint
  };
  const bays = (n, first, step, pair, w) => Array.from({ length: n }, (_, i) => [[first + i * step, w], [first + i * step + pair, w]]).flat();
  const PW = 228, PD = 118.2, V0 = 17.5, V1 = 74.6;                           // the podium; the lobby's glass front between its two brick wings
  brickWall([0, 0], [PW, 0], bays(8, 4.8, 27.85, 13.1, 10.6)); brickWall([PW, PD], [0, PD], bays(8, 4.15, 27.85, 13.25, 10.8));
  brickWall([0, PD], [0, 0], [4.4, 14.8, 27, 37.5, 50, 60.3, 72.6, 83, 95.5, 106].map((p) => [p, 8.2]));
  brickWall([PW, 0], [PW, V0], [[4.4, 8.8]]); brickWall([PW, V1], [PW, PD], [[4, 9.8], [18.2, 9.6], [29.8, 9.8]]);
  const cope = [[[PW, V0], [PW, 0], [0, 0], [0, PD], [PW, PD], [PW, V1]]];
  for (const pts of cope) for (let i = 1; i < pts.length; i++) {              // the pale cornice and parapet
    const f = frame(pts[i], pts[i - 1]); f.bar(G("coping"), i === 5 ? 0 : -0.35, i === 1 ? f.L : f.L + 0.35, CAP - 2.64, CAP, -1.2, 0.35);
    f.flat(G("coping"), 0, f.L, F[5] - 0.2, CAP - 0.01, -1.2); const q = frame(pts[i - 1], pts[i]); q.flat(G("coping"), 0, q.L, F[5] - 0.2, CAP - 0.01, 1.2);
  }
  // the lobby's glass box, levels 2 to 4 below the tower's east face
  const boxRing = [[PW - 3, V0], [PW - 3, 22.5], [233.3, 22.5], [233.3, 70], [PW - 3, 70], [PW - 3, V1]], levels = [[F[2] + 0.4, F[3] - 1], [F[3], F[4] - 1], [F[4], F[5] - 1.4]];
  glassWall(boxRing, levels, { closed: false });
  for (const y of [F[2] + 0.4, F[3], F[4], F[5] - 0.06]) { plate("frame", [[PW - 3, 22.5], [233.3, 22.5], [233.3, 70], [PW - 3, 70]], y, { t: y > F[4] ? 1.4 : 1 }); for (const v of [[V0, 22.5], [70, V1]]) box(G("frame"), PW - 4, PW - 2.9, y - 1, y, ...v, "x"); }
  for (const [v, n] of [[V0, 1], [V1, -1]]) quad(G("brick"), [PW - 4.4, BAND[1], v], [PW - 0.02, BAND[1], v], [PW - 0.02, CAP - 0.02, v], [PW - 4.4, CAP - 0.02, v], [0, 0, n]);

  // ---- the podium's roof: sedum, terraces along the glass, dividers and guardrails
  const FOOT = [[0, 38], [72.7, 38], [72.7, 12.5], [233.3, 12.5], [233.3, 81], [122.5, 81], [122.5, 107.5], [0, 107.5]];
  plate("sedum", [[1.2, 1.2], [PW - 1.2, 1.2], [PW - 1.2, PD - 1.2], [1.2, PD - 1.2]], F[5]);
  const TY = F[5] + 0.12, terraces = [[[7, 28.6], [72.6, 37.9]], [[79, 3.4], [226.6, 12.4]], [[122.6, 81.1], [226.6, 116.9]], [[1.3, 107.6], [122.4, 116.9]], [[1.3, 28.6], [6.9, 48.9]]];
  for (const [[a, b], [c, d]] of terraces) box(G("deck"), a, c, F[5], TY, b, d, "y");
  for (const [a, b, v] of [[8, 71, 29.2], [80, 104, 4], [110, 136, 4], [142, 168, 4], [174, 200, 4], [205, 226, 4]]) guard([[a, v], [b, v]], TY, 3.6);
  guard([[226, 116.2], [2, 116.2]], TY, 3.6); guard([[226.2, 82], [226.2, 116.2]], TY); guard([[2, 116.2], [2, 108]], TY);
  for (const [u, v0, v1] of [[30, 30, 37.9], [51, 30, 37.9], [107, 4, 12.4], [139, 4, 12.4], [171, 4, 12.4], [202.5, 4, 12.4], [30, 107.6, 116], [58, 107.6, 116], [86, 107.6, 116], [114, 107.6, 116]]) { box(G("etched"), u - 0.06, u + 0.06, TY + 0.3, TY + 5, v0 + 0.15, v1 - 0.15); for (const v of [v0, v1 - 0.15]) box(G("frame"), u - 0.12, u + 0.12, TY, TY + 5.1, v, v + 0.15, "y"); }
  for (const [u, v, w, d] of [[12, 8, 20, 7], [42, 8, 20, 7], [12, 19, 20, 6], [42, 19, 20, 6]]) { box(G("ribbed"), u, u + w, F[5], F[5] + 1.3, v, v + d, "y"); }

  const pots = [[124, 109, 100, 6.4], [218.5, 84, 6.4, 23], [128, 92, 22, 5], [160, 92, 22, 5], [192, 92, 18, 5]];   // the 5th floor's shared terrace: beds, sofas, tables
  for (const [u, v, w, d] of pots) box(G("ribbed"), u, u + w, TY, TY + 1.7, v, v + d, "y");
  for (const [u, v] of [[132, 100], [145, 100], [165, 100], [178, 100], [196, 100]]) { box(G("cushion"), u, u + 8, TY, TY + 1.4, v, v + 2.6, "y"); box(G("wood"), u + 2, u + 6, TY + 0.9, TY + 1.2, v + 4, v + 6.4); box(G("wood"), u + 3.4, u + 4.6, TY, TY + 0.9, v + 4.8, v + 5.6, "yY"); }

  // ---------------------------------------------------------------- the ground floor
  const Y1 = BAND[0], glazed = (f, s0, s1, y1 = 12, door) => {                // storefront: glass set back, dark frames, a door
    f.flat(G("shop"), s0, s1, 0.5, y1, -1.4); f.bar(G("frame"), s0, s1, 0, 0.5, -1.5, -1.2); f.bar(G("frame"), s0, s1, 8.3, 8.6, -1.4, -1.2);
    const k = Math.max(2, Math.round((s1 - s0) / 4.7)); for (let i = 0; i <= k; i++) { const s = s0 + (s1 - s0) * i / k; f.bar(G("frame"), Math.max(s0, s - 0.12), Math.min(s1, s + 0.12), 0.5, y1, -1.4, -1.15, false); }
    if (door) { f.bar(G("frame"), door - 3.3, door + 3.3, 0.02, 8.3, -1.35, -1, true); for (const x of [-1.55, 1.55]) f.flat(G("etched"), door + x - 1.3, door + x + 1.3, 0.4, 7.9, -0.97); }
  };
  // piers: granite to 8.5 ft, then the band's ribbed brick; the band itself runs right round
  const piers = (f, list, w = 4.4) => { for (const c of list) { const a = Math.max(0, c - w / 2), b = Math.min(f.L, c + w / 2); f.bar(G("granite"), a, b, 0, 8.5, -2, 0); f.bar(G("ribbed"), a, b, 8.5, Y1, -2, 0, false); } };
  const head = (f, s0, s1, y = 12) => { f.flat(G("ribbed"), s0, s1, y, Y1, -0.3); quad(G("ribbed"), f.at(s0, y, -1.6), f.at(s1, y, -1.6), f.at(s1, y, -0.3), f.at(s0, y, -0.3), [0, -1, 0]); };
  const bandRing = [[0, 0], [PW, 0], [PW, V0], [PW - 3.4, V0], [PW - 3.4, V1], [242, V1], [242, PD], [0, PD]];
  ringWall("ribbed", bandRing.map(([a, b]) => [a, b]), Y1, BAND[1]);
  plate("roof", bandRing, Y1 + 0.02, { t: 0.02, under: "soffit", sides: false });                 // the ceiling behind the storefronts and over the dog run
  { // north, on Kinzie St: eight storefront bays
    const f = frame([0, 0], [PW, 0]), c = [2.3, 29.8, 57.7, 85.6, 113.6, 141.5, 169.4, 197.3, 225.7]; piers(f, c);
    for (let i = 0; i < 8; i++) { glazed(f, c[i] + 2.2, c[i + 1] - 2.2, 12, i === 2 ? c[i + 1] - 5.6 : 0); head(f, c[i] + 2.2, c[i + 1] - 2.2); }
  }
  { // west, on Carpenter St: bike room, loading dock, garage door, the fenced yard. s runs north from the south-west corner
    const f = frame([0, PD], [0, 0]), S = (v) => PD - v; piers(f, [S(2), S(15.4), S(42.2), S(71), S(100.4), S(116.4)], 4);
    glazed(f, S(13.4), S(4)); head(f, S(13.4), S(4)); glazed(f, S(40.2), S(17.4), 12, S(37)); head(f, S(40.2), S(17.4));
    f.flat(G("door"), S(69), S(44.2), 0, Y1, -1.5); for (let y = 1.8; y < 15; y += 1.8) f.bar(G("frame"), S(68.6), S(44.6), y, y + 0.08, -1.5, -1.45);
    f.flat(G("granite"), S(98.4), S(73), 0, Y1, -1.5); f.bar(G("door"), S(97.8), S(79.7), 0, 9.6, -1.5, -1.3); for (let y = 1.6; y < 9.5; y += 1.6) f.bar(G("frame"), S(97.8), S(79.7), y, y + 0.08, -1.3, -1.25);
    f.bar(G("perforated"), S(97.8), S(79.7), 12, Y1, -1.5, -0.8); f.bar(G("frame"), S(76.4), S(73.2), 0, 7.4, -1.5, -1.3);
  }
  { // south, by the railroad: a block wall, and the open dog run behind a picket fence at the west end
    const f = frame([PW, PD], [0, PD]), S = (u) => PW - u, c = [2.3, 29.8, 57.7, 85.6, 113.6, 141.5, 169.4, 197.3, 225.7]; piers(f, c.map(S), 4);
    f.flat(G("granite"), S(223.7), S(87.6), 0, Y1, -0.8);
    f.flat(G("granite"), S(85.6), S(0.5), 0, Y1, -19); quad(G("walk"), [0.5, 0.1, PD - 19], [85.6, 0.1, PD - 19], [85.6, 0.1, PD], [0.5, 0.1, PD], [0, 1, 0]); quad(G("granite"), [85.6, 0, PD - 19], [85.6, 0, PD], [85.6, Y1, PD], [85.6, Y1, PD - 19], [-1, 0, 0]);
    for (const [a, b] of [[4.3, 27.8], [31.8, 55.7], [59.7, 83.6]]) { f.bar(G("granite"), S(b), S(a), 0, 2.2, -1.2, -0.6); for (const y of [2.6, 7]) f.bar(G("frame"), S(b), S(a), y, y + 0.2, -1, -0.8); }
    const w = frame([0, PD], [0, 100.4]); for (const y of [0.4, 7]) w.bar(G("frame"), 3.8, 15.8, y, y + 0.2, -1, -0.8);
    inst("pickets", "frame", part((T) => box(T, -0.06, 0.06, 0.4, 7.4, -0.06, 0.06, "Yy")), [...[[4.3, 27.8], [31.8, 55.7], [59.7, 83.6]].flatMap(([a, b]) => Array.from({ length: Math.floor((b - a) / 0.75) }, (_, i) => [a + 0.4 + i * 0.75, i * 0, PD - 0.9])), ...Array.from({ length: 15 }, (_, i) => [0.9, 0, 103.2 + i * 0.8])]);
  }
  { // east, on Morgan St: the shop's low wing, the north pier's window, and the lobby's glass between them
    const n = frame([PW, 0], [PW, V0]); piers(n, [2, V0 - 2.2], 4.2); glazed(n, 4.1, V0 - 4.4); head(n, 4.1, V0 - 4.4);
    const s = frame([242, V1], [242, PD]), S = (v) => v - V1; piers(s, [2, S(102.2), S(PD - 2)], 4.2);
    glazed(s, 4.1, S(100.1), 12, S(82)); head(s, 4.1, S(100.1)); glazed(s, S(104.3), S(114.1)); head(s, S(104.3), S(114.1));
    const w = frame([PW - 3.4, V1], [242, V1]); w.flat(G("granite"), 11, w.L, 0, Y1, -0.02); glazed(w, 0.4, 11, 12); w.flat(G("ribbed"), 0, 11, 12, Y1, -0.3);
    const so = frame([242, PD], [PW, PD]); piers(so, [2], 4); glazed(so, 4, 14); head(so, 4, 14);
    const l = frame([PW - 3.4, V0], [PW - 3.4, V1]); l.flat(G("shop"), 0, l.L, 0.4, Y1, 0); l.bar(G("frame"), 0, l.L, 0, 0.4, 0, 0.2); l.bar(G("frame"), 0, l.L, 8.6, 8.9, 0, 0.2);
    for (let i = 0; i <= 13; i++) l.bar(G("frame"), i * l.L / 13 - 0.12, i * l.L / 13 + 0.12, 0.4, Y1, 0, 0.25, false);
    l.bar(G("frame"), 13.6, 21, 0.02, 9, 0.2, 0.7); for (const x of [15.5, 19.1]) l.flat(G("etched"), x - 1.55, x + 1.55, 0.5, 8.3, 0.73);
    plate("roof", [[PW + 0.02, V1 + 1], [241, V1 + 1], [241, PD - 1], [PW + 0.02, PD - 1]], BAND[1] - 0.3);
    const cap = [[PW, V1], [242.3, V1 - 0.3], [242.3, PD + 0.3], [PW, PD + 0.3]]; plate("coping", cap, BAND[1] + 0.5, { t: 0.5, holes: [[[PW + 0.02, V1 + 1], [241, V1 + 1], [241, PD - 1], [PW + 0.02, PD - 1]]] });
    ringWall("coping", [[PW + 0.02, V1 + 1], [241, V1 + 1], [241, PD - 1], [PW + 0.02, PD - 1]], BAND[1] - 0.3, BAND[1], -1);
  }
  { // the entrance canopy: dark steel, a wood soffit with lights, on a V of steel; the building's sign stands on it
    const u0 = PW - 3.3, u1 = 243.5, v0 = 19.5, v1 = 73.6, y0 = 15.6, y1 = 18.4;
    box(G("canopy"), u0, u1, y0, y1, v0, v1, "yx"); quad(G("wood"), [u0, y0 + 0.25, v0], [u1, y0 + 0.25, v0], [u1, y0 + 0.25, v1], [u0, y0 + 0.25, v1], [0, -1, 0]);
    box(G("canopy"), u1, u1 + 0.35, y0 + 0.1, y0 + 0.5, v0, v1, "x"); box(G("light"), u1 + 0.35, u1 + 0.45, y0 + 0.6, y0 + 0.85, v0 + 0.5, v1 - 0.5, "x");
    beam(G("canopy"), [239, 0, 56.7], [239, y0 + 0.2, 67.3], 1.1); beam(G("canopy"), [239, 0, 56.7], [239, y0 + 0.2, 46.2], 1.1); box(G("canopy"), 229, 230.2, 0, y0 + 0.2, 45.4, 46.6, "Yy");
    for (let i = 0; i < 6; i++) for (const u of [231, 238]) box(G("light"), u - 0.3, u + 0.3, y0 + 0.1, y0 + 0.24, 24 + i * 9, 24.6 + i * 9, "Y");
    if (hasDom) quad(G("sign"), [u1 - 0.6, y1 - 0.15, 44], [u1 - 0.6, y1 - 0.15, 28], [u1 - 0.6, y1 + 3.85, 28], [u1 - 0.6, y1 + 3.85, 44], [1, 0, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  }

  // ---------------------------------------------------------------- the roofs
  { // the pool deck on the east tower
    const y = F[30]; guard([[116.8, 38], [72.9, 38], ...NWE.map(([a, b]) => [a + 0.3, b + 0.3]), [227.3, 12.8], [227.3, 80.7], [125.2, 80.7]], y, 9.5);
    for (const [a, b, n] of [[[78, 12.8], [227.3, 12.8], 26], [[227.3, 12.8], [227.3, 80.7], 12], [[227.3, 80.7], [126, 80.7], 18]]) { const f = frame(a, b); for (let i = 0; i <= n; i++) f.bar(G("frame"), i * f.L / n - 0.1, i * f.L / n + 0.1, y, y + 9.4, -0.1, 0.1, false); }
    box(G("coping"), 160, 212, y, y + 0.35, 20, 42, "y"); box(G("water"), 161.2, 210.8, y + 0.35, y + 0.42, 21.2, 40.8, "y");
    box(G("cushion"), 165, 208, y, y + 1.4, 14.4, 17.6, "y"); box(G("ribbed"), 163, 210, y, y + 0.9, 14, 14.4, "y");
    const lounge = part((T) => { box(T, -1.1, 1.1, 0.7, 1.15, -2, 3.2); beam(T, [0, 0.95, -2], [0, 2.6, -4], 2.2, 0.4); }), legs = part((T) => { for (const z of [-1.8, 2.6]) box(T, -1.05, 1.05, 0, 0.7, z - 0.15, z + 0.15, "Yy"); });
    const beds = [...Array.from({ length: 13 }, (_, i) => [163 + i * 3.7, y, 47, Math.PI]), ...Array.from({ length: 12 }, (_, i) => [165 + i * 3.7, y, 57.5, 0]), ...Array.from({ length: 5 }, (_, i) => [218, y, 24 + i * 3.7, Math.PI / 2])];
    inst("sunbeds", "cushion", lounge, beds); inst("sunbed-legs", "wood", legs, beds);
    for (let i = 0; i < 5; i++) { const u = 134 + i * 19; for (const a of [0, 12]) for (const b of [68, 77]) box(G("frame"), u + a, u + a + 0.45, y, y + 9, b, b + 0.45, "y"); for (const v of [67.8, 77]) box(G("frame"), u - 0.2, u + 12.65, y + 9, y + 9.5, v, v + 0.65); for (const x of [0, 12]) box(G("frame"), u + x, u + x + 0.45, y + 9, y + 9.5, 68.45, 77, "zZ"); box(G("deck"), u + 0.45, u + 12, y + 9.15, y + 9.3, 68.45, 77); for (let k = 0; k < 9; k++) box(G("wood"), u + 0.45, u + 12, y + 1.6 + k * 0.8, y + 2 + k * 0.8, 77.1, 77.3); box(G("cushion"), u + 1.4, u + 11, y, y + 1.5, 73.4, 76.4, "y"); }
    for (const [a, b, c, d] of [[84, 20, 126, 23], [84, 32, 114, 35], [132, 16, 156, 19], [128, 48, 131, 64], [219, 60, 224, 78], [218, 15, 225, 20]]) { box(G("ribbed"), a, c, y, y + 1.8, b, d, "y"); box(G("soil"), a + 0.3, c - 0.3, y + 1.8, y + 1.86, b + 0.3, d - 0.3, "y"); }
    box(G("ribbed"), 134, 150, y, y + 3.4, 40, 43, "y"); box(G("coping"), 133.6, 150.4, y + 3.4, y + 3.7, 39.6, 43.4, "y"); box(G("ribbed"), 92, 98, y, y + 1.4, 25.5, 29.5, "y");
    for (const [u, v] of [[88, 27], [104, 27], [110, 27]]) box(G("cushion"), u, u + 2.6, y, y + 1.5, v - 1.5, v + 1.5, "y");
  }
  { // the west tower's roof, behind the glass screen: cooling towers, air units, the stair and lift house
    const y = F[32]; box(G("coping"), 44, 78, y, y + 12, 62, 84, "y"); box(G("roof"), 44.6, 77.4, y + 12, y + 12.02, 62.6, 83.4, "y");
    for (const u of [10, 25]) { box(G("unit"), u, u + 12, y + 1, y + 11, 60, 74, "y"); box(G("frame"), u - 0.2, u + 12.2, y + 3, y + 5.4, 59.8, 74.2, "yY"); }
    for (const [u, v, w, d, h] of [[86, 48, 22, 9, 8], [86, 64, 22, 9, 8], [86, 84, 14, 8, 6], [14, 86, 20, 9, 7], [48, 92, 18, 7, 6], [40, 46, 26, 8, 7]]) { box(G("unit"), u, u + w, y + 0.8, y + h, v, v + d, "y"); box(G("frame"), u + 1, u + w - 1, y, y + 0.8, v + 1, v + d - 1, "yY"); box(G("frame"), u + w * 0.15, u + w * 0.4, y + h, y + h + 0.5, v + d * 0.2, v + d * 0.8, "y"); }
    inst("fans", "frame", part((T) => { const c = []; for (let i = 0; i < 16; i++) c.push([Math.cos(i * Math.PI / 8) * 4, Math.sin(i * Math.PI / 8) * 4]); c.forEach((a, i) => { const b = c[(i + 1) % 16]; quad(T, [a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 1.2, b[1]], [a[0], 1.2, a[1]], [a[0], 0, a[1]]); T.p.push(0, 0.8, 0, b[0], 1.2, b[1], a[0], 1.2, a[1]); T.u.push(0, 0, 1, 0, 0, 1); }); }), [[16, y + 11, 67], [31, y + 11, 67]]);
  }

  // ---------------------------------------------------------------- the site: walks, plaza, beds, drives
  const WK = 0.5, arc = (cx, cz, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * r, cz + Math.sin(a) * r]; });
  // the curb: Kinzie St, the corner at Morgan St, Morgan St to the tracks; Carpenter St with its wider corner
  const curb = [...arc(-9.1, -2.2, 14, 180, 270), ...arc(255.6, -2.2, 14, 270, 360), [269.6, 139], [250.3, 139], [250.1, 121.1], [-1.4, 121.1], [-1.2, 139], [-16.3, 139], [-16.3, 34], [-17.2, 30], [-22.2, 25], [-23.1, 21]];
  const EAST = 249.1, kinzie = [[13.3, 33.6], [48.5, 83.7], [98.7, 133.9], [148.8, 184], [202, 223.5]].map(([a, b]) => [[a, -11.4], [b, -11.4], [b, -6.4], [a, -6.4]]);
  const morgan = [[14, 31.5], [36.5, 78], [88, 106], [111, 126]].map(([a, b]) => [[259, a], [264.2, a], [264.2, b], [259, b]]), carpenter = [[[-15.2, 15], [-10.2, 15], [-10.2, 36], [-15.2, 36]], [[-15.2, 108], [-10.2, 108], [-10.2, 118], [-15.2, 118]]];
  // plaza beds: smooth closed curves through a few points, as the plan's free-form beds
  const blob = (pts) => pts.flatMap((p1, i) => { const n = pts.length, p0 = pts[(i + n - 1) % n], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]; return [0, 0.2, 0.4, 0.6, 0.8].map((t) => [0, 1].map((k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t))); });
  const plaza = [blob([[234, -8], [244, -9], [247, -3], [241, 2], [233, 0]]), blob([[241, 7], [247, 9], [247.4, 20], [246.6, 27], [242.6, 26], [240.4, 16]]), blob([[229.6, 8], [233.6, 7], [235, 13], [233.2, 17], [229.6, 16]]),
    blob([[242.6, 43], [247, 42.6], [247.6, 54], [246.6, 68], [243, 69], [244.6, 56]]), blob([[227.6, 44], [231, 43.6], [233.4, 48], [231.8, 60], [234.6, 69], [228.4, 71.6]])];
  const path = [[226, 28.6], [EAST + 0.6, 28.6], [EAST + 0.6, 40.8], [226, 40.8]], ground = [[0.2, 0.2], [PW - 3.4, 0.2], [PW - 3.4, PD - 0.2], [0.2, PD - 0.2]];
  plate("walk", curb, WK - 0.02, { holes: [ground, path, ...kinzie, ...morgan, ...carpenter, ...plaza] });
  { const c = area(curb) > 0 ? curb : [...curb].reverse(); c.forEach((a, i) => { const b = c[(i + 1) % c.length]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 0.05) { const f = frame(a, b); f.bar(G("curb"), 0, f.L, -0.05, WK + 0.03, -0.5, 0.02); } }); }
  plate("paver", path.map(([a, b]) => [Math.min(a, EAST + 0.6), b]), WK - 0.02);
  for (const [a, b] of [[44.4, 68.4], [79, 99]]) quad(G("drive"), [-16.85, WK + 0.12, a], [-0.1, WK + 0.12, a], [-0.1, WK + 0.12, b], [-16.85, WK + 0.12, b], [0, 1, 0]);
  const EDGE = 0.55;
  const inset = (r, d) => { const s = area(r) > 0 ? 1 : -1; return r.map((p, i) => { const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], n1 = unit([p[1] - a[1], -(p[0] - a[0]), 0]), n2 = unit([b[1] - p[1], -(b[0] - p[0]), 0]), m = [n1[0] + n2[0], n1[1] + n2[1]], k = d * s / Math.max(0.5, 1 + n1[0] * n2[0] + n1[1] * n2[1]); return [p[0] - m[0] * k, p[1] - m[1] * k]; }); };
  for (const r of [...kinzie, ...morgan, ...carpenter, ...plaza]) { const q = inset(r, EDGE); plate("coping", r, WK + 0.55, { holes: [q] }); ringWall("coping", r, WK - 0.1, WK + 0.55); ringWall("coping", q, WK, WK + 0.55, -1); plate("soil", q, WK + 0.3); }

  // ---- planting
  const leaves = (n, R, h, r0, seed) => {                                     // overlapping leafy blobs with smooth normals
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, 1), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.4) * R * 1.3 * (1.15 - k * 0.55), cx = Math.cos(a) * k * R * 0.72, cz = Math.sin(a) * k * R * 0.72, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i)), m = unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8]);
        T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * s * 0.9 + i * 0.37, uv.getY(j) * s * 0.6 + i * 0.21); T.n.push(...m);
      }
    }
    return T;
  };
  const tr = rng(77);
  const trees = [...[[18, 29], [54, 66, 78], [104, 116, 128], [154, 166, 178], [208, 218]].flatMap((l) => l.map((u) => [u, -8.9])), [261.6, 22], [261.6, 46], [261.6, 68], [261.6, 97], [261.6, 119], [-12.7, 25], [-12.7, 113], [241, -4], [244.4, 14]]
    .map(([u, v], i) => [u, WK + 0.3, v, i * 2.1, 0.85 + tr() * 0.3]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.6); for (const [x, z] of [[3, 1], [-2.4, 2], [0.4, -3.2], [-1, 0.4]]) beam(T, [0.15, 9, 0.1], [x, 16, z], 0.3); }), trees);
  inst("tree-crowns", "leaf", leaves(13, 8, 17, 3.2, 5), trees.filter((_, i) => i % 2 === 0)); inst("tree-crowns-b", "leafB", leaves(13, 7.4, 17.5, 3.2, 9), trees.filter((_, i) => i % 2));
  const clump = leaves(1, 1.2, 0.8, 1.35, 3), green = [], pale = [], bloom = [], br = rng(19);
  const sow = (list, y) => list.forEach(([u, v], i) => [green, pale, bloom, green, pale][Math.abs(i * 7 + Math.floor(u)) % 5].push([u + (br() - 0.5) * 0.7, y, v + (br() - 0.5) * 0.7, br() * 6, 0.75 + br() * 0.6]));
  const within = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  const grid = (r, step) => { const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]), q = inset(r, 1.3), o = []; for (let x = Math.min(...xs); x < Math.max(...xs); x += step) for (let z = Math.min(...zs); z < Math.max(...zs); z += step) if (within([x, z], q)) o.push([x, z]); return o; };
  for (const r of plaza) sow(grid(r, 1.9), WK + 0.2);
  for (const r of [...kinzie, ...morgan, ...carpenter]) sow(grid(r, 2.4), WK + 0.2);
  for (const [a, b, c, d] of [[84, 20, 126, 23], [84, 32, 114, 35], [132, 16, 156, 19], [128, 48, 131, 64], [219, 60, 224, 78], [218, 15, 225, 20]]) sow(grid([[a - 0.6, b - 0.6], [c + 0.6, b - 0.6], [c + 0.6, d + 0.6], [a - 0.6, d + 0.6]], 2.3), F[30] + 1.6);
  for (const [u, v, w, d] of [[12, 8, 20, 7], [42, 8, 20, 7], [12, 19, 20, 6], [42, 19, 20, 6]]) { plate("soil", [[u + 0.4, v + 0.4], [u + w - 0.4, v + 0.4], [u + w - 0.4, v + d - 0.4], [u + 0.4, v + d - 0.4]], F[5] + 1.34); sow(grid([[u, v], [u + w, v], [u + w, v + d], [u, v + d]], 2.8), F[5] + 1.2); }
  for (const [u, v, w, d] of pots) { plate("soil", [[u + 0.4, v + 0.4], [u + w - 0.4, v + 0.4], [u + w - 0.4, v + d - 0.4], [u + 0.4, v + d - 0.4]], TY + 1.74); sow(grid([[u, v], [u + w, v], [u + w, v + d], [u, v + d]], 2.7), TY + 1.6); }
  inst("shrubs", "leaf", clump, green); inst("shrubs-b", "leafB", clump, pale); inst("flowers", "bloom", clump, bloom);
  inst("benches", "wood", part((T) => { box(T, -3, 3, 1.1, 1.5, -0.8, 0.8); for (const x of [-2.4, 2.4]) box(T, x - 0.2, x + 0.2, 0, 1.1, -0.7, 0.7, "Yy"); }), [[238, WK, 20, 1.4], [238.4, WK, 5, 1.8], [239.4, WK, 63, 1.6]]);
  inst("bike-racks", "frame", part((T) => { for (const z of [-1.1, 1.1]) box(T, -0.08, 0.08, 0, 2.8, z - 0.08, z + 0.08, "y"); box(T, -0.08, 0.08, 2.8, 2.96, -1.18, 1.18); }), [81, 83.5, 86].map((v) => [261.6, WK - 0.02, v, Math.PI / 2]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `370-n-morgan-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 31, homes: 493 };
  return group;
}
