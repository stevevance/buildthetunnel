/*
 * Westerly, 740 N Aberdeen St, Chicago: an 11-story, L-shaped apartment building by FitzGerald Associates, finished about
 * 2020-21, at Ogden and Aberdeen beside the Kennedy. Drawn as it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 180.69 m NAVD88 (median 2022 LiDAR ground).
 * Inside, the building has its own frame: the origin is the glass tower's north corner, u runs southeast along Aberdeen and
 * v southwest into the lot, turned 41 degrees. Ogden isn't square to Aberdeen: its wall leans 8.9 degrees off v.
 *
 * Measured:
 *   - walls, roofs and terrace: lines fitted to the 2022 LiDAR (refs/wall_fit.py), 0.13-0.3 m scatter. OpenStreetMap's
 *     outline is 1.5-2.8 m too close to the streets, so it isn't used for the shape
 *   - main roofs 35.8, penthouse 39.6, tower 40.8, elevator box 41.2, screen 41.9, terrace 7.6, pergolas 10.3 (LiDAR)
 *   - floor lines: read off a level 2020 drone photo between the ground and the parapet, good to about 0.3 m
 *   - bays and rows: counted and placed on drone photos (2020) and aerials (2026) flattened with refs/rectify.py
 * Assumed: the street level, windows on the Ogden wing's court side, small roof units, furniture, planting. The mural is a
 * plain invented pattern in the real one's colors. The whole list, and every source, is in westerly-740-n-aberdeen.md.
 * About 26,200 triangles and 27 materials.
 */
export const WESTERLY_740_CENTRE = [-87.65515, 41.8951];
const KZ = 111070, TURN = 41 * Math.PI / 180, CORNER = [-1.98, -26.99];
// OpenStreetMap's outline of the building this model replaces
const OSM = { 791826141: [[-87.6555374, 41.8949381], [-87.6551686, 41.8953724], [-87.6546711, 41.895046], [-87.654765, 41.8949691], [-87.6547636, 41.8948562], [-87.6553591, 41.8948493], [-87.6555374, 41.8949381]] };

// ---------- the plan, as [u, v] ----------
const og = (v, out = 0) => [v * 0.1542 - out, v];                // a point on Ogden's wall line
const TU = 10.4, TV = 11.3, TE = 12.4;                           // tower: along Aberdeen, along Ogden, its slanted inner end
const MU = 4.44, MV = 28.8, HU = 6.1;                            // Ogden's set-back middle; the top floor's wall behind it
const EV = 52.95, NU = 25.2, NV = 44.2, IU = 26.96, LV = 26.6;   // Ogden wing: end, balcony notch, court wall, link
const CU = 23.4, AV = 19.8, SU = 51.6, SV = 11.4, AU = 55;       // Aberdeen wing: court corner, court wall, stepped east end
const PE = [62.3, 21], PN = [54, 11.4];                          // the podium's east tip and north end
// ---------- heights ----------
const F = [2.8, 6.35, 9.9, 12.95, 16, 19.05, 22.1, 25.1, 28.15, 31.2];   // floors 2 to 11
const ROOF = 35.8, PAR = 36.7, PENT = 39.6, TROOF = 40.8, SCREEN = 41.9, POD = 7.6, PODTOP = 8.6, SHOP = 4.7, MECH = 36.4;

const inFrame = ([u, v]) => { const c = Math.cos(TURN), s = Math.sin(TURN); return [CORNER[0] + u * c - v * s, CORNER[1] + u * s + v * c]; };
const shift = (origin) => [(WESTERLY_740_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - WESTERLY_740_CENTRE[1]) * KZ];
const SITE = [og(-4.2, 4.9), og(54.2, 4.9), [26.4, 54.2], [63.6, 21.6], [57.6, 13], [57.6, -4.2]];
// [W, S, E, N]
export const WESTERLY_740_BBOX = (() => {
  const p = SITE.map(inFrame), k = 111320 * Math.cos(WESTERLY_740_CENTRE[1] * Math.PI / 180), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
  return [WESTERLY_740_CENTRE[0] + Math.min(...xs) / k, WESTERLY_740_CENTRE[1] - Math.max(...zs) / KZ, WESTERLY_740_CENTRE[0] + Math.max(...xs) / k, WESTERLY_740_CENTRE[1] - Math.min(...zs) / KZ].map((v) => +v.toFixed(6));
})();
// The ground the model covers, as one flat closed ring [x0, z0, x1, z1, ..., x0, z0] round origin
export function westerly740Site(origin = WESTERLY_740_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...SITE, SITE[0]].map(inFrame).flatMap(([x, z]) => [x + ox, z + oz])];
}
// For the map's `replaces`: the OpenStreetMap building this model stands for, as a flat closed ring round origin
export function westerly740BuildingFootprints(origin = WESTERLY_740_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return Object.values(OSM).map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]));
}

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// ---------- textures ----------
const canvasTexture = (THREE, W, H, draw, repeat = true) => {
  const c = document.createElement("canvas"); c.width = W; c.height = H; draw(c.getContext("2d"));
  const t = new THREE.CanvasTexture(c); if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
// Brick: 4 x 4 m a tile, faint courses, slight patches of tone and grime
const brickTexture = (THREE, rgb) => canvasTexture(THREE, 512, 512, (g) => {
  const css = (k) => `rgb(${rgb.map((v) => Math.round(Math.min(255, v * k))).join(",")})`;
  g.fillStyle = css(0.93); g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 64; r++) for (let i = 0; i < 20; i++) { g.fillStyle = css(1 + (rnd(i, r, 5) - 0.5) * 0.3); g.fillRect(((i + (r % 2) / 2) * 25.6) % 512, r * 8, 24.4, 7); }
  for (let i = 0; i < 18; i++) { g.fillStyle = rnd(i, 2) > 0.5 ? "rgba(255,230,210,0.05)" : "rgba(30,14,10,0.06)"; g.fillRect(rnd(i, 3) * 430, rnd(i, 4) * 470, 30 + rnd(i, 5) * 80, 14 + rnd(i, 6) * 40); }
});
// Speckled surfaces: paving slabs, roof gravel, roof planting
const speckle = (THREE, n, tones, rect) => canvasTexture(THREE, 256, 256, (g) => {
  g.fillStyle = tones[0]; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < n; i++) { g.fillStyle = tones[Math.floor(rnd(i, 1, 8) * tones.length)]; const r = 2 + rnd(i, 4, 8) * rect, x = rnd(i, 2, 8) * 256, y = rnd(i, 3, 8) * 256; g.beginPath(); g.ellipse(x, y, r, r * 0.7, rnd(i, 5, 8) * 3, 0, 7); g.fill(); }
});
const pavingTexture = (THREE) => canvasTexture(THREE, 256, 256, (g) => {
  for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) { const r = rnd(i, j, 9); g.fillStyle = "#c9c5bb"; g.fillRect(i * 21.33, j * 21.33, 22, 22); g.fillStyle = r < 0.2 ? "#d5d1c7" : r < 0.5 ? "#dedbd2" : "#e6e3db"; g.fillRect(i * 21.33 + 0.8, j * 21.33 + 0.8, 20, 20); }
});
/*
 * The mural wall. The real artwork isn't copied: this is an invented pattern of bands, arcs and leaves in similar colors
 * (white, teal, orange, black, pink). Each shape is off balance on purpose, so no pair reads as eyes or a face.
 */
