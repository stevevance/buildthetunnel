/*
 * Wicker Park Connection, 1640 W Division St, Wicker Park, Chicago: a 15-story, 146-home apartment building over two floors of
 * shops, finished in April 2018. Designed by Hirsch Associates (now Hirsch MPG) for Centrum Partners. It is phase 2 of a four-part
 * development; the other parts are separate buildings and are not drawn. Made for Chicago Cityscape's Development Map.
 *
 * What it draws: a two-story brick podium with roof patios, an 11-story brick-red part toward Division St with a pool on top, and a
 * charcoal 15-story part behind it with a green roof, a roof house and a screened equipment yard.
 *
 * Measured (2022 LiDAR, ground 180.98 m NAVD88): podium roof 10.4 m, pool terrace 39.25 m, tower roof 52.4 m, canopy 5.1 m; the walls'
 *   lines to about 0.3 m, turned 1.5 degrees from north. North end and slanted wall: also the designer's ground-floor plan.
 * Scaled: the west front's windows from a 2020 photo listed in the notes (about 0.3 m); the south and east fronts' windows from a camera
 *   fitted to the designer's renderings (about 0.5 m); the pool and roof layout from the 2025 county aerial.
 * Assumed: the roof house and screen are 4.9 m high (LiDAR misses them); the north walls' windows; the podium's bay widths; the
 *   podium's east and slanted walls, which no source shows and are plain; the garage door; colors away from the west front.
 * Left out: signs, trees, the plaza.
 * Replaces OpenStreetMap way 724361417. 36,072 triangles, 5 materials. Sources and licenses: wicker-park-connection.md.
 *
 * Coordinates: local metres round the origin, x east, y up, z south; y = 0 is street level. Inside, the building is laid out square as
 * (u east, v south) and then turned.
 */
export const WICKER_PARK_CONNECTION_CENTRE = [-87.669259, 41.903671];
export const WICKER_PARK_CONNECTION_BBOX = [-87.669437, 41.903431, -87.669067, 41.903931];   // west, south, east, north

const KZ = 111070, TURN = 1.5 * Math.PI / 180;
// OpenStreetMap's outline, metres round the centre: what the map should hide
const OSM_RING = [[-13.03, 24.05], [14.2, 23.77], [13.78, -17.03], [11.49, -17.0], [-1.73, -28.89], [-10.25, -28.8], [-10.05, -9.83], [-13.38, -9.8]];

// Metres from a map origin to this building's centre
function shift(origin) {
  const c = WICKER_PARK_CONNECTION_CENTRE;
  return [(c[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - c[1]) * KZ];
}
// The outline as one closed flat ring [x, z, x, z, ...] round origin
export function wickerParkConnectionBuildingFootprints(origin = WICKER_PARK_CONNECTION_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...OSM_RING, OSM_RING[0]].flatMap(([x, z]) => [x + ox, z + oz])];
}
export const wickerParkConnectionSite = wickerParkConnectionBuildingFootprints;

/* Plan lines (u, v) and heights. Every outline runs south down the west side, east along the south, north up the east side. */
const W = -8.45, E = 11.3, S = 24.1, SU = 13.0, N = -26.4, NE = -17.5;   // tower; SU is the upper floors' south wall
const PW = -13.1, PE = 14.6, PS = 24.4, PN = -9.9;                        // podium
const POD = 10.4, DECK = 39.25, ROOF = 52.4, PENT = 57.3;
const RED_E = -4.3;                                                       // where the red panels end on the east front
const LOW = [[W, N], [W, S], [E, S], [E, NE], [5, NE], [5, -20.6], [-0.4, N]];
const HIGH = [[W, N], [W, SU], [E, SU], [E, NE], [5, NE], [5, -20.6], [-0.4, N]];
const PODIUM = [[W, -27.4], [W, PN], [PW, PN], [PW, PS], [PE, PS], [PE, -13.0], [0.2, -27.4]];
const FLOOR = i => i <= 12 ? POD + (i - 3) * (DECK - POD) / 9 : DECK + (i - 12) * (ROOF - DECK) / 4;   // floor i's level, 3 to 16

