// 95th Street/Chicago State University station, Metra Electric District, Chicago, as it's being rebuilt (closed March 2025, reopening
// expected in the third quarter of 2027), for Chicago Cityscape's Real-Time Development Map. Drawn FINISHED and new.
//
// Drawn: the white storefront building at 95th St and Cottage Grove Ave, the restored brick substation beside it, the entrance under the
// viaduct, the island platform with its full-length canopy, an elevator tower and glazed stair enclosure at each end, the campus
// headhouse and its tunnel, the walkway and bike lane; the four Metra Electric tracks with their wires and the freight tracks beside
// them for 60 m past each platform end; the embankment and the concrete viaduct over 95th St.
//
// City permit 101069993 (June 3, 2025; $33.4 million; architect of record Susan A. Thayer; John Burns Construction). It says "a new
// longer platform with a full canopy", a new enclosure at street and track level, a new elevator, and a secondary station house with
// elevator and stair access through a new tunnel. The renderings (Metra, June 2025) show the north end only.
//
// Local metres round METRA_95TH_CSU_CENTRE: x east, y up, z south. y = 0 is the sidewalk at 95th and Cottage Grove, 177.9 m NAVD88.
// Track frame: s south along the line, t east across it, turned 9.7 degrees.
//
//   MEASURED
//   - Tracks and brick building: OpenStreetMap (four electrified tracks, four freight tracks, way 210815064), checked on CookOrtho2025.
//   - Track bed 4.0 to 4.8 m over the sidewalk; 95th St dips 1 m under the viaduct; viaduct 59.5 m wide; roofs of the brick building
//     (7.7 m) and its gabled rear (6.9 m): 2022 Cook County LiDAR. Wire bridges' places, curbs, yard and its wall: CookOrtho2025.
//   FROM METRA'S RENDERINGS (scaled by eye)
//   - Storefront building's concave walls, cut corner, canopy, ribbed clear band and white panels; pylon; railings; arched columns; white
//     tile wall; faceted tan elevator tower; glazed enclosure of 16 bays; dark canopy on tapered tan columns.
//   ASSUMED
//   - Platform 146.3 m (480 ft, as at Metra's Auburn Park) by 4.7 m (what the track spacing leaves), starting at 95th St's south wall.
//   - Everything at the south end: no picture of the campus headhouse, its tunnel or that end's elevator is published. They repeat the
//     north end's look. The headhouse's place follows from the platform's length.
//   - The land on the campus side really rises 3 to 5 m southward. The map's ground is flat, so it's drawn level, and the tunnel with it.
//   - The columns' spacing, lights, benches, shelters, planting, the wires' fittings; the north wire bridge.
//   LEFT OUT: the parking lot (120 spaces, permit 101082025), people, cars, Metra's logo.
// Sources: metra-95th-csu.md beside this file. No textures from photos.
export const METRA_95TH_CSU_CENTRE = [-87.60368, 41.72142];
export const METRA_95TH_CSU_BBOX = [-87.60463, 41.71999, -87.60314, 41.72251];   // [west, south, east, north]

const shift = (origin) => [(METRA_95TH_CSU_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - METRA_95TH_CSU_CENTRE[1]) * 111070];

// ---- the two frames: [a, b] in plan to world [x, z]
const O = [-14.8, -47.6], LU = Math.hypot(10, 58.3), US = [-10 / LU, 58.3 / LU], VT = [58.3 / LU, 10 / LU];
const TF = (s, t) => [O[0] + US[0] * s + VT[0] * t, O[1] + US[1] * s + VT[1] * t];      // the track frame
const WF = (x, z) => [x, z];                                                            // the world's own
const sAt = (z, t) => (z - O[1] - VT[1] * t) / US[1];                                   // s where the line at offset t crosses z

const clamp = (v) => Math.min(Math.max(v, 0), 1), ease = (v) => { const c = clamp(v); return c * c * (3 - 2 * c); };
const S0 = -66, S1 = 201;                                                               // 60 m past each platform end
const BED = [[-66, 4.03], [-40, 4.2], [0, 4.45], [50, 4.62], [100, 4.73], [201, 4.79]];  // LiDAR
const bed = (s) => { for (let i = 0; i < BED.length - 1; i++) if (s <= BED[i + 1][0]) { const [a, b] = BED[i], [c, d] = BED[i + 1]; return b + (d - b) * clamp((s - a) / (c - a)); } return 4.79; };
const RAIL = 0.2, P0 = -5.6, P1 = 140.7, PH = 2.35;                                     // rail over bed; platform ends and half width
const py = (s) => bed(s) + RAIL + 1.22;                                                 // platform: 4 ft over the rail
const ENC_N = [-2.6, 18.2], ENC_S = [116.9, 137.7];                                     // the glazed enclosures
const lin = (a, b) => (s) => a + (b - a) * clamp(s / 201);
const ELECTRIC = [lin(-8.3, -8.6), lin(-4.04, -4.1), lin(4.04, 3.9), lin(9.1, 8.9)];    // tracks' t (OSM)
const FREIGHT = [lin(13.3, 13.1), lin(17.7, 17.4), lin(21.9, 21.5), lin(26.4, 26.1)];
const NW = -82.5, SW = -54, CURB_N = -71.8, CURB_S = -61;                               // 95th St: abutment faces and curbs (z)
const tW = (s) => s < -20 ? -19.5 + 4 * ease((-36 - s) / 24) : -19.5 + 6.5 * ease((s - 62) / 30);
const tE = (s) => s < -20 ? 40 - 4 * ease((-36 - s) / 24) : 40 - 9 * ease((s + 4) / 110);
const roadY = (x) => 0.03 - 1.03 * ease((x + 57) / 22) * ease((46 - x) / 15);

const BRICK = [[-48.9, -55.5], [-36.4, -55.5], [-36.4, -48.2], [-41.3, -48.2], [-41.3, -35.5], [-48.9, -35.5]];
const GABLE = [-58, -39.4, -35.5, -27.4];
const curve = (a, b, d, n) => Array.from({ length: n }, (_, i) => { const k = i / n, w = 4 * k * (1 - k) * d, l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) * k + (b[1] - a[1]) / l * -w, a[1] + (b[1] - a[1]) * k + (b[0] - a[0]) / l * w]; });
// the storefront building, clockwise from above starting at its south-west corner: west wall, cut corner, north wall, all bowed inward
const SHOP_C = [[-60.9, -38.3], [-61.9, -50.6], [-57.2, -55.4], [-49, -54]];
const SHOP = [...curve(SHOP_C[0], SHOP_C[1], 0.95, 14), ...curve(SHOP_C[1], SHOP_C[2], 0.3, 6), ...curve(SHOP_C[2], SHOP_C[3], 0.65, 10), SHOP_C[3], [-49, -38.3]];
const SHOP_ROOF = [[-61.6, -37.9], [-62.9, -57.1], [-49.04, -55.4], [-49.04, -37.9]];         // the flat canopy round it
const HUT = [17, 19.8, -37.6, -35];                                                     // signal hut on the bank's east edge (OSM 210817399; 1.9 m, LiDAR)
const CAMPUS = [122.6, 133, -33.5, -25.5];                                                // campus headhouse, track frame [s0, s1, t0, t1]

/* Every building drawn, as flat closed rings [x, z, x, z ...] round origin, for the Development Map's `replaces` */
export function metra95thCsuBuildingFootprints(origin = METRA_95TH_CSU_CENTRE) {
  const [ox, oz] = shift(origin), [g0, g1, g2, g3] = GABLE, [c0, c1, c2, c3] = CAMPUS;
  const rect = (a, b, c, d) => [TF(a, c), TF(b, c), TF(b, d), TF(a, d)];
  return [BRICK, SHOP_C.concat([[-49, -38.3]]), [[g0, g2], [g1, g2], [g1, g3], [g0, g3]], rect(P0, P1, -PH, PH), rect(c0, c1, c2, c3), [[-46.5, -11], [-37.5, -11], [-42.5, 23], [-47.5, 23]], [[HUT[0], HUT[2]], [HUT[1], HUT[2]], [HUT[1], HUT[3]], [HUT[0], HUT[3]]]]
    .map((r) => [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]));
}
/* The whole site, one ring of [x, z] */
export function metra95thCsuSite(origin = METRA_95TH_CSU_CENTRE) {
  const [ox, oz] = shift(origin);
  return [TF(S0, -24), TF(-36, -28), [-63, -60], [-69, -57], [-69, 0], TF(136, -41), TF(S1, -22), TF(S1, 40), TF(0, 48), TF(S0, 45)].map(([x, z]) => [x + ox, z + oz]);
}

