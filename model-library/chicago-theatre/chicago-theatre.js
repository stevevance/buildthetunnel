/*
 * The Chicago Theatre, 175 N State St (Rapp & Rapp for Balaban & Katz, 1921): the six-storey terra cotta front on State
 * St, whose great arched window repeats the Arc de Triomphe in Paris (paired pilasters, an arch with a round rose window,
 * an entablature and a two-storey attic above), the plain buff brick auditorium behind it under a shallow curved roof,
 * the flat-roofed stage house at its east end with a raised block on it, the marquee over the State St sidewalk and the
 * tall vertical "C-H-I-C-A-G-O" blade sign at the facade's north edge. Made for Chicago Cityscape's Development Map
 * (zoom 16-18, 60 degree tilt, beside model-library/state-lake-station/); not in the film. The footprint is OSM way
 * 124873919 only: L-shaped round the Page Brothers Building (OSM way 124873930, 177-191 N State, the corner at State and
 * Lake), which isn't modelled. Nothing is in the roadway; only the marquee and the sign overhang the sidewalk.
 *
 * Coordinates: local metres about CHICAGO_THEATRE_CENTRE (the middle of the bbox of the OSM way): x east, y up, z south.
 * y = 0 is the street grade, 181.1 m NAVD88 (2022 Cook County LiDAR bare earth, 181.0-181.2 m round the building).
 * State St runs due north here, so no grid turn.
 *
 * MEASURED (OSM way 124873919; 2022 Cook County LiDAR DSM on a 2 m grid and a 0.5 m grid in front of the facade,
 * model-library/chicago-theatre/refs/lidar-grid.csv, lidar_grid.py, lidar_fine.py)
 *   - Footprint corners from OSM; the State St face at x -34.7, z +6.9 (the Page Brothers Building's south wall) to
 *     +24.9 (the alley).
 *   - The terra cotta front 27.5 m to the top cornice (DSM 27-28 m, x -34 to -30); the block behind it 33 m (30-34 m).
 *   - The auditorium roof curved across the building: ridge 31 m along z = 0, eaves 23.1 m (north, Lake St) and 23.8 m
 *     (south) (DSM 31, 30, 29, 27, 25, 23-24 m going out from the ridge); it ends at x +23.
 *   - The stage house x +23 to the east wall, flat at 29.3 m; a raised block on it x +25 to +31.5, z -7 to +1, 35.5 m.
 *   - The marquee 6.6 m out from the facade (x -41.3), the whole width of the front, top 4.8 m (DSM 4-5 m).
 *   - The blade sign at z +9.0 to +10.1, 5.8 m out from the facade (x -40.5), top of its frame 32 m (DSM 27-32 m).
 * FROM PHOTOS (Wikimedia Commons, model-library/chicago-theatre/chicago-theatre.md)
 *   - The sign at the facade's north edge: a tall red body with a rounded lower end tucked behind the marquee crest, a
 *     wider crown plaque with round ends, a double gold border with a row of lamps between, white channel letters in a
 *     bold geometric sans with red returns and lamps along their strokes, and a steel frame above the parapet tied back
 *     to the building; the marquee's "CHICAGO" crest at the sign's foot; the arch, pilasters, the
 *     entablature and two rows of attic windows; terra cotta returning along the alley side; buff brick behind.
 * ASSUMED
 *   - Arch opening 6.8 m wide (z +12.1 to +18.9), springing at 13.2 m, outer frame radius 4.5 m, centred at z +15.5;
 *     pilasters 1 m wide at z +9.9 and +20.1; entablature 21-22.2 m; top cornice 26.6-27.5 m; the terra cotta front 5.7 m
 *     deep (to x -29), where the DSM steps up.
 *   - Marquee body 3.0-4.8 m (3 m clearance), crest 4.8-6.8 m; sign body x -40.3 to -35.6, its round end 5.6-8.0 m,
 *     crown plaque x -40.75 to -35.15 at 27.6-30.0 m, 1.1 m thick, on three steel brackets; lamps every 0.3 m.
 *   - Colours, window sizes and all painted detail.
 *
 * Sources: model-library/chicago-theatre/chicago-theatre.md. Counts are on the group as userData.counts (and in
 * chicago-theatre.json): 5,202 triangles, 13 materials, 521 instances (the lamps: static, lit, unlit
 * MeshBasicMaterial), 4 canvas textures (at most 1024 px). No imports;
 * THREE comes from the caller. Textures are painted in code (only when a DOM is present; flat colours otherwise).
 */
export const CHICAGO_THEATRE_CENTRE = [-87.6273, 41.88541];
// [west, south, east, north]: the OSM way, plus the marquee and sign over the State St sidewalk
export const CHICAGO_THEATRE_BBOX = [-87.627801, 41.885182, -87.626889, 41.885648];

const K_LON = 111320 * Math.cos(CHICAGO_THEATRE_CENTRE[1] * Math.PI / 180), K_LAT = 111070;
const toLocal = ([lon, lat], [lon0, lat0] = CHICAGO_THEATRE_CENTRE) => [(lon - lon0) * K_LON, (lat0 - lat) * K_LAT];
const shift = (origin) => toLocal(CHICAGO_THEATRE_CENTRE, origin);   // (its sign was flipped until 2026-12-23: right only at its own centre)

