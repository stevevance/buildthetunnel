/*
 * Thrive Exchange, 7901-7905 S. Exchange Ave, South Shore, Chicago: six floors, 43 affordable homes, a corner shop and an office, on the
 * south-east corner of 79th St and Exchange Ave beside the Metra Electric's South Chicago branch, for Chicago Cityscape's Development Map
 * and a cab-ride film. KOO Architecture for DL3 Realty; finished April 2026. One building: it replaces OpenStreetMap way 1382315509 only.
 * The Ringer Building next door (7913-7921 S. Exchange) is planned as a later phase and isn't part of it.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk. The plan is laid out in feet from the lot's north-west corner.
 *
 *   WRITTEN ON THE DRAWINGS (Plan Commission set, November 2023): floor heights, the 77 ft 8 in roof line, setbacks from the lot lines.
 *   SCALED FROM THE DRAWINGS (about 0.2 m either way): both outlines, every window, panel, bay, arch and door, the deck and its railing.
 *   MEASURED (2025 County aerial): position, and the small rooftop units' places. The aerial shows the building before its windows went in.
 *   MATCHED BY EYE to the architect's renderings: brick, copper-colored panel, coping, frame and glass colors. No photo of the finished
 *     building could be used, so changes made after November 2023 aren't shown.
 *   ASSUMED: how deep windows sit, the plain south wall, the two larger rooftop units, storefront mullion spacing, the patio fence's line.
 *
 * Signs, planting, paving and street furniture are left out. Sources: model-library/thrive-exchange/thrive-exchange.md
 *   import { buildThriveExchange, thriveExchangeBuildingFootprints } from "./thrive-exchange.js";
 */
export const THRIVE_EXCHANGE_CENTRE = [-87.552542, 41.751661];
export const THRIVE_EXCHANGE_BBOX = [-87.552755, 41.751494, -87.552307, 41.751826];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// OpenStreetMap way 1382315509, metres from the centre
const OUTLINE = [[2.73, 18.16], [-16.18, -3.6], [-17.02, -17.87], [-2.78, -18.19], [17.05, 4.81], [17.7, 17.98]];

// The building this model replaces, as closed rings of local metres [x, z, ...] round origin
export function thriveExchangeBuildingFootprints(origin = THRIVE_EXCHANGE_CENTRE) {
  const cx = (THRIVE_EXCHANGE_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - THRIVE_EXCHANGE_CENTRE[1]) * KY;
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}

// ---- sizes, in feet until the last step
const FT = 0.3048;
const WEST = -17.0, NORTH = -18.05;                                  // the lot's north-west corner, metres
const toM = ([x, z]) => [WEST + x * FT, NORTH + z * FT];
const FLOORS = [15, 26.33, 37.67, 49, 60.33];                        // floors 2 to 6
const BASE = 12, BRICK_TOP = 76.1, TOP = 77.67, ROOF = 75.2;         // underside of the upper floors, brick, coping, roof surface
const DECK = 15.1, WING = 16.9, FASCIA = 15.5, RAIL = 19;            // the one-story wing's deck, brick parapet, metal edge, railing
const SILL = 1.3, HEAD = 8.6, SASH = 3.85;                           // windows, above each floor

const rng = (seed) => () => {                                        // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/*
 * An outline walked with the outside on the left hand of the map (down the west side, east along the south), so distance along it
 * runs left to right for someone facing the wall. Items are [x, z] corners, {c: [control, end]} curves, or {mark: name}.
 */
function makePath(items, closed = true) {
  const pts = [], marks = {}, at = [];
  for (const it of items) {
    if (it.mark) at.push([it.mark, pts.length - 1]);
    else if (it.c) {
      const a = pts[pts.length - 1], [k, b] = it.c, n = 10;
      for (let i = 1; i <= n; i++) { const t = i / n, q = 1 - t; pts.push([0, 1].map((j) => q * q * a[j] + 2 * q * t * k[j] + t * t * b[j])); }
    } else pts.push(it);
  }
  if (closed) pts.push(pts[0]);
  const M = pts.map(toM), segs = [];
  let u = 0;
  for (let i = 0; i + 1 < M.length; i++) {
    const d = [M[i + 1][0] - M[i][0], M[i + 1][1] - M[i][1]], L = Math.hypot(...d);
    segs.push({ a: M[i], b: M[i + 1], u0: u, u1: u + L, n: [-d[1] / L, d[0] / L] });
    u += L;
  }
  // Shade gentle turns smoothly; keep real corners sharp
  segs.forEach((s, i) => {
    const near = (o) => o && o.n[0] * s.n[0] + o.n[1] * s.n[1] > 0.93;
    const p = segs[i - 1] || (closed && segs[segs.length - 1]), q = segs[i + 1] || (closed && segs[0]);
    const mix = (o) => { const m = [s.n[0] + o.n[0], s.n[1] + o.n[1]], l = Math.hypot(...m); return [m[0] / l, m[1] / l]; };
    s.na = near(p) ? mix(p) : s.n; s.nb = near(q) ? mix(q) : s.n;
    // At the corner itself, layers in front of or behind the wall meet on the corner's bisector
    const miter = (o) => { const k = 1 + s.n[0] * o.n[0] + s.n[1] * o.n[1]; return [(s.n[0] + o.n[0]) / k, (s.n[1] + o.n[1]) / k]; };
    s.ma = p ? miter(p) : s.n; s.mb = q ? miter(q) : s.n;
  });
  for (const [name, i] of at) marks[name] = i < segs.length ? segs[i].u0 : u;
  const seg = (v) => segs.find((s) => v <= s.u1) || segs[segs.length - 1];
  // Position and normal at distance v, pushed out by off metres; mid says which side of a corner is meant
  const point = (v, off = 0, mid = v) => {
    const s = seg(mid), t = (v - s.u0) / (s.u1 - s.u0);
    const n = [0, 1].map((j) => s.na[j] * (1 - t) + s.nb[j] * t), m = t < 1e-5 ? s.ma : t > 1 - 1e-5 ? s.mb : n;
    return { x: s.a[0] + (s.b[0] - s.a[0]) * t + m[0] * off, z: s.a[1] + (s.b[1] - s.a[1]) * t + m[1] * off, n };
  };
  // Where between u = a and u = b the outline reaches a value of f (which only rises or only falls there)
  const find = (f, value, a, b) => {
    const g = (v) => { const p = point(v); return f((p.x - WEST) / FT, (p.z - NORTH) / FT) - value; };
    const up = g(b) > g(a);
    for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if ((g(m) < 0) === up) a = m; else b = m; }
    return (a + b) / 2;
  };
  const cuts = (a, b, more = []) => [...new Set([a, b, ...more, ...segs.map((s) => s.u0)])].filter((v) => v >= a - 1e-6 && v <= b + 1e-6).sort((p, q) => p - q)
    .filter((v, i, all) => !i || v - all[i - 1] > 1e-5);
  return { pts: M, segs, length: u, marks, point, find, cuts };
}

