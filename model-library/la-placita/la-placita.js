// La Placita, the plaza that replaced Kedzie Avenue's old lanes at Logan Square, Chicago, with the CTA Logan Square Blue
// Line station's bus-terminal canopy and its two entrances, as they stand in 2026. For Chicago Cityscape's Development Map.
//
// Where the numbers come from (la-placita.md, and ../logan-square-milwaukee/refs/measurements.json):
//   Measured: canopy 32.7 x 10.3 m, top 4.5 m, and the west entrance 18.5 x 6.6 m, top 3.9 m (2022 LiDAR, OpenStreetMap);
//     the paving, beds, planters, vent grate and red lane (Cook County's 2025 aerial, by eye, within about 0.5 m).
//   Read by eye from the user's 2026 photos: the paving patterns, stage, seat walls, lamps, benches, the canopy's posts.
//   Assumed: small heights (seat walls 0.45 m, lamps, fences), the stairs' depth, how far the planting has grown in
//     (drawn established but young, as the user asked; the photos show it just planted).
//   y = 0 is the plaza's ground, 181.96 m NAVD88. Paving lies 17 to 23 cm over it.
// The letters are their own group, "letters"; pass { letters: false } to leave them out.
// The roads (2 cm over the ground) and two buses, routes 56 and 76, came later the same day; { buses: false } leaves the
// buses out. Curbs, the plaza and the island stand 17 cm over the ground; the plaza ramps down to the shops' doors.
// About 62,000 triangles and 44 materials (the .json sidecar has the exact counts).
//
// Inside, points are written as in measurements.json: metres east and north of [-87.7080, 41.9295].
export const LA_PLACITA_CENTRE = [-87.70748, 41.92954];
export const LA_PLACITA_BBOX = [-87.70846, 41.92879, -87.70705, 41.93043];
const REF = [-87.708, 41.9295];

// ---------- outlines, [east, north] ----------
// the plaza's curb, north to south along its west side (2026 vertical views, by eye); its east side is the shops' line
const CURB = [[60.1, 76.82], [56, 78.8], [52, 79.7], [48.6, 79.2], [46.9, 77.4], [45.4, 74.2], [33.6, 58.4], [33.2, 56.6], [36.4, 53], [38.3, 49.6], [39, 45], [40.2, 43], [41.8, 41], [41.9, 14], [41.3, 5], [40.2, .6], [38, -5], [34.4, -10], [31, -13.4], [30.6, -16.6],
  [41, -29.2], [50, -39.8], [57, -48], [64, -55.4], [70, -61.6]];
const FRONTS = [[61.7, 76.8], [61.7, 32], [61.9, 0], [61.9, -16], [63.2, -21], [63.2, -28], [60.3, -30.8], [60.3, -44], [63.2, -44.9], [77.4, -55.9]];   // a smoothed line along the shops and the corner terrace
const DOORS = [[[63.4, -30.95], [64.5, -30.5], [64.5, -27], [63.3, -26.1], [63.3, -24.2], [64.5, -23.4], [64.4, -19.9], [63.1, -15], [62, -14], [61.9, -12], [63, -11.1], [63, -8], [65.1, -3.2], [65.1, .5], [66.2, 1.5], [66.2, 3.8], [62.6, 4], [62.4, 12.8], [62.3, 23], [62.1, 32.2], [61.7, 50.5], [61.7, 76.8]],
  [[77.4, -55.6], [63.65, -44.6], [63.5, -43.9], [60.2, -43.9]]];
const PLAZA = [...CURB, [77.4, -55.6], [63.4, -44.6], ...DOORS[0]];
const ISLAND = [[32.1, 2], [31.2, -1.6], [29.2, -4.6], [26.5, -6], [23.2, -6.2], [20.4, -5], [10, 2.6], [.6, 8.6], [-.9, 11], [-1, 14.6], [-.3, 18], [1.6, 23], [5.6, 30], [12.6, 39.4], [17.6, 45], [21, 48.4], [24, 50], [27.4, 49.5], [30.4, 46.8], [32.1, 43]];
// The roads: Milwaukee, the new Kedzie, the old terminal drive and Schubert's end, cut off just past the crosswalks
const FAR = { south: [[41, -64.8], [43, -60], [42.8, -56.5], [40.8, -51.5], [32.7, -43.8], [29, -41], [24, -38.5], [17.66, -31.46]], west: [[-27.4, 25.4], [-22.4, 23.4], [-17, 23], [-14.4, 26], [-8.6, 33], [-8.3, 37], [-6.8, 39.6], [3, 51.6], [6.4, 55], [28, 81], [33.4, 86], [34.4, 88.6], [32.8, 91], [31, 93]], north: [[54, 94.2], [53.8, 91.4], [55, 89], [57.6, 87.6], [61.7, 86.8]] };
const ROAD = [...CURB, [73.6, -66], [66, -74], [58, -77.4], [50.4, -76.6], ...FAR.south, [10.4, -23.4], [-36.5, 14.8], ...FAR.west, [39.4, 101.4], [45, 100.6], ...FAR.north, [61.7, 76.8]];
const PAD = [[13.18, -26.49], [17.66, -31.46], [14.2, -35.66], [2.4, -49.92], [-2.75, -45.68], [9.03, -31.38]];     // round the west entrance, out to the curb
const WALK = [[60, 52], [60, 42.8], [56, 42.4], [55.9, 33], [56.2, 24], [56.5, 12], [56.9, 0], [57.1, -10], [57.2, -30.5], [56.4, -35.4], [54, -36], [51.6, -34.6], [50.2, -31.6], [50.2, -5], [50.2, 9.8], [46.8, 9.8], [46.6, 14.5],
  [46.4, 37], [50, 40], [50.2, 60], [48.4, 65], [48.4, 68], [49.6, 70], [51.6, 70.8], [55, 70.8], [55.2, 52]];
