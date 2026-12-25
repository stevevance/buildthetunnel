// The buildings on Halsted St's west side between Ancona St and Chicago Ave, in detail, for chicago-halsted-area.js:
//   734 N Halsted      seven-storey red brick loft: limestone base, piers, an arched row, a top row in threes, a cornice
//   700-702 N Halsted  three storeys over a basement: common brick, red brick piers, paired segmental windows
//   825 W Chicago      red brick loft with a tower on its east face, a gabled monitor, two lower skylit wings, a glazed
//                      bridge to 734
//   810-824 W Superior seven-storey concrete-framed flats with balconies
//   811-823 W Superior six townhouses, sloped roofs to the street, decks and stair heads behind
//   681-695 N Green    the long low hall by the parking lot, barrel roof with a ridge skylight
//
// Measured: outlines, OpenStreetMap; heights and roof shapes, the 2022 Cook County LiDAR (ISGS); roof plant, decks, skylights
// and the townhouses' six divisions, Cook County's 2025 aerial. From Steven Vance's photos (June 27, 2021, drone; August 20,
// 2025; November 27, 2026): 734's east and south faces, 700's east and north faces, 825's east and north faces, the hall's
// boarded wall on Halsted.
// Assumed: the number of bays (6, 4 and 5 on Halsted and Chicago), every west and rear face, 700's plain south wall (it
// carries a painted advertisement, not drawn, like the murals on the hall), and all the walls of 810-824 and 811-823 W
// Superior: their brick colours, windows and balcony fronts, for which there was no photo.
//
// Coordinates are chicago-halsted-area.js's stop-local metres (x east, z south); y from the low street level: Halsted climbs
// to Chicago Ave past 734, whose lowest storey is under it.
export const HALSTED_LOFTS = [4795, 4804, 4817, 4843, 4845, 4853, 4859, 4864, 4877];   // the city layer's i of what this replaces

