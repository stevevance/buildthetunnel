/*
 * Clark/Lake station on the CTA's Loop elevated, over Lake St between LaSalle St and a little east of Clark St, Chicago, as it stands today:
 * the elevated station rebuilt 1988 to 1992. Two side platforms with two tracks between them, one broad roof over all of it with arched
 * skylights and a higher middle part, the footbridge over the tracks, the links to 203 N LaSalle and the Thompson Center, the street stairs
 * east of Clark St, and the elevated structure under it. For Chicago Cityscape's Development Map. Exterior only; no Blue Line subway.
 *
 * Coordinates: local metres round CLARK_LAKE_STATION_CENTRE, x east, y up, z south; the group is placed at the centre's offset from "origin".
 * y = 0 is Lake St, about 180.87 m NAVD88. The line runs 0.46 degrees north of east, so everything is built in a straight frame (u across,
 * NORTH positive, from the middle of the tracks; v along, east) and that frame is turned once. Carried on east, it meets State/Lake's west end.
 *
 * MEASURED
 *   - Plan: OpenStreetMap's station roof, footbridge, stairs and links. OpenStreetMap lies about 1.4 m west and 1.1 m north of the 2022 LiDAR
 *     and the aerial here; the model keeps OpenStreetMap's frame, as the basemap does, and moves what it takes from the other two to match.
 *   - 2022 Cook County LiDAR: rail, platforms and their widths, both roof levels, skylights, links' roofs, stair covers. Aerial: platform ends,
 *     skylights' lengths and panes.
 * SCALED FROM PHOTOS: fascias, beams, railings, side screens, lamps, footbridge, link windows, girders, columns.
 * ASSUMED: bents' places, columns' distance from the tracks, girder depths, footbridge floor height, glazing under the higher roof, wear.
 * LEFT OUT: signs, lettering, advertising, trains, people, elevators and other rooms under the roof.
 *
 * Replaces OpenStreetMap ways 1176352904 (station), 1177445348 (north canopy) and 1511766366 (south link). Sources: clark-lake-station.md.
 *
 *   import { buildClarkLakeStation } from "./clark-lake-station.js";
 *   scene.add(buildClarkLakeStation({ THREE, origin }));      // needs a browser: the textures are painted on canvases
 */
export const CLARK_LAKE_STATION_CENTRE = [-87.6312, 41.8857];
export const CLARK_LAKE_STATION_BBOX = [-87.632225, 41.885625, -87.630485, 41.885865];   // west, south, east, north

const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const shift = (o) => [(CLARK_LAKE_STATION_CENTRE[0] - o[0]) * kx(o[1]), (o[1] - CLARK_LAKE_STATION_CENTRE[1]) * KY];

// The OpenStreetMap buildings this model replaces, in local metres: the station, the small north canopy, the south link
const RINGS = [
  [[-66.56,-13.43],[-66.53,3.57],[-45.34,3.43],[-42.93,3.42],[-40.67,3.41],[-20.95,3.28],[-5.56,3.17],[10.24,3.07],[25.09,2.97],[25.08,2.14],[24.78,-13.78],[9.32,-13.73],[-5.66,-13.66],[-20.81,-13.61],[-32.24,-13.56],[-34.5,-13.55],[-36.81,-13.54],[-41.97,-13.52],[-55.58,-13.47],[-58.85,-13.46]],
  [[-55.58,-13.47],[-55.58,-17.52],[-57.24,-17.5],[-58.86,-17.49],[-58.85,-13.46]],
  [[-52.99,7.94],[-53.06,4.2],[-39.27,3.95],[-39.21,7.7],[-40.59,7.72],[-42.89,7.76],[-45.26,7.8],[-46.06,7.82]],
];
export function clarkLakeStationBuildingFootprints(origin = CLARK_LAKE_STATION_CENTRE) {
  const [sx, sz] = shift(origin); return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [+(x + sx).toFixed(2), +(z + sz).toFixed(2)]));
}

