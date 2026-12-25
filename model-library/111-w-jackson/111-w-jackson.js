/*
 * 111 W Jackson Blvd, Chicago, as it stands today: the 24-story office tower by A. Epstein and Sons, finished in 1961, known first as the
 * Union Tank Car Building and later as the TransUnion Building (its name on OpenStreetMap). Pale vertical piers with dark gray glass
 * between them, on a taller base of tan stone piers with black cut-metal screens over the storefronts; a white roof with a two-step
 * penthouse, ducts, cooling equipment and a roof terrace.
 * It replaces OpenStreetMap ways 73723924 (the tower) and 1189225969 (the one-story garage entrance along its south side, which has the
 * tower's public parking door on Clark St). For Chicago Cityscape's Development Map.
 *
 * North: Jackson Blvd. East: Clark St. West: the plaza between this tower and the Board of Trade. South: the garage entrance, then the
 * Board of Trade's trading-floor wing, 40 m tall.
 *
 * Where the numbers come from (sources: 111-w-jackson.md):
 *   - Measured, OpenStreetMap: the place, the turn, 65.9 x 37 m, the notched corners.
 *   - Measured, the State's 2022 LiDAR above the street: roof 89.7 m, penthouse 95.2 m, its upper part 102.2 m, its cooling unit 104 m, the
 *     garage entrance 5 to 7 m.
 *   - Scaled from a 2023 photo of the Clark St front with the camera's position solved (+-0.2 m near the ground): bays 5.78 m apart, piers,
 *     storefronts, screens, window rows. The floor height was stretched 1.7% so the 24 floors meet the LiDAR roof.
 *   - The County's 2025 aerial: everything on the roof.
 * Assumed: the ground floor on Jackson Blvd (its entrance is put in the middle bay) and most of the plaza side follow Clark St; the south
 * side's lower floors; the garage entrance's west end; pier depth (0.9 m); the sizes of small roof equipment; blinds, stains, grime.
 * 31,526 triangles, 29 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in chicago-board-of-trade and metcalfe-federal-building. No signs, lettering or logos.
 */
export const JACKSON_111_CENTRE = [-87.631314, 41.877849];
export const JACKSON_111_BBOX = [-87.631716, 41.877638, -87.630912, 41.87802];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.877849 * Math.PI / 180);
const TURN = 0.0135;                                              // the street grid's turn, radians
const W = 65.9, D = 37, X0 = -W / 2, X1 = W / 2, Z0 = -D / 2, Z1 = D / 2;
/* OpenStreetMap ways 73723924 and 1189225969, metres east and south of the center */
const OUTLINES = [
  [[33.14,18],[-5.06,18.52],[-32.28,18.77],[-32.17,18.13],[-32.96,18.13],[-32.7,-16.98],[-32.05,-17.02],[-32.25,-17.98],[-9.86,-18.42],[-9.51,-18.37],[-7.36,-18.39],[-5.4,-18.67],[-3.78,-18.68],[-2.41,-18.69],[-0.57,-18.71],[1.03,-18.72],[3.03,-18.75],[4.92,-18.76],[8.76,-18.8],[27.64,-18.98],[32.26,-19.01],[32.27,-17.75],[32.82,-17.75],[33.12,15.86],[33.14,18]],
  [[33.14,18],[32.77,19.9],[33.18,22.61],[-32.23,23.19],[-32.28,18.77],[-5.06,18.52],[33.14,18]],
];

/* Piers: distance between centers, the first one's distance from the corner, and the widths of the base and the shaft above it. */
const BAY = 5.78, FIRST = 1.16, BASE_W = 1.04, SHAFT_W = 0.56, SHAFT_D = -0.15, GLASS_D = -0.9;
/* Heights in metres. Floors repeat every PITCH from SLAB up; the glass stops at GLASS_TOP, under the pale band at the roof's edge. */
const PLINTH = 1, HEAD = 5.2, SCREEN = 8.37, SILL = 9.46, SLAB = 11.2, PITCH = 3.535, FLOORS = 22, GLASS_TOP = 88.4, BASE_TOP = 11.55, ROOF = 89.7, TOP = 90;
/* Within a floor: the top of the gray panel at the foot of the windows, and the top of the windows. */
const FOOT = 0.67, LIGHT = 2.72;
/* The garage entrance along the south side: its south wall stops 5 cm short of the Board of Trade's wing. */
const LOW = { s: 23, roof: 5.1, top: 6.2, strip: 6.6 };

/* The outlines this model replaces, as closed rings of local metres round origin. */
export function jackson111BuildingFootprints(origin = JACKSON_111_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = JACKSON_111_CENTRE;
  return OUTLINES.map((ring) => ring.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT]));
}

