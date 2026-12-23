/*
 * R+D659, 659 W. Randolph St, West Loop, Chicago: a 17-story condominium building of 2009 by Brininstool + Lynch at the south-west
 * corner of Randolph and Desplaines Sts, for Chicago Cityscape's Real-Time Development Map. This building and its own sidewalks only.
 *
 * City permit 100200024 (September 14, 2007): "17-story residential building with two levels of parking above garage". Drawn as it
 * stands: a three-story podium and 14 floors of homes in two slabs, one along Randolph St and one along the Kennedy Expressway.
 *
 * Local metres: x east, y up, z south; y = 0 is grade at 180.8 m (NAVD88). The building is drawn in feet in its own frame: u east from
 * its west face, v south from its north face, h up; the frame is turned 0.44 degree, parallel to Randolph St.
 *
 *   MEASURED (2022 LiDAR, 1 ft grid, and the County's 2025 aerial, which agree to about 1 ft)
 *   - Outline 198 by 151 ft, the slabs' widths, courtyard, pool deck, penthouse, roof garden.
 *   - Heights: pool deck 41.5 ft, main roof 181 ft, west slab's top 191 ft (58.2 m), stair pavilion 51.5 ft.
 *   SCALED from photos squared up on those sizes: 14 floors 9.75 ft apart, windows, spandrels, recesses, frame, balconies, podium bands.
 *   FROM PHOTOS: colors, and all four sides (the west side's foot and the south side's doors only from far away).
 *   ASSUMED: shades behind the glass, the entry's doors, the courtyard's furniture and plants, small roof vents, lamp posts' exact places.
 *   The car dealer's signs seen in 2013 are left out.
 *
 * Sources and notes: model-library/rd659-w-randolph/rd659-w-randolph.md
 *   One mesh per material, InstancedMesh for repeated parts, canvas textures up to 1024 px. Window bars and panel joints are painted, so
 *   they blur with distance instead of shimmering.
 *
 *   import { buildRd659WRandolph, rd659WRandolphSite } from "./rd659-w-randolph.js";
 *   scene.add(buildRd659WRandolph({ THREE, origin: city.origin }));
 */

const FT = 0.3048;
const TURN = 0.44 * Math.PI / 180, W = 198, D = 151;                        // the frame's turn; the building's size
export const RD659_W_RANDOLPH_CENTRE = [-87.6447042, 41.8840085];           // the middle of the building
export const RD659_W_RANDOLPH_BBOX = [-87.64508, 41.88376, -87.64424, 41.88429];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// Building feet (u, v) to metres from the centre
const CT = Math.cos(TURN), ST = Math.sin(TURN);
const O = [-(W / 2 * CT + D / 2 * ST) * FT, -(-W / 2 * ST + D / 2 * CT) * FT];
const toXZ = ([u, v]) => [O[0] + (u * CT + v * ST) * FT, O[1] + (-u * ST + v * CT) * FT];
const LOT = [[0, 0], [W, 0], [W, D], [0, D]];

// The building's outline, as closed rings of local metres [x, z, ...] from `origin`: clears the city's buildings, and the map's `replaces`
export function rd659WRandolphSite(origin = RD659_W_RANDOLPH_CENTRE) {
  const cx = (RD659_W_RANDOLPH_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - RD659_W_RANDOLPH_CENTRE[1]) * KY;
  return [[...LOT, LOT[0]].flatMap((p) => { const [x, z] = toXZ(p); return [x + cx, z + cz]; })];
}
export const rd659WRandolphBuildingFootprints = rd659WRandolphSite;         // the name the Development Map's list uses

// ---- heights, feet above grade
const N = 14, PITCH = 9.75, F = (i) => 42.9 + PITCH * i;                     // floors of homes: 0 is the 4th floor, 13 the 17th
const CTOP = 40.5, DECK = 41.5, ROOF = 181, PAR = 183.5, TOP = 191.3;                    // the podium walls' top, pool deck, main roof and its parapet, the west slab's frame
const SILL = 1.9, HEAD = 7.75, LAST = 180.2;                                // ribbon windows' sill and head above a floor; the top floor's head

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

