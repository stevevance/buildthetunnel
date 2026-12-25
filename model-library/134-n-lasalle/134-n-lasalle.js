/*
 * Metropolitan Building, 134 N LaSalle St, Chicago, at the southwest corner of LaSalle and Randolph, as it stands today. Exterior only.
 * A 22-story office building of 1926, part of the Eitel Block with the former Bismarck Hotel and the Palace Theatre next door (Rapp & Rapp).
 * Red brick with paired windows over a four-story base: gray granite at the sidewalk and three floors of pale stone.
 *
 * LaSalle (east) and Randolph (north) are the street fronts. The south wall faces an alley across from 120 N LaSalle. The west wall is a party wall
 * with the hotel (north part, to about 62 m) and rises over the low theater roof farther south.
 *
 * Measured: outline and center (OpenStreetMap way 210671543); roof 78 m, penthouse 85 m, rooftop units (2022 LiDAR, 2025 aerial).
 * Scaled from three photos fitted together (private/fit.py) and checked against a fourth (private/south.py): floor heights, windows, belts. The fit
 * gives 18 brick floors over the 4-story base, which matches the published 22. Expect about 0.3 m.
 * Assumed: the south wall's windows, most of LaSalle's ground floor, the doors, the lower west wall, the fire escape's design, light aging.
 * Left out: signs, banners, lettering, the theater's sign and marquee (they belong to the theater next door), lamps.
 * Sources and licenses: 134-n-lasalle.md. About 17,700 triangles, 24 materials.
 * Replaces OpenStreetMap way 210671543.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east and v south from the center,
 * and the whole model is turned half a degree to match the outline.
 */
