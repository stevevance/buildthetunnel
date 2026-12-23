// 135 N. Desplaines St, West Loop, Chicago: the nine-story apartment building under construction at the south-east corner of
// Desplaines and Randolph Sts, for Chicago Cityscape's Real-Time Development Map. The building and its own sidewalks only.
//
// City permit 101044816 (January 13, 2026; revised by 101081242, May 27, 2026): 9 stories with a roof deck, 50 homes on floors
// 2 to 9 (14 of them efficiencies), ground-floor shop, one loading and three indoor parking spaces. Developer Continuum Real
// Estate Brokers (Rogers Park Holdings LLC), architect Axios Architects & Consultants, contractor Chicago Common Partners.
// Drawn FINISHED, from the architect's site plan and floor plans (published April 2023) and renderings (March 2023).
//
// Local metres: x east, y up, z south; y = 0 is the ground floor. Drawn in feet in the building's own frame: u east from the
// Desplaines St front, v south from the Randolph St front, h up; the frame is turned 0.85 degrees with the lot.
//
//   PRINTED: 84'-2" by 75'-4" in plan, on a lot of 86.03 by 75.92 ft. Lot: Cook County's 2025 parcels 17-09-331-001 and -002.
//   SCALED from the plans (about 0.3 ft either way): every opening, pier and balcony, the notch over the one-story south-east
//     corner, the ninth floor's outline, decks, pergola; planters, trees, driveway, curbs and racks.
//   FROM THE RENDERINGS, by solving their cameras against the plan (about 2 ft either way at the top): floors 11'-4" apart, the
//     second at 18.3 ft, the parapet's top at 104.5 ft; stone frames, window bars, colors.
//   ASSUMED: the ninth floor's height (12 ft), looks and overrun, which no picture shows; the south and east walls' brick; deck
//     furniture, roof units, curtains, plant species.
//
// 25,814 triangles, 27 materials. Sources and notes: 135-n-desplaines.md. No textures come from photographs or renderings.

const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070, FT = 0.3048;
export const DESPLAINES_135_CENTRE = [-87.6439048, 41.8842236];             // the middle of the lot
export const DESPLAINES_135_BBOX = [-87.64417, 41.88409, -87.64370, 41.88440];   // [west, south, east, north]
const TURN = 0.85 * Math.PI / 180, W = 84.17, D = 75.33, NV = 39.5, EU = 74.17;   // EU, NV: the notch in the upper floors' south-east corner

const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = [(-W / 2 * CT - D / 2 * ST) * FT, (W / 2 * ST - D / 2 * CT) * FT];
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];
const LOT = [[-0.7, 0], [85.1, 0], [85.1, 75.9], [-0.7, 75.9]];

// The lot, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function desplaines135Site(origin = DESPLAINES_135_CENTRE) {
  const cx = (DESPLAINES_135_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - DESPLAINES_135_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const desplaines135BuildingFootprints = desplaines135Site;            // the name the Development Map's list uses

// ---- heights, feet
const F = [0, 0, 18.3]; for (let n = 3; n <= 9; n++) F[n] = 18.3 + (n - 2) * 11.33;   // F[n]: the nth floor
const HEAD = F[9] - 0.9, DECK = F[9] + 0.9, TOP = 104.5, PH = DECK + 12;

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
function quad(T, a, b, c, d, n, uvs) {                                        // a-b-c-d facing n; uvs default to metres on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0] * FT, v[2] * FT];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [(v[0] * tx + v[2] * tz) * FT, v[1] * FT]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "") {                          // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  [x0, x1] = [Math.min(x0, x1), Math.max(x0, x1)]; [z0, z1] = [Math.min(z0, z1), Math.max(z0, z1)];
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function beam(T, a, b, w, h = w) {                                            // a square-section member from a to b
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s = unit(cross(d, ref)), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * h / 2);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
  quad(T, c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1), neg(d)); quad(T, c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1), d);
}
// A wall's own frame from plan point a to b: at(s, y, out) is s feet along it, y up, `out` feet in front of it
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1], 0, -d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o];
  return { L, n, at,
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1, caps = true) => {                         // a box standing off the wall from o0 to o1; caps: its top and bottom
      const t = [d[0], 0, d[1]], m = t.map((v) => -v);
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m); quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t);
      if (caps) { quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]); quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]); }
    } };
}

