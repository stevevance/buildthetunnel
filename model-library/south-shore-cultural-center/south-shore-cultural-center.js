/*
 * South Shore Cultural Center, 7059 S. South Shore Dr, Chicago: the former South Shore Country Club, with its gate house at 71st St.
 * Marshall and Fox, architects. The club dates from 1905-06; this clubhouse is from 1916 and is reinforced concrete under stucco. For
 * Chicago Cityscape's Development Map and the South Chicago branch cab-ride film.
 *
 * Local metres round SOUTH_SHORE_CULTURAL_CENTER_CENTRE: x east, y up, z south. y = 0 is the drive at the main entrance (178.75 m
 * NAVD88). The ground at the gate house is 0.26 m lower, so the gate-house group sits at y = -0.26.
 *
 * Two named groups:
 *   "main-building": five-story clubhouse with four pavilions and four towers, porte-cochere, dining room (north-west), solarium
 *     (north-east), side pavilions, and a child group "colonnades" for the two covered walks.
 *   "gate-house": the archway and its two towers, a wing along South Shore Dr, a wing along 71st St, and a low white-roofed shed.
 * Left out: the Paul Robeson Theatre and the police stables (their own OpenStreetMap outlines), grounds, flags, lettering, ivy.
 *
 *   MEASURED (2022 LiDAR, 2025 County aerial): every roof's outline, height and slope; towers; chimneys; skylights; colonnade line.
 *   SCALED FROM PHOTOS (about 0.3 m either way): windows, balconies, arches, belts and eaves of the south-west front and gate towers.
 *   LOOKED AT ONLY: a 2023 street photo for the gate house's 71st St wall.
 *   ASSUMED: the north-east (lake) side's windows, the dining room, solarium and side pavilion windows' exact number, the gate house's
 *     courtyard walls and South Shore Dr wall (behind ivy, so matched to 71st St), column spacing, small rooftop parts.
 *
 * Sources: model-library/south-shore-cultural-center/south-shore-cultural-center.md
 *   import { buildSouthShoreCulturalCenter, southShoreCulturalCenterBuildingFootprints } from "./south-shore-cultural-center.js";
 */
