/*
 * 200 North LaSalle, 200 N LaSalle St, Chicago, at the northwest corner of LaSalle and Lake, as it stands today. Exterior only.
 * A 30-story office tower finished in 1984, designed by Wojciech Madeyski of Perkins & Will; OpenStreetMap still calls it Florsheim Tower.
 * Blue-green windows and pale mint glass bands wrap a plan that steps back in corners on the LaSalle, Lake and west sides. Windows drop lower beside every outside corner.
 *
 * LaSalle (east) and Lake (south) are the street fronts. The north wall faces an alley behind 222 N LaSalle. The tower stands clear on the west; only the low
 * one-story wing there touches its neighbor, the Trustees System building, so the wing's west wall is the only party wall.
 *
 * Measured: outline and center (OpenStreetMap way 124865466); main roof 107.4 m, penthouse 113.1 m, low wing 4.2 m (2022 LiDAR); roof layout (2025 aerial).
 * The published height is 107.3 m (352 ft), the main roof.
 * Scaled from photos of 2012 to 2019: floor height 3.69 m, first sill 15.7 m, glass bands 1.15 m deep at corners and 1.87 m between, panes 1.5 m wide, the lower
 * glass wall's rows and the mint glass canopy at the corner. Expect about 0.3 m, more in the lowest floors.
 * Assumed: the west and north walls below the top floors (same system as the street fronts), the north and west ground floor, the low wing's walls, heights of small roof parts.
 * Left out: lettering, shop signs, planters, the Loop elevated structure on Lake St.
 * Sources and licenses: 200-n-lasalle.md. About 29,400 triangles, 18 materials.
 * Replaces OpenStreetMap way 124865466 (tower and low wing are one outline there).
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east and v south from the outline's center.
 */
