// The Grand Central (built as Alta Grand Central), 207 and 221 W Harrison St, Chicago: two 14-story apartment towers on a shared two-story base, with a
// pool deck between and south of them. Pappageorge Haymes for Wood Partners, built by Walsh, 2018-20. As in 2025.
//
// Own frame: u east, v south, metres from the plan's centre, turned 1.4 degrees. y = 0 is the Harrison St walk, 180.8 m NAVD88: no lift on a map at 180.8.
// MEASURED (2022 LiDAR to about 0.6 m in plan and 0.3 m in height; county aerials of 2020-2025): both towers' outlines, the slanted Wells St wall, the notch and
//   the cut corner; roofs +44.25, plateaus +46.6, base deck +6.9, middle block +11.0; the west balcony stack; roof screens, units, green roofs, drains;
//   pools, turf, hedges, canopies, pergola; curb line, tree pits, corner beds.
// FROM CITY PERMITS: 14 stories each, 173 units each, entrances at 207 and 221 W Harrison St, a monument sign at the corner, two cabinet signs.
// DERIVED: floor height 3.11 m (twelve floors between the deck and the roof).
// ASSUMED, no photo could be opened: EVERY WALL (window grid, materials, colors, ground-floor fronts, doors, door canopies, the garage door on Wells St, which
//   follows the curb cut in the aerial), furniture shapes, plants, wear. Signs are blank.
// Sources and notes: the-grand-central.md. Exact triangle and material counts: the-grand-central.json.
const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180), PACK = [-87.6346, 41.8738], KP = kx(PACK[1]);
const C0 = [PACK[0] + 37 / KP, PACK[1] + 27 / KY], TURN = 1.4 * Math.PI / 180, COS = Math.cos(TURN), SIN = Math.sin(TURN);
export const THE_GRAND_CENTRAL_CENTRE = C0;
export const THE_GRAND_CENTRAL_BBOX = [C0[0] - 34 / KP, C0[1] - 34 / KY, C0[0] + 38 / KP, C0[1] + 39.5 / KY].map((v) => +v.toFixed(6));
// OpenStreetMap way 636911799, in metres from PACK; it lies about 2 m west of the LiDAR's walls
const WAY = [[43.86, -59.88], [43.8, -57.55], [27.07, -57.46], [26.98, -59.64], [17.23, -59.32], [17.31, -56.91], [15.53, -56.87], [15.57, -58.1], [6.98, -58.1], [6.86, -58.84], [3.15, -58.89],
  [4.54, 4.55], [67.04, 3.54], [66.92, -1.39], [66.79, -6.32], [68.24, -6.35], [62.6, -54.21], [56.11, -55.18], [56.19, -53.84], [54.17, -53.7], [53.97, -59.9]];
const WEST = [[-28.05, -31.5], [-19.7, -31.5], [-19.7, -30], [-17.9, -30], [-17.9, -32.5], [-8.2, -32.5], [-8.2, 22.2], [-18.5, 22.2], [-18.5, 21.8], [-28.05, 21.8]];
const EAST = [[9.2, -32.4], [19.2, -32.4], [19.2, -26.3], [20.7, -26.3], [20.7, -27.4], [28.05, -26.3], [32.3, 21.3], [19.5, 22], [19.5, 22.5], [9.2, 22.5]];
const BASE = [[-31.7, -30.7], [9.2, -30.7], [30, 21], [30.6, 31.4], [-31.7, 31.4]];
const local = ([x, z]) => { const a = x - 37, b = z + 27; return [a * COS - b * SIN, a * SIN + b * COS]; };
// The curb, from the aerial, then back along the lot's south and west sides
const WALK = [[4.6, -65], [52, -65.3], [58, -65], [62.8, -63.3], [66.8, -59.3], [68.4, -53], [72.8, -10], [73.6, 3.8], [68.6, 3.9], [6.2, 5], [4.9, -57]].map(local);
const ring = (origin, pts) => { const k = kx(origin[1]), X = (C0[0] - origin[0]) * k, Z = (origin[1] - C0[1]) * KY; return [...pts, pts[0]].flatMap(([u, v]) => [X + u * COS + v * SIN, Z - u * SIN + v * COS]); };
export function theGrandCentralBuildingFootprints(origin = C0) {
  const k = kx(origin[1]), way = [...WAY, WAY[0]].flatMap(([x, z]) => [(PACK[0] + x / KP - origin[0]) * k, (origin[1] - PACK[1]) * KY + z]);
  return [way, ring(origin, WEST), ring(origin, EAST), ring(origin, BASE)];
}
export function theGrandCentralSite(origin = C0) { return [ring(origin, WALK)]; }

