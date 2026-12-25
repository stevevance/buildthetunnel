/*
 * 33 North LaSalle, 33 N LaSalle St, Chicago, at the southeast corner of LaSalle and Washington, as it stands today. Exterior only.
 * An Art Deco bank and office tower by Graham, Anderson, Probst & White, built 1928 to 1930 as the Foreman State National Bank Building, later the American
 * National Bank Building. 38 floors, 146 m (479 ft).
 *
 * LaSalle (west) and Washington (north) are street fronts. The south wall faces an alley about 4 m wide and the east wall a narrow gap; no party walls.
 *
 * Measured: outline and center (OpenStreetMap way 145625873); roofs, setbacks and the light court (2022 LiDAR); roof layout (2025 aerial).
 * Scaled from a 2021 photo of the base and a 2020 photo of the LaSalle front, cameras fitted to the outline: base openings, window columns, rows; about 0.3 m
 * near the corner, up to about 1 m at the far end of LaSalle.
 * Assumed: the south and east walls and the court, the tower's north, south and east window columns, Washington's upper floors above what the photos show,
 * doors on Washington, depths, the sides of the rooftop equipment, aging. The carved panels are plain geometric patterns.
 * Left out: signs, lettering, lamps, the antenna over the entrance.
 * Replaces OpenStreetMap way 145625873. Sources and licenses: 33-n-lasalle.md. 24,151 triangles, 26 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, plan points are [b, a]: b runs east along
 * Washington and a south along LaSalle, both from the northwest corner.
 */
