/*
 * Adams/Wabash station on the CTA's Loop elevated, over Wabash Ave at Adams St, Chicago, as it stands today: two side platforms, two tracks
 * between them, the white canopies with their skylights, the two bridges over the tracks, the street stairs, the mezzanine under the tracks,
 * the south exit stair, and the stretch of elevated structure under them. For Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round ADAMS_WABASH_STATION_CENTRE, x east, y up, z south; the group is placed at the centre's offset from "origin".
 * y = 0 is Wabash Ave, about 181.0 m NAVD88. The line runs 1.09 degrees off north, so everything is built in a straight frame (u across, east
 * of the middle of the tracks; v along, south) and that frame is turned once.
 *
 * MEASURED (2022 Cook County LiDAR and the aerial): rail about 7.15 m, platforms 8.2, flat canopies 10.8 to 11.25, pitched canopies' ridge
 * 12.35, bridges' roofs 15.25, landings' roofs 7.6; the ends and widths of the canopies, skylights, bridges, stairs and platforms.
 * SCALED FROM PHOTOS (2003 to 2011): posts, brackets, bands of color, railings, the bridges' girders and parapets, stair covers.
 * ASSUMED: bents' places, columns' distance from the tracks, track centers, bridge floors (12.3 m), the mezzanine's floor and walls, wear.
 * LEFT OUT: signs, lettering, trains, people, interiors. The stairs from the mezzanine up to the platforms are drawn as dark openings.
 *
 * OpenStreetMap lies about 2.1 m west and 0.6 m north of the LiDAR and aerial here; the model is moved into OpenStreetMap's frame, as Quincy is.
 * Replaces OpenStreetMap relation 15910908 (the canopies and bridges). Its outline wasn't in the site data, so the footprints are this model's.
 * Track structure, stairs and textures follow quincy-station.js, so the two can join up later. Sources: adams-wabash-station.md.
 *
 *   import { buildAdamsWabashStation } from "./adams-wabash-station.js";
 *   scene.add(buildAdamsWabashStation({ THREE, origin }));          // needs a browser: the textures are painted on canvases
 */
export const ADAMS_WABASH_STATION_CENTRE = [-87.6260, 41.8795];
export const ADAMS_WABASH_STATION_BBOX = [-87.626277, 41.878864, -87.625996, 41.880174];   // west, south, east, north

const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const shift = (o) => [(ADAMS_WABASH_STATION_CENTRE[0] - o[0]) * kx(o[1]), (o[1] - ADAMS_WABASH_STATION_CENTRE[1]) * KY];
const TURN = 0.0191, AXIS0 = -11.25, ALONG0 = -0.6;                          // the line's turn (radians), its x and z at v = 0

// The canopies and bridges of OpenStreetMap relation 15910908, as measured, in the straight frame [u, v]
const RINGS = [
  [[-3, -71], [-7, -71], [-7, -41.5], [-8.75, -36.6], [-8.75, 35.4], [-6, 35.4], [-6, 67.6], [-3, 67.6]],
  [[3, -55.6], [7.25, -55.6], [7.25, -43.9], [8.9, -43.9], [8.9, 35.6], [7.3, 35.6], [7.3, 52.2], [3, 52.2]],
  [[-3, -36.6], [3, -36.6], [3, -34.2], [-3, -34.2]], [[-3, 29.5], [3, 29.5], [3, 31.9], [-3, 31.9]],
];
export function adamsWabashStationBuildingFootprints(origin = ADAMS_WABASH_STATION_CENTRE) {
  const [sx, sz] = shift(origin), c = Math.cos(TURN), n = Math.sin(TURN);
  return RINGS.map((r) => [...r, r[0]].flatMap(([u, v]) => [+(AXIS0 + u * c + v * n + sx).toFixed(2), +(ALONG0 - u * n + v * c + sz).toFixed(2)]));
}

const N = -74, S = 71;                                                       // the ends of the track structure, v
const RAIL = 7.15, PLAT = 8.2, MEZZ = 4.45, BRIDGE = 12.3;                   // top of rail, platforms, mezzanine, bridge floors
const TRACK = 1.8, EDGE = 3.2, WIDE = 8.6;                                   // from the middle: tracks, platforms' edges, the wide platforms' outer side
const W0 = -43.6, W1 = 35.6, E_END = 52.6;                                   // the wide part of the platforms; the east platform's south end
const BENTS = [-72, -58, -44, -30, -15, 8, 23, 38, 53, 68], COLUMN = 6.3;
const PASS = [-10.9, 6.7];                                                   // the mezzanine under the tracks
const NB = [-36.6, -34.2], SB = [29.5, 31.9], SKY = [-12.5, 8.3];            // the two bridges, the skylights
/*
 * West (s = -1) and east (s = 1). plat: the platform's stretches, [from, to, outer side]. flat: the nearly flat canopies, [from, to, outer
 * side, height by the tracks, height outside]. pitch: the ridged ones, [from, to, outer side], cut back where a bridge stair comes through.
 * up: the stairs to the bridges, [middle, top, foot]. street: the street stairs, [top, foot].
 */
