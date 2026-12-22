// Five new two-flats on the east side of S Trumbull Ave, North Lawndale, Chicago: 1421, 1433, 1435, 1437 and 1443. Part of
// the City's Missing Middle infill program (permits 101072320, 101072326, 101072325, 101072327 and 101072328, issued
// September 30, 2025). Each is a two-story, two-unit frame house over a garden level, with a rear deck and a detached
// two-car garage. All five are drawn finished.
//
// Where the numbers come from (sources and accuracy: trumbull-two-flats.md):
//   - Lots: county parcels, checked against the street centerline and the neighbors' outlines (measured).
//   - House length 15.85 m, width 5.8 m, 5.5 m back from the lot line: March 2026 aerials (measured, about +-0.5 m).
//   - Heights: scaled from door, stair and fence sizes in photos of November 21, 2026 (estimated, about +-0.4 m).
//   - Ground: 181.3 m NAVD88, 2022 LiDAR (measured). y = 0 is the lots' lawn level.
//   - Assumed: garage doors on the alley, plant positions, the white houses' garages, everything hidden from the photos.
//
//   import { buildTrumbullTwoFlats, TRUMBULL_TWO_FLATS_CENTRE } from "./trumbull-two-flats.js";
//   scene.add(buildTrumbullTwoFlats({ THREE, origin: TRUMBULL_TWO_FLATS_CENTRE }));
//
// Local metres, x east, y up, z south, from `origin` [lon, lat]. Needs a browser: brick, siding, shingles, boards and
// grass are small canvas textures at true scale. 47,769 triangles, 19 materials.
export const TRUMBULL_TWO_FLATS_CENTRE = [-87.71130, 41.86149];
export const TRUMBULL_TWO_FLATS_BBOX = [-87.711585, 41.861128, -87.711030, 41.861850];   // west, south, east, north

// Each lot: the middle of its west line, half its width (w), its house's color, and which shared fences it draws
const LOTS = [
  { id: "1421", at: [-87.7115129, 41.86180385], hw: 3.81, white: true, transom: true, tree: -2.2, north: true },
  { id: "1433", at: [-87.7115027, 41.8614561], hw: 3.81, white: false, north: true },
  { id: "1435", at: [-87.71150065, 41.8613875], hw: 3.81, white: true, north: false },
  { id: "1437", at: [-87.7114986, 41.8613189], hw: 3.81, white: false, north: false },
  { id: "1443", at: [-87.7114944, 41.86117485], hw: 4.57, white: false, tree: 0.6, north: true },
];
const DEPTH = 38.0, TILT = 0.0152;                 // lot depth; the lots run 0.87 degrees north of due east
const F = 5.5, B = 21.35, H = 2.9;                 // the house: front wall, back wall, half width
const FLOOR = 1.55, EAVE = 7.05, OVER = 0.2;       // first floor, eave, overhang
const BAY0 = -1.9, BAY1 = 1.45, BAYOUT = 0.65, BAYY = 1.0;
const G0 = 31.3, G1 = 37.4, GH = 2.95;             // the garage: west wall, east wall, half width
const WELL = -0.72;                                // the garden entrance's floor

const toLocal = (o) => { const kx = 111320 * Math.cos(o[1] * Math.PI / 180); return (p) => [(p[0] - o[0]) * kx, (o[1] - p[1]) * 111070]; };
const frame = (origin, lot) => {                   // (u east into the lot, w south across it) -> [x, z]
  const [x, z] = toLocal(origin)(lot.at), c = Math.sqrt(1 - TILT * TILT);
  return (u, w) => [x + u * c + w * TILT, z - u * TILT + w * c];
};
const garageW = (lot) => 2.5 + (lot.hw - 3.81) * 0.6 - GH;   // the garage's middle, leaving the walk on its south side
const ring = (P, u0, u1, w0, w1) => { const r = [P(u0, w0), P(u1, w0), P(u1, w1), P(u0, w1)].flat(); return [...r, r[0], r[1]]; };

// The ground the model covers: each lot, for clearing city buildings and trees
export function trumbullTwoFlatsSite(origin = TRUMBULL_TWO_FLATS_CENTRE) {
  return LOTS.map((l) => ring(frame(origin, l), 0, DEPTH, -l.hw, l.hw));
}
// The five houses (with their bays) and five garages. OpenStreetMap has no older outline on these lots (December 2026).
export function trumbullTwoFlatsBuildingFootprints(origin = TRUMBULL_TWO_FLATS_CENTRE) {
  return LOTS.flatMap((l) => { const P = frame(origin, l), g = garageW(l); return [ring(P, F - BAYOUT, B, -H, H), ring(P, G0, G1, g - GH, g + GH)]; });
}

