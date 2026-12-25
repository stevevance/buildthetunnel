/*
 * Union League Club of Chicago, 65 W Jackson Blvd, as it stands today: the clubhouse tower by Mundie & Jensen, cornerstone 1925, finished
 * 1926. A granite and limestone base with tall arched windows, a second row of arches in brick, ten floors of plain bedroom windows, and
 * a third row of arches under the cornice. It replaces OpenStreetMap way 73717433. For Chicago Cityscape's Development Map.
 *
 * North: Jackson Blvd. East: Federal St. West: an alley about 3 m wide, then the Metcalfe Federal Building. South: 314 S Federal St, about
 * 27 m tall, built against it. Above the seventh floor the southwest corner is an open light court.
 *
 * Where the numbers come from (sources: union-league-club.md):
 *   - Measured, OpenStreetMap: the place, the turn, 30.5 x 45.2 m. The outline's slight skew (0.5 m) is squared off.
 *   - Measured, the State's 2022 LiDAR above the street: roof edge about 82 m, raised roof 85 m, roof houses 88 to 92 m, court roof 31 m.
 *   - Scaled from two 2013 photos, corrected for perspective (+-0.5 m): every level on Jackson Blvd, its bays and windows, and the first
 *     bay on Federal St.
 *   - The County's 2025 aerial: what stands on the roof.
 * Assumed: Federal St south of its second bay, the alley, court and south walls, relief depths, colors of the roof houses' walls, grime.
 * About 39,500 triangles, 21 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in monadnock-building.
 * No lettering, figures, flags or signs: ornament is plain relief.
 */
export const UNION_LEAGUE_CLUB_CENTRE = [-87.630025, 41.877873];
export const UNION_LEAGUE_CLUB_BBOX = [-87.630218, 41.877662, -87.629816, 41.878090];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.877873 * Math.PI / 180);
const TURN = 0.0179;                                              // the Jackson front's turn from due east, radians
const X0 = -14.93, X1 = 15.53, Z0 = -22.36, Z1 = 22.8;            // the walls, square to the front
const W = X1 - X0, D = Z1 - Z0;
/* OpenStreetMap way 73717433, metres east and south of the center */
const OUTLINE = [[-14.41, 23.06], [-15.17, -7.41], [-15.44, -22.09], [-0.97, -22.35], [0.7, -22.38], [2.27, -22.4], [15.24, -22.64], [15.31, -17.45], [15.35, -13.87], [15.4, -10.31], [15.82, 22.52], [-14.41, 23.06]];

