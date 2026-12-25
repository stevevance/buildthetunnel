/*
 * 29 S LaSalle St, Chicago (Millennium on LaSalle), on the east side of LaSalle between Monroe and Madison, as it stands today. Exterior only.
 * Built in 1902 as the National Life Building, by Jenney & Mundie; also called the Equitable Building and, later, Barrister Hall. Holabird & Root gave
 * LaSalle St a new plain limestone front in 1940. FitzGerald Associates turned it into apartments (finished 2021) and added a 14th floor and a roof deck.
 *
 * LaSalle (west) is the only street front. The stone turns both corners for 7.4 m; the rest of the north side, on the Arcade Place alley, is pale brick with
 * paired windows. The south side faces the alley behind the Kimpton Gray Hotel, and the east side is a blank wall close to the taller building next door.
 *
 * Measured: outline and center (OpenStreetMap way 131670516); roof edge, deck, penthouse and equipment heights (2022 LiDAR); roof parts (2025 aerial).
 * Scaled from a 2015 photo with its camera fitted to the outline: windows, ledges, bays, the stone return and the alley windows; about 0.2 m.
 * Assumed: shopfronts and doors since 2021; the alley side's lower floors; the whole south side past the corner; the east wall; penthouse walls; depths; aging.
 * The 2015 photo's fire escape on the alley is left out: the 2022 LiDAR finds nothing there. Signs, flagpoles, lamps and flags are left out too.
 * Replaces OpenStreetMap way 131670516. Sources and licenses: 29-s-lasalle.md. 18,464 triangles, 26 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along the alley and v south
 * along LaSalle St, both from the center, turned TURN from true east and south.
 */
export const LASALLE_29_CENTRE = [-87.6318126, 41.8811531];
export const LASALLE_29_BBOX = [-87.632203, 41.881020, -87.631421, 41.881279];   // west, south, east, north: the ledges included

