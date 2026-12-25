/*
 * Park Place: the 19-level brick condominium tower on a brick garage-and-apartment base at 600 N Kingsbury St, River North,
 * Chicago, on the east bank of the North Branch just north of the Ohio-Ontario ramp bridge. Solomon Cordwell Buenz, 2002.
 * Made for Chicago Cityscape's Development Map.
 *
 * What it draws:
 *   - The L-shaped tan brick tower: rounded glass corner at Ontario and Kingsbury, window bays in linked two-floor stacks,
 *     raised brick end blocks with piers, a lower roof (57.5 m) with a stone cornice on the courtyard side, balcony stacks.
 *   - The seven-level red brick base: glass drum with its disc roof, stepped glass corners toward the river, open loggias on the
 *     north side, the terrace with its hedges and paving, the lower garage roof on the south (drawn without its cars).
 *
 * Measured: the plan (OpenStreetMap way 210308537 and its parts 686309061 and 686309067, moved up to 1 m to fit the LiDAR);
 *   the roofs (Cook County 2022 LiDAR: terrace 21.2 m, courtyard-side roof 57.5 m, main roof 61.0 m, penthouse 64.0 m, garage roof
 *   16.2 m, disc roof 24 m; ground 180.2 m NAVD88); the terrace and roof layout (2025 county aerial).
 * Counted or scaled from photos: the 12 tower floors over the base, the north, west, south-west and south window columns.
 * Assumed: all of the Kingsbury St front below and beside the rounded corner, the south-east block, the base's lowest floors,
 *   the garage door, parapet heights to about 1 m, shrubs, and the light weathering.
 * Replaces OpenStreetMap way 210308537. About 29,800 triangles, 6 materials.
 * Sources and licenses: park-place.md.
 *
 *   import { buildParkPlace } from "./park-place.js";
 *   scene.add(buildParkPlace({ THREE, origin }));
 */
export const PARK_PLACE_CENTRE = [-87.641491, 41.892879];
export const PARK_PLACE_BBOX = [-87.641969, 41.892670, -87.640980, 41.893092];   // west, south, east, north

// OpenStreetMap's outline of the building, in meters from the center (x east, z south)
const OSM_RING = [[-19.8, 19.2], [-19.8, 15.3], [-22.7, 10.7], [-24.6, 10.7], [-24.6, 7.6], [-25.7, 5.9], [-27.6, 5.9], [-27.6, 2.6], [-30.6, -2.2],
  [-32.4, -2.2], [-32.4, -5.2], [-33.4, -6.8], [-35.3, -6.8], [-35.2, -9.6], [-36.5, -11.8], [-37.9, -13.1], [-38.8, -14.7], [-39, -16.2], [-38.9, -18.5],
  [-38, -20], [-36.6, -21.3], [-35, -22.2], [-33.1, -22.4], [-31.2, -22], [-29.5, -21], [-25.4, -21.1], [6.7, -21.3], [9.2, -22.1], [11.6, -22.2],
  [14.2, -21.6], [16.2, -20.1], [17.8, -18.3], [18.7, -15.9], [41.8, 19.6], [37.4, 21.9], [29.1, 22.2], [8.2, 22.6], [0.3, 22.7], [0.3, 18.9]];
function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
// Closed rings [x, z, x, z, ...] round origin for the basemap buildings this model replaces
export function parkPlaceBuildingFootprints(origin = PARK_PLACE_CENTRE) {
  const [cx, cz] = local(origin)(...PARK_PLACE_CENTRE);
  return [[...OSM_RING, OSM_RING[0]].flatMap(([x, z]) => [+(x + cx).toFixed(2), +(z + cz).toFixed(2)])];
}
export const parkPlaceSite = parkPlaceBuildingFootprints;

// ---- levels, in meters above the street ----
const DECK = 21.2, FLOOR = 3.0, F0 = 21.5, LOW_ROOF = 57.5, LOW_TOP = 58.5, ROOF = 61.0, PARAPET = 61.8, END_TOP = 64.0, BASE_TOP = 22.2, GARAGE_ROOF = 16.2;
// ---- colors ----
const TAN = 0xa3815f, STUCCO = 0xb48e64, RED = 0x874f40, ORANGE = 0xae7350, STONE = 0xd2c8b4, WHITE = 0xdcdacd, STEEL = 0x6c7375, DARK = 0x3d4345,
  PAVE = 0xc9c3b5, TAR = 0x4b5052, GREEN = 0x5c7a3c;

