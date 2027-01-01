// The Maxwell, 1100 S Canal St, Chicago: a two-story shopping center wrapped round a six-level garage, on the west side of Canal St
// between Taylor St and the alley behind Staples. Gensler for the Bond Companies and Bucksbaum, built by Power Construction, 2013-14. As in 2025.
//
// Own frame: u east, v south, metres from the building's centre, turned 1.91 degrees. y = 0 is the Canal St walk at the lobby tower
// (182.4 m NAVD88): lift the model 1.6 m on a map whose flat ground is 180.8. Canal St's walk runs from +1.3 at Taylor St to -0.8 at the
// alley; Taylor St's falls from +1.4 to -1.3 at Clinton St; Clinton St is at -1.6.
// MEASURED (2022 LiDAR, 2025 county aerial): plan 98 x 160.4 m; roof +12.65; five entrance towers, the Taylor St entrance block, stairs, elevator core and
//   penthouse (place, size, height); garage decks at +15.5 and +12.5 with the ramp between them; roof units, green roofs, pole places; the
//   drive-through canopy; trees, planters, curbs. OpenStreetMap's outline lies 1.1-1.6 m west of the LiDAR's, so it isn't used for the walls.
// FROM CITY PERMITS: two stories, six garage levels, five loading spaces; the towers as entrances with signs on their north and south sides;
//   blade signs on Canal and Taylor Sts; which stores front which street. Signs are drawn blank: no source shows one in place.
// ASSUMED: every facade's materials, colors, windows, doors and openings (no usable photo was found), garage and dock doors on Clinton St, wear.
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
  std("precast", 0xffffff, { map: tex(512, 512, (c, w) => { c.fillStyle = "#c9c3b6"; c.fillRect(0, 0, w, w); for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { c.fillStyle = `rgba(${rnd() < 0.5 ? "90,80,60" : "255,250,238"},${(rnd() * 0.1).toFixed(3)})`; c.fillRect(i * 128, j * 64, 128, 64); } specks(c, w, 4000, 0.1); for (let i = 0; i < 26; i++) { c.fillStyle = "rgba(80,70,55,.05)"; c.fillRect(rnd() * w, 0, 3 + rnd() * 8, w); } grid(4, 8, "rgba(70,62,50,.5)")(c, w); }) }, 9.6);
  std("brick", 0xffffff, { map: tex(512, 512, (c, w) => { c.fillStyle = "#4a4541"; c.fillRect(0, 0, w, w); for (let j = 0; j < 32; j++) for (let i = -1; i < 12; i++) { const k = 0.82 + rnd() * 0.36; c.fillStyle = `rgb(${[92, 83, 77].map((q) => Math.round(q * k)).join(",")})`; c.fillRect((i + (j % 2) / 2) * 42.67 + 1, j * 16 + 1, 40.6, 13.6); } }) }, 2.4);
  std("metal", 0xffffff, { roughness: 0.6, metalness: 0.15, map: plain("#8f969a", 900, 10, 0.05, grid(4, 8, "rgba(40,44,48,.55)")) }, 7.2);
  std("roof", 0xffffff, { map: plain("#e6e6e1", 3000, 30, 0.05, grid(4, 1, "rgba(120,120,115,.25)")) }, 24);
  std("deck", 0xffffff, { map: plain("#cfc2a2", 5000, 26, 0.07, grid(6, 2, "rgba(110,95,70,.28)")) }, 18);
  std("sedum", 0xffffff, { map: tex(512, 512, (c, w) => { c.fillStyle = "#565036"; c.fillRect(0, 0, w, w); blots(c, w, 30, 0.14, 70); for (let i = 0; i < 9000; i++) { c.fillStyle = ["#6a6a3e", "#47472b", "#6e5a3c", "#5d6b37", "#3b3a25"][Math.floor(rnd() * 5)]; c.fillRect(rnd() * w, rnd() * w, 2 + rnd() * 3, 2 + rnd() * 3); } }) }, 15);
  std("walk", 0xffffff, { map: plain("#c6bfb2", 2500, 12, 0.05, grid(4, 4, "rgba(80,72,62,.45)")) }, 6);
  std("asph", 0xffffff, { map: plain("#6c6f70", 6000, 24, 0.09) }, 14);
  std("conc", 0xffffff, { map: plain("#b3ada0", 3500, 22, 0.08) }, 8);
  std("frame", 0x34383b, { roughness: 0.6, metalness: 0.15 }); std("glass", 0x4f6670, { roughness: 0.5, metalness: 0.1 }); std("glass2", 0x6b8089, { roughness: 0.5, metalness: 0.1 });
  std("void", 0x1e2022); std("sign", 0x2a2f33); std("panel", 0xe4e3dc); std("coping", 0xd6d5cf); std("white", 0xeceae2); std("yellow", 0xd9b23a); std("door", 0x9ba0a0); std("steel", 0x6a7073, { roughness: 0.6, metalness: 0.15 });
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
  const wall = (sd, s0, s1, y1 = PAR, m = "precast", y0 = BOT) => { const P = { E: (s, y) => [HU, y, s], W: (s, y) => [-HU, y, s], N: (s, y) => [s, y, -HV], S: (s, y) => [s, y, HV] }[sd], o = { E: [1, 0, 0], W: [-1, 0, 0], N: [0, 0, -1], S: [0, 0, 1] }[sd]; face(m, [P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1)], o); };
  const mullions = (sd, s0, s1, y0, y1, step, d, rows = [], sill = true) => { const n = Math.max(1, Math.round((s1 - s0) / step)); for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * i / n; wb(sd, "frame", s - 0.045, s + 0.045, y0, y1, d + 0.08, d, "bt"); } for (const y of [...(sill ? [y0] : []), ...rows, y1]) wb(sd, "frame", s0, s1, y - 0.05, y + 0.05, d + 0.07, d); };
  // a glazed shop bay: a masonry base that steps with the walk, glass to one level head, doors, a canopy, and a blank sign band
  const shop = (sd, s0, s1, head, { door = false, canopy = true, band = true, d = 0 } = {}) => {
    const w = s1 - s0, n = 3, lo = Math.min(base[sd](s0), base[sd](s1)), mid = (s0 + s1) / 2, bm = base[sd](mid);
    wb(sd, rnd() < 0.5 ? "glass" : "glass2", s0 - 0.06, s1 + 0.06, lo, head, d + 0.05, d, "b"); mullions(sd, s0, s1, lo, head, w / 5, d + 0.05, [bm + 3.05], false);
    for (let i = 0; i < n; i++) { const a = s0 + w * i / n, b = a + w / n; if (!(door && i === 1)) wb(sd, "brick", a, b, lo - 0.3, Math.max(base[sd](a), base[sd](b)) + 0.45, d + 0.2, d, "b"); }
    if (door) { const k = w / 10; wb(sd, "frame", mid - k - 0.12, mid + k + 0.12, bm - 0.15, bm + 2.75, d + 0.26, d, "b"); for (const q of [-1, 1]) { wb(sd, "glass2", mid + (q < 0 ? -k : 0.06), mid + (q < 0 ? -0.06 : k), bm + 0.22, bm + 2.35, d + 0.31, d + 0.26, "b"); wb(sd, "door", mid + q * 0.14 - 0.03, mid + q * 0.14 + 0.03, bm + 0.9, bm + 1.5, d + 0.4, d + 0.31); } }
    if (canopy) { const y = bm + 3.35; wb(sd, "steel", s0 + 0.2, s1 - 0.2, y, y + 0.16, d + 1.5); for (const s of [s0 + 1, s1 - 1]) { const a = 0.04; wb(sd, "steel", s - a, s + a, y + 0.16, y + 1.05, d + 0.21, d + 0.05, "b"); } }
    if (band) wb(sd, "metal", s0 - 0.06, s1 + 0.06, head + 0.05, head + 1.15, d + 0.16);
  };
  const strip = (sd, s0, s1, y0, y1) => { wb(sd, rnd() < 0.5 ? "glass" : "glass2", s0, s1, y0, y1, 0.05); mullions(sd, s0, s1, y0, y1, 1.5, 0.05); wb(sd, "coping", s0 - 0.1, s1 + 0.1, y0 - 0.16, y0 - 0.06, 0.2); };
  const pier = (sd, s, top = PAR - 0.55, w = 0.9) => { wb(sd, "brick", s - w / 2, s + w / 2, BOT, 6.6, 0.38, 0, "b"); wb(sd, "precast", s - w / 2, s + w / 2, 6.6, top, 0.3); wb(sd, "coping", s - w / 2 - 0.05, s + w / 2 + 0.05, 6.55, 6.7, 0.43); };
  const blade = (sd, s, y) => { wb(sd, "sign", s - 0.13, s + 0.13, y, y + 2.7, 1.62, 0.5); wb(sd, "steel", s - 0.04, s + 0.04, y + 0.4, y + 0.5, 0.5); wb(sd, "steel", s - 0.04, s + 0.04, y + 2.2, y + 2.3, 0.5); };
  const bays = (a, b, n, f) => { for (let i = 0; i < n; i++) f(a + (b - a) * i / n + 0.45, a + (b - a) * (i + 1) / n - 0.45, i); for (let i = 1; i < n; i++) pierAt.push(a + (b - a) * i / n); }; let pierAt = [];
  const run = (sd, a, b, n, f, top) => { pierAt = []; bays(a, b, n, f); for (const s of [a + 0.45, ...pierAt, b - 0.45]) pier(sd, s, top); };

  // ---- towers: [side, s0, s1, depth, out]; a glazed entrance front, metal sides, a sign panel on each side above the roof ----
  const parapet = (u0, u1, v0, v1, y, h, m = "coping", t = 0.3) => { box(m, u0, u1, y, y + h, v0, v0 + t, ""); box(m, u0, u1, y, y + h, v1 - t, v1, ""); box(m, u0, u0 + t, y, y + h, v0 + t, v1 - t, "ns"); box(m, u1 - t, u1, y, y + h, v0 + t, v1 - t, "ns"); };
  const tower = (sd, s0, s1, dep, { glaze = true, entry = true } = {}) => {
    const o = 0.7, e = sd === "E", u0 = e ? HU - dep : -HU - o, u1 = e ? HU + o : -HU + dep, lo = base[sd]((s0 + s1) / 2), w = s1 - s0;
    box("metal", u0, u1, BOT, TOW - 0.25, s0, s1, "bt"); floor("roof", u0 + 0.3, u1 - 0.3, s0 + 0.3, s1 - 0.3, TOW - 0.35); parapet(u0 - 0.05, u1 + 0.05, s0 - 0.05, s1 + 0.05, TOW - 0.25, 0.25);
    if (glaze) { wb(sd, "glass", s0 + 0.8, s1 - 0.8, lo + 3.9, TOW - 1.3, o + 0.06, o); mullions(sd, s0 + 0.8, s1 - 0.8, lo + 3.9, TOW - 1.3, 1.5, o + 0.06, [6.6, 9.2, 11.8]); }
    if (entry) { wb(sd, "glass2", s0 + 0.8, s1 - 0.8, lo, lo + 3.5, o + 0.06, o, "b"); const n = Math.max(2, Math.round(w / 2.6)); for (let i = 0; i < n; i++) { const c = s0 + w * (i + 0.5) / n; for (const q of [-0.95, 0, 0.95]) wb(sd, "frame", c + q - 0.05, c + q + 0.05, lo, lo + 2.5, o + 0.16, o + 0.06, "b"); wb(sd, "frame", c - 1, c + 1, lo + 2.45, lo + 2.6, o + 0.17, o + 0.06); wb(sd, "door", c - 0.13, c - 0.07, lo + 0.9, lo + 1.5, o + 0.24, o + 0.16); wb(sd, "door", c + 0.07, c + 0.13, lo + 0.9, lo + 1.5, o + 0.24, o + 0.16); } wb(sd, "steel", s0 - 0.1, s1 + 0.1, lo + 3.5, lo + 3.75, o + 2.2, o - 0.02); }
    const uc = (u0 + u1) / 2, k = Math.min(2.75, dep / 2 - 0.7); for (const [a, b, q] of [[s0 - 0.14, s0, "s"], [s1, s1 + 0.14, "n"]]) box("panel", uc - k, uc + k, 13.5, 15.9, a, b, q);
  };
  const EA = [-63.6, -57.6], EB = [-3.9, 4.7], EC = [47.5, 59.1], WA = [-69, -61], WB = [47.5, 54];
  tower("E", ...EA, 6.9); tower("E", ...EB, 6.9); tower("E", ...EC, 7.4); tower("W", ...WA, 7); tower("W", ...WB, 7, { glaze: true });

  // ---- Canal St (east): shops, blank upper floor with some glass ----
  wall("E", -HV, HV); const HE = 5.25;
  const upper = (sd, a, b, on, y0 = 8.3, y1 = 11.3) => { if (on) strip(sd, a + 0.5, b - 0.5, y0, y1); };
  run("E", -HV, EA[0], 2, (a, b, i) => { shop("E", a, b, HE, { door: i === 1 }); upper("E", a, b, true); });
  run("E", EA[1], EB[0], 7, (a, b, i) => { shop("E", a, b, HE, { door: i !== 1 && i !== 5 }); upper("E", a, b, i % 3 !== 1); });
  run("E", EB[1], EC[0], 6, (a, b, i) => { shop("E", a, b, HE, { door: i === 0 || i === 1 || i === 3 }); upper("E", a, b, i % 3 !== 2); });
  run("E", EC[1], HV, 3, (a, b) => { shop("E", a, b, HE); upper("E", a, b, true); });
  for (const s of [-79.3, -56, -34.6, -19.2, 19, 33.2, 72.8]) blade("E", s, yC(HU, s) + 4.5);
  // ---- Taylor St (north): level heads over a walk that falls 2.7 m to Clinton St ----
  wall("N", -HU, HU);
  run("N", -HU, -9.8, 5, (a, b, i) => { shop("N", a, b, i < 2 ? 3.4 : HE, { door: i === 0, band: i > 1 }); if (i < 2) wb("N", "metal", a, b, 3.45, 5.6, 0.16); upper("N", a, b, i > 1); });
  run("N", 1.4, HU, 6, (a, b, i) => { shop("N", a, b, HE, { canopy: i > 3 }); upper("N", a, b, i % 2 === 0); });
  { const s0 = -9.8, s1 = 1.4, lo = yT(-4, -HV), d = 1; box("metal", s0, s1, BOT, 13.35, -HV - d, -77.5, "bt"); floor("roof", s0 + 0.3, s1 - 0.3, -HV - d + 0.3, -77.8, 13.3); parapet(s0 - 0.05, s1 + 0.05, -HV - d - 0.05, -77.45, 13.35, 0.25);
    wb("N", "glass", s0 + 1, s1 - 1, lo + 0.1, 7.4, d + 0.06, d, "b"); mullions("N", s0 + 1, s1 - 1, lo + 0.1, 7.4, 1.5, d + 0.06, [lo + 2.6, 5]); wb("N", "steel", s0 + 0.4, s1 - 0.4, lo + 3.2, lo + 3.45, d + 1.8, d); wb("N", "sign", s0 + 2.8, s1 - 2.8, 8.4, 9.6, d + 0.14, d);
    for (const c of [-6.2, -2.2]) for (const q of [-0.95, 0, 0.95]) wb("N", "frame", c + q - 0.06, c + q + 0.06, lo, lo + 2.6, d + 0.2, d + 0.06, "b"); }
  for (const s of [-48.2, -24.6, 17.2, 41.1]) blade("N", s, yT(s, -HV) + 5);
  // ---- Clinton St (west): a restaurant corner, docks, the garage, back wall, shop ----
  wall("W", -HV, -26.2); wall("W", 26.2, HV);
  run("W", -HV, WA[0], 2, (a, b) => { shop("W", a, b, 3.4, { band: false }); wb("W", "metal", a, b, 3.45, 5.6, 0.16); });
  run("W", WA[1], -26.2, 5, (a, b) => { const c = (a + b) / 2; wb("W", "frame", c - 2, c + 2, GR, 3.1, 0.1, 0, "b"); wb("W", "door", c - 1.8, c + 1.8, GR, 2.9, 0.15, 0.1, "b"); for (let y = -0.8; y < 2.8; y += 0.7) wb("W", "steel", c - 1.8, c + 1.8, y, y + 0.04, 0.18, 0.15); wb("W", "steel", c - 2.2, c + 2.2, 3.5, 3.66, 1.3); for (const q of [-2.35, 2.35]) wb("W", "yellow", c + q - 0.09, c + q + 0.09, GR, GR + 1.1, 0.7, 0.52, "b"); });
  run("W", 26.6, WB[0], 3, (a, b, i) => { const c = (a + b) / 2; if (i < 2) { wb("W", "frame", c - 1.05, c + 1.05, GR, 0.75, 0.1, 0, "b"); wb("W", "door", c - 0.95, c + 0.95, GR, 0.65, 0.14, 0.1, "b"); } wb("W", "unitB", a + 0.8, b - 0.8, 7.6, 9.2, 0.08); for (let y = 7.8; y < 9.1; y += 0.28) wb("W", "steel", a + 0.9, b - 0.9, y, y + 0.06, 0.14, 0.08); });
  run("W", WB[1], HV, 4, (a, b, i) => { shop("W", a, b, 3.4, { door: i === 1, band: false }); wb("W", "metal", a, b, 3.45, 5.6, 0.16); });
  // the garage: spandrels at each level with open bays between, a way in beside the south stair
  { const a = -26.2, b = 26.2, X = -HU, L = [1, 3.9, 6.8, 9.7, 12.6], top = (v) => v < 8.4; wall("W", a, a + 0.5, 16.5, "conc"); wall("W", b - 0.5, b, 13.5, "conc");
    face("void", [[X + 4, BOT, a], [X + 4, BOT, b], [X + 4, 15, b], [X + 4, 15, a]], [-1, 0, 0]); floor("conc", X, X + 4, a, b, GR); for (const [v, n] of [[a + 0.02, 1], [b - 0.02, -1]]) face("conc", [[X, BOT, v], [X + 4, BOT, v], [X + 4, 12.3, v], [X, 12.3, v]], [0, 0, n]);
    for (const y of L) { box("conc", X - 0.12, X + 0.15, y - 0.35, y + 0.95, a, b, ""); if (y < 12) box("conc", X + 0.15, X + 4, y - 0.3, y, a, b, "we"); else box("conc", X + 0.15, X + 4, y - 0.3, y - 0.14, a, 8.4, "wet"); }
    box("conc", X - 0.12, X + 0.15, DECK - 0.35, 16.45, a, 8.4, ""); box("conc", X - 0.12, X + 0.15, GR, GR + 0.95, a, 7.6, "b");
    for (let i = 0; i <= 6; i++) { const v = a + 0.5 + (b - a - 1) * i / 6; box("brick", X - 0.34, X + 0.5, BOT, top(v) ? 16.5 : 13.5, v - 0.4, v + 0.4, "b"); }
    box("sign", X - 0.5, X - 0.12, 1.15, 2.05, 9.4, 16.6, "e"); box("yellow", X - 0.4, X - 0.3, 0.75, 0.9, 9.4, 16.6, ""); for (const v of [8.9, 12.9]) box("yellow", X - 0.55, X - 0.35, GR, GR + 1.1, v, v + 0.2, "b"); }

  // ---- the alley (south) ----
  wall("S", -HU, HU); run("S", -HU, HU, 10, (a, b, i) => { const c = (a + b) / 2, y = base.S(c); if ([1, 6, 8].includes(i)) { wb("S", "frame", c - 1.05, c + 1.05, y, y + 2.3, 0.1, 0, "b"); wb("S", "door", c - 0.95, c + 0.95, y + 0.05, y + 2.2, 0.14, 0.1, "b"); wb("S", "unitB", c - 0.2, c + 0.2, y + 2.7, y + 2.95, 0.3); } });
  for (const [a, b] of [[-46.5, -41.5], [40.9, 46.9]]) wb("S", "sign", a, b, 9, 11.2, 0.5, 0.32);
  for (const [s0, s1, sd] of [[-HV, HV, "E"], [-HU, HU, "N"], [-HU, HU, "S"], [-HV, -26.2, "W"], [26.2, HV, "W"]]) wb(sd, "metal", s0, s1, PAR - 0.5, PAR - 0.05, 0.34);   // the cornice band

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
  for (const [u0, u1, rows, y] of [[-40.4, 8, [[-26, -20.6], [-13.8, -8.7]], DECK + 0.05], [-34, 18, [[20.8, 26]], LOW + 0.05], [-46, 18, [[8.7, 13.8]], LOW + 0.05], [-38, 7, [[-8, -3], [3.2, 8]], rampY]]) for (const [c, d] of rows) for (let u = u0; u <= u1; u += 2.6) line("white", u, u + 0.12, c, d, y);
  for (let i = 0; i < 9; i++) { const v = -7.4 + i * 1.7; face("white", [[10, DECK + 0.05, v], [18.6, DECK + 0.05, v + 1.2], [18.6, DECK + 0.05, v + 1.34], [10, DECK + 0.05, v + 0.14]], [0, 1, 0]); }
  for (const [u, v] of [[19.3, 14.2], [-36, 20]]) for (let i = 0; i < 5; i++) line("yellow", u + i * 0.75, u + i * 0.75 + 0.22, v, v + 4.6, LOW + 0.05);
  for (const [u, v, y] of [[-38, -8.6, DECK], [-12.5, -8.6, DECK], [10.5, -8.6, DECK], [-38, 8.75, LOW], [-13, 8.75, LOW]]) { box("conc", u - 0.3, u + 0.3, y, y + 0.8, v - 0.3, v + 0.3); box("frame", u - 0.07, u + 0.07, y + 0.8, y + 6, v - 0.07, v + 0.07, "b"); box("frame", u - 0.25, u + 0.25, y + 6, y + 6.14, v - 1, v + 1, ""); }
  // stairs, elevators, penthouse
  const head = (u0, u1, v0, v1, y0, y1, m = "metal", y2 = y1) => { box(m, u0, u1, y0, y2 - 0.22, v0, v1, "bt"); floor("roof", u0, u1, v0, v1, y2 - 0.25); parapet(u0 - 0.06, u1 + 0.06, v0 - 0.06, v1 + 0.06, y2 - 0.22, 0.22, "coping", 0.25); };
  head(-48.5, -41.2, -26, -21.4, 12, 18.8); head(-49.7, -36.2, 22.1, 26.6, BOT, 18.1); head(19.6, 24.2, -9.7, -3, LOW, 18.8); head(19.5, 25.4, -2.94, 6, LOW, 20.5); head(19.9, 24.6, 6.06, 12.7, LOW, 18.8); head(-9.9, 1.9, 58.1, 69.3, ROOF, 17.45);
  for (const [v, y] of [[-6.5, DECK], [1.5, DECK], [9.8, LOW]]) { box("frame", 19.28, 19.9, y, y + 2.5, v - 1.5, v + 1.5, "be"); box("glass2", 19.22, 19.28, y + 0.1, y + 2.35, v - 1.35, v + 1.35, "e"); }
  for (let y = -0.4; y < 15; y += 2.9) { box("glass", -49.76, -49.7, y, y + 1.9, 23, 25.7, "e"); for (const v of [23, 24.35, 25.7]) box("frame", -49.84, -49.76, y, y + 1.9, v - 0.05, v + 0.05, "e"); }
  box("unitB", -9.96, -9.9, 14, 16.4, 60, 67.5, "e"); for (let y = 14.2; y < 16.3; y += 0.35) box("steel", -10.02, -9.96, y, y + 0.08, 60.1, 67.4, "e");
  box("door", -40, -39, LOW, LOW + 2.2, 22.02, 22.1, "s"); box("door", -44.5, -43.4, DECK, DECK + 2.2, -21.4, -21.32, "n");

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
  box("metal", 18.9, 23.2, LOW, 14.3, 20.6, 26.1, "b", "roof"); for (const [u, v] of [[20.2, 22], [22, 22], [20.2, 24.5], [22, 24.5]]) { box("unit", u - 0.75, u + 0.75, 14.3, 15.6, v - 0.95, v + 0.95); fan(u, v, 15.65, 0.6); }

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
    for (const [u, k] of [[13, -1], [46, -1]]) { const y = h(u) + 0.05, v = 83.2; face("white", [[u, y, v - 0.09], [u + 1.6, y + 0.01, v - 0.09], [u + 1.6, y + 0.01, v + 0.09], [u, y, v + 0.09]], [0, 1, 0]); face("white", [[u + 0.9 * k, y, v], [u, y, v - 0.35], [u, y, v + 0.35]], [0, 1, 0]); }
  }
  // ---- sidewalk planting and furniture: beds and trees read off the aerial, species and furniture assumed ----
  const mesh = (geo, name) => { const m = new THREE.Mesh(geo, M[name].mat); m.castShadow = m.receiveShadow = true; m.name = "maxwell-" + name; g.add(m); return m; };
  const stems = [], leaves = { leaf: [], leaf2: [], shrub: [] };
  if (planting) {
    for (const [v0, v1] of [[-74.6, -64.9], [-60, -53.3], [-50, -38.3], [-34, -22.1], [32, 39.2], [40.2, 47.4], [52, 58.6], [66, 77.2]]) { const n = Math.ceil((v1 - v0) / 3), u0 = 52, u1 = 54.6; for (let i = 0; i < n; i++) { const a = v0 + (v1 - v0) * i / n, b = v0 + (v1 - v0) * (i + 1) / n, y = yC(53, (a + b) / 2); box("conc", u0, u1, y - 0.5, y + 0.2, a, b, "b" + (i ? "n" : "") + (i < n - 1 ? "s" : "")); floor("mulch", u0 + 0.18, u1 - 0.18, a, b, y + 0.25); box("mulch", u0 + 0.18, u1 - 0.18, y + 0.2, y + 0.25, a + 0.01, b - 0.01, "bt"); for (let k = 0; k < 4; k++) leaves.shrub.push([u0 + 0.55 + rnd() * 1.5, y + 0.4, a + 0.4 + rnd() * (b - a - 0.8), 0.32 + rnd() * 0.25]); } }
    const T = [[32.5, -83.9, 9.1, 2.3], [18.8, -83.9, 8.7, 2.2], [25.9, -83.7, 8.6, 2.2], [-16.2, -83.9, 8.7, 2.4], [39, -83.6, 7.8, 1.9], [53.2, -72.8, 7.5, 2.2], [53.2, -66.4, 7.7, 2.2], [53.3, -54.7, 7.8, 2.3], [53.3, -47.2, 5.5, 1.9], [53.2, -39.9, 7.1, 2.1], [53.3, -32.2, 7.2, 2], [53.3, -25.1, 7.5, 2], [53.3, 37.3, 8, 2.2], [53.3, 45, 7.3, 2.2], [53.3, 58, 7.3, 2], [53.3, 68.3, 6.7, 1.8], [53.3, 75.4, 8, 1.9], [-51.9, 31.5, 4.1, 1.4]];
    for (const [u, v, h, r] of T) { const y = u < -50 ? GR : v < -80 ? yT(u, v) : yC(u, v) + 0.2, k = rnd() < 0.5 ? "leaf" : "leaf2"; stems.push([u, y - 0.1, v, h * 0.55]); if (v < -80 || u < -50) floor("mulch", u - 0.75, u + 0.75, v - 0.75, v + 0.75, y + 0.06 + (v < -80 ? 0.05 : 0)); for (let i = 0; i < 6; i++) { const a = i * 1.05 + rnd(), q = i ? r * 0.5 : 0; leaves[k].push([u + Math.cos(a) * q, y + h * (i ? 0.52 + rnd() * 0.25 : 0.74), v + Math.sin(a) * q, r * (i ? 0.52 + rnd() * 0.12 : 0.62)]); } }
    for (const v of [-19, -17.6, -16.2, 9, 10.4]) { const u = 51, y = yC(u, v); for (const q of [-0.4, 0.4]) box("steel", u + q - 0.03, u + q + 0.03, y, y + 0.85, v - 0.03, v + 0.03, "b"); box("steel", u - 0.43, u + 0.43, y + 0.82, y + 0.88, v - 0.03, v + 0.03, ""); }
    for (const v of [-9, 8, 29]) { const y = yC(51, v); box("frame", 50.75, 51.25, y + 0.42, y + 0.5, v - 0.9, v + 0.9, ""); for (const q of [-0.7, 0.7]) box("frame", 50.8, 51.2, y, y + 0.42, v + q - 0.04, v + q + 0.04, "b"); box("frame", 51.9, 52.4, y - 0.05, y + 1, v + 2.3, v + 2.8, "b"); }
  }
  for (const [name, L] of Object.entries(leaves)) if (L.length) { const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, name === "shrub" ? 0 : 1), M[name].mat, L.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(); L.forEach(([x, y, z, r], i) => im.setMatrixAt(i, m4.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e.set(rnd() * 3, rnd() * 3, 0)), new THREE.Vector3(r, r * 0.9, r)))); im.castShadow = im.receiveShadow = true; im.name = "maxwell-" + name; g.add(im); }
  if (stems.length) { const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.09, 0.14, 1, 6), M.bark.mat, stems.length), m4 = new THREE.Matrix4(); stems.forEach(([x, y, z, h], i) => im.setMatrixAt(i, m4.makeScale(1, h, 1).setPosition(x, y + h / 2, z))); im.castShadow = true; im.name = "maxwell-bark"; g.add(im); }
  for (const [name, b] of Object.entries(B)) { const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); geo.setIndex(b.i); mesh(geo, name); }
  return root;
}
