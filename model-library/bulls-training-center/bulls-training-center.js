/*
 * Advocate Center, the Chicago Bulls' training center, 15 S Wood St, Chicago (360 Architecture, 2014), and the small
 * building east of it. Drawn as it stands, in summer, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 181.15 m NAVD88 (2022 LiDAR, Madison St).
 *
 * Measured (refs/measurements.json): the roof edges in plan and the roof heights (2022 LiDAR, about 0.3 m), the steps of
 *   the sawtooth and the small building's notch (OpenStreetMap), parapets (the 2013 drawings), street trees (LiDAR, 1 m).
 * Scaled off photos, good to about 0.5 m: the 0.61 m panel courses, the boxes' underside, the tall windows, the wood band,
 *   the glass zones on Madison, the terrace, planting strips, rooftop unit and chiller yard.
 * Assumed: panel lengths, tones, curbs, most doors, planting, furniture. The whole list, and every source, is in
 *   bulls-training-center.md. No signs or logos are drawn, on purpose.
 * About 24,800 triangles and 16 materials.
 */
export const BULLS_TRAINING_CENTER_CENTRE = [-87.6711, 41.88102];
const KZ = 111070, KX = 111320 * Math.cos(BULLS_TRAINING_CENTER_CENTRE[1] * Math.PI / 180);
// OpenStreetMap outlines this model replaces (ways 325930649 and 554566682), in metres round the centre
const OSM = {
  325930649: [[-41.34, -28.16], [36.29, -29.37], [36.95, 12.55], [25.75, 12.73], [25.88, 20.89], [23.31, 20.93], [23.46, 30.2], [-39.52, 31.2], [-39.8, 22.13], [-41.62, 22.27], [-43.54, 12.31], [-41.79, 12.34], [-43.65, 2.65], [-42.16, 2.57], [-44.02, -7.21], [-42.42, -7.33], [-44.14, -17.23], [-41.02, -17.54]],
  554566682: [[51.36, -29.59], [72.68, -29.98], [73.06, -9.1], [57.96, -8.83], [57.8, -17.45], [51.59, -17.34]],
};
// The ground: the building's own walks out to the curbs of Madison and Wood, and the service court. No parking lots.
const SITE = [[-47.2, -35.3], [-47.2, 38.2], [33, 38.2], [33, 29.6], [41, 29.6], [41, 25.4], [38.4, 25.4], [38.4, -2.4], [76, -2.4], [76, -35.3]];

const shift = (o) => [(BULLS_TRAINING_CENTER_CENTRE[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - BULLS_TRAINING_CENTER_CENTRE[1]) * KZ];
const ring = (r, o) => { const [ox, oz] = shift(o); return [...r, r[0]].flatMap(([x, z]) => [x + ox, z + oz]); };
// [W, S, E, N], with a margin of 1.4 m for the street trees' crowns
export const BULLS_TRAINING_CENTER_BBOX = [BULLS_TRAINING_CENTER_CENTRE[0] - 48.6 / KX, BULLS_TRAINING_CENTER_CENTRE[1] - 39.6 / KZ, BULLS_TRAINING_CENTER_CENTRE[0] + 77.4 / KX, BULLS_TRAINING_CENTER_CENTRE[1] + 36.7 / KZ].map((v) => +v.toFixed(6));
// The ground the model covers, as one flat closed ring [x0, z0, x1, z1, ..., x0, z0] round origin
export function bullsTrainingCenterSite(origin = BULLS_TRAINING_CENTER_CENTRE) { return [ring(SITE, origin)]; }
// For the map's `replaces`: the OpenStreetMap buildings this model stands for
export function bullsTrainingCenterBuildingFootprints(origin = BULLS_TRAINING_CENTER_CENTRE) { return Object.values(OSM).map((r) => ring(r, origin)); }

// Repeatable values 0-1 from whole numbers, and smooth noise made from them
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const soft = (x, y, k) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, k); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };

// ---------- heights and plan ----------
const G = 0.12;                                          // the walks' surface: a curb above the map's flat ground
const BASE = 0.55, WOOD0 = 0.77, WOOD1 = 2.4, SOFFIT = 4.1;   // concrete base; wood band; underside of the boxes
const WING = 4.9, WING_TOP = 5.25, LOWR = 9.4, LOW_TOP = 9.75, COURT = 12.9, COURT_TOP = 13.35, SCREEN = 12.6, SMALL = 5.05, SMALL_TOP = 5.4;
const N = -29.2, S = 30.4, CN = -17.5, CS = 22.1, CE = 4.35, ROOT = -40.9, TIP = -42.6, EAST = 15, BAY = 24.4, BAYN = 20.9, WE = 36.9, WS = 13.1, WX = 25.8;
const STEPS = [CN, -7.3, 2.6, 12.3, CS];                 // the four boxes, north to south