export const NORTH_LASALLE_134_CENTRE = [-87.6327543, 41.8841216];
export const NORTH_LASALLE_134_BBOX = [-87.632874, 41.883855, -87.632620, 41.884385];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6328454, 41.8843686], [-87.6326455, 41.8843717], [-87.6326451, 41.8843341], [-87.6326426, 41.8841484], [-87.6326416, 41.8840742], [-87.6326411, 41.8840351], [-87.6326405, 41.8839899], [-87.632639, 41.883873], [-87.6328662, 41.8838714], [-87.6328695, 41.8841272], [-87.6328401, 41.8841274], [-87.6328436, 41.8842291]];
/* The turn that lines the walls up with the outline, in radians. */
const TURN = 0.0096;
/* Wall planes: LaSalle, Randolph, the alley, the west wall's north part, its south part, and the step between them. */
const E = 9.28, N = -27.65, S = 27.7, W1 = -7.25, W2 = -9.54, JOG = -0.72;
/* Heights: the belts over floors 1, 2 and 4, the brick belt under the top two floors, the parapet, the roof deck and the penthouse. */
const B1 = 4.2, B2 = 8.75, B4 = 15.5, BELT = 69.08, TOP = 77.95, DECK = 77.3, PENT = 85;
/* Brick floor f (0 to 17): its windows run from sill(f) to sill(f) + TALL. */
const FLOOR = 3.35, TALL = 1.99, sill = (f) => 15.62 + FLOOR * f;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function northLaSalle134BuildingFootprints(origin = NORTH_LASALLE_134_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildNorthLaSalle134({ THREE, origin = NORTH_LASALLE_134_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Soft upright stains, so a wall doesn't look brand new. */
  const stains = (g, w, h, seed, a) => { for (let i = 0; i < 10; i++) { g.fillStyle = "rgba(40,30,26," + a + ")"; g.fillRect(hash(seed + i * 3) * w, 0, 10 + hash(seed + i) * 40, h); } };
  /* Brickwork, 4 m wide and one floor high: 44 courses of single bricks in slightly different shades. */
  const bricks = (base, spread, seed) => canvas(1024, 880, (g, w, h) => {
    g.fillStyle = tone(base, -16); g.fillRect(0, 0, w, h);
    for (let r = 0; r < 44; r++) for (let i = -1; i < 18; i++) { const k = hash(r * 31 + i * 7 + seed); g.fillStyle = tone(base, (k - 0.5) * spread - (k > 0.93 ? 20 : 0)); g.fillRect(i * 57 + (r % 2 ? 28 : 0), r * 20, 54, 17); }
    stains(g, w, h, seed, 0.03);
  });
  /* Pale stone in blocks, 3 m by 1.8 m. Grooved stone has a dark joint between its three courses; plain stone only a faint one. */
  const stone = (groove) => canvas(1024, 612, (g, w, h) => {
    for (let r = 0; r < 3; r++) for (let i = -1; i < 4; i++) { g.fillStyle = tone([206, 197, 181], (hash(r * 11 + i + (groove ? 3 : 40)) - 0.5) * 14); g.fillRect(i * 341 + (r % 2 ? 170 : 0), r * 204, 341, 204); g.fillStyle = "rgba(90,82,70,0.35)"; g.fillRect(i * 341 + (r % 2 ? 170 : 0), r * 204, 3, 204); }
    for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? "rgba(80,72,60,0.09)" : "rgba(255,255,255,0.10)"; g.fillRect(hash(i) * w, hash(i + 0.4) * h, 4, 3); }
    stains(g, w, h, 23, 0.025);
    for (let r = 0; r < 3; r++) { g.fillStyle = groove ? "rgba(64,56,46,0.8)" : "rgba(90,82,70,0.35)"; g.fillRect(0, r * 204, w, groove ? 13 : 3); }
  });
  /* Gray speckled granite. */
  const granite = canvas(256, 256, (g, w, h) => { g.fillStyle = "#858180"; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { g.fillStyle = i % 3 ? "rgba(36,36,38,0.20)" : "rgba(215,210,205,0.22)"; g.fillRect(hash(i) * w, hash(i + 0.3) * h, 2, 2); } g.fillStyle = "rgba(24,24,26,0.45)"; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h); });
  /* Eight single windows side by side: dark blue-gray frames, one pane each, some with blinds, some mirroring the sky. */
  const panes = canvas(1024, 192, (g, w, h) => { for (let i = 0; i < 8; i++) {
    const x = i * 128, k = hash(i + 9), s = g.createLinearGradient(x, 0, x + 60, h), c = k > 0.55 ? [128, 146, 162] : [74, 86, 98]; s.addColorStop(0, tone(c, 10)); s.addColorStop(1, tone(c, -18)); g.fillStyle = s; g.fillRect(x, 0, 128, h);
    if (hash(i + 31) > 0.45) { g.fillStyle = "rgba(204,204,194,0.62)"; g.fillRect(x, 0, 128, 34 + hash(i + 5) * 80); }
    g.fillStyle = "#3a414c"; g.fillRect(x, 0, 11, h); g.fillRect(x + 117, 0, 11, h); g.fillRect(x, 0, 128, 10); g.fillRect(x, h - 13, 128, 13); } });
  /* A second-floor window: four dark panels across the top, one wide pane below. Two versions, with and without curtains. */
  const wide = canvas(1024, 400, (g, w, h) => { for (let i = 0; i < 2; i++) { const x = i * 512;
    const s = g.createLinearGradient(0, 130, 0, h); s.addColorStop(0, "#3f474f"); s.addColorStop(1, "#59636b"); g.fillStyle = s; g.fillRect(x, 0, 512, h);
    if (i) for (let j = 0; j < 9; j++) { g.fillStyle = tone([150, 146, 134], (hash(j) - 0.5) * 34); g.fillRect(x + 20 + j * 14, 130, 14, 250); g.fillRect(x + 366 + j * 14, 130, 14, 250); }
    g.fillStyle = "#4a4b53"; g.fillRect(x, 0, 512, 122); g.fillStyle = "#33363f"; for (let j = 0; j < 5; j++) g.fillRect(x + j * 128 - 3, 0, 6, 122);
    g.fillRect(x, 116, 512, 14); g.fillRect(x, 0, 14, h); g.fillRect(x + 498, 0, 14, h); g.fillRect(x, 0, 512, 10); g.fillRect(x, h - 18, 512, 18); } });
  /* A dark storefront: three tall lights with a rail, and a door in the second half of the picture. */
  const shop = canvas(1024, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#3b3f43"); s.addColorStop(0.5, "#4c565b"); s.addColorStop(1, "#2c3134"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(150,156,150," + (0.08 + hash(i) * 0.16) + ")"; g.fillRect(hash(i + 3) * w, 78, 12 + hash(i + 8) * 16, h); }
    g.fillStyle = "#1c1f22"; for (const x of [0, 170, 341, 502, 520, 682, 853, 1014]) g.fillRect(x, 0, 10, h); g.fillRect(0, 0, w, 10); g.fillRect(0, 70, w, 9); g.fillRect(0, h - 10, w, 10);
    g.fillStyle = "#a29b8d"; g.fillRect(700, 86, 7, h); g.fillRect(836, 86, 7, h); g.fillRect(700, 86, 143, 7); g.fillRect(700, 170, 143, 5);
  });
  /* The metal screen over the LaSalle entrance, as an abstract weave of rings and bars. */
  const screen = canvas(512, 420, (g, w, h) => { g.fillStyle = "#23292b"; g.fillRect(0, 0, w, h); g.strokeStyle = "#5d6b69"; g.lineWidth = 6; for (let y = 0; y < 6; y++) for (let x = 0; x < 7; x++) { g.beginPath(); g.arc(37 + x * 73, 35 + y * 70, 27, 0, 7); g.stroke(); g.beginPath(); g.moveTo(37 + x * 73 - 20, 35 + y * 70 + 20); g.lineTo(37 + x * 73 + 20, 35 + y * 70 - 20); g.stroke(); } g.fillStyle = "#768380"; for (let i = 0; i <= 3; i++) g.fillRect(i * 168, 0, 8, h); g.fillRect(0, 0, w, 8); g.fillRect(0, h - 8, w, 8); });
  /* White roof membrane with seams and scuffs. */
  const roofing = canvas(512, 512, (g, w, h) => { g.fillStyle = "#d9dbd7"; g.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { g.fillStyle = "rgba(90,92,88,0.09)"; g.fillRect(hash(i) * w, hash(i + 0.6) * h, 5, 4); } for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(110,108,98,0.07)"; g.beginPath(); g.arc(hash(i + 2) * w, hash(i + 50) * h, 20 + hash(i) * 44, 0, 7); g.fill(); } g.fillStyle = "rgba(120,124,124,0.5)"; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, h); });
  /* One pair of round fans on top of a cooling unit. */
  const fans = canvas(256, 128, (g, w, h) => { g.fillStyle = "#c9ccca"; g.fillRect(0, 0, w, h); for (const x of [64, 192]) { g.fillStyle = "#33383a"; g.beginPath(); g.arc(x, 64, 50, 0, 7); g.fill(); g.strokeStyle = "#7d8485"; g.lineWidth = 3; for (const r of [18, 34, 48]) { g.beginPath(); g.arc(x, 64, r, 0, 7); g.stroke(); } } g.fillStyle = "#8f9595"; g.fillRect(0, 0, w, 3); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const red = bricks([149, 102, 89], 34, 1);
  const M = {
    brick: mat(red, 0xffffff, 0.92), edge: mat(red, 0xffe2d4, 0.9), trim: mat(null, 0x966858, 0.9), tan: mat(bricks([164, 134, 114], 20, 77), 0xffffff, 0.94),
    rust: mat(stone(true), 0xffffff, 0.88), stone: mat(stone(false), 0xffffff, 0.88), mold: mat(null, 0xd3cab9, 0.88), granite: mat(granite, 0xffffff, 0.8), reveal: mat(null, 0x6d4a40, 0.92), jamb: mat(null, 0xa89f8f, 0.9),
    pane: mat(panes, 0xffffff, 0.5, 0.1), wide: mat(wide, 0xffffff, 0.5, 0.1), shop: mat(shop, 0xffffff, 0.55, 0.1), screen: mat(screen, 0xffffff, 0.7, 0.15), bronze: mat(null, 0x7d6a48, 0.65, 0.2), salmon: mat(null, 0xd9a58c, 0.8), awning: mat(null, 0x26282c, 0.9),
    deck: mat(roofing, 0xffffff, 0.95), fans: mat(fans, 0xffffff, 0.8, 0.1), unit: mat(null, 0xc4c8c6, 0.8, 0.1), rack: mat(null, 0xa99d86, 0.9), cap: mat(null, 0x9c8f8a, 0.85), iron: mat(null, 0x3b3d3f, 0.8, 0.1), dark: mat(null, 0x1f2224, 0.9),
  };

  /* ---------- drawing helpers ---------- */
  /* Everything is collected per material as triangles, then made into one mesh each. */
  const heap = {};
  /* A flat, convex face, its corners counterclockwise seen from outside; uv is optional, one per corner. */
  const face = (m, P, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] }, [a, b] = P, c = P[P.length - 1], p = b.map((v, i) => v - a[i]), q = c.map((v, i) => v - a[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { h.pos.push(...P[j]); h.nor.push(...n); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* The size of one picture in metres, for materials that repeat. */
  const TILE = { brick: [4, 3.35], edge: [4, 3.35], tan: [4, 3.35], rust: [3, 1.8], stone: [3, 1.8], granite: [2, 2], deck: [8, 8] };
  const tile = (m, s, y) => { const [w, h] = TILE[m] ?? [1, 1]; return [s / w, y / h]; };
  /* A wall line from a to b in plan, left to right seen from outside. at(s, y, d) is the point s metres along, y up and d out from the wall. */
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { L, at: (s, y, d = 0) => [a[0] + t[0] * s - t[1] * d, y, a[1] + t[1] * s + t[0] * d] }; };
  const FULL = [[0, 0], [1, 0], [1, 1], [0, 1]];
  /* An upright rectangle on a wall line, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv = null) => { if (s1 - s0 < 1e-4 || y1 - y0 < 1e-4) return; face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? [tile(m, s0, y0), tile(m, s1, y0), tile(m, s1, y1), tile(m, s0, y1)]); };
  /* A raised strip on a wall: front, top, underside and two ends, from the wall out to d. */
  const strip = (F, m, s0, s1, y0, y1, d) => {
    const p = F.at; rect(F, m, s0, s1, y0, y1, d); face(m, [p(s0, y1, d), p(s1, y1, d), p(s1, y1), p(s0, y1)]); face(m, [p(s0, y0), p(s1, y0), p(s1, y0, d), p(s0, y0, d)]);
    face(m, [p(s0, y0), p(s0, y0, d), p(s0, y1, d), p(s0, y1)]); face(m, [p(s1, y0, d), p(s1, y0), p(s1, y1), p(s1, y1, d)]);
  };
  /* Level rectangles seen from above and from below. */
  const flat = (m, u0, u1, v0, v1, y, uv) => { const q = (u, v) => tile(m, u, -v); face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], uv ?? [q(u0, v1), q(u1, v1), q(u1, v0), q(u0, v0)]); };
  const under = (m, u0, u1, v0, v1, y) => face(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]]);
  /* A block with six sides, less the ones named in skip: e, w, n, s, t(op), b(ottom). */
  const cub = (m, u0, u1, v0, v1, y0, y1, skip = "") => {
    if (!skip.includes("s")) rect(seg([u0, v1], [u1, v1]), m, 0, u1 - u0, y0, y1); if (!skip.includes("e")) rect(seg([u1, v1], [u1, v0]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("n")) rect(seg([u1, v0], [u0, v0]), m, 0, u1 - u0, y0, y1); if (!skip.includes("w")) rect(seg([u0, v0], [u0, v1]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("t")) flat(m, u0, u1, v0, v1, y1); if (!skip.includes("b")) under(m, u0, u1, v0, v1, y0);
  };
  /* A flat stretch of wall with an opening at every crossing of cols [from, to] and rows [sill, head]. how many: pictures side by side in the glass texture. */
  let pick = 0;
  const wall = (F, m, s0, s1, y0, y1, cols, rows, { glass = "pane", many = 8, deep = 0.28, side = "reveal", which = null } = {}) => {
    const p = F.at, D = -deep; let s = s0; for (const [a, b] of cols) { rect(F, m, s, a, y0, y1); s = b; } rect(F, m, s, s1, y0, y1);
    for (const [a, b] of cols) { let y = y0; for (const [lo, hi] of rows) {
      const q = (which ?? Math.floor(hash(++pick) * many)) / many, r = q + 1 / many; rect(F, m, a, b, y, lo); y = hi; rect(F, glass, a, b, lo, hi, D, [[q, 0], [r, 0], [r, 1], [q, 1]]);
      face(side, [p(a, lo, 0), p(a, lo, D), p(a, hi, D), p(a, hi, 0)]); face(side, [p(b, lo, D), p(b, lo, 0), p(b, hi, 0), p(b, hi, D)]); face(side, [p(a, hi, D), p(b, hi, D), p(b, hi, 0), p(a, hi, 0)]); face(side, [p(a, lo, 0), p(b, lo, 0), p(b, lo, D), p(a, lo, D)]);
    } rect(F, m, a, b, y, y1); }
  };

  /* ---------- the two street fronts ---------- */
  const east = seg([E, S], [E, N]), north = seg([E, N], [W1, N]), south = seg([W2, S], [E, S]);
  /* Each front's bays: the middle of each window pair, half the distance between the pair's windows, and the window and second-floor widths. */
  const LA = { F: east, mids: Array.from({ length: 10 }, (_, i) => 3.45 + i * (east.L - 6.9) / 9), half: 1.1, w: 1.48, big: 3.69, entry: 5 };
  const RA = { F: north, mids: [3.1, 8.07, 13.04], half: 1.02, w: 1.22, big: 3.32, entry: -1 };
  const allRows = Array.from({ length: 18 }, (_, f) => [sill(f), sill(f) + TALL]);
  for (const { F, mids, half, w, big, entry } of [LA, RA]) {
    const cols = mids.flatMap((c) => [[c - half - w / 2, c - half + w / 2], [c + half - w / 2, c + half + w / 2]]);
    /* Red brick from the stone base to the parapet, with smoother brick at the corners. */
    const e0 = 0.9, e1 = F.L - 0.9;
    rect(F, "edge", 0, e0, B4, TOP); rect(F, "edge", e1, F.L, B4, TOP); wall(F, "brick", e0, e1, B4, TOP, cols, allRows);
    /* Brick sills, and slim upright ribs that tie the top two floors together. */
    for (const [a, b] of cols) { for (const [lo] of allRows.slice(1)) strip(F, "trim", a - 0.08, b + 0.08, lo - 0.14, lo, 0.07); for (const s of [a - 0.12, b]) strip(F, "trim", s, s + 0.12, sill(16) + TALL, sill(17) - 0.14, 0.06); }
    /* The stone base, bay by bay: grooved piers beside a smooth panel that holds the windows. */
    const panel = big / 2 + 0.3; let s = 0;
    mids.forEach((c, i) => {
      rect(F, "rust", s, c - panel, B1, B4); s = c + panel;
      const pair = [[c - half - w / 2, c - half + w / 2], [c + half - w / 2, c + half + w / 2]];
      wall(F, "stone", c - panel, c + panel, B1, B2 - 0.3, [[c - big / 2, c + big / 2]], [[4.62, 7.6]], i === entry ? { glass: "screen", many: 1, side: "jamb", deep: 0.2 } : { glass: "wide", many: 2, side: "jamb", deep: 0.35 });
      wall(F, "stone", c - panel, c + panel, B2 - 0.3, B4, pair, [[8.92, 10.88], [12.2, 14.2]], { side: "jamb", deep: 0.35 });
      /* Raised moldings: round the big window, over each pair, the shared sill, and a framed panel under each fourth-floor window. */
      strip(F, "mold", c - big / 2 - 0.2, c + big / 2 + 0.2, 7.62, 7.8, 0.1); for (const x of [c - big / 2 - 0.2, c + big / 2 + 0.05]) strip(F, "mold", x, x + 0.15, 4.62, 7.62, 0.07);
      strip(F, "mold", c - panel + 0.05, c + panel - 0.05, 12, 12.18, 0.12); strip(F, "mold", c - panel + 0.05, c + panel - 0.05, 14.25, 14.4, 0.1);
      for (const [a, b] of pair) { strip(F, "mold", a, b, 11.72, 11.8, 0.06); strip(F, "mold", a, b, 11.02, 11.1, 0.06); strip(F, "mold", a, a + 0.08, 11.1, 11.72, 0.06); strip(F, "mold", b - 0.08, b, 11.1, 11.72, 0.06); }
    });
    rect(F, "rust", s, F.L, B1, B4);
  }
  /* The belts wrap the street corner. Each is a slab whose hidden sides lie inside the walls. */
  const belt = (m, d, y0, y1) => cub(m, W1 + 0.05, E + d, N - d, S - 0.05, y0, y1);
  belt("mold", 0.2, B1, B1 + 0.36); belt("mold", 0.12, B2 - 0.42, B2 - 0.2); belt("mold", 0.24, B2 - 0.2, B2);
  belt("mold", 0.16, B4 - 0.55, B4 - 0.28); belt("mold", 0.32, B4 - 0.28, B4); belt("trim", 0.14, BELT - 0.24, BELT);

  /* ---------- the ground floor ---------- */
  /* Granite piers with dark storefronts between them; the LaSalle entrance has a stone surround. */
  const HEAD = 3.35;
  const ground = ({ F, mids, entry }, doors) => { const o = 1.95; let s = 0; mids.forEach((c, i) => {
    if (i === entry) { rect(F, "granite", s, c - 2.5, 0, B1); s = c + 2.5; return; }
    wall(F, "granite", s, c + o, 0, B1, [[c - o, c + o]], [[doors.includes(i) ? 0.06 : 0.45, HEAD]], { glass: "shop", many: 2, deep: 0.45, side: "awning", which: doors.includes(i) ? 1 : 0 }); s = c + o;
  }); rect(F, "granite", s, F.L, 0, B1); };
  ground(LA, [1, 3, 7, 9]); ground(RA, []);
  const c = LA.mids[LA.entry]; wall(east, "stone", c - 2.5, c + 2.5, 0, B1, [[c - 1.5, c + 1.5]], [[0.06, 3.1]], { glass: "shop", many: 2, deep: 0.9, side: "jamb", which: 1 });
  strip(east, "bronze", c - 1.7, c + 1.7, 3.25, 3.95, 0.16); for (const x of [c - 2.45, c + 1.75]) strip(east, "mold", x, x + 0.7, 0, 4.15, 0.12);
  /* The salmon canopy that curves round the street corner: ends 0.5 m out, swelling to about 1.1 m at the corner. */
  const bow = (s) => 0.5 + 0.6 * (1 - (s / 6.4) ** 2), steps = [6.4, 5.4, 4.3, 3.2, 2.1, 1, 0];
  const curve = [...steps.map((s) => [E - s, N - bow(s)]), ...[1, 2, 3, 4].map((i) => [E + 1.1 * Math.sin(i * Math.PI / 10), N - 1.1 * Math.cos(i * Math.PI / 10)]), ...steps.slice().reverse().map((s) => [E + bow(s), N + s])], inner = (p) => (p[0] < E ? [p[0], N] : [E, Math.max(p[1], N)]);
  for (let i = 0; i < curve.length - 1; i++) { const [p, q] = [curve[i], curve[i + 1]], [a, b] = [inner(p), inner(q)];
    rect(seg(q, p), "salmon", 0, Math.hypot(p[0] - q[0], p[1] - q[1]), HEAD + 0.05, 4.1);
    for (const [m, y] of [["salmon", 4.1], ["cap", HEAD + 0.05]]) { const Q = [[...p], [...q], b, a].map(([u, v]) => [u, y, v]); const up = (Q[1][2] - Q[0][2]) * (Q[2][0] - Q[0][0]) - (Q[1][0] - Q[0][0]) * (Q[2][2] - Q[0][2]) > 0; face(m, up === (y > 4) ? Q : Q.reverse()); } }
  rect(seg(curve[0], [E - 6.4, N]), "salmon", 0, 0.5, HEAD + 0.05, 4.1); rect(seg([E, N + 6.4], curve.at(-1)), "salmon", 0, 0.5, HEAD + 0.05, 4.1);
  /* Black sloped awnings over Randolph's other two storefronts. */
  for (const x of RA.mids.slice(1)) { const [a, b] = [x - 2.05, x + 2.05], p = north.at; face("awning", [p(a, 3.05, 1), p(b, 3.05, 1), p(b, 3.6, 0.03), p(a, 3.6, 0.03)]); rect(north, "awning", a, b, 2.85, 3.05, 1); face("awning", [p(a, 2.85, 1), p(a, 3.05, 1), p(a, 3.6, 0.03), p(a, 2.85, 0.03)]); face("awning", [p(b, 2.85, 0.03), p(b, 3.6, 0.03), p(b, 3.05, 1), p(b, 2.85, 1)]); face("dark", [p(a, 2.85, 0.03), p(b, 2.85, 0.03), p(b, 2.85, 1), p(a, 2.85, 1)]); }

  /* ---------- the alley and west walls ---------- */
  /* South, on the alley: no photo shows it. Plain tan brick with three pairs of windows a floor is assumed; the red brick turns the corner. */
  const SC = [3.4, 9.4, 15.4].flatMap((m) => [[m - 1.8, m - 0.5], [m + 0.5, m + 1.8]]), lower = [[4.9, 6.9], [8.9, 10.8], [12.2, 14.1]];
  rect(south, "rust", south.L - 0.9, south.L, B1, B4); rect(south, "granite", south.L - 0.9, south.L, 0, B1); rect(south, "edge", south.L - 0.9, south.L, B4, TOP); wall(south, "tan", 0, south.L - 0.9, 0, TOP, SC, [...lower, ...allRows]);
  /* A steel fire escape hangs on the alley wall; the LiDAR shows its place and width, and its design is assumed. */
  const FE = [5.5, 10.6], out = 1.35, levels = [8.75, 12.05, ...allRows.map(([y]) => y - 0.15)];
  levels.forEach((y, i) => { strip(south, "iron", ...FE, y - 0.08, y, out); for (const h of [0.55, 1.05]) { strip({ at: (s, t, d = 0) => south.at(s, t, d + out - 0.05) }, "iron", ...FE, y + h - 0.05, y + h, 0.05); }
    for (let j = 0; j <= 4; j++) { const s = FE[0] + j * 1.263; strip({ at: (a, t, d = 0) => south.at(a, t, d + out - 0.05) }, "iron", s, s + 0.05, y, y + 1, 0.05); }
    if (i < levels.length - 1) { const z = levels[i + 1] - 0.08, [a, b] = i % 2 ? [FE[1] - 0.6, FE[0] + 0.9] : [FE[0] + 0.6, FE[1] - 0.9], p = south.at, Q = [p(a, y, 0.5), p(b, z, 0.5), p(b, z, 1.05), p(a, y, 1.05)]; face("iron", Q); face("iron", Q.map((q) => [q[0], q[1] - 0.06, q[2]]).reverse()); } });
  /* West: red brick with windows over the hotel's roof at the north end, plain tan brick over the theater, and a small step. */
  const w1 = seg([W1, N], [W1, JOG]), w2 = seg([W2, JOG], [W2, S]);
  rect(w1, "brick", 0, 11.5, 0, 62); wall(w1, "brick", 0, 11.5, 62, TOP, [[3.2, 4.5], [5.2, 6.5], [7.9, 9.2], [9.6, 10.9]], allRows.slice(15)); rect(w1, "tan", 11.5, w1.L, 0, TOP);
  rect(w2, "tan", 0, w2.L, 0, TOP); rect(seg([W1, JOG], [W2, JOG]), "tan", 0, W1 - W2, 0, TOP);

  /* ---------- the roof ---------- */
  flat("deck", W1, E, N, JOG, DECK); flat("deck", W2, E, JOG, S, DECK);
  /* The parapet's inner faces and the coping on the two back walls. Coping blocks form a frame round the deck. */
  const T = 0.4;
  for (const [a, b, p, q] of [[E - T, E + 0.08, N - 0.08, S + 0.04], [W1 - 0.04, E - T, N - 0.08, N + T], [W2 - 0.04, E - T, S - T, S + 0.04], [W2 - 0.04, W2 + T, JOG - 0.04, S - T], [W2 + T, W1 + T, JOG - 0.04, JOG + T], [W1 - 0.04, W1 + T, N + T, JOG - 0.04]]) { cub("cap", a, b, p, q, TOP, TOP + 0.1); }
  rect(seg([E - T, N + T], [E - T, S - T]), "tan", 0, S - N - 2 * T, DECK, TOP); rect(seg([W1 + T, N + T], [E - T, N + T]), "tan", 0, E - W1 - 2 * T, DECK, TOP); rect(seg([E - T, S - T], [W2 + T, S - T]), "tan", 0, E - W2 - 2 * T, DECK, TOP);
  rect(seg([W2 + T, S - T], [W2 + T, JOG + T]), "tan", 0, S - JOG - 2 * T, DECK, TOP); rect(seg([W2 + T, JOG + T], [W1 + T, JOG + T]), "tan", 0, W1 - W2, DECK, TOP); rect(seg([W1 + T, JOG + T], [W1 + T, N + T]), "tan", 0, JOG - N, DECK, TOP);
  /* The penthouse stands on the west wall: tan brick, with four small windows to the west and doors to the roof. */
  const PW = W1 - 0.06, PE = 0.1, PN = -16.1, PS = 6.1, pw = seg([PW, PN], [PW, PS]);
  wall(pw, "tan", 0, pw.L, DECK, PENT, [[4.4, 5.6], [13.4, 14.6]], [[78.7, 80.4], [81.4, 83.4]]); cub("tan", PW, PE, PN, PS, DECK, PENT, "wtb");
  flat("deck", PW, PE, PN, PS, PENT - 0.02); for (const [a, b, p, q] of [[PW - 0.06, PE + 0.06, PN - 0.06, PN + 0.3], [PW - 0.06, PE + 0.06, PS - 0.3, PS + 0.06], [PW - 0.06, PW + 0.3, PN + 0.3, PS - 0.3], [PE - 0.3, PE + 0.06, PN + 0.3, PS - 0.3]]) cub("cap", a, b, p, q, PENT, PENT + 0.3);
  for (const s of [3, 12, 19]) strip(seg([PE, PS], [PE, PN]), "dark", s, s + 1, DECK, DECK + 2.1, 0.06); cub("unit", -2.3, -1.1, 3.2, 4.8, PENT, PENT + 0.8, "b");
  /* Two rows of cooling units with paired fans, their ducts, and the pipe rack beside the penthouse (2025 aerial, 2022 LiDAR). */
  for (const [v0, v1, n] of [[-21.3, -10.9, 8], [-5.1, 5.1, 8]]) { cub("unit", 1.45, 3.85, v0, v1, DECK + 0.6, 80.75, "t"); for (let i = 0; i < n; i++) { const a = v0 + (v1 - v0) * i / n, b = v0 + (v1 - v0) * (i + 1) / n; flat("fans", 1.45, 3.85, a, b, 80.75, FULL); } for (const v of [v0 + 0.3, (v0 + v1) / 2, v1 - 0.5]) cub("iron", 1.6, 3.7, v, v + 0.2, DECK, DECK + 0.6, "tb"); }
  cub("unit", 1.75, 3.55, -10.8, -6.3, DECK + 0.4, 78.7); cub("unit", 1.75, 3.55, 5.2, 9.9, DECK + 0.4, 78.9); cub("rack", 0.35, 1.15, -16, 9, 78.7, 79.15); for (let i = 0; i < 9; i++) cub("rack", 0.4, 1.1, -15.8 + i * 3.05, -15.65 + i * 3.05, DECK, 78.7, "tb");
  /* The old chimney at the alley, open at the top, and a few small vents. */
  cub("tan", -6.7, -2.9, 24.9, S - 0.45, DECK, 79.6, "b"); flat("dark", -6.2, -3.4, 25.3, S - 0.85, 79.66); for (const [u, v] of [[-5.4, -25], [7, -25.4], [-2.6, -23], [4.4, -22.9], [0, 17], [-1.6, 18.4], [2.6, 19.4]]) cub("iron", u, u + 0.35, v, v + 0.35, DECK, DECK + 0.6, "b");

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Metropolitan Building, 134 N LaSalle St, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to match the outline and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = NORTH_LASALLE_134_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
