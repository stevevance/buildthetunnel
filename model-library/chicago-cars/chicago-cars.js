/*
 * Four ordinary cars for streets and parking lots, in any color: Honda Civic (2016-21 sedan), Mazda CX-5 (2017-25), Dodge Journey
 * (2009-20) and Jeep Patriot (2010-17). Drawn at random from the 100 makes and models most often in Chicago crash records.
 *
 *   PUBLISHED: length, width, height and wheelbase (Wikipedia).
 *   MATCHED BY EYE to openly licensed photos (refs/): every outline, window, light, grille and wheel. No badges, no plate numbers.
 *
 * Windows, lights and bumpers are let into the paint: the paint under them is cut away, so that nothing flickers.
 *
 * Local metres: x forward, y up, z to the car's right; y = 0 is the road under the tires. Two levels of detail. 10,035 to 11,972 triangles
 * near and 3,431 to 3,772 far; three materials shared by all cars (paint, glass and lights, trim). Notes: chicago-cars.md
 *
 *   import { buildCars, buildCar, CAR_KINDS, PAINT } from "./chicago-cars.js";
 *   const { group } = buildCars({ THREE, cars: [{ x, z, heading, kind, color, near }] });   // many, instanced
 *   scene.add(buildCar({ THREE, kind: "jeep-patriot", color: 0x2f4538 }));                  // one
 */
const DARK = 0x0e1011, GLASS = 0x10161b, RED = 0xa3110d, DEEP = 0x5c0c0a, LENS = 0x9aa4ab, LAMP = 0xf4f7f8, AMBER = 0xd77a1c, CHROME = 0xc3c8cb, PLASTIC = 0x232527, PLATE = 0xdfe3e6;
const CARS = [
  { id: "honda-civic", name: "Honda Civic", L: 4.63, W: 1.8, ax: [1.42, -1.28], r: 0.335, sill: 0.2, nose: 0.12, tail: 0.09, bow: 0.2, lean: 0.36, clad: 0.05, rim: [5, 0.036, 0.03, 2], duo: 1, scoop: 0.035, shoulder: 0.94, waist: 0.028, mirror: [0.08, 0.054, 0.104], refined: 1, gap: 0.035,
    top: [[2.315, 0.79], [2.27, 0.835], [2, 0.905], [1.6, 0.96], [1.2, 1.0], [0.35, 1.345], [-0.05, 1.412], [-0.45, 1.416], [-0.95, 1.365], [-1.45, 1.235], [-1.88, 1.105], [-2.12, 1.085], [-2.25, 1.09], [-2.315, 1.045]],
    belt: [[2.315, 0.735], [2, 0.835], [1.2, 0.92], [0, 0.945], [-1.4, 1.0], [-2.1, 1.02], [-2.315, 0.99]],
    screen: [1.1, 0.36], rear: [-1.84, -1.0], glass: [[0.86, -0.12], [-0.2, -1.0], [-1.07, -1.56]], pillars: 3 },
  { id: "mazda-cx-5", name: "Mazda CX-5", L: 4.55, W: 1.84, ax: [1.36, -1.34], r: 0.355, sill: 0.25, nose: 0.1, tail: 0.07, bow: 0.17, lean: 0.33, clad: 0.12, rim: [5, 0.06, 0.035, 1], refined: 1, gap: 0.045, flare: [0.085, 0.02, PLASTIC], kick: [-1.2, 0.15], mirror: [0.09, 0.075, 0.112],
    top: [[2.275, 0.9], [2.22, 0.975], [1.9, 1.05], [1.45, 1.1], [1.15, 1.14], [0.4, 1.53], [0, 1.64], [-0.6, 1.68], [-1.3, 1.65], [-1.75, 1.585], [-1.98, 1.33], [-2.16, 1.15], [-2.275, 1.07]],
    belt: [[2.275, 0.845], [1.9, 0.97], [1.1, 1.05], [-0.8, 1.09], [-1.7, 1.14], [-2.1, 1.07], [-2.275, 1.005]],
    screen: [1.07, 0.4], rear: [-2.05, -1.82], glass: [[0.8, -0.12], [-0.2, -1.02], [-1.1, -1.55]], pillars: 3, wiper: 1 },
  { id: "dodge-journey", name: "Dodge Journey", L: 4.888, W: 1.834, ax: [1.47, -1.42], r: 0.355, sill: 0.25, nose: 0.08, tail: 0.05, bow: 0.12, lean: 0.27, clad: 0.05, rails: [0.1, -1.6], rim: [5, 0.075, 0.05, 1], refined: 1, gap: 0.045, flare: [0.09, 0.02, undefined, 0.36, 0], kick: [-1.6, 0.05], mirror: [0.085, 0.08, 0.115, PLASTIC],
    top: [[2.444, 0.93], [2.4, 1.0], [2.05, 1.065], [1.55, 1.12], [1.25, 1.155], [0.5, 1.55], [0.1, 1.66], [-0.6, 1.69], [-1.5, 1.665], [-2, 1.61], [-2.2, 1.35], [-2.34, 1.17], [-2.444, 1.11]],
    belt: [[2.444, 0.875], [2, 0.98], [1.2, 1.06], [-1, 1.08], [-2, 1.1], [-2.3, 1.08], [-2.444, 1.045]],
    screen: [1.17, 0.5], rear: [-2.26, -2.05], glass: [[0.86, -0.08], [-0.17, -1.05], [-1.13, -1.92]], pillars: 3, wiper: 1 },
  { id: "jeep-patriot", name: "Jeep Patriot", L: 4.41, W: 1.756, ax: [1.32, -1.315], r: 0.345, sill: 0.27, nose: 0.045, tail: 0.04, bow: 0.05, lean: 0.17, clad: 0.21, square: 1, rails: [0.15, -1.7], rim: [5, 0.07, 0.07, 1], refined: 1, gap: 0.045, flare: [0.09, 0.026, undefined, 0.56, 0.48], mirror: [0.07, 0.085, 0.115, PLASTIC],
    top: [[2.205, 0.95], [2.17, 1.03], [1.9, 1.075], [1.3, 1.12], [1.05, 1.135], [0.55, 1.55], [0.35, 1.625], [-0.4, 1.655], [-1.5, 1.64], [-1.92, 1.6], [-2.04, 1.36], [-2.13, 1.16], [-2.205, 1.12]],
    belt: [[2.205, 0.9], [1.9, 1.02], [1, 1.07], [-1.8, 1.09], [-2.205, 1.065]],
    screen: [1.0, 0.57], rear: [-2.085, -1.95], glass: [[0.72, -0.1], [-0.2, -0.95], [-1.08, -1.72]], pillars: 2, wiper: 1 },
  // not one of the four drawn at random: made to compare with the Civic (Steven, 2026-12-25), so only drawn when asked for by name
  { id: "honda-accord", name: "Honda Accord", extra: 1, L: 4.882, W: 1.862, ax: [1.5, -1.33], r: 0.35, sill: 0.2, nose: 0.11, tail: 0.08, bow: 0.18, lean: 0.36, clad: 0.05, rim: [5, 0.045, 0.05, 1], duo: 1, scoop: 0.03, shoulder: 0.945, waist: 0.024, mirror: [0.085, 0.06, 0.108], refined: 1, gap: 0.035,
    top: [[2.441, 0.79], [2.4, 0.835], [2.1, 0.92], [1.6, 0.985], [1.15, 1.03], [0.25, 1.375], [-0.15, 1.445], [-0.55, 1.45], [-1.1, 1.4], [-1.65, 1.26], [-2.03, 1.14], [-2.25, 1.115], [-2.38, 1.105], [-2.441, 1.04]],
    belt: [[2.441, 0.74], [2.1, 0.85], [1.15, 0.94], [0, 0.965], [-1.5, 1.005], [-2.2, 1.03], [-2.441, 0.985]],
    screen: [1.05, 0.26], rear: [-1.99, -1.12], glass: [[0.8, -0.22], [-0.3, -1.12], [-1.2, -1.74]], pillars: 3 },
];
export const CAR_KINDS = CARS.filter((c) => !c.extra).map((c) => c.id);
// the colors most American cars come in: white, silver, gray and black first
export const PAINT = [0xe9e9e7, 0xe9e9e7, 0xd2d4d5, 0xa9adb0, 0xa9adb0, 0x6d7276, 0x4a4e52, 0x17191b, 0x17191b, 0x202326, 0x7a1719, 0x9b1c1c, 0x1f3b63, 0x2c5a86, 0x71695c, 0x2f4538];

