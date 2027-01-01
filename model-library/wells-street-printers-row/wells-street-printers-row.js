// Four older loft buildings in Printers Row, Chicago, as they stand in 2025-26, one named group each:
//   patten-building (161 W Harrison St, 12 stories), regal-apartments (651 S Wells St, 8), swigart-building (717-723 S Wells St, 10),
//   725-s-wells (725-729 S Wells St, 9). Vetro (611 S Wells) and Wells Street Tower (701 S Wells) stand between them and are separate models.
//
// Own frame: x east, z south, metres from CENTRE; each building turned 0.77 degrees, as its OpenStreetMap outline is. y = 0 is the Wells St sidewalk,
// 180.5 m NAVD88 (2022 LiDAR bare earth; the block is level to 0.3 m). On a flat map, lift it 0.1 m so the walks show.
// MEASURED (2022 LiDAR, 2025 county aerial): the walls' places (OpenStreetMap's lie up to 2.5 m north and 2 m west, so they're only used for
//   `replaces`), roofs, the Patten's two-story south part and penthouses, the Regal's three-story north wing, every large roof unit.
// FROM PHOTOS: the Regal's Wells St front (2009, 2023), its alley side (2004) and bare north wall (2009, 2013); the Patten's south and Financial Pl walls
//   (2004), five bays on Harrison St (2013) and dark brick (2010); the Swigart's brown brick, cornice and bare-and-windowed north wall (2023, 2013).
// ASSUMED: floor heights (even steps between the walk and the measured roof), all other walls, the whole of 725-729 but its brick color, every ground
//   floor but the Regal's, fire escapes, wear. Sources, details and notes: wells-street-printers-row.md; about 50,800 triangles
// and 35 materials (exact: wells-street-printers-row.json).
const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), C0 = [-87.6331, 41.8736], KX = kx(C0[1]);
export const WELLS_STREET_PRINTERS_ROW_CENTRE = C0;
export const WELLS_STREET_PRINTERS_ROW_BBOX = [C0[0] - 37 / KX, C0[1] - 121 / KY, C0[0] + 39 / KX, C0[1] + 95 / KY].map((v) => +v.toFixed(6));
// OpenStreetMap ways 148788183, 148788180, 148788177, 148788289
const WAYS = [
  [[1.63, -88.67], [32.58, -89.03], [33.19, -39.2], [2.23, -38.82]], [[-33.6, -15.45], [-3.49, -15.98], [-2.45, 18.47], [-33.11, 19.17]],
  [[-32.55, 68.04], [-1.63, 67.53], [-1.05, 96.62], [-32.16, 97.14]], [[-32.16, 97.14], [-1.05, 96.62], [-0.53, 118.57], [-31.89, 119.13]]];
// Measured: centre, half width, half depth
const TH = 0.0134, CO = Math.cos(TH), SI = Math.sin(TH);
const PAT = { c: [18.0, -63.9], hu: 15.5, hv: 24.95 }, REG = { c: [-16.35, 2.4], hu: 15.15, hv: 18.3 }, SWI = { c: [-14.85, 84.05], hu: 15.55, hv: 14.1 }, SEV = { c: [-13.9, 108.61], hu: 15.6, hv: 10.45 };
const ring = (origin, pts) => { const dx = (C0[0] - origin[0]) * kx(origin[1]), dz = (origin[1] - C0[1]) * KY, k = kx(origin[1]) / KX; return [...pts, pts[0]].flatMap(([x, z]) => [x * k + dx, z + dz]); };
const rect = (b, n = 0, e = 0, s = 0, w = 0) => [[-b.hu - w, -b.hv - n], [b.hu + e, -b.hv - n], [b.hu + e, b.hv + s], [-b.hu - w, b.hv + s]].map(([u, v]) => [b.c[0] + u * CO + v * SI, b.c[1] - u * SI + v * CO]);
/** The four mapped outlines this model stands in for, in the order of the groups. */
export function wellsStreetPrintersRowBuildingFootprints(origin = C0) { return WAYS.map((w) => ring(origin, w)); }
/** The four buildings as measured, with their own walks, for clearing the city layer's buildings and trees. */
export function wellsStreetPrintersRowSite(origin = C0) { return [ring(origin, rect(PAT, 4, 3.4)), ring(origin, rect(REG, 0, 0, 0, 3.8)), ring(origin, rect(SWI, 0, 0, 0, 4.4)), ring(origin, rect(SEV, 0, 0, 0, 4.8))]; }