const DECK = 6.9, MID = 11, ROOF = 44.25, FLOORS = 12, FH = (ROOF - DECK) / FLOORS, HIGH = 46.6;
const LOOKS = {
  panel: [0xc6c2b9, 0.85], dark: [0x55585a, 0.75], base: [0x6a625a, 0.9], glass: [0x53646f, 0.5, 0.1], pane: [0xffffff, 0.5, 0.1], frame: [0x34383b, 0.7, 0.1], louver: [0x7b7f80, 0.7, 0.1],
  roof: [0xe6e4dd, 0.9], coping: [0xd9d8d3, 0.8], stain: [0xa08d70, 1], sedum: [0xffffff, 1], metal: [0xa9aeb1, 0.6, 0.2], white: [0xeef0ef, 0.7], fan: [0x3c4043, 0.8], hatch: [0xa5583d, 0.9],
  paver: [0xffffff, 0.95], turf: [0x5f8a3c, 1], water: [0x62bcd2, 0.5], planter: [0xc8bba4, 0.9], hedge: [0xffffff, 1], lounge: [0x8c9094, 0.9], cushion: [0x44617f, 0.95], wood: [0x8a6a4c, 0.9],
  rail: [0xa9c0c6, 0.5, 0.1], walk: [0xbdbab2, 0.95], joint: [0xa19e97, 1], soil: [0x5d4a38, 1], bark: [0x5b4a3c, 1], leaf: [0xffffff, 1], door: [0xb4b5b2, 0.7], lamp: [0xfff1d2, 0.6],
};
// A repeatable 0..1 value from any numbers
const rnd = (...n) => { let h = 2166136261; for (const v of n) { h ^= Math.round(v * 97); h = Math.imul(h, 16777619); h ^= h >>> 13; } return (h >>> 0) / 4294967296; };

