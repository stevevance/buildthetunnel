/*
 * Four cars, each body smooth and in any color, glass, lights, wheels and trim apart from the paint so they keep their own colors.
 * The four were drawn at random from the 100 makes and models most often in Chicago crashes (City crash data, vehicles; NOTES.md):
 * Honda Civic (#4), Dodge Journey (#37), Jeep Patriot (#48), Mazda CX-5 (#66). Lengths, widths, heights and wheelbases are the makers';
 * the shapes are drawn by eye from open photos (refs/SOURCES.md). No badges. Metres; x is forward, y up, 0 on the road.
 */
const DARK = 0x121416, GLASS = 0x10161b, RED = 0xb3140f, LAMP = 0xe8edf0, CHROME = 0xb9bec2, PLASTIC = 0x26282a;
const CARS = [
  { name: "Honda Civic", L: 4.63, W: 1.8, ax: [1.42, -1.28], r: 0.325, sill: 0.2, nose: 0.17, tail: 0.13, lean: 0.36, clad: 0.05,
    top: [[2.315, 0.68], [2.27, 0.75], [2, 0.85], [1.6, 0.93], [1.2, 0.985], [0.35, 1.34], [-0.05, 1.41], [-0.45, 1.416], [-0.95, 1.36], [-1.45, 1.22], [-1.9, 1.09], [-2.15, 1.07], [-2.27, 1.03], [-2.315, 0.93]],
    belt: [[2.315, 0.62], [2, 0.76], [1.2, 0.9], [0, 0.94], [-1.4, 0.99], [-2.1, 0.99], [-2.315, 0.87]], screen: [1.1, 0.36], rear: [-1.82, -1.0], glass: [[0.86, -0.12], [-0.2, -1.0], [-1.07, -1.5]],
    head: [0.57, 0.65, 0.42], tailLamp: [0.76, 0.9, 0.36], grille: [[0.5, 0.63, 0.62, DARK], [0.25, 0.38, 0.72, DARK], [0.635, 0.665, 0.42, CHROME]] },
  { name: "Mazda CX-5", L: 4.55, W: 1.84, ax: [1.36, -1.34], r: 0.355, sill: 0.25, nose: 0.17, tail: 0.12, lean: 0.33, clad: 0.13,
    top: [[2.275, 0.84], [2.22, 0.94], [1.9, 1.04], [1.45, 1.1], [1.15, 1.14], [0.4, 1.53], [0, 1.64], [-0.6, 1.68], [-1.3, 1.65], [-1.75, 1.585], [-1.98, 1.33], [-2.16, 1.13], [-2.275, 1.03]],
    belt: [[2.275, 0.78], [1.9, 0.94], [1.1, 1.05], [-0.8, 1.09], [-1.7, 1.14], [-2.1, 1.05], [-2.275, 0.96]], screen: [1.07, 0.4], rear: [-2.05, -1.82], glass: [[0.8, -0.12], [-0.2, -1.02], [-1.1, -1.55]],
    head: [0.72, 0.81, 0.36], tailLamp: [0.86, 0.98, 0.34], grille: [[0.52, 0.83, 0.46, DARK], [0.26, 0.4, 0.74, PLASTIC], [0.49, 0.52, 0.5, CHROME]] },
  { name: "Dodge Journey", L: 4.888, W: 1.834, ax: [1.47, -1.42], r: 0.355, sill: 0.25, nose: 0.13, tail: 0.09, lean: 0.27, clad: 0.05, rails: [0.1, -1.6],
    top: [[2.444, 0.86], [2.4, 0.95], [2.05, 1.05], [1.55, 1.12], [1.25, 1.155], [0.5, 1.55], [0.1, 1.66], [-0.6, 1.69], [-1.5, 1.665], [-2, 1.61], [-2.2, 1.35], [-2.34, 1.14], [-2.444, 1.05]],
    belt: [[2.444, 0.8], [2, 0.96], [1.2, 1.06], [-1, 1.08], [-2, 1.1], [-2.3, 1.06], [-2.444, 0.98]], screen: [1.17, 0.5], rear: [-2.26, -2.05], glass: [[0.86, -0.08], [-0.17, -1.05], [-1.13, -1.92]],
    head: [0.69, 0.83, 0.4], tailLamp: [0.84, 1.02, 0.42], grille: [[0.66, 0.87, 0.42, DARK], [0.75, 0.78, 0.42, CHROME], [0.66, 0.87, 0.02, CHROME], [0.3, 0.42, 0.5, DARK]] },
  { name: "Jeep Patriot", L: 4.41, W: 1.756, ax: [1.32, -1.315], r: 0.345, sill: 0.27, nose: 0.06, tail: 0.05, lean: 0.17, clad: 0.17, square: 1, rails: [0.15, -1.7],
    top: [[2.205, 0.95], [2.17, 1.03], [1.9, 1.075], [1.3, 1.12], [1.05, 1.135], [0.55, 1.55], [0.35, 1.625], [-0.4, 1.655], [-1.5, 1.64], [-1.92, 1.6], [-2.04, 1.36], [-2.13, 1.12], [-2.205, 1.08]],
    belt: [[2.205, 0.9], [1.9, 1.02], [1, 1.07], [-1.8, 1.09], [-2.205, 1.02]], screen: [1.0, 0.57], rear: [-2.085, -1.95], glass: [[0.72, -0.1], [-0.2, -0.95], [-1.08, -1.72]],
    head: [0.72, 0.92, 0, 1], tailLamp: [0.72, 1.02, 0.17], grille: [[0.24, 0.56, 0.84, PLASTIC], ...[-3, -2, -1, 0, 1, 2, 3].map((i) => [0.73, 0.92, 0.028, DARK, i * 0.105])] },
];
export const PAINT = [0xe9e9e7, 0xe9e9e7, 0xd2d4d5, 0xa9adb0, 0xa9adb0, 0x6d7276, 0x4a4e52, 0x17191b, 0x17191b, 0x202326, 0x7a1719, 0x9b1c1c, 0x1f3b63, 0x2c5a86, 0x71695c, 0x2f4538];