export function buildParkPlace({ THREE, origin = PARK_PLACE_CENTRE }) {
  const g = new THREE.Group(), [ox, oz] = local(origin)(...PARK_PLACE_CENTRE);
  g.name = "park-place"; g.position.set(ox, 0, oz);
  let seed = 23;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== painted textures: near white, tinted by the vertex colors ========
  const paint = (size, draw) => {
    const cv = document.createElement("canvas"); cv.width = cv.height = size; draw(cv.getContext("2d"), size);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  // Brick: one tile is 2.4 m, 24 courses, with a little variation from brick to brick
  const brickTex = paint(512, (c, s) => {
    c.fillStyle = "#d9d4cc"; c.fillRect(0, 0, s, s);
    const n = 24, h = s / n, w = s / 10;
    for (let r = 0; r < n; r++) for (let i = 0; i < 10; i++) {
      const v = 224 + Math.floor(rnd() * 31), x = (i + (r % 2) / 2) * w;
      c.fillStyle = "rgb(" + v + "," + (v - 3) + "," + (v - 7) + ")";
      for (const dx of [0, -s]) c.fillRect(x + dx + 1, r * h + 1, w - 2, h - 2);
    }
  });
  // Roofs and paving: soft blotches; one tile is 12 m
  const roofTex = paint(512, (c, s) => {
    c.fillStyle = "#efefef"; c.fillRect(0, 0, s, s);
    for (let i = 0; i < 60; i++) {
      const x = rnd() * s, y = rnd() * s, r = 15 + rnd() * 60, d = rnd() < 0.5 ? "255,255,255" : "165,165,160";
      for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
        const q = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        q.addColorStop(0, "rgba(" + d + ",.32)"); q.addColorStop(1, "rgba(" + d + ",0)"); c.fillStyle = q; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  });
  const std = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, ...o });
  const mats = { brick: std({ map: brickTex }), roof: std({ map: roofTex }), plain: std({ roughness: 0.8 }), glass: std({ roughness: 0.5, metalness: 0.1 }),
    rail: std({ roughness: 0.7, side: THREE.DoubleSide }), green: std({ roughness: 1, flatShading: true }) };

  // ======== one bucket of triangles per material ========
  const B = {}; for (const k in mats) B[k] = { p: [], n: [], c: [], u: [] };
  const col = new THREE.Color();
  const tri = (b, pts, n, color, uvs) => {
    col.set(color);
    for (let i = 0; i < 3; i++) { b.p.push(...pts[i]); b.n.push(...n); b.c.push(col.r, col.g, col.b); b.u.push(...uvs[i]); }
  };
  // Any flat quad, its corners counterclockwise seen from the side that shows
  const quad = (k, a, b, c, d, color, uv) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    const w = uv || [[0, 0], [1, 0], [1, 1], [0, 1]];
    tri(B[k], [a, b, c], n, color, [w[0], w[1], w[2]]); tri(B[k], [a, c, d], n, color, [w[0], w[2], w[3]]);
  };
  // A wall's frame: s meters along it from p to q, y up, d meters out. Walls run clockwise on a map, so the outside is on the left.
  const frame = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L;
    const at = (s, y, d = 0) => [p[0] + ux * s + uz * d, y, p[1] + uz * s - ux * d];
    const r = (k, s0, s1, y0, y1, d, color) => {
      if (s1 - s0 < 0.01 || y1 - y0 < 0.01) return;
      const o = (p[0] + p[1]) * 0.37, m = 2.4;
      quad(k, at(s1, y0, d), at(s0, y0, d), at(s0, y1, d), at(s1, y1, d), color, [[-(s1 + o) / m, y0 / m], [-(s0 + o) / m, y0 / m], [-(s0 + o) / m, y1 / m], [-(s1 + o) / m, y1 / m]]);
    };
    // a box against the wall, from depth d0 to d1, without its back
    const box = (k, s0, s1, y0, y1, d0, d1, color) => {
      r(k, s0, s1, y0, y1, d1, color);
      const v = [[0, y0 / 2.4], [(d1 - d0) / 2.4, y0 / 2.4], [(d1 - d0) / 2.4, y1 / 2.4], [0, y1 / 2.4]];
      quad(k, at(s0, y0, d1), at(s0, y0, d0), at(s0, y1, d0), at(s0, y1, d1), color, v);
      quad(k, at(s1, y0, d0), at(s1, y0, d1), at(s1, y1, d1), at(s1, y1, d0), color, v);
      quad(k, at(s0, y1, d0), at(s1, y1, d0), at(s1, y1, d1), at(s0, y1, d1), color, v);
      quad(k, at(s0, y0, d1), at(s1, y0, d1), at(s1, y0, d0), at(s0, y0, d0), color, v);
    };
    return { L, at, r, box };
  };
  const GLASS = [0x64968d, 0x74a89e, 0x527a7a, 0x86bdb0, 0x46676a, 0x98c9bc, 0x6b9c93, 0x3b565a];
  const glass = () => GLASS[Math.floor(rnd() * GLASS.length)];
  const shade = (hex, f) => { col.set(hex); col.multiplyScalar(f); return "#" + col.getHexString(); };

  /*
   * One opening in a wall whose face stands at depth f: reveals, a frame sheet, and panes in front of it. kind: "win" (a big pane
   * over two low ones), "door", "tall" (two floors linked by a white panel), "glaze" (panes with a middle bar), "loggia" (a deep
   * open balcony) "ribbon" (strip window) and
   * "dark" (a garage opening or door, with nothing in front of its dark back).
   */
  const opening = (W, a, b, y0, y1, kind, f, frameCol, wallCol, k) => {
    const dep = kind === "loggia" ? 1.5 : 0.2, z = f - dep, rc = kind === "loggia" ? wallCol : frameCol, rk = kind === "loggia" ? k : "plain";
    const c = shade(rc, 0.86);
    quad(rk, W.at(a, y0, z), W.at(a, y0, f), W.at(a, y1, f), W.at(a, y1, z), c); quad(rk, W.at(b, y0, f), W.at(b, y0, z), W.at(b, y1, z), W.at(b, y1, f), c);
    quad(rk, W.at(a, y0, z), W.at(b, y0, z), W.at(b, y0, f), W.at(a, y0, f), c); quad(rk, W.at(a, y1, f), W.at(b, y1, f), W.at(b, y1, z), W.at(a, y1, z), c);
    W.r("plain", a, b, y0, y1, z, frameCol);
    const e = 0.1, p = (s0, s1, t0, t1) => W.r("glass", s0, s1, t0, t1, z + 0.07, glass()), m = (a + b) / 2;
    const win = (t0, t1) => { const s = t0 + (t1 - t0) * 0.28; p(a + e, b - e, s + 0.05, t1 - e); if (b - a > 1.5) { p(a + e, m - 0.05, t0 + e, s - 0.05); p(m + 0.05, b - e, t0 + e, s - 0.05); } else p(a + e, b - e, t0 + e, s - 0.05); };
    if (kind === "win") win(y0, y1);
    else if (kind === "wide") { const t = a + (b - a) * 0.3, s = y0 + (y1 - y0) * 0.3; p(a + e, t - 0.05, y0 + e, y1 - e); p(t + 0.05, b - e, s + 0.05, y1 - e); p(t + 0.05, b - e, y0 + e, s - 0.05); }
    else if (kind === "door") { p(a + e, b - e, y0 + 0.12, y1 - 0.65); p(a + e, b - e, y1 - 0.55, y1 - e); }
    else if (kind === "tall") { const h = (y1 - y0 - 0.7) / 2; win(y0, y0 + h); win(y1 - h, y1); }
    else if (kind === "glaze") { p(a + e, m - 0.05, y0 + e, y1 - e); p(m + 0.05, b - e, y0 + e, y1 - e); }
    else if (kind === "ribbon") { const n = Math.max(1, Math.round((b - a) / 1.6)); for (let i = 0; i < n; i++) p(a + (b - a) * i / n + 0.06, a + (b - a) * (i + 1) / n - 0.06, y0 + 0.08, y1 - 0.08); }
    else if (kind === "loggia") { p(a + e, m - 0.05, y0 + e, y1 - 0.25); p(m + 0.05, b - e, y0 + e, y1 - 0.25); }
  };
  // A railing's front: top and bottom bars and balusters
  const rail = (W, a, b, y, d, sides = 0) => {
    W.r("rail", a, b, y + 1.0, y + 1.07, d, STEEL); W.r("rail", a, b, y + 0.08, y + 0.14, d, STEEL);
    const n = Math.max(3, Math.round((b - a) / 0.3)); for (let i = 0; i <= n; i++) { const s = a + (b - a - 0.05) * i / n; W.r("rail", s, s + 0.05, y + 0.14, y + 1, d, STEEL); }
    if (sides) for (const s of [a, b]) { quad("rail", W.at(s, y + 0.95, 0), W.at(s, y + 0.95, d), W.at(s, y + 1.07, d), W.at(s, y + 1.07, 0), STEEL); quad("rail", W.at(s, y + 0.1, d * 0.45), W.at(s, y + 0.1, d * 0.55), W.at(s, y + 0.95, d * 0.55), W.at(s, y + 0.95, d * 0.45), STEEL); }
  };

  /*
   * A brick wall from y0 to y1 with columns of openings. Each column: a and b (meters along), wins [[bottom, top, kind], ...],
   * out (how far a bay stands out), span (the color between its windows), frame, heads (stone lintels and sills).
   */
  const wall = (p, q, y0, y1, color, cols = [], k = "brick") => {
    const W = frame(p, q); let s = 0;
    for (const c of cols) {
      W.r(k, s, c.a, y0, y1, 0, color); s = c.b;
      const f = c.out || 0, wins = c.wins, sp = c.span || color, sk = sp === color ? k : "plain";
      let y = y0;
      if (f) {                                                        // a bay: brick below and above it, and its two cheeks
        const t0 = wins[0][0] - 0.35, t1 = wins[wins.length - 1][1] + 0.35;
        W.r(k, c.a, c.b, y0, t0, 0, color); W.r(k, c.a, c.b, t1, y1, 0, color); y = t0;
        W.box("plain", c.a, c.b, t0 - 0.15, t0 - 0.01, 0, f, STONE); W.box("plain", c.a, c.b, t1 + 0.01, t1 + 0.15, 0, f, STONE);
        quad(k, W.at(c.a, t0, f), W.at(c.a, t0, 0), W.at(c.a, t1, 0), W.at(c.a, t1, f), sp); quad(k, W.at(c.b, t0, 0), W.at(c.b, t0, f), W.at(c.b, t1, f), W.at(c.b, t1, 0), sp);
      }
      for (const [b0, b1, kind] of wins) {
        const plainPart = !f && y === y0 && b0 - y0 > 1; W.r(plainPart ? k : sk, c.a, c.b, y, b0, f, plainPart ? color : sp); opening(W, c.a, c.b, b0, b1, kind, f, c.frame || WHITE, color, k); y = b1;
        if (c.heads) { W.r("plain", c.a - 0.08, c.b + 0.08, b1 + 0.02, b1 + 0.24, f + 0.06, STONE); W.r("plain", c.a - 0.08, c.b + 0.08, b0 - 0.16, b0 - 0.02, f + 0.06, STONE); }
        if (kind === "loggia") { W.box("plain", c.a, c.b, b0 - 0.4, b0 - 0.02, 0, 0.1, 0x8d9396); rail(W, c.a, c.b, b0, 0.06); }
      }
      if (f) W.r(sk, c.a, c.b, y, wins[wins.length - 1][1] + 0.35, f, sp); else W.r(k, c.a, c.b, y, y1, 0, color);
    }
    W.r(k, s, W.L, y0, y1, 0, color);
    return W;
  };

  // ======== flat areas ========
  const ccw = (r) => { let a = 0; r.forEach((p, i) => { const q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a > 0 ? r : [...r].reverse(); };
  const flat = (ring, y, color, k = "roof") => {
    const R = ccw(ring), v = R.map(([x, z]) => new THREE.Vector2(x, z)), up = [0, 1, 0];
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
      const m = t.map((i) => [R[i][0], y, R[i][1]]);
      const cr = (m[1][0] - m[0][0]) * (m[2][2] - m[0][2]) - (m[2][0] - m[0][0]) * (m[1][2] - m[0][2]);
      if (cr > 0) m.reverse();
      tri(B[k], m, up, color, m.map((a) => [a[0] / 12, a[2] / 12]));
    }
  };
  // A solid block on any ring: sides and top
  const block = (ring, y0, y1, color, k = "plain", top = color, tk = k) => {
    const R = ccw(ring);                                              // positive area with z down = clockwise on a map
    R.forEach((p, i) => frame(p, R[(i + 1) % R.length]).r(k, 0, Math.hypot(p[0] - R[(i + 1) % R.length][0], p[1] - R[(i + 1) % R.length][1]), y0, y1, 0, color));
    flat(R, y1, top, tk);
  };
  const strip = (p, q, w) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / L * w / 2, nz = (q[0] - p[0]) / L * w / 2; return [[p[0] + nx, p[1] + nz], [q[0] + nx, q[1] + nz], [q[0] - nx, q[1] - nz], [p[0] - nx, p[1] - nz]]; };
  // The parapet's inside face and its stone coping, along a clockwise run of points
  const parapet = (pts, roof, top, inner, over = 0.12, ht = 0.16, wide = 0.55, color = STONE) => {
    const N = pts.length, dir = (i) => { const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    const closed = pts[0][0] === pts[N - 1][0] && pts[0][1] === pts[N - 1][1];
    const off = (d) => pts.map((p, i) => {                            // mitered offset, positive outward
      const A = i > 0 ? dir(i - 1) : closed ? dir(N - 2) : dir(0), C = i < N - 1 ? dir(i) : closed ? dir(0) : dir(N - 2);
      let nx = A[1] + C[1], nz = -A[0] - C[0]; const l = Math.hypot(nx, nz); nx /= l; nz /= l; const m = Math.max(0.35, nx * A[1] - nz * A[0]);
      return [p[0] + nx * d / m, p[1] + nz * d / m];
    });
    const O = off(over), I = off(over - wide), J = off(over - wide + 0.1);
    for (let i = 0; i < N - 1; i++) {
      frame(J[i + 1], J[i]).r("brick", 0, Math.hypot(J[i][0] - J[i + 1][0], J[i][1] - J[i + 1][1]), roof, top, 0, inner);
      const v = (p, y) => [p[0], y, p[1]];
      quad("plain", v(O[i + 1], top), v(O[i], top), v(O[i], top + ht), v(O[i + 1], top + ht), color);
      quad("plain", v(I[i], top), v(I[i + 1], top), v(I[i + 1], top + ht), v(I[i], top + ht), color);
      quad("plain", v(I[i], top + ht), v(I[i + 1], top + ht), v(O[i + 1], top + ht), v(O[i], top + ht), color);
      quad("plain", v(O[i], top), v(O[i + 1], top), v(I[i + 1], top), v(I[i], top), color);
    }
  };

  // ======== the tower ========
  // the rounded corner at Ontario and Kingsbury: center (11.3, -14.6), radius 7
  const arc = (cx, cz, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });
  const NW = [-25, -20.6], CURVE = arc(11.3, -14.6, 7, 239, 327.8, 10), N1 = CURVE[0], E1 = CURVE[10], SE = [38.2, 14.6], SX = [29.7, 19.3], SW = [16.2, 18.7],
    IN = [6, 0.4], CH = [-17.8, 0.4], CN = [-23.3, -10.6], WS = [-25, -10.6];
  const y = (i) => F0 + i * FLOOR;                                    // the floor of tower level i, 0 to 11
  const rows = (kind = "win", from = 0, to = 11, extra = 0) => { const r = []; for (let i = from; i <= to; i++) r.push([y(i) + (kind === "door" ? 0.12 : 0.62), y(i) + 2.55 + (i === 11 ? extra : 0), kind]); return r; };
  // two floors linked by a white panel; "lone" floors at the bottom or top when the pairs don't fill the wall
  const linked = (first, extra = 0) => { const r = []; if (first) r.push([y(0) + 0.5, y(0) + 2.55, "win"]); for (let i = first; i < 11; i += 2) r.push([y(i) + 0.5, y(i + 1) + 2.55 + (i === 10 ? extra : 0), "tall"]); if (first) r.push([y(11) + 0.5, y(11) + 2.55 + extra, "win"]); return r; };
  const UP = 0.75;                                                    // the top floor's taller windows on the street sides
  const street = (at, dir = 1) => {                                   // the street sides' rhythm: narrow trio, linked stacks and wide bays
    const c = (a, b, wins, o = {}) => ({ a: dir > 0 ? at + a : at - b, b: dir > 0 ? at + b : at - a, wins, ...o });
    const list = [c(1.0, 2.2, rows("win", 0, 11, UP)), c(3.0, 4.2, rows("win", 0, 11, UP)), c(5.0, 6.2, rows("win", 0, 11, UP)),
      c(9.0, 10.8, linked(0, UP)), c(12.6, 15.8, rows("wide", 0, 11, 0.4), { out: 0.45, span: ORANGE }), c(16.4, 18.0, linked(1, UP)),
      c(19.9, 23.1, rows("wide", 0, 11, 0.4), { out: 0.45, span: ORANGE }), c(23.7, 25.3, linked(0, UP)), c(27.2, 30.4, rows("wide", 0, 11, 0.4), { span: ORANGE })];
    return dir > 0 ? list : list.reverse();
  };
  // north wall; its bottom is hidden by the base
  const NL = N1[0] - NW[0];
  wall(NW, N1, DECK, PARAPET, TAN, street(0));
  // Kingsbury St: the same rhythm from the other end, assumed, with red brick below it down to the sidewalk
  const EL = Math.hypot(SE[0] - E1[0], SE[1] - E1[1]);
  const eastCols = [{ a: 1.6, b: 3.4, wins: linked(1, UP) }, ...street(EL, -1).map((c) => c)].filter((c, i, l) => i === 0 || c.a > l[0].b + 0.5);
  wall(E1, SE, BASE_TOP, PARAPET, TAN, eastCols.map((c) => ({ ...c, wins: c.wins.map((w) => [...w]) })));
  // the curve: glass in two-floor bands between brick bands
  for (let i = 0; i < 10; i++) {
    const W = frame(CURVE[i], CURVE[i + 1]), end = i === 0 || i === 9;
    let t = 0;
    const band = (b0, b1) => { W.r("brick", 0, W.L, t, b0, 0, t === 0 ? RED : TAN); opening(W, 0.04, W.L - 0.04, b0, b1, "tall", 0, WHITE, TAN, "brick"); W.r("plain", 0, 0.04, b0, b1, 0, WHITE); W.r("plain", W.L - 0.04, W.L, b0, b1, 0, WHITE); W.box("plain", 0, W.L, b1, b1 + 0.18, 0, 0.1, STONE); t = b1; };
    if (!end) { for (const f of [0, 2, 4]) band(3.9 + f * 3, 3.9 + f * 3 + 5.2); }
    W.r("brick", 0, W.L, t, BASE_TOP, 0, RED); t = BASE_TOP; const keep = t;
    if (!end) { let u = keep; for (let f = 0; f < 12; f += 2) { const b0 = Math.max(y(f) + 0.45, BASE_TOP + 0.02), b1 = y(f + 1) + 2.6 + (f === 10 ? UP : 0); W.r("brick", 0, W.L, u, b0, 0, TAN); opening(W, 0.04, W.L - 0.04, b0, b1, "tall", 0, WHITE, TAN, "brick"); W.r("plain", 0, 0.04, b0, b1, 0, WHITE); W.r("plain", W.L - 0.04, W.L, b0, b1, 0, WHITE); u = b1; } W.r("brick", 0, W.L, u, PARAPET, 0, TAN); }
    else W.r("brick", 0, W.L, keep, PARAPET, 0, TAN);
    W.box("plain", 0, W.L, 58.35, 58.7, 0, 0.55, STONE);               // the curved stone cornice over the last band
    W.box("plain", 0, W.L, BASE_TOP - 0.15, BASE_TOP + 0.1, 0, 0.12, STONE);
  }
  // Kingsbury St's base, assumed from the north side's: red brick piers, windows and loggias, an entrance under a dark canopy
  const baseRows = (kind, from = 1, to = 6) => { const r = []; for (let i = from; i <= to; i++) r.push([i * 3 + 0.65, i * 3 + (kind === "loggia" ? 3.0 : 2.75), kind]); return r; };
  const bay = (a, b, kind, from, to) => ({ a, b, wins: baseRows(kind, from, to), frame: STEEL, span: kind === "loggia" ? undefined : 0x596164 });
  {
    const cs = []; for (let i = 0; i < 10; i++) cs.push(bay(1.2 + i * 3.8, 3.8 + i * 3.8, i % 3 === 1 ? "loggia" : "glaze"));
    cs.forEach((c, i) => { if (i > 0 && i < 3) c.wins.unshift([0.15, 3.1, "glaze"]); });
    const W = wall(E1, SE, 0, BASE_TOP, RED, cs);
    W.box("plain", 0, W.L, BASE_TOP - 0.15, BASE_TOP + 0.1, 0, 0.12, STONE);
    W.box("plain", 4.4, 12.4, 3.35, 3.65, 0, 2.4, DARK); for (const s of [4.9, 11.7]) W.box("plain", s, s + 0.2, 0, 3.35, 2.0, 2.2, DARK);
    for (let i = 0; i < 9; i++) if (i !== 1 && i !== 2) W.box("green", 1.4 + i * 3.8, 3.6 + i * 3.8 + 1, 0, 0.8 + rnd() * 0.3, 0.2, 1.2, shade(GREEN, 0.85 + rnd() * 0.3));
  }
  // the raised end blocks: west (four window bays between piers), and its likeness at the south-east corner (assumed)
  const endWall = (p, q, y0, bottom) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), m = L / 4;
    const W = wall(p, q, y0, END_TOP, TAN, [0, 1, 2, 3].map((i) => ({ a: i * m + 0.36, b: (i + 1) * m - 0.36, wins: rows("win", bottom, 11, 0.9).map(([lo, hi, t]) => [lo - 0.12, hi + 0.08, t]), heads: true })));
    for (let i = 0; i <= 4; i++) W.box("brick", Math.max(0, i * m - 0.25), Math.min(L, i * m + 0.25), y0, END_TOP - 0.02, 0, 0.28, TAN);
    return W;
  };
  endWall(WS, NW, DECK, 0);
  endWall(SE, SX, BASE_TOP, 0);
  { const W = wall(SE, SX, 0, BASE_TOP, RED, [bay(1, 3.9, "glaze"), bay(5.6, 8.6, "glaze")]); W.box("plain", 0, W.L, BASE_TOP - 0.15, BASE_TOP + 0.1, 0, 0.12, STONE); }
  // the blocks' raised walls over the main roof, their copings and roofs
  const WB = [NW, [-17.4, -20.6], [-17.4, -10.6], WS], EB = [[33.55, 7.25], SE, SX, [26.0, 13.1]];
  for (const R of [WB, EB]) {
    R.forEach((p, i) => { const q = R[(i + 1) % 4], out = R === WB ? i === 0 : i === 0; frame(p, q).r("brick", 0, Math.hypot(q[0] - p[0], q[1] - p[1]), out ? PARAPET : 57.4, END_TOP, out ? 0 : -0.06, TAN); });
    parapet([...R, R[0]], ROOF + 0.4, END_TOP, STUCCO); flat(R, ROOF + 0.4, TAR);
  }
  // the west block's plain return beside the chamfer
  frame(CN, WS).r("brick", 0, 1.7, DECK, 57.4, 0, TAN);
  // the courtyard sides: stone heads and sills, balcony stacks
  const plainCols = (list, w = 1.35) => list.map((m) => ({ a: m - w / 2, b: m + w / 2, wins: rows(), heads: true }));
  const balcony = (W, a, b, from = 1) => { for (let i = from; i < 12; i++) { W.box("plain", a, b, y(i) - 0.12, y(i) + 0.08, 0, 1.45, STONE); rail(W, a + 0.05, b - 0.05, y(i) + 0.05, 1.38, 1); } };
  wall(CH, CN, DECK, LOW_TOP, TAN, plainCols([1.9, 4.7, 7.5, 10.3], 1.3));
  {
    const n = 11, m = (IN[0] - CH[0]) / n, cs = plainCols(Array.from({ length: n }, (_, i) => (i + 0.5) * m), 1.35);
    // counted from the west: two windows, a balcony pair, two windows, a balcony pair, three windows
    const W0 = n - 1; for (const i of [3, 7]) cs[W0 - i].wins = rows("door");
    const W = wall(IN, CH, DECK, LOW_TOP, TAN, cs);
    for (const i of [2, 6]) balcony(W, (W0 - i - 1) * m + 0.15, (W0 - i + 1) * m - 0.15);
  }
  {                                                                   // the wing's courtyard side: narrow windows, two white bay stacks
    const L = Math.hypot(SW[0] - IN[0], SW[1] - IN[1]), cs = plainCols([1.2, 3.1, 5.0, 6.9, 9.0, 11.1, 13.0, 15.1, 17.2, 19.4], 1.15).map((c) => ({ ...c, a: L - c.b, b: L - c.a })).reverse();
    for (const c of cs) { const m = L - (c.a + c.b) / 2; if (Math.abs(m - 9) < 0.1 || Math.abs(m - 15.1) < 0.1) { c.a -= 0.25; c.b += 0.25; c.out = 0.6; c.heads = false; c.span = STUCCO; } }
    const e = cs.find((c) => Math.abs(L - (c.a + c.b) / 2 - 1.2) < 0.1); e.wins = rows("door");
    const W = wall(SW, IN, DECK, LOW_TOP, TAN, cs); balcony(W, L - 2.3, L - 0.1);
  }
  {                                                                   // the wing's south end: a balcony stack beside the end block, then four wide windows
    const L = Math.hypot(SW[0] - SX[0], SW[1] - SX[1]), cs = plainCols([1.6, 4.4, 6.9, 9.4, 11.9], 1.75); cs[0].wins = rows("door");
    const W = wall(SX, SW, GARAGE_ROOF, LOW_TOP, TAN, cs.map((c) => ({ ...c, wins: c.wins }))); balcony(W, 0.4, 3.1);
    W.r("brick", 0, L, GARAGE_ROOF, 21.35, 0.06, RED); W.box("plain", 0, L, 21.35, 21.5, 0, 0.16, STONE);
  }
  // thin stone belts at every other floor
  for (const [p, q] of [[CH, CN], [IN, CH], [SW, IN], [SX, SW]]) { const W = frame(p, q); for (let i = 2; i < 12; i += 2) W.r("plain", 0, W.L, y(i) + 0.2, y(i) + 0.3, 0.05, 0xb9ab92); }
  // the roofs: the main one, and the lower strip on the courtyard side with its overhanging stone cornice
  const INNER = [[25.9, 13.4], [21.2, 13.6], [8.6, -7.2], [-17.0, -7.2], [-18.7, -10.6]];
  flat([NW, ...CURVE, SE, SX, ...INNER, WS], ROOF, TAR);
  flat([CN, ...[...INNER].reverse(), SX, SW, IN, CH], LOW_ROOF, 0xaeaca2);
  INNER.forEach((p, i) => { if (i < 4) frame(p, INNER[i + 1]).r("plain", 0, Math.hypot(p[0] - INNER[i + 1][0], p[1] - INNER[i + 1][1]), LOW_ROOF, PARAPET, 0, STUCCO); });
  parapet(INNER, ROOF, PARAPET, STUCCO, 0.1, 0.12, 0.5);
  parapet([[-17.4, -20.6], ...CURVE, [33.55, 7.25]], ROOF, PARAPET, TAN);
  parapet([[29.4, 19.29], SW, IN, CH, CN], LOW_ROOF, LOW_TOP, TAN, 0.6, 0.38, 1.05);
  { const P = [[8.6, -7.3], [13.9, -10.4], [18.0, -4.9], [12.6, -1.7]]; block(P, LOW_ROOF, 64, TAN, "brick", TAR, "roof"); parapet([...P, P[0]], 64, 64.02, TAN, 0.15, 0.14, 0.4, STUCCO); }
  // rooftop units, curbs and vents, placed from the aerial
  const boxAt = (x, z, w, d, y0, h, c, k = "plain", turn = 0) => { const a = turn * Math.PI / 180, r = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]].map(([i, j]) => [x + i * Math.cos(a) - j * Math.sin(a), z + i * Math.sin(a) + j * Math.cos(a)]); block(r, y0, y0 + h, c, k); };
  const vent = (x, z, y0, h = 0.9, r = 0.3) => { const o = arc(x, z, r, 0, 315, 7), t = arc(x, z, r * 1.7, 0, 315, 7); block(o, y0, y0 + h, 0x9aa0a0); block(t, y0 + h, y0 + h + 0.2, 0xb6bab8); flat(t, y0 + h - 0.001, 0x7a7f80, "rail"); };
  boxAt(-4.7, -10.1, 3.1, 2.4, ROOF, 1.1, 0xe2e2dc); boxAt(1.2, -18.9, 2.2, 1.3, ROOF, 0.9, 0xd8d8d2); boxAt(-9.6, -5.2, 1.7, 1.6, LOW_ROOF, 1.2, 0xb9bcb8); boxAt(1.7, -5.2, 2.2, 1.8, LOW_ROOF, 1.2, 0xb9bcb8);
  boxAt(14.9, 8.3, 1.5, 1.5, LOW_ROOF, 1.2, 0xb9bcb8, "plain", 58); boxAt(17.4, 1.6, 1.4, 1.2, ROOF, 0.8, 0xdadad4, "plain", 58);
  for (const [x, z] of [[-13.5, -16.2], [-3.8, -17.6], [0, -17.4], [2.4, -16.6], [3.3, -14], [4, -11.5], [-7.5, -11], [-11.5, -11.4], [16.7, -9.4], [20.8, -8], [22.9, 0], [16.1, -0.5], [22, 3.2], [27, 6.4], [-20, -17.9]]) vent(x, z, x < -17.4 ? ROOF + 0.4 : ROOF);
  for (const [x, z] of [[-7.2, -5.2], [-4.6, -4.6], [22.5, 15.8], [16.8, 10.8]]) vent(x, z, LOW_ROOF, 1.3, 0.25);

  // ======== the base ========
  const DR = arc(-33.1, -16.6, 5.85, 125, 321, 18), D0 = DR[0], D1 = DR[18], NB = [-28.5, -23.4], NE = [6.8, -23.4];
  const RIVER = [[-19.8, 19.2], [-19.8, 15.3], [-22.7, 10.7], [-24.6, 10.7], [-24.6, 7.6], [-25.7, 5.9], [-27.6, 5.9], [-27.6, 2.6], [-30.6, -2.2], [-32.4, -2.2], [-32.4, -5.2], [-33.4, -6.8], [-35.3, -6.8], [-35.2, -9.6], D0];
  flat([...RIVER.slice(0, 14), ...DR, NB, NE, [7.7, -20.6], [16, -10], [30, 18.3], [0.3, 18.3], [0.3, 19.2]], DECK, PAVE);
  // north side: loggias and paired windows between brick piers, two dark stone belts, a stone coping
  const belts = (W) => { for (const t of [9.3, 15.3]) W.r("plain", 0, W.L, t, t + 0.22, 0.05, 0x5d5a57); };
  {
    const kinds = ["loggia", "loggia", "glaze", "glaze", "loggia", "glaze", "loggia", "glaze", "glaze"], m = (NE[0] - NB[0] - 0.6) / 9;
    const cs = kinds.map((k, i) => bay(0.95 + i * m, 0.95 + i * m + m - 0.75, k, 0, 6)); belts(wall(NB, NE, 0, BASE_TOP, RED, cs));
    wall(NE, [6.8, -20.0], 0, BASE_TOP, RED); wall(D1, NB, 0, BASE_TOP, RED, [bay(0.75, 2.35, "loggia", 0, 6)]);
    for (let i = 0; i < 3; i++) { const x = -20.5 + i * 9; block(strip([x, -23.1], [x, -20.7], 0.3), DECK, DECK + 1.9, RED, "brick", STONE); }   // walls between the terraces
  }
  // the drum: glass between dark bands, a brick crown, a set-back glass top floor and steel posts up to a disc roof
  for (let i = 0; i < 18; i++) {
    const W = frame(DR[i], DR[i + 1]);
    for (let f = 0; f < 6; f++) { const b = 0.5 + f * 3.1; opening(W, 0.03, W.L - 0.03, b + 0.55, b + 2.95, i % 2 ? "door" : "win", 0, STEEL, STEEL, "plain"); W.r("plain", 0, W.L, b - 0.15, b + 0.55, 0, STEEL); W.r("plain", 0, 0.03, b + 0.55, b + 2.95, 0, STEEL); W.r("plain", W.L - 0.03, W.L, b + 0.55, b + 2.95, 0, STEEL); }
    W.r("plain", 0, W.L, 0, 0.35, 0, STONE); W.r("brick", 0, W.L, 18.95, 21.2, 0, RED); W.box("plain", 0, W.L, 21.24, 21.46, -0.3, 0.12, STONE);
    if (i % 3 === 1) W.box("plain", 0.1, 0.28, 0, 23.6, 0.22, 0.4, 0x8b9294);
  }
  {
    const T = arc(-33.1, -16.6, 4.4, 118, 291, 12);
    for (let i = 0; i < 12; i++) { const W = frame(T[i], T[i + 1]); opening(W, 0.03, W.L - 0.03, DECK + 0.07, 23.5, "door", 0, DARK, DARK, "plain"); W.r("plain", 0, W.L, DECK, DECK + 0.07, 0, DARK); }
    const X = [-25.05, -20.3], Y = [-25.05, -10.9]; wall(T[12], X, DECK, 23.6, RED, [{ a: 1.5, b: 5, wins: [[DECK + 0.3, 23.2, "ribbon"]], frame: DARK }]); wall(Y, T[0], DECK, 23.6, RED, [{ a: 1.2, b: 6.4, wins: [[DECK + 0.1, 23.2, "ribbon"]], frame: DARK }]);
    const D = arc(-33.1, -16.6, 6.3, 110, 300, 26); const R = [...D, X, Y];
    block(R, 23.62, 23.95, 0xa3aaab); flat([...arc(-33.1, -16.6, 4.6, 112, 296, 16), [-25.1, -20.0], [-25.1, -11.2]], 24.02, TAR);
    for (let i = 0; i < 26; i++) { const p = D[i], q = D[i + 1], t = T[Math.floor(i * 12 / 26)], u = T[Math.min(12, Math.floor((i + 1) * 12 / 26))]; quad("plain", [t[0], 23.6, t[1]], [p[0], 23.6, p[1]], [q[0], 23.6, q[1]], [u[0], 23.6, u[1]], 0x7f8687); }
    for (let i = 3; i < 26; i += 2) block(strip([-33.1 + (D[i][0] + 33.1) * 0.77, -16.6 + (D[i][1] + 16.6) * 0.77], D[i], 0.1), 23.97, 24.06, 0xc5cac9);
    for (const [x, z] of [[-29.6, -16], [-29.6, -17.2]]) vent(x, z, 24.0, 0.6, 0.25);
  }
  // toward the river: brick walls stepping back between glass corners
  for (let i = 0; i < RIVER.length - 1; i++) {
    const p = RIVER[i], q = RIVER[i + 1], L = Math.hypot(p[0] - q[0], p[1] - q[1]), diag = Math.abs(p[0] - q[0]) > 0.4 && Math.abs(p[1] - q[1]) > 0.4;
    if (diag && L > 3) belts(wall(p, q, 0, BASE_TOP, RED, [bay(L / 2 - 1.2, L / 2 + 1.2, "glaze", 0, 6)]));
    else if (diag || i === 0) wall(p, q, 0, BASE_TOP, RED);
    else wall(p, q, 0, BASE_TOP, RED, [bay(0.12, L - 0.12, "glaze", 0, 6)]);
  }
  parapet([...RIVER.slice(0, 14), D0], DECK, BASE_TOP, RED, 0.1, 0.16, 0.5); parapet([D1, NB, NE, [6.8, -20.7]], DECK, BASE_TOP, RED, 0.1, 0.16, 0.5);
  // south side: a high brick wall, a taller length with a small housing, and the lower garage roof with its own parapet
  {
    const W = wall([0.3, 19.0], RIVER[0], 0, BASE_TOP, RED, [bay(2.2, 5.0, "glaze", 5, 6), bay(14.8, 17.2, "glaze", 5, 6)]); belts(W);
    block([[-11.9, 17.6], [-8.3, 16.0], [-7.2, 17.2], [0.25, 17.2], [0.25, 18.98], [-11.9, 19.05]], DECK, 23.8, RED, "brick", TAR, "roof");
    parapet([[0.25, 18.98], [-11.9, 19.05], [-11.9, 17.6], [-8.3, 16.0], [-7.2, 17.2], [0.25, 17.2], [0.25, 18.98]], 23.8, 23.82, RED, 0.12, 0.16, 0.4);
    const G = [[29.4, 18.9], [29.4, 22.5], [0.3, 22.7], [0.3, 19.0]];
    flat([[29.4, 18.3], G[1], G[2], [0.3, 18.3]], GARAGE_ROOF, 0xb8b4a8);
    wall(G[0], G[1], 0, 17.3, RED, [{ a: 0.5, b: 3.1, wins: [[0.1, 3.4, "dark"]], frame: DARK }]);
    belts(wall(G[1], G[2], 0, 17.3, RED, Array.from({ length: 7 }, (_, i) => ({ a: 1.2 + i * 4, b: 4.2 + i * 4, wins: [1, 2, 3, 4].map((f) => [f * 3 + 1.3, f * 3 + 2.3, "dark"]), frame: DARK }))));
    wall(G[2], G[3], 0, 17.3, RED); parapet([G[0], G[1], G[2], G[3]], GARAGE_ROOF, 17.3, RED, 0.1, 0.16, 0.45);
    // the wall between the garage roof and the terrace, with its dark strip windows
    wall([29.0, 18.3], [0.3, 18.3], GARAGE_ROOF, BASE_TOP + 0.4, RED, [13.6, 18.6, 23.6].map((a) => ({ a: a, b: a + 4.2, wins: [[19.2, 20.4, "ribbon"]], frame: DARK })));
    parapet([[16.0, 18.3], [0.3, 18.3]], DECK, BASE_TOP + 0.4, RED, 0.1, 0.16, 0.45);
  }

  // ======== the terrace ========
  const Y = DECK + 0.03;
  block(strip([-15.8, 4.2], [-9.2, 15.4], 1.0), Y, DECK + 0.9, GREEN, "green"); block(strip([-25.5, -9.4], [-21.1, 1.9], 0.8), Y, DECK + 0.9, 0x6b8348, "green"); block(strip([-21.6, -5.4], [-18.7, 0], 0.9), Y, DECK + 0.9, GREEN, "green");
  block(strip([-22.8, 1.5], [-13.2, 15.6], 0.35), Y, DECK + 0.95, STONE); block(strip([-20.4, 2.2], [-12.0, 14.8], 0.35), Y, DECK + 0.95, STONE); block(strip([-20.6, 1.9], [5.2, 1.9], 0.3), Y, DECK + 0.5, STONE);
  block(strip([7.0, 4.0], [14.9, 17.3], 0.35), Y, DECK + 0.8, STONE); block(strip([5.6, 3.4], [12.7, 15.6], 0.7), Y, DECK + 0.7, 0x67804a, "green");
  block(strip([-17.2, 17.8], [-12.6, 17.8], 1.5), Y, DECK + 0.8, GREEN, "green"); block(strip([1.0, 17.2], [13.6, 17.2], 1.1), Y, DECK + 0.7, 0x61793f, "green");
  boxAt(-0.2, 11, 10.6, 3.4, Y, 0.25, 0xe4e3dc, "plain", -27); boxAt(-0.2, 11, 5.2, 0.7, DECK + 0.3, 0.25, 0xc9cac5, "plain", -27);
  block(arc(-9.3, 8.2, 1.35, 0, 345, 23), Y, DECK + 0.5, 0x8a979c);
  // trees on the terrace: a trunk and two blobs of leaves each
  const blob = (x, z, y0, r, c) => { const s = new THREE.IcosahedronGeometry(r, 1), P = s.attributes.position; for (let i = 0; i < P.count; i += 3) { const m = [0, 1, 2].map((j) => { const a = [P.getX(i + j), P.getY(i + j), P.getZ(i + j)], w = 1 + 0.16 * Math.sin(a[0] * 7 + a[2] * 5 + a[1] * 9 + x); return [x + a[0] * w, y0 + a[1] * w * 0.85, z + a[2] * w]; }); quadTri(m, shade(c, 0.85 + rnd() * 0.3)); } s.dispose(); };
  const quadTri = (m, c) => { const u = m[1].map((v, i) => v - m[0][i]), v = m[2].map((w, i) => w - m[0][i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; tri(B.green, m, n.map((w) => w / l), c, [[0, 0], [1, 0], [1, 1]]); };
  for (const [x, z, r] of [[-25.6, 3.6, 1.7], [-22.9, 8.2, 1.5], [-1, 16.9, 1.7], [11.6, 16.2, 1.5], [-31, -5.8, 1.0], [-17.6, 16.6, 1.1]]) { block(arc(x, z, 0.12, 0, 288, 4), Y, DECK + 1.9, 0x6a5644); blob(x, z, DECK + 1.6 + r, r, 0x5a7d3a); blob(x + r * 0.5, z - r * 0.4, DECK + 2.1 + r, r * 0.7, 0x67893f); }
  // the raised planter at the building's south-east tip
  block([[34.2, 17.6], [38.8, 15.4], [40.6, 18.9], [37.2, 21.2], [34.6, 20.2]], 0, 0.7, STONE); block([[35.0, 18.1], [38.4, 16.3], [39.7, 18.7], [37.1, 20.4], [35.2, 19.7]], 0.75, 1.3, GREEN, "green");

  // ======== put the buckets into meshes ========
  for (const k in B) {
    const b = B[k]; if (!b.p.length) continue;
    const G = new THREE.BufferGeometry();
    G.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); G.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    G.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); G.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
    const m = new THREE.Mesh(G, mats[k]); m.name = "park-place-" + k; m.castShadow = k !== "rail"; m.receiveShadow = true; g.add(m);
  }
  return g;
}
