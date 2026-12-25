/*
 * 120 S LaSalle St, Chicago: the CIBC Building on OpenStreetMap, built as the State Bank of Chicago Building, as it stands today.
 * Exterior only: outside walls and roof. Graham, Anderson, Probst & White, 1928; 22 stories (23 in some sources). Renovated by Lohan
 * Associates, 1998: new windows and a deck in the light court.
 *
 * LaSalle (east) and Monroe (north) are street fronts in pale stone with 11 bays each. The west side is a party wall, bare above the garage
 * next door. The south side is on Marble Place, an alley, and steps back in narrow ledges.
 *
 * Measured: the outline and center (OpenStreetMap way 124865468); the roof, penthouse, chimney, light court and south ledges (2022 LiDAR);
 *   skylights, vents and walkways in plan (2025 aerial).
 * Scaled from photos with cameras fitted to the outline: bays, floors and bands of the fronts (2025 and 2017 photos, about 0.4 m); the west
 *   wall's windows and the light court's windows (2014 view from the Willis Tower).
 * Assumed: the ground floor outside the portico; the plain west third of the Monroe front, which repeats the rest; window layout on the south side; the
 *   court's south and west walls; depths; small roof parts; aging.
 * Replaces OpenStreetMap way 124865468. Sources and licenses: 120-s-lasalle.md. 31,146 triangles, 23 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along Monroe St
 * and v south along LaSalle St, turned TURN from true east and south.
 */
export const LASALLE_120_CENTRE = [-87.632814, 41.880329];
export const LASALLE_120_BBOX = [-87.633185, 41.880050, -87.632438, 41.880612];   // west, south, east, north: the cornices included

