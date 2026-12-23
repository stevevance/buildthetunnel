// The Lake St row between the Kennedy Expressway and Desplaines St, and 224 N. Desplaines behind it, West Loop, Chicago: five older
// buildings and a shed, for Chicago Cityscape's Real-Time Development Map.
//
//   666 W. Lake: a one-floor brown brick corner building with a deck behind it.
//   660 W. Lake: a narrow three-floor building, red brick in front, its bare side wall painted white over the low corner.
//   650 W. Lake (1919): a four-floor buff brick loft with a low skylit bay at the rear.  640 W. Lake: a one-floor box.
//   224 N. Desplaines (1901): a six-floor brick loft in two parts around a light well.
//   A small white-roofed shed on the grass west of Union Ave.
//
// Local metres: x east, y up, z south; y = 0 is the street (180.9 m NAVD88). True north, no turn: walls follow their mapped corners.
//
//   MEASURED: outlines from OpenStreetMap, checked against Cook County's 2025 aerial and the 2022 LiDAR (within about a metre). Roof
//     heights from the 2022 LiDAR: 666 4.0, 660 13.1 (stair house 16), 650 17.8 with its low bay 6.4 and elevator house 22, 640 7.1,
//     the shed 3.9, 224 Desplaines 25.2 with roof houses 27.5 and 30.5. The light well, skylights, deck and machines from the same two.
//   FROM PHOTOGRAPHS: 666's slot windows; 660's front, blue ground floor and side wall; 650's buff upper walls.
//   ASSUMED, no source shows them: the fronts of 650, 640 and 224 Desplaines (its brick color is read off the parapets in the aerial),
//     the walls on the alleys in detail; the shed's doors, deck furniture, tree kinds, curtains, light grime.
//
// 19,511 triangles, 37 materials. Sources and notes: lake-fulton-east.md. No textures come from photographs.

const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;
export const LAKE_FULTON_EAST_CENTRE = [-87.6449, 41.8863];
export const LAKE_FULTON_EAST_BBOX = [-87.6458, 41.88576, -87.64434, 41.88672];   // [west, south, east, north]

// ---- the outlines, clockwise from the north-west corner: [x, z]
const L666 = [[-34.9, 25.8], [-24.4, 25.6], [-23.8, 54], [-32.3, 53.8], [-32.5, 39.3], [-34.1, 39.3]], L660 = [[-24.6, 11.4], [-14.6, 11.3], [-13.8, 53.8], [-23.8, 54]];
const L650 = [[-14.6, 11.3], [22.6, 10.6], [23.3, 53.5], [-13.8, 53.8]], L640 = [[22.6, 11.9], [40.4, 11.6], [41.2, 53.3], [23.3, 53.5]];
const D224 = [[11, -43.8], [39.4, -44], [39.9, -1], [11.4, -0.8]];
const SHED = [[-71.6, -28.4], [-64.6, -30.1], [-61.5, -16.5], [-68.5, -15]];
const SITE = [L666, L660, L650, L640, D224, SHED];

// Each building as a closed ring of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function lakeFultonEastSite(origin = LAKE_FULTON_EAST_CENTRE) {
  const cx = (LAKE_FULTON_EAST_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - LAKE_FULTON_EAST_CENTRE[1]) * KY;
  return SITE.map((r) => [...r, r[0]].flatMap(([x, z]) => [x + cx, z + cz]));
}
export const lakeFultonEastBuildingFootprints = lakeFultonEastSite;  // the name the Development Map's list uses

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