const SIDES = [
  { s: -1, plat: [[-71.6, W0, 6.8], [W0, W1, WIDE], [W1, 68.2, 5.8]], flat: [[-71, -41.5, 7.0, 11.25, 10.9], [35.4, 67.6, 6.0, 11.05, 10.8]],
    pitch: [[-41.5, NB[0], 7.6], [NB[1], -28.6, 6.4], [-28.6, SKY[0], 8.75], [SKY[1], 23.9, 8.75], [23.9, SB[0], 6.4], [SB[1], 35.4, 8.0]],
    up: [[7.4, NB[1], -28.2], [7.4, SB[0], 23.5]], street: [[-11.4, -19.0], [7.0, 14.2]], end: 67.6 },
  { s: 1, plat: [[-72, -55.6, 5.4], [-55.6, W0, 7.0], [W0, W1, WIDE], [W1, E_END, 7.0]], flat: [[-55.6, -41, 7.25, 11.25, 10.8], [35.6, 52.2, 7.3, 11.2, 10.9]],
    pitch: [[-41, NB[0], 6.8], [NB[1], -28.6, 6.8], [-28.6, SKY[0], 8.9], [SKY[1], 23.9, 8.9], [23.9, SB[0], 6.8], [SB[1], 35.6, 8.6]],
    up: [[7.6, NB[0], -42.6], [7.6, NB[1], -28.2], [7.6, SB[0], 23.5]], street: [[-11.4, -19.6], [7.0, 14.0]], end: 52.2 },
];
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };   // seeded, 0 to 1