export function buildBullsTrainingCenter({ THREE, origin = BULLS_TRAINING_CENTER_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "bulls-training-center";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);

  // ---------- textures, all painted here ----------
  const canvas = (w, h, draw, repeat = true) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const css = (rgb, k) => `rgb(${rgb.map((v) => Math.round(Math.max(0, Math.min(255, v * k)))).join(",")})`;
  /*
   * Metal panels, 7.32 x 4.88 m a tile: eight 0.61 m courses, two panel lengths, thin dark joints. Each panel has its own
   * slight tone and a soft light band along its upper half, so the wall reads as metal without any shine.
   */
  const panels = (rgb, joint, vary) => canvas(1024, 1024, (g, w, h) => {
    const cols = [0, 0.5, 1];
    for (let r = 0; r < 8; r++) for (let i = 0; i < 2; i++) {
      const x = cols[i] * w, W = (cols[i + 1] - cols[i]) * w, y = r * h / 8, H = h / 8, k = 1 + (rnd(r, i, 21) - 0.5) * vary, f = g.createLinearGradient(0, y, 0, y + H);
      f.addColorStop(0, css(rgb, k * 1.015)); f.addColorStop(0.45, css(rgb, k)); f.addColorStop(1, css(rgb, k * 0.98)); g.fillStyle = f; g.fillRect(x, y, W, H);
      const s = g.createLinearGradient(x, 0, x + W, 0); s.addColorStop(0, "rgba(255,255,255,0)"); s.addColorStop(0.3 + 0.4 * rnd(r, i, 5), "rgba(255,255,255,0.07)"); s.addColorStop(1, "rgba(20,24,30,0.05)"); g.fillStyle = s; g.fillRect(x, y, W, H);
    }
    g.fillStyle = joint; for (let r = 0; r < 8; r++) g.fillRect(0, r * h / 8, w, 4); for (let i = 0; i < 2; i++) g.fillRect(cols[i] * w, 0, 3, h);
  });
  const ribbed = (rgb) => canvas(256, 256, (g) => { for (let i = 0; i < 16; i++) { const f = g.createLinearGradient(0, i * 16, 0, i * 16 + 16); f.addColorStop(0, css(rgb, 1.08)); f.addColorStop(0.6, css(rgb, 0.96)); f.addColorStop(0.85, css(rgb, 0.62)); f.addColorStop(1, css(rgb, 0.9)); g.fillStyle = f; g.fillRect(0, i * 16, 256, 16); } });
  // Wood composite: long boards in rust browns, 4 x 2 m a tile
  const boards = (rgb, vary) => canvas(512, 256, (g) => { for (let r = 0; r < 12; r++) { let x = -rnd(r, 3) * 200; for (let i = 0; x < 512; i++) { const L = 170 + rnd(r, i, 4) * 170; g.fillStyle = css(rgb, 1 + (rnd(r, i, 6) - 0.5) * vary); g.fillRect(x, r * 21.34, L - 1, 20.4); for (let k = 0; k < 3; k++) { g.fillStyle = "rgba(40,14,4,0.09)"; g.fillRect(x, r * 21.34 + rnd(r, i, 30 + k) * 18, L, 1.4); } x += L; } } });
  const sedum = canvas(1024, 1024, (g, w, h) => {      // 12 x 12 m a tile: mats of sedum in summer, a few rusty and yellow patches
    g.fillStyle = "#6f8a3e"; g.fillRect(0, 0, w, h); const c = ["#5d7a34", "#7f9a45", "#8fa84d", "#66823a", "#4f6b30", "#a0a552", "#8c7a48"];
    for (let i = 0; i < 260; i++) { g.globalAlpha = 0.16; g.fillStyle = c[Math.floor(rnd(i, 1, 40) * 7)]; g.beginPath(); g.ellipse(70 + rnd(i, 2, 40) * 884, 70 + rnd(i, 3, 40) * 884, 24 + rnd(i, 4, 40) * 42, 18 + rnd(i, 5, 40) * 34, i, 0, 7); g.fill(); }
    g.globalAlpha = 0.6; for (let i = 0; i < 9000; i++) { g.fillStyle = c[Math.floor(rnd(i, 6, 41) ** 1.3 * 7)]; g.fillRect(rnd(i, 7, 41) * w, rnd(i, 8, 41) * h, 5, 5); } g.globalAlpha = 1;
  });
  const paving = canvas(512, 512, (g) => { g.fillStyle = "#8f8a80"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = css([190, 184, 172], 1 + (rnd(i, j, 50) - 0.5) * 0.07); g.fillRect(i * 128 + 1, j * 128 + 1, 126, 126); } for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(70,62,50,0.022)"; g.beginPath(); g.arc(40 + rnd(i, 51) * 430, 40 + rnd(i, 52) * 430, 8 + rnd(i, 53) * 26, 0, 7); g.fill(); } });
  // White roof membrane, 12 m a tile: faint sheet seams and light grime
  const membrane = canvas(512, 512, (g) => { g.fillStyle = "#e6e4de"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(110,98,78,${0.02 + 0.025 * rnd(i, 60)})`; g.beginPath(); g.ellipse(70 + rnd(i, 61) * 370, 70 + rnd(i, 62) * 370, 15 + rnd(i, 63) * 50, 8 + rnd(i, 64) * 30, i, 0, 7); g.fill(); } g.fillStyle = "rgba(120,116,106,0.28)"; for (let i = 0; i < 6; i++) g.fillRect(0, i * 85.33, 512, 1.5); });
  // The court roof in one picture: sheets, the two seams, and the brown grime that gathers along its edges and corners
  const courtMap = canvas(1024, 1024, (g, w, h) => {
    g.fillStyle = "#edebe6"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(120,118,112,0.16)"; for (let i = 1; i < 24; i++) g.fillRect(i * w / 24, 0, 1.6, h); for (let i = 1; i < 14; i++) g.fillRect(0, i * h / 14, w, 1.6);
    for (let i = 0; i < 420; i++) { const e = i % 4, t = rnd(i, 70), d = rnd(i, 71) ** 2.4 * 95, corner = Math.min(t, 1 - t) < 0.2 ? 1.5 : 0.8, [x, y] = e === 0 ? [t * w, d] : e === 1 ? [t * w, h - d] : e === 2 ? [d, t * h] : [w - d, t * h]; g.fillStyle = `rgba(116,96,66,${0.05 * corner})`; g.beginPath(); g.ellipse(x, y, 10 + rnd(i, 72) * 34, 6 + rnd(i, 73) * 16, e > 1 ? 1.57 : 0, 0, 7); g.fill(); }
  }, false);

  // ---------- materials ----------
  const mats = {}, bags = {};
  const mat = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, vertexColors: true, ...o }); m.name = `bulls-${name}`; mats[name] = m; bags[name] = []; };
  mat("silver", 0xffffff, { map: panels([214, 215, 213], "#5d6062", 0.06) });
  mat("dark", 0xffffff, { map: panels([88, 88, 91], "#2f3134", 0.12) });
  mat("ribs", 0xffffff, { map: ribbed([205, 207, 206]) }); mat("ribsdark", 0xffffff, { map: ribbed([82, 86, 88]) });
  mat("wood", 0xffffff, { map: boards([160, 86, 47], 0.15) });
  mat("court", 0xffffff, { map: courtMap }); mat("roof", 0xffffff, { map: membrane }); mat("sedum", 0xe4e0d6, { map: sedum }); mat("paving", 0xffffff, { map: paving });
  mat("plain", 0xffffff);                                  // everything of one flat color: the color sits on the corners
  mat("glass", 0xffffff, { roughness: 0.75 });             // opaque glass with its painted sky
  mat("clear", 0xa9c3cc, { transparent: true, opacity: 0.2, depthWrite: false, vertexColors: false });

  // ---------- geometry helpers: every triangle goes in its material's bag ----------
  const C = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; }, WHITE = [1, 1, 1];
  const V = (a) => new THREE.Vector3(...a);
  const quad = (m, a, b, c, d, uv, col = WHITE) => {       // a, b, c, d counter-clockwise from outside; one color or four
    const n = V(b).sub(V(a)).cross(V(d).sub(V(a))).normalize(), P = [a, b, c, d], cs = Array.isArray(col[0]) ? col : [col, col, col, col];
    for (const i of [0, 1, 2, 0, 2, 3]) bags[m].push([P[i], uv ? uv[i] : [0, 0], n, cs[i]]);
  };
  // A wall from p to q (left to right, seen from outside): s along it, y up, d outward
  const wall = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]];
    return { L, e, n, at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], id: Math.round(Math.abs(p[0] * 31 + p[1] * 17 + q[0] * 7)) };
  };
  const SCALE = { silver: [7.32, 4.88], dark: [7.32, 4.88], ribs: [2, 2], ribsdark: [2, 2], wood: [4, 2], paving: [6, 6], roof: [12, 12], sedum: [12, 12] };
  const sheet = (m, w, s0, s1, y0, y1, d, col) => {
    const [a, b] = SCALE[m] || [1, 1]; if (s1 - s0 < 1e-3 || y1 - y0 < 1e-3) return;
    quad(m, w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1, d), w.at(s0, y1, d), [[s0 / a, y0 / b], [s1 / a, y0 / b], [s1 / a, y1 / b], [s0 / a, y1 / b]], col);
  };
  const box = (m, w, s0, s1, y0, y1, d0, d1, col, skip = "") => {   // skip: b back, d bottom, t top, l, r, f front
    const P = w.at, [a, b] = SCALE[m] || [1, 1], u = (S, H) => [[0, 0], [S / a, 0], [S / a, H / b], [0, H / b]], H = y1 - y0, L = s1 - s0, D = d1 - d0;
    if (!skip.includes("f")) sheet(m, w, s0, s1, y0, y1, d1, col);
    if (!skip.includes("b")) quad(m, P(s1, y0, d0), P(s0, y0, d0), P(s0, y1, d0), P(s1, y1, d0), u(L, H), col);
    if (!skip.includes("l")) quad(m, P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), u(D, H), col);
    if (!skip.includes("r")) quad(m, P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), u(D, H), col);
    if (!skip.includes("t")) quad(m, P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), u(L, D), col);
    if (!skip.includes("d")) quad(m, P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), u(L, D), col);
  };
  const flat = (m, pts, y, col = WHITE) => {               // a level polygon, seen from above
    const [a, b] = SCALE[m] || [1, 1], v = pts.map(([p, q]) => new THREE.Vector2(p, q));
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
      const [i, j, k] = t.map((n) => pts[n]), up = (j[0] - i[0]) * (k[1] - i[1]) - (j[1] - i[1]) * (k[0] - i[0]) < 0;
      for (const p of up ? [i, j, k] : [i, k, j]) bags[m].push([[p[0], y, p[1]], [p[0] / a, -p[1] / b], V([0, 1, 0]), col]);
    }
  };
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x0, z1], [x1, z1], [x1, z0]], pad = (m, x0, x1, z0, z1, y, col) => flat(m, rect(x0, x1, z0, z1), y, col);
  const X = wall([0, 0], [1, 0]);                          // free boxes: s is x, d is z
  const block = (m, x0, x1, z0, z1, y0, y1, col, skip = "d") => box(m, X, x0, x1, y0, y1, z0, z1, col, skip);
  /*
   * A wall face with openings left out ([s0, s1, y0, y1] each), cut every 3.66 m so its tone can drift: brighter toward
   * the top, with soft patches of reflected sky, and a little grime at the foot.
   */
  const tone = (w, s, y) => { const k = 0.93 + 0.07 * Math.min(1, y / 8) + 0.09 * (soft(s / 9 + w.id, y / 9, 90) - 0.5); return [k * 0.995, k, k * 1.008]; };
  const skin = (m, w, s0, s1, y0, y1, holes = [], d = 0) => {
    const cuts = [s0, s1, ...holes.flatMap((h) => [h[0], h[1]])]; for (let s = Math.ceil(s0 / 3.66) * 3.66; s < s1; s += 3.66) cuts.push(s);
    const cs = [...new Set(cuts.map((v) => +v.toFixed(3)))].filter((v) => v >= s0 - 1e-3 && v <= s1 + 1e-3).sort((a, b) => a - b);
    for (let i = 0; i + 1 < cs.length; i++) {
      const a = cs[i], b = cs[i + 1]; let y = y0; if (b - a < 0.004) continue;
      const hs = holes.filter((h) => h[0] < b - 1e-3 && h[1] > a + 1e-3).sort((p, q) => p[2] - q[2]);
      for (const h of [...hs, [0, 0, y1, y1]]) { if (h[2] > y) sheet(m, w, a, b, y, h[2], d, [tone(w, a, y), tone(w, b, y), tone(w, b, h[2]), tone(w, a, h[2])]); y = Math.max(y, h[3]); }
    }
  };
  // A parapet along a ring of walls (points run with the outside on the walls' own side): a lip outside, a flat coping, an inner face
  const parapet = (pts, y0, y1, col, skip = [], t = 0.32) => {
    const n = pts.length, dir = pts.map((p, i) => { const q = pts[(i + 1) % n], L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / L, (q[1] - p[1]) / L]; });
    const off = (i, d) => { const a = dir[(i + n - 1) % n], b = dir[i], na = [-a[1], a[0]], nb = [-b[1], b[0]], k = d / (1 + na[0] * nb[0] + na[1] * nb[1]); return [pts[i][0] + (na[0] + nb[0]) * k, pts[i][1] + (na[1] + nb[1]) * k]; };
    for (let i = 0; i < n; i++) {
      if (skip.includes(i)) continue; const j = (i + 1) % n, a = off(i, 0.04), b = off(j, 0.04), c = off(j, -t), d = off(i, -t), at = (p, y) => [p[0], y, p[1]];
      quad("plain", at(a, y1 - 0.14), at(b, y1 - 0.14), at(b, y1), at(a, y1), null, col); quad("plain", at(a, y1), at(b, y1), at(c, y1), at(d, y1), null, col);
      quad("plain", at(c, y0), at(d, y0), at(d, y1), at(c, y1), null, col.map((v) => v * 0.86)); quad("plain", at(pts[i], y1 - 0.14), at(pts[j], y1 - 0.14), at(b, y1 - 0.14), at(a, y1 - 0.14), null, col);
    }
  };

  // ---------- glass ----------
  const mixc = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), clamp = (t) => Math.max(0, Math.min(1, t));
  const DEEP = C(0x39545f), SKY = C(0x9dbccb), CLOUD = C(0xd3dfe3), MILK = [1, 1.09, 1.05], MULL = C(0x4b5054), FRAMEDARK = C(0x34373a);
  // The painted sky: paler with height, soft clouds, and `milk` (0-1) of frosted white over it
  const calm = (w, s, y, milk, k) => { const cl = 0.65 * soft(s / 7 + w.id, y / 5, 201) + 0.35 * soft(s / 2.6, y / 2.6, 231); return mixc(mixc(mixc(DEEP, SKY, 0.28 + 0.03 * y), CLOUD, 0.55 * clamp((cl - 0.48) / 0.3)), MILK, milk).map((v) => v * k); };
  /*
   * A glazed zone on a wall: a dark frame standing 4 cm off it, panes 3 cm in front of that, and mullions in front again.
   * `rows` are the heights where the panes split; milk(y) says how frosted the glass is.
   */
  const glazing = (w, s0, s1, rows, n, { milk = () => 0, fin = 0.13, col = MULL, bar = 0.06, d = 0 } = {}) => {
    const W = (s1 - s0) / n, y0 = rows[0], y1 = rows[rows.length - 1];
    box("plain", w, s0, s1, y0, y1, d, d + 0.04, col, "b");
    for (let i = 0; i < n; i++) for (let r = 0; r + 1 < rows.length; r++) {
      const a = s0 + i * W + bar / 2, b = s0 + (i + 1) * W - bar / 2, lo = rows[r] + bar / 2, hi = rows[r + 1] - bar / 2, k = 0.96 + 0.08 * rnd(w.id + i, r, 9), f = (s, y) => calm(w, s, y, milk(y), k);
      sheet("glass", w, a, b, lo, hi, d + 0.07, [f(a, lo), f(b, lo), f(b, hi), f(a, hi)]);
    }
    for (let i = 0; i <= n; i++) { const s = s0 + i * W; box("plain", w, s - bar / 2, s + bar / 2, y0, y1, d + 0.04, d + fin, col, "b"); }
    for (const y of rows) box("plain", w, s0, s1, y - bar / 2, y + bar / 2, d + 0.04, d + fin - 0.025, col, "blr");
  };
  // A door: a frame and one or two leaves; or an overhead door with ribs
  const door = (w, s0, s1, h, col, ribs = false) => { box("plain", w, s0 - 0.08, s1 + 0.08, G, h + 0.08, 0, 0.05, FRAMEDARK, "bd"); if (ribs) box("ribs", w, s0, s1, G, h, 0.05, 0.08, col, "bd"); else { box("plain", w, s0, s1, G, h, 0.05, 0.08, col, "bd"); box("plain", w, s1 - 0.25, s1 - 0.12, 1.02, 1.12, 0.08, 0.13, MULL, "b"); } };
  const CONC = C(0x9a978f), COPE = C(0xc9cbcb), COPEDARK = C(0x4c4e51), DOOR = C(0xa9acac);
  // The concrete base stands 6 cm proud of a wall, with gaps for the doors
  const base = (w, s0, s1, y1 = BASE, gaps = [], d = 0.06) => { let s = s0; for (const [a, b] of [...gaps, [s1, s1]]) { if (a > s + 0.01) box("plain", w, s, a, 0, y1, 0, d, CONC, "bd"); s = b; } };

  // ---------- the main building ----------
  const WEST_N = wall([-39.9, N], [-39.9, CN]), NORTH = wall([EAST, N], [-39.9, N]), WINGN = wall([WE, N], [EAST, N]);
  skin("silver", WEST_N, 0, WEST_N.L, 0, LOW_TOP);
  door(WEST_N, 8.0, 10.6, 3.2, C(0xd2d3d2), true); door(WEST_N, 10.95, 11.6, 2.3, DOOR); base(WEST_N, 0, WEST_N.L, BASE, [[7.92, 11.68]]);
  // Madison St: glass at both ends of the tall wall, metal between; frosted up to the second floor, clearing above it
  skin("silver", NORTH, 0, NORTH.L, 0, LOW_TOP); skin("silver", WINGN, 0, WINGN.L, 0, WING_TOP);
  const frosted = (y) => 0.86 - 0.72 * clamp((y - 2.4) / 4.4);
  glazing(NORTH, 0.75, 7.4, [BASE, 2.05, 5.05, 7.3, 9.45], 7, { milk: frosted, fin: 0.2 });
  glazing(NORTH, 23, NORTH.L - 0.12, [BASE, 2.05, 5.05, 9.45], 27, { milk: frosted, fin: 0.26, col: C(0x8b9192) });
  glazing(WINGN, 11.1, WINGN.L, [BASE, 2.05, 4.55, 4.95], 12, { milk: (y) => 0.42 - 0.3 * clamp((y - 2) / 2), fin: 0.14 });
  base(NORTH, 0, NORTH.L, BASE - 0.05); base(WINGN, 0, WINGN.L, BASE - 0.05);
  // East wall over the green roof: a low strip of windows and a door to the terrace
  const OVER = wall([EAST, BAYN], [EAST, N]);
  skin("silver", OVER, 0, OVER.L, WING - 0.1, LOW_TOP); glazing(OVER, 1.1, 31.8, [5.75, 7.75], 22); glazing(OVER, 32, 33.7, [WING + 0.08, 7.1, 7.75], 2, { col: C(0xb9bdbd) });
  // The low wing's other walls
  const WINGE = wall([WE, WS], [WE, N]), WINGS = wall([WX, WS], [WE, WS]), PATIO = wall([WX, BAYN], [WX, WS]);
  skin("silver", WINGE, 0, WINGE.L, 0, WING_TOP); skin("silver", WINGS, 0, WINGS.L, 0, WING_TOP); skin("silver", PATIO, 0, PATIO.L, 0, WING_TOP);
  door(WINGE, 12.5, 15.6, 3.1, C(0xcfd0cf), true); door(WINGE, 17, 18, 2.2, DOOR); door(WINGE, 31, 32, 2.2, DOOR); base(WINGE, 0, WINGE.L, BASE, [[12.42, 15.68], [16.92, 18.08], [30.92, 32.08]]);
  for (const s of [21, 26]) box("ribsdark", WINGE, s, s + 2.2, 2.7, 3.9, 0, 0.06, WHITE, "b");
  glazing(WINGS, 1, 8.4, [0.3, 2.3, 3.4], 6); glazing(PATIO, 1, 7.2, [0.3, 2.3, 3.4], 5); base(WINGS, 0, WINGS.L, 0.28); base(PATIO, 0, PATIO.L, 0.28);
  // The dark south block: long walls with thin window strips, and a glazed private entrance at its east end
  const SOUTH = wall([-38.9, S], [BAY, S]), BAYE = wall([BAY, S], [BAY, BAYN]), BAYNW = wall([BAY, BAYN], [EAST, BAYN]);
  skin("dark", SOUTH, 0, SOUTH.L, 0, LOW_TOP); skin("dark", BAYE, 0, BAYE.L, 0, LOW_TOP); skin("dark", BAYNW, 0, BAYNW.L, WING - 0.1, LOW_TOP);
  for (const s of [14.6, 25.7, 45.6]) glazing(SOUTH, s, s + 5.4, [6.0, 6.5], 4, { fin: 0.1 });
  for (const s of [20, 45.6]) glazing(SOUTH, s, s + 7.3, [1.55, 2.05], 5, { fin: 0.1 });
  base(SOUTH, 0, SOUTH.L, BASE); glazing(BAYE, 1.2, 8.3, [0.3, 2.7, 3.4, 6.1, 8.7], 6, { col: FRAMEDARK, fin: 0.16 }); base(BAYE, 0, BAYE.L, 0.28);
  // Under BAYE's glass the wing's corner sticks out 1.4 m: its own short south wall
  const NOOK = wall([BAY, BAYN], [WX, BAYN]); skin("silver", NOOK, 0, NOOK.L, 0, WING_TOP);

  // ---------- the sawtooth on Wood St ----------
  const FOOT = wall([ROOT, CN], [ROOT, CS]);             // the wall under the boxes: concrete, wood, metal
  skin("silver", FOOT, 0, FOOT.L, WOOD1, SOFFIT); box("wood", FOOT, 0, FOOT.L - 0.03, WOOD0, WOOD1, 0, 0.05, WHITE, "bd"); sheet("wood", FOOT, 0, FOOT.L - 0.03, 0.7, WOOD0, 0.05); base(FOOT, 0, FOOT.L, WOOD0, [], 0.1);
  const RETN = wall([-39.9, CN], [ROOT, CN]), RETS = wall([ROOT, CS], [-38.9, CS]);
  for (const [w, f] of [[RETN, 1], [RETS, 0]]) { skin("silver", w, 0, w.L, f ? WOOD1 : 0, SOFFIT); if (f) { box("wood", w, 0, w.L, WOOD0, WOOD1, -0.05, 0.05, WHITE, "bd"); sheet("wood", w, 0, w.L, 0.7, WOOD0, 0.05); } base(w, 0, w.L, f ? WOOD0 : BASE, [], 0.1); }
  skin("silver", RETS, 0, RETS.L, SOFFIT, COURT_TOP);
  for (let i = 0; i < 4; i++) {
    const z0 = STEPS[i], z1 = STEPS[i + 1], side = wall([TIP, z0], [ROOT, z1]), face = i ? wall([ROOT, z0], [TIP, z0]) : wall([-39.9, z0], [TIP, z0]), o = face.L - 1.42;
    skin("silver", side, 0, side.L, SOFFIT, COURT_TOP); skin("silver", face, 0, face.L, SOFFIT, COURT_TOP);
    glazing(face, o, o + 1.05, [5.05, 6.9, 8.75, 10.6, 12.6], 1, { fin: 0.1, col: C(0x3d4348) });
    // the box's underside, looking down on the wood
    const u = [[TIP, z0], [ROOT, z1], [ROOT, z0]].map(([x, z]) => [x, SOFFIT, z]); for (const p of [u[0], u[2], u[1]]) bags.plain.push([p, [0, 0], V([0, -1, 0]), C(0x8d9091)]);
  }
  // The court block's other walls, where they stand above the lower roof
  const CNORTH = wall([CE, CN], [-39.9, CN]), CEAST = wall([CE, CS], [CE, CN]), CSOUTH = wall([-38.9, CS], [CE, CS]);
  for (const w of [CNORTH, CEAST, CSOUTH]) skin("silver", w, 0, w.L, LOWR - 0.1, COURT_TOP);

  // ---------- roofs ----------
  const SILV = COPE, courtRing = [[TIP, CN], [ROOT, STEPS[1]], [TIP, STEPS[1]], [ROOT, STEPS[2]], [TIP, STEPS[2]], [ROOT, STEPS[3]], [TIP, STEPS[3]], [ROOT, CS], [CE, CS], [CE, CN]];
  flat("roof", courtRing, COURT - 0.06); parapet(courtRing, COURT - 0.1, COURT_TOP, SILV, [], 0.28);
  {  // the crown: three long planes with a crease at each seam, easing down at both ends
    const xs = [-40.35, -36.5, 0.4, 4.0], zs = [-17.15, -4.1, 2.6, 9.3, 21.75], hs = [COURT, 13.22, 13.32, 13.22, COURT], y = (i, j) => i === 0 || i === 3 ? COURT + (hs[j] - COURT) * 0.25 : hs[j];
    const P = (i, j) => [xs[i], y(i, j), zs[j]], U = (i, j) => [(xs[i] + 40.35) / 44.35, 1 - (zs[j] + 17.15) / 38.9];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const k = [1, 0.985, 0.985, 1][j]; quad("court", P(i, j + 1), P(i + 1, j + 1), P(i + 1, j), P(i, j), [U(i, j + 1), U(i + 1, j + 1), U(i + 1, j), U(i, j)], [k, k, k]); }
    for (let i = 0; i < 3; i++) for (const j of [1, 3]) { const a = P(i, j), b = P(i + 1, j), up = 0.03; quad("plain", [a[0], a[1] + up, a[2] + 0.09], [b[0], b[1] + up, b[2] + 0.09], [b[0], b[1] + up, b[2] - 0.09], [a[0], a[1] + up, a[2] - 0.09], null, C(0xb4aea2)); }
    for (let i = 0; i < 5; i++) for (const z of [-16.9, 21.45]) block("plain", -35 + i * 8.6, -34.5 + i * 8.6, z - 0.2, z + 0.2, COURT, COURT + 0.22, C(0x6b655b));   // drains
  }
  pad("roof", -39.9, EAST, N, CN, LOWR); pad("roof", CE, EAST, CN, CS, LOWR); pad("roof", -38.9, EAST, CS, S, LOWR); pad("roof", EAST, BAY, BAYN, S, LOWR);
  // parapets: silver round the north, dark round the south block; the court block covers the rest
  parapet([[-39.9, N], [-39.9, CN], [EAST, CN], [EAST, N]], LOWR - 0.05, LOW_TOP, SILV, [1, 2]);
  parapet([[-38.9, CS], [-38.9, S], [BAY, S], [BAY, BAYN], [EAST, BAYN], [EAST, N]], LOWR - 0.05, LOW_TOP, SILV, [5]);
  // skylights and hatches, and the zigzag of grime along the drainage lines
  for (const [x, z] of [[-2.9, -26.6], [3, -26.6], [18.1, 28.4], [22.3, 28.4]]) { block("plain", x - 0.85, x + 0.85, z - 0.7, z + 0.7, LOWR, LOWR + 0.35, C(0xb9bab7)); pad("glass", x - 0.7, x + 0.7, z - 0.55, z + 0.55, LOWR + 0.38, C(0x56666c)); }
  block("plain", 15.6, 17, 24.4, 25.6, LOWR, LOWR + 0.6, C(0xd9d8d2)); block("plain", 7.2, 7.8, -4.2, -3.6, LOWR, LOWR + 0.7, C(0x8d8f8d)); block("plain", 11.6, 12.4, 25, 25.8, LOWR, LOWR + 0.5, C(0x9a9b98));
  for (let i = 0; i < 6; i++) { const z = -24 + i * 7.6, a = i % 2 ? [10.6, z] : [13, z], b = i % 2 ? [13, z + 7.6] : [10.6, z + 7.6], w = wall(a, b); quad("plain", w.at(0, LOWR + 0.03, 0.1), w.at(w.L, LOWR + 0.03, 0.1), w.at(w.L, LOWR + 0.03, -0.1), w.at(0, LOWR + 0.03, -0.1), null, C(0xc2baa9)); }

  // ---------- rooftop unit behind its screen ----------
  const MW = -22.5, MS = 29.9, scr = [wall([MW, CS], [MW, MS]), wall([MW, MS], [CE, MS]), wall([CE, MS], [CE, CS])];
  scr.forEach((w, i) => { skin("ribs", w, 0, w.L, LOWR - 0.05, SCREEN); const back = wall(w.at(w.L, 0, -0.14).filter((_, k) => k !== 1), w.at(0, 0, -0.14).filter((_, k) => k !== 1)); sheet("ribsdark", back, i === 1 ? 0.14 : 0, back.L - (i === 1 ? 0.14 : 0), LOWR, SCREEN, 0); });
  parapet([[MW, CS], [MW, MS], [CE, MS], [CE, CS]], SCREEN - 0.1, SCREEN + 0.06, C(0xb9bcbc), [3], 0.16);
  pad("plain", MW + 0.1, CE - 0.1, CS + 0.05, MS - 0.1, LOWR + 0.03, C(0x8b8b86));
  const AHU = C(0x8b9890), AHU2 = C(0x9ca8a0), DUCT = C(0x7b8285);
  block("plain", -12.5, -1.8, 24.3, 28.2, LOWR + 0.3, LOWR + 2.6, AHU); block("plain", -12.4, -1.9, 24.5, 28, LOWR, LOWR + 0.3, C(0x55595a), "dt");
  for (let i = 1; i < 6; i++) block("plain", -12.5 + i * 1.78 - 0.04, -12.5 + i * 1.78 + 0.04, 24.26, 28.24, LOWR + 0.32, LOWR + 2.64, AHU2);
  block("plain", -9.8, -7.4, 23, 24.3, LOWR, LOWR + 2.2, AHU2); block("plain", -5.9, -4.9, 23, 24.3, LOWR, LOWR + 1.8, AHU2);
  block("plain", -18.4, -12.5, 26.1, 27.6, LOWR + 0.5, LOWR + 1.9, DUCT); block("plain", -19.9, -18.4, 22.1, 27.6, LOWR + 0.5, LOWR + 1.9, DUCT); block("plain", -1.8, 2.6, 25.4, 26.7, LOWR + 0.5, LOWR + 1.7, DUCT); block("plain", 2.6, 3.8, 22.1, 26.7, LOWR + 0.5, LOWR + 1.7, DUCT);
  for (const x of [-17, -14, 1]) block("plain", x, x + 0.2, 25.6, 27.8, LOWR, LOWR + 0.5, C(0x55595a));
  for (let i = 1; i < 5; i++) block("plain", -18.4 + i * 1.2, -18.32 + i * 1.2, 26.06, 27.64, LOWR + 0.46, LOWR + 1.94, C(0x969c9e));

  // ---------- the green roof ----------
  const wingRing = [[EAST, N], [EAST, BAYN], [WX, BAYN], [WX, WS], [WE, WS], [WE, N]], GRAVEL = C(0xa79a83), PLANTER = C(0x6d7073);
  flat("plain", wingRing, WING - 0.04, GRAVEL); parapet(wingRing, WING - 0.1, WING_TOP, SILV, [0, 1]);
  // sedum beds between the planting strips, leaving a gravel edge
  const ZS = [N + 0.95, -18.3, -8.6, 1.7, WS - 0.95];
  pad("sedum", EAST + 0.7, WE - 0.95, ZS[0], ZS[1] - 0.7, WING + 0.06);
  pad("sedum", EAST + 0.7, WE - 0.95, ZS[1] + 0.7, -13.2, WING + 0.06);
  for (const [a, b] of [[-13.2, ZS[2] - 0.7], [ZS[2] + 0.7, ZS[3] - 0.7], [ZS[3] + 0.7, ZS[4]]]) pad("sedum", 26.2, WE - 0.95, a, b, WING + 0.06);
  pad("sedum", 19.6, WX - 0.95, 13.4, BAYN - 0.8, WING + 0.06);
  // terrace, its path to the south, and the gray planters round it
  const PAVE = [1.12, 1.12, 1.13]; pad("paving", 16.4, 25, -12.2, 2.2, WING + 0.1, PAVE); pad("paving", 16.4, 18.6, 2.2, 18.6, WING + 0.1, PAVE);
  const clumps = [], shrubs = [];                          // [x, y, z, size, seed]
  const planter = (x0, x1, z0, z1, y, h, step, kind) => {
    block("plain", x0, x1, z0, z1, y, y + h, PLANTER); pad("plain", x0 + 0.1, x1 - 0.1, z0 + 0.1, z1 - 0.1, y + h + 0.03, C(0x4e5a34));
    const L = Math.max(x1 - x0, z1 - z0), along = x1 - x0 > z1 - z0, n = Math.floor(L / step); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; kind.push([along ? x0 + t * L : (x0 + x1) / 2, y + h, along ? (z0 + z1) / 2 : z0 + t * L, 0.36 + 0.16 * rnd(i, Math.round(x0), 7), i + Math.round(z0 * 3 + x0)]); }
  };
  planter(16.4, 25, -13, -12.2, WING, 0.7, 0.8, shrubs); planter(25, 25.9, -13, 2.2, WING, 0.7, 0.8, shrubs); planter(19.2, 25, 2.2, 3, WING, 0.7, 0.8, shrubs);
  // the taller planting strips that run across the roof
  const strip = (x0, x1, z) => { pad("plain", x0, x1, z - 0.62, z + 0.62, WING + 0.09, C(0x6b6a3e)); for (let x = x0 + 0.4, i = 0; x < x1 - 0.2; x += 0.62, i++) clumps.push([x, WING + 0.05, z + (i % 2 ? 0.28 : -0.28), 0.95 + 0.35 * rnd(i, Math.round(z)), i + Math.round(z * 5)]); };
  strip(EAST + 0.7, WE - 1, ZS[1]); strip(26.2, WE - 1, ZS[2]); strip(26.2, WE - 1, ZS[3]);
  // the small unit in its ribbed screen, on gravel; vents; chairs, tables and closed umbrellas
  for (const w of [wall([21.6, 4.6], [21.6, 9.2]), wall([21.6, 9.2], [25.2, 9.2]), wall([25.2, 9.2], [25.2, 4.6]), wall([25.2, 4.6], [21.6, 4.6])]) box("ribs", w, 0, w.L, WING, WING + 1.35, -0.1, 0, WHITE, "lrd");
  block("plain", 22, 24.8, 5, 8.8, WING, WING + 1.1, C(0xb6b9b8));
  for (const [x, z] of [[29, 9.4], [30.6, 9.4], [34.4, 4.2]]) { block("plain", x - 0.25, x + 0.25, z - 0.25, z + 0.25, WING, WING + 0.9, C(0xaeb2b2)); block("plain", x - 0.38, x + 0.38, z - 0.38, z + 0.38, WING + 0.9, WING + 1.05, C(0x8f9494), ""); }
  const FURN = C(0x3c3f42);
  [[19, -9.6], [22.6, -8.4], [19.2, -5.4], [22.8, -3.6], [19, -1]].forEach(([x, z], i) => {
    const y = WING + 0.1; block("plain", x - 0.55, x + 0.55, z - 0.55, z + 0.55, y + 0.7, y + 0.76, C(0x5b5f62), ""); block("plain", x - 0.06, x + 0.06, z - 0.06, z + 0.06, y, y + 0.7, FURN);
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const cx = x + a * 0.95, cz = z + b * 0.95; block("plain", cx - 0.23, cx + 0.23, cz - 0.23, cz + 0.23, y, y + 0.45, FURN); block("plain", cx + a * 0.23 - 0.03 - Math.abs(b) * 0.2, cx + a * 0.23 + 0.03 + Math.abs(b) * 0.2, cz + b * 0.23 - 0.03 - Math.abs(a) * 0.2, cz + b * 0.23 + 0.03 + Math.abs(a) * 0.2, y + 0.45, y + 0.88, FURN); }
    if (i % 2) block("plain", x - 0.13, x + 0.13, z - 0.13, z + 0.13, y + 0.76, y + 2.6, C(0x26282b));
  });
  // pipe railing just inside the parapet
  const RAIL = C(0xb7bbbc);
  const rail = (p, q, y) => { const w = wall(p, q), n = Math.round(w.L / 2.2); for (let i = 0; i <= n; i++) { const s = Math.min(w.L - 0.03, Math.max(0.03, i * w.L / n)); box("plain", w, s - 0.03, s + 0.03, y, y + 1.07, -0.03, 0.03, RAIL, "d"); } for (const h of [0.32, 0.57, 0.82, 1.07]) box("plain", w, 0, w.L, y + h - 0.025, y + h + 0.025, 0.035, 0.08, RAIL, "lr"); };
  const RY = WING_TOP; rail([WE - 0.18, N + 0.18], [EAST + 0.2, N + 0.18], RY); rail([WE - 0.18, WS - 0.18], [WE - 0.18, N + 0.3], RY); rail([WX - 0.1, WS - 0.18], [WE - 0.3, WS - 0.18], RY); rail([WX - 0.18, BAYN - 0.1], [WX - 0.18, WS - 0.3], RY);

  // ---------- the entrance: real depth behind clear glass ----------
  const ENT = wall([-38.9, CS], [-38.9, S]), E0 = 0.45, E1 = 6.75, EY = 8.75, DEPTH = 5.2;
  skin("dark", ENT, 0, ENT.L, 0, LOW_TOP, [[E0, E1, G, EY]]); base(ENT, E1, ENT.L, 0.4);
  {
    const back = wall(ENT.at(E0, 0, -DEPTH).filter((_, k) => k !== 1), ENT.at(E1, 0, -DEPTH).filter((_, k) => k !== 1)), P = ENT.at, T = C(0x9b7a58), L = E1 - E0;
    const w4 = (x) => [[0, 0], [x, 0], [x, 4], [0, 4]], shade = (k) => [k, k * 1.12, k * 1.2];
    sheet("wood", back, 0, L, G, 3.1, 0, shade(1.25)); sheet("plain", back, 0, L, 3.1, 3.5, 0, C(0xe9e4d8)); sheet("wood", back, 0, L * 0.45, 3.5, EY, 0, shade(1.4)); sheet("plain", back, L * 0.45, L, 3.5, EY, 0, C(0xd9d6cc));
    quad("wood", P(E0, G, 0), P(E0, G, -DEPTH), P(E0, EY, -DEPTH), P(E0, EY, 0), w4(1.3), shade(1.3));               // north side wall
    quad("wood", P(E1, G, -DEPTH), P(E1, G, 0), P(E1, EY, 0), P(E1, EY, -DEPTH), w4(1.3), shade(1.2));               // south side wall
    quad("plain", P(E0, G + 0.02, 0), P(E1, G + 0.02, 0), P(E1, G + 0.02, -DEPTH), P(E0, G + 0.02, -DEPTH), null, C(0xb1a898));   // floor
    quad("wood", P(E0, EY, -DEPTH), P(E1, EY, -DEPTH), P(E1, EY, 0), P(E0, EY, 0), [[0, 0], [1.6, 0], [1.6, 2.6], [0, 2.6]], shade(0.85));   // wood ceiling
    // the red ceiling: a deep red soffit hung over the back half, with a line of light along its edge
    box("plain", ENT, 2.7, E1 - 0.02, 6.5, 8.3, -DEPTH + 0.02, -1.9, [0.95, 0.035, 0.05], "b"); box("plain", ENT, 2.62, E1 - 0.02, 8.3, 8.42, -DEPTH + 0.02, -1.82, C(0xfff6e0), "b");
    // the upper floor's edge and the red stair climbing to it
    box("plain", ENT, E0 + 0.02, E1 - 0.02, 3.5, 3.8, -DEPTH + 0.02, -3.6, C(0xe9e4d8), "b"); for (let i = 0; i < 9; i++) box("plain", ENT, 6.0 - i * 0.36, 6.4 - i * 0.36, 0.35 + i * 0.36, 0.7 + i * 0.36, -3.4, -2.3, C(0xb01c26), "");
    box("wood", ENT, 1.0, 2.9, G, 1.2, -4.4, -3.7, T.map((v) => v * 2.6), "d");                                       // the front desk
    // glass and its dark frame: seven bays, a spandrel band over the doors
    const Fd = FRAMEDARK; quad("clear", P(E0, G, -0.12), P(E1, G, -0.12), P(E1, EY, -0.12), P(E0, EY, -0.12), null);
    for (let i = 0; i <= 7; i++) { const s = E0 + i * L / 7; box("plain", ENT, Math.max(E0, s - 0.035), Math.min(E1, s + 0.035), G, EY, -0.2, 0.02, C(0x575c60), "d"); }
    box("plain", ENT, E0, E1, 2.75, 3.4, -0.17, -0.02, C(0x33454f), ""); for (const y of [G + 0.06, 5.9, EY - 0.05]) box("plain", ENT, E0, E1, y - 0.05, y + 0.05, -0.17, 0.02, Fd, "");
    for (const i of [1, 3, 5]) for (const k of [-0.12, 0.12]) { const s = E0 + (i + 1) * L / 7 + k; box("plain", ENT, s - 0.015, s + 0.015, 0.95, 1.6, 0.02, 0.09, C(0xc9cccd), ""); }   // door pulls
    for (const [a, b] of [[E0 - 0.1, E0], [E1, E1 + 0.1]]) box("plain", ENT, a, b, G, EY + 0.1, 0, 0.07, COPEDARK, "bd"); box("plain", ENT, E0, E1, EY, EY + 0.1, 0, 0.07, COPEDARK, "b");
  }

  // ---------- the small east building and its chiller yard ----------
  const A = [52.1, -30.2], sm = [A, [52.1, -17.4], [58.6, -17.4], [58.6, -4], [73.2, -4], [73.2, -30.2]], YN = -9.2, PALE = C(0xc9c5ba);
  sm.forEach((p, i) => {
    const w = wall(p, sm[(i + 1) % 6]), m = i === 3 || i === 4 ? "plain" : "silver";
    if (m === "silver") skin(m, w, 0, w.L, 0, SMALL_TOP);
    else { const n = Math.round(w.L / 3.05); for (let k = 0; k < n; k++) for (let r = 0; r < 2; r++) { const f = 0.95 + 0.08 * rnd(k, r, i), a = k * w.L / n, y = r * 2.7; sheet("plain", w, a, a + w.L / n, y, y + 2.7, 0, PALE.map((v) => v * f)); } for (let k = 1; k < n; k++) box("plain", w, k * w.L / n - 0.02, k * w.L / n + 0.02, 0, SMALL_TOP - 0.14, 0, 0.022, C(0x87847b), "bd"); box("plain", w, 0, w.L, 2.68, 2.72, 0, 0.028, C(0x87847b), "blr"); }   // precast concrete
    if (i === 0) { door(w, 5.4, 8.7, 3.4, C(0xcfd0cf), true); door(w, 9.4, 10.35, 2.2, DOOR); base(w, 0, w.L, 0.4, [[5.32, 8.78], [9.32, 10.43]]); } else if (i === 3) { door(w, 9.6, 10.6, 2.2, DOOR); base(w, 0, w.L, 0.4, [[9.52, 10.68]]); } else base(w, 0, w.L, 0.4);
    if (i === 5) glazing(w, 14.2, 19.8, [1.1, 3.1], 5); if (i === 1) glazing(w, 1.4, 5.2, [1.1, 3.1], 4);
  });
  parapet(sm, SMALL - 0.1, SMALL_TOP, SILV, [], 0.3);
  const gr = [[52.1, -30.2], [52.1, -17.4], [58.6, -17.4], [58.6, YN], [73.2, YN], [73.2, -30.2]]; flat("plain", gr, SMALL - 0.02, GRAVEL);
  flat("sedum", [[52.9, -29.4], [52.9, -18.2], [59.4, -18.2], [59.4, -10], [72.4, -10], [72.4, -29.4]], SMALL + 0.05);
  pad("plain", 61.2, 67.2, -26, -20.6, SMALL + 0.09, GRAVEL); block("plain", 60.6, 66.6, -25, -23.4, SMALL, SMALL + 1.5, C(0xd3d5d3)); block("plain", 60.9, 62, -27.8, -25, SMALL, SMALL + 0.9, C(0xc2c6c6)); block("plain", 64.4, 66.4, -23.4, -21.4, SMALL, SMALL + 1.1, C(0xbfc3c2));
  // the yard is open to the sky: inner walls, a floor, two rows of chiller fans
  const inn = [[58.9, YN], [72.9, YN], [72.9, -4.3], [58.9, -4.3]]; inn.forEach((p, i) => { const w = wall(p, inn[(i + 1) % 4]); sheet("plain", w, 0, w.L, 0.2, i ? SMALL_TOP - 0.1 : SMALL_TOP, 0, C(0x9b9890)); });
  block("plain", 58.6, 73.2, YN - 0.3, YN, SMALL - 0.05, SMALL_TOP, SILV, "bflrd"); pad("plain", 58.9, 72.9, YN, -4.3, 0.3, C(0x7d7b75));
  const fans = []; for (const x of [60.2, 66.6]) { block("plain", x, x + 5.4, -8.2, -5.5, 0.3, 3.9, C(0x747c80)); for (let i = 0; i < 4; i++) for (const z of [-7.5, -6.2]) fans.push([x + 0.75 + i * 1.3, 4, z, 0.52]); }
  for (const [x, z] of [[23.4, 5.9], [23.4, 7.8]]) fans.push([x, WING + 1.18, z, 0.7]);

  // ---------- ground ----------
  flat("paving", SITE, G); const CURB = C(0xc9c5bb), SOIL = C(0x4f4433), LAWN = C(0x6f8a4a);
  SITE.forEach((p, i) => { const w = wall(p, SITE[(i + 1) % SITE.length]); sheet("plain", w, 0, w.L, 0, G, 0, CURB); });
  // a raised bed: a pale curb, soil, and plants in loose rows
  const bed = (x0, x1, z0, z1, step, mix = 0.5) => {
    block("plain", x0, x1, z0, z1, G, G + 0.2, CURB); pad("plain", x0 + 0.16, x1 - 0.16, z0 + 0.16, z1 - 0.16, G + 0.23, SOIL);
    const nx = Math.max(1, Math.round((x1 - x0 - 0.5) / step)), nz = Math.max(1, Math.round((z1 - z0 - 0.5) / step));
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const q = rnd(i + Math.round(x0 * 3), j + Math.round(z0 * 3), 12), x = x0 + 0.35 + (i + 0.5 + (q - 0.5) * 0.5) * (x1 - x0 - 0.7) / nx, z = z0 + 0.35 + (j + 0.5 + (rnd(i, j, 13) - 0.5) * 0.5) * (z1 - z0 - 0.7) / nz; (q < mix ? shrubs : clumps).push([x, G + 0.2, z, (q < mix ? 0.32 : 0.72) + 0.2 * rnd(i, j, 14), i * 7 + j]); }
  };
  bed(-43.4, -41.05, -15.6, 21.2, 1.05, 0.5);              // under the boxes
  bed(-42.6, -40.05, -28.6, -22, 1.15, 0.6);               // by the corner of Madison
  bed(-39.2, 7, -32.3, -29.35, 1.35, 0.7); bed(8.2, 36.4, -32.3, -29.35, 1.35, 0.7);
  bed(53, 72.6, -33, -30.4, 1.4, 0.6);
  for (const [a, b] of [[-34, -21.5], [-18.5, -5.5], [-2.5, 10.5], [13, 26.5]]) bed(a, b, 34.2, 36.4, 1.5, 0.6);
  bed(26.6, 32.4, 31, 36.4, 1.5, 0.6);
  bed(38.9, 44.4, -31, -21, 1.6, 0.8);                      // the planted island with the utility boxes
  pad("plain", 73.7, 75.9, -35.1, -2.6, G + 0.03, LAWN); pad("plain", 37.1, 38.3, -7, 12.8, G + 0.03, LAWN); pad("plain", 36.2, 38.3, 22.4, 25.3, G + 0.03, LAWN);
  // the walled patio southeast of the wing, with its evergreen hedge
  block("plain", 25.9, 37.2, 20.95, 21.2, G, 1.1, C(0xb7b3a9)); block("plain", 37.2, 37.45, 13.2, 21.2, G, 1.1, C(0xb7b3a9)); pad("paving", 26, 37.1, 13.3, 20.9, G + 0.05, PAVE);
  const hedge = []; for (let i = 0; i < 10; i++) hedge.push([27.2 + i * 1.02, G, 21.9, 1, i]); for (let i = 0; i < 6; i++) hedge.push([36.5, G, 14.4 + i * 1.05, 0.95, i + 20]);
  for (const x of [28.4, 31.4]) { block("plain", x - 0.6, x + 0.6, 16.4, 17.6, G + 0.05, 0.85, C(0x7a6b58)); for (const k of [-1, 1]) block("plain", x + k * 1 - 0.22, x + k * 1 + 0.22, 16.7, 17.3, G + 0.05, 0.55, FURN); }
  // service court: utility boxes, a generator, dumpsters, a picket fence with its gate standing open
  const GREEN = C(0x55685a), BOXC = C(0xc4bda6); block("plain", 40.6, 42.4, -29.8, -28.2, G + 0.2, 1.95, BOXC); block("plain", 40.8, 42.6, -26, -23.8, G + 0.2, 1.8, BOXC); block("plain", 40.9, 42.5, -30.7, -30, G + 0.2, 1.4, GREEN);
  block("plain", 39.6, 42.6, -9.6, -7.6, G, 2.2, GREEN); block("plain", 39.4, 42.8, -9.8, -7.4, G, 0.35, C(0x6a6a66)); block("plain", 38.9, 40.7, -5.6, -4.2, G, 1.5, C(0x3f5a4c)); block("plain", 41.2, 43, -5.6, -4.2, G, 1.5, C(0x3f5a4c));
  const BLACK = C(0x232527), fence = (p, q) => { const w = wall(p, q), n = Math.round(w.L / 0.22); for (const y of [0.3, 1.75]) box("plain", w, 0, w.L, y, y + 0.05, -0.02, 0.02, BLACK, "lr"); for (let i = 0; i <= n; i++) { const s = i * w.L / n, k = i % 11 === 0 ? 0.045 : 0.014; box("plain", w, s - k, s + k, G, i % 11 === 0 ? 2.05 : 1.95, -k - 0.012, k + 0.012, BLACK, k > 0.02 ? "d" : "bdt"); } };
  fence([37, -20.4], [44.6, -20.4]); fence([44.6, -20.4], [44.6, -14.4]);
  // tree grates on Wood St; bollards and a bench by the entrance; joints of the south walk's edge
  const RUST = C(0x74503c); for (const z of [-16, -8, 0, 7, 13]) { block("plain", -46.75, -45.25, z - 1.3, z + 1.3, G, G + 0.03, RUST); for (let k = -4; k <= 4; k++) if (k) block("plain", -46.65, -45.35, z + k * 0.27 - 0.035, z + k * 0.27 + 0.035, G + 0.03, G + 0.055, C(0x4a342a)); }
  for (const [x, z] of [[-41.6, 23], [-41.6, 25.6], [-41.6, 28.2], [-40.7, -16.6]]) { block("plain", x - 0.09, x + 0.09, z - 0.09, z + 0.09, G, 1.0, C(0x9a9d9e)); block("plain", x - 0.1, x + 0.1, z - 0.1, z + 0.1, 0.84, 0.94, C(0xf2ead2), ""); }

  // ---------- put it together ----------
  for (const [name, bag] of Object.entries(bags)) {
    if (!bag.length) continue; const g = new THREE.BufferGeometry(), n = bag.length, [p, q, c, t] = [3, 3, 3, 2].map((k) => new Float32Array(n * k));
    bag.forEach(([a, uv, m, col], i) => { p.set(a, i * 3); q.set([m.x, m.y, m.z], i * 3); c.set(col, i * 3); t.set(uv, i * 2); });
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(q, 3)); if (mats[name].vertexColors) g.setAttribute("color", new THREE.BufferAttribute(c, 3)); if (mats[name].map) g.setAttribute("uv", new THREE.BufferAttribute(t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = `bulls-${name}`; mesh.castShadow = name !== "clear"; mesh.receiveShadow = true; root.add(mesh);
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), tint = new THREE.Color();
  const instances = (name, geo, m, list, place, color) => {
    const mesh = new THREE.InstancedMesh(geo, m, list.length); mesh.name = `bulls-${name}`;
    list.forEach((o, i) => { const [pos, turn, size] = place(o, i); mesh.setMatrixAt(i, M.compose(new THREE.Vector3(...pos), Q.setFromAxisAngle(UP, turn), new THREE.Vector3(...size))); if (color) mesh.setColorAt(i, tint.set(color(o, i))); });
    mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  };
  const leaf = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), blade = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, side: THREE.DoubleSide }), bark = new THREE.MeshStandardMaterial({ color: 0x6b5c4e, roughness: 0.95 }), fan = new THREE.MeshStandardMaterial({ color: 0x3b4043, roughness: 0.9 });
  leaf.name = "bulls-leaf"; blade.name = "bulls-blade"; bark.name = "bulls-bark"; fan.name = "bulls-fan";
  const pick = (a, r) => a[Math.floor(r * a.length)], GREENS = [0x5f7d43, 0x6b8a4c, 0x557239, 0x769152];
  // a clump of grass: sixteen blades leaning out from the middle, full from above and from the side
  const gp = []; for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.18 + 0.55 * rnd(i, 80), h = 1.05 - 0.5 * r - 0.2 * rnd(i, 81), c = Math.cos(a), s = Math.sin(a), k = 0.09; gp.push(c * 0.06 - s * k, 0, s * 0.06 + c * k, c * 0.06 + s * k, 0, s * 0.06 - c * k, c * r, h, s * r); }
  const grass = new THREE.BufferGeometry(); grass.setAttribute("position", new THREE.Float32BufferAttribute(gp, 3)); grass.setAttribute("normal", new THREE.Float32BufferAttribute(gp.map((_, i) => i % 3 === 1 ? 0.9 : 0.25), 3));
  // rounder-looking leaves: each corner shaded as if on a ball
  const ball = (detail) => { const g = new THREE.IcosahedronGeometry(1, detail); g.setAttribute("normal", g.getAttribute("position").clone()); return g; };
  instances("grass", grass, blade, clumps, ([x, y, z, s, i]) => [[x, y, z], i * 1.3, [s, s, s]], ([, , , , i]) => pick([0x8a9a55, 0x7b8f4a, 0x9a9a5c, 0x6d8544, 0xa89f66], rnd(i, 82)));
  instances("shrubs", ball(0), leaf, shrubs, ([x, y, z, s, i]) => [[x, y + s * 0.45, z], i, [s * 1.15, s * 0.9, s * 1.15]], ([, , , , i]) => rnd(i, 83) < 0.13 ? 0xa9b583 : pick(GREENS, rnd(i, 84)));
  instances("hedge", new THREE.ConeGeometry(0.62, 2.9, 7), leaf, hedge, ([x, y, z, s, i]) => [[x, y + 1.45 * s, z], i, [s, s * (0.92 + 0.16 * rnd(i, 85)), s]], ([, , , , i]) => pick([0x3f5a38, 0x466340, 0x3a5334], rnd(i, 86)));
  instances("fans", new THREE.CylinderGeometry(1, 1, 0.2, 12), fan, fans, ([x, y, z, r]) => [[x, y, z], 0, [r, 1, r]]);
  // [x, z, size]: where the LiDAR and photos have them
  const trees = [[-27, -31, 1.15], [-12, -31.4, 1.1], [-4.5, -31, 1], [3, -31.4, 1.05], [11, -31.4, 1.1], [18.5, -31.3, 1.05], [26, -31.3, 1.05], [56.5, -31.7, 0.95], [63, -31.7, 1], [69, -31.7, 0.95], [41.8, -21.9, 0.8],
    [-46, -16, 0.95], [-46, -8, 1], [-46, 0, 0.92], [-46, 7, 1], [-46, 13, 0.95], [-41.4, -27.2, 0.62], [-41.2, -25.2, 0.68], [-41.4, -23.2, 0.62],
    [-32, 35.4, 1], [-24, 35.4, 1.05], [-16, 35.3, 1], [-8, 35.3, 0.95], [0, 35.3, 1.05], [8, 35.3, 1], [15, 35.3, 0.95], [24, 35.3, 1.05], [31, 34.5, 1.1]];
  instances("trunks", new THREE.CylinderGeometry(0.07, 0.13, 1, 6), bark, trees, ([x, z, s]) => [[x, G + 1.55 * s, z], 0, [s, 3.1 * s, s]]);
  const tufts = []; trees.forEach(([x, z, s], i) => { for (let k = 0; k < 4; k++) { const a = k * 2.094 + i, r = k ? 0.82 * s : 0, u = (k ? 0.92 : 1.2) * s * (0.88 + 0.24 * rnd(i, k)); tufts.push([x + Math.cos(a) * r, G + (k ? 3.3 + rnd(i, k, 2) * 1.0 : 4.75) * s, z + Math.sin(a) * r, u, i * 5 + k]); } });
  instances("leaves", ball(1), leaf, tufts, ([x, y, z, s, i]) => [[x, y, z], i, [s, s * 1.15, s]], ([, , , , i]) => pick(GREENS, rnd(i, 87)));
  return root;
}
