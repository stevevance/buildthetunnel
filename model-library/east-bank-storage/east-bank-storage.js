/*
 * East Bank Storage, 730 W Lake St, Chicago: a seven-storey brick warehouse of 1909 with a water tank on its roof, now self
 * storage. It stands alone between Halsted St and the Kennedy Expressway, beside the Lake Street 'L'. Made for Chicago
 * Cityscape's Real-Time Development Map.
 *
 * DRAWN: the four brick walls with their uneven, weathered tone; on the expressway side the red-painted top of the wall and
 * the big canvas panel, left blank; the arched windows in the west wall; the pale front on Lake St; the green loading
 * enclosure on Walnut St; and the roof: tank, stair houses, equipment on steel frames, conduit.
 * NOT DRAWN: signs, pictures, graffiti, the parking lots, public walks, the 'L', people, cars.
 *
 * Coordinates: local metres, x east, y up, z south, about EAST_BANK_CENTRE. y = 0 is the walk: 180.9 m NAVD88 (2022 LiDAR).
 *
 * MEASURED: walls (2022 LiDAR, OpenStreetMap, Cook County parcel 17-09-311-002: they agree within about 0.7 m); roof 26.6 to
 *   27.4 m, tank top 40.0 m, tank's brick base 33.3 m, stair house 30.5 m, loading enclosure 4.9 m (2022 LiDAR); everything on
 *   the roof is where the County's 2025 aerial shows it; seven floors (City of Chicago); the canvas panel's size, 36 by 110
 *   feet (permits 100326709 and 100333808).
 * SCALED FROM PHOTOS (the user's own, 2023): the red band and the panel's place on the east wall; the west wall's four
 *   windows, its conduit and its colour.
 * ASSUMED: the Lake St front's floors, openings and ground floor (only its pale piers and about twelve bays show, in the
 *   aerial); the Walnut St front's windows; the tank's staves, hoops and beams; the west wall above the 'L', which is drawn plain.
 *
 * Sources and notes: model-library/east-bank-storage/east-bank-storage.md
 * About 12,000 triangles, 8 materials, small canvas textures.
 */
export const EAST_BANK_CENTRE = [-87.64687, 41.88598];
export const EAST_BANK_BBOX = [-87.64704, 41.88578, -87.64668, 41.88622];   // [west, south, east, north]

const KZ = 111070, TAU = Math.PI * 2;
const FH = 3.8, ROOF = 26.7;                                        // storey, main roof
const NW = [-12.92, -21.5], NE = [14.3, -21.75], SE = [14.55, 20.6], SW = [-12.6, 20.95];
// A point given in Illinois East state plane feet, less (1171000, 1901000), as local metres
const ft = (x, y) => [0.304336 * (x - 176.4) + 0.002448 * (y - 789.45) + 1.124, 0.002409 * (x - 176.4) - 0.304748 * (y - 789.45) - 0.212];

