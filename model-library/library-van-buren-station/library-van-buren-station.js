/*
 * Harold Washington Library-State/Van Buren station on the CTA's Loop elevated, over Van Buren St between State and Federal Streets,
 * Chicago, as it stands in 2026 (opened 1997): two side platforms, two tracks between them, the two arched teal canopies with glazed
 * skylights, the brick and teal elevator towers, the mezzanine under the tracks, the street stairs, and the stretch of elevated
 * structure they stand on. For Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round LIBRARY_VAN_BUREN_STATION_CENTRE, x east, y up, z south; the group is placed at the centre's offset from
 * "origin". y = 0 is Van Buren St, about 180.8 m NAVD88. The line runs 1.1 degrees north of due east, so everything is built in a straight
 * frame (v along, east; u across, north of the middle of the tracks) and that frame is turned once.
 *
 * MEASURED
 *   - Heights: 2022 Cook County LiDAR. Platforms 8.4 to 8.5 m, main canopy's eaves 12.3 to 13.1 m and ridge 15.1 m, west canopy's ridge
 *     about 14.8 m, elevator towers 16.0 m (north) and 14.45 m (south), street canopies 4.4 to 8.6 m.
 *   - Plan: OpenStreetMap, the LiDAR and the aerial. OpenStreetMap lies about 2 m west and 0.7 m north of the other two; the model keeps
 *     OpenStreetMap's frame, as the basemap and the LaSalle/Van Buren model do.
 * SCALED FROM PHOTOS: the trusses' arches and webs, skylight curbs, lamp posts, railings, platform girders, the girder between the tracks.
 * ASSUMED: rail level 7.15 m (the neighboring models' convention; LiDAR reads 7.2 to 7.4), bents' places, columns, mezzanine walls and floor
 * (4.6 m, from OpenStreetMap's step counts), truss spacing, the towers' street sides, wear.
 * LEFT OUT: signs, lettering, trains, people, interiors, the escalator's machinery.
 *
 * Replaces OpenStreetMap ways 1176837073, 1176837074, 1176837075, 1176837080, 1176837096, 1426399655, 1268612585.
 * Sources: library-van-buren-station.md.
 *
 *   import { buildLibraryVanBurenStation } from "./library-van-buren-station.js";
 *   scene.add(buildLibraryVanBurenStation({ THREE, origin }));     // needs a browser: the textures are painted on canvases
 */
export const LIBRARY_VAN_BUREN_STATION_CENTRE = [-87.6282, 41.8769];
export const LIBRARY_VAN_BUREN_STATION_BBOX = [-87.629964, 41.876803, -87.627942, 41.877039];   // west, south, east, north

const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const shift = (o) => [(LIBRARY_VAN_BUREN_STATION_CENTRE[0] - o[0]) * kx(o[1]), (o[1] - LIBRARY_VAN_BUREN_STATION_CENTRE[1]) * KY];

// The OpenStreetMap buildings this model replaces, in local metres
const RINGS = [
  [[-117.83,-8.32],[-117.7,-1.26],[-130.89,-1.12],[-130.96,-8.07],[-124,-8.25],[-120.68,-8.32]],   // 1176837073
  [[-117.51,1.43],[-117.43,6.4],[-123.52,6.5],[-124.5,6.52],[-124.47,7.75],[-124.46,8.54],[-130.7,8.66],[-130.74,6.63],[-130.84,1.68]],   // 1176837074
  [[-33.74,-11.38],[-33.72,-10.1],[-33.69,-8.74],[-33.66,-7.59],[-31.33,-7.62],[-29.05,-7.65],[-23.83,-7.74],[-6.7,-8.01],[-6.72,-9.22],[-6.76,-10.65],[-6.78,-11.76],[-27.47,-11.51],[-28.19,-11.5]],   // 1176837075
  [[-33.44,4.94],[-33.44,6.2],[-33.44,7.3],[-29.18,7.21],[-29.14,4.88]],   // 1176837080
  [[-72.91,-7.03],[-72.68,5.63],[-53.49,5.3],[-53.49,7.71],[-48.94,7.66],[-38.48,7.39],[-33.44,7.3],[-33.44,6.2],[-33.44,4.94],[-29.14,4.88],[-23.79,4.78],[-23.83,-7.74],[-6.7,-8.01],[-6.72,-9.22],[-6.76,-10.65],[-6.78,-11.76],[-27.47,-11.51],[-28.19,-11.5],[-33.74,-11.38],[-33.72,-10.1],[-38.83,-10.01],[-48.47,-9.86],[-53.74,-9.8],[-53.67,-7.3]],   // 1176837096
  [[-28.19,-11.5],[-28.21,-13.15],[-28.23,-14.42],[7.48,-14.93],[20.93,-15.12],[20.95,-13.67],[20.99,-8.35],[-6.7,-8.01],[-6.72,-9.22],[-6.76,-10.65],[-6.78,-11.76],[-27.47,-11.51]],   // 1426399655
  [[-117.86,10.24],[-117.93,7.16],[-120.87,7.23],[-120.8,10.31],[-119.29,10.27]],   // 1268612585
];
export function libraryVanBurenStationBuildingFootprints(origin = LIBRARY_VAN_BUREN_STATION_CENTRE) {
  const [sx, sz] = shift(origin); return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [+(x + sx).toFixed(2), +(z + sz).toFixed(2)]));
}