export function buildJackson111({ THREE, origin = JACKSON_111_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* Stone slabs in slightly different tones with thin joints, specks and faint streaks. */
  const stone = (base, spread, cols, rows, joint, streak) => canvas(512, 512, (g, w, h) => {
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      g.fillStyle = rgb(base, (hash(c * 7 + r * 31 + base[0]) - 0.5) * spread); g.fillRect(c * w / cols, r * h / rows, w / cols + 1, h / rows + 1);
      g.fillStyle = joint; g.fillRect(c * w / cols, r * h / rows, w / cols, 4);
    }
    for (let i = 0; i < 1100; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(70,62,48,0.08)" : "rgba(255,252,242,0.10)"; g.fillRect(hash(i + 0.3) * w, hash(i + 0.7) * h, 4, 3); }
    for (let i = 0; i < 24; i++) { g.fillStyle = streak; g.fillRect(hash(i + 40) * w, 0, 5 + hash(i + 90) * 16, h); }
  });
  /* Office windows, eight in a row: dark gray glass, soft reflections, a shade at some height in a few. */
  const panes = canvas(1024, 256, (g) => {
    const blind = [0, 0.35, 0, 0, 0.6, 0, 0.15, 0];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 50, 256);
      s.addColorStop(0, i % 3 ? "#5f6a69" : "#4c5655"); s.addColorStop(0.5, i % 2 ? "#3c4544" : "#333b3b"); s.addColorStop(1, "#262c2c");
      g.fillStyle = s; g.fillRect(x, 0, 128, 256); g.fillStyle = "rgba(150,156,148,0.42)"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.fillStyle = "rgba(176,192,200,0.13)"; g.beginPath(); g.moveTo(x + 14, 256); g.lineTo(x + 66, 0); g.lineTo(x + 98, 0); g.lineTo(x + 46, 256); g.fill();
      if (i === 2 || i === 5) { g.fillStyle = "rgba(250,232,190,0.35)"; g.fillRect(x + 30, 22, 44, 7); g.fillRect(x + 52, 44, 40, 6); }
    }
  });
  /*
   * The black cut-metal screen over a storefront: an irregular web of straight bars, denser and with louvers behind it in the middle, more
   * open at both ends. The web is made up here; it isn't a copy of the real one.
   */
  const web = canvas(1024, 512, (g, w, h) => {
    g.fillStyle = "#50555a"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) { g.fillStyle = "#1c2025"; g.fillRect(w * 0.2, y, w * 0.6, 10); g.fillStyle = "#83888b"; g.fillRect(w * 0.2, y + 10, w * 0.6, 3); }
    g.strokeStyle = "#161a21";
    for (let i = 0; i < 135; i++) {
      const x = hash(i + 5) * w * 1.1 - w * 0.05, y = hash(i + 61) * h, a = (hash(i + 123) - 0.5) * (i % 3 ? 1.1 : 3), l = 130 + hash(i + 201) * 190;
      g.lineWidth = 13 + hash(i + 17) * 12; g.beginPath(); g.moveTo(x - Math.sin(a) * l, y - Math.cos(a) * l); g.lineTo(x + Math.sin(a) * l, y + Math.cos(a) * l); g.stroke();
    }
    g.fillStyle = "#12161c"; g.fillRect(0, 0, w, 10); g.fillRect(0, h - 14, w, 14); for (const x of [0, w * 0.2, w * 0.5, w * 0.8, w - 8]) g.fillRect(x - 3, 0, 9, h);
  });
  /* A storefront's upper lights: aluminum frame, mint and white panels, a louver at the left. */
  const lights = canvas(1024, 256, (g, w, h) => {
    g.fillStyle = "#a2a7a8"; g.fillRect(0, 0, w, h);
    const p = (x0, x1, y0, y1, c) => { g.fillStyle = c; g.fillRect(x0 * w, y0 * h, (x1 - x0) * w, (y1 - y0) * h); };
    p(0.05, 0.19, 0.08, 0.94, "#4b4f50"); for (let i = 0; i < 17; i++) p(0.05, 0.19, 0.09 + i * 0.05, 0.115 + i * 0.05, "#b4b8b8");
    for (const [a, b] of [[0.24, 0.5], [0.51, 0.77], [0.82, 0.98]]) { p(a, b, 0.09, 0.27, "#a9c4bb"); p(a, b, 0.76, 0.93, "#a9c4bb"); }
    p(0.24, 0.77, 0.31, 0.72, "#d3d5d4"); p(0.82, 0.98, 0.31, 0.72, "#cfd1cf");
  });
  /* Behind the storefront glass: a dim room, a pale shade or a bright ceiling. Four fronts side by side. */
  const shops = canvas(1024, 256, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, i === 1 ? "#8fa6a0" : "#56544c"); s.addColorStop(0.4, i === 1 ? "#6d8480" : "#3f3d37"); s.addColorStop(1, i === 1 ? "#5d736f" : "#2b2c2b");
      g.fillStyle = s; g.fillRect(x, 0, 256, h); g.fillStyle = "rgba(168,196,186,0.75)"; if (i % 2 === 0) g.fillRect(x, 0, 256, 34);
      if (i !== 1) { g.fillStyle = "rgba(255,240,205,0.85)"; for (const [a, b] of [[60, 52], [110, 60], [165, 50], [210, 62]]) g.fillRect(x + a, b, 14, 5); g.fillStyle = "rgba(150,140,118,0.45)"; g.fillRect(x + 176, 70, 44, 186); }
      g.fillStyle = "rgba(196,212,218,0.09)"; g.beginPath(); g.moveTo(x + 40, h); g.lineTo(x + 130, 0); g.lineTo(x + 180, 0); g.lineTo(x + 90, h); g.fill();
    }
  });
  /* The whole main roof: white membrane, seams across it, worn and wet patches where the aerial shows them. */
  const membrane = canvas(1024, 576, (g, w, h) => {
    g.fillStyle = "#e4e3dd"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(120,118,108,0.16)"; for (let i = 1; i < 22; i++) g.fillRect(0, i * h / 22, w, 1);
    const blot = (u, v, r, a) => { for (let i = 0; i < 7; i++) { const x = (u + (hash(u * 3 + i) - 0.5) * r * 1.5) / W * w, y = (v + (hash(v * 5 + i) - 0.5) * r) / D * h, q = r * (0.5 + hash(i + u) * 0.6) / W * w; const s = g.createRadialGradient(x, y, 0, x, y, q); s.addColorStop(0, "rgba(96,84,62," + a + ")"); s.addColorStop(1, "rgba(96,84,62,0)"); g.fillStyle = s; g.fillRect(x - q, y - q, q * 2, q * 2); } };
    for (const [u, v, r, a] of [[7.5, 9.8, 1.8, 0.28], [4.8, 12.6, 1.2, 0.13], [19, 4, 1.4, 0.18], [6.5, 31.4, 1.6, 0.14], [5.5, 26.5, 1.1, 0.12], [17.5, 22.5, 1.5, 0.08], [38, 2.3, 1.7, 0.2], [44, 2, 1.7, 0.2], [29, 2.8, 1.3, 0.12], [17, 14.5, 1.6, 0.22], [33, 2, 1.3, 0.16], [57.6, 16, 1.5, 0.2], [1.1, 6, 0.8, 0.12], [1.1, 16, 0.9, 0.12], [1.2, 23, 0.9, 0.12], [22, 34.5, 1.4, 0.14], [45.5, 34.5, 1.2, 0.14]]) blot(u, v, r, a);
  });
  /* Small roof tiles, for the terrace. */
  const tiles = (base) => canvas(256, 256, (g, w) => {
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { g.fillStyle = rgb(base, (hash(r * 17 + c * 5 + base[1]) - 0.5) * 34); g.fillRect(c * 32, r * 32, 32, 32); g.fillStyle = "rgba(70,60,48,0.35)"; g.fillRect(c * 32, r * 32, 32, 2); g.fillRect(c * 32, r * 32, 2, 32); }
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    marble: mat(stone([222, 215, 199], 7, 1, 2, "rgba(120,110,92,0.24)", "rgba(96,84,62,0.045)"), 0xffffff, 0.85),
    base: mat(stone([180, 171, 155], 12, 2, 4, "rgba(62,56,46,0.8)", "rgba(70,60,44,0.05)"), 0xffffff, 0.88),
    plinth: mat(null, 0x77716e, 0.8), groove: mat(null, 0x7c7263, 0.95), band: mat(null, 0xaeb0aa, 0.85), strip: mat(null, 0x6b6660, 0.6), knee: mat(null, 0x252524, 0.6),
    glass: mat(panes, 0xffffff, 0.5, 0.1), foot: mat(null, 0x56625f, 0.55, 0.05), head: mat(null, 0x222728, 0.55, 0.05), alu: mat(null, 0xa9aca9, 0.62, 0.15),
    web: mat(web, 0xffffff, 0.75, 0.1), lights: mat(lights, 0xffffff, 0.6), shops: mat(shops, 0xffffff, 0.5, 0.05), maroon: mat(null, 0x3d1a1d, 0.65),
    door: mat(null, 0x8b867b, 0.85), soffit: mat(null, 0x55524c, 0.95), dark: mat(null, 0x2b2d2f, 0.85), roof: mat(membrane, 0xffffff, 0.93), white: mat(null, 0xe2e0d8, 0.92),
    cream: mat(null, 0xd9d1bb, 0.9), tan: mat(null, 0xbe9f63, 0.9), duct: mat(null, 0x8d979b, 0.65, 0.2), unit: mat(null, 0xb9b7af, 0.75, 0.1), rust: mat(null, 0x6d5138, 0.9),
    brick: mat(tiles([164, 138, 112]), 0xffffff, 0.95), paver: mat(tiles([150, 149, 143]), 0xffffff, 0.95), leaf: mat(null, 0x4f6238, 0.95), lowroof: mat(null, 0x5b5d5a, 0.95),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { marble: [4, 7.07], base: [2.2, 5.12], brick: [3.2, 3.2], paver: [4.8, 4.8] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One four-sided face, corners counterclockwise from outside. uv lists four pairs; normals, when given, one per corner. */
  const quad = (m, a, b, c, d, uv, normals) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] };
    if (!normals) {
      const p = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], q = [d[0] - b[0], d[1] - b[1], d[2] - b[2]];
      const n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...n) || 1;
      const k = n.map((v) => v / l); normals = [k, k, k, k];
    }
    uv ??= [[0, 0], [1, 0], [1, 1], [0, 1]]; const pts = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) { h.pos.push(...pts[i]); h.nor.push(...normals[i]); h.uv.push(...uv[i]); }
  };
  /* A wall's own frame: s metres along it from the left as seen from outside, y up, d metres out from it. */
  const frame = (x, z, dx, dz) => ({
    at: (s, y, d) => [x + dx * s - dz * d, y, z + dz * s + dx * d],
    dir: (s, y, d) => { const l = Math.hypot(s, y, d) || 1; return [(dx * s - dz * d) / l, y / l, (dz * s + dx * d) / l]; },
    sub: (s0, d0, s1, d1) => { const l = Math.hypot(s1 - s0, d1 - d0), a = (s1 - s0) / l, b = (d1 - d0) / l; return [frame(x + dx * s0 - dz * d0, z + dz * s0 + dx * d0, dx * a - dz * b, dz * a + dx * b), l]; },
  });
  /* Texture coordinates by distance for a face from (s0, y0) to (s1, y1). */
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; const o = m === "base" ? PLINTH : 0; return [[s0 / w, (y0 - o) / h], [s1 / w, (y0 - o) / h], [s1 / w, (y1 - o) / h], [s0 / w, (y1 - o) / h]]; };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) quad(m, p(s0, y0, d1), p(s1, y0, d1), p(s1, y1, d1), p(s0, y1, d1), span(m, s0, s1, y0, y1));
    if (faces.includes("l")) quad(m, p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0), span(m, d0, d1, y0, y1));
    if (faces.includes("r")) quad(m, p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1), span(m, d0, d1, y0, y1));
    if (faces.includes("t")) quad(m, p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0), span(m, s0, s1, d0, d1));
    if (faces.includes("b")) quad(m, p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1), span(m, s0, s1, d0, d1));
  };
  let serial = 0;
  /* Texture coordinates of the next window in the row of eight. */
  const pane = () => { const i = Math.floor(hash(serial++) * 8) / 8; return [[i, 0], [i + 0.125, 0], [i + 0.125, 1], [i, 1]]; };
  /* A flat wall from s0 to s1 and y0 to y1, cut round every opening {s0, s1, y0, y1}, d metres out from the wall line. */
  const wall = (F, m, s0, s1, y0, y1, holes = [], d = 0) => {
    const hs = holes.filter((q) => q.s1 > s0 && q.s0 < s1 && q.y1 > y0 && q.y0 < y1);
    const ys = [...new Set([y0, y1, ...hs.flatMap((q) => [q.y0, q.y1])].map((v) => Math.min(y1, Math.max(y0, v))))].sort((a, b) => a - b);
    const face = (a, b, c, e) => { if (b - a > 1e-3) quad(m, F.at(a, c, d), F.at(b, c, d), F.at(b, e, d), F.at(a, e, d), span(m, a, b, c, e)); };
    for (let i = 0; i + 1 < ys.length; i++) {
      const [c, e] = [ys[i], ys[i + 1]]; let s = s0;
      for (const q of hs.filter((v) => v.y0 <= c + 1e-6 && v.y1 >= e - 1e-6).sort((a, b) => a.s0 - b.s0)) { face(s, q.s0, c, e); s = Math.max(s, q.s1); }
      face(s, s1, c, e);
    }
  };
  /* The sides, head and foot of an opening, from depth d in to back. top = false leaves out the head, for an arch. */
  const jambs = (F, m, q, back, d = 0, top = true) => {
    const p = F.at, { s0, s1, y0, y1 } = q, r = d - back;
    quad(m, p(s0, y0, d), p(s0, y0, r), p(s0, y1, r), p(s0, y1, d), span(m, 0, back, y0, y1)); quad(m, p(s1, y0, r), p(s1, y0, d), p(s1, y1, d), p(s1, y1, r), span(m, 0, back, y0, y1));
    quad(m, p(s0, y0, d), p(s1, y0, d), p(s1, y0, r), p(s0, y0, r)); if (top) quad(m, p(s0, y1, r), p(s1, y1, r), p(s1, y1, d), p(s0, y1, d));
  };
  /* A free-standing box in the building's own frame, with its own top. No faces against the roof. */
  const block = (m, x0, x1, y0, y1, z0, z1, top = m) => {
    for (const [x, z, dx, dz, l] of [[x0, z1, 1, 0, x1 - x0], [x1, z1, 0, -1, z1 - z0], [x1, z0, -1, 0, x1 - x0], [x0, z0, 0, 1, z1 - z0]]) box(frame(x, z, dx, dz), m, 0, l, y0, y1, 0, 0, "f");
    quad(top, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], span(top, x0, x1, -z1, -z0));
  };
  /* A level face. down = true faces the ground. */
  const flat = (m, x0, x1, z0, z1, y, down = false) => { const uv = span(m, x0, x1, -z1, -z0); down ? quad(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]) : quad(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], uv); };

  /* ---------- the four walls ---------- */
  /* s runs from the left as seen from outside. d = 0 is the face of the stone piers, the building's outermost line. */
  const JACKSON = frame(X1, Z0, -1, 0), CLARK = frame(X1, Z1, 0, -1), PLAZA = frame(X0, Z0, 0, 1), SOUTH = frame(X0, Z1, 1, 0);
  /* One pier: stone base with a groove down its face, granite foot, cap, and the marble shaft. The end piers leave a square notch at the corner. */
  const pier = (F, c, first, last, y0) => {
    const h = BASE_W / 2, notch = FIRST - h, a = c - h, b = c + h, gr = 0.07, dl = first ? -notch : GLASS_D, dr = last ? -notch : GLASS_D;
    for (const [p, q] of [[a, c - gr], [c + gr, b]]) box(F, "base", p, q, y0, BASE_TOP, 0, 0, "f");
    box(F, "groove", c - gr, c + gr, y0, 11, -0.06, -0.06, "f"); box(F, "base", c - gr, c + gr, 11, BASE_TOP, 0, 0, "f"); quad("groove", F.at(c - gr, 11, -0.06), F.at(c + gr, 11, -0.06), F.at(c + gr, 11, 0), F.at(c - gr, 11, 0));
    quad("groove", F.at(c - gr, y0, 0), F.at(c - gr, y0, -0.06), F.at(c - gr, 11, -0.06), F.at(c - gr, 11, 0)); quad("groove", F.at(c + gr, y0, -0.06), F.at(c + gr, y0, 0), F.at(c + gr, 11, 0), F.at(c + gr, 11, -0.06));
    box(F, "base", a, b, y0, BASE_TOP, dl, 0, "l"); box(F, "base", a, b, y0, BASE_TOP, dr, 0, "r");
    /* The base's top, and the stepped cap that carries the narrower shaft */
    const t = SHAFT_W / 2, sl = first ? -(FIRST - t) : GLASS_D, sr = last ? -(FIRST - t) : GLASS_D;
    quad("base", F.at(a, BASE_TOP, 0), F.at(b, BASE_TOP, 0), F.at(b, BASE_TOP, first || last ? -notch : GLASS_D), F.at(a, BASE_TOP, first || last ? -notch : GLASS_D));
    box(F, "marble", c - t - 0.1, c + t + 0.1, BASE_TOP, BASE_TOP + 0.17, sl + 0.1, SHAFT_D + 0.09, "fltr");
    box(F, "marble", c - t, c + t, BASE_TOP, TOP, SHAFT_D, SHAFT_D, "f"); box(F, "marble", c - t, c + t, BASE_TOP, TOP, sl, SHAFT_D, "l"); box(F, "marble", c - t, c + t, BASE_TOP, TOP, sr, SHAFT_D, "r");
    if (y0 < PLINTH + 0.01) box(F, "plinth", a - 0.06, b + 0.06, 0, PLINTH, first || last ? -notch + 0.06 : GLASS_D, 0.06, "flrt");
  };
  /* The upper windows of one bay: three uprights, and on every floor a gray foot panel, clear glass and a dark head panel between crossbars. */
  const windows = (F, c) => {
    const l = c + SHAFT_W / 2, r = c + BAY - SHAFT_W / 2, m = c + BAY / 2, d = GLASS_D, cols = [l, m - 1.465, m, m + 1.465, r];
    const bar = (y, t, o) => box(F, "alu", l, r, y - t / 2, y + t / 2, d, d + o, "ftb");
    box(F, "head", l, r, SILL, SLAB, d, d, "f"); bar(9.98, 0.07, 0.07); bar(10.56, 0.07, 0.07);
    for (let k = 0; k < FLOORS; k++) {
      const y = SLAB + k * PITCH, e = Math.min(y + PITCH, GLASS_TOP);
      box(F, "foot", l, r, y, y + FOOT, d, d, "f"); box(F, "head", l, r, y + LIGHT, e, d, d, "f");
      for (let i = 0; i < 4; i++) quad("glass", F.at(cols[i], y + FOOT, d), F.at(cols[i + 1], y + FOOT, d), F.at(cols[i + 1], y + LIGHT, d), F.at(cols[i], y + LIGHT, d), pane());
      bar(y, 0.15, 0.1); bar(y + FOOT, 0.07, 0.07); bar(y + LIGHT, 0.07, 0.07);
    }
    for (const s of cols.slice(1, 4)) box(F, "alu", s - 0.055, s + 0.055, SILL, GLASS_TOP, d, d + 0.17, "flr");
    box(F, "alu", l, l + 0.09, SILL, GLASS_TOP, d, d + 0.12, "fr"); box(F, "alu", r - 0.09, r, SILL, GLASS_TOP, d, d + 0.12, "fl");
  };
  /* The stone and polished bands under the windows, and the black screen below them. */
  const mezzanine = (F, c, y0 = HEAD) => {
    const l = c + BASE_W / 2, r = c + BAY - BASE_W / 2;
    box(F, "band", l, r, 9.02, SILL, GLASS_D, -0.55, "ftb"); box(F, "strip", l, r, 8.68, 9.02, -0.66, -0.66, "f"); box(F, "band", l, r, SCREEN, 8.68, GLASS_D, -0.55, "ftb");
    const p = F.at, d = -0.42; quad("web", p(l + 0.03, y0, d), p(r - 0.03, y0, d), p(r - 0.03, SCREEN - 0.04, d), p(l + 0.03, SCREEN - 0.04, d));
    box(F, "dark", l + 0.03, r - 0.03, y0, SCREEN - 0.04, GLASS_D, d, "tb");
  };
  /* The street level of one bay. kind: "shop", "entrance" or "garage". */
  const street = (F, c, i, kind) => {
    const l = c + BASE_W / 2, r = c + BAY - BASE_W / 2, m = c + BAY / 2, d = GLASS_D, p = F.at;
    if (kind === "garage") {
      box(F, "base", l, r, 4.3, HEAD, -0.5, -0.5, "f"); flatWall(F, "soffit", l, r, 4.3, -1.7, -0.5); box(F, "door", l + 0.35, r - 0.35, 0, 4.3, -1.7, -1.7, "f");
      box(F, "band", l, l + 0.35, 0, 4.3, -1.7, -0.6, "fr"); box(F, "band", r - 0.35, r, 0, 4.3, -1.7, -0.6, "fl"); for (const y of [0.9, 1.8, 2.7, 3.6]) box(F, "soffit", l + 0.35, r - 0.35, y, y + 0.05, -1.7, -1.66, "ftb"); return;
    }
    const doors = kind === "entrance", foot = doors ? 0 : 0.42, col = [l + 0.06, m - 1.47, m + 1.47, r - 0.06];
    quad("lights", p(l, 3.76, d), p(r, 3.76, d), p(r, HEAD, d), p(l, HEAD, d));
    if (!doors) { box(F, "knee", l, r, 0, 0.36, d, -0.72, "ft"); box(F, "alu", l, r, 0.36, 0.44, d, -0.76, "ftb"); }
    /* Three panes, each showing part of the painted room */
    const q = Math.floor(hash(i * 3.7 + c) * 4) / 4;
    for (const [a, b, u, v] of [[l, m - 1.47, 0, 0.05], [m - 1.47, m + 1.47, 0.05, 0.2], [m + 1.47, r, 0.2, 0.25]]) quad("shops", p(a, foot, d), p(b, foot, d), p(b, 3.76, d), p(a, 3.76, d), [[q + u, 0], [q + v, 0], [q + v, 1], [q + u, 1]]);
    for (const s of col) box(F, "alu", s - 0.07, s + 0.07, foot, HEAD, d, d + 0.14, "flr"); box(F, "alu", l, r, 3.68, 3.84, d, d + 0.12, "ftb");
    /* Dark red frames on the narrow side windows, with a crossbar */
    for (const [a, b] of [[l + 0.13, m - 1.54], [m + 1.54, r - 0.13]]) { box(F, "maroon", a, b, 2.2, 2.28, d, d + 0.09, "ftb"); box(F, "maroon", a, a + 0.06, foot, 3.68, d, d + 0.09, "fr"); box(F, "maroon", b - 0.06, b, foot, 3.68, d, d + 0.09, "fl"); }
    /* Glass doors between uprights, with bars to push */
    if (doors) { box(F, "alu", m - 1.4, m + 1.4, 2.5, 2.62, d, d + 0.12, "ftb"); for (const s of [-0.7, 0, 0.7]) box(F, "alu", m + s - 0.05, m + s + 0.05, 0, 2.5, d, d + 0.12, "flr"); for (const s of [-1.05, -0.35, 0.35, 1.05]) { box(F, "alu", m + s - 0.26, m + s + 0.26, 1.02, 1.09, d + 0.05, d + 0.14, "ftb"); box(F, "alu", m + s - 0.3, m + s + 0.3, 0.02, 0.2, d, d + 0.06, "ft"); } }
  };
  /* A ceiling facing down between depths d0 and d1. */
  const flatWall = (F, m, s0, s1, y, d0, d1) => { const p = F.at; quad(m, p(s0, y, d0), p(s1, y, d0), p(s1, y, d1), p(s0, y, d1)); };
  /* One side of the tower. kinds gives each bay's street level; null leaves it out, where the garage entrance covers it. */
  const side = (F, len, kinds) => {
    const n = kinds.length;
    for (let i = 0; i <= n; i++) pier(F, FIRST + i * BAY, i === 0, i === n, kinds[0] === null ? LOW.roof : PLINTH);
    for (let i = 0; i < n; i++) { const c = FIRST + i * BAY; windows(F, c); mezzanine(F, c); if (kinds[i]) street(F, c, i, kinds[i]); }
    /* The pale band under the roof: its face, its underside over the glass, and its top edge */
    const t = FIRST - SHAFT_W / 2, d = SHAFT_D;
    for (let i = 0; i < n; i++) { const a = FIRST + i * BAY + SHAFT_W / 2, b = a + BAY - SHAFT_W; box(F, "marble", a, b, GLASS_TOP, TOP, GLASS_D, d, "fb"); }
    const p = F.at, IN = 1.35; quad("white", p(t, TOP, d), p(len - t, TOP, d), p(len - IN, TOP, -IN), p(IN, TOP, -IN)); quad("white", p(len - IN, ROOF, -IN), p(IN, ROOF, -IN), p(IN, TOP, -IN), p(len - IN, TOP, -IN));
  };
  const shop = (n) => Array(n).fill("shop"), J = shop(11), P = shop(6), C = shop(6);
  J[5] = "entrance"; P[5] = "entrance"; C[0] = "garage"; C[1] = "entrance";
  side(JACKSON, W, J); side(CLARK, D, C); side(PLAZA, D, P); side(SOUTH, W, Array(11).fill(null));
  /* The notched corners' small roof pieces */
  for (const [x, z, a, b] of [[X0, Z0, 1, 1], [X1, Z0, -1, 1], [X1, Z1, -1, -1], [X0, Z1, 1, -1]]) {
    const t = FIRST - SHAFT_W / 2, pts = [[x + a * t, TOP, z - b * SHAFT_D], [x + a * 1.35, TOP, z + b * 1.35], [x - a * SHAFT_D, TOP, z + b * t], [x + a * t, TOP, z + b * t]];
    a * b > 0 ? quad("white", pts[3], pts[2], pts[1], pts[0]) : quad("white", pts[3], pts[0], pts[1], pts[2]);
  }

  /* ---------- the one-story garage entrance on the south side ---------- */
  {
    const z0 = Z1 - 0.9, z1 = LOW.s, x0 = X0 + 0.55, x1 = X1 - 0.75, n = FIRST - BASE_W / 2, s1 = z1 - Z1 + n, F = frame(x1, z1, 0, -1);   // the front reaches into the tower's notched corner
    flat("lowroof", x0, x1 - 1.2, z0, z1 - 1.3, LOW.roof); block("lowroof", x0 + 0.3, x1 - 1.2, LOW.roof, LOW.strip, z1 - 1.3, z1);
    box(frame(x0, z1, 1, 0), "base", 0, x1 - x0 - 1.2, 0, LOW.roof, 0, 0, "f"); box(frame(x0, z1, 1, 0), "base", x1 - x0 - 1.2, x1 - x0, 0, 4.5, 0, 0, "f");
    /* Clark St: a pale panel over the recessed ramp door */
    block("band", x1 - 1.2, x1, 4.5, LOW.top, Z1 - n, z1); flatWall(F, "soffit", 0, s1, 4.5, -1.2, 0);
    box(frame(X1 - 1.95, Z1 - n, 1, 0), "base", 0, 1.31, 0, 4.5, 0, 0, "f");      // the side of the tower's corner pier, inside the recess
    box(F, "band", 0, 0.8, 0, 4.5, -1.2, 0, "fr"); box(F, "door", 0.8, s1, 0, 4.5, -1.2, -1.2, "f"); for (const y of [0.9, 1.8, 2.7, 3.6]) box(F, "soffit", 0.8, s1, y, y + 0.05, -1.2, -1.16, "ftb");
    /* The plaza end: a plain stone wall with a pair of doors */
    const G = frame(x0, z0, 0, 1), l = z1 - z0; box(G, "base", 0, l, 0, LOW.strip, 0, 0, "f"); quad("base", [x0 + 0.3, LOW.strip, z0], [x0, LOW.strip, z0], [x0, LOW.strip, z1], [x0 + 0.3, LOW.strip, z1]);
    quad("base", [x0 + 0.3, LOW.roof, z1 - 1.3], [x0 + 0.3, LOW.roof, z0], [x0 + 0.3, LOW.strip, z0], [x0 + 0.3, LOW.strip, z1 - 1.3]);
    box(G, "dark", 2, 4, 0, 2.5, 0, 0.06, "flrt");
  }

  /* ---------- the roof ---------- */
  /* Places on the roof: u metres from the plaza side, v metres from the Jackson Blvd side. */
  const rx = (u) => X0 + u, rz = (v) => Z0 + v;
  quad("roof", [rx(1.35), ROOF, rz(D - 1.35)], [rx(W - 1.35), ROOF, rz(D - 1.35)], [rx(W - 1.35), ROOF, rz(1.35)], [rx(1.35), ROOF, rz(1.35)]);
  const rb = (m, u0, u1, v0, v1, y0, y1, top) => block(m, rx(u0), rx(u1), y0, y1, rz(v0), rz(v1), top);
  /* A thin edge on top of a box */
  const edge = (u0, u1, v0, v1, y, m = "white") => { const t = 0.22, o = 0.06, h = 0.18; rb(m, u0 - o, u1 + o, v0 - o, v0 + t, y - 0.1, y + h); rb(m, u0 - o, u1 + o, v1 - t, v1 + o, y - 0.1, y + h); rb(m, u0 - o, u0 + t, v0 + t, v1 - t, y - 0.1, y + h); rb(m, u1 - t, u1 + o, v0 + t, v1 - t, y - 0.1, y + h); };
  const PH = 95.2, UP = 102.2;
  /* The penthouse: a long part, a second one set toward Clark St, and the tall elevator house, tan on its plaza side */
  rb("cream", 23, 47.9, 5.6, 25.9, ROOF, PH, "white"); rb("cream", 47.9, 56.2, 5.6, 23.2, ROOF, PH, "white"); rb("cream", 47.9, 60.3, 23.2, 30, ROOF, PH, "white");
  rb("cream", 32.7, 48.4, 14.6, 25.5, PH, UP, "white"); box(frame(rx(32.7), rz(14.6), 0, 1), "tan", 0, 10.9, PH + 0.05, UP - 0.1, 0, 0.06, "flrtb"); edge(32.7, 48.4, 14.6, 25.5, UP);
  rb("cream", 43.4, 48.4, 11, 14.55, PH, 98.6, "white");
  /* Tall dark louvers along the penthouse's Jackson Blvd side */
  for (const s of [26.2, 28.4, 30.6, 32.8, 35]) box(frame(rx(56.2), rz(5.6), -1, 0), "dark", 56.2 - s - 1.2, 56.2 - s, ROOF + 0.8, PH - 0.9, 0, 0.06, "flrtb");
  box(frame(rx(23), rz(5.6), 0, 1), "tan", 13.4, 14.4, ROOF, ROOF + 2.1, 0, 0.06, "flrt");
  /* A fan in a ring, seen from above */
  const fan = (u, v, y, R, m = "unit") => {
    const n = 16, at = (i, r, yy) => [rx(u) + Math.cos(i * 2 * Math.PI / n) * r, yy, rz(v) + Math.sin(i * 2 * Math.PI / n) * r];
    for (let i = 0; i < n; i++) { quad(m, at(i + 1, R, y), at(i, R, y), at(i, R, y + 0.3), at(i + 1, R, y + 0.3)); quad(m, at(i + 1, R, y + 0.3), at(i, R, y + 0.3), at(i, R * 0.85, y + 0.3), at(i + 1, R * 0.85, y + 0.3)); quad("dark", at(i + 1, R * 0.85, y + 0.3), at(i, R * 0.85, y + 0.3), at(i, 0, y + 0.07), at(i + 1, 0, y + 0.07)); }
  };
  /* The cooling unit on the elevator house, silver and tan */
  rb("unit", 42.7, 45.1, 16.7, 20.3, UP + 0.2, 104); rb("tan", 42.7, 45.1, 20.35, 23, UP + 0.2, 104.1); fan(43.9, 21.65, 104.1, 1); box(frame(rx(42.7), rz(16.7), 0, 1), "dark", 0.3, 3.3, UP + 0.5, 103.7, 0, 0.06, "flrtb");
  /* Two tan air handlers near the terrace, and small condensers */
  rb("tan", 26.2, 28.4, 21.4, 24.6, PH, 97.4); rb("tan", 29.8, 32.2, 22.2, 24.2, PH, 98); rb("dark", 29.8, 32.2, 24.2, 25.4, PH, 97.3);
  for (const [u, v] of [[29.6, 9.3], [29.6, 12.6], [33.1, 11.6], [40.6, 11.4]]) { rb("unit", u - 0.8, u + 0.8, v - 0.7, v + 0.7, PH, PH + 1.15); for (const o of [-0.38, 0.38]) fan(u + o, v, PH + 1.15, 0.3, "dark"); }
  /* The gray duct: along the penthouse, round a corner, and four branches over its plaza side */
  rb("duct", 28.3, 38.4, 6.6, 7.6, PH + 0.5, PH + 1.5); rb("duct", 27.2, 28.3, 6.6, 15, PH + 0.5, PH + 1.5); rb("duct", 38.4, 39.4, 5.2, 7.6, PH + 0.5, PH + 1.5); rb("duct", 38.4, 39.4, 4.4, 5.2, ROOF + 0.8, PH + 1.5);
  for (const v of [9, 10.5, 12.4, 13.9]) { rb("duct", 22.8, 27.2, v, v + 0.8, PH + 0.6, PH + 1.3); rb("duct", 22.1, 22.8, v, v + 0.8, 93.6, PH + 1.3); }
  /* Ducts climbing the elevator house, and a vent pipe */
  for (const u of [34.2, 36.2, 38]) rb("duct", u, u + 0.9, 13.6, 14.6, PH + 0.3, PH + 3.6); rb("unit", 52, 52.35, 26, 26.35, PH, PH + 2.2);

  /* The rusted steel frame on the open west roof: two rails, ties and splayed legs */
  const beam = (m, a, b, w, h) => { const dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz), F = frame(rx(a[0]), rz(a[2]), dx / l, dz / l), p = F.at, y0 = a[1], y1 = b[1], t = w / 2;
    quad(m, p(0, y0, t), p(l, y1, t), p(l, y1 + h, t), p(0, y0 + h, t)); quad(m, p(l, y1, -t), p(0, y0, -t), p(0, y0 + h, -t), p(l, y1 + h, -t)); quad(m, p(0, y0 + h, t), p(l, y1 + h, t), p(l, y1 + h, -t), p(0, y0 + h, -t));
    quad(m, p(0, y0, -t), p(0, y0, t), p(0, y0 + h, t), p(0, y0 + h, -t)); quad(m, p(l, y1, t), p(l, y1, -t), p(l, y1 + h, -t), p(l, y1 + h, t)); quad(m, p(0, y0, -t), p(l, y1, -t), p(l, y1, t), p(0, y0, t)); };
  const fy = ROOF + 0.55; for (const u of [14.2, 16.4]) beam("rust", [u, fy, 6.8], [u, fy, 12.8], 0.18, 0.25);
  for (const v of [7, 9.2, 10.2, 12.6]) beam("rust", [14.3, fy + 0.02, v], [16.3, fy + 0.02, v], 0.14, 0.2); for (const v of [6.72, 12.88]) beam("rust", [12.3, ROOF + 0.3, v], [18.3, ROOF + 0.3, v], 0.18, 0.24);
  for (const [a, b] of [[12.5, 14.1], [18.1, 16.5]]) { beam("rust", [a, ROOF + 0.3, 6.95], [b, fy, 9.2], 0.13, 0.18); beam("rust", [a, ROOF + 0.3, 12.65], [b, fy, 10.2], 0.13, 0.18); }
  for (const u of [12.4, 18.2]) for (const v of [6.72, 12.88]) rb("dark", u - 0.2, u + 0.2, v - 0.2, v + 0.2, ROOF, ROOF + 0.3);

  /* ---------- the roof terrace on the south side ---------- */
  const DY = ROOF + 0.16;
  rb("dark", 21.9, 33, 26.2, 31, ROOF, DY, "brick"); rb("dark", 34.2, 39.2, 26.2, 30.9, ROOF, DY, "paver"); rb("unit", 25, 31.4, 31.3, 34.6, ROOF, DY + 0.05, "white"); rb("unit", 31.8, 41.4, 31.3, 34.8, ROOF, DY - 0.05, "white");
  /* Railings: posts and two rails */
  const rail = (u0, v0, u1, v1) => { const l = Math.hypot(u1 - u0, v1 - v0), n = Math.max(1, Math.round(l / 1.8)); for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n, v = v0 + (v1 - v0) * i / n; rb("dark", u - 0.03, u + 0.03, v - 0.03, v + 0.03, ROOF, ROOF + 1.22); } for (const y of [0.66, 1.16]) beam("dark", [u0, ROOF + y, v0], [u1, ROOF + y, v1], 0.05, 0.05); };
  rail(21.6, 17.2, 21.6, 31.2); rail(21.6, 31.2, 24.6, 31.2); rail(24.6, 31.2, 24.6, 35.1); rail(24.6, 35.1, 41.7, 35.1); rail(41.7, 35.1, 41.7, 26.4);
  /* The white steel trellis: three posts, beams and slats across the corner */
  const ty = ROOF + 2.9; for (const [u, v] of [[31.6, 29.4], [31.6, 34.6], [36.8, 34.6]]) rb("unit", u - 0.09, u + 0.09, v - 0.09, v + 0.09, ROOF, ty);
  beam("unit", [31.6, ty, 29.2], [31.6, ty, 34.8], 0.16, 0.2); beam("unit", [31.4, ty - 0.02, 34.6], [37, ty - 0.02, 34.6], 0.14, 0.2); beam("unit", [31.5, ty + 0.01, 29.3], [36.9, ty + 0.01, 34.7], 0.12, 0.21);
  for (let i = 1; i < 9; i++) beam("unit", [31.7, ty + 0.06, 29.4 + i * 0.58], [31.6 + i * 0.58, ty + 0.06, 29.4 + i * 0.58], 0.06, 0.08);
  /* Planters with low shrubs */
  for (const [u0, u1, v0, v1] of [[42.3, 45.9, 28.6, 30], [42.3, 43.6, 30.3, 35], [24, 26.4, 26.3, 26.9]]) { rb("dark", u0, u1, v0, v1, ROOF, ROOF + 0.55); rb("leaf", u0 + 0.1, u1 - 0.1, v0 + 0.1, v1 - 0.1, ROOF + 0.55, ROOF + 1.05); }
  /* Condensers toward Clark St: a pair of small ones and three large ones with pipes to the penthouse */
  for (const u of [48.4, 50]) { rb("unit", u - 0.65, u + 0.65, 31.6, 33.6, ROOF + 0.25, ROOF + 1.5); for (const v of [32.1, 33.1]) fan(u, v, ROOF + 1.5, 0.4, "dark"); }
  for (const u of [54, 56.7, 59.3]) { rb("unit", u - 0.95, u + 0.95, 31.6, 34.3, ROOF + 0.5, ROOF + 3); fan(u, 32.3, ROOF + 3, 0.58); fan(u, 33.6, ROOF + 3, 0.58); for (const o of [-0.7, 0.5]) for (const v of [31.7, 34]) rb("dark", u + o, u + o + 0.2, v, v + 0.2, ROOF, ROOF + 0.5); box(frame(rx(u - 0.95), rz(34.3), 1, 0), "dark", 0.2, 1.7, ROOF + 0.8, ROOF + 2.7, 0, 0.06, "flrtb"); beam("duct", [u, ROOF + 1.9, 30.02], [u, ROOF + 1.9, 31.58], 0.25, 0.25); }
  /* Two curbs and a hatch on the east roof, and the window-washing track along Clark St and the south side */
  for (const [u, v] of [[62.3, 7], [62.6, 18], [10, 9.5], [10.5, 28]]) rb("unit", u - 0.18, u + 0.18, v - 0.18, v + 0.18, ROOF, ROOF + 0.4, "dark"); rb("unit", 20.6, 21.4, 27.4, 28.8, ROOF, ROOF + 0.9);
  beam("dark", [1.9, ROOF + 0.12, D - 1.75], [W - 1.75, ROOF + 0.12, D - 1.75], 0.1, 0.12); beam("dark", [W - 1.75, ROOF + 0.12, 1.9], [W - 1.75, ROOF + 0.12, D - 1.9], 0.1, 0.12);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "111 W Jackson Blvd";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C0 = JACKSON_111_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C0[0] - origin[0]) * k, 0, (origin[1] - C0[1]) * M_LAT);
  return g;
}
