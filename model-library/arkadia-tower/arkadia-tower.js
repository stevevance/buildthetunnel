/*
 * Arkadia Tower, 765 W. Adams St, Greektown, Chicago: 33 stories, 350 apartments and a five-level garage over shops, by FitzGerald
 * Associates Architects, finished in 2015. For Chicago Cityscape's Real-Time Development Map. This building and its own site only.
 *
 * City permit 100515236 (October 29, 2013): 33 stories, 350 homes, 365 parking spaces (the foundation permit says 356). Drawn as it
 * stands: 6 podium floors, 27 tower floors with windows, and the roof terrace's rooms above them.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk. The building is drawn in feet in its own frame: u east from the podium's west
 * wall, v south from its north wall, h up; the frame is turned 1.2 degrees, the mean of the lot's south and east lines.
 *
 *   MEASURED
 *   - Place: Cook County's 2025 parcels (17-16-109-031 to -034), checked on the County's 2025 aerial (refs/ortho.py).
 *   - Heights: 2022 and 2018 LiDAR over the ground beside it: podium deck 62 ft and parapet 66.6 ft, tower roof 345.8 ft (105.4 m), top
 *     of the glass crown 369 ft (112.5 m; the Council on Tall Buildings has 112.4 m).
 *   - The podium's outline, the notch at Adams and Halsted, the roof garden and the rooftop: scaled from the 2025 aerial (about 1 ft;
 *     about 3 ft for the tower, which leans in the picture).
 *   SCALED FROM PHOTOS (refs/, and others kept private): 27 rows of windows at 10.35 ft, bays, balconies, screen panels and rows, the
 *     glazed corner bay, the runners' size and places, the shops.
 *   ASSUMED: the south front's service doors, lobby doors, what stands on the terraces, planting, street trees; light aging. The four
 *     runners are this model's own drawings in the same spirit, not copies of the artwork.
 *
 * Sources: arkadia-tower.md. Triangles and materials: see arkadia-tower.json.
 *
 *   import { buildArkadiaTower } from "../model-library/arkadia-tower/arkadia-tower.js";
 *   scene.add(buildArkadiaTower({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const LOT_NW = [-87.6471647, 41.8791377], TURN = 1.2 * Math.PI / 180;       // the lot's north-west corner; the building's turn
const NW = [-4.5, -4.5];                                                    // that corner in building feet
export const ARKADIA_TOWER_CENTRE = [-87.6467836, 41.8788981];              // the middle of the lot
export const ARKADIA_TOWER_BBOX = [-87.64723, 41.87861, -87.6464, 41.8792];  // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Building feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = (() => {
  const x = (LOT_NW[0] - ARKADIA_TOWER_CENTRE[0]) * KX(ARKADIA_TOWER_CENTRE[1]), z = (ARKADIA_TOWER_CENTRE[1] - LOT_NW[1]) * KY;
  const [a, b] = NW.map((f) => f * FT);
  return [x - (a * CT + b * ST), z - (-a * ST + b * CT)];
})();
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];

const W = 197, D = 172.4, ELOT = 198.2;                                      // the podium; the site's east edge, just inside the lot line
// The building's ground, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function arkadiaTowerSite(origin = ARKADIA_TOWER_CENTRE) {
  const cx = (ARKADIA_TOWER_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - ARKADIA_TOWER_CENTRE[1]) * KY;
  return [[[-3, -3], [ELOT, -3], [ELOT, D + 1.5], [-3, D + 1.5], [-3, -3]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const arkadiaTowerBuildingFootprints = arkadiaTowerSite;             // the name the Development Map's list uses

// ---- heights in feet above the sidewalk
const DECK = 62, PPAR = 66.6, SCR0 = 13.5, SCR1 = 61.3;                       // podium roof garden, its parapet; the metal screen's bottom and top
const ROWS = 27, H0 = 64, PITCH = 10.35, SILL = 2.9, HEAD = 9.1;             // the tower's window rows
const ROOF = 343, TPAR = 345.8, SOFF = 337.5, CROWN = 369;                   // tower roof, its parapet; the crown's underside and top
const TW = 119.5, TE = 185, TN = 5, TS = D;                                  // the tower's four faces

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


/*
 * The four runners: joints on a unit square, x to the right (the way they run), y up. Each limb is a chain of points with half-widths.
 * Drawn here from scratch: a relay team with a baton, one pose each.
 */
