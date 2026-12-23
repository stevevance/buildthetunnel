// Haberdasher Square Lofts (728 and 700 W. Jackson Blvd) and The Edge Lofts and Tower (210 S. Desplaines St), West Loop, Chicago:
// three existing condominium buildings beside the Kennedy Expressway, for Chicago Cityscape's Real-Time Development Map.
//
//   Haberdasher Square Lofts 1: 12 floors and a penthouse floor in tan brick around a court on Jackson, once a clothing factory.
//   Haberdasher Square Lofts 2: eight floors in red-orange brick on the corner of Desplaines.
//   The Edge: a five-floor red brick printing plant (1912-13), a white five-floor west wing, and a 16-floor glass tower on top (2004,
//   Pappageorge Haymes). 21 floors in all.
//
// Local metres: x east, y up, z south; y = 0 is the street. True north, no turn: every wall follows its mapped corner points.
//
//   MEASURED: outlines from OpenStreetMap, checked against Cook County's 2025 parcels and aerial and the 2022 LiDAR (within about half
//     a metre). Heights from the 2022 LiDAR: number 1's roof 46.9, penthouse floor 50.4 and 52.4, stair towers 53.5, 56.2 and 54.8,
//     north-east tower 55.2; number 2's roof 32.1; The Edge's lofts 23, tower 71.3, flat canopy 75.9.
//   FROM PHOTOGRAPHS, squared up and counted: every bay, window group and balcony on number 1's west and north walls, its Jackson front
//     and court; The Edge's north front, west wall, white wing, and the tower's north and west faces; number 2's two street fronts.
//   ASSUMED, no source shows them: The Edge's south front on Quincy and most of its Desplaines front (drawn like its Adams front), the
//     tower's south and east faces (drawn like the north and west), number 1's east wall, number 2's north wall in detail, the court's
//     floor; deck furniture, shrubs, tree kinds, small roof units, curtains, light grime.
//
// 68,391 triangles, 37 materials. Sources and notes: haberdasher-and-edge.md. No textures come from photographs.

const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
export const HABERDASHER_AND_EDGE_CENTRE = [-87.6447, 41.87855];
export const HABERDASHER_AND_EDGE_BBOX = [-87.64529, 41.87801, -87.64406, 41.87923];   // [west, south, east, north]

// ---- the outlines, clockwise from the north-west corner: [x, z]
const HAB1 = [[-48.1, 3.2], [5.1, 2.2], [5.4, 19.2], [6.2, 51.9], [-10, 52.3], [-10.6, 27.7], [-30.8, 28], [-30.4, 52.9], [-46.8, 53.3]];
const HAB2 = [[5.4, 19.2], [43.6, 18.4], [44.5, 51.3], [6.2, 51.9]];
const EDGE = [[-3.9, -68.6], [42.1, -69.3], [43.1, -19.1], [-7.9, -18.3], [-8, -23.4], [-13.5, -23.2], [-14.3, -51.8], [-10.7, -51.8], [-10.7, -54.7], [-7.1, -54.7], [-7.1, -55.4], [-3.6, -55.4]];

// The three buildings as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function haberdasherAndEdgeSite(origin = HABERDASHER_AND_EDGE_CENTRE) {
  const cx = (HABERDASHER_AND_EDGE_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - HABERDASHER_AND_EDGE_CENTRE[1]) * KY;
  return [HAB1, HAB2, EDGE].map((r) => [...r, r[0]].flatMap(([x, z]) => [x + cx, z + cz]));
}
export const haberdasherAndEdgeBuildingFootprints = haberdasherAndEdgeSite;  // the name the Development Map's list uses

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