const NBED = [[48.3, 63.2], [49.8, 62.8], [50.4, 61.4], [50.4, 57], [50.4, 44], [50.8, 41], [50.2, 38.9], [48.8, 37.4], [46.8, 36.9], [44.9, 38.2], [44, 41], [42.4, 43.6], [41.1, 46], [40.8, 53], [41.5, 56], [44, 58.8], [46.4, 62]];
const SBED = [[48.2, 10], [49.9, 9.4], [51.1, 7.4], [51.4, 4.6], [51.4, -6.2], [47, -10], [43, -14.1], [40.8, -14], [39, -12.8], [38.1, -10.6], [38.4, -8], [40.6, -4], [42.4, .4], [44.1, 5], [45.6, 8.8], [46.8, 9.9]];
const PLANTERS = [[57.4, 61.5, 52], [57.8, 40, 36.8], [58.2, 22.7, 13.1], [58.6, 1.3, -8.3], [59, -22.2, -25.4]].map(([e, n, s]) => ({ x: e - .9, n: n + .8, s: s - .6 }));
const MID = { x0: 46, x1: 50.4, s: 20, n: 30.4 };
const WEST = [[2.38, -49.86], [-2.67, -45.72], [9.09, -31.45], [14.14, -35.61]];                    // OSM 163892671
// what the model hides on the map: OSM's canopy, the glass enclosure, the elevator and the west entrance
const OSM = {
  163892975: [[21.14, 4.53], [20.75, 27.39], [20.57, 38.2], [30.58, 38.36], [30.77, 27.49], [31.15, 4.69]],
  1508643374: [[23.38, 6.23], [28.57, 6.32], [28.22, 25.15], [23.02, 25.05]],
  1110335656: [[21.14, 4.53], [23.7, 4.57], [23.75, 1.38], [21.18, 1.33]],
  163892671: WEST,
};
const shift = (o) => [(REF[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - REF[1]) * 111070];
const rings = (list, o) => { const [ox, oz] = shift(o); return list.map((r) => [...r, r[0]].flatMap(([x, n]) => [x + ox, -n + oz])); };
export function laPlacitaSite(origin = LA_PLACITA_CENTRE) { return rings([ROAD, PLAZA, PAD], origin); }
// The elevator housing (way 1110335656) and an old bus shelter (1175512983) are so small that the map, which pulls footprints in by
// 0.75 m, would keep its gray copies: these two rings are their boxes grown by 1.3 m
const SMALL = [[[19.84, 0.03], [25.05, 0.03], [25.05, 5.86], [19.84, 5.86]], [[4.65, 1.82], [11.54, 1.82], [11.54, 8.36], [4.65, 8.36]]];
export function laPlacitaBuildingFootprints(origin = LA_PLACITA_CENTRE) { return [...rings(Object.values(OSM), origin), ...rings(SMALL, origin)]; }

// ---------- small helpers ----------
const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const mod = (a, n) => ((a % n) + n) % n;
const inside = (p, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
// points on an arc round (cx, cn); angles in degrees, 0 = east, 90 = north
const arc = (cx, cn, r, a0, a1, n = 8, rn = r) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cn + rn * Math.sin(a)]; });
// a rectangle with rounded corners, counterclockwise from the south-east
const rounded = (x0, s, x1, n, r, k = 6) => [...arc(x1 - r, s + r, r, -90, 0, k), ...arc(x1 - r, n - r, r, 0, 90, k), ...arc(x0 + r, n - r, r, 90, 180, k), ...arc(x0 + r, s + r, r, 180, 270, k)];
// a polyline moved sideways by d (to the left of its direction)
const beside = (p, d, closed = false) => p.map((q, i) => {
  const a = p[i - 1] || (closed ? p[p.length - 1] : null), b = p[i + 1] || (closed ? p[0] : null), dir = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return [(v[0] - u[0]) / l, (v[1] - u[1]) / l]; };
  const s = a ? dir(a, q) : dir(q, b), t = b ? dir(q, b) : s; let nx = -(s[1] + t[1]) / 2, ny = (s[0] + t[0]) / 2; const k = Math.max(.35, nx * nx + ny * ny);
  return [q[0] + nx / k * d, q[1] + ny / k * d];
});
// points every `step` metres along a polyline, with the heading there
const along = (p, step, start = 0) => { const out = []; let left = start; for (let i = 0; i + 1 < p.length; i++) { const [a, b] = [p[i], p[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (; left <= l; left += step) out.push([a[0] + (b[0] - a[0]) * left / l, a[1] + (b[1] - a[1]) * left / l, Math.atan2(b[1] - a[1], b[0] - a[0])]); left -= l; } return out; };

// ---------- painted surfaces ----------
const RED = ["#966967", "#8f6260", "#9c706d", "#8b5f5d"], CREAM = ["#c6b590", "#bfad87", "#ccbc99"], WHITE = ["#e6e3da", "#dedbd1"];
function painted(THREE) {
  const make = (w, h, draw, repeat) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  };
  const speckle = (g, w, h, n, seed, dark, light) => { const r = seeded(seed); for (let i = 0; i < n; i++) { g.fillStyle = r() < .5 ? dark : light; const s = 2 + r() * 22; g.beginPath(); g.ellipse(r() * w, r() * h, s, s * (.4 + r() * .6), r() * 3, 0, 7); g.fill(); } };
  // pavers in a grid, one colour list per cell, with a fine joint
  const pavers = (cols, rows, cw, ch, seed, colour) => make(cols * cw, rows * ch, (g, w, h) => {
    const r = seeded(seed); g.fillStyle = "#948376"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const c = colour(i, j); g.fillStyle = c[Math.floor(r() * c.length)]; g.fillRect(i * cw, j * ch, cw - 1, ch - 1); }
  });
  // Every paver is 0.1 m square. South: the motif is drawn in blocks of 3 pavers, 6 blocks wide and 14 deep: a white
  // square with a red middle on a stepped cream band, then a square spiral in the red. Each repeat to the east sits 6
  // blocks further north (j counts south). R red, C cream, W white.
  const MOTIF = ["RWWCCC", "RWWCCC", "CCCCCC", "CCCCCC", "CCCCCC", "RRRRRR", "RCCCRR", "RCRCRR", "RCRCRR", "RRRCRR", "CCCCRR", "RRRRRC", "RRRRCC", "RRRCCC"];
  const wave = (i, j) => {
    const I = i - 40, k = Math.floor(I / 18), c = mod(I, 18), r = mod(j - 65 + 18 * k, 42), ch = MOTIF[Math.floor(r / 3)][Math.floor(c / 3)];
    return ch === "R" ? RED : ch === "C" ? CREAM : (c === 5 || c === 6) && (r === 2 || r === 3) ? RED : WHITE;
  };
  // Middle: a lattice of diamonds, 24 pavers across, outlined in white: red with white flecks to the west, lace in the
  // middle, whole red diamonds and then cream to the east.
  const lace = (i, j) => {
    const I = i - 30, J = j - 152, s = I + J, t = I - J, a = Math.floor((s + 12) / 24), b = Math.floor((t + 12) / 24), m = a + b, ds = s - 24 * a, dt = t - 24 * b, k = Math.max(Math.abs(ds), Math.abs(dt)), edge = ds === -12 || dt === -12;
    if (m <= -1) return mod(s, 6) === 0 && mod(t, 6) === 0 ? WHITE : RED;
    if (m <= 1) return edge ? WHITE : k >= 9 ? RED : k >= 8 ? WHITE : k >= 5 ? CREAM : k === 4 ? WHITE : RED;
    if (m === 2) return edge || (Math.abs(ds) === 5 && Math.abs(dt) === 5) || k === 0 ? WHITE : RED;
    return (m === 3 && ((ds === -12 && dt < 0) || (dt === -12 && ds < 0))) || k === 2 ? WHITE : k < 2 ? RED : CREAM;
  };
  // North: butterflies, two wings meeting at a point, in staggered rows of three and two, drawn as separate north-south
  // dashes: white at the wing tips and the ends of each dash, cream inside.
  const wing = (i, j) => {
    const row = Math.floor((j - 5) / 12), odd = mod(row, 2), dy = j - 5 - row * 12 - 5.5, x = i - 5 - (odd ? 9 : 0), n = Math.floor(x / 18), dx = x - n * 18 - 8, a = Math.abs(dx);
    if (row < 0 || row > 9 || n < 0 || n > (odd ? 1 : 2) || a > 7 || a % 2 === 0) return RED;
    const h = a / 7 * 5.5; return Math.abs(dy) > h ? RED : a === 7 || Math.abs(dy) > h - 1 ? WHITE : CREAM;
  };
  const plain = (base, seed, dark, light, joints) => make(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speckle(g, w, h, 170, seed, dark, light); joints?.(g, w, h); }, true);
  return {
    southA: pavers(72, 125, 8, 8, 1, wave), southB: pavers(72, 125, 8, 8, 12, (i, j) => wave(i, j + 125)), middle: pavers(76, 196, 5, 5, 2, lace), north: pavers(62, 130, 7, 7, 3, wing),
    concrete: plain("#bcb9b0", 4, "rgba(120,115,105,.025)", "rgba(235,232,222,.03)", (g, w, h) => { g.fillStyle = "rgba(95,92,86,.55)"; for (const k of [0, 256]) { g.fillRect(k, 0, 2, h); g.fillRect(0, k, w, 2); } }),
    // light warm asphalt: fine mottling, a few square patches, long seams and thin sealed cracks
    asphalt: plain("#cbc9c3", 14, "rgba(150,146,138,.07)", "rgba(224,221,213,.07)", (g, w, h) => {
      const r = seeded(15); for (let i = 0; i < 5; i++) { g.fillStyle = r() < .6 ? "rgba(160,157,150,.20)" : "rgba(222,220,213,.25)"; g.fillRect(20 + r() * 380, 20 + r() * 380, 30 + r() * 70, 24 + r() * 60); }
      g.fillStyle = "rgba(140,137,130,.26)"; g.fillRect(0, 170, w, 2); g.fillRect(0, 425, w, 2); g.strokeStyle = "rgba(134,131,124,.28)"; g.lineWidth = 1.5; for (let i = 0; i < 4; i++) { let x = 60 + r() * 380, y = 40 + r() * 200; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) g.lineTo(x += r() * 16 - 8, y += 10 + r() * 14); g.stroke(); }
    }),
    // the soft shadow a bus stands in: dark under the body, fading out past its sides
    busShade: make(256, 96, (g, w, h) => { for (let i = 0; i < 22; i++) { g.fillStyle = "rgba(38,36,34,.062)"; const d = 1 + i * 1.05, e = d * .95; g.beginPath(); g.roundRect(d, e, w - 2 * d, h - 2 * e, 24 - i * .7); g.fill(); } }),
    // the buses' destination signs, amber on dark: route 56 above, route 76 below
    signs: make(512, 160, (g) => { g.fillStyle = "#23211d"; g.fillRect(0, 0, 512, 160); g.fillStyle = "#ffb02e"; g.font = "bold 56px 'Helvetica Neue', Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("56 Milwaukee", 256, 42, 480); g.fillText("76 Diversey", 256, 122, 480); }),
    // dark stone-look slabs, 0.9 x 0.45 m in running bond; the drawing is turned 45 degrees on the ground
    slabs: make(512, 512, (g) => { const r = seeded(5); g.fillStyle = "#606366"; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const v = 124 + r() * 14 | 0, x = i * 128 + (j % 2) * 64; g.fillStyle = `rgb(${v},${v + 3},${v + 5})`; g.fillRect(x, j * 64, 126, 62); if (x + 128 > 512) g.fillRect(x - 512, j * 64, 126, 62); } speckle(g, 512, 512, 80, 6, "rgba(70,72,76,.05)", "rgba(190,192,194,.05)"); }, true),
    stage: make(512, 512, (g) => { const r = seeded(7), blue = ["#4a66ad", "#5b78bd", "#3f5aa0"]; g.fillStyle = "#83878a"; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 40; j++) for (let i = -1; i < 20; i++) { const v = 150 + r() * 14 | 0; g.fillStyle = r() < .085 ? blue[r() * 3 | 0] : `rgb(${v},${v + 4},${v + 8})`; g.fillRect(i * 25.6 + (j % 2) * 12.8, j * 12.8, 24.6, 11.8); } }),
    grate: make(400, 1024, (g, w, h) => { g.fillStyle = "#2f2421"; g.fillRect(0, 0, w, h); g.fillStyle = "#5a4038"; for (let x = 0; x < w; x += 10) g.fillRect(x, 0, 4, h); g.fillStyle = "#4d362f"; for (let y = 0; y < h; y += 12) g.fillRect(0, y, w, 3); g.fillStyle = "#6b4a3e"; for (let k = 0; k <= 5; k++) g.fillRect(0, Math.min(h - 8, k * h / 5 - 4), w, 8); g.fillRect(w / 2 - 4, 0, 8, h); g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h); }),
    // the canopy's old flat roof: a gray-tan field, darker where water stands, with streaks and seams
    roof: make(320, 1024, (g, w, h) => { g.fillStyle = "#978e80"; g.fillRect(0, 0, w, h); speckle(g, w, h, 260, 8, "rgba(74,66,56,.10)", "rgba(196,188,172,.10)"); const r = seeded(9); for (let i = 0; i < 26; i++) { const x = r() * w, y = r() * h, s = 26 + r() * 60, q = g.createRadialGradient(x, y, 2, x, y, s); q.addColorStop(0, "rgba(66,58,50,.30)"); q.addColorStop(.8, "rgba(66,58,50,.16)"); q.addColorStop(1, "rgba(66,58,50,0)"); g.fillStyle = q; g.fillRect(x - s, y - s, 2 * s, 2 * s); } g.fillStyle = "rgba(70,64,56,.35)"; for (let k = 1; k < 9; k++) g.fillRect(0, k * h / 9, w, 2); g.strokeStyle = "rgba(205,198,184,.55)"; g.lineWidth = 9; g.strokeRect(5, 5, w - 10, h - 10); }),
    pale: plain("#cfcabd", 10, "rgba(90,82,70,.10)", "rgba(240,236,226,.10)"),
    soil: plain("#66783f", 11, "rgba(58,62,34,.22)", "rgba(128,146,84,.22)"),
  };
}

