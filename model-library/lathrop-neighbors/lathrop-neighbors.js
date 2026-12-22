// Three finished neighbors of Lathrop Homes Phase 1C, Chicago: Water's Edge Apartments (2717 N Leavitt St, 8 stories), the five-story
// building S-101 of 2019 (2737 N Hoyne Ave, by bKL) and the renovated 1938 building S-03 (2747-2759 N Hoyne Ave), with their grounds.
// It sits beside model-library/lathrop-1c, shares its y = 0 (179.74 m NAVD88) and its ground's edges, and copies its wall, window, roof and tree code.
//
// Measured: S-03's outline and the tower's (OpenStreetMap, checked against the 2025 aerial); every roof height, the split of the roofs and
//   the bigger trees (2022 Cook County LiDAR, ISGS). S-101's parts come from the LiDAR and the 2025 aerial, good to about 0.3 m.
// Read from photos: the tower's window rhythm, floor lines and end shafts; S-101's windows, doorway, garage doors and planted roofs.
// Assumed: small sizes, vents, exact walks, most planting, furniture and grime. The full list and the sources are in lathrop-neighbors.md.
//
//   import { buildLathropNeighbors, LATHROP_NEIGHBORS_CENTRE } from "./lathrop-neighbors.js";
//   scene.add(buildLathropNeighbors({ THREE, origin: LATHROP_NEIGHBORS_CENTRE, parking: true }));
//
// Options: parking (the tower's lot and drive; false leaves lawn). Local metres: x east, y up, z south.
// It needs a <canvas>: the brick, windows and ground are painted textures. Triangles and materials: see lathrop-neighbors.md.
import { BUILDINGS, OUTLINES, GROUND, GREEN, TREES } from "./parts/plan.js";

export const LATHROP_NEIGHBORS_CENTRE = [-87.6793, 41.9300];
export const LATHROP_NEIGHBORS_BBOX = [-87.68031, 41.93032, -87.67822, 41.93219];
const KY = 111070;
const shift = (o) => [(LATHROP_NEIGHBORS_CENTRE[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - LATHROP_NEIGHBORS_CENTRE[1]) * KY];
const moved = (rings, origin) => { const [ox, oz] = shift(origin); return rings.map((r) => r.map((v, i) => +(v + (i % 2 ? oz : ox)).toFixed(2))); };
/* The ground this model draws, as closed rings [x, z, ...] in local metres about origin. */
export function lathropNeighborsSite(origin = LATHROP_NEIGHBORS_CENTRE) { return moved(GROUND.site.map(([r]) => [...r, r[0], r[1]]), origin); }
/* The outlines of the three buildings, OpenStreetMap's and as built here, so the map hides its own blocks for them. */
/* The garden shelter is a small building on OpenStreetMap (way 360771688), so its gray drum is hidden too. */
const SHELTER = [-39.15, -106.27, -37.28, -108.25, -34.55, -108.27, -32.6, -106.12, -32.54, -103.83, -34.54, -101.62, -37.35, -101.62, -39.08, -103.53, -39.15, -106.27];
export function lathropNeighborsBuildingFootprints(origin = LATHROP_NEIGHBORS_CENTRE) { return moved([...OUTLINES, SHELTER], origin); }

/* ---- repeatable variation ---- */
const rng = (seed) => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
/* Slow, smooth noise from 0 to 1, for the brick's cloudy tone. */
function noise(x, y, z) {
  const f = Math.floor, i = f(x), j = f(y), k = f(z), s = (t) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), w = s(z - k), L = (a, b, t) => a + (b - a) * t;
  const h = (a, b, c) => hash(i + a, j + b, k + c);
  return L(L(L(h(0, 0, 0), h(1, 0, 0), u), L(h(0, 1, 0), h(1, 1, 0), u), v), L(L(h(0, 0, 1), h(1, 0, 1), u), L(h(0, 1, 1), h(1, 1, 1), u), v), w);
}

/* ---- painted textures ---- */
const TILE = 4.8;                          // metres one brick texture covers: 64 courses
function paint(THREE, w, h, draw, repeat = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
/* Running-bond brick: each brick takes one of the tones, nudged a little; joints between. */
const brickPaint = (tones, joint, seed, spread) => (g, W, H) => {
  const r = rng(seed), ch = W / 64, bw = W / 24;
  g.fillStyle = joint; g.fillRect(0, 0, W, H);
  for (let j = 0; j < 64; j++) for (let i = -1; i < 24; i++) {
    const t = tones[(r() * tones.length) | 0], d = (r() - .5) * spread, x = i * bw + (j % 2) * bw / 2;
    g.fillStyle = `rgb(${t.map((v) => Math.round(v + d)).join()})`;
    g.fillRect(x + 1, j * ch + 1.3, bw - 2, ch - 2.6);
    if (i === -1 && j % 2) g.fillRect(x + W + 1, j * ch + 1.3, bw - 2, ch - 2.6);
    g.fillStyle = "rgba(30,15,10,.22)"; g.fillRect(x + 1, j * ch + ch - 2.8, bw - 2, 1.5);
  }
};
/* Soft blotches over a flat color, wrapped at the edges. */
function blotch(g, W, H, r, n, colors, lo, hi) {
  for (let i = 0; i < n; i++) {
    const x = r() * W, y = r() * H, s = lo + r() * (hi - lo), c = colors[(r() * colors.length) | 0];
    for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) {
      if (x + dx < -s || x + dx > W + s || y + dy < -s || y + dy > H + s) continue;
      const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, s); q.addColorStop(0, `rgba(${c})`); q.addColorStop(1, `rgba(${c.split(",").slice(0, 3)},0)`);
      g.fillStyle = q; g.fillRect(x + dx - s, y + dy - s, 2 * s, 2 * s);
    }
  }
}
/* The window and door atlas: 4 x 4 cells. */
const CELL = { single: 0, singleBlind: 1, wide: 2, wideBlind: 3, base: 4, plain: 5, door: 6, store: 7, new1: 8, new1b: 9, new2: 10, new2b: 11, louver: 12, screen: 13, round: 14, garage: 15 };
function atlas(g) {
  const cell = (k) => [(k % 4) * 256, (k >> 2) * 256];
  /* Glass with a sky-to-room gradient, a frame and glazing bars. blind: how far a shade is drawn, 0 to 1. */
  const win = (k, cols, rows, { frame = 14, bar = 5, blind = 0, meet = 0, col = "#23211f", top = "#a9c0d4", bot = "#3d4c58" } = {}) => {
    const [x, y] = cell(k), q = g.createLinearGradient(x, y, x + 60, y + 256); q.addColorStop(0, top); q.addColorStop(.55, "#6f879a"); q.addColorStop(1, bot);
    g.fillStyle = q; g.fillRect(x, y, 256, 256);
    if (blind) { g.fillStyle = "rgba(214,205,186,.78)"; g.fillRect(x, y, 256, 256 * blind); g.fillStyle = "rgba(60,50,40,.5)"; g.fillRect(x, y + 256 * blind, 256, 4); }
    g.fillStyle = col; const w = 256 - 2 * frame;
    for (let i = 1; i < cols; i++) g.fillRect(x + frame + w * i / cols - bar / 2, y, bar, 256);
    for (let i = 1; i < rows; i++) g.fillRect(x, y + frame + w * i / rows - bar / 2, 256, bar);
    if (meet) g.fillRect(x, y + 256 * meet - 6, 256, 12);
    g.fillRect(x, y, 256, frame); g.fillRect(x, y + 256 - frame, 256, frame); g.fillRect(x, y, frame, 256); g.fillRect(x + 256 - frame, y, frame, 256);
    g.strokeStyle = "rgba(120,112,102,.6)"; g.lineWidth = 2; g.strokeRect(x + frame, y + frame, w, w);
  };
  win(0, 3, 4, { frame: 17, bar: 8, meet: .5 }); win(1, 3, 4, { frame: 17, bar: 8, meet: .5, blind: .45 });
  win(2, 4, 4, { frame: 12, bar: 6, meet: .5 }); win(3, 4, 4, { frame: 12, bar: 6, meet: .5, blind: .3 });
  win(4, 3, 2, { frame: 18, bar: 8, top: "#8296a5" }); win(5, 1, 1, { frame: 1, bar: 0 });
  const nc = "#2a2827";
  win(8, 2, 3, { frame: 16, bar: 8, meet: .5, col: nc }); win(9, 2, 3, { frame: 16, bar: 8, meet: .5, blind: .35, col: nc });
  win(10, 4, 3, { frame: 11, bar: 6, meet: .5, col: nc }); win(11, 4, 3, { frame: 11, bar: 6, meet: .5, blind: .5, col: nc });
  // a dark paneled door with a small light at the top
  let [x, y] = cell(6); g.fillStyle = "#2d2724"; g.fillRect(x, y, 256, 256); g.strokeStyle = "#171412"; g.lineWidth = 6; g.strokeRect(x + 5, y + 3, 246, 253);
  g.fillStyle = "#5b6c79"; g.fillRect(x + 52, y + 26, 152, 62); g.fillStyle = "#2d2724"; g.fillRect(x + 100, y + 26, 7, 62); g.fillRect(x + 150, y + 26, 7, 62);
  g.lineWidth = 4; g.strokeStyle = "#1b1715"; g.strokeRect(x + 48, y + 108, 160, 60); g.strokeRect(x + 48, y + 184, 160, 54); g.fillStyle = "#b9ab8d"; g.fillRect(x + 216, y + 140, 14, 18);
  // a glazed double entry
  win(7, 2, 1, { frame: 16, bar: 26, top: "#90a5b3", bot: "#3b3a35" }); [x, y] = cell(7); g.fillStyle = "#23211f"; g.fillRect(x, y + 58, 256, 14); g.fillStyle = "#c9c2b2"; g.fillRect(x + 104, y + 120, 6, 70); g.fillRect(x + 146, y + 120, 6, 70);
  [x, y] = cell(12); g.fillStyle = "#1f1e1d"; g.fillRect(x, y, 256, 256); g.fillStyle = "#514d48"; for (let i = 0; i < 16; i++) g.fillRect(x + 8, y + i * 16 + 3, 240, 7);
  [x, y] = cell(13); g.fillStyle = "#a87a66"; g.fillRect(x, y, 256, 256); g.fillStyle = "#33251f"; for (let i = 0; i < 8; i++) for (let j = 0; j < 10; j++) g.fillRect(x + 6 + i * 31 + (j % 2) * 12, y + 7 + j * 25, 15, 13);
  // round window: painted square, drawn on a disc
  win(14, 3, 3, { frame: 4, bar: 8 }); [x, y] = cell(15); g.fillStyle = "#3a3633"; g.fillRect(x, y, 256, 256); g.fillStyle = "#282523"; for (let i = 0; i < 10; i++) g.fillRect(x, y + i * 26, 256, 5);
}

