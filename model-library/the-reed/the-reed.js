// The Reed at Southbank, 234 W Polk St, Chicago: a 41-story residential tower on the South Branch's east bank (Perkins&Will for Lendlease,
// finished 2023), with its pool deck, colonnade, river plaza and the Polk St drop-off. Sources, details, notes: the-reed.md.
//
// y = 0 is the drop-off court at the foot of Polk St (178.65 m NAVD88), 2.15 m below the map's flat base of 180.8. The lobby floor and the walk at
// the main entrance are at +0.25; the lawn east of the building climbs to +1.65. The heights in the code are measured from the lobby floor.
// FROM THE CITY-APPROVED DRAWINGS (PD 1298 site plan approval, 25 May 2021, Perkins&Will): every height (deck +21.4, tower roof +127.1, metal screen
//   +132.3, top +136.0), the 33 tower floors, the plans, all four elevations: each dark panel, balcony, garage screen panel, canopy and column.
// MEASURED (2022 LiDAR, 2025 county aerial): the building's place and 1.15 degree turn, the floor heights up to level 26, the pool deck, terraces, roof, grounds.
// FROM THE RENDERING (title sheet of the same drawings): colors of the glass, metal and concrete; the glass corner fins and the balcony rails.
// ASSUMED: the frit's color, balcony depth on the long sides, glass shades, planting, furniture, the recess behind the colonnade, rooftop ducts.
// 50,000 triangles, 31 materials (the-reed.json has the exact count).
const O = [-87.63475145, 41.8723901], KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KX = kx(O[1]);
const CX = 1.55, CZ = 1.53, TH = 0.02, CO = Math.cos(TH), SI = Math.sin(TH);          // the podium's middle, metres from O, and the turn
const C0 = [+(O[0] + CX / KX).toFixed(7), +(O[1] - CZ / KY).toFixed(7)];
export const THE_REED_CENTRE = C0;
export const THE_REED_BBOX = [C0[0] - 41 / KX, C0[1] - 35 / KY, C0[0] + 45 / KX, C0[1] + 25 / KY].map((v) => +v.toFixed(6));
// Building's own frame: x east along Polk St, z south. Podium 61.9 x 40.2 m; the tower hangs 0.5 m past it over the river walk.
const PX0 = -30.95, PX1 = 30.95, PZ0 = -20.1, PZ1 = 20.1, TX0 = -31.5, TX1 = 30.4, TZ0 = -6.8, TZ1 = 14.7;
const PLOT = [[-39.9, -23.9], [-35.7, -4], [-33.4, 16], [-33.3, 20.4], [-38.9, 20.4], [-38.9, 32], [-20.5, 32], [-20.5, 32.8], [8.3, 32.8], [8.3, 24.3], [43, 24.3], [43, 19.2], [36.9, 19.2], [36.4, -19], [34.8, -23.9]];
const place = (origin) => { const dx = (C0[0] - origin[0]) * kx(origin[1]), dz = (origin[1] - C0[1]) * KY; return (r) => [...r, r[0]].flatMap(([x, z]) => [x * CO + z * SI + dx, z * CO - x * SI + dz]); };
/** The mapped building this model stands in for (OpenStreetMap way 1011916999), at its measured place, as a closed ring of local metres. */
export function theReedBuildingFootprints(origin = C0) { return [place(origin)([[TX0, PZ0], [PX1, PZ0], [PX1, PZ1], [TX0, PZ1]])]; }
/** The building and its grounds, for clearing the city layer's buildings and trees. */
export function theReedSite(origin = C0) { return [place(origin)(PLOT)]; }