// a curve through points given front to back, without overshoot
const curve = (P) => { const p = [...P].reverse(), n = p.length, d = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0])), m = p.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])));
  return (x) => { if (x <= p[0][0]) return p[0][1]; if (x >= p[n - 1][0]) return p[n - 1][1]; let i = 0; while (x > p[i + 1][0]) i++; const h = p[i + 1][0] - p[i][0], t = (x - p[i][0]) / h, u = 1 - t; return p[i][1] * (1 + 2 * t) * u * u + m[i] * h * t * u * u + p[i + 1][1] * t * t * (3 - 2 * t) - m[i + 1] * h * t * t * u; }; };


function shape(THREE, c, fine) {
  const top = curve(c.top), belt = curve(c.belt), h = c.L / 2, col = new THREE.Color(), R = c.r + (c.gap ?? 0.06), Rb = R + (c.flare ? 0.02 : 0), hw = c.W / 2, N = fine ? 1 : 0;
  const wide = (x) => { const k = x > 0 ? c.nose : c.tail, d = Math.max(0, 1 - (h - Math.abs(x)) / (c.square ? 0.35 : 0.8)), e = Math.max(0, 1 - (h - Math.abs(x)) / 0.13); return hw * (1 - k * d * d) - (c.square ? 0.04 : 0.09) * e * e - (c.waist ? c.waist * Math.min(1, Math.max(0, (1.0 - Math.abs(x - 0.07)) / 0.55)) ** 0.8 : 0); };
  const low = (x) => { let y = c.sill + 0.1 * Math.max(0, 1 - (h - Math.abs(x)) / 0.25); for (const a of c.ax) { const d = Math.abs(x - a); if (d < Rb) y = Math.max(y, c.r + Math.sqrt(Rb * Rb - d * d)); } return y; };       // (under a flare the paint stops short, hidden)
  // the bumpers bow in plan and curve under: everything built below goes through this
  const warp = ([x, y, z]) => { const s = Math.sign(x), d = Math.min(1, Math.max(0, (Math.abs(x) - (h - 0.5)) / 0.5)), v = (y - 0.52) / 0.45; return [x - s * d * (c.bow * (s > 0 ? 1 : 0.7) * (z / hw) ** 2 + (c.square ? 0.02 : 0.045) * v * v), y, z]; };
  const T = 7, E = 5, ring = (x) => {                               // half of a cross-section: sill, door, shoulder, belt, roof edge, crown, middle
    const y0 = low(x), b = belt(x), t = top(x), w = wide(x), H = Math.max(0.02, t - b), e = Math.min(0.075, H * 0.5), wb = w * (c.shoulder ?? 0.955), wr = wb - 0.02 - c.lean * Math.max(0, H - e), y2 = Math.max(b - 0.13, y0 + 0.03), f = Math.min(1, Math.max(0, (y0 - c.sill) / 0.2));
    if (c.refined) { const u = (v) => Math.min(1, Math.max(0, v)), at = (y) => [y, w * (1 - 0.012 * u((y2 - y) / 0.16) - 0.028 * u((c.sill + 0.16 - y) / 0.16) - (c.scoop ?? 0) * u((0.95 - Math.abs(x - 0.07)) / 0.3) * Math.exp(-(((y - 0.47) / 0.13) ** 2)))]; return [at(y0), at(y0 + (y2 - y0) * 0.4), at(y0 + (y2 - y0) * 0.8), [y2, w], [Math.max(b, y2 + 0.01), wb], [t - e, wr], [t - e * 0.2, wr * 0.84], [t, 0]]; }   // (a crease along the shoulder)
    return [[y0, w * (0.955 + 0.045 * f)], [y0 + (y2 - y0) * 0.4, w * (0.978 + 0.022 * f)], [y0 + (y2 - y0) * 0.78, w], [y2, w * 0.996], [Math.max(b, y2 + 0.01), wb], [t - e, wr], [t - e * 0.2, wr * 0.84], [t, 0]];
  };
  const arch = !fine ? (c.flare ? [-1, -0.97, -0.75, -0.27, 0.27, 0.75, 0.97, 1] : [-1, -0.7, 0, 0.7, 1]) : c.flare ? [...Array(15)].map((_, i) => -Math.cos(i / 14 * Math.PI)) : [-1, -0.98, -0.92, -0.8, -0.6, -0.33, 0, 0.33, 0.6, 0.8, 0.92, 0.98, 1];
  const xs = new Set([h, -h, ...(fine ? [0.012, 0.035, 0.07, 0.11, 0.2, 0.3] : [0.05, 0.2]).flatMap((k) => [h - k, k - h]), ...c.ax.flatMap((a) => arch.map((k) => a + k * Rb * 1.001)), ...c.top.map((p) => p[0]), ...(fine && c.flare ? [c.screen[0] + 0.035, c.screen[1] - 0.02, c.rear[0] - 0.02, c.rear[1] + 0.02] : [])]);
  if (fine) for (let x = -h; x < h; x += 0.12) if (!c.flare || ![...xs].some((v) => Math.abs(v - x) < 0.045)) xs.add(x);
  const X = [...xs].filter((x) => Math.abs(x) <= h).sort((a, b) => a - b).filter((x, i, a) => !i || x - a[i - 1] > 0.006 || x === h), m = 2 * T + 1, P = [], I = [], raw = [], tags = [], add = (p) => { raw.push(p); P.push(...warp(p)); };
  /* the painted shell, one smooth skin, closed at both ends */
  for (const x of X) { const r = ring(x); for (let i = 0; i <= T; i++) add([x, r[i][0], -r[i][1]]); for (let i = T - 1; i >= 0; i--) add([x, r[i][0], r[i][1]]); }
  for (let i = 0; i + 1 < X.length; i++) for (let j = 0; j + 1 < m; j++) { const a = i * m + j, b = a + m; I.push(a, b, a + 1, b, b + 1, a + 1); const t = j < E || j >= m - 1 - E ? "side" : "over"; tags.push(t, t); }
  for (const e of [0, X.length - 1]) {
    const cols = fine ? 12 : 4, id = [], r = ring(X[e]); for (let j = 0; j < T; j++) { const row = [e * m + j]; for (let k = 1; k < cols; k++) { row.push(P.length / 3); add([X[e], r[j][0], -r[j][1] * (1 - 2 * k / cols)]); } row.push(e * m + m - 1 - j); id.push(row); }
    const put = (a, b, d) => (tags.push(e ? "end1" : "end-1"), e ? I.push(a, d, b) : I.push(a, b, d));
    for (let j = 0; j + 1 < T; j++) for (let k = 0; k < cols; k++) { put(id[j][k], id[j + 1][k], id[j][k + 1]); put(id[j][k + 1], id[j + 1][k], id[j + 1][k + 1]); }
    for (let k = 0; k < cols; k++) put(id[T - 1][k], e * m + T, id[T - 1][k + 1]);
  }
  let vol = 0; const v3 = (i) => new THREE.Vector3(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); for (let i = 0; i < I.length; i += 3) vol += v3(I[i]).dot(v3(I[i + 1]).cross(v3(I[i + 2]))); if (vol < 0) for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
  const shell = new THREE.BufferGeometry(); shell.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); shell.setIndex(I); shell.computeVertexNormals();
  /* everything laid on it: triangles with a hint of which way is out */
  const parts = { paint: [[], [], []], glass: [[], [], []], trim: [[], [], []] }, V = (p) => new THREE.Vector3(...p);
  // Each triangle is kept unbent, with the surface it lies on, so that whatever is laid on it later can cut its own shape out of it
  let on = null, skin = []; const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const clip = (Q, f, keep) => { const o = []; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], u = f(a) * keep, v = f(b) * keep; if (u >= 0) o.push(a); if ((u > 0 && v < 0) || (u < 0 && v > 0)) o.push(u > 0 ? mix(a, b, u / (u - v)) : mix(b, a, v / (v - u))); }); return o; };
  const cut = (name, tests) => { const next = []; for (const q of skin) { if (q.on !== name || tests.some((f) => q.Q.every((p) => f(p) <= 0))) { next.push(q); continue; } let Q = q.Q; for (const f of tests) { const out = clip(Q, f, -1); if (out.length > 2) next.push({ ...q, Q: out }); Q = clip(Q, f, 1); if (Q.length < 3) break; } } skin = next; };
  { const n = shell.attributes.normal.array, v = (i) => [...raw[i], n[i * 3], n[i * 3 + 1], n[i * 3 + 2]]; for (let i = 0; i < I.length; i += 3) skin.push({ k: "paint", on: tags[i / 3], Q: [v(I[i]), v(I[i + 1]), v(I[i + 2])] }); }
  const tri = (k, A, B, C, hint, c0) => { const wa = V(warp(A)), n = V(warp(B)).sub(wa).cross(V(warp(C)).sub(wa)); if (n.lengthSq() < 1e-13) return; n.normalize(); if (n.dot(V(hint)) < 0) { n.negate(); [B, C] = [C, B]; } skin.push({ k, on, c0, laid: 1, Q: [A, B, C].map((q) => [...q, n.x, n.y, n.z]) }); };
  const quad = (k, A, B, C, D, hint, c0) => { tri(k, A, B, C, hint, c0); tri(k, A, C, D, hint, c0); };
  const box = (k, x, y, z, a, b, d, c0, taper = 1) => { const q = (i, j, l) => [x + i * a * (j > 0 ? taper : 1), y + j * b, z + l * d]; for (const s of [1, -1]) { quad(k, q(s, -1, -1), q(s, 1, -1), q(s, 1, 1), q(s, -1, 1), [s, 0, 0], c0); quad(k, q(-1, s, -1), q(1, s, -1), q(1, s, 1), q(-1, s, 1), [0, s, 0], c0); quad(k, q(-1, -1, s), q(1, -1, s), q(1, 1, s), q(-1, 1, s), [0, 0, s], c0); } };
  const F = (g) => (typeof g === "function" ? g : () => g), sideZ = (x, y) => { const r = ring(x); let i = 0; while (i < E - 1 && y > r[i + 1][0]) i++; const k = Math.min(1, Math.max(0, (y - r[i][0]) / Math.max(1e-4, r[i + 1][0] - r[i][0]))); return r[i][1] + (r[i + 1][1] - r[i][1]) * k; };
  // on both flanks, from x0 to x1, between two heights
  const lip = fine ? 0.004 : 0.008, side = (k, x0, x1, lo, hi, c0, out = 0.008, rows = 3) => { lo = F(lo); hi = F(hi); const a0 = Math.min(x0, x1), a1 = Math.max(x0, x1), xc = [a0, ...X.filter((x) => x > a0 + 0.004 && x < a1 - 0.004), a1], mid = (a0 + a1) / 2; if (a1 - a0 > 0.05 && (a1 - a0) * (hi(mid) - lo(mid)) > 0.006 || a1 - a0 > 2) cut("side", [(p) => p[0] - a0 - lip, (p) => a1 - lip - p[0], (p) => p[1] - lo(p[0]) - lip, (p) => hi(p[0]) - lip - p[1]]); on = "side"; for (let i = 0; i + 1 < xc.length; i++) for (let j = 0; j < rows; j++) for (const s of [1, -1]) { const p = (x, t) => { const l = lo(x), y = l + Math.max(0, hi(x) - l) * t; return [x, y, s * (sideZ(x, y) + out)]; }; quad(k, p(xc[i], j / rows), p(xc[i + 1], j / rows), p(xc[i + 1], (j + 1) / rows), p(xc[i], (j + 1) / rows), [0, 0.1, s], c0); } on = null; };
  // over the top: screens and hood lines, out to a share f of the roof's width
  const over = (k, x0, x1, f, c0, f0 = -1, out = 0.009) => { const xc = c.refined && fine ? [x0, ...X.filter((x) => (x - x0) * (x - x1) < 0 && Math.min(Math.abs(x - x0), Math.abs(x - x1)) > 0.01).sort((a, b) => (a - b) * Math.sign(x1 - x0)), x1] : null, n = xc ? xc.length - 1 : fine ? 7 : 2, w = xc && f0 === -1 ? [-1, -0.84 / f, -0.42, 0, 0.42, 0.84 / f, 1] : f0 > -1 ? [f0 / f, 1] : fine ? [-1, -0.84, -0.42, 0, 0.42, 0.84, 1] : [-1, -0.84, 0.84, 1]; const at = (x, t) => { const r = ring(x), z = t * r[E][1] * f, a = Math.abs(z), y = a > r[E + 1][1] ? r[E + 1][0] + (r[E][0] - r[E + 1][0]) * (a - r[E + 1][1]) / Math.max(1e-4, r[E][1] - r[E + 1][1]) : r[T][0] + (r[E + 1][0] - r[T][0]) * a / Math.max(1e-4, r[E + 1][1]), d = (top(x + 0.01) - top(x - 0.01)) / 0.02, l = Math.hypot(d, 1); return [x - d / l * out, y + out / l, z]; };
    if (f0 === -1) cut("over", [(p) => p[0] - Math.min(x0, x1) - lip, (p) => Math.max(x0, x1) - lip - p[0], (p) => ring(p[0])[E][1] * f - lip - p[2], (p) => ring(p[0])[E][1] * f - lip + p[2]]); on = "over";
    for (let i = 0; i < n; i++) for (let j = 0; j + 1 < w.length; j++) { const a = xc ? xc[i] : x0 + (x1 - x0) * i / n, b = xc ? xc[i + 1] : x0 + (x1 - x0) * (i + 1) / n; quad(k, at(a, w[j]), at(b, w[j]), at(b, w[j + 1]), at(a, w[j + 1]), [x0 > 0 ? 1 : -1, 1.2, 0], c0); } on = null; };
  // on the nose (s = 1) or tail (-1), z0 to z1 as shares of its half-width, on both sides, between two heights (which may vary with z)
  const wn = wide(h) * 0.955, wt = wide(-h) * 0.955, end = (k, s, z0, z1, lo, hi, c0, out = 0.008) => { lo = F(lo); hi = F(hi); const w = s > 0 ? wn : wt, n = Math.max(1, Math.round(Math.abs(z1 - z0) * w / (fine ? 0.07 : 0.3))), zm = (z0 + z1) / 2; if ((z1 - z0) * w * (hi(zm) - lo(zm)) > 0.006) for (const g of [1, -1]) cut("end" + s, [(p) => g * p[2] - z0 * w - (z0 ? lip : 0), (p) => z1 * w - lip - g * p[2], (p) => p[1] - lo(g * p[2] / w) - lip, (p) => hi(g * p[2] / w) - lip - p[1]]); on = "end" + s; for (const g of [1, -1]) for (let i = 0; i < n; i++) { const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n, p = (z, f) => [s * (h + out), f(z), g * z * w]; quad(k, p(a, lo), p(b, lo), p(b, hi), p(a, hi), [s, 0, 0], c0); } on = null; };
  const disc = (k, s, y, z, r, c0, out) => { const n = fine ? (c.flare ? 24 : 14) : 8, q = (i) => [s * (h + out), y + r * Math.sin(i / n * 6.2832), z + r * Math.cos(i / n * 6.2832)]; for (let i = 0; i < n; i++) tri(k, [s * (h + out), y, z], q(i), q(i + 1), [s, 0, 0], c0); };
  // round a corner, from the end's edge to the flank's; and a rounded lump (its back cut off flat at x - cutAt)
  const corner = (k, s, lo, hi, c0, out = 0.008) => { const x = s * (h - 0.004); out += 0.004; const n = !c.flare ? 4 : hi - lo < 0.06 ? 1 : fine || hi - lo > 0.15 ? 3 : 1, e0 = s * (h + out - (c.flare ? 0.004 : 0)); for (const g of [1, -1]) for (let i = 0; i < n; i++) { const [y, v] = [i, i + 1].map((j) => lo + (hi - lo) * j / n), e = s * (h + out), w = g * ((s > 0 ? wn : wt) - (c.flare ? 0 : 0.002)), p = (t) => [e, t, g * Math.max(Math.abs(w), sideZ(s * h, t) + 0.004)]; quad(k, [e0, y, w], p(y), p(v), [e0, v, w], [s, 0, 0], c0); quad(k, p(y), [x, y, g * (sideZ(x, y) + out)], [x, v, g * (sideZ(x, v) + out)], p(v), [s, 0, g], c0); } };
  const blob = (k, x, y, z, a, b, d, c0, cutAt = 9) => { const n = fine ? 16 : 8, m = fine ? 8 : 4, e = (v) => Math.sign(v) * Math.abs(v) ** 0.7, p = (i, j) => { const u = i / n * 6.2832, v = (j / m - 0.5) * 3.1416; return [x + Math.max(-cutAt, a * e(Math.cos(v)) * e(Math.cos(u))), y + b * e(Math.sin(v)), z + d * e(Math.cos(v)) * e(Math.sin(u))]; }; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)], o = [0, 1, 2].map((t) => (q[0][t] + q[1][t] + q[2][t] + q[3][t]) / 4 - [x, y, z][t]); quad(k, ...q, o, c0); } };
  const ramp = (a, b, y0, y1) => (z) => y0 + (y1 - y0) * Math.min(1, Math.max(0, (z - a) / (b - a)));

  // from z0 round the corner and back along the flank for len, its lower and upper edges climbing by a and b per metre
  const cap = (x) => ring(x)[E][0] - 0.004, wrap = (k, s, z0, lo, hi, len, a, b, c0, out = 0.008, rows = fine ? 2 : 1) => { const l = F(lo)(1), u = F(hi)(1), under = (x) => l + (h - s * x) * a; end(k, s, z0, 1, lo, hi, c0, out); corner(k, s, l, u, c0, out); if (len) side(k, s * (h - 0.004), s * (h - len), under, (x) => Math.max(under(x) + 0.004, Math.min(cap(x), u + (h - s * x) * b)), c0, out, rows); };
  // the bottom of a bumper, back to the wheel arch
  const skirt = (s, hi, c0, out = 0.01) => { end("trim", s, 0, 1, low(h) - 0.008, hi, c0, out); corner("trim", s, low(h) - 0.008, F(hi)(1), c0, out); side("trim", s * (h - 0.004), c.ax[s > 0 ? 0 : 1] + s * (R + 0.01), (x) => low(x) - 0.008, F(hi)(1), c0, out, fine ? 2 : 1); };
  if (c.flare) for (const a of c.ax) for (const s of [1, -1]) {        // a raised band round each wheel arch, down to the sill
    const [w, out, c0, ends = 0, doors = 0] = c.flare, path = [[1, 0, c.sill], ...[...arch].reverse().map((k) => [k, Math.sqrt(1 - k * k), c.r]), [-1, 0, c.sill]], rows = fine ? [[0, -0.012], [0, out], [w * 0.65, out * 0.9], [w, -0.004]] : [[0, out], [w, -0.004]];
    const p = ([u, v, y0], [d, o]) => { const x = a + u * (R + d), y = y0 + v * (R + d); return [x, y, s * (sideZ(x, Math.max(y, low(x))) + o)]; };
    const well = (q) => { const [x, y] = p(q, [0.002, 0]); return [[x, y, s * (sideZ(x, Math.max(y, low(x))) + (fine ? -0.008 : out - 0.001))], [x, y, s * (hw - 0.3)]]; };      // the wheel well's lining
    for (let i = 0; i + 1 < path.length; i++) { const [a0, a1] = well(path[i]), [b0, b1] = well(path[i + 1]); quad("trim", a0, b0, b1, a1, [-(path[i][0] + path[i + 1][0]), -(path[i][1] + path[i + 1][1]), 0], 0x08090a); }
    for (let i = 0; i + 1 < path.length; i++) for (let j = 0; j + 1 < rows.length; j++) { const u = (path[i][0] + path[i + 1][0]) / 2, v = (path[i][1] + path[i + 1][1]) / 2, dark = c0 ?? ((path[i][2] + path[i + 1][2]) / 2 + v * R < (u * a > 0 ? ends : doors) ? PLASTIC : undefined); quad(dark ? "trim" : "paint", p(path[i], rows[j]), p(path[i + 1], rows[j]), p(path[i + 1], rows[j + 1]), p(path[i], rows[j + 1]), j || !fine ? [u * 0.2, v * 0.2, s] : [-u, -v, 0], dark); }
  }
  /* glass, with the pillars between the doors blacked out as on the real cars */
  const kick = (x) => { if (!c.kick) return 0; const [from, up] = c.kick; return up * Math.min(1, Math.max(0, (from - x) / (from - c.glass[2][1]))); };      // the last window's sill climbs
  over("trim", c.screen[0] + 0.035, c.screen[1] - 0.02, 0.97, DARK, -1, c.square || c.duo ? 0.0075 : 0.005); over("glass", ...c.screen, c.refined ? 0.945 : 0.92, GLASS); over("trim", c.rear[0] - 0.02, c.rear[1] + 0.02, 0.95, DARK, -1, 0.005); over("glass", ...c.rear, c.refined ? 0.925 : 0.89, GLASS);
  side("trim", c.glass[0][0] + 0.04, c.glass[c.pillars - 1][1] - 0.02, (x) => belt(x) + 0.015 + kick(x), (x) => ring(x)[E][0] - 0.022, DARK, 0.005);
  if (c.pillars < 3 && c.refined) side("trim", c.glass[2][0] + 0.012, c.glass[2][1] - 0.012, (x) => belt(x) + 0.02, (x) => ring(x)[E][0] - 0.024, DARK, 0.005);
  for (const [a, b] of c.glass) side("glass", a, b, (x) => belt(x) + 0.032 + kick(x), (x) => ring(x)[E][0] - 0.036, GLASS, 0.009);
  side("trim", c.glass[0][0] + 0.12, c.refined ? c.glass[c.pillars - 1][1] + (c.kick ? 0 : -0.06) : c.glass[2][1] - 0.06, (x) => belt(x) + 0.002 + kick(x), (x) => belt(x) + 0.018 + kick(x), c.square || c.refined ? PLASTIC : CHROME, 0.011, 1);
  if (c.refined) side("trim", c.ax[0] - R - 0.01, c.ax[1] + R + 0.01, c.sill - (c.flare ? 0.008 : 0), c.sill + c.clad, PLASTIC, 0.01, 1);     // a dark sill between the arches
  else side("trim", h - 0.02, -h + 0.02, low, (x) => low(x) + c.clad, PLASTIC, 0.012, 1);
  if (fine) {
    const seam = (x) => side("trim", x - 0.005, x + 0.005, (y) => Math.max(low(y) + c.clad, c.sill + 0.12), (y) => belt(y) - 0.005, 0x141617, c.flare ? 0.007 : 0.004, 9), rearSeam = Math.max(c.glass[1][1] - 0.02, c.ax[1] + R * 0.72);
    seam(Math.min(0.98, c.ax[0] - R - (c.flare ? c.flare[0] + 0.012 : 0.02))); seam((c.glass[0][1] + c.glass[1][0]) / 2); seam(rearSeam);
    for (const [, b] of c.glass.slice(0, 2)) { const x = b + 0.2, y = belt(x) - 0.1; for (const s of [1, -1]) c.refined ? blob("paint", x, y, s * (sideZ(x, y) + 0.018), 0.1, 0.015, 0.016, 0) : box(c.square ? "trim" : "paint", x, y, s * (sideZ(x, y) + 0.022), 0.095, 0.014, 0.012, PLASTIC); }
    if (!c.refined) side("trim", c.ax[1] + 0.02, c.ax[1] + 0.025, belt(c.ax[1]) - 0.17, belt(c.ax[1]) - 0.04, 0x2a2c2e, 0.004, 2);
    for (const s of [1, -1]) over("trim", h - 0.12, c.screen[0] + 0.06, s * 0.925, 0x141617, 0.915, 0.004);       // the hood's edges
    for (const [z0, z1] of [[-0.62, 0.02], [0.02, 0.62]]) { const x0 = c.screen[0] + 0.03, x1 = c.screen[0] - 0.1; const p = (x, z) => [x, top(x) + 0.022, z]; quad("trim", p(x0, z0), p(x0 - 0.02, z0), p(x1 - 0.02, z1), p(x1, z1), [1, 1, 0], DARK); }
    if (c.wiper) { const x = (c.rear[0] * 2 + c.rear[1]) / 3, y = (q) => top(q) + 0.02; quad("trim", [c.rear[0] - 0.03, y(c.rear[0]) - 0.02, 0], [c.rear[0] - 0.035, y(c.rear[0]) + 0.01, 0], [x - 0.03, y(x) + 0.01, 0.36], [x - 0.03, y(x) - 0.012, 0.36], [-1, 0.3, 0], DARK); }
    box("paint", c.rear[1] + 0.14, top(c.rear[1] + 0.14) + 0.02, 0, 0.07, 0.028, 0.018, 0, 0.35);
  }
  const plate = (s, y, out) => end("trim", s, 0, 0.152 / (s > 0 ? wn : wt), y - 0.075, y + 0.075, PLATE, out);

  /* faces and tails, one by one */
  const crease = (x0, x1, y0, y1, up, w) => { const n = fine ? 20 : 5, p = (i, [dy, o]) => { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n + dy, k = Math.min(1, i / 3, (n - i) / 3); return (s) => [x, y, s * (sideZ(x, y) + 0.002 + o * k)]; }; for (const s of [1, -1]) for (let i = 0; i < n; i++) for (const [a, b, q] of [[[-w, 0], [0, up], [0, -0.5, s]], [[0, up], [0.012, 0], [0, 1, s * 0.4]]]) quad("paint", p(i, a)(s), p(i + 1, a)(s), p(i + 1, b)(s), p(i, b)(s), q); };
  if (c.id === "honda-civic") {
    // the front: a deep black wing from lamp to lamp, its glossy bar dipping to a blank badge; tall lamps swept back under it
    const d = (x) => h - x, lo = (x) => 0.605 + d(x) * 0.27, hi = (x) => Math.min(cap(x), 0.728 + d(x) * 0.2), SMOKE = 0x20272b, GLOSS = 0x2a2e31;
    end("trim", 1, 0, 1, ramp(0.42, 0.6, 0.54, 0.605), 0.728, DARK, 0.006); corner("trim", 1, 0.605, 0.728, DARK, 0.006); side("trim", h - 0.004, h - 0.56, lo, hi, DARK, 0.006, 2);
    end("glass", 1, 0, 1, ramp(0.12, 0.58, 0.655, 0.702), 0.726, GLOSS, 0.016); corner("glass", 1, 0.7, 0.724, GLOSS, 0.016);
    if (fine) for (const y of [0.558, 0.582, 0.606, 0.63]) end("trim", 1, 0, 0.44, y, y + 0.006, 0x33383b, 0.011);
    end("glass", 1, 0.58, 1, 0.615, 0.698, SMOKE, 0.011); corner("glass", 1, 0.615, 0.698, SMOKE, 0.011); side("glass", h - 0.004, h - 0.52, (x) => lo(x) + 0.01, (x) => Math.max(lo(x) + 0.014, hi(x) - 0.012), SMOKE, 0.011, 2);
    end("glass", 1, 0.6, 1, 0.616, 0.625, 0xd3dce0, 0.015); corner("glass", 1, 0.616, 0.625, 0xd3dce0, 0.015); side("glass", h - 0.004, h - 0.44, (x) => lo(x) + 0.011, (x) => lo(x) + 0.02, 0xd3dce0, 0.015, 1);
    for (const z of [0.63, 0.695, 0.76, 0.825, 0.89, 0.955]) end("glass", 1, z, z + 0.036, 0.64, 0.668, 0xb9c4ca, 0.015); for (const q of [0.03, 0.1]) side("glass", h - q, h - q - 0.045, (x) => lo(x) + 0.036, (x) => lo(x) + 0.066, 0xb9c4ca, 0.015, 1);
    end("trim", 1, 0, 0.07, 0.612, 0.7, CHROME, 0.022);
    // the bumper: one wide black mouth, flaring down to a lamp in a pocket at each corner, over a painted lip
    for (const [a, b] of [[0, 0.51], [0.49, 0.65], [0.63, 0.99]]) end("trim", 1, a, b, ramp(0.5, 0.99, 0.3, 0.325), (z) => (z < 0.5 ? 0.45 : z < 0.64 ? 0.45 - (z - 0.5) * 0.7 : 0.352 + (z - 0.64) * 0.5), DARK); if (fine) for (const y of [0.335, 0.365, 0.395, 0.425]) end("trim", 1, 0, 0.58, y, y + 0.006, 0x2b2f32, 0.012);
    for (const g of [1, -1]) { disc("trim", 1, 0.385, g * 0.86 * wn, 0.036, 0x5d6164, 0.012); disc("glass", 1, 0.385, g * 0.86 * wn, 0.027, LAMP, 0.016); } plate(1, 0.462, 0.022);
    // the tail: big lamps shaped like a C, open toward the middle, their upper arms reaching in along the edge of the lid
    const e = (x) => x + h, tl = (x) => 0.829 + e(x) * 0.4, th = (x) => Math.min(cap(x), 1.0 + e(x) * 0.03), Z = 0.33, foot = (z) => (z < 0.42 ? 0.965 : z < 0.54 ? 0.965 - (z - 0.42) * 1.9 : 0.737 + (z - 0.54) * 0.2);
    for (const [a, b] of [[Z, 0.43], [0.41, 0.55], [0.53, 1]]) end("glass", -1, a, b, foot, 1.0, RED, 0.008); corner("glass", -1, 0.829, 1.0, RED); side("glass", -h + 0.004, -h + 0.45, tl, th, RED);
    end("glass", -1, 0.485, 0.76, (z) => Math.max(foot(z) + 0.004, 0.795 + (z - 0.485) * 0.1), (z) => 0.945 - (z - 0.485) * 0.12, 0x2c3134, 0.012); end("glass", -1, 0.52, 0.73, 0.835, 0.862, 0xc9ced1, 0.016); end("glass", -1, 0.52, 0.73, 0.88, 0.888, 0x7d8488, 0.016);      // (the clear heart of the C, open toward the plate)
    end("glass", -1, 0.44, 1, 0.958, 0.966, DEEP, 0.012); corner("glass", -1, 0.958, 0.966, DEEP, 0.012); side("glass", -h + 0.004, -h + 0.3, (x) => 0.958 + e(x) * 0.02, (x) => 0.966 + e(x) * 0.02, DEEP, 0.012, 1);
    end("glass", -1, 0.78, 1, 0.9, 0.908, DEEP, 0.012); corner("glass", -1, 0.9, 0.908, DEEP, 0.012); side("glass", -h + 0.004, -h + 0.14, (x) => 0.9 + e(x) * 0.3, (x) => 0.908 + e(x) * 0.3, DEEP, 0.012, 1);
    end("trim", -1, 0, 0.055, 0.94, 1.005, CHROME, 0.012); plate(-1, 0.83, 0.012);
    // creases pressed into the paint: two along the hood, closing toward the grille; one through the door handles to the tail lamp; one rising low on the doors
    const over1 = (x, z, up) => { const r = ring(x), a = Math.abs(z), y = a > r[E + 1][1] ? r[E + 1][0] + (r[E][0] - r[E + 1][0]) * (a - r[E + 1][1]) / Math.max(1e-4, r[E][1] - r[E + 1][1]) : r[T][0] + (r[E + 1][0] - r[T][0]) * a / Math.max(1e-4, r[E + 1][1]); return [x, y + up, z]; };
    for (const s of [1, -1]) { const n = fine ? 9 : 3, zc = (x) => 0.36 + (2.2 - x) * 0.2, p = (i, o) => { const x = 1.16 + 1.06 * i / n, k = Math.min(1, (n - i) / 2); return over1(x, s * (zc(x) + o[0]), 0.002 + o[1] * k); }; for (let i = 0; i < n; i++) for (const [a, b, q] of [[[-0.07, 0], [0, 0.014], [-0.3, 1, 0]], [[0, 0.014], [0.016, 0], [0, 0.6, s]]]) quad("paint", p(i, a), p(i + 1, a), p(i + 1, b), p(i, b), q); }
    crease(0.93, -1.88, 0.765, 0.915, 0.007, 0.1); crease(0.72, -0.8, 0.33, 0.47, 0.009, 0.1);
    // a lip along the lid, the seam under the lamps, vents with reflectors at the corners, a black valance
    end("trim", -1, 0, 0.6, 0.735, 0.741, 0x141617, 0.005); end("trim", -1, 0, 0.82, 0.29, ramp(0.45, 0.82, 0.4, 0.34), DARK); end("trim", -1, 0.6, 0.99, ramp(0.6, 0.99, 0.5, 0.44), ramp(0.6, 0.99, 0.508, 0.56), DARK, 0.007); end("glass", -1, 0.82, 0.97, 0.468, 0.505, RED, 0.012);
  } else if (c.id === "honda-accord") {
    // the front: a deep black grille from the bumper's foot up to a metal bar that runs from side to side over slim lamps
    const d = (x) => h - x, lo = (x) => 0.6 + d(x) * 0.2, hi = (x) => Math.min(cap(x), 0.7 + d(x) * 0.17), BAR = 0x7f868b, SMOKE = 0x39434a;
    for (const [a, b] of [[0, 0.45], [0.435, 0.56]]) end("trim", 1, a, b, (z) => (z < 0.44 ? 0.29 : 0.29 + (z - 0.44) * 2.6), 0.7, DARK, 0.006); end("trim", 1, 0.545, 1, 0.6, 0.7, DARK, 0.006); corner("trim", 1, 0.6, 0.7, DARK, 0.006); side("trim", h - 0.004, h - 0.52, lo, hi, DARK, 0.006, 2);
    if (fine) for (const y of [0.33, 0.37, 0.41, 0.56, 0.6, 0.64]) end("trim", 1, 0, 0.44, y, y + 0.008, 0x33383b, 0.011);
    end("trim", 1, 0, 1, 0.692, 0.738, BAR, 0.018); corner("trim", 1, 0.692, 0.738, BAR, 0.018); side("trim", h - 0.004, h - 0.46, (x) => 0.692 + d(x) * 0.17, (x) => 0.738 + d(x) * 0.12, BAR, 0.014, 1);
    end("glass", 1, 0.55, 1, 0.61, 0.688, SMOKE, 0.011); corner("glass", 1, 0.61, 0.688, SMOKE, 0.011); side("glass", h - 0.004, h - 0.49, (x) => lo(x) + 0.01, (x) => Math.max(lo(x) + 0.014, hi(x) - 0.01), SMOKE, 0.011, 2);
    for (const z of [0.58, 0.67, 0.76, 0.85, 0.94]) end("glass", 1, z, z + 0.055, 0.645, 0.68, 0xc6d0d5, 0.015); end("glass", 1, 0.58, 1, 0.615, 0.624, 0xd3dce0, 0.015); corner("glass", 1, 0.615, 0.624, 0xd3dce0, 0.015); side("glass", h - 0.03, h - 0.3, (x) => lo(x) + 0.03, (x) => lo(x) + 0.055, 0xc6d0d5, 0.015, 1);
    side("glass", h - 0.36, h - 0.47, (x) => lo(x) + 0.014, (x) => Math.max(lo(x) + 0.018, hi(x) - 0.012), AMBER, 0.015, 1);
    end("trim", 1, 0, 0.068, 0.6, 0.682, CHROME, 0.02); plate(1, 0.485, 0.022);
    end("trim", 1, 0.62, 0.99, 0.375, 0.445, DARK); end("glass", 1, 0.68, 0.95, 0.398, 0.42, LAMP, 0.014);          // a slim fog lamp in a flat slot
    // the tail: flat wedges, white toward the plate and red round the corner
    const e = (x) => x + h, tl = (x) => 0.8 + e(x) * 0.36, th = (x) => Math.min(cap(x), 0.975 + e(x) * 0.02);
    end("glass", -1, 0.42, 1, 0.8, 0.975, RED, 0.008); corner("glass", -1, 0.8, 0.975, RED); side("glass", -h + 0.004, -h + 0.38, tl, th, RED);
    end("glass", -1, 0.44, 0.7, 0.86, 0.945, 0xb9bfc2, 0.012); end("glass", -1, 0.77, 0.94, 0.862, 0.925, 0xb9bfc2, 0.012); end("trim", -1, 0.715, 0.723, 0.77, 0.985, 0x2a2c2e, 0.016);
    end("trim", -1, 0, 0.055, 0.915, 0.975, CHROME, 0.012); plate(-1, 0.805, 0.012); end("trim", -1, 0, 0.72, 0.7, 0.706, 0x141617, 0.005);
    end("glass", -1, 0.72, 1, 0.57, 0.586, DEEP, 0.01); corner("glass", -1, 0.57, 0.586, DEEP, 0.01); end("trim", -1, 0, 0.86, 0.29, ramp(0.6, 0.86, 0.375, 0.36), DARK); end("trim", -1, 0, 0.86, 0.386, 0.396, CHROME, 0.012);
    // bright trim over the windows and along the sill, and one long crease through the door handles
    side("trim", c.glass[0][0] - 0.1, c.glass[2][1], (x) => ring(x)[E][0] - 0.03, (x) => ring(x)[E][0] - 0.017, CHROME, 0.012, 1); side("trim", 0.95, -0.85, 0.262, 0.274, CHROME, 0.012, 1);
    crease(0.98, -1.95, 0.79, 0.9, 0.007, 0.1);
  } else if (c.id === "mazda-cx-5") {
    // a dark shield with a bright lower edge that runs on under the slim lamps
    const g0 = (z) => (z < 0.42 ? 0.55 : 0.55 + (z - 0.42) * 1.0), SMOKE = 0x4b555c, WINE = 0x86100d;
    for (const [a, b] of [[0, 0.42], [0.42, 0.66]]) { end("trim", 1, a, b, g0, ramp(0.4, 0.66, 0.866, 0.85), DARK); end("trim", 1, a, b, (z) => g0(z) - 0.026, (z) => g0(z) + 0.004, CHROME, 0.018); }
    if (fine) for (let i = 0; i < 6; i++) { const y = 0.6 + i * 0.042; end("trim", 1, 0, Math.min(0.6, 0.38 + (y - 0.55)), y, y + 0.007, 0x33373a, 0.012); }
    end("trim", 1, 0.66, 0.8, 0.752, 0.765, CHROME, 0.018);
    wrap("trim", 1, 0.63, 0.765, ramp(0.63, 1, 0.862, 0.84), 0.5, 0.25, 0.17, DARK, 0.005); wrap("glass", 1, 0.67, 0.776, ramp(0.67, 1, 0.85, 0.83), 0.44, 0.27, 0.17, SMOKE, 0.011);
    for (const g of [1, -1]) disc("glass", 1, 0.812, g * 0.76 * wn, 0.027, LAMP, 0.016); end("glass", 1, 0.86, 0.98, 0.79, 0.802, LAMP, 0.016); side("glass", h - 0.02, h - 0.3, (x) => 0.784 + (h - x) * 0.27, (x) => 0.794 + (h - x) * 0.27, LAMP, 0.015, 1);
    skirt(1, ramp(0.55, 1, 0.455, 0.42), PLASTIC); end("trim", 1, 0, 0.5, 0.375, 0.445, DARK, 0.015); end("trim", 1, 0.6, 0.94, 0.478, 0.5, DARK); plate(1, 0.475, 0.026);
    // the tail: slim lamps that come to a point, a black bumper
    wrap("trim", -1, 0.44, ramp(0.44, 0.72, 0.945, 0.872), 1.005, 0.44, 0.29, 0.1, DARK, 0.005); wrap("glass", -1, 0.48, ramp(0.48, 0.74, 0.957, 0.882), 0.996, 0.41, 0.29, 0.1, WINE, 0.011);
    for (const g of [1, -1]) { disc("glass", -1, 0.94, g * 0.82 * wt, 0.04, 0xc4211b, 0.015); disc("glass", -1, 0.94, g * 0.82 * wt, 0.026, DEEP, 0.018); } side("glass", -h + 0.02, -h + 0.3, (x) => 0.93 + (x + h) * 0.24, (x) => 0.945 + (x + h) * 0.24, 0xc4211b, 0.015, 1);
    plate(-1, 0.8, 0.012); if (fine) { end("trim", -1, 0, 0.8, 0.64, 0.647, 0x2a2c2e, 0.004); end("trim", -1, 0.8, 0.808, 0.64, 0.872, 0x2a2c2e, 0.004); }
    skirt(-1, 0.55, PLASTIC); wrap("glass", -1, 0.7, 0.505, 0.53, 0.1, 0, 0, DEEP, 0.015, 1); for (const g of [1, -1]) disc("trim", -1, 0.41, g * 0.62 * wt, 0.036, CHROME, 0.02);
  } else if (c.id === "dodge-journey") {
    // a cross in a bright frame between big clear lamps
    const CLEAR = 0xb4bec4;
    end("trim", 1, 0, 0.5, ramp(0.36, 0.5, 0.665, 0.715), 0.892, CHROME, 0.006); end("trim", 1, 0, 0.465, ramp(0.34, 0.465, 0.692, 0.735), 0.868, DARK, 0.011);
    if (fine) for (const y of [0.715, 0.74, 0.815, 0.84]) end("trim", 1, 0, 0.42, y, y + 0.006, 0x33373a, 0.014); end("trim", 1, 0, 0.47, 0.765, 0.795, CHROME, 0.019); end("trim", 1, 0, 0.036, 0.68, 0.88, CHROME, 0.021);
    wrap("trim", 1, 0.515, 0.705, ramp(0.515, 1, 0.892, 0.872), 0.44, 0.3, 0.14, DARK, 0.005); wrap("glass", 1, 0.53, 0.716, ramp(0.53, 1, 0.88, 0.862), 0.4, 0.3, 0.14, CLEAR, 0.011);
    for (const [z, r] of [[0.665, 0.052], [0.86, 0.056]]) for (const g of [1, -1]) { if (fine) disc("glass", 1, 0.795, g * z * wn, r, 0x8a959c, 0.015); disc("glass", 1, 0.795, g * z * wn, r * 0.72, LAMP, 0.018); }
    side("glass", h - 0.22, h - 0.37, (x) => 0.73 + (h - x) * 0.3, (x) => 0.85 + (h - x) * 0.13, AMBER, 0.015, 1);
    skirt(1, 0.385, PLASTIC); end("trim", 1, 0, 0.58, ramp(0.35, 0.58, 0.4, 0.43), 0.51, DARK); if (fine) for (const y of [0.435, 0.465]) end("trim", 1, 0, 0.54, y, y + 0.006, 0x33373a, 0.012);
    end("trim", 1, 0.68, 0.95, 0.4, ramp(0.68, 0.95, 0.51, 0.47), DARK); for (const g of [1, -1]) { disc("trim", 1, 0.452, g * 0.8 * wn, 0.043, 0x5d6164, 0.012); disc("glass", 1, 0.452, g * 0.8 * wn, 0.034, LAMP, 0.016); } plate(1, 0.585, 0.022);
    // the tail: wide lamps in two parts, on the tailgate and on the body
    end("glass", -1, 0.4, 0.665, 0.865, 1.035, RED); wrap("glass", -1, 0.685, 0.865, 1.035, 0.3, 0.22, 0.05, RED);
    if (fine) for (const y of [0.927, 0.968]) { end("glass", -1, 0.4, 0.665, y, y + 0.006, DEEP, 0.012); wrap("glass", -1, 0.685, y, y + 0.006, 0.2, 0.1, 0.1, DEEP, 0.012, 1); }
    end("glass", -1, 0.42, 0.65, 0.936, 0.965, 0xd8b4ae, 0.012); if (fine) wrap("glass", -1, 0.7, 0.936, 0.965, 0.17, 0.1, 0.1, 0xc8675e, 0.012, 1);
    end("trim", -1, 0, 0.37, 0.985, 1.0, CHROME, 0.011); plate(-1, 0.885, 0.012);
    if (fine) end("trim", -1, 0.672, 0.679, 0.7, 1.04, 0x2a2c2e, 0.004); wrap("trim", -1, 0, 0.69, 0.697, 0.5, 0, 0, 0x2a2c2e, 0.004, 1);
    skirt(-1, 0.385, PLASTIC); if (fine) wrap("glass", -1, 0.8, 0.5, 0.53, 0.08, 0, 0, DEEP, 0.01, 1);
  } else {
    // seven slots between round lamps, a black bumper with a lamp near each end
    for (let i = 0; i < 4; i++) { const z = i * 0.107 / wn, w = 0.029 / wn; end("trim", 1, i ? z - w : 0, z + w, 0.735, 0.915, DARK); }
    for (const g of [1, -1]) { const z = g * (wn - 0.155); disc("trim", 1, 0.825, z, 0.116, 0x6b7175, 0.007); disc("trim", 1, 0.825, z, 0.108, CHROME, 0.01); disc("glass", 1, 0.825, z, 0.098, 0xaeb8be, 0.014); disc("glass", 1, 0.825, z, 0.052, LAMP, 0.018); }
    wrap("glass", 1, 0.86, 0.645, 0.7, 0.2, 0, 0, AMBER, 0.01, 1);
    skirt(1, 0.6, PLASTIC); end("trim", 1, 0, 0.5, 0.41, 0.49, DARK, 0.015); for (const g of [1, -1]) { disc("trim", 1, 0.515, g * 0.68 * wn, 0.057, DARK, 0.015); disc("trim", 1, 0.515, g * 0.68 * wn, 0.05, CHROME, 0.018); disc("glass", 1, 0.515, g * 0.68 * wn, 0.042, LAMP, 0.022); } plate(1, 0.6, 0.022);
    // the tail: tall upright lamps, a step pad on the bumper
    wrap("glass", -1, 0.79, 0.735, 1.055, 0.15, 0, 0, RED); wrap("glass", -1, 0.79, 0.735, 0.865, 0.15, 0, 0, 0x74100d, 0.012); end("glass", -1, 0.83, 0.96, 0.785, 0.84, LENS, 0.016); wrap("glass", -1, 0.79, 0.865, 0.873, 0.15, 0, 0, DEEP, 0.016, 1);
    plate(-1, 0.86, 0.012); box("paint", -h + 0.004, 0.99, 0, 0.022, 0.022, 0.36, 0); end("trim", -1, 0, 0.86, 0.655, 0.7, PLASTIC, 0.012); skirt(-1, 0.53, PLASTIC);
    if (fine) end("trim", -1, 0.77, 0.777, 0.7, 1.06, 0x2a2c2e, 0.004);
  }
  end("glass", -1, 0, 0, 0, 0, RED); over("glass", c.rear[1] + 0.045, c.rear[1] + 0.02, 0.2, RED, -0.2, 0.012);     // the high brake light

  /* mirrors, rails, floor, wheels */
  const mx = c.glass[0][0] - 0.03, my = belt(mx) + 0.095;
  for (const s of [1, -1]) {
    const mz = s * (wide(mx) + 0.1); if (c.refined) { const [a, b, d, c0] = c.mirror ?? [0.085, 0.064, 0.108]; blob(c0 ? "trim" : "paint", mx + 0.015, my, mz, a, b, d, c0 ?? 0, 0.045); quad("trim", [mx - 0.041, my - 0.046, mz - 0.08], [mx - 0.041, my - 0.046, mz + 0.08], [mx - 0.041, my + 0.046, mz + 0.08], [mx - 0.041, my + 0.046, mz - 0.08], [-1, 0, 0], 0x59636a); } else box("paint", mx + 0.02, my, mz, 0.05, 0.068, 0.098, 0, 0.7); if (!c.refined) box("trim", mx - 0.034, my, mz, 0.004, 0.056, 0.085, 0x59636a); c.refined ? box("trim", mx + 0.02, my - 0.045, s * (wide(mx) + 0.02), 0.026, 0.01, 0.06, PLASTIC) : box("trim", mx + 0.02, my - 0.075, s * (wide(mx) + 0.01), 0.03, 0.018, 0.07, PLASTIC);
    if (c.rails) {                                                     // one bar along the roof, its ends running down into it
      const n = fine ? 16 : 5, [a, b] = c.rails, at = (i, j, up) => { const x = a + (b - a) * i / n, r = ring(x), e = Math.min(1, Math.min(i, n - i) / n * 8); return [x, r[E + 1][0] - 0.012 + up * (0.012 + 0.04 * e), s * (r[E + 1][1] * 0.98 + j * (up ? 0.015 : 0.02))]; };
      for (let i = 0; i < n; i++) { quad("trim", at(i, -1, 1), at(i + 1, -1, 1), at(i + 1, 1, 1), at(i, 1, 1), [0, 1, 0], PLASTIC); for (const j of [1, -1]) quad("trim", at(i, j, 0), at(i + 1, j, 0), at(i + 1, j, 1), at(i, j, 1), [0, 0.1, s * j], PLASTIC); }
    }
    for (const a of c.ax) {
      const n = fine ? (c.refined ? 40 : 28) : 10, z = s * (hw - 0.012), zi = s * (hw - 0.23), zb = s * (hw - 0.3), O = [0, 0, s], q = (r, j, zz) => [a + r * Math.cos(j / n * 6.2832), c.r + r * Math.sin(j / n * 6.2832), zz], lap = (r0, z0, r1, z1, i, c0, hint = O) => quad("trim", q(r0, i, z0), q(r0, i + 1, z0), q(r1, i + 1, z1), q(r1, i, z1), hint, c0);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n * 6.2832, out = [Math.cos(t), Math.sin(t), 0];
        lap(c.r, zi, c.r, z - s * 0.025, i, 0x151617, out); lap(c.r, z - s * 0.025, c.r * 0.93, z, i, 0x1c1d1f); lap(c.r * 0.93, z, c.r * 0.72, z - s * 0.004, i, 0x18191b); lap(c.r * 0.72, z - s * 0.002, c.r * 0.65, z - s * 0.012, i, c.duo ? 0x8a8f93 : 0xb2b6b9); lap(c.r * 0.65, z - s * 0.012, c.r * 0.62, z - s * 0.08, i, c.duo ? 0x1d1f21 : 0x5d6164, [-out[0], -out[1], 0]);
        tri("trim", [a, c.r, z - s * 0.08], q(c.r * 0.63, i, z - s * 0.08), q(c.r * 0.63, i + 1, z - s * 0.08), O, 0x131415); if (fine) lap(c.r * 0.42, z - s * 0.07, 0.05, z - s * 0.07, i, c.duo ? 0x25282a : 0x6f7376);
        { const back = (j) => { const p = q(c.flare ? (R + 0.03) / Math.cos(Math.PI / n) : R + 0.012, j, zb); return [p[0], Math.max(p[1], c.sill), zb]; }; tri("trim", [a, c.r, zb], back(i), back(i + 1), O, 0x08090a); } if (!c.flare && c.r + R * Math.sin(t) > c.sill - 0.03) { const lip = (j) => { const [x, y] = q(fine ? R + 0.004 : R / Math.cos(Math.PI / n), j, 0), v = Math.max(y, low(x)); return [[x, Math.max(y, c.sill), s * (sideZ(x, v) + (fine && !c.refined ? 0.009 : -0.008))], [x, Math.max(y, c.sill), zb]]; }, [a0, a1] = lip(i), [b0, b1] = lip(i + 1); quad("trim", a0, b0, b1, a1, [-out[0], -out[1], 0], 0x08090a); }
      }
      const [count, w0, w1, twin] = c.rim; for (let i = 0; i < count; i++) for (let k = 0; k < twin; k++) { const t = i / count * 6.2832 + 0.3 + (twin > 1 ? (k - 0.5) * 0.36 : 0), u = [Math.cos(t), Math.sin(t)], p = (r, w, zz) => [a + u[0] * r - u[1] * w, c.r + u[1] * r + u[0] * w, zz], [i0, i1, r1] = [w0 / twin, (w1 + w0 * 0.3) / twin, c.r * 0.66]; quad("trim", p(0.03, -i0, z - s * 0.028), p(0.03, i0, z - s * 0.028), p(r1, i1, z - s * 0.01), p(r1, -i1, z - s * 0.01), O, c.duo ? 0xb4b9bd : c.refined ? 0x969ba0 : 0xc0c4c7); if (fine) for (const g of [1, -1]) quad("trim", p(0.03, g * i0, z - s * 0.028), p(r1, g * i1, z - s * 0.01), p(r1, g * i1, z - s * 0.05), p(0.03, g * i0, z - s * 0.06), [-u[1] * g, u[0] * g, 0], c.duo ? 0x1d1f21 : 0x7d8184); }
      for (let i = 0; i < 10; i++) { const e = (j) => [a + 0.062 * Math.cos(j / 10 * 6.2832), c.r + 0.062 * Math.sin(j / 10 * 6.2832), z - s * 0.024]; tri("trim", [a, c.r, z - s * 0.016], e(i), e(i + 1), O, 0xa9adb0); }
    }
  }
  quad("trim", [h - 0.2, 0.012, -hw + 0.12], [h - 0.2, 0.012, hw - 0.12], [-h + 0.2, 0.012, hw - 0.12], [-h + 0.2, 0.012, -hw + 0.12], [0, 1, 0], 0x050607);     // the shade right under the car
  quad("trim", [h - 0.1, c.sill + 0.07, -0.55], [h - 0.1, c.sill + 0.07, 0.55], [-h + 0.1, c.sill + 0.07, 0.55], [-h + 0.1, c.sill + 0.07, -0.55], [0, -1, 0], 0x0b0c0d);
  if (c.refined) {                                                    // round the shading where laid-on pieces meet at a shallow angle
    const at = new Map(), key = (k, c0, q) => k + c0 + q.slice(0, 3).map((v) => Math.round(v * 5000)).join(), laid = skin.filter((q) => q.laid);
    for (const { k, c0, Q } of laid) for (const q of Q) { const t = key(k, c0, q); at.has(t) ? at.get(t).push(q.slice(3)) : at.set(t, [q.slice(3)]); }
    for (const f of laid) f.Q = f.Q.map((q) => { const s = [0, 0, 0]; for (const n of at.get(key(f.k, f.c0, q))) if (n[0] * q[3] + n[1] * q[4] + n[2] * q[5] > 0.72) for (const i of [0, 1, 2]) s[i] += n[i]; const l = Math.hypot(...s) || 1; return [q[0], q[1], q[2], s[0] / l, s[1] / l, s[2] / l]; });
  }
  for (const { k, c0, Q } of skin) { const W = Q.map(warp); col.set(c0 ?? 0xffffff); for (let i = 1; i + 1 < Q.length; i++) { if (V(W[i]).sub(V(W[0])).cross(V(W[i + 1]).sub(V(W[0]))).lengthSq() < 1e-13) continue; for (const j of [0, i, i + 1]) { parts[k][0].push(...W[j]); parts[k][1].push(Q[j][3], Q[j][4], Q[j][5]); if (k !== "paint") parts[k][2].push(col.r, col.g, col.b); } } }
  return Object.fromEntries(Object.entries(parts).map(([k, [p, n, q]]) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); if (q.length) g.setAttribute("color", new THREE.Float32BufferAttribute(q, 3)); return [k, g]; }));
}

