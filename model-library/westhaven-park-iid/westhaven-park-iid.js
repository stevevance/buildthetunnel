/*
 * Westhaven Park Station (Westhaven Park Phase IID), 145 N. Damen Ave., Chicago: the last building of the redevelopment of the Chicago
 * Housing Authority's Henry Horner Homes, for Chicago Cityscape's Real-Time Development Map. This building and its own site only.
 *
 * City permit 100939994 (August 30, 2022): 12 stories, 96 homes, 16 parking spaces. Architect Landon Bone Baker (LBBA), developers
 * Brinshore and The Michaels Organization, builder McShane-Ashlaur. Finished in July 2025; drawn AS BUILT from photographs. A 12-story
 * tower of white and dark gray precast concrete, a 4-story wing behind a one-story base, and a yellow canopy over the entrance.
 *
 * Local metres: x east, y up, z south; y = 0 is the street, the walks 6 cm above it (as in the Damen Green Line station's model). The
 * building is drawn in feet in its own frame: u east from the tower's west face, v south from its north face, h up; the frame is turned
 * 1.1 degrees, parallel to the lot's Damen Ave line.
 *
 *   MEASURED
 *   - Place and outline: OpenStreetMap way 475761220, which fits Cook County's 2025 aerial (refs/aerial-2025.jpg) and stands inside the
 *     County's parcel 17-07-416-041 as the architect's site plan shows.
 *   - Heights and openings: from a photograph, by a camera solved on 18 points of the plan (refs/fit.mjs, about 0.7 ft or 20 cm off):
 *     tower 125.3 ft, its east side and stair heads 132.5 ft, wing 47 ft, base 18.9 ft, floors 9.7 ft. The press gives 136 ft.
 *   FROM PHOTOGRAPHS: colors, west and south sides, canopy, storefronts, planting. The 2022 LiDAR is older than the building.
 *     The north side's openings are read off photographs of 2024 and the east side's columns off a steep view: about 1 ft off.
 *   ASSUMED: which side of each east window has the pale strip, the wing's north and east sides, everything at ground level on the east, shades behind the glass, rooftop units' sizes, plants.
 *   Left out: the clearance sign on the garage, the shop windows' lettering, people, cars, bicycles.
 *
 * Sources and notes: model-library/westhaven-park-iid/westhaven-park-iid.md
 *   One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px.
 *
 *   import { buildWesthavenParkStation, westhavenParkStationSite } from "./westhaven-park-iid.js";
 *   scene.add(buildWesthavenParkStation({ THREE, origin: city.origin }));
 */

const FT = 0.3048, TURN = 1.1 * Math.PI / 180;
export const WESTHAVEN_PARK_STATION_CENTRE = [-87.6764, 41.88455];
export const WESTHAVEN_PARK_STATION_BBOX = [-87.67668, 41.88379, -87.67605, 41.88495];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Building feet (u, v) to metres from the centre; O is the tower's north-west corner
const CT = Math.cos(TURN), ST = Math.sin(TURN), O = [-16.06, -33.84];
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];