// ---- OSM way 124873919 (closed, clockwise from the north-east corner) ----
const OSM_WAY = [
  [-87.6269016, 41.8856477], [-87.6268894, 41.8851816], [-87.6269938, 41.8851822], [-87.6273938, 41.8851847],
  [-87.6274449, 41.885185], [-87.6274977, 41.8851846], [-87.6277181, 41.8851858], [-87.6277182, 41.8852667],
  [-87.6277184, 41.8853475], [-87.6274756, 41.885348], [-87.6274823, 41.8856455], [-87.6274324, 41.8856457],
  [-87.6273902, 41.8856459],
];
// The plan as two quads [NW, NE, SE, SW] of OSM corners (S0 is on the south wall, in line with the Page Brothers
// Building's east wall)
const P = {
  F: toLocal([-87.6274823, 41.8856455]), A: toLocal([-87.6269016, 41.8856477]), B: toLocal([-87.6268894, 41.8851816]),
  S0: toLocal([-87.627479, 41.8851849]), C: toLocal([-87.6277181, 41.8851858]), D: toLocal([-87.6277184, 41.8853475]),
  E: toLocal([-87.6274756, 41.885348]),
};
const EAST = [P.F, P.A, P.B, P.S0];       // the auditorium and stage house
const FRONT = [P.D, P.E, P.S0, P.C];      // the State St block
const quadAt = (Q, u, v) => {
  const [a, b, c, d] = Q, n = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], s = [d[0] + (c[0] - d[0]) * u, d[1] + (c[1] - d[1]) * u];
  return [n[0] + (s[0] - n[0]) * v, n[1] + (s[1] - n[1]) * v];
};
const subQuad = (Q, u0, u1, v0, v1) => [quadAt(Q, u0, v0), quadAt(Q, u1, v0), quadAt(Q, u1, v1), quadAt(Q, u0, v1)];

// ---- Heights and the State St front (see the header) ----
const XF = (P.C[0] + P.D[0]) / 2;          // the State St face, x -34.67
const ZN = P.D[1], ZS = P.C[1];            // the front's north and south ends, z +6.94 and +24.90
const H = { front: 27.5, rear: 33, stage: 29.3, fly: 35.5, ridge: 31 };
const U_FRONT = 0.287;                     // the terra cotta front block's depth in FRONT (to x -29)
const U_STAGE = 0.785;                     // the auditorium / stage house line in EAST (x +23)
const zOfV = (v) => quadAt(EAST, 0.5, v)[1];
const roofY = (v) => H.ridge - 7.4 * (zOfV(v) / 25.5) ** 2;
const ARCH = { zc: 15.5, yc: 13.2, ri: 3.4, ro: 4.5, y0: 5.4 };
// The blade sign in elevation (x, y): a body x -40.3 to -35.6 with a rounded lower end (5.6-8.0 m) tucked behind the
// marquee crest, a wider crown plaque with round ends (x -40.75 to -35.15, 27.6-30.0 m); 1.1 m thick (z +9.0 to +10.1)
const SIGN = { xa: -40.3, xb: -35.6, xc0: -40.75, xc1: -35.15, y0: 5.6, yEnd: 6.8, yc0: 27.6, yc1: 30.0, z0: 9.0, z1: 10.1 };
// The sign's outline inset by d metres: a closed ring of [x, y], counter-clockwise (y up)
function signOutline(d = 0) {
  const S = SIGN, xa = S.xa + d, xb = S.xb - d, mx = (S.xa + S.xb) / 2, rx = (xb - xa) / 2, ry = S.yEnd - S.y0 - d;
  const cy = (S.yc0 + S.yc1) / 2, r = (S.yc1 - S.yc0) / 2 - d, xl = S.xc0 + d + r, xr = S.xc1 - d - r, out = [];
  for (let i = 0; i <= 12; i++) { const t = Math.PI + Math.PI * i / 12; out.push([mx + rx * Math.cos(t), S.yEnd + ry * Math.sin(t)]); }
  out.push([xb, S.yc0 + d]);
  for (let i = 0; i <= 10; i++) { const t = -Math.PI / 2 + Math.PI * i / 10; out.push([xr + r * Math.cos(t), cy + r * Math.sin(t)]); }
  for (let i = 0; i <= 10; i++) { const t = Math.PI / 2 + Math.PI * i / 10; out.push([xl + r * Math.cos(t), cy + r * Math.sin(t)]); }
  out.push([xa, S.yc0 + d]);
  return out;
}
// Points every `step` metres along a closed ring of [x, y]
function alongRing(ring, step) {
  const pts = []; let carry = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x0, y0] = ring[i], [x1, y1] = ring[(i + 1) % ring.length], L = Math.hypot(x1 - x0, y1 - y0);
    for (let t = carry; t < L; t += step) pts.push([x0 + (x1 - x0) * t / L, y0 + (y1 - y0) * t / L]);
    carry = (carry - L) % step; if (carry < 0) carry += step;
  }
  return pts;
}
const MARQ = { x0: -41.3, x1: XF, z0: 7.2, z1: 24.7, y0: 3.0, y1: 4.8 };
const COL = {
  terracotta: 0xe6dcc6, ornament: 0xd8c9a6, brick: 0xb39873, roof: 0x8d8881, red: 0xc0261f, gold: 0xd9a63a,
  soffit: 0xf1dba6, steel: 0x3b3a38, store: 0x2e2a26,
};

// A seeded random number (no Math.random)
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---- Textures painted in code (null without a DOM: the materials fall back to flat colours) ----
function canvas(w, h) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h; return c;
}
function tex(THREE, c, repeat = false) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  if ("colorSpace" in t) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const css = (n) => "#" + n.toString(16).padStart(6, "0");