// Dark metal panels, metres from each elevation's left edge as [start, end, ...], read by pixel from the 2021 elevations; one list per group of floors, bottom up.
const PANELS = {
  N: [[2.9, 3.6, 4.2, 5.6, 7.6, 8.3, 8.9, 9.6, 10.8, 11.6, 12.9, 13.7, 14.9, 15.6, 16.1, 16.9, 18.8, 19.6, 20.8, 22.3, 22.8, 23.6, 25.5, 26.3, 28.2, 29.6, 30.9, 31.6, 33.5, 34.9, 36.2, 36.9, 38.2, 38.9, 39.5, 40.9, 42.9, 44.3, 45.5, 46.9, 48.2, 48.9, 50.9, 51.6, 52.9, 54.9, 56.8, 57.6, 58.1, 59.2], [2.2, 3, 4.2, 5.7, 6.9, 7.6, 8.9, 9.7, 10.2, 11, 12.9, 13.7, 14.9, 15.7, 16.2, 17, 18.2, 18.9, 20.9, 22.3, 22.9, 23.6, 24.9, 26.3, 28.2, 29.6, 30.2, 31, 32.9, 33.6, 34.2, 34.9, 36.2, 36.9, 38.2, 38.9, 39.5, 40.9, 41.5, 42.2, 42.9, 43.6, 44.9, 46.3, 48.2, 49, 50.9, 51.6, 52.9, 55, 56.2, 56.9, 58.2, 59.2], [2.2, 3.7, 4.9, 6.3, 8.2, 9.7, 10.2, 11.6, 12.9, 14.3, 14.9, 15.7, 21.6, 22.3, 23.6, 24.4, 24.9, 25.6, 26.9, 27.7, 28.2, 29.6, 31.6, 32.3, 33.6, 34.9, 36.8, 37.6, 38.9, 40.9, 42.9, 43.6, 44.9, 46.3, 47.5, 49, 50.2, 51.6, 52.9, 54.3, 55.5, 56.9, 58.1, 59.2], [2.9, 3.6, 4.9, 6.3, 8.2, 9.7, 10.9, 11.6, 12.9, 14.3, 16.2, 17, 21.6, 22.3, 23.6, 24.4, 25.6, 27, 28.2, 29, 29.6, 30.3, 31.6, 32.3, 33.6, 34.9, 36.8, 37.6, 38.9, 40.9, 42.9, 43.6, 44.9, 46.3, 47.5, 48.9, 50.2, 50.9, 52.2, 54.3, 55.5, 56.9, 58.1, 59.1], [2.2, 3.6, 4.9, 5.6, 6.2, 7, 8.2, 9, 9.6, 11, 12.9, 14.3, 15.6, 16.3, 21.6, 22.3, 23.6, 25.7, 27.6, 29, 30.9, 32.3, 34.2, 35.6, 36.8, 38.2, 39.5, 40.9, 42.9, 44.3, 45.5, 47, 48.2, 49, 50.2, 51.6, 52.8, 54.2, 56.2, 56.9, 58.1, 59.1]],
  S: [[2.7, 3.7, 5, 6.3, 7.6, 9.7, 10.9, 11.6, 12.9, 13.7, 14.9, 16.3, 18.3, 19, 20.9, 22.3, 23.6, 25.6, 26.9, 27.7, 28.9, 29.7, 30.9, 32.3, 34.3, 35.7, 37, 37.7, 39.6, 40.4, 41.6, 43, 44.3, 45, 47, 47.7, 48.2, 49, 50.3, 51, 51.6, 52.4, 53.6, 55, 56.3, 57, 58.3, 59.7], [2.7, 3.7, 5, 5.7, 7, 7.7, 8.9, 9.7, 11, 11.7, 12.9, 13.7, 14.9, 16.4, 18.4, 19.7, 21.7, 22.4, 23.6, 25.7, 27, 27.7, 29, 30.4, 31.7, 32.4, 33.6, 34.4, 35, 36.4, 37.7, 38.5, 39.7, 40.5, 41.7, 43.1, 45, 45.7, 47, 47.7, 48.3, 49, 50.3, 51.1, 51.6, 52.4, 53.7, 55.1, 56.3, 57.8, 59, 59.7], [2.7, 3.7, 5.7, 7.1, 8.3, 9.7, 11, 12.4, 13.7, 14.4, 15.7, 17.1, 18.4, 19.1, 20.4, 21.8, 23.7, 25.1, 27, 27.7, 29, 29.8, 31, 33.1, 34.3, 35.8, 39.6, 41.1, 42.4, 43.1, 44.3, 45.1, 46.3, 47.1, 48.3, 49.1, 51, 52.4, 54.3, 55.1, 56.3, 57.8, 58.4, 59.8], [2.7, 3.7, 5.6, 7, 8.3, 9.7, 11, 12.4, 13.7, 14.4, 15.7, 17.1, 18.4, 19.1, 21, 22.4, 23.7, 24.5, 25, 25.8, 27, 27.7, 29, 29.8, 31, 32.4, 33, 33.8, 34.3, 35.8, 39.6, 40.5, 41.7, 43.1, 44.3, 45.1, 46.4, 47.1, 48.3, 49.1, 51, 51.7, 53.7, 55.1, 56.3, 57.8, 59, 60.4], [2.7, 3.8, 5, 5.7, 6.3, 7.7, 8.9, 9.7, 11, 12.4, 13.7, 14.4, 15.7, 17.1, 18.4, 19.1, 21, 22.4, 23.7, 25.2, 27, 27.8, 29, 29.8, 31, 33.1, 34.3, 35.8, 39.7, 41.1, 42.4, 43.1, 44.3, 45.1, 46.4, 47.1, 48.3, 49.1, 51, 52.4, 54.3, 55.1, 56.3, 57.8, 58.4, 59.8]],
  E: [[3.3, 4.8, 6.7, 8.1, 9.4, 10.1, 11.4, 12.2, 13.4, 14.8, 16.1, 16.8, 18.1, 18.8], [2.7, 4.2, 6, 7.5, 8.7, 10.1, 11.4, 12.2, 13.4, 14.8, 16.8, 17.5, 18.8, 19.5], [2, 2.8, 6.6, 7.5, 9.3, 10.8, 12.7, 14.2, 18.1, 19.5], [2, 2.8, 6.6, 8.1, 10, 11.5, 13.4, 14.2, 18.1, 18.8], [2, 2.8, 6.6, 7.4, 9.3, 10.8, 12.6, 14.2, 18, 18.8]],
};
// Fritted glass panels of the garage screen, the same way: top, middle and bottom row (E is measured from the end of the plain panels)
const FRIT = {
  N: [[0.3, 1.3, 1.6, 2.1, 2.3, 2.9, 3.1, 4.4, 4.7, 5.2, 5.3, 6.7, 7, 7.5, 7.7, 8.9, 9.9, 11.1, 12.1, 12.7, 13.8, 14.3, 14.5, 15.7, 16.8, 18.1, 18.9, 19.5, 19.8, 21, 22, 22.5, 22.8, 24.1, 24.9, 26.4, 27.4, 27.8, 28.1, 29.3, 30.4, 30.8, 31.9, 33.1, 34.1, 35.4, 35.6, 36.9, 37.9, 38.3, 39.4, 39.9, 40.1, 41.4, 42.5, 42.9, 43.9, 44.5, 44.8, 46, 47, 47.5, 48.5, 49, 49.4, 50.5, 51.6, 52.1, 52.3, 53.6], [0.3, 1.3, 1.6, 2.8, 3.1, 3.6, 3.9, 5.1, 5.4, 6.6, 7, 7.4, 7.7, 8.9, 9.9, 11.2, 12.2, 13.4, 13.7, 15, 15.9, 17.2, 18.2, 18.7, 19.8, 20.9, 22, 23.3, 24.3, 24.8, 25.1, 26.4, 27.3, 27.8, 28.8, 29.3, 30.4, 30.9, 31.2, 32.4, 33.4, 34.6, 35.6, 36.1, 36.4, 37.7, 38.7, 39.8, 40.1, 41.5, 42.5, 42.9, 43.9, 45.2, 46.1, 47.5, 48.4, 49.8, 50.8, 52.1, 52.3, 53.6], [0.3, 1.3, 1.6, 2.1, 2.3, 3.6, 3.9, 4.4, 4.6, 5.1, 5.4, 6.6, 6.9, 7.4, 7.6, 8.9, 9.9, 11.2, 11.4, 12.7, 13.7, 14.2, 14.5, 15.7, 16.7, 17.2, 18.1, 19.4, 20.5, 21.7, 22, 23.2, 24.3, 24.8, 25.1, 26.3, 27.3, 27.8, 28.8, 29.3, 29.6, 30.9, 31.9, 33.1, 34.1, 34.6, 35.6, 36.8, 37.9, 38.4, 39.4, 39.9, 40.1, 41.4, 42.4, 43.7, 44, 45.1, 46.2, 47.5, 48.5, 49, 50.1, 51.2, 51.6, 52.8]],
  E: [[0.1, 1.4, 2.4, 3, 3.1, 4.5, 5.5, 6.8, 7.8, 8.2, 8.5, 9.8, 10.8, 11.3, 12.3, 13.6, 14.6, 15.9, 16.2, 17.4, 18.4, 18.9, 19.9, 20.5, 20.7, 22, 22.9, 24.3, 24.5, 25.8, 26.8, 27.3, 28.3, 29.6, 29.9, 30.3, 30.6, 31.1, 31.4, 31.9, 32.1, 32.7, 32.9, 33.8], [0.1, 0.6, 0.9, 2.1, 3.1, 4.4, 5.5, 6.7, 7.7, 8.2, 9.2, 9.8, 10.1, 11.3, 12.3, 13.6, 13.9, 15.1, 16.1, 17.4, 18.4, 18.9, 19.2, 20.4, 21.4, 22.7, 23.7, 24.2, 25.3, 25.8, 26.1, 27.3, 28.3, 29.6, 29.9, 30.3, 30.6, 31.1, 31.4, 31.9, 32.1, 32.6, 33, 33.8], [0.8, 1.4, 1.6, 2.9, 4, 5.2, 5.5, 6.7, 7.8, 8.2, 9.2, 10.5, 11.6, 12.1, 12.3, 13.6, 14.6, 15.9, 16.1, 17.4, 18.4, 18.9, 19.9, 20.4, 20.7, 22, 23, 24.2, 25.3, 26.6, 26.8, 28.1, 29.1, 30.3, 30.7, 31.1, 31.4, 31.9, 32.2, 32.6, 32.9, 33.7]],
};

const LIFT = 0.25;                                                                     // heights below are from the lobby floor; this puts y = 0 at the drop-off court
const SOFFIT = 9.5, DECK = 21.0, EDGE = 21.44, T0 = 26.26, ROOF = 127.1, PAR = 127.1, SCR = 132.3, TOP = 136.0;
// the 34 levels of the tower, from the elevations: floor 9's slab, ... floor 41's, the roof band. Floor 22 is 3.8 m high, the others 2.93, floor 41 is 5.
const LV = [2681, 2602, 2524, 2444, 2366, 2287, 2209, 2131, 2058, 1980, 1902, 1823, 1744, 1665, 1563, 1484, 1406, 1327, 1248, 1170, 1091, 1012, 933, 855, 776, 697, 618, 540, 461, 382, 303, 224, 146, 36].map((p) => ROOF - p * (ROOF - T0) / 2700);
const GROUP = [0, 8, 14, 21, 28, 33];                                                // where the panel pattern shifts