export const NORTH_LASALLE_200_CENTRE = [-87.6331064, 41.8860574];
export const NORTH_LASALLE_200_BBOX = [-87.633530, 41.885842, -87.632685, 41.886272];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6335154, 41.88626], [-87.6330317, 41.8862613], [-87.632699, 41.8862622], [-87.6326974, 41.8861774], [-87.6326979, 41.8861323], [-87.632742, 41.8861322], [-87.6327415, 41.8860207], [-87.6327789, 41.8860206], [-87.6327788, 41.8859899], [-87.6327784, 41.8859106], [-87.6328875, 41.8859103], [-87.6329249, 41.8859102], [-87.6329248, 41.8858816], [-87.6330715, 41.8858813], [-87.6330714, 41.8858525], [-87.6333003, 41.8858526], [-87.6333024, 41.88596], [-87.633338, 41.8859607], [-87.6333382, 41.8859925], [-87.6333384, 41.8860242], [-87.6334094, 41.886023], [-87.6334236, 41.8860091], [-87.6334386, 41.8860092], [-87.6334537, 41.8860092], [-87.6334711, 41.8860219], [-87.6335124, 41.886022]];
/* The tower's corners in plan, counterclockwise from the southwest, squared from the outline and the LiDAR. */
const PLAN = [[-16.15, 22.7], [2.9, 22.7], [2.9, 19.55], [15.05, 19.55], [15.05, 16.33], [27.15, 16.33], [27.15, 4.07], [30.2, 4.07], [30.2, -8.3], [33.85, -8.3], [33.85, -22.6], [-22.5, -22.6], [-22.5, -1.2], [-19.2, -1.2], [-19.2, 10.8], [-16.15, 10.8]];
/* The walls, by their first corner, whose lowest glass band sits one floor lower: the LaSalle block's north part, the alley and the northwest block. */
const LOWER = [8, 9, 10, 11, 12];
/* The walls with a plain service ground floor: the alley and the northwest block. */
const SERVICE = [10, 11, 12];
/* First full sill, floor height, tall window height, how much higher the sills are between corners, number of rows, pane width, narrow corner pane. */
const SILL = 15.7, FLOOR = 3.69, TALL = 2.54, RISE = 0.72, ROWS = 25, WIDE = 1.5, NARROW = 0.75;
/* Heights: parapet, main roof, penthouse rim, penthouse roof, floor of the equipment well, low wing. */
const TOP = 108, DECK = 107.4, PENT = 113.1, LID = 112.7, WELL = 107.9, WING = 4.2;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function northLaSalle200BuildingFootprints(origin = NORTH_LASALLE_200_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildNorthLaSalle200({ THREE, origin = NORTH_LASALLE_200_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Fine speckle in two shades. */
  const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "rgba(70,66,58," + a + ")" : "rgba(255,255,255," + a + ")"; g.fillRect(hash(i) * w, hash(i + 0.4) * h, 3, 3); } };
  /* 64 panes of glass, 8 by 8, from dark to bright. Rows 0 to 5: office windows, blue-green, some with blinds. Rows 6 and 7: the darker glass of the lowest floors. */
  const glass = canvas(1024, 1024, (g) => { for (let n = 0; n < 64; n++) {
    const x = (n % 8) * 128, y = Math.floor(n / 8) * 128, low = n >= 48, t = low ? (n - 48) / 15 : n / 47, mix = (a, b) => a.map((v, i) => v + (b[i] - v) * t), base = low ? mix([44, 52, 55], [66, 84, 96]) : mix([66, 96, 104], [132, 172, 190]), s = g.createLinearGradient(x, y, x + 60, y + 128);
    s.addColorStop(0, tone(base, 12)); s.addColorStop(0.55, tone(base, -4)); s.addColorStop(1, tone(base, 5)); g.fillStyle = s; g.fillRect(x, y, 128, 128);
    if (!low && hash(n + 5) > 0.74) { g.fillStyle = "rgba(196,206,196,0.3)"; g.fillRect(x, y, 128, 30 + hash(n + 60) * 60); }
    if (hash(n + 90) > 0.6) { g.fillStyle = "rgba(210,226,226,0.09)"; g.beginPath(); g.moveTo(x + 20, y + 128); g.lineTo(x + 84, y); g.lineTo(x + 116, y); g.lineTo(x + 52, y + 128); g.fill(); }
  } });
  /* 16 panels of the pale mint band glass, 4 by 4, with slight differences and faint streaks. */
  const mint = canvas(512, 512, (g) => { for (let n = 0; n < 16; n++) { const x = (n % 4) * 128, y = Math.floor(n / 4) * 128; g.fillStyle = tone([186, 214, 200], (hash(n + 3) - 0.5) * 11); g.fillRect(x, y, 128, 128); for (let i = 0; i < 3; i++) { g.fillStyle = "rgba(96,120,110,0.045)"; g.fillRect(x + hash(n * 3 + i) * 118, y, 4 + hash(n + i) * 8, 128); } } });
  /* The mint glass canopy: tall sheets, a touch bluer than the bands. */
  const sheet = canvas(256, 256, (g, w, h) => { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#b4dccb"); s.addColorStop(0.7, "#c3e6d6"); s.addColorStop(1, "#a9d2c1"); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(96,132,118,0.55)"; g.fillRect(0, 0, 3, h); g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(3, 0, 4, h); });
  /* Four storefront panes: clear glass over a lit room, some with a door rail. */
  const shop = canvas(1024, 512, (g, w, h) => { for (let n = 0; n < 4; n++) { const x = n * 256, s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#a08a62"); s.addColorStop(0.18, "#6a6252"); s.addColorStop(0.6, "#4a504e"); s.addColorStop(1, "#3c403e"); g.fillStyle = s; g.fillRect(x, 0, 256, h); for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(222,190,130,0.16)"; g.fillRect(x + hash(n * 7 + i) * 200, 30 + hash(n + i * 3) * 160, 50, 12); } g.fillStyle = "rgba(190,210,208,0.10)"; g.fillRect(x + 30 + n * 20, 0, 70, h); if (n % 2) { g.fillStyle = "#b9bab6"; g.fillRect(x, 268, 256, 9); g.fillRect(x, h - 26, 256, 26); } } });
  /* Roof membrane with seams, scuffs and stains. */
  const roofing = (base, seam) => canvas(512, 512, (g, w, h) => { g.fillStyle = tone(base, 0); g.fillRect(0, 0, w, h); speck(g, w, h, 1500, 0.06); for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(110,104,90,0.06)"; g.beginPath(); g.arc(hash(i + 2) * w, hash(i + 50) * h, 20 + hash(i) * 44, 0, 7); g.fill(); } g.fillStyle = seam; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, h); });
  /* Metal panels, one per picture, with dark joints. */
  const panels = (base) => canvas(256, 256, (g, w, h) => { g.fillStyle = tone(base, 0); g.fillRect(0, 0, w, h); speck(g, w, h, 300, 0.035); g.fillStyle = "rgba(70,74,76,0.4)"; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); });
  /* A round fan on top of a cooling tower cell. */
  const fan = canvas(512, 512, (g, w) => { const c = w / 2; g.fillStyle = "#e3e4df"; g.fillRect(0, 0, w, w); g.fillStyle = "#474f54"; g.beginPath(); g.arc(c, c, 222, 0, 7); g.fill(); g.strokeStyle = "#c3c9cb"; g.lineWidth = 34; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(c + 40 * Math.cos(a), c + 40 * Math.sin(a)); g.lineTo(c + 205 * Math.cos(a + 0.12), c + 205 * Math.sin(a + 0.12)); g.stroke(); } g.fillStyle = "#9aa1a5"; g.beginPath(); g.arc(c, c, 48, 0, 7); g.fill(); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    glass: mat(glass, 0xffffff, 0.5, 0.15), mint: mat(mint, 0xffffff, 0.55, 0.05), sheet: mat(sheet, 0xffffff, 0.55), shop: mat(shop, 0xffffff, 0.55, 0.1), bar: mat(null, 0xd2cbc3, 0.6, 0.15), rail: mat(null, 0x9c9a94, 0.65, 0.15), concrete: mat(null, 0xb3aa98, 0.9),
    panel: mat(panels([168, 170, 168]), 0xffffff, 0.75, 0.1), band: mat(null, 0xc3c3be, 0.7, 0.1), cap: mat(null, 0xeceae4, 0.85), roof: mat(roofing([205, 202, 191], "rgba(130,126,114,0.32)"), 0xffffff, 0.95), tan: mat(roofing([206, 194, 168], "rgba(130,120,96,0.3)"), 0xffffff, 0.95), wing: mat(roofing([96, 98, 92], "rgba(60,62,56,0.4)"), 0xffffff, 0.95),
    white: mat(panels([222, 221, 217]), 0xffffff, 0.8), unit: mat(null, 0xdcddd9, 0.8, 0.1), fan: mat(fan, 0xffffff, 0.8, 0.1), dark: mat(null, 0x34393a, 0.9), rust: mat(null, 0x9d6f4e, 0.9),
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
  const TILE = { roof: [8, 8], tan: [8, 8], wing: [6, 6], white: [3, 2.8], panel: [3, 1.5] };
  const tile = (m, s, y) => { const [w, h] = TILE[m] ?? [1, 1]; return [s / w, y / h]; };
  /* A wall line from a to b in plan, left to right seen from outside. at(s, y, d) is the point s metres along, y up and d out from the wall. */
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { L, at: (s, y, d = 0) => [a[0] + t[0] * s - t[1] * d, y, a[1] + t[1] * s + t[0] * d] }; };
  const FULL = [[0, 0], [1, 0], [1, 1], [0, 1]];
  /* An upright rectangle on a wall line, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv = null) => { if (s1 - s0 < 1e-4 || y1 - y0 < 1e-4) return; face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? [tile(m, s0, y0), tile(m, s1, y0), tile(m, s1, y1), tile(m, s0, y1)]); };
  /* A raised strip on a wall from depth d0 out to d1: front, top, underside and two ends, less the ones named in skip: t(op), b(ottom), e(nds). */
  const strip = (F, m, s0, s1, y0, y1, d1, d0 = 0, skip = "") => {
    const p = F.at; rect(F, m, s0, s1, y0, y1, d1); if (!skip.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)]); if (!skip.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)]);
    if (!skip.includes("e")) { face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)]); face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)]); }
  };
  /* The four sides of an opening, from the wall's face (depth d0) in to depth d1. */
  const jambs = (F, m, a, b, lo, hi, d0, d1) => { const p = F.at; face(m, [p(a, lo, d0), p(a, lo, d1), p(a, hi, d1), p(a, hi, d0)]); face(m, [p(b, lo, d1), p(b, lo, d0), p(b, hi, d0), p(b, hi, d1)]); face(m, [p(a, hi, d1), p(b, hi, d1), p(b, hi, d0), p(a, hi, d0)]); if (lo > 0.01) face(m, [p(a, lo, d0), p(b, lo, d0), p(b, lo, d1), p(a, lo, d1)]); };
  /* A level rectangle seen from above, and a block with six sides, less the ones named in skip: e, w, n, s, t(op), b(ottom). */
  const flat = (m, u0, u1, v0, v1, y, uv) => { const q = (u, v) => tile(m, u, -v); face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], uv ?? [q(u0, v1), q(u1, v1), q(u1, v0), q(u0, v0)]); };
  const cub = (m, u0, u1, v0, v1, y0, y1, skip = "b") => {
    if (!skip.includes("s")) rect(seg([u0, v1], [u1, v1]), m, 0, u1 - u0, y0, y1); if (!skip.includes("e")) rect(seg([u1, v1], [u1, v0]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("n")) rect(seg([u1, v0], [u0, v0]), m, 0, u1 - u0, y0, y1); if (!skip.includes("w")) rect(seg([u0, v0], [u0, v1]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("t")) flat(m, u0, u1, v0, v1, y1); if (!skip.includes("b")) face(m, [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]]);
  };
  /* An upright cylinder with a top. */
  const drum = (m, top, u, v, r, y0, y1, n = 24) => { const q = (i, y) => [u + r * Math.cos(i * 2 * Math.PI / n), y, v - r * Math.sin(i * 2 * Math.PI / n)]; for (let i = 0; i < n; i++) { face(m, [q(i, y0), q(i + 1, y0), q(i + 1, y1), q(i, y1)]); const t = (j) => [0.5 + 0.45 * Math.cos(j * 2 * Math.PI / n), 0.5 + 0.45 * Math.sin(j * 2 * Math.PI / n)]; face(top, [[u, y1, v], q(i, y1), q(i + 1, y1)], [[0.5, 0.5], t(i), t(i + 1)]); } };

  /* A ledge that follows a run of walls and turns their corners with clean miters. It spans y0 to y1 and reaches from d0 to d metres out. path lists corners left to right seen from outside. */
  const ledge = (path, m, d, y0, y1, d0 = 0) => {
    const nor = path.slice(1).map((b, i) => { const a = path[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; });
    const off = (e) => path.map((p, i) => { const a = nor[i - 1], b = nor[i]; return [p[0] + e * ((a?.[0] ?? 0) + (b?.[0] ?? 0)), p[1] + e * ((a?.[1] ?? 0) + (b?.[1] ?? 0))]; });
    const out = off(d), back = off(d0), P = (q, y) => [q[0], y, q[1]], n = path.length - 1;
    for (let i = 0; i < n; i++) { const F = seg(out[i], out[i + 1]); rect(F, m, 0, F.L, y0, y1); face(m, [P(back[i], y0), P(back[i + 1], y0), P(out[i + 1], y0), P(out[i], y0)]); face(m, [P(out[i], y1), P(out[i + 1], y1), P(back[i + 1], y1), P(back[i], y1)]); }
    face(m, [P(back[0], y0), P(out[0], y0), P(out[0], y1), P(back[0], y1)]); face(m, [P(out[n], y0), P(back[n], y0), P(back[n], y1), P(out[n], y1)]);
  };

  /* ---------- the glass walls ---------- */
  /* A pane of the 8 by 8 glass picture, or of the 4 by 4 mint picture, as corners for rect. */
  const cell = (n, c) => { const e = 0.03 / c, x = (n % c) / c, y = 1 - Math.floor(n / c) / c; return [[x + e, y - 1 / c + e], [x + 1 / c - e, y - 1 / c + e], [x + 1 / c - e, y - e], [x + e, y - e]]; };
  /* Whether the plan turns outward at a corner. */
  const count = PLAN.length, at = (i) => PLAN[(i + count) % count];
  const outward = (i) => { const [a, b, c] = [at(i - 1), at(i), at(i + 1)]; return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) < 0; };
  /*
   * The panes of a wall L metres long, as [left, right, tall]. Beside an outside corner come one narrow pane and two wide ones with lower sills;
   * the panes between have higher sills. Short walls are all tall.
   */
  const paneRow = (L, left, right) => {
    const ends = [NARROW, WIDE, WIDE], out = []; let s = 0; const add = (w, tall) => { out.push([s, s + w, tall]); s += w; };
    if (L < 4.8) { const n = 2, w = (L - NARROW) / n; for (const x of left ? [NARROW, w, w] : [w, w, NARROW]) add(x, true); return out; }
    if (left) for (const x of ends) add(x, true);
    const rest = L - s - (right ? NARROW + 2 * WIDE : 0), n = Math.round(rest / WIDE); for (let i = 0; i < n; i++) add(rest / n, false);
    if (right) for (const x of [...ends].reverse()) add(x, true); return out;
  };
  let pick = 0;
  for (let i = 0; i < count; i++) {
    const F = seg(at(i), at(i + 1)), row = paneRow(F.L, outward(i), outward(i + 1)), first = LOWER.includes(i) ? -1 : 0, service = SERVICE.includes(i), IN = -0.05;
    /* Neighboring panes are gathered into runs that share a sill height, for the long horizontal bars. */
    const runs = []; for (const p of row) { const r = runs[runs.length - 1]; if (r && r[2] === p[2]) r[1] = p[1]; else runs.push([...p]); }
    for (let r = first; r <= ROWS; r++) {
      const sill = SILL + FLOOR * r, head = sill + TALL, under = sill - FLOOR + TALL;
      for (const [a, b, tall] of row) {
        const lo = r === ROWS ? TOP : sill + (tall ? 0 : RISE); rect(F, "mint", a, b, under, lo, 0, cell(Math.floor(hash(++pick) * 16), 4)); if (r === ROWS) continue;
        /* Brighter glass toward the top, with slow waves of reflection and a few odd panes. */
        const wave = 0.5 + 0.22 * Math.sin(i * 1.9 + r * 0.42) + 0.12 * Math.sin(a * 0.55 + r * 0.8 + i) + (r - 12) * 0.012 + (hash(pick + 0.7) - 0.5) * 0.24, n = Math.max(0, Math.min(47, Math.floor(wave * 48)));
        rect(F, "glass", a, b, lo, head, IN, cell(n, 8));
      }
      /* Bars at the head and the sill of each window band. */
      for (const [a, b, tall] of runs) { strip(F, "rail", a, b, under - 0.04, under + 0.04, 0.06, IN, "e"); if (r < ROWS) { const y = sill + (tall ? 0 : RISE); strip(F, "rail", a, b, y - 0.04, y + 0.04, 0.06, IN, "e"); } }
    }
    /* The lowest floors: a dark glass wall in rows, with no mint bands. The narrow panes at the LaSalle and Lake corner show the concrete column behind. */
    const end = SILL + FLOOR * first - FLOOR + TALL, base = service ? 5.3 : 3.9, rows = [base, 5.3, 7, 8.9, 10.5, 12.6, end].filter((y, k, all) => k === 0 || (y > base && y <= end && (y === end || end - y > 1) && y !== all[k - 1]));
    for (let k = 0; k + 1 < rows.length; k++) {
      for (const [a, b] of row) { const post = (i === 4 && b > F.L - 0.01) || (i === 5 && a < 0.01); if (post && rows[k] < 10.4 && rows[k] > 5) rect(F, "concrete", a, b, rows[k], rows[k + 1], IN); else rect(F, "glass", a, b, rows[k], rows[k + 1], IN, cell(48 + Math.floor(Math.min(0.99, 0.25 + k * 0.09 + hash(++pick) * 0.4) * 16), 8)); }
      if (k) strip(F, "rail", 0, F.L, rows[k] - 0.04, rows[k] + 0.04, 0.06, IN, "e");
    }
    /* The ground floor: storefronts under a plain gray band on the streets, metal panels with doors and louvers on the alley. */
    if (service) {
      rect(F, "panel", 0, F.L, 0, 5.3); strip(F, "band", 0, F.L, 5.18, 5.34, 0.12, 0, "e");
      if (i === 10) for (const [a, b, h, m] of [[6, 11, 4.2, "dark"], [14, 19, 4.2, "dark"], [23, 24.2, 2.3, "dark"], [28, 36, 3.6, "rail"], [42, 43.2, 2.3, "dark"]]) { strip(F, m, a, b, m === "rail" ? 1 : 0, h, 0.06, 0, "b"); strip(F, "band", a - 0.15, b + 0.15, h, h + 0.15, 0.12); }
    } else {
      for (const [a, b] of row) rect(F, "shop", a, b, 0, 2.9, IN, (() => { const x = Math.floor(hash(++pick) * 4) / 4; return [[x + 0.004, 0.004], [x + 0.246, 0.004], [x + 0.246, 0.996], [x + 0.004, 0.996]]; })());
      strip(F, "band", 0, F.L, 2.9, 3.9, 0.1, IN, "e"); strip(F, "band", 0, F.L, 0, 0.14, 0.05, IN, "e");
    }
    /* Upright bars between the panes, the full height of the glass. */
    for (const [a] of row.slice(1)) strip(F, "bar", a - 0.035, a + 0.035, service ? 5.34 : 0, TOP - 0.15, 0.1, IN, "tb");
  }
  /* A post on every outside corner. */
  for (let i = 0; i < count; i++) if (outward(i)) { const [u, v] = at(i); cub("bar", u - 0.08, u + 0.08, v - 0.08, v + 0.08, 0, TOP - 0.15, "bt"); }

  /* ---------- the mint glass canopy round the LaSalle and Lake corner ---------- */
  {
    const path = [[15.05, 19.5], [15.05, 16.33], [27.15, 16.33], [27.15, 4.07], [30.15, 4.07]], D = 0.9, off = (d) => path.map((p, i) => { const n = [path[i - 1] && [path[i - 1], p], path[i + 1] && [p, path[i + 1]]].filter(Boolean).map(([a, b]) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; }); return [p[0] + d * n.reduce((s, q) => s + q[0], 0), p[1] + d * n.reduce((s, q) => s + q[1], 0)]; }), out = off(D);
    ledge(path, "sheet", D, 2.75, 5.2, 0);
    /* The sheets' joints, drawn over the plain front, and small dark clips along the top and bottom edges. */
    for (let i = 0; i + 1 < out.length; i++) { const F = seg(out[i], out[i + 1]), n = Math.max(1, Math.round(F.L / WIDE)); for (let k = 0; k < n; k++) rect(F, "sheet", k * F.L / n, (k + 1) * F.L / n, 2.76, 5.19, 0.06, FULL); if (F.L > 4) for (let k = 1; k < n; k++) for (const y of [2.7, 5.1]) strip(F, "dark", k * F.L / n - 0.09, k * F.L / n + 0.09, y, y + 0.16, 0.14, 0.06); }
  }

  /* ---------- the low wing on the west ---------- */
  /* One story between the tower and the building next door, with a driveway south of it. Its walls are assumed. */
  {
    const x0 = -33.85, z0 = -22.5, z1 = 3.8;
    const S = seg([x0, z1], [-19.2, z1]), N = seg([-22.5, z0], [x0, z0]);
    for (const [F, list] of [[S, [[1.5, 6.5, 3.2], [8, 13, 3.2]]], [N, [[1.6, 5.6, 3.2], [7.4, 8.5, 2.3]]]]) { rect(F, "panel", 0, F.L, 0, WING); for (const [a, b, h] of list) { strip(F, "dark", a, b, 0, h, 0.06, 0, "b"); strip(F, "band", a - 0.15, b + 0.15, h, h + 0.15, 0.12); } }
    rect(seg([x0, z0], [x0, z1]), "panel", 0, z1 - z0, 0, WING);
    flat("wing", x0, -22.55, z0, -1.2, WING); flat("wing", x0, -19.25, -1.2, z1, WING);
    cub("band", x0, x0 + 0.35, z0, z1, WING, WING + 0.5); cub("band", x0 + 0.35, -22.6, z0, z0 + 0.35, WING, WING + 0.5); cub("band", x0 + 0.35, -19.3, z1 - 0.35, z1, WING, WING + 0.5);
    cub("unit", -30.5, -28.3, -16.5, -14, WING, WING + 1.3); cub("unit", -30.2, -28.9, -8, -6.7, WING, WING + 0.9);
  }

  /* ---------- the main roof ---------- */
  for (const [a, b, c, d] of [[-22.5, 33.85, -22.6, -8.3], [-22.5, 30.2, -8.3, -1.2], [-19.2, 30.2, -1.2, 4.07], [-19.2, 27.15, 4.07, 10.8], [-16.15, 27.15, 10.8, 16.33], [-16.15, 15.05, 16.33, 19.55], [-16.15, 2.9, 19.55, 22.7]]) flat("roof", a, b, c, d, DECK);
  /* A wide white cap follows every step of the plan. ring(d) is the plan moved d metres out. */
  const ring = (d) => PLAN.map((p, i) => { const n = [[at(i - 1), p], [p, at(i + 1)]].map(([a, b]) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; }); return [p[0] + d * (n[0][0] + n[1][0]), p[1] + d * (n[0][1] + n[1][1])]; });
  {
    const o = ring(0.14), q = ring(-1.3), w = ring(0), P = (p, y) => [p[0], y, p[1]];
    for (let i = 0; i < count; i++) { const j = (i + 1) % count; face("cap", [P(o[i], TOP), P(o[j], TOP), P(q[j], TOP), P(q[i], TOP)]); face("bar", [P(o[i], TOP - 0.15), P(o[j], TOP - 0.15), P(o[j], TOP), P(o[i], TOP)]); face("bar", [P(w[i], TOP - 0.15), P(w[j], TOP - 0.15), P(o[j], TOP - 0.15), P(o[i], TOP - 0.15)]); face("cap", [P(q[j], DECK), P(q[i], DECK), P(q[i], TOP), P(q[j], TOP)]); }
  }
  /* The window washers' track, a thin rail that runs round the roof, and a tan patch on the south. */
  { const path = [[-7, -16.3], [-14.2, -16.3], [-14.2, 20.1], [0.3, 20.1], [0.3, 14.3], [24.5, 14.3], [24.5, -16.3], [18.7, -16.3]]; for (let i = 0; i + 1 < path.length; i++) { const [a, b] = [path[i], path[i + 1]]; cub("tan", Math.min(a[0], b[0]) - 0.1, Math.max(a[0], b[0]) + 0.1, Math.min(a[1], b[1]) - 0.1, Math.max(a[1], b[1]) + 0.1, DECK, DECK + (i % 2 ? 0.16 : 0.22)); } }
  flat("tan", 0.6, 13.6, 14.7, 18.1, DECK + 0.06); cub("dark", 27.7, 28.5, -20.3, -19.5, DECK, DECK + 0.7);

  /* ---------- the penthouse ---------- */
  {
    const a = -6.6, b = 18.4, n = -22.3, s = 3.5, mid = -11.4, W0 = a + 0.5, E0 = b - 1, N0 = n + 0.4, S0 = s - 1;
    /* White panel walls with a flat rim, its roof on the south and an open well for the cooling equipment on the north. */
    cub("white", a, b, n, s, DECK, PENT, "bt"); for (const [u0, u1, v0, v1] of [[a, b, n, N0], [a, b, S0, s], [a, W0, N0, S0], [E0, b, N0, S0]]) flat("cap", u0, u1, v0, v1, PENT);
    const wall = (p, q, lo) => { const F = seg(p, q); rect(F, "white", 0, F.L, lo, PENT); };
    
    flat("roof", W0, E0, mid, S0, LID); wall([E0, S0], [W0, S0], LID); wall([W0, S0], [W0, mid], LID); wall([E0, mid], [E0, S0], LID);
    /* The well: floor, walls and a curb along the roof's edge. */
    flat("tan", W0, E0, N0, mid, WELL); wall([W0, mid], [W0, N0], WELL); wall([E0, N0], [E0, mid], WELL); rect(seg([E0, mid], [W0, mid]), "white", 0, E0 - W0, WELL, LID); cub("cap", W0, E0, mid, mid + 0.3, LID, LID + 0.25);
    /* Two hatches on the roof, and davit sockets along the rim. */
    cub("rust", 0.8, 1.8, -10, -9, LID, LID + 0.35); cub("dark", 11.5, 12.4, -9, -8.1, LID, LID + 0.4); for (let u = -4.5; u < 17; u += 3) cub("unit", u - 0.1, u + 0.1, S0 - 0.45, S0 - 0.05, LID, PENT + 0.05);
    /* The equipment: a tan platform, a small cooling tower and a double one, a dark hatch and pipes. */
    cub("tan", W0 + 0.4, 15.7, N0 + 0.3, -14.9, WELL, 108.9);
    const cooler = (u0, u1, v0, v1, hi, fans, r) => { cub("unit", u0, u1, v0, v1, 108.9, hi); for (const F of [seg([u1, v1], [u1, v0]), seg([u0, v0], [u0, v1]), seg([u0, v1], [u1, v1]), seg([u1, v0], [u0, v0])]) for (let i = 0; i < 3; i++) strip(F, "rail", 0.25, F.L - 0.25, 109.4 + i * 0.6, 109.7 + i * 0.6, 0.06); for (const [u, v] of fans) drum("unit", "fan", u, v, r, hi, hi + 0.5, 24); };
    cooler(1.9, 5, -21.3, -15.6, 111.6, [[3.4, -18.6]], 1.3); cooler(6.3, 14.2, -21.1, -15.4, 111.8, [[8.3, -18.3], [12.1, -18.3]], 1.75);
    cub("unit", -5.4, -3.6, -19.9, -17.6, 108.9, 109.8); cub("dark", -5.1, -3.9, -19.6, -17.9, 109.8, 109.95); for (const v of [-20.4, -18.6, -16.4]) cub("dark", -1.6, 1.9, v, v + 0.3, 109.6, 109.9, ""); for (const v of [-20.4, -16.4]) cub("dark", -1.6, -1.3, v, v + 0.3, 108.9, 109.6, "bt");
  }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "200 North LaSalle, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = NORTH_LASALLE_200_CENTRE;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
