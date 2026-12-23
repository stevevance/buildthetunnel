// The Hatchery, 135 N. Kedzie Ave., Chicago: a food business incubator (Wight & Company, architect; opened December 2018),
// on the east side of Kedzie Ave between Lake St and Maypole Ave, beside the Kedzie Green Line station.
//
// What's here: the offices at the Lake St corner with their glazed overhead door and corrugated roof screen, the raised
// roof that runs from the plaza through the lobby and between the two kitchen wings, the corrugated front with the sign,
// the kitchens with their skylights and roof units, the older building at the east end (dark, one half under a bowed
// roof), the walled yard, the patio on Lake St, and the plaza with its pavers, beds, fence and trees.
//
// MEASURED: plan from OpenStreetMap way 524259805 (and 209382932, the east building), checked against Cook County's
//   parcels, its 2025 aerial and the 2022 LiDAR's roof edges (they agree within about 0.5 m). Heights from the 2022
//   LiDAR, metres above the ground (NAVD88 182.88 m): flat roofs 4.8, raised roof 7.1, roof screen 6.7, link 4.1, roof
//   units 6.3 to 6.7, east building 5.7 to 7.2 (bowed) and 7.5 (flat), its wings 4.7, the yard 3.8.
// SEEN IN PHOTOS: the Kedzie and plaza sides, the raised roof's south side, the south walls (in part), all the roofs.
// ASSUMED: the Lake St walls, the east building's walls below the roof, the east side, window sizes, planting kinds.
// Sources and licenses: the-hatchery.md. No parking lot is drawn. Counts: see group.userData.
//
// The site starts at the inner edge of the sidewalks hub32-kedzie draws (same top, 0.15 m); the edge's corners are its own.
//
//   import { buildTheHatchery, theHatcherySite } from "./the-hatchery.js";
//   scene.add(buildTheHatchery({ THREE, origin }));

export const THE_HATCHERY_CENTRE = [-87.70521, 41.88397];
export const THE_HATCHERY_BBOX = [-87.70612, 41.88364, -87.70389, 41.88426];   // [west, south, east, north]
const FILM_ORIGIN = [-87.620063, 41.863968];

const localiser = (origin) => {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
};

// ---- plan, in local metres from the centre (x east, z south); every ring runs clockwise seen from above
const OFFICES = [[-62.9, -28.4], [-25.9, -25.6], [-27.5, -4.0], [-39, -4.4], [-64.7, -6.5]];
const LINK = [[-26.1, -15.9], [-14.4, -15.1], [-15, -6.4], [-27.2, -7.2]];
const NORTH_KITCHENS = [[-13.6, -24.5], [60, -18.9], [58.5, -0.6], [-15, -6.4]];
const FRONT = [[-38.2, 2.6], [-17.5, 4.2], [-17.4, 25.7], [-38.75, 24.7]];
const SOUTH_KITCHENS = [[-4.4, 0.4], [57.7, 5.2], [56.3, 28.5], [-6.75, 23.7]];
const EAST_LINK = [[60, -15.7], [65.4, -15.3], [65.4, 19], [57, 18.4], [58.5, -0.6]];
const HIGH = [[-42.75, -6.1], [-28.5, -5.2], [-28.4, -7.6], [58.4, -1.0], [57.8, 5.7], [-2.9, 1.0], [-5.4, 21.1], [-18.2, 20.4], [-18.0, 4.9], [-38.1, 3.3], [-38.6, 27.8], [-43.5, 27.5]];
const BOW = [[65.4, -19.6], [87.8, -17.2], [88, 2.4], [65.4, 2.4]];
const FLAT = [[65.4, 2.4], [88, 2.4], [88, 20], [65.4, 20]];
const EAST_WING = [[88, -15.1], [107.8, -13], [107.9, -4.3], [96.2, -3.9], [96.4, 5.2], [88, 5.3]];
const YARD = [[62.2, 20], [88, 20], [88, 29.7], [69.6, 29.7], [69.6, 22.2], [62.2, 22.2]];
const OUTLINE = [[-62.9, -28.4], [-25.9, -25.6], [-13.6, -24.5], [60, -18.9], [65.4, -19.6], [87.8, -17.2], [107.8, -13], [107.9, -4.3], [96.4, 5.2],
  [88, 29.7], [69.6, 29.7], [56.3, 28.5], [-6.75, 23.7], [-17.4, 25.7], [-38.6, 27.8], [-43.5, 27.5], [-42.75, -4.6], [-64.7, -6.5]];

export function theHatcherySite(origin = FILM_ORIGIN) {     // closed rings of local metres [x, z, ...]
  const [cx, cz] = localiser(origin)(...THE_HATCHERY_CENTRE);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}

// Footprints for the Development Map's `replaces`: [{ ring: [[lon, lat], ...], height }]
export function theHatcheryFootprints() {
  const [lon0, lat0] = THE_HATCHERY_CENTRE, KX = 111320 * Math.cos(lat0 * Math.PI / 180), KY = 111070;
  const ll = ([x, z]) => [+(lon0 + x / KX).toFixed(7), +(lat0 - z / KY).toFixed(7)];
  return [{ name: "The Hatchery", ring: [...OUTLINE, OUTLINE[0]].map(ll), height: 7.1 }];
}

// Seeded random (mulberry32): no Math.random.
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Geometry targets: { p: positions, u: uvs }. UVs are in metres on the face (world-scale), unless given.
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
// A quad a-b-c-d facing n (the winding is fixed to face n).
function quad(T, a, b, c, d, n, uvs) {
  const cr = cross(sub(b, a), sub(c, a));
  let uv;
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) { [b, d] = [d, b]; if (uvs) uvs = [uvs[0], uvs[3], uvs[2], uvs[1]]; }
  if (uvs) uv = (v, i) => uvs[i];
  else if (Math.abs(n[1]) > 0.7) uv = (v) => [v[0], v[2]];
  else { const l = Math.hypot(n[0], n[2]) || 1, tx = -n[2] / l, tz = n[0] / l; uv = (v) => [v[0] * tx + v[2] * tz, v[1]]; }
  const vs = [a, b, c, d], uvq = vs.map(uv);
  for (const i of [0, 1, 2, 0, 2, 3]) { T.p.push(...vs[i]); T.u.push(...uvq[i]); }
}
// An axis-aligned box.
function box(T, x0, x1, y0, y1, z0, z1) {
  [x0, x1] = [Math.min(x0, x1), Math.max(x0, x1)]; [y0, y1] = [Math.min(y0, y1), Math.max(y0, y1)]; [z0, z1] = [Math.min(z0, z1), Math.max(z0, z1)];
  const v = (i, j, k) => [i ? x1 : x0, j ? y1 : y0, k ? z1 : z0];
  quad(T, v(1, 0, 0), v(1, 1, 0), v(1, 1, 1), v(1, 0, 1), [1, 0, 0]);
  quad(T, v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0), [-1, 0, 0]);
  quad(T, v(0, 1, 0), v(0, 1, 1), v(1, 1, 1), v(1, 1, 0), [0, 1, 0]);
  quad(T, v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1), [0, -1, 0]);
  quad(T, v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1), [0, 0, 1]);
  quad(T, v(0, 0, 0), v(0, 1, 0), v(1, 1, 0), v(1, 0, 0), [0, 0, -1]);
}
// A square-section member from a to b, w across (horizontal) and h deep.
function beam(T, a, b, w, h = w) {
  const d = unit(sub(b, a)), ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
  const s = unit(cross(d, ref)), u = cross(s, d);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * h / 2);
  const neg = (v) => v.map((x) => -x);
  quad(T, c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1), s);
  quad(T, c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1), neg(s));
  quad(T, c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1), u);
  quad(T, c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1), neg(u));
  quad(T, c(a, -1, -1), c(a, 1, -1), c(a, 1, 1), c(a, -1, 1), neg(d));
  quad(T, c(b, -1, -1), c(b, 1, -1), c(b, 1, 1), c(b, -1, 1), d);
}