const TURN = Math.PI / 2 + 0.00796, AXIS0 = -5.336;                          // the line's turn (radians) and its z at x = 0
const W = -83, E = 58;                                                       // the ends of the track structure, v
const RAIL = 6.62, PLAT = 7.6;                                                // top of rail, platforms
const TRACK = 1.9, EDGE = 3.3;                                               // from the middle: tracks (as at State/Lake), platforms' edges
const P0 = -81.4, P1 = 56.2;                                                 // the platforms' ends
const R0 = -66.5, R1 = 25, HALF = 8.5, INSIDE = 8.3;                         // the roof's ends and half width; platforms' outer edge under it
const TOP = 12.0, LOW = 11.1;                                                // the roof and the bottom of its fascia
const H0 = -21, H1 = -5.2, HIGH = 14.25;                                     // the higher part
const SKY = [[-63.4, -23.5], [-2.2, 22]], SKYW = 1.95;                       // the long skylights' ends and half width
const CROSS = [-14.5, -11.7];                                                // the arched skylight across the higher part, over the footbridge
const DECK = 11.35, FB = [-14.6, -12.0], FBU = 7.0;                          // the footbridge: floor, its two sides, the stairs' middle line
const BENTS = [-81, -65.5, -50, -35, -20, -4, 11.5, 27.3, 42.5, 56], COLUMN = 6.3;
const BAY = 4.575;                                                           // the roof's bays: 20 in 91.5 m
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };   // seeded, 0 to 1