export function buildLaPlacita({ THREE, origin = LA_PLACITA_CENTRE, letters = true, buses = true } = {}) {
  const root = new THREE.Group(); root.name = "la-placita"; const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const T = painted(THREE), rnd = seeded(2623);
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .9, metalness: 0, ...o }), tex = (map) => std(0xffffff, { map });
  const M = {
    concrete: tex(T.concrete), slabs: tex(T.slabs), southA: tex(T.southA), southB: tex(T.southB), middle: tex(T.middle), north: tex(T.north), stage: tex(T.stage), grate: tex(T.grate), roof: tex(T.roof), pale: tex(T.pale), soil: tex(T.soil),
    asphalt: tex(T.asphalt), busShade: std(0xffffff, { map: T.busShade, transparent: true, depthWrite: false }), pad: std(0xe4e2dc, { map: T.concrete }), yellow: std(0xd9b24a), coach: std(0xeeede8, { roughness: .7 }), band: std(0x27479c, { roughness: .7 }), stripe: std(0xc23a40, { roughness: .7 }), pane: std(0x56646d, { roughness: .55 }), signs: std(0xffffff, { map: T.signs, emissive: 0xffffff, emissiveMap: T.signs, emissiveIntensity: .35 }),
    rim: std(0xc3c0b7), seat: std(0x9d9d97), stain: std(0xa48a6b), redlane: std(0x8a453d), green: std(0x4f9a52), line: std(0xe2e2dc),
    black: std(0x26282a, { roughness: .7 }), steel: std(0x9ea3a5, { roughness: .6, metalness: .1 }), blue: std(0x2079bd, { roughness: .7 }), white: std(0xdfddd3), under: std(0xd2cfc4),
    glass: std(0x9fb4b8, { transparent: true, opacity: .38, roughness: .55, depthWrite: false, side: THREE.DoubleSide }), frost: std(0x8f9a9b, { roughness: .6 }),
    tread: std(0x8b8a85), deep: std(0x55565a), shadow: std(0x303236), bark: std(0x6f6253), lamp: std(0xf0e6c8, { emissive: 0x7a6a3c, emissiveIntensity: .35, roughness: .6 }),
    leaf: std(0x6f8f45, { side: THREE.DoubleSide }), grass: std(0x7f9850, { side: THREE.DoubleSide }), shrub: std(0x5c7d42, { side: THREE.DoubleSide }),
    // the letters face west, away from the map's light: a little glow keeps their paint bright
    Lred: std(0xe2572f, { emissive: 0xe2572f, emissiveIntensity: .22 }), Lnavy: std(0x1f2f63, { emissive: 0x1f2f63, emissiveIntensity: .22 }), Lyellow: std(0xf8c832, { emissive: 0xf8c832, emissiveIntensity: .22 }), Lwhite: std(0xf5f3ec, { emissive: 0xf5f3ec, emissiveIntensity: .22 }),
  };
  // Triangles collected per material, then one mesh each. Points are [east, north, up].
  let bins = new Map();
  const bin = (m) => { let b = bins.get(m); if (!b) bins.set(m, b = { p: [], n: [], u: [] }); return b; };
  let lift = 0;                                                                                                   // the plaza and the island stand a curb higher than the road
  const tri = (m, a, b, c, uv) => {
    const g = bin(m), A = [a, b, c].map((q) => [q[0], q[2] + lift, -q[1]]), e = [0, 1, 2].map((i) => A[1][i] - A[0][i]), f = [0, 1, 2].map((i) => A[2][i] - A[0][i]);
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1;
    A.forEach((q, i) => { g.p.push(q[0], q[1], q[2]); g.n.push(n[0] / l, n[1] / l, n[2] / l); const t = uv ? uv([a, b, c][i]) : [0, 0]; g.u.push(t[0], t[1]); });
  };
  const quad = (m, a, b, c, d, uv) => { tri(m, a, b, c, uv); tri(m, a, c, d, uv); };
  const fit = (x0, s, x1, n) => (q) => [(q[0] - x0) / (x1 - x0), (q[1] - s) / (n - s)], tile = (k) => (q) => [q[0] / k, q[1] / k], turned = (k) => (q) => [(q[0] + q[1]) * .7071 / k, (q[1] - q[0]) * .7071 / k];
  const ccw = (r) => THREE.ShapeUtils.area(r.map(([x, y]) => new THREE.Vector2(x, y))) < 0 ? [...r].reverse() : r;
  // a flat outline at height y (facing up, or down), with holes
  const flat = (m, ring, y, uv, holes = [], down = false) => {
    const R = ccw(ring), H = holes.map((h) => ccw(h).reverse()), all = [...R, ...H.flat()], v = (r) => r.map(([x, n]) => new THREE.Vector2(x, n));
    for (const f of THREE.ShapeUtils.triangulateShape(v(R), H.map(v))) { let [a, b, c] = f.map((i) => [...all[i], y]); if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0) !== down) [b, c] = [c, b]; tri(m, a, b, c, uv); }
  };
  const sides = (m, ring, y0, y1, uv) => { const R = ccw(ring); R.forEach((a, i) => { const b = R[(i + 1) % R.length]; quad(m, [...a, y0], [...b, y0], [...b, y1], [...a, y1], uv); }); };
  const prism = (m, ring, y0, y1, uv, bottom = false) => { flat(m, ring, y1, uv); sides(m, ring, y0, y1); if (bottom) flat(m, ring, y0, uv, [], true); };
  const box = (m, x0, s, y0, x1, n, y1, bottom = true) => prism(m, [[x0, s], [x1, s], [x1, n], [x0, n]], y0, y1, undefined, bottom);
  // a wall along a path, w wide, cut into blocks with open joints, a little narrower at its foot
  const wall = (m, path, w, y0, y1, block = 0, taper = .05) => {
    const L = beside(path, w / 2), R = beside(path, -w / 2), l = beside(path, w / 2 - taper), r = beside(path, -w / 2 + taper);
    const run = (i, j) => {
      for (let k = i; k < j; k++) { quad(m, [...R[k], y1], [...R[k + 1], y1], [...L[k + 1], y1], [...L[k], y1]); quad(m, [...r[k], y0], [...r[k + 1], y0], [...R[k + 1], y1], [...R[k], y1]); quad(m, [...l[k + 1], y0], [...l[k], y0], [...L[k], y1], [...L[k + 1], y1]); }
      quad(m, [...l[i], y0], [...r[i], y0], [...R[i], y1], [...L[i], y1]); quad(m, [...r[j], y0], [...l[j], y0], [...L[j], y1], [...R[j], y1]);
    };
    run(0, path.length - 1);
    // the joints between blocks: thin dark lines raised over the top and faces
    if (block) for (const [x, n, a] of along(path, block, block)) { const dx = Math.cos(a) * .012, dn = Math.sin(a) * .012, q = (s, y, k) => [x - Math.sin(a) * s + dx * k, n + Math.cos(a) * s + dn * k, y], W = w / 2 + .021;
      quad(M.deep, q(-W, y1 + .02, -1), q(-W, y1 + .02, 1), q(W, y1 + .02, 1), q(W, y1 + .02, -1)); quad(M.deep, q(-W, y0 + .02, -1), q(-W, y0 + .02, 1), q(-W, y1 + .02, 1), q(-W, y1 + .02, -1)); quad(M.deep, q(W, y0 + .02, 1), q(W, y0 + .02, -1), q(W, y1 + .02, -1), q(W, y1 + .02, 1)); }
  };
  const lane = (m, path, w, y) => { const L = beside(path, w / 2), R = beside(path, -w / 2); for (let k = 0; k + 1 < path.length; k++) quad(m, [...R[k], y], [...R[k + 1], y], [...L[k + 1], y], [...L[k], y]); };
  const flush = (into, prefix = "") => { for (const [m, b] of bins) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); const me = new THREE.Mesh(g, m); me.name = prefix + Object.keys(M).find((k) => M[k] === m); me.castShadow = me.receiveShadow = true; into.add(me); } bins = new Map(); };
  // Repeated parts: draw one with the same helpers, then place it many times. at: [east, north, up, turn, scale]
  const repeat = (name, at, draw) => {
    const keep = bins, up = lift; bins = new Map(); lift = 0; draw(); lift = up; const made = bins; bins = keep; const d = new THREE.Object3D();
    for (const [m, b] of made) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
      const I = new THREE.InstancedMesh(g, m, at.length); I.name = name; at.forEach(([x, n, y = 0, turn = 0, s = 1], i) => { d.position.set(x, y + lift, -n); d.rotation.y = turn; d.scale.setScalar(s); d.updateMatrix(); I.setMatrixAt(i, d.matrix); }); I.instanceMatrix.needsUpdate = true; I.castShadow = I.receiveShadow = true; root.add(I); }
  };
  // an open tube of k sides between two points
  const tube = (m, a, b, ra, rb = ra, k = 5) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A).normalize(), u = Math.abs(d.z) > .9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1), e = u.clone().cross(d).normalize(), f = d.clone().cross(e), P = (c, r, i) => { const t = i / k * 2 * Math.PI, x = Math.cos(t) * r, y = Math.sin(t) * r; return [c[0] + e.x * x + f.x * y, c[1] + e.y * x + f.y * y, c[2] + e.z * x + f.z * y]; }; for (let i = 0; i < k; i++) quad(m, P(a, ra, i), P(a, ra, i + 1), P(b, rb, i + 1), P(b, rb, i)); };

  // ---------- the ground ----------
  const G = .03, STAIR = [[23.9, 13.4], [27.7, 13.4], [27.7, 24.2], [23.9, 24.2]];
  // Roads first. Heights over the map's ground: asphalt 2 cm, concrete and painted lanes 4 cm, lines 6 cm, curbs 17 cm.
  const Y = { road: .02, pad: .04, line: .06 };
  flat(M.asphalt, ROAD, Y.road, turned(14), [ISLAND]);
  const east = CURB.slice(9, 18); flat(M.pad, [[32.1, 45.4], ...east, [30.4, -3], [31.2, -1.6], [32.1, 2]], Y.pad - .01, tile(6));         // the old terminal drive is concrete
  const side = (path, a, b) => [...beside(path, a), ...beside(path, b).reverse()];                                 // a band beside a path, from a to b metres to its left
  flat(M.pad, side([[16.6, -2.4], [10, 2.6], [1.4, 8.1]], -.05, 3.15), Y.pad, tile(6)); flat(M.pad, side([[24, -38.5], [29, -41], [32.7, -43.8], [40.4, -51.1]], .05, 3.1), Y.pad, tile(6));  // bus pads
  flat(M.redlane, side([[-.6, 17], [1.6, 23], [5.6, 30], [12.6, 39.4], [17.6, 45], [20.6, 48]], .12, 3.4), Y.pad); lane(M.line, beside([[-.6, 17], [1.6, 23], [5.6, 30], [12.6, 39.4], [17.6, 45], [20.6, 48]], 3.6), .14, Y.line);
  flat(M.redlane, [[32.4, 2.4], [36.2, 2.4], [36.2, 45], [32.4, 45]], Y.line - .01); lane(M.line, [[36.42, 2.4], [36.42, 45]], .16, Y.line); lane(M.line, [[39.2, 12], [39.2, 40]], .12, Y.line);
  const cutPath = (p, on, off) => { const L = p.slice(1).reduce((t, q, i) => t + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0); for (const [x, n, a] of along(p, on + off)) { if (Math.hypot(p.at(-1)[0] - x, p.at(-1)[1] - n) < on || L < on) continue; lane(M.line, [[x, n], [x + Math.cos(a) * on, n + Math.sin(a) * on]], .12, Y.line); } };
  // a ladder crosswalk from curb to curb: bars along the traffic
  const ladder = (a, b, w = 3, m = M.line) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], k = Math.floor(l / 1.2); for (let i = 0; i < k; i++) { const t = (l - k * 1.2) / 2 + .3 + i * 1.2, c = [a[0] + e[0] * (t + .3), a[1] + e[1] * (t + .3)]; lane(m, [[c[0] - e[1] * w / 2, c[1] + e[0] * w / 2], [c[0] + e[1] * w / 2, c[1] - e[0] * w / 2]], .6, Y.line); } };
  // Kedzie: double yellow line, lane lines, the edge of the buffered parking and bike lane, stop bar
  { const y = [[-9.3, 21.2], [7.9, 41], [27.6, 63.2], [36, 74.2]]; for (const d of [-.15, .15]) lane(M.yellow, beside(y, d), .12, Y.line); }
  lane(M.line, [[-5.4, 31], [5, 43.6]], .12, Y.line); cutPath([[5, 43.6], [14.3, 55], [30, 75.4]], 3, 4.5); lane(M.line, [[4.4, 49.6], [26.4, 75.8]], .12, Y.line); lane(M.line, [[-13.4, 24.8], [-9.6, 21.6]], .5, Y.line);
  // Milwaukee: lanes either side of the median, the parking line by the furniture row, stop bars, the hatched box
  cutPath([[26, -22.6], [50, -46.6]], 3, 5); lane(M.line, [[8.6, -14.4], [42.6, -49.4]], .12, Y.line); lane(M.line, [[7, -19.6], [27, -37.4]], .12, Y.line); cutPath([[-10, .4], [8, -13.6]], 3, 5);
  lane(M.line, [[-3.4, 2.4], [0, 6.9]], .5, Y.line); lane(M.line, [[42.4, -53], [46, -49.8]], .5, Y.line);
  { const b = [[15.4, -12], [21, -6.6], [27.4, -13.4], [21.6, -18.8]], m = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; b.forEach((p, i) => lane(M.line, [p, b[(i + 1) % 4]], .14, Y.line)); for (const t of [1 / 3, 2 / 3]) lane(M.line, [m(b[0], b[1], t), m(b[3], b[2], t)], .11, Y.line + .02); for (const t of [1 / 3, 2 / 3]) lane(M.line, [m(b[0], b[3], t), m(b[1], b[2], t)], .11, Y.line); }
  for (const [a, b] of [[[-18.5, 21.8], [-2.8, 15.8]], [[-33.6, 15.8], [-26, 23.6]], [[31.2, 47.8], [35.7, 52]], [[29, -6.6], [31.4, -12.4]], [[35, 85.4], [40.2, 82.6]], [[43, 81], [46.4, 79.2]], [[45.8, 98.6], [53.2, 93]], [[33.4, 92.6], [39.8, 99]], [[59.9, 86.8], [59.9, 78.2]], [[42.4, -65.2], [50.4, -74.6]], [[71.6, -65.8], [65.8, -72.2]]]) ladder(a, b);
  ladder([29.2, 50.6], [33.4, 55.6], 1.8, M.green);                                                               // the bikeway's crossing between island and plaza
  // medians, and a curb where the road meets blocks this model doesn't draw
  prism(M.rim, side([[9, -9.6], [30, -30.6], [46.6, -48.2]], -.6, .6), .02, .17); prism(M.rim, [...arc(43, 84.2, 1, -30, 150, 6), [36, 75.8], [37.8, 74.6]], .02, .17);
  for (const f of [FAR.south, FAR.west, FAR.north]) wall(M.rim, beside(f, .1), .25, 0, .17, 0, 0);
  // The plaza: level from its curb to 1.6 m off the shops, then a gentle ramp down to their doors
  lift = .14; const LOW = G - .14, upper = beside(FRONTS, -1.6), lower = beside(FRONTS, -.15), curbs = (path) => { for (let i = 0; i + 1 < path.length; i++) quad(M.rim, [...path[i], -.12], [...path[i + 1], -.12], [...path[i + 1], G], [...path[i], G]); };
  flat(M.concrete, [...CURB, ...[...upper].reverse()], G, tile(6)); curbs([upper[0], ...CURB, upper.at(-1)]); lane(M.rim, beside(CURB, .1), .2, G + .02);
  for (let i = 0; i + 1 < upper.length; i++) quad(M.concrete, [...upper[i], G], [...upper[i + 1], G], [...lower[i + 1], LOW], [...lower[i], LOW], tile(6));
  flat(M.concrete, [...lower.slice(0, 7), ...DOORS[0]], LOW, tile(6)); flat(M.concrete, [...lower.slice(7), ...DOORS[1]], LOW, tile(6));
  tri(M.rim, [...lower[0], LOW], [...upper[0], LOW], [...upper[0], G]); tri(M.rim, [...upper.at(-1), LOW], [...lower.at(-1), LOW], [...upper.at(-1), G]);
  flat(M.concrete, ISLAND, G, tile(6), [STAIR]); sides(M.rim, ISLAND, -.12, G);
  flat(M.slabs, WALK, .05, turned(3.6));
  lane(M.green, [[35.3, 57.4], [46.2, 70.8], [48.4, 75.6]], 2, .05);                                               // Kedzie Bikeway, north
  lane(M.green, [[32.2, -14.6], [35.2, -19.6], [43.9, -29.8], [52.8, -40], [59.4, -47.6], [66, -55], [71, -60.4]], 1.9, .05);   // along Milwaukee
  lane(M.green, [[24.6, -4.6], [20, -2], [6, 8.2], [2.9, 11.6], [2.9, 15.4], [4.4, 20.4], [12, 30], [20.6, 40.4], [27.6, 48.4]], 1.9, .05);  // round the station's island

  // ---------- the three patterned pavings, each in a flush concrete rim ----------
  const south = [...arc(52.6, -28.9, 1.4, -90, 0, 6), ...arc(52.4, -7.6, 1.6, 0, 90, 6), [51, -6], [51, -13], [46.8, -13], [46.8, -14.6], [47.5, -14.7], ...arc(48.9, -28.9, 1.4, 180, 270, 6)];
  const middle = rounded(43.7, 13.9, 51.2, 33.5, 1.5), north = rounded(46.8, 44.8, 53, 57.8, 1.9);
  for (const r of [south, middle, north]) flat(M.rim, beside(ccw(r), -.25, true), .07);
  {
    // two sheets, north and south of -18.5, so each paver gets 8 pixels
    const cut = (keep) => { const o = []; south.forEach((a, i) => { const b = south[(i + 1) % south.length], ia = keep * (a[1] + 18.5) >= 0, ib = keep * (b[1] + 18.5) >= 0; if (ia) o.push(a); if (ia !== ib) { const t = (-18.5 - a[1]) / (b[1] - a[1]); o.push([a[0] + (b[0] - a[0]) * t, -18.5]); } }); return o; };
    flat(M.southA, cut(1), .09, fit(46.8, -18.5, 54, -6)); flat(M.southB, cut(-1), .09, fit(46.8, -31, 54, -18.5));
  }
  flat(M.middle, middle, .09, fit(43.7, 13.9, 51.3, 33.5)); flat(M.north, north, .09, fit(46.8, 44.8, 53, 57.8));

  // ---------- planting beds, seat walls, stage ----------
  flat(M.soil, NBED, .06, tile(4)); flat(M.soil, SBED, .06, tile(4));
  wall(M.rim, [...beside(NBED.slice(11), 0), ...NBED.slice(0, 3)], .16, 0, .15, 0, 0); wall(M.rim, SBED.slice(12), .16, 0, .15, 0, 0); wall(M.rim, SBED.slice(6, 13), .16, 0, .15, 0, 0);
  const H = .5;
  wall(M.seat, [[50.8, 58.05], [49.2, 58.05], ...arc(48.7, 55.95, 2.1, 90, 180, 8)], .6, 0, H, 1.5);                  // round the north paving's corners
  wall(M.seat, [[46.6, 48.4], ...arc(48.9, 46.9, 2.3, 180, 270, 8), [51, 44.6]], .6, 0, H, 1.5);
  wall(M.seat, [[46.6, 54.4], [46.6, 52.6]], .62, 0, H, .9); wall(M.seat, arc(48.4, 46.9, 3, 88, 20, 8), .55, .07, H, 1.3);
  wall(M.seat, [[46.9, 36.8], [48.6, 37.1], [49.9, 38.3], [50.7, 40]], .5, 0, H, 1.3); wall(M.seat, [[51.4, 4.8], [51.1, 7.5], [50, 9.3], [48.4, 10]], .5, 0, H, 1.3);
  // the stage: a broad concrete edge round gray pavers
  const stage = ccw([...arc(50.3, -6.3, 1, 0, 90, 4), ...arc(48, -9.9, 4.6, 90, 180, 12), [43.4, -13.2], ...arc(44.1, -13.4, .8, 200, 270, 3), ...arc(46.6, -9.4, 4.7, -90, 0, 12)]), deck = beside(stage, .95, true);
  flat(M.seat, stage, .6, undefined, [deck]); sides(M.seat, stage, .02, .6); { const R = [...deck].reverse(); R.forEach((a, i) => { const b = R[(i + 1) % R.length]; quad(M.seat, [...a, .5], [...b, .5], [...b, .6], [...a, .6]); }); }
  flat(M.stage, deck, .54, fit(43.3, -14.2, 51.3, -5.3));
  for (const [x, n, a] of along([...stage, stage[0]], 1.6, .8)) { const o = [-Math.sin(a), Math.cos(a)], t = [Math.cos(a) * .012, Math.sin(a) * .012], q = (d, y, k) => [x + o[0] * d + t[0] * k, n + o[1] * d + t[1] * k, y]; quad(M.deep, q(-.021, .62, -1), q(-.021, .62, 1), q(.93, .62, 1), q(.93, .62, -1)); quad(M.deep, q(-.021, .04, -1), q(-.021, .04, 1), q(-.021, .62, 1), q(-.021, .62, -1)); }
  wall(M.seat, [[43, -17.8], [46, -17.8], [49, -17.8], ...arc(49, -20.8, 3, 90, 12, 8)], .75, 0, H, 1.25); wall(M.seat, [[47.9, -20.4], [48, -24.6]], .8, .07, H, 1.05); wall(M.seat, arc(49.6, -25.6, 2.3, -88, 2, 8), .75, .07, H, 1.2);
  // the subway vent: a rust-stained frame and the grating
  flat(M.rim, [[43.4, -27.5], [47.5, -27.5], [47.5, -18.6], [43.4, -18.6]], .07); flat(M.stain, [[43.65, -27.3], [47.25, -27.3], [47.25, -18.8], [43.65, -18.8]], .09); flat(M.grate, [[43.85, -27.1], [47.05, -27.1], [47.05, -19], [43.85, -19]], .11, fit(43.85, -27.1, 47.05, -19));
  // the oval planter: a concrete curb, wider as a seat along its east side
  const oval = [...arc(48.2, 22.2, 2.05, 180, 360, 14), ...arc(48.2, 28.2, 2.05, 0, 180, 14)];
  wall(M.rim, [...oval, oval[0]], .3, .07, .5, 0, 0); flat(M.soil, beside(oval, .1, true), .36, tile(4)); wall(M.seat, [[50.25, 22.4], [50.25, 28]], .62, .07, .52, 1.4);
  const planters = PLANTERS.map(({ x, n, s }) => rounded(x - .95, s, x + .95, n, .8, 4));
  for (const r of planters) { wall(M.rim, [...r, r[0]], .15, 0, .18, 0, 0); flat(M.soil, r, .12, tile(4)); }

  // ---------- fences: posts and pickets repeated, rails in one piece ----------
  const fences = [...planters.map((r) => [r.concat([r[0]]), .15]), [[...arc(48.2, 28.2, 2.05, 5, 180, 14), [46.15, 27.6]], .48], [arc(48.2, 22.2, 2.05, 192, 350, 12), .48]], picket = [];
  for (const [p, y] of fences) { const run = y > .4 ? .5 : .55; for (const h of [y + .06, y + run, y + run - .1]) wall(M.black, p, .03, h, h + .03, 0, 0); for (const [x, n] of along(p, .24)) picket.push([x, n, y - .06]); }
  repeat("fence pickets", picket, () => { for (const [a, b] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]]) quad(M.black, [a[0] * .011, a[1] * .011, 0], [b[0] * .011, b[1] * .011, 0], [b[0] * .011, b[1] * .011, .6], [a[0] * .011, a[1] * .011, .6]); });

  // ---------- planting: established but still young (assumed) ----------
  // (the oval planter stays low, so the letters read from the street)
  const beds = [[NBED, .06, north], [SBED, .06, stage], [beside(oval, .35, true), .36, null], ...planters.map((r) => [beside(r, .22, true), .12, null])], grass = [], shrub = [];
  beds.forEach(([r, y, not], b) => {
    const xs = r.map((p) => p[0]), ns = r.map((p) => p[1]), step = b < 2 ? .54 : .47, keep = not && beside(ccw(not), -.65, true), edge = ccw(r);
    const inner = b < 2 ? beside(edge, .25, true) : edge;
    for (let x = Math.min(...xs); x < Math.max(...xs); x += step) for (let n = Math.min(...ns); n < Math.max(...ns); n += step) {
      const p = [x + rnd() * step, n + rnd() * step]; if (!inside(p, inner) || (keep && inside(p, keep))) continue;
      const drift = Math.sin(p[0] * 1.3 + p[1] * .55) + Math.sin(p[1] * .9 - p[0] * .4);                      // perennials and shrubs in drifts among the grasses
      (drift > .75 ? shrub : grass).push([p[0], p[1], y - .02, rnd() * 6.28, ((b < 2 ? .8 : .72) + rnd() * .45) * (b === 2 ? .5 : 1)]);
    }
  });
  repeat("grasses", grass, () => { const r = seeded(31); for (let i = 0; i < 14; i++) { const a = i * 2.4 + r() * .5, l = .14 + r() * .36, h = .3 + r() * .24, c = [Math.cos(a), Math.sin(a)], w = .06; tri(M.grass, [c[0] * .03 - c[1] * w, c[1] * .03 + c[0] * w, 0], [c[0] * .03 + c[1] * w, c[1] * .03 - c[0] * w, 0], [c[0] * l, c[1] * l, h]); } });
  repeat("shrubs and perennials", shrub, () => { const r = seeded(32); for (let i = 0; i < 13; i++) { const a = i * 2.4, q = Math.sqrt(i / 13) * .36, h = .5 * (1 - q * q * 3.4) + r() * .06, s = .15 + r() * .05, x = Math.cos(a) * q, n = Math.sin(a) * q, t = r() * 3; tri(M.shrub, [x + Math.cos(t) * s, n + Math.sin(t) * s, h - .07], [x + Math.cos(t + 2.1) * s, n + Math.sin(t + 2.1) * s, h + .03], [x + Math.cos(t + 4.2) * s, n + Math.sin(t + 4.2) * s, h - .02]); } tube(M.shrub, [0, 0, 0], [0, 0, .43], .3, .04, 6); });
  // Trees: two forms, 4.5 to 6 m
  const trees = [[48.4, 60.8], [44.8, 56.6], [43, 51.6], [43.4, 46.4], [47.2, 40.8], [48.2, 28.4], [48.1, 22.6], [48.2, 6.6], [46.2, 2.2], [49.6, -2.6], [43.6, -4.4], [40.8, -10.6], [56.5, 58.8], [56.5, 54], [56.9, 38.4], [57.3, 20], [57.3, 15.4], [57.7, -1], [57.7, -6], [58.1, -23.8], [36.4, -12.4]];
  const place = trees.map(([x, n], i) => [x, n, i === 20 ? .02 : .05, i * 2.1, .84 + rnd() * .3]);
  [0, 1].forEach((f) => repeat("trees", place.filter((_, i) => i % 2 === f), () => {
    const r = seeded(40 + f), W = f ? 1.05 : 1.35, C = f ? 3.6 : 3.4, V = f ? 1.75 : 1.45; tube(M.bark, [0, 0, 0], [.03, .02, 2], .07, .05, 6); tube(M.bark, [.03, .02, 2], [0, 0, C + V * .7], .05, .012, 5);
    for (let i = 0; i < 7; i++) { const a = i * 2.4, h = 1.9 + i * .32; tube(M.bark, [.02, .02, h], [Math.cos(a) * W * .7, Math.sin(a) * W * .7, h + .75], .022, .006, 3); }
    for (let i = 0; i < 370; i++) { const a = r() * 6.283, z = 2 * r() - 1, q = Math.sqrt(1 - z * z), k = .5 + .5 * Math.cbrt(r()), wob = 1 + .16 * Math.sin(a * 3 + z * 4), p = [Math.cos(a) * q * W * k * wob, Math.sin(a) * q * W * k * wob, C + z * V * k], s = .11 + r() * .08, t = r() * 6.283, tilt = .3 + r() * .9, u = [Math.cos(t) * s, Math.sin(t) * s, 0], v = [-Math.sin(t) * Math.cos(tilt) * s, Math.cos(t) * Math.cos(tilt) * s, Math.sin(tilt) * s];
      quad(M.leaf, p.map((c, j) => c - u[j]), p.map((c, j) => c - v[j]), p.map((c, j) => c + u[j]), p.map((c, j) => c + v[j])); }
  }));

  // ---------- lamps, benches, racks, bins, pergola ----------
  repeat("acorn lamps", [[49.3, -23.9], [51.7, -6.6], [47.5, 32.4], [49.4, 64.4]].map(([x, n]) => [x, n, .06]), () => {
    tube(M.rim, [0, 0, 0], [0, 0, .16], .34, .34, 10); flat(M.rim, arc(0, 0, .34, 0, 324, 9), .16); tube(M.black, [0, 0, .16], [0, 0, .5], .15, .09, 8); tube(M.black, [0, 0, .5], [0, 0, 3.25], .075, .06, 8); tube(M.black, [0, 0, 3.25], [0, 0, 3.42], .06, .16, 8);
    tube(M.lamp, [0, 0, 3.42], [0, 0, 3.72], .13, .21, 10); tube(M.lamp, [0, 0, 3.72], [0, 0, 4], .21, .1, 10); tube(M.black, [0, 0, 4], [0, 0, 4.06], .13, .09, 8); tube(M.black, [0, 0, 4.06], [0, 0, 4.25], .05, .004, 6);
  });
  // arm toward the street (local -east)
  repeat("street lights", [[40.3, 44, .02], [40.7, 3, .02], [31.6, -16.4, .02, .7], [51.6, -39.6, .02, .7]], () => {
    tube(M.black, [0, 0, 0], [0, 0, .9], .2, .13, 8); tube(M.black, [0, 0, .9], [0, 0, 8.9], .11, .07, 8); tube(M.black, [0, 0, 8.9], [0, 0, 9.3], .05, .005, 6); tube(M.black, [0, 0, 8.45], [-2.3, 0, 8.45], .04, .04, 5); tube(M.black, [0, 0, 7.9], [-.9, 0, 8.45], .03, .03, 4); tube(M.black, [-.6, 0, 5.9], [.6, 0, 5.9], .025, .025, 4);
    tube(M.black, [-2.2, 0, 8.45], [-2.2, 0, 8.05], .05, .07, 6); tube(M.black, [-2.2, 0, 8.05], [-2.2, 0, 7.75], .08, .26, 8); tube(M.lamp, [-2.2, 0, 7.77], [-2.2, 0, 7.6], .2, .1, 8);
  });
  // benches face the walk (local -east), backs to the planters
  const bench = [[55.2, 59.6], [55.2, 54], [55.6, 38.4], [55.9, 20.6], [55.9, 15.6], [56.4, .2], [56.4, -5.4], [56.8, -23.8]].map(([x, n]) => [x, n, .05]).concat([[30.2, 29.4, .03, Math.PI], [21.6, 31, .03]]);
  repeat("benches", bench, () => { for (const n of [-.85, .85]) { box(M.black, -.28, n - .03, 0, .24, n + .03, .43); box(M.black, .19, n - .03, .43, .25, n + .03, .86, false); box(M.black, -.28, n - .03, .6, .19, n + .03, .64); } for (let i = 0; i < 4; i++) box(M.black, -.26 + i * .115, -.82, .43, -.17 + i * .115, .82, .455, false); for (let i = 0; i < 3; i++) box(M.black, .2, -.82, .52 + i * .12, .24, .82, .61 + i * .12); });
  const U = [], uAt = (x, n, k, dx, dn, turn) => { for (let i = 0; i < k; i++) U.push([x + dx * i, n + dn * i, .02, turn]); };
  uAt(40.2, -19.4, 4, 0, -.95, 0); uAt(41.9, -19.4, 4, 0, -.95, 0); uAt(39.7, 48.6, 4, 0, 1, 0); uAt(11.1, -30.3, 3, .77, -.64, .88); for (const u of U.slice(-3)) u[2] = .02 - lift;
  repeat("bike racks", U, () => { const p = [[-.38, 0], [-.38, .55], [-.33, .72], [-.2, .83], [0, .87], [.2, .83], [.33, .72], [.38, .55], [.38, 0]]; for (let i = 0; i + 1 < p.length; i++) tube(M.steel, [p[i][0], 0, p[i][1]], [p[i + 1][0], 0, p[i + 1][1]], .03, .03, 5); });
  repeat("litter bins", [[52.5, 43.6, .05], [55.3, 24.2, .05], [30.4, 9.6, .03], [21.4, 26, .03]], () => { tube(M.black, [0, 0, 0], [0, 0, .85], .24, .3, 10); tube(M.black, [0, 0, .85], [0, 0, .92], .33, .27, 10); flat(M.shadow, arc(0, 0, .3, 0, 324, 9), .8); });
  box(M.black, 49.75, -4.95, .04, 50.65, -4.4, 1.35);                                                          // the dark cabinet behind the stage
  // pergola in front of 2647-2651, in two parts
  for (const [x0, s, x1, n] of [[53.9, 43.2, 59.8, 47], [56.7, 47.35, 59.8, 51.4]]) {
    for (const x of [x0 + .1, x1 - .1]) for (const q of [s + .1, n - .1]) box(M.black, x - .06, q - .06, .02, x + .06, q + .06, 2.62, false);
    for (const q of [s + .1, n - .1]) box(M.black, x0, q - .05, 2.62, x1, q + .05, 2.8); for (let n1 = s + .42; n1 < n - .3; n1 += .33) box(M.black, x0, n1 - .03, 2.84, x1, n1 + .03, 2.96); for (const x of [x0 + .1, x1 - .1]) box(M.black, x - .05, s + .16, 2.66, x + .05, n - .16, 2.84);
  }

  // ---------- the station's canopy: 32.7 x 10.3 m, top 4.5 m ----------
  lift = .14; const [x0, s0, x1, n0] = [20.7, 5.0, 31.0, 37.7], rect = (d) => [[x0 + d, s0 + d], [x1 - d, s0 + d], [x1 - d, n0 - d], [x0 + d, n0 - d]];
  sides(M.blue, rect(0), 3.78, 4.44); sides(M.white, rect(-.03), 4.44, 4.52); flat(M.white, rect(-.03), 4.52, undefined, [rect(.22)]); flat(M.white, rect(-.03), 4.44, undefined, [rect(.05)], true); sides(M.white, [...rect(.22)], 4.4, 4.52); { const R = [...rect(.22)].reverse(); R.forEach((a, i) => { const b = R[(i + 1) % 4]; quad(M.white, [...a, 4.4], [...b, 4.4], [...b, 4.52], [...a, 4.52]); }); }
  flat(M.roof, rect(.22), 4.42, fit(x0, s0, x1, n0)); flat(M.under, rect(0), 3.78, undefined, [], true);
  for (const n of [11, 17.2, 24, 30.8]) box(M.under, x0 + .3, n - .02, 3.74, x1 - .3, n + .02, 3.78);
  // four pairs of posts, each two square steel posts side by side
  for (const n of [7.2, 16.4, 25.7, 34.9]) for (const x of [22.35, 29.35]) { for (const d of [-.19, .19]) box(M.white, x - .17, n + d - .16, .03, x + .17, n + d + .16, 3.76, false); box(M.deep, x - .26, n - .43, .03, x + .26, n + .43, .1, false); }
  // Glass enclosure over the stair and escalator
  const glassWall = (a, b, y0, y1, bay, sill = .95) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], k = Math.max(1, Math.round(l / bay)), at = (t) => [a[0] + e[0] * t, a[1] + e[1] * t];
    quad(M.glass, [...a, y0 + .1], [...b, y0 + .1], [...b, y1 - .08], [...a, y1 - .08]);
    for (let i = 0; i <= k; i++) { const t = Math.min(l - .04, Math.max(.04, l * i / k)); wall(M.white, [at(t - .035), at(t + .035)], .09, y0, y1, 0, 0); }
    for (const [h, d] of [[y0, .1], [y0 + sill, .06], [y1 - .5, .05], [y1 - .08, .08]]) wall(M.white, [a, b], .075, h, h + d, 0, 0);
  };
  const [gx0, gs, gx1, gn] = [23.2, 6.3, 28.4, 25.1];
  glassWall([gx0, gs], [gx0, gn], .03, 3.7, 1.56); glassWall([gx1, gs], [gx1, gn], .03, 3.7, 1.56); glassWall([gx0, gs], [gx1, gs], .03, 3.7, 1.3); glassWall([gx0, gn], [gx0 + .75, gn], .03, 3.7, 1); glassWall([gx1 - .8, gn], [gx1, gn], .03, 3.7, 1);
  box(M.white, gx0 + .8, gn - .05, 2.7, gx1 - .85, gn + .05, 2.8); quad(M.glass, [gx0 + .8, gn, 2.8], [gx1 - .85, gn, 2.8], [gx1 - .85, gn, 3.62], [gx0 + .8, gn, 3.62]);
  // A stair and an escalator going down inside a pit; f maps (across, along the way down, up) to the ground
  const descent = (f, w, len, steps, split) => {
    const R = .17, run = .3, end = steps * run, D = steps * R, q = (m, ...p) => quad(m, ...p.map((v) => f(...v)));
    for (let i = 0; i < steps; i++) { const m = i < 5 ? M.tread : i < 10 ? M.deep : M.shadow, y = .03 - (i + 1) * R, a = i * run; q(m, [0, a, y], [split, a, y], [split, a + run, y], [0, a + run, y]); q(m, [0, a, y], [0, a, y + R], [split, a, y + R], [split, a, y]); }
    q(M.shadow, [0, end, .03 - D], [w, end, .03 - D], [w, len, .03 - D], [0, len, .03 - D]);                          // the landing, in shadow
    q(M.steel, [split, 0, .03], [split + .3, 0, .03], [split + .3, end, .03 - D + .02], [split, end, .03 - D + .02]);
    for (const [a, b, m] of [[0, end * .4, M.under], [end * .4, len, M.deep]]) for (const x of [0, w]) q(m, [x, a, .03], [x, b, .03], [x, b, .03 - D], [x, a, .03 - D]);
    q(M.shadow, [0, len, .03 - D], [w, len, .03 - D], [w, len, .03], [0, len, .03]);
    q(M.deep, [split + .3, 0, 0], [w, 0, 0], [w, end, -D], [split + .3, end, -D]);                       // the escalator's steps
    for (let i = 0; i < steps; i += 1) q(M.steel, [split + .55, i * run, .045 - i * R], [w - .25, i * run, .045 - i * R], [w - .25, i * run + .05, .045 - i * R - .029], [split + .55, i * run + .05, .045 - i * R - .029]);
    for (const x of [.09, split + .15, split + .45, w - .12]) { tube(M.black, f(x, 0, .95), f(x, end, .95 - D), .035, .035, 5); for (const t of [.02, .33, .66]) tube(M.steel, f(x, end * t, -D * t), f(x, end * t, .95 - D * t), .022, .022, 4); }
  };
  { const I = M.under.side; M.under.side = M.deep.side = M.shadow.side = M.tread.side = M.steel.side = THREE.DoubleSide; void I; }     // pit walls are seen from both sides
  descent((x, d, y) => [27.7 - x, 24.2 - d, y], 3.8, 10.8, 17, 1.9);
  wall(M.steel, [[23.9, 13.3], [27.7, 13.3]], .06, .03, 1.05, 0, 0);                                            // guard at the pit's closed end
  // Elevator: white housing with glazed panels, a blue strip and a low ribbed white roof
  { const [a, b, c, d] = [21.15, 1.4, 23.75, 4.55], ring = [[a, b], [c, b], [c, d], [a, d]]; prism(M.black, beside(ring, -.03, true), .02, .16); prism(M.white, ring, .16, 3.55); sides(M.blue, beside(ring, -.06, true), 3.42, 3.64); prism(M.white, beside(ring, -.12, true), 3.64, 3.74, undefined, true);
    ring.forEach((p, i) => { const q = ring[(i + 1) % 4], l = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], o = [e[1] * .03, -e[0] * .03], P = (t, y) => [p[0] + e[0] * t + o[0], p[1] + e[1] * t + o[1], y]; for (const [t0, t1] of [[.16, l / 2 - .05], [l / 2 + .05, l - .16]]) { quad(M.frost, P(t0, .95), P(t1, .95), P(t1, 2.82), P(t0, 2.82)); quad(M.deep, P(t0, 2.92), P(t1, 2.92), P(t1, 3.32), P(t0, 3.32)); } });
    const top = [[a + .9, b + 1.2, 4.12], [c - .9, b + 1.2, 4.12], [c - .9, d - 1.2, 4.12], [a + .9, d - 1.2, 4.12]], r = beside(ring, -.12, true); r.forEach((p, i) => { const j = (i + 1) % 4; quad(M.white, [...p, 3.74], [...r[j], 3.74], top[j], top[i]); for (let k = 1; k < 9; k++) { const t = k / 9, m = (u, v) => u.map((z, h) => z + (v[h] - z) * t), A = m([...p, 3.76], [...r[j], 3.76]), B = m([...top[i].slice(0, 2), 4.14], [...top[j].slice(0, 2), 4.14]); tube(M.white, A, B, .035, .035, 3); } }); quad(M.white, ...top); }

  // ---------- the west entrance, 2610 N Milwaukee ----------
  lift = 0;                                                                                                       // level with the furniture row's sidewalk
  // its own frame: u along it to the south-west from the street front, v across it toward the south-east
  const A = [9.09, -31.45], uL = 18.5, vL = 6.5, eu = [(-2.67 - 9.09) / uL, (-45.72 + 31.45) / uL], ev = [(14.14 - 9.09) / 6.54, (-35.61 + 31.45) / 6.54], W = (u, v) => [A[0] + eu[0] * u + ev[0] * v, A[1] + eu[1] * u + ev[1] * v], wr = (u0, v0, u1, v1) => ccw([W(u0, v0), W(u1, v0), W(u1, v1), W(u0, v1)]);
  const pit = wr(5.2, 1.2, 15.2, 5); flat(M.concrete, PAD, .05, tile(6), [pit]); sides(M.rim, PAD, 0, .05); wall(M.rim, [[13.3, -26.6], [17.6, -31.36]], .2, 0, .08, 0, 0);
  const wx = wr(0, 0, uL, vL); sides(M.blue, wx, 2.92, 3.52); sides(M.white, beside(wx, -.04, true), 3.52, 3.9); flat(M.white, beside(wx, -.04, true), 3.52, undefined, [beside(wx, .05, true)], true); flat(M.white, beside(wx, -.04, true), 3.9, undefined, [beside(wx, .2, true)]); flat(M.pale, beside(wx, .2, true), 3.88, tile(5)); flat(M.under, wx, 2.92, undefined, [], true);
  { const c = W(9.2, 3.25); prism(M.steel, ccw([W(8.6, 2.7), W(9.8, 2.7), W(9.8, 3.8), W(8.6, 3.8)]), 3.86, 4.35); void c; }   // one small roof unit (assumed)
  for (const [u, v] of [[.35, .35], [.35, 6.15]]) prism(M.white, wr(u - .13, v - .13, u + .13, v + .13), .03, 2.9);
  glassWall(W(3.8, 6.2), W(17.9, 6.2), .03, 2.9, 1.55, .85); glassWall(W(3.8, .5), W(3.8, 1.7), .03, 2.9, 1.2, .85); glassWall(W(3.8, 4.5), W(3.8, 6.2), .03, 2.9, .85, .85); glassWall(W(3.8, .5), W(17.9, .5), .03, 2.9, 1.55, .85); prism(M.white, wr(17.85, .4, 18.05, 6.3), .03, 2.9);
  // gray panels below the glass on the open side
  for (let i = 0; i < 9; i++) { const u = 3.95 + i * 1.567; quad(M.frost, [...W(u + 1.37, 6.225), .16], [...W(u, 6.225), .16], [...W(u, 6.225), .84], [...W(u + 1.37, 6.225), .84]); }
  descent((x, d, y) => [...W(5.2 + d, 1.2 + x), y], 3.8, 10, 17, 1.9);
  flush(root);

  // ---------- the letters: nine striped letters on the oval planter's west curb, reading from the west ----------
  // Each is a white body with three raised colored lines along every stroke, on a short white base (shapes from L6).
  if (letters) {
    lift = .14; const L = new THREE.Group(); L.name = "letters"; const t = 1.08, w = .54, c = w / 2, k = .068, foot = .11, r = c - k, bowl = .3 * t - k, bar = .47 * t;   // k is half a stroke
    const glyph = {                                                                                            // [width, stroke centerlines, feet]
      L: [.41, [[[k, t], [k, k], [.41, k]]], [[0, .41]]],
      A: [w, [[[k, 0], ...arc(c, t - c, r, 180, 0, 12), [w - k, 0]], [[2 * k, bar], [w - 2 * k, bar]]], [[0, 2 * k], [w - 2 * k, w]]],
      P: [w, [[[k, 0], [k, t - k], ...arc(w - k - bowl, t - k - bowl, bowl, 90, -90, 12), [2 * k, t - k - 2 * bowl]]], [[0, 2 * k]]],
      C: [w, [[[w - k, .7 * t], ...arc(c, t - c, r, 0, 180, 10), ...arc(c, c, r, 180, 360, 10), [w - k, .3 * t]]], [[0, w]]],
      I: [2 * k, [[[k, 0], [k, t]]], [[0, 2 * k]]],
      T: [.5, [[[0, t - k], [.5, t - k]], [[.25, 0], [.25, t - 2 * k]]], [[.25 - k, .25 + k]]],
    }, text = [["L", "Lred"], ["A", "Lnavy"], [" "], ["P", "Lyellow"], ["L", "Lred"], ["A", "Lnavy"], ["C", "Lyellow"], ["I", "Lred"], ["T", "Lnavy"], ["A", "Lyellow"]];
    let n = 26.95; const X = 46.15, Y = .5 + foot, D = .05, E = .068;                                           // on the curb; left to right is north to south
    for (const [ch, col] of text) {
      if (ch === " ") { n -= .28; continue; }
      const [wide, strokes, feet] = glyph[ch], P = ([a, h], e) => [X - e, n - a, Y + h];
      // a ribbon between offsets o0 and o1 of a stroke, from depth e0 to e1 on one face (side 1 west, -1 east)
      const face = (m, p, q, e, side) => { for (let i = 0; i + 1 < p.length; i++) side < 0 ? quad(m, P(p[i + 1], -e), P(p[i], -e), P(q[i], -e), P(q[i + 1], -e)) : quad(m, P(p[i], e), P(p[i + 1], e), P(q[i + 1], e), P(q[i], e)); };
      const edge = (m, p, a, b) => { for (let i = 0; i + 1 < p.length; i++) quad(m, P(p[i], a), P(p[i + 1], a), P(p[i + 1], b), P(p[i], b)); };
      for (const path of strokes) {
        const z = path.length - 1, p = beside(path, -k), q = beside(path, k);
        face(M.Lwhite, p, q, D, 1); face(M.Lwhite, p, q, D, -1); edge(M.Lwhite, p, -D, D); edge(M.Lwhite, [...q].reverse(), -D, D); edge(M.Lwhite, [q[0], p[0]], -D, D); edge(M.Lwhite, [p[z], q[z]], -D, D);
        for (const [a, b] of [[-1, -.5], [-.24, .24], [.5, 1]]) { const u = beside(path, a * k), v = beside(path, b * k); for (const side of [1, -1]) { const [e0, e1] = side > 0 ? [D, E] : [-E, -D]; face(M[col], u, v, E, side); edge(M[col], u, e0, e1); edge(M[col], [...v].reverse(), e0, e1); edge(M[col], [v[0], u[0]], e0, e1); edge(M[col], [u[z], v[z]], e0, e1); } }
      }
      for (const [a, b] of feet) box(M.Lwhite, X - D, n - b, .49, X + D, n - a, Y, false);
      if (ch === "C") {                                                                                         // the C's base rises to meet its round underside
        const under = arc(c, c, c, 180, 360, 12), down = under.map(([a]) => [a, 0]); face(M.Lwhite, down, under, D - .02, 1); face(M.Lwhite, down, under, D - .02, -1);
      }
      n -= wide + .075;
    }
    flush(L, "letters "); root.add(L);
  }
  // ---------- two 40-foot buses at their stops ----------
  if (buses) {
    lift = 0; const B = new THREE.Group(); B.name = "buses";
    bus([7.6, 1.9], [-.843, .538], 0); bus([11.85, 41.15], [.666, .746], 1);                                       // 56 toward the north-west on Milwaukee, 76 up Kedzie toward Diversey
    flush(B, "buses "); root.add(B);
  }
  // One bus, 12.2 x 2.6 m, 3.1 m to its roof. c its middle, f the way it faces, row its sign's row (0 or 1).
  // Its own frame: u forward, v to its left, z up from the road; doors on the right (v < 0).
  function bus(c, f, row) {
    const y0 = .05, F = ([u, v, z]) => [c[0] + f[0] * u - f[1] * v, c[1] + f[1] * u + f[0] * v, z + y0];
    // a quad facing the way `d` points
    const q = (m, d, a, b, e, g, uv) => { const s = (i) => b[i] - a[i], t = (i) => e[i] - a[i], n = [s(1) * t(2) - s(2) * t(1), s(2) * t(0) - s(0) * t(2), s(0) * t(1) - s(1) * t(0)], P = [a, b, e, g], ok = n[0] * d[0] + n[1] * d[1] + n[2] * d[2] > 0, k = ok ? [0, 1, 2, 3] : [0, 3, 2, 1], W = P.map(F), U = uv && new Map(W.map((w, i) => [w, uv[i]])); quad(m, ...k.map((i) => W[i]), U && ((w) => { for (const [key, val] of U) if (key.every((x, i) => Math.abs(x - w[i]) < 1e-9)) return val; return [0, 0]; })); };
    const block = (m, u0, v0, z0, u1, v1, z1) => { const p = (u, v, z) => [u ? u1 : u0, v ? v1 : v0, z ? z1 : z0]; for (const [d, a] of [[[1, 0, 0], [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]]], [[-1, 0, 0], [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]]], [[0, 1, 0], [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]]], [[0, -1, 0], [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]]], [[0, 0, 1], [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]]], [[0, 0, -1], [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]]]]) q(m, d, ...a.map((t) => p(...t))); };
    const V = 1.3, front = [...arc(5.55, .75, .5, 70, 0, 5, .55), [6.1, .35], [6.1, -.35], ...arc(5.55, -.75, .5, 0, -70, 5, .55)].map(([u, v]) => [u, Math.max(-V, Math.min(V, v))]), nose = [[5.4, V], ...front, [5.4, -V]], tail = [[-5.95, -V], [-6.1, -1.15], [-6.1, 1.15], [-5.95, V]];
    q(M.busShade, [0, 0, 1], [-6.95, -2.05, .035], [6.95, -2.05, .035], [6.95, 2.05, .035], [-6.95, 2.05, .035], [[0, 0], [1, 0], [1, 1], [0, 1]]);   // its shadow on the road
    // a strip round the nose or tail between two heights, pushed in by `d`
    const wrap = (m, path, z0, z1, d = 0) => { const p = d ? path.map(([u, v]) => [u - Math.sign(u) * d, v * (1 - d / V)]) : path; for (let i = 0; i + 1 < p.length; i++) { const a = p[i], b = p[i + 1]; q(m, [(a[0] + b[0]) / 2 - Math.sign(a[0]) * 4.6, (a[1] + b[1]) / 2, 0], [...a, z0], [...b, z0], [...b, z1], [...a, z1]); } };
    // a strip along one side, with gaps; s is 1 for the left, -1 for the right
    const strip = (m, s, z0, z1, gaps = [], v = V, u0 = -5.95, u1 = 5.4) => { let u = u0; for (const [a, b] of [...gaps].sort((x, y) => x[0] - y[0]).concat([[u1, u1]])) { if (a > u) q(m, [0, s, 0], [u, s * v, z0], [a, s * v, z0], [a, s * v, z1], [u, s * v, z1]); u = Math.max(u, b); } };
    const axles = [3.85, -3.2], arch = axles.map((u) => [u - .62, u + .62]), doors = [[4.5, 5.36], [-.75, .65]];
    for (const s of [1, -1]) {
      const D = s < 0 ? doors : [];
      strip(M.steel, s, .24, .72, [...arch, ...D]); strip(M.coach, s, .72, .98, [...arch, ...D]); strip(M.stripe, s, .98, 1.06, D); strip(M.band, s, 1.06, 1.3, D); strip(M.coach, s, 1.3, 1.38, D);
      strip(M.pane, s, 1.42, 2.46, D, V - .04); strip(M.black, s, 1.38, 1.44, D); strip(M.black, s, 2.42, 2.5, D); strip(M.coach, s, 2.5, 2.84);
      for (const u of [-5.95, -4.6, -3.3, -2, -.85, .72, 2, 3.2, 4.38, 5.3]) if (!D.some(([a, b]) => u > a - .02 && u + .1 < b)) block(M.black, u, s * (V - .06), 1.44, u + .1, s * V - s * .002, 2.42);
      for (const [a, b] of D) {                                                                                    // two leaves, glass set into dark frames
        const m = (a + b) / 2; q(M.pane, [0, s, 0], [a, s * (V - .05), .4], [b, s * (V - .05), .4], [b, s * (V - .05), 2.46], [a, s * (V - .05), 2.46]);
        for (const u of [a, m - .04, b - .08]) block(M.black, u, s * (V - .07), .36, u + .08, s * (V - .025), 2.5); for (const z of [.34, 1.2, 2.42]) block(M.black, a + .08, s * (V - .07), z, b - .08, s * (V - .032), z + (z > 2 ? .08 : z > 1 ? .05 : .16));
      }
      axles.forEach((u, i) => {                                                                                    // wheel wells, tires and hubs
        const [a, b] = arch[i], w = s * .92, o = s * V; q(M.shadow, [0, s, 0], [a, w, .24], [b, w, .24], [b, w, .98], [a, w, .98]); q(M.shadow, [0, 0, -1], [a, w, .98], [b, w, .98], [b, o, .98], [a, o, .98]); q(M.shadow, [1, 0, 0], [a, w, .24], [a, o, .24], [a, o, .98], [a, w, .98]); q(M.shadow, [-1, 0, 0], [b, w, .24], [b, o, .24], [b, o, .98], [b, w, .98]);
        const ringAt = (r, v) => Array.from({ length: 18 }, (_, k) => [u + Math.cos(k / 9 * Math.PI) * r, v, .485 + Math.sin(k / 9 * Math.PI) * r]), T0 = ringAt(.485, s * .95), T1 = ringAt(.485, s * 1.25), H1 = ringAt(.29, s * 1.25), H2 = ringAt(.24, s * 1.2);
        for (let k = 0; k < 18; k++) { const j = (k + 1) % 18, out = [T1[k][0] - u, 0, T1[k][2] - .485]; q(M.black, out, T0[k], T0[j], T1[j], T1[k]); q(M.black, [0, s, 0], T1[k], T1[j], H1[j], H1[k]); q(M.steel, [0, s, 0], H1[k], H1[j], H2[j], H2[k]); if (k % 2 === 0) q(M.steel, [0, s, 0], H2[k], H2[j], H2[(k + 2) % 18], [u, s * 1.2, .485]); }
      });
    }
    // nose: bumper, white panel with the two bands, windshield set in, sign box over it
    wrap(M.black, nose, .23, .68); wrap(M.coach, nose, .68, .98); wrap(M.stripe, nose, .98, 1.06); wrap(M.band, nose, 1.06, 1.22); wrap(M.black, nose, 1.22, 1.28); wrap(M.pane, nose, 1.26, 2.46, .04); wrap(M.black, nose, 2.42, 2.5); wrap(M.black, nose, 2.5, 2.84); block(M.black, 6.05, -.03, 1.28, 6.1, .03, 2.42);
    for (const s of [1, -1]) { block(M.black, 5.4, s * 1.24, 1.28, 5.47, s * 1.297, 2.42); block(M.lamp, 6, s * .72 - .13, .76, 6.1, s * .72 + .13, .92); block(M.black, 5.45, s * 1.24 - .02, 2.36, 6.35, s * 1.24 + .02, 2.4); block(M.black, 6.24, s * 1.34 - .13, 1.8, 6.34, s * 1.34 + .13, 2.43); block(M.stripe, -6.12, s * 1 - .09, 1.35, -6.05, s * 1 + .09, 1.75); }
    const v0 = row ? 0 : .5, sign = [[0, v0 + .02], [1, v0 + .02], [1, v0 + .48], [0, v0 + .48]];                  // read from ahead, and from the curb
    q(M.signs, [1, 0, 0], [6.13, -.95, 2.52], [6.13, .95, 2.52], [6.13, .95, 2.82], [6.13, -.95, 2.82], sign); q(M.signs, [0, -1, 0], [2.98, -V - .025, 2.14], [4.3, -V - .025, 2.14], [4.3, -V - .025, 2.4], [2.98, -V - .025, 2.4], sign);
    // tail: engine door, high window
    wrap(M.black, tail, .23, .62); wrap(M.coach, tail, .62, .98); wrap(M.stripe, tail, .98, 1.06); wrap(M.band, tail, 1.06, 1.3); wrap(M.coach, tail, 1.3, 2.84); block(M.steel, -6.13, -.75, .66, -6.06, .75, .94); block(M.pane, -6.13, -.85, 1.95, -6.06, .85, 2.5);
    // rounded roof and what stands on it
    const plan = ccw([...nose, ...tail]), r1 = beside(plan, .1, true), r2 = beside(plan, .32, true); plan.forEach((a, i) => { const j = (i + 1) % plan.length, d = [(a[0] + plan[j][0]) / 2 > 5 ? 1 : (a[0] + plan[j][0]) / 2 < -5.9 ? -1 : 0, Math.sign(a[1] + plan[j][1]), 2]; q(M.coach, d, [...a, 2.84], [...plan[j], 2.84], [...r1[j], 2.99], [...r1[i], 2.99]); q(M.coach, d, [...r1[i], 2.99], [...r1[j], 2.99], [...r2[j], 3.06], [...r2[i], 3.06]); });
    flat(M.coach, r2.map(([u, v]) => F([u, v, 0]).slice(0, 2)), 3.06 + y0); flat(M.shadow, plan.map(([u, v]) => F([u, v, 0]).slice(0, 2)), .24 + y0, undefined, [], true);
    block(M.coach, -5.3, -.82, 3, -3.1, .82, 3.3); block(M.steel, -5, -.62, 3.24, -3.4, .62, 3.34); block(M.coach, -1.9, -.9, 3, 1.5, .9, 3.24); block(M.steel, 2.6, -.4, 3, 3.4, .4, 3.14); block(M.steel, -2.8, -.35, 3, -2.2, .35, 3.12);
    // the bike rack, folded up against the nose
    const bar = (a, b) => tube(M.black, F(a), F(b), .022, .022, 4); for (const u of [6.2, 6.34]) { bar([u, -.8, .62], [u, .8, .62]); bar([u, -.8, 1.12], [u, .8, 1.12]); for (const v of [-.8, 0, .8]) bar([u, v, .62], [u, v, 1.12]); } for (const v of [-.5, .5]) bar([6.05, v, .55], [6.34, v, .62]);
  }
  return root;
}