export function buildTheReed({ THREE, origin = C0 }) {
  const root = new THREE.Group(); root.name = "the-reed";
  root.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  const g = new THREE.Group(); g.rotation.y = TH; g.position.y = LIFT; root.add(g);
  let seed = 234; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  // ---- materials ----
  const tex = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const speck = (base, n, marks) => tex(512, 512, (c, w) => {
    c.fillStyle = base; c.fillRect(0, 0, w, w);
    for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(0,0,0,.09)" : "rgba(255,255,255,.1)"; c.fillRect(rnd() * w, rnd() * w, 3, 3); }
    if (marks) marks(c, w);
  });
  const lines = (n, color, both, lw = 2) => (c, w) => { c.strokeStyle = color; c.lineWidth = lw; for (let i = 0; i < n; i++) { const p = (i + 0.5) * w / n; c.beginPath(); c.moveTo(0, p); c.lineTo(w, p); if (both) { c.moveTo(p, 0); c.lineTo(p, w); } c.stroke(); } };
  const M = {}, std = (name, color, o = {}) => (M[name] = { mat: new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...o }), s: o.map ? o.userData.s : 1 });
  const tx = (name, map, s, o = {}) => std(name, 0xffffff, { map, userData: { s }, ...o });
  const GL = { roughness: 0.5, metalness: 0.15 };
  std("glass", 0x4f7188, GL); std("glass2", 0x46667c, GL); std("glass3", 0x5c8097, GL); std("blind", 0x7990a0, GL); std("lobby", 0x4a6067, GL); std("spandrel", 0x6f7c81, GL);
  std("rail", 0x93abb5, { ...GL, transparent: true, opacity: 0.5, side: THREE.DoubleSide });
  std("panel", 0x26292e, { roughness: 0.6, metalness: 0.15 }); std("band", 0x1d2024, { roughness: 0.6, metalness: 0.15 }); std("mull", 0x15181b, { roughness: 0.6 });
  std("pale", 0xb4bbbe, { roughness: 0.6 }); std("frit", 0xa4b1b3, GL); std("void", 0x1b1c1e); std("tube", 0x6d6259, { roughness: 0.6, metalness: 0.15 });
  tx("conc", speck("#68635f", 2500), 6); tx("dconc", speck("#4b4846", 2500), 6); tx("wallp", speck("#7d7c79", 2000, lines(4, "#55534f", false, 5)), 5.6);
  tx("pave", speck("#b9b4aa", 2500, lines(4, "#938d82", true)), 6); tx("paver", speck("#8f9293", 1500, lines(8, "#747879", true)), 4.8); tx("asph", speck("#70757a", 6000), 14);
  tx("deck", speck("#96867a", 2000, lines(16, "#6f6057", false, 3)), 4.8); tx("roof", speck("#dedfdc", 2500), 10); tx("sedum", speck("#87894c", 9000), 7); tx("grass", speck("#5f7f3c", 9000), 7); tx("gravel", speck("#a19a83", 9000), 6);
  std("water", 0x4b6f82, GL); std("leaf", 0x587a36, { flatShading: true }); std("white", 0xe4e5e2); std("steel", 0x7c8286, { roughness: 0.6, metalness: 0.15 }); std("navy", 0x2d3a55); std("yellow", 0xd9b92e);

  // ---- geometry, one batch per material ----
  const B = {}, bat = (m) => B[m] || (B[m] = { p: [], n: [], u: [], i: [] });
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const face = (m, pts, out) => {                                                    // a flat polygon (3 or 4 points), turned to face `out`
    let n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])); const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    if (dot(n, out) < 0) { pts = [...pts].reverse(); n = n.map((v) => -v); }
    const b = bat(m), k = b.p.length / 3, s = M[m].s, flat = Math.abs(n[1]) > 0.7, t = flat ? null : [n[2], -n[0]];
    for (const q of pts) { b.p.push(...q); b.n.push(...n); b.u.push((flat ? q[0] : q[0] * t[0] + q[2] * t[1]) / s, (flat ? q[2] : q[1]) / s); }
    b.i.push(k, k + 1, k + 2); if (pts.length > 3) b.i.push(k, k + 2, k + 3);
  };
  const hexa = (m, c, skip = "") => {                                                // c: bottom 4 then top 4, in order round; skip any of b(ottom) t(op) 0-3 (sides)
    const ctr = [0, 1, 2].map((a) => c.reduce((s, q) => s + q[a], 0) / 8);
    for (const [f, tag] of [[[0, 1, 2, 3], "b"], [[4, 5, 6, 7], "t"], [[0, 1, 5, 4], "0"], [[1, 2, 6, 5], "1"], [[2, 3, 7, 6], "2"], [[3, 0, 4, 7], "3"]]) {
      if (skip.includes(tag)) continue; const q = f.map((i) => c[i]), fc = [0, 1, 2].map((a) => (q[0][a] + q[1][a] + q[2][a] + q[3][a]) / 4); face(m, q, sub(fc, ctr));
    }
  };
  const box = (m, x0, x1, y0, y1, z0, z1, skip = "b") => hexa(m, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], skip);
  const top = (m, x0, x1, z0, z1, y) => face(m, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], [0, 1, 0]);
  const under = (m, x0, x1, z0, z1, y) => face(m, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], [0, -1, 0]);
  const cyl = (m, x, z, r, y0, y1, n = 12, cap = false) => { const c = (i, y) => [x + r * Math.cos(i / n * 2 * Math.PI), y, z + r * Math.sin(i / n * 2 * Math.PI)]; for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * 2 * Math.PI; face(m, [c(i, y0), c(i + 1, y0), c(i + 1, y1), c(i, y1)], [Math.cos(a), 0, Math.sin(a)]); if (cap) face(m, [[x, y1, z], c(i, y1), c(i + 1, y1)], [0, 1, 0]); } };
  // A wall's own frame. u runs from the left as you look at it (as on the drawings), o outward.
  const wall = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0), d = [(x1 - x0) / len, (z1 - z0) / len], n = [-d[1], d[0]], at = (u, y, o) => [x0 + d[0] * u + n[0] * o, y, z0 + d[1] * u + n[1] * o];
    return { len, at,
      b: (m, u0, u1, y0, y1, o0, o1, skip = "0") => hexa(m, [at(u0, y0, o0), at(u1, y0, o0), at(u1, y0, o1), at(u0, y0, o1), at(u0, y1, o0), at(u1, y1, o0), at(u1, y1, o1), at(u0, y1, o1)], skip),
      pane: (m, u0, u1, y0, y1, o) => face(m, [at(u0, y0, o), at(u1, y0, o), at(u1, y1, o), at(u0, y1, o)], [n[0], 0, n[1]]) };
  };
  const pairs = (a) => a.reduce((r, v, i) => (i % 2 ? r[r.length - 1].push(v) : r.push([v]), r), []);
  const shade = () => { const r = rnd(); return r < 0.5 ? "glass" : r < 0.74 ? "glass2" : r < 0.93 ? "glass3" : "blind"; };
  const railing = (w, u0, u1, y) => {                                                // metal balcony rail: two rails and pickets
    w.b("steel", u0, u1, y + 1.02, y + 1.08, -0.05, 0, "0b13"); w.b("steel", u0, u1, y + 0.1, y + 0.14, -0.04, 0, "0b13");
    const n = Math.round((u1 - u0) / 0.22); for (let i = 0; i <= n; i++) { const u = u0 + 0.015 + (u1 - u0 - 0.03) * i / n; w.pane("steel", u - 0.014, u + 0.014, y + 0.14, y + 1.02, -0.02); }
  };
  const glassRail = (w, u0, u1, y, h = 1.15) => { const n = Math.max(1, Math.round((u1 - u0) / 1.9)); w.pane("rail", u0, u1, y, y + h - 0.05, -0.1); w.b("steel", u0, u1, y + h - 0.05, y + h, -0.14, -0.06, "b"); for (let i = 0; i <= n; i++) { const u = u0 + 0.03 + (u1 - u0 - 0.06) * i / n; w.b("steel", u - 0.025, u + 0.025, y, y + h - 0.05, -0.16, -0.11, "bt"); } };

  // ---- the tower ----
  const NB = 2.7, ND = 1.85;                                                         // the west corner balconies: 2.7 m along the long side, 1.85 on the river side
  const TN = wall(TX1, TZ0, TX0, TZ0), TS = wall(TX0, TZ1, TX1, TZ1), TE = wall(TX1, TZ1, TX1, TZ0), TW = wall(TX0, TZ0, TX0, TZ1);
  const facade = (w, sets, u0, u1, balc) => {                                        // balc: recessed balconies [start, end], on floors 23-41
    for (let k = 0; k < 5; k++) {
      const a = GROUP[k], b = GROUP[k + 1], y0 = LV[a], y1 = LV[b], holes = k > 1 ? balc : [];
      const ps = pairs(sets[k]).filter(([p, q]) => !holes.some(([h0, h1]) => p < h1 - 0.1 && q > h0 + 0.1)).map(([p, q]) => [Math.max(p, u0), Math.min(q, u1)]);
      for (const [p, q] of ps) w.b("panel", p, q, y0, y1, -0.13, 0.02, "0bt");
      // the glass between them, pane by pane and floor by floor
      const ed = [[u0, u0], ...ps, ...holes, [u1, u1]].sort((p, q) => p[0] - q[0]);
      for (let i = 1; i < ed.length; i++) {
        const s = ed[i - 1][1], e = ed[i][0]; if (e - s < 0.06) continue; const n = Math.max(1, Math.round((e - s) / 1.35));
        for (let j = 0; j < n; j++) { const p = s + (e - s) * j / n, q = s + (e - s) * (j + 1) / n; if (j) w.b("mull", p - 0.035, p + 0.035, y0, y1, -0.13, -0.05, "0bt"); for (let f = a; f < b; f++) w.pane(shade(), p, q, LV[f], LV[f + 1], -0.13); }
      }
      for (const [h0, h1] of holes) { const D = -1.5; for (const u of [h0, h1]) face("panel", [w.at(u, y0, D), w.at(u, y0, 0), w.at(u, y1, 0), w.at(u, y1, D)], sub(w.at((h0 + h1) / 2, 0, 0), w.at(u, 0, 0)));
        for (let f = a; f < b; f++) { w.pane("glass2", h0, h1, LV[f], LV[f + 1], D); w.b("mull", (h0 + h1) / 2 - 0.04, (h0 + h1) / 2 + 0.04, LV[f], LV[f + 1], D, D + 0.06, "0bt"); w.b("pale", h0, h1, LV[f] - 0.16, LV[f] + 0.06, D, -0.02, "013"); railing(w, h0, h1, LV[f] + 0.06); } }
    }
    for (let f = 0; f < 33; f++) { w.b("band", u0, u1, f ? LV[f] - 0.15 : T0, LV[f] + 0.15, -0.13, 0.08); }
    w.b("band", u0, u1, LV[33] - 0.05, PAR, -0.13, 0.05);
  };
  const L = TX1 - TX0;
  facade(TN, PANELS.N, 0, L - NB, [[17.7, 20.3]]); facade(TS, PANELS.S, NB, L, [[37.15, 39.6]]); facade(TE, PANELS.E, 0, TZ1 - TZ0, [[4.1, 6.6], [14.25, 16.7]]);
  // river side: all glass, 1.27 m panes, pale slab edges
  { const u0 = ND, u1 = TZ1 - TZ0 - ND, ms = [1.85, 3.2, 4.45, 5.73, 7, 8.28, 9.5, 10.78, 12.05, 13.3, 14.55, 15.83, 17.07, 18.35, u1];
    for (let i = 0; i < ms.length - 1; i++) { for (let f = 0; f < 33; f++) TW.pane(shade(), ms[i], ms[i + 1], LV[f], LV[f + 1], -0.06); if (i) TW.b("steel", ms[i] - 0.025, ms[i] + 0.025, LV[0], LV[33], -0.06, 0.02, "0bt"); }
    for (let f = 1; f < 33; f++) TW.b("pale", u0, u1, LV[f] - 0.13, LV[f] + 0.13, -0.06, 0.05);
    TW.b("spandrel", u0, u1, LV[32] + 3.1, PAR - 0.15, -0.06, 0.03); TW.b("pale", u0, u1, PAR - 0.15, PAR, -0.3, 0.06); TW.b("band", u0, u1, T0, LV[0] + 0.13, -0.06, 0.06); }
  // the two corner balconies: glass on both inner sides, a pale slab and rails on both open sides
  for (const s of [-1, 1]) {
    const zo = s < 0 ? TZ0 : TZ1, zi = zo - s * ND, xi = TX0 + NB, a = Math.min(zo, zi), b = Math.max(zo, zi), long = s < 0 ? wall(xi, zo, TX0, zo) : wall(TX0, zo, xi, zo), side = s < 0 ? wall(TX0, zo, TX0, zi) : wall(TX0, zi, TX0, zo);
    face("panel", [[xi, T0, a], [xi, T0, b], [xi, PAR, b], [xi, PAR, a]], [-1, 0, 0]);
    for (let f = 0; f < 33; f++) {
      const y = LV[f]; face(f % 5 ? "glass2" : "glass", [[TX0, y, zi], [xi, y, zi], [xi, LV[f + 1], zi], [TX0, LV[f + 1], zi]], [0, 0, s]);
      box("mull", xi - 1.05, xi - 0.97, y, LV[f + 1], s < 0 ? zi - 0.05 : zi, s < 0 ? zi : zi + 0.05, "bt");
      box(f ? "pale" : "band", TX0 - 0.04, xi, f ? y - 0.13 : T0 + 0.02, y + 0.11, s < 0 ? a - 0.04 : a + 0.02, s < 0 ? b - 0.02 : b + 0.04, (s < 0 ? "12" : "01") + (f ? "" : "b")); railing(long, 0, NB, y + 0.11); railing(side, 0.02, ND, y + 0.11);
    }
  }
  under("conc", TX0, TX1, TZ0, TZ1, T0);
  // ---- tower roof: white membrane and planted tray, metal screen round the plant rooms, lift overrun ----
  const xn = TX0 + NB, zn = TZ0 + ND, zs = TZ1 - ND, RY = ROOF - 0.9;
  top("roof", xn, TX1, TZ0, TZ1, RY); top("roof", TX0, xn, zn, zs, RY);
  for (const [x0, x1, z0, z1] of [[xn + 0.02, TX1 - 0.15, TZ0 + 0.15, TZ0 + 0.5], [xn + 0.02, TX1 - 0.15, TZ1 - 0.5, TZ1 - 0.15], [TX1 - 0.5, TX1 - 0.15, TZ0 + 0.5, TZ1 - 0.5], [TX0 + 0.31, TX0 + 0.5, zn + 0.03, zs - 0.03], [TX0 + 0.5, xn + 0.5, zn + 0.03, zn + 0.45], [TX0 + 0.5, xn + 0.5, zs - 0.45, zs - 0.03]]) box("white", x0, x1, RY, PAR + 0.05, z0, z1);
  top("sedum", -29.4, -19.5, -2.6, 11.4, RY + 0.12); top("sedum", -26.4, -19.5, -4.4, -2.6, RY + 0.12); top("sedum", -26.4, -19.5, 11.4, 12.6, RY + 0.12); box("white", -21.7, -19.6, RY, RY + 0.35, 1, 4);
  const SX0 = -18.8, SX1 = 27.1, SZ0 = -4.1, SZ1 = 11.9, HX = 20.4, PR = SCR - 0.7;
  for (const w of [wall(SX1, SZ0, SX0, SZ0), wall(SX0, SZ1, SX1, SZ1), wall(SX1, SZ1, SX1, SZ0), wall(SX0, SZ0, SX0, SZ1)]) { w.pane("panel", 0, w.len, RY, SCR, 0); const n = Math.round(w.len / 0.62); for (let i = 0; i < n; i++) { const u = (i + 0.25) * w.len / n; w.b("tube", u, u + 0.2, RY, SCR, 0, 0.12, "0bt"); } w.b("band", -0.1, w.len + 0.1, SCR - 0.02, SCR + 0.1, -0.35, 0.14); w.pane("panel", 0, w.len, PR - 4, SCR, -0.35); }
  { const inner = [wall(SX0, SZ0 + 0.35, SX1, SZ0 + 0.35), wall(SX1, SZ1 - 0.35, SX0, SZ1 - 0.35), wall(SX0 + 0.35, SZ1, SX0 + 0.35, SZ0), wall(SX1 - 0.35, SZ0, SX1 - 0.35, SZ1)]; for (const w of inner) w.pane("steel", 0, w.len, RY, SCR, 0); }
  top("roof", SX0, HX, SZ0, SZ1, PR); top("sedum", SX0 + 1.6, HX - 1.5, SZ0 + 1.4, SZ1 - 1.2, PR + 0.1); top("gravel", 1.4, HX - 1.5, SZ0 + 1.4, 1.6, PR + 0.13);
  face("white", [[HX, RY, SZ0], [HX, RY, SZ1], [HX, PR + 0.5, SZ1], [HX, PR + 0.5, SZ0]], [1, 0, 0]); box("white", HX - 0.5, HX, PR, PR + 0.5, SZ0 + 0.35, SZ1 - 0.35);
  box("dconc", -6.3, 1.35, PR, TOP, -1.2, 6.6); top("roof", -6, 1.05, -0.9, 6.3, TOP + 0.02); box("white", 11, 17, PR, PR + 2.4, 1.9, 6.1); box("white", 17, 21.5, PR + 1.2, PR + 1.8, 2, 2.6, "");
  for (const [x, z, r, h] of [[-13.1, -2, 0.85, 1.6], [-8.2, 2.1, 0.8, 1.5]]) { box("white", x - 1.4, x + 1.4, PR + 0.1, PR + 0.5, z - 1.1, z + 1.3); cyl("steel", x, z, r, PR + 0.5, PR + h, 12, true); }
  box("white", 1.6, 5.1, PR, PR + 1.3, 3.9, 6.6); box("white", -9.2, -6.3, PR, PR + 1, 3.9, 7.3); box("roof", -4.9, -3.8, PR, PR + 0.2, 6.6, SZ1 - 0.4);
  for (let i = 0; i < 3; i++) { box("white", 3.2 + i * 1.3, 4.1 + i * 1.3, PR, PR + 1.1, -3, -1.5); box("white", 3.6 + i * 1.2, 4.5 + i * 1.2, PR, PR + 1, 1.2, 2.6); } for (let i = 0; i < 5; i++) box("white", 12.6 + i * 1, 13.2 + i, PR, PR + 0.5, 6.8, 7.3);
  // cooling tower and pipes in the open east bay
  box("dconc", 21.2, 26.4, RY, RY + 0.4, -3, 8.6); box("white", 22.2, 25.4, RY + 0.4, RY + 4.2, -0.6, 7.2); for (const z of [1.3, 5]) { cyl("steel", 23.8, z, 1.35, RY + 4.2, RY + 4.8, 16); cyl("void", 23.8, z, 1.3, RY + 4.2, RY + 4.45, 16, true); for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3, c = Math.cos(a), s = Math.sin(a), p = 0.16; hexa("white", [[-c, -s, -1], [c, s, -1], [c, s, 1], [-c, -s, 1]].flatMap(([dx, dz, q]) => [[23.8 + dx * 1.2 - s * p * q, RY + 4.6, z + dz * 1.2 + c * p * q]]).concat([[-c, -s, -1], [c, s, -1], [c, s, 1], [-c, -s, 1]].map(([dx, dz, q]) => [23.8 + dx * 1.2 - s * p * q, RY + 4.68, z + dz * 1.2 + c * p * q])), "b"); } }
  for (const z of [-3.2, -2.4]) box("steel", 20.5, 26.6, RY + 2.6, RY + 2.9, z, z + 0.3, ""); for (const x of [21, 23.6, 26.2]) box("steel", x, x + 0.25, RY, RY + 2.6, -3.1, -2.85);

  // ---- level 8: amenity rooms set back under the tower, columns at the river end ----
  const AX = -23.8;
  for (const [w, n] of [[wall(TX1 - 0.3, TZ0 + 0.3, AX, TZ0 + 0.3), 36], [wall(AX, TZ1 - 0.3, TX1 - 0.3, TZ1 - 0.3), 36], [wall(TX1 - 0.3, TZ1 - 0.3, TX1 - 0.3, TZ0 + 0.3), 14], [wall(AX, TZ0 + 0.3, AX, TZ1 - 0.3), 14]]) { w.pane("lobby", 0, w.len, DECK, T0, 0); w.b("band", 0, w.len, T0 - 0.35, T0, 0, 0.05, "0t"); for (let i = 0; i <= n; i++) { const u = 0.04 + (w.len - 0.08) * i / n; w.b("mull", u - 0.035, u + 0.035, DECK, T0 - 0.35, 0, 0.07, "0bt"); } }
  for (const z of [TZ0 + 1.2, 4, TZ1 - 1.2]) cyl("conc", -29.5, z, 0.5, DECK, T0);

  // ---- podium: garage behind tube screens (south, west) and fritted glass (north, east) ----
  const PN = wall(PX1, PZ0, PX0, PZ0), PS = wall(PX0, PZ1, PX1, PZ1), PE = wall(PX1, PZ1, PX1, PZ0), PW = wall(PX0, PZ0, PX0, PZ1);
  under("conc", PX0, PX1, PZ0, PZ1, SOFFIT);
  for (const w of [PN, PS, PE, PW]) { w.b("conc", 0, w.len, EDGE - 0.75, EDGE, -0.5, 0); w.b("conc", 0, w.len, SOFFIT, SOFFIT + 0.95, -1.2, 0, "0b"); }
  for (const w of [PS, PW]) {
    const a = w === PS ? 0.5 : 2.4, b = w === PS ? 59.35 : 39.7, y0 = 11.8, y1 = 18.6;
    w.pane("void", 0.55, w.len - 0.55, SOFFIT + 0.95, EDGE - 0.75, -1.3); for (const y of [12.1, 15, 17.9]) w.b("dconc", 0.3, w.len - 0.3, y, y + 1.05, -1.3, -0.7);
    const n = Math.round((b - a) / 0.24); for (let i = 0; i < n; i++) { const u = a + (i + 0.5) * (b - a) / n; w.b("tube", u - 0.04, u + 0.04, y0, y1, -0.2, -0.1, "0bt"); } for (const y of [y0, 14, 16.3, y1 - 0.14]) w.b("band", a, b, y, y + 0.14, -0.28, -0.2);
    for (const u of w === PS ? [9.1, 15.1, 23.5, 31.2, 39.5, 48.1, 56.4] : [6.9, 15.7, 24.1, 32.4]) w.b("conc", u - 0.4, u + 0.4, SOFFIT + 0.95, EDGE - 0.75, -1.3, -0.5, "0bt");
  }
  // the closed ends of the two tube-screened sides, as in the drawings
  PS.b("dconc", 59.4, 61.9, SOFFIT + 0.95, EDGE - 0.75, -0.5, -0.02, "0bt"); PS.b("conc", 0, 0.45, SOFFIT + 0.95, EDGE - 0.75, -0.5, 0, "0bt"); PW.b("conc", 0, 0.5, SOFFIT + 0.95, EDGE - 0.75, -0.5, 0, "0bt"); PW.b("conc", 39.75, 40.2, SOFFIT + 0.95, EDGE - 0.75, -0.5, 0, "0bt");
  const screen = (w, rows, off, u0, u1) => { const H = (EDGE - 0.75 - SOFFIT - 0.95) / 3, yb = SOFFIT + 0.95; w.pane("void", u0, u1, yb, yb + 3 * H, -0.75); for (let r = 0; r < 3; r++) { const y = yb + (2 - r) * H; w.b("dconc", u0, u1, y + 0.1, y + 1.15, -0.75, -0.45); w.b("steel", u0, u1, y - 0.05, y + 0.05, -0.2, -0.1); for (const [p, q] of pairs(rows[r])) w.b("frit", p + off, Math.min(q + off, u1), y + 0.07, y + H - 0.07, -0.12, -0.02); } };
  screen(PN, FRIT.N, 0, 0, 53.6); PN.b("wallp", 53.6, 61.9, SOFFIT + 0.95, EDGE - 0.75, -0.8, -0.02, "0bt"); screen(PE, FRIT.E, 6.7, 6.5, 40.2); PE.b("wallp", 0, 6.5, SOFFIT + 0.95, EDGE - 0.75, -0.8, -0.01, "0bt");

  // ---- pool deck (north), planted terrace (south), from the aerial ----
  top("paver", PX0 + 0.5, PX1 - 0.5, PZ0 + 0.5, PZ1 - 0.5, DECK);
  glassRail(PN, 0.1, 61.8, EDGE); glassRail(PW, 0.1, 40.1, EDGE); glassRail(PE, 26.8, 40.1, EDGE); glassRail(PE, 0.1, 5.4, EDGE); glassRail(PS, 0.1, 61.8, EDGE);
  const D1 = DECK + 0.02, bed = (m, x0, x1, z0, z1, h = 0.18) => { box("conc", x0, x1, DECK, DECK + h, z0, z1, "bt"); top(m, x0, x1, z0, z1, DECK + h); };
  bed("grass", -26, -18.4, -18, -8.6); bed("grass", -16.6, -5.6, -18, -8.8); top("deck", -18.2, -16.8, -19.5, -7, D1); top("deck", -5.4, -4, -18.2, -8.6, D1); top("deck", 1.8, 3.4, -13.2, -7, D1);
  box("white", 0.1, 15.9, DECK, DECK + 0.14, -18.7, -13, "b"); top("water", 0.5, 15.5, -18.3, -13.4, DECK + 0.16);
  const lounger = (x, z, along) => { const [w, d] = along ? [1.9, 0.65] : [0.65, 1.9]; box("white", x, x + w, DECK + 0.22, DECK + 0.34, z, z + d, "b"); if (along) box("white", x, x + 0.14, DECK + 0.34, DECK + 0.8, z, z + d); else box("white", x, x + w, DECK + 0.34, DECK + 0.8, z, z + 0.14); };
  for (let i = 0; i < 6; i++) { lounger(-3.3, -18.2 + i * 1.05, true); lounger(16.8, -18.9 + i * 1.02, true); lounger(19.8, -18.9 + i * 1.02, true); lounger(17.2 + i * 1.15, -11.6, false); }
  box("deck", 22.9, 23.8, DECK, DECK + 0.5, -18.8, -13.6); bed("grass", 3.8, 25.2, -9.7, -7.3, 0.35);
  for (let i = 0; i < 4; i++) { const x = 4.7 + i * 3.1; for (const [px, pz] of [[x, -11.5], [x + 1.7, -11.5], [x, -9.9], [x + 1.7, -9.9]]) box("steel", px, px + 0.08, DECK, DECK + 2.3, pz, pz + 0.08, "bt"); box("navy", x - 0.05, x + 1.85, DECK + 2.3, DECK + 2.38, -11.6, -9.75, ""); box("white", x + 0.2, x + 1.6, DECK + 0.1, DECK + 0.45, -11.3, -10.1); }
  box("dconc", -3.4, -0.9, DECK, DECK + 1.1, -11.9, -9.6); box("steel", -2.8, -1.4, DECK + 1.1, DECK + 1.3, -11.3, -10.6);
  for (const z of [-17, -10.4]) { box("dconc", -29.3, -26.7, DECK, DECK + 0.42, z - 0.7, z + 0.1); box("dconc", -27.4, -26.7, DECK, DECK + 0.42, z + 0.1, z + 1.9); box("steel", -29, -27.9, DECK, DECK + 0.35, z + 0.5, z + 1.5); }
  box("conc", 25.8, PX1 - 0.3, DECK, DECK + 2.7, PZ0 + 0.3, -17, "b"); top("roof", 26, PX1 - 0.5, PZ0 + 0.5, -17.2, DECK + 2.72); box("steel", 27, PX1 - 1.6, DECK, DECK + 1.9, -16.2, -10.2); for (let i = 0; i < 6; i++) box("void", 27.2, PX1 - 1.8, DECK + 1.9, DECK + 1.96, -15.9 + i * 0.95, -15.4 + i * 0.95); bed("grass", 27, PX1 - 0.6, -9.8, -7.3, 0.35);
  bed("gravel", -19.6, 17.4, 15.3, 19.4, 0.12); for (let i = 0; i < 45; i++) top("white", -19.2 + i * 0.81, -18.7 + i * 0.81, 17.5, 18, DECK + 0.14); bed("sedum", 17.5, PX1 - 0.55, 15.3, 19.5, 0.3);
  box("white", -26.9, -24.4, DECK, DECK + 0.42, 16.2, 17); box("white", -25.2, -24.4, DECK, DECK + 0.42, 17, 18.6); box("steel", -28.2, -27.2, DECK, DECK + 0.38, 16.7, 17.7); PS.b("conc", 11.1, 11.3, DECK, DECK + 1.1, -5.2, -0.5, "b");

  // ---- base: glass lobby to the river and Polk St, docks and garage door, concrete box on the north and east ----
  const lobby = (w, u0, u1, y0, y1, ym, n, m2 = "lobby") => { w.pane("lobby", u0, u1, y0, ym, 0); w.pane(m2, u0, u1, ym, y1, 0); for (const y of [y0 + 0.06, ym, y1 - 0.06]) w.b("mull", u0, u1, y - 0.05, y + 0.05, 0, 0.08); for (let i = 0; i <= n; i++) { const u = u0 + 0.05 + (u1 - u0 - 0.1) * i / n; w.b("mull", u - 0.04, u + 0.04, y0, y1, 0, 0.1, "0bt"); } };
  const LX = -24.9, LZ = 12.6, CAN = 6.6, CT = 8.05;
  const lw = wall(LX, -12.6, LX, LZ); lobby(lw, 0, lw.len, 0, SOFFIT, 5.15, 17, "spandrel"); lw.b("mull", 0, lw.len, 2.4, 2.48, 0, 0.08);
  const ls = wall(LX, LZ, 8.2, LZ); lobby(ls, 0, ls.len, 0, CAN, 3.3, 18); face("dconc", [[LX, CT, LZ], [30, CT, LZ], [30, SOFFIT, LZ], [LX, SOFFIT, LZ]], [0, 0, 1]);
  // doors, where the ground plan has them: a pair at the corner, the revolving door, one to the riverwalk
  ls.b("steel", 0.35, 2.05, 0.02, 2.35, 0.1, 0.18); ls.pane("glass3", 0.45, 1.16, 0.1, 2.25, 0.19); ls.pane("glass3", 1.24, 1.95, 0.1, 2.25, 0.19); cyl("glass3", -18.6, LZ + 0.1, 1.15, 0.05, 2.5, 16); cyl("band", -18.6, LZ + 0.1, 1.25, 2.5, 2.85, 16, true); for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI; cyl("mull", -18.6 + 1.17 * Math.cos(a), LZ + 0.1 + 1.17 * Math.sin(a), 0.03, 0, 2.5, 4); }
  const rw = wall(LX + 1.1, -19.3, LX + 1.1, -12.6); rw.pane("lobby", 0, rw.len, 0, 1.9, 0); rw.b("steel", 4.4, 5.4, 0.02, 1.88, 0, 0.1); rw.pane("glass3", 4.5, 5.3, 0.1, 1.8, 0.11);
  // the canopy slab runs over the docks and turns the southeast corner
  box("conc", -22.5, PX1 - 0.02, CAN, CT, LZ, 19.5, ""); box("conc", 30, PX1 - 0.02, CAN, CT, -15.6, LZ, "0"); box("conc", 30, PX1 - 0.02, 1, CT, -15.6, -14.2, "b");
  for (const [x, z] of [[-21.6, 14.4], [-15.9, 14.4], [-7.4, 14.4], [0.2, 14.4], [-29.1, 12.3], [-29.1, 4], [-29.1, -4.4], [-29.1, -13.2]]) cyl("conc", x, z, 0.55, -0.35, z > 13 ? CAN : SOFFIT, 16);
  for (const x of [-21.6, -15.9, -7.4, 0.2, 8.4, 16.8, 25.2]) cyl("conc", x, 15.4, 0.4, CT, SOFFIT, 10);
  box("dconc", -12.9, -10.6, -0.3, 2.2, 14.25, 14.55);
  // docks, garage, bike room: x from the plan, heights from the south elevation
  const dz = wall(8.2, 14.6, 30.2, 14.6), jamb = (u0, u1, y0 = -0.1, y1 = CAN) => dz.b("conc", u0, u1, y0, y1, -1.6, 0, "0bt");
  jamb(0, 0.9); dz.b("conc", 0.9, 6.5, 4.6, CAN, -1.6, 0, "0t"); dz.pane("void", 0.9, 6.5, -0.1, 4.6, -1.5); dz.b("pale", 0.9, 6.5, 2.9, 4.6, -1.4, -1.3); for (let k = 0; k < 5; k++) dz.b("steel", 0.9, 6.5, 3 + k * 0.33, 3.05 + k * 0.33, -1.3, -1.26); dz.b("dconc", 0.9, 6.5, 4.75, 6.4, 0, 0.06); for (let k = 0; k < 7; k++) dz.b("void", 1, 6.4, 4.85 + k * 0.22, 4.95 + k * 0.22, 0.06, 0.1);
  jamb(6.5, 8.9); dz.b("steel", 7.1, 8.1, 0, 2.2, 0, 0.06); dz.b("dconc", 8.9, 22, 2.9, CAN, -1.6, 0, "0t"); dz.pane("void", 8.9, 15.9, 0, 2.9, -1.5); dz.b("yellow", 8.9, 15.9, 2.75, 2.88, 0, 0.08); jamb(15.9, 17.2, 0, 2.9);
  lobby(wall(25.4, 14.6, 30.2, 14.6), 0, 4.8, 0.1, 2.9, 2.3, 5); lobby(wall(30.2, 14.6, 30.2, 11.2), 0, 3.4, 0.4, 3.1, 2.4, 3);
  face("dconc", [[8.2, -0.2, LZ], [8.2, -0.2, 14.6], [8.2, CAN, 14.6], [8.2, CAN, LZ]], [-1, 0, 0]);
  const ew = wall(30, 14.6, 30, -PZ1 + 1.2); ew.pane("dconc", 0, ew.len, 3.1, SOFFIT, 0); ew.pane("dconc", 3.4, ew.len, 0, 3.1, 0); ew.b("void", 3.5, 9.6, 0.6, 2.9, 0, 0.05); for (let k = 0; k < 24; k++) ew.b("steel", 3.6 + k * 0.25, 3.68 + k * 0.25, 0.65, 2.85, 0.05, 0.1, "0bt"); ew.b("void", 26.6, 29.3, 3.3, 6.5, 0, 0.06); for (let k = 0; k < 9; k++) ew.b("steel", 26.7, 29.2, 3.45 + k * 0.33, 3.55 + k * 0.33, 0.06, 0.11); ew.b("pale", 31.2, 32.2, 1.35, 3.6, 0, 0.06);
  // north: concrete box with a strip of windows, louvers over them and a small terrace at its river end
  const nx = (px) => PX1 - (px - 14) / 20.1, NZ = PZ0 - 1.05, nw = wall(nx(202), NZ, nx(1140), NZ), nu = (px) => (px - 202) / 20.1, W0 = 3.2, W1 = 6.9, XW = nx(1140), XE = nx(202), XT = nx(970);
  box("conc", nx(1110), nx(176), CT - 0.1, SOFFIT, PZ0 - 0.25, -18, "b2"); box("conc", XW, XE, 7.55, CT, NZ, -12.6, "2"); box("conc", XW, XE, 2.45, W0 - 0.15, NZ, -12.6, "2"); box("conc", XE - 0.6, XE, W0 - 0.15, 7.55, NZ, -18.5, "bt"); box("conc", XW, XW + 1.3, W0 - 0.15, 7.55, NZ, -19.6, "bt");
  lobby(wall(XE - 0.6, NZ + 0.4, XT, NZ + 0.4), 0, XE - 0.6 - XT, W0 - 0.15, W1, W0 + 0.05, 28); nw.b("void", nu(214), nu(970), W1, 7.55, -0.4, -0.2, "0"); for (let k = 0; k < 4; k++) nw.b("steel", nu(214), nu(970), W1 + 0.05 + k * 0.16, W1 + 0.11 + k * 0.16, -0.2, -0.12);
  lobby(wall(XT, -18, XW + 1.3, -18), 0, XT - XW - 1.3, W0 - 0.15, 7.55, 5.6, 5); face("conc", [[XT, W0 - 0.15, NZ + 0.4], [XT, W0 - 0.15, -18], [XT, 7.55, -18], [XT, 7.55, NZ + 0.4]], [-1, 0, 0]); glassRail(nw, nu(970), nu(1112), W0 - 0.15, 1.05); glassRail(wall(XW, -19.6, XW, -12.6), 0, 7, W0 - 0.15, 1.05); lobby(wall(LX + 1.1, -18, LX + 1.1, -12.6), 0, 5.4, W0 - 0.15, 7.55, 5.6, 4); face("conc", [[LX + 1.1, CT, -18], [LX + 1.1, CT, -12.6], [LX + 1.1, SOFFIT, -12.6], [LX + 1.1, SOFFIT, -18]], [-1, 0, 0]); face("conc", [[LX, 0, -12.6], [LX + 1.1, 0, -12.6], [LX + 1.1, SOFFIT, -12.6], [LX, SOFFIT, -12.6]], [0, 0, -1]);
  const gw = wall(30, -19.3, LX + 1.1, -19.3), gu = (px) => 30 - nx(px); gw.pane("conc", 0, gw.len, -0.3, 2.45, 0); for (const [a, b] of [[966, 1073]]) lobby(wall(nx(a), -19.36, nx(b), -19.36), 0, gu(b) - gu(a), 1.0, 2.05, 1.95, 4);
  box("conc", XE, PX1 - 0.9, -0.2, SOFFIT, PZ0 + 0.05, -18, "b2");
  // area well beside the northeast corner, with its gratings
  box("conc", PX1, 34.7, 0.4, 2, -21.6, -13.9); for (const [z0, z1] of [[-21.1, -18.6], [-16.9, -14.4]]) { top("steel", PX1 + 0.5, 34.2, z0, z1, 2.02); for (let k = 0; k < 8; k++) box("void", PX1 + 0.5, 34.2, 2.02, 2.05, z0 + 0.2 + k * 0.3, z0 + 0.28 + k * 0.3); }

  // ---- grounds: heights from the 2022 LiDAR ----
  const quad = (m, x0, x1, z0, z1, a, b, c, d) => {                                  // heights at NW, NE, SE, SW; a skirt closes the sides
    hexa(m, [[x0, a - 0.5, z0], [x1, b - 0.5, z0], [x1, c - 0.5, z1], [x0, d - 0.5, z1], [x0, a, z0], [x1, b, z0], [x1, c, z1], [x0, d, z1]], "bt");
    const p = [[x0, a, z0], [x1, b, z0], [x1, c, z1], [x0, d, z1]]; face(m, [p[0], p[1], p[2]], [0, 1, 0]); face(m, [p[0], p[2], p[3]], [0, 1, 0]);
  };
  const edge = (z) => -39.9 + (z + 23.9) * (z < -4 ? 4.2 / 19.9 : 0) + (z >= -4 ? 4.2 + (z + 4) * 2.3 / 20 : 0), RW = -32.9, RIV = -3.2;   // the sheet-pile edge
  quad("pave", RW, LX + 0.05, -23.9, 20.4, -0.05, 0.05, 0, -0.1); quad("pave", LX + 0.05, 8.3, LZ - 0.05, 20.4, 0, 0, 0.02, 0); quad("pave", 8.3, 30.9, LZ - 0.05, 19.2, 0, 0.35, 0.3, 0.03); quad("pave", 30.9, 36.9, 10.4, 19.2, 1.05, 1.1, 0.55, 0.3);
  quad("pave", 8.3, 43, 19.2, 24.3, 0.03, 0.55, 0.52, 0.02); quad("grass", 30.0, 36.5, -13.9, 10.4, 1.35, 1.4, 1.1, 1.05); quad("grass", 30.95, 36.4, -23.9, -13.9, 1.2, 1.5, 1.4, 1.35);
  quad("grass", LX + 0.05, 8, -23.9, -19.2, 0.05, 0.3, 0.25, 0.05); quad("grass", 8, 20, -23.9, -19.2, 0.3, 0.4, 0.4, 0.25); quad("grass", 20, 30.95, -23.9, -19.2, 0.4, 1.2, 1.15, 0.4);
  // riverside: timber plaza at the north end, planting falling to the steel edge
  const bank = (m, z0, z1, hw, he) => { const a = edge(z0), b = edge(z1), p = [[a, hw, z0], [RW, he, z0], [RW, he, z1], [b, hw, z1]]; face(m, [p[0], p[1], p[2]], [0, 1, 0]); face(m, [p[0], p[2], p[3]], [0, 1, 0]); face("tube", [[a, RIV, z0], [b, RIV, z1], [b, hw, z1], [a, hw, z0]], [-1, 0, 0]); if (m !== "deck") face("conc", [[RW - 0.03, he, z0], [RW - 0.03, he, z1], [RW - 0.03, -0.05, z1], [RW - 0.03, -0.05, z0]], [-1, 0, 0]); };
  bank("deck", -23.9, -12.6, -0.1, -0.06); bank("grass", -12.6, -4, -1.1, -0.45); bank("grass", -4, 16, -1.5, -0.6);
  face("conc", [[edge(-12.6), -1.1, -12.6], [RW, -0.45, -12.6], [RW, -0.06, -12.6], [edge(-12.6), -0.1, -12.6]], [0, 0, 1]); face("conc", [[edge(-23.9), RIV, -23.9], [RW, RIV, -23.9], [RW, -0.06, -23.9], [edge(-23.9), -0.1, -23.9]], [0, 0, -1]);
  { const x = edge(16); face("grass", [[x, -1.5, 16], [RW, -0.6, 16], [RW, -0.6, 20.4]], [0, 1, 0]); face("grass", [[x, -1.5, 16], [RW, -0.6, 20.4], [-33.3, -1.5, 20.4]], [0, 1, 0]); face("tube", [[x, RIV, 16], [-33.3, RIV, 20.4], [-33.3, -1.5, 20.4], [x, -1.5, 16]], [-1, 0, 0]); face("conc", [[RW - 0.03, -0.6, 16], [RW - 0.03, -0.6, 20.4], [RW - 0.03, -0.05, 20.4], [RW - 0.03, -0.05, 16]], [-1, 0, 0]); }
  { const r = wall(edge(-23.9) + 0.25, -23.9, edge(-12.6) + 0.25, -12.6); glassRail(r, 0.1, r.len - 0.1, -0.08, 1.1); glassRail(wall(RW + 0.1, -12.4, RW + 0.1, 20), 0, 32.4, -0.07, 1.1); }
  // river overlook at the foot of Polk St, drop-off court, curbs
  box("deck", -38, -21.4, RIV, -0.12, 20.45, 32, "b"); box("pave", -38.9, -38, RIV, 0.1, 20.4, 32, "b"); box("pave", -38, -21.4, -0.12, 0.05, 31.6, 32); box("conc", -21.4, -20.5, -0.2, 0.45, 20.9, 31.7); top("grass", -21.25, -20.65, 21.05, 31.55, 0.47);
  glassRail(wall(-38.3, 20.5, -38.3, 32), 0.1, 11.4, -0.1, 1.1); glassRail(wall(-38, 31.8, -21.5, 31.8), 0, 16.4, 0.05, 1.1); glassRail(wall(-33.2, 20.6, -38, 20.6), 0, 4.7, -0.1, 1.1);
  quad("asph", -20.5, 3.3, 20.4, 32.8, -0.14, -0.1, -0.12, -0.2); quad("asph", 3.3, 8.3, 25.2, 32.8, -0.1, -0.1, -0.1, -0.12); quad("asph", 6.6, 8.3, 20.4, 25.2, -0.1, -0.1, -0.1, -0.1); quad("grass", 3.3, 6.6, 20.4, 25.2, 0.05, 0.05, 0.05, 0.05);
  for (const x of [-16, -12.9, -9.8, -6.7, -3.6, -0.5]) top("white", x, x + 0.1, 20.7, 25.2, -0.06); top("yellow", -20.3, 3, 26, 26.12, -0.05);
  for (let i = 0; i < 10; i++) cyl("steel", -19.5 + i * 2.2, 20.05, 0.09, 0, 0.95, 8, true);
  for (const [x0, x1, z] of [[-27.9, -26.6, 0], [-27.9, -26.6, 8]]) box("deck", x0 - 2, x1 - 2, -0.05, 0.45, z - 2.2, z + 2.2);              // benches between the river columns, on the plan
  for (const x of [-4.8, 3.6]) { box("dconc", x, x + 4.2, 0, 0.5, 14.1, 15); top("grass", x + 0.12, x + 4.08, 14.22, 14.88, 0.52); } for (let i = 0; i < 6; i++) box("steel", 25.6 + i * 0.75, 25.66 + i * 0.75, 0.3, 1.15, 16.4, 17.4, "b");
  // planting
  const tufts = []; const tuft = (x, y, z, r) => tufts.push([x, y + r * 0.45, z, r]);
  for (let i = 0; i < 90; i++) { const z = -12 + rnd() * 30, e = edge(Math.min(z, 16)) + 0.5, k = rnd(); tuft(e + (RW - 0.3 - e) * k, -1.3 + 0.8 * k, z, 0.3 + rnd() * 0.35); }
  for (let i = 0; i < 55; i++) { const x = -22 + rnd() * 50; tuft(x, x > 20 ? 0.4 + (x - 20) * 0.07 : 0.2, -23.2 + rnd() * 1.3, 0.3 + rnd() * 0.3); } for (let i = 0; i < 26; i++) tuft(4.2 + i * 0.82, DECK + 0.35, -8.5 + rnd() * 0.8, 0.3 + rnd() * 0.15); for (let i = 0; i < 18; i++) tuft(-20.95, 0.45, 21.5 + i * 0.57, 0.24 + rnd() * 0.08); for (let i = 0; i < 9; i++) tuft(3.7 + rnd() * 2.5, 0.05, 21 + rnd() * 3.8, 0.3 + rnd() * 0.25);
  const im = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), M.leaf.mat, tufts.length), o3 = new THREE.Object3D(); tufts.forEach(([x, y, z, r], i) => { o3.position.set(x, y, z); o3.rotation.set(0, rnd() * 6, 0); o3.scale.set(r, r * 1.2, r); o3.updateMatrix(); im.setMatrixAt(i, o3.matrix); }); g.add(im);

  for (const [m, b] of Object.entries(B)) {
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); geo.setIndex(b.i);
    const mesh = new THREE.Mesh(geo, M[m].mat); mesh.name = "the-reed-" + m; mesh.castShadow = m !== "rail"; mesh.receiveShadow = true; g.add(mesh);
  }
  return root;
}