// ---- geometry: triangles with uv in metres
const T0 = () => ({ p: [], u: [] });
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
function face(T, vs, n, uvs) {                                                          // a convex face turned toward n
  const cr = cross(sub(vs[1], vs[0]), sub(vs[2], vs[0]));
  let q = uvs;
  if (!q) {
    if (Math.abs(n[1]) > 0.7) q = vs.map((v) => [v[0], v[2]]);
    else { const l = Math.hypot(n[0], n[2]) || 1, a = -n[2] / l, b = n[0] / l; q = vs.map((v) => [v[0] * a + v[2] * b, v[1]]); }
  }
  let ix = vs.map((_, i) => i);
  if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) ix = ix.reverse();
  for (let i = 1; i < ix.length - 1; i++) for (const k of [ix[0], ix[i], ix[i + 1]]) { T.p.push(...vs[k]); T.u.push(...q[k]); }
}
const UP = [0, 1, 0], DN = [0, -1, 0];
const at = (F, a, y, b) => { const [x, z] = F(a, b); return [x, y, z]; };
function box(T, F, a0, a1, y0, y1, b0, b1, skip = "y") {                                // skip: "a A y Y b B" (capital: the far side)
  const v = (i, j, k) => at(F, i ? a1 : a0, j ? y1 : y0, k ? b1 : b0), o = F(0, 0), da = F(1, 0), db = F(0, 1);
  const A = [da[0] - o[0], 0, da[1] - o[1]], B = [db[0] - o[0], 0, db[1] - o[1]], neg = (q) => q.map((w) => -w), on = (f) => !skip.includes(f);
  if (on("a")) face(T, [v(0, 0, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0)], neg(A));
  if (on("A")) face(T, [v(1, 0, 0), v(1, 0, 1), v(1, 1, 1), v(1, 1, 0)], A);
  if (on("b")) face(T, [v(0, 0, 0), v(1, 0, 0), v(1, 1, 0), v(0, 1, 0)], neg(B));
  if (on("B")) face(T, [v(0, 0, 1), v(1, 0, 1), v(1, 1, 1), v(0, 1, 1)], B);
  if (on("Y")) face(T, [v(0, 1, 0), v(1, 1, 0), v(1, 1, 1), v(0, 1, 1)], UP);
  if (on("y")) face(T, [v(0, 0, 0), v(1, 0, 0), v(1, 0, 1), v(0, 0, 1)], DN);
}
function beam(T, a, b, w, h = w) {                                                      // a square-section member from a to b
  const d = unit(sub(b, a)), s = unit(cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : UP)), u = cross(s, d), neg = (v) => v.map((x) => -x);
  const c = (P, i, j) => [0, 1, 2].map((k) => P[k] + s[k] * i * w / 2 + u[k] * j * h / 2);
  face(T, [c(a, 1, -1), c(b, 1, -1), c(b, 1, 1), c(a, 1, 1)], s); face(T, [c(a, -1, -1), c(b, -1, -1), c(b, -1, 1), c(a, -1, 1)], neg(s));
  face(T, [c(a, -1, 1), c(b, -1, 1), c(b, 1, 1), c(a, 1, 1)], u); face(T, [c(a, -1, -1), c(b, -1, -1), c(b, 1, -1), c(a, 1, -1)], neg(u));
}
function wire(T, a, b, w = 0.035) { const m = unit(cross(sub(b, a), UP)).map((v) => v * w / 2); face(T, [a, b, [b[0] + 0, b[1] + w, b[2]], [a[0], a[1] + w, a[2]]], m); face(T, [a, b, [b[0] + 0, b[1] + w, b[2]], [a[0], a[1] + w, a[2]]], m.map((v) => -v)); face(T, [sub(a, m), sub(b, m), [b[0] + m[0], b[1], b[2] + m[2]], [a[0] + m[0], a[1], a[2] + m[2]]], UP); }
function flat(T, ring, y) { face(T, ring.map(([x, z]) => [x, y, z]), UP); }
// A fan round a centre, for rings that bow inward a little
function fan(T, ring, y, n = UP, c = null) {
  c ||= [ring.reduce((q, p) => q + p[0], 0) / ring.length, ring.reduce((q, p) => q + p[1], 0) / ring.length];
  ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; face(T, [[c[0], y, c[1]], [p[0], y, p[1]], [q[0], y, q[1]]], n); });
}
// A wall from plan point a to b whose outside is on the left walking from a to b seen from above (clockwise rings)
const outOf = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l]; };
function wall(T, a, b, y0, y1, o = 0, uvs) { const n = outOf(a, b); face(T, [[a[0] + n[0] * o, y0, a[1] + n[2] * o], [b[0] + n[0] * o, y0, b[1] + n[2] * o], [b[0] + n[0] * o, y1, b[1] + n[2] * o], [a[0] + n[0] * o, y1, a[1] + n[2] * o]], n, uvs); }
const lfr = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; const f = (s, o) => [a[0] + d[0] * s + d[1] * o, a[1] + d[1] * s - d[0] * o]; f.L = l; return f; };   // s along, o out
const range = (a, b, step) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n); };
const rng = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

