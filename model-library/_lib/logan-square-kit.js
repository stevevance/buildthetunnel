// Shared parts for the Logan Square models (logan-square, logan-square-comfort-station, minnekirken, blue-line-portal-logan-square).
// The drawing helpers, colours, paving and light follow la-placita.js, next door, so the models look like one place.
// Points are [east, north, up] in metres from REF, the same origin la-placita uses, so shared edges can be copied exactly.
export const REF = [-87.708, 41.9295];
export const shift = (o) => [(REF[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - REF[1]) * 111070];
export const rings = (list, o) => { const [ox, oz] = shift(o); return list.map((r) => [...r, r[0]].flatMap(([x, n]) => [x + ox, -n + oz])); };
export const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
// points on an arc round (cx, cn); degrees, 0 = east, 90 = north
export const arc = (cx, cn, r, a0, a1, n = 8, rn = r) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cn + rn * Math.sin(a)]; });
// a polyline moved sideways by d, to the left of its direction
export const beside = (p, d, closed = false) => p.map((q, i) => {
  const a = p[i - 1] || (closed ? p[p.length - 1] : null), b = p[i + 1] || (closed ? p[0] : null), dir = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; return [(v[0] - u[0]) / l, (v[1] - u[1]) / l]; };
  const s = a ? dir(a, q) : dir(q, b), t = b ? dir(q, b) : s; let nx = -(s[1] + t[1]) / 2, ny = (s[0] + t[0]) / 2; const k = Math.max(.35, nx * nx + ny * ny); return [q[0] + nx / k * d, q[1] + ny / k * d];
});
// a band beside a path, from a to b metres to its left
export const band = (path, a, b) => [...beside(path, a), ...beside(path, b).reverse()];
// points every `step` metres along a polyline, with the heading there
export const along = (p, step, start = 0) => { const out = []; let left = start; for (let i = 0; i + 1 < p.length; i++) { const [a, b] = [p[i], p[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); for (; left <= l; left += step) out.push([a[0] + (b[0] - a[0]) * left / l, a[1] + (b[1] - a[1]) * left / l, Math.atan2(b[1] - a[1], b[0] - a[0])]); left -= l; } return out; };
// corner-cutting: turns a traced outline into a smooth curve; `keep` indexes stay sharp
export const smooth = (p, times = 2, closed = false, keep = []) => { let q = p.map((c, i) => [c[0], c[1], keep.includes(i)]); for (let k = 0; k < times; k++) { const o = []; q.forEach((c, i) => { const a = q[i - 1] || (closed ? q.at(-1) : null), b = q[i + 1] || (closed ? q[0] : null); if (!a || !b || c[2]) { o.push(c); return; } o.push([c[0] + (a[0] - c[0]) * .25, c[1] + (a[1] - c[1]) * .25, false], [c[0] + (b[0] - c[0]) * .25, c[1] + (b[1] - c[1]) * .25, false]); }); q = o; } return q.map(([x, y]) => [x, y]); };
// the part of a polygon where f(point) >= 0, for a straight-line f
export const cut = (p, f) => { const o = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], x = f(a), y = f(b); if (x >= 0) o.push(a); if ((x >= 0) !== (y >= 0)) { const t = x / (x - y); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }); return o; };

// a pointed-arch outline in [x, up]: centre, sill, width, height to the point
export const lancet = (cx, z, w, h, n = 5) => { const r = w * 1.02, s = z + h - Math.sqrt(r * r - (r - w / 2) ** 2), a = Math.acos((r - w / 2) / r), o = [[cx - w / 2, z], [cx + w / 2, z]]; for (let i = 0; i <= n; i++) o.push([cx + w / 2 - r + r * Math.cos(a * i / n), s + r * Math.sin(a * i / n)]); for (let i = n - 1; i >= 0; i--) o.push([cx - w / 2 + r - r * Math.cos(a * i / n), s + r * Math.sin(a * i / n)]); return o; };

