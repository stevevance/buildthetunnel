/*
 * Roberto Clemente Community Academy, 1147 N Western Ave at Division St, Chicago (Office of Mies van der Rohe, 1970s),
 * as it stands: the eight-story classroom tower, the gym building across Division, the truss bridge between them, the
 * plazas and lawns, and the ball field north of the gym.
 *
 * Measured: outlines (OpenStreetMap), roof heights (2022 LiDAR), roofs, paving, planting and field (2025 county aerial).
 * Counted in the 2006 photo: 8 x 5 bays, seven window bands, six windows to a bay. Assumed: soffit 5.2 m, lobby set-back,
 * bridge underside 5.5 m, light pole and fence heights, tree sizes. Sources and the full list: clemente-high-school.md.
 *
 * Local metres round the centre: x east, y up, z south; y = 0 is 181.87 m (596.7 ft) NAVD88. Everything is laid out in the
 * school's own grid (u, v), turned 1.47 degrees, and the turn is baked into the geometry.
 * About 57,700 triangles and 33 materials (the check prints the exact counts).
 */
export const CLEMENTE_HIGH_SCHOOL_CENTRE = [-87.68613, 41.90296];
const KZ = 111070, KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const COS = Math.cos(0.0257), SIN = Math.sin(0.0257);
const toXZ = (u, v) => [u * COS + v * SIN, v * COS - u * SIN];
const toUV = ([x, z]) => [x * COS - z * SIN, x * SIN + z * COS];
const shift = (origin) => [(CLEMENTE_HIGH_SCHOOL_CENTRE[0] - origin[0]) * KX(origin[1]), (origin[1] - CLEMENTE_HIGH_SCHOOL_CENTRE[1]) * KZ];

// Curb to curb, in local metres read from the 2025 aerial: the tower's block, and the gym's block without the park's playground
const SOUTH = [[-61.5, 3], [-28.5, 2.4], [-26, -2], [104, -3.2], [116, -1.5], [120.5, 4], [122, 86], [118, 89.6], [-56, 90.6], [-61, 87]];
const NORTH = [[-60, -19.6], [-26, -18.4], [40, -17.6], [104, -18.6], [116, -21], [119.4, -25], [117.8, -100], [116.4, -178], [66.5, -178], [48, -162], [20, -188], [14.6, -197], [-64.5, -196], [-65.2, -150], [-64.6, -70], [-63.4, -24]];
export const CLEMENTE_HIGH_SCHOOL_BBOX = (() => {
  const p = [...SOUTH, ...NORTH], k = KX(CLEMENTE_HIGH_SCHOOL_CENTRE[1]), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), [lo, la] = CLEMENTE_HIGH_SCHOOL_CENTRE;
  return [lo + Math.min(...xs) / k, la - Math.max(...zs) / KZ, lo + Math.max(...xs) / k, la - Math.min(...zs) / KZ].map((v) => +v.toFixed(6));
})();

