/*
 * 2705 W. Prindiville St (also 2240 N. Milwaukee Ave), Logan Square, Chicago: the 7-story apartment building at the south corner of
 * Milwaukee Ave and Prindiville St, beside the Blue Line's elevated tracks, for Chicago Cityscape's Real-Time Development Map. This
 * building and its own site only.
 *
 * City permit 101079047 (May 13, 2026): 7 stories, 50 homes (45 standard, 5 efficiencies), ground-floor shops, 11 indoor parking spaces.
 * Architect Jonathan Splitt Architects, developer Kiferbaum Development. Drawn FINISHED, from the architect's set of October 27, 2025,
 * adopted by the City Council with the zoning (O2025-0020891, December 10, 2025): site plan, three floor plans, four elevations. Colors
 * from the architect's three renderings of August 27, 2025.
 *
 * Local metres: x east, y up, z south; y = 0 is the first floor. The building is drawn in feet in its own frame: u from the garage face
 * toward Milwaukee Ave, v from the Prindiville St face toward the south-east, h up; the frame is turned 50.7 degrees, square with the
 * lot's Milwaukee Ave line, as on the site plan.
 *
 *   MEASURED OR PRINTED
 *   - Place: Cook County's 2025 parcels (13-36-219-001 to -003), from the lot's corner at Milwaukee and Prindiville; the site plan puts
 *     the walls 8 in and 3 5/8 in from it. Lot sizes agree with the owner's survey of January 2025.
 *   - Printed on the drawings: 101 by 115 ft 4 in; the upper floors' step (24 by 70 ft) and light well (17 ft 8 in by 8 ft); floors at
 *     14 ft, then every 11 ft 4 in; 7th floor 71 ft 8 in; parapet 75 ft 8 in; 7th-floor ceiling 79 ft 10 in.
 *   SCALED (about 0.3 ft either way): every window, pier, shopfront, garage door and balcony; the penthouse's top (82.8 ft) and the
 *     elevator overrun's (88.4 ft); the roof deck and terraces; trees, transformer, planting bed.
 *   FROM THE RENDERINGS: colors, brick mix, pale stone heads and sills, dark stone base, black metal, windows on the light well's sides.
 *   ASSUMED: rooftop condensers' number and places, depth of the wall's relief, furniture, plant species, paving joints.
 *   LEFT OUT: the elevated tracks, and the street lamp, signs and bus stop already on the sidewalk.
 *
 * Sources and notes: model-library/2705-w-prindiville/2705-w-prindiville.md
 *   29,610 triangles, 27 materials. One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px. Window bars are painted, so they blur with
 *   distance instead of shimmering.
 *
 *   import { buildPrindiville2705, prindiville2705Site } from "./2705-w-prindiville.js";
 *   scene.add(buildPrindiville2705({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_N = [-87.6954127, 41.9215883], TURN = 50.72 * Math.PI / 180;           // the lot's corner at Milwaukee and Prindiville; the frame's turn
const CORNER = [101.67, -0.3];                                                   // that corner in building feet
export const PRINDIVILLE_2705_CENTRE = [-87.6953667, 41.9213788];                // the middle of the building
export const PRINDIVILLE_2705_BBOX = [-87.69579, 41.92105, -87.695, 41.92165];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Building feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = (() => {
  const x = (LOT_N[0] - PRINDIVILLE_2705_CENTRE[0]) * KX(PRINDIVILLE_2705_CENTRE[1]), z = (PRINDIVILLE_2705_CENTRE[1] - LOT_N[1]) * KY;
  const [a, b] = CORNER.map((f) => f * FT);
  return [x - (a * CT + b * ST), z - (-a * ST + b * CT)];
})();
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];

const LOT = [[101.67, -0.3], [101.67, 118.7], [-20.2, 115.5], [-20.2, 71.2], [-23.3, 71.2], [-23.3, -4]];

// The lot, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function prindiville2705Site(origin = PRINDIVILLE_2705_CENTRE) {
  const cx = (PRINDIVILLE_2705_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - PRINDIVILLE_2705_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const prindiville2705BuildingFootprints = prindiville2705Site;            // the name the Development Map's list uses

// ---- the building's size and heights, feet
const W = 101, D = 115.33, STEP = [24, 45.33], WELL = [52.9, 70.6, 107.33];       // the upper floors' step back; the light well: from, to, back
const F = [0, 0, 14, 25.33, 36.67, 48, 59.33], ROOF = 70.67, DECK = 71.67, PAR = 75.67, PH = 82.8, OVER = 88.4, LOW = 17.9;   // F[n] is the nth floor; LOW: the one-story part's parapet
const SILL = 1.9, HEAD = 9, SOLD = 0.67, BAYTOP = 69.4, SHOP = 9.95;               // loft windows above their floor; brick head course; bays' top; shopfronts' top

// Street fronts, in feet left to right as seen from outside. bays: [from, to]; wins: [from, to, units]
const MILW = { bays: [[4.1, 34.6], [38.6, 59.2], [63.2, 86.6], [90.5, 111.2]],
  wins: [[4.1, 12, 2], [14.1, 27.7, 3], [29.7, 34.6, 1], [38.6, 43.5, 1], [45.7, 59.2, 3], [63.2, 73.7, 2], [76, 86.6, 2], [90.5, 95.5, 1], [97.6, 111.2, 3]],
  doors: [[21.1, 27.1, 4, 2], [46.1, 52.1, 2, 2], [72, 78, 2, 2], [98, 104, 2, 2]] };   // a pair of doors per shopfront: [from, to, lights before, lights after]
const PRIN = { bays: [[4.1, 22.4], [26.5, 48.5], [52.4, 74.4], [78.4, 96.9]],
  wins: [[4.1, 12.3, 2], [14.3, 22.4, 2], [26.5, 36.5, 2], [38.6, 48.5, 2], [52.4, 62.5, 2], [64.4, 74.4, 2], [78.4, 86.5, 2], [88.7, 96.9, 2]] };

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

export function buildPrindiville2705({ THREE, origin = PRINDIVILLE_2705_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "2705-w-prindiville";
  group.position.set((PRINDIVILLE_2705_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - PRINDIVILLE_2705_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "2705-w-prindiville-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  // A canvas texture; w and h are the feet it covers
  const canvasTex = (cw, ch, draw, w = 1, h = 1) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  // The windows' units, 8 of each: top row, the loft windows (four panes over an opening pair); bottom row, the plain four-pane ones
  const glassTex = canvasTex(1024, 512, (g) => {
    const r = rng(2705);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) {
      const x = i * 128, y = j * 256, k = 0.86 + r() * 0.26, v = g.createLinearGradient(0, y, 0, y + 256), warm = i % 8 === 5;
      v.addColorStop(0, shade(0x8d99a6, k)); v.addColorStop(0.5, shade(0x6a7681, k)); v.addColorStop(1, shade(warm ? 0x927454 : 0x4b545d, k));
      g.fillStyle = v; g.fillRect(x, y, 128, 256);
      const drop = [0.3, 0, 0.45, 0.16, 0.6, 0.22, 0, 0.36][i] * 256;                                           // a pale shade, part way down
      if (drop) { g.fillStyle = "rgba(206,204,198,.6)"; g.fillRect(x, y, 128, drop); g.fillStyle = "rgba(50,54,60,.35)"; g.fillRect(x, y + drop, 128, 3); }
      g.fillStyle = "rgba(210,222,232,.13)"; g.beginPath(); g.moveTo(x + 40, y); g.lineTo(x + 92, y); g.lineTo(x + 30, y + 256); g.lineTo(x, y + 256); g.lineTo(x, y + 150); g.fill();
      g.fillStyle = "#1b1c1e"; g.fillRect(x, y, 6, 256); g.fillRect(x + 122, y, 6, 256); g.fillRect(x, y, 128, 8); g.fillRect(x, y + 248, 128, 8); g.fillRect(x + 62, y, 4, 256);
      if (j) g.fillRect(x, y + 126, 128, 4);
      else { g.fillRect(x, y + 82, 128, 4); g.fillRect(x, y + 166, 128, 15); g.fillRect(x, y + 166, 13, 90); g.fillRect(x + 115, y + 166, 13, 90); g.fillRect(x, y + 243, 128, 13); }
    }
  });
  // Shop, lobby and penthouse glass: 8 tall lights, a dim warm room behind
  const shopTex = canvasTex(1024, 256, (g) => {
    const r = rng(41);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, "#7f8b95"); v.addColorStop(0.4, "#656b70"); v.addColorStop(0.75, "#5f574e"); v.addColorStop(1, "#433e39");
      g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      for (let j = 0; j < 3; j++) { g.fillStyle = `rgba(255,226,176,${0.2 + r() * 0.3})`; g.fillRect(x + 12 + r() * 90, 40 + r() * 60, 14, 5); }
      g.fillStyle = "rgba(200,214,226,.14)"; g.beginPath(); g.moveTo(x + 20, 0); g.lineTo(x + 70, 0); g.lineTo(x + 20, 256); g.lineTo(x, 256); g.lineTo(x, 60); g.fill();
      g.fillStyle = "#1b1c1e"; g.fillRect(x, 0, 5, 256); g.fillRect(x + 123, 0, 5, 256); g.fillRect(x, 0, 128, 6); g.fillRect(x, 248, 128, 8);
    }
  });
  // Red brick in three mixed tones, utility size (12 by 4 in): 8 by 24 to an 8 ft tile
  const tones = [0xc68370, 0xbe7a67, 0xb06f5f, 0xcc8b78, 0xbf7c69], mix = (r) => shade(tones[Math.floor(r() * tones.length)], 0.94 + r() * 0.12);
  const brickTex = canvasTex(1024, 1024, (g) => {
    const r = rng(3), c = 1024 / 24; g.fillStyle = "#a67a6c"; g.fillRect(0, 0, 1024, 1024);
    for (let j = 0; j < 24; j++) for (let i = 0; i < 8; i++) { const x = i * 128 + (j % 2) * 64 + 2; g.fillStyle = mix(r); g.fillRect(x, j * c + 2, 124, c - 4); if (x > 899) g.fillRect(x - 1024, j * c + 2, 124, c - 4); }
  }, 8, 8);
  const soldierTex = canvasTex(1024, 64, (g) => { const r = rng(5), c = 1024 / 24; g.fillStyle = "#8f655a"; g.fillRect(0, 0, 1024, 64); for (let i = 0; i < 24; i++) { g.fillStyle = mix(r); g.fillRect(i * c + 2, 2, c - 4, 60); } }, 8, 0.67);
  const seamTex = canvasTex(512, 64, (g) => {                                  // standing seams 16 in apart
    const r = rng(6); for (let i = 0; i < 8; i++) { const x = i * 64; g.fillStyle = shade(0x4a4c4f, 0.95 + r() * 0.1); g.fillRect(x, 0, 64, 64); g.fillStyle = shade(0x4a4c4f, 1.45); g.fillRect(x, 0, 4, 64); g.fillStyle = shade(0x4a4c4f, 0.5); g.fillRect(x + 4, 0, 5, 64); }
  }, 10.67, 10);
  const doorTex = canvasTex(64, 256, (g) => { g.fillStyle = "#2f3134"; g.fillRect(0, 0, 64, 256); for (let j = 0; j < 4; j++) { g.fillStyle = "#17181a"; g.fillRect(0, j * 64, 64, 4); g.fillStyle = "#45484c"; g.fillRect(0, j * 64 + 4, 64, 3); } }, 4, 7.05);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.76); g.fillRect(0, 0, 256, 4); g.fillRect(0, 0, 4, 256); }
  }, w, w);
  const railTex = canvasTex(256, 64, (g) => { g.clearRect(0, 0, 256, 64); g.fillStyle = "#17181a"; for (let i = 0; i < 12; i++) g.fillRect(i * 256 / 12, 0, 7, 64); }, 4, 4);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const fanTex = canvasTex(64, 64, (g) => { g.fillStyle = "#a3a7a8"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#2b2d2f"; g.beginPath(); g.arc(32, 32, 25, 0, 7); g.fill(); g.strokeStyle = "#8b8f91"; g.lineWidth = 3; for (const q of [9, 17]) { g.beginPath(); g.arc(32, 32, q, 0, 7); g.stroke(); } });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.88, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 };
  mat("glass", 0x77838e, glassTex, { roughness: 0.5, metalness: 0.05, ...(glassTex ? { emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.18 } : {}) });
  mat("shop", 0x65696c, shopTex, { roughness: 0.5, metalness: 0.05, ...(shopTex ? { emissive: 0xffffff, emissiveMap: shopTex, emissiveIntensity: 0.25 } : {}) });
  mat("brick", 0xbf7c69, brickTex); mat("soldier", 0xba7766, soldierTex); mat("stone", 0xe9e5db); mat("base", 0x5b6064, speckle(0x5b6064, 6, false, 4));
  mat("trim", 0x2b2c2f, null, metal); mat("seam", 0x4a4c4f, seamTex, metal); mat("garage", 0x2f3134, doorTex, metal);
  mat("roof", 0xd6d3cc, speckle(0xd6d3cc, 4, false, 10)); mat("membrane", 0xdedbd4); mat("paver", 0xb4b2ac, speckle(0xb4b2ac, 9, true, 2)); mat("green", 0x7b8f4e, speckle(0x7b8f4e, 16, false, 5));
  mat("rail", 0x2a2b2d, railTex, { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.7, ...(hasDom ? {} : { opacity: 0.4 }) });
  mat("walk", 0xc2beb3, speckle(0xc2beb3, 7, true, 5)); mat("drive", 0xaeaba3, speckle(0xaeaba3, 12, true, 12)); mat("curb", 0xa5a198); mat("soil", 0x54483a);
  mat("unit", 0x9a9e9f, null, metal); mat("fan", 0x4a4d4f, fanTex); mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.7 });
  mat("cushion", 0xe6e2da); mat("wood", 0x8d6540); mat("bark", 0x5d4c3c); mat("bollard", 0xc9a227);
  mat("leaf", 0x61823c, leafTex(0x61823c, 31), { roughness: 1 }); mat("leafB", 0x7b8f46, leafTex(0x7b8f46, 32), { roughness: 1 });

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
    im.name = "2705-w-prindiville-" + name; body.add(im); tris += T.p.length / 9 * places.length;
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

  // ---------------------------------------------------------------- walls, windows
  const gr = rng(101);
  // The sides of an opening [s0, s1, y0, y1] from o back to o - deep; sides: which of l(eft), r(ight), b(ottom), t(op)
  const reveal = (m, f, a, b, c, d, o, deep, sides = "lrbt") => {
    const T = G(m), i = o - deep;
    if (sides.includes("l")) quad(T, f.at(a, c, i), f.at(a, c, o), f.at(a, d, o), f.at(a, d, i), f.t); if (sides.includes("r")) quad(T, f.at(b, c, i), f.at(b, c, o), f.at(b, d, o), f.at(b, d, i), f.m);
    if (sides.includes("b")) quad(T, f.at(a, c, i), f.at(b, c, i), f.at(b, c, o), f.at(a, c, o), [0, 1, 0]); if (sides.includes("t")) quad(T, f.at(a, d, i), f.at(b, d, i), f.at(b, d, o), f.at(a, d, o), [0, -1, 0]);
  };
  // A stretch of wall with rectangular holes [s0, s1, y0, y1]
  const wall = (f, m, s0, s1, y0, y1, o = 0, holes = []) => {
    const hs = holes.filter((h) => h[1] > s0 && h[0] < s1), ys = [...new Set([y0, y1, ...hs.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) {
      const mid = (ys[i - 1] + ys[i]) / 2; let s = s0;
      for (const h of hs.filter((q) => q[2] < mid && q[3] > mid).sort((a, b) => a[0] - b[0])) { if (h[0] > s + 0.01) f.flat(G(m), s, h[0], ys[i - 1], ys[i], o); s = h[1]; }
      if (s1 > s + 0.01) f.flat(G(m), s, s1, ys[i - 1], ys[i], o);
    }
  };
  // A window of n units side by side, set back in its opening under a course of upright bricks, on a stone sill; row 0: loft, 1: plain
  const REC = 0.35, hole = ([a, b, y0, y1, , head = true]) => [a, b, y0, y1 + (head ? SOLD : 0)];
  const pane = (f, a, b, y0, y1, o, row) => { const c = Math.floor(gr() * 8), u0 = c / 8 + 0.0006, u1 = (c + 1) / 8 - 0.0006, v0 = row ? 0.001 : 0.501, v1 = v0 + 0.498; f.flat(G("glass"), a, b, y0, y1, o, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]); };
  const window_ = (f, [a, b, y0, y1, n, head = true, row = 0, sill = true], o) => {
    const w = (b - a) / n; for (let i = 0; i < n; i++) { pane(f, a + i * w, a + (i + 1) * w, y0, y1, o - REC, row); if (i) f.bar(G("trim"), a + i * w - 0.17, a + i * w + 0.17, y0, y1, o - REC, o - REC + 0.12); }
    reveal("trim", f, a, b, y0, y1, o, REC); if (head) f.flat(G("soldier"), a, b, y1, y1 + SOLD, o);
    if (sill) f.bar(G("stone"), a, b, y0 - 0.33, y0, o, o + 0.16);
  };
  const shopLights = (f, a, b, y0, y1, n, o = 0) => { const w = (b - a) / n; for (let i = 0; i < n; i++) { const c = Math.floor(gr() * 8), u0 = c / 8 + 0.001, u1 = (c + 1) / 8 - 0.001; f.flat(G("shop"), a + i * w, a + (i + 1) * w, y0, y1, o, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); } };
  const WK = 0.3;                                                             // the sidewalk's height on the map's flat ground
  const doors = (f, a, b, y1, o, leaves) => {                                  // glazed doors in a metal frame
    f.bar(G("trim"), a, b, WK, y1, o - 0.3, o + 0.12); const w = (b - a - 0.4) / leaves;
    for (let i = 0; i < leaves; i++) { const s = a + 0.2 + i * w; shopLights(f, s + 0.28, s + w - 0.28, 1.1, y1 - 0.45, 1, o + 0.14); const h = leaves > 1 && !i ? s + w - 0.22 : s + 0.08; f.bar(G("unit"), h, h + 0.12, 3, 4.6, o + 0.12, o + 0.3); }
  };

  const Mi = frame([W, D], [W, 0]), Pr = frame([W, 0], [0, 0]), Al = frame([0, 0], [0, D]), Se = frame([0, D], [W, D]);
  const BACK = 0.75, FL = [2, 3, 4, 5, 6];                                      // how far the bays sit behind the main piers (assumed)

  // ---------------------------------------------------------------- the two street fronts: brick piers full height, bays between them
  for (const [f, P] of [[Mi, MILW], [Pr, PRIN]]) {
    wall(f, "brick", 0, f.L, 0, PAR - 0.6, 0, P.bays.map(([a, b]) => [a, b, 0, BAYTOP]));
    for (const [a, b] of P.bays) {
      reveal("brick", f, a, b, 0, BAYTOP, 0, BACK, "lrt");
      const ws = P.wins.filter((w) => w[0] >= a - 0.1 && w[1] <= b + 0.1), all = ws.flatMap(([c, d, n]) => FL.map((k) => [c, d, F[k] + SILL, F[k] + HEAD, n, k < 6]));
      wall(f, "brick", a, b, SHOP + 0.95, F[6] + HEAD, -BACK, all.map(hole)); for (const w of all) window_(f, w, -BACK);
      f.bar(G("stone"), a, b, F[6] + HEAD, BAYTOP - 0.02, -BACK, -0.12);            // the pale stone head over the top windows, and over the shopfront
      f.bar(G("stone"), a, b, SHOP, SHOP + 0.95, -BACK - 0.02, -0.12);
      for (let i = 1; i < ws.length; i++) f.bar(G("brick"), ws[i - 1][1], ws[i][0], F[2] + SILL - 0.33, F[6] + HEAD, -BACK, -0.32);   // the thinner piers between windows
    }
    // the piers' feet: dark stone, a panel of staggered bricks standing proud, a slim lamp
    const gaps = [0, ...P.bays.flat(), f.L];
    for (let i = 0; i < gaps.length; i += 2) {
      const a = gaps[i], b = gaps[i + 1], c = (a + b) / 2;
      if (i && i < gaps.length - 2) { f.bar(G("base"), a - 0.08, b + 0.08, 0, 2, -BACK, 0.12); }
      for (let j = 0; j < 11; j++) { const y = 2.3 + j * 0.62, s = c + (j % 2 ? 0.05 : -0.7); if (j < 5 || j > 7) f.bar(G("soldier"), s, s + 0.65, y, y + 0.36, 0, 0.18); }
      f.bar(G("trim"), c - 0.2, c + 0.2, 5.35, 7.15, 0, 0.35); f.bar(G("light"), c - 0.12, c + 0.12, 5.25, 5.35, 0.05, 0.3);
    }
  }
  // stone at the three street corners, turning round them
  box(G("base"), W - 4.3, W + 0.12, 0, 2, -0.12, 4.3, "y"); box(G("base"), -0.12, 4.3, 0, 2, -0.12, 2.53, "y"); box(G("base"), W - 1.2, W + 0.12, 0, 2, D - 4.3, D + 0.12, "y");

  // Milwaukee Ave's four shopfronts, and Prindiville St's two: glass on a stone curb, a crossbar at 7 ft
  const shopfront = (f, a, b, parts) => {                                      // parts: [from, to, lights, door?]
    const o = -BACK, T = G("trim");
    for (const [c, d, n, isDoor] of parts) {
      if (isDoor) doors(f, c, d, 7.1, o, 2); else { f.bar(G("base"), c + 0.03, d - 0.03, 0, 1, o - 0.02, -0.3); shopLights(f, c, d, 1, 7.1, n, o); }
      shopLights(f, c, d, 7.1, SHOP, n, o); for (let i = 0; i <= n; i++) { const s = c + (d - c) * i / n; f.bar(T, Math.max(a, s - 0.11), Math.min(b, s + 0.11), isDoor ? 7.2 : 1, SHOP, o, o + 0.2); }
    }
    f.bar(T, a, b, 6.98, 7.2, o, o + 0.22);
  };
  MILW.bays.forEach(([a, b], i) => { const [c, d, n, m] = MILW.doors[i]; shopfront(Mi, a, b, [[a, c, n], [c, d, 2, true], [d, b, m]]); });
  shopfront(Pr, ...PRIN.bays[0], [[...PRIN.bays[0], 5]]); shopfront(Pr, ...PRIN.bays[1], [[...PRIN.bays[1], 6]]);
  // The homes' entrance: a porch 3 ft 4 in deep in the third bay, lobby door with side lights, package room door
  {
    const [a, b] = PRIN.bays[2], o = -3.9, en = [54.9, 62.6], pk = [69.2, 72.7];
    wall(Pr, "brick", a, b, 0, SHOP, o, [[...en, 0, 8.9], [...pk, 0, 8.9]]); reveal("brick", Pr, a, b, 0, SHOP, -BACK, -o - BACK, "lr"); reveal("cushion", Pr, a, b, 0, SHOP, -BACK, -o - BACK, "t");
    for (const [c, d] of [[a, en[0]], [en[1], pk[0]], [pk[1], b]]) Pr.bar(G("base"), c, d, 0, 2, o, o + 0.12);
    const [c, d] = en, w = (d - c) / 3; for (const s of [c, d - w]) for (let j = 0; j < 4; j++) shopLights(Pr, s, s + w, WK + j * 2.15, WK + (j + 1) * 2.15, 1, o - 0.1);
    shopLights(Pr, c + w, d - w, 6.9, 8.9, 1, o - 0.1); doors(Pr, c + w, d - w, 6.9, o - 0.05, 1); Pr.bar(G("trim"), c - 0.05, d + 0.05, 8.75, 8.95, o - 0.1, o + 0.1);
    shopLights(Pr, pk[0], pk[1], 7.2, 8.9, 1, o - 0.1); Pr.bar(G("trim"), pk[0], pk[1], WK, 7.2, o - 0.3, o - 0.05);
    for (const s of [c - 1, d + 1]) { Pr.bar(G("trim"), s - 0.2, s + 0.2, 5, 6, o, o + 0.3); Pr.bar(G("light"), s - 0.14, s + 0.14, 4.9, 5, o + 0.05, o + 0.25); }
    Pr.bar(G("light"), a + 3, b - 3, SHOP - 0.12, SHOP - 0.04, -2.4, -2.1);
  }
  // The garage's high windows, brick below them
  {
    const [a, b] = PRIN.bays[3]; wall(Pr, "brick", a, b, 0, 5.8, -BACK); Pr.bar(G("base"), a, b, 0, 1, -BACK, -0.5); shopLights(Pr, a, b, 5.8, SHOP, 5, -BACK - 0.02);
    for (let i = 1; i < 5; i++) { const s = a + (b - a) * i / 5; Pr.bar(G("trim"), s - 0.11, s + 0.11, 5.8, SHOP, -BACK - 0.02, -BACK + 0.15); } Pr.bar(G("stone"), a, b, 5.5, 5.8, -BACK, -BACK + 0.2);
  }

  // ---------------------------------------------------------------- the garage side, along the elevated tracks
  const plain = (s, floors = FL, lo = 3.1) => floors.map((k) => [s, s + 3.95, F[k] + lo, F[k] + 8.1, 1, true, lo < 3 ? 0 : 1]);
  const garage = [[2.45, 26.2], [28.3, 52.3], [54.3, 78.2], [80.3, 104.2]], svc = [109.9, 113.5], w0 = plain(20.7);
  const gHoles = [...garage.map(([a, b]) => [a, b, 0, 7.05]), [...svc, 0, 7.05]];
  wall(Al, "brick", 0, STEP[1], 0, PAR - 0.6, 0, [...gHoles, ...w0.map(hole)]); wall(Al, "brick", STEP[1], D, 0, LOW - 0.5, 0, gHoles); for (const w of w0) window_(Al, w, 0);
  for (const [a, b] of garage) {
    reveal("brick", Al, a, b, 0, 7.05, 0, 0.8, "lrt"); Al.flat(G("garage"), a, b, 0, 7.05, -0.8); Al.bar(G("soldier"), a - 0.3, b + 0.3, 7.05, 7.72, 0, 0.12);
    const c = (a + b) / 2; Al.bar(G("trim"), c - 0.55, c + 0.55, 8.8, 9.3, 0, 0.7); Al.bar(G("light"), c - 0.45, c + 0.45, 8.72, 8.8, 0.25, 0.65);
  }
  reveal("brick", Al, ...svc, 0, 7.05, 0, 0.4, "lrt"); Al.flat(G("trim"), ...svc, 0, 7.05, -0.4); Al.bar(G("unit"), svc[0] + 0.35, svc[0] + 0.5, 3, 4.2, -0.4, -0.25);

  // The step back over the garage: the wall at its back with balconies, and the wing's side wall
  const Up = frame([STEP[0], 0], [STEP[0], D]), Rt = frame([0, STEP[1]], [STEP[0], STEP[1]]), TER = 14.6;
  const bal = [[56.9, 66.8, 57.5, 63], [91.5, 101.6, 92.2, 97.7]];                // balcony from, to; its window; its door
  const upW = [...plain(48), ...plain(72.1), ...plain(82.1), ...plain(107, FL, SILL), ...bal.flatMap(([, , s]) => plain(s, FL, SILL)), ...bal.flatMap(([, , , s]) => FL.map((k) => [s, s + 3.1, F[k] + (k === 2 ? 0.7 : 0.35), F[k] + 8.1, 1, true, 1, false]))];
  wall(Up, "brick", STEP[1], D, F[2], PAR - 0.6, 0, upW.map(hole)); for (const w of upW) window_(Up, w, 0);
  const rtW = plain(4.2); wall(Rt, "brick", 0, STEP[0], F[2], PAR - 0.6, 0, rtW.map(hole)); for (const w of rtW) window_(Rt, w, 0);
  for (const [a, b, , dr] of bal) for (const k of FL) {
    const y = F[k]; Up.bar(G("trim"), dr + 3.7, dr + 4.05, y + 5.4, y + 6.4, 0, 0.3); if (k === 2) continue;
    const u = STEP[0] - 6; box(G("trim"), u, STEP[0], y - 0.85, y + 0.1, a, b, "X"); plate("paver", rect(u + 0.25, STEP[0], a + 0.25, b - 0.25), y + 0.16);
    for (const [p, q] of [[[u + 0.1, a + 0.1], [u + 0.1, b - 0.1]], [[STEP[0], a + 0.1], [u + 0.1, a + 0.1]], [[u + 0.1, b - 0.1], [STEP[0], b - 0.1]]]) { const f = frame(p, q); f.flat(G("rail"), 0, f.L, y + 0.3, y + 3.5); f.bar(G("trim"), 0, f.L, y + 3.5, y + 3.7, -0.09, 0.09); f.bar(G("trim"), 0, f.L, y + 0.2, y + 0.35, -0.07, 0.07); }
    for (const v of [a + 0.1, b - 0.1]) { box(G("trim"), u, u + 0.2, y + 0.1, y + 3.7, v - 0.1, v + 0.1, "y"); beam(G("trim"), [u + 0.3, y, v], [STEP[0], y + 11, v], 0.13); box(G("trim"), STEP[0] - 0.12, STEP[0], y + 10.6, y + 11.4, v - 0.3, v + 0.3, "X"); }
  }

  // ---------------------------------------------------------------- the south-east side: blank brick with a light well over the one-story part
  wall(Se, "brick", 0, STEP[0], 0, LOW - 0.5); wall(Se, "brick", STEP[0], WELL[0], 0, PAR - 0.6); wall(Se, "brick", WELL[1], W, 0, PAR - 0.6); wall(Se, "brick", WELL[0], WELL[1], 0, LOW - 0.5);
  const wb = frame([WELL[0], WELL[2]], [WELL[1], WELL[2]]); wall(wb, "brick", 0, wb.L, F[2], PAR - 0.6);
  for (const f of [frame([WELL[0], D], [WELL[0], WELL[2]]), frame([WELL[1], WELL[2]], [WELL[1], D])]) { const ws = plain(2); wall(f, "brick", 0, f.L, F[2], PAR - 0.6, 0, ws.map(hole)); for (const w of ws) window_(f, w, 0); }

  // ---------------------------------------------------------------- roofs, parapets, copings
  const TOPS = [[0, 0], [W, 0], [W, D], [WELL[1], D], [WELL[1], WELL[2]], [WELL[0], WELL[2]], [WELL[0], D], [STEP[0], D], STEP, [0, STEP[1]]];
  const cope = (ring, y, floor, m = "membrane") => { const inn = inset(ring, 1), out = inset(ring, -0.16); plate("trim", out, y, { t: 0.6, holes: [inn] }); ringWall(m, inn, floor, y, -1); return inn; };
  plate("roof", cope(TOPS, PAR, ROOF), ROOF);
  // the one-story part: planted roof, two paved terraces with a screen between them, a strip for equipment
  plate("green", rect(1, STEP[0], STEP[1], D - 1), F[2] + 0.4); plate("roof", rect(WELL[0], WELL[1], WELL[2], D - 1), F[2] + 0.4);
  const lowCope = (f, a, b) => { f.bar(G("trim"), a, b, LOW - 0.5, LOW, -1, 0.16); };
  lowCope(Al, STEP[1], D + 0.16); lowCope(Se, 1, STEP[0]); lowCope(Se, WELL[0], WELL[1]);
  quad(G("brick"), [1, F[2], STEP[1]], [1, F[2], D - 1], [1, LOW, D - 1], [1, LOW, STEP[1]], [1, 0, 0]); quad(G("brick"), [1, F[2], D - 1], [STEP[0], F[2], D - 1], [STEP[0], LOW, D - 1], [1, LOW, D - 1], [0, 0, -1]); quad(G("brick"), [WELL[0], F[2], D - 1], [WELL[1], F[2], D - 1], [WELL[1], LOW, D - 1], [WELL[0], LOW, D - 1], [0, 0, -1]);
  for (const r of [rect(5.1, STEP[0], STEP[1], 75), rect(5.1, STEP[0], 85.3, 103.5)]) plate("paver", r, TER, { t: 0.25 }); plate("roof", rect(1, STEP[0], 107.5, D - 1), F[2] + 0.5, { t: 0.15, edge: "membrane" });
  box(G("trim"), 5.1, STEP[0], F[2] + 0.4, TER + 6, 80, 80.3, "yX");

  // the 7th floor: metal-clad amenity room, two stairs, the elevator's taller shaft
  const PENT = [[32.4, 33], [66.5, 33], [66.5, 97.1], [72, 97.1], [72, 107.2], [52.2, 107.2], [52.2, 97.1], [49.3, 97.1], [49.3, 43.4], [32.4, 43.4]];
  const phW = [[3.3, 9.8], [10.8, 17.1], [18.3, 24.6], [25.7, 32.2], [36.5, 42.8]].map(([a, b]) => [a, b, 71.95, 79]);
  PENT.forEach((p, i) => {
    const q = PENT[(i + 1) % PENT.length], f = frame(q, p), glazed = i === 1; wall(f, "seam", 0, f.L, ROOF, PH - 0.6, 0, glazed ? phW : []);   // the list runs clockwise from above, so walls run back to front
    if (glazed) phW.forEach(([a, b, c, d], j) => { shopLights(f, a, b, c, d, 2, -0.3); reveal("trim", f, a, b, c, d, 0, 0.3); f.bar(G("trim"), (a + b) / 2 - 0.12, (a + b) / 2 + 0.12, c, d, -0.3, -0.1); if (j === 0 || j === 4) { const s = j ? b - 0.75 : a + 0.6; f.bar(G("unit"), s, s + 0.12, 74.6, 76, -0.3, -0.05); } });
  });
  plate("roof", cope(PENT, PH, PH - 0.7), PH - 0.7);
  { const r = rect(58, 66.5, 33, 43.8), out = inset(r, -0.1); ringWall("seam", inset(r, 0.02), PH - 0.7, OVER - 0.5); plate("trim", out, OVER, { t: 0.5 }); plate("trim", out, OVER - 0.5, { down: true }); }
  for (const [f, s] of [[frame([STEP[0], 43.4], [W, 43.4]), 14]]) { f.bar(G("trim"), s, s + 3.2, ROOF, ROOF + 7, 0, 0.1); }           // the stair's door to the roof

  // the roof deck: pavers inside a planted border
  plate("green", [[66.5, 46], [W - 1, 46], [W - 1, D - 1], [WELL[1] + 1, D - 1], [WELL[1] + 1, 108.3], [93.4, 108.3], [93.4, 52], [66.5, 52]], DECK - 0.1, { t: 0.9, edge: "trim" });
  plate("paver", [[66.5, 52], [93.4, 52], [93.4, 108.3], [WELL[1] + 1, 108.3], [WELL[1] + 1, 107.2], [72, 107.2], [72, 97.1], [66.5, 97.1]], DECK, { t: 1, edge: "trim" });
  // equipment: a rooftop unit with three fans, and rows of condensers in the two areas the plan sets aside (number and places assumed)
  box(G("unit"), 7, 16, ROOF + 0.8, ROOF + 6, 34.4, 42.6); box(G("unit"), 16, 24, ROOF + 0.8, ROOF + 5, 34.4, 42.6); box(G("trim"), 7.6, 23.4, ROOF, ROOF + 0.8, 35, 42, "yY"); box(G("trim"), 4, 7, ROOF + 2, ROOF + 5, 35.4, 41.6);
  const fan = part((T) => quad(T, [-1.45, 0, -1.45], [1.45, 0, -1.45], [1.45, 0, 1.45], [-1.45, 0, 1.45], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]));
  const cond = [], fans = []; for (let i = 0; i < 13; i++) for (const v of [12.5, 21.5]) cond.push([20.5 + i * 4.95, ROOF, v]);
  for (let i = 0; i < 12; i++) for (const u of [33, 41.8]) cond.push([u, ROOF, 50.5 + i * 5.1]);
  for (const u of [5, 10, 15, 20]) cond.push([u, F[2] + 0.5, 110.8]);
  inst("condensers", "unit", part((T) => { box(T, -1.5, 1.5, 0.5, 3.4, -1.5, 1.5, "y"); }), cond); inst("condenser-feet", "trim", part((T) => { for (const v of [-1.3, 0.9]) box(T, -1.6, 1.6, 0, 0.5, v, v + 0.4, "y"); }), cond);
  for (const [u, y, v] of cond) fans.push([u, y + 3.46, v]); for (const v of [36, 38.5, 41]) fans.push([20, ROOF + 5.06, v, 0, 0.8]);
  inst("fans", "fan", fan, fans);
  for (const [u, v, r] of [[90, 30, 0.7], [88, 36, 0.5], [10, 14, 0.6], [45, 38 + 8, 0.4], [28, 40, 0.5]]) box(G("unit"), u - r, u + r, ROOF, ROOF + 1.8, v - r, v + r, "y");   // vents (assumed)

  // furniture (assumed; the renderings show an umbrella, loungers and potted plants on the terraces)
  const lounge = part((T) => { box(T, -1.1, 1.1, 0.7, 1.1, -3, 1.4, "y"); for (const n of [[0, 0.7, -0.7], [0, -0.7, 0.7]]) quad(T, [-1.1, 1.1, 1.4], [1.1, 1.1, 1.4], [1.1, 2.6, 3], [-1.1, 2.6, 3], n); for (const [x, z] of [[-1, -2.8], [0.8, -2.8], [-1, 1], [0.8, 1]]) box(T, x, x + 0.2, 0, 0.7, z, z + 0.2, "yY"); });
  const table = part((T) => { box(T, -1.6, 1.6, 2.3, 2.5, -1.6, 1.6); box(T, -0.2, 0.2, 0, 2.3, -0.2, 0.2, "yY"); }), chair = part((T) => { box(T, -0.8, 0.8, 1.1, 1.5, -0.8, 0.8); box(T, -0.8, 0.8, 1.5, 2.9, -0.8, -0.55, "y"); for (const x of [-0.75, 0.6]) box(T, x, x + 0.15, 0, 1.1, -0.7, 0.7, "yY"); });
  const sofa = part((T) => { box(T, -3.4, 3.4, 0.3, 1.4, -1.4, 1.4, "y"); box(T, -3.4, 3.4, 1.4, 2.5, -1.4, -0.7, "y"); for (const x of [-3.4, 2.8]) box(T, x, x + 0.6, 1.4, 2, -0.7, 1.4, "y"); });
  const brolly = part((T) => { const n = 8, R = 4.4; for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, p = [Math.cos(a) * R, 7.2, Math.sin(a) * R], q = [Math.cos(b) * R, 7.2, Math.sin(b) * R], t = [0, 8.8, 0]; for (const tri of [[t, q, p], [t, p, q]]) for (const v of tri) { T.p.push(...v); T.u.push(v[0], v[2]); } } });
  const tabs = [[14, TER, 94], [72.5, DECK, 60], [81, DECK, 60], [89, DECK, 60], [89, DECK, 72]];
  inst("tables", "wood", table, tabs); inst("chairs", "trim", chair, tabs.flatMap(([u, y, v]) => [0, 1, 2, 3].map((i) => [u + [0, 2.6, 0, -2.6][i], y, v + [-2.6, 0, 2.6, 0][i], [0, -1, 2, 1][i] * Math.PI / 2])));
  inst("umbrellas", "cushion", brolly, tabs.filter((_, i) => i !== 2)); inst("umbrella-poles", "trim", part((T) => box(T, -0.09, 0.09, 2.5, 8.8, -0.09, 0.09, "yY")), tabs.filter((_, i) => i !== 2));
  inst("loungers", "cushion", lounge, [[12, TER, 60, 1.2], [90, DECK, 86, Math.PI / 2], [90, DECK, 90, Math.PI / 2], [90, DECK, 94, Math.PI / 2], [90, DECK, 98, Math.PI / 2], [90, DECK, 102, Math.PI / 2]]);
  inst("sofas", "cushion", sofa, [[70.5, DECK, 82, Math.PI / 2], [79.5, DECK, 82, -Math.PI / 2], [75, DECK, 76.6, 0]]); box(G("wood"), 73.6, 76.4, DECK, DECK + 1.3, 80, 84, "y");
  const pots = [[8, TER, 52], [21, TER, 72], [8, TER, 87.5], [21.5, TER, 88], [68, DECK, 54], [92, DECK, 54], [79, DECK, 95], [74, DECK, 95], [68, DECK, 94.5]];
  for (const [u, y, v] of pots) box(G("wood"), u - 0.8, u + 0.8, y, y + 1.5, v - 0.8, v + 0.8, "y");

  // ---------------------------------------------------------------- the ground: sidewalks, drive, planting bed, transformer
  const cv = (u) => -6.2 - (101 - u) * 0.0297, lv = (u) => -0.3 - (101.67 - u) * 0.0297, CE = 114.8, R = 12;   // Prindiville's curb and lot line, Milwaukee's curb, the corner's radius
  const corner = Array.from({ length: 13 }, (_, i) => { const a = (-91.7 + 91.7 * i / 12) * Math.PI / 180; return [CE - R + R * Math.cos(a), cv(CE - R) + R + R * Math.sin(a)]; });
  const beds = [46.3, 76.2, 100.7].map((v) => rect(109.6, 114.1, v - 2.3, v + 2.3)), ap = [-20.7, -4.7];
  plate("walk", [[-23.3, cv(-23.3)], [ap[0], cv(ap[0])], [ap[0], lv(ap[0])], [ap[1], lv(ap[1])], [ap[1], cv(ap[1])], ...corner, [CE, 118.7], [101.67, 118.7], [0, 116.03], [0, lv(0)], [-23.3, lv(-23.3)]].filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 0.01), WK, { t: WK, edge: "curb", holes: beds.map((r) => [...r].reverse()) });
  quad(G("drive"), [ap[0], 0.06, cv(ap[0])], [ap[1], 0.06, cv(ap[1])], [ap[1], WK, lv(ap[1])], [ap[0], WK, lv(ap[0])], [0, 1, 0]); quad(G("curb"), [ap[0], 0, cv(ap[0])], [ap[1], 0, cv(ap[1])], [ap[1], 0.06, cv(ap[1])], [ap[0], 0.06, cv(ap[0])], [0, 0, -1]);
  plate("drive", [[-23.3, lv(-23.3)], [0, lv(0)], [0, 116.03], [-20.2, 115.5], [-20.2, 71.2], [-23.3, 71.2]], WK, { t: WK, edge: "curb" });
  for (const r of beds) { plate("soil", r, WK - 0.12); ringWall("curb", r, WK - 0.2, WK, -1); }
  box(G("curb"), 2.9, 22.4, WK, WK + 0.5, -2.25, -1.85, "y"); for (const [a, b] of [[2.9, 3.3], [22, 22.4]]) box(G("curb"), a, b, WK, WK + 0.5, -1.85, -0.13, "yz"); plate("soil", rect(3.3, 22, -1.85, 0), WK + 0.35);
  box(G("base"), -17.6, -8.3, WK, WK + 0.4, 106, 114.2, "y"); box(G("unit"), -16.9, -9, WK + 0.4, WK + 5.4, 106.7, 113.5, "y"); box(G("unit"), -17.05, -8.85, WK + 5.4, WK + 5.65, 106.55, 113.65);
  const posts = []; for (const u of [-18.5, -15.6, -12.7, -9.8, -7]) posts.push([u, WK, 104.6]); for (const v of [107.4, 110.2, 113]) posts.push([-18.5, WK, v]);
  inst("bollards", "bollard", part((T) => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, b = a + Math.PI / 4, p = (t, y) => [Math.cos(t) * 0.28, y, Math.sin(t) * 0.28]; quad(T, p(a, 0), p(b, 0), p(b, 3.4), p(a, 3.4), [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]); T.p.push(0, 3.4, 0, ...p(b, 3.4), ...p(a, 3.4)); T.u.push(0, 0, 0, 0, 0, 0); } }), posts);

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
  const tr = rng(77), trees = [46.3, 76.2, 100.7].map((v, i) => [111.9, WK - 0.15, v, i * 2.1, 0.92 + tr() * 0.2]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.65); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8], [-1, 0.4]]) beam(T, [0.15, 9, 0.1], [x, 18, z], 0.28); }), trees);
  inst("tree-crowns", "leaf", leaves(22, 7.4, 17.5, 2.7, 5), trees);
  const clump = leaves(1, 1.2, 0.8, 1.2, 3), sets = [[], []], br = rng(19);
  const sow = (a, b, c, d, y, step, k = 1) => { for (let u = a; u <= b + 0.01; u += step) for (let v = c; v <= d + 0.01; v += step) sets[br() < 0.6 ? 0 : 1].push([u + (br() - 0.5) * 0.6, y, v + (br() - 0.5) * 0.5, br() * 6, k * (0.75 + br() * 0.5)]); };
  for (const u of [5.4, 9.1, 12.8, 16.5, 20.2]) sow(u, u, -0.95, -0.95, WK + 0.3, 1, 0.95);                    // five shrubs in the bed, as on the plan
  for (const [u, y, v] of pots) { sow(u, u, v, v, y + 1.4, 1, 1); sow(u, u, v, v, y + 2.4, 1, 0.75); }
  sow(95.2, 98.6, 50, 112, DECK - 0.3, 2.6, 0.55); sow(68, 92, 47.6, 50.4, DECK - 0.3, 2.6, 0.55); sow(73.5, 92, 110, 112.6, DECK - 0.3, 2.6, 0.55);   // the roof's planted border
  sow(2.2, 3.8, 47, 106, F[2] + 0.2, 2.6, 0.5); sow(6, 22.6, 76.6, 78.6, F[2] + 0.2, 2.4, 0.5); sow(6, 22.6, 82, 84, F[2] + 0.2, 2.4, 0.5);             // the terraces' planted edges
  ["leaf", "leafB"].forEach((m, i) => inst("shrubs-" + m, m, clump, sets[i]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `2705-w-prindiville-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 7, homes: 50 };
  return group;
}
