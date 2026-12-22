// The eleven old brick buildings that face La Placita, the plaza beside the CTA's Logan Square station in Chicago, as they
// stood in 2025-26: ten on the plaza's east side (2601 N Milwaukee to 2657 N Kedzie) and 2639-2641 N Milwaukee, across the
// new Kedzie Avenue. For Chicago Cityscape's Development Map.
//
// Where the numbers come from (la-placita-buildings.md has the full list and the sources):
//   - Outlines: OpenStreetMap. Roof heights: 2022 Cook County LiDAR. Both measured (logan-square-milwaukee/refs/measurements.json).
//   - Floors, windows, doors, cornices, parapet shapes and colors: read by eye from photographs, within about 0.3 m.
//   - Assumed: alley sides, rear porches, most roof units, 2657's Schubert side, 2639-2641's Milwaukee front, the wear.
//   - No signs, names or artwork; the mural on 2639-2641 is invented color shapes.
// About 71,000 triangles and 11 materials.
//
// Local metres, x east, y up, z south, from `origin` [lon, lat]. y = 0 is the plaza's ground (181.96 m NAVD88).
//   scene.add(buildLaPlacitaBuildings({ THREE, origin }));
export const LA_PLACITA_BUILDINGS_CENTRE = [-87.7080, 41.9295];
const CENTRE = LA_PLACITA_BUILDINGS_CENTRE;
const KX = 111320 * Math.cos(CENTRE[1] * Math.PI / 180), KY = 111070;
const shift = (o) => [(CENTRE[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - CENTRE[1]) * KY];

/* ---- outlines, [east, north] in metres from CENTRE, clockwise ---- */
const W2601 = [[72.28, -37.05], [72.43, -39.44], [89.5, -38.92], [89.59, -44.75], [91.34, -44.91], [92.43, -45.98], [92.81, -53.18], [91.28, -54.53], [91.55, -59.42], [87.86, -63.97], [63.65, -44.59], [63.54, -38.37], [64.86, -37.1]];
const W2623 = [[64.86, -37.1], [64.73, -33.76], [63.66, -32.93], [63.54, -31.34], [64.61, -30.59], [64.63, -30.13], [77.8, -30.05], [77.67, -27.03], [64.76, -26.99], [63.43, -26.12], [63.4, -24.2], [64.65, -23.47], [64.53, -19.95], [88.18, -19.97], [88.33, -23.27], [89.96, -23.44], [90.09, -26.69], [91.68, -26.62], [91.66, -30.15], [90.19, -30.19], [89.92, -33.06], [88.43, -33.07], [88.52, -36.77]];
const W2631 = [[63.22, -15.04], [62.1, -14.08], [62.01, -12.01], [63.14, -11.18], [63.08, -8], [79.91, -8], [79.89, -14.86]];
const W2635 = [[74.11, -4.39], [72.13, -4.38], [71.08, -3.16], [66.67, -3.27], [65.3, -2.34], [65.17, 0.56], [66.4, 1.46], [66.26, 3.9], [70.53, 3.95], [81.94, 4.09], [82.04, -3.23], [75.03, -3.18]];
const W2639 = [[62.75, 4.07], [62.52, 12.7], [94.74, 12.8], [94.84, 5.33], [70.5, 5.36], [70.53, 3.95], [66.26, 3.9]];
const W2641 = [[70.83, 13.75], [70.88, 15.24], [62.48, 15.09], [62.35, 22.96], [67.47, 22.99], [69.53, 23.02], [72.06, 23.04], [72.75, 22.1], [82.6, 22.34], [82.64, 15.38], [75.36, 15.3], [75.43, 13.87]];
const W2645 = [[69.53, 23.02], [67.47, 22.99], [66.35, 24.26], [62.32, 24.27], [62.19, 32.24], [68.68, 32.37], [69.17, 31.71], [78.59, 31.95], [78.56, 28.72], [85.98, 28.48], [86.17, 24.48], [70.76, 24.42]];
const W2647 = [[62.19, 32.24], [61.88, 50.5], [70.75, 50.49], [70.82, 49.03], [89.92, 48.98], [89.96, 50.54], [100.38, 50.77], [100.6, 32.55], [93.45, 32.71], [93.46, 34.31], [71.46, 33.94], [71.56, 32.46], [68.68, 32.37]];
const W2653 = [[86.06, 51.9], [61.86, 52], [61.72, 59.64], [70.62, 59.88], [71.55, 58.69], [85.92, 58.76]];
const W2657 = [[61.72, 59.64], [61.57, 68.86], [83.01, 68.86], [82.8, 60.06], [74.93, 60.03], [74.87, 60.92], [72.83, 60.87], [72.81, 59.97], [70.62, 59.88]];
const W2639M = [[-37.44, 36.53], [-26.57, 49.95], [-25.6, 49.1], [-12.7, 64.86], [-2.72, 57.34], [-26.06, 27.29]];

const bboxOf = (w, s, e, n) => [CENTRE[0] + w / KX, CENTRE[1] + s / KY, CENTRE[0] + e / KX, CENTRE[1] + n / KY].map((v) => +v.toFixed(6));
export const LA_PLACITA_BUILDINGS_BBOX = bboxOf(-38.2, -65, 101.6, 69.6);
// The lots, as one ring: the east side, and a hair-thin link (0.1 m) to the building across the street
export function laPlacitaBuildingsSite(origin = CENTRE) {
  const [ox, oz] = shift(origin);
  return [[60.2, -43], [60.2, -31], [62.6, -30], [61.7, -8], [61.7, 52], [61.2, 66], [-2.5, 57.5], [-12.7, 65.3], [-26.9, 50.6], [-38, 36.5], [-26.1, 26.8], [-2.4, 57.2], [61.2, 65.9], [61.2, 69.3],
    [83.4, 69.3], [90.4, 51.2], [100.8, 51.2], [101, 32], [95.2, 13.2], [95.2, -20], [93.4, -44], [93.4, -54], [92, -59.4], [87.9, -64.6], [63.2, -45]].map(([e, n]) => [e + ox, -n + oz]);
}
// Each building's own outline, as closed flat rings [x, z, x, z, ...]
export function laPlacitaBuildingsFootprints(origin = CENTRE) {
  const [ox, oz] = shift(origin);
  return [W2601, W2623, W2631, W2635, W2639, W2641, W2645, W2647, W2653, W2657, W2639M].map((r) => [...r, r[0]].flatMap(([e, n]) => [e + ox, -n + oz]));
}

const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/* ---- painted textures: near-white, so the vertex colors give each building its brick ---- */
function textures(THREE) {
  const rnd = seeded(2645);
  const make = (w, h, paint, repeat = true) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  // 1.6 m square: 24 courses of 8 bricks. `spread` is how far the bricks differ, `mortar` the joints' tone
  const bricks = (spread, mortar) => (g, w, h) => {
    g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    const ch = h / 24, bw = w / 8;
    for (let r = 0; r < 24; r++) for (let b = 0; b < 9; b++) {
      const v = 252 - rnd() * spread, warm = rnd() * spread * 0.18, x = b * bw - (r % 2 ? bw / 2 : 0);
      g.fillStyle = `rgb(${v | 0},${(v - warm) | 0},${(v - warm * 1.7) | 0})`;
      g.fillRect(x + 1.5, r * ch + 1.5, bw - 3, ch - 3);
    }
  };
  const roof = (g, w, h) => {
    g.fillStyle = "#e4e4e2"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${rnd() < 0.6 ? "90,88,84" : "255,255,255"},${0.03 + rnd() * 0.07})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 8 + rnd() * 50, 4 + rnd() * 18, 0, 0, 7); g.fill(); }
    g.fillStyle = "rgba(80,80,78,0.28)"; for (let i = 0; i < 6; i++) g.fillRect(0, i * h / 6, w, 2);
  };
  // The mural: invented leaves, discs, towers and ribbons in the real one's colors, not a copy of it
  const mural = (g, w, h) => {
    g.fillStyle = "#46b3b8"; g.fillRect(0, 0, w, h);
    const pick = (l) => l[(rnd() * l.length) | 0];
    for (let x = 0; x < w; x += 34 + rnd() * 26) { const t = 60 + rnd() * 90; g.fillStyle = pick(["#3a5560", "#4c6a72", "#2f474f"]); g.fillRect(x, h - t - 40, 28, t + 40); }
    [["#d9a23c", 0.5], ["#b9473a", 0.68], ["#e6d9b8", 0.84]].forEach(([c, k], j) => {
      g.strokeStyle = c; g.lineWidth = 20 - j * 3; g.beginPath(); g.moveTo(-20, h * k);
      for (let x = 0; x <= w + 60; x += 60) g.quadraticCurveTo(x + 30, h * k + (((x / 60) | 0) % 2 ? 36 : -36), x + 60, h * k); g.stroke();
    });
    for (let i = 0; i < 15; i++) {
      const x = 40 + i * (w - 80) / 14, y = h * (0.2 + (i % 2) * 0.24 + rnd() * 0.16), r = 34 + rnd() * 30;
      if (i % 3 === 0) { for (const [k, c] of [[1, "#b9473a"], [0.72, "#e0b04a"], [0.42, "#7c4a78"]]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r * k, 0, 7); g.fill(); } }
      else for (let l = 0; l < 7; l++) { g.save(); g.translate(x, y); g.rotate(l * 0.9 + i); g.fillStyle = pick(i % 3 === 1 ? ["#3f8a4c", "#6da84f", "#2f6e46"] : ["#d2693f", "#c78f9a", "#e0b04a"]); g.beginPath(); g.ellipse(r * 0.75, 0, r * 0.7, r * 0.2, 0, 0, 7); g.fill(); g.restore(); }
    }
  };
  return { face: make(512, 512, bricks(30, "#d8d1c6")), common: make(512, 512, bricks(70, "#c4bcb0")), roof: make(512, 512, roof), mural: make(1024, 288, mural, false) };
}

const C = {
  orange: "#d0a97d", tan31: "#c9b083", pink: "#c5a08f", buff35: "#cead82", gray39: "#78766f", tan39: "#bca583", tan41: "#cdaf80", red45: "#b9836c", tan47: "#cbb085",
  red53: "#9d6a5a", white57: "#dedbd3", blue57: "#646c76", tanM: "#dcc69e", common: "#b8a283", commonDark: "#a38e73", commonRed: "#ae8a74", cream: "#d4c8a8", stone: "#c9bfa9", white: "#e2ded4",
  glazed: "#d8d0bd", iron: "#404347", black: "#494b4e", maroon: "#653f3c", oxblood: "#84473f", redFrame: "#7b403a", whiteFrame: "#dddcd6", darkFrame: "#45474a", clay: "#94705d",
  roofGray: "#a9abab", roofSilver: "#c3c6c8", roofDark: "#85807a", walk: "#b7b3aa", metal: "#a7abab", wood: "#8b7f70",
};

