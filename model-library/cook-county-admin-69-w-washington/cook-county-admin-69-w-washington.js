/*
 * The Cook County Administration Building (George W. Dunne Cook County Office Building), 69 W Washington St, Chicago:
 * the former Brunswick Building, Skidmore, Owings & Merrill, completed 1965, as it stands. With the open court between it
 * and the Chicago Temple, and the sidewalks to the Washington and Dearborn curbs. For Chicago Cityscape's Development Map;
 * not in the film.
 *
 * Coordinates: local metres round COOK_COUNTY_ADMIN_CENTRE, x east, y up, z south; y = 0 is 180.80 m NAVD88.
 *   x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070
 *
 * MEASURED (ISGS 2022 LiDAR, research in ../washington-county-temple/refs/measurements.json, checked again for this model):
 *   tower walls x -4.2..48.6, z -25.9..9.9; roof 144.7, parapet 145.3; band x -5.6..50.0 (LiDAR -5.9..49.7, set even round
 *   the tower), z -27.4..11.4, top 15.5; annex x 1.8..42.3, z to 28.6, roof 38.6; neck x 5..39; fan well x -3..7.4,
 *   z -23.8..8, floor 137.5, fan deck about 144.5; rooftop unit's top 146.0; court 14.6 m wide at 0.2; structure at its
 *   south end 6.0, canopy 3.9; curbs z -31.7 and x 57; street trees' places.
 * COUNTED on photos: 18 bays x 12 bays, 31 rows, one crown panel and one band panel per bay; annex 5 bays x 6 rows (east).
 * CALCULATED: bay 2.845 m, floor 3.84 m. SCALED from photos: band underside 7.9, panel, column and spandrel sizes, piers.
 * ASSUMED: the window recess (0.9 m), the lobby's set-back and core, the annex's south and west faces (13 and 5 bays),
 *   its ground floor, the court structure's use, planters, benches, and the wear. The full list is in the .md.
 * Flags (option `flags`, 2026-12-23): Chicago, U.S., Cook County and Chicago, west to east, on the Washington St front (OSM
 *   nodes 9337890812, -811, -810 and -809). Angled poles as in the 2008-2010 photos; fixed to the band's lower edge, 2.8 m
 *   long at 50 degrees: ASSUMED.
 * Left out: the Miro in the court (OSM way 145625872), every sign and letter.
 * Sources: cook-county-admin-69-w-washington.md. 38,496 triangles, 25 materials, about 5,150 instances.
 */
import { angledFlags } from "../_lib/flags.js";

export const COOK_COUNTY_ADMIN_CENTRE = [-87.6302, 41.88286];
export const COOK_COUNTY_ADMIN_BBOX = [-87.63045, 41.88259, -87.62951, 41.88315];   // west, south, east, north

// The building's outline in OpenStreetMap (way 124865434), about 1.4 m west and 1 m north of the walls drawn here
const OSM_RING = [[-87.6302871, 41.8831111], [-87.6300347, 41.8831109], [-87.6299181, 41.8831117], [-87.6298697, 41.8831121], [-87.6298156, 41.8831125], [-87.6297539, 41.8831129], [-87.6296196, 41.8831139], [-87.6296194, 41.8827713], [-87.6297461, 41.882773], [-87.6297454, 41.8827567], [-87.6297049, 41.8827562], [-87.6297009, 41.8827288], [-87.6297007, 41.8826125], [-87.6301999, 41.8826137], [-87.6302038, 41.8827554], [-87.6301613, 41.8827556], [-87.6301619, 41.8827747], [-87.6302848, 41.8827742], [-87.6302871, 41.8831111]];

// Tower, girder band, annex and ground, in metres
const T = { x0: -4.2, x1: 48.6, z0: -25.9, z1: 9.9 }, B = { x0: -5.6, x1: 50.0, z0: -27.4, z1: 11.4 };
const A = { x0: 1.8, x1: 42.3, z0: 12.4, z1: 28.6 }, G = { x0: -20.2, x1: 57, z0: -31.7, z1: 29.3 };
const P = 2.845, FLOOR = 3.84, Y0 = 15.5, ROWS = 31, YC = Y0 + ROWS * FLOOR + 0.06, YT = 144.6;   // the crown runs YC..YT
const CW = 0.6, RD = 0.9, SPAN = 0.84, FLARE = 1.3, FLARE_H = 12.4;
const NECK = { x0: 5.13, x1: 39.27, z0: 7.6, z1: 12.5 };     // on the tower's 4th and 16th column lines
const WELL = { x0: -3.0, x1: 7.4, z0: -23.8, z1: 8.0, y: 137.5 };
// How far a column's face stands out from the tower at height y: a smooth curve that dies away in just over three floors
const flare = (y) => { const t = Math.min(1, Math.max(0, (y - Y0) / FLARE_H)); return FLARE * Math.pow(1 - t, 2.4); };

const shift = (origin) => {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(COOK_COUNTY_ADMIN_CENTRE[0] - origin[0]) * k, (origin[1] - COOK_COUNTY_ADMIN_CENTRE[1]) * 111070];
};
// The ground this model draws, one ring of [x, z]: from the Temple's east wall line to Dearborn's curb
export function cookCountyAdminSite(origin = COOK_COUNTY_ADMIN_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[G.x0, G.z0], [G.x1, G.z0], [G.x1, G.z1], [G.x0, G.z1]].map(([x, z]) => [x + ox, z + oz]);
}
// The outline the map's own building is hidden by (`replaces`): way 124865434 only, flat rings [x, z, x, z, ...]
export function cookCountyAdminBuildingFootprints(origin = COOK_COUNTY_ADMIN_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [OSM_RING.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * 111070])];
}

// Seeded random numbers, so every build is the same
const seeded = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// A wall of a rectangle as a frame: u along it (left to right seen from outside), n outward
const faces = (r) => ({
  S: { o: [r.x0, r.z1], u: [1, 0], n: [0, 1], L: r.x1 - r.x0, th: 0 },
  E: { o: [r.x1, r.z1], u: [0, -1], n: [1, 0], L: r.z1 - r.z0, th: Math.PI / 2 },
  N: { o: [r.x1, r.z0], u: [-1, 0], n: [0, -1], L: r.x1 - r.x0, th: Math.PI },
  W: { o: [r.x0, r.z0], u: [0, 1], n: [-1, 0], L: r.z1 - r.z0, th: -Math.PI / 2 },
});
const FREE = { o: [0, 0], u: [1, 0], n: [0, 1], L: 0, th: 0 };