export const SOUTH_SHORE_CULTURAL_CENTER_CENTRE = [-87.5649, 41.7676];
export const SOUTH_SHORE_CULTURAL_CENTER_BBOX = [-87.566303, 41.766412, -87.563382, 41.768874];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// The OpenStreetMap outlines this model replaces, [x, z, ...] in metres from the centre
const RINGS = [
  [125.05, -49.16, 123.56, -47.66, 115.62, -39.62, 114.63, -38.36, 101.44, -51.18, 94.12, -43.63, 89.51, -48.07, 82.46, -54.88, 83.72, -56.32, 78.25, -61.75, 76.77, -59.92, 71.99, -64.4, 67.21, -68.87, 69.05, -70.66, 63.42, -76.36, 62.29, -75.22, 55.05, -82.27, 51.39, -85.85, 58.49, -93.18, 45.2, -106.09, 46.32, -107.72, 44.15, -110.19, 36.51, -102.32, 33.92, -104.85, 29.51, -105.09, 20.95, -113.82, 20.95, -119.11, 41.17, -139.89, 47.28, -140.25, 55.84, -131.77, 55.99, -126.3, 49.69, -120.07, 52.25, -117.5, 54.28, -115.52, 55.53, -116.47, 68.86, -103.96, 75.86, -110.97, 86.96, -100.11, 86.24, -99.3, 88.33, -97.26, 97.22, -106.75, 99.34, -104.73, 102.16, -107.7, 106.17, -107.72, 114.35, -99.87, 114.09, -96.16, 111.9, -93.12, 113.64, -91.46, 104.29, -81.23, 105.8, -79.65, 107.14, -80.76, 119.05, -69.09, 111.96, -61.75, 125.05, -49.16],   // relation 19789822, main building
  [33.92, -104.85, 35.56, -105.17, 49.69, -120.07, 55.99, -126.3, 55.84, -131.77, 47.28, -140.25, 41.17, -139.89, 20.95, -119.11, 20.95, -113.82, 29.51, -105.09, 33.92, -104.85],   // way 1447224121, dining room
  [105.8, -79.65, 101.07, -74.84, 81.07, -94.12, 86.24, -99.3, 88.33, -97.26, 97.22, -106.75, 99.34, -104.73, 102.16, -107.7, 106.17, -107.72, 114.35, -99.87, 114.09, -96.16, 111.9, -93.12, 113.64, -91.46, 104.29, -81.23, 105.8, -79.65],   // way 1447224120, solarium
  [66.06, -69.96, 64.36, -68.11, 58.53, -61.75, 69.78, -50.54, 76, -57.08, 77.79, -58.97, 76.77, -59.92, 71.99, -64.4, 67.21, -68.87, 66.06, -69.96],   // way 1447224089, porte-cochere
  [55.05, -82.27, 39.86, -66.52, -6.63, -18.28, -22.72, -1.59, -26.2, 2.1, -23.32, 4.9, -24.63, 6.96, -24.97, 8.59, -25.12, 10.37, -24.74, 12.15, -24.24, 13.73, -22.96, 15.16, -19.95, 18.15, -18.23, 16.55, -16.7, 15.11, -20.15, 11.82, -20.61, 10.58, -20.61, 9.45, -20.35, 8.22, -16.85, 4.58, -19.37, 2.05, 55.79, -76.28, 64.36, -68.11, 66.06, -69.96, 67.21, -68.87, 69.05, -70.66, 63.42, -76.36, 62.29, -75.22, 55.05, -82.27],   // way 1285252658, west colonnade
  [89.51, -48.07, 9.06, 35.49, 6.22, 33.01, 4.82, 34.18, 3.32, 34.85, 1.57, 35.24, -0.37, 35.14, -1.97, 34.68, -3.32, 34.03, -7.71, 30.29, -6.08, 28.62, -4.5, 27.01, -1.35, 29.82, -0.39, 30.32, 0.64, 30.64, 1.93, 30.5, 3.07, 29.97, 6.14, 26.9, 8.83, 29.26, 84.37, -48.8, 76, -57.08, 77.79, -58.97, 76.77, -59.92, 78.25, -61.75, 83.72, -56.32, 82.46, -54.88, 89.51, -48.07],   // way 1285252660, east colonnade
  [-43.46, 122.24, -43.29, 128.22, -64.85, 128.7, -64.86, 129.76, -92.84, 128.36, -96.18, 126.29, -98.17, 128.24, -102.71, 123.93, -102.24, 123.33, -105.71, 119.96, -108.73, 117.02, -109.19, 117.48, -113.57, 113.17, -111.87, 111.51, -115.19, 108.28, -116.05, 78.1, -115.78, 78.1, -96.17, 77.94, -96.06, 93.67, -95.99, 104.49, -104.28, 112.95, -101.52, 115.7, -97.95, 119.26, -89.35, 110.49, -64.89, 110.26, -64.67, 122.61, -43.46, 122.24],   // way 211320029, gate house
];
export function southShoreCulturalCenterBuildingFootprints(origin = SOUTH_SHORE_CULTURAL_CENTER_CENTRE) {
  const C = SOUTH_SHORE_CULTURAL_CENTER_CENTRE;
  const cx = (C[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - C[1]) * KY;
  return RINGS.map((r) => r.map((v, i) => v + (i % 2 ? cz : cx)));
}

const rng = (seed) => () => {                                        // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export function buildSouthShoreCulturalCenter({ THREE, origin = SOUTH_SHORE_CULTURAL_CENTER_CENTRE } = {}) {
  const C = SOUTH_SHORE_CULTURAL_CENTER_CENTRE;
  const root = new THREE.Group();
  root.name = "south-shore-cultural-center";
  root.position.set((C[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - C[1]) * KY);

  // ---------------------------------------------------------------- looks
  const tex = (size, w, h, draw) => {                                 // a repeating canvas that covers w by h metres
    const c = document.createElement("canvas"); c.width = c.height = size;
    draw(c.getContext("2d"), size);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.repeat.set(1 / w, 1 / h);
    return t;
  };
  // Plain color with faint speckle and soft stains, for stucco and flat roofs
  const plaster = (hex, amount, seed) => (g, n) => {
    const r = rng(seed);
    g.fillStyle = hex; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 26; i++) {
      const x = r() * n, y = r() * n, q = 30 + r() * 70, d = r() < 0.6 ? "0,0,0" : "255,235,215";
      for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) {     // wrap round the edges so the tile has no seam
        const s = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, q);
        s.addColorStop(0, "rgba(" + d + "," + amount * 0.55 + ")"); s.addColorStop(1, "rgba(" + d + ",0)");
        g.fillStyle = s; g.fillRect(x + dx - q, y + dy - q, q * 2, q * 2);
      }
    }
    for (let i = 0; i < 3500; i++) {
      g.fillStyle = (r() < 0.5 ? "rgba(0,0,0," : "rgba(255,255,255,") + r() * amount + ")";
      g.fillRect(r() * n, r() * n, 1 + r() * 2, 1 + r() * 2);
    }
  };
  // Barrel clay tile: ribs run up the slope, each tile a slightly different red
  const clay = (hex, seed) => (g, n) => {
    const r = rng(seed), cols = 10, rows = 6, w = n / cols, h = n / rows, k = new THREE.Color();
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const f = 0.86 + r() * 0.26;
      [[0, 0.62], [0.2, 0.95], [0.38, 1.12], [0.62, 1], [0.82, 0.78]].forEach(([o, b]) => {
        g.fillStyle = "#" + k.set(hex).multiplyScalar(f * b).getHexString(); g.fillRect(i * w + o * w, j * h, w * 0.3, h);
      });
      g.fillStyle = "rgba(30,8,0,0.35)"; g.fillRect(i * w, j * h, w, 2);
    }
  };
  // Weathered wood shakes
  const shakes = (g, n) => {
    const r = rng(77), rows = 12, h = n / rows;
    for (let j = 0; j < rows; j++) for (let x = 0; x < n;) {
      const w = Math.min(n - x, 14 + r() * 26), v = 82 + r() * 34;
      g.fillStyle = "rgb(" + (v + 4) + "," + v + "," + (v - 16) + ")"; g.fillRect(x, j * h, w, h);
      g.fillStyle = "rgba(20,18,12,0.5)"; g.fillRect(x, j * h, 1.5, h); g.fillRect(x, j * h, w, 2.5);
      x += w;
    }
  };
  const look = (color, roughness = 0.9, map = null, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, roughness, metalness, map });
  const M = {
    stucco: look(0, 0.95, tex(512, 9, 9, plaster("#c07756", 0.09, 3))),
    gateStucco: look(0, 0.95, tex(512, 9, 9, plaster("#be7b60", 0.11, 4))),
    gatePanel: look("#ab6a51", 0.97),
    column: look("#c27b5b", 0.93),
    clay: look(0, 0.9, tex(512, 3, 3, clay("#ac6146", 5))),
    shake: look(0, 1, tex(512, 4, 4, shakes)),
    stone: look("#cbbca0", 0.93),
    cream: look("#ddd3b4", 0.85),
    glass: look("#4d5a5c", 0.5, null, 0.1),
    blind: look("#b9bcae", 0.6),
    iron: look("#2b2d2c", 0.75, null, 0.1),
    marble: look("#23211f", 0.5),
    soffit: look("#4a3a30", 0.95),
    wood: look("#4a3128", 0.95),
    green: look("#2f5f50", 0.8),
    copper: look("#86a893", 0.85),
    flat: look(0, 0.95, tex(512, 14, 14, plaster("#b9b5a8", 0.1, 8))),
    white: look(0, 0.9, tex(512, 14, 14, plaster("#e4e2da", 0.05, 9))),
    dark: look(0, 0.98, tex(512, 14, 14, plaster("#3d3d39", 0.13, 10))),
    unit: look("#c3c6c3", 0.75, null, 0.1),
    skylight: look("#7f978f", 0.55, null, 0.1),
    door: look("#4d7470", 0.85),
    void: look("#1c1613", 1),
  };

  // ---------------------------------------------------------------- geometry: one buffer per material in each group
  let buf = null;
  const groups = [];
  function begin(name, parent, y = 0) {                                // start a named group; everything after goes into it
    const g = new THREE.Group(); g.name = name; g.position.y = y; parent.add(g);
    buf = {}; groups.push([g, buf]);
    return g;
  }
  function tri(m, a, b, c, ua, ub, uc) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n);
    if (l < 1e-7) return;
    const B = buf[m] || (buf[m] = { p: [], n: [], t: [] });
    B.p.push(...a, ...b, ...c); B.t.push(...ua, ...ub, ...uc);
    for (let i = 0; i < 3; i++) B.n.push(n[0] / l, n[1] / l, n[2] / l);
  }
  // Four corners counterclockwise from outside; uv runs along the first edge and up the slope, in metres
  function quad(m, a, b, c, d) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) || 1, e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L, (b[2] - a[2]) / L];
    const uv = (p) => {
      const w = [p[0] - a[0], p[1] - a[1], p[2] - a[2]], s = w[0] * e[0] + w[1] * e[1] + w[2] * e[2];
      return [s, Math.sqrt(Math.max(0, w[0] * w[0] + w[1] * w[1] + w[2] * w[2] - s * s))];
    };
    tri(m, a, b, c, uv(a), uv(b), uv(c)); tri(m, a, c, d, uv(a), uv(c), uv(d));
  }
  // Plan points in order so walls face outward (counterclockwise seen from above)
  const ordered = (pts) => {
    let s = 0;
    pts.forEach(([x, z], i) => { const [p, q] = pts[(i + 1) % pts.length]; s += x * q - p * z; });
    return s < 0 ? pts : [...pts].reverse();
  };
  function slab(m, pts, y, down = false) {                             // a flat polygon, facing up or down
    const o = ordered(pts), v = o.map(([x, z]) => new THREE.Vector2(x, -z));
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
      let [a, b, c] = t.map((i) => o[i]);
      if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0 !== down) [b, c] = [c, b];
      tri(m, ...[a, b, c].map(([x, z]) => [x, y, z]), ...[a, b, c].map(([x, z]) => [x, -z]));
    }
  }
  function prism(m, pts, y0, y1, top = m, under = null) {              // upright walls round a polygon, a top and maybe an underside
    const o = ordered(pts);
    o.forEach(([x, z], i) => { const [p, q] = o[(i + 1) % o.length]; quad(m, [x, y0, z], [p, y0, q], [p, y1, q], [x, y1, z]); });
    if (top) slab(top, o, y1);
    if (under) slab(under, o, y0, true);
  }
  /*
   * A frame on the ground: at(a, b) turns two plan distances into world x and z. "a" runs along u, "b" along v. turn is u's angle
   * from east toward south.
   */
  const frame = (cx, cz, turn) => {
    const c = Math.cos(turn * Math.PI / 180), s = Math.sin(turn * Math.PI / 180);
    return { at: (a, b) => [cx + c * a - s * b, cz + s * a + c * b], c, s };
  };
  const rect = (f, a0, a1, b0, b1) => [f.at(a0, b0), f.at(a1, b0), f.at(a1, b1), f.at(a0, b1)];
  const box = (m, f, a0, a1, b0, b1, y0, y1, top = m, under = null) => prism(m, rect(f, a0, a1, b0, b1), y0, y1, top, under);
  // A round upright: tapered, no ends unless it has a cap
  function round(m, x, z, r0, r1, y0, y1, n = 10, cap = null) {
    const P = (r, i) => [x + r * Math.cos(-i / n * 2 * Math.PI), z + r * Math.sin(-i / n * 2 * Math.PI)];
    for (let i = 0; i < n; i++) {
      const a = P(r0, i), b = P(r0, i + 1), c = P(r1, i + 1), d = P(r1, i);
      quad(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [c[0], y1, c[1]], [d[0], y1, d[1]]);
      if (r1 < 1e-4) continue;
      const N = buf[m].n, k = N.length - 18, A0 = -i / n * 2 * Math.PI, A1 = -(i + 1) / n * 2 * Math.PI;   // smooth shading round the shaft
      [A0, A1, A1, A0, A1, A0].forEach((t, j) => { N[k + j * 3] = Math.cos(t); N[k + j * 3 + 1] = 0; N[k + j * 3 + 2] = Math.sin(t); });
    }
    if (cap) slab(cap, Array.from({ length: n }, (_, i) => P(r1, i)), y1);
  }
  /*
   * A sloped roof between an eave polygon and a matching top polygon (same number of points; repeated points make hips and ridges).
   * Adds the eave edge, soffit and, when "tails" is set, rafter tails under the overhang.
   */
  function hip(m, eave, top, y0, y1, { flat = null, edge = "iron", tails = null, open = [], cap = true, reach = 0.95 } = {}) {
    if (ordered(eave) !== eave) { eave = [...eave].reverse(); top = [...top].reverse(); open = open.map((i) => (2 * eave.length - 2 - i) % eave.length); }
    const n = eave.length;
    slab("soffit", eave, y0 - 0.16, true);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, [ax, az] = eave[i], [bx, bz] = eave[j], [cx, cz] = top[j], [dx, dz] = top[i];
      if (!open.includes(i) || cap) quad(m, [ax, y0, az], [bx, y0, bz], [cx, y1, cz], [dx, y1, dz]);
      if (open.includes(i)) continue;                                  // this side runs into another part: no eave
      quad(edge, [ax, y0 - 0.16, az], [bx, y0 - 0.16, bz], [bx, y0, bz], [ax, y0, az]);
      if (!tails) continue;
      const L = Math.hypot(bx - ax, bz - az), k = Math.max(1, Math.round((L - 1.2) / 0.9)), u = [(bx - ax) / L, (bz - az) / L];
      for (let q = 0; q <= k; q++) {                                   // rafter tails, square to the wall
        const s = 0.6 + (L - 1.2) * q / k, x = ax + u[0] * s, z = az + u[1] * s, f = frame(x, z, Math.atan2(u[1], u[0]) * 180 / Math.PI);
        box(tails, f, -0.06, 0.06, -reach, -0.08, y0 - 0.36, y0 - 0.165, null, tails);
      }
    }
    if (flat) slab(flat, top, y1);
  }
  // ---------------------------------------------------------------- parts on a wall
  // A wall face: starts at plan point p, runs toward q; seen from outside, q is on the right
  const face = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-d[1], d[0]];
    return { L, P: (s, y, o) => [p[0] + d[0] * s + n[0] * o, y, p[1] + d[1] * s + n[1] * o] };
  };
  function plate(m, w, s0, s1, y0, y1, o0, o1) {                       // a box fixed to a wall, without its back
    const P = w.P;
    quad(m, P(s0, y0, o1), P(s1, y0, o1), P(s1, y1, o1), P(s0, y1, o1));
    quad(m, P(s0, y1, o1), P(s1, y1, o1), P(s1, y1, o0), P(s0, y1, o0));
    quad(m, P(s1, y0, o1), P(s1, y0, o0), P(s1, y1, o0), P(s1, y1, o1));
    quad(m, P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0));
    quad(m, P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1));
  }
  const ARC = 8;                                                       // straight pieces in an arched window head
  // Glass with a frame, center mullion and meeting rail; "arch" rounds the head; "tall" adds panes
  function win(w, s, y0, wd, h, { arch = false, tall = 0, sill = true, frameMat = "cream", glass = "glass", mull = true, bar = 0.1 } = {}) {
    const r = wd / 2, yr = arch ? y0 + h - r : y0 + h, P = w.P;
    if (arch) {
      const pts = Array.from({ length: ARC + 1 }, (_, i) => [s + r * Math.cos(Math.PI * i / ARC), yr + r * Math.sin(Math.PI * i / ARC)]);
      for (let i = 0; i < ARC; i++) {
        const a = pts[i], b = pts[i + 1], q = 1 - bar * 1.1 / r;
        const ia = [s + (a[0] - s) * q, yr + (a[1] - yr) * q], ib = [s + (b[0] - s) * q, yr + (b[1] - yr) * q];
        tri(glass, P(s, yr, 0.06), P(a[0], a[1], 0.06), P(b[0], b[1], 0.06), [0, 0], [1, 0], [1, 1]);
        quad(frameMat, P(ia[0], ia[1], 0.13), P(a[0], a[1], 0.13), P(b[0], b[1], 0.13), P(ib[0], ib[1], 0.13));
        quad(frameMat, P(a[0], a[1], 0.13), P(a[0], a[1], 0), P(b[0], b[1], 0), P(b[0], b[1], 0.13));
      }
    } else plate(frameMat, w, s - r, s + r, y0 + h - bar, y0 + h, 0, 0.13);
    quad(glass, P(s - r, y0, 0.06), P(s + r, y0, 0.06), P(s + r, yr, 0.06), P(s - r, yr, 0.06));
    const top = arch ? yr : y0 + h - bar;
    plate(frameMat, w, s - r, s - r + bar, y0, top, 0, 0.13); plate(frameMat, w, s + r - bar, s + r, y0, top, 0, 0.13);
    plate(frameMat, w, s - r + bar, s + r - bar, y0, y0 + bar, 0, 0.13);
    if (mull) plate(frameMat, w, s - bar * 0.6, s + bar * 0.6, y0 + bar, arch ? y0 + h - bar : top, 0.05, 0.115);
    const rails = tall || 1;                                          // horizontal bars
    for (let i = 1; i <= rails; i++) { const y = y0 + (yr - y0) * i / (rails + (arch ? 0 : 1)); plate(frameMat, w, s - r + bar, s + r - bar, y - 0.04, y + 0.04, 0.05, 0.11); }
    if (sill) plate("stone", w, s - r - 0.12, s + r + 0.12, y0 - 0.16, y0 - 0.005, 0, 0.2);
  }
  const belt = (w, y, h = 0.24, m = "stone", o = 0.1, s0 = 0, s1 = w.L) => plate(m, w, s0, s1, y, y + h, 0, o);
  // An extruded wall with arched openings, listed left to right: shape in wall metres (s, y), from offset o0 to o1
  function cut(m, w, s0, s1, y0, y1, holes, o0, o1) {
    const bottom = holes.flatMap((h) => [[h[0][0], y0], ...h.slice(2).reverse(), [h[1][0], y0]]);   // each opening reaches the wall's foot
    const S = new THREE.Shape([[s0, y0], ...bottom, [s1, y0], [s1, y1], [s0, y1]].map(([a, b]) => new THREE.Vector2(a, b)));
    const g = new THREE.ExtrudeGeometry(S, { depth: o1 - o0, bevelEnabled: false }).toNonIndexed(), p = g.attributes.position;
    for (let i = 0; i < p.count; i += 3) {
      const v = [0, 1, 2].map((k) => [p.getX(i + k), p.getY(i + k), p.getZ(i + k)]);
      tri(m, ...v.map(([a, b, c]) => w.P(a, b, o0 + c)), ...v.map(([a, b, c]) => [a + c, b]));
    }
    g.dispose();
  }
  const archHole = (s, r, y0, spring, rise, n = 14) => [[s - r, y0], [s + r, y0], ...Array.from({ length: n + 1 }, (_, i) => {
    const t = Math.PI * i / n; return [s + r * Math.cos(t), spring + rise * Math.sin(t)];
  })];
  function balustrade(w, s, wd, y0, y1, o, post, m, n) {               // small balcony: floor, balusters, rail, two brackets
    plate(m, w, s - wd / 2, s + wd / 2, y0 - 0.2, y0, 0, o);
    plate(m, w, s - wd / 2, s + wd / 2, y1 - 0.13, y1, o - 0.22, o);
    for (const e of [-1, 1]) {
      plate(m, w, s + e * (wd / 2 - post / 2) - post / 2, s + e * (wd / 2 - post / 2) + post / 2, y0, y1 - 0.13, o - 0.22, o - 0.01);
      plate(m, w, s + e * wd / 2 - (e > 0 ? 0.09 : 0), s + e * wd / 2 + (e > 0 ? 0 : 0.09), y1 - 0.13, y1 - 0.02, 0, o - 0.22);
      plate(m, w, s + e * wd * 0.38 - 0.1, s + e * wd * 0.38 + 0.1, y0 - 0.55, y0 - 0.2, 0, o * 0.7);
    }
    for (let i = 1; i <= n; i++) { const q = s - wd / 2 + post + (wd - 2 * post) * (i - 0.5) / n; plate(m, w, q - 0.05, q + 0.05, y0, y1 - 0.13, o - 0.17, o - 0.06); }
  }
  const pole = (x, z, y0, y1) => { round("unit", x, z, 0.09, 0.05, y0, y1, 6, "unit"); round("unit", x, z, 0.22, 0.14, y0 - 0.15, y0 + 0.25, 8, "unit"); };

  // ================================================================ main building
  const main = begin("main-building", root);
  /*
   * The clubhouse is a mirrored plan. In frame A, "a" runs north-west to south-east along the front, 0 on the entrance's center line,
   * and "b" runs toward the front (south-west).
   */
  const A = frame(83.56, -76.40, 44), at = A.at;
  const BASE = -1.9;                                                   // walls reach down to the service court on the north-west
  const EAVE = 13.95, MID = 17.25, FLAT = 18.45;
  const CLAY = { edge: "iron", tails: "cream" };
  const FLOORS = [[8.6, 2], [5.5, 2]];                                 // pavilion windows: sill, height

  // ---- center bar, 7 windows wide
  box("stucco", A, -15.4, 15.4, -10.2, 6.7, BASE, 17.05, null);
  box("stucco", A, -15, 15, -8.2, 4.85, 17.05, FLAT, "flat");
  const front = face(at(-15.3, 6.7), at(15.3, 6.7)), back = face(at(15.3, -10.2), at(-15.3, -10.2));
  const quadA = (m, a0, b0, y0, a1, b1, y1) => quad(m, ...[[a0, b0, y0], [a1, b0, y0], [a1, b1, y1], [a0, b1, y1]].map(([a, b, y]) => { const p = at(a, b); return [p[0], y, p[1]]; }));
  quadA("clay", -14.9, 7.9, MID, 14.9, 4.9, 18.75);                    // tile skirts over the front and back
  quadA("clay", 14.9, -11.4, MID, -14.9, -8.25, 18.75);
  for (const [b0, b1, w] of [[6.7, 7.9, face(at(-14.9, 7.9), at(14.9, 7.9))], [-11.4, -10.2, face(at(14.9, -11.4), at(-14.9, -11.4))]]) {
    slab("soffit", rect(A, -14.9, 14.9, b0, b1), MID - 0.16, true);
    quad("iron", w.P(0, MID - 0.16, 0), w.P(w.L, MID - 0.16, 0), w.P(w.L, MID, 0), w.P(0, MID, 0));
    for (let s = 0.5; s < w.L; s += 0.9) plate("cream", w, s - 0.06, s + 0.06, MID - 0.36, MID - 0.165, -1.1, -0.08);
  }
  for (const [b0, b1] of [[4.55, 4.88], [-8.23, -7.9]]) {              // stucco parapets with stone caps and small stone piers
    box("stucco", A, -14.9, 14.9, b0, b1, FLAT - 0.1, 19.35, null);
    box("stone", A, -14.9, 14.9, b0 - 0.06, b1 + 0.06, 19.35, 19.5, "stone", "stone");
    for (let i = -3; i <= 3; i++) box("stone", A, i * 4.33 - 0.32, i * 4.33 + 0.32, b0 - 0.1, b1 + 0.1, 18.7, 19.72);
  }
  for (const w of [front, back]) {
    const c = w.L / 2;
    belt(w, 14.35);
    for (let i = -3; i <= 3; i++) {
      const s = c + i * 4.33, bal = Math.abs(i) < 3;
      win(w, s, 14.75, 2, 2.05, { arch: true, sill: false });
      if (bal) {                                                       // iron balconies on the middle five
        plate("stone", w, s - 1.15, s + 1.15, 14.45, 14.62, 0, 0.75);
        for (const e of [-0.85, 0.85]) plate("stone", w, s + e - 0.1, s + e + 0.1, 14.1, 14.45, 0, 0.5);
        plate("iron", w, s - 1.12, s + 1.12, 15.5, 15.56, 0.66, 0.72);
        for (let k = 0; k <= 10; k++) plate("iron", w, s - 1.12 + 2.21 * k / 10, s - 1.09 + 2.21 * k / 10, 14.62, 15.5, 0.67, 0.71);
        for (const e of [-1.12, 1.09]) plate("iron", w, s + e, s + e + 0.03, 15.5, 15.56, 0, 0.66);
      }
      win(w, s, 11.7, 2, 2, { glass: (i + 5) % 3 ? "glass" : "blind" });
      win(w, s, 8.6, 2, 2, { glass: (i + 4) % 2 ? "glass" : "blind" });
      win(w, s, 5.75, 2, 1.45);
    }
    for (const [i, o] of [[-3, 1.62], [-1, 1.63], [2, -1.68]]) for (const y of [12.05, 9]) win(w, c + i * 4.33 + o, y, 0.6, 1.5, { mull: false, bar: 0.08 });
    for (const s of [c - 6.6, c + 6.5]) plate("iron", w, s - 0.06, s + 0.06, 5.3, 16.95, 0, 0.14);   // downspouts
  }
  // Flat roof: seven exhaust fans on curbs, hatches, a line of pipe (2025 aerial)
  for (const [a, b] of [[-11, -3.6], [-11.2, 0.3], [-3.4, -3.2], [-3, 0.8], [-1.6, 2.4], [6.2, -3], [8.6, 0.6]]) {
    box("white", A, a - 0.85, a + 0.85, b - 0.85, b + 0.85, FLAT, FLAT + 0.22);
    round("unit", ...at(a, b), 0.5, 0.42, FLAT + 0.22, FLAT + 0.95, 10, "unit");
  }
  box("unit", A, -12.5, 12.5, -1.5, -1.36, FLAT + 0.1, FLAT + 0.26);
  box("dark", A, 1.6, 2.8, -5.8, -4.6, FLAT, FLAT + 0.5);

  // ---- the two cross wings: a pavilion at each end, a taller flat-roofed middle, two towers
  for (const side of [-1, 1]) {
    const S = (a0, a1, b0, b1) => rect(A, Math.min(side * a0, side * a1), Math.max(side * a0, side * a1), b0, b1);
    // Wall along side*a = "a" facing outward, and one facing the center
    const outer = (b0, b1, a) => side > 0 ? face(at(a, b1), at(a, b0)) : face(at(-a, b0), at(-a, b1));
    const inner = (b0, b1, a) => side > 0 ? face(at(a, b0), at(a, b1)) : face(at(-a, b1), at(-a, b0));
    prism("stucco", S(15.3, 29.15, -18.3, 14.9), BASE, EAVE - 0.05, null);
    prism("stucco", S(15.3, 29.15, -9.5, 6.5), EAVE - 0.05, 17.4, null);
    prism("stucco", S(21.5, 28.6, -9.5, 6.5), 17.4, 18, "flat");
    // Pavilion roofs, hipped at the outer end and running into the middle
    const hipEnd = (b, sgn) => {
      const q = 8.12, e = [[side * 14.1, b], [side * 30.35, b], [side * 30.35, b - sgn * 9.7], [side * 14.1, b - sgn * 9.7]].map((p) => at(...p));
      const t = [[side * 22.2, b - sgn * q], [side * 22.2, b - sgn * q], [side * 22.2, b - sgn * 9.7], [side * 22.2, b - sgn * 9.7]].map((p) => at(...p));
      hip("clay", e, t, EAVE, 18.1, { ...CLAY, open: [2], reach: 1.15 });
    };
    hipEnd(16.1, 1); hipEnd(-19.5, -1);
    // The middle's own tile edge, on the outer side only
    const skirt = outer(-9.5, 6.5, 30.3), wallTop = MID + 0.15;
    quad("clay", skirt.P(0, wallTop, 0), skirt.P(skirt.L, wallTop, 0), skirt.P(skirt.L, 18.1, -1.7), skirt.P(0, 18.1, -1.7));
    quad("iron", skirt.P(0, wallTop - 0.16, 0), skirt.P(skirt.L, wallTop - 0.16, 0), skirt.P(skirt.L, wallTop, 0), skirt.P(0, wallTop, 0));
    slab("soffit", S(29.15, 30.3, -9.5, 6.5), wallTop - 0.16, true);
    for (const [s, o] of [[0, -1], [skirt.L, 1]]) {                    // the skirt's triangular ends
      const a = skirt.P(s, wallTop - 0.16, 0), b = skirt.P(s, wallTop - 0.16, -1.7), c = skirt.P(s, 18.1, -1.7), z = [0, 0];
      o > 0 ? tri("stucco", a, b, c, z, z, z) : tri("stucco", b, a, c, z, z, z);
    }
    for (let s = 0.5; s < skirt.L; s += 0.9) plate("cream", skirt, s - 0.06, s + 0.06, wallTop - 0.36, wallTop - 0.165, -1.1, -0.08);
    prism("unit", S(23.4, 24.8, -5.5, -4), 18, 19); prism("unit", S(26.4, 27.3, 2.4, 3.6), 18, 18.8); prism("dark", S(24, 25.4, 2.2, 4), 18, 18.45);
    // Pavilion ends: three windows a floor
    for (const w of [face(at(side > 0 ? 15.3 : -29.15, 14.9), at(side > 0 ? 29.15 : -15.3, 14.9)), face(at(side > 0 ? 29.15 : -15.3, -18.3), at(side > 0 ? 15.3 : -29.15, -18.3))]) {
      belt(w, 11.05); belt(w, 4.75, 0.28); belt(w, 0.45, 0.2);
      for (const i of [-1, 0, 1]) {
        const s = w.L / 2 + i * 4.3;
        win(w, s, 11.4, 1.9, 2.05, { arch: true, sill: false });
        for (const [y, h] of FLOORS) win(w, s, y, 1.9, h, { glass: (i + y * 2 | 0) % 2 ? "glass" : "blind" });
        win(w, s, 0.85, 1.9, 3.3, { tall: 2, sill: false });
      }
      for (const s of [0.25, w.L - 0.25]) plate("iron", w, s - 0.06, s + 0.06, 4.8, EAVE - 0.3, 0, 0.14);
    }
    // Long outer wall, after the 2016 night photo of the north-west side
    const o = outer(-18.3, 14.9, 29.15), at0 = (b) => side > 0 ? 14.9 - b : b + 18.3;
    belt(o, 11.05); belt(o, 4.75, 0.28); belt(o, 0.45, 0.2);
    for (const b of [12.2, -15.6]) win(o, at0(b), 11.4, 1.9, 2.05, { arch: true, sill: false });
    for (const b of [5, 2.55, 0.1, -2.35, -4.8, -7.25]) win(o, at0(b), 14.6, 1.35, 2);
    for (const b of [12.2, 4.6, 1.6, -3.4, -5.6, -15.6]) win(o, at0(b), 8.6, b > 10 || b < -10 ? 1.9 : 1.1, 2, { mull: Math.abs(b) > 10 });
    for (const b of [4.8, 2, -1.2, -4, -7]) win(o, at0(b), 11.5, 1.1, 1.75, { mull: false });
    for (const b of [12.2, 6.6, 2.6]) win(o, at0(b), 5.5, 1.9, 2);
    plate("iron", o, at0(11.2), at0(11.2) + 1.9, 3.1, 4, 0, 0.07);
    // Walls that look at the entrance court and the lake court
    for (const [b0, b1] of [[6.7, 14.9], [-18.3, -10.2]]) {
      const w = inner(b0, b1, 15.3), s = w.L / 2;
      belt(w, 11.05); win(w, s, 11.4, 1.5, 2, { arch: true, sill: false });
      for (const [y, h] of FLOORS) win(w, s, y, 1.5, h);
    }
    // Towers: arched window over a stone balcony on each side, tile hip roof, flagpole
    for (const b of [3.6, -6.8]) {
      const T = (h0, h1) => S(17.5 - h0, 17.5 + h0, b - h1, b + h1);
      prism("stucco", T(2.55, 2.55), 16.6, 22.95, null);
      const [cx, cz] = at(side * 17.5, b);
      hip("clay", T(3.62, 3.62), Array(4).fill([cx, cz]), 23.1, 25, { ...CLAY, reach: 1 });
      pole(cx, cz, 25, 33);
      const q = ordered(T(2.55, 2.55));
      q.forEach((p, i) => {
        const w = face(p, q[(i + 1) % 4]), mid = [(p[0] + q[(i + 1) % 4][0]) / 2, (p[1] + q[(i + 1) % 4][1]) / 2];
        const da = (mid[0] - cx) * A.c + (mid[1] - cz) * A.s, db = -(mid[0] - cx) * A.s + (mid[1] - cz) * A.c;
        if (Math.abs(db) > 1 && Math.sign(db) !== (b > 0 ? 1 : -1)) return;   // the sides facing the other tower stay plain
        win(w, w.L / 2, 19.9, 2, 2.7, { arch: true, tall: 2, sill: false });
        balustrade(w, w.L / 2, 2.7, 18.85, 19.75, 0.62, 0.22, "stone", 8);
      });
    }
    prism("stucco", S(15.6, 19.4, -4.25, 1.05), 17.4, 20.9, null);     // lower link between the towers
    hip("clay", S(14.7, 20.3, -4.25, 1.05), [[side * 17.45, -4.25], [side * 17.55, -4.25], [side * 17.55, 1.05], [side * 17.45, 1.05]].map((p) => at(...p)), 21, 22.2, { edge: "iron", open: [0, 2], cap: false });
  }
  round("unit", ...at(-15.9, 4.9), 0.75, 0.42, 24.1, 25.6, 12, "iron");  // the metal flue beside the west front tower's peak

  // ---- one-story entrance range between the front pavilions
  box("stucco", A, -15.3, 15.3, 6.7, 14.3, 0, 4.95, "flat");
  box("clay", A, -15.2, 15.2, 13.75, 14.6, 4.95, 5.3, "clay", "clay");
  box("stucco", A, -6.6, 6.6, 14.3, 17.0, 0, 4.9, "flat");
  box("stucco", A, -5, 5, 16.6, 17.05, 4.9, 6, "soffit");                // the wall above the doors, up to the porte-cochere ceiling
  const ent = face(at(-6.6, 17), at(6.6, 17)), low = face(at(-15.3, 14.3), at(15.3, 14.3));
  for (const i of [-1, 0, 1]) {                                        // cream-framed doors with glass over them
    const s = 6.6 + i * 3.55;
    quad("glass", ent.P(s - 1.6, 0.2, 0.06), ent.P(s + 1.6, 0.2, 0.06), ent.P(s + 1.6, 4.4, 0.06), ent.P(s - 1.6, 4.4, 0.06));
    for (const k of [0, 1, 2, 3, 4]) plate("cream", ent, s - 1.65 + k * 0.8, s - 1.55 + k * 0.8, 0.1, 4.45, 0, 0.16);
    for (const [y, h] of [[0.1, 0.3], [2.5, 0.28], [4.3, 0.2]]) plate("cream", ent, s - 1.55, s + 1.55, y, y + h, 0, 0.14);
    for (const y of [0.85, 1.4, 1.95, 3.35, 3.85]) plate("cream", ent, s - 1.55, s + 1.55, y, y + 0.05, 0, 0.1);
    for (const k of [0.5, 1.5, 2.5, 3.5]) plate("cream", ent, s - 1.62 + k * 0.8, s - 1.57 + k * 0.8, 0.4, 4.3, 0, 0.1);
  }
  for (const s of [2.2, 6, 24.6, 28.4]) win(low, s, 0.85, 2, 3.2, { tall: 1 });
  box("stone", A, -1.95, 1.95, 7.4, 11.3, 4.95, 5.25);                 // skylight
  { const p = at(-0.0, 9.35); hip("skylight", rect(A, -1.8, 1.8, 7.55, 11.15), Array(4).fill(p), 5.42, 6.5, { edge: "copper" }); }
  for (const [a, b] of [[-11.5, 8.8], [-10.3, 10.8]]) round("unit", ...at(a, b), 0.35, 0.3, 4.95, 5.5, 8, "unit");

  // ---- porte-cochere: three front arches on two black marble columns, one arch each side, tile hip roof
  const HP = 5.35, W0 = 6.65;
  const pf = face(at(-W0, 27), at(W0, 27)), pb = face(at(W0, 18.4), at(-W0, 18.4)), ps = [face(at(-W0, 18.4), at(-W0, 27)), face(at(W0, 27), at(W0, 18.4))];
  for (const w of [pf, pb]) {
    cut("stucco", w, 1.6, 2 * W0 - 1.6, 4.1, 6.05, [-1, 0, 1].map((i) => archHole(W0 + i * 3.55, 1.5, 4.12, 4.13, 1.5)), -0.75, 0);
    for (const s of [0, 2 * W0 - 1.6]) { plate("stucco", w, s, s + 1.6, 0.3, 6.05, -1.6, 0); plate("stone", w, s - 0.1, s + 1.7, 0, 0.3, -1.7, 0.1); belt(w, 4.05, 0.14, "stucco", 0.08, s, s + 1.6); }
    for (const e of [-1, 1]) {
      const p = w.P(W0 + e * 1.775, 0, -0.38), q = frame(p[0], p[2], 44);
      box("stone", q, -0.38, 0.38, -0.38, 0.38, 0, 0.32); round("marble", p[0], p[2], 0.25, 0.22, 0.32, 3.7, 12);
      box("stone", q, -0.3, 0.3, -0.3, 0.3, 3.7, 3.9, null, "stone"); box("stone", q, -0.36, 0.36, -0.37, 0.37, 3.9, 4.16);
    }
  }
  for (const w of ps) cut("stucco", w, 1.6, w.L - 1.6, 3.2, 6.05, [archHole(w.L / 2, 2.6, 3.22, 3.23, 2.35)], -0.75, 0);
  hip("clay", rect(A, -7.7, 7.7, 17.4, 28.1), [[-2.35, 22.75], [2.35, 22.75], [2.35, 22.75], [-2.35, 22.75]].map((p) => at(...p)), 6.2, 8.4, { ...CLAY, reach: 1 });

  // ---- low wings. World plan points come from the aerial; heights from the LiDAR
  /*
   * A hip-roofed hall with rows of windows. "ev" is the eave outline, "tp" the matching ridge or flat top. Walls stand "inset" in from
   * the eave. "sides" picks the wall edges that get windows.
   */
  function insetPoly(pts, d) {
    const o = ordered(pts), n = o.length;
    return o.map((p, i) => {
      const a = o[(i + n - 1) % n], b = o[(i + 1) % n], e = [p[0] - a[0], p[1] - a[1]], f = [b[0] - p[0], b[1] - p[1]], le = Math.hypot(...e), lf = Math.hypot(...f);
      const n1 = [e[1] / le, -e[0] / le], n2 = [f[1] / lf, -f[0] / lf], k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
      return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
    });
  }
  function hall(ev, tp, y0, y1, base, { flat = null, w = 2.3, sill = 1.4, h = 4.6, gap = 3.4, skip = [], cellar = null, inset = 1 } = {}) {
    if (ordered(ev) !== ev) { ev = [...ev].reverse(); tp = [...tp].reverse(); }
    hip("clay", ev, tp, y0, y1, { ...CLAY, flat, reach: inset - 0.05 });
    const p = insetPoly(ev, inset);
    prism("stucco", p, base, y0 - 0.1, null);
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length], f = face(a, b);
      belt(f, sill - 0.42, 0.22);
      const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
      if (f.L < w + 0.7 || skip.some(([x, z, r]) => Math.hypot(mx - x, mz - z) < r)) return;
      const n = Math.max(1, Math.floor((f.L - 0.6) / gap));
      for (let k = 0; k < n; k++) {
        const s = f.L / 2 + (k - (n - 1) / 2) * gap;
        win(f, s, sill, w, h, { arch: true, tall: 3, sill: false });
        if (cellar !== null) win(f, s, cellar, 1.5, 0.8, { sill: false, mull: true });
      }
    });
  }
  // Dining room (north-west): an eight-sided hall with a flat-topped roof
  hall([[20, -117.7], [20.3, -113.2], [29.8, -104.5], [34.5, -104.7], [50, -120], [55.2, -126.1], [55.2, -131.3], [46.5, -139.8], [40.7, -139.8]],
    [[25.5, -117.1], [25.3, -116], [31.3, -109.7], [33.2, -109.7], [45.6, -122.6], [50, -127.4], [50, -129], [44.2, -134.8], [42.6, -134.8]],
    8.3, 11.6, BASE, { flat: "flat", sill: 1.7, h: 5.3, cellar: 0.05, w: 2.5, gap: 3.5 });
  { const f = frame(37.5, -122.3, 44); box("unit", f, -0.8, 0.8, -0.8, 0.8, 11.6, 12.5, "white"); box("unit", f, -4.5, -3.4, 0.6, 1.6, 11.6, 12.1, "white"); }
  prism("stucco", [[49.2, -118.9], [53, -115.2], [48.8, -111.2], [45, -114.9]], BASE, 5.3, "flat");   // flat links to the next pavilion
  prism("stucco", [[45, -114.9], [48.8, -111.2], [45.6, -107.6], [41.2, -111.6]], BASE, 7.4, "flat");
  prism("unit", [[47.4, -119], [49, -117.4], [48, -116.4], [46.4, -118]], 5.3, 8.9);
  hall([[54.6, -116.1], [65.9, -105.5], [56.2, -94.6], [45.1, -105.6]], [[54.4, -106.1], [56.8, -104.3], [56.8, -104.3], [54.4, -106.1]], 7, 10.6, BASE, { sill: 1.4, h: 4.2, cellar: -0.3, w: 2.2, gap: 3.8, skip: [[61, -100, 3]] });
  // South-east pavilion
  hall([[113.3, -60.6], [124.7, -49.4], [114.6, -39], [103.2, -50.3]], [[112.5, -50.7], [115, -48.7], [115, -48.7], [112.5, -50.7]], 6.2, 9.2, -0.3, { sill: 1.1, h: 3.8, w: 2, gap: 3.6 });
  prism("stucco", [[110.9, -61], [112.6, -59.4], [105, -51.6], [103.4, -53.2]], -0.3, 5.6, "flat");
  // Solarium (north-east) and the flat roofs round it; the ground there is about 1 m above the entrance
  hall([[88.5, -94.2], [102, -108], [105.9, -108], [114.6, -99.7], [114.3, -96.5], [101.1, -82.3]], [[100.95, -94.35], [104.5, -98], [104.5, -98], [104.5, -98], [104.5, -98], [100.95, -94.35]],
    6.9, 10.1, 0, { sill: 1.7, h: 4.4, w: 2.5, gap: 3.15, skip: [[94.8, -88.2, 3]] });
  box("stucco", A, -15.3, 15.3, -16.9, -10.2, 0, 5.8, "flat");
  prism("stucco", [[88.6, -96.4], [97.2, -105.4], [99, -103.6], [90.4, -94.7]], 0, 5.75, "flat");
  prism("stucco", [[102.4, -80.7], [104.2, -79.2], [112.8, -89.2], [111, -91]], 0, 5.75, "flat");
  const lake = face(at(15.2, -16.9), at(-15.2, -16.9));
  for (const s of [2.2, 5.4, 25, 28.2]) win(lake, s, 1.2, 2, 3.6, { tall: 2, sill: false });

  // ================================================================ colonnades: covered walks from the front pavilions to the gate drive
  begin("colonnades", main);
  const DECK = 4.42;
  const column = (a, b, r = 0.36) => {
    const [x, z] = at(a, b), f = frame(x, z, 44);
    box("stone", f, -0.5, 0.5, -0.5, 0.5, -0.4, 0.3); round("column", x, z, r + 0.05, r - 0.04, 0.3, 3.5, 9);
    box("column", f, -r - 0.06, r + 0.06, -r - 0.06, r + 0.06, 3.5, 3.72, "column", "column");
  };
  // A straight run: white roof, green beams along it, rafters across with their tails showing
  function walk(a0, a1, b0, b1, along) {
    const inA = 0.55, R = (p0, p1, q0, q1, y0, y1, m, u) => box(m, A, p0, p1, q0, q1, y0, y1, m, u);
    box("green", A, a0, a1, b0, b1, DECK - 0.14, DECK - 0.03, null, "green"); box("white", A, a0 + 0.06, a1 - 0.06, b0 + 0.06, b1 - 0.06, DECK - 0.03, DECK + 0.05);
    if (along === "b") {
      for (const p of [a0 + inA, a1 - inA]) R(p - 0.13, p + 0.13, b0, b1, 3.72, 4.05, "green", "green");
      for (let q = b0 + 0.4; q < b1 - 0.1; q += 0.95) R(a0 - 0.3, a1 + 0.3, q - 0.06, q + 0.06, 4.06, 4.26, "green", "green");
    } else {
      for (const q of [b0 + inA, b1 - inA]) R(a0, a1, q - 0.13, q + 0.13, 3.72, 4.05, "green", "green");
      for (let p = a0 + 0.4; p < a1 - 0.1; p += 0.95) R(p - 0.06, p + 0.06, b0 - 0.1, b1 + 0.3, 4.06, 4.26, "green", "green");
    }
  }
  const G0 = 28.3, G1 = 40.3, IN = 19.75, OUT = 24.4;                  // the raised arch over the side drive; the walk's two edges
  for (const side of [-1, 1]) {
    const lo = Math.min(side * IN, side * OUT), hi = Math.max(side * IN, side * OUT);
    walk(side > 0 ? 7.9 : -IN, side > 0 ? IN : -7.9, 15.1, 19.3, "a");  // in front of the building, beside the porte-cochere
    walk(lo, hi, 15.1, G0, "b"); walk(lo, hi, G1, 127.9, "b");
    for (const a of [9.2, 10.2, 14.2, 15.2]) column(side * a, 18.6);
    const rows = [20.3, 23.85];
    for (const a of rows) {
      for (const b of [18.6, 23.2, 27.75, 40.85]) column(side * a, b);
      for (let i = 1; i <= 20; i++) column(side * a, 40.85 + i * 4.3);
    }
    /*
     * The segmental arch: two green lattice trusses carry a curved roof (LiDAR top 6.6 m). Points run along b.
     */
    const N = 16, half = (G1 - G0) / 2, rise = 2.15, R0 = (half * half + rise * rise) / (2 * rise);
    const arc = (i, off) => { const b = -half + 2 * half * i / N, y = Math.sqrt(R0 * R0 - b * b) - (R0 - rise); return [(G0 + G1) / 2 + b * (1 + off / R0), DECK + y + off]; };
    const V = (a, [b, y]) => { const p = at(a, b); return [p[0], y, p[1]]; };
    // A bar from one side point to the next, "d" thick up and down and "t" wide across
    const strip = (m, a0, a1, p, q, d) => {
      const lowP = [p[0], p[1] - d], lowQ = [q[0], q[1] - d];
      quad(m, V(a0, q), V(a0, p), V(a1, p), V(a1, q)); quad(m, V(a0, lowP), V(a0, lowQ), V(a1, lowQ), V(a1, lowP));
      quad(m, V(a1, lowP), V(a1, lowQ), V(a1, q), V(a1, p)); quad(m, V(a0, lowQ), V(a0, lowP), V(a0, p), V(a0, q));
    };
    for (let i = 0; i < N; i++) {
      strip("white", lo, hi, arc(i, 0.05), arc(i + 1, 0.05), 0.07);
      strip("green", lo - 0.02, hi + 0.02, arc(i, -0.08), arc(i + 1, -0.08), 0.1);
      const m = [(arc(i, -0.3)[0] + arc(i + 1, -0.3)[0]) / 2, 0];
      box("green", A, lo - 0.28, hi + 0.28, m[0] - 0.05, m[0] + 0.05, (arc(i, -0.42)[1] + arc(i + 1, -0.42)[1]) / 2, (arc(i, -0.2)[1] + arc(i + 1, -0.2)[1]) / 2, "green", "green");
      for (const a of rows) {
        const x = side * a;
        strip("green", x - 0.07, x + 0.07, arc(i, -0.45), arc(i + 1, -0.45), 0.13); strip("green", x - 0.07, x + 0.07, arc(i, -0.95), arc(i + 1, -0.95), 0.13);
        const p = arc(i, i % 2 ? -0.5 : -0.98), q = arc(i + 1, i % 2 ? -0.98 : -0.5);
        strip("green", x - 0.035, x + 0.035, p, q, 0.08);               // lattice
      }
    }
    // The end by the gate drive: a short step in, then a quarter circle (OpenStreetMap outline)
    const k = side, end = [[OUT, 127.9], [OUT, 132.7], [20.4, 132.7]].concat(Array.from({ length: 9 }, (_, i) => [8.7 + 9.6 * Math.cos((14 + 76 * i / 8) * Math.PI / 180), 130.6 + 9.3 * Math.sin((14 + 76 * i / 8) * Math.PI / 180)]),
      Array.from({ length: 9 }, (_, i) => [8.7 + 6.6 * Math.cos((90 - 72 * i / 8) * Math.PI / 180), 130.6 + 4.9 * Math.sin((90 - 72 * i / 8) * Math.PI / 180)]), [[15.9, 127.9]]).map(([a, b]) => at(k * a, b));
    prism("green", end, DECK - 0.36, DECK - 0.03, null, "green"); prism("white", insetPoly(end, 0.06), DECK - 0.03, DECK + 0.05);
    for (const [a, b] of [[23.6, 128.6], [23.6, 131.9], [20.4, 131.9], [16.7, 128.7], [17.3, 133.3], [15, 136.4], [12.2, 138.4], [9.3, 139.1], [14.6, 132.9], [12.4, 135.2], [9.3, 136.2]]) column(k * a, b);
  }

  // ================================================================ gate house (its ground is 0.26 m below the entrance)
  begin("gate-house", root, -0.26);
  const G = frame(-102.45, 119.45, 43.4), gt = G.at;                    // a: along the archway, north-west to south-east; b: toward the crossing
  const GB = -0.2;
  // ---- the archway between the towers
  const gf = face(gt(-5.1, 2.62), gt(5.1, 2.62)), gr = face(gt(5.1, -2.62), gt(-5.1, -2.62));
  for (const w of [gf, gr]) {
    cut("gateStucco", w, 0, 10.2, GB, 6.05, [archHole(5.1, 4.7, GB, 4.1, 0.62, 18)], -0.5, 0);
    for (const e of [-5, 5]) plate("green", w, 5.1 + e - 0.07, 5.1 + e + 0.07, 0, 5.9, 0, 0.15);                    // downspouts
    for (const e of [-4.75, 4.75]) { plate("green", w, 5.1 + e - 0.12, 5.1 + e + 0.12, 4.9, 5.95, 0, 0.45); }        // brackets
  }
  box("soffit", G, -5.05, 5.05, -2.1, 2.1, 5.0, 5.2, null, "wood");
  for (const s of [-1, 1]) {                                            // open iron gates folded back against the passage walls
    for (let i = 0; i < 12; i++) box("iron", G, s * 4.45 - 0.03, s * 4.45 + 0.03, -1.9 + i * 0.32, -1.84 + i * 0.32, 0, 3.6);
    for (const y of [0.2, 1.8, 3.5]) box("iron", G, s * 4.45 - 0.025, s * 4.45 + 0.025, -1.95, 1.72, y, y + 0.08);
  }
  const RIDGE = 7.95, GE = 6.2;                                         // tile gable roof, a little proud of the towers on both sides
  for (const e of [1, -1]) {
    const P = (a, b, y) => { const p = gt(e * a, e * b); return [p[0], y, p[1]]; };
    quad("clay", P(-5.75, 3.45, GE), P(5.75, 3.45, GE), P(5.75, 0, RIDGE), P(-5.75, 0, RIDGE));
    quad("soffit", P(5.75, 3.45, GE - 0.14), P(-5.75, 3.45, GE - 0.14), P(-5.75, 0, RIDGE - 0.14), P(5.75, 0, RIDGE - 0.14));
    for (const a of [-5.75, 5.75]) { const p = [P(a, 3.45, GE - 0.14), P(a, 3.45, GE), P(a, 0, RIDGE), P(a, 0, RIDGE - 0.14)]; a > 0 ? quad("clay", ...p) : quad("clay", ...p.reverse()); }
    const w = face(gt(e * -5.85, e * 3.45), gt(e * 5.85, e * 3.45));
    plate("green", w, 0, w.L, GE - 0.16, GE + 0.02, -0.02, 0.14);        // gutter
    for (let s = 0.6; s < w.L; s += 0.6) plate("wood", w, s - 0.05, s + 0.05, GE - 0.3, GE - 0.15, -0.75, -0.04);
  }
  box("clay", G, -5.1, 5.1, -0.14, 0.14, RIDGE - 0.06, RIDGE + 0.09);
  {                                                                     // eyebrow vent in weathered copper, on the front slope
    const n = 12, y = (b) => RIDGE - (RIDGE - GE) * b / 3.45, b0 = 2.0, V = (a, h, b) => { const p = gt(a, b); return [p[0], h, p[1]]; };
    const bump = (i) => [-1.6 + 3.2 * i / n, 0.72 * Math.sin(Math.PI * i / n) ** 1.4];
    for (let i = 0; i < n; i++) {
      const [a, h] = bump(i), [c, g] = bump(i + 1), back = (q) => b0 - q / 0.507 - 0.05;
      quad("copper", V(a, y(b0) + h + 0.07, b0 + 0.12), V(c, y(b0) + g + 0.07, b0 + 0.12), V(c, y(b0) + g + 0.07, back(g)), V(a, y(b0) + h + 0.07, back(h)));
      quad("wood", V(a, y(b0) - 0.02, b0), V(c, y(b0) - 0.02, b0), V(c, y(b0) + g + 0.05, b0), V(a, y(b0) + h + 0.05, b0));
    }
    box("copper", G, -1.75, 1.75, b0, b0 + 0.16, y(b0) - 0.12, y(b0) + 0.06);
  }
  const small = { frameMat: "green", tall: 2, bar: 0.08, glass: "blind" };   // green-framed small-paned window
  // ---- two towers with open lookouts, wood balconies and paired brackets
  for (const s of [-1, 1]) {
    const T = frame(...gt(s * 7.5, 0), 43.4), h = 2.45, c = 1.46;
    box("gateStucco", T, -h, h, -h, h, GB, 8.3, "dark");
    for (const p of [-1, 1]) for (const q of [-1, 1]) box("gateStucco", T, Math.min(p * h, p * (h - c)), Math.max(p * h, p * (h - c)), Math.min(q * h, q * (h - c)), Math.max(q * h, q * (h - c)), 8.3, 10.05, null);
    box("gateStucco", T, -h, h, -h, h, 10.05, 10.62, null, "void");
    hip("clay", rect(T, -3.4, 3.4, -3.4, 3.4), Array(4).fill(T.at(0, 0)), 10.75, 12.4, { edge: "wood", tails: "wood" });
    pole(...T.at(0, 0), 12.4, 17.9);
    const q = [[-h, h], [h, h], [h, -h], [-h, -h]].map((p) => T.at(...p));
    q.forEach((p, i) => {
      const w = face(p, q[(i + 1) % 4]), m = w.L / 2;
      balustrade(w, m, 2.75, 8.35, 9.3, 0.62, 0.2, "wood", 8);
      for (const k of [-0.65, 0, 0.65]) plate("wood", w, m + k - 0.07, m + k + 0.07, 7.75, 8.15, 0, 0.42);
      for (const k of [-2.05, -1.6, 1.6, 2.05]) { plate("wood", w, m + k - 0.08, m + k + 0.08, 9.35, 10.45, 0, 0.18); plate("wood", w, m + k - 0.07, m + k + 0.07, 10.05, 10.45, 0.18, 0.62); }
      if (i === 0) {                                                    // toward the crossing: window with a small iron balcony
        win(w, m, 4.65, 1.25, 1.65, small);
        plate("iron", w, m - 0.85, m + 0.85, 4.3, 4.36, 0, 0.4); plate("iron", w, m - 0.85, m + 0.85, 4.95, 4.99, 0.36, 0.4);
        for (let k = 0; k <= 8; k++) plate("iron", w, m - 0.85 + k * 0.21, m - 0.83 + k * 0.21, 4.36, 4.95, 0.36, 0.39);
        win(w, m, 1.1, 1.1, 1.5, small);
      }
    });
  }
  // ---- the wings: two stories beside the towers, then one
  const SH = { edge: "green", tails: "wood", reach: 0.75 };
  // A blind arched panel in the street wall: a raised rim round a darker field
  function blindArch(w, s, y0, wd, h) {
    const r = wd / 2, yr = y0 + h - r;
    const P = w.P, pts = [[s + r, y0], ...Array.from({ length: ARC + 1 }, (_, i) => [s + r * Math.cos(Math.PI * i / ARC), yr + r * Math.sin(Math.PI * i / ARC)]), [s - r, y0]];
    quad("gatePanel", P(s - r, y0, 0.05), P(s + r, y0, 0.05), P(s + r, yr, 0.05), P(s - r, yr, 0.05));
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b] = [pts[i], pts[i + 1]], o = (p) => p[1] <= yr ? [s + Math.sign(p[0] - s) * (r + 0.13), p[1]] : [s + (p[0] - s) * (1 + 0.13 / r), yr + (p[1] - yr) * (1 + 0.13 / r)], c = o(a), d = o(b);
      if (i > 0 && i < pts.length - 2) tri("gatePanel", P(s, yr, 0.05), P(...a, 0.05), P(...b, 0.05), [0, 0], [1, 0], [1, 1]);
      quad("gateStucco", P(...a, 0.11), P(...c, 0.11), P(...d, 0.11), P(...b, 0.11));
      quad("gateStucco", P(...c, 0.11), P(...c, 0), P(...d, 0), P(...d, 0.11)); quad("gateStucco", P(...a, 0.05), P(...a, 0.11), P(...b, 0.11), P(...b, 0.05));
    }
  }
  const H1 = 6.15, H2 = 9.4, L1 = 4.15, L2 = 6.1;                       // two-story eave and top; one-story eave and top
  // North wing, along South Shore Dr
  hip("shake", [[-115.1, 96.2], [-115.1, 109.6], [-111.6, 113.4], [-106.8, 114.6], [-102.4, 112.2], [-95.2, 104.8], [-95.2, 96.2]],
    [[-108.8, 102.7], [-108.8, 107.2], [-108.6, 107.8], [-106.9, 109], [-106, 108.4], [-101.2, 103.2], [-101.2, 102.7]], H1, H2, { ...SH, flat: "dark" });
  prism("gateStucco", [[-114.3, 97], [-114.3, 109.3], [-110.8, 113], [-106.8, 113.8], [-102.6, 111], [-96, 104.4], [-96, 97]], GB, H1 - 0.1, null);
  hip("shake", [[-115.5, 80.6], [-115.5, 97.08], [-95.1, 97.08], [-95.1, 80.6]], [[-111.8, 84.1], [-111.8, 97.08], [-98.8, 97.08], [-98.8, 84.1]], L1, L2, { ...SH, flat: "white", open: [1] });
  prism("gateStucco", [[-114.7, 81.4], [-114.7, 97], [-95.9, 97], [-95.9, 81.4]], GB, L1 - 0.1, null);
  const nw2 = face([-114.3, 97], [-114.3, 109.3]), nw1 = face([-114.7, 81.4], [-114.7, 97]);
  for (const s of [2, 5.9, 9.8]) { win(nw2, s, 4.2, 1.3, 1.35, small); blindArch(nw2, s, 0.35, 1.5, 2.7); }
  for (const s of [2, 5.8, 9.6, 13.4]) blindArch(nw1, s, 0.35, 1.5, 2.7);
  // East wing, along 71st St
  hip("shake", [[-89.1, 111.2], [-79.4, 111.2], [-79.4, 130.9], [-91.5, 130.9], [-95, 128], [-97.2, 124.8], [-95.8, 118.3]].reverse(),
    [[-87, 116.6], [-85.8, 117.2], [-85.8, 125.3], [-88.6, 125.1], [-91.2, 124.3], [-91.8, 123.4], [-91, 121.9]].reverse(), H1, H2, { ...SH, flat: "dark" });
  prism("gateStucco", [[-88.8, 112], [-80.2, 112], [-80.2, 130.1], [-91.2, 130.1], [-94.4, 127.4], [-96.6, 124.8], [-95, 118.5]], GB, H1 - 0.1, null);
  hip("shake", [[-80.28, 111], [-80.28, 130.9], [-63.2, 130.9], [-63.2, 111]], [[-80.28, 114.8], [-80.28, 127], [-67, 127], [-67, 114.8]], L1, L2, { ...SH, flat: "dark", open: [0] });
  prism("gateStucco", [[-80.2, 111.8], [-80.2, 130.1], [-64, 130.1], [-64, 111.8]], GB, L1 - 0.1, null);
  const sw2 = face([-91.2, 130.1], [-80.2, 130.1]), sw1 = face([-80.2, 130.1], [-64, 130.1]);
  for (const s of [2, 5.5, 9]) { win(sw2, s, 4.2, 1.3, 1.35, small); blindArch(sw2, s, 0.35, 1.5, 2.7); }
  for (const s of [2.4, 6.3, 10.2, 14]) blindArch(sw1, s, 0.35, 1.5, 2.7);
  // Between tower and wing, facing the crossing: one upper window each
  win(face([-114.3, 109.3], [-110.8, 113]), 1.6, 4.4, 1.2, 1.3, small); win(face([-94.4, 127.4], [-91.2, 130.1]), 2.3, 4.4, 1.2, 1.3, small);
  // Walls along the drive: garage doors and small windows (the photo shows one teal garage door; the rest is assumed)
  const dn = face([-102.6, 111], [-96, 104.4]), de = face([-88.8, 112], [-95, 118.5]);
  for (const w of [dn, de]) {
    plate("door", w, 2.2, 5.4, 0, 2.7, 0, 0.08); for (const y of [0.6, 1.2, 1.8, 2.4]) plate("green", w, 2.2, 5.4, y, y + 0.05, 0.08, 0.14);
    plate("shake", w, 1.8, 5.8, 3.05, 3.2, 0, 0.9); plate("wood", w, 1.9, 5.7, 2.92, 3.04, 0, 0.8);
    win(w, 3.8, 4.2, 1.2, 1.35, small);
  }
  for (const [w, n] of [[face([-80.2, 112], [-88.8, 112]), 2], [face([-64, 111.8], [-80.2, 111.8]), 4], [face([-95.9, 97], [-95.9, 81.4]), 4], [face([-95.9, 81.4], [-114.7, 81.4]), 4]])
    for (let i = 0; i < n; i++) win(w, w.L * (i + 0.5) / n, 1.2, 1.2, 1.5, small);
  // Chimneys, dark patches and skylights on the wing roofs (aerial and LiDAR)
  const N0 = frame(0, 0, 0);
  const chimney = (x, z, a, b, y0, y1) => { box("gateStucco", N0, x - a, x + a, z - b, z + b, y0, y1, null); box("gateStucco", N0, x - a - 0.1, x + a + 0.1, z - b - 0.1, z + b + 0.1, y1, y1 + 0.18, "dark", "gateStucco"); round("unit", x, z, 0.24, 0.24, y1 + 0.18, y1 + 0.6, 8, "unit"); };
  chimney(-113.2, 104.6, 0.65, 0.85, 5.6, 9.9); chimney(-108.9, 98.3, 0.5, 0.5, 6, 9.3); chimney(-102.1, 98.3, 0.5, 0.5, 6, 9.3);
  for (const [x, z] of [[-106.4, 104.6], [-88.2, 122.2]]) { box("copper", N0, x - 0.9, x + 0.9, z - 0.8, z + 0.8, H2, H2 + 0.25); hip("skylight", rect(N0, x - 0.8, x + 0.8, z - 0.7, z + 0.7), Array(4).fill([x, z]), H2 + 0.45, H2 + 0.9, { edge: "copper" }); }
  round("white", -76, 121, 0.35, 0.3, L2, L2 + 0.5, 8, "white");
  // Low shed beyond the 71st St wing: stucco street wall with a stone cap, white roof
  prism("gateStucco", [[-64, 123.2], [-64, 129.2], [-43, 129], [-43, 123]], GB, 2.65, "white");
  prism("gateStucco", [[-64, 129.25], [-64, 129.6], [-43, 129.4], [-43, 129.05]], GB, 2.85, null);
  prism("stone", [[-63.95, 129.17], [-63.95, 129.68], [-43, 129.48], [-43, 128.97]], 2.85, 3, "stone", "stone");

  // ---------------------------------------------------------------- one mesh per material in each group
  for (const [g, b] of groups) for (const [m, q] of Object.entries(b)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.t, 2));
    const mesh = new THREE.Mesh(geo, M[m]);
    mesh.name = g.name + "-" + m; mesh.castShadow = mesh.receiveShadow = true;
    g.add(mesh);
  }
  return root;
}
