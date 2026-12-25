/*
 * LaSalle/Van Buren station on the CTA's Loop elevated, over Van Buren St at LaSalle St, Chicago (121 W Van Buren St), as it stands in
 * 2026: two side platforms, two tracks between them, the short hipped canopies on curved steel brackets, the two cream station houses,
 * the street stairs, the Clark St exit stair, and the stretch of elevated structure under them. For Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round LASALLE_VAN_BUREN_STATION_CENTRE, x east, y up, z south; the group is placed at the centre's offset from
 * "origin". y = 0 is Van Buren St, about 180.8 m NAVD88. The line runs 1.1 degrees north of due east, so everything is built in a straight
 * frame (v along, east; u across, north of the middle of the tracks) and that frame is turned once. Side s = 1 is north, s = -1 south.
 *
 * MEASURED
 *   - Plan: OpenStreetMap (canopies 1176813212 and 1176813213, the stairs and passages); platform ends and widths from the 2022 LiDAR and the
 *     2025 aerial. OpenStreetMap lies about 2 m west and 0.7 m north of both here; the model keeps OpenStreetMap's frame, as the basemap does.
 *   - Heights: 2022 Cook County LiDAR. Top of rail 7.15 m, platforms 8.25, canopies 10.9 to 11.75, houses' ridges 13.3.
 * SCALED FROM PHOTOS: posts and brackets, house walls, slatted fences, railings, light poles, shelters, girders' depths, the through girder
 * between the tracks (its place too).
 * ASSUMED: bents' places and columns' distance from the tracks, track centers, mezzanine floor (4.65 m, from OpenStreetMap's step counts),
 * the houses' street sides, the stairs' covers, wear.
 * LEFT OUT: signs, lettering, trains, people, interiors, the footbridge to the west, and the southwest street stair (inside 400 S LaSalle St).
 *
 * Replaces OpenStreetMap ways 1176813212 and 1176813213 and relation 20048625. Structure and stairs follow quincy-station.js.
 * Sources: lasalle-van-buren-station.md.
 *
 *   import { buildLaSalleVanBurenStation } from "./lasalle-van-buren-station.js";
 *   scene.add(buildLaSalleVanBurenStation({ THREE, origin }));      // needs a browser: the textures are painted on canvases
 */
export const LASALLE_VAN_BUREN_STATION_CENTRE = [-87.6318, 41.8769];
export const LASALLE_VAN_BUREN_STATION_BBOX = [-87.632268, 41.876712, -87.63061, 41.87699];   // west, south, east, north

const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const shift = (o) => [(LASALLE_VAN_BUREN_STATION_CENTRE[0] - o[0]) * kx(o[1]), (o[1] - LASALLE_VAN_BUREN_STATION_CENTRE[1]) * KY];

// The OpenStreetMap buildings this model replaces, in local metres: the two canopies, then the two station houses (relation 20048625, whose
// members were not in the data at hand: these two are its roofs as the LiDAR shows them)
const RINGS = [
  [[-6.66, 11.5], [-8.55, 11.55], [-9.47, 10.21], [-10.53, 8.99], [-17.27, 9.07], [-17.39, 6.31], [17.34, 5.75], [17.41, 8.61], [11.11, 8.65], [9.03, 11.32], [6.89, 11.36], [6.86, 10.03], [6.85, 8.92], [6.31, 8.25], [5.84, 7.67], [-5.12, 7.77], [-6.08, 8.23], [-6.7, 9.21], [-6.68, 10.19]],
  [[-6.84, -5.26], [-6.82, -3.95], [-6.81, -3.28], [-6.26, -2.6], [-5.67, -1.88], [4.63, -1.97], [5.45, -2.68], [5.88, -3.42], [5.87, -3.99], [5.85, -5.49], [8.05, -5.52], [9.73, -3.48], [16.51, -3.58], [16.64, -0.68], [-17.56, -0.12], [-17.63, -3.08], [-10.51, -3.18], [-8.85, -5.24]],
  [[-6.95, 5.9], [6.05, 5.7], [6.3, 15.4], [-6.75, 15.6]], [[-7.05, -9.15], [6.0, -9.4], [6.15, -0.45], [-6.85, -0.2]],
];
export function laSalleVanBurenStationBuildingFootprints(origin = LASALLE_VAN_BUREN_STATION_CENTRE) {
  const [sx, sz] = shift(origin); return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [+(x + sx).toFixed(2), +(z + sz).toFixed(2)]));
}

const TURN = Math.PI / 2 + 0.0195, AXIS0 = 2.85;                             // the line's turn (radians) and its z at x = 0
const N = -38, S = 98;                                                       // the west and east ends of the track structure, v
const RAIL = 7.15, PLAT = 8.25, MEZZ = 4.65, LY0 = 5.35, LY1 = RAIL - 0.4;   // top of rail, platforms, mezzanine, girders' bottom and top
const TRACK = 1.8, EDGE = 3.12, OUT = 6.05;                                  // from the middle: tracks, platforms' edges, their outer sides
const MID = [-10.5, 6];                                                      // the through girder standing between the tracks, over LaSalle St
const BENTS = [-36, -26.5, -16.4, -2.6, 14.9, 29, 43, 57, 71, 85, 96];
const COLUMN = (v) => (v > -17 && v < 15 ? 6.3 : 7.3);                       // columns stand closer in where the street stairs pass
const PASS = [-1.35, 1.1];                                                   // the passage under the tracks
/*
 * North (s = 1) and south (s = -1): the platform's ends, where it narrows and its width there, the canopy's ends, the house's wall and eave
 * and its ridge, the street stairs' distance from the middle, which stairs are drawn, and the glass shelters.
 */
