/*
 * The National Hellenic Museum (333 S. Halsted St), 770 Lofts (775 W. Jackson Blvd) and the four old buildings at the north-east corner
 * of Jackson and Halsted, in Greektown, Chicago, on the west side of the Kennedy Expressway. For Chicago Cityscape's Real-Time
 * Development Map. These buildings and the sidewalks round them only: no parking lots, nothing past the lot lines on the east.
 *
 * The museum: RTKL and Demetrios Stavrianos, finished in 2011 (permit 100347518, June 4, 2010: a 4-story museum). 770 Lofts: an
 * industrial building of about 1910 with two white floors added on top, 8 floors. The corner: 231-233 and 235-239 S. Halsted, and
 * 760-766 W. Jackson with its rear building, all from the 1880s.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk. Drawn in feet in one frame: u east and v south from the north-west corner
 * of the lofts' lot, h up; the frame is turned 1.04 degrees, as the lots are.
 *
 *   MEASURED
 *   - Place: Cook County's 2025 parcels (17-16-110, -116 and -117); outlines from OpenStreetMap, checked on the 2022 LiDAR's roof edges
 *     and the County's 2025 aerial (refs/ortho.py).
 *   - Heights, 2022 LiDAR over ground at 593.6 ft: museum 46, 64 and 32 ft; lofts 87.5 ft to the terraces, 112 ft to the main roof, 114 to
 *     120 ft along the sloped roofs, 122 ft on the stair rooms; the corner 52, 56, 64 and 29.5 ft.
 *   - Roof layouts: the LiDAR and the 2025 aerial.
 *   SCALED FROM PHOTOS (refs/, and others kept private): floors, windows, balconies, the steel frame, stone courses, the museum's window
 *     openings and glass, the brick fronts.
 *   ASSUMED: the lofts' north and west windows and street doors, the museum's north side behind the parking court, 231-233's window
 *     sizes, the rear building's north side, planting, light aging.
 *
 * Sources: greektown-museum-and-lofts.md. Triangles and materials: see greektown-museum-and-lofts.json.
 *
 *   import { buildGreektownMuseumAndLofts } from "../model-library/greektown-museum-and-lofts/greektown-museum-and-lofts.js";
 *   scene.add(buildGreektownMuseumAndLofts({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_NW = [-87.6469274, 41.8778697], TURN = 1.0417 * Math.PI / 180;    // the lofts' lot, its north-west corner; the buildings' turn
export const GREEKTOWN_MUSEUM_AND_LOFTS_CENTRE = [-87.6468774, 41.8776234];
export const GREEKTOWN_MUSEUM_AND_LOFTS_BBOX = [-87.64718, 41.87672, -87.64659, 41.87849];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070, C0 = GREEKTOWN_MUSEUM_AND_LOFTS_CENTRE;

// Building feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = [(LOT_NW[0] - C0[0]) * KX(C0[1]), (C0[1] - LOT_NW[1]) * KY];
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];

// ---- plan outlines in building feet, clockwise from the north-west
const LOFTS = [[-1.2, 1.8], [75, 1.8], [75.6, 167.2], [-1.6, 167.2], [-1.6, 115.4], [8.6, 115.4], [8.6, 51.4], [-1.2, 51.4]];
const BOX = [[-49.4, 303.8], [10.3, 303.8], [10.3, 302.7], [83.1, 302.7], [25.7, 396.3], [-49.4, 396.3]];   // the museum's stone box
const WING = [[-39, 235.7], [10.3, 235.7], [10.3, 303.8], [-39, 303.8]];                                   // its glass wing
const HOTEL = [[-53.2, -65.2], [-53.2, -124.1], [-1, -124.1], [-1, -157], [35.3, -157], [35.3, -65.2]], ROW = [[-53.2, -124.1], [-53.2, -162.2], [-1, -162.2], [-1, -124.1]];
const J760 = [[35.3, -157], [79.1, -157], [79.1, -65.2], [35.3, -65.2]], REAR = [[50.2, -217.4], [88.7, -217.4], [89, -157.1], [50.2, -157.1]];
// The buildings this model replaces, as closed rings of local metres [x, z, ...] from `origin`
export function greektownMuseumAndLoftsSite(origin = C0) {
  const cx = (C0[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - C0[1]) * KY;
  const lofts = LOFTS.map(([u, v]) => [Math.max(u, -0.4), v]);               // stops at the lot line beside 301-315 S. Halsted, which stays
  const museum = [[-39, 235.7], [10.3, 235.7], [10.3, 302.7], [83.1, 302.7], [25.7, 396.3], [-49.4, 396.3], [-49.4, 303.8], [-39, 303.8]];
  const corner = [[-53.2, -162.2], [-1, -162.2], [-1, -157], [50.2, -157.1], [50.2, -217.4], [88.7, -217.4], [89, -157.1], [79.1, -157], [79.1, -65.2], [-53.2, -65.2]];
  return [lofts, museum, corner].map((r) => [...r, r[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; }));
}
export const greektownMuseumAndLoftsBuildingFootprints = greektownMuseumAndLoftsSite;   // the name the Development Map's list uses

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

export function buildGreektownMuseumAndLofts({ THREE, origin = C0 } = {}) {
  const group = new THREE.Group();
  group.name = "greektown-museum-and-lofts";
  group.position.set((C0[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - C0[1]) * KY);
  const body = new THREE.Group();
  body.name = "greektown-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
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
  const streaks = (g, r, n, W, H, rgb, a) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rgb},${(0.3 + r() * 0.7) * a})`; g.fillRect(r() * W, r() * H * 0.4, 2 + r() * 9, H * (0.15 + r() * 0.6)); } };
  // Brick: 24 courses over 8 ft by 16 ft long, each brick a little off the base color
  const brickTex = (hex, seed, vary, mortar, grime = 0.05) => canvasTex(1024, 512, (g) => {
    const r = rng(seed), ch = 512 / 24, bw = 1024 / 24; g.fillStyle = shade(hex, mortar); g.fillRect(0, 0, 1024, 512);
    for (let j = 0; j < 24; j++) for (let i = -1; i < 24; i++) { g.fillStyle = shade(hex, 1 - vary / 2 + r() * vary); g.fillRect(i * bw + (j % 2) * bw / 2, j * ch, bw - 2.5, ch - 2.5); }
    streaks(g, r, 22, 1024, 512, "60,52,44", grime);
  }, 16, 8);
  /*
   * Windows: N lights side by side in one picture, each with its own frame and bars painted in (thin modeled bars would shimmer on the
   * map). cols: lights across; rows: heights of the cross bars, from the bottom, 0 to 1.
   */
  const paneTex = ({ N = 8, cols = 1, rows = [], frame, bar, top, low, seed, shades = 0.35, edge = 1.6 }) => canvasTex(1024, 256, (g) => {
    const r = rng(seed), W = 1024 / N;
    for (let i = 0; i < N; i++) {
      const x = i * W, k = 0.85 + r() * 0.3, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, shade(top, k)); v.addColorStop(1, shade(low, k)); g.fillStyle = v; g.fillRect(x, 0, W, 256);
      const cw = W / cols;
      if (r() < shades) { const h = 40 + r() * 190; g.fillStyle = `rgba(226,226,220,${0.3 + r() * 0.3})`; if (r() < 0.5) g.fillRect(x, 0, W, h); else { g.fillRect(x, 0, cw * (0.3 + r() * 0.9), 256); g.fillRect(x + W - cw * 0.5, 0, cw * 0.5, 256); } }
      else if (r() < 0.4) { g.fillStyle = "rgba(16,20,28,.4)"; g.fillRect(x, 70 + r() * 60, W, 190); }
      g.fillStyle = "rgba(222,234,246,.15)"; g.beginPath(); g.moveTo(x + W * 0.25, 0); g.lineTo(x + W * 0.7, 0); g.lineTo(x + W * 0.2, 256); g.lineTo(x, 256); g.lineTo(x, 110); g.fill();
      g.fillStyle = frame; for (let c = 0; c <= cols; c++) { const w = c === 0 || c === cols ? bar * edge : bar; g.fillRect(Math.min(x + W - w, Math.max(x, x + c * cw - w / 2)), 0, w, 256); }
      for (const y of [0, ...rows, 1]) { const h = y === 0 || y === 1 ? bar * edge : bar; g.fillRect(x, Math.min(256 - h, Math.max(0, 256 * (1 - y) - h / 2)), W, h); }
    }
  });
  const W = {                                                                   // the window kinds: [material, lights in its picture]
    loft: paneTex({ N: 6, cols: 3, rows: [0.27, 0.72], frame: "#e4e4de", bar: 7, top: 0x7b8f98, low: 0x4f5e65, seed: 11 }),
    doors: paneTex({ N: 8, cols: 3, rows: [0.77], frame: "#e4e4de", bar: 7, top: 0x5f6c74, low: 0x2f363b, seed: 12, shades: 0.3 }),
    big: paneTex({ N: 4, cols: 5, rows: [0.62], frame: "#dfe2e2", bar: 6, top: 0x5c7378, low: 0x3f5257, seed: 13, shades: 0.2 }),
    sash: paneTex({ N: 12, cols: 1, rows: [0.5], frame: "#2f2c2a", bar: 8, top: 0x77828c, low: 0x3f474e, seed: 14 }),
    shop: paneTex({ N: 6, cols: 2, rows: [0.18, 0.76], frame: "#25272a", bar: 8, top: 0x6f7a82, low: 0x4c4a47, seed: 15, shades: 0.1 }),
    teal: paneTex({ N: 8, cols: 1, rows: [], frame: "#46524f", bar: 7, top: 0x9fcdc7, low: 0x6aaaa4, seed: 16, shades: 0.1 }),
    blue: paneTex({ N: 8, cols: 1, rows: [], frame: "#23282e", bar: 9, top: 0x7a9cc4, low: 0x3f5674, seed: 17, shades: 0.05 }),
    dim: paneTex({ N: 8, cols: 1, rows: [0.72], frame: "#262b2f", bar: 8, top: 0x54666e, low: 0x3a4446, seed: 18, shades: 0.12 })
  };
  const LIGHTS = { loft: 6, doors: 8, big: 4, sash: 12, shop: 6, teal: 8, blue: 8, dim: 8 };
  // Museum stone: running bond, 8 courses of 2.2 ft over 17.6 ft, slabs 6 ft long, streaks from the top
  const stoneTex = canvasTex(1024, 1024, (g) => {
    const r = rng(33), ch = 128, bw = 1024 / 4; g.fillStyle = shade(0xa8a5a0, 0.66); g.fillRect(0, 0, 1024, 1024);
    for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const x = i * bw + (j % 2) * bw / 2; g.fillStyle = shade(0xa8a5a0, 0.93 + r() * 0.14); g.fillRect(x, j * ch, bw - 4, ch - 4);
      for (let q = 0; q < 14; q++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,252,244" : "70,66,60"},.05)`; g.fillRect(x + r() * bw * 0.8, j * ch + r() * 110, 20 + r() * 50, 3 + r() * 14); } }
    streaks(g, r, 26, 1024, 1024, "66,62,56", 0.07);
  }, 24, 17.6, 15.3);
  const ribTex = canvasTex(64, 256, (g) => { const r = rng(5); for (let j = 0; j < 16; j++) { const k = 0.97 + r() * 0.06; g.fillStyle = shade(0x989ca0, k); g.fillRect(0, j * 16, 64, 11); g.fillStyle = shade(0x74787c, k); g.fillRect(0, j * 16 + 11, 64, 5); } }, 4, 8);
  const lapTex = canvasTex(256, 256, (g) => { const r = rng(6); g.fillStyle = "#e6e7e4"; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 8; j++) { g.fillStyle = `rgba(110,112,108,${0.02 + r() * 0.05})`; g.fillRect(0, j * 32, 256, 32); g.fillStyle = "#b9bbb8"; g.fillRect(0, j * 32, 256, 2); } }, 12, 8);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.78); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const louverTex = canvasTex(32, 128, (g) => { for (let j = 0; j < 8; j++) { g.fillStyle = "#7b7a76"; g.fillRect(0, j * 16, 32, 8); g.fillStyle = "#4c4b49"; g.fillRect(0, j * 16 + 8, 32, 8); } }, 1, 5);
  const deckTex = canvasTex(256, 256, (g) => { const r = rng(8); for (let i = 0; i < 8; i++) { g.fillStyle = shade(0x9b7f63, 0.88 + r() * 0.24); g.fillRect(0, i * 32, 256, 32); g.fillStyle = "rgba(60,46,32,.45)"; g.fillRect(0, i * 32, 256, 2); } }, 5, 5);
  const sedumTex = canvasTex(512, 512, (g) => {
    const r = rng(52); g.fillStyle = "#77724c"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2400; i++) { g.fillStyle = shade([0x7c7a4c, 0x6d7f42, 0x8a7a55, 0x5f7139, 0x7d6549][Math.floor(r() * 5)], 0.85 + r() * 0.3); g.beginPath(); g.ellipse(r() * 512, r() * 512, 3 + r() * 8, 2 + r() * 6, r() * 3, 0, 7); g.fill(); }
  }, 22, 22);
  const solarTex = canvasTex(256, 256, (g) => { g.fillStyle = "#dfe3e6"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#41618f"; g.fillRect(9, 9, 238, 238); g.strokeStyle = "rgba(190,206,226,.55)"; g.lineWidth = 2; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(i * 43, 9); g.lineTo(i * 43, 247); g.moveTo(9, i * 43); g.lineTo(247, i * 43); g.stroke(); } }, 4.5, 7);
  const railTex = canvasTex(128, 64, (g) => { g.clearRect(0, 0, 128, 64); g.fillStyle = "rgba(214,216,212,.12)"; g.fillRect(0, 0, 128, 64); g.fillStyle = "rgba(190,191,186,.9)"; for (let i = 0; i < 8; i++) g.fillRect(i * 16, 0, 4, 64); }, 2.4, 3.4);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.88, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 }, glow = (map, k) => (map ? { emissive: 0xffffff, emissiveMap: map, emissiveIntensity: k } : {});
  for (const [k, t] of Object.entries(W)) mat("win-" + k, { teal: 0x6fa8a2, blue: 0x5c7898 }[k] || 0x66757c, t, { roughness: 0.5, metalness: 0.05, ...glow(t, 0.16) });
  const T1 = brickTex(0xa9a292, 41, 0.07, 0.93), T2 = brickTex(0xa9563e, 42, 0.26, 0.86), T3 = brickTex(0xa9937a, 43, 0.34, 0.9, 0.08), T4 = brickTex(0xe0dcd2, 44, 0.07, 0.92), T5 = brickTex(0x8f4636, 45, 0.24, 0.84);
  mat("tan-brick", 0xa9a292, T1, glow(T1, 0.22)); mat("red-brick", 0xa9563e, T2, glow(T2, 0.14)); mat("dark-red-brick", 0x8f4636, T5, glow(T5, 0.1)); mat("common-brick", 0xa9937a, T3, glow(T3, 0.22)); mat("white-brick", 0xe0dcd2, T4);
  mat("stone", 0xa8a5a0, stoneTex, glow(stoneTex, 0.24)); mat("ribbed", 0x8c9094, ribTex, { ...metal, ...glow(ribTex, 0.24) }); mat("siding", 0xe6e7e4, lapTex, glow(lapTex, 0.12));
  mat("white", 0xeceeed, null, { emissive: 0xeceeed, emissiveIntensity: 0.12 }); mat("trim", 0xcfccc2); mat("sandstone", 0xc3ab8b); mat("hanger", 0x958f82); mat("slab", 0xa3a19a); mat("frame", 0x2e3236, null, metal); mat("louver", 0x6a6966, louverTex); mat("recess", 0x3d4144);
  mat("rail", 0xe2e4e2, railTex, { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.7, ...(hasDom ? {} : { opacity: 0.5 }) });
  mat("roof", 0xd4d3cd, speckle(0xd4d3cd, 4, false, 12)); mat("paver", 0xcfcbc1, speckle(0xcfcbc1, 9, true, 2.6)); mat("deck", 0x9b7f63, deckTex); mat("sedum", 0x77724c, sedumTex); mat("solar", 0x41618f, solarTex, { roughness: 0.55, ...glow(solarTex, 0.1) });
  mat("teal-panel", 0x2f5a60); mat("patch", 0xb09c84, null, { emissive: 0xb09c84, emissiveIntensity: 0.16 }); mat("rail-dark", 0x33363a, railTex, { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.7 }); if (railTex) M["rail-dark"].color.set(0x3a3d40);
  mat("unit", 0xa9adaf, null, metal); mat("walk", 0xc2beb3, speckle(0xc2beb3, 7, true, 5)); mat("curb", 0xaaa69c); mat("soil", 0x6a5a45); mat("awning", 0x2c4f7c); mat("bark", 0x5d4c3c);
  mat("leaf", 0x5f7f3c, leafTex(0x5f7f3c, 31), { roughness: 1 }); mat("leafB", 0x7b8f46, leafTex(0x7b8f46, 32), { roughness: 1 });

  // ---------------------------------------------------------------- drawing tools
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
    im.name = "greektown-" + name; body.add(im); tris += T.p.length / 9 * places.length;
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
  const inset = (r, k) => { const s = area(r) > 0 ? 1 : -1; return r.map((p, i) => {   // an outline moved in by k, any corner angle
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], e = unit([p[0] - a[0], p[1] - a[1], 0]), f = unit([b[0] - p[0], b[1] - p[1], 0]), c = 1 + e[0] * f[0] + e[1] * f[1];
    return [p[0] + k * s * (-e[1] - f[1]) / c, p[1] + k * s * (e[0] + f[0]) / c]; }); };
  // A flat roof behind a parapet: the coping, the parapet's inner face, the deck
  const parapet = (ring, deck, top, m, cope, w = 1) => { const q = inset(ring, w); plate(cope, ring, top, { holes: [q] }); ringWall(m, q, deck, top, -1); return q; };
  const gr = rng(101);
  const glass = (kind, f, s0, s1, y0, y1, o) => { const n = LIGHTS[kind], c = Math.floor(gr() * n); f.flat(G("win-" + kind), s0, s1, y0, y1, o, [[c / n, 0], [(c + 1) / n, 0], [(c + 1) / n, 1], [c / n, 1]]); };
  const strip = (kind, f, s0, s1, y0, y1, w, o) => { const n = Math.max(1, Math.round((s1 - s0) / w)), k = (s1 - s0) / n; for (let i = 0; i < n; i++) glass(kind, f, s0 + i * k, s0 + (i + 1) * k, y0, y1, o); };
  // A wall with real openings, [s0, s1, y0, y1, kind, options] each: the wall cut round them, their sides, the glass set back, a sill and a lintel
  const wall = (m, f, s0, s1, y0, y1, ops = [], { deep = 0.7, sill = "trim", lintel = null, o = 0 } = {}) => {
    const cuts = [...new Set([s0, s1, ...ops.flatMap((q) => [q[0], q[1]])])].filter((s) => s >= s0 && s <= s1).sort((a, b) => a - b);
    let run = null; const flush = () => { if (run) f.flat(G(m), run[0], run[1], y0, y1, o); run = null; };
    for (let i = 1; i < cuts.length; i++) {
      const a = cuts[i - 1], b = cuts[i], mid = (a + b) / 2, here = ops.filter((q) => q[0] < mid && q[1] > mid).sort((p, q) => p[2] - q[2]);
      if (!here.length) { run = run ? [run[0], b] : [a, b]; continue; }
      flush(); let y = y0; for (const q of here) { if (q[2] > y + 0.01) f.flat(G(m), a, b, y, q[2], o); y = q[3]; } if (y < y1 - 0.01) f.flat(G(m), a, b, y, y1, o);
    }
    flush();
    for (const [a, b, c, d, kind, opt = {}] of ops) {
      const D = o - (opt.deep ?? deep), T = G(m);
      quad(T, f.at(a, c, D), f.at(a, c, o), f.at(a, d, o), f.at(a, d, D), f.t); quad(T, f.at(b, c, D), f.at(b, c, o), f.at(b, d, o), f.at(b, d, D), f.m);
      quad(T, f.at(a, d, D), f.at(b, d, D), f.at(b, d, o), f.at(a, d, o), [0, -1, 0]); quad(T, f.at(a, c, D), f.at(b, c, D), f.at(b, c, o), f.at(a, c, o), [0, 1, 0]);
      if (kind) opt.w ? strip(kind, f, a, b, c, d, opt.w, D) : glass(kind, f, a, b, c, d, D);
      if (opt.arch) {                                                          // the brick corners that turn a square head into an arch
        const cx = (a + b) / 2, rx = (b - a) / 2, ry = opt.arch, pt = (t) => [cx - Math.cos(t) * rx, d - ry + Math.sin(t) * ry];
        for (let i = 0; i < 8; i++) { const p = pt(i * Math.PI / 8), q = pt((i + 1) * Math.PI / 8), k = i < 4 ? a : b, F = [f.at(k, d, o - 0.05), f.at(p[0], p[1], o - 0.05), f.at(q[0], q[1], o - 0.05)], c3 = cross(sub(F[1], F[0]), sub(F[2], F[0]));
          if (c3[0] * f.n[0] + c3[2] * f.n[2] < 0) F.reverse(); for (const v of F) { T.p.push(...v); T.u.push(v[0] * f.t[0] + v[2] * f.t[2], v[1]); }
          if (opt.hood) { const e = (u) => { const w = pt(u); return [cx + (w[0] - cx) * (1 + 0.6 / rx), d - ry + (w[1] - d + ry) * (1 + 0.6 / ry)]; }, P = e(i * Math.PI / 8), Q = e((i + 1) * Math.PI / 8), H = G(opt.hood), z = o + 0.3;
            quad(H, f.at(p[0], p[1], z), f.at(P[0], P[1], z), f.at(Q[0], Q[1], z), f.at(q[0], q[1], z), f.n); quad(H, f.at(P[0], P[1], o), f.at(Q[0], Q[1], o), f.at(Q[0], Q[1], z), f.at(P[0], P[1], z), unit([f.t[0] * (P[0] + Q[0] - 2 * cx), P[1] + Q[1] - 2 * (d - ry), f.t[2] * (P[0] + Q[0] - 2 * cx)])); } }
      }
      const S = opt.sill ?? sill, L = opt.lintel ?? lintel;
      if (S) f.bar(G(S), a - 0.35, b + 0.35, c - 0.55, c + 0.02, o, o + 0.3); if (L) f.bar(G(L), a - 0.45, b + 0.45, d - 0.02, d + 0.85, o, o + 0.16);
    }
  };
  // A guard rail along plan points: pickets, a top bar
  const guard = (P, y, h = 3.4) => { for (let i = 1; i < P.length; i++) { const f = frame(P[i - 1], P[i]); f.flat(G("rail"), 0, f.L, y, y + h, 0); f.bar(G("white"), 0, f.L, y + h, y + h + 0.18, -0.12, 0.12); } };
  // A sloping roof slab: plan corners a-b-c-d with a height each, t thick
  const slab = (m, P, t) => { const up = P.map((p) => [p[0], p[2], p[1]]), dn = P.map((p) => [p[0], p[2] - t, p[1]]), c = [0, 1].map((k) => P.reduce((s, p) => s + p[k], 0) / P.length); quad(G(m), ...up, [0, 1, 0]); quad(G("white"), ...dn, [0, -1, 0]);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, e = [P[j][0] - P[i][0], P[j][1] - P[i][1]], mx = [(P[i][0] + P[j][0]) / 2 - c[0], (P[i][1] + P[j][1]) / 2 - c[1]], s = e[1] * mx[0] - e[0] * mx[1] > 0 ? 1 : -1; quad(G("white"), dn[i], dn[j], up[j], up[i], unit([e[1] * s, 0, -e[0] * s])); } };
  const unitBox = (u, v, w, d, y, h, m = "unit") => box(G(m), u - w / 2, u + w / 2, y, y + h, v - d / 2, v + d / 2, "y");
  const fan = part((T) => { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, b = a + Math.PI / 5, p = (t, r, y) => [Math.cos(t) * r, y, Math.sin(t) * r]; quad(T, p(a, 1.5, 0), p(b, 1.5, 0), p(b, 1.5, 0.5), p(a, 1.5, 0.5), [Math.cos(a), 0, Math.sin(a)]); quad(T, p(a, 0.1, 0.4), p(b, 0.1, 0.4), p(b, 1.45, 0.4), p(a, 1.45, 0.4), [0, 1, 0]); } }), fans = [], small = [];

  // ================================================================ 770 LOFTS
  const FL = (k) => 7 + 13.6 * (k - 1), TAN = 88.6, TER = 87.4, F7 = 88.4, F8 = 100.4, MAIN = 112;   // floors 1-6 of the old building; its top; terraces; the added floors; the main roof
  const E = frame([75.6, 167.2], [75, 1.8]), Sf = frame([-1.6, 167.2], [75.6, 167.2]), N = frame([75, 1.8], [-1.2, 1.8]);
  const bay = (k) => 28 + 15.6 * k, balc = [], six = [1, 2, 3, 4, 5, 6];      // the middle of each east bay, in feet from the south corner
  // East: eight bays of doors and balconies over the parking lot, blank brick at both ends
  const eops = []; for (let k = 0; k < 8; k++) for (const n of six) eops.push([bay(k) - 3.9, bay(k) + 3.9, FL(n) + (n === 1 ? 0.1 : 0.3), FL(n) + 10.3, k === 3 && n === 1 ? "shop" : "doors", { sill: "", lintel: "white" }]);
  wall("tan-brick", E, 0, E.L, 0, TAN, eops, { deep: 1.1 });
  for (let k = 0; k < 8; k++) for (const n of six) if (n > 1 && !((k === 4 || k === 5) && n > 4)) balc.push([...E.at(bay(k), FL(n), 0), 0]);
  for (let k = 0; k <= 8; k++) for (const s of [bay(k) - 9.4]) box(G("trim"), E.at(s, 0, 0)[0], E.at(s, 0, 0)[0] + 0.35, TAN - 3.4, TAN - 2.2, E.at(s, 0, 0)[2] - 0.7, E.at(s, 0, 0)[2] + 0.7, "x");  // scuppers
  // South, on Gladys Ave: a narrow window, a balcony bay, three bays of loft windows between shallow piers
  const sops = []; for (const n of six) { if (n > 1) sops.push([3.4, 6.2, FL(n) + 2.6, FL(n) + 9.6, "sash"], [13, 24, FL(n) + 0.3, FL(n) + 10.3, "doors", { sill: "" }]); for (const s of [38.6, 54.1, 68.6]) if (n > 1) sops.push([s - 4.8, s + 4.8, FL(n) + 2.2, FL(n) + 10.8, "loft"]); }
  sops.push([10, 27, 0.6, 12.4, "shop", { sill: "", lintel: "white" }], [33, 48, 0.4, 13, "", { sill: "" }], [54, 72, 3, 13, "shop", { lintel: "white" }]);
  wall("tan-brick", Sf, 0, Sf.L, 0, TAN, sops, { deep: 1 }); Sf.flat(G("louver"), 33, 48, 0.4, 13, -1.02);
  for (const s of [31, 46.3, 61.4]) Sf.bar(G("tan-brick"), s - 1, s + 1, 14, TAN - 0.8, 0, 0.45);
  for (const n of [2, 3, 4, 5, 6]) balc.push([...Sf.at(18.5, FL(n), 0), -Math.PI / 2]);
  Sf.bar(G("awning"), 9, 28, 13, 13.7, 0, 4.5);
  // North, on Jackson: assumed, but for the balconies the LiDAR shows
  const nops = []; for (const n of six) for (const [s, kind] of [[8, "loft"], [23, "loft"], [41, "doors"], [57, "loft"], [70, "loft"]]) { if (n === 1) continue; nops.push(kind === "doors" ? [s - 5.5, s + 5.5, FL(n) + 0.3, FL(n) + 10.3, kind, { sill: "" }] : [s - 4.5, s + 4.5, FL(n) + 2.2, FL(n) + 10.8, kind]); }
  nops.push([3, 18, 2.4, 13, "shop"], [21, 33, 2.4, 13, "shop"], [36, 46, 0.4, 13, "shop", { sill: "", lintel: "white" }], [50, 62, 2.4, 13, "shop"], [65, 73, 2.4, 13, "shop"]);
  wall("tan-brick", N, 0, N.L, 0, TAN, nops, { deep: 1 }); N.bar(G("awning"), 35, 47, 13.4, 14, 0, 5);
  for (const n of [2, 3, 4, 5, 6]) balc.push([...N.at(41, FL(n), 0), Math.PI / 2]);
  // West: tight against the row on Halsted, with a light court behind it
  const W1 = frame([-1.2, 1.8], [-1.2, 51.4]), Wc = frame([8.6, 51.4], [8.6, 115.4]), W2 = frame([-1.6, 115.4], [-1.6, 167.2]), wins = (f, at, ns) => at.flatMap((s) => ns.map((n) => [s - 3, s + 3, FL(n) + 2.6, FL(n) + 9.8, "loft"]));
  wall("tan-brick", W1, 0, W1.L, 0, TAN, wins(W1, [14, 36], [6])); wall("tan-brick", Wc, 0, Wc.L, 0, TAN, wins(Wc, [9, 24, 40, 55], [2, 3, 4, 5, 6])); wall("tan-brick", W2, 0, W2.L, 0, TAN, wins(W2, [14, 38], [6]));
  const Cn = frame([-1.2, 51.4], [8.6, 51.4]), Cs = frame([8.6, 115.4], [-1.6, 115.4]);
  for (const f of [Cn, Cs]) { f.flat(G("tan-brick"), 0, f.L, 0, TAN); f.flat(G("siding"), 0, f.L, TAN, MAIN); }
  for (const f of [W1, Wc, W2]) { const n = Math.floor(f.L / 14), ops = []; for (let i = 0; i < n; i++) { const s = (i + 0.5) * f.L / n; for (const y of [F7, F8]) ops.push([s - 3.4, s + 3.4, y + 2.4, y + 9.4, "loft"]); } wall("siding", f, 0, f.L, TAN, MAIN, ops, { deep: 0.4, sill: "" }); f.bar(G("white"), -0.2, f.L + 0.2, MAIN - 1.2, MAIN + 0.3, -0.6, 0.7); }

  // The two white floors. Their plan steps back from the corners, where the old roof is a terrace
  const NT = 47, NV = 18, SV = 152, SW = 46;                                   // north terrace: u from 47, v to 18; south terrace: u from 46, v from 152
  const Nw = frame([NT, 1.8], [-1.2, 1.8]), Nt = frame([75, NV], [NT, NV]), Nte = frame([NT, NV], [NT, 1.8]), St = frame([SW, SV], [75.6, SV]), Ste = frame([SW, 167.2], [SW, SV]), Swt = frame([-1.6, 167.2], [SW, 167.2]);
  const two = (s0, s1, kind, a = 2.6, b = 11.3) => [[s0, s1, F7 + a, F7 + b, kind], [s0, s1, F8 + a, F8 + b, kind]], white = { deep: 0.35, sill: "" };
  wall("siding", Nw, 0, Nw.L, TAN, MAIN, [...two(6, 16, "loft"), ...two(9 + 10, 27, "doors", 0.4, 10.4), ...two(32, 44, "loft")], white); for (const y of [F7, F8]) balc.push([...Nw.at(23 - 10 + 0.2, y, 0), Math.PI / 2]);
  wall("siding", Nte, 0, Nte.L, TER, MAIN, two(3, 12, "loft"), white);
  wall("siding", Swt, 0, Swt.L, TAN, MAIN, [...two(3.6, 6.4, "sash"), ...two(13, 24, "doors", 0.4, 10.4), ...two(30, 44.4, "big")], white); for (const y of [F7, F8]) balc.push([...Swt.at(18.5, y, 0), -Math.PI / 2]);
  wall("siding", Ste, 0, Ste.L, TER, MAIN, two(2.6, 13, "loft"), white);
  // the long sloping roofs: high at the ends, low toward the middle, and one level piece over the braced balconies
  const vA = 84.6, vB = 53.4, hs = (v) => 119.4 - (SV - v) * (5.4 / (SV - vA)), hn = (v) => 119.6 - (v - NV) * (5.2 / (vB - NV)), LEVEL = 117.4, TH = 1.5;
  const Ea = (v0, v1, u = 75.95) => frame([u, v0], [u, v1]), slopeTop = (m, f, h0, h1, y) => { quad(G(m), f.at(0, y, 0), f.at(f.L, y, 0), f.at(f.L, h1, 0), f.at(0, h0, 0), f.n); };
  const EA = Ea(SV, vA), EC = Ea(vB, NV), EB = Ea(vA, vB, 74.8), YT = 112.3;
  wall("siding", EA, 0, EA.L, F7 - 1, YT, [0.9, 15.9, 30.9].flatMap((s) => two(s, s + 13.7, "big")).concat(two(49.6, 55.4, "loft")), white); slopeTop("siding", EA, hs(SV) - TH + 0.2, hs(vA) - TH + 0.2, YT);
  EA.bar(G("white"), 0, EA.L, F7 - 1.6, F7 - 0.6, -0.4, 0.25);
  const off = (k) => vB - (167.2 - bay(k));
  wall("siding", EC, 0, EC.L, F7 - 1, YT, [...two(off(6) - 2.9, off(6) + 2.9, "loft"), ...two(off(7) - 6.6, off(7) + 5.4, "big")], white); slopeTop("siding", EC, hn(vB) - TH + 0.2, hn(NV) - TH + 0.2, YT); EC.bar(G("white"), 0, EC.L, F7 - 1.6, F7 - 0.6, -0.4, 0.25);
  const mb = (k) => vA - (167.2 - bay(k)); wall("siding", EB, 0, EB.L, F7 - 1, LEVEL - TH + 0.1, [4, 5].flatMap((k) => two(mb(k) - 4, mb(k) + 4, "doors", 0.4, 10.4)), white);
  for (const [f, s, h] of [[EA, EA.L, hs(vA)], [EC, 0, hn(vB)]]) quad(G("siding"), f.at(s, F7 - 1, 0), f.at(s, F7 - 1, -1.2), f.at(s, h - TH + 0.1, -1.2), f.at(s, h - TH + 0.1, 0), s ? f.t : f.m);
  wall("siding", St, 0, St.L + 0.35, TER, YT, [[2, 11, F7 + 0.3, F7 + 9.8, "doors"], [14, 27.5, F7 + 0.3, F7 + 9.8, "big"], [3, 9, F8 + 2.6, F8 + 9.6, "loft"], [12, 28, F8 + 0.4, F8 + 10.6, "big"]], white); quad(G("siding"), St.at(0, YT), St.at(St.L + 0.35, YT), St.at(St.L + 0.35, hs(SV) - TH + 0.15), St.at(0, hs(SV) - TH + 0.15), St.n);
  wall("siding", Nt, 0, Nt.L, TER, YT, [...two(2, 12, "loft", 0.6, 10.2), ...two(15, 25, "loft")], white); quad(G("siding"), Nt.at(-1, YT), Nt.at(Nt.L, YT), Nt.at(Nt.L, hn(NV) - TH + 0.15), Nt.at(-1, hn(NV) - TH + 0.15), Nt.n);
  // roofs: slabs that run out over the walls
  slab("roof", [[63.4, vA, hs(vA)], [79.4, vA, hs(vA)], [79.4, 134, hs(134)], [63.4, 134, hs(134)]], TH); slab("roof", [[45, 134, hs(134)], [79.4, 134, hs(134)], [80, 157, hs(157)], [45, 157, hs(157)]], TH);
  slab("roof", [[62.8, vB - 1.5, LEVEL], [82, vB - 1.5, LEVEL], [82, vA + 1.5, LEVEL], [62.8, vA + 1.5, LEVEL]], TH);
  slab("roof", [[63.4, 38, hn(38)], [79.4, 38, hn(38)], [79.4, vB, hn(vB)], [63.4, vB, hn(vB)]], TH); slab("roof", [[45, 14.4, hn(14.4)], [80, 14.4, hn(14.4)], [79.4, 38, hn(38)], [45, 38, hn(38)]], TH);
  // the clerestory walls under their inner edges
  const Wi = (u, v0, v1, h0, h1) => quad(G("siding"), [u, MAIN, v0], [u, MAIN, v1], [u, h1 - 0.2, v1], [u, h0 - 0.2, v0], [-1, 0, 0]);
  Wi(64.6, vA + 1, 134, hs(vA), hs(134)); Wi(46.2, 134, SV, hs(134), hs(SV)); Wi(64, vB, vA, LEVEL, LEVEL); Wi(64.6, 38, vB, hn(38), hn(vB)); Wi(46.2, NV, 38, hn(NV), hn(38));
  quad(G("siding"), [46.2, MAIN, 135], [64.6, MAIN, 135], [64.6, hs(135) - 0.2, 135], [46.2, hs(135) - 0.2, 135], [0, 0, -1]); quad(G("siding"), [46.2, MAIN, 37], [64.6, MAIN, 37], [64.6, hn(37) - 0.2, 37], [46.2, hn(37) - 0.2, 37], [0, 0, 1]);
  quad(G("siding"), [46.2, MAIN - 1, SV], [SW, MAIN - 1, SV], [SW, hs(SV) - 0.4, SV], [46.2, hs(SV) - 0.4, SV], [0, 0, 1]);
  // the main roof and its white fascias
  const mainRoof = [[-1.2, 1.8], [NT, 1.8], [NT, NV + 0.6], [74, NV + 0.6], [74, SV - 0.6], [SW, SV - 0.6], [SW, 167.2], [-1.6, 167.2], [-1.6, 115.4], [8.6, 115.4], [8.6, 51.4], [-1.2, 51.4]]; plate("roof", mainRoof, MAIN);
  for (const [f, a, b] of [[Nw, -0.7, Nw.L + 0.7], [Nte, -1, Nte.L], [Swt, -0.7, Swt.L + 1.6], [Ste, 0, Ste.L]]) f.bar(G("white"), a, b, MAIN - 1.3, MAIN + 0.25, -0.5, 1.6);
  // terraces on the old roof: pavers, guard rails, a dark pergola, tables
  plate("paver", rect(NT, 74.9, 1.9, NV), TER); plate("paver", rect(SW, 75.5, SV, 167.1), TER);
  for (const [f, a, b] of [[N, 0, 75 - NT], [E, 0, 167.2 - SV - 0.3], [E, E.L - NV + 2.2, E.L], [Sf, SW + 1.6, Sf.L]]) f.bar(G("trim"), a, b, TAN + 0.02, TAN + 0.3, -0.8, 0.12);
  guard([[SW + 0.4, 166.7], [75.1, 166.7], [75.1, SV + 0.6]], TAN + 0.2, 3); guard([[74.6, NV - 0.5], [74.6, 2.3], [NT + 0.4, 2.3]], TAN + 0.2, 3);
  for (const [u, v] of [[52, 155], [52, 164.5], [66, 155], [66, 164.5]]) box(G("frame"), u - 0.25, u + 0.25, TER, 96.6, v - 0.25, v + 0.25, "yY"); for (const v of [155, 164.5]) box(G("frame"), 50.5, 67.5, 96.6, 97.2, v - 0.25, v + 0.25); for (let u = 51.5; u < 67; u += 2.1) box(G("frame"), u, u + 0.3, 97.2, 97.6, 153.6, 165.8);
  for (const [u, v] of [[56, 160], [62, 160], [58, 9], [67, 8]]) { box(G("deck"), u - 1.8, u + 1.8, TER + 2.2, TER + 2.5, v - 1.8, v + 1.8); box(G("frame"), u - 0.25, u + 0.25, TER, TER + 2.2, v - 0.25, v + 0.25, "yY"); }
  { const y = F8, P = St.at(21, y, 0); balc.push([P[0], y, P[2], -Math.PI / 2]); }
  // balconies: a thin slab, picket rails on three sides, a hanger from the wall to each front corner
  const HW = 6.6, DP = 5, floor = (T, hw) => { box(T, 0.02, DP, -0.7, 0, -hw, hw, "x"); box(T, DP - 0.2, DP, 3.35, 3.55, -hw, hw); for (const z of [-hw, hw - 0.2]) box(T, 0.02, DP - 0.2, 3.35, 3.55, z, z + 0.2, "xX"); for (const z of [-hw + 0.1, hw - 0.1]) box(T, DP - 0.2, DP, 0, 3.35, z - 0.1, z + 0.1, "yY"); };
  const pickets = (T, hw) => { quad(T, [DP - 0.1, 0, -hw], [DP - 0.1, 0, hw], [DP - 0.1, 3.4, hw], [DP - 0.1, 3.4, -hw], [1, 0, 0]); for (const z of [-hw + 0.1, hw - 0.1]) quad(T, [0.05, 0, z], [DP - 0.1, 0, z], [DP - 0.1, 3.4, z], [0.05, 3.4, z], [0, 0, 1]); };
  inst("balconies", "slab", part((T) => floor(T, HW)), balc); inst("balcony-hangers", "hanger", part((T) => { for (const z of [-HW + 0.15, HW - 0.15]) beam(T, [DP - 0.15, 3.5, z], [0, 10.6, z * 0.86], 0.13); }), balc); inst("balcony-rails", "rail", part((T) => pickets(T, HW)), balc);
  // the braced stack on bays 5 and 6: four long balconies in a white steel frame
  const stack = [FL(5), FL(6), F7, F8].map((y) => [...E.at((bay(4) + bay(5)) / 2, y, 0), 0]); inst("long-balconies", "slab", part((T) => floor(T, 14.6)), stack); inst("long-balcony-rails", "rail", part((T) => pickets(T, 14.6)), stack);
  const sx = E.at((bay(4) + bay(5)) / 2, 0, 0); for (const z of [-14.3, -11.6, -1.4, 1.4, 11.6, 14.3]) box(G("white"), sx[0] + DP + 0.02, sx[0] + DP + 0.5, FL(5) - 0.9, F8 + 3.7, sx[2] + z - 0.24, sx[2] + z + 0.24); for (const y of [FL(5), FL(6), F7, F8]) box(G("white"), sx[0] + DP + 0.04, sx[0] + DP + 0.42, y - 0.75, y - 0.2, sx[2] - 14.5, sx[2] + 14.5);
  // rooftop: stair and lift rooms, rows of condensers, a walkway
  for (const [a, b, c, d, y] of [[7.4, 16.4, 128, 151, 122.2], [17, 25, 109, 124, 122], [16.4, 26, 101.4, 108.9, 119.2], [20.6, 29, 27, 39, 120.6]]) { box(G("siding"), a, b, MAIN, y - 0.6, c, d, "yY"); box(G("white"), a - 0.4, b + 0.4, y - 0.6, y, c - 0.4, d + 0.4, "y"); plate("roof", rect(a, b, c, d), y + 0.02); }
  box(G("siding"), 16.5, 45, MAIN, 118.2, 142.6, 150.4, "yY"); plate("roof", rect(16.5, 45, 142.6, 150.4), 118.22, { t: 0.7, edge: "white" });
  for (let i = 0; i < 11; i++) for (let j = 0; j < 3; j++) { const u = [28.5, 33.5, 41][j], v = 48 + i * 6.8 + (j === 2 ? 2 : 0); if (v > 124 || (j === 2 && i % 4 === 3)) continue; unitBox(u, v, 2.8, 2.8, MAIN, 3); fans.push([u, MAIN + 3, v, 0, 0.8]); }
  for (let i = 0; i < 7; i++) for (const v of [22, 27]) { unitBox(6 + i * 2.2 + (i > 2 ? 22 : 0), v, 1.9, 2.8, MAIN, 3); fans.push([6 + i * 2.2 + (i > 2 ? 22 : 0), MAIN + 3, v, 0, 0.6]); }
  for (let i = 0; i < 10; i++) for (const v of [155.5, 160.5]) { unitBox(26 + i * 1.95, v, 1.6, 2.6, MAIN, 2.8); }
  for (const [u, v] of [[14.5, 31], [19, 118.5 - 30], [25, 133]]) { unitBox(u, v, 7, 8, MAIN, 4.4); for (const i of [-1.7, 1.7]) for (const j of [-1.9, 1.9]) fans.push([u + i, MAIN + 4.4, v + j]); }
  box(G("trim"), 48.2, 48.7, MAIN, MAIN + 0.9, 42, 133, "y"); for (const [u, v] of [[53, 60], [58, 80], [52, 100], [57, 118], [38, 132], [12, 46], [36, 10], [22, 9], [8, 160]]) small.push([u, MAIN, v]);

  // ================================================================ THE NATIONAL HELLENIC MUSEUM
  const SOF = 15.3, TOP = 47, RF = 46, WLO = 20.6, WHI = 41.6, LV = "louver";
  const Mw = frame(BOX[0], BOX[5]), Ms = frame(BOX[5], BOX[4]), Me = frame(BOX[4], BOX[3]), Mn = frame(BOX[3], BOX[2]), hole = (f, a, b) => { f.flat(G(LV), a, b, SOF, WLO, -0.3); };
  const tall = { deep: 0.5, sill: "" };
  // the stone box: windowless but for a tall window on each street, one more on the angled east wall, and three slots beside it
  wall("stone", Mw, 0, Mw.L, SOF, TOP, [[29, 43.6, SOF + 1.2, WLO - 0.3, "", { deep: 0.35 }], [29, 43.6, WLO, WHI, ""]], tall); Mw.flat(G(LV), 29, 43.6, SOF + 1.2, WLO - 0.3, -0.35);
  wall("stone", Ms, 0, Ms.L, SOF, TOP, [[3.6, 14.2, WLO, WHI, ""], [3.6, 14.2, WHI + 0.3, RF - 0.4, "", { deep: 0.35 }]], tall); Ms.flat(G(LV), 3.6, 14.2, WHI + 0.3, RF - 0.4, -0.35);
  const el = Me.L, big = [0.495 * el, 0.668 * el], slots = [[0.067, 0.197], [0.267, 0.397], [0.763, 0.89]].map((a) => a.map((k) => k * el));
  wall("stone", Me, 0, el, SOF, TOP, [[...big, SOF + 0.8, WLO - 0.3, "", { deep: 0.35 }], [...big, WLO, WHI, ""], ...slots.map((q) => [...q, 38.3, 42, ""])], tall); Me.flat(G(LV), ...big, SOF + 0.8, WLO - 0.3, -0.35);
  for (const q of slots) strip("teal", Me, q[0], q[1], 38.3, 42, 7.2, -0.5);
  for (const [f, a, b, kind] of [[Mw, 29, 43.6, "blue"], [Ms, 3.6, 14.2, "teal"], [Me, ...big, "teal"]]) for (let j = 0; j < 3; j++) { strip(kind, f, a, b, WLO + j * 7, WLO + (j + 1) * 7, 7.3, -0.5); }
  wall("ribbed", Mn, 0, Mn.L, 0, TOP, [[52, 62, 0.4, 11, ""], [20, 23.6, 0.4, 7.6, ""]], { deep: 0.4, sill: "" }); Mn.flat(G("louver"), 52, 62, 0.4, 11, -0.42); Mn.flat(G("frame"), 20, 23.6, 0.4, 7.6, -0.42); quad(G("stone"), [10.3, 30, 303.8], [10.3, 30, 302.7], [10.3, TOP, 302.7], [10.3, TOP, 303.8], [-1, 0, 0]);
  Mn.bar(G("trim"), 0, Mn.L, TOP - 0.5, TOP, 0, 0.12); frame([10.3, 303.8], [-49.4, 303.8]).flat(G("stone"), 0, 59.7, 15.3, TOP);
  // the glass ground floor under it, set back: south, east and west; the soffit over the setback
  const gS = 393.6, gW = -39, slope = (BOX[4][0] - BOX[3][0]) / (BOX[4][1] - BOX[3][1]), eIn = (v) => BOX[4][0] + (v - 396.3) * slope - 3;   // the east glass, 2.5 ft in
  const G1 = frame([gW, gS], [eIn(gS), gS]), G2 = frame([eIn(gS), gS], [eIn(304), 304]), G3 = frame([gW, 303.8], [gW, gS]);
  for (const [f, kind] of [[G1, "teal"], [G2, "dim"], [G3, "dim"]]) { strip(kind, f, 0, f.L, 0.9, 6.6, 5.2, 0); strip(kind, f, 0, f.L, 6.6, SOF, 5.2, 0); f.bar(G("frame"), 0, f.L, 6.45, 6.75, 0, 0.14); f.bar(G("frame"), 0, f.L, 0, 0.9, -0.1, 0.12); }
  plate("trim", BOX, SOF, { down: true }); quad(G("ribbed"), [eIn(304), 0, 304], [83.1, 0, 302.72], [83.1, SOF, 302.72], [eIn(304), SOF, 304], [0, 0, 1]);
  const pi = inset(BOX, 1.4); plate("trim", BOX, TOP, { holes: [pi] }); ringWall("trim", pi, RF, TOP, -1);
  // the roof: a paved terrace, planted strips, the solar canopy
  plate("sedum", pi, RF); const terr = [[-42, 335], [30, 335], [30, 357], [24, 357], [24, 386], [-42, 386]]; plate("paver", terr, RF + 0.35, { t: 0.35, edge: "trim" }); guard([[-41.6, 335.6], [-41.6, 385.6], [23.6, 385.6], [23.6, 356.6], [29.6, 356.6], [29.6, 335.6]], RF + 0.35);
  const cA = [-14.5, 337], cB = [21.5, 353.5], cy = (v) => 53.6 - (v - cA[1]) * 0.27; quad(G("solar"), [cA[0], cy(cA[1]), cA[1]], [cB[0], cy(cA[1]), cA[1]], [cB[0], cy(cB[1]), cB[1]], [cA[0], cy(cB[1]), cB[1]], [0, 1, 0], [[0, 14], [36, 14], [36, 0], [0, 0]]);
  quad(G("white"), [cA[0], cy(cA[1]) - 0.4, cA[1]], [cB[0], cy(cA[1]) - 0.4, cA[1]], [cB[0], cy(cB[1]) - 0.4, cB[1]], [cA[0], cy(cB[1]) - 0.4, cB[1]], [0, -1, 0]);
  for (const v of [cA[1], cB[1]]) box(G("white"), cA[0], cB[0], cy(v) - 0.4, cy(v) - 0.02, v - 0.15, v + 0.15); for (const u of [-13.8, -2, 9, 20.8]) for (const v of [cA[1] + 1, cB[1] - 1]) box(G("white"), u - 0.2, u + 0.2, RF + 0.35, cy(v) - 0.4, v - 0.2, v + 0.2, "yY");
  for (const u of [-38, -28, -18, -6, 6, 16]) { box(G("deck"), u - 2.6, u + 2.6, RF + 1.6, RF + 1.9, 371.5, 373); box(G("trim"), u - 2, u + 2, RF + 0.35, RF + 1.6, 371.8, 372.7, "yY"); }
  // the ribbed metal rooms on top: planted roof, a cooling yard open to the sky at the east end, a ladder
  const U0 = -24, U1 = 36, U2 = 60.6, V0 = 304.2, V1 = 330.4, UT = 64.6; box(G("ribbed"), U0, U1, RF, UT, V0, V1, "yYX"); const uq = parapet(rect(U0, U1, V0, V1), UT - 1, UT, "ribbed", "trim", 1.2); plate("sedum", uq, UT - 1);
  const yard = [[U1, V0], [U2, V0], [U2, V1], [U1, V1]], yq = inset(yard, 0.7); ringWall("ribbed", yard, RF, 62.4); ringWall("ribbed", yq, RF + 0.1, 62.4, -1); plate("trim", yard, 62.4, { holes: [yq] }); quad(G("ribbed"), [U1, 62.4, V0], [U1, 62.4, V1], [U1, UT, V1], [U1, UT, V0], [1, 0, 0]);
  plate("roof", yq, RF + 0.4); for (const v of [312, 322]) { unitBox(47.5, v, 13, 8, RF + 0.4, 11); for (const u of [43, 47.5, 52]) fans.push([u, RF + 11.4, v, 0, 1.35]); }
  { const f = frame([U2, V1], [U2, V0]); f.bar(G("louver"), 9, 17, 52, 60, 0, 0.12); }
  for (const u of [-21, -19.4]) box(G("unit"), u - 0.1, u + 0.1, RF, UT + 3, V1 + 0.5, V1 + 0.7); for (let y = RF + 1; y < UT + 2; y += 1.3) box(G("unit"), -21, -19.4, y, y + 0.12, V1 + 0.53, V1 + 0.67);
  small.push([68, RF, 310, 0, 1], [-34, RF, 316, 0, 0.8], [4, UT - 1, 312, 0, 1], [18, UT - 1, 324, 0, 1.2], [28, UT - 1, 318, 0, 1.4]);
  // the glass wing on Halsted: blue glass above, clear below, its south end dark metal; ribbed metal on the north and east, a planted roof
  const WT = 33.4, Gw = frame([-39, 235.7], [-39, 303.8]), Gn = frame([10.3, 235.7], [-39, 235.7]), Ge = frame([10.3, 302.7], [10.3, 235.7]), GB = Gn.L - 13;
  const cw = (f, a, b, w) => { for (const [y0, y1, k] of [[1.6, 9, "dim"], [9, 15.4, "dim"], [15.4, 24.4, "blue"], [24.4, 32.4, "blue"]]) { strip(k, f, a, b, y0, y1, w, 0); f.bar(G("frame"), a, b, y1 - 0.18, y1 + 0.18, 0, 0.22); } f.bar(G("frame"), a, b, 0, 1.6, -0.2, 0.06); f.bar(G("frame"), a, b, 32.4, WT - 0.12, -0.6, 0.25); };
  cw(Gw, 0, 57, 5.7); Gw.flat(G("frame"), 57, Gw.L, 15.4, WT, 0.02); strip("dim", Gw, 57, Gw.L, 1, 15.4, 5.7, 0); cw(Gn, GB, Gn.L, 6.5);
  Gn.flat(G("ribbed"), 0, GB, 0, WT); Ge.flat(G("ribbed"), 0, Ge.L, 0, WT); Gn.bar(G("frame"), 6, GB - 2.5, 5, 30.5, 0, 0.25); Gn.bar(G("teal-panel"), 6.6, GB - 3.1, 5.6, 29.9, 0.25, 0.32);
  Ge.bar(G("frame"), 28, 32, 0.3, 7.8, 0, 0.14); Ge.bar(G("louver"), 44, 56, 0.3, 11, 0, 0.14);
  const wq = parapet(WING, 32, WT, "trim", "trim", 1); plate("sedum", wq, 32); small.push([-20, 32, 262, 0, 0.7], [-20, 32, 281, 0, 0.7]);
  // its doors: a revolving door at the south end, two pairs of doors on Halsted; low stone walls in front of the glass
  Gw.bar(G("frame"), 57.6, 67.4, 0.44, 10.6, 0.1, 1.2); strip("dim", Gw, 58.4, 66.6, 0.6, 9.8, 4, 1.25); for (const s of [12, 34]) { Gw.bar(G("trim"), s - 3.2, s + 3.2, 0.42, 8.6, 0.05, 0.22); strip("dim", Gw, s - 2.9, s + 2.9, 0.8, 8.2, 2.9, 0.26); }
  for (const [a, b] of [[250.5, 263.5], [273.5, 290], [306, 336], [339, 366]]) box(G("stone"), -44.6, -43.2, 0.4, 3.4, a, b, "y"); box(G("stone"), -44.6, -30, 0.4, 2.2, 229.6, 231, "y"); box(G("stone"), -44.6, -43.2, 0.4, 2.2, 231, 240, "yz");

  // ================================================================ THE CORNER OF JACKSON AND HALSTED
  // 235-239 S. Halsted: red brick and sandstone, four floors on Halsted, a taller block of five on Jackson
  const HR = 55.6, HP = 57.6, TR = 63.4, TP = 65.4, hf = [17.2, 30.2, 43.2], Hw = frame([-53.2, -124.1], [-53.2, -65.2]), Hs = frame([-53.2, -65.2], [-6, -65.2]), Ht = frame([-6, -65.2], [35.3, -65.2]);
  const sashes = (list, ys, h, opt) => list.flatMap(([a, b]) => ys.map((y) => [a, b, y, y + h, "sash", opt])), pair = (c, w, g) => [[c - g / 2 - w, c - g / 2], [c + g / 2, c + g / 2 + w]], piers = (f, xs, y0, y1, m, w = 1.6, o = 0.4) => { for (const s of xs) f.bar(G(m), s - w / 2, s + w / 2, y0, y1, 0, o); };
  const st = { sill: "sandstone", lintel: "sandstone" };
  const shopRow = (f, a, b, n) => Array.from({ length: n }, (_, i) => { const w = (b - a) / n; return [a + i * w + 1.1, a + (i + 1) * w - 1.1, 1.2, 13, "shop", { sill: "", deep: 0.9 }]; });
  wall("red-brick", Hw, 0, Hw.L, 0, HP, [...shopRow(Hw, 0.6, 58.4, 5), ...sashes([[3, 6.6], ...pair(18, 3.4, 1.2), ...pair(30, 3.4, 1.2), ...pair(42, 3.4, 1.2), [51.6, 56]], hf, 8)], st);
  wall("red-brick", Hs, 0, Hs.L, 0, HP, [...shopRow(Hs, 0.6, 26, 2), [30, 34, 0.5, 10, "shop", { sill: "" }], ...shopRow(Hs, 36, 47, 1), ...sashes([3.8, 12, 20, 28, 36, 43.4].map((s) => [s - 1.7, s + 1.7]), hf, 8)], st);
  const tb = [6.2, 16, 25.8, 35.4]; wall("red-brick", Ht, 0, Ht.L, 0, TP, [...shopRow(Ht, 0.5, 40.8, 4), ...sashes(tb.map((s) => [s - 2.3, s + 2.3]), hf.map((y) => y - 0.6), 7.4), ...tb.map((s) => [s - 2.6, s + 2.6, 52.6, 60.8, "sash", { arch: 2.6, hood: "red-brick" }])], st);
  for (const f of [Hw, Hs]) { for (const y of hf) { f.bar(G("sandstone"), 0, f.L, y - 1.1, y - 0.56, 0, 0.18); f.bar(G("sandstone"), 0, f.L, y + 6, y + 6.7, 0, 0.08); } f.bar(G("sandstone"), 0, f.L, 14, 15.2, 0, 0.35); f.bar(G("red-brick"), 0, f.L, HP - 3.4, HP - 1, 0, 0.6); f.bar(G("red-brick"), -0.4, f.L, HP - 1, HP, -0.6, 0.95); for (let s = 0.6; s < f.L - 0.4; s += 1.6) f.bar(G("red-brick"), s, s + 0.8, HP - 4.3, HP - 3.4, 0, 0.45); }
  piers(Hw, [0.8, 12, 24, 36, 48, 58.1], 15.2, HP - 4.3, "red-brick"); piers(Ht, [0.9, 11.1, 20.9, 30.6, 40.4], 14, TP - 3, "red-brick", 1.7, 0.7);
  Ht.bar(G("sandstone"), 0, Ht.L, 14, 15.2, 0, 0.5); Ht.bar(G("red-brick"), 0, Ht.L, TP - 3, TP, -0.6, 0.95); for (const y of [...hf, 51.6]) Ht.bar(G("sandstone"), 0, Ht.L, y - 1.6, y - 1.16, 0, 0.3); for (let s = 0.6; s < 40.6; s += 1.6) Ht.bar(G("red-brick"), s, s + 0.8, TP - 3.9, TP - 3, 0, 0.8);
  // its brick back and sides, a light court on the east
  const COURT = [[20.1, -125.1], [35.3, -125.1], [35.3, -99.6], [20.1, -99.6]], tallRing = [[-6, -65.2], [-6, -124.1], [-1, -124.1], [-1, -157], [35.3, -157], [35.3, -125.1], [20.1, -125.1], [20.1, -99.6], [35.3, -99.6], [35.3, -65.2]];
  const face = (a, b, y0, y1, ops = [], m = "common-brick") => { const f = frame(a, b); wall(m, f, 0, f.L, y0, y1, ops, { deep: 0.5 }); };
  face([-6, -124.1], [-6, -65.2], HR, TP); face([-1, -157], [-1, -124.1], 0, TP, sashes([[6, 9], [16, 19], [25, 28]], [54.4], 6)); face([35.3, -157], [-1, -157], 0, TP, sashes([[5, 8.2], [13, 16.2], [21, 24.2], [29, 32.2]], hf.concat(54), 6)); face([-1, -124.1], [-6, -124.1], HR - 4, TP);
  face([35.3, -65.2], [35.3, -99.6], 50, TP); face([35.3, -99.6], [20.1, -99.6], 10, TP, sashes([[6, 9]], hf.concat(54), 6)); face([20.1, -99.6], [20.1, -125.1], 10, TP, sashes([[5, 8], [16, 19]], hf.concat(54), 6)); face([20.1, -125.1], [35.3, -125.1], 10, TP, sashes([[6, 9]], hf.concat(54), 6)); face([35.3, -125.1], [35.3, -157], 50, TP);
  plate("roof", COURT, 10); plate("roof", parapet(tallRing, TR, TP - 0.02, "common-brick", "trim", 1), TR); plate("roof", parapet([[-53.2, -65.2], [-53.2, -124.1], [-6, -124.1], [-6, -65.2]], HR, HP - 0.02, "common-brick", "trim", 1), HR);
  face([-6, -124.1], [-53.2, -124.1], 20, HP); for (const [u, v] of [[-20, -96], [-20, -86], [-34, -100], [10, -78], [6, -140]]) { unitBox(u, v, 4.5, 4.5, u > -6 ? TR : HR, 3.6); fans.push([u, (u > -6 ? TR : HR) + 3.6, v, 0, 1.2]); } box(G("common-brick"), -14, -9.5, HR, 66.4, -120, -112, "y"); small.push([-40, HR, -80], [-30, HR, -116], [24, TR, -80], [14, TR, -92]);

  // 231-233 S. Halsted: painted white, five windows a floor and a fire escape; bare brick on the north, over a parking lot
  const RR = 51.6, RP = 54.2, Rw = frame([-53.2, -162.2], [-53.2, -124.1]), rf = [16.4, 28.6, 40.6], rs = [4.4, 11.7, 19, 26.4, 33.7];
  wall("white-brick", Rw, 0, Rw.L, 0, RP + 1.6, [...shopRow(Rw, 0.6, 37.5, 3), ...sashes(rs.map((s) => [s - 1.7, s + 1.7]), rf, 7.6)], { sill: "white", lintel: "white" }); Rw.bar(G("white"), 0, Rw.L, RP - 0.2, RP + 1.6, -0.7, 1.2); Rw.bar(G("white"), 0, Rw.L, 13.4, 14.6, 0, 0.6);
  for (const y of rf) { Rw.bar(G("frame"), 13, 25, y - 0.6, y - 0.35, 0.1, 3.6); const a = Rw.at(13, y - 0.3, 3.5), b = Rw.at(25, y - 0.3, 3.5); quad(G("rail-dark"), a, b, [b[0], y + 2.9, b[2]], [a[0], y + 2.9, a[2]], Rw.n); if (y < 40) for (const o of [1, 2.8]) beam(G("frame"), Rw.at(14.5, y - 0.4, o), Rw.at(23.5, y + 11.6, o), 0.35); }
  face([-1, -162.2], [-53.2, -162.2], 0, RP, sashes([[8, 10.8], [20, 22.8], [33, 35.8]], rf, 5.4)); face([-1, -124.1], [-1, -162.2], RR - 30, RP);
  const well = rect(-37.1, -20.8, -133.9, -124.1); face([-37.1, -133.9], [-20.8, -133.9], 20, RP); face([-37.1, -124.1], [-37.1, -133.9], 20, RP); face([-20.8, -133.9], [-20.8, -124.1], 20, RP); plate("roof", well, 20);
  const rowRing = [[-53.2, -124.1], [-53.2, -162.2], [-1, -162.2], [-1, -124.1], [-20.8, -124.1], [-20.8, -133.9], [-37.1, -133.9], [-37.1, -124.1]]; plate("roof", parapet(rowRing, RR, RP - 0.02, "common-brick", "trim", 0.9), RR);
  for (const u of [-46, -39, -32, -25, -18, -11]) { box(G("frame"), u - 0.2, u + 0.2, RR, RR + 9, -159, -158.6, "y"); beam(G("frame"), [u, RR + 0.3, -152], [u, RR + 8.6, -158.6], 0.3); } for (const y of [2.5, 8.8]) box(G("frame"), -46.4, -10.6, RR + y - 0.2, RR + y + 0.2, -159.4, -159); small.push([-44, RR, -146], [-10, RR, -140], [-28, RR, -146]);   // an old sign's steel frame, bare

  // 760-766 W. Jackson: dark red brick, hooded arches; plain common brick toward the expressway
  const JR = 51.6, JP = 54.4, Js = frame([35.3, -65.2], [79.1, -65.2]), Je = frame([79.1, -65.2], [79.1, -157]), jf = [17, 29.4, 41.4], jx = [4.8, 13.4, 21.9, 30.4, 39];
  wall("dark-red-brick", Js, 0, Js.L, 0, JP + 0.8, [...shopRow(Js, 0.6, 43.2, 5), ...jx.flatMap((s) => jf.map((y) => [s - 2, s + 2, y, y + 8.4, "sash", { arch: 2, hood: "sandstone", lintel: "" }]))], { sill: "sandstone" });
  for (const y of [14, 27.2, 39.4]) Js.bar(G("sandstone"), 0, Js.L, y, y + 0.7, 0, 0.35); Js.bar(G("dark-red-brick"), 0, Js.L, JP - 1.6, JP + 0.8, -0.8, 0.9); for (let s = 0.5; s < 43; s += 1.5) Js.bar(G("dark-red-brick"), s, s + 0.75, JP - 2.5, JP - 1.6, 0, 0.6);
  const ex = [18, 32, 46, 59.5, 70, 83], eo = ex.flatMap((s) => [16.8, 28.6, 40.4].map((y) => [s - 1.7, s + 1.7, y, y + 6.2, "sash", { arch: 0.9 }])); eo.push(...[32, 46, 59.5, 70, 83].map((s) => [s - 2, s + 2, 3.6, 10.4, "sash"]));
  wall("common-brick", Je, 0, Je.L, 0, JP, eo); Je.bar(G("dark-red-brick"), 0, 1.4, 0, JP - 0.12, -0.5, 0.05);
  for (const [a, b, y0, y1] of [[36, 50, 22.5, 28], [62, 78, 10.8, 16.2], [8, 15, 30, 40]]) Je.flat(G("patch"), a, b, y0, y1, 0.03);   // old painted patches
  Je.bar(G("trim"), -0.2, Je.L, JP - 0.1, JP + 0.3, -1, 0.2); face([79.1, -157], [35.3, -157], 28, JP, sashes([[6, 9], [18, 21], [30, 33]], [31, 41], 6)); face([35.3, -157], [35.3, -65.2], JR - 1, JP); face([35.3, -125.1], [35.3, -99.6], 10, JR - 1, [], "common-brick");
  plate("roof", parapet(J760, JR, JP - 0.12, "common-brick", "trim", 1), JR); plate("deck", [[38, -133], [43, -133], [43, -107], [78, -107], [78, -103], [38, -103]], JR + 0.5, { t: 0.5 }); plate("deck", [[37, -79], [41, -79], [41, -83.5], [74, -83.5], [74, -107], [78, -107], [78, -66.3], [37, -66.3]], JR + 0.52, { t: 0.5 });
  guard([[36.6, -66.4], [77.8, -66.4], [77.8, -106.6]], JR + 0.5, 3.2); for (const [u, v] of [[45, -72], [55, -73], [65, -73]]) { box(G("deck"), u - 1.8, u + 1.8, JR + 2.8, JR + 3.1, v - 1.8, v + 1.8); box(G("frame"), u - 0.2, u + 0.2, JR + 0.5, JR + 2.8, v - 0.2, v + 0.2, "yY"); } box(G("ribbed"), 46, 52, JR, 60, -143, -134, "y"); unitBox(58, -138, 5, 5, JR, 4); fans.push([58, JR + 4, -138, 0, 1.4]); unitBox(52, -92, 5, 5, JR, 4); fans.push([52, JR + 4, -92, 0, 1.4]);  small.push([64, JR, -150], [44, JR, -116], [66, JR, -96]);
  // the rear building on Quincy St: two tall floors of common brick
  const QR = 29.5, QP = 31.6, Qe = frame(REAR[2], REAR[1]), Qn = frame(REAR[1], REAR[0]), Qw = frame(REAR[0], REAR[3]), Qs = frame([79.1, -157.1], [89, -157.1]);
  wall("common-brick", Qe, 0, Qe.L, 0, QP, [...sashes([12, 25, 38, 51].map((s) => [s - 1.7, s + 1.7]), [18.4], 6.4, { arch: 0.9 }), [6, 10, 0.4, 7.6, "sash", { sill: "" }], [17, 26, 3.4, 9.4, "shop"], [34, 44, 0.4, 10, "", { sill: "" }]]); Qe.flat(G("louver"), 34, 44, 0.4, 10, -0.72);
  wall("common-brick", Qn, 0, Qn.L, 0, QP, [...sashes([7, 19, 31].map((s) => [s - 1.7, s + 1.7]), [18.4], 6.4), [4, 14, 0.4, 10.4, "", { sill: "" }], [24, 33, 3, 10, "shop"]]); Qn.flat(G("louver"), 4, 14, 0.4, 10.4, -0.72); wall("common-brick", Qw, 0, Qw.L, 0, QP, sashes([12, 27, 42].map((s) => [s - 1.7, s + 1.7]), [18.4], 6.4)); Qs.flat(G("common-brick"), 0, Qs.L, 0, QP);
  plate("roof", parapet(REAR, QR, QP - 0.02, "common-brick", "trim", 0.9), QR); for (const v of [-168, -196]) { box(G("common-brick"), 84.6, 87.6, QR, 38.4, v - 2, v + 2, "y"); box(G("trim"), 84.3, 87.9, 38.4, 38.8, v - 2.3, v + 2.3); } unitBox(66, -208, 4, 4, QR, 3.4); small.push([60, QR, -190], [72, QR, -176]);

  inst("fans", "frame", fan, fans); inst("vents", "unit", part((T) => { box(T, -0.8, 0.8, 0, 1.8, -0.8, 0.8, "y"); }), small);

  // ================================================================ SIDEWALKS, to the curbs; trees and planters
  const arc = (c, r, a0, a1, n = 7) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]; });
  const CW = -67.5, walks = [
    [...arc([CW + 7, 228], 7, 180, 270), [68, 221], [68, 231.6], [10.4, 231.6], [10.4, 235.7], [-39, 235.7], [-39, 393.6], [25, 393.6], [25.7, 396.3], [26, 411], ...arc([CW + 9, 402], 9, 90, 180)],
    [[-1, -9.4], [77, -9.4], [77, 1.8], [-1, 1.8]], [[-1, 167.2], [80, 167.2], [80, 178.4], [-1, 178.4]],
    [[CW, -162.2], [-53.2, -162.2], [-53.2, -65.2], [84, -65.2], [84, -55.6], ...arc([CW + 8, -63.6], 8, 90, 180)]];
  for (const r of walks) { const q = inset(r, 0.5); plate("walk", q, 0.42); plate("curb", r, 0.45, { t: 0.45, holes: [q] }); }
  const pits = [[CW + 3.4, 250], [CW + 3.4, 270], [CW + 3.4, 292], [CW + 3.4, 322], [CW + 3.4, 352], [CW + 3.4, 378], [34, 225], [49, 225], [60, 225], [CW + 3.4, -146], [CW + 3.4, -118], [CW + 3.4, -92]];
  for (const [u, v] of pits) { const l = u < 0 ? [2.1, 3.6] : [3.6, 2.1]; plate("curb", rect(u - l[0], u + l[0], v - l[1], v + l[1]), 0.75, { t: 0.35, holes: [rect(u - l[0] + 0.4, u + l[0] - 0.4, v - l[1] + 0.4, v + l[1] - 0.4)] }); plate("soil", rect(u - l[0] + 0.4, u + l[0] - 0.4, v - l[1] + 0.4, v + l[1] - 0.4), 0.6); }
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
  const pr = rng(66), trees = pits.map(([u, v]) => [u, 0.5, v, pr() * 6, v === 225 ? 1.12 + pr() * 0.15 : 0.62 + pr() * 0.22]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.65); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8], [-1, 0.4]]) beam(T, [0.15, 9, 0.1], [x, 18, z], 0.28); }), trees);
  inst("tree-crowns", "leaf", leaves(16, 7, 17.5, 3.5, 5), trees.filter((_, i) => i % 3 !== 1)); inst("tree-crowns-b", "leafB", leaves(16, 6.8, 18, 3.5, 9), trees.filter((_, i) => i % 3 === 1));
  const clumps = []; for (const [u, v] of pits) for (const k of [-2.2, 2.2]) clumps.push([u + (u < 0 ? 0 : k), 0.4, v + (u < 0 ? k : 0), pr() * 6, 0.45]); for (const [u, v] of [[49, 4.6], [72, 4.6], [73, 164.4], [49, 164.6]]) { unitBox(u, v, 2.4, 2.4, TER, 1.8, "frame"); clumps.push([u, TER + 1.3, v, 0, 0.9]); }
  inst("shrubs", "leaf", leaves(2, 1.3, 1.2, 1.35, 3), clumps);

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `greektown-${name}`; if (/^rail/.test(name)) mesh.renderOrder = 1; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size };
  return group;
}
