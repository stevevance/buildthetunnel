/*
 * The Heritage at Millennium Park, 130 N Garland Ct, Chicago: a 57-story apartment tower by Solomon Cordwell Buenz, finished in 2005,
 * behind four old fronts on Wabash Ave. Drawn as it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 181.12 m NAVD88 (the sidewalk).
 *
 * Measured: the outline (OpenStreetMap way 147397547 and its three parts); top 192.0, penthouse 190.0, tower roof 181.3, south wing 90.3
 *   and its stair 94.0, podium 33.3, pool house 38.2 (2018 and 2022 LiDAR).
 * From the Planned Development 787 drawings: the curves and the south wing's bent face, the shapes and heights of the Wabash fronts, and the
 *   podium's openings. Counted on photos: 49 floors above the podium, bays, belts, balcony stacks, crown, penthouse.
 * Assumed: the colors of the three southern Wabash fronts, storefront divisions, planting, furniture, roof equipment, aging. All of it, and
 *   every source, is in heritage-130-n-garland.md. 53,351 triangles and 22 materials.
 */
export const HERITAGE_130_N_GARLAND_CENTRE = [-87.625763, 41.884001];
export const HERITAGE_130_N_GARLAND_BBOX = [-87.62614, 41.88359, -87.62542, 41.88444];   // W, S, E, N
const KZ = 111070, CENTRE = HERITAGE_130_N_GARLAND_CENTRE;
const OUTLINE = [[-87.6260719, 41.8843928], [-87.6257481, 41.8843917], [-87.6257191, 41.8843891], [-87.6256478, 41.8843865], [-87.6255526, 41.884377], [-87.6254712, 41.8843689], [-87.6254652, 41.8841954], [-87.6254621, 41.8841073], [-87.6254542, 41.883665], [-87.6254571, 41.8836595], [-87.6254538, 41.8836092], [-87.6260475, 41.8836083], [-87.6260719, 41.8843928]];
export const HERITAGE_130_N_GARLAND_OSM = [147397547, 686199648, 686199649, 686199650];

const shift = (origin) => [(CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - CENTRE[1]) * KZ];
// The ground the model covers, sidewalks included, as one flat closed ring round origin
export function heritage130NGarlandSite(origin = CENTRE) {
  const [ox, oz] = shift(origin);
  return [[[-30.4, -47.8], [6.2, -47.3], [25.9, -45.2], [27.3, 43.6], [-28.3, 43.7], [-30.4, -47.8]].flatMap(([x, z]) => [x + ox, z + oz])];
}
// For the map's `replaces`: the OpenStreetMap building this model stands for (its parts lie inside), as a flat closed ring
export function heritage130NGarlandBuildingFootprints(origin = CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [OUTLINE.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ])];
}

// ---------- heights ----------
const POD = 33.3, BASE = 33, FL = 148.3 / 49, lv = (k) => BASE + k * FL;   // k = 0 is level 9; 19 the south wing's roof, 49 the tower's
const ROOF = lv(49), WING = lv(19), PEN = 190, TOP = 192;
const CREAM = 0xd9cfbf, GRAY = 0x8b8475, DARK = 0x3f4442;

const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };

/* A wall surface, 4 x 4 m a tile: courses with slight differences in tone, faint joints and soft grime */
function masonry(THREE, rgb, rows, cols, vary, joint, grime) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const g = c.getContext("2d"), css = (k) => `rgb(${rgb.map((v) => Math.round(Math.min(255, v * k))).join(",")})`, H = 256 / rows, W = 256 / cols;
  g.fillStyle = css(joint); g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < rows; r++) for (let i = -1; i < cols; i++) { g.fillStyle = css(1 + (rnd(i + 1 === cols ? 0 : i + 1, r, rows) - 0.5) * vary); g.fillRect((i + (r % 2) / 2) * W + 0.6, r * H + 0.6, W - 1.1, H - 1.1); }
  for (let i = 0; i < 26; i++) { const r = 14 + rnd(i, 5) * 30, x = r + rnd(i, 3) * (256 - 2 * r), y = r + rnd(i, 4) * (256 - 2 * r), s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, `rgba(52,46,38,${grime})`); s.addColorStop(1, "rgba(52,46,38,0)"); g.fillStyle = s; g.fillRect(0, 0, 256, 256); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function buildHeritage130NGarland({ THREE, origin = CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "heritage-130-n-garland";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const V = (p) => new THREE.Vector3(...p), C = (h) => new THREE.Color(h), mats = {}, bags = {};
  const mat = (name, color, o = {}) => { mats[name] = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...o }); mats[name].name = `heritage-${name}`; bags[name] = []; };
  const stone = (name, ...a) => mat(name, 0xffffff, { map: masonry(THREE, ...a) });
  stone("concrete", [217, 207, 191], 2, 2, 0.04, 0.93, 0.015);          // the cream frame's belts, parapets and cornices
  mat("brown", 0x7b645a); mat("gray", 0x7a7467); mat("recess", 0x565550); mat("crown", 0x5d7472); mat("louver", 0x3d4548); mat("screen", 0x747d7c);
  stone("precast", [186, 176, 158], 5, 1, 0.05, 0.84, 0.02);           // the podium's scored panels
  stone("base", [160, 150, 134], 5, 3, 0.06, 0.86, 0.06);
  stone("buff", [177, 164, 138], 9, 4, 0.1, 0.84, 0.09);              // historic A, photographed
  stone("graystone", [172, 165, 150], 9, 5, 0.08, 0.86, 0.08);         // B to D: assumed colors
  stone("cream", [212, 201, 178], 11, 6, 0.07, 0.86, 0.07);
  stone("tan", [193, 173, 146], 14, 7, 0.08, 0.86, 0.07);
  stone("paver", [202, 183, 150], 7, 7, 0.08, 0.9, 0.02); mat("gravel", 0xb5ae9f); mat("lawn", 0x61743f); mat("metalroof", 0x65706d); stone("walk", [186, 182, 173], 3, 3, 0.05, 0.86, 0.06);

  // ---------- helpers ----------
  // A four-sided face turned to look along `toward`; `ns` gives smooth normals
  const quad = (m, pts, toward, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], ns = null) => {
    const n = V(pts[1]).sub(V(pts[0])).cross(V(pts[2]).sub(V(pts[0]))).normalize(), flip = n.dot(V(toward)) < 0; if (flip) n.negate();
    for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) bags[m].push([pts[i], uv[i], ns ? V(ns[i]) : n]);
  };
  const uvs = (s0, s1, y0, y1) => [[s0 / 4, y0 / 4], [s1 / 4, y0 / 4], [s1 / 4, y1 / 4], [s0 / 4, y1 / 4]];
  // A wall from p to q, left to right seen from outside: s along it, y up, d outward. `mid` bends it into a circle's arc through that point
  const wall = (p, q, mid = null) => {
    if (!mid) {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]];
      return { L, p, q, dir: () => e, norm: () => n, at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], cuts: (a, b) => [a, b] };
    }
    const [ax, az] = p, [bx, bz] = mid, [cx, cz] = q, D = 2 * (ax * (bz - cz) + bx * (cz - az) + cx * (az - bz)), A = ax * ax + az * az, B = bx * bx + bz * bz, Q = cx * cx + cz * cz;
    const ux = (A * (bz - cz) + B * (cz - az) + Q * (az - bz)) / D, uz = (A * (cx - bx) + B * (ax - cx) + Q * (bx - ax)) / D, R = Math.hypot(ax - ux, az - uz);
    const a0 = Math.atan2(az - uz, ax - ux); let da = Math.atan2(cz - uz, cx - ux) - a0; da = Math.atan2(Math.sin(da), Math.cos(da));
    const g = Math.sign(da), L = Math.abs(da) * R, an = (s) => a0 + g * s / R, dir = (s) => [-Math.sin(an(s)) * g, Math.cos(an(s)) * g], norm = (s) => { const e = dir(s); return [-e[1], e[0]]; };
    return { L, p, q, dir, norm, at: (s, y, d = 0) => { const n = norm(s); return [ux + R * Math.cos(an(s)) + n[0] * d, y, uz + R * Math.sin(an(s)) + n[1] * d]; },
      cuts: (a, b) => { const k = Math.max(1, Math.ceil((b - a) / 1.55)); return Array.from({ length: k + 1 }, (_, i) => a + (b - a) * i / k); } };
  };
  const face = (m, w, s0, s1, y0, y1, d = 0, side = 1) => {
    const c = w.cuts(s0, s1);
    for (let i = 0; i + 1 < c.length; i++) { const a = c[i], b = c[i + 1], n = [w.norm(a), w.norm(b)].map(([x, z]) => [x * side, 0, z * side]); quad(m, [w.at(a, y0, d), w.at(b, y0, d), w.at(b, y1, d), w.at(a, y1, d)], n[0], uvs(a, b, y0, y1), [n[0], n[1], n[1], n[0]]); }
  };
  const ledge = (m, w, s0, s1, y, d0, d1, up) => { const c = w.cuts(s0, s1); for (let i = 0; i + 1 < c.length; i++) quad(m, [w.at(c[i], y, d0), w.at(c[i + 1], y, d0), w.at(c[i + 1], y, d1), w.at(c[i], y, d1)], [0, up, 0], uvs(c[i], c[i + 1], d0, d1)); };
  const cheek = (m, w, s, y0, y1, d0, d1, k) => { const e = w.dir(s); quad(m, [w.at(s, y0, d0), w.at(s, y0, d1), w.at(s, y1, d1), w.at(s, y1, d0)], [e[0] * k, 0, e[1] * k], uvs(d0, d1, y0, y1)); };
  // A belt that sits on a wall and follows its curve
  const belt = (m, w, s0, s1, y0, y1, d) => { face(m, w, s0, s1, y0, y1, d); ledge(m, w, s0, s1, y1, 0, d, 1); ledge(m, w, s0, s1, y0, 0, d, -1); cheek(m, w, s0, y0, y1, 0, d, -1); cheek(m, w, s1, y0, y1, 0, d, 1); };
  const flat = (m, pts, y, up = true, holes = []) => {
    const all = [pts, ...holes].flat(), v2 = (r) => r.map(([a, b]) => new THREE.Vector2(a, b));
    for (const t of THREE.ShapeUtils.triangulateShape(v2(pts), holes.map(v2))) {
      const [a, b, c] = t.map((i) => all[i]), ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0;
      for (const p of ccw === up ? [a, b, c] : [a, c, b]) bags[m].push([[p[0], y, p[1]], [p[0] / 4, p[1] / 4], new THREE.Vector3(0, up ? 1 : -1, 0)]);
    }
  };
  /* A band with mitred corners along a chain of points: d0 to d1 outward, y0 to y1; `lip` drops the outer top edge */
  const band = (m, pts, d0, d1, y0, y1, { closed = false, lip = 0 } = {}) => {
    const N = pts.length, seg = (i) => { const a = pts[(i + N) % N], b = pts[(i + 1 + N) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const off = (i, d) => { const a = !closed && i === 0 ? seg(0) : seg(i - 1), b = !closed && i === N - 1 ? seg(N - 2) : seg(i), k = 1 + a[0] * b[0] + a[1] * b[1]; return [pts[i % N][0] + (a[0] + b[0]) / k * d, pts[i % N][1] + (a[1] + b[1]) / k * d]; };
    let run = 0;
    for (let i = 0; i < (closed ? N : N - 1); i++) {
      const j = (i + 1) % N, n = seg(i), [a, b, c, d] = [off(i, d0), off(j, d0), off(j, d1), off(i, d1)], P = (p, y) => [p[0], y, p[1]], l = Math.hypot(c[0] - d[0], c[1] - d[1]), u = (h0, h1) => uvs(run, run + l, h0, h1); run += l;
      quad(m, [P(d, y0), P(c, y0), P(c, y1 - lip), P(d, y1 - lip)], [n[0], 0, n[1]], u(y0, y1)); quad(m, [P(a, y0), P(b, y0), P(b, y1), P(a, y1)], [-n[0], 0, -n[1]], u(y0, y1));
      quad(m, [P(a, y1), P(b, y1), P(c, y1 - lip), P(d, y1 - lip)], [0, 1, 0], u(0, d1 - d0)); quad(m, [P(a, y0), P(b, y0), P(c, y0), P(d, y0)], [0, -1, 0], u(0, d1 - d0));
      if (!closed && i === 0) quad(m, [P(a, y0), P(d, y0), P(d, y1 - lip), P(a, y1)], [n[1], 0, -n[0]]);
      if (!closed && i === N - 2) quad(m, [P(b, y0), P(c, y0), P(c, y1 - lip), P(b, y1)], [-n[1], 0, n[0]]);
    }
  };
  const panes = [], cubes = [], drums = [], leaves = [];
  const turn = (w, s) => { const e = w.dir(s); return Math.atan2(-e[1], e[0]); };
  const bar = (w, s0, s1, y0, y1, d0, d1, color) => cubes.push([w.at((s0 + s1) / 2, (y0 + y1) / 2, (d0 + d1) / 2), turn(w, (s0 + s1) / 2), [s1 - s0, y1 - y0, d1 - d0], color]);
  const X = wall([0, 0], [1, 0]), block = (x0, x1, z0, z1, y0, y1, color) => bar(X, x0, x1, y0, y1, z0, z1, color);
  const pane = (w, s0, s1, y0, y1, d, color) => panes.push([w.at((s0 + s1) / 2, (y0 + y1) / 2, d), turn(w, (s0 + s1) / 2), [s1 - s0, y1 - y0, 1], color]);
  const aged = (hex, a, b) => C(hex).multiplyScalar(0.965 + 0.06 * rnd(a, b, 77));

  /* Painted reflection: the map removes real shine, so each pane takes the green of the glass and some of the sky it would mirror. The sky
     pales with height and drifts across many panes at a time; single panes differ by no more than a few percent */
  const DEEP = C(0x4f7675), LOW = C(0x6a9391), HIGH = C(0xa3c4c4), CLOUD = C(0xc3d8d6);
  const sky = (w, s, y) => {
    const q = w.at(s, y), n = w.norm(s), u = Math.abs(n[0]) > 0.7 ? q[2] : q[0], id = Math.abs(n[0]) > 0.7 ? (n[0] > 0 ? 1 : 2) : n[1] > 0 ? 3 : 4;
    const cl = 0.62 * soft((u + y * 0.5) / 24, (y - u * 0.5) / 19, id) + 0.38 * soft((u + y * 0.4) / 9, (y - u * 0.4) / 7, id + 20);
    const c = LOW.clone().lerp(HIGH, 0.85 * Math.min(1, y / 185)).lerp(CLOUD, 0.6 * Math.min(1, Math.max(0, (cl - 0.42) / 0.36)));
    return DEEP.clone().lerp(c, 0.76).multiplyScalar((n[1] < -0.7 ? 1.2 : n[0] > 0.7 ? 1.12 : 1) * (0.975 + 0.05 * rnd(Math.round(s * 9), Math.round(y * 5), id)));
  };

  /*
   * One face of the tower: `bays` equal bays (or a list of edges), floors k0 to k1.
   *   gray: gray-brown piers, as on the curves, rather than the cream frame; crown: three floors of tall windows on top;
   *   balc: the bays with recessed balconies; every, from: a belt each `every` floors, counted down from the roof;
   *   end: 1 where the next wall turns away (belts run on round the corner), -1 where it turns in, 0 for none; posts: [draw first pier, draw last]
   */
  const facade = (w, bays, k0, k1, { gray = false, crown = false, balc = [], every = 3, from = 3, end = 0, posts = [true, true], div = 2 } = {}) => {
    const e = Array.isArray(bays) ? bays : Array.from({ length: bays + 1 }, (_, i) => w.L * i / bays), y0 = k0 ? lv(k0) : POD - 0.4, kc = crown ? k1 - 3 : k1, yc = lv(kc), y1 = lv(k1), back = gray ? "gray" : "brown", D = 1.55;
    const pw = gray ? 0.27 : 0.33;
    for (let i = 0; i + 1 < e.length; i++) {
      const a = e[i], b = e[i + 1], open = balc.includes(i), n = Math.max(1, Math.round((b - a) / (gray ? 1.45 : 1.75))) || div, p = a + pw, W = (b - a - 2 * pw) / n;
      if (open) {
        face("recess", w, a, b, y0, yc, -D); cheek("recess", w, a + 0.02, y0, yc, -D, 0, 1); cheek("recess", w, b - 0.02, y0, yc, -D, 0, -1); ledge("recess", w, a, b, yc - 0.05, -D, 0, -1); ledge("recess", w, a, b, y0, -D, 0, 1);
      } else face(back, w, a, b, y0, yc);
      if (crown) face("crown", w, a, b, yc, y1);
      for (let k = k0; k < k1; k++) {
        const y = lv(k), top = k >= kc;
        if (open && !top) {
          if (k > k0) bar(w, a + 0.05, b - 0.05, y - 0.1, y + 0.15, -D + 0.02, 0.06, gray ? 0x8f8a7e : 0xa79d8e);
          pane(w, a + 0.35, b - 0.35, y + 0.25, y + 2.5, -D + 0.03, sky(w, (a + b) / 2, y).multiplyScalar(0.62));
          if (k > k0 || !k0) pane(w, a + pw, b - pw, y + 0.24, y + 1.28, 0.03, 0x5b625f);
          continue;
        }
        for (let j = 0; j < n; j++) { const s = p + j * W; if (top) pane(w, s + 0.05, s + W - 0.05, y + (k === kc ? 0.45 : 0.16), y + FL - 0.02, 0.03, sky(w, s + W / 2, y + 1.5)); else pane(w, s + 0.05, s + W - 0.05, y + (gray ? 0.92 : 1), y + (gray ? 2.72 : 2.86), 0.03, sky(w, s + W / 2, y + 1.8)); }
        if (gray && !top) pane(w, p, b - pw, y + 2.75, y + 2.86, 0.05, 0xa19a8b);
      }
      for (let j = 1; j < n; j++) { if (!open) bar(w, p + j * W - 0.045, p + j * W + 0.045, y0, yc, 0, 0.12, gray ? 0x857e70 : 0xb3a797); if (crown) bar(w, p + j * W - 0.04, p + j * W + 0.04, yc, y1, 0, 0.14, 0xc9c2b4); }
    }
    e.forEach((s, i) => {
      if ((i === 0 && !posts[0]) || (i === e.length - 1 && !posts[1])) return;
      bar(w, s - pw, s + pw, y0, yc - 0.03, -0.26, gray ? 0.24 : 0.34, aged(gray ? GRAY : CREAM, i, k0 + e.length)); if (crown) bar(w, s - 0.33, s + 0.33, yc - 0.03, y1, -0.26, 0.37, aged(CREAM, i, 9));
    });
    const dp = 0.44, S1 = w.L + end * dp;
    for (let k = k1 - from; k > k0; k -= every) belt("concrete", w, 0, S1, lv(k) - 0.42, lv(k) + (gray ? 0.18 : 0.36), dp);
  };
  // A square corner post; dx, dz say which way the corner points
  const post = (x, z, dx, dz, y0, y1, color, o = 0.36) => block(Math.min(x - dx * 0.5, x + dx * o), Math.max(x - dx * 0.5, x + dx * o), Math.min(z - dz * 0.5, z + dz * o), Math.max(z - dz * 0.5, z + dz * o), y0, y1, color);

  // ---------- the tower ----------
  const NX0 = 1.2, NX1 = 18.9, NZ = -39.8, SH = -32.25, SW = 9.8, SE = 4.4, Y0 = POD - 0.4;
  const westC = wall([-3.95, -25.6], [-3.05, 3.4], [-7.0, -11.2]), eastC = wall([20.6, SE], [20.7, SH], [24.75, -14]);
  const wingC = wall([25.5, 37.4], [24.95, -8.9], [21.45, 14.5]);
  facade(wall([NX1, NZ], [NX0, NZ]), [0, 3.9, 6.5, 12.1, 17.7], 0, 49, { balc: [1], end: 1, posts: [false, false] });
  facade(wall([NX0, NZ], [NX0, SH]), 2, 0, 49, { end: -1, posts: [false, false] });
  facade(wall([NX0, SH], [-3.6, SH]), 1, 0, 49, { end: 1, posts: [false, false] });
  facade(wall([-3.6, SH], [-3.6, -25.6]), 2, 0, 49, { posts: [false, true] });
  facade(westC, 6, 0, 49, { gray: true, crown: true, balc: [2, 3], every: 6 });
  facade(wall([-2.7, 3.4], [-2.7, SW]), 2, 0, 49, { end: 1, posts: [true, false] });
  cheek("gray", westC, 0, Y0, ROOF, -0.8, 0, -1); cheek("gray", westC, westC.L, Y0, ROOF, -0.8, 0, 1);
  { const w = wall([-2.7, SW], [-0.1, SW]); facade(w, 1, 0, 19, { posts: [false, false], end: -1, from: 3 }); }
  facade(wall([-2.7, SW], [5.9, SW]), 3, 19, 49, { end: 1, posts: [false, false] });
  facade(wall([5.9, SW], [5.9, SE]), 1, 19, 49, { end: -1, posts: [false, false] });
  facade(wall([5.9, SE], [20.6, SE]), 3, 19, 49, { gray: true, crown: true, every: 6, end: 1, posts: [true, false] });
  // the east curve: eight bays above the south wing's roof, the five northern ones all the way down
  const bE = eastC.L / 8, eCut = eastC.L - 5 * bE, eLow = { ...eastC, L: 5 * bE, at: (s, y, d) => eastC.at(s + eCut, y, d), dir: (s) => eastC.dir(s + eCut), norm: (s) => eastC.norm(s + eCut), cuts: (a, b) => eastC.cuts(a, b) };
  facade(eastC, 8, 19, 49, { gray: true, crown: true, balc: [0], every: 6, end: 1, posts: [false, false] });
  facade(eLow, 5, 0, 19, { gray: true, every: 6, from: 3, end: 1, posts: [false, false] });
  facade(wall([20.7, SH], [NX1, SH]), 1, 0, 49, { gray: true, end: -1, posts: [false, false] });
  facade(wall([NX1, SH], [NX1, NZ]), 2, 0, 49, { end: 1, posts: [false, false] });
  post(NX0, NZ, -1, -1, Y0, PEN, CREAM); post(NX1, NZ, 1, -1, Y0, ROOF, CREAM); post(-3.6, SH, -1, -1, Y0, ROOF, CREAM); post(-2.7, SW, -1, 1, Y0, ROOF, CREAM); post(5.9, SW, 1, 1, WING, ROOF, CREAM);
  post(20.6, SE, 1, 1, WING, lv(46), GRAY, 0.27); post(20.6, SE, 1, 1, lv(46), ROOF, CREAM); post(20.7, SH, 1, -1, Y0, lv(46), GRAY, 0.27); post(20.7, SH, 1, -1, lv(46), ROOF, CREAM);

  // Roof, parapets and the two projecting cornices
  const line = (w) => w.cuts(0, w.L).map((s) => { const p = w.at(s, 0); return [p[0], p[2]]; }), WC = line(westC), EC = line(eastC), PZ = -4.6;
  const rim = [[NX0, SH], [-3.6, SH], [-3.6, -25.6], ...WC, [-2.7, 3.4], [-2.7, SW], [5.9, SW], [5.9, SE], [20.6, SE], ...EC.slice(1), [NX1, SH]];
  flat("gravel", [...rim, [NX1, PZ], [NX0, PZ]], ROOF + 0.05);
  band("concrete", [[NX0 - 0.03, SH], [-3.6, SH], [-3.6, -25.62]], -0.35, 0.4, ROOF - 0.55, ROOF + 0.95); band("concrete", [[-2.7, 3.42], [-2.7, SW], [5.9, SW], [5.9, SE]], -0.35, 0.4, ROOF - 0.55, ROOF + 0.95);
  band("concrete", WC, -0.4, 0.42, ROOF - 0.5, ROOF + 0.7); band("concrete", WC, -0.6, 1.75, ROOF + 0.7, ROOF + 1.15, { lip: 0.22 });
  const EE = [[6.3, SE], [20.6, SE], ...EC.slice(1), [NX1 + 0.05, SH]];
  band("concrete", EE, -0.4, 0.42, ROOF - 0.5, ROOF + 0.7); band("concrete", EE.slice(0, -1), -0.6, 1.75, ROOF + 0.7, ROOF + 1.15, { lip: 0.22 });
  // walkway pavers on the roof, a stair box and a few units
  flat("paver", [[-3, -20], [0.4, -22], [0.4, 1.5], [-1.2, 1.5], [-5, -11]], ROOF + 0.09); block(8.4, 13, -3.2, 0.4, ROOF, ROOF + 3, 0x9a958a); block(15, 17.6, -3, -0.6, ROOF, ROOF + 1.7, 0x868b8b);

  // ---------- the penthouse: cream frame and dark louvers on the west, a finned gray screen on the east ----------
  const PX = 12.4, penN = wall([PX, NZ], [NX0, NZ]), penW = wall([NX0, NZ], [NX0, PZ]), penS = wall([NX0, PZ], [PX, PZ]);
  const louver = (w, n, a = 0) => {
    face("louver", w, 0, w.L, ROOF - 0.1, PEN); const W = (w.L - a) / n;
    for (let i = 0; i <= n; i++) if (i < n || w === penW) bar(w, a + i * W - (i ? 0.3 : 0), a + i * W + 0.3, ROOF, PEN, -0.1, 0.32, aged(CREAM, i, 31));
    for (let i = 0; i < n; i++) { for (let j = 1; j < 3; j++) bar(w, a + (i + j / 3) * W - 0.04, a + (i + j / 3) * W + 0.04, ROOF + 0.4, PEN - 0.6, 0, 0.1, 0x596164); for (let y = ROOF + 1.6; y < PEN - 1; y += 1.35) pane(w, a + i * W + 0.32, a + (i + 1) * W - 0.32, y, y + 0.1, 0.05, 0x59646a); }
  };
  louver(penN, 2); louver(penW, 10, 0.5); louver(penS, 3);
  { const p = [[PX - 0.03, NZ], [NX0, NZ], [NX0, PZ], [PX - 0.03, PZ]]; band("concrete", p, -0.3, 0.4, ROOF - 0.35, ROOF + 0.4); band("concrete", p, -0.35, 0.4, PEN - 0.65, PEN + 0.02); }
  flat("gravel", [[PX, NZ], [NX0, NZ], [NX0, PZ], [PX, PZ]], PEN - 0.55);
  const SCR = [[NX1, PZ], [NX1, NZ], [PX, NZ], [PX, PZ]];
  SCR.forEach((p, i) => {
    const w = wall(p, SCR[(i + 1) % 4]), n = Math.round(w.L / 2.5), y0 = i === 2 ? PEN - 0.7 : ROOF; face("screen", w, 0, w.L, y0, TOP - 0.05);
    for (let j = 0; j <= n * 2; j++) { const s = Math.min(w.L - 0.09, Math.max(0.09, w.L * j / n / 2)), m = j % 2; bar(w, s - (m ? 0.035 : 0.1), s + (m ? 0.035 : 0.1), y0, m ? TOP - 0.2 : TOP, 0, m ? 0.12 : 0.3, m ? 0x98a19f : 0xcfc8ba); }
    if (i !== 2) for (let y = ROOF + 1.8; y < TOP - 1; y += 1.75) for (let j = 0; j < n; j++) pane(w, w.L * j / n + 0.12, w.L * (j + 1) / n - 0.12, y, y + 0.09, 0.03, 0x98a19f);
  });
  band("screen", SCR, -0.25, 0.1, TOP - 0.4, TOP - 0.03, { closed: true }); flat("gravel", SCR, TOP - 1.4); band("louver", SCR.map(([x, z]) => [x + (x > 15 ? -0.26 : 0.26), z + (z > -20 ? -0.26 : 0.26)]), -0.02, 0, TOP - 1.4, TOP - 0.3, { closed: true });
  // cooling fans, ducts and the window-washing arm (NW photo, Nearmap)
  const drum = (x, y, z, r, h, c) => drums.push([[x, y + h / 2, z], [r, h, r], c]);
  block(2.6, 11.2, -38.2, -25.6, PEN - 0.55, PEN + 0.25, 0x6d7373); for (let i = 0; i < 3; i++) { drum(6.9, PEN + 0.25, -36 + i * 4.1, 1.7, 0.35, 0xb9bcb8); drum(6.9, PEN + 0.6, -36 + i * 4.1, 1.45, 0.03, 0x454b4d); for (const t of [0, 1]) block(6.9 - (t ? 0.12 : 1.4), 6.9 + (t ? 0.12 : 1.4), -36 + i * 4.1 - (t ? 1.4 : 0.12), -36 + i * 4.1 + (t ? 1.4 : 0.12), PEN + 0.62, PEN + 0.7 + t * 0.03, 0x9aa09e); }
  for (const [x, z, a, b, h, c] of [[4, -20, 3, 2.2, 1.1, 0xb4b6b1], [8.6, -18, 2.2, 3.4, 0.9, 0xa3a7a4], [5, -13, 4.4, 1.6, 0.8, 0xbdbdb6], [9.6, -9.5, 2, 2.6, 1.2, 0x9ca09d]]) block(x - a / 2, x + a / 2, z - b / 2, z + b / 2, PEN - 0.55, PEN - 0.55 + h, c);
  for (const x of [14.2, 16.9]) block(x - 0.25, x + 0.25, -37.5, -7.5, TOP - 1.4, TOP - 0.75, 0xa4a8a5);
  for (const [x, y, z, l] of [[4, PEN - 0.55, -7.5, 5.2], [6.6, 94.1, 27.4, 4.2]]) { block(x - 0.6, x + 0.6, z - 0.6, z + 0.6, y, y + 1.5, 0x4a5053); cubes.push([[x + 0.3, y + 1.5, z], 1.2, [l, 0.3, 0.3], 0x4a5053, -0.3]); }

  // ---------- the south wing ----------
  const SZ = 37.4, WX = -0.1, WX2 = 2.6, WZ = 26.8, JO = eastC.at(eCut, 0), jw = wall([24.95, -8.9], [JO[0] - 0.3, JO[2]]);
  facade(wall([WX, SW], [WX, WZ]), 4, 0, 19, { balc: [1, 2], end: 1, posts: [true, false] });
  facade(wall([WX, WZ], [WX2, WZ]), 1, 0, 19, { end: -1, posts: [false, false] });
  facade(wall([WX2, WZ], [WX2, SZ]), 3, 0, 19, { end: 1, posts: [false, false] });
  facade(wall([WX2, SZ], [18.2, SZ]), 4, 0, 19, { posts: [false, true] }); facade(wall([18.2, SZ], [25.5, SZ]), 2, 0, 19, { gray: true, crown: true, end: 1, posts: [false, false] });
  facade(wingC, 11, 0, 19, { gray: true, crown: true, balc: [0, 3, 6, 10], end: 0, posts: [false, true] });
  face("gray", jw, 0, jw.L, Y0, WING + 0.6);
  post(WX, WZ, -1, 1, Y0, WING, CREAM); post(WX2, SZ, -1, 1, Y0, WING, CREAM); post(25.5, SZ, 1, 1, Y0, lv(16), GRAY, 0.27); post(25.5, SZ, 1, 1, lv(16), WING, CREAM);
  const GC = line(wingC), low = EC.filter(([, z]) => z > JO[2] + 0.2);   // the tower's foot on the wing's roof
  const deck = [[WX, SW], [WX, WZ], [WX2, WZ], [WX2, SZ], ...GC, [JO[0], JO[2]], ...low.slice().reverse(), [5.9, SE], [5.9, SW]].filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 0.05);
  flat("paver", deck, WING + 0.05);
  band("concrete", [[WX, SW + 0.45], [WX, WZ], [WX2, WZ], [WX2, SZ], [18.2, SZ]], -0.35, 0.4, WING - 0.55, WING + 1.05);
  const CW = [[18.2, SZ], ...GC]; band("concrete", CW, -0.4, 0.42, WING - 0.5, WING + 0.7); band("concrete", CW, -0.9, 1.7, WING + 0.7, WING + 1.1, { lip: 0.2 });
  // the terrace: planted edges, a gray stair block, walls between private terraces, furniture
  const shrub = (x, y, z, r, i) => leaves.push([[x, y + r * 0.6, z], i, [r * (0.9 + 0.3 * rnd(i, 1)), r * (0.8 + 0.3 * rnd(i, 2)), r], [0x5f7440, 0x6d8049, 0x55693b, 0x7b8a50][Math.floor(rnd(i, 3) * 4)]]);
  let nS = 0; const bed = (x0, x1, z0, z1, y, h = 0.6, r = 0.55, col = 0xb9b0a0) => { block(x0, x1, z0, z1, y, y + h, col); flat("lawn", [[x0 + 0.14, z0 + 0.14], [x1 - 0.14, z0 + 0.14], [x1 - 0.14, z1 - 0.14], [x0 + 0.14, z1 - 0.14]], y + h + 0.03); const n = Math.round((x1 - x0) * (z1 - z0) / 1.5); for (let i = 0; i < n; i++, nS++) shrub(x0 + 0.4 + rnd(nS, 5) * (x1 - x0 - 0.8), y + h, z0 + 0.4 + rnd(nS, 6) * (z1 - z0 - 0.8), r * (0.6 + 0.6 * rnd(nS, 7)), nS); };
  block(4.2, 8.4, 25.6, 33.4, WING, 94, 0x8c8f8c); block(4.05, 8.55, 25.45, 33.55, 93.85, 94.1, 0xb3afa4);
  bed(0.6, 1.5, 11, 25.8, WING); bed(3.3, 4.1, 28, 36.4, WING); bed(4.6, 19.5, 35.7, 36.7, WING); bed(11.4, 20.2, 19.3, 20.7, WING); bed(4.4, 5.1, 10.6, 24.2, WING);
  block(9.4, 9.6, 5.2, 18.6, WING, WING + 1.9, 0xc9bfae); block(10.4, 20, 10.6, 10.8, WING, WING + 1.9, 0xc9bfae); for (const [x, z] of [[13, 7.4], [16.4, 13.6], [12.6, 15.6]]) block(x, x + 2.2, z, z + 1.6, WING, WING + 1.2, 0x969c9b);
  const table = (x, z, y) => { drum(x, y + 0.68, z, 0.55, 0.05, 0x8d6b48); drum(x, y, z, 0.06, 0.7, 0x4a4b48); for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.5; block(x + Math.cos(a) * 0.95 - 0.22, x + Math.cos(a) * 0.95 + 0.22, z + Math.sin(a) * 0.95 - 0.22, z + Math.sin(a) * 0.95 + 0.22, y, y + 0.46, 0x6b5844); } };
  for (const [x, z] of [[12, 24], [16.6, 24.6], [12.4, 30.4], [18.4, 31.6], [2.9, 15], [2.9, 21]]) table(x, z, WING + 0.05);

  // ---------- the podium ----------
  /* A flat wall with real openings: `holes` are [s0, s1, y0, y1, arched]; each gets its reveals and a pane set back */
  const GL = 0x4b5f60, punched = (m, w, s0, s1, y0, y1, holes, { d = 0, deep = 0.35, glass = GL, mull = 0, mc = 0x2f3534 } = {}) => {
    const v = ([a, b]) => new THREE.Vector2(a, b), outline = [[s0, y0], [s1, y0], [s1, y1], [s0, y1]];
    const rings = holes.map(([a, b, p, q, arch]) => { const r = (b - a) / 2, o = [[a, p], [b, p]]; if (arch) for (let i = 0; i <= 8; i++) { const t = Math.PI * i / 8; o.push([a + r + r * Math.cos(t), q - r * arch + r * arch * Math.sin(t)]); } else o.push([b, q], [a, q]); return o; });
    const all = [outline, ...rings].flat(), N = [w.norm(0)[0], 0, w.norm(0)[1]];
    for (const t of THREE.ShapeUtils.triangulateShape(outline.map(v), rings.map((r) => r.map(v)))) { const p = t.map((i) => all[i]), ccw = (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]) > 0; for (const [a, b] of ccw ? p : [p[0], p[2], p[1]]) bags[m].push([w.at(a, b, d), [a / 4, b / 4], V(N)]); }
    rings.forEach((r, h) => {
      const [a, b, p, q] = holes[h], c = [(a + b) / 2, (p + q) / 2], e = w.dir(0);
      r.forEach((u, i) => { const z = r[(i + 1) % r.length], n = [c[0] - (u[0] + z[0]) / 2, c[1] - (u[1] + z[1]) / 2]; if (Math.abs(u[0] - z[0]) < 1e-6) n[1] = 0; if (Math.abs(u[1] - z[1]) < 1e-6) n[0] = 0; quad(m, [w.at(u[0], u[1], d), w.at(z[0], z[1], d), w.at(z[0], z[1], d - deep), w.at(u[0], u[1], d - deep)], [e[0] * n[0], n[1], e[1] * n[0]], [[0, 0], [0.2, 0], [0.2, 0.09], [0, 0.09]]); });
      pane(w, a - 0.03, b + 0.03, p - 0.03, q + 0.03, d - deep, C(glass).lerp(sky(w, c[0], c[1]), 0.22));
      if (mull) { const n = Math.max(2, Math.round((b - a) / mull)); for (let i = 1; i < n; i++) bar(w, a + (b - a) * i / n - 0.035, a + (b - a) * i / n + 0.035, p, q, d - deep, d - deep + 0.1, mc); if (!holes[h][4]) for (let y = p + 1.9; y < q - 0.8; y += 1.9) bar(w, a, b, y - 0.035, y + 0.035, d - deep, d - deep + 0.08, mc); }
    });
  };
  const grid = (s0, s1, n, gap, rows) => rows.flatMap(([a, b, arch]) => Array.from({ length: n }, (_, i) => { const W = (s1 - s0) / n; return [s0 + i * W + gap / 2, s0 + (i + 1) * W - gap / 2, a, b, arch]; }));
  const NEc = [24.19, -40.86], NB = [6.2, -43], NWc = [-25.6, -43.52], SWc = [-23.58, 43.42], SEc = [25.63, 43.42], T1 = 7.6;
  const F = wall(NWc, SWc), NA = wall(NEc, NB), Nb = wall(NB, NWc), E = wall(SEc, NEc);
  // Randolph St: eight tall dark strips and a big window toward Wabash, small paired windows on top, wide shop windows below
  for (const [w, a, n] of [[NA, 0, 4], [Nb, 0, 4]]) { const L = 18.1; punched("precast", w, 0, L, T1, POD, [...grid(a + 0.4, L - 0.4, n, 1.7, [[9.4, 26]]), ...grid(a + 0.4, L - 0.4, n * 2, 0.7, [[28.1, 30.9]])], { mull: 1.4 }); punched("base", w, 0, L, 0, T1, grid(0.5, L - 0.2, 3, 1.3, [[0.5, 6.3]]), { mull: 1.6, glass: 0x5f7675 }); }
  punched("precast", Nb, 18.1, Nb.L, T1, POD, [[21.8, 28.6, 9.4, 28.4]], { mull: 1.4 }); punched("base", Nb, 18.1, Nb.L, 0, T1, grid(18.4, Nb.L - 0.4, 2, 1.5, [[0.5, 6.3]]), { mull: 1.6, glass: 0x5f7675 });
  // Garland Ct (from the south): three panels of windows over louvers, the glass lobby bay, the corner
  const e1 = 43.2, e2 = 48.2, e3 = 66.4;
  punched("precast", E, 0, e1, T1, POD, [0, 1, 2].flatMap((i) => [...grid(2.2 + i * 14.2, 12.4 + i * 14.2, 3, 0.9, [[16.6, 18.9], [20.1, 22.4], [23.6, 25.9]]), ...grid(1.6 + i * 14.2, 13.2 + i * 14.2, 5, 0.9, [[28.6, 30.6]]), ...grid(2.2 + i * 14.2, 12.4 + i * 14.2, 2, 2, [[9, 13.6]])]));
  punched("base", E, 0, e1, 0, T1, [[2, 7.4, 0.12, 5], [9, 14.4, 0.12, 5], ...grid(16.5, 41.5, 5, 1.6, [[2, 5]])], { glass: 0x555d5b });
  punched("precast", E, e1, e2, 0, POD, []); punched("precast", E, e3, E.L, T1, POD, [...grid(e3 + 6, E.L - 5, 2, 0.9, [[10.4, 13], [14.6, 17.2], [18.8, 21.4], [23, 25.6]]), ...grid(e3 + 5, E.L - 4, 4, 0.7, [[28.3, 30.6]])]); punched("base", E, e3, E.L, 0, T1, grid(e3 + 5, E.L - 0.6, 2, 1.2, [[0.5, 6.3]]), { mull: 1.6, glass: 0x5f7675 });
  { const D = -0.8; face("crown", E, e2, e3, 0, POD, D); cheek("precast", E, e2, 0, POD, D, 0, 1); cheek("precast", E, e3, 0, POD, D, 0, -1); const n = 11, W = (e3 - e2) / n;
    for (let j = 0; j < n; j++) { for (let i = 0; i < 8; i++) pane(E, e2 + j * W + 0.06, e2 + (j + 1) * W - 0.06, T1 + 0.5 + i * 3.1, T1 + 2.7 + i * 3.1, D + 0.03, sky(E, e2 + j * W, T1 + i * 3.1).multiplyScalar(0.85)); pane(E, e2 + j * W + 0.06, e2 + (j + 1) * W - 0.06, 0.15, 3.2, D + 0.03, 0x6d8684); pane(E, e2 + j * W + 0.06, e2 + (j + 1) * W - 0.06, 3.9, 6.6, D + 0.03, 0x67817f); if (j) bar(E, e2 + j * W - 0.05, e2 + j * W + 0.05, 0, POD, D, D + 0.2, 0xb7b0a2); }
    bar(E, e2 + 3, e3 - 3, 3.35, 3.75, D, 1.35, 0x6f7472); belt("base", E, e2, e3, POD - 1.2, POD, 0.02); quad("precast", [E.at(e2, POD - 1.2, D), E.at(e3, POD - 1.2, D), E.at(e3, POD - 1.2, 0), E.at(e2, POD - 1.2, 0)], [0, -1, 0]); for (const s of [e2 + 6.4, e2 + 9.1, e2 + 11.8]) bar(E, s - 0.05, s + 0.05, 0.12, 3.2, D, D + 0.24, 0x3d4241); }
  { const P = wall(SWc, SEc); face("precast", P, 0, P.L, 0, POD); }   // the party wall with the Garland Building
  // string courses and the coping, round the new walls
  const xz = (w, s, d = 0) => { const p = w.at(s, 0, d); return [p[0], p[2]]; }, k = F.L / 86.2, P0 = 14.5 * k, sA = 28.8 * k, sB = 43.6 * k, sC = 57.6 * k, sD = 72.4 * k;
  for (const [y0, y1, d] of [[T1 - 0.35, T1 + 0.25, 0.22], [27.2, 27.6, 0.16], [POD - 0.3, POD + 0.75, 0.3]]) { const inn = y1 > POD ? -0.35 : -0.05;
    if (y1 > POD) band("precast", [xz(F, sD), SWc, SEc, NEc, NB, NWc, xz(F, P0)], inn, d, y0, y1); else { band("precast", [SEc, xz(E, e2)], inn, d, y0, y1); band("precast", [xz(E, e3), NEc, NB, NWc, xz(F, P0)], inn, d, y0, y1); } }

  // ---------- Wabash Ave ----------
  // the north pavilion: three bays of paired windows, a band of small ones on top
  punched("precast", F, 0, P0, T1, POD, [...grid(1.5, P0 - 1.5, 3, 1.25, [[9.2, 12.5], [13.3, 16.6], [17.4, 20.7], [21.5, 24.8], [28.2, 30.9]])], { mull: 1.1 }); punched("base", F, 0, P0, 0, T1, [[1.1, 6.6, 0.4, 6.3], [8, 13.4, 0.4, 6.3]], { mull: 1.6, glass: 0x5f7675 });
  // trim of the old fronts: every piece is a small colored box
  const tr = (s0, s1, y0, y1, d, c, i = 0) => bar(F, s0, s1, y0, y1, -0.05, d, aged(c, i, Math.round(y0 * 3)));
  const cornice = (s0, s1, y, c, i) => { tr(s0, s1, y - 0.35, y, 0.95, c, i); tr(s0, s1, y - 0.7, y - 0.35, 0.65, c, i + 1); for (let s = s0 + 0.35; s < s1 - 0.4; s += 1.18) tr(s, s + 0.28, y - 1.35, y - 0.7, 0.55, c, i + 2); tr(s0, s1, y - 1.9, y - 1.7, 0.2, c, i + 3); };
  const arches = (a, b, y1, r, w, c, sq = 1) => { for (let i = 0; i < 6; i++) { const m = a + (b - a) * (i + 0.5) / 6, cy = y1 - r * sq; for (let j = 0; j < 7; j++) { const t = Math.PI * (j + 0.5) / 7, q = r + w / 2 + 0.02, p = F.at(m + q * Math.cos(t), cy + q * sq * Math.sin(t), 0.05); cubes.push([p, turn(F, 0), [Math.PI * (q + w / 2) / 7 * 1.04, w, 0.2 + (j === 3 ? 0.12 : 0)], aged(c, i, j), -(t - Math.PI / 2)]); } } };
  const shop = (m, a, b, n, y1, gap = 0.7, col = 0x5a6c6a) => punched(m, F, a, b, 0, y1, grid(a + 0.4, b - 0.4, n, gap, [[0.45, y1 - 0.9]]), { mull: 1.5, glass: col });
  // A, the northernmost: buff stone, four rows of six arched windows between short pilasters, bracketed cornice (photographed)
  const rowsA = [[7.5, 11.8], [12.5, 16.1], [16.8, 20.4], [21.1, 24.7]], gA = (sA - P0 - 0.6) / 6;
  punched("buff", F, P0, sA, 6.8, 29.2, grid(P0 + 0.3, sA - 0.3, 6, 0.92, rowsA.map(([a, b]) => [a, b, 1])), { deep: 0.45, glass: 0x4a5553 });
  rowsA.forEach(([a, b], r) => { arches(P0 + 0.3, sA - 0.3, b, (gA - 0.92) / 2, 0.24, 0xbcab8c); tr(P0, sA, a - 0.32, a - 0.06, 0.22, 0xb8a789, r); for (let i = 0; i <= 6; i++) { const s = P0 + 0.3 + i * gA, l = Math.max(P0, s - 0.3), h = Math.min(sA, s + 0.3); tr(l, h, a - 0.06, b - 1.15, 0.13, 0xb3a283, i); tr(l, h, b - 1.15, b - 0.86, 0.24, 0xbfaf90, i); } for (let i = 0; i < 6; i++) { const m = P0 + 0.3 + (i + 0.5) * gA; bar(F, m - 0.72, m + 0.72, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, -0.44, -0.34, 0x2f312e); } });
  cornice(P0, sA, 28.2, 0xaf9f80, 1); shop("buff", P0, sA, 6, 6.8, 0.75);
  // B: slender columns between arched windows; gray stone assumed
  const rowsB = [[6.9, 11.6], [12.2, 16.4], [16.7, 20.7], [21, 25.1]], gB = (sB - sA - 0.5) / 6;
  punched("graystone", F, sA, sB, 6.6, 29.4, grid(sA + 0.25, sB - 0.25, 6, 0.62, rowsB.map(([a, b]) => [a, b, 0.9])), { deep: 0.45, glass: 0x4a5553 });
  rowsB.forEach(([a, b], r) => { tr(sA, sB, a - 0.26, a - 0.04, 0.2, 0xb1ab9e, r); arches(sA + 0.25, sB - 0.25, b, (gB - 0.62) / 2, 0.15, 0xb7b1a4, 0.9); for (let i = 0; i <= 6; i++) { const s = Math.min(sB - 0.13, Math.max(sA + 0.13, sA + 0.25 + i * gB)), y = b - 1; if (i < 6) bar(F, s + 0.25, s + gB - 0.25, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, -0.44, -0.35, 0x343734); drums.push([F.at(s, (a + y) / 2, 0.08), [0.13, y - a, 0.13], aged(0xb5afa2, i, r)]); tr(s - 0.2, Math.min(sB, s + 0.2), y, y + 0.22, 0.28, 0xb9b3a6, i); } });
  cornice(sA, sB, 28.6, 0xaaa497, 5); tr(sA, sB, 28.6, 29.4, 0.3, 0xa7a194); shop("graystone", sA, sB, 5, 6.6, 0.6);
  // C: three floors of square-headed windows over three wide ones with flat arches; cream terra cotta assumed
  const rowsC = [[12, 15.5], [16.6, 19.8], [20.9, 24.3]], gC = (sC - sB - 0.5) / 6;
  punched("cream", F, sB, sC, 6.6, 29.4, [...grid(sB + 0.25, sC - 0.25, 6, 0.95, rowsC), ...grid(sB + 0.25, sC - 0.25, 3, 1.1, [[7.2, 10.6, 0.45]])], { deep: 0.4, glass: 0x4d5a58 });
  rowsC.forEach(([a, b], r) => { tr(sB, sC, a - 0.3, a - 0.05, 0.22, 0xdccfb4, r); for (let i = 0; i < 6; i++) { const m = sB + 0.25 + (i + 0.5) * gC; tr(m - 0.78, m + 0.78, b + 0.05, b + 0.4, 0.26, 0xdfd3b9, i); bar(F, m - 0.7, m + 0.7, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, -0.39, -0.3, 0x343734); } for (let i = 1; i < 6; i++) { const s = sB + 0.25 + i * gC; tr(s - 0.22, s + 0.22, a, b, 0.1, 0xd9ccb1, i); tr(s - 0.32, s + 0.32, b - 0.35, b, 0.2, 0xe0d4ba, i); } });
  tr(sB, sC, 11.1, 11.5, 0.35, 0xdccfb4); cornice(sB, sC, 28, 0xd6c9ae, 9); tr(sB, sC, 28, 29.4, 0.2, 0xd2c5aa); shop("cream", sB, sC, 5, 6.6, 0.55);
  // D: two giant columns, one narrow and one very wide bay of glass, five floors; tan terra cotta assumed
  const dw = sD - sC, D1 = sC + dw * 0.034, D2 = sC + dw * 0.14, c1 = sC + dw * 0.215, D3 = sC + dw * 0.275, D4 = sC + dw * 0.9, c2 = sC + dw * 0.95;
  const rowsD = [[1, 5.4], [6.9, 10.5], [11.6, 14.7], [15.8, 19], [20, 23.2], [24.4, 27.3]]; punched("tan", F, sC, sD, 0, 31.4, rowsD.flatMap(([a, b]) => [[D1, D2, a, b], [D3, D4, a, b]]), { deep: 0.4, glass: 0x54676a, mull: 1.75, mc: 0x4a4b46 });
  for (const [a, b] of rowsD.slice(1)) for (const [l, h] of [[D1, D2], [D3, D4]]) tr(l, h, a - 0.4, a - 0.15, 0.13, 0xcfbb9c, 3);
  for (const s of [c1, c2]) { drums.push([F.at(s, 14.6, 0.1), [0.5, 27.4, 0.5], 0xcdb999]); tr(s - 0.7, s + 0.7, 0, 0.9, 0.7, 0xbfab8c); tr(s - 0.62, s + 0.62, 28.3, 28.9, 0.7, 0xd3c0a1); tr(s - 0.8, s + 0.8, 28.9, 29.5, 0.85, 0xd8c6a8); }
  tr(sC, sD, 29.5, 30.3, 0.6, 0xc9b596, 4); tr(sC, sD, 30.3, 30.65, 0.95, 0xd3c0a1, 5); tr(sC, sD, 30.65, 31.4, 0.3, 0xc4b091, 6); for (let i = 0; i < 9; i++) tr(D3 + 0.35 + i * (D4 - D3 - 1.1) / 8, D3 + 0.75 + i * (D4 - D3 - 1.1) / 8, 27.75, 28.9, 0.14, 0xd6c4a6, i);
  // the south pavilion: a tall dark window beside a narrow one, in scored stone
  punched("precast", F, sD, F.L, T1, POD, [[sD + 1.8, sD + 6.7, 12.2, 29.5], [sD + 9.3, sD + 11, 12.2, 26]], { mull: 1.5 }); bar(F, sD + 7.1, sD + 8.8, 12.2, 29.5, -0.05, 0.12, 0xa79c88); for (let y = 13; y < 29; y += 2.7) bar(F, sD + 7.35, sD + 8.55, y, y + 1.7, 0.1, 0.18, 0xb9ae99);
  punched("base", F, sD, F.L, 0, T1, [[sD + 1.4, sD + 11.4, 0.4, 6.3]], { mull: 1.7, glass: 0x5f7675 }); bar(F, sD, F.L, T1, T1 + 0.5, -0.05, 0.22, 0xbab09e); bar(F, sD, F.L, 10.8, 11.2, -0.05, 0.16, 0xbab09e);

  // behind the old fronts: narrow roofs, a scored wall set back, a sunken strip, then the terrace's planted edge
  const SB = -1.3, TR = 30.4, T0 = -2.1, TW = -5.2;
  for (const [a, b, top] of [[P0, sA, 29.2], [sA, sC, 29.4], [sC, sD, 31.4]]) { face("precast", F, a, b, 28.6, top, -0.45, -1); ledge("gravel", F, a, b, top, -0.45, 0, 1); }
  ledge("gravel", F, P0, sD, 28.6, SB, -0.45, 1); face("precast", F, P0, sD, 28.6, 32.4, SB); ledge("precast", F, P0, sD, 32.4, T0, SB, 1); face("precast", F, P0, sD, TR, 32.4, T0, -1); ledge("metalroof", F, P0, sD, TR, TW, T0, 1); face("precast", F, P0, sD, TR, POD + 0.9, TW); ledge("precast", F, P0, sD, POD + 0.9, TW - 0.4, TW, 1); face("precast", F, P0, sD, POD, POD + 0.9, TW - 0.4, -1);
  cheek("precast", F, P0, 28.6, POD + 0.75, TW, 0, 1); cheek("precast", F, sD, 28.6, POD + 0.75, TW, 0, -1); cheek("tan", F, sC + 0.03, 29.4, 31.4, -0.45, 0, -1); cheek("buff", F, sA - 0.03, 29.2, 29.4, -0.45, 0, -1);
  for (let s = P0 + 1.5; s < sD - 1; s += 2.4) bar(F, s, s + 0.12, TR, TR + 0.12, TW, T0, 0x87908d);

  // ---------- the podium roof: terraces and the pool house ----------
  const foot = [[NX1, NZ], [NX0, NZ], [NX0, SH], [-3.6, SH], [-3.6, -25.6], ...WC, [-2.7, 3.4], [-2.7, SW], [WX, SW], [WX, WZ], [WX2, WZ], [WX2, SZ], ...GC.filter(([x]) => x < 25), xz(eLow, 0), ...eLow.cuts(0.01, eLow.L).slice(1).map((s) => xz(eLow, s)), [NX1, SH]];
  flat("paver", [NWc, xz(F, P0), xz(F, P0, TW - 0.4), xz(F, sD, TW - 0.4), xz(F, sD), SWc, SEc, NEc, NB], POD, true, [foot]);
  const tree = (x, z, y, h, i) => { drum(x, y, z, 0.09, h * 0.5, 0x5e5040); for (const [a, b, c, r] of [[0, 0.62, 0, 0.3], [0.17, 0.5, 0.1, 0.22], [-0.16, 0.52, -0.12, 0.22], [0, 0.84, 0.02, 0.2]]) leaves.push([[x + a * h, y + b * h, z + c * h], i + a, [r * h, r * h * 0.95, r * h], [0x7c8c45, 0x6b7f42, 0x8a9249][i % 3]]); };
  // an oval raised planter with a low light wall, lawn and a small tree
  const oval = (x, z, a, b, i) => { const p = Array.from({ length: 14 }, (_, j) => { const t = -j / 14 * Math.PI * 2; return [x + a * Math.cos(t), z + b * Math.sin(t)]; }); band("concrete", p, -0.12, 0.12, POD, POD + 0.62, { closed: true }); flat("lawn", p, POD + 0.5); tree(x, z, POD + 0.5, 3.6 + 1.2 * rnd(i, 8), i); for (let j = 0; j < 4; j++) shrub(x + (rnd(i, j, 1) - 0.5) * a, POD + 0.5, z + (rnd(i, j, 2) - 0.5) * b * 1.2, 0.45, i * 9 + j + 500); };
  const patch = (x0, x1, z0, z1) => flat("lawn", [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], POD + 0.06);
  patch(-13.4, -8.6, -28, -14); patch(-13.4, -9, -10, 4); patch(-13, -5, 8, 24); patch(-24, -20.6, -41.8, -31.5);
  oval(-11, -24.6, 1.5, 2.6, 1); oval(-11, -17.4, 1.5, 2.6, 2); oval(-11.2, -6.4, 1.5, 2.6, 3); oval(-11.2, 0.6, 1.5, 2.6, 4); oval(-9, 12, 2.4, 1.9, 5); oval(-9, 19.6, 2.4, 1.9, 6); oval(-5.8, 26.6, 1.7, 1.3, 7);
  bed(-19.3, -18.2, -27.6, 28.6, POD, 0.9, 0.62); bed(-24.6, 0.2, -42.9, -41.9, POD, 0.8, 0.6); bed(-24.9, -24, -41.4, -30.2, POD, 0.8, 0.6); bed(1.6, 6, -42.4, -41.5, POD, 0.8, 0.6);
  for (const [x, z] of [[-17, -36], [-11.5, -37], [-6, -37.4], [-15.6, -20], [-15.6, -4], [-15.6, 12]]) table(x, z, POD); for (let i = 0; i < 5; i++) tree(-21.4 + i * 4.3, -33.2 + (i % 2), POD, 3.4 + rnd(i, 9), i + 20);
  for (const [x0, x1, z] of [[12, 19, 40.2], [20.6, 24, 40.2]]) block(x0, x1, z - 1.1, z + 1.1, POD, POD + 1.3, 0xa0a4a0);
  /* The pool house: glass walls under a roof that bends down from 38.2 m on the north to 36 on the south */
  { const x0 = -23, x1 = -1.9, z0 = 30.4, z1 = 43.2, H = (z) => 38.2 - 2.4 * Math.pow((z - z0 + 0.9) / (z1 - z0 + 0.9), 1.8), n = 10, zs = Array.from({ length: n + 1 }, (_, i) => z0 - 0.9 + (z1 - z0 + 0.9) * i / n);
    const nW = wall([x1, z0], [x0, z0]), wW = wall([x0, z0], [x0, z1]), eW = wall([x1, z1], [x1, z0]);
    for (let i = 0; i < n; i++) { const a = zs[i], b = zs[i + 1], l = x0 - 0.7, r = x1 + 0.7, h = 0.32; quad("metalroof", [[l, H(a), a], [r, H(a), a], [r, H(b), b], [l, H(b), b]], [0, 1, 0]); quad("metalroof", [[l, H(a) - h, a], [r, H(a) - h, a], [r, H(b) - h, b], [l, H(b) - h, b]], [0, -1, 0]); for (const [x, s] of [[l, -1], [r, 1]]) { quad("concrete", [[x, H(a) - h, a], [x, H(b) - h, b], [x, H(b), b], [x, H(a), a]], [s, 0, 0]);
        const q = x - s * 0.7, za = Math.max(a, z0); quad("crown", [[q, POD, za], [q, POD, b], [q, H(b) - h, b], [q, H(za) - h, za]], [s, 0, 0]); } }
    for (const [z, s] of [[zs[0], -1], [z1, 1]]) quad("concrete", [[x0 - 0.7, H(z) - 0.32, z], [x1 + 0.7, H(z) - 0.32, z], [x1 + 0.7, H(z), z], [x0 - 0.7, H(z), z]], [0, 0, s]);
    face("crown", nW, 0, nW.L, POD, H(z0) - 0.32); quad("precast", [[x0, POD, z1], [x1, POD, z1], [x1, H(z1) - 0.32, z1], [x0, H(z1) - 0.32, z1]], [0, 0, 1], uvs(0, x1 - x0, POD, 36));
    for (let i = 0; i < 9; i++) { const W = nW.L / 9; pane(nW, i * W + 0.1, (i + 1) * W - 0.1, POD + 0.3, H(z0) - 0.5, 0.03, sky(nW, i * W, 36)); if (i) bar(nW, i * W - 0.07, i * W + 0.07, POD, H(z0) - 0.32, 0, 0.16, 0xb9b3a6); }
    for (const [w, up] of [[wW, (s) => z0 + s], [eW, (s) => z1 - s]]) for (let i = 0; i < 6; i++) { const W = w.L / 6; pane(w, i * W + 0.1, (i + 1) * W - 0.1, POD + 0.3, Math.min(H(up(i * W)), H(up((i + 1) * W))) - 0.42, 0.03, sky(w, i * W, 36)); }
    for (let i = 1; i < 11; i++) { const x = x0 - 0.7 + (x1 - x0 + 1.4) * i / 11; for (let j = 0; j < n; j++) quad("screen", [[x - 0.05, H(zs[j]) + 0.03, zs[j]], [x + 0.05, H(zs[j]) + 0.03, zs[j]], [x + 0.05, H(zs[j + 1]) + 0.03, zs[j + 1]], [x - 0.05, H(zs[j + 1]) + 0.03, zs[j + 1]]], [0, 1, 0]); } }

  // ---------- sidewalks ----------
  const curbA = [[-28.3, 43.5], [-30.3, -47.7], [6.2, -47.2], [25.8, -45.1]], inner = [SEc, NEc, NB, NWc, SWc], K = 0.13;
  flat("walk", [[27.2, 43.5], SEc, NEc, NB, NWc, SWc, ...curbA], K); band("base", [[-28.3, 43.5], [-30.3, -47.7], [6.2, -47.2], [25.8, -45.1], [27.2, 43.5]].reverse(), -0.2, 0.02, 0, K + 0.015);
  const lamp = (x, z) => { drum(x, K, z, 0.2, 0.7, 0x2a2f31); drum(x, K + 0.7, z, 0.07, 3.6, 0x2a2f31); block(x - 0.42, x + 0.42, z - 0.04, z + 0.04, 4.1, 4.17, 0x2a2f31); for (const s of [-0.36, 0.36]) leaves.push([[x + s, 4.45, z], 0, [0.19, 0.28, 0.19], 0xe9e4d4]); };
  for (const x of [-22, -6, 10]) lamp(x, -46.4); for (const z of [-34, -12, 10, 32]) lamp(-29 + (z + 43) * 0.0215, z);
  for (const x of [-15, 1]) { bed(x - 2.4, x + 2.4, -46.6, -45.4, K, 0.5, 0.42, 0xa8a59c); tree(x, -46, K + 0.5, 4.6, x + 40); } for (const z of [-26, -2, 20]) bed(-28.8 + (z + 43) * 0.0215, -27.9 + (z + 43) * 0.0215, z - 2, z + 2, K, 0.5, 0.34, 0xa8a59c);
  for (const [z, x] of [[-22, 26.6], [-8, 26.8]]) { drum(x, K, z, 0.45, 0.6, 0x6d706c); shrub(x, K + 0.55, z, 0.42, z + 900); }

  // ---------- put it together ----------
  for (const [name, bag] of Object.entries(bags)) {
    if (!bag.length) { delete mats[name]; continue; }
    const g = new THREE.BufferGeometry(), p = new Float32Array(bag.length * 3), n = new Float32Array(bag.length * 3), t = new Float32Array(bag.length * 2);
    bag.forEach(([a, uv, m], i) => { p.set(a, i * 3); n.set([m.x, m.y, m.z], i * 3); t.set(uv, i * 2); });
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); g.setAttribute("uv", new THREE.BufferAttribute(t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = `heritage-${name}`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), col = new THREE.Color(), eul = new THREE.Euler();
  const instances = (name, geo, list) => {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, metalness: 0 }); m.name = `heritage-${name}`;
    const mesh = new THREE.InstancedMesh(geo, m, list.length); mesh.name = `heritage-${name}`;
    // turn about y, then `roll` in the wall's own plane (the stones of the arches)
    list.forEach(([pos, spin, size, color, roll = 0], i) => { mesh.setMatrixAt(i, M.compose(V(pos), Q.setFromEuler(eul.set(0, spin, roll === 0 ? 0 : -roll, "YXZ")), V(size))); mesh.setColorAt(i, col.set(color)); });
    mesh.castShadow = name !== "panes"; mesh.receiveShadow = true; mesh.computeBoundingSphere(); root.add(mesh);
  };
  instances("panes", new THREE.PlaneGeometry(1, 1), panes); instances("cubes", new THREE.BoxGeometry(1, 1, 1), cubes);
  instances("drums", new THREE.CylinderGeometry(1, 1, 1, 10), drums.map(([p, s, c]) => [p, 0, s, c])); instances("leaves", new THREE.IcosahedronGeometry(1, 0), leaves);
  return root;
}