const made = new Map();                                              // shapes are drawn once and shared
const shapeOf = (THREE, kind, near) => { const k = kind + (near ? "+" : "-"); if (!made.has(k)) made.set(k, shape(THREE, CARS[kind], near)); return made.get(k); };
const kindOf = (k) => (typeof k === "string" ? CARS.findIndex((c) => c.id === k) : k ?? 0);
const looks = (THREE) => {                                           // a small sky for the paint and the glass to mirror
  const w = 64, d = new Uint8Array(w * 32 * 4), px = (i, r, g, b) => d.set([r, g, b, 255], i * 4);
  for (let y = 0; y < 32; y++) for (let x = 0; x < w; x++) { const e = (y - 15.5) / 16; e < -0.04 ? px(y * w + x, 88, 88, 84) : e < 0.1 ? px(y * w + x, 128 + 18 * Math.sin(x * 2.1), 128 + 14 * Math.sin(x * 1.3), 126) : px(y * w + x, 206 - 110 * e, 222 - 80 * e, 240 - 30 * e); }
  const sky = new THREE.DataTexture(d, w, 32); sky.mapping = THREE.EquirectangularReflectionMapping; sky.colorSpace = THREE.SRGBColorSpace; sky.magFilter = sky.minFilter = THREE.LinearFilter; sky.needsUpdate = true;
  return { paint: new THREE.MeshStandardMaterial({ name: "car-paint", roughness: 0.28, metalness: 0.1, envMap: sky, envMapIntensity: 0.6 }), glass: new THREE.MeshStandardMaterial({ name: "car-glass", vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, roughness: 0.08, metalness: 0.1, envMap: sky, envMapIntensity: 0.8 }), trim: new THREE.MeshStandardMaterial({ name: "car-trim", vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, roughness: 0.55 }) };
};