export function buildDesplaines135({ THREE, origin = DESPLAINES_135_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "135-n-desplaines";
  group.position.set((DESPLAINES_135_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - DESPLAINES_135_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "135-n-desplaines-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  const canvasTex = (w, h, draw, rx = 1, ry = 1) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const BAR = "#2a2624";
  // One floor of one window bay, four versions side by side. panes: [left, right, split] as shares of the bay; split "low" is an
  // opening sash at the bottom, "high" a transom, "door" a glass door under one. Bars are painted, so they don't shimmer from afar.
  const NV4 = 4;
  const bayTex = (feet, panes, seed) => canvasTex(1024, 256, (g) => {
    const r = rng(seed), w = 256, px = w / feet;
    for (let i = 0; i < NV4; i++) {
      const x0 = i * w, v = g.createLinearGradient(0, 0, 0, 256), k = 0.94 + r() * 0.14;
      v.addColorStop(0, shade(0x8494a8, k)); v.addColorStop(0.5, shade(0x9fb0bf, k)); v.addColorStop(1, shade(0x748796, k));
      g.fillStyle = v; g.fillRect(x0, 0, w, 256);
      g.fillStyle = "rgba(30,34,40,.28)"; g.fillRect(x0 + w * r() * 0.5, 60, w * 0.3, 196);                       // a dark room behind
      for (const side of [0, 1]) if (r() < 0.75) { const cw = w * (0.07 + r() * 0.1), cx = side ? x0 + w - cw : x0; g.fillStyle = "rgba(232,230,224,.55)"; g.fillRect(cx, 0, cw, 256); }   // curtains
      if (r() < 0.3) { g.fillStyle = "rgba(232,230,224,.5)"; g.fillRect(x0, 0, w, 40 + r() * 60); }
      g.fillStyle = BAR;
      const b = Math.max(4, 0.26 * px);
      for (const [a, c, split] of panes) {
        const xa = x0 + a * w, xc = x0 + c * w;
        g.fillRect(xa - b / 2, 0, b, 256); g.fillRect(xc - b / 2, 0, b, 256);
        if (split === "low") g.fillRect(xa, 196, xc - xa, 7);
        if (split === "high" || split === "door") g.fillRect(xa, 44, xc - xa, 7);
        if (split === "door") { g.fillRect(xa, 44, b * 1.9, 212); g.fillRect(xc - b * 1.9, 44, b * 1.9, 212); g.fillRect(xa, 236, xc - xa, 20); g.fillRect(xa, 44, xc - xa, 18); }
      }
      g.fillRect(x0, 0, w, 7); g.fillRect(x0, 249, w, 7); g.fillRect(x0, 0, 3, 256); g.fillRect(x0 + w - 3, 0, 3, 256);
    }
  });
  const brickTex = (hex, seed, vary) => canvasTex(512, 512, (g) => {          // Norman brick, 12 by 2 2/3 in with joints: 6 by 27 to a 1.83 m tile
    const r = rng(seed); g.fillStyle = shade(hex, 0.8); g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 27; j++) for (let i = -1; i < 6; i++) { g.fillStyle = shade(hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 85.33 + (j % 2) * 42.7 + 1, j * 18.96 + 1.5, 83, 16); }
  }, 1 / 1.83, 1 / 1.83);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.76); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, 1 / w, 1 / w);
  const deckTex = canvasTex(256, 256, (g) => { const r = rng(5); g.fillStyle = "#8f8b85"; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = shade(0xb9b4ab, 0.92 + r() * 0.16); g.fillRect(i * 64 + 1, j * 64 + 1, 62, 62); } }, 1 / 2.4, 1 / 2.4);
  const plankTex = (hex, seed) => canvasTex(128, 128, (g) => { const r = rng(seed); for (let i = 0; i < 8; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.24); g.fillRect(0, i * 16, 128, 16); g.fillStyle = "rgba(40,28,18,.45)"; g.fillRect(0, i * 16, 128, 1.5); } }, 1 / 1.2, 1 / 1.2);
  const shopTex = canvasTex(128, 256, (g) => {                                // one light of the storefront: frosted glass under a transom
    const v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, "#a9b8be"); v.addColorStop(1, "#c3cdcf"); g.fillStyle = v; g.fillRect(0, 0, 128, 256);
    g.fillStyle = BAR; g.fillRect(0, 0, 4, 256); g.fillRect(124, 0, 4, 256); g.fillRect(0, 56, 128, 7); g.fillRect(0, 0, 128, 7); g.fillRect(0, 249, 128, 7);
  });
  const garageTex = canvasTex(256, 256, (g) => {                              // the overhead door: 4 by 7 glass panels in dark frames
    for (let j = 0; j < 7; j++) { const y = j * 256 / 7; g.fillStyle = j < 2 ? "#93a2a8" : "#a9b7bb"; g.fillRect(0, y, 256, 37); g.fillStyle = BAR; g.fillRect(0, y - 2, 256, 6); }
    g.fillStyle = BAR; for (let i = 0; i <= 4; i++) g.fillRect(i * 64 - 3, 0, 6, 256); g.fillRect(0, 250, 256, 6);
  });
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const signTex = canvasTex(256, 128, (g) => { g.clearRect(0, 0, 256, 128); g.fillStyle = "#17130f"; g.font = "600 120px Helvetica, Arial, sans-serif"; g.textBaseline = "middle"; g.textAlign = "center"; g.fillText("135", 128, 68, 250); });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const glassy = (name, tex) => mat(name, 0x8fa2b2, tex, { roughness: 0.5, metalness: 0.05, ...(tex ? { emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.2 } : {}) });
  const see = (opacity) => ({ transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false, roughness: 0.5, metalness: 0.1 });
  // panes run left to right seen from outside
  glassy("glassCornerW", bayTex(11.9, [[0, 0.35, "low"], [0.35, 0.68, "high"], [0.68, 1, "low"]], 11));
  glassy("glassCornerN", bayTex(20.9, [[0.15, 0.33, "low"], [0.33, 0.5, "door"], [0.5, 0.67, "high"], [0.67, 0.84, "high"], [0, 0.15, "low"], [0.84, 1, "low"]], 12));
  glassy("glassBay", bayTex(16.4, [[0, 0.2, "low"], [0.2, 0.4, "high"], [0.4, 0.6, "door"], [0.6, 0.8, "high"], [0.8, 1, "low"]], 13));
  glassy("glassEast", bayTex(12, [[0, 0.25, "door"], [0.25, 0.5, "door"], [0.5, 0.75, "door"], [0.75, 1, "low"]], 14));
  glassy("glassWindow", bayTex(4.7, [[0, 1, "low"]], 15));
  mat("frame", 0x37312d, null, { roughness: 0.6, metalness: 0.15 });          // dark bronze metal
  mat("rail", 0xa9bccb, null, see(0.42));
  mat("brick", 0x6b6972, brickTex(0x6b6972, 3, 0.24)); mat("stone", 0xddd6ca, speckle(0xddd6ca, 6, false, 1.4));
  mat("soffit", 0xb3a9a1, plankTex(0xb3a9a1, 21)); mat("wood", 0x9a6238, plankTex(0x9a6238, 8));
  mat("shop", 0xb6c3c7, shopTex, { roughness: 0.5, metalness: 0.05 }); mat("garage", 0x84949a, garageTex, { roughness: 0.55, metalness: 0.1 });
  mat("panel", 0x6d6b6b, speckle(0x6d6b6b, 16, true, 1.2), { roughness: 0.65, metalness: 0.15 });
  mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.7 });
  mat("sign", 0x17130f, signTex, { transparent: true, alphaTest: 0.4 });
  mat("deck", 0xb9b4ab, deckTex); mat("roof", 0xc9c8c3, speckle(0xc9c8c3, 4, false, 3)); mat("unit", 0xa9adad, null, { roughness: 0.65, metalness: 0.2 });
  mat("cushion", 0xe8e4da); mat("walk", 0xc2beb3, speckle(0xc2beb3, 7, true, 1.5)); mat("curb", 0xaaa69c); mat("drive", 0xb0aca3, speckle(0xb0aca3, 14, true, 3));
  mat("soil", 0x54483a); mat("bark", 0x5d4c3c);
  const leafy = hasDom ? { alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 } : { roughness: 1 };
  mat("leaf", 0x5d7f3b, leafTex(0x5d7f3b, 31), leafy); mat("leafB", 0x6d8a40, leafTex(0x6d8a40, 32), leafy);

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
    im.name = "135-n-desplaines-" + name; body.add(im); tris += T.p.length / 9 * places.length;
  };
  const part = (draw) => { const T = T0(); draw(T); return T; };
  // A level plate from a plan outline (and holes): its top, and its underside and edge if it has a thickness
  const plate = (m, ring, y, { t = 0, edge = m, under = m, holes = [], sides = true } = {}) => {
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), all = [ring, ...holes].flat(), tri = THREE.ShapeUtils.triangulateShape(V(ring), holes.map(V));
    const put = (T, h, n) => { for (const f of tri) { let [a, b, c] = f.map((i) => all[i]); if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) === (n > 0)) [b, c] = [c, b]; for (const q of [a, b, c]) { T.p.push(q[0], h, q[1]); T.u.push(q[0] * FT, q[1] * FT); } } };
    put(G(m), y, 1);
    if (t) { put(G(under), y - t, -1); if (sides) for (const [r, out] of [[ring, 1], ...holes.map((h) => [h, -1])]) ringWall(edge, r, y - t, y, out); }
  };
  const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
  const ringWall = (m, ring, y0, y1, out = 1) => {                            // the upright faces round a plan outline, facing out (or in)
    const s = area(ring) > 0 ? out : -out;
    ring.forEach((a, i) => { const b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 0.01) quad(G(m), [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [(b[1] - a[1]) / l * s, 0, -(b[0] - a[0]) / l * s]); });
  };
  const guard = (pts, y, h = 3.6) => {                                        // a glass guardrail with a dark top rail, along plan points
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [pts[i - 1], pts[i]], f = frame(a, b);
      f.flat(G("rail"), 0, f.L, y + 0.15, y + h - 0.12); f.bar(G("frame"), 0, f.L, y + h - 0.16, y + h, -0.08, 0.08);
    }
  };

  // ---------------------------------------------------------------- walls
  // A wall with openings [s0, s1, y0, y1]: brick around them, and their reveals `deep` feet into the wall
  const wall = (m, f, s0, s1, y0, y1, holes = [], deep = 0.95) => {
    const xs = [...new Set([s0, s1, ...holes.flatMap((h) => [h[0], h[1]])])].filter((x) => x >= s0 && x <= s1).sort((a, b) => a - b);
    for (let i = 1; i < xs.length; i++) {
      const [a, b] = [xs[i - 1], xs[i]], over = holes.filter((h) => h[0] < b - 1e-6 && h[1] > a + 1e-6).sort((p, q) => p[2] - q[2]);
      let y = y0;
      for (const h of over) { if (h[2] > y) f.flat(G(m), a, b, y, h[2]); y = Math.max(y, h[3]); }
      if (y < y1) f.flat(G(m), a, b, y, y1);
    }
    const d = [f.n[2], 0, -f.n[0]], back = d.map((v) => -v);                    // d: against the wall's own direction
    for (const [a, b, c, e] of holes) {
      if (a > s0 + 0.01) quad(G(m), f.at(a, c, 0), f.at(a, c, -deep), f.at(a, e, -deep), f.at(a, e, 0), back);
      if (b < s1 - 0.01) quad(G(m), f.at(b, c, 0), f.at(b, c, -deep), f.at(b, e, -deep), f.at(b, e, 0), d);
      quad(G(m), f.at(a, e, 0), f.at(b, e, 0), f.at(b, e, -deep), f.at(a, e, -deep), [0, -1, 0]);
      if (c > 0.1) quad(G(m), f.at(a, c, 0), f.at(b, c, 0), f.at(b, c, -deep), f.at(a, c, -deep), [0, 1, 0]);
    }
  };
  const vr = rng(135);
  // along a wall, s runs right to left as seen from outside, so the picture is turned round
  const pane = (f, m, s0, s1, y0, y1, o) => { const c = Math.floor(vr() * NV4), e = 0.002; f.flat(G(m), s0, s1, y0, y1, o, [[(c + 1) / NV4 - e, 0], [c / NV4 + e, 0], [c / NV4 + e, 1], [(c + 1) / NV4 - e, 1]]); };
  const N = frame([0, 0], [W, 0]), WW = frame([0, D], [0, 0]), E1 = frame([W, 0], [W, NV]), S1 = frame([W, NV], [EU, NV]), E2 = frame([EU, NV], [EU, D]), S2 = frame([EU, D], [0, D]);
  const w = (v) => D - v;                                                      // along the Desplaines St wall, from v
  const BOT = 17.2;                                                            // the stone frames' inner foot

  // A tall bay of glass, floors 2 to 8, with dark metal at each floor: cells [s0, s1, glass]
  const bay = (f, s0, s1, cells) => {
    for (let n = 2; n <= 8; n++) {
      for (const [a, b, m] of cells) pane(f, m, a, b, F[n] + 0.5, n === 8 ? HEAD : F[n + 1] - 1.6, -0.9);
      f.bar(G("frame"), s0, s1, n === 2 ? BOT : F[n] - 1.6, F[n] + 0.5, -0.9, -0.3);
    }
  };
  // A column of single windows with stone panels between
  const column = (f, s0, s1) => {
    for (let n = 2; n <= 8; n++) {
      pane(f, "glassWindow", s0, s1, F[n] + 0.6, F[n] + 9.6, -0.6);
      f.bar(G("stone"), s0 - 0.12, s1 + 0.12, n === 2 ? F[2] - 0.3 : F[n] - 1.73, F[n] + 0.6, -0.6, 0.18);
    }
  };
  const columnHole = (s0, s1) => [s0, s1, F[2] + 0.2, F[8] + 9.6];
  // A stone surround standing 0.5 ft off the brick: outer edge 2.1 ft outside [s0, s1]; at the building's corner it has no upright
  const SO = 0.5, RIM = 2.1;
  const surround = (f, s0, s1, y0, y1, { left = true, right = true, foot = true, ends = [0, 0] } = {}) => {
    const a = left ? s0 - RIM : s0 - ends[0], b = right ? s1 + RIM : s1 + ends[1];
    f.bar(G("stone"), a, b, y1, y1 + RIM, 0, SO); if (foot) f.bar(G("stone"), a, b, y0 - RIM * 0.9, y0, 0, SO);
    if (left) f.bar(G("stone"), a, s0, y0, y1, 0, SO, !foot); if (right) f.bar(G("stone"), s1, b, y0, y1, 0, SO, !foot);
  };

  // ---- Randolph St (north)
  const SH = 12.3, SB = 1.9;                                                   // the storefronts' head and sill
  wall("brick", N, 0, W, 0, TOP - 2, [[0, 20.9, SB, SH], [26, 29.9, 0, 9.2], [35.2, 51.4, SB, SH], [55.2, 59, 0, SH], [59, 77.2, SB, SH],
    [0, 20.9, BOT, HEAD], columnHole(26, 30), [35.2, 51.4, BOT, HEAD], [55.2, 77.2, BOT, HEAD]]);
  bay(N, 0.95, 20.9, [[0.95, 20.9, "glassCornerN"]]);
  bay(N, 35.2, 51.4, [[35.2, 51.4, "glassBay"]]);
  bay(N, 55.2, 77.2, [[55.2, 71.9, "glassBay"], [71.9, 77.2, "glassWindow"]]);
  column(N, 26, 30);
  surround(N, 0, 20.9, BOT, HEAD, { left: false, ends: [SO, 0] });
  surround(N, 35.2, 77.2, BOT, HEAD);
  // ---- Desplaines St (west)
  wall("brick", WW, 0, D, 0, TOP - 2, [[w(23.4), D, SB, SH], [w(28.3), w(24.9), 0, 10], [w(50.4), w(32.4), 0, SH], [w(70.8), w(52.4), 0, SH],
    [w(11.9), D, BOT, HEAD], columnHole(w(24.7), w(20)), [w(48.8), w(32.4), BOT, HEAD], [w(69.1), w(52.7), BOT, HEAD]]);
  bay(WW, w(11.9), w(0.95), [[w(11.9), w(0.95), "glassCornerW"]]);
  for (const v of [32.4, 52.7]) bay(WW, w(v + 16.4), w(v), [[w(v + 16.4), w(v), "glassBay"]]);
  column(WW, w(24.7), w(20));
  surround(WW, w(11.9), D, BOT, HEAD, { right: false });
  surround(WW, w(69.1), w(32.4), BOT, HEAD);
  box(G("frame"), 0, 0.95, SB, SH, 0, 0.95); box(G("frame"), 0, 0.95, BOT, HEAD, 0, 0.95);   // the corner posts
  // ---- the walls no picture shows: plain brick, with the plans' openings
  wall("brick", E1, 0, NV, 0, TOP - 2);
  wall("brick", S1, 0, W - EU, 15.5, TOP - 2, [columnHole(W - 81.5, W - 76.2)]); column(S1, W - 81.5, W - 76.2);
  wall("brick", E2, 0, D - NV, 15.5, TOP - 2, [[2.4, 14.4, BOT, HEAD], [20.6, 32.7, BOT, HEAD]]);
  for (const s of [2.4, 20.6]) bay(E2, s, s + 12.05, [[s, s + 12.05, "glassEast"]]);
  wall("brick", S2, 0, EU, 0, TOP - 2, [columnHole(EU - 54.8, EU - 49.6), columnHole(EU - 26.2, EU - 20.9)]);
  column(S2, EU - 54.8, EU - 49.6); column(S2, EU - 26.2, EU - 20.9);
  { // the one-story corner
    const e = frame([W, NV], [W, D]), s = frame([W, D], [EU, D]), y = 16.9;
    wall("brick", e, 0, e.L, 0, y); wall("brick", s, 0, s.L, 0, y);
    plate("roof", [[EU, NV], [W, NV], [W, D], [EU, D]], 16);
    box(G("stone"), W - 1, W + 0.15, y, y + 0.35, NV, D + 0.15); box(G("stone"), EU, W - 1, y, y + 0.35, D - 1, D + 0.15);
    quad(G("brick"), [W - 1, 16, NV], [W - 1, 16, D - 1], [W - 1, y, D - 1], [W - 1, y, NV], [-1, 0, 0]); quad(G("brick"), [EU, 16, D - 1], [W - 1, 16, D - 1], [W - 1, y, D - 1], [EU, y, D - 1], [0, 0, -1]);
  }

  // ---- the ground floor
  const shops = (f, s0, s1, y0, k) => { const c = (s1 - s0) / k; for (let i = 0; i < k; i++) f.flat(G("shop"), s0 + i * c, s0 + (i + 1) * c, y0, SH, -0.8, [[0, 0], [1, 0], [1, 1], [0, 1]]); };
  shops(N, 0.95, 20.9, SB, 6); shops(N, 35.2, 51.4, SB, 5); shops(N, 59, 77.2, SB, 5); shops(WW, w(23.4), w(0.95), SB, 7);
  N.flat(G("shop"), 55.2, 59, 0, SH, -0.8, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  N.flat(G("shop"), 26, 29.9, 0, 9.2, -0.8, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  WW.flat(G("shop"), w(28.3), w(24.9), 0, 10, -0.8, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  WW.flat(G("garage"), w(50.4), w(32.4), 0, SH, -0.8, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  for (const [f, a, b, l, r] of [[N, 0, 20.9, 0, 1], [N, 35.2, 77.2, 1, 1], [WW, w(23.4), D, 1, 0]]) {   // stone over and beside the storefronts
    f.bar(G("stone"), l ? a - 1.5 : f === N ? -0.4 : a, r ? b + 1.5 : b, SH, SH + 1.4, 0, 0.4);
    if (l) f.bar(G("stone"), a - 1.5, a, SB, SH, 0, 0.4); if (r) f.bar(G("stone"), b, b + 1.5, SB, SH, 0, 0.4);
  }
  { // the residential entrance, 3.9 ft back from the front, under a wood header
    const s0 = w(70.8), s1 = w(52.4), door = w(62.4), q = [[0, 0], [1, 0], [1, 1], [0, 1]];
    WW.flat(G("brick"), s0, door, 0, SH, -3.9); for (let i = 0; i < 3; i++) WW.flat(G("shop"), door + i * 3.33, door + (i + 1) * 3.33, 0, SH, -3.9, q);
    quad(G("brick"), WW.at(s0, 0, -0.95), WW.at(s0, 0, -3.9), WW.at(s0, SH, -3.9), WW.at(s0, SH, -0.95), [0, 0, -1]);
    quad(G("brick"), WW.at(s1, 0, -0.95), WW.at(s1, 0, -3.9), WW.at(s1, SH, -3.9), WW.at(s1, SH, -0.95), [0, 0, 1]);
    quad(G("wood"), WW.at(s0, SH, -0.95), WW.at(s1, SH, -0.95), WW.at(s1, SH, -3.9), WW.at(s0, SH, -3.9), [0, -1, 0]);
    plate("walk", [[0, 52.4], [3.9, 52.4], [3.9, 70.8], [0, 70.8]], 0.03);
    WW.bar(G("wood"), s0 + 0.02, s1 - 0.02, SH - 2.6, SH - 0.02, -0.6, -0.1);
    WW.flat(G("sign"), s0 + 1.4, s0 + 4.6, SH - 2.1, SH - 0.6, -0.06, [[1, 0], [0, 0], [0, 1], [1, 1]]);
  }
  N.bar(G("frame"), 23.2, 32.9, 10, 10.6, 0, 3); WW.bar(G("frame"), w(29.6), w(25.1), 10.5, 11, 0, 2.6);   // canopies the site plan shows
  for (const [f, s] of [[N, 24.4], [N, 31.6], [N, 53.3], [WW, w(29.6)], [WW, w(31.4)], [WW, w(51.4)]]) { f.bar(G("frame"), s - 0.2, s + 0.2, 6.4, 8.6, 0, 0.4); }   // wall lamps

  // ---- balconies: dark metal, glass guards, two lamps underneath; drawn facing north from their back edge
  const balcony = (len, dep) => ({
    frame: part((T) => {
      box(T, 0, len, -1, -0.86, -dep, 0, "yZ"); box(T, 0, len, -1.05, 0.1, -dep, -dep + 0.35); box(T, 0, 0.35, -1.05, 0.1, -dep + 0.35, 0, "z"); box(T, len - 0.35, len, -1.05, 0.1, -dep + 0.35, 0, "z");
      box(T, 0, len, 3.4, 3.56, -dep, -dep + 0.16); box(T, 0, 0.16, 3.4, 3.56, -dep + 0.16, 0, "z"); box(T, len - 0.16, len, 3.4, 3.56, -dep + 0.16, 0, "z");
      for (const x of [0, len / 4, len / 2, len * 3 / 4, len - 0.14]) box(T, x, x + 0.14, 0.1, 3.4, -dep + 0.01, -dep + 0.13, "yY");
      for (const x of [0.01, len - 0.13]) box(T, x, x + 0.12, 0.1, 3.4, -0.2, -0.06, "yY");
    }),
    rail: part((T) => {
      quad(T, [0.14, 0.2, -dep + 0.07], [len - 0.14, 0.2, -dep + 0.07], [len - 0.14, 3.4, -dep + 0.07], [0.14, 3.4, -dep + 0.07], [0, 0, -1]);
      for (const x of [0.07, len - 0.07]) quad(T, [x, 0.2, -dep + 0.13], [x, 0.2, -0.2], [x, 3.4, -0.2], [x, 3.4, -dep + 0.13], [x < 1 ? -1 : 1, 0, 0]);
    }),
    deck: part((T) => quad(T, [0.35, 0, -dep + 0.35], [len - 0.35, 0, -dep + 0.35], [len - 0.35, 0, 0], [0.35, 0, 0], [0, 1, 0])),
    soffit: part((T) => quad(T, [0.35, -0.9, -dep + 0.35], [len - 0.35, -0.9, -dep + 0.35], [len - 0.35, -0.9, 0], [0.35, -0.9, 0], [0, -1, 0])),
    light: part((T) => { for (const x of [0.28, 0.72]) box(T, len * x - 0.2, len * x + 0.2, -1, -0.92, -dep / 2 - 0.2, -dep / 2 + 0.2, "Y"); }),
  });
  const floors = [2, 3, 4, 5, 6, 7, 8], put = (key, len, dep, spots) => {
    const at = spots.flatMap(([u, v, r]) => floors.map((n) => [u, F[n] + 0.25, v, r]));
    for (const [m, T] of Object.entries(balcony(len, dep))) inst(`balcony-${key}-${m}`, m, T, at);
  };
  put("street", 16.6, 5.3, [[4.15, 0, 0], [35, 0, 0], [55.4, 0, 0], [0, 49.05, Math.PI / 2], [0, 69.15, Math.PI / 2]]);
  put("rear", 15.8, 5.3, [[EU, 39.95, -Math.PI / 2], [EU, 58.8, -Math.PI / 2]]);

  // ---------------------------------------------------------------- the roof and the ninth floor
  const L = [[0, 0], [W, 0], [W, NV], [EU, NV], [EU, D], [0, D]], IN = [[1, 1], [W - 1, 1], [W - 1, NV - 1], [EU - 1, NV - 1], [EU - 1, D - 1], [1, D - 1]];
  const OUT = [[-0.35, -0.35], [W + 0.35, -0.35], [W + 0.35, NV + 0.35], [EU + 0.35, NV + 0.35], [EU + 0.35, D + 0.35], [-0.35, D + 0.35]];
  plate("stone", OUT, TOP, { t: 2, holes: [IN] });                             // the stone coping
  ringWall("panel", IN, DECK - 0.4, TOP - 2, -1);                              // the parapet's inside
  const HOUSE = [[10.8, 12.9], [52.4, 12.9], [52.4, 43.6], [43.6, 43.6], [43.6, 49.1], [39.2, 49.1], [39.2, D - 1.02], [29.9, D - 1.02], [29.9, 61], [24.1, 61], [24.1, 51.7], [10.8, 51.7]];
  plate("roof", IN, DECK - 0.4);
  const decks = [[[1.02, 1.02], [52.2, 1.02], [52.2, 12.9], [10.8, 12.9], [10.8, 51.7], [1.02, 51.7]],
    [[52.4, 1.02], [W - 1.02, 1.02], [W - 1.02, NV - 1.02], [EU - 1.02, NV - 1.02], [EU - 1.02, D - 1.02], [55.8, D - 1.02], [55.8, 61.4], [39.2, 61.4], [39.2, 49.1], [43.6, 49.1], [43.6, 43.6], [52.4, 43.6]]];
  for (const r of decks) plate("deck", r, DECK, { t: 0.4 });
  { // the ninth-floor home, the lift lobby and the stair, in dark metal panels
    const [n, w9] = [frame(HOUSE[0], HOUSE[1]), frame(HOUSE[11], HOUSE[0])], h = DECK + 9;
    const nh = [[2.9, 8.9], [15.2, 27.6], [32.8, 38.2]], wh = [[51.7 - 47.2, 51.7 - 41.2], [51.7 - 34.6, 51.7 - 31.8], [51.7 - 23.7, 51.7 - 14.9]];
    const low = DECK - 0.4, sill = (i) => (i === 1 ? DECK + 0.1 : DECK + 1.6);
    wall("panel", n, 0, n.L, low, PH - 1, nh.map(([a, b], i) => [a, b, sill(i), h]), 0.5); nh.forEach(([a, b], i) => pane(n, i === 1 ? "glassEast" : "glassWindow", a, b, sill(i), h, -0.5));
    wall("panel", w9, 0, w9.L, low, PH - 1, wh.map(([a, b], i) => [a, b, i === 2 ? DECK + 0.1 : DECK + 1.6, h]), 0.5); wh.forEach(([a, b], i) => pane(w9, i === 2 ? "glassEast" : "glassWindow", a, b, i === 2 ? DECK + 0.1 : DECK + 1.6, h, -0.5));
    for (let i = 1; i < 11; i++) { const f = frame(HOUSE[i], HOUSE[i + 1]); f.flat(G("panel"), 0, f.L, low, PH - 1); }
    const lob = frame(HOUSE[3], HOUSE[4]); lob.bar(G("frame"), 1, 4.6, DECK, DECK + 7.6, 0, 0.12); lob.bar(G("light"), 2.2, 3.4, DECK + 8.2, DECK + 8.6, 0, 0.3);
    const eave = [[10.2, 12.3], [53, 12.3], [53, 44.2], [44.2, 44.2], [44.2, 49.7], [39.8, 49.7], [39.8, D - 0.4], [29.3, D - 0.4], [29.3, 61.6], [23.5, 61.6], [23.5, 52.3], [10.2, 52.3]];
    plate("roof", eave, PH, { t: 1, edge: "frame", under: "soffit" });
    box(G("panel"), 30, 39.1, PH, PH + 4, 48.6, 57, "y"); box(G("frame"), 29.7, 39.4, PH + 4, PH + 4.35, 48.3, 57.3);   // the lift's overrun
    for (const [x, z] of [[15, 20], [20, 40], [46, 18], [35, 30]]) box(G("unit"), x, x + 1.4, PH, PH + 1.8, z, z + 1.4, "y");   // vents
  }
  { // the pergola over the shared deck, and glass guards along the parapet's low spots and the units
    const y = DECK + 9;
    for (const u of [44.7, 53.6, 62.6, 71.6]) for (const v of [44.7, 55.6]) if (u > 45 || v > 45) box(G("frame"), u - 0.25, u + 0.25, DECK, y, v - 0.25, v + 0.25, "yY");
    for (const u of [53.6, 62.6, 71.6]) box(G("frame"), u - 0.25, u + 0.25, DECK, y, 38.7, 39.2, "yY");
    for (const v of [38.95, 47.3, 55.6]) box(G("frame"), 53, 72.6, y, y + 0.7, v - 0.25, v + 0.25);
    for (const v of [47.3, 55.6]) box(G("frame"), 44.4, 53, y, y + 0.7, v - 0.25, v + 0.25, "X");
    for (let u = 45.4; u < 72.5; u += 1.5) box(G("wood"), u - 0.12, u + 0.12, y + 0.7, y + 1.2, u < 53 ? 46.3 : 38.2, 56.4);
    guard([[39.4, 61.5], [55.7, 61.5], [55.7, D - 1.1]], DECK, 3.6); guard([[1.1, 51.8], [10.7, 51.8]], DECK, 3.6);
  }
  const clumps = [], cr = rng(19);
  const planter = (u0, u1, v0, v1, y, h, m = "frame", step = 2) => {            // a box of soil with shrubs
    box(G(m), u0, u1, y, y + h, v0, v0 + 0.4, "y"); box(G(m), u0, u1, y, y + h, v1 - 0.4, v1, "y"); box(G(m), u0, u0 + 0.4, y, y + h, v0 + 0.4, v1 - 0.4, "yzZ"); box(G(m), u1 - 0.4, u1, y, y + h, v0 + 0.4, v1 - 0.4, "yzZ");
    plate("soil", [[u0 + 0.4, v0 + 0.4], [u1 - 0.4, v0 + 0.4], [u1 - 0.4, v1 - 0.4], [u0 + 0.4, v1 - 0.4]], y + h - 0.25);
    const nu = Math.max(1, Math.round((u1 - u0 - 1) / step)), nv = Math.max(1, Math.round((v1 - v0 - 1) / step));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) clumps.push([u0 + 0.5 + (i + 0.5) * (u1 - u0 - 1) / nu + (cr() - 0.5) * 0.5, y + h - 0.45, v0 + 0.5 + (j + 0.5) * (v1 - v0 - 1) / nv + (cr() - 0.5) * 0.5, cr() * 6, 0.75 + cr() * 0.4]);
  };
  planter(49.2, 52.1, 1.4, 12, DECK, 2); planter(1.4, 10.5, 48.6, 51.4, DECK, 2);
  for (const [u, v] of [[56, 2], [66, 2], [76, 2]]) planter(u, u + 6, v, v + 2.4, DECK, 1.8);
  { // deck furniture and roof units: assumed
    const sofa = part((T) => { box(T, -3.4, 3.4, 0.5, 1.4, -1.3, 1.3); box(T, -3.4, 3.4, 1.4, 2.5, 0.7, 1.3, "y"); });
    inst("sofas", "cushion", sofa, [[62, DECK, 16, 0], [62, DECK, 8.4, Math.PI], [70, DECK, 12, -Math.PI / 2], [24, DECK, 8.4, 0]].map(([a, b, c, r]) => [a, b, c, r]));
    const table = part((T) => { box(T, -2.8, 2.8, 2.3, 2.5, -1.4, 1.4); for (const x of [-2.4, 2.4]) box(T, x - 0.12, x + 0.12, 0, 2.3, -1, 1, "yY"); });
    inst("tables", "wood", table, [[58, DECK, 47], [67, DECK, 47], [77, DECK, 30, Math.PI / 2], [34, DECK, 6]]);
    const chair = part((T) => { box(T, -0.75, 0.75, 1.3, 1.5, -0.75, 0.75); box(T, -0.75, 0.75, 1.5, 2.9, 0.6, 0.75, "y"); for (const x of [-0.65, 0.65]) for (const z of [-0.65, 0.65]) box(T, x - 0.07, x + 0.07, 0, 1.3, z - 0.07, z + 0.07, "yY"); });
    inst("chairs", "frame", chair, [[58, 47], [67, 47], [34, 6]].flatMap(([u, v]) => [[-1.4, 2.3, 0], [1.4, 2.3, 0], [-1.4, -2.3, Math.PI], [1.4, -2.3, Math.PI]].map(([a, b, r]) => [u + a, DECK, v + b, r])).concat([[74.7, 28.6, -Math.PI / 2], [74.7, 31.4, -Math.PI / 2], [79.3, 28.6, Math.PI / 2], [79.3, 31.4, Math.PI / 2]].map(([a, b, r]) => [a, DECK, b, r])));
    const unit3 = part((T) => { box(T, -1.4, 1.4, 0.3, 3.4, -1.4, 1.4); box(T, -1.6, 1.6, 0, 0.3, -1.1, 1.1, "y"); });
    const fan = part((T) => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = a + Math.PI / 6; T.p.push(0, 3.43, 0, Math.cos(b) * 1.1, 3.43, Math.sin(b) * 1.1, Math.cos(a) * 1.1, 3.43, Math.sin(a) * 1.1); T.u.push(0, 0, 0, 0, 0, 0); } });
    const spots = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) spots.push([4 + i * 4.4, DECK - 0.4, 57 + j * 4.8]); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) spots.push([42.5 + i * 4.6, DECK - 0.4, 65.5 + j * 5]);
    const clear = spots.filter(([u, , v]) => !(u > 21 && v < 64)); inst("condensers", "unit", unit3, clear); inst("condenser-fans", "frame", fan, clear);
  }

  // ---------------------------------------------------------------- the sidewalks, planters, trees and driveway of the site plan
  const CN = -15.8, CWN = -16.9, CWS = -15.6, S0 = 75.9, KT = 0.5;              // curb faces; the walk is flush with the ground floor
  const cw = (v) => CWN + (CWS - CWN) * (v - 0) / 75;
  const arc = []; for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 * i / 10; arc.push([cw(-6) + 9 - 9 * Math.cos(a), CN + 9 - 9 * Math.sin(a)]); }
  const WY = 0.02, ring = [[0, S0], [cw(S0), S0], [cw(54), 54], [-10, 51.2], [0, 51.2], [0, 32], [-10, 32], [cw(29), 29], ...arc, [85.1, CN], [85.1, 0], [0, 0]];
  plate("walk", ring, WY);
  plate("drive", [[cw(54), 54], [-10, 51.2], [0, 51.2], [0, 32], [-10, 32], [cw(29), 29]], WY);
  const kerb = (pts) => { for (let i = 1; i < pts.length; i++) { const f = frame(pts[i - 1], pts[i]); f.bar(G("curb"), 0, f.L, -0.3, WY + 0.06, -KT, 0); } };
  kerb([[cw(S0), S0], [cw(54), 54]]); kerb([[cw(29), 29], ...arc, [85.1, CN]]);
  planter(14.9, 45.9, -13.9, -8.3, WY, 0.9, "stone", 2.3); planter(55, 83.5, -13.9, -8.3, WY, 0.9, "stone", 2.3); planter(-14.9, -9.3, 59, 75.6, WY, 1.1, "stone", 2.3);
  const leaves = (n, R, h, r0, seed) => {                                     // overlapping leafy blobs with smooth normals
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, 1), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.4) * R * 1.3 * (1.15 - k * 0.55), cx = Math.cos(a) * k * R * 0.72, cz = Math.sin(a) * k * R * 0.72, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i)), m = unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8]);
        T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * s * 0.9 + i * 0.37, uv.getY(j) * s * 0.6 + i * 0.21); T.n.push(...m);
      }
    }
    return T;
  };
  const trees = [[20.4, -11.1], [40.4, -11.1], [60.4, -11.1], [78, -11.1], [-12.1, 67.4]].map(([u, v], i) => [u, WY + 0.6, v, i * 2.1, [1.05, 1.1, 1, 1.08, 0.85][i]]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.6); for (const [x, z] of [[3, 1], [-2.4, 2], [0.4, -3.2], [-1, 0.4]]) beam(T, [0.15, 9, 0.1], [x, 16, z], 0.3); }), trees);
  inst("tree-crowns", "leaf", leaves(15, 8, 17, 3.3, 5), trees);
  const clump = leaves(1, 1.2, 0.8, 1.35, 3);
  inst("shrubs", "leaf", clump, clumps.filter((_, i) => i % 3)); inst("shrubs-b", "leafB", clump, clumps.filter((_, i) => i % 3 === 0));
  inst("bike-racks", "frame", part((T) => { for (const z of [-1.4, 1.4]) box(T, -0.08, 0.08, 0, 2.8, z - 0.08, z + 0.08, "y"); box(T, -0.08, 0.08, 2.8, 2.96, -1.48, 1.48); }),
    [[8, -10], [10.2, -10], [12.4, -10]].map(([u, v]) => [u, WY, v, 0]).concat([[-10.8, 55.6], [-10.8, 57.5]].map(([u, v]) => [u, WY, v, Math.PI / 2])));
  inst("street-lamps", "frame", part((T) => { box(T, -0.6, 0.6, 0, 1.6, -0.6, 0.6, "y"); beam(T, [0, 1.6, 0], [0, 24, 0], 0.45); beam(T, [0, 24, 0], [-2.5, 27, 0], 0.3); beam(T, [-2.5, 27, 0], [-7, 28, 0], 0.3); box(T, -8.6, -6.6, 27.8, 28.2, -0.45, 0.45); }), [[-13.2, WY, 5.8, 0], [31.5, WY, -14.6, -Math.PI / 2]]);

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `135-n-desplaines-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 9, homes: 50 };
  return group;
}