/** walks: the buildings' own sidewalk strips. signs: the Regal's banners and canopy lettering. */
export function buildWellsStreetPrintersRow({ THREE, origin = C0, walks = true, signs = true }) {
  const root = new THREE.Group(); root.name = "wells-street-printers-row"; root.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  let seed = 1905; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // ---- materials ----
  const tex = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const M = {}, std = (name, color, o = {}, s = 1) => { M[name] = { mat: new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, vertexColors: true, name: "wspr-" + name, ...o }), s }; };
  // brick: 7.5 cm courses; `spread` is how much one brick differs from the next
  const bricks = (rgb, mortar, spread) => tex(512, 512, (c, w) => {
    c.fillStyle = mortar; c.fillRect(0, 0, w, w);
    for (let j = 0; j < 32; j++) for (let i = -1; i < 12; i++) {
      const k = 1 + (rnd() - 0.5) * spread, r = 1 + (rnd() - 0.5) * spread * 0.3, x = (i + (j % 2) / 2) * 42.67;
      c.fillStyle = `rgb(${Math.round(rgb[0] * k * r)},${Math.round(rgb[1] * k)},${Math.round(rgb[2] * k)})`; c.fillRect(x + 1.5, j * 16 + 1.5, 39.7, 13);
    }
  });
  const speckle = (base, n, a, lines) => tex(512, 512, (c, w) => {
    c.fillStyle = base; c.fillRect(0, 0, w, w);
    for (let i = 0; i < 26; i++) { const x = rnd() * w, y = rnd() * w, r = 30 + rnd() * 70, q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, (rnd() < 0.6 ? "rgba(50,46,40," : "rgba(255,255,250,") + a + ")"); q.addColorStop(1, "rgba(128,128,128,0)"); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
    for (let i = 0; i < n; i++) { c.fillStyle = (rnd() < 0.55 ? "rgba(30,26,20," : "rgba(255,252,244,") + (0.16 * rnd()).toFixed(3) + ")"; c.fillRect(rnd() * w, rnd() * w, 2, 2); }
    if (lines) { c.fillStyle = lines[1]; for (let i = 0; i < lines[0]; i++) { c.fillRect(i * w / lines[0], 0, 2, w); if (lines[2]) c.fillRect(0, i * w / lines[0], w, 2); } }
  });
  std("red", 0xffffff, { map: bricks([136, 89, 75], "#8d7a6d", 0.28) }, 2.4);            // the Regal's front
  std("patten", 0xffffff, { map: bricks([122, 82, 70], "#75635a", 0.26) }, 2.4);        // the Patten's street fronts
  std("common", 0xffffff, { map: bricks([136, 111, 96], "#9a8c7e", 0.36) }, 2.4);       // bare side walls
  std("buff", 0xffffff, { map: bricks([162, 144, 112], "#a3967f", 0.22) }, 2.4);        // the Regal's alley side
  std("brown", 0xffffff, { map: bricks([104, 78, 66], "#6d5d53", 0.28) }, 2.4);         // the Swigart
  std("brown2", 0xffffff, { map: bricks([120, 88, 72], "#7b695d", 0.3) }, 2.4);         // 725-729
  std("infill", 0xffffff, { map: bricks([186, 124, 98], "#a99585", 0.25) }, 2.4);
  std("stone", 0xffffff, { map: speckle("#c9bfa9", 1800, 0.08) }, 5); std("coping", 0xffffff, { map: speckle("#b3a594", 1500, 0.08) }, 5); std("tile", 0x9b5742);
  std("roofG", 0xffffff, { map: speckle("#a3a7a9", 2500, 0.06, [3, "rgba(70,72,74,.28)"]) }, 9); std("roofW", 0xffffff, { map: speckle("#dadbd6", 2500, 0.07, [3, "rgba(120,120,115,.3)"]) }, 9);
  std("gravel", 0xffffff, { map: speckle("#a89a7d", 9000, 0.1) }, 7); std("roofD", 0xffffff, { map: speckle("#5f6669", 2200, 0.07) }, 8);
  std("deck", 0xffffff, { map: speckle("#8e6c57", 1500, 0.06, [16, "rgba(40,28,20,.55)"]) }, 2.4);
  std("walk", 0xffffff, { map: speckle("#b9b3a7", 2500, 0.07, [4, "rgba(80,74,64,.5)", 1]) }, 6);
  const G = { roughness: 0.5, metalness: 0.1 }; std("glassA", 0x2c363b, G); std("glassB", 0x475760, G); std("glassC", 0x8a8f8c, { roughness: 0.7 }); std("rail", 0x9fb6b4, G);
  std("green", 0x3b5549, { roughness: 0.65 }); std("cream", 0xd6d0bd); std("dark", 0x2f3232, { roughness: 0.65 }); std("greenL", 0x6f7a69);
  std("steel", 0x6d7376, { roughness: 0.6, metalness: 0.15 }); std("black", 0x202224, { roughness: 0.65 }); std("unit", 0xcfd1cd, { roughness: 0.6, metalness: 0.1 }); std("unitB", 0x9da2a3, { roughness: 0.6, metalness: 0.1 }); std("fan", 0x34383a); std("white", 0xe8e8e3);
  std("turf", 0x6f8a46); std("plant", 0x5b7440, { flatShading: true }); std("door", 0x777a78); std("blue", 0x53708a);
  std("sign", 0xffffff, { roughness: 0.7, map: tex(128, 192, (c, w, h) => { c.fillStyle = "#17191b"; c.fillRect(0, 0, w, h); c.fillStyle = "#f0efe9"; c.font = "600 30px Georgia, serif"; c.textAlign = "center"; c.fillText("REGAL", w / 2, 66); }) });
  // ---- geometry: one batch per group and material ----
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  let B = {}, top = 40;                                                             // the current building's batches and roof height
  // light aging: soft broad changes of tone, darker at the walk and under the parapet; a function of place, so pieces of one wall meet evenly
  const age = ([x, y, z]) => 0.94 + 0.045 * Math.sin(x * 0.31 + y * 0.17) * Math.sin(z * 0.23 - y * 0.11 + 1) - 0.11 * Math.exp(-Math.max(0, y) / 1.6) - 0.07 * Math.exp(-Math.abs(top - y) / 1.8);
  const face = (m, pts, out, uv) => {
    let n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])); const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map((q) => q / l);
    if (dot(n, out) < 0) { pts = [...pts].reverse(); if (uv) uv = [...uv].reverse(); n = n.map((q) => -q); }
    const b = B[m] || (B[m] = { p: [], n: [], u: [], c: [], i: [] }), k = b.p.length / 3, s = M[m].s, up = Math.abs(n[1]) > 0.7, h = Math.hypot(n[0], n[2]) || 1;
    pts.forEach((q, i) => { b.p.push(...q); b.n.push(...n); const a = age(q); b.c.push(a, a, a); if (uv) b.u.push(...uv[i]); else b.u.push((up ? q[0] : (q[0] * n[2] - q[2] * n[0]) / h) / s, (up ? -q[2] : q[1]) / s); });
    b.i.push(k, k + 1, k + 2); if (pts.length > 3) b.i.push(k, k + 2, k + 3);
  };
  // a box in the building's frame; `skip` leaves out hidden faces (b bottom, t top, n e s w)
  const box = (m, u0, u1, y0, y1, v0, v1, skip = "b", mt = m) => {
    const f = (k, mm, p, o) => { if (!skip.includes(k)) face(mm, p, o); };
    f("t", mt, [[u0, y1, v0], [u1, y1, v0], [u1, y1, v1], [u0, y1, v1]], [0, 1, 0]); f("b", m, [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]], [0, -1, 0]);
    f("n", m, [[u0, y0, v0], [u1, y0, v0], [u1, y1, v0], [u0, y1, v0]], [0, 0, -1]); f("s", m, [[u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]], [0, 0, 1]);
    f("w", m, [[u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]], [-1, 0, 0]); f("e", m, [[u1, y0, v0], [u1, y0, v1], [u1, y1, v1], [u1, y1, v0]], [1, 0, 0]);
  };
  const OUT = { N: [0, 0, -1], S: [0, 0, 1], E: [1, 0, 0], W: [-1, 0, 0] };
  /** A wall's own drawing plane: s runs to the right as seen from outside, from the wall's middle `mid`; d stands out from the wall. */
  const plane = (side, at, mid = 0) => {
    const P = { N: (s, y, d) => [mid - s, y, at - d], S: (s, y, d) => [mid + s, y, at + d], E: (s, y, d) => [at + d, y, mid - s], W: (s, y, d) => [at - d, y, mid + s] }[side], o = OUT[side];
    const q = (m, s0, s1, y0, y1, d = 0, uv) => face(m, [P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d)], o, uv);
    const bx = (m, s0, s1, y0, y1, d0, d1, ends = true) => {                        // a block standing out from d0 to d1, without its back
      q(m, s0, s1, y0, y1, d1); face(m, [P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1)], [0, 1, 0]); face(m, [P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1)], [0, -1, 0]);
      if (ends) { const e = sub(P(1, 0, 0), P(0, 0, 0)); face(m, [P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0)], e.map((k) => -k)); face(m, [P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0)], e); }
    };
    return { P, q, bx, o };
  };
  const GL = ["glassA", "glassA", "glassB", "glassB", "glassC"], pick = () => GL[Math.floor(rnd() * GL.length)];
  // one opening: reveals, sill, then `n` units side by side. kind: dh double-hung sash; fix grid of panes; infill bricked up; door; none (a dark slot)
  const opening = (pl, wallM, w, y0, y1) => {
    const { q, bx, P } = pl, { s, w: wd, n = 1, kind = "dh", frame = "dark", sill = "stone", r = 0.24, rows = 2 } = w, a = s - wd / 2, b = s + wd / 2, dep = kind === "infill" ? 0.1 : r, e = sub(P(1, 0, 0), P(0, 0, 0));
    face(wallM, [P(a, y0, 0), P(a, y0, -dep), P(a, y1, -dep), P(a, y1, 0)], e); face(wallM, [P(b, y0, 0), P(b, y0, -dep), P(b, y1, -dep), P(b, y1, 0)], e.map((k) => -k));
    face(wallM, [P(a, y1, 0), P(b, y1, 0), P(b, y1, -dep), P(a, y1, -dep)], [0, -1, 0]); face(sill || wallM, [P(a, y0, 0), P(b, y0, 0), P(b, y0, -dep), P(a, y0, -dep)], [0, 1, 0]);
    if (sill) bx(sill, a - 0.1, b + 0.1, y0 - 0.17, y0 - 0.005, 0, 0.09);
    if (kind === "infill") { q("infill", a, b, y0, y1, -dep); return; }
    if (kind === "door") { q(frame, a, b, y0, y1, -dep); for (let k = 1; k < 5; k++) bx("steel", a + 0.05, b - 0.05, y0 + (y1 - y0) * k / 5 - 0.03, y0 + (y1 - y0) * k / 5 + 0.03, -dep, -dep + 0.05, false); return; }
    const t = 0.085, uw = wd / n, fr = -dep + 0.1;
    q(frame, a, b, y1 - t, y1, fr); q(frame, a, b, y0, y0 + t, fr);
    for (let i = 0; i <= n; i++) { const c = a + i * uw, l = i === 0 ? c : c - t * (n > 1 ? 0.9 : 1), h = i === n ? c : c + t * 0.9; if (i > 0 && i < n) bx(frame, l, h, y0 + t, y1 - t, fr - 0.06, fr + 0.03, false); q(frame, i === n ? c - t : l, i === 0 ? c + t : h, y0 + t, y1 - t, fr); }
    for (let i = 0; i < n; i++) {
      const l = a + i * uw + t, h = l + uw - 2 * t, ga = a + i * uw, gb = ga + uw, g = pick();
      if (kind === "dh") { const m = (y0 + y1) / 2; q(g, ga, gb, m, y1, -dep + 0.03); q(rnd() < 0.7 ? g : "glassA", ga, gb, y0, m, -dep); q(frame, l, h, m - 0.035, m + 0.05, -dep + 0.07); }
      else { for (let k = 0; k < rows; k++) { const ya = y0 + (y1 - y0) * k / rows, yb = y0 + (y1 - y0) * (k + 1) / rows; q(rnd() < 0.8 ? g : pick(), ga, gb, ya, yb, -dep); if (k) q(frame, l, h, ya - 0.035, ya + 0.035, -dep + 0.05); } }
    }
  };
  /** A wall from s0 to s1 and y0 to y1 with rows of openings cut in it. rows: [bottom, top, [openings]], from the ground up. */
  const wall = (pl, m, s0, s1, y0, y1, rows = []) => {
    let y = y0;
    for (const [a, b, ws] of rows) {
      if (a > y) pl.q(m, s0, s1, y, a); let s = s0;
      for (const w of [...ws].sort((p, r) => p.s - r.s)) { if (w.s - w.w / 2 > s + 1e-4) pl.q(m, s, w.s - w.w / 2, a, b); opening(pl, m, w, a, b); s = w.s + w.w / 2; }
      if (s1 > s + 1e-4) pl.q(m, s, s1, a, b); y = b;
    }
    if (y1 > y) pl.q(m, s0, s1, y, y1);
  };
  const even = (n, len, mid = 0) => Array.from({ length: n }, (_, i) => mid - len / 2 + (i + 0.5) * len / n);
  // roof floor, parapet backs and coping over a rectangle whose outer walls are drawn up to `p`
  const roof = (m, u0, u1, v0, v1, y, p, cop = "coping", back = "common", skip = "") => {
    const t = 0.34, a = u0 + t, b = u1 - t, c = v0 + t, d = v1 - t; face(m, [[a, y, c], [b, y, c], [b, y, d], [a, y, d]], [0, 1, 0]);
    if (!skip.includes("n")) { face(back, [[a, y, c], [b, y, c], [b, p, c], [a, p, c]], [0, 0, 1]); box(cop, u0 - 0.07, u1 + 0.07, p, p + 0.14, v0 - 0.07, c + 0.05, ""); }
    if (!skip.includes("s")) { face(back, [[a, y, d], [b, y, d], [b, p, d], [a, p, d]], [0, 0, -1]); box(cop, u0 - 0.07, u1 + 0.07, p, p + 0.14, d - 0.05, v1 + 0.07, ""); }
    face(back, [[a, y, c], [a, y, d], [a, p, d], [a, p, c]], [1, 0, 0]); box(cop, u0 - 0.07, a + 0.05, p, p + 0.14, c + 0.05, d - 0.05, "ns"); face(back, [[b, y, c], [b, y, d], [b, p, d], [b, p, c]], [-1, 0, 0]); box(cop, b - 0.05, u1 + 0.07, p, p + 0.14, c + 0.05, d - 0.05, "ns");
  };
  const cyl = (m, u, v, r, y0, y1, n = 10, cap = m) => { for (let i = 0; i < n; i++) { const a = i / n * 6.28318, b = (i + 1) / n * 6.28318, p = [u + r * Math.cos(a), v + r * Math.sin(a)], q = [u + r * Math.cos(b), v + r * Math.sin(b)]; face(m, [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]); face(cap, [[u, y1, v], [p[0], y1, p[1]], [q[0], y1, q[1]]], [0, 1, 0]); } };
  const fans = (u0, u1, v0, v1, nu, nv, y, r) => { for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) cyl("steel", u0 + (i + 0.5) * (u1 - u0) / nu, v0 + (j + 0.5) * (v1 - v0) / nv, r, y, y + 0.14, 8, "fan"); };
  const railing = (u0, u1, v0, v1, y, sides = "nesw", m = "black") => { const f = (a, b, c, d) => { box(m, a, b, y + 1.0, y + 1.06, c, d, ""); box(m, a, b, y + 0.5, y + 0.54, c, d, ""); const L = Math.max(b - a, d - c), n = Math.max(1, Math.round(L / 1.6)); for (let i = 0; i <= n; i++) { const k = i / n, x = b - a > d - c ? a + k * (b - a - 0.05) : a, z = b - a > d - c ? c : c + k * (d - c - 0.05); box(m, x, x + 0.05, y, y + 1.0, z, z + 0.05, "bt"); } };
    if (sides.includes("n")) f(u0, u1, v0, v0 + 0.05); if (sides.includes("s")) f(u0, u1, v1 - 0.05, v1); if (sides.includes("w")) f(u0, u0 + 0.05, v0 + 0.06, v1 - 0.06); if (sides.includes("e")) f(u1 - 0.05, u1, v0 + 0.06, v1 - 0.06); };
  // iron fire escape: a platform at each floor, stairs between, rails
  const escape = (pl, s, w, ys) => ys.forEach((y, i) => {
    const d = 1.15; pl.bx("black", s - w / 2, s + w / 2, y - 0.08, y, 0.02, d); pl.bx("black", s - w / 2, s + w / 2, y + 0.95, y + 1.01, d - 0.05, d); pl.bx("black", s - w / 2, s + w / 2, y + 0.48, y + 0.52, d - 0.05, d);
    for (let k = 0; k <= 4; k++) { const c = s - w / 2 + k * (w - 0.05) / 4; pl.bx("black", c, c + 0.05, y, y + 0.95, d - 0.05, d, true); }
    if (i) { const z = ys[i - 1], dir = i % 2 ? 1 : -1, a = s - dir * w * 0.36, b = s + dir * w * 0.36; for (const dd of [0.35, 0.95]) { const e = [pl.P(a, z, dd), pl.P(b, y - 0.08, dd), pl.P(b, y - 0.3, dd), pl.P(a + dir * 0.25, z, dd)]; face("black", e, pl.o); face("black", e, pl.o.map((k) => -k)); }
      for (let k = 1; k < 9; k++) { const c = a + (b - a) * k / 9, h = z + (y - z) * k / 9 - 0.1; pl.bx("black", c - 0.13, c + 0.13, h, h + 0.03, 0.37, 0.93, false); } }
  });
  const group = (name, b, rf, draw) => {
    B = {}; top = rf; const g = new THREE.Group(); g.name = name; g.position.set(b.c[0], 0, b.c[1]); g.rotation.y = TH; draw(b.hu, b.hv, (x, z) => { const dx = x - b.c[0], dz = z - b.c[1]; return [dx * CO - dz * SI, dx * SI + dz * CO]; });
    for (const [m, q] of Object.entries(B)) { const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3)); ge.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(q.u, 2)); ge.setAttribute("color", new THREE.Float32BufferAttribute(q.c, 3)); ge.setIndex(q.i);
      const me = new THREE.Mesh(ge, M[m].mat); me.name = name + "-" + m; me.castShadow = me.receiveShadow = true; g.add(me); }
    root.add(g);
  };
  // roof boxes given as measured: [material, x0, x1, z0, z1, height above the roof, kind]
  const units = (loc, y, list) => list.forEach(([m, x0, x1, z0, z1, h, f]) => { const [a, c] = loc(x0, z0), [b, d] = loc(x1, z1); const lift = f && f.legs ? f.legs : 0;
    if (lift) { box("steel", a + 0.1, a + 0.25, y, y + lift, c + 0.1, d - 0.1, "bt"); box("steel", b - 0.25, b - 0.1, y, y + lift, c + 0.1, d - 0.1, "bt"); }
    box(m, a, b, y + lift, y + h, c, d, lift ? "" : "b", f && f.top || m); if (f && f.fans) fans(a + 0.1, b - 0.1, c + 0.1, d - 0.1, f.fans[0], f.fans[1], y + h, f.r || 0.38);
    if (f && f.vent) { box("fan", a + 0.25, b - 0.25, y + lift + 0.3, y + h - 0.35, d, d + 0.03, "nb"); box("fan", b, b + 0.03, y + lift + 0.3, y + h - 0.35, c + 0.3, d - 0.3, "wb"); } });
  const pipes = (loc, y, list, m = "steel") => list.forEach(([x0, x1, z0, z1, h = 0.45, w = 0.16]) => { const [a, c] = loc(x0, z0), [b, d] = loc(x1, z1); box(m, Math.min(a, b) - (x0 === x1 ? w / 2 : 0), Math.max(a, b) + (x0 === x1 ? w / 2 : 0), y + h, y + h + w, Math.min(c, d) - (x0 === x1 ? 0 : w / 2), Math.max(c, d) + (x0 === x1 ? 0 : w / 2), ""); });
  const strip = (u0, u1, v0, v1, skip) => { if (walks) box("walk", u0, u1, -0.4, 0, v0, v1, skip); };

  // ==== Patten Building, 161 W Harrison St ====
  group("patten-building", PAT, 44.3, (hu, hv, loc) => {
    const R = 44.3, P = 45.2, G0 = 4.7, F = 3.6, vt = 11.6, LOW = 8.5, LP = 9.35, fl = (i) => G0 + (i - 2) * F, mid = (vt - hv) / 2, D = vt + hv;
    const row = (i, ws, lo = 0.85, hi = 3.1) => [fl(i) + lo, fl(i) + hi, ws], W = (s, w, n, o = {}) => ({ s, w, n, frame: "cream", ...o });
    const shop = (s, w, n = 3) => ({ s, w, n, kind: "fix", rows: 3, frame: "dark", r: 0.35 }), upper = Array.from({ length: 11 }, (_, i) => i + 2);
    // Harrison St: five bays, the fourth from the left narrower
    const n = plane("N", -hv), xs = [[-12.2, 4.2, 3], [-6.1, 4.2, 3], [0.1, 4.2, 3], [5.7, 2.6, 2], [11.6, 4.2, 3]], e = plane("E", hu, mid), ew = even(7, D - 1.0), w = plane("W", -hu, mid), s = plane("S", vt);
    wall(n, "patten", -hu, hu, 0, P, [[0.5, 3.9, xs.map(([c, q, k]) => (k === 2 ? { s: c, w: 2.2, n: 2, kind: "fix", rows: 3, frame: "dark", r: 0.5, sill: null } : shop(c, q)))], ...upper.map((i) => row(i, xs.map(([c, q, k]) => W(c, q, k))))]);
    // Financial Pl: seven bays of paired windows
    wall(e, "patten", -D / 2, D / 2, 0, P, [[0.6, 3.9, ew.map((c, i) => (i === 3 ? { s: c, w: 2.6, n: 2, kind: "fix", rows: 2, r: 0.5, sill: null } : shop(c, 3.5, 2)))], ...upper.map((i) => row(i, ew.map((c) => W(c, 3.3, 2))))]);
    // the alley side
    wall(w, "patten", -D / 2, D / 2, 0, P, [[1.2, 3.7, ew.map((c, i) => (i % 3 === 1 ? { s: c, w: 2.6, kind: "door", frame: "door", sill: null } : W(c, 2.6, 2)))], ...upper.map((i) => row(i, ew.map((c) => W(c, 2.7, 2))))]);
    for (const [pl, a, b] of [[n, -hu, hu], [e, -D / 2, D / 2]]) { for (const [y, h, d] of [[fl(2) - 0.35, 0.45, 0.16], [fl(4) + 0.05, 0.3, 0.12], [fl(5) + 0.05, 0.3, 0.12], [fl(11) + 0.05, 0.28, 0.12], [P - 0.75, 0.22, 0.1]]) pl.bx(y < 6 ? "stone" : "patten", a - (pl === n ? d : 0), b + d, y, y + h, 0, d); }
    for (const c of [-9.15, -3.0, 3.35, 8.1]) n.bx("patten", c - 0.5, c + 0.5, 0, fl(4) + 0.05, 0, 0.09);
    // south wall above the two-story part: bare common brick, loft windows, bricked-up openings, two stacks of balconies
    const fr = (f) => (f - 0.5) * 2 * hu, col = (i) => [{ ...W(fr(0.112), 1.9, 2), door: 1 }, W(fr(0.245), 0.95, 1), W(fr(0.337), 1.9, 2), W(fr(0.555), 0.95, 1), ...(i % 2 ? [{ s: fr(0.695), w: 1.0, kind: "infill", sill: null }] : []), W(fr(0.755), 0.95, 1), { ...W(fr(0.89), 1.9, 2), door: 1 }];
    wall(s, "common", -hu, hu, LOW, P, upper.slice(1).map((i) => row(i, col(i), 0.8, 3.0)).filter((r) => r[0] > LOW));
    for (const f of [0.112, 0.89]) for (let i = 4; i < 13; i++) { const c = fr(f), y = fl(i) + 0.02; s.q("glassB", c - 0.84, c + 0.84, y + 0.1, y + 0.77, 0.03); s.bx("steel", c - 1.85, c + 1.85, y - 0.16, y, 0.02, 1.5);
      for (const [a, b] of [[c - 1.85, c - 0.05], [c + 0.05, c + 1.85]]) s.bx("rail", a, b, y + 0.12, y + 0.98, 1.42, 1.47); s.bx("unit", c - 1.85, c + 1.85, y + 1.0, y + 1.06, 1.4, 1.48); for (const q of [c - 1.85, c + 1.79]) { s.bx("rail", q, q + 0.05, y + 0.12, y + 0.98, 0.05, 1.4); s.bx("unit", q - 0.025, q + 0.075, y, y + 1.08, 1.39, 1.495); } }
    // the penthouse that rises flush with the south wall, and the others
    roof("roofG", -hu, hu, -hv, vt, R, P, "tile", "common");
    const U0 = fr(0.215), U1 = fr(0.815), PH = 47.4; wall(s, "common", U0, U1, P + 0.145, PH, [[45.6, 46.7, [W(fr(0.325), 0.7, 1), W(fr(0.556), 0.7, 1), { s: fr(0.695), w: 0.9, kind: "infill", sill: null }]]]);
    box("common", U0, U1, R, PH, vt - 5.4, vt - 0.34, "bsewt"); for (const [u, k] of [[U0, [-1, 0, 0]], [U1, [1, 0, 0]]]) face("common", [[u, R, vt - 5.4], [u, R, vt - 0.01], [u, PH, vt - 0.01], [u, PH, vt - 5.4]], k); face("roofD", [[U0, PH, vt - 5.4], [U1, PH, vt - 5.4], [U1, PH, vt], [U0, PH, vt]], [0, 1, 0]);
    box("tile", U0 - 0.05, U1 + 0.05, PH + 0.03, PH + 0.15, vt - 0.3, vt + 0.06, "");
    const loft = (x0, x1, z0, z1, h, m = "roofG", wm = "unitB", glass = "s") => { const [a, c] = loc(x0, z0), [b, d] = loc(x1, z1); box(wm, a, b, R, R + h, c, d, "b", m); box(wm, a - 0.15, b + 0.15, R + h + 0.01, R + h + 0.13, c - 0.15, d + 0.15, "", m);
      for (const k of glass) { const pl = { s: () => plane("S", d, (a + b) / 2), n: () => plane("N", c, (a + b) / 2), w: () => plane("W", a, (c + d) / 2) }[k](), L = (k === "w" ? d - c : b - a) / 2 - 0.5, q = Math.max(1, Math.round(L)); pl.q("glassB", -L, L, R + 0.25, R + 2.35, 0.03); for (let i = 0; i <= q; i++) pl.bx("dark", -L + i * (2 * L - 0.07) / q, -L + i * (2 * L - 0.07) / q + 0.07, R + 0.25, R + 2.35, 0.03, 0.08, false); } };
    loft(14, 26.5, -83.9, -78.3, 3.2, "roofD", "blue", "n"); loft(14.7, 18.9, -78.1, -75.7, 2.9, "roofD", "blue", "s"); loft(7, 14.5, -78.1, -73, 4.3, "roofG", "unitB", "w"); loft(7, 13.3, -68.3, -63, 3.4, "roofD", "unitB", "w"); loft(26.9, 32.4, -60.9, -54.0, 1.0, "roofG", "unitB", "");
    units(loc, R, [["unitB", 21.9, 25.1, -78.1, -73.4, 2.2, { top: "roofD" }], ["white", 22.0, 25.3, -68.8, -63.5, 2.0, {}], ["unitB", 9.2, 11.3, -83.6, -79.8, 1.9, { top: "roofD" }], ["white", 29.3, 32.2, -84.4, -81.1, 2.4, { legs: 2.25 }], ["unit", 16.6, 18.8, -63.1, -60.0, 1.2, { fans: [2, 1], r: 0.42 }], ["unit", 3.6, 8, -86.8, -80.3, 0.5, { top: "roofW" }]]);
    for (const [x0, x1, z0, z1, sd] of [[8, 26, -88, -84.6, "n"], [26.9, 32.8, -88, -79.4, "ns"], [3.2, 6.8, -78, -70.2, "nsw"], [3.2, 6.8, -69.3, -62.2, "nsw"], [3.3, 8.6, -61.4, -53.3, "ne"]]) { const [a, c] = loc(x0, z0), [b, d] = loc(x1, z1); box("deck", a, b, R, R + 0.18, c, d); railing(a, b, c, d, R + 0.18, sd); for (let k = 0; k < 3; k++) { const u = a + 0.5 + rnd() * (b - a - 1.5), v = c + 0.5 + rnd() * (d - c - 1.5); box("dark", u, u + 0.6, R + 0.18, R + 0.6, v, v + 0.6); cyl("plant", u + 0.3, v + 0.3, 0.42, R + 0.58, R + 1.15, 6); } }
    for (let k = 0; k < 14; k++) { const [u, v] = loc(16 + rnd() * 15.5, -74 + rnd() * 12); if (u < 1 || u > 14) continue; cyl("unitB", u, v, 0.14, R, R + 0.7, 6, "fan"); }
    // the two-story south part, with two terraces and the cooling tower
    const sl = plane("S", hv), ms = (vt + hv) / 2, ds = (hv - vt) / 2, el = plane("E", hu, ms), wl = plane("W", -hu, ms), lw = even(6, 2 * hu - 1);
    wall(sl, "patten", -hu, hu, 0, LP, [[1.1, 3.5, lw.map((c, i) => (i === 4 ? { s: c, w: 3.2, kind: "door", frame: "door", sill: null } : W(c, 2.8, 3, { kind: "fix" })))], [5.5, 7.6, lw.map((c) => W(c, 2.8, 3, { kind: "fix" }))]]);
    wall(el, "patten", -ds, ds, 0, LP, [[0.05, 3.7, [{ s: -3.2, w: 3.6, kind: "door", frame: "door", sill: null }, { s: 2.9, w: 3.6, kind: "door", frame: "door", sill: null }]], [5.5, 7.6, [-3.2, 2.9].map((c) => W(c, 3.3, 3, { kind: "fix" }))]]); wall(wl, "common", -ds, ds, 0, LP, [[5.5, 7.6, [-3.2, 2.9].map((c) => W(c, 2.8, 2))]]);
    el.bx("stone", -ds, ds, fl(2) - 0.35, fl(2) + 0.1, 0, 0.16); roof("gravel", -hu, hu, vt, hv, LOW, LP, "tile", "common", "n");
    for (const [x0, x1, z0, z1, sd, m] of [[3.3, 14.7, -52.2, -48.4, "es", "turf"], [25.5, 32.9, -52.2, -48.6, "ws", "deck"]]) { const [a, c] = loc(x0, z0), [b, d] = loc(x1, z1); box(m, a, b, LOW, LOW + 0.16, Math.max(c, vt + 0.05), d); railing(a, b, Math.max(c, vt + 0.05), d, LOW + 0.16, sd); for (let k = 0; k < 4; k++) { const u = a + 0.5 + k * (b - a - 1.2) / 3.2; box("dark", u, u + 0.6, LOW + 0.16, LOW + 0.55, d - 0.9, d - 0.3); cyl("plant", u + 0.3, d - 0.6, 0.4, LOW + 0.55, LOW + 1.1, 6); } }
    { const [u, v] = loc(24.3, -43.9); for (const [a, b] of [[-1.5, -1.5], [1.4, -1.5], [1.4, 1.4], [-1.5, 1.4]]) box("steel", u + a, u + a + 0.12, LOW, LOW + 0.7, v + b, v + b + 0.12, "b"); cyl("unit", u, v, 2.55, LOW + 0.7, LOW + 3.5, 8); cyl("steel", u, v, 1.05, LOW + 3.5, LOW + 3.95, 14, "fan"); }
    strip(-hu, hu + 3.1, -hv - 3.7, -hv, "bs"); strip(hu, hu + 3.1, -hv, hv, "bwn"); wl.bx("steel", -2.0, -1.88, 0.3, LP, 0.02, 0.14); for (const c of [-15.5, -2.3, 9.5]) w.bx("steel", c, c + 0.13, 0.3, R - 0.5, 0.02, 0.15);
  });

  // ==== Regal Apartments, 651 S Wells St ====
  group("regal-apartments", REG, 30.5, (hu, hv, loc) => {
    const R = 30.5, P = 31.35, G0 = 4.6, F = 3.7, vn = -hv + 6.3, LOW = 11.5, fl = (i) => G0 + (i - 2) * F, mid = (vn + hv) / 2, D = hv - vn, bays = even(5, D), up = [2, 3, 4, 5, 6, 7, 8];
    const W = (s, w = 4.1) => ({ s, w, n: 3, frame: "green", r: 0.28 }), g3 = (s, w) => ({ s, w, n: 3, kind: "fix", rows: 2, frame: "green", sill: null, r: 0.3 }), w = plane("W", -hu, mid), e = plane("E", hu, mid), s = plane("S", hv), n = plane("N", vn);
    wall(w, "red", -D / 2, D / 2, 0, P, [[0.35, 3.3, bays.map((c, i) => (i === 2 ? { s: c, w: 4.1, n: 4, kind: "fix", rows: 2, frame: "green", sill: null, r: 0.55 } : g3(c, 4.1)))], ...up.map((i) => [fl(i) + 0.75, fl(i) + 3.05, bays.map((c) => W(c))])]);
    // stone belt over the ground floor, stepped up at each pier with a small block hanging below; flat piers above it
    w.bx("stone", -D / 2, D / 2, 4.05, 4.45, 0, 0.2); w.bx("red", -D / 2, D / 2, P - 0.95, P - 0.72, 0, 0.08);
    for (let i = 0; i <= 5; i++) { const c = -D / 2 + i * D / 5, a = Math.max(-D / 2, c - 0.62), b = Math.min(D / 2, c + 0.62); w.bx("stone", a, b, 4.45, 5.0, 0, 0.18); w.bx("stone", Math.max(a, c - 0.2), Math.min(b, c + 0.2), 3.45, 4.05, 0, 0.14); w.bx("red", Math.max(-D / 2, c - 0.45), Math.min(D / 2, c + 0.45), 5.0, P - 0.95, 0, 0.1); }
    // alley side: buff brick, three tall windows to a bay
    const ae = bays.flatMap((c) => [-1.45, 0, 1.45].map((k) => ({ s: c + k, w: 1.02, n: 1, frame: "greenL", sill: "stone" })));
    wall(e, "buff", -D / 2, D / 2, 0, P, [[0.1, 3.3, bays.map((c, i) => (i % 2 ? { s: c, w: 3, kind: "door", frame: "door", sill: null } : { s: c, w: 3.6, n: 3, kind: "fix", frame: "greenL" }))], ...up.map((i) => [fl(i) + 0.6, fl(i) + 3.15, ae])]);
    wall(s, "common", -hu, hu, 0, P); wall(n, "common", -hu, hu, LOW, P);
    for (const c of [-7.5, 0, 7.5]) n.bx("common", c - 0.35, c + 0.35, LOW, P - 0.9, 0, 0.09);
    roof("roofW", -hu, hu, vn, hv, R, P, "tile", "common");
    // north wing: one bay, three stories, a raised gable parapet on Wells St
    const mw = (-hv + vn) / 2, dw = 3.15, ww = plane("W", -hu, mw), we = plane("E", hu, mw), wn = plane("N", -hv), TP = 12.35;
    wall(ww, "red", -dw, dw, 0, TP, [[0.35, 3.75, [{ ...g3(0, 4.9), rows: 3 }]], [fl(2) + 0.75, fl(2) + 3.05, [W(0, 4.5)]], [fl(3) + 0.75, fl(3) + 3.05, [W(0, 4.5)]]]); ww.bx("green", -2.6, 2.6, 3.8, 4.2, 0, 0.14); ww.bx("stone", -dw, dw, TP, TP + 0.13, -0.34, 0.07);
    for (const [q, a, b] of [[1.5, TP + 0.13, TP + 0.62], [0.8, TP + 0.62, TP + 0.98]]) { ww.bx("red", -q, q, a, b, 0, 0.001, false); box("red", -hu + 0.002, -hu + 0.34, a, b, mw - q, mw + q, "wb", "stone"); }
    wall(we, "buff", -dw, dw, 0, TP, [1, 2, 3].map((i) => [i === 1 ? 1.1 : fl(i) + 0.6, i === 1 ? 3.3 : fl(i) + 3.05, [-1.5, 0, 1.5].map((c) => ({ s: c, w: 1.02, n: 1, frame: "greenL" }))])); wall(wn, "common", -hu, hu, 0, TP);
    { const a = -hu + 0.34, b = hu - 0.34, c = -hv + 0.34; face("roofW", [[a, LOW, c], [b, LOW, c], [b, LOW, vn], [a, LOW, vn]], [0, 1, 0]); face("common", [[a, LOW, c], [b, LOW, c], [b, TP, c], [a, TP, c]], [0, 0, 1]); face("common", [[a, LOW, c], [a, LOW, vn], [a, TP, vn], [a, TP, c]], [1, 0, 0]); face("common", [[b, LOW, c], [b, LOW, vn], [b, TP, vn], [b, TP, c]], [-1, 0, 0]); box("tile", -hu + 0.35, hu + 0.07, TP, TP + 0.13, -hv - 0.07, c + 0.05, "w"); box("tile", b - 0.05, hu + 0.07, TP, TP + 0.13, c + 0.05, vn, "ns"); }
    // entrance canopy, door lamps, banners (Steven Vance's photo, 2023)
    { const c = bays[2]; w.bx("black", c - 1.5, c + 1.5, 3.05, 3.75, 0, 2.3); w.bx("black", c - 1.5, c + 1.5, 2.85, 3.05, 2.2, 2.3); for (const k of [-1.45, 1.38]) w.bx("steel", c + k, c + k + 0.07, 0, 2.85, 2.2, 2.27); w.bx("green", c - 1.9, c - 1.7, 0.35, 3.2, -0.5, -0.02);
      if (signs) { const q = (a, b, y0, y1, d) => w.q("sign", a, b, y0, y1, d, [[0.04, 0.63], [0.96, 0.63], [0.96, 0.85], [0.04, 0.85]]); q(c - 0.95, c + 0.95, 3.12, 3.68, 2.32); } }
    if (signs) for (const c of bays.slice(1)) { const q = c - 2.65, y = 5.45; for (const o of [-1, 1]) { const a = [w.P(q + o * 0.03, y, 0.2), w.P(q + o * 0.03, y, 1.15), w.P(q + o * 0.03, y + 1.75, 1.15), w.P(q + o * 0.03, y + 1.75, 0.2)], uv = o < 0 ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[1, 0], [0, 0], [0, 1], [1, 1]]; face("sign", a, sub(w.P(o, 0, 0), w.P(0, 0, 0)), uv); }
      w.bx("black", q - 0.02, q + 0.02, y, y + 1.75, 1.15, 1.17); for (const k of [y - 0.06, y + 1.76]) w.bx("black", q - 0.025, q + 0.025, k, k + 0.05, 0, 1.2); }
    const C = { fans: [5, 2], r: 0.3 }; units(loc, R, [["white", -17.4, -13.6, 3, 8.4, 3.5, { top: "roofW" }], ["unit", -25.6, -17.6, -3.0, 0.6, 1.3, { legs: 0.5, vent: 1 }], ["unit", -13.2, -5.2, -3.0, 0.4, 1.3, { legs: 0.5, vent: 1 }], ["unit", -25.6, -17.4, 9.6, 12.4, 1.2, { legs: 0.5, vent: 1 }], ["unit", -13.2, -5.2, 9.6, 12.4, 1.2, { legs: 0.5, vent: 1 }], ["unitB", -12.8, -5.6, -8.4, -6.6, 0.9, C], ["unitB", -12.8, -5.6, -6.2, -4.4, 0.9, C], ["unitB", -12.4, -6.2, 3.6, 5.2, 0.9, C], ["unitB", -12.4, -6.2, 6.0, 7.6, 0.9, C], ["unitB", -26, -20, -7.6, -5.4, 0.8, C], ["unitB", -25, -19, 15, 17, 0.8, C], ["unitB", -12.6, -6.6, 14.4, 16.4, 0.8, C]]);
    pipes(loc, R, [[-15.5, -15.5, -8, 2.9, 0.25], [-15.5, -15.5, 8.5, 18, 0.25], [-28.5, -28.5, -8, 18, 0.25], [-3.4, -3.4, -8, 18, 0.25], [-28, -4, 8.9, 8.9, 0.25], [-28, -4, 1.6, 1.6, 0.25]]);
    strip(-hu - 3.8, -hu, -hv, hv, "be"); for (const c of [-12.4, 4.2]) e.bx("steel", c, c + 0.13, 0.3, R, 0.02, 0.15); e.bx("steel", -0.9, 0.9, 1.0, 1.9, 0.02, 0.45);
  });

  // ==== Swigart Building, 717-723 S Wells St ====
  const loading = (pl, s) => { pl.bx("steel", s - 2, s + 2, 3.9, 4.0, 0, 1.7); };
  group("swigart-building", SWI, 39.5, (hu, hv, loc) => {
    const R = 39.5, P = 40.35, G0 = 4.9, F = 3.84, fl = (i) => G0 + (i - 2) * F, L = 2 * hv, bw = even(5, L), bn = even(5, 2 * hu - 1.2), up = [2, 3, 4, 5, 6, 7, 8, 9, 10], w = plane("W", -hu), e = plane("E", hu), n = plane("N", -hv), s = plane("S", hv);
    const D = (c, q = 3.1, o = {}) => ({ s: c, w: q, n: 2, frame: "dark", r: 0.28, ...o });
    wall(w, "brown", -hv, hv, 0, P, [[0.45, 3.9, bw.map((c, i) => ({ s: c, w: 3.9, n: i === 2 ? 2 : 3, kind: "fix", rows: 3, frame: "dark", r: i === 2 ? 0.6 : 0.35, sill: i === 2 ? null : "stone" }))], ...up.map((i) => [fl(i) + 0.75, fl(i) + 3.1, bw.map((c) => D(c))])]);
    w.bx("stone", -hv, hv, 4.25, 4.75, 0, 0.18); w.bx("stone", -hv, hv, fl(10) - 0.25, fl(10) + 0.05, 0, 0.14);
    w.bx("stone", -hv, hv, P - 1.35, P - 1.1, 0, 0.16); w.bx("stone", -hv, hv, P - 0.6, P - 0.35, 0, 0.5); w.bx("coping", -hv, hv, P - 0.35, P - 0.01, 0, 0.72); for (let i = 0; i < 20; i++) { const c = -hv + 0.7 + i * (L - 1.4) / 19; w.bx("stone", c - 0.12, c + 0.12, P - 1.0, P - 0.6, 0, 0.38); }
    // north wall, clear of the tower's podium from the sixth floor up; bare brick at its west end
    const pane = (c, q = 3.9) => ({ s: c, w: q, n: 3, kind: "fix", rows: 3, frame: "dark", r: 0.25 });
    wall(n, "brown", -hu, hu, 0, P, [6, 7, 8, 9, 10].map((i) => [fl(i) + 0.85, fl(i) + 3.05, bn.map((c, k) => pane(c, k === 4 ? 3.3 : 3.9))])); for (const i of [7, 8, 9, 10]) n.bx("stone", -hu, hu, fl(i) + 0.45, fl(i) + 0.66, 0, 0.06);
    wall(e, "brown", -hv, hv, 0, P, [[0.05, 3.7, bw.map((c, i) => (i % 2 ? { s: c, w: 3.4, kind: "door", frame: "door", sill: null } : pane(c, 3.4)))], ...up.map((i) => [fl(i) + 0.8, fl(i) + 3.05, bw.map((c) => pane(c, 3.9))])]); loading(e, bw[1]); loading(e, bw[3]);
    wall(s, "brown", -hu, hu, 0, P); escape(e, hv - 3.3, 5.2, up.map((i) => fl(i) + 0.3));
    roof("roofW", -hu, hu, -hv, hv, R, P, "tile", "common");
    const K = (x0, x1, z0, z1, h, o) => ["unitB", x0, x1, z0, z1, h, { legs: 0.5, ...o }], X = (x0, x1, z0, z1, h, o) => ["unit", x0, x1, z0, z1, h, { legs: 0.4, ...o }];
    units(loc, R, [K(-28.1, -25.5, 71.1, 81, 1.5, { fans: [2, 8], r: 0.5 }), K(-23.5, -12.3, 76.6, 79, 1.7, { fans: [8, 2], r: 0.5 }), X(-23.2, -12.8, 71.3, 73.6, 1.3, { vent: 1 }), X(-9.6, -7.6, 72.4, 76, 1.6, { fans: [1, 3], r: 0.5 }), X(-7, -5.2, 72.4, 76, 1.6, { fans: [1, 3], r: 0.5 }), X(-4.7, -2.8, 72.4, 76, 1.6, { fans: [1, 3], r: 0.5 }), K(-10.5, -4, 76.9, 81.3, 0.9, { fans: [5, 3], r: 0.35 }),
      X(-28.4, -26.1, 81.9, 90.3, 3.7, { vent: 1 }), X(-25.1, -21.8, 82.9, 92.9, 4.7, { vent: 1 }), ["unit", -19.4, -18.2, 82.3, 88, 0.9], ["unit", -16.3, -14.2, 83.5, 88, 0.8], X(-12.6, -10.3, 83.1, 88.2, 3.6, { vent: 1 }), X(-9, -6.3, 83, 87.3, 3.7, { vent: 1 }), ["unit", -5, -1.9, 82.3, 88, 0.7],
      X(-21, -11.6, 89.5, 93.6, 4.9, { legs: 2.6 }), ["fan", -19.5, -16.9, 90, 93.1, 5.5, { legs: 4.95, fans: [2, 2], r: 0.55 }], ["fan", -15.2, -12.4, 90, 93.1, 5.5, { legs: 4.95, fans: [2, 2], r: 0.55 }], ["roofW", -23.6, -11.5, 94.1, 97.3, 4.0, { top: "roofW" }], ["white", -11.3, -3, 93.6, 97.3, 3.9, { top: "roofW" }], X(-29.3, -25, 94.6, 97, 1.1)]);
    { const [u, v] = loc(-7.6, 71.2); cyl("unit", u, v, 1.05, R, R + 2.6, 12); } pipes(loc, R, [[-24.3, -24.3, 71, 82, 0.9], [-11.6, -11.6, 71, 82, 0.9], [-29, -2, 81.6, 81.6, 0.9], [-29, -2, 75.4, 75.4, 0.9], [-3.2, -3.2, 76, 97, 0.9], [-2.2, -2.2, 76, 97, 0.9], [-19, -19, 82, 89, 0.9]]);
    strip(-hu - 4.1, -hu, -hv, hv, "be"); for (const c of [-5.6, 5.7]) e.bx("steel", c, c + 0.14, 0.3, R, 0.02, 0.16);
  });

  // ==== 725-729 S Wells St ====
  group("725-s-wells", SEV, 34.2, (hu, hv, loc) => {
    const R = 34.2, P = 34.95, G0 = 5.0, F = 3.65, fl = (i) => G0 + (i - 2) * F, bw = even(4, 2 * hv), up = [2, 3, 4, 5, 6, 7, 8, 9], w = plane("W", -hu), e = plane("E", hu), s = plane("S", hv);
    const tri = (c) => [-1.45, 0, 1.45].map((k) => ({ s: c + k, w: 1.05, n: 1, frame: "dark", r: 0.26 }));
    wall(w, "brown2", -hv, hv, 0, P, [[0.45, 3.9, bw.map((c, i) => ({ s: c, w: 3.9, n: i === 1 ? 2 : 3, kind: "fix", rows: 3, frame: "dark", r: i === 1 ? 0.6 : 0.35, sill: i === 1 ? null : "stone" }))], ...up.map((i) => [fl(i) + 0.75, fl(i) + 2.95, bw.flatMap(tri)])]);
    w.bx("stone", -hv, hv, 4.3, 4.7, 0, 0.16); w.bx("stone", -hv, hv, P - 1.1, P - 0.85, 0, 0.14); for (let i = 0; i <= 4; i++) { const c = -hv + i * hv / 2; w.bx("brown2", Math.max(-hv, c - 0.4), Math.min(hv, c + 0.4), 4.7, P - 1.1, 0, 0.1); }
    wall(e, "common", -hv, hv, 0, P, [[0.05, 3.7, bw.map((c, i) => (i === 2 ? { s: c, w: 3.4, kind: "door", frame: "door", sill: null } : { s: c, w: 3, n: 3, kind: "fix", frame: "dark" }))], ...up.map((i) => [fl(i) + 0.75, fl(i) + 2.95, bw.map((c) => ({ s: c, w: 2.9, n: 3, kind: "fix", rows: 3, frame: "dark" }))])]); loading(e, bw[2]);
    wall(s, "common", -hu, hu, 0, P, up.map((i) => [fl(i) + 0.85, fl(i) + 2.75, [-11.5, 4.5, 11.5].map((c) => (i < 5 && c > 10 ? { s: c, w: 1, kind: "infill", sill: null } : { s: c, w: 1, n: 1, frame: "dark" }))]));
    escape(e, -hv + 4.2, 4.6, up.map((i) => fl(i) + 0.3)); plane("N", -hv).q("common", -hu, -hu + 1.3, 0, P); roof("roofW", -hu, hu, -hv, hv, R, P, "tile", "common", "n");
    const A = (x0, x1, z0, z1, h, o) => ["unit", x0, x1, z0, z1, h, { legs: 0.6, ...o }];
    units(loc, R, [["roofW", -24.6, -18, 98.8, 104.3, 4.0, { top: "roofW" }], ["roofW", -9.5, -4.6, 98.8, 103.9, 4.0, { top: "roofW" }], A(-26.3, -16, 105.9, 108.4, 5.7, { legs: 3.3, fans: [7, 2], r: 0.5 }), A(-26.3, -16.2, 110.2, 113.2, 5.7, { legs: 3.3, vent: 1 }), A(-14.5, -10.2, 105.7, 116.6, 4.7, { legs: 2.2, vent: 1 }), ["unitB", -7.1, -4.8, 104.6, 115.8, 2.1, { legs: 0.7, fans: [2, 11], r: 0.44 }], ["unitB", -2.6, -0.3, 104.6, 115.8, 2.1, { legs: 0.7, fans: [2, 11], r: 0.44 }], ["unit", -4, -0.2, 99.2, 101.6, 0.8]]);
    for (const x of [-12.7, -10.9]) { const [u, v] = loc(x, 99.6); cyl("white", u, v, 0.8, R, R + 2.2, 10); } pipes(loc, R, [[-28, -10, 117.3, 117.3, 0.6], [-28, -10, 118, 118, 0.6], [-28, -28, 104.6, 117.3, 0.6], [-17, -10.4, 101, 101, 0.8], [-17, -10.4, 102.5, 102.5, 0.8], [-9.3, -9.3, 104.5, 115, 0.8], [-3.8, -3.8, 104.5, 115, 0.8]]);
    strip(-hu - 4.5, -hu, -hv, hv, "be"); e.bx("steel", 3, 3.14, 0.3, R, 0.02, 0.16);
  });
  return root;
}