// many cars, instanced by kind, detail and 400 m square: cars = [{ x, z, y = 0, heading (radians, 0 faces +x), kind, color, near }]
export function buildCars({ THREE, cars, cell = 400 }) {
  const mat = looks(THREE), group = new THREE.Group(), sets = new Map(), o = new THREE.Object3D(), c = new THREE.Color(); group.name = "cars";
  for (const q of cars) { const k = [Math.floor(q.x / cell), Math.floor(q.z / cell), kindOf(q.kind), q.near === false ? 0 : 1].join(); sets.has(k) ? sets.get(k).push(q) : sets.set(k, [q]); }
  for (const [k, l] of sets) { const [, , kind, near] = k.split(",").map(Number), g = shapeOf(THREE, kind, !!near); for (const part of ["paint", "glass", "trim"]) {
    const M = new THREE.InstancedMesh(g[part], mat[part], l.length); M.name = CARS[kind].id + "-" + part;
    l.forEach((q, i) => { o.position.set(q.x, q.y || 0, q.z); o.rotation.set(0, q.heading || 0, 0); o.updateMatrix(); M.setMatrixAt(i, o.matrix); if (part === "paint") M.setColorAt(i, c.set(q.color ?? PAINT[i % PAINT.length])); });
    M.castShadow = part !== "glass"; M.receiveShadow = true; M.computeBoundingSphere(); group.add(M); } }
  return { group };
}

// one car, as plain meshes
export function buildCar({ THREE, kind = 0, color = 0xa9adb0, near = true, materials } = {}) {
  const k = kindOf(kind), mat = materials || looks(THREE), g = shapeOf(THREE, k, near), group = new THREE.Group(); group.name = CARS[k].id;
  for (const part of ["paint", "glass", "trim"]) { const m = part === "paint" ? mat.paint.clone() : mat[part]; if (part === "paint") { m.color.set(color); m.name = CARS[k].id + "-paint"; } const M = new THREE.Mesh(g[part], m); M.name = CARS[k].id + "-" + part; M.castShadow = part !== "glass"; M.receiveShadow = true; group.add(M); }
  return group;
}

// all four side by side, for the library's stills and GLB
export function buildChicagoCars({ THREE, near = true } = {}) {
  const group = new THREE.Group(), materials = looks(THREE); group.name = "chicago-cars";
  CAR_KINDS.forEach((c, i) => { const g = buildCar({ THREE, kind: i, near, materials, color: [0xa9adb0, 0x9b1c1c, 0x1f3b63, 0x2f4538][i] }); g.position.z = (i - 1.5) * 3.2; group.add(g); });
  return group;
}
