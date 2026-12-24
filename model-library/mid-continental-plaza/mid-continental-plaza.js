/*
 * Mid-Continental Plaza, 55 E Monroe St, Chicago: a 49-story slab along Wabash Ave from Monroe St to Adams St, by Alfred Shaw & Associates,
 * finished in 1972. Its top ten floors became the Park Monroe condominiums (65 E Monroe St; Pappageorge Haymes) from about 2008: every other
 * pier was taken out there and wide windows and recessed terraces put in. The garage beside it on the east is part of the complex. Drawn as
 * it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local meters round "origin", x east, y up, z south; y = 0 is the sidewalk, 181.06 m NAVD88.
 *
 * Measured: the outline, the garage's and the four canopies' (OpenStreetMap, below); the roof 171.5, the core 178, the penthouse 173.5, the
 *   garage 15 and its upper part 34.3, the canopies 7.5 (2022 LiDAR); everything on the roof (2025 aerial, within about 1 m).
 * Counted on photos: 35 bays along Wabash and 12 across, two piers to a bay below the condominiums, ten condominium rows, the terraces
 *   of the east and north sides, every other pier stopping over a storefront.
 * Assumed: the west and south sides repeat the east and north; the floor heights between the known levels; how deep the terraces and
 *   roof courts go; which low floors have louvers; the storefronts; the garage's walls; small roof parts. All in mid-continental-plaza.md.
 * Replaces the OpenStreetMap buildings in MID_CONTINENTAL_PLAZA_OSM. The 'L' over Wabash Ave isn't drawn.
 * About 15,200 triangles and 24 materials.
 */
export const MID_CONTINENTAL_PLAZA_CENTRE = [-87.625652, 41.880175];
export const MID_CONTINENTAL_PLAZA_BBOX = [-87.62606, 41.87960, -87.62531, 41.88075];   // W, S, E, N
// the building (its ring takes in the garage), the tower part, the self park, and the canopies: Monroe St, 65 E Monroe, Adams St, Wabash Ave
export const MID_CONTINENTAL_PLAZA_OSM = [64391613, 1179832209, 1175866417, 1179832211, 1179832212, 1179832213, 1179832214];
const KZ = 111070, CENTRE = MID_CONTINENTAL_PLAZA_CENTRE;

// OpenStreetMap's rings in local meters round the center: the whole building with the garage, then the canopies
const RINGS = [[[-26.32,-52.71],[-15.03,-52.94],[-11.07,-53.01],[-4.81,-53.15],[1.24,-53.26],[5.4,-53.35],[6.04,-53.36],[8.92,-53.45],[11.79,-53.54],[12.27,-53.48],[12.44,-51.43],[14.31,-51.43],[19.85,-51.41],[25.11,-51.45],[26.98,50.9],[23.01,50.88],[16.54,50.98],[13.9,51.01],[13.66,53.6],[10.58,53.59],[7.51,53.59],[3.27,53.66],[-2.83,53.75],[-9.06,53.85],[-13.17,53.91],[-24.32,53.95],[-24.36,51.4],[-24.87,16.02],[-24.98,9.8],[-25.03,5.4],[-25.09,-0.59],[-25.15,-6.9],[-25.2,-10.97],[-25.26,-13.41],[-26.17,-46.92],[-26.26,-50.36],[-26.32,-52.71]],[[-15.03,-52.94],[-15.16,-60.22],[5.21,-60.6],[5.4,-53.35],[1.24,-53.26],[-4.81,-53.15],[-11.07,-53.01],[-15.03,-52.94]],[[6.04,-53.36],[5.83,-60.17],[11.59,-60.34],[11.79,-53.54],[8.92,-53.45],[6.04,-53.36]],[[-13.17,53.91],[-13.12,57.45],[-13.08,59.71],[-13.05,61.37],[7.63,61.03],[7.51,53.59],[3.27,53.66],[-2.83,53.75],[-9.06,53.85],[-13.17,53.91]],[[-24.98,9.8],[-31.46,10.02],[-31.87,-10.87],[-25.2,-10.97],[-25.15,-6.9],[-25.09,-0.59],[-25.03,5.4],[-24.98,9.8]]];
const shift = (origin) => [(CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - CENTRE[1]) * KZ];
const moved = (rings, origin) => { const [ox, oz] = shift(origin); return rings.map((r) => r.flatMap(([x, z]) => [x + ox, z + oz])); };
// The ground the model covers, sidewalks included, as one flat closed ring round origin
export function midContinentalPlazaSite(origin = CENTRE) {
  return moved([[[-33.2, -61.6], [25.3, -62.4], [27.1, 51.2], [14, 51.5], [14.2, 61.9], [-31, 62.6], [-33.2, -61.6]]], origin);
}
// For the map's "replaces": the OpenStreetMap buildings this model stands for, as flat closed rings
export function midContinentalPlazaBuildingFootprints(origin = CENTRE) { return moved(RINGS, origin); }

/*
 * The building's own frame: u across (east), v along Wabash Ave (south), round the slab's middle, turned 1.1 degrees like the street.
 * HU and HV are half the slab's width and length.
 */
const MID = [-6.145, 0.335], TURN = 0.0189, COS = Math.cos(TURN), SIN = Math.sin(TURN);
const HU = 19.2, HV = 53.45, BAY = 2 * HV / 35, HALF = BAY / 2, MARGIN = HU - 6 * BAY;
// ---------- heights ----------
const HEAD = 7.7, OFFICE = 3.495, CONDO0 = 137.0, CONDO = 3.45, ROOF = 171.1, RIM = 171.55, LOUVER = HEAD + 7 * OFFICE, PODIUM = 15, STRIP = 34.3;
const GLASS = 0.5;                                                  // the glass stands this far behind the piers' faces
const DEEP = 2.4;                                                   // how far the terraces go in

// Repeatable "random" numbers from a seed, and a smooth field made of them for the sky's reflection
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };

// A painted, repeating texture
function painted(THREE, w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const gray = (r, g, b, k) => "rgb(" + [r, g, b].map((v) => Math.round(Math.min(255, v * k))).join(",") + ")";

export function buildMidContinentalPlaza({ THREE, origin = CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "mid-continental-plaza";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const mats = {}, bags = {};
  const mat = (name, color, o = {}) => { mats[name] = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, vertexColors: true, ...o }); mats[name].name = "midcon-" + name; bags[name] = []; };

  // ---------- textures ----------
  // Office floors: 8 windows by 8 floors a tile. A bronze-brown band at each floor, dark glass, some blinds
  const office = painted(THREE, 1024, 1024, (g) => {
    for (let f = 0; f < 8; f++) for (let i = 0; i < 8; i++) {
      const x = i * 128, y = 1024 - (f + 1) * 128, k = 0.86 + 0.28 * rnd(i, f, 1);
      g.fillStyle = gray(62, 77, 91, k); g.fillRect(x, y, 128, 128);
      const s = g.createLinearGradient(0, y, 0, y + 92); s.addColorStop(0, "rgba(150,172,190,0.26)"); s.addColorStop(1, "rgba(20,26,32,0.22)"); g.fillStyle = s; g.fillRect(x, y, 128, 92);
      if (rnd(i, f, 2) > 0.42) { g.fillStyle = "rgba(164,166,160,0.42)"; g.fillRect(x, y, 128, 14 + 60 * rnd(i, f, 3)); }
      g.fillStyle = gray(86, 78, 71, 0.94 + 0.12 * rnd(i, f, 4)); g.fillRect(x, y + 92, 128, 36);
      g.fillStyle = "rgba(24,24,26,0.55)"; g.fillRect(x, y + 90, 128, 3); g.fillRect(x, y + 125, 128, 3);
    }
  });
  // The low floors: dark louvers with a band at each floor
  const louver = painted(THREE, 128, 256, (g) => {
    g.fillStyle = "#3b3936"; g.fillRect(0, 0, 128, 256);
    for (let y = 0; y < 220; y += 12) { g.fillStyle = "#5d5852"; g.fillRect(0, y, 128, 5); }
    g.fillStyle = "#6a625a"; g.fillRect(0, 222, 128, 34);
  });
  // Condominium window, one bay by one floor: a wide pane and two narrow ones that open
  const window3 = painted(THREE, 256, 256, (g) => {
    g.fillStyle = "#f4f6f7"; g.fillRect(0, 0, 256, 256);
    const s = g.createLinearGradient(0, 0, 0, 256); s.addColorStop(0, "rgba(255,255,255,0.4)"); s.addColorStop(1, "rgba(60,80,100,0.28)"); g.fillStyle = s; g.fillRect(0, 0, 256, 256);
    g.fillStyle = "rgba(40,48,56,0.8)"; g.fillRect(0, 0, 256, 7); for (const x of [0, 62, 189, 251]) g.fillRect(x, 0, 5, 256);
  });
  // The metal of the piers: a joint at each floor, faint streaks
  const metal = painted(THREE, 64, 256, (g) => {
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, 64, 256);
    for (let i = 0; i < 16; i++) { g.fillStyle = "rgba(90,84,74," + (0.03 + 0.07 * rnd(i, 8)) + ")"; g.fillRect(rnd(i, 9) * 64, 0, 2 + rnd(i, 10) * 6, 256); }
    g.fillStyle = "rgba(60,56,50,0.75)"; g.fillRect(0, 251, 64, 5);
  });
  // The band under each condominium window, with its row of air intakes
  const band = painted(THREE, 256, 64, (g) => {
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, 256, 64); g.fillStyle = "rgba(70,74,76,0.55)";
    for (let i = 0; i < 6; i++) g.fillRect(74 + i * 19, 14, 12, 26);
    g.fillStyle = "rgba(60,62,64,0.6)"; g.fillRect(0, 60, 256, 4);
  });
  // Roof membrane: seams, patches and rust-brown stains where water stands
  const membrane = painted(THREE, 1024, 1024, (g) => {
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 16; i++) { g.fillStyle = gray(244, 247, 250, 0.95 + 0.07 * rnd(i, 20)); g.fillRect(0, i * 64, 1024, 64); g.fillStyle = "rgba(110,116,122,0.35)"; g.fillRect(0, i * 64, 1024, 2); }
    for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(110,116,122,0.3)"; g.fillRect(i * 210 + 40, 0, 2, 1024); }
    for (let i = 0; i < 90; i++) { const k = i % 9, x = 120 + rnd(k, 21) * 780 + (rnd(i, 24) - 0.5) * 170, y = 120 + rnd(k, 22) * 780 + (rnd(i, 25) - 0.5) * 110, r = 18 + rnd(i, 23) * 44, s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, "rgba(186,158,112,0.17)"); s.addColorStop(0.6, "rgba(178,150,106,0.11)"); s.addColorStop(1, "rgba(170,142,100,0)"); g.fillStyle = s; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  });
  // The garage's walls: ribbed metal plates between long openings, one tile a level
  const plates = painted(THREE, 256, 256, (g) => {
    g.fillStyle = "#2d2f31"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#8b8a85"; g.fillRect(0, 84, 256, 172);
    for (let x = 0; x < 256; x += 16) { g.fillStyle = "rgba(40,40,40,0.28)"; g.fillRect(x, 84, 3, 172); }
    g.fillStyle = "#5c5b58"; for (const x of [0, 128]) g.fillRect(x, 0, 14, 256); g.fillStyle = "rgba(94,72,48,0.18)"; g.fillRect(60, 120, 40, 136);
  });

  mat("pier", 0xc7c5bd, { map: metal }); mat("office", 0xffffff, { map: office }); mat("louver", 0xffffff, { map: louver });
  mat("window", 0xffffff, { map: window3 }); mat("band", 0xbcbcb6, { map: band }); mat("trim", 0x53565a); mat("inside", 0x6b7075); mat("slab", 0xaaa9a3);
  mat("rail", 0xa9c3cf, { transparent: true, opacity: 0.45 }); mat("roof", 0xc6cbce, { map: membrane }); mat("track", 0xd2c4a6); mat("panel", 0xc8cbcb); mat("white", 0xe9e9e5);
  mat("deck", 0xb79f8d); mat("green", 0x56703a); mat("sedum", 0x9b9a4c); mat("water", 0x2c4fa3); mat("skylight", 0x86a7b8);
  mat("garage", 0xffffff, { map: plates }); mat("garageroof", 0x9a988f, { map: membrane }); mat("shop", 0x56666f); mat("granite", 0x8d8781); mat("walk", 0xbab6ad); mat("dark", 0x33363a);

  // ---------- helpers ----------
  const WHITE = [1, 1, 1], C = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
  // One flat four-sided face through pts ([u, y, v]), turned to look along "toward", with its texture corners and color
  const quad = (m, pts, toward, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], col = WHITE) => {
    const [a, b, c, d] = pts, p = c.map((k, i) => k - a[i]), q = d.map((k, i) => k - b[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n); n = n.map((k) => k / l);
    const flip = n[0] * toward[0] + n[1] * toward[1] + n[2] * toward[2] < 0; if (flip) n = n.map((k) => -k);
    for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) bags[m].push([pts[i], uv[i], n, col]);
  };
  // A wall of the slab from p to q, left to right seen from outside: s along it, y up, d outward from the piers' faces
  const wall = (p, q, id) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]];
    return { L, e, n, id, N: [n[0], 0, n[1]], at: (s, y, d) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d] };
  };
  const face = (m, w, s0, s1, y0, y1, d, uv, col) => quad(m, [w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1, d), w.at(s0, y1, d)], w.N, uv && [[uv[0], uv[1]], [uv[2], uv[1]], [uv[2], uv[3]], [uv[0], uv[3]]], col);
  const ledge = (m, w, s0, s1, y, d0, d1, up = 1, col) => quad(m, [w.at(s0, y, d0), w.at(s1, y, d0), w.at(s1, y, d1), w.at(s0, y, d1)], [0, up, 0], undefined, col);
  const cheek = (m, w, s, y0, y1, d0, d1, k, col) => quad(m, [w.at(s, y0, d0), w.at(s, y0, d1), w.at(s, y1, d1), w.at(s, y1, d0)], [w.e[0] * k, 0, w.e[1] * k], undefined, col);
  // A box in the building's frame; "skip" leaves out faces: b bottom, t top, w e n s
  const box = (m, u0, u1, v0, v1, y0, y1, { top = m, skip = "b", col, scale = 4 } = {}) => {
    const U = [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(([a, b]) => [a / scale, b / scale]), W = [[v0, y0], [v1, y0], [v1, y1], [v0, y1]].map(([a, b]) => [a / scale, b / scale]);
    if (!skip.includes("n")) quad(m, [[u0, y0, v0], [u1, y0, v0], [u1, y1, v0], [u0, y1, v0]], [0, 0, -1], U, col); if (!skip.includes("s")) quad(m, [[u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]], [0, 0, 1], U, col);
    if (!skip.includes("w")) quad(m, [[u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]], [-1, 0, 0], W, col); if (!skip.includes("e")) quad(m, [[u1, y0, v0], [u1, y0, v1], [u1, y1, v1], [u1, y1, v0]], [1, 0, 0], W, col);
    const F = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(([a, b]) => [a / 48, b / 48]);
    if (!skip.includes("t")) quad(top, [[u0, y1, v0], [u1, y1, v0], [u1, y1, v1], [u0, y1, v1]], [0, 1, 0], F, col); if (!skip.includes("b")) quad(m, [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]], [0, -1, 0], F, col);
  };
  // A flat shape with holes, facing up; its texture repeats every 48 m
  const sheet = (m, outer, holes, y, col = WHITE) => {
    const vec = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)), O = vec(outer), H = holes.map(vec); if (THREE.ShapeUtils.isClockWise(O)) O.reverse(); for (const h of H) if (!THREE.ShapeUtils.isClockWise(h)) h.reverse();
    const all = [O, ...H].flat();
    for (const t of THREE.ShapeUtils.triangulateShape(O, H)) { const [a, b, c] = t.map((i) => all[i]), up = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) < 0; for (const p of up ? [a, b, c] : [a, c, b]) bags[m].push([[p.x, y, p.y], [p.x / 48, p.y / 48], [0, 1, 0], col]); }
  };
  // Rounded rectangle outline
  const rounded = (u0, u1, v0, v1, r, n = 8) => [[u1 - r, v1 - r, 0], [u0 + r, v1 - r, 1], [u0 + r, v0 + r, 2], [u1 - r, v0 + r, 3]].flatMap(([a, b, k]) => Array.from({ length: n + 1 }, (_, i) => { const t = (k + i / n) * Math.PI / 2; return [a + r * Math.cos(t), b + r * Math.sin(t)]; }));
  const drum = (m, u, v, r, y0, y1, top = m, n = 14, col) => {
    const p = Array.from({ length: n }, (_, i) => [u + r * Math.cos(i / n * 2 * Math.PI), v + r * Math.sin(i / n * 2 * Math.PI)]);
    p.forEach((a, i) => { const b = p[(i + 1) % n]; quad(m, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [a[0] + b[0] - 2 * u, 0, a[1] + b[1] - 2 * v], undefined, col); });
    sheet(top, p, [], y1, col);
  };

  /*
   * Painted reflection: the map removes shine, so each condominium window takes the tone of the sky it would mirror, in
   * soft clouds that run from pane to pane. North windows are deeper blue, as in the photos.
   */
  const DARK = new THREE.Color(0x44627e), PALE = new THREE.Color(0x9fbdd0);
  const sky = (w, s, y) => {
    const cloud = 0.6 * soft(s / 15 + y / 40, y / 8, w.id) + 0.4 * soft(s / 5, y / 3.6, w.id + 40), c = DARK.clone().lerp(PALE, Math.min(1, Math.max(0, cloud * 1.35 - 0.25)));
    c.multiplyScalar((w.n[1] < -0.5 ? 0.9 : 1) * (0.95 + 0.1 * rnd(Math.round(s * 10), Math.round(y * 10), w.id))); return [c.r, c.g, c.b];
  };

  // ---------- the slab's four walls ----------
  const E = wall([HU, HV], [HU, -HV], 1), N = wall([HU, -HV], [-HU, -HV], 2), W = wall([-HU, -HV], [-HU, HV], 3), S = wall([-HU, HV], [HU, HV], 4);
  const LONG = Array.from({ length: 34 }, (_, i) => (i + 1) * BAY), SHORT = Array.from({ length: 13 }, (_, i) => MARGIN + i * BAY);
  /*
   * One pier on wall w at s, from y0 to y1: straight sides, then chamfers to a narrow face. "back" is how far in it starts.
   */
  const pier = (w, s, y0, y1, back = GLASS, foot = false) => {
    const P = [[-0.33, -back], [-0.33, -0.27], [-0.17, 0], [0.17, 0], [0.33, -0.27], [0.33, -back]], v0 = (y0 - HEAD) / OFFICE, v1 = (y1 - HEAD) / OFFICE;
    for (let i = 0; i < 5; i++) {
      const [a, da] = P[i], [b, db] = P[i + 1], out = [db - da, a - b];           // the way this side looks: along the wall, outward
      quad("pier", [w.at(s + a, y0, da), w.at(s + b, y0, db), w.at(s + b, y1, db), w.at(s + a, y1, da)], [-w.e[0] * out[0] - w.n[0] * out[1], 0, -w.e[1] * out[0] - w.n[1] * out[1]], [[i / 5, v0], [(i + 1) / 5, v0], [(i + 1) / 5, v1], [i / 5, v1]]);
    }
    if (!foot) quad("pier", [w.at(s - 0.33, y0, -back), w.at(s + 0.33, y0, -back), w.at(s + 0.25, y0, 0), w.at(s - 0.25, y0, 0)], [0, -1, 0]);
  };
  for (const w of [E, N, W, S]) {
    const long = w === E || w === W, main = long ? LONG : SHORT, off = long ? 0 : MARGIN, y0 = w === E ? 0 : HEAD, L = w.L, g = GLASS;
    // office and louver floors, as two big textured faces
    face("louver", w, g, L - g, y0, LOUVER, -g, [(g - off) / HALF, (y0 - HEAD) / OFFICE, (L - g - off) / HALF, 7]);
    face("office", w, g, L - g, LOUVER, CONDO0, -g, [(g - off) / HALF / 8, 7 / 8, (L - g - off) / HALF / 8, 37 / 8]);
    // main piers run the full height; the ones between stop over the storefronts and under the condominiums
    for (const s of main) { pier(w, s, w === E ? PODIUM - 1 : HEAD, RIM - 0.35, GLASS, true); if (w !== E) pier(w, s, 0, HEAD, 1.35, true); }   // deeper at the storefronts
    for (let i = 0; i < (long ? 35 : 12); i++) pier(w, off + (i + 0.5) * BAY, w === E ? PODIUM - 1 : HEAD - 0.15, CONDO0 + 0.12);
    // the dark strip along the top edge
    face("trim", w, 0, L, RIM - 0.4, RIM, 0.05); ledge("trim", w, 0, L, RIM - 0.4, -GLASS, 0.05, -1);

    // ---------- the ten condominium rows ----------
    const slots = long ? [6, 7, 12, 13, 21, 22, 27, 28] : [w === N ? 6 : 5], bays = [];
    if (!long) { bays.push([g, MARGIN]); for (let i = 0; i < 12; i++) bays.push([MARGIN + i * BAY, MARGIN + (i + 1) * BAY]); bays.push([L - MARGIN, L - g]); }
    else for (let i = 0; i < 35; i++) bays.push([i ? i * BAY : g, i < 34 ? (i + 1) * BAY : L - g]);
    for (let r = 0; r < 10; r++) {
      const y = CONDO0 + r * CONDO, top = r === 9 ? RIM - 0.4 : y + CONDO, open = r >= 3 && r <= 8, cut = long ? BAY : DEEP;
      const lo = open ? cut : g, hi = open ? L - cut : L - g;                 // the corner terraces cut the wall short at both ends
      const isSlot = (k) => open && slots.includes(long ? k : k - 1);
      bays.forEach(([a, b], k) => {
        const s0 = Math.max(a, lo), s1 = Math.min(b, hi); if (s1 - s0 < 0.05) return;
        if (!isSlot(k)) {
          face("window", w, s0, s1, y + 0.72, top, -g, [(s0 - a) / (b - a), 0, (s1 - a) / (b - a), 1], sky(w, (s0 + s1) / 2, y));
          face("band", w, s0, s1, y, y + 0.72, -g + 0.1, [0, 0, 1, 1]); ledge("band", w, s0, s1, y + 0.72, -g, -g + 0.1); if (r === 0) ledge("band", w, s0, s1, y, -g, -g + 0.1, -1);
          return;
        }
        // a recessed terrace: glass at the back, a slab with a pale edge, a glass rail, a dark ceiling
        const from = s0, to = s1, first = !isSlot(k - 1), last = !isSlot(k + 1);
        face("window", w, from, to, y + 0.2, top, -DEEP, [0, 0, 1, 1], sky(w, from, y).map((c) => c * 0.42));
        ledge("slab", w, from, to, y + 0.2, -DEEP, -0.3, 1, [0.5, 0.5, 0.5]); face("slab", w, from, to, y - 0.12, y + 0.2, -0.3); ledge("inside", w, from, to, y - 0.12, -DEEP, -0.3, -1, [0.6, 0.6, 0.62]);
        face("rail", w, from, to, y + 0.3, y + 1.3, -0.36); if (r === 8) ledge("inside", w, from, to, top, -DEEP, -g, -1, [0.5, 0.5, 0.52]);
        if (first) cheek("inside", w, from, y, top, -DEEP, -g + 0.1, 1, [0.38, 0.38, 0.4]); if (last) cheek("inside", w, to, y, top, -DEEP, -g + 0.1, -1, [0.38, 0.38, 0.4]);
      });
    }
  }
  /*
   * The four corners. Each has a post the full height; on the six terrace floors the corner behind it is open on both streets:
   * one bay along the long side, as deep as the other terraces on the short one.
   */
  for (const a of [-1, 1]) for (const b of [-1, 1]) {
    const u = (d) => a * (HU - d), v = (d) => b * (HV - d), lohi = (p, q) => [Math.min(p, q), Math.max(p, q)], P = 0.62;
    const [u0, u1] = lohi(u(0.02), u(P)), [v0, v1] = lohi(v(0.02), v(P));
    box("pier", u0, u1, v0, v1, 0, RIM - 0.35, { skip: "bt", scale: OFFICE });
    for (let r = 3; r <= 8; r++) {
      const y = CONDO0 + r * CONDO, t = y + CONDO, [a0, a1] = lohi(u(DEEP), u(0.3)), [b0, b1] = lohi(v(BAY), v(0.3)), glass = [0.17, 0.23, 0.29];
      quad("window", [[u(DEEP), y + 0.2, v(BAY)], [u(DEEP), y + 0.2, v(0.5)], [u(DEEP), t, v(0.5)], [u(DEEP), t, v(BAY)]], [a, 0, 0], undefined, glass);
      quad("window", [[u(DEEP), y + 0.2, v(BAY)], [u(0.4), y + 0.2, v(BAY)], [u(0.4), t, v(BAY)], [u(DEEP), t, v(BAY)]], [0, 0, b], undefined, glass);
      box("slab", a0, a1, b0, b1, y - 0.12, y + 0.2, { skip: "t" }); quad("slab", [[a0, y + 0.2, b0], [a1, y + 0.2, b0], [a1, y + 0.2, b1], [a0, y + 0.2, b1]], [0, 1, 0], undefined, [0.5, 0.5, 0.5]);
      quad("rail", [[u(0.36), y + 0.3, v(BAY)], [u(0.36), y + 0.3, v(P)], [u(0.36), y + 1.3, v(P)], [u(0.36), y + 1.3, v(BAY)]], [a, 0, 0]); quad("rail", [[u(P), y + 0.3, v(0.36)], [u(DEEP), y + 0.3, v(0.36)], [u(DEEP), y + 1.3, v(0.36)], [u(P), y + 1.3, v(0.36)]], [0, 0, b]);
    }
    const y = CONDO0 + 9 * CONDO; quad("inside", [[u(0.5), y, v(0.5)], [u(DEEP), y, v(0.5)], [u(DEEP), y, v(BAY)], [u(0.5), y, v(BAY)]], [0, -1, 0], undefined, [0.5, 0.5, 0.52]);
  }

  // ---------- the street floor ----------
  // Storefronts behind the piers: glass in a stone frame, a ledge over them, a soffit
  for (const w of [N, W, S]) {
    const long = w === W, off = long ? 0 : MARGIN, d = -1.35;
    face("shop", w, 1.35, w.L - 1.35, 0.5, 6.4, d); face("granite", w, 1.35, w.L - 1.35, 0, 0.5, d + 0.08); ledge("granite", w, 1.35, w.L - 1.35, 0.5, d, d + 0.08);
    face("granite", w, 0.6, w.L - 0.6, 6.4, HEAD, -0.62); ledge("inside", w, 0.6, w.L - 0.6, 6.4, d, -0.62, -1); ledge("granite", w, 0.6, w.L - 0.6, HEAD, -0.62, -GLASS, -1);
    for (let i = 0; i < (long ? 35 : 12); i++) {
      const s = off + i * BAY; if (s < 1 || s + BAY > w.L - 1) continue;
      face("trim", w, s + 0.4, s + BAY - 0.4, 3.3, 3.62, d + 0.07); face("trim", w, s + HALF - 0.05, s + HALF + 0.05, 0.5, 6.4, d + 0.12);
      if (i % 3 !== 1) face("white", w, s + 0.42, s + BAY - 0.42, 3.75, 6.25, d + 0.06, undefined, [0.78 + 0.1 * rnd(i, w.id), 0.76 + 0.1 * rnd(i, w.id), 0.68]);
    }
  }
  // Canopies, 7.5 m up: the wide ones on Monroe St, Adams St and Wabash Ave, and the condominiums' own at 65 E Monroe St, a grid of glass
  const canopy = (u0, u1, v0, v1) => { box("trim", u0, u1, v0, v1, 6.65, 7.5, { skip: "", top: "panel" }); box("white", u0 + 0.35, u1 - 0.35, v0 + 0.35, v1 - 0.35, 6.59, 6.66, { skip: "tnsew" }); };
  canopy(-9.1, 11.4, -60.5, -HV + 0.55); canopy(-7.9, 12.6, HV - 0.55, 60.9); canopy(-25.75, -HU + 0.55, -11, 9.9);
  box("trim", 12, 17.8, -60.3, -HV + 0.55, 7, 7.4, { skip: "" }); for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) box("skylight", 12.2 + i * 2.8, 14.8 + i * 2.8, -60.1 + j * 2.25, -58 + j * 2.25, 7.4, 7.47);
  // Sidewalks, and the planted beds along Wabash Ave and on Adams St
  box("walk", -26.2, 19.2, -61.7, -52.1, -0.02, 0.12, { skip: "b" }); box("walk", -26.2, -17.85, -52.1, 52.1, -0.02, 0.12, { skip: "bns" }); box("walk", -26.2, 19.2, 52.1, 62, -0.02, 0.12, { skip: "b" });
  const bed = (u0, u1, v0, v1) => { box("granite", u0, u1, v0, v1, 0.12, 0.6); box("green", u0 + 0.2, u1 - 0.2, v0 + 0.2, v1 - 0.2, 0.6, 1); };
  for (const [v0, v1] of [[-48.5, -42.8], [-33, -27.4], [-19.8, -11.8], [12.4, 21], [27, 34]]) bed(-25.6, -24, v0, v1);
  bed(-14.8, -8.9, 55.9, 60.2);

  // ---------- the roof ----------
  /*
   * Positions read off the aerial, in pixels of two enlarged crops (20 pixels a meter), put into the building's frame. The
   * photo leans a little at this height, so its roof edges are matched to the outline's.
   */
  const at = (px, py, south = false) => { const v = py / 20 - (south ? 2 : 62) - 1.4; return [(px / 20 - 34 + 4.35 - 0.0252 * v) * 0.977, v]; };
  const area = (x0, x1, y0, y1, south) => { const a = at(x0, (y0 + y1) / 2, south), b = at(x1, (y0 + y1) / 2, south); return [a[0], b[0], at(0, y0, south)[1], at(0, y1, south)[1]]; };
  const ring = ([u0, u1, v0, v1]) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const COURT = 168.1, WELL = 161.1;
  const wells = [[260, 302, 530, 648], [405, 512, 523, 625], [550, 678, 523, 638], [722, 780, 523, 632], [818, 850, 523, 597]].map((a) => area(...a));
  const garden = area(388, 830, 648, 888, true), side = [[848, 918, 525, 630, true], [848, 918, 645, 738, true], [848, 918, 752, 812, true]].map((a) => area(...a));
  const I = 0.32, inner = [[-HU + I, -HV + I], [HU - I, -HV + I], [HU - I, HV - I], [-HU + I, HV - I]];
  sheet("roof", inner, [...wells, garden, ...side].map(ring), ROOF);
  // the rim: its top and its inner side
  sheet("trim", [[-HU, -HV], [HU, -HV], [HU, HV], [-HU, HV]], [inner], RIM); inner.forEach((p, i) => { const q = inner[(i + 1) % 4]; quad("panel", [[p[0], ROOF, p[1]], [q[0], ROOF, q[1]], [q[0], RIM, q[1]], [p[0], RIM, p[1]]], [-(p[0] + q[0]), 0, -(p[1] + q[1])]); });
  // the path the window-washing rig rolls on: pavers between two dark rails, with joints, round corners, and a spur on the west
  const loop = (d, r) => rounded(-HU + d, HU - d, -HV + d, HV - d, r);
  sheet("track", loop(1, 1.7), [loop(2.65, 1.5)], ROOF + 0.06); sheet("dark", loop(0.94, 1.75), [loop(1.08, 1.65)], ROOF + 0.13); sheet("dark", loop(2.57, 1.55), [loop(2.71, 1.45)], ROOF + 0.13);
  const spur = area(262, 500, 466, 498, true); spur[0] = -HU + 2.6; box("track", ...spur, ROOF, ROOF + 0.07, { skip: "b" }); for (const v of [spur[2], spur[3]]) box("dark", spur[0], spur[1], v - 0.06, v + 0.06, ROOF, ROOF + 0.14);
  const line = (u0, u1, v0, v1) => quad("trim", [[u0, ROOF + 0.12, v0], [u1, ROOF + 0.12, v0], [u1, ROOF + 0.12, v1], [u0, ROOF + 0.12, v1]], [0, 1, 0]);
  for (let i = 1; i < 34; i++) for (const k of [-1, 1]) { const v = -HV + i * BAY + HALF; if (Math.abs(v) < HV - 2.8) line(k > 0 ? HU - 2.57 : -HU + 1.08, k > 0 ? HU - 1.08 : -HU + 2.57, v - 0.05, v + 0.05); }
  for (let i = -5; i <= 5; i++) for (const k of [-1, 1]) line(i * BAY - 0.05, i * BAY + 0.05, k > 0 ? HV - 2.57 : -HV + 1.08, k > 0 ? HV - 1.08 : -HV + 2.57);

  /* An open court cut into the roof: walls of glass and pale panels, a paved floor, a low curb round the opening */
  const court = ([u0, u1, v0, v1], floor) => {
    const rows = Math.round((ROOF - floor) / 3.3), h = (ROOF - floor) / rows, sides = [wall([u0, v0], [u1, v0], 0), wall([u1, v0], [u1, v1], 0), wall([u1, v1], [u0, v1], 0), wall([u0, v1], [u0, v0], 0)];
    for (const w of sides) for (let r = 0; r < rows; r++) { face("window", w, 0, w.L, floor + r * h, floor + (r + 1) * h - 0.6, 0, [0, 0, Math.max(1, Math.round(w.L / BAY)), 1], [0.3, 0.38, 0.45]); face("panel", w, 0, w.L, floor + (r + 1) * h - 0.6, floor + (r + 1) * h, 0); }
    sheet("deck", ring([u0, u1, v0, v1]), [], floor);
    const c = 0.22, y = ROOF + 0.3; for (const [a, b, d, e] of [[u0 - c, u1 + c, v0 - c, v0], [u0 - c, u1 + c, v1, v1 + c], [u0 - c, u0, v0, v1], [u1, u1 + c, v0, v1]]) box("panel", a, b, d, e, ROOF, y, { skip: "b" });
  };
  for (const w of wells) {
    court(w, WELL); const [u0, u1, v0, v1] = w, m = (v0 + v1) / 2;
    if (v1 - v0 > 4) box("panel", u0, u1, m - 0.1, m + 0.1, WELL, WELL + 2.2);                                    // a wall between two terraces
    if (u1 - u0 > 3) { box("white", u0 + 0.7, u0 + 2.1, v0 + 0.8, v0 + 1.5, WELL, WELL + 0.6); box("trim", u1 - 1.8, u1 - 0.8, m + 0.9, m + 1.8, WELL, WELL + 0.7); box("green", u1 - 0.9, u1 - 0.3, v0 + 0.3, v0 + 1.6, WELL, WELL + 1.1); }
  }
  for (const w of side) { court(w, 164.7); box("white", w[0] + 0.5, w[0] + 1.2, w[2] + 0.8, w[2] + 2, 164.7, 165.3); drum("trim", w[1] - 1, w[3] - 1.2, 0.45, 164.7, 165.4, "trim", 10); }
  // the residents' garden on the 49th floor: loungers, sedum, a hedge, the hot tub, and four private terraces behind it
  court(garden, COURT);
  const G = (x0, x1, y0, y1, m, h, o) => box(m, ...area(x0, x1, y0, y1, true), COURT, COURT + h, o);
  G(490, 548, 688, 712, "sedum", 0.5); G(722, 798, 682, 730, "sedum", 0.5); G(396, 575, 752, 802, "green", 1.7); G(602, 822, 745, 798, "green", 1.8); G(500, 560, 716, 750, "green", 1.1); G(632, 730, 810, 826, "green", 0.8);
  G(393, 576, 803, 809, "panel", 1.9); G(612, 822, 800, 806, "panel", 1.9); G(574, 580, 806, 886, "panel", 1.9); for (const x of [484, 598, 738]) G(x, x + 5, 809, 886, "panel", 1.9);
  for (let i = 0; i < 6; i++) G(556 + i * 27, 570 + i * 27, 672, 708, "white", 0.4); for (const x of [505, 640, 690, 770]) G(x, x + 28, 832, 846, "white", 0.55);
  { const [u, v] = at(452, 730, true); drum("panel", u, v, 1.6, COURT, COURT + 0.5, "white", 20); drum("water", u, v, 1.3, COURT + 0.4, COURT + 0.58, "water", 20); }

  // The low penthouse, with the residents' roof terrace in its east part
  const PH = 173.5, low = area(335, 607, 648, 1000), deck = area(607, 780, 690, 945), east = area(607, 815, 648, 950);
  box("panel", ...low, ROOF, PH, { top: "roof" }); box("panel", low[1], east[1], east[2], east[3], ROOF, PH - 0.1, { top: "deck", skip: "bw" });
  const curb = (u0, u1, v0, v1, y0, y1, m = "white") => box(m, u0, u1, v0, v1, y0, y1);
  curb(low[1], east[1], east[2], deck[2], PH - 0.1, PH + 0.75); curb(deck[1], east[1], deck[2], east[3], PH - 0.1, PH + 0.7); curb(low[0], low[1], low[2], low[2] + 0.35, PH, PH + 0.35); curb(low[0], low[0] + 0.35, low[2] + 0.35, low[3], PH, PH + 0.35);
  const T = (x0, x1, y0, y1, m, h) => box(m, ...area(x0, x1, y0, y1), PH - 0.1, PH - 0.1 + h);
  T(609, 628, 715, 938, "green", 1.3); T(636, 660, 725, 765, "green", 0.9); T(640, 680, 770, 850, "white", 0.8); T(740, 772, 688, 716, "green", 1); T(755, 780, 895, 940, "green", 1); T(712, 742, 780, 812, "trim", 0.7); T(712, 742, 848, 880, "trim", 0.7); for (const x of [638, 670, 702]) T(x, x + 26, 937, 953, "trim", 0.8);
  box("white", ...area(358, 432, 663, 722), PH, PH + 1.4);
  // The core: elevators and machines, 178 m up, a little wider at its south end; a patio-like bay, a hatch and small units on it
  const CORE = 178, core = area(527, 735, 990, 1280), core2 = area(540, 742, -10, 392, true), core3 = area(545, 800, 392, 525, true);
  const c0 = (core[0] + core2[0]) / 2, c1 = (core[1] + core2[1]) / 2;
  box("panel", c0, c1, core[2], core3[2], ROOF, CORE, { top: "roof", skip: "bs" }); box("panel", c0, core3[1], core3[2], core3[3], ROOF, CORE, { top: "roof" });
  for (const [a, b, d, e] of [[c0, c1, core[2], core[2] + 0.25], [c0, c0 + 0.25, core[2] + 0.25, core3[3] - 0.25], [c1 - 0.25, c1, core[2] + 0.25, core3[2]], [c1 - 0.25, core3[1], core3[2], core3[2] + 0.25], [core3[1] - 0.25, core3[1], core3[2] + 0.25, core3[3] - 0.25], [c0, core3[1], core3[3] - 0.25, core3[3]]]) curb(a, b, d, e, CORE, CORE + 0.4, "panel");
  // seams on the penthouses' panel walls, every 3 m
  for (let v = core[2] + 3; v < core3[3] - 1; v += 3) box("trim", c0 - 0.06, c0, v - 0.04, v + 0.04, ROOF, CORE, { skip: "bte" });
  const K = (x0, x1, y0, y1, h, m = "white", s = false) => box(m, ...area(x0, x1, y0, y1, s), CORE, CORE + h);
  K(560, 585, 1045, 1088, 1.3); K(588, 638, 1030, 1086, 0.7, "track"); K(566, 600, 48, 105, 1.2, "white", true); K(570, 590, 135, 152, 0.8, "white", true); K(640, 703, 303, 338, 0.7, "panel", true); K(646, 697, 308, 333, 0.78, "dark", true); K(715, 742, 360, 385, 1, "white", true); K(560, 605, 315, 352, 0.35, "track", true); K(640, 660, 440, 456, 0.5, "white", true);
  // the paved walk along the core's east side, with its low wall
  box("deck", c1 + 0.05, c1 + 2.4, core[2] + 1, core3[2] - 0.6, ROOF, ROOF + 0.12, { skip: "bw" }); box("white", c1 + 2.4, c1 + 2.75, core[2] + 1, core3[2] - 0.6, ROOF, ROOF + 0.9);
  // skylights over the pool, vents, and small units
  for (const a of [[458, 534, 572, 620], [623, 694, 567, 616]]) { const [u0, u1, v0, v1] = area(...a, true); box("white", u0 - 0.2, u1 + 0.2, v0 - 0.2, v1 + 0.2, ROOF, ROOF + 0.5); box("skylight", u0, u1, v0, v1, ROOF, ROOF + 0.6); for (let i = 1; i < 4; i++) { const u = u0 + (u1 - u0) * i / 4; box("white", u - 0.04, u + 0.04, v0, v1, ROOF + 0.6, ROOF + 0.66); } }
  for (const [x, y, r, s, base] of [[498, 828, 0.95, 0, PH], [502, 882, 0.95, 0, PH], [378, 862, 0.75, 0, PH], [460, 936, 0.85, 0, PH], [412, 1092, 0.95, 0], [415, 1150, 0.95, 0], [380, 292, 0.95, 1], [436, 292, 0.95, 1], [443, 390, 0.95, 1], [475, 346, 0.75, 1], [720, 282, 0.7, 0], [822, 262, 0.6, 1], [862, 1015, 0.85, 1], [292, 852, 0.6, 1], [868, 965, 0.45, 0]]) {
    const [u, v] = at(x, y, !!s), b = base || ROOF; drum("white", u, v, r * 0.72, b, b + 0.9); drum("white", u, v, r, b + 0.9, b + 1.45, "panel");
  }
  for (const [x0, x1, y0, y1, h, s, m] of [[812, 892, 1138, 1230, 0.35, 0, "white"], [360, 396, 362, 386, 0.7, 0, "white"], [370, 432, 168, 186, 0.6, 1, "track"], [820, 834, 312, 402, 1.1, 1, "white"], [828, 858, 280, 300, 0.7, 1, "white"], [280, 310, 545, 573, 0.6, 1, "white"], [275, 330, 658, 690, 1.1, 1, "white"], [402, 428, 590, 630, 0.9, 1, "white"], [866, 902, 462, 477, 0.4, 1, "white"], [815, 840, 1130, 1152, 0.9, 0, "trim"]]) box(m, ...area(x0, x1, y0, y1, !!s), ROOF, ROOF + h);
  for (let i = 0; i < 34; i++) { const [x, y, s] = [[285, 262], [362, 325], [420, 350], [395, 458], [545, 322], [540, 370], [532, 446], [690, 400], [692, 432], [760, 262], [780, 360], [256, 497], [845, 672], [882, 790], [270, 830], [850, 1052], [560, 908, 1], [590, 930, 1], [622, 958, 1], [528, 943, 1], [422, 972, 1], [408, 1000, 1], [530, 1043, 1], [726, 940, 1], [728, 965, 1], [760, 975, 1], [852, 932, 1], [870, 852, 1], [290, 945, 1], [310, 345, 1], [274, 345, 1], [835, 168, 1], [475, 1003, 1], [688, 285]][i], [u, v] = at(x, y, !!s); drum("trim", u, v, 0.13, ROOF, ROOF + 0.9, "trim", 6); }

  // ---------- the garage on the east side ----------
  const GU = 32.2, GV = 51.2, SU = 23.9, S0 = -47, S1 = 48, in0 = HU - 0.65;
  box("garage", in0, GU, -GV, GV, 0, PODIUM, { skip: "btw", scale: 5 });
  sheet("garageroof", [[in0, -GV + 0.25], [GU - 0.25, -GV + 0.25], [GU - 0.25, GV - 0.25], [in0, GV - 0.25]], [], PODIUM);
  for (const [a, b, d, e] of [[GU - 0.25, GU, -GV, GV], [in0, GU - 0.25, -GV, -GV + 0.25], [in0, GU - 0.25, GV - 0.25, GV]]) { box("slab", a, b, d, e, PODIUM, PODIUM + 0.55, { skip: "b" }); }
  // its ways in, on Monroe St and Adams St
  for (const k of [-1, 1]) { const [a, b] = k < 0 ? [-GV - 0.12, -GV] : [GV, GV + 0.12]; box("dark", 21.2, 30.2, a, b, 0, 4.3, { skip: k < 0 ? "bs" : "bn" }); box("trim", 20.6, 30.8, a - (k < 0 ? 0.5 : 0), b + (k > 0 ? 0.5 : 0), 4.3, 5, { skip: "" }); }
  // the taller strip against the slab, with the same piers on its alley side
  box("louver", in0, SU - 0.3, S0, S1, PODIUM, STRIP - 0.3, { skip: "btw", scale: HALF }); box("panel", in0, SU, S0 - 0.05, S1 + 0.05, STRIP - 0.55, STRIP + 0.15, { skip: "tb" }); quad("trim", [[in0, STRIP - 0.55, S0], [SU, STRIP - 0.55, S0], [SU, STRIP - 0.55, S1], [in0, STRIP - 0.55, S1]], [0, -1, 0]);
  { const w = wall([SU, S1], [SU, S0], 5), n = Math.round(w.L / HALF); for (let i = 1; i < n; i++) pier(w, i * w.L / n, PODIUM, STRIP - 0.55, 0.3, true); }
  sheet("garageroof", ring([in0, SU - 0.2, S0 + 0.15, S1 - 0.15]), [], STRIP); sheet("white", ring([in0, SU - 0.2, S0 + 0.15, -21]), [], STRIP + 0.06);
  sheet("panel", ring([in0, SU, S0 - 0.05, S1 + 0.05]), [ring([in0 + 0.01, SU - 0.2, S0 + 0.15, S1 - 0.15])], STRIP + 0.15);
  // hatches, vents and units on the low roof
  for (const [u0, u1, v0, v1, h, m] of [[25.2, 27, -46.2, -44.2, 0.5, "trim"], [28.6, 30.6, -36.6, -34.4, 1.3, "panel"], [26.6, 27.4, -13, -12, 1, "white"], [24.8, 26.2, -50.2, -49.3, 0.8, "white"], [26, 27.5, 19.5, 22, 0.4, "trim"], [26, 27.5, 30.6, 33.6, 0.4, "trim"], [29.6, 30.8, 42.8, 44.2, 0.5, "trim"], [27.8, 29.6, -28.6, -26, 1.1, "panel"], [24.9, 26, -24, -21, 0.4, "trim"], [28.6, 29.4, 8, 9, 0.9, "white"]]) box(m, u0, u1, v0, v1, PODIUM, PODIUM + h);

  // ---------- one mesh per material, turned to the street's angle ----------
  for (const [name, list] of Object.entries(bags)) {
    if (!list.length) continue; const n = list.length, P = new Float32Array(n * 3), Q = new Float32Array(n * 3), U = new Float32Array(n * 2), K2 = new Float32Array(n * 3);
    list.forEach(([p, uv, q, c], i) => {
      P.set([MID[0] + p[0] * COS + p[2] * SIN, p[1], MID[1] - p[0] * SIN + p[2] * COS], i * 3); Q.set([q[0] * COS + q[2] * SIN, q[1], -q[0] * SIN + q[2] * COS], i * 3); U.set(uv, i * 2); K2.set(c || WHITE, i * 3);
    });
    const geo = new THREE.BufferGeometry(); for (const [k, a, s] of [["position", P, 3], ["normal", Q, 3], ["uv", U, 2], ["color", K2, 3]]) geo.setAttribute(k, new THREE.BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, mats[name]); mesh.name = "midcon-" + name; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  return root;
}