// The State St front: 18 m wide (u = 0 at the north end, as seen from the street) by 27.5 m high
function facadeTexture(THREE) {
  const W = 640, Hp = 1000, c = canvas(W, Hp); if (!c) return null;
  const g = c.getContext("2d"), R = rng(1921);
  const X = (z) => (z - ZN) / (ZS - ZN) * W, Y = (y) => Hp - y / H.front * Hp, S = W / (ZS - ZN);
  const rect = (z0, z1, y0, y1, f) => { g.fillStyle = f; g.fillRect(X(z0), Y(y1), X(z1) - X(z0), Y(y0) - Y(y1)); };
  g.fillStyle = css(COL.terracotta); g.fillRect(0, 0, W, Hp);
  // joint lines of the terra cotta blocks
  g.strokeStyle = "rgba(150,135,105,0.25)"; g.lineWidth = 1;
  for (let y = 0.6; y < H.front; y += 0.6) { g.beginPath(); g.moveTo(0, Y(y)); g.lineTo(W, Y(y)); g.stroke(); }
  // ornament: little seeded flourishes in the spandrels, frieze and pilaster panels
  const orn = (z0, z1, y0, y1, n) => { g.fillStyle = "rgba(185,160,110,0.35)"; for (let i = 0; i < n; i++) { const z = z0 + (z1 - z0) * R(), y = y0 + (y1 - y0) * R(); g.beginPath(); g.arc(X(z), Y(y), 1 + 1.5 * R(), 0, 7); g.fill(); } };
  orn(ZN, ZS, 21.0, 22.2, 260); orn(11, 20, 17.7, 21, 220); orn(9.9, 10.9, 6, 21, 90); orn(20.1, 21.1, 6, 21, 90);
  // storefront under the marquee: doors and a transom
  rect(ZN + 0.4, ZS - 0.4, 0, 3.4, css(COL.store));
  for (let z = ZN + 1.2; z < ZS - 0.6; z += 1.6) rect(z, z + 0.08, 0, 3.4, "#6b5a3a");
  rect(ZN + 0.4, ZS - 0.4, 3.4, 3.6, "#8a6d3b");
  // the great arch: dark leaded glass with a round rose window, an ornamented archivolt
  g.fillStyle = "#2a2a2e"; g.beginPath();
  g.moveTo(X(ARCH.zc - ARCH.ri), Y(ARCH.y0)); g.lineTo(X(ARCH.zc - ARCH.ri), Y(ARCH.yc));
  g.arc(X(ARCH.zc), Y(ARCH.yc), ARCH.ri * S, Math.PI, 0); g.lineTo(X(ARCH.zc + ARCH.ri), Y(ARCH.y0)); g.closePath(); g.fill();
  g.strokeStyle = "rgba(160,150,120,0.6)"; g.lineWidth = 2;
  for (let z = ARCH.zc - ARCH.ri + 0.85; z < ARCH.zc + ARCH.ri; z += 0.85) { g.beginPath(); g.moveTo(X(z), Y(ARCH.y0)); g.lineTo(X(z), Y(ARCH.yc + Math.sqrt(Math.max(0, ARCH.ri ** 2 - (z - ARCH.zc) ** 2)))); g.stroke(); }
  for (let y = ARCH.y0 + 1; y < ARCH.yc + ARCH.ri; y += 1) { const h = y > ARCH.yc ? Math.sqrt(Math.max(0, ARCH.ri ** 2 - (y - ARCH.yc) ** 2)) : ARCH.ri; g.beginPath(); g.moveTo(X(ARCH.zc - h), Y(y)); g.lineTo(X(ARCH.zc + h), Y(y)); g.stroke(); }
  const rx = X(ARCH.zc), ry = Y(ARCH.yc - 0.4), rr = 2.1 * S;
  g.fillStyle = "#3d3a3f"; g.beginPath(); g.arc(rx, ry, rr, 0, 7); g.fill();
  g.strokeStyle = css(COL.gold); g.lineWidth = 4; g.beginPath(); g.arc(rx, ry, rr, 0, 7); g.stroke(); g.beginPath(); g.arc(rx, ry, rr * 0.45, 0, 7); g.stroke();
  g.lineWidth = 2; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; g.beginPath(); g.moveTo(rx + Math.cos(a) * rr * 0.45, ry + Math.sin(a) * rr * 0.45); g.lineTo(rx + Math.cos(a) * rr, ry + Math.sin(a) * rr); g.stroke(); }
  g.strokeStyle = "rgba(175,145,90,0.8)"; g.lineWidth = 3;
  for (const r of [ARCH.ri + 0.25, ARCH.ro - 0.25]) { g.beginPath(); g.arc(X(ARCH.zc), Y(ARCH.yc), r * S, Math.PI, 0); g.stroke(); }
  // windows: the narrow side bays (an oval cartouche over each), then two attic rows across the front
  const win = (z0, z1, y0, y1) => { rect(z0 - 0.12, z1 + 0.12, y0 - 0.12, y1 + 0.12, "#c9b98f"); rect(z0, z1, y0, y1, "#34363a"); rect((z0 + z1) / 2 - 0.03, (z0 + z1) / 2 + 0.03, y0, y1, "#8e8a7e"); };
  for (const y of [6.4, 10.0, 13.6]) { win(21.9, 23.3, y, y + 2.0); g.strokeStyle = "rgba(170,140,85,0.8)"; g.lineWidth = 3; g.beginPath(); g.ellipse(X(22.6), Y(y + 2.9), 0.45 * S, 0.5 * S, 0, 0, 7); g.stroke(); }
  for (const y of [6.4, 10.0, 13.6, 17.2]) win(7.6, 8.9, y, y + 2.0);
  g.strokeStyle = "rgba(170,140,85,0.8)"; g.beginPath(); g.ellipse(X(22.6), Y(18.6), 0.6 * S, 0.8 * S, 0, 0, 7); g.stroke();
  for (let i = 0; i < 7; i++) { const z = ZN + 1.0 + i * 2.43; win(z, z + 1.15, 22.7, 24.1); win(z, z + 1.15, 24.7, 26.0); }
  // shadow lines under the cornices
  rect(ZN, ZS, 20.85, 21.0, "rgba(90,80,60,0.45)"); rect(ZN, ZS, 26.45, 26.6, "rgba(90,80,60,0.45)");
  return tex(THREE, c);
}

