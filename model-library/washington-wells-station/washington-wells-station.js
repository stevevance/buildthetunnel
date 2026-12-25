/*
 * Washington/Wells station on the CTA's Loop elevated, over Wells St between Washington and Madison Streets, Chicago (100 N Wells St), as it
 * stands today: the 1995 station that replaced Randolph/Wells and Madison/Wells. Two side platforms, two tracks between them, the twin gabled
 * canopies tied together across the tracks by cream steel frames, the elevators, the mezzanine under the tracks, the street stairs, the south
 * exits past Madison St, and the elevated structure under it all. For Chicago Cityscape's Development Map. Exterior only.
 *
 * Coordinates: local metres round WASHINGTON_WELLS_STATION_CENTRE, x east, y up, z south; the group is placed at the centre's offset from
 * "origin". y = 0 is Wells St, about 180.8 m NAVD88. The line runs 1.12 degrees off north, so everything is built in a straight frame (u across,
 * east of the middle of the tracks; v along, south) and that frame is turned once. Its middle meets Quincy station's, the next one south.
 *
 * MEASURED
 *   - Plan: OpenStreetMap's canopies, elevators, stairs and mezzanine walkways. OpenStreetMap lies about 1.9 m west and 0.7 m north of the 2022
 *     LiDAR and the aerial here; the model keeps OpenStreetMap's frame, as the basemap and Quincy station do. Cross frames: the aerial.
 *   - Heights: 2022 Cook County LiDAR. Rail, platforms, canopy ridges and eaves, cross ties, elevator tops, stair covers, the center girder.
 * SCALED FROM PHOTOS: frames, king posts, railings, lamps, windbreaks, girders, trusses and columns.
 * ASSUMED: bents' places, columns' distance from the tracks, track centers (as at Quincy), which flights join mezzanine and platform, the
 * mezzanine's sides, the elevators' cladding, benches and shelters, wear.
 * LEFT OUT: signs, lettering, advertising, trains, people, interiors.
 *
 * Replaces OpenStreetMap ways 1175801195 and 1175801196 (canopies), 1176706141 and 1176706142 (elevators). Sources: washington-wells-station.md.
 *
 *   import { buildWashingtonWellsStation } from "./washington-wells-station.js";
 *   scene.add(buildWashingtonWellsStation({ THREE, origin }));      // needs a browser: the textures are painted on canvases
 */
export const WASHINGTON_WELLS_STATION_CENTRE = [-87.6338, 41.8827];
export const WASHINGTON_WELLS_STATION_BBOX = [-87.633992, 41.881589, -87.633711, 41.883013];   // west, south, east, north

const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const shift = (o) => [(WASHINGTON_WELLS_STATION_CENTRE[0] - o[0]) * kx(o[1]), (o[1] - WASHINGTON_WELLS_STATION_CENTRE[1]) * KY];

// The OpenStreetMap buildings this model replaces, in local metres: the east and west canopies, then the west and east elevators
const RINGS = [
  [[-2.97,60.29],[-4.87,-33.21],[-4.48,-33.21],[-2.98,-33.24],[0.75,-33.3],[1.38,-33.31],[1.49,-27.18],[1.66,-17.1],[3.51,-17.16],[3.97,10.53],[4.04,15.94],[4.13,22.88],[4.23,30.91],[2.69,30.91],[3.52,60.19],[2.01,60.21],[-1.23,60.27]],
  [[-13.47,-33.07],[-10.48,-33.11],[-9.78,-33.12],[-8.2,-33.15],[-7.43,-33.17],[-5.68,60.22],[-7.5,60.27],[-10.45,60.27],[-11.89,60.31],[-12.56,31],[-14.36,30.97],[-14.49,23.16],[-14.6,16.29],[-14.64,13.46],[-14.8,9.82],[-14.82,6.35],[-15.29,-16.94],[-13.67,-16.98],[-13.83,-27.33],[-13.92,-33.05]],
  [[-10.54,6.32],[-10.53,9.8],[-12.28,9.81],[-13.75,9.81],[-14.8,9.82],[-14.8,8.05],[-14.82,7.1],[-14.82,6.35],[-12.33,6.32]],
  [[4.31,6.14],[4.31,7.81],[4.32,9.61],[3.91,9.61],[2.77,9.62],[1.23,9.62],[-0.44,9.62],[-0.45,6.15],[1.27,6.14],[2.78,6.14],[3.27,6.14],[3.92,6.14]],
];
export function washingtonWellsStationBuildingFootprints(origin = WASHINGTON_WELLS_STATION_CENTRE) {
  const [sx, sz] = shift(origin); return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [+(x + sx).toFixed(2), +(z + sz).toFixed(2)]));
}