const C = { red: 0xa1675d, dark: 0x565153, band: 0x37353a, seam: 0x5c575a, frame: 0x2b2d30, brick: 0x8f6a5c, trim: 0x34343a, soffit: 0xd9cfb8, white: 0xe4e2dc,
  path: 0xd8d5cc, green: 0x5d6b3c, green2: 0x6d7a45, deck: 0xb39c80, pool: 0x3f7f94, coping: 0x55545a, steel: 0xa7abad, fan: 0x4c5052, paver: 0xc9c4b8, lounge: 0xeeece6, cabana: 0x4a4d50, plain: 0x7a6a62, rail: 0x93a3a9, door: 0x8d8f90 };
const GLASS = [0x8fa3ad, 0xa9b8bd, 0xc5cdcc, 0x7b919d, 0xb6c2c4];

export function buildWickerParkConnection({ THREE, origin = WICKER_PARK_CONNECTION_CENTRE }) {
  /* ---- textures: gray lines that multiply the vertex colors ---- */
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); draw(g, w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;   // a fixed sequence, the same every time
  const lap = paint(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = `rgba(0,0,0,${0.02 + rnd() * 0.05})`; g.fillRect(0, i * 32, w, 32); g.fillStyle = "rgba(0,0,0,.28)"; g.fillRect(0, i * 32, w, 3); } });
  const brick = paint(256, 256, (g, w) => { for (let r = 0; r < 16; r++) for (let i = -1; i < 8; i++) { const q = 0.02 + rnd() * 0.16; g.fillStyle = `rgba(20,0,0,${q})`; g.fillRect(i * 32 + (r % 2) * 16, r * 16, 30, 14); } g.fillStyle = "rgba(0,0,0,.12)"; for (let r = 0; r < 16; r++) g.fillRect(0, r * 16 + 14, w, 2); });
  const sedum = paint(256, 256, (g, w, h) => { for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? "20,30,0" : "110,70,10"},${0.08 + rnd() * 0.22})`; g.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 6, 3 + rnd() * 6); } });
  const mat = (name, o) => Object.assign(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, ...o }), { name });
  const MAT = { plain: mat("plain", {}), lap: mat("panels", { map: lap }), brick: mat("brick", { map: brick }), sedum: mat("sedum", { map: sedum, roughness: 1 }), glass: mat("glass", { roughness: 0.5, metalness: 0.1 }) };
  const SCALE = { lap: 2.4, brick: 1.2, sedum: 5 };
  const BUF = Object.fromEntries(Object.keys(MAT).map(k => [k, { p: [], n: [], c: [], t: [], i: [] }]));
  const tone = new THREE.Color();

  /* ---- drawing: points are [u, y, v] ---- */
  // One flat face; its winding follows the normal given
  function face(k, pts, n, color, tris = pts.length === 4 ? [[0, 1, 2], [0, 2, 3]] : [[0, 1, 2]]) {
    const b = BUF[k], at = b.p.length / 3, s = SCALE[k] || 1; tone.set(color);
    for (const p of pts) { b.p.push(...p); b.n.push(...n); b.c.push(tone.r, tone.g, tone.b); b.t.push(...(Math.abs(n[1]) > 0.5 ? [p[0] / s, p[2] / s] : [(p[0] * -n[2] + p[2] * n[0]) / s, p[1] / s])); }
    for (const [q, r, w] of tris) {
      const a = pts[q], d = pts[r], e = pts[w], x = d.map((m, j) => m - a[j]), y = e.map((m, j) => m - a[j]);
      const dot = (x[1] * y[2] - x[2] * y[1]) * n[0] + (x[2] * y[0] - x[0] * y[2]) * n[1] + (x[0] * y[1] - x[1] * y[0]) * n[2];
      b.i.push(at + q, ...(dot > 0 ? [at + r, at + w] : [at + w, at + r]));
    }
  }
  const flat = (k, poly, y, color, up = 1) => face(k, poly.map(([u, v]) => [u, y, v]), [0, up, 0], color, THREE.ShapeUtils.triangulateShape(poly.map(([u, v]) => new THREE.Vector2(u, v)), []));
  const normal = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
  // A line moved outward by d with mitred corners
  function offset(path, d, closed) {
    const n = path.length;
    return path.map((p, i) => {
      const a = closed || i > 0 ? normal(path[(i + n - 1) % n], p) : null, b = closed || i < n - 1 ? normal(p, path[(i + 1) % n]) : null;
      if (!a || !b) { const m = a || b; return [p[0] + m[0] * d, p[1] + m[1] * d]; }
      const k = d / (1 + a[0] * b[0] + a[1] * b[1]); return [p[0] + (a[0] + b[0]) * k, p[1] + (a[1] + b[1]) * k];
    });
  }
  // A strip standing along a line, from d0 to d1 outside it; its sides show unless told otherwise
  function ribbon(k, path, d0, d1, y0, y1, color, { closed = false, inner = false, under = true, top = color } = {}) {
    const a = offset(path, d0, closed), b = offset(path, d1, closed), n = path.length;
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n, m = normal(path[i], path[j]);
      face(k, [[b[i][0], y0, b[i][1]], [b[j][0], y0, b[j][1]], [b[j][0], y1, b[j][1]], [b[i][0], y1, b[i][1]]], [m[0], 0, m[1]], color);
      if (inner) face(k, [[a[i][0], y0, a[i][1]], [a[j][0], y0, a[j][1]], [a[j][0], y1, a[j][1]], [a[i][0], y1, a[i][1]]], [-m[0], 0, -m[1]], color);
      face(k === "glass" ? k : "plain", [[a[i][0], y1, a[i][1]], [a[j][0], y1, a[j][1]], [b[j][0], y1, b[j][1]], [b[i][0], y1, b[i][1]]], [0, 1, 0], top);
      if (under) face("plain", [[a[i][0], y0, a[i][1]], [a[j][0], y0, a[j][1]], [b[j][0], y0, b[j][1]], [b[i][0], y0, b[i][1]]], [0, -1, 0], color);
    }
    if (!closed) for (const [i, j] of [[0, 1], [n - 1, n - 2]]) { const l = Math.hypot(path[i][0] - path[j][0], path[i][1] - path[j][1]); face("plain", [[a[i][0], y0, a[i][1]], [b[i][0], y0, b[i][1]], [b[i][0], y1, b[i][1]], [a[i][0], y1, a[i][1]]], [(path[i][0] - path[j][0]) / l, 0, (path[i][1] - path[j][1]) / l], color); }
  }
  const walls = (k, poly, y0, y1, color) => { for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], m = normal(a, b); face(k, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], [m[0], 0, m[1]], color); } };
  // A box lying square to the plan, without its underside unless it hangs
  function box(k, u0, u1, y0, y1, v0, v1, color, under = false, top = k) { const q = [[u0, v0], [u0, v1], [u1, v1], [u1, v0]]; walls(k, q, y0, y1, color); flat(top, q, y1, color); if (under) flat(k, q, y0, color, -1); }
  /*
   * A wall to put things on: from a point, along a direction, with things placed by distance along it (a), height and distance out.
   * Returns a function that draws a box without its back.
   */
  function wall(from, to) {
    const l = Math.hypot(to[0] - from[0], to[1] - from[1]), d = [(to[0] - from[0]) / l, (to[1] - from[1]) / l], n = normal(from, to);
    const P = (a, y, o) => [from[0] + d[0] * a + n[0] * o, y, from[1] + d[1] * a + n[1] * o];
    const put = (k, a0, a1, y0, y1, o0, o1, color) => {
      face(k, [P(a0, y0, o1), P(a1, y0, o1), P(a1, y1, o1), P(a0, y1, o1)], [n[0], 0, n[1]], color);
      if (o1 - o0 < 0.03) return;
      face("plain", [P(a0, y0, o0), P(a0, y0, o1), P(a0, y1, o1), P(a0, y1, o0)], [-d[0], 0, -d[1]], color);
      face("plain", [P(a1, y0, o0), P(a1, y0, o1), P(a1, y1, o1), P(a1, y1, o0)], [d[0], 0, d[1]], color);
      face("plain", [P(a0, y1, o0), P(a1, y1, o0), P(a1, y1, o1), P(a0, y1, o1)], [0, 1, 0], color);
      face("plain", [P(a0, y0, o0), P(a1, y0, o0), P(a1, y0, o1), P(a0, y0, o1)], [0, -1, 0], color);
    };
    put.length_ = l; return put;
  }
  let count = 0;
  // A window: panes at o + 0.1, a frame and bars in front of them. bars are fractions of the width; rail is the crossbar's share of the height
  function window(put, a0, a1, y0, y1, { o = 0, bars = [0.33], rail = 0.24 } = {}) {
    const f = 0.07, w = a1 - a0, h = y1 - y0, edges = [0, ...bars, 1], g = GLASS[(count * 7 + Math.floor(count / 5) * 3) % GLASS.length]; count++;
    for (let i = 0; i < edges.length - 1; i++) put("glass", a0 + w * edges[i], a0 + w * edges[i + 1], y0, y1, o, o + 0.1, new THREE.Color(g).multiplyScalar(i % 2 ? 1 : 0.93).getHex());
    put("plain", a0, a0 + f, y0, y1, o, o + 0.19, C.frame); put("plain", a1 - f, a1, y0, y1, o, o + 0.19, C.frame);
    put("plain", a0 + f, a1 - f, y0, y0 + f, o, o + 0.18, C.frame); put("plain", a0 + f, a1 - f, y1 - f, y1, o, o + 0.18, C.frame);
    for (const b of bars) put("plain", a0 + w * b - 0.035, a0 + w * b + 0.035, y0 + f, y1 - f, o, o + 0.17, C.frame);
    if (rail) put("plain", a0 + f, a1 - f, y0 + h * rail - 0.035, y0 + h * rail + 0.035, o, o + 0.155, C.frame);
  }

  /* ---- the tower ---- */
  walls("lap", LOW, POD, DECK, C.dark); walls("lap", HIGH, DECK, ROOF, C.dark);
  const RED = [[W, PN + 1.35], [W, S], [E, S], [E, RED_E]], SEAM_W = [[W, N], [W, PN + 1.35]], SEAM_E = [[E, RED_E], [E, NE]];
  ribbon("lap", RED, 0, 0.06, POD, DECK, C.red);
  for (let i = 3; i <= 11; i++) {   // the dark bands between the red floors; thin joints on the charcoal
    ribbon("plain", RED, 0, 0.26, FLOOR(i) + (i === 3 ? 0.02 : -0.02), FLOOR(i) + 0.38, C.band);
    for (const p of [SEAM_W, SEAM_E]) ribbon("plain", p, 0, 0.05, FLOOR(i) + 0.1, FLOOR(i) + 0.15, C.seam);
  }
  for (let i = 12; i <= 15; i++) ribbon("plain", HIGH, 0, 0.05, FLOOR(i) + 0.45, FLOOR(i) + 0.5, C.seam, { closed: true });
  const west = wall([W, N], [W, S]), east = wall([E, S], [E, NE]), south = wall([W, S], [E, S]), upper = wall([W, SU], [E, SU]);
  const V = v => v - N, VE = v => S - v, U = u => u - W;   // plan positions as distances along each wall
  const wide = { bars: [0.33] }, slim = { bars: [0.5] };
  for (let i = 3; i <= 15; i++) {
    const y = FLOOR(i), t = FLOOR(i + 1), red = i <= 11, y0 = red ? y + 0.38 : y + 0.75, y1 = red ? t - 0.03 : t - 0.35, d0 = y + 0.7, d1 = t - 0.3;
    // west front: charcoal columns, the glass strip, then the red bays
    window(west, V(-25.5), V(-23.9), d0, d1, slim); window(west, V(-17.3), V(-15.1), d0, d1, wide); window(west, V(-13.2), V(-11.6), d0, d1, slim);
    west("plain", V(-22.7), V(-19.2), y + 0.02, y + 0.42, 0, 0.62, C.band); window(west, V(-22.6), V(-19.3), y + 0.42, t + 0.02, { o: 0.4, bars: [0.36, 0.68] });
    if (red) window(west, V(PN + 0.02), V(PN + 1.33), y + 0.06, t - 0.02, { bars: [0.5], rail: 0.3 }); else window(west, V(PN), V(PN + 1.4), y0, y1, slim);
    for (const [a, b, o] of [[-6.5, -4.2, wide], [-2.9, -0.6, wide], [1.2, 3.2, wide], [5, 7, wide], [9.5, 11.8, wide], [13.5, 15, slim], [16.8, 18.4, slim], [20.4, 22.9, wide]]) if (red || b < 12) window(west, V(a), V(b), y0, y1, o);
    // east front
    if (red) window(east, 0.05, VE(19.9), y0, y1, { bars: [0.3, 0.76] });
    else { east("plain", VE(12.6), VE(8.05), y + 0.02, y + 0.42, 0, 1.0, C.band); east("glass", VE(12.55), VE(8.1), y + 0.42, t + 0.02, 0, 0.8, GLASS[1]); window(east, VE(12.55), VE(8.1), y + 0.42, t + 0.02, { o: 0.8, bars: [0.25, 0.5, 0.75] }); }
    for (const [a, b, o] of [[18.7, 17, slim], [15.4, 13.6, slim], [11.9, 9.3, wide], [6.4, 4.5, slim], [2.9, 1.1, slim], [-0.7, -3.4, wide]]) if (red || a < 8) window(east, VE(a), VE(b), y0, y1, o);
    if (red) window(east, VE(-4.45), VE(-6.85), y + 0.06, t - 0.02, { bars: [0.33, 0.67], rail: 0.3 }); else window(east, VE(-4.45), VE(-6.85), y0, y1, wide);
    window(east, VE(-8.8), VE(-13.2), d0, d1, { bars: [0.33, 0.67] });
    // south front below the pool; the upper floors behind it, with their balconies
    if (red) for (const [a, b, o] of [[-7.5, -4.8, { bars: [0.5] }], [-2.8, -1, slim], [0.1, 2.8, wide], [4, 5.6, slim], [7.6, 10.2, wide]]) window(south, U(a), U(b), y0, y1, o);
    else {
      window(upper, U(-7.3), U(-5), y0, y1, wide); window(upper, U(-2), U(3.4), i === 12 ? y + 0.3 : y0 - 0.55, y1, { bars: [0.25, 0.5, 0.75], rail: 0 }); window(upper, U(6.6), U(10.2), y0, y1, { bars: [0.33, 0.67] });
      if (i > 12) { upper("plain", U(-1.8), U(3.2), y - 0.1, y + 0.12, 0, 1.7, C.band); const q = [[-1.75, SU + 0.02], [-1.75, SU + 1.62], [3.15, SU + 1.62], [3.15, SU + 0.02]]; ribbon("glass", q, -0.04, 0, y + 0.2, y + 1.15, C.rail, { inner: true }); ribbon("plain", q, -0.07, 0.03, y + 1.15, y + 1.21, C.frame, { inner: true }); }
    }
  }
  east("plain", VE(12.6), VE(8.05), ROOF + 0.02, ROOF + 0.42, 0, 1.0, C.band);   // the corner bay's lid
  west("plain", V(-22.7), V(-19.2), ROOF + 0.02, ROOF + 0.42, 0, 0.62, C.band);
  const north = wall([-0.4, N], [W, N]), slant = wall([5, -20.6], [-0.4, N]);
  for (let i = 3; i <= 15; i++) { const y0 = FLOOR(i) + 0.7, y1 = FLOOR(i + 1) - 0.3; window(north, 1.2, 3.2, y0, y1, wide); window(north, 4.8, 6.8, y0, y1, wide); window(slant, 3, 5, y0, y1, wide); }

  /* ---- the pool terrace on the 11-story part ---- */
  flat("plain", [[W, SU], [W, S], [E, S], [E, SU]], DECK, C.deck);
  const edge = [[W, SU], [W, S], [E, S], [E, SU]];
  ribbon("plain", edge, -0.3, 0.3, DECK - 0.3, DECK + 0.32, C.band, { inner: true });
  ribbon("glass", edge, -0.1, -0.04, DECK + 0.36, DECK + 1.3, C.rail, { inner: true, under: false }); ribbon("plain", edge, -0.13, 0, DECK + 1.3, DECK + 1.36, C.frame, { inner: true });
  box("plain", -4.4, 3.6, DECK, DECK + 0.12, 15.2, 19.9, C.paver); flat("glass", [[-3.8, 15.8], [-3.8, 19.3], [3, 19.3], [3, 15.8]], DECK + 0.18, C.pool);
  for (let i = 0; i < 7; i++) for (const [a, b] of i > 1 && i < 6 ? [[-7.7, -5.8], [4.6, 6.3]] : [[-7.7, -5.8]]) { const v = 13.9 + i * 1.2; box("plain", a, b, DECK, DECK + 0.38, v, v + 0.65, C.lounge); box("plain", a < 0 ? a : b - 0.5, a < 0 ? a + 0.5 : b, DECK + 0.38, DECK + 0.72, v, v + 0.65, C.lounge); }
  for (let i = 0; i < 4; i++) { const u = -3.9 + i * 2.55; for (const [a, b] of [[0, 0], [1.7, 0], [0, 1.5], [1.7, 1.5]]) box("plain", u + a, u + a + 0.1, DECK, DECK + 2.3, 21.7 + b, 21.8 + b, C.frame); box("plain", u - 0.08, u + 1.88, DECK + 2.3, DECK + 2.42, 21.62, 23.38, C.cabana, true); box("plain", u + 0.2, u + 1.6, DECK, DECK + 0.45, 22, 23, C.lounge); }
  box("plain", 6.9, 7.2, DECK, DECK + 2, 14, 20.6, C.trim); box("plain", 7.2, 10.6, DECK, DECK + 2, 20.3, 20.6, C.trim);   // the screened corner by the grills
  for (const [u, v] of [[8.2, 15], [9.5, 17], [8.3, 18.8]]) { box("plain", u, u + 0.9, DECK, DECK + 0.72, v, v + 0.9, C.steel); }
  for (const [a, b] of [[-3.4, 0.4], [1.2, 5.6]]) { box("plain", a, b, DECK, DECK + 0.6, 13.4, 14.2, C.trim); box("sedum", a + 0.1, b - 0.1, DECK + 0.6, DECK + 1.1, 13.5, 14.1, C.green); }

  /* ---- the tower roof: planted beds between white paths, the roof house and the equipment yard ---- */
  flat("plain", HIGH, ROOF, C.white);
  ribbon("plain", HIGH, -0.3, 0.12, ROOF - 0.25, ROOF + 0.5, C.dark, { closed: true, inner: true, top: C.coping });
  const bed = (u0, u1, v0, v1, c = C.green) => box("sedum", u0, u1, ROOF, ROOF + 0.12, v0, v1, c);
  bed(-7.7, -5.4, -25.4, -20.2); bed(-7.5, -5.4, -19.5, -5.6, C.green2); bed(-7.5, -5.4, -4.4, 5.6); bed(-7.5, -0.6, 5.9, 11.7);
  bed(1.8, 10.5, 5.9, 11.7, C.green2); bed(5.6, 10.5, -9.4, 5.6); bed(5.6, 10.5, -16.7, -10.3, C.green2);
  const HOUSE = [[-4.8, -9.4], [-4.8, 5], [4.2, 5], [4.2, -9.4]], YARD = [[-4.8, -9.4], [-4.8, -24.8], [-0.9, -24.8], [4.2, -19.8], [4.2, -9.4]].reverse();
  walls("lap", HOUSE, ROOF, PENT, C.dark); flat("plain", HOUSE, PENT, C.white); ribbon("plain", HOUSE, -0.25, 0.08, PENT - 0.15, PENT + 0.25, C.dark, { closed: true, inner: true, top: C.coping });
  ribbon("lap", YARD, -0.15, 0, ROOF, PENT, C.dark, { inner: true, under: false, top: C.coping });
  box("plain", -3.6, -1.2, ROOF + 0.4, ROOF + 3.3, -21.6, -11.2, C.white); box("plain", -3.3, -1.5, ROOF, ROOF + 0.4, -21.3, -11.5, C.fan);
  for (const v of [-19.6, -17.4, -14.6, -12.4]) { box("plain", 1.3, 3.1, ROOF, ROOF + 2.2, v - 0.9, v + 0.9, C.steel); const disc = Array.from({ length: 14 }, (_, k) => [2.2 + 0.68 * Math.cos(-k * Math.PI / 7), v + 0.68 * Math.sin(-k * Math.PI / 7)]); flat("plain", disc, ROOF + 2.27, C.fan); }
  box("plain", -0.9, 0.7, ROOF, ROOF + 1.6, -16.6, -14.9, C.steel); box("plain", 2.3, 3, PENT, PENT + 0.7, -8.7, -8, C.steel); box("plain", -3.6, -2.4, PENT, PENT + 0.9, -7.4, -6.4, C.steel);
  for (let i = 0; i < 4; i++) box("plain", -1.4 + i * 1.15, -1 + i * 1.15, PENT, PENT + 0.6, 1.3 + (i % 2) * 0.9, 1.7 + (i % 2) * 0.9, C.fan);

  /* ---- the podium ---- */
  walls("brick", PODIUM, 0, POD, C.brick);
  flat("plain", PODIUM, POD, C.paver);
  // the charcoal part comes down to the ground on the west; the sides no source shows are plain
  const lowWest = wall([W, -27.4], [W, PN]); lowWest("lap", 0, 17.5, 0, POD - 0.01, 0, 0.08, C.dark);
  for (const [a, b] of [[1.9, 3.5], [4.8, 8.2], [10.1, 12.5], [14.1, 16]]) {
    window(lowWest, a, b, 0.25, 4, { o: 0.08, bars: b - a > 3 ? [0.33, 0.67] : [0.5], rail: 0.72 });
    for (const [x, z] of [[a - 0.12, a], [b, b + 0.12]]) lowWest("plain", x, z, 5.35, 8.85, 0, 0.7, C.frame);   // the second floor's projecting boxes
    lowWest("plain", a, b, 5.35, 5.5, 0, 0.7, C.frame); lowWest("plain", a, b, 8.7, 8.85, 0, 0.7, C.frame); window(lowWest, a, b, 5.5, 8.7, { o: 0.35, bars: b - a > 3 ? [0.33, 0.67] : [0.5], rail: 0.75 });
  }
  const shops = (put, piers, first) => {   // brick piers with a shop window on each floor between them
    for (let i = 0; i < piers.length - 1; i++) {
      const a = piers[i][1], b = piers[i + 1][0], third = [0.25, 0.5, 0.75];
      put("plain", a, b, 0, 9.05, 0, 0.04, C.trim); window(put, a + 0.1, b - 0.1, 0.35, 4.3, { o: 0.04, bars: third, rail: 0.74 }); window(put, a + 0.1, b - 0.1, 5.75, 8.95, { o: 0.04, bars: third, rail: 0.76 });
      if (i === first) { const m = (a + b) / 2; put("plain", m - 1.05, m + 1.05, 0.05, 2.75, 0.04, 0.3, C.frame); put("glass", m - 0.95, m - 0.05, 0.15, 2.6, 0.3, 0.36, GLASS[3]); put("glass", m + 0.05, m + 0.95, 0.15, 2.6, 0.3, 0.36, GLASS[3]); }
    }
    for (const [a, b] of piers) put("brick", a, b, 0, 9.05, 0, 0.45, C.brick);
  };
  const run = (len, bays, w) => Array.from({ length: bays + 1 }, (_, i) => { const m = w / 2 + (len - w) * i / bays; return [m - w / 2 + (i ? 0 : 0.01), m + w / 2 - (i === bays ? 0.01 : 0)]; });
  const podWest = wall([PW, PN], [PW, PS]), podSouth = wall([PW, PS], [PE, PS]);
  shops(podWest, run(PS - PN, 6, 1.15), 0); shops(podSouth, run(PE - PW, 5, 1.15), 4);  const FRONT = [[PW, PN - 0.04], [PW, PS], [PE + 0.04, PS]], BACK = [[PE, PS - 0.3], [PE, -13.0]], END = [[W, PN], [PW, PN]];
  ribbon("plain", FRONT, 0, 0.62, 9.05, 9.95, C.trim); ribbon("plain", FRONT, -0.25, 0.8, 9.95, POD + 0.3, C.band, { inner: true });
  ribbon("plain", [[PE, PS - 0.3], [PE, -13.0], [0.2, -27.4], [W - 0.1, -27.4]], -0.25, 0.05, POD - 0.2, POD + 0.3, C.coping, { inner: true });
  for (const [path, d] of [[FRONT, 0.4], [BACK, -0.1], [END, -0.1]]) { ribbon("glass", path, d, d + 0.06, POD + 0.34, POD + 1.25, C.rail, { inner: true, under: false }); ribbon("plain", path, d - 0.03, d + 0.1, POD + 1.25, POD + 1.31, C.frame, { inner: true }); }
  // the canopy round the southwest corner, 5.1 m up
  const CAN = [[PW, 9], [PW, PS], [6, PS]];
  ribbon("plain", CAN, 0.46, 1.85, 4.62, 5.1, C.trim, { under: false }); { const a = offset(CAN, 0.46), b = offset(CAN, 1.85); for (let i = 0; i < 2; i++) flat("plain", [a[i], a[i + 1], b[i + 1], b[i]], 4.62, C.soffit, -1); }
  podWest("plain", 1.6, 5.4, 3.1, 3.4, 0.46, 1.5, C.trim);   // a small hood over the homes' entrance (assumed)
  wall([PE, PS], [PE, -13.0])("plain", 32.6, 36.6, 0.02, 3.9, 0, 0.08, C.door);   // the garage and loading door
  // patios and planting on the podium roof: the east side from the aerial, the west side assumed to match
  const patio = (u0, u1, list) => { for (const [v0, v1] of list) box("sedum", u0, u1, POD, POD + 0.2, v0, v1, C.green); };
  patio(E + 0.35, PE - 0.35, [[-5.7, -4.8], [-1.5, 5.5], [10.2, 17.4]]); patio(PW + 0.4, W - 0.4, [[-8.6, -3], [1.4, 7], [12, 17.4]]);
  for (const v of [-4.5, 5.7, 10, 17.6]) box("plain", E + 0.35, PE - 0.35, POD, POD + 1.5, v, v + 0.12, C.trim);
  for (const v of [-2.8, 1.1, 7.2, 11.7, 17.6]) box("plain", PW + 0.4, W - 0.4, POD, POD + 1.5, v, v + 0.12, C.trim);

  /* ---- one mesh to a material, turned and set at the map's origin ---- */
  const inner = new THREE.Group(); inner.rotation.y = TURN; let triangles = 0;
  for (const [k, b] of Object.entries(BUF)) {
    const g = new THREE.BufferGeometry();
    for (const [name, list, size] of [["position", b.p, 3], ["normal", b.n, 3], ["color", b.c, 3], ["uv", b.t, 2]]) if (name !== "uv" || MAT[k].map) g.setAttribute(name, new THREE.Float32BufferAttribute(list, size));
    g.setIndex(b.i); const m = new THREE.Mesh(g, MAT[k]); m.name = "wicker-park-connection-" + k; m.castShadow = m.receiveShadow = true; inner.add(m); triangles += b.i.length / 3;
  }
  const group = new THREE.Group(); group.name = "wicker-park-connection"; const [ox, oz] = shift(origin); group.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials: Object.keys(MAT).length };
  return group;
}