export function buildTrumbullTwoFlats({ THREE, origin = TRUMBULL_TWO_FLATS_CENTRE, mirrored = false }) {
  const root = new THREE.Group(); root.name = "trumbull-two-flats";
  let seed = 1443; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  /* ---- textures: neutral tiles at true scale, tinted by the material ---- */
  const tile = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const speck = (g, w, h, n, lo, hi, s) => { for (let i = 0; i < n; i++) { const v = lo + rnd() * (hi - lo) | 0; g.fillStyle = `rgba(${v},${v},${v},0.35)`; g.fillRect(rnd() * w, rnd() * h, s, s); } };
  const brickT = tile(512, 480, (g, w, h) => {                       // 8 bricks x 24 courses, 203 x 67.7 mm each
    g.fillStyle = "#aaa093"; g.fillRect(0, 0, w, h);
    const tones = ["#765f50", "#806857", "#8a705d", "#6f594b", "#907664", "#7b6455"];
    for (let r = 0; r < 24; r++) for (let k = -1; k < 8; k++) { g.fillStyle = tones[rnd() * 6 | 0]; g.fillRect(k * 64 + (r % 2) * 32 + 2, r * 20 + 2, 60, 16); if (k === -1 && r % 2) { g.fillRect(k * 64 + 32 + 2 + 512, r * 20 + 2, 60, 16); } }
  });
  const lapT = tile(64, 256, (g, w, h) => {                          // 4 laps of 178 mm; a shadow line under each
    for (let r = 0; r < 4; r++) { const v = 238 + (r * 5) % 9; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, r * 64, w, 64); g.fillStyle = "#8b8b8b"; g.fillRect(0, r * 64 + 59, w, 5); g.fillStyle = "#fff"; g.fillRect(0, r * 64, w, 3); }
  });
  const roofT = tile(512, 256, (g, w, h) => {                        // shingles: 8 courses of 143 mm
    g.fillStyle = "#e4e4e4"; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 8; r++) { for (let k = 0; k < 16; k++) { const v = 200 + rnd() * 50 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(k * 32, r * 32, 32, 32); } g.fillStyle = "#a8a8a8"; g.fillRect(0, r * 32 + 29, w, 3); }
  });
  const boardT = tile(512, 64, (g, w, h) => {                        // 8 boards of 140 mm
    for (let k = 0; k < 8; k++) { const v = 222 + rnd() * 32 | 0; g.fillStyle = `rgb(${v},${v - 3},${v - 8})`; g.fillRect(k * 64, 0, 64, h); g.fillStyle = "#7d6a50"; g.fillRect(k * 64, 0, 3, h); }
  });
  const grassT = tile(256, 256, (g, w, h) => { g.fillStyle = "#dedede"; g.fillRect(0, 0, w, h); speck(g, w, h, 5000, 150, 255, 3); });
  const concT = tile(256, 256, (g, w, h) => { g.fillStyle = "#f0f0f0"; g.fillRect(0, 0, w, h); speck(g, w, h, 1500, 205, 255, 4); g.fillStyle = "#b9b9b9"; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); });

  /* ---- one bucket of triangles, and one mesh, per material ---- */
  const M = {}, mat = (name, color, map = null, su = 1, sv = 1, o = {}) => {
    M[name] = { m: new THREE.MeshStandardMaterial({ color, map, roughness: 0.9, metalness: 0, ...o }), su, sv, p: [], n: [], t: [] }; M[name].m.name = name;
  };
  mat("brick", 0xffffff, brickT, 1.624, 1.625);
  mat("siding-gray", 0x7c7f83, lapT, 1, 0.712); mat("siding-white", 0xeceded, lapT, 1, 0.712);
  mat("panel-gray", 0x9da2a3); mat("panel-white", 0xe9eaea);
  mat("strip-gray", 0xadb2b2); mat("strip-white", 0xf7f7f6);
  mat("black", 0x1f2123, null, 1, 1, { roughness: 0.7 }); mat("glass", 0x53656f, null, 1, 1, { roughness: 0.5, metalness: 0.1 });
  mat("roof", 0x4a4a4d, roofT, 2.4, 1.144); mat("door", 0xf3f3f1, null, 1, 1, { roughness: 0.7 });
  mat("concrete", 0xc3c0b8, concT, 1.5, 1.5); mat("grass", 0x6f9148, grassT, 2.5, 2.5); mat("mulch", 0x4b3a2e, grassT, 1.3, 1.3);
  mat("fence", 0xd3a86a, boardT, 1.12, 1); mat("deck", 0xc89c60);
  mat("evergreen", 0x64804c, grassT, 0.8, 0.8); mat("leaf", 0x748f4a, null, 1, 1, { side: THREE.DoubleSide }); mat("bark", 0x6d5d4e);

  let at = null;                                                      // the lot being drawn: (u, w) -> [x, z]
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  // One flat polygon (3 or more corners, counterclockwise from outside), in lot coordinates [u, y, w]
  const poly = (name, ...c) => polyN(name, null, c), polyN = (name, mid, c) => {
    if (mirrored) c = c.map(([u, y, w]) => [u, y, -w]).reverse();
    const b = M[name], a = sub(c[1], c[0]), d = sub(c[2], c[0]);
    let n = [a[1] * d[2] - a[2] * d[1], a[2] * d[0] - a[0] * d[2], a[0] * d[1] - a[1] * d[0]]; const l = Math.hypot(...n); n = n.map((v) => v / l);
    const [ax, ay, az] = n.map(Math.abs), flat = ay > 0.3;            // the texture runs level, and up the wall or slope
    const uv = ([u, y, w]) => { const q = flat ? (ax > az ? [w, u / ay] : [u, w / ay]) : ax > az ? [w, y] : [u, y]; return [q[0] / b.su, q[1] / b.sv]; };
    const v = c.map(([u, y, w]) => { const [x, z] = at(u, w); return [x, y, z]; });
    for (let i = 1; i < c.length - 1; i++) for (const k of [0, i, i + 1]) { b.p.push(...v[k]); const q = mid ? unit([c[k][0] - mid[0], (c[k][1] - mid[1]) * 0.45 + 0.1, c[k][2] - mid[2]]) : n; b.n.push(q[0] + q[2] * TILT, q[1], q[2] - q[0] * TILT); b.t.push(...uv(c[k])); }
  };
  // A box; `skip` names faces left out: w(est) e(ast) n(orth) s(outh) t(op) b(ottom)
  const box = (m, u0, u1, y0, y1, w0, w1, skip = "") => {
    const S = (f) => !skip.includes(f);
    if (S("w")) poly(m, [u0, y0, w0], [u0, y0, w1], [u0, y1, w1], [u0, y1, w0]);
    if (S("e")) poly(m, [u1, y0, w1], [u1, y0, w0], [u1, y1, w0], [u1, y1, w1]);
    if (S("n")) poly(m, [u1, y0, w0], [u0, y0, w0], [u0, y1, w0], [u1, y1, w0]);
    if (S("s")) poly(m, [u0, y0, w1], [u1, y0, w1], [u1, y1, w1], [u0, y1, w1]);
    if (S("t")) poly(m, [u0, y1, w1], [u1, y1, w1], [u1, y1, w0], [u0, y1, w0]);
    if (S("b")) poly(m, [u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1]);
  };
  // A bar sloping along u, `h` tall: a stair's stringer or rail
  const slope = (m, u0, y0, u1, y1, h, w0, w1) => {
    if (u0 > u1) [u0, y0, u1, y1] = [u1, y1, u0, y0];
    poly(m, [u0, y0, w1], [u1, y1, w1], [u1, y1 + h, w1], [u0, y0 + h, w1]); poly(m, [u1, y1, w0], [u0, y0, w0], [u0, y0 + h, w0], [u1, y1 + h, w0]);
    poly(m, [u0, y0 + h, w1], [u1, y1 + h, w1], [u1, y1 + h, w0], [u0, y0 + h, w0]); poly(m, [u0, y0, w0], [u1, y1, w0], [u1, y1, w1], [u0, y0, w1]);
    poly(m, [u0, y0, w0], [u0, y0, w1], [u0, y0 + h, w1], [u0, y0 + h, w0]); poly(m, [u1, y1, w1], [u1, y1, w0], [u1, y1 + h, w0], [u1, y1 + h, w1]);
  };
  // Any part drawn against a wall facing `side`: a from-to along the wall, y0-y1, from d0 to d1 out of it
  const on = (side, plane) => (m, a0, a1, y0, y1, d0, d1) => {
    if (side === "w") box(m, plane - d1, plane - d0, y0, y1, a0, a1, "e"); if (side === "e") box(m, plane + d0, plane + d1, y0, y1, a0, a1, "w");
    if (side === "n") box(m, a0, a1, y0, y1, plane - d1, plane - d0, "s"); if (side === "s") box(m, a0, a1, y0, y1, plane + d0, plane + d1, "n");
  };
  // A window or glass door: a dark frame round a pane set back in it, with upright (v) and level (h) bars
  const windowAt = (W, a0, a1, y0, y1, { v = [], h = [], f = 0.07, g = 0.025 } = {}) => {
    W("glass", a0 + f, a1 - f, y0 + f, y1 - f, 0, g);
    W("black", a0, a0 + f, y0, y1, 0, 0.065); W("black", a1 - f, a1, y0, y1, 0, 0.065);
    W("black", a0 + f, a1 - f, y0, y0 + f, 0, 0.065); W("black", a0 + f, a1 - f, y1 - f, y1, 0, 0.065);
    for (const x of v) W("black", x - 0.03, x + 0.03, y0 + f, y1 - f, 0, 0.05);
    for (const y of h) W("black", a0 + f, a1 - f, y - 0.015, y + 0.015, 0, 0.045);
  };
  const lamp = (W, a, y) => { W("black", a - 0.07, a + 0.07, y, y + 0.32, 0.03, 0.16); W("black", a - 0.05, a + 0.05, y + 0.08, y + 0.24, 0, 0.03); };
  // A level railing or picket fence along u or w
  const rail = (m, along, fix, a0, a1, y0, y1, { gap = 0.115, t = 0.02, post = 0.05, posts = 2, low = 0.1 } = {}) => {
    const put = (a, b, lo, hi, th) => along === "u" ? box(m, a, b, lo, hi, fix - th / 2, fix + th / 2) : box(m, fix - th / 2, fix + th / 2, lo, hi, a, b);
    const n = Math.max(1, Math.round((a1 - a0) / gap));
    put(a0, a1, y1 - 0.05, y1, t * 2); put(a0, a1, y0 + low, y0 + low + 0.04, t * 1.6);
    for (let i = 1; i < n; i++) { const a = a0 + (a1 - a0) * i / n; along === "u" ? box(m, a - t / 2, a + t / 2, y0 + low + 0.04, y1 - 0.05, fix - t / 2, fix + t / 2, "tb") : box(m, fix - t / 2, fix + t / 2, y0 + low + 0.04, y1 - 0.05, a - t / 2, a + t / 2, "tb"); }
    for (let i = 0; i < posts; i++) { const a = a0 + (a1 - a0) * i / (posts - 1); put(a - post / 2, a + post / 2, y0, y1 + 0.04, post); }
  };
  // The railing of a stair from (u0, y0) up to (u1, y1)
  const stairRail = (m, w, u0, y0, u1, y1, { t = 0.02, bar = 0.05, high = 0.92, n = 18 } = {}) => {
    slope(m, u0, y0 + high, u1, y1 + high, bar, w - t, w + t); slope(m, u0, y0 + 0.14, u1, y1 + 0.14, 0.035, w - t * 0.8, w + t * 0.8);
    for (let i = 1; i < n; i++) { const u = u0 + (u1 - u0) * i / n, y = y0 + (y1 - y0) * i / n; box(m, u - t / 2, u + t / 2, y + 0.16, y + high + 0.02, w - t / 2, w + t / 2, "tb"); }
  };

  /* ---- plants ---- */
  const blob = (m, u, y, w, r, ry, rings, seg, prof) => {             // a lumpy round or pointed plant; prof(t) = its width at height t
    const P = [];
    for (let i = 0; i <= rings; i++) { const t = i / rings, row = []; for (let k = 0; k < seg; k++) { const a = (k + (i % 2) * 0.5) / seg * 2 * Math.PI, q = r * prof(t) * (0.78 + 0.44 * rnd()); row.push([u + q * Math.cos(a), y + t * ry, w + q * Math.sin(a)]); } P.push(row); }
    const mid = [u, y + ry * 0.4, w], tri = (...c) => polyN(m, mid, c);
    for (let i = 0; i < rings; i++) for (let k = 0; k < seg; k++) {
      const j = (k + 1) % seg, a = P[i][k], b = P[i][j], c = P[i + 1][k], d = P[i + 1][j];
      if (i % 2) { tri(a, c, b); tri(b, c, d); } else { tri(a, d, b); tri(a, c, d); }
    }
  };
  const evergreen = (u, w, h) => { blob("evergreen", u, 0.03, w, 0.31, h, 14, 11, (t) => 0.03 + 0.97 * Math.min(1, t * 6 + 0.55) * Math.pow(1 - t, 0.7)); };
  const shrub = (u, w, r) => blob("evergreen", u, 0.03, w, r, r * 1.5, 4, 7, (t) => 0.02 + Math.sqrt(Math.max(0, 1 - (t * 2 - 0.8) ** 2 / 1.45)));
  const tree = (u, w, h) => {
    const limb = (a, b, r0, r1) => { const k = 6, d = sub(b, a), l = Math.hypot(...d), e = d.map((v) => v / l), s = Math.abs(e[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      const cr = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; let x = cr(s, e); const xl = Math.hypot(...x); x = x.map((v) => v / xl); const y = cr(e, x);
      const pt = (c, r, i) => { const t = i / k * 2 * Math.PI; return c.map((v, j) => v + r * (Math.cos(t) * x[j] + Math.sin(t) * y[j])); };
      for (let i = 0; i < k; i++) poly("bark", pt(a, r0, i), pt(a, r0, i + 1), pt(b, r1, i + 1), pt(b, r1, i)); };
    const top = [u + 0.1, h * 0.42, w]; limb([u, 0, w], top, 0.17, 0.12);
    const tips = [[0, 0.84, 0], [0.4, 0.66, -0.3]];
    for (let i = 0; i < 10; i++) { const a = i * 2.4 + rnd() * 0.4, q = h * (i < 6 ? 0.25 : 0.15); tips.push([Math.cos(a) * q, (i < 6 ? 0.52 : 0.7) + rnd() * 0.1, Math.sin(a) * q]); }
    for (const [du, f, dw] of tips) {
      const tip = [u + du, h * f, w + dw]; limb(top, tip, 0.08, 0.03);
      for (let i = 0; i < 185; i++) {                                 // leaf clusters: small cards on and in a round crown
        const a = rnd() * 6.283, c = rnd() * 2 - 1, q = h * 0.17 * Math.cbrt(0.3 + 0.7 * rnd()), s = Math.sqrt(1 - c * c), p = [tip[0] + q * s * Math.cos(a), tip[1] + q * c * 0.85, tip[2] + q * s * Math.sin(a)];
        const g = 0.17 + rnd() * 0.13, b = rnd() * 6.283, k = (rnd() - 0.5) * 1.3, e1 = [Math.cos(b) * g, k * g, Math.sin(b) * g], e2 = [-Math.sin(b) * g, (rnd() - 0.5) * g, Math.cos(b) * g];
        poly("leaf", p.map((v, j) => v - e1[j]), p.map((v, j) => v + e2[j]), p.map((v, j) => v + e1[j]), p.map((v, j) => v - e2[j]));
      }
    }
  };

  /* ---- one house, its garage and its yard, in lot coordinates ---- */
  function house({ white, transom }) {
    const sid = white ? "siding-white" : "siding-gray", pan = white ? "panel-white" : "panel-gray", strip = white ? "strip-white" : "strip-gray";
    const top = EAVE - 0.17, [Wf, Wb, Wn, Ws] = [on("w", F), on("e", B), on("n", -H), on("s", H)];
    // Walls: brick on the front and round its corners, lap siding on the rest, over a concrete foundation
    const bn = F + 1.2, bs = F + 0.6;
    const west = (m, w0, w1, y0, y1) => poly(m, [F, y0, w0], [F, y0, w1], [F, y1, w1], [F, y1, w0]);
    west("brick", -H, BAY0, 0, top); west("brick", BAY1, H, 0, top); west("brick", BAY0, BAY1, 0, BAYY + 0.05);
    west("brick", 0.3, 2.62, WELL - 0.03, 0);
    poly("brick", [bn, 0, -H], [F, 0, -H], [F, top, -H], [bn, top, -H]); poly("brick", [F, 0, H], [bs, 0, H], [bs, top, H], [F, top, H]);
    box("concrete", bn, B - 0.02, 0, 0.22, -H + 0.02, H - 0.02, "tbwe"); box("concrete", bs, B - 0.02, 0, 0.22, H - 0.05, H - 0.02, "tbwn"); box("concrete", B - 0.3, B - 0.02, 0, 0.22, -H + 0.02, H - 0.02, "tbwns");
    poly(sid, [B, 0.2, -H], [bn, 0.2, -H], [bn, top, -H], [B, top, -H]); poly(sid, [bs, 0.2, H], [B, 0.2, H], [B, top, H], [bs, top, H]);
    poly(sid, [B, 0.2, H], [B, 0.2, -H], [B, top, -H], [B, top, H]);
    // Black trim where brick meets siding and at the back corners; downspouts
    Wn("black", bn - 0.04, bn + 0.05, 0.2, top, 0, 0.03); Ws("black", bs - 0.04, bs + 0.05, 0.2, top, 0, 0.03);
    Wn("black", B - 0.09, B + 0.03, 0.2, top, 0, 0.03); Ws("black", B - 0.09, B + 0.03, 0.2, top, 0, 0.03); Wb("black", -H, -H + 0.09, 0.2, top, 0, 0.03); Wb("black", H - 0.09, H, 0.2, top, 0, 0.03);
    Ws("black", F + 0.12, F + 0.2, 0.1, top, 0.03, 0.1); Ws("black", B - 0.32, B - 0.24, 0.1, top, 0.03, 0.1); Wn("black", F + 0.3, F + 0.38, 0.1, top, 0.03, 0.1); Ws("black", 13.6, 13.68, 0.1, top, 0.03, 0.1); Wn("black", B - 0.32, B - 0.24, 0.1, top, 0.03, 0.1);

    // The roof: a low hip over the house, and the bay's steeper gable running back into it
    const u0 = F - OVER, u1 = B + OVER, h = H + OVER, rise = 1.55, R = EAVE + rise;
    poly("roof", [u0, EAVE, -h], [u0, EAVE, h], [u0 + h, R, 0]); poly("roof", [u1, EAVE, h], [u1, EAVE, -h], [u1 - h, R, 0]);
    poly("roof", [u0, EAVE, h], [u1, EAVE, h], [u1 - h, R, 0], [u0 + h, R, 0]); poly("roof", [u1, EAVE, -h], [u0, EAVE, -h], [u0 + h, R, 0], [u1 - h, R, 0]);
    box("black", u0, u1, EAVE - 0.2, EAVE, -h, h, "t");
    for (const s of [-1, 1]) box("black", u0, u1, EAVE - 0.11, EAVE + 0.02, s > 0 ? h : -h - 0.1, s > 0 ? h + 0.1 : -h);   // side gutters
    box("black", u1, u1 + 0.1, EAVE - 0.11, EAVE + 0.02, -h - 0.1, h + 0.1);
    box("black", u1 - h - 1.2, u1 - h - 1.05, R - 0.3, R + 0.25, 0.5, 0.65, "b"); box("black", u0 + 5.2, u0 + 5.5, R - 0.5, R + 0.02, -0.9, -0.6, "b");   // a plumbing vent and a roof vent

    // The bay: panels, trim strips, six windows in two rows of three, a gabled top
    const f = F - BAYOUT, c = (BAY0 + BAY1) / 2, bh = (BAY1 - BAY0) / 2, bo = bh + 0.2, bR = EAVE + 1.4, k = 1.4 / bo, W = on("w", f), yAt = (w) => bR - Math.abs(w - c) * k - 0.12;
    poly(pan, [f, BAYY, BAY0], [f, BAYY, BAY1], [f, yAt(BAY1), BAY1], [f, bR - 0.12, c], [f, yAt(BAY0), BAY0]);
    box(pan, f, F, BAYY, top + 0.05, BAY0, BAY1, "wetb"); box("black", f, F, BAYY, BAYY + 0.05, BAY0, BAY1, "wnste");
    const e = f - 0.22, back = u0 + 2.88;                             // the gable's front edge, and where it runs into the hip
    poly("roof", [e, EAVE, c + bo], [back, EAVE, c + bo], [back, bR, c], [e, bR, c]); poly("roof", [back, EAVE, c - bo], [e, EAVE, c - bo], [e, bR, c], [back, bR, c]);
    for (const s of [-1, 1]) {                                        // rake boards, the soffit behind them, the gutters
      const A = [c + s * bo, EAVE], T = [c, bR], q = (u, d) => [[u, A[1] - d, A[0]], [u, T[1] - d, T[0]]], face = (m, ...p) => poly(m, ...(s > 0 ? p : p.reverse()));
      const [a0, t0] = q(e, 0), [a1, t1] = q(e, 0.2), [b1, r1] = q(f + 0.04, 0.2);
      face("black", a1, a0, t0, t1); face("black", b1, a1, t1, r1);
      box("black", e, u0, EAVE - 0.2, EAVE, s > 0 ? c + bh - 0.02 : c - bo, s > 0 ? c + bo : c - bh + 0.02, "t");
    }
    const w3 = (BAY1 - BAY0 - 0.1) / 3, posts = [0, 1, 2, 3].map((i) => BAY0 + 0.05 + i * w3);
    posts.forEach((p, i) => W(strip, p - 0.05, p + 0.05, BAYY, i % 3 ? yAt(p + (p > c ? 0.05 : -0.05)) - 0.07 : yAt(p > c ? BAY1 : BAY0) - 0.1, 0, 0.03));
    for (const y of [2.0, 3.92, 4.94]) for (let i = 0; i < 3; i++) W(strip, posts[i] + 0.05, posts[i + 1] - 0.05, y - 0.045, y + 0.045, 0, 0.025);
    W(strip, BAY0, BAY1, BAYY, BAYY + 0.09, 0.0, 0.036);
    for (let i = 0; i < 3; i++) for (const y of [2.08, 5.03]) windowAt(W, posts[i] + 0.09, posts[i + 1] - 0.09, y, y + 1.74, { h: [y + 1.42] });
    for (const [side, w] of [["n", BAY0], ["s", BAY1]]) { const Q = on(side, w); for (const y of [2.0, 3.92, 4.94]) Q(strip, f, F, y - 0.045, y + 0.045, 0, 0.025); Q(strip, f - 0.03, f + 0.07, BAYY, top, 0, 0.03); }
    lamp(on("s", BAY1), F - 0.28, 3.25);
    // Garden windows under the bay
    for (let i = 0; i < 2; i++) windowAt(Wf, -1.75 + i * 1.0, -0.8 + i * 1.0, 0.14, 0.98);

    // The front door (its small window high up; 1421 has a transom over it) and the garden unit's door below
    const D0 = 1.68, D1 = 2.6, dt = FLOOR + 2.06;
    Wf("door", D0 - 0.09, D0, FLOOR, dt + 0.09, 0, 0.06); Wf("door", D1, D1 + 0.09, FLOOR, dt + 0.09, 0, 0.06); Wf("door", D0, D1, dt, dt + 0.09, 0, 0.06);
    Wf("door", D0, D1, FLOOR, dt, 0, 0.025);
    windowAt(Wf, D0 + 0.2, D1 - 0.2, dt - 0.55, dt - 0.2, { f: 0.025, g: 0.048 });
    for (const a of [D0 + 0.14, D0 + 0.52]) Wf("strip-white", a, a + 0.26, FLOOR + 0.22, dt - 0.72, 0, 0.045);
    Wf("black", D0 + 0.05, D0 + 0.1, FLOOR + 0.92, FLOOR + 1.2, 0, 0.07);
    if (transom) { Wf("door", D0 - 0.09, D1 + 0.09, dt + 0.42, dt + 0.5, 0, 0.06); Wf("glass", D0, D1, dt + 0.09, dt + 0.42, 0, 0.025); Wf("door", D0 - 0.09, D0, dt + 0.09, dt + 0.42, 0, 0.06); Wf("door", D1, D1 + 0.09, dt + 0.09, dt + 0.42, 0, 0.06); }
    Wf("concrete", D0 - 0.09, D1 + 0.09, FLOOR - 0.09, FLOOR, 0, 0.1);
    Wf("door", 1.62, 2.5, WELL, 1.24, 0, 0.03); Wf("glass", 1.86, 2.26, 0.55, 1.0, 0, 0.055); Wf("black", 1.68, 1.72, 0.18, 0.42, 0, 0.07);

    // Side and back windows, vents, the patio door
    windowAt(Wn, 12.0, 12.9, 5.0, 6.4, { h: [5.7] }); windowAt(Wn, 12.0, 12.9, 2.3, 3.7, { h: [3.0] }); windowAt(Wn, 17.2, 18.1, 5.0, 6.4, { h: [5.7] });
    windowAt(Ws, 11.8, 12.7, 5.6, 6.4);
    for (const [a, y] of [[15, 6.3], [14.6, 3.9]]) Ws("black", a, a + 0.16, y, y + 0.2, 0, 0.06);
    windowAt(Wb, -2.2, -0.6, 5.05, 6.45, { v: [-1.4], f: 0.1 }); windowAt(Wb, -1.6, 0.4, FLOOR, FLOOR + 2.15, { v: [-0.6], f: 0.1 }); lamp(Wb, -1.95, FLOOR + 1.45);
    Ws("concrete", B - 0.9, B - 0.6, 1.2, 1.7, 0, 0.14);              // the electric meter

    // The front stair: a steel landing, eight concrete treads, black stringers and railings
    const L = F - 1.2, y1 = FLOOR - 0.06, rz = y1 / 9, foot = L - 8 * 0.29, s0 = 1.53, s1 = 2.76;
    box("concrete", L, F, y1 - 0.06, y1, s0, s1, "e"); box("black", L, F, y1 - 0.28, y1 - 0.06, s0, s1, "e");
    for (let i = 0; i < 8; i++) box("concrete", foot + i * 0.29 - 0.02, foot + i * 0.29 + 0.3, (i + 1) * rz - 0.055, (i + 1) * rz, s0 + 0.02, s1 - 0.02);
    for (const w of [s0, s1 - 0.045]) { slope("black", foot - 0.05, 0.05, L, y1 - 0.24, 0.24, w, w + 0.045); }
    for (const w of [s0 + 0.022, s1 - 0.022]) { stairRail("black", w, foot, rz * 0.6, L, y1); box("black", foot - 0.03, foot + 0.03, 0.07, rz * 0.6 + 1.0, w - 0.03, w + 0.03); rail("black", "u", w, L, F - 0.1, y1, y1 + 0.97); }

    // The deck: boards, posts, railings, and a stair down to the walk
    const d1 = B + 2.4, dy = FLOOR - 0.08, a0 = -2.5, a1 = 1.9, st = 0.7;
    for (let i = 0; i < 17; i++) box("deck", B + 0.02 + i * 0.14, B + 0.02 + i * 0.14 + 0.132, dy - 0.035, dy, a0, a1, "w" + (i ? "" : "b"));
    box("deck", B + 0.02, d1 - 0.02, dy - 0.26, dy - 0.036, a0 + 0.03, a1 - 0.03, "w");
    for (const w of [a0 + 0.07, st, a1 - 0.07]) box("deck", d1 - 0.09, d1 + 0.05, 0, dy + 1.12, w - 0.07, w + 0.07, "b");
    const wood = { gap: 0.13, t: 0.035, post: 0.09 };
    rail("deck", "w", d1 - 0.02, a0 + 0.14, st - 0.07, dy, dy + 1.0, wood); rail("deck", "u", a0 + 0.07, B + 0.06, d1 - 0.09, dy, dy + 1.0, wood); rail("deck", "u", a1 - 0.07, B + 0.06, d1 - 0.09, dy, dy + 1.0, wood);
    const n = 8, r2 = dy / n, end = d1 + 0.05 + (n - 1) * 0.27;
    for (let i = 1; i < n; i++) { const u = d1 + 0.05 + (i - 1) * 0.27; box("deck", u - 0.02, u + 0.27, dy - i * r2 - 0.04, dy - i * r2, st + 0.06, a1 - 0.06); box("deck", u + 0.2, u + 0.23, dy - (i + 1) * r2 + 0.001, dy - i * r2 - 0.041, st + 0.06, a1 - 0.06); }
    for (const w of [st, a1 - 0.07]) { slope("deck", d1 + 0.05, dy - r2 - 0.26, end, 0.03, 0.24, w - 0.02, w + 0.02); stairRail("deck", w, d1 + 0.05, dy, end, r2, { t: 0.035, bar: 0.06, n: 14 }); box("deck", end - 0.05, end + 0.04, 0, r2 + 1.08, w - 0.045, w + 0.045, "b"); }
  }

  function garage(lot) {
    const sid = lot.white ? "siding-white" : "siding-gray", c = garageW(lot), a = c - GH, b = c + GH, y = 2.6, k = 0.36, R = y + (GH + 0.25) * k, wall = R - 0.25 * k - 0.1 + 0.01;
    const yw = y + 0.25 * k - 0.1;                                    // where the roof meets the walls
    box(sid, G0, G1, 0.12, yw, a, b, "tbwe"); box("concrete", G0 + 0.02, G1 - 0.02, 0, 0.13, a + 0.02, b - 0.02, "tb");
    poly(sid, [G0, 0.12, a], [G0, 0.12, b], [G0, yw, b], [G0, wall + 0.08, c], [G0, yw, a]); poly(sid, [G1, 0.12, b], [G1, 0.12, a], [G1, yw, a], [G1, wall + 0.08, c], [G1, yw, b]);
    const g0 = G0 - 0.25, g1 = G1 + 0.25, h = GH + 0.25;
    poly("roof", [g0, y, c + h], [g1, y, c + h], [g1, R, c], [g0, R, c]); poly("roof", [g1, y, c - h], [g0, y, c - h], [g0, R, c], [g1, R, c]);
    for (const s of [-1, 1]) {                                        // the edge boards and the soffit
      const face = (...p) => poly("black", ...(s > 0 ? p : p.reverse())), w = c + s * h, d = 0.14;
      face([g0, y - d, w], [g0, y, w], [g0, R, c], [g0, R - d, c]); face([g1, y, w], [g1, y - d, w], [g1, R - d, c], [g1, R, c]);
      face([g0, y - d, w], [g1, y - d, w], [g1, y, w], [g0, y, w]); face([g1, y - d, w], [g0, y - d, w], [g0, R - d, c], [g1, R - d, c]);
    }
    const Wf = on("w", G0), Wb = on("e", G1), Wn = on("n", a), Ws = on("s", b);
    for (const Q of [Wf, Wb]) { Q("black", a, a + 0.08, 0.12, yw - 0.02, 0, 0.03); Q("black", b - 0.08, b, 0.12, yw - 0.02, 0, 0.03); }
    for (const Q of [Wn, Ws]) { Q("black", G0 - 0.03, G0 + 0.08, 0.12, yw - 0.02, 0, 0.03); Q("black", G1 - 0.08, G1 + 0.03, 0.12, yw - 0.02, 0, 0.03); }
    const m = b - 0.95;                                               // the white side door, toward the walk
    Wf("black", m - 0.53, m - 0.45, 0.1, 2.24, 0, 0.05); Wf("black", m + 0.45, m + 0.53, 0.1, 2.24, 0, 0.05); Wf("black", m - 0.45, m + 0.45, 2.16, 2.24, 0, 0.05); Wf("door", m - 0.45, m + 0.45, 0.1, 2.16, 0, 0.025);
    for (const w of [m - 0.33, m + 0.05]) for (const [p, q] of [[0.3, 0.9], [1.05, 1.6], [1.72, 2.0]]) Wf("strip-white", w, w + 0.28, p, q, 0, 0.045);
    lamp(Wf, m - 0.85, 1.75);
    const v = 2.44, dn = lot.white ? "strip-white" : "panel-gray";    // the two-car door on the alley: four rows of panels
    Wb("black", c - v - 0.1, c - v, 0.05, 2.28, 0, 0.05); Wb("black", c + v, c + v + 0.1, 0.05, 2.28, 0, 0.05); Wb("black", c - v, c + v, 2.18, 2.28, 0, 0.05); Wb(dn, c - v, c + v, 0.05, 2.18, 0, 0.022);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const w = c - v + 0.09 + i * 0.795; Wb(dn, w, w + 0.7, 0.12 + r * 0.52, 0.54 + r * 0.52, 0, 0.045); }
  }

  function yard(lot) {
    const hw = lot.hw, gy = 0.03, ky = 0.075, g = garageW(lot), gs = g + GH, F1 = F + 0.05;
    const lawn = (u0, u1, w0, w1, m = "grass", y = gy) => box(m, u0, u1, 0, y, w0, w1, "b"), slab = (u0, u1, w0, w1) => box("concrete", u0, u1, 0, ky, w0, w1, "b");
    // Front lawn, laid round the garden entrance's well: its walk (w 0.3 to 1.4) and the floor under the stair's landing
    const q0 = 2.2, q1 = 4.1, p0 = 0.3, p1 = 1.42, p2 = 2.62;
    lawn(0, F1, -hw, p0 - 0.12); lawn(0, q0, p0 - 0.12, hw); lawn(q0, q1 - 0.12, p1 + 0.12, hw); lawn(q1 - 0.12, F1, p2 + 0.12, hw);
    lawn(F1, DEPTH - 0.03, -hw, hw);
    // The well at its real depth: four steps down, a floor, and curbed concrete walls
    for (let i = 0; i < 4; i++) box("concrete", q0 + i * 0.28, q0 + (i + 1) * 0.28, WELL, ky - (i + 1) * 0.16, p0, p1, "bns");
    box("concrete", q0 + 1.12, F, WELL - 0.05, WELL, p0, p1, "bnsw"); box("concrete", q1, F, WELL - 0.05, WELL, p1, p2, "bnsew");
    const cy = 0.2; box("concrete", q0, F, WELL, cy, p0 - 0.12, p0, "b"); box("concrete", q0, q1, WELL, cy, p1, p1 + 0.12, "b"); box("concrete", q1 - 0.12, q1, WELL, cy, p1 + 0.12, p2 + 0.12, "b"); box("concrete", q1, F, WELL, cy, p2, p2 + 0.12, "bw");
    rail("black", "u", p0 - 0.06, q0 + 0.05, F - 0.75, cy, cy + 0.85, { posts: 3 });
    // Walks: gate to stair, along the south side to the back, and across to the deck and the garage
    const s = H + 0.12, e = hw - 0.12, ds = 23.8 + 1.9;
    slab(0, q0, p0 - 0.12, 2.76); slab(1.0, q0, 2.76, s); slab(1.0, G0 - 1.6, s, e); slab(ds, ds + 1.2, 0.6, s); slab(G0 - 1.6, G0, gs - 1.6, e); slab(G0, G1, gs + 0.12, e); slab(G1, DEPTH, g - 2.6, g + 2.6);
    // Planting beds
    lawn(F - 1.15, F, -hw + 0.12, p0 - 0.14, "mulch", 0.055); lawn(F + 0.0, B + 2.3, -hw + 0.12, -H + 0.0, "mulch", 0.055); lawn(B, B + 2.3, -H, H + 0.1, "mulch", 0.055);
    for (const w of [-1.55, -0.75, 0.0]) shrub(F - 0.95, w, 0.21 + rnd() * 0.06);
    for (const u of [1.0, 2.0, 3.0]) evergreen(u, -hw + 0.5, 1.55 + rnd() * 0.35);
    if (hw > 4) for (const u of [0.55, 1.6, 2.7, 3.8]) evergreen(u, hw - 0.45, 1.6 + rnd() * 0.35); else evergreen(0.5, hw - 0.5, 1.55);
    // The black metal fence and gate; the wood fences from the front of the house to the garage
    const iron = { gap: 0.12, t: 0.018, post: 0.06, low: 0.08 }, x = 0.06, h = 1.3, k0 = 0.85, k1 = 2.05;
    rail("black", "w", x, -hw + 0.05, k0, 0, h, { ...iron, posts: 3 }); rail("black", "w", x, k1, hw - 0.05, 0, h, iron); rail("black", "w", x, k0 + 0.06, k1 - 0.06, 0.08, h - 0.04, { ...iron, post: 0.035, low: 0.04 });
    const wood0 = F + 0.7, wood1 = G0 + 0.2, sides = lot.north ? [-1, 1] : [1];
    for (const d of sides) {
      const w = d * (hw - 0.075); rail("black", "u", w, 0.1, wood0 - 0.06, 0, h, { ...iron, posts: 4 });
      box("fence", wood0 + 0.02, wood1 - 0.02, 0.05, 1.83, w - 0.012, w + 0.012);
      for (const y of [0.35, 1.0, 1.6]) box("deck", wood0, wood1, y, y + 0.085, d > 0 ? w - 0.05 : w + 0.012, d > 0 ? w - 0.012 : w + 0.05);
      for (let i = 0; i <= 10; i++) { const u = wood0 + 0.045 + (wood1 - wood0 - 0.09) * i / 10; box("deck", u - 0.045, u + 0.045, 0, 1.87, w - 0.048, w + 0.048, "b"); }
    }
    // The public strip in front: sidewalk, grass parkway, curb
    slab(-1.85, 0, -hw, hw); lawn(-5.25, -1.85, -hw, hw); box("concrete", -5.4, -5.25, 0, 0.1, -hw, hw, "b");
    if (lot.tree !== undefined) { tree(-3.6, lot.tree, 9.5); lawn(-4.2, -3.0, lot.tree - 0.6, lot.tree + 0.6, "mulch", 0.06); }
  }

  for (const lot of LOTS) { at = frame(origin, lot); house(lot); garage(lot); yard(lot); }
  for (const [name, b] of Object.entries(M)) {
    if (!b.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, b.m); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  return root;
}
