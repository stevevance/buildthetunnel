/*
 * The Chicago Temple Building (First United Methodist Church), 77 W Washington St, Chicago: Holabird & Roche, 1924, as it
 * stands, with the sidewalks to the Washington and Clark curbs. For Chicago Cityscape's Development Map; not in the film.
 *
 * Coordinates: local metres round CHICAGO_TEMPLE_CENTRE, x east, y up, z south; y = 0 is 180.80 m NAVD88. The origin is the
 * one ../cook-county-admin-69-w-washington/ uses, about 35 m east of this building's middle.
 *   x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070
 *
 * MEASURED (ISGS LiDAR, ../washington-county-temple/refs/measurements.json, and read again for the crown): walls x -45.5..-20.2,
 *   z -27.1..29.2; south roof 82.5; middle block 90.2; east block 91; light court floor 18.2; spire centre (-34.6, -16.5), its
 *   narrowing (it would close at 168.5) and the ring of pinnacles' places and tops; curbs x -49.5 and z -31.7.
 * PUBLISHED: 173 m to the top of the cross.
 * COUNTED on photos: 8 window columns on Washington, 19 on Clark, 3 rows above the upper belt course and 16 between the belts.
 * CALCULATED: floors 3.66 m, belts at 12.25 and 70.85. SCALED from photos: window sizes, the crown's stages, the portal.
 * ASSUMED: street level on Clark south of the portal, the light court's walls, colors, wear. The full list is in the .md.
 * Sources: chicago-temple.md. 58,969 triangles, 25 materials, about 2,820 instances.
 */
export const CHICAGO_TEMPLE_CENTRE = [-87.6302, 41.88286];
export const CHICAGO_TEMPLE_BBOX = [-87.63081, 41.88258, -87.63043, 41.88316];   // west, south, east, north

// The building's outline in OpenStreetMap (way 137060374), about 1.4 m west and 1 m north of the walls drawn here
const OSM_RING = [[-87.6307704, 41.8831096], [-87.6304648, 41.8831117], [-87.6304604, 41.8827473], [-87.6304588, 41.8826087], [-87.6307644, 41.8826067], [-87.6307704, 41.8831096]];

const B = { x0: -45.5, x1: -20.2, z0: -27.1, z1: 29.2 }, G = { x0: -49.5, x1: -20.2, z0: -31.7, z1: 29.3 };
const LC = { x0: -28, z0: -6.8, z1: 12.8, y: 18.2 };            // the light court, open to the east
const EB = { x0: -26.4, z0: -20.5, z1: -6.8, y: 91 };           // the tall block on the east wall
const C = [-34.6, -16.5];                                       // the spire's axis
const FL = 3.66, ROW0 = 80, WH = 2.15, BELT1 = 12.25, BELT2 = 70.85, ROOF = 82.5, PAR = 84.4;
const SY = 0.1;                                                 // sidewalk

const shift = (origin) => {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(CHICAGO_TEMPLE_CENTRE[0] - origin[0]) * k, (origin[1] - CHICAGO_TEMPLE_CENTRE[1]) * 111070];
};
// The ground this model draws, one ring of [x, z]: Clark's curb to the county building's court, Washington's curb to the south wall
export function chicagoTempleSite(origin = CHICAGO_TEMPLE_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[G.x0, G.z0], [G.x1, G.z0], [G.x1, G.z1], [G.x0, G.z1]].map(([x, z]) => [x + ox, z + oz]);
}
// The outline the map's own building is hidden by (`replaces`): way 137060374 only, flat rings [x, z, x, z, ...]
export function chicagoTempleBuildingFootprints(origin = CHICAGO_TEMPLE_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [OSM_RING.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * 111070])];
}

// Seeded random numbers, so every build is the same
const seeded = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// A wall as a frame: origin, u along it (left to right seen from outside), n outward
const frame = (o, n) => ({ o, n, u: [n[1], -n[0]], th: Math.atan2(n[0], n[1]) });
const at = (f, u, y, n) => [f.o[0] + f.u[0] * u + f.n[0] * n, y, f.o[1] + f.u[1] * u + f.n[1] * n];

/*
 * A pointed arch's outline from the left spring to the right, as [u, height above the spring]: two circular arcs, `m`
 * straight pieces each, half as wide as `a` and `h` high.
 */
const pointed = (a, h, m = 8) => {
  const R = (a * a + h * h) / (2 * a), end = Math.atan2(h, R - a), L = [];
  for (let i = 0; i <= m; i++) { const t = end * i / m; L.push([R - a - R * Math.cos(t), R * Math.sin(t)]); }
  L[m] = [0, h];
  return [...L, ...L.slice(0, m).reverse().map(([u, y]) => [-u, y])];
};

// A growing mesh: quads and triangles with a shade (vertex color) per corner, and texture coordinates in metres
class Soup {
  constructor() { this.p = []; this.n = []; this.c = []; this.t = []; }
  poly(V, nn, s = 1, uv = null) {
    const S = s.rgb ? V.map(() => s.rgb) : Array.isArray(s) ? s : V.map(() => s), [a, b, c] = V;     // s: one shade, one per corner, or { rgb }
    const e = [0, 1, 2].map((i) => b[i] - a[i]), f = [0, 1, 2].map((i) => c[i] - a[i]);
    const x = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const ok = x[0] * nn[0] + x[1] * nn[1] + x[2] * nn[2] >= 0;
    for (let k = 1; k < V.length - 1; k++) for (const i of ok ? [0, k, k + 1] : [0, k + 1, k]) {
      const q = S[i]; this.p.push(...V[i]); this.n.push(...nn); this.t.push(...(uv ? uv[i] : [0, 0]));
      if (Array.isArray(q)) this.c.push(...q); else this.c.push(q, q, q);
    }
  }
  // A flat face whose normal is worked out, turned to look the same way as `hint`
  face(V, hint, s = 1, uv = null) {
    const [a, b, c] = V, e = [0, 1, 2].map((i) => b[i] - a[i]), f = [0, 1, 2].map((i) => c[i] - a[i]);
    let x = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    const l = Math.hypot(...x) || 1, q = x[0] * hint[0] + x[1] * hint[1] + x[2] * hint[2] < 0 ? -1 : 1;
    this.poly(V, x.map((v) => q * v / l), s, uv || V.map((p) => [(p[0] + p[2]) / 8, p[1] / 8]));
  }
  // Part of a wall: u0..u1, y0..y1 at depth n. Shades go bottom left, bottom right, top right, top left
  wall(f, u0, u1, y0, y1, n, s = 1, T = 8) {
    if (u1 - u0 < 1e-4 || y1 - y0 < 1e-4) return;
    this.poly([at(f, u0, y0, n), at(f, u1, y0, n), at(f, u1, y1, n), at(f, u0, y1, n)], [f.n[0], 0, f.n[1]], s, [[u0 / T, y0 / T], [u1 / T, y0 / T], [u1 / T, y1 / T], [u0 / T, y1 / T]]);
  }
  level(x0, x1, z0, z1, y, up = 1, s = 1, T = 8) {
    const c = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    this.poly(c.map(([x, z]) => [x, y, z]), [0, up, 0], s, c.map(([x, z]) => [x / T, z / T]));
  }
  // A box on a wall from depth n0 to n1: front, ends and top; ask for the underside (b) and back (k), or skip any of f l r t
  fbox(f, u0, u1, y0, y1, n0, n1, o = {}) {
    const { add = "b", skip = "", s = 1 } = o, q = (u, y, n) => at(f, u, y, n), k = 0.86;
    const lo = Array.isArray(s) ? s[0] : s, hi = Array.isArray(s) ? s[1] : s, sh = [lo, lo, hi, hi], sd = sh.map((v) => v * 0.97);
    const U = [f.u[0], 0, f.u[1]], M = [-f.u[0], 0, -f.u[1]], uv = [[n0 / 8, y0 / 8], [n1 / 8, y0 / 8], [n1 / 8, y1 / 8], [n0 / 8, y1 / 8]];
    if (!skip.includes("f")) this.wall(f, u0, u1, y0, y1, n1, sh);
    if (!skip.includes("l")) this.poly([q(u0, y0, n0), q(u0, y0, n1), q(u0, y1, n1), q(u0, y1, n0)], M, sd, uv);
    if (!skip.includes("r")) this.poly([q(u1, y0, n0), q(u1, y0, n1), q(u1, y1, n1), q(u1, y1, n0)], U, sd, uv);
    if (!skip.includes("t")) this.poly([q(u0, y1, n0), q(u1, y1, n0), q(u1, y1, n1), q(u0, y1, n1)], [0, 1, 0], hi);
    if (add.includes("b")) this.poly([q(u0, y0, n0), q(u1, y0, n0), q(u1, y0, n1), q(u0, y0, n1)], [0, -1, 0], lo * k);
    if (add.includes("k")) this.poly([q(u0, y0, n0), q(u1, y0, n0), q(u1, y1, n0), q(u0, y1, n0)], [-f.n[0], 0, -f.n[1]], sh);
  }
  // A pitched cap with its ridge running outward: two slopes and the front triangle (and the back one)
  gable(f, u0, u1, y0, h, n0, n1, s = 1, back = true) {
    const m = (u0 + u1) / 2, q = (u, y, n) => at(f, u, y, n);
    this.face([q(u0, y0, n0), q(u0, y0, n1), q(m, y0 + h, n1), q(m, y0 + h, n0)], [-f.u[0], 1, -f.u[1]], s * 0.97);
    this.face([q(u1, y0, n0), q(u1, y0, n1), q(m, y0 + h, n1), q(m, y0 + h, n0)], [f.u[0], 1, f.u[1]], s * 0.97);
    this.face([q(u0, y0, n1), q(u1, y0, n1), q(m, y0 + h, n1)], [f.n[0], 0, f.n[1]], s);
    if (back) this.face([q(u0, y0, n0), q(u1, y0, n0), q(m, y0 + h, n0)], [-f.n[0], 0, -f.n[1]], s);
  }
  // A moulding that follows a pointed arch (and its legs down to `leg`), `bw` wide and standing out from n0 to n1
  band(f, c, a, ys, h, bw, n0, n1, leg = null, s = 1, m = 8) {
    const I = pointed(a, h, m), O = pointed(a + bw, h + bw * 1.25, m);
    if (leg !== null) { const d = leg - ys; I.unshift([-a, d]); I.push([a, d]); O.unshift([-a - bw, d]); O.push([a + bw, d]); }
    const q = ([u, y], n) => at(f, c + u, ys + y, n), N = [f.n[0], 0, f.n[1]];
    for (let i = 0; i < I.length - 1; i++) {
      const mid = [(O[i][0] + O[i + 1][0]) / 2, Math.max(0.05, (O[i][1] + O[i + 1][1]) / 2)], out = [f.u[0] * mid[0], mid[1], f.u[1] * mid[0]];
      this.poly([q(I[i], n1), q(I[i + 1], n1), q(O[i + 1], n1), q(O[i], n1)], N, s);
      this.face([q(O[i], n0), q(O[i + 1], n0), q(O[i + 1], n1), q(O[i], n1)], out, s);
      this.face([q(I[i], n0), q(I[i + 1], n0), q(I[i + 1], n1), q(I[i], n1)], out.map((v) => -v), s * 0.8);
    }
  }
  // A wall with pointed openings cut through it. Each: centre c, half-width a, sill y, spring ys, arch height h, depth d
  arched(f, u0, u1, y0, y1, n, ops, s = 1, m = 8) {
    const S = Array.isArray(s) ? s : [s, s], sh = (y) => S[0] + (S[1] - S[0]) * (y - y0) / (y1 - y0), N = [f.n[0], 0, f.n[1]];
    const q = (u, y, d = n) => at(f, u, y, d), uv = (P) => P.map(([u, y]) => [u / 8, y / 8]);
    const part = (P) => this.poly(P.map(([u, y]) => q(u, y)), N, P.map((p) => sh(p[1])), uv(P));
    let u = u0;
    for (const o of ops) {
      const A = pointed(o.a, o.h, m).map(([x, y]) => [o.c + x, o.ys + y]);
      part([[u, y0], [o.c - o.a, y0], [o.c - o.a, y1], [u, y1]]); u = o.c + o.a;
      if (o.y > y0) part([[o.c - o.a, y0], [o.c + o.a, y0], [o.c + o.a, o.y], [o.c - o.a, o.y]]);
      for (let i = 0; i < A.length - 1; i++) part([A[i], A[i + 1], [A[i + 1][0], y1], [A[i][0], y1]]);
      const E = [[o.c - o.a, o.y], ...A, [o.c + o.a, o.y]], r = 0.62;
      for (let i = 0; i < E.length; i++) {
        const p = E[i], t = E[(i + 1) % E.length], mu = (p[0] + t[0]) / 2 - o.c, my = i === E.length - 1 ? 1 : i === 0 || i === E.length - 2 ? 0 : -1;
        this.face([q(p[0], p[1]), q(t[0], t[1]), q(t[0], t[1], n - o.d), q(p[0], p[1], n - o.d)], [-f.u[0] * mu, my * 0.8, -f.u[1] * mu], sh(p[1]) * r);
      }
    }
    part([[u, y0], [u1, y0], [u1, y1], [u, y1]]);
  }
  // A pointed pane filling such an opening
  pane(f, o, n, s = 1, m = 8) {
    const A = [[-o.a, o.y - o.ys], ...pointed(o.a, o.h, m), [o.a, o.y - o.ys]];
    this.poly(A.map(([u, y]) => at(f, o.c + u, o.ys + y, n)), [f.n[0], 0, f.n[1]], s);
  }
  // A flat disc on a wall
  disc(f, c, y, r, n, s = 1, seg = 12) { this.poly(Array.from({ length: seg }, (_, i) => at(f, c + r * Math.cos(i * 2 * Math.PI / seg), y + r * Math.sin(i * 2 * Math.PI / seg), n)), [f.n[0], 0, f.n[1]], s); }
  // A raised ring on a wall
  hoop(f, c, y, r0, r1, n0, n1, s = 1, seg = 16) {
    const q = (r, i, n) => at(f, c + r * Math.cos(i * 2 * Math.PI / seg), y + r * Math.sin(i * 2 * Math.PI / seg), n);
    for (let i = 0; i < seg; i++) {
      const t = (i + 0.5) * 2 * Math.PI / seg, o = [f.u[0] * Math.cos(t), Math.sin(t), f.u[1] * Math.cos(t)];
      this.poly([q(r0, i, n1), q(r0, i + 1, n1), q(r1, i + 1, n1), q(r1, i, n1)], [f.n[0], 0, f.n[1]], s);
      this.face([q(r1, i, n0), q(r1, i + 1, n0), q(r1, i + 1, n1), q(r1, i, n1)], o, s);
      this.face([q(r0, i, n0), q(r0, i + 1, n0), q(r0, i + 1, n1), q(r0, i, n1)], o.map((v) => -v), s * 0.8);
    }
  }
  // A post, drum or cone round a vertical axis
  drum(cx, cz, y0, y1, r0, r1, seg, s = 1, cap = true, off = 0) {
    const v = (i, r, y) => [cx + Math.cos(off + i * 2 * Math.PI / seg) * r, y, cz + Math.sin(off + i * 2 * Math.PI / seg) * r];
    for (let i = 0; i < seg; i++) { const t = off + (i + 0.5) * 2 * Math.PI / seg; this.face([v(i, r0, y0), v(i + 1, r0, y0), v(i + 1, r1, y1), v(i, r1, y1)], [Math.cos(t), 0.01, Math.sin(t)], s); }
    if (cap && r1 > 0.01) this.poly(Array.from({ length: seg }, (_, i) => v(i, r1, y1)), [0, 1, 0], Array.isArray(s) ? s[2] : s);
  }
  geometry(THREE) {
    const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute("position", f(this.p, 3)); g.setAttribute("normal", f(this.n, 3)); g.setAttribute("color", f(this.c, 3)); g.setAttribute("uv", f(this.t, 2));
    return g;
  }
}

