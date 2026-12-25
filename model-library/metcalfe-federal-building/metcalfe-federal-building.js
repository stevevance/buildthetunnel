/*
 * Ralph H. Metcalfe Federal Building, 77 W Jackson Blvd, Chicago, as it stands today: the federal office tower by Fujikawa Johnson and
 * Associates, 1991 (the building's own plaque). A flat-topped slab of gray granite with a regular grid of square windows, grouped in
 * threes between wider piers; a tall recessed glass lobby; a band of louvers above the ninth floor and a taller one at the top.
 * It replaces OpenStreetMap ways 73696288 (the building) and 1267997229 (its canopy). For Chicago Cityscape's Development Map.
 *
 * North: Jackson Blvd. West: Clark St. East: an alley about 4 m wide, then the Union League Club. South: 78 W Van Buren St, a separate
 * low building about 9 m tall, built against it.
 *
 * Where the numbers come from (sources: metcalfe-federal-building.md):
 *   - Measured, OpenStreetMap: the place, the turn, 30.05 x 81.6 m, the canopy's 10.3 x 3.6 m. The outline has no steps or notches.
 *   - Measured, the State's 2022 LiDAR above the street: roof 106.85 m, elevator house 110.9 m, cooling tower well 102.5 m, canopy about 8 m.
 *   - Scaled from 2013 and 2025 photos, corrected for perspective (+-0.5 m): every floor, the windows, piers, louvers and lobby openings.
 *   - The County's 2025 aerial: solar panels, roof houses, cooling towers.
 * Assumed: the lobby's depth (2 m) and what is inside, the northwest corner pier, the ground floor on the alley and south, parapet height
 * (0.4 m), blinds, joints, grime.
 * 34,596 triangles, 15 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in union-league-club. No signs, lettering, seals or artwork.
 */
export const METCALFE_FEDERAL_BUILDING_CENTRE = [-87.630436, 41.877697];
export const METCALFE_FEDERAL_BUILDING_BBOX = [-87.630628, 41.877326, -87.630244, 41.878099];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.877697 * Math.PI / 180);
const TURN = 0.02;                                                // the street grid's turn, radians
const W = 30.05, D = 81.6, X0 = -W / 2, X1 = W / 2, Z0 = -D / 2, Z1 = D / 2;
/* OpenStreetMap ways 73696288 and 1267997229, metres east and south of the center */
const OUTLINES = [
  [[15.93,40.44],[14.14,-41.01],[4.42,-40.89],[-5.92,-40.72],[-15.88,-40.57],[-14.42,24.98],[-14.37,27.6],[-14.3,30.74],[-14.18,41.15],[-9.45,41.08],[15.93,40.44]],
  [[-5.92,-40.72],[-5.98,-44.33],[4.37,-44.5],[4.42,-40.89],[-5.92,-40.72]],
];

/* Heights in metres. Office floors repeat every PITCH: eight below the middle louvers, fifteen above. */
const LOBBY = 8.4, PITCH = 3.68, WIN = 2.5, LOW_SILL = 10.15, HIGH_SILL = 45.19, ROOF = 106.85, TOP = 107.25;
const LOUVERS = [[39.6, 44], [100.4, 106.25]];
/* Clear depth of the recess in front of the lobby glass, and the depth of the windows. */
const RECESS = 2, REVEAL = 0.32;
/* The end piers, and each side's windows: groups of windows, window width, narrow pier, wide pier. */
const END = 0.9;
const LONG = { groups: Array(9).fill(3), w: 2.25, n: 0.6, g: (D - 2 * END - 27 * 2.25 - 18 * 0.6) / 8 };
const SHORT = { groups: [3, 4, 3], w: 2.23, n: 0.57, g: (W - 2 * END - 10 * 2.23 - 7 * 0.57) / 2 };

/* The outlines this model replaces, as closed rings of local metres round origin. */
export function metcalfeFederalBuildingFootprints(origin = METCALFE_FEDERAL_BUILDING_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = METCALFE_FEDERAL_BUILDING_CENTRE;
  return OUTLINES.map((ring) => ring.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT]));
}

