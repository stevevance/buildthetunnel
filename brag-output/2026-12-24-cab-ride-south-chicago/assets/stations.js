/*
 * The seven island stops from Stony Island to 87th St, each as it stands: which end has the brick house, the ramp and the stairs, how
 * long its canopies are and where. Outlines, stairs, ramps and railings: OpenStreetMap; roof colors: Cook County aerial, 2025; brick,
 * windows, porch and railings: Commons photos of Windsor Park, 83rd and 87th St (refs/SOURCES.md), and the same house assumed at the
 * others. Heights are judged from the photos. 67th St (proposed) gets railings and riders only; 93rd St is terminal.js.
 *
 * d: metres along the southbound track; s: metres to its right (the platform is at s < 0); heights are above the platform.
 */
const STOPS = {
  "Stony Island": { name: "Stony Island", canopies: [[1843.4, 1851.9], [1878.7, 1931.7]], houses: [[1931.7, 1950.6]], ramp: [[1950.6, -3.75], [1957.6, -4.4], [1987.2, -4.5]],
    stairs: { at: 1815, out: -1, s: -3.7, half: 1.25, walk: [[1787, -3.6, 1.25], [1751, -3.0, 0.98]] },
    roof: 0x2f5d50, trim: 0x3a6b58, brick: 0x9a5b45, band: 0xc9bda6, rail: 0x2f5a49, bars: "picket" },
  "Bryn Mawr": { name: "Bryn Mawr", canopies: [[2686.3, 2694.8], [2714.2, 2767.1]], houses: [[2767.1, 2786]], ramp: [[2786, -3.75], [2791.9, -3.3], [2820.8, -3.3]],
    stairs: { at: 2678.4, out: -1, s: -3.72, half: 1.25, walk: [[2671.2, -3.72, 1.25]] },
    roof: 0x84453a, trim: 0x7a2f2a, brick: 0x8f5443, band: 0xc4b59e, rail: 0x7a2f2a, bars: "panel" },
  "South Shore": { name: "South Shore", canopies: [[3701.2, 3717.2], [3750.9, 3775.3], [3802.1, 3818.2]], houses: [[3701.2, 3683.9], [3818.2, 3835.7]], ramp: [[3682.1, -5.0], [3675.2, -5.0], [3665.6, -5.45], [3658.6, -5.4]], rampHalf: 0.68,
    landings: [{ at: 3683.9, to: 3682, out: -1 }, { at: 3835.7, to: 3837.8, out: 1 }],
    stairs2: [{ at: 3682, out: -1, s: -3.4, half: 0.75 }, { at: 3837.8, out: 1, s: -3.6, half: 1.25, walk: [[3844.2, -3.5, 1.25]] }],
    roof: 0xb0573f, trim: 0x93382c, brick: 0xa2604a, band: 0xcdc0a9, rail: 0x93382c, bars: "panel" },
  "Windsor Park": { name: "Windsor Park", canopies: [[4640.7, 4693.5], [4720.3, 4728.9]], houses: [[4640.7, 4621.7]], ramp: [[4621.7, -3.75], [4585.3, -3.35]],
    stairs: { at: 4757.4, out: 1, s: -3.95, half: 1.25, walk: [[4811.9, -3.95, 1.25], [4822, -3.9, 1.25]] },
    roof: 0x2c5c4b, trim: 0x44806a, brick: 0xb0704f, band: 0xb9b2a4, rail: 0x2c5f49, bars: "picket", panels: true },
  "79th (Cheltenham)": { name: "79th Street (Cheltenham)", canopies: [[5444.7, 5453], [5480.1, 5532.7]], houses: [[5532.7, 5552.1]], ramp: [[5552.1, -3.45], [5558.6, -3.05], [5587.7, -3.1]],
    stairs: { at: 5416.2, out: -1, s: -3.25, half: 1.12, walk: [[5358.5, -3.42, 1.12]] },
    roof: 0x5a6d97, trim: 0x47587e, brick: 0x9c5a45, band: 0xc9bda6, rail: 0x3d4c70, bars: "picket" },
  "83rd": { name: "83rd Street", canopies: [[6268.4, 6276.9], [6303.7, 6356.6]], houses: [[6356.6, 6375.6]], ramp: [[6375.6, -3.95], [6382.8, -4.55], [6411.3, -4.4]],
    roof: 0x8e4038, trim: 0x93302c, brick: 0x8a5a4c, band: 0xc9b9a0, rail: 0xa23b3a, bars: "panel" },
  "87th": { name: "87th Street", canopies: [[7139.8, 7148.2], [7175, 7227.5]], houses: [[7227.5, 7247]], ramp: [[7247, -3.6], [7250.3, -2.95], [7267.1, -3.1], [7282.9, -3.2]],
    roof: 0x36695a, trim: 0x39483f, brick: 0xa9614a, band: 0xcfc2ab, rail: 0x44534b, bars: "panel" },
};
const G = -1.4;                                                    // the street, below the platform (its top is 1.22 m over the rails, the rails 0.2 m over the street)
const W = 1.78, EAVE = 2.75, RIDGE = 3.62;                         // the canopies: half width at most, edge and ridge
/* where a pole between the tracks would stand in a ramp, a stair or a house (for the overhead's poles) */
export const STATION_KEEP_CLEAR = Object.values(STOPS).flatMap((s) => { const r = s.ramp.map((p) => p[0]), a = [[Math.min(...r) - 0.5, Math.max(...r) + 0.5], ...s.houses.map((h) => [Math.min(...h), Math.max(...h)])]; for (const t of [s.stairs, ...(s.stairs2 || [])]) if (t) { const e = t.walk ? t.walk[t.walk.length - 1][0] : t.at + t.out * 3; a.push([Math.min(t.at, e), Math.max(t.at, e)]); } return a; });

