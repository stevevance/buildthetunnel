/*
 * Chicago Board of Trade Building, 141 W Jackson Blvd, Chicago, as it stands today, in three connected parts:
 *   - the 1930 Art Deco skyscraper by Holabird and Root, north, across the foot of LaSalle St;
 *   - the 1980 addition by Murphy/Jahn, south of it, with a hipped glass and metal roof that echoes the first one. A low arm
 *     (date not confirmed) bridges the plaza and driveway in line with LaSalle St;
 *   - the trading-floor wing on Clark St (1997, Fujikawa Johnson and Associates).
 * It replaces OpenStreetMap way 28951633. For Chicago Cityscape's Development Map.
 *
 * North: Jackson Blvd, facing up LaSalle St. West: Financial Place. South: Van Buren St and the elevated tracks. East: Clark St (the
 * trading-floor wing), and north of that wing, 111 W Jackson Blvd and the plaza between the two buildings.
 *
 * Where the numbers come from (sources: chicago-board-of-trade.md):
 *   - Measured, OpenStreetMap: the outline and its turn.
 *   - Measured, the State's 2022 LiDAR above the street: every roof and setback (35, 39, 82, 92, 121, 128, 135, 146 and 158 m on the
 *     1930 building; 81 m and a 97 m ridge on the addition; 37 and 40 m on the low wings). The statue's top is 184.0 m in the LiDAR
 *     and 184.4 m (605 feet) published; the model uses the published height. Statue: about 31 feet, published.
 *   - Scaled from open photos (+-0.5 m): floors 3.52 m apart, window columns, the tall trading-room windows, the clock.
 *   - The County's 2025 aerial: roof panels, cooling towers, terrace, skylight.
 * Assumed: the lower floors on Financial Place and the plaza, the addition's ground floor, the wing's north and west walls and its Van
 * Buren St bays, all that is behind the glass, joints, blinds, grime. The carved figures are plain relief panels.
 * 29,197 triangles, 29 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in metcalfe-federal-building and union-league-club. No signs, lettering or logos.
 */
export const CHICAGO_BOARD_OF_TRADE_CENTRE = [-87.631872, 41.877412];
export const CHICAGO_BOARD_OF_TRADE_BBOX = [-87.632656, 41.876741, -87.630883, 41.878058];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.877412 * Math.PI / 180);
const TURN = 0.0135;                                              // the street grid's turn, radians
/* OpenStreetMap way 28951633, metres east and south of the center */
const OUTLINE = [[-11.6,49.4],[-52.4,50.1],[-52.5,46.6],[-57.1,46.7],[-59,46.7],[-60.6,46.7],[-60.7,41.5],[-62.5,41.7],[-64.2,41.6],[-64.8,-12.9],[-63.3,-12.9],[-59.8,-12.9],[-60.6,-70.2],[-42.4,-70.6],[-34.5,-70.6],[-26.6,-70.6],[-8.1,-70.9],[-7.3,-24.5],[-4.3,-24.6],[11.5,-24.7],[14.3,-24.7],[14,-25.3],[79.4,-25.9],[79.1,-22],[79.3,4.4],[79.3,8.6],[79.6,43.5],[79.6,48.1],[15.2,49.3],[15,39.7],[13.1,39.7],[6.2,39.9],[0.9,39.9],[-1.2,40],[-4.7,40.1],[-4.6,43.9],[-11.7,44],[-11.6,49.4]];

/*
 * The plan, in metres along the street grid: u east, v south of the center.
 * The 1930 building is symmetrical about u = A; its tower is also symmetrical about v = V.
 */