/* Heights: granite, limestone, the first cornice, the brick, the ten bedroom floors, the upper cornice, the roof, the top cornice. */
const GRANITE = 2.25, STONE = 20.9, BRICK = 22.6, SHAFT = 32.05, PITCH = 3.545, WIN = 2.05, ROOF = 82.1, TOP = 82.9;
/* The light court: its corner steps, and the low roof at its foot. */
const CX = -2, CX2 = -7.2, CZ = -5.5, CZ2 = 0.2, LOW = 31.3;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function unionLeagueClubBuildingFootprints(origin = UNION_LEAGUE_CLUB_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = UNION_LEAGUE_CLUB_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildUnionLeagueClub({ THREE, origin = UNION_LEAGUE_CLUB_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Courses of blocks or bricks in slightly different tones: cols x rows to a tile, joints of width j, and faint soot. */
  const courses = (rgb, spread, cols, rows, j, seed, joint) => canvas(512, 512, (g, w, h) => {
    const bw = w / cols, bh = h / rows;
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
      const t = (hash(seed + (c + cols) % cols * 13 + r * 71) - 0.5) * spread, x = c * bw + (r % 2) * bw / 2;
      g.fillStyle = "rgb(" + rgb.map((v) => Math.round(v + t)).join() + ")"; g.fillRect(x, r * bh, bw + 1, bh + 1);
      g.fillStyle = joint; g.fillRect(x, r * bh, j, bh);
    }
    g.fillStyle = joint; for (let r = 0; r < rows; r++) g.fillRect(0, r * bh, w, j);
    for (let i = 0; i < 140; i++) { g.fillStyle = hash(i + seed) > 0.5 ? "rgba(30,24,18,0.05)" : "rgba(235,215,195,0.05)"; const r = 10 + hash(i + 9) * 34; g.fillRect(hash(i + 3) * w, hash(i + 500) * h, r * 1.6, r * 0.6); }
  });
  /* One window in the row of eight: glass, a shade at some height, dark sashes, and bars across when grid is set. */
  const panes = (grid) => canvas(1024, 256, (g) => {
    const blind = grid ? [0, 0.2, 0.4, 0.1, 0, 0.3, 0, 0.2] : [0, 0.35, 0.8, 0.5, 0.12, 0.5, 0, 0.25];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 60, 256);
      s.addColorStop(0, i % 3 ? "#8195a3" : "#5d6c78"); s.addColorStop(0.55, "#475560"); s.addColorStop(1, "#2a333b");
      g.fillStyle = s; g.fillRect(x, 0, 128, 256); g.fillStyle = "#a39d90"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.fillStyle = "#2c2a28"; g.fillRect(x, 0, 9, 256); g.fillRect(x + 119, 0, 9, 256); g.fillRect(x, 0, 128, 10); g.fillRect(x, 244, 128, 12); g.fillRect(x, 122, 128, 9);
      if (grid) { g.fillStyle = "#4a4743"; for (const u of [36, 64, 92]) g.fillRect(x + u, 8, 4, 238); for (const v of [64, 186]) g.fillRect(x + 6, v, 116, 4); }
    }
  });
  /* Behind an arched window: a dark room, cream curtains drawn to the sides, and two lamps. */
  const room = canvas(256, 512, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 90, h); s.addColorStop(0, "#5d6b74"); s.addColorStop(0.45, "#38424a"); s.addColorStop(1, "#23282c"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "#a39b88"; for (const m of [0, 1]) { g.beginPath(); const x = (v) => m ? w - v : v; g.moveTo(x(0), 40); g.lineTo(x(100), 40); g.quadraticCurveTo(x(80), 260, x(34), 380); g.lineTo(x(26), h); g.lineTo(x(0), h); g.fill(); }
    g.strokeStyle = "rgba(60,54,44,0.35)"; g.lineWidth = 3; for (const v of [12, 26, 42, 60]) for (const m of [0, 1]) { g.beginPath(); g.moveTo(m ? w - v : v, 40); g.lineTo(m ? w - v * 0.4 : v * 0.4, h); g.stroke(); }
    g.fillStyle = "rgba(255,214,140,0.7)"; for (const x of [112, 146]) g.fillRect(x, 330, 9, 8);
  });
  /* Shop glass: a dark display with a warm back wall behind a soft reflection. */
  const shop = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 110, h); s.addColorStop(0, "#5a5650"); s.addColorStop(0.5, "#4a3830"); s.addColorStop(1, "#2a2320"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(160,175,185,0.20)"; g.beginPath(); g.moveTo(40, 0); g.lineTo(130, 0); g.lineTo(60, h); g.lineTo(0, h); g.fill(); g.fillStyle = "#6d625a"; g.fillRect(50, 176, 156, 12);
  });
  /* A panel of swags and leaves in low relief, lit from above. */
  const swag = canvas(256, 128, (g, w, h) => {
    g.fillStyle = "#a79e90"; g.fillRect(0, 0, w, h);
    for (const [o, c, l] of [[4, "#726a5e", 12], [0, "#b3aa9b", 9], [-3, "#d0c8ba", 3]]) {
      g.strokeStyle = c; g.lineWidth = l; g.lineCap = "round";
      for (const x of [0, 128]) { g.beginPath(); g.moveTo(x + 14, 34 + o); g.quadraticCurveTo(x + 64, 112 + o, x + 114, 34 + o); g.stroke(); g.beginPath(); g.arc(x + 64, 44 + o, 13, 0, 7); g.stroke(); }
    }
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    granite: mat(courses([150, 141, 130], 7, 2, 4, 2, 12, "rgba(70,62,54,0.35)"), 0xffffff, 0.8),
    stone: mat(courses([190, 179, 163], 15, 3, 6, 5, 45, "rgba(66,56,46,0.80)"), 0xffffff, 0.88),
    trim: mat(null, 0xbab1a1, 0.85), soot: mat(null, 0x8f8779, 0.9), swag: mat(swag, 0xffffff, 0.88),
    brick: mat(courses([148, 113, 102], 22, 8, 24, 1.5, 5, "rgba(60,40,36,0.40)"), 0xffffff, 0.92),
    common: mat(courses([152, 126, 110], 18, 8, 24, 1.5, 77, "rgba(74,56,46,0.36)"), 0xffffff, 0.93),
    glass: mat(panes(false), 0xffffff, 0.5, 0.05), grid: mat(panes(true), 0xffffff, 0.5, 0.05), room: mat(room, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05),
    sash: mat(null, 0x2f2d2b, 0.7), green: mat(null, 0x33413c, 0.7), iron: mat(null, 0x24262a, 0.7, 0.1), bronze: mat(null, 0x7d6237, 0.6, 0.2), lamp: mat(null, 0xe9e6da, 0.6),
    roof: mat(courses([128, 128, 124], 12, 3, 12, 2, 60, "rgba(84,82,76,0.30)"), 0xffffff, 0.95), white: mat(null, 0xdedfdb, 0.9), coping: mat(null, 0xb59a80, 0.88),
    metal: mat(null, 0xbabdba, 0.7, 0.15), dark: mat(null, 0x36342f, 0.85),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { granite: [4.4, 3], stone: [4.05, 3.95], brick: [1.76, 1.68], common: [1.76, 1.68], swag: [2.8, 0.8], roof: [9, 9] };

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
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) quad(m, p(s0, y0, d1), p(s1, y0, d1), p(s1, y1, d1), p(s0, y1, d1), span(m, s0, s1, y0, y1));
    if (faces.includes("l")) quad(m, p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0), span(m, d0, d1, y0, y1));
    if (faces.includes("r")) quad(m, p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1), span(m, d0, d1, y0, y1));
    if (faces.includes("t")) quad(m, p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0), span(m, s0, s1, d0, d1));
    if (faces.includes("b")) quad(m, p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1), span(m, s0, s1, d0, d1));
  };
  /* Points of a half circle from the left side over the top to the right side. */
  const half = (cs, cy, r, n) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [cs + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  /* A raised arch between radii r0 and r1, from depth d0 out to d1: its front, outer edge and underside. */
  const arcBand = (F, m, cs, cy, r0, r1, d0, d1, n = 8) => {
    const a = half(cs, cy, r0, n), b = half(cs, cy, r1, n), p = (q, d) => F.at(q[0], q[1], d);
    for (let i = 0; i < n; i++) {
      quad(m, p(a[i], d1), p(a[i + 1], d1), p(b[i + 1], d1), p(b[i], d1), span(m, i * 0.4, i * 0.4 + 0.4, 0, 0.55));
      quad(m, p(b[i], d1), p(b[i + 1], d1), p(b[i + 1], d0), p(b[i], d0)); quad(m, p(a[i], d0), p(a[i + 1], d0), p(a[i + 1], d1), p(a[i], d1));
    }
  };
  /* A wall panel from s0 to s1 and cy to y1 with a round-headed opening, its curved underside, and glass set back in it. */
  const archWall = (F, m, s0, s1, cy, y1, cs, r, d, back, glass, n = 8) => {
    const pts = half(cs, cy, r, n), p = F.at, [w, h] = TILE[m] ?? [1, 1];
    const face = (a, b) => quad(m, p(a[0], a[1], d), p(b[0], b[1], d), p(b[0], y1, d), p(a[0], y1, d), [[a[0] / w, a[1] / h], [b[0] / w, b[1] / h], [b[0] / w, y1 / h], [a[0] / w, y1 / h]]);
    if (cs - r - s0 > 0.01) face([s0, cy], pts[0]); if (s1 - cs - r > 0.01) face(pts[n], [s1, cy]);
    for (let i = 0; i < n; i++) {
      face(pts[i], pts[i + 1]); quad(m, p(...pts[i], back), p(...pts[i + 1], back), p(...pts[i + 1], d), p(...pts[i], d));
      quad(glass, p(pts[i][0], cy, back), p(pts[i + 1][0], cy, back), p(...pts[i + 1], back), p(...pts[i], back), [[0.03, 0.2], [0.09, 0.2], [0.09, 0.4], [0.03, 0.4]]);
    }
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
  /* A glass pane filling an opening at depth back, in n side-by-side lights. */
  const light = (F, m, q, back, n = 1, uv = pane) => { for (let i = 0; i < n; i++) { const a = q.s0 + (q.s1 - q.s0) * i / n, b = q.s0 + (q.s1 - q.s0) * (i + 1) / n; quad(m, F.at(a, q.y0, -back), F.at(b, q.y0, -back), F.at(b, q.y1, -back), F.at(a, q.y1, -back), uv()); } };
  const whole = () => [[0, 0], [1, 0], [1, 1], [0, 1]];
  /* An opening centered on c, w wide. */
  const hole = (c, w, y0, y1) => ({ s0: c - w / 2, s1: c + w / 2, y0, y1 });
  /* A flat disc or ring on a wall, facing out, with its rim. */
  const disc = (F, m, c, y, r0, r1, d0, d1, n = 8) => {
    const at = (i, r, d) => { const a = -2 * Math.PI * i / n; return F.at(c - Math.sin(a) * r, y + Math.cos(a) * r, d); };
    for (let i = 0; i < n; i++) { quad(m, at(i + 1, r1, d1), at(i, r1, d1), at(i, r0, d1), at(i + 1, r0, d1), whole()); quad(m, at(i, r1, d1), at(i + 1, r1, d1), at(i + 1, r1, d0), at(i, r1, d0)); }
  };
  /* A free-standing box in the building's own frame, with its own top. No faces against the roof. */
  const block = (m, x0, x1, y0, y1, z0, z1, top = m) => {
    for (const [x, z, dx, dz, l] of [[x0, z1, 1, 0, x1 - x0], [x1, z1, 0, -1, z1 - z0], [x1, z0, -1, 0, x1 - x0], [x0, z0, 0, 1, z1 - z0]]) box(frame(x, z, dx, dz), m, 0, l, y0, y1, 0, 0, "f");
    quad(top, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], span(top, x0, x1, -z1, -z0));
  };

  /* ---------- the walls' frames ---------- */
  /* s runs from the left as seen from the street: from the east end on Jackson Blvd, from the south end on Federal St. */
  const JACKSON = frame(X1, Z0, -1, 0), FEDERAL = frame(X1, Z1, 0, -1), ALLEY = frame(X0, Z0, 0, 1), SOUTH = frame(X0, Z1, 1, 0);
  const NOTCH = 0.9, IN = 0.3;   // the northeast corner is cut back in a square notch that holds a pier

  /* ---------- the two street fronts ---------- */
  const row = (i) => SHAFT + i * PITCH;                                 // the sill of bedroom floor i
  const A1 = { r: 1.25, y0: 5.2, spring: 9.45 }, A2 = { r: 1.2, y0: 23.5, spring: 28.1 }, A3 = { r: 1.2, y0: 71, spring: 75.7 };
  /* The stone frame of an arched window: two steps of molding up the sides and round the head, and a scrolled keystone. */
  const surround = (F, c, a) => {
    for (const [r0, r1, d] of [[0, 0.3, 0.08], [0.3, 0.52, 0.16]]) {
      arcBand(F, "trim", c, a.spring, a.r + r0, a.r + r1, 0, d, 10);
      for (const e of [-1, 1]) box(F, "trim", Math.min(c + e * (a.r + r0), c + e * (a.r + r1)), Math.max(c + e * (a.r + r0), c + e * (a.r + r1)), a.y0, a.spring, 0, d, "flr");
    }
    const y = a.spring + a.r;
    box(F, "trim", c - 0.3, c + 0.3, y - 0.12, y + 0.75, 0, 0.42); box(F, "trim", c - 0.38, c + 0.38, y + 0.75, y + 1.3, 0, 0.62); box(F, "trim", c - 0.24, c + 0.24, y - 0.34, y - 0.12, 0, 0.3, "flrb");  };
  /* An arched window with a mullion, two transoms and a fan of bars. */
  const archWindow = (F, c, a, m) => {
    const q = hole(c, 2 * a.r, a.y0, a.spring), back = 0.62;
    archWall(F, m, q.s0, q.s1, a.spring, a.spring + a.r, c, a.r, 0, -back, "room", 12);
    jambs(F, "trim", q, back, 0, false); light(F, "room", q, back, 1, whole);
    const f0 = -back + 0.03, f1 = -back + 0.14, mid = a.y0 + (a.spring - a.y0) * 0.7;
    box(F, "sash", c - 0.09, c + 0.09, a.y0, a.spring, f0, f1, "flr"); for (const s of [q.s0, q.s1 - 0.14]) box(F, "sash", s, s + 0.14, a.y0, a.spring, f0, f1, "flr");
    for (const y of [a.spring, mid]) box(F, "sash", q.s0, q.s1, y - 0.09, y + 0.09, f0, f1 + 0.04, "ftb"); for (const e of [q.s0 + 0.14, c + 0.09]) box(F, "sash", e, e + a.r - 0.23, a.y0 + 1.45, a.y0 + 1.55, f0, f1, "ft");
    arcBand(F, "sash", c, a.spring, a.r - 0.14, a.r, f0, f1, 12); arcBand(F, "sash", c, a.spring + 0.09, 0.36, 0.43, f0, f1 - 0.05, 6);
    for (const t of [0.25, 0.5, 0.75]) { const u = Math.PI * t, cs = Math.cos(u), sn = Math.sin(u), at = (r, o) => F.at(c + cs * r - sn * o, a.spring + 0.09 + sn * r + cs * o, f1 - 0.05); quad("sash", at(0.4, -0.03), at(a.r - 0.12, -0.03), at(a.r - 0.12, 0.03), at(0.4, 0.03)); }
  };
  /* The top row's arches: a brick niche with one wide window in it. */
  const niche = (F, c) => {
    const a = A3, q = hole(c, 2 * a.r, a.y0, a.spring), back = 0.5, w = hole(c, 2 * a.r - 0.1, 73, 75.05);
    archWall(F, "brick", q.s0, q.s1, a.spring, a.spring + a.r, c, a.r, 0, -back, "brick", 12); jambs(F, "trim", q, back, 0, false);
    wall(F, "brick", q.s0, q.s1, q.y0, q.y1, [w], -back); jambs(F, "green", w, 0.12, -back); light(F, "glass", w, back + 0.12, 2);
    box(F, "green", c - 0.09, c + 0.09, w.y0, w.y1, -back - 0.1, -back + 0.04, "flr"); box(F, "green", q.s0, q.s1, w.y1, w.y1 + 0.18, -back, -back + 0.1, "ftb"); box(F, "green", q.s0, q.s1, w.y0 - 0.1, w.y0, -back, -back + 0.1, "ftb");
  };
  /* A turned baluster between y0 and y1: three stacked six-sided pieces. */
  const baluster = (F, s, d, y0, y1) => {
    const h = y1 - y0, prof = [[0, 0.055], [0.3, 0.1], [0.62, 0.05], [1, 0.07]], pt = (i, r, y) => { const a = i * Math.PI / 3; return F.at(s + Math.cos(a) * r, y, d + Math.sin(a) * r); };
    for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { const [a, r0] = prof[j], [b, r1] = prof[j + 1]; quad("trim", pt(i + 1, r0, y0 + a * h), pt(i, r0, y0 + a * h), pt(i, r1, y0 + b * h), pt(i + 1, r1, y0 + b * h)); }
  };
  /* A parapet of solid stone from s0 to s1, opened at each bay center for a run of balusters. */
  const balustrade = (F, s0, s1, y0, y1, p, bays) => {
    let s = s0; const ends = (a, b) => box(F, "trim", a, b, y0 + 0.14, y1 - 0.16, 0, p - 0.08, "flr");
    for (const c of [...bays].sort((a, b) => a - b)) { ends(s, c - 1.25); s = c + 1.25; for (let i = 0; i < 8; i++) baluster(F, c - 1.05 + i * 0.3, p - 0.22, y0 + 0.14, y1 - 0.16); box(F, "soot", c - 1.25, c + 1.25, y0 + 0.14, y1 - 0.16, 0, 0.06, "f"); }
    ends(s, s1);
  };
  /* A railing of thin iron bars round a small balcony. */
  const balcony = (F, c, y) => {
    const a = c - 1.3, b = c + 1.3, d = 0.65; box(F, "iron", a, b, y - 0.08, y, 0, d); box(F, "iron", a, b, y + 0.86, y + 0.92, d - 0.05, d, "ftb"); for (const s of [a, b - 0.05]) box(F, "iron", s, s + 0.05, y + 0.86, y + 0.92, 0, d - 0.05, "lrt");
    for (let i = 0; i <= 10; i++) { const s = a + i * (b - a - 0.04) / 10; box(F, "iron", s, s + 0.04, y, y + 0.86, d - 0.045, d - 0.005, "flr"); }
    for (const s of [a, b - 0.04]) for (const e of [0.12, 0.34]) box(F, "iron", s, s + 0.04, y, y + 0.86, e, e + 0.04, "flr");
  };
  /* A bronze lantern with milky glass on a wall bracket. */
  const lantern = (F, s, y) => {
    box(F, "bronze", s - 0.05, s + 0.05, y + 0.5, y + 0.6, 0, 0.45); box(F, "lamp", s - 0.2, s + 0.2, y, y + 0.95, 0.25, 0.65, "flr");
    for (const e of [-0.21, 0.17]) box(F, "bronze", s + e, s + e + 0.04, y, y + 0.95, 0.63, 0.67, "flr"); box(F, "bronze", s - 0.25, s + 0.25, y - 0.12, y, 0.2, 0.7); box(F, "bronze", s - 0.25, s + 0.25, y + 0.95, y + 1.05, 0.2, 0.7); box(F, "bronze", s - 0.15, s + 0.15, y + 1.05, y + 1.25, 0.3, 0.6, "flrt"); box(F, "bronze", s - 0.12, s + 0.12, y - 0.35, y - 0.12, 0.33, 0.57, "flrb");
  };
  /*
   * One whole street front from s = a to s = b. bays lists {c, n, ground, plainTop}: the center, bedroom windows a floor (1 or 2), what stands at
   * the sidewalk, and whether the top row is plain windows instead of an arch. gap = [from, to] is where the upper balustrade stops.
   */
  const front = (F, a, b, bays, roundels, gap) => {
    const holes = [], small = [];
    for (const { c, n, ground, plainTop } of bays) {
      const g = ground === "door" ? hole(c, 3, 0, 3.5) : hole(c, 2.9, ground === "store" ? 0.12 : 0.75, 3.45); g.kind = ground; g.c = c; holes.push(g);
      for (const v of [A1, A2]) holes.push({ ...hole(c, 2 * v.r, v.y0, v.spring + v.r), arch: v });
      small.push({ ...hole(c, 1.9, 13.1, 16.2), m: "glass", n: 2, back: 0.55 }, { ...hole(c, 1.9, 18.2, STONE - 0.2), m: "grid", n: 1, back: 0.5 });
      for (let i = 0; i < 10; i++) for (const e of n === 2 ? [-1.03, 1.03] : [0]) small.push({ ...hole(c + e, 1.6, row(i), row(i) + WIN), m: "glass", n: 1, back: 0.32, sill: true });
      if (plainTop) for (const i of [10, 11, 12]) small.push({ ...hole(c, 1.6, row(i) + 0.75, row(i) + 0.75 + WIN), m: "glass", n: 1, back: 0.32, sill: true });
      else { holes.push({ ...hole(c, 2 * A3.r, A3.y0, A3.spring + A3.r), arch: A3 }); if (F === FEDERAL) small.push({ ...hole(c, 1.3, 78.6, 79.5), m: "glass", n: 1, back: 0.3, sill: true }); }
      for (const e of [-0.8, 0.8]) small.push({ ...hole(c + e, 1.2, 80.5, 81.3), m: "glass", n: 1, back: 0.3 });
    }
    const all = [...holes, ...small];
    wall(F, "granite", a, b, 0, GRANITE, all); wall(F, "stone", a, b, GRANITE, STONE, all); wall(F, "brick", a, b, STONE, TOP - 1.1, all);
    for (const q of small) { const m = q.y0 < STONE ? "trim" : "brick"; jambs(F, m, q, q.back); light(F, q.m, q, q.back, q.n); if (q.n === 2) box(F, "sash", (q.s0 + q.s1) / 2 - 0.07, (q.s0 + q.s1) / 2 + 0.07, q.y0, q.y1, -q.back + 0.02, -q.back + 0.12, "flr"); if (q.sill) box(F, "trim", q.s0 - 0.1, q.s1 + 0.1, q.y0 - 0.16, q.y0, 0, 0.1); }
    for (const { c, ground, plainTop } of bays) {
      /* The sidewalk level: a framed shop window, a storefront, or the recessed bronze entrance */
      const q = holes.find((v) => v.c === c), back = ground === "door" ? 1.3 : 0.4; jambs(F, "granite", q, back);
      if (ground === "door") {
        light(F, "shop", q, back, 1, whole); for (const s of [q.s0, c - 0.8, c + 0.68, q.s1 - 0.12]) box(F, "bronze", s, s + 0.12, 0, 3.5, -back + 0.03, -back + 0.15, "flr"); box(F, "bronze", q.s0, q.s1, 2.5, 2.85, -back + 0.03, -back + 0.18, "ftb"); box(F, "bronze", c - 0.05, c + 0.05, 0, 2.5, -back + 0.03, -back + 0.12, "flr");
        /* The lintel over the entrance: a leaf panel in the middle, scrolls at the ends, and blocks of relief up both sides */
        box(F, "trim", c - 1.9, c + 1.9, 3.7, 4.95, 0, 0.12); box(F, "swag", c - 0.42, c + 0.42, 3.55, 4.75, 0.12, 0.3); box(F, "trim", c - 1.55, c + 1.55, 4.95, A1.y0, 0, 0.45);
        for (const e of [-1.78, 1.78]) disc(F, "trim", c + e, 5.05, 0, 0.27, 0.12, 0.34, 10);
        for (const e of [-2.15, 2.15]) for (let i = 0; i < 8; i++) { const y = [1.0, 2.3, 3.6, 5.1, 6.42, 7.73, 9.05, 10.3][i]; box(F, "swag", c + e - 0.24, c + e + 0.24, y, y + 0.5, 0, 0.14); }
        for (const e of [-2.95, 2.95]) lantern(F, c + e, 3.1);
      } else {
        light(F, "shop", q, back, 1, whole); for (const [s, t] of [[q.s0 - 0.22, q.s0], [q.s1, q.s1 + 0.22]]) box(F, "granite", s, t, 0, 3.67, 0, 0.09, "flrt"); box(F, "granite", q.s0, q.s1, 3.45, 3.67, 0, 0.09, "ftb");
        for (const s of [q.s0, q.s1 - 0.09]) box(F, "sash", s, s + 0.09, q.y0, q.y1, -back + 0.02, -back + 0.12, "flr"); if (ground === "store") { box(F, "sash", q.s0, q.s1, 2.35, 2.5, -back + 0.02, -back + 0.14, "ftb"); for (const e of [-0.5, 0.5]) box(F, "sash", c + e - 0.05, c + e + 0.05, q.y0, 2.35, -back + 0.02, -back + 0.12, "flr"); }
        /* A keystone over the shop, and the arched window's sill: a carved panel between two brackets, with an iron window box */
        box(F, "trim", c - 0.24, c + 0.24, 3.4, 4.12, 0.02, 0.2); box(F, "swag", c - 1.42, c + 1.42, 4.2, 5.02, 0, 0.14, "fb"); for (const e of [-1.62, 1.62]) { box(F, "trim", c + e - 0.18, c + e + 0.18, 4.5, 5.02, 0, 0.42); box(F, "trim", c + e - 0.15, c + e + 0.15, 4.12, 4.5, 0, 0.24, "flrb"); } box(F, "trim", c - 1.95, c + 1.95, 5.02, A1.y0, 0, 0.56);
        box(F, "iron", c - 1.1, c + 1.1, A1.y0 + 0.02, A1.y0 + 0.46, 0.08, 0.42, "flrt");
      }
      archWindow(F, c, A1, "stone"); surround(F, c, A1); archWindow(F, c, A2, "brick"); surround(F, c, A2); if (!plainTop) { niche(F, c); surround(F, c, A3); }
      balcony(F, c, 13.0);
    }
    /* Rosettes along the belt between the two rows of small windows */
    for (let s = a + 0.5; s < b - 0.2; s += 0.97) disc(F, "trim", s, 17.87, 0, 0.19, 0.06, 0.15, 8);
    for (const s of roundels) { disc(F, "trim", s, 78.2, 0.46, 0.72, 0, 0.12, 14); disc(F, "soot", s, 78.2, 0, 0.46, 0, 0.05, 14); }
    /* Small stone panels in the brick band under the upper cornice */
    for (let i = 0; i + 1 < bays.length; i++) { const m = (bays[i].c + bays[i + 1].c) / 2; if (!gap || m < gap[0] || m > gap[1]) box(F, "trim", m - 0.55, m + 0.55, 68.08, 68.72, 0, 0.08); }
    /* The two balustrades */
    const cs = bays.map((v) => v.c); balustrade(F, a, b, BRICK, 23.5, 0.5, cs);
    if (gap) { balustrade(F, a, gap[0], 69.95, 71, 0.36, cs.filter((c) => c < gap[0])); balustrade(F, gap[1], b, 69.95, 71, 0.36, cs.filter((c) => c > gap[1])); } else balustrade(F, a, b, 69.95, 71, 0.36, cs);
    /* Blocks under the top cornice */
    for (let s = a + 0.1; s < b - 0.2; s += 0.46) box(F, "trim", s, s + 0.22, 81.42, 81.8, 0, 0.36, "flrb");
  };
  /* Jackson Blvd's five bays, and seven assumed on Federal St from the two that photos show */
  const JB = [0, 1, 2, 3, 4].map((i) => W / 2 + 0.05 + (i - 2) * 5.79), fc = (b) => D - b;
  front(JACKSON, NOTCH, W, JB.map((c, i) => ({ c, n: i % 4 ? 2 : 1, ground: ["shop", "shop", "door", "shop", "store"][i] })), [0, 1, 2, 3].map((i) => (JB[i] + JB[i + 1]) / 2));
  const FB = [0, 1, 2, 3, 4, 5, 6].map((i) => fc(4.75 + i * 5.94)), GAP = [fc(13.4), fc(7.15)];
  front(FEDERAL, 0, D - NOTCH, FB.map((c, i) => ({ c, n: i > 1 && i < 6 ? 2 : 1, ground: i === 6 ? "store" : "shop", plainTop: i === 1 })), [], GAP);

  /* ---------- the corner pier, standing back in its notch ---------- */
  for (const [m, y0, y1] of [["granite", 0, GRANITE], ["stone", GRANITE, STONE], ["brick", STONE, 81.8]]) {
    box(JACKSON, m, IN, NOTCH, y0, y1, -IN, -IN, "f"); box(FEDERAL, m, D - NOTCH, D - IN, y0, y1, -IN, -IN, "f");
    box(JACKSON, m, NOTCH, W, y0, y1, -IN, 0, "l"); box(FEDERAL, m, 0, D - NOTCH, y0, y1, -IN, 0, "r");
  }
  lantern({ ...FEDERAL, at: (s, y, d) => FEDERAL.at(s, y, d - IN) }, D - 0.6, 3.1);

  /* ---------- belts and cornices, carried round the corner ---------- */
  /* One course of stone from y0 to y1 standing out p. from and to break the Federal St run. */
  const belt = (y0, y1, p, m = "trim", runs = [[0, D]]) => {
    box(JACKSON, m, -p, W, y0, y1, 0, p); for (const [s0, s1] of runs) box(FEDERAL, m, s0, s1, y0, y1, 0, p, s1 === D ? "fltb" : "flrtb");
    const q = JACKSON.at; quad(m, q(0, y1, 0), q(NOTCH, y1, 0), q(NOTCH, y1, -NOTCH), q(0, y1, -NOTCH)); quad(m, q(0, y0, -NOTCH), q(NOTCH, y0, -NOTCH), q(NOTCH, y0, 0), q(0, y0, 0));
  };
  const BROKEN = [[0, GAP[0]], [GAP[1], D]];
  belt(17.55, 18.18, 0.06); belt(STONE, 21.3, 0.25); belt(21.3, 21.75, 0.5); belt(21.75, 22.2, 0.88, "soot"); belt(22.2, BRICK, 1.0); belt(BRICK, BRICK + 0.14, 0.55); belt(23.34, 23.5, 0.55);
  belt(31.35, 31.62, 0.1); belt(31.62, 31.88, 0.2); belt(67.25, 67.6, 0.1); belt(67.6, 67.9, 0.2);
  belt(68.9, 69.25, 0.25, "trim", BROKEN); belt(69.25, 69.65, 0.48, "soot", BROKEN); belt(69.65, 69.95, 0.6, "trim", BROKEN); belt(69.95, 70.09, 0.42, "trim", BROKEN); belt(70.84, 71, 0.42, "trim", BROKEN);
  belt(80.18, 80.45, 0.13); belt(81.8, 82.15, 0.5); belt(82.15, 82.55, 0.88); belt(82.55, TOP, 1.0);
  /* The corner of both balustrades is solid */
  for (const [y0, y1, p] of [[BRICK + 0.14, 23.34, 0.42], [70.09, 70.84, 0.28]]) { box(JACKSON, "trim", -p, NOTCH, y0, y1, 0, p, "flr"); box(FEDERAL, "trim", D - NOTCH, D, y0, y1, 0, p, "fl"); }

  /* ---------- the fire escape on Federal St, between the first two bays ---------- */
  {
    const F = FEDERAL, p = F.at, s0 = fc(11.4), s1 = fc(6.35), d0 = 0.72, d1 = 1.62, a = s0 + 0.95, b = s1 - 0.95;
    const levels = [13.0, 16.6, 20.2, 24.2, 28.1, ...Array.from({ length: 10 }, (_, i) => row(i) - 0.1), 67.6, 71.2, 74.8, 78.3];
    levels.forEach((y, f) => {
      box(F, "iron", s0, s1, y - 0.07, y, d0, d1); for (const h of [0.5, 1.0]) box(F, "iron", s0, s1, y + h, y + h + 0.05, d1 - 0.05, d1, "ftb");
      for (const s of [s0, (s0 + s1) / 2, s1 - 0.05]) box(F, "iron", s, s + 0.05, y, y + 1.0, d1 - 0.05, d1, "flr"); for (const s of [s0, s1 - 0.05]) box(F, "iron", s, s + 0.05, y + 1.0, y + 1.05, d0, d1 - 0.05, "lrtb");
      for (const s of [s0 + 0.3, s1 - 0.36]) box(F, "iron", s, s + 0.06, y - 0.2, y - 0.07, 0, d1 - 0.1, "flrb");   // brackets back to the wall
      if (f === levels.length - 1) return;
      /* The flight up to the next landing: one sloping plate, seen from both sides, and its two rails */
      const up = levels[f + 1] - y - 0.08, e0 = d0 + 0.12, e1 = d1 - 0.14;
      quad("iron", p(a, y, e1), p(b, y + up, e1), p(b, y + up, e0), p(a, y, e0)); quad("iron", p(a, y - 0.06, e0), p(b, y + up - 0.06, e0), p(b, y + up - 0.06, e1), p(a, y - 0.06, e1));
      for (const h of [-0.12, 0.85]) { quad("iron", p(a, y + h, e1), p(b, y + up + h, e1), p(b, y + up + h + 0.12, e1), p(a, y + h + 0.12, e1)); quad("iron", p(b, y + up + h, e1 - 0.03), p(a, y + h, e1 - 0.03), p(a, y + h + 0.12, e1 - 0.03), p(b, y + up + h + 0.12, e1 - 0.03)); }
    });
    for (const s of [s0 + 0.02, s1 - 0.08]) box(F, "iron", s, s + 0.06, 13, 79.3, d0, d0 + 0.06, "flr");
  }

  /* ---------- the plain brick walls on the alley, the court and the south side ---------- */
  /* cols are window centers along the wall, on every floor from first to last. */
  const plain = (F, l, y0, y1, cols = [], first = 0) => {
    const hs = []; for (const c of cols) for (let i = first; i < 14; i++) if (row(i) + 1.9 < y1 - 1) hs.push(hole(c, 1.3, row(i) + 0.05, row(i) + 1.95));
    wall(F, "common", 0, l, y0, y1, hs); for (const q of hs) { jambs(F, "common", q, 0.2); light(F, "glass", q, 0.2); box(F, "trim", q.s0 - 0.06, q.s1 + 0.06, q.y0 - 0.12, q.y0, 0, 0.07, "ftlr"); }
  };
  const NC = CZ - Z0;
  plain(ALLEY, NC, 0, TOP, [2.6, 6.2, 9.8, 14], -5); wall(frame(X0, CZ, 0, 1), "common", 0, Z1 - CZ, 0, LOW + 0.7);
  wall(SOUTH, "common", 0, CX2 - X0, 0, LOW + 0.7); plain(frame(CX2, Z1, 1, 0), X1 - CX2, 0, TOP, [16.5, 20]);
  const COURT = [frame(X0, CZ, 1, 0), frame(CX, CZ, 0, 1), frame(CX, CZ2, -1, 0), frame(CX2, CZ2, 0, 1)];
  plain(COURT[0], CX - X0, LOW, TOP, [2.2, 5.4, 8.6, 11.2]); plain(COURT[1], CZ2 - CZ, LOW, TOP, [2.8]); plain(COURT[2], CX - CX2, LOW, TOP); plain(COURT[3], Z1 - CZ2, LOW, TOP, [9.6, 12.4]);

  /* ---------- roofs ---------- */
  const flat = (m, x0, x1, z0, z1, y) => quad(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], span(m, x0, x1, -z1, -z0));
  flat("roof", X0, X1, Z0, CZ, ROOF); flat("roof", CX, X1, CZ, CZ2, ROOF); flat("roof", CX2, X1, CZ2, Z1, ROOF); flat("roof", X0, CX2, CZ, Z1, LOW); flat("roof", CX2, CX, CZ, CZ2, LOW);
  /* A parapet's coping and its inner face, down to the roof at y0. a and b say how far each end stops short, for corners. */
  const coping = (F, l, y0, y1, m, a = 0, b = 0) => { const p = F.at, t = 0.4; quad(m, p(0, y1, 0), p(l, y1, 0), p(l - b, y1, -t), p(a, y1, -t)); quad("common", p(l - b, y0, -t), p(a, y0, -t), p(a, y1, -t), p(l - b, y1, -t), span("common", 0, l, y0, y1)); };
  coping(JACKSON, W, ROOF, TOP, "trim", 0.4, 0.4); coping(FEDERAL, D, ROOF, TOP, "trim", 0.4, 0.4); coping(ALLEY, NC, ROOF, TOP, "coping", 0.4, 0.4); coping(frame(CX2, Z1, 1, 0), X1 - CX2, ROOF, TOP, "coping", 0.4, 0.4);
  coping(COURT[0], CX - X0, ROOF, TOP, "coping", 0.4, -0.4); coping(COURT[1], CZ2 - CZ, ROOF, TOP, "coping", -0.4, -0.4); coping(COURT[2], CX - CX2, ROOF, TOP, "coping", -0.4, 0.4); coping(COURT[3], Z1 - CZ2, ROOF, TOP, "coping", 0.4, 0.4);
  coping(frame(X0, CZ, 0, 1), Z1 - CZ, LOW, LOW + 0.7, "coping", 0, 0.4); coping(SOUTH, CX2 - X0, LOW, LOW + 0.7, "coping", 0.4, 0);
  /* The raised parapet over the middle of the Jackson front */
  box(JACKSON, "trim", 8.2, 22.2, TOP, 84.05, -0.45, -0.05, "flrt"); box(frame(X0, Z0 + 0.45, 1, 0), "trim", W - 22.2, W - 8.2, TOP, 84.05, 0, 0, "f");

  /* The raised roof over the gym and pool: a flat top at 85.2 m that slopes down to the north, east and west */
  {
    const H = 85.2, y = ROOF, w = -6, c = -1.2, e = 8, n = -15, s = 22.3, i = -6.3, E = 12.6, N = -20, Wd = -10.6;
    flat("roof", c, e, n, s, H); flat("roof", w, c, n, i, H);
    for (const [z0, z1, m] of [[n, 0, "roof"], [0, 15.5, "white"], [15.5, s, "roof"]]) quad(m, [E, y, z1], [E, y, z0], [e, H, z0], [e, H, z1], [[-z1 / 9, 0], [-z0 / 9, 0], [-z0 / 9, 0.6], [-z1 / 9, 0.6]]);
    quad("roof", [e, y, N], [w, y, N], [w, H, n], [e, H, n], [[0, 0], [1.5, 0], [1.5, 0.6], [0, 0.6]]); quad("roof", [Wd, y, n], [Wd, y, i], [w, H, i], [w, H, n], [[0, 0], [1, 0], [1, 0.6], [0, 0.6]]);
    for (const [a, b, d] of [[[E, y, n], [E, y, N], [e, y, N]], [[w, y, N], [Wd, y, N], [Wd, y, n]]]) { const t = a[0] > 0 ? [e, H, n] : [w, H, n]; quad("roof", a, b, t, t, [[0, 0], [0.5, 0], [0.3, 0.6], [0.3, 0.6]], undefined); quad("roof", b, d, t, t, [[0, 0], [0.5, 0], [0.3, 0.6], [0.3, 0.6]], undefined); }
    quad("metal", [w, y, i], [c, y, i], [c, H, i], [w, H, i]); quad("metal", [Wd, y, i], [w, y, i], [w, H, i], [w, H, i]); quad("metal", [c, y, i], [c, y, s], [c, H, s], [c, H, i]); quad("metal", [c, y, s], [e, y, s], [e, H, s], [c, H, s]); quad("metal", [e, y, s], [E, y, s], [e, H, s], [e, H, s]);
    box(frame(e - 0.4, s - 0.3, 0, -1), "metal", 0, 33, H, H + 0.35, 0, 0.3, "flrt");
  }
  /* Roof houses, from the aerial and LiDAR, with a tan coping round each */
  const house = (m, x0, x1, y1, z0, z1, top = "roof", rim = "coping") => { block(m, x0, x1, ROOF, y1, z0, z1, top); if (rim) for (const [x, z, dx, dz, l] of [[x0, z1, 1, 0, x1 - x0], [x1, z1, 0, -1, z1 - z0], [x1, z0, -1, 0, x1 - x0], [x0, z0, 0, 1, z1 - z0]]) { const F = frame(x, z, dx, dz), p = F.at, t = 0.3; quad(rim, p(0, y1 + 0.3, 0), p(l, y1 + 0.3, 0), p(l - t, y1 + 0.3, -t), p(t, y1 + 0.3, -t)); quad(m, p(0, y1, 0), p(l, y1, 0), p(l, y1 + 0.3, 0), p(0, y1 + 0.3, 0), span(m, 0, l, y1, y1 + 0.3)); quad(rim, p(l - t, y1, -t), p(t, y1, -t), p(t, y1 + 0.3, -t), p(l - t, y1 + 0.3, -t)); } };
  house("metal", -6.1, 6.7, 88.3, -19.5, -11.6, "white", null); house("metal", -11.6, -6.16, 83.3, -18.5, -12.2, "white", null);
  house("common", CX2 + 0.06, 1.4, 89.1, 0.3, 8.4); house("common", CX2 + 0.7, -1, 88, 8.46, 13.4); house("common", CX2 + 0.8, 8, 92.1, 14.7, Z1 - 0.06);
  block("coping", 2, 4.2, 92.1, 93, 15.6, 17.8);
  /* The big round fan on the south house: a dark drum on a curb */
  block("metal", 4.4, 7.4, 92.1, 92.8, 19.5, 22.2); { const n = 14, at = (i, r, y) => [5.9 + Math.cos(i * 2 * Math.PI / n) * r, y, 20.85 + Math.sin(i * 2 * Math.PI / n) * r]; for (let i = 0; i < n; i++) { quad("dark", at(i + 1, 1.25, 92.8), at(i, 1.25, 92.8), at(i, 1.25, 94.2), at(i + 1, 1.25, 94.2)); quad("dark", at(i + 1, 1.25, 94.2), at(i, 1.25, 94.2), at(i, 0, 94.2), at(i + 1, 0, 94.2)); } }
  /* Air handlers, small vents along the Federal St edge, and two ducts and a plant box at the foot of the court */
  for (const [x0, x1, z0, z1, h] of [[1.6, 3.7, -5.5, -1.6, 1.5], [2.6, 4.6, 1.5, 6.4, 1.6], [1.2, 5, 9.8, 11.6, 1.3], [-5.4, -3, -10.4, -8.4, 1.1]]) { block("metal", x0, x1, 85.2, 85.2 + h, z0, z1); block("dark", x0 + 0.4, x1 - 0.4, 85.2 + h, 85.35 + h, z0 + 0.4, z1 - 0.4); }
  for (const z of [-13.5, -9, -6.4, -1, 1.6, 4.4, 7.6, 10.2, 13.2, 17.5, 20]) block("metal", 13.5, 13.9, ROOF, ROOF + 0.9, z, z + 0.4, "dark");
  block("metal", -13.6, -11.6, ROOF, ROOF + 1.6, -9.6, -7.4); block("roof", -13, -8.2, LOW, 33.4, 5, 13.2); for (const x of [-13.2, -11.2, -9.2]) block("metal", x, x + 1.1, LOW, LOW + 0.9, 14.4, 21.6); block("metal", -12.6, -9, LOW, LOW + 1.5, -3.6, 1.8);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Union League Club of Chicago, 65 W Jackson Blvd";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = UNION_LEAGUE_CLUB_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
