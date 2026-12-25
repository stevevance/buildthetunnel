/*
 * 115 S LaSalle St, Chicago: the Jessie White State of Illinois Building on OpenStreetMap, earlier the west building of the Harris Bank
 * complex (Harris Bank Addition II), as it stands today. Exterior only: outside walls and roof. Skidmore, Owings & Merrill, 1974; 38 stories.
 *
 * The outline covers this one tower. The 1911 bank building and the 1960 east tower next door have outlines of their own and aren't here.
 * LaSalle is a street front, Monroe faces a small plaza, the south side is an alley, and the east side is a party wall up to 83 m.
 *
 * Measured: the outline and center (OpenStreetMap way 124865472); the roof (152.2 m), penthouse (157.3 m) and equipment pit (2022 LiDAR);
 *   the roof's rail track, fans and hatches in plan (2025 aerial).
 * Scaled from photos with cameras fitted to the outline: bays, columns, window mullions, floor bands (Monroe front, 2020, about 0.3 m) and
 *   the tall dark top band. Counting floors in two photos gives 36 equal floors of 3.93 m over a 5.5 m first band.
 * Assumed: the ground floor on LaSalle and the alley; the east wall above the neighbor; depths of the recesses; small roof parts; aging.
 * Replaces OpenStreetMap way 124865472. Sources and licenses: 115-s-lasalle.md. 30,952 triangles, 16 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs along Monroe St
 * and v along LaSalle St, turned TURN from true east and south.
 */
export const LASALLE_115_CENTRE = [-87.631916, 41.880313];
export const LASALLE_115_BBOX = [-87.632190, 41.880110, -87.631642, 41.880517];   // west, south, east, north: a meter to spare