export function buildLaPlacitaBuildings({ THREE, origin = CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "la-placita-buildings";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const rnd = seeded(1229), T = textures(THREE), col = (() => { const m = new Map(); return (h) => { if (!m.has(h)) m.set(h, new THREE.Color(h)); return m.get(h); }; })();

  /* ---- buckets of merged faces, one per material ---- */
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.94, metalness: 0, ...o });
  const mats = {
    face: std({ map: T.face, vertexColors: true }), common: std({ map: T.common, vertexColors: true }), plain: std({ vertexColors: true }),
    roof: std({ map: T.roof, vertexColors: true, roughness: 0.9 }), cloth: std({ vertexColors: true, side: THREE.DoubleSide }), mural: std({ map: T.mural }),
  };
  const buckets = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], uv: [], c: [] }]));
  // One flat quad (or triangle, with d null); turned to face `nrm`. `shade` multiplies the color at each corner
  const quad = (b, pts, nrm, uvs, color, shade = null) => {
    const B = buckets[b], k = col(color), [a, q, r] = pts;
    const e1 = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], e2 = [r[0] - a[0], r[1] - a[1], r[2] - a[2]];
    const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const ok = cr[0] * nrm[0] + cr[1] * nrm[1] + cr[2] * nrm[2] >= 0;
    const order = pts.length === 3 ? (ok ? [0, 1, 2] : [0, 2, 1]) : (ok ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]);
    for (const i of order) {
      B.p.push(pts[i][0], pts[i][1], pts[i][2]); B.n.push(nrm[0], nrm[1], nrm[2]); B.uv.push(uvs[i][0], uvs[i][1]);
      const s = shade ? shade[i] : 1; B.c.push(k.r * s, k.g * s, k.b * s);
    }
  };
  const zero = [[0, 0], [0, 0], [0, 0], [0, 0]];

  /* ---- a wall's own frame: u to the right seen from outside, d out of the wall ---- */
  const frame = (a, b) => {
    const ax = a[0], az = -a[1], dx = b[0] - ax, dz = -b[1] - az, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
    return { L, ux, uz, nx: -uz, nz: ux, spin: Math.atan2(-uz, ux), at: (u, y, d = 0) => [ax + ux * u - uz * d, y, az + uz * u + ux * d] };
  };

  /* ---- instanced pieces ---- */
  const lists = { box: [], glass: [], cyl: [], swag: [], bush: [] };
  const put = (list, pos, spin, size, color, vary = 0.03, tilt = 0) => lists[list].push([pos, spin, size, color, 1 + (rnd() - 0.5) * 2 * vary, tilt]);
  // (a trim starts 2 mm behind the wall's face, so its sides never lie along a reveal)
  const box = (F, u0, u1, y0, y1, d, d1, color, vary, d0 = d1 > 0 && d < 0 && d >= -0.03 ? -0.002 : d) => put("box", F.at((u0 + u1) / 2, (y0 + y1) / 2, (d0 + d1) / 2), F.spin, [u1 - u0, y1 - y0, d1 - d0], color, vary);
  // a box by its middle on plan, square to the map unless turned
  const block = (e, n, y0, w, dep, h, color, spin = 0) => put("box", [e, y0 + h / 2, -n], spin, [w, h, dep], color);
  const can = (e, n, y0, r, h, color) => put("cyl", [e, y0 + h / 2, -n], 0, [r, h, r], color);
  const pane = (F, u0, u1, y0, y1, d, color) => put("glass", F.at((u0 + u1) / 2, (y0 + y1) / 2, d), F.spin, [u1 - u0, y1 - y0, 1], color, 0.05);
  const GLASS = ["#66737a", "#6b787e", "#707c81", "#626f76"], BLIND = ["#a9a69c", "#9c9a92", "#b3afa3"];
  const some = (l) => l[(rnd() * l.length) | 0];

  /* ---- openings ---- */
  const R = 0.16;                                                  // how deep a window sits
  // A double-hung window (or `cols` of them side by side), its frame running 2 cm into the wall
  const sash = (F, h) => {
    const { u0, u1, y0, y1, f = C.whiteFrame, cols = 1, split = 0.5, tint, blind = 0.35, r = R } = h, t = 0.07, e = 0.02;
    box(F, u0 - e, u0 + t, y0 - e, y1 + e, -r - 0.05, -r + 0.05, f); box(F, u1 - t, u1 + e, y0 - e, y1 + e, -r - 0.05, -r + 0.05, f);
    box(F, u0 + t, u1 - t, y0 - e, y0 + t, -r - 0.05, -r + 0.05, f); box(F, u0 + t, u1 - t, y1 - t, y1 + e, -r - 0.05, -r + 0.05, f);
    const w = (u1 - u0) / cols;
    for (let i = 0; i < cols; i++) {
      const a = u0 + i * w, m = y0 + (y1 - y0) * split;
      if (i) box(F, a - 0.05, a + 0.05, y0 + t, y1 - t, -r - 0.05, -r + 0.04, f);
      if (split) box(F, a + (i ? 0.05 : t), a + w - (i < cols - 1 ? 0.05 : t), m - 0.03, m + 0.03, -r - 0.04, -r + 0.03, f);
      pane(F, a, a + w, y0, y1, -r - 0.03, tint || some(GLASS));
      if (!tint && rnd() < blind) pane(F, a + 0.08, a + w - 0.08, y1 - (y1 - y0) * (0.3 + rnd() * 0.3), y1 - t, -r - 0.005, some(BLIND));
    }
  };
  // A shopfront set back in its opening: a low panel, posts, a transom bar, panes, and doors where `doors` gives their spans
  const shop = (F, h) => {
    const { u0, u1, y0, y1, f = C.black, panes = 3, bulk = 0.6, trans = 0.62, doors = [], r = 0.42, bulkCol = f } = h, d = -r;
    const cuts = [u0]; let spans = [], at = u0;
    for (const [a, b] of [...doors, [u1, u1]]) { if (a - at > 0.3) { const n = Math.max(1, Math.round((a - at) / ((u1 - u0) / panes))); for (let i = 0; i < n; i++) spans.push([at + (a - at) * i / n, at + (a - at) * (i + 1) / n, false]); } if (b > a) spans.push([a, b, true]); at = b; }
    for (const [a, b, door] of spans) {
      const low = door ? y0 + 0.22 : y0 + bulk, tb = y1 - trans;
      box(F, a + 0.045, b - 0.045, y0, low, d - 0.05, d + (door ? 0.03 : 0.09), door ? f : bulkCol);
      pane(F, a, b, low, y1, d - 0.02, some(GLASS));
      if (trans) box(F, a + 0.045, b - 0.045, tb - 0.04, tb + 0.04, d - 0.05, d + 0.05, f);
      if (door) { box(F, a + 0.045, a + 0.14, low, tb - 0.04, d - 0.05, d + 0.04, f); box(F, b - 0.14, b - 0.045, low, tb - 0.04, d - 0.05, d + 0.04, f); box(F, b - 0.24, b - 0.2, y0 + 0.9, y0 + 1.25, d + 0.0, d + 0.09, C.metal); }
      cuts.push(b);
    }
    for (const c of cuts) box(F, Math.max(u0 - 0.02, c - 0.045), Math.min(u1 + 0.02, c + 0.045), y0, y1 + 0.02, d - 0.06, d + 0.07, f);
    box(F, u0 + 0.045, u1 - 0.045, y1 - 0.07, y1 + 0.02, d - 0.06, d + 0.06, f);
  };
  const door = (F, h) => { const { u0, u1, y0, y1, f = C.darkFrame, r = 0.2, glazed = true } = h; box(F, u0 - 0.02, u1 + 0.02, y0, y1 + 0.02, -r - 0.08, -r, f); if (glazed) pane(F, u0 + 0.16, u1 - 0.16, y0 + 0.75, y1 - 0.2, -r + 0.012, some(GLASS)); box(F, u1 - 0.14, u1 - 0.1, y0 + 0.95, y0 + 1.12, -r - 0.01, -r + 0.06, C.metal); };
  const blind = (F, h) => quad(h.b || "face", [F.at(h.u0, h.y0, -0.08), F.at(h.u1, h.y0, -0.08), F.at(h.u1, h.y1, -0.08), F.at(h.u0, h.y1, -0.08)], [F.nx, 0, F.nz], [[h.u0 / 1.6, h.y0 / 1.6], [h.u1 / 1.6, h.y0 / 1.6], [h.u1 / 1.6, h.y1 / 1.6], [h.u0 / 1.6, h.y1 / 1.6]], h.color);
  const FILL = { sash, shop, door, blind }, DEEP = { sash: R, shop: 0.42, door: 0.2, blind: 0.08 };
  // trims round an opening
  const surround = (F, h, color, w = 0.16, out = 0.05) => {
    box(F, h.u0 - w, h.u0, h.y0, h.y1, -0.002, out, color); box(F, h.u1, h.u1 + w, h.y0, h.y1, -0.002, out, color);
    box(F, h.u0 - w, h.u1 + w, h.y1, h.y1 + w * 1.15, -0.002, out + 0.015, color); box(F, h.u0 - w - 0.05, h.u1 + w + 0.05, h.y0 - 0.12, h.y0, -0.002, out + 0.06, color);
  };
  const sill = (F, h, color) => box(F, h.u0 - 0.08, h.u1 + 0.08, h.y0 - 0.11, h.y0, -0.002, 0.08, color);
  const lintel = (F, h, color) => box(F, h.u0 - 0.12, h.u1 + 0.12, h.y1, h.y1 + 0.2, -0.002, 0.025, color);

  /* ---- walls ---- */
  // A wall with real openings, cut on a grid; darker at the foot and for a metre under `soot`
  const wall = (F, y0, y1, o = {}) => {
    const { b = "common", color = C.common, holes = [], u0 = 0, u1 = F.L, soot = y1, wear = 1 } = o;
    const uniq = (l, lo, hi) => [...new Set(l.filter((v) => v >= lo - 1e-6 && v <= hi + 1e-6).map((v) => +v.toFixed(4)))].sort((p, q) => p - q);
    const us = uniq([u0, u1, ...holes.flatMap((h) => [h.u0, h.u1])], u0, u1);
    const ys = uniq([y0, y1, soot, soot - 1.1, y0 + (y0 < 0.5 ? 0.7 : 0), ...holes.flatMap((h) => [h.y0, h.y1])], y0, y1);
    const shade = (u, y) => {
      let s = 1; if (y <= soot + 0.01 && y > soot - 1.1) s -= 0.2 * wear * (1 - (soot - y) / 1.1);
      if (y0 < 0.5 && y < 0.7) s -= 0.15 * wear * (1 - y / 0.7);
      return s * (1 + 0.035 * Math.sin(u * 2.7 + y * 1.9 + F.L));
    };
    const N = [F.nx, 0, F.nz], uv = (u, y) => [u / 1.6, y / 1.6];
    for (let i = 0; i + 1 < us.length; i++) for (let j = 0; j + 1 < ys.length; j++) {
      const [a, c, p, q] = [us[i], us[i + 1], ys[j], ys[j + 1]], mu = (a + c) / 2, my = (p + q) / 2;
      if (holes.some((h) => mu > h.u0 && mu < h.u1 && my > h.y0 && my < h.y1)) continue;
      quad(b, [F.at(a, p), F.at(c, p), F.at(c, q), F.at(a, q)], N, [uv(a, p), uv(c, p), uv(c, q), uv(a, q)], color, [shade(a, p), shade(c, p), shade(c, q), shade(a, q)]);
    }
    for (const h of holes) {
      const r = h.r ?? DEEP[h.t], k = h.jamb || color, bb = h.jamb ? "plain" : b, dim = [0.8, 0.8, 0.62, 0.62], U = [F.ux, 0, F.uz], M = [-F.ux, 0, -F.uz], deep = r + 0.04;
      quad(bb, [F.at(h.u0, h.y0), F.at(h.u0, h.y1), F.at(h.u0, h.y1, -deep), F.at(h.u0, h.y0, -deep)], U, [uv(0, h.y0), uv(0, h.y1), uv(deep, h.y1), uv(deep, h.y0)], k, dim);
      quad(bb, [F.at(h.u1, h.y0), F.at(h.u1, h.y1), F.at(h.u1, h.y1, -deep), F.at(h.u1, h.y0, -deep)], M, [uv(0, h.y0), uv(0, h.y1), uv(deep, h.y1), uv(deep, h.y0)], k, dim);
      quad(bb, [F.at(h.u0, h.y1), F.at(h.u1, h.y1), F.at(h.u1, h.y1, -deep), F.at(h.u0, h.y1, -deep)], [0, -1, 0], [uv(h.u0, 0), uv(h.u1, 0), uv(h.u1, deep), uv(h.u0, deep)], k, [0.7, 0.7, 0.5, 0.5]);
      quad("plain", [F.at(h.u0, h.y0), F.at(h.u1, h.y0), F.at(h.u1, h.y0, -deep), F.at(h.u0, h.y0, -deep)], [0, 1, 0], zero, C.stone, [0.9, 0.9, 0.7, 0.7]);
      FILL[h.t](F, h);
    }
  };
  // A profile [d, y] swept along a path [e, n] (left to right from outside), mitred at the corners
  const sweep = (path, prof, b, color, closed = false, shadeTop = 1) => {
    const n = path.length, P = path.map(([e, q]) => [e, -q]), segs = closed ? n : n - 1;
    const nor = (i) => { const a = P[i], c = P[(i + 1) % n], L = Math.hypot(c[0] - a[0], c[1] - a[1]); return [-(c[1] - a[1]) / L, (c[0] - a[0]) / L]; };
    const off = (i, d) => {
      const has0 = closed || i > 0, has1 = closed || i < n - 1, n0 = has0 ? nor((i - 1 + n) % n) : nor(i), n1 = has1 ? nor(i) : n0;
      const k = Math.max(0.35, 1 + n0[0] * n1[0] + n0[1] * n1[1]); return [P[i][0] + (n0[0] + n1[0]) / k * d, P[i][1] + (n0[1] + n1[1]) / k * d];
    };
    let run = 0;
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % n, N = nor(i), L = Math.hypot(P[j][0] - P[i][0], P[j][1] - P[i][1]);
      for (let k = 0; k + 1 < prof.length; k++) {
        const [d0, y0] = prof[k], [d1, y1] = prof[k + 1], a = off(i, d0), c = off(j, d0), e = off(j, d1), f = off(i, d1), l = Math.hypot(d1 - d0, y1 - y0), out = (y1 - y0) / l, up = -(d1 - d0) / l;
        quad(b, [[a[0], y0, a[1]], [c[0], y0, c[1]], [e[0], y1, e[1]], [f[0], y1, f[1]]], [N[0] * out, up, N[1] * out], [[run / 1.6, y0 / 1.6], [(run + L) / 1.6, y0 / 1.6], [(run + L) / 1.6, y1 / 1.6], [run / 1.6, y1 / 1.6]], color, up > 0.7 ? [shadeTop, shadeTop, shadeTop, shadeTop] : null);
      }
      run += L;
    }
    if (!closed && prof.length > 2) for (const [i, s] of [[0, -1], [n - 1, 1]]) {
      const N = nor(Math.min(i, n - 2)), dir = [N[1] * s, 0, -N[0] * s];
      for (const t of THREE.ShapeUtils.triangulateShape(prof.map((q) => new THREE.Vector2(q[0], q[1])), [])) quad(b, t.map((v) => { const q = off(i, prof[v][0]); return [q[0], prof[v][1], q[1]]; }), dir, zero, color);
    }
  };
  // A parapet's inner face and its coping; the outer face belongs to the wall
  const parapet = (path, roof, top, coping, closed = false, inner = C.common, t = 0.26) => {
    sweep(path, [[-t, top], [-t, roof]], "common", inner, closed);
    sweep(path, [[0, top - 0.04], [0.05, top - 0.04], [0.05, top + 0.07], [-t - 0.05, top + 0.07], [-t - 0.05, top - 0.04], [-t, top - 0.04]], "plain", coping, closed);
  };
  // A front's shaped parapet, above y0: `line` is its top edge [u, y], left to right
  const crest = (F, line, y0, o) => {
    const { b = "face", color, coping, t = 0.3, cap = 0.09, lip = 0.05, end = y0 } = o, N = [F.nx, 0, F.nz], M = [-F.nx, 0, -F.nz], uv = (u, y) => [u / 1.6, y / 1.6];
    for (let i = 0; i + 1 < line.length; i++) {
      const [a, p] = line[i], [c, q] = line[i + 1], l = Math.hypot(c - a, q - p), up = (c - a) / l, su = -(q - p) / l, K = [F.ux * su, up, F.uz * su];
      if (c - a > 1e-3) {
        quad(b, [F.at(a, y0), F.at(c, y0), F.at(c, q), F.at(a, p)], N, [uv(a, y0), uv(c, y0), uv(c, q), uv(a, p)], color, [0.96, 0.96, 0.9, 0.9]);
        quad("common", [F.at(a, y0, -t), F.at(c, y0, -t), F.at(c, q, -t), F.at(a, p, -t)], M, [uv(a, y0), uv(c, y0), uv(c, q), uv(a, p)], C.common);
      }
      const A = (d, h) => F.at(a + su * h, p + up * h, d), B = (d, h) => F.at(c + su * h, q + up * h, d);
      quad("plain", [A(lip, cap), B(lip, cap), B(-t - lip, cap), A(-t - lip, cap)], K, zero, coping);
      quad("plain", [A(lip, -0.02), B(lip, -0.02), B(lip, cap), A(lip, cap)], N, zero, coping); quad("plain", [A(-t - lip, -0.02), B(-t - lip, -0.02), B(-t - lip, cap), A(-t - lip, cap)], M, zero, coping);
    }
    for (const [i, s] of [[0, -1], [line.length - 1, 1]]) { const [u, y] = line[i]; if (y > end) quad(b, [F.at(u, end), F.at(u, end, -t), F.at(u, y, -t), F.at(u, y)], [F.ux * s, 0, F.uz * s], [uv(0, end), uv(t, end), uv(t, y), uv(0, y)], color); }
  };
  const flat = (pts, y, b, color, up = 1, scale = 6) => { const v = pts.map((p) => new THREE.Vector2(p[0], p[1])); for (const t of THREE.ShapeUtils.triangulateShape(v, [])) quad(b, t.map((i) => [pts[i][0], y, -pts[i][1]]), [0, up, 0], t.map((i) => [pts[i][0] / scale, pts[i][1] / scale]), color); };

  /* ---- a building: its outline (clockwise), and what differs from a plain common-brick wall, edge by edge ---- */
  const H = (t, u0, u1, y0, y1, o = {}) => ({ t, u0, u1, y0, y1, ...o });
  const building = ({ ring, roof, top, coping = C.clay, roofCol = C.roofGray, edges = {}, side = {}, gone = [], crested = [] }) => {
    const n = ring.length, F = ring.map((p, i) => frame(ring[(i + 1) % n], p));
    flat(ring, roof, "roof", roofCol);
    F.forEach((f, i) => { const e = edges[i] || {}; if (gone.includes(i) || e.skip) return;
      const up = crested.includes(i) ? roof : top;
      if (!e.base) return wall(f, e.y0 || 0, up, { ...side, ...e });
      wall(f, 0, e.base, { b: "plain", color: C.black, soot: 99, holes: e.holes.filter((h) => h.y0 < e.base) }); wall(f, e.base, up, { ...side, ...e, holes: e.holes.filter((h) => h.y0 >= e.base) });
    });
    // the parapet runs: every edge but the missing and the crested ones, seen left to right (so against the ring's order)
    const open = (i) => gone.includes(i) || crested.includes(i), start = F.findIndex((_, i) => open(i));
    if (start < 0) parapet([...ring].reverse(), roof, top, coping, true, side.color);
    else { let run = null; for (let k = 1; k <= n; k++) { const i = (start - k + 2 * n) % n; if (open(i)) { if (run) parapet(run, roof, top, coping, false, side.color); run = null; } else { run ||= [ring[(i + 1) % n]]; run.push(ring[i]); } } if (run) parapet(run, roof, top, coping, false, side.color); }
    return F;
  };
  const rows = (list, floors, o = {}) => floors.flatMap(([y0, y1]) => list.map(([u0, u1, x]) => H("sash", u0, u1, y0, y1, { ...o, ...x })));
  const trims = (F, holes, sillCol, lintCol) => holes.forEach((h) => { sill(F, h, sillCol); if (lintCol) lintel(F, h, lintCol); });
  const pipe = (F, u, y1, color = C.metal) => { box(F, u - 0.05, u + 0.05, 0.1, y1, 0.02, 0.12, color); box(F, u - 0.13, u + 0.13, y1 - 0.25, y1, 0.02, 0.2, color); };
  const patch = (F, u0, u1, y0, y1, color) => quad("common", [F.at(u0, y0, 0.02), F.at(u1, y0, 0.02), F.at(u1, y1, 0.02), F.at(u0, y1, 0.02)], [F.nx, 0, F.nz], [[u0 / 1.6 + 0.3, y0 / 1.6], [u1 / 1.6 + 0.3, y0 / 1.6], [u1 / 1.6 + 0.3, y1 / 1.6], [u0 / 1.6 + 0.3, y1 / 1.6]], color);

  /* ---- roof things ---- */
  const ac = (e, n, y, s = 1, spin = 0) => { block(e, n, y, 1.25 * s, 1.0 * s, 0.14, C.iron, spin); block(e, n, y + 0.14, 1.15 * s, 0.9 * s, 0.85 * s, "#a3a79f", spin); can(e, n, y + 0.14 + 0.85 * s, 0.34 * s, 0.06, C.iron); };
  const vent = (e, n, y, r = 0.16, h = 0.6) => { can(e, n, y, r * 0.7, h, C.metal); can(e, n, y + h, r * 1.25, 0.16, "#8f9493"); };
  const chimney = (e, n, y, w = 0.7, h = 1.6, color = C.common) => { block(e, n, y, w, w, h, color); block(e, n, y + h, w + 0.12, w + 0.12, 0.12, C.stone); };
  const hatch = (e, n, y, w, d, h = 0.35, top = "#8d999c") => { block(e, n, y, w, d, h, C.metal); block(e, n, y + h, w - 0.2, d - 0.2, 0.05, top); };

  /* ---- cloth, iron and porches ---- */
  const awning = (F, u0, u1, y1, y0, out, colors, val = 0.22) => {
    const n = colors.length > 1 ? Math.max(5, Math.round((u1 - u0) / 0.2) | 1) : Math.max(1, Math.round((u1 - u0) / 3)), l = Math.hypot(out, y1 - y0), K = [F.nx * (y1 - y0) / l, out / l, F.nz * (y1 - y0) / l];
    for (let i = 0; i < n; i++) {
      const a = u0 + (u1 - u0) * i / n, c = u0 + (u1 - u0) * (i + 1) / n, k = colors[i % colors.length];
      quad("cloth", [F.at(a, y1, 0.03), F.at(c, y1, 0.03), F.at(c, y0, out), F.at(a, y0, out)], K, zero, k, [0.88, 0.88, 1, 1]);
      quad("cloth", [F.at(a, y0, out), F.at(c, y0, out), F.at(c, y0 - val, out), F.at(a, y0 - val, out)], [F.nx, 0, F.nz], zero, k, [0.95, 0.95, 0.86, 0.86]);
    }
    for (const [u, s] of [[u0, -1], [u1, 1]]) quad("cloth", [F.at(u, y1, 0.03), F.at(u, y0, out), F.at(u, y0, 0.03)], [F.ux * s, 0, F.uz * s], zero, colors[0]);
  };
  const fence = (a, b, h = 1.5, gap = 0.16, y = 0) => {
    const F = frame(a, b), n = Math.max(2, Math.round(F.L / gap));
    for (let i = 0; i <= n; i++) { const u = F.L * i / n, post = i % 12 === 0 || i === n; box(F, u - (post ? 0.03 : 0.011), u + (post ? 0.03 : 0.011), y, y + h + (post ? 0.08 : 0), post ? -0.03 : -0.011, post ? 0.03 : 0.011, C.iron); }
    for (const k of [0.14, h - 0.12]) box(F, 0, F.L, y + k - 0.018, y + k + 0.018, -0.022, 0.022, C.iron);
  };
  // Gray wooden back porch against wall F: a deck per upper floor, posts, rails and a flight of steps between
  const porch = (F, u0, u1, decks, dep = 2.2) => {
    const topY = decks[decks.length - 1] + 1.05;
    for (const u of [u0 + 0.08, (u0 + u1) / 2, u1 - 0.08]) box(F, u - 0.07, u + 0.07, 0, topY, dep - 0.14, dep, C.wood);
    decks.forEach((y, k) => {
      box(F, u0, u1, y - 0.16, y, 0.02, dep + 0.05, C.wood);
      for (const r of [0.5, 1.0]) box(F, u0 + 0.02, u1 - 0.02, y + r - 0.04, y + r + 0.04, dep - 0.11, dep - 0.04, C.wood);
      const lo = k ? decks[k - 1] : 0, st = 9, w = (u1 - u0 - 0.5) / st;
      for (let s = 0; s < st; s++) { const u = k % 2 ? u1 - 0.25 - (s + 1) * w : u0 + 0.25 + s * w; box(F, u, u + w, lo + (y - lo) * s / st - (s ? 0.03 : 0), lo + (y - lo) * (s + 1) / st, dep + 0.03, dep + 0.95, C.wood); }
      for (const u of [u0 + 0.1, u1 - 0.1]) box(F, u - 0.05, u + 0.05, k ? lo - 0.2 : 0, y, dep + 0.95, dep + 1.05, C.wood);
    });
  };

  /* ==== 1-3. 2601-2607 N Milwaukee and 2623-2629 N Kedzie: one family, joined at the street ==== */
  {
    const Y = 11.4, TOP = 12.25, ring = [...W2601, ...W2623.slice(1)], O = { b: "face", color: C.orange, soot: 10.5 }, f = C.redFrame, up = [[4.95, 6.7], [8.25, 10.0]];
    const one = (a, b, o = {}) => rows([[a, b, o]], up, { f });
    const e = {}; const trimmed = {};
    // the Milwaukee front: eleven windows a floor; three shops below, behind the awning
    const mil = [1.8, 5.0, 8.2, 11.1, 12.9, 15.7, 19.1, 21.6, 23.4, 25.8, 28.9].map((u) => [u - 0.5, u + 0.5]);
    trimmed[9] = rows(mil, up, { f });
    e[9] = { ...O, base: 3.45, holes: [...trimmed[9], ...[[0.5, 9.8, 1.1], [10.6, 20.0, 1.1], [20.8, 30.4, 1.1]].map(([a, b]) => H("shop", a, b, 0.04, 3.15, { panes: 5, doors: [[(a + b) / 2 - 0.55, (a + b) / 2 + 0.55]] }))] };
    trimmed[10] = rows([[1.35, 2.4], [4.1, 5.15]], up, { f }); e[10] = { ...O, base: 3.45, holes: [...trimmed[10], H("shop", 0.35, 5.9, 0.04, 3.15, { panes: 4 })] };
    e[11] = { ...O, base: 3.45, holes: [...one(0.5, 1.3), H("shop", 0.3, 1.55, 0.04, 3.0, { panes: 1, doors: [[0.3, 1.55]] })] };
    trimmed[12] = rows([[1.25, 2.3]], up, { f }); e[12] = { ...O, base: 3.45, holes: [...trimmed[12], H("shop", 0.1, 3.0, 0.04, 3.15, { panes: 2 })] };
    e[13] = { ...O, y0: 3.7, holes: one(0.35, 1.0) }; trimmed[14] = rows([[0.28, 1.31]], up, { f }); e[14] = { ...O, y0: 3.7, holes: trimmed[14] }; e[15] = { ...O, y0: 3.7, holes: one(0.35, 1.0) }; e[16] = O;
    // the court: three floors of windows each side and at the back
    const court = [[4.75, 6.4], [8.15, 9.8]], low = [[1.2, 2.9]];
    const cs = rows([[1.6, 2.5], [5.0, 5.9], [8.4, 9.3], [11.2, 12.1]], [...low, ...court], { f }), cn = rows([[1.0, 1.9], [4.0, 4.9], [7.4, 8.3], [10.6, 11.5]], [...low, ...court], { f });
    e[17] = { ...O, holes: cs }; e[19] = { ...O, holes: cn }; const cb = [...rows([[0.3, 1.2], [1.8, 2.7]], court, { f }), H("door", 1.0, 2.0, 0.04, 2.5, { f: C.oxblood })]; e[18] = { ...O, color: "#c19a72", holes: cb };
    e[20] = { ...O, y0: 3.7, holes: one(0.42, 1.12) }; trimmed[21] = rows([[0.42, 1.48]], up, { f }); e[21] = { ...O, y0: 3.7, holes: trimmed[21] }; e[22] = { ...O, y0: 3.7, holes: one(0.35, 1.05) };
    trimmed[23] = rows([[1.2, 2.25]], up, { f }); e[23] = { ...O, holes: [...trimmed[23], H("shop", 0.55, 3.42, 0.04, 3.15, { panes: 2, doors: [[2.35, 3.42]] })] };
    // the long common-brick north wall, the lightwell, and the alley side
    const nw = rows([[1.6, 2.7], [4.6, 5.5], [6.9, 7.7], [8.8, 9.6], [11.6, 12.5], [14.2, 15.1], [18.0, 19.3]], up, { f }); e[24] = { holes: nw, soot: TOP };
    const alley = (L) => rows([[L / 2 - 0.5, L / 2 + 0.5]], [[1.5, 2.9], ...court], { f: C.whiteFrame });
    for (const [i, L] of [[25, 3.3], [27, 3.25], [29, 3.53], [31, 2.88], [33, 3.7]]) e[i] = { holes: alley(L) };
    e[2] = { holes: rows([[0.8, 1.7], [3.6, 4.5]], [[1.5, 2.9], ...court]) }; e[5] = { ...O, holes: rows([[1.0, 2.0], [3.1, 4.1], [5.2, 6.2]], [[1.5, 2.9], ...court], { f }) };
    e[7] = { ...O, holes: rows([[1.9, 2.95]], [[1.5, 2.9], ...up], { f }) }; trimmed[8] = rows([[1.0, 2.0], [3.8, 4.8]], up, { f }); e[8] = { ...O, holes: [...trimmed[8], H("sash", 1.0, 2.0, 1.3, 2.9, { f }), H("door", 3.8, 4.8, 0.04, 2.5, { f: C.oxblood })] };
    for (const i of [3, 4, 6]) e[i] = O;
    e[1] = { holes: rows([[4, 4.9], [9, 9.9], [13.5, 14.4]], court) }; e[34] = { holes: rows([[3, 3.9], [7, 7.9], [12, 12.9]], court) };
    const F = building({ ring, roof: Y, top: TOP, coping: "#a58d70", roofCol: "#a3a19c", edges: e, side: { color: C.common } });
    for (const [i, hs] of Object.entries(trimmed)) hs.forEach((h) => surround(F[i], h, C.glazed));
    for (const i of [11, 13, 15, 20, 22, 7, 5]) e[i].holes.filter((h) => h.t === "sash").forEach((h) => sill(F[i], h, C.glazed));
    trims(F[17], cs, C.stone); trims(F[19], cn, C.stone); trims(F[18], cb.slice(0, 4), C.stone); trims(F[24], nw, C.stone, C.clay); for (const i of [25, 27, 29, 31, 33, 2, 1, 34]) trims(F[i], e[i].holes, C.stone);
    // the ground floor under the overhanging bays
    const S = ring[12 + 1], G1 = frame([64.61, -30.59], S), G2 = frame([64.65, -23.47], [64.76, -26.99]);
    wall(G1, 0, 3.7, { b: "plain", color: C.black, soot: 99, holes: [H("shop", 0.35, 3.05, 0.04, 3.15, { panes: 2 })] }); wall(G2, 0, 3.7, { ...O, soot: 9, holes: [H("shop", 0.08, 2.75, 0.04, 3.15, { panes: 2 })] });
    flat([ring[13], ring[14], ring[15], ring[16]], 3.7, "plain", C.black, -1); flat([ring[20], ring[21], ring[22], ring[23]], 3.7, "plain", C.black, -1);
    // the cornices: dark iron over the shops, pale stone with garlands under the parapet
    const pathS = [[67.4, -30.113], ring[17], ring[16], ring[15], ring[14], ring[13], ring[12], ring[11], ring[10], ring[9], [89.4, -62.07]], pathN = [[66.6, -19.952], ring[24], ring[23], ring[22], ring[21], ring[20], [66.6, -26.996]];
    for (const p of [pathS, pathN]) {
      sweep(p, [[0, 3.42], [0.1, 3.42], [0.12, 3.72], [0.32, 3.8], [0.34, 3.96], [0, 4.02]], "plain", C.iron);
      sweep(p, [[0, 10.38], [0.06, 10.38], [0.07, 10.62], [0, 10.62]], "plain", C.glazed);
      sweep(p, [[0, 11.02], [0.14, 11.02], [0.34, 11.16], [0.36, 11.3], [0, 11.36]], "plain", C.glazed);
      for (let i = 0; i + 1 < p.length; i++) {                      // brackets, with a garland between each pair
        const f2 = frame(p[i], p[i + 1]), n = Math.max(1, Math.round(f2.L / 0.72)), w = f2.L / n; if (f2.L < 0.6) continue;
        for (let k = 0; k < n; k++) { const m = (k + 0.5) * w; box(f2, m - 0.07, m + 0.07, 10.74, 11.05, -0.02, 0.2, C.glazed); if (k + 1 < n) put("swag", f2.at(m + w / 2, 10.98, 0.05), f2.spin, [w * 0.42, 0.26, 0.5], C.glazed); }
      }
    }
    // little iron balconies on the shop cornice
    for (const [i, a, b] of [[23, 0.7, 3.2], [12, 0.6, 3.1], [15, 0.1, 1.2], [11, 0.15, 1.65]]) { const f3 = F[i], g = f3.at(a, 0, 0.27), h = f3.at(b, 0, 0.27); fence([g[0], -g[2]], [h[0], -h[2]], 0.75, 0.16, 4.0); }
    // item 2: the maroon awning, on the south wing and round the corner
    awning(G1, 0.15, G1.L + 0.02, 3.42, 2.78, 1.15, [C.maroon]); awning(F[12], 0, 3.1, 3.4, 2.76, 1.1, [C.maroon]); awning(F[10], 0.15, 6.1, 3.42, 2.78, 1.15, [C.maroon]); awning(F[9], 0.4, 30.5, 3.42, 2.78, 1.0, [C.maroon]);
    // the terrace: a dark frame, planters with grasses, a low rail, tables with red chairs
    const tw = 60.45, ts = -43.6, tn = -31.4;
    quad("plain", [[60.2, 0.05, 43.85], [63.52, 0.05, 43.85], [63.52, 0.05, 31.1], [60.2, 0.05, 31.1]], [0, 1, 0], zero, C.walk); sweep([[60.2, -31.1], [60.2, -43.85], [63.5, -43.85]], [[0, 0], [0, 0.05]], "plain", C.walk); sweep([[63.5, -31.1], [60.2, -31.1]], [[0, 0], [0, 0.05]], "plain", C.walk);
    for (let i = 0; i <= 4; i++) { const n = tn + (ts - tn) * i / 4; block(tw, n, 0.05, 0.12, 0.12, 2.5, C.iron); block(61.38, n, 2.55, 1.74, 0.1, 0.12, C.iron); }
    block(tw, (ts + tn) / 2, 2.55, 0.14, tn - ts + 0.1, 0.16, C.iron);
    for (let i = 0; i < 8; i++) { const n = tn - 0.85 - i * 1.5; block(tw, n, 0.05, 0.46, 1.34, 0.56, C.black); for (let k = 0; k < 4; k++) put("bush", [tw + (rnd() - 0.5) * 0.12, 0.78, -n - 0.48 + k * 0.32], rnd() * 6, [0.2, 0.3 + rnd() * 0.14, 0.2], some(["#a8956a", "#96875c", "#8a8a58", "#b09c74"]), 0.08); }
    for (const n of [tn, ts]) for (const e2 of [61.35, 62.55]) { if (n === tn && e2 > 62) continue; block(e2, n, 0.05, 1.1, 0.42, 0.56, C.black); for (let k = 0; k < 3; k++) put("bush", [e2 - 0.36 + k * 0.36, 0.76, -n], rnd() * 6, [0.19, 0.3, 0.19], "#9c8c60", 0.1); }
    for (let i = 0; i < 6; i++) { const n = -32.9 - i * 1.85, e2 = 61.75; can(e2, n, 0.78, 0.36, 0.04, "#6f665a"); can(e2, n, 0.05, 0.04, 0.74, C.iron); can(e2, n, 0.05, 0.2, 0.03, C.iron); for (const s of [-1, 1]) { block(e2, n + s * 0.62, 0.48, 0.4, 0.4, 0.04, "#9b4a42"); block(e2, n + s * 0.81, 0.52, 0.4, 0.04, 0.42, "#9b4a42"); for (const q of [-0.17, 0.17]) block(e2 + q, n + s * 0.62, 0.05, 0.035, 0.36, 0.43, "#9b4a42"); } }
    // the court's floor
    flat([ring[17], ring[18], ring[19], ring[20]], 0.03, "plain", C.walk);
    // roof: chimneys, skylights, the dark lightwell, units (item 11)
    chimney(86.6, -36.0, Y, 1.1, 3.0); chimney(79.5, -32, Y, 0.8, 1.6); hatch(77.5, -47.5, Y, 2.6, 1.7, 0.3, "#5a5e60"); hatch(81.5, -52.5, Y, 2.0, 1.0); hatch(72, -43, Y, 1.6, 1.0); hatch(74, -23.2, Y, 1.8, 1.0);
    ac(80.5, -43.2, Y); ac(83.0, -43.0, Y, 0.9); ac(70, -24.5, Y, 0.9); ac(84, -25, Y); vent(76.2, -41.3, Y, 0.5, 1.0); vent(84, -34, Y, 0.35, 0.9);
    [[68, -41], [70, -46], [79, -56], [86, -58], [88, -50], [67, -22], [72, -21.5], [81, -22], [86, -28.5], [69, -34.5], [82, -36]].forEach(([a, b]) => vent(a, b, Y, 0.1, 0.55));
    block(74, -30.5, Y, 8, 0.12, 0.14, C.metal);
    pipe(F[24], 12.9, 10.8); pipe(F[24], 21.8, 10.8); pipe(F[2], 2.6, 10.8); patch(F[24], 15.6, 17.4, 5.3, 7.5, C.commonDark); patch(F[24], 3.1, 4.1, 1.0, 4.2, "#b49c7a"); patch(F[24], 8.2, 11.0, 0.8, 2.6, C.commonDark);
    porch(F[33], 0.2, 3.5, [3.9, 7.2]); porch(F[25], 0.1, 3.2, [3.9, 7.2]); porch(F[2], 0.2, 3.4, [3.9, 7.2]);
  }

  /* ==== 4. 2631 N Kedzie: pinkish corner bay over a dark shop ==== */
  {
    const Y = 7.9, TOP = 8.55, r = W2631, t = { b: "face", color: C.tan31, soot: 7.35 }, p = { b: "face", color: C.pink, soot: 7.35 }, f = "#8a7d72", w = [[4.5, 6.35]];
    const e = { 0: { ...t, y0: 3.45, holes: [H("blind", 0.32, 1.15, 4.7, 6.7, { color: "#a88f62" })] }, 1: { ...p, y0: 3.45, holes: rows([[0.55, 1.55]], w, { f }) }, 2: { ...p, y0: 3.45, holes: rows([[0.27, 1.13]], w, { f }) },
      3: { ...t, holes: [...rows([[0.95, 2.1]], [[4.35, 6.35]], { f }), H("door", 0.55, 1.45, 0.04, 2.5, { r: 0.35 }), H("door", 1.95, 3.0, 0.04, 2.9, { r: 0.9, glazed: false, jamb: C.black })] },
      4: { holes: rows([[3.0, 3.8], [6.6, 7.5], [9.4, 10.3], [13.2, 14.1]], [[4.6, 6.3]], { f: C.whiteFrame }), soot: TOP }, 5: { holes: rows([[1.0, 1.9], [4.6, 5.5]], [[1.3, 2.8], [4.6, 6.2]]) }, 6: { skip: true } };
    const F = building({ ring: r, roof: Y, top: TOP, coping: "#a49a88", roofCol: "#a09c96", edges: e });
    const S = F[6]; wall(S, 0, TOP, { u0: 1.1 }); wall(S, 3.45, TOP, { u1: 1.1 });
    const a = frame(r[3], [63.15, -13.7]), b = frame([63.15, -13.7], [64.32, -15.03]);
    wall(a, 0, 3.45, { b: "plain", color: C.black, holes: [H("shop", 0.12, 2.42, 0.04, 3.0, { panes: 2, trans: 0.5 })] }); wall(b, 0, 3.45, { b: "plain", color: C.black, holes: [H("shop", 0.12, 1.3, 0.04, 3.0, { panes: 1, trans: 0.5 })] });
    box(b, 1.38, 1.74, 0, 3.4, -0.02, 0.04, C.tan31); box(b, 1.36, 1.76, 2.95, 3.12, -0.01, 0.07, C.stone);
    flat([r[0], r[1], r[2], r[3], [63.15, -13.7], [64.32, -15.03]], 3.45, "plain", C.black, -1);
    sweep([[64.3, -8.0], r[4], r[3], r[2], r[1], r[0], [64.6, -15.025]], [[0, 3.42], [0.07, 3.42], [0.09, 3.8], [0, 3.84]], "plain", C.black);
    sweep([[64.3, -8.0], r[4], r[3], r[2], r[1], r[0], [64.6, -15.025]], [[0, 7.3], [0.08, 7.3], [0.12, 7.55], [0.32, 7.75], [0.34, 7.9], [0, 7.98]], "plain", C.cream);
    [e[1].holes[0]].forEach((h) => sill(F[1], h, C.stone)); sill(F[2], e[2].holes[0], C.stone); sill(F[3], e[3].holes[0], C.stone); lintel(F[3], e[3].holes[0], C.stone); trims(F[4], e[4].holes, C.stone, C.clay); trims(F[5], e[5].holes, C.stone);
    box(F[0], 0.18, 1.3, 6.72, 6.92, -0.02, 0.04, C.stone); box(F[0], 0.24, 1.23, 4.56, 4.7, -0.02, 0.05, C.stone);
    // rough bands in the pink stone facing
    for (const [f2, L] of [[F[1], F[1].L], [F[2], F[2].L]]) for (let y = 3.98; y < 7.2; y += 0.42) { const hit = y > 4.25 && y < 6.45; if (hit) { box(f2, 0.04, f2 === F[1] ? 0.4 : 0.14, y, y + 0.2, -0.01, 0.03, "#c49c86", 0.1); box(f2, L - (f2 === F[1] ? 0.4 : 0.14), L - 0.04, y, y + 0.2, -0.01, 0.03, "#ae7d69", 0.1); } else box(f2, 0.04, L - 0.04, y, y + 0.2, -0.01, 0.03, "#c09480", 0.1); }
    // the bay's small shingled cap, leaning on the parapet
    { const base = [[63.6, -14.9], [61.95, -14.2], [61.85, -11.9], [63.5, -10.8]], tip = [63.75, 9.05, 12.95]; const P3 = base.map(([x, n]) => [x, 8.0, -n]); for (let i = 0; i < 3; i++) { const A = P3[i], B = P3[i + 1], v = [(A[0] + B[0]) / 2 - 63.8, 0, (A[2] + B[2]) / 2 - 12.95], l = Math.hypot(v[0], v[2]); quad("plain", [A, B, tip], [v[0] / l * 0.5, 0.86, v[2] / l * 0.5], zero, "#8d857a", [0.92, 0.92, 1.05]); } }
    chimney(76, -9, Y); ac(74.5, -13, Y, 0.9); vent(68, -10, Y); vent(71, -13.4, Y, 0.1); hatch(70, -11, Y, 1.2, 0.9);
    pipe(F[4], 8.4, 7.6); pipe(S, 9.0, 7.6); patch(S, 3.0, 6.2, 0.6, 3.2, "#b39c7c"); patch(S, 10.5, 12.6, 4.2, 6.3, C.commonDark); porch(F[5], 0.4, 4.3, [3.9]);
  }

  /* ==== 5. 2635 N Kedzie: full-height angled bay, dark red cornice, steps up to the door ==== */
  {
    const Y = 8.6, TOP = 9.3, r = W2635, o = { b: "face", color: C.buff35, soot: 7.75 }, f = C.darkFrame, lo = [1.35, 3.55], hi = [5.1, 7.15], w = [lo, hi];
    const front = [H("sash", 0.35, 2.55, lo[0], lo[1], { f, cols: 2, split: 0.7 }), H("sash", 0.35, 2.55, hi[0], hi[1], { f, cols: 2, split: 0.7 })];
    const e = { 3: { ...o, holes: rows([[0.4, 1.25]], w, { f }) }, 4: { ...o, holes: front }, 5: { ...o, holes: rows([[0.28, 1.2]], w, { f }) }, 6: { ...o, holes: [H("door", 0.75, 1.8, 1.0, 3.45, { f: C.black }), H("sash", 0.7, 1.75, hi[0], hi[1], { f })] },
      2: { holes: rows([[2.2, 3.1]], w), soot: TOP }, 0: { holes: rows([[0.5, 1.4]], w) }, 7: { y0: 7.7 }, 8: { holes: rows([[4, 4.9], [8, 8.9]], [hi]) }, 9: { holes: rows([[1.2, 2.1], [4.8, 5.7]], w) }, 10: { holes: rows([[2.5, 3.4], [5, 5.9]], w) } };
    const F = building({ ring: r, roof: Y, top: TOP, coping: "#a07a5a", roofCol: C.roofDark, edges: e });
    const path = [r[7], r[6], r[5], r[4], r[3], [68.6, -3.22]];
    sweep(path, [[0, 7.7], [0.07, 7.7], [0.09, 8.0], [0.2, 8.06], [0.22, 8.3], [0.42, 8.42], [0.44, 8.58], [0, 8.66]], "plain", C.oxblood);
    for (const y of [0.98, 3.72, 4.86]) sweep(path, [[0, y], [0.05, y], [0.05, y + 0.18], [0, y + 0.2]], "plain", C.stone);
    for (const y of [7.32, 3.62]) box(F[4], 0.2, 2.7, y - 0.1, y + 0.06, -0.02, 0.045, C.stone);
    box(F[4], 0.1, 2.8, 4.12, 4.66, -0.02, 0.09, C.black);           // the blank sign board
    for (const i of [0, 2, 8, 9, 10]) trims(F[i], e[i].holes, C.stone, C.clay);
    for (let s = 0; s < 6; s++) box(F[6], 0.5, 2.05, 0, 0.16 * (6 - s), 0.3 * s + (s ? 0 : 0.02), 0.3 * (s + 1), C.stone, 0.01);  // front steps
    for (const u of [0.46, 2.09]) { box(F[6], u - 0.02, u + 0.02, 0, 1.9, 0.08, 0.12, C.iron); box(F[6], u - 0.02, u + 0.02, 0, 1.0, 1.74, 1.78, C.iron); for (let k = 0; k < 6; k++) box(F[6], u - 0.02, u + 0.02, 1.8 - k * 0.15, 1.86 - k * 0.15, 0.12 + k * 0.28, 0.4 + k * 0.28, C.iron); }
    flat([[62.7, -7.95], [62.7, 3.98], [66.25, 3.9], [66.39, 1.46], [65.17, 0.56], [65.3, -2.34], [66.67, -3.27], [71.08, -3.16], [72.13, -4.38], [74.11, -4.39], [75.03, -3.18], [81.9, -3.2], [79.9, -7.95]], 0.03, "plain", C.walk);
    fence([62.72, 3.9], [62.72, 2.6], 1.5); fence([62.72, 1.3], [62.72, -7.9], 1.5);
    chimney(76, 2.8, Y, 0.7, 1.4); ac(72, 0.5, Y); ac(77.5, -1.4, Y, 0.9); vent(69, 2, Y); vent(74, 0, Y, 0.1); hatch(79, 1.6, Y, 1.3, 1.1); pipe(F[2], 3.7, 8.2); porch(F[9], 0.4, 4.4, [4.0]); patch(F[2], 0.4, 1.7, 3.9, 4.8, C.commonDark);
  }

  /* ==== 6. 2639 N Kedzie: gray brick with pale bands ==== */
  {
    const Y = 7.7, r = [[62.75, 4.07], [62.52, 12.7], [79.5, 12.75], [79.5, 5.35], [70.5, 5.36], [70.53, 3.95], [66.26, 3.9]], f = C.darkFrame;
    const wl = H("sash", 1.65, 3.2, 4.65, 6.35, { f, cols: 2, split: 0.62 }), wr = H("sash", 5.25, 6.85, 4.65, 6.35, { f, cols: 2, split: 0.62 }), sh = H("shop", 2.15, 7.45, 0.04, 2.95, { panes: 5, doors: [[6.35, 7.45]], bulk: 1.0, bulkCol: C.gray39, trans: 0 }), dr = H("door", 0.72, 1.62, 0.04, 2.35, { f: "#7f8284", glazed: false });
    const e = { 0: { b: "face", color: C.tan39, holes: [wl, wr, sh, dr], soot: Y + 9 }, 1: { holes: rows([[5, 5.9], [11, 11.9]], [[4.6, 6.2]]), soot: 8.2 }, 2: { y0: 3.55, holes: rows([[1.5, 2.4], [4.8, 5.7]], [[4.7, 6.2]]) }, 3: { holes: rows([[3, 3.9]], [[4.6, 6.2]]) } };
    const F = building({ ring: r, roof: Y, top: 8.2, coping: C.clay, roofCol: C.roofSilver, edges: e, crested: [0], gone: [5] }), W = F[0];
    crest(W, [[0, 8.62], [W.L, 8.62]], Y, { color: C.gray39, coping: C.stone, cap: 0.14, end: 8.2 });
    // dark brick laid over the tan as its own 3 cm facing: the top field, the pier between the windows, over and beside the shop
    const g = (u0, u1, y0, y1) => { const N = [W.nx, 0, W.nz], uv = (u, y) => [u / 1.6, y / 1.6]; quad("face", [W.at(u0, y0, 0.03), W.at(u1, y0, 0.03), W.at(u1, y1, 0.03), W.at(u0, y1, 0.03)], N, [uv(u0, y0), uv(u1, y0), uv(u1, y1), uv(u0, y1)], C.gray39); };
    g(0.5, W.L - 0.5, 6.85, 8.6); g(3.48, 4.97, 4.5, 6.85); g(1.85, W.L - 0.85, 3.2, 3.75);
    const st = (u0, u1, y0, y1, d = 0.06) => box(W, u0, u1, y0, y1, -0.002, d, C.stone, 0.02);
    st(0.015, 0.5, 0, 8.6, 0.09); st(W.L - 0.5, W.L - 0.015, 0, 8.6, 0.09); st(0.5, 3.48, 6.6, 6.85); st(4.97, W.L - 0.5, 6.6, 6.85); st(3.22, 3.48, 4.5, 6.6); st(4.97, 5.23, 4.5, 6.6); st(1.4, 3.22, 4.5, 4.63, 0.09); st(5.23, 7.1, 4.5, 4.63, 0.09);
    st(1.85, W.L - 0.85, 2.97, 3.2); st(1.85, 2.13, 0, 2.97); st(7.47, 7.75, 0, 2.97); box(W, 1.7, W.L - 0.9, 3.78, 4.42, -0.02, 0.14, "#4a4b4c");
    for (let i = 0; i < 22; i++) box(W, 0.6 + i * 0.34, 0.86 + i * 0.34, 8.3, 8.4, 0.02, 0.07, "#737069", 0.08);
    trims(F[1], e[1].holes, C.stone, C.clay); trims(F[2], e[2].holes, C.stone); trims(F[3], e[3].holes, C.stone);
    building({ ring: [[79.5, 12.75], [94.74, 12.8], [94.84, 5.33], [79.5, 5.35]], roof: 3.55, top: 3.95, gone: [3], roofCol: C.roofGray, edges: { 1: { holes: [H("door", 1, 3.6, 0.04, 2.7, { f: "#8b8f90", glazed: false }), H("door", 5, 6, 0.04, 2.3, { glazed: false })] } }, side: { color: C.commonDark } });
    ac(72, 9, Y); ac(75.5, 10.4, Y, 1.1); vent(68, 7, Y); vent(70, 11, Y, 0.1); hatch(66, 9.5, Y, 1.2, 1); ac(84, 9, 3.55); vent(88, 8, 3.55, 0.25, 0.7); hatch(90.5, 10, 3.55, 1.6, 1.2); pipe(F[1], 9, 7.6); patch(F[1], 1.2, 3.8, 0.7, 2.9, C.commonDark);
  }

  /* ==== 7-8. 2641 and 2645 N Kedzie: the curved parapet and the stepped gable ==== */
  {
    const Y = 7.55, r = [...W2641.slice(0, 5), [66.35, 24.26], [62.32, 24.27], [62.19, 32.24], [68.68, 32.37], [69.17, 31.71], [78.59, 31.95], [78.56, 28.72], [78.55, 24.45], [70.76, 24.42], [69.53, 23.02], ...W2641.slice(6)];
    const a1 = H("sash", 1.55, 2.6, 4.6, 6.1, {}), a2 = H("sash", 4.55, 6.75, 4.55, 6.1, { cols: 3 });
    const shopA = H("shop", 2.15, 7.35, 0.04, 2.75, { panes: 4, doors: [[6.25, 7.35]], bulk: 0.7, bulkCol: C.whiteFrame, trans: 0 }), sideA = H("door", 0.55, 1.6, 0.04, 2.6, { f: C.black, glazed: false, r: 0.3 });
    const g = "#6f8f86", wf = C.whiteFrame, b1 = H("sash", 1.2, 2.5, 4.35, 6.55, { tint: g, split: 0.76 }), b2 = H("sash", 4.35, 6.95, 4.35, 6.55, { tint: g, split: 0.76, cols: 2 });
    const ground = [H("door", 0.55, 1.6, 0.04, 2.45, { f: wf }), H("shop", 2.25, 4.0, 0.04, 2.5, { f: wf, panes: 2, bulk: 0.25, trans: 0.4, r: 0.25 }), H("shop", 4.5, 6.35, 0.04, 2.5, { f: wf, panes: 2, bulk: 0.25, trans: 0.4, r: 0.25 }), H("shop", 6.65, 7.6, 0.04, 2.5, { f: wf, panes: 1, bulk: 0.25, trans: 0.4, r: 0.25 })];
    const sideW = rows([[3, 3.9], [6.6, 7.5]], [[4.6, 6.2]]);
    const e = { 2: { b: "face", color: C.tan41, holes: [a1, a2, shopA, sideA], soot: 6.95 }, 6: { b: "face", color: C.red45, holes: [b1, b2, ...ground], soot: 7.5 }, 1: { holes: rows([[3.6, 4.5]], [[4.6, 6.2]]) },
      17: { holes: sideW }, 4: { color: C.commonRed }, 5: { color: C.commonRed }, 9: { color: C.commonRed }, 10: { color: C.commonRed, holes: rows([[1, 1.9]], [[4.6, 6.2]]) }, 11: { y0: 3.9, color: C.commonRed, holes: rows([[1.6, 2.5]], [[4.8, 6.3]]) }, 12: { color: C.commonRed }, 13: { color: C.commonRed } };
    const F = building({ ring: r, roof: Y, top: 7.95, coping: C.clay, roofCol: C.roofSilver, edges: e, gone: [7], crested: [2, 6] }), A = F[2], B = F[6];
    for (const h of [e[1].holes, e[17].holes]) trims(h === e[1].holes ? F[1] : F[17], h, C.stone, C.clay); trims(F[10], e[10].holes, C.stone); trims(F[11], e[11].holes, C.stone);
    // 2641: a curve between two square shoulders, black-capped; the cornice on brackets; stone round the windows
    const curve = [[0, 8.12], [1.0, 8.12], [1.0, 7.98]]; for (let i = 0; i <= 12; i++) { const k = i / 12; curve.push([1.25 + k * 5.35, 8.0 + 0.62 * Math.sin(Math.PI * k) ** 1.3]); } curve.push([6.85, 7.98], [6.85, 8.12], [A.L, 8.12]);
    crest(A, curve, Y, { color: C.tan41, coping: C.black, end: 7.95 });
    const cor = [[0, 7.12], [0.08, 7.12], [0.12, 7.28], [0.36, 7.36], [0.38, 7.48], [0, 7.54]]; sweep([r[3], r[2]], cor, "plain", "#a3947c");
    for (const u of [0.35, 7.5]) { box(A, u - 0.13, u + 0.13, 6.72, 7.13, -0.02, 0.3, "#a3947c"); box(A, u - 0.1, u + 0.1, 6.5, 6.72, -0.02, 0.17, "#a3947c"); }
    for (let i = 0; i < 11; i++) box(A, 0.95 + i * 0.6, 1.07 + i * 0.6, 6.93, 7.12, -0.01, 0.07, "#a3947c");
    surround(A, a1, C.stone, 0.2); surround(A, a2, C.stone, 0.2); sweep([r[3], r[2]], [[0, 4.18], [0.07, 4.18], [0.07, 4.36], [0, 4.4]], "plain", C.stone);
    box(A, 2.0, 7.45, 2.77, 3.42, -0.02, 0.09, C.black); box(A, 0.5, 1.65, 2.62, 3.42, -0.02, 0.09, C.black); for (let i = 0; i < 18; i++) box(A, 2.12 + i * 0.3, 2.15 + i * 0.3, 2.8, 3.38, 0.08, 0.115, "#2f3032");
    for (const u of [0, 1.67, 7.47]) box(A, u, Math.min(A.L, u + 0.31 + (u ? 0.05 : 0.15)), 3.3, 3.46, -0.02, 0.06, C.stone); sweep([r[3], r[2]], [[0, 3.52], [0.05, 3.52], [0.05, 3.62], [0, 3.64]], "plain", "#ab9670");
    // 2645: shoulders, slopes and a flat middle; bands, checkered brick, toothed corners and window sides, the medallion
    crest(B, [[0, 8.75], [0.8, 8.75], [0.8, 8.45], [1.6, 8.45], [3.55, 9.02], [3.55, 9.3], [4.75, 9.3], [4.75, 9.02], [6.4, 8.45], [7.15, 8.45], [7.15, 8.75], [B.L, 8.75]], Y, { color: C.red45, coping: "#a08070", cap: 0.1, end: 7.95 });
    const pale = "#b09379"; for (const [y, h] of [[7.62, 0.13], [6.86, 0.1]]) sweep([r[7], r[6]], [[0, y], [0.05, y], [0.05, y + h], [0, y + h + 0.02]], "plain", pale);
    for (let i = 0; i < 26; i++) { const u = 0.12 + i * 0.3; box(B, u, u + 0.15, 7.04 + (i % 2) * 0.2, 7.24 + (i % 2) * 0.2, -0.01, 0.03, pale, 0.06); }
    for (let y = 0.3, k = 0; y < 6.7; y += 0.42, k++) for (const s of [0, 1]) { const w = k % 2 ? 0.28 : 0.46; if (y < 2.6) { if (w < 0.4) box(B, s ? B.L - 0.28 : 0.015, s ? B.L - 0.015 : 0.28, y, y + 0.21, -0.01, 0.03, pale, 0.05); } else box(B, s ? B.L - w : 0.015, s ? B.L - 0.015 : w, y, y + 0.21, -0.01, 0.03, pale, 0.05); }
    for (const h of [b1, b2]) { for (let y = h.y0, k = 0; y < h.y1 - 0.1; y += 0.28, k++) { const w = k % 2 ? 0.14 : 0.26; box(B, h.u0 - w, h.u0, y, y + 0.2, -0.002, 0.03, pale, 0.05); box(B, h.u1, h.u1 + w, y, y + 0.2, -0.002, 0.03, pale, 0.05); } box(B, h.u0 - 0.26, h.u1 + 0.26, h.y1 + 0.004, h.y1 + 0.16, -0.002, 0.04, pale); box(B, h.u0 - 0.3, h.u1 + 0.3, h.y0 - 0.14, h.y0, -0.002, 0.1, pale); }
    for (let k = 0; k < 16; k++) { const an = k / 16 * Math.PI * 2; put("box", B.at(4.15 + Math.cos(an) * 0.33, 8.5 + Math.sin(an) * 0.33, 0.02), B.spin, [k % 4 ? 0.11 : 0.17, k % 4 ? 0.11 : 0.17, 0.08], pale, 0.05); }
    for (const h of ground) box(B, h.u0 - 0.1, h.u1 + 0.1, h.y1, h.y1 + 0.13, -0.002, 0.05, pale);
    sweep([r[7], r[6]], [[0, 3.5], [0.03, 3.5], [0.03, 3.6], [0, 3.61]], "plain", pale); box(B, 2.4, 6.9, 3.0, 3.1, 0.0, 0.1, C.iron);
    building({ ring: [[78.55, 28.72], [85.98, 28.48], [86.17, 24.48], [78.55, 24.45]], roof: 3.9, top: 4.2, gone: [3], side: { color: C.commonRed }, edges: { 1: { holes: [H("door", 1.4, 2.4, 0.04, 2.3, { glazed: false })] } } });
    ac(68, 28, Y); ac(71, 29.8, Y, 1.1); ac(75, 27, Y); block(73, 28.6, Y, 3.4, 0.5, 0.5, C.metal); vent(66, 30, Y, 0.35, 0.8); vent(76.5, 30.5, Y, 0.3, 0.9); chimney(77, 25.3, Y); vent(65, 26, Y, 0.1); ac(82, 26.4, 3.9);
    for (const n of [25.6, 30.9]) block(63.0, n, 8.0, 0.4, 0.5, 0.72, C.iron);                // the floodlights behind the gable
    ac(70, 19.5, Y); vent(66, 18, Y); vent(73, 20.5, Y, 0.1); hatch(76, 18.4, Y, 1.3, 1.1); chimney(80, 21.3, Y); pipe(F[17], 9.0, 7.7); pipe(F[12], 5, 7.7); porch(F[16], 0.4, 4.4, [3.8]);
    // gangways between the fronts, with their gates
    flat([[62.6, 12.72], [62.5, 15.07], [70.86, 15.22], [70.83, 13.77], [75.41, 13.89], [75.36, 15.28], [82.6, 15.36], [82.6, 12.77]], 0.03, "plain", C.walk); fence([62.62, 14.98], [62.62, 12.8], 2.3, 0.14);
    flat([[62.34, 23.0], [62.34, 24.24], [66.32, 24.24], [67.4, 23.02]], 0.03, "plain", C.walk); fence([62.5, 24.16], [62.5, 23.09], 2.2, 0.14);
  }

  /* ==== 9. 2647-2651 N Kedzie: four floors, cream strips, battlements ==== */
  {
    const Y = 12.8, r = W2647, wf = C.whiteFrame, fl = [[4.35, 5.95], [7.2, 8.8], [10.05, 11.65]], pairs = [[2.72, 4.62], [8.2, 10.1], [13.68, 15.58]];
    const front = [...rows([[0.62, 1.32], [6.02, 6.92], [11.38, 12.28], [16.98, 17.68]], fl), ...rows(pairs, fl, { cols: 2 })];
    const shops = [H("shop", 1.0, 7.1, 0.04, 3.0, { panes: 5, doors: [[5.95, 7.1]] }), H("shop", 11.2, 17.3, 0.04, 3.0, { panes: 5, doors: [[11.2, 12.35]] }), H("door", 8.45, 9.85, 0.04, 2.6, { f: C.wood, r: 0.5 })];
    const four = [[1.2, 2.7], ...fl], back = [H("door", 8.4, 9.6, 0.04, 2.3, { glazed: false }), ...rows([[1.4, 3.2], [4.6, 5.6], [6.6, 7.6], [10.6, 11.6], [12.7, 13.7], [15.1, 16.9]], four)];
    const S1 = rows([[2, 3], [5.6, 7.2], [9.4, 10.4], [13, 14], [16.6, 18.2], [20, 21]], four), N1 = rows([[1.4, 2.4], [5, 6.6], [9, 10], [12.6, 14.2], [16.8, 17.8]], four);
    const e = { 0: { b: "face", color: C.tan47, holes: [...front, ...shops], soot: Y + 9 }, 3: { holes: N1 }, 9: { holes: S1 }, 5: { holes: rows([[2, 3], [6.5, 7.5]], four) }, 7: { holes: rows([[2, 3], [4.8, 5.8]], four) }, 6: { color: C.tan47, b: "face", holes: back }, 12: { y0: 7.5 } };
    const F = building({ ring: r, roof: Y, top: 13.45, coping: C.clay, roofCol: C.roofSilver, edges: e, crested: [0] }), W = F[0], L = W.L, cr = C.cream;
    front.forEach((h) => { box(W, h.u0 - 0.1, h.u1 + 0.1, h.y0 - 0.13, h.y0, -0.002, 0.08, cr); box(W, h.u0 - 0.06, h.u1 + 0.06, h.y1, h.y1 + 0.12, -0.002, 0.04, cr); });
    for (const i of [3, 9, 5, 7]) trims(F[i], e[i].holes, C.stone, C.clay); trims(F[6], back.slice(1), C.stone);
    // the skyline: a rounded tower at each end, a raised middle, small merlons between
    const arch = (a, b, y, h) => Array.from({ length: 9 }, (_, i) => [a + (b - a) * i / 8, y + h * Math.sin(Math.PI * i / 8)]);
    crest(W, [[0, 14.15], ...arch(0.35, 1.75, 14.15, 0.7), [2.1, 14.15], [2.1, 13.75], [5.05, 13.75], [5.05, 14.0], [5.75, 14.0], [5.75, 13.75], [7.55, 13.75], [7.55, 14.3], [8.0, 14.3], [8.0, 14.8], [10.3, 14.8], [10.3, 14.3], [10.75, 14.3], [10.75, 13.75], [12.55, 13.75], [12.55, 14.0], [13.25, 14.0], [13.25, 13.75], [L - 2.1, 13.75], [L - 2.1, 14.15], ...arch(L - 1.75, L - 0.35, 14.15, 0.7), [L, 14.15]], Y, { color: C.tan47, coping: cr, cap: 0.12, end: 13.45 });
    // the cream strips, with toothed edges, from the shop cornice to the skyline
    for (const [u, w, y1] of [[0.015, 0.285, 14.05], [1.75, 0.35, 14.05], [5.1, 0.6, 13.9], [7.3, 0.5, 14.2], [10.5, 0.5, 14.2], [12.6, 0.6, 13.9], [L - 2.1, 0.35, 14.05], [L - 0.3, 0.285, 14.05]]) {
      box(W, u, u + w, 3.95, y1, -0.01, 0.1, cr, 0.01);
      for (let y = 4.2, k = 0; y < 12; y += 0.36, k++) if (k % 2) { if (u > 0.1) box(W, u - 0.13, u, y, y + 0.3, -0.01, 0.06, cr, 0.05); if (u + w < L - 0.1) box(W, u + w, u + w + 0.13, y, y + 0.3, -0.01, 0.06, cr, 0.05); }
    }
    sweep([r[1], r[0]], [[0, 11.98], [0.13, 11.98], [0.16, 12.12], [0, 12.16]], "plain", cr);
    for (const [a, b, y1] of [[2.4, 4.9, 13.55], [5.95, 7.1, 13.55], [8.25, 10.05, 14.5], [11.2, 12.4, 13.55], [13.5, L - 2.4, 13.55], [0.5, 1.55, 14.1], [L - 1.55, L - 0.5, 14.1]]) { const n = Math.round((b - a) / 0.38); for (let i = 0; i < n; i++) { const u = a + (b - a) * (i + 0.5) / n; box(W, u - 0.09, u + 0.09, 12.3, y1, -0.01, 0.07, cr, 0.04); } }
    for (const [a, b] of [[2.72, 4.62], [6.02, 6.92], [8.2, 10.1], [11.38, 12.28], [13.68, 15.58]]) for (const y of [6.5, 9.35]) box(W, (a + b) / 2 - 0.22, (a + b) / 2 + 0.22, y, y + 0.22, -0.01, 0.05, cr);
    // cream ground floor: its cornice, piers and the arched middle door
    sweep([r[1], r[0]], [[0, 3.6], [0.1, 3.6], [0.14, 3.8], [0.26, 3.86], [0.28, 3.98], [0, 4.04]], "plain", cr);
    for (const [a, b] of [[0.015, 0.98], [7.12, 8.2], [10.1, 11.18], [17.32, L - 0.015]]) box(W, a, b, 0, 3.58, -0.01, 0.07, cr, 0.01); for (const [a, b] of [[0.98, 7.12], [11.18, 17.32]]) box(W, a, b, 3.02, 3.58, -0.01, 0.12, C.black);
    box(W, 8.2, 10.1, 3.05, 3.58, -0.01, 0.07, cr); for (let k = 0; k < 9; k++) { const an = Math.PI * (k + 0.5) / 9; put("box", W.at(9.15 + Math.cos(an) * 0.82, 2.62 + Math.sin(an) * 0.42, 0.05), W.spin, [0.3, 0.2, 0.14], cr, 0.05); } for (const u of [8.33, 9.97]) box(W, u - 0.12, u + 0.12, 0, 2.62, -0.01, 0.1, cr);
    awning(W, 1.0, 7.1, 3.3, 2.85, 0.9, [C.black]); awning(W, 11.2, 17.3, 3.3, 2.85, 0.9, ["#54565a"]);
    // roof
    { const p = [[68.4, 38.9], [68.4, 43.1], [72.2, 43.1], [72.2, 38.9]]; p.forEach((q, i) => wall(frame(p[(i + 1) % 4], q), Y, 15.9, { holes: i === 0 ? [H("sash", 1.6, 2.5, 13.8, 15)] : i === 2 ? [H("door", 1.5, 2.5, 12.9, 15, { glazed: false })] : [] })); flat(p, 15.9, "roof", C.roofGray); sweep([...p].reverse(), [[0, 15.82], [0.06, 15.82], [0.06, 15.98], [-0.2, 15.98], [-0.2, 15.9]], "plain", C.clay, true); }
    [[77, 38], [77, 45.5], [81.5, 38.4], [81.5, 45], [86, 38], [86, 45.4], [91, 37.5], [91, 46], [95.5, 42]].forEach(([a, b], i) => ac(a, b, Y, 0.8 + (i % 3) * 0.12)); [[66, 36], [66, 47], [75, 42], [79, 41.5], [84, 42], [88.5, 41.6], [93, 41.5], [97, 36.5], [97.5, 47]].forEach(([a, b]) => vent(a, b, Y, 0.12, 0.6)); chimney(83.8, 35.6, Y, 0.9, 1.9); hatch(74.8, 46.5, Y, 1.6, 1.2); block(84, 40, Y, 11, 0.1, 0.12, C.metal);
    pipe(F[9], 12, 13); pipe(F[3], 11.4, 13); patch(F[9], 14.5, 16.2, 3.2, 6.6, C.commonDark); patch(F[3], 6.9, 8.6, 6.2, 9.4, "#b49c7a");
    flat([[61.95, 50.55], [61.86, 51.95], [86, 51.85], [89.9, 50.6], [89.9, 49.03], [70.84, 49.08], [70.77, 50.54]], 0.03, "plain", C.walk); fence([62.05, 51.9], [62.05, 50.61], 2.2, 0.14);
  }

  /* ==== 10. 2653 (red brick) and 2657 N Kedzie (white over blue-gray, on the corner) ==== */
  {
    const Y = 7.75, TOP = 8.35, r = [[86.06, 51.9], [61.86, 52], [61.72, 59.64], [61.57, 68.86], [83.01, 68.86], [82.8, 60.06], [74.93, 60.03], [74.87, 60.92], [72.83, 60.87], [72.81, 59.97], [70.62, 59.88], [71.55, 58.69], [85.92, 58.76]];
    const f = C.darkFrame, r1 = H("sash", 1.65, 3.05, 4.55, 6.15, { f, blind: 1 }), r2 = H("sash", 4.95, 6.35, 4.55, 6.15, { f, blind: 1 }), rg = [H("door", 0.3, 1.3, 0.04, 2.75, { f: C.black, r: 0.35 }), H("shop", 2.05, 7.2, 0.04, 2.85, { f: C.black, panes: 5, doors: [[6.15, 7.2]], bulk: 0.55, trans: 0.4 })];
    const w1 = H("sash", 1.75, 3.05, 4.7, 5.95, { f, cols: 2 }), w2 = H("sash", 5.7, 7.0, 4.7, 5.95, { f, cols: 2 }), low = [H("shop", 1.45, 3.1, 1.0, 2.55, { f: C.black, panes: 1, bulk: 0.06, trans: 0, r: 0.2 }), H("shop", 4.0, 6.3, 1.0, 2.55, { f: C.black, panes: 2, bulk: 0.06, trans: 0, r: 0.2 }), H("door", 7.45, 8.45, 0.04, 2.5, { f: C.black, r: 0.4 })];
    const nHi = rows([[2, 3], [5.6, 6.6], [9.4, 10.4], [13.2, 14.2], [17.4, 18.7]], [[4.7, 5.95]], { f }), nLo = [H("shop", 16.8, 19.8, 1.0, 2.55, { f: C.black, panes: 2, bulk: 0.06, trans: 0, r: 0.2 }), H("shop", 12.4, 14.2, 1.0, 2.55, { f: C.black, panes: 1, bulk: 0.06, trans: 0, r: 0.2 }), H("door", 8.2, 9.2, 0.04, 2.4, { f: C.black, glazed: false }), H("door", 2.2, 3.2, 0.04, 2.4, { f: C.darkFrame, glazed: false })];
    const e = { 0: { holes: rows([[5, 5.9], [11, 11.9], [17, 17.9]], [[4.5, 6.1]]) }, 1: { b: "face", color: C.red53, holes: [r1, r2, ...rg] }, 2: { skip: true }, 3: { skip: true }, 4: { holes: rows([[2, 3], [5.5, 6.5]], [[4.6, 6.1]]) }, 12: { holes: [...rows([[1, 1.9], [4.4, 5.3]], [[4.6, 6.1]]), H("door", 2.9, 3.8, 0.04, 2.3, { glazed: false })] }, 11: { holes: rows([[5, 5.9]], [[4.6, 6.1]]) } };
    const F = building({ ring: r, roof: Y, top: TOP, coping: "#5f6163", roofCol: C.roofGray, edges: e }), A = F[1], W = F[2], N = F[3];
    for (const [w, hi, lo] of [[W, [w1, w2], low], [N, nHi, nLo]]) { wall(w, 0, 3.95, { b: "face", color: C.blue57, holes: lo, soot: 9 }); wall(w, 3.95, TOP, { b: "face", color: C.white57, holes: hi, wear: 0.45 }); hi.forEach((h) => sill(w, h, C.white57)); }
    sweep([r[4], r[3], r[2]], [[0, 3.86], [0.07, 3.86], [0.09, 4.08], [0, 4.12]], "plain", "#3f4752");
    for (const h of [w1, w2]) awning(W, h.u0 - 0.2, h.u1 + 0.2, 6.75, 5.95, 0.75, ["#5d7f88", C.white], 0.12); awning(W, 1.2, 6.6, 3.2, 2.75, 0.8, [C.white], 0.2); awning(N, 16.5, 20.1, 3.2, 2.75, 0.8, [C.white], 0.2);
    for (const u of [2.4, 4.6, 6.9]) { box(W, u - 0.02, u + 0.02, 3.62, 3.66, 0.02, 0.45, C.iron); put("cyl", W.at(u, 3.56, 0.45), 0, [0.13, 0.14, 0.13], C.iron); }
    box(W, 1.4, 6.4, 0.4, 0.46, 0.1, 0.5, C.wood); for (const u of [1.7, 3.9, 6.1]) box(W, u - 0.04, u + 0.04, 0, 0.4, 0.14, 0.46, C.wood);   // the bench under the windows
    for (const h of [r1, r2]) { sill(A, h, "#7d4436"); lintel(A, h, "#7a4132"); } box(A, 2.0, 7.25, 2.87, 3.05, -0.01, 0.05, "#7a4132"); for (let i = 0; i < 25; i++) box(A, 0.12 + i * 0.3, 0.32 + i * 0.3, 7.72, 7.82, -0.01, 0.035, "#9a5c4a", 0.08); sweep([r[2], r[1]], [[0, 7.5], [0.04, 7.5], [0.04, 7.58], [0, 7.6]], "plain", "#7a4132");
    box(frame([70.6, 59.88], [61.95, 59.64]), 0.0, 8.35, Y, 8.3, -0.1, 0.1, C.common);           // the wall between the two roofs
    for (const i of [0, 4, 11]) trims(F[i], e[i].holes, C.stone, C.clay); trims(F[12], e[12].holes.slice(0, 2), C.stone);
    // the busiest roof (item 11)
    ac(67.5, 66.8, Y, 1.1); ac(70, 63.2, Y, 1.25); ac(72.3, 63.3, Y, 1.25); ac(75.5, 66.6, Y, 1.35); ac(78.3, 66.4, Y, 1.2); ac(80.6, 62.8, Y, 1.1); block(70.8, 65.4, Y + 0.25, 5.2, 0.6, 0.55, C.metal); block(68.5, 64.6, Y + 0.25, 0.6, 2.0, 0.55, C.metal); for (const x of [68.6, 71, 73]) block(x, 65.4, Y, 0.1, 0.5, 0.25, C.iron);
    can(74, 63.1, Y, 0.42, 1.5, C.metal); can(74, 63.1, Y + 1.5, 0.62, 0.5, "#b4b8b7"); can(65.4, 65, Y, 0.3, 0.9, C.metal); can(65.4, 65, Y + 0.9, 0.45, 0.35, "#b4b8b7"); can(77.4, 62.6, Y, 0.35, 1.9, C.metal); can(77.4, 62.6, Y + 1.9, 0.5, 0.3, "#8f9493"); block(80.8, 66.6, Y, 2.2, 2.6, 2.3, "#a8a69e"); block(80.8, 66.6, Y + 2.3, 2.4, 2.8, 0.1, C.roofGray); hatch(64.6, 62.5, Y, 1.2, 1.0); [[63.5, 67], [68, 61.4], [72.6, 67.6], [79, 61.2]].forEach(([a, b]) => vent(a, b, Y, 0.12, 0.6));
    ac(75, 55.4, Y); ac(78, 54, Y, 1.1); vent(66, 56, Y); vent(70, 54, Y, 0.1); hatch(68.5, 57, Y, 1.4, 1.1); chimney(83, 57.5, Y); pipe(F[0], 14, 7.8); pipe(F[4], 4.4, 7.8); patch(F[0], 1.4, 4, 2.6, 4.4, C.commonDark); porch(F[12], 0.3, 2.7, [3.9]);
  }

  /* ==== 12. 2639-2641 N Milwaukee: the tan corner building, and the barrel-roofed one with the mural ==== */
  {
    const Y = 7.35, TOP = 7.95, r = [[-37.44, 36.53], [-26.57, 49.95], [-26.0, 49.45], [-15.45, 40.96], [-26.06, 27.29]], O = { b: "common", color: C.tanM }, f = C.whiteFrame;
    const hi = rows([[7.6, 8.55], [10.7, 11.65], [13.4, 14.35]], [[4.35, 6.05]], { f: "#c9c6bd" }), lo = rows([[7.5, 8.55], [13.2, 14.25]], [[1.75, 2.85]], { f: C.black, split: 0 });
    const mil = rows([[1.6, 2.7], [4.4, 5.5], [9.1, 10.2], [11.9, 13.0]], [[4.5, 6.2]], { f: C.darkFrame }), ms = [H("shop", 0.8, 6.8, 0.04, 2.95, { panes: 4, doors: [[5.6, 6.8]] }), H("shop", 7.8, 13.8, 0.04, 2.95, { panes: 4, doors: [[7.8, 9.0]] })];
    const e = { 3: { ...O, holes: [...hi, ...lo] }, 4: { b: "face", color: "#b98d69", holes: [...mil, ...ms] }, 0: { ...O, holes: rows([[4, 5], [9, 10]], [[4.4, 6]]) }, 2: { ...O, holes: rows([[5, 6]], [[4.4, 6]]) }, 1: O };
    const F = building({ ring: r, roof: Y, top: TOP, coping: C.clay, roofCol: C.roofGray, edges: e, side: { color: C.tanM } });
    trims(F[3], hi, C.stone); trims(F[3], lo, C.stone); trims(F[4], mil, C.stone, C.stone); trims(F[0], e[0].holes, C.stone); trims(F[2], e[2].holes, C.stone);
    const mp = [r[0], r[4], [-24.9, 28.78]]; sweep(mp, [[0, 6.95], [0.1, 6.95], [0.14, 7.2], [0.36, 7.32], [0.38, 7.5], [0, 7.58]], "plain", C.white); sweep(mp, [[0, 3.3], [0.08, 3.3], [0.1, 3.6], [0.2, 3.66], [0.2, 3.76], [0, 3.8]], "plain", C.stone);
    box(F[3], 1.0, 17.2, 0, 0.55, 0.01, 0.3, "#8b7462"); { const g = F[3], a = g.at(1.2, 0, 0.2), b = g.at(17.1, 0, 0.2); fence([a[0], -a[2]], [b[0], -b[2]], 1.05, 0.2, 0.55); }
    // rain streaks and old repairs in the tan side wall
    patch(F[3], 11.9, 13.1, 3.1, 4.0, "#ab9168"); patch(F[3], 2.6, 5.2, 0.8, 2.4, "#cbb48c"); patch(F[3], 15.0, 17.0, 5.0, 7.2, "#a88e66"); pipe(F[3], 16.4, 7.2); pipe(F[0], 7, 7.3);
    const th = Math.atan2(30.05, 23.34); const at = (a, c) => [-26.06 + 0.6134 * a - 0.7898 * c, 27.29 + 0.7898 * a + 0.6134 * c];   // along the street wall, and in from it
    const ob = (a, c, y, w, d, h, color) => block(...at(a, c), y, w, d, h, color, th), oc = (a, c, y, s) => ac(...at(a, c), y, s, th);
    oc(4, 5, Y, 0.8); oc(8, 9, Y, 0.9); ob(13, 6.5, Y, 1.6, 1.0, 0.45, C.metal); ob(9.5, 5.5, Y, 2.6, 1.7, 0.4, "#aaa594"); ob(14.8, 10.3, Y, 0.7, 0.7, 1.7, C.tanM); ob(16.3, 2.6, Y, 0.7, 0.7, 1.5, C.tanM); for (const [a, c] of [[3, 9], [6, 3], [11, 11], [12, 3]]) vent(...at(a, c), Y, 0.11, 0.6);
    // the barrel roof
    const B = [[-24.99, 49.89], [-12.7, 64.86], [-2.72, 57.34], [-14.84, 41.75]], b = B.map((p, i) => frame(B[(i + 1) % 4], p)), eave = 5.35, crown = 1.45, seg = 14;
    wall(b[2], 0, 6.0, { color: C.tanM }); wall(b[0], 0, eave + 0.15, { color: C.commonDark, holes: [H("door", 3, 6, 0.04, 2.9, { f: "#77797b", glazed: false }), ...rows([[9, 10.4], [13, 14.4]], [[2.2, 3.4]])] });
    const doorNE = [H("door", 7.6, 10.6, 0.04, 3.2, { f: "#77797b", glazed: false }), H("door", 5.6, 6.6, 0.04, 2.3, { f: "#77797b", glazed: false })];
    for (const [i, holes] of [[1, doorNE], [3, []]]) { wall(b[i], 0, eave, { color: C.common, holes, soot: 99 }); const L = b[i].L; crest(b[i], Array.from({ length: seg + 1 }, (_, k) => [L * k / seg, eave + 0.22 + crown * Math.sin(Math.PI * k / seg)]), eave, { b: "common", color: C.common, coping: C.clay, end: 6.0 }); }
    parapet([B[3], B[2]], eave, 6.0, C.clay, false, C.tanM);
    for (let k = 0; k < seg; k++) {
      const q = (i, s) => { const c = k + i, t = c / seg, a = s ? B[2] : B[3], z = s ? B[1] : B[0]; return [a[0] + (z[0] - a[0]) * t, eave + crown * Math.sin(Math.PI * t), -(a[1] + (z[1] - a[1]) * t)]; };
      const m = Math.PI * (k + 0.5) / seg, sl = crown * Math.PI / 12.6 * Math.cos(m), l = Math.hypot(1, sl), nx = -0.7898, nz = -0.6134;
      quad("roof", [q(0, 0), q(0, 1), q(1, 1), q(1, 0)], [-sl * nx / l, 1 / l, -sl * nz / l], [[0, k / 7], [3.2, k / 7], [3.2, (k + 1) / 7], [0, (k + 1) / 7]], C.roofSilver);
    }
    const ry = (c) => eave + crown * Math.sin(Math.PI * Math.min(1, Math.max(0, c / 12.6))) - 0.12;
    ob(28, 6.8, ry(6), 8.5, 1.7, 0.75, C.white); for (let i = 0; i < 9; i++) ob(24.2 + i * 0.95, 6.8, ry(6) + 0.73, 0.06, 1.76, 0.06, "#c8cac8"); for (const [a, c, s] of [[22, 9.6, 0.9], [26, 3.0, 1.15], [33.2, 3.4, 1.2], [33.5, 9.8, 1.2]]) oc(a, c, ry(c), s); vent(...at(35.4, 7.5), ry(7.5), 0.35, 0.7); vent(...at(30, 10), ry(10), 0.12, 0.6);
    // the mural: a panel 2 cm proud of the wall, and the plain dark panel past it
    const M = b[2], mq = (u0, u1, bk, color, uv) => quad(bk, [M.at(u0, 0.35, 0.025), M.at(u1, 0.35, 0.025), M.at(u1, 5.9, 0.025), M.at(u0, 5.9, 0.025)], [M.nx, 0, M.nz], uv, color);
    mq(0.05, 15.9, "mural", "#ffffff", [[0, 0], [1, 0], [1, 1], [0, 1]]); mq(15.95, M.L - 0.05, "plain", "#565a60", zero);
    flat([[-15.45, 40.96], [-26.0, 49.45], [-25.6, 49.1], [-24.99, 49.89], [-14.84, 41.75]], 0.03, "plain", C.walk); fence([-15.6, 41.1], [-15.0, 41.85], 2.4, 0.14);
  }
  // the ground between 2623 and 2631, open to the alley
  flat([[64.5, -19.9], [63.4, -15.1], [79.85, -14.92], [88.1, -14.92], [88.1, -19.9]], 0.03, "plain", C.walk);

  /* ---- the meshes ---- */
  for (const [k, B] of Object.entries(buckets)) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    if (mats[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(B.uv, 2)); if (mats[k].vertexColors) g.setAttribute("color", new THREE.Float32BufferAttribute(B.c, 3));
    const m = new THREE.Mesh(g, mats[k]); m.name = k; m.castShadow = m.receiveShadow = true; root.add(m);
  }
  const swag = new THREE.TorusGeometry(1, 0.2, 4, 6, Math.PI); swag.rotateX(Math.PI);
  const tuft = new THREE.BufferGeometry(); {                        // grass: two rings of blades leaning out from the middle
    const p = [], n = []; for (let i = 0; i < 16; i++) { const a = i * 2.4, r = i % 2 ? 1.25 : 0.55, h = i % 2 ? 0.75 : 1.15, c = Math.cos(a), s = Math.sin(a), w = 0.17; p.push(c * 0.25 - s * w, -0.8, s * 0.25 + c * w, c * 0.25 + s * w, -0.8, s * 0.25 - c * w, c * r, h, s * r); for (let k = 0; k < 3; k++) n.push(c * 0.3, 0.95, s * 0.3); }
    tuft.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); tuft.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3));
  }
  const shapes = {
    box: [new THREE.BoxGeometry(1, 1, 1), std({ roughness: 0.88 })], glass: [new THREE.PlaneGeometry(1, 1), std({ roughness: 0.55 })], cyl: [new THREE.CylinderGeometry(1, 1, 1, 12), std({ roughness: 0.75, metalness: 0.1 })],
    swag: [swag, std({})], bush: [tuft, std({ side: THREE.DoubleSide })],
  };
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), K = new THREE.Color();
  for (const [k, list] of Object.entries(lists)) {
    const m = new THREE.InstancedMesh(shapes[k][0], shapes[k][1], list.length); m.name = `${k}-pieces`; m.castShadow = k !== "glass"; m.receiveShadow = true;
    list.forEach(([p, spin, s, c, v], i) => { m.setMatrixAt(i, M4.compose(new THREE.Vector3(p[0], p[1], p[2]), Q.setFromAxisAngle(UP, spin), new THREE.Vector3(s[0], s[1], s[2]))); m.setColorAt(i, K.copy(col(c)).multiplyScalar(v)); });
    m.instanceMatrix.needsUpdate = true; m.computeBoundingSphere(); root.add(m);
  }
  return root;
}