const TURN = Math.PI / 2 + 0.0195, AXIS0 = -1.3;                             // the line's turn (radians) and its z at x = 0
const N = -136, S = 8;                                                       // the west and east ends of the track structure, v
const RAIL = 7.15, PLAT = 8.4, MEZZ = 4.6, LY0 = 5.35, LY1 = RAIL - 0.4;     // top of rail, platforms, mezzanine, girders' bottom and top
const TRACK = 1.8, EDGE = 3.12, P0 = -133.5, P1 = 5.3;                       // tracks and platform edges from the middle; the platforms' ends
const BENTS = [-134, -121, -109.5, -98, -81.5, -67, -53.5, -38.8, -24, -10, 4], COLUMN = 6.3, WIDE_BENTS = [-98, -81.5];
const M0 = -38.4, M1 = -24.4;                                                // the mezzanine under the tracks
// The platforms' outer sides, west to east: [from, to, u]; the stairs down to the mezzanine open beside -49 to -38
const PLATFORMS = {
  "1": [[P0, -53.5, 6.7], [-53.5, -48.8, 9.3], [-48.8, -38, 7.15], [-38, -33.8, 9.3], [-33.8, P1, 6.2]],
  "-1": [[P0, -53.5, 6.6], [-53.5, -49.1, 8.4], [-49.1, -38, 6.4], [-38, -33.5, 8.4], [-33.5, P1, 6.0]],
};
// The canopies: height of the slopes carried to the middle, and pieces of roof [from, to, north eave, south eave]
const SLOPE = 0.285, SKY = 1.6, POST = 5.85;
const CANOPIES = [
  { top: 14.7, trusses: 3, parts: [[-131.3, -120.6, 8.5, 8.9], [-120.6, -117.9, 8.5, 7.0]] },
  { top: 14.97, trusses: 9, parts: [[-73, -53.7, 7.1, 6.6], [-53.7, -33.8, 9.5, 8.6], [-33.8, -28.5, 6.85, 5.95], [-28.5, -23.8, 6.7, 6.0]] },
];
const rnd = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };   // seeded, 0 to 1