// One 4 m x 4 m bay of the terra cotta side walls (repeats): a window per storey
function bayTexture(THREE) {
  const c = canvas(256, 256); if (!c) return null;
  const g = c.getContext("2d");
  g.fillStyle = css(COL.terracotta); g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#c9b98f"; g.fillRect(76, 56, 104, 148);
  g.fillStyle = "#34363a"; g.fillRect(84, 64, 88, 132);
  g.fillStyle = "rgba(150,135,105,0.35)"; g.fillRect(0, 250, 256, 6);
  return tex(THREE, c, true);
}

// The blade sign's broad faces, over its elevation's bounding box (u = 0 at the street edge, as on the south face; the
// outline is symmetric, so the north face uses the same painting): dark red, a double gold border (the bulbs are meshes
// between the two lines), and C-H-I-C-A-G-O as white channel letters in a bold geometric sans, each with a dark red
// return to one side and painted lamp dots along its strokes. The crown plaque is left without a name (the real one
// carries a sponsor's).
const SIGN_BOX = { x0: SIGN.xc0, x1: SIGN.xc1, y0: SIGN.y0, y1: SIGN.yc1 };
function signTexture(THREE) {
  const W = 236, Hp = 1024, c = canvas(W, Hp); if (!c) return null;
  const g = c.getContext("2d"), kx = W / (SIGN_BOX.x1 - SIGN_BOX.x0), ky = Hp / (SIGN_BOX.y1 - SIGN_BOX.y0);
  const X = (x) => (x - SIGN_BOX.x0) * kx, Y = (y) => Hp - (y - SIGN_BOX.y0) * ky;
  const ring = (d) => { const r = signOutline(d); g.beginPath(); r.forEach(([x, y], i) => (i ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y)))); g.closePath(); };
  g.fillStyle = "#9e1219"; g.fillRect(0, 0, W, Hp);
  g.lineJoin = "round"; g.strokeStyle = css(COL.gold);
  g.lineWidth = 0.14 * kx; ring(0.08); g.stroke();
  g.lineWidth = 0.06 * kx; ring(0.42); g.stroke();
  // a gold band across the neck under the crown
  g.fillStyle = css(COL.gold); g.fillRect(X(SIGN.xa + 0.4), Y(SIGN.yc0 - 0.05), X(SIGN.xb - 0.4) - X(SIGN.xa + 0.4), 0.12 * ky);
  // the letters: one per 2.7 m slot from 7.9 m up, fitted to 3.1 m wide, 2.25 m tall
  const m = canvas(W, Math.round(3 * ky)), mg = m.getContext("2d");
  const font = "bold 120px Futura, 'Century Gothic', 'Avenir Next', 'Trebuchet MS', Arial, sans-serif";
  const midX = X((SIGN.xa + SIGN.xb) / 2);
  [..."CHICAGO"].forEach((ch, i) => {
    const yc = 27.0 - 2.7 * (i + 0.5), cyPx = Y(yc);
    // the glyph as a mask (white on clear), scaled to its slot
    mg.clearRect(0, 0, m.width, m.height); mg.save(); mg.font = font; mg.textAlign = "center"; mg.textBaseline = "middle";
    const sx = Math.min(3.1 * kx / mg.measureText(ch).width, 1.5), sy = 2.25 * ky / 86;
    mg.translate(W / 2, m.height / 2); mg.scale(sx, sy); mg.fillStyle = "#fff"; mg.fillText(ch, 0, 4); mg.restore();
    const top = cyPx - m.height / 2, ox = midX - W / 2;
    // the return: the glyph in dark red, offset down and towards the wall
    g.save(); g.globalCompositeOperation = "source-over";
    const tint = (col, dx, dy) => { const t = canvas(m.width, m.height), tg = t.getContext("2d"); tg.drawImage(m, 0, 0); tg.globalCompositeOperation = "source-in"; tg.fillStyle = col; tg.fillRect(0, 0, t.width, t.height); g.drawImage(t, ox + dx, top + dy); };
    tint("#4e070b", 0.07 * kx, 0.07 * ky); tint("#c9302a", 0.035 * kx, 0.035 * ky);
    tint("#d9b25a", -1, 0); tint("#d9b25a", 1, 0); tint("#d9b25a", 0, -1); tint("#d9b25a", 0, 1);
    tint("#fbf7ee", 0, 0); g.restore();
    // lamp dots along the strokes: a grid every 0.2 m, kept where the glyph is solid 0.06 m round the point
    const data = mg.getImageData(0, 0, m.width, m.height).data, on = (x, y) => x >= 0 && y >= 0 && x < m.width && y < m.height && data[(Math.round(y) * m.width + Math.round(x)) * 4 + 3] > 128;
    const e = 0.06 * kx, st = 0.2 * kx;
    for (let y = st / 2; y < m.height; y += st) for (let x = st / 2; x < m.width; x += st) {
      if (!(on(x, y) && on(x - e, y) && on(x + e, y) && on(x, y - e) && on(x, y + e))) continue;
      g.fillStyle = "#c9a45a"; g.beginPath(); g.arc(ox + x, top + y, 0.06 * kx, 0, 7); g.fill();
      g.fillStyle = "#fff6d0"; g.beginPath(); g.arc(ox + x, top + y, 0.04 * kx, 0, 7); g.fill();
    }
  });
  return tex(THREE, c);
}