export function buildMetra95thCsu({ THREE, origin = METRA_95TH_CSU_CENTRE, parking = false } = {}) {   // parking: the map's switch; there's no lot here
  const group = new THREE.Group(); group.name = "metra-95th-csu";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz);

  // ---------------------------------------------------------------- painted textures (bars are painted, so they don't shimmer from afar)
  const paint = (w, h, mw, mh, draw) => {                                               // a canvas of mw x mh metres
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h, rng(w * 7 + h));
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / mw, 1 / mh); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const grain = (g, w, h, r, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "0,0,0" : "255,255,255"},${r() * a})`; const q = 1 + r() * 3; g.fillRect(r() * w, r() * h, q, q); } };
  const tone = (base, n = 900, a = 0.12) => (g, w, h, r) => { g.fillStyle = base; g.fillRect(0, 0, w, h); grain(g, w, h, r, n, a); };
  const brickT = paint(256, 256, 1.92, 1.92, (g, w, h, r) => {
    g.fillStyle = "#a89484"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 24; j++) for (let i = -1; i < 8; i++) { const v = r(); g.fillStyle = `rgb(${134 + v * 34 | 0},${54 + v * 20 | 0},${38 + v * 14 | 0})`; g.fillRect(i * 32 + (j % 2) * 16 + 1, j * h / 24 + 1, 30, h / 24 - 2); }
  });
  const tileT = paint(256, 256, 1.6, 1.6, (g, w, h) => { g.fillStyle = "#e4e4df"; g.fillRect(0, 0, w, h); g.strokeStyle = "#cfcfc9"; for (let i = 0; i <= 8; i++) { g.strokeRect(-1, i * 32, w + 2, 32); g.strokeRect(i * 32, -1, 32, h + 2); } });
  const panelT = paint(128, 64, 1.2, 4, (g, w, h) => { g.fillStyle = "#eef0f0"; g.fillRect(0, 0, w, h); g.fillStyle = "#cbd0d2"; g.fillRect(0, 0, 3, h); g.fillStyle = "#fbfcfc"; g.fillRect(3, 0, 3, h); });
  const ribT = paint(256, 64, 1.2, 4, (g, w, h) => { g.fillStyle = "#c9d2d5"; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = "#d9e0e2"; g.fillRect(i * 16, 0, 7, h); } g.fillStyle = "#f3f5f5"; g.fillRect(0, 0, 14, h); });
  const shopT = paint(256, 256, 1.2, 3.2, (g, w, h) => {                                // storefront: lit room, white bars; y from 0.4 to 3.6
    const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#dfe1dc"); q.addColorStop(0.45, "#b9bfbd"); q.addColorStop(1, "#8f9896"); g.fillStyle = q; g.fillRect(0, 0, w, h);
    g.fillStyle = "#f4f5f4"; g.fillRect(0, 0, 16, h); g.fillRect(0, 0, w, 14); g.fillRect(0, h - 14, w, 14); g.fillRect(0, h * 0.27, w, 8);
  });
  const encT = paint(256, 256, 1.3, 2.6, (g, w, h) => {                                 // enclosure: dark bars, see-through panes
    g.clearRect(0, 0, w, h); g.fillStyle = "rgba(176,200,208,0.34)"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#33393e"; g.fillRect(0, 0, 13, h); g.fillRect(w - 5, 0, 5, h); g.fillRect(0, h * 0.4, w, 10); g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10);
  });
  const greenT = paint(256, 256, 1.5, 3, (g, w, h) => { g.fillStyle = "#39443f"; g.fillRect(0, 0, w, h); g.fillStyle = "#1d6b43"; g.fillRect(24, 30, w - 48, h * 0.36); g.fillStyle = "#1a1d1f"; g.fillRect(0, 0, 14, h); g.fillRect(w - 6, 0, 6, h); g.fillRect(0, 0, w, 14); g.fillRect(0, h * 0.46, w, 10); });
  const railT = paint(256, 128, 1.6, 1, (g, w, h) => {                                  // the green railing: zigzag pickets
    g.clearRect(0, 0, w, h); g.strokeStyle = "#1f6a45"; g.lineWidth = 6; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 16, h); g.lineTo(i * 32 + 32, 0); g.stroke(); }
    g.fillStyle = "#1c5f3e"; g.fillRect(0, 0, w, 12); g.fillRect(0, h - 10, w, 10); g.fillRect(0, 0, 9, h);
  });
  const pickT = paint(256, 128, 2, 1.1, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#3c4247"; for (let i = 0; i < 16; i++) g.fillRect(i * 16, 0, 4, h); g.fillRect(0, 0, w, 10); g.fillRect(0, h - 12, w, 8); g.fillRect(0, 0, 9, h); });
  const meshT = paint(128, 128, 1, 1, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "rgba(150,156,158,0.32)"; g.fillRect(0, 0, w, h); });
  const text = (lines, w, h, bg) => paint(w, h, 1, 1, (g) => {
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } else g.clearRect(0, 0, w, h);
    g.textAlign = "center"; g.textBaseline = "middle"; for (const [s, y, px, col] of lines) { g.fillStyle = col; g.font = `600 ${px}px Helvetica, Arial, sans-serif`; g.fillText(s, w / 2, y); }
  });

  const mat = (color, map, x = {}) => new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, map: map || null, roughness: 0.85, metalness: 0, ...x });
  const see = { transparent: true, side: THREE.DoubleSide, depthWrite: false }, cut = { alphaTest: 0.4, side: THREE.DoubleSide };
  const M = {
    ballast: mat(0xa8a39a, paint(256, 256, 3, 3, tone("#a8a39a", 3200, 0.3))), ties: mat(0x6b6057), rail: mat(0x6a5f58, null, { roughness: 0.6, metalness: 0.2 }),
    concrete: mat(0xc9c5bb, paint(256, 256, 4, 4, tone("#cac6bc", 700, 0.07))), viaduct: mat(0xdedcd5, paint(256, 256, 4, 4, tone("#dedcd5", 500, 0.05))),
    walk: mat(0xcfccc4, paint(256, 256, 3, 3, (g, w, h, r) => { tone("#d0cdc5", 500, 0.06)(g, w, h, r); g.fillStyle = "#b4b1a8"; for (const k of [0, 128]) { g.fillRect(k, 0, 3, h); g.fillRect(0, k, w, 3); } })),
    road: mat(0x55585a, paint(256, 256, 5, 5, tone("#5a5d5f", 1500, 0.1))), stripe: mat(0xe9e7df), yellow: mat(0xe0b63c), gravel: mat(0xbdb7ab, paint(256, 256, 5, 5, tone("#bdb7aa", 1600, 0.14))),
    grass: mat(0x7f9457, paint(256, 256, 6, 6, tone("#7d9256", 2600, 0.14))), bike: mat(0x5f8f74),
    brick: mat(0xa04a35, brickT), stone: mat(0xd9d3c6), tile: mat(0xe4e4df, tileT), base: mat(0x26292b), panel: mat(0xeef0f0, panelT, { emissive: 0xffffff, emissiveIntensity: 0.1 }), rib: mat(0xd2dadc, ribT, { roughness: 0.6 }), shop: mat(0xc0c5c3, shopT, { roughness: 0.55 }),
    white: mat(0xf0f1ef, null, { emissive: 0xffffff, emissiveIntensity: 0.08 }), soffit: mat(0xe3d3b4, null, { emissive: 0xe3d3b4, emissiveIntensity: 0.25 }), storefront: mat(0x39443f, greenT, { roughness: 0.55 }), glass: mat(0x5d7a92, null, { roughness: 0.5 }), pane: mat(0xa3b0b0, null, { roughness: 0.55 }),
    enclosure: mat(0xa9c0c8, encT, { ...see, roughness: 0.5 }), dark: mat(0x3b4147), roof: mat(0x5b6167), tan: mat(0xdcb78f), tanB: mat(0xc9a27a), deck: mat(0xb9b6ae, paint(256, 256, 2.4, 2.4, (g, w, h, r) => { tone("#bab7af", 400, 0.06)(g, w, h, r); g.fillStyle = "#a19e96"; for (let i = 0; i < 8; i++) g.fillRect(0, i * 32, w, 2); })),
    tactile: mat(0xe3bb35), green: mat(0x1f6a45), greenRail: mat(0x1f6a45, railT, cut), picket: mat(0x3c4247, pickT, cut), fence: mat(0x9a9fa1, meshT, see), steel: mat(0x7f868b, null, { roughness: 0.6, metalness: 0.2 }), wires: mat(0x4a4f53),
    rust: mat(0x9a5c40, paint(256, 64, 3, 6, (g, w, h, r) => { for (let i = 0; i < 16; i++) { const v = r(); g.fillStyle = `rgb(${140 + v * 45 | 0},${92 + v * 40 | 0},${68 + v * 38 | 0})`; g.fillRect(i * 16, 0, 16, h); } })),
    lamp: mat(0xfff3d2, null, { emissive: 0xfff0c8, emissiveIntensity: 0.35 }), bark: mat(0x6a5644), leaf: mat(0x6d8a48), leafB: mat(0x84994f), wood: mat(0xa98459),
    signShop: mat(0xffffff, text([["95TH ST STATION", 70, 84, "#24358c"], ["CHICAGO STATE", 190, 80, "#20563c"], ["UNIVERSITY", 280, 80, "#20563c"]], 1024, 340), { transparent: true, alphaTest: 0.3 }),
    signDark: mat(0x1d2f27, text([["95TH ST STATION", 66, 84, "#f2f4f0"]], 1024, 128, "#1d3a2c")), signTan: mat(0xdcb78f, text([["95th Street", 60, 74, "#ffffff"]], 512, 128, "#dcb78f")),
    signPlat: mat(0x24358c, text([["95th St/Chicago State", 66, 84, "#ffffff"]], 1024, 128, "#223a86")),
  };
  const B = {}, G = (k) => (B[k] ||= T0());
  const UV1 = [[0, 0], [1, 0], [1, 1], [0, 1]];

  // ---------------------------------------------------------------- the bed, embankment and tracks
  const DECK = [sAt(NW, 0), sAt(SW, 0)];
  const strip = (T, ss, ta, ya, tb, yb, n) => { for (let i = 0; i < ss.length - 1; i++) { const a = ss[i], b = ss[i + 1]; face(T, [at(TF, a, ya(a), ta(a)), at(TF, b, ya(b), ta(b)), at(TF, b, yb(b), tb(b)), at(TF, a, yb(a), tb(a))], n); } };
  const all = range(S0, S1, 5), k0 = () => 0.02;
  strip(G("ballast"), all, tW, bed, tE, bed, UP);
  for (const F of [...ELECTRIC, ...FREIGHT]) {                                          // a raised ballast shoulder under each track
    strip(G("ballast"), all, (s) => F(s) - 1.55, (s) => bed(s) + 0.07, (s) => F(s) + 1.55, (s) => bed(s) + 0.07, UP);
    for (const e of [-1, 1]) strip(G("ballast"), all, (s) => F(s) + e * 1.55, (s) => bed(s) + 0.07, (s) => F(s) + e * 1.9, bed, [VT[0] * e, 1, VT[1] * e]);
    for (const g of [-0.7525, 0.7525]) {
      strip(G("rail"), all, (s) => F(s) + g - 0.04, (s) => bed(s) + RAIL, (s) => F(s) + g + 0.04, (s) => bed(s) + RAIL, UP);
      for (const e of [-1, 1]) strip(G("rail"), all, (s) => F(s) + g + e * 0.04, (s) => bed(s) + 0.08, (s) => F(s) + g + e * 0.04, (s) => bed(s) + RAIL, [VT[0] * e, 0, VT[1] * e]);
    }
  }
  const side = (s0, s1, tf, e, w) => {                                                  // a grass slope down to the map's ground
    const ss = range(s0, s1, 4), n = [VT[0] * e, 1.6, VT[1] * e];
    strip(G("grass"), ss, tf, bed, (s) => tf(s) + e * w, k0, n);
  };
  const zS = 15, sW = sAt(zS, -21.5);
  for (const [z, t, tf, e, w, d] of [[NW, -24, tW, -1, 8, -4], [NW, 44, tE, 1, 8.5, -4], [SW, 44, tE, 1, 8.5, 4]]) {   // each stops short, and one skewed piece meets the wing wall
    const s = sAt(z, t) + d; if (d < 0) side(S0, s, tf, e, w); else side(s, S1, tf, e, w);
    const a = tf(s), b = e < 0 ? -19.5 : 40, m = (y, q) => { const p = TF(sAt(z, q), q); return [p[0], y, p[1]]; }; face(G("grass"), [at(TF, s, bed(s), a), at(TF, s, 0.02, a + e * w), m(0.02, b + e * w), m(bed(s), b)], [VT[0] * e, 1.6, VT[1] * e]);
  }
  side(sW, S1, tW, -1, 9);
  for (const [s, n] of [[S0, [-US[0], 0, -US[1]]], [S1, [US[0], 0, US[1]]]]) {           // the cut ends of the fill, in concrete
    const a = tW(s), b = tE(s), w = s < 0 ? 8 : 9; face(G("concrete"), [at(TF, s, 0, a - w), at(TF, s, 0, b + 8.5), at(TF, s, bed(s), b), at(TF, s, bed(s), a)], n);
  }
  const tie = [];
  for (const F of [...ELECTRIC, ...FREIGHT]) for (let s = S0 + 0.3; s < S1 - 0.2; s += 0.68) { const [x, z] = TF(s, F(s)); tie.push([x, bed(s) + 0.05, z, 0]); }

  // ---------------------------------------------------------------- the viaduct over 95th St
  const xz = (z, t) => TF(sAt(z, t), t), V = G("viaduct");
  const soff = 3.2, D = (z, t, y) => { const p = xz(z, t); return [p[0], y, p[1]]; };
  face(V, [D(NW, -19.5, soff), D(NW, 40, soff), D(SW, 40, soff), D(SW, -19.5, soff)], DN);
  for (const [t, e] of [[-19.5, -1], [40, 1]]) {                                        // the edge girders, with sunk panels
    const a = xz(e < 0 ? SW - 0.01 : NW, t), b = xz(e < 0 ? NW : SW, t), f = lfr(a, b), L = f.L, top = 4.95;
    box(V, f, -0.8, L + 0.8, soff - 0.02, soff + 0.42, 0, 0.45, ""); box(V, f, -0.8, L + 0.8, top - 0.38, top, -0.35, 0.45, "");
    box(V, f, -0.8, L + 0.8, soff + 0.4, top - 0.36, -0.2, 0.2, "yY");
    for (const s of [-0.5, L * 0.2, L * 0.4, L * 0.6, L * 0.8, L + 0.5]) box(V, f, s - 0.45, s + 0.45, soff + 0.41, top - 0.37, 0.19, 0.44, "yYb");
  }
  for (const [z, n, t0, t1] of [[NW, [0, 0, 1], -20, 40.5], [SW, [0, 0, -1], -20, 40.5]]) {   // abutment walls
    const p = xz(z, t0), q = xz(z, t1), m = n[2] * 0.02; face(z === SW ? G("tile") : V, [[p[0], 0, p[1] + m], [q[0], 0, q[1] + m], [q[0], soff, q[1] + m], [p[0], soff, p[1] + m]], n);
    if (z === SW) face(G("base"), [[p[0], 0, z - 0.06], [q[0], 0, z - 0.06], [q[0], 0.45, z - 0.06], [p[0], 0.45, z - 0.06]], n);
  }
  // round columns with flared heads joined by arches: a row at each curb and one behind it
  const colX = (z) => range(xz(z, -18.6)[0], xz(z, 39)[0], 3.15), cols = [];
  for (const z of [-60.35, -56.6, CURB_N - 0.65, -77]) {
    const xs = colX(z); xs.forEach((x) => cols.push([x, 0, z, 0]));
    for (const e of [-1, 1]) for (let i = 0; i < xs.length - 1; i++) {                  // the arch between two columns, as a cut plate
      const a = xs[i] + 0.36, b = xs[i + 1] - 0.36, r = (b - a) / 2, c = (a + b) / 2, N = 8, zz = z + e * 0.36;
      for (let j = 0; j < N; j++) { const p = Math.PI * j / N, q = Math.PI * (j + 1) / N, y = (w) => 2.1 + 0.92 * Math.sin(w); face(V, [[c - r * Math.cos(p), y(p), zz], [c - r * Math.cos(q), y(q), zz], [c - r * Math.cos(q), soff, zz], [c - r * Math.cos(p), soff, zz]], [0, 0, e]);
        if (e > 0) face(V, [[c - r * Math.cos(p), y(p), z - 0.36], [c - r * Math.cos(q), y(q), z - 0.36], [c - r * Math.cos(q), y(q), zz], [c - r * Math.cos(p), y(p), zz]], [Math.cos((p + q) / 2) , -1, 0]); }
      face(V, [[xs[i] - 0.36, 2.1, zz], [a, 2.1, zz], [a, soff, zz], [xs[i] - 0.36, soff, zz]], [0, 0, e]);
    }
    const x = xs[xs.length - 1]; box(V, WF, x - 0.36, x + 0.36, 2.1, soff, z - 0.36, z + 0.36, "Y"); box(V, WF, xs[0] - 0.362, xs[0] - 0.3, 2.1, soff, z - 0.36, z + 0.36, "YA");
  }
  for (const [z, e, t, d, len] of [[NW, 1, -19.6, -1, 8], [NW, 1, 40.1, 1, 8.5], [SW, -1, 40.1, 1, 8.5]]) {   // wing walls
    const p = xz(z, t), q = xz(z, t + d * len), y = 4.9; const r = (o) => [[p[0], 0, p[1] + o], [q[0], 0, q[1] + o], [q[0], 0.7, q[1] + o], [p[0], y, p[1] + o]];
    face(V, r(e * 0.03), [0, 0, e]); face(V, r(-e * 0.4), [0, 0, -e]); const a = r(e * 0.03), b = r(-e * 0.4); face(V, [a[3], a[2], b[2], b[3]], UP); face(V, [a[1], a[2], b[2], b[1]], [d, 0, 0]);
  }
  { // the bed's bare west edge between the viaduct and the yard
    const a = TF(sAt(-40, -19.5), -19.5), b = xz(SW, -19.5); wall(G("concrete"), a, b, 0, 4.4, 0); box(G("concrete"), lfr(a, b), 0, lfr(a, b).L, 4.38, 4.85, -0.35, 0.03, "");
  }
  for (const [s0, s1, tf, o] of [[S0, sAt(NW, -19.5) - 1, tW, 0.7], [sAt(-40, -19.5), S1, tW, 0.7], [S0, sAt(NW, 40) - 1, tE, -0.7], [sAt(SW, 40) + 1, S1, tE, -0.7]]) {   // chain-link fences
    strip(G("fence"), range(s0, s1, 6), (s) => tf(s) + o, bed, (s) => tf(s) + o, (s) => bed(s) + 1.9, [1, 0, 0]);
    range(s0, s1, 3).forEach((s) => box(G("steel"), TF, s - 0.03, s + 0.03, bed(s), bed(s) + 1.95, tf(s) + o - 0.03, tf(s) + o + 0.03));
  }

  // ---------------------------------------------------------------- 95th St: the dipped roadway, curbs, sidewalks
  const rx = range(-56, 46, 2), kY = 0.1;
  for (let i = 0; i < rx.length - 1; i++) {
    const a = rx[i], b = rx[i + 1], q = (T, z0, z1, d) => face(T, [[a, roadY(a) + d, z0], [b, roadY(b) + d, z0], [b, roadY(b) + d, z1], [a, roadY(a) + d, z1]], UP);
    q(G("road"), CURB_N, CURB_S, 0); for (const z of [-66.62, -66.3]) q(G("yellow"), z - 0.06, z + 0.06, 0.015);
    if (i % 3 === 0) for (const z of [-69.1, -63.7]) q(G("stripe"), z - 0.06, z + 0.06, 0.015);
    if (b <= 34) for (const [z, n] of [[CURB_S, [0, 0, -1]], [CURB_N, [0, 0, 1]]]) face(G("concrete"), [[a, roadY(a) - 0.02, z], [b, roadY(b) - 0.02, z], [b, kY, z], [a, kY, z]], n);
  }
  const W = G("walk");
  flat(W, [[-53, CURB_S], [34, CURB_S], [34, SW], [-49, SW], [-49, -55.45], [-53, -55.45]], kY);
  flat(W, [[-65.5, -58.6], [-64.4, -60.1], [-62.5, -61], [-53, CURB_S], [-53, -54.5], [-65.5, -54.5]], kY); flat(W, [[-65.5, -54.5], [-57, -54.5], [-60, -38], [-65.5, -38]], kY);
  flat(W, [[-52, NW], [-52, CURB_N], [34, CURB_N], [34, NW]], kY);
  for (const [a, b] of [[[-65.5, -58.6], [-64.4, -60.1]], [[-64.4, -60.1], [-62.5, -61]], [[-62.5, -61], [-53, CURB_S]], [[-65.5, -38], [-65.5, -58.6]]]) wall(G("concrete"), a, b, 0, kY);
  // the green railing on its low wall, from beside the storefront, under the viaduct and out the other side
  const railing = (x0, x1, z) => { box(G("concrete"), WF, x0, x1, kY, kY + 0.16, z - 0.12, z + 0.12); face(G("greenRail"), [[x0, kY + 0.16, z], [x1, kY + 0.16, z], [x1, kY + 1.16, z], [x0, kY + 1.16, z]], [0, 0, 1], [[x0, 0], [x1, 0], [x1, 1], [x0, 1]]); box(G("green"), WF, x0, x1, kY + 1.14, kY + 1.21, z - 0.04, z + 0.04, ""); range(x0, x1, 3.15).forEach((x) => box(G("green"), WF, x - 0.045, x + 0.045, kY + 0.1, kY + 1.2, z - 0.045, z + 0.045)); };
  railing(-51.5, -34.6, -60.4); railing(-32.4, 27.5, -59.55); railing(-30, 26, CURB_N - 1.4);
  // the pylon
  box(G("tan"), WF, -34.1, -33, kY, 3.05, -60.7, -60, ""); face(G("signTan"), [[-34, 2.2, -60.72], [-33.1, 2.2, -60.72], [-33.1, 2.45, -60.72], [-34, 2.45, -60.72]], [0, 0, -1], UV1.map(([u, v]) => [1 - u, v]));
  // the entrance: a dark band over the sidewalk at the viaduct's west edge, and the doors in the white wall
  { const p = xz(-60, -19.9), q = xz(-54.6, -19.9), f = lfr([q[0], q[1]], [p[0], p[1]]); box(G("base"), f, 0, f.L, 2.62, 3.24, 0.1, 0.3, ""); face(G("signDark"), [[q[0], 2.7, q[1]], [p[0], 2.7, p[1]], [p[0], 3.15, p[1]], [q[0], 3.15, q[1]]].map(([x, y, z], i) => { const k = f([0.6, 4.2, 4.2, 0.6][i], 0.32); return [k[0], y, k[1]]; }), [-1, 0, 0], UV1.map(([u, v]) => [1 - u, v])); }
  { const x0 = xz(SW, -4.2)[0], x1 = xz(SW, 4.8)[0]; face(G("storefront"), [[x0, 0.12, SW - 0.1], [x1, 0.12, SW - 0.1], [x1, 3.02, SW - 0.1], [x0, 3.02, SW - 0.1]], [0, 0, -1], [[0, 0], [9, 0], [9, 3], [0, 3]]); box(G("base"), WF, x0 - 0.15, x1 + 0.15, 3, 3.15, SW - 0.35, SW + 0.02, ""); for (const x of [x0 + 3.7, x0 + 5.2]) box(G("steel"), WF, x, x + 0.05, 0.9, 1.5, SW - 0.2, SW - 0.14, ""); }
  for (let t = -15; t < 38; t += 7.5) for (const z of [-58.2, -74]) { const p = xz(z, t); box(G("lamp"), WF, p[0] - 0.7, p[0] + 0.7, soff - 0.1, soff - 0.01, p[1] - 0.1, p[1] + 0.1, "Y"); }

  // ---------------------------------------------------------------- the brick building
  const ringWalls = (T, ring, y0, y1, o = 0) => ring.forEach((a, i) => wall(T, a, ring[(i + 1) % ring.length], y0, y1, o));
  const BR = BRICK, K = G("brick"), bt = 7.75;
  ringWalls(K, BR, 0, bt + 0.55); flat(G("roof"), [BR[0], BR[1], BR[2], BR[3], [BR[0][0], BR[3][1]]], bt); flat(G("roof"), [[BR[0][0], BR[3][1]], BR[3], BR[4], BR[5]], bt);
  BR.forEach((a, i) => {
    const b = BR[(i + 1) % 6], f = lfr(a, b), L = f.L;
    if (i === 4) return;                                                               // the gabled part stands against this wall
    box(G("concrete"), f, 0, L, 0, 0.95, 0, 0.07, "yb"); box(G("stone"), f, -0.1, L + 0.1, bt - 0.45, bt - 0.15, 0, 0.14, "b"); box(G("stone"), f, -0.1, L + 0.1, bt + 0.55, bt + 0.7, -0.35, 0.09, "");
    wall(K, b, a, bt, bt + 0.55, -0.0); face(K, [[...f(0, -0.3)], [...f(L, -0.3)]].flatMap(([x, z], k) => k ? [[x, bt + 0.55, z], [x, bt, z]] : [[x, bt, z], [x, bt + 0.55, z]]), [-outOf(a, b)[0], 0, -outOf(a, b)[2]]);
    const n = Math.max(1, Math.round(L / 4.1)), w = L / n;
    for (let j = 0; j <= n; j++) { const s = j * w, h = j === 0 || j === n ? 0.5 : 0.4; box(K, f, Math.max(0, s - h), Math.min(L, s + h), 0.95, bt - 0.45, 0, 0.13, "yYb"); }
    for (let j = 0; j < n && w > 2.5; j++) {
      const c = (j + 0.5) * w, open = i === 0 && j === 0, hw = 0.85;
      box(G("stone"), f, c - hw - 0.1, c + hw + 0.1, 3.95, 4.12, 0, 0.2, "b"); box(G("stone"), f, c - hw - 0.1, c + hw + 0.1, 1.35, 1.47, 0, 0.1, "b");
      if (open) { box(G("glass"), f, c - hw + 0.03, c + hw - 0.03, 4.13, 6.65, 0, 0.04, "b"); for (const x of [-hw, -0.04, hw - 0.08]) box(G("white"), f, c + x, c + x + 0.08, 4.12, 6.7, 0.02, 0.08, "b"); box(G("white"), f, c - hw, c + hw, 6.62, 6.7, 0.02, 0.08, "b"); }
      else { box(K, f, c - hw, c + hw, 6.62, 6.85, 0, 0.09, "b"); box(K, f, c - hw - 0.09, c - hw, 4.12, 6.7, 0, 0.09, "b"); box(K, f, c + hw, c + hw + 0.09, 4.12, 6.7, 0, 0.09, "b"); }
    }
    if (i === 0) box(G("base"), f, 0.75, 1.75, 0.1, 2.8, 0.05, 0.16, "yb");
  });
  box(G("steel"), WF, -46.5, -44.3, bt, bt + 1.2, -45, -42.8); box(G("steel"), WF, -40.5, -39.2, bt, bt + 0.9, -52.6, -51.2); box(G("dark"), WF, -47.6, -46.8, bt, bt + 0.7, -51, -50.2);
  // its gabled rear part
  { const [x0, x1, z0, z1] = GABLE, zc = (z0 + z1) / 2, e = 5.1, r = 6.9, C = G("concrete");
    face(C, [[x0, 0, z0], [x0, 0, z1], [x0, e, z1], [x0, r, zc], [x0, e, z0]], [-1, 0, 0]); face(C, [[x1, 0, z0], [x1, 0, z1], [x1, e, z1], [x1, r, zc], [x1, e, z0]], [1, 0, 0]);
    face(C, [[x0, 0, z1], [x1, 0, z1], [x1, e, z1], [x0, e, z1]], [0, 0, 1]); face(C, [[x0, 0, z0], [x1, 0, z0], [x1, e, z0], [x0, e, z0]], [0, 0, -1]);
    const uv = [[x0, 0], [x1, 0], [x1, 4.3], [x0, 4.3]]; for (const [z, d] of [[z0, -0.3], [z1, 0.3]]) { const y = e - 0.13; face(G("rust"), [[x0 - 0.25, y, z + d], [x1 + 0.25, y, z + d], [x1 + 0.25, r + 0.05, zc], [x0 - 0.25, r + 0.05, zc]], [0, 1, d * 2], uv); face(G("rust"), [[x0 - 0.25, y - 0.08, z + d], [x1 + 0.25, y - 0.08, z + d], [x1 + 0.25, r - 0.03, zc], [x0 - 0.25, r - 0.03, zc]], [0, -1, -d], uv); }
    for (const x of [-54.5, -50, -45.5]) box(G("steel"), WF, x - 0.35, x + 0.35, r - 0.1, r + 0.55, zc - 0.35, zc + 0.35);
  }

  // ---------------------------------------------------------------- the white storefront building
  { const top = 7.65, n = SHOP.length, seg = SHOP.map((a, i) => [a, SHOP[(i + 1) % n], i]); let u = 0;
    for (const [a, b, i] of seg) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), front = i < 30; const uv = (h0, h1) => [[u, h0], [u + L, h0], [u + L, h1], [u, h1]];
      if (front) { wall(G("stone"), a, b, 0, 0.45, 0.06); wall(G("shop"), a, b, 0.45, 2.9, 0, uv(0, 3.2)); wall(G("rib"), a, b, 3.15, 4.5, 0, uv(0, 1)); wall(G("white"), a, b, 4.5, 4.62, 0.03); wall(G("panel"), a, b, 4.62, top, 0, uv(0, 1)); wall(G("white"), a, b, top - 0.1, top + 0.06, 0.04); }
      else wall(G("panel"), a, b, 0, top, 0, uv(0, 1));
      const m = outOf(a, b); face(G("white"), [[a[0] + m[0] * 0.04, top + 0.06, a[1] + m[2] * 0.04], [b[0] + m[0] * 0.04, top + 0.06, b[1] + m[2] * 0.04], [b[0] - m[0] * 0.3, top + 0.06, b[1] - m[2] * 0.3], [a[0] - m[0] * 0.3, top + 0.06, a[1] - m[2] * 0.3]], UP); wall(G("white"), b, a, top - 0.5, top + 0.06, 0.3);
      u += L;
    }
    fan(G("roof"), SHOP, top - 0.45, UP, [-54.5, -46.5]);
    for (const [y, n2, k] of [[3.3, UP, "white"], [2.88, DN, "soffit"]]) fan(G(k), SHOP_ROOF, y, n2, [-55, -46]);
    SHOP_ROOF.slice(0, 3).forEach((a, i) => { wall(G("white"), a, SHOP_ROOF[i + 1], 2.88, 3.3); wall(G("steel"), a, SHOP_ROOF[i + 1], 2.88, 2.95, 0.02); });
    wall(G("white"), SHOP_ROOF[3], SHOP_ROOF[0], 2.88, 3.3);
    const c = lfr(SHOP_C[1], SHOP_C[2]), m = c.L / 2;                                    // doors and the sign on the cut corner
    box(G("white"), c, m - 1.15, m + 1.15, 0.1, 2.5, -0.35, -0.1, "yb"); for (const q of [-1, 0]) box(G("pane"), c, m + q * 1.03 + 0.06, m + q * 1.03 + 0.97, 0.25, 2.36, -0.12, -0.06, "b"); for (const q of [-0.1, 0.06]) box(G("steel"), c, m + q, m + q + 0.04, 0.95, 1.7, -0.06, 0, "b");
    const q0 = c(m - 2.55, 0.05), q1 = c(m + 2.55, 0.05); face(G("signShop"), [[q0[0], 5.2, q0[1]], [q1[0], 5.2, q1[1]], [q1[0], 7.05, q1[1]], [q0[0], 7.05, q0[1]]], outOf(SHOP_C[1], SHOP_C[2]), UV1.map(([u, v]) => [1 - u, v]));
    box(G("steel"), WF, -56.5, -53.4, top - 0.45, top + 0.75, -46.5, -44.3); box(G("steel"), WF, -52.8, -51.4, top - 0.45, top + 0.35, -50, -48.8); box(G("dark"), WF, -58, -57.1, top - 0.45, top + 0.1, -43, -42.1);
    for (const [x, z] of [[-60.6, -53.4], [-58.9, -55.2], [-55.2, -56], [-61.8, -46], [-61.5, -41.5]]) box(G("lamp"), WF, x - 0.12, x + 0.12, 2.84, 2.87, z - 0.12, z + 0.12, "Y");
  }

  // ---------------------------------------------------------------- Metra's yard behind, held up by a wall, with its equipment building
  { const y = 3, C = G("concrete"), e0 = TF(sAt(-40, -21), -21), e1 = TF(sAt(-27.4, -21.5), -21.5), e2 = TF(sW, -21.5);
    flat(G("gravel"), [[-41.2, -40], e0, e1, [-39.3, -27.4], [-39.3, -35.5], [-41.2, -35.5]], y); flat(G("gravel"), [[-61.5, -27.4], e1, e2, [-61.5, zS]], y);
    const f = lfr([-61.5, zS], [-61.5, -37.5]); box(C, f, 0, f.L, 0, y + 0.55, -0.35, 0, "y"); box(C, WF, -61.5, -58, 0, y + 0.55, -37.8, -37.5); box(C, WF, -41.2, xz(-40, -19.6)[0], 0, y + 0.4, -40.3, -39.98);
    face(G("fence"), [[-61.3, y + 0.5, zS], [-61.3, y + 0.5, -37.4], [-61.3, y + 2.3, -37.4], [-61.3, y + 2.3, zS]], [-1, 0, 0]); range(-37.4, zS, 3.1).forEach((z) => box(G("steel"), WF, -61.33, -61.27, y + 0.5, y + 2.35, z - 0.03, z + 0.03));
    strip(G("ballast"), range(sAt(-40, -20), sW + 0.5, 4), tW, bed, (s) => tW(s) - 2, () => y - 0.02, [-1, 1, 0]);
    face(G("grass"), [[-61.5, y, zS], [e2[0] + 1.5, y, zS], [e2[0] + 0.3, 0.02, zS + 8], [-61.5, 0.02, zS + 8]], [0, 1, 0.5]);
    strip(G("grass"), range(sW + 5, 150, 6), (s) => tW(s) - 8.8, () => 0.03, (s) => (-64.3 - TF(s, 0)[0]) / VT[0], () => 0.03, UP);   // lawn beside the bike lane
    const q = lfr([-46.9, 22.5 - 9], [-41.5, -11]), h = 3.4; box(G("white"), q, 0, q.L, y, y + h, -5.6, 0, "yY"); box(G("panel"), q, -0.3, q.L + 0.3, y + h, y + h + 0.18, -5.9, 0.3, ""); for (let s = 2.5; s < q.L - 1; s += 4.2) { box(G("glass"), q, s, s + 1.1, y + 1.1, y + 2.2, 0, 0.04, "b"); box(G("steel"), q, s + 1.6, s + 2.6, y + h + 0.14, y + h + 0.8, -3.4, -2.4); }
  }

  box(G("concrete"), WF, HUT[0], HUT[1], 4.2, 6.35, HUT[2], HUT[3]); box(G("roof"), WF, HUT[0] - 0.12, HUT[1] + 0.12, 6.35, 6.47, HUT[2] - 0.12, HUT[3] + 0.12, "");

  // ---------------------------------------------------------------- the platform
  const Q0 = ENC_N[0], Q1 = ENC_S[1];                                                    // the platform's deck; the towers stand at its ends
  strip(G("deck"), range(Q0, Q1, 5), () => -PH + 0.6, py, () => PH - 0.6, py, UP);
  for (const e of [-1, 1]) {
    const o = [VT[0] * e, 0, VT[1] * e];
    strip(G("tactile"), range(Q0, Q1, 5), () => e * (PH - 0.6), py, () => e * PH, py, UP); strip(G("concrete"), range(Q0, Q1, 5), () => e * PH, (s) => py(s) - 0.4, () => e * PH, py, o);
    strip(G("base"), range(Q0, Q1, 5), () => e * (PH - 0.35), bed, () => e * (PH - 0.35), (s) => py(s) - 0.4, o); strip(G("concrete"), range(Q0, Q1, 5), () => e * PH, (s) => py(s) - 0.4, () => e * (PH - 0.35), (s) => py(s) - 0.4, DN);
  }
  for (const s of [Q0, Q1]) face(G("concrete"), [at(TF, s, bed(s), -PH), at(TF, s, bed(s), PH), at(TF, s, py(s), PH), at(TF, s, py(s), -PH)], [US[0] * Math.sign(s), 0, US[1] * Math.sign(s)]);
  range(ENC_N[1] + 1, ENC_S[0] - 1, 3.66).forEach((s) => { for (const e of [-1, 1]) box(G("concrete"), TF, s - 0.2, s + 0.2, bed(s), py(s) - 0.4, e * PH - 0.28 - (e > 0 ? 0 : -0.0) + (e < 0 ? 0.03 : -0.03) , e * PH + (e < 0 ? 0.31 : -0.03), "yY"); });
  // the roof: a dark slab with a raised middle, a pale underside with lights
  const cy = (s) => py(s) + 3.35, R0 = ENC_N[0], R1 = ENC_S[1], rs = range(R0, R1, 5);
  strip(G("roof"), rs, () => -2.6, (s) => cy(s) + 0.34, () => -0.9, (s) => cy(s) + 0.52, [0, 1, 0]); strip(G("roof"), rs, () => 0.9, (s) => cy(s) + 0.52, () => 2.6, (s) => cy(s) + 0.34, UP); strip(G("dark"), rs, () => -0.9, (s) => cy(s) + 0.52, () => 0.9, (s) => cy(s) + 0.52, UP);
  strip(G("soffit"), rs, () => -2.6, cy, () => 2.6, cy, DN);
  for (const e of [-1, 1]) strip(G("dark"), rs, () => e * 2.6, cy, () => e * 2.6, (s) => cy(s) + 0.34, [VT[0] * e, 0, VT[1] * e]);
  for (const s of [R0, R1]) face(G("dark"), [at(TF, s, cy(s), -2.6), at(TF, s, cy(s), 2.6), at(TF, s, cy(s) + 0.34, 2.6), at(TF, s, cy(s) + 0.52, 0.9), at(TF, s, cy(s) + 0.52, -0.9), at(TF, s, cy(s) + 0.34, -2.6)], [US[0] * Math.sign(s), 0, US[1] * Math.sign(s)]);
  const inner = range(ENC_N[1] + 3.6, ENC_S[0] - 3.6, 7.6);
  inner.forEach((s, i) => {                                                             // tapered tan columns
    const y0 = py(s), y1 = cy(s), q = (h, y) => [[-h, -h * 0.75], [h, -h * 0.75], [h, h * 0.75], [-h, h * 0.75]].map(([a, b]) => at(TF, s + a, y, b)), a = q(0.62, y0), b = q(0.34, y1);
    for (let j = 0; j < 4; j++) { const k = (j + 1) % 4, m = [0, 1, 2].map((w) => (a[j][w] + a[k][w]) / 2 - at(TF, s, y0, 0)[w]); face(G(j % 2 ? "tan" : "tanB"), [a[j], a[k], b[k], b[j]], m); }
    if (i % 3 === 1) for (const e of [-1, 1]) { const o = e * 0.66, f = (sa, y) => at(TF, sa, y, o); void f; face(G("signPlat"), [at(TF, s + e * 1.7, y0 + 2.2, o), at(TF, s - e * 1.7, y0 + 2.2, o), at(TF, s - e * 1.7, y0 + 2.62, o), at(TF, s + e * 1.7, y0 + 2.62, o)], [VT[0] * e, 0, VT[1] * e], UV1); face(G("dark"), [at(TF, s + e * 1.7, y0 + 2.2, o - e * 0.03), at(TF, s - e * 1.7, y0 + 2.2, o - e * 0.03), at(TF, s - e * 1.7, y0 + 2.62, o - e * 0.03), at(TF, s + e * 1.7, y0 + 2.62, o - e * 0.03)], [-VT[0] * e, 0, -VT[1] * e]); }
  });
  range(R0 + 1.5, R1 - 1.5, 3.8).forEach((s) => { for (const e of [-1, 1]) box(G("lamp"), TF, s - 0.6, s + 0.6, cy(s) - 0.05, cy(s) - 0.005, e * 1.55 - 0.08, e * 1.55 + 0.08, "Y"); });
  const seats = [];
  inner.slice(0, -1).forEach((s, i) => { if (i % 2 === 0) { const [x, z] = TF(s + 3.8, 0); seats.push([x, py(s + 3.8), z, 0]); } else if (i % 4 === 1) box(G("dark"), TF, s + 2.4, s + 3.1, py(s), py(s) + 0.95, -0.3, 0.3, "y"); });
  for (const s of [38, 92]) {                                                           // windbreaks (assumed), glass each side of the middle
    for (const e of [-1, 1]) face(G("enclosure"), [at(TF, s, py(s) + 0.1, e * 0.95), at(TF, s + 5.2, py(s) + 0.1, e * 0.95), at(TF, s + 5.2, py(s) + 2.5, e * 0.95), at(TF, s, py(s) + 2.5, e * 0.95)], [VT[0] * e, 0, VT[1] * e], [[0, 0], [5.2, 0], [5.2, 2.6], [0, 2.6]]);
    face(G("roof"), [at(TF, s - 0.1, py(s) + 2.55, -1.1), at(TF, s + 5.3, py(s) + 2.55, -1.1), at(TF, s + 5.3, py(s) + 2.55, 1.1), at(TF, s - 0.1, py(s) + 2.55, 1.1)], UP); for (const a of [s, s + 5.2]) for (const t of [-0.95, 0.95]) box(G("dark"), TF, a - 0.05, a + 0.05, py(s), py(s) + 2.5, t - 0.05, t + 0.05);
  }

  // ---------------------------------------------------------------- each end's glazed stair enclosure and elevator tower
  const ending = ([s0, s1], north) => {
    const y0 = (s) => py(s), knee = 0.85, sm = (s0 + s1) / 2, yy = py(sm), top = cy(sm);
    for (const e of [-1, 1]) {
      box(G("white"), TF, s0, s1, bed(sm) + 0.3, yy + knee, e > 0 ? PH - 0.2 : -PH - 0.02, e > 0 ? PH + 0.02 : -PH + 0.2, "yaA");
      face(G("enclosure"), [at(TF, s0, yy + knee, e * (PH - 0.08)), at(TF, s1, yy + knee, e * (PH - 0.08)), at(TF, s1, top, e * (PH - 0.08)), at(TF, s0, top, e * (PH - 0.08))], [VT[0] * e, 0, VT[1] * e], [[0, 0], [20.8, 0], [20.8, 2.6], [0, 2.6]]);
      range(s0, s1, 5.2).forEach((s) => box(G("dark"), TF, s - 0.06, s + 0.06, yy + knee, top + 0.02, e * (PH - 0.08) - 0.09, e * (PH - 0.08) + 0.09, "yY"));
    }
    const near = north ? s1 : s0, far = north ? s0 : s1, d = north ? 1 : -1;             // near: the platform side
    face(G("enclosure"), [at(TF, near, yy, -PH + 0.1), at(TF, near, yy, PH - 0.1), at(TF, near, top, PH - 0.1), at(TF, near, top, -PH + 0.1)], [US[0] * d, 0, US[1] * d], [[0, 0], [5.2, 0], [5.2, 2.6], [0, 2.6]]);
    for (const t of [-1.1, 1.1]) box(G("dark"), TF, near - 0.07, near + 0.07, yy, top, t - 0.07, t + 0.07);
    box(G("dark"), TF, near - 0.07, near + 0.07, yy + 2.3, yy + 2.45, -1.1, 1.1, "");
    // the stairwell: dark opening, its top flight, and a railing round it (stairs rise toward the platform)
    const w0 = far + d * 3.2, w1 = far + d * 14.2, a = Math.min(w0, w1), b = Math.max(w0, w1), ty = yy + 0.03;
    face(G("base"), [at(TF, a, ty, -1.05), at(TF, b, ty, -1.05), at(TF, b, ty, 1.05), at(TF, a, ty, 1.05)], UP);
    for (let i = 0; i < 9; i++) { const q = w1 - d * i * 0.3, r = w1 - d * (i + 1) * 0.3, v = 0.29 - i * 0.027; box(G("concrete"), TF, Math.min(q, r), Math.max(q, r), ty, ty + v, -1.0, 1.0); }
    for (const t of [-1.1, 1.1]) face(G("picket"), [at(TF, a, ty, t), at(TF, b, ty, t), at(TF, b, ty + 1.1, t), at(TF, a, ty + 1.1, t)], [VT[0], 0, VT[1]], [[a, 0], [b, 0], [b, 1.1], [a, 1.1]]);
    face(G("picket"), [at(TF, w0, ty, -1.1), at(TF, w0, ty, 1.1), at(TF, w0, ty + 1.1, 1.1), at(TF, w0, ty + 1.1, -1.1)], [US[0], 0, US[1]], [[0, 0], [2.2, 0], [2.2, 1.1], [0, 1.1]]);
    // benches with heaters over them
    for (const t of [-1.95, 1.7]) box(G("wood"), TF, near - d * 4.6 - 1.1, near - d * 4.6 + 1.1, yy + 0.38, yy + 0.48, t, t + 0.3, "");
    box(G("dark"), TF, near - d * 4.6 - 1, near - d * 4.6 + 1, top - 0.45, top - 0.3, -0.2, 0.2, "");
    // the elevator tower: folded tan panels, two rows
    const e0 = north ? P0 : s1, e1 = north ? s0 : P1, TH = yy + 4.75, yb = bed(sm) - 0.1, hw = 2.22, rg = [[e0, -hw], [e1, -hw], [e1, hw], [e0, hw]].map(([s, t]) => TF(s, t));
    if (cross([rg[1][0] - rg[0][0], 0, rg[1][1] - rg[0][1]], [rg[2][0] - rg[1][0], 0, rg[2][1] - rg[1][1]])[1] > 0) rg.reverse();   // clockwise from above
    rg.forEach((p, i) => {
      const f = lfr(p, rg[(i + 1) % 4]), n = 3, w = f.L / n, m = outOf(p, rg[(i + 1) % 4]), P = (s, y, o) => { const q = f(s, o); return [q[0], y, q[1]]; }, lv = [yb, yb + (TH - yb) * 0.3, yb + (TH - yb) * 0.78, TH];
      for (let j = 0; j < n; j++) for (let r = 0; r < 3; r++) {                            // each panel folds along a slanting line
        const l = j * w, h = l + w, a0 = lv[r], b0 = lv[r + 1], k = ((i * 7 + j * 5 + r * 3) % 4) / 10 + 0.22, z0 = l + w * k, z1 = l + w * (1 - k), o = 0.13, end0 = r === 0 ? 0.02 : o, end1 = r === 2 ? 0.02 : o;
        face(G("tan"), [P(l, a0, 0), P(z0, a0, end0), P(z1, b0, end1)], m); face(G("tanB"), [P(l, a0, 0), P(z1, b0, end1), P(l, b0, 0)], m); face(G("tanB"), [P(z0, a0, end0), P(h, a0, 0), P(z1, b0, end1)], m); face(G("tan"), [P(h, a0, 0), P(h, b0, 0), P(z1, b0, end1)], m);
      }
    });
    face(G("roof"), rg.map(([x, z]) => [x, TH - 0.08, z]), UP); rg.forEach((p, i) => { const f = lfr(p, rg[(i + 1) % 4]); box(G("tanB"), f, 0, f.L, TH - 0.1, TH + 0.06, -0.2, 0.03, "y"); });
    face(G("steel"), [at(TF, (north ? s0 : s1) + d * 0.18, yy, -0.6), at(TF, (north ? s0 : s1) + d * 0.18, yy, 0.6), at(TF, (north ? s0 : s1) + d * 0.18, yy + 2.15, 0.6), at(TF, (north ? s0 : s1) + d * 0.18, yy + 2.15, -0.6)], [US[0] * d, 0, US[1] * d]);
  };
  ending(ENC_N, true); ending(ENC_S, false);

  // ---------------------------------------------------------------- wires: bridges over the tracks, a contact and a carrier wire each
  const gan = [[-62, -14.5], [sAt(-50.5, -8), -20.7], [sAt(34, -5), -14.6], [sAt(112.5, -5), -14.2], [S1 - 6, -11.8]], wy = (s) => bed(s) + RAIL + 6.1, ST = G("steel");
  gan.forEach(([s, t0], k) => {
    const y = wy(s) + 1.7, h = 0.8, t1 = 6.45; const mast = (t) => { box(ST, TF, s - 0.17, s + 0.17, k === 1 && t < -19 ? 0 : bed(s), y + h + 0.1, t - 0.17, t + 0.17); box(G("concrete"), TF, s - 0.45, s + 0.45, k === 1 && t < -19 ? 0 : bed(s), (k === 1 && t < -19 ? 0 : bed(s)) + 0.3, t - 0.45, t + 0.45); };
    for (const t of k === 1 ? [t0, -11.3, t1] : [t0, t1]) mast(t);
    const q = (t, yy, ds) => at(TF, s + ds, yy, t);
    for (const ds of [-0.2, 0.2]) { beam(ST, q(t0, y, ds), q(t1, y, ds), 0.1); beam(ST, q(t0, y + h, ds), q(t1, y + h, ds), 0.1); const n = Math.round((t1 - t0) / 1.5); for (let i = 0; i < n; i++) { const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n; beam(ST, q(a, i % 2 ? y : y + h, ds), q(b, i % 2 ? y + h : y, ds), 0.07); } }
    beam(ST, q(t1, y + 0.1, 0), q(ELECTRIC[3](s) + 1, y + 0.1, 0), 0.09); beam(ST, q(t1, y + h, 0), q(ELECTRIC[3](s) + 0.8, y + 0.14, 0), 0.06);
    for (const F of ELECTRIC) { box(G("wood"), TF, s - 0.05, s + 0.05, wy(s) + 1.32, y, F(s) - 0.05, F(s) + 0.05); beam(ST, q(F(s) - 0.8, wy(s) + 0.45, 0), q(F(s), wy(s) + 0.08, 0), 0.04); beam(ST, q(F(s) - 0.8, wy(s) + 0.45, 0), q(F(s) - 0.8, y, 0), 0.05); }
  });
  const spans = [S0, ...gan.map((g) => g[0]), S1];
  for (const F of ELECTRIC) for (let i = 0; i < spans.length - 1; i++) {
    const [a, b] = [spans[i], spans[i + 1]], ss = range(a, b, 8), full = i > 0 && i < spans.length - 2, sag = (s) => wy(s) + 1.32 - (full ? 0.85 * (1 - (2 * (s - a) / (b - a) - 1) ** 2) : 0);
    for (let j = 0; j < ss.length - 1; j++) { const p = ss[j], q = ss[j + 1]; wire(G("wires"), at(TF, p, wy(p), F(p)), at(TF, q, wy(q), F(q))); wire(G("wires"), at(TF, p, sag(p), F(p)), at(TF, q, sag(q), F(q))); if (j) beam(G("wires"), at(TF, p, wy(p), F(p)), at(TF, p, sag(p), F(p)), 0.03); }
  }

  // ---------------------------------------------------------------- the campus headhouse, tunnel, walkway and bike lane
  { const [a, b, c, d] = CAMPUS, h = 3.9, mid = (a + b) / 2;
    box(G("concrete"), TF, a - 0.3, b + 0.3, 0, 0.14, c - 0.3, d + 0.3); box(G("white"), TF, a, b, 0.1, 0.75, c, d, "yY");
    for (const [p, q] of [[[b, c], [a, c]], [[a, c], [a, d]], [[a, d], [b, d]], [[b, d], [b, c]]]) { const P = TF(...p), Q = TF(...q), L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), n = [(P[0] + Q[0]) / 2 - TF(mid, (c + d) / 2)[0], 0, (P[1] + Q[1]) / 2 - TF(mid, (c + d) / 2)[1]], k = Math.round(L / 1.3) * 1.3; face(G("enclosure"), [[P[0], 0.75, P[1]], [Q[0], 0.75, Q[1]], [Q[0], h, Q[1]], [P[0], h, P[1]]], n, [[0, 0], [k, 0], [k, 2.6], [0, 2.6]]); }
    for (const s of [a, b]) for (const t of [c, d]) box(G("tan"), TF, s - 0.28, s + 0.28, 0.1, h, t - 0.28, t + 0.28);
    box(G("dark"), TF, a - 1.1, b + 1.1, h, h + 0.36, c - 1.6, d + 0.7, ""); box(G("roof"), TF, a + 0.6, b - 0.6, h + 0.3, h + 0.56, c + 0.6, d - 0.6); box(G("deck"), TF, a + 0.06, b - 0.06, 0.13, 0.17, c + 0.06, d - 0.06);
    box(G("base"), TF, mid - 1.3, mid + 1.3, 0.16, 2.6, c - 0.12, c + 0.02, "yB"); for (const s of [mid - 1.2, mid + 0.05]) box(G("pane"), TF, s, s + 1.15, 0.22, 2.5, c - 0.17, c - 0.11, "yB");
    face(G("signDark"), [at(TF, mid - 1.7, h + 0.04, c - 1.63), at(TF, mid + 1.7, h + 0.04, c - 1.63), at(TF, mid + 1.7, h + 0.33, c - 1.63), at(TF, mid - 1.7, h + 0.33, c - 1.63)], [-VT[0], 0, -VT[1]], UV1);
    for (const s of [a + 2, b - 2]) box(G("wood"), TF, s - 0.8, s + 0.8, 0.55, 0.65, d - 1.4, d - 0.9, "");
    const w = 2.1; box(G("white"), TF, mid - w, mid + w, 0.02, 0.8, d, -19, "yYa".replace("a", "") + "b"); for (const e of [-1, 1]) face(G("enclosure"), [at(TF, mid + e * w * 0.98, 0.8, d), at(TF, mid + e * w * 0.98, 0.8, -20), at(TF, mid + e * w * 0.98, 3.2, -20), at(TF, mid + e * w * 0.98, 3.2, d)], [US[0] * e, 0, US[1] * e], [[0, 0], [11.7, 0], [11.7, 2.6], [0, 2.6]]);
    box(G("dark"), TF, mid - w - 0.3, mid + w + 0.3, 3.2, 3.5, d + 0.72, -15.5, "");           // the covered way into the bank
    box(G("concrete"), TF, mid - w - 1.1, mid + w + 1.1, 0, 4.0, -20.6, -20, "y"); box(G("base"), TF, mid - 1.5, mid + 1.5, 0.1, 2.9, -20.68, -20.58, "yB");
    // walkway and bike lane side by side, from the storefront to the headhouse and on to its door
    const e = TF(a - 1, c + 1.2), f = [-67, -38], band = (T, o0, o1, y) => { const g = lfr(f, e); face(T, [g(0, o0), g(g.L, o0), g(g.L, o1), g(0, o1)].map(([x, z]) => [x, y, z]), UP); };
    band(W, -4.4, -1.2, 0.07); band(G("bike"), -0.7, 2, 0.06); band(G("grass"), -1.2, -0.7, 0.05); band(G("stripe"), 0.6, 0.72, 0.075); band(G("grass"), 2, 2.9, 0.05);
    const pad = [TF(a - 1, c - 3.6), TF(b + 1, c - 3.6), TF(b + 1, c - 0.32), TF(a - 1, c - 0.32)]; flat(W, pad, 0.085);
    flat(W, [[-69, -57], [-65.5, -58.6], [-65.5, -36], [-69, -36]], 0.085);
    const g = lfr(f, e); for (let s = 7; s < g.L - 6; s += 13) { const [x, z] = g(s, 2.45); box(G("dark"), WF, x - 0.06, x + 0.06, 0, 4.4, z - 0.06, z + 0.06); box(G("dark"), WF, x - 0.09, x + 0.8, 4.4, 4.48, z - 0.14, z + 0.14, ""); box(G("lamp"), WF, x + 0.1, x + 0.74, 4.36, 4.39, z - 0.1, z + 0.1, "Y"); }
    for (let i = 0; i < 5; i++) { const p = TF(b - 0.4 - i * 0.85, c - 2.9); for (const [q, y0, y1] of [[-0.35, 0.08, 0.85], [0.35, 0.08, 0.85]]) box(G("steel"), WF, p[0] - 0.03, p[0] + 0.03, y0, y1, p[1] + q - 0.03, p[1] + q + 0.03); box(G("steel"), WF, p[0] - 0.03, p[0] + 0.03, 0.85, 0.91, p[1] - 0.38, p[1] + 0.38, ""); }
  }

  // ---------------------------------------------------------------- instanced parts
  const V3 = (v) => new THREE.Float32BufferAttribute(v, 3);
  const geoOf = (T) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", V3(T.p)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.u, 2)); if (T.n) g.setAttribute("normal", V3(T.n)); else g.computeVertexNormals(); return g; };
  let tris = 0; const TURN = -Math.atan2(US[1], US[0]);                                 // a part's x runs along s
  const inst = (name, m, T, list) => { const im = new THREE.InstancedMesh(geoOf(T), M[m], list.length), o = new THREE.Object3D(); list.forEach(([x, y, z, r = 0, k = 1], i) => { o.position.set(x, y, z); o.rotation.set(0, r, 0); o.scale.setScalar(k); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.name = `metra-95th-csu-${name}`; group.add(im); tris += T.p.length / 9 * list.length; };
  const part = (f) => { const T = T0(); f(T); return T; };
  inst("ties", "ties", part((T) => box(T, WF, -0.115, 0.115, 0, 0.11, -1.3, 1.3)), tie.map((p) => [p[0], p[1], p[2], TURN]));
  inst("columns", "viaduct", part((T) => { const N = 14, r = [[0, 0.4], [1.75, 0.37], [2.12, 0.62]]; for (let i = 0; i < N; i++) { const a = 2 * Math.PI * i / N, b = 2 * Math.PI * (i + 1) / N; for (let j = 0; j < 2; j++) { const [y0, r0] = r[j], [y1, r1] = r[j + 1]; face(T, [[Math.cos(a) * r0, y0, Math.sin(a) * r0], [Math.cos(b) * r0, y0, Math.sin(b) * r0], [Math.cos(b) * r1, y1, Math.sin(b) * r1], [Math.cos(a) * r1, y1, Math.sin(a) * r1]], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]); } } }), cols);
  inst("benches", "wood", part((T) => { box(T, WF, -1.1, 1.1, 0.4, 0.48, -0.42, 0.42, ""); for (const x of [-0.85, 0.85]) box(T, WF, x - 0.05, x + 0.05, 0, 0.4, -0.35, 0.35, "yY"); }), seats.map((p) => [p[0], p[1], p[2], TURN]));
  // trees and shrubs: overlapping blobs with smooth normals
  const leaves = (n, R, h, r0, seed) => {
    const T = { p: [], u: [], n: [] }, r = rng(seed), g = new THREE.IcosahedronGeometry(1, 1), pos = g.attributes.position;
    for (let i = 0; i < n; i++) { const a = i * 2.4, k = Math.sqrt((i + 0.5) / n), y = h + (r() - 0.4) * R * 1.3 * (1.15 - k * 0.55), cx = Math.cos(a) * k * R * 0.72, cz = Math.sin(a) * k * R * 0.72, s = r0 * (0.8 + r() * 0.5);
      for (let j = 0; j < pos.count; j++) { const v = [pos.getX(j), pos.getY(j), pos.getZ(j)], w = s * (1 + 0.16 * Math.sin(v[0] * 5 + i) * Math.cos(v[2] * 4 - i)); T.p.push(cx + v[0] * w, y + v[1] * w * 0.85, cz + v[2] * w); T.u.push(0, 0); T.n.push(...unit([v[0] + cx / R * 0.8, v[1] + 0.35, v[2] + cz / R * 0.8])); } }
    return T;
  };
  const tr = rng(41), trees = [];
  for (let z = -30; z < 66; z += 12) trees.push([-70.6, 0, z + tr() * 2, tr() * 6, 0.75 + tr() * 0.3]);
  for (let s = 6; s < 196; s += 8.5) trees.push([...((p) => [p[0], 0.4, p[1]])(TF(s, tE(s) + 6.6 + tr() * 1.6)), tr() * 6, 0.8 + tr() * 0.55]);
  for (let s = 62; s < 196; s += 15) if (Math.abs(s - 128) > 12) trees.push([...((p) => [p[0], 0, p[1]])(TF(s, tW(s) - 9.6 - tr() * 2)), tr() * 6, 0.75 + tr() * 0.35]);
  inst("tree-trunks", "bark", part((T) => { beam(T, [0, 0, 0], [0.05, 3.2, 0.03], 0.2); for (const [x, z] of [[0.9, 0.3], [-0.7, 0.6], [0.1, -1]]) beam(T, [0.05, 2.8, 0.03], [x, 4.8, z], 0.1); }), trees);
  inst("tree-crowns", "leaf", leaves(11, 2.5, 5.2, 1.05, 5), trees.filter((_, i) => i % 2 === 0)); inst("tree-crowns-b", "leafB", leaves(11, 2.3, 5.3, 1.05, 9), trees.filter((_, i) => i % 2));

  // ---------------------------------------------------------------- one mesh per material
  for (const [name, T] of Object.entries(B)) { if (!T.p.length) continue; const m = new THREE.Mesh(geoOf(T), M[name]); m.name = `metra-95th-csu-${name}`; if (M[name].transparent) m.renderOrder = 2; group.add(m); tris += T.p.length / 9; }
  const used = new Set(); group.traverse((o) => { if (o.isMesh) used.add(o.material.name || o.material.uuid); });
  for (const [k, m] of Object.entries(M)) m.name = `metra-95th-csu-${k}`;
  group.userData = { triangles: Math.round(tris), materials: used.size, parking };
  return group;
}