// The building's outline on the ground, as closed rings of local metres [x, z, ...] from `origin`: the map's `replaces`
const OUT = [[0, 0], [59.2, 0], [59.2, 115.7], [91.2, 115.7], [91.2, 230.5], [-2, 230.5], [-2, 205.2], [-1.9, 157.8], [0, 129.4]];
export function westhavenParkStationSite(origin = WESTHAVEN_PARK_STATION_CENTRE) {
  const C = WESTHAVEN_PARK_STATION_CENTRE, cx = (C[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - C[1]) * KY;
  return [[...OUT, OUT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const westhavenParkStationBuildingFootprints = westhavenParkStationSite;    // the name the Development Map's list uses

// ---- heights, feet above the street
const F = (n) => 14.9 + 9.7 * (n - 2), HEAD = 8.2, SILL = 1.7;                  // the nth floor's line; its windows' head and sill above it
const HT = 125.3, HE = 132.5, ROOF = 122.5, HW = 47, WROOF = 44.6, HB = 18.9, DECK = 15.5, WK = 0.2;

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


export function buildWesthavenParkStation({ THREE, origin = WESTHAVEN_PARK_STATION_CENTRE } = {}) {
  const C0 = WESTHAVEN_PARK_STATION_CENTRE, group = new THREE.Group();
  group.name = "westhaven-park-iid";
  group.position.set((C0[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - C0[1]) * KY);
  const body = new THREE.Group();
  body.name = "westhaven-park-iid-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  const canvasTex = (cw, ch, draw, w = 1, h = 1) => {                          // a canvas texture that covers w by h feet
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  // Eight apartment windows: one tall light and a narrow one with an opening sash below; dark glass, some shades part way down
  const glassTex = canvasTex(1024, 256, (g) => {
    const r = rng(145);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, k = 0.88 + r() * 0.24, v = g.createLinearGradient(0, 0, 0, 256), warm = i === 5;
      v.addColorStop(0, shade(0x65727f, k)); v.addColorStop(0.55, shade(0x4b5763, k)); v.addColorStop(1, shade(warm ? 0x7d664c : 0x39434d, k));
      g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      const drop = [0, 0.42, 0.15, 0, 0.6, 0.28, 0, 0.5][i] * 256; if (drop) { g.fillStyle = "rgba(196,198,198,.5)"; g.fillRect(x, 0, 128, drop); }
      g.fillStyle = "#1c1e21"; g.fillRect(x, 0, 6, 256); g.fillRect(x + 122, 0, 6, 256); g.fillRect(x, 0, 128, 7); g.fillRect(x, 249, 128, 7);
      const m = i % 2 ? 48 : 74; g.fillRect(x + m, 0, 7, 256); if (i % 2) g.fillRect(x, 176, m, 8); else g.fillRect(x + m, 176, 128 - m, 8);
    }
  });
  const shopTex = canvasTex(1024, 256, (g) => {                               // storefront glass: 8 tall lights, a dim room behind
    const r = rng(41);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, "#5d6871"); v.addColorStop(0.5, "#454c52"); v.addColorStop(1, "#33363a"); g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      for (let j = 0; j < 2; j++) { g.fillStyle = `rgba(255,226,176,${0.2 + r() * 0.3})`; g.fillRect(x + 14 + r() * 80, 40 + r() * 60, 16, 5); }
      g.fillStyle = "rgba(200,214,226,.13)"; g.beginPath(); g.moveTo(x + 20, 0); g.lineTo(x + 74, 0); g.lineTo(x + 20, 256); g.lineTo(x, 256); g.lineTo(x, 60); g.fill();
      g.fillStyle = "#17181a"; g.fillRect(x, 0, 6, 256); g.fillRect(x + 122, 0, 6, 256); g.fillRect(x, 0, 128, 6); g.fillRect(x, 250, 128, 6); g.fillRect(x, 74, 128, 7); g.fillRect(x, 160, 128, 5);
    }
  });
  const speckle = (hex, seed, w, amt = 0.1, joint = 0) => canvasTex(256, 256, (g) => {   // cast concrete: fine grain; joint draws the walks' squares
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1500; i++) { g.fillStyle = shade(hex, 1 - amt + r() * amt * 2); g.fillRect(r() * 256, r() * 256, 2 + r() * 3, 2 + r() * 2); }
    if (joint) { g.fillStyle = shade(hex, 0.8); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const louverTex = canvasTex(32, 128, (g) => { for (let j = 0; j < 8; j++) { g.fillStyle = "#4a4c50"; g.fillRect(0, j * 16, 32, 8); g.fillStyle = "#1b1c1e"; g.fillRect(0, j * 16 + 8, 32, 8); } }, 1, 4);
  const railTex = canvasTex(256, 256, (g) => { g.clearRect(0, 0, 256, 256); g.fillStyle = "#1a1b1d"; for (let i = 0; i < 12; i++) g.fillRect(i * 256 / 12, 0, 8, 256); g.fillRect(0, 12, 256, 10); g.fillRect(0, 220, 256, 10); }, 4, 5);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const signTex = canvasTex(512, 256, (g) => {                                // the street numbers: 145 large and small, 135 small
    g.clearRect(0, 0, 512, 256); g.textBaseline = "middle"; g.textAlign = "center"; const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";
    g.fillStyle = "#b98d14"; g.font = `700 190px ${font}`; g.fillText("145", 170, 134, 330); g.fillStyle = "#f4f4f2"; g.font = `700 84px ${font}`; g.fillText("145", 430, 64, 150); g.fillText("135", 430, 192, 150); });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.88, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.65, metalness: 0.15 };
  mat("glass", 0x4b5763, glassTex, { roughness: 0.5, metalness: 0.05, ...(glassTex ? { emissive: 0xffffff, emissiveMap: glassTex, emissiveIntensity: 0.12 } : {}) });
  mat("shop", 0x454c52, shopTex, { roughness: 0.5, metalness: 0.05, ...(shopTex ? { emissive: 0xffffff, emissiveMap: shopTex, emissiveIntensity: 0.2 } : {}) });
  mat("white", 0xf3f2ee, speckle(0xf3f2ee, 5, 14, 0.025)); mat("inset", 0xd6d3cb, speckle(0xd6d3cb, 6, 8, 0.05)); mat("dark", 0x64666a, speckle(0x64666a, 7, 5, 0.16));
  mat("joint", 0xb4b3af); mat("joint-dark", 0x505256); mat("yellow", 0xf0c61c); mat("trim", 0x232528, null, metal); mat("louver", 0x3a3c40, louverTex, metal);
  mat("frame", 0xf3f3f1); mat("slat", 0xe9bf1e); mat("roof", 0xe3e2de, speckle(0xe3e2de, 9, 12, 0.03)); mat("paver", 0x9fa09e, speckle(0x9fa09e, 10, 2, 0.07, 1));
  mat("unit", 0xb9bcbc, null, metal); mat("fan", 0x4b4e50); mat("garage", 0x3c3d3f);
  mat("walk", 0xc4c1b8, speckle(0xc4c1b8, 11, 5, 0.04, 1)); mat("curb", 0xb2afa5); mat("drive", 0xbdbab1, speckle(0xbdbab1, 12, 9, 0.04, 1)); mat("lawn", 0x7c9a55, speckle(0x7c9a55, 13, 6, 0.12)); mat("soil", 0x5b4a3c, speckle(0x5b4a3c, 14, 4, 0.16));
  mat("bench", 0x9c4f34); mat("bark", 0x5d4c3c); mat("rail", 0x1f2022, railTex, { transparent: true, side: THREE.DoubleSide, depthWrite: false, ...(hasDom ? {} : { opacity: 0.4 }) });
  mat("sign", 0xb98d14, signTex, { transparent: true, alphaTest: 0.4 });
  mat("leaf", 0x64853f, leafTex(0x64853f, 31), { roughness: 1 }); mat("leafB", 0x7f9449, leafTex(0x7f9449, 32), { roughness: 1 }); mat("bloom", 0xc99a86, leafTex(0xc99a86, 33), { roughness: 1 });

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
    im.name = "westhaven-park-iid-" + name; body.add(im); tris += T.p.length / 9 * places.length;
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
  const shrink = (r, k) => { const s = area(r) > 0 ? 1 : -1; return r.map((p, i) => {   // a square-cornered outline moved in by k
    const a = r[(i + r.length - 1) % r.length], b = r[(i + 1) % r.length], e = unit([p[0] - a[0], p[1] - a[1], 0]), f = unit([b[0] - p[0], b[1] - p[1], 0]);
    return [p[0] + k * s * (-e[1] - f[1]), p[1] + k * s * (e[0] + f[0])]; }); };


  // ---------------------------------------------------------------- precast walls
  const gr = rng(100), JW = 0.14;
  // A stretch of wall with rectangular holes [s0, s1, y0, y1] and their reveals, `deep` feet, in the material `rm`
  const wall = (f, m, s0, s1, y0, y1, o = 0, holes = [], deep = 0, rm = m) => {
    const hs = holes.filter((h) => h[1] > s0 && h[0] < s1 && h[3] > y0 && h[2] < y1), ys = [...new Set([y0, y1, ...hs.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) {
      const mid = (ys[i - 1] + ys[i]) / 2; let s = s0;
      for (const h of hs.filter((q) => q[2] < mid && q[3] > mid).sort((a, b) => a[0] - b[0])) { if (h[0] > s + 0.01) f.flat(G(m), s, h[0], ys[i - 1], ys[i], o); s = h[1]; }
      if (s1 > s + 0.01) f.flat(G(m), s, s1, ys[i - 1], ys[i], o);
    }
    if (deep) for (const [a, b, c, d] of hs) {
      const T = G(rm), q = (p, n) => quad(T, ...p, n);
      q([f.at(a, c, o - deep), f.at(a, c, o), f.at(a, d, o), f.at(a, d, o - deep)], f.t); q([f.at(b, c, o - deep), f.at(b, c, o), f.at(b, d, o), f.at(b, d, o - deep)], f.m);
      q([f.at(a, c, o - deep), f.at(b, c, o - deep), f.at(b, c, o), f.at(a, c, o)], [0, 1, 0]); q([f.at(a, d, o - deep), f.at(b, d, o - deep), f.at(b, d, o), f.at(a, d, o)], [0, -1, 0]);
    }
  };
  const pane = (f, m, a, b, y0, y1, o, n = 1) => { const w = (b - a) / n; for (let i = 0; i < n; i++) { const c = Math.floor(gr() * 8), u0 = c / 8 + 0.0007, u1 = (c + 1) / 8 - 0.0007; f.flat(G(m), a + i * w, a + (i + 1) * w, y0, y1, o, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); } };
  // One column of panels, s0 to s1 and y0 to y1. dl, dr: heights the dark margins reach, at the left up to fl and at the right from fr.
  // joints: heights of the seams across. groups: a shallow recess [ra, rb, y0, y1] and the windows [a, b, y0, y1] in it.
  const column = (f, s0, s1, y0, y1, { dl = 0, dr = 0, fl = s0, fr = s1, joints = [], groups = [] }) => {
    const cuts = joints.filter((y) => y > y0 + 1 && y < y1 - 1).sort((a, b) => a - b);
    const strip = (m, a, b, lo, hi, holes = []) => {                          // a stretch between the seams
      if (b - a < 0.02 || hi - lo < 0.02) return;
      let y = lo; for (const c of cuts) if (c > lo + 0.2 && c < hi - 0.2) { wall(f, m, a, b, y, c, 0, holes); f.flat(G(m === "dark" ? "joint-dark" : "joint"), a, b, c, c + JW); y = c + JW; }
      wall(f, m, a, b, y, hi, 0, holes);
    };
    const e = s0 + JW, L = Math.max(e, fl);
    f.flat(G("joint"), s0, e, Math.max(y0, dl), y1); if (dl > y0) f.flat(G("joint-dark"), s0, e, y0, dl);
    if (L > e) { if (dl > y0) strip("dark", e, L, y0, dl); strip("white", e, L, Math.max(y0, dl), y1); }
    if (fr < s1) { if (dr > y0) strip("dark", fr, s1, y0, dr); strip("white", fr, s1, Math.max(y0, dr), y1); }
    const rec = groups.map((g) => g.slice(0, 4));
    strip("white", L, fr, y0, y1, rec);
    for (const [ra, rb, a, b, ws = []] of groups) {
      const D = 0.42;
      revealOf(f, ra, rb, a, b, D);
      wall(f, "inset", ra, rb, a, b, -D, ws, 0.3, "trim");
      for (const [p, q, c, d] of ws) pane(f, "glass", p, q, c, d, -D - 0.3);
    }
  };
  const revealOf = (f, a, b, c, d, deep) => {                                   // a recess's four sides
    const T = G("white"), q = (p, n) => quad(T, ...p, n);
    q([f.at(a, c, -deep), f.at(a, c), f.at(a, d), f.at(a, d, -deep)], f.t); q([f.at(b, c, -deep), f.at(b, c), f.at(b, d), f.at(b, d, -deep)], f.m);
    q([f.at(a, c, -deep), f.at(b, c, -deep), f.at(b, c), f.at(a, c)], [0, 1, 0]); q([f.at(a, d, -deep), f.at(b, d, -deep), f.at(b, d), f.at(a, d)], [0, -1, 0]);
  };
  // Windows of floors lo to hi at a-b sharing one recess, which reaches ra to rb
  const run = (lo, hi, a, b, ra = a, rb = b, door = false) => [ra, rb, door ? F(lo) + 0.7 : F(lo) + SILL, F(hi) + HEAD, Array.from({ length: hi - lo + 1 }, (_, i) => [a, b, i || !door ? F(lo + i) + SILL : F(lo) + 0.7, F(lo + i) + HEAD])];
  // The usual column: one window a floor, a pale strip beside it that changes sides from group to group, seams at floors `js`
  const usual = (f, s0, s1, a, lo, hi, y1, dl, dr, js, { w = 4.4, side = 0, sw = 1.9, base = F(lo), doors = false } = {}) => {
    const st = [lo, ...js.filter((n) => n > lo && n <= hi), hi + 1], groups = []; let fl = s0, fr = s1;
    for (let i = 1; i < st.length; i++) { const left = (i + side) % 2, ra = left ? a - sw : a, rb = left ? a + w : a + w + sw; groups.push(run(st[i - 1], st[i] - 1, a, a + w, ra, rb, doors && i === 1)); if (i === 1) { fl = Math.max(s0 + 0.2, ra - 0.8); fr = Math.min(s1, rb + 0.8); } }
    column(f, s0, s1, base, y1, { dl: dl ? F(dl) : 0, dr: dr ? F(dr) : 0, fl, fr, joints: js.map(F), groups });
  };
  // The dark ground floor: openings [a, b, bottom of the yellow panel, what is under it: g glass, l louver, d door, o open, - nothing]
  const ground = (f, s0, s1, top, list, lift = 0) => {
    const ytop = top - lift; wall(f, "dark", s0, s1, 0, top, 0, list.map(([a, b, , k]) => [a, b, k === "g" ? 0.9 : 0.25, ytop]), 0.5, "dark");
    for (const [a, b, yb, k] of list) {
      if (k === "-") { f.flat(G("yellow"), a, b, 0.25, ytop, -0.5); continue; }
      f.flat(G("yellow"), a, b, yb, ytop, -0.5);
      if (k === "o") continue;
      const lo = k === "g" ? 0.9 : 0.25;
      if (k === "l") { f.flat(G("louver"), a, b, yb - 3, yb, -0.5); pane(f, "shop", a, b, lo, yb - 3, -0.5); } else pane(f, "shop", a, b, lo, yb, -0.5, Math.max(1, Math.round((b - a) / 3.4)));
      if (k === "d") { f.bar(G("trim"), a - 0.6, b + 0.6, 8.6, 9, -0.4, 3); for (const s of [0.32, 0.68]) f.bar(G("unit"), a + (b - a) * s - 0.06, a + (b - a) * s + 0.06, 2.8, 4.6, -0.48, -0.3); }
    }
  };
  const boxSign = (f, a, b, y0, y1) => { const T = G("trim"), e = 0.3; f.bar(T, a, b, y1 - e, y1, 0, 2.4); f.bar(T, a, b, y0, y0 + e, 0, 2.4); f.bar(T, a, a + e, y0 + e, y1 - e, 0, 2.4); f.bar(T, b - e, b, y0 + e, y1 - e, 0, 2.4); };

  // ---- the tower, west side: ten columns; the dark margins step up and down between the 4th and 6th floors
  const TW = 59.2, TV = 129.4, EV = 115.7, US = 31.5, WE = 91.2, WS = 220.5, BV = 230.5;
  const We = frame([0, 0], [0, TV]), W0 = [5.9, 18.7, 31.8, 44.8, 57.5, 70.5, 83.2, 95.8, 108.3, 121.4], edges = (list, end, w = 4.4) => [0, ...list.slice(1).map((a, i) => (a + list[i] + w) / 2), end];
  const DL = [6, 5, 6, 4, 5, 5, 4, 5, 6, 5], DR = [6, 5, 5, 5, 6, 5, 4, 5, 6, 5], EB = edges(W0, TV);
  const JO = [[6, 9, 12], [5, 8, 11], [6, 9, 11], [5, 7, 10], [6, 8, 11], [5, 8, 11], [4, 7, 10], [5, 8, 12], [6, 7, 10], [5, 8, 11]];
  W0.forEach((a, i) => usual(We, EB[i], EB[i + 1], a, 2, 12, HT, DL[i], DR[i], JO[i], { side: [0, 1, 0, 1, 0, 0, 0, 0, 0, 1][i] }));
  ground(We, 0, TV, F(2), [[3.9, 10.4, 10.9, "g"], [16.8, 23.3, 10.9, "d"], [29.7, 35.9, 10.9, "d"], [43.4, 45.6, 10.9, "g"], [48.8, 51, 10.9, "g"], [57.3, 60.3, 7.4, "g"], [69.9, 72.1, 11.2, "g"], [73.6, 76.6, 11.2, "g"], [87, 89.2, 11.2, "g"], [93.8, 97, 11.2, "g"], [106.4, 109.2, 11.2, "g"], [112.2, 114.3, 11.2, "g"], [125.6, 127.7, 11.2, "g"]], 0.1);
  boxSign(We, 4, 8, 10.8, 14.6); boxSign(We, 29.8, 33.8, 10.8, 14.6);
  // south side, the part in front: narrow windows, a column of blank slots, windows by the wing
  const S1 = frame([0, TV], [US, TV]), slot = (a, b, lo, hi) => [a, b, lo, hi, []], base2 = F(2);
  column(S1, 0, 11.3, base2, HT, { dl: F(5), fl: 2, dr: F(4), fr: 9.4, joints: [F(6), F(9), F(12)], groups: [run(2, 3, 7.35, 9.05), run(4, 5, 7.35, 9.05), run(6, 7, 5, 6.8), run(8, 8, 5, 6.8), run(9, 10, 7.35, 9.05), run(11, 11, 7.35, 9.05), run(12, 12, 5, 6.8)] });
  column(S1, 11.3, 22.2, base2, HT, { joints: [F(5), F(8), F(11)], groups: [slot(14.9, 16.9, 25.2, 42), slot(16.8, 18.7, 45.8, 61.5), slot(16.8, 18.7, 65.2, 71.2), slot(14.9, 16.9, 75, 91), slot(14.9, 16.9, 94.2, 100.4), slot(16.8, 18.7, 104.3, 120)] });
  column(S1, 22.2, US, base2, HT, { dl: F(4), fl: 24.2, joints: [F(4), F(6), F(9), F(12)], groups: [run(2, 3, 26.4, 29.1, 24.6), run(4, 5, 26.4, 29.1, 24.6), run(6, 8, 26.4, 29.1, 24.6), run(9, 11, 26.4, 29.1, 24.6), run(12, 12, 26.4, 29.1, 24.6)] });
  ground(S1, 0, 12.8, base2, [[7.4, 9.5, 11.4, "g"]], 0.1); wall(S1, "dark", 12.8, US, DECK, base2 + 0.6);
  // south side, the part set back, seen above the wing; the return between the two
  const S2 = frame([US, EV], [TW, EV]), Rt = frame([US, TV], [US, EV]);
  column(S2, 0, 15.5, HW - 3, HE, { joints: [F(8), F(11)], groups: [run(6, 7, 8.2, 9.9), run(8, 10, 9.9, 11.6), run(11, 12, 8.2, 9.9)] });
  column(S2, 15.5, TW - US, HW - 3, HE, { joints: [F(7), F(9), F(12)], groups: [run(6, 6, 17.6, 20.2, 17.6, 23.5), run(7, 8, 17.6, 20.2, 17.6, 23.5), run(9, 11, 20.8, 23.5, 17.6, 23.5), run(12, 12, 20.8, 23.5, 17.6, 23.5)] });
  Rt.flat(G("white"), 0, TV - EV, HW - 3, HT);
  // north side, from the user's own photos of 2024: narrow windows, blank slots, a middle column, slots, and wide windows by Damen Ave
  const N = frame([TW, 0], [0, 0]), J5 = [F(6), F(8), F(11)];
  column(N, 0, 12.6, base2, HE, { dl: F(6), fl: 1.9, dr: F(4), fr: 10.6, joints: J5, groups: [run(2, 2, 5.8, 7.9), run(3, 4, 3, 5.1), run(5, 5, 5.8, 7.9), run(6, 7, 5.8, 7.9), run(8, 9, 2.9, 5), run(10, 10, 6.3, 8.4), run(11, 12, 6.3, 8.4)] });
  column(N, 12.6, 23.2, base2, HE, { joints: [F(5), F(7), F(10)], groups: [slot(16, 18, 26, 42), slot(17.5, 19.5, 45.5, 61), slot(16, 18, 65, 81), slot(17.5, 19.5, 95, 110.5), slot(16.7, 18.7, 114, 120)] });
  N.flat(G("white"), 23.2, 24.4, F(6), HT); N.flat(G("dark"), 23.2, 24.4, base2, F(6));
  column(N, 24.4, 36.5, base2, HT, { dl: F(6), fl: 26.8, dr: F(6), fr: 32.8, joints: J5, groups: [run(2, 5, 28.1, 31.4), run(6, 7, 28.1, 31.4), run(8, 10, 28.1, 31.4), run(11, 12, 28.1, 31.4)] });
  column(N, 36.5, 46.4, base2, HT, { dl: F(4), fl: 37.4, dr: F(4), fr: 45, joints: [F(5), F(7), F(10)], groups: [slot(39.4, 41.3, 26, 42), slot(40.6, 42.5, 45.5, 61), slot(38.2, 40.1, 65, 81), slot(38.2, 40.1, 84.8, 91), slot(39.4, 41.3, 95, 110.5), slot(39.4, 41.3, 114, 120)] });
  column(N, 46.4, TW, base2, HT, { dl: F(4), fl: 47.6, dr: F(6), fr: 56.6, joints: [F(7), F(11)], groups: [run(2, 3, 50.2, 55.2, 48.4), run(4, 6, 50.2, 55.2, 48.4), run(7, 8, 50.2, 55.2, 48.4), run(9, 10, 50.2, 55.2, 48.4), run(11, 12, 50.2, 55.2, 48.4)] });
  ground(N, 0, TW, base2, [[4, 8.6, 11.2, "g"], [19, 21.2, 11.2, "g"], [28, 32.5, 11.2, "g"], [38, 41, 11.2, "g"], [49.4, 55.8, 10.9, "g"]], 0.1);
  // east side: nine columns under a tall blank top
  const E = frame([TW, EV], [TW, 0]), E0 = Array.from({ length: 9 }, (_, i) => 4.2 + i * 12.85), EE = edges(E0, EV);
  E0.forEach((a, i) => usual(E, EE[i], EE[i + 1], a, 2, 12, HE, [5, 4, 6, 5, 4, 5, 6, 4, 5][i], [4, 5, 5, 4, 5, 6, 5, 5, 6][i], [[5, 8, 11], [6, 9, 12], [4, 7, 10]][i % 3], { side: i % 2 }));
  ground(E, 0, EV, base2, [[8, 14.5, 9, "d"], [33, 35.5, 11.2, "l"], [47, 49.5, 11.2, "l"], [62, 65, 9, "d"], [78, 80.5, 11.2, "g"], [94, 97, 11.2, "g"], [106, 109, 11.2, "g"]], 0.1);

  // ---- the wing: eight columns on its west side, over the terrace and the base's roof
  const Ww = frame([US, TV], [US, WS]), X0 = [0.4, 10.6, 22.9, 35.3, 47.8, 60.3, 72.7, 85.2], XE = edges(X0, WS - TV);
  X0.forEach((a, i) => usual(Ww, XE[i], XE[i + 1], a, 2, 4, HW, [0, 4, 0, 4, 3, 4, 3, 3][i], [4, 0, 3, 3, 4, 3, 4, 4][i], [i % 2 ? 4 : 3], { side: [0, 0, 0, 1, 0, 1, 0, 1][i], sw: i ? 1.9 : 0.3, base: DECK, doors: i < 3 }));
  const Sw = frame([US, WS], [WE, WS]);
  column(Sw, 0, 14.9, DECK, HW, { dl: F(4), fl: 2.6, dr: F(3), fr: 12.6, joints: [F(3)], groups: [run(2, 2, 5, 6.7), run(3, 4, 7.6, 9.3)] });
  column(Sw, 14.9, 27, DECK, HW, { dl: F(4), fl: 17.2, dr: F(3), fr: 24.8, joints: [F(3)], groups: [run(2, 2, 19.5, 21.2), run(3, 4, 21.8, 23.5)] });
  column(Sw, 27, 38.4, DECK, HW, { dl: F(4), fl: 29.4, dr: F(3), fr: 36.4, joints: [F(4)], groups: [run(2, 3, 30.1, 32.8, 30.1, 35.4), run(4, 4, 30.1, 32.8, 30.1, 35.4)] });
  column(Sw, 38.4, WE - US, DECK, HW, { dl: F(4), fl: 40.6, dr: F(4), fr: 57, joints: [F(3)], groups: [run(2, 2, 52.6, 54.3), run(3, 4, 50.3, 52)] });
  const Ew = frame([WE, WS], [WE, EV]), Y0 = Array.from({ length: 8 }, (_, i) => 4.2 + i * 13), YE = edges(Y0, WS - EV);
  Y0.forEach((a, i) => usual(Ew, YE[i], YE[i + 1], a, 2, 4, HW, [4, 3, 4, 3, 3, 4, 3, 4][i], [3, 4, 3, 4, 3, 3, 4, 4][i], [i % 2 ? 4 : 3], { side: i % 2 }));
  ground(Ew, 0, WS - EV, base2, [[10, 13, 11.2, "l"], [30, 36, 11.2, "l"], [56, 62, 11.2, "l"], [82, 88, 11.2, "l"]], 0.1);
  const Nw = frame([WE, EV], [TW, EV]);
  usual(Nw, 0, 16, 5.4, 2, 4, HW, 4, 3, [3], { side: 1 }); usual(Nw, 16, WE - TW, 21, 2, 4, HW, 3, 4, [4], {});
  ground(Nw, 0, WE - TW, base2, [[4, 14, 10.5, "l"], [20, 23.4, 9, "d"]], 0.1);

  // ---- the one-story base: its Damen Ave front steps in twice, and it turns the corner to Maypole Ave
  const gnd = (a, b, list) => ground(frame(a, b), 0, Math.hypot(b[0] - a[0], b[1] - a[1]), HB, list, 0.55);
  gnd([12.8, TV], [12.8, 157.8], [[0.7, 9.2, 12, "g"], [12.4, 27, 12, "g"]]);
  gnd([12.8, 157.8], [-1.9, 157.8], []);
  gnd([-1.9, 157.8], [-1.9, 183.4], [[2.6, 5.4, 11.8, "g"], [19.4, 22.2, 11.8, "g"]]); gnd([-1.9, 183.4], [1.8, 183.4], []);
  gnd([1.8, 183.4], [1.8, 205.2], [[4.6, 7.6, 11.9, "l"], [13.4, 17.8, 11.9, "l"]]); gnd([1.8, 205.2], [-2, 205.2], []);
  gnd([-2, 205.2], [-2, BV], [[2.2, 7, 12, "g"], [8.6, 10.7, 12, "g"], [16.7, 23.3, 12, "d"]]); boxSign(frame([-2, 205.2], [-2, BV]), 23.7, 25.1, 11.2, 18.2);
  gnd([-2, BV], [WE, BV], [[1.8, 6.5, 12, "g"], [13.8, 18.6, 12, "g"], [23.6, 26.5, 12, "l"], [29.4, 32.7, 8.2, "g"], [40.8, 45, 0, "-"], [50.6, 60.1, 12, "o"], [62.2, 71.6, 12, "o"], [80.5, 85.1, 0, "-"]]);
  gnd([WE, BV], [WE, WS], []);
  {                                                                            // the garage just inside its openings: floor, back, sides, ceiling, seen from the street
    const a = 40, c = 72, p = WS - 24, q = BV - 0.55, T = G("garage"), y = 12.9;
    quad(G("drive"), [a, 0.24, p], [c, 0.24, p], [c, 0.24, q], [a, 0.24, q], [0, 1, 0]); quad(T, [a, y, p], [c, y, p], [c, y, q], [a, y, q], [0, -1, 0]);
    quad(T, [a, 0.24, p], [c, 0.24, p], [c, y, p], [a, y, p], [0, 0, 1]); quad(T, [a, 0.24, p], [a, 0.24, q], [a, y, q], [a, y, p], [1, 0, 0]); quad(T, [c, 0.24, p], [c, 0.24, q], [c, y, q], [c, y, p], [-1, 0, 0]);
  }

  // ---------------------------------------------------------------- roofs
  const R = (m, a, b, c, d, y) => quad(G(m), [a, y, c], [b, y, c], [b, y, d], [a, y, d], [0, 1, 0]);
  // tower: low roof, parapets a foot thick, the taller east parapet with a stair head at each end
  R("roof", 1, 36, 1, 95, ROOF); R("roof", 1, 30.5, 95, TV - 1, ROOF); R("roof", 30.5, 36, 95, EV - 1, ROOF); R("roof", 36, TW - 1, 20, 95, ROOF);
  const W = "white";
  box(G(W), 0, 1, ROOF, HT, 0, TV, "xyzZ"); box(G(W), 1, 36, ROOF, HT, 0, 1, "xXyz"); box(G(W), 1, US, ROOF, HT, TV - 1, TV, "xXyZ"); box(G(W), US - 1, US, ROOF, HT, EV, TV - 1, "XyzZ");
  box(G(W), 36, TW, ROOF, HE, 0, 20, "Xyz"); box(G(W), 36, TW, ROOF, HE, 95, EV, "XyZ"); box(G(W), TW - 1, TW, ROOF, HE, 20, 95, "XyzZ"); box(G(W), US, 36, ROOF, HE, EV - 1, EV, "XyZ");
  const roofDoor = (f, s) => { f.bar(G("trim"), s, s + 3.4, ROOF + 0.1, ROOF + 7, 0, 0.12); }; roofDoor(frame([36, 0], [36, 20]), 9); roofDoor(frame([36, 95], [36, EV]), 6);
  // wing
  R("roof", US + 1, WE - 1, EV + 1, WS - 1, WROOF);
  box(G(W), US, US + 1, WROOF, HW, TV, WS, "xyzZ"); box(G(W), US + 1, WE - 1, WROOF, HW, WS - 1, WS, "xXyZ"); box(G(W), WE - 1, WE, WROOF, HW, EV, WS, "XyzZ"); box(G(W), TW, WE - 1, WROOF, HW, EV, EV + 1, "xXyz");
  // base: a membrane roof, the pavers of the 2nd-floor terrace, a dark parapet
  const bw = [[12.8, TV], [12.8, 157.8], [-1.9, 157.8], [-1.9, 183.4], [1.8, 183.4], [1.8, 205.2], [-2, 205.2], [-2, BV], [WE, BV], [WE, WS]];
  plate("roof", [[US, 170], [12.8, 170], [12.8, 171], [-1.4, 171], [-1.4, 183.9], [2.3, 183.9], [2.3, 205.7], [-1.5, 205.7], [-1.5, BV - 0.5], [WE - 0.5, BV - 0.5], [WE - 0.5, WS], [US, WS]], DECK);
  plate("paver", [[13.3, TV], [US, TV], [US, 170], [12.8, 170], [12.8, 171], [-1.4, 171], [-1.4, 158.3], [13.3, 158.3]], DECK + 0.1);
  for (let i = 1; i < bw.length; i++) {                                        // the parapet's inner face and its black cap, mitred at the corners
    const inn = [[13.3, TV], [13.3, 158.3], [-1.4, 158.3], [-1.4, 183.9], [2.3, 183.9], [2.3, 205.7], [-1.5, 205.7], [-1.5, BV - 0.5], [WE - 0.5, BV - 0.5], [WE - 0.5, WS]];
    const a = bw[i - 1], b = bw[i], c = inn[i], d = inn[i - 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l], y = HB + 0.25, P = (p, h) => [p[0], h, p[1]];
    quad(G("dark"), P(d, DECK), P(c, DECK), P(c, HB), P(d, HB), n); quad(G("trim"), P(a, y), P(b, y), P(c, y), P(d, y), [0, 1, 0]);
    quad(G("trim"), P(a, HB), P(b, HB), P(b, y), P(a, y), n.map((v) => -v)); quad(G("trim"), P(d, HB), P(c, HB), P(c, y), P(d, y), n);
  }
  // condensers in rows, as on the aerial, each on a low curb; a duct run and a larger unit by the middle
  const cond = part((T) => { box(T, -1.3, 1.3, 0.3, 3, -1.3, 1.3, "y"); box(T, -1.5, 1.5, 0, 0.3, -1.5, 1.5, "yY"); }), top = part((T) => { const n = 12; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, b = (i + 1) / n * 6.2832; quad(T, [0, 3.03, 0], [Math.cos(a), 3.03, Math.sin(a)], [Math.cos(b), 3.03, Math.sin(b)], [0, 3.03, 0], [0, 1, 0]); } }), at = [];
  const field = (u, v, nu, nv, y, du = 3.6, dv = 4) => { for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) at.push([u + i * du, y, v + j * dv]); };
  field(9, 13, 3, 2, ROOF); field(5, 27, 6, 3, ROOF); field(8.5, 48, 5, 3, ROOF); field(8.5, 69, 5, 2, ROOF); field(8.5, 101, 5, 2, ROOF); field(39, 32, 5, 2, ROOF); field(39, 46, 5, 2, ROOF); field(39, 66, 5, 2, ROOF);
  for (const v of [129, 152, 178, 200]) { field(36, v, 3, 2, WROOF); field(74, v, 3, 2, WROOF); } field(4, 175.5, 1, 1, DECK + 0.1);
  inst("condensers", "unit", cond, at); inst("fans", "fan", top, at);
  box(G("unit"), 27, 32, ROOF + 1, ROOF + 4.5, 42, 72); for (const v of [45, 57, 69]) box(G("fan"), 27.6, 31.4, ROOF, ROOF + 1, v, v + 0.6, "yY"); box(G("unit"), 25.5, 31, ROOF + 0.4, ROOF + 6.5, 73, 85, "y"); box(G("fan"), 26.6, 29.9, ROOF + 6.5, ROOF + 6.8, 74.5, 83.5, "y");
  for (const [u, v] of [[20, 24], [22, 92], [30, 28], [50, 60], [52, 84], [48, 146], [60, 170], [66, 205], [52, 205], [20, 200], [40, 225]]) { const y = v > TV && u > US && v < WS ? WROOF : v > TV ? DECK : ROOF; box(G("unit"), u - 0.35, u + 0.35, y, y + 1.6, v - 0.35, v + 0.35, "y"); }

  // ---------------------------------------------------------------- the entrance: yellow canopy, its posts, the numbers
  const cu = [0.4, 13.6, 30.9], cv = [130, 143.6, 157.3], cy = [23.9, 24.9], b = 0.5;
  for (const u of cu) box(G("frame"), u - b, u + b, cy[0], cy[1], cv[0] - b, cv[2] + b); for (const v of cv) for (let i = 0; i < 2; i++) box(G("frame"), cu[i] + b, cu[i + 1] - b, cy[0], cy[1], v - b, v + b, "xX");
  const slats = []; for (let i = 0; i < 2; i++) { const n = Math.round((cu[i + 1] - cu[i] - 1) / 0.85), d = (cu[i + 1] - cu[i] - 1) / n; for (let k = 0; k < n; k++) for (let j = 0; j < 2; j++) slats.push([cu[i] + b + (k + 0.5) * d, 24.2, (cv[j] + cv[j + 1]) / 2]); }
  inst("slats", "slat", part((T) => box(T, -0.24, 0.24, 0, 0.45, -6.3, 6.3, "zZ")), slats);
  for (const [u, v, y] of [[0.4, 157.3, DECK], [0.4, 130, 17], [13.6, 157.3, DECK], [13.6, 143.6, DECK], [30.9, 143.6, DECK]]) box(G("frame"), u - 0.35, u + 0.35, y, cy[0], v - 0.35 + (v > 157 ? 1.6 : 0), v + 0.35 + (v > 157 ? 1.6 : 0), "yY");
  for (const u of [0.4, 13.6]) box(G("frame"), u - 0.35, u + 0.35, cy[0], cy[1], 157.8 + 0.001, 159.25, "yz");
  box(G("dark"), 0, 1.7, 0, 17, TV + 0.02, 131.6, "yz"); box(G("trim"), -0.1, 1.8, 17, 17.25, TV + 0.02, 131.7, "yz");
  const Fe = frame([12.8, TV], [12.8, 157.8]), Bw = frame([-2, 205.2], [-2, BV]), Pic = (f, a, c, y0, y1, o, q) => f.flat(G("sign"), a, c, y0, y1, o, [[q[0], q[1]], [q[2], q[1]], [q[2], q[3]], [q[0], q[3]]]);
  Pic(Fe, 17.2, 26.2, 12.6, 18, -0.42, [0, 0, 0.664, 1]); Pic(Fe, 6, 8.4, 9.6, 11.2, -0.42, [0.7, 0.52, 0.98, 0.98]); Pic(Bw, 18.6, 21.4, 9.5, 11.4, -0.42, [0.7, 0.02, 0.98, 0.48]);
  box(G("trim"), 12, 12.7, 8.9, 9.2, 135, 139); // the door's canopy
  for (const [u, v] of [[18, 162], [24, 165.5], [27.5, 160.5]]) { box(G("unit"), u - 1.5, u + 1.5, DECK + 2.4, DECK + 2.6, v - 1.5, v + 1.5); box(G("trim"), u - 0.15, u + 0.15, DECK + 0.1, DECK + 2.4, v - 0.15, v + 0.15, "yY"); for (const k of [-2.6, 2.6]) box(G("trim"), u + k - 0.7, u + k + 0.7, DECK + 0.1, DECK + 1.6, v - 0.7, v + 0.7, "y"); }   // terrace tables and seats

  // ---------------------------------------------------------------- the ground: walks 6 cm above the street, beds, lawns, the garage drive
  const CU = -16.7, arc = (u, v, r, a0, a1, n = 9) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [u + r * Math.cos(a), v + r * Math.sin(a)]; }), SC = 254.6;
  const site = [...arc(CU + 13, -14, 13, 180, 270), [67, -29.2], [67, 104], [104, 104], [104, SC], ...arc(CU + 9, SC - 9, 9, 90, 180)];
  const pits = [[1.6, 14.5], [39.5, 54.3], [61.3, 75.4], [89, 103.5], [114, 128], [159, 173], [180.4, 193.7], [200.8, 214.9]].map(([a, c]) => rect(-15.4, -11, a, c));
  const beds = [rect(-5.6, -0.4, 38.6, 56.4), rect(-5.6, -0.4, 64.6, 124), rect(1.5, 7.5, 139.5, 151), rect(-6, -2.3, 159.5, 168), rect(-6, -2.3, 175, 182.5), rect(-6, -2.4, 206.4, 220.4), rect(26, 47.5, 231, 236.2), rect(72, 90.5, 231, 236.2), rect(25, 57, -13.6, -7.2), rect(60, 63, 6, 98), rect(93, 103.4, 105, 236.2)];
  const lawns = [rect(-7, 46, 245.6, 253.8), rect(76, 103.4, 245.6, 253.8)];
  const drive = [[49, 231], [71, 231], [71, 245], [75.4, SC - 0.02], [46.6, SC - 0.02], [49, 245]];
  plate("walk", site, WK, { t: WK, edge: "curb", holes: [...pits, ...beds, ...lawns, drive] });
  plate("drive", drive, WK); for (const r of lawns) plate("lawn", r, WK + 0.05); for (const r of [...pits, ...beds]) plate("soil", r, WK + 0.02);
  for (const [i, r] of beds.entries()) if (i < 6) { const [[a, c], , [p, q]] = r, e = 0.45, y = WK + 0.5; box(G("curb"), a, p, WK, y, c, c + e, "y"); box(G("curb"), a, p, WK, y, q - e, q, "y"); box(G("curb"), a, a + e, WK, y, c + e, q - e, "yzZ"); }
  const isle = [[-3, SC], [-3, 262.4], [17, 262.4], [26, SC]]; plate("curb", isle, 0.32, { t: 0.32 }); plate("soil", [[-1.8, SC + 0.2], [-1.8, 261.4], [16.3, 261.4], [23.4, SC + 0.2]], 0.36);   // the corner bulb on Maypole Ave
  box(G("dark"), -3, 17, 0, 3.1, 231.6, 235, "y"); box(G("trim"), -3.1, 17.1, 3.1, 3.3, 231.5, 235.1, "y");       // the low planter at the corner
  for (const [u, v] of [[3, 135.5], [-4.2, 171.5]]) { const n = u > 0 ? 2.2 : 3; box(G("bench"), u - 0.8, u + 0.8, 1.5, 1.8, v - n, v + n); for (const s of [-1, 1]) box(G("trim"), u - 0.6, u + 0.6, WK, 1.5, v + s * (n - 0.6) - 0.1, v + s * (n - 0.6) + 0.1, "yY"); }
  inst("racks", "unit", part((T) => { box(T, -1, -0.86, 0, 2.7, -0.07, 0.07, "yY"); box(T, 0.86, 1, 0, 2.7, -0.07, 0.07, "yY"); box(T, -1, 1, 2.7, 2.84, -0.07, 0.07); }), [185.6, 188.2, 194, 196.6, 199.2, 58.4, 60.4, 62.4].map((v) => [-2.8, WK, v]));
  // street lamps with a long arm over Damen Ave
  inst("lamps", "trim", part((T) => { box(T, -0.6, 0.6, 0, 1.4, -0.6, 0.6, "y"); beam(T, [0, 1.4, 0], [0, 27, 0], 0.5); let p = [0, 26, 0]; for (const q of [[-2.5, 28.3, 0], [-6, 29.8, 0], [-11, 30.4, 0]]) { beam(T, p, q, 0.24); p = q; } box(T, -13.2, -11, 30.1, 30.5, -0.45, 0.45); }), [20, 86, 150.5, 217].map((v) => [-13.9, WK, v]));
  // the existing iron fence on the east line
  const fence = frame([103.7, 236], [103.7, 105]); fence.flat(G("rail"), 0, 131, WK, 5.2); inst("posts", "trim", part((T) => box(T, -0.12, 0.12, 0, 5.4, -0.12, 0.12, "y")), Array.from({ length: 17 }, (_, i) => [103.7, WK, 105.2 + i * 8.17]));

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
  const tr = rng(77), tree = (u, v, k, i) => [u, WK, v, i * 2.1, k * (0.92 + tr() * 0.16)];
  const trees = [...pits.map((r, i) => tree(-13.2, (r[0][1] + r[2][1]) / 2, [0.45, 0.5, 0.55, 0.62, 0.6, 0.42, 0.42, 0.45][i], i)), tree(20, 249.7, 0.62, 9), tree(97, 249.7, 0.9, 10), tree(31, -10.6, 0.5, 11), tree(51, -10.6, 0.5, 12), ...[225.7, 199.4, 173.9, 146, 118.4].map((v, i) => tree(98.4, v, 0.62, 13 + i))];
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 10, 0.1], 0.5); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8], [-1, 0.4]]) beam(T, [0.15, 9, 0.1], [x, 18, z], 0.24); }), trees);
  inst("tree-crowns", "leaf", leaves(18, 5.6, 17.5, 2.4, 5), trees.filter((_, i) => i % 3 !== 1)); inst("tree-crowns-b", "leafB", leaves(18, 5.4, 18, 2.4, 9), trees.filter((_, i) => i % 3 === 1));
  const clump = leaves(1, 1.2, 0.8, 1.2, 3), sets = [[], [], []], br = rng(19);
  const sow = ([[a, c], , [p, q]], y, step, mix, k = 1) => { for (let u = a + 1; u <= p - 0.9; u += step) for (let v = c + 1; v <= q - 0.9; v += step) sets[mix[Math.floor(br() * mix.length)]].push([u + (br() - 0.5) * 0.7, y, v + (br() - 0.5) * 0.5, br() * 6, k * (0.7 + br() * 0.5)]); };
  beds.forEach((r, i) => sow(r, WK, i === 10 ? 3.4 : 1.75, [0, 1, 0, 2, 1], i === 10 ? 1.3 : 0.95)); sow(rect(-1.8, 16, 255, 261), 0.3, 2, [0, 1, 2]);
  for (const [a, c, p, q] of [[13.4, 21, 170.4, 173], [22, 31, 170.4, 173], [13.4, 15.9, 131, 141]]) { box(G("dark"), a, c, DECK, DECK + 2, p, q, "y"); sow(rect(a, c, p, q), DECK + 1.9, 1.7, [0, 1, 0], 1.05); }   // the terrace's planters
  ["leaf", "leafB", "bloom"].forEach((m, i) => inst("shrubs-" + m, m, clump, sets[i]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `westhaven-park-iid-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 12, homes: 96 };
  return group;
}
