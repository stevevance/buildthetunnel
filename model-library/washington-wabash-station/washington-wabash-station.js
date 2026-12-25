/*
 * Washington/Wabash station on the CTA's Loop elevated, over Wabash Ave between Washington and Madison Streets, Chicago. The station that
 * opened on August 31, 2017 (EXP for the Chicago Department of Transportation), as it stands in 2026: two side platforms under white ribbed
 * canopies that rise and fall like wings, the mezzanine under them, street stairs, exit stairs, escalator and elevators, and the stretch
 * of elevated structure that carries them. For Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round WASHINGTON_WABASH_STATION_CENTRE, x east, y up, z south; the group is placed at the centre's offset from
 * "origin". y = 0 is Wabash Ave, about 181.1 m NAVD88. The line runs 1.58 degrees off north here, so everything is built in a straight frame
 * (u across, east of the middle of the tracks; v along, south) and that frame is turned once.
 *
 * MEASURED
 *   - Heights: 2022 Cook County LiDAR. Top of rail 7.15 m, platforms 8.2 m; the canopies' valley 11.85 m, their track edge waving from 12.3 to
 *     14.1 m and their street edge from 11.85 to 12.8 m (HIN and HOUT below); elevators 13.4 m; stair covers.
 *   - Plan: OpenStreetMap (elevators, stairs, mezzanine passages) and the aerial (canopy edges, platform edges, ribs about 1.2 m apart, the
 *     girder between the tracks). OpenStreetMap lies about 1.5 m west and 0.8 m north of both; the model keeps OpenStreetMap's frame.
 *   - Mezzanine's underside: 3.96 m, from the posted 13 ft 0 in clearance.
 * SCALED FROM PHOTOS: ribs' depth, posts, slatted fences, stair covers, girder depths, the elevators' screens.
 * ASSUMED: bents' places, columns' distance from the tracks, track centers, walls round the mezzanine, stair widths, wear.
 * LEFT OUT: signs, screens, lettering, advertising, trains, people, interiors, and the stairs from the mezzanine up to the platforms.
 *
 * Replaces OpenStreetMap ways 1175853280, 1175853281 (canopies), 1176666066 and 1176666067 (elevators). Sources: washington-wabash-station.md.
 *
 *   import { buildWashingtonWabashStation } from "./washington-wabash-station.js";
 *   scene.add(buildWashingtonWabashStation({ THREE, origin }));     // needs a browser: the textures are painted on canvases
 */
export const WASHINGTON_WABASH_STATION_CENTRE = [-87.6261, 41.8826];
export const WASHINGTON_WABASH_STATION_BBOX = [-87.626358, 41.881778, -87.626050, 41.883138];   // west, south, east, north

const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const shift = (o) => [(WASHINGTON_WABASH_STATION_CENTRE[0] - o[0]) * kx(o[1]), (o[1] - WASHINGTON_WABASH_STATION_CENTRE[1]) * KY];

// The OpenStreetMap buildings this model replaces, in local metres: the west and east canopies, then the west and east elevators
const RINGS = [
  [[-12.07, -47.34], [-9.66, 74.45], [-13.7, 74.55], [-15.93, 74.59], [-16.05, 68.52], [-17.54, 7.3], [-17.78, -4.0], [-17.79, -5.83], [-17.79, -7.29], [-17.81, -8.83], [-17.82, -10.39], [-17.89, -13.86], [-18.03, -20.49], [-18.22, -40.76], [-18.27, -47.19], [-17.5, -47.22], [-16.44, -47.24]],
  [[-7.79, -47.33], [-1.81, -47.43], [-1.62, -41.22], [-1.59, -39.41], [-1.56, -37.56], [-1.52, -35.8], [-1.49, -33.97], [-1.4, -31.22], [-1.23, -24.27], [-0.89, -10.76], [-0.7, -3.64], [-0.64, 3.82], [-0.61, 7.31], [0.9, 68.47], [1.04, 74.21], [-0.04, 74.23], [-1.15, 74.26], [-5.3, 74.35]],
  [[-17.82, -10.39], [-17.81, -8.83], [-17.79, -7.29], [-17.79, -5.83], [-17.78, -4.0], [-20.73, -3.98], [-20.75, -7.26], [-20.78, -10.36], [-19.11, -10.37]],
  [[-1.62, -41.22], [0.53, -41.25], [0.61, -37.6], [0.67, -34.01], [-1.49, -33.97], [-1.52, -35.8], [-1.56, -37.56], [-1.59, -39.41]],
];
export function washingtonWabashStationBuildingFootprints(origin = WASHINGTON_WABASH_STATION_CENTRE) {
  const [sx, sz] = shift(origin); return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [+(x + sx).toFixed(2), +(z + sz).toFixed(2)]));
}