const A = -33.3, V = -24.5, HALF = 26.25, NORTH = -71, NOTCH = 7.9, BASE_S = -8.6;
/* Window rows of the 1930 building: centers, one every floor. Every setback falls between two of them. */
const FLOOR = 3.52, row = (i) => 36.9 + i * FLOOR, WIN_H = 2, WIN_W = 1.35;
/* The 1980s addition: its walls, flat roof, and the hipped roof's center line, half width, ends and heights. */
const ADD = { w: -64, e: -1.5, s: 49.3, roof: 81.4, top: 82, c: -32.4, h: 19.7, n0: -1, s0: 47.5, n1: 12.5, s1: 36.5, eave: 85.3, ridge: 97 };
/* The low arm over the driveway, and the trading-floor wing. */
const ARM = { w: A + HALF, e: 15.4, n: -24.7, s: 40, under: 5.6, roof: 36.8 }, WING = { w: 15.4, e: 80.5, n: -24.9, s: 49.3, roof: 40.2, top: 40.95 };

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function chicagoBoardOfTradeBuildingFootprints(origin = CHICAGO_BOARD_OF_TRADE_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = CHICAGO_BOARD_OF_TRADE_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

/* bridge: the enclosed footbridge over Van Buren St to 400 S LaSalle St, which OpenStreetMap's outline leaves out. */
export function buildChicagoBoardOfTrade({ THREE, origin = CHICAGO_BOARD_OF_TRADE_CENTRE, bridge = true } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const rgb = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Courses of stone in slightly different tones, with thin joints, specks and faint streaks. */
  const masonry = (base, spread, cols, rows, joint, streak) => canvas(512, 512, (g, w, h) => {
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
      const x = (c + (r % 2) / 2) * w / cols, y = r * h / rows;
      g.fillStyle = rgb(base, (hash(((c + cols) % cols) * 7 + r * 31) - 0.5) * spread); g.fillRect(x, y, w / cols + 1, h / rows + 1);
      g.fillStyle = joint; g.fillRect(x, y, 2, h / rows); g.fillRect(x, y, w / cols, 2);
    }
    for (let i = 0; i < 700; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(70,60,45,0.08)" : "rgba(255,250,235,0.10)"; g.fillRect(hash(i + 0.3) * w, hash(i + 0.7) * h, 4, 3); }
    for (let i = 0; i < 24; i++) { g.fillStyle = streak; g.fillRect(hash(i + 40) * w, 0, 5 + hash(i + 90) * 16, h); }
  });
  const limestone = masonry([203, 190, 166], 13, 5, 5, "rgba(120,106,84,0.28)", "rgba(88,74,54,0.045)");
  const precast = masonry([184, 176, 158], 6, 2, 2, "rgba(92,86,74,0.5)", "rgba(80,74,62,0.05)");
  const granite = masonry([92, 88, 86], 9, 3, 3, "rgba(40,38,38,0.5)", "rgba(30,28,28,0.05)");
  /* Shallow carving: a border and repeated fans and chevrons, light edge above dark edge. No figures. */
  const carving = canvas(512, 256, (g, w, h) => {
    g.fillStyle = "#bfb193"; g.fillRect(0, 0, w, h);
    for (const [dy, col] of [[3, "rgba(84,72,52,0.7)"], [0, "rgba(232,222,198,0.95)"]]) {
      g.strokeStyle = col; g.lineWidth = 6;
      for (let i = 0; i < 4; i++) {
        const x = i * 128 + 64;
        for (const r of [22, 42, 62]) { g.beginPath(); g.arc(x, 196 + dy, r, Math.PI, 0); g.stroke(); }
        for (const o of [0, 24]) { g.beginPath(); g.moveTo(x - 62, 104 + dy - o); g.lineTo(x, 66 + dy - o); g.lineTo(x + 62, 104 + dy - o); g.stroke(); }
      }
      g.fillStyle = col; g.fillRect(0, 10 + dy, w, 6); g.fillRect(0, 226 + dy, w, 8);
    }
  });
  /* Eight office windows in a row: glass, a shade at some height, and the sash bar across the middle. */
  const sashes = canvas(1024, 256, (g) => {
    const blind = [0.1, 0.42, 0, 0.55, 0.2, 0.48, 0, 0.75];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 60, 256);
      s.addColorStop(0, i % 3 ? "#7d92a3" : "#62727f"); s.addColorStop(0.55, i % 2 ? "#4c5c69" : "#3f4c57"); s.addColorStop(1, "#2d363e");
      g.fillStyle = s; g.fillRect(x, 0, 128, 256); g.fillStyle = "rgba(205,201,188,0.72)"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.fillStyle = "#2a2826"; g.fillRect(x, 0, 9, 256); g.fillRect(x + 119, 0, 9, 256); g.fillRect(x, 0, 128, 10); g.fillRect(x, 244, 128, 12); g.fillRect(x, 121, 128, 11);
    }
  });
  /* The tall lower windows: a steel frame, three panes wide and eight high, over a dim interior. */
  const steel = canvas(256, 1024, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, "#74808a"); s.addColorStop(0.4, "#39434b"); s.addColorStop(1, "#232a30"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 3; c++) { g.fillStyle = "rgba(196,204,206," + (hash(r * 5 + c * 3) * 0.32).toFixed(2) + ")"; g.fillRect([0, 60, 196][c], r * 128, [60, 136, 60][c], 128); }
    g.fillStyle = "#1c1b1a"; for (const x of [0, 54, 188, 244]) g.fillRect(x, 0, 12, h); for (let r = 0; r <= 8; r++) g.fillRect(0, Math.min(h - 10, r * 128), w, 10);
  });
  /* Dark cast metal panels between the windows of a strip. */
  const spandrel = canvas(128, 256, (g, w, h) => {
    g.fillStyle = "#49443e"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(120,112,98,0.55)"; g.lineWidth = 4;
    for (let y = 8; y < h; y += 40) for (const x of [16, 72]) g.strokeRect(x, y, 40, 24);
  });
  /* Curtain wall, four panes by four: light mullions and glass in shifting tones. */
  const curtain = (tones, bar) => canvas(512, 512, (g, w) => {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const s = g.createLinearGradient(c * 128, r * 128, c * 128 + 110, r * 128 + 128), t = (hash(r * 11 + c * 3) - 0.5) * 22;
      s.addColorStop(0, rgb(tones[0], t)); s.addColorStop(1, rgb(tones[1], t)); g.fillStyle = s; g.fillRect(c * 128, r * 128, 128, 128);
    }
    g.fillStyle = bar; for (let i = 0; i < 4; i++) { g.fillRect(i * 128, 0, 9, w); g.fillRect(0, i * 128, w, 8); }
  });
  /* Standing-seam metal: narrow pans, light and dark, one tile = 4 m. */
  const seams = (base, spread, n, line) => canvas(512, 512, (g, w, h) => {
    for (let i = 0; i < n; i++) for (let r = 0; r < 4; r++) { g.fillStyle = rgb(base, (hash(i * 3 + r * 17 + n) - 0.5) * spread); g.fillRect(i * w / n, r * h / 4, w / n + 1, h / 4 + 1); }
    g.fillStyle = line; for (let i = 0; i < n; i++) g.fillRect(i * w / n, 0, 3, h);
  });
  /* A flat roof with water stains. */
  const membrane = canvas(512, 512, (g, w) => {
    g.fillStyle = "#c8c3b5"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 90; i++) { const r = 10 + hash(i + 7) * 46; g.fillStyle = hash(i) > 0.4 ? "rgba(110,98,78,0.07)" : "rgba(240,238,230,0.12)"; g.beginPath(); g.ellipse(hash(i + 70) * w, hash(i + 170) * w, r * 1.5, r, 0, 0, 7); g.fill(); }
    g.fillStyle = "rgba(120,114,100,0.28)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 128, w, 2);
  });
  /* The trading-floor wing's roof, the whole of it: ballast, lighter paved lines in a grid, plain squares at the corners. */
  const ballast = canvas(1024, 1024, (g, w) => {
    g.fillStyle = "#a9a28f"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 9000; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(70,64,52,0.12)" : "rgba(235,230,212,0.14)"; g.fillRect(hash(i + 0.31) * w, hash(i + 0.77) * w, 4, 4); }
    g.fillStyle = "#c3bdac"; for (let i = 1; i < 7; i++) g.fillRect(i * w / 7 - 6, 0, 12, w); for (let i = 1; i < 8; i++) g.fillRect(0, i * w / 8 - 6, w, 12);
    for (const [x, y] of [[0, 0], [w - 146, 0], [0, w - 128], [w - 146, w - 128]]) { g.fillStyle = "#b3ad9c"; g.fillRect(x, y, 146, 128); g.strokeStyle = "#7f7a6c"; g.lineWidth = 4; g.strokeRect(x + 2, y + 2, 142, 124); }
  });
  /* Upright louvers in shadow. */
  const louver = canvas(256, 64, (g, w, h) => { g.fillStyle = "#565349"; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = "#2e2c28"; g.fillRect(i * 16, 0, 8, h); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(limestone, 0xffffff, 0.9), carved: mat(carving, 0xffffff, 0.92), granite: mat(granite, 0xffffff, 0.75), precast: mat(precast, 0xffffff, 0.92),
    sash: mat(sashes, 0xffffff, 0.5, 0.05), steel: mat(steel, 0xffffff, 0.5, 0.05), spandrel: mat(spandrel, 0xffffff, 0.8, 0.1),
    glassDark: mat(curtain([[74, 86, 94], [38, 45, 51]], "#8f9492"), 0xffffff, 0.5, 0.1), glassSky: mat(curtain([[132, 146, 157], [76, 87, 97]], "#d5d8d6"), 0xffffff, 0.5, 0.1),
    glassBlue: mat(curtain([[104, 134, 164], [66, 92, 120]], "#bcc3c6"), 0xffffff, 0.5, 0.1), glassGreen: mat(curtain([[74, 92, 78], [46, 60, 52]], "#a8b19e"), 0xffffff, 0.5, 0.1),
    copper: mat(seams([158, 164, 170], 30, 10, "rgba(84,90,96,0.6)"), 0xffffff, 0.6, 0.15), pan: mat(seams([168, 160, 142], 9, 16, "rgba(104,96,80,0.4)"), 0xffffff, 0.75, 0.1),
    roof: mat(membrane, 0xffffff, 0.95), ballast: mat(ballast, 0xffffff, 0.95), louver: mat(louver, 0xffffff, 0.85),
    panel: mat(null, 0xc4c5c0, 0.75, 0.1), metal: mat(null, 0xb4b8b9, 0.6, 0.2), dark: mat(null, 0x2d2b29, 0.8), iron: mat(null, 0x3a3734, 0.8, 0.1),
    frame: mat(null, 0xc9ccc9, 0.7, 0.1), soffit: mat(null, 0xcfcabb, 0.9), statue: mat(null, 0xaeb4b8, 0.55, 0.2), clock: mat(null, 0x5d7688, 0.6), dial: mat(null, 0xdfe3e0, 0.7),
    white: mat(null, 0xe6e6e2, 0.85), green: mat(null, 0x7d9a4c, 0.9), terrace: mat(null, 0xa39a88, 0.95), glow: mat(null, 0xe9dfc4, 0.9),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { stone: [6, FLOOR], carved: [4.4, 2.2], granite: [4.5, 4.5], precast: [9, 5.6], glassDark: [6, 5], glassSky: [6, 5], glassBlue: [4, 5.2], glassGreen: [6, 6], copper: [4, 9], pan: [6, 6], roof: [16, 16], louver: [4, 1], spandrel: [1.35, FLOOR] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  const bin = (m) => heap[m] ??= { pos: [], nor: [], uv: [] };
  /* One flat convex face, corners counterclockwise from outside; uv has a pair for each corner. */
  const face = (m, pts, uv) => {
    const n = [0, 0, 0], h = bin(m);
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(...n) || 1, k = n.map((v) => v / l);
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { h.pos.push(...pts[j]); h.nor.push(...k); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /*
   * A wall's own frame, for a wall that faces n, s, e or w: plane is its u or v, lo and hi its ends along the other axis.
   * at(s, y, d): s metres from the left as seen from outside, y up, d metres out. pos(c) turns a u or v into s.
   */
  const side = (dir, plane, lo, hi) => {
    const [x, z, dx, dz] = { n: [hi, plane, -1, 0], s: [lo, plane, 1, 0], w: [plane, lo, 0, 1], e: [plane, hi, 0, -1] }[dir];
    return { L: hi - lo, at: (s, y, d = 0) => [x + dx * s - dz * d, y, z + dz * s + dx * d], pos: (c) => (dir === "n" || dir === "e" ? hi - c : c - lo) };
  };
  /* Texture coordinates by distance, with stone courses lined up to the window rows. */
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1], o = m === "stone" ? row(0) - FLOOR / 2 : 0; return [[s0 / w, (y0 - o) / h], [s1 / w, (y0 - o) / h], [s1 / w, (y1 - o) / h], [s0 / w, (y1 - o) / h]]; };
  /* A flat rectangle on a wall, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? span(m, s0, s1, y0, y1)); };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) rect(F, m, s0, s1, y0, y1, d1);
    if (faces.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], span(m, d0, d1, y0, y1));
    if (faces.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], span(m, d0, d1, y0, y1));
    if (faces.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)], span(m, s0, s1, d0, d1));
    if (faces.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)], span(m, s0, s1, d0, d1));
  };
  /* A convex shape on a wall, standing out from d0 to d1. pts are [s, y], counterclockwise. */
  const plate = (F, m, pts, d0, d1) => {
    const [w, h] = TILE[m] ?? [1, 1];
    face(m, pts.map(([s, y]) => F.at(s, y, d1)), pts.map(([s, y]) => [s / w, y / h]));
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; face(m, [F.at(...a, d1), F.at(...a, d0), F.at(...b, d0), F.at(...b, d1)], [[0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1]]); });
  };
  const round = (s, y, r, n = 28, sy = 1) => Array.from({ length: n }, (_, i) => [s + Math.cos(i * 2 * Math.PI / n) * r, y + Math.sin(i * 2 * Math.PI / n) * r * sy]);
  /* A level rectangle facing up, or down. */
  const flat = (m, u0, u1, v0, v1, y, down = false, uv) => down
    ? face(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]], span(m, u0, u1, v0, v1))
    : face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], uv ?? span(m, u0, u1, -v1, -v0));
  /* A free-standing box with its own top; no bottom face. */
  const block = (m, u0, u1, y0, y1, v0, v1, top = m) => {
    rect(side("n", v0, u0, u1), m, 0, u1 - u0, y0, y1); rect(side("s", v1, u0, u1), m, 0, u1 - u0, y0, y1);
    rect(side("w", u0, v0, v1), m, 0, v1 - v0, y0, y1); rect(side("e", u1, v0, v1), m, 0, v1 - v0, y0, y1); flat(top, u0, u1, v0, v1, y1);
  };
  /* A flat wall from s0 to s1 and y0 to y1, cut round every opening {s0, s1, y0, y1}. */
  const wall = (F, m, s0, s1, y0, y1, holes = []) => {
    const hs = holes.filter((q) => q.s1 > s0 && q.s0 < s1 && q.y1 > y0 && q.y0 < y1);
    const ys = [...new Set([y0, y1, ...hs.flatMap((q) => [q.y0, q.y1])].map((v) => Math.min(y1, Math.max(y0, v))))].sort((a, b) => a - b);
    for (let i = 0; i + 1 < ys.length; i++) {
      const [c, e] = [ys[i], ys[i + 1]]; let s = s0;
      for (const q of hs.filter((v) => v.y0 <= c + 1e-6 && v.y1 >= e - 1e-6).sort((a, b) => a.s0 - b.s0)) { rect(F, m, s, q.s0, c, e); s = Math.max(s, q.s1); }
      rect(F, m, s, s1, c, e);
    }
  };
  /* The sides, head and foot of an opening, back metres deep. */
  const jambs = (F, m, q, back) => {
    const p = F.at, { s0, s1, y0, y1 } = q, r = -back;
    face(m, [p(s0, y0, 0), p(s0, y0, r), p(s0, y1, r), p(s0, y1, 0)], span(m, 0, back, y0, y1)); face(m, [p(s1, y0, r), p(s1, y0, 0), p(s1, y1, 0), p(s1, y1, r)], span(m, 0, back, y0, y1));
    face(m, [p(s0, y0, 0), p(s1, y0, 0), p(s1, y0, r), p(s0, y0, r)], span(m, s0, s1, 0, back)); face(m, [p(s0, y1, r), p(s1, y1, r), p(s1, y1, 0), p(s0, y1, 0)], span(m, s0, s1, 0, back));
  };
  let serial = 0;
  /* Texture coordinates of one of the eight painted windows. */
  const pane = () => { const i = Math.floor(hash(serial++) * 8) / 8; return [[i, 0], [i + 0.125, 0], [i + 0.125, 1], [i, 1]]; };
  /* Punched windows with their openings already cut. */
  const windows = (F, m, hs, back = 0.3) => { for (const q of hs) { jambs(F, m, q, back); rect(F, "sash", q.s0, q.s1, q.y0, q.y1, -back, pane()); } };
  const opening = (s, w, y0, y1) => ({ s0: s - w / 2, s1: s + w / 2, y0, y1 });

  /*
   * An upper wall of the 1930 building. punch: columns of single windows. strip: columns whose windows and dark panels run together in one
   * recess. Both are u or v positions. breaks: rows above which stone crosses the strips. first: the lowest row of windows.
   */
  const facade = (dir, plane, lo, hi, y0, y1, { punch = [], strip = [], breaks = [], first = 0, w = WIN_W } = {}) => {
    const F = side(dir, plane, lo, hi), rows = []; for (let i = first; row(i) + 1.25 < y1; i++) if (row(i) - 1.25 > y0) rows.push(i);
    if (!rows.length) { rect(F, "stone", 0, F.L, y0, y1); return F; }
    const holes = punch.flatMap((c) => rows.map((i) => opening(F.pos(c), WIN_W, row(i) - WIN_H / 2, row(i) + WIN_H / 2)));
    if (!strip.length) { wall(F, "stone", 0, F.L, y0, y1, holes); windows(F, "stone", holes); return F; }
    const ya = row(rows[0]) - 1.2, yb = row(rows.at(-1)) + 1.2, cols = strip.map(F.pos).sort((a, b) => a - b); let s = 0;
    rect(F, "stone", 0, F.L, y0, ya); rect(F, "stone", 0, F.L, yb, y1);
    for (const c of cols) { wall(F, "stone", s, c - w / 2, ya, yb, holes); s = c + w / 2; }
    wall(F, "stone", s, F.L, ya, yb, holes); windows(F, "stone", holes);
    for (const c of cols) {
      const q = opening(c, w, ya, yb); jambs(F, "stone", q, 0.45); rect(F, "spandrel", q.s0, q.s1, ya, yb, -0.45);
      for (const i of rows) { rect(F, "sash", q.s0, q.s1, row(i) - 1, row(i) + 1, -0.36, pane()); if (breaks.includes(i) && i !== rows.at(-1)) box(F, "carved", q.s0, q.s1, row(i) + 1.05, row(i + 1) - 1.05, -0.45, -0.06, "ftb"); }
    }
    return F;
  };
  /* A carved band along the top of a wall. */
  const frieze = (dir, plane, lo, hi, y0, y1) => { const F = side(dir, plane, lo, hi); box(F, "carved", 0.02, F.L - 0.02, y0, y1, 0, 0.09); };
  /* A parapet's inner face and its top, on the roof side of a wall. */
  const parapet = (dir, plane, lo, hi, y, top, m = "stone", th = 0.4) => { const F = side(dir, plane, lo, hi); box(F, m, 0, F.L, y, top, -th, 0, "t"); face(m, [F.at(F.L, y, -th), F.at(0, y, -th), F.at(0, top, -th), F.at(F.L, top, -th)], span(m, 0, F.L, y, top)); };

  /* ---------- the 1930 building: the block on Jackson Blvd ---------- */
  const W0 = A - HALF, E0 = A + HALF, LOW = 34.5, TOP = 82.9, ROOF = 82;
  const BAY = 5.24;                                               // nine bays on Jackson Blvd
  const GROUND = 4.45, BELT = 5.1;
  /* One lower wall: granite shopfronts, a carved belt, two-story windows, then the tall trading-room windows with metal grilles. */
  const lower = (dir, plane, lo, hi, bays, { tall = bays, doors = [], roofline = LOW } = {}) => {
    const F = side(dir, plane, lo, hi), at = bays.map(F.pos), hall = tall.map(F.pos);
    const shops = at.map((s, i) => opening(s, doors.includes(i) ? 2.7 : 2.9, doors.includes(i) ? 0.02 : 0.9, 3.2));
    wall(F, "granite", 0, F.L, 0, GROUND, shops); shops.forEach((q, i) => { jambs(F, "granite", q, doors.includes(i) ? 1.1 : 0.35); rect(F, "steel", q.s0, q.s1, q.y0, q.y1, doors.includes(i) ? -1.1 : -0.35, [[0, 0.02], [1, 0.02], [1, 0.27], [0, 0.27]]); if (doors.includes(i)) box(F, "metal", q.s0, q.s1, 3.2, 3.55, 0, 0.3); });
    box(F, "carved", 0, F.L, GROUND, BELT, -0.05, 0.08);
    const two = at.map((s) => opening(s, 2.75, BELT + 0.05, 12.45)), high = hall.map((s) => opening(s, 2.7, 14.75, 28.8));
    wall(F, "stone", 0, F.L, BELT, roofline, [...two, ...high]);
    for (const q of two) { jambs(F, "stone", q, 0.35); rect(F, "steel", q.s0, q.s1, q.y0, q.y1, -0.35, [[0, 0], [1, 0], [1, 0.5], [0, 0.5]]); box(F, "spandrel", q.s0, q.s1, 8.5, 9.7, -0.35, -0.2, "ftb"); }
    for (const q of high) { jambs(F, "stone", q, 1); rect(F, "steel", q.s0, q.s1, q.y0, q.y1, -1, [[0, 0], [1, 0], [1, 1], [0, 1]]); box(F, "spandrel", q.s0, q.s1, q.y0, 16, -0.3, -0.16, "ftb"); }
    return F;
  };
  const bays9 = Array.from({ length: 9 }, (_, i) => A + (i - 4) * BAY);
  const J = lower("n", NORTH, W0, E0, bays9, { doors: [3, 4, 5] });
  /* Round carved medallions, and the sill panels under each pair of window strips */
  const medal = (F, s) => { plate(F, "stone", round(s, 31.8, 1.25, 20), 0, 0.14); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, k = [Math.cos(a), Math.sin(a)], q = (r, t) => [s + k[0] * r - k[1] * t, 31.8 + k[1] * r + k[0] * t]; plate(F, "carved", [q(0.6, -0.05), q(1.18, -0.11), q(1.18, 0.11), q(0.6, 0.05)], 0.14, 0.26); } plate(F, "stone", round(s, 31.5, 0.62, 12, 1.7), 0.18, 0.5); box(F, "carved", s - 2.2, s + 2.2, 33.4, 34.45, 0, 0.35); };
  for (const p of [13.3, 20.8]) for (const e of [-1, 1]) medal(J, J.pos(A + e * p));

  /* The two wings above, with a column of single windows between pairs of strips */
  const WING_P = { punch: [9.6, 17.05, 24.5], strip: [12.3, 14.3, 19.8, 21.8] };
  for (const e of [-1, 1]) {
    const m = (a) => a.map((p) => A + e * p), lo = e < 0 ? W0 : A + NOTCH, hi = e < 0 ? A - NOTCH : E0;
    facade("n", NORTH, lo, hi, LOW, TOP, { punch: m(WING_P.punch), strip: m(WING_P.strip), breaks: [10] }); frieze("n", NORTH, lo, hi, 80.5, 82.2); parapet("n", NORTH, lo, hi, ROOF, TOP);
  }
  /* The long sides: two single columns at each end, nine pairs of strips between, on Financial Place and on the plaza */
  const pairs = Array.from({ length: 9 }, (_, i) => NORTH + 9.3 + i * 5.45), two = (a) => a.flatMap((c) => [c - 1, c + 1]);
  const ends = [NORTH + 2, NORTH + 4.6], back = [NORTH + 57.8, NORTH + 60.4];
  const sideBays = [NORTH + 3.4, ...pairs];
  const WL = lower("w", W0, NORTH, BASE_S - 5.1, sideBays.slice(0, 10), { tall: pairs.slice(1) });
  facade("w", W0, NORTH, BASE_S, LOW, TOP, { punch: [...ends, ...back], strip: two(pairs), breaks: [10] });
  const EL = lower("e", E0, NORTH, ARM.n, sideBays.slice(0, 8), { tall: pairs.slice(1, 7) });
  facade("e", E0, NORTH, ADD.w + 50.1, LOW, TOP, { punch: [...ends], strip: two(pairs), breaks: [10], first: 0 });
  facade("e", E0, ADD.w + 50.1, BASE_S, 68, TOP, { punch: [back[1]] });
  for (const F of [WL, EL]) for (const v of [pairs[0], pairs[6]]) if (F.pos(v) > 2) medal(F, F.pos(v));
  for (const [d, p] of [["w", W0], ["e", E0]]) { frieze(d, p, NORTH, BASE_S, 80.5, 82.2); parapet(d, p, NORTH, BASE_S, ROOF, TOP); }
  parapet("s", BASE_S, W0, E0, ROOF, TOP); rect(side("s", BASE_S, W0, E0), "stone", 0, 2 * HALF, 81.4, TOP);

  /* The notch between the wings: its two walls, its roof at two levels, a skylight, and the wall behind the front parapet */
  const N_A = V - 12.2, notchPairs = pairs.slice(0, 5);
  for (const e of [-1, 1]) facade(e < 0 ? "e" : "w", A + e * NOTCH, NORTH, N_A, 35.1, TOP, { punch: ends, strip: two(notchPairs), breaks: [10], first: 1 });
  flat("roof", A - NOTCH, A + NOTCH, NORTH, -49.7, 35.1); flat("roof", A - NOTCH, A + NOTCH, -49.7, V - 9.5, 38.9); rect(side("n", -49.7, A - NOTCH, A + NOTCH), "stone", 0, 2 * NOTCH, 35.1, 38.9);
  block("panel", A - 3.5, A + 3.5, 35.1, 38.1, -67.6, -64.5, "roof"); block("panel", A + 0.4, A + 1.8, 35.1, 36.2, -64.5, -61.8);
  for (let i = 0; i < 14; i++) block("metal", A - 6.6 + i * 0.98, A - 6.1 + i * 0.98, 35.1, 35.9, -61.4, -60.7);
  {
    const F = side("n", NORTH, A - NOTCH, A + NOTCH), c = F.pos(A);
    rect(F, "stone", 0, F.L, LOW, 36.3); parapet("n", NORTH, A - NOTCH, A + NOTCH, 35.1, 36.3, "stone", 0.7);
    for (const e of [-1, 1]) box(F, "carved", c + e * 6 - 1.6, c + e * 6 + 1.6, 35, 36.2, 0, 0.14);
    /* The clock's stone surround: a shouldered block with a plain standing panel on each side */
    plate(F, "stone", [[c - 4.1, 34.6], [c + 4.1, 34.6], [c + 4.1, 38.6], [c + 3.7, 40.1], [c + 2.7, 40.9], [c + 1.5, 41.3], [c - 1.5, 41.3], [c - 2.7, 40.9], [c - 3.7, 40.1], [c - 4.1, 38.6]], -1.1, 0.25);
    plate(F, "carved", [[c - 0.9, 39.4], [c + 0.9, 39.4], [c + 0.75, 41.6], [c, 42], [c - 0.75, 41.6]], 0.25, 0.5);
    for (const e of [-1, 1]) { const x = c + e * 3; plate(F, "carved", [[x - 0.42, 34.1], [x + 0.42, 34.1], [x + 0.62, 36.5], [x + 0.6, 39.6], [x, 40.4], [x - 0.6, 39.6], [x - 0.62, 36.5]], 0.25, 0.62); plate(F, "stone", round(x, 40.1, 0.52, 12, 1.2), 0.25, 0.72); }
    /* The clock: a dark rim, a pale ring, a blue-gray center, twelve plain marks and two hands */
    plate(F, "dark", round(c, 37, 2.18, 40), 0.25, 0.42); plate(F, "dial", round(c, 37, 1.96, 40), 0.42, 0.5); plate(F, "clock", round(c, 37, 1.18, 32), 0.5, 0.56);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, k = [Math.cos(a), Math.sin(a)], q = (r, t) => [c + k[0] * r - k[1] * t, 37 + k[1] * r + k[0] * t]; plate(F, "dark", [q(1.32, -0.07), q(1.84, -0.07), q(1.84, 0.07), q(1.32, 0.07)], 0.5, 0.57); }
    for (const [a, l, t] of [[2.5, 1.1, 0.12], [0.35, 1.7, 0.08]]) { const k = [Math.cos(a), Math.sin(a)], q = (r, w) => [c + k[0] * r - k[1] * w, 37 + k[1] * r + k[0] * w]; plate(F, "white", [q(-0.25, -t), q(l, -t * 0.5), q(l, t * 0.5), q(-0.25, t)], 0.56, 0.64); }
  }

  /* The flat roof round the tower and the gray-sided floor on top of each wing */
  for (const e of [-1, 1]) {
    const o = A + e * HALF, i = A + e * NOTCH; flat("roof", Math.min(o, i), Math.max(o, i), NORTH, N_A, ROOF);
    const u0 = Math.min(A + e * 8.3, A + e * 18), u1 = Math.max(A + e * 8.3, A + e * 18), v0 = -59.7, v1 = N_A;
    for (const [d, p, lo, hi, n] of [["n", v0, u0, u1, 4], ["w", u0, v0, v1, 10], ["e", u1, v0, v1, 10]]) {
      const F = side(d, p, lo, hi), g = F.L / (n / 2), hs = Array.from({ length: n }, (_, k) => opening((Math.floor(k / 2) + 0.5) * g + (k % 2 ? 1 : -1), WIN_W, 84, 85.9));
      wall(F, "stone", 0, F.L, ROOF, 87.2, hs); windows(F, "stone", hs); box(F, "panel", -0.08, F.L + 0.08, 87.2, 92.1, -0.02, 0.08, "fb");
      for (let s = 3; s < F.L - 1; s += 3) box(F, "metal", s, s + 0.07, 87.3, 92, 0.08, 0.13, "flr");
    }
    flat("roof", u0 - 0.08, u1 + 0.08, v0 - 0.08, v1, 92.1);
    for (const [a, b, z] of [[1, 4.6, -49.5], [1, 4, -51], [1.6, 8.8, -46.3]]) for (let u = u0 + a; u < u0 + b; u += 0.8) block("metal", u, u + 0.45, 92.1, 92.8, z, z + 0.5);
  }
  flat("roof", W0, E0, N_A, BASE_S, ROOF);

  /* ---------- the tower ---------- */
  const P = 17.2, Q = 9.1, C_TOP = 158.5, SHELF = 146, ATTIC = 157.8;
  /* Small floodlight boxes standing along a ledge */
  const lights = (u0, u1, v0, v1, y) => { const n = Math.max(2, Math.round(Math.max(u1 - u0, v1 - v0) / 1.5)), al = u1 - u0 > v1 - v0; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, u = al ? u0 + t * (u1 - u0) : (u0 + u1) / 2, v = al ? (v0 + v1) / 2 : v0 + t * (v1 - v0); block("iron", u - 0.22, u + 0.22, y, y + 0.45, v - 0.22, v + 0.22); } };
  const span2 = (c, e, a, b) => [Math.min(c + e * a, c + e * b), Math.max(c + e * a, c + e * b)];
  for (const n of [-1, 1]) {
    const NS = n < 0 ? "n" : "s", v = (q) => V + n * q, floor = n < 0 ? 92.1 : ROOF, mid = n < 0 ? 38.9 : ROOF;
    /* The middle of the broad front: three pairs of strips, then a recessed top floor with slots and three wide windows */
    const top = n < 0 ? SHELF : 155.6, CF = facade(NS, v(9.5), A - NOTCH, A + NOTCH, mid, top, { strip: two([A - 5.3, A, A + 5.3]), breaks: [12, 23, 29] });
    frieze(NS, v(9.5), A - NOTCH, A + NOTCH, top - 1.7, top - 0.2); flat("roof", A - NOTCH, A + NOTCH, ...span2(V, n, 7.4, 9.5), top);
    const AF = side(NS, v(7.4), A - NOTCH, A + NOTCH), wide = n < 0 ? [-5.3, 0, 5.3].map((p) => opening(AF.pos(A + p), 2.9, 155, 156.9)) : [];
    wall(AF, "stone", 0, AF.L, top, ATTIC, wide); for (const q of wide) { jambs(AF, "stone", q, 0.35); rect(AF, "sash", q.s0, q.s1, q.y0, q.y1, -0.35, [[0, 0], [0.375, 0], [0.375, 1], [0, 1]]); }
    if (n < 0) { for (const p of [-7.2, -3, 3, 7.2]) box(AF, "stone", AF.pos(A + p) - 0.5, AF.pos(A + p) + 0.5, SHELF, 154.2, 0, 1.3, "flrt"); for (const p of [-5.3, 0, 5.3]) for (const k of [-1, 1]) box(AF, "spandrel", AF.pos(A + p) + k - 0.6, AF.pos(A + p) + k + 0.6, 147, 153, 0, 0.07, "ft"); }
    lights(A - 6.5, A + 6.5, v(8.9), v(8.9), top);
    for (const e of [-1, 1]) {
      const EW = e < 0 ? "w" : "e", IN = e < 0 ? "e" : "w", u = (p) => A + e * p, [u0, u1] = span2(A, e, NOTCH, P), cols = [9.2, 11.4, 13.7, 15.9].map(u);
      /* Setbacks toward Jackson Blvd or the addition: 128 m, 135 m, then the full height */
      facade(NS, v(12.2), u0, u1, floor, 128, { punch: cols }); facade(NS, v(10.6), u0, u1, 128, 135, { punch: cols }); facade(NS, v(Q), u0, u1, 135, C_TOP, { punch: [11.6, 13.7].map(u) });
      frieze(NS, v(12.2), u0, u1, 126.3, 127.9); frieze(NS, v(10.6), u0, u1, 133.2, 134.9);
      flat("roof", u0, u1, ...span2(V, n, 10.6, 12.2), 128); flat("roof", u0, u1, ...span2(V, n, Q, 10.6), 135); lights(u0 + 0.4, u1 - 0.4, v(11.8), v(11.8), 128); lights(u0 + 0.4, u1 - 0.4, v(10.2), v(10.2), 135);
      const wallTo = (d, p, a, b, y0, y1, punch) => { const [lo, hi] = span2(V, n, a, b); facade(d, p, lo, hi, y0, y1, { punch: punch ? [v(punch)] : [] }); };
      wallTo(EW, u(P), Q, 12.2, ROOF, 128, 10.7); wallTo(EW, u(P), Q, 10.6, 128, 135); wallTo(IN, u(NOTCH), 9.5, 12.2, mid, 128, 10.9); wallTo(IN, u(NOTCH), 9.5, 10.6, 128, 135); wallTo(EW, u(NOTCH), Q, 9.5, 135, top); wallTo(IN, u(NOTCH), 7.4, Q, top, C_TOP);
      /* Setbacks toward Financial Place or Clark St: 121 m, then 146 m, then the full height with a standing relief panel */
      const [v0, v1] = span2(V, n, 4.2, 8.8), at = (q) => [v(q)];
      facade(EW, u(21.3), v0, v1, ROOF, 121, { punch: [v(5.5), v(7.6)] }); facade(EW, u(19.9), v0, v1, 121, SHELF, { punch: at(6.5) }); wallTo(EW, u(P), 4.2, Q, SHELF, C_TOP); wallTo(EW, u(P), 8.8, Q, ROOF, SHELF);
      frieze(EW, u(21.3), v0, v1, 119.4, 120.9); frieze(EW, u(19.9), v0, v1, 144.3, 145.9);
      flat("roof", ...span2(A, e, 19.9, 21.3), v0, v1, 121); flat("roof", ...span2(A, e, P, 19.9), v0, v1, SHELF); lights(u(20.9), u(20.9), v0 + 0.3, v1 - 0.3, 121); lights(u(19.5), u(19.5), v0 + 0.3, v1 - 0.3, SHELF);
      const across = (d, q, a, b, y0, y1, punch) => { const [lo, hi] = span2(A, e, a, b); facade(d, v(q), lo, hi, y0, y1, { punch: punch ? [u(punch)] : [] }); };
      across(NS, 8.8, P, 21.3, ROOF, 121, 19.2); across(NS, 8.8, P, 19.9, 121, SHELF, 18.55); across(n < 0 ? "s" : "n", 4.2, 17.6, 21.3, ROOF, 121, 19.5); across(n < 0 ? "s" : "n", 4.2, 17.6, 19.9, 121, SHELF);
      {
        /* The relief: a plain tapering panel under a rounded top, with narrow ribs */
        const F = side(EW, u(P), ...span2(V, n, 4.2, Q)), s = F.pos(v(7.6)), pts = [[s - 0.45, 149.2], [s + 0.45, 149.2], [s + 0.7, 152.6], [s + 0.62, 154.9], [s, 156.2], [s - 0.62, 154.9], [s - 0.7, 152.6]];
        plate(F, "carved", pts, 0, 0.45); for (const k of [-0.3, 0, 0.3]) box(F, "stone", s + k - 0.07, s + k + 0.07, 149.6, 153.2, 0.45, 0.6, "flrt");
        const hs = [opening(F.pos(v(5.4)), 1.1, row(31) - 1, row(31) + 1)]; box(F, "sash", hs[0].s0, hs[0].s1, hs[0].y0, hs[0].y1, 0, 0.06, "f"); box(F, "sash", hs[0].s0, hs[0].s1, row(32) - 1, row(32) + 1, 0, 0.06, "f");
      }
      flat("roof", u0, u1, ...span2(V, n, 6.4, Q), C_TOP); rect(side(n < 0 ? "s" : "n", v(6.4), u0, u1), "stone", 0, P - NOTCH, ATTIC, C_TOP);
    }
  }
  /* The narrow ends' middle: three strips of narrow windows, then slots and a row of three windows under the roof */
  for (const e of [-1, 1]) {
    const EW = e < 0 ? "w" : "e", u = (p) => A + e * p; facade(EW, u(17.6), V - 4.2, V + 4.2, ROOF, SHELF, { strip: [V - 2.3, V, V + 2.3], breaks: [12, 23, 29], w: 1.25 });
    frieze(EW, u(17.6), V - 4.2, V + 4.2, SHELF - 1.4, SHELF - 0.1); flat("roof", ...span2(A, e, 16.7, 17.6), V - 4.2, V + 4.2, SHELF);
    const F = side(EW, u(16.7), V - 4.2, V + 4.2), hs = [-1.9, 0, 1.9].flatMap((c) => [opening(4.2 + c, 1, 147, 152), opening(4.2 + c, 1.45, 155.1, 156.9)]);
    wall(F, "stone", 0, F.L, SHELF, ATTIC, hs); for (const q of hs) { jambs(F, "stone", q, 0.5); rect(F, q.y0 > 150 ? "sash" : "spandrel", q.s0, q.s1, q.y0, q.y1, -0.5, q.y0 > 150 ? pane() : undefined); } box(F, "carved", 0.3, 8.1, 152.7, 154.4, 0, 0.12);
    for (const n of [-1, 1]) { const [lo, hi] = span2(V, n, 4.2, 6.4); rect(side(n < 0 ? "s" : "n", V + n * 4.2, ...span2(A, e, 16.7, P)), "stone", 0, 0.5, SHELF, C_TOP); flat("roof", ...span2(A, e, 16.7, P), lo, hi, C_TOP); }
  }
  flat("roof", A - 16.7, A + 16.7, V - 7.4, V + 7.4, ATTIC);

  /* The hipped metal roof with clipped corners, and the open platform under the statue */
  {
    const y0 = 158.05, y1 = 171.3, a = 16.6, b = 6.5, c = 1.2, ta = 3.3, tb = 1.9, tc = 0.4;
    const ring = (y, a, b, c) => [[-a, -b + c], [-a, b - c], [-a + c, b], [a - c, b], [a, b - c], [a, -b + c], [a - c, -b], [-a + c, -b]].map(([p, q]) => [A + p, y, V + q]);
    const lo = ring(y0, a, b, c), hi = ring(y1, ta, tb, tc), foot = ring(ATTIC, a, b, c);
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, l = Math.hypot(lo[j][0] - lo[i][0], lo[j][2] - lo[i][2]), t = Math.hypot(hi[j][0] - hi[i][0], hi[j][2] - hi[i][2]), h = i % 4 ? 13.9 : 18.8;
      face("copper", [lo[i], lo[j], hi[j], hi[i]], [[-l / 8, 0], [l / 8, 0], [t / 8, h / 9], [-t / 8, h / 9]]); face("metal", [foot[i], foot[j], lo[j], lo[i]]);
    }
    face("metal", hi);
    /* Raised hip seams and a few small roof hatches */
    for (const [p, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const s = [A + p * (a - c / 2), y0 + 0.1, V + q * (b - c / 2)], t = [A + p * (ta - 0.2), y1 + 0.1, V + q * (tb - 0.2)], w = 0.22; face("metal", p * q > 0 ? [[s[0] + p * w, s[1], s[2] - q * w], [s[0] - p * w, s[1], s[2] + q * w], [t[0] - p * w, t[1], t[2] + q * w], [t[0] + p * w, t[1], t[2] - q * w]].reverse() : [[s[0] + p * w, s[1], s[2] - q * w], [s[0] - p * w, s[1], s[2] + q * w], [t[0] - p * w, t[1], t[2] + q * w], [t[0] + p * w, t[1], t[2] - q * w]]); }
    for (const [p, q, y] of [[-6, 4.4, 161.2], [7, 4.4, 161.2]]) block("iron", A + p, A + p + 0.8, y, y + 1.2, V + q, V + q + 0.8);
    for (const p of [-1, 1]) for (const q of [-1, 1]) block("iron", A + p * 1 - 0.12, A + p * 1 + 0.12, y1, 174.1, V + q * 1 - 0.12, V + q * 1 + 0.12);
    block("iron", A - 0.7, A + 0.7, y1, 174.1, V - 0.7, V + 0.7); block("iron", A - 1.9, A + 1.9, 173.75, 174.1, V - 1.9, V + 1.9); face("iron", [[A - 1.9, 173.75, V - 1.9], [A + 1.9, 173.75, V - 1.9], [A + 1.9, 173.75, V + 1.9], [A - 1.9, 173.75, V + 1.9]]);
    for (const [d, p, c0] of [["n", V - 1.9, A], ["s", V + 1.9, A], ["w", A - 1.9, V], ["e", A + 1.9, V]]) { const F = side(d, p, c0 - 1.9, c0 + 1.9); for (const y of [174.6, 175.1]) box(F, "iron", 0, 3.8, y, y + 0.06, -0.06, 0, "ftb"); for (let i = 0; i < 5; i++) box(F, "iron", i * 0.935, i * 0.935 + 0.06, 174.1, 175.1, -0.06, 0, "flr"); }
    block("statue", A - 1.05, A + 1.05, 174.1, 174.95, V - 0.95, V + 0.95);
  }
  /* The statue of Ceres, facing north: a plain, faceless standing form with a fluted robe */
  {
    const S = [[0, 1.02, 0.84], [0.5, 0.99, 0.8], [3, 0.88, 0.72], [4.8, 0.93, 0.7], [5.9, 1.12, 0.7], [6.8, 1.24, 0.68], [7.35, 1.16, 0.6], [7.7, 0.78, 0.5], [7.95, 0.4, 0.38], [8.2, 0.36, 0.38], [8.5, 0.46, 0.5], [8.85, 0.49, 0.52], [9.1, 0.52, 0.54], [9.3, 0.4, 0.42], [9.45, 0.12, 0.12]], N = 40, h = bin("statue");
    const pt = ([y, a, b], i) => { const t = i * 2 * Math.PI / N, k = y < 5.5 ? 1 + 0.045 * Math.cos(i * Math.PI) : 1; return { p: [A + Math.cos(t) * a * k, 174.95 + y, V + Math.sin(t) * b * k], n: (() => { const x = Math.cos(t) / a, z = Math.sin(t) / b, l = Math.hypot(x, z); return [x / l, 0, z / l]; })() }; };
    for (let r = 0; r + 1 < S.length; r++) for (let i = 0; i < N; i++) { const q = [pt(S[r], i), pt(S[r + 1], i), pt(S[r + 1], i + 1), pt(S[r], i + 1)]; for (const j of [0, 1, 2, 0, 2, 3]) { h.pos.push(...q[j].p); h.nor.push(...q[j].n); h.uv.push(0, 0); } }
    face("statue", Array.from({ length: 12 }, (_, i) => { const t = -i * Math.PI / 6; return [A + Math.cos(t) * 0.12, 184.4, V + Math.sin(t) * 0.12]; }));
    /* The sheaf of wheat on its left and the sample bag on its right, as simple tapered shapes */
    const taper = (x, z, y0, y1, r0, r1) => { const q = (i, r, y) => [x + Math.cos(i * Math.PI / 5) * r, y, z + Math.sin(i * Math.PI / 5) * r]; for (let i = 0; i < 10; i++) face("statue", [q(i, r0, y0), q(i, r1, y1), q(i + 1, r1, y1), q(i + 1, r0, y0)]); face("statue", Array.from({ length: 10 }, (_, i) => q(-i, r1, y1))); };
    taper(A - 0.72, V - 0.66, 178.2, 181.9, 0.16, 0.34); taper(A + 0.86, V - 0.52, 178.6, 180.3, 0.34, 0.16);
  }

  /* ---------- fire escapes: platforms, slanted stairs and rails ---------- */
  const escape = (F, s, y0, y1, w = 4.4) => {
    for (let y = y0, i = 0; y < y1; y += FLOOR, i++) {
      box(F, "iron", s, s + w, y, y + 0.1, 0, 1.25, "flrtb"); box(F, "iron", s, s + w, y + 0.95, y + 1.02, 1.2, 1.25, "ftb"); for (let k = 0; k <= 4; k++) box(F, "iron", s + k * (w - 0.06) / 4, s + k * (w - 0.06) / 4 + 0.06, y, y + 1, 1.2, 1.25, "flr");
      if (y + FLOOR < y1) { const a = i % 2 ? w - 0.5 : 0.5, b = i % 2 ? 0.9 : w - 0.9, d = i % 2 ? 0.25 : 0.7, q = [F.at(s + a, y + 0.1, d), F.at(s + b, y + FLOOR, d), F.at(s + b, y + FLOOR, d + 0.42), F.at(s + a, y + 0.1, d + 0.42)]; face("iron", q); face("iron", q.map((p) => [p[0], p[1] - 0.1, p[2]]).reverse()); }
    }
  };
  escape(WL, WL.pos(-38.3), row(0) - 1.35 - 9 * FLOOR + 3.2, 80); escape(EL, EL.pos(-35.4), 8.7, 41); escape(EL, EL.pos(-57.9), 8.7, 33.5);

  /* ---------- machines on the 1930 roof, south of the tower ---------- */
  /* A round fan: a raised ring, a dark well and slanted blades */
  const fan = (x, z, y, R) => {
    const n = 18, p = (i, r, h) => [x + Math.cos(i * 2 * Math.PI / n) * r, y + h, z + Math.sin(i * 2 * Math.PI / n) * r];
    for (let i = 0; i < n; i++) {
      face("metal", [p(i, R, 0), p(i, R, 0.6), p(i + 1, R, 0.6), p(i + 1, R, 0)]); face("metal", [p(i, R, 0.6), p(i, R - 0.12, 0.6), p(i + 1, R - 0.12, 0.6), p(i + 1, R, 0.6)]); face("iron", [p(i, R - 0.12, 0.07), p(i, 0, 0.07), p(i + 1, R - 0.12, 0.07)]);
      if (i % 3 === 0) face("panel", [p(i, 0.25, 0.42), p(i + 1.6, R - 0.25, 0.3), p(i, R - 0.25, 0.48)].reverse()); face("metal", [p(i, 0.3, 0.5), p(i, 0, 0.52), p(i + 1, 0.3, 0.5)]);
    }
  };
  block("stone", A - 18.1, A + 19.9, ROOF, 85.8, -11.6, -1.05, "roof"); block("panel", A - 12, A + 14, 85.8, 89.6, -11.4, -8.9, "roof"); flat("roof", -51.4, -13.4, -1.05, ADD.n0, 85.3);
  for (const [a, b] of [[-49.1, -42], [-40.4, -33.2], [-32.1, -24.7]]) { block("panel", a, b, 85.8, 92.7, -7.8, -2.5, "metal"); for (const [d, v] of [["n", -7.8], ["s", -2.5]]) box(side(d, v, a, b), "louver", 0.4, b - a - 0.4, 86.3, 89.2, 0, 0.07, "flrtb"); const q = (b - a) / 4; fan(a + q, -5.15, 92.7, 1.55); fan(b - q, -5.15, 92.7, 1.55); }
  /* Silver ducts, one on each side */
  for (const [u, k] of [[-58, 1], [-9.4, -1]]) for (const o of [0, 1.1]) { const a = u + k * o; block("metal", a, a + 0.75, ROOF + 0.3, 83.1, -19 + o * 2, -5.4 - o); block("metal", Math.min(a, a + k * 6), Math.max(a + 0.75, a + k * 6), ROOF + 0.3, 83.1, -5.4 - o, -4.65 - o); }
  for (const e of [-1, 1]) block("metal", ...span2(A, e, 18.5, 20.2), ROOF, 90, -39.6, -37.9);

  /* ---------- the 1980s addition ---------- */
  {
    const { w, e, s, roof, top, c, h, n0, s0, n1, s1, eave, ridge } = ADD, N = BASE_S;
    /* One side wall: stone piers with seven tall bays of dark glass, and a glass corner at the south end */
    const long = (dir, plane, y0, lo = N) => {
      const F = side(dir, plane, lo, 41.2), cs = [-4.9, 2.1, 9.1, 16.1, 23.1, 30.1], hs = cs.map((v) => opening(F.pos(v), 4.4, Math.max(6.4, y0 + 0.4), 79.9)), g = [F.pos(35.4), F.pos(41.2)].sort((a, b) => a - b);
      const [a, b] = dir === "w" ? [0, g[0]] : [g[1], F.L]; wall(F, "stone", a, b, y0, top, hs); for (const q of hs) { jambs(F, "stone", q, 0.55); rect(F, "glassDark", q.s0, q.s1, q.y0, q.y1, -0.55); }
      rect(F, "glassDark", g[0], g[1], y0, top); return F;
    };
    const WF = long("w", w, 0); long("e", e, ARM.roof);
    for (const v of [-4.9, 2.1, 9.1, 16.1, 23.1, 30.1]) { const p = WF.pos(v); box(WF, "iron", p - 2.1, p + 2.1, 0.3, 4.7, 0, 0.06, "flrt"); rect(WF, "steel", p - 2, p + 2, 0.4, 4.6, 0.12, [[0, 0], [1, 0], [1, 0.38], [0, 0.38]]); }
    rect(side("e", e, N, 41.2), "stone", 41.2 - ARM.s, 41.2 - N, 0, ARM.under); rect(side("e", e, ARM.s, 41.2), "glassDark", 0, 1.2, 0, ARM.roof);
    /* The stepped glass corners and the broad glass front on Van Buren St */
    for (const [d, p, lo, hi, m] of [["s", 41.2, w, -60.6, "glassSky"], ["w", -60.6, 41.2, 45.5, "glassDark"], ["s", 45.5, -60.6, -53, "glassSky"], ["w", -53, 45.5, s, "glassDark"], ["s", 41.2, -5, e, "glassSky"], ["e", -5, 41.2, 45.5, "glassDark"], ["s", 45.5, -12.3, -5, "glassSky"], ["e", -12.3, 45.5, s, "glassDark"]]) { const F = side(d, p, lo, hi); rect(F, m, 0, F.L, 5.4, top); rect(F, "granite", 0, F.L, 0, 5.4); parapet(d, p, lo, hi, roof, top, "frame", 0.3); }
    {
      const F = side("s", s, -53, -12.3); rect(F, "glassSky", 0, F.L, 5.4, 84.6); rect(F, "granite", 0, F.L, 0, 5.4); box(F, "frame", 0, F.L, 5.2, 5.7, 0, 0.2); box(F, "frame", 0, F.L, 84.2, 84.7, 0, 0.15);
      for (let i = 0; i < 7; i++) { const x = F.L / 2 + (i - 3) * 3.4; box(F, "frame", x - 0.4, x + 0.4, 5.7, 84.2, 0, 0.12, "flr"); } for (let i = 0; i < 9; i++) rect(F, "steel", 1.4 + i * 4.4, 4.4 + i * 4.4, 0.4, 4.4, 0.06, [[0, 0], [1, 0], [1, 0.38], [0, 0.38]]);
      flat("frame", -53, -12.3, s0, s, 84.6); for (const [d, p] of [["w", -53], ["e", -12.3]]) rect(side(d, p, s0, s), "frame", 0, s - s0, roof, 84.6);
    }
    /* The dark glass links beside the 1930 building, sloping back at the top */
    for (const [u0, u1, y0] of [[-62.3, W0, 0], [E0, -2.4, ARM.roof]]) {
      const v0 = -13.7, y = 70, F = side("n", v0, u0, u1); rect(F, "glassDark", 0, F.L, y0, y); face("glassDark", [F.at(0, y, 0), F.at(F.L, y, 0), F.at(F.L, 81.3, -5.1), F.at(0, 81.3, -5.1)], span("glassDark", 0, F.L, 0, 12.4));
      const west = u0 < A, G = side(west ? "w" : "e", west ? u0 : u1, v0, N); rect(G, "glassDark", 0, G.L, y0, y); const q = [G.at(0, y), G.at(G.L, y), west ? G.at(G.L, 81.3) : G.at(0, 81.3)]; face("glassDark", q, [[0, 0], [0.85, 0], [west ? 0.85 : 0, 2.2]]);
    }
    rect(side("n", N, w, -62.3), "stone", 0, 1.7, 0, top); rect(side("n", N, -2.4, e), "stone", 0, 0.9, ARM.roof, top); rect(side("n", N, -62.3, W0), "stone", 0, W0 + 62.3, 81.2, top); rect(side("n", N, E0, -2.4), "stone", 0, -2.4 - E0, 81.2, top);
    /* Flat roofs at each side, stepping with the walls */
    for (const [a, b, lo, hi] of [[w, c - h, N, 41.2], [-60.6, c - h, 41.2, 45.5], [-53, c - h, 45.5, s0], [c + h, e, N, 41.2], [c + h, -5, 41.2, 45.5], [c + h, -12.3, 45.5, s0]]) flat("roof", a, b, lo, hi, roof);
    for (const [d, p] of [["w", w], ["e", e]]) parapet(d, p, N, 40.88, roof, top); parapet("n", N, w, W0, roof, top); parapet("n", N, E0, e, roof, top);
    /* The hipped roof: a low glass wall, bands of tan metal and blue glass on the long slopes, glass ends and a glass ridge */
    for (const [d, k] of [["w", -1], ["e", 1]]) {
      const F = side(d, c + k * h, n0, s0); rect(F, "glassDark", 0, F.L, roof, eave - 0.35); box(F, "frame", 0, F.L, eave - 0.35, eave, 0, 0.15);
      /* A point on the slope: v along it, t from 0 at the eave to 1 at the ridge; edge(v) is how high the slope reaches there */
      const at = (v, t) => [c + k * h * (1 - t), eave + (ridge - eave) * t, v], LIM = 1 - 2.3 / h, edge = (v) => Math.max(0, Math.min(LIM, (v - n0) / (n1 - n0), (s0 - v) / (s0 - s1))), len = Math.hypot(h, ridge - eave);
      const kinks = [n0 + (n1 - n0) * LIM, s0 - (s0 - s1) * LIM], cuts = [n0]; for (let i = 0; i < 7; i++) cuts.push(4.5 + i * 6.07, 7.6 + i * 6.07); cuts.push(s0);
      for (let i = 0; i + 1 < cuts.length; i++) {
        const a = cuts[i], b = cuts[i + 1], m = i % 2 ? "glassBlue" : "pan", up = [b, ...kinks.filter((q) => q > a && q < b).sort((x, y) => y - x), a], pts = [[a, 0], [b, 0], ...up.map((v) => [v, edge(v)])].filter(([, t], j) => j < 2 || t > 1e-4);
        const q = k < 0 ? pts : [...pts].reverse(); face(m, q.map(([v, t]) => at(v, t)), q.map(([v, t]) => m === "pan" ? [t * len / 6, v / 6] : [(v - a) / 4.13, t * len / 5.2]));
      }
      const r = [[kinks[0], LIM], [kinks[1], LIM], [s1, 1], [n1, 1]], q = k < 0 ? r : r.reverse(); face("glassGreen", q.map(([v, t]) => at(v, t)), q.map(([v, t]) => [v / 6, t * 3.6]));
    }
    const NF = side("n", n0, c - h, c + h); rect(NF, "glassGreen", 0, 2 * h, 85.3, eave + 0.01); face("glassGreen", [[c + h, eave, n0], [c - h, eave, n0], [c, ridge, n1]], [[0, 0], [2 * h / 6, 0], [h / 6, 3]]);
    face("glassSky", [[c - h, eave, s0], [c + h, eave, s0], [c, ridge, s1]], [[0, 0], [2 * h / 6, 0], [h / 6, 3.2]]); rect(side("s", s0, c - h, c + h), "frame", 0, 2 * h, 84.6, eave);
    /* Light bars along the hips and ridge, and the open ring at the ridge's south end, left plain */
    const bar = (a, b, w = 0.28) => { const d = [b[0] - a[0], b[2] - a[2]], l = Math.hypot(...d), n = [-d[1] / l * w, d[0] / l * w], up = 0.12; face("frame", [[a[0] + n[0], a[1] + up, a[2] + n[1]], [b[0] + n[0], b[1] + up, b[2] + n[1]], [b[0] - n[0], b[1] + up, b[2] - n[1]], [a[0] - n[0], a[1] + up, a[2] - n[1]]]); };
    for (const k of [-1, 1]) { bar([c + k * h, eave, n0], [c, ridge, n1]); bar([c + k * h, eave, s0], [c, ridge, s1]); } bar([c, ridge, n1], [c, ridge, s1]);
    { const F = side("s", s1 - 0.6, c - 2, c + 2), n = 8, o = Math.PI / 8, p = (i, r) => [2 + Math.cos(i * Math.PI / 4 + o) * r, ridge + 0.9 + Math.sin(i * Math.PI / 4 + o) * r]; for (let i = 0; i < n; i++) { const q = [p(i, 1.45), p(i + 1, 1.45), p(i + 1, 1.8), p(i, 1.8)].reverse(); plate(F, "frame", q, -0.25, 0.1); face("frame", q.map((a) => F.at(...a, -0.25)).reverse()); } }

    /* The east side's roof terrace: paving, a white canopy, planters and parasols; and a machine room north of it */
    block("panel", -12.5, -5.2, roof, 84.4, 0, 6.6, "roof"); flat("terrace", -12.6, -2, 7.4, 40.4, roof + 0.07); block("white", -12.4, -8.4, roof + 0.07, 84.2, 19.2, 28.6); block("white", -12.4, -10.4, roof + 0.07, 83.9, 38, 40.3);
    for (const v of [12, 18.5, 23.8, 28.6, 33, 37]) { block("green", -3.4, -2.4, roof + 0.07, 82.3, v, v + 2.2); block("terrace", -3.6, -2.3, roof + 0.07, 81.9, v - 0.15, v + 2.35); }
    for (const [x, z] of [[-9, 12.5], [-9.4, 17.5], [-5, 20.4], [-5, 26.6], [-8.6, 30.6], [-5, 32.6]]) { block("iron", x - 0.04, x + 0.04, roof, 83.9, z - 0.04, z + 0.04); for (let i = 0; i < 8; i++) { const q = (j) => [x + Math.cos(j * Math.PI / 4) * 1.15, 83.55, z + Math.sin(j * Math.PI / 4) * 1.15]; face("white", [q(i), [x, 84, z], q(i + 1)]); face("white", [q(i + 1), [x, 83.9, z], q(i)]); } }
    for (const v of [-2.5, 5.4, 6.6]) block("metal", -58.6, -56.6, roof, 82.5, v, v + 1); block("metal", -56.3, -55.4, roof, 82.7, 37.5, 38.6); block("metal", -56.3, -55.4, roof, 82.7, 39.4, 40.5); block("panel", -61.6, -60.7, roof, 81.9, -5.4, 3);
  }

  /* ---------- the arm over the driveway in line with LaSalle St ---------- */
  {
    const { w, e, n, s, under, roof } = ARM;
    for (const [d, p, lo, hi] of [["n", n, w, e], ["s", s, ADD.e, e]]) {
      const F = side(d, p, lo, hi); rect(F, "stone", 0, F.L, under, 12.2); rect(F, "glassDark", 0, F.L, 12.2, 35.6, 0); box(F, "stone", 0, F.L, 12, 12.4, 0, 0.12); rect(F, "stone", 0, F.L, 35.6, roof + 0.5); parapet(d, p, lo, hi, roof, roof + 0.5);
      if (d === "n") { plate(F, "dark", round(F.pos(4.6), 10.6, 0.95, 8), 0, 0.12); plate(F, "dial", round(F.pos(4.6), 10.6, 0.78, 8), 0.12, 0.18); for (const [a, l] of [[2.2, 0.45], [0.9, 0.62]]) { const c = F.pos(4.6), k = [Math.cos(a), Math.sin(a)]; plate(F, "dark", [[c + k[1] * 0.05, 10.6 - k[0] * 0.05], [c + k[0] * l, 10.6 + k[1] * l], [c - k[1] * 0.05, 10.6 + k[0] * 0.05]], 0.18, 0.24); } }
    }
    flat("roof", w, e, n, -13.7, roof); flat("roof", ADD.e, e, -13.7, s, roof); for (let i = 0; i < 6; i++) block("precast", ADD.e + 0.5, e - 0.4, roof, roof + 0.09, -19 + i * 10.4, -18.2 + i * 10.4); rect(side("n", -13.7, -2.4, ADD.e), "glassDark", 0, 0.9, roof, roof + 0.05);
    flat("soffit", w, e, n, -13.7, under, true); flat("soffit", ADD.e, e, -13.7, s, under, true); rect(side("n", -13.7, w, ADD.e), "stone", 0, ADD.e - w, 0, under); rect(side("e", E0, n, -13.7), "stone", 0, -13.7 - n, 0, under);
    for (let i = 0; i < 8; i++) { const v = n + 2.5 + i * 8.5; for (const u of [1.2, 13]) block("precast", u, u + 1.1, 0, under, v, v + 1.1); if (i < 7) flat("glow", 3.5, 11.5, v + 3.5, v + 3.9, under - 0.06, true); }
  }

  /* ---------- the trading-floor wing ---------- */
  {
    const { w, e, n, s, roof, top } = WING, B = 8.85;
    /* A street front: plain stone ends, then bays of tall glass between piers, each with louvers above and a service opening below */
    const front = (dir, plane, lo, hi, k) => {
      const F = side(dir, plane, lo, hi), a = (F.L - k * B) / 2, cs = Array.from({ length: k }, (_, i) => a + (i + 0.5) * B), tall = cs.map((c) => opening(c, 6.2, 7.6, 31.6)), vents = cs.map((c) => opening(c, 7, 35, 37.8)), low = cs.map((c) => opening(c, 5.6, 0.3, 4.7));
      wall(F, "precast", 0, F.L, 0, top, [...tall, ...vents, ...low]);
      for (const q of tall) { jambs(F, "precast", q, 0.7); rect(F, "glassSky", q.s0, q.s1, 8.8, q.y1, -0.7); face("precast", [F.at(q.s0, 7.6, -0.02), F.at(q.s1, 7.6, -0.02), F.at(q.s1, 8.8, -0.7), F.at(q.s0, 8.8, -0.7)], span("precast", q.s0, q.s1, 7.6, 8.9)); }
      for (const q of [...vents, ...low]) { jambs(F, "precast", q, 0.3); rect(F, "louver", q.s0, q.s1, q.y0, q.y1, -0.3); }
      for (let i = 0; i <= k; i++) { const c = a + i * B; box(F, "precast", c - 0.55, c + 0.55, 0, 40.5, 0, 0.4, "flrt"); }
      for (const x of [[0, a - 0.55], [F.L - a + 0.55, F.L]]) box(F, "precast", x[0] + 0.4, x[1] - 0.4, 4.9, 5.4, 0, 0.12); return F;
    };
    front("e", e, n, s, 6); front("s", s, w, e, 5);
    const NF = side("n", n, w, e); rect(NF, "precast", 0, NF.L, 0, top); for (let i = 0; i < 8; i++) box(NF, "precast", 1 + i * 8.9, 1.9 + i * 8.9, 0, 40.5, 0, 0.3, "flrt");
    const WW = side("w", w, n, s); rect(WW, "precast", 0, ARM.s - n, 0, ARM.under); rect(WW, "precast", 0, ARM.s - n, roof - 3.4, top); rect(WW, "precast", ARM.s - n, s - n, 0, top);
    flat("ballast", w, e, n, s, roof, false, [[0, 0], [1, 0], [1, 1], [0, 1]]); for (const [d, p, lo, hi] of [["n", n, w, e], ["s", s, w, e], ["w", w, n, s], ["e", e, n, s]]) parapet(d, p, lo, hi, roof, top, "precast");
    block("panel", w + 6.2, w + 7.8, roof, roof + 0.8, -10.4, -9.4); block("panel", w + 7, w + 8.6, roof, roof + 1.3, 40, 44); for (const u of [e - 7, e - 5.6]) block("iron", u, u + 0.7, roof, roof + 0.5, 41, 41.7);
  }

  /* ---------- the footbridge over Van Buren St and the tracks: a glass tube on steel trusses ---------- */
  if (bridge) {
    const w = -61, e = -57.6, y0 = 15.4, y1 = 19.5, n = 45.5, s = 72.9;
    for (const [d, p] of [["w", w], ["e", e]]) { const F = side(d, p, n, s); rect(F, "glassSky", 0, F.L, y0 + 0.5, y1 - 0.2); box(F, "frame", 0, F.L, y0, y0 + 0.5, 0, 0.12); box(F, "frame", 0, F.L, y1 - 0.2, y1, 0, 0.12); for (let i = 0; i <= 8; i++) { const x = i * (F.L - 0.2) / 8; box(F, "frame", x, x + 0.2, y0 + 0.5, y1 - 0.2, 0, 0.1, "flr"); } }
    flat("glassSky", w, e, n, s, y1); flat("frame", w, e, n, s, y0, true); rect(side("s", s, w, e), "frame", 0, e - w, y0, y1);
  }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Chicago Board of Trade Building, 141 W Jackson Blvd";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = CHICAGO_BOARD_OF_TRADE_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