// A growing mesh: quads with a shade (vertex color) per corner
class Soup {
  constructor() { this.p = []; this.n = []; this.c = []; this.t = []; }
  // a, b, c, d go round; `nn` is the normal, or one per corner, and the winding is turned to match it
  quad(a, b, c, d, nn, s = 1, uv = null) {
    const N = Array.isArray(nn[0]) ? nn : [nn, nn, nn, nn], S = Array.isArray(s) ? s : [s, s, s, s], V = [a, b, c, d];
    const e = [0, 1, 2].map((i) => b[i] - a[i]), f = [0, 1, 2].map((i) => c[i] - a[i]);
    const x = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const ok = x[0] * N[0][0] + x[1] * N[0][1] + x[2] * N[0][2] >= 0;
    for (const i of ok ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) {
      this.p.push(...V[i]); this.n.push(...N[i]); this.c.push(S[i], S[i], S[i]); this.t.push(...(uv ? uv[i] : [0, 0]));
    }
  }
  // The same on a wall: u0..u1, y0..y1 at depth n. Shades: bottom left, bottom right, top right, top left
  wall(f, u0, u1, y0, y1, n, s = 1) {
    const q = (u, y) => at(f, u, y, n);
    this.quad(q(u0, y0), q(u1, y0), q(u1, y1), q(u0, y1), [f.n[0], 0, f.n[1]], s);
  }
  level(x0, x1, z0, z1, y, up = 1, s = 1, uvOf = null) {
    const c = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    this.quad(...c.map(([x, z]) => [x, y, z]), [0, up, 0], s, uvOf && c.map(([x, z]) => uvOf(x, z)));
  }
  // A box; `skip` names the sides not drawn (n s e w t b)
  box(x0, x1, y0, y1, z0, z1, skip = "b", s = 1) {
    const f = faces({ x0, x1, z0, z1 });
    for (const k of "SENW") if (!skip.includes(k.toLowerCase())) this.wall(f[k], 0, f[k].L, y0, y1, 0, s);
    if (!skip.includes("t")) this.level(x0, x1, z0, z1, y1, 1, s);
    if (!skip.includes("b")) this.level(x0, x1, z0, z1, y0, -1, s);
  }
  // A strip that runs round a rectangle, from `out` outside its edge to `inn` inside it
  ring(r, out, inn, y0, y1, s = 1, bottom = true) {
    const o = { x0: r.x0 - out, x1: r.x1 + out, z0: r.z0 - out, z1: r.z1 + out }, i = { x0: r.x0 + inn, x1: r.x1 - inn, z0: r.z0 + inn, z1: r.z1 - inn };
    const fo = faces(o), fi = faces(i);
    for (const k of "SENW") {
      this.wall(fo[k], 0, fo[k].L, y0, y1, 0, s);
      const m = { ...fi[k], n: fi[k].n.map((v) => -v) };
      this.wall(m, 0, m.L, y0, y1, 0, s);
    }
    this.frame(o, i, y1, 1, s); if (bottom) this.frame(o, i, y0, -1, s);
  }
  // The flat ring between two rectangles
  frame(o, i, y, up, s = 1) {
    const c = (r) => [[r.x0, y, r.z0], [r.x1, y, r.z0], [r.x1, y, r.z1], [r.x0, y, r.z1]], a = c(o), b = c(i);
    for (let k = 0; k < 4; k++) this.quad(a[k], a[(k + 1) % 4], b[(k + 1) % 4], b[k], [0, up, 0], s);
  }
  // A post or drum: `seg` sides, radius r0 at the bottom and r1 at the top
  drum(cx, cz, y0, y1, r0, r1, seg, cap = true, inward = false, s = 1) {
    for (let k = 0; k < seg; k++) {
      const a = (k / seg) * 2 * Math.PI, b = ((k + 1) / seg) * 2 * Math.PI, q = inward ? -1 : 1;
      const v = (t, r, y) => [cx + Math.cos(t) * r, y, cz + Math.sin(t) * r], m = (t) => [q * Math.cos(t), 0, q * Math.sin(t)];
      this.quad(v(a, r0, y0), v(b, r0, y0), v(b, r1, y1), v(a, r1, y1), [m(a), m(b), m(b), m(a)], s);
      if (cap && !inward && k % 2 === 0) { const c2 = ((k + 2) / seg) * 2 * Math.PI; this.quad([cx, y1, cz], v(a, r1, y1), v(b, r1, y1), v(c2, r1, y1), [0, 1, 0], s); }
    }
  }
  geometry(THREE) {
    const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute("position", f(this.p, 3)); g.setAttribute("normal", f(this.n, 3)); g.setAttribute("color", f(this.c, 3)); g.setAttribute("uv", f(this.t, 2));
    return g;
  }
}
const at = (f, u, y, n) => [f.o[0] + f.u[0] * u + f.n[0] * n, y, f.o[1] + f.u[1] * u + f.n[1] * n];

