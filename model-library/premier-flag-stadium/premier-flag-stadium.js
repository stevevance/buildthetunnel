// Premier Flag's proposed interim flag football stadium, 1229 W Concord Pl, Chicago (PD 1438, the former Lincoln Yards site
// by the North Branch), designed by Populous for the 2027-2029 seasons: open air, up to 4,500 seats, built from rented steel
// and aluminum systems. Proposed, so everything is drawn new. The stadium and its fan area only; the support compounds to
// the north and northwest are left out.
//
// Measured (premier-flag-stadium.md, refs/plan-measurements.json, refs/section-heights.json):
//   - every outline, from page 8 of the Plan Commission deck of 2026-12-17 (draft of 2026-12-10), registered to
//     OpenStreetMap within about 1 m;
//   - heights from page 12's section (but the east stand's back follows Populous's southeast view): ridge 15.6 m, eave 12.8 m, video boards 8.6 to 19.1 m, east stand 8.0 m, decks 4.9 and
//     5.4 m, glass boxes to about 8.2 m, fence 2.4 m; 14 + 6 rows in the east stand, 11 in the west.
// Assumed: all colors (white, the Chicago flag's light blue and red; bare aluminum seats), the panels' layout, the four light
//   poles (place, 30 m height), stair towers' height (11 m, from the massing), stairs, rails, mullions, the walk-out balcony, the
//   east overhang's depth and underside, the
//   north line of the fence, gates, the paving, trees, tables, umbrellas and the bars' fittings. The full list is in the .md.
//
// About 85,000 triangles, 27 materials. y = 0 is the site's ground, about 179.3 m NAVD88.
//
//   scene.add(buildPremierFlagStadium({ THREE, origin: PREMIER_FLAG_STADIUM_CENTRE }));   // { fanArea: false } for the stadium alone
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]). No textures, so no <canvas> is needed.
export const PREMIER_FLAG_STADIUM_CENTRE = [-87.660093, 41.914130];                    // the middle of the field
export const PREMIER_FLAG_STADIUM_BBOX = [-87.66156, 41.91282, -87.65843, 41.91506];  // west, south, east, north

// The field's own frame, which every number below uses: X across the field (to the east-northeast, the river), Z along it (to the
// south-southeast, Concord Pl), turned 29.12 degrees from true north. Decks are at D; the north and south stands' at DN.
const TURN = 29.1193 * Math.PI / 180, COS = Math.cos(TURN), SIN = Math.sin(TURN);
const D = 4.9, DN = 5.4, TREAD = 0.65, RISE = 3.3 / 13, FRONT = 1.6;

// The stadium's outside edge, clockwise from the west deck's southwest corner
const OUTLINE = [[-56.7, 46.4], [-56.7, -46.2], [-46.5, -46.2], [-46.5, -54], [-41.3, -54.5], [-24.9, -70.4], [20.8, -70.4], [39, -54.7], [47.2, -54.7],
  [47.2, -36.2], [43.6, -36.2], [43.6, 31], [47.2, 31], [47.2, 54.4], [38.5, 54.4], [21.4, 70], [-23.5, 70], [-40.4, 55.4], [-45.3, 55.4], [-45.3, 46.4]];
// The outer fence; its north side, between the stadium and the support compounds, is assumed
const FENCE = [[-103.2, -62], [-102.2, 18.9], [-102, 78.9], [-83.1, 79.5], [-61.8, 102.3], [-62, 109.4], [95.6, 110], [98.2, 83], [95.2, 54.4], [85, -0.9], [68.2, -69.4],
  [63, -82], [-44, -82], [-57, -73], [-62, -62]];
const PLAZA = [[-102, 79.3], [-83.3, 79.9], [-62.2, 102.5], [-62.4, 109.4], [-101.6, 109]];

function shift(origin) {
  return [(PREMIER_FLAG_STADIUM_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - PREMIER_FLAG_STADIUM_CENTRE[1]) * 111070];
}
const ring = (pts, origin) => {
  const [ox, oz] = shift(origin);
  return [...pts, pts[0]].flatMap(([x, z]) => [ox + x * COS + z * SIN, oz - x * SIN + z * COS]);
};
// The ground the model stands on, for clearing other buildings and trees: everything inside the fence, and the entry plaza
export function premierFlagStadiumSite(origin = PREMIER_FLAG_STADIUM_CENTRE) { return [ring(FENCE, origin), ring(PLAZA, origin)]; }
// The stadium itself, for the Development Map's `replaces`
export function premierFlagStadiumBuildingFootprints(origin = PREMIER_FLAG_STADIUM_CENTRE) { return [ring(OUTLINE, origin)]; }

