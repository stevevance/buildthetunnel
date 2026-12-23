// The block between the Kennedy Expressway and Desplaines St, Van Buren St to Jackson Blvd, West Loop, Chicago: five existing
// buildings, for Chicago Cityscape's Real-Time Development Map.
//
//   Platinum Tower, 700 W. Van Buren St: nine floors of glass and balconies between concrete floor edges, over a tall garage base with
//     louvers and a glass store floor; two more floors set back behind a terrace toward the expressway.
//   324 S. Desplaines St: a two-floor red brick firehouse with stone trim and two arched red doors.
//   310 S. Desplaines St: a row of garages under a long green gable roof.
//   711 W. Jackson Blvd (2005): a one-floor grocery store.  701 W. Jackson Blvd (1889): a six-floor brick loft with balconies.
//
// Local metres: x east, y up, z south; y = 0 is the street (180.8 m NAVD88). True north, no turn: walls follow their mapped corners.
//
//   MEASURED: outlines from OpenStreetMap, checked against Cook County's 2025 aerial and the 2022 LiDAR (within about a metre).
//     Heights from the 2022 LiDAR: the tower's terrace 41.9, sun rooms 45, roof 49.6, elevator house 51.4; firehouse 9.5 and 13.8;
//     garages 2.7 at the eaves and 5.3 at the ridge; store 6.3 with a 10 m screen wall; loft 25 with roof houses 28.5.
//   FROM PHOTOGRAPHS: the tower's west and south faces (floors, bays, fin and base counted), its east face, louvers, store floor and
//     canopy; the firehouse's Desplaines and north sides; the loft's Jackson front and its pale rear walls; the store's Jackson front.
//   ASSUMED, no source shows them: the tower's north face in detail, terrace furniture, the store's west wall in detail and loading
//     doors, the loft's Desplaines front (drawn like Jackson), garage doors, tree kinds, curtains, light grime. No parking lots.
//
// 25,442 triangles, 46 materials. Sources and notes: van-buren-jackson-east.md. No textures come from photographs.

const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
export const VAN_BUREN_JACKSON_EAST_CENTRE = [-87.6445, 41.87735];
export const VAN_BUREN_JACKSON_EAST_BBOX = [-87.64493, 41.87677, -87.64404, 41.87794];   // [west, south, east, north]

// ---- the outlines, clockwise from the north-west corner: [x, z]
const TOWER = [[0.6, 26.6], [29.5, 26], [30.2, 59], [1.4, 59.9]], FIRE = [[0.2, 9.8], [31.2, 9.4], [31.5, 22.2], [30.5, 22.3], [30.6, 26], [0.6, 26.6]];
const GARAGES = [[-0.9, -18.5], [30.2, -19], [30.4, -7.4], [-0.7, -7]], STORE = [[-33.1, -60.3], [-1.7, -60.6], [-0.8, -10.6], [-7.4, -10.5], [-7.1, 4.9], [-31.9, 5.3]];
const LOFT = [[-1.7, -60.6], [28.6, -61.1], [29, -36.2], [6.7, -35.8], [6.9, -25.6], [-1, -25.5]];
const SITE = [TOWER, FIRE, GARAGES, STORE, LOFT];

// Each building as a closed ring of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function vanBurenJacksonEastSite(origin = VAN_BUREN_JACKSON_EAST_CENTRE) {
  const cx = (VAN_BUREN_JACKSON_EAST_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - VAN_BUREN_JACKSON_EAST_CENTRE[1]) * KY;
  return SITE.map((r) => [...r, r[0]].flatMap(([x, z]) => [x + cx, z + cz]));
}
export const vanBurenJacksonEastBuildingFootprints = vanBurenJacksonEastSite;  // the name the Development Map's list uses

const rng = (seed) => () => {                                                 // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- geometry
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
function quad(T, a, b, c, d, n, uvs) {                                        // a-b-c-d facing n; uvs default to metres on the face
  const cr = cross(sub(b, a), sub(c, a));
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  let uv;
  if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0], v[2]];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [v[0] * tx + v[2] * tz, v[1]]; }
  const vs = [a, b, c, d], q = uvs || vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...q[i]); }
}
function box(T, x0, x1, y0, y1, z0, z1, skip = "y") {                         // skip: faces nobody sees, of "x X y Y z Z" (capital: the far side)
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0], on = (f) => !skip.includes(f);
  if (on("X")) quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  if (on("x")) quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  if (on("Y")) quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  if (on("y")) quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  if (on("Z")) quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  if (on("z")) quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
function beam(T, a, b, w, h = w) {                                            // a square-section member from a to b, open at its ends
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], s = unit(cross(d, ref)), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * h / 2);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u); quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
}
// A wall's own frame from plan point a to b, the building on its right as you walk: at(s, y, out) is s metres along, `out` in front
function frame(a, b) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [d[1], 0, -d[0]];
  const at = (s, y, o = 0) => [a[0] + d[0] * s + n[0] * o, y, a[1] + d[1] * s + n[2] * o], t = [d[0], 0, d[1]], m = [-d[0], 0, -d[1]];
  return { L, n, at, t, m,
    flat: (T, s0, s1, y0, y1, o = 0, uvs) => quad(T, at(s0, y0, o), at(s1, y0, o), at(s1, y1, o), at(s0, y1, o), n, uvs),
    bar: (T, s0, s1, y0, y1, o0, o1, caps = "tb", ends = true) => {            // a box standing off the wall from o0 to o1; caps: its top, bottom
      quad(T, at(s0, y0, o1), at(s1, y0, o1), at(s1, y1, o1), at(s0, y1, o1), n);
      if (ends) { quad(T, at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0), m); quad(T, at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0), t); }
      if (caps.includes("t")) quad(T, at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1), [0, 1, 0]);
      if (caps.includes("b")) quad(T, at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1), [0, -1, 0]);
    } };
}