const SIDES = [
  { s: 1, p0: -34, p1: 94, cut: 94, thin: OUT, c0: -17.6, c1: 16.6, wall: 11.4, eave: 12.1, ridge: 7.85, us: 7.3, stairs: [-1, 1], shelters: [34, 67] },
  { s: -1, p0: -32, p1: 94, cut: 39, thin: 5.15, c0: -17.3, c1: 17.4, wall: 12.0, eave: 12.7, ridge: 8.35, us: 7.75, stairs: [1], shelters: [70, 88] },
];
const H0 = -6.2, H1 = 5.4;                                                   // the houses' walls, v
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };   // seeded, 0 to 1

export function buildLaSalleVanBurenStation({ THREE, origin = LASALLE_VAN_BUREN_STATION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "lasalle-van-buren-station";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const line = new THREE.Group(); line.name = "line"; line.position.z = AXIS0; line.rotation.y = TURN; root.add(line);
  const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);

  /* ---- textures ---- */
  const tex = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const speck = (g, w, h, n, seed, rgb, a, r) => { for (let i = 0; i < n; i++) { g.fillStyle = "rgba(" + rgb + "," + a * rnd(i, seed) + ")"; g.beginPath(); g.ellipse(rnd(i, seed + 1) * w, rnd(i, seed + 2) * h, (0.2 + rnd(i, seed + 3)) * r * w, (0.2 + rnd(i, seed + 4)) * r * h, 0, 0, 7); g.fill(); } };
  // corrugated metal, 8 ribs to the tile
  const ribs = (base, dark, light) => tex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = dark; g.fillRect(i * 32, 0, 8, h); g.fillStyle = light; g.fillRect(i * 32 + 15, 0, 8, h); } speck(g, w, h, 40, 3, "255,255,250", 0.1, 0.12); speck(g, w, h, 30, 9, "70,66,58", 0.1, 0.1); });
  const wear = (base, seed) => tex(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 80, seed, "255,240,220", 0.06, 0.06); speck(g, w, h, 80, seed + 7, "40,24,16", 0.08, 0.05); });
  // riveted plate girders, painted brown: four panels between stiffeners
  const plate = (base, dark, light, seed) => tex(512, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 60, seed, "255,225,195", 0.1, 0.03); speck(g, w, h, 60, seed + 9, "50,30,18", 0.13, 0.02); for (let i = 0; i < 4; i++) { g.fillStyle = dark; g.fillRect(i * 128, 0, 9, h); g.fillStyle = light; g.fillRect(i * 128 + 9, 0, 4, h); for (let y = 8; y < h; y += 11) { g.fillStyle = dark; g.fillRect(i * 128 + 18, y, 3, 3); g.fillRect(i * 128 + 120, y, 3, 3); g.fillRect(i * 128 + 68, y, 3, 3); } } });
  // weathered planks, 8 to the tile
  const planks = (r0, seed) => tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = r0 + rnd(i, seed) * 30; g.fillStyle = "rgb(" + (v | 0) + "," + (v * 0.86 | 0) + "," + (v * 0.7 | 0) + ")"; g.fillRect(i * 32, 0, 32, h); g.fillStyle = "#4c3e32"; g.fillRect(i * 32, 0, 2, h); for (let k = 0; k < 9; k++) { g.fillStyle = "rgba(56,42,30,.2)"; g.fillRect(i * 32 + 3 + rnd(i, k) * 26, rnd(k, i) * h, 2, 30 + rnd(k, i + 9) * 90); } } });

  /* ---- materials, all matte ---- */
  const M = {}, mat = (name, color, map = null, metres = 1, extra = {}) => { M[name] = new THREE.MeshStandardMaterial({ color, map, roughness: 0.85, metalness: 0, ...extra }); M[name].name = name; M[name].userData.metres = metres; };
  const TWO = { side: THREE.DoubleSide };
  mat("roof", 0xffffff, ribs("#d3d6d0", "#b4b8b2", "#e4e6e1"), 2.4); mat("stair-roof", 0xffffff, ribs("#bfc1ba", "#a3a69f", "#d0d2cb"), 1.6); mat("under-roof", 0xffffff, ribs("#77736a", "#605d55", "#89857b"), 1.8);
  mat("brown", 0xffffff, wear("#d6cfbd", 81)); mat("rust", 0xffffff, wear("#a5743f", 85)); mat("plate", 0xffffff, plate("#ab7b47", "#7d552f", "#c4955e", 31), 4.8);
  mat("tan", 0xffffff, wear("#b48c58", 91)); mat("tan-plate", 0xffffff, plate("#b18853", "#84613a", "#caa270", 51), 4.8); mat("timber", 0x4a3f35);
  mat("wall", 0xffffff, wear("#d2cab6", 101)); mat("trim", 0xffffff, wear("#e0d9c8", 111)); mat("window", 0x8b8a7b); mat("door", 0xbdb5a1);
  mat("planks", 0xffffff, planks(136, 61), 1.6); mat("walk", 0xffffff, planks(104, 71), 1.6); mat("tactile", 0x3f8fc6); mat("ties", 0xffffff, wear("#5d4d40", 121)); mat("rail", 0x94877c); mat("third", 0x6e655c);
  mat("mesh", 0xb9b3a2, null, 1, { transparent: true, opacity: 0.6, depthWrite: false, ...TWO }); mat("glass", 0x9fb2b4, null, 1, { transparent: true, opacity: 0.45, depthWrite: false, roughness: 0.6, ...TWO });
  mat("concrete", 0xffffff, wear("#b4ab9c", 131)); mat("tread", 0x9b9484); mat("cabinet", 0xc9cbc6); mat("steel", 0xaeb3b0); mat("frame", 0x35383a); mat("lamp", 0xf0ead2);

  /* ---- two ways of drawing: merged faces with textures laid out in metres, and one instanced box per material ---- */
  const G = {}, I = {}; let X = null;                                        // X: an extra turn, for the one stair that runs across the line
  // a flat polygon; "out" is roughly the way it faces, "uv" turns a corner into metres along and up the texture
  const poly = (m, pts0, out0, uv) => {
    const pts = X ? pts0.map((p) => p.clone().applyMatrix4(X)) : pts0, out = X ? out0.clone().transformDirection(X) : out0, at = (i) => uv(pts0[i]);
    const g = (G[m] ??= { p: [], n: [], u: [] }), n = pts[1].clone().sub(pts[0]).cross(pts[2].clone().sub(pts[0])).normalize(), flip = n.dot(out) < 0, s = M[m].userData.metres; if (flip) n.negate();
    for (let i = 1; i < pts.length - 1; i++) for (const k of flip ? [0, i + 1, i] : [0, i, i + 1]) { const q = pts[k], [a, b] = at(k); g.p.push(q.x, q.y, q.z); g.n.push(n.x, n.y, n.z); g.u.push(a / s, b / s); }
  };
  const put = (m, mx) => (I[m] ??= []).push(X ? mx.premultiply(X) : mx);
  const box = (m, x0, x1, y0, y1, z0, z1) => put(m, new THREE.Matrix4().makeScale(Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0)).setPosition((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  const post = (m, x, z, y0, y1, w, d = w) => box(m, x - w / 2, x + w / 2, y0, y1, z - d / 2, z + d / 2);
  const bar = (m, a, b, w, h = w) => {                                       // a box from a to b, w wide and h high
    const d = b.clone().sub(a), L = d.length(); d.normalize(); const side = Math.abs(d.y) > 0.999 ? V(0, 0, 1) : d.clone().cross(UP).normalize(), top = side.clone().cross(d);
    put(m, new THREE.Matrix4().makeBasis(d.multiplyScalar(L), top.multiplyScalar(h), side.multiplyScalar(w)).setPosition(a.clone().add(b).multiplyScalar(0.5)));
  };
  const deck = (m, u0, u1, v0, v1, y, t = 0.12, under = "timber") => { poly(m, [V(u0, y, v0), V(u1, y, v0), V(u1, y, v1), V(u0, y, v1)], UP, (p) => [p.z, p.x]); box(under, u0, u1, y - t - 0.01, y - 0.01, v0, v1); };
  // a roof plane and its dark underside; ribs run up the slope: "along" is the axis the eave follows
  const roof = (m, pts, along = "z") => { const o = along === "z" ? "x" : "z"; poly(m, pts, UP, (p) => [p[along], p[o]]); poly("under-roof", pts.map((p) => V(p.x, p.y - 0.09, p.z)), V(0, -1, 0), (p) => [p[along], p[o]]); };
  // a plate girder along the line: two riveted faces and two flanges
  const girder = (m, flange, u, v0, v1, y0, y1, fl = 0.3) => { for (const s of [-1, 1]) { const x = u + s * 0.04; poly(m, [V(x, y0, v0), V(x, y0, v1), V(x, y1, v1), V(x, y1, v0)], V(s, 0, 0), (p) => [p.z, (p.y - y0) / (y1 - y0) * M[m].userData.metres]); } for (const y of [y0, y1 - 0.06]) box(flange, u - fl / 2, u + fl / 2, y, y + 0.06, v0, v1); for (const v of [v0 + 0.02, v1 - 0.02]) box(flange, u - 0.06, u + 0.06, y0, y1, v - 0.02, v + 0.02); };
  // a railing from a to b, both on the floor: posts and five rails
  const railing = (a, b, gap = 1.7) => { const L = a.distanceTo(b); if (L < 0.2) return; const n = Math.max(1, Math.round(L / gap)); for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); post("brown", p.x, p.z, p.y, p.y + 1.12, 0.07); } for (const h of [0.2, 0.42, 0.64, 0.86, 1.1]) bar("brown", a.clone().setY(a.y + h), b.clone().setY(b.y + h), 0.045, h > 1 ? 0.07 : 0.05); };

  /* ---- tracks: ties, running rails, guard timbers, third rails, and the plank walks ---- */
  for (let v = N + 0.25, i = 0; v < S - 0.1; v += 0.62, i++) for (const s of [-1, 1]) box("ties", s * 0.52, s * (3.02 + (i % 6 ? 0 : 0.1)), RAIL - 0.37, RAIL - 0.17, v - 0.11, v + 0.11);
  for (const s of [-1, 1]) {
    for (const r of [-0.7525, 0.7525]) { const u = s * TRACK + r; box("rail", u - 0.065, u + 0.065, RAIL - 0.17, RAIL - 0.12, N, S); box("rail", u - 0.035, u + 0.035, RAIL - 0.12, RAIL, N, S); }
    for (const r of [-1.0, 1.02]) box("ties", s * (TRACK + r) - 0.07, s * (TRACK + r) + 0.07, RAIL - 0.17, RAIL - 0.03, N, S);
    box("third", s * 0.61 - 0.05, s * 0.61 + 0.05, RAIL - 0.17, RAIL + 0.12, N + 0.4, S - 0.4); deck("walk", s * TRACK - 0.28, s * TRACK + 0.28, N, S, RAIL - 0.09, 0.07, "ties");
  }
  for (const [a, b] of [[N, MID[0]], [MID[1], S]]) deck("walk", -0.42, 0.42, a, b, RAIL - 0.09, 0.08, "ties");       // the middle walk, broken by the through girder
  girder("plate", "rust", 0, MID[0] + 0.05, MID[1] - 0.05, 6.72, 8.0, 0.42);

  /* ---- the structure: plate girders under the rails and the platforms, plate cross girders on two street columns ---- */
  const stops = [N, ...BENTS, S];
  for (const u of [-5.85, -2.55, -1.05, 1.05, 2.55, 5.85]) for (let i = 1; i < stops.length; i++) {
    const side = Math.abs(u) > 5, a = i > 1 ? stops[i - 1] + 0.16 : N, b = i < stops.length - 1 ? stops[i] - 0.16 : S, y1 = side ? LY1 - 0.03 : LY1, y0 = side ? LY0 + 0.35 : LY0;
    if (side && (i === 1 || i === stops.length - 1 || (u < 0 && a > 40))) continue;   // none past the platforms, nor where the south one narrows
    if (a < PASS[0] && b > PASS[1]) { girder("tan-plate", "tan", u, a, PASS[0], y0, y1); girder("tan-plate", "tan", u, PASS[1], b, y0, y1); box("tan", u - 0.12, u + 0.12, y1 - 0.24, y1 - 0.02, PASS[0], PASS[1]); } else girder("tan-plate", "tan", u, a, b, y0, y1);
  }
  for (const v of BENTS) {
    const C = COLUMN(v), W = C + 0.3;
    for (const s of [-1, 1]) poly("tan-plate", [V(-W, 5.05, v + s * 0.13), V(W, 5.05, v + s * 0.13), V(W, 6.6, v + s * 0.13), V(-W, 6.6, v + s * 0.13)], V(0, 0, s), (p) => [p.x, (p.y - 5.05) / 1.55 * 4.8]);
    for (const y of [4.99, 6.6]) box("tan", -W - 0.05, W + 0.05, y, y + 0.07, v - 0.22, v + 0.22); for (const x of [-W, W]) box("tan", x - 0.03, x + 0.03, 5.05, 6.6, v - 0.12, v + 0.12);
    for (const s of [-1, 1]) {
      const c = s * C; box("tan", c - 0.19, c + 0.19, 0.3, 5.0, v - 0.05, v + 0.05); for (const q of [-0.19, 0.19]) box("tan", c + q - 0.04, c + q + 0.04, 0.3, 5.0, v - 0.19, v + 0.19);     // an H-shaped riveted column
      post("concrete", c, v, -0.05, 0.32, 0.75); post("tan", c, v, 4.75, 4.98, 0.62); const n = 5, R = 1.25;                                    // its footing, cap and curved knee
      for (let i = 0; i < n; i++) { const p = (k) => { const a = k / n * Math.PI / 2; return V(c - s * (0.2 + R * (1 - Math.cos(a))), 5.0 - R * (1 - Math.sin(a)), v); }; bar("tan", p(i), p(i + 1), 0.12, 0.12); }
      if (v > -33 && v < 94) post("rust", s * (s < 0 && v > 39 ? 4.95 : 5.85), v, 6.63, 8.0, 0.22);
    }
  }
  for (const v of [N + 0.1, S - 0.1]) box("tan", -3.0, 3.0, LY0 + 0.75, LY1 - 0.02, v - 0.06, v + 0.06);

  /* ---- canopy and platform parts ---- */
  // a quarter ellipse of steel from the post at a, rising and reaching out to b
  const arc = (m, a, b, n = 5) => { const p = (k) => { const t = k / n * Math.PI / 2; return V(a.x + (b.x - a.x) * (1 - Math.cos(t)), a.y + (b.y - a.y) * Math.sin(t), a.z + (b.z - a.z) * (1 - Math.cos(t))); }; for (let i = 0; i < n; i++) bar(m, p(i), p(i + 1), 0.07, 0.1); };
  // a slatted fence along the line at u, on the platform: upright slats on two rails, and a post at each end
  const fence = (u, v0, v1, h = 2.05) => { const n = Math.round((v1 - v0) / 0.21), g = (v1 - v0) / n; for (let i = 0; i < n; i++) post("trim", u, v0 + (i + 0.5) * g, PLAT + 0.12, PLAT + h, 0.035, 0.115); for (const y of [0.42, 1.72]) box("brown", u - 0.075, u - 0.02, PLAT + y, PLAT + y + 0.08, v0, v1); for (const v of [v0, v1]) post("brown", u - 0.05, v, PLAT, PLAT + h + 0.1, 0.09); };
  // a light pole with a curved arm over the platform and a tilted box lamp, as on the open ends
  const pole = (s, u, v) => { post("steel", s * u, v, PLAT - 0.4, 11.35, 0.1); const top = V(s * u, 11.3, v), mid = V(s * (u - 0.35), 11.72, v), tip = V(s * (u - 0.85), 11.84, v); bar("steel", top, mid, 0.08); bar("steel", mid, tip, 0.08); bar("steel", tip, V(s * (u - 1.5), 11.68, v), 0.34, 0.17); bar("lamp", V(s * (u - 0.95), 11.71, v), V(s * (u - 1.42), 11.595, v), 0.26, 0.04); };
  // a glass wind shelter with a dark frame and a low pale roof
  const shelter = (s, u0, u1, v) => {
    const B = (m, a, b, y0, y1, c, d) => box(m, Math.min(s * a, s * b), Math.max(s * a, s * b), y0, y1, c, d);
    for (const u of [u0, u1]) for (const o of [-1.4, 0, 1.4]) post("frame", s * u, v + o, PLAT, PLAT + 2.3, 0.08);
    B("frame", u0 - 0.12, u1 + 0.12, PLAT + 2.3, PLAT + 2.45, v - 1.55, v + 1.55); B("cabinet", u0, u1, PLAT + 2.45, PLAT + 2.56, v - 1.4, v + 1.4); B("cabinet", u0 + 0.2, u1 - 0.2, PLAT + 2.56, PLAT + 2.64, v - 1.0, v + 1.0);
    B("glass", u1 - 0.01, u1 + 0.01, PLAT + 0.15, PLAT + 2.2, v - 1.35, v + 1.35); for (const o of [-1.4, 1.4]) B("glass", u0 + 0.05, u1 - 0.05, PLAT + 0.15, PLAT + 2.2, v + o - 0.01, v + o + 0.01);
  };
  // a tall exit turnstile: a cage of bars round a turning post
  const turnstile = (u, v) => { post("trim", u, v, PLAT, PLAT + 2.1, 0.09); for (const o of [-0.75, 0.75]) post("trim", u, v + o, PLAT, PLAT + 2.15, 0.08); box("trim", u - 0.6, u + 0.6, PLAT + 2.1, PLAT + 2.18, v - 0.8, v + 0.8); for (let i = 0; i < 9; i++) { const y = PLAT + 0.25 + i * 0.21; bar("trim", V(u - 0.55, y, v - 0.3), V(u + 0.55, y, v + 0.3), 0.035); bar("trim", V(u, y, v + 0.04), V(u, y, v + 0.72), 0.035); } };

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

  /* ---- a station house wall from a to b (out is the way it faces): pilasters, wainscot panels, sash windows with transoms ---- */
  const houseWall = (a, b, out, y0, y1, bays, doors = []) => {
    const d = b.clone().sub(a), L = d.length(); d.normalize(); const P = (t, y, o) => V(a.x + d.x * t + out.x * o, y, a.z + d.z * t + out.z * o), w = L / bays;
    const slab = (m, t0, t1, h0, h1, o0, o1) => { const p = P(t0, h0, o0), q = P(t1, h1, o1); box(m, Math.min(p.x, q.x), Math.max(p.x, q.x), h0, h1, Math.min(p.z, q.z), Math.max(p.z, q.z)); };
    slab("wall", 0, L, y0, y1, -0.14, 0);
    slab("trim", 0, L, y0, y0 + 0.22, 0, 0.07); slab("trim", 0, L, y0 + 1.12, y0 + 1.24, 0, 0.1); slab("trim", 0, L, y1 - 0.62, y1 - 0.5, 0, 0.09); slab("trim", 0, L, y1 - 0.2, y1, 0, 0.24);
    for (let i = 0; i <= bays; i++) { const t = Math.min(L - 0.14, Math.max(0.14, i * w)); slab("trim", t - 0.13, t + 0.13, y0, y1 - 0.5, 0, 0.13); slab("trim", t - 0.17, t + 0.17, y1 - 0.74, y1 - 0.6, 0, 0.17); }
    for (let i = 0; i < bays; i++) {
      const t0 = i * w + 0.3, t1 = (i + 1) * w - 0.3, door = doors.includes(i), lo = door ? y0 - 0.06 : y0 + 1.32, hi = y1 - 0.8;
      slab(door ? "door" : "window", t0, t1, lo, hi - 0.62, 0, 0.055); slab("window", t0, t1, hi - 0.54, hi, 0, 0.055);
      slab("trim", t0 - 0.08, t1 + 0.08, hi - 0.62, hi - 0.54, 0, 0.1); for (const t of [t0 - 0.04, t1 + 0.04]) slab("trim", t - 0.04, t + 0.04, lo - 0.03, hi + 0.04, 0, 0.1);
      if (door) slab("trim", (t0 + t1) / 2 - 0.04, (t0 + t1) / 2 + 0.04, lo, hi - 0.62, 0, 0.09); else { slab("trim", t0, t1, (lo + hi - 0.62) / 2 - 0.03, (lo + hi - 0.62) / 2 + 0.03, 0, 0.09); for (const [h0, h1] of [[0.36, 0.41], [0.94, 0.99]]) slab("trim", t0, t1, y0 + h0, y0 + h1, 0, 0.05); for (const t of [t0, t1]) slab("trim", t - 0.03, t + 0.03, y0 + 0.36, y0 + 0.99, 0, 0.05); }
    }
  };

  for (const { s, p0, p1, cut, thin, c0, c1, wall, eave, ridge, us, stairs, shelters } of SIDES) {
    const U = (u, y, v) => V(s * u, y, v), hm = (H0 + H1) / 2;
    const B = (m, u0, u1, y0, y1, v0, v1) => box(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), y0, y1, v0, v1);
    const D = (m, u0, u1, v0, v1, y = PLAT) => deck(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), v0, v1, y);

    /* the platform, its blue tactile edge, its plate girders and joists */
    B("timber", EDGE + 0.02, EDGE + 0.6, PLAT - 0.14, PLAT, p0, p1); poly("tactile", [U(EDGE, PLAT + 0.012, p0), U(EDGE + 0.6, PLAT + 0.012, p0), U(EDGE + 0.6, PLAT + 0.012, p1), U(EDGE, PLAT + 0.012, p1)], UP, (p) => [p.z, p.x]);
    D("planks", EDGE + 0.6, OUT, p0, cut); if (cut < p1) D("planks", EDGE + 0.6, thin, cut, p1);
    girder("plate", "rust", s * (EDGE + 0.14), p0, p1, 6.86, PLAT - 0.16, 0.2); girder("plate", "rust", s * (OUT - 0.1), p0, cut, 6.86, PLAT - 0.16, 0.2); if (cut < p1) girder("plate", "rust", s * (thin - 0.1), cut, p1, 6.86, PLAT - 0.16, 0.2);
    for (let v = p0 + 0.6; v < p1; v += 1.6) B("timber", EDGE + 0.12, (v > cut ? thin : OUT) - 0.02, PLAT - 0.34, PLAT - 0.15, v - 0.06, v + 0.06);

    /* railings on the open ends, light poles, shelters and the equipment boxes by the west end */
    const r = OUT - 0.08, t = thin - 0.08, y = PLAT;
    railing(U(EDGE + 0.15, y, p0 + 0.08), U(r, y, p0 + 0.08)); railing(U(t, y, p1 - 0.08), U(EDGE + 0.15, y, p1 - 0.08));
    if (s > 0) { railing(U(r, y, p0 + 0.08), U(r, y, c0)); railing(U(r, y, c1), U(r, y, p1 - 0.08)); B("cabinet", 5.0, 5.8, PLAT, PLAT + 1.15, -32.2, -30.4); }
    else {
      D("planks", OUT, 8.5, -30.6, -25.6); B("rust", OUT, 8.5, PLAT - 0.4, PLAT - 0.14, -30.6, -30.4); B("rust", OUT, 8.5, PLAT - 0.4, PLAT - 0.14, -25.8, -25.6); B("cabinet", 6.5, 7.9, PLAT, PLAT + 1.6, -29.8, -26.8); B("roof", 6.4, 8.0, PLAT + 1.6, PLAT + 1.68, -29.9, -26.7);   // the shed on its own bay
      railing(U(r, y, p0 + 0.08), U(r, y, -30.55)); railing(U(8.42, y, -30.55), U(8.42, y, -25.65)); railing(U(r, y, -30.55), U(8.42, y, -30.55)); railing(U(r, y, -25.65), U(8.42, y, -25.65)); railing(U(r, y, -25.65), U(r, y, c0));
      railing(U(r, y, c1), U(r, y, cut)); railing(U(t, y, cut - 0.05), U(r, y, cut - 0.05)); railing(U(t, y, cut), U(t, y, 78.1)); railing(U(t, y, 80.1), U(t, y, p1 - 0.08));
    }
    for (const [a, b] of [[p0 + 2, c0 - 1], [c1 + 3, p1 - 1]]) { const n = Math.round((b - a) / 5.6); for (let i = 0; i <= n; i++) { const v = a + (b - a) * i / n; pole(s, (v > cut ? thin : OUT) + 0.06, v); } }
    for (const v of shelters) shelter(s, v > cut ? 4.1 : 4.5, v > cut ? 4.95 : 5.75, v);

    /* the canopy: a shallow roof with hipped ends, running into the house's roof on both sides */
    const E = 3.15, R = 4.7, yt = 11.12, yo = 10.86, yr = 11.75, e0 = H0 - 0.8, e1 = H1 + 0.7;
    for (const [v, hip, stop, top] of [[c0, c0 + 1.5, e0, e0 + 1.25], [c1, c1 - 1.5, e1, e1 - 1.25]]) {
      const a = U(E, yt, v), b = U(OUT, yo, v), p = U(R, yr, hip), q = U(R, yr, top);
      roof("roof", [a, U(E, yt, stop), q, p]); roof("roof", [b, U(OUT, yo, stop), q, p]); roof("roof", [a, b, p], "x");
      for (const [m, n] of [[p, q], [a, p], [b, p]]) bar("trim", m.clone().setY(m.y + 0.02), n.clone().setY(n.y + 0.02), 0.14, 0.06);   // ridge and hip caps
      const lo = Math.min(v, stop), hi = Math.max(v, stop); B("trim", OUT - 0.04, OUT + 0.05, yo - 0.2, yo + 0.01, lo, hi); bar("trim", U(E, yt - 0.1, v), U(OUT, yo - 0.1, v), 0.09, 0.2);
      // the low roof and the floor beside the house, cut off at an angle
      const d = Math.sign(v), w0 = stop + d * 3.5, w1 = stop + d * 1.85; roof("roof", [U(OUT - 0.1, 10.6, w0), U(8.35, 10.5, w1), U(8.35, 10.5, stop - d * 0.5), U(OUT - 0.1, 10.6, stop - d * 0.5)]);
      bar("trim", U(OUT, 10.52, w0), U(8.35, 10.42, w1), 0.08, 0.18); B("trim", 8.31, 8.4, 10.33, 10.51, Math.min(stop, w1), Math.max(stop, w1));
      D("planks", OUT, 8.2, Math.min(d < 0 ? H0 : H1, w1), Math.max(d < 0 ? H0 : H1, w1)); B("rust", 8.0, 8.2, PLAT - 0.42, PLAT - 0.14, Math.min(d < 0 ? H0 : H1, w1), Math.max(d < 0 ? H0 : H1, w1));
      for (const u of [OUT + 0.15, 8.15]) post("brown", s * u, w1 - d * 0.1, PLAT, 10.5, 0.12); B("wall", 8.1, 8.18, PLAT, PLAT + 1.9, Math.min(stop + d * 0.02, w1), Math.max(stop + d * 0.02, w1)); B("wall", OUT + 0.1, 8.1, PLAT, PLAT + 1.9, w1 - 0.04, w1 + 0.04);
      // slatted fence behind the platform, then the exit turnstile beside the house
      const f0 = v - d * 0.4, f1 = w1 + d * 0.15; fence(s * 5.95, Math.min(f0, f1), Math.max(f0, f1)); turnstile(s * 6.05, (w1 + (d < 0 ? H0 : H1)) / 2);
    }
    B("trim", E - 0.05, E + 0.05, yt - 0.2, yt + 0.02, c0, c1); B("brown", 5.16, 5.28, 10.98, 11.1, c0 + 0.3, c1 - 0.3); B("brown", 3.62, 3.7, 10.98, 11.06, c0 + 0.3, c1 - 0.3);
    // riveted posts in one row, each with curved arms toward the tracks, the back and along the platform; rafters; long lamps
    { const n = 9, g = (c1 - c0 - 1.4) / n; for (let i = 0; i <= n; i++) { const v = c0 + 0.7 + i * g, house = v > H0 - 0.3 && v < H1 + 0.3;
      post("brown", s * 5.22, v, PLAT, 11.3, 0.17, 0.2); post("brown", s * 5.22, v, PLAT, PLAT + 1.1, 0.26, 0.28); arc("brown", U(5.14, 9.6, v), U(3.4, 10.93, v)); bar("brown", U(4.7, 11.6, v), U(3.2, 11.02, v), 0.08, 0.12); if (!house) { arc("brown", U(5.3, 9.6, v), U(5.95, 10.7, v), 4); bar("brown", U(4.7, 11.6, v), U(5.98, 10.76, v), 0.08, 0.12); }
      if (i < n) { arc("brown", V(s * 5.22, 9.75, v), V(s * 5.22, 10.95, v + g * 0.36), 4); arc("brown", V(s * 5.22, 9.75, v + g), V(s * 5.22, 10.95, v + g * 0.64), 4); for (const k of [0.33, 0.67]) bar("brown", U(4.7, 11.6, v + g * k), U(3.2, 11.02, v + g * k), 0.06, 0.1); B("cabinet", 4.1, 4.42, 10.42, 10.6, v + g * 0.2, v + g * 0.8); B("lamp", 4.14, 4.38, 10.38, 10.42, v + g * 0.22, v + g * 0.78); for (const k of [0.3, 0.7]) B("brown", 4.24, 4.28, 10.6, 11.3, v + g * k - 0.02, v + g * k + 0.02); } } }

    /* the station house: cream paneled walls with mesh-covered windows under a hipped metal roof */
    const top = 11.12, yh = 13.3, a0 = 5.75, k = [U(E, 11.16, e0), U(E, 11.16, e1), U(eave, 11.16, e1), U(eave, 11.16, e0)], m0 = U(ridge, yh, -2.1), m1 = U(ridge, yh, 1.9);
    houseWall(U(a0, 0, H0), U(a0, 0, H1), V(-s, 0, 0), PLAT, top - 0.1, 7, [1, 3, 5]); houseWall(U(wall, 0, H0), U(wall, 0, H1), V(s, 0, 0), PLAT - 0.3, top - 0.1, 6);
    houseWall(U(a0, 0, H0), U(wall, 0, H0), V(0, 0, -1), PLAT, top - 0.1, 3, [0]); houseWall(U(a0, 0, H1), U(wall, 0, H1), V(0, 0, 1), PLAT, top - 0.1, 3, [0]);
    B("rust", OUT + 0.02, wall + 0.12, PLAT - 0.45, PLAT - 0.02, H0 - 0.12, H1 + 0.12);
    roof("roof", [k[0], k[1], m1, m0]); roof("roof", [k[3], k[2], m1, m0]); roof("roof", [k[0], k[3], m0], "x"); roof("roof", [k[1], k[2], m1], "x");
    for (const [a, b] of [[m0, m1], [k[0], m0], [k[3], m0], [k[1], m1], [k[2], m1]]) bar("trim", a.clone().setY(a.y + 0.02), b.clone().setY(b.y + 0.02), 0.18, 0.08);
    B("trim", eave - 0.06, eave + 0.04, top - 0.14, top + 0.05, e0, e1); for (const v of [e0, e1]) B("trim", OUT + 0.06, eave, top - 0.14, top + 0.05, v - 0.05, v + 0.05);

    /* the mezzanine under it: a landing joining the street stairs, the passage under the tracks, and the flights up into the house */
    const z0 = -6.0, z1 = 5.2, uo = wall + 0.1; D("planks", 6.55, uo, z0, z1, MEZZ); for (const v of [z0 + 0.1, z1 - 0.1]) B("tan", 6.55, uo, MEZZ - 0.42, MEZZ - 0.14, v - 0.1, v + 0.1); for (const u of [6.65, uo - 0.1]) B("tan", u - 0.1, u + 0.1, MEZZ - 0.42, MEZZ - 0.14, z0 + 0.2, z1 - 0.2);
    for (const v of [H0 + 0.35, H1 - 0.35]) { post("tan", s * (wall - 0.2), v, 0.3, PLAT - 0.47, 0.25); post("concrete", s * (wall - 0.2), v, -0.05, 0.32, 0.55); }
    B("wall", uo - 0.06, uo, MEZZ, MEZZ + 1.1, z0, z1); for (let i = 0; i <= 6; i++) post("brown", s * (uo - 0.03), z0 + 0.1 + i * (z1 - z0 - 0.2) / 6, MEZZ, PLAT - 0.45, 0.1);
    poly("mesh", [U(uo - 0.03, MEZZ + 1.1, z0), U(uo - 0.03, MEZZ + 1.1, z1), U(uo - 0.03, PLAT - 0.45, z1), U(uo - 0.03, PLAT - 0.45, z0)], V(s, 0, 0), (p) => [p.z, p.y]);
    for (const [v, d] of [[z0 + 0.05, -1], [z1 - 0.05, 1]]) railing(U(stairs.includes(d) ? us + 0.9 : 6.65, MEZZ, v), U(uo - 0.1, MEZZ, v));
    for (const d of [-1, 1]) for (const u of [wall - 1.95, wall - 0.65]) bar("brown", U(u, MEZZ + 0.1, hm + d * 3.9), U(u, MEZZ + 3.4, hm + d * 0.3), 0.07, 0.3);
    for (const d of [-1, 1]) for (let i = 0; i < 16; i++) { const v = hm + d * (3.8 - i * 0.22); B("tread", wall - 1.9, wall - 0.7, MEZZ + (i + 1) * 0.19 - 0.05, MEZZ + (i + 1) * 0.19, v - 0.14, v + 0.14); }

    /* the street stairs, 26 or 27 steps under sloping covers */
    for (const d of stairs) stair(s * us, d < 0 ? z0 : z1, d < 0 ? -14.5 : (s > 0 ? 13.8 : 14.3), MEZZ, 0, 0.78, false);
  }
  /* the exit stair from the south platform down Clark St's west sidewalk; it runs across the line, so it is drawn turned a quarter */
  deck("planks", -8.1, -5.15, 78.1, 80.1, PLAT); for (const v of [78.2, 80.0]) box("rust", -8.1, -5.15, PLAT - 0.42, PLAT - 0.14, v - 0.08, v + 0.08);
  for (const v of [78.15, 80.05]) railing(V(-5.2, PLAT, v), V(-8.0, PLAT, v)); for (const v of [78.2, 80.0]) { post("tan", -7.9, v, 0, PLAT - 0.42, 0.2); post("brown", -5.4, v, PLAT, 10.6, 0.1); post("brown", -8.0, v, PLAT, 10.6, 0.1); }
  roof("stair-roof", [V(-8.2, 10.72, 78.0), V(-8.2, 10.72, 80.2), V(-5.2, 10.78, 80.2), V(-5.2, 10.78, 78.0)]); for (const v of [78.0, 80.2]) box("brown", -8.2, -5.2, 10.56, 10.7, v - 0.03, v + 0.03);
  X = new THREE.Matrix4().makeRotationY(-Math.PI / 2); stair(79.1, 8.1, 18.7, PLAT, 0, 0.75, false); for (const t of [0.36, 0.68]) for (const q of [-0.7, 0.7]) post("tan", 79.1 + q, 8.1 + 10.6 * t, 0, PLAT * (1 - t) - 0.25, 0.14); X = null;

  // the passage under the tracks, at the mezzanine's level
  { const v0 = PASS[0] + 0.25, v1 = PASS[1] - 0.25; deck("planks", -6.55, 6.55, v0, v1, MEZZ); for (const v of [v0 + 0.06, v1 - 0.06]) { box("tan", -6.55, 6.55, MEZZ - 0.45, MEZZ - 0.14, v - 0.08, v + 0.08); railing(V(-6.55, MEZZ, v), V(6.55, MEZZ, v)); for (const u of [-5.85, -2.55, 2.55, 5.85]) post("tan", u, v, MEZZ - 0.2, LY1 - 0.1, 0.09); } }

  /* ---- hand the geometry over: one mesh and one instanced box per material ---- */
  let triangles = 0;
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; line.add(k); triangles += g.p.length / 9; }
  const parts = (name, geo, material, list) => { const k = new THREE.InstancedMesh(geo, material, list.length); list.forEach((x, i) => k.setMatrixAt(i, x)); k.instanceMatrix.needsUpdate = true; k.name = name; k.castShadow = k.receiveShadow = true; line.add(k); triangles += list.length * (geo.index.count / 3); };
  const unit = new THREE.BoxGeometry(1, 1, 1); for (const [m, list] of Object.entries(I)) parts(m + "-parts", unit, M[m], list);
  root.userData.counts = { triangles, materials: Object.keys(M).length };
  return root;
}
