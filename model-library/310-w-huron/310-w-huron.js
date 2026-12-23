/*
 * 310 W. Huron St, River North, Chicago: the 9-story apartment building at the north-west corner of Huron and Franklin Sts, for
 * Chicago Cityscape's Real-Time Development Map. This building and its own site only.
 *
 * City permit 101075524 (December 16, 2025): 9 stories, 149 homes (101 standard, 48 efficiencies), two shops. Architect Pappageorge
 * Haymes Partners, developers ZSD Corp. and Third Coast Real Estate. Drawn FINISHED, from the architect's set of June 30, 2025: site
 * plan, floor plans, four elevations and seven renderings. The set says "8 stories of residential + rooftop amenity"; the amenity
 * floor is the permit's 9th story.
 *
 * Local metres: x east, y up, z south; y = 0 is Level 1. The building is drawn in feet in its own frame: u east from its west face,
 * v south from its north face, h up; the frame is turned 1.0 degree, parallel to the lot's Huron St line.
 *
 *   MEASURED OR PRINTED
 *   - Place: Cook County's 2025 parcels (17-09-208-005 to -015), from the lot's south-east corner. The plans put the walls on the
 *     Huron and Franklin lot lines.
 *   - Printed on the site plan: the neighboring lot that is left out (64.5 by 80 ft, and the 4.5 by 35.5 ft notch beside it).
 *   SCALED (about 0.3 ft either way): the building, 230 by 76 ft, from the plans; every floor, window, pier, shopfront, balcony and the
 *     9th floor from the elevations (refs/facade.py, refs/facade.json): main parapet 95.6 ft, 9th-floor parapet 106.7 ft, elevator
 *     overrun 110.6 ft. No height could be read off the drawings: their figures are too small in the published copy.
 *   FROM THE RENDERINGS: colors, the ribs' pattern, wood ceilings, screens and planters, the deck, the "310" sign.
 *   ASSUMED: shades and lights behind the glass, small roof vents, plant species, lamp posts' exact places, the park's fence height.
 *   The alley wall's chevrons stand in for a mural the drawings call "exact artwork to be determined" (mural: false leaves it plain
 *   brick). The renderings' "L+L Cafe" sign is left out.
 *
 * Sources and notes: model-library/310-w-huron/310-w-huron.md
 *   One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px. Window bars and siding ribs are painted, so
 *   they blur with distance instead of shimmering.
 *
 *   import { buildHuron310, huron310Site } from "./310-w-huron.js";
 *   scene.add(buildHuron310({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_SE = [-87.6357921, 41.8948842], TURN = 0.998 * Math.PI / 180;     // the lot's south-east corner; its south line's turn
const SE = [230.3, 76];                                                    // that corner in building feet
export const HURON_310_CENTRE = [-87.6362186, 41.894983];                  // the middle of the building
export const HURON_310_BBOX = [-87.63708, 41.89479, -87.63569, 41.8952];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Building feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = (() => {
  const x = (LOT_SE[0] - HURON_310_CENTRE[0]) * KX(HURON_310_CENTRE[1]), z = (HURON_310_CENTRE[1] - LOT_SE[1]) * KY;
  const [a, b] = SE.map((f) => f * FT);
  return [x - (a * CT + b * ST), z - (-a * ST + b * CT)];
})();
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];

const NLOT = -23.2;                                                         // the alley line: the lot is 99.2 ft deep
const LOT = [[-5.3, NLOT], [230.3, NLOT], [230.3, 76], [-0.8, 76], [-0.8, 31.5], [-5.3, 31.5]];   // the building's lot, without the park and the strip behind the neighbor

// The building's lot, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function huron310Site(origin = HURON_310_CENTRE) {
  const cx = (HURON_310_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - HURON_310_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const huron310BuildingFootprints = huron310Site;                    // the name the Development Map's list uses

// ---- heights, feet above Level 1, scaled from the elevations
const F = [0, 0, 10, 22.9, 34.07, 45.24, 56.41, 67.58, 78.75, 91.1];        // F[n] is the nth floor; F[9] is also the main roof and deck
const PITCH = 11.17, SILL = 2.15, HEAD = 8.8;                               // typical floor; its windows' sill and head above it
const SOFFIT = 20.3, BELT = 67.2, PAR = 95.6, TOP = 106.7, OVER = 110.6;    // siding's bottom, the belt, main parapet, 9th floor's parapet, elevator overrun

// ---- windows: "from-to" in feet along the wall as seen from outside, left to right, then its lights: f fixed, o with an opening sash
const SW_A = "2.9-13.2off 15.8-22.7of 26.4-29.8f 31.9-38.8fo 42.9-49.9of 54.9-61.6fo 65.1-71.9of 76.2-82.9fo 86.8-89.9o 92.2-98.9fo";
const SW_B = "2.9-13.2off 15.8-22.7of 26.4-33.2of 35.6-38.6o 42.9-49.9of 54.9-61.6fo 65.1-71.9of 76.2-82.9fo 86.8-93.5of 95.8-98.9o";
const SE_A = "174.6-181.3fo 186.0-192.8of 195.7-198.9f 199.8-206.8of 211.3-218.2fo 220.3-227.2fo";
const SE_B = "174.6-181.3fo 186.0-192.8of 195.7-202.4of 203.6-206.8o 211.3-218.2fo 220.3-227.2fo";
const S_MID = { 8: "102.6-109.5ff 111.0-114.0o 116.9-123.8fo 127.1-130.2o 132.8-135.9o 138.2-141.4f 143.2-150.0of 153.1-159.8fo 162.1-168.8fo",
  7: "104.4-111.1fo 115.9-118.9o 121.4-124.4o 127.2-130.4o 132.3-135.5o 141.3-148.2fo 154.1-160.9of 163.5-166.4o",
  6: "103.0-106.2f 109.9-112.8o 117.5-124.2of 127.2-130.4o 132.3-135.8f 138.8-149.2ffo 152.2-155.5f 158.0-161.2o 162.1-168.8fo",
  5: "105.4-112.2of 116.2-119.1o 121.4-124.6f 127.5-134.3ff 141.3-144.8f 146.1-149.4o 152.7-159.4ff 164.8-167.8o",
  4: "102.6-108.8ff 110.2-113.4o 117.2-124.0fo 127.2-130.4f 132.8-135.9o 138.2-141.4f 143.1-149.8of 152.5-159.2of 162.8-169.8fo",
  3: "102.6-105.8f 107.1-113.8fo 118.2-125.1ff 126.9-130.0o 132.3-135.8f 138.6-141.7f 143.2-150.0of 154.5-161.3fo 163.7-167.0f" };
const N_ALL = "1.5-8.3of 11.3-14.4f 21.3-28.2of 31.3-34.8f 38.5-45.4ff 48.1-55.1fo 59.9-66.8ff 69.7-76.4of 83.2-89.9of 95.2-102.2ff 105.9-112.6of 140.1-143.3f 147.8-154.8of 158.7-165.4fo 168.8-175.8fo 199.8-203.2f 206.0-212.8of 216.8-227.0fff";
const N_DOORS = "118.8-125.6dd 130.5-137.4dd 179.8-186.6dd 189.4-196.4dd";   // the balconies' sliding doors
const W_ALL = "3.4-10.2fo 18.3-21.4f 24.8-31.6of 43.2-50.2fo 53.5-56.7f 63.8-70.3of", E_ALL = "2.6-9.3fo 15.8-19.0f 26.2-33.0fo 41.2-48.0fo 55.8-59.0f 65.4-72.2fo";
const wins = (s) => s.split(" ").filter(Boolean).map((w) => { const m = /^([\d.]+)-([\d.]+)(\w+)$/.exec(w); return [+m[1], +m[2], m[3]]; });

// The 9th floor's roof outline, clockwise from above starting at the north-west corner of the fitness room's block
const PENT = [[116.1, 0], [193.9, 0], [193.9, 59.5], [172.2, 59.5], [172.2, 74.9], [114.2, 74.9], [114.2, 59.5], [58.2, 59.5], [58.2, 39.6], [68.2, 39.6], [68.2, 31.6], [116.1, 31.6]];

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

export function buildHuron310({ THREE, origin = HURON_310_CENTRE, parking = true, mural = true } = {}) {   // parking: the 21 spaces on the alley, which the map leaves out
  const group = new THREE.Group();
  group.name = "310-w-huron";
  group.position.set((HURON_310_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - HURON_310_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "310-w-huron-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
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
  const ribTex = (hex, seed) => canvasTex(1024, 512, (g) => {                 // box ribs at random spacing; another pattern in the band between windows
    const r = rng(seed), y = (h) => 512 * (1 - h / PITCH), band = (y0, y1) => {
      g.fillStyle = shade(hex, 1); g.fillRect(0, y0, 1024, y1 - y0);
      for (let x = 0; x < 1016;) { const w = 9 + r() * 10; g.fillStyle = shade(hex, 1.65); g.fillRect(x, y0, w, y1 - y0); g.fillStyle = shade(hex, 0.28); g.fillRect(x + w, y0, 6 + r() * 5, y1 - y0); x += w + 12 + (r() < 0.45 ? 4 : 26 + r() * 40); }
      g.fillStyle = shade(hex, 0.42); g.fillRect(0, y1 - 5, 1024, 5); };
    band(0, y(HEAD)); band(y(HEAD), y(SILL)); band(y(SILL), 512);
  }, 18, PITCH, F[3]);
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
  const signTex = canvasTex(256, 128, (g) => { g.clearRect(0, 0, 256, 128); g.fillStyle = "#c9cacb"; g.font = "400 124px 'Helvetica Neue', Helvetica, Arial, sans-serif"; g.textBaseline = "middle"; g.textAlign = "center"; g.fillText("310", 128, 70, 240); });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 }, thin = { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.7 };
  mat("glass", 0x8c9cab, glassTex, { roughness: 0.5, metalness: 0.05, ...(glassTex ? { emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.2 } : {}) });
  mat("shop", 0x6b6b6a, shopTex, { roughness: 0.5, metalness: 0.05, ...(shopTex ? { emissive: 0xffffff, emissiveMap: shopTex, emissiveIntensity: 0.3 } : {}) });
  mat("seam", 0x504f4f, seamTex(0x504f4f, 5), metal);                         // standing seam: the ends' top floors, the back
  mat("seam-mid", 0x484a4e, seamTex(0x484a4e, 6), metal);                     // the middle bay's, a cooler black
  mat("rib", 0x515050, ribTex(0x515050, 7), metal);                           // box rib, floors 3 to 6 of the ends
  mat("trim", 0x2f3033, null, metal);                                         // frames, copings, beams, balconies
  mat("brick", 0x74675e, brickTex(0x74675e, 3, 0.42)); mat("brick-black", 0x46454a, brickTex(0x46454a, 4, 0.16));
  mat("louver", 0x26272a, louverTex, metal); mat("wood", 0xa87343, woodTex, woodTex ? { emissive: 0xffffff, emissiveMap: woodTex, emissiveIntensity: 0.28 } : {}); mat("stone", 0x9c9a94, speckle(0x9c9a94, 6, false, 5));
  mat("roof", 0xd9d6cf, speckle(0xd9d6cf, 4, false, 10)); mat("membrane", 0xe4e1da); mat("paver", 0x8f9092, speckle(0x8f9092, 9, true, 2));
  mat("screen", 0x2a2b2d, barsTex(4, 4), { ...thin, ...(hasDom ? {} : { opacity: 0.4 }) }); mat("rail", 0x2a2b2d, barsTex(12, 0), { ...thin, ...(hasDom ? {} : { opacity: 0.4 }) });
  mat("sign", 0xc9cacb, signTex, { transparent: true, alphaTest: 0.4 });
  mat("mural-tan", 0xb0916c, brickTex(0xb0916c, 11, 0.12)); mat("mural-gold", 0xc48234, brickTex(0xc48234, 12, 0.12));
  mat("walk", 0xc2beb3, speckle(0xc2beb3, 7, true, 5)); mat("curb", 0xaaa69c); mat("gravel", 0xb9a585, speckle(0xb9a585, 15, false, 4)); mat("lawn", 0x7c9a55, speckle(0x7c9a55, 16, false, 6)); mat("soil", 0x54483a);
  mat("unit", 0x8f9494, null, metal); mat("boulder", 0x9b9a96); mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.7 });
  mat("cushion", 0xdedad2); mat("canvas", 0xb98148); mat("ember", 0x3a3533); mat("bark", 0x5d4c3c);
  const leafy = { roughness: 1 };
  mat("leaf", 0x61823c, leafTex(0x61823c, 31), leafy); mat("leafB", 0x7b8f46, leafTex(0x7b8f46, 32), leafy); mat("bloom", 0xa07a3e, leafTex(0xa07a3e, 33), leafy);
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
    im.name = "310-w-huron-" + name; body.add(im); tris += T.p.length / 9 * places.length;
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
  // Floors `list` of a stretch of wall, one window row each: row(n) gives its windows
  const rows = (f, m, s0, s1, list, y0, y1, o, row, tall = () => "") => {
    list.forEach((n, i) => {
      const lo = i ? F[n] : y0, hi = i < list.length - 1 ? F[list[i + 1]] : y1, ws = wins(row(n)).filter((w) => w[0] > s0 && w[1] < s1), ds = wins(tall(n)).filter((w) => w[0] > s0 && w[1] < s1);
      wall(f, m, s0, s1, lo, hi, o, [...ws.map((w) => [w[0], w[1], F[n] + SILL, F[n] + HEAD]), ...ds.map((w) => [w[0], w[1], F[n] + 0.3, F[n] + HEAD])]);
      for (const w of ws) lights(f, w, F[n] + SILL, F[n] + HEAD, o);
      for (const w of ds) lights(f, w, F[n] + 0.3, F[n] + HEAD, o);
    });
  };
  const coping = (f, s0, s1, y, o = 0) => f.bar(G("trim"), s0, s1, y - 0.75, y, o - 1, o + 0.3);
  const belt = (f, s0, s1, o = 0) => f.bar(G("trim"), s0, s1, BELT - 0.3, BELT + 0.3, o - 0.1, o + 0.32);

  const W = 230.2, D = 75.8, MID = 74.9, NB = 0.7;                             // the building's size; the middle bays' set-back faces, south and north
  const S = frame([0, D], [W, D]), N = frame([W, 0], [0, 0]), We = frame([0, 0], [0, D]), Ea = frame([W, D], [W, 0]);
  const U0 = 101, U1 = 172.2, low = [3, 4, 5, 6], high = [7, 8];                // the south middle bay's ends
  const n0 = W - 193.9, n1 = W - 151.2;                                        // the north one's, as seen from the alley

  // South: box rib below the belt and standing seam above at the two ends, the middle bay all standing seam up to the 9th floor's parapet
  const swRow = (n) => (n === 5 || n === 6 ? SW_B : SW_A), seRow = (n) => (n === 5 || n === 6 ? SE_B : SE_A);
  for (const [a, b, row] of [[0, U0, swRow], [U1, W, seRow]]) { rows(S, "rib", a, b, low, SOFFIT, BELT, 0, row); rows(S, "seam", a, b, high, BELT, PAR - 0.75, 0, row); belt(S, a + 0.03, b - 0.03); coping(S, a + 0.03, b - 0.03, PAR); }
  const Mf = frame([0, MID], [W, MID]), open9 = [102.9, 112.5, F[9] + 0.3, 101.6];
  rows(Mf, "seam-mid", U0, U1, [3, 4, 5, 6, 7, 8], SOFFIT, F[9], 0, (n) => S_MID[n]);
  const nine = [[115.8, 135.4, 5], [138, 149.5, 3], [151.6, 158.8, 2], [161, 168.6, 2]];
  wall(Mf, "seam-mid", U0, U1, F[9], TOP - 0.75, 0, [open9, ...nine.map(([a, b]) => [a, b, 91.5, 101.6])], 0.9);
  for (const [a, b, n] of nine) lights(Mf, [a, b, "f".repeat(n)], 91.5, 101.6, 0);
  coping(Mf, U0 + 0.03, U1 - 0.03, TOP);
  for (const [u, o] of [[U0, -1], [U1, 1]]) quad(G("seam-mid"), [u, SOFFIT, MID], [u, SOFFIT, D], [u, PAR, D], [u, PAR, MID], [-o, 0, 0]);   // the set-back's two sides
  // the small terrace behind the open frame: the frame's back and west end, the beam back to the co-working room, a railing
  const back = frame([114.2, MID - 1], [U0, MID - 1]);
  wall(back, "seam-mid", 0, 13.2, F[9], TOP - 0.75, 0, [[114.2 - open9[1], 114.2 - open9[0], open9[2], open9[3]]], 0);
  box(G("seam-mid"), U0, U0 + 1, PAR - 1, TOP - 0.75, MID - 1, MID, "XZz"); box(G("trim"), U0, U0 + 1, 104.8, TOP - 0.02, 59.5, MID - 1.02, "z");
  Mf.flat(G("rail"), open9[0], open9[1], open9[2], 95, -0.5); Mf.bar(G("trim"), open9[0], open9[1], 95, 95.2, -0.6, -0.4);

  // East: like the south's ends
  rows(Ea, "rib", 0, D, low, SOFFIT, BELT, 0, () => E_ALL); rows(Ea, "seam", 0, D, high, BELT, PAR - 0.75, 0, () => E_ALL); belt(Ea, -0.3, D + 0.3); coping(Ea, -0.3, D + 0.3, PAR);
  // West: standing seam, with the box rib turning the corner from Huron St
  rows(We, "seam", 0, 50.6, [3, 4, 5, 6, 7, 8], SOFFIT, PAR - 0.75, 0, () => W_ALL); rows(We, "rib", 50.6, D, low, SOFFIT, BELT, 0, () => W_ALL); rows(We, "seam", 50.6, D, high, BELT, PAR - 0.75, 0, () => W_ALL);
  belt(We, 50.4, D + 0.3); coping(We, -0.3, D + 0.3, PAR);
  // North: box rib at the Franklin St end, the set-back bay, then standing seam and the balconies
  rows(N, "rib", 0, n0, low, SOFFIT, BELT, 0, () => N_ALL); rows(N, "seam", 0, n0, high, BELT, PAR - 0.75, 0, () => N_ALL); belt(N, 0.03, n0 - 0.03); coping(N, 0.03, n0 - 0.03, PAR);
  const Nm = frame([W, NB], [0, NB]), fit = [[38.8, 56.2, 4], [58.8, 76.3, 4]];
  rows(Nm, "seam-mid", n0, n1, [3, 4, 5, 6, 7, 8], SOFFIT, F[9], 0, () => N_ALL);
  wall(Nm, "seam-mid", n0, n1, F[9], TOP - 0.75, 0, fit.map(([a, b]) => [a, b, 91.5, 101.5])); for (const [a, b, n] of fit) lights(Nm, [a, b, "f".repeat(n)], 91.5, 101.5, 0);
  for (const [u, o] of [[W - n0, -1], [W - n1, 1]]) quad(G("seam-mid"), [u, 0, NB], [u, 0, 0], [u, o > 0 ? TOP : PAR, 0], [u, o > 0 ? TOP : PAR, NB], [o, 0, 0]);
  rows(N, "seam", n1, W, [3, 4, 5, 6, 7, 8], SOFFIT, F[9], 0, () => N_ALL, () => N_DOORS);
  wall(N, "seam", n1, W - 116.1, F[9], TOP - 0.75); wall(N, "seam", W - 116.1, W, F[9], PAR - 0.75); coping(Nm, n0 + 0.03, n1 - 0.03, TOP); coping(N, n1 + 0.03, W - 116.13, TOP); coping(N, W - 116.07, W - 0.03, PAR);

  // ---------------------------------------------------------------- the 9th floor, its roof, the main roof
  const inn = inset(PENT, 1);
  plate("roof", inn, 104.6); ringWall("membrane", inn, 104.6, TOP - 0.75, -1); plate("trim", PENT, TOP - 0.03, { holes: [inn] });
  // its free-standing walls: [from, to, windows [s0, s1, y0, y1, lights]], left to right from outside
  for (const [a, b, ws] of [
    [[193.9, 35.1], [193.9, 0.7], [[4, 11.6, 93, 101.5, "fff"], [17.7, 30.2, 93, 101.5, "ffff"]]],           // the fitness room, east
    [[172.2, MID], [172.2, 59.5], [[3.4, 10.9, 91.5, 101.2, "fff"], [11.5, 14.2, 91.5, 99.5, "f"]]],        // the lounge, east
    [[114.2, 59.5], [114.2, MID - 1], [[0.6, 3.8, 91.5, 99.5, "f"], [5.3, 12.8, 91.5, 101.2, "fff"]]],      // the lounge, west
    [[58.2, 59.5], [114.2, 59.5], [[13.2, 16.5, 92.5, 101.5, "f"], [19.4, 22.6, 92.5, 101.5, "f"], [27.1, 38.4, 92.5, 101.5, "fff"], [51.6, 54.8, 91.5, 99.5, "f"]]],   // co-working and the west stair, south
    [[58.2, 39.6], [58.2, 59.5], []], [[68.2, 39.6], [58.2, 39.6], []], [[68.2, 31.6], [68.2, 39.6], []], [[116.1, 31.6], [68.2, 31.6], []],
    [[116.1, 0], [116.1, 31.6], [[11.5, 14.8, 91.5, 98.5, "f"]]],                                            // the boiler room
  ]) {
    const f = frame(a, b);
    wall(f, "seam", 0, f.L, F[9], TOP - 0.75, 0, ws.map((w) => w.slice(0, 4))); for (const w of ws) lights(f, [w[0], w[1], w[4]], w[2], w[3], 0); f.bar(G("trim"), -0.02, f.L + 0.02, TOP - 0.75, TOP - 0.04, 0, 0.25);
  }
  // the covered end of the deck: stair wall, glazed corridor end, wood ceiling, deep dark fascia
  const cov = frame([177.4, 59.5], [177.4, 35.1]); wall(cov, "seam", 0, cov.L, F[9], 102, 0, [[18.2, 22.5, 91.4, 99]]); lights(cov, [18.2, 22.5, "f"], 91.4, 99, 0);
  const cs = frame([172.2, 59.5], [177.4, 59.5]); wall(cs, "seam", 0, cs.L, F[9], 102);
  const cb = frame([177.4, 35.1], [193.9, 35.1]); wall(cb, "seam", 0, cb.L, F[9], 102, 0, [[3, 14, 91.6, 100.5]]); lights(cb, [3, 14, "fff"], 91.6, 100.5, 0);
  plate("wood", rect(177.4, 193.9, 35.1, 59.5), 102, { down: true });
  const ce = frame([193.9, 59.5], [193.9, 35.1]), cf = frame([172.2, 59.5], [193.9, 59.5]); ce.flat(G("trim"), 0, ce.L, 102, TOP - 0.02); cf.flat(G("trim"), 0, cf.L, 102, TOP - 0.02);
  for (const v of [36, 58.4]) box(G("trim"), 193.4, 194.3, F[9], 102, v, v + 0.9, "yY");
  box(G("seam-mid"), 115.8, 135.6, 104.6, OVER - 0.4, 23.9, 33.1, "yY"); box(G("trim"), 115.6, 135.8, OVER - 0.4, OVER, 23.7, 33.3);
  plate("roof", rect(1, W - 1, 1, D - 1), F[9]);
  // the parapets' inner faces
  for (const [a, b, c, d, n] of [[1, U0, D - 1, D - 1, [0, 0, -1]], [U1 + 0.3, W - 1, D - 1, D - 1, [0, 0, -1]], [1, 116.1, 1, 1, [0, 0, 1]], [193.9, W - 1, 1, 1, [0, 0, 1]], [1, 1, 1, D - 1, [1, 0, 0]], [W - 1, W - 1, 1, D - 1, [-1, 0, 0]]])
    quad(G("membrane"), [a, F[9], c], [b, F[9], d], [b, PAR - 0.75, d], [a, PAR - 0.75, c], n);
  // the deck: pavers, hedges in planters, sofas, loungers, tables, fire pits, from the 9th-floor plan
  const DK = F[9] + 0.35;
  for (const r of [rect(172.6, 229.1, 59.6, 74.7), rect(177.5, 229.1, 35.2, 59.6), rect(93.2, 114.1, 59.6, 73.8)]) plate("paver", r, DK, { t: 0.35 });
  const hedges = [[194.7, 229, 34.2, 35.9], [194.7, 196.3, 35.9, 59.5], [211.8, 213.4, 35.9, 47.2], [211.8, 229, 51.2, 52.9], [211.8, 213.4, 52.9, 60.2], [188.4, 190, 65.7, 74.6], [211.8, 213.4, 65.7, 74.6], [93, 94.8, 59.7, 73.7], [112.4, 114, 65.2, 73.7]];
  for (const [a, b, c, d] of hedges) { box(G("canvas"), a, b, DK, DK + 1.5, c, d, "yY"); plate("soil", rect(a, b, c, d), DK + 1.5); }
  const seat = part((T) => { box(T, -3.4, 3.4, 0.3, 1.4, -1.4, 1.4, "y"); box(T, -3.4, 3.4, 1.4, 2.5, -1.4, -0.7, "y"); for (const x of [-3.4, 2.8]) box(T, x, x + 0.6, 1.4, 2, -0.7, 1.4, "y"); });
  inst("sofas", "cushion", seat, [[190.8, DK, 53, -Math.PI / 2], [198.6, DK, 43, Math.PI / 2], [198.6, DK, 55, Math.PI / 2], [227.4, DK, 43, -Math.PI / 2], [185.3, DK, 71, -Math.PI / 2], [101, DK, 61.6, 0]]);
  const lounge = part((T) => { box(T, -1.1, 1.1, 0.7, 1.1, -3, 1.4, "y"); quad(T, [-1.1, 1.1, 1.4], [1.1, 1.1, 1.4], [1.1, 2.6, 3], [-1.1, 2.6, 3], [0, 0.7, -0.7]); quad(T, [-1.1, 1.1, 1.4], [1.1, 1.1, 1.4], [1.1, 2.6, 3], [-1.1, 2.6, 3], [0, -0.7, 0.7]); });
  inst("loungers", "canvas", lounge, [[193, DK, 69], [196, DK, 69], [201, DK, 69], [204, DK, 69], [208.5, DK, 69], [216, DK, 57], [219, DK, 57], [223, DK, 57], [226, DK, 57], [216, DK, 69], [219, DK, 69], [223, DK, 69], [226, DK, 69]]);
  const table = part((T) => { box(T, -1.6, 1.6, 2.3, 2.5, -2.6, 2.6); box(T, -0.3, 0.3, 0, 2.3, -0.3, 0.3, "yY"); }), chair = part((T) => { box(T, -0.8, 0.8, 0.4, 1.5, -0.8, 0.8, "y"); box(T, -0.8, 0.8, 1.5, 2.7, -0.8, -0.5, "y"); });
  const tables = [[188, DK, 42.3, Math.PI / 2], [206.8, DK, 44], [218.2, DK, 44], [106, DK, 70.5, Math.PI / 2]];
  inst("tables", "wood", table, tables);
  inst("chairs", "cushion", chair, tables.flatMap(([u, y, v, r = 0]) => [-1.4, 1.4].flatMap((a) => [-1, 1].map((s) => (r ? [u + a, y, v + s * 2.4, s > 0 ? Math.PI : 0] : [u + s * 2.4, y, v + a, s > 0 ? -Math.PI / 2 : Math.PI / 2])))));
  for (const [u, v] of [[188.4, 53], [202.4, 55.7], [179.9, 70]]) { box(G("ember"), u - 1.5, u + 1.5, DK, DK + 1.6, v - 1.5, v + 1.5, "y"); box(G("light"), u - 0.8, u + 0.8, DK + 1.6, DK + 1.75, v - 0.8, v + 0.8, "y"); }
  for (const [u, v] of [[208, 37], [217, 37], [97, 71.5]]) box(G("unit"), u - 1.7, u + 1.7, DK, DK + 3.4, v - 1, v + 1, "y");   // grills
  for (const [u, v, r] of [[20, 20, 0.8], [44, 52, 0.6], [80, 18, 0.8], [32, 60, 0.5], [205, 16, 0.6], [218, 22, 0.6]]) box(G("unit"), u - r, u + r, F[9], F[9] + 1.8, v - r, v + r, "y");   // vents (assumed)
  for (const [u, v] of [[150, 20], [172, 28], [90, 46], [150, 60]]) box(G("unit"), u - 0.8, u + 0.8, 104.6, 106.2, v - 0.8, v + 0.8, "y");

  // ---------------------------------------------------------------- the ground: Huron St
  // West end: five deep porches between brick piers, two floors high, under a wood ceiling
  const piers = [[0, 1.2], [25.2, 26.3], [41.1, 42.2], [58.2, 59.5], [67.1, 68.4], [84.5, 85.7], [100.2, 101.6]], PB = 64, pf = frame([0, PB], [W, PB]);
  for (const [a, b] of piers) box(G("brick"), a, b, 0, SOFFIT, PB, D - (a ? 0.05 : 0), "yYz");
  const two = [[6.4, 12.9, "of"], [16.9, 23.1, "fo"], [33.4, 39, "fo"], [43, 49.6, "fo"], [52.1, 55.1, "o"], [69, 75.5, "of"], [78.2, 81.1, "o"], [92.2, 97.8, "fo"]];
  const one = [[6, 9.2, "f"], [16.4, 23, "dd"], [28.5, 31.4, "f"], [33.3, 39.6, "dd"], [43.1, 46.3, "f"], [49.5, 55.8, "dd"], [69, 75.2, "dd"], [78, 81.1, "f"], [87.8, 90.9, "f"], [92.4, 98.6, "dd"]];
  const porchHoles = [...two.map(([a, b]) => [a, b, 11.2, 17.3]), ...one.map(([a, b, k]) => [a, b, k === "dd" ? 0.5 : 2.2, 7.6])];
  wall(pf, "brick", 1.2, 58.2, 0, SOFFIT, 0, porchHoles); wall(pf, "brick", 68.4, 100.2, 0, SOFFIT, 0, porchHoles);
  for (const w of two) lights(pf, w, 11.2, 17.3, 0); for (const w of one) lights(pf, w, w[2] === "dd" ? 0.5 : 2.2, 7.6, 0);
  plate("wood", rect(0, U0 + 0.4, PB, D), SOFFIT, { down: true });
  const bays = [[1.2, 25.2], [26.3, 41.1], [42.2, 58.2], [68.4, 84.5], [85.7, 100.2]];
  for (const [a, b] of bays) {
    plate("paver", rect(a, b, PB, D - 2.4), 0.45); box(G("stone"), a, b, 0, 2, D - 2.4, D - 0.25, "yxXY"); plate("soil", rect(a, b, D - 2.4, D - 0.25), 1.9);
    S.bar(G("trim"), a, b, 8.2, 9.5, -1.4, -0.4); S.flat(G("screen"), a, b, 2, 8.2, -0.9); S.bar(G("trim"), a, a + 0.18, 2, 8.2, -1, -0.8); S.bar(G("trim"), b - 0.18, b, 2, 8.2, -1, -0.8);
  }
  const sf = frame([0, 71.3], [W, 71.3]); wall(sf, "brick", 59.5, 67.1, 0, SOFFIT, 0, [[60.6, 63.6, 11.2, 17.3]]); lights(sf, [60.6, 63.6, "o"], 11.2, 17.3, 0); door(sf, 60.4, 64, 8, 0); S.bar(G("trim"), 59.5, 67.1, 9, 10.3, -4.4, -0.4);
  // Middle: brick walls slanting in to the entrance under a steel beam and a wood ceiling
  const low1 = 18.1; Mf.bar(G("trim"), U0 + 0.6, U1 + 0.4, low1, SOFFIT + 0.05, -1.2, 0.12); plate("wood", rect(U0 + 0.6, U1 + 0.4, 64, MID - 0.5), low1 + 0.3, { down: true });
  const slant = (a, b, m, ws = []) => { const f = frame(a, b); wall(f, m, 0, f.L, 0, low1 + 0.3, 0, ws, 0.5); f.bar(G("stone"), 0, f.L, 0, 0.9, 0, 0.12); return f; };
  const dl = frame([101.6, 69.3], [106.7, 69.3]); wall(dl, "brick-black", 0, dl.L, 0, low1 + 0.3); door(dl, 0.6, 4.2, 8, 0);
  quad(G("brick"), [106.7, 0, 69.3], [106.7, 0, 74.3], [106.7, low1 + 0.3, 74.3], [106.7, low1 + 0.3, 69.3], [-1, 0, 0]);
  const f1 = slant([106.7, 74.3], [117.1, 73.7], "brick"), gl = [4.8, 16.2, 0.9, 12.3], f2 = slant([117.1, 73.7], [139.5, 69.3], "brick", [gl]);
  for (const [y0, y1] of [[0.9, 7.9], [7.9, 12.3]]) shopLights(f2, gl[0], gl[1], y0, y1, 3, -0.45); f2.bar(G("trim"), gl[0], gl[1], 7.8, 8.05, -0.45, -0.3);
  f1.flat(G("sign"), 3.1, 7.9, 8.3, 10.7, 0.1, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  const en = frame([139.5, 68.3], [150.4, 68.3]); shopLights(en, 0, 10.9, 8.3, 14.4, 4, 0); shopLights(en, 0, 1.6, 0.4, 8.3, 1, 0); shopLights(en, 9.3, 10.9, 0.4, 8.3, 1, 0); en.flat(G("trim"), 0, 10.9, 14.4, low1 + 0.3); en.bar(G("trim"), 0, 10.9, 8.1, 8.5, 0, 0.25); door(en, 1.6, 9.3, 8.1, 0, 2, true);
  for (const [u, n, v] of [[139.5, 1, 69.3], [150.4, -1, 74]]) quad(G("brick"), [u, 0, 68.3], [u, 0, v], [u, low1 + 0.3, v], [u, low1 + 0.3, 68.3], [n, 0, 0]);
  slant([150.4, 74], [154.6, 74.6], "brick"); slant([154.6, 74.6], [167.3, 71.6], "brick");
  const dr = frame([167.3, 70.2], [172.4, 70.2]); wall(dr, "brick-black", 0, dr.L, 0, low1 + 0.3); door(dr, 0.7, 4.3, 8, 0); quad(G("brick"), [167.3, 0, 70.2], [167.3, 0, 71.6], [167.3, low1 + 0.3, 71.6], [167.3, low1 + 0.3, 70.2], [1, 0, 0]);
  box(G("trim"), 135.9, 137.5, 0.9, low1, 72.9, 74.5, "yY"); box(G("stone"), 135.6, 137.8, 0, 0.9, 72.6, 74.8, "y");

  // East end: shopfronts with louvers above, round the corner and a little way down the alley
  const shopfront = (f, s0, s1, bs) => {                                      // bs: [from, to, lights, door?]
    const T = "trim", o = -0.7; wall(f, T, s0, s1, 0, SOFFIT, 0, bs.flatMap(([a, b]) => [[a, b, 0.7, 12.4], [a, b, 14.8, 20]]), 0.7);
    for (const [a, b, n, dd] of bs) { f.flat(G("louver"), a, b, 14.8, 20, -0.5); shopLights(f, a, b, 0.7, 12.4, n, o); if (dd) { door(f, dd[0], dd[1], 8.4, o + 0.2, 1, true); f.bar(G(T), dd[0] - 0.7, dd[1] + 0.7, 8.4, 8.9, o, 0.5); } }
  };
  shopfront(S, U1 + 0.2, W, [[173.9, 191.8, 5], [194.4, 207.3, 4, [198.9, 203]], [210, 227.9, 5]]);
  shopfront(Ea, 0, D, [[1.7, 16.7, 4], [18.8, 33.5, 4], [35.7, 50.5, 4], [52.7, 73.4, 6, [63.2, 67.6]]]);
  shopfront(N, 0, 19.9, [[1.7, 16.3, 4]]);
  quad(G("trim"), [U1 + 0.2, 0, 70.2], [U1 + 0.2, 0, D], [U1 + 0.2, SOFFIT, D], [U1 + 0.2, SOFFIT, 70.2], [-1, 0, 0]);
  // The alley: black brick with the mural's place, service doors, the homes' patios behind a low wall
  wall(N, "brick-black", 19.9, n0, 0, SOFFIT); wall(Nm, "brick-black", n0, n1, 0, SOFFIT);
  const poly = (m, f, pts, o) => { const T = G(m); for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([a, b]) => new THREE.Vector2(a, b)), [])) { const q = t.map((i) => pts[i]), v = q.map(([s, y]) => f.at(s, y, o)), cr = cross(sub(v[1], v[0]), sub(v[2], v[0])), ord = cr[0] * f.n[0] + cr[2] * f.n[2] < 0 ? [0, 2, 1] : [0, 1, 2]; for (const i of ord) { T.p.push(...v[i]); T.u.push(...q[i]); } } };
  if (mural) {                                                                // the elevation's chevrons, cut where the wall steps back
    const H = 19.7, h = H / 2, chev = (a, w, tip) => [[a, 0], [a + w, 0], [a + w + tip, h], [a + w, H], [a, H], [a + tip, h]], tri = (a, tip) => [[a, 0], [a + tip, h], [a, H]];
    const clip = (P, k, right) => { const out = [], inn = (p) => (right ? p[0] >= k : p[0] <= k); P.forEach((p, i) => { const q = P[(i + 1) % P.length]; if (inn(p)) out.push(p); if (inn(p) !== inn(q)) { const t = (k - p[0]) / (q[0] - p[0]); out.push([k, p[1] + (q[1] - p[1]) * t]); } }); return out; };
    const put = (m, P, o) => { const L = clip(P, n0, false), R = clip(P, n0, true); if (L.length > 2 && L.some((p) => p[0] < n0 - 0.01)) poly(m, N, L, o); if (R.length > 2 && R.some((p) => p[0] > n0 + 0.01)) poly(m, Nm, R, o); };
    put("mural-tan", tri(19.95, 6.3), 0.06); put("mural-tan", chev(27, 6.4, 6.2), 0.06); put("mural-tan", chev(40.2, 3.8, 5.8), 0.06);
    put("mural-gold", tri(50.8, 6.2), 0.06); put("mural-gold", [[57.2, 0], [61.2, 7.2], [61.2, 1.5], [63.2, 5.4], [63.2, 1], [65.2, 4.6], [65.2, 1], [73, h], [65.2, H - 1], [65.2, H - 4.6], [63.2, H - 1], [63.2, H - 5.4], [61.2, H - 1.5], [61.2, H - 7.2], [57.2, H]], 0.06);
    put("mural-gold", [[73.8, 0], [78.9, 0], [78.9, 4.8]], 0.06); put("mural-gold", [[73.8, H], [78.9, H], [78.9, H - 4.8]], 0.06);
  }
  wall(N, "seam", n1, W, 0, SOFFIT, 0, [...wins("119.9-126.1of 131.8-138.1of 146-152.4of 158.4-164.4fo 167.5-173.6of 179.9-186.1fo 192.2-198.5of 205-211.3fo 212.4-215.4o 217-223.3of 225.4-228.4o").map((w) => [w[0], w[1], 11.3, 17.2]),
    ...wins("121.5-128fo 137.8-144.1of 154.4-160.7fo 162.6-165.3f 179.6-186.1of 188.7-195.2fo 205-207.7f 217-223.3of 225.2-228f").map((w) => [w[0], w[1], 2, 7.4]), ...wins("114.9-120.7dd 129.9-136.3dd 145.7-152.4dd 167.3-173.7dd 196.4-203dd 209.1-215.6dd").map((w) => [w[0], w[1], 0.5, 7.4])]);
  for (const w of wins("119.9-126.1of 131.8-138.1of 146-152.4of 158.4-164.4fo 167.5-173.6of 179.9-186.1fo 192.2-198.5of 205-211.3fo 212.4-215.4o 217-223.3of 225.4-228.4o")) lights(N, w, 11.3, 17.2, 0);
  for (const w of wins("121.5-128fo 137.8-144.1of 154.4-160.7fo 162.6-165.3f 179.6-186.1of 188.7-195.2fo 205-207.7f 217-223.3of 225.2-228f")) lights(N, w, 2, 7.4, 0, false);
  for (const w of wins("114.9-120.7dd 129.9-136.3dd 145.7-152.4dd 167.3-173.7dd 196.4-203dd 209.1-215.6dd")) lights(N, w, 0.5, 7.4, 0, false);
  door(N, 81.5, 88, 8, 0.1, 2, true); shopLights(N, 81.7, 87.8, 9, 13.4, 1, 0.1); door(N, 105.3, 111.5, 8, 0.1, 2);
  for (const f of [N, We]) f.bar(G("trim"), f === N ? n1 : 0, f === N ? W + 0.2 : D, SOFFIT - 0.25, SOFFIT + 0.25, -0.05, 0.25);
  N.bar(G("trim"), 19.9, n0 - 0.03, SOFFIT - 0.25, SOFFIT + 0.25, -0.05, 0.25);
  plate("paver", rect(0.1, 115.4, -4.9, 0), 0.45); box(G("stone"), 0, 115.6, 0, 3.8, -5.4, -4.9, "y"); box(G("stone"), 115.4, 115.9, 0, 3.8, -5.4, -0.02, "y"); box(G("stone"), -0.4, 0.1, 0, 3.8, -5.4, -0.02, "y");
  for (const u of [25, 41, 57, 73, 89, 104]) box(G("trim"), u - 0.1, u + 0.1, 0.45, 6, -4.9, -0.02, "y");                                     // between the patios
  // West: black painted masonry between box rib and brick, with two windows
  const ww = [[13.8, 19.8, 1.2, 7.4], [44.3, 50.7, 1.2, 7.4]]; wall(We, "rib", 0, 13.4, 0, SOFFIT); wall(We, "brick-black", 13.4, 63.9, 0, SOFFIT, 0, ww); wall(We, "brick", 63.9, D, 0, SOFFIT, 0.02);
  for (const w of ww) lights(We, [w[0], w[1], "fo"], w[2], w[3], 0);

  // The balconies: two stacks of pairs, floors 3 to 8, hung on steel posts down to the ground
  for (const [a, b] of [[31, 52.6], [90, 111.7]]) {
    const m = (a + b) / 2;
    for (const u of [a + 0.35, m, b - 0.35]) box(G("trim"), u - 0.35, u + 0.35, 0, F[8] + 3.6, -5.8, -5.1, "y");
    for (let n = 3; n <= 8; n++) {
      const y = F[n]; box(G("trim"), a, b, y - 0.95, y + 0.02, -5.75, -0.02); plate("paver", rect(a + 0.2, b - 0.2, -5.6, -0.1), y + 0.08);
      for (const [p, q] of [[[b, -5.5], [a, -5.5]], [[a, -5.5], [a, 0]], [[b, 0], [b, -5.5]]]) { const f = frame(p, q); f.flat(G("rail"), 0, f.L, y + 0.1, y + 3.4); f.bar(G("trim"), 0, f.L, y + 3.4, y + 3.6, -0.1, 0.1); }
      box(G("trim"), m - 0.08, m + 0.08, y + 0.1, y + 6, -5, -0.05, "y");
    }
  }

  // ---------------------------------------------------------------- the site
  const WK = 0.4, arc = (x, y, r, a0, a1, k = 7) => Array.from({ length: k }, (_, i) => { const a = (a0 + (a1 - a0) * i / (k - 1)) * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
  const CW = -107.3, CE = 245.9, CS = 92.2, CB = 99.3;                        // curb lines west, east, south, and at the Orleans St corner's bump-out
  // sidewalks on Orleans, Huron and Franklin Sts, with openings for the tree beds
  const walk = [...arc(CW + 7, NLOT + 7, 7, 180, 270), [-94.8, NLOT], [-94.8, 76], [230.3, 76], [230.3, NLOT], ...arc(CE - 8, NLOT + 8, 8, 270, 360), [CE, CS], [-76.5, CS], [-85, CB], ...arc(CW + 15, CB - 15, 15, 90, 180)];
  const street = [[-1, 85.7], [27.7, 85.7], [59.2, 85.7], [82.8, 85.7], [106.8, 85.7], [155.8, 85.7], [185, 85.7], [215, 85.7]], side = [[241, 5.6], [241, 28.4], [-103.4, 10.2], [-103.4, 34], [-103.4, 58]];
  const beds = [...street.map(([u, v]) => rect(u - 4.5, u + 4.5, v - 2.3, v + 3.2)), ...side.map(([u, v]) => rect(u - 2.2, u + 2.2, v - 4, v + 4))];
  plate("walk", walk, WK, { t: WK, edge: "curb", holes: beds.map((r) => [...r].reverse()) });
  for (const r of beds) { plate("lawn", r, WK - 0.12); ringWall("curb", r, WK - 0.2, WK, -1); }
  const inside = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
  // the pocket park: a gravel path winding between lawns, boulders, a bench, a low fence on Orleans St
  const pk = rect(-94.6, -70.1, NLOT + 0.1, 75.8), mid = (v) => { const t = [[NLOT, -89], [-16, -80], [-4, -78.5], [10, -80], [25, -84.5], [42, -83.5], [58, -79], [76, -76.5]]; let i = 1; while (i < t.length - 1 && v > t[i][0]) i++; const [[a, x], [b, y]] = [t[i - 1], t[i]], k = (v - a) / (b - a), s = k * k * (3 - 2 * k); return x + (y - x) * s; };
  const vs = Array.from({ length: 41 }, (_, i) => NLOT + 0.1 + i / 40 * (75.7 - NLOT)), half = (v) => 4.2 + 1.2 * Math.max(0, (v - 58) / 18), cl = (u) => Math.min(-70.2, Math.max(-94.5, u));
  const pathL = vs.map((v) => [cl(mid(v) - half(v)), v]), pathR = vs.map((v) => [cl(mid(v) + half(v)), v]);
  plate("lawn", [[-94.6, NLOT + 0.1], ...pathL, [-94.6, 75.8]], WK - 0.05); plate("lawn", [...pathR, [-70.1, 75.8], [-70.1, NLOT + 0.1]], WK - 0.05); plate("gravel", [...pathL, ...[...pathR].reverse()], WK - 0.12);
  ringWall("curb", pk, 0, WK);
  const boulder = part((T) => { const g = new THREE.IcosahedronGeometry(1, 1).attributes.position; for (let i = 0; i < g.count; i++) { const x = g.getX(i), y = g.getY(i), z = g.getZ(i), k = 1 + 0.14 * Math.sin(x * 4 + z * 3); T.p.push(x * 1.7 * k, (y + 0.55) * 1.1 * k, z * 1.35 * k); T.u.push(x, z); } });
  inst("boulders", "boulder", boulder, [[-73.4, WK - 0.2, -18.5, 0.3, 1], [-72.9, WK - 0.2, -15.4, 1.6, 0.8], [-75.6, WK - 0.2, -20.6, 2.6, 0.7], [-72.8, WK - 0.2, 12.5, 0.8, 1], [-72.6, WK - 0.2, 16, 2.1, 0.75], [-74.6, WK - 0.2, 35.6, 1.2, 0.9], [-72.6, WK - 0.2, 33, 0.2, 0.8]]);
  box(G("wood"), -76.2, -74.4, WK + 1.1, WK + 1.5, 21.5, 27.5); for (const v of [22.2, 26.2]) box(G("trim"), -76, -74.6, 0.3, WK + 1.1, v, v + 0.5, "yY");
  const fence = (a, b, y, h) => { const f = frame(a, b); f.flat(G("rail"), 0, f.L, y + 0.2, y + h); f.bar(G("trim"), 0, f.L, y + h, y + h + 0.15, -0.08, 0.08); f.bar(G("trim"), 0, f.L, y + 0.15, y + 0.3, -0.08, 0.08); const n = Math.max(1, Math.round(f.L / 8)); for (let i = 0; i <= n; i++) f.bar(G("trim"), i * f.L / n - 0.12, i * f.L / n + 0.12, 0.2, y + h + 0.3, -0.12, 0.12); };
  fence([-94.2, -8], [-94.2, 62], WK, 3.4);
  // behind the building: the walk along the service doors, transformers, generator, two planted islands, lamps
  plate("walk", rect(115.9, 230.2, -6, 0), WK, { t: WK, edge: "curb" }); plate("walk", rect(126.5, 141, NLOT + 0.4, -6.02), WK, { t: WK, edge: "curb" }); plate("walk", rect(158, 168, NLOT + 0.4, -6.02), WK, { t: WK, edge: "curb" });
  for (const [a, b, c, d, h] of [[129.6, 136, -21.4, -13.4, 5.5], [129.6, 136, -11, -3, 5.5], [160.4, 165.4, -20.4, -9, 6.5]]) { box(G("stone"), a - 0.5, b + 0.5, WK, WK + 0.5, c - 0.5, d + 0.5, "y"); box(G("unit"), a, b, WK + 0.5, WK + h, c, d, "y"); box(G("trim"), a - 0.05, b + 0.05, WK + h, WK + h + 0.15, c - 0.05, d + 0.05, "y"); }
  const isles = [rect(102, 110, NLOT + 0.4, -6.1), rect(221.8, 230, NLOT + 0.4, -6.1)]; for (const r of isles) plate("lawn", r, WK, { t: WK, edge: "curb" });
  const e = isles[1]; fence([e[1][0] - 0.3, e[2][1]], [e[1][0] - 0.3, e[0][1] + 0.4], WK, 2); fence([e[1][0] - 0.3, e[0][1] + 0.4], [e[0][0] + 0.3, e[0][1] + 0.4], WK, 2);
  for (const [u, v] of [[219.5, -4.6], [170, -4.6], [112.6, -7]]) { box(G("trim"), u - 0.25, u + 0.25, 0, 13, v - 0.25, v + 0.25, "y"); box(G("light"), u - 0.28, u + 0.28, 7.5, 12.6, v - 0.28, v - 0.24, "Z"); }
  if (parking) {                                                              // 21 spaces off the alley, for places without the map's no-parking-lots rule
    for (const [a, b] of [[-17.5, 102], [110, 126.5], [141, 158], [168, 221.8]]) plate("asphalt", rect(a, b, NLOT + 0.1, -6.1), 0.1);
    for (const u of [...Array.from({ length: 14 }, (_, i) => -17 + i * 8.45), 118, 126, 146, 156.5, 186, 194.8, 203.7, 212.6]) plate("paint", rect(u, u + 0.33, NLOT + 1, -6.3), 0.14);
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
  const tr = rng(77), trees = [...street, ...side, [106, -14.5], [226.4, -18.2], [-90, -1.5], [-90.6, 13.3], [-90.4, 48.3], [-87.6, 65]].map(([u, v], i) => [u, WK - 0.15, v, i * 2.1, 0.82 + tr() * 0.26]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.65); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8], [-1, 0.4]]) beam(T, [0.15, 9, 0.1], [x, 18, z], 0.28); }), trees);
  inst("tree-crowns", "leaf", leaves(20, 7.6, 17.5, 2.7, 5), trees.filter((_, i) => i % 3 !== 1)); inst("tree-crowns-b", "leafB", leaves(20, 7.2, 18, 2.7, 9), trees.filter((_, i) => i % 3 === 1));
  const clump = leaves(1, 1.2, 0.8, 1.2, 3), sets = [[], [], []], br = rng(19);
  const sow = (a, b, c, d, y, step, mix, k = 1) => { for (let u = a; u <= b + 0.01; u += step) for (let v = c; v <= d + 0.01; v += step) sets[mix[Math.floor(br() * mix.length)]].push([u + (br() - 0.5) * 0.7, y, v + (br() - 0.5) * 0.5, br() * 6, k * (0.75 + br() * 0.5)]); };
  for (const [a, b] of bays) { sow(a + 1.1, b - 1.1, D - 1.35, D - 1.35, 2, 1.25, [0, 1, 1, 2], 0.95); sow(a + 1.4, b - 1.4, D - 1.5, D - 1.5, 3.2, 1.6, [1, 2, 2], 0.72); sow(a + 1.4, b - 1.4, D - 1.5, D - 1.5, 4.3, 2.7, [1, 2], 0.5); }                                          // the porches' planters
  for (const [a, b, c, d] of hedges) sow(a + 0.85, b - 0.8, c + 0.85, d - 0.8, DK + 1.4, 1.3, [0, 0, 1], 0.95);
  for (const [a, b, c, d] of [[-93.6, -91, 5, 11], [-93.6, -87.6, 51, 57], [-93.6, -87.6, 68.5, 74.5], [-93.4, -90.6, 19, 23]]) sow(a, b, c, d, WK, 1.9, [0, 2, 2, 1]);   // the park's flower beds
  sow(223, 229, -21.5, -7.5, WK, 2, [0, 1, 1]); sow(103.2, 109, -21.5, -17.5, WK, 2, [0, 1]);
  ["leaf", "leafB", "bloom"].forEach((m, i) => inst("shrubs-" + m, m, clump, sets[i]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `310-w-huron-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 9, homes: 149 };
  return group;
}
