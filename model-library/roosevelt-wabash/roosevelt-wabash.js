/*
 * Roosevelt University's Wabash Building, 425 S Wabash Ave, the Loop, Chicago. A 32-story "vertical campus" next to the
 * Auditorium Building: student services at the bottom, classrooms and laboratories in the middle, 17 floors of dorm rooms on
 * top. Designed by VOA Associates (design principal Christopher Groesbeck), completed March 2012, 469 ft (143 m) tall. Its west
 * and east faces fold in and out as they rise, after Brancusi's "Endless Column".
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap ways 143274999 (the building) and 1269033086 (the entrance canopy on Wabash). It does not replace
 * way 124873917 (the Auditorium Building), way 1269032994 (the Auditorium Theatre) or way 124873922 (the Fine Arts Building).
 *
 * Where the numbers come from (full list in roosevelt-wabash.md):
 *   - Measured from the architect's east-west section (0.169 m a pixel; its height agrees with the published 469 ft): every
 *     floor line, where each fold is and how far it leans, the parapet's slope, the roof deck, the east overhang.
 *   - Measured from the architect's 10th floor plan: the glass slab's depth (14.05 m), the core's length and depth.
 *   - Measured, 2022 LiDAR: the podium roofs (24.4 and 29.3 m), the lower core roof (80 m). It scatters on the glass tower.
 *   - Measured, OpenStreetMap: the lot, the annex front's width (6 m), the canopy's outline.
 *   - Measured, Cook County's 2025 aerial (+-0.5 m): the green roofs, pavers, cooling towers, window-washing davits.
 *   - Counted in open photos: 11 panes across the east and west faces, about 40 across the south, 11 columns of windows in 16
 *     rows on the north, the grille panels.
 *   - Scaled from a photo: the upper core's top (133.8 m).
 *   - Assumed: which panes are green, the 1924 annex front's layout (its materials are documented), the alley side below 45.6 m,
 *     the doors, sizes of small roof units.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level (181.07 m NAVD88).
 * It needs a DOM with <canvas>: the textures are painted in code. The university's roof signs are left out on purpose.
 * 11,922 triangles, 30 materials.
 */
export const ROOSEVELT_WABASH_CENTRE = [-87.625552, 41.876377];
export const ROOSEVELT_WABASH_BBOX = [-87.625900, 41.876231, -87.625200, 41.876524];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.876377 * Math.PI / 180);
/* The outlines replaced, metres from the center, x then z. */
const OUTLINES = [
  [[-24.47, 16.05], [-24.6, 10.33], [-24.75, 4.82], [-24.78, -0.47], [-24.95, -8.71], [-26.44, -8.75], [-26.54, -13.21], [-26.57, -14.71],
    [25.27, -15.58], [25.58, -3.58], [25.77, 10.34], [25.81, 14.94], [-14.5, 15.83], [-24.47, 16.05]],
  [[-24.78, -0.47], [-27.96, -0.41], [-27.78, 10.39], [-24.6, 10.33], [-24.75, 4.82], [-24.78, -0.47]],
];

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function rooseveltWabashBuildingFootprints(origin = ROOSEVELT_WABASH_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return OUTLINES.map((ring) => ring.flatMap(([x, z]) => [(ROOSEVELT_WABASH_CENTRE[0] + x / M_LON - origin[0]) * k, (origin[1] - (ROOSEVELT_WABASH_CENTRE[1] - z / M_LAT)) * M_LAT]));
}

/*
 * The building's own frame: u runs east along its walls, v south, h up. It's turned a little under one degree from the
 * compass, like the lot.
 */
const TURN = Math.atan2(-0.87, 51.84), CX = -0.4, CZ = 0.2;
/* Floor lines, from the section. The last three rows are the glass parapet round the roof. */
const FLOORS = [0, 5.35, 9.3, 14.2, 19.1, 24.45, 29.1, 35.7, 40.7, 45.6, 50.5, 55.6, 60.5, 65.4, 70.3, 75.3, 80.2, 83.6, 86.8, 90.1, 93.4,
  96.7, 100, 103.3, 106.6, 109.9, 113.3, 116.6, 119.9, 123.2, 126.5, 129.8, 134, 137.1, 140.2, 143.3];
/* The folds: [height, u] up the west face and the east face. The two sides fold at different floors. */
const WEST = [[0, -24.3], [6.8, -24.3], [19.1, -25.75], [44.3, -23.4], [67.8, -25.6], [90.1, -23.4], [113.3, -25.6], [143.4, -22.72]];
const EAST = [[0, 25.75], [45.6, 25.75], [45.6, 26.35], [70.3, 28.7], [93.4, 26.6], [116.6, 28.7], [143.4, 26.1]];
const along = (line, h) => {                      // the face's u at height h; at a step, the upper value
  for (let i = line.length - 1; i > 0; i--) if (h >= line[i - 1][0] && line[i][0] > line[i - 1][0]) return line[i - 1][1] + (line[i][1] - line[i - 1][1]) * (h - line[i - 1][0]) / (line[i][0] - line[i - 1][0]);
  return line[0][1];
};
const uW = (h) => along(WEST, h), uE = (h) => along(EAST, h);
const topAt = (u) => 140.5 + (u + 23) / 49.15 * 2.6;       // the parapet climbs 2.6 m from Wabash to the alley
const TN = -3.35, TS = 10.7, PANE = 1.28, ROWS_V = 11;     // the glass slab, north and south; the pane's width
const DECK = 139;
const CORE = { w: -19.9, e: 23.5, low: -13.15, mid: -9.2, slot: -5.6, h0: 24.4, h1: 80, h2: 133.4 };
const LOT = { w: -23.7, e: 25.9, n: -15.3, s: 15.0 };
const ANNEX = { w: -25.9, n: -15.3, s: -9.4, h: 25.2 };