export function buildVanBurenJacksonEast({ THREE, origin = VAN_BUREN_JACKSON_EAST_CENTRE } = {}) {
  const NAME = "van-buren-jackson-east", group = new THREE.Group();
  group.name = NAME;
  group.position.set((VAN_BUREN_JACKSON_EAST_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - VAN_BUREN_JACKSON_EAST_CENTRE[1]) * KY);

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
  const BAR = "#25262a", NV = 4;
  // One window opening, four versions side by side. Bars are painted, so they don't shimmer from afar.
  //   n: sashes across; mid: the meeting rail's height (0 = none); rows: more bars; dark: a deeper glass; spandrel: a dark panel's share at the foot
  const winTex = (n, seed, { mid = 0.5, rows = [], dark = 1, spandrel = 0, door = false, bar = BAR, thick = 1, tint = 0x87919a, blind = 1 } = {}) => canvasTex(1024, 256, (g) => {
    const r = rng(seed), w = 256;
    for (let i = 0; i < NV; i++) {
      const x0 = i * w, pw = w / n, b = Math.max(5, 22 / n) * thick;
      for (let j = 0; j < n; j++) {                                            // each sash: sky, a dim room, sometimes a blind or curtain
        const k = dark * (0.8 + r() * 0.3), v = g.createLinearGradient(0, 0, 0, 256), x = x0 + j * pw;
        v.addColorStop(0, shade(tint, k * 1.12)); v.addColorStop(0.45, shade(tint, k * 0.86)); v.addColorStop(1, shade(tint, k * 0.62));
        g.fillStyle = v; g.fillRect(x, 0, pw, 256);
        g.fillStyle = "rgba(24,28,34,.35)"; g.fillRect(x + pw * r() * 0.3, 120, pw * 0.6, 136);
        const q = r();
        if (q < 0.36) { g.fillStyle = `rgba(226,222,210,${0.5 * blind})`; g.fillRect(x, 0, pw, 60 + r() * 110); }
        else if (q < 0.5) { g.fillStyle = `rgba(226,220,205,${0.42 * blind})`; g.fillRect(x, 0, pw * 0.4, 256); }
      }
      g.fillStyle = bar;
      for (let j = 0; j <= n; j++) g.fillRect(x0 + j * pw - b / 2, 0, b, 256);
      g.fillRect(x0, 0, w, 11 * thick); g.fillRect(x0, 256 - 13 * thick, w, 13 * thick); g.fillRect(x0, 0, b * 0.75, 256); g.fillRect(x0 + w - b * 0.75, 0, b * 0.75, 256);
      if (mid) g.fillRect(x0, 256 * (1 - mid) - 5, w, 10 * thick);
      for (const y of rows) g.fillRect(x0, 256 * (1 - y) - 3, w, 6 * thick);
      if (door) { g.fillRect(x0 + pw, 0, b * 1.7, 256); g.fillRect(x0 + 2 * pw - b * 1.7, 0, b * 1.7, 256); }
      if (spandrel) { g.fillStyle = "#33393d"; g.fillRect(x0, 256 * (1 - spandrel), w, 256 * spandrel); g.fillStyle = bar; g.fillRect(x0, 256 * (1 - spandrel) - 5, w, 8); for (let j = 1; j < n; j++) g.fillRect(x0 + j * pw - b / 2, 256 * (1 - spandrel), b, 256); }
    }
  });
  // Brick with soft patches of grime: 9 by 26 courses to a 1.95 m tile, drawn over a 2 by 2 tile so the repeat doesn't show
  const brickTex = (hex, seed, vary, mix = null) => canvasTex(1024, 1024, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.84); g.fillRect(0, 0, 1024, 1024);
    for (let j = 0; j < 52; j++) for (let i = -1; i < 18; i++) { g.fillStyle = shade(mix && r() < 0.3 ? mix : hex, 1 + (r() - 0.5) * vary); g.fillRect(i * 56.9 + (j % 2) * 28.4 + 1, j * 19.7 + 1.4, 54.9, 17); }
    for (let i = 0; i < 26; i++) { const x = r() * 1024, y = r() * 1024, s = 60 + r() * 170, q = g.createRadialGradient(x, y, 0, x, y, s), dk = r() < 0.6; q.addColorStop(0, dk ? "rgba(40,30,22,.055)" : "rgba(255,244,220,.05)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, 1024, 1024); }
  }, 1 / 3.9, 1 / 3.9);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.9 + r() * 0.18); g.fillRect(r() * 256, r() * 256, 4, 4); }
    if (joint) { g.fillStyle = shade(hex, 0.78); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, 1 / w, 1 / w);
  const railTex = canvasTex(256, 128, (g) => { g.clearRect(0, 0, 256, 128); g.fillStyle = "rgba(28,29,32,.42)"; g.fillRect(0, 0, 256, 128); g.fillStyle = "rgba(22,23,26,.92)"; for (let i = 0; i < 16; i++) g.fillRect(i * 16, 0, 5, 128); g.fillRect(0, 0, 256, 10); g.fillRect(0, 116, 256, 8); }, 1 / 1.92, 1 / 1.05);
  const plankTex = (hex, seed) => canvasTex(128, 128, (g) => { const r = rng(seed); for (let i = 0; i < 8; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.24); g.fillRect(0, i * 16, 128, 16); g.fillStyle = "rgba(40,28,18,.4)"; g.fillRect(0, i * 16, 128, 1.5); } }, 1 / 1.2, 1 / 1.2);
  const garageTex = (hex) => canvasTex(128, 128, (g) => { for (let j = 0; j < 5; j++) { g.fillStyle = shade(hex, j % 2 ? 1 : 0.92); g.fillRect(0, j * 25.6, 128, 25.6); g.fillStyle = "rgba(20,14,12,.5)"; g.fillRect(0, j * 25.6, 128, 2.5); } });
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.88, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const glassy = (name, tex) => mat(name, 0x6f7d88, tex, { roughness: 0.5, metalness: 0.05, ...(tex ? { emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.12 } : {}) });
  glassy("win1", winTex(1, 11)); glassy("win2", winTex(2, 12)); glassy("win3", winTex(3, 13)); glassy("winDoor", winTex(3, 15, { mid: 0, rows: [0.74], door: true, dark: 0.85 })); glassy("shop", winTex(3, 17, { mid: 0, rows: [0.72], dark: 0.62 }));
  mat("cap", 0xc9bda6, speckle(0xc9bda6, 5, false, 2)); mat("stone", 0xd2c6ae, speckle(0xd2c6ae, 7, true, 1.6)); mat("common", 0xb39c82, brickTex(0xb39c82, 22, 0.24, 0xa58a70));
  mat("dark", 0x2b2c30, null, { roughness: 0.6, metalness: 0.15 }); mat("iron", 0x3d4144, null, { roughness: 0.65 }); mat("unit", 0xa9adad, null, { roughness: 0.65, metalness: 0.2 }); mat("white", 0xe6e2d9, speckle(0xe6e2d9, 8, false, 3)); mat("void", 0x2a2826);
  mat("rail", 0x26272a, railTex, { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.6 });
  mat("roof", 0xd9d8d2, speckle(0xd9d8d2, 4, false, 4)); mat("roofDark", 0x5b5a57, speckle(0x5b5a57, 24, false, 4)); mat("gravel", 0xb5b0a4, speckle(0xb5b0a4, 14, false, 2)); mat("wood", 0xa07a56, plankTex(0xa07a56, 8));
  mat("walk", 0xc4c0b5, speckle(0xc4c0b5, 9, true, 1.5)); mat("curb", 0xaaa69c); mat("soil", 0x5d4738); mat("bark", 0x5d4c3c);
  const leafy = hasDom ? { alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 } : { roughness: 1 };
  mat("leaf", 0x5f7f3c, leafTex(0x5f7f3c, 31), leafy); mat("leafB", 0x74903f, leafTex(0x74903f, 32), leafy);
  glassy("band", winTex(4, 16, { mid: 0, rows: [0.3], dark: 0.98, thick: 0.75, tint: 0x8ba09e, bar: "#7b8284", blind: 0.45 })); glassy("loggia", winTex(3, 20, { mid: 0, rows: [0.8], dark: 0.72, bar: "#5b6164", blind: 0.6 })); glassy("retail", winTex(4, 21, { mid: 0, rows: [0.8], dark: 0.95, thick: 0.6, tint: 0x8fb0aa, bar: "#9aa09f" })); glassy("win4", winTex(4, 24, { mid: 0.45, thick: 0.8, dark: 0.85 }));
  const louverTex = canvasTex(64, 256, (g) => { g.fillStyle = "#8d9090"; g.fillRect(0, 0, 64, 256); for (let i = 0; i < 8; i++) { g.fillStyle = "#43474a"; g.fillRect(0, i * 32 + 12, 64, 18); g.fillStyle = "#a9acab"; g.fillRect(0, i * 32, 64, 5); } }, 1, 1 / 1.6);
  mat("louver", 0x7b7e7f, louverTex); mat("clear", 0xa3b0b3, null, { transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, roughness: 0.55 }); mat("concrete", 0xcfcac0, speckle(0xcfcac0, 6, false, 2.4)); mat("panelA", 0xb0aeaa, speckle(0xb0aeaa, 26, true, 2.7)); mat("panelB", 0x94938f, speckle(0x94938f, 27, true, 2.7)); mat("steel", 0x8b949c, speckle(0x8b949c, 29, true, 3)); mat("metal", 0x747a7e, speckle(0x747a7e, 28, true, 1.4)); mat("awning", 0xa9c4d2, null, { roughness: 0.55 });
  mat("fire", 0x844b3e, brickTex(0x844b3e, 23, 0.16, 0x744035)); mat("door", 0xa3262a); mat("loft", 0x7a4638, brickTex(0x7a4638, 25, 0.18, 0x6a3c30)); mat("pink", 0xc3a893, brickTex(0xc3a893, 32, 0.07)); mat("wash", 0xbdb3a2, brickTex(0xbdb3a2, 33, 0.16, 0xa99c89)); mat("shingle", 0x4d5a49, speckle(0x4d5a49, 34, false, 1.1)); mat("green", 0x36513f);
  mat("shopBrick", 0x8d6f5b, brickTex(0x8d6f5b, 35, 0.14, 0x7e624f)); mat("tan", 0xc4ad8b, speckle(0xc4ad8b, 36, true, 1.2)); mat("redPanel", 0xa8332c, speckle(0xa8332c, 37, true, 1.8)); mat("grass", 0x7f9a55, speckle(0x7f9a55, 38, false, 1.4)); mat("umbrella", 0xe2ddd0); mat("pot", 0xa39f97, speckle(0xa39f97, 39, false, 1));

  const B = {}, G = (m) => (B[m] ??= T0()), vr = rng(77);
  let tris = 0;
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  const dummy = new THREE.Object3D();
  const inst = (name, m, T, places) => {                                      // one part repeated: [x, y, z, turn, scale]
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0, k = 1], i) => { dummy.scale.setScalar(k); dummy.position.set(x, y, z); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = `${NAME}-${name}`; group.add(im); tris += T.p.length / 9 * places.length;
  };
  const part = (f) => { const T = T0(); f(T); return T; };
  // A level plate of plan points [x, z], with holes
  const plate = (m, ring, y, holes = []) => {
    const v2 = (r) => r.map(([x, z]) => new THREE.Vector2(x, z)), T = G(m), all = [...ring, ...holes.flat()];
    for (const f of THREE.ShapeUtils.triangulateShape(v2(ring), holes.map(v2))) {
      let [a, b, c] = f.map((i) => all[i]);
      if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0) [b, c] = [c, b];
      for (const [x, z] of [a, b, c]) { T.p.push(x, y, z); T.u.push(x, z); }
    }
  };
  const R = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  const pane = (f, m, s0, s1, y0, y1, o) => { const i = Math.floor(vr() * NV) / NV, j = i + 1 / NV; f.flat(G(m), s0, s1, y0, y1, o, [[i, 0], [j, 0], [j, 1], [i, 1]]); };
  // A wall with openings [s0, s1, y0, y1], each with its reveals `deep` metres back
  const wall = (m, f, s0, s1, y0, y1, holes = [], deep = 0.25) => {
    const T = G(m), ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 1; i < ys.length; i++) {
      const [a, b] = [ys[i - 1], ys[i]]; if (b - a < 1e-4) continue;
      let s = s0;
      for (const h of holes.filter((h) => h[2] <= a + 1e-4 && h[3] >= b - 1e-4).sort((p, q) => p[0] - q[0])) { if (h[0] - s > 1e-3) f.flat(T, s, h[0], a, b); s = h[1]; }
      if (s1 - s > 1e-3) f.flat(T, s, s1, a, b);
    }
    for (const [a, b, c, d] of holes) {
      quad(T, f.at(a, c), f.at(a, c, -deep), f.at(a, d, -deep), f.at(a, d), f.t); quad(T, f.at(b, c), f.at(b, c, -deep), f.at(b, d, -deep), f.at(b, d), f.m);
      quad(T, f.at(a, d), f.at(b, d), f.at(b, d, -deep), f.at(a, d, -deep), [0, -1, 0]); quad(T, f.at(a, c), f.at(b, c), f.at(b, c, -deep), f.at(a, c, -deep), [0, 1, 0]);
    }
  };
  // Windows in columns [s0, s1, material] by rows [y0, y1], with a stone sill (and lintel) in `trim`
  const punch = (m, f, s0, s1, y0, y1, cols, rows, { deep = 0.25, trim = null, lintel = false, extra = [] } = {}) => {
    const holes = rows.flatMap(([a, b]) => cols.map(([p, q]) => [p, q, a, b]));
    wall(m, f, s0, s1, y0, y1, [...holes, ...extra], deep);
    for (const [a, b] of rows) for (const [p, q, w] of cols) {
      pane(f, w, p, q, a, b, -deep);
      if (trim) f.bar(G(trim), p - 0.1, q + 0.1, a - 0.18, a, 0, 0.1, "tb");
      if (trim && lintel) f.bar(G(trim), p - 0.1, q + 0.1, b, b + 0.22, 0, 0.05, "tb");
    }
  };
  // A balcony on a wall: slab, picket rail, top bar
  const balcony = (f, s0, s1, y, out, slab = "slab", from = 0) => {
    f.bar(G(slab), s0, s1, y - 0.18, y, from, out);
    const T = G("rail"), h = 1.05;
    f.flat(T, s0 + 0.04, s1 - 0.04, y + 0.03, y + h, out - 0.05);
    for (const s of [s0 + 0.05, s1 - 0.05]) quad(T, f.at(s, y + 0.03, from), f.at(s, y + 0.03, out - 0.05), f.at(s, y + h, out - 0.05), f.at(s, y + h, from), f.t);
    f.bar(G("dark"), s0 + 0.02, s1 - 0.02, y + h - 0.03, y + h + 0.04, out - 0.09, out - 0.02, "t", false);
  };
  // A parapet: the wall's inside face and a coping
  const parapet = (m, cap, ring, roof, top, t = 0.35) => {
    for (let i = 0; i < ring.length; i++) {
      const f = frame(ring[i], ring[(i + 1) % ring.length]);
      quad(G(m), f.at(0, roof, -t), f.at(f.L, roof, -t), f.at(f.L, top, -t), f.at(0, top, -t), f.n.map((v) => -v));
      f.bar(G(cap), -0.06, f.L + 0.06, top, top + 0.14, -t - 0.06, 0.08);
    }
  };
  const block = (m, x0, x1, y0, y1, z0, z1, top = m) => { box(G(m), x0, x1, y0, y1, z0, z1, "yY"); plate(top, R(x0, x1, z0, z1), y1); };
  const side = (r, i) => frame(r[i], r[(i + 1) % r.length]);
  const bays = (L, n, w, m0 = 0, m1 = m0) => Array.from({ length: n }, (_, k) => { const p = (L - m0 - m1) / n, c = m0 + (k + 0.5) * p; return [c - w[0] / 2, c + w[0] / 2, w[1]]; });   // n even openings, w = [width, material]
  const lv = (ys, lo, hi) => ys.map((y) => [y + lo, y + hi]);                    // window rows on the floors at heights ys
  const flip = (L, cols) => cols.map(([a, b, ...r]) => [L - b, L - a, ...r]).reverse();
  // Copings and inside faces on some sides only: neighbors share the others
  const cope = (m, cap, ring, sides, roof, top, t = 0.3) => { for (const i of sides) { const f = side(ring, i); quad(G(m), f.at(0, roof, -t), f.at(f.L, roof, -t), f.at(f.L, top, -t), f.at(0, top, -t), f.n.map((v) => -v)); f.bar(G(cap), 0, f.L, top, top + 0.12, -t - 0.05, 0.07); } };
  // An arched head over an opening [a, b] from the spring line up to `rise`: brick spandrels, and a stone hood standing off the wall
  const arch = (f, m, hood, a, b, ys, rise, deep, hw = 0.26, out = 0.13, N = 8) => {
    const c = (a + b) / 2, h = (b - a) / 2, P = (i, k = 0) => { const t = Math.PI * (1 - i / N); return [c + Math.cos(t) * (h + k), ys + Math.sin(t) * (rise + k)]; }, top = ys + rise;
    for (let i = 0; i < N; i++) {
      const [x0, y0] = P(i), [x1, y1] = P(i + 1), [u0, v0] = P(i, hw), [u1, v1] = P(i + 1, hw);
      if (top - Math.min(y0, y1) > 1e-3) quad(G(m), f.at(x0, y0), f.at(x1, y1), f.at(x1, top), f.at(x0, top), f.n);
      quad(G(m), f.at(x0, y0), f.at(x1, y1), f.at(x1, y1, -deep), f.at(x0, y0, -deep), [0, -1, 0]);
      if (hood) { quad(G(hood), f.at(x0, y0, out), f.at(x1, y1, out), f.at(u1, v1, out), f.at(u0, v0, out), f.n); quad(G(hood), f.at(u0, v0, 0), f.at(u1, v1, 0), f.at(u1, v1, out), f.at(u0, v0, out), [f.t[0] * (u0 + u1 - 2 * c), v0 + v1 - 2 * ys + 0.01, f.t[2] * (u0 + u1 - 2 * c)]); quad(G(hood), f.at(x0, y0, 0), f.at(x1, y1, 0), f.at(x1, y1, out), f.at(x0, y0, out), [-f.t[0] * (x0 + x1 - 2 * c), -1, -f.t[2] * (x0 + x1 - 2 * c)]); }
    }
  };
  // Machines on a roof: a packaged unit with a fan panel on curbs, a square vent, a pipe
  const rtu = (x, y, z, w = 2.2, d = 1.5, h = 1.35) => { box(G("dark"), x - w / 2 + 0.15, x + w / 2 - 0.15, y, y + 0.25, z - d / 2 + 0.15, z + d / 2 - 0.15, "yY"); box(G("unit"), x - w / 2, x + w / 2, y + 0.25, y + h, z - d / 2, z + d / 2, "y"); box(G("dark"), x - w * 0.36, x - w * 0.02, y + h, y + h + 0.05, z - d * 0.32, z + d * 0.32, "y"); box(G("dark"), x + w * 0.08, x + w / 2 + 0.02, y + 0.55, y + h - 0.2, z - d * 0.34, z + d * 0.34, "xyY"); };
  const vent = (x, y, z, s = 0.6, h = 0.8) => { box(G("unit"), x - s / 2, x + s / 2, y, y + h, z - s / 2, z + s / 2, "y"); };
  const pipe = (x, y, z, h = 1.4) => beam(G("unit"), [x, y, z], [x, y + h, z], 0.16);
  const house = (m, x0, x1, z0, z1, y0, y1, top = "gravel") => { box(G(m), x0, x1, y0, y1, z0, z1, "yY"); box(G("cap"), x0 - 0.06, x1 + 0.06, y1, y1 + 0.12, z0 - 0.06, z1 + 0.06, "yY"); plate(top, R(x0 - 0.06, x1 + 0.06, z0 - 0.06, z1 + 0.06), y1 + 0.12); };   // a stair or elevator house
  // A black steel fire escape: landings with rails at each level, and stairs between them
  const escape = (f, a, b, ys, out = 1.05) => { ys.forEach((y, i) => { balcony(f, a, b, y, out, "dark"); if (i) { const s = i % 2 ? [a + 0.5, b - 0.7] : [b - 0.7, a + 0.5]; for (const o of [0.3, 0.85]) beam(G("dark"), f.at(s[0], ys[i - 1], o), f.at(s[1], y, o), 0.07, 0.16); for (let k = 1; k < 9; k++) { const t = k / 9, p = s[0] + (s[1] - s[0]) * t, q = ys[i - 1] + (y - ys[i - 1]) * t; f.bar(G("dark"), p - 0.12, p + 0.12, q, q + 0.04, 0.32, 0.83, "t", false); } } }); };
  // A storefront: a frame of piers and a sign board without a sign over tall panes, one of them a door
  const shopfront = (f, a, b, y1, n, door, { frame: fm = "iron", board = 0.7, base = 0.5 } = {}) => {
    const p = (b - a) / n; for (let k = 0; k < n; k++) { const d = k === door, x0 = a + k * p + 0.12, x1 = a + (k + 1) * p - 0.12; if (!d) f.bar(G(fm), x0, x1, 0, base, -0.3, -0.05, "t", false); pane(f, d ? "winDoor" : "shop", x0, x1, d ? 0.05 : base, y1 - board, -0.28); }
    for (let k = 0; k <= n; k++) f.bar(G(fm), Math.max(a, a + k * p - 0.12), Math.min(b, a + k * p + 0.12), 0, y1 - board, -0.3, 0.05, ""); f.bar(G(fm), a, b, y1 - board, y1, -0.3, 0.1); f.bar(G(fm), a - 0.05, b + 0.05, y1 - 0.1, y1 + 0.08, 0, 0.26);
  };
  const leaves = (n, Rr, h, r0, seed) => {                                    // overlapping leafy blobs with smooth normals
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, 1), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.4) * Rr * 1.3 * (1.15 - k * 0.55), cx = Math.cos(a) * k * Rr * 0.72, cz = Math.sin(a) * k * Rr * 0.72, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i)), m = unit([v[0] + cx / Rr * 0.8, v[1] + 0.35, v[2] + cz / Rr * 0.8]);
        T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(uv.getX(j) * s * 3 + i * 0.37, uv.getY(j) * s * 2 + i * 0.21); T.n.push(...m);
      }
    }
    return T;
  };
  const WY = 0.03;                                                            // the top of the sidewalks
  const kerb = (pts) => { for (let i = 1; i < pts.length; i++) { const f = frame(pts[i - 1], pts[i]); f.bar(G("curb"), 0, f.L, -0.1, WY + 0.07, -0.18, 0); } };
  const trees = (at, grates = true) => {                                      // [x, z, size]
    const p = at.map(([x, z, k = 0.8], i) => [x, WY, z, i * 2.1, k]);
    inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.05, 3, 0.03], 0.2); for (const [x, z] of [[0.9, 0.3], [-0.7, 0.6], [0.1, -1]]) beam(T, [0.05, 2.7, 0.03], [x, 4.8, z], 0.1); }), p);
    inst("tree-crowns", "leaf", leaves(9, 2.5, 5.1, 1.2, 5), p.filter((_, i) => i % 3)); inst("tree-crowns-b", "leafB", leaves(9, 2.5, 5.1, 1.2, 6), p.filter((_, i) => i % 3 === 0));
    if (grates) inst("tree-grates", "soil", part((T) => box(T, -0.7, 0.7, 0, 0.03, -0.7, 0.7, "xXyzZ")), at.filter((a) => (a[2] ?? 0.8) < 1).map(([x, z]) => [x, WY + 0.01, z]));
  };
  const lamps = (at) => inst("street-lamps", "dark", part((T) => { box(T, -0.2, 0.2, 0, 0.6, -0.2, 0.2); beam(T, [0, 0.6, 0], [0, 8.4, 0], 0.15); beam(T, [0, 8.4, 0], [0, 8.9, 1.4], 0.1); beam(T, [0, 8.9, 1.4], [0, 8.9, 2.4], 0.28, 0.14); }), at);
  const shrubs = (at) => inst("shrubs", "leafB", leaves(1, 0.5, 0.35, 0.62, 3), at);
  const tables = (at) => { inst("deck-tables", "white", part((T) => { box(T, -0.75, 0.75, 0.7, 0.76, -0.45, 0.45, ""); box(T, -0.05, 0.05, 0, 0.7, -0.05, 0.05, "yY"); }), at); inst("deck-chairs", "dark", part((T) => { for (const x of [-1.15, 1.15]) { box(T, x - 0.24, x + 0.24, 0.4, 0.46, -0.24, 0.24, ""); const b = x < 0 ? x - 0.24 : x + 0.18; box(T, b, b + 0.06, 0, 0.9, -0.24, 0.24); } }), at); };

  const back = (m, f, y0, y1, a = 0, b = f.L, t = 0.3) => quad(G(m), f.at(a, y0, -t), f.at(b, y0, -t), f.at(b, y1, -t), f.at(a, y1, -t), f.n.map((v) => -v));
  // ================================================================ Platinum Tower
  {
    const ZP = 14.1, H = 3.09, F = (k) => ZP + k * H, T9 = F(9), N = 9, RT = [[0.6, 26.6], [30, 26], [30.7, 59], [1.4, 59.9]];
    const n = side(RT, 0), e = side(RT, 1), s = side(RT, 2), w = side(RT, 3), OUT = 0.14;
    // a recessed balcony: back wall of glass, two side walls, floor and ceiling, and a picket rail between the floor edges
    const loggia = (f, a, b, y, d = 1.5) => {
      pane(f, "loggia", a, b, y, y + H, -d); quad(G("steel"), f.at(a, y), f.at(a, y, -d), f.at(a, y + H, -d), f.at(a, y + H), f.t); quad(G("steel"), f.at(b, y), f.at(b, y, -d), f.at(b, y + H, -d), f.at(b, y + H), f.m);
      quad(G("concrete"), f.at(a, y + 0.1), f.at(b, y + 0.1), f.at(b, y + 0.1, -d), f.at(a, y + 0.1, -d), [0, 1, 0]); quad(G("steel"), f.at(a, y + H - 0.15), f.at(b, y + H - 0.15), f.at(b, y + H - 0.15, -d), f.at(a, y + H - 0.15, -d), [0, -1, 0]);
      f.flat(G("clear"), a, b, y + 0.12, y + 1.12, 0.06); f.bar(G("unit"), a, b, y + 1.1, y + 1.17, 0.03, 0.1, "t", false);
    };
    // one long face: B is a balcony bay, G a glass bay, "|" none; `cuts` are the bays' widths
    const face = (f, kinds, widths) => {
      const k = f.L / widths.reduce((a, b) => a + b, 0), S = [0]; for (const q of widths) S.push(S[S.length - 1] + q * k);
      for (let i = 0; i < N; i++) for (let j = 0; j < kinds.length; j++) { const a = S[j], b = S[j + 1], y = F(i); if (kinds[j] === "B") loggia(f, a, b, y); else pane(f, "band", a, b, y, y + H, -0.02); }
      for (let j = 0; j <= kinds.length; j++) { const c = Math.min(f.L - 0.17, Math.max(0.17, S[j])); f.bar(G("concrete"), c - 0.17, c + 0.17, ZP, T9, -0.02, 0.09, ""); }
      for (let i = 0; i <= N; i++) f.bar(G("concrete"), -0.12, f.L + 0.12, F(i) - 0.18, F(i) + 0.12, -0.05, OUT + 0.06);
    };
    const W8 = [4.2, 3.9, 4.1, 3.75, 3.75, 4.1, 3.9, 4.2]; face(w, "BGGBBGGB", W8); face(e, "BGGBBGGB", W8);
    // the south face, walked from the east: glass, a balcony bay, then the tall fin and the west glass bay
    face(s, "GGGBGG", [4, 4, 3.9, 5.5, 5.75, 5.75]);
    const fin = s.L * (17.4 / 28.9) + 0.05; s.bar(G("concrete"), fin - 0.32, fin + 0.32, 0, 50.5, 0.02, 0.62, "t");
    // the north face: gray-blue panels with windows, balconies at the street end
    { const cols = [[3, 5.6, "win3"], [8.4, 11, "win3"], [15.4, 18, "win3"], [20.8, 23.4, "win3"]], rows = []; for (let i = 0; i < N; i++) rows.push([F(i) + 0.75, F(i) + 2.75]); punch("steel", n, 0, n.L - 4.4, 9.4, T9 + 0.12, cols, rows, { deep: 0.15 }); wall("steel", n, n.L - 4.4, n.L, 9.4, ZP); for (let i = 0; i < N; i++) loggia(n, n.L - 4.4, n.L - 1.55, F(i)); wall("steel", n, n.L - 1.55, n.L, ZP, T9 + 0.12); for (let i = 1; i <= N; i++) n.bar(G("concrete"), 0, n.L, F(i) - 0.12, F(i) + 0.1, 0, 0.06); }
    // ---- the base: ribs and panels toward the expressway, louvers on the streets
    const pw = side(TOWER, 3), ps = side(TOWER, 2), pe = side(TOWER, 1);
    { const L = pw.L, p = L / 4; wall("panelB", pw, 0, L, 0, 7, [[p * 1.4, p * 1.4 + 1.1, 0.05, 2.2], [p * 3.2, p * 3.2 + 2.6, 0.8, 2.2]], 0.2); pw.flat(G("iron"), p * 1.4, p * 1.4 + 1.1, 0.05, 2.2, -0.2); pw.flat(G("louver"), p * 3.2, p * 3.2 + 2.6, 0.8, 2.2, -0.2); pw.flat(G("panelA"), 0, L, 7, ZP); pw.bar(G("concrete"), 0, L, 6.92, 7.08, 0, 0.05); for (let k = 0; k <= 4; k++) { const c = Math.min(L - 0.3, Math.max(0.3, k * p)); pw.bar(G("concrete"), c - 0.3, c + 0.3, 0, ZP - 0.18, 0, 0.2, ""); } }
    const slats = (f, a, b, y0, y1, piers, fins) => { f.flat(G("louver"), a, b, y0, y1, -0.12); for (const q of piers) { const c = Math.min(b - 0.42, Math.max(a + 0.42, q)); f.bar(G("concrete"), c - 0.42, c + 0.42, y0, y1, -0.12, 0.16, ""); } for (let q = a + fins; q < b - 0.4; q += fins) if (piers.every((v) => Math.abs(v - q) > 0.7)) f.bar(G("white"), q - 0.07, q + 0.07, y0, y1, -0.12, 0.13, ""); };
    { // Van Buren St (from the east): glass store, gray band and canopy, then the ramp door and panels
      const L = ps.L, a = fin - 0.1; slats(ps, 0, a, 6.4, ZP - 0.18, [0, 5.8, 11.6], 1.45); slats(ps, a, L, 6.9, ZP - 0.18, [L, a + 5.6], 1.9); ps.bar(G("metal"), 0, a, 5, 6.4, -0.3, 0.22); ps.bar(G("metal"), -0.4, 9.2, 5, 6.1, 0.2, 2.3);
      for (let k = 0; k < 4; k++) pane(ps, k === 2 ? "winDoor" : "retail", 0.5 + k * 2.75, 0.5 + (k + 1) * 2.75, 0.45, 5, -0.55); ps.bar(G("concrete"), 0, 11.6, 0, 0.45, -0.7, -0.4, "t"); for (const q of [0, 5.45, 11.2]) ps.bar(G("concrete"), q, q + 0.55, 0, 5, -0.6, 0.02, "");
      wall("panelA", ps, 11.7, a, 0, 5, [[12.4, 16.6, 0.4, 4.4]]); pane(ps, "retail", 12.4, 16.6, 0.4, 4.4, -0.25); wall("panelB", ps, a, L, 0, 6.9, [[a + 1.2, a + 4.9, 0.05, 3.5]], 0.35); ps.flat(G("iron"), a + 1.2, a + 4.9, 0.05, 3.5, -0.35); for (const q of [a + 5.6, L - 0.3]) ps.bar(G("concrete"), q - 0.3, q + 0.3, 0, 6.9, 0, 0.16, "");
    }
    { // Desplaines St (from the north): a door for cars, the residents' entrance under a black canopy, then glass to the corner
      const L = pe.L, p = L / 4; slats(pe, 0, L, 6.4, ZP - 0.18, [0, p, 2 * p, 3 * p, L], p / 6); pe.bar(G("metal"), 0, L, 5, 6.4, -0.3, 0.3);
      wall("white", pe, 0, 6.4, 0, 5, [[0.7, 4.1, 0.05, 3.3]], 0.3); pe.flat(G("unit"), 0.7, 4.1, 0.05, 3.3, -0.3); for (let k = 0; k < 4; k++) pe.bar(G("iron"), 0.7, 4.1, 0.75 + k * 0.65, 0.8 + k * 0.65, -0.3, -0.27, "", false);
      pane(pe, "winDoor", 6.6, 10.4, 0.05, 5, -0.6); pe.bar(G("dark"), 6.1, 11.05, 3.3, 5.02, -0.3, 2.7); for (let k = 0; k < 7; k++) { const a = 10.8 + k * (L - 11.3) / 7, b = 10.8 + (k + 1) * (L - 11.3) / 7; pane(pe, k === 3 ? "winDoor" : "retail", a, b, 0.45, 5, -0.55); }
      pe.bar(G("concrete"), 10.8, L, 0, 0.45, -0.7, -0.4, "t"); for (const q of [6.4, 10.4, 10.8 + (L - 11.3) * 3 / 7, L - 0.5]) pe.bar(G("concrete"), q, q + 0.5, 0, 5, -0.6, 0.02, "");
      quad(G("steel"), pe.at(0, ZP - 0.21), pe.at(L, ZP - 0.21), pe.at(L, ZP - 0.21, 0.55), pe.at(0, ZP - 0.21, 0.55), [0, -1, 0]);
    }
    plate("roof", RT, T9 + 0.05); plate("walk", [[1.2, 27.2], [10.5, 27], [11.5, 59], [1.9, 59.3]], T9 + 0.12);
    // ---- the two top floors, set back on the west and east, under a deep white roof edge
    const U = [[10.6, 26.45], [30, 26], [30.7, 59], [11.9, 59.55]], Y2 = 45.1, YT = 48.5, un = side(U, 0), ue = side(U, 1), us = side(U, 2), uw = side(U, 3), RF = 49.6;
    { const L = uw.L; for (const [y0, y1] of [[T9, Y2], [Y2, YT]]) { pane(uw, "band", 0.2, 5, y0, y1, -0.02); pane(uw, "band", 5, 9.8, y0, y1, -0.02); pane(uw, "band", 9.8, 14.4, y0, y1, -0.02); pane(uw, "band", 14.4, 19, y0, y1, -0.02); uw.flat(G("panelA"), 19, 28.2, y0, y1, -0.02); pane(uw, "band", 28.2, L, y0, y1, -0.02); } uw.bar(G("concrete"), 0, L, Y2 - 0.15, Y2 + 0.1, 0, 0.1); for (const q of [0, 9.7, 18.9, 28.1, L - 0.25]) uw.bar(G("concrete"), q, q + 0.25, T9, YT, 0, 0.1, ""); }
    { const L = ue.L, p = L / 4, D = 1.5; for (const [y0, y1] of [[T9, Y2], [Y2, YT]]) for (let k = 0; k < 8; k++) pane(ue, k % 4 === 1 ? "winDoor" : "band", k * L / 8, (k + 1) * L / 8, y0, y1, -D); ue.bar(G("concrete"), 0, L, Y2 - 0.15, Y2 + 0.1, -D, -D + 0.12); ue.flat(G("clear"), 0, L, T9 + 0.12, T9 + 1.2, 0); ue.bar(G("unit"), 0, L, T9 + 1.18, T9 + 1.25, -0.04, 0.04, "t", false);
      for (let k = 0; k <= 4; k++) { const c = Math.min(L - 0.36, Math.max(0.36, k * p)); ue.bar(G("white"), c - 0.3, c + 0.3, T9, YT, -0.35, 0.18, ""); beam(G("white"), ue.at(c, 47.9, 0.1), ue.at(c, 47.6, 2.2), 0.16); if (k < 4) { const a = k * p + 0.35, b = (k + 1) * p - 0.35, c0 = ue.at(a, 47.95, 0.1), c1 = ue.at(b, 47.95, 0.1), c2 = ue.at(b, 47.65, 2.2), c3 = ue.at(a, 47.65, 2.2); quad(G("awning"), c0, c1, c2, c3, [0, 1, 0]); quad(G("awning"), c0, c1, c2, c3, [0, -1, 0]); for (let j = 1; j < 5; j++) { const q = a + j * (b - a) / 5; beam(G("white"), ue.at(q, 48, 0.1), ue.at(q, 47.7, 2.2), 0.07); } } } ue.bar(G("white"), 0, L, 47.55, 47.7, 2.12, 2.24); }
    { const L = us.L; for (const [y0, y1] of [[T9, Y2], [Y2, YT]]) { for (const [a, b] of [[0.6, 4.2], [4.2, 7.8]]) pane(us, "band", a, b, y0, y1, -0.02); us.flat(G("panelB"), 7.8, 11.9, y0, y1, -0.02); pane(us, "band", 11.9, 15, y0, y1, -0.02); pane(us, "band", 15, L, y0, y1, -0.02); us.bar(G("concrete"), 7.8, L, y0 - 0.12, y0 + 0.12, 0, 0.1); } us.bar(G("white"), 0.03, 0.7, T9 - 0.4, YT, 0, 0.35); us.bar(G("white"), 0.7, 8.2, T9 - 0.4, T9 + 0.3, 0, 0.35); us.bar(G("concrete"), 0.7, 7.8, Y2 - 0.15, Y2 + 0.1, 0, 0.1); us.bar(G("white"), 7.5, 8.2, T9 + 0.3, YT, 0, 0.35, ""); }
    punch("steel", un, 0, un.L - 1.6, T9 + 0.12, YT, [[2.5, 5.1, "win3"], [7.5, 10.1, "win3"], [12.6, 15.2, "win3"]], [[T9 + 0.8, T9 + 2.7], [Y2 + 0.8, Y2 + 2.8]], { deep: 0.15 });
    { const O = [[10.2, 26.05], [30.4, 25.6], [31.1, 59.4], [11.5, 59.95]]; for (let i = 0; i < 4; i++) { const f = side(O, i); f.bar(G("white"), 0, f.L, YT, 50.35, -0.5, 0); } plate("roof", O.map(([x, z], i) => [x + (i === 0 || i === 3 ? 0.5 : -0.5), z + (i < 2 ? 0.5 : -0.5)]), RF); for (let i = 1; i < 2; i++) { const a = [30.4, 25.6], b = [31.1, 59.4]; quad(G("white"), [a[0] - 2.6, YT, a[1]], [a[0], YT, a[1]], [b[0], YT, b[1]], [b[0] - 2.6, YT, b[1]], [0, -1, 0]); } }
    // the sun rooms on the terrace, the terrace's parapet, hedges between the gardens, tables and umbrellas
    { const S = [[7.1, 37.6], [10.9, 37.5], [11.3, 55.2], [7.6, 55.3]], sw = side(S, 3), sn = side(S, 0), ss = side(S, 2); for (let k = 0; k < 4; k++) pane(sw, k % 2 ? "winDoor" : "band", k * sw.L / 4, (k + 1) * sw.L / 4, T9 + 0.1, 44.6, 0); for (const f of [sn, ss]) pane(f, "band", 0, f.L, T9 + 0.1, 44.6, 0); for (let k = 0; k <= 4; k++) sw.bar(G("white"), Math.max(0, k * sw.L / 4 - 0.15), Math.min(sw.L, k * sw.L / 4 + 0.15), T9, 44.6, 0, 0.12, ""); const Q = [[6.6, 37.2], [10.95, 37.1], [11.35, 55.6], [7.1, 55.7]]; plate("roof", Q, 45); for (const i of [0, 2, 3]) { const f = side(Q, i); f.bar(G("white"), 0, f.L, 44.55, 45, -0.3, 0, "b"); } }
    for (const [f, a, b] of [[w, 0, w.L], [n, 0, 9.8], [s, 18.6, s.L]]) { f.bar(G("concrete"), a, b, T9 + 0.12, 43.05, -0.3, 0.1); }
    const hedge = [], tb = []; for (const z of [35.2, 43.2, 51.3]) for (let k = 0; k < 6; k++) hedge.push([1.8 + k * 0.95 + z * 0.01, T9 + 0.12, z, k, 1]); for (const z of [30, 39.2, 47.2, 55.6]) tb.push([3.9, T9 + 0.12, z, z]); shrubs(hedge.concat([[2.2, T9 + 0.12, 28, 1, 0.9], [2.4, T9 + 0.12, 58, 2, 0.9], [2.2, T9 + 0.12, 41, 2, 0.8], [2.3, T9 + 0.12, 49.2, 2, 0.8]])); tables(tb);
    inst("umbrellas", "umbrella", part((V) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, b = a + Math.PI / 4, p = [Math.cos(a) * 1.3, 2.2, Math.sin(a) * 1.3], q = [Math.cos(b) * 1.3, 2.2, Math.sin(b) * 1.3]; quad(V, p, q, [0, 2.7, 0], [0, 2.7, 0], [0, 1, 0]); quad(V, p, q, [0, 2.65, 0], [0, 2.65, 0], [0, -1, 0]); } box(V, -0.04, 0.04, 0, 2.65, -0.04, 0.04, "yY"); }), [tb[1], tb[3]]);
    // roof machines, where the aerial has them
    house("white", 19.6, 25.6, 37.6, 41.6, RF, 51.4, "roof"); for (const [x, z, a, b, h] of [[13.6, 34.8, 2.6, 2.4, 1.7], [22.4, 33.2, 1.8, 2, 1.5], [23.2, 36.2, 1.8, 1.6, 1.4], [16.8, 35.6, 1.6, 1.6, 1.3], [16.6, 48, 1.7, 1.5, 1.4], [23.6, 47.8, 2, 1.6, 1.4], [15.6, 53.8, 1.5, 1.8, 1.4], [23, 53.6, 1.7, 1.5, 1.4], [16.8, 43, 1.6, 1.6, 1.3]]) rtu(x, RF, z, a, b, h); { const T = G("unit"); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, b = a + Math.PI / 5, P = (t, y) => [19.4 + Math.cos(t) * 1.4, y, 34.6 + Math.sin(t) * 1.4]; quad(T, P(a, RF), P(b, RF), P(b, 50.9), P(a, 50.9), [Math.cos(a + 0.3), 0, Math.sin(a + 0.3)]); quad(G("dark"), P(a, 50.9), P(b, 50.9), [19.4, 50.9, 34.6], [19.4, 50.9, 34.6], [0, 1, 0]); } } for (const [x, z] of [[14, 30], [19, 45], [21, 51], [27, 45], [14, 57], [27, 31]]) vent(x, RF, z); beam(G("unit"), [18.6, RF + 0.3, 45.4], [18.6, RF + 0.3, 52], 0.3);
  }
  // ================================================================ the firehouse, 324 S. Desplaines
  {
    const RF = 9.5, TOP = 10.5, n = side(FIRE, 0), e = side(FIRE, 1), j = side(FIRE, 2), r = side(FIRE, 3), w = side(FIRE, 5), L = e.L, up = [5.75, 7.75], doors = [[4.6, 7.4], [8.3, 11.1]];
    const holes = [[1.3, 2.5, ...up], [3.5, 4.7, ...up], [5.4, 6.6, ...up], [9.1, 10.3, ...up], ...doors.map(([a, b]) => [a, b, 0.05, 4.4])]; wall("fire", e, 0, L, 0, TOP, holes, 0.3); holes.slice(0, 4).forEach((h) => { pane(e, "win1", ...h, -0.3); e.bar(G("stone"), h[0] - 0.15, h[1] + 0.15, h[3], h[3] + 0.4, 0, 0.1); e.bar(G("stone"), (h[0] + h[1]) / 2 - 0.17, (h[0] + h[1]) / 2 + 0.17, h[3] + 0.4, h[3] + 0.62, 0, 0.16); e.bar(G("stone"), h[0] - 0.15, h[1] + 0.15, h[2] - 0.2, h[2], 0, 0.14); });
    for (const [a, b] of doors) { e.flat(G("door"), a, b, 0.05, 4.4, -0.3); arch(e, "fire", "stone", a, b, 3.2, 1.2, 0.3, 0.42, 0.14, 10); for (const q of [a - 0.42, b]) for (let k = 0; k < 4; k++) e.bar(G("stone"), q, q + 0.42, 0.02 + k * 0.8, 0.78 + k * 0.8, 0, k % 2 ? 0.1 : 0.14); for (let k = 1; k < 4; k++) e.bar(G("dark"), a + k * 0.7 - 0.03, a + k * 0.7 + 0.03, 0.1, 4, -0.3, -0.27, "", false); pane(e, "win4", a + 0.2, b - 0.2, 2.1, 2.9, -0.28); e.bar(G("stone"), (a + b) / 2 - 0.2, (a + b) / 2 + 0.2, 4.3, 5, 0.02, 0.24); }
    const crown = (f, a, b) => { f.bar(G("stone"), a, b, 8.3, 8.75, 0, 0.14); f.bar(G("stone"), a, b, 8.75, 9.05, 0, 0.36); f.bar(G("stone"), a, b, 9.05, 9.35, 0, 0.6); const k = Math.round((b - a) / 0.8); for (let i = 0; i < k; i++) f.bar(G("stone"), a + (i + 0.3) * (b - a) / k, a + (i + 0.7) * (b - a) / k, 8.45, 8.75, 0.14, 0.32, "b"); f.bar(G("stone"), a, b, TOP, TOP + 0.16, -0.36, 0.08); f.bar(G("stone"), a, b, 0, 0.75, 0, 0.1, "t"); };
    crown(e, 0, L); const M0 = 17.6; punch("fire", n, M0, n.L, 0, TOP, [[M0 + 1.4, M0 + 2.9, "win2"], [M0 + 5.4, M0 + 7.4, "win3"], [M0 + 10.2, M0 + 11.7, "win2"]], [up], { trim: "stone", lintel: true, extra: [[M0 + 5.6, M0 + 7.2, 0.05, 2.7], [M0 + 1.4, M0 + 2.9, 1.4, 3.3], [M0 + 10.2, M0 + 11.7, 1.4, 3.3]] }); crown(n, M0, n.L); n.flat(G("green"), M0 + 5.6, M0 + 7.2, 0.05, 2.7, -0.25); for (const a of [1.4, 10.2]) { pane(n, "win2", M0 + a, M0 + a + 1.5, 1.4, 3.3, -0.25); n.bar(G("stone"), M0 + a - 0.12, M0 + a + 1.62, 1.2, 1.4, 0, 0.12); n.bar(G("stone"), M0 + a - 0.12, M0 + a + 1.62, 3.3, 3.6, 0, 0.08); }
    for (const q of [5.15, 7.2]) n.bar(G("stone"), M0 + q, M0 + q + 0.45, 0, 2.9, 0, 0.22, ""); n.bar(G("stone"), M0 + 5, M0 + 7.8, 2.9, 3.4, 0, 0.34); n.bar(G("stone"), M0 + 5.4, M0 + 7.4, 3.4, 3.75, 0, 0.18);
    punch("common", n, 0, M0, 0, 9.9, [[2, 3.6, "win2"], [6, 7.6, "win2"], [10, 11.6, "win2"], [14, 15.6, "win2"]], [[1.6, 3.4], [5.8, 7.6]], { trim: "cap" }); wall("common", w, 0, 7.7, 0, 13.9); punch("common", w, 7.7, w.L, 0, 9.9, [[9.6, 11.2, "win2"], [13, 14.6, "win2"]], [[5.8, 7.6]], { trim: "cap", extra: [[9.4, 13, 0.1, 3.4]] }); w.flat(G("door"), 9.4, 13, 0.1, 3.4, -0.25);
    wall("fire", j, 0, j.L, 0, TOP); wall("fire", r, 0, r.L, 0, TOP, [[0.5, 3.1, 0.05, 2.8]]); r.flat(G("white"), 0.5, 3.1, 0.05, 2.8, -0.25); r.bar(G("stone"), 0, r.L, TOP, TOP + 0.16, -0.36, 0.08);
    back("fire", e, RF, TOP); back("common", n, RF, TOP, M0, n.L); back("common", n, RF, 9.9, 0, M0); n.bar(G("cap"), 0, M0, 9.9, 10.02, -0.36, 0.06); back("common", w, RF, 9.9, 7.7, w.L); w.bar(G("cap"), 7.7, w.L, 9.9, 10.02, -0.36, 0.06);
    plate("roof", FIRE, RF); { const x0 = 0.62, x1 = 25.6, z0 = 18.9, z1 = 26.45; quad(G("common"), [x0, RF, z0], [x1, RF, z0], [x1, 14, z0], [x0, 14, z0], [0, 0, -1]); quad(G("common"), [x1, RF, z0], [x1, RF, z1 - 0.3], [x1, 14, z1 - 0.3], [x1, 14, z0], [1, 0, 0]); quad(G("common"), [x0 - 0.05, 9.9, z0], [x0 - 0.05, 9.9, z1], [x0 - 0.05, 14, z1], [x0 - 0.05, 14, z0], [-1, 0, 0]); plate("roof", [[x0 - 0.1, z0 - 0.05], [x1 + 0.05, z0 - 0.05], [x1 + 0.05, 26.1], [x0 - 0.1, 26.58]], 14); const f = frame([x0, z0], [x1, z0]); f.bar(G("cap"), -0.08, f.L + 0.08, 13.86, 14.1, -0.25, 0.08); for (let k = 0; k < 5; k++) f.flat(G("win3"), 2 + k * 4.8, 4.4 + k * 4.8, 10.9, 12.6, 0.02, [[0, 0], [0.25, 0], [0.25, 1], [0, 1]]); }
    rtu(8, RF, 13.4, 2.4, 1.6); rtu(13, RF, 15.6, 1.6, 1.6); rtu(23.4, RF, 13, 2, 1.6); for (const [x, z] of [[4, 12], [18, 12], [28, 17], [27, 12.6]]) vent(x, RF, z); box(G("fire"), 20.4, 21.8, RF, 12.6, 16.6, 18, "y"); box(G("dark"), 20.7, 21.5, 12.6, 12.7, 16.9, 17.7, "y"); beam(G("unit"), [29.6, RF, 10.6], [29.6, 15.4, 10.6], 0.09);
    for (const [x, z] of [[33.6, 12.6], [33.6, 21.4]]) { box(G("pot"), x - 1.1, x + 1.1, WY, 0.95, z - 0.8, z + 0.8, "yY"); plate("soil", R(x - 1.1, x + 1.1, z - 0.8, z + 0.8), 0.95); }
  }
  // ================================================================ the garages under one green roof
  {
    const EV = 2.75, RG = 5.35, n = side(GARAGES, 0), e = side(GARAGES, 1), s = side(GARAGES, 2), w = side(GARAGES, 3), hs = [], q = s.L / 11; for (let k = 0; k < 11; k++) hs.push([k * q + 0.28, (k + 1) * q - 0.28, 0.05, 2.3]);
    wall("wash", s, 0, s.L, 0, EV, hs, 0.2); hs.forEach(([a, b, c, d]) => { s.flat(G("white"), a, b, c, d, -0.2); for (let k = 1; k < 4; k++) s.bar(G("cap"), a, b, k * 0.56, k * 0.56 + 0.04, -0.2, -0.18, "", false); }); wall("wash", n, 0, n.L, 0, EV);
    for (const f of [e, w]) { wall("wash", f, 0, f.L, 0, EV, f === e ? [[4.6, 6, 0.9, 2.2]] : []); quad(G("wash"), f.at(0, EV), f.at(f.L, EV), f.at(f.L / 2, RG - 0.1), f.at(f.L / 2, RG - 0.1), f.n); } pane(e, "win2", 4.6, 6, 0.9, 2.2, -0.25); e.bar(G("green"), 4.4, 6.2, 2.2, 2.4, 0, 0.1);
    const A = n.at(-0.4, EV - 0.1, 0.45), Bb = n.at(n.L + 0.4, EV - 0.1, 0.45), C = s.at(-0.4, EV - 0.1, 0.45), D = s.at(s.L + 0.4, EV - 0.1, 0.45), r0 = [(A[0] + D[0]) / 2, RG, (A[2] + D[2]) / 2], r1 = [(Bb[0] + C[0]) / 2, RG, (Bb[2] + C[2]) / 2];
    quad(G("shingle"), A, Bb, r1, r0, [0, 1, -0.4]); quad(G("shingle"), C, D, r0, r1, [0, 1, 0.4]); beam(G("green"), r0, r1, 0.3, 0.12); for (const [a, b] of [[A, Bb], [C, D], [A, r0], [D, r0], [Bb, r1], [C, r1]]) beam(G("green"), a, b, 0.1, 0.2); for (let k = 0; k < 11; k++) { const x = 1.2 + k * 2.75; box(G("unit"), x - 0.22, x + 0.22, 4.85, 5.32, -12.05, -11.6, "y"); }
  }
  // ================================================================ the store, 711 W. Jackson
  {
    const RF = 6.3, TOP = 7.1, n = side(STORE, 0), e = side(STORE, 1), s1 = side(STORE, 2), e2 = side(STORE, 3), s = side(STORE, 4), w = side(STORE, 5);
    const bay = (f, a0, N, wd, kind) => { for (let k = 0; k < N; k++) { const a = a0 + k * wd, t = kind(k); f.bar(G("tan"), a, a + 0.75, 0, 6.5, 0, 0.18, "t"); if (t === "g") { pane(f, "shop", a + 0.75, a + wd / 2 + 0.38, 0.6, 3.6, 0.02); pane(f, "shop", a + wd / 2 + 0.38, a + wd, 0.6, 3.6, 0.02); f.bar(G("tan"), a + 0.75, a + wd, 0, 0.6, 0, 0.1, "t"); f.bar(G("redPanel"), a + 0.75, a + wd, 3.6, 4.2, 0, 1.1); } else if (t === "d") { pane(f, "winDoor", a + 0.75, a + wd / 2 + 0.38, 0.05, 3.6, 0.02); pane(f, "winDoor", a + wd / 2 + 0.38, a + wd, 0.05, 3.6, 0.02); f.bar(G("redPanel"), a + 0.75, a + wd, 3.6, 4.4, 0, 1.6); } else { f.bar(G("tan"), a + 1.3, a + wd - 0.55, 1.1, 3.5, 0, 0.06); f.bar(G("tan"), a + 0.75, a + wd, 4.1, 4.4, 0, 0.08, "tb", false); } } f.bar(G("tan"), a0 + N * wd, a0 + N * wd + 0.75, 0, 6.5, 0, 0.18, "t"); };
    for (const f of [n, w]) { wall("shopBrick", f, 0, f.L, 0, TOP); f.bar(G("tan"), 0, f.L, 6.5, 6.8, 0, 0.26); f.bar(G("cap"), 0, f.L, TOP, TOP + 0.12, -0.35, 0.1); back("tan", f, RF, TOP); }
    bay(n, 0, 5, 6.1, (k) => (k === 0 ? "d" : k < 3 ? "g" : "b")); bay(w, 0.2, 9, 7.16, (k) => (k === 8 ? "g" : "b"));
    w.bar(G("redPanel"), 7.9, 14, 3.1, 6.3, 0.02, 0.24);                       // a red panel facing the expressway, its sign left out
    { const a = w.L - 13.5, b = w.L; w.bar(G("shopBrick"), a, b, TOP + 0.12, 9.6, -0.55, 0, ""); w.bar(G("tan"), a - 0.1, b + 0.1, 9.6, 10, -0.65, 0.15); w.bar(G("redPanel"), a + 1, b - 1, 7.4, 9.3, 0, 0.16); n.bar(G("shopBrick"), 0.02, 4.8, TOP + 0.12, 9.6, -0.55, 0.02, ""); n.bar(G("tan"), 0.2, 4.9, 9.6, 10, -0.65, 0.15); n.bar(G("redPanel"), 0.9, 4.2, 7.4, 9.3, 0.02, 0.18); for (let k = 0; k < 4; k++) beam(G("dark"), w.at(a + 1.4 + k * 3.4, 9.2, -0.55), w.at(a + 1.4 + k * 3.4, RF, -2.4), 0.12); }
    wall("wash", s, 0, s.L, 0, TOP, [[3, 6.4, 1.1, 4.4], [7.6, 11, 1.1, 4.4], [14, 15.1, 0.05, 2.3]], 0.3); for (const a of [3, 7.6]) { s.flat(G("unit"), a, a + 3.4, 1.1, 4.4, -0.3); s.bar(G("dark"), a - 0.2, a + 3.6, 0.5, 1.1, 0, 0.35); s.bar(G("dark"), a - 0.4, a + 3.8, 4.5, 4.7, 0, 1.4); } s.flat(G("iron"), 14, 15.1, 0.05, 2.3, -0.3);
    for (const f of [e2, s1]) wall("wash", f, 0, f.L, 0, TOP); wall("wash", e, 35.1, 42.1, 0, TOP); wall("wash", e, 42.1, e.L, 0, TOP); for (const f of [s, e2, s1]) { back("tan", f, RF, TOP); f.bar(G("cap"), 0, f.L, TOP, TOP + 0.12, -0.35, 0.08); } back("tan", e, RF, TOP, 35.2, e.L); e.bar(G("cap"), 35.2, e.L, TOP, TOP + 0.12, -0.35, 0.08);
    plate("roof", STORE, RF); for (const [x, z, a, b, h] of [[-23.4, -50.4, 2.4, 2.4, 1.5], [-17, -42.4, 1.4, 3.2, 1.6], [-22.4, -23.6, 2, 3, 1.5], [-9, -23.6, 1.4, 3, 1.5], [-27.4, -8.6, 1.4, 2.4, 1.4], [-23, 0.8, 1.4, 1.4, 1.1], [-9.8, -53, 2.2, 3, 1.5], [-9.6, -43.4, 1.8, 1.8, 1.3], [-17.2, 1.4, 2, 2, 1.3]]) rtu(x, RF, z, a, b, h);
    for (const x of [-22.4, -18.2]) { box(G("unit"), x - 1, x + 1, RF + 0.5, RF + 2, -14.6, -6.6, ""); for (let k = 0; k < 6; k++) box(G("dark"), x - 0.55, x + 0.55, RF + 2, RF + 2.06, -14.2 + k * 1.28, -13.3 + k * 1.28, "y"); for (const z of [-14.2, -7.1]) box(G("dark"), x - 0.9, x + 0.9, RF, RF + 0.5, z, z + 0.15, "yY"); } for (const [x, z] of [[-28, -45], [-27.4, -40.4], [-20, -34], [-29, -28], [-13, -30], [-26, -18], [-12, -14], [-14, -50], [-26, -2]]) vent(x, RF, z, 0.7, 0.7); beam(G("unit"), [-28.4, RF + 0.2, -46], [-20, RF + 0.2, -46], 0.2);
  }
  // ================================================================ 701 W. Jackson: the six-floor loft
  {
    const FL = [4.95, 8.97, 13, 17.02, 21.05], TOP = 26, RF = 25, n = side(LOFT, 0), e = side(LOFT, 1), s = side(LOFT, 2), e2 = side(LOFT, 3), s2 = side(LOFT, 4), w = side(LOFT, 5);
    const front = (f, kinds, a0) => { const N = kinds.length, p = (f.L - a0) / N, cols = [], low = []; for (let k = 0; k < N; k++) { cols.push([a0 + k * p + 0.62, a0 + (k + 1) * p - 0.62, kinds[k] === "B" ? "winDoor" : "win3"]); low.push([a0 + k * p + 0.6, a0 + (k + 1) * p - 0.6, 0.85, 4.1]); }
      punch("loft", f, 0, f.L, 0, TOP, cols.filter((c) => c[2] === "win3"), lv(FL, 0.6, 3.05), { trim: "cap", extra: [...low, ...cols.filter((c) => c[2] !== "win3").flatMap(([a, b]) => FL.map((y) => [a, b, y + 0.12, y + 3.05]))] }); cols.forEach(([a, b, m]) => { if (m !== "win3") for (const y of FL) { pane(f, m, a, b, y + 0.12, y + 3.05, -0.25); balcony(f, a - 0.15, b + 0.15, y + 0.12, 1.45, "dark"); for (const q of [a, b]) beam(G("dark"), f.at(q, y - 0.9, 0), f.at(q, y - 0.02, 1.2), 0.09); } });
      low.forEach(([a, b, c, d]) => { pane(f, "win4", a, b, c, d, -0.25); f.bar(G("cap"), a - 0.1, b + 0.1, c - 0.25, c, 0, 0.12); }); for (let k = 0; k <= N; k++) { const a = Math.max(0, a0 + k * p - 0.42), b = Math.min(f.L, a0 + k * p + 0.42); f.bar(G("loft"), a, b, 0, 24.6, 0, 0.15, "t"); f.bar(G("cap"), a - 0.04, b + 0.04, 0, 1.15, 0, 0.24, "t"); }
      for (const y of [4.6, 20.6, 24.7]) f.bar(G("cap"), 0, f.L, y, y + 0.22, 0, 0.2); f.bar(G("loft"), 0, f.L, 25.5, 25.75, 0, 0.12); f.bar(G("cap"), 0, f.L, TOP, TOP + 0.14, -0.35, 0.08); back("loft", f, RF, TOP); };
    front(n, "WBWWBWB", 0); front(e, "BWWBW", 1.6);
    // the pale painted rear walls: balconies over the court, and the wall that rises over the store
    const bal = (f, cols, bays2) => { punch("pink", f, 0, f.L, 0, 25.6, cols, lv(FL, 0.8, 2.9), { trim: "cap", extra: [...bays2.flatMap(([a, b]) => FL.map((y) => [a, b, y + 0.12, y + 2.9])), ...cols.map(([a, b]) => [a, b, 1.1, 3.4])] }); cols.forEach(([a, b, m]) => pane(f, m, a, b, 1.1, 3.4, -0.25)); for (const [a, b] of bays2) for (const y of FL) { pane(f, "winDoor", a, b, y + 0.12, y + 2.9, -0.25); balcony(f, a - 0.5, b + 0.5, y + 0.12, 1.4, "dark"); } back("pink", f, RF, 25.6); f.bar(G("cap"), 0, f.L, 25.6, 25.72, -0.35, 0.07); };
    bal(s, [[1.2, 3, "win2"], [8, 9.8, "win2"], [11.4, 13.2, "win2"], [18.4, 20.2, "win2"]], [[4.6, 6.8], [14.6, 16.8]]); bal(e2, [[0.9, 2.5, "win2"]], [[4.8, 7]]); punch("pink", s2, 0, s2.L, 0, 25.6, [[1, 2.8, "win2"], [4.6, 6.4, "win2"]], lv(FL, 0.8, 2.9), { trim: "cap" }); back("pink", s2, RF, 25.6); s2.bar(G("cap"), 0, s2.L, 25.6, 25.72, -0.35, 0.07);
    punch("pink", w, 0, w.L, 6.2, 25.6, [[6.2, 8, "win2"], [9.4, 11.2, "win2"]], lv(FL.slice(1), 0.8, 2.8), { trim: "cap" }); back("pink", w, RF, 25.6); w.bar(G("cap"), 0, w.L, 25.6, 25.72, -0.35, 0.07); w.bar(G("cap"), 0, w.L, 13.6, 13.62, 0, 0.03, "", false);
    { const a = 7, z = -25.6; block("pink", a - 0.1, 8.4, 0, 4, -25.7, -22.65, "roof"); block("wash", -0.95, a - 0.12, 0, 2.3, -25.55, -22.8, "roof"); }
    plate("roof", LOFT, RF); house("white", 15.4, 18.7, -55.4, -49, RF, 28.2, "roof"); house("pink", -1, 1.2, -48, -40.4, RF, 28.5, "roof"); house("white", 3.2, 6.7, -31.8, -26.6, RF, 27.9, "roof"); { const a = 2.6, b = 11.4; box(G("wood"), a, b, RF, 26.1, -49.4, -42.6, "yY"); plate("wood", R(a, b, -49.4, -42.6), 26.1); for (const [x0, x1, z0, z1] of [[a, b, -49.4, -49.3], [a, b, -42.7, -42.6], [b - 0.1, b, -49.3, -42.7]]) box(G("wood"), x0, x1, 26.1, 27.1, z0, z1, "y"); box(G("wood"), 7.6, 11.2, 26.1, 26.6, -49.2, -48.5, "y"); plate("wood", R(-0.6, 3, -31.6, -26), RF + 0.15); }
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) rtu(20.8 + i * 1.7, RF, -43.6 + j * 1.8, 1, 1, 1.1); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) rtu(11.8 + i * 1.6, RF, -57.6 + j * 1.7, 1, 1, 1.1); for (const [x, z] of [[20.2, -56], [22, -56], [20.2, -54], [22, -54], [13, -40], [14.8, -40], [13, -38.2], [2, -57], [4, -57], [6, -54]]) rtu(x, RF, z, 1, 1, 1.1); for (const [x, z] of [[8, -56], [17, -45], [26, -50], [1, -36], [4, -38]]) vent(x, RF, z);
  }
  // ================================================================ sidewalks, the lawn under the court's trees, planters
  plate("walk", [[-33, -65], [32, -65.4], [34.6, -63.4], [36.6, -7.4], [30.4, -7.4], [30.2, -19], [29.3, -19], [29, -36.2], [28.6, -61.1], [-33.1, -60.3]], WY); kerb([[36.6, -7.4], [34.6, -63.4], [32, -65.4], [-33, -65]]);
  plate("walk", [[31.2, 9.4], [36.8, 9.3], [37.6, 60.4], [34.4, 63.4], [0.4, 64], [0.4, 59.95], [1.4, 59.9], [30.2, 59], [29.5, 26], [30.6, 26], [30.5, 22.3], [31.5, 22.2]], WY); kerb([[36.8, 9.3], [37.6, 60.4], [34.4, 63.4], [0.4, 64]]);
  plate("grass", [[8.6, -35.7], [29, -36], [29.1, -28], [8.8, -29.4]], 0.05);
  trees([[13, -32.6, 1.15], [18, -32.4, 1.2], [23.4, -32.2, 1.1], [27.6, -31, 1], [33.2, -57.4, 1.1], [33.4, -50, 1.15], [33.6, -42.6, 1.05], [34, -34, 1.1], [34.2, -25.6, 1.15], [34.6, -16.4, 1.05], [18.8, 62.4, 0.62], [25.4, 62.2, 0.6]]);
  { const pots = [[33.9, 34], [33.9, 36.8], [35, 39.4], [34.6, 56.6], [34.9, 60.4], [5.4, 62.3], [9, 62.3], [13.8, 62.2], [30, 61.9]]; inst("planters", "pot", part((T) => { for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, b = a + Math.PI / 5, P = (t, r, y) => [Math.cos(t) * r, y, Math.sin(t) * r]; quad(T, P(a, 0.42, 0), P(b, 0.42, 0), P(b, 0.7, 0.85), P(a, 0.7, 0.85), [Math.cos(a + 0.3), -0.2, Math.sin(a + 0.3)]); } }), pots.map(([x, z]) => [x, WY, z])); inst("planter-shrubs", "leaf", leaves(1, 0.5, 0.3, 0.72, 4), pots.map(([x, z], i) => [x, WY + 0.72, z, i, 1])); }
  lamps([[-20, WY, -64.4, 0], [14, WY, -64.7, 0], [35.6, WY, -46, -Math.PI / 2], [36.6, WY, 30, -Math.PI / 2], [12, WY, 63.3, Math.PI]].map(([x, y, z, r]) => [x, y, z, z < -60 ? r + Math.PI : z > 60 ? 0 : r + Math.PI]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `${NAME}-${name}`; if (name === "rail" || name === "clear") mesh.renderOrder = 2; group.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size };
  return group;
}