// a curve through points given front to back, without overshoot
const curve = (P) => { const p = [...P].reverse(), n = p.length, d = p.slice(1).map((q, i) => (q[1] - p[i][1]) / (q[0] - p[i][0])), m = p.map((_, i) => (i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])));
  return (x) => { if (x <= p[0][0]) return p[0][1]; if (x >= p[n - 1][0]) return p[n - 1][1]; let i = 0; while (x > p[i + 1][0]) i++; const h = p[i + 1][0] - p[i][0], t = (x - p[i][0]) / h, u = 1 - t; return p[i][1] * (1 + 2 * t) * u * u + m[i] * h * t * u * u + p[i + 1][1] * t * t * (3 - 2 * t) - m[i + 1] * h * t * t * u; }; };

function shape(THREE, c, fine) {
  const top = curve(c.top), belt = curve(c.belt), h = c.L / 2, col = new THREE.Color(), R = c.r + 0.065;
  const wide = (x) => { const k = x > 0 ? c.nose : c.tail, d = Math.max(0, 1 - (h - Math.abs(x)) / (c.square ? 0.35 : 0.75)); const e = Math.max(0, 1 - (h - Math.abs(x)) / 0.13); return c.W / 2 * (1 - k * d * d) - (c.square ? 0.05 : 0.11) * e * e; };
  const low = (x) => { let y = c.sill + 0.1 * Math.max(0, 1 - (h - Math.abs(x)) / 0.25); for (const a of c.ax) { const d = Math.abs(x - a); if (d < R) y = Math.max(y, c.r + Math.sqrt(R * R - d * d)); } return y; };
  const ring = (x) => {                                             // half of a cross-section, from the sill up over to the middle
    const y0 = low(x), b = belt(x), t = top(x), w = wide(x), H = Math.max(0.02, t - b), e = Math.min(0.075, H * 0.5), wb = w * 0.955, wr = wb - 0.02 - c.lean * Math.max(0, H - e), y2 = Math.max(b - 0.13, y0 + 0.02);
    return [[y0, w * (y0 > c.sill + 0.15 ? 1 : 0.955)], [Math.max(y0 + 0.01, y0 + (y2 - y0) * 0.45), w], [y2, w], [Math.max(b, y2 + 0.01), wb], [t - e, wr], [t - e * 0.22, wr * 0.86], [t, 0]];
  };
  const xs = new Set([h, -h, ...(fine ? [0.012, 0.035, 0.07, 0.11] : [0.05]).flatMap((k) => [h - k, k - h]), ...c.ax.flatMap((a) => (fine ? [-1, -0.96, -0.85, -0.65, -0.35, 0, 0.35, 0.65, 0.85, 0.96, 1] : [-1, -0.7, 0, 0.7, 1]).map((k) => a + k * R * 1.001)), ...c.top.map((p) => p[0])]);
  if (fine) for (let x = -h; x < h; x += 0.14) xs.add(x);
  const X = [...xs].filter((x) => Math.abs(x) <= h).sort((a, b) => a - b).filter((x, i, a) => !i || x - a[i - 1] > 0.004);
  /* the painted body */
  const P = [], I = [], m = 13; for (const x of X) { const r = ring(x); for (let i = 0; i < 7; i++) P.push(x, r[i][0], -r[i][1]); for (let i = 5; i >= 0; i--) P.push(x, r[i][0], r[i][1]); }
  for (let i = 0; i + 1 < X.length; i++) for (let j = 0; j + 1 < m; j++) { const a = i * m + j, b = a + m; I.push(a, b, a + 1, b, b + 1, a + 1); }
  for (const e of [0, X.length - 1]) { const o = P.length / 3; for (let j = 0; j < m; j++) P.push(...P.slice((e * m + j) * 3, (e * m + j) * 3 + 3)); for (let j = 1; j + 1 < m; j++) e ? I.push(o, o + j + 1, o + j) : I.push(o, o + j, o + j + 1); }
  const paint = new THREE.BufferGeometry(); paint.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); paint.setIndex(I);
  /* everything that isn't painted: triangles with an outward hint */
  const parts = { glass: [[], [], []], trim: [[], [], []] }, V = (p) => new THREE.Vector3(...p);
  const tri = (k, A, B, C, hint, c0) => { const n = V(B).sub(V(A)).cross(V(C).sub(V(A))); if (n.lengthSq() < 1e-12) return; n.normalize(); if (n.dot(V(hint)) < 0) { n.negate(); [B, C] = [C, B]; } col.set(c0); for (const q of [A, B, C]) { parts[k][0].push(...q); parts[k][1].push(n.x, n.y, n.z); parts[k][2].push(col.r, col.g, col.b); } };
  const quad = (k, A, B, C, D, hint, c0) => { tri(k, A, B, C, hint, c0); tri(k, A, C, D, hint, c0); };
  const box = (k, x, y, z, a, b, d, c0) => { for (const s of [1, -1]) { quad(k, [x + s * a, y - b, z - d], [x + s * a, y + b, z - d], [x + s * a, y + b, z + d], [x + s * a, y - b, z + d], [s, 0, 0], c0); quad(k, [x - a, y + s * b, z - d], [x + a, y + s * b, z - d], [x + a, y + s * b, z + d], [x - a, y + s * b, z + d], [0, s, 0], c0); quad(k, [x - a, y - b, z + s * d], [x + a, y - b, z + s * d], [x + a, y + b, z + s * d], [x - a, y + b, z + s * d], [0, 0, s], c0); } };
  const sideZ = (x, y) => { const r = ring(x); for (let i = 0; i < 5; i++) if (y <= r[i + 1][0] || i === 4) { const k = Math.min(1, Math.max(0, (y - r[i][0]) / Math.max(1e-4, r[i + 1][0] - r[i][0]))); return r[i][1] + (r[i + 1][1] - r[i][1]) * k; } };
  const side = (k, x0, x1, lo, hi, c0, out = 0.008, m = 2) => { const [p0, p1] = [Math.min(x0, x1), Math.max(x0, x1)], cut = [p0, ...X.filter((x) => x > p0 + 0.004 && x < p1 - 0.004), p1], n = cut.length - 1; for (let i = 0; i < n; i++) { const a = cut[i], b = cut[i + 1], f = (x, g) => g(x); for (let j = 0; j < m; j++) for (const s of [1, -1]) { const p = (x, t) => { const l = f(x, lo), u = Math.max(l, f(x, hi)), y = l + (u - l) * t; return [x, y, s * (sideZ(x, y) + out)]; }; quad(k, p(a, j / m), p(b, j / m), p(b, (j + 1) / m), p(a, (j + 1) / m), [0, 0.1, s], c0); } } };
  const over = (k, x0, x1, f, c0) => { const n = fine ? 7 : 2, w = [-1, -0.86, -0.4, 0.4, 0.86, 1], at = (x, t) => { const r = ring(x), z = t * r[4][1] * f, a = Math.abs(z), y = a > r[5][1] ? r[5][0] + (r[4][0] - r[5][0]) * (a - r[5][1]) / Math.max(1e-4, r[4][1] - r[5][1]) : t === 0 ? r[6][0] : r[6][0] + (r[5][0] - r[6][0]) * a / r[5][1], d = (top(x + 0.01) - top(x - 0.01)) / 0.02, l = Math.hypot(d, 1); return [x - d / l * 0.009, y + 0.009 / l, z]; };
    for (let i = 0; i < n; i++) for (let j = 0; j + 1 < w.length; j++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; quad(k, at(a, w[j]), at(b, w[j]), at(b, w[j + 1]), at(a, w[j + 1]), [x0 > 0 ? 1 : -1, 1, 0], c0); } };
  const end = (k, s, y0, y1, z0, z1, c0, out = 0.008) => (y0 = Math.max(y0, c.sill + 0.105)) < y1 && quad(k, [s * (h + out), y0, z0], [s * (h + out), y0, z1], [s * (h + out), y1, z1], [s * (h + out), y1, z0], [s, 0, 0], c0);
  over("glass", c.screen[0], c.screen[1], 0.93, GLASS); over("glass", c.rear[0], c.rear[1], 0.9, GLASS);
  for (const [a, b] of c.glass) side("glass", a, b, (x) => belt(x) + 0.03, (x) => { const r = ring(x); return r[4][0] - 0.035; }, GLASS);
  side("trim", c.glass[0][0] + 0.12, c.glass[2][1] - 0.1, (x) => belt(x) + 0.005, (x) => belt(x) + 0.022, c.square ? PLASTIC : CHROME);
  side("trim", h - 0.02, -h + 0.02, low, (x) => low(x) + c.clad, PLASTIC, 0.012);
  if (fine) for (const x of [0.98, c.glass[1][0] + 0.04, c.glass[1][1] - 0.02]) side("trim", x - 0.006, x + 0.006, (y) => Math.max(low(y) + c.clad, c.sill + 0.12), (y) => belt(y) - 0.01, 0x1c1e20, 0.007, 8);
  if (fine) for (const [a, b] of c.glass.slice(0, 2)) side("trim", b + 0.1, b + 0.27, () => belt(b) - 0.115, () => belt(b) - 0.085, c.square ? PLASTIC : 0x8f9498, 0.022);
  /* lights, grille, plate */
  const wn = wide(h) * 0.955, wt = wide(-h) * 0.955, [ha, hb, hl, round] = c.head, [ta, tb, tl] = c.tailLamp;
  for (const s of [1, -1]) {
    if (round) { const n = 14, z = s * (wn - 0.17), y = (ha + hb) / 2; for (let i = 0; i < n; i++) { const q = (r, o, j) => [h + o, y + r * Math.sin(j / n * 6.2832), z + r * Math.cos(j / n * 6.2832)]; tri("trim", [h + 0.008, y, z], q(0.115, 0.008, i), q(0.115, 0.008, i + 1), [1, 0, 0], CHROME); tri("glass", [h + 0.014, y, z], q(0.095, 0.014, i), q(0.095, 0.014, i + 1), [1, 0, 0], LAMP); } end("glass", 1, 0.68, 0.74, s * (wn - 0.05), s * (wn - 0.16), 0xd77a1c, 0.016); }
    else { end("glass", 1, ha, hb, s * wn * 0.66, s * wn, LAMP); end("trim", 1, ha - 0.012, hb + 0.01, s * wn * 0.64, s * wn, DARK, 0.004); }
    end("glass", -1, ta, tb, s * wt * (c.square ? 0.8 : 0.55), s * wt, RED); end("trim", -1, 0.44, 0.49, s * wt * 0.7, s * wt * 0.92, 0x6d1210);
  }
  if (!round) side("glass", h - 0.005, h - hl, (x) => ha + (h - x) * 0.12, (x) => Math.min(belt(x) + 0.03, hb + (h - x) * 0.14), LAMP);
  side("glass", -h + 0.005, -h + tl, (x) => ta + (x + h) * 0.16, (x) => Math.min(belt(x) + 0.03, tb + (x + h) * 0.1), RED);
  c.grille.forEach(([a, b, w, c0, z = 0], i) => end("trim", 1, a, b, z - w * (w < 0.1 ? 1 : wn), z + w * (w < 0.1 ? 1 : wn), c0, 0.01 + i * 0.002));
  end("trim", 1, 0.42, 0.54, -0.15, 0.15, 0xdfe3e6, 0.03); end("trim", -1, 0.66, 0.79, -0.16, 0.16, 0xdfe3e6, 0.02); end("trim", -1, c.sill + 0.02, c.sill + 0.17 + c.clad, -wt * 0.95, wt * 0.95, PLASTIC);
  /* mirrors, rails, floor, wheels */
  for (const s of [1, -1]) {
    const mx = c.glass[0][0] - 0.03, my = belt(mx) + 0.09; box("trim", mx, my, s * (wide(mx) + 0.1), 0.055, 0.075, 0.1, PLASTIC);
    if (c.rails) { const n = 5, [a, b] = c.rails; for (let i = 0; i < n; i++) { const x = a + (b - a) * (i + 0.5) / n; box("trim", x, top(x) + 0.03, s * (ring(x)[5][1] * 0.98), Math.abs(b - a) / n / 2, 0.016, 0.02, PLASTIC); } }
    for (const a of c.ax) {
      const n = fine ? 22 : 10, z = s * (c.W / 2 - 0.015), zi = s * (c.W / 2 - 0.24), P2 = (r, j, zz) => [a + r * Math.cos(j / n * 6.2832), c.r + r * Math.sin(j / n * 6.2832), zz], O = [0, 0, s];
      for (let i = 0; i < n; i++) {
        const mid = (i + 0.5) / n * 6.2832; quad("trim", P2(c.r, i, zi), P2(c.r, i + 1, zi), P2(c.r, i + 1, z - s * 0.02), P2(c.r, i, z - s * 0.02), [Math.cos(mid), Math.sin(mid), 0], 0x17181a); quad("trim", P2(c.r, i, z - s * 0.02), P2(c.r, i + 1, z - s * 0.02), P2(c.r * 0.7, i + 1, z), P2(c.r * 0.7, i, z), O, 0x1a1b1d);
        quad("trim", P2(c.r * 0.7, i, z + s * 0.002), P2(c.r * 0.7, i + 1, z + s * 0.002), P2(c.r * 0.62, i + 1, z - s * 0.01), P2(c.r * 0.62, i, z - s * 0.01), O, 0xa4a8ab); tri("trim", [a, c.r, z - s * 0.03], P2(c.r * 0.63, i, z - s * 0.03), P2(c.r * 0.63, i + 1, z - s * 0.03), O, 0x2b2d2f);
        quad("trim", P2(R + 0.01, i, s * (c.W / 2 - 0.3)), P2(R + 0.01, i + 1, s * (c.W / 2 - 0.3)), P2(0, i + 1, s * (c.W / 2 - 0.3)), P2(0, i, s * (c.W / 2 - 0.3)), O, 0x0b0c0d);
        const up = c.r + R * Math.sin(mid) > c.sill + 0.05; if (up) quad("trim", P2(R + 0.004, i, z - s * 0.05), P2(R + 0.004, i + 1, z - s * 0.05), P2(R, i + 1, s * (c.W / 2 - 0.3)), P2(R, i, s * (c.W / 2 - 0.3)), [-Math.cos(mid), -Math.sin(mid), 0], 0x0b0c0d);
      }
      for (let i = 0; i < 5; i++) { const t = i / 5 * 6.2832 + a, u = [Math.cos(t), Math.sin(t)], q = (r, w, zz) => [a + u[0] * r - u[1] * w, c.r + u[1] * r + u[0] * w, zz]; for (const k of [1, -1]) quad("trim", q(0.02, k * 0.035, z - s * 0.012), q(c.r * 0.64, k * 0.045, z - s * 0.004), q(c.r * 0.64, k * 0.012, z - s * 0.004), q(0.02, k * 0.004, z - s * 0.012), O, 0xb4b8bb); }
      for (let i = 0; i < 8; i++) { const q = (j) => [a + 0.05 * Math.cos(j / 8 * 6.2832), c.r + 0.05 * Math.sin(j / 8 * 6.2832), z - s * 0.006]; tri("trim", [a, c.r, z - s * 0.004], q(i), q(i + 1), O, 0x9da1a4); }
    }
  }
  quad("trim", [h - 0.2, 0.012, -c.W / 2 + 0.12], [h - 0.2, 0.012, c.W / 2 - 0.12], [-h + 0.2, 0.012, c.W / 2 - 0.12], [-h + 0.2, 0.012, -c.W / 2 + 0.12], [0, 1, 0], 0x050607);     // the shade right under the car
  quad("trim", [h - 0.1, c.sill + 0.06, -0.55], [h - 0.1, c.sill + 0.06, 0.55], [-h + 0.1, c.sill + 0.06, 0.55], [-h + 0.1, c.sill + 0.06, -0.55], [0, -1, 0], 0x0b0c0d);
  const made = Object.fromEntries(Object.entries(parts).map(([k, [p, n, q]]) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(q, 3)); return [k, g]; }));
  let v = 0; for (let i = 0; i < I.length; i += 3) { const [A, B, C] = [0, 1, 2].map((k) => V(P.slice(I[i + k] * 3, I[i + k] * 3 + 3))); v += A.dot(B.cross(C)); } if (v < 0) { for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]]; paint.setIndex(I); }
  paint.computeVertexNormals(); return { paint, ...made };
}