const TURN = 0.0275, AXIS0 = -8.94;                                          // the line's turn (radians) and its x at z = 0
const N = -59, S = 84;                                                       // the ends of the track structure, v
const RAIL = 7.15, PLAT = 8.2, MEZZ = 4.25;                                  // top of rail, platforms, mezzanine floor
const TRACK = 1.8, EDGE = 3.1, OUT = 8.4;                                    // from the middle: tracks, platforms' edges, their outer sides
const P0 = -50.3, P1 = 74.6, P2 = 80.8;                                      // the platforms' north end, the canopies' south end, the platforms' south end
const BENTS = [-58.6, -43, -32, -23, -14.1, 1.6, 18.2, 31.5, 45, 65, 74, 83.6], COLUMN = 6.2;
const CROSS = [[-40.9, -34.3], [-10.6, -4.2]], M0 = -48.6, M1 = 7.3;         // the mezzanine's two passages under the tracks, and its ends
/*
 * The canopies' waves, read from the LiDAR every few metres as [v, height]: the edge over the tracks (HIN) and the edge over the street
 * (HOUT), west then east. The street edge is high where the track edge is low. REACH is how near the track edge comes to the middle.
 */
const C0 = -47.2, C1 = 74.3, SPINE = 6.1, VALLEY = 11.85, TIP = 8.5;
const HIN = [
  [[-48, 12.6], [-39, 13.1], [-33, 13.8], [-28, 14.05], [-23, 13.4], [-16, 12.7], [-9.5, 12.3], [-2, 12.5], [3.5, 13.3], [8.5, 13.9], [13.5, 14.05], [18.5, 13.6], [24, 13.1], [30, 12.6], [35, 12.35], [42, 12.7], [50, 13.1], [57, 13.4], [65, 13.1], [75, 12.5]],
  [[-48, 12.5], [-41, 13.2], [-35, 13.8], [-29.5, 14.1], [-25, 14.0], [-20, 13.4], [-13, 12.6], [-7, 12.4], [-1, 12.5], [4, 13.0], [8.5, 13.6], [14, 13.95], [18.5, 13.85], [24, 13.3], [30, 12.7], [36, 12.4], [42, 12.75], [50, 13.2], [57, 13.4], [64, 13.25], [75, 12.6]],
];
const HOUT = [
  [[-48, 12.4], [-39, 12.0], [-28, 11.95], [-21, 12.05], [-12, 12.55], [-5, 12.55], [2, 12.15], [10, 11.95], [17, 12.0], [25, 12.35], [35, 12.8], [42, 12.45], [50, 12.1], [60, 12.0], [68, 12.2], [75, 12.7]],
  [[-48, 12.3], [-39, 11.98], [-28, 11.92], [-20, 12.05], [-12, 12.4], [-5, 12.5], [2, 12.15], [10, 12.0], [20, 12.12], [28, 12.55], [35, 12.8], [41, 12.5], [48, 12.2], [57, 12.02], [65, 12.12], [75, 12.55]],
];
const REACH = [
  [[-48, 2.15], [-30, 1.65], [-10, 1.8], [12, 1.8], [30, 1.95], [57, 2.45], [75, 2.2]],
  [[-48, 1.75], [-28, 1.3], [-8, 1.55], [14, 1.4], [30, 1.85], [57, 2.5], [75, 2.3]],
];
// a smooth curve through the points of a table (cubic, with no overshoot at the highs and lows)
const along = (T, v) => {
  let i = 0; while (i < T.length - 2 && v > T[i + 1][0]) i++;
  const sl = (k) => (T[k + 1][1] - T[k][1]) / (T[k + 1][0] - T[k][0]), tan = (k) => { if (k < 1 || k > T.length - 2) return 0; const a = sl(k - 1), b = sl(k); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  const [x0, y0] = T[i], [x1, y1] = T[i + 1], h = x1 - x0, t = Math.min(1, Math.max(0, (v - x0) / h)), t2 = t * t, t3 = t2 * t;
  return y0 * (2 * t3 - 3 * t2 + 1) + h * tan(i) * (t3 - 2 * t2 + t) + y1 * (3 * t2 - 2 * t3) + h * tan(i + 1) * (t3 - t2);
};
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };   // seeded, 0 to 1