const TURN = 0.0195, AXIS0 = -5.5;                                           // the line's turn (radians) and its x at z = 0
const N = -34.5, S = 107.5;                                                  // the ends of the track structure, v
const RAIL = 7.15, PLAT = 8.25, MEZZ = 4.65;                                 // top of rail, platforms, mezzanine
const TRACK = 1.8, EDGE = 3.25;                                              // from the middle: tracks, platforms' edges
const P0 = -32.6, P1 = 105.4;                                                // the platforms' ends
const BENTS = [-32.5, -15.5, 1.5, 17, 32, 47, 62, 74.5, 93.5, 106], COLUMN = 6.3;
const CROSS = [3, 13];                                                       // the mezzanine's crossing under the tracks
const GIRDERS = [[1.7, 16.8, 8.1], [75, 93, 7.62]];                          // through girders between the tracks: over the crossing and Madison St
// The canopies' three stretches: ends, ridge height, the ridge's and the outer eave's distance from the middle, platform's outer edge
const ROOFS = [
  { a: -32.6, b: -16.2, ridge: 12.7, ru: 4.35, out: 7.6, eave: 11.8, edge: 7.55 },
  { a: -16.2, b: 31.2, ridge: 13.25, ru: 4.6, out: 9.35, eave: 11.85, edge: 9.2 },
  { a: 31.2, b: 60.5, ridge: 12.7, ru: 4.35, out: 7.65, eave: 11.85, edge: 7.55 },
];
const INNER = 1.5, EAVE = 11.95, SOUTH = 6.45;                               // the canopies' edges over the tracks; the open south platforms' outer side
const FRAMES = [[-32.6, 0], [-16.2, 1], [0.4, 1], [16.6, 1], [31.2, 1], [46.5, 2], [60.5, 2]];   // the cross frames: v, and which stretch's shape
// Flights from the platforms down to the mezzanine: u0, u1, top v, foot v
const FLIGHTS = [[6.1, 7.4, -24, -16.6], [7.8, 9.05, -13.6, -6.3], [7.5, 8.8, 23.3, 16]];
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };   // seeded, 0 to 1

