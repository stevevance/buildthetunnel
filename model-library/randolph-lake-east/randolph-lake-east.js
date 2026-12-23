// The Randolph and Lake rows between the Kennedy Expressway and Desplaines St, West Loop, Chicago: nine old loft and store
// buildings, for Chicago Cityscape's Real-Time Development Map.
//
//   660-662 W. Randolph: four floors of dark red brick, with three rows of arched windows under pale stone hoods.
//   656-658, 652-654, 650 and 648 W. Randolph: lofts of five, five, two and four floors beside it.
//   661, 657, 651 and 641 W. Lake: brick lofts of three, three, five and three floors, back to back with them across an alley.
//
// Local metres: x east, y up, z south; y = 0 is the street (180.8 m NAVD88). True north, no turn: walls follow their mapped corners.
//
//   MEASURED: outlines from OpenStreetMap, checked against Cook County's 2025 aerial and the 2022 LiDAR (within about a metre). Roof
//     heights from the 2022 LiDAR: 660 Randolph 15.8, 656 and 652 20.1, 650 9.5, 648 16.6; 661 Lake 12.4 and 13.8, 657 17.6, 651 19.9,
//     641 13.1 with its tower 18.4. Roof houses, skylights and machines from the same two.
//   FROM PHOTOGRAPHS: 660's arched front and the six windows in its west wall; 656's tan front and bare side; 648's east wall with its
//     billboard frame (drawn blank); 661's buff side; 651's two-color brick at the sidewalk; 641's Desplaines and alley sides.
//   ASSUMED, no source shows them: 660's ground floor and rear; the fronts of 652, 650, 648 and 657, and most of 661's and 641's
//     Lake St fronts; the alley walls in detail; fire escapes, tree kinds, curtains, light grime. The parking lots are left out.
//
// 25,918 triangles, 39 materials. Sources and notes: randolph-lake-east.md. No textures come from photographs.

const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
export const RANDOLPH_LAKE_EAST_CENTRE = [-87.6448, 41.8851];
export const RANDOLPH_LAKE_EAST_BBOX = [-87.64531, 41.88459, -87.64429, 41.88563];   // [west, south, east, north]

// ---- the outlines, clockwise from the north-west corner: [x, z]
const R660 = [[-37.6, 27.7], [-25.85, 27.7], [-25.9, 52.55], [-37, 52.5]], R656 = [[-25.8, 5.3], [-14.3, 5.1], [-14.5, 52.4], [-25.9, 52.55]];
const R652 = [[-14.3, 5.1], [-1.8, 4.9], [-1.1, 52.3], [-14.5, 52.4]], R650 = [[-1.8, 4.9], [4.4, 4.8], [4.2, 52.3], [-1.1, 52.3]], R648 = [[4.4, 4.8], [11.2, 4.6], [11.9, 52.3], [4.2, 52.3]];
const L661 = [[-32.8, -53.2], [-12.2, -53.5], [-11.7, -7.4], [-32.2, -7.2]], L657 = [[-12.2, -53.5], [-3.5, -53.8], [-3.2, -7.1], [-11.7, -7.4]];
const L651 = [[-3.5, -53.8], [15.4, -54.2], [16.2, -7.5], [-3.2, -7.1]], L641 = [[15.4, -54.2], [34.2, -54.5], [35, -7.8], [16.2, -7.5]];
const SITE = [R660, R656, R652, R650, R648, L661, L657, L651, L641];

// Each building as a closed ring of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function randolphLakeEastSite(origin = RANDOLPH_LAKE_EAST_CENTRE) {
  const cx = (RANDOLPH_LAKE_EAST_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - RANDOLPH_LAKE_EAST_CENTRE[1]) * KY;
  return SITE.map((r) => [...r, r[0]].flatMap(([x, z]) => [x + cx, z + cz]));
}
export const randolphLakeEastBuildingFootprints = randolphLakeEastSite;  // the name the Development Map's list uses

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