export function loganSquareKit(THREE, root) {
  const make = (w, h, draw, repeat = true) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const speckle = (g, w, h, n, seed, dark, light) => { const r = seeded(seed); for (let i = 0; i < n; i++) { g.fillStyle = r() < .5 ? dark : light; const s = 2 + r() * 22; g.beginPath(); g.ellipse(r() * w, r() * h, s, s * (.4 + r() * .6), r() * 3, 0, 7); g.fill(); } };
  const plain = (base, seed, dark, light, joints) => make(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speckle(g, w, h, 170, seed, dark, light); joints?.(g, w, h); });
  // running-bond brick, `rows` courses to the sheet, each brick a little different
  const brick = (cols, rows, seed, base, mortar) => make(512, 512, (g, w, h) => { const r = seeded(seed), cw = w / cols, ch = h / rows; g.fillStyle = mortar; g.fillRect(0, 0, w, h); for (let j = 0; j < rows; j++) for (let i = -1; i < cols; i++) { const k = (r() - .5) * .16 + (r() < .06 ? -.14 : 0); g.fillStyle = `rgb(${base.map((v) => Math.max(0, Math.min(255, v * (1 + k))) | 0)})`; g.fillRect(i * cw + (j % 2) * cw / 2, j * ch, cw - 1.6, ch - 1.6); } speckle(g, w, h, 60, seed + 1, "rgba(40,20,14,.05)", "rgba(240,220,200,.04)"); });
  const sheets = {
    concrete: () => plain("#bcb9b0", 4, "rgba(120,115,105,.025)", "rgba(235,232,222,.03)", (g, w, h) => { g.fillStyle = "rgba(95,92,86,.55)"; for (const k of [0, 256]) { g.fillRect(k, 0, 2, h); g.fillRect(0, k, w, 2); } }),
    asphalt: () => plain("#cbc9c3", 14, "rgba(150,146,138,.07)", "rgba(224,221,213,.07)", (g, w, h) => {
      const r = seeded(15); for (let i = 0; i < 5; i++) { g.fillStyle = r() < .6 ? "rgba(160,157,150,.20)" : "rgba(222,220,213,.25)"; g.fillRect(20 + r() * 380, 20 + r() * 380, 30 + r() * 70, 24 + r() * 60); }
      g.fillStyle = "rgba(140,137,130,.26)"; g.fillRect(0, 170, w, 2); g.fillRect(0, 425, w, 2); g.strokeStyle = "rgba(134,131,124,.28)"; g.lineWidth = 1.5; for (let i = 0; i < 4; i++) { let x = 60 + r() * 380, y = 40 + r() * 200; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) g.lineTo(x += r() * 16 - 8, y += 10 + r() * 14); g.stroke(); }
    }),
    grass: () => plain("#7d9650", 21, "rgba(70,92,40,.10)", "rgba(168,182,104,.10)"),
    mulch: () => plain("#6f5443", 22, "rgba(52,36,26,.14)", "rgba(150,122,98,.12)"),
    slate: () => plain("#7d7c76", 27, "rgba(70,72,66,.10)", "rgba(180,178,166,.08)", (g, w, h) => { const r = seeded(28); for (let j = 0; j < 32; j++) { g.fillStyle = "rgba(45,46,46,.5)"; g.fillRect(0, j * 16, w, 1.5); for (let i = 0; i < 22; i++) { g.fillStyle = `rgba(${r() < .5 ? "40,42,44" : "190,186,170"},${.04 + r() * .1})`; g.fillRect(i * 23.3 + (j % 2) * 11, j * 16 + 2, 22, 14); } } }),
    // concrete stamped with old wooden planks, laid across the walk: the Milwaukee Avenue plank road
    planks: () => make(512, 512, (g, w, h) => { const r = seeded(23); for (let j = 0; j < 16; j++) { const v = 1 + (r() - .5) * .13; g.fillStyle = `rgb(${[176, 158, 146].map((c) => c * v | 0)})`; g.fillRect(0, j * 32, w, 32); g.fillStyle = "rgba(96,80,70,.55)"; g.fillRect(0, j * 32, w, 2.5); g.fillRect(((j * 197) % 512), j * 32, 2.5, 32); for (let k = 0; k < 5; k++) { g.fillStyle = "rgba(110,92,82,.16)"; g.fillRect(r() * w, j * 32 + 4 + r() * 24, 60 + r() * 160, 1.5); } } }),
    paver: () => brick(16, 32, 24, [140, 98, 86], "#8d7a6d"),
    redbrick: () => brick(10, 32, 25, [146, 62, 46], "#a2796a"),
    tanbrick: () => brick(10, 32, 26, [168, 118, 82], "#a69078"),
    tile: () => make(512, 512, (g, w, h) => { const r = seeded(29); for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { const v = 1 + (r() - .5) * .2; g.fillStyle = `rgb(${[178, 88, 58].map((c) => c * v | 0)})`; g.fillRect(i * 32, j * 32, 32, 32); g.fillStyle = "rgba(90,34,20,.55)"; g.fillRect(i * 32, j * 32, 32, 4); g.fillStyle = "rgba(100,40,24,.4)"; g.fillRect(i * 32, j * 32, 3, 32); g.fillStyle = "rgba(230,150,110,.25)"; g.fillRect(i * 32 + 12, j * 32 + 4, 7, 28); } }),
    gravel: () => plain("#b5afa2", 30, "rgba(110,104,94,.10)", "rgba(222,216,204,.12)"),
  };
  // materials, made when first used: [colour, options]; a name in `sheets` gets its texture
  const paint = {
    pad: [0xe4e2dc, { map: "concrete" }], rim: [0xc3c0b7], seat: [0x9d9d97], line: [0xe2e2dc], yellow: [0xd9b24a], green: [0x4f9a52], path: [0x7f7e7b], black: [0x26282a, { roughness: .7 }], steel: [0x9ea3a5, { roughness: .6, metalness: .1 }], deep: [0x55565a],
    lamp: [0xf0e6c8, { emissive: 0x7a6a3c, emissiveIntensity: .35, roughness: .6 }], patina: [0x3f6b60], bark: [0x6f6253], leaf: [0x6f8f45, { side: THREE.DoubleSide }], leaf2: [0x5f823f, { side: THREE.DoubleSide }], core: [0x587a3b], shrub: [0x5c7d42, { side: THREE.DoubleSide }], bloom: [0xc9b45a, { side: THREE.DoubleSide }],
    marble: [0xd3c0b4], marble2: [0xcbb7ab], granite: [0xb7b1a7], eagle: [0xc6b6ab], stone: [0xd9d4c5], copper: [0x6fa793], wood: [0x7a4a2c], timber: [0x6b3f2b], stucco: [0xe3d2a2], pane: [0x4b565c, { roughness: .5 }], shade: [0x303236], roofing: [0xb9b7b0], conc: [0xaaa79e], rail: [0x8b7768, { metalness: .2, roughness: .6 }], tie: [0x5d4b3e], ballast: [0x857d73], steelbrown: [0x5d4a40],
  };
  const made = new Map();
  const M = new Proxy({}, { get: (_, k) => { if (!made.has(k)) { const [c, o = {}] = paint[k] || (sheets[k] ? [0xffffff, { map: k }] : [0xff00ff]), p = { color: c, roughness: .9, metalness: 0, ...o }; if (typeof p.map === "string") p.map = texture(p.map); const m = new THREE.MeshStandardMaterial(p); m.name = k; made.set(k, m); } return made.get(k); } });
  const maps = new Map(), texture = (k) => { if (!maps.has(k)) maps.set(k, sheets[k]()); return maps.get(k); };

  let bins = new Map(), lift = 0, frame = null, height = null;
  const K = { M };
  const put = (q) => { let [x, n, y] = q; if (frame) { const d = x, e = n; x = frame.x + d * frame.c - e * frame.s; n = frame.n + d * frame.s + e * frame.c; } return [x, y + lift + (height ? height(x, n) : 0), -n]; };
  // draw f() in a turned frame: local [along, across, up], origin (x, n), `deg` counterclockwise from east
  K.at = (x, n, deg, up, f) => { const keep = [frame, lift], a = deg * Math.PI / 180; frame = { x, n, c: Math.cos(a), s: Math.sin(a) }; lift = up; f(); [frame, lift] = keep; };
  // draw f() laid over the ground h(east, north)
  K.over = (h, f) => { const k = height; height = h; f(); height = k; };
  K.lifted = (up, f) => { const k = lift; lift = up; f(); lift = k; };
  const tri = K.tri = (m, a, b, c, uv, normals) => {
    let g = bins.get(m); if (!g) bins.set(m, g = { p: [], n: [], u: [] });
    const A = [a, b, c].map(put), e = [0, 1, 2].map((i) => A[1][i] - A[0][i]), f = [0, 1, 2].map((i) => A[2][i] - A[0][i]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n);
    if (l < 1e-9) return;
    A.forEach((q, i) => { g.p.push(...q); if (normals) { const o = put([0, 0, 0]), v = put(normals[i]).map((w, j) => w - o[j]), k = Math.hypot(...v) || 1; g.n.push(v[0] / k, v[1] / k, v[2] / k); } else g.n.push(n[0] / l, n[1] / l, n[2] / l); const t = uv ? uv([a, b, c][i]) : [0, 0]; g.u.push(t[0], t[1]); });
  };
  const quad = K.quad = (m, a, b, c, d, uv, N) => { tri(m, a, b, c, uv, N && [N[0], N[1], N[2]]); tri(m, a, c, d, uv, N && [N[0], N[2], N[3]]); };
  K.tile = (k) => (q) => [q[0] / k, q[1] / k]; K.turned = (k) => (q) => [(q[0] + q[1]) * .7071 / k, (q[1] - q[0]) * .7071 / k];
  // for upright walls: along x or y, whichever, and up
  K.wallX = (k) => (q) => [q[0] / k, q[2] / k]; K.wallY = (k) => (q) => [q[1] / k, q[2] / k];
  const ccw = K.ccw = (r) => THREE.ShapeUtils.area(r.map(([x, y]) => new THREE.Vector2(x, y))) < 0 ? [...r].reverse() : r;
  // a flat outline at height y (facing up, or down), with holes; `grid` cuts it finer, for laying over sloping ground
  const flat = K.flat = (m, ring, y, uv, holes = [], down = false, grid = 0) => {
    const R = ccw(ring), H = holes.map((h) => ccw(h).reverse()), all = [...R, ...H.flat()], v = (r) => r.map(([x, n]) => new THREE.Vector2(x, n));
    const split = (a, b, c) => { const d = [[a, b], [b, c], [c, a]].map(([p, q]) => Math.hypot(p[0] - q[0], p[1] - q[1])), k = d.indexOf(Math.max(...d)); if (!grid || d[k] <= grid) { tri(m, a, b, c, uv); return; } const [p, q, r] = k === 0 ? [a, b, c] : k === 1 ? [b, c, a] : [c, a, b], h = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, y]; split(p, h, r); split(h, q, r); };
    for (const f of THREE.ShapeUtils.triangulateShape(v(R), H.map(v))) { let [a, b, c] = f.map((i) => [...all[i], y]); if (((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0) !== down) [b, c] = [c, b]; split(a, b, c); }
  };
  const sides = K.sides = (m, ring, y0, y1, k = 0) => { const R = ccw(ring); let d = 0; R.forEach((a, i) => { const b = R[(i + 1) % R.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), s = d; d += l; quad(m, [...a, y0], [...b, y0], [...b, y1], [...a, y1], k ? ((q) => [(s + Math.hypot(q[0] - a[0], q[1] - a[1])) / k, q[2] / k]) : undefined); }); };
  const prism = K.prism = (m, ring, y0, y1, k = 0, bottom = false) => { flat(m, ring, y1, k ? K.tile(k) : undefined); sides(m, ring, y0, y1, k); if (bottom) flat(m, ring, y0, undefined, [], true); };
  K.box = (m, x0, s, y0, x1, n, y1, k = 0, bottom = true) => prism(m, [[x0, s], [x1, s], [x1, n], [x0, n]], y0, y1, k, bottom);
  const lane = K.lane = (m, path, w, y, uv) => { const A = beside(path, w / 2), B = beside(path, -w / 2); for (let k = 0; k + 1 < path.length; k++) quad(m, [...B[k], y], [...B[k + 1], y], [...A[k + 1], y], [...A[k], y], uv); };
  // an upright panel facing local -y: outline in [x, up], its face at y = front, its edges running back to y = back
  K.panel = (m, pts, front, back, uv, holes = []) => { const v = (r) => r.map(([x, z]) => new THREE.Vector2(x, z)), R = ccw(pts), H = holes.map((h) => ccw(h).reverse()), all = [...R, ...H.flat()]; for (const f of THREE.ShapeUtils.triangulateShape(v(R), H.map(v))) { let [a, b, c] = f.map((i) => all[i]); if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0) [b, c] = [c, b]; tri(m, [a[0], front, a[1]], [b[0], front, b[1]], [c[0], front, c[1]], uv); } for (const r of [R, ...H]) r.forEach((a, i) => { const b = r[(i + 1) % r.length]; quad(m, [a[0], back, a[1]], [b[0], back, b[1]], [b[0], front, b[1]], [a[0], front, a[1]], uv && ((q) => [q[1] / 2.2 + q[0] / 2.2, q[2] / 2.2])); }); };
  // a low wall along a path, for curbs
  K.kerb = (m, path, w, y0, y1) => { const A = beside(path, w / 2), B = beside(path, -w / 2); for (let k = 0; k + 1 < path.length; k++) { quad(m, [...B[k], y1], [...B[k + 1], y1], [...A[k + 1], y1], [...A[k], y1]); quad(m, [...B[k], y0], [...B[k + 1], y0], [...B[k + 1], y1], [...B[k], y1]); quad(m, [...A[k + 1], y0], [...A[k], y0], [...A[k], y1], [...A[k + 1], y1]); } };
  // an open tube of k sides between two points
  const tube = K.tube = (m, a, b, ra, rb = ra, k = 5) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A).normalize(), u = Math.abs(d.z) > .9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1), e = u.clone().cross(d).normalize(), f = d.clone().cross(e), dirs = (i) => { const t = i / k * 2 * Math.PI, x = Math.cos(t), y = Math.sin(t); return [e.x * x + f.x * y, e.y * x + f.y * y, e.z * x + f.z * y]; }, P = (c, r, i) => { const v = dirs(i); return [c[0] + v[0] * r, c[1] + v[1] * r, c[2] + v[2] * r]; }; for (let i = 0; i < k; i++) quad(m, P(a, ra, i), P(a, ra, i + 1), P(b, rb, i + 1), P(b, rb, i), undefined, k > 6 ? [dirs(i), dirs(i + 1), dirs(i + 1), dirs(i)] : undefined); };
  // a turned shape: [radius, height] pairs from the bottom up
  K.lathe = (m, prof, k = 24, x = 0, n = 0) => { for (let j = 0; j + 1 < prof.length; j++) { const [r0, y0] = prof[j], [r1, y1] = prof[j + 1], up = r0 - r1, out = y1 - y0; for (let i = 0; i < k; i++) { const a = i / k * 6.28318, b = (i + 1) / k * 6.28318, P = (r, t, y) => [x + Math.cos(t) * r, n + Math.sin(t) * r, y], N = (t) => [Math.cos(t) * out, Math.sin(t) * out, up]; quad(m, P(r0, a, y0), P(r0, b, y0), P(r1, b, y1), P(r1, a, y1), undefined, [N(a), N(b), N(b), N(a)]); } } };
  // a squashed ball, for heads, bodies and leafy cores
  K.ball = (m, c, r, k = 8, rings = 5) => { const P = (i, j) => { const a = i / k * 6.28318, b = (j / rings - .5) * Math.PI; return [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]; }, W = (v) => v.map((q, i) => c[i] + q * r[i]), N = (v) => v.map((q, i) => q / r[i]); for (let j = 0; j < rings; j++) for (let i = 0; i < k; i++) { const v = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)]; quad(m, ...v.map(W), undefined, v.map(N)); } };
  const geometry = (b) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); return g; };
  // one mesh per material for everything drawn so far
  K.flush = (prefix = "") => { for (const [m, b] of bins) { const me = new THREE.Mesh(geometry(b), m); me.name = prefix + m.name; me.castShadow = me.receiveShadow = true; root.add(me); } bins = new Map(); };
  // repeated parts: drawn once, placed many times. at: [east, north, up, turn, scale or [sx, sy, sz up]]
  K.repeat = (name, at, draw) => { if (!at.length) return; const keep = [bins, lift, frame, height]; bins = new Map(); lift = 0; frame = height = null; draw(); const got = bins; [bins, lift, frame, height] = keep; const d = new THREE.Object3D(); for (const [m, b] of got) { const I = new THREE.InstancedMesh(geometry(b), m, at.length); I.name = name; at.forEach(([x, n, y = 0, turn = 0, s = 1], i) => { d.position.set(x, y, -n); d.rotation.y = turn; Array.isArray(s) ? d.scale.set(s[0], s[2], s[1]) : d.scale.setScalar(s); d.updateMatrix(); I.setMatrixAt(i, d.matrix); }); I.instanceMatrix.needsUpdate = true; I.castShadow = I.receiveShadow = true; root.add(I); } };

  // ---------- street things, as la-placita draws them ----------
  // a ladder crosswalk from curb to curb: bars along the traffic
  K.ladder = (a, b, w = 3, m = M.line, y = .06, bar = .6) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), e = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], k = Math.max(1, Math.floor(l / (2 * bar))); for (let i = 0; i < k; i++) { const t = (l - k * 2 * bar) / 2 + bar / 2 + i * 2 * bar, c = [a[0] + e[0] * (t + bar / 2), a[1] + e[1] * (t + bar / 2)]; lane(m, [[c[0] - e[1] * w / 2, c[1] + e[0] * w / 2], [c[0] + e[1] * w / 2, c[1] - e[0] * w / 2]], bar, y); } };
  K.dashes = (p, on, off, m = M.line, w = .12, y = .06) => { for (const [x, n, a] of along(p, on + off, off / 2)) lane(m, [[x, n], [x + Math.cos(a) * on, n + Math.sin(a) * on]], w, y); };
  K.double = (p, y = .06) => { for (const d of [-.15, .15]) lane(M.yellow, beside(p, d), .12, y); };
  // painted lane arrows, pointing along `deg`; kind: any of "t" through, "l" left, "r" right
  K.arrow = (x, n, deg, kind, m = M.line, s = 1, y = .06) => K.at(x, n, deg, 0, () => { const q = (pts) => flat(m, pts.map(([a, b]) => [a * s, b * s]), y); q([[-1.6, -.07], [.5, -.07], [.5, .07], [-1.6, .07]]); if (kind.includes("t")) { q([[.5, -.07], [1, -.07], [1, .07], [.5, .07]]); q([[1, -.32], [1.9, 0], [1, .32]]); } for (const [c, g] of [["l", 1], ["r", -1]]) if (kind.includes(c)) { q([[.5, -.07], [.62, -.02 + g * .07], [.62, g * .55], [.45, g * .55], [.45, 0]]); q([[.25, g * .5], [.85, g * .5], [.55, g * 1.15]]); } });
  // a grown tree 1 m tall, scaled up where it stands: trunk, limbs, a dark leafy core and loose leaf faces round it
  K.tree = (form, faces = 400) => { const r = seeded(140 + form), W = [.31, .36, .27][form], V = [.33, .29, .37][form], C = 1 - V - .02; tube(M.bark, [0, 0, 0], [.004, .003, .34], .02, .014, 6); tube(M.bark, [.004, .003, .34], [0, 0, C + V * .4], .014, .004, 5);
    for (let i = 0; i < 5; i++) { const a = i * 2.4, h = .26 + i * .05; tube(M.bark, [0, 0, h], [Math.cos(a) * W * .6, Math.sin(a) * W * .6, h + .2], .008, .002, 3); }
    const wob = (a, z) => 1 + .13 * Math.sin(a * 3 + z * 4 + form) + .07 * Math.sin(a * 7 + form * 2); K.ball(M.core, [0, 0, C], [W * .7, W * .7, V * .72], 9, 6);
    for (let i = 0; i < faces; i++) { const a = r() * 6.283, z = 2 * r() - 1, q = Math.sqrt(1 - z * z), k = .74 + .26 * Math.cbrt(r()), w = wob(a, z), p = [Math.cos(a) * q * W * k * w, Math.sin(a) * q * W * k * w, C + z * V * k], s = .027 + r() * .02, t = r() * 6.283, tilt = .3 + r() * .9, u = [Math.cos(t) * s, Math.sin(t) * s, 0], v = [-Math.sin(t) * Math.cos(tilt) * s, Math.cos(t) * Math.cos(tilt) * s, Math.sin(tilt) * s]; quad(r() < .5 ? M.leaf : M.leaf2, p.map((c, j) => c - u[j]), p.map((c, j) => c - v[j]), p.map((c, j) => c + u[j]), p.map((c, j) => c + v[j])); } };
  // trees at [east, north, height], standing on ground(x, n)
  K.trees = (list, ground = () => .17, faces) => [0, 1, 2].forEach((f) => K.repeat("trees", list.map(([x, n, h], i) => { const b = seeded(i * 31 + 7)(), w = h * (h < 8 ? 1.15 : h > 15 ? .86 : 1); return [x, n, ground(x, n) - .03, i * 2.1, [w * (.92 + b * .2), w * (.92 + b * .2), h]]; }).filter((_, i) => i % 3 === f), () => K.tree(f, faces)));
  // a dark metal bench facing local +y, 1.8 m
  K.bench = () => { for (const x of [-.75, .75]) { tube(M.black, [x, -.25, 0], [x, -.25, .85], .03, .03, 4); tube(M.black, [x, .2, 0], [x, .2, .43], .03, .03, 4); } for (let i = 0; i < 4; i++) { K.box(M.black, -.9, -.2 + i * .115, .42, .9, -.11 + i * .115, .45); } for (let i = 0; i < 3; i++) K.box(M.black, -.9, -.28, .52 + i * .12, .9, -.25, .61 + i * .12); };
  return K;
}