const muralTexture = (THREE) => canvasTexture(THREE, 1024, 256, (g) => {
  const W = "#f3f1ec", T = "#4fb3ad", O = "#e0673a", K = "#23262b", P = "#eeb0b4", D = "#2c7f80";
  g.fillStyle = W; g.fillRect(0, 0, 1024, 256);
  const wave = (color, y, amp, len, ph, h) => { g.fillStyle = color; g.beginPath(); g.moveTo(0, 256); for (let x = 0; x <= 1024; x += 8) g.lineTo(x, y + Math.sin(x / len + ph) * amp + Math.sin(x / len * 0.43 + ph * 2) * amp * 0.7); for (let x = 1024; x >= 0; x -= 8) g.lineTo(x, y + h + Math.sin(x / len + ph + 0.5) * amp + Math.sin(x / len * 0.43 + ph * 2) * amp * 0.7); g.closePath(); g.fill(); };
  const arch = (x, y, r, colors) => colors.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r * (1 - i * 0.24), Math.PI, 0); g.closePath(); g.fill(); });   // stacked half rounds
  const leaf = (x, y, l, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = c; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.5, -l * 0.34, l, 0); g.quadraticCurveTo(l * 0.5, l * 0.34, 0, 0); g.fill(); g.restore(); };
  wave(P, 150, 26, 120, 0.4, 70); wave(T, 196, 18, 90, 2.1, 80); wave(K, 238, 8, 70, 1.2, 40);
  arch(120, 206, 118, [K, W, O, P]); arch(395, 236, 150, [O, W, T, D]); arch(660, 200, 96, [T, K, P, W]); arch(905, 232, 136, [K, O, W, T]);
  for (const [x, y, l, a, c] of [[240, 120, 90, -1.1, D], [250, 128, 74, -0.4, T], [540, 110, 84, -2.2, K], [548, 112, 92, -1.3, O], [556, 118, 70, -0.5, P], [760, 130, 96, -1.7, D], [768, 134, 78, -0.8, T], [16, 80, 70, -0.6, O]]) leaf(x, y, l, a, c);
  g.strokeStyle = D; g.lineWidth = 7; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(300 + i * 16, 18); g.quadraticCurveTo(360 + i * 16, 60, 440 + i * 16, 16); g.stroke(); }
  g.fillStyle = "rgba(90,86,78,0.05)"; for (let i = 0; i < 26; i++) g.fillRect(rnd(i, 1, 4) * 1024, 0, 1 + rnd(i, 2, 4) * 3, 20 + rnd(i, 3, 4) * 90);   // faint rain marks
}, false);

