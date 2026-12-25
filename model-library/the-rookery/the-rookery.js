/*
 * The Rookery, 209 S LaSalle St, Chicago, by Burnham and Root (built 1885 to 1888), as it stands today. It replaces OpenStreetMap way
 * 73706154. For Chicago Cityscape's Development Map.
 *
 * LaSalle St (west) and Adams St (north) are the dressed street fronts. Quincy St (south) and the alley called Rookery Court (east) have
 * plainer brick walls on a two-story iron and glass base.
 *
 * Where the numbers come from (sources: the-rookery.md):
 *   - Measured, OpenStreetMap: the place, the turn and the outline.
 *   - Measured, Historic American Buildings Survey (HABS ILL-1030, 1967): every height on the LaSalle front, from a drawing plotted from
 *     survey photographs; the bays of all four walls, the light court, its stair tower and lower skylight, from the floor plans (+-0.2 m).
 *   - Measured, the State's 2022 LiDAR above the street: the roof, the terraces cut into it, the upper skylight, the roof houses.
 *   - The County's 2025 aerial: the upper skylight's outline and hips, and what stands on the roof (+-0.7 m).
 *   - Photos of 2022: colors, ornament, the Adams St bays and arch, the alley wall's north end.
 * Assumed: the rise of the lower skylight, the upper floors of the south and east walls away from the corners, relief depths, blinds.
 * About 48,700 triangles, 32 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in jw-marriott and federal-plaza.
 * No lettering, figures, flags or signs: ornament is plain relief.
 */
export const THE_ROOKERY_CENTRE = [-87.631833, 41.879084];
export const THE_ROOKERY_BBOX = [-87.632166, 41.878822, -87.631506, 41.879342];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.879084 * Math.PI / 180);
const TURN = 0.0195, SHIFT = [0.24, 0.23];              // the block's turn, radians, and the building's middle from the center point
const HX = 25.5, HZ = 27.1;                             // half the Adams St front and half the LaSalle St front
/* OpenStreetMap way 73706154, metres east and south of the center */
const OUTLINE = [[-24.7, 27.82], [26.05, 27.03], [25.41, -27.52], [21.61, -27.43], [10.82, -27.2], [-10.75, -26.75], [-25.79, -26.42], [-25.37, -5.5], [-25.25, 0.62], [-25.08, 8.95], [-24.81, 22.36], [-24.7, 27.82]];