export function buildLakeFultonEast({ THREE, origin = LAKE_FULTON_EAST_CENTRE } = {}) {
  const NAME = "lake-fulton-east", group = new THREE.Group();
  group.name = NAME;
  group.position.set((LAKE_FULTON_EAST_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - LAKE_FULTON_EAST_CENTRE[1]) * KY);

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
  glassy("win4", winTex(4, 16, { mid: 0.45, thick: 0.8, dark: 0.85 })); glassy("slot", winTex(1, 21, { mid: 0, thick: 1.3, dark: 0.45 })); glassy("block", winTex(4, 22, { mid: 0.5, rows: [0.25, 0.75], bar: "#8fa39a", thick: 0.7, dark: 1.15, tint: 0xa9c0b4 }));
  mat("brown", 0x7a5a47, brickTex(0x7a5a47, 27, 0.26, 0x67493a)); mat("red", 0x935646, brickTex(0x935646, 26, 0.18, 0x844a3b)); mat("painted", 0xdedbd2, speckle(0xdedbd2, 25, false, 2.6)); mat("buff", 0xc4ab86, brickTex(0xc4ab86, 28, 0.14, 0xb79c76)); mat("rust", 0x84523f, brickTex(0x84523f, 29, 0.22, 0x744738));
  mat("tan", 0xb8a183, brickTex(0xb8a183, 31, 0.12, 0xaa9274)); mat("stucco", 0xb3aa98, speckle(0xb3aa98, 30, false, 3)); mat("blue", 0x51647c); mat("green", 0x3c5a4b); mat("skylight", 0x9fb0b8, null, { roughness: 0.5 }); mat("umbrella", 0xc98a45);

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

  const bubble = (x, y, z, w = 1.5, d = 1.5) => { box(G("common"), x - w / 2, x + w / 2, y, y + 0.3, z - d / 2, z + d / 2, "yY"); plate("skylight", R(x - w / 2, x + w / 2, z - d / 2, z + d / 2), y + 0.32); };
  const back = (m, f, y0, y1, a = 0, b = f.L) => quad(G(m), f.at(a, y0, -0.3), f.at(b, y0, -0.3), f.at(b, y1, -0.3), f.at(a, y1, -0.3), f.n.map((v) => -v));
  // ================================================================ 666 W. Lake
  {
    const RF = 4, TOP = 4.7, s = side(L666, 2), w = side(L666, 3), step = side(L666, 4), w2 = side(L666, 5), n = side(L666, 0), slots = (L, k, a, b) => Array.from({ length: k }, (_, i) => { const c = a + (i + 0.5) * (b - a) / k; return [c - 0.36, c + 0.36, "slot"]; });
    punch("brown", w, 0, w.L, 0, TOP, slots(w.L, 6, 1, w.L - 0.4), [[1.05, 3.1]], { trim: "cap" }); w.bar(G("cap"), 0, w.L, TOP, TOP + 0.12, -0.35, 0.08); w.bar(G("brown"), 0, w.L, 3.75, 3.95, 0, 0.09); w.bar(G("brown"), 0, w.L, 0, 0.5, 0, 0.08, "t");
    wall("brown", s, 0, s.L, 0, TOP, [[2.3, 5, 1.7, 3.4], [6.6, 7.8, 0.05, 2.7]]); pane(s, "block", 2.3, 5, 1.7, 3.4, -0.2); pane(s, "winDoor", 6.6, 7.8, 0.05, 2.7, -0.25); s.bar(G("cap"), 0, s.L, TOP, TOP + 0.12, -0.35, 0.08); s.bar(G("dark"), 6.1, 8.2, 2.85, 3, 0, 1.3); s.bar(G("brown"), 0, s.L, 3.75, 3.95, 0, 0.09);
    wall("white", step, 0, step.L, 0, 4.3); wall("white", w2, 0, w2.L, 0, 4.3, [[3, 4.4, 1.2, 2.6], [8, 9.4, 1.2, 2.6]]); for (const a of [3, 8]) pane(w2, "win2", a, a + 1.4, 1.2, 2.6, -0.25); wall("white", n, 0, n.L, 0, 4.3, [[3.4, 7, 0.1, 2.9]]); pane(n, "winDoor", 3.4, 7, 0.1, 2.9, -0.25);
    plate("roof", L666, RF); for (const f of [s, w]) back("brown", f, RF, TOP); for (const f of [step, w2, n]) { back("white", f, RF, 4.3); f.bar(G("cap"), 0, f.L, 4.3, 4.38, -0.33, 0.05); }
    for (const [x, z, a, b] of [[-29.4, 37, 2, 1.5], [-26.4, 39.4, 1.6, 2], [-29.6, 42, 2.2, 1.6], [-26.2, 44.6, 1.5, 1.5], [-29.4, 48.4, 2.4, 1.6], [-26.6, 50, 1.4, 1.4]]) rtu(x, RF, z, a, b, 1.2); beam(G("unit"), [-27.9, 4.6, 36], [-27.9, 4.6, 48], 0.45); beam(G("unit"), [-30.4, 4.6, 44.6], [-25.4, 4.6, 44.6], 0.4); vent(-31, RF, 45.4); vent(-31.2, RF, 51.4);
    // the deck behind, with its fence, tables and umbrellas, and a planting bed on the Union Ave side
    plate("wood", R(-32.6, -24.75, 12.6, 25.4), 0.3); box(G("wood"), -32.6, -24.75, 0, 0.3, 12.6, 25.4, "yYX"); for (const [a, b] of [[[-32.6, 12.6], [-24.8, 12.6]], [[-32.6, 25.4], [-32.6, 12.6]]]) { const f = frame(a, b); f.bar(G("wood"), 0, f.L, 0.3, 1.9, -0.08, 0); for (let k = 0; k <= 4; k++) f.bar(G("dark"), 0.2 + k * (f.L - 0.5) / 4, 0.32 + k * (f.L - 0.5) / 4, 0.3, 2, -0.18, -0.08, "t"); }
    const T = []; for (const x of [-30.6, -27]) for (const z of [15.2, 18.8, 22.4]) T.push([x, 0.3, z]); tables(T);
    inst("umbrellas", "umbrella", part((U) => { for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, b = a + Math.PI / 4, p = [Math.cos(a) * 1.35, 2.25, Math.sin(a) * 1.35], q = [Math.cos(b) * 1.35, 2.25, Math.sin(b) * 1.35]; quad(U, p, q, [0, 2.75, 0], [0, 2.75, 0], [0, 1, 0]); quad(U, p, q, [0, 2.7, 0], [0, 2.7, 0], [0, -1, 0]); } box(U, -0.04, 0.04, 0, 2.7, -0.04, 0.04, "yY"); }), T.filter((_, i) => i % 2 === 0));
    plate("soil", R(-34.6, -32.75, 12.8, 25), 0.06); for (let k = 0; k < 9; k++) T.push([-33.7 + (k % 2) * 0.4, WY, 13.6 + k * 1.32, k, 0.95]); shrubs(T.slice(6));
  }
  // ================================================================ 660 W. Lake
  {
    const FL = [4.7, 8.8], TOP = 14.4, RF = 13.1, s = side(L660, 2), w = side(L660, 3), n = side(L660, 0), e = side(L660, 1), L = s.L;
    // red brick with two pale bands a floor, windows in pairs; below, a painted blue front between iron posts
    punch("red", s, 0, L, 4.5, TOP, [[0.75, 2.15, "win1"], [2.75, 4.15, "win1"], [5.75, 7.15, "win1"], [7.75, 9.15, "win1"]], lv(FL, 0.8, 3.1)); for (const y of FL) for (const [a, b] of [[0.45, 4.45], [5.45, 9.45]]) { s.bar(G("cap"), a, b, y + 0.55, y + 0.8, 0, 0.1); s.bar(G("cap"), a, b, y + 3.1, y + 3.42, 0, 0.1); }
    for (const q of [0, 4.7, L - 0.4]) s.bar(G("red"), q, q + 0.42, 4.5, 13, 0, 0.13, "t"); s.bar(G("red"), 0, L, 13, 13.25, 0, 0.22); s.bar(G("cap"), 0, L, 13.6, 13.75, 0, 0.1); s.bar(G("cap"), 0, L, TOP, TOP + 0.12, -0.35, 0.1); back("red", s, RF, TOP); for (let k = 0; k < 22; k++) s.bar(G("red"), (k + 0.25) * L / 22, (k + 0.75) * L / 22, 12.75, 13, 0, 0.16, "b");
    wall("blue", s, 0, L, 0, 4.5, [[0.7, 1.9, 0.15, 3], [2.8, 4.3, 1.3, 2.9], [5.2, 6.3, 0.15, 3], [7, 8.3, 1.3, 2.9]]); pane(s, "winDoor", 0.7, 1.9, 0.15, 3, -0.25); pane(s, "shop", 2.8, 4.3, 1.3, 2.9, -0.25); s.flat(G("dark"), 5.2, 6.3, 0.15, 3, -0.25); pane(s, "shop", 7, 8.3, 1.3, 2.9, -0.25);
    for (const q of [0, 2.2, 4.6, 6.55, 8.8, L - 0.2]) s.bar(G("iron"), q, q + 0.2, 0, 4.2, 0, 0.16, ""); s.bar(G("iron"), 0, L, 4.2, 4.5, 0, 0.26); s.bar(G("cap"), 0, 2.2, 0, 0.42, 0, 0.3, "t");
    // the side wall over 666: painted white, a few small arched windows, the parapet stepped up at both ends
    const hs = [[7.6, 8.5, 6.2, 7.9], [7.6, 8.5, 9.9, 11.6], [30.2, 31.1, 9.9, 11.6], [35, 35.9, 9.9, 11.6], [30.2, 31.1, 6.2, 7.9], [35, 35.9, 6.2, 7.9]]; wall("painted", w, 0, w.L, 0, 13.6, hs); hs.forEach((h) => { pane(w, "win1", ...h, -0.25); arch(w, "painted", null, h[0], h[1], h[3] - 0.25, 0.25, 0.25, 0.2, 0.05, 6); w.bar(G("cap"), h[0] - 0.08, h[1] + 0.08, h[2] - 0.14, h[2], 0, 0.08); });
    for (const [a, b, y] of [[0, 9, 14.4], [36.4, w.L - 0.4, 16.1]]) w.bar(G(a ? "painted" : "brown"), a, b, 13.6, y, -0.36, 0, ""); for (const [a, b, y] of [[0, 9, 14.4], [9, 36.4, 13.6], [36.4, w.L - 0.4, 16.1]]) w.bar(G("cap"), a, b, y, y + 0.1, -0.4, 0.06); back("painted", w, RF, 13.6, 0, 36.4);
    punch("common", n, 0, n.L, 0, 13.9, [[1, 2.4, "win2"], [4.2, 5.6, "win2"], [7.4, 8.8, "win2"]], lv(FL, 0.8, 2.8), { trim: "cap", extra: [[1, 4, 0.1, 3.2]] }); n.flat(G("green"), 1, 4, 0.1, 3.2, -0.25); escape(n, 3.6, 8, FL.map((y) => y + 0.3)); wall("common", e, 0, 22.2, 6.2, 13.9); cope("common", "cap", L660, [0, 1], RF, 13.9);
    plate("roof", L660, RF); house("painted", -23.1, -19.6, 13.6, 17.4, RF, 15.9, "roof"); rtu(-17.6, RF, 25.4, 1.6, 2); house("white", -20, -17.4, 38.4, 40.4, RF, 14.1, "roof"); rtu(-16.6, RF, 33, 1.4, 1.8); for (const z of [22, 29, 36, 46]) vent(-19.4, RF, z, 0.6, 0.6); pipe(-21, RF, 44);
  }
  // ================================================================ 650 W. Lake
  {
    const FL = [4.6, 8.7, 12.8], TOP = 18.8, RF = 17.85, s = side(L650, 2), n = side(L650, 0), e = side(L650, 1), w = side(L650, 3), L = s.L, N = 7, p = L / N, cols = [], low = [], xl = 4.2, zl = 33;
    for (let k = 0; k < N; k++) { cols.push([k * p + 0.7, (k + 1) * p - 0.7, "win4"]); low.push([k * p + 0.65, (k + 1) * p - 0.65, k === 3 ? 0.08 : 0.75, 3.95]); }
    punch("buff", s, 0, L, 0, TOP, cols, lv(FL, 0.8, 3.25), { trim: "cap", extra: low }); low.forEach(([a, b, c, d], k) => { pane(s, k === 3 ? "winDoor" : "shop", a, b, c, d, -0.28); if (k !== 3) s.bar(G("cap"), a - 0.1, b + 0.1, c - 0.2, c, 0, 0.13); });
    for (let k = 0; k <= N; k++) { const a = Math.max(0, k * p - 0.45), b = Math.min(L, k * p + 0.45); s.bar(G("buff"), a, b, 4.5, 17.4, 0, 0.17, ""); s.bar(G("cap"), a, b, 17.4, 17.9, 0, 0.24); s.bar(G("cap"), a - 0.02, b + 0.02, 0, 0.75, 0, 0.14, "t"); for (const y of FL) s.bar(G("cap"), (a + b) / 2 - 0.2, (a + b) / 2 + 0.2, y + 3.3, y + 3.7, 0.17, 0.21); }
    s.bar(G("cap"), 0, L, 4.18, 4.5, 0, 0.22); s.bar(G("cap"), 0, L, 16.55, 16.8, 0, 0.1); s.bar(G("cap"), 0, L, TOP, TOP + 0.14, -0.35, 0.1); s.bar(G("cap"), 3 * p + 0.3, 4 * p - 0.3, 3.95, 4.18, 0, 0.5); back("buff", s, RF, TOP);
    const T1 = 18.5, nx = (x) => x + 14.6;                                    // the L-shaped upper floors around the low bay
    punch("buff", n, nx(xl), n.L, 0, T1, [[nx(5.2), nx(8), "win4"], [nx(9.4), nx(12.2), "win4"], [nx(13.6), nx(16.4), "win4"], [nx(18), nx(21.2), "win4"]], lv(FL, 0.8, 3.1), { trim: "cap", extra: [[nx(6), nx(9.6), 0.1, 3.6], [nx(12), nx(15.6), 0.1, 3.6]] }); for (const x of [6, 12]) n.flat(G("green"), nx(x), nx(x) + 3.6, 0.1, 3.6, -0.25);
    const iw = frame([xl, zl], [xl, 10.95]), inn = frame([-14.2, zl], [xl, zl]); punch("buff", iw, 0, iw.L, 6.3, T1, bays(iw.L, 5, [2.6, "win4"], 0.6), lv(FL.slice(1), 0.8, 3.1), { trim: "cap" }); punch("buff", inn, 0, inn.L, 6.3, T1, bays(inn.L, 4, [2.8, "win4"], 0.6), lv(FL.slice(1), 0.8, 3.1), { trim: "cap" });
    wall("common", w, 0, 20.8, 13, T1); wall("common", e, 0, e.L, 7, T1, [[6, 8.6, 9.5, 11.8], [14, 16.6, 9.5, 11.8], [24, 26.6, 9.5, 11.8], [6, 8.6, 13.6, 15.9], [14, 16.6, 13.6, 15.9], [24, 26.6, 13.6, 15.9]]); for (const a of [6, 14, 24]) for (const y of [9.5, 13.6]) pane(e, "win3", a, a + 2.6, y, y + 2.3, -0.25);
    wall("buff", n, 0, nx(xl), 0, 7, [[2, 5.4, 0.1, 3.5], [8, 11.4, 0.1, 3.5], [14, 16.4, 1.6, 3.5]]); for (const a of [2, 8]) n.flat(G("green"), a, a + 3.4, 0.1, 3.5, -0.25); pane(n, "win3", 14, 16.4, 1.6, 3.5, -0.25); back("buff", n, 6.4, 7, 0, nx(xl) - 0.02); n.bar(G("cap"), 0, nx(xl) - 0.02, 7, 7.12, -0.35, 0.07);
    plate("gravel", [[-14.6, 11.3], [xl, 10.95], [xl, zl], [-14.2, zl]], 6.4); const U = [[xl, 10.95], [22.6, 10.6], [23.3, 53.5], [-13.8, 53.8], [-14.2, zl], [xl, zl]]; plate("roof", U, RF); cope("buff", "cap", U, [0, 1, 3, 4, 5], RF, T1);
    house("rust", -0.9, 2.2, 49.1, 52.9, RF, 22, "gravel"); house("buff", 19.4, 22.2, 12.6, 18.8, RF, 20, "roofDark"); { const f = frame([4.6, 33.3], [5, 53.2]); f.bar(G("rust"), 0, f.L, RF, 18.5, -0.15, 0.15); } bubble(1.6, RF, 47, 2.3, 2.6); bubble(8.2, RF, 18.6, 2.2, 2.6);
    for (const [x, z, a, b] of [[13, 26.6, 3.2, 2], [20.8, 22, 1.8, 2], [20.8, 25, 1, 1.4], [14, 43.6, 2.4, 1.6], [-8, 45.8, 2, 2], [9.6, 36.8, 2, 2.6], [20.8, 34, 1.4, 1.4]]) rtu(x, RF, z, a, b, 1.5); beam(G("unit"), [20.8, RF + 0.26, 38], [21.2, RF + 0.26, 44], 0.5); for (const [x, z] of [[-10.6, 38], [-3, 40], [8, 30], [10, 48], [17, 48], [16, 34], [7, 41]]) vent(x, RF, z);
    for (const [x, z] of [[-4.4, 15], [-5.6, 23.4], [0.6, 26], [-3, 27.4], [1.6, 14]]) bubble(x, 6.4, z, 1.7, 1.9); rtu(-10.6, 6.4, 21, 3.8, 2.8, 2.1); rtu(-6, 6.4, 17, 2.2, 1.4); rtu(-1, 6.4, 29.4, 1.4, 2.6); for (const [x, z] of [[-11, 28], [-9, 14], [-0.6, 20]]) vent(x, 6.4, z, 0.9, 1);
  }
  // ================================================================ 640 W. Lake
  {
    const TOP = 7.75, RF = 7.1, s = side(L640, 2), e = side(L640, 1), n = side(L640, 0), dress = (f, N, door) => { const p = f.L / N, h = []; for (let k = 0; k < N; k++) h.push([k * p + 0.6, (k + 1) * p - 0.6, door === k ? 0.08 : 0.9, 4.3]); wall("tan", f, 0, f.L, 0, TOP, h, 0.3); h.forEach(([a, b, c, d], k) => { pane(f, door === k ? "winDoor" : "shop", a, b, c, d, -0.3); if (door !== k) f.bar(G("cap"), a - 0.05, b + 0.05, c - 0.18, c, 0, 0.12); }); for (let k = 0; k <= N; k++) f.bar(G("tan"), Math.max(0, k * p - 0.4), Math.min(f.L, k * p + 0.4), 0, 6.6, 0, 0.15, "t"); f.bar(G("iron"), 0, f.L, 4.6, 5.4, 0, 0.1); f.bar(G("cap"), 0, f.L, 6.6, 6.85, 0, 0.2); };
    dress(s, 4, 1); dress(e, 9, 6); punch("common", n, 0, n.L, 0, TOP, [[11, 13, "win3"], [14.4, 16.4, "win3"]], [[2.2, 4]], { trim: "cap", extra: [[1.4, 5, 0.1, 3.8], [6, 9.6, 0.1, 3.8]] }); for (const a of [1.4, 6]) n.flat(G("iron"), a, a + 3.6, 0.1, 3.8, -0.25);
    { const f = frame([22.62, 11.9], [22.62, 10.7]); f.flat(G("common"), 0, f.L, 0, 7, 0); } cope("tan", "cap", L640, [0, 1, 2], RF, TOP); plate("roof", L640, RF);
    for (const [x, z] of [[31.8, 23.4], [32, 35.4], [32, 41.6]]) bubble(x, RF, z); rtu(38, RF, 30, 1.6, 1.6); rtu(25.6, RF, 48.8, 1.6, 2); rtu(25.4, RF, 26.4, 2.2, 1.8); rtu(33.6, RF, 17.6, 2, 1.4); for (const [x, z] of [[28, 20], [36, 38], [28, 44], [37, 47]]) vent(x, RF, z, 0.6, 0.7);
  }
  // ================================================================ 224 N. Desplaines
  {
    const FL = [4.9, 9, 13.1, 17.2, 21.3].map((y) => y - 0.2), TOP = 26.4, RF = 25.2, n = side(D224, 0), e = side(D224, 1), s = side(D224, 2), zs = 26.6;
    const front = (f, a0, a1, N, m, doors, w) => { const p = (a1 - a0) / N, cols = [], low = []; for (let k = 0; k < N; k++) { cols.push([a0 + k * p + 0.72, a0 + (k + 1) * p - 0.72, w]); low.push([a0 + k * p + 0.68, a0 + (k + 1) * p - 0.68, doors.includes(k) ? 0.08 : 0.9, 3.95]); }
      punch(m, f, a0, a1, 0, TOP, cols, lv(FL, 0.75, 3.1), { trim: "cap", lintel: true, extra: low }); low.forEach(([a, b, c, d], k) => pane(f, doors.includes(k) ? "winDoor" : "shop", a, b, c, d, -0.28));
      for (let k = 0; k <= N; k++) f.bar(G(m), Math.max(a0, a0 + k * p - 0.45), Math.min(a1, a0 + k * p + 0.45), 4.7, 24.6, 0, 0.17, "t"); f.bar(G("cap"), a0, a1, 4.15, 4.6, 0, 0.24); f.bar(G("cap"), a0, a1, 24.75, 25.05, 0, 0.32); f.bar(G("cap"), a0, a1, TOP, TOP + 0.14, -0.35, 0.1); f.bar(G("cap"), a0, a1, 0, 0.6, 0, 0.2, "t"); const nd = Math.round((a1 - a0) / 0.7); for (let k = 0; k < nd; k++) f.bar(G(m), a0 + (k + 0.25) * (a1 - a0) / nd, a0 + (k + 0.75) * (a1 - a0) / nd, 24.4, 24.75, 0, 0.2, "b"); back(m, f, RF, TOP, a0, a1); };
    front(n, 0, n.L, 6, "rust", [2], "win3"); front(e, 0, zs, 6, "rust", [3], "win3"); front(e, zs, e.L, 3, "red", [], "win4"); front(s, 0, s.L, 6, "red", [4], "win3");
    const x0 = 11.15, zw0 = -23.8, zw1 = -16.8, xw = 17.2, wA = frame([11.13, zw0], [11, -43.8]), wB = frame([11.4, -0.8], [11.2, zw1]), colsA = bays(wA.L, 4, [1.7, "win2"], 0.8), colsB = bays(wB.L, 3, [1.7, "win2"], 0.8), T1 = 25.9;
    for (const [f, c] of [[wA, colsA], [wB, colsB]]) { punch("common", f, 0, f.L, 0, T1, c, lv(FL, 0.8, 2.8), { trim: "cap" }); back("common", f, RF, T1); f.bar(G("cap"), 0, f.L, T1, T1 + 0.12, -0.35, 0.07); }
    const well = [frame([11.18, zw1], [xw, zw1]), frame([xw, zw0], [11.13, zw0]), frame([xw, zw1], [xw, zw0])]; for (const f of well) { punch("common", f, 0, f.L, 0, T1, bays(f.L, 2, [1.5, "win2"], 0.4), lv(FL, 0.8, 2.8), { trim: "cap" }); f.bar(G("cap"), 0, f.L, T1, T1 + 0.12, -0.35, 0.07); back("common", f, RF, T1); }
    plate("gravel", [[11.13, zw0], [xw, zw0], [xw, zw1], [11.18, zw1]], 0.1);
    plate("roof", [[11, -43.8], [39.4, -44], [39.9, -1], [11.4, -0.8], [11.18, zw1], [xw, zw1], [xw, zw0], [11.13, zw0]], RF); { const f = frame([17.6, -17.2], [39.3, -17.4]); f.bar(G("red"), 0, f.L, RF, 26, -0.17, 0.17); }
    house("common", 17.7, 23.6, -24.8, -18, RF, 30.4, "roof"); house("red", 16.4, 20, -4.8, -1.4, RF, 27.7, "roof"); house("stucco", 12.2, 13.6, -28.8, -27, RF, 27, "void"); plate("wood", R(14.6, 18.2, -43, -40.6), RF + 0.15);
    for (const [x, z, a, b, h] of [[13.6, -39.4, 1.8, 1.8, 1.4], [28.4, -39.8, 2.4, 1.8, 1.7], [23.4, -31, 1.6, 2.2, 1.6], [16, -25.9, 1.7, 1.4, 1.5], [35, -23.6, 2.2, 2.6, 1.7], [31.6, -19.6, 3.2, 1.6, 1.5], [22, -14.8, 3.2, 2, 1.6], [16.4, -14.6, 1.8, 1.8, 1.3], [27.6, -10.4, 2.2, 1.8, 1.6], [24.6, -8.6, 2.4, 1.6, 1.5], [36, -42, 1.2, 1.2, 1]]) rtu(x, RF, z, a, b, h); beam(G("unit"), [35, RF + 0.6, -29], [35, RF + 0.6, -25], 0.45); beam(G("unit"), [18, RF + 0.6, -12.8], [23, RF + 0.6, -9.6], 0.35); for (const [x, z] of [[26, -26], [29, -31], [33, -12], [37, -18.6], [14, -10], [33, -36], [20, -36]]) vent(x, RF, z);
  }
  // ================================================================ the shed west of Union Ave
  {
    for (let i = 0; i < 4; i++) { const f = side(SHED, i); wall("stucco", f, 0, f.L, 0, 3.6, i === 1 ? [[1.2, 4, 0.05, 2.8], [6, 7, 0.05, 2.2], [9, 10.6, 1.2, 2.2]] : [], 0.15); f.bar(G("white"), -0.12, f.L + 0.12, 3.6, 3.95, -0.3, 0.12); if (i === 1) { f.flat(G("unit"), 1.2, 4, 0.05, 2.8, -0.15); f.flat(G("green"), 6, 7, 0.05, 2.2, -0.15); pane(f, "win2", 9, 10.6, 1.2, 2.2, -0.15); } }
    plate("roof", SHED, 3.9); vent(-66.4, 3.9, -21, 0.7, 0.6);
  }
  // ================================================================ sidewalks, with their trees
  plate("walk", [[-37, 54.05], [-23.8, 54], [41.2, 53.3], [40.4, 11.6], [45, 11.6], [46, 57.4], [-37, 58]], WY); kerb([[45, 11.6], [46, 57.4], [-37, 58]]);
  plate("walk", [[39.4, -44], [11, -43.8], [11, -48.6], [43.9, -48.8], [44.6, -1], [39.9, -1]], WY); kerb([[11, -48.6], [43.9, -48.8], [44.6, -1]]);
  trees([[-19, 56.9, 0.78], [12.4, 56.8, 0.66], [21.4, 56.7, 0.62], [26.4, 56.6, 0.66], [33.6, 56.5, 0.62], [44, 22, 0.85], [44.2, 33, 0.9]]);
  lamps([[-32, WY, 57.4, Math.PI], [4, WY, 57, Math.PI], [44.6, WY, 44, -Math.PI / 2], [43.4, WY, -24, -Math.PI / 2]]);

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `${NAME}-${name}`; if (name === "rail" || name === "clear") mesh.renderOrder = 2; group.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size };
  return group;
}
