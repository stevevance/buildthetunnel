// The Maxwell, 1100 S Canal St, Chicago: a two-story shopping center wrapped round a six-level garage, on the west side of Canal St
// between Taylor St and the alley behind Staples. Gensler for the Bond Companies and Bucksbaum, built by Power Construction, 2013-14. As in 2025.
//
// Own frame: u east, v south, metres from the building's centre, turned 1.91 degrees. y = 0 is the Canal St walk at the lobby tower
// (182.4 m NAVD88): lift the model 1.6 m on a map whose flat ground is 180.8. Canal St's walk runs from +1.3 at Taylor St to -0.8 at the
// alley; Taylor St's falls from +1.4 to -1.3 at Clinton St; Clinton St is at -1.6.
// MEASURED (2022 LiDAR, 2025 county aerial): plan 98 x 160.4 m; roof +12.65; five entrance towers, the Taylor St entrance block, stairs, elevator core and
//   penthouse (place, size, height); garage decks at +15.5 and +12.5 with the ramp between them; roof units, green roofs, pole places; the
//   drive-through canopy; trees, planters, curbs. OpenStreetMap's outline lies 1.1-1.6 m west of the LiDAR's, so it isn't used for the walls.
// FROM STEVEN VANCE'S PHOTOS (four of 2014, during construction; one of Canal St, 2016), measured by fitting a camera to the LiDAR's corners: dark brick,
//   window and panel levels and widths, the towers' 1.4 m overhang and raised bottoms, the whole garage front, Clinton St bay by bay, Taylor St's two west
//   bays, Canal St's north end with its blade signs and planter rails.
// FROM CITY PERMITS: two stories, six garage levels, five loading spaces; the towers as entrances with signs on their north and south sides.
// ASSUMED: the rest of Canal and Taylor Sts (the same wall repeated), the alley wall, the Clinton St towers' finish, what fills the parts still bare in 2014.
// Sources, details and notes: the-maxwell.md. The exact triangle and material counts: the-maxwell.json.
const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), C0 = [-87.6400287, 41.8689097], KX = kx(C0[1]);
export const THE_MAXWELL_CENTRE = C0;
export const THE_MAXWELL_BBOX = [C0[0] - 58 / KX, C0[1] - 92 / KY, C0[0] + 61 / KX, C0[1] + 90 / KY].map((v) => +v.toFixed(6));
const TH = 1.9076 * Math.PI / 180, CO = Math.cos(TH), SI = Math.sin(TH), HU = 49, HV = 80.2;
const WAY = [[-87.6394812, 41.8696557], [-87.640642, 41.8696369], [-87.6405993, 41.8681886], [-87.6394375, 41.8682096]];                   // OpenStreetMap way 405410176
const ROOFWAY = [[-8.6, 80.5], [2.1, 80.5], [2.1, 87.4], [-8.6, 87.4]], LOT = [[-53, -86.4], [57, -86.4], [57, 88], [-53, 88]];
const ring = (origin, pts) => { const dx = (C0[0] - origin[0]) * kx(origin[1]), dz = (origin[1] - C0[1]) * KY; return [...pts, pts[0]].flatMap(([u, v]) => [u * CO + v * SI + dx, -u * SI + v * CO + dz]); };
/** What this model stands in for: the mapped building, the walls as measured, and the canopy over the alley. */
export function theMaxwellBuildingFootprints(origin = C0) { return [[...WAY, WAY[0]].flatMap(([a, b]) => [(a - origin[0]) * kx(origin[1]), (origin[1] - b) * KY]), ring(origin, [[-HU, -HV], [HU, -HV], [HU, HV], [-HU, HV]]), ring(origin, ROOFWAY)]; }
/** The building with its walks and alley, for clearing the city layer's buildings and trees. */
export function theMaxwellSite(origin = C0) { return [ring(origin, LOT)]; }