export function buildWesterly740({ THREE, origin = WESTERLY_740_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "westerly-740-n-aberdeen";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);                                  // the turn is baked into the geometry below

  const mats = {}, bags = {};
  const mat = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...o }); m.name = `westerly-${name}`; mats[name] = m; bags[name] = []; };
  const see = { transparent: true, side: THREE.DoubleSide, depthWrite: false };
  mat("brick", 0xffffff, { map: brickTexture(THREE, [170, 120, 100]) });
  mat("frame", 0x373e43); mat("spandrel", 0x434b51); mat("slate", 0x646b70); mat("louver", 0x4d5459); mat("grid", 0xc9ced2);
  mat("cap", 0x74767a); mat("white", 0xeceae4); mat("gravel", 0xffffff, { map: speckle(THREE, 1500, ["#d8d0c2", "#cfc6b6", "#e0d9cc", "#d4ccbd"], 3) });
  mat("membrane", 0xe6e5e0); mat("stain", 0xcfccc3); mat("sedum", 0xffffff, { map: speckle(THREE, 900, ["#6b5740", "#786349", "#5e4c39", "#746843", "#7f6d4e", "#6b5f3f"], 9) });
  mat("paving", 0xffffff, { map: pavingTexture(THREE) }); mat("concrete", 0xc5c2b9); mat("mural", 0xffffff, { map: muralTexture(THREE) });
  mat("cover", 0x3a4046); mat("wood", 0x7f7c75); mat("walk", 0xbdbab2); mat("curb", 0xa9a69e); mat("soil", 0x5b4938); mat("unit", 0xd9dad6); mat("unitdark", 0x5f656a); mat("trunk", 0x64564a);

  // ---------- geometry helpers: every triangle goes in its material's bag ----------
  const V = (a) => new THREE.Vector3(...a);
  const quad = (m, a, b, c, d, uv) => {                          // a, b, c, d counter-clockwise from outside
    const n = V(b).sub(V(a)).cross(V(d).sub(V(a))).normalize();
    for (const i of [0, 1, 2, 0, 2, 3]) bags[m].push([[a, b, c, d][i], uv[i], n]);
  };
  // A wall from p to q (left to right, seen from outside): s along it, y up, d outward
  const wall = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]];
    return { L, e, n, at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], id: Math.round(p[0] * 31 + p[1] * 17 + q[0] * 7), turn: Math.atan2(-e[1], e[0]) };
  };
  const face = (m, w, s0, s1, y0, y1, d = 0) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) quad(m, w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1, d), w.at(s0, y1, d), [[s0 / 4, y0 / 4], [s1 / 4, y0 / 4], [s1 / 4, y1 / 4], [s0 / 4, y1 / 4]]); };
  const box = (m, w, s0, s1, y0, y1, d0, d1, skip = "") => {     // skip: faces left out (b back, d bottom, t top, l, r)
    const P = (s, y, d) => w.at(s, y, d), u = (a, b) => [[0, 0], [a / 4, 0], [a / 4, b / 4], [0, b / 4]], H = y1 - y0, S = s1 - s0, D = d1 - d0;
    face(m, w, s0, s1, y0, y1, d1);
    if (!skip.includes("b")) quad(m, P(s1, y0, d0), P(s0, y0, d0), P(s0, y1, d0), P(s1, y1, d0), u(S, H));
    if (!skip.includes("l")) quad(m, P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), u(D, H));
    if (!skip.includes("r")) quad(m, P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), u(D, H));
    if (!skip.includes("t")) quad(m, P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), u(S, D));
    if (!skip.includes("d")) quad(m, P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), u(S, D));
  };
  const flat = (m, pts, y, scale = 8) => {                       // a level polygon, seen from above
    for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([a, b]) => new THREE.Vector2(a, b)), [])) {
      const [a, b, c] = t.map((i) => pts[i]), up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0;
      for (const p of up ? [a, b, c] : [a, c, b]) bags[m].push([[p[0], y, p[1]], [p[0] / scale, p[1] / scale], new THREE.Vector3(0, 1, 0)]);
    }
  };
  const rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  const X = wall([0, 0], [1, 0]);                                // free boxes: s is u, d is v
  const block = (m, u0, u1, v0, v1, y0, y1, skip = "d") => box(m, X, u0, u1, y0, y1, v0, v1, skip);

  // ---------- glass: single panes as instances, in front of a dark backing ----------
  const panes = [], bars = [], rails = [], whites = [], darks = [], vents = [], shrubs = [], trees = [];
  const bar = (list, w, s0, s1, y0, y1, d0, d1) => list.push([w.at((s0 + s1) / 2, (y0 + y1) / 2, (d0 + d1) / 2), w.turn, s1 - s0, y1 - y0, d1 - d0]);
  const rail = (w, s0, s1, y0, y1, d) => rails.push([w.at((s0 + s1) / 2, (y0 + y1) / 2, d), w.turn, s1 - s0, y1 - y0]);
  /*
   * Calm glass: tones close together, each taking a painted reflection (the Development Map takes real shine off every
   * model): a sky that pales with height, with soft clouds that run on from pane to pane.
   */
  const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };
  const SKY_LOW = new THREE.Color(0x587783), SKY_HIGH = new THREE.Color(0x9dbccb), CLOUDS = new THREE.Color(0xd6e2e6);
  const DARK = [0x3a4c53, 0x40535a, 0x35474e, 0x455960], SHADE = [0x74807f, 0x6a7879], TOWER = [0x5b7480, 0x637d89, 0x546c78, 0x6b8591];
  const calm = (w, s, y, hex, k) => {
    const cloud = 0.65 * soft(s / 9 + y / 40, y / 9, 201 + w.id) + 0.35 * soft(s / 4, y / 4, 231 + w.id);
    return new THREE.Color(hex).lerp(SKY_LOW.clone().lerp(SKY_HIGH, Math.min(1, y / 40)).lerp(CLOUDS, 0.7 * Math.min(1, Math.max(0, (cloud - 0.48) / 0.25))), k);
  };
  const pane = (w, s0, s1, y0, y1, d, hex, k = 0.3) => panes.push({ w, s: (s0 + s1) / 2, y: (y0 + y1) / 2, d, W: s1 - s0, H: y1 - y0, color: calm(w, (s0 + s1) / 2, (y0 + y1) / 2, hex, k) });
  const pick = (a, r) => a[Math.floor(r * a.length)];
  const R = 0.3;                                                 // how far windows sit back in the brick
  // One window: sashes about a metre wide, each with a low vent light
  const sashes = (w, a, b, y0, y1, d, tones = DARK, k = 0.3) => {
    const n = Math.max(1, Math.round((b - a) / 0.98)), W = (b - a) / n, row = Math.round(y0), t = y0 + (y1 - y0) * 0.27, shut = rnd(w.id + Math.round(a), row, 1) < 0.13;
    for (let i = 0; i < n; i++) {
      const p = a + i * W + 0.05, q = a + (i + 1) * W - 0.05, z = rnd(w.id + Math.round(a) + i, row, 2);
      if (y1 - y0 > 1.8) { pane(w, p, q, y0 + 0.05, t - 0.04, d, pick(tones, rnd(i, row, w.id)), k); pane(w, p, q, t + 0.04, y1 - 0.05, d, pick(shut ? SHADE : tones, z), k); }
      else pane(w, p, q, y0 + 0.05, y1 - 0.05, d, pick(shut ? SHADE : tones, z), k);
    }
  };
  /*
   * A brick wall with openings [s0, s1, y0, y1, floors]: brick round them, brick reveals, a dark backing, the glass, and a
   * dark spandrel at each floor line a tall opening passes. Neighbouring slices with the same openings are joined.
   */
  const brickWall = (w, s0, s1, y0, y1, holes) => {
    const cuts = [...new Set([s0, s1, ...holes.flatMap((h) => [h[0], h[1]])])].sort((a, b) => a - b);
    for (let i = 0; i < cuts.length - 1; i++) {
      const a = cuts[i], b = cuts[i + 1], mid = (a + b) / 2; let y = y0;
      for (const h of holes.filter((o) => o[0] < mid && o[1] > mid).sort((p, q) => p[2] - q[2])) { face("brick", w, a, b, y, h[2]); y = h[3]; }
      face("brick", w, a, b, y, y1);
    }
    for (const [a, b, lo, hi, kind] of holes) {
      if (kind === "gate") continue;                             // drawn on its own, below
      const u = (p, q) => [[0, 0], [p / 4, 0], [p / 4, q / 4], [0, q / 4]], P = w.at;
      quad("brick", P(a, lo, 0), P(a, lo, -R), P(a, hi, -R), P(a, hi, 0), u(R, hi - lo)); quad("brick", P(b, lo, -R), P(b, lo, 0), P(b, hi, 0), P(b, hi, -R), u(R, hi - lo));
      quad("cap", P(a, lo, 0), P(b, lo, 0), P(b, lo, -R), P(a, lo, -R), u(b - a, R)); quad("brick", P(a, hi, -R), P(b, hi, -R), P(b, hi, 0), P(a, hi, 0), u(b - a, R));
      face("frame", w, a, b, lo, hi, -R);
      const at = F.filter((f) => f > lo + 0.6 && f < hi - 0.6), edge = [lo, ...at.flatMap((f) => [f - 0.42, f + 0.2]), hi];
      for (const f of at) { bar(darks, w, a, b, f - 0.42, f + 0.2, -R, -0.12); }   // spandrel, standing out from the glass
      for (let i = 0; i < edge.length; i += 2) sashes(w, a, b, edge[i], edge[i + 1], -R + 0.05);
    }
  };
  // Openings for one bay: full-height strip, or single windows with the top two joined; both have separate windows below
  const below = (a, b, base) => (base ? [[a, b, 6.65, 9.15], [a, b, 3.15, 5.7]] : []);
  const strip = (a, b, { base = true, top = 34.3, low = 10.2 } = {}) => [[a, b, low, top], ...below(a, b, base)];
  const single = (a, b, { base = true, from = 2 } = {}) => [[a, b, F[8] + 0.4, 34.3], ...F.slice(from, 8).map((f) => [a, b, f + 0.45, f + 2.55]), ...below(a, b, base)];
  // The top of a brick wall: a gray metal cap and the parapet's inner face
  const parapet = (w, s0, s1, inner = "white", y = PAR, floor = ROOF) => { box("cap", w, s0, s1, y, y + 0.14, -0.36, 0.05); const v = wall(w.at(s1, 0, -0.32).filter((_, i) => i !== 1), w.at(s0, 0, -0.32).filter((_, i) => i !== 1)); face(inner, v, 0, v.L, floor, y); };

  // ---------- the brick walls ----------
  const wAb = wall([AU, 0], [TU, 0]), wS = wall(og(MV), og(EV)), wMid = wall([MU, TV], [MU, MV]), wEnd = wall(og(EV), [NU, EV]);
  const wNotch = wall([NU, EV], [NU, NV]), wNotchN = wall([NU, NV], [IU, NV]), wCourt = wall([IU, NV], [IU, LV]), wLinkN = wall([IU, LV], [CU, LV]), wLink = wall([CU, LV], [CU, AV]);
  const wIn = wall([CU, AV], [SU, AV]), wStep = wall([SU, AV], [SU, SV]), wJog = wall([SU, SV], [AU, SV]), wEast = wall([AU, SV], [AU, 0]);
  const abCols = [[0.8, 3.6, 1], [6.5, 8.4, 0], [9.3, 11.3, 0], [12.7, 15.2, 1], [17.2, 19.2, 0], [20.1, 22.6, 1], [24.4, 26.9, 1], [27.8, 29.8, 0], [31.4, 33.4, 1], [34.3, 37.3, 1], [38.4, 40.5, 1], [42.1, 44, 1]];
  const LOBBY = [34.3, 40.5];                                    // the entrance on Aberdeen, assumed
  brickWall(wAb, 0, wAb.L, 0, PAR, [...abCols.flatMap(([a, b, s]) => { const o = (s ? strip : single)(a, b); return a >= LOBBY[0] && b <= LOBBY[1] ? o.slice(0, -1) : o; }),
    ...abCols.filter(([a]) => a > 4 && a < 31).map(([a, b]) => [a, b, 0.5, 2.2]), [LOBBY[0], LOBBY[1], 0.12, 5.1]]);
  brickWall(wS, 0, wS.L, 0, PAR, [single(0.95, 2.8), strip(4.7, 7.8), single(9.65, 11.55), strip(12.7, 15.8), strip(18.1, 23.45)].flat());
  brickWall(wMid, 0, wMid.L, SHOP, 31.95, [[1.6, 3.9], [5.6, 8], [9.8, 12.1], [14, 16.4]].flatMap(([a, b]) => [[a, b, 10.2, 30.85], [a, b, 6.65, 9.15]]));
  brickWall(wEnd, 0, wEnd.L, 0, PAR, [strip(0.8, 3.9), strip(5.7, 7.5), strip(9.3, 11.1).slice(0, 2), strip(12.9, 16).slice(0, 2), [[8.9, 16.3, 0, 5.6, "gate"]]].flat());
  brickWall(wNotch, 0, wNotch.L, POD, PAR, [[0.35, 1.5, 10.2, 34.3], ...F.slice(2).map((f) => [2.4, 5, f + 0.15, f + 2.6])]);
  brickWall(wNotchN, 0, wNotchN.L, POD, PAR, []);
  brickWall(wCourt, 0, wCourt.L, POD, PAR, [[2.4, 4.2], [6, 7.5], [8.6, 10], [11.3, 13.2], [14.6, 16.4]].flatMap(([a, b]) => [[a, b, 10.2, 34.3], [a, b, POD + 0.12, 9.5]]));
  brickWall(wLinkN, 0, wLinkN.L, 11.2, PAR, []); brickWall(wLink, 0, wLink.L, 11.2, PAR, [[1.6, 4.4, 12.95 + 0.35, 34.3]]);
  brickWall(wIn, 0, wIn.L, POD, PAR, [[0.35, 2.05], [3.3, 6.2], [7.75, 10.75], [12.1, 13.75], [16, 17.75], [20.2, 22.95], [25.6, 27.25]].flatMap(([a, b], i) => [[a, b, i ? 10.2 : 13.3, 34.3], ...(i > 1 ? [[a, b, POD + 0.12, 9.5]] : [])]));
  brickWall(wStep, 0, wStep.L, POD, PAR, [...F.slice(2).map((f) => [0.7, 3.2, f + 0.15, f + 2.6]), ...F.slice(2).map((f) => [4.1, 5, f + 0.45, f + 2.55])]);
  brickWall(wJog, 0, wJog.L, 0, PAR, []);
  brickWall(wEast, 0, wEast.L, 0, PAR, [...single(0.9, 2.5), ...F.slice(1).map((f) => [4.7, 5.5, f + 0.45, f + 2.55]), ...F.slice(2).map((f) => [6.6, 9.6, f + 0.15, f + 2.6]), [6.6, 9.6, 6.65, 9.15]]);
  for (const w of [wAb, wIn, wStep, wJog, wEast]) parapet(w, 0, w.L, "gravel");
  for (const w of [wS, wEnd, wNotch, wNotchN, wCourt, wLinkN]) parapet(w, 0, w.L); parapet(wLink, 0, wLink.L);
  for (const w of [wAb, wS, wEast]) box("cap", w, 0, w === wAb ? LOBBY[0] - 0.3 : w.L, 2.52, 2.72, 0, 0.06, "b");   // a stone course over the base

  // The garage and loading entrance under the Ogden wing's end: a dark recess with a rolling gate (drive-in seen in 2020)
  { const [a, b, h] = [8.9, 16.3, 5.58], d = -2.4; face("slate", wEnd, a, b, 0.02, h, d); quad("slate", wEnd.at(a, 0, 0), wEnd.at(a, 0, d), wEnd.at(a, h, d), wEnd.at(a, h, 0), [[0, 0], [1, 0], [1, 1], [0, 1]]); quad("slate", wEnd.at(b, 0, d), wEnd.at(b, 0, 0), wEnd.at(b, h, 0), wEnd.at(b, h, d), [[0, 0], [1, 0], [1, 1], [0, 1]]);
    quad("slate", wEnd.at(a, h, d), wEnd.at(b, h, d), wEnd.at(b, h, 0), wEnd.at(a, h, 0), [[0, 0], [1, 0], [1, 1], [0, 1]]);
    for (let i = 0; i < 15; i++) bar(bars, wEnd, a + 0.12, b - 0.12, 0.1 + i * 0.3, 0.36 + i * 0.3, d + 0.02, d + 0.07 + (i % 2) * 0.02); bar(darks, wEnd, a + 0.02, b - 0.02, 4.62, 4.9, d + 0.02, d + 0.35); }
  // Aberdeen's entrance: doors in dark frames under a pale canopy
  box("white", wAb, LOBBY[0] - 0.4, LOBBY[1] + 0.4, 3.35, 3.65, 0.02, 1.9);
  for (let i = 0; i <= 4; i++) bar(darks, wAb, LOBBY[0] + i * 1.525 - 0.05, LOBBY[0] + i * 1.525 + 0.05, 0.12, 5.1, -R, -0.1);

  // ---------- balconies: white-edged slabs with pale rails ----------
  const balcony = (w, s0, s1, depth) => { for (const f of F.slice(2)) {
    bar(whites, w, s0, s1, f - 0.2, f + 0.04, 0.02, depth); bar(whites, w, s0, s1, f + 1.08, f + 1.14, depth - 0.07, depth - 0.01);
    for (const s of [s0 + 0.03, s1 - 0.03]) bar(whites, w, s - 0.03, s + 0.03, f + 1.08, f + 1.14, 0.02, depth - 0.07);
    const n = 4; for (let i = 0; i <= n; i++) { const s = s0 + 0.04 + (s1 - s0 - 0.08) * i / n; bar(whites, w, s - 0.025, s + 0.025, f + 0.04, f + 1.08, depth - 0.07, depth - 0.02); }
    rail(w, s0 + 0.05, s1 - 0.05, f + 0.1, f + 1.06, depth - 0.045);
    for (const s of [s0, s1]) { const p = w.at(s, 0, 0.05), q = w.at(s, 0, depth - 0.08), k = wall([p[0], p[2]], [q[0], q[2]]); rail(k, 0, k.L, f + 0.1, f + 1.06, 0); }
  } };
  balcony(wNotch, 0.25, 5.6, 1.95); balcony(wStep, 0.3, 5.6, 1.75); balcony(wEast, 5.9, 11, 1.95);

  // ---------- the glass corner tower ----------
  const wTA = wall([TU, 0], [0, 0]), wTO = wall([0, 0], og(TV)), wTS = wall(og(TV), [TE, TV]), wTI = wall([TE, TV], [TU, 0]);
  const LINES = [0.12, F[0], F[1], ...F.slice(2), ROOF, TROOF - 0.42];
  const curtain = (w, s0, s1, lines, { end = true } = {}) => {
    face("frame", w, s0, s1, lines[0], lines[lines.length - 1], 0);
    const n = Math.max(1, Math.round((s1 - s0) / 1.1)), W = (s1 - s0) / n;
    for (let i = 0; i <= n; i++) if (end || (i && i < n)) { const s = Math.min(s1 - 0.05, Math.max(s0 + 0.05, s0 + i * W)), h = i % 2 ? 0.035 : 0.05; bar(bars, w, s - h, s + h, lines[0], lines[lines.length - 1], 0.01, 0.15); }
    for (let r = 0; r < lines.length; r++) {
      const y = lines[r], top = lines[r + 1]; bar(bars, w, s0, s1, y - 0.17, y + 0.17, 0.01, 0.19); if (!top) break;
      const lo = y + 0.17, hi = top - 0.17, t = lo + (hi - lo) * (hi - lo > 3.5 ? 0.5 : 0.28); bar(bars, w, s0, s1, t - 0.035, t + 0.035, 0.01, 0.12);
      for (let i = 0; i < n; i++) { const a = s0 + i * W + 0.05, b = s0 + (i + 1) * W - 0.05, shut = rnd(w.id + (i >> 1), r, 3) < 0.1; pane(w, a, b, lo, t - 0.035, 0.05, pick(TOWER, rnd(i, r, w.id)), 0.34); pane(w, a, b, t + 0.035, hi, 0.05, pick(shut ? SHADE : TOWER, rnd(i, r, w.id + 1)), 0.34); }
    }
  };
  curtain(wTO, 0, wTO.L, LINES);
  /* Aberdeen's side has a stack of recessed balconies between two glass bays, up to the main roof line */
  const LG = [4.3, 7.7], DP = 1.3, LO = LINES.slice(1, -1);
  curtain(wTA, 0, LG[0], LINES); curtain(wTA, LG[1], wTA.L, LINES); curtain(wTA, LG[0], LG[1], [LINES[0], F[0]], { end: false }); curtain(wTA, LG[0], LG[1], LINES.slice(-2), { end: false });
  { const P = wTA.at, u4 = [[0, 0], [1, 0], [1, 1], [0, 1]], y0 = F[0], y1 = ROOF; face("frame", wTA, LG[0], LG[1], y0, y1, -DP);
    quad("slate", P(LG[0], y0, 0), P(LG[0], y0, -DP), P(LG[0], y1, -DP), P(LG[0], y1, 0), u4); quad("slate", P(LG[1], y0, -DP), P(LG[1], y0, 0), P(LG[1], y1, 0), P(LG[1], y1, -DP), u4);
    for (let r = 0; r < LO.length; r++) { bar(bars, wTA, LG[0], LG[1], LO[r] - 0.17, LO[r] + 0.17, -DP + 0.01, 0.19); if (r === LO.length - 1) break; sashes(wTA, LG[0] + 0.05, LG[1] - 0.05, LO[r] + 0.2, LO[r + 1] - 0.25, -DP + 0.05, TOWER); rail(wTA, LG[0] + 0.05, LG[1] - 0.05, LO[r] + 0.2, LO[r] + 1.1, 0.06); bar(bars, wTA, LG[0], LG[1], LO[r] + 1.1, LO[r] + 1.16, 0.02, 0.09); } }
  curtain(wTS, 0, MU - og(TV)[0], [SHOP + 0.35, F[1], ...F.slice(2)], { end: false }); curtain(wTS, 0, HU - og(TV)[0], [F[9], ROOF, TROOF - 0.42], { end: false });
  face("slate", wTS, HU - og(TV)[0], wTS.L, PENT, TROOF - 0.2); face("grid", wTI, 0, wTI.L, ROOF, TROOF - 0.2);   // its sides above the roofs
  const tower = [[0, 0], og(TV), [TE, TV], [TU, 0]];
  flat("membrane", tower, TROOF); for (const w of [wTA, wTO, wTS, wTI]) box("white", w, 0, w.L, TROOF - 0.2, TROOF + 0.12, -0.3, 0.24);

  // ---------- Ogden's one-story shopfront, in front of the set-back middle ----------
  const wShop = wall(og(TV), og(MV)); face("frame", wShop, 0, wShop.L, 0, SHOP);
  for (let i = 0; i < 9; i++) { const W = wShop.L / 9, a = i * W + 0.09, b = (i + 1) * W - 0.09; pane(wShop, a, b, 0.35, 3.05, 0.04, pick(TOWER, rnd(i, 3, 3)), 0.3); pane(wShop, a, b, 3.15, 4.2, 0.04, pick(TOWER, rnd(i, 4, 3)), 0.3); bar(bars, wShop, i * W - 0.05 + (i ? 0 : 0.05), i * W + 0.05, 0, 4.32, 0.01, 0.12); }
  box("white", wShop, 0.06, wShop.L, 4.35, SHOP + 0.12, 0, 1.3, "b"); flat("membrane", [og(TV), og(MV), [MU, TV]], SHOP + 0.06);

  // ---------- roofs ----------
  const wHi = wall([HU, TV], [HU, 33.7]), wHiN = wall([HU, MV], og(MV)), wPS = wall([HU, 33.7], [CU, 33.7]), wPE = wall([CU, 33.7], [CU, 8]), wPN = wall([CU, 8], [11.82, 8]);
  flat("gravel", [[CU, 0], [AU, 0], [AU, SV], [SU, SV], [SU, AV], [CU, AV]], ROOF); flat("gravel", [[TU, 0], [CU, 0], [CU, 1], [TU + 0.18, 1]], ROOF); parapet(wall([CU, 0], [TU, 0]), 0, 0.001);
  flat("membrane", [og(MV), og(EV), [NU, EV], [NU, NV], [IU, NV], [IU, LV], [CU, LV], [CU, 33.7], [HU, 33.7], [HU, MV]], ROOF);
  flat("membrane", [[HU, TV], [TE, TV], [11.82, 8], [CU, 8], [CU, 15.5], [15.2, 15.5], [15.2, 33.7], [HU, 33.7]], PENT);
  // The top floor's terrace on Ogden, its dark metal wall and four windows
  flat("paving", [[MU, TV], [MU, MV], [HU, MV], [HU, TV]], 31.3); parapet(wMid, 0, wMid.L, "white", 31.95, 31.3); rail(wMid, 0, wMid.L, 32.1, 32.9, -0.18); bar(bars, wMid, 0, wMid.L, 32.9, 32.95, -0.21, -0.15);
  face("slate", wHi, 0, MV - TV, 31.3, PENT + 0.3); face("slate", wHi, MV - TV, wHi.L, ROOF, PENT + 0.3);
  for (const [a, b] of [[1.6, 3.9], [5.6, 8], [9.8, 12.1], [14, 16.4]]) { bar(darks, wHi, a - 0.1, b + 0.1, 31.42, 34.4, 0.01, 0.07); sashes(wHi, a, b, 31.5, 34.3, 0.1); }
  for (let i = 1; i < 12; i++) bar(darks, wHi, i * 1.86 - 0.02, i * 1.86 + 0.02, 34.6, PENT + 0.26, 0.005, 0.035);   // panel joints
  brickWall(wHiN, 0, wHiN.L, 31.3, PAR, []); parapet(wHiN, 0, wHiN.L);
  face("slate", wPS, 0, 9.1, ROOF, PENT + 0.3); face("slate", wPE, 18.2, wPE.L, ROOF, PENT + 0.3); face("slate", wPN, 0, wPN.L, 33, PENT + 0.3);
  for (const [w, a, b] of [[wHi, 0, wHi.L], [wPS, 0, 9], [wPE, 18.2, wPE.L], [wPN, 0, wPN.L]]) { box("cap", w, a, b, PENT + 0.3, PENT + 0.42, -0.3, 0.05); const p = w.at(b, 0, -0.26), q = w.at(a, 0, -0.26), k = wall([p[0], p[2]], [q[0], q[2]]); face("white", k, 0, k.L, PENT, PENT + 0.3); }
  // The dark screen round the machines, open to the sky; louver blades outside, posts inside
  const SE = CU - 0.38, sc = [[15.2, 15.5], [15.2, 33.7], [SE, 33.7], [SE, 15.5]];   // its east side stands just behind the court parapet
  sc.forEach((p, i) => { const w = wall(p, sc[(i + 1) % 4]), y0 = i === 0 || i === 3 ? PENT : ROOF; box("louver", w, 0, w.L, y0, SCREEN, -0.16, 0, "d"); const n = Math.floor((SCREEN - y0 - 0.2) / 0.42);
    for (let k = 0; k < n; k++) bar(darks, w, 0.03, w.L - 0.03, y0 + 0.36 + k * 0.42, y0 + 0.46 + k * 0.42, 0.005, 0.07);
    const inner = wall(w.at(w.L, 0, -0.16).filter((_, j) => j !== 1), w.at(0, 0, -0.16).filter((_, j) => j !== 1)); if (y0 === PENT) face("louver", inner, 0, inner.L, MECH, PENT); else face("louver", inner, 0, inner.L, MECH, ROOF + 0.7);
    for (let k = 1; k < w.L / 2.4; k++) bar(bars, inner, k * 2.4, k * 2.4 + 0.08, MECH, SCREEN - 0.1, 0.01, 0.12); });
  flat("membrane", rect(15.2, CU, 15.5, 33.7), MECH); for (const v of [21.5, 27.5]) block("louver", 15.4, CU - 0.2, v - 0.06, v + 0.06, SCREEN - 0.35, SCREEN - 0.1, "");
  block("unit", 17.2, 21.6, 18.2, 24.6, MECH + 0.3, 39, ""); block("unitdark", 17.4, 21.4, 18.4, 24.4, MECH, MECH + 0.3, "dt"); block("unitdark", 18, 21, 28, 32.4, MECH, 40.2);
  for (const v of [29.1, 31.3]) vents.push([19.5, 40.3, v, 0.95, 0.25, 1]); for (const u of [18.3, 19.4, 20.5]) for (const v of [22.2, 23.4]) vents.push([u, 39.05, v, 0.42, 0.12, 1]);
  // Elevator box, the rooftop unit beside the tower, and vents
  block("unit", 17, CU - 0.3, 11.6, 15.2, PENT, 41.2); block("cap", 16.9, CU - 0.2, 11.5, 15.3, 41.2, 41.32); block("unitdark", 11.4, 13.1, 12.6, 15.5, PENT, 41.2);
  for (let i = 0; i < 9; i++) vents.push([8 + rnd(i, 1, 21) * 6, PENT + 0.35, 17.5 + i * 1.7, 0.16 + rnd(i, 2, 21) * 0.2, 0.7, 0]);
  for (let i = 0; i < 7; i++) vents.push([12 + rnd(i, 1, 22) * 8, ROOF + 0.4, 37 + i * 1.9, 0.18 + rnd(i, 2, 22) * 0.25, 0.8, 0]);
  for (let i = 0; i < 6; i++) vents.push([46.5 + rnd(i, 1, 23) * 6, ROOF + 0.25, 1.6 + i * 1.5, 0.12, 0.5, 0]);
  const blot = (cx, cv, r, y, id) => flat("stain", Array.from({ length: 11 }, (_, i) => { const a = i * Math.PI * 2 / 11, k = r * (0.65 + 0.6 * rnd(id, i, 31)); return [cx + Math.cos(a) * k * 1.4, cv + Math.sin(a) * k]; }), y);
  blot(16, 39.5, 2.3, ROOF + 0.03, 1); blot(13.6, 43.8, 1.5, ROOF + 0.03, 2); blot(20.6, 47.5, 1.2, ROOF + 0.03, 3); blot(10.4, 25, 1.2, PENT + 0.03, 4); blot(6, 5.6, 1.4, TROOF + 0.03, 5);
  // The low roof beside the tower, and the sunken deck on Aberdeen under its open frame
  flat("membrane", [[10.6, 1], [16.5, 1], [16.5, 8], [11.82, 8]], 38); face("slate", wall([16.5, 1], [10.6, 1]), 0, 5.9, ROOF, 38); face("slate", wall([16.5, 8], [16.5, 1]), 0, 7, 33, 38);
  flat("paving", rect(16.5, CU, 1, 8), 33); face("white", wall([16.5, 1], [CU, 1]), 0, 6.9, 33, ROOF); face("white", wall([CU, 1], [CU, 8]), 0, 0.001, 33, ROOF); quad("white", [CU, 33, 8], [CU, 33, 1], [CU, ROOF, 1], [CU, ROOF, 8], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  for (let i = 0; i <= 14; i++) bar(bars, X, 16.55 + i * 0.482, 16.63 + i * 0.482, 36.3, 36.45, 1, 8); for (const v of [1.05, 4.5, 7.8]) bar(bars, X, 16.5, CU, 36.15, 36.3, v, v + 0.12);
  // The planted roof with its two pale strips, and the stair house
  block("white", 26, 42.5, 2.5, 16.2, ROOF, ROOF + 0.22); flat("sedum", rect(26.2, 42.3, 2.7, 16), ROOF + 0.26, 7);
  for (const v of [10.9, 13.9]) block("white", 30.6, 42, v, v + 1.35, ROOF + 0.26, ROOF + 0.36);
  for (let i = 0; i < 60; i++) { const u = 27 + rnd(i, 1, 41) * 14, v = 3.4 + rnd(i, 2, 41) * 6.8; if (u > 41 && v < 11) continue; shrubs.push([u, ROOF + 0.27, v, 0.3 + rnd(i, 3, 41) * 0.55, 0.1 + rnd(i, 4, 41) * 0.12, i, 1]); }
  block("unit", 42.7, 45.8, 3.4, 10, ROOF, 39.5); block("cap", 42.6, 45.9, 3.3, 10.1, 39.5, 39.62); block("slate", 43.6, 44.6, 10, 10.04, ROOF + 0.05, 38); for (const [u, v] of [[47.6, 7.5], [48.8, 13], [25, 17]]) block("unit", u, u + 1.1, v, v + 0.9, ROOF, ROOF + 0.9);

  // ---------- the podium: mural wall, terrace, pool ----------
  const wMu = wall([NU, EV], PE), wPo = wall(PE, PN), LM = wMu.L, C = (s, d) => { const p = wMu.at(s, 0, -d); return [p[0], p[2]]; };
  quad("mural", wMu.at(0, 0, 0), wMu.at(LM, 0, 0), wMu.at(LM, PODTOP, 0), wMu.at(0, PODTOP, 0), [[0, 0], [1, 0], [1, 1], [0, 1]]); face("concrete", wPo, 0, wPo.L, 0, PODTOP);
  for (const w of [wMu, wPo]) { box("white", w, 0, w.L, PODTOP, PODTOP + 0.12, -0.3, 0.05); const p = w.at(w.L, 0, -0.25), q = w.at(0, 0, -0.25), k = wall([p[0], p[2]], [q[0], q[2]]); face("white", k, 0, k.L, POD, PODTOP); rail(w, 0.3, w.L - 0.3, PODTOP + 0.15, PODTOP + 0.85, -0.12); bar(whites, w, 0.3, w.L - 0.3, PODTOP + 0.85, PODTOP + 0.9, -0.15, -0.09); }
  flat("paving", [[NU, EV], [NU, NV], [IU, NV], [IU, AV], [SU, AV], [SU, SV], PN, PE], POD);
  const deck = (m, s0, s1, d0, d1, y0, y1, skip = "d") => box(m, wMu, s0, s1, y0, y1, -d1, -d0, skip);
  deck("white", 16.6, 30.8, 1.8, 8.3, POD, POD + 0.12); deck("cover", 17.2, 30.2, 2.4, 7.7, POD + 0.12, POD + 0.17); for (let i = 1; i < 9; i++) bar(darks, wMu, 17.2 + i * 1.44, 17.24 + i * 1.44, POD + 0.15, POD + 0.2, -7.6, -2.5);   // the pool under its cover
  deck("white", 32.1, 35.3, 3, 6, POD, POD + 0.35); deck("cover", 32.4, 35, 3.3, 5.7, POD + 0.35, POD + 0.4);   // the spa
  // Slatted shade frames: two by the Aberdeen wing, one by the pool
  const shade = (p, q, depth) => { const w = wall(p, q), H = 10.3; for (const s of [0.1, w.L / 2, w.L - 0.1]) for (const d of [-0.1, -depth + 0.1]) bar(darks, w, s - 0.08, s + 0.08, POD, H - 0.2, d - 0.08, d + 0.08);
    for (const d of [-0.2, -depth]) bar(darks, w, 0, w.L, H - 0.25, H - 0.03, d, d + 0.2); const n = Math.round(w.L / 0.36); for (let i = 0; i < n; i++) box("wood", w, (i + 0.25) * w.L / n, (i + 0.8) * w.L / n, H - 0.03, H + 0.1, -depth - 0.2, 0.2, ""); };
  shade([32.6, 24], [36.5, 24], 3.2); shade([32.6, 31], [36.5, 31], 4.8); shade(C(9.2, 1.5), C(15.8, 1.5), 3);
  // Planting beds: along the Aberdeen wing, along the Ogden wing, and the wide bed at the east tip
  const bed = (pts, y = POD + 0.4) => { pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], w = wall(p, q); face("white", w, 0, w.L, POD, y + 0.06); }); flat("soil", pts, y); };
  bed([[39.4, 20.15], [39.4, 21.7], [50.4, 21.7], [50.4, 20.15]]); bed([[27.3, 33], [27.3, 43], [28.6, 43], [28.6, 33]]); bed([[51.9, 11.8], [51.9, 22.2], [55.2, 26.4], [61.5, 21], [53.9, 12.2]]);
  for (let i = 0; i < 22; i++) shrubs.push([40 + i * 0.47, POD + 0.4, 20.6 + rnd(i, 1, 51) * 0.7, 0.32 + rnd(i, 2, 51) * 0.2, 0.4 + rnd(i, 3, 51) * 0.5, i, 0]);
  for (let i = 0; i < 18; i++) shrubs.push([27.95, POD + 0.4, 33.5 + i * 0.53, 0.35 + rnd(i, 2, 52) * 0.2, 0.4 + rnd(i, 3, 52) * 0.4, i, 0]);
  for (let i = 0; i < 26; i++) { const v = 14 + rnd(i, 1, 53) * 9, u = 52.6 + rnd(i, 2, 53) * Math.max(0.3, (v - 12) * 0.8 - 1); shrubs.push([Math.min(u, 59), POD + 0.4, v, 0.4 + rnd(i, 3, 53) * 0.35, 0.4 + rnd(i, 4, 53) * 0.6, i, 0]); }
  // Loungers along the pool, and tables under the frames
  for (let i = 0; i < 9; i++) { const s = 17.6 + i * 1.42; deck("white", s, s + 0.65, 8.9, 10.5, POD + 0.22, POD + 0.32, ""); deck("white", s, s + 0.65, 10.5, 10.62, POD + 0.22, POD + 0.85, ""); deck("unitdark", s + 0.05, s + 0.6, 9.05, 10.4, POD, POD + 0.22, "dt"); }
  for (const [u, v] of [[34.5, 22.4], [34.5, 27.6], [34.5, 29.8]]) { block("wood", u - 1, u + 1, v - 0.4, v + 0.4, POD + 0.68, POD + 0.76, ""); for (const k of [-0.7, 0.7]) block("unitdark", u + k - 0.05, u + k + 0.05, v - 0.3, v + 0.3, POD, POD + 0.68, "dt"); for (const k of [-0.8, 0.8]) block("wood", u - 1, u + 1, v + k - 0.15, v + k + 0.15, POD, POD + 0.44); }
  // The one-story link in the angle of the L
  brickWall(wall([IU + 0.05, LV + 0.02], [IU + 0.05, AV]), 0, LV + 0.02 - AV, POD, 11.2, [[0.6, 3.1, POD + 0.12, 10.4], [3.6, 6.1, POD + 0.12, 10.4]]);
  flat("membrane", rect(CU, IU + 0.05, AV, LV), 11.2); box("white", wall([IU + 0.05, LV], [IU + 0.05, AV]), 0, LV - AV, 11.2, 11.45, -0.3, 0.06);

  // ---------- sidewalks, curbs, planters and street trees ----------
  const WALK = 0.12, N = og(-4.2, 4.9), SW = og(54.2, 4.9);
  flat("walk", [N, SW, [26.4, 54.2], [NU, EV], og(EV), og(0), [AU, 0], [57.6, 0], [57.6, -4.2]], WALK, 4); flat("walk", [[AU, 0], [AU, SV], PN, [57.6, 15.5], [57.6, 0]], WALK, 4);
  flat("curb", [[26.4, 54.2], [63.6, 21.6], [57.6, 13], [57.6, 15.5], PE, [NU, EV]], 0.1, 4);
  for (const [p, q] of [[N, SW], [[57.6, -4.2], N], [SW, [26.4, 54.2]], [[26.4, 54.2], [63.6, 21.6]], [[57.6, 13], [57.6, -4.2]]]) { const w = wall(p, q); box("curb", w, 0, w.L, 0, WALK + 0.03, -0.18, 0, "d"); }
  const wOg = wall(og(0), og(EV));
  for (let i = 1; i < 18; i++) { const s = i * 3; bar(darks, wOg, s - 0.02, s + 0.02, WALK + 0.004, WALK + 0.012, 0.1, 4.6); if (i * 3 < 57) bar(darks, wall([AU, 0], [0, 0]), s - 0.02, s + 0.02, WALK + 0.004, WALK + 0.012, 0.1, 4); }   // paving joints
  for (const v of [8.5, 16, 24, 35.5, 43]) trees.push([...og(v, 3), 0.1542]); for (const u of [16, 24, 31.5, 39.5, 47.5]) trees.push([u, -2.9, 9]);   // where the LiDAR has them, but the last on Aberdeen
  for (const [u, v, k] of trees) { const p = k === 9 ? [u + 1.1, v] : og(v - 1.1, 3), q = k === 9 ? [u - 1.1, v] : og(v + 1.1, 3), w = wall(p, q); box("curb", w, 0, w.L, WALK, 0.24, -0.62, 0.62, "d"); const z = [w.at(0.1, 0, 0.52), w.at(w.L - 0.1, 0, 0.52), w.at(w.L - 0.1, 0, -0.52), w.at(0.1, 0, -0.52)].map((o) => [o[0], o[2]]); flat("soil", z, 0.27); }

  // ---------- put it together ----------
  const CT = Math.cos(TURN), ST = Math.sin(TURN);
  for (const [name, bag] of Object.entries(bags)) {
    if (!bag.length) continue;
    const g = new THREE.BufferGeometry(), p = new Float32Array(bag.length * 3), n = new Float32Array(bag.length * 3), t = new Float32Array(bag.length * 2);
    bag.forEach(([a, uv, m], i) => { const [x, z] = inFrame([a[0], a[2]]); p.set([x, a[1], z], i * 3); n.set([m.x * CT - m.z * ST, m.y, m.x * ST + m.z * CT], i * 3); t.set(uv, i * 2); });
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); g.setAttribute("uv", new THREE.BufferAttribute(t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = `westerly-${name}`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  const instances = (name, geo, m, list, place, tint) => {
    if (!list.length) return;
    const mesh = new THREE.InstancedMesh(geo, m, list.length); mesh.name = `westerly-${name}`;
    list.forEach((o, i) => { const [pos, turn, size] = place(o, i), [x, z] = inFrame([pos[0], pos[2]]); mesh.setMatrixAt(i, M.compose(new THREE.Vector3(x, pos[1], z), Q.setFromAxisAngle(UP, turn - TURN), V(size))); if (tint) mesh.setColorAt(i, col.set(tint(o, i))); });
    mesh.castShadow = name !== "panes" && !m.transparent; mesh.receiveShadow = true; mesh.computeBoundingSphere?.(); root.add(mesh);
  };
  const plain = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o }); m.name = `westerly-${name}`; return m; };
  const sheet = new THREE.PlaneGeometry(1, 1), cube = new THREE.BoxGeometry(1, 1, 1), stick = ([p, r, a, b, c]) => [p, r, [a, b, c]];
  instances("panes", sheet, plain("panes", 0xffffff), panes, (o) => [o.w.at(o.s, o.y, o.d), o.w.turn, [o.W, o.H, 1]], (o) => o.color);
  instances("rails", sheet, plain("rails", 0xb4bbbd, { ...see, opacity: 0.32 }), rails, ([p, r, a, b]) => [p, r, [a, b, 1]]);
  instances("grid-bars", cube, mats.grid, bars, stick); instances("dark-bars", cube, mats.spandrel, darks, stick); instances("balconies", cube, mats.white, whites, stick);
  instances("vents", new THREE.CylinderGeometry(1, 1, 1, 10), plain("vents", 0xffffff), vents, ([x, y, z, r, h]) => [[x, y, z], 0, [r, h, r]], (o) => (o[5] ? 0x4c5257 : 0xc4c7c6));
  const crown = new THREE.IcosahedronGeometry(1, 1), leaf = plain("leaf", 0xffffff), tufts = [];
  instances("shrubs", new THREE.IcosahedronGeometry(1, 0), leaf, shrubs, ([x, y, z, r, h, i]) => [[x, y + h * 0.4, z], i, [r, h, r]], ([, , , , , i, dry]) => pick(dry ? [0x83774b, 0x726a3f, 0x8a7a55] : [0x66794a, 0x75834f, 0x5a6e42, 0x8a8a58], rnd(i, 6)));
  instances("trunks", new THREE.CylinderGeometry(0.07, 0.12, 1, 6), mats.trunk, trees, ([u, v]) => [[u, 1.5, v], 0, [1, 2.6, 1]]);
  trees.forEach(([u, v], i) => { for (let k = 0; k < 4; k++) { const a = k * 2.1 + i, r = k ? 0.75 : 0, s = (k ? 0.8 : 1.1) * (0.85 + 0.3 * rnd(i, k)); tufts.push([u + Math.cos(a) * r, 3.3 + (k ? rnd(i, k, 2) * 0.8 : 0.6), v + Math.sin(a) * r, s, i * 4 + k]); } });
  instances("leaves", crown, leaf, tufts, ([x, y, z, s, i]) => [[x, y, z], i, [s, s * 1.15, s]], ([, , , , i]) => pick([0x5f7d43, 0x6b8a4c, 0x557239, 0x748f55], rnd(i, 5)));
  return root;
}