export function buildRandolphLakeEast({ THREE, origin = RANDOLPH_LAKE_EAST_CENTRE } = {}) {
  const NAME = "randolph-lake-east", group = new THREE.Group();
  group.name = NAME;
  group.position.set((RANDOLPH_LAKE_EAST_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - RANDOLPH_LAKE_EAST_CENTRE[1]) * KY);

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
  glassy("win4", winTex(4, 16, { mid: 0.45, thick: 0.8, dark: 0.85 })); glassy("arched", winTex(1, 21, { mid: 0.5, thick: 1.15, dark: 0.6 })); glassy("pale", winTex(2, 22, { mid: 0.5, rows: [0.25, 0.75], bar: "#c9c7c0", thick: 0.7, dark: 0.8 }));
  mat("wine", 0x6d4238, brickTex(0x6d4238, 23, 0.18, 0x5e382f)); mat("wineSide", 0x735043, brickTex(0x735043, 25, 0.22, 0x63443a)); mat("tan", 0xb79a76, brickTex(0xb79a76, 21, 0.12, 0xab8d6a)); mat("rust", 0x925a46, brickTex(0x925a46, 26, 0.18, 0x824e3c));
  mat("brown", 0x6d4f40, brickTex(0x6d4f40, 27, 0.2, 0x5c4236)); mat("buff", 0xc6a67c, brickTex(0xc6a67c, 28, 0.14, 0xba986d)); mat("yellow", 0xcdb274, brickTex(0xcdb274, 29, 0.08)); mat("stucco", 0xb3aa98, speckle(0xb3aa98, 30, false, 3));
  mat("green", 0x2f5145); mat("teal", 0x2f5560, null, { roughness: 0.65 }); mat("board", 0xd8d8d4); mat("skylight", 0x9fb0b8, null, { roughness: 0.5 });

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

  const rail = (m, f, s0, s1, y, h, o0, o1) => f.bar(G(m), s0, s1, y, y + h, o0, o1);
  // ================================================================ 660-662 W. Randolph
  {
    const FL = [4.4, 7.9, 11.4], TOP = 16.7, ROOF = 15.75, s = side(R660, 2), w = side(R660, 3), n = side(R660, 0);
    { // the front: six arched windows on each upper floor, stone hoods joined by a belt, a brick frieze under a thin cornice
      const L = s.L, cx = [1.35, 2.95, 4.62, 6.48, 8.15, 9.75], W = 0.98, YS = 1.95, RI = 0.46, holes = [];
      for (const y of FL) for (const c of cx) holes.push([c - W / 2, c + W / 2, y + 0.72, y + 0.72 + YS + RI]);
      wall("wine", s, 0, L, 4.4, TOP, holes, 0.3);
      for (const [a, b, c, d] of holes) {
        pane(s, "arched", a, b, c, d, -0.3); arch(s, "wine", "cap", a, b, d - RI, RI, 0.3, 0.3, 0.16);
        s.bar(G("cap"), a - 0.14, b + 0.14, c - 0.2, c, 0, 0.17); for (const q of [a - 0.3, b]) s.bar(G("cap"), q, q + 0.3, d - RI - 0.34, d - RI, 0, 0.16, "b");   // the hoods' feet
      }
      for (const y of FL) { const h = y + 0.72 + YS; let q = 0; for (const c of [...cx, L + 0.79]) { const e = c - W / 2 - 0.3; if (e - q > 0.05) s.bar(G("cap"), q, Math.min(L, e), h - 0.16, h, 0, 0.09); q = c + W / 2 + 0.3; } s.bar(G("wineSide"), 0, L, y - 0.02, y + 0.16, 0, 0.08); }
      for (const q of [0, L - 0.55]) s.bar(G("wine"), q, q + 0.55, 4.4, TOP - 0.9, 0, 0.12, "t"); 
      s.bar(G("wine"), 0, L, 14.95, 15.15, 0, 0.14); s.bar(G("wine"), 0, L, TOP - 0.42, TOP - 0.2, 0, 0.2); s.bar(G("cap"), -0.05, L + 0.05, TOP - 0.2, TOP, 0, 0.3);
      const nd = 26; for (let k = 0; k < nd; k++) s.bar(G("wine"), (k + 0.25) * L / nd, (k + 0.75) * L / nd, TOP - 0.68, TOP - 0.42, 0, 0.15, "b");
      shopfront(s, 0.55, L - 0.55, 4.05, 5, 2); wall("wine", s, 0, 0.55, 0, 4.4); wall("wine", s, L - 0.55, L, 0, 4.4); s.bar(G("wine"), 0.55, L - 0.55, 4.05, 4.4, -0.3, 0, "");
      for (const q of [0, L - 0.55]) for (let j = 0; j < 4; j++) s.bar(G("cap"), q - 0.02, q + 0.57, 0.1 + j * 1.02, 0.95 + j * 1.02, 0, j % 2 ? 0.1 : 0.14);
    }
    { // the wall over the expressway ramp: plain brick, three pairs of newer windows a floor toward the street, patches and old joist ends
      const cols = [[4.1, 6.3, "pale"], [9.9, 12.1, "pale"], [15.5, 17.7, "pale"]], old = [[21.2, 22.1, "arched"]];
      punch("wineSide", w, 0, w.L, 0, TOP - 0.3, cols, lv(FL, 0.8, 2.95), { trim: "cap", deep: 0.22, extra: [[21.2, 22.1, 8.7, 10.4], [21.2, 22.1, 12.2, 13.9], [1.2, 2.4, 0.1, 2.5]] });
      for (const y of [8.7, 12.2]) pane(w, old[0][2], 21.2, 22.1, y, y + 1.7, -0.22); w.flat(G("green"), 1.2, 2.4, 0.1, 2.5, -0.22);
      for (const y of FL) for (let k = 0; k < 9; k++) w.bar(G("iron"), 1.4 + k * 2.75, 1.62 + k * 2.75, y - 0.3, y - 0.08, 0, 0.05);   // iron tie plates
      w.bar(G("cap"), 0, w.L, TOP - 0.3, TOP - 0.16, -0.36, 0.06); beam(G("unit"), w.at(23.6, 0.2, 0.12), w.at(23.6, TOP - 0.4, 0.12), 0.14);
      house("white", -37.35, -36.3, 51.2, 52.3, TOP - 0.2, TOP + 0.75);        // the pale block on the corner of the roof
      house("wineSide", -37.2, -35.9, 40.4, 41.6, ROOF, TOP + 0.9);
    }
    punch("common", n, 0, n.L, 0, 16.9, bays(n.L, 4, [1.15, "win1"], 0.8), lv(FL, 0.9, 2.8), { trim: "cap", extra: [[1, 3.6, 0.1, 3.2], [7.4, 8.5, 0.1, 2.4]] });
    n.flat(G("green"), 1, 3.6, 0.1, 3.2, -0.25); n.flat(G("iron"), 7.4, 8.5, 0.1, 2.4, -0.25); escape(n, 3, 7.6, FL.map((y) => y + 0.2));
    cope("common", "cap", R660, [0], ROOF, 16.9); { const t = 0.36; quad(G("wineSide"), w.at(0, ROOF, -t), w.at(w.L, ROOF, -t), w.at(w.L, TOP - 0.16, -t), w.at(0, TOP - 0.16, -t), w.n.map((v) => -v)); quad(G("wine"), s.at(0, ROOF, -t), s.at(s.L, ROOF, -t), s.at(s.L, TOP, -t), s.at(0, TOP, -t), s.n.map((v) => -v)); s.bar(G("cap"), 0, s.L, TOP - 0.02, TOP + 0.02, -t, 0, "tb"); }
    plate("gravel", R660, ROOF); house("stucco", -29.6, -27.6, 29.6, 32.6, ROOF, 17.6); plate("roof", R(-36.6, -31, 32.4, 34.2), ROOF + 0.05); rtu(-27.7, ROOF, 36.6); rtu(-27.6, ROOF, 48.2, 1.8, 1.8); for (const [x, z] of [[-34, 38], [-32, 45], [-35, 47]]) vent(x, ROOF, z, 0.5, 0.6); pipe(-30, ROOF, 41); pipe(-33, ROOF, 50, 1);
  }
  // ================================================================ 656-658 W. Randolph
  {
    const FL = [4.6, 8.45, 12.3, 16.15], TOP = 21.4, ROOF = 20.1, s = side(R656, 2), w = side(R656, 3), n = side(R656, 0), L = s.L;
    const wide = [[1, 5.15, "win4"], [6.25, 10.4, "win4"]];
    punch("tan", s, 0, L, 4.6, TOP, wide, lv(FL, 0.75, 3.05), { trim: "cap", lintel: true });
    for (const q of [0, 5.35, L - 0.8]) s.bar(G("tan"), q, q + 0.75, 4.6, 19.5, 0, 0.16, "t"); for (const y of FL) s.bar(G("cap"), 0, L, y - 0.05, y + 0.12, 0, 0.09);
    s.bar(G("cap"), 0, L, 19.5, 19.8, 0, 0.3); s.bar(G("cap"), 0, L, 20.75, 20.95, 0, 0.18); const nd = 22; for (let k = 0; k < nd; k++) s.bar(G("cap"), (k + 0.3) * L / nd, (k + 0.7) * L / nd, 19.2, 19.5, 0, 0.22, "b");
    for (let k = 0; k < 4; k++) s.bar(G("cap"), 1 + k * 2.45, 2.9 + k * 2.45, 20, 20.6, 0, 0.06); 
    wall("cap", s, 0, 0.6, 0, 4.6); wall("cap", s, L - 0.6, L, 0, 4.6); shopfront(s, 0.6, L - 0.6, 4.1, 5, 1, { frame: "green" }); s.bar(G("cap"), 0.6, L - 0.6, 4.18, 4.6, -0.3, 0, "");
    { const a = s.at(0.9, 3.75, 0.27), b = s.at(L - 0.9, 3.75, 0.27), c = s.at(L - 0.9, 2.95, 1.25), d = s.at(0.9, 2.95, 1.25); quad(G("green"), a, b, c, d, [0, 1, 0.8]); quad(G("green"), a, b, c, d, [0, -1, -0.8]); s.bar(G("green"), 0.9, L - 0.9, 2.65, 2.95, 1.2, 1.25); }   // the long green awning
    // the bare side: buff brick above 660's roof and full height behind it, with steps in the parapet
    const z0 = 24.85; wall("common", w, 0, z0, 15.7, 20.55); punch("common", w, z0, w.L, 0, 20.55, [[z0 + 4, z0 + 5.4, "win2"], [z0 + 9, z0 + 10.4, "win2"], [z0 + 14, z0 + 15.4, "win2"]], lv(FL, 0.9, 2.7), { trim: "cap" });
    for (const [a, b, y] of [[0, 7.5, 21.3], [7.5, 20, 20.95], [20, 33, 20.7]]) w.bar(G("common"), a, b, 20.55, y, -0.36, 0, ""); for (const [a, b, y] of [[0, 7.5, 21.3], [7.5, 20, 20.95], [20, 33, 20.7], [33, w.L, 20.55]]) w.bar(G("cap"), a, b, y, y + 0.12, -0.4, 0.06);
    w.bar(G("stucco"), 9, 21, 17.1, 19.6, 0, 0.03, "tb");
    punch("common", n, 0, n.L, 0, 21.2, bays(n.L, 4, [1.4, "win2"], 0.7), lv([4.6, 8.45, 12.3, 16.15], 0.8, 2.9), { trim: "cap", extra: [[1, 4.4, 0.1, 3.4], [6.6, 10, 0.1, 3.4]] }); for (const a of [1, 6.6]) n.flat(G("iron"), a, a + 3.4, 0.1, 3.4, -0.25);
    cope("common", "cap", R656, [0], ROOF, 21.2); quad(G("tan"), s.at(0, ROOF, -0.3), s.at(L, ROOF, -0.3), s.at(L, TOP, -0.3), s.at(0, TOP, -0.3), s.n.map((v) => -v)); s.bar(G("cap"), -0.03, L, TOP, TOP + 0.12, -0.35, 0.08);
    // the green stair tower on the rear corner
    for (const z of [5.9, 11.6]) for (const x of [-27.6, -26.2]) box(G("green"), x, x + 0.14, 0, 20.6, z, z + 0.14, "y"); for (let k = 0; k <= 5; k++) box(G("green"), -27.6, -26.05, 3.2 + k * 3.45, 3.3 + k * 3.45, 5.9, 11.74, ""); for (let k = 0; k < 5; k++) beam(G("green"), [-26.8, 3.25 + k * 3.45, k % 2 ? 6.4 : 11.2], [-26.8, 6.7 + k * 3.45, k % 2 ? 11.2 : 6.4], 0.9, 0.12);
    plate("roofDark", R656, ROOF); house("white", -17.4, -14.8, 20.6, 23.4, ROOF, 21.6); house("white", -17.9, -15, 37.2, 39.6, ROOF, 21.2, "roof"); rtu(-19.6, ROOF, 21.4, 3.4, 2.4, 1.8); rtu(-24, ROOF, 22.6, 2.4, 2.4, 1.7); rtu(-15.8, ROOF, 11.4, 1.3, 2); rtu(-18.6, ROOF, 48.4, 1.3, 2); rtu(-17, ROOF, 34.8, 3.6, 1.4, 1.1); for (const [x, z] of [[-22, 30], [-20, 42], [-24, 36], [-22.6, 14]]) vent(x, ROOF, z);
  }
  // ================================================================ 652-654 W. Randolph
  {
    const FL = [4.6, 8.45, 12.3, 16.15], TOP = 21.7, ROOF = 20.1, s = side(R652, 2), e = side(R652, 1), n = side(R652, 0), L = s.L, cols = [[0.95, 3.95, "win3"], [5.15, 8.2, "win3"], [9.4, 12.4, "win3"]];
    punch("rust", s, 0, L, 4.6, TOP, cols, lv(FL.slice(0, 3), 0.75, 3), { trim: "cap", lintel: true, extra: cols.map(([a, b]) => [a, b, 16.9, 19.5]) });
    for (const [a, b] of cols) { pane(s, "win3", a, b, 16.9, 19.5, -0.25); arch(s, "rust", "cap", a, b, 18.6, 0.9, 0.25, 0.32, 0.12, 12); s.bar(G("cap"), a - 0.1, b + 0.1, 16.72, 16.9, 0, 0.1); }
    for (const q of [0, 4.1, 8.35, L - 0.8]) s.bar(G("rust"), q, q + 0.8, 4.6, 20.1, 0, 0.17, "t"); s.bar(G("cap"), 0, L, 20.1, 20.35, 0, 0.28); s.bar(G("rust"), 0, L, 21, 21.3, 0, 0.16); const nd = 30; for (let k = 0; k < nd; k++) s.bar(G("rust"), (k + 0.25) * L / nd, (k + 0.75) * L / nd, 20.7, 21, 0, 0.12, "b");
    wall("cap", s, 0, 0.7, 0, 4.6); wall("cap", s, L - 0.7, L, 0, 4.6); shopfront(s, 0.7, L - 0.7, 4.1, 6, 3); s.bar(G("cap"), 0.7, L - 0.7, 4.18, 4.6, -0.3, 0, "");
    escape(s, 4.6, 8.75, FL.map((y) => y + 0.3), 1.1);
    punch("common", e, 0, e.L, 9.4, 21.2, [[6, 7.2, "win1"], [11, 12.2, "win1"], [16, 17.2, "win1"], [27, 28.2, "win1"], [34, 35.2, "win1"]], lv([12.3, 16.15], 0.8, 2.6), { trim: "cap" }); wall("stucco", frame(e.at(28.8, 0, 0.03).filter((_, i) => i !== 1), e.at(33.4, 0, 0.03).filter((_, i) => i !== 1)), 0, 4.6, 10.6, 19);
    punch("common", n, 0, n.L, 0, 21.2, bays(n.L, 4, [1.6, "win2"], 0.7), lv(FL, 0.8, 2.9), { trim: "cap", extra: [[1, 4.6, 0.1, 3.4]] }); n.flat(G("green"), 1, 4.6, 0.1, 3.4, -0.25);
    cope("common", "cap", R652, [0, 1], ROOF, 21.2); quad(G("rust"), s.at(0, ROOF, -0.3), s.at(L, ROOF, -0.3), s.at(L, TOP, -0.3), s.at(0, TOP, -0.3), s.n.map((v) => -v)); s.bar(G("cap"), 0, L, TOP, TOP + 0.12, -0.35, 0.08);
    { const f = frame([-14.4, 52.4], [-14.3, 5.1]); f.bar(G("common"), 0.3, f.L - 0.3, 20.1, 21.05, -0.2, 0.2); }   // the party wall with 656
    plate("roof", R652, ROOF); plate("roofDark", R(-13.9, -2.2, 5.6, 20.6), ROOF + 0.03); rtu(-7.4, ROOF, 21.4, 3.4, 2.2, 1.9); house("white", -11.9, -9.8, 14.6, 17.2, ROOF, 21.4); house("common", -11.9, -9.9, 25.4, 28, ROOF, 22.3); for (const [x, z] of [[-3.4, 25.4], [-4.8, 25.6], [-3.4, 23.4], [-4.8, 27.6], [-9, 11], [-7, 34], [-11, 41], [-5, 46]]) vent(x, ROOF, z, 0.9, 0.7);
  }
  // ================================================================ 650 and 648 W. Randolph
  {
    const s = side(R650, 2), n = side(R650, 0), L = s.L;
    punch("stone", s, 0, L, 4.5, 10.9, [[0.55, 2.45, "win2"], [2.95, 4.75, "win2"]], [[5.5, 8.3]], { trim: "cap" }); s.bar(G("cap"), 0, L, 9.2, 9.5, 0, 0.3); s.bar(G("cap"), 0, L, 10.7, 10.9, -0.3, 0.15); s.bar(G("cap"), 0, L, 4.42, 4.72, 0, 0.14); wall("stone", s, 0, 0.4, 0, 4.5); wall("stone", s, L - 0.4, L, 0, 4.5); shopfront(s, 0.4, L - 0.4, 4.42, 3, 0, { frame: "teal" });
    quad(G("common"), s.at(0, 9.5, -0.3), s.at(L, 9.5, -0.3), s.at(L, 10.7, -0.3), s.at(0, 10.7, -0.3), s.n.map((v) => -v));
    punch("common", n, 0, n.L, 0, 10.1, [[1, 2.4, "win2"], [3.8, 5.2, "win2"]], [[5.4, 7.6]], { trim: "cap", extra: [[1.2, 4, 0.1, 3.2]] }); n.flat(G("iron"), 1.2, 4, 0.1, 3.2, -0.25); cope("common", "cap", R650, [0], 9.5, 10.1);
    plate("roof", R650, 9.5); for (const z of [13.6, 31.4]) { box(G("common"), 0.4, 2.6, 9.5, 10.1, z, z + 3.4, "yY"); quad(G("skylight"), [0.4, 10.1, z], [1.5, 10.8, z], [1.5, 10.8, z + 3.4], [0.4, 10.1, z + 3.4], [-1, 1, 0]); quad(G("skylight"), [2.6, 10.1, z], [1.5, 10.8, z], [1.5, 10.8, z + 3.4], [2.6, 10.1, z + 3.4], [1, 1, 0]); for (const q of [z, z + 3.4]) quad(G("dark"), [0.4, 10.1, q], [2.6, 10.1, q], [1.5, 10.8, q], [1.5, 10.8, q], [0, 0, q === z ? -1 : 1]); } rtu(1.6, 9.5, 18.6, 1.5, 1.5); rtu(1, 9.5, 21.4, 1.4, 1.4); rtu(2.6, 9.5, 27.6, 1.4, 2); vent(1, 9.5, 41);
  }
  {
    const FL = [4.4, 8.3, 12.2], TOP = 17.9, ROOF = 16.55, s = side(R648, 2), e = side(R648, 1), w = side(R648, 3), n = side(R648, 0), L = s.L;
    punch("brown", s, 0, L, 4.4, TOP, [[0.8, 1.95, "win1"], [2.55, 3.7, "win1"], [4.2, 5.35, "win1"], [5.8, 6.95, "win1"]], lv(FL, 0.8, 2.95), { trim: "cap", lintel: true }); s.bar(G("cap"), 0, L, 15.9, 16.15, 0, 0.3); for (let k = 0; k < 16; k++) s.bar(G("brown"), (k + 0.25) * L / 16, (k + 0.75) * L / 16, 15.6, 15.9, 0, 0.16, "b"); s.bar(G("cap"), 0, L, TOP, TOP + 0.12, -0.35, 0.08); wall("brown", s, 0, 0.5, 0, 4.4); wall("brown", s, L - 0.5, L, 0, 4.4); shopfront(s, 0.5, L - 0.5, 4.32, 4, 3);
    // the east wall over the lot: a big blank billboard toward Randolph, old small windows behind, a patch of stucco at the alley
    const rows = lv([4.4, 8.3, 12.2], 1, 2.6), cols = [[3.2, 4.1, "win1"], [11.4, 12.3, "win1"], [14.6, 15.5, "win1"], [18, 18.9, "win1"]], x4 = [[11.4, 12.3, 1.2, 2.7], [14.6, 15.5, 1.2, 2.7], [18, 18.9, 1.2, 2.7]];
    punch("common", e, 0, e.L, 0, 17.2, cols, rows, { trim: "cap", extra: x4 }); x4.forEach((h) => pane(e, "win1", ...h, -0.25)); e.bar(G("stucco"), 4.9, 10.6, 5.8, 15.9, 0, 0.04); e.bar(G("brown"), 0, 21.2, 12.05, 12.35, 0, 0.05);
    e.bar(G("dark"), 22.6, 46.2, 4.4, 15.2, 0.12, 0.5); e.flat(G("board"), 22.9, 45.9, 4.7, 14.9, 0.53); for (let k = 0; k < 6; k++) { const q = 25 + k * 3.8; beam(G("dark"), e.at(q, 4.5, 0.4), e.at(q, 4.1, 1.7), 0.07); e.bar(G("dark"), q - 0.35, q + 0.35, 4, 4.2, 1.5, 1.8); }
    wall("common", w, 0, w.L, 9.4, 17.2); punch("common", n, 0, n.L, 0, 17.2, [[0.9, 2.1, "win1"], [4.4, 5.6, "win1"]], rows, { trim: "cap", extra: [[1, 3.4, 0.1, 2.9]] }); n.flat(G("green"), 1, 3.4, 0.1, 2.9, -0.25); escape(n, 2.2, 5.9, FL.map((y) => y + 0.3));
    cope("common", "cap", R648, [0, 1, 3], ROOF, 17.2); quad(G("brown"), s.at(0, ROOF, -0.3), s.at(L, ROOF, -0.3), s.at(L, TOP, -0.3), s.at(0, TOP, -0.3), s.n.map((v) => -v)); plate("gravel", R648, ROOF); house("common", 8, 11, 11.6, 14.4, ROOF, 19.3); rtu(9.6, ROOF, 31.6, 1.4, 1.4); vent(7, ROOF, 22); vent(8.6, ROOF, 41); pipe(6.2, ROOF, 36);
  }

  // ================================================================ 661 W. Lake: two buildings joined
  {
    const FL = [4.5, 8.4], n = side(L661, 0), w = side(L661, 3), s = side(L661, 2), sp = 12.35;
    punch("brown", n, 0, sp, 4.5, 13.5, [[0.9, 2.1, "win1"], [2.9, 4.1, "win1"], [5.55, 6.8, "win1"], [8.25, 9.45, "win1"], [10.25, 11.45, "win1"]], lv(FL, 0.8, 3), { trim: "cap", lintel: true }); punch("rust", n, sp, n.L, 4.5, 15.1, [[sp + 0.7, sp + 1.9, "win1"], [sp + 2.55, sp + 3.75, "win1"], [sp + 4.4, sp + 5.6, "win1"], [sp + 6.25, sp + 7.45, "win1"]], lv([4.6, 8.9], 0.8, 3.2), { trim: "cap", lintel: true });
    n.bar(G("cap"), 0, sp, 12.4, 12.65, 0, 0.32); n.bar(G("cap"), sp, n.L, 13.7, 13.95, 0, 0.32); for (let k = 0; k < 24; k++) n.bar(G("brown"), (k + 0.25) * sp / 24, (k + 0.75) * sp / 24, 12.1, 12.4, 0, 0.18, "b"); for (let k = 0; k < 16; k++) n.bar(G("rust"), sp + (k + 0.25) * (n.L - sp) / 16, sp + (k + 0.75) * (n.L - sp) / 16, 13.4, 13.7, 0, 0.18, "b");
    for (const [a, b, m, k, d] of [[0, sp, "brown", 6, 1], [sp, n.L, "rust", 4, 0]]) { wall(m, n, a, a + 0.5, 0, 4.5); wall(m, n, b - 0.5, b, 0, 4.5); shopfront(n, a + 0.5, b - 0.5, 4.42, k, d, { frame: m === "rust" ? "teal" : "iron" }); }
    // the long buff side wall beside the ramp: a few old openings, some with newer windows (w runs from the alley to Lake)
    const cols = [[3, 4.4, "win2"], [8.6, 10, "win2"], [14.4, 15.8, "win2"], [21, 22.4, "win2"], [28, 29.4, "win2"], [34.6, 36, "win2"], [41.6, 43, "win2"]]; punch("buff", w, 0, w.L, 0, 13.3, cols, lv([4.5, 8.4], 1, 2.7), { trim: "cap", extra: [[41.2, 43.2, 1.3, 2.9], [30, 31.2, 0.1, 2.4], [12, 15, 0.1, 3]] }); pane(w, "win2", 41.2, 43.2, 1.3, 2.9, -0.25); w.flat(G("iron"), 30, 31.2, 0.1, 2.4, -0.25); w.flat(G("green"), 12, 15, 0.1, 3, -0.25);
    w.bar(G("stucco"), 17, 20, 5, 11.6, 0, 0.03); w.bar(G("brown"), w.L - 0.9, w.L, 0, 13.3, 0, 0.05, "");
    punch("common", s, 0, s.L, 0, 13.6, bays(s.L, 6, [1.4, "win2"], 0.8), lv(FL, 0.8, 2.8), { trim: "cap", extra: [[2, 5.2, 0.1, 3.3], [12, 15.2, 0.1, 3.3]] }); for (const a of [2, 12]) s.flat(G("iron"), a, a + 3.2, 0.1, 3.3, -0.25);
    plate("roof", [[-32.8, -53.2], [-20.45, -53.4], [-19.85, -7.3], [-32.2, -7.2]], 12.4); plate("roof", [[-20.45, -53.4], [-12.2, -53.5], [-11.7, -7.4], [-19.85, -7.3]], 13.8);
    { const f = frame([-20.45, -53.4], [-19.85, -7.3]); f.bar(G("common"), 0.05, f.L - 0.05, 12.4, 14.9, -0.17, 0.17); f.bar(G("cap"), 0.05, f.L - 0.05, 14.9, 15.02, -0.22, 0.22); }
    for (const [i, t] of [[3, 13.3]]) cope("common", "cap", L661, [i], 12.4, t); cope("common", "cap", L661, [2], 12.4, 13.6); quad(G("common"), n.at(0, 12.4, -0.3), n.at(n.L, 12.4, -0.3), n.at(n.L, 13.5, -0.3), n.at(0, 13.5, -0.3), n.n.map((v) => -v)); quad(G("common"), n.at(sp + 0.2, 13.5, -0.3), n.at(n.L, 13.5, -0.3), n.at(n.L, 15.1, -0.3), n.at(sp + 0.2, 15.1, -0.3), n.n.map((v) => -v)); n.bar(G("cap"), 0, sp, 13.5, 13.62, -0.35, 0.08); n.bar(G("cap"), sp, n.L, 15.1, 15.22, -0.35, 0.08);
    for (const z of [-43.4, -33.4, -22.6]) { const [a, b] = [-29.2, -23.2]; for (const q of [0, 1]) quad(G("skylight"), [a, 12.42, z + (q ? 1.7 : 0)], [b, 12.42, z + (q ? 1.7 : 0)], [b, 13.3, z + 0.85], [a, 13.3, z + 0.85], [0, 1, q ? 1 : -1]); for (const x of [a, b]) quad(G("dark"), [x, 12.42, z], [x, 12.42, z + 1.7], [x, 13.3, z + 0.85], [x, 13.3, z + 0.85], [x === a ? -1 : 1, 0, 0]); }
    house("stucco", -27.6, -24.3, -19.2, -15.6, 12.4, 14.7, "roof"); rtu(-30, 12.4, -50.4, 1.8, 1.8); rtu(-30, 12.4, -36.4, 2, 2.6); rtu(-29, 12.4, -11.8, 1.8, 1.8); for (const [x, z] of [[-24.6, -48], [-31, -28], [-22.6, -13]]) vent(x, 12.4, z);
    for (const [x, z] of [[-18.2, -44.6], [-18.2, -36.6], [-18.2, -29], [-13.6, -29], [-13.4, -42.2]]) { box(G("common"), x - 0.8, x + 0.8, 13.8, 14.1, z - 0.8, z + 0.8, "yY"); plate("skylight", R(x - 0.8, x + 0.8, z - 0.8, z + 0.8), 14.12); } rtu(-19, 13.8, -50.8, 1.6, 2); rtu(-15, 13.8, -51, 2, 2.2); rtu(-13.6, 13.8, -46.6, 1.4, 2); rtu(-14.6, 13.8, -20.6, 3, 1.4); beam(G("unit"), [-15.8, 14.3, -48], [-15.8, 14.3, -21], 0.25);
  }
  // ================================================================ 657 W. Lake
  {
    const FL = [5.4, 11.2], n = side(L657, 0), s = side(L657, 2), e = side(L657, 1), w = side(L657, 3), L = n.L;
    punch("rust", n, 0, L, 4.9, 18.7, [[0.75, 2.75, "win2"], [3.35, 5.35, "win2"], [5.95, 7.95, "win2"]], [[6, 9.2], [11.6, 14.8]], { trim: "cap", lintel: true }); for (let k = 0; k < 7; k++) n.bar(G("cap"), 0.6 + k * 1.12, 1.4 + k * 1.12, 16.1, 16.9, 0, 0.05); n.bar(G("cap"), 0, L, 15.5, 15.7, 0, 0.12); n.bar(G("cap"), 0, L, 17.6, 17.9, 0, 0.34); for (let k = 0; k < 18; k++) n.bar(G("rust"), (k + 0.25) * L / 18, (k + 0.75) * L / 18, 17.3, 17.6, 0, 0.18, "b");
    for (const q of [0, L - 0.55]) n.bar(G("rust"), q, q + 0.55, 4.9, 17.3, 0, 0.14, "t"); wall("rust", n, 0, 0.55, 0, 4.9); wall("rust", n, L - 0.55, L, 0, 4.9); shopfront(n, 0.55, L - 0.55, 4.82, 4, 3);
    wall("common", w, 0, w.L, 13.7, 18.5); wall("common", e, 0, e.L, 17.5, 18.5);
    punch("common", s, 0, s.L, 0, 18.5, [[1, 2.4, "win2"], [3.6, 5, "win2"], [6.2, 7.6, "win2"]], [[5.8, 8.4], [11, 13.6]], { trim: "cap", extra: [[1.2, 4.4, 0.1, 3.5]] }); s.flat(G("green"), 1.2, 4.4, 0.1, 3.5, -0.25);
    cope("common", "cap", L657, [2, 3], 17.6, 18.5); quad(G("rust"), n.at(0, 17.6, -0.3), n.at(L, 17.6, -0.3), n.at(L, 18.7, -0.3), n.at(0, 18.7, -0.3), n.n.map((v) => -v)); n.bar(G("cap"), 0, L, 18.7, 18.82, -0.35, 0.08);
    plate("gravel", L657, 17.6); house("common", -5.6, -3.6, -12.6, -9.6, 17.6, 21.6); rtu(-8, 17.6, -39.6, 2.2, 1.4); rtu(-8, 17.6, -28, 3, 0.9, 0.9); vent(-7.6, 17.6, -47); vent(-9, 17.6, -20, 0.9); pipe(-6, 17.6, -34);
  }
  // ================================================================ 651 W. Lake: five floors, dark and yellow brick
  {
    const FL = [4.6, 8.4, 12.2, 16], TOP = 21.3, ROOF = 19.95, n = side(L651, 0), s = side(L651, 2), e = side(L651, 1), L = n.L, N = 5, p = L / N, cols = [], base = [];
    for (let k = 0; k < N; k++) { cols.push([k * p + 0.75, (k + 1) * p - 0.75, "win3"]); base.push([k * p + 0.75, (k + 1) * p - 0.75, 2.25, 4.1], [k * p + 0.85, (k + 1) * p - 0.85, 0.35, 1.15]); }
    punch("brown", n, 0, L, 0, TOP, cols, lv(FL, 0.75, 3), { trim: "yellow", extra: base }); base.forEach(([a, b, c, d], i) => { pane(n, i % 2 ? "shop" : "win3", a, b, c, d, -0.25); n.bar(G("teal"), a, b, d - 0.09, d, -0.24, -0.1, "b", false); });
    for (let k = 0; k <= N; k++) { const a = Math.max(0, k * p - 0.42), b = Math.min(L, k * p + 0.42); n.bar(G("yellow"), a, b, 1.35, 19.6, 0, 0.16, "t"); n.bar(G("stone"), a - 0.1, b + 0.1, 0, 1.35, 0, 0.36); }
    for (let k = 0; k < N; k++) { const a = k * p + 0.42, b = (k + 1) * p - 0.42, c = (k + 0.5) * p; n.bar(G("yellow"), a, b, 1.95, 2.13, 0, 0.08, "tb", false); n.bar(G("yellow"), a, b, 4.25, 4.45, 0, 0.08, "tb", false); for (const q of [c - 1.1, c, c + 1.1]) quad(G("yellow"), n.at(q - 0.2, 1.72, 0.03), n.at(q, 1.5, 0.03), n.at(q + 0.2, 1.72, 0.03), n.at(q, 1.93, 0.03), n.n); for (const y of FL.slice(1)) quad(G("yellow"), n.at(c - 0.34, y - 0.15, 0.03), n.at(c, y - 0.42, 0.03), n.at(c + 0.34, y - 0.15, 0.03), n.at(c, y + 0.12, 0.03), n.n); }
    n.bar(G("stone"), 0, L, 0, 0.3, 0, 0.12, "t"); n.bar(G("yellow"), 0, L, 19.6, 19.95, 0, 0.3); n.bar(G("yellow"), 0, L, 20.8, 21, 0, 0.12);
    punch("buff", s, 0, L, 0, 20.8, bays(L, 6, [2, "win3"], 0.6), lv(FL, 0.8, 2.9), { trim: "cap", extra: [[2, 5.4, 0.1, 3.5], [8.4, 11.8, 0.1, 3.5]] }); for (const a of [2, 8.4]) s.flat(G("iron"), a, a + 3.4, 0.1, 3.5, -0.25); escape(s, 13.2, 17.4, FL.map((y) => y + 0.3));
    punch("buff", e, 0, e.L, 13, 20.8, bays(e.L, 9, [1.9, "win3"], 1), [[14.9, 18]], { trim: "cap" }); { const w = side(L651, 3); wall("common", w, 0, w.L, 17.5, 20.8); }
    cope("buff", "cap", L651, [1, 2, 3], ROOF, 20.8); quad(G("brown"), n.at(0, ROOF, -0.3), n.at(L, ROOF, -0.3), n.at(L, TOP, -0.3), n.at(0, TOP, -0.3), n.n.map((v) => -v)); n.bar(G("cap"), 0, L, TOP, TOP + 0.12, -0.35, 0.08);
    plate("roof", L651, ROOF); { const f = frame([-3.35, -30.6], [15.8, -31]); f.bar(G("rust"), 0.4, f.L - 0.4, ROOF, 20.6, -0.15, 0.15); }
    house("buff", 12.2, 15.2, -47.2, -37.8, ROOF, 24); for (const x of [12.6, 14.6]) for (const z of [-46.4, -42.8]) beam(G("dark"), [x, 24.1, z], [x, 26.2, z], 0.14); for (const z of [-46.4, -42.8]) beam(G("dark"), [12.5, 26.2, z], [14.7, 26.2, z], 0.16); for (const x of [12.6, 14.6]) beam(G("dark"), [x, 26.2, -46.5], [x, 26.2, -42.7], 0.16);   // an old tank's steel frame
    plate("wood", R(-1.8, 0.6, -35, -32.2), ROOF + 0.12); for (const [x, z] of [[6.2, -40.6], [8, -40.6], [6.2, -38], [8, -38], [-0.4, -27.4], [1.6, -27.4], [-0.4, -25], [1.6, -25], [4, -28.6], [12.4, -28.6]]) rtu(x, ROOF, z, 1.2, 1.2, 1.2); for (const [x, z] of [[3.6, -46], [9, -45], [8.8, -24.6], [6, -14]]) { box(G("common"), x - 0.6, x + 0.6, ROOF, ROOF + 0.35, z - 0.6, z + 0.6, "yY"); plate("skylight", R(x - 0.6, x + 0.6, z - 0.6, z + 0.6), ROOF + 0.37); }
  }
  // ================================================================ 641 W. Lake: the buff corner building
  {
    const FL = [4.7, 8.7], TOP = 13.9, ROOF = 13.1, n = side(L641, 0), e = side(L641, 1), s = side(L641, 2), dress = (f, N, door) => {
      const p = f.L / N, cols = [], holes = []; for (let k = 0; k < N; k++) { cols.push([k * p + 0.75, (k + 1) * p - 0.75, "win3"]); holes.push([k * p + 0.7, (k + 1) * p - 0.7, door.includes(k) ? 0.1 : 1, 3.9]); }
      punch("buff", f, 0, f.L, 0, TOP, cols, lv(FL, 0.8, 3), { trim: "cap", extra: holes }); holes.forEach(([a, b, c, d], k) => { if (door.includes(k)) { f.flat(G("iron"), a, b, c, d - 0.7, -0.3); f.flat(G("void"), a, b, d - 0.7, d, -0.3); f.bar(G("dark"), a, b, d - 0.75, d - 0.65, -0.3, -0.2, "tb", false); } else { pane(f, "shop", a, b, c, d, -0.25); f.bar(G("cap"), a - 0.1, b + 0.1, c - 0.2, c, 0, 0.12); } });
      f.bar(G("cap"), 0, f.L, 4.3, 4.55, 0, 0.18); f.bar(G("cap"), 0, f.L, 12.3, 12.5, 0, 0.12); for (let k = 0; k <= N; k++) f.bar(G("buff"), Math.max(0, k * p - 0.35), Math.min(f.L, k * p + 0.35), 4.55, 12.3, 0, 0.12, ""); f.bar(G("buff"), 0, f.L, 11.95, 12.1, 0, 0.07);
    };
    dress(n, 4, []); dress(e, 9, [7]); dress(s, 4, [1, 2]); cope("buff", "cap", L641, [0, 1, 2], ROOF, TOP);
    plate("roof", L641, ROOF); { const x0 = 29.5, x1 = 34.72, z0 = -20.7, z1 = -13.4; house("buff", x0, x1, z0, z1, ROOF, 18.4, "roof"); const f = frame([x1, z0], [x1, z1]); f.bar(G("cap"), 0, f.L, 16.9, 17.1, 0, 0.08); f.flat(G("win3"), 2.4, 4.9, 14.6, 16.4, 0.03, [[0, 0], [0.25, 0], [0.25, 1], [0, 1]]); }
    house("common", 16.6, 18.4, -10.8, -9.2, ROOF, 17.4, "void");              // the boiler chimney
    house("buff", 15.9, 18.9, -49, -46.8, ROOF, 15.6, "roof");
    for (const [x, z, w, d] of [[24.6, -42.8, 2, 2], [24.8, -23.8, 2.4, 3], [25, -35, 1.8, 1.4], [17.6, -38.8, 2.6, 1.8], [21, -38.8, 2.6, 1.8], [19.2, -35.6, 4.4, 1.2], [22, -33.4, 2, 2]]) rtu(x, ROOF, z, w, d, 1.5); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) rtu(17.8 + i * 1.5, ROOF, -29.6 + j * 1.6, 1, 1, 1.1); beam(G("unit"), [26.4, ROOF + 0.4, -40], [26.4, ROOF + 0.4, -17], 0.3); beam(G("unit"), [26.4, ROOF + 0.4, -17], [29.4, ROOF + 0.4, -17], 0.3); beam(G("unit"), [26.4, ROOF + 0.4, -31.6], [33, ROOF + 0.4, -31.6], 0.16);
  }

  // ================================================================ sidewalks in front of the buildings, with their trees
  plate("walk", [[-38, 52.45], [12, 52.3], [12, 56.5], [-38, 56.7]], WY); kerb([[12, 56.5], [-38, 56.7]].reverse());
  plate("walk", [[-33, -57.5], [39.4, -58], [39.9, -7.7], [34.95, -7.7], [34.1, -54.4], [-32.9, -53.1]], WY); kerb([[39.9, -7.7], [39.4, -58], [-33, -57.5]]);
  trees([[-17.6, -56.4, 0.8], [-6.4, -56.5, 0.85], [4.4, -56.4, 0.75], [12.6, -56.5, 0.7], [20.5, -56.6, 0.7], [38.2, -53, 0.8], [38.2, -44.6, 0.75], [38.3, -37.6, 0.62], [38.3, -30, 0.72], [38.4, -20.6, 0.78], [38.5, -13.4, 0.85]]);
  inst("bike-racks", "dark", part((T) => { beam(T, [-0.4, 0, 0], [-0.4, 0.85, 0], 0.06); beam(T, [0.4, 0, 0], [0.4, 0.85, 0], 0.06); beam(T, [-0.43, 0.85, 0], [0.43, 0.85, 0], 0.06); }), [[-20, WY, 55.8, 1.57], [-18.8, WY, 55.8, 1.57], [3, WY, 55.8, 1.57]]);

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `${NAME}-${name}`; if (name === "rail" || name === "clear") mesh.renderOrder = 2; group.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size };
  return group;
}