export function buildClarkLakeStation({ THREE, origin = CLARK_LAKE_STATION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "clark-lake-station";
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
  const ribs = (base, dark, light) => tex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = dark; g.fillRect(i * 32, 0, 8, h); g.fillStyle = light; g.fillRect(i * 32 + 15, 0, 8, h); } speck(g, w, h, 40, 3, "255,240,225", 0.1, 0.12); speck(g, w, h, 30, 9, "60,36,28", 0.12, 0.1); });
  const wear = (base, seed) => tex(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 80, seed, "255,240,220", 0.06, 0.06); speck(g, w, h, 80, seed + 7, "40,24,16", 0.08, 0.05); });
  // riveted plate girders, painted rust brown: four panels between stiffeners
  const plate = (base, dark, light, seed) => tex(512, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 50, seed, "255,225,195", 0.06, 0.08); speck(g, w, h, 40, seed + 9, "30,16,10", 0.07, 0.06); for (let i = 0; i < 4; i++) { g.fillStyle = dark; g.fillRect(i * 128, 0, 9, h); g.fillStyle = light; g.fillRect(i * 128 + 9, 0, 4, h); for (let y = 8; y < h; y += 11) { g.fillStyle = dark; g.fillRect(i * 128 + 18, y, 3, 3); g.fillRect(i * 128 + 120, y, 3, 3); g.fillRect(i * 128 + 68, y, 3, 3); } } });
  // weathered planks, 8 to the tile
  const planks = (r0, seed) => tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = r0 + rnd(i, seed) * 30; g.fillStyle = "rgb(" + (v | 0) + "," + (v * 0.86 | 0) + "," + (v * 0.7 | 0) + ")"; g.fillRect(i * 32, 0, 32, h); g.fillStyle = "#4c3e32"; g.fillRect(i * 32, 0, 2, h); for (let k = 0; k < 9; k++) { g.fillStyle = "rgba(56,42,30,.2)"; g.fillRect(i * 32 + 3 + rnd(i, k) * 26, rnd(k, i) * h, 2, 30 + rnd(k, i + 9) * 90); } } });

  // railing pickets, six to the tile, clear between them
  const pickets = tex(192, 32, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = "#fff"; for (let i = 0; i < 6; i++) g.fillRect(i * 32 + 11, 0, 10, h); });

  // fine wire mesh for the platforms' sides, clear between the wires
  const wires = tex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = "#fff"; g.lineWidth = 5; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, h); g.moveTo(0, i * 16); g.lineTo(w, i * 16); g.stroke(); } });

  /* ---- materials, all matte ---- */
  const M = {}, mat = (name, color, map = null, metres = 1, extra = {}) => { M[name] = new THREE.MeshStandardMaterial({ color, map, roughness: 0.85, metalness: 0, ...extra }); M[name].name = name; M[name].userData.metres = metres; };
  const TWO = { side: THREE.DoubleSide };
  mat("roof", 0xffffff, ribs("#c3c4bd", "#b2b3ac", "#d0d1ca"), 2.4); mat("under-roof", 0xffffff, ribs("#77736a", "#605d55", "#858177"), 1.6);
  mat("cream", 0xffffff, wear("#d3d0c4", 81)); mat("panel", 0xc2bfb3); mat("pickets", 0xd9d6ca, pickets, 0.9, { alphaTest: 0.4, ...TWO });
  mat("mesh", 0x3b4247, wires, 0.6, { alphaTest: 0.35, ...TWO }); mat("screen", 0x4b5054); mat("blue", 0x2f6fa8);
  mat("tan", 0x6f4b31); mat("tan-plate", 0xffffff, plate("#734e33", "#4e3322", "#8f6644", 51), 4.8); mat("brown", 0xffffff, wear("#5b4a3a", 111));
  mat("planks", 0xffffff, planks(146, 61), 1.6); mat("walk", 0xffffff, planks(104, 71), 1.6); mat("tactile", 0x3f93cc); mat("ties", 0xffffff, wear("#5d4d40", 121)); mat("rail", 0x8d8076); mat("third", 0x6e655c);
  mat("skylight", 0x5c6b70, null, 1, { transparent: true, opacity: 0.78, depthWrite: false, roughness: 0.6, ...TWO }); mat("glass", 0x9db2b6, null, 1, { transparent: true, opacity: 0.5, depthWrite: false, roughness: 0.6, ...TWO }); mat("window", 0x4d5c62, null, 1, { roughness: 0.55 });
  mat("concrete", 0xffffff, wear("#b4ab9c", 131)); mat("tread", 0x55534e); mat("steel", 0x4f7fa8); mat("lamp-box", 0xb4b2a8); mat("tube", 0xf4f1dc);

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
  // a cream pipe railing from a to b, both on the floor: posts, a fat top pipe, a bottom rail and pickets
  const railing = (a, b, gap = 1.9) => {
    const L = a.distanceTo(b); if (L < 0.2) return; const n = Math.max(1, Math.round(L / gap)), out = b.clone().sub(a).cross(UP).normalize();
    for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); post("cream", p.x, p.z, p.y, p.y + 1.06, 0.09); }
    const lift = (p, h) => p.clone().setY(p.y + h), run = a.clone().setY(0), along = (p) => run.distanceTo(p.clone().setY(0)); bar("cream", lift(a, 1.1), lift(b, 1.1), 0.1, 0.1); bar("cream", lift(a, 0.92), lift(b, 0.92), 0.05, 0.05); bar("cream", lift(a, 0.14), lift(b, 0.14), 0.05, 0.06);
    poly("pickets", [lift(a, 0.16), lift(b, 0.16), lift(b, 0.9), lift(a, 0.9)], out, (p) => [along(p), p.y]);
  };

  /* ---- tracks: ties, running rails, guard timbers, third rails, and the walks ---- */
  for (let v = W + 0.25, i = 0; v < E - 0.1; v += 0.62, i++) for (const s of [-1, 1]) box("ties", s * 0.62, s * (3.12 + (i % 6 ? 0 : 0.1)), RAIL - 0.37, RAIL - 0.17, v - 0.11, v + 0.11);
  for (const s of [-1, 1]) {
    for (const r of [-0.7525, 0.7525]) { const u = s * TRACK + r; box("rail", u - 0.065, u + 0.065, RAIL - 0.17, RAIL - 0.12, W, E); box("rail", u - 0.035, u + 0.035, RAIL - 0.12, RAIL, W, E); }
    for (const r of [-1.0, 1.02]) box("ties", s * (TRACK + r) - 0.07, s * (TRACK + r) + 0.07, RAIL - 0.17, RAIL - 0.03, W, E);
    box("third", s * 0.67 - 0.05, s * 0.67 + 0.05, RAIL - 0.17, RAIL + 0.12, W + 0.4, E - 0.4); deck("walk", s * TRACK - 0.3, s * TRACK + 0.3, W, E, RAIL - 0.09, 0.07, "ties");
  }
  deck("walk", -0.48, 0.48, W, E, RAIL - 0.09, 0.08, "ties");

  /* ---- the structure: riveted plate girders under the rails and the platforms' sides, cross girders on two street columns ---- */
  // the platforms' outer edge at v, north (s = 1) and south (s = -1): wide under the roof and on the south side west of it
  const edgeAt = (s, v) => v > R0 && v < R1 ? INSIDE : v <= R0 ? (s > 0 ? 5.8 : 8.6) : 6.0;
  const GY0 = 4.95, GY1 = RAIL - 0.4, stops = [W, ...BENTS, E];
  for (const u of [-2.65, -1.15, 1.15, 2.65]) for (let i = 1; i < stops.length; i++) girder("tan-plate", "tan", u, stops[i - 1] + (i > 1 ? 0.16 : 0), stops[i] - (i < stops.length - 1 ? 0.16 : 0), GY0, GY1);
  for (let i = 1; i < BENTS.length; i++) for (let v = BENTS[i - 1] + 2.6; v < BENTS[i] - 2; v += 2.6) bar("tan", V(-2.6, 5.15, v), V(2.6, 5.15, v + 1.3), 0.12, 0.12);   // bracing between the girders
  for (const v of BENTS) {
    for (const s of [-1, 1]) poly("tan-plate", [V(-6.6, 4.65, v + s * 0.13), V(6.6, 4.65, v + s * 0.13), V(6.6, 6.0, v + s * 0.13), V(-6.6, 6.0, v + s * 0.13)], V(0, 0, s), (p) => [p.x, (p.y - 4.65) / 1.35 * 4.8]);
    for (const y of [4.58, 6.0]) box("tan", -6.65, 6.65, y, y + 0.07, v - 0.22, v + 0.22); for (const x of [-6.6, 6.6]) box("tan", x - 0.03, x + 0.03, 4.65, 6.0, v - 0.12, v + 0.12);
    for (const s of [-1, 1]) {
      const c = s * COLUMN, reach = edgeAt(s, v); box("tan", c - 0.19, c + 0.19, 0.3, 4.58, v - 0.05, v + 0.05); for (const q of [-0.19, 0.19]) box("tan", c + q - 0.04, c + q + 0.04, 0.3, 4.58, v - 0.19, v + 0.19);   // an H-shaped riveted column
      post("concrete", c, v, -0.05, 0.32, 0.7); post("tan", c, v, 4.34, 4.56, 0.62); const n = 6, R = 1.35;                                     // its footing, cap and curved knee
      for (let i = 0; i < n; i++) { const p = (k) => { const a = k / n * Math.PI / 2; return V(c - s * (0.2 + R * (1 - Math.cos(a))), 4.6 - R * (1 - Math.sin(a)), v); }; bar("tan", p(i), p(i + 1), 0.16, 0.12); }
      if (reach > 7) bar("tan", V(c, 5.7, v), V(s * (reach - 0.2), 6.6, v), 0.18, 0.4);                                                         // the arm out to the wide platform
      post("tan", s * 5.5, v, 6.07, 7.3, 0.24);
    }
  }
  for (const v of [W + 0.1, E - 0.1]) box("tan", -3.05, 3.05, GY0 + 0.1, GY1 - 0.02, v - 0.06, v + 0.06);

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


  /* ---- a barrel skylight: glass in flat strips, pale ribs, bars and curbs, glazed ends. "at" turns (across, height, along) into a point ---- */
  const barrel = (half, base, rise, a, b, step, bars, at) => {
    const n = 12, R = (half * half + rise * rise) / (2 * rise), A = Math.asin(half / R), pt = (i, l, d = 0) => { const t = -A + 2 * A * i / n; return at((R + d) * Math.sin(t), base + rise - R + (R + d) * Math.cos(t), l); };
    for (let i = 0; i < n; i++) { const q = [pt(i, a), pt(i, b), pt(i + 1, b), pt(i + 1, a)]; poly("skylight", q, UP, (p) => [p.x, p.z]); }
    const k = Math.round((b - a) / step); for (let j = 0; j <= k; j++) { const l = a + (b - a) * j / k; for (let i = 0; i < n; i += 2) bar("cream", pt(i, l, 0.03), pt(i + 2, l, 0.03), 0.07, 0.07); }
    for (const i of bars) bar("cream", pt(i, a, 0.03), pt(i, b, 0.03), 0.06, 0.06);
    for (const l of [a, b]) { const c = at(0, base, l), out = c.clone().sub(at(0, base, (a + b) / 2)); for (let i = 0; i < n; i++) poly("skylight", [c, pt(i, l), pt(i + 1, l)], out, (p) => [p.x, p.y]); bar("cream", at(-half, base + 0.03, l), at(half, base + 0.03, l), 0.12, 0.14); for (const w of [-0.5, 0, 0.5]) bar("cream", at(w * half, base, l), pt(n / 2 * (1 + Math.asin(w * half / R) / A), l), 0.05, 0.05); }
  };

  /* ---- the broad roof over both platforms and both tracks ---- */
  // the low roof on each side of the higher part, cut round its skylight; ribs run across the tracks
  const flat = (u0, u1, a, b, y) => roof("roof", [V(u0, y, a), V(u1, y, a), V(u1, y, b), V(u0, y, b)]);
  for (const [a, b, [k0, k1]] of [[R0, H0, SKY[0]], [H1, R1, SKY[1]]]) {
    flat(-HALF, -SKYW, a, b, TOP); flat(SKYW, HALF, a, b, TOP); flat(-SKYW, SKYW, a, k0, TOP); flat(-SKYW, SKYW, k1, b, TOP);
    for (const s of [-1, 1]) box("cream", s * SKYW - 0.09, s * SKYW + 0.09, TOP - 0.3, TOP + 0.3, k0, k1); for (const v of [k0, k1]) box("cream", -SKYW, SKYW, TOP - 0.3, TOP + 0.28, v - 0.09, v + 0.09);
    barrel(SKYW, TOP + 0.3, 1.0, k0 + 0.02, k1 - 0.02, 1.55, [3, 6, 9], (w, y, l) => V(w, y, l));
  }
  for (const s of [-1, 1]) { box("cream", s * HALF - 0.09, s * HALF + 0.09, LOW, TOP + 0.08, R0, R1); box("cream", s * (HALF + 0.06) - 0.09, s * (HALF + 0.06) + 0.09, LOW - 0.04, LOW + 0.1, R0, R1); box("cream", s * 4.7 - 0.12, s * 4.7 + 0.12, LOW + 0.1, LOW + 0.55, R0 + 0.1, R1 - 0.1); }
  for (const v of [R0, R1]) { box("cream", -HALF - 0.09, HALF + 0.09, LOW, TOP + 0.09, v - 0.1, v + 0.1); box("cream", -HALF - 0.15, HALF + 0.15, LOW - 0.05, LOW + 0.09, v - 0.16, v + 0.16); }
  // the higher part: its roof in two halves, deep fascia, a glazed band below, and the arched skylight across it
  flat(-HALF, HALF, H0, CROSS[0], HIGH); flat(-HALF, HALF, CROSS[1], H1, HIGH);
  for (const s of [-1, 1]) { box("cream", s * HALF - 0.1, s * HALF + 0.1, HIGH - 0.85, HIGH + 0.08, H0, H1); box("window", s * HALF - 0.04, s * HALF + 0.04, TOP + 0.08, HIGH - 0.85, H0, H1); for (let i = 0; i <= 8; i++) post("cream", s * HALF, H0 + (H1 - H0) * i / 8, TOP + 0.05, HIGH - 0.84, 0.16); }
  for (const v of [H0, H1]) { box("cream", -HALF - 0.1, HALF + 0.1, HIGH - 0.85, HIGH + 0.09, v - 0.11, v + 0.11); box("window", -HALF, HALF, TOP - 0.1, HIGH - 0.85, v - 0.04, v + 0.04); box("cream", -HALF, HALF, LOW, TOP + 0.12, v - 0.12, v + 0.12); for (let i = 1; i < 10; i++) post("cream", -HALF + i * HALF / 5, v, TOP + 0.05, HIGH - 0.84, 0.14); }
  { const m = (CROSS[0] + CROSS[1]) / 2, h = (CROSS[1] - CROSS[0]) / 2; for (const v of CROSS) box("cream", -HALF + 0.12, HALF - 0.12, HIGH - 0.4, HIGH + 0.24, v - 0.08, v + 0.08); barrel(h, HIGH + 0.24, 1.1, -HALF + 0.14, HALF - 0.14, 1.4, [4, 8], (w, y, l) => V(l, y, m + w)); }
  // deep beams across the tracks at every bay, with columns at the sides
  for (let i = 0; i <= 20; i++) {
    const v = R0 + i * BAY, high = v > H0 && v < H1, top = high ? HIGH - 0.12 : TOP - 0.12; if (i % 20) { if (!(high && v > CROSS[0] - 0.2 && v < CROSS[1] + 0.2)) { box("cream", -HALF + 0.1, HALF - 0.1, top - 0.62, top - 0.02, v - 0.05, v + 0.05); box("cream", -HALF + 0.1, HALF - 0.1, top - 0.68, top - 0.62, v - 0.15, v + 0.15); } }
    for (const s of [-1, 1]) { const w = i ? (i === 20 ? v - 0.2 : v) : v + 0.2; post("cream", s * (HALF - 0.28), w, PLAT, LOW + 0.02, 0.28); if (i % 20) post("blue", s * (HALF - 0.52), w, PLAT, LOW - 0.1, 0.12); if (i < 20) bar("tube", V(s * 4.7, LOW + 0.03, v + 1.4), V(s * 4.7, LOW + 0.03, v + 3.1), 0.22, 0.1); }
  }

  /* ---- the footbridge over the tracks and its four stairs, under the higher roof ---- */
  deck("walk", -INSIDE + 0.2, INSIDE - 0.2, FB[0], FB[1], DECK, 0.1, "brown");
  for (const v of FB) { box("cream", -INSIDE + 0.2, INSIDE - 0.2, DECK - 0.62, DECK - 0.02, v - 0.05, v + 0.05); railing(V(-FBU + 1.0, DECK, v), V(FBU - 1.0, DECK, v)); }
  for (const s of [-1, 1]) {
    railing(V(s * (INSIDE - 0.25), DECK, FB[0]), V(s * (INSIDE - 0.25), DECK, FB[1])); for (const v of FB) for (const u of [FBU - 1.15, INSIDE - 0.25]) post("cream", s * u, v, PLAT, DECK - 0.6, 0.24);
    steps(s * FBU, FB[0] - 0.05, H0 + 0.2, DECK, PLAT, 0.9); steps(s * FBU, FB[1] + 0.05, H1 - 0.4, DECK, PLAT, 0.9);
  }

  for (const s of [-1, 1]) {
    const U = (u, y, v) => V(s * u, y, v), B = (m, u0, u1, y0, y1, v0, v1) => box(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), y0, y1, v0, v1);
    const D = (m, u0, u1, v0, v1, y = PLAT) => deck(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), v0, v1, y);
    const west = edgeAt(s, P0), east = edgeAt(s, P1), y = PLAT, LINK = s > 0 ? [-36.1, -31.5, 12.5] : [-44.6, -40.2, 12.65];     // the link: its sides, and where the neighbour's wall is

    /* the platform: a blue tactile strip, planks, a girder along the outer side, one along the tracks */
    B("brown", EDGE + 0.02, EDGE + 0.6, PLAT - 0.14, PLAT, P0, P1); poly("tactile", [U(EDGE, PLAT + 0.012, P0), U(EDGE + 0.6, PLAT + 0.012, P0), U(EDGE + 0.6, PLAT + 0.012, P1), U(EDGE, PLAT + 0.012, P1)], UP, (p) => [p.z, p.x]);
    for (const [a, b, e] of [[P0, R0, west], [R0, R1, INSIDE], [R1, P1, east]]) {
      D("planks", EDGE + 0.6, e, a, b); girder("tan-plate", "tan", s * (e - 0.1), a + 0.02, b - 0.02, e > 7 ? 6.3 : 6.6, PLAT - 0.16, 0.24);
      for (let z = a + 1; z < b; z += 2.2) B("brown", EDGE + 0.26, e - 0.16, PLAT - 0.36, PLAT - 0.14, z - 0.07, z + 0.07);
    }
    girder("tan-plate", "tan", s * (EDGE + 0.14), P0, P1, 6.25, PLAT - 0.16, 0.2);

    /* the sides under the roof: wire mesh guards, a rail, dark screens under the eaves; open at the link and at the east landing */
    for (let i = 0; i < 20; i++) {
      const a = R0 + i * BAY + 0.16, b = a + BAY - 0.32, u = HALF - 0.3; if (b > LINK[0] - 0.1 && a < LINK[1] + 0.1) continue;
      if (i % 5 === 2) B("panel", u - 0.04, u + 0.04, y, LOW - 1.1, a, b);                                                          // a solid bay now and then
      else { poly("mesh", [U(u, y + 0.08, a), U(u, y + 0.08, b), U(u, y + 1.12, b), U(u, y + 1.12, a)], V(s, 0, 0), (p) => [p.z, p.y]); for (const h of [y + 0.05, y + 1.12]) B("blue", u - 0.04, u + 0.04, h, h + 0.08, a, b); }
      B("screen", u - 0.03, u + 0.03, LOW - 1.05, LOW - 0.02, a, b); B("cream", u - 0.06, u + 0.06, LOW - 1.12, LOW - 1.05, a, b);
    }

    /* the link to the building beside it, ending just short of its wall: panels below, windows above, beams under the floor */
    { const [a, b, end] = LINK, u0 = INSIDE; D("walk", u0, end, a, b); for (const v of [a, b]) { B("cream", u0 + 0.05, end - 0.03, y - 0.5, y - 0.02, v - 0.06, v + 0.06); B("panel", u0, end, y, y + 1.05, v - 0.05, v + 0.05); B("window", u0, end - 0.04, y + 1.05, 10.05, v - 0.03, v + 0.03); for (let i = 0; i <= 3; i++) post("cream", s * (u0 + 0.35 + (end - u0 - 0.42) * i / 3), v, y, 10.1, 0.14); B("cream", u0, end, y + 1.0, y + 1.1, v - 0.08, v + 0.08); B("cream", u0, end, 10.02, 10.42, v - 0.09, v + 0.09); }
      roof("roof", [U(u0 - 0.2, 10.4, a), U(end, 10.4, a), U(end, 10.4, b), U(u0 - 0.2, 10.4, b)]); }

    /* railings on the open platforms: blue and gray posts with wire mesh, pipe railings at the ends */
    const fence = (u, a, b) => { const k = Math.round((b - a) / 2.3), g = (b - a) / k; poly("mesh", [U(u, y + 0.1, a), U(u, y + 0.1, b), U(u, y + 1.25, b), U(u, y + 1.25, a)], V(s, 0, 0), (p) => [p.z, p.y]); for (const h of [y + 0.05, y + 1.25]) B("blue", u - 0.05, u + 0.05, h, h + 0.09, a, b); for (let i = 0; i <= k; i++) { post("blue", s * u, a + i * g, y, y + 1.36, 0.14); post("cream", s * (u - 0.13), a + i * g, y, y + 1.3, 0.1); } };
    fence(west - 0.12, P0 + 0.25, R0 - 0.2); fence(east - 0.12, R1 + 3.4, P1 - 0.25);
    railing(U(EDGE + 0.15, y, P0 + 0.08), U(west - 0.2, y, P0 + 0.08)); railing(U(EDGE + 0.15, y, P1 - 0.08), U(east - 0.2, y, P1 - 0.08)); if (west < 7) railing(U(west, y, R0 - 0.1), U(INSIDE, y, R0 - 0.1));
    B("panel", west - 1.5, west - 0.35, y, y + 1.15, P0 + 0.25, P0 + 1.75); B("panel", east - 1.2, east - 0.35, y, y + 1.15, P1 - 1.5, P1 - 0.3);                     // equipment boxes at the ends

    /* the landing east of the roof and the covered stair down to the street, east of Clark St */
    const su = 8.8, L1 = 28.2; D("planks", east, su + 0.85, R1, L1); B("tan", east, su + 0.85, PLAT - 0.45, PLAT - 0.14, L1 - 0.2, L1 - 0.02); B("tan", su + 0.65, su + 0.83, PLAT - 0.45, PLAT - 0.14, R1, L1 - 0.2);
    railing(U(east + 0.05, y, L1 - 0.06), U(su - 0.8, y, L1 - 0.06)); railing(U(su + 0.72, y, R1 + 0.2), U(su + 0.72, y, L1 - 0.2)); steps(s * su, L1, 42.6, PLAT, 0, 0.72, true);
    B("roof", east - 0.3, su + 1.0, 10.4, 10.5, R1 + 0.12, L1 + 0.25); B("cream", east - 0.25, su + 0.95, 10.2, 10.39, R1 + 0.12, L1 + 0.2); for (const u of [east - 0.1, su + 0.8]) post("cream", s * u, L1 - 0.08, y, 10.22, 0.14);
    for (const [v, h] of [[L1 - 0.3, PLAT - 0.45], [35.2, 3.7]]) { post("tan", s * su, v, 0.2, h, 0.22); post("concrete", s * su, v, -0.05, 0.25, 0.5); }

    /* lamps on the open platforms: a pole at the railing, an arm up toward the tracks, a long box with a light under it */
    const lamps = [...[0, 1, 2, 3].map((i) => [P0 + 2.2 + i * 3.5, west]), ...[0, 1, 2, 3, 4, 5, 6].map((i) => [31 + i * 3.7, east])];
    for (const [v, e] of lamps) {
      const u = e - 0.4, h = y + 3.0; post("cream", s * u, v, y, h + 0.1, 0.14); bar("cream", U(u, h, v), U(u - 1.0, h + 0.42, v), 0.12, 0.12); bar("lamp-box", U(u - 0.75, h + 0.48, v), U(u - 1.75, h + 0.72, v), 0.5, 0.24); bar("tube", U(u - 0.85, h + 0.35, v), U(u - 1.65, h + 0.545, v), 0.36, 0.04);
    }

    /* benches, bins and shelters */
    for (const v of [-56, -46, -27, 3, 13, 47]) { const u = v > 25 ? 5.2 : 7.3; B("steel", u - 0.25, u + 0.25, y + 0.42, y + 0.5, v - 0.9, v + 0.9); B("steel", u + 0.2, u + 0.27, y + 0.5, y + 0.95, v - 0.9, v + 0.9); for (const d of [-0.7, 0.7]) B("steel", u - 0.2, u + 0.2, y, y + 0.42, v + d - 0.05, v + d + 0.05); B("screen", u - 0.28, u + 0.28, y, y + 1.0, v + 1.5, v + 2.1); }
    for (const v of [-52, 8]) { for (const d of [-1.1, 1.1]) { B("glass", 6.0, 7.5, y + 0.12, y + 2.2, v + d - 0.015, v + d + 0.015); for (const u of [6.0, 7.5]) post("cream", s * u, v + d, y, y + 2.25, 0.07); } B("glass", 7.485, 7.515, y + 0.12, y + 2.2, v - 1.05, v + 1.05); B("cream", 5.96, 7.54, y + 2.25, y + 2.31, v - 1.15, v + 1.15); }
  }
  // the small canopy on the north sidewalk, on four posts
  box("roof", 8.75, 12.0, 4.2, 4.35, -58.6, -55.8); box("cream", 8.8, 11.95, 4.0, 4.19, -58.55, -55.85); for (const u of [8.95, 11.8]) for (const v of [-58.4, -56]) { post("cream", u, v, 0, 4.02, 0.14); post("concrete", u, v, -0.05, 0.12, 0.3); }

  /* ---- hand the geometry over: one mesh and one instanced box per material ---- */
  let triangles = 0;
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; line.add(k); triangles += g.p.length / 9; }
  const parts = (name, geo, material, list) => { const k = new THREE.InstancedMesh(geo, material, list.length); list.forEach((x, i) => k.setMatrixAt(i, x)); k.instanceMatrix.needsUpdate = true; k.name = name; k.castShadow = k.receiveShadow = true; line.add(k); triangles += list.length * (geo.index.count / 3); };
  const unit = new THREE.BoxGeometry(1, 1, 1); for (const [m, list] of Object.entries(I)) parts(m + "-parts", unit, M[m], list);
  root.userData.counts = { triangles, materials: Object.keys(M).length };
  return root;
}