// The marquee: rows 0-127 the State St board, 128-255 an end board (0-480 px), 256-383 the crest (0-448 px)
function marqueeTexture(THREE) {
  const c = canvas(1024, 384); if (!c) return null;
  const g = c.getContext("2d");
  const board = (x, y, w, h, text, size) => {
    g.fillStyle = css(COL.red); g.fillRect(x, y, w, h);
    g.fillStyle = css(COL.gold); g.fillRect(x + 4, y + 4, w - 8, 6); g.fillRect(x + 4, y + h - 10, w - 8, 6);
    g.fillStyle = "#ffe9a8"; for (let i = x + 12; i < x + w - 8; i += 14) { g.beginPath(); g.arc(i, y + 18, 2.6, 0, 7); g.arc(i, y + h - 18, 2.6, 0, 7); g.fill(); }
    g.fillStyle = "#f5f1e6"; g.fillRect(x + 14, y + 28, w - 28, h - 56);
    g.fillStyle = "#1d1d1f"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `bold ${size}px Helvetica, Arial, sans-serif`;
    g.fillText(text, x + w / 2, y + h / 2 + 1);
  };
  board(0, 0, 1024, 128, "THE CHICAGO THEATRE", 58);
  board(0, 128, 480, 128, "CHICAGO", 56);
  g.fillStyle = css(COL.red); g.fillRect(0, 256, 448, 128);
  g.strokeStyle = css(COL.gold); g.lineWidth = 8; g.strokeRect(6, 262, 436, 116);
  g.textAlign = "center"; g.textBaseline = "middle"; g.font = "bold 92px Georgia, 'Times New Roman', serif";
  g.lineWidth = 8; g.strokeStyle = "#f6c64a"; g.strokeText("CHICAGO", 224, 324); g.fillStyle = "#fffaf0"; g.fillText("CHICAGO", 224, 324);
  return tex(THREE, c);
}

