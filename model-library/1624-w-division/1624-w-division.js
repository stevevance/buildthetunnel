/*
 * 1624 W Division St ("Vision I", sold as Vision Condominiums), Wicker Park, Chicago: a four-story building with 33 homes over shops
 * and an underground garage, just west of the bank at Division St, Ashland Ave and Milwaukee Ave. Wallin-Gomez Architects for RDM;
 * finished about 2010. Made for Chicago Cityscape's Development Map; standalone, not in a film.
 *
 * What it draws: one building in two four-story parts, a square one on Division and one turned 41.6 degrees behind it, joined by a
 * narrow link; glass walls between white floor bands; gray piers with a walkway behind them on the west; the raised white frame, open
 * balconies and red curved screens at the southwest corner; the white gateway beam over the driveway; roof ducts and units.
 *
 * Measured (2022 LiDAR, ground 180.94 m NAVD88): wall lines to about 0.3 m, main roof 15.45 m, low terraces 5.0 m, corner frame 18 m,
 *   the open notch in the corner's roof, the large roof units and ducts.
 * Scaled (a camera fitted to the 2010 photo in the notes, about 0.2 m): on the south front and the southern half of the west front, the
 *   floor bands, window bars, balconies, screens, piers, frame and gateway.
 * Scaled by eye from the architect's drawn view of this building in the renderings of 1628 W Division: the piers, walkway and balconies of
 *   the rest of the west side.
 * Assumed: the north, east and courtyard walls (same glass above, plain block below); the depth of the walkway and balconies; the south
 *   entrance's inside; the small roof units' size.
 * Left out: signs, planters, the driveway and yard.
 * Replaces OpenStreetMap way 210977464. 13,599 triangles, 4 materials. Sources and licenses: 1624-w-division.md.
 *
 * Coordinates: local metres round the origin, x east, y up, z south; y = 0 is street level.
 */
export const W_DIVISION_1624_CENTRE = [-87.668484, 41.903772];
export const W_DIVISION_1624_BBOX = [-87.668858, 41.903456, -87.668168, 41.904142];   // west, south, east, north

const KZ = 111070;
// OpenStreetMap's outline, metres round the centre: what the map should hide. It sits about 1 m northwest of the LiDAR's walls
const OSM_RING = [[-7.34, 32.8], [25.17, 32.7], [24.95, 2.41], [1.3, 2.85], [1.0, -2.27], [12.69, -16.25], [-15.63, -40.77], [-30.9, -23.22], [-8.32, -3.89]];

// Metres from a map origin to this building's centre
function shift(origin) {
  const c = W_DIVISION_1624_CENTRE;
  return [(c[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - c[1]) * KZ];
}
// The outline as one closed flat ring [x, z, x, z, ...] round origin
export function w1624DivisionBuildingFootprints(origin = W_DIVISION_1624_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...OSM_RING, OSM_RING[0]].flatMap(([x, z]) => [x + ox, z + oz])];
}

/*
 * Two plans. F: the front part, u east and v south from its southwest corner, turned 1.6 degrees. R: the rear part, p southeast along the
 * alley and q northeast. Every outline runs south down a west side, east along a south side, then north and back west.
 */
const FT = 1.575 * Math.PI / 180, RT = 41.6 * Math.PI / 180;
const F = (u, v) => [-6.05 + u * Math.cos(FT) + v * Math.sin(FT), 34.05 - u * Math.sin(FT) + v * Math.cos(FT)];
const R = (p, q) => [p * Math.cos(RT) + q * Math.sin(RT), p * Math.sin(RT) - q * Math.cos(RT)];
const LEN = 31.4, DEEP = 30.5, P0 = -35.75, P1 = -32.6, P2 = 1, Q0 = -2.4, Q1 = 19.8;
const SOFFIT = 4.55, L2 = 5.2, L3 = 8.4, L4 = 11.72, HEAD = 14.85, ROOF = 15.45, TOP = 15.75, RAISED = 15.9, BOX = 16.6, FRAME = 17.25, HIGH = 17.95;
const FLOORS = [[L2, L3 - 0.3], [L3, L4 - 0.3], [L4, HEAD]];   // each upper floor's glass, bottom and top