/* Heights from the 1967 drawing: the granite base, the three belts, the main cornice, the top floor, the parapet. */
const BASE = 9.27, BELT1 = [16.8, 17.5], BELT2 = [28.55, 29.3], EAVES = 40.4, TOP = 42.3, ATTIC = 45.9, CREST = 47.7, PARAPET = 48.85;
/* Window rows: floors 3 and 4, 5 to 7, 8 to 10. In the last two groups the third row has a round head that springs at SPRING. */
const ROWS = [[[9.4, 11.66], [13.3, 15.5]], [[17.65, 20], [21.7, 23.8], [25.2, 26.5]], [[29.45, 31.84], [33.45, 35.7], [37.05, 38.25]]], SPRING = [0, 26.5, 38.25];
/* Bay centers, in metres from the left end of each wall as seen from outside */
const WEST_BAYS = [-23.2, -18.55, -13.8, -9.09, 9.09, 13.8, 18.55, 23.2].map((s) => HZ + s);
const NORTH_BAYS = [4.04, 8.78, 20.88, 25.6, 30.4, 42.45, 47.0], NORTH_TALL = [14.76, 36.45];
const SOUTH_BAYS = [4.22, 9.4, 14.64, 19.8, 31.7, 36.8, 41.9, 46.8], SOUTH_WIDE = 25.75;
const EAST_BAYS = [4.8, 9.6, 14.7, 19.7, 24.8, 29.8, 34.8, 39.9, 45, 49.4];

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function theRookeryBuildingFootprints(origin = THE_ROOKERY_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = THE_ROOKERY_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildTheRookery({ THREE, origin = THE_ROOKERY_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Courses of blocks or bricks in slightly different tones: cols x rows to a tile, joints of width j, and faint soot. rock adds a broken face. */
  const courses = (rgb, spread, cols, rows, j, seed, joint, rock) => canvas(512, 512, (g, w, h) => {
    const bw = w / cols, bh = h / rows;
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
      const id = seed + (c + cols) % cols * 13 + r * 71, t = (hash(id) - 0.5) * spread, x = c * bw + (r % 2) * bw / 2;
      g.fillStyle = "rgb(" + rgb.map((v) => Math.round(v + t)).join() + ")"; g.fillRect(x, r * bh, bw + 1, bh + 1);
      if (rock) for (let i = 0; i < 14; i++) { const a = hash(id * 3 + i), b = hash(id * 5 + i * 7), s = 0.1 + 0.22 * hash(id + i * 31); g.fillStyle = i % 2 ? "rgba(255,214,180,0.13)" : "rgba(50,22,14,0.15)"; g.beginPath(); g.moveTo(x + a * bw * (1 - s), r * bh + b * bh * 0.6); g.lineTo(x + (a * (1 - s) + s) * bw, r * bh + (b * 0.6 + 0.08) * bh); g.lineTo(x + (a * (1 - s) + s * 0.4) * bw, r * bh + (b * 0.6 + 0.38) * bh); g.fill(); }
      g.fillStyle = joint; g.fillRect(x, r * bh, j, bh);
      if (rock) { g.fillStyle = "rgba(255,225,195,0.22)"; g.fillRect(x + j, r * bh + j, bw - j, 5); g.fillStyle = "rgba(45,20,14,0.28)"; g.fillRect(x + j, (r + 1) * bh - 8, bw - j, 8); }
    }
    g.fillStyle = joint; for (let r = 0; r < rows; r++) g.fillRect(0, r * bh, w, j);
    for (let i = 0; i < 120; i++) { g.fillStyle = hash(i + seed) > 0.5 ? "rgba(40,20,16,0.06)" : "rgba(235,185,160,0.05)"; const r = 10 + hash(i + 9) * 34; g.fillRect(hash(i + 3) * w, hash(i + 500) * h, r * 1.6, r * 0.6); }
  });
  const CLAY = "#966b57", DARK = "#4d2f26", MID = "#795546", PALE = "#bd9580";
  /* Relief drawn as a dark line, then a pale one a little above it, as if lit from the sky. stroke(context, offset) traces the pattern. */
  const relief = (w, h, back, width, stroke, tones = [DARK, CLAY, PALE]) => canvas(w, h, (g) => {
    g.fillStyle = back; g.fillRect(0, 0, w, h); g.lineCap = "round";
    for (const [o, c, l] of [[width * 0.45, tones[0], width * 1.3], [0, tones[1], width], [-width * 0.25, tones[2], width * 0.32]]) { g.strokeStyle = c; g.lineWidth = l; stroke(g, o); }
  });
  const ring = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); }, line = (g, a, b, c, d) => { g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); };
  /* Interlaced arcs with beads above and below, for the belts */
  const lace = relief(256, 128, MID, 11, (g, o) => { for (let i = -1; i < 5; i++) { g.beginPath(); g.arc(i * 64 + 32, 64 + o, 34, 0, 7); g.stroke(); } line(g, 0, 14 + o, 256, 14 + o); line(g, 0, 114 + o, 256, 114 + o); });
  /* Wheels and crosses in square panels, for the bands round the piers */
  const wheels = (g, o) => { for (const x of [0, 128, 256]) for (const y of [0, 128, 256]) { ring(g, x + 64, y + 64 + o, 46); ring(g, x + 64, y + 64 + o, 18); line(g, x, y + o, x + 128, y + 128 + o); line(g, x + 128, y + o, x, y + 128 + o); } }, wheel = relief(256, 256, MID, 9, wheels);
  /* A row of knobs over a row of leaves, for the panels between windows */
  const knob = relief(256, 256, MID, 9, (g, o) => { for (let i = -1; i < 9; i++) { const x = i * 32 + 16; ring(g, x, 176 + o, 7); ring(g, x + 16, 206 + o, 7); g.beginPath(); g.arc(x, 72 + o, 17, Math.PI, 0); g.lineTo(x, 112 + o); g.lineTo(x - 17, 72 + o); g.stroke(); } for (const y of [24, 132, 236]) line(g, 0, y + o, 256, y + o); });
  /* Hanging drops with a ring in each, for the parapet's cresting */
  const drops = relief(256, 256, "#5b3a2f", 13, (g, o) => { for (let i = -1; i < 3; i++) { const x = i * 128 + 64; g.beginPath(); g.moveTo(x - 60, 14 + o); g.lineTo(x - 26, 190 + o); g.arc(x, 196 + o, 28, 2.8, 0.34, true); g.lineTo(x + 60, 14 + o); g.stroke(); ring(g, x, 192 + o, 8); } line(g, 0, 246 + o, 256, 246 + o); });
  /* Leaf scrolls, for the corbels, the frame round the great window and the gable */
  const scrolls = (g, o) => { for (const [x, y, s] of [[64, 64, 1], [192, 64, -1], [64, 192, -1], [192, 192, 1]]) { g.beginPath(); for (let t = 0; t < 26; t++) { const a = s * t * 0.42, r = 54 - t * 1.9; g.lineTo(x + Math.cos(a) * r, y + o + Math.sin(a) * r); } g.stroke(); line(g, x - s * 60, y + 60 + o, x - s * 20, y + 40 + o); } }, scroll = relief(256, 256, MID, 10, scrolls);
  /* The same two patterns cut in the paler granite of the entrances */
  const STONE = ["#7d5a49", "#b8927c", "#dcbba6"], cutWheel = relief(256, 256, "#94705d", 9, wheels, STONE), cutScroll = relief(256, 256, "#94705d", 10, scrolls, STONE);
  /* Small square holes in brick, for the attic */
  const holes = canvas(256, 256, (g, w, h) => { g.fillStyle = "#a17663"; g.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.fillStyle = "#4a251c"; g.fillRect(c * 64 + 12, r * 64 + 18, 40, 26); g.fillStyle = "#bd937f"; g.fillRect(c * 64 + 12, r * 64 + 44, 40, 5); } });
  /* Vertical flutes */
  const flutes = canvas(256, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { const s = g.createLinearGradient(i * 32, 0, i * 32 + 32, 0); s.addColorStop(0, "#ab7f6c"); s.addColorStop(0.35, "#68463a"); s.addColorStop(0.75, "#946c5a"); s.addColorStop(1, "#b48b78"); g.fillStyle = s; g.fillRect(i * 32, 0, 32, h); } });
  /* Eight double-hung windows side by side: sky, dark rooms, and blinds at different heights, in dark red sashes. */
  const panes = (sash) => canvas(1024, 256, (g) => {
    const blind = [0, 0.3, 0, 0.5, 0, 0.45, 0.15, 0];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 60, 256);
      s.addColorStop(0, i % 3 ? "#8fa3b3" : "#5a6973"); s.addColorStop(0.5, "#4d5c67"); s.addColorStop(1, "#28313a");
      g.fillStyle = s; g.fillRect(x, 0, 128, 256); g.fillStyle = "#c4bb98"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.fillStyle = sash; g.fillRect(x, 0, 12, 256); g.fillRect(x + 116, 0, 12, 256); g.fillRect(x, 0, 128, 14); g.fillRect(x, 240, 128, 16); g.fillRect(x, 121, 128, 12);
    }
  });
  /* Shop glass: a dark room with warm lamps behind a soft reflection. */
  const shop = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 80, h); s.addColorStop(0, "#71808a"); s.addColorStop(0.5, "#3f4a51"); s.addColorStop(1, "#242b30");
    g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(255,215,140,0.55)"; for (const x of [50, 130, 210]) { g.beginPath(); g.ellipse(x, 74, 9, 6, 0, 0, 7); g.fill(); }
  });
  /* The lower skylight's small panes in a white iron grid */
  const lattice = canvas(256, 256, (g, w, h) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const t = Math.round(hash(r * 8 + c) * 26); g.fillStyle = "rgb(" + [118 + t, 146 + t, 156 + t].join() + ")"; g.fillRect(c * 32, r * 32, 32, 32); } g.strokeStyle = "#f1eee2"; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { line(g, i * 32, 0, i * 32, h); line(g, 0, i * 32, w, i * 32); } g.lineWidth = 2; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) ring(g, c * 32 + 16, r * 32 + 16, 10); });
  /* A white roof with faint seams and stains */
  const membrane = canvas(512, 512, (g, w, h) => { g.fillStyle = "#e3e4e0"; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = hash(i) > 0.4 ? "rgba(120,115,100,0.05)" : "rgba(255,255,255,0.25)"; g.fillRect(hash(i + 40) * w, hash(i + 90) * h, 30 + hash(i + 7) * 90, 12 + hash(i + 17) * 40); } g.fillStyle = "rgba(120,122,118,0.35)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 128, w, 2); });
  /* Standing seams */
  const seams = canvas(256, 64, (g, w, h) => { g.fillStyle = "#9ba1a6"; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = "#777d83"; g.fillRect(i * 32, 0, 3, h); g.fillStyle = "#b7bdc1"; g.fillRect(i * 32 + 3, 0, 3, h); } });
  const mat = (map, color, roughness, metalness = 0, more = {}) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness, ...more });
  const M = {
    brick: mat(courses([154, 113, 94], 16, 8, 24, 1.4, 5, "rgba(70,32,22,0.35)"), 0xffffff, 0.88),
    rock: mat(courses([178, 139, 115], 30, 3, 6, 4, 12, "rgba(70,38,28,0.55)", true), 0xffffff, 0.9),
    granite: mat(null, 0xb48e79, 0.6), polish: mat(null, 0xa0766a, 0.5), clay: mat(null, 0x966b57, 0.8), trim: mat(null, 0x714b3e, 0.8),
    lace: mat(lace, 0xffffff, 0.85), wheel: mat(wheel, 0xffffff, 0.85), knob: mat(knob, 0xffffff, 0.85), drops: mat(drops, 0xffffff, 0.85), scroll: mat(scroll, 0xffffff, 0.85),
    cutWheel: mat(cutWheel, 0xffffff, 0.8), cutScroll: mat(cutScroll, 0xffffff, 0.8), holes: mat(holes, 0xffffff, 0.88), flutes: mat(flutes, 0xffffff, 0.85),
    glass: mat(panes("#40211c"), 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05), iron: mat(null, 0x53302a, 0.65, 0.1), brass: mat(null, 0xb98f45, 0.55, 0.2),
    white: mat(courses([232, 229, 217], 12, 8, 24, 1.2, 31, "rgba(120,115,100,0.35)"), 0xffffff, 0.6), cream: mat(null, 0xe2dac2, 0.7), pane2: mat(panes("#6b5b45"), 0xffffff, 0.5, 0.05), stair: mat(null, 0x6b5d50, 0.7, 0.1),
    lattice: mat(lattice, 0xffffff, 0.6), roof: mat(membrane, 0xffffff, 0.95), pad: mat(null, 0xa9aea6, 0.95), deck: mat(null, 0x9c958a, 0.95), coping: mat(null, 0xc9c2b6, 0.85),
    metal: mat(seams, 0xffffff, 0.7, 0.15), frame: mat(null, 0xdfe5e1, 0.7, 0.1), dark: mat(null, 0x3a3d3f, 0.8), sky: mat(null, 0x6f9486, 0.5, 0.05, { transparent: true, opacity: 0.45, depthWrite: false }),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { brick: [1.76, 1.68], white: [1.76, 1.68], rock: [3.9, 4.2], lace: [1.6, 0.72], wheel: [1.25, 1.25], knob: [1.6, 1.6], drops: [1.24, 1.15], scroll: [1.5, 1.5], cutWheel: [1.25, 1.25], cutScroll: [0.86, 0.86], holes: [1.32, 1.25], flutes: [1.1, 1], shop: [3.4, 3.4], lattice: [2, 2], roof: [9, 9], metal: [3.2, 3] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One four-sided face, corners counterclockwise from outside. uv lists four pairs; normals, when given, one per corner. */
  const quad = (m, a, b, c, d, uv, normals) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] };
    if (!normals) {
      const p = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], q = [d[0] - b[0], d[1] - b[1], d[2] - b[2]];
      const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...n) || 1, k = n.map((v) => v / l); normals = [k, k, k, k];
    }
    uv ??= [[0, 0], [1, 0], [1, 1], [0, 1]]; const pts = [a, b, c, d], same = (p, q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) < 1e-6;
    for (const t of [[0, 1, 2], [0, 2, 3]]) { if (same(pts[t[0]], pts[t[1]]) || same(pts[t[1]], pts[t[2]]) || same(pts[t[0]], pts[t[2]])) continue; for (const i of t) { h.pos.push(...pts[i]); h.nor.push(...normals[i]); h.uv.push(...uv[i]); } }
  };
  /* A wall's own frame: s metres along it from the left as seen from outside, y up, d metres out from it. */
  const frame = (x, z, dx, dz) => ({
    at: (s, y, d) => [x + dx * s - dz * d, y, z + dz * s + dx * d],
    sub: (s0, d0, s1, d1) => { const l = Math.hypot(s1 - s0, d1 - d0), a = (s1 - s0) / l, b = (d1 - d0) / l; return [frame(x + dx * s0 - dz * d0, z + dz * s0 + dx * d0, dx * a - dz * b, dz * a + dx * b), l]; },
  });
  /* Texture coordinates by distance for a face from (s0, y0) to (s1, y1). */
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A band's texture runs once over its own height, whatever that is. */
  const FIT = new Set(["lace", "wheel", "knob", "drops", "holes"]), fit = (m, s0, s1, y0, y1) => { if (!FIT.has(m)) return span(m, s0, s1, y0, y1); const [w, h] = TILE[m], n = Math.max(1, Math.round((y1 - y0) / h)); return [[s0 / w, 0], [s1 / w, 0], [s1 / w, n], [s0 / w, n]]; };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom), k (back). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) quad(m, p(s0, y0, d1), p(s1, y0, d1), p(s1, y1, d1), p(s0, y1, d1), fit(m, s0, s1, y0, y1));
    if (faces.includes("k")) quad(m, p(s1, y0, d0), p(s0, y0, d0), p(s0, y1, d0), p(s1, y1, d0), fit(m, s0, s1, y0, y1));
    if (faces.includes("l")) quad(m, p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0), fit(m, d0, d1, y0, y1));
    if (faces.includes("r")) quad(m, p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1), fit(m, d0, d1, y0, y1));
    if (faces.includes("t")) quad(m, p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0), span(m, s0, s1, d0, d1));
    if (faces.includes("b")) quad(m, p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1), span(m, s0, s1, d0, d1));
  };
  /* Points of a half ellipse from the left side over the top to the right side. */
  const half = (cs, cy, r, ry, n) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [cs + Math.cos(a) * r, cy + Math.sin(a) * ry]; });
  /* A raised arch between two half ellipses, from depth d0 out to d1: its front, outer edge and underside. */
  const arcBand = (F, m, cs, cy, r0, ry0, r1, ry1, d0, d1, n = 12) => {
    const a = half(cs, cy, r0, ry0, n), b = half(cs, cy, r1, ry1, n), p = (q, d) => F.at(q[0], q[1], d), [w, h] = TILE[m] ?? [1, 1], step = Math.PI * (r0 + r1) / 2 / n;
    for (let i = 0; i < n; i++) {
      quad(m, p(a[i], d1), p(a[i + 1], d1), p(b[i + 1], d1), p(b[i], d1), [[i * step / w, 0], [(i + 1) * step / w, 0], [(i + 1) * step / w, (r1 - r0) / h], [i * step / w, (r1 - r0) / h]]);
      quad(m, p(b[i], d1), p(b[i + 1], d1), p(b[i + 1], d0), p(b[i], d0)); quad(m, p(a[i], d0), p(a[i + 1], d0), p(a[i + 1], d1), p(a[i], d1));
    }
  };
  /* A wall panel from s0 to s1 and cy to y1 with an arched opening, its curved underside, and glass set back in it. */
  const archWall = (F, m, s0, s1, cy, y1, cs, r, ry, d, back, glass, n = 12) => {
    const pts = half(cs, cy, r, ry, n), p = F.at, [w, h] = TILE[m] ?? [1, 1];
    const face = (a, b) => quad(m, p(a[0], a[1], d), p(b[0], b[1], d), p(b[0], y1, d), p(a[0], y1, d), [[a[0] / w, a[1] / h], [b[0] / w, b[1] / h], [b[0] / w, y1 / h], [a[0] / w, y1 / h]]);
    if (cs - r - s0 > 0.01) face([s0, cy], pts[0]); if (s1 - cs - r > 0.01) face(pts[n], [s1, cy]);
    for (let i = 0; i < n; i++) {
      face(pts[i], pts[i + 1]); quad(m, p(...pts[i], back), p(...pts[i + 1], back), p(...pts[i + 1], d), p(...pts[i], d));
      if (glass) quad(glass, p(pts[i][0], cy, back), p(pts[i + 1][0], cy, back), p(...pts[i + 1], back), p(...pts[i], back), [[0.03, 0.2], [0.09, 0.2], [0.09, 0.4], [0.03, 0.4]]);
    }
  };
  /* A profile [d, y], listed upward and then inward, swept along a path of corners [x, z] with mitred joints. */
  const sweep = (m, path, profile, closed) => {
    const n = path.length, legs = closed ? n : n - 1, dir = (i) => { const a = path[i], b = path[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; };
    const out = path.map((q, i) => { const a = i || closed ? dir((i + n - 1) % n) : dir(0), b = i < n - 1 || closed ? dir(i) : dir(n - 2), u = [-(a[1] + b[1]), a[0] + b[0]], k = 2 / (u[0] ** 2 + u[1] ** 2); return [u[0] * k, u[1] * k]; });
    const at = (i, [d, y]) => [path[i][0] + out[i][0] * d, y, path[i][1] + out[i][1] * d];
    for (let i = 0; i < legs; i++) { const j = (i + 1) % n, l = dir(i)[2]; for (let k = 0; k + 1 < profile.length; k++) { const a = profile[k], b = profile[k + 1], flat = Math.abs(a[1] - b[1]) < 0.02; quad(m, at(i, a), at(j, a), at(j, b), at(i, b), flat ? span(m, 0, l, 0, Math.abs(a[0] - b[0])) : fit(m, 0, l, a[1], b[1])); } }
  };
  /* A round shape: [radius, y] pairs upward round (x, z), with n sides; ex stretches it along x. */
  const lathe = (m, x, z, prof, n = 16, ex = 1, a0 = 0, a1 = 2 * Math.PI) => {
    const [w, h] = TILE[m] ?? [1, 1], t = (i) => a0 + (a1 - a0) * i / n;
    for (let k = 0; k + 1 < prof.length; k++) {
      const [r0, y0] = prof[k], [r1, y1] = prof[k + 1], l = Math.hypot(r1 - r0, y1 - y0) || 1, nr = (y1 - y0) / l, ny = (r0 - r1) / l, R = Math.max(r0, r1);
      for (let i = 0; i < n; i++) { const p = (j, r, y) => [x + Math.sin(t(j)) * r * ex, y, z + Math.cos(t(j)) * r], q = (j) => [Math.sin(t(j)) * nr, ny, Math.cos(t(j)) * nr], u = (j) => (t(j) - a0) * R / w; quad(m, p(i, r0, y0), p(i + 1, r0, y0), p(i + 1, r1, y1), p(i, r1, y1), [[u(i), y0 / h], [u(i + 1), y0 / h], [u(i + 1), y1 / h], [u(i), y1 / h]], [q(i), q(i + 1), q(i + 1), q(i)]); }
    }
  };
  /* A box in plan, a to b east and c to d south. */
  const block = (m, a, b, c, d, y0, y1, faces = "flrtk") => box(frame(a, d, 1, 0), m, 0, b - a, y0, y1, c - d, 0, faces);
  let serial = 0;
  /* Texture coordinates of the next window in the row of eight. */
  const pane = () => { const i = Math.floor(hash(serial++) * 8) / 8; return [[i, 0], [i + 0.125, 0], [i + 0.125, 1], [i, 1]]; };
  /* n windows side by side, flat, at depth d */
  const lights = (F, m, s0, s1, y0, y1, d, n) => { for (let i = 0; i < n; i++) { const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n; quad(m, F.at(a, y0, d), F.at(b, y0, d), F.at(b, y1, d), F.at(a, y1, d), pane()); } };

  const W = frame(-HX, -HZ, 0, 1), S = frame(-HX, HZ, 1, 0), E = frame(HX, HZ, 0, -1), N = frame(HX, -HZ, -1, 0), LW = 2 * HZ, LN = 2 * HX;
  /* A dark lining behind the windows, so no daylight shows between the pieces of a shop front */
  block("dark", -HX + 1.4, HX - 1.4, -HZ + 1.4, HZ - 1.4, 0, 45.8, "flrk");
  const NW = [-HX, -HZ], SW = [-HX, HZ], SE = [HX, HZ], NE = [HX, -HZ];

  /* ---------- the walls above the base ---------- */
  /*
   * One tier of wall from y0 to y1 with openings {c, hw, rows, top, ry, n, panel}. Each opening is a tall slot between piers with softened edges.
   * rows are its windows; between them go panels of knobs or plain brick. ry gives it an arched head that springs at top. Returns the piers.
   */
  const BACK = -0.42, SOFT = 0.14;
  const tier = (F, L, y0, y1, openings) => {
    const piers = []; let s = 0;
    for (const o of [...openings, { c: L + 1, hw: 1 }]) { piers.push([s, o.c - o.hw]); s = o.c + o.hw; }
    piers.forEach(([a, b], i) => {
      const l = i ? SOFT : 0, r = i < piers.length - 1 ? SOFT : 0, p = F.at; box(F, "brick", a + l, b - r, y0, y1, 0, 0, "f");
      if (l) quad("brick", p(a, y0, -SOFT), p(a + l, y0, 0), p(a + l, y1, 0), p(a, y1, -SOFT), span("brick", 0, 0.2, y0, y1)); if (r) quad("brick", p(b - r, y0, 0), p(b, y0, -SOFT), p(b, y1, -SOFT), p(b - r, y1, 0), span("brick", 0, 0.2, y0, y1));
    });
    for (const o of openings) {
      const { c, hw, rows, top, ry, n = 2, panel = "knob" } = o, a = c - hw, b = c + hw, p = F.at, from = rows[0][0], end = ry ? top : y1;
      quad("brick", p(a, y0, -SOFT), p(a, y0, BACK), p(a, end, BACK), p(a, end, -SOFT), span("brick", 0, 0.3, y0, end)); quad("brick", p(b, y0, BACK), p(b, y0, -SOFT), p(b, end, -SOFT), p(b, end, BACK), span("brick", 0, 0.3, y0, end));
      if (from > y0 + 0.01) box(F, "trim", a, b, y0, from, BACK, -0.08, "ft");
      rows.forEach(([q0, q1], i) => {
        lights(F, "glass", a, b, q0, q1, BACK, n);
        const next = rows[i + 1]?.[0]; if (next) { box(F, panel, a, b, q1, next, BACK, panel === "brick" ? -SOFT : -0.2, "fb"); box(F, "trim", a, b, next - 0.12, next, BACK, -0.1, "ftb"); }
      });
      /* Dark red posts between the windows, over their whole height */
      for (let i = 1; i < n; i++) { const m = a + (b - a) * i / n, h = ry ? top + ry * Math.sqrt(1 - ((m - c) / hw) ** 2) - 0.03 : top; box(F, "trim", m - 0.12, m + 0.12, from, h, BACK, -0.17, "flr"); }
      if (ry) { archWall(F, "brick", a, b, top, y1, c, hw, ry, 0, BACK, "glass"); box(F, "trim", a, b, top - 0.06, top + 0.06, BACK, -0.24, "ftb"); arcBand(F, "clay", c, top, hw + 0.02, ry + 0.02, hw + 0.24, ry + 0.24, 0, 0.09); }
      else { const last = rows[rows.length - 1][1]; if (last < top - 0.01) box(F, "trim", a, b, last - 0.02, top, BACK, -0.1, "fb"); if (top < y1 - 0.01) box(F, "brick", a, b, top, y1, BACK, 0, "fb"); }
    }
    return piers;
  };
  /* The bands that wrap the piers where the arches spring, on the piers of a tier */
  const imposts = (F, piers, m, y0, y1, d) => { for (const [a, b] of piers) if (b - a < 6) box(F, m, a - 0.03, b + 0.03, y0, y1, BACK + 0.05, d, "flrtb"); };
  const pair = (c, t, more = {}) => ({ c, hw: 1.57, rows: ROWS[t], ...(t ? { top: SPRING[t], ry: 1.57 } : { top: 15.6 }), ...more });
  /* A square-headed bay for the plain walls, whose third window is as tall as the others */
  const plain = (c, t, hw = 1.6, n = 2) => { const rows = ROWS[t].map((r, i) => (i === 2 ? [r[0], r[0] + 2.2] : r)); return { c, hw, n, rows, top: rows[rows.length - 1][1] + 0.08, panel: t ? "brick" : "knob" }; };
  /* The hooded lintel over floor 4 */
  const hood = (F, c, hw = 1.57) => { box(F, "clay", c - hw - 0.32, c + hw + 0.32, 15.95, 16.25, 0, 0.34); box(F, "lace", c - hw - 0.2, c + hw + 0.2, 15.62, 15.95, 0, 0.2, "flrb"); for (const e of [-1, 1]) box(F, "scroll", c + e * (hw + 0.13) - 0.17, c + e * (hw + 0.13) + 0.17, 15.2, 15.62, 0, 0.26); };
  const TIERS = [[BASE, BELT1[0]], [BELT1[1], BELT2[0]], [BELT2[1], EAVES]];

  /* LaSalle St: four bays each side of the middle pavilion. The pavilion stands forward and covers the wall behind it. */
  const PAV = 0.42, MID_S = HZ, PW = 6.55;
  TIERS.forEach(([y0, y1], t) => { const p = tier(W, LW, y0, y1, WEST_BAYS.map((c) => pair(c, t))); if (t === 1) imposts(W, p, "wheel", 26.15, 27.4, 0.07); if (t === 2) { imposts(W, p, "lace", 37.45, 38.15, 0.12); imposts(W, p, "clay", 36.85, 37.4, 0.06); } });
  WEST_BAYS.forEach((c) => hood(W, c));
  /* Adams St: seven bays, and two taller ones with three windows across and a balcony */
  TIERS.forEach(([y0, y1], t) => { const o = NORTH_BAYS.map((c) => pair(c, t)); if (t === 2) o.push(...NORTH_TALL.map((c) => ({ c, hw: 2.3, rows: ROWS[2], top: SPRING[2], ry: 1.6, n: 3 }))); o.sort((a, b) => a.c - b.c); const p = tier(N, LN, y0, y1, o); if (t === 1) imposts(N, p.map(([a, b]) => { const h = NORTH_TALL.find((c) => c > a && c < b); return h ? null : [a, b]; }).filter(Boolean), "wheel", 26.15, 27.4, 0.07); if (t === 2) { imposts(N, p, "lace", 37.45, 38.15, 0.12); imposts(N, p, "clay", 36.85, 37.4, 0.06); } });
  NORTH_BAYS.forEach((c) => hood(N, c));
  /* The alley and Quincy St: the end bays carry the arches round the corner; the rest are square-headed windows in plain brick */
  TIERS.forEach(([y0, y1], t) => {
    const last = EAST_BAYS.length - 1, end = SOUTH_BAYS.length - 1;
    const pe = tier(E, LW, y0, y1, EAST_BAYS.map((c, i) => (i === 0 || i === last ? pair(c, t) : plain(c, t)))), ps = tier(S, LN, y0, y1, [...SOUTH_BAYS.map((c, i) => (i === 0 || i === end ? pair(c, t) : plain(c, t))), plain(SOUTH_WIDE, t, 2.4, 3)].sort((a, b) => a.c - b.c));
    for (const [F, p] of [[E, pe], [S, ps]]) for (const q of [p.slice(0, 2), p.slice(-2)]) { if (t === 1) imposts(F, q, "wheel", 26.15, 27.4, 0.07); if (t === 2) imposts(F, q, "lace", 37.45, 38.15, 0.12); }
  });
  for (const [F, cs] of [[E, EAST_BAYS], [S, SOUTH_BAYS]]) for (const c of cs) hood(F, c); hood(S, SOUTH_WIDE, 2.4);

  /* Belts, the main cornice and the attic, round all four sides */
  const round = [NW, SW, SE, NE];
  sweep("lace", round, [[0.24, 16.88], [0.24, 17.42]], true); sweep("clay", round, [[0, 16.78], [0.24, 16.88]], true); sweep("clay", round, [[0.24, 17.42], [0.3, 17.44], [0.3, 17.52], [-0.1, 17.53]], true);
  sweep("lace", round, [[0.24, 28.62], [0.24, 29.2]], true); sweep("clay", round, [[0, 28.5], [0.24, 28.62]], true); sweep("clay", round, [[0.24, 29.2], [0.32, 29.22], [0.32, 29.31], [-0.1, 29.32]], true);
  sweep("clay", round, [[0, 40.4], [0.12, 40.42], [0.12, 41.0], [0.5, 41.02], [0.5, 41.12]], true); sweep("lace", round, [[0.5, 41.12], [0.5, 41.82]], true); sweep("clay", round, [[0.5, 41.82], [0.66, 41.92], [0.66, 42.12], [0, TOP]], true);
  /* The row of hanging brackets under the cornice */
  for (const [F, L] of [[W, LW], [N, LN], [E, LW], [S, LN]]) { const n = Math.round(L / 0.66); for (let i = 1; i < n; i++) { const s = L * i / n; if (F === W && Math.abs(s - MID_S) < PW + 0.3) continue; box(F, "trim", s - 0.15, s + 0.15, 40.5, 41.02, 0.12, 0.44, "flrb"); } }
  /* Floor 11: pairs of windows in a plain wall, then the attic's small square holes and the crest */
  const top = (F, L, cs, wide = []) => tier(F, L, TOP, 45.45, [...cs.map((c) => ({ c, hw: 1.62, rows: [[42.45, 45]], top: 45 })), ...wide.map(([c, hw, n]) => ({ c, hw, n, rows: [[42.45, 45]], top: 45 }))].sort((a, b) => a.c - b.c));
  top(W, LW, WEST_BAYS); top(N, LN, NORTH_BAYS, NORTH_TALL.map((c) => [c, 2.35, 3])); top(E, LW, EAST_BAYS); top(S, LN, SOUTH_BAYS, [[SOUTH_WIDE, 2.4, 3]]);
  sweep("clay", round, [[0, 45.4], [0.16, 45.48], [0.2, 45.82], [0.03, ATTIC]], true); sweep("holes", round, [[0.03, ATTIC], [0.03, 47.15]], true); sweep("clay", round, [[0.03, 47.15], [0.3, 47.32], [0.38, 47.6], [0.2, CREST]], true);
  /* The crest runs from Quincy St's west end round LaSalle, Adams and the alley; the rest of Quincy St has a plain pale coping. */
  const GAP = -6.6, crest = [[HX, HZ], [HX, -HZ], [-HX, -HZ], [-HX, HZ], [GAP, HZ]];
  sweep("drops", crest, [[0.2, CREST], [0.26, PARAPET - 0.06]]); sweep("clay", crest, [[0.26, PARAPET - 0.06], [0.24, PARAPET], [-0.45, PARAPET]]); sweep("brick", crest, [[-0.45, PARAPET], [-0.45, 45.9]]);
  sweep("coping", [[GAP, HZ], [HX, HZ]], [[0.2, CREST], [0.2, 48.55], [-0.45, 48.55], [-0.45, 47.9]]); quad("clay", S.at(HX + GAP, CREST, 0.2), S.at(HX + GAP, CREST, -0.45), S.at(HX + GAP, PARAPET, -0.45), S.at(HX + GAP, PARAPET, 0.24));
  for (const [F, L, stop] of [[W, LW, LW], [N, LN, LN], [E, LW, LW], [S, LN, HX + GAP]]) { const n = Math.round(L / 0.62); for (let i = 1; i < n; i++) { const s = L * i / n; if (s > stop - 0.3 || (F === W && Math.abs(s - MID_S) < PW + 0.3)) continue; box(F, "clay", s - 0.14, s + 0.14, PARAPET, 49.1, -0.02, 0.29, "flrtk"); } }

  /* ---------- turrets ---------- */
  /* A beehive cap in rings with a knob on top: r at its foot, from y up over a height h */
  const hive = (x, z, r, y, h) => {
    const p = [[r * 1.16, y - 0.12], [r * 1.16, y]]; for (let i = 0; i < 6; i++) { const f = (t) => r * (1.02 - 0.72 * t ** 1.9), a = i / 6 * 0.8, b = (i + 1) / 6 * 0.8; p.push([f(a / 0.8), y + h * a], [f(b / 0.8) + 0.05, y + h * (b - 0.015)]); }
    p.push([r * 0.26, y + h * 0.82], [r * 0.34, y + h * 0.84], [r * 0.34, y + h * 0.87], [r * 0.22, y + h * 0.89], [r * 0.2, y + h * 0.95], [0.001, y + h]); lathe("clay", x, z, p, 18);
  };
  /* The corners: a leafy corbel under the cornice, a fluted shaft past the top floor, and a cap over the crest */
  for (const [x, z] of [NW, SW, SE, NE]) {
    const u = x - Math.sign(x) * 0.62, v = z - Math.sign(z) * 0.62;
    lathe("scroll", u, v, [[0.62, 38.75], [0.8, 39.2], [0.98, 40.4]], 16); lathe("flutes", u, v, [[1.0, TOP], [0.98, ATTIC - 0.4]], 18); lathe("clay", u, v, [[1.0, ATTIC - 0.42], [1.13, ATTIC - 0.2], [1.02, ATTIC], [1.0, 47.12], [1.2, 47.3], [1.24, 47.62], [1.02, CREST]], 18); lathe("drops", u, v, [[1.02, CREST], [1.06, PARAPET]], 18); lathe("clay", u, v, [[1.06, PARAPET], [0.95, PARAPET + 0.05], [0.93, 49.25]], 18); hive(u, v, 0.9, 49.35, 2.35);
  }

  /* ---------- LaSalle St's middle pavilion ---------- */
  const a0 = MID_S - PW, a1 = MID_S + PW;
  box(W, "brick", a0, a1, BASE, 16.88, 0, PAV, "flr"); box(W, "brick", a0, a1, BELT1[1], 28.62, 0, PAV, "flr");
  /* The great window of floors 8 to 10: a deep opening with a low arch, in a carved frame */
  {
    const c = MID_S, hw = 3.4, cy = 38.35, ry = 1.45, y0 = 29.3, y1 = EAVES + 0.02;
    box(W, "brick", a0, c - hw, y0, y1, 0, PAV, "fl"); box(W, "brick", c + hw, a1, y0, y1, 0, PAV, "fr"); archWall(W, "brick", c - hw, c + hw, cy, y1, c, hw, ry, PAV, 0.02, "glass", 16);
    for (const [e, f] of [[c - hw, "r"], [c + hw, "l"]]) box(W, "clay", e, e, y0, cy, 0.02, PAV, f);
    ROWS[2].forEach(([q0, q1], i) => { lights(W, "glass", c - hw, c + hw, q0, i === 2 ? cy : q1, 0.02, 4); if (i < 2) { box(W, "knob", c - hw, c + hw, q1, ROWS[2][i + 1][0], 0.02, 0.2, "ftb"); } });
    for (let i = 1; i < 4; i++) { const m = c - hw + 2 * hw * i / 4; box(W, "trim", m - 0.14, m + 0.14, y0, cy + ry * Math.sqrt(1 - ((m - c) / hw) ** 2) - 0.03, 0.02, 0.26, "flr"); } box(W, "trim", c - hw, c + hw, cy - 0.06, cy + 0.06, 0.02, 0.16, "ftb");
    for (const e of [-1, 1]) box(W, "wheel", c + e * (hw + 0.47) - 0.37, c + e * (hw + 0.47) + 0.37, 30.6, 40.2, PAV, PAV + 0.1, "flrtb"); arcBand(W, "scroll", c, cy, hw + 0.02, ry + 0.02, hw + 0.1, ry + 0.4, PAV, PAV + 0.12, 16);
  }
  /* Belts and cornice on the pavilion's face */
  for (const [m, y0, y1, d] of [["clay", 16.78, 16.9, 0.56], ["lace", 16.9, 17.42, 0.64], ["clay", 17.42, 17.54, 0.7], ["clay", 40.42, 41.02, 0.6], ["clay", 41.02, 41.12, 0.92], ["lace", 41.12, 41.82, 0.92], ["clay", 41.82, 42.14, 1.08]]) box(W, m, a0 - 0.05, a1 + 0.05, y0, y1, 0, d);
  for (let i = 0; i < 17; i++) { const s = MID_S - 4.9 + i * 0.6125; box(W, "trim", s - 0.15, s + 0.15, 40.5, 41.0, 0.6, 0.86, "flrb"); }
  /*
   * The bowed bay under it: floors 3 to 7, four windows across. Its plan is a shallow curve in four flat pieces with a slender column at each joint.
   * heads arched on floors 4 and 7 are drawn as short arches over the windows.
   */
  const bow = (c, hw, d0, sag, n) => Array.from({ length: n + 1 }, (_, i) => { const t = 2 * i / n - 1; return [c + hw * t, d0 + sag * (1 - t * t)]; });
  const curve = bow(MID_S, 3.65, PAV + 0.12, 0.62, 4);
  /* A curved horizontal piece over plan points, with flat top and underside back to the wall */
  const shelf = (F, m, pts, y0, y1, out, wall) => { const o = pts.map(([s, d], i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [s - (b[1] - a[1]) / l * out, d + (b[0] - a[0]) / l * out]; }); let run = 0; for (let i = 0; i + 1 < o.length; i++) { const [a, b] = [o[i], o[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), p = F.at; quad(m, p(a[0], y0, a[1]), p(b[0], y0, b[1]), p(b[0], y1, b[1]), p(a[0], y1, a[1]), fit(m, run, run + l, y0, y1)); quad(m, p(a[0], y1, a[1]), p(b[0], y1, b[1]), p(b[0], y1, wall), p(a[0], y1, wall)); quad(m, p(a[0], y0, wall), p(b[0], y0, wall), p(b[0], y0, b[1]), p(a[0], y0, a[1])); run += l; } for (const [q, f] of [[o[0], 0], [o[o.length - 1], 1]]) { const p = F.at, a = [p(q[0], y0, wall), p(q[0], y0, q[1]), p(q[0], y1, q[1]), p(q[0], y1, wall)]; f ? quad(m, a[1], a[0], a[3], a[2]) : quad(m, ...a); } };
  shelf(W, "clay", curve, BASE - 0.02, 9.45, 0.08, 0.1);
  for (const [rows, arched, y1] of [[ROWS[0], 1, 16.78], [[ROWS[1][0], ROWS[1][1], [25.2, 27.4]], 2, 28.3]]) rows.forEach(([q0, q1], i) => {
    for (let k = 0; k < 4; k++) { const [G, l] = W.sub(...curve[k], ...curve[k + 1]); if (i === arched) { archWall(G, "clay", 0, l, q1 - 0.35, q1 + 0.3, l / 2, l / 2 - 0.16, 0.5, 0, -0.14, "glass", 6); lights(G, "glass", 0.1, l - 0.1, q0, q1 - 0.35, -0.14, 1); } else lights(G, "glass", 0.1, l - 0.1, q0, q1, -0.14, 1); for (const e of [0, l - 0.16]) box(G, "clay", e, e + 0.16, q0, i === arched ? q1 - 0.35 : q1, -0.14, 0, "flr"); }
    const next = rows[i + 1]?.[0]; if (next) { shelf(W, "knob", curve, q1, next, 0.04, 0.1); shelf(W, "trim", curve, q1 + 0.1, q1 + 0.26, 0.14, 0.1); shelf(W, "trim", curve, next - 0.24, next - 0.08, 0.14, 0.1); for (const e of [-1, 1]) for (const y of [q1 + 0.18, next - 0.16]) box(W, "scroll", MID_S + e * 4.55 - 0.3, MID_S + e * 4.55 + 0.3, y - 0.24, y + 0.24, PAV, PAV + 0.3); }
    if (i === rows.length - 1) shelf(W, "clay", curve, q1 + 0.3, y1, 0, 0.1);
    for (const [s, d] of curve) { const [x, , z] = W.at(s, 0, d); lathe("clay", x, z, [[0.17, q0], [0.12, q0 + 0.12], [0.12, q1 - 0.45], [0.19, q1 - 0.15]], 8); }
  });
  /* The curved balcony above, on four brackets */
  {
    const c = bow(MID_S, 5.35, PAV + 0.25, 1.15, 12); shelf(W, "lace", c, 28.45, 29.1, 0.1, 0.1); shelf(W, "clay", c, 29.1, 29.28, 0.2, 0.1);
    for (let k = 0; k < 12; k++) { const [G, l] = W.sub(...c[k], ...c[k + 1]); box(G, "wheel", 0, l, 29.28, 30.45, -0.16, 0, "fk"); box(G, "clay", 0, l, 30.45, 30.62, -0.22, 0.06, "ftbk"); }
    for (const t of [-2.75, -0.92, 0.92, 2.75]) box(W, "scroll", MID_S + t - 0.17, MID_S + t + 0.17, 27.5, 28.45, PAV, PAV + 1.05 - 0.04 * t * t, "flrb");
  }
  /* The two tall round turrets, corbelled out at floor 7 */
  for (const e of [-1, 1]) {
    const [x, , z] = W.at(MID_S + e * 5.95, 0, PAV - 0.05);
    lathe("scroll", x, z, [[0.45, 26.2], [0.55, 26.7], [0.8, 27.6], [1.05, 28.5]], 18); lathe("clay", x, z, [[1.08, 28.5], [1.12, 29.3], [0.98, 29.35]], 18); lathe("brick", x, z, [[0.97, 29.35], [0.95, 40.45]], 18);
    for (const y of [30.4, 32.6, 36.2, 37.6]) lathe("lace", x, z, [[0.97, y], [1.02, y + 0.03], [1.02, y + 0.42], [0.97, y + 0.45]], 18);
    lathe("clay", x, z, [[0.98, 40.42], [1.12, 40.9], [1.46, 41.1], [1.5, 42.1], [1.0, 42.32]], 18); lathe("flutes", x, z, [[0.98, 42.32], [0.95, 47.15]], 18); lathe("clay", x, z, [[0.96, 47.15], [1.15, 47.35], [1.18, 47.7], [1.0, 47.75], [0.98, 49.75], [1.12, 49.95], [1.08, 50.15]], 18);
    lathe("drops", x, z, [[1.02, 50.15], [1.2, 51.4]], 18); lathe("clay", x, z, [[1.2, 51.4], [1.0, 51.42], [0.98, 51.95]], 18); hive(x, z, 0.95, 52.08, 2.95);
  }
  /* Floor 11 of the pavilion, the leafy gable over it, and its own crest */
  {
    const c = MID_S, g0 = c - 5.3, g1 = c + 5.3, hw = 3.65; lights(W, "glass", c - hw, c + hw, 42.45, 45, 0.06, 4); for (let i = 0; i <= 4; i++) { const m = c - hw + 2 * hw * i / 4; box(W, "flutes", m - 0.2, m + 0.2, 42.45, 45, 0.06, PAV, "flr"); }
    box(W, "brick", g0, c - hw - 0.2, 42.3, 45, 0, PAV, "f"); box(W, "brick", c + hw + 0.2, g1, 42.3, 45, 0, PAV, "f"); box(W, "clay", g0, g1, 42.12, 42.45, 0, PAV + 0.04, "ft"); box(W, "clay", g0, g1, 45, 45.45, 0, PAV, "fb"); box(W, "clay", g0, g1, 45.45, 45.9, 0, PAV + 0.26);
    box(W, "brick", g0, g1, 45.9, 49.2, -0.45, PAV, "fkt"); box(W, "clay", g0, g1, 49.2, 49.6, -0.5, PAV + 0.12, "fkb"); box(W, "clay", g0, g1, 49.6, 50.15, -0.55, PAV + 0.28, "fkt"); box(W, "drops", g0, g1, 50.15, 51.3, -0.35, PAV + 0.18, "fkt");
    for (let i = 0; i < 15; i++) { const s = c - 4.62 + i * 0.66; if (Math.abs(s - c) > 0.5) box(W, "clay", s - 0.17, s + 0.17, 51.3, 51.46, -0.05, PAV + 0.22, "flrtk"); }
    const p = W.at; for (const e of [-1, 1]) { const t = [[c + e * 4.5, 45.95], [c + e * 0.3, 45.95], [c + e * 0.3, 49.0], [c + e * 1.7, 48.7]], uv = t.map(([s, y]) => [s / 1.5, y / 1.5]), q = t.map(([s, y]) => p(s, y, PAV + 0.14)); e < 0 ? quad("scroll", ...q, uv) : quad("scroll", q[1], q[0], q[3], q[2], [uv[1], uv[0], uv[3], uv[2]]); const [A, B] = [t[0], t[3]], up = [p(A[0], A[1], PAV), p(A[0], A[1], PAV + 0.14), p(B[0], B[1], PAV + 0.14), p(B[0], B[1], PAV)]; e < 0 ? quad("clay", up[1], up[2], up[3], up[0]) : quad("clay", up[0], up[3], up[2], up[1]); }
    const [x, , z] = p(c, 0, PAV + 0.2); lathe("clay", x, z, [[0.16, 46], [0.34, 46.5], [0.3, 46.9], [0.3, 48.6], [0.42, 48.7], [0.42, 49.0], [0.32, 49.1], [0.34, 50.2], [0.5, 50.4], [0.5, 50.6], [0.38, 50.7], [0.42, 52.0], [0.5, 52.1], [0.48, 52.35], [0.001, 52.6]], 14);
  }

  /* ---------- Adams St's two tall bays, floors 3 to 7 ---------- */
  for (const c of NORTH_TALL) {
    const h = 2.35, D = 0.34, z0 = -0.02;
    for (const [rows, y0, y1] of [[[[9.6, 11.8], [13.3, 15.75]], BASE, 16.8], [[ROWS[1][0], ROWS[1][1], [25.2, 27.5]], 17.5, 28.5]]) {
      box(N, "brick", c - h - 0.75, c - h, y0, y1, 0, 0.18, "fl"); box(N, "brick", c + h, c + h + 0.75, y0, y1, 0, 0.18, "fr"); box(N, "clay", c - h, c + h, y0, rows[0][0], z0, D + 0.08, "flrt");
      rows.forEach(([q0, q1], i) => { lights(N, "glass", c - h, c + h, q0, q1, 0.08, 3); const n = rows[i + 1]?.[0]; if (n) { box(N, "knob", c - h - 0.1, c + h + 0.1, q1, n, z0, D, "flrtb"); for (const y of [q1 + 0.12, n - 0.28]) { box(N, "trim", c - h - 0.6, c + h + 0.6, y, y + 0.16, z0, D + 0.12); for (const e of [-1, 1]) box(N, "scroll", c + e * (h + 0.72) - 0.25, c + e * (h + 0.72) + 0.25, y - 0.14, y + 0.3, z0, D + 0.06); } } else box(N, "scroll", c - h - 0.1, c + h + 0.1, q1, y1, z0, D, "flrb"); for (let k = 0; k <= 3; k++) { const m = c - h + 2 * h * k / 3; box(N, "scroll", m - 0.17, m + 0.17, q0, q1, 0.08, D - 0.03, "flr"); } if (i === rows.length - 1) for (let k = 0; k < 3; k++) { const m = c - h + 2 * h * (k + 0.5) / 3; archWall(N, "clay", m - 0.62, m + 0.62, q1 - 0.5, q1 + 0.02, m, 0.6, 0.45, D - 0.08, 0.1, null, 6); } });
    }
    /* The bowed iron balcony */
    const p = bow(c, 2.75, 0.4, 0.95, 8); shelf(N, "lace", p, 28.4, 28.95, 0, 0); shelf(N, "clay", p, 28.95, 29.1, 0.1, 0); for (let k = 0; k < 8; k++) { const [G, l] = N.sub(...p[k], ...p[k + 1]); box(G, "wheel", 0, l, 29.1, 30.1, -0.08, 0, "fk"); box(G, "iron", 0, l, 30.1, 30.2, -0.12, 0.04, "ftbk"); }
    for (const t of [-1.6, 0, 1.6]) box(N, "scroll", c + t - 0.14, c + t + 0.14, 27.6, 28.4, D, 1.1 - 0.12 * t * t, "flrb");
  }

  /* ---------- the granite base ---------- */
  sweep("granite", round, [[0.1, 8.55], [0.34, 8.68], [0.4, 9.05], [0.4, 9.16], [-0.1, BASE]], true); sweep("rock", [[HX, -HZ], [-HX, -HZ], [-HX, HZ]], [[-0.6, 7.72], [0.1, 7.72], [0.1, 8.55]]);
  sweep("iron", [[-HX, HZ], [HX, HZ], [HX, -HZ]], [[-0.3, 7.95], [0.06, 7.96], [0.1, 8.55]]);
  /* The corners: rock-faced piers that spread toward the sidewalk, on a smooth plinth. wx and wz are their widths along the two streets. */
  for (const [x, z, wx, wz] of [[-1, -1, 2.3, 2.4], [-1, 1, 2.6, 2.4], [1, 1, 2.6, 2.6], [1, -1, 2.3, 2.6]]) {
    const X = x * HX, Z = z * HZ, A = (y) => 0.36 * (1 - y / 7.95) ** 1.5, side = (y, o = 0) => { const e = A(y) + 0.03 + o; return [[X + x * e, Z + z * e], [X - x * (wx + e * 0.4), Z + z * e], [X - x * (wx + e * 0.4), Z - z * 1.2], [X - x * 1.2, Z - z * (wz + e * 0.4)], [X + x * e, Z - z * (wz + e * 0.4)]]; };
    const skin = (m, y0, y1, o) => { const a = side(y0, o), b = side(y1, o), P = (q, y) => [q[0], y, q[1]]; for (const [i, j] of [[0, 1], [1, 2], [4, 0], [3, 4]]) { const f = x * z > 0 ? [j, i] : [i, j], l = Math.hypot(a[i][0] - a[j][0], a[i][1] - a[j][1]); quad(m, P(a[f[0]], y0), P(a[f[1]], y0), P(b[f[1]], y1), P(b[f[0]], y1), span(m, 0, l, y0, y1)); } };
    skin("granite", 0, 0.55, 0.12); { const a = side(0.55, 0.12), P = (q) => [q[0], 0.55, q[1]]; const f = [a[0], a[1], a[2], a[3], a[4]].map(P); x * z > 0 ? (quad("granite", f[3], f[2], f[1], f[0]), quad("granite", f[0], f[4], f[3], f[3])) : (quad("granite", f[0], f[1], f[2], f[3]), quad("granite", f[3], f[4], f[0], f[0])); }
    for (let k = 0; k < 6; k++) skin("rock", 0.55 + k * 1.05, 0.55 + (k + 1) * 1.05, 0); skin("granite", 6.85, 7.0, 0.1); skin("rock", 7.0, 7.75, 0);
  }
  /* A squat polished column with a spreading base and a leafy capital; ex stretches the wider ones on Adams St. */
  const column = (F, s, ex = 1) => {
    const [x, , z] = F.at(s, 0, -0.5); lathe("granite", x, z, [[0.76, 0], [0.76, 0.3], [0.62, 0.45], [0.66, 0.58], [0.55, 0.75]], 16, ex); lathe("polish", x, z, [[0.53, 0.75], [0.5, 6.1]], 16, ex); lathe("granite", x, z, [[0.56, 6.1], [0.6, 6.2], [0.54, 6.3]], 16, ex); lathe("rock", x, z, [[0.54, 6.3], [0.58, 6.7], [0.8, 7.3]], 16, ex);
    const h = 0.8 * ex; box(F, "granite", s - h, s + h, 7.3, 7.73, -1.25, 0.2);
  };
  /* A two-story shop window between a and b that comes forward between the columns in three faces */
  const store = (F, a, b, door) => {
    const B = -1.05, O = -0.22, q = [[a, B], [a + 0.95, O], [b - 0.95, O], [b, B]], p = F.at;
    for (let k = 0; k < 3; k++) {
      const [G, l] = F.sub(...q[k], ...q[k + 1]), mid = k === 1;
      box(G, "shop", 0, l, 0.7, 3.75, 0, 0, "f"); box(G, "shop", 0, l, 4.5, 7.72, 0, 0, "f"); box(G, "iron", 0, l, 0, 0.7, -0.05, 0.08, "ft"); box(G, "iron", 0, l, 3.7, 4.5, -0.05, 0.1, "ftb"); box(G, "trim", 0, l, 3.62, 3.76, 0, 0.18, "ftb"); box(G, "trim", 0, l, 4.42, 4.56, 0, 0.18, "ftb"); box(G, "iron", 0, l, 6.5, 6.62, 0, 0.07, "ftb"); box(G, "iron", 0, l, 3.0, 3.1, 0, 0.07, "ftb");
      for (const s of mid ? [0.05, l - 0.05] : [k ? l - 0.05 : 0.05]) { box(G, "iron", s - 0.08, s + 0.08, 0.7, 3.62, -0.02, 0.11, "flr"); box(G, "iron", s - 0.08, s + 0.08, 4.56, 7.72, -0.02, 0.11, "flr"); }
      if (mid && door) for (const s of [l / 2 - 0.85, l / 2, l / 2 + 0.85]) box(G, "iron", s - 0.06, s + 0.06, 0.05, 3.0, 0.02, 0.16, "flr");
    }
  };
  /* LaSalle St */
  { const c = [-20.9, -16.18, -11.45], g = [-24.9, ...c, -6.5]; for (const e of [-1, 1]) { c.forEach((s) => column(W, MID_S + e * s)); for (let i = 0; i < 4; i++) { const a = MID_S + e * g[i], b = MID_S + e * g[i + 1]; store(W, Math.min(a, b), Math.max(a, b), i === 0); } } }
  /* Adams St; the masonry arch fills 10.4 to 18.9 */
  { const g = [2.2, 6.3, 10.4]; store(N, g[0], g[1], true); store(N, g[1], g[2]); const r = [18.9, 23.2, 27.9, 32.8, 39.7, 44.7, 48.8]; for (let i = 0; i < 6; i++) store(N, r[i], r[i + 1], i === 5); column(N, 6.3); column(N, 23.2); column(N, 27.9); column(N, 44.7); column(N, 32.8, 1.6); column(N, 39.7, 1.6); }
  /*
   * An entrance: a rock-faced block from s0 to s1 with a round arch of radius r that springs at cy, a carved ring round it, and bronze doors behind.
   * top is where the block ends.
   */
  const entrance = (F, s0, s1, c, r, cy, thick, top, d) => {
    const back = d - 1.1, p = F.at;
    box(F, "rock", s0, c - r, 0.5, cy, -0.9, d, "fl"); box(F, "rock", c + r, s1, 0.5, cy, -0.9, d, "fr"); box(F, "granite", s0 - 0.08, c - r, 0, 0.5, -0.9, d + 0.14, "flrt"); box(F, "granite", c + r, s1 + 0.08, 0, 0.5, -0.9, d + 0.14, "flrt");
    for (const [e, f] of [[c - r, "r"], [c + r, "l"]]) box(F, "granite", e, e, 0.5, cy, back, d, f); archWall(F, "rock", s0, s1, cy, top, c, r, r, d, back, "shop", 20); for (const [e, f] of [[s0, "l"], [s1, "r"]]) box(F, "rock", e, e, cy, top, -0.9, d, f);
    arcBand(F, "granite", c, cy, r + 0.02, r + 0.02, r + thick * 0.35, r + thick * 0.35, d, d + 0.1, 20); arcBand(F, "cutWheel", c, cy, r + thick * 0.35, r + thick * 0.35, r + thick * 0.62, r + thick * 0.62, d, d + 0.17, 20); arcBand(F, "rock", c, cy, r + thick * 0.62, r + thick * 0.62, r + thick, r + thick, d, d + 0.26, 20);
    box(F, "shop", c - r, c + r, 0, cy, back, back, "f"); box(F, "brass", c - r, c + r, cy - 0.55, cy + 0.08, back, back + 0.2, "ftb"); for (const t of [-1, -0.62, -0.24, 0.24, 0.62, 1]) box(F, "brass", c + t * (r - 0.09) - 0.09, c + t * (r - 0.09) + 0.09, 0, cy - 0.55, back, back + 0.18, "flr"); for (const t of [-0.81, 0.81]) box(F, "brass", c + t * r - 0.17 * r, c + t * r + 0.17 * r, 0.3, cy - 0.9, back, back + 0.12, "f"); for (const t of [-0.35, 0.35]) box(F, "brass", c + t * r - 0.07, c + t * r + 0.07, cy + 0.08, cy + r * Math.sqrt(1 - t * t), back, back + 0.14, "flr"); box(F, "brass", c - r, c + r, 0, 0.3, back, back + 0.1, "ft");
  };
  entrance(W, a0 - 0.1, a1 + 0.1, MID_S, 3.0, 3.1, 1.6, 8.55, PAV + 0.25); box(W, "granite", a0 - 0.2, a1 + 0.2, 8.55, BASE + 0.03, 0, PAV + 0.62); box(W, "cutScroll", MID_S - 4.2, MID_S + 4.2, 8.5, 9.36, 0, PAV + 0.92);
  /* The pierced field over the arch: carved stone in the two upper corners */
  for (const e of [-1, 1]) { const f = (s, y) => W.at(MID_S + e * s, y, PAV + 0.33), t = [f(5.0, 5.3), f(4.15, 5.3), f(2.9, 6.85), f(1.1, 7.75)], u = [f(5.0, 5.3), f(1.1, 7.75), f(1.1, 8.4), f(5.0, 8.4)], w = (l) => l.map((q) => [q[2] / 1.25, q[1] / 1.25]); e < 0 ? (quad("cutWheel", ...t, w(t)), quad("cutWheel", ...u, w(u))) : (quad("cutWheel", ...[...t].reverse(), w([...t].reverse())), quad("cutWheel", ...[...u].reverse(), w([...u].reverse()))); }
  /* Adams St: a smaller arch, then two windows with a short column between them */
  {
    const c = NORTH_TALL[0], s0 = 10.4, s1 = 18.9, d = 0.22; entrance(N, s0, s1, c, 2.05, 2.95, 1.0, 5.95, d); box(N, "granite", c - 3.4, c + 3.4, 5.95, 6.25, 0, d + 0.3); box(N, "rock", s0, c - 3.4, 5.95, 7.75, -0.9, d, "fl"); box(N, "rock", c + 3.4, s1, 5.95, 7.75, -0.9, d, "fr");
    lights(N, "shop", c - 2.3, c + 2.3, 6.25, 7.75, -0.4, 2); box(N, "granite", c - 3.4, c - 2.3, 6.25, 7.75, -0.4, d - 0.05, "fr"); box(N, "granite", c + 2.3, c + 3.4, 6.25, 7.75, -0.4, d - 0.05, "fl"); { const [x, , z] = N.at(c, 0, -0.05); lathe("polish", x, z, [[0.36, 6.25], [0.28, 6.45], [0.27, 7.1], [0.46, 7.6], [0.46, 7.76]], 12); }
    box(N, "rock", s0, s1, 7.74, 8.57, -0.4, d, "flrb"); box(N, "granite", s0 - 0.05, s1 + 0.05, 8.57, BASE + 0.03, 0, d + 0.3); box(N, "cutScroll", c - 3.5, c + 3.5, 8.45, 9.32, 0, 0.98);
  }
  /* The alley and Quincy St: a two-story screen of iron and glass between the corner piers, three lights to a bay */
  const screen = (F, a, b, posts, doors = []) => {
    box(F, "shop", a, b, 0.6, 3.7, -0.2, -0.2, "f"); box(F, "shop", a, b, 4.75, 7.96, -0.2, -0.2, "f"); box(F, "iron", a, b, 0, 0.6, -0.2, -0.02, "ft"); box(F, "iron", a, b, 3.7, 4.75, -0.2, -0.04, "ftb"); box(F, "trim", a, b, 4.3, 4.5, -0.04, 0.12, "ftb"); box(F, "iron", a, b, 6.75, 6.87, -0.2, -0.1, "ftb");
    const all = [a, ...posts, b];
    for (const s of posts) { box(F, "iron", s - 0.2, s + 0.2, 0, 4.3, -0.2, 0.05, "flr"); box(F, "iron", s - 0.16, s + 0.16, 4.5, 7.96, -0.2, 0.02, "flr"); box(F, "trim", s - 0.55, s + 0.55, 7.55, 7.8, -0.1, 0.16); }
    for (let i = 0; i + 1 < all.length; i++) for (const t of [0.27, 0.73]) { const s = all[i] + (all[i + 1] - all[i]) * t; box(F, "iron", s - 0.07, s + 0.07, 0.6, 3.7, -0.2, -0.08, "flr"); box(F, "iron", s - 0.07, s + 0.07, 4.75, 7.96, -0.2, -0.08, "flr"); }
    for (const s of doors) { box(F, "dark", s - 0.95, s + 0.95, 0.05, 2.5, -0.2, 0.0, "flrt"); box(F, "iron", s - 0.06, s + 0.06, 0.05, 2.5, 0, 0.06, "flr"); }
  };
  screen(S, 2.6, LN - 2.6, [6.9, 12, 17.2, 22.5, 29.2, 34.2, 39.3, 44.4], [20, 33.1]); screen(E, 2.6, LW - 2.6, [6.95, 12.1, 17.2, 22.3, 27.3, 32.4, 37.4, 42.5, 47.5], [24.8]);

  /* ---------- the roof ---------- */
  /* Aerial pixels to plan: 0.0643 m to the pixel, shifted for the photo's lean at roof height and turned to the building. */
  const sky = (px, py) => { const u = (px - 700) * 0.0643 - 1, v = (py - 700) * 0.0643 - 0.8; return [u * Math.cos(TURN) - v * Math.sin(TURN), u * Math.sin(TURN) + v * Math.cos(TURN)]; };
  /* The white roof climbs from the parapets to a flat middle; the strip along the alley is lower. */
  const RW = -HX + 0.45, RN = -HZ + 0.45, RS = HZ - 0.45, RE = 18.9, FLAT = 51, LOWER = 48.25, high = (u, v) => 48.7 + (FLAT - 48.7) * Math.max(0, Math.min(1, Math.min(u - RW, v - RN, RS - v) / 8));
  /* The upper skylight's outline: x0 to x1, z0 to z1, with its two west corners cut */
  const G = { x0: -9.2, x1: 11.2, z0: -13, z1: 13.4, cut: [[-9.2, -8.8], [-6.8, -13], [-6.8, 13.4], [-9.2, 9.4]] };
  /* Three open terraces cut into the roof's west side: [x0, x1, z0, z1] */
  const PITS = [[RW, -8.8, RN, RN + 4.9], [RW, RW + 4.9, -10.3, 11.5], [RW, -7.4, RS - 3.2, RS]], PIT_Y = 46;
  {
    const us = [RW, RW + 3.2, RW + 4.9, RW + 8, G.x0, -8.8, -7.4, G.x1, RE], vs = [RN, RN + 3.2, RN + 4.9, RN + 8, G.z0, -10.3, 11.5, G.z1, RS - 8, RS - 4.9, RS - 3.2, RS], p = (u, v) => [u, high(u, v), v], t = (l) => l.map((q) => [q[0] / 9, q[2] / 9]);
    for (let i = 0; i + 1 < us.length; i++) for (let j = 0; j + 1 < vs.length; j++) {
      const [a, b, c, d] = [us[i], us[i + 1], vs[j], vs[j + 1]], m = (a + b) / 2, n = (c + d) / 2;
      if ((m > G.x0 && m < G.x1 && n > G.z0 && n < G.z1) || PITS.some((q) => m > q[0] && m < q[1] && n > q[2] && n < q[3])) continue;
      /* In the northwest corner the crease runs the other way across a cell. */
      const l = n < 0 ? [p(b, d), p(b, c), p(a, c), p(a, d)] : [p(a, d), p(b, d), p(b, c), p(a, c)]; quad("roof", ...l, t(l));
    }
    /* Outside the skylight's cut corners */
    for (const [a, b, c] of [[[G.x0, G.z0], G.cut[0], G.cut[1]], [[G.x0, G.z1], G.cut[2], G.cut[3]]]) { const l = [a, b, c, c].map((q) => [q[0], FLAT, q[1]]); quad("roof", ...l, t(l)); }
    block("roof", RE, HX - 0.45, RN, RS, LOWER, LOWER, "t"); for (const [z0, z1] of [[RN, RN + 8], [RN + 8, RS - 8], [RS - 8, RS]]) quad("cream", [RE, LOWER, z1], [RE, LOWER, z0], [RE, high(RE, z0), z0], [RE, high(RE, z1), z1]);
    for (const [a, b, c, d] of PITS) {
      block("deck", a, b, c, d, PIT_Y, PIT_Y, "t");
      /* Brick sides of the terrace, up to the roof, with a clay coping; the parapet closes the others. Each looks into the terrace. */
      const side = (u1, v1, u0, v0) => { const y0 = high(u0, v0) + 0.12, y1 = high(u1, v1) + 0.12, l = Math.hypot(u1 - u0, v1 - v0), k = [-(v1 - v0) / l, (u1 - u0) / l], q = (u, v, y, o) => [u + k[0] * o, y, v + k[1] * o]; quad("brick", q(u0, v0, PIT_Y, 0), q(u1, v1, PIT_Y, 0), q(u1, v1, y1, 0), q(u0, v0, y0, 0), [[0, 0], [l / 1.76, 0], [l / 1.76, (y1 - PIT_Y) / 1.68], [0, (y0 - PIT_Y) / 1.68]]); quad("clay", q(u0, v0, y0 + 0.02, 0.06), q(u1, v1, y1 + 0.02, 0.06), q(u1, v1, y1 + 0.02, -0.35), q(u0, v0, y0 + 0.02, -0.35)); };
      const n = c < -15, s = d > 15; if (n) { side(a, d, a + 4.9, d); side(a + 4.9, d, RW + 8, d); side(RW + 8, d, b, d); } else if (!s) side(a, d, b, d);
      if (n) side(b, d, b, c); else if (s) side(b, d, b, c); else side(b, d, b, c); if (!n) { if (s) { side(b, c, RW + 3.2, c); side(RW + 3.2, c, a, c); } else side(b, c, a, c); }
    }
  }
  /* Gray walkway pads, laid just above the slope */
  const pad = (x0, y0, x1, y1) => { const [a, c] = sky(x0, y0), [b, d] = sky(x1, y1), p = (u, v) => [u, high(u, v) + 0.07, v]; quad("pad", p(a, d), p(b, d), p(b, c), p(a, c)); };
  for (const q of [[600, 314, 985, 328], [360, 400, 590, 412], [470, 425, 985, 438], [875, 445, 889, 505], [342, 430, 353, 530], [452, 445, 464, 600], [456, 830, 468, 1000], [470, 1000, 920, 1013], [350, 925, 361, 1030], [375, 1040, 590, 1051], [928, 905, 941, 1000], [930, 852, 1000, 864], [500, 822, 540, 832]]) pad(...q);
  /* Quincy St's sloping strip of studio glass */
  { const p = (u, v, o) => [u, high(u, v) + o, v], a = -5.6, b = 18.4, z0 = 23.0, z1 = 26.3; quad("metal", p(a, z1, 0.3), p(b, z1, 0.3), p(b, z0, 0.3), p(a, z0, 0.3), [[0, 0], [7.5, 0], [7.5, 1], [0, 1]]); quad("coping", p(a, z1, -0.1), p(b, z1, -0.1), p(b, z1, 0.3), p(a, z1, 0.3)); quad("coping", p(b, z0, -0.1), p(a, z0, -0.1), p(a, z0, 0.3), p(b, z0, 0.3)); quad("coping", p(b, z1, -0.1), p(b, z0, -0.1), p(b, z0, 0.3), p(b, z1, 0.3)); quad("coping", p(a, z0, -0.1), p(a, z1, -0.1), p(a, z1, 0.3), p(a, z0, 0.3)); for (let i = 0; i < 9; i++) { const u = a + 0.35 + i * 2.65; quad("dark", p(u, z1 - 0.2, 0.37), p(u + 2.1, z1 - 0.2, 0.37), p(u + 2.1, z1 - 1.3, 0.37), p(u, z1 - 1.3, 0.37)); } }
  /* The stair and elevator house west of the skylight, under a gray metal roof */
  block("cream", -18.3, G.x0 - 0.1, -5.2, 6.1, 50.4, 54.75); block("coping", -18.45, G.x0 - 0.08, -5.35, 6.25, 54.6, 54.85); block("metal", -18.2, G.x0 - 0.35, -5.1, 6, 54.85, 55, "flrtk");
  /* The cooling yard east of the skylight: a tall open frame round dark machines; then the white-roofed house on the alley side */
  { const a = 12.4, b = 18.8, c = -6.7, d = 6.9, y0 = FLAT - 0.2, y1 = 55.7, t = 0.28; block("dark", a + t, b - t, c + t, d - t, FLAT + 0.08, FLAT + 0.08, "t"); block("cream", a, b, c, c + t, y0, y1); block("cream", a, b, d - t, d, y0, y1); block("cream", a, a + t, c + t, d - t, y0, y1, "lrt"); block("cream", b - t, b, c + t, d - t, y0, y1, "lrt"); for (let i = 1; i < 5; i++) { const z = c + (d - c) * i / 5; block("frame", a + t, b - t, z - 0.1, z + 0.1, 55.25, 55.5, "fktb"); } block("frame", 15.4, 15.6, c + t, d - t, 54.98, 55.2, "lrtb"); for (let i = 0; i < 5; i++) { const z = c + 0.7 + i * 2.55; block("metal", a + 1, b - 0.9, z, z + 1.95, FLAT, 53.6); block("dark", a + 1.6, b - 1.5, z + 0.3, z + 1.65, 53.67, 53.67, "t"); } }
  block("cream", 19.3, 24.4, -5, 4.8, LOWER - 0.05, 53.7); block("roof", 19.2, 24.5, -5.1, 4.9, 53.7, 53.95);
  /* A run of duct over plan points: w wide, from y0 to y1, with mitred corners */
  const duct = (pts, w, y0, y1) => { const n = pts.length, path = pts.map((q) => sky(...q)), dir = (i) => { const a = path[i], b = path[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; }, off = path.map((q, i) => { const a = dir(Math.max(0, i - 1)), b = dir(Math.min(n - 2, i)), u = [-(a[1] + b[1]), a[0] + b[0]], k = w / (u[0] ** 2 + u[1] ** 2); return [u[0] * k, u[1] * k]; }), P = (i, e, y) => [path[i][0] + off[i][0] * e, y, path[i][1] + off[i][1] * e]; for (let i = 0; i + 1 < n; i++) { quad("frame", P(i, 1, y0), P(i + 1, 1, y0), P(i + 1, 1, y1), P(i, 1, y1)); quad("frame", P(i + 1, -1, y0), P(i, -1, y0), P(i, -1, y1), P(i + 1, -1, y1)); quad("frame", P(i, 1, y1), P(i + 1, 1, y1), P(i + 1, -1, y1), P(i, -1, y1)); } quad("frame", P(0, -1, y0), P(0, 1, y0), P(0, 1, y1), P(0, -1, y1)); quad("frame", P(n - 1, 1, y0), P(n - 1, -1, y0), P(n - 1, -1, y1), P(n - 1, 1, y1)); };
  duct([[985, 440], [1030, 448], [1062, 465], [1075, 495], [1075, 620]], 1.3, LOWER - 0.2, 51.9); duct([[965, 470], [1000, 495], [1055, 498]], 0.8, 50.8, 51.7); duct([[985, 515], [985, 595]], 0.8, 50.8, 51.6); duct([[1085, 880], [1035, 878], [1008, 895], [996, 925], [990, 975]], 1.3, LOWER - 0.2, 52.0); duct([[945, 885], [975, 905]], 0.9, 50.8, 51.8);
  for (const [x0, y0, x1, y1, h] of [[905, 540, 975, 580, 1.3], [905, 850, 925, 880, 1.2], [440, 520, 470, 588, 0.7]]) { const [a, c] = sky(x0, y0), [b, d] = sky(x1, y1); block("metal", a, b, c, d, FLAT - 0.1, FLAT + h); }
  { const [a, c] = sky(1062, 340), [b, d] = sky(1076, 410); block("pad", a, b, c, d, LOWER, LOWER + 0.08); }

  /* ---------- the light court ---------- */
  /* Its walls, listed so each is seen from inside the court: white glazed brick with cream bands, wide windows in pairs. bays are the columns' places. */
  const CX0 = -9.15, CX1 = 10.1, CZ0 = -11.15, CZ1 = 10.7, FLOOR = 9, HEAD = 50.4, STAIR = [-7.65, -0.1, 3.06];
  const COURT_ROWS = [[9.7, 11.9], [13.3, 15.5], [17.6, 19.9], [21.7, 23.9], [25.2, 27.4], [29.5, 31.8], [33.4, 35.7], [37.1, 39.4], [42.3, 44.8], [46.5, 48.9]];
  const COURT = [
    [[CX0, STAIR[1] - STAIR[2]], [CX0, CZ0 + 2.15], [0, 1.8, 5.8], [1, 2]], [[CX0, CZ0 + 2.15], [CX0 + 2.15, CZ0], [0, 3.04], [2]], [[CX0 + 2.15, CZ0], [CX1, CZ0], [0, 4.45, 8.8, 13.05, 17.1], [2, 2, 2, 2]],
    [[CX1, CZ0], [CX1, CZ1], [0, 4, 8.2, 13.3, 17.55, 21.85], [2, 2, 3, 2, 2]], [[CX1, CZ1], [CX0 + 2.15, CZ1], [0, 4.05, 8.3, 12.65, 17.1], [2, 2, 2, 2]], [[CX0 + 2.15, CZ1], [CX0, CZ1 - 2.15], [0, 3.04], [2]], [[CX0, CZ1 - 2.15], [CX0, STAIR[1] + STAIR[2]], [0, 3.8, 5.59], [2, 1]],
  ];
  for (const [p, q, cols, n] of COURT) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), F = frame(p[0], p[1], (q[0] - p[0]) / L, (q[1] - p[1]) / L), k = L / cols[cols.length - 1]; let y = FLOOR;
    for (const [y0, y1] of [...COURT_ROWS, [HEAD, HEAD]]) {
      box(F, "white", 0, L, y, y0, 0, 0, "f"); if (y1 === y0) break; box(F, "cream", 0, L, y0 - 0.3, y0 - 0.02, 0, 0.08, "ftb"); box(F, "cream", 0, L, y1 + 0.02, y1 + 0.3, 0, 0.05, "ftb"); quad("cream", F.at(0, y0, 0), F.at(L, y0, 0), F.at(L, y0, -0.22), F.at(0, y0, -0.22)); quad("cream", F.at(0, y1, -0.22), F.at(L, y1, -0.22), F.at(L, y1, 0), F.at(0, y1, 0)); y = y1;
      for (let i = 0; i + 1 < cols.length; i++) { const a = cols[i] * k + 0.28, b = cols[i + 1] * k - 0.28; lights(F, "pane2", a, b, y0, y1, -0.22, n[i]); for (let j = 1; j < n[i]; j++) { const m = a + (b - a) * j / n[i]; box(F, "stair", m - 0.08, m + 0.08, y0, y1, -0.22, -0.04, "flr"); } }
      cols.forEach((c, i) => box(F, "white", Math.max(0, c * k - 0.28), Math.min(L, c * k + 0.28), y0, y1, -0.22, 0, "f" + (i ? "l" : "") + (i < cols.length - 1 ? "r" : "")));
    }
  }
  /* The ledge between the court's walls and the wider skylight above */
  { const o = [[CX0, CZ0 + 2.15], [CX0 + 2.15, CZ0], [CX1, CZ0], [CX1, CZ1], [CX0 + 2.15, CZ1], [CX0, CZ1 - 2.15]], w = [G.cut[0], G.cut[1], [G.x1, G.z0], [G.x1, G.z1], G.cut[2], G.cut[3]], P = (q) => [q[0], HEAD, q[1]]; for (let i = 0; i < 5; i++) quad("cream", P(o[i]), P(o[i + 1]), P(w[i + 1]), P(w[i])); }
  /* The bowed iron and glass stair tower against the west wall */
  {
    const [x, z, r] = STAIR, n = 14, H = Math.PI; for (let y = FLOOR, i = 0; y < 48.6; y += 1.985, i++) { lathe("stair", x, z, [[r + 0.06, y], [r + 0.06, y + 0.55]], n, 1, 0, H); lathe("pane2", x, z, [[r, y + 0.55], [r, y + 1.985]], n, 1, 0, H); }
    const y1 = FLOOR + 20 * 1.985; for (let i = 0; i <= n; i += 2) { const t = H * i / n, c = Math.sin(t), s = Math.cos(t); lathe("stair", x + c * (r + 0.06), z + s * (r + 0.06), [[0.09, FLOOR], [0.09, y1]], 5); } lathe("cream", x, z, [[r + 0.15, y1], [r + 0.15, y1 + 0.35], [0.01, y1 + 0.9]], n, 1, 0, H);
    for (const e of [-1, 1]) { const F = e < 0 ? frame(x, z - r, -1, 0) : frame(CX0, z + r, 1, 0); box(F, "white", 0, x - CX0, FLOOR, y1 + 0.35, 0, 0, "f"); }
  }
  /* The lower skylight, over the two-story lobby: a low hipped roof of small panes in white iron, with a raised middle and a gutter round it */
  block("deck", CX0, CX1, CZ0, CZ1, FLOOR, FLOOR, "t");
  /*
   * One flat pane of skylight over corners [x, y, z], counterclockwise from above, with bars along x or z every step metres, cut to the pane's edges.
   * axis 0 runs bars at even steps of x, axis 2 at even steps of z.
   */
  const pane3 = (m, pts, bars, thick, lift, rib) => {
    for (let i = 1; i + 1 < pts.length; i++) quad(m, pts[0], pts[i], pts[i + 1], pts[i + 1], [pts[0], pts[i], pts[i + 1], pts[i + 1]].map((q) => [q[0] / 2, q[2] / 2]));
    const up = (a, b, w) => { const l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, k = [-(b[2] - a[2]) / l * w, (b[0] - a[0]) / l * w], P = (q, e) => [q[0] + k[0] * e, q[1] + lift, q[2] + k[1] * e]; quad(rib, P(a, 1), P(b, 1), P(b, -1), P(a, -1)); };
    for (const [axis, step, from = 0] of bars) { const v = pts.map((q) => q[axis]), lo = Math.min(...v), hi = Math.max(...v); for (let c = Math.ceil((lo - from + 0.12) / step) * step + from; c < hi - 0.12; c += step) { const hit = []; pts.forEach((q, i) => { const r = pts[(i + 1) % pts.length]; if ((q[axis] - c) * (r[axis] - c) < 0) { const t = (c - q[axis]) / (r[axis] - q[axis]); hit.push(q.map((e, j) => e + (r[j] - e) * t)); } }); if (hit.length === 2 && Math.hypot(hit[0][0] - hit[1][0], hit[0][2] - hit[1][2]) > 0.15) up(hit[0], hit[1], thick); } }
  };
  /* A bar along a hip, ridge or eave, a little above the bars of the panes */
  const rib = (m, a, b, w, lift) => { const l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, k = [-(b[2] - a[2]) / l * w, (b[0] - a[0]) / l * w], P = (q, e) => [q[0] + k[0] * e, q[1] + lift, q[2] + k[1] * e]; quad(m, P(a, 1), P(b, 1), P(b, -1), P(a, -1)); };
  {
    /* Two hipped tiers: outer eaves to the inner frame, a short upright, and on to the ridge. o, i, j list corners northwest, southwest, southeast, northeast. */
    const E0 = 9.5, E1 = 10.7, E2 = 11.0, E3 = 12.4, o = [[-5.3, -9.4], [-5.3, 9.1], [8.3, 9.1], [8.3, -9.4]], j = [[-2.6, -6.7], [-2.6, 6.4], [5.7, 6.4], [5.7, -6.7]], P = ([x, z], y) => [x, y, z], r0 = [1.5, -2.3], r1 = [1.5, 1.9];
    for (let i = 0; i < 4; i++) { const k = (i + 1) % 4, across = i % 2 ? 0 : 2; quad("cream", P(o[i], FLOOR), P(o[k], FLOOR), P(o[k], E0), P(o[i], E0)); pane3("lattice", [P(o[i], E0), P(o[k], E0), P(j[k], E1), P(j[i], E1)], [[across, 2.1]], 0.09, 0.06, "cream"); quad("cream", P(j[i], E1), P(j[k], E1), P(j[k], E2), P(j[i], E2)); const t = [[r0, r1], [r1, r1], [r1, r0], [r0, r0]][i]; pane3("lattice", i % 2 ? [P(j[i], E2), P(j[k], E2), P(t[0], E3)] : [P(j[i], E2), P(j[k], E2), P(t[1], E3), P(t[0], E3)], [[across, 2.1]], 0.09, 0.06, "cream"); rib("cream", P(o[i], E0), P(j[i], E1), 0.16, 0.12); rib("cream", P(j[i], E2), P(i === 0 || i === 3 ? r0 : r1, E3), 0.16, 0.12); }
    rib("cream", P(r0, E3), P(r1, E3), 0.18, 0.16); for (const q of [r0, r1]) lathe("cream", q[0], q[1], [[0.36, E3], [0.36, E3 + 0.7], [0.001, E3 + 0.9]], 12);
    /* Its short wing toward the stair */
    quad("lattice", [CX0 + 0.1, 9.6, 5.1], [-5.3, 9.6, 5.1], [-5.3, 10.4, 0], [CX0 + 0.1, 10.4, 0]); quad("lattice", [-5.3, 9.6, -5.3], [CX0 + 0.1, 9.6, -5.3], [CX0 + 0.1, 10.4, 0], [-5.3, 10.4, 0]);
  }

  /* ---------- the upper skylight, built over the court in the 1980s ---------- */
  {
    const Y = 51.55, RIDGE = 55.4, rx = 2.1, zn = -2.1, zs = 2.7, P = (x, y, z) => [x, y, z], hw = (RIDGE - Y) / (rx - G.x0);
    /* Where each cut corner meets the hip */
    const meet = (a, b, c, d) => { const D = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / D; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }, onHip = (q) => P(q[0], Y + (q[0] - G.x0) * hw, q[1]);
    const hn = onHip(meet(G.cut[0], G.cut[1], [G.x0, G.z0], [rx, zn])), hs = onHip(meet(G.cut[2], G.cut[3], [G.x0, G.z1], [rx, zs])), A = P(rx, RIDGE, zn), B = P(rx, RIDGE, zs), ne = P(G.x1, Y, G.z0), se = P(G.x1, Y, G.z1), c = G.cut.map((q) => P(q[0], Y, q[1]));
    /* The small gable on the west side: its ridge runs from the stair house into the main slope at gx */
    const gz = 0.3, gx = -2.5, gy = Y + (gx - G.x0) * hw, g0 = P(G.x0, gy, gz), g1 = P(gx, gy, gz), vn = P(G.x0, Y, -7), vs = P(G.x0, Y, 7.6), m = P(rx, RIDGE, gz), Q = 0.95;
    pane3("sky", [ne, c[1], hn, A], [[0, Q], [2, 2.2, G.z0]], 0.035, 0.05, "frame"); pane3("sky", [c[2], se, B, hs], [[0, Q], [2, 2.2, G.z1]], 0.035, 0.05, "frame"); pane3("sky", [se, ne, A, B], [[2, Q], [0, 1.55, G.x1]], 0.035, 0.05, "frame");
    pane3("sky", [c[0], vn, g1, m, A, hn], [[2, Q], [0, 1.9, G.x0]], 0.035, 0.05, "frame"); pane3("sky", [vs, c[3], hs, B, m, g1], [[2, Q], [0, 1.9, G.x0]], 0.035, 0.05, "frame"); pane3("sky", [vn, g0, g1], [[0, Q]], 0.035, 0.05, "frame"); pane3("sky", [g0, vs, g1], [[0, Q]], 0.035, 0.05, "frame");
    for (const [a, b] of [[ne, A], [se, B], [hn, A], [hs, B], [A, B], [g0, g1], [vn, g1], [vs, g1], [ne, c[1]], [c[1], hn], [hn, c[0]], [c[0], vn], [vs, c[3]], [c[3], hs], [hs, c[2]], [c[2], se], [se, ne]]) rib("frame", a, b, 0.11, 0.1);
    /* The heavy frame halfway up, seen in the aerial */
    const f = 0.58, mix = (a, b) => a.map((v, i) => v + (b[i] - v) * f), nw = mix(P(G.x0, Y, G.z0), A), sw = mix(P(G.x0, Y, G.z1), B), e0 = mix(ne, A), e1 = mix(se, B); rib("frame", e0, nw, 0.14, 0.13); rib("frame", sw, e1, 0.14, 0.13); rib("frame", e1, e0, 0.14, 0.13);
    /* The upright curb under its edge, inside and out */
    const edge = [ne, c[1], hn, c[0], vn, g0, vs, c[3], hs, c[2], se]; edge.forEach((a, i) => { const b = edge[(i + 1) % edge.length], a0 = [a[0], HEAD, a[2]], b0 = [b[0], HEAD, b[2]]; quad("frame", b0, a0, a, b); quad("cream", a0, b0, b, a); });
  }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "The Rookery, 209 S LaSalle St";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = name !== "sky"; mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = THE_ROOKERY_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k + SHIFT[0], 0, (origin[1] - C[1]) * M_LAT + SHIFT[1]);
  return g;
}