const M_LAT = 111070, M_LON = 111320 * Math.cos(LASALLE_115_CENTRE[1] * Math.PI / 180);
const TURN = 0.0203;                                               // the street grid's turn, radians
/* OpenStreetMap's outline, metres round the center. */
const OUTLINE = [[-21.58,-20.58],[-15.52,-20.7],[7.3,-21.16],[17.26,-21.36],[21.1,-21.44],[21.52,20.36],[13.92,20.54],[-20.73,21.36],[-20.86,14.26]];
/* The four walls in the turned frame. The east one is straight, so it takes the outline's narrower south end. */
const W = -21.16, E = 21.12, N = -21, S = 20.88;
/* Heights: first floor band's center, floor height, number of bands, roof, wall top, penthouse, pit floor, party wall. */
const BAND1 = 5.5, FLOOR = 3.93, BANDS = 37, ROOF = 152.2, TOP = 152.7, PENT = 157.3, PIT = 145.6, PARTY = 83.45;
/* Half a band's height; column widths at the corners and between the bays; the windows' spacing. */
const HALF = 0.66, CORNER = 1.05, COL = 1.38, PANE = 1.55;
/* Depths behind the outline: column body, band ledge, band panel, mullions, glass, ground-floor glass. */
const BODY = -0.22, LEDGE = -0.28, PANEL = -0.38, MULL = -0.52, GLASS = -0.7, SHOP = -1.6;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function laSalle115BuildingFootprints(origin = LASALLE_115_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_115_CENTRE;
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildLaSalle115({ THREE, origin = LASALLE_115_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const gray = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Column covers: brushed stainless steel in story-high sheets, each a slightly different tone, with a dark joint at each floor. */
  const cover = canvas(128, 1024, (g, w, h) => {
    for (let f = 0; f < 4; f++) {
      g.fillStyle = gray([172, 175, 178], (hash(f * 7 + 2) - 0.5) * 16); g.fillRect(0, f * 256, w, 256);
      for (let i = 0; i < 40; i++) { g.fillStyle = hash(i + f * 41) > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(60,62,66,0.05)"; g.fillRect(hash(i * 3 + f) * w, f * 256, 2 + hash(i) * 5, 256); }
      g.fillStyle = "rgba(52,54,58,0.75)"; g.fillRect(0, f * 256, w, 4);
    }
  });
  /* Band panels: duller steel, with the water streaks under the ledge that the 2020 photo shows. */
  const band = canvas(1024, 128, (g, w, h) => {
    g.fillStyle = "#9a9b9a"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 150; i++) { g.fillStyle = hash(i) > 0.4 ? "rgba(70,68,64,0.13)" : "rgba(214,214,210,0.13)"; g.fillRect(hash(i + 9) * w, 0, 3 + hash(i + 3) * 14, h * (0.2 + hash(i + 60) * 0.55)); }
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "rgba(40,40,42,0.35)"); s.addColorStop(0.25, "rgba(40,40,42,0)"); g.fillStyle = s; g.fillRect(0, 0, w, h);
  });
  /*
   * Window rows: eight variants of one bay's row of nine panes, gray-bronze glass under a dark head. Some panes have a pale shade part way
   * down.
   */
  const rows = canvas(1024, 1024, (g, w) => {
    for (let r = 0; r < 8; r++) {
      const y = r * 128, s = g.createLinearGradient(0, y, w, y + 128), k = hash(r * 11 + 4) * 14;
      s.addColorStop(0, gray([62, 68, 76], k)); s.addColorStop(0.45, gray([84, 94, 107], k)); s.addColorStop(1, gray([56, 60, 66], k)); g.fillStyle = s; g.fillRect(0, y, w, 128);
      for (let c = 0; c < 9; c++) {
        const x = c ? (0.87 + (c - 1) * PANE) / 12.6 * w : 0, p = c && c < 8 ? PANE / 12.6 * w : 0.87 / 12.6 * w, q = hash(c * 5 + r * 23);
        g.fillStyle = q > 0.5 ? "rgba(22,24,28,0.16)" : "rgba(176,190,206,0.07)"; g.fillRect(x, y, p, 128);
        if (q > 0.84) { g.fillStyle = "rgba(168,166,158,0.55)"; g.fillRect(x, y, p, 128 * (0.3 + hash(c + r * 3) * 0.5)); }
      }
      g.fillStyle = "rgba(14,15,17,0.8)"; g.fillRect(0, y, w, 22); g.fillStyle = "rgba(20,21,24,0.35)"; g.fillRect(0, y + 22, w, 12);
    }
  });
  /* Dark louvers, for the mechanical floors: thin level blades. */
  const blades = canvas(64, 256, (g, w, h) => { g.fillStyle = "#1f2225"; g.fillRect(0, 0, w, h); g.fillStyle = "#31363a"; for (let i = 0; i < 16; i++) g.fillRect(0, i * 16, w, 5); });
  /* The tall band round the top: dark blue-gray upright ribs. */
  const ribs = canvas(256, 64, (g, w, h) => { g.fillStyle = "#3d4752"; g.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { g.fillStyle = "#2d353e"; g.fillRect(i * 16, 0, 6, h); g.fillStyle = "#4b5763"; g.fillRect(i * 16 + 8, 0, 3, h); } });
  /* One bay of the ground floor: a transom 2.6 m up, three wide lights above, smaller ones below, a door at each end. */
  const lobby = canvas(1024, 512, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w * 0.6, h), at = (m) => h - m / 4.84 * h; s.addColorStop(0, "#5c6664"); s.addColorStop(0.5, "#3f4646"); s.addColorStop(1, "#2a2d2e"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(196,178,140,0.16)"; g.fillRect(0, 0, w, at(3.6)); g.fillStyle = "#15171a"; g.fillRect(0, 0, w, 18);
    g.fillStyle = "#23262a"; g.fillRect(0, at(2.66), w, 9); for (let i = 0; i <= 3; i++) g.fillRect(i * w / 3 - 5, 0, 10, h); for (let i = 1; i < 9; i++) g.fillRect(i * w / 9 - 3, at(2.66), 6, h);
    g.strokeStyle = "#a9acae"; g.lineWidth = 9; for (const i of [1, 7]) { g.strokeRect(i * w / 9 + 7, at(2.4), w / 9 - 14, h); }
    g.fillStyle = "#8d9092"; g.fillRect(0, h - 9, w, 9);
  });
  /* White roof membrane with seams and water marks. */
  const membrane = canvas(512, 512, (g, w) => {
    g.fillStyle = "#e4e4e0"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 70; i++) { const r = 8 + hash(i + 7) * 30; g.fillStyle = hash(i) > 0.45 ? "rgba(120,112,98,0.07)" : "rgba(255,255,252,0.2)"; g.beginPath(); g.ellipse(50 + hash(i + 70) * (w - 100), 50 + hash(i + 170) * (w - 100), r * 1.4, r, 0, 0, 7); g.fill(); }
    g.fillStyle = "rgba(130,126,116,0.32)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 128, w, 2);
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    cover: mat(cover, 0xffffff, 0.55, 0.15), band: mat(band, 0xffffff, 0.6, 0.15), trim: mat(null, 0xb4b6b7, 0.55, 0.15), mullion: mat(null, 0xa3a7ab, 0.6, 0.15),
    rows: mat(rows, 0xffffff, 0.5, 0.05), blades: mat(blades, 0xffffff, 0.8, 0.05), ribs: mat(ribs, 0xffffff, 0.6, 0.1), lobby: mat(lobby, 0xffffff, 0.5, 0.05),
    blank: mat(null, 0x85868a, 0.85), dark: mat(null, 0x34373a, 0.85), roof: mat(membrane, 0xffffff, 0.95), track: mat(null, 0xcfcfc9, 0.9), rail: mat(null, 0x77736b, 0.8, 0.1),
    unit: mat(null, 0xaeb3b5, 0.7, 0.1), white: mat(null, 0xe6e6e2, 0.8), tan: mat(null, 0xb9ab90, 0.9),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { cover: [1.4, FLOOR * 4], band: [12.6, 1.12], blades: [1, 1.6], ribs: [4, 1], roof: [16, 16] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat convex face, corners counterclockwise from outside; uv has a pair for each corner. */
  const face = (m, pts, uv) => {
    const n = [0, 0, 0], h = heap[m] ??= { pos: [], nor: [], uv: [] };
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(...n) || 1, k = n.map((v) => v / l);
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { h.pos.push(...pts[j]); h.nor.push(...k); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* A wall's own frame, from its left end a to its right end b as seen from outside. at(s, y, d): s metres from the left, y up, d out. */
  const seg = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
    return { L, at: (s, y, d = 0) => [a[0] + dx * s - dz * d, y, a[1] + dz * s + dx * d] };
  };
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A flat rectangle on a wall, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv) => face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? span(m, s0, s1, y0, y1));
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb", uv) => {
    const p = F.at;
    if (faces.includes("f")) rect(F, m, s0, s1, y0, y1, d1, uv);
    if (faces.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], span(m, d0, d1, y0, y1));
    if (faces.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], span(m, d0, d1, y0, y1));
    if (faces.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)], span(m, s0, s1, d0, d1));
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

  /* ---------- the four fronts ---------- */
  const mid = (n) => BAND1 + (n - 1) * FLOOR, [north, west, south, east] = sides(W, E, N, S), LAST = mid(BANDS), LIP = 152.1;
  /*
   * One front, from y = base up: corner columns, two columns between three bays, a steel band at every floor and windows between the bands.
   * first is the number of the lowest band.
   */
  const front = (F, id, base, first) => {
    const b = (F.L - 2 * CORNER - 2 * COL) / 3, deep = base ? GLASS : SHOP;
    /* Columns: a wide body, and a narrower plate that stands out from it. At the corners two bodies meet in a notch. */
    for (const [s0, s1, p0, p1, sd] of [[-BODY, CORNER, 0.3, 0.87, "r"], [CORNER + b, CORNER + b + COL, CORNER + b + 0.27, CORNER + b + COL - 0.27, "lr"], [CORNER + 2 * b + COL, CORNER + 2 * b + 2 * COL, CORNER + 2 * b + COL + 0.27, CORNER + 2 * b + 2 * COL - 0.27, "lr"], [F.L - CORNER, F.L + BODY, F.L - 0.87, F.L - 0.3, "l"]]) {
      box(F, "cover", s0, s1, base, LIP, deep, BODY, "f" + sd); box(F, "cover", p0, p1, base, LIP, BODY, 0, "flr");
    }
    for (let i = 0; i < 3; i++) {
      const a = CORNER + i * (b + COL), z = a + b, e = (b - 7 * PANE) / 2, posts = Array.from({ length: 8 }, (_, k) => a + e + k * PANE);
      for (let n = first; n <= BANDS; n++) {
        const y = mid(n), low = n === first;
        /* The band: a panel under a thin ledge, with two upright joints in line with the third and sixth mullions. */
        box(F, "band", a, z, y - HALF, y + 0.46, low ? deep : GLASS, PANEL, "fb", [[i / 3, 0], [i / 3 + 1, 0], [i / 3 + 1, 1], [i / 3, 1]]);
        box(F, "trim", a, z, y + 0.46, y + HALF, GLASS, LEDGE, "ftb");
        for (const k of [2, 5]) box(F, "trim", posts[k] - 0.05, posts[k] + 0.05, y - HALF, y + 0.46, PANEL, PANEL + 0.07, "flr");
        if (n === BANDS) continue;
        /* The window row above it. Floors 14 and 15 are louvers. */
        const y0 = y + HALF, y1 = y + FLOOR - HALF, r = Math.floor(hash(n * 17 + i * 5 + id * 71) * 8) / 8;
        if (n === 13 || n === 14) rect(F, "blades", a, z, y0, y1, GLASS); else rect(F, "rows", a, z, y0, y1, GLASS, [[0, r + 0.003], [1, r + 0.003], [1, r + 0.122], [0, r + 0.122]]);
        for (const s of posts) box(F, "mullion", s - 0.035, s + 0.035, y0, y1, GLASS, MULL, "flr");
      }
      /* The tall dark band round the mechanical story at the top, with the same mullions. */
      rect(F, "ribs", a, z, LAST + HALF, LIP, PANEL - 0.06); for (const s of posts) box(F, "mullion", s - 0.04, s + 0.04, LAST + HALF, LIP, PANEL - 0.06, PANEL + 0.08, "flr");
    }
    return Array.from({ length: 3 }, (_, i) => [CORNER + i * (b + COL), CORNER + i * (b + COL) + b]);
  };
  const nb = front(north, 0, 0, 1), wb = front(west, 1, 0, 1), sb = front(south, 2, 0, 1), top = BAND1 - HALF;
  /* The east side starts above the neighbor's roof; below that it's a blank party wall. */
  front(east, 3, PARTY, 21); rect(east, "blank", 0, east.L, 0, PARTY, -0.05); box(east, "trim", 0.05, east.L - 0.05, PARTY, PARTY + 0.2, GLASS, -0.04, "ft");
  /* Ground floor: glass set back under the first band on Monroe and LaSalle, metal panels and louvered doors on the alley. */
  for (const [F, bays] of [[north, nb], [west, wb]]) for (const [a, z] of bays) rect(F, "lobby", a, z, 0, top, SHOP, [[0, 0], [1, 0], [1, 1], [0, 1]]);
  sb.forEach(([a, z], i) => {
    rect(south, "blank", a, z, 0, top, SHOP); const c = (a + z) / 2;
    for (const s of i === 1 ? [c] : [c - 3, c + 3]) { box(south, "trim", s - 2.1, s + 2.1, 0, 4, SHOP, SHOP + 0.08, "flrt"); rect(south, "blades", s - 1.95, s + 1.95, 0.05, 3.85, SHOP + 0.14); }
  });
  /* Main entrances in the middle bays: two revolving doors under a thin steel canopy. */
  for (const [F, s] of [[north, nb[1][0] + 2.75], [west, (wb[1][0] + wb[1][1]) / 2]]) {
    box(F, "trim", s - 2.7, s + 2.7, 2.95, 3.2, SHOP, 0.9); box(F, "white", s - 2.5, s + 2.5, 2.9, 2.95, SHOP, 0.7, "b");
    for (const o of [-1.3, 1.3]) { const p = F.at(s + o, 0, SHOP + 0.35); drum("mullion", p[0], p[2], 1.08, 2.5, 2.9, 16); drum("dark", p[0], p[2], 1, 0, 2.5, 16); for (let k = 0; k < 8; k++) { const t = k / 8 * 2 * Math.PI; drum("mullion", p[0] + 1.03 * Math.cos(t), p[2] + 1.03 * Math.sin(t), 0.05, 0, 2.5, 4); } }
  }

  /* ---------- roof ---------- */
  /* The steel coping, flush with the column plates outside, and its inner face. */
  const outer = sides(W, E, N, S), rim = 0.75;
  for (const F of outer) { rect(F, "trim", 0, F.L, LIP, TOP); face("trim", [F.at(0, TOP), F.at(F.L, TOP), F.at(F.L - rim, TOP, -rim), F.at(rim, TOP, -rim)]); face("trim", [F.at(F.L - rim, ROOF, -rim), F.at(rim, ROOF, -rim), F.at(rim, TOP, -rim), F.at(F.L - rim, TOP, -rim)]); face("dark", [F.at(0.8, LIP, -0.8), F.at(F.L - 0.8, LIP, -0.8), F.at(F.L, LIP), F.at(0, LIP)]); }
  /* The white roof, round the equipment pit. */
  const pit = [7.6, 17.7, -6.6, 18.4], r0 = W + rim, r1 = E - rim, q0 = N + rim, q1 = S - rim;
  flat("roof", r0, r1, q0, pit[2], ROOF); flat("roof", r0, r1, pit[3], q1, ROOF); flat("roof", r0, pit[0], pit[2], pit[3], ROOF); flat("roof", pit[1], r1, pit[2], pit[3], ROOF);
  /* The pit: dark floor, gray walls facing inward, and a low curb. */
  flat("dark", ...pit, PIT); for (const F of sides(...pit)) face("blank", [F.at(F.L, PIT), F.at(0, PIT), F.at(0, ROOF), F.at(F.L, ROOF)]);
  for (const [a, b, c, d] of [[pit[0] - 0.2, pit[1] + 0.2, pit[2] - 0.2, pit[2]], [pit[0] - 0.2, pit[1] + 0.2, pit[3], pit[3] + 0.2], [pit[0] - 0.2, pit[0], pit[2], pit[3]], [pit[1], pit[1] + 0.2, pit[2], pit[3]]]) block("unit", a, b, c, d, ROOF, ROOF + 0.35);
  /* Four large cooling fans on one long unit, and two small ones to the north. */
  const fan = (u, v, r, y, n) => { drum("white", u, v, r, y, y + 0.75, 20, "dark"); for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, w = 0.2, p = (a, k) => [u + k * r * Math.cos(t + a), y + 0.81, v - k * r * Math.sin(t + a)]; face("white", [p(-0.1, 0.2), p(-w, 0.9), p(w, 0.9), p(0.1, 0.2)]); } drum("unit", u, v, r * 0.22, y + 0.75, y + 0.9, 8); };
  block("unit", 11.3, 17.1, -2.9, 16.9, PIT, 150.7); for (const v of [-0.4, 4.6, 9.5, 14.3]) fan(14.4, v, 2, 150.7, 10); for (const v of [2.05, 6.95, 11.85]) block("dark", 11.3, 17.1, v - 0.08, v + 0.08, 150.72, 150.9);
  block("unit", 8.6, 12.4, -6, -4, PIT, 150); fan(10.5, -5, 0.85, 150, 6); block("unit", 14.6, 17.2, -6, -4, PIT, 149.8); fan(16, -5, 0.8, 149.8, 6);
  /* Pipes and a grated walk between the penthouse and the fans. */
  for (const v of [-1.4, 3.6, 8.5, 13.4]) { block("unit", 7.7, 11.2, v - 0.22, v + 0.22, 149.9, 150.35); block("unit", 7.7, 11.2, v + 0.75, v + 1, 149.9, 150.2); } block("rail", 9.7, 10.5, -3.4, 17.4, 150.45, 150.55); for (const v of [1, 6, 11, 16]) block("rail", 8.2, 8.4, v, v + 0.2, PIT, 150.4);
  /* The penthouse: dark ribbed walls, white roof, a pale edge, hatches. */
  block("ribs", -8.1, 7.4, 0.8, 11.6, ROOF, PENT - 0.35); for (const F of sides(-8.25, 7.55, 0.65, 11.75)) { rect(F, "white", 0, F.L, PENT - 0.35, PENT); face("white", [F.at(0, PENT - 0.35), F.at(0.15, PENT - 0.35, -0.15), F.at(F.L - 0.15, PENT - 0.35, -0.15), F.at(F.L, PENT - 0.35)]); } flat("roof", -8.25, 7.55, 0.65, 11.75, PENT);
  block("unit", -2.3, -1.4, 5.8, 6.8, PENT, PENT + 0.35); block("unit", -6.8, -6.1, 1.5, 2.6, PENT, PENT + 0.3); drum("dark", -5.4, 6.8, 0.25, PENT, PENT + 0.6, 8); drum("dark", 5.6, 2, 0.2, PENT, PENT + 0.5, 8);
  /* The window washers' track: a pale strip between two rails, all round the roof, with a spur to the penthouse. */
  const loop = (i, r) => { const [a, b, c, d] = [W + i, E - i, N + i, S - i], o = []; for (const [u, v, t] of [[b - r, c + r, 0], [a + r, c + r, 1], [a + r, d - r, 2], [b - r, d - r, 3]]) for (let k = 0; k <= 5; k++) { const g = (t + k / 5) * Math.PI / 2; o.push([u + r * Math.cos(g), v - r * Math.sin(g)]); } return o; };
  const strip = (m, i0, i1, y) => { const p = loop(i0, 3 - (i0 - 1.1)), q = loop(i1, 3 - (i1 - 1.1)); p.forEach((s, k) => { const j = (k + 1) % p.length; face(m, [[s[0], y, s[1]], [p[j][0], y, p[j][1]], [q[j][0], y, q[j][1]], [q[k][0], y, q[k][1]]]); for (const [A, B] of [[s, p[j]], [q[j], q[k]]]) { const F = seg(A, B); rect(F, m, 0, F.L, ROOF, y); } }); };
  strip("track", 1.32, 2.33, ROOF + 0.12); strip("rail", 1.1, 1.32, ROOF + 0.3); strip("rail", 2.33, 2.55, ROOF + 0.3);
  block("track", -18.5, -8.15, 2.5, 3.7, ROOF, ROOF + 0.12); for (const v of [2.28, 3.7]) block("rail", -18.5, -8.15, v, v + 0.22, ROOF, ROOF + 0.3);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const u = -16 + i * 4; block("rail", u, u + 0.12, s < 0 ? N + 1.33 : S - 2.32, s < 0 ? N + 2.32 : S - 1.33, ROOF + 0.13, ROOF + 0.2); block("rail", s < 0 ? W + 1.33 : E - 2.32, s < 0 ? W + 2.32 : E - 1.33, u, u + 0.12, ROOF + 0.13, ROOF + 0.2); }
  /* The parked washing rig, the air unit and its duct, a small framed fan, and three hatches by the penthouse. */
  block("unit", -20, -18.2, 0.4, 2.2, ROOF + 0.35, ROOF + 1.7); block("rail", -19.4, -18.8, 1, 1.6, ROOF + 1.7, ROOF + 2.6);
  block("white", 6.1, 12.3, -11.8, -8.4, ROOF + 0.5, 155.2); block("dark", 6.4, 12, -11.5, -8.7, ROOF, ROOF + 0.48); fan(8.8, -10.1, 1.35, 155.2, 8); block("unit", 12.5, 15.3, -13.2, -11.2, ROOF, 153.9); block("unit", 10.6, 12.45, -12.7, -11.85, ROOF + 0.6, 153.6);
  block("unit", 2.3, 4.2, -6.7, -5, ROOF, 153.5); fan(3.2, -5.85, 0.6, 153.5, 6); for (const v of [-6.9, -4.8]) block("rail", 2.2, 6.9, v, v + 0.12, ROOF + 0.9, ROOF + 1.02); for (const u of [2.2, 4.5, 6.8]) for (const v of [-6.9, -4.8]) block("rail", u, u + 0.12, v, v + 0.12, ROOF, ROOF + 0.88);
  block("tan", -6.5, -3.2, 12.1, 14.2, ROOF, 153.9); block("dark", -1, 2.7, 12.1, 14.4, ROOF, 153.4); for (const u of [0, 1.7]) drum("unit", u, 13.2, 0.55, 153.4, 154.6, 12); block("unit", 3.7, 6.2, 15, 16.7, ROOF, 153.2);
  /* Small vents and drains. */
  for (const [u, v] of [[-14, -14], [-12.4, -6], [-3.5, -9.5], [0.5, -14.5], [-15.5, 9.5], [-11.8, 15.6], [-7.5, 17], [3.4, 17.6]]) drum("dark", u, v, 0.16, ROOF, ROOF + 0.55, 6);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "115 S LaSalle St, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_115_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