const RUNNERS = [
  { hip: [0.43, 0.5], neck: [0.52, 0.78], head: [0.57, 0.885], fore: [[0.55, 0.755], [0.69, 0.7], [0.8, 0.79]], aft: [[0.49, 0.755], [0.34, 0.68], [0.3, 0.53]], lead: [[0.45, 0.49], [0.65, 0.44], [0.6, 0.23], [0.69, 0.2]], trail: [[0.41, 0.49], [0.34, 0.28], [0.14, 0.17], [0.1, 0.09]], baton: 1 },
  { hip: [0.46, 0.5], neck: [0.5, 0.79], head: [0.545, 0.895], fore: [[0.53, 0.765], [0.7, 0.79], [0.86, 0.85]], aft: [[0.47, 0.765], [0.33, 0.73], [0.24, 0.6]], lead: [[0.48, 0.49], [0.66, 0.39], [0.63, 0.17], [0.73, 0.15]], trail: [[0.44, 0.49], [0.32, 0.31], [0.13, 0.27], [0.06, 0.2]], baton: 1 },
  { hip: [0.46, 0.49], neck: [0.55, 0.77], head: [0.6, 0.875], fore: [[0.58, 0.745], [0.71, 0.65], [0.79, 0.76]], aft: [[0.52, 0.745], [0.35, 0.76], [0.17, 0.72]], lead: [[0.48, 0.48], [0.63, 0.35], [0.7, 0.14], [0.8, 0.12]], trail: [[0.44, 0.48], [0.37, 0.27], [0.18, 0.2], [0.13, 0.11]], baton: 0 },
  { hip: [0.44, 0.5], neck: [0.54, 0.78], head: [0.59, 0.885], fore: [[0.57, 0.755], [0.68, 0.64], [0.8, 0.7]], aft: [[0.51, 0.755], [0.36, 0.71], [0.23, 0.79]], lead: [[0.46, 0.49], [0.64, 0.46], [0.66, 0.24], [0.76, 0.23]], trail: [[0.42, 0.49], [0.31, 0.33], [0.2, 0.13], [0.24, 0.06]], baton: 0 }
];
function drawRunner(g, k, x0, y0, S) {                                       // one runner in a square of S pixels
  const R = RUNNERS[k], P = ([x, y]) => [x0 + x * S, y0 + (1 - y) * S];
  // a limb: round ends and straight tapering sides between its joints
  const limb = (pts, ws, fill) => {
    g.fillStyle = fill;
    pts.forEach((p, i) => { const [x, y] = P(p); g.beginPath(); g.arc(x, y, ws[i] * S, 0, 7); g.fill();
      if (i) { const [a, b] = P(pts[i - 1]), l = Math.hypot(x - a, y - b) || 1, nx = -(y - b) / l * S, ny = (x - a) / l * S, w0 = ws[i - 1], w1 = ws[i];
        const mx = (a + x) / 2, my = (b + y) / 2, wm = Math.max(w0, w1) * 1.04;                                                    // a little muscle half way
        g.beginPath(); g.moveTo(a + nx * w0, b + ny * w0); g.quadraticCurveTo(mx + nx * wm, my + ny * wm, x + nx * w1, y + ny * w1); g.lineTo(x - nx * w1, y - ny * w1); g.quadraticCurveTo(mx - nx * wm, my - ny * wm, a - nx * w0, b - ny * w0); g.fill(); } });
  };
  const back = "#dfe1e0", front = "#ffffff", leg = [0.058, 0.04, 0.021, 0.014], arm = [0.036, 0.025, 0.017];
  limb(R.aft, arm, back); limb(R.trail, leg, back);
  limb([R.hip, [(R.hip[0] + R.neck[0]) / 2 + 0.006, (R.hip[1] + R.neck[1]) / 2], [R.neck[0], R.neck[1] - 0.055]], [0.056, 0.052, 0.072], front);
  const [cx, cy] = R.neck, hd = [cx + (R.head[0] - cx) * 0.8, cy + (R.head[1] - cy) * 0.82];
  limb([[cx - 0.045, cy - 0.03], [cx + 0.05, cy - 0.035]], [0.034, 0.034], front); limb([[cx, cy - 0.02], hd], [0.034, 0.027], front);        // shoulders, neck
  const [hx, hy] = P(hd); g.fillStyle = front; g.beginPath(); g.ellipse(hx, hy, 0.04 * S, 0.05 * S, 0.2, 0, 7); g.fill();
  g.beginPath(); g.moveTo(hx + 0.034 * S, hy - 0.01 * S); g.lineTo(hx + 0.049 * S, hy + 0.01 * S); g.lineTo(hx + 0.033 * S, hy + 0.018 * S); g.fill();    // the nose
  g.strokeStyle = "#b9bcba"; g.lineWidth = 0.007 * S; g.beginPath(); g.ellipse(hx, hy + 0.012 * S, 0.038 * S, 0.04 * S, 0.2, 3.35, 5.9); g.stroke();                  // a headband
  limb(R.lead, leg, front); limb(R.fore, arm, front);
  // a few shading lines: waist, shoulder, thigh
  const seg = (a, b) => { const [p, q] = P(a), [r, s] = P(b); g.beginPath(); g.moveTo(p, q); g.lineTo(r, s); g.stroke(); }, [hu, hv] = R.hip;
  seg([hu - 0.05, hv + 0.02], [hu + 0.055, hv + 0.035]); seg([hu + 0.02, hv - 0.02], [(hu + R.lead[1][0]) / 2, (hv + R.lead[1][1]) / 2 - 0.02]); seg([R.neck[0] - 0.03, R.neck[1] - 0.1], [R.neck[0] + 0.045, R.neck[1] - 0.11]);
  if (R.baton) { const [a, b] = R.fore[2]; g.lineCap = "round"; g.strokeStyle = front; g.lineWidth = 0.018 * S; seg([a - 0.02, b - 0.02], [a + 0.075, b + 0.055]); }
}

