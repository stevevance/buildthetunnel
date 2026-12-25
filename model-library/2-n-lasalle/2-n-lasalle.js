/*
 * Two North LaSalle, 2 N LaSalle St, Chicago, at the northwest corner of LaSalle and Madison, as it stands today. Exterior only.
 * A 26-story office block by Perkins & Will, finished in 1979 on the site of the LaSalle Hotel (closed 1976), whose foundations it reportedly reuses.
 *
 * LaSalle (east) and Madison (south) are street fronts. The north wall faces an alley, West Calhoun Place. The west wall stands against a 12-level parking garage,
 * so it is blank up to about 34 m and has the same bands of windows above it.
 *
 * Measured: outline and center (OpenStreetMap way 64888442); roof, rooftop room and equipment (2022 LiDAR and 2025 aerial).
 * Scaled from two 2020 photos with their cameras fitted to the window grid: floors 3.48 m apart, windows 1.5 m wide, the top at 97 m, the LaSalle entrance; about 0.1 to 0.3 m.
 * Assumed: the Madison ground floor (it repeats the LaSalle shopfronts), the alley wall below the windows, depths, aging, the sides of the rooftop equipment.
 * Left out: signs, lettering, lamps, the lobby's inside.
 * Replaces OpenStreetMap way 64888442. Sources and licenses: 2-n-lasalle.md. 26,248 triangles, 24 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along Madison and v south
 * along LaSalle St, both from the center, turned TURN from true east and south.
 */
export const NORTH_LASALLE_2_CENTRE = [-87.6328095, 41.8823142];
export const NORTH_LASALLE_2_BBOX = [-87.633106, 41.882067, -87.632508, 41.882563];   // west, south, east, north

