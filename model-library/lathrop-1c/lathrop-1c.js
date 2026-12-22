// Lathrop Homes Phase 1C, Chicago: seven 1938 apartment buildings (S-01, S-02, S-04 to S-08) drawn as renovated, the new five-story
// building S-102 (2740 N Hoyne Ave, by bKL) drawn finished, their lawns, courts and walks, and the old powerhouse (2567 N Hoyne).
//
// Measured: the 1938 outlines and the powerhouse's (OpenStreetMap); roof heights 5.7, 9.8 and 12.5 m, stair boxes, the powerhouse's
//   roofs (5.3, 17 and 19.3 m) and the big trees' places and heights (2022 Cook County LiDAR, ISGS). S-102's outline is traced from PD 1315
//   exhibit 5, good to about 1 m, its floor levels, roof steps, window columns and heights from exhibits 5A-5D (Jan. 31, 2025).
// Assumed: window spacing, which bays have doors and balconies, brick patches, S-102's colors (like S-101 next door), the stack's height
//   (57 m, scaled from photos to about 3 m; LiDAR gives at least 52), planting, furniture and rooftop units. The full list and the sources are in lathrop-1c.md.
//
//   import { buildLathrop1c, LATHROP_1C_CENTRE } from "./lathrop-1c.js";
//   scene.add(buildLathrop1c({ THREE, origin: LATHROP_1C_CENTRE, parking: true, powerhouse: true }));
//
// Options: parking (the two new lots and their drives), powerhouse (with its smokestack). Local metres: x east, y up, z south.
// It needs a <canvas>: the brick, windows and ground are painted textures. Triangles and materials: see lathrop-1c.md.
import { BUILDINGS, OUTLINES, GROUND, TREES } from "./parts/plan.js";