// The building outlines, in the school's grid
const T = { u0: -37.9, u1: 35.95, v0: 15.35, v1: 61.75 }, G = { u0: -28.6, u1: 63.3, v0: -61, v1: -24.1 }, B = { u0: -19.1, u1: -10.2, v0: -24.1, v1: 15.35 };
const rect = (r, m = 0) => [[r.u0 - m, r.v0 - m], [r.u1 + m, r.v0 - m], [r.u1 + m, r.v1 + m], [r.u0 - m, r.v1 + m]].map(([u, v]) => toXZ(u, v));
const moved = (rings, origin) => { const [ox, oz] = shift(origin); return rings.map((r) => r.map(([x, z]) => [x + ox, z + oz])); };
// The ground the model covers (clears the city layer's buildings and trees): one ring per block
export function clementeHighSchoolSite(origin = CLEMENTE_HIGH_SCHOOL_CENTRE) { return moved([SOUTH, NORTH], origin); }
// Hides OpenStreetMap ways 209388596 (tower), 209389648 (gym) and 209394693 (bridge)
export function clementeHighSchoolBuildingFootprints(origin = CLEMENTE_HIGH_SCHOOL_CENTRE) { return moved([rect(T), rect(G), rect(B)], origin); }

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// ---------- textures (painted, so they stay when the map takes real shine off) ----------
function paint(THREE, size, draw) {
  const c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const tint = (rgb, k) => `rgb(${rgb.map((v) => Math.round(Math.max(0, Math.min(255, v * k)))).join(",")})`;
// Brick: 4 x 4 m a tile, faint courses and patches
const brick = (rgb, wear) => (g, n) => {
  g.fillStyle = tint(rgb, 0.93); g.fillRect(0, 0, n, n);
  for (let r = 0; r < 52; r++) for (let i = 0; i < 20; i++) { g.fillStyle = tint(rgb, 1 + (rnd(i, r, 5) - 0.5) * wear); g.fillRect(((i + (r % 2) / 2) * 25.6) % n, r * n / 52, 24.4, n / 52 - 1); }
  for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(${rnd(i, 2) > 0.5 ? "255,225,200" : "20,12,10"},0.05)`; g.fillRect(rnd(i, 3) * 440, rnd(i, 4) * 470, 40 + rnd(i, 5) * 90, 20 + rnd(i, 6) * 40); }
};
// Soft mottling, for lawn, gravel and turf
const mottle = (rgb, wear, blobs, grain) => (g, n) => {
  g.fillStyle = tint(rgb, 1); g.fillRect(0, 0, n, n);
  for (let i = 0; i < blobs; i++) {
    const x = rnd(i, 1) * n, y = rnd(i, 2) * n, r = n * (0.05 + rnd(i, 3) * 0.13), dark = rnd(i, 4) > 0.5;
    for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) { const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); q.addColorStop(0, `rgba(${dark ? "20,16,8" : "255,244,214"},${wear})`); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); }
  }
  for (let i = 0; i < grain; i++) { g.fillStyle = `rgba(${rnd(i, 8) > 0.5 ? "255,255,240" : "0,0,0"},0.06)`; g.fillRect(rnd(i, 6) * n, rnd(i, 7) * n, 2, 2); }
};
// Concrete slabs: 6 x 6 m a tile, joints every 1.5 m
const slabs = (rgb, wear) => (g, n) => {
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = tint(rgb, 1 + (rnd(i, j, 9) - 0.5) * wear); g.fillRect(i * n / 4, j * n / 4, n / 4, n / 4); }
  g.fillStyle = "rgba(70,62,52,0.28)"; for (let i = 0; i < 4; i++) { g.fillRect(i * n / 4, 0, 2, n); g.fillRect(0, i * n / 4, n, 2); }
};

export function buildClementeHighSchool({ THREE, origin = CLEMENTE_HIGH_SCHOOL_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "clemente-high-school";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);

  // ---------- materials: a bag of triangles each ----------
  const mats = {}, bags = {};
  const mat = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...o }); m.name = `clemente-${name}`; mats[name] = m; bags[name] = []; };
  const tex = (draw, size = 512) => ({ map: paint(THREE, size, draw) });
  mat("steel", 0x747a80); mat("beam", 0x6e747a); mat("frame", 0x4d5356); mat("backing", 0x3a4043);
  mat("brick", 0xffffff, { ...tex(brick([186, 134, 110], 0.18)), vertexColors: true });      // tower bands, warmer
  mat("gymbrick", 0xffffff, { ...tex(brick([154, 116, 103], 0.22)), vertexColors: true });   // gym walls, browner
  mat("base", 0xffffff, { vertexColors: true }); mat("soffit", 0x9c9d98); mat("lamp", 0xf3dfae);
  mat("gravel", 0xffffff, tex(mottle([188, 181, 164], 0.06, 50, 7000))); mat("gymroof", 0xffffff, tex(mottle([160, 155, 141], 0.065, 50, 7000)));
  mat("coping", 0xc9cac5); mat("membrane", 0xe9e9e4); mat("unit", 0xc3c6c4); mat("unitdark", 0x63696b); mat("skylight", 0x86a3b5);
  mat("lawn", 0xffffff, tex(mottle([106, 121, 76], 0.055, 60, 6000))); mat("walk", 0xffffff, { ...tex(slabs([190, 183, 168], 0.06)), vertexColors: true });
  mat("plaza", 0xffffff, tex(slabs([199, 189, 170], 0.09))); mat("curb", 0xa9a497); mat("soil", 0x77694f); mat("shade", 0x5c6144);
  mat("turf", 0xffffff, tex(mottle([84, 113, 88], 0.035, 40, 4000))); mat("track", 0x8d5144); mat("dirt", 0x9c6653); mat("line", 0xe8ebe4); mat("court", 0x9ba08f);
  mat("trunk", 0x6b5c4c); mat("leaf", 0xffffff); mat("pane", 0xffffff, { roughness: 0.75 }); mat("metal", 0xb9bdbd);
  mat("clear", 0x9fc4bf, { transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, roughness: 0.7 });
  mat("mesh", 0x767c79, { transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false });

  // ---------- geometry helpers ----------
  const WHITE = [1, 1, 1], GRIME = [0.7, 0.56, 0.47];                                      // rust-brown staining at grade
  const quad = (m, a, b, c, d, uv, col) => {                                               // counter-clockwise from outside
    const n = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(new THREE.Vector3(d[0] - a[0], d[1] - a[1], d[2] - a[2])).normalize(), P = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) bags[m].push([P[i], uv[i], n, col ? col[i] : WHITE]);
  };
  // A wall from p to q (left to right, seen from outside): s along it, y up, d outward
  const wall = (p, q) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]]; return { L, e, n, at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], id: Math.round(Math.abs(p[0] * 31 + p[1] * 17 + q[0] * 7)) }; };
  const uvs = (S, H, s = 0, y = 0, k = 4) => [[s / k, y / k], [(s + S) / k, y / k], [(s + S) / k, (y + H) / k], [s / k, (y + H) / k]];
  const face = (m, w, s0, s1, y0, y1, d = 0, col) => quad(m, w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1, d), w.at(s0, y1, d), uvs(s1 - s0, y1 - y0, s0, y0), col);
  // A wall that starts stained at the ground and is clean 1.3 m up
  const aged = (m, w, s0, s1, y1, d = 0) => { face(m, w, s0, s1, 0, 0.5, d, [GRIME, GRIME, [0.88, 0.81, 0.76], [0.88, 0.81, 0.76]]); face(m, w, s0, s1, 0.5, 1.6, d, [[0.88, 0.81, 0.76], [0.88, 0.81, 0.76], WHITE, WHITE]); face(m, w, s0, s1, 1.6, y1, d); };
  const box = (m, w, s0, s1, y0, y1, d0, d1, skip = "") => {                               // skip: b back, d bottom, t top, l, r
    const P = w.at, S = s1 - s0, H = y1 - y0, D = d1 - d0;
    face(m, w, s0, s1, y0, y1, d1);
    if (!skip.includes("b")) quad(m, P(s1, y0, d0), P(s0, y0, d0), P(s0, y1, d0), P(s1, y1, d0), uvs(S, H));
    if (!skip.includes("l")) quad(m, P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), uvs(D, H));
    if (!skip.includes("r")) quad(m, P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), uvs(D, H));
    if (!skip.includes("t")) quad(m, P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), uvs(S, D));
    if (!skip.includes("d")) quad(m, P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), uvs(S, D));
  };
  const X = wall([0, 0], [1, 0]);
  const block = (m, u0, u1, v0, v1, y0, y1, skip = "d") => box(m, X, u0, u1, y0, y1, v0, v1, skip);
  // The same, placed by the aerial's x and z (its centre is turned into the school's grid)
  const blockXZ = (m, x0, x1, z0, z1, y0, y1, skip = "d") => { const [u, v] = toUV([(x0 + x1) / 2, (z0 + z1) / 2]), a = (x1 - x0) / 2, b = (z1 - z0) / 2; block(m, u - a, u + a, v - b, v + b, y0, y1, skip); };
  const area = (m, pts, y, { k = /gravel|gymroof/.test(m) ? 31 : 6, holes = [], down = false } = {}) => {                  // a level polygon in the grid
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = [...pts, ...holes.flat()];
    for (const t of THREE.ShapeUtils.triangulateShape(V(pts), holes.map(V))) {
      const [a, b, c] = t.map((i) => all[i]), up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0;
      for (const p of up !== down ? [a, b, c] : [a, c, b]) bags[m].push([[p[0], y, p[1]], [p[0] / k, p[1] / k], new THREE.Vector3(0, down ? -1 : 1, 0), WHITE]);
    }
  };
  const land = (m, pts, y, o = {}) => area(m, pts.map(toUV), y, { ...o, holes: (o.holes || []).map((h) => h.map(toUV)) });
  const box4 = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const disc = (m, x, z, r, y, n = 18) => land(m, Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), z + r * Math.sin(i / n * 2 * Math.PI)]), y);
  const stripe = (pts, y = 0.24, w = 0.14, m = "line") => { for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / L * w, (b[0] - a[0]) / L * w]; land(m, [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]], [b[0] - n[0], b[1] - n[1]], [a[0] - n[0], a[1] - n[1]]], y); } };
  const arc = (x, z, r, a0, a1, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [x + r * Math.cos(a), z + r * Math.sin(a)]; });

  // ---------- repeated parts: lists of [position, size, turn, color], drawn as instances ----------
  const inst = {};
  const put = (kind, m, pos, size, turn = 0, color = null, lean = 0) => (inst[`${kind}|${m}`] ||= []).push({ pos, size, turn, color, lean });
  const turnOf = (w) => Math.atan2(-w.e[1], w.e[0]);
  const bar = (kind, m, w, s0, s1, y0, y1, d0, d1, color) => put(kind, m, w.at((s0 + s1) / 2, (y0 + y1) / 2, d0), [s1 - s0, y1 - y0, d1 - d0], turnOf(w), color);
  const pane = (w, s0, s1, y0, y1, d, color) => put("pane", "pane", w.at((s0 + s1) / 2, (y0 + y1) / 2, d), [s1 - s0, y1 - y0, 1], turnOf(w), color);

  // Calm glass: close tones, with a soft painted sky and clouds (after Avenir's)
  const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };
  const ROOM = new THREE.Color(0x4a5558), LOW = new THREE.Color(0x71878d), HIGH = new THREE.Color(0xa3bac3), CLOUD = new THREE.Color(0xd3dcdc);
  const calm = (w, s, y, k = 0.42, t = 0) => {
    const c = 0.65 * soft(s / 13 + y / 50, y / 12, 201 + w.id) + 0.35 * soft(s / 5, y / 5, 231 + w.id);
    return ROOM.clone().lerp(LOW.clone().lerp(HIGH, Math.min(1, y / 34)).lerp(CLOUD, 0.6 * Math.min(1, Math.max(0, (c - 0.5) / 0.25))), k).multiplyScalar(0.96 + t * 0.08);
  };

  // ---------- 1-3. the tower: steel grid, seven window bands, brick under each ----------
  const SOFFIT = 5.2, FIRST = 6.15, FLOOR = 4.25, BRICK = 1.2, HEAD = 0.85, TOP = FIRST + 7 * FLOOR;     // TOP = 35.9
  const ring = (r) => [wall([r.u0, r.v1], [r.u1, r.v1]), wall([r.u1, r.v1], [r.u1, r.v0]), wall([r.u1, r.v0], [r.u0, r.v0]), wall([r.u0, r.v0], [r.u0, r.v1])];
  const TAN = [0xa8946a, 0xb09c72, 0x9d8a62, 0xb5a27a], PALE = [0xa7aaa4, 0xb4b5ac, 0x999e9b];
  const sides = ring(T);                                                                     // south, east, north, west
  sides.forEach((w, k) => {
    const bays = k % 2 ? 5 : 8, W = w.L / bays;
    face("backing", w, 0.3, w.L - 0.3, SOFFIT + 0.05, TOP - 0.3, -0.34);
    box("beam", w, 0, w.L, SOFFIT, FIRST, -0.4, 0, "blr");
    for (let f = 0; f < 7; f++) {
      const y = FIRST + f * FLOOR, sill = y + BRICK, head = y + FLOOR - HEAD;
      box("beam", w, 0, w.L, head, y + FLOOR, -0.34, 0, "blr" + (f < 6 ? "" : "t"));
      for (let b = 0; b < bays; b++) {
        const s0 = b * W + (b ? 0.28 : 0.55), s1 = (b + 1) * W - (b < bays - 1 ? 0.28 : 0.55), g = 0.9 + rnd(k * 8 + b, f, 1) * 0.16;
        bar("panel", "brick", w, s0, s1, y, sill, -0.34, -0.1, new THREE.Color(g, g * (0.97 + rnd(b, f, k) * 0.04), g));
        // Six windows: a tall light over a low hopper; the frame stands 6 cm proud of the glass
        const n = 6, p = (s1 - s0) / n, tr = sill + (head - sill) * 0.3, shut = rnd(k * 8 + b, f, 3) < (k === 0 ? 0.5 : k === 3 ? 0.66 : 0.45), drop = 0.25 + rnd(k * 8 + b, f, 4) * 0.75;
        bar("rail", "frame", w, s0, s1, sill, sill + 0.09, -0.27, -0.15); bar("rail", "frame", w, s0, s1, head - 0.08, head, -0.27, -0.15); bar("rail", "frame", w, s0, s1, tr - 0.045, tr + 0.045, -0.27, -0.17);
        for (let i = 0; i <= n; i++) bar("upright", "frame", w, s0 + i * p - (i ? 0.045 : 0), s0 + i * p + (i < n ? 0.045 : 0), sill, head, -0.27, i % n ? -0.16 : -0.13);
        for (let i = 0; i < n; i++) {
          const a = s0 + i * p, c = a + p, r = rnd(k * 50 + b * 6 + i, f, 5), t = rnd(b * 6 + i, f, k + 6), mid = (a + c) / 2;
          pane(w, a, c, sill, tr, -0.25, calm(w, mid, sill, 0.4, t));
          const blind = shut ? r < 0.92 : r < 0.12, low = blind ? tr + (head - tr) * (1 - Math.min(1, drop > 0.72 ? 1 : drop + (r - 0.5) * 0.25)) : head;
          if (low > tr + 0.1) pane(w, a, c, tr, low, -0.25, calm(w, mid, head, 0.44, t));
          if (blind) { const set = k === 0 || (k === 2 && b % 2) ? PALE : TAN; pane(w, a, c, low > tr + 0.1 ? low : tr, head, -0.25, new THREE.Color(set[Math.floor(t * set.length)])); }
        }
      }
    }
    // Columns: 4 cm proud of the beams; steel to the ground, with the tan-brown sleeve photographed at the foot
    for (let b = 0; b <= bays; b++) {
      const c = b * W;
      if (b && b < bays) { bar("panel", "steel", w, c - 0.3, c + 0.3, SOFFIT + 0.03, TOP, -0.34, 0.04); }
    }
    // White metal coping
    box("coping", w, -0.06, w.L + 0.06, TOP, TOP + 0.12, -0.7, 0.06, "dlr");
  });
  // Corner columns, square, and all the free-standing columns below the soffit
  const colU = Array.from({ length: 9 }, (_, i) => T.u0 + i * (T.u1 - T.u0) / 8), colV = Array.from({ length: 6 }, (_, i) => T.v0 + i * (T.v1 - T.v0) / 5);
  const post = (u, v, a, y0, y1, m = "steel", color = null) => put("post", m, [u, (y0 + y1) / 2, v], [a, y1 - y0, a], 0, color);
  for (const u of [T.u0 + 0.5, T.u1 - 0.5]) for (const v of [T.v0 + 0.5, T.v1 - 0.5]) post(u, v, 1.1, SOFFIT - 0.02, TOP - 0.02);
  colU.forEach((u, i) => colV.forEach((v, j) => {
    if (i % 8 && j % 5) return;                                                              // the inner ones are inside the lobby
    const corner = !(i % 8) && !(j % 5), a = corner ? 1.1 : 0.8, cu = Math.min(T.u1 - a / 2 + 0.05, Math.max(T.u0 + a / 2 - 0.05, u)), cv = Math.min(T.v1 - a / 2 + 0.05, Math.max(T.v0 + a / 2 - 0.05, v));
    post(cu, cv, a, 2.3, SOFFIT + 0.02);
    for (const w of ring({ u0: cu - a / 2 - 0.03, u1: cu + a / 2 + 0.03, v0: cv - a / 2 - 0.03, v1: cv + a / 2 + 0.03 })) { const c = [0.50, 0.41, 0.34], r = [0.33, 0.23, 0.17]; face("base", w, 0, w.L, 0, 0.7, 0, [r, r, c, c]); face("base", w, 0, w.L, 0.7, 2.32, 0, [c, c, c, c]); }
  }));

  // ---------- 4. the open ground floor: ceiling, downlights, set-back lobby ----------
  area("soffit", [[T.u0 + 0.35, T.v0 + 0.35], [T.u1 - 0.35, T.v0 + 0.35], [T.u1 - 0.35, T.v1 - 0.35], [T.u0 + 0.35, T.v1 - 0.35]], SOFFIT + 0.02, { down: true });
  const LOBBY = { u0: T.u0 + 5, u1: T.u1 - 5, v0: T.v0 + 5, v1: T.v1 - 5 };
  ring(LOBBY).forEach((w, k) => {
    const n = k % 2 ? 4 : 7, W = w.L / n;
    face("backing", w, 0, w.L, 0, SOFFIT, -0.12);
    for (let b = 0; b < n; b++) {
      const s0 = b * W, s1 = s0 + W, solid = (k === 0 && (b === 3 || b === 4)) || (k === 2 && (b === 1 || b === 5)) || (k === 1 && b === 1);
      if (solid) { aged("gymbrick", w, s0, s1, SOFFIT, 0); continue; }
      const m = 6, p = W / m, rows = [0.12, 1.25, 2.4, 3.8, SOFFIT];
      for (let i = 0; i < m; i++) for (let r = 0; r < 4; r++) pane(w, s0 + i * p, s0 + (i + 1) * p, rows[r], rows[r + 1], -0.06, calm(w, s0 + i * p, r * 3, 0.14 + 0.05 * r, rnd(b * 6 + i, r, k)));
      for (let i = 0; i <= m; i++) bar("upright", "frame", w, s0 + i * p - 0.05, s0 + i * p + 0.05, 0, SOFFIT, -0.08, 0.03);
      for (const y of rows) bar("rail", "frame", w, s0, s1, y - (y === SOFFIT ? 0.1 : 0.05), Math.min(SOFFIT, y + 0.05), -0.08, 0.02);
      if (b === (k % 2 ? 2 : 1)) for (const i of [2, 3]) box("frame", w, s0 + i * p + 0.12, s0 + (i + 1) * p - 0.12, 0.95, 1.1, 0.02, 0.1);   // door pushes
    }
  });
  for (let i = 0; i < 24; i++) for (const [u, v] of [[T.u0 + 3 + i * 2.95, T.v0 + 2.6], [T.u0 + 3 + i * 2.95, T.v1 - 2.6]]) put("tile", "lamp", [u, SOFFIT - 0.03, v], [0.42, 0.05, 0.42]);
  for (let i = 0; i < 13; i++) for (const [u, v] of [[T.u0 + 2.6, T.v0 + 5.4 + i * 2.95], [T.u1 - 2.6, T.v0 + 5.4 + i * 2.95]]) put("tile", "lamp", [u, SOFFIT - 0.03, v], [0.42, 0.05, 0.42]);

  // ---------- 9. the tower roof ----------
  const DECK = TOP - 0.45;
  area("gravel", [[T.u0 + 0.6, T.v0 + 0.6], [T.u1 - 0.6, T.v0 + 0.6], [T.u1 - 0.6, T.v1 - 0.6], [T.u0 + 0.6, T.v1 - 0.6]], DECK);
  ring(T).forEach((w) => { const P = w.at; quad("beam", P(w.L - 0.66, DECK, -0.66), P(0.66, DECK, -0.66), P(0.66, TOP + 0.04, -0.66), P(w.L - 0.66, TOP + 0.04, -0.66), uvs(w.L, 0.5)); });
  const PH = { u0: -19.4, u1: 26.9, v0: 23.4, v1: 51.8 }, PT = 41.1;
  ring(PH).forEach((w, k) => {
    face("steel", w, 0, w.L, DECK, PT); box("coping", w, -0.05, w.L + 0.05, PT, PT + 0.1, -0.45, 0.05, "dlr");
    const n = Math.round(w.L / 1.55), p = w.L / n;
    for (let i = 0; i <= n; i++) bar("upright", "frame", w, Math.max(0, i * p - 0.05), Math.min(w.L, i * p + 0.05), DECK, PT - 0.5, 0, 0.09);
    for (let i = 0; i < n; i++) if (k === 0 ? i > 1 && i < n - 2 : k === 2 ? i > 3 && i < 14 : i > 3 && i < 12) {   // louvers and window strip
      face(k === 0 ? "backing" : "unitdark", w, i * p + 0.05, (i + 1) * p - 0.05, DECK + 2.1, PT - 1.0, 0.03);
      if (k === 0) pane(w, i * p + 0.1, (i + 1) * p - 0.1, DECK + 2.2, PT - 1.1, 0.06, calm(w, i * p, 30, 0.42, rnd(i, 3, 3)));
      else for (let r = 0; r < 4; r++) bar("rail", "steel", w, i * p + 0.05, (i + 1) * p - 0.05, DECK + 2.3 + r * 0.55, DECK + 2.45 + r * 0.55, 0.03, 0.08);
    }
    box("frame", w, 0, w.L, PT - 0.5, PT, -0.02, 0.1, "blr");
  });
  area("gravel", [[PH.u0 + 0.4, PH.v0 + 0.4], [PH.u1 - 0.4, PH.v0 + 0.4], [PH.u1 - 0.4, PH.v1 - 0.4], [PH.u0 + 0.4, PH.v1 - 0.4]], PT - 0.25);
  ring(PH).forEach((w) => { const P = w.at; quad("steel", P(w.L - 0.41, PT - 0.25, -0.41), P(0.41, PT - 0.25, -0.41), P(0.41, PT + 0.04, -0.41), P(w.L - 0.41, PT + 0.04, -0.41), uvs(w.L, 0.4)); });
  const R = PT - 0.25;
  area("membrane", [[-18.9, 39.6], [-14.8, 39.6], [-14.8, 43], [-3.2, 43], [-3.2, 51.3], [-18.9, 51.3]], R + 0.05);           // the white repair in the 2025 aerial
  const skylight = (u0, u1, v0, v1, y, n) => { block("coping", u0 - 0.2, u1 + 0.2, v0 - 0.2, v1 + 0.2, y, y + 0.45); for (let i = 0; i < n; i++) { const L = v1 - v0 > u1 - u0, a = i / n, b = (i + 1) / n; area("skylight", L ? [[u0, v0 + (v1 - v0) * a + 0.06], [u1, v0 + (v1 - v0) * a + 0.06], [u1, v0 + (v1 - v0) * b - 0.06], [u0, v0 + (v1 - v0) * b - 0.06]] : [[u0 + (u1 - u0) * a + 0.06, v0], [u0 + (u1 - u0) * b - 0.06, v0], [u0 + (u1 - u0) * b - 0.06, v1], [u0 + (u1 - u0) * a + 0.06, v1]], y + 0.5); } };
  skylight(22.6, 25, 25.4, 32, R, 6); skylight(22.6, 25, 43.2, 50.2, R, 6); skylight(11, 16.4, 33.2, 36.1, R, 4);
  const unit = (u0, u1, v0, v1, y, h, fans = 0) => {                                        // a cabinet on a curb, with a grille and fans
    block("unitdark", u0 + 0.15, u1 - 0.15, v0 + 0.15, v1 - 0.15, y, y + 0.25); block("unit", u0, u1, v0, v1, y + 0.25, y + h, "");
    box("unitdark", X, u0 + 0.2, u1 - 0.2, y + 0.55, y + h - 0.3, v1, v1 + 0.04, "b"); const L = u1 - u0 > v1 - v0;
    for (let i = 0; i < fans; i++) { const a = (i + 0.5) / fans; put("can", "unitdark", [L ? u0 + (u1 - u0) * a : (u0 + u1) / 2, y + h + 0.12, L ? (v0 + v1) / 2 : v0 + (v1 - v0) * a], [Math.min(L ? v1 - v0 : u1 - u0, 1.6) * 0.8, 0.24, Math.min(L ? v1 - v0 : u1 - u0, 1.6) * 0.8]); }
  };
  unit(-7.4, -5.6, 32.2, 34.2, R, 1.3, 1); unit(-7.4, -5.6, 37.2, 39, R, 1.3, 1); unit(23.2, 25.2, 35.6, 39.4, R, 1.2, 2);
  block("gymroof", -8.1, -7.7, 25.5, 40, R, R + 0.14); block("gymroof", -5.2, -4.8, 25.5, 40, R, R + 0.14);
  // The chillers: two units west of the block, and the machine with its pipe frame
  unit(-34, -32.3, 17.6, 23, DECK, 1.9, 3); unit(-31, -29.3, 17.6, 23, DECK, 1.9, 3); unit(-27.8, -24.4, 34.4, 42.4, DECK + 0.5, 2.4, 4);
  for (const u of [-29.2, -23]) for (const v of [33.6, 38.4, 43.2]) post(u, v, 0.18, DECK, DECK + 3.4, "metal");
  for (const v of [33.6, 38.4, 43.2]) block("metal", -29.3, -22.9, v - 0.1, v + 0.1, DECK + 3.4, DECK + 3.6, ""); for (const u of [-29.2, -23]) block("metal", u - 0.1, u + 0.1, 33.5, 43.3, DECK + 3.6, DECK + 3.8, "");
  block("metal", -22.9, -19.45, 36.6, 37.2, DECK + 2.62, DECK + 3.2, ""); block("metal", -22.9, -19.45, 40.2, 40.8, DECK + 2.62, DECK + 3.2, "");
  unit(1.4, 6.8, 53, 55, DECK, 1.6, 3); unit(17.6, 19.4, 53.2, 54.8, DECK, 1.3, 1);
  for (const [u, v] of [[-24.8, 17], [1.2, 19.4], [26.2, 18.2], [31, 22], [-36, 45], [-30, 58], [-19, 59], [14, 57.6], [31, 38], [-10, 28], [4, 30], [9, 45], [20, 42]]) put("can", "metal", [u, (v > 24 && v < 51 && u > -19 && u < 26 ? R : DECK) + 0.45, v], [0.5, 0.9, 0.5]);
  for (const v of [18.6, 56]) block("gymroof", -36.5, 34.5, v, v + 0.7, DECK, DECK + 0.05);   // walkway pads on the gravel
  put("can", "metal", [-24, DECK + 2.6, 27], [0.12, 5.2, 0.12]);                             // the mast in the 2006 photo

  // ---------- 7-8. the gym building ----------
  const GT = 10.8, GD = GT - 0.35;
  ring(G).forEach((w, k) => {
    const bays = k % 2 ? 4 : 10, W = w.L / bays;
    face("backing", w, 0.2, w.L - 0.2, 0, GT - 0.1, -0.3);
    box("steel", w, 0, w.L, GT - 0.95, GT, -0.3, 0.02, "blrt");
    box("coping", w, -0.05, w.L + 0.05, GT, GT + 0.1, -0.5, 0.06, "dlr");
    { const P = w.at; quad("steel", P(w.L - 0.46, GD, -0.46), P(0.46, GD, -0.46), P(0.46, GT + 0.04, -0.46), P(w.L - 0.46, GT + 0.04, -0.46), uvs(w.L, 0.4)); }
    for (let b = 0; b <= bays; b++) { const c = b * W, a = b ? 0.32 : 0, z = b < bays ? 0.32 : 0; bar("panel", "steel", w, c - a - (b === bays ? 0.05 : 0), c + z + (b ? 0 : 0.05), 0, GT - 0.02, -0.3, 0.05); }
    for (let b = 0; b < bays; b++) {
      const s0 = b * W + 0.3, s1 = (b + 1) * W - 0.3;
      if (k === 0 && b === 0) {                                                            // brick under a strip of windows
        aged("gymbrick", w, s0, s1, 7, -0.08); box("steel", w, s0, s1, 7, 7.2, -0.3, -0.04, "blr");
        glaze(w, s0, s1, 7.2, GT - 0.95, 6, [0], 0.42);
      } else if (k === 0 && b === 1) {                                                     // under the bridge: glass doors
        glaze(w, s0, s1, 0, 5, 6, [2.4], 0.2); box("steel", w, s0, s1, 5, GT - 0.95, -0.3, -0.06, "blr");
      } else if (k === 0 && b < 6) {                                                       // the glass section facing Division
        glaze(w, s0, s1, 0, 5.1, 6, [1.2, 2.6, 3.9], b === 4 ? 0.62 : 0.3); box("steel", w, s0, s1, 5.1, 5.95, -0.3, -0.04, "blr"); glaze(w, s0, s1, 5.95, GT - 0.95, 6, [1.3], 0.48);
      } else aged("gymbrick", w, s0, s1, GT - 0.95, -0.08);
    }
  });
  // A glazed panel: panes by column and row, uprights and rails 8 cm proud
  function glaze(w, s0, s1, y0, y1, n, cuts, k) {
    const p = (s1 - s0) / n, rows = [y0, ...cuts.filter((c) => c).map((c) => y0 + c), y1];
    for (let i = 0; i < n; i++) for (let r = 1; r < rows.length; r++) pane(w, s0 + i * p, s0 + (i + 1) * p, rows[r - 1], rows[r], -0.2, calm(w, s0 + i * p, rows[r] * 2, k, rnd(i, r, Math.round(s0))));
    for (let i = 0; i <= n; i++) bar("upright", "frame", w, s0 + i * p - (i ? 0.045 : 0), s0 + i * p + (i < n ? 0.045 : 0), y0, y1, -0.22, -0.1);
    for (const y of rows) bar("rail", "frame", w, s0, s1, Math.max(y0, y - 0.05), Math.min(y1, y + 0.05), -0.22, -0.11);
  }
  { // Service doors in the north and east walls, and the entrance canopy
    const [, e, n] = ring(G); box("frame", n, 47, 49.4, 0, 2.6, -0.08, 0.02, "b"); box("frame", n, 74.6, 77, 0, 2.6, -0.08, 0.02, "b"); box("frame", e, 4, 5.2, 0, 2.3, -0.08, 0.02, "b");
    block("steel", 8.4, 17.6, G.v1 + 0.06, G.v1 + 2.6, 3.1, 3.4, "");
  }
  // 10. gym roof
  area("gymroof", [[G.u0 + 0.45, G.v0 + 0.45], [G.u1 - 0.45, G.v0 + 0.45], [G.u1 - 0.45, G.v1 - 0.45], [G.u0 + 0.45, G.v1 - 0.45]], GD);
  block("coping", 26.4, 26.8, G.v0 + 0.5, G.v1 - 0.5, GD, GD + 0.3);
  { const Q = { u0: -0.8, u1: 8, v0: -47.8, v1: -38.6 }, y = GD + 3.2, I = { u0: 1.4, u1: 6.2, v0: -46.2, v1: -40 };                     // the square well: a raised curb round an open shaft
    for (const w of ring(Q)) { face("gymroof", w, 0, w.L, GD, y - 0.35); box("coping", w, -0.05, w.L + 0.05, y - 0.35, y, -0.3, 0.05, "btlr"); }
    const c = (r) => [[r.u0, r.v0], [r.u1, r.v0], [r.u1, r.v1], [r.u0, r.v1]];
    area("gravel", c(Q), y, { holes: [c(I)] }); area("backing", c(I), GD + 1.2);
    for (const w of ring(I)) { const P = w.at; quad("unitdark", P(w.L, GD + 1.2, 0), P(0, GD + 1.2, 0), P(0, y, 0), P(w.L, y, 0), uvs(w.L, 2)); }
    for (let i = 1; i < 4; i++) block("metal", I.u0, I.u1, I.v0 + i * 1.55 - 0.08, I.v0 + i * 1.55 + 0.08, y - 0.3, y - 0.12, ""); put("can", "metal", [7.1, y + 0.45, -43.2], [0.8, 0.9, 0.8]); }
  unit(4.6, 7.6, -37.2, -34.4, GD, 1.9, 4); unit(-12.6, -6.4, -36.6, -34.2, GD, 1.9, 0); unit(-24.6, -23.4, -42.3, -38, GD, 1.2, 0); unit(-1.6, 1.8, -30.8, -28, GD, 0.7, 0);
  { const duct = (a, b, c, d, y0 = GD + 0.6, y1 = GD + 1.5) => block("unit", a, b, c, d, y0, y1, ""); duct(-6.4, -1.6, -36.1, -35); duct(-2.6, -1.6, -40, -36.1); duct(-2.6, -0.8, -41, -40); duct(-9, -0.4, -33.4, -32.3); duct(-9.9, -9, -34.2, -32.3); duct(-0.6, 0.4, -35.4, -32.3); duct(0.4, 4.6, -35.4, -34.5); duct(-10, -9, -40.6, -36.6); }
  for (const [u, v] of [[-19.4, -45], [-9, -57], [18, -57], [4.5, -56], [-22.5, -34], [20, -47], [33, -39], [45, -48], [45, -57], [56, -57], [20, -30], [33, -30], [57, -48], [57, -39], [45, -30.6]]) put("can", "metal", [u, GD + 0.28, v], [0.7, 0.55, 0.7]);

  // ---------- 5-6. the bridge ----------
  const BB = 5.5, BT = 10.5, CH = 0.62, N = 8, PW = (B.v1 - B.v0 - 0.1) / N, v0 = B.v0 + 0.07;
  area("soffit", [[B.u0 + 0.5, v0], [B.u1 - 0.5, v0], [B.u1 - 0.5, B.v1 - 0.02], [B.u0 + 0.5, B.v1 - 0.02]], BB + 0.1, { down: true });
  area("curb", [[B.u0 + 0.5, v0], [B.u1 - 0.5, v0], [B.u1 - 0.5, B.v1 - 0.02], [B.u0 + 0.5, B.v1 - 0.02]], BB + 0.5);
  area("soffit", [[B.u0 + 0.5, v0], [B.u1 - 0.5, v0], [B.u1 - 0.5, B.v1 - 0.02], [B.u0 + 0.5, B.v1 - 0.02]], BT - 0.45, { down: true });
  area("gymroof", [[B.u0 + 0.35, v0], [B.u1 - 0.35, v0], [B.u1 - 0.35, B.v1 - 0.02], [B.u0 + 0.35, B.v1 - 0.02]], BT - 0.08);
  for (const w of [wall([B.u1, B.v1 - 0.04], [B.u1, v0]), wall([B.u0, v0], [B.u0, B.v1 - 0.04])]) {
    box("beam", w, 0, w.L, BB, BB + CH, -0.5, 0, "lr"); box("beam", w, 0, w.L, BT - CH, BT, -0.4, 0, "lr"); box("coping", w, 0, w.L, BT + 0.0, BT + 0.05, -0.36, -0.04, "dlr");
    for (let i = 0; i <= N; i++) { const c = Math.min(w.L - 0.2, Math.max(0.2, i * PW)); bar("panel", "beam", w, c - 0.2, c + 0.2, BB + CH - 0.02, BT - CH + 0.02, -0.4, -0.02); }
    for (let i = 0; i < N; i++) {                                                          // diagonals alternate: up, down, up, down
      const y0 = BB + CH, H = BT - BB - 2 * CH, L = Math.hypot(PW, H), up = i % 2 === 0;
      put("strut", "beam", w.at((i + 0.5) * PW, y0 + H / 2, -0.2), [L - 0.25, 0.36, 0.28], turnOf(w), null, up ? Math.atan2(H, PW) : -Math.atan2(H, PW));
    }
    // Glass wall 0.75 m behind the truss, three lights to a panel, with a rail at sill height
    const g = -0.75; for (let i = 0; i < N * 3; i++) bar("upright", "frame", w, i * PW / 3 - 0.03 + 0.03, i * PW / 3 + 0.06, BB + 0.5, BT - 0.45, g, g + 0.08);
    face("clear", w, 0, w.L, BB + 0.5, BT - 0.45, g + 0.02); bar("rail", "frame", w, 0, w.L, BB + 1.55, BB + 1.65, g + 0.03, g + 0.1); bar("rail", "frame", w, 0, w.L, BB + 3.2, BB + 3.28, g + 0.03, g + 0.1);
  }
  for (let i = 0; i < N; i++) for (const u of [B.u0 + 1.4, B.u1 - 1.4]) { put("tile", "unitdark", [u, BB + 0.02, v0 + (i + 0.5) * PW], [0.5, 0.16, 0.5]); put("tile", "lamp", [u, BB - 0.1, v0 + (i + 0.5) * PW], [0.34, 0.08, 0.34]); }

  // ---------- 11. the ground round the tower ----------
  const LAWN = 0.04, WALK = 0.09, PLAZA = 0.13;
  land("lawn", SOUTH, LAWN, { k: 41 }); land("lawn", NORTH, LAWN, { k: 41 });
  const paved = (pts, o) => land("walk", pts, WALK, o);
  paved([[-61.4, 3.1], [-28.4, 2.5], [-25.9, -1.9], [-9, -2.2], [-9, 0.4], [116, -0.6], [120, 4.2], [121, 45], [118.5, 45], [117.6, 3.6], [73.5, 3.4], [73.5, 12.6], [69, 12.6], [69, 3.5], [34.5, 3.9], [34.5, 14], [30, 14], [30, 4.1], [-55, 7], [-54.7, 25], [-37.4, 24.6], [-37, 16.4], [36.2, 14.6], [37.4, 61], [34.4, 61.2], [34.6, 78], [80, 77.2], [92, 69.6], [118.4, 66], [118.5, 45], [121, 45], [121.8, 69], [94, 72.6], [82, 80], [34.6, 81], [34.6, 86.4], [84, 87.2], [84, 89.6], [-55.6, 90.4], [-60.8, 86.8]]);
  // Lawns set into that paving, with low concrete edges
  const bed = (x0, x1, z0, z1, m = "lawn", h = 0.38) => { blockXZ("curb", x0, x1, z0, z0 + 0.35, 0.05, h); blockXZ("curb", x0, x1, z1 - 0.35, z1, 0.05, h); blockXZ("curb", x0, x0 + 0.35, z0 + 0.35, z1 - 0.35, 0.05, h); blockXZ("curb", x1 - 0.35, x1, z0 + 0.35, z1 - 0.35, 0.05, h); const [a, b] = toUV([(x0 + x1) / 2, (z0 + z1) / 2]), p = (x1 - x0) / 2 - 0.35, q = (z1 - z0) / 2 - 0.35; area(m, [[a - p, b - q], [a + p, b - q], [a + p, b + q], [a - p, b + q]], h - 0.14, { k: 41 }); };
  bed(-27.4, -18, 64.4, 85.4); bed(-8.8, 27.6, 63.8, 84.8);
  land("lawn", [[-54.8, 52], [-37.2, 51.6], [-37, 62.6], [-32, 63], [-32, 84], [-36, 86], [-55, 86.4]], WALK + 0.05, { k: 41 });
  land("plaza", [[37.4, 12.8], [98.8, 11], [99.6, 59.6], [37.9, 61.2]], PLAZA);
  /*
   * The sunken court beside the tower. The map shows whatever is below y = 0 through its own ground, so the court is drawn
   * at grade inside a raised wall: shaded grass, a band of shadow under the south and east walls, steps at the north end.
   */
  { const [cu, cv] = toUV([48.4, 36.6]), a = 5.6, b = 12.4, r = { u0: cu - a, u1: cu + a, v0: cv - b, v1: cv + b };
    for (const w of ring(r)) box("curb", w, 0, w.L, 0.05, 0.62, -0.4, 0, "lr");
    area("lawn", [[r.u0 + 0.4, r.v0 + 5.4], [r.u1 - 2.2, r.v0 + 5.4], [r.u1 - 2.2, r.v1 - 2], [r.u0 + 0.4, r.v1 - 2]], 0.18, { k: 41 });
    area("shade", [[r.u1 - 2.2, r.v0 + 5.4], [r.u1 - 0.4, r.v0 + 5.4], [r.u1 - 0.4, r.v1 - 0.4], [r.u0 + 0.4, r.v1 - 0.4], [r.u0 + 0.4, r.v1 - 2], [r.u1 - 2.2, r.v1 - 2]], 0.18);
    for (let i = 0; i < 4; i++) block(i ? "walk" : "plaza", r.u0 + 0.4, r.u1 - 0.4, r.v0 + 0.4 + i * 1.25, r.v0 + 1.65 + i * 1.25, 0.05, 0.54 - i * 0.09, "dlr");
    for (const v of [[cv - 11.8, cv - 6.4], [cv + 6.2, cv + 11.6]]) { const u0 = r.u0 - 5.4, u1 = r.u0 - 1.4;       // two light wells against the tower, under gratings
      for (const w of ring({ u0, u1, v0: v[0], v1: v[1] })) box("curb", w, 0, w.L, 0.05, 0.55, -0.3, 0, "lr");
      area("backing", [[u0 + 0.3, v[0] + 0.3], [u1 - 0.3, v[0] + 0.3], [u1 - 0.3, v[1] - 0.3], [u0 + 0.3, v[1] - 0.3]], 0.28);
      for (let i = 1; i < 9; i++) block("unitdark", u0 + 0.3, u1 - 0.3, v[0] + i * 0.6 - 0.04, v[0] + i * 0.6 + 0.04, 0.38, 0.45, "dlr"); } }
  bed(60, 66.2, 18, 30, "soil", 0.6); bed(81, 93.6, 23.2, 33, "soil", 0.6); bed(69.6, 85.2, 45, 54.6, "soil", 0.6);
  for (const [x, z] of [[56.4, 20], [56.4, 40], [70, 24], [77.6, 28], [90, 40], [96, 46], [66, 52], [-57, 30], [-57, 38], [-57, 46]]) { blockXZ("curb", x - 0.3, x + 0.3, z - 1.2, z + 1.2, 0.4, 0.58, ""); blockXZ("curb", x - 0.2, x + 0.2, z - 0.9, z - 0.6, 0.09, 0.4, "dt"); blockXZ("curb", x - 0.2, x + 0.2, z + 0.6, z + 0.9, 0.09, 0.4, "dt"); }
  // The walled ramp on Haddon: shading that deepens toward the closed end, not a hole
  { land("walk", box4(35, 84, 81.6, 86), WALK + 0.05); land("curb", box4(48, 60, 81.6, 86), WALK + 0.09); land("unitdark", box4(35.4, 48, 81.6, 86), WALK + 0.09); blockXZ("curb", 34.6, 84, 81.1, 81.5, 0.05, 0.95); blockXZ("curb", 34.6, 84, 86.1, 86.5, 0.05, 0.95); blockXZ("curb", 34.6, 35, 81.5, 86.1, 0.05, 0.95); }

  // The ground round the gym
  paved([[-60, -19.7], [-26, -18.5], [30, -17.9], [30, -20.4], [113, -21.6], [114.6, -178], [117, -178], [118.2, -100], [119.2, -26], [116, -21.4], [113, -23.4], [30, -23], [30, -25.4], [-29.4, -23.7], [-29.6, -26], [-60, -24.6]].filter((_, i) => i !== 9 && i !== 7 && i !== 8 && i !== 6 && i !== 5));
  paved([[113, -23.8], [118.8, -24], [116.8, -100], [115.6, -177.6], [113.2, -177.6], [114.4, -100], [116, -26.4], [113, -26.2]]);
  paved([[-63.2, -25], [-60, -25], [-60.6, -66], [-50, -68.6], [-44, -66.8], [48, -67.8], [48, -63.4], [63, -63.6], [63, -69.6], [-12, -69.6], [-12, -75.6], [-39.4, -75.6], [-51.4, -87.6], [-52, -105], [-56, -105], [-56, -161], [-54, -161], [-54, -181], [-43, -193], [-14, -193.8], [-14, -195.8], [-62, -195.6], [-62.6, -150], [-62.2, -88]]);
  blockXZ("gymbrick", -42.6, -42.2, -61, -26, 0.05, 2.2); blockXZ("gymbrick", -42.2, -30.6, -26.4, -26, 0.05, 2.2);          // the garden wall west of the gym
  blockXZ("gymbrick", -41.4, -33.2, -56.6, -52.6, 0.05, 2.9); blockXZ("gravel", -41.6, -33, -56.8, -52.4, 2.9, 3.1, "");   // and its small shed

  // The worn courts east of the gym
  { land("court", box4(75.6, 101.4, -58.6, -32), WALK + 0.05); const L = (p) => stripe(p, WALK + 0.1, 0.06), r = (a, b, c, d) => L([[a, c], [b, c], [b, d], [a, d], [a, c]]);
    for (const x of [77.4, 89.6]) { r(x, x + 10, -57.2, -33.4); L([[x + 1.4, -57.2], [x + 1.4, -33.4]]); L([[x + 8.6, -57.2], [x + 8.6, -33.4]]); L([[x + 1.4, -51.7], [x + 8.6, -51.7]]); L([[x + 1.4, -38.9], [x + 8.6, -38.9]]); L([[x + 5, -51.7], [x + 5, -38.9]]); } }

  // ---------- 12. the ball field ----------
  const RIM = [[-42, -192.4], [13.4, -193.4], [15.4, -191], [15.4, -177.6], [22, -174.8], [30, -169.6], [38, -161.6], [44, -152.4], [48.6, -141], [51, -129], [52, -112], [52.4, -77.2], [-39.2, -75.9], [-50.6, -87.6], [-51.2, -118.6], [-55.2, -119.4], [-55.2, -147], [-53, -148], [-52.8, -181]];
  const GREEN = [[-49.6, -175.4], [-37, -176.4], [-34, -183], [-26, -188.6], [11.2, -188.8], [11.2, -175.2], [18, -171.6], [26.6, -166], [34, -158.4], [39.6, -149.6], [43.8, -139.4], [46.2, -128], [47, -112], [47.4, -80.2], [-38, -79.8], [-48.6, -90], [-49.4, -120]];
  land("track", RIM, 0.13); land("turf", GREEN, 0.18, { k: 53 });
  // Red infill where the bases, mounds and bullpens are
  for (const [x, z, r] of [[-31.4, -172, 2.4], [-24, -181, 2.5], [-40, -163.6, 2.4], [-23.4, -163.8, 2.4], [-39.2, -87.8, 3.4], [-13.2, -90, 3], [-13.6, -114.6, 3.2], [-38.6, -114.8, 3], [-27, -101.4, 2.8], [-8, -187.6, 1.1], [5, -187.6, 1.1], [22, -82.6, 2.2], [40, -83.2, 2.7]]) disc("dirt", x, z, r, 0.22);
  const LN = 0.26, s = (...p) => stripe(p, LN);
  s([-40.8, -180.6], [-39, -89]); s([-38, -88], [47.4, -89.9]); s([-40, -180.8], [15, -181.8]); s([-35.4, -114.8], [-17, -115]); s([-13, -111.4], [-12.8, -93.4]); s([-25, -87.4], [-12, -87.8]);
  stripe(arc(-31.4, -171.4, 18, -34, 118), LN); stripe(arc(-27.4, -101.2, 29.2, -114, 22, 28), LN); stripe(arc(-31.4, -172, 2.5, 0, 360, 20), LN, 0.07);
  for (const [x, z] of [[-42, -182], [-39.6, -87.4]]) for (const [dx, dz] of [[-1.5, 0], [1.5, 0]]) stripe([[x + dx - 0.6, z - 0.9], [x + dx + 0.6, z - 0.9], [x + dx + 0.6, z + 0.9], [x + dx - 0.6, z + 0.9], [x + dx - 0.6, z - 0.9]], LN, 0.05);
  for (const [x, z] of [[-24, -181], [-40, -163.6], [-23.4, -163.8], [-13.2, -90], [-13.6, -114.6], [-38.6, -114.8], [-31.4, -172], [-27, -101.4]]) blockXZ("line", x - 0.22, x + 0.22, z - 0.22, z + 0.22, 0.22, 0.32);
  // Goals: white frames with nets, where the aerial shows them
  for (const [x, z, dx, dz] of [[-25, -184.6, 1, 0], [-44, -164.6, 0, 1], [-44.6, -112, 0, 1], [-15, -83, 1, 0]]) {
    const w = 2.4, a = [x - dx * w, z - dz * w], b = [x + dx * w, z + dz * w], back = z < -183 ? [0, -1.4] : dz ? [-1.4, 0] : [0, 1.4], c = [a[0] + back[0], a[1] + back[1]], d = [b[0] + back[0], b[1] + back[1]];
    const pole = ([px, pz], h) => { const [u, v] = toUV([px, pz]); post(u, v, 0.1, 0.18, h, "line"); }; pole(a, 2.2); pole(b, 2.2); pole(c, 1.1); pole(d, 1.1);
    const W = wall(toUV(a), toUV(b)); box("line", W, 0, W.L, 2.1, 2.2, -0.05, 0.05); const K = wall(toUV(c), toUV(d)); face("mesh", K, 0, K.L, 0.2, 1.1, 0);
  }
  // Fences: a post every 3 m or so, a top rail and a faint mesh
  const fence = (pts, h, step = 3.2, m = "metal") => { for (let i = 1; i < pts.length; i++) { const w = wall(toUV(pts[i - 1]), toUV(pts[i])), n = Math.max(1, Math.round(w.L / step)); face("mesh", w, 0, w.L, 0.1, h - 0.04, 0); bar("rail", m, w, 0, w.L, h - 0.07, h, -0.04, 0.04); for (let j = i > 1 ? 1 : 0; j <= n; j++) { const p = w.at(j * w.L / n, 0); post(p[0], p[2], h > 4 ? 0.2 : 0.09, 0.05, h, m); } } };
  fence([[-10, -194], [13.8, -194], [16, -191.2], [16, -178], [22.4, -175.3], [30.5, -170], [38.6, -162], [44.6, -152.7], [49.2, -141.2], [51.6, -129], [52.6, -112], [53, -76.7], [-8, -75.4]], 2.4);
  fence([[-8, -75.4], [-28, -75.3], [-39.6, -75.3], [-51.2, -87.2], [-51.7, -104]], 8, 6.2, "unitdark"); fence([[-53.4, -162], [-53.5, -181.4], [-42.4, -193], [-26, -193.6], [-10, -194]], 8, 6.2, "unitdark");
  fence([[-55.8, -119.6], [-55.8, -147.4]], 2.4);
  fence([[65, -30.4], [103, -31], [103.4, -60], [65, -61]], 3);
  // Dugouts, the roofed stand and bleachers along Western
  const dugout = (x0, x1, z0, z1) => { blockXZ("metal", x0 - 0.2, x1 + 0.2, z0 - 0.2, z1 + 0.2, 2.4, 2.6, ""); const alongX = x1 - x0 > z1 - z0; if (alongX) blockXZ("gymbrick", x0, x1, z1 - 0.3, z1, 0.09, 2.4, "dt"); else blockXZ("gymbrick", x0, x0 + 0.3, z0, z1, 0.09, 2.4, "dt"); for (const x of [x0 + 0.1, x1 - 0.1]) for (const z of [z0 + 0.1, z1 - 0.1]) { const [u, v] = toUV([x, z]); post(u, v, 0.12, 0.09, 2.4, "unitdark"); } if (alongX) blockXZ("unit", x0 + 0.6, x1 - 0.6, z1 - 0.9, z1 - 0.5, 0.45, 0.55, ""); else blockXZ("unit", x0 + 0.5, x0 + 0.9, z0 + 0.6, z1 - 0.6, 0.45, 0.55, ""); };
  dugout(-55.6, -52.6, -118.6, -105.4); dugout(-56.4, -53.4, -161, -148.6); dugout(-28.8, -16, -76.5, -74.1); dugout(-23.6, -11, -197 + 2.1, -194.4 + 1.4 - 0.4);
  const stand = (x0, z0, len, rows, turnTo) => { for (let r = 0; r < rows; r++) { const y = 0.42 + r * 0.4, o = r * 0.72; if (turnTo === "e") { blockXZ("metal", x0 - o - 0.32, x0 - o, z0, z0 + len, y, y + 0.07, ""); blockXZ("unitdark", x0 - o - 0.3, x0 - o - 0.24, z0 + 0.1, z0 + len - 0.1, 0.09, y, "dt"); } else { blockXZ("metal", x0, x0 + len, z0 + o, z0 + o + 0.32, y, y + 0.07, ""); blockXZ("unitdark", x0 + 0.1, x0 + len - 0.1, z0 + o + 0.24, z0 + o + 0.3, 0.09, y, "dt"); } } };
  stand(-54.6, -102, 12, 6, "e"); stand(-54.6, -178, 13, 6, "e"); stand(-37, -73.4, 14, 4, "n");
  // Light poles: a mast, a crossarm and two rows of lamps, turned to the field
  for (const [x, z, a] of [[-22, -73.4, 0], [27, -74.4, 0], [50.4, -140, 1.35], [54.2, -118, 1.5], [-58.4, -164, -1.57], [-58.4, -103.4, -1.57]]) {
    const [u, v] = toUV([x, z]); put("mast", "metal", [u, 9, v], [0.36, 18, 0.36]);
    for (const y of [16.6, 17.7]) { put("strut", "metal", [u, y, v], [3.6, 0.12, 0.14], a); for (let i = -2; i <= 2; i++) put("tile", "lamp", [u + i * 0.72 * Math.cos(a) - 0.18 * Math.sin(a), y + 0.02, v - i * 0.72 * Math.sin(a) - 0.18 * Math.cos(a)], [0.5, 0.42, 0.2], a); }
  }
  { const [u, v] = toUV([-57.6, 58]); put("mast", "metal", [u, 6, v], [0.2, 12, 0.2]); }     // the flagpole, bare

  // ---------- trees: where the aerial shows crowns ----------
  const TREES = [[-57, 60, 4], [-57, 68, 4.4], [-51, 62, 4.6], [-60, 76, 3.8], [-52, 74, 4.8], [-44, 60, 3.6], [-45, 68, 4.4], [-37, 68, 4], [-44, 78, 4.6], [-52, 83, 4.2], [-37, 77, 4], [-51, 13, 3.8], [-43, 18, 3.8], [-6, 4.6, 3], [5, 5.4, 3], [36, 6, 4], [44, 8, 3.4], [55, 7, 3.6], [64, 6.4, 3.4], [77, 7, 3.4], [84, 6, 3.8], [92, 9, 4.6], [100, 10, 4.8], [104, 15, 4.2], [47, -1.6, 2.6], [59, -1.8, 2.8], [87, -2, 2.8], [12, -1, 2.2], [53.6, 17, 3.4], [62.8, 24, 3], [78, 19.4, 3.4], [87, 27, 3.8], [100, 30, 3.6], [107, 38, 4.6], [111, 32, 4], [104, 48, 3.8], [110, 54, 4.6], [104, 58, 4], [80, 47.6, 5], [74, 50, 3], [64, 41, 3.6], [47, 56.6, 4], [56, 57, 4.2], [66, 58, 4], [36, 66, 4], [46, 68, 3.2], [78, 64, 4], [90, 62, 4.4], [100, 60, 4], [70, 68, 3.6], [6, 68, 2.8], [113, 80, 4],
    [-55, -32, 5], [-52, -42, 5], [-54, -52, 4.8], [-47, -34, 4], [-46, -48, 4.6], [-46, -60, 4], [-36.4, -35, 3.6], [-36, -45, 3.6], [66.6, -32, 4], [68, -42, 4.2], [67.6, -52, 4.4], [70, -61.6, 4], [55, -21, 2.8], [66, -19.6, 3], [77, -20, 3], [46, -20.6, 2.6], [88, -26.6, 4], [98, -26, 4], [107, -34, 4.8], [109, -44, 4.6], [107, -54, 4.8], [58, -72, 4.4], [-2, -66, 3.6], [11, -72, 4], [-58, -72, 4], [112, -70, 4], [111, -84, 3.8], [112, -140, 4.2], [109, -131, 4], [111, -165, 4.4], [104, -172, 3.8], [83, -66, 3.8], [96, -66, 3.8],
    [-63.4, -84, 3.4], [-63.8, -98, 3.6], [-63.6, -110, 3], [-64, -128, 3.4], [-64, -141, 3.6], [-64, -159, 3.2], [-64, -176, 3.6]];
  const G3 = [0x5f7a45, 0x6b8549, 0x567044, 0x74894d];
  TREES.forEach(([x, z, r], i) => {
    const [u, v] = toUV([x, z]), h = r * (1.9 + rnd(i, 1) * 0.5), low = h * 0.34;
    put("trunk", "trunk", [u, (low + r * 0.7) / 2, v], [0.3 + r * 0.035, low + r * 0.7, 0.3 + r * 0.035]);
    for (let b = 0; b < (r < 3.7 ? 2 : 3); b++) { const a = rnd(i, 3) * 6.28 + b * 2.1, o = b ? r * 0.42 : r * 0.12, q = r * (b ? 0.66 : 0.82), c = new THREE.Color(G3[Math.floor(rnd(i, 2) * 4)]).multiplyScalar(0.92 + 0.1 * b + rnd(i, b, 4) * 0.1); put("blob", "leaf", [u + Math.cos(a) * o, low + r * (b ? 0.62 + b * 0.14 : 1.05), v + Math.sin(a) * o], [q, q * 0.84, q], a, c); }
  });
  // Shrubs in the planters and along the gym
  for (let i = 0; i < 46; i++) { const [x, z] = i < 10 ? [61 + rnd(i, 1) * 4, 19 + rnd(i, 2) * 10] : i < 24 ? [82.4 + rnd(i, 1) * 9.8, 24.4 + rnd(i, 2) * 7.4] : i < 38 ? [71 + rnd(i, 1) * 12.8, 46.4 + rnd(i, 2) * 6.8] : [31 + (i - 38) * 4, -25.2 + 0.2 * rnd(i, 3) - 0.0], [u, v] = toUV([x, i < 38 ? z : z + 0.9]), q = 0.55 + rnd(i, 4) * 0.4; put("blob", "leaf", [u, (i < 38 ? 0.45 : 0.05) + q * 0.5, v], [q, q * 0.75, q], i, new THREE.Color(G3[i % 4]).multiplyScalar(0.88)); }

  // ---------- meshes: one per material, and one per repeated part; the grid's turn is baked in ----------
  const place = ([u, y, v]) => { const [x, z] = toXZ(u, v); return [x, y, z]; };
  for (const [name, list] of Object.entries(bags)) {
    if (!list.length) continue;
    const pos = new Float32Array(list.length * 3), nor = new Float32Array(list.length * 3), uv = new Float32Array(list.length * 2), col = mats[name].vertexColors ? new Float32Array(list.length * 3) : null;
    list.forEach(([p, t, n, c], i) => { pos.set(place(p), i * 3); nor.set(place([n.x, n.y, n.z]), i * 3); uv.set(t, i * 2); if (col) col.set(c, i * 3); });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); if (col) g.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const m = new THREE.Mesh(g, mats[name]); m.name = `clemente-${name}`; m.castShadow = m.receiveShadow = !mats[name].transparent; root.add(m);
  }
  // Unit shapes. Those that stand on a wall start at their back (z = 0) and leave the hidden back face out
  const pick = (g, drop) => { const q = g.toNonIndexed(), keep = []; for (let f = 0; f < 6; f++) if (!drop.includes(f)) for (let i = 0; i < 6; i++) keep.push(f * 6 + i); const o = new THREE.BufferGeometry(); for (const [k, n] of [["position", 3], ["normal", 3], ["uv", 2]]) { const a = q.getAttribute(k).array, b = new Float32Array(keep.length * n); keep.forEach((v, i) => { for (let j = 0; j < n; j++) b[i * n + j] = a[v * n + j]; }); o.setAttribute(k, new THREE.BufferAttribute(b, n)); } return o; };
  const cube = () => new THREE.BoxGeometry(1, 1, 1), onWall = () => cube().translate(0, 0, 0.5);        // faces: +x -x +y -y +z -z
  const SHAPES = {
    pane: () => new THREE.PlaneGeometry(1, 1), post: () => pick(cube(), [2, 3]), tile: cube, strut: cube,
    panel: () => { const g = pick(onWall(), [5]), uv = g.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2.15, uv.getY(i) * 0.3); return g; },
    rail: () => pick(onWall(), [0, 1, 5]), upright: () => pick(onWall(), [2, 3, 5]),
    can: () => new THREE.CylinderGeometry(0.5, 0.5, 1, 10), mast: () => new THREE.CylinderGeometry(0.3, 0.5, 1, 8), trunk: () => new THREE.CylinderGeometry(0.35, 0.55, 1, 6, 1, true), blob: () => new THREE.IcosahedronGeometry(1, 1),
  };
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), QL = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), OUT = new THREE.Vector3(0, 0, 1), TURN = Math.atan2(SIN, COS);
  for (const [key, list] of Object.entries(inst)) {
    const [kind, name] = key.split("|"); let geo = SHAPES[kind]();
    if (mats[name].vertexColors) geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(geo.getAttribute("position").count * 3).fill(1), 3));
    const m = new THREE.InstancedMesh(geo, mats[name], list.length); m.name = `clemente-${kind}-${name}`;
    list.forEach(({ pos, size, turn, color, lean }, i) => {
      Q.setFromAxisAngle(UP, turn + TURN); if (lean) Q.multiply(QL.setFromAxisAngle(OUT, lean));
      M.compose(new THREE.Vector3(...place(pos)), Q, new THREE.Vector3(...size)); m.setMatrixAt(i, M); if (list.some === undefined || color) m.setColorAt(i, color);
    });
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.castShadow = kind !== "pane"; m.receiveShadow = true; root.add(m);
  }
  return root;
}