export function buildThriveExchange({ THREE, origin = THRIVE_EXCHANGE_CENTRE } = {}) {
  const group = new THREE.Group();
  group.name = "thrive-exchange";
  group.position.set((THRIVE_EXCHANGE_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - THRIVE_EXCHANGE_CENTRE[1]) * KY);

  // ---------------------------------------------------------------- looks
  // A repeating canvas texture that covers w by h metres
  const canvasTex = (size, w, h, draw) => {
    const c = document.createElement("canvas"); c.width = c.height = size;
    draw(c.getContext("2d"), size);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    t.repeat.set(1 / w, 1 / h);
    return t;
  };
  // Running-bond brick in a warm gray mix
  const brickwork = (g, n) => {
    const r = rng(7), cols = 6, rows = 24, w = n / cols, h = n / rows, mix = ["#c4baaf", "#bdb2a7", "#c9bfb5", "#b6aba0", "#c0b5aa"];
    g.fillStyle = "#b8aea4"; g.fillRect(0, 0, n, n);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = (i + (j % 2) / 2) * w;
      g.fillStyle = mix[Math.floor(r() * mix.length)];
      g.fillRect(x + 1, j * h + 1, w - 2, h - 2);
      if (x + w > n) g.fillRect(x - n + 1, j * h + 1, w - 2, h - 2);
    }
  };
  const speckle = (hex, amount, seed) => (g, n) => {
    const r = rng(seed);
    g.fillStyle = hex; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 1600; i++) {
      g.fillStyle = (r() < 0.5 ? "rgba(0,0,0," : "rgba(255,255,255,") + r() * amount + ")";
      const s = 1 + r() * 4; g.fillRect(r() * n, r() * n, s, s);
    }
  };
  const look = (color, roughness = 0.9, map = null, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, roughness, metalness, map });
  const M = {
    brick: look(0, 0.95, canvasTex(512, 2.4, 1.6, brickwork)),
    copper: look("#c78865", 0.6, null, 0.15),
    copperDark: look("#9c6346", 0.65, null, 0.15),
    coping: look("#3a404b", 0.6, null, 0.15),
    frame: look("#2b2d32", 0.65, null, 0.1),
    glass: look("#8492a0", 0.5, null, 0.1),
    store: look("#a3b4bb", 0.28, null, 0.1),
    spandrel: look("#66737f", 0.55, null, 0.1),
    door: look("#a39a91", 0.8),
    rail: look("#2a2b2d", 0.7, null, 0.1),
    roof: look(0, 0.95, canvasTex(512, 9, 9, speckle("#e3e2dc", 0.06, 3))),
    paver: look(0, 0.95, canvasTex(256, 2.4, 2.4, (g, n) => {        // 2 ft pavers on the deck
      speckle("#c9c4ba", 0.06, 4)(g, n);
      g.strokeStyle = "#a9a49a"; g.lineWidth = 2;
      for (let i = 0; i < 4; i++) g.strokeRect(i * n / 4, 0, n / 4, n), g.strokeRect(0, i * n / 4, n, n / 4);
    })),
    unit: look("#c4c7c5", 0.75),
    fan: look("#45494a", 0.9),
  };

  // ---------------------------------------------------------------- geometry: one buffer per material
  const buf = {};
  for (const k of Object.keys(M)) buf[k] = { p: [], n: [], t: [] };
  // Four corners in order round the face; norms is one normal or four, and settles which side is the front
  function face(m, P, norms, uv) {
    const N = Array.isArray(norms[0]) ? norms : [norms, norms, norms, norms];
    const a = P[0], b = P[1], c = P[2], d = P[3];
    const u = c.map((q, i) => q - a[i]), v = d.map((q, i) => q - b[i]);
    const g = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (Math.hypot(...g) < 1e-6) return;
    const out = g[0] * N[0][0] + g[1] * N[0][1] + g[2] * N[0][2] > 0, B = buf[m];
    for (const i of out ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) { B.p.push(...P[i]); B.n.push(...N[i]); B.t.push(...uv[i]); }
  }
  // An upright strip of wall from distance a to b and height y0 to y1 (metres), off metres out from the outline
  function strip(m, path, a, b, y0, y1, off = 0, back = false) {
    const C = path.cuts(a, b), k = back ? -1 : 1;
    for (let i = 0; i + 1 < C.length; i++) {
      const mid = (C[i] + C[i + 1]) / 2, p = path.point(C[i], off, mid), q = path.point(C[i + 1], off, mid);
      const np = [p.n[0] * k, 0, p.n[1] * k], nq = [q.n[0] * k, 0, q.n[1] * k];
      face(m, [[p.x, y0, p.z], [q.x, y0, q.z], [q.x, y1, q.z], [p.x, y1, p.z]], [np, nq, nq, np], [[C[i], y0], [C[i + 1], y0], [C[i + 1], y1], [C[i], y1]]);
    }
  }
  // A level strip between two offsets, facing up (1) or down (-1)
  function shelf(m, path, a, b, y, o0, o1, dir) {
    const C = path.cuts(a, b);
    for (let i = 0; i + 1 < C.length; i++) {
      const mid = (C[i] + C[i + 1]) / 2, P = [[C[i], o0], [C[i + 1], o0], [C[i + 1], o1], [C[i], o1]];
      face(m, P.map(([v, o]) => { const p = path.point(v, o, mid); return [p.x, y, p.z]; }), [0, dir, 0], P);
    }
  }
  // The end of a bar: dir is -1 for its left end, 1 for its right
  function end(m, path, v, y0, y1, o0, o1, dir, mid) {
    const p = path.point(v, o0, mid), q = path.point(v, o1, mid);
    face(m, [[p.x, y0, p.z], [q.x, y0, q.z], [q.x, y1, q.z], [p.x, y1, p.z]], [p.n[1] * dir, 0, -p.n[0] * dir], [[o0, y0], [o1, y0], [o1, y1], [o0, y1]]);
  }
  // A solid bar along the wall, from offset o0 (inside) to o1 (outside)
  function bar(m, path, a, b, y0, y1, o0, o1, back = false) {
    strip(m, path, a, b, y0, y1, o1);
    if (back) strip(m, path, a, b, y0, y1, o0, true);
    shelf(m, path, a, b, y1, o0, o1, 1); shelf(m, path, a, b, y0, o0, o1, -1);
    end(m, path, a, y0, y1, o0, o1, -1, a + 1e-4); end(m, path, b, y0, y1, o0, o1, 1, b - 1e-4);
  }
  // A wall with openings cut out of it, each {a, b, y0, y1}
  function wall(m, path, a, b, y0, y1, holes) {
    const H = holes.filter((h) => h.b > a && h.a < b), C = path.cuts(a, b, H.flatMap((h) => [h.a, h.b]).filter((v) => v > a && v < b));
    for (let i = 0; i + 1 < C.length; i++) {
      const mid = (C[i] + C[i + 1]) / 2;
      let y = y0;
      for (const h of H.filter((o) => o.a < mid && o.b > mid).sort((p, q) => p.y0 - q.y0)) { if (h.y0 > y + 1e-4) strip(m, path, C[i], C[i + 1], y, h.y0); y = Math.max(y, h.y1); }
      if (y < y1 - 1e-4) strip(m, path, C[i], C[i + 1], y, y1);
    }
  }
  /*
   * The sides of an opening, running back from the wall's face, with its upper corners rounded by rl (left) and rr (right).
   * A rounded corner also gets the piece of wall that fills it.
   */
  function reveal(m, path, h, depth, rl = 0, rr = 0, square = m) {
    end(rl ? m : square, path, h.a, h.y0, h.y1 - rl, -depth, 0, 1, h.a + 1e-4); end(rr ? m : square, path, h.b, h.y0, h.y1 - rr, -depth, 0, -1, h.b - 1e-4);
    shelf(m, path, h.a + rl, h.b - rr, h.y1, -depth, 0, -1);
    if (h.y0 > 0.4) shelf(m, path, h.a, h.b, h.y0, -depth, 0, 1);
    for (const [r, corner, k] of [[rl, h.a, 1], [rr, h.b, -1]]) for (let i = 0; r && i < 8; i++) {
      const A = [i, i + 1].map((j) => { const t = j * Math.PI / 16; return [corner + k * r * (1 - Math.cos(t)), h.y1 - r + r * Math.sin(t), Math.cos(t), Math.sin(t)]; });
      const mid = (A[0][0] + A[1][0]) / 2, P = (v, y, o) => { const p = path.point(v, o, mid); return [p.x, y, p.z]; }, n = path.point(mid).n;
      face(m, [P(A[0][0], A[0][1], 0), P(A[1][0], A[1][1], 0), P(A[1][0], h.y1, 0), P(A[0][0], h.y1, 0)], [n[0], 0, n[1]], [[A[0][0], A[0][1]], [A[1][0], A[1][1]], [A[1][0], h.y1], [A[0][0], h.y1]]);
      face(m, [P(A[0][0], A[0][1], 0), P(A[1][0], A[1][1], 0), P(A[1][0], A[1][1], -depth), P(A[0][0], A[0][1], -depth)],
        A.concat([A[1], A[0]]).slice(0, 4).map(([, , c, s]) => [n[1] * c * k, -s, -n[0] * c * k]), [[0, 0], [1, 0], [1, 1], [0, 1]]);
    }
  }
  // A flat polygon in metres, facing up or down
  function flat(m, pts, y, dir = 1) {
    const V = pts.map(([x, z]) => new THREE.Vector2(x, z)), B = buf[m];
    for (const t of THREE.ShapeUtils.triangulateShape(V, [])) {
      const [a, b, c] = t.map((i) => pts[i]);
      const up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0;
      for (const q of up === dir > 0 ? [a, b, c] : [a, c, b]) { B.p.push(q[0], y, q[1]); B.n.push(0, dir, 0); B.t.push(q[0], q[1]); }
    }
  }
  // A box turned by an angle (x axis toward +z), with an optional different top
  function box(m, x, z, w, d, y0, y1, turn = 0, top = m) {
    const c = Math.cos(turn), s = Math.sin(turn), C = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([a, b]) => [x + a * w / 2 * c - b * d / 2 * s, z + a * w / 2 * s + b * d / 2 * c]);
    C.forEach((p, i) => {
      const q = C[(i + 1) % 4], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      face(m, [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], [-(q[1] - p[1]) / L, 0, (q[0] - p[0]) / L], [[0, y0], [L, y0], [L, y1], [0, y1]]);
    });
    flat(top, C, y1);
  }

  // ---------------------------------------------------------------- the two outlines, read off the floor plans (plan pixels to feet)
  const up = ([x, y]) => [(x - 114) / 9.593, (y - 90) / 10.02], gp = ([x, y]) => [(x - 88) / 9.593, (y - 88) / 10.02];
  const make = (f, list) => makePath(list.map((q) => q.c ? { c: q.c.map(f) } : q.mark ? q : f(q)));
  const T = make(up, [                                               // floors 2 to 6
    [114, 90], [114, 465], { c: [[114, 513], [157, 568]] }, { mark: "sw0" }, [695, 1253], { mark: "sw1" }, { c: [[719, 1283], [765, 1283]] },
    [1247, 1283], { mark: "e0" }, [1247, 962], { mark: "e1" }, { c: [[1247, 942], [1195, 875]] }, { mark: "ne0" }, [628, 150], { mark: "ne1" },
    { c: [[581, 90], [545, 90]] }, { mark: "n0" },
  ]);
  const G = make(gp, [                                               // the ground floor
    [200, 114], { c: [[113, 114], [113, 205]] }, [113, 470], { c: [[113, 508], [145, 548]] }, [553, 1103], { c: [[578, 1137], [578, 1190]] }, { mark: "low" },
    [578, 1281], { mark: "s0" }, [1221, 1281], { mark: "e0" }, [1221, 560], { mark: "e1" }, { c: [[1221, 530], [1200, 505]] }, [1150, 447],
    { c: [[1113, 405], [1065, 465]] }, { mark: "tip" }, [960, 550], { c: [[895, 602], [835, 550]] }, { mark: "ne0" }, [600, 245], { c: [[499, 114], [385, 114]] }, { mark: "n0" },
  ]);
  const Zft = (x, z) => z, Sft = (x, z) => 0.6325 * x + 0.7745 * z;  // depth from 79th St; distance along the tracks' diagonal
  // Turn a reading off the west or the north-east elevation (pixels) into a distance along an outline
  const west = (path, px, a = 0, b = path.marks.s0 || path.marks.sw1 + 1) => path.find(Zft, (px - 113) / 14.07, a, b);
  const east = (path, px, a, b) => path.find(Sft, (2497 - px) / 14.32, a, b);

  // ---------------------------------------------------------------- windows of floors 2 to 6
  /*
   * One row of windows as read from the elevations: [left, right, panel, bar]. panel is the copper-colored strip at the left (negative) or
   * right (positive) side, as a share of the width; bar is the upright's place, with its sign telling which side has the low sash.
   */
  const holes = [], R = 0.24, F = 0.055;
  function windowAt(a, b, floor, panel = 0, upright = 0) {
    const h = { a, b, y0: (floor + SILL) * FT, y1: (floor + HEAD) * FT }, w = b - a;
    holes.push(h);
    reveal("frame", T, h, R);
    let l = a, r = b;
    if (panel < 0) { l = a - panel * w; bar("copper", T, a, l, h.y0, h.y1, -R, -0.1); }
    if (panel > 0) { r = b - panel * w; bar("copper", T, r, b, h.y0, h.y1, -R, -0.1); }
    strip("glass", T, l, r, h.y0, h.y1, -R);
    const o0 = -R, o1 = -R + 0.07, sash = (floor + SASH) * FT, x = a + Math.abs(upright) * w;
    bar("frame", T, l, l + F, h.y0, h.y1, o0, o1); bar("frame", T, r - F, r, h.y0, h.y1, o0, o1);
    bar("frame", T, l + F, r - F, h.y0, h.y0 + F, o0, o1); bar("frame", T, l + F, r - F, h.y1 - F, h.y1, o0, o1);
    if (upright) bar("frame", T, x - F / 2, x + F / 2, h.y0 + F, h.y1 - F, o0, o1);
    bar("frame", T, upright > 0 ? x + F / 2 : l + F, upright < 0 ? x - F / 2 : r - F, sash - F / 2, sash + F / 2, o0, o1);
  }
  // Even floors (2, 4, 6) and odd floors (3, 5) alternate
  const WEST_A = [[272, 354, 0.33], [408, 501, 0, 0.4], [545, 638, 0.28], [1000, 1050, -0.36], [1079, 1122], [1149, 1221, 0, -0.57], [1250, 1312, -0.29], [1342, 1414, 0, 0.5], [1470, 1556, 0, 0.42], [1590, 1634], [1670, 1732, -0.27]];
  const WEST_B = [[289, 383, 0, 0.4], [444, 528, 0.33], [572, 638], [1000, 1065, 0, 0.23], [1092, 1142, 0.54], [1170, 1242, 0, -0.51], [1270, 1342, 0, -0.51], [1370, 1420, 0.54], [1470, 1556, 0, -0.42], [1590, 1654, -0.31], [1689, 1732]];
  const EAST_A = [[1328, 1421, 0, -0.61], [1468, 1562, 0, -0.61], [1600, 1665, 0.46]];
  const EAST_A2 = [[604, 689, -0.34], [726, 782], [828, 924, 0, -0.62], [962, 1028, 0.47], [1073, 1158, 0, -0.67], [1195, 1233]];
  const EAST_B = [[1328, 1421, 0, -0.61], [1468, 1534, -0.44], [1570, 1665, 0, -0.6], [622, 660], [698, 782, 0, -0.68], [828, 896, -0.44], [933, 1028, 0, 0.39], [1073, 1130], [1167, 1233, -0.45]];
  const NORTH_A = [[2110, 2146], [2185, 2221], [2250, 2290, 0.6], [2320, 2378, 0, -0.45], [2408, 2445]], NORTH_B = [[2110, 2162, 0.46], [2185, 2208], [2238, 2274], [2302, 2362, 0, -0.45], [2390, 2445, -0.25]];
  const SIDE_A = [[170, 223], [262, 336, -0.4], [363, 395], [423, 467]], SIDE_B = [[165, 241, -0.41], [283, 336], [363, 395], [423, 467]];
  const mk = T.marks;
  FLOORS.forEach((floor, i) => {
    const even = i % 2 === 0;
    for (const [a, b, p, u] of even ? WEST_A : WEST_B) windowAt(west(T, a), west(T, b), floor, p, u);
    for (const [a, b, p, u] of even ? NORTH_A : NORTH_B) windowAt(east(T, a, mk.ne1, T.length), east(T, b, mk.ne1, T.length), floor, p, u);
    for (const [a, b, p, u] of even ? (i ? EAST_A.concat(EAST_A2) : EAST_A) : EAST_B) windowAt(east(T, a, mk.ne0, mk.ne1), east(T, b, mk.ne0, mk.ne1), floor, p, u);
    for (const [a, b, p, u] of (even ? SIDE_A : SIDE_B).slice(0, i ? 4 : 3)) windowAt(east(T, a, mk.e0, mk.e1), east(T, b, mk.e0, mk.e1), floor, p, u);
    // Copper-colored panels joining one column of windows on the Exchange Ave side
    if (i < 4) {
      const h = { a: west(T, 1470), b: west(T, 1556), y0: (floor + HEAD) * FT, y1: (FLOORS[i + 1] + SILL) * FT };
      holes.push(h);
      strip("copper", T, h.a, h.b, h.y0, h.y1, -0.1);
      end("brick", T, h.a, h.y0, h.y1, -0.1, 0, 1, h.a + 1e-4); end("brick", T, h.b, h.y0, h.y1, -0.1, 0, -1, h.b - 1e-4);
    }
  });

  // The glass strip at the corner of 79th and Exchange, from the soffit to the coping
  {
    const h = { a: west(T, 133), b: west(T, 200), y0: (BASE + 0.15) * FT, y1: BRICK_TOP * FT - 0.03 };
    holes.push(h);
    reveal("frame", T, h, 0.12);
    strip("spandrel", T, h.a, h.b, h.y0, h.y1, -0.12);
    for (const f of FLOORS) {
      strip("glass", T, h.a, h.b, f * FT, (f + 9.1) * FT, -0.07);
      for (const y of [f, f + 9.1]) bar("frame", T, h.a, h.b, y * FT - 0.035, y * FT + 0.035, -0.12, -0.02);
    }
    bar("frame", T, h.a, h.b, 74.4 * FT, 74.4 * FT + 0.07, -0.12, -0.02);
  }

  // The lounge and gym on floor 2: a glass wall set back under the floors above, opening onto the deck
  const lounge = { a: east(T, 590, mk.ne0 - 0.5, mk.ne1), b: east(T, 1279, mk.ne0, mk.ne1), y0: BASE * FT, y1: 23.9 * FT }, BACK = 1.8;
  {
    holes.push(lounge);
    reveal("copper", T, { ...lounge, y0: BASE * FT }, BACK);
    const y0 = DECK * FT, y1 = lounge.y1, a = lounge.a, b = lounge.b;
    strip("store", T, a, b, y0, y1, -BACK + 0.02);
    const col = (px) => east(T, px, mk.ne0 - 0.5, mk.ne1);
    for (const [p, q] of [[591, 615], [812, 838], [1028, 1052], [1246, 1268]]) bar("copper", T, col(p), col(q), y0 - 0.06, y1 - 0.01, -BACK, -BACK + 0.14);
    for (const p of [665, 745, 885, 933, 980, 1098, 1140, 1193]) bar("frame", T, col(p) - F / 2, col(p) + F / 2, y0 + 0.02, y1 - 0.02, -BACK, -BACK + 0.1);
    for (const y of [y0, y0 + 2.15, y1 - 0.11]) bar("frame", T, a + 0.06, b - 0.06, y, y + 0.08, -BACK, -BACK + 0.08);
  }
  wall("brick", T, 0, T.length, BASE * FT, BRICK_TOP * FT, holes);
  flat("copperDark", T.pts.slice(0, -1), BASE * FT, -1);

  // ---------------------------------------------------------------- the two stacks of bay windows
  /*
   * a to b along the wall, out metres deep. The glass wraps round the end nearer 79th St; the other end is a copper-colored panel.
   * glassA and glassB bound the glass on the front; bars lists the uprights.
   */
  function bay(a, b, out, glassA, glassB, bars, wrapLeft) {
    const at = (v, o) => { const p = T.point(v, o); return [(p.x - WEST) / FT, (p.z - NORTH) / FT]; };
    const P = makePath([at(a, -0.05), at(a, out), at(b, out), at(b, -0.05)], false), s = P.segs, off = -0.09;
    const front = (v) => s[1].u0 + (v - a);                          // from the wall's distances to the bay's own
    const from = wrapLeft ? 0 : front(glassA), to = wrapLeft ? front(glassB) : P.length;
    FLOORS.forEach((f, i) => {
      const y0 = (f + 0.5) * FT, y1 = (f + 8.9) * FT, yb = (i ? f - 2.4 : 13.75) * FT;
      strip("copper", P, 0, P.length, yb, y0);                       // the band below this floor's glass
      strip("glass", P, from, to, y0, y1, off);
      strip("copper", P, wrapLeft ? to : 0, wrapLeft ? P.length : from, y0, y1);
      end("copper", P, wrapLeft ? to : from, y0, y1, off, 0, wrapLeft ? -1 : 1, wrapLeft ? to - 0.01 : from + 0.01);
      shelf("copper", P, from, to, y0, off, 0, 1); shelf("copper", P, from, to, y1, off, 0, -1);
      for (const v of bars.map(front).concat([wrapLeft ? s[1].u0 : s[1].u1, wrapLeft ? s[0].u0 + 0.12 : s[2].u1 - 0.12])) {
        const c = Math.min(Math.max(v, from + F), to - F), corner = v === s[1].u0 || v === s[1].u1;
        if (corner) { const p = P.point(v, 0, s[1].u0 + 0.1), q = T.point(a, 0).n; box("frame", p.x - q[0] * 0.09, p.z - q[1] * 0.09, 0.1, 0.1, y0, y1, Math.atan2(-q[0], q[1])); }
        else bar("frame", P, c - F / 2, c + F / 2, y0, y1, off, off + 0.06);
      }
      const t = y0 + (y1 - y0) * 0.34;
      bar("frame", P, front(bars[wrapLeft ? 1 : 0]) + F, (wrapLeft ? to : front(bars[2])) - F, t - F / 2, t + F / 2, off, off + 0.06);
      for (const [y, d] of [[y0, 0], [y1 - F, 0]]) bar("frame", P, s[1].u0 + 0.12, s[1].u1 - 0.12 < to ? s[1].u1 - 0.12 : to, y, y + F, off, off + 0.05);
      if (i) bar("copperDark", P, 0, P.length, yb + 0.33, yb + 0.36, -0.02, 0.05);   // the joint between two bays
    });
    strip("copper", P, 0, P.length, 69.23 * FT, 71 * FT);
    const C = P.pts;
    flat("copper", C, 71 * FT); flat("copper", C, 13.75 * FT, -1);
  }
  bay(west(T, 781), west(T, 964), 1.0, west(T, 785), west(T, 933), [805, 850, 892].map((p) => west(T, p)), true);
  {
    const e = (p) => east(T, p, mk.ne0, mk.ne1);
    bay(e(1712), e(1954), 0.88, e(1760), e(1950), [1806, 1853, 1902].map(e), false);
  }

  // ---------------------------------------------------------------- coping and roof
  bar("coping", T, 0, T.length, BRICK_TOP * FT, TOP * FT, -0.32, 0.06, true);
  flat("roof", T.pts.slice(0, -1).map((_, i) => { const p = T.point(T.segs[i].u0, -0.2, T.segs[i].u0 + 1e-3); return [p.x, p.z]; }), ROOF * FT);
  const TURN = Math.atan2(0.7745, 0.6325), Y = ROOF * FT;            // the building's long diagonal
  const plan = (x, y) => toM(gp([x, y]));
  {
    const [x, z] = plan(633, 830);                                   // elevator overrun
    box("brick", x, z, 5.6, 3.1, Y, 78.6 * FT, TURN, "roof");
    box("coping", x, z, 5.75, 3.25, 78.6 * FT, 78.6 * FT + 0.08, TURN, "roof");
  }
  // Small units, one to three homes each, where the aerial shows them (aerial crop pixels)
  const air = (x, y) => [-30.8 + x * 0.0585, -31.4 + y * 0.0585];
  const round = (x, z, r, y) => flat("fan", Array.from({ length: 12 }, (_, i) => [x + r * Math.cos(i * Math.PI / 6), z + r * Math.sin(i * Math.PI / 6)]), y);
  for (const [a, b] of [[497, 293], [533, 341], [622, 441], [666, 502], [717, 553], [763, 612], [801, 672], [541, 500], [462, 574], [411, 612], [453, 658], [491, 703], [527, 751], [577, 803]]) {
    const [x, z] = air(a, b);
    box("fan", x, z, 0.85, 0.85, Y, Y + 0.3, TURN);
    box("unit", x, z, 0.95, 0.95, Y + 0.3, 80.3 * FT, TURN);
    round(x, z, 0.36, 80.3 * FT + 0.05);
  }
  for (const [a, b, w, d, h] of [[520, 415, 2.6, 1.5, 1.7], [625, 690, 2.2, 1.4, 1.5]]) {
    const [x, z] = air(a, b);
    box("coping", x, z, w + 0.2, d + 0.2, Y, Y + 0.3, TURN); box("unit", x, z, w, d, Y + 0.3, Y + h, TURN);
    for (const k of [-0.27, 0.27]) round(x + k * w * Math.cos(TURN), z + k * w * Math.sin(TURN), 0.42, Y + h + 0.05);
  }
  for (const [a, b] of [[430, 470], [600, 540], [345, 330], [690, 760]]) { const [x, z] = air(a, b); box("unit", x, z, 0.4, 0.4, Y, Y + 0.7, TURN); }

  // ---------------------------------------------------------------- ground floor
  const gm = G.marks, ground = [], GD = 0.25, GT = 10.9 * FT;
  // A storefront: rounded upper corners, uprights about 1.25 m apart, a rail at 7.9 ft, and doors at the places listed
  function storefront(a, b, rl, rr, doors = []) {
    const h = { a, b, y0: 0, y1: GT }, r = 0.95;
    ground.push(h);
    reveal("copper", G, h, GD, rl * r, rr * r, "frame");
    strip("store", G, a, b, h.y0, h.y1, -GD);
    const n = Math.max(2, Math.round((b - a) / 1.25)), o1 = -GD + 0.09;
    for (let i = 0; i <= n; i++) { const v = Math.min(Math.max(a + (b - a) * i / n, a + 0.04), b - 0.04); bar("frame", G, v - 0.03, v + 0.03, h.y0, h.y1 - (i === 0 && rl || i === n && rr ? r * 0.9 : 0), -GD, o1); }
    bar("frame", G, a, b, 7.9 * FT, 7.9 * FT + 0.06, -GD, o1 - 0.02); bar("frame", G, a, b, h.y0, 0.3, -GD, o1 - 0.02);
    for (const d of doors) for (const v of [d, d + 0.96]) bar("frame", G, v - 0.05, v + 0.05, h.y0, 7.9 * FT, -GD, o1 + 0.03);
    for (const d of doors) { bar("frame", G, d, d + 0.96, 0, 0.28, -GD, o1 + 0.03); bar("frame", G, d, d + 0.96, 7.9 * FT - 0.1, 7.9 * FT + 0.05, -GD, o1 + 0.03); bar("unit", G, d + 0.74, d + 0.79, 0.85, 1.5, o1 + 0.03, o1 + 0.08); }   // each door's rails and pull
  }
  const w = (px) => west(G, px, 0, gm.s0), e = (px) => east(G, px, gm.ne0 - 0.2, gm.n0);
  storefront(0.1, w(296), 0, 1);
  storefront(w(351), w(543), 1, 1, [w(353)]);
  storefront(w(598), w(905), 1, 1, [w(600), w(765), w(820)]);
  storefront(w(1010), w(1222), 1, 1);
  storefront(w(1317), w(1525), 1, 1, [w(1486)]);
  storefront(gm.tip + 0.35, e(1432), 0, 1, [gm.tip + 0.6, e(1392)]);
  storefront(e(1492), e(1800), 1, 1, [e(1752)]);
  storefront(e(1865), G.length - 0.1, 1, 0, [e(2315)]);
  // Plain metal doors: the south end of the west side, and the alley side
  function door(a, b, top, leaves) {
    const h = { a, b, y0: 0, y1: top * FT };
    ground.push(h);
    reveal("frame", G, h, 0.14);
    strip("door", G, a, b, h.y0, h.y1, -0.14);
    for (let i = 1; i < leaves; i++) { const v = a + (b - a) * i / leaves; bar("frame", G, v - 0.02, v + 0.02, h.y0, h.y1, -0.14, -0.08); }
  }
  door(gm.low + 0.25, gm.s0 - 0.45, 8.1, 2);
  const side = (px) => east(G, px, gm.e0, gm.e1);
  for (const [a, b, n] of [[135, 172, 1], [296, 333, 1], [360, 428, 2], [530, 617, 1], [640, 682, 1]]) door(side(a), side(b), 8.1, n);
  // Walls: copper-colored panel round the shop and the arches, brick elsewhere
  for (const [m, a, b] of [["frame", 0, 0.1], ["copper", 0.1, w(955)], ["brick", w(955), w(1003)], ["copper", w(1003), w(1230)], ["brick", w(1230), w(1310)], ["copper", w(1310), w(1535)],
    ["brick", w(1535), gm.tip], ["copper", gm.tip, G.length - 0.1], ["frame", G.length - 0.1, G.length]]) wall(m, G, a, b, 0, BASE * FT, ground);
  strip("copperDark", G, w(908), w(950), 0.06, 7.9 * FT, 0.05);      // the dark panel beside the residents' entrance
  for (const v of [w(908), w(950)]) end("copperDark", G, v, 0.06, 7.9 * FT, 0, 0.05, v === w(908) ? -1 : 1, v);
  // Entrance canopy under the bay window
  bar("copper", G, w(768), w(958), 11 * FT, 11.8 * FT, 0, 1.45);
  // The low corner that reaches past the curve of the floors above, beside the Ringer Building
  flat("roof", [[556, 1100], [578, 1140], [578, 1281], [800, 1281], [800, 1200]].map((p) => plan(...p)), BASE * FT - 0.06);
  bar("coping", G, w(1552), gm.s0, BASE * FT, BASE * FT + 0.12, -0.25, 0.05, true);

  // ---------------------------------------------------------------- the wing with the deck on top
  const eastEnd = G.find(Zft, 86.9, gm.e0, gm.e1), cross = G.find((x) => x, (929 - 88) / 9.593, gm.tip, gm.ne0 - 0.8);
  bar("brick", G, eastEnd, gm.tip, BASE * FT, WING * FT, -0.3, 0, true);
  bar("coping", G, eastEnd, gm.tip, WING * FT, WING * FT + 0.09, -0.35, 0.05, true);
  bar("copper", G, gm.tip, cross, BASE * FT, FASCIA * FT, -0.2, 0, true);
  bar("copper", T, east(T, 1187, mk.ne0, mk.ne1), lounge.b, BASE * FT, FASCIA * FT, -0.2, 0, true);
  strip("copper", T, east(T, 1060, mk.ne0, mk.ne1), east(T, 1187, mk.ne0, mk.ne1), BASE * FT, DECK * FT, 0);   // closes the gap behind the metal edge
  {
    const edge = G.cuts(eastEnd, cross).map((v) => { const p = G.point(v, -0.1); return [p.x, p.z]; });
    flat("paver", [...edge, ...[[880, 512], [828, 545], [1125, 940], [1200, 975]].map((p) => plan(...p))], DECK * FT);
    // Railing: thin upright pickets between two rails
    const spans = [[eastEnd + 0.6, gm.tip, WING * FT + 0.09], [gm.tip, cross, FASCIA * FT]];
    for (const [a, b, y] of spans) {
      bar("rail", G, a, b, RAIL * FT - 0.05, RAIL * FT, -0.18, -0.12, true); bar("rail", G, a, b, y + 0.05, y + 0.09, -0.17, -0.13, true);
      const n = Math.round((b - a) / 0.14);
      for (let i = 0; i <= n; i++) { const p = G.point(a + (b - a) * i / n, -0.15); box("rail", p.x, p.z, 0.025, 0.045, y, RAIL * FT - 0.02, Math.atan2(p.n[0], -p.n[1])); }
    }
  }
  // Patio fence on the tracks' side, 4 ft 11 in tall, from the wing toward 79th St
  {
    const a = plan(1108, 432), b = plan(905, 172), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 0.16), t = Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (let i = 0; i <= n; i++) box("rail", a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, 0.05, 0.03, 0, 1.5, t);
    for (const y of [0.18, 1.32]) box("rail", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, L, 0.05, y, y + 0.05, t);
  }

  // ---------------------------------------------------------------- one mesh per material
  for (const [k, b] of Object.entries(buf)) {
    if (!b.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, M[k]);
    mesh.name = "thrive-exchange-" + k;
    mesh.castShadow = mesh.receiveShadow = true;
    M[k].name = k;
    group.add(mesh);
  }
  return group;
}