export function buildTheHatchery({ THREE, origin = FILM_ORIGIN } = {}) {
  const [cx, cz] = localiser(origin)(...THE_HATCHERY_CENTRE);
  const group = new THREE.Group();
  group.name = "the-hatchery";
  group.position.set(cx, 0, cz);

  // ---------------------------------------------------------------- textures (only with a DOM) and materials
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => { const c = new THREE.Color(hex).multiplyScalar(k); return "#" + c.getHexString(); };
  const canvasTex = (w, h, draw, rx = 1, ry = 1) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const speckle = (g, w, h, r, n, dark, light, a) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${r() < 0.5 ? dark : light},${a})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); } };
  const precastTex = canvasTex(512, 256, (g, w, h) => {        // precast concrete, joints every 3 m, faint streaks from the coping
    const r = rng(3); g.fillStyle = "#cfc4b2"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "150,135,115" : "240,232,218"},.06)`; g.fillRect(i * 128, 0, 128, h); }
    speckle(g, w, h, r, 1500, "120,105,88", "245,238,226", 0.09);
    for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(110,96,80,.03)"; g.fillRect(r() * w, 0, 2 + r() * 7, h * (0.3 + r() * 0.7)); }
    g.fillStyle = "#94897a"; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, h);
  }, 1 / 12, 1 / 6);
  const ribTex = canvasTex(64, 256, (g, w, h) => {             // the same concrete with horizontal ribs, 0.1 m apart
    g.fillStyle = "#c6baa7"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) { g.fillStyle = "#8f8474"; g.fillRect(0, y, w, 5); g.fillStyle = "#d8cebd"; g.fillRect(0, y + 5, w, 3); }
  }, 1 / 0.6, 1 / 1.6);
  const corrTex = canvasTex(64, 256, (g, w, h) => {            // corrugated panels: horizontal waves, 0.2 m apart
    for (let y = 0; y < h; y++) { const t = (y % 32) / 32; g.fillStyle = shade(0xe2e3e2, 0.86 + 0.2 * Math.sin(t * Math.PI * 2)); g.fillRect(0, y, w, 1); }
  }, 1 / 1.2, 1 / 1.6);
  const darkTex = canvasTex(128, 128, (g, w, h) => {           // the east building's dark walls
    const r = rng(12); g.fillStyle = "#5c5d5f"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 16; j++) for (let i = 0; i < 8; i++) { g.fillStyle = shade(0x5c5d5f, 0.9 + r() * 0.2); g.fillRect(i * 16 + (j % 2) * 8, j * 8, 15, 7); }
  }, 1 / 1.6, 1 / 1.2);
  const roofTex = canvasTex(256, 256, (g, w, h) => {           // white membrane, seams and light dirt
    const r = rng(9); g.fillStyle = "#e6e7e5"; g.fillRect(0, 0, w, h);
    speckle(g, w, h, r, 500, "130,128,120", "255,255,255", 0.07);
    for (let i = 0; i < 9; i++) { const x = r() * w, y = r() * h, k = 14 + r() * 36, v = g.createRadialGradient(x, y, 1, x, y, k); v.addColorStop(0, "rgba(140,132,116,.16)"); v.addColorStop(1, "rgba(140,132,116,0)"); g.fillStyle = v; g.fillRect(0, 0, w, h); }
    g.fillStyle = "rgba(120,122,122,.35)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 64, w, 1);
  }, 1 / 12, 1 / 12);
  const glassTex = canvasTex(64, 128, (g, w, h) => {
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, "#7c8c93"); v.addColorStop(0.5, "#46525a"); v.addColorStop(1, "#2a3136"); g.fillStyle = v; g.fillRect(0, 0, w, h);
  });
  const paverTex = canvasTex(256, 256, (g, w, h) => {          // grey concrete pavers, 0.6 x 0.3 m
    const r = rng(4), c = ["#aaa59c", "#9d9991", "#b5b0a6", "#938f88"]; g.fillStyle = "#7d7a74"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { g.fillStyle = c[Math.floor(r() * 4)]; g.fillRect(i * 64 + (j % 2) * 32 + 1, j * 32 + 1, 62, 30); }
  }, 1 / 2.4, 1 / 2.4);
  const walkTex = canvasTex(128, 128, (g, w, h) => {           // concrete walk, joints every 1.5 m (as hub32-kedzie's)
    const r = rng(6); g.fillStyle = "#c4c0b6"; g.fillRect(0, 0, w, h); speckle(g, w, h, r, 260, "90,85,75", "235,232,225", 0.1);
    g.fillStyle = "#a39e93"; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h);
  }, 1 / 1.5, 1 / 1.5);
  const leafTex = (c, seed) => canvasTex(128, 128, (g, w, h) => {
    const r = rng(seed); g.clearRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) { g.fillStyle = shade(c, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * w, r() * h, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const meshTex = canvasTex(64, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#3a332e"; for (let i = 0; i < 4; i++) { g.fillRect(i * 16, 0, 4, h); g.fillRect(0, i * 16, w, 4); } }, 1 / 0.18, 1 / 0.18);
  const signTex = canvasTex(1024, 96, (g, w, h) => {           // the building's sign: a leaf-and-fork disc and its name
    g.clearRect(0, 0, w, h); g.fillStyle = "#2c6a4b";
    g.beginPath(); g.arc(48, 48, 46, 0, 7); g.fill();
    g.fillStyle = "#dfe3df"; g.beginPath(); g.moveTo(16, 66); g.quadraticCurveTo(14, 20, 62, 12); g.quadraticCurveTo(62, 48, 16, 66); g.fill();
    g.strokeStyle = "#dfe3df"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); g.moveTo(34, 84); g.lineTo(68, 44); for (const k of [-9, 0, 9]) { g.moveTo(68 + k * 0.3, 46 + k * 0.5); g.lineTo(78 + k * 0.7, 30 + k); } g.stroke();
    g.fillStyle = "#2c6a4b"; g.font = "700 96px Montserrat, 'Avenir Next', 'Helvetica Neue', Arial, sans-serif"; g.textBaseline = "alphabetic";
    const s = "THE HATCHERY", k = (w - 116) / g.measureText(s).width; g.save(); g.translate(112, 84); g.scale(k, 1.02); g.fillText(s, 0, 0); g.restore();
  });
  // Matte everything (roughness >= 0.5, metalness <= 0.2) for the Development Map.
  const M = {};
  const mat = (name, color, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color, roughness: 0.85, metalness: 0.05, ...extra }));
  const tmat = (name, color, map, extra = {}) => mat(name, map ? 0xffffff : color, { map, ...extra });
  const cut = { alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.95, metalness: 0 };
  tmat("precast", 0xcfc4b2, precastTex); tmat("ribbed", 0xb9ad9b, ribTex); tmat("corrugated", 0xe2e3e2, corrTex, { roughness: 0.6, metalness: 0.15 });
  tmat("dark-wall", 0x5c5d5f, darkTex); tmat("roof", 0xe6e7e5, roofTex, { roughness: 0.95, metalness: 0 });
  tmat("glass", 0x46525a, glassTex, { roughness: 0.5, metalness: 0.1 });
  mat("bronze", 0x54463e, { roughness: 0.65, metalness: 0.15 }); mat("frame", 0x2b2c2d, { roughness: 0.7 }); mat("endcap", 0xa59b92, { roughness: 0.6, metalness: 0.15 });
  mat("coping", 0xd9d8d3); mat("soffit", 0x6b655f); mat("unit", 0xa3968a, { roughness: 0.7, metalness: 0.1 }); mat("unit-dark", 0x55514d);
  mat("skylight", 0xbccbd0, { roughness: 0.55 }); mat("steel", 0xb4b6b6, { roughness: 0.6, metalness: 0.15 });
  tmat("paver", 0xa5a098, paverTex, { roughness: 0.95, metalness: 0 }); tmat("walk", 0xc4c0b6, walkTex, { roughness: 0.95, metalness: 0 });
  mat("curb", 0xcfcdc6); mat("mulch", 0x6b6446, { roughness: 1, metalness: 0 }); mat("bark", 0x5a4b3e, { roughness: 1, metalness: 0 });
  tmat("leaf", 0x5f7f3c, leafTex(0x5f7f3c, 31), cut); tmat("leafB", 0x7a8f45, leafTex(0x7a8f45, 32), cut); tmat("fence", 0x3a332e, meshTex, cut);
  tmat("sign", 0x2c6a4b, signTex, { ...cut, side: THREE.FrontSide, visible: hasDom });

  // ---------------------------------------------------------------- helpers
  const B = {}, P = (m) => (B[m] ??= T0());
  let tris = 0;
  const geoOf = (T) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(T.p, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2));
    if (T.n) g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); else g.computeVertexNormals();
    return g;
  };
  const part = (draw) => { const T = T0(); draw(T); return T; };
  const dummy = new THREE.Object3D();
  const inst = (name, m, T, places) => {                       // places: [x, y, z, rotY, scale]
    const im = new THREE.InstancedMesh(geoOf(T), M[m], places.length);
    places.forEach(([x, y, z, r = 0, k = 1], i) => { dummy.scale.setScalar(k); dummy.position.set(x, y, z); dummy.rotation.set(0, r, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); });
    im.name = "the-hatchery-" + name;
    group.add(im);
    tris += T.p.length / 9 * places.length;
  };
  const poly = (m, pts, y, holes = [], up = 1) => {            // a flat polygon with holes
    const V = (a) => a.map(([x, z]) => new THREE.Vector2(x, z)), all = [pts, ...holes].flat();
    for (const f of THREE.ShapeUtils.triangulateShape(V(pts), holes.map(V))) {
      const t = f.map((i) => all[i]), T = P(m), s = (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]);
      for (const [x, z] of s * up > 0 ? [t[0], t[2], t[1]] : t) { T.p.push(x, y, z); T.u.push(x, z); }
    }
  };
  // A wall's own frame: s metres along p to q, y up, w out of the wall (a clockwise ring's walls face outward)
  const face = ([x0, z0], [x1, z1]) => {
    const L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L, n = [dz, 0, -dx];
    const at = (s, y, w = 0) => [x0 + dx * s + n[0] * w, y, z0 + dz * s + n[2] * w];
    const q = (m, a, b, y0, y1, w = 0, uv) => { if (b - a > 1e-4 && y1 - y0 > 1e-4) quad(P(m), at(a, y0, w), at(b, y0, w), at(b, y1, w), at(a, y1, w), n, uv || [[a, y0], [b, y0], [b, y1], [a, y1]]); };
    const bx = (m, a, b, y0, y1, w0, w1) => {                  // a box on the wall, from w0 out to w1
      const neg = n.map((v) => -v), d = [dx, 0, dz], c = (s, y, w) => at(s, y, w);
      q(m, a, b, y0, y1, w1); quad(P(m), c(a, y0, w0), c(b, y0, w0), c(b, y1, w0), c(a, y1, w0), neg);
      quad(P(m), c(a, y1, w0), c(b, y1, w0), c(b, y1, w1), c(a, y1, w1), [0, 1, 0]); quad(P(m), c(a, y0, w0), c(b, y0, w0), c(b, y0, w1), c(a, y0, w1), [0, -1, 0]);
      quad(P(m), c(a, y0, w0), c(a, y1, w0), c(a, y1, w1), c(a, y0, w1), d.map((v) => -v)); quad(P(m), c(b, y0, w0), c(b, y1, w0), c(b, y1, w1), c(b, y0, w1), d);
    };
    return { L, at, q, bx, n, d: [dx, 0, dz] };
  };
  // Glass in an opening, set back r, with its returns, frame and bars (nx by ny panes)
  const glaze = (f, a, b, y0, y1, nx = 1, ny = 1, r = 0.16, ret = "precast") => {
    f.q("glass", a, b, y0, y1, -r, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    if (r > 0.02) {
      const T = P(ret), d = f.d, nd = d.map((v) => -v);
      quad(T, f.at(a, y0), f.at(a, y1), f.at(a, y1, -r), f.at(a, y0, -r), d); quad(T, f.at(b, y0), f.at(b, y1), f.at(b, y1, -r), f.at(b, y0, -r), nd);
      quad(T, f.at(a, y0), f.at(b, y0), f.at(b, y0, -r), f.at(a, y0, -r), [0, 1, 0]); quad(T, f.at(a, y1), f.at(b, y1), f.at(b, y1, -r), f.at(a, y1, -r), [0, -1, 0]);
    }
    const k = 0.035;
    for (let i = 0; i <= nx; i++) { const s = Math.min(b - k, Math.max(a + k, a + (b - a) * i / nx)); f.bx("frame", s - k, s + k, y0, y1, -r, -r + 0.06); }
    for (let i = 0; i <= ny; i++) { const y = Math.min(y1 - k, Math.max(y0 + k, y0 + (y1 - y0) * i / ny)); f.bx("frame", a, b, y - k, y + k, -r, -r + 0.055); }
  };
  // A wall from the ground to top, with openings [a, b, y0, y1, nx, ny] and ribbed bands [a, b] up to 3.1 m between them
  const wall = (p, q, top, m = "precast", wins = [], ribs = []) => {
    const f = face(p, q), cuts = [...new Set([0, f.L, ...wins.flatMap((w) => [w[0], w[1]]), ...ribs.flat()])].filter((s) => s >= 0 && s <= f.L).sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i++) {
      const a = cuts[i], b = cuts[i + 1], c = (a + b) / 2, w = wins.find((v) => c > v[0] && c < v[1]);
      if (w) { f.q(m, a, b, 0, w[2]); f.q(m, a, b, w[3], top); }
      else if (ribs.some((v) => c > v[0] && c < v[1])) { f.q("ribbed", a, b, 0, 3.1); f.q(m, a, b, 3.1, top); }
      else f.q(m, a, b, 0, top);
    }
    for (const [a, b, y0, y1, nx, ny, door] of wins) {
      glaze(f, a, b, y0, y1, nx, ny, 0.16, m);
      if (door) f.bx("frame", a - 0.35, b + 0.35, y1 + 0.18, y1 + 0.32, 0.01, 1.25);     // a door's flat canopy
    }
    return f;
  };
  const inset = (ring, d) => ring.map((p, i) => {              // a clockwise ring moved in by d (or by d[i] on each edge)
    const n = ring.length, dd = (k) => Array.isArray(d) ? d[(k + n) % n] : d, e = (k) => { const a = ring[(k + n) % n], b = ring[(k + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const u = e(i - 1), v = e(i), k = u[0] * v[1] - u[1] * v[0], A = [p[0] - u[1] * dd(i - 1), p[1] + u[0] * dd(i - 1)], C = [p[0] - v[1] * dd(i), p[1] + v[0] * dd(i)];
    if (Math.abs(k) < 1e-3) return C;
    const t = ((C[0] - A[0]) * v[1] - (C[1] - A[1]) * v[0]) / k; return [A[0] + u[0] * t, A[1] + u[1] * t];
  });
  // A flat roof at y inside a parapet that stands to top; edges listed in open have neither parapet nor coping
  const roof = (ring, y, top, open = [], m = "coping", w = 0.28) => {
    const inn = inset(ring, ring.map((_, i) => open.includes(i) ? 0 : w));
    poly("roof", inn, y);
    ring.forEach((a, i) => {
      if (open.includes(i)) return;
      const j = (i + 1) % ring.length, b = ring[j], c = inn[j], d = inn[i], v = ([x, z], h) => [x, h, z], n = face(a, b).n.map((k) => -k);
      quad(P(m), v(a, top), v(b, top), v(c, top), v(d, top), [0, 1, 0]);
      if (top - y > 0.01) quad(P("roof"), v(d, y), v(c, y), v(c, top), v(d, top), n);
    });
  };
  const ring = (r, i) => [r[i], r[(i + 1) % r.length]];

  // ---------------------------------------------------------------- 1. The offices at Lake and Kedzie
  const R = 4.8, PAR = 5.08;                                   // roof and parapet tops (LiDAR 4.7 to 5.1)
  const even = (n, a, b, w) => Array.from({ length: n }, (_, i) => { const c = a + (b - a) * i / (n - 1); return [c - w / 2, c + w / 2]; });
  const wins = (n, a, b, w, y0, y1, nx = 1, ny = 1) => even(n, a, b, w).map(([s, t]) => [s, t, y0, y1, nx, ny]);
  const beside = (ws, w = 1.0) => ws.map(([a]) => [a - w, a]);  // the ribbed panels stand to one side of each window
  {
    const n = wins(8, 4, 33.5, 1.3, 0.75, 2.75); wall(...ring(OFFICES, 0), PAR, "precast", n, beside(n));            // Lake St: assumed
    wall(...ring(OFFICES, 1), PAR, "precast", [[1.2, 3.2, 0.19, 2.7, 2, 1]]);                                         // to the patio: assumed
    const s = wins(8, 3.4, 23.9, 1.25, 0.75, 2.85), f = wall(...ring(OFFICES, 3), PAR, "precast", s, beside(s, 1.05)); // the plaza side
    // the corrugated screen: flush with the plaza wall and hanging to the window heads, round the roof unit
    const y0 = 3.12, y1 = 6.7, a = f.L - 23, b = f.L - 5.1;
    f.bx("corrugated", 5.2, 23.1, y0, y1, 0.02, 0.2);
    const c = [f.at(5.2, 0, 0.02), f.at(23.1, 0, 0.02)].map((v) => [v[0], v[2]]), e = [f.at(23.1, 0, -13.2), f.at(5.2, 0, -13.2)].map((v) => [v[0], v[2]]);
    for (const [p, q] of [[c[1], e[0]], [e[0], e[1]], [e[1], c[0]]]) {
      const g = face(p, q); g.bx("corrugated", 0, g.L, R + 0.12, y1, -0.16, 0);
      for (let k = 0.6; k < g.L; k += 1.75) g.bx("frame", k - 0.05, k + 0.05, R, y1 - 0.08, -0.3, -0.17);
    }
    for (let k = 6; k < 23; k += 1.75) f.bx("frame", k - 0.05, k + 0.05, PAR, y1 - 0.08, -0.12, 0.01);
    // Kedzie side: the glazed overhead door in its projecting bronze frame, and a small window by Lake St
    const g = wall(...ring(OFFICES, 4), PAR, "precast", [[7.2, 16.6, 0.19, 3.05, 8, 4], [19.4, 20.5, 0.9, 2.6, 1, 1]]);
    for (const [p, q, h0, h1] of [[6.75, 7.2, 0.15, 3.5], [16.6, 17.05, 0.15, 3.5], [7.2, 16.6, 3.05, 3.5]]) g.bx("bronze", p, q, h0, h1, 0.01, 0.55);
    roof(OFFICES, R, PAR, [2]);
  }
  // ---------------------------------------------------------------- 2. The link behind the patio, and the kitchens
  {
    const f = wall(...ring(LINK, 0), 4.35, "precast", [[1.2, 10.2, 0.19, 3.0, 6, 2]]); f.bx("bronze", 0.9, 10.5, 3.05, 3.3, 0.01, 0.9);
    roof(LINK, 4.1, 4.35, [1, 2, 3]);
    const n = wins(9, 6, 68, 1.3, 1.7, 2.9); wall(...ring(NORTH_KITCHENS, 0), PAR, "precast", n, beside(n));           // Lake St: assumed
    wall(...ring(NORTH_KITCHENS, 1), PAR); wall(...ring(NORTH_KITCHENS, 3), PAR);
    roof(NORTH_KITCHENS, R, PAR, [2]);
    wall(...ring(SOUTH_KITCHENS, 1), PAR);
    const L = Math.hypot(63.05, 4.8), at = (d) => L - d;        // distances measured from the west end, as seen in the photos
    const s = [[17.5, 0.5], [23.5, 0.5], [39, 0.5], [47, 0.5]].map(([d, w]) => [at(d) - w, at(d) + w, 1.5, 2.6, 1, 1]);
    const dr = [11, 32, 56].map((d) => [at(d) - 0.55, at(d) + 0.55, 0.19, 2.4, 1, 1, true]);
    wall(...ring(SOUTH_KITCHENS, 2), PAR, "precast", [...s, ...dr].sort((a, b) => a[0] - b[0])); wall(...ring(SOUTH_KITCHENS, 3), PAR);
    roof(SOUTH_KITCHENS, R, PAR, [0]);
    // the front offices, behind the columns
    const w = wins(6, 3, 19.6, 1.25, 0.75, 2.85), k = wall([-38.75, 24.7], [-38.2, 2.6], PAR, "precast", w, beside(w, 0.9));
    wall([-17.4, 25.7], [-38.75, 24.7], PAR, "precast", [[8.6, 9.7, 0.19, 2.4, 1, 1, true], [13, 14, 0.9, 2.6, 1, 1]]);
    wall([-17.5, 4.2], [-17.4, 25.7], PAR, "precast", [[17.6, 18.8, 0.19, 2.4, 1, 1, true]]);
    roof(FRONT, R, PAR, [0]);
  }
  // ---------------------------------------------------------------- 3. The raised roof, its windows and the front
  const Y0 = 6.6, Y1 = 7.1;
  {
    poly("soffit", HIGH, Y0, [], -1);
    HIGH.forEach((_, i) => { const f = face(...ring(HIGH, i)); f.q("bronze", 0, f.L, Y0, Y1); });
    roof(HIGH, Y1 - 0.03, Y1, [], "bronze", 0.14);
    const clear = (p, q, y0 = 4.7, step = 1.55, ny = 1) => { const f = face(p, q); glaze(f, 0, f.L, y0, Y0, Math.max(1, Math.round(f.L / step)), ny, 0); return f; };
    clear([-38.9, -5.1], [-28.9, -4.5]); clear([-27.4, -6.7], [57.6, -0.25]); clear([57.6, -0.25], [57.1, 4.85]); clear([57.1, 4.85], [-3.6, 0.2]);
    clear([-3.6, 0.2], [-6.1, 20.1]); clear([-17.3, 19.5], [-17.2, 4.1]); clear([-17.2, 4.1], [-38.9, 2.45]); clear([-38.95, 2.5], [-39.45, 24.6]);
    const s = clear([-6.8, 20.1], [-17.4, 19.5], 0.15, 1.5, 4), w = clear([-38.35, 2.6], [-39, -4.4], 0.15, 1.17, 4);   // the lobby's two glass fronts
    for (const [f, a] of [[s, 4.4], [w, 2.3]]) { f.bx("frame", a, a + 2.4, 2.42, 2.62, 0.01, 0.2); for (const k of [0, 1.17, 2.34]) f.bx("frame", a + k, a + k + 0.07, 0.15, 2.45, 0.01, 0.1); }
    // the corrugated front, its bronze end and the columns
    const f = face([-43.42, 27.3], [-42.85, 2.1]);
    f.bx("corrugated", 0.28, f.L, 3.3, Y0, -0.14, 0); f.bx("bronze", 0, 0.28, 3.08, Y0, -0.14, 0.05); f.bx("bronze", 0.28, f.L, 3.18, 3.3, -0.14, 0.03);
    for (let k = 1; k < f.L; k += 1.6) f.bx("frame", k, k + 0.1, 3.4, Y0, -0.26, -0.15);
    const e = face([-38.75, 27.62], [-43.4, 27.3]);
    e.bx("endcap", 0, e.L, 3.08, Y0, -0.14, 0); for (const k of [1.55, 3.1]) e.bx("bronze", k - 0.02, k + 0.02, 3.08, Y0, 0, 0.012);
    f.q("sign", 1.3, 14.2, 3.95, 5.16, 0.05, [[1, 0], [0, 0], [0, 1], [1, 1]]);
    inst("columns", "frame", part((T) => box(T, -0.13, 0.13, 0.1, Y0, -0.13, 0.13)), Array.from({ length: 9 }, (_, i) => { const p = f.at(0.75 + i * 3.45, 0, -0.42); return [p[0], 0, p[2]]; }));
    inst("column-feet", "curb", part((T) => box(T, -0.32, 0.32, 0, 0.42, -0.32, 0.32)), Array.from({ length: 9 }, (_, i) => { const p = f.at(0.75 + i * 3.45, 0, -0.42); return [p[0], 0, p[2]]; }));
  }
  // ---------------------------------------------------------------- 4. The older building at the east end, and the yard
  {
    wall(...ring(EAST_LINK, 0), 4.95); wall(...ring(EAST_LINK, 2), 4.95, "precast", [[3.4, 4.6, 0.19, 2.4, 1, 1, true]]);
    roof(EAST_LINK, 4.7, 4.95, [1, 3, 4]);
    // the bowed roof spans east to west; its end walls follow the curve
    const N = 20, bow = (t) => 5.7 + 1.5 * (1 - (2 * t - 1) ** 2), pt = (a, b, t, y) => [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t], [a, b, c, d] = BOW, T = P("roof"), nT = [];
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N, n = [-(bow(t1) - bow(t0)) / (22.5 / N), 1, 0];
      quad(T, pt(a, b, t0, bow(t0)), pt(a, b, t1, bow(t1)), pt(d, c, t1, bow(t1)), pt(d, c, t0, bow(t0)), n);
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = (t, y) => [t * L, y];
      quad(P("dark-wall"), pt(a, b, t0, 0), pt(a, b, t1, 0), pt(a, b, t1, bow(t1)), pt(a, b, t0, bow(t0)), face(a, b).n, [u(t0, 0), u(t1, 0), u(t1, bow(t1)), u(t0, bow(t0))]);
      beam(P("coping"), pt(a, b, t0, bow(t0) + 0.04), pt(a, b, t1, bow(t1) + 0.04), 0.3, 0.12);
    }
    wall(b, c, 5.7, "dark-wall"); wall(d, a, 5.7, "dark-wall");
    for (const [i, w] of [[0, []], [1, [[8, 11.2, 0.19, 3.4, 1, 4]]], [2, []], [3, []]]) wall(...ring(FLAT, i), 7.6, "dark-wall", w);
    roof(FLAT, 7.3, 7.6);
    const n = wins(4, 3, 17, 1.6, 1.2, 2.9, 2, 2);
    wall(...ring(EAST_WING, 0), 4.9, "dark-wall", n); wall(...ring(EAST_WING, 1), 4.9, "dark-wall"); wall(...ring(EAST_WING, 2), 4.9, "dark-wall", [[2, 5, 0.19, 3.2, 1, 4], [6.6, 9.6, 0.19, 3.2, 1, 4]]);
    wall(...ring(EAST_WING, 3), 4.9, "dark-wall"); wall(...ring(EAST_WING, 4), 4.9, "dark-wall"); wall(...ring(EAST_WING, 5), 4.9, "dark-wall"); roof(EAST_WING, 4.65, 4.9, [5]);
    // the yard: a roofed strip along the building and one across it, a wall round the rest, two chillers' boxes
    const lid = (r) => { r.forEach((_, i) => { const f = face(...ring(r, i)); f.q("precast", 0, f.L, 3.45, 3.85); }); poly("soffit", r, 3.45, [], -1); roof(r, 3.8, 3.85, [], "coping", 0.2); };
    lid([[62.2, 20.02], [88, 20.02], [88, 22.2], [73, 22.2], [73, 29.7], [69.6, 29.7], [69.6, 22.2], [62.2, 22.2]]);
    for (const [p, q] of [[[69.75, 29.55], [69.75, 22.3]], [[88, 22.2], [88, 29.7]], [[88, 29.7], [73, 29.7]], [[73, 29.55], [69.75, 29.55]]]) face(p, q).bx("precast", 0, Math.hypot(q[0] - p[0], q[1] - p[1]), 0, p[0] < 74 && q[0] < 74 ? 3.45 : 2.6, -0.2, 0);
    for (const [x, z] of [[62.5, 21.9], [66, 21.9], [77, 21.9], [81, 21.9], [85, 21.9]]) box(P("frame"), x - 0.08, x + 0.08, 0, 3.45, z - 0.08, z + 0.08);
    box(P("steel"), 73.8, 79.2, 0.1, 2.5, 22.9, 25.3); box(P("steel"), 75.4, 79, 0.1, 2.3, 26.6, 28.8);
  }
  // ---------------------------------------------------------------- 5. On the roofs (places from the aerial, heights from the LiDAR)
  const tilt = 0.076;                                          // the kitchens' lines run 4.4 degrees south of east
  const unit = (len, h) => part((T) => { box(T, -1.15, 1.15, 0.15, h, -len / 2, len / 2 - 1.5); for (let i = 1; i < 4; i++) box(T, -1.18, 1.18, 0.2, h - 0.05, -len / 2 + i * (len - 1.5) / 4 - 0.025, -len / 2 + i * (len - 1.5) / 4 + 0.025); quad(T, [-1.15, h, -len / 2], [1.15, h, -len / 2], [1.15, 0.7, -len / 2 - 0.9], [-1.15, 0.7, -len / 2 - 0.9], [0, 1, -1]); for (const s of [-1, 1]) { const q = [[s * 1.15, h, -len / 2], [s * 1.15, 0.7, -len / 2 - 0.9], [s * 1.15, 0.7, -len / 2]]; if (s < 0) q.reverse(); for (const v of q) { T.p.push(...v); T.u.push(v[2], v[1]); } } });
  const cond = (len, h) => part((T) => { box(T, -1.12, 1.12, 0.15, h - 0.12, len / 2 - 1.5, len / 2); for (const s of [-0.55, 0.55]) for (const k of [0.4, 1.1]) for (let i = 0; i < 8; i++) { const c = (j, r) => [s + Math.cos(j * Math.PI / 4) * r, len / 2 - 1.5 + k + Math.sin(j * Math.PI / 4) * r * 0.62]; const [a, b] = [c(i, 0.42), c(i + 1, 0.42)], [d, e] = [c(i, 0.42), c(i + 1, 0.42)]; quad(T, [a[0], h - 0.12, a[1]], [b[0], h - 0.12, b[1]], [e[0], h + 0.04, e[1]], [d[0], h + 0.04, d[1]], [Math.cos((i + 0.5) * Math.PI / 4), 0, Math.sin((i + 0.5) * Math.PI / 4)]); T.p.push(s, h + 0.04, len / 2 - 1.5 + k, e[0], h + 0.04, e[1], d[0], h + 0.04, d[1]); T.u.push(0, 0, 1, 0, 0, 1); } });
  const big = [[-49.6, -12.8], [-21.9, 13.2], [7.2, 17.8]], small = [[-2, -20.2], [11.7, -19.6], [34.5, -17.3], [48.2, -16.5], [31.5, 20.5], [45.2, 21.9]];
  for (const [name, list, l, h] of [["big", big, 5.6, 1.85], ["small", small, 4.2, 1.5]]) {
    inst("roof-units-" + name, "unit", unit(l, h), list.map(([x, z]) => [x, R, z, -tilt])); inst("roof-unit-fans-" + name, "unit-dark", cond(l, h), list.map(([x, z]) => [x, R, z, -tilt]));
  }
  inst("condensers", "unit", unit(3.4, 1.4), [[63, 4.7, -10.6, -tilt], [60.9, 4.7, 11.6, -tilt], [5.2, R, 11.6, -tilt, 0.55]]);
  const mon = [[-2.8, -11.9], [10.4, -10.6], [33.2, -8.7], [46.9, -7.7], [10.4, 6.9], [31.5, 8.7], [45.7, 9.7]];   // skylights: white curbs, sloped glass facing east
  inst("skylight-curbs", "coping", part((T) => { box(T, -1.05, 1.05, 0, 0.35, -2.5, 2.5); quad(T, [-1.05, 0.35, -2.5], [-1.05, 0.35, 2.5], [-1.05, 1.35, 2.5], [-1.05, 1.35, -2.5], [-1, 0, 0]); for (const s of [-1, 1]) { const q = [[-1.05, 0.35, s * 2.5], [1.05, 0.35, s * 2.5], [-1.05, 1.35, s * 2.5]]; if (s < 0) q.reverse(); for (const v of q) { T.p.push(...v); T.u.push(v[0], v[1]); } } }), mon.map(([x, z]) => [x, R, z, -tilt]));
  inst("skylight-glass", "skylight", part((T) => quad(T, [-1.05, 1.35, -2.5], [1.05, 0.35, -2.5], [1.05, 0.35, 2.5], [-1.05, 1.35, 2.5], [1, 2, 0])), mon.map(([x, z]) => [x, R, z, -tilt]));
  inst("skylight-bars", "steel", part((T) => { for (const z of [-2.45, -1.5, -0.5, 0.5, 1.5, 2.45]) beam(T, [-1.05, 1.38, z], [1.05, 0.38, z], 0.07, 0.05); }), mon.map(([x, z]) => [x, R, z, -tilt]));
  const fan = part((T) => {                                     // an exhaust fan: a square curb and a round, flared head
    box(T, -0.28, 0.28, 0, 0.35, -0.28, 0.28);
    for (let i = 0; i < 10; i++) { const p = (j, r, y) => [Math.cos(j * Math.PI / 5) * r, y, Math.sin(j * Math.PI / 5) * r], n = p(i + 0.5, 1, 0); quad(T, p(i, 0.24, 0.35), p(i + 1, 0.24, 0.35), p(i + 1, 0.4, 0.62), p(i, 0.4, 0.62), n); quad(T, p(i, 0.4, 0.62), p(i + 1, 0.4, 0.62), p(i + 1, 0.3, 0.86), p(i, 0.3, 0.86), n); T.p.push(0, 0.92, 0, ...p(i + 1, 0.3, 0.86), ...p(i, 0.3, 0.86)); T.u.push(0, 0, 1, 0, 0, 1); }
  });
  const px = ([x, y]) => [x * 0.0999 - 86.19, R, y * 0.1339 - 72.2];   // read off the 2025 aerial
  const fans = [[735, 380], [735, 408], [735, 460], [735, 480], [895, 413], [910, 413], [895, 462], [895, 487], [910, 487], [1077, 400], [1095, 400], [1077, 425], [1095, 425], [1077, 472], [1090, 472], [1077, 497], [1090, 497], [1262, 410], [1278, 410], [1262, 435], [1278, 435], [1262, 482], [1275, 482], [1262, 505], [1437, 405], [1437, 445], [1437, 492], [1437, 519],
    [905, 575], [905, 591], [905, 605], [905, 660], [1062, 574], [1085, 575], [1062, 610], [1082, 610], [1062, 635], [1082, 635], [1062, 685], [1080, 685], [1244, 585], [1260, 585], [1244, 610], [1260, 610], [1238, 637], [1255, 637], [1240, 692], [1255, 692], [1240, 715], [1255, 715], [1423, 595], [1423, 630], [1423, 655], [1423, 708], [1423, 732]].map(px);
  inst("exhaust-fans", "steel", fan, fans.map(([x, y, z], i) => [x, y, z, i, 0.9 + (i % 3) * 0.1]));

  // ---------------------------------------------------------------- 6. The ground, from hub32-kedzie's sidewalk edge inward
  const WK = 0.15, hubEdge = ([x, n]) => [x - 90.352, -n - 44.095];   // hub32-kedzie's own corners, moved to this centre
  const edge = [[45, -80.6], [18.2, -79.7], [18.1, -73], [17.5, -47.2], [16.85, -13.9], [148.606, -23.75]].map(hubEdge);
  const arc = (cx0, cz0, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx0 + Math.cos(a) * r, cz0 + Math.sin(a) * r]; });
  const site = [...edge, [59.95, -20.2], [59.95, -10], [56.5, 24], [56.3, 30.2], [-6, 26.6], [-20, 27.9], [-30, 27.6], ...arc(-31, 35.2, 7.4, -100, -170), [-38.4, 36.7]];
  const bedK = [[-72.2, 3.4], [-70.2, 2.5], [-67.5, 2.4], [-67.95, 31.4], [-46.2, 31.7], [-46.2, 33.9], ...arc(-69.1, 31.5, 2.5, 90, 180, 6)];   // along Kedzie and Maypole
  const bedN = [[-72.7, -29.2], [-63.9, -28.6], [-64.4, -22.9], [-67.6, -21.4], [-69.4, -18.4], [-69.8, -11.5], [-68.4, -8.4], [-68.2, -4.6], [-71.9, -4.6]];     // the Lake St corner
  const bedS = [[-63.2, -6.25], [-46, -4.9], [-46.2, -3.6], [-50, -3.2], [-55, -3.9], [-60, -3.6], [-62.6, -4.7]];                                   // under the offices' windows
  const rounded = (pts, r) => pts.flatMap((p, i) => { const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], k = (q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * r / l, p[1] + (q[1] - p[1]) * r / l]; }, u = k(a), v = k(b); return Array.from({ length: 7 }, (_, j) => { const t = j / 6; return [0, 1].map((c) => (1 - t) ** 2 * u[c] + 2 * t * (1 - t) * p[c] + t * t * v[c]); }); });
  const isles = [rounded([[-53.4, 4.6], [-45.6, 4.4], [-46.2, 9.2], [-52.2, 8.4]], 1.3), rounded([[-52.9, 10.6], [-46, 10.8], [-47.6, 19], [-49.8, 19]], 1.0)];
  const court = [[-17.1, 21.4], [-7, 22.1], [-7, 26.4], [-17.1, 27.4]], courtBed = rounded([[-13.4, 22.2], [-8.4, 22.5], [-9.6, 25.2]], 0.8);
  const pits = [6, 13, 20.1, 27.6].flatMap((z) => [[-64.5, z], [-57, z + 0.1]]), pit = ([x, z]) => [[x - 0.65, z - 0.65], [x + 0.65, z - 0.65], [x + 0.65, z + 0.65], [x - 0.65, z + 0.65]];
  const plaza = [[-67.2, 2.4], [-44.2, 2.4], [-44.7, 31.4], [-67.7, 31.1]];
  const patio = [[-25.4, -25.3], [-14.2, -24.4], [-14.9, -15.4], [-25.9, -16.1]];
  poly("walk", site, WK, [bedK, bedN, bedS, plaza, court]);
  poly("paver", plaza, WK, [...isles, ...pits.map(pit)]); poly("paver", court, WK, [courtBed]);
  // the ground's outer edges that hub32-kedzie doesn't meet
  for (let i = 5; i < site.length; i++) { const f = face(...ring(site, i)); f.q("curb", 0, f.L, 0, WK); }
  for (const p of pits) poly("unit-dark", pit(p), WK - 0.03);
  const curbRing = (r, h) => { r.forEach((_, i) => { const f = face(...ring(r, i)); f.q("curb", 0, f.L, 0, h); }); const n = inset(r, 0.16); r.forEach((a, i) => { const j = (i + 1) % r.length, v = ([x, z]) => [x, h, z]; quad(P("curb"), v(a), v(r[j]), v(n[j]), v(n[i]), [0, 1, 0]); }); return n; };
  for (const r of [...isles, courtBed]) poly("mulch", curbRing(r, 0.42), 0.36);
  for (const r of [bedK, bedN, bedS]) poly("mulch", r, WK - 0.03);
  const strip = [[56.6, 20], [62, 20.4], [68.9, 23], [68.9, 30.6], [56.6, 30.2]]; poly("mulch", strip, 0.09);
  // the patio's wall on Lake St, tables and benches
  face([-25.9, -25.75], [-13.6, -24.75]).bx("precast", 0, 12.33, 0, 2.3, -0.2, 0);
  inst("patio-tables", "steel", part((T) => { box(T, -0.42, 0.42, 0.72, 0.76, -0.42, 0.42); box(T, -0.05, 0.05, 0, 0.72, -0.05, 0.05); for (const [x, z] of [[0.75, 0], [-0.75, 0], [0, 0.75], [0, -0.75]]) { box(T, x - 0.2, x + 0.2, 0.43, 0.47, z - 0.2, z + 0.2); box(T, x - 0.03, x + 0.03, 0, 0.43, z - 0.03, z + 0.03); } }), [[-23.6, -22.6], [-20.6, -19.6], [-23.8, -18.4], [-20.4, -22.9], [-17.4, -18]].map(([x, z], i) => [x, WK, z, i * 0.4]));
  // fence: bronze posts and rails with mesh, along Kedzie, round the plaza's corner and beside Maypole
  const fence = (pts) => { for (let i = 0; i + 1 < pts.length; i++) { const f = face(pts[i], pts[i + 1]), n = Math.max(1, Math.round(f.L / 2.4)); f.q("fence", 0, f.L, WK + 0.12, WK + 1.02); for (const y of [0.12, 1.02]) f.bx("bronze", 0, f.L, WK + y - 0.03, WK + y + 0.03, -0.03, 0.03); for (let k = 0; k <= n; k++) f.bx("bronze", Math.max(0, f.L * k / n - 0.05), Math.min(f.L, f.L * k / n + 0.05), 0.1, WK + 1.12, -0.06, 0.06); } };
  fence([[-70.6, -27.5], [-70.7, -14], [-70.4, -5]]); fence([[-70.3, 2.9], [-68.1, 3.6], [-68.2, 10], [-68.35, 20], [-68.4, 31.7], [-60, 31.9], [-46.4, 32.1]]);
  inst("bollards", "frame", part((T) => box(T, -0.09, 0.09, 0, 1.05, -0.09, 0.09)), [-65.5, -60, -54.5, -49].map((x) => [x, WK, 1.7]));
  inst("bike-racks", "steel", part((T) => { beam(T, [0, 0, -0.4], [0, 0.85, -0.4], 0.05); beam(T, [0, 0, 0.4], [0, 0.85, 0.4], 0.05); beam(T, [0, 0.85, -0.425], [0, 0.85, 0.425], 0.05); }), [0, 1, 2, 3].map((i) => [-44.3 + i * 1, WK, 33.2]));

  // ---------------------------------------------------------------- 7. Planting
  const leaves = (n, W, H, y, r0, seed, det = 1) => {           // a crown of overlapping leafy blobs, with smooth normals
    const T = { p: [], u: [], n: [] }, rr = rng(seed), g = new THREE.IcosahedronGeometry(1, det), pos = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < n; i++) {
      const h = (i + 0.5) / n * 2 - 1, a = i * 2.4, k = Math.sqrt(1 - h * h) * (0.55 + rr() * 0.35), ox = Math.cos(a) * k * W, oz = Math.sin(a) * k * W, oy = y + h * H, r = r0 * (0.8 + rr() * 0.45);
      for (let j = 0; j < pos.count; j++) {
        const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = r * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i));
        T.p.push(ox + v[0] * w, oy + v[1] * w * 0.88, oz + v[2] * w); T.u.push(uv.getX(j) * 3 * r0 + i * 0.37, uv.getY(j) * 2 * r0 + i * 0.21);
        const m = [v[0] + ox / W * 0.8, v[1] + 0.35 + h * 0.4, v[2] + oz / W * 0.8], l = Math.hypot(...m); T.n.push(m[0] / l, m[1] / l, m[2] / l);
      }
    }
    return T;
  };
  const trunk = part((T) => { beam(T, [0, 0, 0], [0.03, 2.4, 0.02], 0.13); for (const [x, z] of [[0.5, 0.2], [-0.45, 0.35], [0.05, -0.55]]) beam(T, [0.03, 1.9, 0.02], [x, 3.4, z], 0.06); });
  const rr = rng(21), young = [...pits, [-49.8, 6.6], [-49, 13.4]].map(([x, z], i) => [x, WK - 0.03, z, i * 2.1, 0.85 + rr() * 0.3]);
  const grown = [[-66.6, -26], [-69.9, -20.2], [-68.6, -8.9], [-49, 33], [-17.2, -22.3], [66.2, 27.5]].map(([x, z], i) => [x, WK - 0.03, z, i * 1.7, 1 + rr() * 0.2]);
  inst("tree-trunks", "bark", trunk, [...young, ...grown]);
  inst("young-crowns", "leafB", leaves(11, 0.75, 1.45, 3.45, 0.58, 5), young);          // slender, 4 to 5.5 m
  inst("grown-crowns", "leaf", leaves(13, 1.7, 1.5, 3.9, 1.05, 8), grown);
  const shrubs = [], inRing = ([x, z], r) => r.reduce((s, [a, b], i) => { const [c, d] = r[(i + 1) % r.length]; return (b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a ? !s : s; }, false);
  const plant = (r, step, y, k0) => { const q = inset(r, 0.45), xs = q.map((p) => p[0]), zs = q.map((p) => p[1]); for (let x = Math.min(...xs); x < Math.max(...xs); x += step) for (let z = Math.min(...zs); z < Math.max(...zs); z += step) { const p = [x + rr() * step * 0.7, z + rr() * step * 0.7]; if (inRing(p, q)) shrubs.push([p[0], y, p[1], rr() * 6, k0 * (0.7 + rr() * 0.6)]); } };
  plant(bedK, 1.3, WK, 0.62); plant(bedN, 1.5, WK, 0.62); plant(bedS, 1.1, WK, 0.6); for (const r of [...isles, courtBed]) plant(r, 1.35, 0.36, 0.45); plant(strip, 1.7, 0.09, 0.8);
  const shrub = leaves(3, 0.5, 0.22, 0.5, 0.55, 3, 0);
  inst("shrubs", "leaf", shrub, shrubs.filter((_, i) => i % 3)); inst("shrubs-b", "leafB", shrub, shrubs.filter((_, i) => i % 3 === 0));

  // ---------------------------------------------------------------- merge: one mesh per material
  for (const [name, T] of Object.entries(B)) {
    const mesh = new THREE.Mesh(geoOf(T), M[name]);
    mesh.name = "the-hatchery-" + name;
    group.add(mesh);
    tris += T.p.length / 9;
  }
  const used = new Set();
  group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, groundNAVD88: 182.88 };
  return group;
}
