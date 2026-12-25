/*
 * Quincy station on the CTA's Loop elevated, over Wells St between Adams St and Jackson Blvd, Chicago (220 S Wells St). The 1897 station
 * (Alfred M. Hedley) as it stands in 2026: two side platforms, two tracks between them, the canopies, the two restored station houses,
 * the street stairs, the exit stairs, the 2018 elevators, and the stretch of elevated structure under them. For Chicago Cityscape's
 * Development Map.
 *
 * Coordinates: local metres round QUINCY_STATION_CENTRE, x east, y up, z south; the group is placed at the centre's offset from "origin".
 * y = 0 is Wells St, about 180.8 m NAVD88. The line runs 1.09 degrees off north, so everything is built in a straight frame (u across, east
 * of the middle of the tracks; v along, south) and that frame is turned once.
 *
 * MEASURED
 *   - Plan: OpenStreetMap (canopies 1176795970 and 1176795971, elevators 1176757922 and 1176757923, the stairs and passages). OpenStreetMap lies
 *     about 2 m west and 0.7 m north of the 2022 LiDAR and the 2025 aerial here; the model keeps OpenStreetMap's frame, as the basemap does.
 *   - Heights: 2022 Cook County LiDAR. Top of rail 7.15 m, platforms 8.25 m, narrow canopies about 11 m, wide canopies' ridge 12.4 m, station
 *     houses' ridge 13.95 m, elevator 13.0 m. The houses' roofs, 9.5 by 6.9 m, are from the 2025 aerial.
 * SCALED FROM PHOTOS: canopy posts and brackets, railings, girders' depths, house walls and windows, stair covers.
 * ASSUMED: bents' places (about 14 m apart), columns' distance from the tracks, track centers, mezzanine floor (4.65 m, from OpenStreetMap's step
 * counts), headroom under the tracks at the passage, the elevators' cladding, the houses' street sides, wear.
 * LEFT OUT: signs, lettering, trains, people, interiors, and the stairs inside the platforms down to the passage.
 *
 * Replaces OpenStreetMap ways 1176795970, 1176795971, 1176757922 and 1176757923 and relation 20048626. Sources: quincy-station.md.
 *
 *   import { buildQuincyStation } from "./quincy-station.js";
 *   scene.add(buildQuincyStation({ THREE, origin }));               // needs a browser: the textures are painted on canvases
 */
export const QUINCY_STATION_CENTRE = [-87.6338, 41.8787];
export const QUINCY_STATION_BBOX = [-87.633922, 41.878167, -87.633605, 41.879358];   // west, south, east, north

const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const shift = (o) => [(QUINCY_STATION_CENTRE[0] - o[0]) * kx(o[1]), (o[1] - QUINCY_STATION_CENTRE[1]) * KY];

// The OpenStreetMap buildings this model replaces, in local metres: the two canopies, the two elevators, and the station houses
const RINGS = [
  [[11.05, -12.28], [10.77, -42.53], [8.04, -42.57], [7.54, -71.65], [4.88, -71.54], [6.53, 16.49], [11.99, 16.42], [11.72, -0.12], [7.58, -0.07], [7.43, -12.24]],
  [[-5.47, -8.26], [-2.68, -8.33], [-1.58, -7.11], [-1.34, 2.64], [-5.13, 2.74], [-5.03, 16.37], [0.35, 16.37], [-1.36, -71.42], [-4.09, -71.42], [-3.47, -42.16], [-5.98, -42.12]],
  [[10.4, 18.7], [10.4, 21.2], [12.8, 21.2], [12.7, 18.7]], [[-5.6, 22.7], [-5.6, 25.2], [-3.3, 25.3], [-3.3, 22.7]],
  [[-9.2,-6.96],[-7.19,-7.01],[-7.21,-8.22],[-6.41,-8.24],[-5.47,-8.26],[-2.68,-8.33],[-1.58,-7.11],[-1.34,2.64],[-2.05,2.67],[-3,2.69],[-3.59,2.7],[-4.28,2.72],[-5.13,2.74],[-6.14,2.77],[-6.96,2.79],[-7,1.39],[-8.99,1.43]],
  [[7.58,-0.07],[8.43,-0.08],[9.34,-0.09],[10.1,-0.1],[10.82,-0.11],[11.72,-0.12],[12.37,-0.13],[15.22,-0.17],[15.07,-12.34],[11.96,-12.3],[11.05,-12.28],[9.83,-12.27],[8.28,-12.25],[7.43,-12.24]],
];
export function quincyStationBuildingFootprints(origin = QUINCY_STATION_CENTRE) {
  const [sx, sz] = shift(origin); return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [+(x + sx).toFixed(2), +(z + sz).toFixed(2)]));
}

const TURN = 0.0191, AXIS0 = 3.13;                                           // the line's turn (radians) and its x at z = 0
const N = -72, S = 58;                                                       // the ends of the track structure, v
const RAIL = 7.15, PLAT = 8.25, MEZZ = 4.65;                                 // top of rail, platforms, mezzanine
const TRACK = 1.8, EDGE = 3.25, NARROW = 5.9, WIDE = 8.4;                    // from the middle: tracks, platforms' edges, their outer sides
const W0 = -42.4, W1 = 16.5;                                                 // the wide middle of the platforms, under the hipped canopies
const BENTS = [-69, -55, -41, -27, -14, 0, 14, 28, 42, 55.5], COLUMN = 6.3;
const PASS = [-8.6, -6.2];                                                   // the passage under the tracks
// West (s = -1) and east (s = 1): the house's roof, the elevator, the street stairs' tops and feet, the south exit stair
const SIDES = [
  { s: -1, h0: -6.6, h1: 2.9, lift: 22.7, north: [-8.3, -16.8], south: [2.9, 12.1], exit: [30, 43.4, 7.7] },
  { s: 1, h0: -11.3, h1: -1.8, lift: 18.7, north: [-12.3, -21.7], south: [-0.1, 9.6], exit: [28.4, 41.5, 8.6] },
];
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };   // seeded, 0 to 1