const C = { white: 0xeeede8, pier: 0x98a3b4, base: 0x25262a, bar: 0xa9b3bd, red: 0xb3222d, spandrel: 0x1f2f39, soffit: 0xdcdad4, block: 0xb4b2ab, roof: 0xe9e9e5, terrace: 0xb9bab6,
  deck: 0x9a9c9c, metal: 0xb4b8ba, unit: 0x8d9294, fan: 0x4a4e50, shop: 0x2f4247, dark: 0x1c2225, inner: 0x3a5355 };
const GLASS = [0x5a8c8b, 0x669894, 0x52807f, 0x70a29b, 0x558487, 0x608e92];

export function build1624WDivision({ THREE, origin = W_DIVISION_1624_CENTRE }) {
  /* ---- textures: gray lines that multiply the vertex colors ---- */
  const paint = draw => {
    const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d");
    g.fillStyle = "#fff"; g.fillRect(0, 0, 256, 256); draw(g);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  };
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;   // a fixed sequence, the same every time
  // The white roof's sheet seams with faint stains, and the gray block's joints
  const sheet = paint(g => { for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(90,80,60," + (0.01 + rnd() * 0.03) + ")"; g.fillRect(rnd() * 256, rnd() * 256, 20 + rnd() * 60, 10 + rnd() * 40); } g.fillStyle = "rgba(0,0,0,.13)"; g.fillRect(0, 0, 256, 2); g.fillRect(0, 128, 256, 2); });
  const block = paint(g => { for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) { g.fillStyle = "rgba(0,0,0," + (0.01 + rnd() * 0.06) + ")"; g.fillRect(i * 64 + (r % 2) * 32, r * 32, 62, 30); } g.fillStyle = "rgba(0,0,0,.1)"; for (let r = 0; r < 8; r++) g.fillRect(0, r * 32 + 30, 256, 2); });
  const mat = (name, o) => Object.assign(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0, ...o }), { name });
  const MAT = { plain: mat("plain", {}), roof: mat("roof", { map: sheet, roughness: 0.95 }), block: mat("block", { map: block }), glass: mat("glass", { roughness: 0.5, metalness: 0.1 }) };
  const SCALE = { roof: 6, block: 1.6 };
  const BUF = Object.fromEntries(Object.keys(MAT).map(k => [k, { p: [], n: [], c: [], t: [], i: [] }]));
  const tone = new THREE.Color();

  /* ---- drawing: points are [x, y, z] ---- */
  // One flat face; its winding follows the normal given
  function face(k, pts, n, color, tris = [[0, 1, 2], [0, 2, 3]]) {
    const b = BUF[k], at = b.p.length / 3, s = SCALE[k] || 1; tone.set(color);
    for (const p of pts) { b.p.push(...p); b.n.push(...n); b.c.push(tone.r, tone.g, tone.b); b.t.push(...(Math.abs(n[1]) > 0.5 ? [p[0] / s, p[2] / s] : [(p[0] * -n[2] + p[2] * n[0]) / s, p[1] / s])); }
    for (const [q, r, w] of tris) {
      const a = pts[q], d = pts[r].map((m, j) => m - a[j]), e = pts[w].map((m, j) => m - a[j]);
      const dot = (d[1] * e[2] - d[2] * e[1]) * n[0] + (d[2] * e[0] - d[0] * e[2]) * n[1] + (d[0] * e[1] - d[1] * e[0]) * n[2];
      b.i.push(at + q, ...(dot > 0 ? [at + r, at + w] : [at + w, at + r]));
    }
  }
  const flat = (k, poly, y, color, up = 1) => face(k, poly.map(([x, z]) => [x, y, z]), [0, up, 0], color, THREE.ShapeUtils.triangulateShape(poly.map(([x, z]) => new THREE.Vector2(x, z)), []));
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
  // A strip standing along a line, from d0 to d1 outside it
  function ribbon(path, d0, d1, y0, y1, color, { closed = false, inner = false, under = true } = {}) {
    const a = offset(path, d0, closed), b = offset(path, d1, closed), n = path.length, at = (p, y) => [p[0], y, p[1]];
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const j = (i + 1) % n, m = normal(path[i], path[j]);
      face("plain", [at(b[i], y0), at(b[j], y0), at(b[j], y1), at(b[i], y1)], [m[0], 0, m[1]], color);
      if (inner) face("plain", [at(a[i], y0), at(a[j], y0), at(a[j], y1), at(a[i], y1)], [-m[0], 0, -m[1]], color);
      face("plain", [at(a[i], y1), at(a[j], y1), at(b[j], y1), at(b[i], y1)], [0, 1, 0], color);
      if (under) face("plain", [at(a[i], y0), at(a[j], y0), at(b[j], y0), at(b[i], y0)], [0, -1, 0], color);
    }
    if (!closed) for (const [i, j] of [[0, 1], [n - 1, n - 2]]) { const l = Math.hypot(path[i][0] - path[j][0], path[i][1] - path[j][1]); face("plain", [at(a[i], y0), at(b[i], y0), at(b[i], y1), at(a[i], y1)], [(path[i][0] - path[j][0]) / l, 0, (path[i][1] - path[j][1]) / l], color); }
  }
  /*
   * A wall to put things on, from one plan point to another. put() draws a box by distance along the wall (a), height (y) and distance
   * out (o), without its back; a thin one is a single face.
   */
  function wall(from, to) {
    const l = Math.hypot(to[0] - from[0], to[1] - from[1]), d = [(to[0] - from[0]) / l, (to[1] - from[1]) / l], n = normal(from, to);
    const at = (a, y, o) => [from[0] + d[0] * a + n[0] * o, y, from[1] + d[1] * a + n[1] * o];
    const put = (k, a0, a1, y0, y1, o0, o1, color, back = false) => {
      face(k, [at(a0, y0, o1), at(a1, y0, o1), at(a1, y1, o1), at(a0, y1, o1)], [n[0], 0, n[1]], color);
      if (o1 - o0 < 0.03) return;
      if (back) face(k, [at(a0, y0, o0), at(a1, y0, o0), at(a1, y1, o0), at(a0, y1, o0)], [-n[0], 0, -n[1]], color);
      face("plain", [at(a0, y0, o0), at(a0, y0, o1), at(a0, y1, o1), at(a0, y1, o0)], [-d[0], 0, -d[1]], color);
      face("plain", [at(a1, y0, o0), at(a1, y0, o1), at(a1, y1, o1), at(a1, y1, o0)], [d[0], 0, d[1]], color);
      face("plain", [at(a0, y1, o0), at(a1, y1, o0), at(a1, y1, o1), at(a0, y1, o1)], [0, 1, 0], color);
      face("plain", [at(a0, y0, o0), at(a1, y0, o0), at(a1, y0, o1), at(a0, y0, o1)], [0, -1, 0], color);
    };
    return Object.assign(put, { len: l, at, n, d });
  }
  // A box lying along a line on the plan: ducts, units, piers
  const bar = (a, b, w, y0, y1, color, top = color) => { const s = wall(a, b); s("plain", 0, s.len, y0, y1, -w / 2, w / 2, color, true); if (top !== color) s("plain", 0.12, s.len - 0.12, y1 - 0.02, y1 + 0.06, -w / 2 + 0.12, w / 2 - 0.12, top); };

  let pane = 0;
  // Glass between two points of a wall: panes, bars at the given places and one crossbar
  function glazing(put, a0, a1, y0, y1, bars, { o = 0, cross = [1.05], colors = GLASS } = {}) {
    const e = [a0, ...bars.filter(b => b > a0 + 0.3 && b < a1 - 0.3), a1];
    for (let i = 0; i < e.length - 1; i++) { put("glass", e[i], e[i + 1], y0, y1, o, o, colors[(pane * 5 + Math.floor(pane / 7) * 2) % colors.length]); pane++; }
    e.forEach((b, i) => put("plain", i ? b - (i === e.length - 1 ? 0.09 : 0.045) : b, i ? b + (i === e.length - 1 ? 0 : 0.045) : b + 0.09, y0 - 0.02, y1 + 0.02, o - 0.02, o + 0.1, C.bar));
    for (const c of cross) put("plain", a0 + 0.05, a1 - 0.05, y0 + c, y0 + c + 0.07, o - 0.02, o + 0.07, C.bar);
  }
  // A railing: two top rails, a bottom rail and posts
  function railing(put, a0, a1, y, o = -0.06) {
    for (const [h, t] of [[1.06, 0.06], [0.9, 0.04], [0.1, 0.04]]) put("plain", a0, a1, y + h, y + h + t, o - 0.04, o, C.bar, true);
    const n = Math.max(2, Math.round((a1 - a0) / 0.85));
    for (let i = 0; i <= n; i++) { const a = a0 + 0.03 + (a1 - a0 - 0.06) * i / n; put("plain", a - 0.025, a + 0.025, y + 0.01, y + 1.05, o - 0.055, o + 0.015, C.bar, true); }
  }
  // A balcony cut into a wall, 1.6 m deep, with a straight red screen across its top
  function balcony(put, a0, a1, y0, y1) {
    const D = -1.6, { at, n, d } = put;
    const back = wall([at(a0, 0, D)[0], at(a0, 0, D)[2]], [at(a1, 0, D)[0], at(a1, 0, D)[2]]);
    glazing(back, 0, a1 - a0, y0, y1, [(a1 - a0) * 0.32, (a1 - a0) * 0.66], { cross: [], colors: [C.inner, 0x466264] });
    for (const [a, s] of [[a0, 1], [a1, -1]]) face("plain", [at(a, y0, D), at(a, y0, 0), at(a, y1, 0), at(a, y1, D)], [d[0] * s, 0, d[1] * s], C.pier);
    face("plain", [at(a0, y0, D), at(a1, y0, D), at(a1, y0, 0), at(a0, y0, 0)], [0, 1, 0], C.deck);
    face("plain", [at(a0, y1, D), at(a1, y1, D), at(a1, y1, 0), at(a0, y1, 0)], [0, -1, 0], C.soffit);
    railing(put, a0, a1, y0);
    for (let i = 0; i < 6; i++) put("plain", a0 + 0.04, a1 - 0.04, y1 - 0.14 - i * 0.15, y1 - 0.05 - i * 0.15, -0.12, -0.02, C.red, true);
    for (const a of [a0 + 0.01, a1 - 0.08]) put("plain", a, a + 0.07, y1 - 0.95, y1 - 0.02, -0.14, 0.0, C.red, true);
  }
  const even = (a0, a1, step = 1.65) => { const n = Math.round((a1 - a0) / step); return Array.from({ length: n - 1 }, (_, i) => a0 + (a1 - a0) * (i + 1) / n + ((i * 7) % 3 - 1) * 0.22); };
  // The three upper floors of a wall: glass with balconies cut in; from and to leave out the southwest corner
  function upper(put, bars, balconies = [], from = 0, to = put.len) {
    let a = from;
    for (const [b0, b1] of [...balconies, [to, to]]) {
      for (const [y0, y1] of FLOORS) { if (b0 > a) glazing(put, a, b0, y0, y1, bars); if (b1 > b0) balcony(put, b0, b1, y0, y1); }
      a = b1;
    }
  }

  /* ---- the outlines ---- */
  const nook = z => F(0, 0)[0] + (z - 34.05) * Math.tan(FT);   // the front part's west line at a given z
  const LINK_W = -1, LINK_E = 2.85, north = x => F((x + 6.05), -DEEP)[1];
  const rearS = R(-4.96, Q0), link = [[LINK_W, rearS[1]], [LINK_W, north(LINK_W)]], linkE = [[LINK_E, north(LINK_E)], R(P2, 2.86)];
  const around = [F(LEN, 0), F(LEN, -DEEP), ...linkE, R(P2, Q1), R(P1, Q1), R(P1, Q0), rearS, ...link, F(0, -DEEP)];   // the upper floors, from the southeast corner round to the northwest
  const lower = [R(P0, Q0), R(-7.3, Q0), F(0, -DEEP), F(0, 0), F(LEN, 0), F(LEN, -DEEP), ...linkE, R(P2, Q1), R(P0, Q1)];
  /* the open southwest corner: the glass line behind its balconies, from the west wall to the south wall */
  const BW = 3.85, BS = 4.9, FW = 8.3, FS = 8;
  const curve = [[0, -BW], [1.3, -BW]];
  for (let i = 0; i <= 8; i++) { const t = i / 8, bulge = 0.45 * Math.sin(Math.PI * t); curve.push([1.75 + 2.55 * t - bulge * 0.72, -3.65 + 2.75 * t + bulge * 0.69]); }
  curve.push([BS, 0]);
  const curveXZ = curve.map(([u, v]) => F(u, v));

  /* ---- ground floor ---- */
  const IN = 1.6, innerJoin = (() => { for (let p = -3; p > -9; p -= 0.01) { const c = R(p, Q0 + IN); if (c[0] <= nook(c[1]) + IN) return c; } return R(-6, Q0 + IN); })();
  const rearGlass = wall(R(P0, Q0 + IN), innerJoin), westGlass = wall(innerJoin, F(IN, -0.95));
  for (const w of [rearGlass, westGlass]) { glazing(w, 0, w.len, 0.75, SOFFIT, even(0, w.len, 1.9), { cross: [1.5, 2.55], colors: [C.shop, 0x364b50, 0x2a3b40] }); w("plain", 0, w.len, 0, 0.77, -0.1, 0.06, C.base); }
  const nib = wall(F(IN, -0.95), F(1, -0.95)), nib2 = wall(F(1, -0.95), F(1, -0.45));
  for (const w of [nib, nib2]) w("glass", 0, w.len, 0, SOFFIT, 0, 0, C.shop);
  const south = wall(F(0, 0), F(LEN, 0)), SHOP = -0.4;
  for (const [a0, a1, bars] of [[0.95, 12.1, [2.1, 3.55, 5.1, 6.9, 8.6, 10.4]], [13.4, 17, [14.6, 15.8]], [25.3, 30, [26.4, 27.6, 28.8]]]) {
    glazing(south, a0, a1, 0.75, SOFFIT, bars, { o: SHOP, cross: [2.3], colors: [0x4f7270, 0x41625f, 0x5c807a] });
    south("plain", a0, a1, 0, 0.77, SHOP - 0.1, SHOP + 0.12, C.base);
  }
  // the recessed entrance, its glass 1.8 m back
  {
    const { at, d } = south, a0 = 18.4, a1 = 23, D = -2.2;
    south("glass", a0, a1, 0, 3.85, D, D, C.dark); south("plain", a0, a1, 3.85, SOFFIT, -0.6, -0.12, C.pier);
    for (const a of [a0 + 1.1, a0 + 2.3, a0 + 3.5]) south("plain", a - 0.05, a + 0.05, 0.02, 3.84, D + 0.01, D + 0.1, C.bar);
    for (const [a, s] of [[a0, 1], [a1, -1]]) face("plain", [at(a, 0, D), at(a, 0, -0.5), at(a, SOFFIT, -0.5), at(a, SOFFIT, D)], [d[0] * s, 0, d[1] * s], C.pier);
  }
  // piers: gray panels on a black base
  const pier = (put, a0, a1, o0, o1, top = SOFFIT) => { put("plain", a0, a1, 0.7, top + 0.02, o0, o1, C.pier, true); put("plain", a0 - 0.04, a1 + 0.04, 0, 0.75, o0 - 0.04, o1 + 0.04, C.base, true); };
  for (const [a0, a1] of [[12.1, 13.4], [17, 18.4], [23, 25.3], [30, LEN - 0.05]]) pier(south, a0, a1, -0.65, -0.07);
  const west = wall(F(0, -DEEP), F(0, 0)), rear = wall(R(P0, Q0), R(-7.3, Q0));
  for (const v of [-29.6, -22.35, -15.1, -7.85]) pier(west, DEEP + v - 0.68, DEEP + v + 0.68, -0.95, -0.07);
  for (const p of [-35, -28, -20.8, -13.6]) pier(rear, p - P0 - 0.68, p - P0 + 0.68, -0.95, -0.07);
  // plain block behind and beside
  const back = [F(LEN, 0), F(LEN, -DEEP), ...linkE, R(P2, Q1), R(P0, Q1), R(P0, Q0 + IN)];
  for (let i = 0; i < back.length - 1; i++) { const w = wall(back[i], back[i + 1]); w("block", 0, w.len, 0, SOFFIT, 0, 0, C.block); }
  flat("plain", lower, SOFFIT, C.soffit, -1);
  ribbon(lower, -0.25, 0.15, SOFFIT - 0.02, L2, C.white, { closed: true, inner: true });
  // low roofs: the terrace at the northwest end and the one between the two parts
  flat("roof", [R(P0, Q0), R(P1, Q0), R(P1, Q1), R(P0, Q1)], 5.0, C.terrace);
  flat("roof", [R(-7.3, Q0), rearS, ...link, F(0, -DEEP)], 5.0, C.terrace);
  for (const [a, b] of [[R(P0, Q1), R(P0, Q0)], [R(-7.3, Q0), F(0, -DEEP)]]) { const w = wall(a, b); railing(w, 0.3, w.len - 0.3, L2 - 0.02, 0); }

  /* ---- upper floors ---- */
  const V = v => v + DEEP;
  upper(west, [-28.9, -27.4, -26.2, -20.4, -18.9, -18.1, -16.5, -14.9, -13.4, -11.7, -10.1, -8.45, -7.55, -6.77, -4.96].map(V), [[V(-25.2), V(-22)]], 0, V(-BW));
  upper(south, [6.9, 7.8, 9.55, 10.55, 12.2, 18.65, 19.9, 27.3, 28.4, 29.4, 30.5], [[13.2, 16.9], [21.4, 25.05]], BS, LEN);
  // every other wall, from the outline: balconies only near the south end of the rear part's west side
  for (let i = 0; i < around.length - 1; i++) {
    const w = wall(around[i], around[i + 1]);
    if (i === 0) { w("block", 0, w.len, L2, HEAD, 0, 0, C.block); continue; }   // the wall against the bank
    upper(w, w.len > 3 ? even(0, w.len) : [], around[i][0] < -20 && w.n[1] > 0.5 ? [[21.6, 25]] : []);
  }
  // the white floor bands, all the way round and across the corner balconies
  const whole = [...around, F(0, 0)];
  for (const y of [L3, L4]) ribbon(whole, -0.3, 0.15, y - 0.3, y, C.white, { closed: true });
  // the parapet, stopping at the raised corner
  ribbon([F(FS, 0), ...around, F(0, -FW)], -0.25, 0.15, HEAD, TOP, C.white, { inner: true });

  /* ---- the southwest corner ---- */
  const ends = [curveXZ[0], curveXZ[curveXZ.length - 1]], nookFloor = [...curveXZ, F(0, 0)];
  for (const [y0, y1] of FLOORS) {
    curveXZ.slice(0, -1).forEach((a, i) => { const w = wall(a, curveXZ[i + 1]); w("glass", 0, w.len, y0, y1, 0, 0, i % 2 ? 0x3c6468 : 0x4a7678); if (i % 2 === 0) w("plain", 0, 0.09, y0 - 0.02, y1 + 0.02, -0.02, 0.08, C.bar); });
    flat("plain", nookFloor, y0 + 0.01, C.deck); if (y1 < HEAD) flat("plain", nookFloor, y1 - 0.01, C.soffit, -1);
    railing(west, V(-BW), V(-0.85), y0); railing(south, 0.8, BS, y0);
  }
  for (const [w, a] of [[west, V(-BW)], [south, BS]]) w("plain", a - 0.1, a + 0.1, L2, BOX, -0.12, 0.12, C.bar, true);   // the posts beside the balconies
  // the corner pier, up to the white frame
  const cp = wall(F(0, 0), F(0.8, 0)); cp("plain", 0, 0.8, 0.7, FRAME + 0.02, -0.9, 0.04, C.pier, true); cp("plain", -0.04, 0.84, 0, 0.75, -0.94, 0.08, C.base, true);
  // the dark glass that stands above the roof here, and the raised roof behind it
  const boxLine = [F(0, -FW + 0.7), ...curveXZ, F(FS - 0.7, 0)];
  ribbon(boxLine, -0.12, 0.02, HEAD, BOX, C.spandrel, { inner: true });
  ribbon(boxLine, -0.14, 0.07, BOX - 0.02, BOX + 0.06, C.bar, { inner: true }); ribbon(boxLine, 0, 0.07, HEAD - 0.03, HEAD + 0.05, C.bar); ribbon(boxLine, 0, 0.06, 15.7, 15.77, C.bar);
  for (const [w, list] of [[west, [-7.55, -6.77, -4.96].map(V)], [south, [6.2, 7.1]]]) for (const a of list) w("plain", a - 0.04, a + 0.04, HEAD, BOX, 0, 0.09, C.bar);
  const raised = [F(0, -FW), ...curveXZ, F(FS, 0), F(FS, -FW)];
  flat("roof", raised, RAISED, C.roof); { const s = wall(F(FS, 0), F(FS, -FW)), t = wall(F(FS, -FW), F(0, -FW)); for (const w of [s, t]) w("plain", 0, w.len, ROOF - 0.05, RAISED, 0, 0, C.white); }
  // the white frame: two end posts and a beam that turns the corner
  west("plain", V(-FW), V(-FW + 0.75), HEAD - 0.02, FRAME + 0.02, -0.3, 0.17, C.white, true); south("plain", FS - 0.75, FS, HEAD - 0.02, FRAME + 0.02, -0.3, 0.17, C.white, true);
  ribbon([F(0, -FW), F(0, 0), F(FS, 0)], -0.3, 0.17, FRAME, HIGH, C.white, { inner: true });
  // the red screens beside the pier: slats that end on a curve. s is the side of the pier the screen starts from
  function screen(put, a, s, top, w, h) {
    const reach = t => w * (1 - Math.sqrt(Math.max(0, 1 - ((h - t) / h) ** 2))), n = Math.round(h / 0.19);
    const span = (x0, x1, y0, y1, o0, o1) => put("plain", Math.min(a + s * x0, a + s * x1), Math.max(a + s * x0, a + s * x1), y0, y1, o0, o1, C.red, true);
    for (let i = 0; i < n; i++) { const t = 0.05 + i * h / n; span(0.07, Math.max(0.1, reach(t + 0.04)), top - t - 0.08, top - t, -0.12, -0.03); }
    span(0, 0.08, top - h, top, -0.14, 0.0); span(0.08, w, top - 0.04, top + 0.01, -0.14, 0.0);
    const { at, n: m } = put, K = 12, pts = Array.from({ length: K + 1 }, (_, i) => { const t = h * (1 - Math.cos(Math.PI / 2 * i / K)); return [a + s * reach(t), top - t]; });
    for (let i = 0; i < K; i++) for (const [o, q] of [[0.0, 1], [-0.14, -1]]) { const [p, r] = [pts[i], pts[i + 1]]; face("plain", [at(p[0], p[1], o), at(r[0], r[1], o), at(r[0] - s * 0.02, r[1] + 0.09, o), at(p[0] - s * 0.09, p[1] + 0.02, o)], [m[0] * q, 0, m[1] * q], C.red); }
  }
  for (const [top, w, h] of [[L3 - 0.33, 2.9, 1.7], [L4 - 0.33, 2.9, 1.7], [FRAME - 0.03, 3.35, 2.45]]) { screen(south, 0.82, 1, top, w, h); screen(west, V(-0.92), -1, top, w, h); }

  /* ---- the gateway beam over the driveway, on two piers ---- */
  const gate = wall(F(-12.8, 0), F(0, 0));
  gate("plain", 0, 12.8 - 0.17, SOFFIT - 0.1, L2 - 0.06, -0.55, -0.05, C.white, true);
  for (const [a0, a1] of [[0.02, 0.8], [6.6, 7.8]]) pier(gate, a0, a1, -0.85, -0.02, SOFFIT - 0.12);

  /* ---- roofs ---- */
  flat("roof", [F(0, -FW), F(FS, -FW), F(FS, 0), ...around], ROOF, C.roof);
  // large units and ducts, from the LiDAR and the 2025 aerial
  const duct = (pts, w = 0.7, top = 16.25) => { for (let i = 0; i < pts.length - 1; i++) bar(pts[i], pts[i + 1], w, ROOF + 0.15 + i * 0.01, top - i * 0.06, C.metal); };
  bar([12.7, 7.2], [16.1, 7.1], 2.6, ROOF, 17.2, C.unit, C.fan); duct([[12.7, 6.3], [4, 6.6], [3.6, 9.4]]); duct([[12.9, 8.2], [9.6, 8.6], [9.5, 19.4]]);
  bar([-2.7, -20.7], [-0.6, -18.8], 2.4, ROOF, 17.2, C.unit, C.fan); duct([[-10.8, -21.6], [-6.3, -18.5], [-2.6, -19.6]]); duct([[4.4, -19.8], [0.6, -15.4], [-1.0, -18.4]]); duct([[-1.9, -18.6], [-5.2, -13.2], [-2.6, -10.2]]);
  bar([-3.2, -9.2], [-1.8, -7.9], 1.9, ROOF, 16.7, C.unit, C.fan);
  /* small cooling units, placed on the aerial (its pixels: 13 to the metre, moved 1 m for the roof's lean) */
  const spots = [[510, 705], [553, 740], [505, 757], [475, 832], [548, 825], [470, 862], [498, 880], [590, 850], [552, 872], [485, 912], [645, 905], [655, 805], [740, 783], [735, 820], [762, 835], [775, 800], [768, 870],
    [387, 243], [440, 268], [372, 280], [278, 298], [312, 305], [298, 330], [328, 352], [275, 352], [315, 377], [268, 390], [343, 402], [540, 382], [378, 434], [405, 452], [495, 506], [525, 503], [552, 460], [572, 490]];
  for (const [px, py] of spots) {
    const x = px / 13 - 37, z = py / 13 - 45.3, t = z > 3 ? -FT : RT, c = Math.cos(t) * 0.42, s = Math.sin(t) * 0.42;
    bar([x - c, z - s], [x + c, z + s], 0.84, ROOF, ROOF + 0.85, C.metal, C.fan);
  }

  /* ---- one mesh per material ---- */
  const group = new THREE.Group(); group.name = "1624-w-division";
  for (const [k, b] of Object.entries(BUF)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); g.setIndex(b.i);
    const m = new THREE.Mesh(g, MAT[k]); m.name = k; m.castShadow = m.receiveShadow = true; group.add(m);
  }
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz);
  return group;
}