export function buildRd659WRandolph({ THREE, origin = RD659_W_RANDOLPH_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "rd659-w-randolph";
  group.position.set((RD659_W_RANDOLPH_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - RD659_W_RANDOLPH_CENTRE[1]) * KY);
  const body = new THREE.Group();
  body.name = "rd659-w-randolph-body"; body.position.set(O[0], 0, O[1]); body.rotation.y = TURN;
  group.add(body);

  // ---------------------------------------------------------------- looks
  const hasDom = typeof document !== "undefined";
  const shade = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  // A canvas texture; w and h are the feet it covers, y0 the height its bottom edge starts from
  const canvasTex = (cw, ch, draw, w = 1, h = 1, y0 = 0) => {
    if (!hasDom) return null;
    const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch; draw(cv.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.offset.set(0, -(y0 / h) % 1); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  /*
   * The windows: 16 panes a row. The upper row is for the tall panes (floor to ceiling), the lower for the ribbon windows and
   * the top floor. Panes 0-4 dark rooms, 5-10 pale shades or curtains, 11-13 sky, 14 half shade, 15 the opaque pale panel.
   */
  const bar = "#d3d7d7";
  const glassTex = canvasTex(1024, 512, (g) => {
    const r = rng(659);
    for (let row = 0; row < 2; row++) for (let i = 0; i < 16; i++) {
      const x = i * 64, y = row * 256, k = 0.9 + r() * 0.2, v = g.createLinearGradient(0, y, 0, y + 256);
      const [a, b] = i < 5 ? [0x65757a, 0x445358] : i < 11 ? [0xb4cec6, 0x90ada5] : i < 14 ? [0x98adb4, 0x748b93] : i === 14 ? [0x71858a, 0x46565b] : [0xc3d3d5, 0xaebfc3];
      v.addColorStop(0, shade(a, k)); v.addColorStop(1, shade(b, k)); g.fillStyle = v; g.fillRect(x, y, 64, 256);
      if (i > 4 && i < 11) for (let j = 0; j < 7; j++) { g.fillStyle = `rgba(${j % 2 ? "255,255,255" : "70,100,98"},${0.07 + r() * 0.1})`; g.fillRect(x + 4 + j * 8 + r() * 3, y, 3 + r() * 3, 256); }   // folds
      if (i === 14) { g.fillStyle = "rgba(205,217,214,.85)"; g.fillRect(x, y, 64, 95 + r() * 60); }
      if (i < 5) { g.fillStyle = "rgba(190,205,208,.13)"; g.beginPath(); g.moveTo(x + 10, y); g.lineTo(x + 44, y); g.lineTo(x + 12, y + 256); g.lineTo(x, y + 256); g.lineTo(x, y + 90); g.fill(); }
      if (i === 1 || i === 8) { g.fillStyle = bar; g.fillRect(x, y + 172, 64, 8); }                                                          // a low opening sash
      g.fillStyle = bar; g.fillRect(x, y, 3.5, 256); g.fillRect(x + 60.5, y, 3.5, 256); g.fillRect(x, y, 64, 5); g.fillRect(x, y + 251, 64, 5);
    }
  });
  const shopTex = canvasTex(1024, 256, (g) => {                               // ground-floor glass: dark, a few lights far inside
    const r = rng(41);
    for (let i = 0; i < 8; i++) {
      const x = i * 128, v = g.createLinearGradient(0, 0, 0, 256);
      v.addColorStop(0, "#4b5a5e"); v.addColorStop(0.5, "#37444a"); v.addColorStop(1, "#2a3337"); g.fillStyle = v; g.fillRect(x, 0, 128, 256);
      for (let j = 0; j < 3; j++) { g.fillStyle = `rgba(255,232,190,${0.25 + r() * 0.3})`; g.fillRect(x + 12 + r() * 90, 20 + r() * 50, 16, 4); }
      g.fillStyle = "rgba(190,206,212,.16)"; g.beginPath(); g.moveTo(x + 20, 0); g.lineTo(x + 80, 0); g.lineTo(x + 30, 256); g.lineTo(x, 256); g.lineTo(x, 60); g.fill();
      g.fillStyle = "#aeb4b6"; g.fillRect(x, 0, 4, 256); g.fillRect(x + 124, 0, 4, 256); g.fillRect(x, 0, 128, 5); g.fillRect(x, 249, 128, 7);
    }
  });
  const stain = (g, r, n, w, h, k) => { for (let i = 0; i < n; i++) { const x = r() * w, y = r() * h, l = 30 + r() * 120, v = g.createLinearGradient(0, y, 0, y + l); v.addColorStop(0, `rgba(95,92,84,${k})`); v.addColorStop(1, "rgba(95,92,84,0)"); g.fillStyle = v; g.fillRect(x, y, 2 + r() * 7, l); } };
  // Precast: joints 24.75 ft apart, courses 9 ft; light streaks below the joints
  const castTex = (hex, seed, joints, w, h) => canvasTex(1024, 512, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 2600; i++) { g.fillStyle = shade(hex, 0.95 + r() * 0.08); g.fillRect(r() * 1024, r() * 512, 4, 4); }
    stain(g, r, joints ? 40 : 70, 1024, 512, 0.07);
    g.fillStyle = shade(hex, 0.7); for (let i = 0; i < 2; i++) { g.fillRect(i * 512, 0, 3, 512); if (joints) g.fillRect(0, i * 256, 1024, 3); }
  }, w, h);
  // Ribbed aluminum panels on the podium: 8 courses, each with its own joints
  const PC = 19.8 / 8;
  const panelTex = canvasTex(1024, 1024, (g) => {
    const r = rng(17);
    for (let j = 0; j < 8; j++) {
      for (let x = -r() * 340; x < 1024; x += 341) { g.fillStyle = shade(0xc4cad0, 0.96 + r() * 0.07); g.fillRect(x, j * 128, 341, 128); g.fillStyle = shade(0xc4cad0, 0.66); g.fillRect(x, j * 128, 2, 128); }
      for (let y = 8; y < 126; y += 10) { g.fillStyle = "rgba(255,255,255,.12)"; g.fillRect(0, j * 128 + y, 1024, 4); g.fillStyle = "rgba(60,70,84,.09)"; g.fillRect(0, j * 128 + y + 4, 1024, 3); }
      g.fillStyle = shade(0xc4cad0, 0.52); g.fillRect(0, j * 128, 1024, 6);
    }
  }, 66, PC * 8, 20.7);
  const louverTex = (a, b) => canvasTex(32, 128, (g) => { for (let j = 0; j < 8; j++) { g.fillStyle = a; g.fillRect(0, j * 16, 32, 8); g.fillStyle = b; g.fillRect(0, j * 16 + 8, 32, 8); } }, 1, 4);
  const speckle = (hex, seed, joint, w) => canvasTex(256, 256, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 1); g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 700; i++) { g.fillStyle = shade(hex, 0.88 + r() * 0.22); g.fillRect(r() * 256, r() * 256, 3, 3); }
    if (joint) { g.fillStyle = shade(hex, 0.76); g.fillRect(0, 0, 256, 3); g.fillRect(0, 0, 3, 256); }
  }, w, w);
  const frostTex = canvasTex(256, 64, (g) => { const r = rng(5); for (let i = 0; i < 4; i++) { g.fillStyle = shade(0xb4c9c9, 0.94 + r() * 0.1); g.fillRect(i * 64, 0, 64, 64); g.fillStyle = "#7f9192"; g.fillRect(i * 64, 0, 2, 64); } g.fillStyle = "#93a4a5"; g.fillRect(0, 60, 256, 4); }, 14, 3.6);
  const barsTex = canvasTex(256, 64, (g) => { g.clearRect(0, 0, 256, 64); g.fillStyle = "rgba(170,186,188,.35)"; g.fillRect(0, 0, 256, 64); g.fillStyle = "#c4c9c9"; for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 5, 64); }, 14, 3.6);
  const leafTex = (hex, seed) => canvasTex(128, 128, (g) => {
    const r = rng(seed); g.fillStyle = shade(hex, 0.7); g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 560; i++) { g.fillStyle = shade(hex, 0.62 + r() * 0.75); g.beginPath(); g.ellipse(r() * 128, r() * 128, 3 + r() * 3, 1.8 + r() * 1.6, r() * 3.1, 0, 7); g.fill(); }
  });
  const sedumTex = (path) => canvasTex(512, 512, (g) => {                     // the roof garden's trays, or the courtyard's lawn
    const r = rng(path ? 71 : 70), cs = path ? ["#6f9540", "#7ba04a", "#86a853"] : ["#7d7a4c", "#8c8757", "#6f7443", "#9a9266"]; g.fillStyle = cs[0]; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 3800; i++) { g.fillStyle = cs[Math.floor(r() * cs.length)]; g.globalAlpha = 0.6; g.fillRect(r() * 512, r() * 512, 5, 5); } g.globalAlpha = 1;
    if (!path) { g.fillStyle = "rgba(70,66,48,.35)"; for (let i = 0; i < 8; i++) { g.fillRect(i * 64, 0, 2, 512); g.fillRect(0, i * 64, 512, 2); } }
  }, 16, 16);

  const patchTex = canvasTex(512, 512, (g) => {                               // the lawn's giraffe pattern: rounded green patches, tan joints
    const r = rng(12); g.fillStyle = "#b9a985"; g.fillRect(0, 0, 512, 512);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) for (const dx of [0, -512]) {
      const q = rng(j * 8 + i + 3), x = i * 64 + (j % 2) * 32 + 32 + dx, y = j * 64 + 32; g.fillStyle = shade(0x78a045, 0.86 + q() * 0.26); g.beginPath();
      for (let k = 0; k < 7; k++) { const a = k * 0.898, d = 25 + q() * 9; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.fill();
    }
    for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(60,90,30,${r() * 0.2})`; g.fillRect(r() * 512, r() * 512, 4, 4); }
  }, 26, 26);

  const M = {};                                                               // matte everywhere (roughness >= 0.5, metalness <= 0.2), for the Development Map
  const mat = (name, color, map, extra = {}) => (M[name] = new THREE.MeshStandardMaterial({ name, color: map ? 0xffffff : color, roughness: 0.85, metalness: 0, ...(map ? { map } : {}), ...extra }));
  const metal = { roughness: 0.6, metalness: 0.15 }, thin = { transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.6 };
  const glow = (t, k) => (t ? { emissive: 0xffffff, emissiveMap: t, emissiveIntensity: k } : {});
  mat("glass", 0x8fa5a6, glassTex, { roughness: 0.5, metalness: 0.05, ...glow(glassTex, 0.16) });
  mat("glass-west", 0x8398ab, glassTex, { color: 0xcfdcf2, roughness: 0.5, metalness: 0.05, ...glow(glassTex, 0.1) });
  mat("shop", 0x3d4a4f, shopTex, { roughness: 0.5, metalness: 0.05, ...glow(shopTex, 0.25) });
  mat("precast", 0xdadad6, castTex(0xdadad6, 6, false, 32, 12)); mat("wall", 0xe6e6e2, castTex(0xe6e6e2, 7, true, 49.5, 18));
  mat("panel", 0xc4cad0, panelTex, metal); mat("band", 0xc9cdca, castTex(0xc9cdca, 8, false, 44, 12), metal); mat("spandrel", 0x85898b, null, metal);
  mat("frame", 0xd3d7d7, null, metal); mat("maroon", 0x6b2a2b); mat("louver", 0x6b645c, louverTex("#7b736a", "#38342f"), metal); mat("dark", 0x3c4144, null, metal);
  mat("louver-gray", 0x85898b, louverTex("#8d9294", "#54595c"), metal);
  mat("frost", 0xb4c9c9, frostTex, { side: THREE.DoubleSide, roughness: 0.55, ...glow(frostTex, 0.1) }); mat("rail", 0xb9c6c7, barsTex, { ...thin, ...(hasDom ? {} : { opacity: 0.4 }) });
  mat("roof", 0xe6e5e0, speckle(0xe6e5e0, 4, false, 10)); mat("gravel", 0xb3aca0, speckle(0xb3aca0, 12, false, 5)); mat("paver", 0xc9c6bf, speckle(0xc9c6bf, 9, true, 2)); mat("deck", 0x85888a, speckle(0x85888a, 10, true, 2));
  mat("sedum", 0x7d7a4c, sedumTex(false)); mat("lawn", 0x6f9540, sedumTex(true)); mat("patch", 0x78a045, patchTex); mat("water", 0x3f8f9c, null, { roughness: 0.5, emissive: 0x2a6f7a, emissiveIntensity: 0.3 }); mat("wood", 0x7d6a58);
  mat("walk", 0xc6c2b8, speckle(0xc6c2b8, 7, true, 5)); mat("curb", 0xaaa69c); mat("soil", 0x5c4e40); mat("unit", 0xb4b8b8, null, metal); mat("lamp", 0x232527, null, metal);
  mat("light", 0xfff2d8, null, { emissive: 0xffe6b8, emissiveIntensity: 0.6 }); mat("bark", 0x5d4c3c); mat("cushion", 0xdedad2);
  mat("leaf", 0x5f8a3c, leafTex(0x5f8a3c, 31), { roughness: 1 }); mat("hedge", 0x4e7135, leafTex(0x4e7135, 32), { roughness: 1 });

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
    im.name = "rd659-w-randolph-" + name; body.add(im); tris += T.p.length / 9 * places.length;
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

  // ---------------------------------------------------------------- facade parts
  const gr = rng(101), pick = (a) => a[Math.floor(gr() * a.length)];
  const DARK = [0, 1, 2, 3, 4, 14], PALE = [5, 6, 7, 8, 9, 10], SKY = [11, 12, 13];
  /*
   * A run of glass n panes wide. Homes read as groups: every 3 to 5 panes the look changes (dark room, shades drawn, sky).
   * `tall` picks the floor-to-ceiling row; `code` marks the opaque panels ("p") of the Randolph St windows.
   */
  const panes = (f, s0, s1, y0, y1, n, { o = -0.35, tall = false, m = "glass", code = "", dark = false } = {}) => {
    const w = (s1 - s0) / n; let left = 0, set = DARK;
    for (let i = 0; i < n; i++) {
      if (!left--) { left = 1 + Math.floor(gr() * 4); set = dark ? DARK : pick(f === No ? [DARK, DARK, DARK, PALE, PALE, SKY] : [DARK, DARK, PALE, PALE, PALE, SKY]); }
      const c = code[i] === "p" ? 15 : gr() < 0.85 ? pick(set) : pick(DARK), u0 = c / 16 + 0.0004, u1 = (c + 1) / 16 - 0.0004, v0 = tall ? 0.501 : 0.001, v1 = tall ? 0.999 : 0.499;
      f.flat(G(m), s0 + i * w, s0 + (i + 1) * w, y0, y1, o, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
    }
  };
  const shop = (f, a, b, y0, y1, n, o = 0) => { const w = (b - a) / n; for (let i = 0; i < n; i++) { const c = Math.floor(gr() * 8), u0 = c / 8 + 0.001, u1 = (c + 1) / 8 - 0.001; f.flat(G("shop"), a + i * w, a + (i + 1) * w, y0, y1, o, [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]); } };
  // Ribbon windows between precast bands, all 14 floors; the bands stand 0.35 ft proud, a thin sill below each window
  const ribbon = (f, s0, s1, n, opt = {}) => {
    for (let i = 0; i < N; i++) {
      const lo = F(i) + SILL, hi = i === N - 1 ? LAST : F(i) + HEAD;
      panes(f, s0, s1, lo, hi, n, opt);
      f.bar(G("precast"), s0, s1, i ? F(i - 1) + HEAD : 40.5, lo, -0.35, 0); f.bar(G("frame"), s0, s1, lo - 0.12, lo + 0.1, -0.3, 0.12);
      if (i === N - 1) f.bar(G("frame"), s0, s1, F(i) + HEAD + 0.1, F(i) + HEAD + 0.32, -0.36, -0.22);                                       // the top floor's transom
    }
  };
  // Floor-to-ceiling glass between thin slab edges, floors a to b
  const sheer = (f, s0, s1, n, { a = 0, b = N - 1, o = 0, m = "glass", top = LAST } = {}) => {
    for (let i = a; i <= b; i++) {
      panes(f, s0, s1, F(i) + 0.3, i === N - 1 ? top : F(i + 1) - 0.85, n, { o: o - 0.3, tall: true, m });
      f.bar(G("precast"), s0, s1, i ? F(i) - 0.85 : CTOP, F(i) + 0.3, o - 0.3, o + 0.12);
      if (i === N - 1) f.bar(G("frame"), s0, s1, F(i) + 8.4, F(i) + 8.62, o - 0.3, o - 0.15);
    }
  };
  const rail = (m, pts, y, h = 3.6) => pts.slice(1).forEach((b, i) => { const f = frame(pts[i], b); f.flat(G(m), 0, f.L, y, y + h); f.bar(G("frame"), 0, f.L, y + h, y + h + 0.18, -0.1, 0.1); });
  // A stack of balconies set into the wall: the back glazing, side walls, floors and rails
  const recess = (f, s0, s1, deep, n, { railing = "rail", sides = "precast", a = 0, post = 0, top = ROOF } = {}) => {
    const T = G(sides);
    quad(T, f.at(s0, CTOP, -deep), f.at(s0, CTOP, 0), f.at(s0, top, 0), f.at(s0, top, -deep), f.t); quad(T, f.at(s1, CTOP, -deep), f.at(s1, CTOP, 0), f.at(s1, top, 0), f.at(s1, top, -deep), f.m);
    quad(T, f.at(s0, top, -deep), f.at(s1, top, -deep), f.at(s1, top, 0), f.at(s0, top, 0), [0, -1, 0]);
    for (let i = a; i < N; i++) {
      panes(f, s0, s1, F(i), i === N - 1 ? top : F(i + 1) - 0.85, n, { o: -deep, tall: true, dark: true });
      f.bar(G("precast"), s0, s1, i ? F(i) - 0.85 : CTOP, F(i), -deep, 0.05);
      f.flat(G(railing), s0, s1, F(i) + 0.02, F(i) + 3.6, 0.0); f.bar(G("frame"), s0, s1, F(i) + 3.6, F(i) + 3.8, -0.15, 0.08);
      if (post) f.bar(G("precast"), post - 0.75, post + 0.75, F(i), i === N - 1 ? top : F(i + 1) - 0.85, -2, -0.4);
    }
  };
  const coping = (f, s0, s1, y, h = 3.3) => f.bar(G("precast"), s0, s1, y - h, y, -1, 0.1);

  // ---------------------------------------------------------------- the slab along Randolph St
  const WS = 38, SD = 68, No = frame([W, 0], [0, 0]), Ea = frame([W, D], [W, 0]), We = frame([0, 0], [0, D]), So = frame([0, D], [W, D]);
  ribbon(No, 0, 59.2, 18, { code: "gggggggpgggggggggp" }); recess(No, 59.2, 85.5, 6, 8, { railing: "frost", post: 71.5, top: ROOF - 0.8 }); ribbon(No, 85.5, 145, 18, { code: "pggggpggggpgggpggg" });
  sheer(No, 145, 152, 2); coping(No, 0, 152, PAR);
  // its west end: a stack of balconies each side of the tall white fin, then the corner's glass bay
  recess(No, 152, 160.8, 6, 3, { top: ROOF }); coping(No, 152, 160.8, PAR, 2.5);
  box(G("precast"), 34.8, 37.2, 0, TOP, 0, 11, "y"); recess(No, 163.2, 175.8, 6, 4, { top: ROOF - 0.6 });
  sheer(No, 175.8, W, 7);
  // east end: ribbons, a dark slot with balconies, a glass bay standing 1.5 ft out from floor 4 up
  ribbon(Ea, D - 21, D, 6); recess(Ea, D - 28, D - 21, 4, 2); coping(Ea, D - 28, D, PAR);
  { const f = frame([W + 1.5, SD], [W + 1.5, 28]); sheer(f, 0, 40, 12); f.bar(G("precast"), 0, 40, F(0) - 2.7, CTOP, -1.5, 0.12); f.bar(G("precast"), 0, 40, LAST, PAR, -2.4, 0.1); quad(G("precast"), [W, F(0) - 2.7, 28], [W + 1.5, F(0) - 2.7, 28], [W + 1.5, PAR, 28], [W, PAR, 28], [0, 0, -1]); quad(G("precast"), [W, F(0) - 2.7, SD], [W + 1.5, F(0) - 2.7, SD], [W + 1.5, PAR, SD], [W, PAR, SD], [0, 0, 1]); }
  // south side: floor-to-ceiling glass and the staggered balconies of pale frosted glass
  const Ss = frame([0, SD], [W, SD]); sheer(Ss, 70.75, W, 40); coping(Ss, 70.75, W, PAR);
  const balcony = (a, b, v, y, dp, m) => { box(G("precast"), a, b, y - 0.8, y, v, v + dp, "z"); rail(m, [[a + 0.1, v], [a + 0.1, v + dp - 0.1], [b - 0.1, v + dp - 0.1], [b - 0.1, v]], y + 0.03); };
  for (let i = 1; i < N; i++) {
    const odd = i % 2; balcony(71.2, 82.5, SD, F(i), 5, "rail");
    for (const a of odd ? [115, 140.5] : [106, 131.8]) balcony(a, a + 15.6, SD, F(i), 5.6, "frost");
    if (i === N - 1) balcony(170, W, SD, F(i), 7, "frost"); else balcony(odd ? 169.8 : 183.8, odd ? 184 : W, SD, F(i), 5.6, "frost");
  }

  // ---------------------------------------------------------------- the slab along the expressway
  const wEnd = 139; ribbon(We, 0, wEnd, 43, { m: "glass-west" });
  We.bar(G("precast"), 0, wEnd, LAST, TOP, -1.2, 0);                          // the tall blank band round the penthouse
  const Sw = frame([0, wEnd], [WS, wEnd]);
  sheer(Sw, 0, 21.6, 7); recess(Sw, 21.6, 35.3, 6, 4, { top: ROOF - 0.6 });
  box(G("precast"), 35.3, WS, DECK, TOP, wEnd - 11, wEnd, "y"); quad(G("maroon"), [35.27, DECK, wEnd - 6], [35.27, DECK, wEnd - 0.03], [35.27, TOP - 1.6, wEnd - 0.03], [35.27, TOP - 1.6, wEnd - 6], [-1, 0, 0]);
  // the open frame over each end: a roof slab with a dark red underside, and the penthouse wall set back behind it
  for (const [v0, v1, f, k] of [[0, 11, No, 1], [wEnd - 11, wEnd, Sw, 0]]) {
    box(G("precast"), 0, WS, TOP - 1.6, TOP, v0, v1, ""); quad(G("maroon"), [1.2, TOP - 1.63, v0 + 0.1], [35.2, TOP - 1.63, v0 + 0.1], [35.2, TOP - 1.63, v1 - 0.1], [1.2, TOP - 1.63, v1 - 0.1], [0, -1, 0]);
    const at = k ? [W - 35, W - 1.2] : [1.2, 35.2]; plate("roof", rect(0.2, WS, v0 + 0.3, v1 - 0.3), ROOF); f.bar(G("precast"), k ? W - 34.8 : 0, k ? W : 35.3, ROOF - 0.8, ROOF + 0.4, -1, 0.1);
    f.flat(G("band"), at[0], at[1], ROOF, TOP - 1.6, -9); if (!k) f.flat(G("louver-gray"), 2, 18.5, ROOF + 0.5, TOP - 2, -8.9);
    quad(G("precast"), [1.18, ROOF, v0], [1.18, ROOF, v1], [1.18, TOP - 1.6, v1], [1.18, TOP - 1.6, v0], [1, 0, 0]);
  }
  // its east wall, where it rises over the lower roofs and at the courtyard
  quad(G("precast"), [WS, ROOF, 0], [WS, ROOF, wEnd], [WS, TOP, wEnd], [WS, TOP, 0], [1, 0, 0]); quad(G("precast"), [WS, DECK, 135], [WS, DECK, wEnd], [WS, ROOF, wEnd], [WS, ROOF, 135], [1, 0, 0]);
  // the glass wing beside it, and the link to the Randolph St slab
  const Sg = frame([WS, 135], [70.75, 135]), Eg = frame([70.75, 135], [70.75, 79]);
  sheer(Sg, 0, 32.75, 10); coping(Sg, 0, 32.75, PAR); sheer(Eg, 0, 56, 17); coping(Eg, 0, 56, PAR); quad(G("precast"), [WS, 160, 79], [70.75, 160, 79], [70.75, PAR, 79], [WS, PAR, 79], [0, 0, -1]);
  for (let i = 1; i < N; i++) { const y = F(i); box(G("precast"), 70.75, 76.4, y - 0.8, y, 120, 134, "x"); rail("rail", [[70.8, 133.9], [76.3, 133.9], [76.3, 120.1], [70.8, 120.1]], y + 0.03); }
  sheer(frame([70.75, 79], [60, 79]), 0, 10.75, 3, { b: 12 }); sheer(Ss, 60, 70.75, 3, { b: 12 });
  const El = frame([60, 79], [60, SD]); sheer(El, 0, 11, 3, { b: 12 }); El.bar(G("precast"), 0, 11, F(13) - 0.85, F(13) + 2, -1, 0.1); plate("roof", rect(WS, 59, SD, 79), F(13));
  quad(G("precast"), [WS, F(13), SD], [70.75, F(13), SD], [70.75, PAR, SD], [WS, PAR, SD], [0, 0, 1]);

  // ---------------------------------------------------------------- roofs
  const lip = (ring, y0, y1) => ringWall("precast", ring, y0, y1, -1);        // a parapet's inner faces
  plate("roof", rect(WS, W, 0, SD), ROOF); lip(rect(WS, W + 0.4, 1, SD - 1), ROOF, PAR); plate("roof", rect(WS, 70.75, 79, 135), ROOF); lip(rect(WS, 69.75, 80, 134), ROOF, PAR);
  box(G("precast"), W - 1, W + 1.4, PAR - 0.4, PAR, 28, SD, "y");
  plate("gravel", rect(58.5, 175, 22, 45.5), ROOF + 0.35, { t: 0.35, edge: "frame" }); plate("sedum", rect(60, 173.5, 23.5, 44), ROOF + 0.75, { t: 0.4, edge: "dark" });
  // the penthouse: an open well for the chillers, solid roof round it
  const well = [[1.2, 11], [36.8, 11], [36.8, 51.5], [22.5, 51.5], [22.5, 88], [1.2, 88]];
  plate("roof", [[0, 11], [WS, 11], [WS, 128], [0, 128]], TOP - 0.9, { holes: [[...well].reverse()] }); ringWall("precast", well, ROOF, TOP - 0.9, -1); plate("gravel", well, ROOF + 0.1);
  { const T = G("precast"); box(T, 0, 1.2, TOP - 1, TOP, 11, 128, "yzZ"); box(T, 36.8, WS, TOP - 1, TOP, 11, 128, "yzZ"); }
  const fan = part((T) => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = a + Math.PI / 6; quad(T, [0, 0, 0], [Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35], [Math.cos(b) * 1.35, 0, Math.sin(b) * 1.35], [0, 0, 0], [0, 1, 0]); } });
  const fans = [];
  for (const v of [27.5, 59.5]) { box(G("unit"), 9, 16.5, ROOF + 1, ROOF + 8.6, v, v + 23, "y"); box(G("louver-gray"), 8.95, 16.55, ROOF + 1.6, ROOF + 6.4, v - 0.05, v + 23.05, "yY"); for (let i = 0; i < 4; i++) for (const u of [11, 14.6]) fans.push([u, ROOF + 8.66, v + 3 + i * 5.7]); }
  inst("fans", "dark", fan, fans);
  box(G("unit"), 22, 32.5, ROOF + 0.6, ROOF + 7.5, 13.5, 31, "y"); box(G("frame"), 24, 30.5, ROOF + 7.5, ROOF + 8.3, 16, 28, "y"); box(G("unit"), 25, 31, ROOF + 0.4, ROOF + 5, 36, 46, "y");
  for (const [u, v0, v1] of [[3.2, 16, 85], [5, 16, 85], [6.6, 24, 85]]) beam(G("frame"), [u, ROOF + 3, v0], [u, ROOF + 3, v1], 0.7);
  const vents = [[9, 107], [28, 104], [28, 110], [9, 115], [18, 110], [51, 100], [51, 116], [49, 128]].map(([u, v]) => [u, u < WS ? TOP - 0.9 : ROOF, v]).concat([[43, 27], [48, 55], [52, 62], [92, 10], [118, 61], [140, 9], [146, 12], [107, 54], [182, 60], [184, 9], [178, 17], [70, 58], [178, 36]].map(([u, v]) => [u, ROOF, v]));
  inst("vents", "unit", part((T) => { box(T, -0.45, 0.45, 0, 2.1, -0.45, 0.45, "y"); box(T, -0.8, 0.8, 2.1, 2.5, -0.8, 0.8); }), vents);
  for (const [a, b, c, d, h] of [[106, 109.5, 59.5, 63, 3], [111, 114.5, 59.5, 63, 3], [184.5, 187.5, 3.5, 7.5, 2.6], [57, 61, 61, 65, 3.4], [190, 194, 61.5, 65, 2.4]]) box(G("unit"), a, b, ROOF, ROOF + h, c, d, "y");
  inst("davits", "frame", part((T) => { beam(T, [0, 0, 0], [0, 3.4, 0], 0.3); beam(T, [0, 3.4, 0], [0, 4.2, -1.4], 0.3); }), [[186, ROOF, 1.6], [170, ROOF, 1.6], [138, ROOF, 1.6], [104, ROOF, 1.6], [66, ROOF, 1.6], [120, ROOF, 66.4, Math.PI], [152, ROOF, 66.4, Math.PI], [180, ROOF, 66.4, Math.PI], [96, ROOF, 66.4, Math.PI]]);

  // ---------------------------------------------------------------- the podium
  const G1 = 10.8, G2 = 14.9, G3 = 20.7, Np = frame([W - 1, 1], [0, 1]), lob = W - 1 - 47;
  // Randolph St, bottom up: shop glass, a gray band with mullions, a plain band, eight courses of ribbed aluminum under the overhang
  shop(Np, 0, lob, 0.5, G1, 42); Np.bar(G("dark"), 0, lob, 0, 0.5, -0.1, 0.15); Np.flat(G("spandrel"), 0, lob, G1, G2, 0); Np.bar(G("frame"), 0, lob, G1 - 0.12, G1 + 0.12, 0, 0.15); Np.bar(G("frame"), 0, lob, G2 - 0.1, G2 + 0.1, 0, 0.15);
  for (let i = 0; i <= 42; i++) Np.bar(G("frame"), i * lob / 42 - 0.09, i * lob / 42 + 0.09, 0.5, G2, 0, 0.18);
  Np.flat(G("band"), 0, lob, G2, G3, 0.05); Np.flat(G("panel"), 0, lob, G3, CTOP, 0.1); Np.bar(G("dark"), 0.1, lob, G3 - 0.08, G3 + 0.05, 0.02, 0.16);
  quad(G("precast"), [0, CTOP, 0], [W, CTOP, 0], [W, CTOP, 1.2], [0, CTOP, 1.2], [0, -1, 0]);
  box(G("band"), W - 1.02, W - 0.86, G2, CTOP - 0.02, 0.86, 1.02, "y"); box(G("frame"), W - 1.02, W - 0.8, 0.5, G2, 0.8, 1.02, "y");
  // the entry at the west corner: a tall glass lobby below the frame, dark louvers over the balconies' stack
  Np.flat(G("louver"), lob, lob + 9.8, 24, CTOP, 0); shop(Np, lob, lob + 9.8, 0.4, 24, 3); 
  shop(Np, lob + 12.2, W - 2, 0.4, 13, 11); shop(Np, lob + 12.2, W - 2, 13.4, 26, 11); shop(Np, lob + 12.2, W - 2, 26.4, CTOP, 11);
  for (const y of [0, 13, 26]) Np.bar(G("frame"), lob + 12.2, W - 2, y, y + 0.4, -0.02, 0.2); for (let i = 0; i <= 11; i++) Np.bar(G("frame"), lob + 12.2 + i * 3.07 - 0.1, lob + 12.2 + i * 3.07 + 0.1, 0.4, CTOP, 0, 0.35);
  box(G("precast"), 6, 26, 9.6, 10.3, -4.5, 1); for (const a of [10, 16.2]) Np.bar(G("dark"), W - 1 - a - 6, W - 1 - a, 0.4, 8.4, 0.02, 0.3), shop(Np, W - 1 - a - 5.6, W - 1 - a - 0.4, 0.7, 8, 2, 0.34);
  box(G("wall"), 0, 1, 0, CTOP, 0, 1.3, "yYZx");
  // Desplaines St: the aluminum turns the corner, a tall louver, then precast; shops below
  const Ep = frame([W - 1, 28], [W - 1, 1]);
  Ep.flat(G("panel"), 6, 27, G3, CTOP, 0.1); Ep.flat(G("band"), 0, 27, G2, G3, 0.05); Ep.flat(G("louver"), 0, 6, G3, CTOP, 0.05); Ep.flat(G("spandrel"), 0, 27, G1, G2); shop(Ep, 0, 27, 0.5, G1, 10); Ep.bar(G("dark"), 0, 27, 0, 0.5, -0.1, 0.15);
  for (let i = 0; i <= 10; i++) Ep.bar(G("frame"), i * 2.7 - 0.09, i * 2.7 + 0.09, 0.5, G2, 0, 0.18); quad(G("precast"), [W - 1.1, CTOP, 0], [W, CTOP, 0], [W, CTOP, 28], [W - 1.1, CTOP, 28], [0, -1, 0]);
  const e = (v) => D - v, hole = [[78, 28, 74], [84, 80, 118]], eTop = 44;                                                                 // two shop windows, as [_, from v, to v]
  const face = (m, f, s0, s1, y0, y1, hs) => {                               // a wall with openings [s0, s1, y0, y1], 1 ft reveals
    let s = s0; for (const [a, b, c, d] of hs) { if (a > s) f.flat(G(m), s, a, y0, y1); if (d < y1) f.flat(G(m), a, b, d, y1); if (c > y0) f.flat(G(m), a, b, y0, c); s = b;
      quad(G(m), f.at(a, c, -1), f.at(a, c, 0), f.at(a, d, 0), f.at(a, d, -1), f.t); quad(G(m), f.at(b, c, -1), f.at(b, c, 0), f.at(b, d, 0), f.at(b, d, -1), f.m); quad(G(m), f.at(a, d, -1), f.at(b, d, -1), f.at(b, d, 0), f.at(a, d, 0), [0, -1, 0]); }
    if (s < s1) f.flat(G(m), s, s1, y0, y1);
  };
  const eh = hole.map(([, a, b]) => [e(b), e(a) - 2, 0, 14]).sort((p, q) => p[0] - q[0]);
  face("wall", Ea, 0, e(SD), 0, eTop, eh.filter((h) => h[1] < e(SD))); face("wall", Ea, e(SD), e(28), 0, DECK - 1, eh.filter((h) => h[1] >= e(SD)).map((h) => [Math.max(h[0], e(SD)), h[1], 0, 14]));
  for (const [a, b] of eh.map((h) => [Math.max(h[0], h[1] >= e(SD) ? e(SD) : 0), h[1]])) { const n = Math.round((b - a) / 3); shop(Ea, a, b, 0.4, 10, n, -1); Ea.flat(G("spandrel"), a, b, 10, 14, -1); for (let i = 0; i <= n; i++) Ea.bar(G("frame"), a + i * (b - a) / n - 0.09, a + i * (b - a) / n + 0.09, 0, 14, -1, -0.75); }
  quad(G("wall"), [W - 1, 0, 28], [W, 0, 28], [W, CTOP, 28], [W - 1, CTOP, 28], [0, 0, -1]);
  Ea.bar(G("unit"), 8, 11.4, 0, 7.4, -0.1, 0.08); Ea.bar(G("unit"), 14, 21, 0, 8, -0.1, 0.08);
  // The big blank wall to the south: garage doors and service doors at its foot
  const sh = [[29, 38, 0, 12], [49, 59.5, 0, 12], [61, 71.5, 0, 12]]; face("wall", So, 0, W, 0, eTop, sh);
  for (const [a, b, , d] of sh) { So.flat(G("louver-gray"), a, b, 0, d, -1); }
  So.bar(G("spandrel"), 4, 27, 0, 8.6, -0.05, 0.06); for (const s of [84, 120, 168]) So.bar(G("unit"), s, s + 3.6, 0, 7.2, -0.1, 0.1);
  for (const s of [60.25, 48, 39.5]) So.bar(G("dark"), s - 0.3, s + 0.3, 0, 3.4, 0.5, 1.1);
  // The west foot: a tall band of glass in front of the garage, blank wall below and at the south end
  const g0 = 26.5, g1 = 36.7; We.flat(G("wall"), 0, D, 0, g0); We.flat(G("wall"), wEnd, D, g0, eTop); panes(We, 0, wEnd, g0, g1, 43, { tall: true, m: "glass-west", o: -0.3 }); We.bar(G("precast"), 0, wEnd, g1, 40.5, -0.35, 0); We.bar(G("precast"), 0, wEnd, g0 - 0.5, g0 + 0.1, -0.35, 0.1);
  for (const s of [22, 60, 104]) We.bar(G("unit"), s, s + 3.6, 0, 7.2, -0.1, 0.08); We.bar(G("louver-gray"), 72, 84, 1, 9, -0.1, 0.06);

  // ---------------------------------------------------------------- the pool deck, 41.5 ft up
  plate("paver", rect(0, W, SD - 1, D), DECK); { const T = G("wall"); box(T, 0, W, eTop - 0.01, eTop + 0.2, D - 1, D + 0.05, "y"); box(T, W - 1, W + 0.05, eTop - 0.01, eTop + 0.2, SD, D - 1, "y"); box(T, 0, 1, eTop - 0.01, eTop + 0.2, wEnd, D - 1, "y"); }
  lip(rect(1, W - 1, SD, D - 1), DECK, eTop); 
  plate("lawn", [[86, 72.5], [97, 72.5], [97, 83], [154, 83], [154, 71], [167, 71], [167, 83], [W - 2.2, 83], [W - 2.2, 137], [177, 137], [177, 104], [86, 104]], DECK + 1.1, { t: 1.1, edge: "precast" });
  plate("deck", rect(87.5, 175.8, 107, 147.5), DECK + 0.25, { t: 0.25, edge: "curb" }); plate("precast", rect(96.5, 156.5, 116, 133.5), DECK + 0.4, { t: 0.15 }); plate("water", rect(97.7, 155.3, 117.2, 132.3), DECK + 0.46); plate("paver", rect(84, 108, 94, 103.5), DECK + 1.25, { t: 0.2, edge: "curb" });
  plate("patch", rect(131, W - 2.3, 83.1, 103.9), DECK + 1.16); plate("patch", rect(177.1, W - 2.3, 103.9, 136.9), DECK + 1.16);
  { // the glass stair pavilion in the south-east corner
    const f = [frame([172, 150], [W, 150]), frame([W, 150], [W, 138]), frame([W, 138], [172, 138]), frame([172, 138], [172, 150])];
    f.forEach((q, i) => { q.flat(G("spandrel"), 0, q.L, DECK, DECK + 3, 0.02); shop(q, 0, q.L, DECK + 3, 51.5, i % 2 ? 3 : 7, 0.02); }); box(G("precast"), 171.6, W + 0.2, 51.5, 52.6, 137.6, 150.4); }
  const lounge = part((T) => { box(T, -1, 1, 0.7, 1.05, -3, 1.4); quad(T, [-1, 1.05, 1.4], [1, 1.05, 1.4], [1, 2.6, 3], [-1, 2.6, 3], [0, 0.7, -0.7]); quad(T, [-1, 1.05, 1.4], [1, 1.05, 1.4], [1, 2.6, 3], [-1, 2.6, 3], [0, -0.7, 0.7]); });
  inst("loungers", "cushion", lounge, [...Array.from({ length: 11 }, (_, i) => [98 + i * 5.4, DECK + 0.25, 139]), ...Array.from({ length: 4 }, (_, i) => [166, DECK + 0.25, 112 + i * 5, -Math.PI / 2])]);
  const table = part((T) => { box(T, -1.5, 1.5, 2.2, 2.4, -1.5, 1.5); box(T, -0.15, 0.15, 0, 2.2, -0.15, 0.15, "yY"); for (const [x, z] of [[2.4, 0], [-2.4, 0], [0, 2.4], [0, -2.4]]) box(T, x * 1.1 - 0.6, x * 1.1 + 0.6, 1.2, 1.5, z * 1.1 - 0.6, z * 1.1 + 0.6); });
  inst("tables", "wood", table, [[96, DECK + 1.25, 99], [104, DECK + 1.25, 98.5], [10, DECK, 144.5], [28, DECK, 144.5], [48, DECK, 142.5], [60, DECK, 142.5], [104, DECK, 77.5], [124, DECK, 77], [144, DECK, 77], [181, DECK, 77.5]]);
  for (const [a, b] of [[117.5, 118.1], [137.5, 138.1]]) box(G("frame"), a, b, DECK, DECK + 5.5, SD, 82.5, "y");                  // screens between the terraces

  // ---------------------------------------------------------------- the sidewalks
  const WK = 0.4, arc = (x, y, r, a0, a1, k = 7) => Array.from({ length: k }, (_, i) => { const a = (a0 + (a1 - a0) * i / (k - 1)) * Math.PI / 180; return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
  const VN = -16.5, UE = 217, walk = [[0, 0], ...arc(8, VN + 8, 8, 180, 270), ...arc(UE - 14, VN + 14, 14, 270, 360), ...arc(UE - 6, 151, 6, 0, 90), [W, 157], [W, 0]];
  const nb = [[24, 57], [61, 101], [116, 149], [161, 178]], eb = [[8, 34], [40, 78], [84, 122]];
  const beds = [...nb.map(([a, b]) => rect(a, b, -13.6, -8.4)), ...eb.map(([a, b]) => rect(204.5, 211.5, a, b))];
  plate("walk", walk, WK, { t: WK, edge: "curb", holes: beds.map((r) => [...r].reverse()) }); plate("walk", rect(2, W, D, 157), WK, { t: WK, edge: "curb" });
  for (const r of beds) { plate("soil", r, WK - 0.12); ringWall("curb", r, WK - 0.2, WK + 0.45, 1); ringWall("curb", r, WK - 0.2, WK + 0.45, -1); }
  // Randolph St's two-armed lamps
  const lamp = part((T) => { beam(T, [0, 0, 0], [0, 17, 0], 0.4); box(T, -0.6, 0.6, 0, 2.2, -0.6, 0.6, "y"); beam(T, [-2.6, 16.6, 0], [2.6, 16.6, 0], 0.22); for (const x of [-2.6, 2.6]) { beam(T, [x, 16.6, 0], [x, 15.6, 0], 0.2); box(T, x - 0.65, x + 0.65, 14.7, 15.6, -0.65, 0.65, "y"); } });
  const lamps = [[20.5, WK, -14.6], [108.5, WK, -14.6], [182, WK, -14.6]]; inst("lamps", "lamp", lamp, lamps); inst("lamp-globes", "light", part((T) => { for (const x of [-2.6, 2.6]) box(T, x - 0.5, x + 0.5, 14.2, 14.7, -0.5, 0.5, "Y"); }), lamps);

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
  const tr = rng(77), trees = [[32, -11, 0.8], [47, -11, 0.85], [73, -11, 0.9], [98, -11, 1], [124, -11, 0.85], [141, -11, 0.8], [169, -11, 0.8], [208, 21, 0.95], [208, 45.5, 0.85], [209, 65, 0.8], [208, 92, 1], [209, 116, 1.1]].map(([u, v, k], i) => [u, WK - 0.15, v, i * 2.1, k * (0.94 + tr() * 0.1)]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.15, 9, 0.1], 0.6); for (const [x, z] of [[2.6, 1], [-2.2, 1.8], [0.4, -2.8], [-1, 0.4]]) beam(T, [0.15, 8, 0.1], [x, 17, z], 0.26); }), trees);
  inst("tree-crowns", "leaf", leaves(20, 7.2, 16.5, 2.6, 5), trees);
  const small = [[80.5, 90], [82, 112], [80.5, 126], [83, 140], [188, 112], [189, 124], [170, 142.5]].map(([u, v], i) => [u, DECK, v, i, 0.42]); inst("deck-tree-crowns", "leaf", leaves(9, 6.5, 13, 3, 8), small); inst("deck-tree-trunks", "bark", part((T) => beam(T, [0, 0, 0], [0, 11, 0], 0.6)), small);
  const sets = [[], []], br = rng(19);
  const sow = (a, b, c, d, y, step, k, set = -1) => { for (let u = a; u <= b + 0.01; u += step) for (let v = c; v <= d + 0.01; v += step) sets[set < 0 ? +(br() < 0.5) : set].push([u + (br() - 0.5) * 0.5, y, v + (br() - 0.5) * 0.4, br() * 6, k * (0.8 + br() * 0.4)]); };
  for (const [a, b] of nb) sow(a + 1.5, b - 1.4, -12.2, -9.8, WK, 2.4, 1.05, 1); for (const [a, b] of eb) sow(206, 210.4, a + 1.6, b - 1.5, WK, 2.5, 1.1, 1);
  sow(4, 170, 148.6, 148.6, DECK + 0.9, 2.5, 0.95, 1); box(G("precast"), 2, 171.6, DECK, DECK + 1.3, 147.6, 149.8, "y"); sow(88, 175, 105.5, 105.5, DECK, 2.3, 0.85, 1); sow(79, 84, 84, 92, DECK, 2.4, 1); sow(78.5, 85, 106, 146, DECK, 2.8, 1); sow(W - 3, W - 3, 73, 136, DECK + 1, 2.7, 0.8, 1);
  const clump = leaves(1, 1.2, 0.8, 1.2, 3); ["leaf", "hedge"].forEach((m, i) => inst("shrubs-" + m, m, clump, sets[i]));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) {
    if (!T.p.length) continue;
    const mesh = new THREE.Mesh(geoOf(T), M[name]); mesh.name = `rd659-w-randolph-${name}`; body.add(mesh); tris += T.p.length / 9;
  }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name); });
  group.userData = { triangles: Math.round(tris), materials: used.size, stories: 17 };
  return group;
}