export function buildLibraryVanBurenStation({ THREE, origin = LIBRARY_VAN_BUREN_STATION_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "library-van-buren-station";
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
  // riveted plate girders, painted: four panels between stiffeners
  const plate = (base, dark, light, seed) => tex(512, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speck(g, w, h, 50, seed, "255,225,195", 0.12, 0.08); speck(g, w, h, 40, seed + 9, "30,16,10", 0.2, 0.06); for (let i = 0; i < 4; i++) { g.fillStyle = dark; g.fillRect(i * 128, 0, 9, h); g.fillStyle = light; g.fillRect(i * 128 + 9, 0, 4, h); for (let y = 8; y < h; y += 11) { g.fillStyle = dark; g.fillRect(i * 128 + 18, y, 3, 3); g.fillRect(i * 128 + 120, y, 3, 3); g.fillRect(i * 128 + 68, y, 3, 3); } } });
  // weathered planks, 8 to the tile
  const planks = (r0, seed) => tex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = r0 + rnd(i, seed) * 30; g.fillStyle = "rgb(" + (v | 0) + "," + (v * 0.86 | 0) + "," + (v * 0.7 | 0) + ")"; g.fillRect(i * 32, 0, 32, h); g.fillStyle = "#4c3e32"; g.fillRect(i * 32, 0, 2, h); for (let k = 0; k < 9; k++) { g.fillStyle = "rgba(56,42,30,.2)"; g.fillRect(i * 32 + 3 + rnd(i, k) * 26, rnd(k, i) * h, 2, 30 + rnd(k, i + 9) * 90); } } });

  // red brick in running bond, 1.6 m to the tile
  const bricks = tex(256, 256, (g, w, h) => { g.fillStyle = "#94675a"; g.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = -1; c < 8; c++) { const k = rnd(r, c + 3) * 26; g.fillStyle = "rgb(" + (136 + k | 0) + "," + (86 + k * 0.7 | 0) + "," + (68 + k * 0.6 | 0) + ")"; g.fillRect(c * 32 + (r % 2) * 16 + 1, r * 16 + 1, 30, 14); } });

  /* ---- materials, all matte ---- */
  const M = {}, mat = (name, color, map = null, metres = 1, extra = {}) => { M[name] = new THREE.MeshStandardMaterial({ color, map, roughness: 0.85, metalness: 0, ...extra }); M[name].name = name; M[name].userData.metres = metres; };
  const TWO = { side: THREE.DoubleSide };
  mat("roof", 0xffffff, ribs("#93adac", "#7c9897", "#a6bdbb"), 2.4); mat("stair-roof", 0xffffff, ribs("#8ba5a4", "#75908f", "#9eb6b4"), 1.6); mat("under-roof", 0xffffff, ribs("#3c5255", "#2f4346", "#4a6265"), 1.6);
  mat("teal", 0xffffff, wear("#587c80", 81)); mat("teal-plate", 0xffffff, plate("#5a7b7f", "#446266", "#708f93", 31), 4.8); mat("teal-panel", 0xffffff, ribs("#5a7f83", "#4d6f73", "#678c90"), 3.2);
  mat("brown", 0xffffff, wear("#6a463c", 91)); mat("lamp-post", 0xffffff, wear("#8c5a55", 95)); mat("lamp", 0xa5625d, null, 1, TWO); mat("bulb", 0xf1e9d6);
  mat("tan", 0xffffff, wear("#a88b56", 97)); mat("tan-plate", 0xffffff, plate("#a98b55", "#80673c", "#c2a56c", 51), 4.8);
  mat("brick", 0xffffff, bricks, 1.6); mat("platform", 0xffffff, wear("#b9ab98", 61), 5); mat("tactile", 0x4b9fd0); mat("joint", 0x93867a);
  mat("walk", 0xffffff, planks(104, 71), 1.6); mat("ties", 0xffffff, wear("#5d4d40", 121)); mat("rail", 0x94877c); mat("third", 0x6e655c); mat("girder", 0xffffff, wear("#5e645c", 125));
  mat("mesh", 0x6a463c, null, 1, { transparent: true, opacity: 0.4, depthWrite: false, ...TWO }); mat("glass", 0x5f7f88, null, 1, { transparent: true, opacity: 0.62, depthWrite: false, roughness: 0.6, ...TWO });
  mat("concrete", 0xffffff, wear("#b4ab9c", 131)); mat("tread", 0x9b958a); mat("cabinet", 0x75858a);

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
  // a railing from a to b, both on the floor: posts, two rails and upright pickets
  const railing = (a, b, gap = 2.4) => { const L = a.distanceTo(b); if (L < 0.2) return; const n = Math.max(1, Math.round(L / gap)); for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); post("brown", p.x, p.z, p.y, p.y + 1.2, 0.08); } for (const h of [0.14, 1.14]) bar("brown", a.clone().setY(a.y + h), b.clone().setY(b.y + h), 0.06, 0.06); const k = Math.round(L / 0.27); for (let i = 1; i < k; i++) { const p = a.clone().lerp(b, i / k); post("brown", p.x, p.z, p.y + 0.14, p.y + 1.12, 0.03); } };
  // a brick or paneled block with walls on all four sides, textured in metres
  const block = (m, u0, u1, y0, y1, v0, v1) => { for (const [a, b, o] of [[V(u0, 0, v0), V(u1, 0, v0), V(0, 0, -1)], [V(u0, 0, v1), V(u1, 0, v1), V(0, 0, 1)], [V(u0, 0, v0), V(u0, 0, v1), V(-Math.sign(u1 - u0), 0, 0)], [V(u1, 0, v0), V(u1, 0, v1), V(Math.sign(u1 - u0), 0, 0)]]) poly(m, [a.clone().setY(y0), b.clone().setY(y0), b.clone().setY(y1), a.clone().setY(y1)], o, (p) => [o.z ? p.x : p.z, p.y]); };

  /* ---- tracks: ties, running rails, guard timbers, third rails, and the walks between them ---- */
  for (let v = N + 0.25, i = 0; v < S - 0.1; v += 0.72, i++) for (const s of [-1, 1]) box("ties", s * 0.52, s * (3.0 + (i % 6 ? 0 : 0.06)), RAIL - 0.37, RAIL - 0.17, v - 0.12, v + 0.12);
  for (const s of [-1, 1]) {
    for (const r of [-0.7525, 0.7525]) { const u = s * TRACK + r; box("rail", u - 0.065, u + 0.065, RAIL - 0.17, RAIL - 0.12, N, S); box("rail", u - 0.035, u + 0.035, RAIL - 0.12, RAIL, N, S); }
    for (const r of [-1.0, 1.02]) box("ties", s * (TRACK + r) - 0.07, s * (TRACK + r) + 0.07, RAIL - 0.17, RAIL - 0.03, N, S);
    box("third", s * 0.61 - 0.05, s * 0.61 + 0.05, RAIL - 0.17, RAIL + 0.12, N + 0.4, S - 0.4); deck("walk", s * TRACK - 0.28, s * TRACK + 0.28, N, S, RAIL - 0.09, 0.07, "ties");
  }
  deck("walk", -0.42, 0.42, N, S, RAIL - 0.09, 0.08, "ties");
  // the through girder standing between the tracks, with its stiffeners
  box("girder", -0.05, 0.05, 6.5, 8.2, -28, -4); box("girder", -0.24, 0.24, 8.2, 8.27, -28, -4); for (let v = -27.95; v < -3.9; v += 2.17) box("girder", -0.2, 0.2, 6.5, 8.2, v - 0.03, v + 0.03);

  /* ---- the structure: lattice girders under the rails and platforms, shallow beams over the mezzanine, plate cross girders on street columns ---- */
  const stops = [N, ...BENTS, S];
  for (const u of [-5.7, -2.55, -1.05, 1.05, 2.55, 5.7]) for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1] + (i > 1 ? 0.16 : 0), b = stops[i] - (i < stops.length - 1 ? 0.16 : 0), y1 = Math.abs(u) > 5 ? LY1 - 0.02 : LY1;
    if (a > M0 - 1 && b < M1 + 1) box("tan", u - 0.14, u + 0.14, y1 - 0.24, y1, a, b); else lattice(u, a, b, LY0, y1);
  }
  for (const v of BENTS) {
    const wide = WIDE_BENTS.includes(v), g = wide ? 10.9 : 6.6;
    for (const s of [-1, 1]) poly("tan-plate", [V(-g, 5.05, v + s * 0.13), V(g, 5.05, v + s * 0.13), V(g, 6.6, v + s * 0.13), V(-g, 6.6, v + s * 0.13)], V(0, 0, s), (p) => [p.x, (p.y - 5.05) / 1.55 * 4.8]);
    for (const y of [4.99, 6.6]) box("tan", -g - 0.05, g + 0.05, y, y + 0.07, v - 0.22, v + 0.22); for (const x of [-g, g]) box("tan", x - 0.03, x + 0.03, 5.05, 6.6, v - 0.12, v + 0.12);
    for (const s of [-1, 1]) {
      const c = s * (wide ? 10.6 : COLUMN); box("tan", c - 0.19, c + 0.19, 0.3, 5.0, v - 0.05, v + 0.05); for (const q of [-0.19, 0.19]) box("tan", c + q - 0.04, c + q + 0.04, 0.3, 5.0, v - 0.19, v + 0.19);     // an H-shaped riveted column
      post("concrete", c, v, -0.05, 0.32, 0.75); post("tan", c, v, 4.75, 4.98, 0.62); const n = 5, R = 1.25;                                    // its footing, cap and curved knee
      for (let i = 0; i < n; i++) { const p = (k) => { const a = k / n * Math.PI / 2; return V(c - s * (0.2 + R * (1 - Math.cos(a))), 5.0 - R * (1 - Math.sin(a)), v); }; bar("tan", p(i), p(i + 1), 0.12, 0.12); }
      // the long cross girders beside Dearborn St are braced back to the platforms
      if (wide) bar("tan", V(s * 10.5, 6.45, v), V(s * 6.4, 6.45, v + (v < -90 ? -3 : 3)), 0.22, 0.22);
      post("teal", s * 5.7, v, 6.67, 7.0, 0.3);
    }
  }
  for (const v of [N + 0.1, S - 0.1]) box("tan", -3.0, 3.0, LY0 + 0.75, LY1 - 0.02, v - 0.06, v + 0.06);

  /* ---- stairs under corrugated covers: from v0 (floor y0) down to v1 (floor y1) at u ---- */
  const stair = (u, v0, v1, y0, y1, half = 0.72, cover = true) => {
    const d = Math.sign(v1 - v0), n = Math.round((y0 - y1) / 0.19), run = Math.abs(v1 - v0), at = (t, h, q = 0) => V(u + q, y0 + (y1 - y0) * t + h, v0 + (v1 - v0) * t);
    for (let i = 1; i < n; i++) { const p = at((i - 0.5) / n, 0); box("tread", u - half, u + half, y0 - i * (y0 - y1) / n - 0.05, y0 - i * (y0 - y1) / n, p.z - run / n * 0.56, p.z + run / n * 0.56); }
    for (const q of [-half - 0.04, half + 0.04]) {
      bar("brown", at(0, -0.12, q), at(1, 0.14, q), 0.07, 0.36); bar("brown", at(0, 1.0, q), at(1, 1.0, q), 0.07, 0.08);
      poly("mesh", [at(0, 0.12, q), at(1, 0.3, q), at(1, 0.96, q), at(0, 0.96, q)], V(Math.sign(q), 0, 0), (p) => [p.z, p.y]);
      const m = Math.round(run / 2.4); if (cover) for (let i = 0; i <= m; i++) { const t = i / m * 0.86; bar("brown", at(t, 0, q), at(t, 2.36, q), 0.07); }
      if (cover) bar("brown", at(0, 2.36, q), at(0.88, 2.36, q), 0.08, 0.1);
    }
    if (!cover) return;
    const w = half + 0.2, a = at(0, 2.5, -w), b = at(0, 2.5, w), c = at(0.9, 2.5, w), e = at(0.9, 2.5, -w);
    poly("stair-roof", [a, b, c, e], UP, (p) => [p.x, p.z]); poly("under-roof", [a, b, c, e].map((p) => V(p.x, p.y - 0.09, p.z)), V(0, -1, 0), (p) => [p.x, p.z]); for (const q of [-w, w]) bar("brown", at(0, 2.45, q), at(0.9, 2.45, q), 0.05, 0.12);
  };

  /* ---- the platforms: concrete slabs, blue tactile edges, teal plate girders, railings, lamp posts ---- */
  const BULBS = [];
  for (const s of [-1, 1]) {
    const U = (u, y, v) => V(s * u, y, v), B = (m, u0, u1, y0, y1, v0, v1) => box(m, Math.min(s * u0, s * u1), Math.max(s * u0, s * u1), y0, y1, v0, v1);
    B("concrete", EDGE + 0.02, EDGE + 0.62, PLAT - 0.16, PLAT, P0, P1); poly("tactile", [U(EDGE, PLAT + 0.012, P0), U(EDGE + 0.62, PLAT + 0.012, P0), U(EDGE + 0.62, PLAT + 0.012, P1), U(EDGE, PLAT + 0.012, P1)], UP, (p) => [p.z, p.x]);
    for (const [a, b, w] of PLATFORMS[s]) { deck("platform", Math.min(s * (EDGE + 0.62), s * w), Math.max(s * (EDGE + 0.62), s * w), a, b, PLAT, 0.16, "concrete"); girder("teal-plate", "teal", s * (w - 0.1), a, b, 7.3, PLAT - 0.18, 0.24); }
    girder("teal-plate", "teal", s * (EDGE + 0.14), P0, P1, 6.95, PLAT - 0.18, 0.2);
    for (let v = P0 + 1.5; v < P1; v += 3) { B("teal", EDGE + 0.02, EDGE + 0.1, 7.0, PLAT - 0.2, v - 0.06, v + 0.06); B("teal", EDGE + 0.2, 6.1, PLAT - 0.5, PLAT - 0.18, v - 0.08, v + 0.08); B("joint", EDGE + 0.62, 5.95, PLAT, PLAT + 0.008, v - 0.02, v + 0.02); }
    // the landings at the tops of the west stairs
    const L = s > 0 ? [-124, -118.2, 9.1] : [-131, -124.5, 8.4], ow = PLATFORMS[s][0][2]; deck("platform", Math.min(s * ow, s * L[2]), Math.max(s * ow, s * L[2]), L[0], L[1], PLAT, 0.16, "concrete"); girder("teal-plate", "teal", s * (L[2] - 0.1), L[0], L[1], 7.3, PLAT - 0.18, 0.24);
    for (const v of [L[0] + 0.3, L[1] - 0.3]) { bar("teal", U(6.3, 6.5, v), U(L[2] - 0.2, 7.3, v), 0.14, 0.2); }
    // railings: ends, outer sides, and round the wide parts and the landings
    const y = PLAT, r = ow - 0.12, e = PLATFORMS[s][4][2] - 0.12;
    railing(U(EDGE + 0.15, y, P0 + 0.1), U(r, y, P0 + 0.1)); railing(U(r, y, P0 + 0.1), U(r, y, L[0])); railing(U(r, y, L[1]), U(r, y, -53.5)); railing(U(L[2] - 0.12, y, L[0]), U(L[2] - 0.12, y, L[1])); const far = s > 0 ? L[1] : L[0]; railing(U(ow, y, far), U(L[2] - 0.12, y, far));
    railing(U(e, y, -27.2), U(e, y, P1 - 0.1)); railing(U(EDGE + 0.15, y, P1 - 0.1), U(e, y, P1 - 0.1));
    // bell-shaped lamps on goosenecks along the open platforms
    for (const [a, b, u] of [[-114.5, -75, ow - 0.45], [-20.5, P1 - 0.8, e - 0.35]]) { const n = Math.round((b - a) / 4.6); for (let i = 0; i <= n; i++) {
      const v = a + (b - a) * i / n; post("lamp-post", s * u, v, PLAT, PLAT + 0.16, 0.36); post("lamp-post", s * u, v, PLAT + 0.16, 11.75, 0.13);
      const p = (k) => { const t = k / 6 * Math.PI; return U(u - 0.48 * (1 - Math.cos(t)), 11.75 + 0.5 * Math.sin(t), v); }; for (let k = 0; k < 6; k++) bar("lamp-post", p(k), p(k + 1), 0.08, 0.08);
      post("lamp-post", s * (u - 0.96), v, 11.55, 11.76, 0.17); LAMPS.push([s * (u - 0.96), 11.42, v]); BULBS.push([s * (u - 0.96), 11.23, v]);
    } }
    // benches and windbreaks under the canopies
    for (const v of [-127, -64, -58, -44]) { const w = 5.35; for (const o of [-1.5, 1.5]) { poly("glass", [U(w - 0.9, PLAT + 0.2, v + o), U(w + 0.2, PLAT + 0.2, v + o), U(w + 0.2, PLAT + 2.2, v + o), U(w - 0.9, PLAT + 2.2, v + o)], V(0, 0, 1), (p) => [p.x, p.y]); post("brown", s * (w - 0.92), v + o, PLAT, PLAT + 2.25, 0.07); } B("brown", w - 0.35, w + 0.05, PLAT + 0.42, PLAT + 0.48, v - 1.1, v + 1.1); for (const o of [-0.9, 0.9]) B("brown", w - 0.3, w, PLAT, PLAT + 0.42, v + o - 0.04, v + o + 0.04); }
  }

  /* ---- the canopies: pitched roofs on arched trusses, with a raised glass skylight along the middle ---- */
  for (const { top, trusses, parts } of CANOPIES) {
    const v0 = parts[0][0], v1 = parts[parts.length - 1][1], h = (d) => top - SLOPE * d, CURB = 0.32, RISE = 0.4, first = parts[0], last = parts[parts.length - 1];
    for (const [a, b, n, s0] of parts) for (const [s, w] of [[1, n], [-1, s0]]) {
      roof("roof", [V(s * SKY, h(SKY), a), V(s * w, h(w), a), V(s * w, h(w), b), V(s * SKY, h(SKY), b)]);
      box("teal", s * w - 0.06, s * w + 0.06, h(w) - 0.3, h(w) + 0.05, a, b);                                                                  // the eave
      for (const d of [3.0, 4.4]) box("teal", s * d - 0.05, s * d + 0.05, h(d) - 0.24, h(d) - 0.1, a, b);                                      // purlins
      for (const v of [a, b]) bar("teal", V(s * SKY, h(SKY) - 0.12, v), V(s * w, h(w) - 0.12, v), 0.14, v === v0 || v === v1 ? 0.5 : 0.3);
    }
    for (const s of [-1, 1]) {
      box("teal", s * SKY - 0.08, s * SKY + 0.08, h(SKY) - 0.25, h(SKY) + CURB, v0, v1); box("teal", s * POST - 0.12, s * POST + 0.12, 11.55, 11.95, v0, v1);    // skylight curb; the long beam on the posts
      poly("glass", [V(s * SKY, h(SKY) + CURB, v0), V(0, h(SKY) + CURB + RISE, v0), V(0, h(SKY) + CURB + RISE, v1), V(s * SKY, h(SKY) + CURB, v1)], UP, (p) => [p.z, p.x]);
    }
    box("teal", -0.09, 0.09, h(SKY) + CURB + RISE - 0.05, h(SKY) + CURB + RISE + 0.07, v0, v1);
    { const n = Math.round((v1 - v0) / 1.5); for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { const v = v0 + (v1 - v0) * i / n; bar("teal", V(s * SKY, h(SKY) + CURB + 0.03, v), V(0, h(SKY) + CURB + RISE + 0.03, v), 0.07, 0.08); } }
    // the raised cap's solid gable ends
    for (const [v, o] of [[v0 - 0.08, -1], [v1 + 0.08, 1]]) { const d = 2.05; poly("teal", [V(-d, h(d) - 0.1, v), V(-d, h(d) + 0.42, v), V(0, h(SKY) + CURB + RISE + 0.12, v), V(d, h(d) + 0.42, v), V(d, h(d) - 0.1, v), V(0, h(0) - 0.1, v)].slice(0, 5), V(0, 0, o), (p) => [p.x, p.y]); for (const s of [-1, 1]) bar("teal", V(s * d, h(d) + 0.44, v - o * 0.25), V(0, h(SKY) + CURB + RISE + 0.16, v - o * 0.25), 0.62, 0.08); }
    /*
     * One truss: two posts, a curved lower chord springing from their heads, straight upper chords under the roof, a king post, and webs of
     * uprights and diagonals between them.
     */
    for (let i = 0; i < trusses; i++) {
      const v = v0 + 0.35 + (v1 - v0 - 0.7) * i / (trusses - 1), low = (u) => 11.55 + 1.35 * (1 - (u / POST) ** 2), up = (u) => h(Math.abs(u)) - 0.32, k = 16;
      for (let j = 0; j < k; j++) { const a = -POST + 2 * POST * j / k, b = -POST + 2 * POST * (j + 1) / k; bar("teal", V(a, low(a), v), V(b, low(b), v), 0.2, 0.22); }
      for (const s of [-1, 1]) {
        bar("teal", V(0, up(0), v), V(s * POST, up(POST), v), 0.16, 0.2); post("teal", s * POST, v, PLAT - 0.05, up(POST), 0.3, 0.34); post("teal", s * POST, v, PLAT - 0.05, PLAT + 0.12, 0.5, 0.54);
        const x = [0, 1.3, 2.5, 3.6, 4.7]; x.forEach((d, j) => { if (d || s > 0) post("teal", s * d, v, low(d), up(d), 0.1); const e = x[j + 1] ?? POST; bar("teal", V(s * d, j % 2 ? low(d) : up(d), v), V(s * e, j % 2 ? up(e) : low(e), v), 0.08, 0.08); });
        // the rafter's tail carries the roof past the post
        const part = parts.find(([a, b]) => v >= a && v <= b) ?? last, w = s > 0 ? part[2] : part[3]; if (w > POST + 0.3) bar("teal", V(s * POST, up(POST) + 0.05, v), V(s * w, h(w) - 0.25, v), 0.12, 0.18);
        if (w > 8) post("teal", s * (w - 0.35), v, PLAT, h(w) - 0.3, 0.2);
        // cross bracing in the roof plane
        if (i < trusses - 1) { const g = (v1 - v0 - 0.7) / (trusses - 1); bar("teal", V(s * 1.7, h(1.7) - 0.2, v), V(s * 5.6, h(5.6) - 0.2, v + g), 0.07, 0.07); }
      }
    }
  }

  /* ---- the wide middle under the main canopy: glazed screens, brick enclosures, elevator towers, stairs to the mezzanine ---- */
  for (const s of [-1, 1]) {
    const U = (u, y, v) => V(s * u, y, v), w = s > 0 ? 9.2 : 8.3, x0 = -53.3, x1 = -38, n = 9;
    for (let i = 0; i <= n; i++) post("brown", s * w, x0 + (x1 - x0) * i / n, PLAT - 0.56, 12.1, 0.09); for (const y of [PLAT + 0.1, PLAT + 1.15, 11.2, 12.05]) bar("brown", U(w, y, x0), U(w, y, x1), 0.08, 0.08);
    poly("glass", [U(w, PLAT + 1.15, x0), U(w, PLAT + 1.15, x1), U(w, 12.05, x1), U(w, 12.05, x0)], V(s, 0, 0), (p) => [p.z, p.y]); poly("mesh", [U(w, 7.8, x0), U(w, 7.8, x1), U(w, PLAT + 1.1, x1), U(w, PLAT + 1.1, x0)], V(s, 0, 0), (p) => [p.z, p.y]);
    poly("glass", [U(6.6, PLAT + 0.1, x0), U(w, PLAT + 0.1, x0), U(w, 12.05, x0), U(6.6, 12.05, x0)], V(0, 0, -1), (p) => [p.x, p.y]); railing(U(s > 0 ? 7.05 : 6.3, PLAT, -48.8), U(s > 0 ? 7.05 : 6.3, PLAT, -38));
    stair(s * (s > 0 ? 8.2 : 7.4), -48.9, -38.2, PLAT, MEZZ, 0.8, false);
    // the brick enclosure between the stair and the tower
    block("brick", s * 6.75, s * (w + 0.04), PLAT, 12.25, -37.9, s > 0 ? -33.75 : -33.45); box("brown", Math.min(s * 6.72, s * 6.78), Math.max(s * 6.72, s * 6.78), PLAT + 1.1, PLAT + 2.6, -36.8, -35.2);
  }
  // the north tower (two elevators): brick, under a sloping metal roof
  { const a = -33.7, b = -27.5, i = 6.95, o = 10.7; block("brick", i, o, 0, 14.7, a, b); box("teal", i - 0.1, o + 0.1, 14.7, 14.95, a - 0.1, b + 0.1); const e = 0.7;
    const p = [V(i - 0.1, 14.95, a - 0.1), V(o + 0.1, 14.95, a - 0.1), V(o + 0.1, 14.95, b + 0.1), V(i - 0.1, 14.95, b + 0.1)], t = [V(i + e, 16, a + e), V(o - e, 16, a + e), V(o - e, 16, b - e), V(i + e, 16, b - e)];
    for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; poly("stair-roof", [p[k], p[m], t[m], t[k]], p[k].clone().add(p[m]).multiplyScalar(0.5).sub(V((i + o) / 2, 14, (a + b) / 2)).setY(1), (q) => k % 2 ? [q.z, q.y] : [q.x, q.y]); }
    poly("stair-roof", t, UP, (q) => [q.z, q.x]); for (const y of [4.4, 8.2, 11.8]) box("teal", i - 0.05, o + 0.05, y, y + 0.22, a - 0.05, b + 0.05); box("cabinet", o + 0.02, o + 0.06, 0.1, 2.5, a + 0.8, a + 2.4); }
  // the south tower: teal metal panels
  { const a = -33.4, b = -28.6, i = -6.02, o = -9.0; block("teal-panel", i, o, 0.3, 14.3, a, b); box("concrete", o - 0.08, i + 0.0, -0.05, 0.3, a - 0.08, b + 0.08); box("teal", o - 0.08, i + 0.02, 14.3, 14.45, a - 0.08, b + 0.08); for (const y of [4.4, 8.2, 11.5]) box("teal", o - 0.05, i + 0.05, y, y + 0.16, a - 0.05, b + 0.05); }

  /* ---- the mezzanine under the tracks ---- */
  deck("concrete", -5.9, 9.4, M0, M1, MEZZ, 0.2, "teal"); deck("concrete", -8.92, -5.9, M0, -28.7, MEZZ, 0.2, "teal"); deck("concrete", -8.0, -5.9, -28.7, -26.45, MEZZ, 0.2, "teal");
  for (const [v, u] of [[M0 + 0.15, -8.92], [-31.5, -8.92], [M1 - 0.15, -5.9]]) box("teal", u, 9.4, MEZZ - 0.62, MEZZ - 0.22, v - 0.12, v + 0.12);
  for (const v of [M0 + 0.08, M1 - 0.08]) { box("teal", -6.0, 6.2, MEZZ, MEZZ + 0.14, v - 0.05, v + 0.05); block("brick", -6.0, 6.2, MEZZ + 0.14, MEZZ + 1.05, v - 0.06, v + 0.06); poly("glass", [V(-6.0, MEZZ + 1.05, v), V(6.2, MEZZ + 1.05, v), V(6.2, 6.5, v), V(-6.0, 6.5, v)], V(0, 0, 1), (p) => [p.x, p.y]); for (let u = -5.9; u < 6.2; u += 2.0) post("teal", u, v, MEZZ + 1.05, 6.55, 0.1); }
  for (const [u, m] of [[-8.9, -33.5], [9.3, -33.8]]) { block("brick", u - 0.06, u + 0.06, MEZZ, MEZZ + 1.05, M0, m); poly("mesh", [V(u, MEZZ + 1.05, M0), V(u, MEZZ + 1.05, m), V(u, 8.1, m), V(u, 8.1, M0)], V(Math.sign(u), 0, 0), (p) => [p.z, p.y]); }
  for (const u of [-7.6, 8.6]) { post("tan", u, M0 + 0.3, 0.3, MEZZ - 0.62, 0.26); post("concrete", u, M0 + 0.3, -0.05, 0.32, 0.6); }

  /* ---- the street stairs: two exits at the west end, the south stair, and the north stair and escalator under their long roof ---- */
  stair(8.3, -124, -145.4, PLAT, 0, 0.7, false); stair(-7.55, -124.5, -103.8, PLAT, 0, 0.7);
  stair(-7.1, -26.4, -10.8, MEZZ, 0, 0.85); stair(8.15, -23.7, -6.7, MEZZ, 0, 0.7, false); stair(9.75, -23.6, -6.8, MEZZ, 0, 0.62, false);
  for (const [v, y, us] of [[-133.8, 4.4, [7.5, 9.1]], [-114, 3.8, [-8.35, -6.75]], [-18.4, 2.0, [-8.0, -6.2]]]) { for (const u of us) post("teal", u, v, 0, y, 0.16); }
  // the upper roof over the stair and escalator, then the lower one over the sidewalk
  for (const [a, b, i, o, yi, yo, gap] of [[-27.3, -12.6, 6.75, 13.3, 8.6, 7.1, 4.8], [-12.4, 20.6, 7.9, 13.0, 6.75, 4.55, 5.4]]) {
    roof("stair-roof", [V(i, yi, a), V(o, yo, a), V(o, yo, b), V(i, yi, b)]); for (const [u, y] of [[i, yi], [o, yo]]) box("teal", u - 0.06, u + 0.06, y - 0.28, y + 0.03, a, b); for (const v of [a, b]) bar("teal", V(i, yi - 0.13, v), V(o, yo - 0.13, v), 0.12, 0.28);
    const n = Math.round((b - a) / gap); for (let k = 0; k <= n; k++) { const v = a + 0.4 + (b - a - 0.8) * k / n; bar("teal", V(i, yi - 0.2, v), V(o, yo - 0.2, v), 0.12, 0.2); for (const [u, y] of [[i + 0.35, yi], [o - 0.35, yo]]) { post("teal", u, v, 0, y - 0.24, 0.18); post("concrete", u, v, -0.05, 0.2, 0.4); } }
  }

  /* ---- hand the geometry over: one mesh and one instanced box per material ---- */
  let triangles = 0;
  for (const [m, g] of Object.entries(G)) { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(g.u, 2)); const k = new THREE.Mesh(b, M[m]); k.name = m; k.castShadow = k.receiveShadow = true; line.add(k); triangles += g.p.length / 9; }
  const parts = (name, geo, material, list) => { const k = new THREE.InstancedMesh(geo, material, list.length); list.forEach((x, i) => k.setMatrixAt(i, x)); k.instanceMatrix.needsUpdate = true; k.name = name; k.castShadow = k.receiveShadow = true; line.add(k); triangles += list.length * (geo.index.count / 3); };
  const unit = new THREE.BoxGeometry(1, 1, 1); for (const [m, list] of Object.entries(I)) parts(m + "-parts", unit, M[m], list);
  parts("lamps", new THREE.CylinderGeometry(0.1, 0.42, 0.3, 12, 1, true), M.lamp, LAMPS.map(([u, y, v]) => new THREE.Matrix4().makeTranslation(u, y, v)));
  parts("bulbs", new THREE.CylinderGeometry(0.11, 0.09, 0.18, 8), M.bulb, BULBS.map(([u, y, v]) => new THREE.Matrix4().makeTranslation(u, y, v)));
  root.userData.counts = { triangles, materials: Object.keys(M).length };
  return root;
}