export function buildTheGrandCentral({ THREE, origin = C0, walks = true, planting = true, furniture = true }) {
  const group = new THREE.Group(), inner = new THREE.Group(), bins = {}, tint = new THREE.Color();
  group.name = "the-grand-central";
  const tri = (look, pts, n, c) => {
    const b = bins[look] ??= { p: [], n: [], c: [] };
    for (const q of pts) { b.p.push(...q); b.n.push(...n); b.c.push(c[0], c[1], c[2]); }
  };
  const grey = (s) => [s, s, s], hex = (h, s = 1) => { tint.set(h); return [tint.r * s, tint.g * s, tint.b * s]; };
  // Four corners, in any winding: it is turned to face n
  const quad = (look, a, b, c, d, n, col = [1, 1, 1]) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const s = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2];
    tri(look, s > 0 ? [a, b, c, a, c, d] : [a, c, b, a, d, c], n, col);
  };
  // A box at a centre, length along direction t, depth along its normal. faces: f(ront) b(ack) l r t(op) u(nder)
  const slab = (look, cx, cz, y0, y1, len, dep, t = [1, 0], faces = "fblrt", col = [1, 1, 1]) => {
    const n = [t[1], -t[0]], P = (i, j, y) => [cx + t[0] * len / 2 * i + n[0] * dep / 2 * j, y, cz + t[1] * len / 2 * i + n[1] * dep / 2 * j];
    if (faces.includes("f")) quad(look, P(-1, 1, y0), P(1, 1, y0), P(1, 1, y1), P(-1, 1, y1), [n[0], 0, n[1]], col);
    if (faces.includes("b")) quad(look, P(-1, -1, y0), P(1, -1, y0), P(1, -1, y1), P(-1, -1, y1), [-n[0], 0, -n[1]], col);
    if (faces.includes("l")) quad(look, P(-1, -1, y0), P(-1, 1, y0), P(-1, 1, y1), P(-1, -1, y1), [-t[0], 0, -t[1]], col);
    if (faces.includes("r")) quad(look, P(1, -1, y0), P(1, 1, y0), P(1, 1, y1), P(1, -1, y1), [t[0], 0, t[1]], col);
    if (faces.includes("t")) quad(look, P(-1, -1, y1), P(1, -1, y1), P(1, 1, y1), P(-1, 1, y1), [0, 1, 0], col);
    if (faces.includes("u")) quad(look, P(-1, -1, y0), P(1, -1, y0), P(1, 1, y0), P(-1, 1, y0), [0, -1, 0], col);
  };
  // A box by its plan limits
  const box = (look, u0, u1, v0, v1, y0, y1, faces = "fblrt", col = [1, 1, 1]) => slab(look, (u0 + u1) / 2, (v0 + v1) / 2, y0, y1, u1 - u0, v1 - v0, [1, 0], faces, col);
  const prism = (look, pts, y0, y1, sides = true, col = [1, 1, 1], cap = true) => {
    const V = pts.map(([u, v]) => new THREE.Vector2(u, v));
    if (cap) for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(V, [])) {
      const [A, B, C] = [a, b, c].map((i) => [pts[i][0], y1, pts[i][1]]), up = (B[2] - A[2]) * (C[0] - A[0]) - (B[0] - A[0]) * (C[2] - A[2]) > 0;
      tri(look, up ? [A, B, C] : [A, C, B], [0, 1, 0], col);
    }
    if (sides) edges(pts, (a, b, n) => quad(look, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], [n[0], 0, n[1]], col));
  };
  // Every outline above runs clockwise seen from above (u east, v south), so the outside is on the left of a to b
  const edges = (pts, fn) => pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; fn(a, b, [t[1], -t[0]], t, L, i); });
  const inset = (pts, d) => pts.map((p, i) => {
    const q = pts[(i + pts.length - 1) % pts.length], r = pts[(i + 1) % pts.length], un = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
    const s = un(q, p), t = un(p, r), n = [-s[1] - t[1], s[0] + t[0]], k = d / (1 + s[0] * t[0] + s[1] * t[1]);
    return [p[0] + n[0] * k, p[1] + n[1] * k];
  });
  const disc = (look, u, v, y, r, n = 10, col = [1, 1, 1], drop = 0) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, A = [u + r * Math.cos(a), y, v + r * Math.sin(a)], B = [u + r * Math.cos(b), y, v + r * Math.sin(b)], m = (a + b) / 2;
      tri(look, [[u, y, v], B, A], [0, 1, 0], col);
      if (drop) quad(look, A, B, [B[0], y - drop, B[2]], [A[0], y - drop, A[2]], [Math.cos(m), 0, Math.sin(m)], col);
    }
  };
  const rod = (look, a, b, w = 0.1) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], h = Math.hypot(d[0], d[2]) || 1, s = [d[2] / h * w / 2, 0, -d[0] / h * w / 2], up = [0, w, 0], add = (p, ...q) => p.map((x, i) => x + q.reduce((z, e) => z + e[i], 0)), neg = s.map((x) => -x);
    quad(look, add(a, s, up), add(b, s, up), add(b, neg, up), add(a, neg, up), [0, 1, 0]);
    for (const e of [s, neg]) quad(look, add(a, e), add(b, e), add(b, e, up), add(a, e, up), [Math.sign(e[0]) * Math.abs(d[2]) / h, 0, Math.sign(e[2]) * Math.abs(d[0]) / h]);
  };
  // Small squares of slightly different colors: pavers and sedum
  const patch = (look, u0, u1, v0, v1, y, size, color) => {
    const nu = Math.max(1, Math.round((u1 - u0) / size)), nv = Math.max(1, Math.round((v1 - v0) / size)), du = (u1 - u0) / nu, dv = (v1 - v0) / nv;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = u0 + i * du, b = v0 + j * dv; quad(look, [a, y, b], [a + du, y, b], [a + du, y, b + dv], [a, y, b + dv], [0, 1, 0], color(i, j)); }
  };

  // ---- Tower walls: dark glass set back 0.32 m behind panels, every opening with its own pane, a mullion and a transom
  const PANES = [0x4f616c, 0x5a6c76, 0x46565f, 0x667880, 0x546872], SHADES = [0xb9b6ac, 0xa9a89f];
  const tower = (pts, seed) => {
    const S = 0.32;
    prism("glass", inset(pts, S), DECK, ROOF - 0.05, true, [1, 1, 1], false);
    edges(pts, (a, b, n, t, L, e) => {
      const short = L < 3.2, look = short && L > 1 ? "dark" : "panel", nb = Math.max(1, Math.round((L - 0.8) / 3.45)), bay = (L - 0.8) / nb;
      const at = (d, o) => [a[0] + t[0] * d + n[0] * o, a[1] + t[1] * d + n[1] * o];
      const piece = (k, d, y0, y1, w, out, faces, shade) => { const c = at(d, (out - S) / 2); slab(k, c[0], c[1], y0, y1, w, S + out, t, faces, grey(shade)); };
      for (let f = 0; f < FLOORS; f++) {
        const y = DECK + f * FH, top = y + FH;
        for (let i = 0; i < nb; i++) {
          const c = 0.4 + (i + 0.5) * bay, s = 0.95 + 0.07 * rnd(seed, e, i, f);
          piece(look, c, y - 0.35, y + 0.5, bay, -0.07, "ftu", s - 0.02);                                   // spandrel
          const w = bay - 1.05, r = rnd(seed, e, i, f, 7), p0 = at(c - w / 2, 0.02 - S), p1 = at(c + w / 2, 0.02 - S), y1 = top - 0.35;
          if (short) continue;
          quad("pane", [p0[0], y + 0.5, p0[1]], [p1[0], y + 0.5, p1[1]], [p1[0], y1, p1[1]], [p0[0], y1, p0[1]], [n[0], 0, n[1]], hex(PANES[Math.floor(r * 5)]));
          if (r > 0.62) { const q0 = at(c - w / 2, 0.035 - S), q1 = at(c + w * (r > 0.8 ? 0.5 : -0.1), 0.035 - S), yb = y1 - 0.5 - 1.3 * rnd(seed, i, f, 3); quad("pane", [q0[0], yb, q0[1]], [q1[0], yb, q1[1]], [q1[0], y1, q1[1]], [q0[0], y1, q0[1]], [n[0], 0, n[1]], hex(SHADES[i % 2], 0.8)); }
          const m = at(c - w * 0.1, 0.05 - S), k = at(c, 0.045 - S);
          slab("frame", m[0], m[1], y + 0.5, y1, 0.08, 0.1, t, "flr");
          slab("frame", k[0], k[1], y + 1.05, y + 1.12, w, 0.06, t, "ft");
        }
        for (let i = 1; i < nb; i++) piece(look, 0.4 + i * bay, y, top, 1.05, 0, "flr", 0.96 + 0.06 * rnd(seed, e, i, f, 5) - 0.02 * (f === 0));
      }
      if (L > 1) for (const d of short ? [L / 2] : [0.46, L - 0.46]) { const c = at(d, short ? -0.49 : -0.46); slab(look, c[0], c[1], DECK - 0.35, ROOF - 0.05, short ? L - 0.06 : 0.92, 0.92, t, "fblr", grey(0.97)); }
      const c = at(L / 2, -0.16); slab("coping", c[0], c[1], ROOF - 0.35, ROOF + 0.4, L - 0.02, 0.36, t, "fbtu", grey(0.97 + 0.02 * (e % 2)));
    });
    prism("roof", inset(pts, 0.3), ROOF - 0.1, ROOF, false);
  };
  tower(WEST, 1); tower(EAST, 2);

  // ---- Base: brick piers and glass on both streets, plain brick on the lot sides
  const front = (a, b, y1, seed, doorBay = -1, garage = null) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [t[1], -t[0]], nb = Math.max(1, Math.round(L / 4.4)), bay = L / nb;
    const put = (look, d, o, ya, yb, w, dep, faces, col) => slab(look, a[0] + t[0] * d + n[0] * o, a[1] + t[1] * d + n[1] * o, ya, yb, w, dep, t, faces, col);
    put("glass", L / 2, -0.55, -0.1, y1 - 0.05, L - 0.1, 0.5, "f");
    for (let i = 0; i <= nb; i++) put("base", Math.min(L - 0.45, Math.max(0.45, i * bay)), -0.15, -0.1, y1 - 0.3, 0.9, 0.4, "flr", grey(0.94 + 0.1 * rnd(seed, i)));
    put("base", L / 2, -0.18, 4.15, 4.9, L - 0.06, 0.36, "ftu", grey(0.97));
    put("base", L / 2, -0.16, y1 - 0.55, y1 + 0.02, L - 0.04, 0.4, "fu", grey(1.02));
    for (let i = 0; i < nb; i++) {
      const c = (i + 0.5) * bay, w = bay - 0.9;
      for (let k = 0; k < 7; k++) put("louver", c, -0.24, 4.98 + k * 0.2, 5.1 + k * 0.2, w, 0.12, "ft", grey(0.95 + 0.08 * rnd(seed, i, k)));
      if (i === doorBay) {
        put("dark", c, 0.85, 3.05, 3.3, w + 0.5, 1.9, "flrtu"); put("lamp", c, 0.85, 3, 3.04, w - 0.6, 1.3, "u");
        for (const s of [-1, 1]) { put("door", c + s * 0.55, -0.24, 0.02, 2.5, 1, 0.07, "flrt"); put("glass", c + s * 0.55, -0.19, 0.25, 2.35, 0.78, 0.04, "f"); }
        put("frame", c, -0.24, 2.58, 2.7, w, 0.1, "ftu");
      } else {
        put("base", c, -0.2, -0.1, 0.45, w, 0.3, "ft", grey(0.92));
        for (const s of [-1, 0, 1]) put("frame", c + s * w / 3.2, -0.26, 0.45, 4.15, 0.08, 0.1, "flr");
        put("frame", c, -0.26, 3.1, 3.2, w, 0.08, "ftu");
      }
    }
    if (garage) { put("dark", garage, -0.08, 0, 4.3, 7, 0.5, "flrt"); put("louver", garage, 0.16, 0, 3.7, 6, 0.1, "f"); for (let k = 1; k < 7; k++) put("frame", garage, 0.2, k * 0.53, k * 0.53 + 0.05, 6, 0.06, "ftu"); }
  };
  front(WEST[0], WEST[1], DECK, 11); front([-19.7, -30.72], [-17.9, -30.72], DECK, 12); front(WEST[4], WEST[5], DECK, 13, 1);
  front([-8.2, -30.7], [9.2, -30.7], MID, 14); front(EAST[0], EAST[1], DECK, 15, 1); front(EAST[1], [19.2, -27.4], DECK, 16); front([19.2, -27.55], EAST[5], DECK, 17); front(EAST[5], EAST[6], DECK, 18);
  front([32.3, 21.35], [30.7, 21.4], DECK, 19); front([30.65, 21.5], [30.6, 31.4], DECK, 20, -1, 4.6);
  const blank = (a, b, seed) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [t[1], -t[0]], k = Math.round(L / 5.2), w = L / k;
    for (let i = 0; i < k; i++) { const c = (i + 0.5) * w; slab("base", a[0] + t[0] * c - n[0] * 0.15, a[1] + t[1] * c - n[1] * 0.15, -0.1, DECK + 1.1, w - 0.1, 0.3, t, "fbt", grey(0.93 + 0.12 * rnd(seed, i))); slab("joint", a[0] + t[0] * i * w - n[0] * 0.2, a[1] + t[1] * i * w - n[1] * 0.2, -0.1, DECK + 1.08, 0.12, 0.3, t, "fb"); }
    slab("coping", (a[0] + b[0]) / 2 - n[0] * 0.15, (a[1] + b[1]) / 2 - n[1] * 0.15, DECK + 1.1, DECK + 1.2, L + 0.1, 0.42, t, "fblrtu");
  };
  blank(BASE[3], BASE[4], 21); blank(BASE[4], BASE[0], 22); blank([-31.7, -30.7], [-28.05, -30.7], 23);
  // Middle block, and blank signs where the permits put them
  box("panel", -8.3, 9.3, -30.1, -6.3, DECK, MID - 0.02, "bt", grey(0.96));
  for (let i = 0; i < 4; i++) { const u = -6 + i * 4.2; box("glass", u - 1.5, u + 1.5, -6.32, -6.26, DECK + 0.15, DECK + 2.9, "b"); box("frame", u - 0.05, u + 0.05, -6.3, -6.2, DECK + 0.15, DECK + 2.9, "blr"); }
  box("coping", -8.2, 9.2, -30.72, -30.4, MID, MID + 1.1, "fbt"); box("coping", -8.2, 9.2, -6.5, -6.2, MID, MID + 0.5, "fbt");
  slab("dark", 10.6, -33.1, 4.3, 6.6, 0.25, 1.2, [1, 0], "fblrtu");
  slab("dark", 31.35, 6, 4.3, 6.6, 1.2, 0.25, [1, 0], "fblrtu");
  { const [u, v] = local([61.3, -58.2]), t = [0.75, 0.66]; slab("base", u, v, 0, 0.5, 3.4, 0.9, t); slab("dark", u, v, 0.5, 1.7, 3, 0.4, t); }

  // ---- The west tower's balconies, floors 3 to 13
  for (let f = 0; f < 11; f++) {
    const y = DECK + (f + 1) * FH - 0.3;
    box("coping", -30, -28.02, -28, -24, y, y + 0.22, "fblrtu");
    box("rail", -30, -29.95, -28, -24, y + 0.3, y + 1.25, "fblr"); box("rail", -29.95, -28.05, -28, -27.95, y + 0.3, y + 1.25, "fb"); box("rail", -29.95, -28.05, -24.05, -24, y + 0.3, y + 1.25, "fb");
    box("frame", -30.03, -29.92, -28.03, -23.97, y + 1.25, y + 1.32, "fblrtu");
  }

  // ---- Roofs
  const SEDUM = [0x7c8a3c, 0x8a9444, 0x6b7f36, 0x94904a, 0x748c40];
  const green = (u0, u1, v0, v1) => patch("sedum", u0, u1, v0, v1, HIGH + 0.06, 0.62, (i, j) => hex(SEDUM[Math.floor(rnd(i, j, u0) * 5)], 0.9 + 0.15 * rnd(j, i, v0)));
  const plateau = (main, upper, hatch) => {
    const [a, b, c, d] = main, [e, f, g, h] = upper, pts = [[e, g], [f, g], [b, d], [a, d], [a, c], [e, h]];
    pts[1][0] = b; prism("coping", pts, ROOF, HIGH, true, grey(0.99));
    edges(pts, (p, q, n, t, L) => slab("white", (p[0] + q[0]) / 2 - n[0] * 0.2, (p[1] + q[1]) / 2 - n[1] * 0.2, HIGH, HIGH + 0.3, L - 0.05, 0.3, t, "fbt"));
    green(a + 1, b - 1, c + 1, d - 0.8); green(e + 1.6, f - 2.2, g + 1.4, c + 1);
    box("hatch", hatch[0] - 0.5, hatch[0] + 0.5, hatch[1] - 0.5, hatch[1] + 0.5, HIGH, HIGH + 0.55);
    for (let i = 0; i < 6; i++) box("white", (a + b) / 2 - 1.9 + i * 0.66, (a + b) / 2 - 1.5 + i * 0.66, d - 5, d - 4.1, HIGH + 0.07, HIGH + 0.55);
  };
  plateau([-25.6, -14.6, -16.5, -0.5], [-21.6, -14.6, -24, -16.5], [-16.1, -18]); plateau([12.3, 24.2, -14.7, -0.4], [15.5, 24.2, -22.2, -14.7], [22.9, -17.4]);
  const plant = (u0, u1, v0, v1, fansTop, seed) => {
    const y1 = ROOF + 3.2;
    for (const [a, b] of [[[u0, v0], [u1, v0]], [[u1, v0], [u1, v1]], [[u1, v1], [u0, v1]], [[u0, v1], [u0, v0]]]) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], k = Math.round(L / 1.9), w = L / k;
      for (let i = 0; i < k; i++) { const c = (i + 0.5) * w; slab("louver", a[0] + t[0] * c, a[1] + t[1] * c, ROOF, y1, w - 0.08, 0.08, t, "fbt", grey(0.97 + 0.12 * rnd(seed, i, L))); }
      for (let y = ROOF + 0.7; y < y1; y += 0.5) slab("metal", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, y, y + 0.07, L, 0.14, t, "fbt");
      slab("metal", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, y1, y1 + 0.16, L + 0.16, 0.2, t, "fblrtu");
    }
    for (const [p, q, i, j] of [[u0, v0, 1, 1], [u1, v0, -1, 1], [u1, v1, -1, -1], [u0, v1, 1, -1]]) { rod("metal", [p + i * 4.5, y1, q], [p, y1, q + j * 4.5], 0.12); rod("metal", [p, y1, q], [p + i * 2.4, ROOF + 0.1, q + j * 2.4], 0.1); }
    const a = u0 + 2.9, v = v0 + 4.4;
    box("white", a, a + 3, v, v + 9.6, ROOF, ROOF + 3.1); for (let k = 0; k < 16; k++) box("metal", a - 0.02, a + 3.02, v + 0.25 + k * 0.6, v + 0.33 + k * 0.6, ROOF + 0.4, ROOF + 3.17, "fblrt");
    box("metal", a + 3, a + 7.6, v, v + 1.4, ROOF, ROOF + 2.2);
    box("metal", a + 3.7, a + 7.9, v + 2.3, v + 6.5, ROOF, ROOF + 2);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) disc("fan", a + 4.45 + i * 1.35, v + 2.85 + j * 1.04, ROOF + 2.12, 0.45, 8, [1, 1, 1], 0.11);
    box("metal", a + 5.3, a + 10.9, v0 + 1.1, v0 + 4.1, ROOF, fansTop - 0.25);
    for (const s of [6.7, 9.5]) { disc("fan", a + s, v0 + 2.6, fansTop, 1.2, 14, [1, 1, 1], 0.24); for (const q of [[1, 0], [0, 1]]) slab("white", a + s, v0 + 2.6, fansTop + 0.01, fansTop + 0.06 + q[0] * 0.03, 2.2, 0.16, q, "fblrt"); }
    rod("wood", [a + 1, ROOF, v + 11], [a + 8, ROOF, v + 11], 0.16);
  };
  plant(-25, -9.7, 0, 16.4, 48.2, 31); plant(12.8, 28, 0.2, 16, 48.8, 32);
  // The west tower's separate screened unit, the vents and the stained drains
  box("louver", -26.2, -22.9, -24.1, -23.95, ROOF, ROOF + 2, "fbt"); box("louver", -26.2, -26.05, -23.95, -17.7, ROOF, ROOF + 2, "lrt"); box("louver", -26.2, -22.9, -17.7, -17.55, ROOF, ROOF + 2, "fbt");
  for (const v of [-23.4, -20.6]) { box("white", -25.3, -23.5, v, v + 2.2, ROOF, ROOF + 1.7); disc("fan", -24.4, v + 1.1, ROOF + 1.78, 0.6, 10, [1, 1, 1], 0.07); }
  for (const [u, v] of [[-13, -25.3], [-12.2, -22.2], [-12.4, -17.5], [-12.9, -6.2], [-13, -4.6], [-26.9, -6], [-26.9, -4.5], [-26.8, 0.6], [11, -15.6], [11, -14.4], [10.9, -2.4], [11, -0.9], [26.3, -18.6], [26.6, -14], [27.6, -3.8], [29.4, 6.3], [-12.5, 19], [28, 19.5]]) { disc("metal", u, v, ROOF + 0.75, 0.3, 8, [1, 1, 1], 0.75); disc("white", u, v, ROOF + 0.95, 0.42, 8, [1, 1, 1], 0.14); }
  for (const [u, v, r] of [[-12.3, -24.7, 0.8], [-11.8, -9.2, 0.9], [-12, 19.3, 0.7], [13.3, -25, 0.7], [14.4, -17.8, 0.8], [13.4, 19.2, 1.1], [24.2, 18.7, 0.8], [24.6, -24.4, 0.6], [-25.5, 19, 0.7]]) { disc("stain", u, v, ROOF + 0.05, r, 9, grey(0.95 + 0.2 * rnd(u, v)), 0.05); disc("fan", u, v, ROOF + 0.1, 0.2, 6, [1, 1, 1], 0.05); }

  // ---- The deck
  prism("walk", [[-31.5, -30.5], [-28, -30.5], [-28, 21.9], [30.7, 21.9], [30.4, 31.2], [-31.5, 31.2]], 0, DECK - 0.06, false, grey(0.8)); // under the pavers
  const stone = (base) => (i, j) => grey(base * (0.93 + 0.12 * rnd(i, j, base)));
  patch("paver", -8.2, 9.2, -6.2, 22, DECK, 1.15, stone(0.36)); patch("paver", -31.4, 11.2, 22.5, 31.1, DECK, 1.15, stone(0.38)); patch("paver", 26.5, 30.3, 22.5, 31.1, DECK, 1.15, stone(0.38));
  patch("paver", 11.2, 26.5, 22.5, 25.2, DECK, 1.15, stone(0.38)); patch("paver", 11.2, 26.5, 29.4, 31.1, DECK, 1.15, stone(0.38)); patch("paver", -31.4, -28.05, -30.4, 22.5, DECK, 1.15, stone(0.27));
  patch("paver", -8.2, 9.2, -30.4, -6.5, MID, 1.15, stone(0.35));
  const pool = (u0, u1, v0, v1, y) => { box("water", u0 + 0.3, u1 - 0.3, v0 + 0.3, v1 - 0.3, y, y + 0.04, "t"); for (const r of [[u0, u1, v0, v0 + 0.3], [u0, u1, v1 - 0.3, v1], [u0, u0 + 0.3, v0 + 0.3, v1 - 0.3], [u1 - 0.3, u1, v0 + 0.3, v1 - 0.3]]) box("white", ...r, y, y + 0.12); };
  pool(11.2, 26.5, 25.2, 29.4, DECK); pool(0.1, 4.8, -28, -24.5, MID);
  box("turf", -4, -1.2, -23.5, -7.4, MID, MID + 0.05);
  box("coping", -0.75, -0.55, -30.3, -6.5, MID, MID + 0.9, "lrtfb"); box("coping", -0.75, -0.55, -6.1, 22.4, DECK, DECK + 0.9, "lrtfb"); box("coping", -0.75, -0.55, 22.4, 31, DECK, DECK + 1.4, "lrtfb");
  for (const v of [-27, -19.2, -14, -9, 1, 10, 17]) box("coping", -31.3, -28.1, v - 0.08, v + 0.08, DECK, DECK + 1.5, "fblrt");
  for (const [u, v] of [[-3.1, 4.4], [2, 11.9]]) { box("dark", u - 2.1, u + 2.1, v - 2.1, v + 2.1, 10.15, 10.35, "fblrtu"); for (const s of [-1.9, 1.9]) for (const q of [-1.9, 1.9]) box("frame", u + s - 0.08, u + s + 0.08, v + q - 0.08, v + q + 0.08, DECK, 10.15, "fblr"); }
  // Pergola: a beam every 1.9 m between two rails on posts
  for (const v of [29.6, 31]) box("white", -22.7, -0.8, v - 0.08, v + 0.08, 8.95, 9.13, "fblrtu");
  for (let u = -22.6; u < -0.7; u += 1.9) { box("white", u - 0.06, u + 0.06, 29.4, 31.3, 9.13, 9.28, "fblrtu"); box("white", u - 0.06, u + 0.06, 29.53, 29.67, DECK, 8.95, "fblr"); }

  const LEAF = [0x5d7a3a, 0x6b8a42, 0x527036, 0x768f4a];
  if (planting) {
    const hedge = (u0, u1, v0, v1, y) => {
      box("planter", u0, u1, v0, v1, y, y + 0.55); const long = u1 - u0 > v1 - v0, L = long ? u1 - u0 : v1 - v0, k = Math.max(1, Math.round(L / 0.75));
      for (let i = 0; i < k; i++) { const a = 0.1 + i * (L - 0.2) / k, b = 0.07 + (i + 1) * (L - 0.2) / k, h = y + 0.95 + 0.3 * rnd(i, u0, v0), c = hex(LEAF[Math.floor(rnd(i, v1, u1) * 4)], 0.95); if (long) box("hedge", u0 + a, u0 + b, v0 + 0.1, v1 - 0.1, y + 0.55, h, "fblrt", c); else box("hedge", u0 + 0.1, u1 - 0.1, v0 + a, v0 + b, y + 0.55, h, "fblrt", c); }
    };
    for (const r of [[-5.7, -4.9, -29.5, -8.2], [-8, -5.7, -23.9, -23.3], [-8, -5.7, -17.2, -16.6], [-8, -5.7, -12.6, -12], [6, 6.7, -23.6, -17], [2, 6, -18.9, -18.3], [6, 6.7, -15.3, -8.6], [2, 6, -15.3, -14.7], [2, 6, -9.2, -8.6]]) hedge(...r, MID);
    for (const r of [[-5.6, -0.9, 0.9, 1.5], [-5.6, -0.9, 7.2, 7.8], [-0.4, 3, 1, 1.7], [-5.6, -0.9, 13.4, 14], [-0.4, 3.4, 14.6, 15.2], [-5.4, -1, 20.3, 20.9], [-0.4, 3.4, 20.5, 21.1]]) hedge(...r, DECK);
    for (const r of [[-29.5, -20.4, 27.4, 28.1], [-20.9, -20.2, 23.2, 27.4], [-17.1, -16.4, 23.6, 29.3], [-16.4, -13.6, 23.6, 24.2], [-11.9, -11.2, 23.6, 29.3], [-8.2, -7.5, 23.6, 29.3], [-9.9, -5.9, 23, 23.5], [-4.6, -3.9, 23.6, 29.3], [-31.2, -23, 29.8, 31]]) hedge(...r, DECK);
  }
  if (furniture) {
    const lounger = (u, v, y) => { box("lounge", u - 0.34, u + 0.34, v - 0.95, v + 0.45, y, y + 0.36, "fblrt"); box("lounge", u - 0.34, u + 0.34, v + 0.45, v + 0.95, y, y + 0.7, "fblrt", grey(1.1)); };
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) lounger(0.8 + i * 1.55, 24.4 + j * 2.5, DECK);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) lounger(27.6 + i * 1.5, 24.4 + j * 2.5, DECK);
    const seat = (u, v, y, c = "cushion") => { box(c, u - 1, u + 1, v - 0.45, v + 0.45, y, y + 0.45); box(c, u - 1, u + 1, v - 0.45, v - 0.22, y + 0.45, y + 0.85, "fblrt", grey(0.9)); };
    const table = (u, v, y) => box("wood", u - 0.5, u + 0.5, v - 0.5, v + 0.5, y, y + 0.42);
    for (const u of [-15, -10, -5.9 + 0.1, -2.5]) { seat(u, 25.2, DECK); table(u, 27.2, DECK); }
    for (const [u, v] of [[-7, -21.5], [-7, -15], [-7, -10.2], [4, -21.5], [4, -12.8], [7.9, -21], [7.9, -12]]) { seat(u, v, MID); table(u, v + 1.5, MID); }
    for (const [u, v] of [[-5.6, -4.2], [-5.6, -1.8], [-3.1, 3.6], [2, 11.2], [-3.3, 9.5], [1.8, 5.5], [-3.5, 16.5], [1.8, 17.3]]) { seat(u, v, DECK, "lounge"); table(u, v + 1.6, DECK); }
    for (const v of [-23, -16.5, -11.5, -4, 5.5, 13.5]) table(-29.8, v, DECK);
  }

  // ---- The building's own walk, trees and beds
  if (walks) {
    prism("walk", WALK, -0.3, 0);
    for (let x = 6; x < 58; x += 1.9) { const [u, v] = local([x, -62.35]); slab("joint", u, v, 0, 0.02, 0.05, 4.9, [COS, SIN], "fblrt"); }
    for (let z = -50; z < 3; z += 1.9) { const k = (z + 53) / 43, x0 = 65 + (z + 54) * 0.114, x1 = 68.3 + Math.min(k, 1.3) * 4.1, [u, v] = local([(x0 + x1) / 2 + 0.2, z]); slab("joint", u, v, 0, 0.02, x1 - x0 - 0.3, 0.05, [COS, SIN], "fblrt"); }
    for (const x of [11.1, 18.6, 26.3, 33.8, 41.5, 49.1]) { const [u, v] = local([x, -63.4]); slab("soil", u, v, 0, 0.07, 3, 1.4, [COS, SIN]); }
    for (const [x, z, a] of [[55.5, -63.7, 0.1], [61.3, -62.5, 0.5], [64.8, -59.8, 0.85]]) { const [u, v] = local([x, z]); slab("soil", u, v, 0, 0.12, 3, 1.1, [Math.cos(a), Math.sin(a)]); if (planting) for (let i = -2; i < 3; i++) slab("hedge", u + Math.cos(a) * i * 0.55, v + Math.sin(a) * i * 0.55, 0.12, 0.5 + 0.2 * rnd(i, x), 0.48, 0.7, [Math.cos(a), Math.sin(a)], "fblrt", hex(LEAF[(i + 2) % 4])); }
  }
  if (walks && planting) {
    const blob = new THREE.IcosahedronGeometry(1, 1).toNonIndexed(), P = blob.attributes.position;
    [11.1, 18.6, 26.3, 33.8, 41.5, 49.1].forEach((x, i) => {
      const [u, v] = local([x, -63.4]), H = 4.6 + rnd(i, 4) * 1.4;
      box("bark", u - 0.07, u + 0.07, v - 0.07, v + 0.07, 0.05, H * 0.6, "fblr");
      for (let k = 0; k < 3; k++) {
        const r = 0.95 + 0.3 * rnd(i, k), c = [u + (rnd(i, k, 1) - 0.5) * 1.1, H * 0.62 + k * 0.6, v + (rnd(i, k, 2) - 0.5) * 1.1], b = bins.leaf ??= { p: [], n: [], c: [] }, col = hex(LEAF[(i + k) % 4]);
        for (let j = 0; j < P.count; j++) { const q = [P.getX(j), P.getY(j), P.getZ(j)], s = r * (0.88 + 0.24 * rnd(...q, k)), dim = 0.85 + 0.2 * (q[1] * 0.5 + 0.5); b.p.push(c[0] + q[0] * s, c[1] + q[1] * s, c[2] + q[2] * s); b.n.push(...q); b.c.push(...col.map((w) => w * dim)); }
      }
    });
    blob.dispose();
  }

  for (const [look, b] of Object.entries(bins)) {
    const [color, roughness, metalness = 0] = LOOKS[look], g = new THREE.BufferGeometry();
    for (const [name, arr] of [["position", b.p], ["normal", b.n], ["color", b.c]]) g.setAttribute(name, new THREE.Float32BufferAttribute(arr, 3));
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ name: look, color, roughness, metalness, vertexColors: true }));
    mesh.name = look; mesh.castShadow = mesh.receiveShadow = true; inner.add(mesh);
  }
  inner.rotation.y = TURN; group.add(inner);
  group.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  return group;
}