const M_LAT = 111070;
const TURN = 0.0271;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6330914, 41.8820676], [-87.6325133, 41.8820793], [-87.6325223, 41.8825607], [-87.6326134, 41.8825596], [-87.6329198, 41.8825546], [-87.6331057, 41.8825517], [-87.6330934, 41.882164]];
/* The walls in the turned frame, and the radius of the four round corners. */
const W = -23.8, E = 24.2, N = -26.9, S = 26.74, R = 1.2;
/* The window grid: windows 1.5 m wide in pairs, 26 rows, each row's top at HEAD + 3.48 k. */
const PANE = 1.5, HEAD = 8.1, PITCH = 3.48, TALL = 1.78, ROWS = 26, TOP = 97, DECK = 96.5;
const LOUVERS = [13, 14];                                          // the two rows with louvers instead of windows, on the garage side only
const DEEP = 0.12;                                                 // how far the glass sits behind the panels

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function northLaSalle2BuildingFootprints(origin = NORTH_LASALLE_2_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildNorthLaSalle2({ THREE, origin = NORTH_LASALLE_2_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /*
   * The pale metal panels: four bays (12 m) across, one floor (3.48 m) up. The bottom of the picture is a window's head: first the band between two rows of
   * windows, then the plain stretch beside a window. Dark joints run along the band's two edges and between the bays, with a faint streak under each mullion.
   */
  const panels = canvas(1024, 512, (g, w, h) => {
    const y1 = h - Math.round(h * (PITCH - TALL) / PITCH);
    for (let i = 0; i < 4; i++) {
      const x = i * 256, b = tone([201, 200, 195], (hash(i + 2) - 0.5) * 9); g.fillStyle = b; g.fillRect(x, 0, 256, h);
      const s = g.createLinearGradient(0, y1, 0, h); s.addColorStop(0, "rgba(96,88,76,0)"); s.addColorStop(1, "rgba(96,88,76,0.12)"); g.fillStyle = s; g.fillRect(x, y1, 256, h - y1);
      for (let q = 0; q < 5; q++) { g.fillStyle = "rgba(92,84,72,0.035)"; g.fillRect(x + hash(i * 9 + q) * 236, y1, 6 + hash(i + q * 5) * 16, (h - y1) * (0.4 + hash(q + i * 3) * 0.6)); }
      g.fillStyle = "rgba(92,88,82,0.2)"; g.fillRect(x + 125, y1, 5, h - y1);
      g.fillStyle = "rgba(62,60,58,0.75)"; g.fillRect(x, y1, 2, h - y1); g.fillRect(x + 253, y1, 3, h - y1);
    }
    g.fillStyle = "rgba(56,55,54,0.8)"; g.fillRect(0, y1, w, 5); g.fillRect(0, h - 5, w, 5);
  });
  /* Eight windows side by side: dark glass with a lighter head, dim rooms behind, and ceiling lights in a few. */
  const glassy = canvas(1024, 160, (g, w, h) => {
    for (let i = 0; i < 8; i++) {
      const x = i * 128, k = hash(i + 5) * 16, s = g.createLinearGradient(x, 0, x + 50, h); s.addColorStop(0, tone([76, 82, 88], k)); s.addColorStop(0.5, tone([50, 55, 60], k)); s.addColorStop(1, tone([40, 43, 47], k * 0.6)); g.fillStyle = s; g.fillRect(x, 0, 128, h);
      g.fillStyle = "rgba(150,164,176,0.10)"; g.fillRect(x + hash(i) * 70, 0, 20 + hash(i + 3) * 34, h);
      if (i % 4 === 1) { g.fillStyle = "rgba(236,204,140,0.6)"; g.fillRect(x + 30 + hash(i) * 30, 34 + hash(i + 1) * 30, 34, 6); }
      if (i % 3 === 2) { g.fillStyle = "rgba(176,178,172,0.22)"; g.fillRect(x, 0, 128, 30 + hash(i + 8) * 44); }
    }
    g.fillStyle = "#6d7276"; g.fillRect(0, 0, w, 5); g.fillRect(0, h - 5, w, 5);
  });
  /* Horizontal slats, twelve to a tile, light over dark. */
  const slats = (light, dark) => canvas(64, 384, (g, w) => { for (let i = 0; i < 12; i++) { g.fillStyle = light; g.fillRect(0, i * 32, w, 16); g.fillStyle = dark; g.fillRect(0, i * 32 + 16, w, 16); } });
  /* Four shop windows of clear, cool glass over a dim floor. */
  const shops = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 4; i++) { const x = i * 256, s = g.createLinearGradient(x, 0, x + 90, h); s.addColorStop(0, tone([112, 134, 140], hash(i) * 22)); s.addColorStop(0.6, tone([86, 102, 106], hash(i + 4) * 26)); s.addColorStop(1, "#4d5658"); g.fillStyle = s; g.fillRect(x, 0, 256, h); g.fillStyle = "rgba(196,212,214,0.14)"; g.fillRect(x + 30 + hash(i) * 90, 0, 60, h); } });
  /* The lit lobby behind the entrance: warm stone walls, dark uprights and a bright strip of light at the ceiling. */
  const lobby = canvas(1024, 512, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#e9c98c"); s.addColorStop(0.35, "#c79a58"); s.addColorStop(0.75, "#8a6638"); s.addColorStop(1, "#6b5437"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "#fff1cf"; g.fillRect(0, 6, w, 30);
    for (let i = 0; i < 11; i++) { g.fillStyle = i % 3 ? "rgba(74,52,30,0.55)" : "rgba(236,206,148,0.4)"; g.fillRect(20 + i * 92 + hash(i) * 40, 110 + hash(i + 2) * 60, 26 + hash(i + 4) * 34, h); }
  });
  /* The roof seen from above, north at the top: white sheets with thin seams, and tan stains round the drains, as on the 2025 aerial. */
  const DRAINS = [-15.4, 0.3, 15.9].flatMap((u) => [-18.7, -4.6, 7.6, 20.3].map((v) => [u, v])).filter(([u, v]) => u !== 0.3 || Math.abs(v) > 10);
  const roof = canvas(1024, 1024, (g, w) => {
    const X = (u) => (u - W) / (E - W) * w, Y = (v) => (v - N) / (S - N) * w; g.fillStyle = "#eeeeea"; g.fillRect(0, 0, w, w);
    g.fillStyle = "rgba(150,150,146,0.16)"; for (let i = 1; i < 16; i++) g.fillRect(i * 64, 0, 2, w); for (let i = 1; i < 6; i++) g.fillRect(0, i * 171, w, 2);
    const blot = (x, y, r, a) => { const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, "rgba(168,152,116," + a + ")"); s.addColorStop(0.6, "rgba(176,162,128," + a * 0.45 + ")"); s.addColorStop(1, "rgba(190,178,150,0)"); g.fillStyle = s; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
    DRAINS.forEach(([u, v], i) => { for (let q = 0; q < 6; q++) blot(X(u) + (hash(i * 7 + q) - 0.5) * 170, Y(v) + (hash(i * 5 + q + 40) - 0.5) * 80, 18 + hash(i + q * 3) * 42, 0.16 + hash(q + i) * 0.22); });
    for (const [u, v, r] of [[-6, -22.5, 60], [6.5, -20, 50], [7.6, 20.5, 60], [-4, 21.5, 56]]) blot(X(u), Y(v), r, 0.34);
    for (const [u, v] of DRAINS) { g.fillStyle = "#4c4a45"; g.beginPath(); g.arc(X(u), Y(v), 5, 0, 7); g.fill(); }
  });
  /* A fan behind six spokes, on pale metal. */
  const fan = canvas(256, 256, (g) => { g.fillStyle = "#d9dcdb"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#8f979b"; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.fill(); g.fillStyle = "#3a4044"; g.beginPath(); g.arc(128, 128, 94, 0, 7); g.fill(); g.strokeStyle = "#c9cecf"; g.lineWidth = 16; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4 + 0.3; g.beginPath(); g.moveTo(128 - 92 * Math.cos(a), 128 - 92 * Math.sin(a)); g.lineTo(128 + 92 * Math.cos(a), 128 + 92 * Math.sin(a)); g.stroke(); } g.fillStyle = "#d3d8d9"; g.beginPath(); g.arc(128, 128, 22, 0, 7); g.fill(); });
  /* Ribbed gray sheets: the tops of the two long cooling units. */
  const ribs = canvas(512, 128, (g) => { for (let i = 0; i < 16; i++) { g.fillStyle = tone([164, 171, 176], hash(i) * 14); g.fillRect(i * 32, 0, 32, 128); g.fillStyle = "rgba(84,92,98,0.55)"; g.fillRect(i * 32, 0, 4, 128); } g.fillStyle = "rgba(84,92,98,0.5)"; g.fillRect(0, 62, 512, 4); });
  /* Upright sheets with thin seams: the rooftop room and its screen. */
  const sheet = canvas(512, 128, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = tone([196, 197, 193], (hash(i + 3) - 0.5) * 10); g.fillRect(i * 64, 0, 64, 128); g.fillStyle = "rgba(96,98,98,0.45)"; g.fillRect(i * 64, 0, 3, 128); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    panel: mat(panels, 0xffffff, 0.72, 0.05), edge: mat(null, 0xcfcec9, 0.75, 0.05), sunk: mat(null, 0x6c6e6e, 0.85), glass: mat(glassy, 0xffffff, 0.5, 0.1), mullion: mat(null, 0xaeb2b4, 0.6, 0.15),
    louver: mat(slats("#aaa69d", "#4a4845"), 0xffffff, 0.8, 0.05), blind: mat(slats("#8ea2a8", "#56676d"), 0xffffff, 0.75, 0.05), mesh: mat(slats("#6c7f81", "#434f51"), 0xffffff, 0.75, 0.05), blue: mat(slats("#a3c0c5", "#7f9ea5"), 0xffffff, 0.75, 0.05),
    shop: mat(shops, 0xffffff, 0.5, 0.05), lobby: mat(lobby, 0xffffff, 0.6), column: mat(null, 0xd6d8d8, 0.6, 0.1), dark: mat(null, 0x34363a, 0.7, 0.1), green: mat(null, 0x7f9c86, 0.6), steel: mat(null, 0x9ba3a5, 0.6, 0.15),
    concrete: mat(null, 0xa8a59d, 0.95), door: mat(null, 0x6f7472, 0.8, 0.05),
    roof: mat(roof, 0xffffff, 0.95), white: mat(null, 0xf0f0ec, 0.95), sheet: mat(sheet, 0xffffff, 0.85, 0.05), fan: mat(fan, 0xffffff, 0.8), ribs: mat(ribs, 0xffffff, 0.75, 0.1), unit: mat(null, 0xb9bfc1, 0.8, 0.1), well: mat(null, 0x8d8a80, 0.95),
  };

  /* ---------- drawing helpers ---------- */
  /* Everything is collected per material as triangles, then made into one mesh each. */
  const heap = {};
  /* A flat, convex face, its corners counterclockwise seen from outside; uv and normals are optional, one per corner. */
  const face = (m, P, uv, nor) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] }, [a, b] = P, c = P[P.length - 1], p = b.map((v, i) => v - a[i]), q = c.map((v, i) => v - a[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { h.pos.push(...P[j]); h.nor.push(...(nor ? nor[j] : n)); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* A wall line from a to b in plan, left to right seen from outside. at(s, y, d) is the point s metres along, y up and d out from the wall. */
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { L, at: (s, y, d = 0) => [a[0] + t[0] * s - t[1] * d, y, a[1] + t[1] * s + t[0] * d] }; };
  /* The size of one picture in metres, for materials that repeat. */
  const TILE = { louver: [1, 1.78], blind: [1, 0.9], mesh: [1, 0.9], blue: [1, 0.9], sheet: [8, 5] };
  /* An upright rectangle on a wall line, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv = null) => { const [w, h] = TILE[m] ?? [1, 1]; face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]); };
  /* A box on a wall line, from d0 to d1 out. sides picks f(ront), l(eft), r(ight), t(op), b(ottom), k (back). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, sides = "flrtb") => {
    const p = F.at; if (sides.includes("f")) rect(F, m, s0, s1, y0, y1, d1);
    if (sides.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)]); if (sides.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)]);
    if (sides.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)]); if (sides.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)]);
    if (sides.includes("k")) face(m, [p(s1, y0, d0), p(s0, y0, d0), p(s0, y1, d0), p(s1, y1, d0)]);
  };
  /* A level rectangle facing up, with its picture stretched over it once. */
  const flat = (m, u0, u1, v0, v1, y) => face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  /* A plain block: four walls and a top. */
  const block = (m, u0, u1, v0, v1, y0, y1, top = m) => { for (const F of [seg([u0, v1], [u1, v1]), seg([u1, v1], [u1, v0]), seg([u1, v0], [u0, v0]), seg([u0, v0], [u0, v1])]) rect(F, m, 0, F.L, y0, y1); flat(top, u0, u1, v0, v1, y1); };
  /* An upright round column on a wall line, smooth. */
  const drum = (m, c, r, y0, y1, n = 16) => { for (let i = 0; i < n; i++) { const q = [i, i + 1].map((j) => [Math.cos(j / n * 2 * Math.PI), -Math.sin(j / n * 2 * Math.PI)]), P = q.map(([a, b]) => [c[0] + a * r, c[1] + b * r]), k = q.map(([a, b]) => [a, 0, b]); face(m, [[P[0][0], y0, P[0][1]], [P[1][0], y0, P[1][1]], [P[1][0], y1, P[1][1]], [P[0][0], y1, P[0][1]]], null, [k[0], k[1], k[1], k[0]]); } };

  /* ---------- the four walls ---------- */
  const head = (k) => HEAD + PITCH * k, sill = (k) => head(k) - TALL;
  const BAND = 4.69, FASCIA = 3.26, SHOP = 2.95;                   // the lowest panel band, and the ledge under the shops' louvers
  /* Heights on the panel picture: 0 at a window's head, 1 a floor up. */
  const level = (y) => (y - HEAD) / PITCH;
  /* Panels from s0 to s1 and y0 to y1; e is where the window grid starts. */
  const clad = (F, e, s0, s1, y0, y1) => { const a = (s0 - e) / 12, b = (s1 - e) / 12; rect(F, "panel", s0, s1, y0, y1, 0, [[a, level(y0)], [b, level(y0)], [b, level(y1)], [a, level(y1)]]); };
  let pick = 0;
  /* One row of windows (or louvers) from s0 to s1, n panes wide, set back behind the panels, with light uprights between the panes. */
  const row = (F, s0, n, k, vents) => {
    const y0 = sill(k), y1 = head(k), s1 = s0 + n * PANE;
    if (vents) rect(F, "louver", s0, s1, y0, y1, -DEEP);
    else for (let i = 0; i < n; i++) { const q = Math.floor(hash(++pick) * 8) / 8; rect(F, "glass", s0 + i * PANE, s0 + (i + 1) * PANE, y0, y1, -DEEP, [[q, 0], [q + 0.125, 0], [q + 0.125, 1], [q, 1]]); }
    for (let i = vents ? 2 : 1; i < n; i += vents ? 2 : 1) { const s = s0 + i * PANE; box(F, "mullion", s - 0.045, s + 0.045, y0, y1, -DEEP, -0.015, "flr"); }
    const p = F.at; face("edge", [p(s0, y0, 0), p(s1, y0, 0), p(s1, y0, -DEEP), p(s0, y0, -DEEP)]); face("sunk", [p(s0, y1, -DEEP), p(s1, y1, -DEEP), p(s1, y1, 0), p(s0, y1, 0)]);
    face("edge", [p(s0, y0, 0), p(s0, y0, -DEEP), p(s0, y1, -DEEP), p(s0, y1, 0)]); face("edge", [p(s1, y0, -DEEP), p(s1, y0, 0), p(s1, y1, 0), p(s1, y1, -DEEP)]);
  };
  /* A whole wall: rows of windows from row first up, the bands between them, and the band over the top row. gap leaves out panes [from, to] of the lowest row; vents lists rows with louvers. */
  const wall = (F, n, first, gap, vents = []) => {
    const e = (F.L - n * PANE) / 2;
    for (let k = first; k < ROWS; k++) {
      if (k === 0 && gap) { row(F, e, gap[0], k); row(F, e + gap[1] * PANE, n - gap[1], k); } else row(F, e, n, k, vents.includes(k));
      for (const [a, b] of [[R, e], [F.L - e, F.L - R]]) clad(F, e, a, b, sill(k), head(k));
      clad(F, e, R, F.L - R, head(k), k + 1 < ROWS ? sill(k + 1) : TOP);
    }
    /* A thin shadow line under the parapet's cap. */
    rect(F, "sunk", R, F.L - R, 96.52, 96.57, 0.02);
    return e;
  };
  /* The shops at street level from pane p0 to p1: a band of panels, louvers, a ledge, and glass between slim posts, all a little behind the wall. */
  const street = (F, e, p0, p1) => {
    const a = e + p0 * PANE, b = e + p1 * PANE, D = -0.3, p = F.at; clad(F, e, a, b, BAND, sill(0));
    rect(F, "blind", a, b, FASCIA, BAND, D); box(F, "steel", a, b, SHOP, FASCIA, D, -0.18, "ftb"); rect(F, "dark", a, b, 0, 0.25, D + 0.06);
    for (let i = p0; i < p1; i += 2) { const q = Math.floor(hash(++pick) * 4) / 4, s = e + i * PANE; rect(F, "shop", s, s + 2 * PANE, 0.25, SHOP, D, [[q, 0], [q + 0.25, 0], [q + 0.25, 1], [q, 1]]); }
    for (let i = p0; i <= p1; i += 2) { const s = Math.min(Math.max(e + i * PANE, a + 0.12), b - 0.12); box(F, "steel", s - 0.07, s + 0.07, 0, BAND, D, -0.12, "flr"); }
    face("sunk", [p(a, BAND, D), p(b, BAND, D), p(b, BAND, 0), p(a, BAND, 0)]); face("edge", [p(a, 0, 0), p(a, 0, D), p(a, BAND, D), p(a, BAND, 0)]); face("edge", [p(b, 0, D), p(b, 0, 0), p(b, BAND, 0), p(b, BAND, D)]);
    for (const [q, r] of [[R, e], [F.L - e, F.L - R]]) clad(F, e, q, r, 0, sill(0));
  };
  const south = seg([W, S], [E, S]), east = seg([E, S], [E, N]), north = seg([E, N], [W, N]), west = seg([W, N], [W, S]);
  street(south, wall(south, 30, 0), 0, 30);
  /* LaSalle St: the entrance takes the middle ten panes of the lowest row and of the ground floor. */
  const eE = wall(east, 34, 0, [12, 22]); street(east, eE, 0, 12); street(east, eE, 22, 34);
  /* The alley: plain panels under the windows, with three steel doors (assumed). */
  const eN = wall(north, 30, 0); clad(north, eN, R, north.L - R, 0, sill(0)); for (const [s, w] of [[9, 3.6], [15, 3.6], [30, 1.2]]) box(north, "door", s, s + w, 0, w > 2 ? 3.6 : 2.2, 0, 0.06, "flrt");
  /* The garage side: windows above the garage, bare wall below. */
  wall(west, 34, 8, null, LOUVERS); rect(west, "concrete", R, west.L - R, 0, sill(8));

  /* ---------- the round corners ---------- */
  const STEPS = 7;
  /* The points of the outline's corners, inset by d, as [u, v, normal]; each corner runs counterclockwise seen from above. */
  const corner = (cu, cv, from, r) => Array.from({ length: STEPS + 1 }, (_, i) => { const a = from + i / STEPS * Math.PI / 2; return [cu + r * Math.cos(a), cv - r * Math.sin(a), [Math.cos(a), 0, -Math.sin(a)]]; });
  const outline = (d) => [corner(E - R, S - R, -Math.PI / 2, R - d), corner(E - R, N + R, 0, R - d), corner(W + R, N + R, Math.PI / 2, R - d), corner(W + R, S - R, Math.PI, R - d)];
  for (const C of outline(0)) for (let i = 0; i < STEPS; i++) {
    const [p, q] = [C[i], C[i + 1]], a = 0.135 + i / STEPS * 0.1, b = 0.135 + (i + 1) / STEPS * 0.1;
    face("panel", [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], TOP, q[1]], [p[0], TOP, p[1]]], [[a, level(0)], [b, level(0)], [b, level(TOP)], [a, level(TOP)]], [p[2], q[2], q[2], p[2]]);
  }

  /* ---------- the roof ---------- */
  /* The parapet's flat top and inner face, and the white roof inside it. */
  const OUT = outline(0).flat(), IN = outline(0.45).flat();
  OUT.forEach((p, i) => { const j = (i + 1) % OUT.length, q = OUT[j], a = IN[i], b = IN[j]; face("edge", [[p[0], TOP, p[1]], [q[0], TOP, q[1]], [b[0], TOP, b[1]], [a[0], TOP, a[1]]]); face("white", [[b[0], DECK, b[1]], [a[0], DECK, a[1]], [a[0], TOP, a[1]], [b[0], TOP, b[1]]]); });
  face("roof", IN.map(([u, v]) => [u, DECK, v]), IN.map(([u, v]) => [(u - W) / (E - W), 1 - (v - N) / (S - N)]));
  /* The rooftop room, with a hatch. */
  const HU = 8, RN = -10.4, RS = 2.3; block("sheet", -HU, HU, RN, RS, DECK, 103.6, "white"); block("steel", 4.7, 5.7, -2.6, -1.6, 103.6, 103.85); for (const [u, v] of [[0.2, -1.6], [-3.6, -0.2], [-3.6, 0.6]]) block("dark", u - 0.12, u + 0.12, v - 0.12, v + 0.12, 103.6, 104);
  /* The open screens north and south of the room: thin walls held up inside by slanting braces. */
  const SCREEN = 101.2, VN = -14.6, VS = 14.4, T = 0.22;
  const screen = (F, a, b) => { rect(F, "sheet", a, b, DECK, SCREEN, 0); box(F, "sheet", a, b, DECK, SCREEN, -T, -T, "k"); box(F, "edge", a, b, SCREEN - 0.3, SCREEN, -T - 0.12, 0.05, "ftbk"); };
  screen(seg([HU, VN], [-HU, VN]), 0, 2 * HU); screen(seg([-HU, VS], [HU, VS]), 0, 2 * HU);
  for (const [v0, v1] of [[VN, RN], [RS, VS]]) { screen(seg([-HU, v0], [-HU, v1]), 0, v1 - v0); screen(seg([HU, v1], [HU, v0]), 0, v1 - v0); flat("well", -HU + T, HU - T, v0 + (v0 === VN ? T : 0), v1 - (v0 === VN ? 0 : T), DECK + 0.06); }
  for (const [v, d] of [[VN + T, 1], [VS - T, -1]]) for (let i = 1; i < 5; i++) { const u = -HU + i * 3.2, w = 0.09, a = SCREEN - 0.35, y = DECK + 0.1, f = v + d * 1.5, P = [[u - w, a, v], [u + w, a, v], [u + w, y, f], [u - w, y, f]]; face("steel", d > 0 ? [...P].reverse() : P); face("steel", (d > 0 ? P : [...P].reverse()).map(([x, h, z]) => [x, h - 0.16, z])); for (const g of [-w, w]) { const Q = [[u + g, a, v], [u + g, a - 0.16, v], [u + g, y - 0.16, f], [u + g, y, f]]; face("steel", (g > 0) === (d > 0) ? [...Q].reverse() : Q); } }
  /* The equipment in the south screen: two long cooling units on legs and a duct beside them. */
  for (const [v0, v1] of [[5.1, 8.1], [9.1, 12.1]]) { block("unit", -4.4, 6.8, v0, v1, 98.2, 103.3, "ribs"); box(seg([-4.4, v1], [6.8, v1]), "steel", 0, 11.2, 102.7, 102.9, 0, 0.12, "ftb"); for (const u of [-3.9, 1.2, 6.3]) for (const v of [v0 + 0.3, v1 - 0.3]) block("steel", u - 0.12, u + 0.12, v - 0.12, v + 0.12, DECK, 98.25); }
  block("unit", -7.1, -5.4, 6.4, 10.9, DECK, 98.3, "ribs"); block("unit", -7.2, -5.2, 3, 5, DECK, 98.8); block("steel", -5.35, -4.45, 8, 8.7, 97.3, 98);
  /* The single fan unit south of the screen, on a low frame. */
  block("steel", -2.9, 3.4, 15.1, 19.5, DECK, 97); block("unit", -2, 2.9, 15.7, 18.9, 97, 101.8, "unit"); { const c = [0.45, 17.3], n = 24, P = Array.from({ length: n }, (_, i) => [Math.cos(i / n * 2 * Math.PI), Math.sin(i / n * 2 * Math.PI)]); drum("unit", c, 1.42, 101.8, 102.25, n); face("fan", P.map(([a, b]) => [c[0] + a * 1.42, 102.25, c[1] - b * 1.42]), P.map(([a, b]) => [0.5 + a * 0.45, 0.5 + b * 0.45])); }

  /* ---------- the LaSalle St entrance ---------- */
  {
    /* s is measured from the middle of the front, positive to the right (north) seen from the street. */
    const F = east, c = F.L / 2, H = 7.9, LOW = 4.55, D = -1.5, B = -0.55, p = (s, y, d) => F.at(c + s, y, d), Rc = (m, a, b, y0, y1, d, uv) => rect(F, m, c + a, c + b, y0, y1, d, uv), Bx = (m, a, b, y0, y1, d0, d1, k) => box(F, m, c + a, c + b, y0, y1, d0, d1, k);
    /* The dark lining over the opening and its sides. */
    Bx("dark", -7.5, 7.5, H, HEAD, B, -0.05, "fb"); for (const g of [-7.5, 7.5]) { const f = [p(g, 0, 0), p(g, 0, D), p(g, HEAD, D), p(g, HEAD, 0)]; face("dark", g < 0 ? f : f.reverse()); }
    /* The upper part: glass behind fine slats, eight long blades each side, and a light blue panel in the middle. */
    Rc("mesh", -7.5, 7.5, LOW, H, B); for (const g of [-1, 1]) { for (let i = 1; i < 5; i++) Bx("dark", g * (0.75 + i * 1.5) - 0.05, g * (0.75 + i * 1.5) + 0.05, BAND, H, B, B + 0.05, "flr"); for (let i = 0; i < 8; i++) { const y = 4.98 + i * 0.41; Bx("column", g < 0 ? -6.3 : 0.78, g < 0 ? -0.78 : 6.3, y - 0.045, y + 0.045, -0.2, -0.12, "ftb"); } }
    Bx("blue", -0.75, 0.75, BAND + 0.06, H - 0.02, B, -0.1, "flr"); Bx("column", -7.5, 7.5, LOW, BAND, D, -0.06, "fb"); face("column", [p(-7.5, BAND, -0.06), p(7.5, BAND, -0.06), p(7.5, BAND, B), p(-7.5, BAND, B)]);
    /* The two round columns, up to the panels. */
    for (const g of [-6.8, 6.8]) { const q = F.at(c + g, 0, -0.36); drum("column", [q[0], q[2]], 0.33, 0, H); }
    /* The lobby glass: a lit room behind a grid of dark frames, revolving doors either side of a dark pier over green stone. */
    Rc("lobby", -7.5, 7.5, 0, LOW, D, [[0, 0], [1, 0], [1, 1], [0, 1]]); Bx("steel", -7.5, 7.5, 2.86, 2.98, D, D + 0.12, "ftb"); for (const s of [-6, -4.5, -2.6, 1.3, 2.9, 4.5, 6]) Bx("steel", s - 0.04, s + 0.04, 0, LOW, D, D + 0.1, "flr");
    Bx("dark", -0.9, -0.1, 2.82, LOW, D, -0.75, "flrb"); Bx("green", -1, 0, 0, 2.82, D, -0.7, "flrt"); for (let i = 1; i < 6; i++) Bx("dark", -1, 0, i * 0.47 - 0.015, i * 0.47 + 0.015, -0.7, -0.685, "f");
    for (const s of [-1.8, 2.1]) { const q = F.at(c + s, 0, D + 0.25); for (const [y0, y1] of [[2.25, 2.55]]) drum("dark", [q[0], q[2]], 0.75, y0, y1); face("dark", Array.from({ length: 16 }, (_, i) => [q[0] + 0.75 * Math.cos(i * Math.PI / 8), 2.55, q[2] - 0.75 * Math.sin(i * Math.PI / 8)])); for (const g of [-0.72, 0, 0.72]) Bx("steel", s + g - 0.04, s + g + 0.04, 0, 2.25, D + (g ? 0.15 : 0.9), D + (g ? 0.35 : 1), "flr"); }
  }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Two North LaSalle, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = NORTH_LASALLE_2_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
