/*
 * Michael A. Bilandic Building, 160 N LaSalle St, Chicago, at the northwest corner of LaSalle and Randolph, as it stands today. Exterior only.
 * A 21-story office building, once the Burnham Building; the State of Illinois bought it in 1946. Most sources say 1920 and Burnham Brothers (one says 1923).
 * Two pale towers rise over a stone base on LaSalle; a stepped blue glass wall fills the court between them (Holabird & Root's renovation, finished in 1992).
 *
 * LaSalle (east) and Randolph (south) are the street fronts. The north wall faces an alley, and the west wall an open lot, so no wall is a party wall.
 *
 * Measured: outline and center (OpenStreetMap way 147013781); roof 79.4 m, glass steps at 33.3, 47, 60.6 and 72.5 m, cooling tower 84.7 m (2022 LiDAR);
 * roof layout (2025 aerial). Published heights are 82.6 to 84 m.
 * Scaled from the 2012 and 2013 photos, fitted together (private/fit4.py): floor heights, belts, windows, arch, bays. Expect about 0.5 m, 1 m near the top.
 * Assumed: windows and brick of the north and west walls, doors, the far end of Randolph's base, heights of small roof units, light aging.
 * The sculpture on the glass is a copyrighted artwork, so a plain oval of about its size and color stands in for it.
 * Left out: signs, lettering, flags, lamps, carved figures.
 * Sources and licenses: bilandic-building.md. About 30,800 triangles, 22 materials.
 * Replaces OpenStreetMap way 147013781.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east and v south from the center,
 * and the whole model is turned about one degree to match the outline.
 */