export function buildLathropNeighbors({ THREE, origin = LATHROP_NEIGHBORS_CENTRE, parking = true } = {}) {
  const root = new THREE.Group(); root.name = "lathrop-neighbors";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const R = rng(1938);
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0, vertexColors: true, ...o });

  /* ---- one mesh per material: quads and triangles collect here ---- */
  const bins = {};
  const bin = (m) => (bins[m] ||= { p: [], n: [], t: [], c: [], i: [] });
  const WHITE = [1, 1, 1];
  function quad(m, a, b, c, d, n, uv, cols) {
    const g = bin(m), k = g.p.length / 3; g.p.push(...a, ...b, ...c, ...d);
    for (let i = 0; i < 4; i++) { g.n.push(...n); g.c.push(...(cols ? (Array.isArray(cols[0]) ? cols[i] : cols) : WHITE)); }
    g.t.push(...uv); g.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  const rect = (u0, v0, u1, v1) => [u0, v0, u1, v0, u1, v1, u0, v1];
  /* An upright box: middle (x, z), half sizes along dir and across it, from y0 to y1. faces: which to draw (t, b, f, k, l, r). */
  function box(m, x, z, hx, hz, y0, y1, dir = [1, 0], col = null, faces = "tfklr") {
    const [dx, dz] = dir, P = (a, b, y) => [x + dx * a - dz * b, y, z + dz * a + dx * b], S = m.startsWith("brick") || m === "conc" ? 1 / TILE : 1;
    const side = (a0, b0, a1, b1, n) => { const L = Math.hypot(a1 - a0, b1 - b0) * S; quad(m, P(a0, b0, y0), P(a1, b1, y0), P(a1, b1, y1), P(a0, b0, y1), n, rect(0, y0 * S, L, y1 * S), col); };
    if (faces.includes("f")) side(-hx, hz, hx, hz, [-dz, 0, dx]); if (faces.includes("k")) side(hx, -hz, -hx, -hz, [dz, 0, -dx]);
    if (faces.includes("r")) side(hx, hz, hx, -hz, [dx, 0, dz]); if (faces.includes("l")) side(-hx, -hz, -hx, hz, [-dx, 0, -dz]);
    if (faces.includes("t")) quad(m, P(-hx, hz, y1), P(hx, hz, y1), P(hx, -hz, y1), P(-hx, -hz, y1), [0, 1, 0], rect(0, 0, 2 * hx * S, 2 * hz * S), col);
    if (faces.includes("b")) quad(m, P(-hx, -hz, y0), P(hx, -hz, y0), P(hx, hz, y0), P(-hx, hz, y0), [0, -1, 0], rect(0, 0, 2 * hx * S, 2 * hz * S), col);
  }
  /* A flat shape (outside ring, then holes) at height y. */
  function flat(m, rings, y, scale, col = null) {
    const v2 = rings.map((r) => { const o = []; for (let i = 0; i < r.length; i += 2) o.push(new THREE.Vector2(r[i], r[i + 1])); return o; });
    const g = bin(m), k = g.p.length / 3, all = v2.flat();
    const tris = THREE.ShapeUtils.triangulateShape(v2[0], v2.slice(1));
    for (const v of all) { g.p.push(v.x, y, v.y); g.n.push(0, 1, 0); g.t.push(v.x / scale, -v.y / scale); g.c.push(...(col || WHITE)); }
    for (const [a, b, c] of tris) {
      const A = all[a], B = all[b], C = all[c], up = (B.y - A.y) * (C.x - A.x) - (B.x - A.x) * (C.y - A.y) > 0;
      g.i.push(k + a, k + (up ? b : c), k + (up ? c : b));
    }
  }

  /* ---- the wall kit. A wall frame W runs left to right as seen from outside; n points out. ---- */
  const frame = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L; return { x: x0, z: z0, L, d: [dx, dz], n: [-dz, dx], N: [-dz, 0, dx] }; };
  const at = (W, u, y, o = 0) => [W.x + W.d[0] * u + W.n[0] * o, y, W.z + W.d[1] * u + W.n[1] * o];
  /* Brick tone at a point: cloudy, darker near the ground and under the coping. aged = 0 for the new building. */
  const tone = (p, top, aged, k = 1) => {
    const c = (.98 - .2 * aged * noise(p[0] * .33 + 7, p[1] * .4, p[2] * .33) - .07 * aged * noise(p[0] * 1.3, p[1] * 1.3, p[2] * 1.3)) * k;
    const g = aged ? 1 - .2 * Math.max(0, 1 - Math.max(p[1], 0) / 1.1) - .14 * Math.max(0, 1 - (top - p[1]) / .9) : 1;
    return [c * g, c * g * (1 - .02 * aged), c * g * (1 - .035 * aged)];
  };
  const panel = (W, o, k, out, tint = WHITE) => {
    const x = (k % 4) / 4 + .002, y = 1 - ((k >> 2) + 1) / 4 + .002, s = .25 - .004;
    quad("glass", at(W, o.u0, o.y0, out), at(W, o.u1, o.y0, out), at(W, o.u1, o.y1, out), at(W, o.u0, o.y1, out), W.N, rect(x, y, x + s, y + s), tint);
  };
  /* A wall with real openings: brick cells round them, reveals, a sill, and a window or door set back in each. */
  function wall(W, y0, y1, ops, { mat = "brick", aged = 1, top = y1, u0 = 0, u1 = W.L, deep = .14, k = 1, shade = 0 } = {}) {
    // shade: up to this height the brick is darker, so the projecting courses stand out
    const uc = [u0, u1], yc = [y0, y1];
    for (const o of ops) { uc.push(o.u0, o.u1); yc.push(o.y0, o.y1); }
    if (shade) yc.push(shade);
    const uniq = (a, gap) => { a = [...new Set(a.map((v) => +v.toFixed(3)))].sort((p, q) => p - q); const r = [a[0]]; for (let i = 1; i < a.length; i++) { const n = Math.ceil((a[i] - a[i - 1]) / gap); for (let j = 1; j <= n; j++) r.push(a[i - 1] + (a[i] - a[i - 1]) * j / n); } return r; };
    const U = uniq(uc, 3.6), Y = uniq(yc, 3.2), off = hash(W.x, W.z, 1) * 24 | 0;
    for (let i = 0; i + 1 < U.length; i++) for (let j = 0; j + 1 < Y.length; j++) {
      const a = U[i], b = U[i + 1], c = Y[j], d = Y[j + 1], mu = (a + b) / 2, my = (c + d) / 2;
      if (ops.some((o) => mu > o.u0 && mu < o.u1 && my > o.y0 && my < o.y1)) continue;
      const q = [at(W, a, c), at(W, b, c), at(W, b, d), at(W, a, d)];
      quad(mat, ...q, W.N, rect((a + off / 5) / TILE, c / TILE, (b + off / 5) / TILE, d / TILE), q.map((p) => tone(p, top, aged, shade && my < shade ? k * .68 : k)));
    }
    const dark = [.62, .6, .58];
    for (const o of ops) {
      if (o.gap) continue;                                                          // left open for a bay that stands here
      const D = [W.d[0], 0, W.d[1]], M = [-W.d[0], 0, -W.d[1]], h = (o.y1 - o.y0) / TILE, w = (o.u1 - o.u0) / TILE, r = deep / TILE;
      quad(mat, at(W, o.u0, o.y0, 0), at(W, o.u0, o.y0, -deep), at(W, o.u0, o.y1, -deep), at(W, o.u0, o.y1, 0), D, rect(0, 0, r, h), dark);
      quad(mat, at(W, o.u1, o.y0, -deep), at(W, o.u1, o.y0, 0), at(W, o.u1, o.y1, 0), at(W, o.u1, o.y1, -deep), M, rect(0, 0, r, h), dark);
      quad(mat, at(W, o.u0, o.y1, -deep), at(W, o.u1, o.y1, -deep), at(W, o.u1, o.y1, 0), at(W, o.u0, o.y1, 0), [0, -1, 0], rect(0, 0, w, r), dark);
      quad("stone", at(W, o.u0, o.y0, 0), at(W, o.u1, o.y0, 0), at(W, o.u1, o.y0, -deep), at(W, o.u0, o.y0, -deep), [0, 1, 0], rect(0, 0, w, r), [.72, .68, .62]);
      const t = .82 + .18 * hash(o.u0 + W.x, o.y0, W.z); panel(W, o, o.cell, -deep, [t, t, t]);
      if (o.sill) strip(mat, W, o.u0 - .06, o.u1 + .06, o.y0 - .09, o.y0 - .015, .04, [.8, .77, .74], false, "t");
    }
  }
  /* A projecting course: front, top and underside, with ends where it stops short. */
  function strip(mat, W, u0, u1, y0, y1, out, col, ends = true, faces = "tb") {
    const s = 1 / TILE, r = rect(u0 * s, y0 * s, u1 * s, y1 * s), under = col.map((v) => v * .4);
    quad(mat, at(W, u0, y0, out), at(W, u1, y0, out), at(W, u1, y1, out), at(W, u0, y1, out), W.N, r, col);
    if (faces.includes("t")) quad(mat, at(W, u0, y1, out), at(W, u1, y1, out), at(W, u1, y1, 0), at(W, u0, y1, 0), [0, 1, 0], r, col);
    if (faces.includes("b")) quad(mat, at(W, u0, y0, 0), at(W, u1, y0, 0), at(W, u1, y0, out), at(W, u0, y0, out), [0, -1, 0], r, under);
    if (ends) {
      quad(mat, at(W, u0, y0, 0), at(W, u0, y0, out), at(W, u0, y1, out), at(W, u0, y1, 0), [-W.d[0], 0, -W.d[1]], r, col);
      quad(mat, at(W, u1, y0, out), at(W, u1, y0, 0), at(W, u1, y1, 0), at(W, u1, y1, out), [W.d[0], 0, W.d[1]], r, col);
    }
  }
  /* Banded brick: a stack of projecting courses, cut round the openings. */
  function bands(W, u0, u1, y0, y1, ops, { mat = "brick", step = .3, h = .16, out = .06, aged = 1, ends = false, k = 1.04 } = {}) {
    for (let y = y0; y + h <= y1 + .001; y += step) {
      let runs = [[u0, u1]];
      for (const o of ops) if (o.y0 - .1 < y + h && o.y1 + .04 > y) runs = runs.flatMap(([a, b]) => (o.u1 + .05 <= a || o.u0 - .05 >= b ? [[a, b]] : [[a, o.u0 - .05], [o.u1 + .05, b]])).filter(([a, b]) => b - a > .12);
      for (const [a, b] of runs) strip(mat, W, a, b, y, y + h, out, tone(at(W, (a + b) / 2, y), 99, aged, k), ends, y < 1.5 ? "t" : "b");   // only the face that shows: the top low down, the underside above the eye
    }
  }
  /* A pale stone surround: two posts, a lintel with a small cornice, and a step. */
  function surround(W, u, w, y0, y1, { post = .28, lintel = .45, out = .12, mids = [], base = 0, step = true } = {}) {
    const P = (a, b, c, d, o) => { const m = at(W, (a + b) / 2, 0, base + o / 2); box("stone", m[0], m[2], (b - a) / 2, o / 2, c, d, W.d, null, "tbflr"); };
    P(u - w / 2 - post, u - w / 2, y0 - .1, y1, out); P(u + w / 2, u + w / 2 + post, y0 - .1, y1, out);
    for (const [a, b] of mids) P(a, b, y0 - .1, y1, out);
    P(u - w / 2 - post, u + w / 2 + post, y1, y1 + lintel, out); P(u - w / 2 - post - .07, u + w / 2 + post + .07, y1 + lintel, y1 + lintel + .1, out + .07);
    if (step) { const m = at(W, u, 0, base + .62); box("conc", m[0], m[2], w / 2 + post + .1, .62, .02, y0, W.d, [.95, .94, .9]); }
  }
  /* A disc on a wall: a stone ring round a window, or a plain medallion. */
  function disc(W, u, y, r, glazed, base = 0) {
    const n = 16, P = (a, q, o) => at(W, u + Math.cos(a) * q, y + Math.sin(a) * q, base + o), A = (i) => i / n * Math.PI * 2, col = [.97, .95, .92];
    for (let i = 0; i < n; i++) {
      const a = A(i), b = A(i + 1), m = (a + b) / 2, N = [W.d[0] * Math.cos(m), Math.sin(m), W.d[1] * Math.cos(m)], ri = glazed ? r * .74 : r * .8;
      quad("stone", P(a, r, 0), P(b, r, 0), P(b, r, .08), P(a, r, .08), N, rect(0, 0, .2, .1), col);
      quad("stone", P(a, ri, .08), P(a, r, .08), P(b, r, .08), P(b, ri, .08), W.N, rect(0, 0, .2, .1), col);
      const g = bin(glazed ? "glass" : "stone"), k = g.p.length / 3, k0 = CELL.round, uv = (e) => [(k0 % 4) / 4 + .125 + .118 * Math.cos(e), 1 - (k0 >> 2) / 4 - .125 + .118 * Math.sin(e)], o = glazed ? .03 : .05;
      g.p.push(...P(0, 0, o), ...P(a, ri, o), ...P(b, ri, o)); g.n.push(...W.N, ...W.N, ...W.N); g.c.push(...[0, 0, 0].flatMap(() => glazed ? WHITE : [.88, .85, .8]));
      g.t.push((k0 % 4) / 4 + .125, 1 - (k0 >> 2) / 4 - .125, ...uv(a), ...uv(b)); g.i.push(k, k + 1, k + 2);
      quad("stone", P(b, ri, o), P(b, ri, .08), P(a, ri, .08), P(a, ri, o), N.map((v) => -v), rect(0, 0, .2, .1), [.6, .58, .55]);
    }
  }
  /* A dark metal railing along a line at height y: top and bottom rails, posts, and pickets when close. */
  function railing(a, b, y, h, gap, picket) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
    box("metal", mx, mz, L / 2, .025, y + h - .05, y + h, d, null, "tbfk"); box("metal", mx, mz, L / 2, .018, y + (picket ? .1 : h * .5), y + (picket ? .14 : h * .5 + .035), d, null, "tbfk");
    const n = Math.max(1, Math.round(L / gap)); for (let i = 0; i <= n; i++) box("metal", a[0] + d[0] * L * i / n, a[1] + d[1] * L * i / n, picket ? .01 : .022, picket ? .01 : .022, y, y + h - .05, d, null, "fklr");
  }
  /* Parapet back and coping along a part's outside walls, mitered where two meet. */
  function coping(walls, top, up, mat, stone, roofCol) {
    const W = walls.map((s) => frame(...s)), o = .06, i = -.32, near = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]) < .06;
    W.forEach((w, k) => {
      const end = (u, other, far) => {                               // the two corner points at one end of the coping
        const me = at(w, u, 0), nb = W.find((v, j) => j !== k && near(at(v, far ? 0 : v.L, 0), me));
        const sh = (q) => { if (!nb) return u; const c = w.d[0] * nb.d[0] + w.d[1] * nb.d[1]; if (Math.abs(c) > .97) return u; const cr = w.d[0] * nb.n[0] + w.d[1] * nb.n[1]; return u + (q - q * (w.n[0] * nb.n[0] + w.n[1] * nb.n[1])) / cr; };
        return [sh(o), sh(i)];
      };
      const [ao, ai] = end(0, 0, false), [bo, bi] = end(w.L, 0, true), y0 = top + up, y1 = y0 + .12, c = tone(at(w, w.L / 2, 9), 99, .6);
      quad(stone, at(w, ao, y1, o), at(w, bo, y1, o), at(w, bi, y1, i), at(w, ai, y1, i), [0, 1, 0], rect(0, 0, w.L, .4), c);
      quad(stone, at(w, ao, y0, o), at(w, bo, y0, o), at(w, bo, y1, o), at(w, ao, y1, o), w.N, rect(0, 0, w.L, .1), c);
      quad(stone, at(w, ao, y0, 0), at(w, bo, y0, 0), at(w, bo, y0, o), at(w, ao, y0, o), [0, -1, 0], rect(0, 0, w.L, .1), [.6, .58, .55]);
      quad(stone, at(w, bi, y0, i), at(w, ai, y0, i), at(w, ai, y1, i), at(w, bi, y1, i), w.N.map((v) => -v), rect(0, 0, w.L, .1), c);
      quad(mat, at(w, bi, top, i + .03), at(w, ai, top, i + .03), at(w, ai, y0, i + .03), at(w, bi, y0, i + .03), w.N.map((v) => -v), rect(0, 0, w.L / TILE, up / TILE), roofCol);
    });
  }

  /* ---- the renovated 1938 building, S-03: lathrop-1c's bays, windows and bands ---- */
  const D = .7071, Wt = [-1, 0];
  const BAYS = { "S-03": [{ c: [48.8, -230.4], n: Wt }, { c: [49.75, -190.9], n: Wt }, { c: [66, -211], n: Wt, back: 3.5 }, { c: [64.75, -223], n: [-D, D], corner: 1 }, { c: [65.45, -197.35], n: [-D, -D], corner: 1 }] };
  const BOXES = {};
  const SKEW = [.9997, -.0225];                                                     // the 1938 grid leans 1.3 degrees
  const STAIR = 12.55;

  /* Windows in columns across a stretch of wall, clear of its entrance bays. */
  function columns(L, no, gap, pad) { const n = L < 2.7 ? 0 : Math.max(1, Math.floor((L - 2 * pad + gap * .55) / gap)), o = []; for (let i = 0; i < n; i++) { const u = L / 2 + (i - (n - 1) / 2) * Math.min(gap * 1.12, (L - 2 * pad) / Math.max(n - 1, 1)); if (!no.some(([a, b]) => u > a && u < b)) o.push([u, i, n]); } return o; }
  const op = (u, w, y0, y1, cell, sill = true) => ({ u0: u - w / 2, u1: u + w / 2, y0, y1, cell, sill });

  function bay(b, walls) {
    // the wall it stands on, unless it cuts a corner
    let F, w, back;
    if (b.corner) { w = 3.7; const m = [b.c[0] + b.n[0] * 1.8, b.c[1] + b.n[1] * 1.8], t = [b.n[1], -b.n[0]]; F = frame(m[0] - t[0] * w / 2, m[1] - t[1] * w / 2, m[0] + t[0] * w / 2, m[1] + t[1] * w / 2); back = 6.2; }
    else {
      const W0 = walls.map((s) => ({ s, W: frame(...s) })).filter(({ s, W }) => W.n[0] * b.n[0] + W.n[1] * b.n[1] > .97 && s[4] === 0).map((q) => { const dx = b.c[0] - q.W.x, dz = b.c[1] - q.W.z; return { ...q, u: dx * q.W.d[0] + dz * q.W.d[1], o: -(dx * q.W.n[0] + dz * q.W.n[1]) }; }).filter((q) => q.u > 1 && q.u < q.W.L - 1 && q.o > -.5).sort((p, q) => p.o - q.o)[0];
      if (!W0) return null;
      w = 3.7; const p = at(W0.W, W0.u - w / 2, 0, .12), q = at(W0.W, W0.u + w / 2, 0, .12); F = frame(p[0], p[2], q[0], q[2]); back = b.back || 5.4;
    }
    const top = b.flat ? 10.55 : STAIR, m = w / 2;
    const ops = [op(m, 1.1, .16, 2.3, CELL.door, false), b.balcony ? op(m, 1.1, 3.16, 5.25, CELL.single, false) : op(m, 1.05, 3.55, 5.05, CELL.single), op(m, 1.05, 6.2, 7.7, CELL.singleBlind * (hash(...b.c, 1) > .5))];
    wall(F, -.3, top, ops, { top, k: .76 });
    bands(F, 0, w, .3, top - .5, [...ops, op(m, 1.95, 0, 2.95, 0), ...(b.balcony ? [op(m, 2.4, 2.85, 3.2, 0)] : []), op(m, 1.35, b.flat ? 8.5 : 9.55, b.flat ? 9.8 : 10.85, 0)]);
    surround(F, m, 1.1, .16, 2.3); disc(F, m, b.flat ? 9.15 : 10.2, .62, true);
    // the sides and back: a sliver below the roof, the whole box above it
    const side = (x0, z0, x1, z1, y0) => wall(frame(x0, z0, x1, z1), y0, top, [], { top, k: .97 });
    const a = at(F, 0, 0), z = at(F, w, 0), a1 = at(F, 0, 0, -back), z1 = at(F, w, 0, -back);
    if (!b.corner) { const a2 = at(F, 0, 0, -.3), z2 = at(F, w, 0, -.3); side(a2[0], a2[2], a[0], a[2], -.3); side(z[0], z[2], z2[0], z2[2], -.3); }
    const ring = [[...F_(a), ...F_(z)], [...F_(z), ...F_(z1)], [...F_(z1), ...F_(a1)], [...F_(a1), ...F_(a)]];
    for (const [i, r] of ring.entries()) if (i) side(...r, 9.7);
    coping(ring, top - .12, .12, "brick", "stone", [.7, .7, .7]); flat("roofWhite", [[...F_(a), ...F_(z), ...F_(z1), ...F_(a1)]], top - .1, 24);
    // the lamp over the door, a rail by the step
    const l = at(F, m + 1.05, 0, .1); box("metal", l[0], l[2], .08, .1, 2.5, 2.8, F.d);
    if (b.balcony) {
      const c = at(F, m, 0, .5); box("stone", c[0], c[2], 1.15, .5, 2.98, 3.12, F.d, null, "tbflr");
      const p = [at(F, m - 1.1, 0, .02), at(F, m - 1.1, 0, .95), at(F, m + 1.1, 0, .95), at(F, m + 1.1, 0, .02)].map(F_);
      for (let i = 0; i < 3; i++) railing(p[i], p[i + 1], 3.12, 1.05, .14, true);
    } else { const p = F_(at(F, m + .95, 0, .15)), q = F_(at(F, m + .95, 0, 1.25)); railing(p, q, .1, .9, 1.1, false); }
    return { F, w, corner: b.corner && b.c };
  }
  function F_(p) { return [p[0], p[2]]; }

  for (const name of ["S-03"]) {
    const parts = BUILDINGS[name];
    const all = parts.flatMap((p) => p.walls), bays = (BAYS[name] || []).map((b) => bay(b, all)).filter(Boolean);
    for (const p of parts) {
      const tall = p.top > 6;
      flat("roofWhite", [p.ring], p.top, 24, [[.96, .95, .93], [.86, .86, .87], [1, .98, .95]][(hash(p.ring[0], p.ring[1], 3) * 3) | 0]);
      coping(p.walls, p.top, .3, "brick", "stone", [.75, .74, .73]);
      p.walls.forEach((s) => {
        const W = frame(...s), from = s[4], y0 = from ? from : -.3, y1 = p.top + .3, no = [];
        for (const b of bays) {
          if (b.corner) { for (const u of [0, W.L]) { const e = at(W, u, 0); if (Math.hypot(e[0] - b.corner[0], e[2] - b.corner[1]) < 2.3) no.push(u ? [W.L - 3.6, 99] : [-9, 3.6]); } }
          else if (b.F.n[0] * W.n[0] + b.F.n[1] * W.n[1] > .9) { const u = (b.F.x - W.x) * W.d[0] + (b.F.z - W.z) * W.d[1], o = (b.F.x - W.x) * W.n[0] + (b.F.z - W.z) * W.n[1]; if (Math.abs(o) < .6) no.push([u - .75, u + b.w + .75]); }
        }
        const ops = [], add = (o) => { if (o.y0 > from + (from ? .4 : 0)) ops.push(o); };
        if (tall && !from) for (const [u, i, n] of columns(W.L, no, 2.75, 1.45)) {
          const big = n > 1 && i % 3 === 1, w = big ? 1.6 : 1, v = (f) => (hash(u + W.x, f, W.z) > .6 ? 1 : 0);
          add(op(u, w, .42, 1.2, CELL.base, false));
          [2.28, 4.93, 7.58, ...(p.top > 11 ? [10.28] : [])].forEach((y, f) => add(op(u, w, y, y + 1.68, (big ? CELL.wide : CELL.single) + v(f))));
        } else if (W.L > 2.2) {
          const doors = s[6], stops = [-1.6, ...doors, W.L + 1.6], clear = doors.length ? 1.95 : 1.2;
          for (let i = 0; i + 1 < stops.length; i++) {
            const a = stops[i] + (i ? 2.1 : 2.75), b = stops[i + 1] - (i + 2 < stops.length ? 2.1 : 2.75), n = Math.max(b - a < -.1 ? 0 : 1, Math.floor((b - a) / 1.95) + 1);
            for (let j = 0; j < n; j++) { const u = n === 1 ? (a + b) / 2 : a + (b - a) * j / (n - 1), big = !doors.length && j % 3 === 1, w = big ? 1.55 : 1; add(op(u, w, .95, 2.5, (big ? CELL.wide : CELL.single) + (hash(u, W.x, 2) > .6))); add(op(u, w, 3.55, 5, (big ? CELL.wide : CELL.single) + (hash(u, W.z, 4) > .6))); }
          }
          for (const u of doors) {
            ops.push(op(u - .57, .94, .16, 2.25, CELL.door, false), op(u + .57, .94, .16, 2.25, CELL.door, false));
            surround(W, u, 2.08, .16, 2.25, { post: .2, lintel: .36, out: .09, mids: [[u - .1, u + .1]] }); disc(W, u, 4.3, .42, false);
          }
        }
        // the bay's own front replaces the wall behind it
        const gaps = bays.filter((b) => !b.corner && b.F.n[0] * W.n[0] + b.F.n[1] * W.n[1] > .9).map((b) => ({ u: (b.F.x - W.x) * W.d[0] + (b.F.z - W.z) * W.d[1], o: (b.F.x - W.x) * W.n[0] + (b.F.z - W.z) * W.n[1], w: b.w })).filter((q) => Math.abs(q.o) < .6 && q.u > -.1 && q.u < W.L).map((q) => ({ u0: q.u + .06, u1: q.u + q.w - .06, y0, y1, gap: 1 }));
        ops.push(...gaps);
        wall(W, y0, y1, ops, { top: y1, shade: tall && from === 0 ? 1.95 : 0 });
        strip("brick", W, 0, W.L, y1 - .32, y1 - .22, .035, [.8, .77, .74], false);
        if (tall && from === 0) bands(W, 0, W.L, .25, 1.9, ops, { step: .36, h: .19, out: .08 });
        // banded corners, only at outside corners (where no other wall of the building stands in front)
        if (tall && W.L > 3) for (const e of [0, 1]) {
          const me = at(W, e ? W.L : 0, 0), nb = p.walls.map((q) => frame(...q)).find((q) => { const a = at(q, e ? 0 : q.L, 0); return Math.hypot(a[0] - me[0], a[2] - me[2]) < .06; });
          if (!nb || (nb.n[0] * W.d[0] + nb.n[1] * W.d[1]) * (e ? 1 : -1) < .5) continue;
          bands(W, e ? W.L - .62 : 0, e ? W.L : .62, Math.max(from ? from + .3 : 0, 2.2), y1 - .5, ops, { step: .4, h: .2, ends: false });
        }
        // small repairs: a patch of cleaner brick between two windows, 2 cm proud
        if (W.L > 9 && hash(W.x, W.z, 9) > .35) {
          const g = ops.filter((o) => o.y0 > 2 && o.y0 < 6).sort((a, b) => a.u0 - b.u0), k = 1 + ((hash(W.z, W.x, 5) * (g.length - 2)) | 0), a = g[k], b = g[k + 1];
          if (a && b && b.u0 - a.u1 > .7 && b.u0 - a.u1 < 3 && a.y0 === b.y0) { const c = [1, .93, .87], h = .5 + hash(W.x, 1, 2) * .6; strip("brick", W, a.u1 + .12, b.u0 - .12, a.y0 + .1, a.y0 + .1 + h, .022, c); }
        }
      });
    }
    // stair boxes that stand back from the walls
    for (const [x, z, w, d] of BOXES[name] || []) {
      const P = (a, b) => [x + SKEW[0] * a - SKEW[1] * b, z + SKEW[1] * a + SKEW[0] * b], r = [P(-w / 2, d / 2), P(w / 2, d / 2), P(w / 2, -d / 2), P(-w / 2, -d / 2)];
      const walls = r.map((q, i) => [...q, ...r[(i + 1) % 4]]);
      walls.forEach((s, i) => { const W = frame(...s); wall(W, 9.7, STAIR, i === 1 ? [op(W.L / 2, .9, 9.95, 11.9, CELL.door, false)] : [], { top: STAIR }); });
      coping(walls, STAIR - .12, .12, "brick", "stone", [.7, .7, .7]); flat("roofWhite", [r.flat()], STAIR - .1, 24);
    }
    // small vents and hoods on the roofs
    for (const p of parts) {
      let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (let i = 0; i < p.ring.length; i += 2) { a = Math.min(a, p.ring[i]); b = Math.max(b, p.ring[i]); c = Math.min(c, p.ring[i + 1]); d = Math.max(d, p.ring[i + 1]); }
      const inside = (x, z) => { let k = false; for (let i = 0, j = p.ring.length - 2; i < p.ring.length; j = i, i += 2) { const [x1, z1, x2, z2] = [p.ring[i], p.ring[i + 1], p.ring[j], p.ring[j + 1]]; if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) k = !k; } return k; };
      const n = Math.round((b - a) * (d - c) / 60);
      for (let i = 0; i < n; i++) {
        const x = a + R() * (b - a), z = c + R() * (d - c), t = R();
        if (![[1.4, 0], [-1.4, 0], [0, 1.4], [0, -1.4]].every(([e, f]) => inside(x + e, z + f)) || bays.some((q) => Math.hypot(q.F.x - x, q.F.z - z) < 7) || (BOXES[name] || []).some((q) => Math.hypot(q[0] - x, q[1] - z) < 4.5)) continue;
        if (t < .5) { box("zinc", x, z, .3, .3, p.top, p.top + .45, SKEW, [.85, .85, .85]); box("zinc", x, z, .4, .4, p.top + .45, p.top + .53, SKEW, null, "tbfklr"); }
        else if (t < .8) box("zinc", x, z, .07, .07, p.top, p.top + .7, SKEW, [.6, .6, .6]);
        else { box("conc", x, z, .55, .55, p.top, p.top + .25, SKEW, [.8, .8, .8]); box("zinc", x, z, .48, .48, p.top + .25, p.top + .36, SKEW, [.5, .52, .55]); }
      }
    }
  }
  // walkways with railings on the roof, as the 2026 aerials show
  for (const [x0, z0, x1, z1] of [[58, -230.9, 72.6, -231.3], [72.5, -230.2, 72.3, -222], [69.2, -221, 69, -216.2], [72.8, -204.6, 73, -191.4], [72, -190.1, 57.5, -189.8]]) {
    const L = Math.hypot(x1 - x0, z1 - z0), d = [(x1 - x0) / L, (z1 - z0) / L], n = [-d[1] * .55, d[0] * .55];
    box("zinc", (x0 + x1) / 2, (z0 + z1) / 2, L / 2, .5, 9.71, 9.8, d, [.52, .55, .58]);
    for (const k of [1, -1]) railing([x0 + n[0] * k, z0 + n[1] * k], [x1 + n[0] * k, z1 + n[1] * k], 9.72, 1.15, 1.5, false);
  }

  /* ---- Water's Edge Apartments ---- */
  const turn = (cx, cz) => (x, z) => [cx + (x - cx) * .9997 + (z - cz) * .0225, cz - (x - cx) * .0225 + (z - cz) * .9997];
  const RT = turn(-55.95, -88.25), R5 = turn(61, -145);
  const frames = { 2: [], 4: [] }, fans = [];
  /* A window frame of real bars goes in front of the glass: kept as an instance. */
  const hang = (W, u, y, n) => { const p = at(W, u, y, -.09); frames[n].push([p[0], p[1], p[2], Math.atan2(-W.d[1], W.d[0]), 1, 1, 1]); };
  const FLOOR = 2.65, F1 = 2.9, WH = 1.35, WW = { 2: 1.5, 4: 3.1 };
  const COLS = [[2, 2], [6.9, 4], [12.9, 4], [19.3, 4], [23.9, 2], [28.9, 4], [33.6, 2], [38.7, 4], [44.6, 4], [50.9, 4], [55.5, 2]];
  const PALE = [.92, .69, .6];
  for (const p of BUILDINGS.tower) {
    flat("roofWhite", [p.ring], p.top, 24); coping(p.walls, p.top, p.top < 22 ? .45 : .3, "brickRed", "stone", [.95, .93, .9]);
    for (const s of p.walls) {
      const W = frame(...s), from = s[4], y1 = p.top + (p.top < 22 ? .45 : .3), ops = [], hung = [], long = Math.abs(W.n[0]) > .9, west = W.n[0] < 0, grilles = [];
      // distance along the whole facade, from its left end as seen from outside
      const u0 = long ? (west ? W.z + 116.85 : -59.65 - W.z) : 0;
      if (long && from === 0 && W.L > 5) {
        COLS.forEach(([c, n], i) => {
          const u = c - u0; if (u < 1 || u > W.L - 1) return;
          for (let k = 0; k < 7; k++) { const y = F1 + .9 + k * FLOOR; ops.push({ ...op(u, WW[n], y, y + WH, CELL.plain) }); hung.push([u, y, n]); if (n === 4) grilles.push([u + (i < 5 ? 1 : -1) * 2.02, y + .02]); }
          if (!west && ![0, 4, 5, 6].includes(i)) { ops.push(op(u, WW[n], 1.0, 1.0 + WH, CELL.plain)); hung.push([u, 1, n]); }
        });
        if (west) for (let i = 0; i < 12; i++) { const u = 6.2 + i * 3.98; ops.push(op(u, 3.3, i === 5 ? .06 : .5, 2.5, i === 5 ? CELL.store : CELL.new2, false)); }
        else for (const z of [-99.5, -92, -83.5, -76.5]) { const u = -59.65 - z - u0; if (u > 1 && u < W.L - 1) ops.push(op(u, z === -92 || z === -83.5 ? 2.2 : 1.1, .06, 2.4, z === -92 || z === -83.5 ? CELL.store : CELL.door, false)); }
      }
      // the raised middle part: a low clerestory to the river, small windows on the lot side
      if (p.top === 24.5 && !west && long) for (const u of [4.5, 6.6, 15, 17.1, 21.5]) { ops.push(op(u, 1.5, 22.6, 23.7, CELL.plain)); }
      if (p.top === 24.5 && west) for (let u = 1.6; u < W.L - 1; u += 2.1) ops.push(op(u, 1.6, 23.25, 23.85, CELL.plain, false));
      if (p.top === 29.4 && west) ops.push(op(2.6, .8, 28.1, 28.5, CELL.louver, false), op(4.4, .8, 28.1, 28.5, CELL.louver, false));
      if (p.top === 29.4 && W.n[1] < -.9) ops.push(op(2.6, 1, 24.62, 26.6, CELL.door, false));
      const shaft = p.top === 24.3 && from === 0 && W.L > 2 && !long;
      if (shaft && W.n[1] > 0) ops.push(op(W.L / 2, 1.1, .06, 2.2, CELL.door, false));
      wall(W, from || -.3, y1, ops, { mat: "brickRed", top: y1, aged: .7 });
      for (const [u, y, n] of hung) {
        hang(W, u, y, n); const k = hash(u + W.x, y, W.z);                          // shades, drawn part way in some panes
        const lite = WW[n] / n; for (let i = 0; i < n; i++) if (hash(k * 9, i, 3) > .62) { const a = u - WW[n] / 2 + i * lite, h = WH * (.3 + .5 * hash(i, k, 8)); quad("stone", at(W, a + .04, y + WH - h, -.125), at(W, a + lite - .04, y + WH - h, -.125), at(W, a + lite - .04, y + WH - .03, -.125), at(W, a + .04, y + WH - .03, -.125), W.N, rect(0, 0, 1, 1), [.78, .78, .74]); }
      }
      for (const [u, y] of grilles) { const m = at(W, u, 0, .012); box("metal", m[0], m[2], .28, .022, y, y + .3, W.d, [1.9, 1.75, 1.7], "tbflr"); }
      // a thin pale line at each floor
      for (let k = 0; k < 8; k++) { const y = F1 + k * FLOOR + .1; if (y > from + .3 && y < y1 - .3) strip("stone", W, 0, W.L, y, y + .07, .024, PALE, true); }
      if (from === 0 && !shaft) strip("brickRed", W, 0, W.L, 0, .22, .04, [.7, .66, .64], false, "t");
    }
  }
  // the long canopy over the river-side base, its slim posts, and the lot-side entrance canopy
  const tb = (m, x0, z0, x1, z1, y0, y1, col, f) => { const [cx, cz] = RT((x0 + x1) / 2, (z0 + z1) / 2); box(m, cx, cz, (x1 - x0) / 2, (z1 - z0) / 2, y0, y1, SKEW, col, f); };
  tb("stone", -64.75, -112.5, -62.72, -64.8, 2.62, 2.92, [1, .97, .92]); tb("brickRed", -64.8, -112.55, -64.72, -64.75, 2.66, 2.84, [1.05, 1, 1], "bflrk");
  for (let i = 0; i < 13; i++) tb("metal", -64.5, -112 + i * 3.92, -64.4, -111.9 + i * 3.92, 0, 2.62, null, "fklr");
  tb("stone", -49.18, -97.5, -46.6, -82, 2.62, 2.9, [1, .97, .92]); for (const z of [-97, -92.2, -87.2, -82.6]) tb("metal", -46.85, z, -46.7, z + .15, 0, 2.62, null, "fklr");
  tb("stone", -56.5, -59.32, -54.9, -58.3, 2.45, 2.6, null);                      // over the south door
  // roof: a low curb down the middle, stains round the drains, fans and vents
  for (const [a, b] of [[-112.1, -102.4], [-76.1, -66.5]]) tb("brickRed", -56.15, a, -55.85, b, 21.7, 22.2, [.6, .55, .52]);
  for (const [x, z, a, b, y] of [[-59.5, -108, 1.7, 2.3, T(0)], [-52.3, -109, 1.5, 1.9, T(0)], [-59.7, -84, .9, 3.4, T(0)], [-52.5, -70.5, 1.6, 2.4, T(0)], [-59.3, -70, 1.4, 2, T(0)], [-53.5, -98.5, 1.8, 1.5, T(1)], [-53.7, -80, 1.7, 2, T(1)], [-54.5, -89.7, 1.2, 1.4, T(2)]]) stain(x, z, a, b, y, RT);
  function T(i) { return [21.7, 24.5, 29.4][i]; }
  /* A worn patch in the roof coating: an uneven flat shape just above it, one tone at the rim and a darker one inside. */
  function stain(x, z, a, b, y, Rt) {
    for (const [f, h, c] of [[1, .02, [.93, .915, .885]], [.72, .04, [.86, .835, .8]], [.42, .06, [.77, .74, .7]]]) { const r = []; for (let i = 0; i < 28; i++) { const t = i / 28 * Math.PI * 2, k = f * (.55 + .75 * noise(x + Math.cos(t) * 2.1, z + f, Math.sin(t) * 2.1)); r.push(...Rt(x + Math.cos(t) * a * k, z + Math.sin(t) * b * k)); } flat("roofWhite", [r], y + h, 24, c); }
  }
  for (const [x, z, y, s] of [[-55.6, -91.6, 29.4, 1], [-53.3, -91.4, 29.4, 1], [-60.8, -104, 21.7, .9], [-60.5, -95, 21.7, .9], [-60.7, -80, 21.7, .9], [-60.6, -73, 21.7, .8], [-51.4, -106.5, 21.7, .8], [-51.2, -73.5, 21.7, .8], [-51.6, -101, 24.5, .8], [-51.3, -79, 24.5, .8]]) { const q = RT(x, z); fans.push([q[0], y, q[1], 0, s, s, s]); }

  // S-03's roofs: fans, and the grime the aerials show beside them
  for (const [x, z, y, s] of [[76.8, -212.2, 12.35, .8], [74.6, -209, 12.35, .7], [70.6, -193.5, 9.65, .7], [62, -227, 9.65, .7], [53, -235, 9.65, .7], [54.5, -185, 9.65, .7], [70, -225.5, 9.65, .7], [60.5, -193.6, 9.65, .7]]) fans.push([x, y, z, 0, s, s, s]);
  for (const [x, z, a, b, y] of [[76, -211.4, 2, 1.8, 12.35], [52.6, -234.8, 1.6, 1.2, 9.65], [54, -185.6, 1.8, 1.3, 9.65], [69.6, -203, 1.4, 2.2, 9.65], [61, -226.6, 2.4, 1.1, 9.65]]) stain(x, z, a, b, y, (p, q) => [p, q]);

  /* ---- S-101, the five-story building of 2019 ---- */
  const LV = (i) => 3.4 + 2.95 * i, wide = (u) => [u, 2.05], one = (u) => [u, 1.08];
  /* Window columns read from the photos, for the walls they show; other walls get an even spacing. */
  const known = (W, top, from) => {
    const [nx, nz] = W.n, is = (L) => Math.abs(W.L - L) < .7;
    if (nx > .9 && is(33) && top > 18) return [wide(2.6), one(6.3), one(8.1), one(9.8), one(11.5), wide(14.3), wide(18.9), one(21.9), one(23.7), one(25.5), one(27.3), wide(30.4)];
    if (nx > .9 && top > 18) return [wide(2.2), one(5.8)];
    if (nx < -.9 && is(23.7)) return [wide(2), one(5), one(6.9), one(9), one(10.9), one(12.8), one(14.7), one(16.8), one(18.7), wide(21.7)];
    if (nx < -.9 && is(8.8)) return [one(1.8), one(4.4), one(7)];
    if (nz > .9 && is(21.4)) return [wide(2), one(4.9), one(7.7), one(11.3), one(12.9), one(16.2), one(19.3)];
    if (nx > .9 && is(7.2)) return [wide(2), one(5.2)];
    if (nx < -.9 && is(7.2)) return [one(2.1), wide(5.1)];
    if (nx < -.9 && is(7.5)) return [one(1.9), wide(5)];
    if (nx > .9 && is(8.4)) return [one(1.8), one(4), one(6.2)];
    if (nz < -.9 && is(15.2)) return [wide(2.2), one(5.6), one(8.2), one(10.8), wide(13.3)];
    return columns(W.L, [], 2.7, 1.2).map(([u]) => one(u));
  };
  for (const p of BUILDINGS["S-101"]) {
    flat("newroof", [p.ring], p.top, 24); coping(p.walls, p.top, .35, "brickNew", "stone", [.95, .95, .95]);
    for (const s of p.walls) {
      const W = frame(...s), from = s[4], y1 = p.top + .35, ops = [], door = W.n[0] < -.9 && p.top > 18 && from === 0, south = W.n[1] > .9 && W.L > 20;
      if (W.L > 2.2 && p.top > 5 && p.top < 20) for (const [u, w] of known(W, p.top, from)) for (let i = 0; i < 5; i++) {
        const y = LV(i); if (y < from - .1 || y + 2.9 > p.top + .1) continue;
        ops.push(op(u, w, y + .78, y + 2.45, (w > 2 ? CELL.new2 : CELL.new1) + (hash(u + W.x, i, W.z) > .68 ? 1 : 0)));
      }
      if (from === 0 && !south && !door && W.L > 4) for (const [u] of columns(W.L, [], W.L > 20 ? 3 : 2.5, 1.6)) ops.push(op(u, 1.25, .95, 2.05, CELL.screen, false));
      if (door) { ops.push(op(W.L / 2, 1.7, .06, 2.5, CELL.store, false), op(1.8, 1, 1.2, 2.2, CELL.new1), op(7, 1, 1.2, 2.2, CELL.new1)); surround(W, W.L / 2, 1.7, .06, 2.5, { post: .42, lintel: .55, out: .16, step: false }); }
      if (south) ops.push(op(4.9, 3.3, .04, 3.85, CELL.garage, false), op(14.3, 4.8, .04, 2.6, CELL.garage, false), op(18.2, 1.05, .06, 2.3, CELL.door, false));
      wall(W, from || -.3, y1, ops, { mat: "brickNew", aged: 0, deep: .2, shade: from === 0 ? 3.3 : 0 });
      const keep = door ? [...ops, op(W.L / 2, 2.9, 0, 3.2, 0)] : ops;
      if (from === 0) bands(W, 0, W.L, .25, 3.2, keep, { mat: "brickNew", aged: 0, step: .42, h: .21 });
      if (door) bands(W, 0, W.L, 3.5, y1 - .6, ops, { mat: "brickNew", aged: 0, step: .59, h: .25 });
      if (p.top > 5) strip("brickNew", W, 0, W.L, y1 - .36, y1 - .2, .04, [.86, .84, .82], false);
    }
  }
  // planted roofs, each with a pale edge
  for (const [y, rings] of GREEN) {
    flat("sedum", rings, y + .12, 9);
    for (const r of rings) for (let i = 0; i < r.length; i += 2) { const a = [r[i], r[i + 1]], j = (i + 2) % r.length, b = [r[j], r[j + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L > .05) box("stone", (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, L / 2 + .05, .05, y + .01, y + .16, [(b[0] - a[0]) / L, (b[1] - a[1]) / L], [1.05, 1.07, 1.08], "tfk"); }
  }
  // rooftop equipment: stair head, condensers in rows, ducts and pipes
  const rb = (m, x, z, w, d, y0, y1, col, f) => { const q = R5(x, z); box(m, q[0], q[1], w / 2, d / 2, y0, y1, SKEW, col, f); }, cond = [];
  rb("zinc", 61.6, -149.6, 4.6, 2.3, 18.1, 20.9, [.93, .92, .97]); rb("metal", 61.6, -148.42, 1, .05, 18.2, 20.2, null, "tflr"); rb("zinc", 61.6, -149.6, 4.8, 2.5, 20.9, 20.98, [.8, .8, .82]);
  for (const [x, a, b] of [[60.3, -162, -152.5], [62.2, -162, -152.5], [60.5, -146, -136], [62.3, -146, -136], [65, -145.5, -136], [58.3, -141.6, -137.5]]) for (let z = a; z < b; z += 1.45) cond.push([...R5(x, z), 18.1]);
  for (let x = 54.2; x < 64.5; x += 1.45) cond.push([...R5(x, -121.9), 15.2]);
  for (let x = 54.6; x < 58; x += 1.45) cond.push([...R5(x, -167.2), 12.3]);
  for (const [x, z] of [[48.9, -130.5], [48.9, -128.6], [48.9, -126.7], [50.6, -130.5], [50.6, -128.6], [50.6, -126.7]]) cond.push([...R5(x, z), 18.1]);
  for (const [x, z, w, d, h] of [[57.6, -157.6, 2.6, 1.1, 1], [64, -158, 1.1, 4.6, .9], [58.6, -145, 1, 2.4, 1.1], [63.6, -131.6, 3.2, 1.2, 1.2], [57, -139.4, 1.2, 1.2, .8]]) { rb("zinc", x, z, w, d, 18.32, 18.32 + h, [.9, .91, .93]); rb("metal", x, z, w - .2, d - .2, 18.1, 18.32, null, "fklr"); }
  for (const [x, z, w, d] of [[61.25, -157, .22, 9.6], [61.4, -141, .22, 9.6], [63.7, -141, .22, 9]]) rb("zinc", x, z, w, d, 18.2, 18.36, [.75, .77, .8]);

  /* ---- grounds ---- */
  for (const r of GROUND.lawn) flat("lawn", r, .05, 22);
  for (const r of GROUND.walk) flat("conc", r, .1, TILE);
  for (const r of GROUND.court) flat("paver", r, .09, 6);
  for (const r of GROUND.bed) flat("soil", r, .08, 5);
  if (parking) {
    for (const r of GROUND.lots) flat("asphalt", r, .13, 18);
    const line = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0); box("stone", (x0 + x1) / 2, (z0 + z1) / 2, L / 2, .05, .13, .15, [(x1 - x0) / L, (z1 - z0) / L], [1, 1, 1], "t"); };
    for (let z = -79; z < -45; z += 2.62) { line(-44.4, z, -39.8, z); line(-31.2, z, -26.8, z); }
    for (let x = -44; x < -40; x += .8) line(x, -81, x + .5, -79.3);
    box("conc", -29, -61.6, 1.9, 1.5, .1, .28, [1, 0], [.95, .94, .92]);
  }
  // the brick-walled yard beside the walk: a generator and a refuse box in two cells
  for (const [x, z, a, b] of [[-41, -94, 2.6, .12], [-41, -90.5, 2.36, .12], [-41, -87, 2.6, .12], [-43.48, -90.5, .12, 3.38], [-38.52, -90.5, .12, 3.38]]) { box("brickRed", x, z, a, b, 0, 2.3, [1, 0], [.92, .9, .88], "fklr"); box("stone", x, z, a + .04, b + .04, 2.3, 2.4, [1, 0], [1, .98, .95]); }
  box("zinc", -41, -92.2, 1.6, .75, .1, 1.7, [1, 0], [.86, .88, .84]); box("metal", -40.2, -92.2, .08, .08, 1.7, 2.2); box("metal", -41.4, -88.7, 1, .8, .1, 1.45, [1, 0], [1.6, 2.1, 1.7]);
  // the octagonal shelter: brick floor (in the ground), eight posts, a low roof
  { const cx = -35.8, cz = -105, P = (r, i, y) => [cx + r * Math.cos((i + .5) * Math.PI / 4), y, cz + r * Math.sin((i + .5) * Math.PI / 4)];
    for (let i = 0; i < 8; i++) {
      const a = P(3.3, i, 2.55), b = P(3.3, i + 1, 2.55), c = [cx, 3.35, cz], m = (i + 1) * Math.PI / 4, N = [.24 * Math.cos(m), .97, .24 * Math.sin(m)], g = bin("stone"), k = g.p.length / 3, s = .8 + .1 * Math.cos(m - 2);
      g.p.push(...a, ...c, ...b); g.n.push(...N, ...N, ...N); g.t.push(0, 0, 1, 1, 1, 0); g.c.push(...[0, 0, 0].flatMap(() => [s, s * .84, s * .78])); g.i.push(k, k + 1, k + 2);
      const d = [a[0], 2.37, a[2]], e = [b[0], 2.37, b[2]], O = [Math.cos(m), 0, Math.sin(m)]; quad("stone", e, d, a, b, O, rect(0, 0, 1, 1), [.95, .9, .82]); quad("stone", d, e, [cx, 2.4, cz], [cx, 2.4, cz], [0, -1, 0], rect(0, 0, 1, 1), [.5, .46, .42]);
      const q = P(2.95, i, 0); box("metal", q[0], q[2], .06, .06, 0, 2.45, [1, 0], null, "fklr");
    } }
  // the flagpole on the river-side lawn, and brick edging round the round garden
  box("zinc", -76.8, -80.5, .06, .06, 0, 11, [1, 0], [1, 1, 1], "fklrt");
  for (let i = 0; i < 28; i++) { const t = (i + .5) / 28 * Math.PI * 2; box("brickRed", -60.3 + 3.5 * Math.cos(t), -49.2 + 3.5 * Math.sin(t), .4, .1, 0, .42, [-Math.sin(t), Math.cos(t)], [.95, .9, .86], "tfk"); }

  /* ---- materials and meshes ---- */
  const tex = (w, h, d, r) => paint(THREE, w, h, d, r);
  const speck = (base, dark, light, seed, n = 9000) => (g, W, H) => { const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, W, H); blotch(g, W, H, r, 60, dark, 30, 150); blotch(g, W, H, r, 40, light, 30, 150); for (let i = 0; i < n; i++) { g.fillStyle = r() > .5 ? "rgba(255,255,255,.10)" : "rgba(0,0,0,.12)"; g.fillRect(r() * W, r() * H, 2, 2); } };
  /* S-101's stripes: every fourth pair of courses a shade darker. */
  const striped = (draw) => (g, W, H) => { draw(g, W, H); g.fillStyle = "rgba(52,20,16,.2)"; for (let j = 0; j < 64; j += 8) g.fillRect(0, j * H / 64, W, 3 * H / 64); };
  const M = {
    brick: std({ map: tex(1024, 1024, brickPaint([[172, 124, 98], [158, 110, 88], [182, 136, 108], [144, 98, 80], [168, 126, 108], [134, 94, 78], [188, 142, 114]], "#a3937f", 11, 16)) }),
    brickNew: std({ map: tex(1024, 1024, striped(brickPaint([[172, 112, 92], [152, 94, 78], [186, 132, 110], [134, 84, 72], [178, 118, 98], [158, 110, 96], [192, 144, 122]], "#a89687", 12, 14))) }),
    brickRed: std({ map: tex(1024, 1024, brickPaint([[178, 84, 66], [168, 76, 60], [186, 92, 73], [160, 72, 58], [174, 86, 70]], "#a56a58", 14, 10)) }),
    stone: std({ color: 0xd9d0be }), metal: std({ color: 0x2b2a2a, roughness: .7 }), zinc: std({ color: 0xb9bcbd, roughness: .7, metalness: .1 }),
    glass: std({ map: tex(1024, 1024, atlas, false), roughness: .6 }),
    roofWhite: std({ map: tex(1024, 1024, speck("#dcdad4", ["150,142,130,.26", "176,168,154,.3"], ["244,243,240,.5", "232,230,224,.4"], 21)) }),
    newroof: std({ color: 0xd3d2ce }),
    sedum: std({ map: tex(512, 512, speck("#4d5a37", ["44,46,30,.5", "74,56,40,.4"], ["104,116,62,.4", "120,104,64,.28"], 26, 16000)) }),
    soil: std({ map: tex(512, 512, speck("#5a4636", ["52,38,28,.4"], ["116,94,72,.3"], 27, 9000)) }),
    lawn: std({ map: tex(1024, 1024, speck("#6f8a4c", ["70,96,48,.42", "88,104,56,.4"], ["146,156,92,.32", "126,148,82,.35"], 22, 26000)) }),
    conc: std({ map: tex(512, 512, (g, W, H) => { speck("#c9c5bb", ["150,144,132,.25"], ["225,222,212,.3"], 23, 3000)(g, W, H); g.strokeStyle = "rgba(110,104,94,.55)"; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(i * W / 3, 0); g.lineTo(i * W / 3, H); g.moveTo(0, i * H / 3); g.lineTo(W, i * H / 3); g.stroke(); } }) }),
    paver: std({ map: tex(512, 512, (g, W, H) => { const r = rng(24); g.fillStyle = "#8a6f62"; g.fillRect(0, 0, W, H); for (let j = 0; j < 20; j++) for (let i = 0; i < 10; i++) { const v = 150 + r() * 34; g.fillStyle = `rgb(${v | 0},${v * .77 | 0},${v * .67 | 0})`; g.fillRect((i + (j % 2) / 2) * W / 10 + 1, j * H / 20 + 1, W / 10 - 2, H / 20 - 2); if (i === 9 && j % 2) g.fillRect(-W / 20 + 1, j * H / 20 + 1, W / 10 - 2, H / 20 - 2); } }) }),
    asphalt: std({ map: tex(512, 512, speck("#5d5d5d", ["70,70,70,.3"], ["115,114,110,.25"], 25, 8000)) }),
  };
  for (const [name, b] of Object.entries(bins)) {
    const g = new THREE.BufferGeometry(), a = (k, v, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    a("position", b.p, 3); a("normal", b.n, 3); a("uv", b.t, 2); a("color", b.c, 3); g.setIndex(b.i);
    const m = new THREE.Mesh(g, M[name]); m.name = name; m.castShadow = !["lawn", "conc", "paver", "asphalt"].includes(name); m.receiveShadow = true; M[name].name = name; root.add(m);
  }

  /* ---- windows, trees, shrubs, fence, benches and lamps: one shape each, repeated ---- */
  const leaf = std({ map: tex(256, 256, (g, W, H) => { const r = rng(31); g.fillStyle = "#c4ccb4"; g.fillRect(0, 0, W, H); for (let i = 0; i < 1500; i++) { const v = r(); g.fillStyle = v > .5 ? "rgba(255,255,225,.5)" : "rgba(40,62,28,.42)"; g.beginPath(); g.ellipse(r() * W, r() * H, 3 + r() * 5, 2 + r() * 3, r() * 3, 0, 7); g.fill(); } }), roughness: 1 }), bark = std({ color: 0x5c4c3f, roughness: 1, vertexColors: false }); leaf.name = "leaf"; bark.name = "bark";
  /* A crown: rounded lumps, bumpy, lighter on top. */
  function crown(lumps, seed, detail = 1) {
    const p = [], n = [], c = [], t = [];
    for (const [x, y, z, r] of lumps) {
      const g = new THREE.IcosahedronGeometry(1, detail), q = g.attributes.position;
      for (let i = 0; i < q.count; i++) { const a = q.getX(i), b = q.getY(i), d = q.getZ(i), k = r * (.7 + .55 * noise(a * 2.6 + seed, b * 2.6 + x * 3, d * 2.6 + z * 3)); p.push(x + a * k, y + b * k * .86, z + d * k); n.push(a, b, d); t.push(g.attributes.uv.getX(i) * 5, g.attributes.uv.getY(i) * 3); const s = .5 + .32 * (y + b * k + .6) / 1.6 + .2 * hash(a + x, b, d); c.push(s * .42, s * .56, s * .25); }
    }
    const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); o.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); o.setAttribute("uv", new THREE.Float32BufferAttribute(t, 2)); o.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); return o;
  }
  const m4 = new THREE.Matrix4(), qt = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), V = (x, y, z) => new THREE.Vector3(x, y, z);
  function many(geo, mat, list, name) {                                              // list: [x, y, z, turn, sx, sy, sz, tint]
    if (!list.length) return; const im = new THREE.InstancedMesh(geo, mat, list.length); im.name = name; im.castShadow = im.receiveShadow = true;
    list.forEach(([x, y, z, r, a, b, c, t], i) => { im.setMatrixAt(i, m4.compose(V(x, y, z), qt.setFromAxisAngle(up, r), V(a, b, c))); if (t) im.setColorAt(i, new THREE.Color(...t)); });
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere?.(); root.add(im);
  }
  /* Several boxes as one shape: [x0, x1, y0, y1, z0, z1, faces]; faces: front, back, right, left, top (all when left out). */
  function boxes(list) {
    const p = [], n = [], ix = [];
    for (const [a, b, c, d, e, f, faces = "fkrlt"] of list) for (const [q, N] of [[[a, c, f, b, c, f, b, d, f, a, d, f], [0, 0, 1]], [[b, c, e, a, c, e, a, d, e, b, d, e], [0, 0, -1]], [[b, c, f, b, c, e, b, d, e, b, d, f], [1, 0, 0]], [[a, c, e, a, c, f, a, d, f, a, d, e], [-1, 0, 0]], [[a, d, f, b, d, f, b, d, e, a, d, e], [0, 1, 0]]].filter((_, i) => faces.includes("fkrlt"[i]))) { const k = p.length / 3; p.push(...q); for (let i = 0; i < 4; i++) n.push(...N); ix.push(k, k + 1, k + 2, k, k + 2, k + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); return g;
  }
  const plain = (name, color) => { const m = std({ color, roughness: .8, vertexColors: false }); m.name = name; return m; };
  const white = plain("window-white", 0xe4e2da), dark = plain("lamp", 0x2b2a2a), pale = plain("equipment", 0xb4b8ba);
  /* A white frame with n panes side by side and a middle rail. */
  const sash = (n) => { const w = WW[n] / 2 - .006, h = WH - .006, l = [[-w, w, .006, .08, -.03, .04, "ft"], [-w, w, h - .07, h, -.03, .04, "f"], [-w, w, .62, .67, -.03, .015, "ft"]]; for (let i = 0; i <= n; i++) { const c = -w + 2 * w * i / n, t = i % n ? .04 : .07; l.push([Math.max(-w, c - t), Math.min(w, c + t), .08, h - .07, -.03, .03, i === 0 ? "fr" : i === n ? "fl" : "frl"]); } return boxes(l); };
  many(sash(2), white, frames[2], "windows-2"); many(sash(4), white, frames[4], "windows-4");
  many(boxes([[-.42, .42, .14, .95, -.42, .42], [-.36, .36, 0, .14, -.36, .36, "fkrl"]]), pale, cond.map(([x, z, y]) => [x, y, z, .0225, 1, 1, 1]), "condensers");
  const fan = new THREE.CylinderGeometry(.42, .34, .8, 12); fan.translate(0, .4, 0); many(fan, pale, fans, "roof-fans");
  const trees = [...TREES];
  if (parking) for (const [x, z] of [[-29.4, -61.6], [-28.6, -61.6]].slice(0, 1)) trees.push([x, z, 5.4]);
  for (let i = 0; i < 6; i++) trees.push([76.2 - i * -.12, -152 + i * 5.4, 4.6 + (i % 3) * .5]);                    // the young row along Damen
  for (const [x, z] of [[82.5, -225], [82, -200], [68, -100], [55, -84], [66, -72], [-70, -112], [-74, -96], [-34, -115], [-31, -97]]) if (!trees.some((t) => Math.hypot(t[0] - x, t[1] - z) < 5)) trees.push([x, z, 6]);
  const one_ = trees.map(([x, z, h, room = 9]) => { const t = .88 + .24 * hash(x, z, 1), w = h < 7 ? h * .3 : Math.min(5.4, h * .31, Math.max(2, room * .95)); return { x, z, h, w, r: hash(z, x, 2) * 6.3, c: [t * (.95 + .2 * hash(x, z, 3)), t, t * .95] }; });
  const A = crown([[0, .1, 0, .8], [.45, -.18, .3, .55], [-.42, -.12, -.35, .56]], 1), B = crown([[.1, .15, -.1, .72], [-.45, -.15, .3, .58], [.4, -.2, .32, .5]], 5);
  const small = crown([[.12, .1, 0, .78], [-.4, -.16, .18, .6]], 3);                // two lumps for the small trees
  const put = (f) => one_.filter((t, i) => (t.h < 9 ? 2 : i % 2) === f).map((t) => [t.x, t.h * .64, t.z, t.r, t.w, t.h * .37, t.w, t.c]);
  many(A, leaf, put(0), "crowns-a"); many(B, leaf, put(1), "crowns-b"); many(small, leaf, put(2), "crowns-small");
  const trunk = new THREE.CylinderGeometry(.55, 1, 1, 6, 1, true); trunk.translate(0, .5, 0);
  many(trunk, bark, one_.map((t) => [t.x, 0, t.z, t.r, .06 + t.h * .017, t.h * .6, .06 + t.h * .017]), "trunks");
  // shrubs: along the walls where there is lawn, a clipped hedge under the canopy, and the round garden
  const shrubs = [], within = (r, x, z) => { let k = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < (r[j] - r[i]) * (z - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) k = !k; return k; };
  const on = (g, x, z) => g.some(([o, ...h]) => within(o, x, z) && !h.some((q) => within(q, x, z)));
  const clear = (x, z) => [[.6, 0], [-.6, 0], [0, .6], [0, -.6]].every(([a, b]) => on(GROUND.lawn, x + a, z + b));
  const bush = (x, z, r, k, c = [.85 + .3 * k, 1, .9]) => shrubs.push([x, .2 + r * .4, z, k * 6, r, r * .85, r, c]);
  for (const [name, parts] of Object.entries(BUILDINGS)) for (const p of parts) for (const s of p.walls) { if (s[4] !== 0) continue; const W = frame(...s); if (W.L < 6) continue; for (let u = 1.2; u < W.L - 1; u += 2.4) { const k = hash(u + s[0], s[1], 6), q = at(W, u, 0, 1.1); if (k < (name === "S-101" ? .75 : .4) && clear(q[0], q[2]) && !(name === "S-101" && p.top > 18 && Math.abs(u - W.L / 2) < 2.6)) bush(q[0], q[2], .45 + k * .45, k); } }
  for (let z = -113; z < -64.6; z += 1.3) { const [x] = RT(-63.75, z); if (on(GROUND.bed, x, z)) bush(x, z, .74, hash(z, 1, 1), [.8, .95, .8]); }
  for (let z = -155; z < -134; z += 1.5) { const k = hash(z, 2, 2); if (on(GROUND.bed, 47.1, z)) bush(47.1, z, .55 + k * .3, k); }
  for (const [n, q, r] of [[14, 2.7, .42], [8, 1.5, .5], [1, 0, .75]]) for (let i = 0; i < n; i++) { const t = i / n * 6.283, k = hash(i, n, 4); bush(-60.3 + q * Math.cos(t), -49.2 + q * Math.sin(t), r, k, n === 8 ? [1.5, .9, 1] : [1, 1.05, .8]); }
  many(crown([[-.25, 0, 0, .85], [.45, -.1, .2, .65]], 9, 0), leaf, shrubs, "shrubs");
  // the black picket fence beside the drive and the lot, in 2.4 m panels
  const rail = [[-1.2, 1.2, 1.3, 1.34, -.02, .02], [-1.2, 1.2, .18, .22, -.02, .02], [-1.23, -1.17, 0, 1.55, -.03, .03]]; for (let i = 1; i < 14; i++) rail.push([-1.2 + i * .1715 - .011, -1.2 + i * .1715 + .011, .08, 1.45, -.009, .009, "fk"]);
  const fence = []; for (let i = 0; i < 7; i++) fence.push([-62.6 + i * 2.4, 0, -41.25, 0, 1, 1, 1]); for (let i = 0; i < 16; i++) fence.push([-26.3, 0, -81 + i * 2.4, 1.5708, 1, 1, 1]);
  many(boxes(rail), dark, fence, "fence");
  // benches round the garden, in the shelter, on the river-side patio and in the court
  const slab = new THREE.BoxGeometry(1, 1, 1), bench = [];
  const seats = [.785, 2.356, 3.927, 5.498].map((t) => [-60.3 + 5.75 * Math.cos(t), -49.2 + 5.75 * Math.sin(t), Math.PI / 2 - t]);
  for (const [x, z, r] of [...seats, [-35.8, -106.6, 0], [-73, -90.3, 0], [-69, -90.3, 0], [52.8, -221.4, 0], [54.4, -179.9, 0], [58.9, -206, 1.571]]) {
    const c = Math.cos(r), s = Math.sin(r); bench.push([x, .55, z, r, 1.7, .07, .46]); for (const k of [-.65, .65]) bench.push([x + c * k, .3, z - s * k, r, .07, .44, .4]);
  }
  many(slab, bark, bench, "benches");
  const lamps = [[-79, -118], [-67, -91.8], [-67, -59], [-44.2, -112], [-44.2, -84], [-66.5, -44.6], [47, -218], [59, -212.5], [47, -178.4], [80, -178.4], [47, -108.5], [77.8, -154.6]];
  const post = new THREE.CylinderGeometry(.05, .08, 1, 6, 1, true); post.translate(0, .5, 0);
  many(post, dark, lamps.map(([x, z]) => [x, 0, z, 0, 1, 4.6, 1]), "lamp-posts"); many(slab, dark, lamps.map(([x, z]) => [x, 4.62, z, 0, .5, .09, .2]), "lamp-heads");
  return root;
}