export function buildAdamsWabashStation({ THREE, origin = ADAMS_WABASH_STATION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "adams-wabash-station";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const line = new THREE.Group(); line.name = "line"; line.position.set(AXIS0, 0, ALONG0); line.rotation.y = TURN; root.add(line);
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
  // riveted plate girders, painted: four panels between stiffeners
  const plate = (base, dark, light, seed) => tex(512, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 50, seed, "255,225,195", 0.12, 0.08); speck(g, w, h, 40, seed + 9, "30,16,10", 0.2, 0.06); for (let i = 0; i < 4; i++) { g.fillStyle = dark; g.fillRect(i * 128, 0, 9, h); g.fillStyle = light; g.fillRect(i * 128 + 9, 0, 4, h); for (let y = 8; y < h; y += 11) { g.fillStyle = dark; g.fillRect(i * 128 + 18, y, 3, 3); g.fillRect(i * 128 + 120, y, 3, 3); g.fillRect(i * 128 + 68, y, 3, 3); } } });
  // weathered planks, 8 to the tile
  const planks = (r0, seed) => tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = r0 + rnd(i, seed) * 30; g.fillStyle = "rgb(" + (v | 0) + "," + (v * 0.86 | 0) + "," + (v * 0.7 | 0) + ")"; g.fillRect(i * 32, 0, 32, h); g.fillStyle = "#4c3e32"; g.fillRect(i * 32, 0, 2, h); for (let k = 0; k < 9; k++) { g.fillStyle = "rgba(56,42,30,.2)"; g.fillRect(i * 32 + 3 + rnd(i, k) * 26, rnd(k, i) * h, 2, 30 + rnd(k, i + 9) * 90); } } });

  // the platform railings: crossed bars between plain uprights, cut out of a clear ground
  const fence = tex(256, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = "#d8d3c3"; g.lineWidth = 7; const l = (a, b, c, d) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }; l(0, 30, w, 30); l(0, 122, w, 122); for (const x of [4, 100, 156, 252]) l(x, 30, x, 122); for (const x of [0, 156]) { l(x + 4, 30, x + 52, 122); l(x + 52, 30, x + 96, 122); l(x + 96, 30, x + 52, 122); l(x + 52, 30, x + 4, 122); } });
  // skylights: gray-green panes in light bars, one tile 1.5 m along and 1.2 m up
  const panes = tex(128, 128, (g, w, h) => { g.fillStyle = "#6f7c76"; g.fillRect(0, 0, w, h); speck(g, w, h, 30, 5, "230,240,235", 0.2, 0.15); g.fillStyle = "#d6dad2"; g.fillRect(0, 0, 8, h); g.fillRect(64, 0, 8, h); g.fillRect(0, 0, w, 7); });

  /* ---- materials, all matte ---- */
  const M = {}, mat = (name, color, map = null, metres = 1, extra = {}) => { M[name] = new THREE.MeshStandardMaterial({ color, map, roughness: 0.85, metalness: 0, ...extra }); M[name].name = name; M[name].userData.metres = metres; };
  const TWO = { side: THREE.DoubleSide };
  mat("roof", 0xffffff, ribs("#dedcd3", "#cfcdc3", "#e8e6de"), 2.4); mat("under-roof", 0xffffff, ribs("#b9b5a8", "#a5a195", "#c4c0b3"), 1.6); mat("stair-roof", 0xffffff, ribs("#84695a", "#6c5548", "#977b6b"), 1.1);
  mat("cream", 0xffffff, wear("#d3cdbc", 81)); mat("plate", 0xffffff, plate("#c9c1ac", "#998c74", "#dcd5c3", 31), 4.8);
  mat("tan", 0xffffff, wear("#8b6d49", 91)); mat("tan-plate", 0xffffff, plate("#8c6e48", "#675034", "#a3855b", 51), 4.8);
  mat("panel", 0xffffff, wear("#bdb5a2", 101)); mat("window", 0x5f6a6b, null, 1, { roughness: 0.6 }); mat("skylight", 0xffffff, panes, 1.5, { transparent: true, opacity: 0.8, roughness: 0.6, ...TWO });
  mat("planks", 0xffffff, planks(104, 61), 1.6); mat("walk", 0xffffff, planks(96, 71), 1.6); mat("tactile", 0x3f94c8); mat("ties", 0xffffff, wear("#574739", 121)); mat("rail", 0x8d8178); mat("third", 0x6e655c);
  mat("mesh", 0xb9b2a2, null, 1, { transparent: true, opacity: 0.55, depthWrite: false, ...TWO }); mat("fence", 0xffffff, fence, 1, { alphaTest: 0.4, ...TWO });
  mat("concrete", 0xffffff, wear("#b0a89a", 131)); mat("tread", 0x8b7b66); mat("well", 0x2c2925); mat("cabinet", 0x3d566b); mat("lamp", 0x9fb0a8); mat("band-red", 0xa8412f); mat("band-green", 0x2f4a3c); mat("band-brown", 0x4a2f26);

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
  const deck = (m, u0, u1, v0, v1, y, t = 0.12, under = "tan") => { poly(m, [V(u0, y, v0), V(u1, y, v0), V(u1, y, v1), V(u0, y, v1)], UP, (p) => [p.z, p.x]); box(under, u0, u1, y - t - 0.01, y - 0.01, v0, v1); };
  // a roof plane and its dark underside; ribs run up the slope: "along" is the axis the eave follows
  const roof = (m, pts, along = "z") => { const o = along === "z" ? "x" : "z"; poly(m, pts, UP, (p) => [p[along], p[o]]); poly("under-roof", pts.map((p) => V(p.x, p.y - 0.09, p.z)), V(0, -1, 0), (p) => [p[along], p[o]]); };
  // a plate girder along the line: two riveted faces and two flanges
  const girder = (m, flange, u, v0, v1, y0, y1, fl = 0.3) => { for (const s of [-1, 1]) { const x = u + s * 0.04; poly(m, [V(x, y0, v0), V(x, y0, v1), V(x, y1, v1), V(x, y1, v0)], V(s, 0, 0), (p) => [p.z, (p.y - y0) / (y1 - y0) * M[m].userData.metres]); } for (const y of [y0, y1 - 0.06]) box(flange, u - fl / 2, u + fl / 2, y, y + 0.06, v0, v1); for (const v of [v0 + 0.02, v1 - 0.02]) box(flange, u - 0.06, u + 0.06, y0, y1, v - 0.02, v + 0.02); };
  // a lattice girder along the line
  const lattice = (u, v0, v1, y0, y1) => { const n = Math.max(1, Math.round((v1 - v0) / 2.1)), w = (v1 - v0) / n; for (const y of [y0 + 0.07, y1 - 0.07]) box("tan", u - 0.12, u + 0.12, y - 0.07, y + 0.07, v0, v1); for (let i = 0; i < n; i++) { const a = v0 + i * w, k = i % 2; bar("tan", V(u, k ? y1 - 0.12 : y0 + 0.12, a), V(u, k ? y0 + 0.12 : y1 - 0.12, a + w), 0.09, 0.09); if (i) post("tan", u, a, y0 + 0.12, y1 - 0.12, 0.07, 0.09); } };
  // a railing from a to b, both on the floor: posts, two rails and the crossed bars between
  const railing = (a, b, gap = 1.7) => {
    const L = a.distanceTo(b); if (L < 0.2) return; const n = Math.max(1, Math.round(L / gap)), d = b.clone().sub(a).normalize(), up = (p, h) => p.clone().setY(p.y + h);
    for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); post("cream", p.x, p.z, p.y, p.y + 1.12, 0.07); }
    bar("cream", up(a, 1.1), up(b, 1.1), 0.05, 0.07);
    poly("fence", [up(a, 0.06), up(b, 0.06), up(b, 1.06), up(a, 1.06)], V(-d.z, 0, d.x), (p) => [p.distanceTo(V(a.x, p.y, a.z)) / L * n, p.y - a.y - 0.06]);
  };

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
  for (const u of [-5.6, -2.55, -1.05, 1.05, 2.55, 5.6]) for (let i = 1; i < stops.length; i++) {
    if (u > 5 && stops[i - 1] > E_END - 1) continue;                          // no east platform there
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
      if (v > W0 && v < W1) bar("tan", V(c, 6.55, v), V(s * (WIDE - 0.2), 7.7, v), 0.16, 0.22);                                      // the arm out to the wide platform
      if (s < 0 || v < E_END) post("tan", s * 5.6, v, 6.63, 8.0, 0.22);
    }
  }
  for (const s of [-1, 1]) for (const v of [N + 0.1, S - 0.1]) box("tan", -3.0, 3.0, LY0 + 0.75, LY1 - 0.02, v - 0.06, v + 0.06);

  /* ---- canopy parts ---- */
  // a quarter ellipse of steel from the post at a, rising and reaching out to b
  const arc = (m, a, b, n = 5) => { const p = (k) => { const t = k / n * Math.PI / 2; return V(a.x + (b.x - a.x) * (1 - Math.cos(t)), a.y + (b.y - a.y) * Math.sin(t), a.z + (b.z - a.z) * (1 - Math.cos(t))); }; for (let i = 0; i < n; i++) bar(m, p(i), p(i + 1), 0.07, 0.1); };
  const lamp = (u, y, v) => { LAMPS.push([u, y, v]); post("cream", u, v, y + 0.1, y + 0.5, 0.03); };

  /* ---- stairs under corrugated covers: from v0 (floor y0) down to v1 (floor y1) at u ---- */
  const stair = (u, v0, v1, y0, y1, half = 0.72, head = 2.36, cover = "stair-roof") => {
    const d = Math.sign(v1 - v0), n = Math.round((y0 - y1) / 0.19), run = Math.abs(v1 - v0), at = (t, h, q = 0) => V(u + q, y0 + (y1 - y0) * t + h, v0 + (v1 - v0) * t);
    for (let i = 1; i < n; i++) { const p = at((i - 0.5) / n, 0); box("tread", u - half, u + half, y0 - i * (y0 - y1) / n - 0.05, y0 - i * (y0 - y1) / n, p.z - run / n * 0.56, p.z + run / n * 0.56); }
    for (const q of [-half - 0.04, half + 0.04]) {
      bar("cream", at(0, -0.12, q), at(1, 0.14, q), 0.07, 0.36); bar("cream", at(0, 1.0, q), at(1, 1.0, q), 0.07, 0.08);
      poly("mesh", [at(0, 0.12, q), at(1, 0.3, q), at(1, 0.96, q), at(0, 0.96, q)], V(Math.sign(q), 0, 0), (p) => [p.z, p.y]);
      const m = Math.round(run / 2.4); for (let i = 0; i <= m; i++) { const t = i / m * 0.86; bar("cream", at(t, 0, q), at(t, head, q), 0.07); }
      bar("cream", at(0, head, q), at(0.88, head, q), 0.08, 0.1);
    }
    const w = half + 0.2, a = at(0, head + 0.14, -w), b = at(0, head + 0.14, w), c = at(0.9, head + 0.14, w), e = at(0.9, head + 0.14, -w);
    poly(cover, [a, b, c, e], UP, (p) => [p.x, p.z]); poly("under-roof", [a, b, c, e].map((p) => V(p.x, p.y - 0.09, p.z)), V(0, -1, 0), (p) => [p.x, p.z]); for (const q of [-w, w]) bar("cream", at(0, head + 0.09, q), at(0.9, head + 0.09, q), 0.05, 0.12);
  };

  /* ---- both platforms ---- */
  const IN = 3.0, YI = 11.05, R = 5.6, YR = 12.35, FALL = 0.46, at = (u) => u < R ? YI + (u - IN) / (R - IN) * (YR - YI) : YR - (u - R) * FALL;   // the pitched canopy's section
  for (const { s, plat, flat, pitch, up, street, end } of SIDES) {
    const U = (u, y, v) => V(s * u, y, v), P0 = plat[0][0], P1 = plat[plat.length - 1][1];
    const B = (m, u0, u1, y0, y1, v0, v1) => box(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), y0, y1, v0, v1);
    const D = (m, u0, u1, v0, v1, y = PLAT) => deck(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), v0, v1, y);
    const exitV = s < 0 ? [47.8, 49.7] : null;                               // the way out to the south exit stair

    /* the platform: planks, the blue edge, girders and joists, railings on the outer side and the ends */
    B("cream", EDGE + 0.02, EDGE + 0.6, PLAT - 0.14, PLAT, P0, P1); poly("tactile", [U(EDGE, PLAT + 0.012, P0), U(EDGE + 0.6, PLAT + 0.012, P0), U(EDGE + 0.6, PLAT + 0.012, P1), U(EDGE, PLAT + 0.012, P1)], UP, (p) => [p.z, p.x]);
    girder("plate", "tan", s * (EDGE + 0.12), P0, P1, 6.86, PLAT - 0.16, 0.2);
    plat.forEach(([v0, v1, o], i) => {
      D("planks", EDGE + 0.6, o, v0, v1); girder("plate", "tan", s * (o - 0.1), v0 + 0.03, v1 - 0.03, 7.3, PLAT - 0.16, 0.2);
      for (let v = v0 + 0.8; v < v1; v += 1.9) B("tan", EDGE + 0.1, o, PLAT - 0.36, PLAT - 0.14, v - 0.07, v + 0.07);
      const r = o - 0.08; if (exitV && exitV[0] > v0 && exitV[1] < v1) { railing(U(r, PLAT, v0), U(r, PLAT, exitV[0])); railing(U(r, PLAT, exitV[1]), U(r, PLAT, v1)); } else railing(U(r, PLAT, v0), U(r, PLAT, v1));
      if (i) { const a = plat[i - 1][2] - 0.08, v = v0 + (r > a ? 0.06 : -0.06); railing(U(Math.min(a, r), PLAT, v), U(Math.max(a, r), PLAT, v)); }
    });
    railing(U(EDGE + 0.1, PLAT, P0 + 0.06), U(plat[0][2] - 0.1, PLAT, P0 + 0.06)); railing(U(EDGE + 0.1, PLAT, P1 - 0.06), U(plat[plat.length - 1][2] - 0.1, PLAT, P1 - 0.06));

    /* the nearly flat canopies */
    for (const [v0, v1, o, yi, yo] of flat) {
      roof("roof", [U(IN, yi, v0), U(o, yo, v0), U(o, yo, v1), U(IN, yi, v1)]); for (const [u, y] of [[IN, yi], [o, yo]]) B("cream", u - 0.05, u + 0.05, y - 0.2, y + 0.02, v0, v1);
      for (const v of [v0, v1]) bar("cream", U(IN, yi - 0.09, v), U(o, yo - 0.09, v), 0.08, 0.2);
    }
    if (s > 0) { roof("roof", [U(7.31, 10.79, -43.9), U(8.9, 10.7, -43.9), U(8.9, 10.7, -41), U(7.31, 10.79, -41)]); B("cream", 7.3, 8.9, 10.55, 10.76, -43.96, -43.86); B("cream", 8.85, 8.95, 10.52, 10.72, -43.9, -41); post("cream", 8.5, -43.7, PLAT, 10.6, 0.12); }

    /* the ridged canopies: white metal, with skylights over Adams St */
    const X = s < 0 ? 8.75 : 8.9;
    for (const [v0, v1, o] of pitch) { roof("roof", [U(IN, YI, v0), U(IN, YI, v1), U(R, YR, v1), U(R, YR, v0)]); roof("roof", [U(R, YR, v0), U(R, YR, v1), U(o, at(o), v1), U(o, at(o), v0)]); B("cream", o - 0.05, o + 0.05, at(o) - 0.2, at(o) + 0.03, v0, v1); }
    for (const [a, b] of [[U(IN, YI, 0), U(R, YR, 0)], [U(R, YR, 0), U(X, at(X), 0)]]) poly("skylight", [a.clone().setZ(SKY[0]), a.clone().setZ(SKY[1]), b.clone().setZ(SKY[1]), b.clone().setZ(SKY[0])], UP, (p) => [p.z, Math.abs(p.x)]);
    B("cream", X - 0.05, X + 0.05, at(X) - 0.2, at(X) + 0.03, ...SKY);
    for (const [v0, v1, o0, o1] of [[pitch[0][0], NB[0], pitch[0][2], pitch[0][2]], [NB[1], SB[0], pitch[1][2], pitch[4][2]], [SB[1], pitch[5][1], pitch[5][2], pitch[5][2]]]) {
      B("cream", IN - 0.05, IN + 0.05, YI - 0.2, YI + 0.03, v0, v1); bar("cream", U(R, YR + 0.03, v0), U(R, YR + 0.03, v1), 0.2, 0.07);
      for (const [v, o, d] of [[v0 + 0.02, o0, -1], [v1 - 0.02, o1, 1]]) { poly("cream", [U(IN, YI - 0.1, v), U(R, YR - 0.1, v), U(o, at(o) - 0.1, v)], V(0, 0, d), (p) => [p.x, p.y]); poly("cream", [U(IN, YI - 0.1, v - d * 0.05), U(R, YR - 0.1, v - d * 0.05), U(o, at(o) - 0.1, v - d * 0.05)], V(0, 0, -d), (p) => [p.x, p.y]); }
    }

    /* posts with their colored bands, the curved brackets, rafters and lights, about 4.9 m apart */
    const PU = 5.35, c0 = flat[0][0] + 0.6, n = Math.round((end - c0 - 0.6) / 4.9), gap = (end - 0.6 - c0) / n;
    B("cream", PU - 0.06, PU + 0.06, 10.5, 10.62, c0, end - 0.6);
    for (let i = 0; i <= n; i++) {
      const v = c0 + i * gap, bridge = (v > NB[0] - 0.3 && v < NB[1] + 0.3) || (v > SB[0] - 0.3 && v < SB[1] + 0.3); if (bridge) continue;
      const wide = pitch.find((p) => v > p[0] && v < p[1]) ?? (v > SKY[0] - 0.01 && v < SKY[1] + 0.01 ? [0, 0, X] : null), f = flat.find((p) => v >= p[0] && v <= p[1]);
      post("cream", s * PU, v, PLAT, wide ? 12.0 : 10.72, 0.17, 0.2); post("cream", s * PU, v, PLAT, PLAT + 0.9, 0.25, 0.28);
      [["band-brown", 1.62, 1.8], ["band-green", 1.86, 2.06], ["band-red", 2.12, 2.3]].forEach(([m, a, b]) => post(m, s * PU, v, PLAT + a, PLAT + b, 0.21, 0.24));
      const yi = wide ? YI : f?.[3] ?? YI, o = wide ? wide[2] : f?.[2] ?? 6; arc("cream", U(PU - 0.08, 9.75, v), U(3.4, yi - 0.17, v));
      if (o > 6.9) arc("cream", U(PU + 0.08, 9.75, v), U(Math.min(o - 0.5, 7.2), 10.75, v));
      if (wide) { bar("cream", U(IN + 0.1, YI - 0.17, v), U(R, YR - 0.17, v), 0.08, 0.11); bar("cream", U(R, YR - 0.17, v), U(o - 0.1, at(o) - 0.15, v), 0.08, 0.11); bar("cream", U(IN + 0.2, YI - 0.2, v), U(Math.min(o, 8.3), 10.78, v), 0.06, 0.09); if (o > 8.5) post("cream", s * 8.48, v, PLAT, 10.95, 0.12); }
      else if (f) bar("cream", U(IN + 0.1, f[3] - 0.17, v), U(o - 0.1, f[4] - 0.17, v), 0.08, 0.11);
      if (i < n) { const a = V(s * PU, 9.85, v), b = V(s * PU, 9.85, v + gap); arc("cream", a, V(s * PU, 10.5, v + gap * 0.3), 3); arc("cream", b, V(s * PU, 10.5, v + gap * 0.7), 3); const m = v + gap / 2; if (!(m > NB[0] - 0.5 && m < NB[1] + 0.5) && !(m > SB[0] - 0.5 && m < SB[1] + 0.5)) lamp(s * 4.2, 10.4, m); }
    }

    /* the stairs up to the bridges, under sloping white covers */
    for (const [u, top, foot] of up) stair(s * u, top, foot, BRIDGE, PLAT, 0.8, 2.1, "roof");
    // the openings of the stairs from the mezzanine, with railings on three sides
    for (const [v0, v1, o] of [[-9.6, -4.8, -1], [-3.6, 1.2, 1]]) { poly("well", [U(5.9, PLAT + 0.06, v0), U(7.3, PLAT + 0.06, v0), U(7.3, PLAT + 0.06, v1), U(5.9, PLAT + 0.06, v1)], UP, (p) => [p.x, p.z]); for (const u of [5.85, 7.35]) railing(U(u, PLAT, v0), U(u, PLAT, v1)); const v = o < 0 ? v1 : v0; railing(U(5.85, PLAT, v), U(7.35, PLAT, v)); }

    /* the landing over the sidewalk: floor, posts, panels and mesh, a nearly flat white roof, and the two street stairs under brown covers */
    const L0 = street[0][0], L1 = street[1][0], a = 9.12, b = 11.25, mid = 10.2;
    D("planks", a, b, L0, L1, MEZZ); for (const u of [a + 0.1, b - 0.1]) B("tan", u - 0.1, u + 0.1, MEZZ - 0.42, MEZZ - 0.13, L0, L1); for (const v of [L0 + 0.1, L1 - 0.1]) B("tan", a, b, MEZZ - 0.4, MEZZ - 0.13, v - 0.1, v + 0.1);
    for (const v of [L0 + 0.4, L1 - 0.4]) for (const u of [a + 0.15, b - 0.15]) { post("tan", s * u, v, 0.3, MEZZ - 0.42, 0.2); post("concrete", s * u, v, -0.05, 0.32, 0.45); }
    B("panel", b - 0.06, b, MEZZ, MEZZ + 1.15, L0, L1); poly("mesh", [U(b - 0.03, MEZZ + 1.15, L0), U(b - 0.03, MEZZ + 1.15, L1), U(b - 0.03, 7.35, L1), U(b - 0.03, 7.35, L0)], V(s, 0, 0), (p) => [p.z, p.y]);
    for (let i = 0; i <= 8; i++) { const v = L0 + 0.06 + (L1 - L0 - 0.12) * i / 8; post("cream", s * (b - 0.03), v, MEZZ, 7.38, 0.1); }
    roof("roof", [U(a - 0.1, 7.85, L0), U(b + 0.15, 7.5, L0), U(b + 0.15, 7.5, L1), U(a - 0.1, 7.85, L1)]); B("cream", b + 0.1, b + 0.2, 7.32, 7.53, L0, L1); for (const v of [L0, L1]) bar("cream", U(a - 0.1, 7.76, v), U(b + 0.15, 7.41, v), 0.08, 0.2);
    for (const [top, foot] of street) stair(s * mid, top, foot, MEZZ, 0, 0.88, 2.25, "stair-roof");

    /* benches and litter bins, and the lights on the open north end of the east platform */
    for (const v of [-50, -21, 14, 41]) { B("cabinet", 4.75, 5.1, PLAT + 0.42, PLAT + 0.48, v - 0.8, v + 0.8); for (const o of [-0.7, 0.7]) B("cream", 4.75, 5.1, PLAT, PLAT + 0.42, v + o - 0.04, v + o + 0.04); B("cabinet", 4.9, 5.4, PLAT + 0.01, PLAT + 0.95, v + 1.3, v + 1.8); }
    if (s > 0) for (const v of [-69.5, -64, -58.5]) { post("cream", 5.15, v, PLAT, 11.4, 0.1); arc("cream", U(5.15, 11.1, v), U(4.4, 11.55, v), 4); LAMPS.push([4.4, 11.4, v]); }
  }

  /* ---- the bridges: plate girders, solid parapets with bars above, posts, and a flat roof bent down at its ends ---- */
  const w0 = -8.75, w1 = 9.0;
  for (const [v0, v1] of [NB, SB]) {
    deck("planks", w0, w1, v0, v1, BRIDGE, 0.2, "cream"); box("cream", w0 + 0.05, w1 - 0.05, 11.42, 11.5, v0 + 0.05, v1 - 0.05);
    for (const [v, d] of [[v0, -1], [v1, 1]]) {
      const f = v + d * 0.05; poly("plate", [V(w0, 11.35, f), V(w1, 11.35, f), V(w1, BRIDGE - 0.02, f), V(w0, BRIDGE - 0.02, f)], V(0, 0, d), (p) => [p.x, (p.y - 11.35) / 0.93 * 4.8]);
      for (const y of [11.33, BRIDGE - 0.1]) box("cream", w0, w1, y, y + 0.08, v - 0.1, v + 0.1);
      // open the parapet where a stair starts on this side
      const doors = SIDES.flatMap(({ s, up }) => up.filter((k) => k[1] === v).map((k) => [s * k[0] - 0.85, s * k[0] + 0.85])).sort((p, q) => p[0] - q[0]); let x = w0; const runs = []; for (const [p, q] of doors) { if (p - x > 0.1) runs.push([x, p]); x = q; } if (w1 - x > 0.1) runs.push([x, w1]);
      for (const [p, q] of runs) { box("cream", p, q, BRIDGE, BRIDGE + 0.62, v - 0.03, v + 0.03); for (const h of [0.78, 0.93, 1.1]) box("cream", p, q, BRIDGE + h, BRIDGE + h + 0.045, v - 0.025, v + 0.025); }
      for (const u of [w0 + 0.05, -6.4, -3.5, 0, 3.5, 6.8, w1 - 0.05]) post("cream", u, v, BRIDGE, Math.abs(u) > 8 ? 14.45 : 15.1, 0.1); for (const u of [-8.5, -3.55, 3.55, 8.75]) post("cream", u, v - d * 0.15, PLAT, 11.4, 0.2);
      const e = v + d * 0.25; box("cream", -7.2, 7.4, 15.02, 15.2, e - 0.04, e + 0.04); bar("cream", V(w0 - 0.1, 14.5, e), V(-7.2, 15.11, e), 0.08, 0.18); bar("cream", V(7.4, 15.11, e), V(w1 + 0.1, 14.5, e), 0.08, 0.18);
    }
    for (const u of [w0 + 0.03, w1 - 0.03]) { box("cream", u - 0.03, u + 0.03, BRIDGE, BRIDGE + 1.0, v0, v1); }
    const a = v0 - 0.25, b = v1 + 0.25; for (const [x0, y0, x1, y1] of [[w0 - 0.1, 14.6, -7.2, 15.25], [-7.2, 15.25, 7.4, 15.25], [7.4, 15.25, w1 + 0.1, 14.6]]) roof("roof", [V(x0, y0, a), V(x1, y1, a), V(x1, y1, b), V(x0, y0, b)], "x");
  }

  /* ---- the mezzanine under the tracks, between the two landings: floor, panelled walls with a band of windows ---- */
  { const [v0, v1] = [PASS[0] + 0.3, PASS[1] - 0.3]; deck("concrete", -9.1, 9.1, v0, v1, MEZZ, 0.3, "panel"); for (let u = -8; u < 9; u += 4) box("tan", u - 0.12, u + 0.12, MEZZ - 0.55, MEZZ - 0.31, v0, v1);
    for (const [v, d] of [[v0, -1], [v1, 1]]) {
      box("panel", -9.1, 9.1, MEZZ, 6.6, v - 0.05, v + 0.05); for (const s of [-1, 1]) box("panel", Math.min(s * 3.5, s * 9.1), Math.max(s * 3.5, s * 9.1), 6.6, 7.4, v - 0.05, v + 0.05);
      for (let i = 0; i < 10; i++) { const u = -9.1 + i * 1.82; box("window", u + 0.16, u + 1.66, MEZZ + 0.95, MEZZ + 1.95, v + d * 0.03, v + d * 0.09); box("cream", u - 0.05, u + 0.05, MEZZ, 6.6, v + d * 0.04, v + d * 0.14); }
      box("cream", -9.1, 9.1, MEZZ + 0.82, MEZZ + 0.9, v + d * 0.04, v + d * 0.13);
    }
    for (const s of [-1, 1]) for (const [p, q] of [[v0, -8.4], [-6.6, -5.2], [-2.8, 2.2], [4.4, v1]]) box("panel", s * 9.05 - 0.04, s * 9.05 + 0.04, MEZZ, 7.4, p, q);
    for (const u of [-8.2, -3.4, 3.4, 8.2]) for (const v of [v0 + 0.4, v1 - 0.4]) post("tan", u, v, MEZZ, 7.0, 0.12);
  }

  /* ---- the south exit from the west platform: a covered way out, and one long stair down to the sidewalk ---- */
  { const v0 = 47.8, v1 = 49.7, u0 = -11.25, u1 = -5.8, c = -10.15; deck("planks", u0, u1, v0, v1, PLAT); for (const v of [v0 + 0.1, v1 - 0.1]) box("tan", u0, u1, PLAT - 0.45, PLAT - 0.14, v - 0.08, v + 0.08);
    railing(V(u0 + 0.05, PLAT, v0 + 0.05), V(u1, PLAT, v0 + 0.05)); railing(V(u0 + 0.05, PLAT, v0 + 0.05), V(u0 + 0.05, PLAT, v1)); railing(V(c + 1.0, PLAT, v1 - 0.05), V(u1, PLAT, v1 - 0.05));
    for (const u of [u0 + 0.1, -9.1]) for (const v of [v0 + 0.1, v1 - 0.1]) { post("tan", u, v, 0.3, PLAT - 0.4, 0.2); post("concrete", u, v, -0.05, 0.32, 0.45); post("cream", u, v, PLAT, 10.35, 0.1); }
    roof("stair-roof", [V(u0 - 0.1, 10.42, v0 - 0.1), V(-6.05, 10.6, v0 - 0.1), V(-6.05, 10.6, v1), V(u0 - 0.1, 10.42, v1)], "x"); for (const v of [v0 - 0.1, v1]) bar("cream", V(u0 - 0.1, 10.32, v), V(-6.05, 10.5, v), 0.06, 0.16);
    stair(c, v1, 62.2, PLAT, 0, 0.9, 2.2, "stair-roof"); for (const t of [0.38, 0.62]) { const p = (k, u) => V(u, PLAT * (1 - k) + 2.42, v1 + 12.5 * k); poly("roof", [p(t - 0.03, c - 1.12), p(t - 0.03, c + 1.12), p(t + 0.03, c + 1.12), p(t + 0.03, c - 1.12)], UP, (q) => [q.x, q.z]); }
    for (const t of [0.35, 0.68]) for (const q of [-0.94, 0.94]) post("tan", c + q, v1 + 12.5 * t, 0, PLAT * (1 - t) - 0.3, 0.14);
  }

  /* ---- hand the geometry over: one mesh and one instanced box per material ---- */
  let triangles = 0;
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; line.add(k); triangles += g.p.length / 9; }
  const parts = (name, geo, material, list) => { const k = new THREE.InstancedMesh(geo, material, list.length); list.forEach((x, i) => k.setMatrixAt(i, x)); k.instanceMatrix.needsUpdate = true; k.name = name; k.castShadow = k.receiveShadow = true; line.add(k); triangles += list.length * (geo.index.count / 3); };
  const unit = new THREE.BoxGeometry(1, 1, 1); for (const [m, list] of Object.entries(I)) parts(m + "-parts", unit, M[m], list);
  parts("lamps", new THREE.ConeGeometry(0.26, 0.2, 10), M.lamp, LAMPS.map(([u, y, v]) => new THREE.Matrix4().makeTranslation(u, y, v)));
  root.userData.counts = { triangles, materials: Object.keys(M).length };
  return root;
}