export function buildWashingtonWabashStation({ THREE, origin = WASHINGTON_WABASH_STATION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "washington-wabash-station";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const line = new THREE.Group(); line.name = "line"; line.position.x = AXIS0; line.rotation.y = TURN; root.add(line);
  const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

  /* ---- textures ---- */
  const tex = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const speck = (g, w, h, n, seed, rgb, a, r) => { for (let i = 0; i < n; i++) { g.fillStyle = "rgba(" + rgb + "," + a * rnd(i, seed) + ")"; g.beginPath(); g.ellipse(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, (0.2 + rnd(i, seed + 3)) * r * w, (0.2 + rnd(i, seed + 4)) * r * h, 0, 0, 7); g.fill(); } };
  const wear = (base, seed) => tex(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 80, seed, "255,240,220", 0.06, 0.06); speck(g, w, h, 80, seed + 7, "40,24,16", 0.08, 0.05); });
  const plate = (base, dark, light, seed) => tex(512, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 50, seed, "255,225,195", 0.12, 0.08); speck(g, w, h, 40, seed + 9, "30,16,10", 0.2, 0.06); for (let i = 0; i < 4; i++) { g.fillStyle = dark; g.fillRect(i * 128, 0, 9, h); g.fillStyle = light; g.fillRect(i * 128 + 9, 0, 4, h); for (let y = 8; y < h; y += 11) { g.fillStyle = dark; g.fillRect(i * 128 + 18, y, 3, 3); g.fillRect(i * 128 + 120, y, 3, 3); g.fillRect(i * 128 + 68, y, 3, 3); } } });
  const planks = (r0, seed) => tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = r0 + rnd(i, seed) * 30; g.fillStyle = "rgb(" + (v | 0) + "," + (v * 0.86 | 0) + "," + (v * 0.7 | 0) + ")"; g.fillRect(i * 32, 0, 32, h); g.fillStyle = "#4c3e32"; g.fillRect(i * 32, 0, 2, h); for (let k = 0; k < 9; k++) { g.fillStyle = "rgba(56,42,30,.2)"; g.fillRect(i * 32 + 3 + rnd(i, k) * 26, rnd(k, i) * h, 2, 30 + rnd(k, i + 9) * 90); } } });

  // one canopy panel between two ribs: white printed lines on clear glass, closer together toward one corner (x along the platform, y out along the rib)
  const frit = tex(64, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "rgba(226,232,232,.5)"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(247,248,245,.62)"; for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 5); g.fillStyle = "rgba(247,248,245,.45)"; g.beginPath(); g.moveTo(0, h); g.lineTo(w, h); g.lineTo(0, 0); g.fill(); });
  // the mezzanine's walls: horizontal metal slats between uprights
  const slats = tex(256, 256, (g, w, h) => { g.fillStyle = "#74777a"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = "#a9abab"; g.fillRect(0, y, w, 9); g.fillStyle = "#c6c7c5"; g.fillRect(0, y, w, 2); } g.fillStyle = "#8d8f90"; g.fillRect(0, 0, 10, h); });

  /* ---- materials, all matte ---- */
  const M = {}, mat = (name, color, map = null, metres = 1, extra = {}) => { M[name] = new THREE.MeshStandardMaterial({ color, map, roughness: 0.85, metalness: 0, ...extra }); M[name].name = name; M[name].userData.metres = metres; };
  const TWO = { side: THREE.DoubleSide };
  const GLOW = { emissive: 0xf0ece0, emissiveIntensity: 0.12 };                 // white steel and glass pick up light from below
  mat("rib", 0xf2f1ea, null, 1, GLOW); mat("white", 0xeae8df, null, 1, GLOW); mat("slat", 0xe6e4da); mat("panel", 0xffffff, frit, 1, { transparent: true, depthWrite: false, roughness: 0.6, ...TWO, ...GLOW });
  mat("brown", 0xffffff, wear("#5a3a32", 81)); mat("plate", 0xffffff, plate("#5a3a32", "#402923", "#74524a", 31), 4.8);
  mat("deck", 0xffffff, wear("#c3b8a6", 41), 1.1); mat("soffit", 0xffffff, wear("#a9a599", 45), 3); mat("tactile", 0x3f8fd0);
  mat("walk", 0xffffff, planks(142, 71), 1.6); mat("ties", 0xffffff, wear("#6d5d4e", 121)); mat("rail", 0x9a8f84); mat("third", 0x6e655c);
  mat("slats", 0xffffff, slats, 1.6); mat("cover", 0xffffff, wear("#e4e6e2", 55), 2); mat("glass", 0xa9bbbd, null, 1, { transparent: true, opacity: 0.6, depthWrite: false, roughness: 0.6, ...TWO });
  mat("concrete", 0xffffff, wear("#b4ab9c", 131)); mat("tread", 0x8d8378); mat("lift", 0xb2bfc1); mat("lift-roof", 0xd5d6d0); mat("steel", 0xa7a9a7);

  /* ---- two ways of drawing: merged faces with textures laid out in metres, and one instanced box per material ---- */
  const G = {}, I = {}, LAMPS = [];
  // a flat polygon; "out" is roughly the way it faces, "uv" turns a corner into metres along and up the texture
  const poly = (m, pts, out, uv) => {
    const g = (G[m] ??= { p: [], n: [], u: [] }), n = pts[1].clone().sub(pts[0]).cross(pts[2].clone().sub(pts[0])).normalize(), flip = n.dot(out) < 0, s = M[m].userData.metres; if (flip) n.negate();
    for (let i = 1; i < pts.length - 1; i++) for (const q of flip ? [pts[0], pts[i + 1], pts[i]] : [pts[0], pts[i], pts[i + 1]]) { const [a, b] = uv(q); g.p.push(q.x, q.y, q.z); g.n.push(n.x, n.y, n.z); g.u.push(a / s, b / s); }
  };
  const put = (m, mx) => (I[m] ??= []).push(mx);
  const box = (m, x0, x1, y0, y1, z0, z1) => put(m, new THREE.Matrix4().makeScale(Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0)).setPosition((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  const post = (m, x, z, y0, y1, w, d = w) => box(m, x - w / 2, x + w / 2, y0, y1, z - d / 2, z + d / 2);
  const bar = (m, a, b, w, h = w) => {                                       // a box from a to b, w wide and h high
    const d = b.clone().sub(a), L = d.length(); d.normalize(); const side = Math.abs(d.y) > 0.999 ? V(0, 0, 1) : d.clone().cross(UP).normalize(), top = side.clone().cross(d);
    put(m, new THREE.Matrix4().makeBasis(d.multiplyScalar(L), top.multiplyScalar(h), side.multiplyScalar(w)).setPosition(a.clone().add(b).multiplyScalar(0.5)));
  };
  const deck = (m, u0, u1, v0, v1, y, t = 0.12, under = "brown") => { poly(m, [V(u0, y, v0), V(u1, y, v0), V(u1, y, v1), V(u0, y, v1)], UP, (p) => [p.z, p.x]); box(under, u0, u1, y - t - 0.01, y - 0.01, v0, v1); };
  // a roof plane and its dark underside; ribs run up the slope: "along" is the axis the eave follows
  const roof = (m, pts, along = "z") => { const o = along === "z" ? "x" : "z"; poly(m, pts, UP, (p) => [p[along], p[o]]); poly("soffit", pts.map((p) => V(p.x, p.y - 0.09, p.z)), V(0, -1, 0), (p) => [p[along], p[o]]); };
  // a plate girder along the line: two riveted faces and two flanges
  const girder = (m, flange, u, v0, v1, y0, y1, fl = 0.3) => { for (const s of [-1, 1]) { const x = u + s * 0.04; poly(m, [V(x, y0, v0), V(x, y0, v1), V(x, y1, v1), V(x, y1, v0)], V(s, 0, 0), (p) => [p.z, (p.y - y0) / (y1 - y0) * M[m].userData.metres]); } for (const y of [y0, y1 - 0.06]) box(flange, u - fl / 2, u + fl / 2, y, y + 0.06, v0, v1); for (const v of [v0 + 0.02, v1 - 0.02]) box(flange, u - 0.06, u + 0.06, y0, y1, v - 0.02, v + 0.02); };
  // a white railing from a to b, both on the floor or a slope: posts, a hand rail, a foot rail and upright bars
  const railing = (a, b, gap = 0.5) => { const L = a.distanceTo(b); if (L < 0.2) return; const n = Math.max(1, Math.round(L / gap)); for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n), w = i % 4 ? 0.035 : 0.07; post("slat", p.x, p.z, p.y + 0.02, p.y + 1.06, w); } for (const h of [0.14, 1.08]) bar("slat", a.clone().setY(a.y + h), b.clone().setY(b.y + h), 0.06, 0.06); };
  /*
   * The slatted fence round the platforms and the mezzanine: flat white uprights that lean out by turns, so the whole band swells and
   * narrows along the street. "out" is the way it faces; "drop" is how far it hangs below the floor.
   */
  const fence = (a, b, out, top = 1.3, drop = 0.3, gap = 0.26) => {
    const L = a.distanceTo(b); if (L < 0.3) return; const n = Math.round(L / gap), wave = (p) => 0.1 + 0.09 * Math.sin((p.x + p.z) * 0.32);
    for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n), w = wave(p), hi = top + 0.12 * Math.sin((p.x + p.z) * 0.32 + 1); bar("slat", p.clone().addScaledVector(out, 0.05).setY(p.y - drop), p.clone().addScaledVector(out, 0.05 + w).setY(p.y + hi), 0.05, 0.1); }
    for (const h of [0.1, 1.02]) bar("white", a.clone().setY(a.y + h), b.clone().setY(b.y + h), 0.07, 0.08);
  };

  /* ---- tracks: ties, running rails, guard timbers, third rails, and the plank walks ---- */
  for (let v = N + 0.25; v < S - 0.1; v += 0.66) for (const s of [-1, 1]) box("ties", s * 0.52, s * 2.95, RAIL - 0.37, RAIL - 0.17, v - 0.11, v + 0.11);
  for (const s of [-1, 1]) {
    for (const r of [-0.7525, 0.7525]) { const u = s * TRACK + r; box("rail", u - 0.065, u + 0.065, RAIL - 0.17, RAIL - 0.12, N, S); box("rail", u - 0.035, u + 0.035, RAIL - 0.12, RAIL, N, S); }
    for (const r of [-1.0, 1.02]) box("ties", s * (TRACK + r) - 0.07, s * (TRACK + r) + 0.07, RAIL - 0.17, RAIL - 0.03, N, S);
    box("third", s * 0.61 - 0.05, s * 0.61 + 0.05, RAIL - 0.17, RAIL + 0.12, N + 0.4, S - 0.4); deck("walk", s * TRACK - 0.28, s * TRACK + 0.28, N, S, RAIL - 0.09, 0.07, "ties");
  }
  // the walk between the tracks stops at the plate girder that rises there, over the south passage
  const G0 = -14.1, G1 = 1.6; for (const [a, b] of [[N, G0 - 0.1], [G1 + 0.1, S]]) deck("walk", -0.42, 0.42, a, b, RAIL - 0.09, 0.08, "ties");
  girder("plate", "brown", 0, G0, G1, 6.0, 8.0, 0.42);

  /* ---- the structure: plate girders under the rails, shallow where the passages cross, on cross girders and two street columns ---- */
  const LY0 = 5.55, LY1 = RAIL - 0.4, stops = [N, ...BENTS, S];
  for (const u of [-2.55, -1.05, 1.05, 2.55]) for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1] + (i > 1 ? 0.16 : 0), b = stops[i] - (i < stops.length - 1 ? 0.16 : 0), c = CROSS.find(([p, r]) => a < p && b > r);
    if (b - a < 0.4) continue; if (!c) { girder("plate", "brown", u, a, b, LY0, LY1, 0.26); continue; }
    girder("plate", "brown", u, a, c[0], LY0, LY1, 0.26); girder("plate", "brown", u, c[1], b, LY0, LY1, 0.26); box("brown", u - 0.13, u + 0.13, LY1 - 0.24, LY1, c[0], c[1]);
  }
  for (const v of BENTS) {
    const mezz = v > M0 && v < M1, w = mezz ? 3.85 : COLUMN + 0.3;                                       // the deep part stops at the mezzanine's walls
    for (const s of [-1, 1]) poly("plate", [V(-w, 5.2, v + s * 0.13), V(w, 5.2, v + s * 0.13), V(w, 6.62, v + s * 0.13), V(-w, 6.62, v + s * 0.13)], V(0, 0, s), (p) => [p.x, (p.y - 5.2) / 1.42 * 4.8]);
    for (const y of [5.14, 6.62]) box("brown", -w - 0.05, w + 0.05, y, y + 0.07, v - 0.22, v + 0.22); for (const x of [-w, w]) box("brown", x - 0.03, x + 0.03, 5.2, 6.62, v - 0.12, v + 0.12);
    for (const s of [-1, 1]) {
      const c = s * COLUMN, top = mezz ? 6.4 : 5.14; box("brown", c - 0.19, c + 0.19, 0.3, top, v - 0.05, v + 0.05); for (const o of [-0.19, 0.19]) box("brown", c + o - 0.04, c + o + 0.04, 0.3, top, v - 0.19, v + 0.19);   // an H-shaped column
      post("concrete", c, v, -0.05, 0.32, 0.75);
      if (v > P0 && v < P1) box("brown", s * (mezz ? 3.95 : w + 0.06), s * 8.25, mezz ? 6.4 : 6.3, 6.95, v - 0.13, v + 0.13);                                                       // the arm out under the platform
    }
  }
  for (const v of [N + 0.1, S - 0.1]) box("brown", -2.8, 2.8, LY0 + 0.6, LY1 - 0.02, v - 0.06, v + 0.06);

  /* ---- a street stair at u, from v0 (floor y0) down to the street at v1, under a cover drawn through the points [v, height] ---- */
  const stair = (u, v0, v1, y0, cover, half = 0.85, y1 = 0) => {
    const d = Math.sign(v1 - v0), n = Math.round((y0 - y1) / 0.175), run = Math.abs(v1 - v0), at = (t, h, o = 0) => V(u + o, y0 + (y1 - y0) * t + h, v0 + (v1 - v0) * t);
    for (let i = 1; i < n; i++) { const z = at((i - 0.5) / n, 0).z, y = y0 - i * (y0 - y1) / n; box("tread", u - half, u + half, y - 0.05, y, z - run / n * 0.56, z + run / n * 0.56); }
    for (const o of [-half - 0.05, half + 0.05]) { bar("white", at(0, -0.14, o), at(1, y1 ? -0.1 : 0.16, o), 0.08, 0.36); railing(at(0, 0, o), at(1, 0.02, o)); }
    if (!cover) return;
    const w = half + 0.24;
    for (let i = 1; i < cover.length; i++) { const [a, h] = cover[i - 1], [b, k] = cover[i]; roof("cover", [V(u - w, h, a), V(u + w, h, a), V(u + w, k, b), V(u - w, k, b)]); for (const o of [-w, w]) bar("white", V(u + o, h - 0.07, a), V(u + o, k - 0.07, b), 0.07, 0.2);
      const m = Math.max(1, Math.round(Math.abs(b - a) / 1.7)); for (let j = i === 1 ? 0 : 1; j <= m; j++) { const v = a + (b - a) * j / m, t = Math.min(1, Math.max(0, (v - v0) / (v1 - v0))), y = y0 + (y1 - y0) * t; if ((v - v1) * d > 0.4 && j === m) continue; for (const o of [-half - 0.16, half + 0.16]) post("white", u + o, v, y - 0.1, h + (k - h) * j / m - 0.12, 0.1); } }
    const [e, k] = cover[cover.length - 1]; box("white", u - w, u + w, k - 0.17, k - 0.02, e - 0.04, e + 0.04);
  };

  const count = 102, pitch = (C1 - C0) / count;
  for (const s of [-1, 1]) {
    const k = s < 0 ? 0 : 1, U = (u, y, v) => V(s * u, y, v), B = (m, u0, u1, y0, y1, v0, v1) => box(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), y0, y1, v0, v1);
    const D = (m, u0, u1, v0, v1, y = PLAT, under = "brown", t = 0.14) => deck(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), v0, v1, y, t, under), SIDE = V(s, 0, 0);

    /* ---- the canopy: ribs like shallow wings, balanced on a spine, with printed glass between them ---- */
    // the canopy's top at t along the inner arm (0 at the spine, 1 at the edge over the tracks), or along the outer arm
    const inner = (v, t) => U(SPINE - (SPINE - along(REACH[k], v)) * t, VALLEY + (along(HIN[k], v) - VALLEY) * Math.pow(t, 1.12), v), outer = (v, t) => U(SPINE + (TIP - SPINE) * t, VALLEY + (along(HOUT[k], v) - VALLEY) * t, v);
    for (let i = 0; i <= count; i++) {
      const v = C0 + i * pitch, h = 0.035;
      for (const [arm, n, end] of [[inner, 5, 1.035], [outer, 2, 1.06]]) {
        const top = [], low = []; for (let j = 0; j <= n; j++) { const t = j / n, p = arm(v, t * end); top.push(p); low.push(p.clone().setY(p.y - (0.08 + 0.44 * Math.pow(1 - t, 1.3)))); }     // deep at the spine, thin at the tip
        for (let j = 0; j < n; j++) {
          const at = (p, z) => V(p.x, p.y, v + z), flat = (p) => [p.x, p.y];
          for (const z of [-h, h]) poly("rib", [at(top[j], z), at(top[j + 1], z), at(low[j + 1], z), at(low[j], z)], V(0, 0, z), flat);
          poly("rib", [at(top[j], -h), at(top[j], h), at(top[j + 1], h), at(top[j + 1], -h)], UP, flat); poly("rib", [at(low[j], -h), at(low[j], h), at(low[j + 1], h), at(low[j + 1], -h)], V(0, -1, 0), flat);
        }
      }
      if (i === count) break;
      for (const [arm, n] of [[inner, 5], [outer, 2]]) for (let j = 0; j < n; j++) {
        const a = v + h, b = v + pitch - h, g = (z, t) => { const p = arm(z, t); p.y -= 0.07; p.t = t; return p; }, c = [g(a, j / n), g(b, j / n), g(b, (j + 1) / n), g(a, (j + 1) / n)], uv = (p) => [(p.z - a) / (b - a), p.t];
        poly("panel", [c[0], c[1], c[2]], UP, uv); poly("panel", [c[0], c[2], c[3]], UP, uv);
      }
    }
    B("white", SPINE - 0.17, SPINE + 0.17, 11.18, 11.62, C0, C1); B("steel", SPINE - 0.1, SPINE + 0.1, VALLEY + 0.02, VALLEY + 0.07, C0, C1);        // the spine beam, and the gutter over it
    // posts under every sixth rib, widening into the spine
    for (let i = 3; i <= count; i += 6) { const v = C0 + i * pitch; post("white", s * SPINE, v, PLAT, 11.2, 0.42, 0.34);
      for (const [r, h, y, w] of [[-1.35, 1.35, 10.2, 0.26], [0.85, 0.85, 10.65, 0.2]]) { const p = (j) => { const a = j / 3 * Math.PI / 2; return U(SPINE + Math.sign(r) * 0.12 + r * (1 - Math.cos(a)), y + h * Math.sin(a), v); }; for (let j = 0; j < 3; j++) bar("white", p(j), p(j + 1), 0.14, w); } }   // curved haunches

    /* ---- the platform: concrete with a blue tactile edge, on brown girders, inside a slatted fence ---- */
    const lift = s < 0 ? [-10.4, -4.0] : [-41.2, -34.0], l0 = lift[0], l1 = lift[1];
    B("brown", EDGE + 0.02, EDGE + 0.6, PLAT - 0.14, PLAT, P0, P2); poly("tactile", [U(EDGE, PLAT + 0.012, P0), U(EDGE + 0.6, PLAT + 0.012, P0), U(EDGE + 0.6, PLAT + 0.012, P2), U(EDGE, PLAT + 0.012, P2)], UP, (p) => [p.z, p.x]);
    D("deck", EDGE + 0.6, OUT, P0, P1, PLAT, "soffit"); D("deck", EDGE + 0.6, 6.5, P1, P2, PLAT, "soffit");
    for (const u of [EDGE + 0.14, 5.7]) girder("plate", "brown", s * u, P0, P2, 6.98, PLAT - 0.17, 0.22); girder("plate", "brown", s * (OUT - 0.1), P0, P1, 6.98, PLAT - 0.17, 0.22);
    for (const v of [P0 + 0.08, P2 - 0.08]) B("brown", EDGE + 0.2, v < 0 ? OUT : 6.4, 7.02, PLAT - 0.17, v - 0.07, v + 0.07); for (let v = P0 + 2; v < P1; v += 2.4) B("brown", EDGE + 0.2, OUT - 0.15, PLAT - 0.38, PLAT - 0.17, v - 0.06, v + 0.06);
    fence(U(EDGE + 0.1, PLAT, P0 + 0.05), U(OUT, PLAT, P0 + 0.05), V(0, 0, -1)); fence(U(OUT, PLAT, P0 + 0.1), U(OUT, PLAT, l0 - 0.1), SIDE); fence(U(OUT, PLAT, l1 + 0.1), U(OUT, PLAT, P1), SIDE); railing(U(EDGE + 0.1, PLAT, P2 - 0.06), U(6.45, PLAT, P2 - 0.06));

    /* ---- the mezzanine: an aisle under each platform, slatted walls on the track side, a slatted fence on the street side ---- */
    D("deck", 3.95, OUT, M0, M1, MEZZ, "soffit", 0.28); for (const v of [M0 + 0.1, M1 - 0.1]) B("brown", 3.95, OUT, MEZZ - 0.5, MEZZ - 0.3, v - 0.1, v + 0.1);
    for (const u of [4.05, OUT - 0.1]) B("brown", u - 0.1, u + 0.1, MEZZ - 0.55, MEZZ - 0.3, M0, M1);
    for (const [a, b] of [[M0, CROSS[0][0]], [CROSS[0][1], CROSS[1][0]], [CROSS[1][1], M1]]) { for (const [u, o] of [[4.02, -s], [4.1, s]]) poly("slats", [U(u, MEZZ, a), U(u, MEZZ, b), U(u, 6.75, b), U(u, 6.75, a)], V(o, 0, 0), (p) => [p.z, p.y]); }
    fence(U(OUT - 0.05, MEZZ, M0), U(OUT - 0.05, MEZZ, l0 - 0.1), SIDE, 1.25, 0.45); fence(U(OUT - 0.05, MEZZ, l1 + 0.1), U(OUT - 0.05, MEZZ, s < 0 ? M1 : 5.6), SIDE, 1.25, 0.45);
    for (let v = M0 + 0.3; v < M1; v += 5.55) if (v < l0 || v > l1) post("brown", s * (OUT - 0.2), v, MEZZ, 6.98, 0.16);
    // the stairs inside it up to the platform: only their slatted sides show from the street
    for (const [a, b] of s < 0 ? [[-46.6, -41.8], [-19.6, -13.9]] : [[-31.2, -24.8], [-9.9, -3.6]]) for (const u of [6.6, 7.9]) for (const o of [-1, 1]) poly("slats", [U(u + o * 0.04, MEZZ + 0.02, a), U(u + o * 0.04, MEZZ + 0.02, b), U(u + o * 0.04, 6.95, b), U(u + o * 0.04, 6.95, a)], V(s * o, 0, 0), (p) => [p.z, p.y]);

    /* ---- the elevators: glass shafts behind white uprights, with an open-topped parapet ---- */
    { const f = 8.74, g = s < 0 ? 11.55 : 10.95; B("lift", f + 0.1, g - 0.1, 0.25, 12.95, l0 + 0.1, l1 - 0.1); B("concrete", f - 0.06, g + 0.06, -0.05, 0.25, l0 - 0.06, l1 + 0.06); B("steel", f + 0.12, g - 0.12, 12.95, 13.02, l0 + 0.12, l1 - 0.12);
      const m = (l0 + l1) / 2; for (const u of [f, g]) for (const v of [l0, m, l1]) post("white", s * u, v, 0.25, 13.4, 0.16);
      for (const y of [0.3, 2.9, 4.1, 6.4, 8.1, 10.7, 13.28]) { for (const u of [f, g]) B("white", u - 0.06, u + 0.06, y, y + 0.14, l0, l1); for (const v of [l0, l1]) B("white", f, g, y, y + 0.14, v - 0.06, v + 0.06); }
      for (let v = l0 + 0.32; v < l1 - 0.1; v += 0.32) for (const u of [f, g]) B("slat", u - 0.03, u + 0.03, u === f ? 8.2 : 2.9, 13.3, v - 0.03, v + 0.03);
      for (let u = f + 0.32; u < g - 0.1; u += 0.32) for (const v of [l0, l1]) B("slat", u - 0.03, u + 0.03, 2.9, 13.3, v - 0.03, v + 0.03);
      B("lift-roof", f + 0.5, g - 0.5, 13.03, 13.2, l0 + 0.7, m - 0.4); B("lift-roof", f + 0.5, g - 0.5, 13.03, 13.2, m + 0.4, l1 - 0.7);
      for (const y of [MEZZ, PLAT]) B("deck", OUT - 0.02, f + 0.05, y - 0.24, y - 0.05, l0 + 0.2, l1 - 0.2); }

    /* ---- stairs: the pair by Washington St, the pair in mid-block, and the exit stairs from the platforms at Madison St ---- */
    const su = s < 0 ? 7.35 : 6.95; stair(s * su, M0, -56.4, MEZZ, [[-49.4, 5.7], [-53.6, 3.5], [-57.1, 3.4]]);
    if (s > 0) stair(4.75, M0, -57.6, MEZZ, [[-49.4, 5.7], [-55.0, 3.4], [-58.3, 3.3]], 0.62);                   // the escalator
    const mu = s < 0 ? 7.35 : 9.45; if (s > 0) { D("deck", OUT, 10.4, 5.6, M1, MEZZ, "soffit", 0.28); railing(U(10.35, MEZZ, 5.65), U(10.35, MEZZ, M1)); railing(U(OUT, MEZZ, 5.65), U(10.35, MEZZ, 5.65)); for (const u of [OUT + 0.1, 10.3]) for (const v of [5.7, 7.1]) post("brown", u, v, 0, u > 9 ? 6.5 : MEZZ - 0.3, 0.16); }
    stair(s * mu, M1, 16.2, MEZZ, [[s < 0 ? 7.0 : 5.6, 6.65], [11.2, 6.65], [15.0, 3.55], [17.3, 3.45]]);
    D("deck", 6.5, OUT, P1, s < 0 ? P1 + 1.4 : P2, PLAT, "soffit"); for (const u of [6.6, OUT - 0.1]) B("brown", u - 0.08, u + 0.08, 7.3, PLAT - 0.17, P1, s < 0 ? P1 + 1.4 : P2);
    if (s < 0) { fence(U(OUT, PLAT, P1), U(OUT, PLAT, P1 + 1.4), SIDE); railing(U(6.45, PLAT, P1 + 1.4), U(6.45, PLAT, P2)); stair(-7.55, P1 + 1.4, 81.8, PLAT, null, 0.75, 5.1); D("tread", 6.75, 8.35, 81.8, 83.2, 5.1); for (const u of [6.75, 8.35]) railing(U(u, 5.1, 81.8), U(u, 5.1, 83.2)); stair(-7.55, 83.2, 90.4, 5.1, null, 0.75); for (const v of [81.9, 83.1]) for (const u of [6.8, 8.3]) post("brown", -u, v, 0, 4.96, 0.16); }
    else { D("deck", OUT, 10.55, 78.4, P2, PLAT, "soffit"); fence(U(EDGE + 3.4, PLAT, P2 - 0.05), U(10.5, PLAT, P2 - 0.05), V(0, 0, 1)); fence(U(10.5, PLAT, P2), U(10.5, PLAT, 78.4), SIDE); railing(U(OUT, PLAT, P1), U(OUT, PLAT, 78.4)); for (const u of [8.5, 10.45]) for (const v of [78.6, P2 - 0.2]) post("brown", u, v, 0, PLAT - 0.16, 0.2);
      stair(9.5, 78.4, 66.0, PLAT, null, 0.85); for (const u of [8.6, 10.4]) post("brown", u, 72.4, 0, 4.0, 0.16); }

    /* ---- benches and glass windbreaks under the canopy ---- */
    for (const v of [-36, -20, 4, 26, 44, 62]) { B("steel", 7.35, 7.85, PLAT + 0.42, PLAT + 0.5, v - 0.9, v + 0.9); for (const o of [-0.75, 0.75]) B("steel", 7.4, 7.8, PLAT, PLAT + 0.42, v + o - 0.05, v + o + 0.05); B("glass", 6.4, 8.1, PLAT + 0.15, PLAT + 2.1, v - 1.32, v - 1.29); for (const u of [6.4, 8.1]) post("white", s * u, v - 1.3, PLAT, PLAT + 2.15, 0.07); }
  }
  // the two passages under the tracks, at the mezzanine's level
  for (const [a, b] of CROSS) { deck("deck", -3.93, 3.93, a, b, MEZZ, 0.28, "soffit"); for (const v of [a + 0.06, b - 0.06]) { box("brown", -3.93, 3.93, MEZZ - 0.55, MEZZ - 0.3, v - 0.09, v + 0.09); for (const o of [-0.03, 0.03]) poly("slats", [V(-3.93, MEZZ, v + o), V(3.93, MEZZ, v + o), V(3.93, 6.45, v + o), V(-3.93, 6.45, v + o)], V(0, 0, o), (p) => [p.x, p.y]); } }

  /* ---- hand the geometry over: one mesh and one instanced box per material ---- */
  let triangles = 0;
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; line.add(k); triangles += g.p.length / 9; }
  const parts = (name, geo, material, list) => { const k = new THREE.InstancedMesh(geo, material, list.length); list.forEach((x, i) => k.setMatrixAt(i, x)); k.instanceMatrix.needsUpdate = true; k.name = name; k.castShadow = k.receiveShadow = true; line.add(k); triangles += list.length * (geo.index.count / 3); };
  const unit = new THREE.BoxGeometry(1, 1, 1); for (const [m, list] of Object.entries(I)) parts(m + "-parts", unit, M[m], list);
  root.userData.counts = { triangles, materials: Object.keys(M).length };
  return root;
}
