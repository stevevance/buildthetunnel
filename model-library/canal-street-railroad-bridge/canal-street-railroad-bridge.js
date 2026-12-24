// The Canal Street Railroad Bridge: the vertical-lift bridge that carries Amtrak's two tracks over the South Branch of the
// Chicago River, just south of Ping Tom Memorial Park. Built 1914 for the Pennsylvania Railroad (Waddell & Harrington).
// Drawn as it stands today, with the lift span down and in place for trains. For Chicago Cityscape's Development Map; not
// in view in the cab-ride film.
//
// Where the numbers come from (sources and images: canal-street-railroad-bridge.md):
//   Measured, 2022 Cook County LiDAR: the ground beside the towers (593.1 ft NAVD88 = y 0), the river (576.08 ft, y -5.19), the
//     top of rail on the span (594.3 ft, y 0.35), the top chord (y 10 at the ends to 13.2), the house's roof (y 20.1), the
//     tower tops (y 50-55, a mast at 59), the platforms' overhang past the shore-side legs, the low fender piers.
//   Measured, 2025 aerial: panel points 8.31 m apart, trusses 9.6 m apart, the west truss one panel south of the east one
//     (so a skew of 41 degrees; published: about 40). 10 panels x 8.31 m = 83.1 m, the published span of 272.8 ft.
//   Measured, OpenStreetMap: both track centerlines (ways 56242476, 56242484 and the ways they join), the house's outline.
//   Counted or scaled from photos: Pratt trusses with ten panels, four X-braced tower panels a side, 32 sheaves and 64 cables
//     (published), counterweights with stepped shoulders and rusted straps, chains, platforms, stairs.
//   Assumed: member sizes, floor system, the stairs' exact flights, pier shapes under the towers, the equipment huts'
//     details, walkway widths, the south tower as the north one turned half round.
//   Left out: the graffiti on the counterweights, signal equipment, the river, trains.
//
// y = 0 is street grade beside the bridge. The map's flat ground doesn't hide what is under y = 0, so the piers stop at
// pierBottom (default -3.6) and not at the river's surface (-5.19). Pass { pierBottom: -5.19 } where the river has its depth.
//
// About 57,000 triangles, 17 materials.
// Coordinates are local metres, x east, y up, z south, from `origin` [lon, lat].
export const CANAL_STREET_RAILROAD_BRIDGE_CENTRE = [-87.63701, 41.85565];
export const CANAL_STREET_RAILROAD_BRIDGE_GROUND_NAVD88_M = 180.777;
const C = CANAL_STREET_RAILROAD_BRIDGE_CENTRE;
const KX = 111320 * Math.cos(C[1] * Math.PI / 180), KZ = 111070;
const X0 = -11, X1 = 17, Z0 = -87, Z1 = 87;                      // what the model covers
export const CANAL_STREET_RAILROAD_BRIDGE_BBOX = [C[0] + X0 / KX, C[1] - Z1 / KZ, C[0] + X1 / KX, C[1] - Z0 / KZ].map((v) => +v.toFixed(6));

const shift = (origin) => [(C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - C[1]) * KZ];
const ring = (pts, origin) => { const [dx, dz] = shift(origin); return [...pts, pts[0]].flatMap(([x, z]) => [+(x + dx).toFixed(2), +(z + dz).toFixed(2)]); };
// The bridge's whole footprint, as closed flat rings [x, z, ...]
export function canalStreetRailroadBridgeSite(origin = C) {
  return [ring([[-7, -61], [6, -72], [9, -72], [9, 60], [-5, 71], [-7, 71]], origin)];
}
// The basemap building the model stands in for: OpenStreetMap's "Canal Street Railroad Bridgehouse" (way 1324092056), the
// house on top of the lift span, which a map would draw as a box standing on the river
export function canalStreetRailroadBridgeBuildingFootprints(origin = C) {
  return [ring([[4.18, -8.77], [4.27, -5.86], [5.49, -5.81], [5.58, 3.23], [4.34, 3.38], [4.31, 6.18], [-3.17, 6.15], [-3.18, 2.83], [-3.74, 2.9],
    [-3.76, 1.02], [-4.98, 1], [-4.97, -3.45], [-3.88, -3.48], [-3.88, -8.73]], origin)];
}

/* ---- the frame ---- */
const XW = -4.4, XE = 5.2, PANEL = 8.31, ZE0 = -46.3;            // the trusses, and the east truss's north end
const nodeZ = (k) => ZE0 + PANEL * k;                            // panel points 0-10 on the east truss, 1-11 on the west
const topY = (j) => 9.55 + 3.2 * (1 - ((j - 5) / 5) ** 2), BOT = -1.05;
const RAIL = 0.35, XC = 0.4, ZC = (nodeZ(0) + nodeZ(11)) / 2;    // the bridge's middle: the south tower is the north one turned about it
const TRACKS = [                                                 // OpenStreetMap's centerlines, from north to south
  [[-2.31, -93.5], [-1.56, -39.45], [-1.48, 42.12], [-1.57, 65.86], [-1.04, 111.81]],
  [[1.61, -93.61], [2.2, -42.83], [2.31, 38.25], [2.48, 70.27], [3.02, 153.73]],
];
const TRACK_END = 85;
const trackX = (t, z) => { const p = TRACKS[t]; let i = 1; while (i < p.length - 1 && p[i][1] < z) i++; const [a, b] = [p[i - 1], p[i]]; return a[0] + (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]); };

const add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s];
const sub = (a, b) => add(a, b, -1);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a) => Math.hypot(...a), unit = (a) => { const l = len(a) || 1; return a.map((v) => v / l); };
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

