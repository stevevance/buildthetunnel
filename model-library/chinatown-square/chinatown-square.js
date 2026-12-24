// Chinatown Square, the two-story outdoor mall between Archer Ave and China Place, from Princeton Ave to Wells St, Chicago
// (Harry Weese & Associates, opened 1993, for the Chinese American Development Corporation), as it stands in 2025.
//
// What it draws: the two long brick rows either side of the pedestrian mall, west and east of the plaza, with their second-floor
// galleries, bridges, stairs, lattice rails and seamed roofs; the elevator pagoda in the west court; the West Gate; the twin open
// steel pavilions; the plaza with its pavers, twelve bronze zodiac figures, stage, trellises and the "Chinese in America" mosaic's wall (its panel left plain).
// Left out: the parking along Archer (never drawn), the townhouses, the library and everything south of Archer.
//
// Axis: the mall runs 33.0 degrees north of east. (u, v): u along it to the east-northeast, v across it toward Archer, metres from
// CHINATOWN_SQUARE_CENTRE. Where the numbers come from (sources and licenses in chinatown-square.md):
//   measured  plans from OpenStreetMap and the county's 2025 aerial (about +-0.5 m); roofs 7.2, corner buildings 8.3, pagoda 18.3,
//             pavilions 12.8, West Gate 9.9, one-story links 3.8 m from the 2022 LiDAR; statue, lamp, tree and roof-unit places
//             from the aerial; colors from daylight photos
//   assumed   shop-window layouts, stair places, pedestal and rail sizes (scaled from photos), roof-unit heights, planters, bins,
//             benches, which animal stands where, light grime. Shop signs are plain color panels: no names are invented.
// See chinatown-square.md for the triangle and material counts.
import { loganSquareKit, seeded, beside, along } from "../_lib/logan-square-kit.js";

export const CHINATOWN_SQUARE_CENTRE = [-87.6339, 41.85405];
export const CHINATOWN_SQUARE_BBOX = [-87.63538, 41.85307, -87.63207, 41.85489];

const DEG = 33, C = Math.cos(DEG * Math.PI / 180), S = Math.sin(DEG * Math.PI / 180);
const P = ([u, v, y]) => { const q = [u * C + v * S, u * S - v * C]; if (y !== undefined) q.push(y); return q; };   // (u, v) to [east, north]
const Q = ([e, n]) => [e * C + n * S, e * S - n * C];                                                              // and back
const G = (r) => r.map(P), inset = (path, d) => beside(G(path), d).map(Q);