export function buildArkadiaTower({ THREE, origin = ARKADIA_TOWER_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "arkadia-tower";
  group.position.set((ARKADIA_TOWER_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - ARKADIA_TOWER_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "arkadia-tower-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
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
  // Tower glass: 16 lights side by side, each with a bar a third of the way up and a sash below it; sky above, shades and rooms in some
  const paneTex = (top, low, frame, seed, bar) => canvasTex(1024, 256, (g) => {
    const r = rng(seed);
    for (let i = 0; i < 16; i++) {
      const x = i * 64, k = 0.88 + r() * 0.24, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, shade(top, k)); v.addColorStop(1, shade(low, k)); g.fillStyle = v; g.fillRect(x, 0, 64, 256);
      const t = r(); if (t < 0.34) { g.fillStyle = "rgba(222,228,234,.42)"; g.fillRect(x, 0, 64, 50 + r() * 130); } else if (t > 0.86) { g.fillStyle = "rgba(20,30,48,.38)"; g.fillRect(x, 0, 64, 256); }
      g.fillStyle = "rgba(214,230,246,.16)"; g.beginPath(); g.moveTo(x + 14, 0); g.lineTo(x + 44, 0); g.lineTo(x + 12, 256); g.lineTo(x, 256); g.lineTo(x, 90); g.fill();
      g.fillStyle = frame; g.fillRect(x, 0, bar, 256); g.fillRect(x + 64 - bar, 0, bar, 256); g.fillRect(x, 0, 64, 6); g.fillRect(x, 250, 64, 6); g.fillRect(x, 168, 64, 9);
      if (i % 3 === 1) { g.fillRect(x, 177, bar + 4, 79); g.fillRect(x + 60 - bar, 177, bar + 4, 79); g.fillRect(x, 245, 64, 11); }                    // an opening sash
    }
  });
  const paneLight = paneTex(0x86b0d8, 0x5f86b0, "#dfe3e6", 765, 3), paneNavy = paneTex(0x6d95c6, 0x44689a, "#1f2c44", 207, 4);
  // The garage's dark glass, seen from Adams St: 8 lights, faint car lights behind
  const darkTex = canvasTex(1024, 256, (g) => {
    const r = rng(31);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, k = 0.85 + r() * 0.35, v = g.createLinearGradient(0, 0, 40, 256); v.addColorStop(0, shade(0x667282, k)); v.addColorStop(1, shade(0x3c4656, k)); g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      g.fillStyle = "rgba(170,186,204,.13)"; g.beginPath(); g.moveTo(x + 30, 0); g.lineTo(x + 90, 0); g.lineTo(x + 40, 256); g.lineTo(x, 256); g.lineTo(x, 120); g.fill();
      if (r() < 0.5) { g.fillStyle = "rgba(255,232,190,.5)"; g.fillRect(x + 20 + r() * 80, 30 + r() * 20, 10, 4); }
      g.fillStyle = "#1f2a40"; g.fillRect(x, 0, 5, 256); g.fillRect(x + 123, 0, 5, 256);
    }
  });
  // Shop glass: 8 lights, a dim warm room behind
  const shopTex = canvasTex(1024, 256, (g) => {
    const r = rng(41);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, "#94a5b2"); v.addColorStop(0.4, "#75808a"); v.addColorStop(0.75, "#6d675f"); v.addColorStop(1, "#4d4944"); g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      for (let j = 0; j < 3; j++) { g.fillStyle = `rgba(255,230,186,${0.25 + r() * 0.35})`; g.fillRect(x + 12 + r() * 90, 50 + r() * 60, 14, 5); }
      g.fillStyle = "rgba(40,34,30,.4)"; g.fillRect(x, 205, 128, 5); for (let j = 0; j < 3; j++) g.fillRect(x + 12 + r() * 90, 205, 6, 51);
      g.fillStyle = "rgba(205,220,232,.18)"; g.beginPath(); g.moveTo(x + 20, 0); g.lineTo(x + 70, 0); g.lineTo(x + 20, 256); g.lineTo(x, 256); g.lineTo(x, 60); g.fill();
      g.fillStyle = "#c9ccce"; g.fillRect(x, 0, 4, 256); g.fillRect(x + 124, 0, 4, 256); g.fillRect(x, 0, 128, 6); g.fillRect(x, 62, 128, 5); g.fillRect(x, 248, 128, 8);
    }
  });
  // Perforated metal: 4 panels, a pale joint at each edge, holes in fine rows, faint streaks under the joints
  const screenTex = canvasTex(1024, 512, (g) => {
    const r = rng(17);
    for (let i = 0; i < 4; i++) {
      const x = i * 256; g.fillStyle = shade(0xb9b9b4, 0.975 + r() * 0.05); g.fillRect(x, 0, 256, 512);
      g.fillStyle = "rgba(112,114,112,.3)"; for (let a = 0; a < 32; a++) for (let b = 0; b < 64; b++) g.fillRect(x + a * 8 + (b % 2) * 4 + 1, b * 8 + 2, 3, 3);
      for (let j = 0; j < 7; j++) { g.fillStyle = `rgba(92,90,84,${0.03 + r() * 0.05})`; g.fillRect(x + r() * 250, 0, 3 + r() * 8, 120 + r() * 380); }
      g.fillStyle = "#eceeec"; g.fillRect(x, 0, 9, 512); g.fillRect(x + 247, 0, 9, 512);
    }
    g.fillStyle = "#eceeec"; g.fillRect(0, 0, 1024, 9); g.fillRect(0, 503, 1024, 9);
  });
  const runnerTex = canvasTex(1024, 1024, (g) => {
    g.clearRect(0, 0, 1024, 1024);
    for (let k = 0; k < 4; k++) drawRunner(g, k, (k % 2) * 512, (k >> 1) * 512, 512);
    g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(150,154,152,.26)";                                                          // the holes go on through the figures
    for (let b = 0; b < 170; b++) for (let a = 0; a < 170; a++) g.fillRect(a * 6 + (b % 2) * 3, b * 6, 2, 2);
  });
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.76); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const panelTex = canvasTex(256, 512, (g) => {                                 // white concrete: a joint at each floor, light grime under it
    const r = rng(23); g.fillStyle = "#e9ebec"; g.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(120,118,108,${0.02 + r() * 0.05})`; g.fillRect(r() * 250, 8, 2 + r() * 9, 60 + r() * 300); }
    g.fillStyle = "#c6c9ca"; g.fillRect(0, 0, 256, 6);
  }, 11, PITCH, H0);
  const louverTex = canvasTex(32, 128, (g) => { for (let j = 0; j < 8; j++) { g.fillStyle = "#8b8f92"; g.fillRect(0, j * 16, 32, 8); g.fillStyle = "#4b4e51"; g.fillRect(0, j * 16 + 8, 32, 8); } }, 1, 5);
  const deckTex = canvasTex(256, 256, (g) => { const r = rng(8); for (let i = 0; i < 8; i++) { g.fillStyle = shade(0xb9a78f, 0.9 + r() * 0.2); g.fillRect(0, i * 32, 256, 32); g.fillStyle = "rgba(70,56,40,.4)"; g.fillRect(0, i * 32, 256, 2); } }, 6, 6);
  const waterTex = canvasTex(256, 256, (g) => { const r = rng(12); g.fillStyle = "#4fb0d8"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "rgba(220,244,252,.4)"; g.lineWidth = 2; for (let i = 0; i < 46; i++) { const x = r() * 256, y = r() * 256; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 10 + r() * 20, x + 30, y + r() * 8); g.stroke(); } }, 12, 12);
  const meadowTex = canvasTex(512, 512, (g) => {                                // the roof's low planting: tan grasses, green sedum
    const r = rng(52); g.fillStyle = "#8a8156"; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2600; i++) { g.fillStyle = shade([0x9c8f62, 0x7a8550, 0x6b7a45, 0xb0a070, 0x75683f][Math.floor(r() * 5)], 0.85 + r() * 0.3); g.beginPath(); g.ellipse(r() * 512, r() * 512, 3 + r() * 9, 2 + r() * 6, r() * 3, 0, 7); g.fill(); }
  }, 24, 24);
  const railTex = canvasTex(128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.fillStyle = "rgba(196,214,226,.42)"; g.fillRect(0, 0, 128, 128); g.fillStyle = "rgba(236,240,242,.95)"; g.fillRect(0, 0, 128, 9); g.fillRect(0, 0, 5, 128); }, 4, 3.6);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 }, glow = (map, k) => (map ? { emissive: 0xffffff, emissiveMap: map, emissiveIntensity: k } : {}), lit = (map, k) => ({ roughness: 0.5, metalness: 0.05, ...(map ? { emissive: 0xffffff, emissiveMap: map, emissiveIntensity: k } : {}) });
  mat("pane", 0x7ea5cd, paneLight, lit(paneLight, 0.16)); mat("pane-navy", 0x5a80b2, paneNavy, lit(paneNavy, 0.34));
  mat("garage-glass", 0x3f4855, darkTex, lit(darkTex, 0.12)); mat("shop", 0x74787a, shopTex, lit(shopTex, 0.25));
  mat("white", 0xe9ebec, panelTex, glow(panelTex, 0.16)); mat("trim-white", 0xeef0f1, null, { emissive: 0xeef0f1, emissiveIntensity: 0.16 }); mat("navy", 0x26344f, null, metal); mat("recess", 0x4a5059);
  mat("screen", 0xc4c4bf, screenTex, { roughness: 0.75, ...glow(screenTex, 0.12) }); mat("runner", 0xffffff, runnerTex, { ...glow(runnerTex, 0.42), transparent: true, depthWrite: false, roughness: 0.8, ...(hasDom ? {} : { opacity: 0.01 }) });
  mat("pier", 0x8d9092); mat("dark", 0x2c2f33); mat("louver", 0x75797c, louverTex, metal);
  mat("rail", 0xc4d6e2, railTex, { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.6, ...(hasDom ? {} : { opacity: 0.4 }) });
  mat("roof", 0xd6d6d2, speckle(0xd6d6d2, 4, false, 12)); mat("paver", 0xb7b3aa, speckle(0xb7b3aa, 9, true, 2.5)); mat("deck", 0xb9a78f, deckTex); mat("water", 0x4fb0d8, waterTex, lit(waterTex, 0.2));
  mat("unit", 0xa3a8ab, null, metal); mat("walk", 0xc2beb3, speckle(0xc2beb3, 7, true, 5)); mat("curb", 0xaaa69c); mat("meadow", 0x8b8458, meadowTex); mat("soil", 0x6a5a45, speckle(0x6a5a45, 15, false, 5)); mat("lawn", 0x74994c, speckle(0x74994c, 16, false, 6));
  mat("cushion", 0xe4e0d8); mat("bark", 0x5d4c3c); mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.6 });
  const leafy = { roughness: 1 };
  mat("leaf", 0x61823c, leafTex(0x61823c, 31), leafy); mat("leafB", 0x7b8f46, leafTex(0x7b8f46, 32), leafy); mat("bloom", 0xa58d52, leafTex(0xa58d52, 33), leafy);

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
    im.name = "arkadia-tower-" + name; body.add(im); tris += T.p.length / 9 * places.length;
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


  // ---------------------------------------------------------------- the tower's walls
  const gr = rng(101), rowY = (n) => H0 + n * PITCH, all = [...Array(ROWS).keys()];
  const strip = (m, N, f, s0, s1, y0, y1, w, o) => {                           // glass lights side by side, about w feet each, picked from an N-light texture
    const n = Math.max(1, Math.round((s1 - s0) / w)), k = (s1 - s0) / n;
    for (let i = 0; i < n;) {                                                   // runs of neighboring lights share a quad
      const c = Math.floor(gr() * N), run = Math.min(n - i, N - c, 5);
      f.flat(G(m), s0 + i * k, s0 + (i + run) * k, y0, y1, o, [[c / N, 0], [(c + run) / N, 0], [(c + run) / N, 1], [c / N, 1]]); i += run;
    }
  };
  // White bands and bands of windows, floor by floor
  const banded = (f, s0, s1, rows = all) => {
    for (const n of rows) {
      const y = rowY(n); strip("pane", 16, f, s0, s1, y + SILL, y + HEAD, 3.4, -0.6);
      f.bar(G("trim-white"), s0, s1, n ? y + HEAD - PITCH : y - 1.5, y + SILL, -0.65, 0);
    }
    f.bar(G("trim-white"), s0, s1, rowY(rows[rows.length - 1]) + HEAD, TPAR, -1.2, 0);
  };
  // The navy curtain wall: glass floor to floor and a thin navy band at each slab
  const curtain = (f, s0, s1, o, y0, y1, rows = all) => {
    for (const n of rows) { const y = rowY(n), top = Math.min(y1, y + PITCH - 0.9); if (y >= y1) break; strip("pane-navy", 16, f, s0, s1, n ? y + 0.9 : y0, top, 3.6, o); f.bar(G("navy"), s0, s1, y - 0.9, y + 0.9, o - 0.1, o + 0.35); }
  };
  const balc = { }, balcony = (key, f, s, y, o, turn) => { const p = f.at(s, y, o); (balc[key] ??= []).push([p[0], y, p[2], turn]); };
  // A balcony recess: a darker back wall with a pair of glass doors on each floor, white cheeks, a slab running out to the balcony
  const recess = (f, s0, s1, deep, key, turn, rows = all, skin = "trim-white") => {
    const T = G(skin), y0 = rowY(rows[0]) - 1.5;
    quad(T, f.at(s0, y0, -deep), f.at(s0, y0, 0), f.at(s0, TPAR, 0), f.at(s0, TPAR, -deep), f.t); quad(T, f.at(s1, y0, -deep), f.at(s1, y0, 0), f.at(s1, TPAR, 0), f.at(s1, TPAR, -deep), f.m);
    f.flat(G("recess"), s0, s1, y0, TPAR, -deep);
    for (const n of rows) { const y = rowY(n), c = (s0 + s1) / 2, h = Math.min(4.6, (s1 - s0) / 2 - 0.8); strip("pane", 16, f, c - h, c + h, y + 0.5, y + 8.6, 3, -deep + 0.12); f.bar(G("trim-white"), s0, s1, y - 0.75, y, -deep, -0.02); balcony(key, f, c, y, 0, turn); }
    f.bar(G("trim-white"), s0, s1, TPAR - 3.5, TPAR, -deep, 0);
  };
  const S = frame([TW, TS], [TE, TS]), N = frame([TE, TN], [TW, TN]), We = frame([TW, TN], [TW, TS]), Ea = frame([TE, TS], [TE, TN]), L = TS - TN;

  // South: two banded bays, and the blank white strip that runs from the street to the roof
  const s1 = 24.5, s2 = 35.5; banded(S, 0, s1); banded(S, s2, TE - TW);
  S.bar(G("white"), s1, s2, 0.4, 359, -1.5, 0.9);
  // East: the banded corner with its balconies, then the navy curtain wall set back under the crown, balconies at its north end
  banded(Ea, 0, 6); recess(Ea, 6, 19, 3.2, "e", 0); banded(Ea, 19, 48); Ea.bar(G("white"), 48, 49.4, PPAR - 3, TPAR, -4, 0.15);
  const DEEP = 3.6, CE = L - 24;
  curtain(Ea, 49.4, L, -DEEP, H0, SOFF);
  for (const n of all.slice(0, 26)) balcony("en", Ea, CE + 8.5, rowY(n), -DEEP, 0);
  // North: the navy corner bay down to the street, balconies, a banded bay
  const NU = DEEP, NB = 31;
  curtain(N, NU, NB, 0, H0, SOFF); recess(N, NB, 47, 3.2, "n", Math.PI / 2); banded(N, 47, TE - TW);
  N.bar(G("navy"), NB - 0.6, NB + 0.2, DECK, SOFF, -0.2, 0.4);
  // West: bands, a pair of balcony stacks either side of a white fin, bands, balconies at the south-west corner
  banded(We, 0, 39); recess(We, 39, 53, 3.2, "w", Math.PI); We.bar(G("white"), 53.06, 54.94, DECK, TPAR + 0.06, -3.1, 5); recess(We, 55, 69, 3.2, "w", Math.PI);
  banded(We, 69, 111); We.bar(G("white"), 111, 112, DECK, TPAR, -0.8, 0.12); banded(We, 112, 151); recess(We, 151, 164, 3.2, "w", Math.PI); banded(We, 164, L);

  // Balconies: a white slab, glass panels in a pale frame on three sides
  const balconyParts = (hw, d) => [["trim-white", part((T) => { box(T, 0.02, d, -0.75, 0, -hw, hw, "x");
    for (const z of [-hw + 0.08, 0, hw - 0.08]) beam(T, [d - 0.12, 0, z], [d - 0.12, 3.6, z], 0.12);
    box(T, d - 0.22, d, 3.5, 3.68, -hw, hw); for (const z of [-hw, hw - 0.18]) box(T, 0.02, d, 3.5, 3.68, z, z + 0.18, "x"); })],
    ["rail", part((T) => { quad(T, [d - 0.12, 0.25, -hw], [d - 0.12, 0.25, hw], [d - 0.12, 3.5, hw], [d - 0.12, 3.5, -hw], [1, 0, 0]); for (const z of [-hw + 0.09, hw - 0.09]) quad(T, [0.1, 0.25, z], [d - 0.12, 0.25, z], [d - 0.12, 3.5, z], [0.1, 3.5, z], [0, 0, 1]); })]];
  const SIZES = { e: [6.2, 4.6], en: [7.4, 5.4], n: [7.7, 4.6], w: [6.7, 4.6] };
  for (const [k, places] of Object.entries(balc)) for (const [m, T] of balconyParts(...SIZES[k])) inst(`balconies-${k}-${m}`, m, T, places);

  // ---------------------------------------------------------------- the crown and the rooftop
  const CS = TS - 49.4, CU = 154;                                              // the crown's south wall; its west end on the north side
  Ea.bar(G("white"), 49.4, L, SOFF, 346.3, -1.4, 0); quad(G("trim-white"), [TE - DEEP, SOFF, TN + 1.41], [TE - 1.4, SOFF, TN + 1.41], [TE - 1.4, SOFF, CS], [TE - DEEP, SOFF, CS], [0, -1, 0]);
  N.bar(G("white"), 0.02, TE - CU, SOFF, 346.3, -1.4, 0.4);
  // the glass screen above the beam: four rows of lights, navy frames, its back and its steel struts seen from above
  const screenWall = (f, s0, s1) => {
    for (let j = 0; j < 4; j++) { const y = 346.3 + j * 5.6; strip("pane-navy", 16, f, s0, s1, y, y + 5.6, 3.6, -0.25); f.bar(G("navy"), s0, s1, y + 5.3, y + 5.7, -0.5, 0.05); }
    f.bar(G("trim-white"), s0, s1, CROWN - 0.6, CROWN, -0.7, 0.15);
    const b = [f.at(s0, 346.3, -0.6), f.at(s1, 346.3, -0.6), f.at(s1, CROWN, -0.6), f.at(s0, CROWN, -0.6)]; quad(G("louver"), ...b, f.n.map((v) => -v));
  };
  screenWall(Ea, 49.4, L); screenWall(N, 0.6, TE - CU);
  for (let s = 56; s < L - 4; s += 9) { beam(G("unit"), Ea.at(s, CROWN - 2, -0.8), Ea.at(s, ROOF + 1, -7), 0.45); beam(G("unit"), Ea.at(s, CROWN - 11, -0.8), Ea.at(s, CROWN - 11, -3.6), 0.4); }
  box(G("white"), 157, TE - 0.7, TPAR - 2, CROWN, CS - 1.5, CS, "y");                                                               // its white south wall
  // roof and parapets
  const roofRing = [[TW + 1, TN + 1], [TE - 1.3, TN + 1], [TE - 1.3, TS - 1], [TW + 1, TS - 1]]; plate("roof", roofRing, ROOF); ringWall("trim-white", roofRing, ROOF, TPAR, -1);
  // the mechanical floor behind the crown, the elevator overrun, the cooling yard's four fans
  box(G("white"), 136, 178, ROOF, 357, 37, 121, "y"); plate("roof", rect(136.8, 177.2, 37.8, 120.2), 357.04); box(G("white"), 147, 171, 357.04, 365, 78, 98, "y"); box(G("louver"), 170, 178.1, 346, 353, 52, 70, "xy");
  box(G("white"), 122, 152, ROOF, 354, 8.5, 24, "y"); box(G("unit"), 157, 176, ROOF, 352, 9.5, 34, "y");
  const fan = part((T) => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = a + Math.PI / 6, p = (t, r, y) => [Math.cos(t) * r, y, Math.sin(t) * r]; quad(T, p(a, 2.6, 0), p(b, 2.6, 0), p(b, 2.6, 1.2), p(a, 2.6, 1.2), [Math.cos(a), 0, Math.sin(a)]); quad(T, p(a, 0.2, 1), p(b, 0.2, 1), p(b, 2.5, 1), p(a, 2.5, 1), [0, 1, 0]); } });
  inst("fans", "dark", fan, [12.8, 18.8, 24.8, 30.8].map((v) => [171, 352, v])); inst("vents", "unit", fan, [[126, ROOF + 0.3, 48, 0, 0.5], [126, ROOF + 0.3, 88, 0, 0.6], [128, ROOF + 0.3, 104, 0, 0.45], [142, 357, 60, 0, 0.6], [160, 357, 48, 0, 0.7], [160, 357, 110, 0, 0.6], [138, 354.2, 13, 0, 0.6], [140, 356.4, 139, 0, 0.8], [168, 356.4, 139, 0, 0.8]]);
  // the roof terrace's rooms: glass to the south, a terrace at each corner
  box(G("white"), 123, 182, ROOF, 356.4, 128, 157, "y"); plate("roof", rect(123.8, 181.2, 128.8, 156.2), 356.44);
  box(G("trim-white"), 154.6, 172, 355, 357.4, 156.4, TS - 1.2, "z"); plate("roof", rect(155.2, 171.4, 157, TS - 1.8), 357.44);
  const Ps = frame([154.8, TS - 2], [171.4, TS - 2]), Pe = frame([171.4, TS - 2], [171.4, 157]), Pw = frame([123.4, 157], [144, 157]), Pr = frame([171.6, 157], [181.6, 157]);
  for (const [f, a, b] of [[Ps, 0, Ps.L], [Pe, 0, Pe.L], [Pw, 1, 19.6], [Pr, 0.6, 9.4]]) { strip("pane", 16, f, a, b, ROOF + 0.3, 355, 3.6, 0.06); }
  const guard = (a, b, y0, y1) => { const f = frame(a, b); f.flat(G("rail"), 0, f.L, y0, y1, 0); f.bar(G("trim-white"), 0, f.L, y1, y1 + 0.15, -0.1, 0.1); };
  guard([TW + 0.6, TS - 0.6], [143.5, TS - 0.6], TPAR, 348.6); guard([TW + 0.6, 128], [TW + 0.6, TS - 0.6], TPAR, 348.6); guard([172.5, TS - 0.6], [TE - 0.6, TS - 0.6], TPAR, 348.6); guard([TE - 0.6, TS - 0.6], [TE - 0.6, CS], TPAR, 348.6);
  plate("paver", rect(TW + 1.2, 143.6, 157.2, TS - 1.2), ROOF + 0.08); plate("paver", rect(172, TE - 1.5, CS + 0.2, TS - 1.2), ROOF + 0.08);

  // ---------------------------------------------------------------- the podium
  const NX = 8, NZ = 15, LB = 167, SR = 184.5;                                 // the notch at Adams and Halsted; the lobby bay between the dark glass and the screen
  const Pn = frame([W, 0], [0, 0]), Pwst = frame([0, 0], [0, D]), Pso = frame([0, D], [W, D]), Pea = frame([W, D], [W, 0]), Nn = frame([NX, NZ], [0, NZ]), Nw = frame([NX, 0], [NX, NZ]);
  const ROWY = [SCR0, 29.5, 40.1, 50.7, SCR1];                                  // the screen's joints
  const screen = (f, s0, s1, ys = ROWY, bay = 6.95) => {
    const n = Math.max(1, Math.round((s1 - s0) / bay)), w = (s1 - s0) / n;
    for (let j = 1; j < ys.length; j++) for (let i = 0; i < n; i += 4) { const k = Math.min(4, n - i); f.flat(G("screen"), s0 + i * w, s0 + (i + k) * w, ys[j - 1], ys[j], 0, [[0, 0], [k / 4, 0], [k / 4, 1], [0, 1]]); }
    f.flat(G("trim-white"), s0, s1, SCR1, PPAR, 0.02);
  };
  screen(Pwst, NZ, D); screen(Nn, 0, NX); screen(Pso, 0, TW + s1); screen(Pso, TW + s2, W);
  const EB = D - 26; screen(Pea, 0, EB); screen(Pea, EB, D, [22, 29.5, 40.1, 50.7, SCR1]); screen(Pn, 0, W - SR, [22, 29.5, 40.1, 50.7, SCR1]);
  // the dark glass front on Adams: four rows between navy bands, turning the corner into the notch
  const darkWall = (f, s0, s1) => {
    const y = [17, 28.1, 39.2, 50.3, SCR1];
    for (let j = 1; j < 5; j++) { strip("garage-glass", 8, f, s0, s1, y[j - 1] + 0.7, y[j], 4.9, 0); f.bar(G("navy"), s0, s1, y[j - 1] - 0.7, y[j - 1] + 0.7, -0.1, 0.3); }
    f.bar(G("navy"), s0, s1, SCR1 - 0.5, SCR1 + 0.4, -0.1, 0.3); f.flat(G("trim-white"), s0, s1, SCR1 + 0.4, PPAR, 0.02);
  };
  darkWall(Pn, W - LB, W - NX); darkWall(Nw, 0, NZ);
  const podium = [[NX, 0], [LB, 0], [LB, TN], [SR, TN], [SR, 0], [W, 0], [W, D], [0, D], [0, NZ], [NX, NZ]];
  // parapet: its top, its inner face, the roof deck
  const inner = inset(podium, 1.1); plate("trim-white", podium, PPAR, { holes: [inner] }); ringWall("trim-white", inner, DECK, PPAR, -1);
  plate("meadow", inner, DECK);
  // the returns beside the lobby bay
  quad(G("screen"), [SR, 22, 0], [SR, 22, TN], [SR, SCR1, TN], [SR, SCR1, 0], [-1, 0, 0]); quad(G("trim-white"), [SR, SCR1, 0], [SR, SCR1, TN], [SR, PPAR, TN], [SR, PPAR, 0], [-1, 0, 0]); quad(G("navy"), [LB, 0.4, 0], [LB, 0.4, TN], [LB, SCR1, TN], [LB, SCR1, 0], [1, 0, 0]); quad(G("trim-white"), [LB, SCR1, 0], [LB, SCR1, TN], [LB, PPAR, TN], [LB, PPAR, 0], [1, 0, 0]);
  // the lobby bay: the tower's navy glass down to the street, doors under a thin white canopy
  const lob = [TE - SR + 0.02, TE - LB - 0.02];
  for (const y of [14, 24.3, 34.6, 44.9, 55.2]) { strip("pane-navy", 16, N, lob[0], lob[1], y + 0.9, Math.min(H0 - 0.9, y + 9.4), 3.6, 0); N.bar(G("navy"), lob[0], lob[1], y - 0.9, y + 0.9, -0.1, 0.35); }
  strip("shop", 8, N, lob[0], lob[1], 0.4, 13.1, 4.3, 0); N.bar(G("trim-white"), 4, 14, 10.2, 10.8, 0.1, 4.6); N.bar(G("trim-white"), 8.9, 9.1, 0.4, 10.2, 0, 0.12);
  // the glazed corner room under the screen at the north-east
  const R = 1.2, Ge = frame([W - R, 26], [W - R, R]), Gn = frame([W - R, R], [SR, R]);
  for (const [f, w] of [[Ge, 5], [Gn, 4]]) { strip("shop", 8, f, 0, f.L, 0.4, 21.2, w, 0); f.bar(G("navy"), 0, f.L, 10.6, 11.4, 0, 0.2); f.bar(G("navy"), 0, f.L, 21, 22, -0.4, R - 0.05); }
  plate("trim-white", [[W, 26], [W, 0], [SR, 0], [SR, R], [W - R, R], [W - R, 26]], 22, { down: true });

  // shops on Adams and Halsted, set back under the walls: piers, glass, a low sill, transoms
  const shops = (f, s0, s1, y1, o, piers, fascia) => {
    const n = piers, w = (s1 - s0) / n;
    for (let i = 0; i <= n; i++) f.bar(G("pier"), s0 + i * w - (i ? (i === n ? 1.6 : 0.8) : 0), s0 + i * w + (i === n ? 0 : i ? 0.8 : 1.6), 0.4, y1, o - 0.4, o + 0.9);
    for (let i = 0; i < n; i++) { const a = s0 + i * w + (i ? 0.8 : 1.6), b = s0 + (i + 1) * w - (i === n - 1 ? 1.6 : 0.8); strip("shop", 8, f, a, b, 1.4, y1 - 2.4, 4.6, o); f.bar(G("dark"), a, b, 0.4, 1.4, o - 0.2, o + 0.12); f.bar(G("louver"), a, b, y1 - 2.4, y1, o - 0.2, o + 0.1);
      if (i % 2 === 1) { const c = (a + b) / 2; f.bar(G("trim-white"), c - 3.1, c + 3.1, 0.45, 8.6, o + 0.02, o + 0.16); strip("shop", 8, f, c - 2.8, c - 0.15, 0.9, 8.3, 2.6, o + 0.2); strip("shop", 8, f, c + 0.15, c + 2.8, 0.9, 8.3, 2.6, o + 0.2); } }
    if (fascia) f.bar(G("navy"), s0, s1, y1, 17, -2, 0.5);
  };
  shops(Pn, W - LB, W - 0.3, 13, -1.6, 7, true); shops(Pwst, 0.3, NZ + 1, 13, -1.6, 1, false); Pwst.bar(G("navy"), -0.5, NZ, 13, 17, -2, 0.5); plate("navy", [[-0.5, -0.5], [NX, -0.5], [NX, NZ], [-0.5, NZ]], 17.02);
  shops(Pwst, NZ + 1, D - 0.3, SCR0, -1.6, 7, false);
  plate("trim-white", [[0, 0.01], [0, D], [W, D], [W, 26], [W - 7, 26], [W - 7, D - 7], [7, D - 7], [7, 0.01]].reverse(), SCR0 - 0.01, { down: true }); plate("dark", rect(7, LB, 0.01, 3), 12.9, { down: true });
  // Quincy St and the expressway side: gray piers, dark openings, two garage doors
  const base = (f, s0, s1, o, n, doors) => {
    const w = (s1 - s0) / n; f.flat(G("dark"), s0, s1, 0.4, SCR0, o); f.bar(G("pier"), s0, s1, 0.4, 3.4, o, o + 0.25);
    for (let i = 0; i <= n; i++) f.bar(G("pier"), s0 + i * w - 0.9, s0 + i * w + 0.9, 0.4, SCR0, o, o + 1.7);
    for (let i = 0; i < n; i++) if (doors.includes(i)) f.bar(G("louver"), s0 + i * w + 1.6, s0 + (i + 1) * w - 1.6, 0.4, 11.4, o + 0.26, o + 0.5);
  };
  base(Pso, 2, TW + s1 - 1, -3, 7, [4, 6]); base(Pso, TW + s2 + 1, W - 2, -3, 2, [0]); base(Pea, 2, EB - 1, -2.6, 7, []);
  quad(G("pier"), [W - 2.6, 0.4, 26.9], [W - 0.6, 0.4, 26.9], [W - 0.6, SCR0, 26.9], [W - 2.6, SCR0, 26.9], [0, 0, 1]); quad(G("screen"), [W - 1.2, SCR0, 26], [W, SCR0, 26], [W, 22, 26], [W - 1.2, 22, 26], [0, 0, -1]);

  // The runners: one at the south screen's east end, three along the east screen, all heading north
  const runner = (f, s, size, y, k) => { const u = (k % 2) / 2, v = 1 - (k >> 1) / 2 - 0.5; f.flat(G("runner"), s, s + size, y, y + size, 0.12, [[u, v], [u + 0.5, v], [u + 0.5, v + 0.5], [u, v + 0.5]]); };
  runner(Pso, 164.5, 31, 29, 0); runner(Pea, 1.5, 31, 29, 1); runner(Pea, 31, 30, 29.5, 2); runner(Pea, 59, 28, 30.5, 3);
  Pea.bar(G("trim-white"), 5, 21, 17.5, 25.5, 0.05, 0.3);   // a tenant sign, left blank
  // the blade signs by the entrances (permits 100566519 and 100566520: 8 by 3 ft, two-faced), left plain
  Pn.bar(G("navy"), 5.4, 5.8, 24, 32, 0.4, 3.4); Pn.bar(G("navy"), W - 40, W - 39.6, 20, 28, 0.6, 3.6);

  // ---------------------------------------------------------------- the podium's roof garden, from the aerial: px in the 5-per-foot picture to feet
  const px = (x, y) => [((x - 79) - (y - 91) * 0.0227) / 5, ((x - 79) * 0.0227 + (y - 91)) / 5], pts = (...a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push(px(a[i], a[i + 1])); return r; };
  const smooth = (P, k = 5) => { const r = []; for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < k; j++) { const t = j / k, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; r.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))); } r.push(P[P.length - 1]); return r; };
  const curb = (P, w = 0.9, y0 = DECK, y1 = DECK + 1.5, m = "trim-white") => {    // a low curving wall along a path
    const off = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2]; });
    for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], [c, d] = [off[i - 1], off[i]], A = (p, o, s, y) => [p[0] + o[0] * s, y, p[1] + o[1] * s], T = G(m), n = [c[0], 0, c[1]];
      quad(T, A(a, c, 1, y0), A(b, d, 1, y0), A(b, d, 1, y1), A(a, c, 1, y1), n); quad(T, A(a, c, -1, y0), A(b, d, -1, y0), A(b, d, -1, y1), A(a, c, -1, y1), n.map((v) => -v)); quad(T, A(a, c, 1, y1), A(b, d, 1, y1), A(b, d, -1, y1), A(a, c, -1, y1), [0, 1, 0]); }
  };
  const Y = DECK, c0 = px(470, 600), ringPts = (c, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]; });
  // the pool deck: pavers, two darker runs, the pool and the spa
  const west = smooth(pts(308, 95, 270, 160, 258, 250, 265, 330, 292, 398)), east = smooth(pts(615, 105, 645, 150, 655, 225, 652, 330, 640, 400));
  plate("paver", [...west, ...pts(300, 440, 385, 530, 545, 530, 610, 470), ...east.slice().reverse()].map((p) => [p[0], Math.max(1.3, p[1])]), Y + 0.25);
  plate("deck", rect(...[...px(385, 0), ...px(540, 0)].filter((_, i) => i % 2 === 0), 1.4, 88), Y + 0.32); for (const x of [59.2, 91.2]) box(G("curb"), x, x + 1.6, Y + 0.3, Y + 0.45, 1.6, 88, "y");
  const basin = (a, b, c, d) => { plate("trim-white", rect(a, b, c, d), Y + 0.75, { t: 0.5, holes: [rect(a + 1.1, b - 1.1, c + 1.1, d - 1.1)] }); plate("water", rect(a + 1.1, b - 1.1, c + 1.1, d - 1.1), Y + 0.5); };
  basin(63.8, 88.4, 16.4, 55.6); basin(69, 85, 60.4, 70);
  // the round terrace with its grills and tables
  plate("paver", ringPts(c0, 21.5, 0, 345, 23), Y + 0.29); curb(ringPts(c0, 25.4, -62, 242, 44)); for (const [x, y] of [[390, 553], [550, 547], [394, 660], [553, 656]]) { const [u, v] = px(x, y); box(G("white"), u - 1.2, u + 1.2, Y, Y + 3.6, v - 1.2, v + 1.2, "y"); }
  box(G("trim-white"), c0[0] - 6, c0[0] + 6, Y + 0.3, Y + 2.4, c0[1] - 0.8, c0[1] + 0.8, "y"); box(G("dark"), c0[0] - 5.4, c0[0] + 5.4, Y + 2.41, Y + 2.6, c0[1] - 0.45, c0[1] + 0.45, "y"); box(G("pier"), c0[0] - 3, c0[0] + 3, Y + 0.3, Y + 3.3, px(470, 535)[1] - 3, px(470, 535)[1] + 1, "y");
  // the crescent lawn and its walls, the beds' walls
  const lawnOut = smooth(pts(290, 400, 225, 450, 185, 530, 172, 600, 190, 690, 235, 765, 300, 820, 380, 845, 470, 842, 535, 832)), lawnIn = smooth(pts(260, 455, 235, 510, 240, 580, 280, 635, 345, 664, 400, 705, 440, 722, 505, 770, 535, 832));
  plate("lawn", [...lawnOut, ...lawnIn.slice(0, -1).reverse()], Y + 0.7); curb(lawnOut); curb(lawnIn.slice(0, 21), 0.8);
  curb(smooth(pts(200, 420, 150, 490, 132, 580, 135, 650, 165, 740, 215, 810, 285, 860, 370, 882, 470, 875, 545, 850)), 0.8); curb(smooth(pts(200, 107, 172, 180, 165, 250, 172, 330, 195, 415, 222, 445)), 0.8); curb(west); curb(east.slice(0, 11), 0.8);
  curb(smooth(pts(505, 727, 520, 800, 560, 860, 630, 920)), 0.8);
  // three round tables on pads
  const table = part((T) => { for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, b = a + Math.PI / 8, p = (t, r, y) => [Math.cos(t) * r, y, Math.sin(t) * r]; quad(T, p(a, 2.9, 2.3), p(b, 2.9, 2.3), p(b, 2.9, 2.6), p(a, 2.9, 2.6), [Math.cos(a), 0, Math.sin(a)]); const q = [p(a, 0, 2.6), p(b, 0, 2.6), p(b, 2.9, 2.6), p(a, 2.9, 2.6)]; quad(T, ...q, [0, 1, 0]); } box(T, -0.4, 0.4, 0, 2.3, -0.4, 0.4, "yY"); });
  const pads = [px(235, 655), px(335, 770), px(475, 790)]; for (const [u, v] of pads) box(G("paver"), u - 4, u + 4, Y + 0.71, Y + 0.95, v - 4, v + 4, "y"); inst("tables", "deck", table, pads.map(([u, v]) => [u, Y + 0.95, v]));
  // the curved pergola: five pairs of posts, beams and slats
  const po = pts(300, 152, 280, 210, 275, 270, 282, 330, 302, 385), pi = pts(350, 172, 333, 220, 328, 268, 332, 320, 350, 370), at = (p, y) => [p[0], y, p[1]];
  po.forEach((p, i) => { for (const q of [p, pi[i]]) beam(G("trim-white"), at(q, Y), at(q, Y + 9.5), 0.5); beam(G("trim-white"), at(p, Y + 9.6), at(pi[i], Y + 9.6), 0.4);
    if (i < 4) { beam(G("trim-white"), at(p, Y + 9.6), at(po[i + 1], Y + 9.6), 0.45); beam(G("trim-white"), at(pi[i], Y + 9.6), at(pi[i + 1], Y + 9.6), 0.45);
      for (let j = 1; j < 9; j++) { const t = j / 9, m = (a, b) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; beam(G("cushion"), at(m(p, po[i + 1]), Y + 9.95), at(m(pi[i], pi[i + 1]), Y + 9.95), 0.28); } } });
  // loungers round the pool
  const lounger = part((T) => { box(T, -1, 1, 0.8, 1.2, -2.6, 1.3, "y"); quad(T, [-1, 1.2, 1.3], [1, 1.2, 1.3], [1, 3, 3], [-1, 3, 3], [0, 1, -1]); quad(T, [-1, 1, 1.3], [1, 1, 1.3], [1, 2.8, 3], [-1, 2.8, 3], [0, -1, 1]); for (const z of [-2.2, 1]) box(T, -0.9, 0.9, 0, 0.8, z, z + 0.2, "yY"); });
  inst("loungers", "cushion", lounger, [20, 25, 30, 35, 40, 45, 50].flatMap((v) => [[56.8, Y + 0.25, v, Math.PI / 2 * 3], [96.8, Y + 0.25, v, Math.PI / 2]]));
  // private terraces along the tower's west side, and the strip of planted terraces over the expressway
  for (const [a, b] of [[109, 125], [125.6, 142.6], [143.2, 168]]) { plate("paver", rect(108.6, TW - 0.05, a, b), Y + 0.2); }
  for (const v of [108.6, 125.3, 142.9, 168.2]) box(G("trim-white"), 108.2, TW - 0.05, Y, Y + 5, v - 0.2, v + 0.2, "yX"); box(G("trim-white"), 107.8, 108.2, Y, Y + 3.8, 108.4, 168.4, "y");
  plate("paver", rect(TE + 0.05, W - 1.2, 28, D - 1.2), Y + 0.2); plate("roof", rect(TE - DEEP, W - 1.2, 5, 28), Y + 0.2);
  for (const v of [28, 52, 76, 100, 124, 148]) { box(G("trim-white"), TE + 0.1, W - 1.2, Y, Y + 5, v - 0.2, v + 0.2, "yX"); box(G("trim-white"), W - 4.8, W - 1.25, Y, Y + 2.2, v + 2, v + 14, "yX"); plate("soil", rect(W - 4.6, W - 1.3, v + 2.2, v + 13.8), Y + 2.23); }

  // ---------------------------------------------------------------- sidewalks to the curbs on Halsted, Adams and Quincy; nothing past the lot on the east, and
  // only a narrow walk on Adams beside the lobby, where the street starts climbing to its bridge
  const CW = -16.5, CN = -12.5, CQ = D + 7, arc = (c, r, a0, a1) => ringPts(c, r, a0, a1, 8);
  const pave = [...arc([CW + 12, CN + 12], 12, 180, 270), [141, CN], [141, -2.3], [ELOT, -2.3], [ELOT, CQ], ...arc([CW + 7, CQ - 7], 7, 90, 180)];
  plate("walk", pave, 0.42); ringWall("curb", pave, 0, 0.43); const edge = inset(pave, 0.5); plate("curb", pave, 0.45, { t: 0.45, holes: [edge] });
  const pits = [...[42, 66, 90, 114, 138, 162].map((v) => [CW + 3.6, v]), ...[26, 52, 78, 104, 129].map((u) => [u, CN + 3.6])];
  for (const [u, v] of pits) { const lw = u < 0 ? [2.2, 5] : [5, 2.2]; box(G("curb"), u - lw[0], u + lw[0], 0.4, 1.1, v - lw[1], v + lw[1], "y"); plate("soil", rect(u - lw[0] + 0.3, u + lw[0] - 0.3, v - lw[1] + 0.3, v + lw[1] - 0.3), 1.13); }
  // bollard lights by the entrance
  for (const u of [172, 176, 180]) { box(G("dark"), u, u + 0.5, 0.42, 3.4, -1.9, -1.4, "y"); box(G("light"), u, u + 0.5, 3.4, 3.8, -1.9, -1.4, "y"); }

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
  const pr = rng(66), trees = pits.map(([u, v]) => [u, 0.9, v, pr() * 6, 0.72 + pr() * 0.2]);
  const small = [px(260, 705), px(378, 775), [12, 60], [14, 96], [10, 128], [20, 152], [44, 164], [70, 163], [28, 30], [31, 50], [96, 160], [104, 97], [36, 158], [14, 24], [98, 5.5], [108, 14]].map(([u, v]) => [u, Y + 0.3, v, pr() * 6, 0.42 + pr() * 0.16]);
  trees.push(...small);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.65); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8], [-1, 0.4]]) beam(T, [0.15, 9, 0.1], [x, 18, z], 0.28); }), trees);
  inst("tree-crowns", "leaf", leaves(16, 7, 17.5, 3.5, 5), trees.filter((_, i) => i % 3 !== 1)); inst("tree-crowns-b", "leafB", leaves(16, 6.8, 18, 3.5, 9), trees.filter((_, i) => i % 3 === 1));
  // shrubs and grasses: the beds round the lawn, the terraces' boxes, the street's planters
  const clump = leaves(2, 1.3, 1.2, 1.35, 3), sets = [[], [], []], inside = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const put = (u, v, y, k) => sets[Math.floor(pr() * 3)].push([u, y, v, pr() * 6, k]);
  const bedW = [...pts(172, 105, 172, 180, 165, 250, 172, 330, 195, 415, 150, 490, 132, 580, 135, 650, 165, 740, 215, 810, 285, 860, 370, 882, 470, 875, 545, 850, 630, 925), [107, D - 2], [2, D - 2], [2, NZ + 2], [NX + 2, NZ + 2], [NX + 2, 2]];
  for (let i = 0; i < 520; i++) { const u = 2 + pr() * 106, v = 2 + pr() * (D - 4); if (inside([u, v], bedW)) put(u, v, Y, 0.6 + pr() * 0.7); }
  const ringIn = lawnOut; for (let i = 3; i < ringIn.length - 3; i++) { const p = ringIn[i], d = [p[0] - c0[0], p[1] - c0[1]], l = Math.hypot(...d); put(p[0] + d[0] / l * 3.4, p[1] + d[1] / l * 3.4, Y, 0.8); }
  for (const a of ringPts(c0, 23.4, -50, 230, 26)) put(a[0], a[1], Y, 0.6);
  for (let i = 0; i < 26; i++) { const t = i / 25, j = Math.min(west.length - 1, Math.floor(t * west.length)); put(west[j][0] - 3.5 - pr() * 8, west[j][1], Y, 0.6 + pr() * 0.6); }
  for (const v of [28, 52, 76, 100, 124, 148]) for (let j = 0; j < 5; j++) put(W - 3, v + 3.6 + j * 2.2, Y + 2, 0.7);
  for (const [u, v] of pits) for (const k of [-3, 3]) put(u + (u < 0 ? 0 : k), v + (u < 0 ? k : 0), 1, 0.6);
  ["leaf", "leafB", "bloom"].forEach((m, i) => inst("shrubs-" + m, m, clump, sets[i]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `arkadia-tower-${name}`; if (name === "runner") mesh.renderOrder = 1; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 33, homes: 350 };
  return group;
}
