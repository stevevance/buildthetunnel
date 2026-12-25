/*
 * One North LaSalle, 1 N LaSalle St, Chicago (first the One LaSalle Street Building), at the northeast corner of LaSalle and Madison, as it stands today. Exterior only.
 * An Art Deco office tower by Vitzthum & Burns, finished in 1930: 48 stories, 530 ft (161.5 m). A Chicago Landmark (1996), on the National Register (1999).
 *
 * LaSalle (west) and Madison (south) are street fronts. The north wall faces an alley, and the east wall a gap of about 2 m beside lower neighbors. Above a five-story base the
 * plan is an H: two wings of 24 stories with a tower between them, set back from LaSalle and from a rear court, and stepping in again at 120.6 and 146.3 m.
 *
 * Measured: outline and center (OpenStreetMap way 64888440); all roofs and setbacks (2022 LiDAR); roof parts (2025 aerial).
 * Scaled from photos of 2010, 2012 and 2013 with their cameras fitted to the outline: both street fronts, floor levels, columns, entrance; about 0.3 to 0.6 m.
 * Assumed: north, east and court walls; the tower's north and east sides, which repeat the ones the photos show; shopfronts; depths; aging; small roof parts.
 * Left out: signs, lettering, flags, lamps. Relief panels are plain angular patterns without figures.
 * Replaces OpenStreetMap way 64888440. Sources and licenses: one-north-lasalle.md. 34,051 triangles, 28 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along Madison and v south
 * along LaSalle St, both from the center, turned TURN from true east and south.
 */
export const ONE_NORTH_LASALLE_CENTRE = [-87.6320267, 41.8823196];
export const ONE_NORTH_LASALLE_BBOX = [-87.632238, 41.882058, -87.631832, 41.882564];   // west, south, east, north: the corner clock included