export function buildRooseveltWabash({ THREE, origin = ROOSEVELT_WABASH_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* One pane: a floor-high unit, a low spandrel under a tall window, with thin dark joints. The material gives the color. */
  const paneTex = canvas(128, 256, (g, w, h) => {
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#e4eaee"; g.fillRect(0, h * 0.74, w, h * 0.26);
    g.fillStyle = "#8d98a2"; g.fillRect(0, 0, 5, h); g.fillRect(0, h - 7, w, 7); g.fillRect(0, h * 0.74 - 3, w, 5);
  });
  /* One bay of one floor of the core's precast grille: 10 x 9 small square holes inside a solid edge. */
  const grilleTex = canvas(512, 512, (g, w, h) => {
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#8c8c90"; g.fillRect(0, 0, 5, h); g.fillRect(0, h - 5, w, 5);
    for (let i = 0; i < 11; i++) for (let j = 0; j < 9; j++) {
      const x = 30 + i * 42, y = 34 + j * 51;
      g.fillStyle = "#3a3a40"; g.fillRect(x, y, 26, 31); g.fillStyle = "#77777d"; g.fillRect(x, y + 25, 26, 6);
    }
  });
  /* Plain precast panels, 3.95 x 3.3 m, each a slightly different shade. */
  const panelTex = canvas(512, 512, (g, w, h) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const s = 238 + Math.round(hash(i * 7 + j * 31) * 17); g.fillStyle = "rgb(" + s + "," + s + "," + s + ")"; g.fillRect(i * w / 4, j * h / 4, w / 4, h / 4);
      g.fillStyle = "#9b9b9f"; g.fillRect(i * w / 4, j * h / 4, 3, h / 4); g.fillRect(i * w / 4, j * h / 4, w / 4, 3);
    }
  });
  /* Sedum: soft patches of green and straw. */
  const sedumTex = canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#e8ead8"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      const t = hash(i + 0.3); g.fillStyle = t < 0.4 ? "#c3cfa4" : t < 0.7 ? "#fff8dc" : t < 0.88 ? "#d5d6b4" : "#aebd92";
      const r = 3 + 6 * hash(i + 91), x = hash(i + 17) * w, y = hash(i + 53) * h;
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.beginPath(); g.arc(x + dx, y + dy, r, 0, 7); g.fill(); }
    }
  });
  const paverTex = canvas(256, 256, (g, w, h) => {
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const s = 236 + Math.round(hash(i * 13 + j * 5) * 19); g.fillStyle = "rgb(" + s + "," + s + "," + (s - 3) + ")"; g.fillRect(i * 32, j * 32, 31, 31); g.fillStyle = "#c4c4c0"; g.fillRect(i * 32 + 31, j * 32, 1, 32); g.fillRect(i * 32, j * 32 + 31, 32, 1); }
  });
  /* key: [color, roughness, metalness, texture, the metres one repeat covers] */
  const LOOKS = {
    teal: ["#86c0cb", 0.55, 0.1, paneTex], teal2: ["#98cdd4", 0.55, 0.1, paneTex],
    blue: ["#5d82a6", 0.55, 0.1, paneTex], blue2: ["#6b90b0", 0.55, 0.1, paneTex], blue3: ["#54789a", 0.55, 0.1, paneTex],
    slot: ["#9fbcd0", 0.55, 0.1, paneTex],
    grille: ["#807f89", 0.9, 0, grilleTex], precast: ["#71707a", 0.9, 0, panelTex, [15.8, 13.2]], north: ["#5f5e67", 0.92, 0, panelTex, [15.8, 13.2]],
    window: ["#c4d8e1", 0.55, 0.1], reveal: ["#3c3b42", 0.9, 0], frame: ["#c9ced2", 0.6, 0.15],
    coping: ["#dcdedd", 0.8, 0.05], deck: ["#8b8f92", 0.9, 0], paver: ["#e3e2dc", 0.95, 0, paverTex, [4.8, 4.8]],
    sedum: ["#7f8b4b", 1, 0, sedumTex, [6, 6]], sedum2: ["#5d6f3a", 1, 0, sedumTex, [6, 6]], inner: ["#b9c0c4", 0.85, 0.05],
    unit: ["#e2e5e4", 0.7, 0.1], fan: ["#4d5358", 0.8, 0.1], steel: ["#777b80", 0.65, 0.2],
    canopy: ["#a9c4bf", 0.6, 0.05], portal: ["#a7aab2", 0.75, 0.05], doors: ["#465660", 0.6, 0.1], bronze: ["#8f8b82", 0.6, 0.2],
    terra: ["#d9cfb8", 0.85, 0], terra2: ["#c6b99d", 0.85, 0], marble: ["#3f5a4a", 0.6, 0.05], copper: ["#6f9a84", 0.75, 0.1], dark: ["#4c5c66", 0.55, 0.1],
  };
  const bins = {};
  const c = Math.cos(TURN), s = Math.sin(TURN), K = 111320 * Math.cos(origin[1] * Math.PI / 180);
  const X0 = (ROOSEVELT_WABASH_CENTRE[0] - origin[0]) * K + CX, Z0 = (origin[1] - ROOSEVELT_WABASH_CENTRE[1]) * M_LAT + CZ;
  const place = ([u, h, v]) => [X0 + u * c - v * s, h, Z0 + u * s + v * c];

  /*
   * A flat, convex face from corners [u, h, v]. "out" is a rough outward direction in the same frame; it settles which way
   * the face looks. Texture coordinates are given, or worked out from the metres.
   */
  const face = (key, pts, out, uvs) => {
    if (pts.length < 3) return;
    const b = (bins[key] ||= { p: [], n: [], t: [] });
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], d = pts[(i + 1) % pts.length]; nx += (a[1] - d[1]) * (a[2] + d[2]); ny += (a[2] - d[2]) * (a[0] + d[0]); nz += (a[0] - d[0]) * (a[1] + d[1]); }
    const len = Math.hypot(nx, ny, nz); if (len < 1e-6) return;
    const flip = nx * out[0] + ny * out[1] + nz * out[2] < 0 ? -1 : 1; nx *= flip / len; ny *= flip / len; nz *= flip / len;
    const T = LOOKS[key][4] || [1, 1];
    const uv = uvs || pts.map(([u, h, v]) => (Math.abs(ny) > 0.7 ? [u / T[0], v / T[1]] : [(Math.abs(nx) > Math.abs(nz) ? v : u) / T[0], h / T[1]]));
    const n = [nx * c - nz * s, ny, nx * s + nz * c];
    for (let i = 1; i < pts.length - 1; i++) for (const k of flip > 0 ? [0, i, i + 1] : [0, i + 1, i]) { b.p.push(...place(pts[k])); b.n.push(...n); b.t.push(...uv[k]); }
  };
  /* An upright box. skip lists the sides left out: w e n s t(op) b(ottom); the bottom is left out unless asked for. */
  const box = (key, u0, u1, h0, h1, v0, v1, skip = "b", topKey = key) => {
    if (!skip.includes("w")) face(key, [[u0, h0, v0], [u0, h0, v1], [u0, h1, v1], [u0, h1, v0]], [-1, 0, 0]);
    if (!skip.includes("e")) face(key, [[u1, h0, v0], [u1, h0, v1], [u1, h1, v1], [u1, h1, v0]], [1, 0, 0]);
    if (!skip.includes("n")) face(key, [[u0, h0, v0], [u1, h0, v0], [u1, h1, v0], [u0, h1, v0]], [0, 0, -1]);
    if (!skip.includes("s")) face(key, [[u0, h0, v1], [u1, h0, v1], [u1, h1, v1], [u0, h1, v1]], [0, 0, 1]);
    if (!skip.includes("t")) face(topKey, [[u0, h1, v0], [u1, h1, v0], [u1, h1, v1], [u0, h1, v1]], [0, 1, 0]);
    if (!skip.includes("b")) face(key, [[u0, h0, v0], [u1, h0, v0], [u1, h0, v1], [u0, h0, v1]], [0, -1, 0]);
  };
  /* A square bar from p to q, w thick. */
  const bar = (key, p, q, w) => {
    const d = new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize();
    const a = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize(), b = new THREE.Vector3().crossVectors(d, a);
    const at = (o, i, j) => [o[0] + (a.x * i + b.x * j) * w / 2, o[1] + (a.y * i + b.y * j) * w / 2, o[2] + (a.z * i + b.z * j) * w / 2];
    const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    ring.forEach(([i, j], k) => { const [i2, j2] = ring[(k + 1) % 4], m = [(i + i2) / 2, (j + j2) / 2]; face(key, [at(p, i, j), at(p, i2, j2), at(q, i2, j2), at(q, i, j)], [a.x * m[0] + b.x * m[1], a.y * m[0] + b.y * m[1], a.z * m[0] + b.z * m[1]]); });
    for (const [o, g] of [[p, -1], [q, 1]]) face(key, ring.map(([i, j]) => at(o, i, j)), [d.x * g, d.y * g, d.z * g]);
  };
  const disc = (key, u, h, v, r, n = 20) => face(key, Array.from({ length: n }, (_, i) => [u + r * Math.cos(i * 2 * Math.PI / n), h, v + r * Math.sin(i * 2 * Math.PI / n)]), [0, 1, 0]);

  /* ---------- the glass ---------- */
  /*
   * Which panes are green: about one in five at the top, half by the 6th floor and most of them at the base, since the
   * architects run the mix from light at the bottom to dark at the top. High up, greens rarely sit side by side, and some
   * run on for a second floor, as in the photos. A hash of the pane's place picks them, so every build is the same.
   */
  const greenShare = (h) => (h > 75 ? 0.21 + (143 - h) / 68 * 0.13 : h > 24 ? 0.34 + (75 - h) / 51 * 0.26 : 0.74);
  const raw = (f, i, j) => hash(f * 911 + i * 57.31 + j * 13.77);
  const pick = (f, i, j) => raw(f, i, j) < greenShare(FLOORS[j]) && (FLOORS[j] < 60 || raw(f, i, j) < raw(f, i - 1, j));
  const paneKey = (f, i, j) => {
    const green = pick(f, i, j) || (j > 0 && pick(f, i, j + 1) && raw(f + 5, i, j) < 0.16), t = raw(f + 9, i, j);
    return green ? (t < 0.6 ? "teal" : "teal2") : t < 0.45 ? "blue" : t < 0.8 ? "blue2" : "blue3";
  };
  /* The rows, cut again wherever a face folds between two floors: [bottom, top, floor index] */
  const rows = (folds) => {
    const cuts = [...FLOORS, ...folds.map((f) => f[0]).filter((h) => h < 143 && !FLOORS.includes(h))].sort((a, b) => a - b), out = [];
    for (let k = 0; k + 1 < cuts.length; k++) { let j = 0; while (j + 1 < FLOORS.length - 1 && FLOORS[j + 1] <= cuts[k] + 1e-6) j++; out.push([cuts[k], cuts[k + 1], j]); }
    return out;
  };
  const rowT = (h, j) => (h - FLOORS[j]) / (FLOORS[j + 1] - FLOORS[j]);
  /* The folded ends: 11 panes from north to south, leaning with the face. */
  const folded = (f, line, from, sign) => {
    const dv = (TS - TN) / ROWS_V, uAt = (h, upper) => (upper ? along(line, h) : along(line, h - 1e-7)), top = topAt(sign < 0 ? -23 : 26.15);
    for (const [h0, h1a, j] of rows(line)) {
      const h1 = Math.min(h1a, top); if (h0 < from - 1e-6 || h1 - h0 < 0.02) continue;
      for (let i = 0; i < ROWS_V; i++) {
        const v0 = TN + i * dv, v1 = v0 + dv, a = uAt(h0, true), b = uAt(h1, false), t0 = rowT(h0, j), t1 = rowT(h1, j);
        face(paneKey(f, i, j), [[a, h0, v0], [a, h0, v1], [b, h1, v1], [b, h1, v0]], [sign, 0, 0], [[0, t0], [1, t0], [1, t1], [0, t1]]);
      }
    }
  };
  folded(1, WEST, 0, -1);
  folded(2, EAST, 45.6, 1);
  /* Keeps the part of polygon [[u, h], ...] where test(u, h) >= 0 (test is linear). */
  const clip = (poly, test) => poly.flatMap((p, i) => {
    const q = poly[(i + 1) % poly.length], a = test(p[0], p[1]), b = test(q[0], q[1]), out = a >= 0 ? [p] : [];
    if ((a >= 0) !== (b >= 0)) out.push([p[0] + (q[0] - p[0]) * a / (a - b), p[1] + (q[1] - p[1]) * a / (a - b)]);
    return out;
  });
  /*
   * The flat south and north faces: a regular grid of panes, cut off along the folded edges and the sloping top. shown(u, h)
   * says where a pane is hidden behind something else; limit(h) gives the most easterly u drawn in that row.
   */
  const flat = (f, v, sign, shown, limit) => {
    for (const [h0, h1, j] of rows([...WEST, ...EAST])) {
      const w0 = uW(h0), w1 = along(WEST, h1 - 1e-7), e0 = uE(h0), e1 = along(EAST, h1 - 1e-7), max = limit(h0);
      for (let i = -22; i < 24; i++) {
        const u0 = i * PANE, u1 = u0 + PANE; if (!shown((u0 + u1) / 2, h0)) continue;
        let p = [[u0, h0], [u1, h0], [u1, h1], [u0, h1]];
        p = clip(p, (u, h) => u - (w0 + (w1 - w0) * (h - h0) / (h1 - h0)));
        p = clip(p, (u, h) => (e0 + (e1 - e0) * (h - h0) / (h1 - h0)) - u);
        p = clip(p, (u, h) => topAt(u) - h); if (max < 90) p = clip(p, (u) => max - u);
        if (p.length > 2) face(paneKey(f, i, j), p.map(([u, h]) => [u, h, v]), [0, 0, sign], p.map(([u, h]) => [(u - u0) / PANE, rowT(h, j)]));
      }
    }
  };
  const lowLimit = (h) => (h < 24.4 ? LOT.w : 99);          // below the podium's roof only the slab's front edge shows
  flat(3, TS, 1, (u, h) => h < 29 || u < 99, (h) => (h < 24.4 ? LOT.w : h < 29 ? -15 : 99));
  flat(4, TN, -1, (u, h) => h < 24.4 || h > 128 || u < CORE.w + 1.4 || u > CORE.e - 1.4, lowLimit);
  /* The overhang where the east face starts folding, above the alley wall */
  face("frame", [[25.75, 45.6, TN], [26.35, 45.6, TN], [26.35, 45.6, TS], [25.75, 45.6, TS]], [0, -1, 0]);
  box("precast", 24, 25.75, 24.4, 45.6, TN, TS, "wnstb");
  /* A slim light trim down the four folded corners */
  for (const [line, from, sign] of [[WEST, 0, -1], [EAST, 45.6, 1]]) for (let i = 0; i + 1 < line.length; i++) {
    if (line[i][0] < from || line[i + 1][0] <= line[i][0]) continue;
    const h1 = Math.min(line[i + 1][0], topAt(sign < 0 ? -23 : 26.15)), u1 = along(line, h1 - 1e-7);
    for (const v of [TN - 0.02, TS + 0.02]) bar("frame", [line[i][1] + sign * 0.02, line[i][0], v], [u1 + sign * 0.02, h1, v], 0.16);
  }

  /* ---------- the tower's roof ---------- */
  {
    const w = uW(DECK), e = uE(DECK), k = 0.45, hw = topAt(-23), he = topAt(26.15), wt = uW(hw), et = uE(he), v0 = TN + k, v1 = TS - k;
    face("deck", [[w + k, DECK, v0], [e - k, DECK, v0], [e - k, DECK, v1], [w + k, DECK, v1]], [0, 1, 0]);
    /* the parapet's inner faces, then its coping, a little proud of the glass */
    face("inner", [[wt + k, DECK, v0], [wt + k, DECK, v1], [wt + k, hw, v1], [wt + k, hw, v0]], [1, 0, 0]);
    face("inner", [[et - k, DECK, v0], [et - k, DECK, v1], [et - k, he, v1], [et - k, he, v0]], [-1, 0, 0]);
    face("inner", [[wt + k, DECK, v0], [et - k, DECK, v0], [et - k, he, v0], [wt + k, hw, v0]], [0, 0, 1]);
    face("inner", [[wt + k, DECK, v1], [et - k, DECK, v1], [et - k, he, v1], [wt + k, hw, v1]], [0, 0, -1]);
    const rim = (d) => [[wt - d, hw, TN - d], [et + d, he, TN - d], [et + d, he, TS + d], [wt - d, hw, TS + d]], O = rim(0.08), I = rim(-k), up = (p, d) => [p[0], p[1] + d, p[2]];
    [[0, 1, [0, 0, -1]], [1, 2, [1, 0, 0]], [2, 3, [0, 0, 1]], [3, 0, [-1, 0, 0]]].forEach(([a, b, o]) => {
      face("coping", [up(O[a], 0.12), up(O[b], 0.12), up(I[b], 0.12), up(I[a], 0.12)], [0, 1, 0]);
      face("coping", [up(O[a], -0.12), up(O[b], -0.12), up(O[b], 0.12), up(O[a], 0.12)], o);
      face("coping", [up(I[a], 0), up(I[b], 0), up(I[b], 0.12), up(I[a], 0.12)], o.map((x) => -x));
    });
    /*
     * The deck, read off the 2025 aerial: a planted west half with a pale paved path round it, a cross wall, then the cooling
     * towers in a paved yard. Crop pixels to metres: 20 a metre.
     */
    const U = (px) => -23 + (px - 265) / 20, V = (py) => TN + (py - 365) / 19.6;
    const pad = (key, x0, y0, x1, y1, hh) => box(key, U(x0), U(x1), DECK, DECK + hh, V(y0), V(y1));
    pad("sedum", 277, 380, 852, 618, 0.14);
    pad("paver", 294, 400, 510, 452, 0.24); pad("paver", 294, 452, 430, 556, 0.24); pad("paver", 294, 556, 852, 616, 0.24);
    pad("paver", 595, 432, 846, 472, 0.24); pad("paver", 780, 472, 846, 556, 0.24);
    pad("coping", 858, 377, 874, 532, 2.0);                 // the cross wall
    pad("sedum", 882, 378, 1150, 400, 0.2); pad("fan", 896, 402, 1166, 550, 0.08); pad("paver", 846, 556, 1238, 616, 0.16); pad("paver", 1172, 378, 1238, 556, 0.16);
    pad("unit", 992, 420, 1160, 532, 3.3);                  // three cooling-tower cells, each with its fan
    for (const x of [1021, 1074, 1127]) { disc("steel", U(x), DECK + 3.36, V(473), 1.15); disc("fan", U(x), DECK + 3.42, V(473), 0.98); disc("unit", U(x), DECK + 3.48, V(473), 0.3, 10); }
    for (const x of [1048, 1101]) pad("steel", x - 1, 422, x + 1, 530, 3.4);
    pad("fan", 905, 440, 976, 522, 2.0);                    // the darker four-fan unit
    for (const x of [924, 957]) for (const y of [461, 501]) { disc("unit", U(x), DECK + 2.06, V(y), 0.72, 16); disc("steel", U(x), DECK + 2.12, V(y), 0.56, 16); }
    pad("unit", 615, 377, 665, 415, 1.5); pad("fan", 640, 386, 657, 403, 1.58); pad("unit", 705, 384, 727, 412, 1.1); pad("unit", 735, 384, 762, 408, 1.0);
    pad("steel", 390, 488, 418, 522, 0.9); disc("unit", U(650), DECK + 0.9, V(526), 0.75, 16); pad("steel", 640, 516, 660, 536, 0.84); pad("unit", 876, 403, 893, 430, 1.6);
    /* solar panels: a row of four pale-blue ones and two dark ones, tilted to the south */
    for (const [x, key] of [[467, "window"], [480, "window"], [493, "window"], [506, "window"], [543, "dark"], [555, "dark"]]) { const a = U(x), b = a + 0.5, n = V(487), m = V(543); face(key, [[a, DECK + 1, n], [b, DECK + 1, n], [b, DECK + 0.45, m], [a, DECK + 0.45, m]], [0, 1, 0.2]); box("steel", a + 0.1, b - 0.1, DECK + 0.1, DECK + 0.42, n + 0.4, m - 0.4); }
    /* the window-washing davits: five along the south parapet, reaching over it, and two on each short side */
    const davit = (u, v, du, dv, up2) => { bar("steel", [u, DECK, v], [u, DECK + up2, v], 0.22); bar("steel", [u - du * 0.25, DECK + up2 - 0.35, v - dv * 0.25], [u + du, DECK + up2 + 0.45, v + dv], 0.18); };
    for (const x of [330, 490, 645, 805]) davit(U(x), TS - 1.35, 1.6, 0.5, topAt(U(x)) - DECK + 1.5);
    for (const x of [930, 1090, 1215]) davit(U(x), TS - 1.3, 1.4, -0.7, topAt(U(x)) - DECK + 0.4);
    davit(U(345), TN + 2.2, -1.6, -1.0, 2.2); davit(U(420), TN + 1.9, -1.5, -0.8, 2.2); davit(U(1215), TN + 3.4, -0.7, 1.8, 3.6);
  }

  /* ---------- the core on the north side ---------- */
  {
    const { w, e, low, mid, slot, h0, h1, h2 } = CORE, BAY = (e - w) / 11, band = 26.2;
    /* a wall facing north (v fixed) or an end (u fixed) covered in the grille, a row for each floor */
    const grid = (a0, a1, at, out) => {
      const levels = [band, 29.1, ...FLOORS.filter((h) => h > 30 && h < h1 - 0.5), h1 - 0.3];
      for (let k = 0; k + 1 < levels.length; k++) face("grille", [at(a0, levels[k]), at(a1, levels[k]), at(a1, levels[k + 1]), at(a0, levels[k + 1])], out, [[0, 0], [(a1 - a0) / BAY, 0], [(a1 - a0) / BAY, 1], [0, 1]]);
      face("north", [at(a0, h0), at(a1, h0), at(a1, band), at(a0, band)], out);
      face("precast", [at(a0, h1 - 0.3), at(a1, h1 - 0.3), at(a1, h1 + 0.9), at(a0, h1 + 0.9)], out);
    };
    grid(w, e, (a, h) => [a, h, low], [0, 0, -1]);
    for (const [u, sign] of [[w, -1], [e, 1]]) {
      grid(low, -11.2, (a, h) => [u, h, a], [sign, 0, 0]);
      /* a narrow strip of glass, set back, then plain panels up to the glass slot beside the tower */
      face("slot", [[u - sign * 0.2, h0, -11.2], [u - sign * 0.2, h0, -10.6], [u - sign * 0.2, h1 + 0.9, -10.6], [u - sign * 0.2, h1 + 0.9, -11.2]], [sign, 0, 0], [[0, 0], [1, 0], [1, 16], [0, 16]]);
      face("precast", [[u, h0, -10.6], [u, h0, mid], [u, h1 + 0.9, mid], [u, h1 + 0.9, -10.6]], [sign, 0, 0]);
      for (const [v, d] of [[-11.2, 1], [-10.6, -1]]) face("reveal", [[u, h0, v], [u - sign * 0.2, h0, v], [u - sign * 0.2, h1 + 0.9, v], [u, h1 + 0.9, v]], [0, 0, d]);
      face("precast", [[u, h0, mid], [u, h0, slot], [u, h2 + 0.4, slot], [u, h2 + 0.4, mid]], [sign, 0, 0]);
      face("precast", [[u, h0, slot], [u - sign * 0.6, h0, slot], [u - sign * 0.6, h2 + 0.4, slot], [u, h2 + 0.4, slot]], [0, 0, 1]);
      for (let j = 5; j < FLOORS.length && FLOORS[j] < 132; j++) for (const k of [0, 1]) {
        const v0 = slot + k * (TN - slot) / 2, v1 = v0 + (TN - slot) / 2, x = u - sign * 0.6, a = FLOORS[j], b = Math.min(FLOORS[j + 1], 132.6);
        face("slot", [[x, a, v0], [x, a, v1], [x, b, v1], [x, b, v0]], [sign, 0, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      }
    }
    /* the lower roof at the 15th floor: a planted tray behind a parapet, with a little plant on it */
    box("sedum2", w + 0.35, e - 0.35, h1 - 0.5, h1, low + 0.35, mid, "bnsew");
    face("inner", [[w + 0.35, h1, low + 0.35], [e - 0.35, h1, low + 0.35], [e - 0.35, h1 + 0.9, low + 0.35], [w + 0.35, h1 + 0.9, low + 0.35]], [0, 0, 1]);
    for (const [u, o] of [[w + 0.35, 1], [e - 0.35, -1]]) face("inner", [[u, h1, low + 0.35], [u, h1, mid], [u, h1 + 0.9, mid], [u, h1 + 0.9, low + 0.35]], [o, 0, 0]);
    box("coping", w - 0.05, e + 0.05, h1 + 0.9, h1 + 1.0, low - 0.05, low + 0.4, "");
    box("coping", w - 0.05, w + 0.4, h1 + 0.9, h1 + 1.0, low + 0.4, mid, "n"); box("coping", e - 0.4, e + 0.05, h1 + 0.9, h1 + 1.0, low + 0.4, mid, "n");
    box("unit", 11.8, 16, h1, h1 + 1.5, low + 1.0, low + 2.9); box("unit", -0.9, 0.1, h1, h1 + 1.2, mid - 1.1, mid - 0.05); box("steel", 17.9, 18.05, h1, h1 + 0.8, low + 0.4, mid - 0.05);
    for (const u of [-13.6, -10.2]) { bar("steel", [u, h1, mid - 2.6], [u, h1 + 1.5, mid - 2.6], 0.2); bar("steel", [u - 0.4, h1 + 1.35, mid - 2.8], [u + 3, h1 + 1.75, mid - 1.6], 0.16); }
    /* the upper core's north wall: 11 columns of windows, 16 floors, each set 0.25 m into the precast */
    const ws = FLOORS.filter((h) => h >= 80 && h <= 134.1); ws[ws.length - 1] = h2 + 0.4;
    for (let r = 0; r + 1 < ws.length; r++) for (let i = 0; i < 11; i++) {
      const u0 = w + i * BAY, u1 = u0 + BAY, a0 = u0 + 0.85, a1 = u1 - 0.8, f0 = ws[r], f1 = ws[r + 1], g0 = f0 + 1.1, g1 = Math.min(f0 + 2.75, f1 - 0.3), d = mid + 0.25, N = [0, 0, -1];
      face("precast", [[u0, f0, mid], [u1, f0, mid], [u1, g0, mid], [u0, g0, mid]], N); face("precast", [[u0, g1, mid], [u1, g1, mid], [u1, f1, mid], [u0, f1, mid]], N);
      face("precast", [[u0, g0, mid], [a0, g0, mid], [a0, g1, mid], [u0, g1, mid]], N); face("precast", [[a1, g0, mid], [u1, g0, mid], [u1, g1, mid], [a1, g1, mid]], N);
      face("window", [[a0, g0, d], [a1, g0, d], [a1, g1, d], [a0, g1, d]], N);
      face("reveal", [[a0, g0, mid], [a1, g0, mid], [a1, g0, d], [a0, g0, d]], [0, 1, 0]); face("reveal", [[a0, g1, mid], [a1, g1, mid], [a1, g1, d], [a0, g1, d]], [0, -1, 0]);
      face("reveal", [[a0, g0, mid], [a0, g0, d], [a0, g1, d], [a0, g1, mid]], [1, 0, 0]); face("reveal", [[a1, g0, mid], [a1, g0, d], [a1, g1, d], [a1, g1, mid]], [-1, 0, 0]);
      box("reveal", (a0 + a1) / 2 - 0.05, (a0 + a1) / 2 + 0.05, g0, g1, d - 0.08, d, "bts");
    }
    /* its roof: pale, with a planted strip, and a lower green channel between it and the tower */
    box("coping", w, e, h2 - 0.6, h2 + 0.4, mid, slot, "bwen"); face("inner", [[w + 0.6, 131.2, slot], [e - 0.6, 131.2, slot], [e - 0.6, h2 - 0.6, slot], [w + 0.6, h2 - 0.6, slot]], [0, 0, 1]);
    box("sedum", -0.2, 6.6, h2 + 0.4, h2 + 0.52, mid + 0.9, mid + 1.9);
    face("deck", [[w + 0.6, 132.6, slot], [e - 0.6, 132.6, slot], [e - 0.6, 132.6, TN], [w + 0.6, 132.6, TN]], [0, 1, 0]);
    box("sedum2", -9.6, 19.6, 132.6, 132.8, slot + 0.1, TN - 0.1); box("coping", -2.4, 7.1, 132.8, h2 + 0.3, slot, slot + 0.95);
    box("dark", -15, -14.2, 132.6, 133.3, slot + 0.4, slot + 1.6); box("unit", -1.7, -0.9, h2 + 0.4, h2 + 1.4, mid + 1.0, mid + 1.8);
    for (const u of [13.2, 17.6]) { bar("steel", [u, h2 + 0.4, mid + 0.8], [u, h2 + 1.9, mid + 0.8], 0.2); bar("steel", [u, h2 + 1.75, mid + 0.6], [u + 1.2, h2 + 2.1, mid + 3.6], 0.16); }
  }

  /* ---------- the podium: six floors over the whole lot ---------- */
  {
    const P = 24.4, Q = 29.3, { w, e, n, s: so } = LOT, rim = 0.6;
    /* the north (party) wall, the alley wall, and the taller south part's walls */
    face("north", [[w, 0, n], [e, 0, n], [e, P + rim, n], [w, P + rim, n]], [0, 0, -1]);
    face("north", [[e, 0, n], [e, 0, TN], [e, P + rim, TN], [e, P + rim, n]], [1, 0, 0]); face("north", [[e, 0, TN], [e, 0, so], [e, Q + rim, so], [e, Q + rim, TN]], [1, 0, 0]);
    face("north", [[e, P, TN - 0.06], [25.6, P, TN - 0.06], [25.6, Q + rim, TN - 0.06], [e, Q + rim, TN - 0.06]], [0, 0, -1]);
    face("coping", [[e, Q + rim, TN], [25.6, Q + rim, TN], [25.6, Q + rim, TS], [e, Q + rim, TS]], [0, 1, 0]);
    face("north", [[-15, 0, so], [e, 0, so], [e, Q + rim, so], [-15, Q + rim, so]], [0, 0, 1]);
    face("north", [[w, 0, so], [-15, 0, so], [-15, P + rim, so], [w, P + rim, so]], [0, 0, 1]);
    face("precast", [[-15, P, TS], [-15, P, so], [-15, Q + rim, so], [-15, Q + rim, TS]], [-1, 0, 0]);
    /* two service doors on the alley, assumed */
    for (const [v0, v1] of [[-12.5, -8.7], [-7.3, -3.5]]) box("steel", e, e + 0.08, 0.05, 4.2, v0, v1, "wb");
    /* the roofs, in planted trays; the south one is the bright green strip beside the Auditorium */
    face("sedum2", [[ANNEX.w + 0.5, P, n + 0.3], [e - 0.3, P, n + 0.3], [e - 0.3, P, CORE.low], [ANNEX.w + 0.5, P, CORE.low]], [0, 1, 0]);
    face("sedum2", [[ANNEX.w + 0.5, P, CORE.low], [CORE.w, P, CORE.low], [CORE.w, P, ANNEX.s - 0.3], [ANNEX.w + 0.5, P, ANNEX.s - 0.3]], [0, 1, 0]);
    face("sedum2", [[w + 0.3, P, ANNEX.s - 0.3], [CORE.w, P, ANNEX.s - 0.3], [CORE.w, P, TN], [w + 0.3, P, TN]], [0, 1, 0]);
    face("deck", [[CORE.e, P, CORE.low], [e - 0.3, P, CORE.low], [e - 0.3, P, TN], [CORE.e, P, TN]], [0, 1, 0]);
    face("deck", [[CORE.w, P, slotV()], [CORE.w + 0.7, P, slotV()], [CORE.w + 0.7, P, TN], [CORE.w, P, TN]], [0, 1, 0]);
    face("sedum2", [[w + 0.3, P, TS], [-15, P, TS], [-15, P, so - 0.3], [w + 0.3, P, so - 0.3]], [0, 1, 0]);
    face("sedum", [[-14.6, Q, TS], [e - 0.3, Q, TS], [e - 0.3, Q, so - 0.3], [-14.6, Q, so - 0.3]], [0, 1, 0]);
    /* parapet copings with their inner faces: [u0, u1, v0, v1, roof] */
    for (const [u0, u1, v0, v1, r] of [[w, e + 0.06, n - 0.06, n + 0.3, P], [e - 0.3, e + 0.06, n + 0.3, TN - 0.08, P], [w - 0.06, w + 0.3, ANNEX.s + 0.02, TN - 0.05, P], [w - 0.06, w + 0.3, TS + 0.05, so + 0.06, P],
      [w + 0.3, -15.06, so - 0.3, so + 0.06, P], [-15.06, e + 0.06, so - 0.3, so + 0.06, Q], [-15.06, -14.6, TS + 0.05, so - 0.3, Q], [e - 0.3, e + 0.06, TS + 0.05, so - 0.3, Q]]) box("coping", u0, u1, r - 0.05, r + rim + 0.08, v0, v1);
    box("unit", 9.4, 12.6, Q, Q + 1.1, 13.0, 14.6); box("unit", 3.2, 4.0, Q, Q + 0.9, 11.6, 12.4); box("paver", 15.2, 17.6, Q, Q + 0.14, 11.2, 12.2);
    for (const [u, v] of [[-22, -12.7], [-22.2, 13], [-10, -14.3], [8, -14.3], [18, -14.3]]) box("unit", u - 0.3, u + 0.3, P, P + 0.8, v - 0.3, v + 0.3);
    /* the glass wings on Wabash, north and south of the folded slab */
    for (const [f, v0, v1] of [[6, ANNEX.s, TN], [7, TS, so]]) {
      const cols = Math.round((v1 - v0) / PANE), dv = (v1 - v0) / cols;
      for (let j = 0; j < 5; j++) for (let i = 0; i < cols; i++) {
        const a = FLOORS[j], b = Math.min(FLOORS[j + 1], P), k = raw(f, i, j) < 0.16 ? "teal" : raw(f + 1, i, j) < 0.6 ? "blue2" : "slot";
        face(k, [[w, a, v0 + i * dv], [w, a, v0 + (i + 1) * dv], [w, b, v0 + (i + 1) * dv], [w, b, v0 + i * dv]], [-1, 0, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      }
    }
  }
  function slotV() { return CORE.slot; }

  /* ---------- the entrance on Wabash ---------- */
  {
    const v0 = -0.2, v1 = 8.9, w = -24.3;                   // the gray portal, 9.1 m wide, 0.8 m out from the glass
    box("portal", w - 0.8, w - 0.05, 3.05, 4.0, v0, v1, ""); box("portal", w - 0.8, w - 0.05, 0, 3.05, v0, v0 + 0.5, "bt"); box("portal", w - 0.8, w - 0.05, 0, 3.05, v1 - 0.5, v1, "bt");
    box("doors", w - 0.25, w - 0.05, 0.02, 3.05, v0 + 0.5, v1 - 0.5, "bte");
    /* a door at each end, two revolving doors between them */
    for (const v of [v0 + 1.05, v1 - 1.05]) { for (const d of [-0.5, 0.5]) box("bronze", w - 0.4, w - 0.25, 0.02, 2.95, v + d - 0.07, v + d + 0.07, "be"); box("bronze", w - 0.4, w - 0.25, 2.72, 2.95, v - 0.43, v + 0.43, "ens"); box("bronze", w - 0.4, w - 0.25, 0.02, 0.42, v - 0.43, v + 0.43, "bens"); }
    for (const v of [2.85, 5.85]) {
      const ring = (r, a) => [w - 0.25 - r * Math.sin(a), v - r * Math.cos(a)];
      for (let k = 0; k < 8; k++) { const [a, b] = ring(1.0, k * Math.PI / 8), [p, q] = ring(1.0, (k + 1) * Math.PI / 8); if (a > w - 0.79 && p > w - 0.79) face("dark", [[a, 0.02, b], [p, 0.02, q], [p, 3.05, q], [a, 3.05, b]], [a - w, 0, b - v]); }
      for (const d of [-1.1, 1.1]) box("bronze", w - 0.5, w - 0.25, 0.02, 3.05, v + d - 0.07, v + d + 0.07, "bte");
    }
    /* the glass canopy, tipped up toward the street, on five steel ribs */
    const c0 = -1.0, c1 = 9.8, a = -24.4, b = -27.6, ha = 5.75, hb = 6.2;
    face("canopy", [[a, ha + 0.1, c0], [b, hb + 0.1, c0], [b, hb + 0.1, c1], [a, ha + 0.1, c1]], [0, 1, 0]); face("canopy", [[a, ha, c0], [b, hb, c0], [b, hb, c1], [a, ha, c1]], [0, -1, 0]);
    face("canopy", [[b, hb, c0], [b, hb, c1], [b, hb + 0.1, c1], [b, hb + 0.1, c0]], [-1, 0, 0]); for (const [v, o] of [[c0, -1], [c1, 1]]) face("canopy", [[a, ha, v], [b, hb, v], [b, hb + 0.1, v], [a, ha + 0.1, v]], [0, 0, o]);
    for (let k = 0; k < 5; k++) { const v = c0 + 0.4 + k * (c1 - c0 - 0.8) / 4; bar("steel", [a, ha - 0.25, v], [b + 0.25, hb - 0.2, v], 0.2); }
    for (const t of [0.35, 0.72]) bar("steel", [a + (b - a) * t, ha + (hb - ha) * t - 0.12, c0 + 0.1], [a + (b - a) * t, ha + (hb - ha) * t - 0.12, c1 - 0.1], 0.12);
  }

  /*
   * ---------- the Fine Arts Annex front (1924), kept at the north end ----------
   * Rebori, Wentworth, Dewey & McCormick. Six floors: a serpentine marble shopfront, terra cotta piers, and between them
   * stacked windows with copper spandrels and iron columns. The materials are documented; the layout is an assumption.
   */
  {
    const { w, n, s: so, h } = ANNEX, back = LOT.w, m = (n + so) / 2, H = 3.5, f0 = 5.6;
    face("terra2", [[w, 0, so], [back, 0, so], [back, h, so], [w, h, so]], [0, 0, 1]); face("terra2", [[w, 0, n], [back, 0, n], [back, h, n], [w, h, n]], [0, 0, -1]);
    face("terra2", [[w + 0.5, 24.4, n + 0.3], [w + 0.5, 24.4, so - 0.3], [w + 0.5, h, so - 0.3], [w + 0.5, h, n + 0.3]], [1, 0, 0]);
    for (const [a, b] of [[n, n + 0.3], [so - 0.3, so]]) box("terra2", w + 0.5, back, 24.35, h, a, b, a === n ? "bwn" : "bws");
    /* piers, their marble feet, the floor band and the attic */
    for (const [a, b] of [[n, n + 0.95], [so - 0.95, so]]) { const k = a === n ? "n" : "s"; box("marble", w, w + 0.5, 0, 4.9, a, b, "bet" + k); box("terra", w, w + 0.5, 4.9, 23.1, a, b, "bte" + k); }
    box("marble", w, w + 0.5, 4.1, 4.9, n + 0.95, so - 0.95, "ens"); box("terra", w - 0.12, w + 0.5, 4.9, f0, n - 0.05, so + 0.05, "e");
    box("terra", w, w + 0.5, 23.1, h, n, so, "etns"); box("terra2", w - 0.16, w + 0.6, h, h + 0.22, n - 0.05, so + 0.05, ""); box("terra2", w - 0.08, w, 23.35, 23.6, n + 0.1, so - 0.1, "e");
    for (let i = 0; i < 5; i++) box("terra2", w - 0.06, w, 23.95, 24.75, m - 2.35 + i * 1.0, m - 1.65 + i * 1.0, "e");
    /* shopfront glass, door */
    box("dark", w + 0.3, w + 0.5, 0.45, 4.1, n + 0.95, so - 0.95, "betns"); box("marble", w + 0.12, w + 0.5, 0, 0.45, n + 0.95, so - 0.95, "bens");
    for (const v of [m - 0.75, m + 0.75]) box("bronze", w + 0.16, w + 0.3, 0.45, 4.1, v - 0.07, v + 0.07, "bte"); box("bronze", w + 0.16, w + 0.3, 2.9, 3.05, n + 0.95, so - 0.95, "ens");
    /* five floors of windows */
    for (let k = 0; k < 5; k++) {
      const a = f0 + k * H, a1 = n + 0.95, b1 = so - 0.95;
      box("copper", w + 0.14, w + 0.4, a, a + 1.0, a1, b1, "bens"); box("dark", w + 0.34, w + 0.5, a + 1.0, a + H, a1, b1, "bens" + "t");
      for (const v of [a1 + (b1 - a1) / 3, a1 + 2 * (b1 - a1) / 3]) box("bronze", w + 0.08, w + 0.34, a, a + H, v - 0.09, v + 0.09, "bte");
      box("bronze", w + 0.24, w + 0.34, a + 2.55, a + 2.65, a1, b1, "ens");
    }
    for (const a of [f0, f0 + H * 3]) { box("copper", w - 0.42, w + 0.14, a - 0.02, a + 0.1, n + 0.95, so - 0.95, "e"); bar("bronze", [w - 0.38, a + 0.95, n + 0.98], [w - 0.38, a + 0.95, so - 0.98], 0.08); for (let i = 0; i <= 10; i++) { const v = n + 1.0 + i * 0.39; bar("bronze", [w - 0.38, a + 0.1, v], [w - 0.38, a + 0.95, v], 0.05); } }
  }

  /* ---------- one mesh per material ---------- */
  const group = new THREE.Group(); group.name = "roosevelt-wabash";
  for (const [key, b] of Object.entries(bins)) {
    const [color, roughness, metalness, map] = LOOKS[key];
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness, metalness, map: map || null }));
    mesh.name = "roosevelt-wabash-" + key; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