const table = (T) => (t) => { if (t <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (t <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (t - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[T.length - 1][1]; };
// The streets as canal-street-viaducts draws them (its coordinates; NAVD88 less 182.4), so the walks meet
const Y0 = 182.4, CANAL = table([[204, 184.0], [227, 183.7], [252, 183.3], [276, 182.8], [300, 182.4], [324, 181.9], [371, 181.6], [430, 181.42]].map(([t, h]) => [t, h - Y0]));
const TAYLOR = table([[-116, 180.84], [-101, 181.2], [-76, 182.1], [-52, 182.8], [-28, 183.4], [0, 184]].map(([t, h]) => [t, h - Y0]));
const WO = table([[180, -13.8], [300, -8.8], [400, -5.8]]), WC = table([[180, -7.5], [300, -3.8], [400, -1.2]]);
const zv = (u, v) => -u * SI + v * CO + 298.81, xv = (u, v) => u * CO + v * SI - 60.41;
const yC = (u, v) => CANAL(zv(u, v)), yT = (u, v) => TAYLOR(xv(u, v)), edgeU = (f) => (v) => (f(zv(53, v)) + 60.41 - v * SI) / CO, edgeV = (z) => (u) => (z - 298.81 + u * SI) / CO;
const uOut = edgeU(WO), uCurb = edgeU(WC), vOut = edgeV(219.6), vCurb = edgeV(215.4);
const GR = -1.56, BOT = -1.9, ROOF = 12.65, PAR = 12.98, TOW = 16.65, DECK = 15.5, LOW = 12.5;

/** walks: Canal St's and Taylor St's own sidewalks. Turn off beside canal-street-viaducts, which draws them; what it leaves between its walks and the walls stays.
 *  alley: the alley's pavement and the drive-through canopy. planting: sidewalk trees and beds. */
export function buildTheMaxwell({ THREE, origin = C0, walks = true, alley = true, planting = true }) {
  const root = new THREE.Group(); root.name = "the-maxwell"; root.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  const g = new THREE.Group(); g.rotation.y = TH; root.add(g);
  let seed = 1100; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // ---- materials ----
  const tex = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const specks = (c, w, n, a, sz = 2) => { for (let i = 0; i < n; i++) { c.fillStyle = (rnd() < 0.55 ? "rgba(30,26,20," : "rgba(255,252,244,") + (a * rnd()).toFixed(3) + ")"; c.fillRect(rnd() * w, rnd() * w, sz, sz); } };
  const blots = (c, w, n, a, r0 = 60) => { for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * w, r = r0 * (0.4 + rnd()), q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, (rnd() < 0.6 ? "rgba(60,52,40," : "rgba(255,255,250,") + a + ")"); q.addColorStop(1, "rgba(128,120,110,0)"); c.fillStyle = q; c.fillRect(0, 0, w, w); } };
  const M = {}, std = (name, color, o = {}, s = 1) => { M[name] = { mat: new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, name: "maxwell-" + name, ...o }), s }; };
  const plain = (base, n, b, a, grid) => tex(512, 512, (c, w) => { c.fillStyle = base; c.fillRect(0, 0, w, w); blots(c, w, b, a); specks(c, w, n, 0.12); if (grid) grid(c, w); });
  const grid = (n, m, col, lw = 2) => (c, w) => { c.fillStyle = col; for (let i = 0; i < n; i++) c.fillRect(i * w / n, 0, lw, w); for (let j = 0; j < m; j++) c.fillRect(0, j * w / m, w, lw); };
  // dark brick, 7.5 cm courses; "stepped" has every other group of bricks standing out, as on the ground-floor piers; "soldier" stands on end
  const bricks = (step) => tex(512, 512, (c, w) => { c.fillStyle = "#3a3b3f"; c.fillRect(0, 0, w, w); for (let j = 0; j < 32; j++) for (let i = -1; i < 12; i++) { const k = 0.84 + rnd() * 0.32, x = (i + (j % 2) / 2) * 42.67, out = step && (i * 2 + (j % 2) + Math.floor(j / 2) * 3) % 8 < 3; c.fillStyle = `rgb(${[92, 94, 101].map((q) => Math.round(q * k * (out ? 1.22 : 1))).join(",")})`; c.fillRect(x + 1, j * 16 + 1, 40.6, 13.6); if (out) { c.fillStyle = "rgba(12,12,16,.75)"; c.fillRect(x + 1, j * 16 + 12, 42, 4); c.fillRect(x + 40, j * 16 + 1, 4, 15); } } });
  std("brick", 0xffffff, { map: bricks(false) }, 2.4); std("brickP", 0xffffff, { map: bricks(true) }, 2.4);
  std("soldier", 0xffffff, { map: tex(512, 64, (c, w, h) => { c.fillStyle = "#3a3b3f"; c.fillRect(0, 0, w, h); for (let i = 0; i < 32; i++) { const k = 0.84 + rnd() * 0.3; c.fillStyle = `rgb(${[88, 90, 97].map((q) => Math.round(q * k)).join(",")})`; c.fillRect(i * 16 + 1, 0, 13.6, h); } }) }, 2.4);
  std("louver", 0xffffff, { roughness: 0.6, metalness: 0.1, map: tex(64, 512, (c, w, h) => { for (let y = 0; y < h; y++) { const k = 0.5 + 0.5 * Math.sin(y * Math.PI * 2 / 32); c.fillStyle = `rgb(${[150, 153, 157].map((q) => Math.round(q + 62 * k)).join(",")})`; c.fillRect(0, y, w, 1); } }) }, 1.6);
  std("tower", 0xffffff, { map: plain("#d4d6d7", 700, 6, 0.03, grid(1, 2, "rgba(60,64,70,.55)", 2)) }, 9); std("concG", 0xffffff, { map: plain("#85868a", 2200, 22, 0.05) }, 9);
  std("roof", 0xffffff, { map: plain("#e6e6e1", 3000, 30, 0.05, grid(4, 1, "rgba(120,120,115,.25)")) }, 24);
  std("deck", 0xffffff, { map: plain("#cfc2a2", 5000, 26, 0.07, grid(6, 2, "rgba(110,95,70,.28)")) }, 18);
  std("sedum", 0xffffff, { map: tex(512, 512, (c, w) => { c.fillStyle = "#565036"; c.fillRect(0, 0, w, w); blots(c, w, 30, 0.14, 70); for (let i = 0; i < 9000; i++) { c.fillStyle = ["#6a6a3e", "#47472b", "#6e5a3c", "#5d6b37", "#3b3a25"][Math.floor(rnd() * 5)]; c.fillRect(rnd() * w, rnd() * w, 2 + rnd() * 3, 2 + rnd() * 3); } }) }, 15);
  std("walk", 0xffffff, { map: plain("#c6bfb2", 2500, 12, 0.05, grid(4, 4, "rgba(80,72,62,.45)")) }, 6);
  std("asph", 0xffffff, { map: plain("#6c6f70", 6000, 24, 0.09) }, 14);
  std("conc", 0xffffff, { map: plain("#b3ada0", 3500, 22, 0.08) }, 8);
  std("frame", 0x34383b, { roughness: 0.6, metalness: 0.15 }); std("glass", 0x425963, { roughness: 0.5, metalness: 0.1 }); std("tglass", 0x9fb0bc, { roughness: 0.5, metalness: 0.1 });
  std("gray", 0xb9bcbf); std("tan", 0x9a9782); std("red", 0xa81c2b); std("blue", 0x2450a0); std("amber", 0xdd9a2e);
  std("void", 0x1e2022); std("sign", 0x1d1f22); std("panel", 0xe4e3dc); std("coping", 0xd6d5cf); std("yellow", 0xd9b23a); std("steel", 0x6a7073, { roughness: 0.6, metalness: 0.15 });
  std("unit", 0xc9cccb, { roughness: 0.6, metalness: 0.15 }); std("unitB", 0x9fa3a3, { roughness: 0.6, metalness: 0.15 }); std("unitR", 0xa58f86); std("fan", 0x3c4043); std("pipe", 0x4b4e50); std("rust", 0x9a6a3c); std("stain", 0xd8cbb0);
  std("mulch", 0x54452f); std("leaf", 0x66803f, { flatShading: true }); std("leaf2", 0x567235, { flatShading: true }); std("bark", 0x5d4d3e); std("shrub", 0x5a6e3a, { flatShading: true });
  // ---- geometry, one batch per material ----
  const B = {}, sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const face = (m, pts, out) => {                                                  // a flat polygon of 3 or 4 points, turned to face `out`
    let n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])); const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map((q) => q / l); if (dot(n, out) < 0) { pts = [...pts].reverse(); n = n.map((q) => -q); }
    const b = B[m] || (B[m] = { p: [], n: [], u: [], i: [] }), k = b.p.length / 3, s = M[m].s, up = Math.abs(n[1]) > 0.7, h = Math.hypot(n[0], n[2]) || 1;
    for (const q of pts) { b.p.push(...q); b.n.push(...n); b.u.push((up ? q[0] : (q[0] * n[2] - q[2] * n[0]) / h) / s, (up ? -q[2] : q[1]) / s); }
    b.i.push(k, k + 1, k + 2); if (pts.length > 3) b.i.push(k, k + 2, k + 3);
  };
  const box = (m, u0, u1, y0, y1, v0, v1, skip = "b", top) => {                     // skip: faces left out, of b t w e n s; top: another material for the top
    const q = (o, tag, ...p) => { if (!skip.includes(tag)) face(tag === "t" && top ? top : m, p, o); };
    q([0, -1, 0], "b", [u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]); q([0, 1, 0], "t", [u0, y1, v0], [u1, y1, v0], [u1, y1, v1], [u0, y1, v1]);
    q([-1, 0, 0], "w", [u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]); q([1, 0, 0], "e", [u1, y0, v0], [u1, y0, v1], [u1, y1, v1], [u1, y1, v0]);
    q([0, 0, -1], "n", [u0, y0, v0], [u1, y0, v0], [u1, y1, v0], [u0, y1, v0]); q([0, 0, 1], "s", [u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]);
  };
  const floor = (m, u0, u1, v0, v1, y) => face(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]], [0, 1, 0]);
  // a wall's own box: s along it, d outward from its plane
  const back = { E: "w", W: "e", N: "s", S: "n" };
  const wb = (sd, m, s0, s1, y0, y1, d1, d0 = 0, skip = "") => { const k = skip + back[sd], f = { E: [HU + d0, HU + d1, y0, y1, s0, s1], W: [-HU - d1, -HU - d0, y0, y1, s0, s1], N: [s0, s1, y0, y1, -HV - d1, -HV - d0], S: [s0, s1, y0, y1, HV + d0, HV + d1] }[sd]; box(m, ...f, k); };
  const base = { E: (s) => yC(HU + 1, s), W: () => GR, N: (s) => yT(s, -HV), S: (s) => GR + (s + HU) / 98 * 0.56 };
  const wall = (sd, s0, s1, y1 = PAR, m = "brick", y0 = BOT) => { const P = { E: (s, y) => [HU, y, s], W: (s, y) => [-HU, y, s], N: (s, y) => [s, y, -HV], S: (s, y) => [s, y, HV] }[sd], o = { E: [1, 0, 0], W: [-1, 0, 0], N: [0, 0, -1], S: [0, 0, 1] }[sd]; face(m, [P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1)], o); };
  const mullions = (sd, s0, s1, y0, y1, step, d, rows = [], sill = true) => { const n = Math.max(1, Math.round((s1 - s0) / step)); for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * i / n; wb(sd, "frame", s - 0.045, s + 0.045, y0, y1, d + 0.08, d, "bt"); } for (const y of [...(sill ? [y0] : []), ...rows, y1]) wb(sd, "frame", s0, s1, y - 0.05, y + 0.05, d + 0.07, d); };
  // ---- the wall system, read off the photos: one set of levels all round the building. Brick stands at the measured wall plane; glass and panels sit 0.2 m back.
  const HEAD = 4.85, TR1 = 3.35, TR2 = 2.35, SILL = 6.3, UP = 9.8, IN = -0.2, ENDS = { E: "ns", W: "ns", N: "we", S: "we" };
  const line2 = (sd, m, s0, s1, y0, y1, d, w = 0.035) => { if (s1 - s0 < 0.01) wb(sd, m, s0 - w, s0 + w, y0, y1, d + 0.07, d, "bt"); else wb(sd, m, s0, s1, y0 - w, y0 + w, d + (m === "frame" ? 0.045 : 0.06), d); };
  // a storefront bay: gray panels along the top, dark glass below in silver mullions, a light gray base that steps with the walk.
  // row: the panes between the two transoms, "g" glass or "p" panel, one letter a pane; door: the pane with a pair of doors; infill: metres at the south end that are solid, with a service door
  const glaze = (sd, a, b, { row, n = Math.max(2, Math.round((b - a) / 1.63)), door = -1, baseH = 0.3, tr = TR1, infill = 0 } = {}) => {
    const e = b - infill, w = (e - a) / n, walk = (s) => base[sd](s), lo = Math.min(walk(a), walk(b)) - 0.1, P = (i) => a + w * i, d = IN + 0.05;
    if (infill) { const c = e + infill * 0.55, y = walk(c); wb(sd, "steel", e, b, lo, HEAD, IN + 0.08, IN, "b"); wb(sd, "frame", c - 0.6, c + 0.6, y, y + 2.3, IN + 0.13, IN + 0.08, "b"); wb(sd, "tan", c - 0.52, c + 0.52, y + 0.02, y + 2.22, IN + 0.17, IN + 0.13, "b"); }
    if (e - a < 1) return;
    wb(sd, "glass", a, e, lo, tr, d, IN, "bt"); wb(sd, "gray", a, e, tr, HEAD, d + 0.01, IN, "bt");
    for (let i = 0; i < n; i++) if (row && row[i] === "p") wb(sd, "panel", P(i), P(i + 1), TR2, TR1, d + 0.025, d, "bt");
    for (let i = 0; i <= n; i++) line2(sd, "unit", P(i) + (i ? i === n ? -0.035 : 0 : 0.035), P(i) + (i ? i === n ? -0.035 : 0 : 0.035), lo, HEAD, d);
    for (const y of row ? [TR2, tr] : [tr]) line2(sd, "unit", a, e, y, y, d);
    const k = Math.max(1, Math.round(n / 2)); for (let i = 0; i < k; i++) { const p = a + (e - a) * i / k, q = a + (e - a) * (i + 1) / k, c = P(door + 0.5), t = Math.max(walk(p), walk(q)) + baseH; for (const [s0, s1] of door < 0 || c + 1 < p || c - 1 > q ? [[p, q]] : [[p, c - 1], [c + 1, q]]) if (s1 - s0 > 0.05) wb(sd, "gray", s0, s1, lo, t, -0.02, IN, "b"); }
    if (door >= 0) { const c = P(door + 0.5), y = walk(c); wb(sd, "unit", c - 1, c + 1, y - 0.2, y + 2.45, -0.06, IN, "b"); for (const q of [-1, 1]) { const s0 = c + (q < 0 ? -0.88 : 0.04), s1 = c + (q < 0 ? -0.04 : 0.88); wb(sd, "glass", s0, s1, y + 0.2, y + 2.3, -0.03, -0.06, "b"); wb(sd, "frame", c + q * 0.16 - 0.025, c + q * 0.16 + 0.025, y + 0.9, y + 1.4, 0.03, -0.03); } }
  };
  // an upper opening: ribbed light metal with glass set between. seg: widths in order along the wall, "L" ribbed, "G" glass
  const upper = (sd, a, b, seg) => { const tot = seg.reduce((q, [, w]) => q + w, 0); let s = a; for (const [kind, w] of seg) { const e = s + w * (b - a) / tot, d = IN + 0.05; if (kind === "L") wb(sd, "louver", s, e, SILL, UP, d + 0.04, IN, "bt"); else { wb(sd, "glass", s, e, SILL, UP, d, IN, "bt"); line2(sd, "unit", s + 0.04, s + 0.04, SILL, UP, d); line2(sd, "unit", e - 0.04, e - 0.04, SILL, UP, d); if (e - s > 2.2) line2(sd, "frame", (s + e) / 2, (s + e) / 2, SILL, UP, d, 0.02); line2(sd, "frame", s, e, UP - 0.55, UP - 0.55, d, 0.02); } s = e; } };
  const LGL = [["L", 2.35], ["G", 3.25], ["L", 4.6]], WIDE = [["L", 3.75], ["G", 4.5], ["L", 2.8]], FIVE = [["L", 0.9], ["G", 1.3], ["L", 1.6], ["G", 3.3], ["L", 2.1]];
  const pier = (sd, s0, s1, up = 0.35) => { const end = Math.abs(s0) > 48.9 && (Math.abs(s0) === HU || Math.abs(s0) === HV) ? ENDS[sd][0] : Math.abs(s1) === HU || Math.abs(s1) === HV ? ENDS[sd][1] : ""; wb(sd, "brickP", s0, s1, BOT, HEAD, 0, IN, "bt" + end); if (up) { const c = (s0 + s1) / 2; wb(sd, "brick", end === ENDS[sd][0] ? s0 : end ? s1 - 1 : c - up, end === ENDS[sd][1] ? s1 : end ? s0 + 1 : c + up, SILL, UP, 0, IN, "bt" + end); } };
  const bands = (sd, a, b) => { const k = "t" + ENDS[sd]; wb(sd, "brick", a, b, UP, PAR, 0, IN, k); wb(sd, "brick", a, b, HEAD, SILL, 0, IN, ENDS[sd]); wb(sd, "soldier", a, b, HEAD, HEAD + 0.3, 0.015, 0, ENDS[sd]); wb(sd, "coping", a, b, SILL, SILL + 0.05, 0.03, IN, ENDS[sd]); wb(sd, "frame", a, b, BOT, UP, IN - 0.03, IN - 0.05, "bt" + ENDS[sd]); };
  // a blade sign: a colored box on black brackets
  const blade = (sd, s, y, m = "sign", h = 2.6, out = 1.6) => { wb(sd, "sign", s - 0.15, s + 0.15, y - 0.1, y + h + 0.1, out, 0.32); if (m !== "sign") for (const q of [-1, 1]) wb(sd, m, s + (q < 0 ? -0.19 : 0.15), s + (q < 0 ? -0.15 : 0.19), y, y + h, out - 0.02, 0.44); for (const t of [0.3, h - 0.4]) wb(sd, "sign", s - 0.05, s + 0.05, y + t, y + t + 0.1, 0.32); };
  const parapet = (u0, u1, v0, v1, y, h, m = "coping", t = 0.3) => { box(m, u0, u1, y, y + h, v0, v0 + t, ""); box(m, u0, u1, y, y + h, v1 - t, v1, ""); box(m, u0, u0 + t, y, y + h, v0 + t, v1 - t, "ns"); box(m, u1 - t, u1, y, y + h, v0 + t, v1 - t, "ns"); };
  const tglass = (sd, s0, s1, y0, y1, o) => { wb(sd, "tglass", s0, s1, y0, y1, o + 0.04, o); const n = Math.max(2, Math.round((s1 - s0) / 1.9)), m = Math.round((y1 - y0) / 2.7); for (let i = 1; i < n; i++) { const s = s0 + (s1 - s0) * i / n; wb(sd, "unitB", s - 0.02, s + 0.02, y0, y1, o + 0.06, o + 0.04, "bt"); } for (let j = 1; j < m; j++) { const y = y0 + (y1 - y0) * j / m; wb(sd, "unitB", s0, s1, y - 0.02, y + 0.02, o + 0.06, o + 0.04); } };
  // ---- towers: light smooth boxes hung on the wall with their bottoms above the walk, a glass face, a framed blank sign on each side above the roof ----
  const OUT = 1.4, tower = (sd, s0, s1, dep, yb) => {
    const e = sd === "E", u0 = e ? HU - dep : -HU - OUT, u1 = e ? HU + OUT : -HU + dep;
    box("tower", u0, u1, yb, TOW - 0.25, s0, s1, "t"); floor("roof", u0 + 0.3, u1 - 0.3, s0 + 0.3, s1 - 0.3, TOW - 0.35); parapet(u0 - 0.04, u1 + 0.04, s0 - 0.04, s1 + 0.04, TOW - 0.25, 0.25);
    tglass(sd, s0 + 0.25, s1 - 0.25, yb + 0.5, TOW - 0.5, OUT); if (e) { wb(sd, "tower", s0 - 0.06, s1 + 0.06, yb - 0.04, yb + 0.42, OUT + 0.45, OUT - 0.02); wb(sd, "frame", s0 + 0.8, s1 - 0.8, yb - 0.09, yb - 0.04, OUT - 0.35, OUT - 0.55); }
    const uc = (u0 + u1) / 2, k = Math.min(2.75, dep / 2 - 0.3); for (const [a, b, c, q] of [[s0 - 0.14, s0, s0 - 0.18, "s"], [s1, s1 + 0.14, s1 + 0.14, "n"]]) { box("sign", uc - k, uc + k, 13.5, 15.9, a, b, q); box("panel", uc - k + 0.18, uc + k - 0.18, 13.68, 15.72, c, c + 0.04, q); }
  };
  const EA = [-63.6, -57.6], EB = [-3.9, 4.7], EC = [47.5, 59.1], WA = [-69, -61], WB = [47.5, 54];
  tower("E", ...EA, 6.9, 5.35); tower("E", ...EB, 6.9, 5.35); tower("E", ...EC, 7.4, 5.35); tower("W", ...WA, 7, 4.1); tower("W", ...WB, 7, 4.1);
  wb("E", "sign", EA[0] + 0.7, EA[1] - 0.7, 5.79, 6.8, OUT + 0.35, OUT + 0.15);

  // ---- Canal St (east). The north bay, the entrance and the bays just south of it are in the 2016 photo; the rest repeats them ----
  const C = [[-HV, -79.2], [-69.4, -68.3], [-64.6, -63.5], [-59, -57.9], [-48.1, -47.1], [-37.3, -36.3], [-26.4, -25.4], [-15.5, -14.5], [-4.9, -3.8], [4.6, 5.7], [14.9, 15.9], [25.6, 26.6], [36.3, 37.3], [46.7, 47.8], [58.8, 59.9], [69.1, 70.1], [79.2, HV]];
  bands("E", -HV, HV); C.forEach((p) => pier("E", ...p));
  C.slice(1).forEach(([b], i) => { const a = C[i][1], under = [2, 8, 13].includes(i); glaze("E", a, b, { baseH: 0.78, tr: i < 2 ? 4.2 : TR1 + 0.35, n: i === 1 ? 3 : undefined, door: under ? Math.floor((b - a) / 3.4) : [4, 6, 10, 14].includes(i) ? 2 : -1 }); if (!under) upper("E", a - (i ? 0.2 : 0), b + (i < 15 ? 0.2 : 0), i === 1 ? [["L", 1], ["G", 2]] : [LGL, WIDE, FIVE][i % 3]); });
  for (const [s, y, m, h, out] of [[-68.85, 3.95, "red", 3.2, 1.6], [-64.3, 3.6, "red", 2.6, 1.6], [-57.35, 3.6, "red", 3.1, 1.75], [-36.8, 3.2, "blue", 2.75, 1.6], [-25.9, 3.1, "amber", 2.6, 1.6], [-15, 3, "red", 2.6, 1.6], [-4.5, 2.9, "panel", 2.5, 1.5], [15.4, 2.7, "sign", 2.6, 1.6], [26.1, 2.5, "sign", 2.6, 1.6], [69.6, 2, "sign", 2.6, 1.6]]) blade("E", s, y, m, h, out);
  for (const y of [3.5, 6.12]) wb("E", "sign", -47.68, -47.52, y, y + 0.12, 1.55);                                       // brackets with no sign, as photographed
  // ---- Taylor St (north): the two bays at Clinton St are in the 2014 photo; the rest repeats them ----
  const T1 = [[-HU, -48], [-40, -38.9], [-30.3, -29.3], [-20.6, -19.6], [-10.8, -9.7], [1.3, 2.4], [10.4, 11.4], [19.9, 20.9], [29.4, 30.4], [38.9, 39.9], [48, HU]];
  bands("N", -HU, HU); T1.forEach((p) => pier("N", ...p));
  T1.slice(1).forEach(([b], i) => { const a = T1[i][1]; if (i === 4) return; glaze("N", a, b, i < 4 ? { n: 5, row: i ? "ggggg" : "gpppg", door: i ? -1 : 2 } : { baseH: 0.4, door: i === 7 ? 2 : -1 }); upper("N", a - (i ? 0.2 : 0), b + (i < 9 ? 0.15 : 0), i === 0 ? FIVE : i === 1 ? [["L", 1], ["G", 3.8], ["L", 3.7]] : [LGL, WIDE, FIVE][i % 3]); });
  { const s0 = -9.8, s1 = 1.4, lo = yT(-4, -HV), d = 1; box("tower", s0, s1, BOT, 13.35, -HV - d, -77.5, "bt"); floor("roof", s0 + 0.3, s1 - 0.3, -HV - d + 0.3, -77.8, 13.3); parapet(s0 - 0.05, s1 + 0.05, -HV - d - 0.05, -77.45, 13.35, 0.25);
    wb("N", "glass", s0 + 1, s1 - 1, lo + 0.1, HEAD, d + 0.06, d, "b"); mullions("N", s0 + 1, s1 - 1, lo + 0.1, HEAD, 1.5, d + 0.06, [lo + 2.6]); tglass("N", s0 + 1, s1 - 1, SILL, 11.2, d); wb("N", "tower", s0 - 0.05, s1 + 0.05, HEAD + 0.2, HEAD + 0.65, d + 1.2, d); wb("N", "sign", s0 + 2.8, s1 - 2.8, HEAD + 0.66, HEAD + 1.3, d + 0.9, d + 0.7);
    for (const c of [-6.2, -2.2]) for (const q of [-0.95, 0, 0.95]) wb("N", "unit", c + q - 0.06, c + q + 0.06, lo, lo + 2.6, d + 0.2, d + 0.06, "b"); }
  for (const s of [-29.8, 20.4, 39.4]) blade("N", s, yT(s, -HV) + 2.9);
  // ---- Clinton St (west), bay by bay from the four 2014 photos ----
  bands("W", -HV, -26.2); bands("W", 26.4, HV);
  for (const p of [[-HV, -79.2], [-69.4, -68.3], [-61.4, -60.6], [-58.1, -57.3], [-47.9, -46.3], [-36.6, -35.3], [-26.9, -26.2], [26.4, 27], [36.5, 37.7], [47.4, 48.3], [54, 54.9], [58.4, 59.5], [69.2, 70.4], [79.3, HV]]) pier("W", ...p, 0.3);
  glaze("W", -79.2, -69.4, { n: 6, row: "gggggg" }); upper("W", -79.2, -69, [["L", 0.6], ["G", 3.1], ["L", 3.15], ["G", 0.8], ["L", 2.6]]);
  glaze("W", -68.3, -61.4, { n: 4, row: "gggg" }); glaze("W", -60.6, -58.1, { infill: 2.5 }); upper("W", -61, -58, [["L", 1]]);
  glaze("W", -57.3, -47.9, { n: 6, row: "pppggg", door: 1 }); upper("W", -57.4, -47.4, LGL); glaze("W", -46.3, -36.6, { n: 4, row: "gggg", infill: 2.7 }); upper("W", -46.8, -35.9, WIDE);
  glaze("W", -35.3, -26.9, { infill: 8.4 }); upper("W", -35.3, -26.8, [["G", 1.1], ["L", 2.3], ["G", 3], ["L", 2.2]]); wb("W", "unit", -28.6, -27.2, 2.6, 4.2, 0.02, IN + 0.08); for (let y = 2.75; y < 4.1; y += 0.22) wb("W", "steel", -28.5, -27.3, y, y + 0.08, 0.06, 0.02);
  glaze("W", 27, 36.5, { n: 6, row: "ggpppg", door: 3 }); upper("W", 27, 36.5, [["L", 1.4], ["G", 3.2], ["L", 2.2], ["G", 0.9], ["L", 1.3]]); glaze("W", 37.7, 47.4, { n: 6, row: "gggggg" }); upper("W", 37.4, 47.5, [["G", 3.6], ["L", 6.6]]);
  glaze("W", 48.3, 54, { n: 4, row: "gggg" }); glaze("W", 54.9, 58.4, { n: 2, row: "gg" }); upper("W", 54, 58.6, [["L", 1], ["G", 2]]); glaze("W", 59.5, 69.2, { n: 6, row: "gggggg" }); upper("W", 59.3, 69.5, LGL);
  glaze("W", 70.4, 79.3, { n: 4, row: "gppp", door: 3, infill: 2.9 }); upper("W", 70.1, 79.2, [["L", 2.2], ["G", 3.4], ["L", 3.3]]);
  // the garage: five deep smooth spandrels with long slots, columns set back behind them, a mostly solid wall at the street
  { const a = -21.6, b = 21.5, X = -HU, J = [-8.6, 8.4], S = [[2.1, 4.1, b], [5.7, 7.6, b], [8.65, 10.6, b], [11.55, 13.5, b], [14.45, 16.45, 8.4]];
    face("void", [[X + 9, BOT, a], [X + 9, BOT, b], [X + 9, 15, b], [X + 9, 15, a]], [-1, 0, 0]); for (const [v, n] of [[a + 0.02, 1], [b - 0.02, -1]]) face("conc", [[X, BOT, v], [X + 9, BOT, v], [X + 9, 12.3, v], [X, 12.3, v]], [0, 0, n]);
    for (const [y0, y1, e] of S) { box("concG", X, X + 0.2, y0, y1, a, e, ""); for (const v of J) if (v < e) box("frame", X - 0.01, X, y0, y1, v - 0.02, v + 0.02, "ebt"); const f = y1 - 0.95, k = y1 > 15 ? 0.35 : y1 > 13 ? 0.14 : 0; { box("conc", X + 0.2, X + 9, f - k - 0.16, f - k, a, e, "we" + (k ? "t" : "")); for (const v of [-17, -4, 3, 15]) if (v < e) box("panel", X + 3, X + 3.2, f - k - 0.26, f - k - 0.18, v - 0.7, v + 0.7, ""); } }
    for (const v of J) box("concG", X + 0.35, X + 1.1, 4.1, v < 0 ? 15 : 14.5, v - 0.45, v + 0.45, "bt");
    for (const y of [4.1, 7.6, 10.6]) box("conc", X + 0.35, X + 1, y, y + 1.7, b - 0.5, b - 0.06, "bt");
    // street level: [from, to] of wall at the front, and two recesses with their own back walls
    for (const [p, q] of [[-9.9, -0.2], [1.26, 12.3]]) box("concG", X + 0.05, X + 0.4, BOT, 2.1, p, q, "bt"); box("void", X + 1.4, X + 1.5, BOT, 2.1, -0.2, 1.26, "bt"); for (const [p, q] of [[-0.2, 1], [1.26, -1]]) face("concG", [[X + 0.05, BOT, p], [X + 1.4, BOT, p], [X + 1.4, 2.1, p], [X + 0.05, 2.1, p]], [0, 0, q]);
    for (const [p, q, d0, d1, top] of [[a, -9.9, -21.2, -14.2, 1], [12.3, b, 12.9, 17.8, 1]]) { const R = X + 1.5; box("concG", R, R + 0.2, BOT, 2.1, p, d0, "bt"); box("concG", R, R + 0.2, BOT, 2.1, d1, q, "bt"); box("concG", R, R + 0.2, top, 2.1, d0, d1, "t"); face("void", [[R + 0.19, BOT, d0], [R + 0.19, BOT, d1], [R + 0.19, top, d1], [R + 0.19, top, d0]], [-1, 0, 0]); floor("conc", X, R + 0.2, p, q, GR + 0.02); face("concG", [[X, 2.1, p], [R, 2.1, p], [R, 2.1, q], [X, 2.1, q]], [0, -1, 0]); }
    for (const [v, n] of [[-9.9, -1], [12.3, 1]]) face("concG", [[X + 0.05, BOT, v], [X + 1.5, BOT, v], [X + 1.5, 2.1, v], [X + 0.05, 2.1, v]], [0, 0, n]);
    for (const [p, q, y] of [[-13.7, -12.8, 0.9], [-11.8, -10.1, 1.48], [18.7, 19.6, 0.65]]) { box("frame", X + 1.46, X + 1.5, GR, y + 0.06, p - 0.06, q + 0.06, "be"); box("tan", X + 1.42, X + 1.46, GR + 0.03, y, p, q, "be"); }
    for (const [p, q, y0, y1] of [[-7.9, -5.7, -1, 1.28], [9, 9.7, 1.22, 1.67]]) { box("void", X + 0.02, X + 0.05, y0, y1, p, q, "e"); for (let y = y0 + 0.03; y < y1 - 0.08; y += 0.15) box("steel", X - 0.03, X + 0.02, y, y + 0.08, p, q, "e"); }
    box("void", X + 0.02, X + 0.05, -0.25, 0.8, 4.5, 6.1, "e"); for (let v = 4.6; v < 6.1; v += 0.2) box("frame", X - 0.06, X - 0.03, -0.3, 0.9, v, v + 0.03, "");
    // the foot of the south stair, pale concrete with a door, under the tower that hangs over it
    box("gray", X, X + 0.3, BOT, 4.7, b, 26.4, "bt"); box("frame", X - 0.03, X, GR, 0.5, 21.9, 23.2, "be"); box("tan", X - 0.06, X - 0.03, GR + 0.03, 0.44, 21.96, 23.14, "be"); }

  // ---- the alley (south): dark brick as at its Clinton St corner; the rest of this wall isn't in any photo ----
  wall("S", -HU, HU, PAR, "brick"); for (const c of [-34, 14.7, 34.3]) { const y = base.S(c); wb("S", "frame", c - 1.05, c + 1.05, y, y + 2.3, 0.1, 0, "b"); wb("S", "tan", c - 0.95, c + 0.95, y + 0.05, y + 2.2, 0.14, 0.1, "b"); wb("S", "unitB", c - 0.2, c + 0.2, y + 2.7, y + 2.95, 0.3); }
  for (const [a, b] of [[-46.5, -41.5], [40.9, 46.9]]) wb("S", "sign", a, b, 9.9, 12.1, 0.2);

  // ---- roofs ----
  for (const [a, b, c, d] of [[-HU, HU, -HV, -26.2], [23.3, HU, -26.2, 26.2], [-HU, HU, 26.2, HV]]) floor("roof", a, b, c, d, ROOF);
  box("coping", HU - 0.35, HU + 0.05, ROOF, PAR, -HV - 0.05, HV + 0.05, "b"); box("coping", -HU - 0.05, HU - 0.35, ROOF, PAR, -HV - 0.05, -HV + 0.35, "be"); box("coping", -HU - 0.05, HU - 0.35, ROOF, PAR, HV - 0.35, HV + 0.05, "be"); for (const [a, b] of [[-HV + 0.35, -26.5], [26.5, HV - 0.35]]) box("coping", -HU - 0.05, -HU + 0.35, ROOF, PAR, a, b, "b");
  for (const [a, b, c, d] of [[-30, -9.3, 31, 75.5], [1.2, 24.5, 31.5, 75.5], [34.6, 44.7, 9.2, 75.5]]) { box("coping", a - 0.2, b + 0.2, ROOF, ROOF + 0.12, c - 0.2, d + 0.2); box("sedum", a, b, ROOF + 0.12, ROOF + 0.2, c, d); }
  // garage decks: north bay and its east end up at +15.5, the south bay at +12.5, a ramp between
  const W0 = -HU + 0.15, rampY = table([[-47, DECK], [-40, DECK - 0.1], [8.9, LOW + 0.1]]);
  floor("deck", W0, 23.3, -26.2, -8.2, DECK); floor("deck", 9, 19.6, -8.2, 8.4, DECK); floor("deck", W0, 23.3, 8.4, 26.2, LOW); floor("deck", 9, 19.6, 5, 8.4, LOW);
  for (let i = 0; i < 10; i++) { const a = W0 + (8.9 - W0) * i / 10, b = W0 + (8.9 - W0) * (i + 1) / 10; face("deck", [[a, rampY(a), -8.2], [b, rampY(b), -8.2], [b, rampY(b), 8.4], [a, rampY(a), 8.4]], [0, 1, 0]); face("conc", [[a, DECK, -8.2], [b, DECK, -8.2], [b, rampY(b), -8.2], [a, rampY(a), -8.2]], [0, 0, 1]); face("conc", [[a, LOW, 8.4], [b, LOW, 8.4], [b, rampY(b), 8.4], [a, rampY(a), 8.4]], [0, 0, 1]); }
  box("conc", 8.8, 9.05, DECK - 0.5, DECK + 0.95, -8.2, 8.4, ""); face("void", [[9.02, LOW, -8.2], [9.02, LOW, 8.4], [9.02, DECK - 0.5, 8.4], [9.02, DECK - 0.5, -8.2]], [-1, 0, 0]); face("void", [[9.05, LOW, 8.35], [19.6, LOW, 8.35], [19.6, DECK - 0.4, 8.35], [9.05, DECK - 0.4, 8.35]], [0, 0, 1]); box("conc", 9.05, 19.6, DECK - 0.5, DECK + 0.95, 8.2, 8.45, "w");
  box("conc", W0, 23.3, ROOF, 16.5, -26.45, -26.2, ""); box("conc", 23.3, 23.55, ROOF, 16.5, -26.45, -9.6, ""); box("conc", W0, 23.55, LOW, 13.5, 26.2, 26.45, ""); box("conc", 23.3, 23.55, LOW, 13.5, 12.5, 26.2, "b");
  const rail = (a, b, v, y) => { const n = Math.round((b - a) / 3); for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; box("steel", u - 0.04, u + 0.04, y(u), y(u) + 1.1, v - 0.04, v + 0.04, "bt"); if (i < n) for (const h of [0.35, 0.7, 1.05]) { const w = a + (b - a) * (i + 1) / n; for (const q of [-1, 1]) face("steel", [[u, y(u) + h, v + 0.03 * q], [w, y(w) + h, v + 0.03 * q], [w, y(w) + h + 0.06, v + 0.03 * q], [u, y(u) + h + 0.06, v + 0.03 * q]], [0, 0, q]); } } };
  rail(-40, 8.8, -8.3, () => DECK); rail(W0 + 0.2, 8.8, 8.3, rampY);
  const line = (m, a, b, c, d, y) => { if (typeof y === "number") floor(m, a, b, c, d, y); else face(m, [[a, y(a) + 0.05, c], [b, y(b) + 0.05, c], [b, y(b) + 0.05, d], [a, y(a) + 0.05, d]], [0, 1, 0]); };
  for (const [u0, u1, rows, y] of [[-40.4, 8, [[-26, -20.6], [-13.8, -8.7]], DECK + 0.05], [-34, 18, [[20.8, 26]], LOW + 0.05], [-46, 18, [[8.7, 13.8]], LOW + 0.05], [-38, 7, [[-8, -3], [3.2, 8]], rampY]]) for (const [c, d] of rows) for (let u = u0; u <= u1; u += 2.6) line("panel", u, u + 0.12, c, d, y);
  for (let i = 0; i < 9; i++) { const v = -7.4 + i * 1.7; face("panel", [[10, DECK + 0.05, v], [18.6, DECK + 0.05, v + 1.2], [18.6, DECK + 0.05, v + 1.34], [10, DECK + 0.05, v + 0.14]], [0, 1, 0]); }
  for (const [u, v] of [[19.3, 14.2], [-36, 20]]) for (let i = 0; i < 5; i++) line("yellow", u + i * 0.75, u + i * 0.75 + 0.22, v, v + 4.6, LOW + 0.05);
  for (const [u, v, y] of [[-38, -8.6, DECK], [-12.5, -8.6, DECK], [10.5, -8.6, DECK], [-38, 8.75, LOW], [-13, 8.75, LOW]]) { box("conc", u - 0.3, u + 0.3, y, y + 0.8, v - 0.3, v + 0.3); box("frame", u - 0.07, u + 0.07, y + 0.8, y + 6, v - 0.07, v + 0.07, "b"); box("frame", u - 0.25, u + 0.25, y + 6, y + 6.14, v - 1, v + 1, ""); }
  // stairs, elevators, penthouse
  const head = (u0, u1, v0, v1, y0, y1, m = "tower", y2 = y1) => { box(m, u0, u1, y0, y2 - 0.22, v0, v1, "bt"); floor("roof", u0, u1, v0, v1, y2 - 0.25); parapet(u0 - 0.06, u1 + 0.06, v0 - 0.06, v1 + 0.06, y2 - 0.22, 0.22, "coping", 0.25); };
  head(-HU, -41.2, -26.2, -21.6, BOT, 18.8, "gray"); box("tower", -HU - OUT, -36.2, 4.6, 17.88, 21.6, 26.4, "t"); floor("roof", -HU - OUT, -36.2, 21.6, 26.4, 17.85); parapet(-HU - OUT - 0.06, -36.14, 21.54, 26.46, 17.88, 0.22, "coping", 0.25); { const k = [21.85, 26.15]; wb("W", "tglass", ...k, 5.1, 17.4, OUT + 0.04, OUT); for (const y of [7.6, 10.9, 14.2]) wb("W", "unitB", ...k, y - 0.03, y + 0.03, OUT + 0.06, OUT + 0.04); wb("W", "unitB", 23.97, 24.03, 5.1, 17.4, OUT + 0.06, OUT + 0.04, "bt"); } head(19.6, 24.2, -9.7, -3, LOW, 18.8); head(19.5, 25.4, -2.94, 6, LOW, 20.5); head(19.9, 24.6, 6.06, 12.7, LOW, 18.8); head(-9.9, 1.9, 58.1, 69.3, ROOF, 17.45);
  for (const [v, y] of [[-6.5, DECK], [1.5, DECK], [9.8, LOW]]) { box("frame", 19.28, 19.9, y, y + 2.5, v - 1.5, v + 1.5, "be"); box("glass", 19.22, 19.28, y + 0.1, y + 2.35, v - 1.35, v + 1.35, "e"); }
  box("unitB", -9.96, -9.9, 14, 16.4, 60, 67.5, "e"); for (let y = 14.2; y < 16.3; y += 0.35) box("steel", -10.02, -9.96, y, y + 0.08, 60.1, 67.4, "e");
  box("tan", -40, -39, LOW, LOW + 2.2, 21.52, 21.6, "s"); box("tan", -44.5, -43.4, DECK, DECK + 2.2, -21.6, -21.52, "n");

  // ---- roof units, where the aerial and LiDAR show them ----
  const fan = (u, v, y, r = 0.42) => { const n = 8, P = (i) => [u + r * Math.cos(i * Math.PI * 2 / n), y, v + r * Math.sin(i * Math.PI * 2 / n)]; for (let i = 0; i < n; i++) face("fan", [[u, y, v], P(i), P(i + 1)], [0, 1, 0]); };
  const legs = (a, b, c, d, y) => box("unitB", a + 0.2, b - 0.2, y, y + 0.35, c + 0.2, d - 0.2, "bt");
  for (const [u, v] of [[-35.2, -72.1], [-9, -72.1], [13.2, -72.1], [34.9, -72], [36.8, -56], [-35.2, -55.7], [13.4, -40.2], [-8.9, -40], [36.9, -37.9], [-35.2, -38], [36.4, -21.3]]) { const a = u - 4, b = u + 4; legs(a, b, v - 1.1, v + 1.1, ROOF); box("unitR", a, a + 3, ROOF + 0.35, ROOF + 1.75, v - 1.2, v + 1.2, ""); box("unit", a + 3, b, ROOF + 0.35, ROOF + 1.45, v - 0.95, v + 0.95, ""); for (const q of [0.8, 2.1]) fan(a + q, v, ROOF + 1.8, 0.5); for (let i = 1; i < 5; i++) box("unitB", a + 3 + i * 0.95, a + 3.06 + i * 0.95, ROOF + 0.4, ROOF + 1.5, v - 1, v + 1); }
  for (const [u, v, w, d] of [[-3.5, 33.2, 6.8, 2.2], [-3.5, 42.3, 6.8, 2.4], [-3.4, 54.7, 6.6, 2.2], [29.5, 32.7, 7, 2.2], [29.8, 43.4, 7, 2.2], [29.6, 51, 7, 2.4], [30, 60.4, 7, 2.4], [30, 70.4, 6.8, 2.4], [-34.4, 40, 1.9, 6], [-34.4, 53, 1.9, 6.6], [-34.3, 64.6, 1.9, 7], [32.1, 13.7, 1.7, 6.6], [32.2, 26, 1.7, 6]]) { const a = u - w / 2, b = u + w / 2, c = v - d / 2, e = v + d / 2, y = ROOF + 1.55; legs(a, b, c, e, ROOF); box("unit", a, b, ROOF + 0.35, y, c, e, ""); if (w > d) { box("unitB", b - 1.9, b + 0.05, y, y + 0.25, c - 0.05, e + 0.05); for (const q of [0.5, 1.4]) fan(b - q, v, y + 0.3, 0.38); box("unitB", a + 1.6, a + 1.7, ROOF + 0.4, y + 0.05, c - 0.05, e + 0.05); } else { box("unitB", a - 0.05, b + 0.05, y, y + 0.25, e - 1.9, e + 0.05); for (const q of [0.5, 1.4]) fan(u, e - q, y + 0.3, 0.38); } }
  const SMALL = [[35, -66.2], [35, -63.8], [35, -61.6], [0, -63], [0, -60.6], [23, -60], [-22.3, -63], [-22.3, -60.3], [-19, -59], [-16.7, -59], [-30, -54.2], [-30, -52.2], [-30, -50.2], [-26.5, -51.5], [-39, -48.8], [-39, -46.6], [-41.7, -48.4], [-22.5, -49.2], [-3, -49.3], [0, -49.3], [11.5, -49.2], [35, -49], [35, -46], [0, -32.8], [13, -33], [16.4, -33], [20, -33], [23.3, -33], [26.4, -21.2], [26.4, -18], [26.4, -15.5], [26.4, -12.8], [25.9, 14.8], [25.9, 17.4], [-44.7, 36], [-44.7, 38.7], [27.5, 56.1], [27.5, 66.1], [45.9, 38.2], [45.9, 69.5]];
  for (const [u, v] of SMALL) { box("unit", u - 0.6, u + 0.6, ROOF + 0.2, ROOF + 1.15, v - 0.6, v + 0.6, ""); box("fan", u - 0.5, u + 0.5, ROOF, ROOF + 0.2, v - 0.5, v + 0.5, "bt"); fan(u, v, ROOF + 1.2, 0.45); }
  // the refrigeration rack and its pipes (rust-stained roof round it in the aerial), chiller on the deck, pair of units by the elevators
  const shape = (m, cu, cv, a, b, y) => { const n = 14, P = (i) => { const t = i * Math.PI * 2 / n, k = 0.8 + 0.3 * Math.abs(Math.sin(i * 2.3)); return [cu + a * k * Math.cos(t), y, cv + b * k * Math.sin(t)]; }; for (let i = 0; i < n; i++) face(m, [[cu, y, cv], P(i), P((i + 1) % n)], [0, 1, 0]); };
  shape("stain", -26, -61.5, 5.2, 4, ROOF + 0.04); shape("stain", 37.4, -25.4, 6.5, 1.1, ROOF + 0.04); shape("stain", -28, 28.4, 4, 0.7, ROOF + 0.04); shape("stain", 39, 29, 3, 0.9, ROOF + 0.25);
  box("rust", -31.8, -25.2, ROOF + 0.5, ROOF + 1.7, -63.2, -59.2, ""); box("pipe", -31.4, -25.6, ROOF, ROOF + 0.5, -62.8, -59.6, "bt"); for (const v of [-62.4, -61.2, -60]) fan(-30, v, ROOF + 1.75, 0.5); for (const v of [-62.4, -61.2, -60]) fan(-27.4, v, ROOF + 1.75, 0.5);
  for (const [a, b, c, d] of [[-34, -25, -65.4, -65.2], [-34, -33.8, -65.4, -58], [-34, -17, -58.1, -57.9], [-28.2, -28, -57.9, -50], [21.3, 33, -30.3, -30], [21.3, 21.6, -30, -27.2], [24.5, 28.6, -27.5, -27.1], [-42.6, -42.4, 35.6, 46], [-44, -42.6, 41, 41.2]]) box("pipe", a, b, ROOF + 0.25, ROOF + 0.5, c, d, "");
  box("unit", 24.3, 28.6, ROOF + 0.3, ROOF + 1.9, -26.8, -24, ""); box("unitB", 10.4, 17.2, DECK + 0.3, DECK + 2.3, -25, -22.6, ""); for (let i = 0; i < 6; i++) fan(11.1 + i * 1.08, -23.8, DECK + 2.35, 0.48); box("unit", 18, 20.4, DECK + 0.2, DECK + 2.6, -25.3, -21.6, ""); box("unit", 21, 22.8, DECK + 0.2, DECK + 2.2, -25.2, -20.2, ""); for (const v of [-24, -21.5]) fan(21.9, v, DECK + 2.25, 0.7);
  for (let u = 9.8; u < 20.9; u += 1.5) box("steel", u - 0.04, u + 0.04, DECK, DECK + 1.8, -19.84, -19.76, "bt"); for (const h of [0.5, 1.1, 1.75]) box("steel", 9.8, 20.3, DECK + h, DECK + h + 0.06, -19.83, -19.77, "");
  box("tower", 18.9, 23.2, LOW, 14.3, 20.6, 26.1, "b", "roof"); for (const [u, v] of [[20.2, 22], [22, 22], [20.2, 24.5], [22, 24.5]]) { box("unit", u - 0.75, u + 0.75, 14.3, 15.6, v - 0.95, v + 0.95); fan(u, v, 15.65, 0.6); }

  // ---- ground ----
  const sheet = (m, N, P0, P1, h, skirt) => { for (let i = 0; i < N; i++) { const a = P0(i / N), b = P0((i + 1) / N), c = P1((i + 1) / N), d = P1(i / N), q = (p) => [p[0], h(p[0], p[1]), p[1]]; face(m, [q(a), q(b), q(c), q(d)], [0, 1, 0]); if (skirt) { const o = sub([c[0], 0, c[1]], [b[0], 0, b[1]]); face("conc", [q(d), q(c), [c[0], GR - 0.14, c[1]], [d[0], GR - 0.14, d[1]]], o); } } };
  const lerp = (a, b) => (t) => a + (b - a) * t, vs = lerp(-77.1, HV), us = lerp(-HU, 46.5), RC = -86.3;
  sheet("walk", 20, (t) => [HU, vs(t)], (t) => [walks ? uCurb(vs(t)) : uOut(vs(t)), vs(t)], yC, walks);
  const gapEnd = (vOut(0) + HV) / -SI * CO, ug = lerp(-HU, Math.min(gapEnd, 0)); if (!walks) { sheet("walk", 4, (t) => [ug(t), -HV], (t) => [ug(t), Math.min(-HV, vOut(ug(t)))], yT, false); const ux = lerp(-46, 42); sheet("walk", 12, (t) => [ux(t), vCurb(ux(t))], (t) => [ux(t), RC], yT, true); }
  else sheet("walk", 12, (t) => [us(t), -HV], (t) => [us(t), RC], yT, true);
  { const corner = (u, v) => { const k = Math.max(0, Math.min(1, (u - 46.5) / 2.5)); return yT(46.5, v) * (1 - k) + yC(Math.max(u, 49), Math.max(v, -77.1)) * k + (walks ? 0 : 0.02); }; for (const [a, b, c, d] of [[46.5, HU, RC, -HV], [HU, 52, RC, -77.1]]) sheet("walk", 1, (t) => [lerp(a, b)(t), d], (t) => [lerp(a, b)(t), c], corner, true); face("walk", [[52, corner(52, RC), RC], [52, corner(52, -77.1), -77.1], [uCurb(-77.1), corner(56, -77.1), -77.1]], [0, 1, 0]); face("conc", [[52, corner(52, RC), RC], [uCurb(-77.1), corner(56, -77.1), -77.1], [uCurb(-77.1), GR - 0.14, -77.1], [52, GR - 0.14, RC]], [1, 0, -1]); }
  { const top = yT(-HU, -HV), h = (u, v) => GR + (top - GR) * Math.max(0, Math.min(1, (-70 - v) / 10)), q = lerp(-HV, HV); sheet("walk", 24, (t) => [-HU, q(t)], (t) => [-52.9, q(t)], h, true); }
  if (alley) {
    const h = (u) => (u < HU ? base.S(Math.max(-HU, u)) : base.S(HU) + (yC(uOut(83), 83) - base.S(HU)) * Math.min(1, (u - HU) / (uOut(83) - HU))), U = [-52.9, -40, -20, 0, 20, 40, HU, uOut(83)]; if (walks) U.push(uCurb(83));
    for (let i = 1; i < U.length; i++) { const a = U[i - 1], b = U[i], w = i > 6; for (const [m, c, d] of [["walk", HV, 81.3], [w && i > 7 ? "walk" : "asph", 81.3, 88]]) face(m, [[a, h(a), c], [b, h(b), c], [b, h(b), d], [a, h(a), d]], [0, 1, 0]); face("conc", [[a, h(a), 88], [b, h(b), 88], [b, GR - 0.14, 88], [a, GR - 0.14, 88]], [0, 0, 1]); }
    face("conc", [[-52.9, GR, HV], [-52.9, GR, 88], [-52.9, GR - 0.14, 88], [-52.9, GR - 0.14, HV]], [-1, 0, 0]); { const e = U[U.length - 1]; face("conc", [[e, h(e), HV], [e, h(e), 88], [e, GR - 0.14, 88], [e, GR - 0.14, HV]], [1, 0, 0]); }
    box("conc", -30, -16.8, -1.5, -0.75, 84, 84.3); box("panel", -8.6, 2.1, 3, 3.65, 80.9, 87.4, "", "roof"); box("steel", -8.7, 2.2, 3.1, 3.3, 80.86, 87.46, "tb");
    for (const [u, v] of [[-8, 84.4], [1.5, 84.4], [-8, 86.9], [1.5, 86.9]]) box("panel", u - 0.25, u + 0.25, BOT + 0.4, 3, v - 0.25, v + 0.25, "b"); box("conc", -9.4, 2.9, GR, -1, 83.9, 84.9); box("unit", -3.9, -2.9, -1, 0.7, 84.1, 84.7);
    for (const [u, k] of [[13, -1], [46, -1]]) { const y = h(u) + 0.05, v = 83.2; face("panel", [[u, y, v - 0.09], [u + 1.6, y + 0.01, v - 0.09], [u + 1.6, y + 0.01, v + 0.09], [u, y, v + 0.09]], [0, 1, 0]); face("panel", [[u + 0.9 * k, y, v], [u, y, v - 0.35], [u, y, v + 0.35]], [0, 1, 0]); }
  }
  // ---- sidewalk planting and furniture: beds and trees read off the aerial, species and furniture assumed ----
  const mesh = (geo, name) => { const m = new THREE.Mesh(geo, M[name].mat); m.castShadow = m.receiveShadow = true; m.name = "maxwell-" + name; g.add(m); return m; };
  const stems = [], leaves = { leaf: [], leaf2: [], shrub: [] };
  if (planting) {
    for (const [v0, v1] of [[-74.6, -64.9], [-60, -53.3], [-50, -38.3], [-34, -22.1], [32, 39.2], [40.2, 47.4], [52, 58.6], [66, 77.2]]) { const n = Math.ceil((v1 - v0) / 3), u0 = 52, u1 = 54.6; for (let i = 0; i < n; i++) { const a = v0 + (v1 - v0) * i / n, b = v0 + (v1 - v0) * (i + 1) / n, y = yC(53, (a + b) / 2); box("conc", u0, u1, y - 0.5, y + 0.2, a, b, "b" + (i ? "n" : "") + (i < n - 1 ? "s" : "")); for (const u of [u0 + 0.14, u1 - 0.14]) { box("frame", u - 0.02, u + 0.02, y + 0.2, y + 0.6, a + 0.1, a + 0.14, "b"); for (const h of [0.42, 0.6]) box("frame", u - 0.02, u + 0.02, y + h, y + h + 0.04, a + 0.1, i < n - 1 ? b + 0.1 : b - 0.1, ""); } if (!i || i === n - 1) for (const h of [0.42, 0.6]) { const v = i ? b - 0.12 : a + 0.12; box("frame", u0 + 0.16, u1 - 0.16, y + h, y + h + 0.04, v - 0.02, v + 0.02, "we"); } floor("mulch", u0 + 0.18, u1 - 0.18, a, b, y + 0.25); box("mulch", u0 + 0.18, u1 - 0.18, y + 0.2, y + 0.25, a + 0.01, b - 0.01, "bt"); for (let k = 0; k < 4; k++) leaves.shrub.push([u0 + 0.55 + rnd() * 1.5, y + 0.4, a + 0.4 + rnd() * (b - a - 0.8), 0.32 + rnd() * 0.25]); } }
    const T = [[32.5, -83.9, 9.1, 2.3], [18.8, -83.9, 8.7, 2.2], [25.9, -83.7, 8.6, 2.2], [-16.2, -83.9, 8.7, 2.4], [39, -83.6, 7.8, 1.9], [53.2, -72.8, 7.5, 2.2], [53.2, -66.4, 7.7, 2.2], [53.3, -54.7, 7.8, 2.3], [53.3, -47.2, 5.5, 1.9], [53.2, -39.9, 7.1, 2.1], [53.3, -32.2, 7.2, 2], [53.3, -25.1, 7.5, 2], [53.3, 37.3, 8, 2.2], [53.3, 45, 7.3, 2.2], [53.3, 58, 7.3, 2], [53.3, 68.3, 6.7, 1.8], [53.3, 75.4, 8, 1.9], [-51.9, 31.5, 4.1, 1.4]];
    for (const [u, v, h, r] of T) { const y = u < -50 ? GR : v < -80 ? yT(u, v) : yC(u, v) + 0.2, k = rnd() < 0.5 ? "leaf" : "leaf2"; stems.push([u, y - 0.1, v, h * 0.55]); if (v < -80 || u < -50) floor("mulch", u - 0.75, u + 0.75, v - 0.75, v + 0.75, y + 0.06 + (v < -80 ? 0.05 : 0)); for (let i = 0; i < 6; i++) { const a = i * 1.05 + rnd(), q = i ? r * 0.5 : 0; leaves[k].push([u + Math.cos(a) * q, y + h * (i ? 0.52 + rnd() * 0.25 : 0.74), v + Math.sin(a) * q, r * (i ? 0.52 + rnd() * 0.12 : 0.62)]); } }
    for (const v of [-19, -17.6, -16.2, 9, 10.4]) { const u = 51, y = yC(u, v); for (const q of [-0.4, 0.4]) box("steel", u + q - 0.03, u + q + 0.03, y, y + 0.85, v - 0.03, v + 0.03, "b"); box("steel", u - 0.43, u + 0.43, y + 0.82, y + 0.88, v - 0.03, v + 0.03, ""); }
    for (const v of [-9, 8, 29]) { const y = yC(51, v); box("frame", 50.75, 51.25, y + 0.42, y + 0.5, v - 0.9, v + 0.9, ""); for (const q of [-0.7, 0.7]) box("frame", 50.8, 51.2, y, y + 0.42, v + q - 0.04, v + q + 0.04, "b"); box("frame", 51.9, 52.4, y - 0.05, y + 1, v + 2.3, v + 2.8, "b"); }
  }
  for (const [name, L] of Object.entries(leaves)) if (L.length) { const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, name === "shrub" ? 0 : 1), M[name].mat, L.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); L.forEach(([x, y, z, r], i) => im.setMatrixAt(i, m4.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(rnd() * 3, rnd() * 3, 0)), new THREE.Vector3(r, r * 0.9, r)))); im.castShadow = im.receiveShadow = true; im.name = "maxwell-" + name; g.add(im); }
  if (stems.length) { const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.09, 0.14, 1, 6), M.bark.mat, stems.length), m4 = new THREE.Matrix4(); stems.forEach(([x, y, z, h], i) => im.setMatrixAt(i, m4.makeScale(1, h, 1).setPosition(x, y + h / 2, z))); im.castShadow = true; im.name = "maxwell-bark"; g.add(im); }
  // the one store sign still true: Verizon has a license at 1004 S Canal St and its blade sign is in the 2016 photo (plain lettering, no logo)
  std("verizon", 0xffffff, { map: tex(256, 64, (c, w, h) => { c.fillStyle = "#a81c2b"; c.fillRect(0, 0, w, h); c.fillStyle = "#e4e4e6"; c.font = "bold 56px Arial, Helvetica, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("verizon", w / 2, h / 2, w - 16); }) });
  for (const q of [-1, 1]) { const m = mesh(new THREE.PlaneGeometry(1, 0.25), "verizon"); m.position.set(HU + 1.01, 4.35, -68.85 + q * 0.2); m.rotation.y = q < 0 ? Math.PI : 0; }
  for (const [name, b] of Object.entries(B)) { const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); geo.setIndex(b.i); mesh(geo, name); }
  return root;
}