export function buildChicagoTheatre({ THREE, origin = CHICAGO_THEATRE_CENTRE, signs = true } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2)
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `chicago-theatre-${name}`, color, roughness: 0.8, metalness: 0, ...extra });
  const T = { facade: facadeTexture(THREE), bay: bayTexture(THREE), sign: signTexture(THREE), marquee: marqueeTexture(THREE) };
  const textured = (name, t, fallback) => mat(name, t ? 0xffffff : fallback, t ? { map: t } : {});
  const M = {
    facade: textured("facade", T.facade, COL.terracotta),
    bay: textured("terracotta-bays", T.bay, COL.terracotta),
    terracotta: mat("terracotta", COL.terracotta),
    ornament: mat("ornament", COL.ornament),
    brick: mat("brick", COL.brick, { roughness: 0.9 }),
    roof: mat("roof", COL.roof, { roughness: 0.95 }),
    signFace: textured("sign-face", T.sign, COL.red),
    red: mat("sign-red", COL.red, { roughness: 0.6 }),
    gold: mat("gold", COL.gold, { roughness: 0.55, metalness: 0.2 }),
    marquee: textured("marquee-boards", T.marquee, COL.red),
    soffit: mat("marquee-soffit", COL.soffit, { roughness: 0.6, emissive: COL.soffit, emissiveIntensity: 0.15 }),
    steel: mat("steel", COL.steel, { roughness: 0.7, metalness: 0.2 }),
  };
  // geometry soups, one per material: non-indexed position, normal and uv arrays
  const S = Object.fromEntries(Object.keys(M).map((k) => [k, { p: [], n: [], u: [] }]));
  const v3 = (a) => new THREE.Vector3(...a);
  // one quad (a b c d round its edge), turned to face `out`; uvs [[u, v] x 4] or none
  const quad = (k, a, b, c, d, out, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => {
    const n = v3(b).sub(v3(a)).cross(v3(c).sub(v3(a))).normalize();
    let pts = [a, b, c, d], uvs = uv;
    if (n.dot(v3(out)) < 0) { pts = [a, d, c, b]; uvs = [uv[0], uv[3], uv[2], uv[1]]; n.negate(); }
    const s = S[k];
    for (const i of [0, 1, 2, 0, 2, 3]) { s.p.push(...pts[i]); s.n.push(n.x, n.y, n.z); s.u.push(...uvs[i]); }
  };
  const put = (k, geo, m4) => {
    let g = geo.index ? geo.toNonIndexed() : geo;
    if (m4) g.applyMatrix4(m4);
    if (!g.attributes.normal) g.computeVertexNormals();
    const s = S[k], uv = g.attributes.uv;
    s.p.push(...g.attributes.position.array); s.n.push(...g.attributes.normal.array);
    if (uv) s.u.push(...uv.array); else for (let i = 0; i < g.attributes.position.count; i++) s.u.push(0, 0);
  };
  const box = (k, x0, x1, y0, y1, z0, z1) => put(k, new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), new THREE.Matrix4().makeTranslation((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  // a beam of square section `s` from a to b
  const beam = (k, a, b, s) => {
    const A = v3(a), B = v3(b), len = A.distanceTo(B);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), B.clone().sub(A).normalize());
    put(k, new THREE.BoxGeometry(len, s, s), new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
  };
  // a flat-topped prism on a plan quad [NW, NE, SE, SW]: walls (side materials per wall, N E S W; null skips) and a roof
  const prism = (Q, y0, y1, walls, roof = "roof", uvScale = 0) => {
    const cx = Q.reduce((s, p) => s + p[0], 0) / 4, cz = Q.reduce((s, p) => s + p[1], 0) / 4;
    for (let i = 0; i < 4; i++) {
      const k = walls[i]; if (!k) continue;
      const [x0, z0] = Q[i], [x1, z1] = Q[(i + 1) % 4], L = Math.hypot(x1 - x0, z1 - z0);
      const mx = (x0 + x1) / 2 - cx, mz = (z0 + z1) / 2 - cz;
      // bay-textured walls repeat every 4 m, measured from the wall's start, viewed from outside
      const uv = uvScale ? [[0, y0 / uvScale], [L / uvScale, y0 / uvScale], [L / uvScale, y1 / uvScale], [0, y1 / uvScale]] : undefined;
      const a = [x0, y0, z0], b = [x1, y0, z1], c = [x1, y1, z1], d = [x0, y1, z0];
      // the Q rings run clockwise seen from above, so a->b with the outside on the left reads left to right from outside:
      // flip to b->a order so u grows left to right as seen from outside
      quad(k, b, a, d, c, [mx, 0, mz], uv);
    }
    if (roof) quad(roof, [Q[0][0], y1, Q[0][1]], [Q[1][0], y1, Q[1][1]], [Q[2][0], y1, Q[2][1]], [Q[3][0], y1, Q[3][1]], [0, 1, 0]);
  };

  // ---- The State St block: the terra cotta front, and the taller block behind it ----
  const front = subQuad(FRONT, 0, U_FRONT, 0, 1), rear = subQuad(FRONT, U_FRONT, 1, 0, 1);
  // the front's State St face carries the painted facade: u from the north end (left, from the street) to the south
  quad("facade", [front[0][0], 0, front[0][1]], [front[3][0], 0, front[3][1]], [front[3][0], H.front, front[3][1]], [front[0][0], H.front, front[0][1]], [-1, 0, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  prism(front, 0, H.front, ["terracotta", null, "bay", null], "roof", 4);
  prism(rear, 0, H.front, ["brick", null, "bay", null], null, 4);
  prism(rear, H.front, H.rear, ["brick", "brick", "brick", "brick"], "roof");

  // ---- The auditorium: a shallow curved roof across the building (ridge along z = 0) ----
  const NV = 24;
  for (let i = 0; i < NV; i++) {
    const v0 = i / NV, v1 = (i + 1) / NV;
    const w0 = quadAt(EAST, 0, v0), w1 = quadAt(EAST, 0, v1), e0 = quadAt(EAST, U_STAGE, v0), e1 = quadAt(EAST, U_STAGE, v1);
    const y0 = roofY(v0), y1 = roofY(v1);
    quad("roof", [w0[0], y0, w0[1]], [e0[0], y0, e0[1]], [e1[0], y1, e1[1]], [w1[0], y1, w1[1]], [0, 1, 0]);
    // the two gable walls follow the curve (west: above the front block and Page Brothers; east: above the stage house)
    quad("brick", [w0[0], 0, w0[1]], [w1[0], 0, w1[1]], [w1[0], y1, w1[1]], [w0[0], y0, w0[1]], [-1, 0, 0]);
    /* Between the curved roof and the stage house's flat top: the gable above 29.3 m faces east, the stage house's wall
       above the eaves faces west; both ways are drawn (each is hidden from the other side) */
    const lo0 = Math.min(y0, H.stage), hi0 = Math.max(y0, H.stage), lo1 = Math.min(y1, H.stage), hi1 = Math.max(y1, H.stage);
    for (const dir of [1, -1]) quad("brick", [e0[0], lo0, e0[1]], [e1[0], lo1, e1[1]], [e1[0], hi1, e1[1]], [e0[0], hi0, e0[1]], [dir, 0, 0]);
  }
  // the Lake St and alley walls up to the eaves
  const aud = subQuad(EAST, 0, U_STAGE, 0, 1);
  quad("brick", [aud[0][0], 0, aud[0][1]], [aud[1][0], 0, aud[1][1]], [aud[1][0], roofY(0), aud[1][1]], [aud[0][0], roofY(0), aud[0][1]], [0, 0, -1]);
  quad("brick", [aud[3][0], 0, aud[3][1]], [aud[2][0], 0, aud[2][1]], [aud[2][0], roofY(1), aud[2][1]], [aud[3][0], roofY(1), aud[3][1]], [0, 0, 1]);

  // ---- The stage house, flat, with the raised block on it ----
  prism(subQuad(EAST, U_STAGE, 1, 0, 1), 0, H.stage, ["brick", "brick", "brick", null]);
  const zv = (z) => (z - EAST[0][1]) / (EAST[3][1] - EAST[0][1]);
  const ux = (x) => (x - EAST[0][0]) / (EAST[1][0] - EAST[0][0]);
  prism(subQuad(EAST, ux(25), ux(31.5), zv(-7), zv(1)), H.stage, H.fly, ["brick", "brick", "brick", "brick"]);

  // ---- Relief on the State St front (all within 0.7 m of the wall) ----
  const xf = XF;
  // the arch frame: a horseshoe of terra cotta 0.35 m proud, its jambs down to the marquee
  const sh = new THREE.Shape();
  sh.moveTo(ARCH.zc - ARCH.ro, ARCH.y0); sh.lineTo(ARCH.zc - ARCH.ro, ARCH.yc);
  sh.absarc(ARCH.zc, ARCH.yc, ARCH.ro, Math.PI, 0, true);
  sh.lineTo(ARCH.zc + ARCH.ro, ARCH.y0); sh.lineTo(ARCH.zc + ARCH.ri, ARCH.y0); sh.lineTo(ARCH.zc + ARCH.ri, ARCH.yc);
  sh.absarc(ARCH.zc, ARCH.yc, ARCH.ri, 0, Math.PI, false);
  sh.lineTo(ARCH.zc - ARCH.ri, ARCH.y0); sh.closePath();
  // shape (s, t) -> (z, y), extrusion depth -> west (-x): a proper rotation, so faces keep their winding
  const toFacade = new THREE.Matrix4().set(0, 0, -1, xf, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1);
  put("ornament", new THREE.ExtrudeGeometry(sh, { depth: 0.35, bevelEnabled: false, curveSegments: 12 }), toFacade);
  // a keystone, the paired pilasters, the entablature, the top cornice and a belt course over the storefront
  box("ornament", xf - 0.55, xf, ARCH.yc + ARCH.ro - 0.6, ARCH.yc + ARCH.ro + 0.5, ARCH.zc - 0.45, ARCH.zc + 0.45);
  for (const z of [9.9, 20.1]) box("ornament", xf - 0.35, xf, ARCH.y0, 20.9, z, z + 1.0);
  box("terracotta", xf - 0.5, xf, 20.9, 22.2, ZN, ZS + 0.3);
  box("terracotta", xf - 0.7, xf, 26.6, 27.5, ZN, ZS + 0.5);
  box("terracotta", xf - 0.3, xf, 4.8, 5.4, ZN, ZS + 0.2);
  // the cornices return along the alley side over the terra cotta bays
  box("terracotta", xf, -29, 26.6, 27.5, ZS, ZS + 0.5);
  box("terracotta", xf, -29, 20.9, 22.2, ZS, ZS + 0.3);

  const lamps = [];
  if (signs) {
    // ---- The marquee over the sidewalk: boards on three sides, a gold top rail, a lit soffit, the "CHICAGO" crest ----
    const m = MARQ;
    const endUV = [[0, 128 / 384], [480 / 1024, 128 / 384], [480 / 1024, 256 / 384], [0, 256 / 384]];
    quad("marquee", [m.x0, m.y0, m.z0], [m.x0, m.y0, m.z1], [m.x0, m.y1, m.z1], [m.x0, m.y1, m.z0], [-1, 0, 0], [[0, 256 / 384], [1, 256 / 384], [1, 1], [0, 1]]);
    // north end: u grows as x falls (viewed from the north); south end: u grows with x
    quad("marquee", [m.x1, m.y0, m.z0], [m.x0, m.y0, m.z0], [m.x0, m.y1, m.z0], [m.x1, m.y1, m.z0], [0, 0, -1], endUV);
    quad("marquee", [m.x0, m.y0, m.z1], [m.x1, m.y0, m.z1], [m.x1, m.y1, m.z1], [m.x0, m.y1, m.z1], [0, 0, 1], endUV);
    quad("soffit", [m.x0, m.y0, m.z0], [m.x1, m.y0, m.z0], [m.x1, m.y0, m.z1], [m.x0, m.y0, m.z1], [0, -1, 0]);
    quad("steel", [m.x0, m.y1, m.z0], [m.x1, m.y1, m.z0], [m.x1, m.y1, m.z1], [m.x0, m.y1, m.z1], [0, 1, 0]);
    box("gold", m.x0 - 0.12, m.x0 + 0.1, m.y1, m.y1 + 0.22, m.z0, m.z1);
    box("gold", m.x0 - 0.12, m.x0 + 0.1, m.y0 - 0.15, m.y0 + 0.05, m.z0, m.z1);
    // the crest, standing on the marquee at the sign's foot, read from State St
    const cx0 = m.x0 + 0.5, cx1 = cx0 + 0.35, cz0 = 7.4, cz1 = 14.4, cy0 = m.y1, cy1 = m.y1 + 2.0;
    quad("marquee", [cx0, cy0, cz0], [cx0, cy0, cz1], [cx0, cy1, cz1], [cx0, cy1, cz0], [-1, 0, 0], [[0, 0], [448 / 1024, 0], [448 / 1024, 128 / 384], [0, 128 / 384]]);
    quad("red", [cx1, cy0, cz0], [cx1, cy0, cz1], [cx1, cy1, cz1], [cx1, cy1, cz0], [1, 0, 0]);
    box("gold", cx0, cx1, cy1, cy1 + 0.18, cz0, cz1);
    box("gold", cx0, cx1, cy0, cy1, cz0 - 0.18, cz0);
    box("gold", cx0, cx1, cy0, cy1, cz1, cz1 + 0.18);
    // a gold medallion behind the crest's middle
    put("gold", new THREE.CylinderGeometry(1.25, 1.25, 0.3, 20), new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(cx1 + 0.2, cy0 + 1.0, 10.9));

    // ---- The blade sign: the outline extruded 1.1 m; its broad faces painted, its edges red ----
    const sg = SIGN, ring = signOutline(0);
    const ext = new THREE.ExtrudeGeometry(new THREE.Shape(ring.map(([x, y]) => new THREE.Vector2(x, y))), { depth: sg.z1 - sg.z0, bevelEnabled: false, curveSegments: 1 });
    ext.applyMatrix4(new THREE.Matrix4().makeTranslation(0, 0, sg.z0));
    const eg = ext.index ? ext.toNonIndexed() : ext, ep = eg.attributes.position.array, en = eg.attributes.normal.array;
    const BW = SIGN_BOX.x1 - SIGN_BOX.x0, BH = SIGN_BOX.y1 - SIGN_BOX.y0;
    for (let i = 0; i < ep.length; i += 9) {
      const nz = en[i + 2], k = Math.abs(nz) > 0.9 ? "signFace" : "red", t = S[k];
      for (let j = 0; j < 9; j += 3) {
        const x = ep[i + j], y = ep[i + j + 1];
        t.p.push(x, y, ep[i + j + 2]); t.n.push(en[i + j], en[i + j + 1], en[i + j + 2]);
        // the south face (+z) reads left to right with x; the north face against it
        t.u.push(nz > 0 ? (x - SIGN_BOX.x0) / BW : (SIGN_BOX.x1 - x) / BW, (y - SIGN_BOX.y0) / BH);
      }
    }
    // brackets from the body back to the facade, and the steel frame on the crown, tied back over the parapet
    const zs = [sg.z0 + 0.1, sg.z1 - 0.1], yb = sg.yc1, yt = 32.2, xs = sg.xa + 0.5;
    for (const z of zs) {
      for (const y of [9.5, 16.5, 23.5]) beam("steel", [sg.xb, y, z], [xf, y, z], 0.14);
      beam("steel", [xs, yb, z], [xs, yt, z], 0.16);
      beam("steel", [xf + 0.3, H.front, z], [xf + 0.3, yt, z], 0.16);
      beam("steel", [xs, yt, z], [xf + 0.3, yt, z], 0.16);
      beam("steel", [xs, yb, z], [xf + 0.3, yt, z], 0.12);
      beam("steel", [xs, yt, z], [(xs + xf) / 2, yb, z], 0.12);
    }

    // ---- Lamps (static, lit): a row round each broad face of the sign between its two gold lines, and rows along the
    // marquee's State St board and crest; one InstancedMesh of small octahedra in one unlit material ----
    for (const [x, y] of alongRing(signOutline(0.25), 0.3)) { lamps.push([x, y, sg.z1 + 0.05], [x, y, sg.z0 - 0.05]); }
    for (let z = m.z0 + 0.15; z < m.z1; z += 0.3) lamps.push([m.x0 - 0.05, m.y1 - 0.2, z], [m.x0 - 0.05, m.y0 + 0.2, z]);
    for (let z = cz0 + 0.15; z < cz1; z += 0.3) lamps.push([cx0 - 0.05, cy1 - 0.15, z]);
  }

  // ---- Merge: one mesh per material ----
  const inner = new THREE.Group();
  const counts = { triangles: 0, materials: 0, instances: 0, canvasTextures: Object.values(T).filter(Boolean).length, textureMaxPx: 1024 };
  for (const [k, s] of Object.entries(S)) {
    if (!s.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(s.u, 2));
    g.computeBoundingSphere();
    const mesh = new THREE.Mesh(g, M[k]); mesh.name = `chicago-theatre-${k}`;
    inner.add(mesh); counts.triangles += s.p.length / 9; counts.materials++;
  }
  if (lamps.length) {
    const lg = new THREE.OctahedronGeometry(0.09, 0), lm = new THREE.MeshBasicMaterial({ name: "chicago-theatre-lamps", color: 0xfff3c4 });
    const im = new THREE.InstancedMesh(lg, lm, lamps.length), m4 = new THREE.Matrix4();
    lamps.forEach(([x, y, z], i) => im.setMatrixAt(i, m4.makeTranslation(x, y, z)));
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere?.(); im.name = "chicago-theatre-lamps";
    inner.add(im); counts.triangles += lamps.length * 8; counts.instances += lamps.length; counts.materials++;
  }
  const group = new THREE.Group();
  group.name = "chicago-theatre";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.add(inner);
  group.userData.counts = counts;
  return group;
}

// The site: the OSM footprint plus the marquee and sign over the State St sidewalk; one ring of [x, z] local metres
// round origin, clearing the city layer's buildings and trees
export function chicagoTheatreSite(origin = CHICAGO_THEATRE_CENTRE) {
  const [ox, oz] = shift(origin);
  return [P.F, P.A, P.B, P.C, [MARQ.x0 - 0.3, ZS], [MARQ.x0 - 0.3, ZN], P.D, P.E].map(([x, z]) => [x + ox, z + oz]);
}

// OSM's building=roof ways the model draws too, which the basemap extrudes as boxes: the marquee over the State St
// sidewalk (way 1176843051) and the canopy on the south (alley) wall (way 1176843052). [lon, lat], unclosed.
const OSM_ROOFS = [
  [[-87.6278145, 41.8853474], [-87.6278142, 41.8851857], [-87.6277181, 41.8851858], [-87.6277182, 41.8852667], [-87.6277184, 41.8853475]],
  [[-87.6274977, 41.8851846], [-87.6274977, 41.8851711], [-87.6273932, 41.8851706], [-87.6273938, 41.8851847], [-87.6274449, 41.885185]],
];

// The basemap buildings this model replaces (OSM way 124873919 and OSM_ROOFS): flat closed rings [x, z, x, z, ...] of
// local metres round origin, the same form as stateLakeStationBuildingFootprints(). x east, z south.
export function chicagoTheatreBuildingFootprints(origin = CHICAGO_THEATRE_CENTRE) {
  return [OSM_WAY, ...OSM_ROOFS].map((ring) => [...ring, ring[0]].flatMap((p) => toLocal(p, origin)));
}