export function buildCanalStreetRailroadBridge({ THREE, origin = C, pierBottom = -3.6 } = {}) {
  const root = new THREE.Group(); root.name = "canal-street-railroad-bridge";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);

  /* ---- materials: weathered surfaces painted on small canvases, one material per look ---- */
  const skin = (seed, base, spots, { size = 512, streaks = [], lines = null } = {}) => {
    const cv = document.createElement("canvas"); cv.width = cv.height = size;
    const c = cv.getContext("2d"), r = rng(seed); c.fillStyle = base; c.fillRect(0, 0, size, size);
    const wrap = (x, y, w, h, draw) => { for (const dx of [0, -size]) for (const dy of [0, -size]) if (x + dx + w > 0 && y + dy + h > 0) draw(x + dx, y + dy); };
    for (const [color, n, lo, hi, alpha] of spots) for (let i = 0; i < n; i++) {
      const w = lo + r() * (hi - lo), h = w * (0.5 + r()), x = r() * size, y = r() * size, a = alpha * (0.4 + 0.6 * r()), e = r() * 3;
      c.fillStyle = color; c.globalAlpha = a;
      wrap(x, y, 2 * w, 2 * h, (X, Y) => { c.beginPath(); c.ellipse(X + w / 2, Y + h / 2, w / 2, h / 2, e, 0, 7); c.fill(); });
    }
    for (const [color, n, w, h, alpha] of streaks) for (let i = 0; i < n; i++) {
      const x = r() * size, y = r() * size, l = h * (0.3 + r()), b = w * (0.4 + r());
      wrap(x, y, b, l, (X, Y) => { const g = c.createLinearGradient(0, Y, 0, Y + l); g.addColorStop(0, color); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.globalAlpha = alpha; c.fillRect(X, Y, b, l); });
    }
    c.globalAlpha = 1;
    if (lines) { c.fillStyle = lines[0]; c.globalAlpha = lines[3] ?? 0.5; for (let x = 0; x < size; x += lines[1]) c.fillRect(x, 0, lines[2], size); c.globalAlpha = 1; }
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  };
  const M = (name, color, map = null, extra = {}) => { const m = new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, map, roughness: 0.88, metalness: 0.05, side: THREE.DoubleSide, ...extra }); m.name = name; return m; };
  const MAT = {
    tower: M("tower steel", 0, skin(3, "#52453d", [["#3d322b", 160, 6, 30, 0.14], ["#6d4833", 700, 1, 9, 0.3], ["#7d7167", 260, 1, 7, 0.25]], { streaks: [["#6b4430", 60, 6, 130, 0.25]] })),
    girder: M("sheave girder steel", 0, skin(5, "#503e35", [["#3a2c26", 140, 6, 30, 0.15], ["#6f4630", 600, 1, 9, 0.3]], { streaks: [["#74492f", 60, 7, 160, 0.28]], lines: ["#33271f", 128, 4, 0.5] })),
    span: M("span steel", 0, skin(7, "#8a7c6e", [["#74533c", 1300, 1, 11, 0.38], ["#a89d90", 700, 1, 9, 0.4], ["#4d382c", 600, 1, 6, 0.4]], { streaks: [["#6b442e", 110, 7, 150, 0.4]] })),
    rust: M("rusted straps and chains", 0x553c30),
    rail: M("running rails", 0x7b6a5e, null, { roughness: 0.6, metalness: 0.2 }),
    tie: M("ties", 0x57493e),
    ballast: M("ballast", 0, skin(11, "#b0aaa0", [["#9d968b", 500, 2, 8, 0.6], ["#c3beb5", 500, 2, 7, 0.6]], { size: 256 })),
    pier: M("pier concrete", 0, skin(13, "#a39b8d", [["#8b8274", 60, 10, 60, 0.35], ["#b9b2a5", 60, 8, 50, 0.4]], { size: 256, streaks: [["#6e6355", 30, 6, 90, 0.4]] })),
    weight: M("counterweight concrete", 0, skin(17, "#a99577", [["#a5824f", 50, 20, 130, 0.28], ["#c8baa0", 60, 16, 110, 0.4], ["#8f8069", 50, 4, 34, 0.3]], { streaks: [["#86592f", 22, 16, 150, 0.35], ["#6a5a47", 10, 8, 120, 0.3]] })),
    siding: M("house siding", 0, skin(19, "#968d81", [["#75543f", 700, 1, 10, 0.35], ["#b3aca0", 400, 1, 10, 0.4]], { streaks: [["#67452f", 90, 6, 190, 0.4]], lines: ["#4c4037", 32, 3, 0.45] })),
    roof: M("house roof", 0, skin(23, "#b4b7b9", [["#a2a5a6", 40, 12, 60, 0.35], ["#8f7a68", 24, 4, 20, 0.25]], { lines: ["#7f8486", 42.67, 5, 0.7] })),
    trim: M("eaves and doors", 0x4b4139),
    glass: M("window openings", 0x23262a),
    grate: M("walkway grating", 0x66625b),
    hand: M("handrails", 0x5a4c43),
    cable: M("cables", 0x2b2826, null, { roughness: 0.7 }),
    shutter: M("sheave housing panels", 0xa29e94),
  };

  /* ---- merged geometry: one mesh per material ---- */
  const bins = new Map(); let turn = false;                       // turn: draw the south tower
  const T = ([x, y, z]) => (turn ? [2 * XC - x, y, 2 * ZC - z] : [x, y, z]);
  const quad = (mat, a, b, c, d, s = 5) => {
    let q = bins.get(mat); if (!q) bins.set(mat, (q = { p: [], n: [], u: [] }));
    const P = [a, b, c, d].map(T), n = unit(cross(sub(P[1], P[0]), sub(P[2], P[0]))), ax = n.map(Math.abs);
    const uv = ([x, y, z]) => (ax[1] > 0.72 ? [x / s, z / s] : ax[0] > ax[2] ? [z / s, y / s] : [x / s, y / s]);
    for (const i of c === d ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]) { q.p.push(...P[i]); q.n.push(...n); q.u.push(...uv(P[i])); }
  };
  // a box between two points: w across (along `side`), d the other way
  const bar = (mat, a, b, w, d, side = [1, 0, 0], caps = true, s) => {
    const ax = unit(sub(b, a)), v = unit(cross(ax, side)), u = unit(cross(v, ax));
    const k = (p, i, j) => add(add(p, u, i * w / 2), v, j * d / 2), A = [k(a, -1, -1), k(a, 1, -1), k(a, 1, 1), k(a, -1, 1)], B = [k(b, -1, -1), k(b, 1, -1), k(b, 1, 1), k(b, -1, 1)];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(mat, A[i], A[j], B[j], B[i], s); }
    if (caps) { quad(mat, A[3], A[2], A[1], A[0], s); quad(mat, ...B, s); }
  };
  const box = (mat, x0, x1, y0, y1, z0, z1, s) => bar(mat, [(x0 + x1) / 2, y0, (z0 + z1) / 2], [(x0 + x1) / 2, y1, (z0 + z1) / 2], x1 - x0, z1 - z0, [1, 0, 0], true, s);
  // a prism from an outline in plan (counterclockwise from above or not: materials are double-sided)
  const prism = (mat, pts, y0, y1, s) => {
    let area = 0; pts.forEach(([x, z], i) => { const q = pts[(i + 1) % pts.length]; area += x * q[1] - q[0] * z; });
    const P = area > 0 ? [...pts].reverse() : pts, n = P.length;
    for (let i = 0; i < n; i++) { const [a, b] = [P[i], P[(i + 1) % n]]; quad(mat, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], s); }
    for (let i = 1; i < n - 1; i++) { const t = (p, y) => [p[0], y, p[1]]; quad(mat, t(P[0], y1), t(P[i], y1), t(P[i + 1], y1), t(P[i + 1], y1), s); quad(mat, t(P[0], y0), t(P[i + 1], y0), t(P[i], y0), t(P[i], y0), s); }
  };
  // a built-up member: two solid plates `w` apart along `side`, joined on the other two faces by zigzag lacing bars
  const laced = (mat, a, b, w, d, side, { t = 0.07, bars = true, pitch = 1 } = {}) => {
    const ax = unit(sub(b, a)), v = unit(cross(ax, side)), u = unit(cross(v, ax)), L = len(sub(b, a));
    for (const s of [-1, 1]) bar(mat, add(a, u, s * (w - t) / 2), add(b, u, s * (w - t) / 2), t, d, u, false);
    if (!bars) return;
    const n = Math.max(2, Math.round(L / (w * pitch))), e = w / 2 - t * 0.6, h = 0.05;
    for (const f of [-1, 1]) for (let i = 0; i < n; i++) {
      const s = i % 2 ? 1 : -1, off = f * (d / 2 - 0.03), p = add(add(add(a, ax, L * i / n), u, -s * e), v, off), q = add(add(add(a, ax, L * (i + 1) / n), u, s * e), v, off), m = unit(cross(unit(sub(q, p)), v));
      quad(mat, add(p, m, -h), add(q, m, -h), add(q, m, h), add(p, m, h));
    }
  };
  // a railing along a polyline (at its feet): posts, a top rail and a middle rail
  const railing = (pts, { h = 1.05, gap = 2.1, mat = "hand" } = {}) => {
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [pts[i - 1], pts[i]], L = len(sub(b, a)), n = Math.max(1, Math.round(L / gap)), side = Math.abs(b[1] - a[1]) > 0.9 * L ? [1, 0, 0] : [0, 1, 0];
      for (const y of [h, h * 0.52]) bar(mat, add(a, [0, y, 0]), add(b, [0, y, 0]), 0.055, 0.055, side, false);
      for (let k = i === 1 ? 0 : 1; k <= n; k++) { const p = lerp(a, b, k / n); bar(mat, p, add(p, [0, h, 0]), 0.055, 0.055, [1, 0, 0], false); }
    }
  };
  // a flight of stairs, w wide along `side`
  const stair = (a, b, w, side = [1, 0, 0]) => {
    for (const s of [-1, 1]) { const o = side.map((v) => v * s * w / 2), p = add(a, o), q = add(b, o); bar("hand", p, q, 0.05, 0.24, side, false); railing([p, q], { h: 0.95, gap: 2.6 }); }
    const n = Math.round(Math.abs(b[1] - a[1]) / 0.27), run = unit([b[0] - a[0], 0, b[2] - a[2]]);
    for (let i = 1; i < n; i++) { const p = lerp(a, b, i / n), q = add(p, run, 0.13), r = add(p, run, -0.13), o = side.map((v) => v * w / 2); quad("grate", sub(r, o), add(r, o), add(q, o), sub(q, o)); }
  };
  // a diamond lattice between two top corners and a level bottom edge
  const lattice = (mat, a, b, bottom, step = 0.72) => {
    const dir = unit([b[0] - a[0], 0, b[2] - a[2]]), W = Math.hypot(b[0] - a[0], b[2] - a[2]), H = a[1] - bottom, nrm = cross(dir, [0, 1, 0]);
    const at = (s, y, o) => add([a[0] + dir[0] * s, bottom + y, a[2] + dir[2] * s], nrm, o);
    for (const m of [1, -1]) for (let c = -H + step / 2; c < W; c += step) {
      const s0 = Math.max(0, c), s1 = Math.min(W, c + H); if (s1 - s0 < 0.3) continue;
      const y = (s) => (m > 0 ? s - c : H - (s - c)), p = at(s0, y(s0), m * 0.04), q = at(s1, y(s1), m * 0.04), k = unit(cross(sub(q, p), nrm));
      quad(mat, add(p, k, -0.045), add(q, k, -0.045), add(q, k, 0.045), add(p, k, 0.045));
    }
    bar(mat, at(0, 0, 0), at(W, 0, 0), 0.34, 0.24, nrm, false);
  };
  const gusset = (mat, p, w, h, t, u = [0, 0, 1]) => {             // an eight-sided plate, w along u, h tall, t thick
    const n = unit(cross(u, [0, 1, 0])), c = 0.17, O = [[-1, -1 + 2 * c], [-1, 1 - 2 * c], [-1 + 2 * c, 1], [1 - 2 * c, 1], [1, 1 - 2 * c], [1, -1 + 2 * c], [1 - 2 * c, -1], [-1 + 2 * c, -1]];
    const at = ([i, j], s) => add(add(add(p, u, i * w / 2), [0, 1, 0], j * h / 2), n, s * t / 2);
    for (let i = 0; i < 8; i++) quad(mat, at(O[i], -1), at(O[(i + 1) % 8], -1), at(O[(i + 1) % 8], 1), at(O[i], 1));
    for (const s of [-1, 1]) for (let i = 1; i < 7; i++) { const f = [at(O[0], s), at(O[i], s), at(O[i + 1], s)]; if (s > 0) f.reverse(); quad(mat, ...f, f[2]); }
  };

  /* ---- the lift span ---- */
  const side = (E) => ({ x: E ? XE : XW, k0: E ? 0 : 1, out: E ? 1 : -1 });
  for (const E of [true, false]) {
    const { x, k0, out } = side(E), t = (j) => [x, topY(j), nodeZ(j + k0)], b = (j) => [x, BOT, nodeZ(j + k0)];
    for (let j = 0; j < 10; j++) { bar("span", t(j), t(j + 1), 0.92, 0.86, [1, 0, 0], j === 0 || j === 9); bar("span", t(j).map((v, i) => v + (i === 1 ? 0.45 : 0)), t(j + 1).map((v, i) => v + (i === 1 ? 0.45 : 0)), 1.14, 0.05); }
    bar("span", add(b(0), [0, 0, -0.45]), add(b(10), [0, 0, 0.45]), 0.94, 1.0);
    for (let j = 0; j <= 10; j++) {                                // each panel point: a post, and its gussets
      laced("span", b(j), t(j), 0.78, j % 10 ? 0.62 : 0.95, [1, 0, 0]);
      gusset("span", add(b(j), [0, 0.45, 0]), j % 10 ? 1.9 : 1.6, 2.1, 0.985); gusset("span", add(t(j), [0, -0.35, 0]), j % 10 ? 1.8 : 1.6, 1.7, 0.965);
    }
    for (let j = 0; j < 10; j++) laced("span", j < 5 ? t(j) : t(j + 1), j < 5 ? b(j + 1) : b(j), 0.72, 0.72 - 0.05 * Math.min(j, 9 - j), [1, 0, 0]);
    railing(Array.from({ length: 11 }, (_, j) => add(t(j), [out * 0.5, 0.47, 0])));
    // the operating ropes along the chord, on small guide sheaves
    for (const o of [-0.1, 0.12]) for (let j = 0; j < 10; j++) bar("cable", add(t(j), [o, 0.95, 0]), add(t(j + 1), [o, 0.95, 0]), 0.04, 0.04, [1, 0, 0], false);
    for (let j = 0; j <= 10; j += 2) box("rust", x - 0.22, x + 0.22, topY(j) + 0.45, topY(j) + 1.15, nodeZ(j + k0) - 0.28, nodeZ(j + k0) + 0.28);
    // the walkway inside each truss, at track level
    const wx = E ? 4.45 : -3.62;
    box("grate", wx - 0.4, wx + 0.4, 0.02, 0.1, nodeZ(k0), nodeZ(k0 + 10));
    railing([[wx + out * 0.36, 0.1, nodeZ(k0) + 0.3], [wx + out * 0.36, 0.1, nodeZ(k0 + 10) - 0.3]], { gap: 2.77 });
  }
  const yAt = (E, k) => topY(k - (E ? 0 : 1));
  for (let k = 1; k <= 10; k++) {                                  // square across the bridge at each shared panel point
    const z = nodeZ(k), w = [XW, yAt(false, k), z], e = [XE, yAt(true, k), z];
    laced("span", w, e, 0.55, 0.5, [0, 0, 1]);
    const lo = Math.min(w[1], e[1]) - 0.3; lattice("span", [XW + 0.4, lo, z], [XE - 0.4, lo, z], 7.15);
    bar("span", [XW, 7.4, z], [XW + 2.2, 7.15, z], 0.2, 0.3, [0, 0, 1]); bar("span", [XE, 7.4, z], [XE - 2.2, 7.15, z], 0.2, 0.3, [0, 0, 1]);
    bar("span", [XW, -1.32, z], [XE, -1.32, z], 0.5, 1.3, [0, 0, 1]);                        // floor beam
    if (k < 10) for (const [p, q] of [[[XW, yAt(false, k), z], [XE, yAt(true, k + 1), z + PANEL]], [[XE, yAt(true, k), z], [XW, yAt(false, k + 1), z + PANEL]]]) {
      bar("span", p, q, 0.3, 0.22, [0, 1, 0], false); bar("span", [p[0], -1.75, p[2]], [q[0], -1.75, q[2]], 0.24, 0.2, [0, 1, 0], false);
    }
  }
  for (const [k, l] of [[0, 1], [10, 11]]) {                       // the skewed ends: portal lattice, strut and end floor beam
    const e = [XE, topY(k), nodeZ(k)], w = [XW, topY(l - 1), nodeZ(l)], u = unit(sub(w, e));
    laced("span", e, w, 0.7, 0.6, cross(u, [0, 1, 0])); lattice("span", add(e, [0, -0.3, 0]), add(w, [0, -0.3, 0]), 7.0);
    bar("span", [XE, -1.3, nodeZ(k)], [XW, -1.3, nodeZ(l)], 0.55, 1.28, cross(u, [0, 1, 0]));
  }
  for (const tr of [0, 1]) for (const g of [-0.85, 0.85]) {        // stringers under each rail
    const n = 11, za = tr ? -44.6 : -41, zb = tr ? 38.6 : 42.2, p = Array.from({ length: n }, (_, i) => za + (zb - za) * i / (n - 1));
    for (let i = 1; i < n; i++) bar("span", [trackX(tr, p[i - 1]) + g, -0.47, p[i - 1]], [trackX(tr, p[i]) + g, -0.47, p[i]], 0.32, 0.92, [1, 0, 0], i === 1 || i === n - 1);
  }
  // the walkway along the top, from the house to both towers, with the drive shaft beside it
  for (const [ks, wide] of [[[0, 1, 2, 3, 4], 1.35], [[7, 8, 9, 10], 0.85]]) {
    const pts = ks.map((k) => [1.45, (k ? Math.min(yAt(true, k), yAt(false, k) || 99) : topY(0)) + 0.5, k === 4 ? -11.5 : nodeZ(k)]);
    if (ks[0] === 7) pts.unshift([1.45, 12.95, 8.6]);
    for (let i = 1; i < pts.length; i++) { bar("grate", pts[i - 1], pts[i], wide, 0.1); bar("rust", add(pts[i - 1], [-1.35, 0.25, 0]), add(pts[i], [-1.35, 0.25, 0]), 0.16, 0.16); }
    for (const s of [-1, 1]) railing(pts.map((p) => add(p, [s * wide / 2, 0.05, 0])));
  }

  /* ---- the machinery and operator's house ---- */
  {
    const F = 13.75, EAVE = 17.1, R = 20.05, RX = 0.5, x0 = -3.2, x1 = 4.2, z0 = -8.6, z1 = 6.1, cx0 = -4.95, cx1 = 5.5, cz0 = -3.6, cz1 = 1.2, CR = 19.35, CEN = (cz0 + cz1) / 2;
    prism("trim", [[x0 - 1.1, z0 - 1.2], [x1 + 1.1, z0 - 1.2], [x1 + 1.1, z1 + 1.4], [x0 - 1.1, z1 + 1.4]], F - 0.32, F, 5);
    for (const z of [-9.3, -6.3, -3.4, 1, 4, 7]) bar("span", [XW, F - 0.55, z], [XE, F - 0.55, z], 0.35, 0.5, [0, 0, 1]);
    const wall = (a, b, y0 = F, y1 = EAVE) => quad("siding", [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 4);
    const gable = (a, b, top) => { const m = [(a[0] + b[0]) / 2, top, (a[1] + b[1]) / 2]; quad("siding", [a[0], EAVE, a[1]], [b[0], EAVE, b[1]], m, m, 4); };
    wall([x0, z1], [x1, z1]); gable([x0, z1], [x1, z1], R - 0.12); wall([x1, z0], [x0, z0]); gable([x1, z0], [x0, z0], R - 0.12);
    for (const [x, cx, s] of [[x0, cx0, -1], [x1, cx1, 1]]) {
      wall([x, z0], [x, cz0]); wall([x, cz1], [x, z1]); wall([x, cz0], [cx, cz0]); wall([cx, cz1], [x, cz1]); wall([cx, cz0], [cx, cz1]); gable([cx, cz0], [cx, cz1], CR - 0.12);
      // the cross gable's roof, run back into the main one
      for (const e of [cz0 - 0.45, cz1 + 0.45]) {
        const ye = EAVE - 0.3, back = RX + s * 0.4, A = [cx + s * 0.5, ye, e], B = [back, ye, e], D = [back, CR, CEN], G = [cx + s * 0.5, CR, CEN], up = [0, 0.13, 0];
        quad("roof", ...[A, B, D, G].map((p) => add(p, up)), 3); quad("trim", A, add(A, up), add(G, up), G);
      }
      // a door and two windows in each wing, and a canopied porch in front with its railing
      const f = cx + s * 0.03;
      for (const [a, b, c, d, m] of [[-2.3, -1.35, F + 0.05, F + 2.2, "trim"], [-0.8, 0.35, F + 1.0, F + 2.3, "glass"], [-3.2, -2.6, F + 1.1, F + 2.2, "glass"]]) box(m, f - 0.04, f + 0.04, c, d, a, b);
      box("grate", ...[cx, cx + s * 1.25].sort((p, q) => p - q), F - 0.14, F - 0.04, -3.4, 1.0);
      quad("roof", [cx, F + 2.75, -3.0], [cx + s * 1.3, F + 2.4, -3.0], [cx + s * 1.3, F + 2.4, -0.1], [cx, F + 2.75, -0.1], 3);
      for (const z of [-2.9, -0.2]) bar("hand", [cx + s * 1.18, F - 0.1, z], [cx + s * 1.18, F + 2.42, z], 0.08, 0.08);
      for (const z of [-3.1, 0.7]) bar("span", [x + s * 1.2, F - 1.4, z], [cx + s * 1.1, F - 0.15, z], 0.14, 0.14, [0, 0, 1]);
      railing([[cx, F - 0.04, -3.36], [cx + s * 1.2, F - 0.04, -3.36], [cx + s * 1.2, F - 0.04, 0.96], [cx, F - 0.04, 0.96]], { gap: 1.5 });
      // side windows of the main house, and the platform's railing round it
      const g = x + s * 0.03; for (const [a, b] of [[-7.7, -6.7], [-5.8, -4.8], [2.3, 3.3], [4.2, 5.2]]) { box("trim", g - 0.07, g + 0.03, F + 0.95, F + 2.45, a - 0.1, b + 0.1); box("glass", g - 0.05, g + 0.05, F + 1.05, F + 2.35, a, b); }
      railing([[x + s * 1.02, F, -4.7], [x + s * 1.02, F, z0 - 1.15], [RX + s * 1.4, F, z0 - 1.15]]); railing([[x + s * 1.02, F, 2.3], [x + s * 1.02, F, z1 + 1.35], [RX + 0.95 + s * 1.1, F, z1 + 1.35]]);
    }
    for (const [z, s] of [[z0, -1], [z1, 1]]) { box("trim", 0.95, 1.95, F, F + 2.15, z - 0.05, z + 0.05); box("glass", -1.9, -0.8, F + 1.05, F + 2.3, z - 0.05, z + 0.05); box("glass", 0.1, 0.9, EAVE + 0.7, EAVE + 1.6, z - 0.05 + s * 0.01, z + 0.05 + s * 0.01); }
    // the main roof
    const ez0 = z0 - 0.5, ez1 = z1 + 0.5, ye = EAVE - 0.33;
    for (const e of [x0 - 0.5, x1 + 0.5]) {
      const A = [e, ye, ez0], B = [e, ye, ez1], D = [RX, R, ez1], G = [RX, R, ez0], up = [0, 0.14, 0];
      quad("roof", ...[A, B, D, G].map((p) => add(p, up)), 3); quad("trim", ...[A, B, D, G]); quad("trim", A, B, add(B, up), add(A, up)); quad("trim", B, D, add(D, up), add(B, up)); quad("trim", A, G, add(G, up), add(A, up));
    }
    bar("trim", [RX, R + 0.15, ez0], [RX, R + 0.15, ez1], 0.4, 0.07);
    bar("rust", [RX + 0.8, R - 0.6, 3.4], [RX + 0.8, R + 1.1, 3.4], 0.2, 0.2);                 // the stovepipe
    box("shutter", 2.4, 3.9, F, F + 1.15, z1 + 0.35, z1 + 1.1);                               // an equipment cabinet on the platform
    // the stair from the house down inside the west truss to the deck
    stair([-3.72, 0.1, 12.6], [-3.72, 6.9, 7.2], 0.7); box("grate", -4.0, -3.3, 6.84, 6.92, 6.1, 7.2); stair([-3.72, 6.9, 6.1], [-3.72, F - 0.3, 1.2], 0.7);
  }

  /* ---- a tower: the north one, and the same turned half round for the south ---- */
  const UX = [XE - XW, 0, -PANEL], SK = len(UX), U = unit(UX), V = [-Math.abs(U[2]), 0, -U[0]];   // along the skewed faces (to the east), and square out from them to the shore
  const cables = [], sheaves = [];
  const tower = () => {
    const DEPTH = 15.6, FW = -39.65, LEVELS = [0.4, 12.05, 23.7, 35.35, 47.0], TOP = 50.3;
    const front = (E) => (E ? FW - PANEL : FW), leg = (E, back, y) => [E ? XE : XW, y, front(E) - (back ? DEPTH : 0)];
    for (const E of [true, false]) {
      const x = E ? XE : XW, out = E ? 1 : -1, zf = front(E), zb = zf - DEPTH;
      for (const back of [false, true]) {                          // legs, their feet and splice plates
        laced("tower", leg(E, back, -0.35), leg(E, back, 47.4), 1.0, 0.95, [1, 0, 0], { t: 0.09, pitch: 0.95 });
        const p = leg(E, back, 0); box("tower", p[0] - 0.85, p[0] + 0.85, -0.35, -0.1, p[2] - 0.8, p[2] + 0.8);
        for (const y of LEVELS.slice(0, 4)) gusset("tower", [x, y + (y < 1 ? 0.6 : 0), p[2] + (back ? 0.5 : -0.5)], 1.6, 2.1, 1.04);
      }
      for (let i = 0; i < 4; i++) {                                // four X-braced panels
        const [a, b] = [LEVELS[i], LEVELS[i + 1]], m = (a + b) / 2, IN = (p, q) => cross(unit(sub(q, p)), [1, 0, 0]);
        for (const [p, q, d] of [[leg(E, false, a), leg(E, true, b), 0.5], [leg(E, true, a), leg(E, false, b), 0.53]]) laced("tower", p, q, 0.62, d, IN(p, q));
        const mid = [x, m, (zf + zb) / 2]; gusset("tower", mid, 1.9, 1.6, 0.58);
        laced("tower", leg(E, false, m), leg(E, true, m), 0.46, 0.44, [0, 1, 0]);
        if (i) laced("tower", leg(E, false, a), leg(E, true, a), 0.62, 0.47, [0, 1, 0]);
      }
      // the pair of deep plate girders on top, with stiffeners, and the sheaves between them
      const g0 = zf + 1.75, g1 = zb - 2.75;
      for (const s of [-1, 1]) {
        const gx = x + s * 1.12; bar("girder", [gx, 48.8, g0], [gx, 48.8, g1], 0.1, 2.9);
        for (const y of [47.36, 50.24]) bar("girder", [gx, y, g0 + 0.04], [gx, y, g1 - 0.04], 0.5, 0.1);
        for (let z = g0 - 0.7; z > g1; z -= 1.55) box("girder", gx - 0.16, gx + 0.16, 47.4, 50.2, z - 0.05, z + 0.05);
      }
      for (const z of [g0, g1, zf - 3, zb + 3.2, (zf + zb) / 2]) box("girder", x - 1.05, x + 1.05, 47.6, 49.4, z - 0.06, z + 0.06);
      for (const cz of [zf + 0.1, zb - 0.9]) {
        for (const o of [-0.81, -0.27, 0.27, 0.81]) sheaves.push(T([x + o, 50.75, cz]));
        // the housing over them: walls on posts, light panels to the side, a low gabled roof
        const [a, b, c, d] = [x - 1.35, x + 1.35, cz - 1.75, cz + 1.75];
        for (const px of [a + 0.1, b - 0.1]) for (const pz of [c + 0.1, d - 0.1]) box("tower", px - 0.08, px + 0.08, TOP, 51.5, pz - 0.08, pz + 0.08);
        box("girder", a, b, 51.45, 53.5, c, d); box("shutter", a - 0.05, b + 0.05, 51.75, 53.2, c + 0.35, d - 0.35);
        for (const s of [-1, 1]) { const e = x + s * 1.55; quad("tower", [e, 53.45, c - 0.2], [e, 53.45, d + 0.2], [x, 54.1, d + 0.2], [x, 54.1, c - 0.2]); }
        for (const z of [c, d]) quad("girder", [a, 53.5, z], [b, 53.5, z], [x, 54.08, z], [x, 54.08, z]);
      }
      // the cables: 16 a side, from the span over both sheaves to the counterweight
      const cf = zf + 1.65, cb = zb - 2.45;
      for (let i = 0; i < 16; i++) { const o = [-0.81, -0.27, 0.27, 0.81][i >> 2] + ((i % 4) - 1.5) * 0.09, q = x + o; cables.push([T([x + o * 0.75, topY(0) + 0.9, cf]), T([q, 50.8, cf])], [T([q, 52.3, zf]), T([q, 52.3, zb - 0.8])], [T([q, 46.3, cb]), T([q, 50.8, cb])]); }
      box("rust", x - 0.8, x + 0.8, topY(0) + 0.42, topY(0) + 1.0, cf - 0.3, cf + 0.3); box("rust", x - 0.95, x + 0.95, 45.9, 46.4, cb - 0.25, cb + 0.25);
      for (const o of [-0.35, 0.35]) cables.push([T([x + out * 0.75 + o * 0.3, topY(0) + 0.9, zf + 1.0]), T([x + out * 0.75 + o * 0.3, 47.4, zf + 1.0])]);
      // a walkway outside the girder, and the small platform hung under its river end
      const ox = x + out * 1.97; bar("grate", [ox, TOP - 0.06, g0], [ox, TOP - 0.06, zb], 1.1, 0.08); railing([[ox + out * 0.5, TOP, zb], [ox + out * 0.5, TOP, g0], [x - out * 1.2, TOP, g0]], { gap: 2.4 });
      for (let z = g0 - 0.7; z > zb; z -= 3.1) bar("tower", [x + out * 1.2, 48.4, z], [ox + out * 0.5, TOP - 0.1, z], 0.1, 0.12, [0, 0, 1], false);
      const py = 45.6, pz = zf + 1.4; box("grate", ...[x + out * 0.6, x + out * 2.5].sort((p, q) => p - q), py, py + 0.08, zf - 2.2, pz);
      railing([[x + out * 0.6, py + 0.08, pz], [x + out * 2.45, py + 0.08, pz], [x + out * 2.45, py + 0.08, zf - 2.15], [x + out * 0.6, py + 0.08, zf - 2.15]], { gap: 1.6 });
      for (const z of [zf - 2, zf + 1.2]) { bar("tower", [x + out * 0.5, py - 1.5, z], [x + out * 2.4, py, z], 0.12, 0.12, [0, 0, 1], false); bar("tower", [x + out * 2.4, py, z], [x + out * 1.2, 47.4, z], 0.08, 0.08, [0, 0, 1], false); }
    }
    // the skewed faces: a portal over the tracks, then three X-braced panels
    for (const back of [false, true]) {
      const YS = [9.0, 21.7, 34.4, 47.0], w = (y) => leg(false, back, y), e = (y) => leg(true, back, y), nrm = cross(U, [0, 1, 0]);
      bar("tower", w(8.3), e(8.3), 0.62, 1.5, nrm); for (const y of [7.5, 9.1]) bar("tower", w(y), e(y), 0.8, 0.08, nrm);
      for (const [p, s] of [[w(7.5), 1], [e(7.5), -1]]) bar("tower", add(add(p, U, s * 0.4), [0, -2.0, 0]), add(p, U, s * 2.4), 0.4, 0.3, nrm);
      for (let i = 0; i < 3; i++) {
        const [a, b] = [YS[i], YS[i + 1]], m = (a + b) / 2;
        for (const [p, q, d] of [[w(a), e(b), 0.46], [e(a), w(b), 0.49]]) laced("tower", p, q, 0.58, d, cross(unit(sub(q, p)), nrm));
        gusset("tower", lerp(w(m), e(m), 0.5), 1.8, 1.6, 0.56, U); laced("tower", w(m), e(m), 0.44, 0.42, [0, 1, 0]);
        if (i) laced("tower", w(a), e(a), 0.62, 0.44, [0, 1, 0]);
      }
      bar("girder", w(48.75), e(48.75), 0.45, 2.7, nrm);                                     // the deep cross girder at the top
    }
    // bracing between the girders, seen from above
    for (let i = 0; i < 3; i++) {
      const at = (E, t) => [(E ? XE - 1.1 : XW + 1.1), 49.9, front(E) - DEPTH * t], a = i / 3, b = (i + 1) / 3;
      laced("tower", at(false, a), at(true, b), 0.42, 0.3, [0, 1, 0]); laced("tower", at(true, a), at(false, b), 0.42, 0.33, [0, 1, 0]); if (i) laced("tower", at(false, a), at(true, a), 0.45, 0.36, [0, 1, 0]);
    }
    // the platform cantilevered over the counterweight, parallel to the skewed face
    const rear = add(leg(false, true, 0), U, SK / 2), P = (s, o, y) => add(add([rear[0], y, rear[2]], U, s), V, o), hl = SK / 2 + 1.9;
    const plan = (s0, s1, o0, o1) => [P(s0, o0, 0), P(s1, o0, 0), P(s1, o1, 0), P(s0, o1, 0)].map((p) => [p[0], p[2]]);
    prism("grate", plan(-hl, hl, 3.5, 5.6), TOP + 0.04, TOP + 0.14); prism("grate", plan(-hl + 2.9, hl - 2.9, 0.5, 3.5), TOP + 0.03, TOP + 0.13);
    bar("girder", P(-hl, 5.6, TOP - 0.3), P(hl, 5.6, TOP - 0.3), 0.3, 0.7, V); bar("girder", P(-hl, 3.4, TOP - 0.6), P(hl, 3.4, TOP - 0.6), 0.35, 1.1, V);
    for (const s of [-hl, hl]) bar("girder", P(s, 0.6, TOP - 0.3), P(s, 5.6, TOP - 0.3), 0.25, 0.6, U);
    for (const s of [-hl + 0.4, -hl + 3.1, hl - 3.1, hl - 0.4]) for (const o of [-0.09, 0.09]) quad("girder", P(s + o, 0.4, 47.4), P(s + o, 5.5, TOP - 0.6), P(s + o, 5.5, TOP - 0.1), P(s + o, 0.4, TOP - 0.1));   // tapered brackets
    for (let s = -hl + 1.2; s < hl; s += 1.35) bar("tower", P(s, 0.5, TOP - 0.18), P(s, 5.5, TOP - 0.18), 0.14, 0.24, U, false);
    railing([P(-hl, 0.8, TOP + 0.13), P(-hl, 5.55, TOP + 0.13), P(hl, 5.55, TOP + 0.13), P(hl, 0.8, TOP + 0.13)], { gap: 1.9 });
    for (const [s, h, w] of [[-3.8, 1.9, 0.26], [-2.6, 1.0, 0.3], [2.0, 2.3, 0.34], [4.3, 1.9, 0.26]]) bar("rust", P(s, 4.6, TOP), P(s, 4.6, TOP + h), w, w);   // short posts
    bar("tower", P(-hl + 0.6, 4.9, TOP), P(-hl - 1.0, 7.0, TOP + 3.1), 0.16, 0.16); bar("hand", P(-hl + 2.2, 4.3, TOP + 0.1), P(-hl - 1.0, 7.0, TOP + 3.1), 0.05, 0.05); // the derrick
    bar("hand", [XC, 49.9, rear[2] + 8], [XC, 58.9, rear[2] + 8], 0.13, 0.13);                                                    // the mast
    // the counterweight: a concrete block with stepped shoulders, hung at the shore side in rusted straps
    const cb = 39.0, sh = 44.4, ct = 45.7, o0 = 1.35, o1 = 4.55, L = SK / 2 + 1.0;
    prism("weight", plan(-L, L, o0, o1), cb + 0.35, sh, 6); prism("weight", plan(-L + 1.6, L - 1.6, o0 + 0.02, o1 - 0.02), sh - 0.02, ct, 6);
    prism("weight", plan(-L + 0.35, L - 0.35, o0 + 0.35, o1 - 0.35), cb, cb + 0.36, 6);
    for (const s of [-4.0, -2.4, 2.4, 4.0]) {
      for (const o of [o0 - 0.09, o1 + 0.09]) bar("rust", P(s, o, cb - 0.25), P(s, o, ct + 0.7), 0.5, 0.16, U);
      bar("rust", P(s, o0 - 0.5, cb - 0.2), P(s, o1 + 0.6, cb - 0.2), 0.5, 0.42, U); bar("rust", P(s, o0 + 0.2, ct + 0.3), P(s, o1 - 0.2, ct + 0.3), 0.16, 0.7, U); bar("tower", P(s, 2.95, ct + 0.5), P(s, 2.95, 49.6), 0.12, 0.3, U);
    }
    // the balance chains, looping from the counterweight to the tower's braces
    for (const s of [-5.6, -4.7, -3.2, 3.2, 4.7, 5.6]) {
      const a = P(s, 2.0 + (Math.abs(s) > 5 ? 0.8 : 0), cb), b = P(s + 0.5, 0.45, 34.4), low = 23 + Math.abs(s) * 0.7, R = len(sub([a[0], 0, a[2]], [b[0], 0, b[2]])) / 2, path = [a];
      for (let i = 0; i <= 8; i++) { const w = i / 8 * Math.PI, t = (1 - Math.cos(w)) / 2; path.push([a[0] + (b[0] - a[0]) * t, low - Math.sin(w) * R, a[2] + (b[2] - a[2]) * t]); }
      path.push(b); for (let i = 1; i < path.length; i++) bar("rust", path[i - 1], path[i], 0.13, 0.13, [0.6, 0, 0.8], false);
    }
    // the stairs, zigzagging up inside the west side
    const sx = XW + 1.02, zm = FW - DEPTH / 2, n = 8, rise = 47.6 / n;
    for (let i = 0; i < n; i++) {
      const y0 = i ? i * rise + 0.1 : 0, y1 = (i + 1) * rise + 0.1, d = i % 2 ? -1 : 1, a = [sx, y0, zm - d * 3.6], b = [sx, y1, zm + d * 3.6]; stair(a, b, 0.66);
      box("grate", sx - 0.45, sx + 0.45, y1 - 0.09, y1 - 0.01, Math.min(b[2], b[2] + d * 1.3), Math.max(b[2], b[2] + d * 1.3));
      bar("tower", [XW, y1 - 0.25, b[2] + d * 0.7], [sx + 0.5, y1 - 0.2, b[2] + d * 0.7], 0.14, 0.2, [0, 0, 1]);
      railing([[sx + 0.42, y1, b[2] + d * 0.02], [sx + 0.42, y1, b[2] + d * 1.26], [sx - 0.42, y1, b[2] + d * 1.26]], { gap: 1.3 });
    }
    // the river pier under the front legs, with the span's lower bearing shelf, and footings under the shore legs
    const fr = add(leg(false, false, 0), U, SK / 2), Q = (s, o) => { const p = add(add(fr, U, s), V, o); return [p[0], p[2]]; };
    prism("pier", [Q(-8.6, 1.5), Q(-9.3, 0), Q(-8.6, -0.55), Q(8.6, -0.55), Q(9.3, 0), Q(8.6, 1.5)], pierBottom, -0.36, 4);
    prism("pier", [Q(-8.1, -0.5), Q(-7.5, -2.6), Q(7.5, -2.6), Q(8.1, -0.5)], pierBottom + 0.01, -2.02, 4);
    for (const E of [true, false]) { const p = leg(E, true, 0); prism("pier", [[p[0] - 1.35, p[2] - 1.35], [p[0] + 1.35, p[2] - 1.35], [p[0] + 1.35, p[2] + 1.35], [p[0] - 1.35, p[2] + 1.35]], -1.2, -0.34, 4); }
    prism("pier", plan(-SK / 2 + 1.5, SK / 2 - 1.5, -0.55, 0.45), -1.6, -0.02, 4);              // the abutment between them
    // the approach span through the tower: a pair of plate girders under each track, tied together, with side walkways
    for (const cx of [turn ? 2 * XC - 2.35 : -1.75, turn ? 2 * XC + 1.52 : 2.1]) for (const g of [-0.85, 0.85]) {
      const zs = FW - (cx + g - XW) / (XE - XW) * PANEL; box("tower", cx + g - 0.2, cx + g + 0.2, -1.3, -0.03, zs - DEPTH + 0.2, zs + 0.45);
    }
    for (let i = 0; i <= 5; i++) { const o = 1 + i * (DEPTH * U[0] - 1.4) / 5; bar("tower", P(-SK / 2 + 0.6, -o, -0.75), P(SK / 2 - 0.6, -o, -0.75), 0.2, 0.8, V); }
    for (const [x, a, b] of [[XW + 0.95, FW - 0.1, FW - DEPTH + 0.6], [XE - 0.75, FW - PANEL + 0.9, FW - PANEL - DEPTH + 1.4]]) box("grate", x - 0.42, x + 0.42, 0.0, 0.08, b, a);
  };
  tower(); turn = true; tower(); turn = false;

  /* ---- tracks and the short approaches ---- */
  const G = 0.7525, skewZ = (x, n) => (n ? -39.65 - 15.6 - (x - XW) / (XE - XW) * PANEL - 0.2 : 2 * ZC + 39.65 + 15.6 + (2 * XC - x - XW) / (XE - XW) * PANEL + 0.2);
  for (const t of [0, 1]) {
    const zs = [-TRACK_END, ...TRACKS[t].map((p) => p[1]).filter((z) => Math.abs(z) < TRACK_END), TRACK_END];
    for (let i = 1; i < zs.length; i++) for (const s of [-1, 1]) {
      const a = [trackX(t, zs[i - 1]) + s * G, 0, zs[i - 1]], b = [trackX(t, zs[i]) + s * G, 0, zs[i]];
      bar("rail", add(a, [0, RAIL - 0.03, 0]), add(b, [0, RAIL - 0.03, 0]), 0.07, 0.06); bar("rail", add(a, [0, RAIL - 0.1, 0]), add(b, [0, RAIL - 0.1, 0]), 0.03, 0.09, [1, 0, 0], false); bar("rail", add(a, [0, RAIL - 0.15, 0]), add(b, [0, RAIL - 0.15, 0]), 0.14, 0.03);
    }
    for (const s of [-1, 1]) { const q = [-66, -39.45, 42, 66]; for (let i = 1; i < 4; i++) bar("rust", [trackX(t, q[i - 1]) + s * 0.45, RAIL - 0.09, q[i - 1]], [trackX(t, q[i]) + s * 0.45, RAIL - 0.09, q[i]], 0.09, 0.12); }   // guard rails on the bridge
  }
  for (const n of [true, false]) {                                 // ballast from the abutments out, its shoulders and end sloped to grade
    const s = n ? -1 : 1, c = (z) => (trackX(0, z) + trackX(1, z)) / 2, zm = s * 74, ze = s * TRACK_END, y = 0.13, out = 0.02;
    const rows = [[-4.45, y], [4.45, y]], top = (d, z) => [c(z) + d, y, z], st = (d) => skewZ(c(s * 66) + d, n);
    const A = [top(-4.45, st(-4.45)), top(4.45, st(4.45))], B = [top(-4.45, s * 75), top(4.45, s * 75)], D = [top(-4.45, ze), top(4.45, ze)];
    const face = (...p) => { if (cross(sub(p[1], p[0]), sub(p[2], p[0]))[1] < 0) p.reverse(); quad("ballast", ...p, 3); };
    face(A[0], A[1], B[1], B[0]); face(B[0], B[1], D[1], D[0]);
    for (const i of [0, 1]) { const d = i ? 1.0 : -1.0, lo = (p, e = 0) => [p[0] + d, out - 0.12, p[2] + e]; face(A[i], B[i], lo(B[i]), lo(A[i])); face(B[i], D[i], lo(D[i], s), lo(B[i])); }
    face(D[0], D[1], [D[1][0] + 1, out - 0.12, ze + s], [D[0][0] - 1, out - 0.12, ze + s]);
    const a0 = [A[0][0] - 1, out - 0.12, A[0][2]], a1 = [A[1][0] + 1, out - 0.12, A[1][2]]; quad("ballast", a0, a1, A[1], A[0], 3);
  }

  /* ---- by the water: low round fender piers, pile clusters, the south walkway, two small equipment huts ---- */
  const drum = (mat, x, z, r, y0, y1, n = 20) => prism(mat, Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), z + r * Math.sin(i / n * 2 * Math.PI)]), y0, y1, 4);
  drum("pier", 8.3, 34.6, 2.3, pierBottom, -2.8); drum("pier", 8.0, -50.0, 2.3, pierBottom, -2.8);
  bar("pier", [10.0, -2.75, 36.6], [14.2, -2.75, 42.6], 1.3, 0.3, [0, 1, 0].map((v, i) => [0.82, 0, -0.57][i]));
  for (const [x, z] of [[10.0, 29.4], [13.4, -51.0]]) for (const [a, b] of [[0, 0], [0.42, 0.1], [-0.4, 0.15], [0.1, 0.45], [-0.1, -0.42], [0.35, -0.35]]) drum("tie", x + a, z + b, 0.2, pierBottom, -2.1 - Math.abs(a), 7);
  for (const z of [31.6, 32.5]) bar("tie", [7.0, -2.6, z], [13.0, -2.6, z + 0.3], 0.32, 0.32, [0, 0, 1]);
  for (const [x, z] of [[10.5, 46.4], [11.0, -58.0]]) {
    box("pier", x - 1.7, x + 1.7, -0.05, 0.12, z - 1.7, z + 1.7); box("shutter", x - 1.4, x + 1.4, 0.1, 2.5, z - 1.4, z + 1.4); box("trim", x - 1.44, x - 1.36, 0.14, 2.15, z - 0.45, z + 0.45);
    const e = 1.65, p = [[-e, -e], [e, -e], [e, e], [-e, e]].map(([a, b]) => [x + a, 2.48, z + b]); for (let i = 0; i < 4; i++) quad("rust", p[(i + 1) % 4], p[i], [x, 3.2, z], [x, 3.2, z]); quad("trim", ...p);
  }

  /* ---- meshes ---- */
  for (const [k, q] of bins) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    if (MAT[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(q.u, 2));
    const m = new THREE.Mesh(g, MAT[k]); m.name = MAT[k].name; root.add(m);
  }
  const inst = (geo, mat, name, list, set) => { const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(); list.forEach((v, i) => { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.set(1, 1, 1); set(o, v); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.name = name; m.frustumCulled = false; root.add(m); };
  const ties = [], r = rng(41); for (const t of [0, 1]) for (let z = -TRACK_END + 0.3; z < TRACK_END; z += 0.56) ties.push([trackX(t, z), z, (r() - 0.5) * 0.02, 0.96 + r() * 0.08]);
  inst(new THREE.BoxGeometry(2.6, 0.17, 0.23), MAT.tie, "ties", ties, (o, [x, z, a, s]) => { o.position.set(x, 0.1, z); o.rotation.y = a; o.scale.x = s; });
  const cyl = new THREE.CylinderGeometry(0.028, 0.028, 1, 4, 1, true), up = new THREE.Vector3(0, 1, 0);
  inst(cyl, MAT.cable, "cables", cables, (o, [a, b]) => { const d = new THREE.Vector3(...sub(b, a)); o.position.set(...lerp(a, b, 0.5)); o.scale.y = d.length(); o.quaternion.setFromUnitVectors(up, d.normalize()); });
  const wheel = new THREE.CylinderGeometry(1.5, 1.5, 0.42, 24); wheel.rotateZ(Math.PI / 2);
  inst(wheel, MAT.rust, "sheaves", sheaves, (o, p) => o.position.set(...p));
  return root;
}