export function buildQuincyStation({ THREE, origin = QUINCY_STATION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "quincy-station";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const line = new THREE.Group(); line.name = "line"; line.position.x = AXIS0; line.rotation.y = TURN; root.add(line);
  const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

  /* ---- textures ---- */
  const tex = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const speck = (g, w, h, n, seed, rgb, a, r) => { for (let i = 0; i < n; i++) { g.fillStyle = "rgba(" + rgb + "," + a * rnd(i, seed) + ")"; g.beginPath(); g.ellipse(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, (0.2 + rnd(i, seed + 3)) * r * w, (0.2 + rnd(i, seed + 4)) * r * h, 0, 0, 7); g.fill(); } };
  // corrugated metal, 8 ribs to the tile
  const ribs = (base, dark, light) => tex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = dark; g.fillRect(i * 32, 0, 8, h); g.fillStyle = light; g.fillRect(i * 32 + 15, 0, 8, h); } speck(g, w, h, 40, 3, "255,240,225", 0.1, 0.12); speck(g, w, h, 30, 9, "60,36,28", 0.12, 0.1); });
  const wear = (base, seed) => tex(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 80, seed, "255,240,220", 0.06, 0.06); speck(g, w, h, 80, seed + 7, "40,24,16", 0.08, 0.05); });
  // riveted plate girders, painted brown: four panels between stiffeners
  const plate = (base, dark, light, seed) => tex(512, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 50, seed, "255,225,195", 0.12, 0.08); speck(g, w, h, 40, seed + 9, "30,16,10", 0.2, 0.06); for (let i = 0; i < 4; i++) { g.fillStyle = dark; g.fillRect(i * 128, 0, 9, h); g.fillStyle = light; g.fillRect(i * 128 + 9, 0, 4, h); for (let y = 8; y < h; y += 11) { g.fillStyle = dark; g.fillRect(i * 128 + 18, y, 3, 3); g.fillRect(i * 128 + 120, y, 3, 3); g.fillRect(i * 128 + 68, y, 3, 3); } } });
  // weathered planks, 8 to the tile
  const planks = (r0, seed) => tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = r0 + rnd(i, seed) * 30; g.fillStyle = "rgb(" + (v | 0) + "," + (v * 0.86 | 0) + "," + (v * 0.7 | 0) + ")"; g.fillRect(i * 32, 0, 32, h); g.fillStyle = "#4c3e32"; g.fillRect(i * 32, 0, 2, h); for (let k = 0; k < 9; k++) { g.fillStyle = "rgba(56,42,30,.2)"; g.fillRect(i * 32 + 3 + rnd(i, k) * 26, rnd(k, i) * h, 2, 30 + rnd(k, i + 9) * 90); } } });

  /* ---- materials, all matte ---- */
  const M = {}, mat = (name, color, map = null, metres = 1, extra = {}) => { M[name] = new THREE.MeshStandardMaterial({ color, map, roughness: 0.85, metalness: 0, ...extra }); M[name].name = name; M[name].userData.metres = metres; };
  const TWO = { side: THREE.DoubleSide };
  mat("roof", 0xffffff, ribs("#a88672", "#8f6f5e", "#bb9a86"), 1.4); mat("stair-roof", 0xffffff, ribs("#8d6a5c", "#70524a", "#a58374"), 1.1); mat("under-roof", 0xffffff, ribs("#5a4038", "#452f29", "#6b4d43"), 1.4);
  mat("brown", 0xffffff, wear("#5d3d33", 81)); mat("plate", 0xffffff, plate("#5f4036", "#452c25", "#785449", 31), 4.8);
  mat("tan", 0xffffff, wear("#a88b56", 91)); mat("tan-plate", 0xffffff, plate("#a98b55", "#80673c", "#c2a56c", 51), 4.8);
  mat("wall", 0xffffff, wear("#7a4a3d", 101)); mat("trim", 0xffffff, wear("#643a30", 111)); mat("window", 0xa08c66); mat("door", 0xb07a40);
  mat("planks", 0xffffff, planks(136, 61), 1.6); mat("walk", 0xffffff, planks(104, 71), 1.6); mat("tactile", 0x4b9fd0); mat("ties", 0xffffff, wear("#5d4d40", 121)); mat("rail", 0x94877c); mat("third", 0x6e655c);
  mat("mesh", 0x7a5a48, null, 1, { transparent: true, opacity: 0.55, depthWrite: false, ...TWO }); mat("glass", 0x8fa6ab, null, 1, { transparent: true, opacity: 0.6, depthWrite: false, roughness: 0.6, ...TWO });
  mat("concrete", 0xffffff, wear("#b4ab9c", 131)); mat("tread", 0xb3a06a); mat("lift", 0xffffff, wear("#6f5449", 141)); mat("lift-roof", 0xd8d5cc); mat("cabinet", 0x75858a); mat("lamp", 0x9fb0a8);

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
  const roof = (m, pts, along = "z") => { const o = along === "z" ? "x" : "z"; poly(m, pts, UP, (p) => [p[along], p[o]]); poly("under-roof", pts.map((p) => V(p.x, p.y - 0.09, p.z)), V(0, -1, 0), (p) => [p[along], p[o]]); };
  // a plate girder along the line: two riveted faces and two flanges
  const girder = (m, flange, u, v0, v1, y0, y1, fl = 0.3) => { for (const s of [-1, 1]) { const x = u + s * 0.04; poly(m, [V(x, y0, v0), V(x, y0, v1), V(x, y1, v1), V(x, y1, v0)], V(s, 0, 0), (p) => [p.z, (p.y - y0) / (y1 - y0) * M[m].userData.metres]); } for (const y of [y0, y1 - 0.06]) box(flange, u - fl / 2, u + fl / 2, y, y + 0.06, v0, v1); for (const v of [v0 + 0.02, v1 - 0.02]) box(flange, u - 0.06, u + 0.06, y0, y1, v - 0.02, v + 0.02); };
  // a lattice girder along the line
  const lattice = (u, v0, v1, y0, y1) => { const n = Math.max(1, Math.round((v1 - v0) / 1.55)), w = (v1 - v0) / n; for (const y of [y0 + 0.07, y1 - 0.07]) box("tan", u - 0.12, u + 0.12, y - 0.07, y + 0.07, v0, v1); for (let i = 0; i < n; i++) { const a = v0 + i * w, k = i % 2; bar("tan", V(u, k ? y1 - 0.12 : y0 + 0.12, a), V(u, k ? y0 + 0.12 : y1 - 0.12, a + w), 0.09, 0.09); if (i) post("tan", u, a, y0 + 0.12, y1 - 0.12, 0.07, 0.09); } };
  // a railing from a to b, both on the floor: posts and five rails
  const railing = (a, b, gap = 1.7) => { const L = a.distanceTo(b); if (L < 0.2) return; const n = Math.max(1, Math.round(L / gap)); for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); post("brown", p.x, p.z, p.y, p.y + 1.12, 0.07); } for (const h of [0.2, 0.42, 0.64, 0.86, 1.1]) bar("brown", a.clone().setY(a.y + h), b.clone().setY(b.y + h), 0.045, h > 1 ? 0.07 : 0.05); };

  /* ---- tracks: ties, running rails, guard timbers, third rails, and the plank walks ---- */
  for (let v = N + 0.25, i = 0; v < S - 0.1; v += 0.62, i++) for (const s of [-1, 1]) box("ties", s * 0.52, s * (3.02 + (i % 6 ? 0 : 0.1)), RAIL - 0.37, RAIL - 0.17, v - 0.11, v + 0.11);
  for (const s of [-1, 1]) {
    for (const r of [-0.7525, 0.7525]) { const u = s * TRACK + r; box("rail", u - 0.065, u + 0.065, RAIL - 0.17, RAIL - 0.12, N, S); box("rail", u - 0.035, u + 0.035, RAIL - 0.12, RAIL, N, S); }
    for (const r of [-1.0, 1.02]) box("ties", s * (TRACK + r) - 0.07, s * (TRACK + r) + 0.07, RAIL - 0.17, RAIL - 0.03, N, S);
    box("third", s * 0.61 - 0.05, s * 0.61 + 0.05, RAIL - 0.17, RAIL + 0.12, N + 0.4, S - 0.4); deck("walk", s * TRACK - 0.28, s * TRACK + 0.28, N, S, RAIL - 0.09, 0.07, "ties");
  }
  deck("walk", -0.42, 0.42, N, S, RAIL - 0.09, 0.08, "ties");

  /* ---- the structure: lattice girders under the rails and the platforms, plate cross girders on two street columns ---- */
  const LY0 = 5.35, LY1 = RAIL - 0.4, stops = [N, ...BENTS, S];
  for (const u of [-5.85, -2.55, -1.05, 1.05, 2.55, 5.85]) for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1] + (i > 1 ? 0.16 : 0), b = stops[i] - (i < stops.length - 1 ? 0.16 : 0), y1 = Math.abs(u) > 5 ? LY1 - 0.02 : LY1;
    if (a < PASS[0] && b > PASS[1]) { lattice(u, a, PASS[0], LY0, y1); lattice(u, PASS[1], b, LY0, y1); box("tan", u - 0.12, u + 0.12, y1 - 0.22, y1, PASS[0], PASS[1]); } else lattice(u, a, b, LY0, y1);
  }
  for (const v of BENTS) {
    for (const s of [-1, 1]) poly("tan-plate", [V(-6.6, 5.05, v + s * 0.13), V(6.6, 5.05, v + s * 0.13), V(6.6, 6.6, v + s * 0.13), V(-6.6, 6.6, v + s * 0.13)], V(0, 0, s), (p) => [p.x, (p.y - 5.05) / 1.55 * 4.8]);
    for (const y of [4.99, 6.6]) box("tan", -6.65, 6.65, y, y + 0.07, v - 0.22, v + 0.22); for (const x of [-6.6, 6.6]) box("tan", x - 0.03, x + 0.03, 5.05, 6.6, v - 0.12, v + 0.12);
    for (const s of [-1, 1]) {
      const c = s * COLUMN; box("tan", c - 0.19, c + 0.19, 0.3, 5.0, v - 0.05, v + 0.05); for (const q of [-0.19, 0.19]) box("tan", c + q - 0.04, c + q + 0.04, 0.3, 5.0, v - 0.19, v + 0.19);     // an H-shaped riveted column
      post("concrete", c, v, -0.05, 0.32, 0.75); post("tan", c, v, 4.75, 4.98, 0.62); const n = 5, R = 1.25;                                    // its footing, cap and curved knee
      for (let i = 0; i < n; i++) { const p = (k) => { const a = k / n * Math.PI / 2; return V(c - s * (0.2 + R * (1 - Math.cos(a))), 5.0 - R * (1 - Math.sin(a)), v); }; bar("tan", p(i), p(i + 1), 0.12, 0.12); }
      if (v > W0 && v < W1 + 14) bar("brown", V(c, 6.55, v), V(s * (WIDE - 0.2), 7.7, v), 0.16, 0.22);                                      // the arm out to the wide platform
      post("brown", s * 5.85, v, 6.63, 8.0, 0.22);
    }
  }
  for (const s of [-1, 1]) for (const v of [N + 0.1, S - 0.1]) box("tan", -3.0, 3.0, LY0 + 0.75, LY1 - 0.02, v - 0.06, v + 0.06);

  /* ---- canopy parts ---- */
  // a quarter ellipse of steel from the post at a, rising and reaching out to b
  const arc = (m, a, b, n = 5) => { const p = (k) => { const t = k / n * Math.PI / 2; return V(a.x + (b.x - a.x) * (1 - Math.cos(t)), a.y + (b.y - a.y) * Math.sin(t), a.z + (b.z - a.z) * (1 - Math.cos(t))); }; for (let i = 0; i < n; i++) bar(m, p(i), p(i + 1), 0.07, 0.1); };
  const lamp = (u, y, v) => { LAMPS.push([u, y, v]); post("brown", u, v, y + 0.1, y + 0.5, 0.03); };

  /* ---- stairs under corrugated covers: from v0 (floor y0) down to v1 (floor y1) at u ---- */
  const stair = (u, v0, v1, y0, y1, half = 0.72, foot = true) => {
    const d = Math.sign(v1 - v0), n = Math.round((y0 - y1) / 0.19), run = Math.abs(v1 - v0), at = (t, h, q = 0) => V(u + q, y0 + (y1 - y0) * t + h, v0 + (v1 - v0) * t);
    for (let i = 1; i < n; i++) { const p = at((i - 0.5) / n, 0); box("tread", u - half, u + half, y0 - i * (y0 - y1) / n - 0.05, y0 - i * (y0 - y1) / n, p.z - run / n * 0.56, p.z + run / n * 0.56); }
    for (const q of [-half - 0.04, half + 0.04]) {
      bar("brown", at(0, -0.12, q), at(1, 0.14, q), 0.07, 0.36); bar("brown", at(0, 1.0, q), at(1, 1.0, q), 0.07, 0.08);
      poly("mesh", [at(0, 0.12, q), at(1, 0.3, q), at(1, 0.96, q), at(0, 0.96, q)], V(Math.sign(q), 0, 0), (p) => [p.z, p.y]);
      const m = Math.round(run / 2.4); for (let i = 0; i <= m; i++) { const t = i / m * 0.86; bar("brown", at(t, 0, q), at(t, 2.36, q), 0.07); }
      bar("brown", at(0, 2.36, q), at(0.88, 2.36, q), 0.08, 0.1);
    }
    const w = half + 0.2, a = at(0, 2.5, -w), b = at(0, 2.5, w), c = at(0.9, 2.5, w), e = at(0.9, 2.5, -w);
    poly("stair-roof", [a, b, c, e], UP, (p) => [p.x, p.z]); poly("under-roof", [a, b, c, e].map((p) => V(p.x, p.y - 0.09, p.z)), V(0, -1, 0), (p) => [p.x, p.z]); for (const q of [-w, w]) bar("brown", at(0, 2.45, q), at(0.9, 2.45, q), 0.05, 0.12);
    if (!foot) return;
    // the little hipped shelter over the foot
    const z0 = v1 - d * 1.35, z1 = v1 + d * 0.35, h = half + 0.38, y = y1 + 2.72, top = y + 0.62, zm = (z0 + z1) / 2, r0 = V(u, top, zm - d * 0.25), r1 = V(u, top, zm + d * 0.25), A = V(u - h, y, z0), B = V(u + h, y, z0), C = V(u + h, y, z1), D = V(u - h, y, z1);
    roof("stair-roof", [A, D, r1, r0]); roof("stair-roof", [B, C, r1, r0]); roof("stair-roof", [A, B, r0], "x"); roof("stair-roof", [D, C, r1], "x");
    for (const q of [-h, h]) { box("trim", u + q - 0.04, u + q + 0.04, y - 0.16, y + 0.02, z0, z1); for (const z of [z0 + d * 0.15, z1 - d * 0.15]) post("brown", u + Math.sign(q) * (half + 0.1), z, 0, y - 0.05, 0.12); }
    for (const z of [z0, z1]) box("trim", u - h, u + h, y - 0.16, y + 0.02, z - 0.04, z + 0.04); post("brown", u, zm, top - 0.05, top + 0.28, 0.07);
  };

  /* ---- a station house wall from a to b (out is the way it faces): pilasters, wainscot panels, sash windows with transoms, a dentil cornice ---- */
  const houseWall = (a, b, out, y0, y1, bays, doors = []) => {
    const d = b.clone().sub(a), L = d.length(); d.normalize(); const P = (t, y, o) => V(a.x + d.x * t + out.x * o, y, a.z + d.z * t + out.z * o), w = L / bays;
    const slab = (m, t0, t1, h0, h1, o0, o1) => { const p = P(t0, h0, o0), q = P(t1, h1, o1); box(m, Math.min(p.x, q.x), Math.max(p.x, q.x), h0, h1, Math.min(p.z, q.z), Math.max(p.z, q.z)); };
    slab("wall", 0, L, y0, y1, -0.14, 0);
    slab("trim", 0, L, y0, y0 + 0.22, 0, 0.07); slab("trim", 0, L, y0 + 1.12, y0 + 1.24, 0, 0.1); slab("trim", 0, L, y1 - 0.62, y1 - 0.5, 0, 0.09); slab("trim", 0, L, y1 - 0.2, y1, 0, 0.24);
    for (let t = 0.14; t < L; t += 0.3) slab("wall", t - 0.06, t + 0.06, y1 - 0.32, y1 - 0.2, 0, 0.17);
    for (let i = 0; i <= bays; i++) { const t = Math.min(L - 0.14, Math.max(0.14, i * w)); slab("trim", t - 0.13, t + 0.13, y0, y1 - 0.5, 0, 0.13); slab("trim", t - 0.17, t + 0.17, y1 - 0.74, y1 - 0.6, 0, 0.17); }
    for (let i = 0; i < bays; i++) {
      const t0 = i * w + 0.3, t1 = (i + 1) * w - 0.3, door = doors.includes(i), lo = door ? y0 - 0.06 : y0 + 1.32, hi = y1 - 0.8;
      slab(door ? "door" : "window", t0, t1, lo, hi - 0.62, 0, 0.055); slab("window", t0, t1, hi - 0.54, hi, 0, 0.055);
      slab("trim", t0 - 0.08, t1 + 0.08, hi - 0.62, hi - 0.54, 0, 0.1); for (const t of [t0 - 0.04, t1 + 0.04]) slab("trim", t - 0.04, t + 0.04, lo - 0.03, hi + 0.04, 0, 0.1);
      if (door) slab("trim", (t0 + t1) / 2 - 0.04, (t0 + t1) / 2 + 0.04, lo, hi - 0.62, 0, 0.09); else { slab("trim", t0, t1, (lo + hi - 0.62) / 2 - 0.03, (lo + hi - 0.62) / 2 + 0.03, 0, 0.09); for (const [h0, h1] of [[0.36, 0.41], [0.94, 0.99]]) slab("trim", t0, t1, y0 + h0, y0 + h1, 0, 0.05); for (const t of [t0, t1]) slab("trim", t - 0.03, t + 0.03, y0 + 0.36, y0 + 0.99, 0, 0.05); }
    }
  };

  for (const { s, h0, h1, lift, north, south, exit } of SIDES) {
    const U = (u, y, v) => V(s * u, y, v), hm = (h0 + h1) / 2, landing = exit[0], OUT = 9.45;
    const B = (m, u0, u1, y0, y1, v0, v1) => box(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), y0, y1, v0, v1);

    /* the platform: narrow at both ends, wide in the middle and round the elevator */
    const D = (m, u0, u1, v0, v1, y = PLAT) => deck(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), v0, v1, y);
    B("brown", EDGE + 0.02, EDGE + 0.6, PLAT - 0.14, PLAT, N + 0.4, S - 0.5); poly("tactile", [U(EDGE, PLAT + 0.012, N + 0.4), U(EDGE + 0.6, PLAT + 0.012, N + 0.4), U(EDGE + 0.6, PLAT + 0.012, S - 0.5), U(EDGE, PLAT + 0.012, S - 0.5)], UP, (p) => [p.z, p.x]);
    D("planks", EDGE + 0.6, NARROW, N + 0.4, S - 0.5); D("planks", NARROW, WIDE, W0, W1); D("planks", NARROW, OUT, W1, landing);
    girder("plate", "brown", s * (EDGE + 0.12), N, S, 6.86, PLAT - 0.16, 0.2); girder("plate", "brown", s * (NARROW - 0.08), N, S, 6.86, PLAT - 0.16, 0.24);
    girder("plate", "brown", s * (WIDE - 0.1), W0, W1, 7.45, PLAT - 0.16, 0.2); girder("plate", "brown", s * (OUT - 0.1), W1, landing, 7.45, PLAT - 0.16, 0.2);
    for (let v = N + 1; v < S - 0.5; v += 1.4) B("brown", EDGE + 0.1, NARROW, PLAT - 0.34, PLAT - 0.14, v - 0.06, v + 0.06);
    for (let v = W0 + 0.8; v < landing; v += 2.1) B("brown", NARROW, v > W1 ? OUT : WIDE, PLAT - 0.36, PLAT - 0.14, v - 0.07, v + 0.07);

    /* railings along the outer sides and the ends, open at the stairs */
    const r = NARROW - 0.08, w = WIDE - 0.08, y = PLAT;
    railing(U(EDGE + 0.1, y, N + 0.48), U(r, y, N + 0.48)); railing(U(r, y, N + 0.48), U(r, y, W0)); railing(U(r, y, W0 + 0.05), U(6.95, y, W0 + 0.05));
    railing(U(w, y, W0), U(w, y, h0 + 0.28)); railing(U(w, y, h1 - 0.28), U(w, y, W1)); railing(U(OUT - 0.08, y, lift + 2.7), U(OUT - 0.08, y, landing));
    railing(U(r, y, landing - 0.05), U(exit[2] - 0.75, y, landing - 0.05)); railing(U(r, y, landing), U(r, y, S - 0.58)); railing(U(r, y, S - 0.58), U(EDGE + 0.1, y, S - 0.58));

    /* the narrow canopy to the north: posts at the back, curved arms reaching toward the tracks, a nearly flat roof */
    const E = 3.12, n0 = N + 0.6, cin = 11.3, cout = 10.9;
    roof("roof", [U(E, cin, n0), U(NARROW, cout, n0), U(NARROW, cout, W0 + 0.02), U(E, cin, W0 + 0.02)]);
    for (const [u, h] of [[E, cin], [NARROW, cout]]) B("trim", u - 0.05, u + 0.05, h - 0.2, h + 0.02, n0, W0); bar("trim", U(E, cin - 0.09, n0), U(NARROW, cout - 0.09, n0), 0.08, 0.2);
    B("brown", 5.5, 5.62, 10.72, 10.84, n0, W0); B("brown", 5.5, 5.62, 10.18, 10.28, n0, W0); B("brown", 3.55, 3.65, 11.02, 11.12, n0, W0);
    { const n = 7, g = (W0 - n0 - 0.8) / n; for (let i = 0; i <= n; i++) { const v = n0 + 0.4 + i * g; post("brown", s * 5.56, v, PLAT, 10.85, 0.2, 0.22); post("brown", s * 5.56, v, PLAT, PLAT + 1.5, 0.27, 0.3); arc("brown", U(5.46, 9.75, v), U(3.5, 11.05, v)); bar("brown", U(5.5, 10.78, v), U(3.2, 11.12, v), 0.08, 0.12); if (i < n) { lamp(s * 4.3, 10.45, v + g / 2); for (let k = 0; k < 4; k++) { const a = v + g * k / 4, b = v + g * (k + 1) / 4; bar("brown", U(5.56, k % 2 ? 10.74 : 10.26, a), U(5.56, k % 2 ? 10.26 : 10.74, b), 0.04, 0.05); } } } }

    /* the wide canopy: a low hipped roof, its outer slope stopping at the house */
    const R = 5.8, ye = 10.85, yr = 12.4, H = 2.4, X = WIDE, c = [U(E, ye, W0), U(E, ye, W1), U(X, ye, W1), U(X, ye, W0)], p = U(R, yr, W0 + H), q = U(R, yr, W1 - H);
    roof("roof", [c[0], c[1], q, p]); roof("roof", [c[0], c[3], p], "x"); roof("roof", [c[1], c[2], q], "x");
    roof("roof", [c[3], U(X, ye, h0 + 0.35), U(R, yr, h0 + 0.35), p]); roof("roof", [c[2], U(X, ye, h1 - 0.35), U(R, yr, h1 - 0.35), q]);
    B("trim", E - 0.05, E + 0.05, ye - 0.2, ye + 0.02, W0, W1); for (const [a, b] of [[W0, h0], [h1, W1]]) B("trim", X - 0.05, X + 0.05, ye - 0.2, ye + 0.02, a, b); for (const v of [W0, W1]) B("trim", E, X, ye - 0.2, ye + 0.02, v - 0.05, v + 0.05);
    for (const [a, b] of [[p, q], [c[0], p], [c[3], p], [c[1], q], [c[2], q]]) bar("trim", a.clone().setY(a.y + 0.02), b.clone().setY(b.y + 0.02), 0.16, 0.07);     // ridge and hip caps
    B("brown", 5.14, 5.26, 10.62, 10.76, W0 + 0.2, W1 - 0.2);
    { const n = 13, g = (W1 - W0 - 1) / n; for (let i = 0; i <= n; i++) { const v = W0 + 0.5 + i * g, house = v > h0 - 0.2 && v < h1 + 0.2;
      post("brown", s * 5.2, v, PLAT, 11.7, 0.16, 0.18); post("brown", s * 5.2, v, PLAT, PLAT + 0.9, 0.25, 0.27); arc("brown", U(5.12, 9.55, v), U(3.3, 10.85, v)); bar("brown", U(5.2, 11.75, v), U(3.2, 10.72, v), 0.07, 0.1);
      if (!house) { arc("brown", U(5.28, 9.55, v), U(7.1, 11.2, v)); bar("brown", U(5.8, 12.18, v), U(8.3, 10.74, v), 0.07, 0.1); post("brown", s * 8.1, v, PLAT, 10.8, 0.14); }
      if (i < n) { arc("brown", V(s * 5.2, 9.75, v), V(s * 5.2, 10.6, v + g * 0.45), 4); arc("brown", V(s * 5.2, 9.75, v + g), V(s * 5.2, 10.6, v + g * 0.55), 4); lamp(s * 4.1, 10.3, v + g / 2); } } }

    /* the station house over the mouth of Quincy St */
    const a0 = 6.35, a1 = 12.1, w0 = h0 + 0.5, w1 = h1 - 0.5, top = 12.2, e0 = 5.72, e1 = 12.55, er = 9.15, yh = 13.95, k = [U(e0, top + 0.06, h0), U(e0, top + 0.06, h1), U(e1, top + 0.06, h1), U(e1, top + 0.06, h0)], m0 = U(er, yh, hm - 1.45), m1 = U(er, yh, hm + 1.45);
    houseWall(U(a0, 0, w0), U(a0, 0, w1), V(-s, 0, 0), PLAT, top, 5, [1, 3]); houseWall(U(a1, 0, w0), U(a1, 0, w1), V(s, 0, 0), PLAT - 0.3, top, 5);
    houseWall(U(a0, 0, w0), U(a1, 0, w0), V(0, 0, -1), PLAT, top, 3); houseWall(U(a0, 0, w1), U(a1, 0, w1), V(0, 0, 1), PLAT, top, 3);
    B("brown", WIDE - 0.05, a1 + 0.15, PLAT - 0.45, PLAT - 0.02, w0 - 0.15, w1 + 0.15);
    roof("roof", [k[0], k[1], m1, m0]); roof("roof", [k[3], k[2], m1, m0]); roof("roof", [k[0], k[3], m0], "x"); roof("roof", [k[1], k[2], m1], "x");
    for (const [a, b] of [[m0, m1], [k[0], m0], [k[3], m0], [k[1], m1], [k[2], m1]]) bar("trim", a.clone().setY(a.y + 0.02), b.clone().setY(b.y + 0.02), 0.16, 0.08);
    B("trim", e1 - 0.06, e1 + 0.04, top - 0.12, top + 0.07, h0, h1); for (const v of [h0, h1]) B("trim", e0, e1, top - 0.12, top + 0.07, v - 0.05, v + 0.05);

    /* the mezzanine under it: a landing joining the two street stairs, the passage under the tracks, and the flights up into the house */
    const z0 = Math.min(north[0], PASS[0]), z1 = south[0]; D("planks", 8.0, 11.9, z0, z1, MEZZ); for (const v of [z0 + 0.1, z1 - 0.1]) B("brown", 8.0, 11.9, MEZZ - 0.42, MEZZ - 0.13, v - 0.1, v + 0.1); for (const u of [8.1, 11.8]) B("brown", u - 0.1, u + 0.1, MEZZ - 0.42, MEZZ - 0.13, z0, z1);
    for (const v of [w0 + 0.1, w1 - 0.1]) { post("tan", s * 11.71, v, 0.3, PLAT - 0.47, 0.25); post("concrete", s * 11.71, v, -0.05, 0.32, 0.55); } for (const v of [w0 + 0.1, hm, w1 - 0.1]) post("brown", s * 8.1, v, MEZZ - 0.13, 7.7, 0.16); post("tan", s * 8.15, z1 - 0.3, 0, MEZZ - 0.42, 0.22);
    B("trim", 11.82, 11.88, MEZZ, MEZZ + 1.1, z0, z1); { const n = 6, g = (w1 - w0) / n; for (let i = 0; i < n; i++) { B("wall", 11.88, 11.92, MEZZ + 0.2, MEZZ + 0.9, w0 + i * g + 0.15, w0 + (i + 1) * g - 0.15); if (i) post("brown", s * 11.84, w0 + i * g, MEZZ, PLAT - 0.45, 0.1); } }
    poly("mesh", [U(11.84, MEZZ + 1.1, w0), U(11.84, MEZZ + 1.1, w1), U(11.84, PLAT - 0.45, w1), U(11.84, PLAT - 0.45, w0)], V(s, 0, 0), (t) => [t.z, t.y]);
    for (const v of [z0 + 0.05, z1 - 0.05]) { railing(U(8.05, MEZZ, v), U(8.45, MEZZ, v)); railing(U(10.15, MEZZ, v), U(11.8, MEZZ, v)); }
    for (const d of [-1, 1]) for (const u of [10.46, 11.64]) bar("brown", U(u, MEZZ, hm + d * 3.9), U(u, MEZZ + 2.5, hm + d * 0.5), 0.07, 0.3);
    for (const d of [-1, 1]) for (let i = 0; i < 13; i++) { const v = hm + d * (3.7 - i * 0.26); B("tread", 10.5, 11.6, MEZZ + (i + 1) * 0.19 - 0.05, MEZZ + (i + 1) * 0.19, v - 0.15, v + 0.15); }

    /* street stairs, exit stairs */
    stair(s * 9.3, north[0], north[1], MEZZ, 0, 0.78); stair(s * 9.3, south[0], south[1], MEZZ, 0, 0.78);
    stair(s * 7.7, W0, -52.6, PLAT, 0, 0.7); stair(s * exit[2], exit[0], exit[1], PLAT, 0, 0.7);

    /* the covered way from the house to the elevator, and the elevator (2018) */
    B("brown", WIDE, 10.2, PLAT - 0.35, PLAT - 0.02, h1, lift - 0.1); B("lift", 10.08, 10.2, PLAT - 0.02, 10.3, h1, lift - 0.1); B("lift", WIDE + 1.1, 10.2, PLAT - 0.02, 10.3, lift - 0.22, lift - 0.1);
    { const n = Math.round((lift - h1) / 2.2), g = (lift - 0.2 - h1) / n; for (let i = 0; i < n; i++) { B("window", 10.2, 10.23, PLAT + 1.0, PLAT + 1.75, h1 + i * g + 0.3, h1 + (i + 1) * g - 0.3); B("trim", 10.2, 10.27, PLAT, 10.3, h1 + i * g - 0.05, h1 + i * g + 0.05); post("brown", s * 10.05, h1 + i * g + 0.1, 7.3, PLAT - 0.35, 0.14); } }
    roof("roof", [U(WIDE - 0.1, 10.62, h1), U(10.35, 10.46, h1), U(10.35, 10.46, lift - 0.05), U(WIDE - 0.1, 10.62, lift - 0.05)]); B("trim", 10.3, 10.4, 10.3, 10.48, h1, lift - 0.05); B("trim", WIDE - 0.1, 10.4, 10.3, 10.48, lift - 0.12, lift - 0.02);
    const l0 = lift, l1 = lift + 2.55, f = 6.95, g1 = 9.3; B("lift", f, g1, 0.25, 12.8, l0, l1); B("concrete", f - 0.12, g1 + 0.12, -0.05, 0.25, l0 - 0.12, l1 + 0.12); B("lift-roof", f - 0.12, g1 + 0.12, 12.8, 13.0, l0 - 0.12, l1 + 0.12); B("cabinet", f + 0.7, g1 - 0.8, 13.0, 13.25, l0 + 0.8, l1 - 0.8);
    for (const u of [f, g1]) for (const v of [l0, l1]) post("trim", s * u, v, 0.22, 12.76, 0.16); for (const h of [3.0, 5.6, PLAT - 0.1, 10.7]) B("trim", f - 0.06, g1 + 0.06, h, h + 0.14, l0 - 0.06, l1 + 0.06);
    B("glass", g1 + 0.02, g1 + 0.05, 0.4, 2.7, l0 + 0.5, l1 - 0.5); B("cabinet", f - 0.05, f - 0.02, PLAT + 0.02, PLAT + 2.2, l0 + 0.6, l1 - 0.6); B("cabinet", f + 0.6, g1 - 0.6, 0.27, 2.45, l1 + 0.02, l1 + 0.05);
    // the flat cover by the elevator, out to the exit stair on the west side
    const f1 = s < 0 ? landing - 0.2 : l1 + 1.4; roof("roof", [U(5.6, 11.2, W1 + 0.2), U(6.8, 11.08, W1 + 0.2), U(6.8, 11.08, f1), U(5.6, 11.2, f1)]); for (const u of [5.6, 6.8]) B("trim", u - 0.04, u + 0.04, 10.95, u < 6 ? 11.22 : 11.1, W1 + 0.2, f1);
    for (const v of [W1 + 0.5, (W1 + f1) / 2, f1 - 0.3]) { post("brown", s * 5.75, v, PLAT, 11.05, 0.14); }

    /* lamp posts on the open south end, benches, and the gray equipment cabinets beside the west house */
    for (let v = landing + 3.5; v < S - 1; v += 6) { post("brown", s * 5.7, v, PLAT, 11.6, 0.1); arc("brown", U(5.7, 11.3, v), U(4.9, 11.75, v), 4); LAMPS.push([s * 4.9, 11.6, v]); }
    for (const v of [-34, -22, 11]) { B("door", 7.35, 7.8, PLAT + 0.42, PLAT + 0.48, v - 0.8, v + 0.8); B("door", 7.8, 7.86, PLAT + 0.55, PLAT + 0.9, v - 0.8, v + 0.8); for (const o of [-0.7, 0.7]) B("brown", 7.35, 7.85, PLAT, PLAT + 0.42, v + o - 0.04, v + o + 0.04); }
    if (s < 0) for (let i = 0; i < 4; i++) B("cabinet", 7.0, 7.7, PLAT + 0.02, PLAT + 2.1, h1 + 0.5 + i * 0.95, h1 + 1.4 + i * 0.95);
  }
  // the passage under the tracks, at the mezzanine's level
  { const v0 = PASS[0] + 0.25, v1 = PASS[1] - 0.25; deck("planks", -8.0, 8.0, v0, v1, MEZZ); for (const v of [v0 + 0.06, v1 - 0.06]) { box("tan", -8.0, 8.0, MEZZ - 0.45, MEZZ - 0.14, v - 0.08, v + 0.08); railing(V(-8.0, MEZZ, v), V(8.0, MEZZ, v)); for (const u of [-5.85, -2.55, 2.55, 5.85]) post("tan", u, v, MEZZ - 0.2, LY1 - 0.1, 0.09); } }

  /* ---- hand the geometry over: one mesh and one instanced box per material ---- */
  let triangles = 0;
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; line.add(k); triangles += g.p.length / 9; }
  const parts = (name, geo, material, list) => { const k = new THREE.InstancedMesh(geo, material, list.length); list.forEach((x, i) => k.setMatrixAt(i, x)); k.instanceMatrix.needsUpdate = true; k.name = name; k.castShadow = k.receiveShadow = true; line.add(k); triangles += list.length * (geo.index.count / 3); };
  const unit = new THREE.BoxGeometry(1, 1, 1); for (const [m, list] of Object.entries(I)) parts(m + "-parts", unit, M[m], list);
  parts("lamps", new THREE.ConeGeometry(0.26, 0.2, 10), M.lamp, LAMPS.map(([u, y, v]) => new THREE.Matrix4().makeTranslation(u, y, v)));
  root.userData.counts = { triangles, materials: Object.keys(M).length };
  return root;
}