export function buildHalstedLofts({ THREE, P, base = 0 }) {
  const std = (name, color, roughness = 0.9) => { const m = new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, side: THREE.DoubleSide }); m.name = "hl-" + name; return m; };
  const M = {
    red: std("red-brick", 0x8c5a4c), redDark: std("red-brick-dark", 0x744a3f), common: std("common-brick", 0xb8a48c), pier: std("pier-brick", 0x966556),
    lime: std("limestone", 0xcfc6b2), sill: std("sill", 0xb9b0a0), glass: std("glass", 0x3f5262, 0.35), glassLit: std("glass-light", 0x6d8696, 0.35), frame: std("frame", 0x3a3d40, 0.7),
    metal: std("metal", 0x6b7075, 0.7), roof: std("roof-white", 0xdcdad4), roofGrey: std("roof-grey", 0xaeaca6), deck: std("deck", 0x6d6358), walk: std("roof-walk", 0x8d9aa4), plant: std("roof-plant", 0xbfc2c2, 0.7), fan: std("fan", 0x34383b),
    buff: std("buff-brick", 0xc9b79b), conc: std("concrete", 0xc9c6be), rail: std("rail", 0x4a4e52, 0.6), board: std("boards", 0xb9bab7), boardLine: std("board-line", 0x9a9b98),
    skylight: std("skylight", 0x7fa3a6, 0.35), shingleA: std("shingle-brown", 0x75604f), shingleB: std("shingle-grey", 0x7d828a), brickB: std("brick-brown", 0x866457), brickC: std("brick-tan", 0xac927c),
  };
  const geo = new Map();
  let sign = null;
  const tri = (m, ...pts) => { if (!geo.has(m)) geo.set(m, []); const a = geo.get(m); for (const p of pts) a.push(p[0], p[1] + base, p[2]); };
  const quad = (m, a, b, c, d) => tri(m, a, b, c, a, c, d);
  const at = (x, y, z) => { const [X, Z] = P(x, z); return [X, y, Z]; };
  // a wall from p to q, left to right as seen from outside: F(u, y, o) is a point u metres along, o metres out from it
  const face = (p, q) => {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]), dx = (q[0] - p[0]) / len, dz = (q[1] - p[1]) / len;
    const F = (u, y, o = 0) => at(p[0] + dx * u - dz * o, y, p[1] + dz * u + dx * o);
    F.len = len;
    F.rect = (m, u0, u1, y0, y1, o = 0) => quad(m, F(u0, y0, o), F(u1, y0, o), F(u1, y1, o), F(u0, y1, o));
    F.slab = (m, u0, u1, y0, y1, o, o0 = 0) => {                   // a projecting box, o metres out
      F.rect(m, u0, u1, y0, y1, o);
      quad(m, F(u0, y0, o0), F(u0, y0, o), F(u0, y1, o), F(u0, y1, o0)); quad(m, F(u1, y0, o0), F(u1, y0, o), F(u1, y1, o), F(u1, y1, o0));
      quad(m, F(u0, y1, o0), F(u1, y1, o0), F(u1, y1, o), F(u0, y1, o)); quad(m, F(u0, y0, o0), F(u1, y0, o0), F(u1, y0, o), F(u0, y0, o));
    };
    // a window: glass, its frame's bars, a sill; rise > 0 makes its head a segmental arch with a hood
    F.window = (u0, u1, y0, y1, { rise = 0, bars = 1, cross = true, sill = M.sill, hood = null, glass = M.glass, o = 0.03 } = {}) => {
      const w = u1 - u0, spring = y1 - rise, N = 6, H = (i) => [u0 + w * i / N, spring + rise * (1 - (2 * i / N - 1) ** 2)];
      F.rect(glass, u0, u1, y0, spring, o);
      if (rise) for (let i = 0; i < N; i++) { const [a, ya] = H(i), [b, yb] = H(i + 1); quad(glass, F(a, spring, o), F(b, spring, o), F(b, yb, o), F(a, ya, o)); if (hood) quad(hood, F(a, ya, o + 0.07), F(b, yb, o + 0.07), F(b, yb + 0.28, o + 0.07), F(a, ya + 0.28, o + 0.07)); }
      else if (hood) F.slab(hood, u0 - 0.15, u1 + 0.15, y1, y1 + 0.28, o + 0.08);
      for (let i = 0; i <= bars + 1; i++) { const u = u0 + w * i / (bars + 1); F.rect(M.frame, Math.max(u0, u - 0.05), Math.min(u1, u + 0.05), y0, spring + (i && i <= bars ? rise * 0.9 : 0), o + 0.03); }
      if (cross) F.rect(M.frame, u0, u1, (y0 + spring) / 2 - 0.05, (y0 + spring) / 2 + 0.05, o + 0.03);
      if (sill) F.slab(sill, u0 - 0.12, u1 + 0.12, y0 - 0.2, y0, o + 0.14);
    };
    return F;
  };
  const top = (m, ring, y) => { const v = ring.map(([x, z]) => new THREE.Vector2(x, z)); for (const t of THREE.ShapeUtils.triangulateShape(v, [])) tri(m, ...t.map((k) => at(ring[k][0], y, ring[k][1]))); };
  const box = (m, x0, x1, z0, z1, y0, y1, roof = m) => {
    const c = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]];
    c.forEach((p, i) => face(p, c[(i + 1) % 4]).rect(m, 0, Math.hypot(c[(i + 1) % 4][0] - p[0], c[(i + 1) % 4][1] - p[1]), y0, y1));
    top(roof, c, y1);
  };
  const fan = (x, z, y, r) => { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, b = a + Math.PI / 5; tri(M.fan, at(x, y, z), at(x + r * Math.cos(a), y, z + r * Math.sin(a)), at(x + r * Math.cos(b), y, z + r * Math.sin(b))); } };
  // the walls round a ring (corners in face order: south-west, south-east, north-east, ...), parapet and roof inside it
  const walls = (m, ring, y0, y1, roof, yr, coping = M.lime) => ring.map((p, i) => {
    const F = face(p, ring[(i + 1) % ring.length]); F.rect(m, 0, F.len, y0, y1); F.slab(coping, 0, F.len, y1, y1 + 0.14, 0.08, -0.32); F.rect(m, 0, F.len, yr, y1, -0.32); return F;
  }).concat((top(roof, ring, yr), []));

  /* ---- 734 N Halsted ---- */
  {
    const H = 29.3, S = 8.6, FL = 3.86, R = [[-71.3, 12.15], [-41.6, 11.5], [-42.4, -19.9], [-62.7, -19.4], [-67.2, -18.2], [-67.1, -14.2], [-72, -14.2]];
    const [s, e, n, nw1, nw2, nw3, w] = walls(M.red, R, -1, H, M.roof, 28.4, M.sill);
    // y of the window rows' feet: three plain, the arched one, and the top one in threes
    const row = (k) => S + 0.9 + FL * k;
    const bayed = (F, bays, { piers = true, blank = [], u0 = 0, u1 = F.len } = {}) => {
      const L = u1 - u0, B = L / bays;
      F.slab(M.lime, u0, u1, S - 0.5, S, 0.3); F.slab(M.lime, u0, u1, S + 4 * FL - 0.05, S + 4 * FL + 0.25, 0.42);   // the base's belt, and the one under the top row
      F.slab(M.redDark, u0, u1, H - 1.15, H - 0.75, 0.3); F.slab(M.red, u0, u1, H - 0.4, H, 0.55);                     // the cornice, and its dentils
      for (let u = u0 + 0.3; u < u1 - 0.3; u += 0.75) F.slab(M.redDark, u, u + 0.34, H - 0.75, H - 0.4, 0.45);
      if (piers) for (let i = 0; i <= bays; i++) { const c = u0 + i * B, a = Math.max(u0, c - 0.55), b = Math.min(u1, c + 0.55); F.slab(M.red, a, b, S, S + 4 * FL - 0.05, 0.32); }
      for (let i = 0; i < bays; i++) if (!blank.includes(i)) {
        const c = u0 + (i + 0.5) * B, w = Math.min(1.45, B * 0.3);
        for (let k = 0; k < 3; k++) F.window(c - w, c + w, row(k), row(k) + 2.35, { bars: 2, glass: k % 2 ? M.glass : M.glassLit });
        F.window(c - w, c + w, row(3), row(3) + 2.65, { rise: 0.75, bars: 2, hood: M.redDark });
        for (const j of [-1, 0, 1]) F.window(c + j * w * 0.72 - w * 0.27, c + j * w * 0.72 + w * 0.27, row(4) - 0.1, row(4) + 2.1, { bars: 0 });
      }
    };
    bayed(e, 6); bayed(s, 5, { piers: false, blank: [1] }); bayed(n, 4, { piers: false }); bayed(w, 5, { piers: false, blank: [2] });
    e.slab(M.lime, 0, e.len, -1, S - 0.5, 0.12);                    // the stone base on Halsted, with its shopfronts
    for (let i = 0; i < 6; i++) { const c = (i + 0.5) * e.len / 6; if (i !== 5) e.window(c - 1.9, c + 1.9, S - 3.4, S - 0.95, { bars: 2, cross: false, o: 0.16 }); else e.rect(M.redDark, c - 2.1, c + 2.1, S - 3.4, S - 0.8, 0.15); }
    s.slab(M.metal, 0.6 * s.len, s.len, -1, 5.2, 0.2);              // the metal-clad entrance corner on Superior
    for (let i = 0; i < 3; i++) s.window(1.2 + i * 5.6, 5.2 + i * 5.6, 0.9, 3.4, { bars: 2, cross: false });
    s.window(0.66 * s.len, 0.9 * s.len, 0.4, 3.6, { bars: 3, cross: false, o: 0.24, sill: null });
    // on the roof (the 2025 aerial): penthouses, coolers, fans, decks and the walk between them
    const y = 28.42;
    box(M.red, -53.6, -49.3, -12.6, -7.4, y, 31.2, M.roof); box(M.conc, -49.3, -43.2, -13, -6.6, y, 31.2, M.roof);
    box(M.plant, -69.4, -67.6, -7.4, 1.6, y, 32); box(M.plant, -49.6, -45.2, -3.2, -0.9, y + 0.6, 30.8); fan(-48.6, -2.05, 30.86, 0.8); fan(-46.3, -2.05, 30.86, 0.8);
    box(M.plant, -70.6, -67.4, -15 + 2, -11.4, y, 29.7); for (const x of [-70, -69, -68]) for (const z of [-12.7, -11.9]) fan(x, z, 29.75, 0.33);
    box(M.plant, -64.4, -62, -4.8, -2.6, y, 30); box(M.metal, -45, -42.8, 7.2, 8.6, y, 29);
    top(M.deck, [[-64, -8.8], [-60.6, -8.8], [-60.6, -12.4], [-64, -12.4]], y + 0.1); top(M.deck, [[-46.8, -15.6], [-42.7, -15.7], [-42.8, -19.5], [-46.9, -19.4]], y + 0.1);
    const W = [[-67.6, 3.2], [-61.5, 2.8], [-56, -2.4], [-54.5, -8]], W2 = [[-66, -4.6], [-62, -7], [-54, -7.8]], W3 = [[-65.5, -18.4], [-54.6, -12.8]];
    for (const line of [W, W2, W3]) for (let i = 0; i < line.length - 1; i++) { const F = face(line[i], line[i + 1]); quad(M.walk, F(0, y + 0.08, -0.7), F(F.len, y + 0.08, -0.7), F(F.len, y + 0.08, 0.7), F(0, y + 0.08, 0.7)); }
    // against its north-east corner, a short building of its own, lower than the Halsted viaduct (Steven, 2026-12-25). 2022 LiDAR: roof
    // 603.8 ft, the patio beside it 591.8 ft (NAVD88), so 12 ft (3.7 m) over the patio, which is 0.5 m over the tracks. Its windows are assumed
    const low = [[-42.6, -20.05], [-42.6, -28.7], [-62.2, -19.6]], LT = 4.2;
    const LF = low.map((p, i) => { const F = face(p, low[(i + 1) % 3]); F.rect(M.common, 0, F.len, -1, LT); F.slab(M.lime, 0, F.len, LT, LT + 0.14, 0.06, -0.3); return F; }); top(M.roofGrey, low, LT - 0.02);
    for (const u of [4, 7.5, 11, 14.5]) LF[1].window(u - 0.9, u + 0.9, 1.5, 3.2, { bars: 1 });
    // the glazed bridge to 825 W Chicago
    const BR = [[-67, -18.6], [-63.9, -19.3], [-67, -25], [-70, -24.2]];
    BR.forEach((p, i) => { const F = face(p, BR[(i + 1) % 4]); F.rect(M.metal, 0, F.len, 24.6, 28.6); F.rect(M.glassLit, 0.2, F.len - 0.2, 25.6, 27.9, 0.04); }); top(M.roofGrey, BR, 28.6); top(M.metal, BR, 24.6);
  }

  /* ---- 700-702 N Halsted ---- */
  {
    const H = 14.6, R = [[-71.2, 55], [-40.6, 54], [-41.35, 32.2], [-71.8, 33.2]];
    const [s, e, n, w] = walls(M.common, R, -1, H, M.roof, 13.6, M.lime);
    const bayed = (F, bays, red = []) => {
      const B = F.len / bays;
      F.slab(M.lime, 0, F.len, 1.2, 1.5, 0.22); F.slab(M.lime, 0, F.len, 5.75, 6.0, 0.24); F.slab(M.lime, 0, F.len, 9.95, 10.15, 0.24);
      F.slab(M.redDark, 0, F.len, 13.25, 13.6, 0.26); F.slab(M.pier, 0, F.len, 13.6, H, 0.4);                         // the corbelled red cornice
      for (let u = 0.2; u < F.len - 0.3; u += 0.6) F.slab(M.pier, u, u + 0.3, 13.0, 13.25, 0.24);
      for (const i of red) F.rect(M.pier, i * B, (i + 1) * B, 1.5, 13.3, 0.015);
      for (let i = 0; i <= bays; i++) F.slab(M.pier, Math.max(0, i * B - 0.42), Math.min(F.len, i * B + 0.42), -1, 13.25, 0.34);
      for (let i = 0; i < bays; i++) for (const j of [-1, 1]) {
        const c = (i + 0.5 + j * 0.21) * B, h = 0.6;
        F.window(c - 0.45, c + 0.45, 0.15, 0.85, { bars: 1, cross: false, sill: null });
        F.window(c - h, c + h, 2.4, 5.0, { bars: 0, hood: M.frame });
        F.window(c - h, c + h, 6.7, 9.3, { rise: 0.4, bars: 0, hood: M.pier });
        F.window(c - h, c + h, 10.7, 12.6, { rise: 0.35, bars: 0, hood: M.pier });
      }
    };
    bayed(e, 4); bayed(n, 6, [5]); bayed(w, 4);
    s.slab(M.pier, 0, s.len, 13.6, H, 0.2);
    const y = 13.62; box(M.plant, -57, -54.4, 35.8, 38, y, 15); box(M.metal, -50.6, -47.8, 50, 53, y, 16.6, M.roofGrey); box(M.plant, -53.6, -52.4, 50.2, 51.4, y, 14.4); box(M.plant, -44, -42.4, 47, 48, y, 14.3);
  }

  /* ---- 825 W Chicago ---- */
  {
    const E = -65.4, y0 = -1;
    // the lower wings on Green St: the one on Chicago Ave, and the one behind it, each with its skylight
    const NW = [[-119.3, -40.1], [-91.6, -40.8], [-91.6, -58.3], [-119.9, -57.6]], SW = [[-110.2, -23.1], [-91.4, -23.5], [-91.6, -40.8], [-110.5, -40.3]];
    const [, , nn, nww] = walls(M.red, NW, y0, 13, M.roof, 12.2), [ss, , , sw] = walls(M.red, SW, y0, 18.4, M.roof, 17.5);
    // the main block, seven storeys at the front
    const R = [[-91.4, -23.5], [E + 0.3, -24.3], [E - 0.4, -58.8], [-91.6, -58.3]];
    const [s, e, n, w] = walls(M.red, R, y0, 28.2, M.roof, 27.2, M.sill);
    const LV = [5.6, 9.5, 13.4, 17.3], TOP = 21.6;
    const rows = (F, u0, u1, bays, pairs) => {
      const B = (u1 - u0) / bays;
      for (let i = 0; i < bays; i++) {
        const c = u0 + (i + 0.5) * B;
        for (const y of LV) if (pairs) for (const j of [-1, 1]) F.window(c + j * B * 0.2 - 0.75, c + j * B * 0.2 + 0.75, y, y + 2.4, { bars: 0 }); else F.window(c - B * 0.3, c + B * 0.3, y, y + 2.5, { bars: 2 });
        F.window(c - B * (pairs ? 0.36 : 0.3), c + B * (pairs ? 0.36 : 0.3), TOP, TOP + 3.1, { rise: 0.7, bars: 2, hood: M.redDark });
      }
      F.slab(M.redDark, u0, u1, 26.3, 26.7, 0.28); F.slab(M.red, u0, u1, 27.4, 28.2, 0.36);
    };
    const mid = e.len * 0.52, T = 2.9;                              // the tower's middle along the east face, and half its width
    rows(e, 0.4, mid - T, 2, true); rows(e, mid + T, e.len - 0.4, 2, true);
    rows(n, 0, n.len, 5, false); for (let i = 0; i <= 5; i++) n.slab(M.red, Math.max(0, i * n.len / 5 - 0.5), Math.min(n.len, i * n.len / 5 + 0.5), 4.8, 25.6, 0.3);
    n.slab(M.lime, 0, n.len, y0, 4.8, 0.14); for (let i = 0; i < 5; i++) { const c = (i + 0.5) * n.len / 5; n.window(c - 1.9, c + 1.9, 1.6, 4.2, { bars: 2, cross: false, o: 0.18 }); }
    rows(s, 0, s.len, 5, false);
    for (const k of [0, 1]) for (const u of [0.25, 0.75]) w.window(w.len * u - 1.3, w.len * u + 1.3, 19.4 + k * 3.8, 21.8 + k * 3.8, { bars: 2 });
    // the outdoor stair at the north-east corner, by the Chicago Ave viaduct: 2022 LiDAR (EPSG:3435 feet x 1170797-1170816, y
    // 1905518-1905539), its top 607 ft over a patio at 592 (NAVD88); the railroad's west track passes 6 ft from it. Only its place
    // and height are measured: the steel frame, two flights and landings are assumed
    {
      const X0 = -64.35, X1 = -58.65, Z0 = -58.2, Z1 = -51.95, XM = (X0 + X1) / 2, YM = 2.6, YT = 4.3, za = Z0 + 1.4, zb = Z1 - 1.4;
      for (const x of [X0 + 0.09, XM, X1 - 0.09]) for (const z of [Z0 + 0.09, Z1 - 0.09]) box(M.rail, x - 0.09, x + 0.09, z - 0.09, z + 0.09, 0, 5.2);
      const flight = (x0, x1, z0, z1, y0, y1) => {                   // treads from (z0, y0) up to (z1, y1), stringers and handrails each side
        const n = Math.round((y1 - y0) / 0.18), g = (z1 - z0) / n, r = (y1 - y0) / n;
        for (let i = 0; i < n; i++) { const a = z0 + g * i, b = a + g; box(M.conc, x0 + 0.08, x1 - 0.08, Math.min(a, b), Math.max(a, b), y0 + r * (i + 1) - 0.06, y0 + r * (i + 1)); }
        for (const x of [x0 + 0.04, x1 - 0.04]) for (const [lo, hi] of [[-0.22, 0.1], [0.95, 1.02]]) quad(M.rail, at(x, y0 + lo, z0), at(x, y1 + lo, z1), at(x, y1 + hi, z1), at(x, y0 + hi, z0));
      };
      flight(XM, X1, zb, za, 0, YM); flight(X0, XM, za, zb, YM, YT);
      box(M.conc, X0 + 0.02, X1 - 0.02, Z0 + 0.02, za, YM - 0.14, YM); box(M.conc, X0 + 0.02, X1 - 0.02, zb, Z1 - 0.02, YT - 0.14, YT);
      const guard = (p, q, y) => { const F = face(p, q); for (const [lo, hi] of [[0.98, 1.05], [0.5, 0.54], [0.12, 0.16]]) F.rect(M.rail, 0, F.len, y + lo, y + hi); for (let u = 0; u <= F.len; u += 0.45) F.rect(M.rail, u, u + 0.04, y, y + 1); };
      guard([X1, za], [X1, Z0], YM); guard([X1, Z0], [X0, Z0], YM); guard([X0, Z0], [X0, za], YM);
      guard([X0, Z1], [X1, Z1], YT); guard([X1, Z1], [X1, zb], YT); guard([X1, zb], [XM, zb], YT); guard([X0, zb], [X0, Z1], YT);
      for (const z of [Z0 + 0.09, Z1 - 0.09]) box(M.rail, X0, X1, z - 0.06, z + 0.06, 5.12, 5.24);
    }
    // the tower: its dark glazed bay, an arched parapet
    const tw = [[E + 0.2, -24.3 - mid + T], [E, -24.3 - mid - T], [E - 6, -24.3 - mid - T + 0.1], [E - 5.8, -24.3 - mid + T + 0.1]], TF = tw.map((p, i) => face(p, tw[(i + 1) % 4]));
    TF.forEach((F) => F.slab(M.red, 0, F.len, 27, 35.4, 0.14)); top(M.roofGrey, tw, 35.4);
    const F = TF[0]; for (let i = 0; i < 8; i++) { const f = (k) => 35.4 + 1.5 * (1 - (k / 4 - 1) ** 2), a = F.len * i / 8, b = F.len * (i + 1) / 8; for (const o of [0.15, -0.35]) quad(M.red, F(a, 35.3, o), F(b, 35.3, o), F(b, f(i + 1), o), F(a, f(i), o)); quad(M.lime, F(a, f(i), 0.2), F(b, f(i + 1), 0.2), F(b, f(i + 1), -0.4), F(a, f(i), -0.4)); }
    F.slab(M.redDark, 0, F.len, 30.2, 30.5, 0.24);
    if (typeof document !== "undefined") {                          // its painted name, faded white (the 2021 photo)
      const cv = document.createElement("canvas"); cv.width = 512; cv.height = 256; const c = cv.getContext("2d");
      c.fillStyle = "#d9cfc4"; c.font = "bold 50px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
      const T1 = "DEVOE & RAYNOLDS", RAD = 700, w = c.measureText(T1).width; let u = -w / 2;
      for (const ch of T1) { const cw = c.measureText(ch).width, a = (u + cw / 2) / RAD; c.save(); c.translate(256 + RAD * Math.sin(a), 80 + RAD * (1 - Math.cos(a))); c.rotate(a); c.fillText(ch, 0, 0); c.restore(); u += cw; }
      c.fillText("COMPANY", 256, 172);
      const map = new THREE.CanvasTexture(cv); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
      const mat = new THREE.MeshStandardMaterial({ map, transparent: true, roughness: 0.9, metalness: 0, side: THREE.DoubleSide }); mat.name = "hl-devoe-sign";
      const g = new THREE.BufferGeometry(), a = F(0.35, 32.6, 0.2), b = F(F.len - 0.35, 32.6, 0.2), d = F(F.len - 0.35, 35.2, 0.2), e2 = F(0.35, 35.2, 0.2);
      g.setAttribute("position", new THREE.Float32BufferAttribute([a, b, d, a, d, e2].flatMap(([x, y, z]) => [x, y + base, z]), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2)); g.computeVertexNormals();
      sign = new THREE.Mesh(g, mat); sign.name = "devoe-raynolds-sign"; sign.userData.noShadow = true;
    }
    e.slab(M.metal, mid - 1.75, mid + 1.75, 0, 29.4, 0.1);
    for (let y = 1; y < 28; y += 3.9) for (const j of [-1, 1]) e.window(mid + j * 0.82 - 0.7, mid + j * 0.82 + 0.7, y + 0.5, y + 3.2, { bars: 0, sill: null, o: 0.14 });
    // the monitor: a glazed clerestory under a gable
    const zS = -34.6, zN = -45.6, zM = (zS + zN) / 2, xW = -91, xE = E - 5.9, eave = 31, ridge = 34.2;
    for (const [a, b] of [[[xW, zS], [xE, zS]], [[xE, zN], [xW, zN]]]) { const G = face(a, b); G.rect(M.pier, 0, G.len, 27.2, eave); for (let u = 1; u < G.len - 2; u += 3.4) G.window(u, u + 2.4, 28.6, 30.5, { bars: 1, cross: false, glass: M.glassLit }); }
    for (const x of [xW, xE]) { tri(M.pier, at(x, eave, zS), at(x, eave, zN), at(x, ridge, zM)); quad(M.pier, at(x, 27, zS), at(x, 27, zN), at(x, eave, zN), at(x, eave, zS)); }
    quad(M.roofGrey, at(xW - 0.3, eave - 0.1, zS + 0.5), at(xE, eave - 0.1, zS + 0.5), at(xE, ridge, zM), at(xW - 0.3, ridge, zM)); quad(M.roofGrey, at(xW - 0.3, eave - 0.1, zN - 0.5), at(xE, eave - 0.1, zN - 0.5), at(xE, ridge, zM), at(xW - 0.3, ridge, zM));
    // the wings' windows, and their hipped skylights
    for (const [G, n1, ys] of [[nn, 6, [2, 7.2]], [nww, 4, [2, 7.2]], [ss, 4, [1.6, 5.6, 9.6, 13.6]], [sw, 4, [9.6, 13.6]]]) for (let i = 0; i < n1; i++) for (const y of ys) { const c = (i + 0.5) * G.len / n1, h = G.len / n1 * 0.32; G.window(c - h, c + h, y, y + 2.6, { bars: 2 }); }
    for (const [x0, x1, z0, z1, y] of [[-114, -99.6, -51.4, -46, 12.2], [-102.4, -99.2, -36, -26.8, 17.5]]) {
      const c = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]], long = x1 - x0 > z1 - z0, d = (long ? z1 - z0 : x1 - x0) / 2, r = long ? [[x0 + d, (z0 + z1) / 2], [x1 - d, (z0 + z1) / 2]] : [[(x0 + x1) / 2, z1 - d], [(x0 + x1) / 2, z0 + d]];
      const A = (p, h) => at(p[0], y + h, p[1]);
      if (long) { quad(M.skylight, A(c[0], 0.4), A(c[1], 0.4), A(r[1], 2), A(r[0], 2)); quad(M.skylight, A(c[2], 0.4), A(c[3], 0.4), A(r[0], 2), A(r[1], 2)); tri(M.skylight, A(c[1], 0.4), A(c[2], 0.4), A(r[1], 2)); tri(M.skylight, A(c[3], 0.4), A(c[0], 0.4), A(r[0], 2)); }
      else { quad(M.skylight, A(c[1], 0.4), A(c[2], 0.4), A(r[1], 2), A(r[0], 2)); quad(M.skylight, A(c[3], 0.4), A(c[0], 0.4), A(r[0], 2), A(r[1], 2)); tri(M.skylight, A(c[0], 0.4), A(c[1], 0.4), A(r[0], 2)); tri(M.skylight, A(c[2], 0.4), A(c[3], 0.4), A(r[1], 2)); }
      c.forEach((p, i) => { const G = face(p, c[(i + 1) % 4]); G.rect(M.metal, 0, G.len, y, y + 0.4); });
    }
    box(M.plant, -84, -81, -29.6, -27, 27.2, 28.9); box(M.plant, -78, -73.6, -30.4, -27.4, 27.2, 29.2); box(M.plant, -90, -87.6, -28, -25, 27.2, 29.6);
  }

  /* ---- 810-824 W Superior ---- */
  {
    // the slab, set back 2.6 m behind the balcony bays on its south and north sides, which stop a storey short
    const S = [[-119, 10.9], [-75.2, 9.7], [-75.9, -15.4], [-119.6, -14.2]], H = 29.2;
    const [s, e, n, w] = walls(M.buff, S, -1, H, M.roofGrey, 28.3, M.conc), FH = 4.05;
    for (const [G, sgn] of [[s, 1], [n, -1]]) {
      const units = 7, B = (G.len - 1.6) / units;
      for (let i = 0; i < units; i++) {
        const a = 0.8 + i * B, b = a + B, gap = sgn > 0 ? i === 2 : i === 4;                                        // (the gap each side shows in the aerial)
        if (gap) { for (let k = 0; k < 7; k++) G.window(a + 1.6, b - 1.6, 1 + k * FH, 3.4 + k * FH, { bars: 1 }); continue; }
        G.slab(M.buff, a, a + 0.35, -1, 24.6, 2.6); G.slab(M.buff, b - 0.35, b, -1, 24.6, 2.6);
        for (let k = 0; k < 7; k++) {
          const y = k * FH; G.window(a + 0.7, b - 0.7, y + 0.35, y + 3.1, { bars: 3, cross: false, sill: null, glass: k % 2 ? M.glass : M.glassLit });
          if (!k) { G.slab(M.buff, a, b, -1, FH - 0.2, 2.55); G.window(a + 1.2, b - 1.2, 1, 2.8, { bars: 2, cross: false, o: 2.6 }); }
          if (k && k < 7) { G.slab(M.conc, a, b, y - 0.25, y, 2.7); if (k < 6) { G.rect(M.rail, a + 0.35, b - 0.35, y + 1.0, y + 1.08, 2.62); for (let u = a + 0.5; u < b - 0.4; u += 0.45) G.rect(M.rail, u, u + 0.05, y, y + 1.0, 2.62); } }
        }
        G.slab(M.buff, a, b, 24.3, 25.3, 2.7, 2.45);
      }
      G.slab(M.conc, 0, G.len, H - 0.5, H, 0.3);
    }
    for (const G of [e, w]) { for (let i = 0; i < 4; i++) for (let k = 0; k < 7; k++) { const c = (i + 0.5) * G.len / 4; G.window(c - 0.9, c + 0.9, 1.1 + k * FH, 3.1 + k * FH, { bars: 1, cross: false }); } for (let k = 1; k < 7; k++) G.slab(M.conc, 0, G.len, k * FH - 0.12, k * FH + 0.12, 0.05); }
    const y = 28.32; box(M.plant, -104.8, -100.8, -7.4, 2.4, y, 33.2, M.roof); fan(-103.6, -6, 33.25, 0.7); fan(-102, -6, 33.25, 0.7);
    for (const [x, z] of [[-110, -3], [-107.6, 5.6], [-96, -6.4], [-94.4, -1.6], [-91, 3], [-88.6, -7], [-85, 4], [-82.6, 1.6], [-80.4, -6.6], [-79, 4.6], [-98, 6.4]]) box(M.plant, x, x + 1.5, z, z + 1.3, y, y + 0.95);
  }

  /* ---- 811-823 W Superior: six townhouses ---- */
  {
    const xs = [-118, -110.8, -103.6, -96.5, -89.4, -82, -75.6], brick = [M.brickB, M.red, M.brickC, M.brickB, M.red, M.brickC], roofs = [M.shingleA, M.shingleB, M.shingleA, M.shingleA, M.shingleB, M.shingleB];
    for (let i = 0; i < 6; i++) {
      const a = xs[i], b = xs[i + 1], m = brick[i], zf = 32.3, zr = 40.6, zb = 52.3, H = 14.3, RD = 17.1;
      const f = face([b, zf], [a, zf]), r = face([a, zb], [b, zb]), L = b - a;
      f.rect(m, 0, L, -1, H); r.rect(m, 0, L, -1, H + 1); r.slab(M.conc, 0, L, H + 1, H + 1.12, 0.08, -0.25);
      for (const x of [a, b]) { const G = [[x, zf], [x, zr], [x, zb]]; quad(m, at(...[x, -1, zf]), at(x, -1, zb), at(x, H + 1, zb), at(x, H, zf)); tri(m, at(x, H, zf), at(x, H, zr), at(x, RD, zr)); quad(m, at(x, H, zr), at(x, H + 1, zb), at(x, H + 1, zr + 0.4), at(x, RD, zr)); }
      quad(roofs[i], at(a, H - 0.1, zf - 0.35), at(b, H - 0.1, zf - 0.35), at(b, RD, zr), at(a, RD, zr)); face([a, zr], [b, zr]).rect(m, 0, L, H, RD);
      face([a, zr], [b, zr]).window(L * 0.55, L * 0.9, H + 0.2, H + 2.4, { bars: 1, cross: false, sill: null });
      const sx = a + L * 0.5, sl = (z) => H - 0.1 + (RD - H + 0.1) * (z - zf + 0.35) / (zr - zf + 0.35) + 0.06; quad(M.glass, at(sx - 0.5, sl(35.6), 35.6), at(sx + 0.5, sl(35.6), 35.6), at(sx + 0.5, sl(37), 37), at(sx - 0.5, sl(37), 37));
      top(i % 2 ? M.deck : M.roofGrey, [[a, zr], [b, zr], [b, zb], [a, zb]], H);
      box(i % 2 ? M.conc : M.brickC, a + L * 0.45, b - 0.6, 45.4, 48.6, H, 16.6, M.roof); box(M.plant, a + 1, a + 2.1, 49.4, 50.4, H, H + 1);
      // the front: a door and steps, a limestone base, two windows a floor; the back: garage door, balconies
      f.slab(M.lime, 0, L, -1, 1.1, 0.12); f.slab(M.lime, 0, L, H - 0.45, H - 0.1, 0.25); f.slab(m, 0, 0.35, -1, H, 0.2); f.slab(M.lime, L * 0.62, L * 0.92, 0, 1.2, 1.5); f.rect(M.frame, L * 0.68, L * 0.86, 1.2, 3.6, 0.04);
      for (let k = 0; k < 4; k++) { if (k) f.window(L * 0.66, L * 0.88, 1.9 + k * 3.25, 3.9 + k * 3.25, { bars: 0 }); f.window(L * 0.16, L * 0.52, 1.7 + k * 3.25, 3.9 + k * 3.25, { bars: 1, hood: M.lime }); }
      r.rect(M.conc, L * 0.18, L * 0.82, 0, 2.6, 0.04);
      for (let k = 1; k < 4; k++) { const y = 0.4 + k * 3.3; r.window(L * 0.2, L * 0.8, y + 0.2, y + 2.5, { bars: 2, cross: false, sill: null }); r.slab(M.deck, L * 0.12, L * 0.88, y - 0.2, y, 1.7); r.rect(M.rail, L * 0.12, L * 0.88, y + 0.95, y + 1.05, 1.66); for (let u = L * 0.12; u < L * 0.88; u += 0.5) r.rect(M.rail, u, u + 0.05, y, y + 1, 1.66); }
    }
  }

  /* ---- 681-695 N Green: the hall ---- */
  {
    const x0 = -117.6, x1 = -40.3, zN = 83.7, zS = 116.9, zC = 100, y = (z) => 4.5 + 3.3 * (1 - ((z - zC) / 16.7) ** 2), N = 12;
    const Z = Array.from({ length: N + 1 }, (_, i) => zN + (zS - zN) * i / N);
    for (let i = 0; i < N; i++) {
      const a = Z[i], b = Z[i + 1]; quad(M.roof, at(x0 + 0.4, y(a), a), at(x1 - 0.4, y(a), a), at(x1 - 0.4, y(b), b), at(x0 + 0.4, y(b), b));
      for (const x of [x0, x1]) { const d = x === x0 ? 0.4 : -0.4; quad(M.board, at(x, -1, a), at(x, -1, b), at(x, y(b) + 0.45, b), at(x, y(a) + 0.45, a)); quad(M.metal, at(x, y(a) + 0.46, a), at(x, y(b) + 0.46, b), at(x + d, y(b) + 0.46, b), at(x + d, y(a) + 0.46, a)); quad(M.board, at(x + d, y(a), a), at(x + d, y(b), b), at(x + d, y(b) + 0.46, b), at(x + d, y(a) + 0.46, a)); }
    }
    // the horizontal boards on Halsted and Green
    for (const F of [face([x1, zS], [x1, zN]), face([x0, zN], [x0, zS])]) for (let h = 0.45; h < 4.4; h += 0.45) F.rect(M.boardLine, 0, F.len, h, h + 0.05, 0.02);
    for (const F of [face([x0, zS], [x1, zS]), face([x1, zN], [x0, zN])]) { F.rect(M.common, 0, F.len, -1, 4.6); F.slab(M.metal, 0, F.len, 4.45, 4.65, 0.2); const n = 12, B = F.len / n; for (let i = 0; i <= n; i++) F.slab(M.common, Math.max(0, i * B - 0.3), Math.min(F.len, i * B + 0.3), -1, 4.45, 0.18); for (let i = 0; i < n; i++) if (i % 4 === 2) F.rect(M.metal, i * B + 1.4, (i + 1) * B - 1.4, 0, 3.4, 0.04); else F.window(i * B + 1.5, (i + 1) * B - 1.5, 2.2, 3.7, { bars: 3, cross: false }); }
    // the ridge skylight and the vents
    const a = -106.6, b = -51.4; for (const d of [-1.3, 1.3]) { quad(M.glass, at(a, y(zC) + 0.25, zC + d), at(b, y(zC) + 0.25, zC + d), at(b, y(zC) + 1, zC), at(a, y(zC) + 1, zC)); quad(M.metal, at(a, y(zC) - 0.1, zC + d), at(b, y(zC) - 0.1, zC + d), at(b, y(zC) + 0.25, zC + d), at(a, y(zC) + 0.25, zC + d)); }
    for (let x = a; x <= b; x += 2.3) for (const d of [-1.3, 1.3]) quad(M.metal, at(x, y(zC) + 0.28, zC + d), at(x + 0.12, y(zC) + 0.28, zC + d), at(x + 0.12, y(zC) + 1.03, zC), at(x, y(zC) + 1.03, zC));
    for (const [x, z] of [[-50, 88.6], [-46.6, 93.2], [-50, 96.4], [-46, 98.4], [-50.6, 104.4], [-46.4, 106.4], [-70, 109.6], [-84.6, 90.4]]) box(M.plant, x, x + 1.4, z, z + 1.2, y(z) - 0.2, y(z) + 0.7);
  }

  const group = new THREE.Group(); group.name = "halsted-lofts";
  for (const [m, v] of geo) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); const mesh = new THREE.Mesh(g, m); mesh.name = m.name; group.add(mesh); }
  if (sign) group.add(sign);
  group.userData.triangles = [...geo.values()].reduce((s, v) => s + v.length / 9, 0);
  return group;
}