// someone sitting on a bench: the kit's wheelchair user without the chair, lowered to it
const CHAIR = new Set([0x2a4d8f, 0xb8bcc0, 0x8d9296, 0x1c1e20]);
export const sitting = (THREE, kit, k) => { const g = kit.wheelchairUser(k), o = new THREE.Group(); for (const m of [...g.children]) if (m.isMesh && CHAIR.has(m.material.color.getHex())) g.remove(m); g.position.y = -0.07; o.add(g); return o; };

export function buildStations({ THREE, scene, lit, batch, add, SB, OUR, gap, PLAT, stations, poles, peopleKit, hash, at63 }) {
  const con = batch(), steel = batch(), roof = batch(), brick = batch(), glass = batch(), signs = [], mids = new Map();
  const P = (d, s, y) => SB.at(d, s, PLAT + y), mid = (d) => { const k = Math.round(d * 2); if (!mids.has(k)) mids.set(k, gap(d).side / 2); return mids.get(k); }, M = (d, m, y) => P(d, mid(d) + m, y);
  // how far from the middle a roof (2.03 m from either track's middle), a post and a person (short of the yellow line) may reach
  const room = (a, b = a) => Math.min(...[a, (a + b) / 2, b].map((d) => -mid(d))) - 2.03, stand = (d) => -mid(d) - 1.62 - 0.6 - 0.32, postAt = (d) => Math.min(0.85, stand(d) - 0.38);
  const box = (b, d, s, y, hl, hh, hw, under) => { const p = P(d, s, y), t = SB.dir(d); b.box(p[0], p[1], p[2], hl, hh, hw, t[0], t[2], under); };
  const span = (b, d0, d1, s, y0, y1, hw, under) => box(b, (d0 + d1) / 2, s, (y0 + y1) / 2, Math.abs(d1 - d0) / 2, (y1 - y0) / 2, hw, under);

  /* a railing through points [d, s, y]: posts, three rails, and pickets or a panel of thin bars */
  /* (Steven, 2026-12-27: stops with stairs at the platform's end have 93rd St's railing, blue with pickets; all of these do, for one look along the line) */
  const railing = (pts, was, looked, bay = 1.5) => {
    const color = 0x2f5fa8, bars = "picket";
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = [pts[i], pts[i + 1]], at = (u, h) => P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u + h), l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / bay));
      steel.paint(color); for (let k = i ? 1 : 0; k <= n; k++) steel.rod(at(k / n, -0.12), at(k / n, 1.07), 0.032);
      const seg = Math.max(1, Math.round(l / 6)); for (let k = 0; k < seg; k++) for (const [h, r] of [[1.07, 0.03], [0.95, 0.018], [0.13, 0.018]]) steel.rod(at(k / seg, h), at((k + 1) / seg, h), r);
      if (bars === "picket") { const m = Math.round(l / 0.17); for (let k = 0; k < m; k++) steel.rod(at((k + 0.5) / m, 0.13), at((k + 0.5) / m, 0.95), 0.009); }
      if (bars === "panel") { steel.paint(color, 0.85); for (let k = 0; k < n; k++) for (let j = 0; j < 7; j++) { const e = 0.08 / l; steel.rod(at(k / n + e, 0.2 + j * 0.108), at((k + 1) / n - e, 0.2 + j * 0.108), 0.012); } }
    }
  };
  /* a walk through points [d, s, y, half]: its top, its edges, and its walls down to the street */
  const walk = (pts, color = 0xb9b4aa) => {
    for (let i = 0; i + 1 < pts.length; i++) { const l = Math.abs(pts[i + 1][0] - pts[i][0]), n = Math.max(1, Math.round(l / 6)), at = (k) => pts[i].map((v, j) => v + (pts[i + 1][j] - v) * k / n);
      for (let k = 0; k < n; k++) { const a = at(k), b = at(k + 1), E = (q, f, y) => P(q[0], q[1] + f * q[3], y);
        con.paint(color, 0.95 + 0.08 * hash(a[0])); con.quad(E(a, -1, a[2]), E(a, 1, a[2]), E(b, 1, b[2]), E(b, -1, b[2])); con.paint(0xa39e94, 0.94 + 0.08 * hash(b[0])); for (const f of [-1, 1]) con.quad(E(a, f, a[2]), E(b, f, b[2]), E(b, f, G - 0.2), E(a, f, G - 0.2)); } }
    for (const q of [pts[0], pts[pts.length - 1]]) if (q[2] > G + 0.05) con.quad(P(q[0], q[1] - q[3], q[2]), P(q[0], q[1] + q[3], q[2]), P(q[0], q[1] + q[3], G - 0.2), P(q[0], q[1] - q[3], G - 0.2));
  };
  const sides = (pts, f, inset = 0.06) => pts.map(([d, s, y, h]) => [d, s + f * (h - inset), y]);
  /* stairs down from the platform's height, a railing each side, and the walk they come down to */
  const stairs = (t, c) => {
    const n = 8, foot = t.walk ? G + 0.3 : G + 0.03, rise = -foot / n, run = 0.29, s = t.s;
    for (let i = 0; i < n; i++) { const d0 = t.at + t.out * i * run; con.paint(0xc0bbb0, i % 2 ? 1 : 0.94); if (i) span(con, d0 - t.out * run, d0, s, G - 0.2, -i * rise, t.half); }
    const end = t.at + t.out * (n - 1) * run;
    for (const f of [-1, 1]) { const e = s + f * (t.half - 0.06); railing([[t.at, e, 0], [end, e, foot + 0.02], [end + t.out * 0.35, e, foot]], c.rail, "none", 1.1); }
    if (t.walk) { const pts = [[end, s, foot, t.half], ...t.walk.map(([d, a, h], i) => [d, a, foot + (G + 0.04 - foot) * (Math.abs(d - end) / Math.abs(t.walk[t.walk.length - 1][0] - end)), h])]; walk(pts); for (const f of [-1, 1]) { const r = sides(pts, f); r[0][0] += t.out * 0.35; railing(r, c.rail, c.bars === "picket" && Math.abs(pts[pts.length - 1][0] - end) < 12 ? "picket" : "none", 2); } }
    return end;
  };
  /* a gabled roof on pairs of posts (or, over a house, on its walls) */
  const gable = (d0, d1, c, { w = W, eave = EAVE, ridge = RIDGE, posts = true, step = 2.65, mesh = false } = {}) => {
    const a = Math.min(d0, d1), b = Math.max(d0, d1); w = Math.min(w, room(a, b)); const n = Math.max(1, Math.round((b - a) / step)), e = (b - a) / n, Y = (m) => ridge + (eave - ridge) * Math.abs(m) / w, out = [];
    for (let i = 0; i < n; i++) { const p = a + i * e, q = p + e; for (const f of [-1, 1]) {
      roof.paint(c.roof, 0.96 + 0.08 * hash(p * 1.3)); roof.quad(M(p, f * w, eave + 0.09), M(q, f * w, eave + 0.09), M(q, 0, ridge + 0.09), M(p, 0, ridge + 0.09));
      roof.paint(0xd9d5ca); roof.quad(M(p, f * w, eave), M(q, f * w, eave), M(q, 0, ridge), M(p, 0, ridge));
      steel.paint(c.trim); steel.quad(M(p, f * w, eave - 0.12), M(q, f * w, eave - 0.12), M(q, f * w, eave + 0.1), M(p, f * w, eave + 0.1));
      if (posts) { steel.rod(M(p, 0, ridge - 0.07), M(p, f * w, eave - 0.05), 0.05); steel.rod(M(p, f * w * 0.55, Y(w * 0.55) - 0.05), M(q, f * w * 0.55, Y(w * 0.55) - 0.05), 0.035); } } }
    for (const d of [a, b]) for (const f of [-1, 1]) { steel.paint(c.trim); steel.quad(M(d, 0, ridge + 0.12), M(d, f * w, eave + 0.12), M(d, f * w, eave - 0.12), M(d, 0, ridge - 0.14)); if (mesh) { steel.paint(c.trim, 0.55); steel.quad(M(d, 0, ridge - 0.1), M(d, f * w, eave - 0.1), M(d, f * w, eave - 0.14), M(d, 0, eave - 0.14)); } }
    if (posts) { const m = Math.max(1, Math.round((b - a - 0.8) / 5.2)); for (let i = 0; i <= m; i++) { const d = a + 0.4 + (b - a - 0.8) * i / m; out.push(d); steel.paint(c.trim); for (const f of [-1, 1]) { const x = mid(d), q = postAt(d), e2 = w - 0.25; box(steel, d, x + f * q, Y(q) / 2, 0.07, Y(q) / 2, 0.07); steel.rod(M(d, f * q, 2.25), M(d, f * e2, Y(e2) - 0.05), 0.035); } steel.rod(M(d, -w + 0.1, EAVE - 0.03), M(d, w - 0.1, EAVE - 0.03), 0.04); }
      for (let d = a + 2.6; d < b - 1; d += 5.2) { glass.paint(0xfff6df); box(glass, d, mid(d), ridge - 0.22, 0.6, 0.04, 0.08, true); } }
    return out;
  };
  /* the brick house: a low part under the canopy's own roof line, a taller block, and a gabled porch over the doors to the ramp */
  const house = (inner, outer, c) => {
    const f = Math.sign(outer - inner), L = Math.abs(outer - inner), D = (q) => inner + f * q, x = mid(D(L / 2)), H = Math.min(1.5, room(inner, outer) - 0.14), q1 = L - 5, q2 = L - 2.3, sill = 0.72, top = 2.42;
    brick.paint(c.brick); span(brick, D(0), D(q1), x, G - 0.2, EAVE + 0.05, H); span(brick, D(q1), D(q2), x, G - 0.2, 4.0, H + 0.05);
    con.paint(c.band); span(con, D(0), D(q1), x, top + 0.03, EAVE - 0.02, H + 0.025); span(con, D(q1), D(q2), x, 3.86, 4.05, H + 0.08); span(con, D(q1), D(q2), x, top + 0.05, top + 0.22, H + 0.07); span(con, D(0), D(q2), x, G - 0.2, G + 0.16, H + 0.07);
    const n = 4, w = q1 / n; if (c.panels) { con.paint(c.band); span(con, D(0), D(q1), x, sill - 0.12, sill + 0.02, H + 0.03); }
    for (let i = 0; i <= n; i++) { con.paint(c.band); const q = Math.min(Math.max(i * w, 0.12), q1 - 0.12); if (!c.panels) for (const o of i > 0 && i < n ? [-0.42, 0.42] : [0]) span(con, D(q + o - 0.09), D(q + o + 0.09), x, G, EAVE - 0.02, H + 0.02); else span(con, D(Math.max(q - 0.75, 0)), D(Math.min(q + 0.75, q1)), x, G, sill - 0.12, H + 0.02);
      if (i === n) break; const m = D((i + 0.5) * w); con.paint(c.band); span(con, m - 0.62, m + 0.62, x, sill - 0.12, sill, H + 0.06); steel.paint(c.trim, 0.8); span(steel, m - 0.55, m + 0.55, x, sill, top, H + 0.03); glass.paint(0x27343c); for (const [u, v] of [[-0.25, 0], [0.25, 0]]) { span(glass, m + u - 0.21, m + u + 0.21, x, sill + 0.06, 1.72, H + 0.045); span(glass, m + u - 0.21, m + u + 0.21, x, 1.8, top - 0.06, H + 0.045); } }
    { const m = D((q1 + q2) / 2 + 0.35); steel.paint(c.trim, 0.8); span(steel, m - 0.3, m + 0.3, x, sill, top, H + 0.08); glass.paint(0x27343c); span(glass, m - 0.24, m + 0.24, x, sill + 0.06, top - 0.06, H + 0.095); }
    gable(D(0), D(q1), c, { w: 1.75, posts: false }); gable(D(q1) - f * 0.12, D(q2) + f * 0.12, c, { w: 1.72, eave: 4.05, ridge: 4.98, posts: false, step: 9 });
    for (const [q, o] of [[q1, -1], [q2, 1]]) { const T = (k, w, y0, y1) => [M(D(q) + f * o * k, -w, y0), M(D(q) + f * o * k, w, y0), M(D(q) + f * o * k, 0, y1)]; steel.paint(c.trim, 0.9); steel.tri(...T(0.05, H + 0.1, 4.03, 4.92)); glass.paint(0x33525c); glass.tri(...T(0.08, H - 0.32, 4.16, 4.76)); }
    // the doors: to the platform, and to the porch
    for (const [q, o] of [[0, -1], [q2, 1]]) { const d = D(q) + f * o * 0.03; steel.paint(c.trim, 0.85); box(steel, d, x, 1.28, 0.04, 1.28, 0.98); glass.paint(0x2c3b44); for (const k of [-0.46, 0.46]) { box(glass, d + f * o * 0.02, x + k, 1.12, 0.04, 0.92, 0.36); box(glass, d + f * o * 0.02, x + k, 2.3, 0.04, 0.17, 0.38); } }
    con.paint(0xaaa59b); span(con, D(q2), D(L), x, G - 0.2, 0, H + 0.1); steel.paint(c.trim); for (const q of [q2 + 0.12, L - 0.1]) for (const s of [0.05 - H, H - 0.05]) box(steel, D(q), x + s, EAVE / 2, 0.075, EAVE / 2, 0.075);
    gable(D(q2), D(L) + f * 0.25, c, { w: 1.78, eave: EAVE, ridge: 3.72, posts: false, step: 9, mesh: true }); for (const s of [0.05 - H, H - 0.05]) railing([[D(q2 + 0.15), x + s, 0], [D(L - 0.12), x + s, 0]], c.rail, c.bars, 1.1);
    steel.paint(0x565b5c); box(steel, D(L) + f * 0.36, x, 3.12, 0.1, 0.09, 0.2, true);
    signs.push({ text: c.name, w: Math.min(2.5, 2 * H - 0.2), h: 0.34, d: D(L) + f * 0.29, s: x, y: 2.62, along: f }); for (const s of [-1, 1]) signs.push({ text: c.name, w: 1.9, h: 0.36, d: D((q1 + q2) / 2), s: x + s * (H + 0.1), y: 3.3, side: s });
    return x;
  };
  const lamp = (d, s, y) => { steel.paint(0x35322f); steel.rod(P(d, s, y), P(d, s, 4.6), 0.055); box(steel, d, s, 4.6, 0.32, 0.035, 0.035, true); for (const o of [-0.42, 0.42]) { steel.paint(0x35322f); box(steel, d + o, s, 4.62, 0.2, 0.07, 0.15, true); glass.paint(0xfbf4e0); box(glass, d + o, s, 4.545, 0.16, 0.012, 0.11, true); } };

  /* ---- riders: a few people, each used at many stops ---- */
  const kit = peopleKit({ THREE, fine: true }), LOOKS = [["commuter", 311], ["student", 318], ["nurse", 326], ["trades", 333], ["elder", 341], ["dress", 352], ["commuter", 364]];
  const bodies = [...LOOKS.map(([k, n]) => kit.bake([kit.person(k, n)])), kit.bake([sitting(THREE, kit, 405)]), kit.bake([sitting(THREE, kit, 419)])], STAND = LOOKS.length;
  const strollers = [["commuter", 507], ["student", 521]].map(([k, n]) => { const mesh = kit.walking((gait) => kit.person(k, n, { gait }), kit.tallOf(k, n)); return { mesh, tall: kit.tallOf(k, n) }; });
  // fewer triangles: vertices of one color within 2 cm (1.4 cm in the head) become one; coarser than that and layers of clothes show through each other
  for (const { geometry: g } of [...bodies, ...strollers.map((w) => w.mesh)]) {
    const V = g.attributes.position, C = g.attributes.color, I = g.index, first = new Map(), out = [], seen = new Set();
    const to = (i) => { const y = V.getY(i), e = y > 1.38 ? 0.014 : 0.02, k = [V.getX(i) / e, y / e, V.getZ(i) / e].map(Math.round).join() + "," + [C.getX(i), C.getY(i), C.getZ(i)].map((v) => v.toFixed(3)).join(); if (!first.has(k)) first.set(k, i); return first.get(k); };
    for (let i = 0; i < I.count; i += 3) { const t = [to(I.getX(i)), to(I.getX(i + 1)), to(I.getX(i + 2))], k = [...t].sort().join(); if (t[0] === t[1] || t[1] === t[2] || t[0] === t[2] || seen.has(k)) continue; seen.add(k); out.push(...t); }
    g.setIndex(out);
  }
  const groups = [], walkers = [];
  /* As in the Rogers Park film, those waiting for our train board it: the picture dissolves and they're gone 0.65 s before the closing
     alarm (Steven, 2026-12-26), which sounds 1.2 s before the train leaves (tools/place-audio.mjs); the doors close 0.5 s before (dash.js). Those on 67th St's east platform wait for the other way and stay. */
  const BOARDED = 0.6, mid0 = (s) => s.leave - 2.15;               // (seconds the dissolve takes, and its middle)
  const place = (s, list, boards = true) => { if (!list.length) return null;                                      // list: [body, d, s, height, turn from the line's direction]
    const g = new THREE.Group(), by = new Map(), o = new THREE.Object3D(); for (const r of list) { if (!by.has(r[0])) by.set(r[0], []); by.get(r[0]).push(r); }
    const at = []; for (const [k, l] of by) { const I = new THREE.InstancedMesh(bodies[k].geometry, bodies[k].material, l.length); l.forEach(([, d, x, y, turn], i) => { const p = P(d, x, y), t = SB.dir(d); o.position.set(...p); o.rotation.set(0, Math.atan2(t[0], t[2]) + turn, 0); o.updateMatrix(); I.setMatrixAt(i, o.matrix); at.push(p); }); I.castShadow = true; I.computeBoundingSphere(); I.userData.people = l.map(([, d, x, y]) => P(d, x, y)); g.add(I); }
    scene.add(g); groups.push({ g, s: boards ? s : null, c: s.p0 === undefined ? at[0] : SB.at((s.p0 + s.p1) / 2) }); return g;
  };
  const walker = (s, k, path, off = null, wait = 9) => { const src = strollers[k % 2], m = new THREE.Mesh(src.mesh.geometry, src.mesh.material); m.updateMorphTargets(); m.castShadow = true; scene.add(m); walkers.push({ s, m, path, off, wait, cycle: 1.2 * src.tall, tall: 1 }); };

  const RIGHT = -Math.PI / 2, LEFT = Math.PI / 2;                   // a turn from facing down the line to facing our track, or the other one
  /* 63rd St, in the opening shot: those beside our track board, the rest wait for other trains (the model's own places: station-63rd.js) */
  if (at63) at63.islands.forEach(([z0, z1], i) => {
    const [c0] = at63.canopy(i), board = [], stay = [], had = [];
    for (let n = 0, j = 0; n < 200 && j < 16; n++) { const z = z0 + 5 + (z1 - z0 - 14) * hash(n * 3.3 + i * 41), e = hash(n * 7.1 + i) < 0.55 ? 1 : 0, k = e ? 0.86 - 0.16 * hash(n * 1.7) : 0.14 + 0.16 * hash(n * 1.7); if (had.some((q) => Math.abs(q[0] - z) < 1.1 && Math.abs(q[1] - k) < 0.4)) continue;
      had.push([z, k]); const [x, w] = at63.place(i, z, k), q = SB.near(x, w), [ex, ez] = at63.place(i, z, e), near = Math.abs(OUR.near(ex, ez).side) < 2.4; (near ? board : stay).push([(j * 3 + i) % STAND, q.d, q.side, 0.03, ((e ? 1 : -1) > 0 ? LEFT : RIGHT) + (hash(n) - 0.5) * 1.1]); j++; }
    place(stations[0], board); place(stations[0], stay, false);
  });
  for (const s of stations) {
    if (!s.side) continue; const g0 = s.p0, g1 = s.p1;
    if (s.name === "67th") {
      s.sides.forEach(([l, r], j) => { const m = (l + r) / 2, list = []; for (const d of [g0 + 0.12, g1 - 0.12]) railing([[d, l + 0.3, 0], [d, r - 0.3, 0]], 0x4d6b7c, "picket", 1.1);
        for (let d = g0 + 14, i = 0; d < g1 - 8; d += 24, i++) { const h = (n) => hash(d * 1.7 + j * 31 + n); const q = h(2) < 0.5 ? 1 : -1; list.push([STAND + (i + j) % 2, d + 0.9 * (h(1) - 0.5), m + q * 0.42, 0.03, q > 0 ? RIGHT : LEFT]);
          for (const [k, o] of [[0, 6.2], [1, 8.4], [2, 12.6], [3, 16]]) if (d + o < g1 - 1.5 && h(k + 5) < 0.75 && !(d + o > g0 + 24.5 && d + o < g0 + 27.6) && !(d + o > g1 - 13.6 && d + o < g1 - 10.4)) { const e = h(k + 9) < 0.5 ? -1 : 1; list.push([(i * 4 + k + j * 3) % STAND, d + o, m + e * (0.45 + 0.75 * h(k + 13)), 0, (e > 0 ? RIGHT : LEFT) + (h(k + 17) - 0.5)]); } }
        place(s, list, j === 0);
      });
      continue;
    }
    const c = { ...STOPS[s.name] }; if (!c.name) continue; for (const [k, sat] of [["roof", 0.62], ["trim", 0.62], ["rail", 0.7], ["brick", 0.72]]) { const h = {}, C = new THREE.Color(c[k]); C.getHSL(h); c[k] = C.setHSL(h.h, h.s * sat, h.l * 1.04).getHex(); }   // (the sun and the film's grade bring color up)
    const L = (d) => mid(d) * 2 + 1.62, R = () => -1.62, list = [], busy = poles.filter((p) => p.k === "mid" && p.d > g0 && p.d < g1).map((p) => [p.d - 0.35, p.d + 0.35, 0.35]), posts = [];
    /* the platform's piers, and a dark wall set back behind them */
    for (let d = g0; d < g1 - 0.1; d += 4) { const e = Math.min(d + 4, g1); con.paint(0x55524d); for (const [a, b] of [[L(d) + 0.6, L(e) + 0.6], [R() - 0.6, R() - 0.6]]) con.quad(P(d, a, -0.3), P(e, b, -0.3), P(e, b, G - 0.2), P(d, a, G - 0.2)); }
    for (let d = g0 + 1; d < g1 - 0.5; d += 2.4) { con.paint(0xa8a398, 0.95 + 0.1 * hash(d)); for (const x of [L(d) + 0.36, R() - 0.36]) span(con, d - 0.16, d + 0.16, x, G - 0.2, -0.3, 0.26); }
    for (const d of [g0 + 0.1, g1 - 0.1]) { con.paint(0xa8a398); span(con, d - 0.1, d + 0.1, mid(d), G - 0.2, -0.004, -mid(d) - 1.63); }
    c.canopies.forEach(([a, b]) => posts.push(...gable(a, b, c)));
    c.houses.forEach(([a, b]) => house(a, b, c));
    /* the ends: a railing right across a closed one; beside the house or the stairs, a railing each side */
    const ends = [g0 + 0.13, g1 - 0.13].map((d) => { const near = c.houses.find((h) => Math.abs(h[0] - d) < 1), st = c.stairs && Math.abs(c.stairs.at - d) < 1 ? c.stairs : null, l = L(d) + 0.3, r = R() - 0.3, open = near ? [mid(d) - Math.min(1.5, room(...near) - 0.14), mid(d) + Math.min(1.5, room(...near) - 0.14)] : st ? [st.s - st.half, st.s + st.half] : null;
      if (!open) railing([[d, l, 0], [d, r, 0]], c.rail, c.bars, 1.1); else for (const [a, b] of [[l, open[0] + 0.03], [open[1] - 0.03, r]]) if (b - a > 0.15) railing([[d, a, 0], [d, b, 0]], c.rail, b - a > 0.5 ? c.bars : "none", 1.1); return !open; });
    for (const t of [c.stairs, ...(c.stairs2 || [])]) if (t) stairs(t, c);
    /* the ramp, from the porch down to the street */
    const half = c.rampHalf ?? 0.98, run = c.ramp.map((p, i, a) => a.slice(1, i + 1).reduce((l, q, k) => l + Math.abs(q[0] - a[k][0]), 0)), rl = run[run.length - 1], rp = c.ramp.map(([d, x], i) => [d, x, (G + 0.03) * run[i] / rl, half]);
    for (const z of c.landings || []) { const x = mid(z.at); walk([[z.at, x, 0, 1.6], [z.to, x - (z.out < 0 ? 0.35 : 0), 0, z.out < 0 ? 1.52 : 1.6]]); for (const q of [-1, 1]) railing([[z.at, x + q * 1.5, 0], [z.to, x - (z.out < 0 ? 0.35 : 0) + q * (z.out < 0 ? 1.46 : 1.5), 0]], c.rail, c.bars, 1.1); }
    walk(rp); for (const q of [-1, 1]) railing(sides(rp, q), c.rail, c.bars);
    for (let u = rl * 0.22; u < rl; u += rl * 0.42) { const i = Math.max(1, run.findIndex((v) => v >= u)), k = (u - run[i - 1]) / (run[i] - run[i - 1]), d = c.ramp[i - 1][0] + (c.ramp[i][0] - c.ramp[i - 1][0]) * k, x = c.ramp[i - 1][1] + (c.ramp[i][1] - c.ramp[i - 1][1]) * k; if (!c.rampHalf) lamp(d, x + (x < mid(d) ? 1 : -1) * (half + 0.14), G); }
    /* what stands down the middle: signs, benches, bins, lamps and wind screens, clear of the wires' poles and of each other */
    const roofed = (d) => c.canopies.some(([a, b]) => d > a - 0.4 && d < b + 0.4), spot = (d, half2, m) => { for (let k = 0; k < 24; k++) { const e = d + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.5; if (e - half2 < g0 + 2.6 || e + half2 > g1 - 2.6 || busy.some((b) => e + half2 + 0.5 > b[0] && e - half2 - 0.5 < b[1])) continue; busy.push([e - half2, e + half2, m]); return e; } return null; };
    const N = g1 - g0; for (const u of [0.2, 0.5, 0.8]) { const d = spot(g0 + N * u, 1.35, 0.1); if (d === null) continue; steel.paint(0x17191a); for (const o of [-1.24, 1.24]) steel.rod(M(d + o, 0, 0), M(d + o, 0, 2.15), 0.04); box(steel, d, mid(d), 1.9, 1.22, 0.23, 0.02, true); for (const q of [-1, 1]) signs.push({ text: c.name, w: 2.4, h: 0.42, d, s: mid(d) + q * 0.035, y: 1.9, side: q }); }
    let seats = 0; for (const u of [0.1, 0.3, 0.4, 0.62, 0.72, 0.9]) { const d = spot(g0 + N * u, 0.92, 0.85); if (d === null) continue; steel.paint(0x2f3436); box(steel, d, mid(d), 0.44, 0.9, 0.025, 0.42, true); box(steel, d, mid(d), 0.68, 0.9, 0.22, 0.025, true); for (const o of [-0.7, 0.7]) box(steel, d + o, mid(d), 0.21, 0.04, 0.21, 0.34);
      for (const [q, o] of [[1, -0.45], [1, 0.4], [-1, 0.1]]) if (hash(d * 3.7 + q + o) < 0.42) list.push([STAND + seats++ % 2, d + o, mid(d) + q * 0.27, 0, q > 0 ? RIGHT : LEFT]); }
    for (const u of [0.15, 0.55, 0.85]) { const d = spot(g0 + N * u, 0.62, 0.35); if (d === null) continue; steel.paint(0x1c62b8); box(steel, d - 0.31, mid(d), 0.46, 0.26, 0.46, 0.26, true); steel.paint(0x174f96); box(steel, d - 0.31, mid(d), 0.96, 0.28, 0.05, 0.28, true); steel.paint(0x3a4042); box(steel, d + 0.31, mid(d), 0.44, 0.24, 0.44, 0.24, true); }
    for (let d = g0 + 7; d < g1 - 5; d += 12) if (!roofed(d)) { const e = spot(d, 0.1, 0.1); if (e !== null && !roofed(e)) lamp(e, mid(e), 0); }
    for (const [a, b] of c.canopies) if (b - a > 14) for (const u of b - a > 40 ? [0.22, 0.7] : [0.5]) { const d = spot(a + (b - a) * u, 1.6, 0.08); if (d === null) continue; steel.paint(c.trim); for (const o of [-1.55, 0, 1.55]) box(steel, d + o, mid(d), 1.1, 0.04, 1.1, 0.04); for (const y of [0.18, 2.18]) box(steel, d, mid(d), y, 1.55, 0.03, 0.03, true); glass.paint(0x8fa4aa); box(glass, d, mid(d), 1.18, 1.52, 0.96, 0.012); }
    /* riders: standing clear of all that, of the posts, and of the yellow line */
    const lane = [g0 + 4 + (N - 34) * hash(s.p0), 0]; lane[1] = lane[0] + 26;
    for (let i = 0, n = 0; i < 90 && n < 9; i++) { const d = i % 3 ? g1 - 3 - 42 * hash(i * 2.3 + g0) : g0 + 3 + (N - 6) * hash(i * 5.1 + g0), q = hash(i * 3.7 + g0) < 0.62 ? 1 : -1, m = q * (0.12 + (stand(d) - 0.12) * hash(i * 7.9 + g0)), a = Math.abs(m), x = mid(d) + m;
      if (busy.some((b) => d > b[0] - 0.42 && d < b[1] + 0.42 && a < b[2] + 0.36) || posts.some((v) => Math.abs(v - d) < 0.45 && Math.abs(a - postAt(d)) < 0.42) || (m > 0.45 && d > lane[0] - 0.8 && d < lane[1] + 0.8) || list.some((v) => Math.hypot(v[1] - d, v[2] - x) < 0.85)) continue;
      list.push([(n * 3 + s.i) % STAND, d, x, 0, (q > 0 ? RIGHT : LEFT) + (hash(i * 1.9) - 0.5) * 1.3]); n++; }
    { const f = c.houses.some((h) => Math.abs(h[0] - g1) < 1) ? 1 : -1, d = (f > 0 ? g1 : g0) - f * 1.5; if (!list.some((v) => Math.hypot(v[1] - d, v[2] - mid(d) - stand(d)) < 0.8)) list.push([(s.i * 2 + 1) % STAND, d, mid(d) + stand(d), 0, RIGHT + 0.7 * f]); }      // one by the house's door
    place(s, list);
    // two walking: along the platform, and up the ramp
    const dir = hash(g0 * 3) < 0.5 ? 1 : -1; walker(s, s.i, (u) => { const d = dir > 0 ? lane[0] + u : lane[1] - u; return [d, mid(d) + stand(d), 0, dir]; });
    const up = (u) => { const v = Math.max(0.3, rl - 1.2 - u), i = Math.max(1, run.findIndex((q) => q >= v)), k = (v - run[i - 1]) / (run[i] - run[i - 1]), [a, b] = [rp[i - 1], rp[i]]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k, Math.sign(a[0] - b[0])]; };
    // ... who boards too; and once the doors have closed, someone who got off walks down it
    walker(s, s.i + 1, up, (u) => { const q = up(Math.max(rl - 1.5 - u, 0)); q[3] *= -1; return u < rl - 1.6 ? q : null; });
  }

  /* ---- signs ---- */
  const faces = new Map(), face = (text, w, h) => { const key = text + w + h; if (faces.has(key)) return faces.get(key); const c = document.createElement("canvas"); c.width = 1024; c.height = Math.round(1024 * h / w); const g = c.getContext("2d"); g.fillStyle = "#1b5fae"; g.fillRect(0, 0, c.width, c.height); g.fillStyle = "#fff"; g.font = "700 " + Math.round(c.height * 0.62) + "px Helvetica, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 512, c.height * 0.54, 960); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const f = { g: new THREE.PlaneGeometry(w, h), m: new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 }) }; faces.set(key, f); return f; };
  for (const z of signs) { const f = face(z.text, z.w, z.h), q = new THREE.Mesh(f.g, f.m), p = P(z.d, z.s, z.y), t = SB.dir(z.d), n = z.side ? [-t[2] * z.side, t[0] * z.side] : [t[0] * z.along, t[2] * z.along]; q.position.set(...p); q.rotation.y = Math.atan2(n[0], n[1]); scene.add(q); }
  const two = { side: THREE.DoubleSide };
  add(con.meshes(lit(two, "concrete")), true); add(brick.meshes(lit({}, "concrete")), true); add(steel.meshes(lit({ roughness: 0.6, ...two })), true); add(roof.meshes(lit({ roughness: 0.65, ...two })), true); add(glass.meshes(lit({ roughness: 0.15, metalness: 0.2, ...two })));

  /* the walkers' places at film time t; riders far from the camera aren't drawn */
  const swap = (t) => stations.find((s) => (s.side || s === stations[0]) && s.leave && Math.abs(t - mid0(s)) < BOARDED / 2);
  const move = (t, eye, force = null) => {
    const gone = (s) => force !== null && Math.abs(t - mid0(s)) <= BOARDED ? force : t >= mid0(s);
    for (const { g, s, c } of groups) g.visible = !(s && gone(s)) && Math.hypot(eye.x - c[0], eye.z - c[2]) < 420;
    for (const w of walkers) { const left = gone(w.s), u = left ? 1.25 * Math.max(t - mid0(w.s) + BOARDED, 0) : 1.25 * Math.min(Math.max(t - (w.s.arrive - w.wait), 0), 19.5), on = left ? w.off?.(u) : w.path(u); if (!on) { w.m.visible = false; continue; } const [d, x, y, f] = on, p = P(d, x, y), T = SB.dir(d); w.m.visible = Math.hypot(eye.x - p[0], eye.z - p[2]) < 300; if (!w.m.visible) continue;
      w.m.position.set(...p); w.m.rotation.y = Math.atan2(T[0] * f, T[2] * f); const q = u / w.cycle, k = (q - Math.floor(q)) * 8, i = Math.floor(k) % 8, e = k - Math.floor(k), v = w.m.morphTargetInfluences; v.fill(0); if (i) v[i - 1] += 1 - e; if ((i + 1) % 8) v[i] += e; }
  };
  // how far along the dissolve is at t, 0 to 1, or null when no stop is in one
  return { move, boarding: (t) => { const s = swap(t); return s ? (t - mid0(s)) / BOARDED + 0.5 : null; } };
}