export const NORTH_LASALLE_33_CENTRE = [-87.6320254, 41.8828547];
export const NORTH_LASALLE_33_BBOX = [-87.632243, 41.882599, -87.631808, 41.883110];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6318192, 41.8831067], [-87.6322404, 41.8831023], [-87.6322304, 41.8826017], [-87.6318116, 41.8826079], [-87.6318131, 41.8827042], [-87.6318188, 41.8830744]];
/* The lot's size, and how far the street grid turns here, in radians. */
const WIDE = 34.8, LONG = 55.5, TURN = 0.0137;
/* The base: string over the shops, sill and head of the tall windows, underside of its top band and its top; the lower bay on Washington. */
const STRING = 5.25, SILL = 5.6, HEAD = 16.52, BAND = 21.42, BASE = 22.35, LOW = 18.54;
/* The shaft's window rows: the first sill, the step from floor to floor and the height of a window. */
const FIRST = 22.77, FLOOR = 3.6, TALL = 1.9;
/* The east strip's parapet and deck; the wings' deck and parapet; where the tower's corners are cut; its eave, and its roof's edge and deck. */
const STRIP = 25.3, STRIPDECK = 24.4, DECK = 81, WING = 83.3, CUT = 122.75, EAVE = 141, TOP = 145.9, TOPDECK = 145.3;
const sill = (r) => FIRST + FLOOR * r, head = (r) => sill(r) + TALL;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function northLaSalle33BuildingFootprints(origin = NORTH_LASALLE_33_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildNorthLaSalle33({ THREE, origin = NORTH_LASALLE_33_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Stone blocks in rows, each row shifted half a block, with thin joints, soft stains and faint streaks. */
  const blocks = (base, spread, nx, ny, joint) => canvas(1024, 768, (g, w, h) => {
    const bw = w / nx, bh = h / ny;
    for (let j = 0; j < ny; j++) for (let i = -1; i <= nx; i++) { const t = (hash((((i + nx) % nx) + 1) * 7 + j * 13) - 0.5) * spread, x = (i + (j % 2) / 2) * bw; g.fillStyle = tone(base, t); g.fillRect(x, j * bh, bw + 1, bh + 1); g.fillStyle = joint; g.fillRect(x, j * bh, 2, bh); }
    g.fillStyle = joint; for (let j = 0; j < ny; j++) g.fillRect(0, j * bh, w, 2);
    for (let i = 0; i < 46; i++) { const x = hash(i + 60) * w, y = hash(i + 90) * h * 0.5, l = 120 + hash(i + 30) * 260, s = g.createLinearGradient(0, y, 0, y + l); s.addColorStop(0, i % 3 ? "rgba(70,60,52,0.10)" : "rgba(226,214,196,0.12)"); s.addColorStop(1, "rgba(120,110,98,0)"); g.fillStyle = s; g.fillRect(x, y, 8 + hash(i) * 36, l); }
    for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? "rgba(60,54,48,0.10)" : "rgba(236,230,218,0.10)"; g.fillRect(hash(i) * w, hash(i + 0.4) * h, 2, 2); }
  });
  const lime = blocks([186, 172, 154], 13, 5, 4, "rgba(112,100,86,0.5)"), granite = blocks([160, 157, 151], 12, 5, 4, "rgba(92,90,87,0.6)");
  /* Eight office windows side by side: pale frames, a meeting rail, blue-gray glass, some with blinds and a few with ceiling lights. */
  const panes = canvas(1024, 192, (g, w, h) => {
    for (let i = 0; i < 8; i++) {
      const x = i * 128, k = hash(i + 5) * 16, s = g.createLinearGradient(x, 0, x + 50, h); s.addColorStop(0, tone([104, 118, 134], k)); s.addColorStop(0.5, tone([68, 80, 96], k)); s.addColorStop(1, tone([48, 55, 64], k)); g.fillStyle = s; g.fillRect(x, 0, 128, h);
      if (i % 3 === 1) { g.fillStyle = "rgba(196,190,176,0.5)"; g.fillRect(x, 0, 128, 40 + hash(i + 8) * 70); }
      if (i === 6) { g.fillStyle = "rgba(244,214,150,0.75)"; g.fillRect(x + 34, 46, 52, 8); }
      g.fillStyle = "#4c463f"; g.fillRect(x, 92, 128, 7); g.fillStyle = "#a89c8a"; g.fillRect(x, 0, 9, h); g.fillRect(x + 119, 0, 9, h); g.fillRect(x, 0, 128, 7); g.fillRect(x, h - 9, 128, 9);
    }
  });
  /* A relief panel of nested frames round a small rosette, twice side by side with different centers. */
  const relief = (light, mid, dark) => canvas(512, 256, (g) => {
    for (let i = 0; i < 2; i++) {
      const x = i * 256; g.fillStyle = mid; g.fillRect(x, 0, 256, 256);
      [[10, 5], [34, 4], [58, 4]].forEach(([d, t]) => { g.lineWidth = t; g.strokeStyle = dark; g.strokeRect(x + d + 3, d + 3, 256 - 2 * d, 256 - 2 * d); g.strokeStyle = light; g.strokeRect(x + d, d, 256 - 2 * d, 256 - 2 * d); });
      if (i) for (const r of [44, 28, 12]) { g.lineWidth = 6; g.strokeStyle = r === 28 ? light : dark; g.beginPath(); g.arc(x + 128, 128, r, 0, 7); g.stroke(); }
      else for (let q = 0; q < 5; q++) { g.fillStyle = q % 2 ? light : dark; g.fillRect(x + 82 + q * 19, 84, 11, 88); }
    }
  });
  const dark = relief("#8c7a69", "#64564a", "#3e352d"), pale = relief("#d6c9b3", "#a89780", "#685a49");
  /* A tall window's dark metal grid with small panes, four across and two rows to a tile. */
  const grid = canvas(512, 256, (g, w, h) => {
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { g.fillStyle = tone([74, 80, 88], (hash(i * 5 + j * 11) - 0.4) * 46); g.fillRect(i * 64, j * 64, 64, 64); }
    g.fillStyle = "#34312c"; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, i % 4 ? 6 : 14, h); for (let j = 0; j < 4; j++) g.fillRect(0, j * 64, w, 6);
  });
  /* Weathered green metal: a wide framed field between two narrow ones. */
  const green = canvas(512, 256, (g, w, h) => {
    g.fillStyle = "#5f8f82"; g.fillRect(0, 0, w, h);
    for (const [x, q] of [[14, 96], [128, 256], [402, 96]]) [[0, "#36574e"], [10, "#83b3a4"], [22, "#4b7a6e"], [40, "#79a999"]].forEach(([d, c]) => { if (q - 2 * d < 12) return; g.lineWidth = 5; g.strokeStyle = c; g.strokeRect(x + d, 18 + d, q - 2 * d, 220 - 2 * d); });
    for (let i = 0; i < 150; i++) { g.fillStyle = i % 3 ? "rgba(40,62,54,0.16)" : "rgba(160,204,190,0.16)"; g.fillRect(hash(i) * w, hash(i + 0.5) * h, 5 + hash(i + 2) * 12, 5 + hash(i + 3) * 26); }
  });
  /* Four shop windows in brass frames: pale transoms over warm rooms. */
  const shops = canvas(1024, 256, (g) => { for (let i = 0; i < 4; i++) { const x = i * 256, s = g.createLinearGradient(x, 0, x, 256); s.addColorStop(0, tone([122, 112, 92], (hash(i) - 0.5) * 30)); s.addColorStop(1, "#4b4842"); g.fillStyle = s; g.fillRect(x, 0, 256, 256); g.fillStyle = "#a9b8b4"; g.fillRect(x, 0, 256, 62); g.fillStyle = "rgba(255,226,160,0.6)"; g.fillRect(x + 60 + hash(i + 6) * 90, 84, 44, 7); g.fillStyle = "#8d6f3c"; for (const q of [0, 78, 166, 244]) g.fillRect(x + q, 0, 12, 256); g.fillRect(x, 58, 256, 8); g.fillRect(x, 0, 256, 9); g.fillRect(x, 244, 256, 12); } });
  /* Brass double doors with dark glass. */
  const doors = canvas(256, 256, (g) => { g.fillStyle = "#8d7040"; g.fillRect(0, 0, 256, 256); for (const x of [16, 136]) { g.fillStyle = "#2b2a28"; g.fillRect(x, 78, 104, 160); g.fillStyle = "#6f5630"; g.fillRect(x + 48, 78, 8, 160); g.fillStyle = "#b0935a"; g.fillRect(x, 20, 104, 40); g.fillStyle = "#7a6136"; g.fillRect(x + 8, 28, 88, 24); } });
  /* The carved panel's field: an all-over pattern of small curls. */
  const carved = canvas(512, 512, (g) => { g.fillStyle = "#857c70"; g.fillRect(0, 0, 512, 512); g.lineCap = "round"; for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const x = i * 32 + 16, y = j * 32 + 16, a = Math.floor(hash(i * 17 + j * 5) * 4) * Math.PI / 2; g.lineWidth = 8; g.strokeStyle = "#5f574d"; g.beginPath(); g.arc(x + 2, y + 2, 10, a, a + 4.4); g.stroke(); g.lineWidth = 6; g.strokeStyle = "#c2b8a8"; g.beginPath(); g.arc(x, y, 10, a, a + 4.4); g.stroke(); } });
  /* The tower's sloped roof: level ribs, weathered tan. */
  const ribs = canvas(256, 512, (g, w) => { for (let i = 0; i < 8; i++) { const s = g.createLinearGradient(0, i * 64, 0, i * 64 + 64); s.addColorStop(0, "#cdc0a9"); s.addColorStop(0.75, "#b3a58e"); s.addColorStop(0.84, "#7d705e"); s.addColorStop(1, "#8d806c"); g.fillStyle = s; g.fillRect(0, i * 64, w, 64); } for (let i = 0; i < 40; i++) { g.fillStyle = i % 2 ? "rgba(90,80,66,0.12)" : "rgba(222,212,192,0.14)"; g.fillRect(hash(i) * 240, hash(i + 7) * 400, 5 + hash(i + 3) * 16, 110); } });
  /* White seamed metal roofing. */
  const seams = canvas(512, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = tone([214, 216, 214], (hash(i + 3) - 0.5) * 12); g.fillRect(i * 64, 0, 64, 256); g.fillStyle = "rgba(120,122,122,0.5)"; g.fillRect(i * 64, 0, 4, 256); } for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(140,138,130,0.12)"; g.fillRect(hash(i) * 480, hash(i + 4) * 200, 30, 60); } });
  /* A membrane roof with soft gray stains: white on top of the tower, gray on the wings. */
  const membrane = (c, k) => canvas(512, 512, (g) => { g.fillStyle = tone(c, 0); g.fillRect(0, 0, 512, 512); for (let i = 0; i < 80; i++) { const x = 30 + hash(i) * 452, y = 30 + hash(i + 0.5) * 452, r = 10 + hash(i + 9) * 20, s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, "rgba(116,116,110," + k + ")"); s.addColorStop(1, "rgba(116,116,110,0)"); g.fillStyle = s; g.fillRect(x - r, y - r, 2 * r, 2 * r); } g.fillStyle = "rgba(110,110,106,0.25)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 128, 512, 2); });
  /* White metal panels, two wide to a tile. */
  const sheets = canvas(256, 256, (g) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = tone([206, 207, 202], (hash(i * 3 + j) - 0.5) * 9); g.fillRect(i * 128, j * 128, 128, 128); } g.fillStyle = "rgba(104,106,104,0.6)"; for (const q of [0, 128]) { g.fillRect(q, 0, 3, 256); g.fillRect(0, q, 256, 3); } });
  /* A dark fan opening under twelve pale blades and a hub. */
  const fan = canvas(256, 256, (g) => { g.fillStyle = "#cfd1ce"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#35362f"; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = "#bdb9a4"; g.lineWidth = 11; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 6 + 0.2; g.beginPath(); g.moveTo(128 - 114 * Math.cos(a), 128 - 114 * Math.sin(a)); g.lineTo(128 + 114 * Math.cos(a), 128 + 114 * Math.sin(a)); g.stroke(); } g.fillStyle = "#dcd9c9"; g.beginPath(); g.arc(128, 128, 24, 0, 7); g.fill(); });
  /* Thin dark slats, eight to a tile. */
  const slats = canvas(64, 256, (g, w) => { for (let i = 0; i < 8; i++) { g.fillStyle = "#8e918f"; g.fillRect(0, i * 32, w, 17); g.fillStyle = "#474a49"; g.fillRect(0, i * 32 + 17, w, 15); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    lime: mat(lime, 0xffffff, 0.92), granite: mat(granite, 0xffffff, 0.85), trim: mat(null, 0xb3a691, 0.92), gtrim: mat(null, 0xa09d97, 0.85), pane: mat(panes, 0xffffff, 0.5, 0.1), dark: mat(dark, 0xffffff, 0.85), pale: mat(pale, 0xffffff, 0.92),
    grid: mat(grid, 0xffffff, 0.55, 0.1), green: mat(green, 0xffffff, 0.8), shop: mat(shops, 0xffffff, 0.5, 0.1), door: mat(doors, 0xffffff, 0.55, 0.15), glass: mat(null, 0xa9bac0, 0.5, 0.1), carved: mat(carved, 0xffffff, 0.9), bronze: mat(null, 0x3a352e, 0.6, 0.15), brass: mat(null, 0x92753f, 0.55, 0.2),
    ribs: mat(ribs, 0xffffff, 0.85), seam: mat(seams, 0xffffff, 0.75, 0.1), white: mat(membrane([228, 229, 225], 0.3), 0xffffff, 0.95), gray: mat(membrane([150, 151, 147], 0.3), 0xffffff, 0.95), tan: mat(membrane([140, 130, 112], 0.25), 0xffffff, 0.95), sheet: mat(sheets, 0xffffff, 0.75, 0.05),
    fan: mat(fan, 0xffffff, 0.8), unit: mat(null, 0xc6c9c7, 0.8, 0.1), louver: mat(slats, 0xffffff, 0.85), steel: mat(null, 0x777b7b, 0.7, 0.15), black: mat(null, 0x262726, 0.8),
  };

  /* ---------- drawing helpers ---------- */
  /* Everything is collected per material as triangles, then made into one mesh each. Plan points are moved from the northwest corner to the center here. */
  const heap = {};
  /* A flat, convex face, its corners counterclockwise seen from outside; uv is optional, one per corner. */
  const face = (m, P, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] }, [a, b] = P, c = P[P.length - 1], p = b.map((v, i) => v - a[i]), q = c.map((v, i) => v - a[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { h.pos.push(P[j][0] - WIDE / 2, P[j][1], P[j][2] - LONG / 2); h.nor.push(...n); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* A wall line from a to b in plan, left to right seen from outside. at(s, y, d) is the point s metres along, y up and d out from the wall. */
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { L, at: (s, y, d = 0) => [a[0] + t[0] * s - t[1] * d, y, a[1] + t[1] * s + t[0] * d] }; };
  /* The size of one picture in metres, for materials that repeat. */
  const TILE = { lime: [6, 3.6], granite: [7, 4.4], grid: [2.9, 1.45], sheet: [2.8, 5], louver: [1.4, 1.3], carved: [2.4, 2.4], seam: [4.8, 4.8], ribs: [4, 5.2], white: [12, 12], gray: [14, 14], tan: [9, 9] };
  /* An upright rectangle on a wall line, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv = null) => { if (s1 - s0 < 0.002 || y1 - y0 < 0.002) return; const [w, h] = TILE[m] ?? [s1 - s0, y1 - y0], [x, y] = TILE[m] ? [0, 0] : [s0, y0]; face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? [[(s0 - x) / w, (y0 - y) / h], [(s1 - x) / w, (y0 - y) / h], [(s1 - x) / w, (y1 - y) / h], [(s0 - x) / w, (y1 - y) / h]]); };
  /* A box on a wall line, from d0 to d1 out. sides picks f(ront), l(eft), r(ight), t(op), b(ottom), k (back). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, sides = "flrtb", uv = null) => {
    const p = F.at; if (sides.includes("f")) rect(F, m, s0, s1, y0, y1, d1, uv);
    if (sides.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)]); if (sides.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)]);
    if (sides.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)]); if (sides.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)]);
    if (sides.includes("k")) face(m, [p(s1, y0, d0), p(s0, y0, d0), p(s0, y1, d0), p(s1, y1, d0)]);
  };
  /* A level shape facing up through plan points given counterclockwise on a map with north up, the way the walls run. */
  const level = (m, pts, y) => { const [w, h] = TILE[m] ?? [4, 4]; face(m, pts.map(([b, a]) => [b, y, a]), pts.map(([b, a]) => [b / w, -a / h])); };
  const flat = (m, b0, b1, a0, a1, y) => level(m, [[b0, a1], [b1, a1], [b1, a0], [b0, a0]], y);
  /* The four walls of a rectangle in plan: north, west, south, east. */
  const four = (b0, b1, a0, a1) => [seg([b1, a0], [b0, a0]), seg([b0, a0], [b0, a1]), seg([b0, a1], [b1, a1]), seg([b1, a1], [b1, a0])];
  /* A plain block: four walls and a top. */
  const block = (m, b0, b1, a0, a1, y0, y1, top = m) => { for (const F of four(b0, b1, a0, a1)) rect(F, m, 0, F.L, y0, y1); flat(top, b0, b1, a0, a1, y1); };
  /* A parapet on a wall line: its coping, and its inner face down to the deck. */
  const parapet = (F, y, deck, m = "trim", th = 0.45) => { const p = F.at; face(m, [p(0, y, 0), p(F.L, y, 0), p(F.L, y, -th), p(0, y, -th)]); face(m, [p(F.L, deck, -th), p(0, deck, -th), p(0, y, -th), p(F.L, y, -th)]); };
  /* A round fan on top of a unit, with its rim. */
  const spin = (b, a, r, y) => { const n = 28, P = Array.from({ length: n }, (_, i) => [Math.cos(i / n * 2 * Math.PI), Math.sin(i / n * 2 * Math.PI)]); P.forEach(([c, s], i) => { const [d, e] = P[(i + 1) % n]; face("unit", [[b + c * r, y, a - s * r], [b + d * r, y, a - e * r], [b + d * r, y + 0.6, a - e * r], [b + c * r, y + 0.6, a - s * r]]); }); face("fan", P.map(([c, s]) => [b + c * r, y + 0.6, a - s * r]), P.map(([c, s]) => [0.5 + c * 0.47, 0.5 + s * 0.47])); };

  /* ---------- walls with openings ---------- */
  let pick = 0;
  /* One picture out of the n in a strip. */
  const one = (n = 8) => { const q = Math.floor(hash(++pick) * n) / n; return [[q, 0], [q + 1 / n, 0], [q + 1 / n, 1], [q, 1]]; };
  /* The sides, top and bottom of an opening, D deep. */
  const jambs = (F, m, a, b, y0, y1, D) => { const p = F.at; face(m, [p(a, y0, 0), p(a, y0, -D), p(a, y1, -D), p(a, y1, 0)]); face(m, [p(b, y0, -D), p(b, y0, 0), p(b, y1, 0), p(b, y1, -D)]); face(m, [p(a, y0, 0), p(b, y0, 0), p(b, y0, -D), p(a, y0, -D)]); face(m, [p(a, y1, -D), p(b, y1, -D), p(b, y1, 0), p(a, y1, 0)]); };
  /*
   * What fills an opening from a to b and y0 to y1. "win" is one window; "slot" is a dark strip with a window on each floor from row r0 to r1 and relief panels
   * between them; "tall" is a base window with its two green panels; "shop" and "door" are the ground floor.
   */
  const fill = {
    win: (F, a, b, y0, y1) => rect(F, "pane", a, b, y0, y1, -0.3, one()),
    slot: (F, a, b, y0, y1, r0, r1) => { for (let r = r0; r <= r1; r++) { rect(F, "pane", a, b, sill(r), head(r), -0.42, one()); if (r < r1) box(F, "dark", a, b, head(r), sill(r + 1), -0.42, -0.24, "ftb", one(2)); } },
    tall: (F, a, b, y0, y1) => { rect(F, "grid", a, b, y0, y1, -0.6); for (const [g0, g1] of [[8.75, 10.2], [13.1, 14.8]]) box(F, "green", a, b, g0, g1, -0.6, -0.42, "ftb"); if (b - a > 2) for (const q of [0.27, 0.73]) box(F, "bronze", a + (b - a) * q - 0.06, a + (b - a) * q + 0.06, y0, y1, -0.6, -0.38, "flr"); },
    shop: (F, a, b, y0, y1) => { rect(F, "shop", a, b, y0, y1, -0.3, one(4)); },
    door: (F, a, b, y0, y1) => { rect(F, "door", a, b, y0, y1, -0.35); },
    shut: (F, a, b, y0, y1) => { rect(F, "steel", a, b, y0, y1, -0.25); },
  };
  const DEEP = { win: 0.3, slot: 0.42, tall: 0.6, shop: 0.3, door: 0.35, shut: 0.25 };
  /* A stone wall from y0 to y1 with columns of openings: each column has a center s, a width w and its openings, bottom to top, as [y0, y1, kind, ...]. */
  const wall = (F, m, y0, y1, cols = []) => {
    let s = 0; const line = m === "lime" ? "trim" : "gtrim";
    for (const c of cols) {
      const a = c.s - c.w / 2, b = c.s + c.w / 2; rect(F, m, s, a, y0, y1); let y = y0;
      for (const [u, v, kind, ...more] of c.o) { rect(F, m, a, b, y, u); jambs(F, line, a, b, u, v, DEEP[kind]); fill[kind](F, a, b, u, v, ...more); y = v; }
      rect(F, m, a, b, y, y1); s = b;
    }
    rect(F, m, s, F.L, y0, y1);
  };
  /* Shaft columns over rows r0 to r1: plain windows; windows with pale relief panels between; or slots given as pairs of rows, the other rows plain. */
  const plain = (s, r0, r1) => ({ s, w: 1.25, o: Array.from({ length: Math.max(0, r1 - r0 + 1) }, (_, i) => [sill(r0 + i), head(r0 + i), "win"]) });
  const strips = (s, r0, r1, slots) => { const o = []; for (let r = r0; r <= r1; r++) { const q = slots.find(([a, b]) => r >= a && r <= b); if (!q) o.push([sill(r), head(r), "win"]); else if (r === Math.max(q[0], r0)) { const e = Math.min(q[1], r1); o.push([sill(r), head(e), "slot", r, e]); } } return { s, w: 1.4, o }; };
  /* Pale relief panels under the windows of rows r0 to r1 in the column at s. */
  const reliefs = (F, s, r0, r1) => { for (let r = r0; r <= r1; r++) box(F, "pale", s - 0.62, s + 0.62, sill(r) - 1.42, sill(r) - 0.22, 0, 0.06, "flrt", one(2)); };
  /* A thin level band along a wall. */
  const band = (F, m, y0, y1, d, s0 = 0, s1 = F.L) => box(F, m, s0, s1, y0, y1, 0, d, "flrtb");
  /* A stepped capital on a pier between two strips. */
  const capital = (F, s, y) => { box(F, "trim", s - 0.42, s + 0.42, y - 0.75, y - 0.3, 0, 0.12); box(F, "trim", s - 0.52, s + 0.52, y - 0.3, y + 0.05, 0, 0.22); for (const q of [-0.3, 0, 0.3]) box(F, "trim", s + q - 0.05, s + q + 0.05, y - 7.6, y - 0.75, 0, 0.07, "flr"); };

  /* ---------- the granite base ---------- */
  /*
   * A street front of the base, full height: the ground floor, the tall windows and the row of small windows. talls lists the big openings as [center, width],
   * smalls the centers of the small windows and entries the numbers of the openings with doors under them. flutes lists the fluted piers' centers.
   */
  const front = (F, talls, smalls, entries, flutes, top = BASE) => {
    wall(F, "granite", 0, STRING, talls.map(([s, w], i) => ({ s, w, o: [entries.includes(i) ? [0.05, 3.5, "door"] : [0.82, 3.64, "shop"]] })));
    const mid = smalls.length ? 18 : top; wall(F, "granite", STRING, mid, talls.map(([s, w]) => ({ s, w, o: [[SILL, HEAD, "tall"]] })));
    if (smalls.length) wall(F, "granite", mid, top, smalls.map((s) => ({ s, w: 1.2, o: [[18.6, 20.5, "win"]] })));
    /* The flat pointed panel over each tall window. */
    for (const [s, w] of talls) { const a = s - w / 2, b = s + w / 2, p = F.at, P = [[a, HEAD + 0.12], [b, HEAD + 0.12], [b, 17.1], [s, 17.82], [a, 17.1]]; face("gtrim", P.map(([x, y]) => p(x, y, 0.09))); P.forEach((q, i) => { const r = P[(i + 1) % 5]; face("gtrim", [p(...q, 0), p(...r, 0), p(...r, 0.09), p(...q, 0.09)]); }); }
    for (const s of flutes) for (let i = -3; i <= 3; i++) box(F, "gtrim", s + i * 0.24 - 0.07, s + i * 0.24 + 0.07, SILL, 16.9, 0, 0.08, "flrt");
    band(F, "gtrim", 4.95, STRING, 0.08); if (top === BASE) band(F, "gtrim", BAND, BASE, 0.1); else band(F, "gtrim", top - 0.6, top, 0.08);
  };
  const TALLS = [[3.31, 3], [8.18, 2.9], [13, 2.85], [17.86, 2.8], [21.7, 1.25]], SMALLS = [2.35, 4.85, 7.3, 9.75, 12.25, 14.7, 17.2, 19.5, 21.95];
  /* The entrance block takes the middle of the LaSalle front, from a = P0 to P1; the fronts beside it mirror each other. */
  const P0 = 23.2, P1 = LONG - P0; const north = seg([0, 0], [0, P0]), south = seg([0, P1], [0, LONG]), flip = (v) => P0 - v;
  front(north, TALLS, SMALLS, [4], [5.75, 10.6, 15.44]); front(south, TALLS.map(([s, w]) => [flip(s), w]).reverse(), SMALLS.map(flip).reverse(), [0], [5.75, 10.6, 15.44].map(flip).reverse());
  {
    const F = seg([0, P0], [0, P1]), O0 = 1.7, O1 = F.L - 1.7, OPEN = 16.7, IN = -1.7, p = F.at, m = F.L / 2;
    /* The two piers beside the opening, stepped forward and fluted at the top. */
    for (const [a, b] of [[0, O0], [O1, F.L]]) { box(F, "granite", a, b, 0, 21.9, -0.3, 0.28, "flrt"); for (let i = 0; i < 5; i++) { const s = a + 0.25 + i * 0.3; box(F, "gtrim", s - 0.08, s + 0.08, 18.6, 21.6, 0.28, 0.36, "flrt"); } box(F, "gtrim", a, b, 0, 0.7, 0.28, 0.36, "flrt"); }
    face("granite", [p(O0, 0, 0), p(O0, 0, IN), p(O0, OPEN, IN), p(O0, OPEN, 0)]); face("granite", [p(O1, 0, IN), p(O1, 0, 0), p(O1, OPEN, 0), p(O1, OPEN, IN)]); face("gtrim", [p(O0, OPEN, IN), p(O1, OPEN, IN), p(O1, OPEN, 0.2), p(O0, OPEN, 0.2)]); rect(F, "granite", 0, F.L, 21.9, BASE);
    /* Behind it: the metal grille with upright bars, a pale glass panel and three pairs of brass doors. */
    rect(F, "grid", O0, O1, 5.75, OPEN, IN); for (let i = 0; i <= 6; i++) { const s = O0 + 0.06 + i * (O1 - O0 - 0.12) / 6; box(F, "bronze", s - 0.06, s + 0.06, 5.75, OPEN, IN, IN + 0.22, "flr"); } for (const y of [5.65, 9.3, 12.9]) box(F, "bronze", O0, O1, y, y + 0.2, IN, IN + 0.16, "ftb");
    box(F, "glass", O0, O1, 3.85, 5.65, IN, IN + 0.4, "ftb"); for (let i = 0; i < 3; i++) { const w = (O1 - O0) / 3; rect(F, "door", O0 + i * w, O0 + (i + 1) * w, 0, 3.85, IN); if (i) box(F, "brass", O0 + i * w - 0.09, O0 + i * w + 0.09, 0, 3.85, IN, IN + 0.25, "flr"); }
    /* The lintel, and the carved panel standing a little above the base's top: a frame of curls round two upright fields. */
    box(F, "gtrim", O0, O1, OPEN, 17.6, 0, 0.3, "flrb"); box(F, "carved", O0, O1, 17.6, 22.9, -0.5, 0.42, "ftb"); for (const [s, l] of [[O0, 1], [O1, 0]]) box(F, "gtrim", s, s, 17.6, 22.9, -0.5, 0.42, l ? "l" : "r"); face("gtrim", [p(O1, BASE, -0.5), p(O0, BASE, -0.5), p(O0, 22.9, -0.5), p(O1, 22.9, -0.5)]);
    for (const [a, b] of [[O0 + 0.7, m - 0.45], [m + 0.45, O1 - 0.7]]) { box(F, "gtrim", a, b, 18.2, 22.3, 0.42, 0.5, "flrtb"); box(F, "carved", a + 0.16, b - 0.16, 18.36, 22.14, 0.5, 0.57, "flrtb"); } box(F, "gtrim", m - 0.12, m + 0.12, 17.6, 22.9, 0.42, 0.52, "flrt");
  }
  /* Washington St: six tall openings, counted from the east, and the lower bay past them. */
  const V = [2.9, 7.5, 12.1, 16.7, 21.3, 25.9], wash = seg([29, 0], [0, 0]), bay = seg([WIDE, 0], [29, 0]), turn = (v) => 29 - v;
  front(wash, V.map((s) => [turn(s), 2.6]).reverse(), V.flatMap((s) => [s - 1.02, s + 1.02]).map(turn).reverse(), [], [5.2, 9.8, 14.4, 19, 23.6].map(turn).reverse());
  front(bay, [[3.05, 2.5]], [], [0], [], LOW);
  /* The alley and east sides: plain stone, a few windows, steel doors. */
  const alley = (F, y1, at, w, r0) => { const o = at.map((s, i) => ({ s, w: 1.25, o: r0.map(([a, b]) => [a, b, "win"]) })); wall(F, "granite", 0, STRING, w.map(([s, q, h]) => ({ s, w: q, o: [[0.05, h, "shut"]] }))); wall(F, "granite", STRING, y1, o); band(F, "gtrim", 4.95, STRING, 0.06); };
  const back = [[7, 8.9], [10.6, 12.5], [14.2, 16.1], [18.6, 20.5]];
  { const F = seg([0, LONG], [29, LONG]); alley(F, BASE, [3.6, 6.45, 9.3, 12.1, 15, 17.8, 20.6, 23.4, 26.1], [[8, 3, 3.4], [14, 1.3, 2.4], [22, 3.6, 3.8]], back); band(F, "gtrim", BAND, BASE, 0.08); }
  alley(seg([29, LONG], [WIDE, LONG]), STRIP, [2.9], [[2.9, 2.4, 3]], back); alley(seg([WIDE, LONG], [WIDE, 6]), STRIP, Array.from({ length: 12 }, (_, i) => 3.2 + i * 3.9), [[6, 3.6, 3.8], [20, 1.3, 2.4], [33, 3.6, 3.8]], back);
  { const F = seg([WIDE, 6], [WIDE, 0]); wall(F, "granite", 0, LOW); parapet(F, LOW, 17.5, "gtrim", 0.4); const G = seg([WIDE, 6], [29, 6]); rect(G, "granite", 0, G.L, 17.5, STRIP); parapet(G, STRIP, STRIPDECK, "gtrim", 0.4); }
  parapet(bay, LOW, 17.5, "gtrim", 0.4); flat("tan", 29, WIDE - 0.4, 0.4, 6, 17.5); parapet(seg([WIDE, LONG], [WIDE, 6]), STRIP, STRIPDECK, "gtrim", 0.4); parapet(seg([29, LONG], [WIDE, LONG]), STRIP, STRIPDECK, "gtrim", 0.4); flat("tan", 28.9, WIDE - 0.4, 6.4, LONG - 0.4, STRIPDECK);
  /* The base's east end where it rises above the lower bay, and the ledge round the shaft. */
  rect(seg([29, 6], [29, 0]), "granite", 0, 6, 17.5, BASE); flat("gtrim", 0, 0.62, 0, LONG, BASE); flat("gtrim", 0.62, 29, 0, 0.37, BASE); flat("gtrim", 0.62, 29, LONG - 0.37, LONG, BASE);

  /* ---------- the wings ---------- */
  const X0 = 0.35, X1 = 28.9, Z0 = 0.35, Z1 = LONG - 0.35, T0 = 15.9, T1 = LONG - T0, SNIP = 1, NIP = 79.75;
  const LOWER = [0, 11], UPPER = [13, 15];
  /*
   * A wing front from the base to the parapet. S lists its single columns and D its dark strips. cut0 and cut1 say which ends lose their corner above the
   * colonnade.
   */
  const wing = (a, b, S, D, cut0, cut1, plainOnly = false) => {
    const F = seg(a, b), t = [(b[0] - a[0]) / F.L, (b[1] - a[1]) / F.L], q0 = cut0 ? SNIP : 0, q1 = cut1 ? SNIP : 0, G = seg([a[0] + t[0] * q0, a[1] + t[1] * q0], [b[0] - t[0] * q1, b[1] - t[1] * q1]);
    const cols = (r0, r1, o) => [...S.map((s) => plain(s - o, r0, r1)), ...D.map((s) => (plainOnly ? plain(s - o, r0, r1) : strips(s - o, r0, r1, [LOWER, UPPER])))].sort((p, q) => p.s - q.s);
    wall(F, "lime", BASE, NIP, cols(0, 15, 0)); wall(G, "lime", NIP, WING, cols(16, 16, q0)); parapet(G, WING, DECK); band(G, "trim", WING - 0.75, WING - 0.5, 0.08);
    band(F, "trim", NIP - 0.5, NIP - 0.25, 0.08); if (plainOnly) return; band(F, "trim", sill(13) - 0.55, sill(13) - 0.3, 0.08);
    for (const s of S) reliefs(F, s, 1, 11);
    for (let i = 1; i < D.length; i++) if (D[i] - D[i - 1] < 3) capital(F, (D[i] + D[i - 1]) / 2, head(15));
  };
  const one4 = [4.85, 7.3, 9.75, 12.25];
  wing([X0, Z0], [X0, T0], [2.35, 14.75].map((v) => v - Z0), one4.map((v) => v - Z0), true, false);
  wing([X0, T1], [X0, Z1], [2.35, 14.75].map((v) => T0 - v).reverse(), one4.map((v) => T0 - v).reverse(), false, true);
  const W8 = Array.from({ length: 8 }, (_, i) => 6.45 + 2.4 * i);
  wing([X1, Z0], [X0, Z0], [3.6, 26.1].map((v) => X1 - v).reverse(), W8.map((v) => X1 - v).reverse(), false, true);
  wing([X0, Z1], [X1, Z1], [3.6, 26.1].map((v) => v - X0), W8.map((v) => v - X0), true, false, true);
  /* The two cut corners at the top and the small ledges under them. */
  for (const [a, b, c] of [[[X0 + SNIP, Z0], [X0, Z0 + SNIP], [X0, Z0]], [[X0, Z1 - SNIP], [X0 + SNIP, Z1], [X0, Z1]]]) { const F = seg(a, b); rect(F, "lime", 0, F.L, NIP, WING); parapet(F, WING, DECK); level("trim", [a, c, b], NIP); }
  /* The narrow returns where the tower's front steps back behind the wings. */
  rect(seg([X0, T0], [0.6, T0]), "lime", 0, 0.25, BASE, WING); rect(seg([0.6, T1], [X0, T1]), "lime", 0, 0.25, BASE, WING);
  /* The east walls of the two arms and the light court between them, windows on every floor. */
  const C0 = 20, C1 = 33, CB = 21.7, FLOORC = 38.5, every = (L, r0, r1, step = 2.75) => { const n = Math.floor((L - 1.4) / step), e = (L - (n - 1) * step) / 2; return Array.from({ length: n }, (_, i) => plain(e + i * step, r0, r1)); };
  for (const F of [seg([X1, C0], [X1, Z0]), seg([X1, Z1], [X1, C1])]) { wall(F, "lime", 17.4, WING, every(F.L, 1, 16)); parapet(F, WING, DECK); }
  for (const F of [seg([CB, C0], [X1, C0]), seg([X1, C1], [CB, C1])]) { wall(F, "lime", FLOORC, WING, every(F.L, 5, 16, 2.6)); parapet(F, WING, DECK); }
  { const F = seg([X1, C1], [X1, C0]); rect(F, "lime", 0, F.L, 17.4, 39.5); for (const c of every(F.L, 1, 3)) for (const [a, b] of c.o) box(F, "pane", c.s - 0.6, c.s + 0.6, a, b, 0, 0.05, "f", one()); parapet(F, 39.5, FLOORC); }
  { const F = seg([CB, C1], [CB, C0]); wall(F, "lime", FLOORC, 85.2, every(F.L, 5, 16)); } flat("white", CB, X1 - 0.45, C0, C1, FLOORC);
  block("unit", 23.5, 25.7, 23.6, 25, FLOORC, FLOORC + 1.4); spin(24.1, 24.3, 0.45, FLOORC + 1.4); spin(25.1, 24.3, 0.45, FLOORC + 1.4); block("steel", 22.1, 23, 27.5, 31.8, FLOORC, FLOORC + 1.1);
  /* The wings' decks. */
  flat("gray", X0, X1, Z0, T0, DECK); flat("gray", 0.7, X1, T0, C0, DECK); flat("gray", 0.7, X1, C1, T1, DECK); flat("gray", X0, X1, T1, Z1, DECK);

  /* ---------- the tower ---------- */
  const B0 = 0.6, B1 = 18.2, SNAP = 2.2;
  /* The front on LaSalle below the cut corners: pairs, singles over reliefs, and the four dark strips. */
  {
    const F = seg([B0, T0], [B0, T1]), S = [5.7, F.L - 5.7], P = [1.25, 3.25, F.L - 3.25, F.L - 1.25], D = [8.15, 10.65, F.L - 10.65, F.L - 8.15];
    wall(F, "lime", BASE, CUT, [...P.map((s) => plain(s, 0, 27)), ...S.map((s) => plain(s, 0, 27)), ...D.map((s) => strips(s, 0, 27, [[0, 26]]))].sort((a, b) => a.s - b.s)); for (const s of S) reliefs(F, s, 1, 16);
    /* Slim ribs beside the middle bay. */
    for (const s of [4.45, F.L - 4.45, 6.95, F.L - 6.95]) box(F, "trim", s - 0.09, s + 0.09, BASE, CUT, 0, 0.09, "flr");
  }
  /* The other sides, seen above the wings, and beside the shoulders on the north and south. */
  for (const [F, s] of [[seg([B1, T0], [B0, T0]), 2.3], [seg([B0, T1], [B1, T1]), 15.3]]) wall(F, "lime", DECK, CUT, [s, F.L - s].sort((a, b) => a - b).map((q) => plain(q, 19, 27)));
  { const F = seg([B1, T1], [B1, T0]); wall(F, "lime", 85, CUT, [1.25, 3.25, 5.7, 8.15, 10.65, 13.05, 15.55, 18, 20.45, 22.45].map((s, i) => (i > 2 && i < 7 ? strips(s, 19, 27, [[19, 26]]) : plain(s, 19, 27)))); }
  /* An eight-sided outline: the tower's rectangle, i metres in all round, with its corners cut, as wall lines from the north side round by the west. */
  const ring8 = (i) => { const c = SNAP - i * (2 - Math.SQRT2), [b0, b1, a0, a1] = [B0 + i, B1 - i, T0 + i, T1 - i]; return [[b1 - c, a0], [b0 + c, a0], [b0, a0 + c], [b0, a1 - c], [b0 + c, a1], [b1 - c, a1], [b1, a1 - c], [b1, a0 + c]]; };
  const sides = (P) => P.map((p, i) => seg(p, P[(i + 1) % 8])), R0 = ring8(0), O = sides(R0);
  {
    const across = [1.3, 3.95, 6.6, 9.25, 11.9].map((s) => plain(s, 30, 32)), cut = { s: O[1].L / 2, w: 1.25, o: [30, 31, 32].map((r) => [sill(r), head(r), "win"]) };
    const wide = [[1.05, 2], [3.5, 0], [5.95, 1], [8.45, 1], [10.85, 1], [13.35, 1], [15.8, 0], [18.25, 2]].map(([s, k]) => (k ? strips(s, 28, 32, k === 1 ? [[28, 31]] : [[28, 29]]) : plain(s, 28, 32)));
    O.forEach((F, i) => {
      wall(F, "lime", CUT, EAVE, i % 2 ? [cut] : i % 4 ? wide : across);
      for (const [a, b] of i % 4 === 2 ? [[0, 4.6], [F.L - 4.6, F.L]] : [[0, F.L]]) band(F, "trim", sill(30) - 0.5, sill(30) - 0.25, 0.07, a, b); band(F, "trim", EAVE - 0.35, EAVE + 0.1, 0.25);
      if (i % 4 === 2) { band(F, "trim", sill(28) - 0.55, sill(28) - 0.3, 0.09, 4.6, F.L - 4.6); for (const s of [7.2, 9.65, 12.1]) capital(F, s, head(31)); }
      /* A flat pilaster under each cut corner's windows. */
      if (i % 2) box(F, "trim", F.L / 2 - 0.8, F.L / 2 + 0.8, CUT, sill(30) - 0.9, 0, 0.1, "flrt");
    });
    /* The ledges where the corners are cut. */
    for (const [c, i] of [[[B0, T0], 1], [[B0, T1], 3], [[B1, T1], 5], [[B1, T0], 7]]) level("trim", [R0[i], c, R0[(i + 1) % 8]], CUT);
    /* The sloped, ribbed roof, its rim and the deck inside. */
    const R = ring8(2.6), I = ring8(3), e = ring8(-0.25);
    R0.forEach((_, i) => { const j = (i + 1) % 8, L = Math.hypot(e[j][0] - e[i][0], e[j][1] - e[i][1]), q = (L - Math.hypot(R[j][0] - R[i][0], R[j][1] - R[i][1])) / 2, u = i * 0.13; const f = (y) => ([b, a]) => [b, y, a]; face("ribs", [f(EAVE + 0.1)(e[i]), f(EAVE + 0.1)(e[j]), f(TOP)(R[j]), f(TOP)(R[i])], [[u, 0], [u + L / 4, 0], [u + (L - q) / 4, 1], [u + q / 4, 1]]); face("trim", [f(TOP)(R[i]), f(TOP)(R[j]), f(TOP)(I[j]), f(TOP)(I[i])]); face("trim", [f(TOPDECK)(I[j]), f(TOPDECK)(I[i]), f(TOP)(I[i]), f(TOP)(I[j])]); });
    level("white", I, TOPDECK);
  }
  /* Small units, a pipe rack and a raised hatch on the tower. */
  block("sheet", 10.4, 14.4, 31.8, 35.9, TOPDECK, 147, "white"); block("unit", 8.6, 14.2, 25.4, 27.1, TOPDECK, 146.9); block("unit", 9.4, 13.2, 28.6, 30.1, TOPDECK, 147.4, "white"); block("steel", 7.6, 8.4, 23.8, 26.6, TOPDECK, 146.3); block("steel", 4.6, 5.8, 34.8, 35.9, TOPDECK, 146.4); block("unit", 12.2, 14, 20.2, 21.6, TOPDECK, 146.2); block("steel", 5, 9, 31.6, 31.9, TOPDECK, 145.8);

  /* ---------- the shoulders ---------- */
  /*
   * A shoulder beside the tower from the wing's deck: outer wall lines, each with its window columns, then a sloped ribbed cap on its three free sides.
   * far is its outer edge, near the tower's wall.
   */
  const SH = 124.2, CAP = 130.6;
  const shoulder = (b0, b1, near, far) => {
    const s = Math.sign(far - near), P = s < 0 ? [[b1, near], [b1, far], [b0, far], [b0, near]] : [[b0, near], [b0, far], [b1, far], [b1, near]], i = 1.9, Q = s < 0 ? [[b1 - i, near], [b1 - i, far + i], [b0 + i, far + i], [b0 + i, near]] : [[b0 + i, near], [b0 + i, far - i], [b1 - i, far - i], [b1 - i, near]];
    for (let k = 0; k < 3; k++) {
      const F = seg(P[k], P[k + 1]), n = k === 1 ? 3 : 1; wall(F, "lime", DECK, SH, Array.from({ length: n }, (_, j) => strips(F.L * (n === 1 ? 0.5 : (j + 0.5) / 3), 17, 27, [[25, 27]]))); band(F, "trim", SH - 0.4, SH, 0.12);
      const f = (y) => ([b, a]) => [b, y, a], L = F.L; face("ribs", [f(SH)(P[k]), f(SH)(P[k + 1]), f(CAP)(Q[k + 1]), f(CAP)(Q[k])], [[0, 0], [L / 4, 0], [(L - (k < 2 ? i : 0)) / 4, 1], [(k ? i : 0) / 4, 1]]);
    }
    const [a0, a1] = s < 0 ? [far + i, near] : [near, far - i]; flat("white", b0 + i, b1 - i, a0, a1, CAP);
  };
  shoulder(3.85, 13.65, T0, 9.8); block("unit", 7.2, 10.4, 12.6, 14.4, CAP, 131.4); shoulder(4.95, 14.3, T1, 43.9); block("sheet", 7.4, 12, 39.62, 41.8, CAP, 135.2, "white");
  /* The later white-paneled shaft against the south shoulder, with a column of windows on its LaSalle side. */
  { const [a, b, c, d] = [7.05, 12.65, 43.92, 47.1]; block("sheet", a, b, c, d, DECK, 125.3, "white"); const F = seg([a, c], [a, d]); for (const y of [88.5, 97.6, 106.7, 115.8, 121.5]) box(F, "black", 0.9, 2.3, y, y + 1.7, 0, 0.06, "flrtb"); for (const G of four(a, b, c, d)) band(G, "unit", 125.1, 125.55, 0.08); }

  /* ---------- roofs on the wings and the east strip ---------- */
  /* A penthouse: tan stone walls with a metal edge, and white seamed roofing. */
  const house = (b0, b1, a0, a1, y) => { for (const F of four(b0, b1, a0, a1)) { rect(F, "lime", 0, F.L, DECK, y); band(F, "unit", y - 0.3, y + 0.06, 0.1); } flat("seam", b0 - 0.1, b1 + 0.1, a0 - 0.1, a1 + 0.1, y + 0.08); };
  house(13.85, 28.1, 6.6, 16.3, 88.7); house(14.5, 28.1, 39.7, 46.3, 88.7); house(18.35, 28.1, 33.1, 39.4, 88.55);
  flat("seam", B1, X1 - 0.5, 16.5, C0, 85.2); flat("seam", B1, CB, C0, C1, 85.2); { const F = seg([CB, C0], [X1 - 0.5, C0]); rect(F, "lime", 0, F.L, WING, 85.2, -0.46); const G = seg([X1 - 0.5, C0 - 0.46], [X1 - 0.5, 16.4]); rect(G, "lime", 0, G.L, DECK, 85.2); }
  /* The cooling tower on the south wing: four cells on a steel frame, louvers on its long sides, pipes along the south. */
  {
    const [a, b, c, d] = [8.7, 28, 47.5, 52.1]; block("unit", a, b, c, d, DECK + 1.2, 88); for (const F of [seg([b, c], [a, c]), seg([a, d], [b, d])]) for (let i = 0; i < 4; i++) box(F, "louver", 0.3 + i * 4.825, 4.5 + i * 4.825, DECK + 1.8, 85.8, 0, 0.08, "f");
    for (let i = 0; i < 4; i++) spin(a + 2.41 + i * 4.825, 49.8, 1.9, 88); for (const x of [a + 0.3, 13.5, 18.35, 23.2, b - 0.3]) for (const z of [c + 0.3, d - 0.3]) block("steel", x - 0.15, x + 0.15, z - 0.15, z + 0.15, DECK, DECK + 1.25);
    for (const z of [52.8, 53.5]) block("unit", 10, 27, z - 0.2, z + 0.2, DECK + 0.6, DECK + 1); for (const x of [11, 16, 21, 26]) block("steel", x - 0.1, x + 0.1, 52.5, 53.8, DECK, DECK + 0.58);
  }
  for (const [b, a, r] of [[4, 5, 0.6], [9, 3.4, 0.5], [3, 48, 0.6], [22, 3, 0.8]]) block("unit", b - r, b + r, a - r, a + r, DECK, DECK + 0.9);
  /* Four pyramid skylights and a small room on the east strip. */
  for (const a of [13.2, 17.8, 27.5, 32.5]) { const b = 31.7, r = 1.15, y = STRIPDECK + 0.35, t = [b, y + 1.15, a]; block("gtrim", b - r, b + r, a - r, a + r, STRIPDECK, y); const q = r - 0.1, P = [[b + q, y + 0.02, a - q], [b - q, y + 0.02, a - q], [b - q, y + 0.02, a + q], [b + q, y + 0.02, a + q]]; P.forEach((p, i) => face(i % 2 ? "glass" : "steel", [p, P[(i + 1) % 4], t])); }
  block("sheet", 30.6, 33.4, 46, 48.4, STRIPDECK, 26.6, "white");

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "33 North LaSalle, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = NORTH_LASALLE_33_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