export function buildHaberdasherAndEdge({ THREE, origin = HABERDASHER_AND_EDGE_CENTRE } = {}) {
  const NAME = "haberdasher-and-edge", group = new THREE.Group();
  group.name = NAME;
  group.position.set((HABERDASHER_AND_EDGE_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - HABERDASHER_AND_EDGE_CENTRE[1]) * KY);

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
  const winTex = (n, seed, { mid = 0.5, rows = [], dark = 1, spandrel = 0, door = false, bar = BAR, thick = 1, tint = 0x87919a } = {}) => canvasTex(1024, 256, (g) => {
    const r = rng(seed), w = 256;
    for (let i = 0; i < NV; i++) {
      const x0 = i * w, pw = w / n, b = Math.max(5, 22 / n) * thick;
      for (let j = 0; j < n; j++) {                                            // each sash: sky, a dim room, sometimes a blind or curtain
        const k = dark * (0.8 + r() * 0.3), v = g.createLinearGradient(0, 0, 0, 256), x = x0 + j * pw;
        v.addColorStop(0, shade(tint, k * 1.12)); v.addColorStop(0.45, shade(tint, k * 0.86)); v.addColorStop(1, shade(tint, k * 0.62));
        g.fillStyle = v; g.fillRect(x, 0, pw, 256);
        g.fillStyle = "rgba(24,28,34,.35)"; g.fillRect(x + pw * r() * 0.3, 120, pw * 0.6, 136);
        const q = r();
        if (q < 0.36) { g.fillStyle = "rgba(226,222,210,.5)"; g.fillRect(x, 0, pw, 60 + r() * 110); }
        else if (q < 0.5) { g.fillStyle = "rgba(226,220,205,.42)"; g.fillRect(x, 0, pw * 0.4, 256); }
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
  const ribTex = canvasTex(256, 64, (g) => { const r = rng(9); for (let i = 0; i < 8; i++) { g.fillStyle = shade(0x9a9892, 0.94 + r() * 0.12); g.fillRect(i * 32, 0, 32, 64); g.fillStyle = "rgba(60,60,60,.55)"; g.fillRect(i * 32, 0, 3, 64); } }, 1 / 8, 1 / 8);
  const garageTex = (hex) => canvasTex(128, 128, (g) => { for (let j = 0; j < 5; j++) { g.fillStyle = shade(hex, j % 2 ? 1 : 0.92); g.fillRect(0, j * 25.6, 128, 25.6); g.fillStyle = "rgba(20,14,12,.5)"; g.fillRect(0, j * 25.6, 128, 2.5); } });
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const medalTex = canvasTex(256, 128, (g) => {                                // The Edge's pale terra cotta panel: fluted ends and a wreath, no letters
    g.fillStyle = "#cfc3a6"; g.fillRect(0, 0, 256, 128); g.strokeStyle = "#8c7f62"; g.lineWidth = 6; g.strokeRect(6, 6, 244, 116);
    g.lineWidth = 5; for (const x of [28, 46, 64, 192, 210, 228]) { g.beginPath(); g.moveTo(x, 20); g.lineTo(x, 108); g.stroke(); }
    g.beginPath(); g.arc(128, 64, 38, 0, 7); g.stroke(); g.beginPath(); g.arc(128, 64, 24, 0, 7); g.stroke();
  });

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.88, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const glassy = (name, tex) => mat(name, 0x6f7d88, tex, { roughness: 0.5, metalness: 0.05, ...(tex ? { emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.12 } : {}) });
  glassy("win1", winTex(1, 11)); glassy("win2", winTex(2, 12)); glassy("win3", winTex(3, 13)); glassy("win5", winTex(5, 14));
  glassy("winDoor", winTex(3, 15, { mid: 0, rows: [0.74], door: true, dark: 0.85 }));
  glassy("winSteel", winTex(4, 16, { mid: 0.5, rows: [], thick: 0.8, dark: 0.78 }));
  glassy("shop", winTex(3, 17, { mid: 0, rows: [0.72], dark: 0.62 }));
  glassy("curtain", winTex(4, 18, { mid: 0, rows: [0.62], spandrel: 0.2, dark: 0.8, thick: 0.8, tint: 0x84908f }));
  glassy("loggia", winTex(4, 20, { mid: 0, rows: [0.8], dark: 0.5 }));                  // set back in the tower's deep balconies
  glassy("stairGlass", winTex(3, 19, { mid: 0.5, dark: 0.55, thick: 0.6, tint: 0x6d8296 }));
  mat("tan", 0xcbb08a, brickTex(0xcbb08a, 21, 0.1, 0xc3a67f)); mat("common", 0xb39c82, brickTex(0xb39c82, 22, 0.24, 0xa58a70));
  mat("orange", 0xa66a4c, brickTex(0xa66a4c, 23, 0.16, 0x985d42)); mat("red", 0x8a5349, brickTex(0x8a5349, 24, 0.16, 0x7c493f));
  mat("cream", 0xe3d8c2, speckle(0xe3d8c2, 5, false, 2)); mat("concrete", 0xb9ae99, speckle(0xb9ae99, 6, false, 2.4));
  mat("lime", 0xd3c6aa, speckle(0xd3c6aa, 7, true, 1.6)); mat("white", 0xe6e2d9, speckle(0xe6e2d9, 8, false, 3));
  mat("dark", 0x2b2c30, null, { roughness: 0.6, metalness: 0.15 }); mat("slab", 0xb7b2a7); mat("void", 0x2a2826);
  mat("rail", 0x26272a, railTex, { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.6 });
  mat("garage", 0x7d3a33, garageTex(0x7d3a33)); mat("awning", 0x8f2422); mat("medal", 0xcfc3a6, medalTex);
  mat("roof", 0xd9d8d2, speckle(0xd9d8d2, 4, false, 4)); mat("gravel", 0xbfb7a6, speckle(0xbfb7a6, 14, false, 1.6)); mat("canopy", 0x9a9892, ribTex);
  mat("wood", 0xa07a56, plankTex(0xa07a56, 8)); mat("sedum", 0x6a7347, speckle(0x6a7347, 15, false, 1.1)); mat("unit", 0xa9adad, null, { roughness: 0.65, metalness: 0.2 });
  mat("walk", 0xc4c0b5, speckle(0xc4c0b5, 9, true, 1.5)); mat("curb", 0xaaa69c); mat("soil", 0x5d4738); mat("bark", 0x5d4c3c);
  const leafy = hasDom ? { alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1 } : { roughness: 1 };
  mat("leaf", 0x5f7f3c, leafTex(0x5f7f3c, 31), leafy); mat("leafB", 0x74903f, leafTex(0x74903f, 32), leafy);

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

  // ================================================================ Haberdasher Square Lofts 1
  const F = (n) => 0.2 + 3.88 * (n - 1), ROOF1 = F(13), TOP1 = 47.9;            // F(n): the nth floor
  const rowsOf = (a, b, lo = 0.85, hi = 3.12) => { const r = []; for (let n = a; n <= b; n++) r.push([F(n) + lo, F(n) + hi]); return r; };
  { // the west wall over the expressway: plain tan brick below, a cream frame around brick panels on the upper five floors
    const f = side(HAB1, 8), L = f.L, S = (a, b, w) => [L - b, L - a, w], Z8 = F(8) - 0.35;
    const up = [S(0.9, 5.2, "win3"), S(6.6, 10.8, "win3"), S(12.2, 16.9, "win3"), S(18.2, 20.6, "win2"), S(24.5, 29.4, "win3"), S(30.7, 36, "win3"), S(37.4, 42.7, "win3"), S(44.1, 49, "win3")];
    const low = [S(1.3, 5.8, "win3"), S(7.3, 11.3, "win3"), S(31.9, 36.8, "win3"), S(38.2, 43.3, "win3"), S(44.8, 49.2, "win3")];
    const mid = rowsOf(3, 7).map(([a, b]) => [...S(15.4, 18.1).slice(0, 2), a, b]);
    punch("tan", f, 0, L, 0, Z8, low, rowsOf(2, 7), { trim: "tan", extra: [...mid, [...S(13.6, 14.4).slice(0, 2), F(2) + 1.4, F(2) + 2.2]] });
    mid.forEach(([a, b, c, d]) => pane(f, "win2", a, b, c, d, -0.25)); pane(f, "win1", L - 14.4, L - 13.6, F(2) + 1.4, F(2) + 2.2, -0.25);
    punch("tan", f, 0, L, Z8, TOP1, up, rowsOf(8, 12, 0.8, 3.15));
    for (let n = 8; n <= 13; n++) f.bar(G("cream"), 0, L, F(n) - 0.35, F(n) + 0.2, 0, 0.1);
    for (const s of [0.35, 5.9, 11.5, 17.55, 23.7, 30.05, 36.7, 43.4, 49.65]) for (let n = 8; n <= 12; n++) f.bar(G("cream"), L - s - 0.35, L - s + 0.35, F(n) + 0.2, F(n + 1) - 0.35, 0, 0.1, "");
    f.bar(G("cream"), 0, L, TOP1 - 0.3, TOP1, 0, 0.1);
    // the stair and tank towers that carry the wall up past the roof
    for (const [a, b, top, wins] of [[11.6, 17.5, 53.5, true], [17.5, 24.2, 56.2, false], [24.2, 30.6, 54.8, true]]) {
      const z = (s) => 3.2 + s, holes = wins ? [[L - b + 1.2, L - a - 1.2, 49.1, 51.6]] : [];
      wall("tan", f, L - b, L - a, TOP1, top, holes); holes.forEach((h) => pane(f, "win3", ...h, -0.25));
      for (const y of wins ? [52.3, top - 0.35] : [50.6, 53.3, top - 0.35]) f.bar(G("cream"), L - b, L - a, y, y + 0.35, 0, 0.1);
      for (const s of [a + 0.35, b - 0.35]) f.bar(G("cream"), L - s - 0.35, L - s + 0.35, TOP1, top, 0, 0.09, "");
      const [x0, x1] = [-47.9 + a * 0.026, -41.4]; box(G("tan"), x0 + 0.05, x1, ROOF1, top, z(a), z(b), "xyY"); plate("gravel", R(x0, x1, z(a), z(b)), top - 0.05);
      box(G("cream"), x0, x1 + 0.1, top, top + 0.2, z(a) - 0.1, z(b) + 0.1);
    }
    box(G("void"), -45.6, -43.4, 49.3, 51.8, z0N(), z0N() + 0.06, "xXyYZ");
    function z0N() { return 14.74; }                                          // the dark opening in the towers' north side
  }
  { // the north wall on Quincy: a concrete frame, brick under the windows, every other bay with a balcony; garages and a carport below
    const f = side(HAB1, 0), p = f.L / 10, type = "BWBWBBWBWB", holes = [], base = [];  // west to east
    for (let i = 0; i < 10; i++) {
      const a = i * p + (i ? 0.38 : 0.6), b = (i + 1) * p - (i < 9 ? 0.38 : 0.6);
      base.push([a, b, 0.05, 3.3]);
      for (let n = 2; n <= 12; n++) {
        const y0 = F(n) + 0.12, y1 = F(n + 1) - 0.3, B0 = type[i] === "B"; holes.push([a, b, y0, y1]);
        if (n === 2 && i > 3) { pane(f, "shop", a, b, y0, y1, -0.3); continue; }
        if (B0) { pane(f, "winDoor", a, b, y0, y1, -0.3); balcony(f, a - 0.05, b + 0.05, F(n) + 0.1, 1.25); }
        else { f.bar(G("red"), a, b, y0, F(n) + 1.05, -0.3, -0.12, "t", false); pane(f, "win3", a, b, F(n) + 1.05, y1, -0.3); }
      }
    }
    wall("concrete", f, 0, f.L, 0, TOP1 - 0.9, [...holes, ...base], 0.3); f.bar(G("red"), 0, f.L, TOP1 - 0.9, TOP1, -0.3, 0, "");
    base.forEach(([a, b, c, d], i) => { if (i < 4) f.flat(G("garage"), a, b, c, d, -0.3, [[0, 0], [1, 0], [1, 1], [0, 1]]); else { f.flat(G("void"), a, b, c, d, -0.3); f.bar(G("dark"), a, b, 2.9, 3.3, -0.28, -0.1, "b", false); } });
    for (let i = 0; i <= 10; i++) f.bar(G("concrete"), Math.max(0, i * p - 0.38), Math.min(f.L, i * p + 0.38), 0, TOP1 - 0.9, 0, 0.14, "t");
  }
  { // the two wings' fronts on Jackson: a limestone base, then tan brick with tall projecting piers
    const wing = (i, flip) => {
      const f = side(HAB1, i), L = f.L, k = L / 16.4, S = (a, b, w) => (flip ? [L - b * k, L - a * k, w] : [a * k, b * k, w]), cols = [S(1.6, 3.3, "win2"), S(4.9, 9.7, "win5"), S(12, 13, "win1"), S(13.85, 14.9, "win1")];
      const y0 = 8.35, door = S(1.45, 3.35), sh = [S(4.75, 9.85), S(11.9, 15)];
      punch("tan", f, 0, L, y0, TOP1, cols, rowsOf(3, 12, 0.8, 3.15), { trim: "cream", lintel: true });
      punch("lime", f, 0, L, 0, y0, cols, rowsOf(2, 2, 0.7, 3.2), { extra: [[door[0], door[1], 0.1, 3.5], ...sh.map((q) => [q[0], q[1], 0.8, 3.7])] });
      pane(f, "winDoor", door[0], door[1], 0.1, 3.5, -0.25); sh.forEach((q) => pane(f, "shop", q[0], q[1], 0.8, 3.7, -0.25));
      f.bar(G("lime"), door[0] - 0.35, door[1] + 0.35, 3.5, 4, 0, 0.3); for (const s of door.slice(0, 2)) f.bar(G("lime"), s - 0.2, s + 0.2, 0, 3.5, 0, 0.2, "");
      for (const [a, b] of [[3.5, 4.6], [10, 11], [13.15, 13.7]].map((q) => S(...q))) {
        f.bar(G("tan"), a, b, y0, TOP1 + 0.35, 0, 0.35, ""); f.bar(G("cream"), a - 0.05, b + 0.05, TOP1 + 0.35, TOP1 + 0.6, -0.4, 0.42); f.bar(G("lime"), a - 0.1, b + 0.1, 0, y0, 0, 0.42, "");
      }
      f.bar(G("lime"), 0, L, y0 - 0.45, y0, 0, 0.46); f.bar(G("lime"), 0, L, 0, 0.7, 0, 0.12, "t"); f.bar(G("cream"), 0, L, TOP1 - 0.25, TOP1, 0, 0.12);
    };
    wing(7, true); wing(3, false);
  }
  { // the court over the two-floor entrance: three walls of triple windows, and singles by the front
    const YC = 9.3, rows = rowsOf(4, 12, 0.85, 3.1), sideCols = (L, fromFront) => {
      const c = [[1.4, 2.4, "win1"], [3.7, 4.7, "win1"], [6.6, 10.1, "win3"], [11.8, 15.3, "win3"], [17, 20.5, "win3"], [21.7, 24, "win2"]];
      return fromFront ? c : c.map(([a, b, w]) => [L - b, L - a, w]);
    };
    const e = side(HAB1, 4), b = side(HAB1, 5), w = side(HAB1, 6);
    punch("tan", e, 0, e.L, YC, TOP1, sideCols(e.L, true), rows, { trim: "cream" }); punch("tan", w, 0, w.L, YC, TOP1, sideCols(w.L, false), rows, { trim: "cream" });
    punch("tan", b, 0, b.L, YC, TOP1, [[1, 4.3, "win3"], [6, 9.3, "win3"], [11, 14.3, "win3"], [16, 19.2, "win3"]], rows, { trim: "cream" });
    // the entrance pavilion between the wings, with a low pediment and a red canopy
    const f = frame([-10, 52.4], [-30.4, 52.9]), L = f.L, big = [[1.2, 5.6, 0.8, 6.9], [L - 5.6, L - 1.2, 0.8, 6.9], [7, 8.7, 0.8, 6.9], [L - 8.7, L - 7, 0.8, 6.9], [9.2, L - 9.2, 0.1, 6.3]];
    wall("lime", f, 0, L, 0, YC, big, 0.4); big.forEach(([a, c, d, g], i) => pane(f, i === 4 ? "winDoor" : i < 2 ? "shop" : "win2", a, c, d, g, -0.4));
    f.bar(G("lime"), 0, L, 7.9, 8.35, 0, 0.46); for (const s of [6.3, 9, L - 9, L - 6.3]) f.bar(G("lime"), s - 0.32, s + 0.32, 0, 7.9, 0, 0.3, "");
    const c = L / 2, T = G("lime"), a0 = f.at(c - 4.6, YC, 0.4), a1 = f.at(c + 4.6, YC, 0.4), a2 = f.at(c, YC + 1.7, 0.4), b0 = f.at(c - 4.6, YC, -0.3), b1 = f.at(c + 4.6, YC, -0.3), b2 = f.at(c, YC + 1.7, -0.3);
    f.bar(T, c - 4.6, c + 4.6, 8.35, YC, 0, 0.4, ""); quad(T, a0, a1, a2, a2, f.n); quad(T, b0, b1, b2, b2, f.n.map((v) => -v));
    quad(T, a0, a2, b2, b0, [0, 1, 0]); quad(T, a1, a2, b2, b1, [0, 1, 0]);
    f.bar(G("awning"), c - 1.9, c + 1.9, 3.1, 3.5, 0, 2.6); f.bar(G("awning"), c - 1.9, c + 1.9, 3.5, 3.75, 0, 1.4); for (const s of [c - 1.8, c + 1.8]) f.bar(G("dark"), s - 0.04, s + 0.04, 0, 3.1, 2.45, 2.53, "");
    plate("gravel", [[-10.6, 27.7], [-10, 52.4], [-30.4, 52.9], [-30.8, 28]], YC - 0.1);
    f.bar(G("lime"), 0, c - 4.6, YC - 0.1, YC + 0.5, -0.35, 0); f.bar(G("lime"), c + 4.6, L, YC - 0.1, YC + 0.5, -0.35, 0);
    plate("wood", R(-26, -11.5, 29.5, 38.5), YC); box(G("cream"), -29.6, -26.4, YC - 0.1, YC + 0.5, 40, 51); plate("sedum", R(-29.4, -26.6, 40.2, 50.8), YC + 0.52);
  }
  { // the east side: over the parking lot, and above number 2's roof
    const f = side(HAB1, 1), g = side(HAB1, 2);
    punch("common", f, 0, f.L, 0, TOP1, [[1.4, 5, "win3"], [6.8, 10.4, "win3"], [12.2, 15.8, "win3"]], rowsOf(2, 12), { trim: "cream" });
    punch("common", g, 0, g.L, 31, TOP1, [[14, 16, "win2"], [18, 20, "win2"], [22, 24, "win2"], [26, 28, "win2"], [29.6, 31.4, "win2"]], rowsOf(9, 12), { trim: "cream" });
    block("common", 5.6, 8.2, 32, 36, 21, 32.5, "gravel"); for (let n = 4; n <= 12; n += 1) balcony(f, 0.9, 5.4, F(n) + 0.1, 1.2);
  }
  { // the roof: white membrane, the set-back penthouse floor, the north-east tower, decks and machines
    parapet("common", "cream", HAB1, ROOF1, TOP1); plate("roof", HAB1, ROOF1);
    const P = [[-43.2, 8.6], [-21.6, 8.4], [1, 8.2], [1, 21.8], [-9.6, 21.8], [-9.6, 23.6], [-39.4, 24], [-39.4, 14.8], [-43.2, 14.8]], PT = 50.5, PT2 = 52.3;
    for (let i = 0; i < P.length; i++) {
      const f = side(P, i), n = Math.floor((f.L - 1) / 4.6), cols = [], hi = i === 1 || i === 2 || i === 3 || i === 4 ? PT2 : PT;
      for (let j = 0; j < n; j++) { const c = (j + 0.5) * f.L / n; cols.push([c - 1.35, c + 1.35, "win3"]); }
      punch("white", f, 0, f.L, ROOF1, hi, i === 7 || i === 8 ? [] : cols, [[ROOF1 + 0.95, ROOF1 + 2.7]], { deep: 0.15 });
    }
    plate("roof", [[-43.2, 8.6], [-21.6, 8.4], [-21.6, 23.8], [-39.4, 24], [-39.4, 14.8], [-43.2, 14.8]], PT); plate("roof", [[-21.6, 8.4], [1, 8.2], [1, 21.8], [-9.6, 21.8], [-9.6, 23.6], [-21.6, 23.8]], PT2);
    quad(G("white"), [-21.6, PT, 8.4], [-21.6, PT2, 8.4], [-21.6, PT2, 23.8], [-21.6, PT, 23.8], [-1, 0, 0]); quad(G("white"), [-21.6, PT, 23.8], [-21.6, PT2, 23.8], [-9.6, PT2, 23.6], [-9.6, PT, 23.6], [0, 0, 1]);
    block("common", 0.2, 5.05, ROOF1, 55.2, 14.2, 21.4, "gravel"); box(G("cream"), 0.1, 5.15, 55.2, 55.45, 14.1, 21.5);
    // the tall gray cooling tower on legs, with its pipe
    box(G("unit"), -35.2, -31.2, 52, 56.4, 10, 13.4); for (const x of [-35, -31.6]) for (const z of [10.2, 13]) box(G("dark"), x, x + 0.2, PT, 52, z, z + 0.2, "yY");
    beam(G("unit"), [-36.1, PT, 11.6], [-36.1, 55.6, 11.6], 0.45); beam(G("unit"), [-36.3, 55.6, 11.6], [-35, 55.6, 11.6], 0.45);
    box(G("unit"), -14.6, -11, PT2, 54.2, 11, 14.4); box(G("unit"), -29, -26, PT, 51.6, 17, 19); box(G("dark"), -4.6, 1.6, ROOF1, 50.1, 43, 49.4); beam(G("unit"), [-3, 49, 33], [-3, 49, 43], 0.9); beam(G("unit"), [-3, 46.9, 33.4], [-3, 49.4, 33.4], 0.9);
    for (const [x, y, z, h] of [[-44.6, 56.4, 23, 2.6], [-42.6, 56.4, 25.8, 2.1], [-45, 53.7, 17, 1.8], [2.6, 55.45, 17, 2.2]]) { beam(G("unit"), [x, y, z], [x, y + h, z], 0.07); box(G("cream"), x - 0.14, x + 0.14, y + h - 0.9, y + h - 0.1, z - 0.14, z + 0.14); }
    // the brown roof deck on the west wing, and private decks
    plate("wood", R(-46, -31.6, 35.2, 47.4), ROOF1 + 0.35); box(G("wood"), -46, -31.6, ROOF1, ROOF1 + 0.34, 35.2, 47.4, "yY"); box(G("dark"), -40.4, -38, ROOF1 + 0.35, ROOF1 + 1.5, 39.6, 41.8);
    for (const [x0, x1, z0, z1] of [[-47, -43.6, 4.2, 8], [-9, -0.6, 23, 31], [-41, -31.6, 25, 27.6]]) plate("wood", R(x0, x1, z0, z1), ROOF1 + 0.12);
  }

  // ================================================================ Haberdasher Square Lofts 2
  { // eight floors of red-orange brick: stone belts run over the piers, and an open arcade behind iron fences at the street
    const G2 = (n) => 0.3 + 3.975 * (n - 1), ROOF2 = 32.1, TOP2 = 33, dentils = [];
    const front = (i, n, w) => {
      const f = side(HAB2, i), p = f.L / n, cols = [], arc = [];
      for (let k = 0; k < n; k++) { cols.push([k * p + 0.62, (k + 1) * p - 0.62, w]); arc.push([k * p + 0.62, (k + 1) * p - 0.62, 0.05, 3.75]); }
      const rows = []; for (let m = 2; m <= 8; m++) rows.push([G2(m) + 0.62, G2(m) + 3.35]);
      punch("orange", f, 0, f.L, 0, TOP2, cols, rows, { extra: arc, deep: 0.28 });
      for (const [a, b, c, d] of arc) {                                        // the arcade: brick back wall with a dark window, floor in shadow
        f.flat(G("orange"), a, b, c, d, -1.8); f.flat(G("void"), a, b, d - 0.6, d, -0.29);
        for (const [s, m] of [[a, f.t], [b, f.m]]) quad(G("orange"), f.at(s, c, -0.28), f.at(s, c, -1.8), f.at(s, d, -1.8), f.at(s, d, -0.28), m);
        pane(f, "shop", a + 0.5, b - 0.5, 0.9, 3.1, -1.77); plate("walk", [f.at(a, 0, 0), f.at(b, 0, 0), f.at(b, 0, -1.8), f.at(a, 0, -1.8)].map((v) => [v[0], v[2]]), 0.06);
        f.flat(G("rail"), a, b, 0.1, 1.95, -0.12); f.bar(G("dark"), a, b, 1.92, 2, -0.15, -0.08, "t", false);
      }
      for (let k = 0; k <= n; k++) {
        const a = Math.max(0, k * p - 0.5), b = Math.min(f.L, k * p + 0.5);
        f.bar(G("orange"), a, b, 1.35, TOP2 - 1.3, 0, 0.2, "t");
        for (let j = 0; j < 3; j++) f.bar(G("lime"), a - 0.06, b + 0.06, j * 0.45 + 0.02, j * 0.45 + 0.43, 0, 0.32 - (j % 2) * 0.05);   // rough stone courses
        for (let m = 2; m <= 8; m++) f.bar(G("lime"), a - 0.02, b + 0.02, G2(m) + 0.42, G2(m) + 0.62, 0, 0.27);
      }
      for (let m = 2; m <= 8; m++) f.bar(G("lime"), 0.05, f.L - 0.05, G2(m) + 0.44, G2(m) + 0.6, 0, 0.09, "tb", false);
      f.bar(G("orange"), 0, f.L, TOP2 - 0.75, TOP2, 0, 0.26, "b"); f.bar(G("lime"), -0.03, f.L + 0.03, TOP2 - 1.35, TOP2 - 1.2, 0, 0.24);
      const nd = Math.round(f.L / 0.62); for (let k = 0; k < nd; k++) f.bar(G("orange"), (k + 0.25) * f.L / nd, (k + 0.75) * f.L / nd, TOP2 - 1.2, TOP2 - 0.75, 0, 0.18, "", true);
    };
    front(1, 7, "win3"); front(2, 8, "win3");
    const f = side(HAB2, 0), rows = [], cols = []; for (let m = 2; m <= 8; m++) rows.push([G2(m) + 0.8, G2(m) + 3.1]);
    for (let k = 0; k < 8; k++) cols.push([k * f.L / 8 + 1.1, (k + 1) * f.L / 8 - 1.1, k % 3 === 0 ? "win2" : "win3"]);
    punch("common", f, 0, f.L, 0, TOP2, cols, rows, { trim: "cream" }); for (const k of [2, 4, 5]) for (let m = 2; m <= 8; m++) balcony(f, k * f.L / 8 + 0.6, (k + 1) * f.L / 8 - 0.6, G2(m) + 0.15, 1.2);
    parapet("common", "lime", HAB2, ROOF2, TOP2); plate("roof", HAB2, ROOF2);
    plate("wood", R(8.4, 13.4, 39, 44), ROOF2 + 0.2); box(G("common"), 25, 31, ROOF2, 34.2, 30.4, 33.2); plate("gravel", R(25, 31, 30.4, 33.2), 34.22);
    const units = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) units.push([12.6 + i * 1.6, 21.5 + j * 3], [24.6 + i * 1.6, 23 + j * 2.6], [34.6 + i * 1.7, 24 + j * 3.4], [27.6 + i * 1.6, 38.6 + j * 2.4], [30 + j * 2, 43 + i * 1.6], [16 + i * 1.8, 34 + j * 3]);
    inst("condensers", "unit", part((T) => { box(T, -0.42, 0.42, 0.12, 0.95, -0.42, 0.42); }), units.map(([x, z]) => [x, ROOF2, z]));
    inst("condenser-fans", "dark", part((T) => { box(T, -0.3, 0.3, 0.95, 0.99, -0.3, 0.3, "xXyzZ"); box(T, -0.38, 0.38, 0, 0.12, -0.38, 0.38, "yY"); }), units.map(([x, z]) => [x, ROOF2, z]));
  }

  // ================================================================ The Edge: the old plant, the white wing
  const E = (n) => (n === 1 ? 0.15 : 5.2 + 4.05 * (n - 2)), LR = 23, LT = 24;     // E(n): the nth floor
  const eRows = [2, 3, 4, 5].map((n) => [E(n) + 0.75, E(n) + 3.2]);
  { // red brick with pale trim: end bays under terra cotta panels, brackets along the cornice, balconies between
    const front = (f, types, balc) => {
      const n = types.length, p = f.L / n, T = G("red"), cols = [], extra = [], ground = [];
      for (let k = 0; k < n; k++) {
        const c = (k + 0.5) * p, end = k === 0 || k === n - 1, w = end ? 1.15 : 1.55;
        if (types[k] === "B") for (const [a] of eRows) extra.push([c - w, c + w, a - 0.72, a + 2.5]); else cols.push([c - w, c + w, end ? "win2" : "win3"]);
        ground.push([c - w - 0.1, c + w + 0.1, types[k] === "D" ? 0.1 : 0.75, 3.9]);
      }
      punch("red", f, 0, f.L, 0, LT, cols, eRows, { trim: "lime", lintel: true, extra: [...extra, ...ground], deep: 0.3 });
      extra.forEach((h) => pane(f, "winDoor", ...h, -0.3)); ground.forEach((h, k) => pane(f, types[k] === "D" ? "winDoor" : "shop", ...h, -0.3));
      for (let k = 0; k < n; k++) {
        const c = (k + 0.5) * p, a = k * p, end = k === 0 || k === n - 1;
        if (types[k] === "B" && balc) for (const [y] of eRows) balcony(f, a + 0.45, a + p - 0.45, y - 0.72, 1.45);
        if (types[k] === "D") { f.bar(G("lime"), c - 1.75, c + 1.75, 3.9, 4.5, 0, 0.35); for (const s of [c - 1.5, c + 1.5]) f.bar(G("lime"), s - 0.25, s + 0.25, 0, 3.9, 0, 0.25, ""); }
        if (end) {                                                             // the end bays stand forward a little, with their panel
          for (const s of [a + 0.35, a + p - 0.35]) f.bar(T, s - 0.35, s + 0.35, 5.2, LT, 0, 0.14, "t");
          f.bar(G("lime"), c - 1.3, c + 1.3, 22, 23.3, 0, 0.05, ""); f.flat(G("medal"), c - 1.3, c + 1.3, 22, 23.3, 0.07, [[0, 0], [1, 0], [1, 1], [0, 1]]);
        } else for (const s of [0.24, 0.41, 0.59, 0.76]) f.bar(G("lime"), a + s * p - 0.07, a + s * p + 0.07, 22.4, 23, 0, 0.06, "");
        if (k && k < n) { f.bar(G("lime"), a - 0.27, a + 0.27, 22.9, 24.25, 0, 0.5); f.bar(G("lime"), a - 0.2, a + 0.2, 22, 22.9, 0, 0.3, "b"); }
      }
      f.bar(G("lime"), 0, f.L, 4.75, 5.15, 0, 0.18); f.bar(G("lime"), 0, f.L, 21.55, 21.75, 0, 0.1); f.bar(G("lime"), 0, f.L, 0, 0.5, 0, 0.1, "t");
    };
    front(side(EDGE, 0), "DBBBWBBWW", true);                                  // Adams, west to east, as photographed
    front(side(EDGE, 1), "WBBWBBWBBW", true); front(side(EDGE, 2), "WWWWWDWWWW", false);
    { // the plant's west wall: bare common brick, red at its corner, thin stone lines
      const f = side(EDGE, 11), L = f.L;
      punch("common", f, 0, L - 0.9, 0, LT, [[L - 5, L - 2.6, "win2"], [L - 7.6, L - 6.6, "win1"], [L - 9.9, L - 8.9, "win1"], [L - 12.2, L - 11.2, "win1"]], eRows, { trim: "lime" });
      wall("red", f, L - 0.9, L, 0, LT); for (const n of [2, 3, 4, 5]) f.bar(G("lime"), 0.05, L - 0.9, E(n) + 3.5, E(n) + 3.66, 0, 0.03);
    }
    { // the white wing: five bays of four-light steel sash between flat piers
      const f = side(EDGE, 5), p = f.L / 5, cols = [], low = [];
      for (let k = 0; k < 5; k++) { const c = (k + 0.5) * p; cols.push([c - 2, c + 2, "winSteel"]); low.push([c - 1.3, c + 1.3, 0.6, 3.6]); }
      punch("white", f, 0, f.L, 0, LT, cols, eRows.map(([a, b]) => [a - 0.05, b]), { trim: "white", extra: low, deep: 0.3 }); low.forEach((h) => pane(f, "winSteel", ...h, -0.3));
      for (let k = 0; k <= 5; k++) f.bar(G("white"), Math.max(0, k * p - 0.3), Math.min(f.L, k * p + 0.3), 0, LT + 0.3, 0, 0.32, "t");
      const g = side(EDGE, 4); punch("white", g, 0, g.L, 0, LT, [[1.4, 4.1, "winSteel"]], eRows, { trim: "white" }); wall("common", side(EDGE, 3), 0, side(EDGE, 3).L, 0, LT);
      wall("white", side(EDGE, 6), 0, side(EDGE, 6).L, 0, LT);
    }
    { // the glass stair and the white corner under the tower's north-west corner
      for (const i of [7, 8]) { const f = side(EDGE, i); for (let n = 1; n <= 6; n++) pane(f, "stairGlass", 0, f.L, (n - 1) * LR / 6 + 0.02, n * LR / 6, 0); }
      const a = side(EDGE, 9), b = side(EDGE, 10); wall("white", a, 0, a.L, 0, LR); wall("white", b, 0, b.L, 0, LR);
    }
    // the roof: gravel, planted trays, private decks with fences around the tower
    const RING = [EDGE[0], EDGE[1], EDGE[2], EDGE[3], EDGE[4], EDGE[5], EDGE[6], EDGE[7]];
    for (let i = 0; i < 7; i++) { const f = frame(RING[i], RING[i + 1]); quad(G("common"), f.at(0, LR, -0.35), f.at(f.L, LR, -0.35), f.at(f.L, LT, -0.35), f.at(0, LT, -0.35), f.n.map((v) => -v)); f.bar(G("lime"), -0.04, f.L + 0.04, LT, LT + 0.12, -0.4, 0.06); }
    { const f = side(EDGE, 11); quad(G("common"), f.at(0, LR, -0.35), f.at(f.L, LR, -0.35), f.at(f.L, LT, -0.35), f.at(0, LT, -0.35), f.n.map((v) => -v)); f.bar(G("lime"), -0.04, f.L + 0.04, LT, LT + 0.12, -0.4, 0.06); }
    plate("gravel", EDGE, LR);
    const decks = [[-12.6, -7, -30, -24.4], [-2, 7, -30.4, -24], [11.6, 16, -30.4, -24], [17, 21.6, -30.4, -24], [28, 32.6, -30.8, -23.4], [34, 39, -52, -43], [34, 38.6, -41, -31], [28, 32.6, -63, -57.4], [2, 10, -62, -56.6], [14, 22, -62, -56.6]];
    for (const [x0, x1, z0, z1] of decks) {
      plate("wood", R(x0, x1, z0, z1), LR + 0.12); box(G("wood"), x0, x1, LR, LR + 1.1, z0, z0 + 0.1); box(G("wood"), x0, x0 + 0.1, LR, LR + 1.1, z0, z1); box(G("wood"), x1 - 0.1, x1, LR, LR + 1.1, z0, z1);
    }
    const tr = rng(41), tray = (x0, x1, z0, z1) => { for (let x = x0; x < x1; x += 2.1) for (let z = z0; z < z1; z += 1.3) if (tr() < 0.62) { box(G("sedum"), x, x + 1.95, LR, LR + 0.16, z, z + 1.15); } };
    tray(0, 40, -22.7, -20.6); tray(36.4, 41, -66, -54); tray(39.6, 41.4, -52, -24); tray(12, 27, -66.8, -63.4); tray(-2.6, 11, -66.6, -63.4);
  }

  // ================================================================ The Edge: the tower
  { // sixteen floors, 6 to 21: white piers, dark glass and stacked balconies, a white band at the top, a flat canopy floating over the roof
    const H = 2.8, N = 16, Y = (k) => LR + 0.1 + H * k, YT = Y(N), TT = 71.3;
    const long = (f) => {                                                      // the two long faces: seven bays, W B B W B B W
      const p = f.L / 7;
      for (let k = 0; k < 7; k++) {
        const a = k * p, b = a + p, W = k % 3 === 0;
        for (let n = 0; n < N; n++) {
          if (W) { pane(f, "curtain", a, b, Y(n), Y(n + 1), 0); continue; }
          pane(f, "loggia", a, b, Y(n), Y(n + 1), -1.5);
          f.bar(G("slab"), a, b, Y(n) - 0.12, Y(n) + 0.1, -1.5, 0.12, "tb", false); f.flat(G("rail"), a, b, Y(n) + 0.12, Y(n) + 1.15, 0.04); f.bar(G("dark"), a, b, Y(n) + 1.12, Y(n) + 1.2, 0, 0.07, "t", false);
        }
        if (!W) for (const [s, m] of [[a, f.t], [b, f.m]]) quad(G("white"), f.at(s, Y(0), 0), f.at(s, Y(0), -1.5), f.at(s, YT, -1.5), f.at(s, YT, 0), m);
        if (!W) quad(G("white"), f.at(a, YT, 0), f.at(b, YT, 0), f.at(b, YT, -1.5), f.at(a, YT, -1.5), [0, -1, 0]);
      }
      for (let k = 0; k <= 7; k++) { const s = Math.min(f.L - 0.24, Math.max(0.24, k * p)); f.bar(G("white"), s - 0.24, s + 0.24, LR, TT + 0.55, -0.02, 0.36, "t"); }
      f.bar(G("white"), 0, f.L, YT, TT, -0.3, 0.12);
    };
    long(frame([-7.1, -55.5], [27.2, -55.9])); long(frame([27.2, -31.4], [-7.1, -31]));
    const corner = (pts) => { for (let i = 1; i < pts.length; i++) { const f = frame(pts[i - 1], pts[i]); for (let n = 0; n < N; n++) pane(f, "curtain", 0, f.L, Y(n), Y(n + 1), 0); } };
    // the short faces, north to south or south to north: corner glass, balconies, two white piers standing forward with glass between
    const short = (f) => {
      const L = f.L, z = [0, 3.2, 8.4, 13.5, 19.8, L];
      for (let n = 0; n < N; n++) {
        pane(f, "curtain", 0, z[1], Y(n), Y(n + 1), 0); pane(f, "curtain", z[4], L, Y(n), Y(n + 1), 0); pane(f, "loggia", z[1], z[2], Y(n), Y(n + 1), 0); pane(f, "loggia", z[3], z[4], Y(n), Y(n + 1), 0); pane(f, "curtain", z[2], z[3], Y(n), Y(n + 1), 1.5);
        balcony(f, z[1], z[2] - 0.25, Y(n) + 0.1, 1.7); balcony(f, z[3] + 0.25, z[4], Y(n) + 0.1, 1.7);
      }
      for (const s of [z[2], z[3]]) f.bar(G("white"), s - 0.25, s + 0.25, LR, TT + 1.6, 0, 2.05);
      f.bar(G("white"), z[2], z[3], YT, TT + 1.6, 0.3, 1.75); f.bar(G("dark"), -0.4, z[2] - 0.25, YT, YT + 0.3, -0.5, 1.9); f.bar(G("dark"), z[3] + 0.25, L + 0.4, YT, YT + 0.3, -0.5, 1.9);
      f.bar(G("white"), z[1] + 0.8, L - z[1] - 0.8, YT + 0.3, TT, -0.4, 0);
    };
    const w = -10.8, e = 31.6;
    short(frame([w, -31.8], [w, -54.7])); short(frame([e, -55], [e, -32.1]));
    corner([[w, -54.7], [-7.1, -54.8]]); corner([[27.2, -54.9], [e, -55]]); corner([[e, -32.1], [27.2, -32.1]]); corner([[-7.1, -31.9], [w, -31.8]]);
    for (const [a, b] of [[[-7.1, -54.7], [-7.1, -55.5]], [[27.2, -55.9], [27.2, -54.8]], [[27.2, -32.2], [27.2, -31.4]], [[-7.1, -31], [-7.1, -31.95]]]) { const f = frame(a, b); f.flat(G("white"), 0, f.L, LR, TT - 0.05); }   // the steps between them
    for (const [x0, x1, z0, z1] of [[w, -7.1, -54.7, -31.8], [27.2, e, -55, -32.1], [-7.1, 27.2, -55.6, -31.2]]) plate("gravel", R(x0, x1, z0, z1), YT + 0.32);
    // the penthouse machine rooms, white, and the canopy with its open well of chillers
    const CY = 75.35, P0 = [-8.4, 28.6, -49.2, -37.4], well = [-6.4, 5, -47.6, -38.8], C = [-11.9, 32.6, -50.2, -36.3];
    box(G("white"), P0[0], P0[1], YT + 0.3, CY, P0[2], P0[3], "yY"); for (let x = P0[0] + 5; x < P0[1] - 1; x += 5.2) { box(G("slab"), x, x + 0.25, YT + 0.3, CY, P0[2] - 0.05, P0[2], "yYZ"); box(G("slab"), x, x + 0.25, YT + 0.3, CY, P0[3], P0[3] + 0.05, "yYz"); }
    const wr = R(well[0], well[1], well[2], well[3]);
    plate("canopy", R(C[0], C[1], C[2], C[3]), 75.9, [wr]); box(G("dark"), C[0], C[1], CY + 0.05, 75.88, C[2], C[3], "yY");
    { const T = G("slab"), r = R(C[0], C[1], C[2], C[3]); for (const [x0, x1, z0, z1] of [[C[0], C[1], C[2], P0[2]], [C[0], C[1], P0[3], C[3]], [C[0], P0[0], P0[2], P0[3]], [P0[1], C[1], P0[2], P0[3]]]) quad(T, [x0, CY + 0.05, z0], [x1, CY + 0.05, z0], [x1, CY + 0.05, z1], [x0, CY + 0.05, z1], [0, -1, 0]); }
    for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { const a = wr[i], b = wr[j], cx = (well[0] + well[1]) / 2, cz = (well[2] + well[3]) / 2, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; quad(G("white"), [a[0], 72.4, a[1]], [b[0], 72.4, b[1]], [b[0], 75.9, b[1]], [a[0], 75.9, a[1]], unit([cx - m[0], 0, cz - m[1]])); }
    plate("gravel", wr, 72.4);
    for (const z of [-46.2, -42.2]) { box(G("unit"), -4.8, 3.4, 72.7, 74.6, z, z + 2.4); for (let i = 0; i < 6; i++) box(G("dark"), -4.5 + i * 1.33, -3.5 + i * 1.33, 74.6, 74.66, z + 0.25, z + 2.15, "y"); }
    for (const x of [8, 14.6]) { box(G("unit"), x, x + 0.9, 75.9, 77.4, -46, -45.1, "yY"); box(G("unit"), x - 0.15, x + 1.05, 77.4, 77.75, -46.15, -44.95, ""); }
    for (const [x, z] of [[-10.6, -48.8], [-10.6, -37.7], [31.2, -48.8], [31.2, -37.7]]) box(G("white"), x - 0.18, x + 0.18, YT + 0.3, CY + 0.05, z - 0.18, z + 0.18, "yY");
  }

  // ================================================================ the ground: sidewalks, forecourt, beds and trees
  const WY = 0.03, arc = (cx, cz, r, a0) => Array.from({ length: 9 }, (_, i) => { const a = (a0 + i * 11.25) * Math.PI / 180; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });
  { // walks around The Edge and along Jackson and Desplaines, each with a curb
    const north = [[-19.4, -68.4], [-19.4, -72.6], ...arc(43.6, -67.6, 5, -90).map(([x, z]) => [x, z]), ...arc(44.2, -19.4, 5, 0), [-14, -14.5], [-14, -18.2], [-19, -18.1]];
    plate("walk", north, WY, [EDGE]);
    const NS = [[-41.4, 57.2], [-41.4, 53.2], [-30.4, 53], [6.2, 52], [44.5, 51.4], [43.6, 18.4], [43.2, 1.2], ...arc(45, 6.2, 5, -90).slice(2), ...arc(45.4, 52.4, 5, 0)];
    plate("walk", NS, WY);
    const kerb = (pts) => { for (let i = 1; i < pts.length; i++) { const f = frame(pts[i - 1], pts[i]); f.bar(G("curb"), 0, f.L, -0.1, WY + 0.07, -0.18, 0); } };
    kerb([[-19.4, -72.6], ...arc(43.6, -67.6, 5, -90), ...arc(44.2, -19.4, 5, 0), [-14, -14.5]]); kerb([...arc(45, 6.2, 5, -90).slice(1), ...arc(45.4, 52.4, 5, 0), [-41.4, 57.2]]);
  }
  const clumps = [], cr = rng(19), bed = (r, step = 1.5) => { plate("soil", r, WY + 0.06); const xs = r.map((p) => p[0]), zs = r.map((p) => p[1]), [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]; for (let x = x0 + 0.6; x < x1 - 0.4; x += step) for (let z = z0 + 0.6; z < z1 - 0.3; z += step) if (cr() < 0.8) clumps.push([x + (cr() - 0.5) * 0.5, WY, z + (cr() - 0.5) * 0.5, cr() * 6, 0.55 + cr() * 0.4]); };
  bed(R(-13.4, -8.4, -22.9, -18.4)); bed(R(-18.6, -14.9, -40, -23.4)); bed(R(-6.8, -4.4, -68, -56.2)); bed(R(6.4, 43, 1.6, 4.6), 1.3);
  for (const [x0, x1] of [[8, 25], [27, 42.6]]) bed(R(x0, x1, 52.9, 53.8), 1.1);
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
  { // street trees where the LiDAR and the aerial show them
    const at = [[2, -16.4], [8.5, -16.2], [15.5, -16.3], [22.5, -16.3], [29, -16.4], [35.5, -16.4], [3, -71], [12, -71.2], [27, -71.2], [36, -71.2], [46.8, -62], [46.8, -52], [47, -28],
      [-37, 55.6], [-32, 55.7], [-26.5, 55.7], [-14, 55.6], [-2, 55.5], [4, 55.4], [16, 55.3], [22, 55.3], [29, 55.2], [48.6, 24], [48.6, 31], [48.6, 38], [11, 3], [18, 3], [27, 3], [35, 3]];
    const big = at.map(([x, z], i) => [x, WY, z, i * 2.1, 0.78 + ((i * 7) % 5) * 0.08]); big.push([-8.2, WY, -63, 1, 1.05]); big.push([-16.8, WY, -34, 2, 0.8]);
    inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.05, 3, 0.03], 0.2); for (const [x, z] of [[0.9, 0.3], [-0.7, 0.6], [0.1, -1]]) beam(T, [0.05, 2.7, 0.03], [x, 4.8, z], 0.1); }), big);
    inst("tree-crowns", "leaf", leaves(11, 2.5, 5.1, 1.15, 5), big.filter((_, i) => i % 3)); inst("tree-crowns-b", "leafB", leaves(11, 2.5, 5.1, 1.15, 6), big.filter((_, i) => i % 3 === 0));
    inst("tree-grates", "soil", part((T) => box(T, -0.7, 0.7, 0, 0.03, -0.7, 0.7, "xXyzZ")), at.slice(0, 25).map(([x, z]) => [x, WY + 0.01, z]));
    const c = leaves(1, 0.5, 0.35, 0.62, 3); inst("shrubs", "leafB", c, clumps);
    inst("street-lamps", "dark", part((T) => { box(T, -0.2, 0.2, 0, 0.6, -0.2, 0.2); beam(T, [0, 0.6, 0], [0, 8.4, 0], 0.15); beam(T, [0, 8.4, 0], [0, 8.9, 1.4], 0.1); beam(T, [0, 8.9, 1.4], [0, 8.9, 2.4], 0.28, 0.14); }), [[-20, WY, 56.6], [12, WY, 56.3], [40, WY, 56.4], [48, WY, -40, Math.PI / 2], [49.4, WY, 12, Math.PI / 2], [18, WY, -72, Math.PI]]);
    const tb = [[-44, 37.5], [-43.6, 44], [-35, 37.6], [-34.6, 44.4]].map(([x, z]) => [x, ROOF1 + 0.35, z]).concat([[-22, 9.25, 33], [-15, 9.25, 34], [10.6, 32.3, 41.4], [2.4, LR + 0.12, -27], [36.4, LR + 0.12, -47], [36.4, LR + 0.12, -36], [-10, LR + 0.12, -27], [19.2, LR + 0.12, -27]]);
    inst("deck-tables", "white", part((T) => { box(T, -0.75, 0.75, 0.7, 0.76, -0.45, 0.45, ""); box(T, -0.05, 0.05, 0, 0.7, -0.05, 0.05, "yY"); }), tb);
    inst("deck-chairs", "dark", part((T) => { for (const x of [-1.15, 1.15]) { box(T, x - 0.24, x + 0.24, 0.4, 0.46, -0.24, 0.24, ""); const b = x < 0 ? x - 0.24 : x + 0.18; box(T, b, b + 0.06, 0, 0.9, -0.24, 0.24); } }), tb);
  }

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `${NAME}-${name}`; if (name === "rail") mesh.renderOrder = 2; group.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: [13, 8, 21] };
  return group;
}