export function buildCookCountyAdmin({ THREE, origin = COOK_COUNTY_ADMIN_CENTRE, court = true, trees = true, flags = true } = {}) {
  const root = new THREE.Group(); root.name = "cook-county-admin-69-w-washington";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const rnd = seeded(691965), vary = (a, b) => a + (b - a) * rnd();

  /* ---- materials: all matte ---- */
  const mats = {}, soups = {};
  const mat = (name, color, o = {}) => { mats[name] = new THREE.MeshStandardMaterial({ name, color, roughness: 0.9, metalness: 0, vertexColors: true, ...o }); soups[name] = new Soup(); };
  mat("concrete", 0xe2d0a8); mat("panel", 0xd6bfac); mat("frame", 0x191b1d); mat("pane", 0xffffff, { roughness: 0.75, vertexColors: false });
  mat("crown", 0xffffff, { vertexColors: false }); mat("copper", 0x86a393); mat("soffit", 0xcfcac0); mat("travertine", 0xd6d0c2);
  mat("lobbyGlass", 0x20282c, { roughness: 0.7, transparent: true, opacity: 0.34, depthWrite: false });
  mat("core", 0xc79c6c, { emissive: 0x7a5230, emissiveIntensity: 0.35 }); mat("floor", 0x8f877b); mat("light", 0xfff0cf, { emissive: 0xffdfa8, emissiveIntensity: 0.8 });
  mat("slot", 0x4b463d); mat("well", 0x35332f); mat("metal", 0xb9b5aa); mat("dark", 0x2b2a28);
  mat("sidewalk", 0xb4afa5); mat("court", 0xa79f94); mat("curb", 0xc6c1b6); mat("bark", 0x5b4a3b); mat("leaf", 0x6f8450); mat("granite", 0x8d8780);
  mat("globe", 0xf3ead2, { emissive: 0xf3e2b8, emissiveIntensity: 0.25 });

  /* ---- instancing ---- */
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), V = (x, y, z) => new THREE.Vector3(x, y, z), C = new THREE.Color();
  // list: {f, u, y, n, sx, sy, c}; c is a color, or a shade as a number
  const instances = (name, geometry, material, list) => {
    const m = new THREE.InstancedMesh(geometry, material, list.length); m.name = name;
    list.forEach((i, k) => {
      const f = i.f || FREE;
      M4.compose(V(...at(f, i.u || 0, i.y || 0, i.n || 0)), Q.setFromAxisAngle(UP, f.th + (i.turn || 0)), V(i.sx || 1, i.sy || 1, i.sz || 1));
      m.setMatrixAt(k, M4); typeof i.c === "string" ? C.set(i.c) : C.setRGB(i.c ?? 1, i.c ?? 1, i.c ?? 1); m.setColorAt(k, C);
    });
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; root.add(m);
  };
  const unit = new Soup(); unit.wall(FREE, -0.5, 0.5, 0, 1, 0);

  /* ---- the grid: columns, floor beams and windows, for the tower and the annex ---- */
  // A column in its own frame: a curved face and two sides back to the glass. Rows of vertices follow the curve.
  const column = (y0, y1, curved) => {
    const s = new Soup(), ys = [y0 + (curved ? -0.05 : 0.02)], h = CW / 2;
    if (curved) for (let k = 1; k <= 11; k++) ys.push(Y0 + FLARE_H * Math.pow(k / 11, 1.25));
    ys.push(y1);
    const f = curved ? flare : () => 0, nor = (y) => { const d = (f(y + 0.02) - f(y - 0.02)) / 0.04, l = Math.hypot(1, d); return [0, -d / l, 1 / l]; };
    for (let k = 0; k + 1 < ys.length; k++) {
      const a = ys[k], b = ys[k + 1], na = nor(a), nb = nor(b), sa = k ? 1 : 0.86;
      s.quad([-h, a, f(a)], [h, a, f(a)], [h, b, f(b)], [-h, b, f(b)], [na, na, nb, nb], [sa, sa, 1, 1]);
      for (const q of [-1, 1]) s.quad([q * h, a, f(a)], [q * h, a, -RD], [q * h, b, -RD], [q * h, b, f(b)], [q, 0, 0], [sa, 0.86 * sa, 0.86, 1]);
    }
    return s.geometry(THREE);
  };
  // A floor beam one bay wide: face, sill and underside. Rain grime: the sill is darker and the face dirties downward
  const beam = new Soup();
  beam.wall(FREE, -0.5, 0.5, -SPAN + 0.06, 0.06, -0.06, [0.9, 0.9, 1, 1]);
  beam.quad([-0.5, 0.06, -0.06], [0.5, 0.06, -0.06], [0.5, 0.06, -RD - 0.02], [-0.5, 0.06, -RD - 0.02], [0, 1, 0], [0.9, 0.9, 0.74, 0.74]);
  beam.quad([-0.5, -SPAN + 0.06, -0.06], [0.5, -SPAN + 0.06, -0.06], [0.5, -SPAN + 0.06, -RD - 0.02], [-0.5, -SPAN + 0.06, -RD - 0.02], [0, -1, 0], [0.95, 0.95, 0.85, 0.85]);
  const cols = [], lowCols = [], beams = [], panes = [], fins = [], crown = [];

  const GLASS = ["#38424a", "#414c55", "#303940", "#495660", "#566772", "#3b474c"], CLOTH = ["#b9b8ac", "#a7aaa3", "#c9c5b5", "#8f979a", "#9fabad"];
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  // One window: dark panes, some with a drawn curtain, a lowered blind, or a strip of ceiling light. Gaps are the frame
  const window_ = (f, u, y, w, h) => {
    const n = -RD + 0.03, x0 = u - w / 2 + 0.07, x1 = u + w / 2 - 0.07, yb = y + 0.07, yt = y + h - 0.07, g = pick(GLASS), t = rnd();
    const add = (a, b, c, d, col) => panes.push({ f, u: (a + b) / 2, y: c, n, sx: b - a, sy: d - c, c: col });
    if (t < 0.14) add(x0, x1, yb, yt, pick(CLOTH));
    else if (t < 0.42) {                                                    // a curtain at one side
      const m = vary(0.22, 0.5) * (x1 - x0), left = rnd() < 0.5, k = left ? x0 + m : x1 - m;
      add(x0, k - 0.02, yb, yt, left ? pick(CLOTH) : g); add(k + 0.02, x1, yb, yt, left ? g : pick(CLOTH));
    } else if (t < 0.6) {                                                   // a blind part way down
      const k = yt - vary(0.25, 0.65) * (yt - yb); add(x0, x1, yb, k - 0.015, g); add(x0, x1, k + 0.015, yt, pick(CLOTH));
    } else if (t < 0.67) {                                                  // lights on: the ceiling shows at the top
      add(x0, x1, yb, yt - 0.42, "#4a4a42"); add(x0, x1, yt - 0.4, yt, "#d9c48f");
    } else add(x0, x1, yb, yt, g);
  };

  // `has(k, row)` says whether bay k has a window at that row; false where the annex covers it
  const grid = (f, bays, pitch, rows, tall, has = () => true) => {
    const g0 = (f.L - bays * pitch) / 2;
    for (let k = 1; k < bays; k++) (tall ? cols : lowCols).push({ f, u: g0 + k * pitch, c: vary(0.94, 1.03) });
    for (let k = 0; k < bays; k++) {
      const u = g0 + (k + 0.5) * pitch, w = pitch - CW;
      for (let r = 0; r < rows; r++) if (has(k, r)) {
        const y = Y0 + r * FLOOR, low = r ? 0.06 : 0;
        window_(f, u, y + low, w, FLOOR - SPAN + 0.06 - low);
        beams.push({ f, u, y: y + FLOOR, sx: w + 0.03, c: vary(0.9, 1.04) });
      }
    }
    // the black frames' backing, behind every window
    soups.frame.wall(f, g0, f.L - g0, Y0 - 0.05, Y0 + rows * FLOOR + 0.05, -RD);
    return g0;
  };
  // The corner column of two faces, with the same curve both ways
  const corners = (r, y1, curved, margin) => {
    const F = faces(r), s = soups.concrete, ys = [Y0 - 0.05];
    if (curved) for (let k = 1; k <= 11; k++) ys.push(Y0 + FLARE_H * Math.pow(k / 11, 1.25));
    ys.push(y1); const fl = curved ? flare : () => 0;
    for (const k of "SENW") {
      const f = F[k], w = margin(k) + CW / 2;
      const nor = (y) => { const d = (fl(y + 0.02) - fl(y - 0.02)) / 0.04, l = Math.hypot(1, d); return [f.n[0] / l, -d / l, f.n[1] / l]; };
      for (let j = 0; j + 1 < ys.length; j++) {
        const a = ys[j], b = ys[j + 1], na = nor(a), nb = nor(b), sa = j ? 0.98 : 0.86;
        for (const e of [0, 1]) {
          const U = (u) => (e ? f.L - u : u), q = e ? -1 : 1, side = [f.u[0] * q, 0, f.u[1] * q];
          s.quad(at(f, U(-fl(a)), a, fl(a)), at(f, U(w), a, fl(a)), at(f, U(w), b, fl(b)), at(f, U(-fl(b)), b, fl(b)), [na, na, nb, nb], [sa, sa, 1, 1]);
          s.quad(at(f, U(w), a, fl(a)), at(f, U(w), a, -RD), at(f, U(w), b, -RD), at(f, U(w), b, fl(b)), side, [sa, 0.86 * sa, 0.86, 1]);
        }
      }
    }
  };
  // A wall with one sunken panel per bay. shades: a little different at every panel
  const panelled = (f, g0, bays, pitch, pw, y0, y1, p0, p1, deep, panelMat, has = () => true, end = [0, f.L]) => {
    const s = soups.concrete, up = [f.u[0], 0, f.u[1]], dn = up.map((v) => -v), nn = [f.n[0], 0, f.n[1]];
    let prev = end[0], sp = vary(0.94, 1);
    const plain = (a, b, s0, s1) => { s.wall(f, a, b, y0, p0, 0, [s0 * 0.93, s1 * 0.93, s1, s0]); s.wall(f, a, b, p0, p1, 0, [s0, s1, s1, s0]); s.wall(f, a, b, p1, y1, 0, [s0, s1, s1 * 0.95, s0 * 0.95]); };
    for (let k = 0; k < bays; k++) {
      const u = g0 + (k + 0.5) * pitch, a = u - pw / 2, b = u + pw / 2;
      if (!has(k)) { if (has(k - 1) && k) plain(prev, g0 + k * pitch, sp, sp); prev = g0 + (k + 1) * pitch; continue; }
      const sq = vary(0.93, 1.02); plain(prev, a, sp, sq);
      s.wall(f, a, b, y0, p0, 0, [sq * 0.9, sq * 0.9, sq * 0.95, sq * 0.95]); s.wall(f, a, b, p1, y1, 0, [sq, sq, sq * 0.95, sq * 0.95]);
      const q = (u_, y, n) => at(f, u_, y, n);
      s.quad(q(a, p0, 0), q(a, p1, 0), q(a, p1, -deep), q(a, p0, -deep), up, [0.95, 0.95, 0.85, 0.85]);
      s.quad(q(b, p0, 0), q(b, p1, 0), q(b, p1, -deep), q(b, p0, -deep), dn, [0.95, 0.95, 0.85, 0.85]);
      s.quad(q(a, p0, 0), q(b, p0, 0), q(b, p0, -deep), q(a, p0, -deep), [0, 1, 0], [0.88, 0.88, 0.72, 0.72]);
      s.quad(q(a, p1, 0), q(b, p1, 0), q(b, p1, -deep), q(a, p1, -deep), [0, -1, 0], 0.9);
      const t = vary(0.94, 1.03); soups[panelMat].quad(q(a, p0, -deep), q(b, p0, -deep), q(b, p1, -deep), q(a, p1, -deep), nn, [t * 0.92, t * 0.95, t, t * 0.98]);
      prev = b; sp = sq;
    }
    if (has(bays - 1)) plain(prev, end[1], sp, sp);
  };

  /* ---- the tower ---- */
  const TF = faces(T), BF = faces(B), BAYS = { S: 12 + 6, E: 12, N: 18, W: 12 };
  const covered = (k, r) => k === "S" && r[0] >= 3 && r[0] < 15 && r[1] < 6;       // where the annex's neck meets the tower
  for (const k of "SENW") {
    const f = TF[k], n = BAYS[k], g0 = grid(f, n, P, ROWS, true, (b, r) => !covered(k, [b, r]));
    // the crown: black panels, two leaves to a bay, between thin fins
    for (let b = 0; b <= n; b++) if (b && b < n) fins.push({ f, u: g0 + b * P, c: vary(0.95, 1.03) });
    for (let b = 0; b < n; b++) for (const q of [-1, 1]) {
      const a = b === 0 && q < 0 ? CW / 2 : b === n - 1 && q > 0 ? CW / 2 : 0.17, w = P / 2 - a - 0.03;
      crown.push({ f, u: g0 + (b + 0.5) * P + q * (0.03 + w / 2), y: YC + 0.05, n: -0.42, sx: w, sy: YT - YC - 0.1, c: pick(["#1d2026", "#22262d", "#191c21", "#262a30"]) });
    }
    soups.frame.wall(f, g0, f.L - g0, YC - 0.1, YT + 0.05, -0.45);
    // the band, its panels under the tower's bays
    const m = (BF[k].L - n * P) / 2;
    panelled(BF[k], m, n, P, 2.1, 7.9, Y0, 9.0, 14.1, 0.35, "panel", (b) => !(k === "S" && b >= 3 && b < 15));
  }
  corners(T, YT, true, (k) => (TF[k].L - BAYS[k] * P) / 2);
  const inset = (r, d) => ({ x0: r.x0 + d, x1: r.x1 - d, z0: r.z0 + d, z1: r.z1 - d });
  soups.concrete.frame(B, inset(T, RD), Y0, 1, 0.84);                                          // the band's top
  soups.copper.ring(B, 0.04, 0.12, Y0 - 0.1, Y0 + 0.06);                                        // the thin green line
  soups.soffit.level(B.x0, B.x1, B.z0, B.z1, 7.9, -1);
  soups.concrete.ring(T, 0.03, 0.55, YT - 0.05, 145.24, 0.97);                                  // the parapet
  soups.copper.ring(T, 0.07, 0.2, 145.24, 145.32, 0.85);

  // Faint rain streaks: thin strips 2.5 cm off the wall, darkest at the top and fading into the concrete's own shade
  const streak = (f, u, y1, h, w, a = 0.8) => soups.concrete.wall(f, u - w / 2, u + w / 2, y1 - h, y1, 0.025, [0.96, 0.96, a, a]);
  for (const k of "SENW") {
    for (let u = 1 + rnd(); u < BF[k].L - 1; u += vary(0.9, 3.4)) if (k !== "S" || u < NECK.x0 - B.x0 - 1 || u > NECK.x1 - B.x0 + 1) streak(BF[k], u, Y0 - 0.12, vary(0.4, 1.15), vary(0.05, 0.16), vary(0.76, 0.88));
    for (const e of [0, 1]) for (let j = 0; j < 7; j++) { const u = vary(0.15, 0.95); streak(TF[k], e ? TF[k].L - u : u, vary(60, YT - 0.2), vary(8, 28), vary(0.05, 0.14), vary(0.82, 0.9)); }
  }

  /* ---- the annex and the slot between ---- */
  const AF = faces(A), AB = { S: [13, 2.95], E: [5, P], W: [5, P] };
  for (const k of "SEW") {
    const f = AF[k], [n, p] = AB[k], g0 = grid(f, n, p, 6, false);
    panelled(f, g0, n, p, p - CW, 4.4, Y0 + 0.02, 5.4, 14.7, 0.4, "panel");
    panelled(f, g0, n, p, p - CW, 0, 4.4, 0.45, 3.7, 0.5, "frame");
  }
  corners(A, 38.6, false, (k) => (AB[k] ? (AF[k].L - AB[k][0] * AB[k][1]) / 2 : 1));
  soups.concrete.wall(AF.N, 0, AF.N.L, 0, 38.6, -0.03, 0.85);                                   // its blank north wall, in the slot
  soups.concrete.ring(A, 0.03, 0.45, 38.5, 39.1, 0.95);
  soups.copper.ring(A, 0.07, 0.18, 39.1, 39.17, 0.8);
  soups.slot.box(NECK.x0, NECK.x1, 0.15, 38.6, NECK.z0, NECK.z1, "bst");
  soups.metal.level(NECK.x0, NECK.x1, T.z1 - RD - 0.05, A.z0, 38.6, 1, 0.8);

  /* ---- the roofs: painted canvases (membrane, ballast border, walkways, stains) ---- */
  const painted = (name, r, paint) => {
    const w = 1024, h = Math.round(1024 * (r.z1 - r.z0) / (r.x1 - r.x0)), cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const g = cv.getContext("2d"), k = w / (r.x1 - r.x0), X = (x) => (x - r.x0) * k, Z = (z) => (z - r.z0) * k;
    const rect = (x0, x1, z0, z1, c) => { g.fillStyle = c; g.fillRect(X(x0), Z(z0), (x1 - x0) * k, (z1 - z0) * k); };
    const blot = (x, z, rad, c, a) => { const q = g.createRadialGradient(X(x), Z(z), 0, X(x), Z(z), rad * k); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(X(x - rad), Z(z - rad), 2 * rad * k, 2 * rad * k); };
    paint({ g, k, X, Z, rect, blot });
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    mat(name, 0xffffff, { map: t }); return (x, z) => [(x - r.x0) / (r.x1 - r.x0), 1 - (z - r.z0) / (r.z1 - r.z0)];
  };
  const membrane = (p, x0, x1, z0, z1) => {                                   // pale sheets with seams, patches and soot
    p.rect(x0, x1, z0, z1, "#d8d3c8");
    for (let x = x0; x < x1; x += 1.9) p.rect(x, x + 0.05, z0, z1, "rgba(120,112,100,.3)");
    for (let k = 0; k < 90; k++) { const x = vary(x0, x1 - 2), z = vary(z0, z1 - 1); p.rect(x, Math.min(x1, x + vary(0.3, 2.4)), z, Math.min(z1, z + vary(0.2, 0.9)), rnd() < 0.5 ? "rgba(240,236,228,.35)" : "rgba(120,106,88,.16)"); }
    for (let k = 0; k < 46; k++) p.blot(vary(x0 + 1, x1 - 1), vary(z0 + 1, z1 - 1), vary(0.5, 2.6), rnd() < 0.7 ? "104,90,72" : "245,242,235", vary(0.12, 0.34));
  };
  const uvT = painted("roof", T, (p) => {
    p.rect(T.x0, T.x1, T.z0, T.z1, "#94836e");                                 // the ballast border
    for (let k = 0; k < 500; k++) p.rect(...((x, z) => [x, x + vary(0.2, 1), z, z + vary(0.1, 0.5)])(vary(T.x0, T.x1), vary(T.z0, T.z1)), rnd() < 0.5 ? "rgba(70,56,42,.16)" : "rgba(190,172,150,.16)");
    for (const [a, b, c, d] of [[12, 25, -24.9, -23.9], [27, 40, -24.2, -23.2], [20, 33, 7.3, 8.3], [34, 43, 6.4, 7.4], [45.6, 46.7, -20, -9], [46.4, 47.4, -6, 6]]) p.rect(a, b, c, d, "#cfc8ba");
    membrane(p, 9.2, 43.8, -21.2, 5.2);
    p.rect(17, 48, -8.3, -7.5, "#80705c"); p.rect(15.6, 19.4, -9.9, -5.9, "#80705c");   // the walkway and its pad
    p.g.strokeStyle = "#80705c"; p.g.lineWidth = 0.8 * p.k; p.g.beginPath(); p.g.moveTo(p.X(16), p.Z(-7)); p.g.lineTo(p.X(7), p.Z(-3)); p.g.stroke();
    p.blot(34.5, -11.5, 4.2, "28,24,20", 0.75); p.blot(33.5, -10.6, 2.4, "20,18,16", 0.7); p.blot(31, -4, 6.5, "60,50,40", 0.5);
  });
  const lip = 0.5, y = 144.7, R = soups.roof, L = (a, b, c, d) => R.level(a, b, c, d, y, 1, 1, uvT);
  L(T.x0 + lip, WELL.x0, T.z0 + lip, T.z1 - lip); L(WELL.x1, T.x1 - lip, T.z0 + lip, T.z1 - lip);
  L(WELL.x0, WELL.x1, T.z0 + lip, WELL.z0); L(WELL.x0, WELL.x1, WELL.z1, T.z1 - lip);
  const uvA = painted("annexRoof", A, (p) => { p.rect(A.x0, A.x1, A.z0, A.z1, "#b5a78d"); membrane(p, 5, 39.4, 15.2, 26); p.rect(18, 18.6, 15.2, 26, "#8d7f69"); p.blot(28, 21, 2.2, "50,42,34", 0.5); p.blot(11, 23.5, 2, "50,42,34", 0.6); });
  soups.annexRoof.level(A.x0 + 0.4, A.x1 - 0.4, A.z0 + 0.4, A.z1 - 0.4, 38.62, 1, 1, uvA);

  /* ---- on the roofs ---- */
  { // the fan well: dark walls down to its floor, the pale fan deck in it, and four round fans
    const w = faces(WELL), k0 = soups.well;
    for (const k of "SENW") { const m = { ...w[k], n: w[k].n.map((v) => -v) }; k0.wall(m, 0, m.L, WELL.y, y, 0, [0.6, 0.6, 1.3, 1.3]); }
    k0.level(WELL.x0, WELL.x1, WELL.z0, WELL.z1, WELL.y, 1, 0.7);
    soups.metal.box(-2.6, 3.9, 137.5, 144.4, -19.8, 4.2, "b", 1);
    soups.metal.box(3.9, 4.9, 137.5, 143.7, -19.8, 4.2, "bw", 0.55);
    for (let z = -19.4; z < 4; z += 0.8) soups.dark.box(4.0, 4.96, 143.72, 143.8, z, z + 0.45, "b");   // the grille along the deck's edge
    soups.metal.ring({ x0: -2.6, x1: 3.9, z0: -19.8, z1: 4.2 }, 0.03, 0.08, 145.2, 145.28, 0.8);          // a rail round the deck
    for (let z = -19.8; z <= 4.21; z += 3) for (const x of [-2.6, 3.84]) soups.metal.box(x, x + 0.06, 144.4, 145.2, z - 0.03, z + 0.03, "bt", 0.8);
    for (const cz of [-16.8, -10.8, -4.8, 1.2]) {
      const cx = 0.65, a = 144.4, b = 145.1, D = soups.dark, H = soups.metal;
      H.drum(cx, cz, a, b, 2.45, 2.25, 24, false, false, 0.9); H.drum(cx, cz, a + 0.1, b, 2.05, 2.05, 24, false, true, 0.6);
      for (let k = 0; k < 24; k++) { const t = (k / 24) * 2 * Math.PI, u = ((k + 1) / 24) * 2 * Math.PI, v = (q, r) => [cx + Math.cos(q) * r, b, cz + Math.sin(q) * r]; H.quad(v(t, 2.05), v(u, 2.05), v(u, 2.25), v(t, 2.25), [0, 1, 0]); }
      D.drum(cx, cz, a, a + 0.12, 2.06, 2.06, 24, true, false, 0.5);
      for (let k = 0; k < 9; k++) {                                          // blades, tilted
        const t = (k / 9) * 2 * Math.PI + cz, u = t + 0.3, v = (q, r, h) => [cx + Math.cos(q) * r, a + h, cz + Math.sin(q) * r];
        H.quad(v(t, 0.4, 0.3), v(t, 1.95, 0.28), v(u, 1.95, 0.5), v(u + 0.25, 0.4, 0.45), [0, 1, 0], 0.62);
      }
      D.drum(cx, cz, a + 0.12, a + 0.62, 0.45, 0.4, 10);
    }
    // the rooftop unit: a dark body with lower louvered wings, the exhaust beside it, the kiosk on the walkway's pad
    const D = soups.dark; D.box(29.2, 34.8, y, 146.0, -6.4, -1.6, "b", 1.5); D.box(28.2, 29.2, y, 145.5, -5.6, -2.4, "be", 2.2); D.box(34.8, 35.8, y, 145.5, -5.6, -2.4, "bw", 2.2);
    D.box(30.4, 33.6, y, 145.4, -7.4, -6.4, "bs", 2); D.box(30.4, 33.6, y, 145.4, -1.6, -0.6, "bn", 2);
    for (let x = 29.6; x < 34.6; x += 0.7) D.box(x, x + 0.3, 146.0, 146.12, -6.1, -1.9, "b", 2.4);
    D.drum(33.4, -10.4, y, 146.3, 0.55, 0.5, 14, true, false, 1.1); D.box(33.1, 33.7, y, 145.3, -9.9, -7.4, "bns", 1.2);
    soups.metal.box(16.7, 18.3, y, 145.9, -8.7, -7.1, "b", 0.85); soups.metal.box(16.5, 18.5, 145.9, 146.0, -8.9, -6.9, "", 1);
    // the catwalk from the pad over the well to the fan deck
    const c0 = [16, -7], c1 = [3.2, -1.8], dx = c1[0] - c0[0], dz = c1[1] - c0[1], l = Math.hypot(dx, dz), e = [-dz / l * 0.45, dx / l * 0.45];
    const q = (t, s, h) => [c0[0] + dx * t + e[0] * s, h, c0[1] + dz * t + e[1] * s];
    soups.metal.quad(q(0, -1, 145.3), q(1, -1, 145.3), q(1, 1, 145.3), q(0, 1, 145.3), [0, 1, 0], 0.7);
    soups.metal.quad(q(0, -1, 145.24), q(1, -1, 145.24), q(1, 1, 145.24), q(0, 1, 145.24), [0, -1, 0], 0.5);
    for (const s of [-1, 1]) for (const o of [1, -1]) for (const [h0, h1] of [[145.18, 145.36], [146.2, 146.27]]) soups.metal.quad(q(0, s * (1 + o * 0.03), h0), q(1, s * (1 + o * 0.03), h0), q(1, s * (1 + o * 0.03), h1), q(0, s * (1 + o * 0.03), h1), [e[0] * s * o, 0, e[1] * s * o], 0.75);
    for (let t = 0; t <= 1.001; t += 0.125) for (const s of [-1, 1]) { const v = q(Math.min(t, 0.995), s, 0); soups.metal.box(v[0] - 0.03, v[0] + 0.03, y - 0.3, 146.2, v[2] - 0.03, v[2] + 0.03, "bt", 0.7); }
    // roof drains, vents and the sockets for window-washing rigs along the parapet
    for (const [x, z] of [[12, -17], [12, 1], [24, -17], [24, 1.5], [40, -16], [40, 1]]) soups.metal.drum(x, z, y, y + 0.35, 0.22, 0.2, 8, true, false, 0.7);
    for (let x = 0; x < 47; x += 5.7) for (const z of [-24.4, 8.4]) soups.metal.box(x - 0.15, x + 0.15, y, 145.55, z - 0.15, z + 0.15, "b", 0.9);
    for (let z = -20; z < 7; z += 5.4) soups.metal.box(47.0, 47.3, y, 145.55, z - 0.15, z + 0.15, "b", 0.9);
    // on the annex: a hatch, vents and a small unit
    soups.metal.box(8, 10.4, 38.62, 40.0, 16.4, 18.6, "b", 0.85); D.box(35, 37.6, 38.62, 39.8, 21, 23, "b", 1.9); soups.metal.box(34.9, 37.7, 39.8, 39.88, 20.9, 23.1, "", 0.9);
    for (const [x, z] of [[14, 23], [22, 18], [28, 21], [33, 17]]) soups.metal.drum(x, z, 38.62, 39.15, 0.3, 0.28, 8, true, false, 0.8);
  }

  /* ---- the ground floor: piers, glass, stone core ---- */
  const FL = 0.24, LG = { x0: -1.7, x1: 46.1, z0: -23.9, z1: 8.0 };
  const pier = (cx, cz, w, d) => {                                             // travertine in courses, each its own shade
    const x0 = Math.max(B.x0 + 0.06, Math.min(B.x1 - 0.06 - w, cx - w / 2)), z0 = Math.max(B.z0 + 0.06, Math.min(B.z1 - 0.06 - d, cz - d / 2));
    for (let k = 0; k < 8; k++) { const a = k ? 0.1 + k * 0.975 : 0.1, b = 0.1 + (k + 1) * 0.975; soups.travertine.box(x0, x0 + w, a, b, z0, z0 + d, "bt", k ? vary(0.93, 1.03) : 0.86); }
  };
  const gx = (k) => T.x0 + 0.795 + k * P;
  for (const z of [B.z0, B.z1]) { pier(B.x0, z, 3.3, 3.3); pier(B.x1, z, 3.3, 3.3); }
  pier(gx(6), B.z0, 2.6, 3.1); pier(gx(12), B.z0, 2.6, 3.1); pier(B.x0, -8, 3.1, 2.6); pier(B.x1, -8, 3.1, 2.6);
  soups.floor.box(LG.x0 - 0.2, LG.x1 + 0.2, 0.05, FL, LG.z0 - 0.2, LG.z1 + 0.2, "b");
  const LF = faces(LG);
  for (const k of "SENW") {
    // the south glass stops at the annex's neck; the frame is a box ring, posts and one rail over the doors
    const f = LF[k], spans = k === "S" ? [[0, NECK.x0 - LG.x0], [NECK.x1 - LG.x0, f.L]] : [[0, f.L]], s = soups.frame;
    for (const [a, b] of spans) {
      soups.lobbyGlass.wall(f, a, b, FL, 7.3, 0);
      const bar = (u0, u1, y0, y1, n0, n1) => {
        const p0 = at(f, u0, 0, n0), p1 = at(f, u1, 0, n1);
        s.box(Math.min(p0[0], p1[0]), Math.max(p0[0], p1[0]), y0, y1, Math.min(p0[2], p1[2]), Math.max(p0[2], p1[2]), y1 > 7.2 ? "t" : "");
      };
      bar(a, b, 7.25, 7.9, -0.14, 0.14); bar(a, b, FL, FL + 0.16, -0.1, 0.1); bar(a, b, 3.1, 3.22, -0.09, 0.09);
      const n = Math.max(1, Math.round((b - a) / 2.13));
      for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; bar(Math.max(a, u - 0.05), Math.min(b, u + 0.05), FL, 7.3, -0.12, 0.12); }
    }
  }
  // doors in the middle of Washington and near the corner on Dearborn: closer posts, and a rail at hand height
  for (const [f, u] of [[LF.N, LG.x1 - 22.2], [LF.E, 26]]) for (let i = -3; i <= 3; i++) {
    const p = at(f, u + i * 1.05, 0, 0.03); soups.frame.box(p[0] - 0.06, p[0] + 0.06, FL, 3.1, p[2] - 0.13, p[2] + 0.13, "bt");
  }
  { // the core: warm travertine slabs, joints between, set far back; lights in the ceiling
    const K = { x0: 7, x1: 37.4, z0: -14.5, z1: NECK.z0 }, F = faces(K);
    for (const k of "ENW") { const f = F[k], n = Math.round(f.L / 1.9); for (let i = 0; i < n; i++) { const a = f.L * i / n, b = f.L * (i + 1) / n, t = vary(0.88, 1.08); soups.core.wall(f, a, b, FL, 7.9, 0, [t * 0.8, t * 0.8, t * 1.1, t * 1.1]); } }
    for (const x of [12.2, 32.2]) soups.core.box(x - 1.3, x + 1.3, FL, 7.9, -18.6, -14.5, "bts", 1.05);
    for (let x = 0.5; x < 46; x += 2.845) for (const z of [-22, -19, -16]) if (!(z > -19.5 && Math.abs(x - 12.2) < 1.8 || z > -19.5 && Math.abs(x - 32.2) < 1.8)) soups.light.level(x - 0.12, x + 0.12, z - 0.12, z + 0.12, 7.87, -1);
    for (let z = -11; z < 7; z += 3) for (const x of [1, 4, 40.5, 43.5]) soups.light.level(x - 0.12, x + 0.12, z - 0.12, z + 0.12, 7.87, -1);
  }

  /* ---- the ground: sidewalks to the curbs and the court ---- */
  const joints = (() => {                                                      // four paving squares, repeated
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d");
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = Math.round(vary(226, 255)); g.fillStyle = `rgb(${v},${v},${v - 3})`; g.fillRect(i * 64, j * 64, 64, 64); }
    for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(90,82,72,${vary(0.03, 0.12)})`; g.fillRect(vary(0, 250), vary(0, 250), vary(3, 22), vary(3, 16)); }
    g.fillStyle = "rgba(80,74,66,.55)"; for (let i = 0; i < 4; i++) { g.fillRect(i * 64, 0, 2, 256); g.fillRect(0, i * 64, 256, 2); }
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  })();
  mats.sidewalk.map = joints; mats.court.map = joints;
  const SY = 0.1, CX = B.x0 + 0.02, sw = soups.sidewalk, uvS = (x, z) => [x / 6, z / 6], uvC = (x, z) => [x / 3.6, z / 3.6];
  sw.level(G.x0, G.x1 - 0.3, G.z0 + 0.3, B.z0 - 0.4, SY, 1, 1, uvS);             // Washington
  sw.level(CX, G.x1 - 0.3, B.z0 - 0.4, G.z1, SY, 1, 1, uvS);                     // Dearborn, under the building, the alley
  soups.curb.box(G.x0, G.x1, -0.12, SY + 0.02, G.z0, G.z0 + 0.3, "bw"); soups.curb.box(G.x1 - 0.3, G.x1, -0.12, SY + 0.02, G.z0 + 0.3, G.z1, "bns");
  soups.court.level(G.x0, CX, B.z0 - 0.4, G.z1, court ? 0.2 : SY, 1, 1, uvC);
  soups.granite.box(G.x0, CX, 0, 0.2, B.z0 - 0.7, B.z0 - 0.4, "bsw", 1.2); soups.granite.wall(faces({ x0: G.x0, x1: CX, z0: B.z0, z1: G.z1 }).E, 0, G.z1 - B.z0 + 0.4, 0, 0.2, 0, 1.1);
  soups.sidewalk.wall({ o: [G.x0, G.z1], u: [1, 0], n: [0, 1] }, 0, G.x1 - G.x0, -0.12, SY, 0, 0.8);
  soups.court.wall({ o: [G.x0, G.z1], u: [1, 0], n: [0, 1] }, 0, CX - G.x0, SY, 0.2, 0, 0.8);
  soups.court.wall({ o: [G.x0, G.z0], u: [0, 1], n: [-1, 0] }, 0, G.z1 - G.z0, -0.12, SY, 0, 0.8);

  if (court) { // the 6 m structure across the court's south end, its canopy and a glazed front (use unknown)
    const c = soups.concrete, X0 = -15.5, X1 = A.x0 - 0.02;
    c.box(X0, X1, 0.15, 6.0, 14, 20, "be", 0.88); c.ring({ x0: X0, x1: X1, z0: 14, z1: 20 }, 0.04, 0.3, 5.7, 6.35, 0.92);
    soups.metal.level(X0 + 0.3, X1 - 0.3, 14.3, 19.7, 6.03, 1, 0.8);
    soups.metal.box(-9, -7, 6.03, 6.9, 16, 18, "b", 0.8);
    c.box(X0, X1, 3.45, 3.9, 12, 13.98, "", 0.95); for (const x of [-15.2, -9.8, -4.4]) soups.frame.box(x, x + 0.18, 0.2, 3.45, 12.2, 12.38, "bt");
    for (let k = 0; k < 7; k++) { const a = X0 + 0.9 + k * 2.25; soups.frame.box(a, a + 2.1, 0.2, 3.3, 13.94, 14, "bs"); panes.push({ f: { ...FREE, th: Math.PI }, u: a + 0.55, y: 0.32, n: 13.91, sx: 0.88, sy: 2.85, c: "#3a464c" }, { f: { ...FREE, th: Math.PI }, u: a + 1.55, y: 0.32, n: 13.91, sx: 0.88, sy: 2.85, c: "#2f393f" }); }
    // granite planters with low shrubs, and benches along the building
    for (const [x, z] of [[-8.4, -18], [-8.4, -8], [-8.4, 2], [-17.6, 6]]) {
      soups.granite.box(x - 1.5, x + 1.5, 0.2, 0.75, z - 0.8, z + 0.8, "bt"); soups.granite.ring({ x0: x - 1.5, x1: x + 1.5, z0: z - 0.8, z1: z + 0.8 }, 0.01, 0.15, 0.75, 0.8, 1.1, false); soups.bark.level(x - 1.35, x + 1.35, z - 0.65, z + 0.65, 0.7, 1, 0.7);
    }
    for (const z of [-13, -3]) for (const x of [-8.1, -18.6]) { soups.granite.box(x - 0.25, x + 0.25, 0.58, 0.7, z - 1.2, z + 1.2, "", 1.25); for (const q of [-0.9, 0.7]) soups.granite.box(x - 0.18, x + 0.18, 0.2, 0.58, z + q, z + q + 0.2, "bt", 0.9); }
  }

  /* ---- trees (street trees where the LiDAR shows them; the court's are placed by eye) and lamps ---- */
  if (trees) {
    const blob = (sub) => new THREE.IcosahedronGeometry(1, sub), crownOf = (parts) => {
      const s = new Soup();
      for (const [x, y_, z, r, sub] of parts) {
        const g = blob(sub).toNonIndexed().getAttribute("position");
        const bump = (v) => { const h = Math.sin(v.x * 7.1 + v.y * 3.3 + x * 9) * Math.sin(v.z * 6.3 - v.y * 4.7 + z * 7); return v.clone().multiplyScalar(r * (1 + 0.24 * h)); };
        for (let i = 0; i < g.count; i += 3) {
          const t = [0, 1, 2].map((j) => bump(V(g.getX(i + j), g.getY(i + j), g.getZ(i + j)))), n = t[1].clone().sub(t[0]).cross(t[2].clone().sub(t[0])).normalize();
          const dir = t[0].clone().add(t[1]).add(t[2]).normalize();
          for (const v of t) { const m = n.clone().lerp(dir, 0.85).normalize(), h = v.y / r; s.p.push(v.x + x, v.y + y_, v.z + z); s.n.push(m.x, m.y, m.z); const q = 0.86 + 0.2 * h + 0.12 * Math.sin(i * 1.7); s.c.push(q, q, q * 0.95); s.t.push(0, 0); }
        }
      }
      return s.geometry(THREE);
    };
    const tree = crownOf([[0, 0.5, 0, 0.2, 1], [0.01, 0.68, 0.01, 0.17, 1], [0, 0.83, 0, 0.12, 1], [0.1, 0.49, 0.06, 0.15, 1], [-0.1, 0.5, 0.05, 0.15, 1], [0.01, 0.52, -0.11, 0.14, 0], [0.08, 0.68, -0.05, 0.12, 0]]);
    const trunk = new Soup(); trunk.drum(0, 0, 0, 0.5, 0.017, 0.011, 6, false);
    const spots = [[2.4, -30.2, 5.4], [10, -30.2, 5.6], [18, -30.2, 5.5], [24, -30.2, 5.8], [30.6, -30.2, 5.2], [38, -30.2, 5.6], [53.8, -17, 6.6], [53.8, -1, 7.6], [53.8, 5, 6.6]];
    const inCourt = court ? [[-8.4, -18, 5], [-8.4, -8, 5.4], [-8.4, 2, 5.1], [-17.6, 6, 4.8]] : [];
    const list = [...spots.map((s) => [...s, SY]), ...inCourt.map((s) => [...s, 0.7])].map(([x, z, h, g]) => ({ u: x, n: z, y: g, sx: h, sy: h, sz: h, turn: vary(0, 6), c: vary(0.88, 1.1) }));
    instances("tree-crowns", tree, mats.leaf, list); instances("tree-trunks", trunk.geometry(THREE), mats.bark, list);
    if (court) { const shrub = []; for (const [x, z] of inCourt) for (let k = 0; k < 5; k++) shrub.push({ u: x - 1.05 + k * 0.52, n: z + vary(-0.25, 0.25), y: 0.62, sx: 0.55, sy: vary(0.5, 0.75), sz: 0.6, turn: vary(0, 6), c: vary(0.8, 1.05) }); instances("shrubs", crownOf([[0, 0.5, 0, 0.65, 1]]), mats.leaf, shrub); }
    for (const [x, z] of spots) { soups.bark.level(x - 0.7, x + 0.7, z - 0.7, z + 0.7, SY + 0.03, 1, 0.6); soups.granite.ring({ x0: x - 0.7, x1: x + 0.7, z0: z - 0.7, z1: z + 0.7 }, 0.1, 0, SY - 0.02, SY + 0.07, 1, false); }
    // the Loop's lamp posts, two globes each
    const post = new Soup(), globe = new Soup();
    post.drum(0, 0, 0, 0.7, 0.2, 0.14, 8); post.drum(0, 0, 0.7, 4.6, 0.08, 0.06, 8, false); post.box(-0.5, 0.5, 4.5, 4.58, -0.04, 0.04, "");
    for (const x of [-0.45, 0.45]) { post.drum(x, 0, 4.5, 4.7, 0.05, 0.1, 6); globe.drum(x, 0, 4.7, 4.95, 0.12, 0.2, 8, false); globe.drum(x, 0, 4.95, 5.25, 0.2, 0.06, 8); }
    const lamps = [[-14, -30.7], [6.2, -30.7], [27.3, -30.7], [44, -30.7]].map(([u, n]) => ({ u, n, y: SY })).concat([-22, -9, 14, 25].map((n) => ({ u: 55.2, n, y: SY, turn: Math.PI / 2 })));
    instances("lamp-posts", post.geometry(THREE), mats.dark, lamps); instances("lamp-globes", globe.geometry(THREE), mats.globe, lamps);
  }

  /* ---- the four flags on Washington St, x from their OSM nodes ---- */
  if (flags) root.add(angledFlags({ THREE, name: "county-admin-flags", length: 2.8, angle: 50, hoist: 1.2, fly: 1.9,
    poles: [["chicago", 23.4], ["us", 27.4], ["cook", 31.9], ["chicago", 37.0]].map(([flag, x]) => ({ at: [x, 8.5, B.z0], n: [0, -1], flag })) }));

  /* ---- put it together: the instanced grid, then one mesh per material ---- */
  instances("tower-columns", column(Y0, YC, true), mats.concrete, cols);
  instances("annex-columns", column(Y0, 38.6, false), mats.concrete, lowCols);
  instances("floor-beams", beam.geometry(THREE), mats.concrete, beams);
  const fin = new Soup(); fin.box(-0.17, 0.17, YC - 0.05, YT, -0.46, 0, "btn"); instances("crown-fins", fin.geometry(THREE), mats.concrete, fins);
  instances("windows", unit.geometry(THREE), mats.pane, panes); instances("crown-panels", unit.geometry(THREE), mats.crown, crown);
  for (const [name, s] of Object.entries(soups)) if (s.p.length) { const m = new THREE.Mesh(s.geometry(THREE), mats[name]); m.name = name; if (name === "lobbyGlass") m.renderOrder = 2; root.add(m); }
  return root;
}