export const BILANDIC_CENTRE = [-87.6329204, 41.8848158];
export const BILANDIC_BBOX = [-87.633212, 41.884570, -87.632628, 41.885062];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6326676, 41.8850426], [-87.6331162, 41.8850368], [-87.633184, 41.8850359], [-87.633174, 41.884589], [-87.6330765, 41.8845906], [-87.6327509, 41.8845958], [-87.6326568, 41.8845973], [-87.6326616, 41.884794], [-87.6326622, 41.8848219], [-87.6326629, 41.8848499]];
/* The turn that lines the walls up with the outline, in radians. */
const TURN = 0.0185;
/* Half the building's width and depth, half the court's width, the back part of the court, and where the finished fronts end on the alley. */
const W = 21.4, S = 24.75, C1 = 7.3, C2 = 8, CB = -6, CJ = 9.1, NE = 12.9;
/* Heights: ledges over floors 1, 4 and 5, the plain top of the shafts, the main roof and the atrium's roof. */
const B1 = 4.65, B4 = 17, B5 = 19.95, SHAFT = 67.9, DECK = 79.4, TOP = 79.85, COURT = 72.45;
/* Shaft floor f (0 to 13): its windows run from sill(f) to sill(f) + TALL. */
const TALL = 1.98, sill = (f) => 20.42 + 3.42 * f;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function bilandicBuildingFootprints(origin = BILANDIC_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildBilandicBuilding({ THREE, origin = BILANDIC_CENTRE } = {}) {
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
    for (let r = 0; r < 44; r++) for (let i = -1; i < 18; i++) { const k = hash(r * 31 + i * 7 + seed); g.fillStyle = tone(base, (k - 0.5) * spread - (k > 0.95 ? 14 : 0)); g.fillRect(i * 57 + (r % 2 ? 28 : 0), r * 20, 54, 17); }
    stains(g, w, h, seed, 0.025);
  });
  /* Pale limestone in blocks, 3 m by 1.8 m, with fine joints. */
  const stone = canvas(1024, 612, (g, w, h) => {
    for (let r = 0; r < 3; r++) for (let i = -1; i < 4; i++) { const x = i * 341 + (r % 2 ? 170 : 0); g.fillStyle = tone([203, 196, 181], (hash(r * 11 + i + 40) - 0.5) * 13); g.fillRect(x, r * 204, 341, 204); g.fillStyle = "rgba(90,82,70,0.32)"; g.fillRect(x, r * 204, 3, 204); }
    for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? "rgba(80,72,60,0.08)" : "rgba(255,255,255,0.10)"; g.fillRect(hash(i) * w, hash(i + 0.4) * h, 4, 3); }
    stains(g, w, h, 23, 0.025); g.fillStyle = "rgba(90,82,70,0.32)"; for (let r = 0; r < 3; r++) g.fillRect(0, r * 204, w, 3);
  });
  /* Dark speckled granite for the plinth. */
  const granite = canvas(256, 256, (g, w, h) => { g.fillStyle = "#4a4846"; g.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { g.fillStyle = i % 3 ? "rgba(20,20,22,0.25)" : "rgba(190,184,176,0.16)"; g.fillRect(hash(i) * w, hash(i + 0.3) * h, 2, 2); } });
  /* Eight sash windows side by side: dark frames, a rail across the middle, some blinds, some mirroring the sky. */
  const panes = canvas(1024, 192, (g, w, h) => { for (let i = 0; i < 8; i++) {
    const x = i * 128, k = hash(i + 9), s = g.createLinearGradient(x, 0, x + 60, h), c = k > 0.5 ? [92, 118, 148] : [62, 76, 92]; s.addColorStop(0, tone(c, 12)); s.addColorStop(1, tone(c, -16)); g.fillStyle = s; g.fillRect(x, 0, 128, h);
    if (hash(i + 31) > 0.6) { g.fillStyle = "rgba(196,196,186,0.5)"; g.fillRect(x, 0, 128, 30 + hash(i + 5) * 60); }
    g.fillStyle = "#2c3338"; g.fillRect(x, 0, 9, h); g.fillRect(x + 119, 0, 9, h); g.fillRect(x, 0, 128, 9); g.fillRect(x, h - 11, 128, 11); g.fillRect(x, 92, 128, 9); } });
  /* The tall windows of floors 2 and 3: panes above and below a dark panel. */
  const tall = canvas(512, 1024, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#4b6076"); s.addColorStop(0.4, "#39464f"); s.addColorStop(1, "#4a5963"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "#3a4650"; g.fillRect(0, 395, w, 150); g.strokeStyle = "#55636c"; g.lineWidth = 7; for (let i = 0; i < 3; i++) g.strokeRect(34 + i * 157, 425, 130, 88);
    g.fillStyle = "#262d32"; for (const x of [0, 158, 330, 496]) g.fillRect(x, 0, 16, h); for (const y of [0, 120, 380, 545, 670, h - 18]) g.fillRect(0, y, w, 18);
  });
  /* Dark metal grilles in the top floor's openings, as a plain diagonal lattice. */
  const grille = canvas(256, 640, (g, w, h) => { g.fillStyle = "#2b3a42"; g.fillRect(0, 0, w, h); g.strokeStyle = "#7f9199"; g.lineWidth = 9; for (let i = -6; i < 14; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64 + 256); g.moveTo(w, i * 64); g.lineTo(0, i * 64 + 256); g.stroke(); } g.fillStyle = "#39454b"; g.fillRect(0, 0, 16, h); g.fillRect(w - 16, 0, 16, h); g.fillRect(0, 0, w, 16); g.fillRect(0, h - 16, w, 16); g.fillRect(0, 312, w, 14); });
  /* A dark storefront: a transom over tall lights, and a door in the second half of the picture. */
  const shop = canvas(1024, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#3a4347"); s.addColorStop(0.5, "#46545a"); s.addColorStop(1, "#2a3033"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(170,178,170," + (0.05 + hash(i) * 0.12) + ")"; g.fillRect(hash(i + 3) * w, 84, 8 + hash(i + 8) * 14, h); }
    g.fillStyle = "#1d2326"; for (const x of [0, 125, 251, 377, 502, 520, 682, 853, 1014]) g.fillRect(x, 0, 9, h); g.fillRect(0, 0, w, 10); g.fillRect(0, 74, w, 12); g.fillRect(0, h - 10, w, 10);
    g.fillStyle = "#8d7a4c"; g.fillRect(700, 92, 7, h); g.fillRect(836, 92, 7, h); g.fillRect(700, 92, 143, 7);
  });
  /* One section of the blue glass wall: 12 by 9 panes in dark green frames, mirroring sky and paler buildings. */
  const curtain = canvas(1024, 1024, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w * 0.3, h); s.addColorStop(0, "#5a90d0"); s.addColorStop(0.6, "#4a7fc0"); s.addColorStop(1, "#6a9fc8"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 12; c++) { const k = hash(r * 17 + c * 5 + 2); g.fillStyle = k > 0.5 ? "rgba(170,208,238," + ((k - 0.5) * 0.36) + ")" : "rgba(14,30,62," + ((0.5 - k) * 0.42) + ")"; g.fillRect(c * w / 12, r * h / 9, w / 12, h / 9); }
    g.fillStyle = "#263f42"; for (let c = 0; c <= 12; c++) g.fillRect(c * w / 12 - 4, 0, 8, h); for (let r = 0; r <= 9; r++) { g.fillRect(0, r * h / 9 - 5, w, 10); if (r < 9) { g.fillStyle = "rgba(38,63,66,0.75)"; g.fillRect(0, r * h / 9 + 38, w, 4); g.fillStyle = "#263f42"; } }
  });
  /* Roof membranes with seams and scuffs: white on the main roof, gray over the atrium. */
  const roofing = (base, seam) => canvas(512, 512, (g, w, h) => { g.fillStyle = tone(base, 0); g.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { g.fillStyle = "rgba(90,92,88,0.09)"; g.fillRect(hash(i) * w, hash(i + 0.6) * h, 5, 4); } for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(110,108,98,0.07)"; g.beginPath(); g.arc(hash(i + 2) * w, hash(i + 50) * h, 20 + hash(i) * 44, 0, 7); g.fill(); } g.fillStyle = seam; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, h); });
  /* A round fan on top of a cooling tower cell. */
  const fan = canvas(256, 256, (g, w, h) => { g.fillStyle = "#c3c1b8"; g.fillRect(0, 0, w, h); g.fillStyle = "#34383a"; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.fill(); g.strokeStyle = "#a9aca9"; g.lineWidth = 11; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 98 * Math.cos(a), 128 + 98 * Math.sin(a)); g.stroke(); } g.fillStyle = "#8b8f8d"; g.beginPath(); g.arc(128, 128, 20, 0, 7); g.fill(); });
  /* Low green planting on the atrium's roof. */
  const plants = canvas(256, 256, (g, w, h) => { g.fillStyle = "#7f8f5c"; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { g.fillStyle = ["#6b7d49", "#93a06c", "#a49f78", "#5d7044"][i % 4]; g.fillRect(hash(i) * w, hash(i + 0.5) * h, 9, 7); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    brick: mat(bricks([190, 180, 163], 16, 1), 0xffffff, 0.92), tan: mat(bricks([172, 152, 126], 20, 77), 0xffffff, 0.94), stone: mat(stone, 0xffffff, 0.88), mold: mat(null, 0xcdc5b4, 0.88), under: mat(null, 0x8d8473, 0.92), reveal: mat(null, 0xa39882, 0.92), granite: mat(granite, 0xffffff, 0.8),
    pane: mat(panes, 0xffffff, 0.5, 0.1), tall: mat(tall, 0xffffff, 0.5, 0.1), grille: mat(grille, 0xffffff, 0.7, 0.1), shop: mat(shop, 0xffffff, 0.55, 0.1), glass: mat(curtain, 0xffffff, 0.5, 0.15), frame: mat(null, 0x2f4a4b, 0.7, 0.15), steel: mat(null, 0xc9cdce, 0.55, 0.2),
    deck: mat(roofing([224, 225, 221], "rgba(120,124,124,0.45)"), 0xffffff, 0.95), gravel: mat(roofing([124, 126, 118], "rgba(70,72,70,0.4)"), 0xffffff, 0.95), cap: mat(null, 0xe2e0d8, 0.88), fan: mat(fan, 0xffffff, 0.8, 0.1), unit: mat(null, 0xb9bcb8, 0.8, 0.1), blue: mat(null, 0x5f93cf, 0.75), plants: mat(plants, 0xffffff, 0.95), dark: mat(null, 0x23282a, 0.9),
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
  const TILE = { brick: [4, 3.42], tan: [4, 3.42], stone: [3, 1.8], granite: [2, 2], deck: [8, 8], gravel: [8, 8] };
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

  /* The same wall line moved d metres out, so a strip of wall can sit back from the piers. */
  const shift = (F, d0) => ({ L: F.L, at: (s, y, d = 0) => F.at(s, y, d + d0) });
  /*
   * A ledge that follows a run of walls and turns their corners with clean miters. path lists corners left to right seen from outside; the ledge spans y0 to y1
   * and reaches d metres out. With inn, its top also reaches that far inward and gets an inner face down to the roof.
   */
  const ledge = (path, m, d, y0, y1, inn = 0) => {
    const nor = path.slice(1).map((b, i) => { const a = path[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; });
    const off = (e) => path.map((p, i) => { const a = nor[i - 1], b = nor[i]; return [p[0] + e * ((a?.[0] ?? 0) + (b?.[0] ?? 0)), p[1] + e * ((a?.[1] ?? 0) + (b?.[1] ?? 0))]; });
    const out = off(d), back = off(-inn), P = (q, y) => [q[0], y, q[1]], n = path.length - 1;
    for (let i = 0; i < n; i++) {
      const F = seg(out[i], out[i + 1]); rect(F, m, 0, F.L, y0, y1); face("under", [P(path[i], y0), P(path[i + 1], y0), P(out[i + 1], y0), P(out[i], y0)]); face(m, [P(out[i], y1), P(out[i + 1], y1), P(back[i + 1], y1), P(back[i], y1)]);
      if (inn) face(m, [P(back[i + 1], DECK), P(back[i], DECK), P(back[i], y1), P(back[i + 1], y1)]);
    }
    face(m, [P(path[0], y0), P(out[0], y0), P(out[0], y1), P(path[0], y1)]); face(m, [P(out[n], y0), P(path[n], y0), P(path[n], y1), P(out[n], y1)]);
    if (inn) { face(m, [P(back[0], DECK), P(path[0], DECK), P(path[0], y1), P(back[0], y1)]); face(m, [P(path[n], DECK), P(back[n], DECK), P(back[n], y1), P(path[n], y1)]); }
  };
  const pair = (c, h, w) => [[c - h - w / 2, c - h + w / 2], [c + h - w / 2, c + h + w / 2]], ROWS = Array.from({ length: 14 }, (_, f) => [sill(f), sill(f) + TALL]);

  /* ---------- the stone base on LaSalle and Randolph ---------- */
  const east = seg([W, S], [W, -S]), south = seg([-W, S], [W, S]), northE = seg([W, -S], [NE, -S]);
  const TM = [3.25, 8.28, 13.31], LA = [...TM, ...TM.map((s) => 2 * S - s).reverse()], RA = Array.from({ length: 9 }, (_, i) => 3.25 + i * 4.5375);
  /* One bay: storefront, tall window of floors 2 and 3, a ledge, and floor 4's window pair, between s0 and s1 on wall F. */
  const bay = (F, c, s0, s1, { big, half, w, open, door = false }) => {
    wall(F, "stone", s0, s1, 0, B1, [[c - open, c + open]], [[door ? 0.06 : 0.5, 3.28]], { glass: "shop", many: 2, deep: 0.5, which: door ? 1 : 0 });
    for (const [a, b] of [[s0, c - open], [c + open, s1]]) strip(F, "granite", a, b, 0, 1.05, 0.06);
    wall(F, "stone", s0, s1, B1, 12.2, [[c - big, c + big]], [[5.3, 11.55]], { glass: "tall", many: 1, deep: 0.5 });
    wall(F, "stone", s0, s1, 12.2, 16, pair(c, half, w), [[13.35, 15.2]], { deep: 0.4 });
    strip(F, "mold", c - big - 0.1, c + big + 0.1, 12.15, 12.6, 0.16); strip(F, "mold", c - big, c + big, 13.2, 13.35, 0.1); strip(F, "mold", c - big, c + big, 15.3, 15.45, 0.1);
  };
  /* A flat pilaster with a stepped foot and capital. */
  const pilaster = (F, a, b) => { strip(F, "stone", a, b, 4.9, 15.9, 0.28); strip(F, "mold", a - 0.1, b + 0.1, 4.95, 5.6, 0.4); strip(F, "mold", a - 0.05, b + 0.05, 5.6, 5.8, 0.34); strip(F, "mold", a - 0.06, b + 0.06, 14.95, 15.1, 0.34); strip(F, "mold", a - 0.1, b + 0.1, 15.45, 16, 0.4); };
  const E1 = { big: 1.55, half: 0.94, w: 1.4, open: 2.1 }, S1 = { big: 1.38, half: 0.88, w: 1.28, open: 1.72 };
  const cut = [0, 5.765, 10.795, 16.15];
  for (let i = 0; i < 3; i++) { bay(east, LA[i], cut[i], cut[i + 1], E1); bay(east, LA[5 - i], 2 * S - cut[i + 1], 2 * S - cut[i], E1); }
  for (const c of [0.94, 5.765, 10.795, 2 * S - 0.94, 2 * S - 5.765, 2 * S - 10.795]) pilaster(east, c - 0.78, c + 0.78);
  RA.forEach((c, i) => bay(south, c, i ? c - 2.26875 : 0, i < 8 ? c + 2.26875 : 2 * W, { ...S1, door: i === 1 || i === 8 }));
  for (let i = 0; i <= 9; i++) { const c = i === 0 ? 0.94 : i === 9 ? 2 * W - 0.94 : RA[i] - 2.26875; pilaster(south, c - 0.7, c + 0.7); }
  /* Randolph's side entrance, in the second bay from the west: a plain stone surround with a stepped top. */
  { const c = RA[1]; strip(south, "stone", c - 2.05, c - 1.45, 0, 3.5, 0.34); strip(south, "stone", c + 1.45, c + 2.05, 0, 3.5, 0.34); strip(south, "mold", c - 2.2, c + 2.2, 3.5, 4.1, 0.46); strip(south, "mold", c - 1.2, c + 1.2, 4.1, 5.15, 0.36); }

  /* ---------- the entrance bays on LaSalle ---------- */
  /* Two tall open bays beside the arch, open floors above, all looking through to the blue glass. */
  const mid = S, hall = { glass: "glass", many: 1, deep: 1.7, side: "stone" };
  for (const q of [-1, 1]) {
    const v = [[4.3, 7.4], [3.95, 7.87]].map(([a, b]) => (q < 0 ? [mid - b, mid - a] : [mid + a, mid + b])), [a, b] = q < 0 ? [16.15, mid - 2.4] : [mid + 2.4, 2 * S - 16.15];
    wall(east, "stone", a, b, 0, B1, [v[1]], [[0.06, 3.28]], { glass: "shop", many: 2, deep: 1.7, side: "stone", which: 1 }); strip(east, "granite", q < 0 ? a : v[1][1], q < 0 ? v[1][0] : b, 0, 1.05, 0.06);
    wall(east, "stone", a, b, B1, 16, [v[0]], [[5.3, 11.5], [13.35, 15.35]], hall);
    strip(east, "mold", v[0][0] - 0.1, v[0][1] + 0.1, 12.15, 12.6, 0.16); strip(east, "mold", v[0][0] - 0.05, v[0][1] + 0.05, 13.2, 13.35, 0.1);
    pilaster(east, mid + q * 8.62 - 0.85, mid + q * 8.62 + 0.85); pilaster(east, mid + q * 3.35 - 0.72, mid + q * 3.35 + 0.72);
  }
  wall(east, "stone", mid - 2.4, mid + 2.4, 9.75, 16, [[mid - 2.25, mid + 2.25]], [[10.1, 11.6], [13.35, 15.35]], hall); strip(east, "mold", mid - 2.4, mid + 2.4, 12.15, 12.6, 0.16);
  /* The arched portal stands a little forward, with a deep arch over the door. */
  { const p = east.at, D = 0.36, B = -0.9, R = 1.62, Y = 6.4, n = 18, arc = (r, i) => [mid - r * Math.cos(Math.PI * i / n), Y + r * Math.sin(Math.PI * i / n)];
    wall(shift(east, D), "stone", mid - 2.4, mid + 2.4, 0, 5.2, [[mid - 1.5, mid + 1.5]], [[0.06, 2.95]], { glass: "shop", many: 2, deep: 1.2, side: "stone", which: 1 });
    rect(east, "stone", mid - 2.4, mid - R, 5.2, Y, D); rect(east, "stone", mid + R, mid + 2.4, 5.2, Y, D); rect(east, "stone", mid - 2.4, mid + 2.4, 8.9, 9.75, D);
    rect(east, "glass", mid - R, mid + R, 5.2, Y + R, B, [[0.1, 0], [0.42, 0], [0.42, 0.3], [0.1, 0.3]]);
    /* The reveal round the opening: a sill, two sides and the curved underside. */
    face("mold", [p(mid - R, 5.2, D), p(mid + R, 5.2, D), p(mid + R, 5.2, B), p(mid - R, 5.2, B)]); face("reveal", [p(mid - R, 5.2, D), p(mid - R, 5.2, B), p(mid - R, Y, B), p(mid - R, Y, D)]); face("reveal", [p(mid + R, 5.2, B), p(mid + R, 5.2, D), p(mid + R, Y, D), p(mid + R, Y, B)]);
    for (let i = 0; i < n; i++) {
      const a = arc(R, i), b = arc(R, i + 1), A = arc(2.1, i), Q = arc(2.1, i + 1), edge = (t) => [mid - 2.4 + 4.8 * t / n, 8.9];
      face("reveal", [p(...a, D), p(...a, B), p(...b, B), p(...b, D)]);
      /* Wall above the arch, up to a level line, then a raised molding round the opening. */
      { const Q4 = [a, b, edge(i + 1), edge(i)]; face("stone", Q4.map((q) => p(...q, D)), Q4.map((q) => tile("stone", ...q))); }
      face("mold", [p(...a, D + 0.12), p(...b, D + 0.12), p(...Q, D + 0.12), p(...A, D + 0.12)]); face("mold", [p(...A, D + 0.12), p(...Q, D + 0.12), p(...Q, D), p(...A, D)]); face("mold", [p(...b, D + 0.12), p(...a, D + 0.12), p(...a, D), p(...b, D)]);
    }
    for (const T3 of [[[mid - 2.4, Y], [mid - R, Y], [mid - 2.4, 8.9]], [[mid + R, Y], [mid + 2.4, Y], [mid + 2.4, 8.9]]]) face("stone", T3.map((q) => p(...q, D)), T3.map((q) => tile("stone", ...q)));
    rect(seg(p(mid - 2.4, 0).filter((_, i) => i !== 1), p(mid - 2.4, 0, D).filter((_, i) => i !== 1)), "stone", 0, D, 0, 9.75); rect(seg(p(mid + 2.4, 0, D).filter((_, i) => i !== 1), p(mid + 2.4, 0).filter((_, i) => i !== 1)), "stone", 0, D, 0, 9.75);
    /* Keystone, impost blocks, plain corner panels, and the portal's own cornice. */
    const G = shift(east, D); strip(G, "mold", mid - 0.28, mid + 0.28, 7.85, 8.95, 0.3); for (const q of [-1, 1]) { strip(G, "mold", mid + q * 2 - 0.42, mid + q * 2 + 0.42, 6.12, 6.4, 0.16); strip(G, "mold", mid + q * 1.86 - 0.36, mid + q * 1.86 + 0.36, 8.42, 8.86, 0.08); }
    strip(G, "mold", mid - 2.5, mid + 2.5, 9.05, 9.3, 0.12); strip(G, "mold", mid - 2.62, mid + 2.62, 9.3, 9.8, 0.28); face("mold", [p(mid - 2.62, 9.8, D), p(mid + 2.62, 9.8, D), p(mid + 2.62, 9.8), p(mid - 2.62, 9.8)]); }

  /* ---------- floor 5, the ledges and the parapet before the glass ---------- */
  const five = [...LA.flatMap((c) => pair(c, 0.94, 1.4)), ...pair(mid - 5.96, 0.94, 1.4), ...[-1.87, 0, 1.87].map((d) => [mid + d - 0.7, mid + d + 0.7]), ...pair(mid + 5.96, 0.94, 1.4)].sort((a, b) => a[0] - b[0]);
  wall(east, "stone", 0, east.L, 16, B5, five, [[17.35, 18.95]]); wall(south, "stone", 0, south.L, 16, B5, RA.flatMap((c) => pair(c, 0.88, 1.28)), [[17.35, 18.95]]);
  const base = [[-W - 0.03, S], [W, S], [W, -S], [NE, -S]];
  ledge(base, "mold", 0.26, B1, 5); ledge(base, "mold", 0.46, 16, 16.38); ledge(base, "mold", 0.84, 16.38, B4); ledge(base, "mold", 0.14, 19.15, 19.5); ledge(base, "mold", 0.32, 19.5, B5);
  /* The parapet: a low wall that rises in curves to a taller middle block, 0.7 m thick, with a plain raised panel. */
  { const half = [[7.15, 20.75], [6.9, 21.2], [6.5, 21.32], [6.1, 21.1], [5.6, 20.95], [5, 21.1], [4.3, 21.45], [3.3, 21.6], [3.25, 22.2], [2, 22.3], [0, 22.55]], prof = [...half.map(([v, y]) => [mid - v, y]), ...half.slice(0, -1).reverse().map(([v, y]) => [mid + v, y])], p = east.at;
    for (let i = 0; i < prof.length - 1; i++) { const [a, y] = prof[i], [b, z] = prof[i + 1]; face("stone", [p(a, B5), p(b, B5), p(b, z), p(a, y)], [tile("stone", a, B5), tile("stone", b, B5), tile("stone", b, z), tile("stone", a, y)]); face("mold", [p(b, B5, -0.7), p(a, B5, -0.7), p(a, y, -0.7), p(b, z, -0.7)]); face("mold", [p(a, y), p(b, z), p(b, z, -0.7), p(a, y, -0.7)]); }
    face("mold", [p(mid - 7.15, B5, -0.7), p(mid - 7.15, B5), p(mid - 7.15, 20.75), p(mid - 7.15, 20.75, -0.7)]); face("mold", [p(mid + 7.15, B5), p(mid + 7.15, B5, -0.7), p(mid + 7.15, 20.75, -0.7), p(mid + 7.15, 20.75)]);
    strip(east, "mold", mid - 3, mid + 3, 21.05, 21.25, 0.1); strip(east, "mold", mid - 2.4, mid + 2.4, 21.45, 22.05, 0.07); }
  flat("gravel", 19.7, W, -C1, C1, 20.02);

  /* ---------- the shafts ---------- */
  /* Pale brick piers with the windows set back between them in pairs, then the stone top: small windows, a ledge, tall grilles and the cornice. */
  const shaft = (F, mids, half, w, { attic = 1.27, grilles = true } = {}) => {
    const band = half + w / 2 + 0.12, G = shift(F, -0.16); let s = 0;
    for (const c of mids) {
      rect(F, "brick", s, c - band, B5, SHAFT); s = c + band; const cols = half ? pair(c, half, w) : [[c - w / 2, c + w / 2]];
      wall(G, "brick", c - band, c + band, B5, SHAFT, cols, ROWS, { deep: 0.2 });
      for (const [lo] of ROWS) { strip(G, "mold", c - band, c + band, lo - 0.17, lo, 0.1); if (lo > 21) strip(G, "reveal", c - band + 0.25, c + band - 0.25, lo - 1.1, lo - 0.42, 0.05); }
      const p = F.at; for (const [a, d0, d1] of [[c - band, 0, -0.16], [c + band, -0.16, 0]]) face("reveal", [p(a, B5, d0), p(a, B5, d1), p(a, SHAFT, d1), p(a, SHAFT, d0)]); face("reveal", [p(c - band, SHAFT, -0.16), p(c + band, SHAFT, -0.16), p(c + band, SHAFT), p(c - band, SHAFT)]);
    }
    rect(F, "brick", s, F.L, B5, SHAFT);
    wall(F, "stone", 0, F.L, SHAFT, 72.3, mids.flatMap((c) => (half ? pair(c, attic, 1.3) : [[c - 0.65, c + 0.65]])), [[69.4, 71]]);
    if (grilles) { const cols = mids.flatMap((c) => (half ? pair(c, half, w + 0.12) : [[c - 0.75, c + 0.75]])); wall(F, "stone", 0, F.L, 72.3, DECK, cols, [[73.6, 77.7]], { glass: "grille", many: 1, deep: 0.35 }); for (const c of mids) if (half) { strip(F, "mold", c - band - 0.12, c + band + 0.12, 77.76, 77.95, 0.1); for (const x of [c - band - 0.12, c + band]) strip(F, "mold", x, x + 0.12, 73.2, 77.76, 0.08); } }
    else rect(F, "stone", 0, F.L, 72.3, DECK);
  };
  const S_E = seg([W, S], [W, C1]), N_E = seg([W, -C1], [W, -S]), TN = TM.map((s) => S_E.L - s).reverse();
  shaft(S_E, TM, 0.94, 1.4); shaft(N_E, TN, 0.94, 1.4); shaft(south, RA, 0.88, 1.28);
  /* The towers' sides beside the glass, two single windows a floor, and the finished end of the alley wall. */
  shaft(seg([W, C1], [CJ, C1]), [1.7, 4.6], 0, 1.3); shaft(seg([CJ, -C1], [W, -C1]), [12.3 - 4.6, 12.3 - 1.7], 0, 1.3); shaft(northE, [3.2], 0.88, 1.28);
  for (const path of [[[-W - 0.03, S], [W, S], [W, C1], [CJ, C1]], [[CJ, -C1], [W, -C1], [W, -S], [NE, -S]]]) {
    ledge(path, "mold", 0.12, 68.05, 68.3); ledge(path, "mold", 0.36, 71.65, 72.1); ledge(path, "mold", 0.68, 72.1, 72.75);
    ledge(path, "mold", 0.3, 78.1, 78.45); ledge(path, "mold", 0.62, 78.45, 78.9); ledge(path, "cap", 0.98, 78.9, TOP, 0.45);
  }

  /* ---------- the stepped glass wall ---------- */
  /* Each section stands farther back than the one below, with a dark green frame along its top. */
  const steps = [[19.7, 20.02, 33.3], [18.2, 33.3, 47], [16.1, 47, 60.6], [15.2, 60.6, COURT + 0.15]];
  steps.forEach(([u, lo, hi], i) => {
    const F = seg([u, C1], [u, -C1]), next = steps[i + 1]?.[0] ?? u - 0.4; rect(F, "glass", 0, F.L, lo, hi - 0.55, 0, FULL); strip(F, "frame", 0, F.L, hi - 0.55, hi, 0.07); flat("frame", next, u, -C1, C1, hi);
    for (const s of [0, F.L - 0.3]) strip(F, "frame", s, s + 0.3, lo, hi - 0.55, 0.09); if (i) strip(F, "frame", 0.3, F.L - 0.3, lo, lo + 0.25, 0.06);
  });
  /* A plain oval stands in for the sculpture: about 10.7 by 7.9 m and 0.6 m deep, held just off the glass. */
  { const n = 36, F = seg([19.7, C1], [19.7, -C1]), q = (i, r, d) => F.at(C1 + 5.3 * r * Math.sin(i * 2 * Math.PI / n), 27.3 - 3.95 * r * Math.cos(i * 2 * Math.PI / n), d);
    for (let i = 0; i < n; i++) { face("steel", [q(i, 1, 0.45), q(i + 1, 1, 0.45), q(i + 1, 0.72, 0.85), q(i, 0.72, 0.85)]); face("steel", [q(i, 0.72, 0.85), q(i + 1, 0.72, 0.85), F.at(C1, 27.3, 0.95)]); face("steel", [q(i + 1, 1, 0.45), q(i, 1, 0.45), q(i, 1, 0.25), q(i + 1, 1, 0.25)]); }
    for (const s of [C1 - 3, C1 + 3]) for (const y of [25.6, 29]) strip(F, "dark", s - 0.1, s + 0.1, y - 0.1, y + 0.1, 0.5); }

  /* ---------- the alley and back walls ---------- */
  /* No photo shows them. Plain tan brick with paired sash windows is assumed. */
  const plain = [[5.6, 7.6], [9.2, 11.2], [13.3, 15.3], [16.95, 18.95], ...ROWS, [69.2, 71], [73.5, 75.5]], north = seg([NE, -S], [-W, -S]), west = seg([-W, -S], [-W, S]);
  for (const [F, n] of [[north, 7], [west, 9]]) { const step = F.L / n, cols = Array.from({ length: n }, (_, i) => pair((i + 0.5) * step, 0.95, 1.25)).flat(); wall(F, "tan", 0, F.L, 0, TOP, cols, plain, { deep: 0.22 }); for (const [lo] of plain) for (let i = 0; i < n; i++) strip(F, "reveal", (i + 0.5) * step - 1.7, (i + 0.5) * step + 1.7, lo - 0.15, lo, 0.07); }
  for (const [s, w] of [[6, 1.6], [16, 3], [27, 1.6]]) strip(north, "dark", s, s + w, 0, 2.7, 0.08);
  /* The finished stone and brick turns the alley corner; below the shaft it is plain stone. */
  rect(northE, "stone", 0, northE.L, 1.05, B5); rect(northE, "granite", 0, northE.L, 0, 1.05);

  /* ---------- the roofs ---------- */
  flat("deck", -W, CB, -S, S, DECK); for (const q of [-1, 1]) { flat("deck", CB, W, ...(q < 0 ? [-S, -C2] : [C2, S]), DECK); flat("deck", CJ, W, ...(q < 0 ? [-C2, -C1] : [C1, C2]), DECK); }
  /* Coping on the back walls and round the court. */
  cub("cap", -W - 0.05, -W + 0.4, -S - 0.05, S, DECK, TOP + 0.02); cub("cap", -W + 0.4, NE, -S - 0.05, -S + 0.4, DECK, TOP + 0.02); cub("cap", CB - 0.4, CB + 0.05, -C2 - 0.35, C2 + 0.35, DECK, DECK + 0.4); for (const q of [-1, 1]) cub("cap", CB + 0.05, CJ, q < 0 ? -C2 - 0.35 : C2 - 0.05, q < 0 ? -C2 + 0.05 : C2 + 0.35, DECK, DECK + 0.4);
  /* The atrium's gray roof, 7 m lower, and the brick walls round it. */
  flat("gravel", CB, CJ, -C2, C2, COURT); flat("gravel", CJ, 14.8, -C1, C1, COURT);
  rect(seg([CB, C2], [CB, -C2]), "tan", 0, 2 * C2, COURT, DECK); rect(seg([CB, -C2], [CJ, -C2]), "tan", 0, CJ - CB, COURT, DECK); rect(seg([CJ, C2], [CB, C2]), "tan", 0, CJ - CB, COURT, DECK);
  rect(seg([CJ, -C2], [CJ, -C1]), "tan", 0, C2 - C1, COURT, DECK); rect(seg([CJ, C1], [CJ, C2]), "tan", 0, C2 - C1, COURT, DECK);
  /* On it: a low sloped skylight along the west side, a planted strip behind a curb, and an air handler with blue ducts (2025 aerial). */
  { const y = COURT, a = -5.9, b = -3.9; face("cap", [[a, y + 1, 7.6], [b, y + 1.9, 7.6], [b, y + 1.9, -7.6], [a, y + 1, -7.6]]); rect(seg([b, 7.6], [b, -7.6]), "frame", 0, 15.2, y, y + 1.9); face("cap", [[a, y, 7.6], [b, y, 7.6], [b, y + 1.9, 7.6], [a, y + 1, 7.6]]); face("cap", [[b, y, -7.6], [a, y, -7.6], [a, y + 1, -7.6], [b, y + 1.9, -7.6]]);
    for (let i = 0; i < 12; i++) { const z = -7.1 + i * 1.28; face("unit", [[a + 0.1, y + 1.1, z + 0.1], [b - 0.1, y + 1.91, z + 0.1], [b - 0.1, y + 1.91, z], [a + 0.1, y + 1.1, z]]); } }
  cub("cap", 10.1, 10.6, -7.1, 7.1, COURT, COURT + 0.9, "b"); cub("cap", 14.1, 14.5, -7.1, 7.1, COURT, COURT + 0.7, "b"); cub("plants", 11.1, 13.9, -6.5, 6.5, COURT, COURT + 0.3, "tb"); for (let i = 0; i < 5; i++) flat("plants", 11.1, 13.9, -6.5 + i * 2.6, -3.9 + i * 2.6, COURT + 0.3, FULL);
  for (const [a, b, p, q, h] of [[0.2, 1.3, -1.9, 2.4, 2], [3.7, 4.8, -1.9, 2.4, 2], [1.3, 3.7, -0.6, 0.9, 1.7], [0.2, 4.8, -3, -2.1, 1.3]]) cub("unit", a, b, p, q, COURT + 0.25, COURT + h, "b"); for (const [a, b, p, q, h] of [[0.2, 1.2, -5.4, -3.1, 1.2], [-1.9, 0.1, 0, 0.9, 1.4], [4.9, 7.2, 0.9, 1.8, 1.4], [0.35, 1.15, -1.5, 0.3, 2.35], [3.85, 4.65, -1.5, 0.3, 2.35]]) cub("blue", a, b, p, q, COURT + 0.4, COURT + h);

  /* The cooling tower yard on the west side: a wall round it, six fans, steel beams, and the elevator penthouse at its north end. */
  const Y0 = -16.2, Y1 = 15.9, YE = -10.2, YW = -W + 0.5;
  cub("cap", YE - 0.25, YE, Y0, Y1, DECK, 82.4, "b"); cub("cap", YW, YE - 0.25, Y0, Y0 + 0.25, DECK, 82, "b"); cub("cap", YW, YE - 0.25, Y1 - 0.25, Y1, DECK, 82, "b"); flat("gravel", YW, YE - 0.25, Y0 + 0.25, Y1 - 0.25, DECK + 0.06);
  cub("stone", -W + 0.55, -15.6, -15.3, -7.8, DECK, 84.2, "tb"); flat("deck", -W + 0.55, -15.6, -15.3, -7.8, 84.2); for (const [a, b, p, q] of [[-W + 0.5, -15.55, -15.35, -15.05], [-W + 0.5, -15.55, -8.05, -7.75], [-W + 0.5, -W + 0.8, -15.05, -8.05], [-15.85, -15.55, -15.05, -8.05]]) cub("cap", a, b, p, q, 84.2, 84.45, "b");
  strip(seg([-15.6, -7.8], [-15.6, -15.3]), "dark", 2, 3, DECK + 0.06, 81.5, 0.06);
  for (let i = 0; i < 6; i++) { const v = -5.6 + i * 3.06; cub("unit", -18, -12, v + 0.04, v + 3.02, DECK + 0.9, 84.1, "t"); flat("unit", -18, -12, v + 0.04, v + 3.02, 84.1); cub("fan", -16.5, -13.5, v + 0.06, v + 3, 84.1, 84.7, "tbewns"); flat("fan", -16.5, -13.5, v + 0.06, v + 3, 84.72, FULL); for (const F of [seg([-16.5, v + 3], [-13.5, v + 3]), seg([-13.5, v + 3], [-13.5, v + 0.06]), seg([-13.5, v + 0.06], [-16.5, v + 0.06]), seg([-16.5, v + 0.06], [-16.5, v + 3])]) rect(F, "unit", 0, F.L, 84.1, 84.72);
    for (const [u, m] of [[-17.99, -1], [-12.01, 1]]) for (let j = 0; j < 4; j++) strip(m > 0 ? seg([-12, v + 2.8], [-12, v + 0.26]) : seg([-18, v + 0.26], [-18, v + 2.8]), "dark", 0, 2.54, 80.8 + j * 0.75, 81.1 + j * 0.75, 0.05); }
  for (const v of [-4.1, 2, 8.1]) for (const u of [-17.4, -12.8]) cub("dark", u, u + 0.2, v, v + 0.2, DECK, DECK + 0.9, "tb");
  for (const v of [-6.9, 13.6]) cub("cap", YW, YE - 0.25, v, v + 0.25, 81.6, 82); cub("cap", -15.55, YE - 0.25, -12.4, -12.15, 81.6, 82); cub("unit", -14.6, -12.4, -11.6, -9.4, DECK + 0.3, 81); for (const v of [-13.9, -4, 2.1, 8.2]) cub("unit", -11.9, YE - 0.25, v, v + 0.2, 81.7, 81.9);
  /* Small roof parts seen in the aerial: hatches, vents and little units. Their heights are assumed. */
  cub("unit", 5.4, 8.8, -13, -10.8, DECK, DECK + 1.1, "b"); for (const [u, v, a, b, h] of [[-18.6, 18.6, 1.4, 2.4, 1.6], [-18.5, 22, 1.2, 1.7, 1.3], [-1.6, 21, 1.7, 1.6, 1.2], [8.3, 20.9, 1.6, 1.6, 1.2], [-5, 12.2, 2.6, 0.9, 1], [-5, 13.7, 2.4, 0.8, 0.9], [-2, 13.4, 1.4, 2, 1]]) cub("unit", u, u + a, v, v + b, DECK + 0.15, DECK + h);
  for (const [u, v] of [[-19, -21.6], [-12.8, -21.7], [-7.5, -21.8], [0.8, -22], [5.8, -22], [-8, -17.2], [-6.6, 11.4], [-1.4, 11.2], [5.8, 10.9], [1.4, 15.4], [8.8, 15.2], [-6.3, 21], [14.8, 16.4]]) { cub("cap", u, u + 0.75, v, v + 0.75, DECK, DECK + 0.7, "b"); cub("dark", u + 0.15, u + 0.6, v + 0.15, v + 0.6, DECK + 0.7, DECK + 0.95, "b"); }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Michael A. Bilandic Building, 160 N LaSalle St, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to match the outline and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = BILANDIC_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