export function buildWashingtonWellsStation({ THREE, origin = WASHINGTON_WELLS_STATION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "washington-wells-station";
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
  // riveted plate girders, painted rust brown: four panels between stiffeners
  const plate = (base, dark, light, seed) => tex(512, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 50, seed, "255,225,195", 0.06, 0.08); speck(g, w, h, 40, seed + 9, "30,16,10", 0.07, 0.06); for (let i = 0; i < 4; i++) { g.fillStyle = dark; g.fillRect(i * 128, 0, 9, h); g.fillStyle = light; g.fillRect(i * 128 + 9, 0, 4, h); for (let y = 8; y < h; y += 11) { g.fillStyle = dark; g.fillRect(i * 128 + 18, y, 3, 3); g.fillRect(i * 128 + 120, y, 3, 3); g.fillRect(i * 128 + 68, y, 3, 3); } } });
  // weathered planks, 8 to the tile
  const planks = (r0, seed) => tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = r0 + rnd(i, seed) * 30; g.fillStyle = "rgb(" + (v | 0) + "," + (v * 0.86 | 0) + "," + (v * 0.7 | 0) + ")"; g.fillRect(i * 32, 0, 32, h); g.fillStyle = "#4c3e32"; g.fillRect(i * 32, 0, 2, h); for (let k = 0; k < 9; k++) { g.fillStyle = "rgba(56,42,30,.2)"; g.fillRect(i * 32 + 3 + rnd(i, k) * 26, rnd(k, i) * h, 2, 30 + rnd(k, i + 9) * 90); } } });

  // railing pickets, six to the tile, clear between them
  const pickets = tex(192, 32, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#fff"; for (let i = 0; i < 6; i++) g.fillRect(i * 32 + 11, 0, 10, h); });

  /* ---- materials, all matte ---- */
  const M = {}, mat = (name, color, map = null, metres = 1, extra = {}) => { M[name] = new THREE.MeshStandardMaterial({ color, map, roughness: 0.85, metalness: 0, ...extra }); M[name].name = name; M[name].userData.metres = metres; };
  const TWO = { side: THREE.DoubleSide };
  mat("roof", 0xffffff, ribs("#c6c7c3", "#b1b3b0", "#d6d7d3"), 1.6); mat("under-roof", 0xffffff, ribs("#6d6a62", "#585650", "#7b786f"), 1.6);
  mat("cream", 0xffffff, wear("#dcd8c6", 81)); mat("panel", 0xffffff, wear("#cfc8b2", 101)); mat("pickets", 0xdcd8c6, pickets, 0.9, { alphaTest: 0.4, ...TWO });
  mat("tan", 0x90683f); mat("tan-plate", 0xffffff, plate("#946d43", "#6a4a2e", "#ad855a", 51), 4.8); mat("brown", 0xffffff, wear("#5b4a3a", 111));
  mat("planks", 0xffffff, planks(146, 61), 1.6); mat("walk", 0xffffff, planks(104, 71), 1.6); mat("tactile", 0x3f93cc); mat("ties", 0xffffff, wear("#5d4d40", 121)); mat("rail", 0x8d8076); mat("third", 0x6e655c);
  mat("glass", 0x9db2b6, null, 1, { transparent: true, opacity: 0.5, depthWrite: false, roughness: 0.6, ...TWO }); mat("window", 0x56666b, null, 1, { roughness: 0.55 });
  mat("concrete", 0xffffff, wear("#b4ab9c", 131)); mat("tread", 0x9a968c); mat("lift-roof", 0xffffff, wear("#a39f97", 141)); mat("steel", 0x9aa0a1); mat("lamp-box", 0xa8a59b); mat("glow", 0xf0b04a, null, 1, { emissive: 0xd98a20, emissiveIntensity: 0.35 }); mat("tube", 0xf4f1dc);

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
  // a lattice girder along the line, as in the 2025 photo: a deep riveted top chord, a bottom chord, uprights and leaning braces
  const lattice = (u, v0, v1, y0, y1) => { const n = Math.max(1, Math.round((v1 - v0) / 1.75)), w = (v1 - v0) / n; box("tan", u - 0.05, u + 0.05, y1 - 0.38, y1 - 0.05, v0, v1); box("tan", u - 0.15, u + 0.15, y1 - 0.05, y1, v0, v1); box("tan", u - 0.14, u + 0.14, y0, y0 + 0.13, v0, v1); for (let i = 0; i < n; i++) { const a = v0 + i * w, k = i % 2; bar("tan", V(u, k ? y1 - 0.38 : y0 + 0.13, a + 0.05), V(u, k ? y0 + 0.13 : y1 - 0.38, a + w - 0.05), 0.12, 0.1); if (i) post("tan", u, a, y0 + 0.13, y1 - 0.38, 0.1, 0.12); } };
  // a cream pipe railing from a to b, both on the floor: posts, a fat top pipe, a bottom rail and pickets
  const railing = (a, b, gap = 1.9) => {
    const L = a.distanceTo(b); if (L < 0.2) return; const n = Math.max(1, Math.round(L / gap)), out = b.clone().sub(a).cross(UP).normalize();
    for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); post("cream", p.x, p.z, p.y, p.y + 1.06, 0.09); }
    const lift = (p, h) => p.clone().setY(p.y + h), run = a.clone().setY(0), along = (p) => run.distanceTo(p.clone().setY(0)); bar("cream", lift(a, 1.1), lift(b, 1.1), 0.1, 0.1); bar("cream", lift(a, 0.92), lift(b, 0.92), 0.05, 0.05); bar("cream", lift(a, 0.14), lift(b, 0.14), 0.05, 0.06);
    poly("pickets", [lift(a, 0.16), lift(b, 0.16), lift(b, 0.9), lift(a, 0.9)], out, (p) => [along(p), p.y]);
  };
  const ROUND = [];                                                          // round steel columns: u, y0, y1, v, diameter

  /* ---- tracks: ties, running rails, guard timbers, third rails, and the plank walks ---- */
  for (let v = N + 0.25, i = 0; v < S - 0.1; v += 0.62, i++) for (const s of [-1, 1]) box("ties", s * 0.52, s * (3.02 + (i % 6 ? 0 : 0.1)), RAIL - 0.37, RAIL - 0.17, v - 0.11, v + 0.11);
  for (const s of [-1, 1]) {
    for (const r of [-0.7525, 0.7525]) { const u = s * TRACK + r; box("rail", u - 0.065, u + 0.065, RAIL - 0.17, RAIL - 0.12, N, S); box("rail", u - 0.035, u + 0.035, RAIL - 0.12, RAIL, N, S); }
    for (const r of [-1.0, 1.02]) box("ties", s * (TRACK + r) - 0.07, s * (TRACK + r) + 0.07, RAIL - 0.17, RAIL - 0.03, N, S);
    box("third", s * 0.61 - 0.05, s * 0.61 + 0.05, RAIL - 0.17, RAIL + 0.12, N + 0.4, S - 0.4); deck("walk", s * TRACK - 0.28, s * TRACK + 0.28, N, S, RAIL - 0.09, 0.07, "ties");
  }
  // the walk between the tracks, broken by the two through girders
  for (const [a, b] of [[N, GIRDERS[0][0] - 0.1], [GIRDERS[0][1] + 0.1, GIRDERS[1][0] - 0.1], [GIRDERS[1][1] + 0.1, S]]) deck("walk", -0.42, 0.42, a, b, RAIL - 0.09, 0.08, "ties");
  for (const [a, b, top] of GIRDERS) {
    for (const s of [-1, 1]) poly("tan-plate", [V(s * 0.14, 6.2, a), V(s * 0.14, 6.2, b), V(s * 0.14, top - 0.06, b), V(s * 0.14, top - 0.06, a)], V(s, 0, 0), (p) => [p.z, (p.y - 6.2) / (top - 6.2) * 4.8]);
    box("tan", -0.34, 0.34, top - 0.06, top, a, b); box("tan", -0.3, 0.3, 6.14, 6.2, a, b); for (const v of [a, b]) box("tan", -0.3, 0.3, 6.2, top - 0.06, v - 0.03, v + 0.03);
    for (let v = a + 0.75; v < b - 0.3; v += 0.75) box("tan", -0.29, 0.29, 6.2, top - 0.06, v - 0.025, v + 0.025);                          // stiffeners
  }

  /* ---- the structure: lattice girders under the rails and the platforms, plate cross girders on two street columns ---- */
  const LY0 = 5.3, LY1 = RAIL - 0.4, stops = [N, ...BENTS, S];
  for (const u of [-5.85, -2.55, -1.05, 1.05, 2.55, 5.85]) for (let i = 1; i < stops.length; i++) {
    if (Math.abs(u) > 5 && (i === 1 || i === stops.length - 1)) continue;                                                                       // only the track girders run on past the end bents
    const a = stops[i - 1] + (i > 1 ? 0.16 : 0), b = stops[i] - (i < stops.length - 1 ? 0.16 : 0), y1 = Math.abs(u) > 5 ? LY1 - 0.02 : LY1;
    if (a < CROSS[0] && b > CROSS[1]) { lattice(u, a, CROSS[0] - 0.1, LY0, y1); lattice(u, CROSS[1] + 0.1, b, LY0, y1); box("tan", u - 0.12, u + 0.12, y1 - 0.22, y1, CROSS[0] - 0.1, CROSS[1] + 0.1); } else lattice(u, a, b, LY0, y1);
  }
  for (const v of BENTS) {
    for (const s of [-1, 1]) poly("tan-plate", [V(-6.6, 5.05, v + s * 0.13), V(6.6, 5.05, v + s * 0.13), V(6.6, 6.6, v + s * 0.13), V(-6.6, 6.6, v + s * 0.13)], V(0, 0, s), (p) => [p.x, (p.y - 5.05) / 1.55 * 4.8]);
    for (const y of [4.99, 6.6]) box("tan", -6.65, 6.65, y, y + 0.07, v - 0.22, v + 0.22); for (const x of [-6.6, 6.6]) box("tan", x - 0.03, x + 0.03, 5.05, 6.6, v - 0.12, v + 0.12);
    const roofed = ROOFS.find((r) => v > r.a - 0.5 && v < r.b), reach = roofed ? roofed.edge : SOUTH;
    for (const s of [-1, 1]) {
      const c = s * COLUMN; box("tan", c - 0.19, c + 0.19, 0.3, 5.0, v - 0.05, v + 0.05); for (const q of [-0.19, 0.19]) box("tan", c + q - 0.04, c + q + 0.04, 0.3, 5.0, v - 0.19, v + 0.19);     // an H-shaped riveted column
      post("concrete", c, v, -0.05, 0.32, 0.7); post("tan", c, v, 4.75, 4.98, 0.62); const n = 5, R = 1.25;                                     // its footing, cap and curved knee
      for (let i = 0; i < n; i++) { const p = (k) => { const a = k / n * Math.PI / 2; return V(c - s * (0.2 + R * (1 - Math.cos(a))), 5.0 - R * (1 - Math.sin(a)), v); }; bar("tan", p(i), p(i + 1), 0.12, 0.12); }
      if (reach > 7) bar("tan", V(c, 6.55, v), V(s * (reach - 0.2), 7.6, v), 0.16, 0.24);                                                      // the arm out to the wider platform
      post("tan", s * 5.85, v, 6.67, 7.9, 0.24);
    }
  }
  for (const v of [N + 0.1, S - 0.1]) box("tan", -3.0, 3.0, LY0 + 0.75, LY1 - 0.02, v - 0.06, v + 0.06);

  /* ---- flights of steps from (v0, y0) down to (v1, y1) at u, with stringers and pipe rails; "cover" adds a roof on posts ---- */
  const steps = (u, v0, v1, y0, y1, half, cover = false) => {
    const n = Math.round((y0 - y1) / 0.18), run = Math.abs(v1 - v0), at = (t, h, q = 0) => V(u + q, y0 + (y1 - y0) * t + h, v0 + (v1 - v0) * t);
    for (let i = 1; i < n; i++) { const p = at((i - 0.5) / n, 0), y = y0 - i * (y0 - y1) / n; box("tread", u - half, u + half, y - 0.05, y, p.z - run / n * 0.56, p.z + run / n * 0.56); }
    for (const q of [-half - 0.04, half + 0.04]) {
      bar("cream", at(0, -0.12, q), at(1, 0.14, q), 0.07, 0.34); bar("cream", at(0, 1.02, q), at(1, 1.02, q), 0.09, 0.09);
      poly("pickets", [at(0, 0.06, q), at(1, 0.32, q), at(1, 0.98, q), at(0, 0.98, q)], V(Math.sign(q), 0, 0), (p) => [p.z, p.y]);
      if (cover) { const m = Math.round(run / 2.6); for (let i = 0; i <= m; i++) bar("cream", at(i / m, 0.03, q), at(i / m, 2.4, q), 0.08); bar("cream", at(0, 2.42, q), at(1, 2.42, q), 0.09, 0.12); }
    }
    if (cover) { const w = half + 0.24, c = [at(0, 2.58, -w), at(0, 2.58, w), at(1, 2.58, w), at(1, 2.58, -w)]; roof("roof", c, "x"); for (const q of [-w, w]) bar("cream", at(0, 2.5, q), at(1, 2.5, q), 0.06, 0.17); for (const t of [0, 1]) bar("cream", at(t, 2.5, -w), at(t, 2.5, w), 0.06, 0.17); }
  };

  /* ---- the cross frames: posts at the outer eaves, a tie above the ridges and one at the eaves right across the tracks, king posts, rafters ---- */
  for (const [v, k] of FRAMES) {
    const { ridge, ru, out, eave } = ROOFS[k], T = ridge + 0.32, x = out + 0.06, B = EAVE - 0.28;
    box("cream", -x, x, T - 0.2, T, v - 0.11, v + 0.11); box("cream", -x, x, B - 0.18, B, v - 0.1, v + 0.1);
    for (const s of [-1, 1]) {
      post("cream", s * x, v, PLAT - 0.3, T + 0.03, 0.2, 0.24); post("cream", s * ru, v, B, T - 0.2, 0.17); post("cream", s * (INNER - 0.1), v, B, T - 0.2, 0.17); post("cream", s * (x - 0.9), v, B - 0.18, B - 0.1, 0.3);
      bar("cream", V(s * INNER, EAVE - 0.24, v), V(s * ru, ridge - 0.24, v), 0.24, 0.2); bar("cream", V(s * out, eave - 0.24, v), V(s * ru, ridge - 0.24, v), 0.24, 0.2);
      for (const d of [-0.32, 0.32]) ROUND.push([s * (x - 0.75), PLAT, B - 0.1, v + d, 0.2]);                                                   // the pair of round steel columns
    }
  }

  for (const s of [-1, 1]) {
    const U = (u, y, v) => V(s * u, y, v), B = (m, u0, u1, y0, y1, v0, v1) => box(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), y0, y1, v0, v1);
    const D = (m, u0, u1, v0, v1, y = PLAT) => deck(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), v0, v1, y);

    /* the platform: a blue tactile strip, then planks, cut round the three flights down to the mezzanine */
    const strips = [...ROOFS.map((r) => [r.a, r.b, r.edge]), [ROOFS[2].b, P1, SOUTH]];
    B("brown", EDGE + 0.02, EDGE + 0.6, PLAT - 0.14, PLAT, P0, P1); poly("tactile", [U(EDGE, PLAT + 0.012, P0), U(EDGE + 0.6, PLAT + 0.012, P0), U(EDGE + 0.6, PLAT + 0.012, P1), U(EDGE, PLAT + 0.012, P1)], UP, (p) => [p.z, p.x]);
    for (const [a, b, e] of strips) {
      const holes = FLIGHTS.map(([u0, u1, v0, v1]) => [u0, u1, Math.min(v0, v1), Math.max(v0, v1)]).filter((h) => h[2] < b && h[3] > a).sort((p, q) => p[2] - q[2]); let v = a;
      for (const [u0, u1, h0, h1] of holes) { const z0 = Math.max(a, h0), z1 = Math.min(b, h1); if (z0 > v) D("planks", EDGE + 0.6, e, v, z0); D("planks", EDGE + 0.6, u0, z0, z1); if (e - u1 > 0.05) D("planks", u1, e, z0, z1); v = z1; }
      if (b > v) D("planks", EDGE + 0.6, e, v, b);
      girder("tan-plate", "tan", s * (e - 0.1), a + 0.02, b - 0.02, 7.3, PLAT - 0.16, 0.2);
      for (let z = a + 1; z < b; z += 2.2) B("brown", EDGE + 0.26, e - 0.16, PLAT - 0.36, PLAT - 0.14, z - 0.07, z + 0.07);
    }
    girder("tan-plate", "tan", s * (EDGE + 0.14), P0, P1, 6.86, PLAT - 0.16, 0.2);
    for (const [u0, u1, t, f] of FLIGHTS) {
      const um = (u0 + u1) / 2, far = f + Math.sign(f - t) * 0.05; steps(s * um, t, f, PLAT, MEZZ, (u1 - u0) / 2 - 0.08);
      railing(U(u0 - 0.06, PLAT, t), U(u0 - 0.06, PLAT, far)); railing(U(u0, PLAT, far), U(u1, PLAT, far)); if (u1 < 8.7) railing(U(u1 + 0.06, PLAT, t), U(u1 + 0.06, PLAT, far));
    }

    /* railings: both ends, the narrower stretches, and the open south platform up to its exit */
    const y = PLAT, n = ROOFS[0], m = ROOFS[1], z = ROOFS[2], X = [101.4, 104.4];
    railing(U(EDGE + 0.1, y, P0 + 0.08), U(n.edge - 0.1, y, P0 + 0.08)); railing(U(n.edge - 0.1, y, P0 + 0.08), U(n.edge - 0.1, y, n.b - 0.18)); railing(U(n.edge, y, m.a + 0.08), U(m.edge - 0.1, y, m.a + 0.08)); railing(U(z.edge, y, m.b - 0.08), U(m.edge - 0.1, y, m.b - 0.08));
    railing(U(z.edge - 0.1, y, z.a), U(z.edge - 0.1, y, z.b)); railing(U(SOUTH - 0.1, y, z.b), U(z.edge - 0.1, y, z.b)); railing(U(SOUTH - 0.1, y, z.b), U(SOUTH - 0.1, y, X[0])); railing(U(SOUTH - 0.1, y, X[1]), U(SOUTH - 0.1, y, P1 - 0.08)); railing(U(EDGE + 0.1, y, P1 - 0.08), U(SOUTH - 0.1, y, P1 - 0.08));

    /* the canopy: two slopes per stretch, cream edges, rafters and ties below, posts at the outer side, a line of light */
    for (const { a, b, ridge, ru, out, eave } of ROOFS) {
      const v0 = a + 0.01, v1 = b - 0.01; roof("roof", [U(INNER, EAVE, v0), U(INNER, EAVE, v1), U(ru, ridge, v1), U(ru, ridge, v0)]); roof("roof", [U(out, eave, v0), U(out, eave, v1), U(ru, ridge, v1), U(ru, ridge, v0)]);
      B("cream", ru - 0.12, ru + 0.12, ridge - 0.03, ridge + 0.05, v0, v1); B("cream", INNER - 0.08, INNER + 0.05, EAVE - 0.24, EAVE + 0.05, v0, v1); B("cream", out - 0.05, out + 0.08, eave - 0.24, eave + 0.05, v0, v1);
      B("tube", 4.0, 4.16, 11.3, 11.38, v0 + 1, v1 - 1); B("under-roof", 3.96, 4.2, 11.38, 11.46, v0 + 1, v1 - 1);
      const k = Math.round((b - a) / 5.3), g = (b - a) / k;
      for (let i = 0; i <= k; i++) {
        const v = a + i * g + (i ? 0 : 0.5) - (i === k ? 0.5 : 0); post("cream", s * (out - 0.25), v, PLAT, eave - 0.2, 0.12);
        bar("under-roof", U(INNER, EAVE - 0.18, v), U(ru, ridge - 0.18, v), 0.1, 0.13); bar("under-roof", U(out, eave - 0.18, v), U(ru, ridge - 0.18, v), 0.1, 0.13); bar("under-roof", U(INNER, 11.72, v), U(out, 11.6, v), 0.08, 0.1); post("under-roof", s * ru, v, 11.7, ridge - 0.15, 0.08);
        if (i < k) for (const [e, h] of [[INNER, EAVE], [out, eave]]) bar("under-roof", U(e, h - 0.2, v), U(ru, ridge - 0.22, v + g / 2), 0.06, 0.08);
      }
    }

    /* the windbreak along the wide middle: cream panels below, a band of windows above, open at the elevator */
    for (const [a, b] of [[m.a + 0.3, 6.9], [10.5, m.b - 0.3]]) {
      const u = m.edge - 0.1, k = Math.round((b - a) / 1.75), g = (b - a) / k; B("panel", u - 0.05, u + 0.05, PLAT, PLAT + 1.05, a, b); B("glass", u - 0.015, u + 0.015, PLAT + 1.05, PLAT + 2.3, a, b); B("panel", u - 0.05, u + 0.05, PLAT + 2.3, PLAT + 2.62, a, b); B("cream", u - 0.08, u + 0.08, PLAT + 1.0, PLAT + 1.1, a, b);
      for (let i = 0; i <= k; i++) post("cream", s * u, a + i * g, PLAT, PLAT + 2.66, 0.13);
    }

    /* the platform elevator, its housing standing through the canopy, and the street elevator under the mezzanine beside it */
    const e0 = 5.25, e1 = 9.65, l0 = 7.05, l1 = 10.35; B("panel", e0, e1, MEZZ - 0.4, 14.55, l0, l1); B("lift-roof", e0 - 0.1, e1 + 0.1, 14.55, 14.75, l0 - 0.1, l1 + 0.1);
    for (const u of [e0, e1]) for (const v of [l0, l1]) post("cream", s * u, v, PLAT, 14.52, 0.14); for (const h of [10.9, 13.4]) B("cream", e0 - 0.05, e1 + 0.05, h, h + 0.1, l0 - 0.05, l1 + 0.05);
    B("window", e0 - 0.05, e0 + 0.02, PLAT + 0.02, PLAT + 2.15, 8.0, 9.4); B("cream", e0 - 0.09, e0 + 0.02, PLAT + 2.15, PLAT + 2.28, 7.85, 9.55); for (let i = 0; i < 4; i++) B("steel", e0 + 0.9, e1 - 0.9, 13.72 + i * 0.16, 13.8 + i * 0.16, l0 - 0.05, l1 + 0.05);   // louvers
    B("panel", 6.95, 9.55, 0.2, MEZZ - 0.4, 6.2, 8.2); B("concrete", 6.85, 9.65, -0.05, 0.2, 6.1, 8.3); B("window", 9.53, 9.6, 0.24, 2.4, 6.6, 7.8); for (const u of [6.95, 9.55]) for (const v of [6.2, 8.2]) post("cream", s * u, v, 0.2, MEZZ - 0.42, 0.14);

    /* the mezzanine's gallery beside the tracks: a floor on beams, railings to the north, windowed walls round the turnstiles */
    const g0 = 6.72, g1 = 9.3, a = -16.6, b = 16; D("walk", g0, g1, a, b, MEZZ); for (const u of [g0 + 0.1, g1 - 0.1]) B("tan", u - 0.1, u + 0.1, MEZZ - 0.42, MEZZ - 0.13, a, b); for (let v = a + 0.1; v < b; v += 3.6) B("tan", g0, g1, MEZZ - 0.36, MEZZ - 0.14, v - 0.07, v + 0.07);
    railing(U(g1 - 0.06, MEZZ, a), U(g1 - 0.06, MEZZ, -5)); railing(U(g0 + 0.06, MEZZ, -15), U(g0 + 0.06, MEZZ, -5));
    const wall = (u, v0, v1, top) => { const k = Math.max(1, Math.round((v1 - v0) / 1.8)), g = (v1 - v0) / k; B("panel", u - 0.05, u + 0.05, MEZZ, top, v0, v1); for (let i = 0; i < k; i++) { B("window", u - 0.07, u + 0.07, MEZZ + 1.1, MEZZ + 2.1, v0 + i * g + 0.14, v0 + (i + 1) * g - 0.14); post("cream", s * u, v0 + i * g, MEZZ, top, 0.18); } post("cream", s * u, v1, MEZZ, top, 0.18); };
    wall(g1 - 0.06, -5, 6.9, 7.3); wall(g1 - 0.06, 10.5, b, 7.3); B("panel", g0, g1, MEZZ, 7.3, -5.05, -4.95); B("window", 7.4, 8.6, MEZZ + 0.03, MEZZ + 2.15, -5.09, -4.91);
    for (const v of [a + 0.2, -11, -5.4, b - 0.2]) post("cream", s * (g1 - 0.1), v, MEZZ, 7.3, 0.14); for (const v of [a + 0.3, -4.6, b - 0.3]) { post("tan", s * 9.0, v, 0.25, MEZZ - 0.42, 0.22); post("concrete", s * 9.0, v, -0.05, 0.26, 0.5); }

    /* the stairs to the street: south of Washington St, up to the mezzanine; and at the platform's south end, past Madison St */
    steps(s * 8.55, a, -28, MEZZ, 0, 0.72, true); const su = s < 0 ? 8.6 : 9.1; steps(s * su, X[1], 122.3, PLAT, 0, 0.72, true);
    D("planks", SOUTH, su + 0.8, X[0], X[1]); for (const v of [X[0] + 0.1, X[1] - 0.1]) B("tan", 5.9, su + 0.8, PLAT - 0.42, PLAT - 0.14, v - 0.09, v + 0.09);
    railing(U(SOUTH, y, X[0] + 0.05), U(su + 0.75, y, X[0] + 0.05)); railing(U(su + 0.75, y, X[0] + 0.05), U(su + 0.75, y, X[1])); railing(U(SOUTH, y, X[1] - 0.05), U(su - 0.76, y, X[1] - 0.05));
    B("roof", SOUTH - 0.1, su + 0.98, 10.84, 10.94, X[0] - 0.15, X[1] + 0.1); B("cream", SOUTH - 0.05, su + 0.93, 10.68, 10.83, X[0] - 0.1, X[1] + 0.05); for (const u of [SOUTH + 0.05, su + 0.8]) for (const v of [X[0] + 0.05, X[1] - 0.05]) post("cream", s * u, v, PLAT, 10.7, 0.12);
    for (const [v, h] of [[X[1] - 0.4, PLAT - 0.42], [113, 4.0]]) { post("tan", s * su, v, 0.2, h, 0.22); post("concrete", s * su, v, -0.05, 0.25, 0.5); }

    /* gooseneck lamps along the open platform: a pole at the railing, a neck bent toward the tracks, a box with an amber lens; a pipe guard at each */
    for (let i = 0; i < 12; i++) {
      const v = 62.6 + i * 3.35, u = SOUTH - 0.24, h = PLAT + 2.75, p = (t) => U(u - 0.75 * (1 - Math.cos(t)), h + 0.62 * Math.sin(t), v); post("cream", s * u, v, PLAT, h, 0.1);
      for (let k = 0; k < 5; k++) bar("cream", p(k * Math.PI / 10), p((k + 1) * Math.PI / 10), 0.09, 0.09);
      bar("lamp-box", U(u - 0.7, h + 0.64, v), U(u - 1.5, h + 0.5, v), 0.42, 0.24); bar("glow", U(u - 0.76, h + 0.5, v), U(u - 1.46, h + 0.375, v), 0.34, 0.04);
      if (i % 2) { bar("cream", U(u - 0.28, PLAT + 0.95, v - 1), U(u - 0.28, PLAT + 0.95, v + 1), 0.08); for (const d of [-1, 1]) bar("cream", U(u - 0.28, PLAT + 0.95, v + d), U(SOUTH - 0.1, PLAT + 0.95, v + d), 0.08); }
    }

    /* benches, bins and glass shelters */
    for (const v of [-28.5, -2, 27, 36, 43, 56]) { const u = (v > -16 && v < 31 ? 8.4 : 6.6); B("steel", u - 0.25, u + 0.25, PLAT + 0.42, PLAT + 0.5, v - 0.9, v + 0.9); for (const d of [-0.7, 0.7]) B("steel", u - 0.2, u + 0.2, PLAT, PLAT + 0.42, v + d - 0.05, v + d + 0.05); B("steel", u - 0.28, u + 0.28, PLAT, PLAT + 1.0, v + 1.5, v + 2.1); }
    for (const v of [2.5, 39, 52]) { for (const d of [-1.1, 1.1]) { B("glass", 5.0, 6.6, PLAT + 0.12, PLAT + 2.2, v + d - 0.015, v + d + 0.015); for (const u of [5.0, 6.6]) post("steel", s * u, v + d, PLAT, PLAT + 2.25, 0.07); } B("glass", 6.585, 6.615, PLAT + 0.12, PLAT + 2.2, v - 1.05, v + 1.05); B("steel", 4.96, 6.64, PLAT + 2.25, PLAT + 2.31, v - 1.15, v + 1.15); }
  }
  // the mezzanine's crossing under the tracks: a floor, and a windowed wall on each side
  deck("walk", -6.72, 6.72, CROSS[0], CROSS[1], MEZZ); for (let v = CROSS[0] + 0.1; v <= CROSS[1]; v += 2.45) box("tan", -6.72, 6.72, MEZZ - 0.42, MEZZ - 0.14, v - 0.08, v + 0.08);
  for (const v of [CROSS[0] + 0.05, CROSS[1] - 0.05]) { box("panel", -6.68, 6.68, MEZZ, 6.5, v - 0.05, v + 0.05); for (let i = 0; i < 7; i++) box("window", -6.5 + i * 1.86, -4.9 + i * 1.86, MEZZ + 0.75, MEZZ + 1.6, v - 0.07, v + 0.07); }

  /* ---- hand the geometry over: one mesh and one instanced box per material ---- */
  let triangles = 0;
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; line.add(k); triangles += g.p.length / 9; }
  const parts = (name, geo, material, list) => { const k = new THREE.InstancedMesh(geo, material, list.length); list.forEach((x, i) => k.setMatrixAt(i, x)); k.instanceMatrix.needsUpdate = true; k.name = name; k.castShadow = k.receiveShadow = true; line.add(k); triangles += list.length * (geo.index.count / 3); };
  const unit = new THREE.BoxGeometry(1, 1, 1); for (const [m, list] of Object.entries(I)) parts(m + "-parts", unit, M[m], list);
  parts("columns", new THREE.CylinderGeometry(0.5, 0.5, 1, 12), M.steel, ROUND.map(([u, y0, y1, v, d]) => new THREE.Matrix4().makeScale(d, y1 - y0, d).setPosition(u, (y0 + y1) / 2, v)));
  root.userData.counts = { triangles, materials: Object.keys(M).length };
  return root;
}