export const LATHROP_1C_CENTRE = [-87.6793, 41.9300];
export const LATHROP_1C_BBOX = [-87.68056, 41.92835, -87.67832, 41.93222];
const KX = 111320 * Math.cos(LATHROP_1C_CENTRE[1] * Math.PI / 180), KY = 111070;
const shift = (o) => [(LATHROP_1C_CENTRE[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - LATHROP_1C_CENTRE[1]) * KY];
const S102 = [-33.2, -155.77, 1.7, -155.77, 1.7, -170.41, 12.7, -170.41, 12.7, -168.44, 17.9, -168.44, 17.9, -147.53, 25.8, -147.53, 25.8, -138.8, 19.8, -138.8, 19.8, -133.45, 12.1, -133.45, 12.1, -137.46, -23.5, -137.46, -23.5, -135, -33.2, -135, -33.2, -155.77];

const moved = (rings, origin) => { const [ox, oz] = shift(origin); return rings.map((r) => r.map((v, i) => +(v + (i % 2 ? oz : ox)).toFixed(2))); };
/* The ground the model draws, as closed rings [x, z, ...]: clears a city layer's trees and buildings. */
export function lathrop1cSite(origin = LATHROP_1C_CENTRE, { powerhouse = true } = {}) {
  return moved([...GROUND.site.map(([r]) => [...r, r[0], r[1]]), ...(powerhouse ? [PAD.flatMap(([u, v]) => ph(u, v)), ] : [])], origin);
}
/* The outlines of every building drawn, and of the three being replaced, so the map hides its own blocks for them. */
export function lathrop1cBuildingFootprints(origin = LATHROP_1C_CENTRE, { powerhouse = true } = {}) {
  return moved([...Object.entries(OUTLINES).filter(([k]) => powerhouse || k !== "Powerhouse").map(([, r]) => r), S102], origin);
}

/* ---- the powerhouse's own frame: u along its north wall (to the east-south-east), v along its west wall ---- */
const PA = [0.9540, 0.2998], PB = [-0.3094, 0.9509];
const ph = (u, v) => [50.1 + PA[0] * u + PB[0] * v, 135.5 + PA[1] * u + PB[1] * v];
const PAD = [[-2, -0.9], [29.5, -0.9], [29.5, 28], [-2, 28], [-2, -0.9]];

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
const CELL = { single: 0, singleBlind: 1, wide: 2, wideBlind: 3, base: 4, tall: 5, door: 6, store: 7, new1: 8, new1b: 9, new2: 10, new2b: 11, louver: 12, screen: 13, round: 14, garage: 15 };
function atlas(g) {
  const cell = (k) => [(k % 4) * 256, (k >> 2) * 256];
  /* Glass with a sky-to-room gradient, a frame and glazing bars. blind: how far a shade is drawn, 0 to 1. */
  const win = (k, cols, rows, { frame = 14, bar = 5, blind = 0, meet = 0, mull = 0, col = "#23211f", top = "#a9c0d4", bot = "#3d4c58" } = {}) => {
    const [x, y] = cell(k), q = g.createLinearGradient(x, y, x + 60, y + 256); q.addColorStop(0, top); q.addColorStop(.55, "#6f879a"); q.addColorStop(1, bot);
    g.fillStyle = q; g.fillRect(x, y, 256, 256);
    if (blind) { g.fillStyle = "rgba(214,205,186,.78)"; g.fillRect(x, y, 256, 256 * blind); g.fillStyle = "rgba(60,50,40,.5)"; g.fillRect(x, y + 256 * blind, 256, 4); }
    g.fillStyle = col; const w = 256 - 2 * frame;
    for (let i = 1; i < cols; i++) g.fillRect(x + frame + w * i / cols - bar / 2, y, bar, 256);
    for (let i = 1; i < rows; i++) g.fillRect(x, y + frame + w * i / rows - bar / 2, 256, bar);
    if (meet) g.fillRect(x, y + 256 * meet - 6, 256, 12); if (mull) g.fillRect(x + 128 - mull / 2, y, mull, 256);
    g.fillRect(x, y, 256, frame); g.fillRect(x, y + 256 - frame, 256, frame); g.fillRect(x, y, frame, 256); g.fillRect(x + 256 - frame, y, frame, 256);
    g.strokeStyle = "rgba(120,112,102,.6)"; g.lineWidth = 2; g.strokeRect(x + frame, y + frame, w, w);
  };
  win(0, 3, 4, { frame: 17, bar: 8, meet: .5 }); win(1, 3, 4, { frame: 17, bar: 8, meet: .5, blind: .45 });
  win(2, 4, 4, { frame: 12, bar: 6, meet: .5 }); win(3, 4, 4, { frame: 12, bar: 6, meet: .5, blind: .3 });
  win(4, 3, 2, { frame: 18, bar: 8, top: "#8296a5" }); win(5, 4, 8, { frame: 10, bar: 6 });
  const nc = "#2a2827";
  win(8, 3, 4, { frame: 16, bar: 8, meet: .5, col: nc }); win(9, 3, 4, { frame: 16, bar: 8, meet: .5, blind: .35, col: nc });
  win(10, 6, 4, { frame: 9, bar: 4, mull: 12, meet: .5, col: nc }); win(11, 6, 4, { frame: 9, bar: 4, mull: 12, meet: .5, blind: .5, col: nc });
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

export function buildLathrop1c({ THREE, origin = LATHROP_1C_CENTRE, parking = true, powerhouse = true } = {}) {
  const root = new THREE.Group(); root.name = "lathrop-1c";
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

  /* ---- the 1938 buildings ---- */
  /* Entrance bays, each with the stair box above it: a middle found in the LiDAR, the side it faces, width, depth and extras.
   * corner: a bay set at 45 degrees across an inside corner. balcony: over the door. flat: no stair box, stops above the parapet. */
  const D = .7071, N = [0, -1], S = [0, 1], E = [1, 0], Wt = [-1, 0];
  const BAYS = {
    "S-01": [{ c: [-66.1, -233.6], n: N }, { c: [-49.5, -230.8], n: E, balcony: 1 }, { c: [-86.1, -211.4], n: Wt, balcony: 1 }, { c: [-82.5, -179.4], n: S }, { c: [-82.5, -143.5], n: Wt },
      { c: [-46.55, -216.8], n: [D, -D], corner: 1, balcony: 1 }, { c: [-69.45, -176.35], n: [-D, D], corner: 1 }, { c: [-69.2, -149.45], n: [-D, -D], corner: 1 }],
    "S-02": [{ c: [-5.1, -234.6], n: N }, { c: [-21.4, -231.2], n: Wt, balcony: 1 }, { c: [15.4, -213.4], n: E, balcony: 1 }, { c: [-24.1, -217.35], n: [-D, -D], corner: 1, balcony: 1 }],
    "S-06": [{ c: [23.4, 105.5], n: E, balcony: 1 }, { c: [9, 126.8], n: S }, { c: [-7.1, 123], n: Wt, balcony: 1 }],
    "S-08": [{ c: [-3.4, -48.3], n: S, flat: 1, balcony: 1 }, { c: [-3.4, -56.6], n: N, flat: 1, balcony: 1 }],
  };
  /* Stair boxes and chimneys that stand back from the walls: x, z, width, depth. */
  const BOXES = { "S-01": [[-87, -230.3, 3.9, 5.2]], "S-02": [[16.6, -231.8, 3.9, 5.2]], "S-06": [[24.1, 122.6, 3.9, 5.2]], "S-08": [[-11.4, -54.6, 5.2, 3.8]] };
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
      w = 3.7; const p = at(W0.W, W0.u - w / 2, 0, .12), q = at(W0.W, W0.u + w / 2, 0, .12); F = frame(p[0], p[2], q[0], q[2]); back = b.flat ? .9 : 5.4;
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
    coping(ring, top - .12, .12, "brick", "stone", [.7, .7, .7]); flat("roof", [[...F_(a), ...F_(z), ...F_(z1), ...F_(a1)]], top - .1, 24);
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

  const patchAt = [];
  for (const [name, parts] of Object.entries(BUILDINGS)) {
    if (name === "S-102") continue;
    const all = parts.flatMap((p) => p.walls), bays = (BAYS[name] || []).map((b) => bay(b, all)).filter(Boolean);
    for (const p of parts) {
      const tall = p.top > 6;
      flat("roof", [p.ring], p.top, 24, [[.96, .95, .93], [.86, .86, .87], [1, .98, .95]][(hash(p.ring[0], p.ring[1], 3) * 3) | 0]);
      coping(p.walls, p.top, .3, "brick", "stone", [.75, .74, .73]);
      p.walls.forEach((s) => {
        const W = frame(...s), from = s[4], y0 = from ? from : -.3, y1 = p.top + .3, no = [];
        for (const b of bays) {
          if (b.corner) { for (const u of [0, W.L]) { const e = at(W, u, 0); if (Math.hypot(e[0] - b.corner[0], e[2] - b.corner[1]) < 2.3) no.push(u ? [W.L - 3.6, 99] : [-9, 3.6]); } }
          else if (b.F.n[0] * W.n[0] + b.F.n[1] * W.n[1] > .9) { const u = (b.F.x - W.x) * W.d[0] + (b.F.z - W.z) * W.d[1], o = (b.F.x - W.x) * W.n[0] + (b.F.z - W.z) * W.n[1]; if (Math.abs(o) < .6) no.push([u - .75, u + b.w + .75]); }
        }
        const ops = [], add = (o) => { if (o.y0 > from + (from ? .4 : 0)) ops.push(o); };
        if (tall) for (const [u, i, n] of columns(W.L, no, 2.75, 1.45)) {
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
      coping(walls, STAIR - .12, .12, "brick", "stone", [.7, .7, .7]); flat("roof", [r.flat()], STAIR - .1, 24);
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
  /* Roof railings between the raised parts, as on the finished buildings of the earlier phases. */
  for (const [a, b] of [[[-1.2, -56.35], [9.6, -56.5]], [[-1.2, -48.75], [9.7, -49.1]], [[-79.8, -185.3], [-62, -185.7]], [[-81.5, -200.5], [-82, -225.8]], [[11.2, -204], [10.6, -227.6]], [[18.1, 96.5], [18.6, 119]]]) railing(a, b, 9.8, 1.35, 1.7, false);
  // worn white coating, in patches, on the two-story roofs
  for (const [x, z, a, b] of [[22, -12, 2.4, 6], [23.6, 0, 1.4, 3.6], [15, 10, 5, 2.4], [57.5, 90, 3.2, 9], [58.8, 71, 2.6, 4.5], [56.5, -10, 2.2, 5], [5, -20, 4, 2.2]]) {
    const r = []; for (let i = 0; i < 40; i++) { const t = i / 40 * Math.PI * 2, k = .7 + .5 * noise(x + Math.cos(t) * 1.6, z, Math.sin(t) * 1.6), q = (v) => Math.sign(v) * Math.sqrt(Math.abs(v)); r.push(x + q(Math.cos(t)) * a * k, z + q(Math.sin(t)) * b * k); }
    flat("conc", [r], 5.74, 9, [1, 1, .99]);
  }

  /* ---- the new building, 2740 N Hoyne ---- */
  /* Its window columns, read off exhibits 5A-5D: the side a wall faces, where the wall stands (x for east and west, z for north and south), then
   * columns [place along it, width, ground floor]. Ground floor: g window, q small square window, x brick screen, d door, s glazed double door, - nothing.
   * A column runs up every floor its wall has. tiny: the elevator tower's small windows. */
  const FACES = [
    { n: E, at: 25.8, cols: [[-140.5, 1.28, "q"], [-143.2, 1.28, "s"], [-145.9, 1.28, "q"]] },
    { n: E, at: 19.8, tiny: 1, cols: [[-136, .98, "g"]] },
    { n: E, at: 17.9, cols: [[-149.9, 1.33, "x"], [-152.72, 1.1, "g"], [-154.42, 1.1, "g"], [-157, 1.15, "g"], [-159.6, 1.3, "s"], [-162.12, 1.08, "g"], [-163.78, 1.08, "g"], [-166.32, 1.3, "g"]] },
    { n: E, at: 12.7, cols: [[-158, .98, "-"], [-162.6, .98, "-"], [-167.1, .98, "-"]] },
    { n: N, at: -170.41, cols: [[10.9, 1.08, "g"], [7.5, 1.08, "g"], [4.05, 1.08, "g"]] },
    { n: N, at: -168.44, cols: [[15.27, 1.2, "g"]] },
    { n: N, at: -155.77, cols: [[15.27, 1.2, "g"], [8.1, 2.1, "g"], [4.1, 1.08, "g"], [.2, 2.1, "g"], [-3.7, 1.2, "d"], [-7.1, 1.15, "g"], [-11.3, 2.1, "g"], [-15.1, 1.2, "g"], [-19.07, 2.1, "g"], [-22.9, 1.2, "d"], [-26.4, 1.2, "g"], [-30.3, 2.1, "g"]] },
    { n: N, at: -147.53, cols: [[24.4, 1.15, "-"], [21.8, 1.15, "g"]] },
    { n: Wt, at: 1.7, cols: [[-167.4, 2, "s"], [-161.6, 1.25, "g"], [-157.5, 2, "g"]] },
    { n: Wt, at: -33.2, cols: [[-152.67, 1.12, "g"], [-150, 1.12, "g"], [-146.5, 1.12, "g"], [-143.75, 1.12, "g"], [-140.97, 1.12, "g"], [-136.65, 1.12, "g"]] },
    { n: S, at: -135, cols: [[-31.2, 1.2, "g"], [-28.6, 1.2, "g"], [-25.9, 1.2, "g"]] },
    { n: S, at: -137.46, cols: [[-31.2, 1.2, "-"], [-28.6, 1.2, "-"], [-25.9, 1.2, "-"], [-21.8, 1.22, "g"], [-18.85, 1.05, "g"], [-16.9, 1, "g"], [-14, 1.22, "g"], [-11.1, 1.02, "g"], [-9.1, 1.02, "g"], [-7, 1.08, "g"], [-4.95, 1.08, "g"], [-2, 1.25, "g"], [.84, 1.05, "-"], [2.75, 1.05, "g"], [4.9, 1.05, "g"], [6.97, 1.05, "-"], [9.95, 1.28, "d"]] },
    { n: S, at: -133.45, cols: [[15.4, 1.22, "g"]] },
    { n: S, at: -138.8, cols: [[21.3, 1.18, "g"], [23.95, 1.18, "g"]] },
  ];
  const doors102 = [];
  for (const p of BUILDINGS["S-102"]) {
    flat("newroof", [p.ring], p.top, 24); coping(p.walls, p.top, .35, "brickNew", "stone", [.8, .8, .8]);
    for (const s of p.walls) {
      const W = frame(...s), from = s[4], y1 = p.top + .35, ops = [], frames = [], skip = [], ew = Math.abs(W.n[0]) > .5;
      const F = FACES.find((f) => f.n[0] * W.n[0] + f.n[1] * W.n[1] > .9 && Math.abs(f.at - (ew ? W.x : W.z)) < .05);
      for (const [c, w, g] of F ? F.cols : []) {
        const u = ew ? (c - W.z) * W.d[1] : (c - W.x) * W.d[0]; if (u < w / 2 + .1 || u > W.L - w / 2 - .1) continue;
        const cell = (f) => (w > 1.6 ? CELL.new2 : CELL.new1) + (hash(c, f, F.at) > .68);
        if (from === 0) {
          if (g === "g") ops.push(op(u, w, F.tiny ? 1.05 : .85, F.tiny ? 2.05 : 2.7, cell(0)));
          if (g === "q") ops.push(op(u, 1.1, .8, 2.1, CELL.new1)); if (g === "x") ops.push(op(u, w, .86, 2.1, CELL.screen));
          if (g === "d") ops.push(op(u, 1.05, .06, 2.3, CELL.door, false)); if (g === "s") { ops.push(op(u, 1.9, .06, 2.35, CELL.store, false)); if (W.n[0] > .9) frames.push(u); }
          if (g === "d" || g === "s") doors102.push([W.x + W.d[0] * u, W.z + W.d[1] * u]);
        }
        [4.29, 7.24, 10.19, 13.13].forEach((f, i) => { const o = F.tiny ? op(u, w, f + 1, f + 2.05, CELL.new1) : op(u, w, f + .5, f + 2.4, cell(i + 1)); if (o.y0 > from + .3 && o.y1 < p.top + .1) ops.push(o); });
      }
      // the pale frame round the main entry, and a pale lintel over the front wing's door
      for (const u of frames) if (W.x > 25) { surround(W, u, 1.9, .06, 2.35, { post: .4, lintel: .4, out: .28, step: false }); skip.push(op(u, 3, 0, 2.95, 0)); }
        else { strip("stone", W, u - 1.15, u + 1.15, 2.37, 2.8, .1, WHITE); skip.push(op(u, 2.4, 2.3, 2.9, 0)); }
      const bay = from === 0 && (W.x > 25 || (!ew && W.x > 17.8 && W.x < 26 && (F && (F.at === -138.8 || F.at === -147.53))));
      wall(W, from ? from : -.3, y1, ops, { mat: "brickNew", aged: 0, deep: .2, shade: from === 0 ? 3.9 : 0 });
      if (from === 0) bands(W, 0, W.L, .25, bay ? 10.2 : 3.9, [...ops, ...skip], { mat: "brickNew", aged: 0, step: .3, h: .15 });   // the entrance bay is striped to the belt
      if (from < 10 && p.top > 11) strip("stone", W, 0, W.L, 10.36, 10.56, .06, WHITE, false);
      if (from === 0 && p.top > 17) strip("stone", W, 0, W.L, 16.5, 16.7, .06, WHITE, false);                       // the main coping's line carried across the tower
      strip("brickNew", W, 0, W.L, y1 - .36, y1 - .2, .04, [.86, .84, .82], false);
    }
  }
  // its rooftop: two big units, rows of small condensers, a hatch
  for (const [x, z] of [[-18, -146], [-4, -146]]) { box("zinc", x, z, 2.6, 1.15, 16.45, 17.95); box("metal", x, z, 2.4, .95, 16.25, 16.45, [1, 0], null, "fklr"); for (const k of [-1.3, 0, 1.3]) box("metal", x + k, z, .45, .45, 17.95, 18.01); }
  for (let i = 0; i < 11; i++) for (const z of [-152, -142.5]) { const x = -28 + i * 3.1; box("zinc", x, z, .42, .42, 16.25, 17.2, [1, 0], [.8, .82, .84]); box("metal", x, z, .3, .3, 17.2, 17.23, [1, 0], null, "t"); }
  box("zinc", 7, -163, 1.6, .9, 13.3, 14.3); box("conc", 7, -142, .7, .7, 16.25, 16.65);

  /* ---- grounds ---- */
  for (const r of GROUND.lawn) flat("lawn", r, .05, 22);
  flat("lawn", [[-51.3, -206.2, -19.7, -206.2, -19.7, -178.8, -51.3, -178.8]], .09, 22, [1.0, 1, .93]);             // the square lawn
  for (const r of GROUND.walk) flat("conc", r, .1, TILE);
  for (const r of GROUND.court) flat("paver", r, .09, 6);
  if (parking) {
    for (const r of GROUND.lots) flat("asphalt", r, .13, 18);
    const line = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0); box("stone", (x0 + x1) / 2, (z0 + z1) / 2, L / 2, .05, .13, .16, [(x1 - x0) / L, (z1 - z0) / L], [1, 1, 1], "t"); };
    const isle = (x, z, a, b) => { box("conc", x, z, a, b, .1, .28, [1, 0], [.95, .94, .92]); box("lawn", x, z, a - .16, b - .16, .28, .31, [1, 0], [.8, .85, .7], "t"); };
    for (let i = 0; i <= 16; i++) { const x = -22 + i * 2.65; if (x < 23) { line(x, -130.3, x, -125.2); line(x, -95.5, x, -100.6); if (x > -14 && x < 15.4) line(x, -118.2, x, -107.8); } }
    isle(.6, -113, 14.4, .9); isle(-24.6, -98, 1.1, 2.4); isle(23.7, -127.6, 1, 2.6);
    for (let i = 0; i <= 13; i++) { const z = 25.8 + i * 2.6; line(-9.6, z, -4.6, z); if (z < 57) line(22.6, z, 17.6, z); if (z > 32 && z < 55) line(1.6, z, 11.4, z); }
    isle(6.5, 43.5, .9, 11.5); isle(-7, 24, 2.6, .8); isle(20, 24, 2.6, .8);
  }

  /* ---- the powerhouse and its smokestack ---- */
  if (powerhouse) {
    flat("conc", [PAD.slice(0, 4).flatMap(([u, v]) => ph(u, v))], .1, TILE, [.86, .85, .82]);
    /* One wall between two points in the powerhouse's frame, left to right as seen from outside. */
    const W = (a, b) => frame(...ph(...a), ...ph(...b));
    const T = (u, w, y0, y1, c = CELL.tall) => op(u, w, y0, y1, c);
    /* A flat-roofed block. low: what each side stands on (north, east, south, west), or null for a side nothing shows of. */
    const block = (u0, v0, u1, v1, h, low, ops = {}) => {
      const side = { n: [[u1, v0], [u0, v0]], e: [[u1, v1], [u1, v0]], s: [[u0, v1], [u1, v1]], w: [[u0, v0], [u0, v1]] }, walls = [];
      for (const k of "nesw") {
        const y = low[k]; if (y == null) continue; const F = W(...side[k]); walls.push([...ph(...side[k][0]), ...ph(...side[k][1])]);
        wall(F, y || -.3, h + .4, ops[k] || [], { mat: "brickPh", top: h + .4, deep: .25 }); strip("brickPh", F, 0, F.L, h - .1, h + .08, .06, [.82, .78, .74], false);
        if (y < 8 && h > 15) strip("stone", F, 0, F.L, 8.55, 8.8, .06, [.9, .88, .84], false);
        if (y === 0) strip("stone", F, 0, F.L, .5, .8, .06, [.8, .78, .74], false);
      }
      coping(walls, h, .4, "brickPh", "stone", [.75, .74, .73]); flat("roof", [[...ph(u0, v0), ...ph(u1, v0), ...ph(u1, v1), ...ph(u0, v1)]], h, 24);
      return side;
    };
    const row = (n, a, b, w, y0, y1, c) => Array.from({ length: n }, (_, i) => T(a + (b - a) * i / Math.max(1, n - 1), w, y0, y1, c));
    block(0, 0, 7.8, 26, 19.3, { n: 0, e: 17, s: 0, w: 0 }, {
      s: [...row(2, 2.2, 5.6, 1.5, 2.6, 5, CELL.wide), ...row(2, 2.2, 5.6, 1.3, 6.2, 7.6, CELL.base)], n: [...row(2, 2.2, 5.6, 1.6, 10, 15.2), ...row(2, 2.2, 5.6, 1.5, 2.6, 5, CELL.wide)],
      w: [...row(6, 3, 23, 1.9, 9.9, 15.6), ...row(6, 3, 23, 1.7, 2.6, 5.2, CELL.wide).filter((_, i) => i !== 3), { ...T(15, 2.6, .14, 3.4, CELL.garage), sill: false }] });
    block(7.8, 0, 18.2, 26, 17, { n: 0, e: 5.3, s: 0 }, {
      s: [...row(3, 1.9, 7.9, 1.9, 9.9, 15.4), ...row(3, 1.9, 7.9, 2, 2.8, 5.4, CELL.wide)], n: [...row(3, 2.2, 8.2, 1.9, 9.9, 15.4), ...row(3, 2.2, 8.2, 1.7, 2.8, 5.2, CELL.wide)],
      e: [...row(2, 2.6, 7.4, 2.4, 9.5, 15.2), ...row(2, 21.2, 24.2, 1.7, 9.5, 15.2)] });
    // the two raised roof monitors, louvered to the south
    for (const [a, b] of [[3, 13], [14.6, 19.6]]) block(7.86, a, 13, b, 18.75, { n: 17, e: 17, s: 17 }, { s: [T(2.6, 4, 17.5, 18.5, CELL.louver)], n: [T(2.6, 4, 17.5, 18.5, CELL.louver)] });
    block(18.2, 6.8, 23, 15.4, 17.3, { n: 5.3, e: 5.3, s: 5.3 }, { s: [T(2.3, 1.7, 10.4, 14.4)], n: [T(2.4, 1.5, 10.4, 14.4)] });
    block(18.2, 0, 25.7, 26, 5.3, { n: 0, e: 0, s: 0 }, { s: row(2, 2.2, 5.4, 1.8, 1.6, 3.8, CELL.wide), n: row(2, 2.2, 5.4, 1.5, 1.6, 3.8, CELL.wide), e: [...row(3, 2.2, 8.6, 1.5, 1.6, 3.8, CELL.wide), { ...T(20.6, 1.2, .14, 2.4, CELL.door), sill: false }, T(23.4, 1.5, 1.6, 3.8, CELL.wide)] });
    disc(W([0, 26], [7.8, 26]), 3.9, 13.4, .95, false); disc(W([18.2, 26], [18.2, 0]), 11.9 + 0, 13.6, .6, false);
    // the stack: a square brick base, a stone collar that turns it round, a tapering shaft with steel bands
    const cu = 24, cv = 10.9, hb = 2.7, TOP = 57, [cx, cz] = ph(cu, cv);
    for (const [a, b] of [[[-1, 1], [1, 1]], [[1, 1], [1, -1]], [[1, -1], [-1, -1]], [[-1, -1], [-1, 1]]]) {
      const F = W([cu + a[0] * hb, cv + a[1] * hb], [cu + b[0] * hb, cv + b[1] * hb]); wall(F, -.3, 21, [], { mat: "brickPh", top: 21 }); strip("stone", F, -.12, F.L + .12, 20.2, 20.9, .12, [.92, .88, .82], false);
      strip("brickPh", F, 0, F.L, 6, 6.2, .05, [.8, .77, .74], false); 
    }
    const ring = (y, r, sq = 0) => Array.from({ length: 24 }, (_, i) => { const t = (i + .5) / 24 * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), k = r * (1 - sq) + sq * hb / Math.max(Math.abs(c), Math.abs(s)); return [cx + (PA[0] * c + PB[0] * s) * k, y, cz + (PA[1] * c + PB[1] * s) * k, c, s]; });
    const shell = (m, y0, r0, y1, r1, col, q0 = 0, q1 = 0) => {
      const A = ring(y0, r0, q0), B = ring(y1, r1, q1), g = bin(m), k = g.p.length / 3, per = m === "stone" ? 1 : Math.PI * 2 * r0 / TILE;
      for (let i = 0; i <= 24; i++) for (const [Q, y] of [[A, y0], [B, y1]]) { const p = Q[i % 24], nx = PA[0] * p[3] + PB[0] * p[4], nz = PA[1] * p[3] + PB[1] * p[4], ny = Math.max(-.7, Math.min(.7, (r0 - r1) / Math.max(.05, y1 - y0))); g.p.push(p[0], p[1], p[2]); g.n.push(nx, ny, nz); g.t.push(i / 24 * per, y / TILE); const s = col[0] * (1 - .16 * noise(p[0], y * .35, p[2])); g.c.push(s, s * col[1], s * col[2]); }
      for (let i = 0; i < 24; i++) { const a = k + i * 2; g.i.push(a, a + 3, a + 2, a, a + 1, a + 3); }
    };
    shell("stone", 20.9, 2.7, 22.6, 2.35, [.78, .9, .8], 1, 0); shell("stone", 22.6, 2.35, 22.62, 2.2, [.9, .97, .92]);
    const rad = (y) => 2.2 - (y - 22.6) / (TOP - 22.6) * .78; let y = 22.6;
    while (y < TOP - .1) { const e = Math.min(TOP, y + 2.42); shell("brickPh", y, rad(y), e, rad(e), [1.12, .84, .7]); if (e < TOP - 1) shell("metal", e - .05, rad(e) + .035, e + .05, rad(e) + .035, [1.4, .9, .8]); y = e; }
    shell("stone", TOP - .1, 1.42, TOP - .1, 1.58, [.6, .97, .92]); shell("stone", TOP - .1, 1.58, TOP + .5, 1.58, [.85, .97, .92]); shell("stone", TOP + .5, 1.58, TOP + .5, 1.08, [.95, .97, .92]);
    flat("metal", [ring(TOP + .35, 1.12).flatMap((p) => [p[0], p[2]])], TOP + .35, 1, [.2, .2, .2]);
  }

  /* ---- materials and meshes ---- */
  const tex = (w, h, d, r) => paint(THREE, w, h, d, r);
  const speck = (base, dark, light, seed, n = 9000) => (g, W, H) => { const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, W, H); blotch(g, W, H, r, 60, dark, 30, 150); blotch(g, W, H, r, 40, light, 30, 150); for (let i = 0; i < n; i++) { g.fillStyle = r() > .5 ? "rgba(255,255,255,.10)" : "rgba(0,0,0,.12)"; g.fillRect(r() * W, r() * H, 2, 2); } };
  const M = {
    brick: std({ map: tex(1024, 1024, brickPaint([[172, 124, 98], [158, 110, 88], [182, 136, 108], [144, 98, 80], [168, 126, 108], [134, 94, 78], [188, 142, 114]], "#a3937f", 11, 16)) }),
    brickNew: std({ map: tex(1024, 1024, brickPaint([[180, 122, 99], [160, 102, 84], [196, 146, 120], [142, 92, 78], [188, 130, 109], [168, 122, 106], [204, 158, 134]], "#b8a999", 12, 14)) }),
    brickPh: std({ map: tex(1024, 1024, brickPaint([[164, 110, 84], [150, 98, 76], [172, 122, 94], [138, 90, 71], [160, 114, 92]], "#9c8a77", 13, 14)) }),
    stone: std({ color: 0xd9d0be }), metal: std({ color: 0x2b2a2a, roughness: .7 }), zinc: std({ color: 0xb9bcbd, roughness: .7, metalness: .1 }),
    glass: std({ map: tex(1024, 1024, atlas, false), roughness: .6 }),
    roof: std({ map: tex(1024, 1024, speck("#8f8b84", ["66,62,57,.36", "92,87,80,.3"], ["200,196,186,.45", "168,162,150,.35"], 21)) }),
    newroof: std({ color: 0xdedcd6 }),
    lawn: std({ map: tex(1024, 1024, speck("#6f8a4c", ["70,96,48,.42", "88,104,56,.4"], ["146,156,92,.32", "126,148,82,.35"], 22, 26000)) }),
    conc: std({ map: tex(512, 512, (g, W, H) => { speck("#c9c5bb", ["150,144,132,.25"], ["225,222,212,.3"], 23, 3000)(g, W, H); g.strokeStyle = "rgba(110,104,94,.55)"; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(i * W / 3, 0); g.lineTo(i * W / 3, H); g.moveTo(0, i * H / 3); g.lineTo(W, i * H / 3); g.stroke(); } }) }),
    paver: std({ map: tex(512, 512, (g, W, H) => { const r = rng(24); g.fillStyle = "#8d8781"; g.fillRect(0, 0, W, H); for (let j = 0; j < 20; j++) for (let i = 0; i < 10; i++) { const v = 158 + r() * 34; g.fillStyle = `rgb(${v | 0},${v - 7 | 0},${v - 16 | 0})`; g.fillRect((i + (j % 2) / 2) * W / 10 - (i === 9 && j % 2 ? W : 0) * 0 + 1, j * H / 20 + 1, W / 10 - 2, H / 20 - 2); if (i === 9 && j % 2) g.fillRect(-W / 20 + 1, j * H / 20 + 1, W / 10 - 2, H / 20 - 2); } }) }),
    asphalt: std({ map: tex(512, 512, speck("#5d5d5d", ["70,70,70,.3"], ["115,114,110,.25"], 25, 8000)) }),
  };
  for (const [name, b] of Object.entries(bins)) {
    const g = new THREE.BufferGeometry(), a = (k, v, n) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, n));
    a("position", b.p, 3); a("normal", b.n, 3); a("uv", b.t, 2); a("color", b.c, 3); g.setIndex(b.i);
    const m = new THREE.Mesh(g, M[name]); m.name = name; m.castShadow = !["lawn", "conc", "paver", "asphalt"].includes(name); m.receiveShadow = true; M[name].name = name; root.add(m);
  }

  /* ---- trees, shrubs, benches and lamps: one shape each, repeated ---- */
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
  const trees = [...TREES]; if (parking) for (const x of [-10, -3, 4, 11]) trees.push([x, -113, 5.2]); if (parking) for (const z of [35, 43, 51]) trees.push([6.5, z, 5.2]);
  for (const [x, z] of [[-49, -204], [-22, -204], [-49, -181], [-22, -181]]) trees.push([x, z, 6]);
  for (const z of [-166, -155, -134, -122, -112]) trees.push([30, z, 5.5]);
  const one = trees.map(([x, z, h, room = 9]) => { const t = .88 + .24 * hash(x, z, 1), w = h < 7 ? h * .3 : Math.min(5.4, h * .31, Math.max(2, room * .95));       // a crown stops at the wall beside it
    return { x, z, h, w, r: hash(z, x, 2) * 6.3, c: [t * (.95 + .2 * hash(x, z, 3)), t, t * .95] }; });
  const A = crown([[0, .1, 0, .8], [.45, -.18, .3, .55], [-.42, -.12, -.35, .56]], 1), B = crown([[.1, .15, -.1, .72], [-.45, -.15, .3, .58], [.4, -.2, .32, .5]], 5);
  const put = (f) => one.filter((_, i) => i % 2 === f).map((t) => [t.x, t.h * .64, t.z, t.r, t.w, t.h * .37, t.w, t.c]);
  many(A, leaf, put(0), "crowns-a"); many(B, leaf, put(1), "crowns-b");
  const trunk = new THREE.CylinderGeometry(.55, 1, 1, 7, 1, true); trunk.translate(0, .5, 0);
  many(trunk, bark, one.map((t) => [t.x, 0, t.z, t.r, .06 + t.h * .017, t.h * .6, .06 + t.h * .017]), "trunks");
  // shrubs and grasses in beds along the walls, clear of doors and basement windows' middles
  const shrubs = [], bushAt = (n, parts) => { for (const p of parts) for (const s of p.walls) { if (s[4] !== 0) continue; const W = frame(...s); if (W.L < 7) continue; for (let u = 1.2; u < W.L - 1; u += 2.6) { const k = hash(u + s[0], s[1], 6); if (k > n) continue; const q = at(W, u, 0, 1.05), r = .4 + k * .5; if ((s[6] || []).some((d) => Math.abs(d - u) < 1.9) || !clear(q[0], q[2]) || doors102.some((d) => Math.hypot(d[0] - q[0], d[1] - q[2]) < 1.9)) continue; shrubs.push([q[0], .25 + r * .4, q[2], k * 6, r, r * .85, r, [.85 + .3 * k, 1, .9]]); } } };
  /* Is a point on planted ground: inside a lawn shape and outside its holes. */
  const within = (r, x, z) => { let k = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < (r[j] - r[i]) * (z - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) k = !k; return k; };
  const onLawn = (x, z) => GROUND.lawn.some(([o, ...h]) => within(o, x, z) && !h.some((q) => within(q, x, z)));
  function clear(x, z) { return [[.6, 0], [-.6, 0], [0, .6], [0, -.6]].every(([a, b]) => onLawn(x + a, z + b)); }
  for (const [name, parts] of Object.entries(BUILDINGS)) bushAt(name === "S-102" ? .8 : .3, parts);
  many(crown([[-.25, 0, 0, .85], [.45, -.1, .2, .65]], 9, 0), leaf, shrubs, "shrubs");
  // benches round the square lawn and in the courts; lamps along the walks
  const slab = new THREE.BoxGeometry(1, 1, 1), bench = [];
  for (const [x, z, r] of [[-45, -175.8, 0], [-26, -175.8, 0], [-54.2, -198, 1.571], [-54.2, -187, 1.571], [-16.9, -198, 1.571], [2, -14.4, 0], [10, -14.4, 0], [-6.2, -70, 1.571], [-5.9, -38, 1.571]]) {
    const c = Math.cos(r), s = Math.sin(r); bench.push([x, .55, z, r, 1.8, .07, .48]); for (const k of [-.7, .7]) bench.push([x + c * k, .3, z - s * k, r, .07, .44, .42]);
  }
  many(slab, bark, bench, "benches");
  const lamps = [[-55, -209.5], [-16, -209.5], [-55, -175.5], [-31.8, -240], [-31.8, -224], [-24.9, -60], [-25, -10], [-22, 30], [-14.6, 60], [-14.4, 100], [48, -40], [48, -8], [48, 24], [48, 56], [48, 88], [28, -174.9], [28, -79.8]];
  const post = new THREE.CylinderGeometry(.05, .08, 1, 6, 1, true); post.translate(0, .5, 0); M.metal.vertexColors = true;
  const dark = std({ color: 0x2b2a2a, roughness: .7, vertexColors: false }); dark.name = "lamp";
  many(post, dark, lamps.map(([x, z]) => [x, 0, z, 0, 1, 4.6, 1]), "lamp-posts"); many(slab, dark, lamps.map(([x, z]) => [x, 4.62, z, 0, .5, .09, .2]), "lamp-heads");
  return root;
}