export function buildPremierFlagStadium({ THREE, origin = PREMIER_FLAG_STADIUM_CENTRE, fanArea = true }) {
  const root = new THREE.Group(); root.name = "premier-flag-stadium";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const turn = new THREE.Matrix4().makeRotationY(TURN);          // baked into every mesh, so bounding boxes stay tight
  let seed = 1438;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // (the same every build)

  // ---- materials: one per look, all matte ----
  const M = {}, mat = (name, color, o = {}) => { M[name] = new THREE.MeshStandardMaterial({ name, color, roughness: 0.85, metalness: 0, ...o }); };
  mat("white", 0xf4f6f7); mat("whiteShade", 0xdde2e5); mat("roof", 0xfafbfb);
  mat("blue", 0x86cbec); mat("bluePale", 0xb3ddf2); mat("blueDeep", 0x5fb4df); mat("red", 0xd3122b);
  mat("deck", 0xb4babd); mat("tread", 0x8b9296); mat("riser", 0xa5acb0); mat("seat", 0xd3d8da, { roughness: 0.55, metalness: 0.2 });
  mat("rail", 0xe4e8ea, { roughness: 0.6, metalness: 0.1 }); mat("glass", 0x35505f, { roughness: 0.55, metalness: 0.1 }); mat("mullion", 0xe9edef);
  mat("dark", 0x24292d); mat("screen", 0x14181c, { roughness: 0.6 }); mat("steel", 0x9aa1a6, { roughness: 0.6, metalness: 0.2 });
  mat("turf", 0x4f9a45); mat("turfLight", 0x5caa50); mat("turfEnd", 0x3d8038); mat("line", 0xf7f9f7); mat("apron", 0x3c4a44);
  mat("gravel", 0xcfc6b4); mat("paving", 0xa9a7a2); mat("wood", 0xb98d5e); mat("leaf", 0x5f8f4a); mat("mesh", 0x4a5257, { transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });

  // ---- geometry, gathered per material and merged at the end ----
  const buf = {};
  const tri = (m, a, b, c) => { (buf[m] ||= []).push(...a, ...b, ...c); };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // a flat face of any number of corners (convex), turned to face `to`
  const face = (m, p, to) => {
    const n = cross(sub(p[1], p[0]), sub(p[2], p[0])), q = dot(n, to) < 0 ? [...p].reverse() : p;
    for (let i = 1; i < q.length - 1; i++) tri(m, q[0], q[i], q[i + 1]);
  };
  // a solid from its bottom and top rings (same count, any slope); `open` leaves out the bottom
  const solid = (m, lo, hi, open = false, mTop = m) => {
    const n = lo.length, all = [...lo, ...hi], c = [0, 1, 2].map((k) => all.reduce((s, p) => s + p[k], 0) / all.length);
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, p = [lo[i], lo[j], hi[j], hi[i]]; face(m, p, sub([0, 1, 2].map((k) => p.reduce((s, v) => s + v[k], 0) / 4), c)); }
    face(mTop, hi, [0, 1, 0]); if (!open) face(m, lo, [0, -1, 0]);
  };
  // a box standing at (x, y, z), w across, h tall, d deep, turned by `a` (its w axis points along (cos a, sin a))
  const rect = (x, z, w, d, a = 0) => { const c = Math.cos(a), s = Math.sin(a); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [x + i * w / 2 * c - j * d / 2 * s, z + i * w / 2 * s + j * d / 2 * c]); };
  const box = (m, x, y, z, w, h, d, a = 0, open = false, mTop = m) => { const r = rect(x, z, w, d, a); solid(m, r.map((p) => [p[0], y, p[1]]), r.map((p) => [p[0], y + h, p[1]]), open, mTop); };
  // a straight bar from p to q ([x, y, z]; y at its bottom), w wide and h tall
  const bar = (m, p, q, w, h) => {
    const l = Math.hypot(q[0] - p[0], q[2] - p[2]) || 1, nx = -(q[2] - p[2]) / l * w / 2, nz = (q[0] - p[0]) / l * w / 2;
    const lo = [[p[0] - nx, p[1], p[2] - nz], [q[0] - nx, q[1], q[2] - nz], [q[0] + nx, q[1], q[2] + nz], [p[0] + nx, p[1], p[2] + nz]];
    solid(m, lo, lo.map((v) => [v[0], v[1] + h, v[2]]));
  };
  const flat = (m, pts, y) => {                                // level ground or deck of any outline
    const v = pts.map((p) => new THREE.Vector2(p[0], p[1]));
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) face(m, t.map((i) => [pts[i][0], y, pts[i][1]]), [0, 1, 0]);
  };
  // repeated parts
  const inst = {};
  const put = (kind, x, y, z, a = 0, sx = 1, sy = 1, sz = 1) => { (inst[kind] ||= []).push([x, y, z, a, sx, sy, sz]); };

  // ---- rails and walls ----
  const rail = (a, b, y, h = 1.1) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 2.4));
    for (const k of [h - 0.06, h * 0.52]) bar("rail", [a[0], y + k, a[1]], [b[0], y + k, b[1]], 0.06, 0.06);
    for (let i = 0; i <= n; i++) put("post", a[0] + (b[0] - a[0]) * i / n, y, a[1] + (b[1] - a[1]) * i / n, 0, 1, h - 0.07, 1);
  };
  // A closed wall from a to b, facing left of that direction: a white backing, light-blue panels 6 cm proud of it with thin white
  // joints, a white base and coping and a thin red line under the coping. holes: [from, to, height] along it.
  const wall = (a, b, y1, { y0 = 0, holes = [], plain = false, top = true, wide = 2.44 } = {}) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l, out = [dz, 0, -dx];
    const at = (s, o = 0) => [a[0] + dx * s + dz * o, a[1] + dz * s - dx * o];
    const q = (m, s0, s1, lo, hi, o) => { const p = at(s0, o), r = at(s1, o); face(m, [[p[0], lo, p[1]], [r[0], lo, r[1]], [r[0], hi, r[1]], [p[0], hi, p[1]]], out); };
    const slab = (m, s0, s1, lo, hi, o) => { const c = [at(s0, 0.02), at(s1, 0.02), at(s1, o), at(s0, o)]; solid(m, c.map((p) => [p[0], lo, p[1]]), c.map((p) => [p[0], hi, p[1]])); };
    let s = 0;
    for (const [h0, h1, hh] of holes) { q("whiteShade", s, h0, y0, y1, 0); q("whiteShade", h0, h1, hh, y1, 0); s = h1; }
    q("whiteShade", s, l, y0, y1, 0);
    if (top) { slab("white", 0, l, y1 - 0.42, y1 + 0.06, 0.16); slab("red", top === true && l < 7 ? 0.2 : 0.03, l - 0.2, y1 - 0.62, y1 - 0.46, 0.12); }
    if (plain) return;
    const lo = y0 + 0.3, hi = top ? y1 - 0.68 : y1 - 0.12, spans = []; s = 0.2;                 // (white corner strips keep neighboring walls' panels apart)
    for (const h of holes) { spans.push([s, h[0], lo]); spans.push([h[0], h[1], h[2] + 0.12]); s = h[1]; } spans.push([s, l - 0.2, lo]);
    for (const [s0, s1, from] of spans) {
      const n = Math.max(1, Math.round((s1 - s0) / wide)), w = (s1 - s0) / n;
      if (hi - from > 0.3 && s1 - s0 > 0.4) for (let i = 0; i < n; i++) { const r = rnd(); slab(r < 0.56 ? "blue" : r < 0.82 ? "bluePale" : "blueDeep", s0 + i * w + 0.04, s0 + (i + 1) * w - 0.04, from, hi, 0.06); }
    }
  };

  // ---- a stand: rows of seats rising away from the field ----
  // A to B is the foot of its first row, n the way back from the field; mA and mB say how each end moves per metre back (so angled
  // corners meet on the bisector). `mouths` are entries through the rows: [middle, first row, last row], measured from A.
  const rake = ({ A, B, n, mA = n, mB = n, rows, tread = TREAD, rise = RISE, y0, base = 0, aisles = [], mouths = [], ends = [0, 0], step = 0.6, front = true }) => {
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / l, (B[1] - A[1]) / l], W = 2.3;
    const at = (s, d) => [A[0] + u[0] * s + n[0] * d, A[1] + u[1] * s + n[1] * d];
    const sA = (d) => (mA[0] * u[0] + mA[1] * u[1]) * d, sB = (d) => l + (mB[0] * u[0] + mB[1] * u[1]) * d;
    const q = (m, s0, s1, d0, d1, y, yb) => {                  // a tread (yb undefined) or a riser from yb up to y
      const p = at(s0, d0), r = at(s1, d0);
      if (yb === undefined) { const v = at(sB(0) === s1 ? s1 : s1, d1), w = at(s0, d1); face(m, [[p[0], y, p[1]], [r[0], y, r[1]], [v[0], y, v[1]], [w[0], y, w[1]]], [0, 1, 0]); }
      else face(m, [[p[0], yb, p[1]], [r[0], yb, r[1]], [r[0], y, r[1]], [p[0], y, p[1]]], [-n[0], 0, -n[1]]);
    };
    const facing = Math.atan2(-n[0], -n[1]);                   // turns a seat's +z toward the field
    for (let i = 0; i < rows; i++) {
      const d0 = i * tread, d1 = d0 + tread, y = y0 + i * rise, open = mouths.filter((m) => i >= m[1] && i <= m[2]).map((m) => [m[0] - W / 2, m[0] + W / 2]);
      // the row in pieces, between the entries: its two ends slope with the corner
      let s = null; const cuts = [...open, null];
      for (const c of cuts) {
        const f0 = s ?? sA(d0), b0 = s ?? sA(d1), f1 = c ? c[0] : sB(d0), b1 = c ? c[0] : sB(d1);
        const pa = at(f0, d0), pb = at(f1, d0), pc = at(b1, d1), pd = at(b0, d1);
        face("tread", [[pa[0], y, pa[1]], [pb[0], y, pb[1]], [pc[0], y, pc[1]], [pd[0], y, pd[1]]], [0, 1, 0]);
        if (i || front) q("riser", f0, f1, d0, d0, y, i ? y - rise : base);
        s = c ? c[1] : null;
      }
      // above an entry, the riser over its back wall is drawn with the entry
      ends.forEach((e, k) => { if (!e) return; const p = k ? at(sB(d0), d0) : at(sA(d0), d0), r = k ? at(sB(d1), d1) : at(sA(d1), d1), yb = e === true ? base : e < 0 ? y + e : e;
        face("whiteShade", [[p[0], yb, p[1]], [r[0], yb, r[1]], [r[0], y, r[1]], [p[0], y, p[1]]], [u[0] * (k ? 1 : -1), 0, u[1] * (k ? 1 : -1)]); });
      // seats, in blocks between the aisles
      const lo = Math.max(sA(d0), sA(d1)) + 0.3, hi = Math.min(sB(d0), sB(d1)) - 0.3, gaps = [...aisles.map((a) => [a - 0.65, a + 0.65]), ...open.map(([a, b]) => [a - 0.25, b + 0.25])].sort((a, b) => a[0] - b[0]);
      let t = lo;
      for (const [g0, g1] of [...gaps, [hi, hi]]) {
        const w = Math.min(g0, hi) - t, k = Math.floor(w / step), pad = (w - k * step) / 2;
        for (let j = 0; j < k; j++) { const p = at(t + pad + (j + 0.5) * step, d0 + tread * 0.72); put("seat", p[0], y, p[1], facing); }
        t = Math.max(t, g1);
      }
      // aisle steps, half a riser each
      if (i < rows - 1) for (const a of aisles) if (a > lo && a < hi && !open.some(([p, r]) => a > p - 0.6 && a < r + 0.6)) { const p = at(a, d1 - tread * 0.25); box("white", p[0], y, p[1], 1.15, rise / 2, tread * 0.5 - 0.03, Math.atan2(u[1], u[0]), true); }
    }
    // the entries: a dark way in under the rows behind, with low white walls up its sides
    for (const [c, r0, r1] of mouths) {
      const d0 = r0 * tread, d1 = (r1 + 1) * tread, yf = y0 + r0 * rise - (r0 ? rise : 0) + 0.03, yt = y0 + (r1 + 1) * rise;
      const P = (s, d, y) => { const p = at(s, d); return [p[0], y, p[1]]; }, s0 = c - W / 2, s1 = c + W / 2;
      face("dark", [P(s0, d0, yf), P(s1, d0, yf), P(s1, d1, yf), P(s0, d1, yf)], [0, 1, 0]);
      face("dark", [P(s0, d1, yf), P(s1, d1, yf), P(s1, d1, yt - rise), P(s0, d1, yt - rise)], [-n[0], 0, -n[1]]);
      for (const [s, k] of [[s0, 1], [s1, -1]]) {
        face("dark", [P(s, d0, yf), P(s, d1, yf), P(s, d1, yt), P(s, d0, yf + rise)], [u[0] * k, 0, u[1] * k]);
        const e = s + 0.04 * k, t = s - 0.1 * k, lo = [P(e, d0 - 0.04, yf), P(t, d0 - 0.04, yf), P(t, d1 - 0.04, yt - rise), P(e, d1 - 0.04, yt - rise)];   // (4 cm into the entry, clear of its dark side)
        solid("white", lo, lo.map((v, i) => [v[0], v[1] + (i === 0 || i === 1 ? 1.15 : 1.0), v[2]]));
      }
      bar("white", P(s0 - 0.12, d1 - 0.06, yt - 0.02), P(s1 + 0.12, d1 - 0.06, yt - 0.02), 0.12, 0.8);
    }
  };

  // ---- the bowl ----
  const K = Math.tan(Math.PI / 8), dN = [8.8, 9.0], dl = Math.hypot(...dN), diag = [dN[0] / dl, dN[1] / dl];
  const NV = [14.4, -55], NE = [23.4, -46.2], SE = [23.4, 46.2], SV = [14.4, 55], BACK = 14 * TREAD;
  const mitre = (a, b) => { const k = 1 + a[0] * b[0] + a[1] * b[1]; return [(a[0] + b[0]) / k, (a[1] + b[1]) / k]; };
  const n1 = [0, -1], n2 = [diag[0], -diag[1]], n3 = [1, 0], n4 = [diag[0], diag[1]], n5 = [0, 1];
  const mNV = mitre(n1, n2), mNE = mitre(n2, n3), mSE = mitre(n3, n4), mSV = mitre(n4, n5);
  const go = (v, m, d = BACK) => [v[0] + m[0] * d, v[1] + m[1] * d];
  const WX = -15.9;                                            // the north and south stands' west end
  const evenly = (from, to, n) => Array.from({ length: n }, (_, i) => from + (to - from) * i / (n - 1));
  // the north and south stands (half a metre above their neighbors), two entries each
  for (const [k, V, n, m] of [[-1, NV, n1, mNV], [1, SV, n5, mSV]])
    rake({ A: [WX, 55 * k], B: V, n, mB: m, rows: 14, y0: FRONT + 0.5, aisles: [0.75, 9.6, 15.15, 20.7, 29.4], mouths: [[9.6, 4, 9], [20.7, 4, 9]], ends: [true, -0.5] });
  rake({ A: NV, B: NE, n: n2, mA: mNV, mB: mNE, rows: 14, y0: FRONT, aisles: [6.3], ends: [0, 0] });
  rake({ A: SE, B: SV, n: n4, mA: mSE, mB: mSV, rows: 14, y0: FRONT, aisles: [6.3], ends: [0, 0] });
  // the east stand: 14 rows with four entries, a walkway, 6 steeper rows
  const eastMouths = [-20.8, -6.6, 7.6, 21.8].map((z) => z + 46.2);
  rake({ A: NE, B: SE, n: n3, mA: mNE, mB: mSE, rows: 14, y0: FRONT, aisles: [6, 15.8, ...eastMouths, 32.5, 46.7, 60.9, 76.6, 86.4].sort((a, b) => a - b), mouths: eastMouths.map((s) => [s, 4, 9]) });
  const UX = 37.6, UT = 0.9, UR = 0.46;
  rake({ A: [UX, -36.2], B: [UX, 31], n: n3, rows: 6, tread: UT, rise: UR, y0: 5.7, base: D, aisles: evenly(0.75, 66.45, 8), ends: [true, true] });
  for (const s of evenly(0.75, 66.45, 8)) box("white", UX - 0.3, D, -36.2 + s, 0.58, 0.4, 1.15, 0, true);
  // the west stand: 11 rows with two entries, up to the deck in front of the hospitality building
  const WR = (D - 1.1) / 10;
  rake({ A: [-24.6, 46.4], B: [-24.6, -46.2], n: [-1, 0], rows: 11, tread: 0.8, rise: WR, y0: 1.1, aisles: [0.8, 9.5, 18.5, 27.5, 36.5, 47.5, 58.5, 67.5, 76, 84, 91.8], mouths: [[36.5, 3, 8], [58.5, 3, 8]], ends: [true, true] });

  // decks: the north and south stands' at DN, the rest at D, with a riser and two steps where they meet
  const oN = [20.8, -70.4], oS = [21.4, 70], xB = go([0, -55], n1)[1];
  flat("deck", [[WX, xB], [-24.9, -70.4], oN, go(NV, mNV)], DN);
  flat("deck", [[WX, -xB], go(SV, mSV), oS, [-23.5, 70]], DN);
  flat("deck", [go(NV, mNV), oN, [39, -54.7], [47.2, -54.7], [47.2, -36.2], [UX, -36.2], [UX, 31], [47.2, 31], [47.2, 54.4], [38.5, 54.4], oS, go(SV, mSV), go(SE, mSE), go(NE, mNE)], D);
  flat("deck", [[WX, xB], [-24.9, -70.4], [-41.3, -54.5], [-41.3, -50.8], [-46.5, -50.8], [-46.5, -46.2], [-33.4, -46.2]], D);
  flat("deck", [[WX, -xB], [-23.5, 70], [-40.4, 55.2], [-40.4, 52.3], [-45.3, 52.3], [-45.3, 46.4], [-33.4, 46.4]], D);
  flat("deck", [[-33.4, -46.2], [-56.3, -46.2], [-56.3, -29.4], [-40.7, -29.4], [-40.7, 30.8], [-56.3, 30.8], [-56.3, 46.4], [-33.4, 46.4]], D);
  for (const [a, b, to] of [[[WX, xB], [-24.9, -70.4], -1], [[WX, -xB], [-23.5, 70], -1], [go(NV, mNV), oN, 1], [go(SV, mSV), oS, 1]]) {
    face("whiteShade", [[a[0], D, a[1]], [b[0], D, b[1]], [b[0], DN, b[1]], [a[0], DN, a[1]]], [to, 0, 0]);
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], nx = Math.sign(-u[1]) === to ? [-u[1], u[0]] : [u[1], -u[0]];
    box("white", a[0] + u[0] * 3 + nx[0] * 0.35, D, a[1] + u[1] * 3 + nx[1] * 0.35, 2.2, 0.25, 0.66, Math.atan2(u[1], u[0]), true);
    for (const [s0, s1] of [[0.1, 1.8], [4.2, l - 0.1]]) rail([a[0] + u[0] * s0, a[1] + u[1] * s0], [a[0] + u[0] * s1, a[1] + u[1] * s1], DN);
  }

  // the outer walls, clockwise so they face out, with rails on the decks behind them
  const P = OUTLINE, run = (pts, y, o) => { for (let i = 0; i < pts.length - 1; i++) { wall(pts[i], pts[i + 1], y, o); } };
  const railIn = (pts, y) => {                                  // a rail 0.12 m in from the wall
    for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l * 0.12, nz = (b[0] - a[0]) / l * 0.12;
      rail([a[0] + nx + (b[0] - a[0]) / l * 0.12, a[1] + nz + (b[1] - a[1]) / l * 0.12], [b[0] + nx - (b[0] - a[0]) / l * 0.12, b[1] + nz - (b[1] - a[1]) / l * 0.12], y + 0.06); }
  };
  const outer = [
    [[[-45.3, 46.4], [-56.3, 46.4], [-56.3, 30.8]], D], [[[-56.3, -29.4], [-56.3, -46.2], [-46.5, -46.2], [-46.5, -50.8]], D], [[[-41.3, -50.8], [-41.3, -54.5]], D],
    [[[-24.9, -70.4], oN], DN], [[oN, [39, -54.7], [47.2, -54.7], [47.2, -36.2]], D], [[[47.2, 31], [47.2, 54.4], [38.5, 54.4], oS], D], [[oS, [-23.5, 70]], DN],
    [[[-23.5, 70], [-40.4, 55.2]], D], [[[-45.3, 52.3], [-45.3, 46.4]], D]];
  for (const [pts, y] of outer) { run(pts, y); railIn(pts, y); }
  for (const [a, b] of [[[-46.5, -50.8], [-41.3, -50.8]], [[-40.4, 55.2], [-40.4, 52.3]], [[-40.4, 52.3], [-45.3, 52.3]]]) wall(a, b, D, { plain: true });   // beside the stair towers
  // the east blocks' inner sides, where stairs come up; the east stand's back between them
  // the upper rows lean out over open ground, as in Populous's southeast view (the user's choice over page 12's solid wall): a
  // set-back wall below, a sloping underside of plain closed panels, a fascia along the top
  const BX = 38.4, LO = 4.3, HI = 6.7, under = (x) => LO + (HI - LO) * (x - BX) / (43.6 - BX);
  wall([47.2, -36.2], [BX, -36.2], D); wall([BX, 31], [47.2, 31], D);
  wall([BX, -36.2], [BX, 31], LO, { top: false }); wall([43.6, -36.2], [43.6, 31], 8.15, { y0: HI });
  face("riser", [[BX, LO, -36.2], [43.6, HI, -36.2], [43.6, HI, 31], [BX, LO, 31]], [1, -1, 0]);
  for (let i = 0; i < 16; i++) { const z0 = -36.2 + i * 4.2 + 0.06, z1 = z0 + 4.08; for (const [x0, x1] of [[BX + 0.15, 40.95], [41.05, 43.5]]) face("white", [[x0, under(x0) - 0.05, z0], [x1, under(x1) - 0.05, z0], [x1, under(x1) - 0.05, z1], [x0, under(x0) - 0.05, z1]], [1, -1, 0]); }
  const backTop = 5.7 + 5 * UR;
  flat("deck", [[UX + 6 * UT, -36.2], [43.6, -36.2], [43.6, 31], [UX + 6 * UT, 31]], backTop); rail([43.4, -36.1], [43.4, 30.9], 8.15);
  for (const z of [-36.2, 31]) face("whiteShade", [[UX + 6 * UT, D, z], [43.6, D, z], [43.6, backTop, z], [UX + 6 * UT, backTop, z]], [0, 0, Math.sign(z)]);
  // the inner walls of the plain corners, facing the field
  rail([-33.3, -46.1], [WX + 0.1, xB + 0.1], D); rail([-33.3, 46.3], [WX + 0.1, -xB - 0.1], D);
  wall([-33.4, 46.4], [WX, -xB], D);
  // the northwest corner, with the tunnel to the field through it
  const oA = [-41.3, -54.5], oB = [-24.9, -70.4], iA = [WX, xB], iB = [-33.4, -46.2], lerp = (a, b, s) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) * s / l, a[1] + (b[1] - a[1]) * s / l]; };
  const TH = 3.6, li = Math.hypot(iB[0] - iA[0], iB[1] - iA[1]), o0 = 11.2, i0 = li - 16.2;
  wall(oA, oB, D, { holes: [[o0, o0 + 5, TH]] }); railIn([oA, oB], D); wall(iA, iB, D, { holes: [[i0, i0 + 5, TH]] });
  const t1 = lerp(oA, oB, o0), t2 = lerp(oA, oB, o0 + 5), t3 = lerp(iA, iB, i0), t4 = lerp(iA, iB, i0 + 5), v3 = (p, y) => [p[0], y, p[1]];
  face("dark", [v3(t1, 0), v3(t4, 0), v3(t4, TH), v3(t1, TH)], [1, 0, -1]); face("dark", [v3(t2, 0), v3(t3, 0), v3(t3, TH), v3(t2, TH)], [-1, 0, 1]);
  face("dark", [v3(t1, TH), v3(t2, TH), v3(t3, TH), v3(t4, TH)], [0, -1, 0]); flat("apron", [t1, t2, t3, t4], 0.24);
  // red frames round the tunnel's two mouths
  for (const [a, b, o] of [[t1, t2, [-0.7, -0.7]], [t4, t3, [0.7, 0.7]]]) { const f = (p) => [p[0] + o[0] * 0.2, p[1] + o[1] * 0.2]; const [p, q] = [f(a), f(b)], w = Math.atan2(b[1] - a[1], b[0] - a[0]); box("red", p[0], 0, p[1], 0.3, TH + 0.3, 0.3, w); box("red", q[0], 0, q[1], 0.3, TH + 0.3, 0.3, w); bar("red", [p[0], TH, p[1]], [q[0], TH, q[1]], 0.26, 0.28); }

  // ---- low platforms in front of the north and south stands ----
  for (const k of [-1, 1]) {
    box("white", -0.15, 0, k * 52.1, 29.4, 0.6, 4.9, 0, true, "deck"); box("red", -0.15, 0.42, k * 49.6, 29.44, 0.1, 0.06);
    for (let i = 0; i < 7; i++) { const x = -12.6 + i * 4.15; put("table", x, 0.6, k * 51.6); for (const s of [-1, 1]) box("bluePale", x + s * 0.95, 0.6, k * 51.6, 0.55, 0.42, 0.55); }
  }

  // ---- stairs, towers and the ramp ----
  // a flight from (x, z) at height y down to the ground, heading (dx, dz)
  const flight = (x, z, y, dx, dz, w, going = 0.3) => {
    const n = Math.round(y / 0.18), h = y / n, a = Math.atan2(dz, dx), sx = -dz * w / 2, sz = dx * w / 2, L = n * going;
    for (let i = 1; i < n; i++) { const s = (i - 0.5) * going; box("riser", x + dx * s, Math.max(0, y - i * h - 0.35), z + dz * s, going, Math.min(0.35, y - i * h), w - 0.1, a, true, "deck"); }
    for (const k of [-1, 1]) {
      const p = [x + sx * k, z + sz * k], q = [p[0] + dx * L, p[1] + dz * L];
      bar("white", [p[0], y - 0.5, p[1]], [q[0], -0.3 + 0.3, q[1]], 0.09, 0.55); bar("rail", [p[0], y + 1, p[1]], [q[0], 1, q[1]], 0.06, 0.06); bar("rail", [p[0], y + 0.5, p[1]], [q[0], 0.5, q[1]], 0.05, 0.05);
      for (let i = 0; i <= 4; i++) put("post", p[0] + dx * L * i / 4, y * (1 - i / 4), p[1] + dz * L * i / 4, 0, 1, 1, 1);
    }
  };
  flight(45.5, -36.05, D, 0, 1, 2.6); flight(45.5, 30.85, D, 0, -1, 2.6);
  flight(-50.2, -46.4, D, 0, -1, 2.4);                          // off the west deck's north side, as on page 9
  flight(-49, 46.55, D, 0, 1, 2.6);                             // and one off the west deck's south side (assumed)
  // two closed stair towers by the west deck: red, with white landing bands and a flat white cap
  for (const [x, z, k] of [[-43.9, -52.45, -1], [-42.85, 53.7, 1]]) {
    box("red", x, 0, z, 4.7, 10.6, 3.1, 0, true); box("white", x, 10.6, z, 5.0, 0.35, 3.4);
    for (const y of [3.3, 7.4]) box("white", x, y, z, 4.86, 0.28, 3.26);
    box("glass", x, 7.95, z, 3.4, 2.1, 3.2); box("glass", x, 4.1, z, 3.4, 2.7, 3.2); box("dark", x, 0.05, z + k * 1.53, 1.9, 2.4, 0.12);
    for (const o of [-0.85, 0, 0.85]) box("mullion", x + o, 7.9, z, 0.08, 2.2, 3.26);
  }
  // the long ramp up to the northwest corner's deck
  const rA = [-50.0, -71.6], rB = [-37.05, -58.9], rl = Math.hypot(rB[0] - rA[0], rB[1] - rA[1]), rn = [-(rB[1] - rA[1]) / rl * 1.15, (rB[0] - rA[0]) / rl * 1.15];
  const rr = [[rA, 1], [rB, 1], [rB, -1], [rA, -1]].map(([p, k]) => [p[0] + rn[0] * k, p[1] + rn[1] * k]);
  solid("blue", rr.map((p) => [p[0], 0, p[1]]), rr.map((p, i) => [p[0], i === 0 || i === 3 ? 0.08 : D + 0.08, p[1]]), true, "deck");
  for (const k of [1, -1]) { const p = [rA[0] + rn[0] * k * 0.93, rA[1] + rn[1] * k * 0.93], q = [rB[0] + rn[0] * k * 0.93, rB[1] + rn[1] * k * 0.93];
    for (const h of [0.55, 1.08]) bar("rail", [p[0], h, p[1]], [q[0], D + h, q[1]], 0.06, 0.06);
    for (let i = 0; i <= 8; i++) put("post", p[0] + (q[0] - p[0]) * i / 8, (D + 0.08) * i / 8, p[1] + (q[1] - p[1]) * i / 8, 0, 1, 1.02, 1); }

  // ---- the three-tiered hospitality and press building ----
  const X0 = -56.7, X1 = -40.7, Z0 = -29.4, Z1 = 30.8, XM = (X0 + X1) / 2, EAVE = 12.8, RIDGE = 15.6, BAYS = 12, bay = (Z1 - Z0) / BAYS, tiers = [0, D, 8.85, EAVE];
  for (const [x, k, from] of [[X1, 1, 1], [X0, -1, 0]]) {      // the long sides: the field's (k = 1) and the street's
    face("glass", [[x - k * 0.3, tiers[from], Z0], [x - k * 0.3, tiers[from], Z1], [x - k * 0.3, EAVE, Z1], [x - k * 0.3, EAVE, Z0]], [k, 0, 0]);
    for (let i = 0; i <= BAYS; i++) box("white", x - k * 0.17, tiers[from], Math.min(Math.max(Z0 + i * bay, Z0 + 0.2), Z1 - 0.2), 0.46, EAVE - tiers[from], 0.4);
    for (let t = from; t < 4; t++) { const y = t === 3 ? EAVE - 0.45 : tiers[t]; box("white", x - k * 0.14, y, (Z0 + Z1) / 2, 0.5, t === 0 ? 0.3 : 0.45, Z1 - Z0 - 0.02); }
    for (let t = Math.max(from, 1); t < 3; t++) for (let i = 0; i < BAYS; i++) for (const f of [1 / 3, 2 / 3]) box("mullion", x - k * 0.24, tiers[t] + 0.45, Z0 + (i + f) * bay, 0.14, tiers[t + 1] - tiers[t] - 0.45, 0.09);
  }
  for (let i = 0; i < BAYS; i++) {                              // the street side's ground tier: blue panels, a door in every third bay
    const z = Z0 + (i + 0.5) * bay, door = i % 3 === 1;
    for (const s of [-1, 1]) box(i % 2 ? "blue" : "bluePale", X0 + 0.2, 0.3, z + s * (door ? 1.68 : 1.18), 0.22, D - 0.36, door ? 1.2 : 2.2);
    if (door) { box("white", X0 + 0.2, 2.7, z, 0.26, D - 2.76, 2.1); box("red", X0 - 0.35, 2.75, z, 1.3, 0.14, 2.5); }
  }
  // a walk-out balcony on the field side's top tier
  box("white", X1 + 0.75, 8.95, (Z0 + Z1) / 2, 1.3, 0.22, Z1 - Z0 - 0.4); rail([X1 + 1.3, Z0 + 0.3], [X1 + 1.3, Z1 - 0.3], 9.17);
  for (let i = 0; i <= BAYS; i += 2) box("white", X1 + 1.25, D, Math.min(Math.max(Z0 + i * bay, Z0 + 0.4), Z1 - 0.4), 0.16, 4.05, 0.16);
  for (const z of [Z0, Z1]) {                                   // the gables: white, with a strip of windows on each upper tier
    const k = Math.sign(z);
    face("white", [[X0, 0, z], [X1, 0, z], [X1, EAVE, z], [XM, RIDGE, z], [X0, EAVE, z]], [0, 0, k]);
    for (const y of [D + 0.02, 8.85]) box("whiteShade", XM, y, z + k * 0.04, X1 - X0, 0.3, 0.1);
    for (let i = 0; i < 5; i++) for (const y of [D + 0.75, 9.5]) { const x = X0 + 2.2 + i * 2.9, d = y < 8 && i === 3; box("glass", x, d ? D + 0.02 + 0.3 : y, z + k * 0.03, 2.2, d ? 2.75 : 2.3, 0.1); }
    box("blue", XM, EAVE - 0.38, z + k * 0.05, X1 - X0 - 0.06, 0.35, 0.12);
  }
  // the roof: two white slopes with thin seams, light-blue eaves, a ridge cap
  const OV = 0.55, slope = (RIDGE - EAVE) / (X1 - XM), ye = EAVE - OV * slope;
  for (const k of [-1, 1]) {
    const e = XM + k * (X1 - XM + OV), lo = [[e, ye, Z0 - OV], [XM, RIDGE, Z0 - OV], [XM, RIDGE, Z1 + OV], [e, ye, Z1 + OV]];
    solid("roof", lo.map((p) => [p[0], p[1] + 0.02, p[2]]), lo.map((p) => [p[0], p[1] + 0.24, p[2]]));
    box("blue", e + k * 0.05, ye - 0.05, (Z0 + Z1) / 2, 0.12, 0.34, Z1 - Z0 + 2 * OV);
    for (let i = 0; i <= BAYS * 2; i++) { const z = Z0 + i * bay / 2; bar(i % 2 ? "whiteShade" : "riser", [e - k * 0.02, ye + 0.22, z], [XM + k * 0.16, RIDGE + 0.17, z], 0.09, 0.09); }
  }
  box("whiteShade", XM, RIDGE + 0.12, (Z0 + Z1) / 2, 0.5, 0.24, Z1 - Z0 + 2 * OV + 0.06);
  for (const z of [-22, -12, 16, 26]) { box("white", X0 - 2.3, 0.1, z, 2.2, 1.7, 3.4, 0, false, "steel"); box("dark", X0 - 2.3, 1.82, z, 1.4, 0.08, 1.4); box("whiteShade", X0 - 0.75, 1.0, z, 1.1, 0.5, 0.6); }   // air handlers at the foot

  // ---- glass-fronted boxes on the north and south decks; shade canopies on the west deck ----
  for (const k of [-1, 1]) for (const [x, w] of [[11.1, 4.7], [0.35, 9.7], [-10.75, 4.9]]) {
    const z = k * 67.3, d = 3.8, h = 2.55;
    box("glass", x, DN, z, w - 0.2, h, d - 0.2, 0, true); box("white", x, DN + h, z, w + 1, 0.22, d + 1.1); box("blue", x, DN + h + 0.03, z - k * (d / 2 + 0.6), w + 1.02, 0.16, 0.1);
    box("white", x, DN, z, w, 0.14, d); box("bluePale", x, DN + 0.14, z + k * (d / 2 - 0.02), w - 0.1, h - 0.14, 0.14);
    for (let i = 0, n = Math.round(w / 1.6); i <= n; i++) box("mullion", x - w / 2 + 0.06 + (w - 0.12) * i / n, DN + 0.14, z - k * (d / 2 - 0.06), 0.12, h - 0.14, 0.12);
    for (const s of [-1, 1]) for (const f of [-0.45, 0.45]) box("mullion", x + s * (w / 2 - 0.06), DN + 0.14, z + f * (d - 0.3), 0.12, h - 0.14, 0.12);
    if (w > 6) box("dark", x + 1.6, DN + 0.14, z - k * (d / 2 - 0.08), 1.3, 2.1, 0.09);
  }
  const canopy = (x, z, w, d, y) => { for (const i of [-1, 1]) for (const j of [-1, 1]) box("white", x + i * (w / 2 - 0.15), y, z + j * (d / 2 - 0.15), 0.12, 2.6, 0.12); box("white", x, y + 2.6, z, w, 0.18, d); box("blue", x, y + 2.52, z, w + 0.1, 0.14, d + 0.1); };
  for (const [x, z] of [[-39, -41.5], [-45, -41.5], [-39, 38.5], [-45, 38.5]]) { canopy(x, z, 4.4, 5, D); for (const o of [-1.2, 1.2]) put("table", x, D, z + o); }
  for (const [x, z] of [[-52, -36], [-52, -42], [-52, 37], [-52, 42.5], [43, -50], [43, -43], [43, 37], [43, 43.5], [43, 49.5], [30, -59], [30, 58.5], [-27, -62], [-35, -54.5], [-30, 57]]) put("umbrella", x, D, z);

  // ---- the field ----
  flat("apron", [[-24.5, -46.2], [-33.4, -46.2], [WX, xB], [WX, -55], NV, NE, SE, SV, [WX, 55], [WX, -xB], [-33.4, 46.4], [-24.5, 46.4]], 0.18);
  const FX = 18.1, FZ = 45.2, L = [-38.9, -19.5, 0, 19.5, 38.8];
  for (let i = 0; i < 2; i++) { const [a, b] = i ? [L[4], FZ] : [-FZ, L[0]]; flat("turfEnd", [[-FX, a], [FX, a], [FX, b], [-FX, b]], 0.24); }
  for (let i = 0; i < 16; i++) { const a = L[0] + (L[4] - L[0]) * i / 16, b = L[0] + (L[4] - L[0]) * (i + 1) / 16; flat(i % 2 ? "turf" : "turfLight", [[-FX, a], [FX, a], [FX, b], [-FX, b]], 0.24); }
  const strip = (x0, x1, z0, z1) => flat("line", [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], 0.27);
  for (const z of L) strip(-FX + 0.15, FX - 0.15, z - 0.09, z + 0.09);
  for (const k of [-1, 1]) { strip(k * FX - 0.15, k * FX + 0.15, -FZ - 0.15, FZ + 0.15); strip(-FX + 0.15, FX - 0.15, k * FZ - 0.15, k * FZ + 0.15); }
  for (const x of [-FX - 0.3, FX + 0.3]) for (const z of [-FZ, L[0], L[4], FZ]) box("red", x, 0.18, z, 0.14, 0.5, 0.14);
  for (const z of [-16, 16]) { box("seat", -21.4, 0.55, z, 0.45, 0.08, 11); for (const o of [-5, -1.7, 1.7, 5]) box("steel", -21.4, 0.18, z + o, 0.3, 0.37, 0.1); }   // team benches

  // ---- video boards ----
  for (const [x, z, a, s, c] of [[32.4, -64.6, Math.atan2(12.6, 13.1), 1, 18.2], [-34.1, 64.5, Math.atan2(12.6, 12.9), -1, 18]]) {
    const u = [Math.cos(a), Math.sin(a)], f = [-u[1] * s, u[0] * s];   // along the board, and toward the field
    const at = (i, o) => [x + u[0] * i + f[0] * o, z + u[1] * i + f[1] * o], y0 = 8.6, h = 10.5;
    box("white", x, y0, z, c, h, 1.2, a);
    const [bx, bz] = at(0, 0.66), [sx, sz] = at(0, 0.72); box("red", bx, y0 - 0.05, bz, c + 0.1, h + 0.1, 0.2, a); box("screen", sx, y0 + 0.45, sz, c - 0.9, h - 0.9, 0.24, a);
    for (let i = 0; i < 6; i++) { const [px, pz] = at((i - 2.5) * c / 6, -0.64); box(["blue", "bluePale", "blueDeep"][i % 3], px, y0 + 0.4, pz, c / 6 - 0.12, h - 0.8, 0.12, a); }   // the back
    for (const i of [-4.6, 4.6]) { const [px, pz] = at(i, -0.1); box("steel", px, 0, pz, 0.75, y0, 0.75, a, true); box("whiteShade", px, 0, pz, 1.7, 0.7, 1.7, a, true); }
    const [p, q] = [at(-4.6, -0.1), at(4.6, -0.1)]; bar("steel", [p[0], 0.7, p[1]], [q[0], y0 - 0.5, q[1]], 0.22, 0.3); bar("steel", [q[0], 0.72, q[1]], [p[0], y0 - 0.48, p[1]], 0.18, 0.3); bar("steel", [p[0], y0 - 0.55, p[1]], [q[0], y0 - 0.55, q[1]], 0.4, 0.5);
  }

  // ---- four slim light poles (place and height assumed: the lighting page is blank) ----
  for (const [x, z] of [[-55, -57], [-53, 61], [51.5, -61], [51.5, 60]]) {
    const a = Math.atan2(-x, z) , u = [Math.cos(a), Math.sin(a)], r = Math.hypot(x, z), f = [-x / r, -z / r];
    const oct = (w, y) => Array.from({ length: 8 }, (_, i) => [x + w * Math.cos(i * Math.PI / 4), y, z + w * Math.sin(i * Math.PI / 4)]);
    solid("whiteShade", oct(0.36, 0), oct(0.17, 30), true); box("riser", x, 0, z, 1.4, 0.5, 1.4, 0, true);
    for (const y of [27.4, 28.7, 30]) { box("steel", x + f[0] * 0.2, y, z + f[1] * 0.2, 4.6, 0.14, 0.14, a);
      for (let i = 0; i < 5; i++) { const o = (i - 2) * 0.95, p = [x + u[0] * o + f[0] * 0.45, z + u[1] * o + f[1] * 0.45]; box("white", p[0], y - 0.32, p[1], 0.62, 0.5, 0.4, a); box("dark", p[0] + f[0] * 0.2, y - 0.27, p[1] + f[1] * 0.2, 0.52, 0.4, 0.06, a); } }
  }

  // ---- the fan area ----
  if (fanArea) {
    const curve = (pts, n, closed = false) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], 0, p[1])), closed, "centripetal").getPoints(n).map((v) => [v.x, v.z]);
    flat("gravel", FENCE, 0.06);
    flat("paving", PLAZA, 0.06);
    // the paved loop, 5 m wide, from Throop round the south to the river side
    const path = (pts, w, y, n = 72) => { const c = curve(pts, n), e = c.map((p, i) => { const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2]; });
      for (let i = 0; i < c.length - 1; i++) face("paving", [[c[i][0] + e[i][0], y, c[i][1] + e[i][1]], [c[i + 1][0] + e[i + 1][0], y, c[i + 1][1] + e[i + 1][1]], [c[i + 1][0] - e[i + 1][0], y, c[i + 1][1] - e[i + 1][1]], [c[i][0] - e[i][0], y, c[i][1] - e[i][1]]], [0, 1, 0]); };
    path([[-88, -61.6], [-82, -52], [-74, -38], [-72, 0], [-72, 45], [-66, 70], [-46, 86], [-10, 90], [30, 88], [54, 76], [63, 50], [62, 0], [60, -40], [55, -62], [50, -81.6]], 5, 0.12, 96);
    path([[-73.5, 92.1], [-67, 83], [-60, 77]], 7, 0.18, 14); path([[-101.8, -12], [-86, -12], [-72, -10]], 6, 0.18, 10);

    // the fence: light dark mesh on posts, in one piece per side, with gaps at the two entry gates
    const GAPS = { 0: [44, 56], 3: [9.6, 21.6] };              // [side of FENCE]: metres along it
    FENCE.forEach((a, i) => {
      const b = FENCE[(i + 1) % FENCE.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), at = (s) => [a[0] + (b[0] - a[0]) * s / l, a[1] + (b[1] - a[1]) * s / l], gap = GAPS[i];
      for (const [s0, s1] of gap ? [[0, gap[0]], [gap[1], l]] : [[0, l]]) {
        const p = at(s0), q = at(s1), n = Math.max(1, Math.round((s1 - s0) / 3.2));
        face("mesh", [[p[0], 0.12, p[1]], [q[0], 0.12, q[1]], [q[0], 2.36, q[1]], [p[0], 2.36, p[1]]], [1, 0, 0]);
        bar("steel", [p[0], 2.34, p[1]], [q[0], 2.34, q[1]], 0.07, 0.07);
        for (let k = 0; k <= n; k++) { const v = at(s0 + (s1 - s0) * k / n); put("fencePost", v[0], 0, v[1]); }
      }
      if (gap) {                                                // a red portal, white booths and turnstile lanes
        const p = at(gap[0]), q = at(gap[1]), w = Math.atan2(q[1] - p[1], q[0] - p[0]);
        for (const v of [p, q]) box("red", v[0], 0, v[1], 0.7, 4.6, 0.7, w); bar("red", [p[0], 4.6, p[1]], [q[0], 4.6, q[1]], 0.9, 0.7); bar("white", [p[0], 5.32, p[1]], [q[0], 5.32, q[1]], 1.1, 0.14);
        const inn = [-(q[1] - p[1]) / 12, (q[0] - p[0]) / 12], c = at((gap[0] + gap[1]) / 2), k = Math.sign(inn[0] * (0 - c[0]) + inn[1] * (0 - c[1]));
        for (let j = 0; j < 5; j++) { const v = at(gap[0] + 2 + j * 2); box("white", v[0] + inn[0] * k * 1.8, 0.1, v[1] + inn[1] * k * 1.8, 0.35, 1.05, 1.8, w); box("blue", v[0] + inn[0] * k * 1.8, 1.17, v[1] + inn[1] * k * 1.8, 0.4, 0.08, 1.85, w); }
        for (const s of [gap[0] - 3.4, gap[1] + 3.4]) { const v = at(s); tent(v[0] + inn[0] * k * 3.4, v[1] + inn[1] * k * 3.4, 4, 4, w, 2.3); }
      }
    });
    // a white tent with a peaked roof that sweeps up to its point, w by d, on four legs
    function tent(x, z, w, d, a = 0, h = 2.5, walls = false) {
      const at = (f, y) => rect(x, z, w * f, d * f, a).map((p) => [p[0], y, p[1]]), m = Math.min(w, d), up = [[1, 0], [0.62, 0.13], [0.3, 0.3], [0.07, 0.56]].map(([f, r]) => at(f, h + 0.3 + r * m * 0.85));
      const c = [x, 0, z];
      for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const k = (j + 1) % 4, p = [up[i][j], up[i][k], up[i + 1][k], up[i + 1][j]], mid = [(p[0][0] + p[1][0]) / 2 - c[0], 1, (p[0][2] + p[1][2]) / 2 - c[2]]; face(j % 2 ? "roof" : "white", p, [mid[0], 4, mid[2]]); }
      face("red", up[3], [0, 1, 0]);
      solid("blue", at(1.01, h), at(1.01, h + 0.3)); 
      for (const p of rect(x, z, w - 0.2, d - 0.2, a)) box("steel", p[0], 0, p[1], 0.1, h, 0.1, a);
      if (walls) { const r = rect(x, z, w - 0.5, d - 0.5, a); box("whiteShade", (r[0][0] + r[1][0]) / 2, 0.06, (r[0][1] + r[1][1]) / 2, w - 0.6, h - 0.1, 0.1, a); }
      box("wood", x, 0.06, z, w * 0.5, 1.0, 0.7, a);
    }
    tent(-95.6, 21.7, 6.2, 8.8, 0, 2.7, true); tent(5.4, 102.6, 9.9, 5.6, 0, 2.7, true); tent(81.8, 12.7, 6.8, 8.6, -0.22, 2.7, true);
    for (const [x, z] of [[-95.8, 35.2], [-95.6, 44.8], [-96, 54.3], [-97.1, 64.6], [87.3, 44.5], [89.8, 54.1], [89.7, 64.4], [89.2, 75], [89.1, 86.5], [64.5, 102.8], [55, 88], [18.1, 103.1], [27.1, 102.7]]) tent(x, z, 3.2, 3.2, 0, 2.3, true);
    // container bars, open on the side that faces the tables
    const bars = [[-15.5, 74.4, 0.3, "blue", 1], [-7.2, 74, -0.3, "white", 1], [2.3, 74, 0, "red", 1], [11.2, 74, 0, "blueDeep", 1], [77.4, -12.6, 1.42, "blue", 1], [78.4, -4.6, 1.42, "white", 1], [80.2, 3.4, 1.42, "red", 1]];
    for (const [x, z, a, m, k] of bars) {
      const u = [Math.cos(a), Math.sin(a)], f = [-u[1] * k, u[0] * k], at = (i, o) => [x + u[0] * i + f[0] * o, z + u[1] * i + f[1] * o];
      box(m, x, 0.1, z, 6.06, 2.6, 2.44, a, false, "whiteShade");
      const [p, q, r] = [at(0, 1.22), at(0, 1.5), at(0, 1.95)]; box("dark", p[0], 1.1, p[1], 4.6, 1.25, 0.1, a); box("wood", q[0], 1.0, q[1], 4.7, 0.08, 0.5, a);
      box(m === "white" ? "blue" : "white", r[0], 2.42, r[1], 4.7, 0.08, 1.4, a);
      for (let i = -5; i <= 5; i++) { const b = at(i * 0.55, -1.25); box(m, b[0], 0.2, b[1], 0.2, 2.4, 0.08, a); }
      for (let i = 0; i < 3; i++) { const b = at((i - 1) * 1.5, 2.0); box("seat", b[0], 0.08, b[1], 0.36, 0.72, 0.36, a); }
    }
    for (const [x, z, nx, nz, a] of [[-12.6, 80.4, 4, 2, 0], [8.9, 80.6, 4, 2, 0], [67.8, -10.8, 2, 4, 0], [69.9, 3.4, 2, 4, 0], [-84, 27, 2, 5, 0], [-84, 52, 2, 5, 0], [30, 96, 5, 2, 0]])
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const px = x + (i - (nx - 1) / 2) * 3, pz = z + (j - (nz - 1) / 2) * 3; put("picnic", px, 0.06, pz, a); if ((i + j) % 2) put("umbrella", px, 0.06, pz); }
    // young street trees in planters along Throop, Concord and the river, and on the entry plaza
    const trees = [...evenly(-52, -24, 4).map((z) => [-99.6, z]), ...evenly(2, 14, 2).map((z) => [-99.4, z]), [-99, 72], ...evenly(-54, 46, 11).map((x) => [x, 107]), ...evenly(74, 90, 3).map((x) => [x, 106.6]),
      ...evenly(-58, -14, 6).map((z) => [66.5 + (z + 58) * 0.235, z]), [86.4, 26], [89, 36], [-98, 86], [-98, 96], [-97, 105], [-86, 105.4], [-75, 105.6], [-88, 90]];
    for (const [x, z] of trees) { const s = 0.85 + rnd() * 0.4; put("tree", x, 0.06, z, rnd() * 6, s, s * (0.95 + rnd() * 0.2), s); }
  }

  // ---- meshes: one per material, and one InstancedMesh per repeated part ----
  const geo = (pos) => { const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); b.computeVertexNormals(); return b; };
  // (a repeated part is made with the same helpers, near its own origin, and taken back out of the buffers)
  const part = (make) => { const keep = { ...buf }; for (const k in buf) delete buf[k]; make(); const out = Object.entries(buf).map(([m, p]) => [m, geo(p)]); for (const k in buf) delete buf[k]; Object.assign(buf, keep); return out; };
  const PARTS = {
    post: () => box("rail", 0, 0, 0, 0.05, 1, 0.05, 0, true),
    fencePost: () => box("steel", 0, 0, 0, 0.09, 2.42, 0.09, 0, true),
    // an aluminum seat, facing +z: its pan, front lip and back
    seat: () => {
      const w = 0.23, s = [[-w, 0.44, 0.2], [w, 0.44, 0.2], [w, 0.42, -0.17], [-w, 0.42, -0.17]], b = [[-w, 0.82, -0.26], [w, 0.82, -0.26]];
      face("seat", s, [0, 1, 0]); face("seat", [s[0], s[1], [w, 0.34, 0.19], [-w, 0.34, 0.19]], [0, 0, 1]);
      face("seat", [s[3], s[2], b[1], b[0]], [0, 0.2, 1]); face("seat", [[-w, 0.06, -0.24], [w, 0.06, -0.24], [w, 0.82, -0.29], [-w, 0.82, -0.29]], [0, 0, -1]);
    },
    table: () => { box("white", 0, 0.68, 0, 0.8, 0.06, 0.8); box("steel", 0, 0, 0, 0.09, 0.68, 0.09, 0, true); box("steel", 0, 0, 0, 0.45, 0.05, 0.45, 0, true); },
    picnic: () => { box("wood", 0, 0.7, 0, 1.8, 0.06, 0.75); for (const k of [-1, 1]) { box("wood", 0, 0.42, k * 0.72, 1.8, 0.05, 0.28); box("steel", k * 0.65, 0, 0, 0.08, 0.7, 0.5, 0, true); box("steel", k * 0.65, 0.34, 0, 0.07, 0.07, 1.6); } },
    umbrella: () => { const r = (w, y) => Array.from({ length: 8 }, (_, i) => [w * Math.cos((i + 0.5) * Math.PI / 4), y, w * Math.sin((i + 0.5) * Math.PI / 4)]), a = r(1.35, 2.2), t = [0, 2.75, 0];
      a.forEach((p, i) => { const q = a[(i + 1) % 8], m = i % 2 ? "bluePale" : "white"; face(m, [p, q, t], [0, 1, 0]); face("whiteShade", [p, q, [0, 2.68, 0]], [0, -1, 0]); }); box("steel", 0, 0, 0, 0.07, 2.66, 0.07, 0, true); },
    tree: () => { box("white", 0, 0, 0, 1.3, 0.55, 1.3, 0, true, "leaf"); box("wood", 0, 0.55, 0, 0.14, 1.9, 0.14, 0, true);
      for (const [x, y, z, r] of [[0, 3.3, 0, 1.35], [0.45, 4.3, 0.2, 0.95], [-0.5, 3.9, -0.35, 0.95]]) { const b = new THREE.IcosahedronGeometry(r, 1), p = b.getAttribute("position").array; for (let i = 0; i < p.length; i += 9) tri("leaf", ...[0, 3, 6].map((k) => [p[i + k] + x, p[i + k + 1] * 1.08 + y, p[i + k + 2] + z])); b.dispose(); } },
  };
  const parts = Object.fromEntries(Object.keys(inst).map((k) => [k, part(PARTS[k])]));
  for (const [m, pos] of Object.entries(buf)) { const mesh = new THREE.Mesh(geo(pos).applyMatrix4(turn), M[m]); mesh.name = m; mesh.castShadow = mesh.receiveShadow = m !== "mesh"; root.add(mesh); }
  const o = new THREE.Object3D();
  for (const [kind, list] of Object.entries(inst)) for (const [m, geom] of parts[kind]) {
    const im = new THREE.InstancedMesh(geom, M[m], list.length); im.name = `${kind}-${m}`; im.castShadow = im.receiveShadow = true;
    list.forEach(([x, y, z, a, sx, sy, sz], i) => { o.position.set(x, y, z); o.rotation.set(0, a, 0); o.scale.set(sx, sy, sz); o.updateMatrix(); im.setMatrixAt(i, o.matrix.premultiply(turn)); });
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); root.add(im);
  }
  return root;
}