export function buildMetcalfeFederalBuilding({ THREE, origin = METCALFE_FEDERAL_BUILDING_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Gray granite, one tile = 5.7 m x one floor: slabs in slightly different tones, thin joints level with the sills and heads, faint streaks. */
  const granite = canvas(512, 512, (g, w, h) => {
    const ys = [0, 0.34, 0.68, 1];                                   // sill, middle of the pier, head, next sill
    for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) {
      const t = (hash(c * 7 + r * 31) - 0.5) * 9, y0 = h * (1 - ys[r + 1]), y1 = h * (1 - ys[r]);
      g.fillStyle = "rgb(" + [131, 136, 140].map((v) => Math.round(v + t)).join() + ")"; g.fillRect(c * w / 4, y0, w / 4 + 1, y1 - y0 + 1);
      g.fillStyle = "rgba(52,54,56,0.42)"; g.fillRect(c * w / 4, y0, 2, y1 - y0); g.fillRect(c * w / 4, y0, w / 4, 2);
    }
    for (let i = 0; i < 1500; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(40,42,46,0.10)" : "rgba(225,225,220,0.10)"; g.fillRect(hash(i + 0.3) * w, hash(i + 0.7) * h, 3, 3); }
    for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(38,40,42,0.05)"; g.fillRect(hash(i + 40) * w, 0, 4 + hash(i + 90) * 12, h); }
  });
  /* Eight office windows in a row: reflective glass, a shade at some height, and the dark frame with its upright and low crossbar. */
  const panes = canvas(1024, 256, (g) => {
    const blind = [0, 0.3, 0, 0.55, 0.12, 0, 0.72, 0.2];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 70, 256);
      s.addColorStop(0, i % 3 ? "#8295a4" : "#6b7d8b"); s.addColorStop(0.5, i % 2 ? "#586875" : "#4b5964"); s.addColorStop(1, "#333d46");
      g.fillStyle = s; g.fillRect(x, 0, 128, 256); g.fillStyle = "rgba(176,178,172,0.55)"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.fillStyle = "rgba(200,214,224,0.16)"; g.beginPath(); g.moveTo(x + 18, 256); g.lineTo(x + 74, 0); g.lineTo(x + 104, 0); g.lineTo(x + 48, 256); g.fill();
      g.fillStyle = "#24272a"; g.fillRect(x, 0, 6, 256); g.fillRect(x + 122, 0, 6, 256); g.fillRect(x, 0, 128, 9); g.fillRect(x, 248, 128, 8); g.fillRect(x + 61, 0, 6, 256); g.fillRect(x, 180, 128, 7);
    }
  });
  /* A tall louver: slats in shadow and an upright down the middle. One tile = 1.9 m high. */
  const slats = canvas(128, 256, (g, w, h) => {
    g.fillStyle = "#4c5156"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 16; i++) { g.fillStyle = "#33373b"; g.fillRect(0, i * 16, w, 7); g.fillStyle = "#61676c"; g.fillRect(0, i * 16 + 7, w, 2); }
    g.fillStyle = "#2b2e31"; g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h); g.fillStyle = "#6b7075"; g.fillRect(w / 2 - 4, 0, 8, h);
  });
  /* The lobby behind its glass: a pale ceiling and wall above, darker toward the street. */
  const lobby = canvas(256, 512, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#5f6d6a"); s.addColorStop(0.12, "#94a39d"); s.addColorStop(0.45, "#7f8d88"); s.addColorStop(0.5, "#56615f"); s.addColorStop(1, "#343b3c");
    g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(205,214,206,0.35)"; g.fillRect(30, 50, 110, 170); g.fillStyle = "rgba(40,46,48,0.35)"; g.fillRect(170, 60, 40, 452);
    g.fillStyle = "rgba(255,240,205,0.75)"; for (const x of [40, 104, 168, 226]) g.fillRect(x, 24, 14, 5);
    g.fillStyle = "rgba(190,206,214,0.16)"; g.beginPath(); g.moveTo(60, h); g.lineTo(170, 0); g.lineTo(220, 0); g.lineTo(110, h); g.fill();
  });
  /* Concrete roof pavers, 0.6 m square, in slightly different tones. One tile = 7.2 m. */
  const pavers = canvas(512, 512, (g, w) => {
    const n = 12, b = w / n;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const t = (hash(r * 17 + c * 5 + 3) - 0.5) * 20; g.fillStyle = "rgb(" + [190, 187, 174].map((v) => Math.round(v + t)).join() + ")"; g.fillRect(c * b, r * b, b + 1, b + 1);
      g.fillStyle = "rgba(112,108,96,0.5)"; g.fillRect(c * b, r * b, b, 2); g.fillRect(c * b, r * b, 2, b);
    }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(90,86,74,0.05)"; const r = 14 + hash(i + 7) * 40; g.fillRect(hash(i + 70) * w, hash(i + 170) * w, r * 1.6, r); }
  });
  /* A rack of three solar modules. */
  const cells = canvas(256, 128, (g, w, h) => {
    g.fillStyle = "#3f5f8c"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(190,205,225,0.45)"; for (let i = 0; i <= 18; i++) g.fillRect(i * w / 18, 0, 1, h); for (let i = 0; i <= 10; i++) g.fillRect(0, i * h / 10, w, 1);
    g.fillStyle = "#d5dae0"; for (const x of [0, 83, 168, 252]) g.fillRect(x, 0, 4, h); g.fillRect(0, 0, w, 4); g.fillRect(0, h - 4, w, 4);
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    granite: mat(granite, 0xffffff, 0.86), glass: mat(panes, 0xffffff, 0.5, 0.1), slats: mat(slats, 0xffffff, 0.75, 0.1), lobby: mat(lobby, 0xffffff, 0.5, 0.05),
    frame: mat(null, 0x26292c, 0.65, 0.15), canopy: mat(null, 0x5a5f64, 0.75, 0.1), soffit: mat(null, 0xc6c5bd, 0.9), paving: mat(null, 0x9a9a95, 0.92),
    roof: mat(pavers, 0xffffff, 0.95), coping: mat(null, 0xa9aba9, 0.85), house: mat(null, 0x5a5f63, 0.88), deck: mat(null, 0xa7b1ba, 0.9),
    metal: mat(null, 0xc9ccca, 0.7, 0.15), dark: mat(null, 0x2f3234, 0.85), solar: mat(cells, 0xffffff, 0.55, 0.1),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { granite: [5.7, PITCH], slats: [2.25, 1.9], roof: [7.2, 7.2] };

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
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; const o = m === "granite" ? LOW_SILL : 0; return [[s0 / w, (y0 - o) / h], [s1 / w, (y0 - o) / h], [s1 / w, (y1 - o) / h], [s0 / w, (y1 - o) / h]]; };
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


  /* ---------- the four walls ---------- */
  /* s runs from the left as seen from outside: from the alley on Jackson Blvd, from Jackson Blvd on Clark St. */
  const JACKSON = frame(X1, Z0, -1, 0), CLARK = frame(X0, Z0, 0, 1), ALLEY = frame(X1, Z1, 0, -1), SOUTH = frame(X0, Z1, 1, 0);
  /* Every window's left and right edge on a side, and the edges of each group of windows. */
  const layout = ({ groups, w, n, g }) => {
    const wins = [], bays = []; let s = END;
    for (const c of groups) { const a = s; for (let i = 0; i < c; i++) { wins.push([s, s + w]); s += w + (i < c - 1 ? n : 0); } bays.push([a, s]); s += g; }
    return { wins, bays };
  };
  const SILLS = [...Array.from({ length: 8 }, (_, i) => LOW_SILL + i * PITCH), ...Array.from({ length: 15 }, (_, i) => HIGH_SILL + i * PITCH)];
  /* Granite joints line up with the sills, so texture heights are counted from the lowest sill. */
  const side = (F, len, plan, street) => {
    const { wins, bays } = layout(plan), hs = [];
    for (const [s0, s1] of wins) {
      for (const y of SILLS) hs.push({ s0, s1, y0: y, y1: y + WIN });
      for (const [y0, y1] of LOUVERS) hs.push({ s0, s1, y0, y1, louver: true });
    }
    wall(F, "granite", 0, len, street ? LOBBY : 0, TOP, hs);
    for (const q of hs) {
      const d = q.louver ? 0.2 : REVEAL; jambs(F, "granite", q, d);
      if (q.louver) { quad("slats", F.at(q.s0, q.y0, -d), F.at(q.s1, q.y0, -d), F.at(q.s1, q.y1, -d), F.at(q.s0, q.y1, -d), [[0, 0], [1, 0], [1, (q.y1 - q.y0) / 1.9], [0, (q.y1 - q.y0) / 1.9]]); continue; }
      quad("glass", F.at(q.s0, q.y0, -d), F.at(q.s1, q.y0, -d), F.at(q.s1, q.y1, -d), F.at(q.s0, q.y1, -d), pane());
      /* The street fronts' frames stand out from the glass: an upright in the middle and a crossbar near the foot */
      if (street) { const c = (q.s0 + q.s1) / 2; box(F, "frame", c - 0.05, c + 0.05, q.y0, q.y1, -d, -d + 0.09, "flr"); box(F, "frame", q.s0, q.s1, q.y0 + 0.68, q.y0 + 0.77, -d, -d + 0.07, "ft"); }
    }
    return bays;
  };
  const NB = side(JACKSON, W, SHORT, true), WB = side(CLARK, D, LONG, true); side(ALLEY, D, LONG, false); side(SOUTH, W, SHORT, false);

  /* ---------- the recessed lobby on Jackson Blvd and Clark St ---------- */
  /* Piers run back from the street to the glass. The corner pier stands free, and the recess passes behind it. */
  const pier = (F, s0, s1, faces) => box(F, "granite", s0, s1, 0, LOBBY, -RECESS, 0, faces);
  pier(JACKSON, 0, END, "fr"); pier(JACKSON, NB[0][1], NB[1][0], "flr"); pier(JACKSON, NB[1][1], NB[2][0], "flr");
  for (let i = 0; i < 8; i++) pier(CLARK, WB[i][1], WB[i + 1][0], "flr"); pier(CLARK, D - END, D, "fl");
  box(JACKSON, "granite", W - END, W, 0, LOBBY, -END, 0, "fl"); box(CLARK, "granite", 0, END, 0, LOBBY, -END, 0, "fr");
  /* The glass line: one long wall on each street, meeting behind the corner pier. bars are mullion centers. */
  const front = (F, s0, s1, bays, doorBay) => {
    const d = -RECESS;
    for (const [a, b] of bays) {
      const l = Math.max(a, s0), r = Math.min(b, s1), n = b - a > 9 ? 4 : 3, p = (r - l) / n;
      for (let i = 0; i < n; i++) quad("lobby", F.at(l + i * p, 0, d), F.at(l + (i + 1) * p, 0, d), F.at(l + (i + 1) * p, LOBBY, d), F.at(l + i * p, LOBBY, d));
      for (let i = 0; i <= n; i++) { const c = Math.min(r - 0.14, Math.max(l + 0.14, l + i * p)); box(F, "frame", c - 0.14, c + 0.14, 0, LOBBY, d, d + 0.16, "flr"); }
      box(F, "frame", l, r, 2.7, 2.88, d, d + 0.12, "ftb"); box(F, "frame", l, r, 0, 0.22, d, d + 0.12, "ft"); box(F, "frame", l, r, LOBBY - 0.25, LOBBY, d, d + 0.12, "fb");
      /* Doors: closer uprights and push bars under the crossbar */
      if (doorBay && b - a > 9) for (let i = 0; i < n; i++) { const c = l + (i + 0.5) * p; box(F, "frame", c - 0.06, c + 0.06, 0, 2.7, d, d + 0.1, "flr"); for (const e of [-0.55, 0.55]) box(F, "metal", c + e - 0.35, c + e + 0.35, 1.02, 1.08, d + 0.05, d + 0.16, "ftb"); }
    }
  };
  front(JACKSON, 0, W - RECESS, NB, true); front(CLARK, RECESS, D, WB, false);
  /* The recess's pale ceiling and its paving, in two strips that meet at the corner */
  const flat = (m, x0, x1, z0, z1, y, down = false) => { const uv = span(m, x0, x1, -z1, -z0); down ? quad(m, [x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]) : quad(m, [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], uv); };
  for (const [m, y, down] of [["soffit", LOBBY, true], ["paving", 0.05, false]]) { flat(m, X0, X1, Z0, Z0 + RECESS, y, down); flat(m, X0, X0 + RECESS, Z0 + RECESS, Z1, y, down); }

  /* ---------- the canopy over the Jackson Blvd entrance, as wide as the middle four windows ---------- */
  box(JACKSON, "canopy", NB[1][0], NB[1][1], 7.4, 8.33, 0, 3.6, "flrt"); box(JACKSON, "soffit", NB[1][0], NB[1][1], 7.4, 7.41, 0, 3.6, "b");
  box(JACKSON, "coping", NB[1][0] + 0.25, NB[1][1] - 0.25, 8.33, 8.39, 0, 3.35, "flrt");

  /* ---------- the plain ground floor: steel doors on the alley (assumed) ---------- */
  for (const [s, w, h] of [[8, 3.6, 4], [13, 3.6, 4], [22, 1.2, 2.3], [44, 1.2, 2.3], [61, 2.4, 2.3]]) { box(ALLEY, "house", s, s + w, 0, h, 0, 0.06, "flrt"); }
  for (const s of [30, 35, 50]) box(ALLEY, "dark", s, s + 2.4, 4.4, 6.4, 0, 0.06, "flrtb");

  /* ---------- the roof ---------- */
  /* Places on the roof: u metres from the Clark St wall, v metres from the Jackson Blvd wall. */
  const PIT = { u0: 14.6, u1: 27.7, v0: 54.2, v1: 72, y: 102.5 };
  const rx = (u) => X0 + u, rz = (v) => Z0 + v, IN = 0.45;
  flat("roof", rx(IN), rx(W - IN), rz(IN), rz(PIT.v0), ROOF); flat("roof", rx(IN), rx(W - IN), rz(PIT.v1), rz(D - IN), ROOF);
  flat("roof", rx(IN), rx(PIT.u0), rz(PIT.v0), rz(PIT.v1), ROOF); flat("roof", rx(PIT.u1), rx(W - IN), rz(PIT.v0), rz(PIT.v1), ROOF);
  /* The low parapet: its coping and inner face */
  for (const [F, l] of [[JACKSON, W], [CLARK, D], [ALLEY, D], [SOUTH, W]]) {
    const p = F.at; quad("coping", p(0, TOP, 0), p(l, TOP, 0), p(l - IN, TOP, -IN), p(IN, TOP, -IN)); quad("coping", p(l - IN, ROOF, -IN), p(IN, ROOF, -IN), p(IN, TOP, -IN), p(l - IN, TOP, -IN));
  }
  /* A roof house with a thin pale coping */
  const house = (u0, u1, v0, v1, y) => {
    block("house", rx(u0), rx(u1), ROOF, y, rz(v0), rz(v1), "roof");
    /* e is how far each strip runs past the corner: the north and south ones cover the corners, the others stop short of them */
    for (const [x, z, dx, dz, l, e] of [[u0, v1, 1, 0, u1 - u0, 0.07], [u1, v1, 0, -1, v1 - v0, -0.22], [u1, v0, -1, 0, u1 - u0, 0.07], [u0, v0, 0, 1, v1 - v0, -0.22]]) box(frame(rx(x), rz(z), dx, dz), "coping", -e, l + e, y - 0.16, y + 0.14, -0.22, 0.07, e > 0 ? "flrtb" : "ftb");
  };
  house(19.7, 23.9, 33.4, 36.1, 109.4); house(17.5, 23.9, 42.7, 49.4, 110.76);
  box(frame(rx(17.5), rz(49.4), 1, 0), "dark", 1, 2.1, ROOF + 0.1, ROOF + 2.2, 0, 0.06, "flrt");

  /* The cooling tower well: four walls down to a gray deck, a curb round it, two towers with two fans each, pipes and pumps */
  {
    const { u0, u1, v0, v1, y } = PIT, x0 = rx(u0), x1 = rx(u1), z0 = rz(v0), z1 = rz(v1);
    flat("deck", x0, x1, z0, z1, y);
    for (const [x, z, dx, dz, l] of [[x0, z0, 1, 0, x1 - x0], [x1, z0, 0, 1, z1 - z0], [x1, z1, -1, 0, x1 - x0], [x0, z1, 0, -1, z1 - z0]]) { const F = frame(x, z, dx, dz); quad("house", F.at(0, y, 0), F.at(l, y, 0), F.at(l, ROOF, 0), F.at(0, ROOF, 0)); }
    /* The curb's four strips, laid end to end */
    const c = 0.25, h = ROOF + 0.28; block("coping", x0 - c, x1 + c, ROOF, h, z0 - c, z0); block("coping", x0 - c, x1 + c, ROOF, h, z1, z1 + c); block("coping", x0 - c, x0, ROOF, h, z0, z1); block("coping", x1, x1 + c, ROOF, h, z0, z1);
    const fan = (u, v, yb) => {
      const n = 20, R = 1.6, at = (i, r, yy) => [rx(u) + Math.cos(i * 2 * Math.PI / n) * r, yy, rz(v) + Math.sin(i * 2 * Math.PI / n) * r];
      for (let i = 0; i < n; i++) {
        quad("metal", at(i + 1, R, yb), at(i, R, yb), at(i, R, yb + 0.6), at(i + 1, R, yb + 0.6)); quad("metal", at(i, R - 0.12, yb), at(i + 1, R - 0.12, yb), at(i + 1, R - 0.12, yb + 0.6), at(i, R - 0.12, yb + 0.6));
        quad("metal", at(i + 1, R, yb + 0.6), at(i, R, yb + 0.6), at(i, R - 0.12, yb + 0.6), at(i + 1, R - 0.12, yb + 0.6)); quad("dark", at(i + 1, R - 0.12, yb + 0.06), at(i, R - 0.12, yb + 0.06), at(i, 0, yb + 0.06), at(i + 1, 0, yb + 0.06));
        if (i % 2) quad("metal", at(i + 0.62, 1.4, yb + 0.3), at(i, 1.4, yb + 0.42), at(i, 0.3, yb + 0.42), at(i + 0.62, 0.3, yb + 0.3));
        quad("metal", at(i + 1, 0.34, yb + 0.48), at(i, 0.34, yb + 0.48), at(i, 0, yb + 0.5), at(i + 1, 0, yb + 0.5));
      }
    };
    for (const [a, b, fs] of [[55, 62.2, [56.85, 60.45]], [63.5, 70.9, [65.3, 69.05]]]) {
      block("metal", rx(20.9), rx(27.2), y, 106.3, rz(a), rz(b)); box(frame(rx(20.9), rz(a), 0, 1), "dark", 0.4, b - a - 0.4, y + 0.6, y + 2.6, 0, 0.06, "flrtb");
      for (const v of fs) fan(24.1, v, 106.3);
    }
    for (const u of [18.8, 19.5]) block("deck", rx(u), rx(u + 0.4), y + 2.5, y + 2.9, z0 + 0.6, z1 - 1.2, "metal"); for (const v of [57.6, 59.6, 66.1, 68.2]) block("metal", rx(19.9), rx(20.84), y + 2.5, y + 2.85, rz(v), rz(v + 0.35));
    for (const [a, b, v, w] of [[15.2, 16.8, 60, 0.9], [15.2, 16.8, 61.5, 1], [15.2, 16.8, 64, 1.1], [15.2, 16.6, 70, 1.2]]) block("metal", rx(a), rx(b), y, y + 1.4, rz(v), rz(v + w), "dark");
    for (const v of [56, 63, 70]) for (const u of [18.85, 19.55]) block("house", rx(u), rx(u + 0.3), y, y + 2.5, rz(v), rz(v + 0.3));
  }

  /* Solar panels: four rows of seven racks, tilted to the south, on two legs each */
  [7.3, 13.9, 20, 25.8].forEach((v, r) => [4.3, 6.7, 10.1, 12.5, 16.8, 19.1, 22.7].forEach((u, i) => {
    const w = 2.05, vv = v + (r === 3 && i < 2 ? 0.75 : 0), a = rx(u), b = rx(u + w), z = rz(vv), l = 1.45, lo = ROOF + 0.25, hi = ROOF + 1.15;
    quad("solar", [a, lo, z + l], [b, lo, z + l], [b, hi, z], [a, hi, z]); quad("dark", [b, lo, z + l], [a, lo, z + l], [a, hi, z], [b, hi, z]);
    for (const x of [a + 0.25, b - 0.31]) { block("metal", x, x + 0.06, ROOF, hi - 0.06, z + 0.03, z + 0.09); block("metal", x, x + 0.06, ROOF, lo + 0.05, z + l - 0.16, z + l - 0.1); }
  }));
  /* Small tie-back posts for window washing, just inside the parapet */
  for (let i = 0; i < 9; i++) for (const u of [1.5, W - 1.8]) block("metal", rx(u), rx(u + 0.3), ROOF, ROOF + 0.35, rz(2 + i * 9.6), rz(2.3 + i * 9.6), "dark");
  for (const u of [8.8, 20.6]) for (const v of [1.6, D - 1.9]) block("metal", rx(u), rx(u + 0.3), ROOF, ROOF + 0.35, rz(v), rz(v + 0.3), "dark");

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Ralph H. Metcalfe Federal Building, 77 W Jackson Blvd";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = METCALFE_FEDERAL_BUILDING_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