const M_LAT = 111070;
const TURN = 0.0137;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6322113, 41.8820773], [-87.6318343, 41.8820816], [-87.6318394, 41.8822383], [-87.6318447, 41.8824002], [-87.63185, 41.8825619], [-87.632219, 41.8825578], [-87.6322167, 41.8824153], [-87.6322154, 41.882333], [-87.6322142, 41.8822598], [-87.6322135, 41.882214]];
/* The outline in the turned frame, and the shaft's street fronts, which stand a little behind the base. */
const W = -15.65, E = 15.4, N = -26.68, S = 26.68, UW = W + 0.25, VS = S - 0.25;
/* The recess on LaSalle and the rear court: where the wings end. */
const RN = -10.85, RS = 11.51, CN = -8.75, CS = 9.24;
/* The tower's three steps: [west, east, north, south, corner cut]. */
const T1 = [-12, 7.4, -17.05, 18.55, 1.1], T2 = [-10.1, 5.6, -16.3, 17.6, 0.95], T3 = [-8.4, 3.8, -14.95, 14.75, 0.7];
const AXIS = 0.33;                                                 // the middle of the LaSalle front
/* Window middles by floor: floor 24 is the wings' top one. */
const FLOOR = (n) => 78.2 + (n - 24) * 3.25;
/* Roof levels: the base in the recess and court, the wings' street side, their higher inner part, and the tower's steps. */
const LOW = 18, WING = 80, ATTIC = 83.4;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function oneNorthLaSalleBuildingFootprints(origin = ONE_NORTH_LASALLE_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildOneNorthLaSalle({ THREE, origin = ONE_NORTH_LASALLE_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Eight courses of four blocks, each a slightly different tone, with thin joints and faint streaks of grime. */
  const blocks = (base, joint, vary, line = 2) => canvas(1024, 1024, (g, w) => {
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) {
      const x = i * 256 + (r % 2) * 128, y = r * 128, q = ((i + 4) % 4) * 7 + r * 31; g.fillStyle = tone([base[0] + (hash(q + 3) - 0.5) * 5, base[1], base[2] - (hash(q + 5) - 0.5) * 6], (hash(q) - 0.5) * vary); g.fillRect(x, y, 256, 128);
      g.fillStyle = joint; g.fillRect(x, y, 256, line); g.fillRect(x, y, line, 128);
    }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(84,68,50,0.035)"; g.fillRect(hash(i) * w, hash(i + 50) * w, 20 + hash(i + 9) * 90, 100 + hash(i + 7) * 260); }
  });
  /* Four windows side by side: a dark frame, two sashes, sky above and a drawn shade. */
  const sash = canvas(1024, 384, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = g.createLinearGradient(x, 0, x + 160, h); s.addColorStop(0, tone([128, 144, 154], hash(i) * 26)); s.addColorStop(0.55, tone([88, 100, 108], hash(i + 4) * 24)); s.addColorStop(1, tone([104, 115, 121], hash(i + 8) * 20)); g.fillStyle = s; g.fillRect(x, 0, 256, h);
      g.fillStyle = "rgba(206,200,184," + (0.35 + hash(i + 3) * 0.4) + ")"; g.fillRect(x, 0, 256, 60 + hash(i * 3 + 1) * 130);
      g.fillStyle = "#35363a"; for (const q of [0, 242]) g.fillRect(x + q, 0, 14, h); g.fillRect(x, 0, 256, 16); g.fillRect(x, h - 18, 256, 18); g.fillRect(x, h / 2 - 9, 256, 18);
    }
  });
  /* Four large panes with dim rooms behind, for the shops and the tall base windows. */
  const pane = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 4; i++) { const x = i * 256, s = g.createLinearGradient(x, 0, x + 120, h); s.addColorStop(0, "#7d8a92"); s.addColorStop(0.5, tone([100, 105, 105], hash(i) * 24)); s.addColorStop(1, "#827d70"); g.fillStyle = s; g.fillRect(x, 0, 256, h); g.fillStyle = "rgba(206,200,186,0.4)"; g.fillRect(x, 0, 256, 30 + hash(i + 2) * 110); g.fillStyle = "#1b1c1f"; for (const q of [0, 248]) g.fillRect(x + q, 0, 8, h); g.fillRect(x, 0, 256, 8); g.fillRect(x, h - 8, 256, 8); } });
  const band = (w, h, base, paint) => canvas(w, h, (g) => { g.fillStyle = base; g.fillRect(0, 0, w, h); paint(g, w, h); });
  /* A closed shape from a list of points. */
  const poly = (g, color, pts) => { g.fillStyle = color; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  /* The dark metal panels between the shaft's windows: a lozenge between two fans in low relief. */
  const spandrel = band(256, 256, "#686c67", (g) => {
    g.fillStyle = "#4a4d4d"; g.fillRect(0, 0, 256, 22); g.fillRect(0, 238, 256, 18); g.fillStyle = "#8e918a"; g.fillRect(0, 26, 256, 10); g.fillRect(0, 222, 256, 8);
    poly(g, "#9a9d94", [[128, 56], [172, 128], [128, 200], [84, 128]]); poly(g, "#5c605c", [[128, 88], [150, 128], [128, 168], [106, 128]]);
    for (const d of [-1, 1]) for (let i = 0; i < 4; i++) poly(g, i % 2 ? "#747871" : "#90938b", [[128 + d * 112, 128], [128 + d * (54 + i * 8), 58 + i * 38], [128 + d * (46 + i * 8), 88 + i * 38]]);
  });
  /* The carved border of the entrance: leaning triangles between two bead lines. One repeat is a square. */
  const chevron = band(256, 256, "#a8978a", (g) => { for (let i = 0; i < 2; i++) { const y = i * 128; poly(g, "#c9b9ab", [[44, y], [212, y + 64], [44, y + 128]]); poly(g, "#84756a", [[212, y + 64], [212, y + 128], [80, y + 124]]); poly(g, "#94857a", [[70, y + 34], [140, y + 64], [70, y + 94]]); } for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? "#7d6f64" : "#cbbcae"; g.fillRect(8, i * 16, 18, 16); g.fillRect(230, i * 16, 18, 16); } });
  /* A stone relief panel without figures: broken triangles and shafts at several depths. */
  const relief = band(256, 384, "#b5a497", (g) => {
    g.fillStyle = "#d0c0b3"; g.fillRect(0, 0, 256, 12); g.fillRect(0, 0, 12, 384); g.fillStyle = "#83756a"; g.fillRect(0, 372, 256, 12); g.fillRect(244, 0, 12, 384);
    for (const [c, p] of [["#8a7b70", [[30, 40], [120, 70], [60, 150]]], ["#cdbdaf", [[120, 30], [226, 46], [150, 130]]], ["#76695f", [[60, 170], [140, 120], [128, 230]]], ["#cbbbad", [[150, 140], [222, 190], [140, 250]]], ["#7d6f65", [[34, 230], [110, 250], [50, 340]]], ["#d2c3b6", [[110, 262], [190, 262], [128, 350]]], ["#83756a", [[196, 230], [226, 340], [160, 346]]]]) poly(g, c, p);
  });
  /* Bronze: the pierced star grille over the doors, the pilasters with a zigzag border, and a pair of glazed doors. */
  const star = band(256, 256, "#1d1a16", (g) => { const c = "#b08a52"; g.fillStyle = c; for (const q of [0, 246]) { g.fillRect(q, 0, 10, 256); g.fillRect(0, q, 256, 10); } for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 168 : 126, p = (l, o) => [128 + l * Math.cos(a) - o * Math.sin(a), 128 + l * Math.sin(a) + o * Math.cos(a)]; poly(g, c, [p(4, 0), p(r * 0.5, 25), p(r, 0), p(r * 0.5, -25)]); poly(g, "#7d5f34", [p(20, 0), p(r * 0.5, 8), p(r * 0.86, 0), p(r * 0.5, -8)]); } });
  const zigzag = band(128, 256, "#b28c55", (g) => { for (let i = 0; i < 8; i++) { const y = i * 32; for (const x of [10, 98]) poly(g, "#6d5230", [[x, y], [x + 20, y + 16], [x, y + 32]]); } g.fillStyle = "#cfab72"; g.fillRect(40, 0, 48, 256); g.fillStyle = "#96733f"; g.fillRect(56, 0, 16, 256); });
  const door = band(256, 384, "#a9844e", (g) => { for (const x of [0, 128]) { g.fillStyle = "#23262a"; g.fillRect(x + 22, 26, 84, 300); g.fillStyle = "rgba(150,166,174,0.25)"; g.fillRect(x + 22, 26, 30, 190); g.fillStyle = "#c29c62"; g.fillRect(x + 22, 196, 84, 16); } g.fillStyle = "#5e4627"; g.fillRect(125, 0, 6, 384); });
  /* Black and gray stone with pale flecks, for the ground floor. */
  const granite = canvas(512, 512, (g, w) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { g.fillStyle = tone([126, 130, 128], (hash(i * 5 + j * 11) - 0.5) * 18); g.fillRect(i * 256, j * 128, 256, 128); } for (let i = 0; i < 1500; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(40,46,46,0.35)" : "rgba(176,182,180,0.25)"; g.fillRect(hash(i + 7) * w, hash(i + 3000) * w, 3 + hash(i + 11) * 6, 3); } g.fillStyle = "rgba(34,38,38,0.6)"; for (let i = 0; i < 2; i++) g.fillRect(i * 256, 0, 3, w); for (let j = 0; j < 4; j++) g.fillRect(0, j * 128, w, 3); });
  /* A plain covering cut by a grid of thin lines, with faint stains: gravel, roof sheets, metal panels. */
  const grid = (base, line, nx, ny, vary, wide = 2) => canvas(512, 512, (g, w) => {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { g.fillStyle = tone(base, (hash(i * 13 + j * 7 + 1) - 0.5) * vary); g.fillRect(i * w / nx, j * w / ny, w / nx + 1, w / ny + 1); }
    for (let i = 0; i < 24; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(88,90,80,0.05)" : "rgba(255,255,250,0.07)"; g.fillRect(hash(i + 7) * w, hash(i + 21) * w, 30 + hash(i + 3) * 120, 30 + hash(i + 13) * 120); }
    g.fillStyle = line; for (let i = 0; i < nx; i++) g.fillRect(i * w / nx, 0, wide, w); for (let j = 0; j < ny; j++) g.fillRect(0, j * w / ny, w, wide);
  });
  /* A cooling tower's top: pale metal with one big fan behind six spokes. */
  const fan = band(256, 256, "#dfe3e4", (g) => { g.fillStyle = "#8f979b"; g.beginPath(); g.arc(128, 128, 96, 0, 7); g.fill(); g.fillStyle = "#3d4347"; g.beginPath(); g.arc(128, 128, 84, 0, 7); g.fill(); g.strokeStyle = "#d3d8d9"; g.lineWidth = 14; for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3 + 0.3; g.beginPath(); g.moveTo(128 - 84 * Math.cos(a), 128 - 84 * Math.sin(a)); g.lineTo(128 + 84 * Math.cos(a), 128 + 84 * Math.sin(a)); g.stroke(); } g.fillStyle = "#d3d8d9"; g.beginPath(); g.arc(128, 128, 20, 0, 7); g.fill(); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(blocks([190, 177, 160], "rgba(104,90,76,0.28)", 12), 0xffffff, 0.92), rib: mat(null, 0xc6b9a7, 0.92), trim: mat(null, 0xc9bcab, 0.9), sunk: mat(null, 0x877b6d, 0.94), base: mat(blocks([193, 175, 161], "rgba(108,90,78,0.3)", 16), 0xffffff, 0.9),
    side: mat(blocks([184, 173, 155], "rgba(104,92,76,0.3)", 16, 3), 0xffffff, 0.94),
    sash: mat(sash, 0xffffff, 0.5, 0.05), pane: mat(pane, 0xffffff, 0.5, 0.05), iron: mat(null, 0x2e2f33, 0.7, 0.1), spandrel: mat(spandrel, 0xffffff, 0.7, 0.1),
    granite: mat(granite, 0xffffff, 0.65), polished: mat(null, 0x55585a, 0.55), chevron: mat(chevron, 0xffffff, 0.92), relief: mat(relief, 0xffffff, 0.92),
    star: mat(star, 0xffffff, 0.6, 0.15), zigzag: mat(zigzag, 0xffffff, 0.6, 0.15), door: mat(door, 0xffffff, 0.55, 0.15), bronze: mat(null, 0xac8750, 0.6, 0.15), dial: mat(null, 0xe9e4d3, 0.7),
    coping: mat(null, 0xcfc5b6, 0.9), gravel: mat(grid([186, 184, 176], "rgba(120,118,108,0.3)", 3, 3, 10), 0xffffff, 0.95), tan: mat(grid([158, 154, 112], "rgba(110,106,78,0.3)", 2, 2, 12), 0xffffff, 0.96), white: mat(grid([228, 228, 222], "rgba(150,152,148,0.3)", 4, 2, 5), 0xffffff, 0.92), dark: mat(grid([124, 126, 116], "rgba(84,86,78,0.35)", 3, 3, 12), 0xffffff, 0.95),
    fan: mat(fan, 0xffffff, 0.8), unit: mat(grid([178, 194, 202], "rgba(110,126,134,0.6)", 4, 1, 6, 5), 0xffffff, 0.75, 0.1), metal: mat(null, 0x9b9e9b, 0.75, 0.1), house: mat(null, 0xd3cfc5, 0.92),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { stone: [4.8, 5.2], side: [4.8, 5.2], base: [5.4, 5.2], granite: [2.8, 2.65], gravel: [5, 5], tan: [5, 5], white: [8, 8], dark: [5, 5], unit: [3, 3] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat convex face, corners counterclockwise from outside; uv has a pair for each corner. */
  const face = (m, pts, uv) => {
    const n = [0, 0, 0], h = heap[m] ??= { pos: [], nor: [], uv: [] };
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(...n) || 1, k = n.map((v) => v / l);
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { h.pos.push(...pts[j]); h.nor.push(...k); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* A wall's own frame, from its left end a to its right end b as seen from outside. at(s, y, d): s metres from the left, y up, d out; pos(q): metres from the left for a map position q (u or v). */
  const seg = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
    return { L, at: (s, y, d = 0) => [a[0] + dx * s - dz * d, y, a[1] + dz * s + dx * d], pos: (q) => Math.abs(q - (Math.abs(dx) > 0.5 ? a[0] : a[1])) };
  };
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A flat rectangle on a wall, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv) => face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? span(m, s0, s1, y0, y1));
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom), k (back). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb", uv) => {
    const p = F.at;
    if (faces.includes("f")) rect(F, m, s0, s1, y0, y1, d1, uv);
    if (faces.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], span(m, d0, d1, y0, y1));
    if (faces.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], span(m, d0, d1, y0, y1));
    if (faces.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)], span(m, s0, s1, d0, d1));
    if (faces.includes("k")) face(m, [p(s1, y0, d0), p(s0, y0, d0), p(s0, y1, d0), p(s1, y1, d0)], span(m, s0, s1, y0, y1));
    if (faces.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)], span(m, s0, s1, d0, d1));
  };
  /* A level rectangle facing up, or down with down = true. */
  const flat = (m, u0, u1, v0, v1, y, down) => {
    const q = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]], [w, h] = TILE[m] ?? [1, 1]; if (down) q.reverse();
    face(m, q.map(([u, v]) => [u, y, v]), q.map(([u, v]) => [u / w, v / h]));
  };
  /* The four walls of a rectangle in plan, each from its left end to its right end seen from outside: north, west, south, east. */
  const sides = (u0, u1, v0, v1) => [seg([u1, v0], [u0, v0]), seg([u0, v0], [u0, v1]), seg([u0, v1], [u1, v1]), seg([u1, v1], [u1, v0])];
  /* A plain block: four walls and a top. */
  const block = (m, u0, u1, v0, v1, y0, y1, top = m) => { for (const F of sides(u0, u1, v0, v1)) rect(F, m, 0, F.L, y0, y1); flat(top, u0, u1, v0, v1, y1); };
  /* An upright drum with a flat top. */
  const drum = (m, u, v, r, y0, y1, n, top = m) => {
    const p = (i) => [u + r * Math.cos(i / n * 2 * Math.PI), v - r * Math.sin(i / n * 2 * Math.PI)], ring = Array.from({ length: n }, (_, i) => p(i));
    for (let i = 0; i < n; i++) { const F = seg(ring[i], ring[(i + 1) % n]); rect(F, m, 0, F.L, y0, y1); }
    face(top, ring.map(([a, b]) => [a, y1, b]));
  };
  /* The four sides of an opening from a to b and y0 to y1, dep metres deep. ends picks from l(eft), r(ight), s(ill), h(ead). */
  const jambs = (F, m, a, b, y0, y1, dep, ends = "lrsh", d = 0) => {
    const p = F.at, i = d - dep;
    if (ends.includes("l")) face(m, [p(a, y0, d), p(a, y0, i), p(a, y1, i), p(a, y1, d)]);
    if (ends.includes("r")) face(m, [p(b, y0, i), p(b, y0, d), p(b, y1, d), p(b, y1, i)]);
    if (ends.includes("s")) face(m, [p(a, y0, d), p(b, y0, d), p(b, y0, i), p(a, y0, i)]);
    if (ends.includes("h")) face(m, [p(a, y1, i), p(b, y1, i), p(b, y1, d), p(a, y1, d)]);
  };
  /* One of four windows painted side by side, picked by number. */
  const glass = (F, m, a, b, y0, y1, d, n) => { const i = Math.floor(hash(n) * 4) / 4; rect(F, m, a, b, y0, y1, d, [[i, 0], [i + 0.25, 0], [i + 0.25, 1], [i, 1]]); };
  /* A flat piece of wall d metres out, with openings [from, to, bottom, top, depth, true for a door without a sill] side by side in it. */
  const wall = (F, m, a, b, y0, y1, d, ops = [], side = "stone") => {
    let s = a;
    for (const [p, q, lo, hi, dep, door] of ops.filter((o) => o[0] >= a - 0.01 && o[1] <= b + 0.01).sort((x, y) => x[0] - y[0])) {
      if (p > s + 0.001) rect(F, m, s, p, y0, y1, d); if (lo > y0) rect(F, m, p, q, y0, lo, d); if (hi < y1) rect(F, m, p, q, hi, y1, d);
      jambs(F, side, p, q, lo, hi, dep, "lr" + (door ? "" : "s") + "h", d); s = q;
    }
    if (b > s + 0.001) rect(F, m, s, b, y0, y1, d);
  };


  /* ---------- the shaft's walls ---------- */
  const OPEN = 0.97;                                               // half a window's height
  let pick = 0;
  /*
   * A wall from y0 to y1 cut by window columns. slots are columns [middle, width] whose windows sit in tall recesses with dark metal panels between them; the
   * recesses run over each range in runs, and stop at the stone bands between. singles are columns of separate windows. floors lists the floors shown, from the top down.
   */
  const shaft = (F, m, y0, y1, slots, singles, floors, runs = [], holes = null) => {
    const DEEP = 0.45, rows = floors.map(FLOOR).filter((y) => y - OPEN > y0 + 0.05 && y + OPEN < y1 - 0.05).sort((a, b) => a - b), cols = [...slots.map((c) => [...c, 1]), ...singles.map((c) => [...c, 0])].sort((a, b) => a[0] - b[0]);
    let s = 0; for (const [c, w, slot] of cols) {
      const a = c - w / 2, b = c + w / 2; if (a > s + 0.001) rect(F, m, s, a, y0, y1); s = b;
      /* The openings in this column, each with its windows. */
      const list = slot ? runs.map((r) => rows.filter((y) => y > r[0] && y < r[1])).filter((r) => r.length) : rows.map((y) => [y]); let y = y0;
      for (const r of list) {
        const lo = r[0] - OPEN, hi = r[r.length - 1] + OPEN; if (lo > y) rect(F, m, a, b, y, lo); jambs(F, "sunk", a, b, lo, hi, slot ? DEEP : 0.26); y = hi;
        r.forEach((q, i) => { glass(F, "sash", a, b, q - OPEN, q + OPEN, slot ? -DEEP : -0.26, ++pick); if (i) box(F, "spandrel", a, b, r[i - 1] + OPEN, q - OPEN, -DEEP, -0.3, "ftb", [[0, 0], [1, 0], [1, 1], [0, 1]]); });
        if (!slot) box(F, "trim", a - 0.06, b + 0.06, lo - 0.14, lo - 0.01, 0, 0.07, "ftb");
      }
      if (slot && holes) { const [p, q, h] = [c - 0.28, c + 0.28, holes]; if (h > y) { rect(F, m, a, b, y, h); rect(F, m, a, p, h, h + 0.56); rect(F, m, q, b, h, h + 0.56); jambs(F, "sunk", p, q, h, h + 0.56, 0.35); rect(F, "iron", p, q, h, h + 0.56, -0.35); y = h + 0.56; } }
      rect(F, m, a, b, y, y1);
    }
    rect(F, m, s, F.L, y0, y1);
  };
  /* The piers between neighboring slots, as [from, to] pairs. */
  const piers = (slots) => slots.slice(1).map(([c, w], i) => [slots[i][0] + slots[i][1] / 2, c - w / 2]);
  /* A raised strip up the middle of each pier. */
  const strips = (F, slots, y0, y1, d = 0.09) => { for (const [a, b] of piers(slots)) box(F, "rib", a + (b - a) * 0.24, b - (b - a) * 0.24, y0, y1, 0, d, "flrtb"); };
  /* Window columns count wide, step apart, their middle at map position q. */
  const row = (F, q, step, count, w) => Array.from({ length: count }, (_, i) => [F.pos(q) + (i - (count - 1) / 2) * step, w]);
  const down = (a, b) => Array.from({ length: a - b + 1 }, (_, i) => a - i);

  /* ---------- the tower, in three steps with cut corners ---------- */
  const ring = ([a, b, c, d, k]) => [[a, d - k], [a + k, d], [b - k, d], [b, d - k], [b, c + k], [b - k, c], [a + k, c], [a, c + k]];   // counterclockwise from above, from the southwest
  /* A parapet t thick round a convex roof, and the roof itself. */
  const rim = (P, deck, top, m, t = 0.38) => {
    const cu = P.reduce((q, p) => q + p[0], 0) / P.length, cv = P.reduce((q, p) => q + p[1], 0) / P.length, ku = 1 - t / (Math.max(...P.map((p) => p[0])) - cu), kv = 1 - t / (Math.max(...P.map((p) => p[1])) - cv), I = P.map(([u, v]) => [cu + (u - cu) * ku, cv + (v - cv) * kv]);
    P.forEach((p, i) => { const q = P[(i + 1) % P.length], a = I[i], b = I[(i + 1) % P.length]; face("coping", [[p[0], top, p[1]], [q[0], top, q[1]], [b[0], top, b[1]], [a[0], top, a[1]]]); const F = seg(b, a); rect(F, "stone", 0, F.L, deck, top); });
    const [w, h] = TILE[m]; face(m, I.map(([u, v]) => [u, deck, v]), I.map(([u, v]) => [u / w, v / h]));
  };
  /* The pier tops, which stand up above a parapet like low battlements. */
  const teeth = (F, slots, y, up = 0.7) => { for (const [a, b] of piers(slots)) { box(F, "stone", a, b, y - 2.4, y + up, 0, 0.1, "flrb"); box(F, "coping", a, b, y + up - 0.02, y + up, -0.38, 0.1, "t"); box(F, "stone", a, b, y, y + up, -0.38, 0, "lrk"); } };
  /* One step: its west, south, east and north sides in turn, then the cut corners, with thin upright ribs on them. */
  const step = (T, y0, top, long, ends, short, floors, runs, holes) => {
    const [a, b, c, d, k] = T, mid = (a + b) / 2, P = ring(T);
    const sidesOf = [[seg([a, c + k], [a, d - k]), AXIS, 2.68, long, 1.58, ends], [seg([a + k, d], [b - k, d]), mid, 2.4, short, 1.45, []], [seg([b, d - k], [b, c + k]), AXIS, 2.68, long, 1.58, ends], [seg([b - k, c], [a + k, c]), mid, 2.4, short, 1.45, []]];
    for (const [F, q, gap, count, w, e] of sidesOf) { const s = row(F, q, gap, count, w); shaft(F, "stone", y0, top, s, e.map((v) => [F.pos(v), 1.25]), floors, runs, holes); strips(F, s, y0, top - 2.4); teeth(F, s, holes ? holes + 0.2 : top, holes ? 0.5 : 0.7); }
    for (const i of [0, 2, 4, 6]) { const F = seg(P[i], P[i + 1]); rect(F, "stone", 0, F.L, y0, top); for (const q of [0.25, 0.5, 0.75]) box(F, "rib", F.L * q - 0.08, F.L * q + 0.08, y0, top - 2.2, 0, 0.08, "flrt"); }
  };
  const ENDS = [AXIS - 14.35, AXIS + 14.35];
  step(T1, WING - 0.4, 120.6, 9, ENDS, 5, down(37, 25), [[80.2, 119]]); rim(ring(T1), 119.6, 120.6, "white");
  step(T2, 119.6, 146.3, 9, ENDS, 4, down(44, 38), [[121, 145]]); rim(ring(T2), 145.3, 146.3, "white");
  step(T3, 145.3, 161.3, 9, [], 4, down(48, 46), [[147, 158]], 158.65); rim(ring(T3), 160.3, 161.3, "white", 0.45);
  /* The tower's foot in the recess on LaSalle and in the rear court. */
  { const F = seg([T1[0], RN], [T1[0], RS]), nine = row(F, AXIS, 2.68, 9, 1.58).map(([c, w]) => [c, Math.min(w, 2 * Math.min(c, F.L - c) - 0.2)]); shaft(F, "stone", LOW, WING - 0.4, nine, [], down(24, 6), [[18, 76.5], [77, 79.5]]); strips(F, nine, LOW, 75.9);
    const G = seg([T1[1], CS], [T1[1], CN]), t = row(G, AXIS, 2.68, 7, 1.58); shaft(G, "stone", LOW, WING - 0.4, t, [], down(24, 6), [[18, 76.5], [77, 79.5]]); strips(G, t, LOW, 75.9); }

  /* ---------- the wings ---------- */
  /* Slots stop at bands under floors 24 and 21 on the street fronts. */
  const RUNS = [[18, 66.3], [67, 76], [77, 79.5]], ALL = down(24, 6), UP = 18.4;
  /* Two fine ribs on each pier of the three-story group near the top. */
  const flutes = (F, slots) => { for (const [a, b] of piers(slots)) for (const q of [0.3, 0.7]) { const c = a + (b - a) * q; box(F, "rib", c - 0.09, c + 0.09, 67.48, 75.92, 0, 0.09, "flrtb"); } };
  const street = (F, slots, singles) => { shaft(F, "stone", UP, WING, slots, singles, ALL, RUNS); flutes(F, slots); strips(F, slots, UP + 0.4, 65.9, 0.06); box(F, "trim", 0, F.L, 66.62, 66.8, 0, 0.07, "ftb"); };
  { const F = seg([UW, N], [UW, RN]); street(F, [-20.25, -18.21, -16.17].map((v) => [F.pos(v), 1.32]), [[F.pos(-23.34), 1.3], [F.pos(-13.04), 1.3]]); }
  { const F = seg([UW, RS], [UW, VS]); street(F, [16.83, 18.87, 20.91].map((v) => [F.pos(v), 1.32]), [[F.pos(13.7), 1.3], [F.pos(24), 1.3]]); }
  { const F = seg([UW, VS], [E, VS]); street(F, Array.from({ length: 10 }, (_, i) => [F.pos(-11.17 + 2.46 * i), 1.4]), [[F.pos(-13.75), 1.3], [F.pos(13.55), 1.3]]); }
  /* The wings' short sides toward the recess, one window wide. */
  for (const F of [seg([UW, RN], [T1[0], RN]), seg([T1[0], RS], [UW, RS])]) shaft(F, "stone", LOW, WING, [], [[F.L / 2, 1.2]], down(24, 6));
  /* North and east walls and the rear court: plain walls with separate windows. */
  const plain = (F, n, y0, floors = ALL) => { const g = F.L / n; shaft(F, "side", y0, ATTIC + 0.6, [], Array.from({ length: n }, (_, i) => [(i + 0.5) * g, 1.3]), floors); };
  { const F = seg([E, N], [-10.9, N]); plain(F, 10, UP); const G = seg([-10.9, N], [UW, N]); shaft(G, "side", UP, WING, [], [[G.L / 2, 1.3]], ALL); }
  plain(seg([E, CN], [E, N]), 6, UP); { const F = seg([E, 22.5], [E, CS]); plain(F, 5, UP); const G = seg([E, VS], [E, 22.5]); shaft(G, "side", UP, WING, [], [[G.L / 2, 1.3]], ALL); }
  plain(seg([T1[1], CN], [E, CN]), 3, LOW); plain(seg([E, CS], [T1[1], CS]), 3, LOW);

  /* ---------- the wings' roofs ---------- */
  const bar = (u0, u1, v0, v1, y0, y1, m = "stone") => block(m, u0, u1, v0, v1, y0, y1, "coping");
  /* The low strips along the streets, with parapets; the parapets rise over the end columns and step down at the corners. */
  flat("dark", UW, -10.9, N, RN, WING); flat("dark", UW, -11, RS, 22.5, WING); flat("gravel", UW, 5, 22.5, VS, WING); flat("tan", 5, E, 22.5, VS, WING); flat("tan", -14.6, -11.6, 12.4, 19.2, WING + 0.06);
  const PT = 81.1, t = 0.42;
  bar(UW, UW + t, N, RN, WING, PT); bar(UW + t, T1[0], RN - t, RN, WING, PT - 0.4); bar(UW + t, -10.9, N, N + t, WING, PT); bar(UW, UW + t, RS, VS, WING, PT); bar(UW + t, T1[0], RS, RS + t, WING, PT - 0.4); bar(UW + t, E, VS - t, VS, WING, PT); bar(E - t, E, 22.5, VS - t, WING, PT);
  for (const [a, b] of [[-24.7, -21.9], [-14.3, -11.75], [12.4, 15], [22.6, 25.4]]) { bar(UW - 0.08, UW + t + 0.06, a, b, WING + 0.2, 82.2); bar(UW - 0.05, UW + t + 0.03, a - 0.7, b + 0.7, WING + 0.3, 81.65); }
  for (const [a, b] of [[-14.4, -11.9], [11.7, 14.2]]) { bar(a, b, VS - t - 0.06, VS + 0.08, WING + 0.2, 82.2); bar(a - 0.7, b + 0.7, VS - t - 0.03, VS + 0.05, WING + 0.3, 81.65); }
  /* The higher inner roofs, behind plain walls. */
  const AT = ATTIC + 0.6; rect(seg([-10.9, N], [-10.9, T1[2]]), "side", 0, T1[2] - N, WING, AT); rect(seg([-11, 18], [-11, 22.5]), "side", 0, 4.5, WING, AT); rect(seg([-11, 22.5], [E, 22.5]), "side", 0, E + 11, WING, AT); rect(seg([-11, 18], [T1[0] - 0.01, 18]), "side", 0, 0.99, WING, AT);
  flat("gravel", -10.9, E, N, T1[2] + 1.2, ATTIC); flat("gravel", T1[1] - 0.5, E, T1[2] + 1.2, CN, ATTIC); flat("gravel", -11, E, 17.4, 22.5, ATTIC); flat("gravel", T1[1] - 0.5, E, CS, 17.4, ATTIC);
  /* Low parapets round them: a wall inside the outer face, and a coping. */
  const lip = (u0, u1, v0, v1) => { block("side", u0 + 0.02, u1 - 0.02, v0 + 0.02, v1 - 0.02, ATTIC, AT, "coping"); };
  lip(-10.9, E, N, N + t); lip(E - t, E, N + t, CN); lip(T1[1], E - t, CN - t, CN); lip(-10.9, -10.9 + t, N + t, T1[2]); lip(E - t, E, CS, 22.5); lip(T1[1], E - t, CS, CS + t); lip(-11, E - t, 22.5 - t, 22.5); lip(-11, -11 + t, T1[3], 22.5 - t);
  /* Rooms beside the tower. */
  const room = (u0, u1, v0, v1, y, m = "house", top = "white") => { for (const F of sides(u0, u1, v0, v1)) rect(F, m, 0, F.L, ATTIC, y - 0.1); flat(top, u0, u1, v0, v1, y - 0.12); for (const [a, b, c, d] of [[u0, u1, v0, v0 + 0.2], [u0, u1, v1 - 0.2, v1], [u0, u0 + 0.2, v0 + 0.2, v1 - 0.2], [u1 - 0.2, u1, v0 + 0.2, v1 - 0.2]]) block("coping", a, b, c, d, y - 0.1, y + 0.1); };
  room(-4.7, 9.3, -21.4, -17.1, 87.3, "side", "gravel"); room(3, 7.2, -24.6, -21.5, 87.9, "side"); room(9.6, 14, -14.9, -9.6, 85.5); room(-4.6, 8.8, 18.62, 21.9, 87, "side", "gravel"); room(8.9, 11.6, 13.4, 17.2, 85.2, "house", "dark");
  /* Cooling units: a box on feet with round fans, and small vents. */
  const unit = (u0, u1, v0, v1, y, h, fans = 1) => { block("metal", u0 + 0.1, u1 - 0.1, v0 + 0.1, v1 - 0.1, y, y + 0.25); block("house", u0, u1, v0, v1, y + 0.25, y + h, "metal"); const long = u1 - u0 > v1 - v0, r = Math.min(u1 - u0, v1 - v0) * 0.34; for (let i = 0; i < fans; i++) { const k = (i + 0.5) / fans; drum("iron", long ? u0 + (u1 - u0) * k : (u0 + u1) / 2, long ? (v0 + v1) / 2 : v0 + (v1 - v0) * k, r, y + h, y + h + 0.08, 12); } };
  unit(-9.4, -6.9, -24.6, -23, ATTIC, 1.3, 2); unit(-3.6, -1.6, -24.8, -23.4, ATTIC, 1.2); unit(10.2, 12.4, -21.6, -19.4, ATTIC, 1.5); unit(-2.8, 0.2, 19.5, 20.9, 86.88, 1.1, 2); unit(3.4, 5, 19.4, 20.9, 86.88, 1.2); unit(12.6, 14.2, 12.4, 15.6, ATTIC, 1.4, 2); unit(-9.8, -7.2, 19.4, 21, ATTIC, 1.1, 2);
  for (const [u, v, y] of [[13.4, -17.4, ATTIC], [-13.6, -20, WING], [-13.4, 15.6, WING + 0.06], [13.2, 19.6, ATTIC], [-1.4, 24.2, WING], [9.4, 24.4, WING], [-6.6, 24.4, WING], [1.8, -19.6, 87.18]]) drum("metal", u, v, 0.26, y, y + 0.7, 10);
  /* The top: three cooling towers in a row with blue-gray sides, a hatch with a fan, and a raised deck between. */
  const TOP = 160.3; for (const v of [-0.9, 4.7, 10.6]) { for (const F of sides(-5.2, 1.2, v - 2.2, v + 2.2)) rect(F, "unit", 0, F.L, TOP + 0.3, 165.5); flat("house", -5.2, -4.2, v - 2.2, v + 2.2, 165.5); flat("house", 0.2, 1.2, v - 2.2, v + 2.2, 165.5); face("fan", [[-4.2, 165.5, v + 2.2], [0.2, 165.5, v + 2.2], [0.2, 165.5, v - 2.2], [-4.2, 165.5, v - 2.2]], [[0, 0], [1, 0], [1, 1], [0, 1]]); block("metal", -5, 1, v - 2, v + 2, TOP, TOP + 0.3); }
  block("metal", -5.6, 0.8, -4.7, -3.6, TOP, 163.2); block("house", -4.6, 1.6, -12.6, -5.4, TOP, TOP + 0.35, "white"); block("metal", -1.5, 1.2, -12.3, -9.2, TOP + 0.35, TOP + 1, "house"); drum("iron", -0.15, -10.75, 0.95, TOP + 1, TOP + 1.08, 16); block("tan", 0.4, 1.5, -8.4, -6.3, TOP + 0.35, TOP + 0.75);
  /* The low roofs over the base, in the recess and in the court. */
  flat("dark", W + 0.4, T1[0], RN, RS, LOW); flat("dark", T1[1], E - 0.4, CN, CS, LOW); block("side", E - 0.4, E, CN, CS, LOW, LOW + 0.65, "coping"); unit(10, 12.6, -4, -1.6, LOW, 1.7, 1); unit(9.6, 11.4, 2.4, 5.6, LOW, 1.4, 2); drum("metal", 13.4, 0.6, 0.3, LOW, LOW + 1.2, 10);

  /* ---------- the five-story base ---------- */
  const PLINTH = 3.97, BELT = 14.6, CAP = 18.65;
  /* A shop or tall window: three lights, the outer two narrow. */
  const three = (F, a, b, y0, y1, d) => { const w = (b - a) * 0.2, i = Math.floor(hash(++pick) * 4) / 4; for (const [p, q, j] of [[a, a + w, 0], [a + w, b - w, 0], [b - w, b, 0]]) rect(F, "pane", p, q, y0, y1, d, [[i + j, 0], [i + 0.25, 0], [i + 0.25, 1], [i, 1]]); };
  /* An arched niche with a plain raised slab, standing for the carved figures. */
  const niche = (F, c) => { const w = 0.42, n = 8, y0 = 15.35, y1 = 17.75, arc = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * i / n; return [c + w * Math.cos(t), y1 + w * Math.sin(t)]; }), P = [[c - w, y0], [c + w, y0], ...arc]; face("trim", P.map(([s, y]) => F.at(s, y, 0.13))); P.forEach((p, i) => { const q = P[(i + 1) % P.length]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.01) face("sunk", [F.at(...p, 0), F.at(...q, 0), F.at(...q, 0.13), F.at(...p, 0.13)]); }); box(F, "relief", c - 0.25, c + 0.25, 15.5, 17.7, 0.13, 0.21, "flrt", [[0.2, 0], [0.7, 0], [0.7, 1], [0.2, 1]]); };
  /* One street side from s = a to b (l and r say which end turns a corner): gray stone shops, three-story bronze windows, and the fifth floor between two ledges. */
  const lower = (F, a, b, bays, win, niches, l = 0, r = 0) => {
    const ends = "ft" + (l ? "l" : "") + (r ? "r" : "");
    wall(F, "granite", a, b, 0, PLINTH, 0, bays.map(([p, q]) => [p, q, 0.45, 2.95, 0.4]), "polished"); wall(F, "base", a, b, PLINTH, BELT, 0, bays.map(([p, q]) => [p, q, 4.3, 13.6, 0.4]), "iron"); wall(F, "base", a, b, BELT, LOW, 0, win.map((c) => [c - 0.58, c + 0.58, 15.3, 17.3, 0.25]), "iron");
    box(F, "granite", a - l * 0.06, b + r * 0.06, 0, 0.3, 0, 0.06, ends); box(F, "trim", a - l * 0.09, b + r * 0.09, PLINTH - 0.1, PLINTH + 0.12, 0, 0.09, ends + "b");
    for (const c of win) glass(F, "sash", c - 0.58, c + 0.58, 15.3, 17.3, -0.25, ++pick); for (const c of niches) niche(F, c);
    for (const [p, q] of bays) {
      three(F, p, q, 0.45, 2.45, -0.4); rect(F, "iron", p, q, 2.45, 2.95, -0.4); box(F, "iron", p, q, 2.4, 2.5, -0.4, -0.25, "ftb");
      let y = 4.3; for (const [lo, hi] of [[4.6, 6.9], [8.2, 10.45], [11.45, 13.15], [13.6, 13.6]]) { box(F, "iron", p, q, y, lo, -0.4, -0.3, "ftb"); if (hi > lo) three(F, p, q, lo, hi, -0.4); y = hi; }
      for (const k of [0.2, 0.8]) { const c = p + (q - p) * k; box(F, "iron", c - 0.05, c + 0.05, 4.3, 13.6, -0.3, -0.22, "flr"); }
      /* The cut upper corners of the opening. */
      for (const [g, h] of [[p, p + 0.34], [q, q - 0.34]]) { const f = [F.at(g, 13.6, -0.06), F.at(g, 13.18, -0.06), F.at(h, 13.6, -0.06)]; face("base", g < h ? f : f.reverse()); const e = [F.at(g, 13.18, -0.4), F.at(h, 13.6, -0.4), F.at(h, 13.6, -0.06), F.at(g, 13.18, -0.06)]; face("sunk", g < h ? e : e.reverse()); }
    }
  };
  /* The ledges over the fourth and fifth floors, running past the southwest corner. */
  const ledges = (F, a, b, l, r) => { box(F, "trim", a - l * 0.12, b + r * 0.12, BELT - 0.1, BELT + 0.14, 0, 0.12, "ftblr"); box(F, "trim", a - l * 0.06, b + r * 0.06, BELT - 0.42, BELT - 0.24, 0, 0.06, "ftblr"); };
  const west = seg([W, N], [W, S]), south = seg([W, S], [E, S]), at = (o) => west.pos(AXIS) + o;
  const BAYS = [[8.5, 11.2], [12, 15], [16.5, 20.3], [22.3, 24.9]], WIN = [8.75, 11.1, 13.3, 16, 18.15, 20.4, 23.7], NICHE = [7.5, 14.6, 21.7, 25.6];
  lower(west, 0, at(-4.2), BAYS.map(([a, b]) => [at(-b), at(-a)]), WIN.map((c) => at(-c)), NICHE.map((c) => at(-c))); lower(west, at(4.2), west.L, BAYS.map(([a, b]) => [at(a), at(b)]), WIN.map((c) => at(c)), NICHE.map((c) => at(c)), 0, 1);
  lower(south, 0, south.L, [[2.05, 4.85], [7.2, 9.9], [11.75, 14.4], [16.7, 19.35], [21.2, 23.9], [26.2, 29]], [2.05, 4.5, 7, 9.25, 12.05, 14.1, 17, 19.05, 21.85, 24.1, 26.55, 29], [0.75, 5.75, 10.65, 15.55, 20.45, 25.35, 30.35], 1);
  ledges(west, 0, at(-7), 0, 0); ledges(west, at(7), west.L, 0, 1); ledges(south, 0, south.L, 1, 0);
  /* The base's top edge: a coping over the fronts, and a low parapet across the recess that steps up over the entrance. */
  for (const [u0, u1, v0, v1] of [[W - 0.08, W + 0.42, N + 0.03, RN], [W - 0.08, W + 0.42, RS, S + 0.08], [W + 0.42, E - 0.03, S - 0.42, S + 0.08]]) block("trim", u0, u1, v0, v1, 18.32, CAP, "coping");
  rect(west, "base", 0, west.L, LOW, 18.32); rect(south, "base", 0, south.L, LOW, 18.32); block("base", W, W + 0.4, RN, RS, 18.3, CAP, "coping"); rect(seg([W + 0.4, RS], [W + 0.4, RN]), "base", 0, RS - RN, LOW, 18.32);
  /* The other two sides, plain with separate windows. */
  for (const [F, n, a] of [[seg([E, S], [E, N]), 14, 3], [seg([E, N], [W, N]), 9, 1]]) { const g = F.L / n; wall(F, "side", 0, F.L, 0, 4, 0); for (const [i, y] of [5.2, 9.3, 13.4].entries()) { const cs = Array.from({ length: n }, (_, j) => (j + 0.5) * g); wall(F, "side", 0, F.L, i ? y - 0.6 : 4, i < 2 ? y + 3.5 : 18.42, 0, cs.map((c) => [c - 0.65, c + 0.65, y, y + 2, 0.22]), "sunk"); for (const c of cs) glass(F, "sash", c - 0.65, c + 0.65, y, y + 2, -0.22, ++pick); } for (let i = 0; i < a; i++) box(F, "iron", 3 + i * 6, 4.4 + i * 6, 0, 2.3, 0, 0.06, "flrt"); }

  /* ---------- the entrance ---------- */
  {
    const F = west, c = at(0), D = 1.25, B = (a, b) => [c + a, c + b];
    rect(F, "base", c - 4.2, c + 4.2, 13.95, BELT, 0); wall(F, "base", c - 4.2, c + 4.2, BELT, LOW, 0, [-2.4, 0, 2.4].map((q) => [c + q - 0.58, c + q + 0.58, 15.3, 17.3, 0.25]), "iron"); for (const q of [-2.4, 0, 2.4]) glass(F, "sash", c + q - 0.58, c + q + 0.58, 15.3, 17.3, -0.25, ++pick);
    /* The two broad pilasters: dark polished stone below, limestone above, with a relief panel and a stepped top. */
    for (const g of [-1, 1]) {
      const [a, b] = g < 0 ? B(-7, -4.2) : B(4.2, 7), p = c + g * 5.75; box(F, "polished", a, b, 0, PLINTH, 0, 0.16, "flrt"); box(F, "base", a, b, PLINTH, 19.25, 0, 0.14, "flrt"); box(F, "base", a, b, CAP, 19.25, -0.4, 0, "lrkt"); box(F, "coping", a - 0.04, b + 0.04, 19.25, 19.36, -0.44, 0.2);
      box(F, "trim", p - 1, p + 1, 15.25, 18.3, 0.14, 0.2, "flrtb"); box(F, "relief", p - 0.86, p + 0.86, 15.4, 18.15, 0.2, 0.32, "flrtb", g < 0 ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[1, 0], [0, 0], [0, 1], [1, 1]]); box(F, "trim", a - 0.04, b + 0.04, BELT - 0.1, BELT + 0.14, 0.14, 0.24, "flrtb");
    }
    /* The raised middle, blank where the building's name is cut, and four small panels between the windows. */
    box(F, "base", c - 4.2, c + 4.2, LOW, 19.55, 0, 0.07, "flrtb"); box(F, "base", c - 4.2, c + 4.2, CAP, 19.55, -0.4, 0, "lrkt"); box(F, "coping", c - 4.5, c + 4.5, 19.55, 19.66, -0.46, 0.26); box(F, "trim", c - 4.2, c + 4.2, BELT - 0.05, BELT + 0.12, 0, 0.12, "ftb");
    for (const q of [-3.55, -1.2, 1.2, 3.55]) box(F, "relief", c + q - 0.45, c + q + 0.45, 15.4, 17.1, 0, 0.08, "flrtb", [[0.1, 0.15], [0.9, 0.15], [0.9, 0.85], [0.1, 0.85]]);
    /* The splayed, carved border round the opening, on dark feet. */
    const o = 4.2, i = 3.1, y0 = 1.65, yo = 13.95, yi = 13.05, p = (s, y, d) => F.at(c + s, y, d), q = 0.55, r = (yi - y0) / 1.1;
    face("chevron", [p(-o, y0, 0.02), p(-i, y0, -q), p(-i, yi, -q), p(-o, yo, 0.02)], [[0, 0], [1, 0], [1, r], [0, r + 0.8]]); face("chevron", [p(i, y0, -q), p(o, y0, 0.02), p(o, yo, 0.02), p(i, yi, -q)], [[1, 0], [0, 0], [0, r + 0.8], [1, r]]); face("chevron", [p(-i, yi, -q), p(i, yi, -q), p(o, yo, 0.02), p(-o, yo, 0.02)], [[1, 0], [1, 6.2], [0, 7], [0, -0.8]]);
    for (const g of [-1, 1]) { const f = [p(g * o, 0, 0.05), p(g * i, 0, -q + 0.05), p(g * i, y0, -q + 0.05), p(g * o, y0, 0.05)]; face("polished", g < 0 ? f : f.reverse()); }
    jambs(F, "base", c - i, c + i, 0, yi, D - q, "lrh", -q);
    /* The tall window: eight lights wide, with black glass between the floors. */
    rect(F, "iron", c - i, c + i, 4.15, yi, -D); for (const [lo, hi] of [[5, 7.15], [8.25, 10.5], [11.5, 12.95]]) { const e = Array.from({ length: 4 }, (_, k) => k / 4); for (const h of [0, 1]) rect(F, "pane", c - i + h * i, c + h * i, lo, hi, -D + 0.06, [[e[h], 0], [e[h] + 1, 0], [e[h] + 1, 1], [e[h], 1]]); }
    for (let k = 0; k <= 8; k++) { const s = c - i + k * i / 4; box(F, "iron", Math.max(c - i, s - 0.05), Math.min(c + i, s + 0.05), 4.15, yi, -D, -D + 0.16, "flr"); }
    /* The bronze entry: a blank name band, three star grilles over three pairs of doors, and two pilasters. */
    box(F, "bronze", c - i, c + i, 3.55, 4.15, -D, -D + 0.34, "ftb"); rect(F, "iron", c - i + 0.1, c + i - 0.1, 3.68, 4.02, -D + 0.4); rect(F, "bronze", c - i, c + i, 0, 3.55, -D);
    for (const s of [-2.05, 0, 2.05]) { rect(F, "star", c + s - 0.74, c + s + 0.74, 2.45, 3.45, -D + 0.08, [[0, 0], [3, 0], [3, 2], [0, 2]]); box(F, "bronze", c + s - 0.76, c + s + 0.76, 2.18, 2.42, -D, -D + 0.2, "ftb"); rect(F, "door", c + s - 0.74, c + s + 0.74, 0.02, 2.16, -D + 0.08, [[0, 0], [1, 0], [1, 1], [0, 1]]); }
    for (const s of [-1.03, 1.03]) box(F, "zigzag", c + s - 0.27, c + s + 0.27, 0, 3.55, -D, -D + 0.28, "flr", [[0, 0], [1, 0], [1, 3], [0, 3]]);
  }

  /* ---------- the corner clock ---------- */
  {
    /* A dark bronze case on a bracket, set across the southwest corner, with a dial toward each street and small gables; the dials are blank but for two hands. */
    const a = W - 1.75, b = W + 0.55, c = S - 0.55, d = S + 1.75, mu = (a + b) / 2, mv = (c + d) / 2; block("iron", W - 0.75, W + 0.2, S - 0.2, S + 0.75, 7.3, 8.5); block("iron", a + 0.25, b - 0.25, c + 0.25, d - 0.25, 8.5, 9); flat("iron", a + 0.25, b - 0.25, c + 0.25, d - 0.25, 8.5, true); block("iron", a, b, c, d, 9, 11.7); flat("iron", a, b, c, d, 9, true);
    const e = 0.18, y = 11.76, h = 12.75, A = [[a - e, d + e], [b + e, d + e], [b + e, c - e], [a - e, c - e]]; A.forEach((p, i) => { const q = A[(i + 1) % 4]; face("iron", [[p[0], y, p[1]], [q[0], y, q[1]], [mu, h, mv]]); }); flat("iron", a - e, b + e, c - e, d + e, y, true);
    const [, Fw, Fs] = sides(a, b, c, d); for (const F of [Fw, Fs]) { const s = F.L / 2, disc = (m, r, z) => face(m, Array.from({ length: 24 }, (_, i) => F.at(s + r * Math.cos(i * Math.PI / 12), 10.35 + r * Math.sin(i * Math.PI / 12), z))); disc("bronze", 1, 0.06); disc("dial", 0.88, 0.12); box(F, "iron", s - 0.03, s + 0.03, 10.35, 11, 0.12, 0.18, "flrt"); box(F, "iron", s, s + 0.42, 10.32, 10.38, 0.12, 0.18, "frtb"); }
  }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "One North LaSalle, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = ONE_NORTH_LASALLE_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