function shift(origin) {
  return [(EAST_BANK_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - EAST_BANK_CENTRE[1]) * KZ];
}
// Seeded random (mulberry32), so every build is the same
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// Smooth value noise, 0 to 1: the slow change of tone across an old wall
const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), f = (t) => t * t * (3 - 2 * t), a = f(x - i), b = f(y - j);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
}
// Small canvas textures; none in Node, where the materials keep their plain colours
function canvas(THREE, w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16;
  return t;
}
// Old common brick: uneven browns, dark burnt bricks, dusty joints
const oldBrick = (THREE) => canvas(THREE, 1024, 1024, (g) => {
  g.fillStyle = "#b9b1a8"; g.fillRect(0, 0, 1024, 1024); const r = rng(1909);
  for (let j = 0; j < 64; j++) for (let i = -1; i < 20; i++) {
    const k = r(), s = k < 0.14 ? 138 + r() * 30 : k < 0.3 ? 236 + r() * 19 : 188 + r() * 44, w = r() * 14 - 5;
    g.fillStyle = `rgb(${Math.round(Math.min(255, s + w))},${Math.round(s)},${Math.round(s - w * 0.7)})`; g.fillRect((i + (j % 6 === 5 ? 0.25 : (j % 2) / 2)) * 51.2 + 1, j * 16 + 1, 49, 14);
  }
});
// The blank canvas panel: warm grey with soft vertical folds, no picture
const canvasPanel = (THREE) => canvas(THREE, 512, 256, (g) => {
  const s = g.createLinearGradient(0, 0, 0, 256); s.addColorStop(0, "#fafafa"); s.addColorStop(1, "#d9d7d4"); g.fillStyle = s; g.fillRect(0, 0, 512, 256); const r = rng(36);
  for (let i = 0; i < 46; i++) { const x = r() * 500, w = 6 + r() * 26, a = 0.03 + r() * 0.05, l = g.createLinearGradient(x, 0, x + w, 0); l.addColorStop(0, "rgba(60,58,56,0)"); l.addColorStop(0.5, `rgba(${r() < 0.5 ? "60,58,56" : "255,255,255"},${a})`); l.addColorStop(1, "rgba(60,58,56,0)"); g.fillStyle = l; g.fillRect(x, 0, w, 256); }
});
// Windows, four to a tile: steel sash with small panes, dull glass, one bricked-pale
const sash = (THREE) => canvas(THREE, 512, 256, (g) => {
  for (let k = 0; k < 4; k++) { const x = k * 128, s = g.createLinearGradient(0, 0, 40, 256);
    s.addColorStop(0, ["#76868b", "#8a9698", "#66767c", "#7d8a8d"][k]); s.addColorStop(1, ["#434f54", "#5a666a", "#38454a", "#4d595d"][k]); g.fillStyle = s; g.fillRect(x, 0, 128, 256);
    if (k === 1) { g.fillStyle = "rgba(222,220,210,0.4)"; g.fillRect(x + 8, 8, 112, 90); }
    g.fillStyle = "#3f4547"; for (const a of [0, 40, 82, 121]) g.fillRect(x + a, 0, 7, 256); for (const a of [0, 60, 122, 184, 249]) g.fillRect(x, a, 128, a === 122 ? 12 : 7); }
});
const ribs = (THREE) => canvas(THREE, 64, 64, (g) => { const s = g.createLinearGradient(0, 0, 64, 0); for (const [a, c] of [[0, "#c4c4c4"], [0.3, "#ffffff"], [0.5, "#f0f0f0"], [0.75, "#a9a9a9"], [1, "#c4c4c4"]]) s.addColorStop(a, c); g.fillStyle = s; g.fillRect(0, 0, 64, 64); });
const staves = (THREE) => canvas(THREE, 256, 64, (g) => { const r = rng(17); for (let i = 0; i < 16; i++) { const s = 205 + Math.round(r() * 50); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(i * 16, 0, 16, 64); g.fillStyle = "rgba(60,60,60,0.35)"; g.fillRect(i * 16, 0, 1.5, 64); } });
// White roofing with dirt where water stands
const membrane = (THREE) => canvas(THREE, 512, 512, (g) => {
  g.fillStyle = "#f6f6f4"; g.fillRect(0, 0, 512, 512); const r = rng(27);
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(120,108,92,${0.04 + r() * 0.12})`; g.fillRect(r() * 480, r() * 500, 6 + r() * 34, 2 + r() * 5); }
  g.fillStyle = "rgba(120,116,110,0.35)"; for (let y = 0; y < 512; y += 128) g.fillRect(0, y, 512, 2);
});

export function buildEastBankStorage({ THREE, origin = EAST_BANK_CENTRE, rooftop = true } = {}) {
  const inner = new THREE.Group(), r = rng(730);
  const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t), tint = (a, f) => a.map((x) => x * f);
  const std = (o) => new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.85, metalness: 0, ...o });
  /* ---- materials: one per look; the shades within a look are vertex colours ---- */
  const MAT = {
    brick: std({ roughness: 0.97, map: oldBrick(THREE) }), sash: std({ roughness: 0.55, metalness: 0.1, map: sash(THREE) }), stone: std({ roughness: 0.92 }), panel: std({ roughness: 1, map: canvasPanel(THREE) }),
    ribbed: std({ roughness: 0.7, map: ribs(THREE) }), stave: std({ roughness: 0.95, map: staves(THREE) }), roofing: std({ roughness: 0.95, map: membrane(THREE) }), metal: std({ roughness: 0.6, metalness: 0.15 }),
  };
  const UV = { brick: 1 / 4.8, ribbed: 1 / 0.45, roofing: 1 / 9, stave: 0.5 };   // texture tiles to the metre
  const BUF = Object.fromEntries(Object.keys(MAT).map((k) => [k, { p: [], n: [], c: [], t: [], i: [] }]));

  // One four-sided face; `out` is the way it faces, and sets the winding. Colours and normals can be given per corner.
  function quad(mat, P, out, c, uv = null, N = null) {
    const b = BUF[mat], k = b.p.length / 3, four = Array.isArray(c[0]), s = UV[mat] || 0.5;
    const e1 = P[1].map((x, i) => x - P[0][i]), e2 = P[3].map((x, i) => x - P[0][i]), e3 = P[2].map((x, i) => x - P[0][i]);
    const cross = (a, d) => [a[1] * d[2] - a[2] * d[1], a[2] * d[0] - a[0] * d[2], a[0] * d[1] - a[1] * d[0]];
    let n = cross(e1, e2); if (Math.hypot(...n) < 1e-9) n = cross(e1, e3);
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    const same = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] >= 0; if (!same) n = n.map((x) => -x);
    P.forEach((p, i) => {
      b.p.push(...p); b.n.push(...(N ? N[i] : n)); b.c.push(...(four ? c[i] : c));
      if (uv) b.t.push(...uv[i]); else if (Math.abs(n[1]) > 0.7) b.t.push(p[0] * s, p[2] * s); else b.t.push((Math.abs(n[0]) > Math.abs(n[2]) ? p[2] : p[0]) * s, p[1] * s);
    });
    b.i.push(...(same ? [k, k + 1, k + 2, k, k + 2, k + 3] : [k, k + 2, k + 1, k, k + 3, k + 2]));
  }
  // An upright box; `no` lists faces to leave out: w e n s t b
  function box(mat, x0, x1, y0, y1, z0, z1, c, no = "b") {
    const f = [["w", [x0, z0], [x0, z1], [-1, 0, 0]], ["e", [x1, z0], [x1, z1], [1, 0, 0]], ["n", [x0, z0], [x1, z0], [0, 0, -1]], ["s", [x0, z1], [x1, z1], [0, 0, 1]]];
    for (const [k, a, b, o] of f) if (!no.includes(k)) quad(mat, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], o, c);
    if (!no.includes("t")) quad(mat, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], c);
    if (!no.includes("b")) quad(mat, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], c);
  }
  // A flat face of any outline, looking up (or down)
  function flat(mat, pts, y, c, up = true) {
    const b = BUF[mat], k = b.p.length / 3, s = UV[mat] || 0.5;
    const v = pts.map(([x, z]) => new THREE.Vector2(x, z)), cw = THREE.ShapeUtils.isClockWise(v);
    for (const [x, z] of pts) { b.p.push(x, y, z); b.n.push(0, up ? 1 : -1, 0); b.c.push(...c); b.t.push(x * s, z * s); }
    for (const [i, j, m] of THREE.ShapeUtils.triangulateShape(cw ? v.slice().reverse() : v, [])) {
      const f = cw ? [i, j, m].map((q) => pts.length - 1 - q) : [i, j, m];
      b.i.push(...(up ? [k + f[0], k + f[2], k + f[1]] : [k + f[0], k + f[1], k + f[2]]));
    }
  }
  // Upright sides round an outline, and its top
  function prism(mat, pts, y0, y1, c, topMat = mat, topC = c) {
    const area = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dz = q[1] - p[1], g = area > 0 ? 1 : -1;
      if (Math.hypot(dx, dz) > 1e-4) quad(mat, [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], [dz * g, 0, -dx * g], c); });
    if (topMat) flat(topMat, pts, y1, topC);
  }
  // An upright cylinder, smooth; r1 is its radius at the top
  function cyl(mat, x, z, rad, y0, y1, c, n = 20, cap = true, r1 = rad) {
    const pt = (i, y, q) => [x + q * Math.cos(i / n * TAU), y, z + q * Math.sin(i / n * TAU)], nn = (i) => [Math.cos(i / n * TAU), 0, Math.sin(i / n * TAU)];
    for (let i = 0; i < n; i++) quad(mat, [pt(i, y0, rad), pt(i + 1, y0, rad), pt(i + 1, y1, r1), pt(i, y1, r1)], nn(i + 0.5), c, [[i / n * 4, y0 / 3], [(i + 1) / n * 4, y0 / 3], [(i + 1) / n * 4, y1 / 3], [i / n * 4, y1 / 3]], [nn(i), nn(i + 1), nn(i + 1), nn(i)]);
    if (cap) flat(mat, Array.from({ length: n }, (_, i) => { const p = pt(i, 0, r1); return [p[0], p[2]]; }), y1, c);
  }
  // A round bar between two points
  function rod(mat, a, b, rad, c, n = 5) {
    const d = b.map((x, i) => x - a[i]), l = Math.hypot(...d), t = d.map((x) => x / l), h = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const X = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], u0 = X(t, h), ul = Math.hypot(...u0), u = u0.map((x) => x / ul), v = X(t, u);
    const w = (i) => { const k = i / n * TAU; return u.map((x, j) => x * Math.cos(k) + v[j] * Math.sin(k)); };
    for (let i = 0; i < n; i++) { const p = w(i), q = w(i + 1); quad(mat, [a.map((x, j) => x + p[j] * rad), b.map((x, j) => x + p[j] * rad), b.map((x, j) => x + q[j] * rad), a.map((x, j) => x + q[j] * rad)], w(i + 0.5), c, null, [p, p, q, q]); }
  }
  /*
   * A wall's own frame, from p to q clockwise round the building (seen from above): u along it, d out from it.
   * `wall` draws its brick with holes cut for windows and doors, each hole with its reveals.
   */
  function frame(p, q) {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]), a = [(q[0] - p[0]) / len, (q[1] - p[1]) / len], o = [a[1], -a[0]];
    const at = (u, y, d = 0) => [p[0] + a[0] * u + o[0] * d, y, p[1] + a[1] * u + o[1] * d], O = [o[0], 0, o[1]], A = [a[0], 0, a[1]], B = A.map((x) => -x);
    const face = (mat, u0, u1, y0, y1, d, c, uv) => quad(mat, [at(u0, y0, d), at(u1, y0, d), at(u1, y1, d), at(u0, y1, d)], O, c, uv);
    const bar = (mat, u0, u1, y0, y1, d0, d1, c, ends = true) => {
      face(mat, u0, u1, y0, y1, d1, c);
      if (ends) { quad(mat, [at(u0, y0, d0), at(u0, y0, d1), at(u0, y1, d1), at(u0, y1, d0)], B, c); quad(mat, [at(u1, y0, d0), at(u1, y0, d1), at(u1, y1, d1), at(u1, y1, d0)], A, c); }
      quad(mat, [at(u0, y1, d0), at(u1, y1, d0), at(u1, y1, d1), at(u0, y1, d1)], [0, 1, 0], c); quad(mat, [at(u0, y0, d0), at(u1, y0, d0), at(u1, y0, d1), at(u0, y0, d1)], [0, -1, 0], c);
    };
    // holes: [u0, u1, y0, y1, depth]; cuts: heights where the colour changes; c(u, y, middle height) gives a corner's colour
    const wall = (mat, y0, y1, holes, cuts, c, step = 6) => {
      const uniq = (v, lo, hi) => [...new Set([lo, hi, ...v.filter((x) => x > lo + 0.01 && x < hi - 0.01)].map((x) => Math.round(x * 1000) / 1000))].sort((m, n) => m - n);
      const grid = (hi, lo = 0) => Array.from({ length: Math.max(0, Math.ceil((hi - lo) / step) - 1) }, (_, i) => lo + (i + 1) * (hi - lo) / Math.ceil((hi - lo) / step));
      const U = uniq([...holes.flatMap((h) => [h[0], h[1]]), ...grid(len)], 0, len), Y = uniq([...cuts, ...holes.flatMap((h) => [h[2], h[3]]), ...grid(y1, y0)], y0, y1);
      for (let i = 0; i < U.length - 1; i++) { let run = null;
        const put = () => { if (run) { const m = (run[0] + run[1]) / 2; face(mat, U[i], U[i + 1], run[0], run[1], 0, [c(U[i], run[0], m), c(U[i + 1], run[0], m), c(U[i + 1], run[1], m), c(U[i], run[1], m)]); run = null; } };
        for (let j = 0; j < Y.length - 1; j++) {
          const um = (U[i] + U[i + 1]) / 2, ym = (Y[j] + Y[j + 1]) / 2;
          if (holes.some((h) => um > h[0] && um < h[1] && ym > h[2] && ym < h[3])) { put(); continue; }
          if (run && (cuts.some((k) => Math.abs(k - Y[j]) < 0.002) || Y[j + 1] - run[0] > step + 0.01)) put();
          if (run) run[1] = Y[j + 1]; else run = [Y[j], Y[j + 1]];
        }
        put();
      }
      for (const [u0, u1, a0, a1, dep] of holes) { const k = c(u0, (a0 + a1) / 2, (a0 + a1) / 2).map((v) => v * 0.8);
        quad(mat, [at(u0, a0, 0), at(u0, a0, -dep), at(u0, a1, -dep), at(u0, a1, 0)], A, k); quad(mat, [at(u1, a0, 0), at(u1, a0, -dep), at(u1, a1, -dep), at(u1, a1, 0)], B, k);
        quad(mat, [at(u0, a1, 0), at(u1, a1, 0), at(u1, a1, -dep), at(u0, a1, -dep)], [0, -1, 0], k); quad(mat, [at(u0, a0, 0), at(u1, a0, 0), at(u1, a0, -dep), at(u0, a0, -dep)], [0, 1, 0], k); }
    };
    return { len, at, O, A, B, face, bar, wall };
  }
  const C = { brown: col("#ab9683"), pale: col("#bfa58c"), old: col("#ab8674"), paint: col("#b65a55"), orange: col("#b88068"), stone: col("#cfccc2"), lime: col("#c3beb1"), dark: col("#3b3f42"), steel: col("#8d9498"), light: col("#c9cdcd"), white: col("#eceae4"), green: col("#2c6a55"), tank: col("#a9adae"), wood: col("#a39f98"), coping: col("#b98873"), canvas: col("#b3afa8"), cable: col("#5a564f") };
  const TOP = 27.75;
  // Old brick, its tone drifting slowly along the wall; darker near the ground and just under the coping
  const old = (seed, base, foot = null) => (u, y, m) => { const n = noise(u / 4.3 + seed * 11.3, y / 3.4 + seed), q = noise(u / 1.9 + seed * 5, y / 6.1), c = foot && m < foot[1] ? foot[0] : base; return tint(mix(c, C.pale, n * 0.35), (0.86 + 0.2 * q) * (y < 0.4 ? 0.85 : 1) * (y > TOP - 0.6 ? 0.92 : 1)); };
  const coping = (f, y, c = C.coping) => f.bar("stone", 0.02, f.len - 0.02, y - 0.01, y + 0.13, -0.42, 0.06, c);
  const inside = (f, y0, y1) => quad("brick", [f.at(0.38, y0, -0.38), f.at(f.len - 0.38, y0, -0.38), f.at(f.len - 0.38, y1, -0.38), f.at(0.38, y1, -0.38)], f.O.map((v) => -v), tint(C.orange, 0.95));
  const light = (f, u0, u1, y0, y1, d, k = Math.floor(r() * 4)) => f.face("sash", u0, u1, y0, y1, d, [1, 1, 1], [[k / 4 + 0.002, 0], [k / 4 + 0.248, 0], [k / 4 + 0.248, 1], [k / 4 + 0.002, 1]]);
  /*
   * An old window with a brick segmental arch over it and a stone sill. The opening is square; the arch's brick fills its
   * top corners, set 6 cm back from the wall.
   */
  function arched(f, a, b, y0, y1, seed) {
    light(f, a, b, y0, y1, -0.2, seed % 4); f.bar("stone", a - 0.1, b + 0.1, y0 - 0.14, y0, 0, 0.06, C.lime);
    const n = 8, rise = 0.2, w = b - a, h = (t) => y1 - rise * (2 * t - 1) ** 2, k = tint(C.brown, 0.85);
    for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n; quad("brick", [f.at(a + w * t0, h(t0) - 0.005, -0.03), f.at(a + w * t1, h(t1) - 0.005, -0.03), f.at(a + w * t1, y1, -0.03), f.at(a + w * t0, y1, -0.03)], f.O, k);
      quad("brick", [f.at(a - 0.06 + (w + 0.12) * t0, h(t0) + 0.03, 0.025), f.at(a - 0.06 + (w + 0.12) * t1, h(t1) + 0.03, 0.025), f.at(a - 0.06 + (w + 0.12) * t1, h(t1) + 0.27, 0.025), f.at(a - 0.06 + (w + 0.12) * t0, h(t0) + 0.27, 0.025)], f.O, tint(C.old, 0.86)); }
  }

  /* ================= the east wall, toward the expressway ================= */
  { const f = frame(NE, SE), red = TOP - 2.3, c = old(1, C.brown), L = f.len;
    // red paint above the panel, worn at its lower edge
    f.wall("brick", 0, TOP, [], [red], (u, y, m) => m > red ? tint(C.paint, 0.88 + 0.22 * noise(u / 2.3, y / 1.2)) : c(u, y, m), 2.6);
    // the canvas panel, 33.5 by 11 m, blank, in a thin steel frame, with its row of wall hooks above and ties below
    const a = L - 0.9 - 33.5, b = L - 0.9, y1 = red - 0.1, y0 = y1 - 11;
    f.face("panel", a, b, y0, y1, 0.16, [C.canvas, tint(C.canvas, 0.94), tint(C.canvas, 1.08), C.canvas].map((v) => tint(v, 1.1)), [[0, 0], [1, 0], [1, 1], [0, 1]]);
    for (const [p, q, m, n] of [[a, b, y1, y1 + 0.08], [a, b, y0 - 0.08, y0]]) f.bar("metal", p - 0.08, q + 0.08, m, n, 0, 0.2, tint(C.canvas, 0.7)); for (const p of [a - 0.08, b]) f.bar("metal", p, p + 0.08, y0, y1, 0, 0.2, tint(C.canvas, 0.7));
    for (let u = a + 0.6; u < b; u += 1.55) { f.bar("metal", u - 0.05, u + 0.05, y1 + 0.42, y1 + 0.54, 0, 0.14, C.dark); f.bar("metal", u - 0.012, u + 0.012, y1 + 0.08, y1 + 0.42, 0.06, 0.08, C.dark, false); f.bar("metal", u - 0.012, u + 0.012, y0 - 0.95, y0 - 0.08, 0.02, 0.04, C.cable, false); }
    // patches of newer brick, tie plates, a downspout and conduit
    for (const [u, y, w, h] of [[9.6, 6.2, 2.4, 1.7], [19.3, 3.4, 1.5, 2.2], [27.5, 9.1, 2.8, 1.1], [35.2, 4.6, 1.3, 1.9], [3.4, 15.2, 1.6, 2.3]]) f.face("brick", u, u + w, y, y + h, 0.012, tint(C.pale, 0.98));
    for (let n = 1; n < 4; n++) for (let u = 3.2; u < L - 2; u += 5.1) f.bar("metal", u - 0.14, u + 0.14, n * FH - 0.14, n * FH + 0.14, 0, 0.05, C.cable);
    f.bar("metal", 5.0, 5.14, 0.46, TOP - 2.6, 0, 0.13, C.steel); f.bar("metal", 5.14, L - 2, 3.52, 3.58, 0, 0.06, C.cable);
    f.bar("stone", 0, L, 0, 0.45, 0, 0.07, tint(C.lime, 0.8)); coping(f, TOP); inside(f, ROOF, TOP); }

  /* ================= the west wall: four arched windows in a blank wall ================= */
  { const f = frame(SW, NW), L = f.len, W = [13.5, 17.7, 21.9, 26.1].map((d) => L - d), foot = [mix(C.old, C.pale, 0.35), 3.45];
    f.wall("brick", 0, TOP, W.map((u) => [u - 0.72, u + 0.72, 7.4, 9.2, 0.22]), [3.45], old(2, tint(C.brown, 0.94), foot), 2.6);
    W.forEach((u, i) => arched(f, u - 0.72, u + 0.72, 7.4, 9.2, i));
    f.bar("metal", 1.5, L - 1.2, 3.62, 3.67, 0, 0.06, C.light); f.bar("metal", L - 3.05, L - 2.99, 3.67, 8.4, 0, 0.05, tint(C.pale, 1.1));   // conduit
    for (const [u, y, w, h] of [[L - 12.4, 1.2, 2.3, 1.6], [L - 20.5, 5.2, 2.0, 1.4], [8.1, 12.4, 1.9, 2.4], [30.5, 17.1, 2.6, 1.3]]) f.face("brick", u, u + w, y, y + h, 0.012, tint(C.pale, 1.03));
    for (const u of [L - 6, L - 15.4, 12]) { f.bar("metal", u - 0.16, u + 0.16, 4.2, 4.4, 0, 0.22, C.light); }
    for (const n of [2, 4, 5, 6]) for (let u = 3.6; u < L - 2; u += 5.1) f.bar("metal", u - 0.12, u + 0.12, n * FH - 0.12, n * FH + 0.12, 0, 0.05, C.cable);
    coping(f, TOP); inside(f, ROOF, TOP); }

  /* ================= the Lake St front (assumed but for its pale piers and bays) ================= */
  { const f = frame(SE, SW), L = f.len, top = 28.35, c = (u, y) => tint(C.stone, 0.9 + 0.14 * noise(u / 3 + 40, y / 4));
    // bays from the aerial, as shares of the front from its west end; u runs from the east
    const B = [[50, 155], [165, 275], [285, 380], [390, 490], [505, 610], [620, 700], [742, 825], [840, 938], [950, 1050], [1066, 1166], [1180, 1280], [1296, 1400]].map(([a, b]) => [L * (1 - b / 1430), L * (1 - a / 1430)]);
    const holes = []; for (const [a, b] of B) for (let n = 1; n < 7; n++) holes.push([a + 0.12, b - 0.12, n * FH + 1.05, n * FH + 3.05, 0.28]);
    const G = B.map(([a, b], i) => [a + 0.12, b - 0.12, i === 5 || i === 9 ? 0.05 : 0.95, 3.15, 0.3]);
    f.wall("stone", 0, top, [...holes, ...G], [], c);
    for (const [a, b, y0, y1] of holes) { const m = (a + b) / 2; light(f, a, m, y0, y1, -0.25); light(f, m, b, y0, y1, -0.25); f.bar("stone", a - 0.08, b + 0.08, y0 - 0.16, y0, 0, 0.09, tint(C.lime, 0.95)); f.bar("metal", a - 0.05, b + 0.05, y1, y1 + 0.14, 0, 0.03, tint(C.dark, 1.3)); }
    G.forEach(([a, b, y0, y1], i) => { if (i === 5 || i === 9) { f.face("ribbed", a, b, y0, y1, -0.27, C.green, [[0, 0], [2, 0], [2, 1], [0, 1]]); f.bar("metal", a - 0.1, b + 0.1, y1 - 0.02, y1 + 0.16, 0, 0.7, tint(C.dark, 1.2)); } else { const m = (a + b) / 2; light(f, a, m, y0, y1, -0.27); light(f, m, b, y0, y1, -0.27); f.bar("stone", a - 0.05, b + 0.05, y0 - 0.14, y0, 0, 0.08, C.lime); } });
    f.bar("stone", 0, L, 0, 0.6, 0, 0.1, tint(C.lime, 0.85)); f.bar("stone", 0, L, 3.62, 3.98, 0, 0.2, C.lime); f.bar("stone", 0, L, 6 * FH + 0.12, 6 * FH + 0.36, 0, 0.14, C.lime);
    f.bar("stone", 0, L, 26.75, 27.0, 0, 0.22, C.lime); f.bar("stone", 0, L, 27.0, 27.2, 0, 0.34, tint(C.lime, 1.05)); for (let u = 0.35; u < L; u += 0.62) f.bar("stone", u - 0.1, u + 0.1, 26.5, 26.75, 0, 0.17, C.lime);
    f.bar("stone", 0, L, top - 0.01, top + 0.14, -0.42, 0.08, C.lime); quad("brick", [f.at(0.38, ROOF, -0.38), f.at(L - 0.38, ROOF, -0.38), f.at(L - 0.38, top, -0.38), f.at(0.38, top, -0.38)], f.O.map((v) => -v), tint(C.orange, 0.95));
    // the front's thickness shows at both ends, above the side walls
    for (const [u, o] of [[0, f.B], [L, f.A]]) quad("brick", [f.at(u, TOP + 0.13, 0), f.at(u, TOP + 0.13, -0.4), f.at(u, top, -0.4), f.at(u, top, 0)], o, C.orange); }

  /* ================= the Walnut St front (windows assumed) and its green loading enclosure ================= */
  { const f = frame(NW, NE), L = f.len, holes = []; for (let n = 1; n < 7; n++) for (const u of [2.4, 6.2, 10, 13.8, 17.6]) holes.push([u - 0.72, u + 0.72, n * FH + 1.25, n * FH + 3.05, 0.22]);
    f.wall("brick", 0, TOP, holes, [], old(3, C.brown), 2.8); holes.forEach(([a, b, y0, y1], i) => arched(f, a, b, y0, y1, Math.floor(hash(i, 5) * 4)));
    coping(f, TOP); inside(f, ROOF, TOP);
    const z0 = -24.55, z1 = -21.45, x0 = -12.75, x1 = 8.6, h = 4.9, s = 1 / 0.45, g = (a, b) => [C.green, C.green, tint(C.green, 1.08), tint(C.green, 1.08)];
    quad("ribbed", [[x0, 0.1, z0], [x1, 0.1, z0], [x1, h - 0.35, z0], [x0, h - 0.35, z0]], [0, 0, -1], g()); for (const [x, o] of [[x0, -1], [x1, 1]]) quad("ribbed", [[x, 0.1, z0], [x, 0.1, z1 - 0.1], [x, h, z1 - 0.1], [x, h - 0.35, z0]], [o, 0, 0], g());
    quad("ribbed", [[x0 - 0.1, h - 0.36, z0 - 0.12], [x1 + 0.1, h - 0.36, z0 - 0.12], [x1 + 0.1, h, z1 - 0.12], [x0 - 0.1, h, z1 - 0.12]], [0, 1, 0], tint(C.green, 0.95), [[0, 0], [(x1 - x0) * s / 2, 0], [(x1 - x0) * s / 2, 1], [0, 1]]);
    box("metal", x0 - 0.1, x1 + 0.1, h - 0.52, h - 0.37, z0 - 0.14, z0 - 0.02, tint(C.green, 0.7), "");
    for (const a of [-10.6, -5.2, 0.2, 5.0]) { box("metal", a, a + 2.8, 0.1, 3.3, z0 - 0.05, z0, tint(C.green, 0.8), "bs"); for (let y = 0.7; y < 3.2; y += 0.55) box("metal", a + 0.05, a + 2.75, y, y + 0.03, z0 - 0.07, z0 - 0.05, tint(C.green, 0.6), "s"); } }

  /* ================= the roof ================= */
  flat("roofing", [NW, NE, SE, SW], ROOF, C.white);
  if (rooftop) {
    { // the tank on its brick base at the north-east corner
      const b = [[8.6, NE[1] + 0.02], [NE[0] - 0.02, NE[1] + 0.02], [NE[0] + 0.05, -11.9], [8.6, -11.9]], base = 33.3, [x, z] = [11.35, -18.55], e = old(4, C.orange);
      b.forEach((p, i) => { const f = frame(p, b[(i + 1) % 4]); const h = i === 2 ? [[2.2, 3.15, ROOF + 0.05, ROOF + 2.1, 0.15]] : []; f.wall("brick", i < 2 ? TOP - 0.05 : ROOF, base, h, [], e, 2.6); for (const [u, v, y0, y1] of h) f.face("metal", u, v, y0, y1, -0.13, tint(C.steel, 0.7)); f.bar("stone", 0.02, f.len - 0.02, base - 0.01, base + 0.13, -0.42, 0.06, C.coping); });
      flat("roofing", b, base - 0.02, C.white);
      for (const d of [-1.7, -0.6, 0.6, 1.7]) box("metal", x - 2.45, x + 2.45, base + 0.13, base + 0.55, z + d - 0.13, z + d + 0.13, C.cable, "");
      for (const d of [-1.9, 1.9]) box("metal", x + d - 0.15, x + d + 0.15, base, base + 0.13, z - 2.4, z + 2.4, C.cable);
      cyl("metal", x, z, 2.58, base + 0.55, base + 0.75, tint(C.wood, 0.7), 40); flat("metal", Array.from({ length: 40 }, (_, i) => [x + 2.58 * Math.cos(i / 40 * TAU), z + 2.58 * Math.sin(i / 40 * TAU)]), base + 0.55, tint(C.wood, 0.5), false);
      cyl("stave", x, z, 2.5, base + 0.75, 39.0, C.wood, 48, false); for (let i = 0; i < 9; i++) { const y = base + 1.0 + i * 0.32 + i * i * 0.032; cyl("metal", x, z, 2.535, y, y + 0.05, tint(C.dark, 1.3), 48, false); }
      cyl("metal", x, z, 2.72, 38.92, 39.05, tint(C.tank, 0.85), 48, true); cyl("metal", x, z, 2.72, 39.05, 39.95, C.tank, 48, true, 0.12);
      for (const s of [-0.2, 0.2]) rod("metal", [x + s - 1.2, base + 0.1, z + 2.9], [x + s - 1.2, 39.05, z + 2.62], 0.025, C.dark, 4); for (let y = base + 0.4; y < 39; y += 0.35) box("metal", x - 1.4, x - 1.0, y, y + 0.03, z + 2.74, z + 2.77, C.dark, "");
      cyl("metal", x + 0.6, z + 0.2, 0.14, base, base + 0.6, C.steel, 8, false); }
    { // the brick stair house at the south-west corner
      const [a] = [ft(133.6, 723.5)], x0 = a[0], x1 = x0 + 4.75, z1 = a[1], z0 = z1 - 4.3, h = 30.5, e = old(5, C.orange), q = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
      q.forEach((p, i) => { const f = frame(p, q[(i + 1) % 4]), d = i === 1 ? [[1.4, 2.4, ROOF + 0.05, ROOF + 2.1, 0.12]] : []; f.wall("brick", ROOF, h, d, [], e, 2.6); for (const [u, v, y0, y1] of d) f.face("metal", u, v, y0, y1, -0.1, tint(C.steel, 0.7)); f.bar("stone", 0.02, f.len - 0.02, h - 0.01, h + 0.12, -0.3, 0.05, C.coping); });
      flat("roofing", q, h - 0.02, tint(C.white, 0.8)); const w = frame([x1, z0 - 1.9], [x1, z0]); w.bar("brick", 0, 1.88, ROOF, 28.1, -0.25, 0, C.orange); }
    // steel frames with their equipment: a deck on legs, a railing-high edge, and boxes
    const deck = (x0, x1, z0, z1, y, k = C.steel) => { for (const x of [x0 + 0.1, (x0 + x1) / 2, x1 - 0.1]) for (const z of [z0 + 0.1, z1 - 0.1]) box("metal", x - 0.08, x + 0.08, ROOF, y, z - 0.08, z + 0.08, tint(k, 0.8)); for (const [a, b, c, d] of [[x0, x1, z0, z0 + 0.14], [x0, x1, z1 - 0.14, z1], [x0, x0 + 0.14, z0 + 0.14, z1 - 0.14], [x1 - 0.14, x1, z0 + 0.14, z1 - 0.14]]) box("metal", a, b, y, y + 0.25, c, d, k, ""); box("metal", x0 + 0.14, x1 - 0.14, y + 0.1, y + 0.16, z0 + 0.14, z1 - 0.14, tint(k, 0.92), ""); };
    const units = (x, z, y) => { for (const d of [0, 1.05]) { box("metal", x + d, x + d + 0.9, y, y + 1.0, z, z + 1.1, C.white); cyl("metal", x + d + 0.45, z + 0.55, 0.36, y + 1.0, y + 1.03, C.dark, 12); } };
    { const [p, q] = [ft(174.1, 856), ft(200.2, 838.6)]; deck(p[0], p[0] + 3.3, p[1], q[1], 27.4); deck(p[0] + 3.3, q[0], p[1], q[1], 27.4); units(p[0] + 4.5, p[1] + 3.1, 27.65); }
    { // the tall frame in the middle: two decks and a lattice of masts, top 34 m
      const [p, q] = [ft(167.5, 821), ft(187.5, 808)], y = 30.2, m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; deck(p[0], q[0], p[1], q[1], y);
      for (const [a, b] of [[p, q]]) for (const z of [a[1] + 0.1, b[1] - 0.1]) { rod("metal", [a[0] + 0.1, ROOF, z], [m[0], y, z], 0.045, C.steel); rod("metal", [b[0] - 0.1, ROOF, z], [m[0], y, z], 0.045, C.steel); }
      for (const s of [-1, 1]) for (const t of [-1, 1]) { rod("metal", [m[0] + s * 1.5, y + 0.2, m[1] + t * 1.1], [m[0] + s * 0.35, 33.9, m[1] + t * 0.35], 0.05, C.light); rod("metal", [m[0] + s * 1.5, y + 0.2, m[1] + t * 1.1], [m[0] - s * 0.9, 32.3, m[1] + t * 0.7], 0.035, C.light); box("metal", m[0] + s * 2.1 - 0.16, m[0] + s * 2.1 + 0.16, 31.0, 33.0, m[1] + t * 1.2 - 0.09, m[1] + t * 1.2 + 0.09, C.white, ""); rod("metal", [m[0] + s * 2.1, y + 0.2, m[1] + t * 1.05], [m[0] + s * 2.1, 33.2, m[1] + t * 1.05], 0.04, C.steel); }
      box("metal", m[0] - 0.45, m[0] + 0.45, 33.85, 33.95, m[1] - 0.45, m[1] + 0.45, C.light, "");
      const [g, k] = [ft(161.5, 806), ft(179, 793.5)]; deck(g[0], k[0], g[1], k[1], 27.5); units(g[0] + 1.6, g[1] + 0.9, 27.75); }
    { const [p, q] = [ft(195.6, 820), ft(207.4, 809.5)]; box("metal", p[0], q[0], ROOF + 0.3, 28.4, p[1] + 0.3, q[1] - 0.3, C.white, ""); for (const z of [p[1] + 0.05, q[1] - 0.25]) box("metal", p[0], q[0], ROOF, ROOF + 0.3, z, z + 0.2, C.dark); for (const x of [p[0] + 0.8, p[0] + 1.95]) { cyl("metal", x, (p[1] + q[1]) / 2, 0.46, 28.4, 28.46, C.cable, 18); cyl("metal", x, (p[1] + q[1]) / 2, 0.12, 28.46, 28.5, C.light, 8); } box("metal", q[0] + 0.05, q[0] + 1.0, ROOF, ROOF + 0.7, p[1] + 1.1, p[1] + 1.9, C.dark); }
    { // the turned frame at the south-east
      const [x, z] = ft(206.3, 733), a = -0.36, R = (u, v) => [x + u * Math.cos(a) - v * Math.sin(a), z + u * Math.sin(a) + v * Math.cos(a)], sl = (u0, u1, v0, v1, y0, y1, k) => { const p = [R(u0, v0), R(u1, v0), R(u1, v1), R(u0, v1)]; prism("metal", p, y0, y1, k); };
      for (const u of [-1.8, 1.8]) for (const v of [-1.4, 1.4]) sl(u - 0.08, u + 0.08, v - 0.08, v + 0.08, ROOF, 27.3, C.steel); sl(-2.0, 2.0, -1.6, 1.6, 27.3, 27.42, C.steel); for (const u of [-0.95, -0.1, 0.75]) sl(u, u + 0.65, -1.1, 1.1, 27.42, 28.3, u < 0.5 ? C.white : C.light); }
    { // the long conduit tray
      const run = [ft(191.3, 838), ft(191.8, 750), ft(191.8, 736.5), ft(206.5, 720.8)], y = ROOF + 0.35; for (let i = 0; i < 3; i++) { const [a, b] = [run[i], run[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l * 0.24, (b[0] - a[0]) / l * 0.24], e = i === 1 ? 0.012 : i * 0.01; prism("metal", [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]], y - 0.1 + e, y + 0.12 + e, C.light); for (let s = 0.6; s < l; s += 2.4) { const p = [a[0] + (b[0] - a[0]) * s / l, a[1] + (b[1] - a[1]) * s / l]; box("metal", p[0] - 0.35, p[0] + 0.35, ROOF, y - 0.1, p[1] - 0.06, p[1] + 0.06, C.dark); } }
      const [c, d] = [ft(192.5, 748), ft(199.5, 736)]; rod("metal", [c[0], y, c[1]], [d[0], y, d[1]], 0.1, C.light, 6); }
    // roof curbs the aerial shows: the low walls round the north-east part, vents, a line of small skids
    { const [a, b, c] = [ft(180, 798.5), ft(218.6, 797.5), ft(216.5, 829)]; box("stone", a[0], b[0], ROOF, ROOF + 0.35, a[1] - 0.12, a[1] + 0.12, tint(C.white, 0.85)); box("stone", c[0] - 0.12, c[0] + 0.12, ROOF, ROOF + 0.35, c[1], a[1] - 0.12, tint(C.white, 0.85)); }
    for (const [x, y] of [[183.5, 789], [175, 783.2], [166.5, 777.4], [158, 772.2], [149.5, 766.8]]) { const [a, b] = ft(x, y); prism("metal", [[a - 0.42, b + 0.05], [a + 0.3, b - 0.33], [a + 0.42, b - 0.05], [a - 0.3, b + 0.33]], ROOF, ROOF + 0.3, C.cable); }
    for (const [x, y] of [[139.5, 850], [202, 721.7], [219, 734], [212.5, 734.2], [178, 826], [145, 760], [150, 812], [186, 765]]) { const [a, b] = ft(x, y); cyl("metal", a, b, 0.2, ROOF, ROOF + 0.55, C.steel, 10); }
  }

  /* ---- one mesh per material ---- */
  let triangles = 0, materials = 0;
  for (const [k, b] of Object.entries(BUF)) {
    if (!b.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); if (MAT[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, MAT[k]); m.name = k; m.castShadow = k !== "rail"; m.receiveShadow = true; inner.add(m);
    triangles += b.i.length / 3; materials++;
  }
  const group = new THREE.Group(); group.name = "east-bank-storage";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials };
  return group;
}

const ring = (pts, origin) => { const [ox, oz] = shift(origin); return pts.map(([x, z]) => [x + ox, z + oz]); };
// The building and its loading enclosure, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function eastBankSite(origin = EAST_BANK_CENTRE) {
  return ring([[-13.0, -24.7], [8.7, -24.7], [8.7, -21.8], NE, SE, SW], origin);
}
// The building as one flat closed ring [x, z, x, z, ...] of local metres round origin, so the map can hide its own copy
export function eastBankBuildingFootprints(origin = EAST_BANK_CENTRE) {
  return [ring([NW, NE, SE, SW, NW], origin).flat()];
}