export function buildChicagoTemple({ THREE, origin = CHICAGO_TEMPLE_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "chicago-temple";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const rnd = seeded(771924), vary = (a, b) => a + (b - a) * rnd();

  /* ---- textures: ashlar courses, faint on the street faces and patchy on the east wall ---- */
  const ashlar = (tile, course, len, lo, hi, streaks) => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 1024; const g = cv.getContext("2d"), px = 1024 / tile;
    const rows = Math.round(tile / course), H = 1024 / rows;
    for (let r = 0; r < rows; r++) {
      const n = Math.round(tile / len), W = 1024 / n, off = (r % 2) * W / 2; let run = vary(lo, hi);
      for (let i = 0; i <= n; i++) {
        if (rnd() < 0.55) run = vary(lo, hi);
        const v = Math.round(run * 255); g.fillStyle = `rgb(${v},${Math.round(v * vary(0.975, 0.995))},${Math.round(v * vary(0.95, 0.99))})`;
        const x = i * W - off; g.fillRect(x, r * H, W + 1, H + 1);
        g.fillStyle = "rgba(70,60,50,0.28)"; g.fillRect(x, r * H, Math.max(1, 0.018 * px), H);
      }
      g.fillStyle = "rgba(70,60,50,0.3)"; g.fillRect(0, r * H, 1024, Math.max(1, 0.02 * px));
    }
    for (let i = 0; i < streaks; i++) { g.fillStyle = `rgba(74,66,58,${vary(0.02, 0.07)})`; g.fillRect(rnd() * 1024, 0, vary(3, 16), 1024); }
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const faint = ashlar(8, 0.8, 1.33, 0.9, 1, 26), patchy = ashlar(24, 0.75, 1.6, 0.8, 1, 30), flags = ashlar(9, 1.5, 1.5, 0.94, 1, 0);

  /* ---- materials: all matte ---- */
  const mats = {}, soups = {};
  const mat = (name, color, o = {}) => { mats[name] = new THREE.MeshStandardMaterial({ name, color, roughness: 0.92, metalness: 0, vertexColors: true, ...o }); soups[name] = new Soup(); };
  mat("stone", 0xd6cdc0, { map: faint }); mat("patch", 0xd8c9b4, { map: patchy }); mat("trim", 0xd9d0c2);
  mat("brick", 0x6a574c, { map: faint }); mat("courtBrick", 0xa3927c, { map: faint });
  mat("frame", 0xefeadd); mat("pane", 0xffffff, { roughness: 0.6 }); mat("blind", 0xd9d3c2);
  mat("glass", 0x3b4a55, { roughness: 0.6 }); mat("lead", 0xa9a497); mat("spire", 0xf0ead6); mat("gold", 0xd9a92f, { roughness: 0.5, metalness: 0.2 });
  mat("copper", 0x6fa39b); mat("glow", 0xffe2ab, { emissive: 0xffcf85, emissiveIntensity: 0.7 }); mat("jewel", 0xffffff, { emissive: 0x2a2018, emissiveIntensity: 0.6 });
  mat("bronze", 0x4d3b27); mat("shop", 0x27313a, { roughness: 0.6 }); mat("dark", 0x2c2926);
  mat("roof", 0x4a4744); mat("deck", 0xa8a297); mat("panel", 0xc9d0d3); mat("metal", 0x9fa3a3);
  mat("sidewalk", 0xb4afa5, { map: flags }); mat("curb", 0xc6c1b6); mat("iron", 0x23282a);
  const { stone, patch, trim, brick, courtBrick, glass, lead, spire, gold, bronze, shop, dark, roof, deck, panel, metal, jewel, sidewalk, curb } = soups;

  /* ---- repeated parts ---- */
  const units = {}, unit = (name, m, draw) => { const s = new Soup(); draw(s); units[name] = { geo: s.geometry(THREE), m, list: [] }; };
  const O = frame([0, 0], [0, 1]);
  // A small knob: an eight-faced stone, for crockets, finials and carved bosses
  const knob = (s, x, y, z, r, h, q = 1) => { const E = [[r, 0], [0, r], [-r, 0], [0, -r]]; for (let i = 0; i < 4; i++) { const a = E[i], b = E[(i + 1) % 4], m = [a[0] + b[0], 0, a[1] + b[1]]; for (const d of [1, -1]) s.face([[x + a[0], y, z + a[1]], [x + b[0], y, z + b[1]], [x, y + d * h, z]], [m[0], d * r, m[2]], q); } };
  // A crocket on a pinnacle's edge: only the four faces that show, closed against the stone behind
  const crocket = (s, x, y, z, f, r) => { const a = [x + (f.n[0] - f.u[0]) * r * 0.7, y, z + (f.n[1] - f.u[1]) * r * 0.7], b = [x + (f.n[0] + f.u[0]) * r, y + 0.01, z + (f.n[1] + f.u[1]) * r], c = [x - (f.n[0] - f.u[0]) * r * 0.7, y, z - (f.n[1] - f.u[1]) * r * 0.7]; for (const d of [1, -1]) { const t = [x, y + d * 0.04, z]; s.face([a, b, t], [f.n[0], d, f.n[1]], 0.9); s.face([b, c, t], [f.u[0], d, f.u[1]], 0.9); } };
  unit("knob", "trim", (s) => knob(s, 0, 0, 0, 0.5, 0.5, 0.95)); unit("bead", "spire", (s) => knob(s, 0, 0, 0, 0.5, 0.5));
  // A pinnacle's top, 1 wide and 1 high: four gablets round a crocketed spirelet with a finial
  unit("spirelet", "trim", (s) => {
    s.fbox(O, -0.56, 0.56, -0.02, 0.03, -0.56, 0.56, { add: "bk", s: 0.72 });
    for (let k = 0; k < 4; k++) {
      const t = k * Math.PI / 2, f = frame([0, 0], [Math.round(Math.sin(t)), Math.round(Math.cos(t))]);
      s.gable(f, -0.44, 0.44, 0.03, 0.25, 0, 0.5, 0.9, false);
      s.face([at(f, -0.36, 0.03, 0.36), at(f, 0.36, 0.03, 0.36), [0, 0.93, 0]], [f.n[0], 0.3, f.n[1]], [0.78, 0.78, 1]);
      for (const y of [0.32, 0.5, 0.68]) { const r = 0.36 * (1 - (y - 0.03) / 0.9) + 0.03, x = (f.n[0] + f.u[0]) * r, z = (f.n[1] + f.u[1]) * r; crocket(s, x, y, z, f, 0.12 - y * 0.06); }
    }
    knob(s, 0, 0.93, 0, 0.13, 0.045); knob(s, 0, 0.98, 0, 0.055, 0.04);
  });
  // A pinnacle's shaft, 1 wide and 1 high: four faces, each with a sunk pointed panel shown by its darker field, and corner posts
  unit("shaft", "trim", (s) => {
    for (let k = 0; k < 4; k++) {
      const t = k * Math.PI / 2, f = frame([0, 0], [Math.round(Math.sin(t)), Math.round(Math.cos(t))]);
      s.wall(f, -0.44, 0.44, 0, 1, 0.42, [0.55, 0.55, 0.78, 0.78]);
      s.fbox(f, -0.5, -0.3, 0, 1, 0.3, 0.5, { add: "", skip: "lt", s: [0.8, 1] }); s.fbox(f, 0.3, 0.5, 0, 1, 0.3, 0.5, { add: "", skip: "rt", s: [0.8, 1] });
      s.fbox(f, -0.3, 0.3, 0.9, 1, 0.42, 0.5, { skip: "lr", s: 0.97 });
    }
    s.poly([[-0.5, 1, -0.5], [0.5, 1, -0.5], [0.5, 1, 0.5], [-0.5, 1, 0.5]], [0, 1, 0], 0.8);
  });
  unit("baluster", "trim", (s) => s.fbox(O, -0.5, 0.5, 0, 1, -0.5, 0.5, { add: "k", skip: "t", s: [0.8, 0.98] }));
  // A window, 1 x 1: pale frame and meeting rail; its glass; and a blind some have
  unit("sash", "frame", (s) => { s.wall(O, -0.5, 0.5, 0, 1, 0); });
  unit("light", "pane", (s) => { s.wall(O, -0.41, 0.41, 0.05, 0.475, 0.02, 0.9); s.wall(O, -0.41, 0.41, 0.525, 0.95, 0.02, 1.1); }); unit("shade", "blind", (s) => s.wall(O, -0.41, 0.41, 0, 1, 0.045));
  unit("sill", "trim", (s) => s.fbox(O, -0.5, 0.5, 0, 1, 0, 1, { s: 1.02, add: "", skip: "lr" }));
  // A blue-green lantern on its bracket, about 1.3 m high, facing +z
  unit("lantern", "copper", (s) => { s.drum(0, 0.45, 0.28, 0.36, 0.2, 0.24, 8); s.drum(0, 0.45, 0, 0.28, 0.02, 0.2, 8); s.drum(0, 0.45, 0.92, 1.0, 0.27, 0.25, 8); s.drum(0, 0.45, 1.0, 1.3, 0.22, 0.02, 8); s.fbox(O, -0.04, 0.04, 1.02, 1.1, -0.01, 0.45); for (let i = 0; i < 8; i += 2) { const t = i * Math.PI / 4; s.drum(Math.cos(t) * 0.22, 0.45 + Math.sin(t) * 0.22, 0.36, 0.92, 0.022, 0.022, 3, 1, false); } });
  unit("flame", "glow", (s) => s.drum(0, 0.45, 0.36, 0.92, 0.17, 0.2, 8));
  unit("lamp", "iron", (s) => { s.drum(0, 0, 0, 0.9, 0.24, 0.14, 8); s.drum(0, 0, 0.9, 4.6, 0.085, 0.06, 6); s.fbox(O, -0.6, 0.6, 4.45, 4.55, -0.05, 0.05, { add: "bk" }); });
  unit("globe", "frame", (s) => { s.drum(0, 0, 0, 0.3, 0.12, 0.22, 8, 1, false); s.drum(0, 0, 0.3, 0.62, 0.22, 0.05, 8); });
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), V = (a, b, c) => new THREE.Vector3(a, b, c);
  const put = (name, p, sc, th = 0, col = null) => units[name].list.push([M.clone().compose(V(...p), Q.setFromAxisAngle(UP, th).clone(), V(...sc)), col]);
  const grey = (v, b = 1) => new THREE.Color(v, v * 0.99, v * b * 0.97);
  // A pinnacle standing at (x, z): shaft from y0 to y1, `w` wide, then its spirelet up to `top`
  const pinnacle = (x, z, y0, y1, top, w, th = 0) => { const c = grey(vary(0.82, 1.0)); put("shaft", [x, y0, z], [w, y1 - y0, w], th, c); put("spirelet", [x, y1, z], [w * 1.06, top - y1, w * 1.06], th, c); };

  // One window in a wall at depth n: its glass a dark blue-grey that varies, some with blinds, a few lit
  const windowAt = (f, u, y, w, h, n) => {
    const p = at(f, u, y, n), r = rnd(), v = vary(0.05, 0.16);
    put("light", at(f, u, y, n), [w, h, 1], f.th, r < 0.05 ? new THREE.Color(0.62, 0.5, 0.3) : new THREE.Color(v * 0.86, v * 1.03, v * 1.2));
    put("sash", p, [w, h, 1], f.th, grey(vary(0.9, 1)));
    if (rnd() < 0.36) { const b = vary(0.18, 0.6); put("shade", at(f, u, y + h * (0.95 - b), n), [w, h * b, 1], f.th, grey(vary(0.75, 1), 0.95)); }
  };
  // A wall with rows of set-back windows. cols: [centre u, width, first row, last row]; `rowY(k)` is a row's middle
  const rowY = (k) => ROW0 - k * FL;
  const facade = (s, f, u0, u1, y0, y1, cols, o = {}) => {
    const { wh = WH, d = 0.34, sill = true, T = 8, ry = rowY } = o; let u = u0;
    for (const [c, w, k0, k1] of cols) {
      s.wall(f, u, c - w / 2, y0, y1, 0, vary(0.96, 1), T); u = c + w / 2;
      let y = y1;
      for (let k = k0; k <= k1; k++) {
        const b = ry(k) - wh / 2, t = b + wh, a = c - w / 2, e = c + w / 2, g = vary(0.94, 1.0);
        s.wall(f, a, e, t, y, 0, [g * 0.93, g * 0.93, g, g], T); y = b;                // a faint streak under each sill
        s.poly([at(f, a, b, 0), at(f, a, t, 0), at(f, a, t, -d), at(f, a, b, -d)], [f.u[0], 0, f.u[1]], 0.72);
        s.poly([at(f, e, b, 0), at(f, e, t, 0), at(f, e, t, -d), at(f, e, b, -d)], [-f.u[0], 0, -f.u[1]], 0.72);
        s.poly([at(f, a, t, 0), at(f, e, t, 0), at(f, e, t, -d), at(f, a, t, -d)], [0, -1, 0], 0.55);
        windowAt(f, c, b, w, wh, -d + 0.05);
        s.poly([at(f, a, b, 0), at(f, e, b, 0), at(f, e, b, -d), at(f, a, b, -d)], [0, 1, 0], 0.9);
        if (sill) put("sill", at(f, c, b - 0.16, -0.02), [w + 0.24, 0.15, 0.14], f.th, grey(vary(0.86, 1)));
      }
      s.wall(f, c - w / 2, c + w / 2, y0, y, 0, vary(0.94, 1), T);
    }
    s.wall(f, u, u1, y0, y1, 0, vary(0.96, 1), T);
  };
    // Three slim colonnettes with little capitals, up the wall between two heights
  const ribs = (f, c, y0, y1, n = 3, gap = 0.2) => { for (let i = 0; i < n; i++) { const u = c + (i - (n - 1) / 2) * gap; trim.fbox(f, u - 0.05, u + 0.05, y0, y1, 0, 0.13, { add: "", skip: "t", s: [0.9, 0.96] }); } trim.fbox(f, c - n * gap / 2 - 0.02, c + n * gap / 2 + 0.02, y1 - 0.42, y1 - 0.08, 0, 0.21, { skip: "t", s: 0.9 }); };
  // A moulded course: a deep upper lip over a smaller one, dark where rain leaves dirt under it
  const course = (f, u0, u1, y, out = 0.42, h = 0.42) => { trim.fbox(f, u0, u1, y, y + h * 0.55, 0, out, { s: 0.95 }); trim.fbox(f, u0, u1, y - h * 0.5, y, 0, out * 0.55, { s: 0.72 }); };

  /* ---- the shaft ---- */
  const N = frame([B.x1, B.z0], [0, -1]), W = frame([B.x0, B.z0], [-1, 0]), S = frame([B.x0, B.z1], [0, 1]), E = frame([B.x1, B.z1], [1, 0]);
  const LN = B.x1 - B.x0, LW = B.z1 - B.z0, un = (x) => B.x1 - x, uw = (z) => z - B.z0, ue = (z) => B.z1 - z;
  const nPiers = [un(C[0] + 6.1), un(C[0] - 6.1)], wPiers = [uw(C[1] - 6.1), uw(C[1] + 6.1)], nMid = un(C[0]), wMid = uw(C[1]);
  const three = (m) => [m - 2.6, m, m + 2.6].map((u) => [u, 1.55, 0, 18]);
  const TEN = [0, 1, 2, 3, 4].flatMap((k) => [26.2 + k * 5.55, 28.8 + k * 5.55]);
  const nCols = [[2.0, 1.0, 0, 18], [4.2, 1.0, 0, 18], [nPiers[0], 1.35, 1, 18], ...three(nMid), [nPiers[1], 1.35, 1, 18], [un(-44.1), 1.0, 0, 18]];
  const wCols = [[1.4, 1.0, 0, 18], [wPiers[0], 1.35, 1, 18], ...three(wMid), [wPiers[1], 1.35, 1, 18], [20.6, 1.0, 0, 18], [22.8, 1.0, 0, 18], ...TEN.map((u) => [u, 1.5, 0, 18]), [54.6, 1.0, 0, 18]];
  // The portal's gable reaches past the lower belt, so that belt stops either side of it
  const PZ = uw(-5.4), PORT = [PZ - 3.7, PZ + 3.7];
  facade(stone, N, 0, LN, BELT1, ROOF, nCols); facade(stone, W, 0, LW, BELT1, ROOF, wCols);
  for (const [a, b] of [[BELT1 + 0.35, BELT2 - 0.25], [BELT2 + 0.25, ROOF + 0.4]]) {
    for (const u of [3.1, 0.75, 5.6, nMid - 1.3, nMid + 1.3, nMid - 4.0, nMid + 4.0, un(-42.7), LN - 0.35]) ribs(N, u, a, b, u === 3.1 ? 3 : 3, 0.17);
    for (const u of [0.35, 2.75, wMid - 1.3, wMid + 1.3, wMid - 4.0, wMid + 4.0, 21.7, 19.1, 24.6, ...[0, 1, 2, 3, 4].map((k) => 27.5 + k * 5.55), ...[0, 1, 2, 3].map((k) => 30.28 + k * 5.55), 53.1, LW - 0.4]) ribs(W, u, u > PORT[0] && u < PORT[1] && a < 20 ? 17.2 : a, b, 3, 0.17);
  }
  course(N, -0.42, LN + 0.42, BELT2); course(N, -0.4, LN + 0.4, BELT1); course(W, 0, LW + 0.1, BELT2); course(W, 0, PORT[0], BELT1, 0.4); course(W, PORT[1], LW + 0.1, BELT1, 0.4);
  // The top row's arches: hood, shaded field, round boss, and a finial on each point
  const hood = (f, u, a = 1.0) => { trim.band(f, u, a, 81.25, 1.2, 0.2, 0, 0.2, 80.2, 0.96, 6); dark.disc(f, u, 81.75, 0.3, 0.03, 2.2, 10); trim.disc(f, u, 81.75, 0.2, 0.06, 1); put("knob", at(f, u, 82.85, 0.16), [0.42, 0.6, 0.42], f.th); };
  for (const c of three(nMid)) hood(N, c[0]); for (const c of three(wMid)) hood(W, c[0]); for (const u of TEN) hood(W, u, 1.02);
  for (const u of [2.0, 4.2, un(-44.1)]) trim.band(N, u, 0.62, 81.2, 0.7, 0.13, 0, 0.13, null, 0.95, 5); for (const u of [1.4, 20.6, 22.8, 54.6]) trim.band(W, u, 0.62, 81.2, 0.7, 0.13, 0, 0.13, null, 0.95, 5);
  // Canopied niches on the four piers, in the top row's place
  for (const [f, u] of [...nPiers.map((u) => [N, u]), ...wPiers.map((u) => [W, u])]) {
    glass.wall(f, u - 0.28, u + 0.28, 78.7, 80.7, 0.03, 0.5); trim.fbox(f, u - 0.42, u - 0.28, 78.5, 80.8, 0, 0.3, { s: 0.85 }); trim.fbox(f, u + 0.28, u + 0.42, 78.5, 80.8, 0, 0.3, { s: 0.85 });
    trim.fbox(f, u - 0.5, u + 0.5, 78.1, 78.5, 0, 0.5, { s: 0.85 }); put("knob", at(f, u, 77.95, 0.2), [0.6, 0.9, 0.5], f.th, grey(0.85)); put("spirelet", at(f, u, 80.8, 0.2), [0.9, 2.3, 0.7], f.th, grey(0.92));
  }
  // Parapet: a wall 0.45 m thick on the outer edge, with a moulded foot and a row of bosses
  const parapet = (f, u0, u1, top = PAR, back = 0.45, s = stone) => { s.fbox(f, u0, u1, ROOF, top, -back, 0, { add: "k", s: [0.85, 0.97] }); trim.fbox(f, u0, u1, ROOF + 0.45, ROOF + 0.8, 0, 0.3, { s: 0.88 }); trim.fbox(f, u0 === 0.45 ? 0.52 : u0, u1 === LN - 0.45 ? LN - 0.52 : u1, top - 0.02, top + 0.16, -back - 0.06, 0.12, { add: "bk", s: 0.98 }); const n = Math.max(1, Math.round((u1 - u0) / 1.3)); for (let i = 0; i < n; i++) put("knob", at(f, u0 + (i + 0.5) * (u1 - u0) / n, top - 0.55, 0.03), [0.42, 0.55, 0.3], f.th, grey(vary(0.75, 0.95))); };
  parapet(N, 0.45, nPiers[0] - 1.8); parapet(N, nPiers[1] + 1.8, LN); parapet(W, 0.45, wPiers[0] - 1.8); parapet(W, wPiers[1] + 1.8, LW);
  // The open arcades over the middle three bays, dark behind, topped by crockets
  for (const [f, m] of [[N, nMid], [W, wMid]]) {
    const a = m - 4.35, b = m + 4.35, ops = [-3.35, -2.25, -0.55, 0.55, 2.25, 3.35].map((d) => ({ c: m + d, a: 0.42, y: 85.1, ys: 86.4, h: 0.62, d: 0.4 }));
    trim.fbox(f, a, b, ROOF + 0.45, ROOF + 0.9, 0, 0.34, { s: 0.86 });
    stone.arched(f, a, b, ROOF, 88.0, 0, ops, [0.82, 0.95], 5); for (const o of ops) dark.pane(f, o, -0.39, 1, 5);
    stone.fbox(f, a, b, ROOF, 88.0, -0.7, -0.4, { add: "k", skip: "ft", s: [0.7, 0.85] }); trim.fbox(f, a, b, 88.0, 88.3, -0.8, 0.2, { add: "bk", s: 0.95 });
    for (const d of [-1.4, 1.4]) trim.fbox(f, m + d - 0.14, m + d + 0.14, ROOF + 0.9, 88.0, 0, 0.24, { s: 0.9 });
    for (let i = 0; i < 9; i++) put("knob", at(f, a + 0.5 + i * 0.96, 88.55, -0.3), [0.4, 0.75, 0.4], f.th, grey(vary(0.7, 0.95)));
  }

  /* ---- the crown ---- */
  // Twin pinnacles on each of the four street piers, stepping up toward the spire
  for (const [f, us, m] of [[N, nPiers, nMid], [W, wPiers, wMid]]) for (const u of us) {
    const q = Math.sign(m - u);
    stone.fbox(f, u - 1.8, u + 1.8, ROOF, 86.4, -1.5, 0.1, { add: "bk", s: [0.8, 0.95] });
    for (const [d, n, y1, top, w] of [[q * 1.05, -0.45, 90.6, 95.2, 1.25], [-q * 1.05, -0.45, 88.6, 92.6, 1.2], [q * 0.05, 0.02, 86.6, 90.0, 0.8], [0, -1.5, 91.6, 96.6, 1.15]]) { const p = at(f, u + d, 0, n); pinnacle(p[0], p[2], 83.6, y1, top, w, f.th); }
  }
  // The second ring, in pairs about the diagonals, where the LiDAR has them, each tied back to the tower by a raking wall
  const ringTwo = [[-6.0, -8.1, 101], [6.0, -8.7, 100.4], [-8.4, -5.5, 103], [8.9, -5.5, 101], [-8.5, 6.0, 100], [9.2, 6.0, 101], [-6.4, 9.6, 95.6], [5.6, 9.6, 95.4]];
  for (const [dx, dz, top] of ringTwo) {
    const x = C[0] + dx, z = C[1] + dz, r = Math.hypot(dx, dz), n = [dx / r, dz / r], f = frame(C, n), y1 = top - 5.6;
    pinnacle(x, z, ROOF - 0.05, y1, top, 1.85, f.th);
    pinnacle(x + n[0] * 1.25, z + n[1] * 1.25, ROOF - 0.05, y1 - 4.2, y1 - 0.3, 1.2, f.th);
    const lo = y1 - 1.6, hi = y1 + 3.0, q = (u, y, d) => at(f, u, y, d), I = 5.7, O2 = r - 0.5;     // raking wall: sloped top, arched hollow below
    trim.face([q(-0.25, hi, I), q(0.25, hi, I), q(0.25, lo, O2), q(-0.25, lo, O2)], [0, 1, 0], 0.95);
    trim.face([q(-0.25, hi - 1.0, I), q(0.25, hi - 1.0, I), q(0.25, lo - 1.0, O2), q(-0.25, lo - 1.0, O2)], [0, -1, 0], 0.5);
    for (const e of [-1, 1]) trim.face([q(e * 0.25, hi, I), q(e * 0.25, lo, O2), q(e * 0.25, lo - 1.0, O2), q(e * 0.25, hi - 1.0, I)], [f.u[0] * e, 0, f.u[1] * e], 0.78);
  }
  const copperRing = (f, u, y) => { const q = (r, i) => at(f, u + r * Math.cos(i * Math.PI / 4), y + r * Math.sin(i * Math.PI / 4), -1.41); for (let i = 0; i < 8; i++) soups.copper.poly([q(0.12, i), q(0.12, i + 1), q(0.165, i + 1), q(0.165, i)], [f.n[0], 0, f.n[1]], 0.6); };                 // the doors' round tracery
  // An eight-sided stage: its corners point north, east, south and west and between. fn(face frame, side length, k)
  const eight = (R, fn) => { for (let k = 0; k < 8; k++) { const t = (k + 0.5) * Math.PI / 4, n = [Math.cos(t), Math.sin(t)], a = R * Math.cos(Math.PI / 8), L = 2 * R * Math.sin(Math.PI / 8), u = [n[1], -n[0]]; fn(frame([C[0] + n[0] * a - u[0] * L / 2, C[1] + n[1] * a - u[1] * L / 2], n), L, k); } };
  const corners = (fn) => { for (let k = 0; k < 8; k++) { const t = k * Math.PI / 4, c = Math.cos(t), s = Math.sin(t); fn(frame(C, [Math.abs(c) < 1e-9 ? 0 : c, Math.abs(s) < 1e-9 ? 0 : s]), k); } };
  const plate = (s, R, y, up, sh) => s.poly(Array.from({ length: 8 }, (_, k) => [C[0] + R * Math.cos(k * Math.PI / 4), y, C[1] + R * Math.sin(k * Math.PI / 4)]), [0, up, 0], sh);
  const lattice = (f, o, n, step) => {                                                        // leaded lights and transoms
    lead.wall(f, o.c - 0.03, o.c + 0.03, o.y, o.ys + o.h * 0.8, n, 0.75);
    for (const d of [-0.5, 0.5]) lead.wall(f, o.c + d * o.a - 0.015, o.c + d * o.a + 0.015, o.y, o.ys, n, 0.6);
    for (let y = o.y + step; y < o.ys + 0.1; y += step) lead.wall(f, o.c - o.a, o.c + o.a, y - 0.02, y + 0.02, n + 0.012, 0.6);
  };
  const balustrade = (R, y, h, n) => eight(R, (f, L) => {
    trim.fbox(f, 0, L, y, y + 0.2, -0.3, 0.02, { add: "bk", s: 0.8 }); trim.fbox(f, 0, L, y + h - 0.2, y + h, -0.32, 0.05, { add: "bk", s: 1 });
    for (let i = 0; i < n; i++) put("baluster", at(f, (i + 0.5) * L / n, y + 0.2, -0.14), [0.2, h - 0.4, 0.2], f.th, grey(vary(0.75, 0.95)));
  });
  // Stage one: tall paired windows, 18 m high in all
  const R1 = 6.5, R2 = 5.35, Y1 = 103, Y2 = 116.2;
  eight(R1, (f, L) => {
    const ops = [-0.78, 0.78].map((d) => ({ c: L / 2 + d, a: 0.6, y: 88.6, ys: 99.0, h: 1.25, d: 0.55 }));
    stone.arched(f, 0, L, ROOF, Y1, 0, ops, [0.5, 0.86]);
    for (const o of ops) {
      glass.pane(f, o, -0.52, vary(0.7, 1.25)); lattice(f, o, -0.48, 0.95); trim.band(f, o.c, o.a + 0.02, o.ys, o.h, 0.18, 0, 0.16, o.y - 0.2, 0.95);
      for (const y of [92.4, 96.2]) trim.fbox(f, o.c - o.a, o.c + o.a, y, y + 0.34, -0.5, -0.3, { s: 0.85 });
      put("knob", at(f, o.c, 100.75, 0.12), [0.4, 0.8, 0.3], f.th);
    }
    trim.fbox(f, 0.4, L - 0.4, 87.9, 88.35, 0, 0.3, { s: 0.7 });
    for (const u of [L / 2]) trim.fbox(f, u - 0.07, u + 0.07, 88.35, 99.2, 0, 0.24, { add: "", s: [0.7, 0.98] });
    trim.fbox(f, -0.12, L + 0.12, 102.1, 102.5, 0, 0.26, { s: 0.7 }); trim.fbox(f, -0.2, L + 0.2, 102.5, 103.0, -0.1, 0.42, { s: 0.98 });
    for (let i = 0; i < 4; i++) put("knob", at(f, L / 2 + (i - 1.5) * 0.95, 101.7, 0.05), [0.5, 0.5, 0.3], f.th, grey(vary(0.7, 0.9)));
  });
  plate(deck, R1 + 0.3, Y1 + 0.02, 1, 0.7); balustrade(R1 + 0.32, Y1, 1.15, 9);
  // Its eight big buttresses: a deep pier, a gabled shoulder, then a pinnacle standing on it
  corners((f, k) => {
    const g = vary(0.9, 1), top = [115, 111, 113, 111.4, 116, 111, 110, 110.6][k];
    stone.fbox(f, -0.92, 0.92, ROOF, 98.6, 5.7, 8.3, { add: "", s: [0.6 * g, 0.98 * g] });
    trim.gable(f, -1.02, 1.02, 98.6, 2.1, 7.0, 8.45, 0.95 * g); trim.fbox(f, -1.0, 1.0, 98.3, 98.62, 5.8, 8.43, { s: 0.75 });
    stone.fbox(f, -0.8, 0.8, 98.6, 105.2, 5.5, 7.5, { add: "", s: [0.75 * g, g] });
    trim.gable(f, -0.9, 0.9, 105.2, 1.8, 6.4, 7.65, g); trim.fbox(f, -0.88, 0.88, 104.95, 105.22, 5.9, 7.63, { s: 0.75 });
    const p = at(f, 0, 0, 6.7); pinnacle(p[0], p[2], 105.1, top - 4.4, top, 1.28, f.th);
    const q = at(f, 0, 0, 8.75); pinnacle(q[0], q[2], ROOF - 0.05, 92.2, 95.8, 1.15, f.th);
    trim.band(f, 0, 0.55, 96.4, 0.95, 0.1, 8.3, 8.39, 93.5, 0.95, 5);                          // sunk panel on its face
    trim.band(f, 0, 0.45, 103.2, 0.8, 0.1, 7.5, 7.58, 100.6, 0.95, 5);
  });
  // Stage two: shorter paired windows under crocketed gablets, then the gallery
  eight(R2, (f, L) => {
    const ops = [-0.72, 0.72].map((d) => ({ c: L / 2 + d, a: 0.52, y: 105.4, ys: 110.1, h: 0.95, d: 0.5 }));
    stone.arched(f, 0, L, Y1, Y2, 0, ops, [0.62, 0.92]);
    for (const o of ops) {
      glass.pane(f, o, -0.47, vary(0.7, 1.25)); lattice(f, o, -0.43, 0.8); trim.band(f, o.c, o.a + 0.02, o.ys, o.h, 0.14, 0, 0.15, o.y - 0.1, 0.97);
      trim.fbox(f, o.c - o.a, o.c + o.a, 107.6, 107.9, -0.45, -0.28, { s: 0.85 });
      // The gablet: a steep pointed moulding over the arch, a knob on its tip and a tracery ring over it
      trim.band(f, o.c, 0.56, 111.2, 1.75, 0.1, 0, 0.1, null, 0.96, 4); put("knob", at(f, o.c, 113.4, 0.14), [0.46, 0.9, 0.34], f.th);
      for (const [d, y] of [[-0.42, 112.2], [0.42, 112.2], [-0.2, 112.8], [0.2, 112.8]]) put("knob", at(f, o.c + d, y, 0.16), [0.22, 0.26, 0.2], f.th, grey(0.92));
      trim.hoop(f, o.c, 114.6, 0.3, 0.42, 0, 0.1, 0.95, 8); stone.disc(f, o.c, 114.6, 0.3, 0.03, 0.55, 8);
    }
    for (const u of [L / 2]) trim.fbox(f, u - 0.06, u + 0.06, 105.2, 115.6, 0, 0.16, { add: "", s: [0.75, 1] });
    trim.fbox(f, -0.1, L + 0.1, 115.6, 116.0, 0, 0.25, { s: 0.72 }); trim.fbox(f, -0.18, L + 0.18, 116.0, 116.4, -0.1, 0.42, { s: 0.98 });
    for (let i = 0; i < 7; i++) put("knob", at(f, (i + 0.5) * L / 7, 115.55, 0.2), [0.24, 0.3, 0.24], f.th, grey(0.8));
  });
  plate(deck, R2 + 0.4, 116.42, 1, 0.8); balustrade(R2 + 0.34, 116.4, 1.1, 8);
  corners((f) => {
    const g = vary(0.92, 1);
    stone.fbox(f, -0.6, 0.6, Y1, 111.6, 4.8, 6.45, { add: "", s: [0.7 * g, g] }); trim.gable(f, -0.68, 0.68, 111.6, 1.6, 5.4, 6.58, g); trim.fbox(f, -0.66, 0.66, 111.35, 111.62, 5.0, 6.56, { s: 0.75 });
    stone.fbox(f, -0.42, 0.42, 111.6, 115.97, 4.9, 5.95, { add: "", s: [0.85 * g, g] });
    const p = at(f, 0, 0, 5.62); pinnacle(p[0], p[2], 116.0, 117.7, 120.3, 0.62, f.th);
  });
  // The spire: eight flat sides, a rib up each edge, small gables partway, knobs along the ribs, a collar, and the cross
  const RS = (y) => (168.5 - y) * 0.0955, sides = (y0, y1, s0, s1) => { for (let k = 0; k < 8; k++) { const v = (i, y) => [C[0] + RS(y) * Math.cos(i * Math.PI / 4), y, C[1] + RS(y) * Math.sin(i * Math.PI / 4)], t = (k + 0.5) * Math.PI / 4, g = vary(0.96, 1); spire.face([v(k, y0), v(k + 1, y0), v(k + 1, y1), v(k, y1)], [Math.cos(t), 0.1, Math.sin(t)], [s0 * g, s0 * g, s1 * g, s1 * g]); } };
  sides(116.42, 121, 0.86, 0.98); sides(121, 144.5, 0.98, 1); sides(144.5, 163, 0.93, 1); sides(163, 168.2, 1, 0.95);
  corners((f, k) => {
    const q = (u, y, d) => at(f, u, y, RS(y) + d), y0 = 116.5, y1 = 167.6, w = [0.13, 0.05];
    for (const e of [-1, 1]) spire.face([q(e * w[0], y0, -0.12), q(0, y0, 0.12), q(0, y1, 0.08), q(e * w[1], y1, -0.06)], [f.n[0] + f.u[0] * e, 0.1, f.n[1] + f.u[1] * e], 0.93);
    for (const y of [125, 132, 139, 149.5, 152, 154.5, 157, 159.5, 162]) { const r = y > 145 ? 0.36 - (y - 149) * 0.009 : 0.28, p = q(0, y, 0.14); put("bead", p, [r, r * 1.3, r], f.th); }
  });
  for (let k = 0; k < 8; k++) {                                                              // the gabled openings, one on each side
    const t = (k + 0.5) * Math.PI / 4, f = frame(C, [Math.cos(t), Math.sin(t)]), n0 = RS(147) * 0.92 - 0.25, n1 = RS(143.6) * 0.924 + 0.2;
    spire.fbox(f, -0.42, 0.42, 143.4, 145.5, n0, n1, { s: [0.88, 1] }); spire.gable(f, -0.52, 0.52, 145.5, 1.3, n0, n1 + 0.06, 1); dark.pane(f, { c: 0, a: 0.2, y: 143.9, ys: 145.0, h: 0.42 }, n1 + 0.03, 1.1, 4); put("bead", at(f, 0, 146.95, n1 - 0.1), [0.3, 0.5, 0.3], f.th);
  }
  corners((f) => { const p = at(f, 0, 0, RS(146) + 0.55), a = at(f, 0, 0, RS(146)); spire.fbox(f, -0.05, 0.05, 145.9, 146.0, RS(146) - 0.1, RS(146) + 0.6); put("bead", [p[0], 146.05, p[2]], [0.3, 0.4, 0.3], f.th); });
  spire.drum(C[0], C[1], 163.0, 163.3, 0.62, 0.62, 8, 0.95); spire.drum(C[0], C[1], 165.2, 165.45, 0.42, 0.42, 8, 0.95); spire.drum(C[0], C[1], 167.6, 168.7, 0.22, 0.12, 8, 0.9);
  const X = frame(C, [0, -1]);                                                              // the cross faces Washington
  gold.drum(C[0], C[1], 168.6, 169.1, 0.26, 0.2, 8); gold.fbox(X, -0.14, 0.14, 169.1, 173.0, -0.11, 0.11, { add: "bk" }); gold.fbox(X, -1.05, -0.14, 171.2, 171.48, -0.11, 0.11, { add: "bk", skip: "r" }); gold.fbox(X, 0.14, 1.05, 171.2, 171.48, -0.11, 0.11, { add: "bk", skip: "l" });
  for (const [u, y] of [[-1.05, 171.34], [1.05, 171.34], [0, 172.85]]) gold.fbox(X, u - 0.2, u + 0.2, y - 0.2, y + 0.15, -0.14, 0.14, { add: "bk" });
  // The lone pinnacle at the southwest corner
  pinnacle(-44.1, 27.8, ROOF - 0.05, 88.6, 95.4, 1.9); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pinnacle(-44.1 + a * 0.98, 27.8 + b * 0.98, ROOF - 0.05, 86.0, 88.4, 0.5);

  /* ---- the other walls ---- */
  // East: patched limestone on the court; its line is x = -20.2, where the county building's court begins
  const eS = ue(LC.z1), eN = ue(LC.z0), eB = ue(EB.z0);
  patch.wall(E, 0, eS, 0, ROOF, 0, [0.9, 0.9, 1, 1], 24);
  facade(patch, E, eS, eN, 0, 19.2, [0, 1, 2, 3, 4].map((i) => [eS + 2.1 + i * 3.85, 1.7, 18, 18]), { wh: 1.6, T: 24 });
  patch.wall(E, eN, eB, 0, EB.y, 0, [0.9, 0.9, 1, 1], 24);
  facade(patch, E, eB, LW, 0, ROOF, [[eB + 2.0, 0.95, 0, 4], [eB + 4.5, 0.95, 0, 4]], { T: 24 });
  patch.fbox(E, eS, eN, LC.y, 19.2, -0.4, 0, { add: "k", skip: "flr" }); trim.fbox(E, eS, eN, 19.2, 19.4, -0.46, 0.12, { add: "bk" });
  course(E, eN, LW, BELT2, 0.36); trim.fbox(E, eN, LW, 63.3, 63.6, 0, 0.2, { s: 0.85 }); trim.fbox(E, eN, eB, 82.1, 82.45, 0, 0.24, { s: 0.85 }); trim.fbox(E, 0, LW, 11.5, 11.8, 0, 0.18, { s: 0.88 });
  for (const u of [eB + 0.35, eB + 3.25, LW - 0.55]) for (const [a, b] of [[62.0, BELT2 - 0.25], [BELT2 + 0.25, ROOF + 0.4]]) ribs(E, u, a, b, 3, 0.17);
  for (let i = 0; i < 4; i++) { const u = eN + 2.0 + i * 3.23; trim.band(E, u, 0.82, 79.6, 0.95, 0.07, 0, 0.05, 71.6, 0.66, 6); trim.band(E, u, 1.0, 87.4, 1.15, 0.07, 0, 0.05, 83.4, 0.66, 6); }
  // Court level: ten shallow pointed arches, triple strips between them, and a small stained-glass window in each
  const JEWELS = [[0.62, 0.1, 0.1], [0.1, 0.22, 0.6], [0.75, 0.5, 0.1], [0.1, 0.42, 0.24], [0.42, 0.14, 0.48], [0.8, 0.68, 0.4], [0.1, 0.4, 0.55]];
  for (let i = 0; i < 10; i++) {
    const u = ue(11.3 - i * 3.82);
    trim.band(E, u, 1.42, 6.3, 2.5, 0.13, 0, 0.1, 0.75, 0.95);
    if (i < 9) for (const d of [-0.17, 0, 0.17]) trim.fbox(E, u + 1.91 + d - 0.04, u + 1.91 + d + 0.04, 0.75, 8.9, 0, 0.07, { add: "", s: 0.92 });
    bronze.fbox(E, u - 0.4, u + 0.4, 1.6, 2.85, 0, 0.09); trim.fbox(E, u - 0.5, u + 0.5, 1.42, 1.6, 0, 0.2);
    for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) { const c = JEWELS[Math.floor(rnd() * 7)], q = vary(0.4, 0.8); jewel.wall(E, u - 0.33 + a * 0.225, u - 0.12 + a * 0.225, 1.67 + b * 0.28, 1.93 + b * 0.28, 0.115, { rgb: c.map((v) => v * q) }); }
  }
  trim.fbox(E, 0, LW, 0, 0.7, 0, 0.14, { add: "", s: [0.75, 0.92] });
  // The tall east block above the roofs, its corner pinnacles, and its few windows to the south
  const bN = frame([B.x1, EB.z0], [0, -1]), bW = frame([EB.x0, EB.z0], [-1, 0]), bL = B.x1 - EB.x0, bD = EB.z1 - EB.z0;
  stone.wall(bN, 0, bL, ROOF, EB.y, 0, [0.8, 0.8, 0.98, 0.98]); stone.wall(bW, 0, bD, ROOF, EB.y, 0, [0.72, 0.72, 0.95, 0.95]);
  deck.level(EB.x0, B.x1, EB.z0, EB.z1, EB.y, 1, 0.9);
  for (const [f, L] of [[bN, bL], [bW, bD], [frame([EB.x0, EB.z1], [0, 1]), bL], [frame([B.x1, EB.z1], [1, 0]), bD]]) { trim.fbox(f, 0, L, EB.y - 0.55, EB.y - 0.2, 0, 0.22, { s: 0.85 }); trim.fbox(f, 0.4, L - 0.0, EB.y, EB.y + 0.5, -0.4, 0.06, { add: "k", s: 0.95 }); }
  for (const z of [EB.z0 + 0.75, EB.z1 - 0.75]) pinnacle(B.x1 - 0.75, z, EB.y - 0.02, 93.4, 97, 1.25);
  // South: plain dark brick; three window columns show near the top in the 1974 photo
  facade(brick, S, 0, LN, 0, ROOF, [[4.2, 1.2, 0, 7], [7.4, 1.2, 0, 7], [12.6, 1.2, 0, 7]], { sill: false, d: 0.24 });
  trim.fbox(S, 0, 1.5, BELT1, ROOF, 0, 0.08, { s: 0.9 });                                      // the street stone turns the corner
  parapet(S, 0.45, LN - 0.45, PAR, 0.45, brick); parapet(E, 0, eS, PAR, 0.45, patch); parapet(E, eB, LW, PAR, 0.45, patch);
  // The light court
  const cW = frame([LC.x0, LC.z1], [1, 0]), cN = frame([LC.x0, LC.z0], [0, 1]), cS = frame([B.x1, LC.z1], [0, -1]), cD = LC.z1 - LC.z0, cL = B.x1 - LC.x0, step = EB.x0 - LC.x0;
  const cOpt = { sill: false, d: 0.24 };
  facade(courtBrick, cW, 0, cD, LC.y, ROOF, [2.6, 7.4, 12.2, 17.0].map((u) => [u, 1.25, 0, 16]), cOpt);
  courtBrick.wall(cN, 0, step, LC.y, ROOF, 0, 0.9); facade(courtBrick, cN, step, cL, LC.y, EB.y, [[step + 3.0, 1.4, 0, 16]], cOpt);
  facade(courtBrick, cS, 0, cL, LC.y, ROOF, [[3.9, 1.4, 0, 16]], cOpt);
  for (const u of [step + 1.7, step + 4.4]) for (const y of [85.6]) { trim.fbox(cN, u - 0.75, u + 0.75, y - 0.2, y, 0, 0.12); windowAt(cN, u, y, 1.2, 1.9, 0.07); }
  for (const [f, a, b] of [[cW, 0.0, cD], [cN, 0, step], [cS, 0.47, cL]]) { courtBrick.fbox(f, a, b, ROOF, ROOF + 0.8, -0.35, 0, { add: "k", s: 0.95 }); trim.fbox(f, a, b, ROOF + 0.8, ROOF + 0.92, -0.4, 0.06, { add: "bk", s: 0.95 }); }
  roof.level(LC.x0, B.x1 - 0.4, LC.z0, LC.z1, LC.y, 1, 1.5);
  const box = (s, x0, x1, y0, y1, z0, z1, sh = 1) => s.fbox(frame([x0, z1], [0, 1]), 0, x1 - x0, y0, y1, z0 - z1, 0, { add: "k", s: sh });
  box(metal, -25.6, -23.4, LC.y, 19.7, 0.5, 3.2); box(metal, -25.2, -23.8, LC.y, 19.4, 6.4, 8.4, 0.9); box(metal, -27.6, -27.0, LC.y, 80, 9.5, 10.2, 0.8);

  /* ---- roofs ---- */
  for (const [x0, x1, z0, z1] of [[B.x0 + 0.4, LC.x0, B.z0 + 0.4, B.z1 - 0.4], [LC.x0, B.x1 - 0.4, B.z0 + 0.4, EB.z0], [LC.x0, EB.x0, EB.z0, LC.z0], [LC.x0, B.x1 - 0.4, LC.z1, B.z1 - 0.4]]) roof.level(x0, x1, z0, z1, ROOF, 1, 1);
  for (let i = 0; i < 9; i++) { const x = vary(-43, -23), z = vary(19, 27), w = vary(0.6, 2.2); roof.level(x, x + w, z, z + vary(0.5, 1.6), ROOF + 0.03 + i * 0.004, 1, vary(1.15, 1.6)); }   // patches
  // Middle block: pale metal panels with standing seams and four louvers toward Clark
  const mb = { x0: -43.5, x1: -29.5, z0: -3.3, z1: 11.5, y: 90.2 }, mW = frame([mb.x0, mb.z0], [-1, 0]), mS = frame([mb.x0, mb.z1], [0, 1]), mE = frame([mb.x1, mb.z1], [1, 0]), mN = frame([mb.x1, mb.z0], [0, -1]), mL = mb.z1 - mb.z0, mX = mb.x1 - mb.x0;
  for (const [f, L] of [[mW, mL], [mE, mL], [mS, mX], [mN, mX]]) { panel.wall(f, 0, L, ROOF, mb.y, 0, [0.84, 0.84, 1, 1]); metal.fbox(f, 0, L, mb.y - 0.3, mb.y + 0.12, 0, 0.1, { s: 1.05 }); for (let u = 1.2; u < L - 0.3; u += 1.23) panel.fbox(f, u - 0.03, u + 0.03, ROOF, mb.y - 0.3, 0, 0.06, { add: "", skip: "t", s: 0.8 }); }
  panel.level(mb.x0, mb.x1, mb.z0, mb.z1, mb.y, 1, 1.04); for (let x = mb.x0 + 1.4; x < mb.x1 - 0.5; x += 1.4) box(panel, x - 0.04, x + 0.04, mb.y, mb.y + 0.08, mb.z0 + 0.1, mb.z1 - 0.1, 0.85);
  for (const u of [4.0, 9.8]) for (const y of [83.3, 86.4]) { metal.fbox(mW, u - 1.0, u + 1.0, y, y + 2.4, 0, 0.12, { s: 0.85 }); for (let i = 0; i < 6; i++) dark.wall(mW, u - 0.85, u + 0.85, y + 0.2 + i * 0.36, y + 0.4 + i * 0.36, 0.145, 1.6); }
  // Cooling tower with two fans, inside a pipe frame; a smaller unit; the south stair house; vents and pipes
  box(metal, -43.0, -36.6, 83.0, 88.0, 13.4, 18.2, [0.7, 1]); box(dark, -42.8, -36.8, ROOF, 83.0, 13.6, 18.0); for (let i = 0; i < 7; i++) dark.wall(frame([-43.0, 13.4], [-1, 0]), 0.3, 4.5, 83.6 + i * 0.55, 83.8 + i * 0.55, 0.03, 1.8);
  for (const x of [-41.4, -38.2]) { metal.drum(x, 15.8, 88.0, 88.6, 1.35, 1.35, 14, 0.95, false); dark.drum(x, 15.8, 88.02, 88.3, 1.2, 1.2, 14, 1.2); for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2 + x, f = frame([x, 15.8], [Math.cos(t), Math.sin(t)]); metal.poly([at(f, -0.12, 88.42, 0.1), at(f, 0.12, 88.42, 0.1), at(f, 0.3, 88.42, 1.12), at(f, -0.3, 88.42, 1.12)], [0, 1, 0], 0.85); } metal.drum(x, 15.8, 88.3, 88.5, 0.2, 0.2, 6); }
  for (const [x, z] of [[-44.3, 13.0], [-44.3, 18.8], [-35.8, 18.8]]) box(metal, x - 0.06, x + 0.06, ROOF, 86.6, z - 0.06, z + 0.06, 1.1); box(metal, -44.24, -35.86, 86.5, 86.62, 18.74, 18.86, 1.1); box(metal, -44.36, -44.24, 86.5, 86.62, 13.06, 18.74, 1.1);
  box(panel, -33.4, -30.2, ROOF + 0.2, 85.3, 19.4, 22.3); box(dark, -33.0, -30.6, 85.3, 85.42, 19.8, 21.9, 1.5); box(dark, -33.2, -30.4, ROOF, ROOF + 0.2, 19.6, 22.1);
  box(brick, -36.6, -33.3, ROOF, 89.3, 25.4, 28.6); box(trim, -36.75, -33.15, 89.3, 89.5, 25.25, 28.7); bronze.wall(frame([-33.3, 25.4], [0, -1]), 1.0, 2.0, ROOF, 84.7, 0.03);
  box(panel, -26.6, -23.2, ROOF + 0.15, 84.5, 16.5, 19.0, 0.95); box(metal, -30.2, -26.6, 83.3, 83.8, 17.4, 18.0); box(metal, -30.4, -29.9, ROOF, 83.8, 17.4, 18.0);
  for (const [x, z, h] of [[-40.5, 22.5, 1.1], [-38.2, 24.4, 0.8], [-28.4, 25.6, 1.3], [-24.5, 24.0, 1.0], [-22.6, 14.6, 0.9], [-24.0, -24.2, 1.0], [-22.3, -22.6, 0.8]]) { metal.drum(x, z, ROOF, ROOF + h, 0.2, 0.2, 8, 0.9); metal.drum(x, z, ROOF + h, ROOF + h + 0.18, 0.36, 0.12, 8, 1); }

  /* ---- street level ---- */
  // Plain shopfront: low stone base, dark glass set back 0.45 m, bronze posts and a transom, a plain stone band above, no signs
  const shopfront = (f, u0, u1, n, door) => {
    const y1 = 4.3, d = -0.45, w = (u1 - u0) / n;
    stone.wall(f, u0, u1, y1, 5.4, 0, 0.95); trim.fbox(f, u0 - 0.15, u1 + 0.15, 4.42, 5.12, 0, 0.1, { s: 0.94 });
    stone.poly([at(f, u0, y1, 0), at(f, u1, y1, 0), at(f, u1, y1, d), at(f, u0, y1, d)], [0, -1, 0], 0.5);
    for (const [u, q] of [[u0, 1], [u1, -1]]) stone.poly([at(f, u, 0, 0), at(f, u, y1, 0), at(f, u, y1, d), at(f, u, 0, d)], [f.u[0] * q, 0, f.u[1] * q], 0.7);
    for (let i = 0; i < n; i++) { const a = u0 + i * w, b = a + w, g = vary(0.8, 1.3), isDoor = i === door; shop.wall(f, a, b, 0.1, y1, d, [g * 1.25, g * 1.25, g * 0.8, g * 0.8]); if (!isDoor) stone.fbox(f, a, b, 0, 0.55, d, -0.08, { add: "", skip: "lr", s: 0.75 }); else { bronze.fbox(f, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, 0.1, 3.0, d, d + 0.09); bronze.fbox(f, a, b, 2.95, 3.1, d, d + 0.11); bronze.fbox(f, a, b, 0.1, 0.35, d, d + 0.07); } }
    for (let i = 0; i <= n; i++) { const u = Math.min(u1 - 0.07, Math.max(u0 + 0.07, u0 + i * w)); bronze.fbox(f, u - 0.07, u + 0.07, 0.1, y1, d, d + 0.16, { add: "" }); } bronze.fbox(f, u0, u1, 3.4, 3.5, d, d + 0.13);
  };
  // The office entrance: two pointed doorways under a corbelled band, three traceried lights over them, a lantern each side
  const officeDoor = (f, c, u0, u1) => {
    const ops = [-1.17, 1.17].map((d) => ({ c: c + d, a: 0.96, y: 0, ys: 3.2, h: 1.3, d: 0.9 })), up = [-1.4, 0, 1.4].map((d) => ({ c: c + d, a: 0.52, y: 6.9, ys: 9.1, h: 0.85, d: 0.4 }));
    stone.arched(f, u0, u1, 0, 5.4, 0, ops, [0.85, 0.97]); stone.arched(f, u0, u1, 5.4, BELT1, 0, up, 0.97);
    for (const o of ops) {
      shop.pane(f, o, -0.88, 1.1); lattice(f, { ...o, y: 3.1 }, -0.8, 0.25); trim.band(f, o.c, o.a - 0.14, o.ys, o.h - 0.16, 0.12, -0.85, -0.35, 0.1, 0.9); trim.band(f, o.c, o.a + 0.03, o.ys, o.h, 0.14, 0, 0.1, null, 0.98);
      bronze.fbox(f, o.c - 0.82, o.c + 0.82, 2.75, 3.0, -0.88, -0.7); for (const d of [-0.76, 0, 0.76]) bronze.fbox(f, o.c + d - 0.05, o.c + d + 0.05, 0.1, 2.75, -0.88, -0.76, { add: "" }); bronze.fbox(f, o.c - 0.8, o.c + 0.8, 0.1, 0.4, -0.88, -0.8);
    }
    for (const d of [-2.2, 0, 2.2]) trim.fbox(f, c + d - 0.2, c + d + 0.2, 3.0, 3.3, 0, 0.17, { s: 0.92 });
    trim.fbox(f, c - 2.5, c + 2.5, 5.9, 6.2, 0, 0.3, { s: 0.95 }); for (let i = 0; i < 8; i++) trim.fbox(f, c - 2.35 + i * 0.63, c - 2.1 + i * 0.63, 5.6, 5.9, 0, 0.2, { s: 0.85 });
    for (const o of up) { glass.pane(f, o, -0.38, 0.8, 6); lattice(f, o, -0.34, 0.4); trim.band(f, o.c, o.a + 0.02, o.ys, o.h, 0.12, 0, 0.13, o.y, 0.96, 6); }
    for (const d of [-2.75, 2.75]) { const p = at(f, c + d, 3.35, 0); put("lantern", p, [1, 1, 1], f.th); put("flame", p, [1, 1, 1], f.th); }
  };
  const churchWins = { ry: () => 8.05, wh: 3.1, d: 0.45 }, round = (f, u, a) => trim.band(f, u, a, 9.75, a * 1.35, 0.13, 0, 0.12, null, 0.96, 5);
  // Washington
  const nd = 3.35; officeDoor(N, nd, 0, 6.7); shopfront(N, 7.3, 23.7, 6, 1); stone.wall(N, 6.7, 7.3, 0, 5.4, 0, 0.92); stone.wall(N, 23.7, LN, 0, 5.4, 0, 0.92);
  facade(stone, N, 6.7, LN, 5.4, BELT1, [[nPiers[0], 1.35, 0, 0], ...three(nMid).map((c) => [c[0], 1.75, 0, 0]), [nPiers[1], 1.35, 0, 0], [un(-44.0), 1.1, 0, 0]], churchWins);
  round(N, nPiers[0], 0.72); round(N, nPiers[1], 0.72); round(N, un(-44.0), 0.6); trim.fbox(N, nMid - 4, nMid + 4, 5.95, 6.2, 0, 0.3, { s: 0.92 });
  // Clark: shop, the church portal, two more shops, and an office door at the south end
  shopfront(W, 1.6, 15.8, 5, 0); stone.wall(W, 0, 1.6, 0, 5.4, 0, 0.92); stone.wall(W, 15.8, PORT[0], 0, 5.4, 0, 0.92);
  facade(stone, W, 0, PORT[0], 5.4, BELT1, [[1.7, 1.0, 0, 0], [4.3, 1.0, 0, 0], ...three(wMid).map((c) => [c[0], 1.75, 0, 0])], churchWins);
  round(W, 1.7, 0.55); round(W, 4.3, 0.55); trim.fbox(W, wMid - 4, wMid + 4, 5.95, 6.2, 0, 0.3, { s: 0.92 });
  shopfront(W, 26.4, 37.2, 4, 2); shopfront(W, 38.6, 47.6, 3, 1); for (const [a, b] of [[PORT[1], 26.4], [37.2, 38.6], [47.6, 48.6]]) stone.wall(W, a, b, 0, 5.4, 0, 0.92);
  facade(stone, W, PORT[1], 48.6, 5.4, BELT1, TEN.slice(0, 8).map((u) => [u + 0.2, 1.4, 0, 0]), churchWins); for (const u of TEN.slice(0, 8)) round(W, u + 0.2, 0.75);
  officeDoor(W, 52.4, 48.6, LW);
  // The church portal: a deep pointed arch in stepped orders, the round window over the lintel, twin doors, an ogee tip
  {
    const f = W, c = PZ, ys = 5.4, o = { c, a: 3.0, y: 0, ys, h: 4.2, d: 1.5 };
    stone.arched(f, PORT[0], PORT[1], 0, BELT1, 0, [o], [0.88, 0.98], 10);
    trim.band(f, c, 3.03, ys, 4.2, 0.34, 0, 0.32, null, 0.98, 10);
    for (const [a, n, s] of [[2.68, -0.32, 0.97], [2.36, -0.66, 0.9], [2.04, -1.0, 0.84]]) trim.band(f, c, a, ys, 4.2 * a / 3, 0.36, -1.5, n, 0.1, s, 10);
    for (let i = 1; i < 16; i++) { const p = pointed(2.86, 4.0, 8)[i]; put("knob", at(f, c + p[0], ys + p[1], -0.3), [0.3, 0.3, 0.2], f.th, grey(vary(0.75, 0.92))); }   // carved foliage
    stone.pane(f, { ...o, y: 4.6 }, -1.46, 0.86, 10);
    trim.fbox(f, c - 2.04, c + 2.04, 4.15, 5.0, -1.48, -1.12, { s: 0.92 }); trim.fbox(f, c - 2.04, c + 2.04, 5.0, 5.18, -1.48, -1.0, { s: 1 });
    bronze.wall(f, c - 2.04, c + 2.04, 0.1, 4.15, -1.44, 0.85);
    for (const q of [-1, 1]) for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) copperRing(f, c + q * 1.1 + (i - 1.5) * 0.42, 0.75 + j * 0.72);
    for (const q of [-1.1, 1.1]) bronze.fbox(f, c + q - 0.04, c + q + 0.04, 0.1, 4.15, -1.44, -1.36, { add: "", s: 1.5 });
    trim.fbox(f, c - 0.2, c + 0.2, 0.1, 3.7, -1.44, -1.1, { add: "" }); trim.fbox(f, c - 0.32, c + 0.32, 3.7, 4.15, -1.44, -1.02);
    // Round window: eight colored petals about a small center, in raised stone rings
    const ry = 6.72, R = 1.36; trim.hoop(f, c, ry, R, R + 0.14, -1.46, -1.28, 1, 28); trim.hoop(f, c, ry, 0.2, 0.3, -1.46, -1.3, 1, 12); jewel.disc(f, c, ry, 0.2, -1.43, { rgb: [0.42, 0.28, 0.07] });
    for (let i = 0; i < 8; i++) { const t = (i + 0.5) * Math.PI / 4, u = c + 0.86 * Math.cos(t), y = ry + 0.86 * Math.sin(t); trim.hoop(f, u, y, 0.3, 0.39, -1.46, -1.33, 0.98, 12); jewel.disc(f, u, y, 0.3, -1.43, { rgb: JEWELS[i % 7].map((v) => v * 0.45) }); jewel.disc(f, u, y, 0.14, -1.41, { rgb: JEWELS[(i + 3) % 7].map((v) => v * 0.8) }, 8); }
    for (const q of [-1.55, 1.55]) { trim.hoop(f, c + q, 5.55, 0.17, 0.26, -1.46, -1.33, 0.98, 10); jewel.disc(f, c + q, 5.55, 0.17, -1.43, { rgb: JEWELS[q < 0 ? 2 : 0].map((v) => v * 0.55) }, 8); }
    // The ogee: the hood sweeps in to a stem with a finial on top
    for (const q of [-1, 1]) for (let i = 0; i < 8; i++) {
      const P = (t) => [q * 2.15 * Math.pow(1 - t, 2.1), 8.75 + 3.3 * t + 0.35 * Math.sin(Math.PI * t)], a = P(i / 8), b = P((i + 1) / 8), w = 0.3, k = (p, d, n) => at(f, c + p[0] + q * d * 0.75, p[1] + d * 0.6, n);
      trim.poly([k(a, 0, 0.3), k(b, 0, 0.3), k(b, w, 0.3), k(a, w, 0.3)], [f.n[0], 0, f.n[1]], 0.98); trim.face([k(a, w, 0), k(b, w, 0), k(b, w, 0.3), k(a, w, 0.3)], [f.u[0] * q, 0.6, f.u[1] * q], 0.94); trim.face([k(a, 0, 0), k(b, 0, 0), k(b, 0, 0.3), k(a, 0, 0.3)], [-f.u[0] * q, -0.3, -f.u[1] * q], 0.7);
      if (i % 2) put("knob", k(b, w + 0.08, 0.2), [0.36, 0.36, 0.3], f.th);
    }
    trim.fbox(f, c - 0.16, c + 0.16, 11.9, 12.5, 0, 0.34); put("knob", at(f, c, 12.75, 0.18), [0.8, 0.7, 0.6], f.th); put("knob", at(f, c, 13.2, 0.18), [0.4, 0.8, 0.4], f.th);
    for (let i = 0; i < 12; i++) { const u = c - 3.3 + i * 0.6; if (Math.abs(u - c) > 1.0) trim.fbox(f, u - 0.05, u + 0.05, Math.abs(u - c) > 2.2 ? 9.6 : 11.0, 12.0, 0, 0.12, { add: "", s: 0.94 }); }
    trim.fbox(f, PORT[0], c - 0.5, 12.0, 12.35, 0, 0.26, { s: 0.92 }); trim.fbox(f, c + 0.5, PORT[1], 12.0, 12.35, 0, 0.26, { s: 0.92 });
    trim.fbox(f, c - 2.7, c + 2.7, 16.3, 17.2, 0, 0.55, { s: 0.93 }); for (let i = 0; i < 9; i++) put("knob", at(f, c - 2.4 + i * 0.6, 16.25, 0.35), [0.4, 0.7, 0.4], f.th, grey(0.85));
    for (const u of [PORT[0] + 0.05, PORT[1] - 0.05]) { stone.fbox(f, u - 0.45, u + 0.45, 0, 8.6, 0, 0.75, { add: "", s: [0.82, 0.98] }); trim.fbox(f, u - 0.52, u + 0.52, 5.0, 5.3, 0, 0.86); trim.gable(f, u - 0.52, u + 0.52, 8.6, 0.9, 0, 0.84); const p = at(f, u, 0, 0.36); pinnacle(p[0], p[2], 8.6, 10.6, 12.9, 0.62, f.th); const q = at(f, u, 3.3, 0.75); put("lantern", q, [1, 1, 1], f.th); put("flame", q, [1, 1, 1], f.th); }
  }
  trim.fbox(N, 0, 0.7, 0, 0.6, 0, 0.12, { add: "", s: 0.8 }); trim.fbox(N, 24.0, LN + 0.12, 0, 0.6, 0, 0.12, { add: "", s: 0.8 }); trim.fbox(W, 0, 1.4, 0, 0.6, 0, 0.12, { add: "", s: 0.8 });

  /* ---- sidewalks: y 0.1, to the curbs, with a rounded corner; they meet the county building's at x = -20.2 ---- */
  const CR = 3, cc = [G.x0 + CR, G.z0 + CR], arc = (r) => Array.from({ length: 9 }, (_, i) => { const t = Math.PI * (1.5 - i / 16); return [cc[0] + r * Math.cos(t), cc[1] + r * Math.sin(t)]; });
  for (const [x0, x1, z0, z1] of [[cc[0], G.x1, G.z0 + 0.2, B.z0], [G.x0 + 0.2, cc[0], cc[1], G.z1], [cc[0], B.x0, B.z0, G.z1]]) sidewalk.level(x0, x1, z0, z1, SY, 1, 1, 9);
  sidewalk.poly([cc, ...arc(CR - 0.2)].map(([x, z]) => [x, SY, z]), [0, 1, 0], 1, [cc, ...arc(CR - 0.2)].map(([x, z]) => [x / 9, z / 9]));
  const out = [[G.x1, G.z0], ...arc(CR), [G.x0, G.z1]], inn = [[G.x1, G.z0 + 0.2], ...arc(CR - 0.2), [G.x0 + 0.2, G.z1]];
  for (let i = 0; i < out.length - 1; i++) { const a = out[i], b = out[i + 1], P = ([x, z], y) => [x, y, z]; curb.poly([P(a, SY), P(b, SY), P(inn[i + 1], SY), P(inn[i], SY)], [0, 1, 0]); curb.face([P(a, -0.14), P(b, -0.14), P(b, SY), P(a, SY)], [(a[0] + b[0]) / 2 - cc[0] - 3, 0, (a[1] + b[1]) / 2 - cc[1] - 3], 0.85); }
  sidewalk.wall(frame([G.x0, G.z1], [0, 1]), 0, B.x0 - G.x0, -0.14, SY, 0, 0.8);
  for (const [x, z, t] of [[-23.5, -31.0, 0], [-37.5, -31.0, 0], [-48.8, -17, Math.PI / 2], [-48.8, 2, Math.PI / 2], [-48.8, 20, Math.PI / 2]]) { put("lamp", [x, SY, z], [1, 1, 1], t); for (const d of [-0.55, 0.55]) put("globe", [x + d * Math.cos(t), SY + 4.53, z - d * Math.sin(t)], [1, 1, 1], t); }

  /* ---- put it together ---- */
  for (const [name, s] of Object.entries(soups)) if (s.p.length) { const m = new THREE.Mesh(s.geometry(THREE), mats[name]); m.name = name; root.add(m); }
  for (const [name, { geo, m, list }] of Object.entries(units)) if (list.length) {
    const im = new THREE.InstancedMesh(geo, mats[m], list.length); im.name = name;
    list.forEach(([mx, c], i) => { im.setMatrixAt(i, mx); im.setColorAt(i, c || new THREE.Color(1, 1, 1)); });
    im.computeBoundingSphere(); root.add(im);
  }
  return root;
}