const M_LAT = 111070;
const TURN = 0.0178;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.632197, 41.8812643], [-87.6314363, 41.8812744], [-87.631427, 41.881069], [-87.6320304, 41.8810599], [-87.6320296, 41.8810265], [-87.63219, 41.881024], [-87.6321905, 41.881042], [-87.6321935, 41.8811441], [-87.6321964, 41.8812448]];
/* The walls in the turned frame: the four outer lines, the south wall behind the front wing (SM), and the wing's east wall (NU). */
const W = -31.6, E = 31.55, N = -12.92, S = 13.76, SM = 9.97, NU = -18.24;
/* How far the stone front turns each corner, and where its coping steps down. */
const TURNED = 7.4;
/* The sills of the fourth to twelfth floors, and their windows' height and width. */
const SILLS = [13.41, 16.87, 20.32, 23.78, 27.23, 30.7, 34.28, 37.72, 41.17], WH = 2.08, WW = 1.65;
/* Heights: the wide band over the base, the ledge under the tall recesses, their tops, the molding, the stone and brick roof edges, the roof deck and the strip inside the edge. */
const BAND0 = 12.03, BAND1 = 13, LEDGE = 34.02, RECESS = 43.3, MOLD = 43.5, TOP = 47.75, BTOP = 47.3, DECK = 49.3, STRIP = 46.95;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function laSalle29BuildingFootprints(origin = LASALLE_29_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildLaSalle29({ THREE, origin = LASALLE_29_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Eight courses of four blocks, each a slightly different tone, with thin joints and faint weathering. */
  const blocks = (base, joint, vary, line = 2) => canvas(1024, 1024, (g, w) => {
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) {
      const x = i * 256 + (r % 2) * 128, y = r * 128, q = ((i + 4) % 4) * 7 + r * 31; g.fillStyle = tone([base[0] + (hash(q + 3) - 0.5) * 5, base[1], base[2] - (hash(q + 5) - 0.5) * 6], (hash(q) - 0.5) * vary); g.fillRect(x, y, 256, 128);
      g.fillStyle = joint; g.fillRect(x, y, 256, line); g.fillRect(x, y, line, 128);
    }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(84,68,46,0.03)"; g.fillRect(hash(i) * w, hash(i + 50) * w, 20 + hash(i + 9) * 90, 100 + hash(i + 7) * 260); }
  });
  /* Four double-hung windows side by side: two dark-framed sashes each, with sky and shades. */
  const sash = canvas(1024, 384, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = g.createLinearGradient(x, 0, x + 180, h); s.addColorStop(0, tone([116, 128, 136], hash(i) * 18)); s.addColorStop(0.5, tone([68, 78, 84], hash(i + 4) * 22)); s.addColorStop(1, tone([92, 100, 102], hash(i + 8) * 18)); g.fillStyle = s; g.fillRect(x, 0, 256, h);
      g.fillStyle = "rgba(222,217,204," + (0.3 + hash(i + 3) * 0.35) + ")"; g.fillRect(x, 0, 256, 50 + hash(i * 3 + 1) * 120); g.fillStyle = "#26272a"; for (const q of [0, 242]) g.fillRect(x + q, 0, 14, h); g.fillRect(x, 0, 256, 15); g.fillRect(x, h - 18, 256, 18); g.fillRect(x, 180, 256, 20);
    }
  });
  /* Small dark-framed panes, two across and one up, for the tall openings of the base. */
  const panes = canvas(512, 512, (g, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const q = i + j * 4; g.fillStyle = tone([84, 96, 102], (hash(q) - 0.5) * 34); g.fillRect(i * 128, j * 128, 128, 128); g.fillStyle = "rgba(205,212,208,0.16)"; g.fillRect(i * 128 + 10, j * 128 + 10, 50 + hash(q + 9) * 50, 108); } g.fillStyle = "#222428"; for (let i = 0; i < 4; i++) { g.fillRect(i * 128, 0, 10, h); g.fillRect(0, i * 128, w, 10); } });
  /* Four large shop panes with dim warm rooms behind. */
  const shop = canvas(1024, 256, (g, w, h) => {
    for (let i = 0; i < 4; i++) { const x = i * 256, s = g.createLinearGradient(x, 0, x + 120, h); s.addColorStop(0, "#5d676c"); s.addColorStop(0.45, tone([84, 80, 72], hash(i) * 22)); s.addColorStop(1, "#6e5f4c"); g.fillStyle = s; g.fillRect(x, 0, 256, h); g.fillStyle = "rgba(226,190,132,0.3)"; for (let j = 0; j < 3; j++) g.fillRect(x + 34 + j * 74, 52 + hash(i + j) * 26, 26, 12); g.fillStyle = "#222325"; for (const q of [0, 246]) g.fillRect(x + q, 0, 10, h); g.fillRect(x, 0, 256, 9); g.fillRect(x, h - 12, 256, 12); }
  });
  /* A plain covering cut by a grid of thin lines, with faint stains: pavers, roof sheets, the pool's tiles, metal panels. */
  const grid = (base, line, nx, ny, vary, wide = 2) => canvas(512, 512, (g, w) => {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { g.fillStyle = tone(base, (hash(i * 13 + j * 7 + 1) - 0.5) * vary); g.fillRect(i * w / nx, j * w / ny, w / nx + 1, w / ny + 1); }
    for (let i = 0; i < 24; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(88,90,80,0.05)" : "rgba(255,255,250,0.07)"; g.fillRect(hash(i + 7) * w, hash(i + 21) * w, 30 + hash(i + 3) * 120, 30 + hash(i + 13) * 120); }
    g.fillStyle = line; for (let i = 0; i < nx; i++) g.fillRect(i * w / nx, 0, wide, w); for (let j = 0; j < ny; j++) g.fillRect(0, j * w / ny, w, wide);
  });
  /* Artificial grass: short strokes of close greens. */
  const grass = canvas(256, 256, (g, w) => { g.fillStyle = "#5d7a3c"; g.fillRect(0, 0, w, w); for (let i = 0; i < 1400; i++) { g.fillStyle = tone([92, 122, 60], (hash(i) - 0.5) * 38); g.fillRect(hash(i + 3000) * w, hash(i + 6000) * w, 3, 7); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    ashlar: mat(blocks([201, 187, 161], "rgba(120,102,74,0.32)", 11), 0xffffff, 0.92), stone: mat(null, 0xc8baa0, 0.92), trim: mat(null, 0xd2c5ac, 0.9), under: mat(null, 0x9d8f77, 0.95),
    brick: mat(blocks([190, 184, 170], "rgba(130,122,106,0.35)", 13, 4), 0xffffff, 0.95), pale: mat(null, 0xbdb7a8, 0.95), sill: mat(null, 0xa8a294, 0.95), coping: mat(null, 0xd9d4c6, 0.9),
    granite: mat(null, 0x4a4844, 0.7), spandrel: mat(null, 0x5e5852, 0.8), iron: mat(null, 0x2b2c30, 0.75, 0.1), bronze: mat(null, 0x4a423a, 0.7, 0.15),
    sash: mat(sash, 0xffffff, 0.5, 0.05), panes: mat(panes, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05),
    paver: mat(grid([203, 198, 190], "rgba(120,114,106,0.35)", 8, 8, 9), 0xffffff, 0.95), white: mat(grid([236, 236, 232], "rgba(140,146,146,0.3)", 4, 1, 3), 0xffffff, 0.9), pool: mat(grid([133, 158, 172], "rgba(92,116,130,0.45)", 8, 8, 6), 0xffffff, 0.6), grass: mat(grass, 0xe2e2dc, 0.95), sedum: mat(grass, 0xe6cfc0, 0.95),
    panel: mat(grid([164, 165, 163], "rgba(96,98,100,0.6)", 4, 2, 6, 4), 0xffffff, 0.75, 0.1), wood: mat(null, 0x9a8468, 0.9), metal: mat(null, 0xb9bcbb, 0.7, 0.15), unit: mat(null, 0xd9dbd8, 0.75, 0.1), cushion: mat(null, 0x7d7a75, 0.95), curb: mat(null, 0xe4e3de, 0.9),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { ashlar: [6.4, 6.92], brick: [1.9, 1.2], panes: [3.4, 4.8], paver: [4.8, 4.8], white: [8, 8], pool: [4, 4], grass: [2, 2], sedum: [2.6, 2.6], panel: [4.8, 3.6] };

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

  /* ---------- the street front and its two returns ---------- */
  const SN = E - W, SW = S - N, MID = SW / 2;
  const north = seg([E, N], [W, N]), west = seg([W, N], [W, S]), south = seg([W, S], [NU, S]), notch = seg([NU, S], [NU, SM]), rear = seg([NU, SM], [E, SM]), east = seg([E, SM], [E, N]);
  /* The nine window columns, metres from the left end: one near each corner and seven close together. */
  const COLS = [2.3, ...[-3, -2, -1, 0, 1, 2, 3].map((k) => MID + k * 2.62), SW - 2.3];
  /* A window in an opening dep metres deep: the painted sashes and a thin sill standing out below. */
  let pick = 0;
  /* Shop panes about 1.3 m wide, one pane tall. */
  const shopfront = (F, a, b, y0, y1, d) => { const n = Math.max(1, Math.round((b - a) / 1.3)) / 4; rect(F, "shop", a, b, y0, y1, d, [[0, 0], [n, 0], [n, 1], [0, 1]]); };
  const window = (F, c, y, w, h, dep, sill) => { glass(F, "sash", c - w / 2, c + w / 2, y, y + h, -dep, ++pick); if (sill) box(F, sill, c - w / 2 - 0.08, c + w / 2 + 0.08, y - 0.13, y - 0.01, 0, 0.07); };
  /* Stone wall from a to b with a window at each center in cs on each floor listed; the last strip runs up to top. */
  const stoneFloors = (F, a, b, cs, floors, y0, top) => floors.forEach((n, i) => {
    const y = SILLS[n], lo = i ? y - 0.7 : y0, hi = i + 1 < floors.length ? SILLS[floors[i + 1]] - 0.7 : top;
    wall(F, "ashlar", a, b, lo, hi, 0, cs.map((c) => [c - WW / 2, c + WW / 2, y, y + WH, 0.28])); for (const c of cs) window(F, c, y, WW, WH, 0.28, "trim");
  });
  const ALL = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  /* Columns 1 and 9 rise straight through; between them, the top three floors sit in seven tall recesses with dark panels between the windows. */
  stoneFloors(west, 0, 3.9, [COLS[0]], ALL, BAND1, TOP); stoneFloors(west, SW - 3.9, SW, [COLS[8]], ALL, BAND1, TOP);
  const seven = COLS.slice(1, 8); stoneFloors(west, 3.9, SW - 3.9, seven, ALL.slice(0, 6), BAND1, LEDGE);
  wall(west, "ashlar", 3.9, SW - 3.9, LEDGE, TOP, 0, seven.map((c) => [c - WW / 2, c + WW / 2, LEDGE + 0.12, RECESS, 0.45]));
  for (const c of seven) {
    const a = c - WW / 2, b = c + WW / 2;
    for (const n of [6, 7, 8]) window(west, c, SILLS[n], WW, WH, 0.45);
    for (const [lo, hi] of [[LEDGE + 0.12, SILLS[6]], [SILLS[6] + WH, SILLS[7]], [SILLS[7] + WH, SILLS[8]], [SILLS[8] + WH, RECESS]]) rect(west, "spandrel", a, b, lo, hi, -0.45);
    for (const n of [7, 8]) box(west, "iron", a + 0.01, b - 0.01, SILLS[n] - 0.1, SILLS[n], -0.45, -0.36, "ftb");
  }
  box(west, "trim", COLS[1] - WW / 2 - 0.12, COLS[7] + WW / 2 + 0.12, LEDGE - 0.06, LEDGE + 0.1, 0, 0.13);
  /* The returns: two window columns on each side, above two tall openings. On the south wing the stone stops short of the alley part. */
  const turnN = [2.21, 5.25].map((u) => SN - u), turnS = [2.21, 5.25];
  stoneFloors(north, SN - TURNED, SN, turnN, ALL, BAND1, TOP); stoneFloors(south, 0, TURNED, turnS, ALL, BAND1, TOP);
  /* The base of a return: a tall opening with windows over and under a dark panel, plain stone below. */
  const strip = (F, c, w) => {
    const a = c - w / 2, b = c + w / 2; rect(F, "panes", a, b, 4.65, 8.3, -0.3, [[0, 0], [0.5, 0], [0.5, 0.75], [0, 0.75]]); rect(F, "spandrel", a, b, 8.3, 9.9, -0.24); rect(F, "panes", a, b, 9.9, 11.92, -0.3, [[0.5, 0], [1, 0], [1, 0.5], [0.5, 0.5]]);
    for (const y of [8.3, 9.9]) box(F, "iron", a + 0.01, b - 0.01, y - 0.05, y + 0.05, -0.24, -0.16); box(F, "trim", a - 0.06, b + 0.06, 4.53, 4.64, 0, 0.06);
  };
  for (const [F, a, b, cs] of [[north, SN - TURNED, SN, turnN], [south, 0, TURNED, turnS]]) { wall(F, "ashlar", a, b, 0, BAND1, 0, cs.map((c) => [c - 0.75, c + 0.75, 4.65, 11.92, 0.3])); for (const c of cs) strip(F, c, 1.5); }

  /* The LaSalle base: a door under a tall opening at each end, and three wide, deep bays between square stone piers. */
  const BAYS = [MID - 6.54, MID, MID + 6.54], BH = 2.15, DEEP = 1.2, ends = [COLS[0], COLS[8]];
  for (const [c, a, b] of [[ends[0], 0, 3.9], [ends[1], SW - 3.9, SW]]) {
    wall(west, "ashlar", a, b, 0, 3.6, 0, [[c - 1, c + 1, 0, 2.75, 0.7, true]], "granite"); wall(west, "ashlar", a, b, 3.6, BAND1, 0, [[c - 0.82, c + 0.82, 4.65, 11.92, 0.3]]); strip(west, c, 1.64);
    rect(west, "shop", c - 1, c + 1, 0, 2.75, -0.7, [[0.25, 0], [0.75, 0], [0.75, 1], [0.25, 1]]); box(west, "iron", c - 0.97, c + 0.97, 2.15, 2.25, -0.68, -0.6);
    for (const [p, q] of [[c - 1.28, c - 1.01], [c + 1.01, c + 1.28]]) box(west, "granite", p, q, 0, 3.03, 0, 0.09); box(west, "granite", c - 1.01, c + 1.01, 2.76, 3.03, 0, 0.09);
  }
  wall(west, "ashlar", 3.9, SW - 3.9, 0, BAND1, 0, BAYS.map((c) => [c - BH, c + BH, 0, BAND0, DEEP, true]));
  for (const c of BAYS) {
    const a = c - BH, b = c + BH; shopfront(west, a, b, 0, 2.5, -DEEP); box(west, "bronze", a + 0.01, b - 0.01, 2.5, 3.3, -DEEP, -DEEP + 0.14, "ftb");
    rect(west, "panes", a, b, 3.3, 8.1, -DEEP); rect(west, "spandrel", a, b, 8.1, 9.7, -DEEP); rect(west, "panes", a, b, 9.7, 11.5, -DEEP); rect(west, "iron", a, b, 11.5, BAND0, -DEEP);
    /* Heavier uprights and rails in front of the glass, and a stone step in each side of the opening. */
    for (const s of [a + 0.86, b - 0.86]) box(west, "iron", s - 0.05, s + 0.05, 3.3, 11.5, -DEEP, -DEEP + 0.12, "flr"); for (const y of [8.1, 9.7]) box(west, "iron", a + 0.01, b - 0.01, y - 0.06, y + 0.06, -DEEP, -DEEP + 0.09, "ftb");
    for (const [p, q] of [[a + 0.01, a + 0.2], [b - 0.2, b - 0.01]]) box(west, "stone", p, q, 0, BAND0 - 0.01, -DEEP + 0.02, -0.3, "flr");
  }
  /* Dark granite foot round the piers and returns, broken at the doors and bays. */
  const foot = (F, a, b) => box(F, "granite", a, b, 0, 1.15, 0, 0.06);
  for (const [a, b] of [[-0.06, ends[0] - 1.28], [ends[0] + 1.28, BAYS[0] - BH], [BAYS[0] + BH, BAYS[1] - BH], [BAYS[1] + BH, BAYS[2] - BH], [BAYS[2] + BH, ends[1] - 1.28], [ends[1] + 1.28, SW + 0.06]]) foot(west, a, b); foot(north, SN - TURNED, SN); foot(south, 0, TURNED);
  /* The wide band over the base, its ledge, and the thin molding under the plain top. Each wraps from the north return to the south one; corners are mitered by overlap on the west. */
  for (const [y0, y1, d, m] of [[BAND0, BAND1 - 0.1, 0.07, "stone"], [BAND1 - 0.1, BAND1 + 0.02, 0.15, "trim"], [MOLD, MOLD + 0.13, 0.08, "under"]]) { box(west, m, -d, SW + d, y0, y1, 0, d); box(north, m, SN - TURNED, SN, y0, y1, 0, d, "fltb"); box(south, m, 0, TURNED, y0, y1, 0, d, "frtb"); }

  /* ---------- the alley sides ---------- */
  /*
   * Pale brick with wide windows close together: three, then ten pairs, 4.95 m apart. groups holds the [from, to] of each window by distance u from
   * the west wall; flip turns u into the wall's own measure.
   */
  const three = [[7.7, 9.3], [9.6, 11.2], [11.45, 13.05]], pairs = Array.from({ length: 10 }, (_, k) => 15.95 + k * 4.95).flatMap((c) => [[c - 2.13, c - 0.18], [c + 0.18, c + 2.13]]);
  const FL = [[5.9, 8.4], [9.4, 11.9], ...SILLS.map((y) => [y - 0.05, y + 2.45]), [44.3, 46.35]];
  const alley = (F, a, b, list, y0, flip) => {
    const ops = list.map(([p, q]) => flip(p) < flip(q) ? [flip(p), flip(q)] : [flip(q), flip(p)]).sort((x, y) => x[0] - y[0]);
    FL.forEach(([lo, hi], i) => {
      /* The top floor has no window next to the stone, as in the photo. */
      const row = i === FL.length - 1 ? ops.filter((_, k) => Math.abs(flip(7.7) - ops[k][0]) > 0.01 && Math.abs(flip(7.7) - ops[k][1]) > 0.01) : ops;
      wall(F, "brick", a, b, i ? lo - 0.3 : y0, i + 1 < FL.length ? FL[i + 1][0] - 0.3 : BTOP, 0, row.map(([p, q]) => [p, q, lo, hi, 0.3]), "pale");
      for (const [p, q] of row) glass(F, "sash", p, q, lo, hi, -0.3, ++pick);
      /* One long sill under each group. */
      for (let k = 0; k < row.length;) { let j = k; while (j + 1 < row.length && row[j + 1][0] - row[j][1] < 0.5) j++; box(F, "sill", row[k][0] - 0.08, row[j][1] + 0.08, lo - 0.17, lo - 0.02, 0, 0.09); k = j + 1; }
    });
  };
  alley(north, 0, SN - TURNED, [...three, ...pairs], 4.4, (u) => SN - u); alley(south, TURNED, south.L, three, 4.4, (u) => u); alley(rear, 0, rear.L, pairs, 4.4, (u) => u - south.L);
  /* Ground floor on the alleys: shop windows and service doors under a stone band. */
  const ground = (F, a, b, ops) => {
    wall(F, "stone", a, b, 0, 4.1, 0, ops.map(([p, q, door]) => [p, q, door ? 0 : 0.7, 3.2, 0.35, door])); box(F, "trim", a, b, 4.1, 4.4, 0, 0.1);
    for (const [p, q, door] of ops) { if (door) rect(F, "spandrel", p, q, 0, 3.2, -0.35); else shopfront(F, p, q, 0.7, 3.2, -0.35); }
  };
  const under = Array.from({ length: 10 }, (_, k) => [15.95 + k * 4.95 - 2.05, 15.95 + k * 4.95 + 2.05, k === 3 || k > 7]);
  ground(north, 0, SN - TURNED, [[8, 12.9, false], ...under].map(([p, q, d]) => [SN - q, SN - p, d])); ground(south, TURNED, south.L, [[8, 12.9, true]]); ground(rear, 0, rear.L, under.map(([p, q, d], k) => [p - south.L, q - south.L, d || k % 2 === 0]));
  /* Blank brick: the wing's east wall and the east wall. */
  rect(notch, "brick", 0, notch.L, 0, BTOP); rect(east, "brick", 0, east.L, 0, BTOP);

  /* ---------- the roof edge ---------- */
  /* Pale copings on the walls: [from u, to u, from v, to v, top]. The stone part stands 0.45 m higher than the brick. */
  const TK = 0.9, X = W + TURNED;
  const cap = (u0, u1, v0, v1, y) => { block("coping", u0, u1, v0, v1, y - 0.13, y + 0.04); flat("coping", u0, u1, v0, v1, y - 0.13, true); };
  cap(W - 0.07, W + TK, N - 0.07, S + 0.07, TOP); cap(W + TK, X, N - 0.07, N + TK, TOP); cap(W + TK, X, S - TK, S + 0.07, TOP);
  cap(X, E + 0.07, N - 0.07, N + TK, BTOP); cap(X, NU + 0.07, S - TK, S + 0.07, BTOP); cap(NU - TK, NU + 0.07, SM + 0.07, S - TK, BTOP); cap(NU - TK, E + 0.07, SM - TK, SM + 0.07, BTOP); cap(E - TK, E + 0.07, N + TK, SM - TK, BTOP);
  /* The step in the edge, and the parapets' inner faces. */
  rect(seg([X, N + TK], [X, N]), "stone", 0, TK, BTOP + 0.04, TOP - 0.13); rect(seg([X, S], [X, S - TK]), "stone", 0, TK, BTOP + 0.04, TOP - 0.13);
  const inner = (a, b, y) => { const F = seg(a, b); rect(F, "pale", 0, F.L, STRIP, y - 0.13); };
  inner([W + TK, S - TK], [W + TK, N + TK], TOP); inner([W + TK, N + TK], [X, N + TK], TOP); inner([X, N + TK], [E - TK, N + TK], BTOP); inner([X, S - TK], [W + TK, S - TK], TOP); inner([NU - TK, S - TK], [X, S - TK], BTOP); inner([NU - TK, SM - TK], [NU - TK, S - TK], BTOP); inner([E - TK, SM - TK], [NU - TK, SM - TK], BTOP); inner([E - TK, N + TK], [E - TK, SM - TK], BTOP);
  /* The planted strip between the edge and the raised deck. */
  flat("sedum", W + TK, NU - TK, N + TK, S - TK, STRIP); flat("sedum", NU - TK, E - TK, N + TK, SM - TK, STRIP);

  /* ---------- the roof deck ---------- */
  /* The deck's outline, counterclockwise from its northeast corner seen from above, with a cut corner at the northwest; then its paving in rectangles. */
  const D0 = -29.6, D1 = -25.3, DN = -11.2, DC = -8.85, DS = 11.8, DE = 30.5, DR = 9, DW = -19.3;
  const rim = [[DE, DN], [D1, DN], [D1, DC], [D0, DC], [D0, DS], [DW, DS], [DW, DR], [DE, DR]];
  rim.forEach((p, i) => { const F = seg(p, rim[(i + 1) % rim.length]); rect(F, "panel", 0, F.L, STRIP, DECK); });
  flat("paver", D0, D1, DC, DS, DECK); flat("paver", D1, DW, DN, DS, DECK); flat("paver", DW, DE, DN, DR, DECK);
  /* A thin metal railing along the open edges: posts every 1.5 m, a top rail and a lower rail. */
  const rail = (a, b) => { const F = seg(a, b), n = Math.max(1, Math.round(F.L / 1.5)); for (let i = 0; i <= n; i++) { const s = Math.min(F.L - 0.06, Math.max(0, i * F.L / n - 0.03)); box(F, "metal", s, s + 0.06, DECK, DECK + 1.04, -0.12, -0.06, "flrb"); } box(F, "metal", 0, F.L, DECK + 1.04, DECK + 1.1, -0.13, -0.05); box(F, "metal", 0, F.L, DECK + 0.5, DECK + 0.54, -0.11, -0.07); };
  rail([DE, DN], [D1, DN]); rail([D1, DN], [D1, DC]); rail([D1, DC], [D0, DC]); rail([D0, DC], [D0, DS]); rail([D0, DS], [DW, DS]); rail([DW, DS], [DW, DR]);
  /* The pool, level with the paving, with a pale rim. */
  const PU0 = -28.2, PU1 = -23, PV0 = -7.15, PV1 = 5.55; flat("pool", PU0, PU1, PV0, PV1, DECK + 0.06);
  for (const [a, b, c, d] of [[PU0 - 0.3, PU1 + 0.3, PV0 - 0.3, PV0], [PU0 - 0.3, PU1 + 0.3, PV1, PV1 + 0.3], [PU0 - 0.3, PU0, PV0, PV1], [PU1, PU1 + 0.3, PV0, PV1]]) block("curb", a, b, c, d, DECK, DECK + 0.12);
  /* A pergola: posts at the corners, beams along v and slats along u. */
  const pergola = (u0, u1, v0, v1, top, n, m) => {
    for (const u of [u0, u1 - 0.14]) { for (const v of [v0, v1 - 0.14]) block(m, u, u + 0.14, v, v + 0.14, DECK, top - 0.32); block(m, u, u + 0.14, v0, v1, top - 0.32, top - 0.12); flat(m, u, u + 0.14, v0, v1, top - 0.32, true); }
    for (let i = 0; i < n; i++) { const v = v0 + (v1 - v0 - 0.1) * i / (n - 1); block(m, u0 - 0.2, u1 + 0.2, v, v + 0.1, top - 0.12, top); flat(m, u0 - 0.2, u1 + 0.2, v, v + 0.1, top - 0.12, true); }
  };
  pergola(-19.4, -15.2, -5.4, 0.7, 52.3, 13, "wood"); pergola(-19.2, -14.2, 6.6, 8.8, 52.5, 6, "metal"); pergola(20.1, 25.3, -11, -7.9, 51.8, 8, "wood");
  /* The bar hut beside the pool. */
  for (const F of sides(-19.7, -14.2, 2.5, 6.1)) { rect(F, "panel", 0, F.L, DECK, 53.1); } block("curb", -19.85, -14.05, 2.35, 6.25, 53.1, 53.35, "white"); flat("curb", -19.85, -14.05, 2.35, 6.25, 53.1, true);
  /* Lawns: the ball court on the north side with a bench along it, and the dog run at the southeast. */
  flat("grass", -2.4, 13.5, -11, -8.1, DECK + 0.06); block("curb", -0.6, 12.7, -8, -7.65, DECK, DECK + 0.45); block("cushion", 0.2, 1.4, -8.9, -8.3, DECK, DECK + 0.4); block("cushion", 10, 11.2, -8.9, -8.3, DECK, DECK + 0.4);
  flat("grass", 16.9, 30, 7.2, 8.7, DECK + 0.06);
  /* White screens between the lounges, and low sofas round tables. */
  for (const u of [-13.35, -4.3, 14.6]) block("curb", u, u + 0.12, -11, -8.2, DECK, DECK + 1.5);
  for (const u of [-20.5, -9.2]) for (const s of [-1, 1]) { const c = u + s * 2.6; block("cushion", c - 1.2, c + 1.2, -10.9, -10.2, DECK, DECK + 0.7); block("cushion", c - 1.2, c + 1.2, -8.3, -7.9, DECK, DECK + 0.45); block("wood", c - 0.45, c + 0.45, -9.55, -8.95, DECK, DECK + 0.4); }
  for (const u of [16.6, 27.6]) { block("curb", u, u + 2.6, -10.6, -9.9, DECK, DECK + 0.9); block("cushion", u + 0.4, u + 2.2, -9.1, -8.5, DECK, DECK + 0.5); }
  /* Lounge chairs by the pool. */
  for (let i = 0; i < 6; i++) { block("cushion", -22, -20.4, -6.4 + i * 1.5 + (i > 2 ? 3.2 : 0), -5.8 + i * 1.5 + (i > 2 ? 3.2 : 0), DECK, DECK + 0.35); }

  /* ---------- the 14th floor and its equipment ---------- */
  /* [from u, to u, from v, to v, roof, wall]: the lounge by the pool, the middle, the taller core and the court. They touch along shared lines. */
  const PN = -5.7, PS = SM - TK + 0.05, parts = { lounge: [-13.5, -5.1, PN, PS, 54.55], mid: [-5.1, 14.5, PN, PS, 53.3], court: [14.5, 30.6, PN, 6.9, 55.65] };
  for (const [name, [u0, u1, v0, v1, y]] of Object.entries(parts)) {
    const w = sides(u0, u1, v0, v1);
    w.forEach((F, i) => {
      /* Skip walls hidden by the next part, except where one stands higher. */
      const base = (name === "lounge" && i === 3) || (name === "court" && i === 1) ? 53.3 : DECK; if (name === "mid" && (i === 1 || i === 3)) return;
      const glassy = (i === 0) || (name === "lounge" && i === 1);
      if (glassy) { rect(F, "panel", 0, F.L, DECK, DECK + 0.3); shopfront(F, 0, F.L, DECK + 0.3, DECK + 3.1, 0); rect(F, "panel", 0, F.L, DECK + 3.1, y); } else rect(F, "panel", 0, F.L, base, y);
    });
    /* A white roof inside a low pale edge. */
    flat("white", u0, u1, v0, v1, y);
    if (name !== "mid") for (const [a, b, c, d] of [[u0 - 0.06, u1 + 0.06, v0 - 0.06, v0 + 0.25], [u0 - 0.06, u1 + 0.06, v1 - 0.25, v1 + 0.06], [u0 - 0.06, u0 + 0.25, v0 + 0.25, v1 - 0.25], [u1 - 0.25, u1 + 0.06, v0 + 0.25, v1 - 0.25]]) { block("coping", a, b, c, d, y - 0.12, y + 0.18); flat("coping", a, b, c, d, y - 0.12, true); }
  }
  /* The taller core, and the screen wall along the north side of the middle roof. */
  block("panel", -5, 4.7, 0.65, PS - 0.1, 53.3, 56.95, "white"); block("coping", -5.02, 4.75, PS - 0.3, PS - 0.05, 56.95, 57.1); block("coping", -5.02, 4.75, 0.6, 0.85, 56.95, 57.1); block("panel", -5, 14.4, -4.35, -4, 53.3, 54.75, "coping");
  /* The middle's east wall where the court part stops short of it, and a low edge along its south side. */
  rect(seg([14.5, PS], [14.5, 6.9]), "panel", 0, PS - 6.9, DECK, 53.3); block("coping", 4.8, 14.56, PS - 0.25, PS + 0.06, 53.18, 53.5); flat("coping", 4.8, 14.56, PS - 0.25, PS + 0.06, 53.18, true);
  /* Two white boxes between the screen and the core. */
  block("unit", -4.6, -0.6, -3.4, -0.9, 53.3, 53.9); block("unit", -0.3, 3.9, -3.4, -0.9, 53.3, 53.9);
  /* The cooling tower with its fan, and the long air handler. */
  block("metal", 7.6, 12, 2.95, 7.2, 53.7, 58.5, "unit"); block("iron", 7.8, 11.8, 3.15, 7, 53.3, 53.7); drum("unit", 9.8, 5.05, 1.75, 58.5, 58.85, 24, "iron");
  for (let i = 0; i < 6; i++) { const t = i / 6 * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), p = (r, q) => [9.8 + r * c - q * s, 58.92, 5.05 + r * s + q * c]; face("unit", [p(0.2, 0.13), p(1.55, 0.26), p(1.55, -0.26), p(0.2, -0.13)]); }
  drum("metal", 9.8, 5.05, 0.28, 58.85, 58.98, 10);
  block("unit", 6.9, 12.6, -1.8, 0.85, 53.6, 55.8); block("iron", 7.1, 12.4, -1.6, 0.65, 53.3, 53.6); for (const u of [7.6, 8.5]) for (const v of [-1.1, 0.1]) drum("iron", u, v, 0.34, 55.8, 55.88, 12); block("iron", 7.4, 12, 1.35, 2.3, 53.3, 54.6);
  /* Steel braces across the equipment yard, as thin bars from corner to corner. */
  const bar = (a, b, y) => { const F = seg(a, b); box(F, "metal", 0, F.L, y, y + 0.16, -0.08, 0.08); }; for (const [a, b] of [[[4.95, 0.4], [8.3, -3.9]], [[12.2, -3.9], [14.35, 0.6]], [[5, 5.6], [8.6, 8.6]], [[11, 8.6], [14.3, 6.2]]]) bar(a, b, 55.1); for (const [u, v] of [[5.05, 0.5], [8.2, -3.8], [12.3, -3.8], [14.2, 0.4], [5.1, 5.7], [8.5, 8.5], [11.1, 8.5], [14.2, 6.3]]) block("metal", u - 0.09, u + 0.09, v - 0.09, v + 0.09, 53.3, 55.1);
  /* Rooftop units with two fans each, vents and a pipe run. */
  for (const [u, v, y] of [[17.5, 2, 55.65], [27.5, 2, 55.65], [-2.5, 6, 56.95]]) { block("unit", u - 0.7, u + 0.7, v - 1.9, v + 1.6, y + 0.25, y + 1.5); block("iron", u - 0.6, u + 0.6, v - 1.8, v + 1.5, y, y + 0.25); for (const q of [-1.1, 0.1]) drum("iron", u, v + q, 0.45, y + 1.5, y + 1.58, 14); }
  for (const [u, v, y, r] of [[20.8, 6, 55.65, 0.35], [25.5, 6, 55.65, 0.35], [-10.5, 2, 54.55, 0.22], [-8.2, 5, 54.55, 0.22], [-9.4, 7.6, 54.55, 0.22], [0.4, 3.8, 56.95, 0.25], [1.2, 6.8, 56.95, 0.25], [1.2, 8, 56.95, 0.25], [22, 1, 55.65, 0.2], [25, 0.2, 55.65, 0.2]]) drum("metal", u, v, r, y, y + 0.55, 12, "iron");
  block("metal", 15.4, 29.4, 5.2, 5.34, 55.75, 55.9);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "29 South LaSalle Street, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_29_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