const M_LAT = 111070, M_LON = 111320 * Math.cos(LASALLE_120_CENTRE[1] * Math.PI / 180);
const TURN = 0.0205;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude, west corner on Monroe St first. */
const RING = [[-87.6331647, 41.8805821], [-87.6331169, 41.8805829], [-87.6324785, 41.8805928], [-87.6324774, 41.8805617], [-87.6324713, 41.8803794], [-87.6324699, 41.8803384], [-87.6324683, 41.8802923], [-87.6324651, 41.8801977], [-87.6324619, 41.8801031], [-87.6324609, 41.8800722], [-87.6326624, 41.8800717], [-87.6331522, 41.8800677], [-87.6331525, 41.8800819], [-87.6331529, 41.880098], [-87.6331532, 41.880111], [-87.6331628, 41.8805068]];
/* The walls in the turned frame. */
const W = -28.55, E = 28.55, N = -28.73, S = 29;
/* The street fronts: distance from a corner to the first bay's center, windows' half spacing and width, floor height, first tower sill. */
const EDGE = 3.62, OFF = 1, WIN = 1.26, FLOOR = 3.63, SILL = 19.9, TALL = 1.88;
/* Heights: roof edge on the streets, main roof, penthouse, light court's deck. */
const EAVE = 82.2, ROOF = 84.3, PENT = 89.2, DECK = 23.5;
/* The light court, west to east and north to south; the penthouse's east faces. */
const COURT = [-15.7, 12.2, -10.3, 10];
/* The south side's walls: distance south, bottom, top, east end. Each stands on the ledge of the next. */
const STEPS = [[22.3, 76.5, ROOF, 9.6], [23.8, 66.1, 76.5, 9.6], [25.4, 48, 66.1, 11.9], [27.2, 30.3, 48, 11.9], [28.7, 0, 30.3, 11.9]];

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function laSalle120BuildingFootprints(origin = LASALLE_120_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildLaSalle120({ THREE, origin = LASALLE_120_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const gray = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Stone in courses: blocks of slightly different tones with thin joints. */
  const stone = canvas(512, 512, (g, w) => {
    for (let r = 0; r < 8; r++) for (let i = -1; i < 5; i++) {
      const x = i * 128 + (r % 2) * 64, y = r * 64; g.fillStyle = gray([204, 197, 182], (hash(((i + 4) % 4) * 7 + r * 31) - 0.5) * 15); g.fillRect(x, y, 128, 64);
      g.fillStyle = "rgba(96,88,74,0.28)"; g.fillRect(x, y, 128, 1.5); g.fillRect(x, y, 1.5, 64);
    }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(90,84,72,0.03)"; g.fillRect(hash(i) * w, hash(i + 50) * w, 10 + hash(i + 9) * 40, 60 + hash(i + 7) * 120); }
  });
  /* Dark water streaks on stone, under the ledge above the fourth floor. */
  const streaks = canvas(512, 128, (g, w, h) => {
    g.fillStyle = "#ccc5b6"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { const s = g.createLinearGradient(0, 0, 0, h * (0.35 + hash(i + 5) * 0.6)); s.addColorStop(0, "rgba(82,74,62,0.32)"); s.addColorStop(1, "rgba(82,74,62,0)"); g.fillStyle = s; g.fillRect(hash(i) * w, 0, 2 + hash(i + 3) * 7, h); }
  });
  /* Buff brick for the west and south walls, with faint courses and weathering. */
  const brick = canvas(512, 512, (g, w) => {
    g.fillStyle = "#b9aa8b"; g.fillRect(0, 0, w, w);
    for (let r = 0; r < 128; r++) { g.fillStyle = hash(r) > 0.5 ? "rgba(92,78,54,0.09)" : "rgba(236,224,196,0.09)"; g.fillRect(0, r * 4, w, 3); }
    for (let i = 0; i < 60; i++) { g.fillStyle = hash(i + 2) > 0.5 ? "rgba(84,72,52,0.022)" : "rgba(238,228,204,0.03)"; g.fillRect(hash(i) * w, hash(i + 30) * w, 60 + hash(i + 11) * 150, 20 + hash(i + 17) * 60); }
  });
  /* Eight double-hung windows side by side: dark frames, a middle rail, some with a pale shade. */
  const panes = canvas(1024, 192, (g, w, h) => {
    for (let i = 0; i < 8; i++) {
      const x = i * 128, k = hash(i * 9 + 1) * 16, s = g.createLinearGradient(x, 0, x + 128, h); s.addColorStop(0, gray([58, 68, 76], k)); s.addColorStop(0.5, gray([88, 102, 110], k)); s.addColorStop(1, gray([50, 58, 64], k)); g.fillStyle = s; g.fillRect(x, 0, 128, h);
      if (hash(i * 5 + 3) > 0.62) { g.fillStyle = "rgba(196,192,178,0.6)"; g.fillRect(x, 0, 128, h * (0.22 + hash(i + 8) * 0.3)); }
      g.fillStyle = "rgba(16,18,20,0.45)"; g.fillRect(x, 0, 128, 12); g.fillStyle = "#33383a"; g.fillRect(x, 0, 7, h); g.fillRect(x + 121, 0, 7, h); g.fillRect(x, h / 2 - 5, 128, 9); g.fillRect(x, h - 7, 128, 7);
    }
  });
  /* Four wide windows, one above the other: a broad light between two narrow ones. */
  const wides = canvas(512, 1024, (g, w) => {
    for (let i = 0; i < 4; i++) {
      const y = i * 256, k = hash(i * 13 + 2) * 14, s = g.createLinearGradient(0, y, w, y + 256); s.addColorStop(0, gray([62, 68, 70], k)); s.addColorStop(0.45, gray([98, 106, 106], k)); s.addColorStop(1, gray([52, 58, 60], k)); g.fillStyle = s; g.fillRect(0, y, w, 256);
      if (i % 2) { g.fillStyle = "rgba(206,202,190,0.55)"; g.fillRect(110, y, 292, 90 + i * 30); }
      g.fillStyle = "#7d7b72"; for (const x of [0, 98, 392, 494]) g.fillRect(x, y, 18, 256); g.fillRect(0, y, w, 12); g.fillRect(0, y + 244, w, 12); g.fillRect(0, y + 120, 106, 14); g.fillRect(404, y + 120, 108, 14);
    }
  });
  /* A carved panel under each tower window: a pale sill, then a row of small sunk circles in a frame. */
  const apron = canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#bdb5a3"; g.fillRect(0, 0, w, h); g.fillStyle = "#d8d1c1"; g.fillRect(0, 0, w, 44); g.fillStyle = "rgba(70,62,50,0.4)"; g.fillRect(0, 44, w, 10); g.strokeStyle = "rgba(94,84,68,0.5)"; g.lineWidth = 5; g.strokeRect(22, 74, w - 44, 104);
    for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { g.fillStyle = "rgba(94,84,68,0.42)"; g.beginPath(); g.arc(50 + i * 31, 104 + r * 44, 9, 0, 7); g.fill(); } g.fillStyle = "rgba(60,54,44,0.35)"; g.fillRect(0, 214, w, 12);
  });
  /* The dark ornamental panels between the arched windows' floors: a disk in a frame. */
  const bronze = canvas(128, 128, (g, w) => { g.fillStyle = "#6b645a"; g.fillRect(0, 0, w, w); g.strokeStyle = "#8d8576"; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, w - 20); g.beginPath(); g.arc(64, 64, 26, 0, 7); g.stroke(); g.fillStyle = "#4c473f"; g.fillRect(0, 0, w, 7); g.fillRect(0, w - 7, w, 7); });
  /* The band above the base: twisted rope swags under a beaded edge. */
  const rope = canvas(512, 128, (g, w, h) => {
    g.fillStyle = "#c3bba9"; g.fillRect(0, 0, w, h); g.fillStyle = "#d6cfbf"; g.fillRect(0, 0, w, 14); g.lineWidth = 13;
    for (let i = 0; i < 4; i++) { g.strokeStyle = "rgba(92,82,66,0.55)"; g.beginPath(); g.arc(64 + i * 128, 18, 62, 0.15, Math.PI - 0.15); g.stroke(); g.strokeStyle = "rgba(226,219,203,0.8)"; g.lineWidth = 6; g.beginPath(); g.arc(64 + i * 128, 14, 62, 0.15, Math.PI - 0.15); g.stroke(); g.lineWidth = 13; g.fillStyle = "rgba(92,82,66,0.5)"; g.beginPath(); g.arc(64 + i * 128, 34, 11, 0, 7); g.fill(); }
    for (let i = 0; i < 32; i++) { g.fillStyle = "rgba(88,78,62,0.45)"; g.fillRect(i * 16 + 3, 108, 9, 14); }
  });
  /* The band of medallions below the arched windows. */
  const medals = canvas(256, 128, (g, w, h) => {
    g.fillStyle = "#c6bfae"; g.fillRect(0, 0, w, h); for (let i = 0; i < 2; i++) { g.lineWidth = 8; g.strokeStyle = "rgba(92,82,66,0.55)"; g.beginPath(); g.arc(64 + i * 128, 64, 38, 0, 7); g.stroke(); g.fillStyle = "rgba(92,82,66,0.5)"; g.beginPath(); g.arc(64 + i * 128, 64, 15, 0, 7); g.fill(); }
    g.fillStyle = "rgba(88,78,62,0.35)"; g.fillRect(0, 0, w, 7); g.fillRect(0, h - 7, w, 7);
  });
  /* The portico's tall bronze grilles, with warm light behind them. */
  const grille = canvas(256, 512, (g, w, h) => {
    g.fillStyle = "#4a4030"; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(196,150,72," + (0.08 + hash(i) * 0.2) + ")"; g.fillRect(hash(i + 3) * w, hash(i + 90) * h, 14 + hash(i + 40) * 36, 6 + hash(i + 60) * 16); }
    g.strokeStyle = "#1f1d1b"; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, h); g.stroke(); } for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(w, i * 32); g.stroke(); }
    g.lineWidth = 1.5; for (let i = 0; i < 8; i++) for (let j = 0; j < 16; j++) { g.beginPath(); g.moveTo(i * 32, j * 32); g.lineTo(i * 32 + 32, j * 32 + 32); g.moveTo(i * 32 + 32, j * 32); g.lineTo(i * 32, j * 32 + 32); g.stroke(); } g.fillStyle = "#1f1d1b"; for (const j of [150, 330]) g.fillRect(0, j, w, 12);
  });
  /* Pale standing-seam roof. The seams run across the short side of one tile. */
  const seams = canvas(512, 512, (g, w) => { g.fillStyle = "#dcddda"; g.fillRect(0, 0, w, w); for (let i = 0; i < 45; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(120,114,102,0.05)" : "rgba(255,255,255,0.12)"; g.fillRect(hash(i + 7) * w, 0, 12 + hash(i + 3) * 50, w); } g.fillStyle = "rgba(118,118,114,0.45)"; for (let i = 0; i < 16; i++) g.fillRect(i * 32, 0, 2, w); });
  /* The light court's deck: large pavers between darker strips. */
  const pavers = canvas(256, 256, (g, w) => { g.fillStyle = "#6f7268"; g.fillRect(0, 0, w, w); g.fillStyle = "#8b8e83"; g.fillRect(26, 26, w - 26, w - 26); g.fillStyle = "rgba(80,82,74,0.35)"; for (let i = 1; i < 4; i++) { g.fillRect(26 + i * 57, 26, 2, w); g.fillRect(26, 26 + i * 57, w, 2); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(stone, 0xffffff, 0.9), trim: mat(null, 0xd3ccbd, 0.9), streaks: mat(streaks, 0xffffff, 0.9), brick: mat(brick, 0xffffff, 0.95), cement: mat(null, 0xc6c0b1, 0.95), court: mat(null, 0xd3d5ca, 0.9),
    panes: mat(panes, 0xffffff, 0.5, 0.05), wides: mat(wides, 0xffffff, 0.5, 0.05), apron: mat(apron, 0xffffff, 0.9), bronze: mat(bronze, 0xffffff, 0.75, 0.1), rope: mat(rope, 0xffffff, 0.9), medals: mat(medals, 0xffffff, 0.9),
    grille: mat(grille, 0xffffff, 0.6, 0.1), brass: mat(null, 0x8c744e, 0.55, 0.2), dark: mat(null, 0x35383a, 0.85), roof: mat(seams, 0xffffff, 0.9), coping: mat(null, 0xc9ced0, 0.8), walk: mat(null, 0x8f897b, 0.95),
    pavers: mat(pavers, 0xffffff, 0.95), unit: mat(null, 0xa9adad, 0.75, 0.1), sky: mat(null, 0x6f8b84, 0.5, 0.05), tan: mat(null, 0xa98a62, 0.9), green: mat(null, 0x6b7f55, 1),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { stone: [4.8, 4.8], streaks: [6, 1.3], brick: [13, 13], rope: [4.4, 1.15], medals: [2, 0.95], roof: [9.6, 9.6], pavers: [2.55, 2.55] };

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
  /* An upward face from any flat convex ring of [u, y, v] corners. */
  const up = (m, ring) => {
    let a = 0; ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; a += p[0] * q[2] - q[0] * p[2]; });
    const r = a > 0 ? [...ring].reverse() : ring, [w, h] = TILE[m] ?? [1, 1]; face(m, r, r.map(([u, , v]) => [u / w, v / h]));
  };
  /* The four sides of an opening from a to b and y0 to y1, dep metres deep. ends picks from l(eft), r(ight), s(ill), h(ead). */
  const jambs = (F, m, a, b, y0, y1, dep, ends = "lrsh", d = 0) => {
    const p = F.at, i = d - dep;
    if (ends.includes("l")) face(m, [p(a, y0, d), p(a, y0, i), p(a, y1, i), p(a, y1, d)]);
    if (ends.includes("r")) face(m, [p(b, y0, i), p(b, y0, d), p(b, y1, d), p(b, y1, i)]);
    if (ends.includes("s")) face(m, [p(a, y0, d), p(b, y0, d), p(b, y0, i), p(a, y0, i)]);
    if (ends.includes("h")) face(m, [p(a, y1, i), p(b, y1, i), p(b, y1, d), p(a, y1, d)]);
  };
  /* One pane from the double-hung texture, or one from the wide texture, picked by number. */
  const pane = (F, a, b, y0, y1, d, n) => { const i = Math.floor(hash(n) * 8) / 8; rect(F, "panes", a, b, y0, y1, d, [[i, 0], [i + 0.125, 0], [i + 0.125, 1], [i, 1]]); };
  const wide = (F, a, b, y0, y1, d, n) => { const i = Math.floor(hash(n) * 4) / 4; rect(F, "wides", a, b, y0, y1, d, [[0, i + 0.002], [1, i + 0.002], [1, i + 0.248], [0, i + 0.248]]); };
  /* A strip of wall from s0 to s1 and y0 to y1 with a row of windows in it, each [from, to], glass dep metres deep. */
  const row = (F, m, s0, s1, y0, y1, ops, ya, yb, dep, glass, seed, side = m) => {
    if (ya > y0) rect(F, m, s0, s1, y0, ya); if (y1 > yb) rect(F, m, s0, s1, yb, y1);
    let s = s0; ops.forEach(([a, b], i) => { rect(F, m, s, a, ya, yb); jambs(F, side, a, b, ya, yb, dep); glass(F, a, b, ya, yb, -dep, seed + i * 7.3); s = b; }); rect(F, m, s, s1, ya, yb);
  };

  /* ---------- the two street fronts ---------- */
  const north = seg([E, N], [W, N]), east = seg([E, S], [E, N]);
  /* Center of each of a front's 11 bays, from its left end. */
  const bays = (F) => Array.from({ length: 11 }, (_, i) => EDGE + i * (F.L - 2 * EDGE) / 10);
  /* A ledge or band along both fronts. It turns the corner at LaSalle and Monroe. */
  const belt = (m, y0, y1, d, faces = "ftb", d0 = 0) => { box(north, m, -d, north.L, y0, y1, d0, d, faces + "lr"); box(east, m, 0, east.L, y0, y1, d0, d, faces + "l"); };
  /* A square stone panel in relief: a frame, a sunk field and a boss. */
  const panel = (F, s, w, y0, y1) => { box(F, "trim", s - w / 2, s + w / 2, y0, y1, 0, 0.07, "flrtb"); box(F, "apron", s - w / 2 + 0.2, s + w / 2 - 0.2, y0 + 0.2, y1 - 0.2, 0.07, 0.13, "flrtb", [[0.1, 0.32], [0.9, 0.32], [0.9, 0.7], [0.1, 0.7]]); };
  const front = (F, id, lasalle) => {
    const c = bays(F), L = F.L, half = WIN / 2, pairs = c.flatMap((s) => [[s - OFF - half, s - OFF + half], [s + OFF - half, s + OFF + half]]);
    const open = c.map((s, i) => lasalle && i > 2 && i < 8 ? null : [s - 1.42, s + 1.42]).filter(Boolean);
    /* Bays 3 to 9 on LaSalle hold the portico, so the lower wall there is two pieces, with one blank bay each side of the opening. */
    const gate = lasalle ? [c[5] - 10.9, c[5] + 10.9] : null, parts = lasalle ? [[0, gate[0], open.slice(0, 3)], [gate[1], L, open.slice(3)]] : [[0, L, open]];
    parts.forEach(([a, z, ops], j) => {
      /* Ground floor: a plinth and wide shop windows under the first ledge. */
      row(F, "stone", a, z, 0, 3.75, ops, 0.75, 3.2, 0.4, wide, id * 50 + j * 9); box(F, "trim", a, z, 0, 0.55, 0, 0.12, "flrt");
      box(F, "trim", a, z, 3.75, 4.05, 0, 0.28, "flrtb");
      /* Second and third floors: one tall opening per bay with a stone panel between the windows. */
      row(F, "stone", a, z, 4.05, 11.15, ops, 4.35, 10.6, 0.55, () => {}, 0);
      ops.forEach(([p, q], i) => { wide(F, p, q, 4.35, 7.2, -0.55, i * 3 + id + j * 17); wide(F, p, q, 8.7, 10.6, -0.55, i * 5 + id + j * 13); box(F, "trim", p, q, 7.2, 8.7, -0.55, -0.35, "ftb"); box(F, "trim", p - 0.1, q + 0.1, 4.18, 4.35, 0, 0.12, "flrtb"); });
      box(F, "trim", a, z, 11.15, 11.27, 0, 0.05, "ftb"); rect(F, "stone", a, z, 11.15, 11.4);
      /* Fourth floor: a wide window in each bay, and stains above under the ledge. */
      row(F, "stone", a, z, 11.4, 14.55, ops, 12.45, 14.3, 0.4, wide, id * 31 + j * 11); ops.forEach(([p, q]) => box(F, "trim", p - 0.12, q + 0.12, 12.29, 12.45, 0, 0.12, "flrtb"));
    });
    rect(F, "streaks", 0, L, 14.55, 15.55);
    /* Fifth floor: paired windows with raised posts and panels between them. */
    row(F, "stone", 0, L, 15.55, 18.15, pairs, 16.05, 17.95, 0.35, pane, id * 77);
    c.forEach((s) => box(F, "trim", s - 0.24, s + 0.24, 16.1, 17.9, 0, 0.08, "flrtb")); for (let i = 0; i < 10; i++) { const m = (c[i] + c[i + 1]) / 2; box(F, "trim", m - 1.1, m + 1.1, 16.15, 17.85, 0, 0.06, "flrtb"); } for (const m of [0.98, L - 0.98]) box(F, "trim", m - 0.8, m + 0.8, 16.15, 17.85, 0, 0.06, "flrtb");
    /* Floors 6 to 17: full-height piers with windows and carved panels set back between them. */
    const y0 = 18.15, y1 = 63.1; let s = 0;
    pairs.forEach(([a, b], i) => {
      rect(F, "stone", s, a, y0, y1); s = b; jambs(F, "trim", a, b, y0, y1, 0.42, "lr");
      for (let k = 0; k < 12; k++) { const y = SILL + k * FLOOR; pane(F, a, b, y, y + TALL, -0.42, i * 3.1 + k * 17 + id * 40); box(F, "apron", a, b, k === 11 ? y + TALL : y + TALL, k === 11 ? y1 : y + FLOOR, -0.42, -0.24, "ftb", [[0, 0], [1, 0], [1, 1], [0, 1]]); }
    });
    rect(F, "stone", s, L, y0, y1);
    /* Floor 18: windows and square panels between two ledges. */
    row(F, "stone", 0, L, 63.1, 65.65, pairs, 63.55, 65.35, 0.35, pane, id * 91);
    /* Floors 19 to 21: tall arched windows in pairs, with a slim twisted column between the two of each pair. */
    const a0 = 67.15, spring = 75.25, a1 = 77.05, R = half, n = 8; s = 0; rect(F, "stone", 0, L, 66.6, a0);
    pairs.forEach(([a, b], i) => {
      rect(F, "stone", s, a, a0, a1); s = b; jambs(F, "trim", a, b, a0, spring, 0.42, "lrs"); const mid = (a + b) / 2, arc = (k) => [mid - R * Math.cos(k / n * Math.PI), spring + R * Math.sin(k / n * Math.PI)];
      for (let k = 0; k < n; k++) {
        const [p, q] = [arc(k), arc(k + 1)]; face("stone", [F.at(p[0], p[1]), F.at(q[0], q[1]), F.at(q[0], a1), F.at(p[0], a1)], [p, q, [q[0], a1], [p[0], a1]].map(([x, y]) => [x / 4.8, y / 4.8]));
        face("trim", [F.at(p[0], p[1], -0.42), F.at(q[0], q[1], -0.42), F.at(q[0], q[1]), F.at(p[0], p[1])]);
        const o = (k2, r) => [mid - r * Math.cos(k2 / n * Math.PI), spring + r * Math.sin(k2 / n * Math.PI)], [A, B, C, D] = [o(k, R + 0.02), o(k + 1, R + 0.02), o(k + 1, R + 0.24), o(k, R + 0.24)]; face("trim", [A, B, C, D].map(([x, y]) => F.at(x, y, 0.07)));
      }
      const v = Math.floor(hash(i * 11 + id) * 8) / 8, top = Array.from({ length: n + 1 }, (_, k) => arc(n - k)); face("panes", [F.at(a, 74.15, -0.42), F.at(b, 74.15, -0.42), ...top.map(([x, y]) => F.at(x, y, -0.42))], [[v, 0], [v + 0.125, 0], ...top.map(([x, y]) => [v + 0.125 * (x - a) / WIN, (y - 74.15) / 1.8])]);
      pane(F, a, b, a0, 69, -0.42, i * 9 + id); pane(F, a, b, 70.55, 72.6, -0.42, i * 13 + id); for (const [p, q] of [[69, 70.55], [72.6, 74.15]]) box(F, "bronze", a, b, p, q, -0.42, -0.3, "ftb", [[0, 0], [1, 0], [1, 1], [0, 1]]);
    });
    rect(F, "stone", s, L, a0, a1);
    c.forEach((m) => { const p = F.at(m, 0, 0.02); drum("trim", p[0], p[2], 0.15, a0 + 0.35, spring - 0.3, 8); box(F, "trim", m - 0.26, m + 0.26, a0, a0 + 0.35, 0, 0.24, "flrt"); box(F, "trim", m - 0.26, m + 0.26, spring - 0.3, spring, 0, 0.24, "flrtb"); });
    /* Floor 22: windows and square panels under the cornice. */
    row(F, "stone", 0, L, a1, 80.1, pairs, 77.6, 79.35, 0.35, pane, id * 63); rect(F, "stone", 0, L, 80.1, EAVE);
    for (const [p, q] of [[63.6, 65.3], [77.65, 79.3]]) { c.forEach((m) => box(F, "trim", m - 0.2, m + 0.2, p, q, 0, 0.08, "flrtb")); for (let i = 0; i < 10; i++) panel(F, (c[i] + c[i + 1]) / 2, 1.75, p, q); for (const m of [1, L - 1]) panel(F, m, 1.6, p, q); }
    /* The arcade under the cornice: a small bracket every meter, with a round arch between each two. */
    const m = Math.round(L / 1.02), t = L / m;
    for (let i = 0; i < m; i++) {
      const x = (i + 0.5) * t; box(F, "trim", x - 0.14, x + 0.14, 80.2, 81.05, 0, 0.42, "flrb"); if (i === m - 1) continue;
      const r = t / 2 - 0.14, mid = x + t / 2, o = Array.from({ length: 6 }, (_, k) => [mid - r * Math.cos(k / 5 * Math.PI), 80.75 + r * Math.sin(k / 5 * Math.PI)]);
      for (let k = 0; k < 5; k++) { const [p, q] = [o[k], o[k + 1]]; face("trim", [F.at(p[0], p[1], 0.42), F.at(q[0], q[1], 0.42), F.at(q[0], 81.4, 0.42), F.at(p[0], 81.4, 0.42)]); face("trim", [F.at(p[0], p[1], 0), F.at(q[0], q[1], 0), F.at(q[0], q[1], 0.42), F.at(p[0], p[1], 0.42)]); }
      rect(F, "trim", x - 0.14, x + 0.14, 81.05, 81.4, 0.42); if (!i) rect(F, "trim", 0, x - 0.14, 80.75, 81.4, 0.42); if (i === m - 2) rect(F, "trim", x + t + 0.14, L, 80.75, 81.4, 0.42);
    }
    rect(F, "trim", L - t / 2 - 0.14, L - t / 2 + 0.14, 81.05, 81.4, 0.42);
  };
  front(north, 1, false); front(east, 2, true); box(north, "trim", -0.42, 0, 80.75, 81.4, 0, 0.42, "flb");
  /* Ledges and carved bands that run round both fronts, lowest first. */
  belt("trim", 15.55, 15.75, 0.2); belt("trim", 15.75, 15.98, 0.34); belt("rope", 18.2, 19.3, 0.14); belt("trim", 19.3, 19.48, 0.28); belt("trim", 19.48, 19.72, 0.46); belt("trim", 62.95, 63.3, 0.24); belt("medals", 65.65, 66.55, 0.13); belt("trim", 66.55, 66.75, 0.3); belt("trim", 66.75, 67, 0.48); belt("trim", 77.05, 77.4, 0.2); belt("trim", 79.6, 79.85, 0.15); belt("trim", 81.4, 81.75, 0.68); belt("trim", 81.75, EAVE + 0.1, 0.9);

  /* ---------- the portico on LaSalle ---------- */
  {
    const F = east, P = (F.L - 2 * EDGE) / 10, c = EDGE + 5 * P, hw = 8.75, back = -2.3, cap = 11.75, out = 0.3;
    /* Stone blocks each side of the opening, and its side walls, ceiling and floor. */
    for (const [a, b, e] of [[c - 10.9, c - hw, "l"], [c + hw, c + 10.9, "r"]]) { box(F, "stone", a, b, 0, cap, 0, out, "f" + e); box(F, "trim", a, b, 10.75, 11.05, out, out + 0.12, "flrtb"); box(F, "trim", a, b, 0, 0.55, out, out + 0.12, "flrt"); }
    jambs(F, "stone", c - hw, c + hw, 0, cap, out - back, "lrh", out); face("walk", [F.at(c - hw, 0.12, out), F.at(c + hw, 0.12, out), F.at(c + hw, 0.12, back), F.at(c - hw, 0.12, back)]); rect(F, "trim", c - hw, c + hw, 0, 0.12, out);
    /* The wall behind the columns, with three tall grilles and three bronze entrances. */
    const doors = [-P, 0, P].map((o) => [c + o - 1.6, c + o + 1.6]); let s = c - hw;
    for (const [a, b] of doors) { rect(F, "stone", s, a, 0, cap, back); s = b; rect(F, "stone", a, b, 10.35, cap, back); jambs(F, "trim", a, b, 0, 10.35, 0.35, "lrh", back); rect(F, "grille", a, b, 3.2, 10.35, back - 0.35, [[0, 0], [1, 0], [1, 2.2], [0, 2.2]]); rect(F, "dark", a, b, 0, 3.2, back - 0.35); }
    rect(F, "stone", s, c + hw, 0, cap, back);
    for (const o of [-P, 0, P]) {
      const m = c + o; box(F, "brass", m - 1.38, m + 1.38, 0.12, 3.05, back - 0.3, back + 1.05, "flr"); box(F, "brass", m - 1.5, m + 1.5, 3.05, 3.3, back - 0.3, back + 1.2); box(F, "brass", m - 1.2, m + 1.2, 3.3, 3.55, back - 0.3, back + 0.95);
      box(F, "dark", m - 0.78, m + 0.78, 0.14, 2.45, back + 1.05, back + 1.1, "flrt"); for (const q of [-0.78, 0, 0.78]) box(F, "brass", m + q - 0.05, m + q + 0.05, 0.14, 2.45, back + 1.1, back + 1.17, "flrt"); for (const q of [-1.2, 1.2]) box(F, "brass", m + q - 0.14, m + q + 0.14, 0.14, 3.05, back + 1.05, back + 1.18, "flr");
    }
    /* Four fluted Ionic columns: a round base, a shaft that narrows upward, a scroll at each side of the capital. */
    for (const o of [-1.5, -0.5, 0.5, 1.5]) {
      const [u, , v] = F.at(c + o * P, 0, out - 0.95), n = 40, ring = (r, y) => Array.from({ length: n }, (_, i) => { const t = i / n * 2 * Math.PI, q = r * (i % 2 ? 0.93 : 1); return [u + q * Math.cos(t), y, v - q * Math.sin(t)]; });
      drum("trim", u, v, 1.06, 0.12, 0.42, 24); drum("trim", u, v, 0.97, 0.42, 0.66, 24);
      const lo = ring(0.89, 0.66), hi = ring(0.76, 10.9); for (let i = 0; i < n; i++) { const j = (i + 1) % n; face("trim", [lo[i], lo[j], hi[j], hi[i]]); }
      drum("trim", u, v, 0.82, 10.9, 11.15, 24); box(F, "trim", c + o * P - 0.94, c + o * P + 0.94, 11.3, cap, out - 1.8, out - 0.12);
      for (const q of [-0.82, 0.82]) for (const [d0, d1] of [[out - 1.88, out - 0.04]]) {
        const k = 14, e = (i, d) => F.at(c + o * P + q + 0.4 * Math.cos(i / k * 2 * Math.PI), 11.16 + 0.4 * Math.sin(i / k * 2 * Math.PI), d);
        for (let i = 0; i < k; i++) face("trim", [e(i, d1), e(i, d0), e(i + 1, d0), e(i + 1, d1)]); face("trim", Array.from({ length: k }, (_, i) => e(i, d1))); face("trim", Array.from({ length: k }, (_, i) => e(k - i, d0)));
        const b = (i) => F.at(c + o * P + q + 0.15 * Math.cos(i / 8 * 2 * Math.PI), 11.16 + 0.15 * Math.sin(i / 8 * 2 * Math.PI), d1 + 0.06); face("apron", Array.from({ length: 8 }, (_, i) => b(i)));
      }
    }
    /* The entablature: stepped beam, plain frieze (the bank's sign is left out), dentils and a deep cornice. */
    const a = c - 10.9, b = c + 10.9; box(F, "trim", a, b, cap, 12.05, 0, out + 0.05, "flrb"); box(F, "trim", a, b, 12.05, 12.38, 0, out + 0.13, "flrb"); box(F, "trim", a, b, 12.38, 12.52, 0, out + 0.22); box(F, "stone", a, b, 12.52, 13.5, 0, out + 0.06, "flr"); box(F, "trim", a, b, 13.5, 13.7, 0, out + 0.2, "flrtb");
    for (let i = 0; i < 48; i++) { const x = a + (i + 0.5) * (b - a) / 48; box(F, "trim", x - 0.13, x + 0.13, 13.7, 13.95, 0, out + 0.36, "flrb"); } box(F, "trim", a, b, 13.7, 13.95, 0, out + 0.18, "flr");
    box(F, "trim", a - 0.35, b + 0.35, 13.95, 14.35, 0, 1.15); box(F, "trim", a - 0.5, b + 0.5, 14.35, 14.8, 0, 1.4);
  }

  /* ---------- the west and south sides ---------- */
  /* The west wall: one bare brick face with a pale cement coat on its lower part and a block of windows on the top five floors. */
  const west = seg([W, N], [W, S]), at = (v) => v - N, P0 = at(-20.8), P1 = at(22.3), CEM = 36;
  const cols = [-20, -17.6, -15.1, -12.1, -9.7, -6.6, -4.2].map((v) => [at(v) - 0.62, at(v) + 0.62]);
  rect(west, "stone", 0, 1.7, 0, EAVE); rect(west, "cement", 1.7, P1, 0, CEM); rect(west, "brick", 1.7, P1, CEM, 63);
  for (let k = 12; k < 17; k++) { const y = SILL + k * FLOOR, lo = k === 12 ? 63 : y - 0.5, hi = k === 16 ? EAVE : y + FLOOR - 0.5; row(west, "brick", 1.7, P1, lo, hi, k === 16 ? cols.slice(1) : cols, y, y + 1.8, 0.25, pane, k * 5); }
  face("brick", [west.at(1.7, EAVE), west.at(P0, EAVE), west.at(P0, ROOF), west.at(at(-21.2), ROOF)], [[0.13, 6.32], [0.61, 6.32], [0.61, 6.48], [0.58, 6.48]]); rect(west, "brick", P0, P1, EAVE, PENT); rect(west, "brick", at(16.6), P1, PENT, 91.3);
  /* The ends of the south side's steps, seen from the west. */
  STEPS.slice(1).forEach(([v, , top], i) => { const a = at(STEPS[i][0]), z = at(v); if (top > CEM) { rect(west, "cement", a, z, 0, CEM); rect(west, "brick", a, z, CEM, top); } else rect(west, "cement", a, z, 0, top); });
  /* The south side: five brick walls, each with its floors of paired windows, and a pale ledge on top of all but the first. */
  const southPairs = (F, u0) => bays(north).map((s) => E - s - u0).filter((s) => s > 1.8 && s < F.L - 1.8).reverse().flatMap((s) => [[s - 1.63, s - 0.37], [s + 0.37, s + 1.63]]);
  const floors = [4.6, 8.7, 12.5, 16.1, ...Array.from({ length: 17 }, (_, k) => SILL + k * FLOOR)];
  const stack = (F, m, y0, y1, ops, seed, glass = pane) => { let y = y0; for (const f of floors) { if (f < y0 + 0.15 || f + 1.75 > y1 - 0.15) continue; row(F, m, 0, F.L, y, f + 1.75, ops, f, f + 1.75, 0.25, glass, seed + f); y = f + 1.75; } rect(F, m, 0, F.L, y, y1); };
  STEPS.forEach(([v, y0, y1, end], i) => {
    const F = seg([W, v], [end, v]); stack(F, "brick", y0, y1, southPairs(F, W), i * 100);
    if (i) { const p = STEPS[i - 1]; up("coping", [[W, y1, p[0]], [W, y1, v], [end, y1, v], [end, y1, p[0]]]); box(F, "coping", 0, F.L, y1 - 0.25, y1 + 0.12, 0, 0.12, "flrtb"); }
  });
  /* The southeast corner block stands forward of the steps, at full height: its side facing west, and its narrow south face. */
  for (const [u, v0, v1, y0] of [[9.6, 22.3, 23.8, 76.5], [9.6, 23.8, 25.4, 66.1], [11.9, 25.4, 27.2, 48], [11.9, 27.2, 28.7, 30.3], [11.9, 28.7, S, 0]]) rect(seg([u, v0], [u, v1]), "brick", 0, v1 - v0, y0, u < 10 ? 84 : 83.2);
  { const F = seg([9.6, 25.4], [11.9, 25.4]); rect(F, "brick", 0, F.L, 66.1, 83.6); const G = seg([11.9, S], [E, S]); stack(G, "brick", 0, EAVE, southPairs(G, 11.9).filter(([, b]) => b < G.L - 2.2), 900); box(G, "stone", G.L - 1.7, G.L, 0, EAVE, 0, 0.06, "flt"); }

  /* ---------- the light court ---------- */
  {
    const [u0, u1, v0, v1] = COURT; flat("pavers", u0, u1, v0, v1, DECK);
    /* Each wall faces into the court. Three-part windows fill the middle, with a single one near each end. */
    for (const [F, n, id] of [[seg([u0, v0], [u1, v0]), 5, 1], [seg([u1, v0], [u1, v1]), 3, 2], [seg([u1, v1], [u0, v1]), 5, 3], [seg([u0, v1], [u0, v0]), 3, 4]]) {
      const mid = F.L / 2, t = n === 5 ? 5.15 : 5.3, ops = [[0.7, 1.9], ...Array.from({ length: n }, (_, i) => [mid + (i - (n - 1) / 2) * t - 1.85, mid + (i - (n - 1) / 2) * t + 1.85]), [F.L - 1.9, F.L - 0.7]].filter(([a], i, o) => i === 0 || a > o[i - 1][1] + 0.3);
      stack(F, "court", DECK, ROOF, ops, id * 200, (G, a, b, y, z, d, q) => (b - a > 2 ? wide : pane)(G, a, b, y, z, d, q));
    }
    /* A few planters on the deck. */
    for (const [a, b, c, d] of [[-13.4, -8.4, -8.2, -7], [-3.4, 1.6, -8.2, -7], [5.4, 10, -8.2, -7], [-13.4, -8.4, 6.6, 7.8], [-3.4, 1.6, 6.6, 7.8], [5.4, 10, 6.6, 7.8]]) { block("unit", a, b, c, d, DECK, DECK + 0.6); block("green", a + 0.15, b - 0.15, c + 0.15, d - 0.15, DECK + 0.6, DECK + 1.1); }
  }

  /* ---------- roof ---------- */
  {
    const [u0, u1, v0, v1] = COURT, H = 21.2, B = 22.3, e = EAVE + 0.1;
    /* A flat ring round the court, and slopes down to the two streets and to the corner block's south edge. */
    flat("roof", W, H, -H, v0, ROOF); flat("roof", W, H, v1, B, ROOF); flat("roof", W, u0, v0, v1, ROOF); flat("roof", u1, H, v0, v1, ROOF);
    const drop = (v) => ROOF - (v - B) / (S - B) * (ROOF - e);
    up("roof", [[W, e, N], [E, e, N], [H, ROOF, -H], [W, ROOF, -H]]); up("roof", [[E, e, N], [E, e, S], [H, ROOF, B], [H, ROOF, -H]]); up("roof", [[11.9, ROOF, B], [H, ROOF, B], [E, e, S], [11.9, e, S]]); up("roof", [[9.6, ROOF, B], [11.9, ROOF, B], [11.9, drop(25.4), 25.4], [9.6, drop(25.4), 25.4]]);
    /* Copings: round the court, on the south edge and on the west wall. */
    const lip = (a, b, c, d, y, h = 0.4) => block("coping", a, b, c, d, y, y + h);
    lip(u0 - 0.4, u1 + 0.4, v0 - 0.4, v0 - 0.02, ROOF); lip(u0 - 0.4, u1 + 0.4, v1 + 0.02, v1 + 0.4, ROOF); lip(u0 - 0.4, u0 - 0.02, v0, v1, ROOF); lip(u1 + 0.02, u1 + 0.4, v0, v1, ROOF); lip(-21, 9.6, B - 0.45, B + 0.06, ROOF - 0.05); lip(9.54, 9.95, B, 25.06, 82.9, 1.45); lip(9.54, 12.25, 25.06, 25.46, 82.9, 1); lip(11.84, 12.25, 25.46, S + 0.1, 82, 1.45); lip(12.25, E - 0.06, S - 0.4, S + 0.1, 82, 0.4); lip(W - 0.06, W + 0.4, N + 0.1, -21, 82.2, 0.9);
    /* The penthouse: a long part on the west wall, a wider part at its north end, and a taller tank room at its south end. */
    const wall = (m, u, v, x, y, y0, y1) => { const F = seg([u, v], [x, y]); rect(F, m, 0, F.L, y0, y1); };
    wall("brick", -16.8, -20.8, W, -20.8, 82.2, PENT); wall("cement", -16.8, -12, -16.8, -20.8, ROOF, PENT); wall("cement", -21, -12, -16.8, -12, ROOF, PENT); wall("cement", -21, B, -21, -12, ROOF, PENT); wall("brick", W, B, -21, B, ROOF, PENT);
    flat("roof", W, -16.8, -20.8, -12, PENT); flat("roof", W, -21, -12, B, PENT);
    for (const [a, b, c, d] of [[W - 0.06, -16.75, -20.86, -20.45], [-17.15, -16.75, -20.45, -11.95], [-21.35, -17.15, -12.35, -11.95], [-21.35, -20.95, -11.95, B + 0.06], [W - 0.06, W + 0.36, -20.45, 14.6]]) lip(a, b, c, d, PENT, 0.35);
    wall("brick", -21.4, 16.6, W, 16.6, PENT, 91.3); wall("brick", -21.4, B, -21.4, 16.6, PENT, 91.3); wall("brick", W, B, -21.4, B, PENT, 91.3); flat("roof", W, -21.4, 16.6, B, 91.3); for (const [a, b, c, d] of [[W - 0.06, -21.34, 16.54, 16.9], [W - 0.06, -21.34, 21.95, B + 0.06], [W - 0.06, W + 0.32, 16.9, 21.95], [-21.7, -21.34, 16.9, 21.95]]) lip(a, b, c, d, 91.3, 0.25);
    /* The chimney, and the equipment on the penthouse. */
    block("dark", W + 0.4, -25.2, 14.6, 16.5, PENT, 90.2); drum("dark", -26.8, 15.6, 0.95, 90.2, 93, 16); drum("unit", -26.8, 15.6, 1.02, 92.7, 92.95, 16, "dark");
    block("sky", -27.2, -23.9, -16.4, -13.2, PENT, 90.6); for (const [a, b, c, d, h] of [[-20.7, -18.8, -18.4, -17.1, 0.5], [-21, -19.6, -14.9, -13.7, 0.5], [-24.1, -22.9, -17.7, -16.4, 0.8], [-25.2, -23.5, -6.3, -4.2, 1.1], [-26.8, -25, -19.9, -18.9, 0.5]]) block("unit", a, b, c, d, PENT, PENT + h);
    /* Walkways on the roofs, slightly raised. */
    for (const [a, b, c, d, y] of [[-23.1, -22.4, -15.7, 16.4, PENT], [-15, 17.2, -16.4, -15.6, ROOF], [16.5, 17.2, -15.6, 16.5, ROOF], [-15, 17.2, 15.8, 16.5, ROOF], [16.3, 17, -21, -16.4, ROOF], [10.3, 11, 16.5, 20, ROOF], [-20.2, -19.4, -7, -2.3, ROOF], [-17.8, -17, -7, 5, ROOF]]) block("walk", a, b, c, d, y, y + 0.09);
    /* Skylights on the slopes: four toward Monroe, four toward LaSalle. */
    const yN = (v) => ROOF - (-H - v) / (-H - N) * (ROOF - e), glaze = (a, b, c, d, y) => { block("coping", a, b, c, d, y - 0.5, y + 0.3); for (const i of [0, 1]) { const w = (b - a) > (d - c); const [p, q, r, t] = w ? [a + 0.15 + i * (b - a) / 2, a + (i + 1) * (b - a) / 2 - 0.15, c + 0.15, d - 0.15] : [a + 0.15, b - 0.15, c + 0.15 + i * (d - c) / 2, c + (i + 1) * (d - c) / 2 - 0.15]; block("sky", p, q, r, t, y + 0.3, y + 0.38); } };
    for (const u of [-4.65, 0.25, 5, 10]) glaze(u - 1.8, u + 1.8, -22.8, -21.2, yN(-22)); for (const v of [-16, -11.1, -1, 4.1]) glaze(20.8, 22.5, v - 1.75, v + 1.75, ROOF);
    /* Two rows of round vents, stubs along the ridges, hatches and small units. */
    for (const u of [-13.7, -12.3, -10.8, -9.6, -8.1, -6.7, -5.3, -4, -2.4, -0.9, 0.6, 2, 3.2, 4.5, 5.9, 7.3]) drum("unit", u, u < -3 ? -17.2 : -16.65, 0.22, ROOF, ROOF + 0.6, 6); for (const u of [-13.7, -12.2, -10.8, -9.4, -3.7, -2.2, -0.7, 0.6, 1.9, 3.2, 4.4, 5.8, 7.2]) drum("unit", u, u < -5 ? -15.3 : -14.8, 0.22, ROOF, ROOF + 0.6, 6);
    for (const u of [-12, -7.1, -2.3, 2.6, 7.4, 13.2]) drum("coping", u, -21, 0.18, ROOF, ROOF + 0.7, 6); for (const u of [-16.5, -11.6, -6.8, -1.9, 3, 7.8]) drum("dark", u, 15.5, 0.15, ROOF, ROOF + 0.5, 6);
    block("unit", -7.5, -5, -15.7, -12.9, ROOF, 85.5); block("dark", 14.5, 16.1, -18, -17, ROOF, 85.4); block("unit", W + 0.7, -26.3, N + 0.9, -24.8, 82.3, 85);
    for (const [u, v] of [[20.5, -27.1], [23.4, -27.1], [20.5, -25.5], [23.4, -25.5], [24.6, 20.4], [26.1, 20.4], [24.6, 23.4], [26.1, 23.4]]) block("coping", u - 0.45, u + 0.45, v - 0.45, v + 0.45, 82, v < 0 ? yN(v) + 0.45 : ROOF - (u - H) / (E - H) * (ROOF - e) + 0.45);
    block("dark", 23.2, 25, 17.6, 19.6, 82.5, 84.6); block("dark", 12.6, 14.4, 17.5, 19.3, ROOF, 84.7); block("tan", 13.6, 18, 22.2, 25, 82.6, 85.3); for (const u of [15, 16.5]) block("dark", u, u + 0.12, 22.2, 25, 85.3, 85.42);
    /* Ducts and a cooling unit on the low roof between the penthouse and the court. */
    block("unit", -20.8, -16.1, 7.3, 10.4, ROOF, 88.2); block("dark", -20, -17, 11, 12.8, ROOF, 85.3); block("unit", -18.4, -17.4, 14.3, 20.6, ROOF + 0.4, 85.7); block("unit", -20, -16.2, 14.9, 15.9, ROOF + 0.2, 85.6); block("unit", -20, -16.2, 19.4, 20.5, ROOF + 0.2, 85.6); block("unit", -16.9, -16, 17.4, 20.5, ROOF, 86); block("dark", -20.1, -18.5, 16.2, 18.8, ROOF, 85.1);
  }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "120 S LaSalle St, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_120_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