// cars: [x, z, heading, seed, near (fine) or not, kind?, color?]
export function buildCars({ THREE, scene, cars, hash }) {
  const w = 64, d = new Uint8Array(w * 32 * 4), px = (i, r, g, b) => d.set([r, g, b, 255], i * 4);      // a small sky for the paint and glass to mirror
  for (let y = 0; y < 32; y++) for (let x = 0; x < w; x++) { const e = (y - 15.5) / 16; e < -0.04 ? px(y * w + x, 88, 88, 84) : e < 0.1 ? px(y * w + x, 128 + 18 * Math.sin(x * 2.1), 128 + 14 * Math.sin(x * 1.3), 126) : px(y * w + x, 206 - 110 * e, 222 - 80 * e, 240 - 30 * e); }
  const sky = new THREE.DataTexture(d, w, 32); sky.mapping = THREE.EquirectangularReflectionMapping; sky.colorSpace = THREE.SRGBColorSpace; sky.magFilter = sky.minFilter = THREE.LinearFilter; sky.needsUpdate = true;
  const mat = { paint: new THREE.MeshStandardMaterial({ roughness: 0.28, metalness: 0.1, envMap: sky, envMapIntensity: 0.6 }), glass: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.06, metalness: 0.1, envMap: sky, envMapIntensity: 0.9 }), trim: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }) };
  const shapes = CARS.map((c) => [shape(THREE, c, false), shape(THREE, c, true)]), groups = new Map(), o = new THREE.Object3D(), c = new THREE.Color();
  for (const q of cars) { const kind = q[5] ?? Math.floor(hash(q[3] * 3.31 + 0.7) * 4), k = [Math.floor(q[0] / 400), Math.floor(q[1] / 400), kind, q[4] ? 1 : 0].join(); groups.has(k) ? groups.get(k).push(q) : groups.set(k, [q]); }
  for (const [k, l] of groups) { const [, , kind, fine] = k.split(",").map(Number); for (const part of ["paint", "glass", "trim"]) {
    const M = new THREE.InstancedMesh(shapes[kind][fine][part], mat[part], l.length); l.forEach((q, i) => { o.position.set(q[0], 0.05, q[1]); o.rotation.set(0, q[2], 0); o.updateMatrix(); M.setMatrixAt(i, o.matrix); if (part === "paint") M.setColorAt(i, c.set(q[6] ?? PAINT[Math.floor(hash(q[3] * 7.7) * PAINT.length)])); });
    M.castShadow = part !== "glass"; M.receiveShadow = true; M.computeBoundingSphere(); scene.add(M); } }
  return shapes.map((s) => s.map((g) => (g.paint.index.count + g.glass.attributes.position.count + g.trim.attributes.position.count) / 3));
}