// ---------- plan ----------
const VN = 5.2, VS = 10.3, GAL = 2.4, DECK = 3.9, ROOF = 7.2, TOP = 7.6, HIGH = 8.3;
// outer edges of the galleries, each walked with its building on the left
const GN_W = [[-126.3, VN], [8, VN]], GN_BANK = [[39.1, VN], [47.1, VN]], GN_E = [[57.7, VN], [137.8, VN], [143.8, -4.7]];
const GS_W = [[23.2, VS], [-40.2, VS], [-40.2, 17.8], [-55.1, 17.8], [-55.1, VS], [-126.3, VS]], GS_E = [[147.1, -1.9], [139.6, VS], [80.3, VS]];
const WN_E = inset(GN_E, GAL), WS_E = inset(GS_E, GAL), wn = VN - GAL, ws = VS + GAL;
// buildings: [ring, roof height, parapet height]
const BLOCKS = {
  nw1: [[[-126.4, -15.4], [-49.5, -15.4], [-49.5, wn], [-126.4, wn]], ROOF, TOP],
  nw2: [[[-45.8, -15.4], [-7.2, -15.4], [-7.2, -9], [.5, -9], [.5, -5], [8, -5], [8, wn], [-45.8, wn]], ROOF, TOP],
  low1: [[[-7.2, -13.4], [.5, -13.4], [.5, -9], [-7.2, -9]], 3.6, 3.75], low2: [[[.5, -12.7], [8, -12.7], [8, -5], [.5, -5]], 3.5, 3.65],
  sw1: [[[-126.4, ws], [-57.5, ws], [-57.5, 20.2], [-49.5, 20.2], [-49.5, 38], [-126.4, 38]], ROOF, TOP],
  sw2: [[[-45.8, 20.2], [-37.8, 20.2], [-37.8, ws], [23.2, ws], [23.2, 29.6], [15.8, 29.6], [15.8, 33.6], [8, 33.6], [8, 38], [-45.8, 38]], ROOF, TOP],
  bank: [[[31, -15.3], [47.1, -15.3], [47.1, wn], [39.1, wn], [39.1, -5.4], [31, -5.4]], ROOF, TOP], bank2: [[[27.3, -15.3], [31, -15.3], [31, -5.4], [27.3, -5.4]], 3.7, 3.9], atm: [[[35.6, -5.4], [39.1, -5.4], [39.1, -1.7], [35.6, -1.7]], 3.2, 3.35],
  ne: [[[57.7, -15.3], [126.4, -15.3], [126.4, wn], [57.7, wn]], ROOF, TOP], wells1: [[[126.4, -15.3], [129.1, -20], [144.8, -10.2], WN_E[2], WN_E[1], [126.4, wn]], HIGH, 8.7],
  se: [[[80.3, ws], [134.4, ws], [134.4, 38], [96, 38], [96, 33.4], [88.1, 33.4], [88.1, 29.2], [80.3, 29.2]], ROOF, TOP], wells2: [[[134.4, ws], WS_E[1], WS_E[0], [166.4, 10.1], [148.8, 37.9], [134.4, 38]], HIGH, 8.7],
};
const LINKS = [[23.2, 28.3, 11, 20], [75.4, 80.3, 10.6, 20.4]];                        // one-story links with a terrace on top
const PAVILIONS = [[34.4, 11.9, 1], [69.5, 11.9, -1]], PAGODA = [-47.7, 16.3], STATUES = [[44, 12.8], [47.4, 12.8], [56.5, 12.8], [59.5, 12.8], [35.7, 22], [35.7, 25], [35.7, 33.5], [35.7, 36.5], [68.3, 22], [68.3, 25], [68.3, 33.5], [68.3, 36.5]];
const SITE = [[-129.8, -18.8], [125.6, -18.8], [128.6, -23.2], [146.6, -12], [150, -3.2], [170.3, 9.4], [150.8, 41.6], [80, 41.6], [80, 57.4], [27.5, 57.4], [23.6, 53], [23.6, 46.5], [21, 42.6], [17, 41.6], [-129.8, 41.6]];
// the buildings as they fill their lots, for hiding the basemap's boxes: every OpenStreetMap unit falls inside one of these
const PRINTS = [
  [[-126.8, -15.8], [-49.2, -15.8], [-49.2, 6.2], [-126.8, 6.2]], [[-50, -15.8], [-6.9, -15.8], [-6.9, -13.7], [8.3, -13.2], [8.3, 6.2], [-50, 6.2]],
  [[-126.8, 8.3], [-55, 8.8], [-55, 17.4], [-49.2, 17.4], [-49.2, 38.4], [-126.8, 38.4]], [[-49.4, 17.4], [-40.4, 17.4], [-40.4, 8.7], [37.6, 8.7], [37.6, 14.6], [28.8, 14.6], [28.8, 20.4], [23.6, 20.4], [23.6, 30.4], [16.2, 30.4], [16.2, 34.4], [8.4, 34.4], [8.4, 38.4], [-49.4, 38.4]], [[-50.2, 12], [-45, 12], [-45, 18.4], [-50.2, 18.4]],
  [[27, -15.7], [47.4, -15.7], [47.4, 5.3], [35, 5.3], [35, -5.1], [27, -5.1]], [[10, -13.7], [14, -13.7], [14, -8.1], [10, -8.1]],
  [[57.4, -15.8], [126.4, -15.8], [129.1, -20.5], [145.4, -10.3], [138, 6.9], [57.4, 6.4]], [[66.2, 8.5], [134, 8.8], [139.4, 9.6], [147, -2.4], [167, 10], [149, 38.4], [94.9, 38.6], [94.9, 34.7], [87.7, 34.7], [87.7, 30.6], [80, 30.6], [80, 20.8], [75.3, 20.8], [75.3, 14.9], [66.2, 14.9]],
  [[45, 41], [58, 41], [58, 50.6], [45, 50.6]],
];
const rings = (list, o) => { const x0 = (CHINATOWN_SQUARE_CENTRE[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), z0 = (o[1] - CHINATOWN_SQUARE_CENTRE[1]) * 111070; return list.map((r) => [...r, r[0]].flatMap((p) => { const [e, n] = P(p); return [e + x0, z0 - n]; })); };
// closed rings [x, z, ...] of local metres round origin: the buildings (the map's `replaces`), and the whole site
export function chinatownSquareBuildingFootprints(origin = CHINATOWN_SQUARE_CENTRE) { return rings(PRINTS, origin); }
export function chinatownSquareSite(origin = CHINATOWN_SQUARE_CENTRE) { return rings([SITE], origin); }

export function buildChinatownSquare({ THREE, origin = CHINATOWN_SQUARE_CENTRE }) {
  const root = new THREE.Group(); root.name = "chinatown-square";
  const place = rings([[[0, 0]]], origin)[0]; root.position.set(place[0], 0, place[1]);
  const K = loganSquareKit(THREE, root), KM = K.M, rnd = seeded(1993);

  // ---------- materials ----------
  const sheet = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const mat = (name, color, map, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, map: map || null, roughness: .88, metalness: 0, ...o }); m.name = "cts-" + name; return m; };
  const bricks = (cols, rows, base, mortar, seed, vary = .13) => sheet(512, 512, (g, w, h) => {
    const r = seeded(seed), cw = w / cols, ch = h / rows; g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    for (let j = 0; j < rows; j++) for (let i = -1; i < cols; i++) { const k = 1 + (r() - .5) * vary; g.fillStyle = `rgb(${base.map((v) => Math.min(255, v * k) | 0)})`; g.fillRect(i * cw + (j % 2) * cw / 2, j * ch, cw - 2, ch - 2); }
    for (let i = 0; i < 40; i++) { g.fillStyle = r() < .6 ? "rgba(60,34,26,.045)" : "rgba(236,214,196,.05)"; g.beginPath(); g.ellipse(r() * w, r() * h, 12 + r() * 50, 8 + r() * 34, 0, 0, 7); g.fill(); }
  });
  const spots = (base, seed, n = 160) => sheet(512, 512, (g, w, h) => { const r = seeded(seed); g.fillStyle = base; g.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { g.fillStyle = r() < .5 ? "rgba(84,76,64,.06)" : "rgba(255,250,236,.07)"; g.beginPath(); g.ellipse(r() * w, r() * h, 4 + r() * 46, 4 + r() * 26, r() * 3, 0, 7); g.fill(); } });
  const M = {
    brick: mat("brick", 0xffffff, bricks(8, 16, [188, 119, 92], "#b0968a", 3)), brick2: mat("brick-dark", 0xffffff, bricks(8, 16, [158, 97, 80], "#9a7f74", 4)), shaft: mat("shaft-brick", 0xffffff, bricks(8, 16, [202, 140, 113], "#bda190", 5)),
    paver: mat("pavers", 0xffffff, bricks(8, 16, [200, 183, 163], "#a89986", 6, .15)), salmon: mat("salmon-pavers", 0xcf9f82), walk: KM.pad, curb: KM.rim,
    teal: mat("teal-steel", 0x6ea696, null, { roughness: .7 }), fascia: mat("teal-fascia", 0x64988a, null, { roughness: .75 }), red: mat("red-rail", 0xbd3543, null, { roughness: .65 }), canvas: mat("red-canvas", 0xc9444a, null, { side: THREE.DoubleSide }),
    seam: mat("seamed-roof", 0xffffff, sheet(256, 256, (g, w, h) => { g.fillStyle = "#a3c4b9"; g.fillRect(0, 0, w, h); const r = seeded(9); for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(${r() < .5 ? "70,110,100" : "225,240,232"},.10)`; g.fillRect(i * 64, 0, 64, h); g.fillStyle = "rgba(58,96,86,.75)"; g.fillRect(i * 64, 0, 5, h); g.fillStyle = "rgba(235,248,242,.6)"; g.fillRect(i * 64 + 5, 0, 4, h); } })),
    tile: mat("clay-tile", 0xffffff, sheet(256, 256, (g, w, h) => { const r = seeded(12); for (let j = 0; j < 4; j++) for (let i = 0; i < 8; i++) { const k = .9 + r() * .2, l = g.createLinearGradient(i * 32, 0, i * 32 + 32, 0); [[0, .55], [.3, 1.05], [.6, 1], [1, .5]].forEach(([s, b]) => l.addColorStop(s, `rgb(${[186, 82, 52].map((v) => Math.min(255, v * b * k) | 0)})`)); g.fillStyle = l; g.fillRect(i * 32, j * 64, 32, 64); g.fillStyle = "rgba(70,22,12,.6)"; g.fillRect(i * 32, j * 64, 32, 6); } })),
    tilered: mat("pagoda-tile", 0xc06049), tiledark: mat("pagoda-tile-dark", 0xab533f), eave: mat("pagoda-eave", 0xb0433f), roofs: [["#b7b0a1", 20], ["#c0b59e", 21], ["#aeaca5", 22]].map(([c, s], i) => mat("roof-" + i, 0xffffff, spots(c, s))), white: mat("white-roof", 0xecebe6), coping: mat("coping", 0xc9d6cf),
    glass: mat("glass", 0x3a4a50, null, { roughness: .5 }), lit: mat("shop-glass", 0x8a7a5c, null, { roughness: .55, emissive: 0x4a3818, emissiveIntensity: .5 }), frame: mat("dark-frame", 0x33302e), under: mat("soffit", 0x666a64), shutter: mat("shutter", 0x6d9c8f), concrete: KM.conc,
    unit: mat("roof-unit", 0xc4c7c5), unit2: mat("roof-unit-dark", 0x7c7f7e), rust: mat("rust", 0x8a5a3c), bronze: mat("bronze", 0x56645a, null, { roughness: .6, metalness: .15 }), granite: mat("granite", 0xffffff, spots("#b9bec4", 31, 420)), plaque: mat("plaque", 0x5a4b38), slab: mat("carved-slate", 0x4b4e50), slab2: mat("carved-relief", 0x7b7f80), shingle: mat("shingle", 0xffffff, sheet(256, 256, (g, w, h) => { const r = seeded(14); for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const k = .88 + r() * .2; g.fillStyle = `rgb(${[158, 178, 160].map((v) => v * k | 0)})`; g.fillRect(i * 32 + (j % 2) * 16, j * 16, 31, 15); g.fillStyle = "rgba(60,76,66,.5)"; g.fillRect(i * 32 + (j % 2) * 16, j * 16, 32, 1.5); } })),
    stucco: mat("white-wall", 0xe6e5df), lamp: KM.lamp, black: KM.black, planter: mat("planter", 0xb59a86), soil: KM.mulch, gold: mat("gold", 0xc9a24a),
    signs: [0x2f6b4c, 0xe9e6dd, 0xb23a34, 0xe0913a, 0x2c3f66].map((c, i) => mat("sign-" + i, c)),
    mural: mat("mural panel", 0xb9c4c0), // left plain: the real panel holds a copyrighted mosaic
    text: mat("lettering", 0xffffff, sheet(1024, 256, (g, w, h) => { g.fillStyle = "#4b4e50"; g.fillRect(0, 0, w, h); g.fillStyle = "#d9d6c8"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "bold 100px 'Songti SC','STSong','Noto Serif CJK SC',serif"; g.fillText("西門", 256, 66); [..."華埠廣場"].forEach((c, i) => g.fillText(c, 128 + i * 256, 194)); })),
  };

  // ---------- helpers, all in (u, v) ----------
  const turnOf = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]), len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  // draw f(length) along a wall from a to b, building on the left: local x along it, -y outward
  const on = (a, b, f) => { const p = P(a), q = P(b); K.at(p[0], p[1], turnOf(p, q) * 180 / Math.PI, 0, () => f(len(p, q))); };
  const at = (u, v, deg, up, f) => { const p = P([u, v]); K.at(p[0], p[1], DEG + deg, up, f); };
  const box = (m, u0, v0, y0, u1, v1, y1, k = 0, bottom = true) => K.prism(m, G([[u0, v0], [u1, v0], [u1, v1], [u0, v1]]), y0, y1, k, bottom);
  const flat = (m, ring, y, k, down) => K.flat(m, G(ring), y, k ? K.tile(k) : undefined, [], down);
  const spot = (u, v, y = 0, turn = 0, s = 1) => [...P([u, v]), y, DEG * Math.PI / 180 + turn, s];
  const pick = (l) => l[Math.floor(rnd() * l.length)];
  // an upright rectangle on a wall, `out` metres proud of it
  const pane = (m, x0, z0, x1, z1, out, uv) => K.quad(m, [x0, -out, z0], [x1, -out, z0], [x1, -out, z1], [x0, -out, z1], uv);
  const shape = (m, pts, out) => { for (let i = 1; i + 1 < pts.length; i++) K.tri(m, [pts[0][0], -out, pts[0][1]], [pts[i][0], -out, pts[i][1]], [pts[i + 1][0], -out, pts[i + 1][1]]); };
  const ngon = (x, z, r, n, a0 = 0) => Array.from({ length: n }, (_, i) => [x + r * Math.cos(a0 + i / n * 6.28318), z + r * Math.sin(a0 + i / n * 6.28318)]);
  const seamUV = (q) => [q[0] / 1.6, 0];

  // ---------- ground ----------
  K.flat(M.paver, G(SITE), .12, K.turned(1.6)); K.sides(M.curb, G(SITE), -.1, .12);
  flat(M.walk, [[-129.5, -18.5], [125.4, -18.5], [126.6, -16.2], [-126.9, -16.2], [-126.9, 41.3], [-129.5, 41.3]], .15, 3.2);
  flat(M.walk, [[-126.9, 39.2], [8.6, 39.2], [16.4, 41.3], [-126.9, 41.3]], .15, 3.2); flat(M.walk, [[96, 39.2], [149.4, 39.2], [167.6, 10.4], [169.8, 9.8], [150.6, 41.3], [80.3, 41.3], [80.3, 39.2]], .15, 3.2);
  flat(M.walk, [[28, 52.4], [79.7, 52.4], [79.7, 57.1], [28, 57.1]], .15, 3.2);
  {                                                                                      // the plaza's salmon diamonds, and their frame
    const U0 = 38.4, U1 = 66, V0 = 15.4, V1 = 39.6, lane = (a, b, w = .3) => K.lane(M.salmon, G([a, b]), w, .145);
    for (const s of [1, -1]) for (let k = -80; k < 160; k += 4.9) { const c = []; for (const [u, v] of [[U0, s * (U0 - k)], [U1, s * (U1 - k)]]) c.push([u, v]); let [a, b] = c.map(([u, v]) => [u, s > 0 ? v : v + 55]); const cl = (p, q) => { let [u, v] = p; const m = (q[1] - p[1]) / (q[0] - p[0]); if (v < V0) { u += (V0 - v) / m; v = V0; } if (v > V1) { u += (V1 - v) / m; v = V1; } return [u, v]; }; if (Math.max(a[1], b[1]) <= V0 + .5 || Math.min(a[1], b[1]) >= V1 - .5) continue; const A = cl(a, b), B = cl(b, a); if (len(A, B) > .6) lane(A, B); }
    for (const [a, b] of [[[37.6, 14.8], [66.8, 14.8]], [[66.8, 40.2], [37.6, 40.2]], [[37.6, 40.2], [37.6, 14.8]], [[66.8, 14.8], [66.8, 40.2]], [[25.6, 21], [25.6, 51.5]], [[33.2, 21], [33.2, 51.5]], [[71, 21], [71, 51.5]], [[78, 21], [78, 51.5]], [[13, -12], [13, 4]], [[18, -12], [18, 4]], [[24, -12], [24, 4]]]) K.lane(M.salmon, G([a, b]), .38, .17);
  }

  // ---------- buildings: walls, parapets, roofs ----------
  const body = (ring, roof, top, brick = M.brick, m = M.roofs[0]) => {
    K.sides(brick, G(ring), 0, top, 1.75); const r = K.ccw(G(ring)), inn = beside(r, .3, true);
    K.flat(m, inn, roof, K.tile(9)); inn.forEach((a, i) => { const b = inn[(i + 1) % inn.length], c = r[i], d = r[(i + 1) % r.length]; K.quad(M.brick2, [...b, roof], [...a, roof], [...a, top], [...b, top]); K.quad(M.coping, [...c, top], [...d, top], [...b, top], [...a, top]); });
  };
  Object.entries(BLOCKS).forEach(([k, [r, h, t]], i) => body(r, h, t, k.startsWith("low") || k === "atm" ? M.brick2 : M.brick, k.startsWith("low") || k === "bank2" ? M.seam : k.startsWith("wells") ? M.roofs[2] : M.roofs[i % 2]));
  // the units' own roofing, as the 2025 aerial shows it
  const patch = (m, u0, v0, u1, v1, y = ROOF) => flat(m, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], y + .025, 7);
  for (const [m, ...r] of [["w", -65.3, 13.2, -57.8, 37.6], ["w", -15.9, 25.3, -7.2, 37.4], ["w", -64, -13.3, -58.4, -9], ["w", 58.2, .4, 66, 2.4], ["w", 73, -4, 77.2, 2.4], ["w", 95.9, -14.9, 103, 2.4], ["w", 103.6, -14.9, 111.4, 2.4], [1, 80.2, -14.9, 88.2, 2.4], [2, 111.6, -14.9, 126, 2.4], [2, 66.2, -14.9, 72.8, 2.4], [2, -125.9, 13.2, -118.6, 37.6], [1, 6, 13.2, 15.4, 33.2], [1, 116, 24, 134, 37.6], [2, -118.2, 13.2, -87.5, 24], [1, -105, -4, -88, 2.4], [1, -57.2, 20.6, -50, 37.6], [2, -37, 13.2, -22, 24]]) patch(m === "w" ? M.white : M.roofs[m], ...r);

  // ---------- fronts ----------
  const windowAt = (kind, x, z, s = 1) => { const f = kind === "round" ? [ngon(x, z, .62 * s, 16), ngon(x, z, .5 * s, 16)] : kind === "diamond" ? [ngon(x, z, .85 * s, 4), ngon(x, z, .68 * s, 4)] : [[[x - .7, z - .75], [x + .7, z - .75], [x + .7, z + .75], [x - .7, z + .75]], [[x - .6, z - .65], [x + .6, z - .65], [x + .6, z + .65], [x - .6, z + .65]]]; shape(kind === "square" ? M.frame : M.brick2, f[0], .05); shape(M.glass, f[1], .075); if (kind !== "round") pane(M.frame, x - .025, z - .6 * s, x + .025, z + .6 * s, .095); };
  const cornice = (L, top) => { K.box(M.brick2, 0, -.07, top - 1.25, L, .02, top - 1.1, 0); K.box(M.brick2, 0, -.12, top - 1.1, L, .02, top - .95, 0); K.box(M.brick2, 0, -.05, 3.98, L, .02, 4.12, 0); K.box(M.coping, -.04, -.08, top - .02, L + .04, .02, top + .06, 0); };
  const shopfront = (x0, x1, z1, kind) => {                                               // panes between x0 and x1, under z1
    pane(kind === "shut" ? M.shutter : M.frame, x0, .15, x1, z1, .06); if (kind === "shut") { for (let z = .5; z < z1 - .2; z += .42) pane(M.fascia, x0 + .06, z, x1 - .06, z + .05, .08); return; }
    const n = Math.max(2, Math.round((x1 - x0) / 1.25)), w = (x1 - x0) / n, d = Math.floor(rnd() * n), g = rnd() < .55 ? M.lit : M.glass;
    for (let i = 0; i < n; i++) { const a = x0 + i * w + .05, b = a + w - .1; pane(g, a, i === d ? .3 : .75, b, z1 - .62, .085); pane(M.glass, a, z1 - .54, b, z1 - .08, .085); if (i === d) K.box(M.coping, b - .16, -.16, 1.1, b - .12, -.08, 1.5, 0); }
  };
  // a street front in shops about 7.6 m wide: pilasters, clay-tile canopies, windows above, blank sign panels
  const front = (a, b, { canopy = true, top = TOP, every, high = false, sign = .5 } = {}) => on(a, b, (L) => {
    const n = Math.max(1, Math.round(L / 7.6)), w = L / n; cornice(L, top);
    for (let i = 0; i <= n; i++) { const x = Math.min(L - .25, Math.max(.25, i * w)); K.box(M.brick, x - .25, -.16, 0, x + .25, .02, top - 1.25, 1.75); if (i && i < n && i % 2) K.tube(M.teal, [x, -.21, .2], [x, -.21, top - 1.3], .06, .06, 5); }
    for (let i = 0; i < n; i++) {
      const x0 = i * w + .3, x1 = (i + 1) * w - .3, kind = every || ["diamond", "diamond", "round", "square"][Math.floor(rnd() * 4)], sg = rnd() < sign;
      shopfront(x0 + .15, x1 - .15, 3.05, canopy && rnd() < .25 ? "shut" : "");
      if (canopy) { const [y0, y1, d] = [3.86, 3.2, 1.25]; K.quad(M.tile, [x0, -d, y1], [x1, -d, y1], [x1, 0, y0], [x0, 0, y0], (q) => [q[0] / 1.9, q[1] / 1.6]); K.quad(M.under, [x0, -d, y1 - .16], [x0, 0, y1 - .16], [x1, 0, y1 - .16], [x1, -d, y1 - .16]); K.quad(M.fascia, [x0, -d, y1 - .16], [x1, -d, y1 - .16], [x1, -d, y1], [x0, -d, y1]); for (const x of [x0, x1]) { const t = [[x, -d, y1 - .16], [x, 0, y1 - .16], [x, 0, y0], [x, -d, y1]]; x === x0 ? K.quad(M.fascia, t[1], t[0], t[3], t[2]) : K.quad(M.fascia, ...t); } if (rnd() < .6) K.box(pick(M.signs), x0 + .5, -d - .09, y1 - .52, x1 - .5, -d - .02, y1 + .02, 0); }
      else K.box(M.fascia, x0, -.3, 3.1, x1, .02, 3.55, 0);
      const c = (x0 + x1) / 2, zw = high ? 6.1 : 5.15; for (const x of w > 5 ? [c - w * .23, c + w * .23] : [c]) windowAt(kind, x, zw, .92);
      if (sg) K.box(pick(M.signs), x0 + .5, -.2, 6.02, x1 - .5, -.06, 6.62, 0);
    }
  });
  front([-126.4, 38], [-49.5, 38]); front([-45.8, 38], [8, 38]); front([8, 33.6], [15.8, 33.6], { sign: 0 }); front([15.8, 29.6], [23.2, 29.6], { sign: 0 });
  front([80.3, 29.2], [88.1, 29.2], { sign: 0 }); front([88.1, 33.4], [96, 33.4], { sign: 0 }); front([96, 38], [134.4, 38]); front([134.4, 38], [148.8, 37.9], { canopy: false, top: 8.7, every: "square", high: true, sign: 0 }); front([148.8, 37.9], [166.4, 10.1], { canopy: false, top: 8.7, every: "square", high: true, sign: .3 }); front([166.4, 10.1], WS_E[0], { canopy: false, top: 8.7, every: "square", high: true, sign: 0 });
  front([126.4, -15.3], [57.7, -15.3]); front([-7.2, -15.4], [-45.8, -15.4]); front([-49.5, -15.4], [-126.4, -15.4]); front([129.1, -20], [126.4, -15.3], { canopy: false, top: 8.7, every: "square", high: true, sign: 0 }); front([144.8, -10.2], [129.1, -20], { canopy: false, top: 8.7, every: "square", high: true, sign: 0 });
  front([47.1, -15.3], [31, -15.3], { canopy: false, every: "square", sign: 0 });
  // ends, returns and the walls of the passages: round windows upstairs, a few shop windows below
  const end = (a, b, { kind = "round", shops = true } = {}) => on(a, b, (L) => { cornice(L, TOP); const n = Math.max(1, Math.round(L / 6)), w = L / n; for (let i = 0; i < n; i++) { const c = (i + .5) * w; if (w > 3.2) for (const s of [-1, 1]) windowAt(kind, c + s * Math.min(1.1, w * .2), 5.4, .9); if (shops) shopfront(c - w * .36, c + w * .36, 2.9, ""); } });
  end([-126.4, -15.4], [-126.4, wn]); end([-126.4, ws], [-126.4, 38]); end([8, wn], [8, -5]); end([23.2, 29.6], [23.2, 20]); end([47.1, wn], [47.1, -15.3]); end([57.7, -15.3], [57.7, wn]); end([80.3, 20.4], [80.3, 29.2]); end([39.1, -1.7], [39.1, wn], { shops: false });
  end([-49.5, 38], [-49.5, 20.2], { kind: "diamond" }); end([-45.8, 20.2], [-45.8, 38], { kind: "diamond" }); end([-49.5, wn], [-49.5, -15.4], { kind: "diamond" }); end([-45.8, -15.4], [-45.8, wn], { kind: "diamond" });
  on([8, -12.7], [.5, -12.7], (L) => shopfront(.5, L - .5, 2.9, "")); on([.5, -13.4], [-7.2, -13.4], (L) => shopfront(.5, L - .5, 2.9, "")); on([27.3, -5.4], [35.4, -5.4], (L) => shopfront(.5, L - .5, 2.9, "")); on([8, -5], [8, -12.7], (L) => shopfront(.5, L - .5, 2.9, ""));
  for (const [u0, u1, v] of [[27.3, 39, -16.7]]) { box(M.fascia, u0, v, 3.3, u1, v + 1.4, 3.6); }
  // moon gates at the mouths of the two brick passages (one photo; which passage it shows isn't certain)
  for (const [v, deg] of [[36.6, 0], [-14, 0]]) at(-47.65, v, deg, 0, () => {
    const pts = [[-1.86, .1], [-1.86, 4.3], [1.86, 4.3], [1.86, .1]], hole = Array.from({ length: 27 }, (_, i) => { const a = (-62 + i / 26 * 304) * Math.PI / 180; return [1.38 * Math.cos(a), 1.5 + 1.38 * Math.sin(a)]; });
    K.panel(M.brick2, pts, -.2, .2, (q) => [q[0] / 1.75, q[2] / 1.75], [hole]); K.at(...P([-47.65, v]), DEG + 180, 0, () => K.panel(M.brick2, pts, -.2, -.19, (q) => [q[0] / 1.75, q[2] / 1.75], [hole]));
    K.box(M.fascia, -1.86, -.26, 4.3, 1.86, .26, 5.5, 0); for (let i = -2; i < 3; i++) for (const y of [-.28, .28]) K.quad(M.coping, ...(y < 0 ? [[i * .66 - .16, y, 4.55], [i * .66 + .16, y, 4.55], [i * .66 + .16, y, 4.87], [i * .66 - .16, y, 4.87]] : [[i * .66 + .16, y, 4.55], [i * .66 - .16, y, 4.55], [i * .66 - .16, y, 4.87], [i * .66 + .16, y, 4.87]]));
    K.box(M.teal, -1.86, -.34, 5.5, 1.86, .34, 5.62, 0); K.box(M.teal, -1.86, -.06, 6.5, 1.86, .06, 6.62, 0); K.box(M.brick2, -.55, -.05, 5.62, .55, .05, 6.5, 0); for (const s of [-1, 1]) { K.box(M.bronze, s * 1.2 - .1, -.1, 5.62, s * 1.2 + .1, .1, 5.86, 0); K.ball(M.bronze, [s * 1.2, 0, 5.98], [.1, .12, .15], 6, 4); for (let i = 0; i < 6; i++) K.box(M.fascia, s * 1.72 - .02, .25 + i * .24, .15, s * 1.72 + .02, .29 + i * .24, 2.8, 0); K.box(M.fascia, s * 1.72 - .03, .22, 2.7, s * 1.72 + .03, 1.55, 2.8, 0); }
  });

  // ---------- galleries ----------
  const rails = [], posts = [];
  const rail = (a, b, y) => { const L = len(a, b); if (L < .25) return; const n = Math.max(1, Math.round(L / 2)), p = P(a), q = P(b), t = turnOf(p, q); for (let i = 0; i < n; i++) rails.push([p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n, y, t, [L / n, 1, 1]]); };
  // a rail from a to b with gaps [centre distance along, half-width]
  const gapped = (a, b, y, gaps) => { const L = len(a, b), l = (d) => [a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L]; let from = 0; for (const [c, h] of gaps.map((g) => { const t = ((g[0] - a[0]) * (b[0] - a[0]) + (g[1] - a[1]) * (b[1] - a[1])) / L, off = Math.abs((g[0] - a[0]) * (b[1] - a[1]) - (g[1] - a[1]) * (b[0] - a[0])) / L; return off < 1 && t > -g[2] && t < L + g[2] ? [t, g[2]] : null; }).filter(Boolean).sort((x, y) => x[0] - y[0])) { rail(l(from), l(Math.max(from, c - h)), y); from = c + h; } if (from < L) rail(l(from), b, y); };
  const gallery = (path, gaps = [], caps = [true, true]) => {
    const O = G(path), W = beside(O, GAL + .02), E = beside(O, -.12), F = beside(O, .16), n = O.length - 1;
    for (let i = 0; i < n; i++) {
      const [a, b, c, d] = [O[i], O[i + 1], W[i + 1], W[i]], t = turnOf(a, b), uv = (q) => [(q[0] * Math.cos(t) + q[1] * Math.sin(t)) / 1.6, 0];
      K.quad(M.concrete, [...a, DECK], [...b, DECK], [...c, DECK], [...d, DECK]); K.quad(M.under, [...a, 3.3], [...d, 3.3], [...c, 3.3], [...b, 3.3]);                      // deck
      K.quad(M.fascia, [...a, 3.25], [...b, 3.25], [...b, 3.96], [...a, 3.96]); K.quad(M.teal, [...E[i], 3.6], [...E[i + 1], 3.6], [...E[i + 1], 3.96], [...E[i], 3.96]); K.quad(M.teal, [...a, 3.6], [...b, 3.6].map((q) => q), [...E[i + 1], 3.6], [...E[i], 3.6]); K.quad(M.teal, [...E[i], 3.96], [...E[i + 1], 3.96], [...F[i + 1], 3.96], [...F[i], 3.96]);
      const R = beside(O, .25), rise = [[W, 7.72], [R, 7.14], [beside(O, -.12), 6.98], [beside(O, -.25), 6.68]];                                                                // seamed roof with its rolled edge
      for (let k = 0; k < 3; k++) K.quad(M.seam, [...rise[k + 1][0][i], rise[k + 1][1]], [...rise[k + 1][0][i + 1], rise[k + 1][1]], [...rise[k][0][i + 1], rise[k][1]], [...rise[k][0][i], rise[k][1]], uv);
      const e = rise[3][0]; K.quad(M.under, [...e[i], 6.66], [...W[i], 6.9], [...W[i + 1], 6.9], [...e[i + 1], 6.66]); K.quad(M.fascia, [...W[i + 1], 6.9], [...W[i], 6.9], [...W[i], 7.72], [...W[i + 1], 7.72]);
      if (i === 0 && caps[0]) K.quad(M.fascia, [...e[0], 6.66], [...R[0], 7.13], [...W[0], 7.72], [...W[0], 6.9]); if (i === n - 1 && caps[1]) K.quad(M.fascia, [...e[n], 6.66], [...W[n], 6.9], [...W[n], 7.72], [...R[n], 7.13]);
      const at0 = Q(F[i]), at1 = Q(F[i + 1]); gapped(at0, at1, DECK, gaps);
      const L = len(a, b), m = Math.max(1, Math.round(L / 3.85)); for (let k = i ? 1 : 0; k <= m; k++) { const f = k / m, x = F[i].map((q, j) => q + (F[i + 1][j] - q) * f); posts.push([x[0], x[1], 0, t]); }
    }
    for (const [i, on0] of [[0, caps[0]], [n, caps[1]]]) if (on0) rail(...(i ? [Q(F[n]), Q(W[n])] : [Q(W[0]), Q(F[0])]), DECK);
  };
  const BR = [-56.2, -38.8, 6, 78.8, 128.2];                                              // the footbridges' centers, from the aerial
  const gapN = BR.map((u) => [u, VN, .75]), gapS = BR.map((u) => [u, VS, .75]);
  const STAIR_N = [[-104, 1], [-26, -1], [112, -1]], STAIR_S = [[-114, 1], [-68, -1], [-12, 1], [100, -1]];                  // where the flights reach the deck; direction they climb
  gallery(GN_W, [...gapN, ...STAIR_N.map(([u]) => [u, VN, .6]), [-124.3, VN, 1.7]], [false, true]); gallery(GN_BANK); gallery(GN_E, [...gapN, ...STAIR_N.map(([u]) => [u, VN, .6])]);
  gallery(GS_W, [...gapS, ...STAIR_S.map(([u]) => [u, VS, .6]), [23.6, VS, 1], [-47.7, 17.8, 1.9], [-124.3, VS, 1.7]], [true, false]); gallery(GS_E, [...gapS, ...STAIR_S.map(([u]) => [u, VS, .6])]);
  // shop walls under and behind the galleries: brick piers, dark frames, panes; doors and windows upstairs, hanging blank signs
  const shops = (a, b, floors = [0, DECK]) => on(a, b, (L) => { const n = Math.max(1, Math.round(L / 3.8)), w = L / n; for (let i = 0; i < n; i++) for (const y of floors) { const up = y > 0, x0 = i * w + (up ? .55 : .3), x1 = (i + 1) * w - (up ? .55 : .3); K.lifted(y ? y - .1 : .02, () => { shopfront(x0, x1, up ? 2.75 : 3.0, ""); if (up) pane(M.brick2, x0, 2.8, x1, 2.98, .05); }); } });
  shops([-122, wn], [-49.5, wn]); shops([-45.8, wn], [8, wn]); shops([39.1, wn], [47.1, wn]); shops([57.7, wn], [126.4, wn]); shops([129.6, wn], WN_E[1]); shops(WN_E[1], WN_E[2]);
  shops([23.2, ws], [-37.8, ws]); shops([-37.8, ws], [-37.8, 20.2]); shops([-37.8, 20.2], [-45.8, 20.2]); shops([-49.5, 20.2], [-57.5, 20.2]); shops([-57.5, 20.2], [-57.5, ws]); shops([-57.5, ws], [-122, ws]); shops([134.4, ws], [80.3, ws]); shops(WS_E[1], [134.4, ws]); shops(WS_E[0], WS_E[1]);
  const board = (a, b) => on(a, b, (L) => { for (let x = 1; x < L - 4; x += 4.2 + rnd() * 6) { const m = pick(M.signs), w = 2.2 + rnd() * 1.6; if (rnd() < .6) K.box(m, x, -.22, 3.02, x + w, -.15, 3.58, 0); else { K.box(m, x, -.95, 2.75, x + .08, -.28, 4.9, 0); K.box(M.black, x + .02, -.95, 4.9, x + .06, -.1, 4.94, 0); } } });
  board([-118, VN], [-60, VN]); board([-36, VN], [3, VN]); board([82, VN], [124, VN]); board([20, VS], [-36, VS]); board([-60, VS], [-118, VS]); board([124, VS], [84, VS]);
  // footbridges, with thin arched roofs on slim posts; the one at u 6 is open
  for (const u of BR) {
    const a = VN + .1, b = VS - .1, h = .8; box(M.fascia, u - h, a, 3.45, u + h, b, 3.95); rail([u - h + .06, b], [u - h + .06, a], DECK); rail([u + h - .06, a], [u + h - .06, b], DECK);
    if (u === 6) continue; const N = 6, y = (t) => 7.42 + .3 * Math.sin(t * Math.PI); for (let i = 0; i < N; i++) { const p = [i / N, (i + 1) / N].map((t) => [a - .5 + (b - a + 1) * t, y(t)]); const c = (du, k, dy) => P([u + du, p[k][0], p[k][1] + dy]); K.quad(M.unit2, c(-.95, 1, 0), c(.95, 1, 0), c(.95, 0, 0), c(-.95, 0, 0)); K.quad(M.under, c(-.95, 0, -.12), c(.95, 0, -.12), c(.95, 1, -.12), c(-.95, 1, -.12)); K.quad(M.teal, c(-.95, 0, -.12), c(-.95, 1, -.12), c(-.95, 1, 0), c(-.95, 0, 0)); K.quad(M.teal, c(.95, 1, -.12), c(.95, 0, -.12), c(.95, 0, 0), c(.95, 1, 0)); }
    for (const du of [-.75, .75]) for (const v of [a + .1, b - .1]) K.tube(M.teal, P([u + du, v, DECK]), P([u + du, v, 7.4]), .05, .05, 4);
  }
  // a straight open flight of 22 steps climbing in +x from (0, 0) to the deck, 1 m wide toward +y
  const flight = (rise = DECK, w = 1.05) => { const n = Math.round(rise / .178), g = .28; for (let i = 1; i < n; i++) K.box(M.concrete, i * g - g, 0, i * rise / n - .05, i * g + .02, w, i * rise / n, 0); const L = n * g; for (const y of [0, w]) { const s = (z0, z1, m, o) => { for (const f of [0, 1]) { const q = [[0, y + o, z0 - .1], [L, y + o, rise + z0 - .1], [L, y + o, rise + z1], [0, y + o, z1]]; f ? K.quad(m, q[1], q[0], q[3], q[2]) : K.quad(m, ...q); } K.quad(m, [0, y - .025, z1], [L, y - .025, rise + z1], [L, y + .025, rise + z1], [0, y + .025, z1]); }; s(-.12, .1, M.teal, 0); s(.98, 1.05, M.red, 0); s(.55, .59, M.red, 0); for (let i = 0; i <= 5; i++) K.box(M.red, L * i / 5 - .025, y - .025, rise * i / 5, L * i / 5 + .025, y + .025, rise * i / 5 + 1, 0); } };
  const L0 = 22 * .28;
  // they stand just outside the gallery's posts, under a widened strip of its roof
  for (const [list, v, out] of [[STAIR_N, VN, 1], [STAIR_S, VS, -1]]) for (const [u, dir] of list) {
    const v0 = v + out * .16, v1 = v + out * 1.16; const [lo, hi] = dir > 0 ? [u - L0 - .6, u + .6] : [u - .6, u + L0 + .6];
    at(u - dir * (L0 + .55), (dir > 0) === (out > 0) ? v1 : v0, dir > 0 ? 0 : 180, 0, () => { if ((dir > 0) !== (out > 0)) flight(); else flight(); });
    box(M.fascia, u - .6, Math.min(v0 - out * .1, v1 + out * .04), 3.5, u + .6, Math.max(v0 - out * .1, v1 + out * .04), 3.93); rail(...(out > 0 ? [[u - .55, v1 - .05], [u + .55, v1 - .05]] : [[u + .55, v1 + .05], [u - .55, v1 + .05]]), DECK); rail([u + dir * .56, v0], [u + dir * .56, v1], DECK);
    for (const w of [u + dir * .5]) posts.push([...P([w, v1]), 0, DEG * Math.PI / 180]);
    const ov = v + out * .24, e = v + out * 1.4, r = [[lo - .9, ov], [lo, e], [hi, e], [hi + .9, ov]]; const y = (p) => p[1] === ov ? 6.72 : 6.5, m = r.map((p) => P([...p, y(p)])), ord = out > 0 ? m : [...m].reverse(); K.quad(M.seam, ...ord, (q) => [(q[0] * C + q[1] * S) / 1.6, 0]); K.quad(M.under, ...[...ord].reverse().map(([x, n, z]) => [x, n, z - .1])); const f = r.map((p) => P([...p, y(p) - .1])); for (let i = 0; i < 3; i++) out > 0 ? K.quad(M.fascia, f[i], f[i + 1], m[i + 1], m[i]) : K.quad(M.fascia, f[i + 1], f[i], m[i], m[i + 1]);
  }
  // one-story links with a terrace, joined to the pavilions
  for (const [i, [u0, u1, v0, v1]] of LINKS.entries()) { box(M.brick2, u0 + .02, v0, 0, u1 - .02, v1, 3.55, 1.75); box(M.fascia, u0, v0 - .06, 3.55, u1 + .06, v1 + .06, DECK); flat(M.white, [[u0 + .1, v0 + .05], [u1 - .1, v0 + .05], [u1 - .1, v1 - .05], [u0 + .1, v1 - .05]], DECK + .025, 5); const s = i ? u0 : u1, d = i ? -1 : 1; rail([s, v1], [s, 12.7].map((q) => q), DECK); rail([u0, v1], [u1, v1], DECK); rail([u0, v0], [u1, v0], DECK); on(i ? [u0, v0 + .3] : [u1, v1 - .3], i ? [u0, v1 - .3] : [u1, v0 + .3], (L) => shopfront(.4, L - .4, 3, "")); on([u0 + .1, v1], [u1 - .1, v1], (L) => shopfront(.3, L - .3, 3, ""));
    const p = PAVILIONS[i][0] - d * 1.9, [a, b] = [Math.min(s, p), Math.max(s, p)]; box(M.fascia, a, 11.1, 3.5, b, 12.7, DECK - .01); rail([a, 11.15], [b, 11.15], DECK); rail([b, 12.65], [a, 12.65], DECK); }
  K.repeat("posts", posts, () => { K.box(M.teal, -.1, -.1, .3, .1, .1, 6.85, 0, false); K.box(M.concrete, -.18, -.18, .1, .18, .18, .34, 0, false); });

  // ---------- canvas roofs ----------
  // a flared roof of `n` sides: canvas gores sagging from r1 at y1 down to r0 at y0, with steel ribs that turn up past the eaves
  const flared = (u, v, n, r0, y0, r1, y1, tip = .55, rot = Math.PI / n, valance = .3, sag = .55) => at(u, v, 0, 0, () => {
    const N = 6, prof = Array.from({ length: N + 1 }, (_, i) => { const t = i / N; return [r0 + (r1 - r0) * t, y0 + (y1 - y0) * Math.pow(t, 1 + sag * 1.6)]; }), pt = (a, r, y) => [Math.cos(a) * r, Math.sin(a) * r, y];
    for (let k = 0; k < n; k++) { const a = rot + k / n * 6.28318, b = a + 6.28318 / n; for (let i = 0; i < N; i++) K.quad(M.canvas, pt(a, ...prof[i]), pt(b, ...prof[i]), pt(b, ...prof[i + 1]), pt(a, ...prof[i + 1])); K.quad(M.canvas, pt(a, r0, y0 - valance), pt(b, r0, y0 - valance), pt(b, r0, y0), pt(a, r0, y0));
      for (let i = 0; i < N; i++) K.tube(M.teal, pt(a, prof[i][0], prof[i][1] + .04), pt(a, prof[i + 1][0], prof[i + 1][1] + .04), .06, .06, 5); K.tube(M.teal, pt(a, r0, y0 + .04), pt(a, r0 + tip * .6, y0 + .1), .06, .055, 5); K.tube(M.teal, pt(a, r0 + tip * .6, y0 + .1), pt(a, r0 + tip, y0 + .38), .055, .045, 5); }
  });
  const R8 = (r, k) => { const a = Math.PI / 8 + k * Math.PI / 4; return [Math.cos(a) * r, -Math.sin(a) * r]; };
  for (const [u, v, d] of PAVILIONS) {
    const R = 2.15, oct = (r) => Array.from({ length: 8 }, (_, k) => { const [a, b] = R8(r, k); return [u + a, v + b]; });
    K.prism(M.concrete, G(oct(2.75)), .1, .36); for (let k = 0; k < 8; k++) { const [a, b] = R8(R, k); K.tube(M.teal, P([u + a, v + b, .36]), P([u + a, v + b, 10.1]), .1, .1, 8); }
    for (const y of [DECK, 7.3]) { K.prism(M.fascia, G(oct(R - .05)), y - .22, y - .01, 0, true); flat(M.concrete, oct(R - .15), y + .015); for (let k = 0; k < 8; k++) { const [a, b] = R8(R, k), [c, e] = R8(R, k + 1), out = Math.abs((b + e) / 2) < .5 && Math.sign(a) === -d; if (y > 5 || !out) rail([u + a, v + b], [u + c, v + e], y); } }
    for (const y of [9.75, 10.05]) for (let k = 0; k < 8; k++) K.tube(M.teal, P([u + R8(R, k)[0], v + R8(R, k)[1], y]), P([u + R8(R, k + 1)[0], v + R8(R, k + 1)[1], y]), .05, .05, 4);
    flared(u, v, 8, 2.75, 3.5, 2.12, 3.86, .4, Math.PI / 8, .12, .1); flared(u, v, 8, 2.75, 6.85, 2.12, 7.24, .4, Math.PI / 8, .12, .1); flared(u, v, 8, 2.72, 10.1, .1, 12.6, .5); K.ball(M.teal, [...P([u, v]), 12.68], [.13, .13, .2], 8, 6);
    at(u - 1.7, v + .5, 0, .36, () => K.at(...P([u - 1.65, v + .5]), DEG, .3, () => { const n = 14, g = .235; for (let i = 1; i < n; i++) K.box(M.concrete, i * g - g, -.45, i * 3.55 / n - .05, i * g + .02, .45, i * 3.55 / n, 0); for (const y of [-.45, .45]) for (const [z, m, r] of [[0, M.teal, .07], [.95, M.red, .035], [.5, M.red, .025]]) K.tube(m, [0, y, z], [n * g, y, 3.55 + z], r, r, 4); }));
  }
  // the West Gate: two square towers with canvas roofs, a frame with its plaque between them; and the single canvas roof at the east end
  const tower = (u, v, h, eave, apex, deck) => { for (const a of [-1, 1]) for (const b of [-1, 1]) K.tube(M.teal, P([u + a * h, v + b * h, .1]), P([u + a * h, v + b * h, eave]), .11, .11, 6); for (const y of deck ? [6.1, 7.5, eave] : [eave]) for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) K.tube(M.teal, P([u + a[0] * h, v + a[1] * h, y]), P([u + b[0] * h, v + b[1] * h, y]), .07, .07, 5); flared(u, v, 4, h * 1.414 + .25, eave, .1, apex, .75, Math.PI / 4, .1); };
  for (const [v, s] of [[4.6, 1], [11.2, -1]]) { const u = -124.6, h = 1.65; tower(u, v, h, 8.05, 9.75, true); box(M.fascia, u - h - .1, v - h, 3.3, u + h + .1, v + h, DECK + .03); for (const [a, b] of [[[-h, h], [-h, -h]], [[h, -h], [h, h]], [[-h, s * h], [h, s * h]]]) { const q = [P([u + a[0], v + a[1], 6.18]), P([u + b[0], v + b[1], 6.18]), P([u + b[0], v + b[1], 7.42]), P([u + a[0], v + a[1], 7.42])]; K.quad(M.canvas, ...q); } rail([u - h, v + h], [u - h, v - h], DECK + .03); if (s) rail([u - h, v + s * h], [u + h, v + s * h], DECK + .03); }
  on([-126.2, 6.25], [-126.2, 9.55], (L) => { K.box(M.teal, 0, -.1, 3.4, L, .1, 3.7, 0); K.box(M.teal, 0, -.1, 5.6, L, .1, 5.8, 0); for (const x of [.55, L - .55]) K.box(M.teal, x - .06, -.08, .1, x + .06, .08, 5.6, 0); K.box(M.slab, .75, -.1, 4.1, L - .75, .06, 5.3, 0); pane(M.text, .8, 4.2, L - .8, 5.2, .13, (q) => [(q[0] - .8) / (L - 1.6) * .5, .5 + (q[2] - 4.2) * .5]); K.box(M.teal, -.4, -.35, 6.5, L + .4, 1.6, 6.66, 0); });
  on([-126.35, 12.7], [-126.35, 2.9], (L) => { for (let x = .15; x < L; x += .22) if (Math.abs(x - L / 2) > .85) K.box(M.fascia, x - .018, -.018, .15, x + .018, .018, 2.95, 0, false); K.box(M.fascia, 0, -.04, 2.95, L, .04, 3.08, 0); K.box(M.fascia, 0, -.03, .3, L / 2 - .85, .03, .38, 0); K.box(M.fascia, L / 2 + .85, -.03, .3, L, .03, .38, 0); K.box(M.slab, L / 2 - .5, -.05, 3.12, L / 2 + .5, .05, 3.35, 0); });
  tower(128.3, 4.9, 1.55, 8.3, 9.8, false);
  // the entrance frame on China Place, over the planted way into the plaza
  on([57.2, -15], [47.6, -15], (L) => { for (const x of [.2, 2.6, L - 2.6, L - .2]) { K.box(M.teal, x - .13, -.13, .1, x + .13, .13, x > 1 && x < L - 1 ? 5.6 : 4.2, 0, false); K.box(M.concrete, x - .25, -.25, .1, x + .25, .25, .5, 0, false); } for (const [a, b, y] of [[-.3, 2.9, 4], [L - 2.9, L + .3, 4], [2.2, L - 2.2, 5.3], [2.2, L - 2.2, 4.3]]) K.box(M.teal, a, -.1, y, b, .1, y + .2, 0); K.box(M.red, 2.75, -.05, 4.55, L - 2.75, .05, 5.25, 0); for (const [a, b, y] of [[2, L - 2, 5.5], [-.5, 2.5, 4.2], [L - 2.5, L + .5, 4.2]]) for (const s of [-1, 1]) { const q = [[a, s * .75, y], [b, s * .75, y], [b - .3, 0, y + .5], [a + .3, 0, y + .5]]; K.quad(M.canvas, ...(s < 0 ? q : [q[1], q[0], q[3], q[2]])); } });

  // ---------- the elevator pagoda ----------
  {
    const [u, v] = PAGODA, h = 1.95, sq = (r) => [[u - r, v - r], [u + r, v - r], [u + r, v + r], [u - r, v + r]], oct = (r) => Array.from({ length: 8 }, (_, k) => { const [a, b] = R8(r, k); return [u + a, v + b]; });
    const loft = (m, A, B, y0, y1) => { const a = G(A), b = G(B); a.forEach((_, i) => { const j = (i + 1) % a.length; let q = [[...a[j], y0], [...a[i], y0], [...b[i], y1], [...b[j], y1]]; K.quad(m, ...q, (p) => { const t = turnOf(a[i], a[j]); return [(p[0] * Math.cos(t) + p[1] * Math.sin(t)) / 1.75, p[2] / 1.75]; }); }); };
    const ccw = (r) => r.map((_, i) => r[i]); K.prism(M.brick2, G(sq(h + .1)), 0, .5, 1.75); K.sides(M.brick2, G(sq(h)), .5, 4.4, 1.75); K.sides(M.shaft, G(sq(h - .04)), 4.4, 9.4, 1.75); for (const y of [4.35, 6.6, 8.4]) K.prism(M.brick2, G(sq(h + .02)), y, y + .12, 0, true);
    flat(M.shaft, sq(h - .04), 9.4, 2); const r = 1.72; K.sides(M.shaft, G(oct(r)), 9.4, 16.02, 1.75);
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const c = [u + a * (h + .12), v + b * (h + .12)], e = [u + a * (h + .12), v + b * .55], f = [u + a * .55, v + b * (h + .12)], t = [u + a * 1.15, v + b * 1.15]; for (const [p, q] of [[c, e], [f, c]]) { const w = [P([...p, 9.35]), P([...q, 9.35]), P([...t, 9.95])]; const o = a * b > 0 ? w : [w[1], w[0], w[2]]; K.tri(M.tilered, ...o); K.tri(M.tilered, o[1], o[0], o[2]); } }
    // four tile roofs: each an eight-sided skirt with turned-up corners, ribbed, red eaves below
    const TI = [[10.75, 2.62], [12.55, 2.5], [14.3, 2.36], [15.95, 2.22]]; TI.forEach(([y, R], t) => {
      const last = t === 3, r1 = last ? .12 : 1.66, y1 = last ? 17.55 : y + .72, N = 5, M8 = 6;
      for (let k = 0; k < 8; k++) for (let j = 0; j < M8; j++) { const p = (s, i) => { const [a, b] = R8(1, k), [c, e] = R8(1, k + 1), x = a + (c - a) * s, z = b + (e - b) * s, q = i / N, rr = R + (r1 - R) * q, lift = .28 * Math.pow(Math.abs(2 * s - 1), 3) * (1 - q) ** 2; return P([u + x * rr, v + z * rr, y + (y1 - y) * Math.pow(q, 1.35) + lift]); }; for (let i = 0; i < N; i++) K.quad(j % 2 ? M.tilered : M.tiledark, p(j / M8, i), p((j + 1) / M8, i), p((j + 1) / M8, i + 1), p(j / M8, i + 1)); const a = p(j / M8, 0), b = p((j + 1) / M8, 0), dn = (q, d) => [q[0], q[1], q[2] - d]; K.quad(M.eave, dn(a, .16), dn(b, .16), b, a); const c = P([u + R8(r, k)[0] + (R8(r, k + 1)[0] - R8(r, k)[0]) * j / M8, v + R8(r, k)[1] + (R8(r, k + 1)[1] - R8(r, k)[1]) * j / M8, y - .42]), d = P([u + R8(r, k)[0] + (R8(r, k + 1)[0] - R8(r, k)[0]) * (j + 1) / M8, v + R8(r, k)[1] + (R8(r, k + 1)[1] - R8(r, k)[1]) * (j + 1) / M8, y - .42]); K.quad(M.eave, c, d, dn(b, .16), dn(a, .16)); }
      for (let k = 0; k < 8; k++) { const [a, b] = R8(1, k); K.tube(M.eave, P([u + a * (R + .02), v + b * (R + .02), y + .32]), P([u + a * r1, v + b * r1, y1 + .05]), .07, .06, 5); K.ball(M.tilered, [...P([u + a * R, v + b * R]), y + .38], [.1, .1, .1], 6, 4); }
      if (t < 3) K.prism(M.shaft, G(oct(1.84)), y + .74, y + .86, 0);
      for (let k = 0; k < 8; k += 2) { const a = R8(r, k), b = R8(r, k + 1); on([u + b[0], v + b[1]], [u + a[0], v + a[1]], () => 0); on([u + a[0], v + a[1]], [u + b[0], v + b[1]], (L) => { const z = y - 1.35 + (t ? .1 : 0), arch = [[-.2, z], [.2, z], ...Array.from({ length: 7 }, (_, i) => [.2 * Math.cos(i / 6 * Math.PI), z + .6 + .2 * Math.sin(i / 6 * Math.PI)])]; shape(M.under, arch.map(([x, q]) => [L / 2 + x * 1.35, z + (q - z) * 1.08 - .04]), .03); shape(M.glass, arch.map(([x, q]) => [L / 2 + x, q]), .055); }); }
    });
    K.tube(M.eave, [...P([u, v]), 17.4], [...P([u, v]), 17.75], .16, .12, 8); K.ball(M.fascia, [...P([u, v]), 17.98], [.32, .32, .32], 12, 8);
    for (const [s, y] of [[1, .12], [-1, .12], [1, DECK], [-1, DECK]]) on([u - s * .7, v + s * h], [u + s * .7, v + s * h], () => { pane(M.unit, .1, y, 1.3, y + 2.25, .14); pane(M.unit2, .68, y + .05, .72, y + 2.2, .16); });
    box(M.fascia, u - 1.9, v + h, 3.4, u + 1.9, 17.95, DECK - .02); 
  }

  // ---------- stage, mosaic, trellises ----------
  {
    const roundel = (x, z, r, out) => { shape(M.slab2, ngon(x, z, r, 20), out); shape(M.slab, ngon(x, z, r * .86, 20), out + .02); for (let i = 0; i < 3; i++) { const a = i * 2.1 + x * 3 + z, p = [x + Math.cos(a) * r * .38, z + Math.sin(a) * r * .38]; shape(M.slab2, ngon(p[0], p[1], r * .33, 8, a), out + .035); shape(M.slab, ngon(p[0] + r * .06, p[1] + r * .05, r * .17, 6), out + .05); } };
    const [a, b] = [45.6, 57.4]; box(M.stucco, a, 47.4, 0, b, 49.6, 3.05); box(M.stucco, a - .12, 49.6, 0, b + .12, 49.82, .92); box(M.concrete, a - .16, 49.6, .92, b + .16, 49.9, 1.02);
    on([a, 49.6], [b, 49.6], (L) => { K.box(M.fascia, .15, -.06, 1.02, L - .15, .02, 2.98, 0); for (let x = .15; x < L - .3; x += .31) for (const z of [1.03, 2.84]) pane(M.shutter, x + .02, z, x + .29, z + .12, .075); pane(M.mural, .38, 1.18, L - .38, 2.82, .08); for (const [x, w] of [[3.1, .75], [4.3, .6], [5.6, 1.1]]) pane(M.rust, x, .25, x + w, .8, .25); });
    // shingle roofs: a long one over the mosaic, a gable toward the stage
    const uvS = (q) => [(q[0] * C + q[1] * S) / 2.4, (q[0] * S - q[1] * C) / 2.2], slope = (m, A) => { const p = A.map(P), e = [0, 1, 2].map((i) => p[1][i] - p[0][i]), f = [0, 1, 2].map((i) => p[2][i] - p[0][i]); const up = e[0] * f[1] - e[1] * f[0]; const q = up < 0 ? [...p].reverse() : p; for (let i = 1; i + 1 < q.length; i++) { K.tri(m, q[0], q[i], q[i + 1], uvS); } for (let i = 1; i + 1 < q.length; i++) K.tri(M.stucco, ...[q[i + 1], q[i], q[0]].map(([x, n, y]) => [x, n, y - .12])); };
    slope(M.shingle, [[a - .6, 50.5, 2.98], [b + .6, 50.5, 2.98], [b - .9, 47.1, 4.35], [a + .9, 47.1, 4.35]]); slope(M.shingle, [[a - .6, 43.7, 2.98], [b + .6, 43.7, 2.98], [b - .9, 47.1, 4.35], [a + .9, 47.1, 4.35]]); slope(M.shingle, [[a - .6, 43.7, 2.98], [a - .6, 50.5, 2.98], [a + .9, 47.1, 4.35]]); slope(M.shingle, [[b + .6, 43.7, 2.98], [b + .6, 50.5, 2.98], [b - .9, 47.1, 4.35]]);
    on([a - .6, 50.5], [b + .6, 50.5], (L) => K.box(M.white, 0, -.03, 2.76, L, .02, 2.99, 0)); 
    const c = 51.5, g = 3.35; slope(M.shingle, [[c - g, 41.1, 3.3], [c, 41.1, 5.45], [c, 48.4, 5.45], [c - g, 48.4, 3.3]]); slope(M.shingle, [[c + g, 41.1, 3.3], [c, 41.1, 5.45], [c, 48.4, 5.45], [c + g, 48.4, 3.3]]);
    for (const [v, s] of [[41.35, -1], [48.2, 1]]) on([c - s * (g - .15), v], [c + s * (g - .15), v], (L) => { shape(M.white, [[0, 3.32], [L, 3.32], [L / 2, 5.36]], 0); for (let z = 3.5; z < 5.1; z += .2) { const w = (5.36 - z) / 2.04 * L / 2 - .08; pane(M.unit, L / 2 - w, z, L / 2 + w, z + .03, .03); } }); for (const s of [-1, 1]) for (const v of [41.08, 48.42]) K.tube(M.teal, P([c + s * g, v, 3.24]), P([c, v, 5.42]), .08, .08, 4);
    // platform, carved panels, back wall with its four characters
    box(M.slab, 47, 41.5, 0, 56, 47.4, 1, 0); on([56, 41.5], [47, 41.5], (L) => { for (let i = 0; i < 6; i++) if (i !== 3) roundel((i + .5) * L / 6, .55, .4, .03); }); on([54.6, 47.38], [48.4, 47.38], (L) => { K.box(M.under, 0, -.05, 1, L, .01, 3, 0); pane(M.text, .5, 1.7, L - .5, 2.8, .08, (q) => [(q[0] - .5) / (L - 1), (q[2] - 1.7) / 2.2]); });
    for (const u of [46.2, 56.8]) { box(M.slab, u - .8, 41.3, 0, u + .8, 41.9, 3.1); on([u + .8, 41.3], [u - .8, 41.3], () => { for (const z of [.6, 1.55, 2.5]) roundel(.8, z, .42, .03); K.box(M.teal, -.05, -.08, 0, .03, .02, 3.2, 0); K.box(M.teal, 1.57, -.08, 0, 1.65, .02, 3.2, 0); }); }
    rail([55.9, 41.6], [47.1, 41.6], 1); K.tube(M.teal, P([45.2, 40, 3.6]), P([57.8, 40, 3.6]), .06, .06, 5); K.tube(M.teal, P([45.2, 40, 4.15]), P([57.8, 40, 4.15]), .07, .07, 5); for (let i = 0; i <= 14; i++) { const u = 45.2 + i * .9; K.tube(M.teal, P([u, 40, 3.6]), P([u, 40, 4.15]), .03, .03, 4); if (i < 14) K.tube(M.teal, P([u, 40, i % 2 ? 4.15 : 3.6]), P([u + .9, 40, i % 2 ? 3.6 : 4.15]), .03, .03, 4); } for (const u of [45.2, 57.8]) { K.tube(M.teal, P([u, 40, .1]), P([u, 40, 4.15]), .08, .08, 6); K.tube(M.teal, P([u, 40, 3.9]), P([u, 43.8, 3.3]), .05, .05, 4); K.tube(M.teal, P([u, 43.8, .1]), P([u, 43.8, 3.3]), .06, .06, 5); }
    for (const [u0, u1] of [[37, 43.4], [61.2, 67.6]]) { const v = 49.4; for (const u of [u0 + .9, u1 - .9]) { box(M.slab, u - .3, v - .3, .1, u + .3, v + .3, 2.7); for (const s of [1, -1]) on([u - s * .3, v + s * .3], [u + s * .3, v + s * .3], () => { for (const z of [.6, 1.3, 2]) roundel(.3, z, .24, .02); }); for (const a of [-1, 1]) for (const b of [-1, 1]) K.tube(M.teal, P([u + a * .34, v + b * .34, .1]), P([u + a * .34, v + b * .34, 3]), .04, .04, 4); } for (const [d, y, o] of [[-.34, 3, 0], [.34, 3, 0], [-.34, 3.21, .5], [.34, 3.21, .5]]) box(M.teal, u0 - .2 + o, v + d - .06, y, u1 + .2 - o, v + d + .06, y + .14); for (let u = u0 + .1; u < u1; u += .75) box(M.teal, u, v - .8, 3.14, u + .07, v + .8, 3.22); K.quad(M.canvas, P([u0 + 1, v + 1.1, 2.72]), P([u1 - 1, v + 1.1, 2.72]), P([u1 - 1, v + .3, 3.1]), P([u0 + 1, v + .3, 3.1])); }
  }

  // ---------- the twelve bronzes: abstract stacked figures on granite blocks ----------
  K.repeat("pedestals", STATUES.map(([u, v]) => spot(u, v)), () => { K.box(M.concrete, -.6, -.6, .1, .6, .6, .26, 0, false); K.box(M.granite, -.52, -.52, .26, .52, .52, 1.58, 1.3, false); });
  STATUES.forEach(([u, v], i) => {
    const deg = i < 4 ? 180 : i < 8 ? -90 : 90, B = M.bronze;                            // local -y faces the way the plaque does: the middle of the plaza
    at(u, v, i < 4 ? 0 : i < 8 ? 90 : -90, 1.58, () => {
      const y0 = -.535; K.box(M.plaque, -.2, y0 - .02, -.95, .2, y0 + .03, -.4, 0); K.box(M.gold, -.05, y0 - .012, -.3, .05, y0 + .02, -.18, 0); K.box(B, -.36, -.36, 0, .36, .36, .07, 0, false);
      const k = i % 4, bar = (p, q, r = .075) => K.tube(B, p, q, r, r * .92, 6), lean = (i % 3 - 1) * .05;
      if (k === 0) { K.box(B, -.24, -.2, .07, .24, .2, .3, 0); K.box(B, -.12, -.16, .3, .14, .16, .62, 0); bar([-.22, 0, .3], [-.27, 0, .62]); bar([-.27, 0, .62], [.02, 0, .74]); bar([.02, 0, .74], [.1, 0, .92]); }
      if (k === 1) { bar([-.25, .1, .07], [-.2, .1, .42]); bar([.22, .1, .07], [.2, .1, .42]); bar([-.24, -.15, .07], [-.18, -.12, .4]); K.box(B, -.26, -.17, .38, .26, .17, .62, 0); bar([.2, 0, .6], [.1, -.05, .95], .09); }
      if (k === 2) { bar([-.28, 0, .1], [-.3, 0, .5]); bar([-.3, 0, .5], [-.05, 0, .62]); bar([-.05, 0, .62], [.05, 0, .35]); bar([.05, 0, .35], [.28, 0, .3]); bar([.28, 0, .3], [.26, 0, .72]); bar([.26, 0, .72], [.05, 0, .92]); K.box(B, -.15, -.13, .07, .2, .13, .26, 0); }
      if (k === 3) { K.ball(B, [0, 0, .3], [.26, .2, .25], 9, 6); K.ball(B, [.03 + lean, -.02, .64], [.18, .15, .2], 8, 6); bar([.2, .05, .3], [.32, .1, .66], .05); }
      const hx = [.12, .1, .05, .04][k] + lean, hz = [.98, 1, .96, .9][k]; K.ball(B, [hx, -.06, hz], [.12, .17, .11], 8, 6); bar([hx, -.16, hz - .02], [hx, -.31, hz - .06 + (i % 5 === 1 ? -.1 : 0)], .05);
      const ears = [.1, .22, .12, .34, .3, .06, .24, .28, .1, .16, .14, .13][i]; for (const s of [-1, 1]) { const b = [hx + s * .07, .02, hz + .07]; if ([1, 4, 7].includes(i)) { bar(b, [hx + s * .2, .05, hz + .18], .03); bar([hx + s * .2, .05, hz + .18], [hx + s * .16, -.02, hz + .07 + ears], .02); } else bar(b, [hx + s * .09, .04, hz + .07 + ears], .03); }
      bar([-.1, .2, .2], [-.18, .34, .42 + (i % 4) * .09], .035);
    });
  });
  // the red directory board
  at(52, 11.6, 0, 0, () => { for (const s of [-1, 1]) { K.box(M.concrete, s * .75 - .2, -.2, .1, s * .75 + .2, .2, .26, 0); K.box(M.red, s * .75 - .08, -.08, .26, s * .75 + .08, .08, 2.1, 0); } K.box(M.red, -1.05, -.14, 2.1, 1.05, .14, 2.28, 0); for (const s of [-1, 1]) K.box(M.red, s * .98 - .09, -.14, 2.28, s * .98 + .09, .14, 2.38, 0); K.box(M.teal, -.6, -.07, .6, .6, .07, 1.98, 0); for (const f of [-1, 1]) { const q = [[-.5, f * .085, .7], [.5, f * .085, .7], [.5, f * .085, 1.88], [-.5, f * .085, 1.88]]; K.quad(M.plaque, ...(f < 0 ? q : [q[1], q[0], q[3], q[2]])); } });
  // stone guardian lions by the Archer side
  for (const u of [26.3, 31.4]) at(u, 49.4, 0, 0, () => { const G2 = M.granite; K.box(G2, -.42, -.55, .1, .42, .55, .85, 1); K.ball(G2, [0, .2, 1.15], [.3, .32, .34], 9, 6); K.ball(G2, [0, -.08, 1.42], [.24, .25, .36], 9, 6); K.ball(G2, [0, -.18, 1.82], [.27, .27, .25], 10, 7); K.box(G2, -.13, -.5, 1.66, .13, -.3, 1.84, 0); for (const s of [-1, 1]) { K.tube(G2, [s * .17, -.32, .85], [s * .15, -.2, 1.45], .09, .1, 6); K.ball(G2, [s * .22, -.05, 2], [.07, .07, .09], 6, 4); } });

  // ---------- lamps, planters, bins, trees ----------
  K.repeat("tall-lamps", [[39, 15.6], [65.6, 15.6], [38.7, 42], [65.7, 42], [30, 55.2], [60.4, 55.2]].map(([u, v]) => spot(u, v)), () => { K.box(M.concrete, -.2, -.2, .1, .2, .2, .3, 0, false); K.tube(M.black, [0, 0, .3], [0, 0, 8.6], .1, .08, 6); K.box(M.black, -.32, -.32, 8.6, .32, .32, 8.78, 0); K.quad(M.lamp, [-.24, -.24, 8.585], [-.24, .24, 8.585], [.24, .24, 8.585], [.24, -.24, 8.585]); });
  const acorn = [[45.7, 12.8], [58, 12.8], [35.7, 23.5], [35.7, 35], [68.3, 23.5], [68.3, 35], [15.5, -5], [23, -5], [23, 2], [31.5, 2], [11, 7.6]]; for (let u = -114; u < 0; u += 15) acorn.push([u, 7.75]); for (let u = 88; u < 136; u += 15) acorn.push([u, 7.75]);
  K.repeat("acorn-lamps", acorn.map(([u, v]) => spot(u, v)), () => { K.lathe(M.black, [[.2, .1], [.16, .5], [.07, .7], [.055, 3.3], [.12, 3.4]], 8); K.lathe(M.lamp, [[.12, 3.4], [.2, 3.62], [.17, 3.86], [.08, 4]], 8); K.lathe(M.black, [[.1, 4], [.05, 4.08], [0, 4.2]], 6); });
  const trees = [[52.3, -9.6, 5.2], [52.2, -.4, 5.2], [30.6, 7.2, 6], [31.3, 19.8, 6], [31.6, 32.2, 6.6], [72.6, 16.6, 6], [73.2, 26, 6.4], [74.2, 32.6, 7], [95.5, 7.7, 8.6], [106, 7.8, 8], [111, 7.8, 7.6], [121, 7.7, 8.6], [-88, 7.75, 7], [-22, 7.75, 7]];
  for (const u of [-116, -106, -93, -84, -62, -54, -30, -17, 4, 20, 36, 43, 84, 91, 100, 115]) trees.push([u, -17.6, 7 + rnd() * 2]); for (const v of [-9, -3, 17, 24, 30]) trees.push([-128.4, v, 7 + rnd()]);
  for (const [u, v] of trees) { const r = u > 28 && u < 76 && v > -10 ? 1 : .6; flat(M.soil, [[u - r, v - r], [u + r, v - r], [u + r, v + r], [u - r, v + r]], .185); }
  K.trees(trees.map(([u, v, h]) => [...P([u, v]), h]), () => .15, 440);
  const planters = []; for (let u = -110; u < 0; u += 15) planters.push([u + 5, 7.75]); for (let u = 84; u < 134; u += 13) planters.push([u + 4, 7.75]); planters.push([42, 9.6], [61.5, 9.6], [33.4, 27], [71.2, 21.5], [20, 1.4], [27, 1.4]);
  K.repeat("planters", planters.map(([u, v]) => spot(u, v)), () => { K.box(M.planter, -.95, -.38, .1, .95, .38, .58, 0, false); K.box(KM.shrub, -.8, -.26, .5, .8, .26, .66, 0, false); for (const [x, y, s] of [[-.55, .02, .3], [0, -.04, .36], [.55, .04, .3]]) K.ball(KM.core, [x, y, .72], [s, .26, s * .8], 7, 5); for (const [x, y] of [[-.35, .1], [.2, .12], [.45, -.12], [-.6, -.1]]) K.ball(M.canvas, [x, y, .95], [.08, .08, .06], 5, 3); });
  const seats = [[38, 9.6], [66, 9.6], [33.4, 23], [33.4, 38], [71.2, 37]]; for (let u = -103; u < 0; u += 15) seats.push([u + 1, 7.75]); for (let u = 90; u < 134; u += 13) seats.push([u + 2, 7.75]);
  K.repeat("benches", seats.map(([u, v]) => spot(u, v)), () => { K.box(M.planter, -.8, -.3, .42, .8, .3, .55, 0); for (const x of [-.55, .55]) K.box(M.concrete, x - .12, -.25, .1, x + .12, .25, .42, 0, false); });
  K.repeat("bins", [[37, 11], [67, 11], [43, 39], [63, 39], [-118, 7.3], [-75, 7.3], [-33, 7.3], [2, 7.3], [84, 7.3], [118, 7.3], [21, -2]].map(([u, v]) => spot(u, v)), () => K.lathe(M.unit2, [[.24, .1], [.29, .95], [.31, 1], [.2, .98], [0, .9]], 10));
  // the kiosk by the plaza's north-west way in (OpenStreetMap 1539344592)
  box(M.stucco, 10.5, -13.2, 0, 13.5, -8.6, 2.6); box(M.fascia, 10.2, -13.5, 2.6, 13.8, -8.3, 2.95); on([10.5, -8.6], [13.5, -8.6], () => shopfront(.3, 2.7, 2.3, ""));

  // ---------- on the roofs, where the 2025 aerial shows them ----------
  const units = [[-95, -8.6], [-103, -7], [-86, -7.5], [-83, -3.5], [-79.5, -3], [-68.5, -6.5], [-76.5, 1.2], [-67, -3.5], [-60, -8.5], [-43.8, -8.4], [-37, -8.4], [-32.8, -6.5], [-31.2, -3], [-21, -7], [-14, -6], [-9, -7.5], [1, -3.6], [-119, 27.5], [-106, 22.3], [-106, 27.6], [-96.5, 27.8], [-91, 22], [-91, 27.6], [-98, 31], [-81.5, 19], [-68, 27.2], [-64, 24], [-58.6, 26], [-33.4, 26.8], [-25.8, 27], [-18.2, 27], [-10.4, 27.3], [-3, 27.5], [4.6, 21.8], [4.6, 27], [10.8, 22], [14.8, 22.4], [33, -10], [38, -10], [44.6, -5.5], [60, -12], [63.5, -10], [72.5, -4.5], [91.8, -7.5], [94.8, -4.5], [100, -7], [119.6, -3.6], [93, 21.6], [99.5, 26.4], [108, 26.3], [114.6, 26.5], [123.5, 26.5], [129.5, 26.2]];
  const high = [[133, -13], [131, -7], [138, -6.6], [137.6, 26], [154, 8.4], [158, 12]];
  K.repeat("roof-units", [...units.map(([u, v], i) => spot(u, v, ROOF + .02, 0, [.85 + (i * 37 % 10) / 22, .85 + (i * 53 % 10) / 20, .8 + (i * 17 % 10) / 20])), ...high.map(([u, v]) => spot(u, v, HIGH + .02, 0, [1.25, 1.3, 1.2]))], () => { K.box(M.unit2, -.75, -.85, 0, .75, .85, .12, 0, false); K.box(M.unit, -.7, -.8, .12, .7, .8, 1.05, 0, false); K.quad(M.unit2, [-.6, -.82, .3], [.6, -.82, .3], [.6, -.82, .85], [-.6, -.82, .85]); K.lathe(M.unit2, [[.42, 1.05], [.42, 1.14], [0, 1.14]], 10); K.lathe(M.unit, [[.16, 1.16], [0, 1.2]], 6); });
  const vents = Array.from({ length: 95 }, (_, i) => { const r = seeded(500 + i), b = [[-125, -14, -51, 1], [-44, -8, -8, 1], [-125, 14, -59, 36.5], [-44, 21, 7, 36.5], [59, -14, 125, 1], [82, 14, 133, 28]][i % 6]; return [b[0] + r() * (b[2] - b[0]), b[1] + r() * (b[3] - b[1]), i]; }).filter(([u, v]) => units.every((q) => Math.hypot(q[0] - u, q[1] - v) > 1.7) && !(u > -58 && u < -37 && v > 9));
  K.repeat("vents", vents.map(([u, v, i]) => spot(u, v, ROOF + .02, 0, [.8 + i % 3 * .25, .8 + i % 3 * .25, .7 + i % 4 * .3])), () => { K.tube(M.unit, [0, 0, 0], [0, 0, .6], .13, .13, 7); K.lathe(M.unit2, [[.24, .6], [.2, .76], [0, .82]], 8); });
  const duct = (m, u0, v0, u1, v1, w = .5, y = ROOF) => { const L = len([u0, v0], [u1, v1]); on([u0, v0], [u1, v1], () => { K.box(m, 0, -w / 2, y + .35, L, w / 2, y + .8, 0); for (let x = .4; x < L; x += 2.2) K.box(M.unit2, x - .05, -w / 2 - .02, y + .02, x + .05, w / 2 + .02, y + .35, 0, false); }); };
  for (const d of [[-86.6, 16, -86.6, 25, .7], [-84.6, 17, -84.6, 30, .7], [-93, 31.5, -88.5, 31.5, .8], [-118, 29.4, -114.6, 29.4, .8], [-84.7, -8, -84.7, 1.5, .35], [-79, 29.6, -70, 29.6, .4], [-14, 13.8, -14, 1.5, .1], [95, 14, 95, 20, .5], [83.6, 21, 83.6, 26, .5], [121, 23.6, 128, 23.6, .5], [121, 23.6, 121, 32, .5], [1, 22.5, 1, 27, .6], [59, -9.8, 65, -9.8, .5], [140, 27, 148, 27, .1]]) if (d[4] > .2) duct(M.unit, ...d);
  for (const [a, b] of [[[147.5, 16.6], [153, 8.4]], [[150, 18], [156, 9.2]], [[153.4, 18.6], [159.6, 9.4]], [[156.6, 19.4], [162.6, 11]]]) duct(M.unit, ...a, ...b, .7, HIGH);
  for (const [u, v, w, l] of [[-88, 2, .5, .6], [-88.2, -2.2, .55, 2.2], [-70.8, -2.4, .4, 2], [-34, -2, 2, .5], [-69, 22.6, .7, 1], [-34, 22.5, .6, 1], [-26, 22.6, .6, 1], [-11.6, 22.4, .7, 1.1], [-7, 24.5, .4, 2.8], [-114.2, 31.6, .35, 1.8], [99.3, 21.6, .8, 1], [107.8, 21.6, .7, 1], [114.6, 21.5, .7, 1]]) box(M.rust, u - w, v - l, ROOF + .02, u + w, v + l, ROOF + .35, 0, false);

  // the lattice rail, 1 long before scaling, pattern as in the 2025 photos
  K.repeat("lattice-rails", rails, () => { const bar = (x0, z0, x1, z1, d = .022) => { K.quad(M.red, [x0, -d, z0], [x1, -d, z0], [x1, -d, z1], [x0, -d, z1]); K.quad(M.red, [x1, d, z0], [x0, d, z0], [x0, d, z1], [x1, d, z1]); if (x1 - x0 > .1) K.quad(M.red, [x0, -d, z1], [x1, -d, z1], [x1, d, z1], [x0, d, z1]); }; bar(0, 1.02, 1, 1.09, .03); bar(0, .82, 1, .86); bar(0, .1, 1, .14); bar(0, 0, .028, 1, .03); for (const x of [.25, .5, .75]) bar(x - .01, .14, x + .01, .82, .018); for (const [a, b, z] of [[.03, .24, .6], [.26, .49, .36], [.26, .49, .62], [.51, .74, .34], [.51, .74, .6], [.76, 1, .38]]) bar(a, z, b, z + .035, .018); bar(.37, .4, .39, .62, .016); bar(.62, .38, .64, .6, .016); });
  K.flush("cts-");
  return root;
}
