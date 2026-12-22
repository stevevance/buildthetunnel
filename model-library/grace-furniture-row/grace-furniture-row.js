// The former Grace Furniture building (1914, J. H. Duneford) and the row beside it, 2616 to 2634 N Milwaukee Avenue,
// Logan Square, Chicago, as they stood before Grace's 2026 renovation. For Chicago Cityscape's Development Map.
//
// Where the numbers come from (grace-furniture-row.md, and ../logan-square-milwaukee/refs/measurements.json):
//   Measured: outlines (OpenStreetMap), roof heights, Grace's parapet (19.7 m) and its sign frame's top (27 m) (2022 LiDAR).
//   Scaled from photos, within about 0.2 m: front parapets, windows, bays, floor lines, the blade sign (its box stands
//     3 m out from the wall, 0.75 m wide, 6.2 to 16.5 m up).
//   Assumed: curb line (4.3 m from the fronts), bracket and bracing sizes, side windows, roof units, the yard wall's place.
//   y = 0 is the sidewalk's ground, 182.1 m NAVD88; the walk lies 5 cm over it.
// Real words on the blade sign (GRACE'S, FURNITURE) were approved by the user; there's no other lettering.
// Triangle and material counts are in the .json sidecar.
//
// Inside, points are [a, y, z]: a = metres along the fronts from Grace's south-east corner (north-west is +),
// z = metres out toward the street (so depth into the block is -z). buildGraceFurnitureRow bakes the turn to north in.
export const GRACE_FURNITURE_ROW_CENTRE = [-87.70832, 41.92931];
export const GRACE_FURNITURE_ROW_BBOX = [-87.70878, 41.92898, -87.70784, 41.92965];
const REF = [-87.708, 41.9295], E0 = 7.68, N0 = -26.76, C = .7737, S = .6334;   // Grace's corner; the street's direction

// ---------- outlines: [a, depth], from OpenStreetMap ----------
const RINGS = {
  grace: [[0, 0], [14.42, 0], [13.96, 20.97], [13.75, 37.57], [.52, 37.71]],
  b2620: [[14.42, 0], [22.33, 0], [21.19, 20.92], [13.96, 20.97]],
  b2624: [[22.33, 0], [30.58, 0], [29.08, 19.14], [28.83, 37.78], [21.24, 37.73], [21.19, 20.92]],
  b2626: [[30.58, 0], [38.16, 0], [37.15, 19.21], [29.08, 19.14]],
  b2628: [[38.16, 0], [46.31, 0], [45.72, 19.16], [44.07, 19.12], [44.02, 38.08], [36.97, 38.09], [37.15, 19.21]],
  b2630: [[46.31, 0], [53.2, 0], [51.99, 19.24], [45.72, 19.16]],
  b2634: [[53.2, 0], [60.54, 0], [59.48, 15.71], [59.34, 37.93], [51.92, 37.98], [51.99, 19.24]],
  alley1: [[45.79, 27.16], [51.42, 27.21], [51.51, 37.26], [45.77, 37.13]],      // OSM 163900041
  alley2: [[30.39, 19.84], [36.34, 19.74], [36.37, 26.24], [30.65, 26.32]],      // OSM 163897838
};
const WALK = [[-1.4, -4.3], [60.54, -4.3], [60.54, 0], [-1.4, 0]];
const shift = (o) => [(REF[0] - o[0]) * 111320 * Math.cos(o[1] * Math.PI / 180), (o[1] - REF[1]) * 111070];
const world = ([a, d]) => [E0 - C * a - S * d, -(N0 + S * a - C * d)];
const rings = (list, o) => { const [ox, oz] = shift(o); return list.map((r) => [...r, r[0]].flatMap((p) => { const [x, z] = world(p); return [x + ox, z + oz]; })); };
export function graceFurnitureRowSite(origin = GRACE_FURNITURE_ROW_CENTRE) { return rings([...Object.values(RINGS), WALK], origin); }
export function graceFurnitureRowBuildingFootprints(origin = GRACE_FURNITURE_ROW_CENTRE) { return rings(Object.values(RINGS), origin); }

// ---------- small helpers ----------
const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1); return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v; };
const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const css = (c, k) => `rgb(${c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",")})`;

// ---------- painted surfaces ----------
function painted(THREE) {
  const make = (w, h, draw, repeat = true) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  };
  // courses of brick or stone: a tile `cols` x `rows` blocks, each course half a block over
  const courses = (cols, rows, joint, mortar, colours, spread, seed, w = 512, h = 512) => make(w, h, (g) => {
    const r = seeded(seed), cw = w / cols, ch = h / rows; g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    for (let j = 0; j < rows; j++) for (let i = 0; i <= cols; i++) {
      const last = i === cols, id = last ? 0 : i, c = rgb(colours[Math.floor(hash(id + seed, j * 3.7) * colours.length)]), k = 1 + (hash(id * 5.1, j + seed) - .5) * spread;
      g.fillStyle = css(c, k); g.fillRect((i - (j % 2 ? .5 : 0)) * cw + joint / 2, j * ch + joint / 2, cw - joint, ch - joint);
    }
    for (let i = 0; i < 500; i++) { g.fillStyle = r() < .5 ? "rgba(40,30,25,.06)" : "rgba(255,245,230,.06)"; g.fillRect(r() * w, r() * h, 3 + r() * 14, 2 + r() * 5); }
  });
  const speckled = (base, spots, seed, n, size, lines) => make(512, 512, (g, w, h) => {
    const r = seeded(seed); g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { g.fillStyle = spots[Math.floor(r() * spots.length)]; const s = size * (.3 + r()), x = r() * w, y = r() * h; for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.beginPath(); g.ellipse(x + dx, y + dy, s, s * (.35 + r() * .6), r() * 3, 0, 7); g.fill(); } }
    if (lines) lines(g, w, h);
  });
  return {
    red: courses(10, 30, 3.4, "#ccb9aa", ["#98554a", "#8c4b43", "#a35d51", "#894f47"], .16, 3),
    brown: courses(10, 30, 2.4, "#94857a", ["#6d5049", "#5f4a48", "#7a5a4e", "#66504f", "#81604f"], .2, 11),
    dark: courses(10, 30, 2.2, "#75625a", ["#6e3f38", "#633833", "#774740", "#5c3935"], .16, 17),
    ochre: courses(10, 30, 2.2, "#a8906e", ["#b28a5c", "#a98256", "#ba9365", "#b48d63"], .1, 23),
    common: courses(10, 30, 3.2, "#c4baa8", ["#b3a084", "#beab8d", "#a7947b", "#b09a82", "#a08a76", "#c1b096"], .1, 29),
    tile: courses(4, 6, 2, "#c2bcad", ["#e0dacb", "#dcd6c6", "#e4decf"], .05, 31),
    stone: courses(3, 7, 2.4, "#8b867a", ["#b0aa9c", "#a8a294", "#b6b0a2", "#a39d8f"], .1, 37),
    roof: speckled("#b5b3ac", ["rgba(120,117,108,.06)", "rgba(215,214,208,.08)", "rgba(95,90,82,.05)"], 5, 420, 40, (g, w, h) => { g.fillStyle = "rgba(90,88,82,.35)"; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, 0, 2, h); }),
    panel: speckled("#696b6d", ["rgba(120,122,124,.09)", "rgba(56,57,60,.08)", "rgba(150,150,148,.06)"], 7, 120, 60),
    walk: speckled("#aeaaa0", ["rgba(140,134,122,.14)", "rgba(210,206,196,.16)", "rgba(100,96,90,.08)"], 9, 240, 26, (g, w, h) => { g.fillStyle = "rgba(95,90,82,.6)"; for (let i = 0; i < 2; i++) { g.fillRect(i * w / 2, 0, 3, h); g.fillRect(0, i * h / 2, w, 3); } }),
    yellow: speckled("#d3a937", ["rgba(190,146,40,.3)", "rgba(226,190,84,.3)", "rgba(160,120,40,.16)"], 13, 120, 30, (g, w, h) => { const r = seeded(77); for (let i = 0; i < 17; i++) { g.fillStyle = r() < .7 ? "#94a0a2" : "#a98a4a"; const x = r() * w, y = r() * h; for (let k = 0; k < 5; k++) g.fillRect(x + r() * 34, y + r() * 26, 6 + r() * 26, 4 + r() * 15); } }),
    // the blade sign's words. Left column: FURNITURE, one letter under another; right: GRACE'S
    sign: make(1024, 1024, (g) => {
      const r = seeded(91), wear = (x, y, w, h, n, c) => { for (let i = 0; i < n; i++) { g.fillStyle = c[Math.floor(r() * c.length)]; g.fillRect(x + r() * (w - 14), y + r() * (h - 9), 2 + r() * 12, 1 + r() * 8); } };
      g.fillStyle = "#8f3532"; g.fillRect(0, 0, 1024, 1024); g.textAlign = "center"; g.textBaseline = "middle";
      g.fillStyle = "#e4dfd2"; g.font = "bold 108px Arial, Helvetica, sans-serif";
      [..."FURNITURE"].forEach((ch, i) => g.fillText(ch, 56, 60 + i * 113.4));
      wear(0, 0, 112, 1024, 105, ["#8f3532", "#7d3431", "#a35a52"]);
      g.fillStyle = "#86a9b0"; g.fillRect(256, 0, 768, 384); g.lineWidth = 9; g.strokeStyle = "#5f858e"; g.font = "bold 176px Georgia, 'Times New Roman', serif";
      g.strokeText("GRACE'S", 640, 200, 700); g.fillStyle = "#e6e6de"; g.fillText("GRACE'S", 640, 200, 700);
      wear(256, 0, 768, 384, 230, ["#86a9b0", "#7499a1", "#a3b7b8"]);
    }, false),
  };
}

export function buildGraceFurnitureRow({ THREE, origin = GRACE_FURNITURE_ROW_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "grace-furniture-row"; const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const T = painted(THREE), rnd = seeded(2618);
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .92, metalness: 0, ...o });
  const tex = (map, size, o) => { const m = std(0xffffff, { map, vertexColors: true, ...o }); m.userData.size = size; return m; };
  const M = {
    red: tex(T.red, [2.1, 2.1]), brown: tex(T.brown, [2.1, 2.1]), dark: tex(T.dark, [2.1, 2.1]), ochre: tex(T.ochre, [2.1, 2.1]), common: tex(T.common, [2.1, 2.1]),
    tile: tex(T.tile, [2.4, 2.4]), stone: tex(T.stone, [2.7, 2.7]), roof: tex(T.roof, [6, 6]), panel: tex(T.panel, [5, 5]), walk: tex(T.walk, [3, 3]), yellow: tex(T.yellow, [2.2, 2.2]), sign: tex(T.sign, [1, 1]),
    cream: std(0xdcd6c7), buff: std(0xbfab8b), glazed: std(0xc9c4b6), limestone: std(0xa8a396), coping: std(0x77736a), terracotta: std(0xa9a08e),
    white: std(0xd9d8d2), frame: std(0x3c3b39), brownframe: std(0x6d6450), glass: std(0x56646b, { roughness: .6 }), shade: std(0xa7a89f), shop: std(0x3e444b), awning: std(0x59707f), board: std(0xa99b84), door: std(0x3f5f8a),
    rust: std(0x6d4a3b), steel: std(0x4a3f3a), iron: std(0x35363a), gray: std(0x8d9091, { roughness: .7 }), signred: std(0x8f3532), teal: std(0x3f7690), blue: std(0x86a9b0), bulb: std(0xe6cc7c),
    bark: std(0x6c6054), leaf: std(0x74875a, { side: THREE.DoubleSide }), leaf2: std(0x5c6f47), soil: std(0x6b5a48),
  };

  // ----- collecting: triangles per textured material, boxes per plain one -----
  const bins = new Map(), boxes = new Map();
  const V = (p) => { const [x, z] = world([p[0], -p[2]]); return [x, p[1], z]; };           // the turn to north, baked in
  const tri = (m, P, uv, col) => {
    let g = bins.get(m); if (!g) bins.set(m, g = { p: [], n: [], u: [], c: [] });
    const A = P.map(V), e = [0, 1, 2].map((i) => A[1][i] - A[0][i]), f = [0, 1, 2].map((i) => A[2][i] - A[0][i]), n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1;
    A.forEach((q, i) => { g.p.push(q[0], q[1], q[2]); g.n.push(n[0] / l, n[1] / l, n[2] / l); g.u.push(uv ? uv[i][0] : 0, uv ? uv[i][1] : 0); const c = col ? col[i] : [1, 1, 1]; g.c.push(c[0], c[1], c[2]); });
  };
  const quad = (m, P, uv, col) => { const k = (a, i) => a && i.map((j) => a[j]); tri(m, k(P, [0, 1, 2]), k(uv, [0, 1, 2]), k(col, [0, 1, 2])); tri(m, k(P, [0, 2, 3]), k(uv, [0, 2, 3]), k(col, [0, 2, 3])); };
  // a box anywhere: centre, three unit axes (x cross y = z), sizes, and a brightness for its instance
  const put = (m, c, X, Y, Z, s, k = 1, kind = "box") => {
    const key = `${kind}`; let byKind = boxes.get(m); if (!byKind) boxes.set(m, byKind = {});
    const turn = (v) => { const a = V([0, 0, 0]), b = V(v); return new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]); }, q = V(c);
    (byKind[key] ||= []).push({ m: new THREE.Matrix4().makeBasis(turn(X).multiplyScalar(s[0]), turn(Y).multiplyScalar(s[1]), turn(Z).multiplyScalar(s[2])).setPosition(q[0], q[1], q[2]), k });
  };
  const beam = (m, p, q, w, h = w, k = 1, kind = "box") => {                                        // a bar from p to q; h is its height
    const d = [0, 1, 2].map((i) => q[i] - p[i]), l = Math.hypot(...d), X = d.map((v) => v / l), up = Math.abs(X[1]) > .98 ? [0, 0, 1] : [0, 1, 0];
    let Z = [X[1] * up[2] - X[2] * up[1], X[2] * up[0] - X[0] * up[2], X[0] * up[1] - X[1] * up[0]]; const zl = Math.hypot(...Z); Z = Z.map((v) => v / zl);
    const Y = [Z[1] * X[2] - Z[2] * X[1], Z[2] * X[0] - Z[0] * X[2], Z[0] * X[1] - Z[1] * X[0]];
    if (kind === "box") put(m, [0, 1, 2].map((i) => (p[i] + q[i]) / 2), X, Y, Z, [l, h, w], k); else put(m, [0, 1, 2].map((i) => (p[i] + q[i]) / 2), Y, X, Z.map((v) => -v), [h, l, w], k, kind);
  };
  const block = (m, a0, a1, y0, y1, d0, d1, k) => put(m, [(a0 + a1) / 2, (y0 + y1) / 2, -(d0 + d1) / 2], [1, 0, 0], [0, 1, 0], [0, 0, 1], [a1 - a0, y1 - y0, d1 - d0], k);   // square to the street, d = depth

  // ----- walls -----
  // A wall from p to q ([a, depth]); u runs along it, o is metres out from its face. Seen from outside, u runs left to right.
  const wall = (p, q) => {
    const P = [p[0], -p[1]], dx = q[0] - p[0], dz = -(q[1] - p[1]), L = Math.hypot(dx, dz), t = [dx / L, 0, dz / L], n = [-dz / L, 0, dx / L];
    const at = (u, y, o = 0) => [P[0] + t[0] * u + n[0] * o, y, P[1] + t[2] * u + n[2] * o];
    const W = { L, at, box: (m, u0, u1, y, y1, o0, o1, k = 1, y0 = y === .05 ? .02 : y) => put(m, at((u0 + u1) / 2, (y0 + y1) / 2, (o0 + o1) / 2), t, [0, 1, 0], n, [u1 - u0, y1 - y0, o1 - o0], k), bar: (m, u0, y0, o0, u1, y1, o1, w, h, k) => beam(m, at(u0, y0, o0), at(u1, y1, o1), w, h, k) };
    // The wall's face, with holes [u0, u1, y0, y1], cut into cells so that its colour can drift: grime, soot under the top
    W.face = (m, { u0 = 0, u1 = L, y0 = 0, y1, holes = [], o = 0, tint = [1, 1, 1], reveal = .2, step = 1.5, soot = .1, vary = .13, shade } = {}) => {
      const cuts = (a, b, hs) => { const s = [...new Set([a, b, ...hs])].filter((v) => v >= a && v <= b).sort((x, y) => x - y), r = [a]; for (let i = 1; i < s.length; i++) { const k = Math.ceil((s[i] - s[i - 1]) / step - 1e-6); for (let j = 1; j <= k; j++) r.push(s[i - 1] + (s[i] - s[i - 1]) * j / k); } return r; };
      const us = cuts(u0, u1, holes.flatMap((h) => [h[0], h[1]])), ys = cuts(y0, y1, holes.flatMap((h) => [h[2], h[3]])), sz = m.userData.size, seed = P[0] * 1.7 + P[1] * .9;
      const uv = (u, y) => [(u + P[0]) / sz[0], y / sz[1]];
      const col = (u, y) => { let k = 1 + (noise(u * .45 + seed, y * .4) - .5) * vary * 1.6 + (noise(u * 1.3 + seed, y * .9 + 9) - .5) * vary; k *= 1 - soot * Math.max(0, 1 - (y1 - y) / 1.6) - soot * Math.max(0, 1 - (y - y0) / 1.2) * (y0 < .5 ? 1 : 0); if (shade) k *= shade(u, y); return tint.map((c) => c * k); };
      for (let i = 0; i + 1 < us.length; i++) for (let j = 0; j + 1 < ys.length; j++) {
        const a = us[i], b = us[i + 1], c = ys[j], d = ys[j + 1], mu = (a + b) / 2, my = (c + d) / 2; if (holes.some((h) => mu > h[0] && mu < h[1] && my > h[2] && my < h[3])) continue;
        quad(m, [at(a, c, o), at(b, c, o), at(b, d, o), at(a, d, o)], [uv(a, c), uv(b, c), uv(b, d), uv(a, d)], [col(a, c), col(b, c), col(b, d), col(a, d)]);
      }
      const dim = (u, y) => col(u, y).map((c) => c * .8), i = o - reveal;
      for (const [a, b, c, d] of holes) for (const [p1, p2] of [[[a, c], [a, d]], [[b, d], [b, c]], [[a, d], [b, d]], [[b, c], [a, c]]])
        quad(m, [at(...p1, i), at(...p2, i), at(...p2, o), at(...p1, o)], [uv(p1[0] + reveal, p1[1]), uv(p2[0] + reveal, p2[1]), uv(...p2), uv(...p1)], [dim(...p1), dim(...p2), dim(...p2), dim(...p1)]);
    };
    // A window in a hole: glass, a frame, uprights at `cols` equal parts (or given fractions), a meeting rail, a shade
    W.window = ([a, b, c, d], { frame = M.frame, cols = 1, rail = .5, o = -.2, w = .06, blinds = .4, sill, sillOut = .07 } = {}) => {
      const k = .88 + rnd() * .24, g = o + .02; W.box(M.glass, a, b, c, d, o - .03, g, k); a -= .013; b += .013; c -= .013; d += .013;   // the frame runs a little into the wall
      W.box(frame, a, a + w, c, d, g, g + .07); W.box(frame, b - w, b, c, d, g, g + .07); W.box(frame, a + w, b - w, d - w, d, g, g + .07); W.box(frame, a + w, b - w, c, c + w * 1.3, g, g + .07);
      const parts = Array.isArray(cols) ? cols : Array.from({ length: cols - 1 }, (_, i) => (i + 1) / cols), xs = [0, ...parts, 1].map((f) => a + w / 2 + (b - a - w) * f);
      for (const x of xs.slice(1, -1)) W.box(frame, x - w * .6, x + w * .6, c + w, d - w, g, g + .075);
      for (let i = 0; i + 1 < xs.length; i++) {
        const l = xs[i] + w * .62, r = xs[i + 1] - w * .62; if (rail) W.box(frame, l, r, c + (d - c) * rail - w * .4, c + (d - c) * rail + w * .4, g, g + .055);
        if (rnd() < blinds) { const h = (d - c) * (.2 + rnd() * .3); W.box(M.shade, l, r, d - w - h, d - w, g, g + .022, .85 + rnd() * .25); }
      }
      if (sill) W.box(sill, a - .08, b + .08, c - .12, c + .035, -.05, sillOut);
    };
    return W;
  };
  // ----- a building: walls, roof and parapet. Each edge is [y0, top, material, tint], or [null, top] when its face is drawn by hand -----
  const PAR = .27;
  const building = (ring, roof, edges, { cap = M.common, roofTint = [1, 1, 1], tint = [.9, .88, .84] } = {}) => {
    const n = ring.length, W = ring.map((p, i) => wall(p, ring[(i + 1) % n]));
    // the ring moved in by the parapet's thickness
    const dir = ring.map((p, i) => { const q = ring[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; });
    const inner = ring.map((p, i) => { const a = dir[(i + n - 1) % n], b = dir[i], na = [-a[1], a[0]], nb = [-b[1], b[0]], k = PAR / (1 + na[0] * nb[0] + na[1] * nb[1]); return [p[0] + (na[0] + nb[0]) * k, p[1] + (na[1] + nb[1]) * k]; });
    const shp = THREE.ShapeUtils.triangulateShape(ring.map(([a, d]) => new THREE.Vector2(a, d)), []), rc = ([a, d]) => { const k = .93 + noise(a * .35, d * .35) * .16; return roofTint.map((c) => c * k); };
    for (const f of shp) { let q = f.map((i) => ring[i]); if ((q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]) < 0) q = [q[0], q[2], q[1]]; tri(M.roof, q.map(([a, d]) => [a, roof, -d]), q.map(([a, d]) => [a / 6, d / 6]), q.map(rc)); }
    edges.forEach(([y0, top, m, tt], i) => {
      const j = (i + 1) % n, p = ring[i], q = ring[j], pi = inner[i], qi = inner[j], z = ([a, d], y) => [a, y, -d];
      if (y0 !== null) W[i].face(m || M.common, { y0, y1: top, tint: tt, step: 2.4 });
      if (top <= roof) return;
      wall(qi, pi).face(cap, { y0: roof, y1: top, tint, step: 4 });
      quad(cap, [z(p, top), z(q, top), z(qi, top), z(pi, top)], [[0, 0], [W[i].L / 2.1, 0], [W[i].L / 2.1, .1], [0, .1]], [tint, tint, tint, tint].map((t) => t.map((c) => c * .72)));
      const lo = (e) => Math.max(roof, edges[e][1]), a = lo((i + n - 1) % n), b = lo(j);
      if (a < top) wall(pi, p).face(cap, { y0: a, y1: top, tint, step: 4 });
      if (b < top) wall(q, qi).face(cap, { y0: b, y1: top, tint, step: 4 });
    });
    return W;
  };

  // ----- ironwork -----
  const balcony = (W, u0, u1, y, o0 = .04, o1 = 1.05, open = []) => {
    W.box(M.iron, u0, u1, y - .06, y, o0, o1); for (const u of [u0 + .1, u1 - .1]) W.bar(M.iron, u, y - .06, o1 - .1, u, y - .95, .02, .05, .05);
    const n = Math.max(2, Math.round((u1 - u0) / .55)); for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n; if (!open.some(([a, b]) => u > a && u < b)) W.box(M.iron, u - .018, u + .018, y, y + 1, o1 - .04, o1); }
    for (const h of [.5, 1]) { W.box(M.iron, u0, u1, y + h - .035, y + h, o1 - .04, o1 + .01); for (const u of [u0, u1]) W.box(M.iron, u - .02, u + .02, y + h - .035, y + h, o0, o1); }
  };
  const flight = (W, u0, y0, u1, y1, o0, o1, rails = true, m = M.iron) => {
    for (const o of [o0, o1]) { W.bar(m, u0, y0, o, u1, y1, o, .05, .2); if (rails) { W.bar(m, u0, y0 + .95, o, u1, y1 + .95, o, .035, .035); for (let i = 0; i <= 4; i++) { const u = u0 + (u1 - u0) * i / 4, y = y0 + (y1 - y0) * i / 4; W.box(m, u - .016, u + .016, y, y + .95, o - .016, o + .016); } } }
    const n = Math.round(Math.abs(y1 - y0) / .22), g = Math.abs(u1 - u0) / n * .52; for (let i = 1; i < n; i++) { const u = u0 + (u1 - u0) * i / n, y = y0 + (y1 - y0) * i / n; W.box(m, u - g, u + g, y - .015, y + .02, o0, o1); }
  };
  const ladder = (W, u, y0, y1, o = .3) => { for (const s of [-.22, .22]) W.box(M.iron, u + s - .02, u + s + .02, y0, y1, o, o + .04); for (let y = y0 + .3; y < y1; y += .35) W.box(M.iron, u - .22, u + .22, y - .012, y + .012, o + .01, o + .03); for (const y of [y0 + .5, y1 - .8]) for (const s of [-.22, .22]) W.box(M.iron, u + s - .015, u + s + .015, y, y + .03, 0, o); };
  // a plain wall with a list of windows; the last entry of each may be options
  const pierced = (W, m, y1, wins, o = {}) => { W.face(m, { y1, holes: wins.map((w) => w.slice(0, 4)), step: 2.2, ...o }); for (const w of wins) W.window(w.slice(0, 4), { sill: M.limestone, ...(w[4] || {}) }); };
  const slabDoor = { frame: M.door, rail: 0, blinds: 0 };
  const doorIn = (W, [a, b, c, d], m, k = 1) => { W.box(m, a, b, c, d, -.2, -.13, k); W.box(M.frame, b - .16, b - .11, c + .95, c + 1.07, -.13, -.09); W.box(m, a + .14, b - .22, c + 1.2, d - .16, -.13, -.11, k * .86); };

  // ==================== Grace, 2616-2618 ====================
  const G = building(RINGS.grace, 18.4, [[null, 19.7], [11.1, 19.05, M.common, [1.02, 1, .96]], [0, 19.05, M.common], [null, 18.95], [null, 18.95]].map((e, i) => (i === 2 ? [0, 19.05, M.common, [1.02, 1, .96]] : e)), { roofTint: [.98, .97, .95] });
  {
    const W = G[0], P = [1.25, 13.17, 5, 17.75], bays = [[1.3, 4.6], [5.2, 9.15], [9.75, 13.1]].map(([a, b]) => [a, b, .05, 3.6]);
    W.face(M.tile, { y1: 19.7, holes: [P, ...bays], reveal: .06, soot: .05, vary: .07, tint: [1, .995, .97] });
    for (const b of bays) for (const [p, q] of [[[b[0], .05], [b[0], 3.6]], [[b[1], 3.6], [b[1], .05]], [[b[0], 3.6], [b[1], 3.6]]]) quad(M.tile, [W.at(...p, -.5), W.at(...q, -.5), W.at(...q, -.06), W.at(...p, -.06)], [[.15, p[1] / 2.4], [.15, q[1] / 2.4], [0, q[1] / 2.4], [0, p[1] / 2.4]], Array(4).fill([.78, .77, .74]));
    const rows = [5.9, 9.22, 12.55, 15.88], wins = [3.45, 10.55].flatMap((c) => rows.map((y) => [c - .4, c + .4, y, y + 1.6]));
    // patched courses: paler bands where the brick was repointed
    W.face(M.red, { u0: P[0], u1: P[1], y0: P[2], y1: P[3], holes: wins, o: -.06, reveal: .17, step: 1, vary: .17, soot: .1, shade: (u, y) => 1 + .09 * Math.max(0, 1 - Math.abs(y - 13.3) / .7) + .08 * Math.max(0, 1 - Math.abs(y - 9.9) / .6) });
    for (const w of wins) W.window(w, { frame: M.brownframe, cols: 2, o: -.23, w: .055, blinds: .25 });
    for (const w of wins) W.box(M.cream, w[0] - .1, w[1] + .1, w[2] - .14, w[2] + .02, -.1, .02);
    for (const y of rows) W.box(M.cream, 6.96, 7.26, y + .85, y + 1.3, -.08, -.035);                                       // cream blocks between the columns
    // the thin pale course round the brick, inside the frame
    for (const [a, b, c, d] of [[P[0] + .3, P[0] + .34, 5.3, 17.45], [P[1] - .34, P[1] - .3, 5.3, 17.45], [P[0] + .34, P[1] - .34, 17.41, 17.45]]) W.box(M.terracotta, a, b, c, d, -.08, -.035);
    // cornice over the ground floor: ledge, beads, rosettes; medallions in the frieze below
    W.box(M.cream, 0, W.L, 4.98, 5.1, 0, .24); W.box(M.cream, 0, W.L, 4.7, 4.98, 0, .14); W.box(M.cream, 0, W.L, 4.56, 4.62, 0, .08);
    for (let i = 0; i < 40; i++) W.box(M.terracotta, .16 + i * .36, .3 + i * .36, 4.77, 4.91, .14, .17, .95 + rnd() * .1);
    const disc = (u, y, r, o) => { const p = W.at(u, y, o), q = W.at(u, y, o + .04); beam(M.cream, p, q, r * 2, r * 2, 1.02, "drum"); beam(M.terracotta, W.at(u, y, o + .02), W.at(u, y, o + .06), r, r, 1, "drum"); };
    for (const u of [.65, 2, 2.95, 3.9, 4.9, 6.2, 7.18, 8.15, 9.45, 10.5, 11.4, 12.35, 13.76]) disc(u, 4.13, .2, .02);
    for (const u of [.65, 4.9, 9.45, 13.76]) { W.box(M.cream, u - .22, u + .22, 3.45, 3.52, .02, .08); W.box(M.cream, u - .2, u + .2, .05, .5, 0, .06); for (const s of [-.36, .36]) W.box(M.terracotta, u + s * .9 - .02, u + s * .9 + .02, 3.75, 4.5, .02, .05); }
    for (const [a, b] of bays) {                                                                                             // rope mouldings, boarded bays (posters left out)
      for (const u of [a - .06, b + .06]) { beam(M.cream, W.at(u, .4, .03), W.at(u, 3.6, .03), .11, .11, 1, "drum"); for (let y = .5; y < 3.5; y += .16) W.bar(M.terracotta, u - .055, y, .085, u + .055, y + .09, .085, .02, .025); }
      W.box(M.cream, a - .1, b + .1, 3.6, 3.68, 0, .07);
      const n = Math.round((b - a) / 1.15), w = (b - a) / n; W.box(M.frame, a, b, .05, 3.6, -.46, -.42);
      for (let i = 0; i < n; i++) { W.box(M.board, a + i * w + .025, a + (i + 1) * w - .025, .32, 2.3, -.42, -.36, .82 + rnd() * .22); W.box(M.white, a + i * w + .025, a + (i + 1) * w - .025, 2.42, 3.52, -.42, -.37, .8 + rnd() * .1); }
      W.box(M.brownframe, a, b, 2.3, 2.42, -.42, -.32); W.box(M.limestone, a, b, .05, .32, -.42, -.28, .85);
    }
    W.box(M.cream, 0, W.L, 19.7, 19.78, -.3, .09);
  }
  // The south-east wall: dark panels behind a grid of rusty steel
  {
    const W = G[4], L = W.L, floors = [5.05, 8.4, 11.75, 15.1, 18.3], n = 7, bay = (L - .75) / n;
    W.face(M.tile, { u0: L - .4, u1: L, y1: 18.95, vary: .08 }); W.face(M.common, { u0: 0, u1: .3, y1: 18.95, tint: [.72, .68, .64] });
    W.face(M.panel, { u0: .3, u1: L - .4, y1: 18.95, o: -.04, step: 1.35, vary: .26, soot: .12, shade: (u, y) => { let k = 1; for (const f of floors) if (y < f) { k = 1 - .3 * Math.max(0, 1 - (f - y) / 1.1); break; } return k * (y < 5 ? 1 : 1.3); } });
    for (const f of floors) { W.box(M.rust, .3, L - .4, f - .34, f - .28, -.04, .22, .9); W.box(M.rust, .3, L - .4, f - .28, f - .06, -.04, .07, .74); W.box(M.rust, .3, L - .4, f - .06, f, -.04, .22, 1.08); }
    for (let i = 0; i <= n; i++) {
      const u = .33 + i * bay + (i === n ? -.28 : i ? 0 : .02);
      for (let j = 0; j < 4; j++) { const y0 = floors[j], y1 = floors[j + 1] - .34; W.box(M.steel, u, u + .05, y0, y1, -.04, .15, 1.1); W.box(M.steel, u + .05, u + .2, y0, y1, -.04, .03, .85); W.box(M.steel, u + .2, u + .25, y0, y1, -.04, .15, 1.1); for (const y of [y0, y1 - .22]) W.box(M.rust, u + .05, u + .2, y, y + .22, .03, .06, 1.1); }
      W.box(M.steel, u + .02, u + .22, 2.7, 4.71, -.04, .06, .8);
      W.bar(M.iron, u + .12, 18.75, 0, u + .12, 18.95, .75, .035, .035);                                                       // thin rods sticking out near the top
      if (i < n) {                                                                                                          // seams, lifted corners, grayer patches
        for (const f of [.36, .68]) for (let j = 0; j < 4; j++) W.box(M.iron, u + bay * f, u + bay * f + .03, floors[j], floors[j + 1] - .34, -.04, -.015, 1.1);
        const j = Math.floor(rnd() * 4), pu = u + .5 + rnd() * 2, py = floors[j] + .3 + rnd() * .6; W.box(M.gray, pu, pu + .7 + rnd(), py, py + .5 + rnd() * .9, -.04, -.012, .72);
      }
    }
    W.box(M.coping, 0, L, 18.95, 19.02, -.3, .06);
    // the yard wall beside it (its painting left out), with a brick pier and a return at the street
    const Y = building([[-1.35, 1.25], [-1.05, 1.25], [-.55, 37.3], [-.85, 37.3]], 2.6, [[0, 2.6], [0, 2.6], [0, 2.6], [0, 2.6]].map((e) => [...e, M.common, [.66, .64, .62]]), { roofTint: [.7, .69, .66] }); Y[3].box(M.coping, 0, Y[3].L, 2.6, 2.68, -.34, .04);
    building([[-1.45, .55], [-.95, .55], [-.95, 1.2], [-1.45, 1.2]], 3.3, Array(4).fill([0, 3.3, M.common, [.84, .78, .72]])); block(M.coping, -1.5, -.9, 3.3, 3.4, .5, 1.25);
    building([[-.94, .7], [-.03, .7], [-.03, 1], [-.94, 1]], 2.9, Array(4).fill([0, 2.9, M.common, [.86, .8, .74]])); block(M.coping, -.94, -.03, 2.9, 2.97, .66, 1.04);
  }
  // The rear: tan brick and the fire escape
  {
    const W = G[3], F = [5.1, 8.4, 11.75, 15.1], doors = F.map((y) => [3.15, 4.15, y, y + 2.15]);
    const wins = [[9.75, 10.35, 15.95, 17.15], [9.75, 10.35, 12.6, 13.8], [9.75, 10.35, 9.2, 10.4], [8.65, 9.3, 5.95, 7.35], [9.9, 10.55, 5.95, 7.35], [5.4, 6.15, 6, 7.4], [6.7, 7.6, 12.3, 13.9], [6.2, 6.9, 2.5, 4.05], [8.4, 9.05, 2.5, 4.05]];
    const load = [.65, 2.55, 1.35, 3.9], gate = [10, 12.95, .05, 3.95];
    W.face(M.common, { y1: 18.95, tint: [.9, .84, .78], holes: [...doors, ...wins, load, gate], vary: .22, soot: .14, step: 1.6 });
    for (const w of wins) W.window(w, { frame: M.white, sill: M.limestone, blinds: .5 }); for (const d of doors) doorIn(W, d, M.shop, 1.25);
    doorIn(W, load, M.brownframe); for (let i = 0; i < 4; i++) W.box(M.board, 10 + i * .7375 + .01, 10 + (i + 1) * .7375 - .01, .05, 3.95, -.2, -.14, .72 + rnd() * .2);
    W.box(M.limestone, 4.6, 13, 3.97, 4.22, 0, .05, .95); for (const u of [9.75, 12.95]) W.box(M.limestone, u - .1, u + .22, 0, .7, 0, .35, .8);
    for (let i = 0; i < 4; i++) balcony(W, 2.95, i === 1 || i === 2 ? 8.1 : 4.6, F[i] - .04);
    flight(W, 7.35, F[1], 4.55, F[2] - .1, .62, 1.0); flight(W, 7.35, F[2], 4.55, F[3] - .1, .62, 1.0); flight(W, 4.6, F[3], 7.5, 18.85, .62, 1.0); balcony(W, 7.45, 8.3, 18.95);
    balcony(W, .35, 1.2, 7.3); flight(W, 1.2, 7.3, 2.95, F[0], .62, 1.0); flight(W, 1.2, 7.3, 2.95, F[1], .1, .5);
    W.box(M.rust, .2, 10.2, 4.62, 4.8, .9, 1.02, .8); for (const u of [.5, 5, 7.5, 10]) W.box(M.rust, u - .04, u + .04, 4.62, 4.7, 0, .95, .8);   // the rail the folded bottom stair hangs from
    flight(W, 4.6, 5.02, 9.8, 4.95, .5, .88, false);
    W.box(M.board, .4, 2.8, 1.15, 1.3, .02, 1.5, .9); for (const u of [.5, 2.7]) for (const o of [.15, 1.4]) W.box(M.board, u - .06, u + .06, 0, 2.2, o - .06, o + .06, .8); flight(W, 2.8, 1.25, 4.7, .05, .5, 1.4, true, M.board);
    W.box(M.coping, 0, W.L, 18.95, 19.02, -.3, .05);
    G[2].box(M.limestone, 3, 3.6, 5.9, 7.3, 0, .03, .8);
  }
  // The roof: patches, hatch, vents, and the empty sign frame
  {
    block(M.shade, 9.4, 13, 18.4, 18.43, 22, 27, .8); block(M.gray, 2.2, 7, 18.4, 18.43, 27.5, 33, .62); block(M.limestone, 10.5, 12.6, 18.4, 20.3, 31, 34, .9); block(M.coping, 10.4, 12.7, 20.3, 20.42, 30.9, 34.1);
    for (const [a, d, h] of [[4, 21, .9], [3, 30, .6], [8.6, 29, 1.1], [11.5, 18, .7]]) beam(M.gray, [a, 18.4, -d], [a, 18.4 + h, -d], .4, .4, .9, "drum");
    const D = [3.2, 6.2, 9.2, 12.2, 15.2], A = [6.3, 8.2], z = (d) => -d;
    for (const [si, a] of A.entries()) {
      const out = si ? 1 : -1;
      for (const d of D) {
        beam(M.steel, [a, 18.4, z(d)], [a, 26.9, z(d)], .24, .24, 1.05); beam(M.rust, [a + out * .22, 20.9, z(d)], [a + out * .22, 26.8, z(d)], .1, .14, .85);
        for (const y of [20.7, 25.5]) { beam(M.rust, [a, y, z(d)], [a + out * 1.05, y, z(d)], .09, .12); beam(M.rust, [a, y - .7, z(d)], [a + out * .95, y, z(d)], .06, .06, .8); }
      }
      for (const [y, h] of [[20.75, .26], [22.3, .12], [23.8, .12], [25.3, .12], [26.78, .24]]) beam(M.rust, [a + out * .13, y, z(2.7)], [a + out * .13, y, z(15.7)], .1, h, .85 + rnd() * .3);
      for (const y of [20.77, 25.57]) for (const o of [.5, .98]) beam(M.rust, [a + out * o, y, z(2.4)], [a + out * o, y, z(16)], .06, .1, .9);
      for (let i = 0; i < 4; i++) { const p = D[i], q = D[i + 1]; beam(M.steel, [a, 18.6, z(p)], [a, 20.6, z(q)], .09, .09); beam(M.steel, [a, 20.6, z(p)], [a, 18.6, z(q)], .09, .09); for (const f of [.25, .5, .75]) beam(M.rust, [a + out * .2, 20.9, z(p + (q - p) * f)], [a + out * .2, 26.7, z(p + (q - p) * f)], .05, .07, .7 + rnd() * .5); }
      beam(M.steel, [a, 18.52, z(1.9)], [a, 18.52, z(16.6)], .26, .24, .9);
    }
    for (const d of D) { for (const y of [20.75, 23.8, 26.78]) beam(M.steel, [A[0], y, z(d)], [A[1], y, z(d)], .1, .12); beam(M.steel, [A[0], 18.7, z(d)], [A[1], 20.7, z(d)], .08, .08); beam(M.steel, [A[0], 20.8, z(d)], [A[1], 23.7, z(d)], .07, .07); beam(M.steel, [A[1], 23.8, z(d)], [A[0], 26.7, z(d)], .07, .07); beam(M.steel, [1.2, 18.62, z(d)], [13, 18.62, z(d)], .18, .16, .8); }
    for (const d of [D[1], D[3]]) for (const [p, q] of [[A[0], 3], [A[1], 11.4]]) beam(M.steel, [q, 18.6, z(d)], [p, 23, z(d)], .12, .12);
  }
  // The blade sign: [out from the wall, height], 0.75 m wide, centred over the cream blocks
  {
    const a0 = 7.11, at = (o, y, s) => [a0 + s, y, o];
    const plate = (m, poly, w, k = 1) => {                                                  // an outline (counterclockwise seen from the north-west) made w thick
      const size = m.userData.size?.[0] || 1, col = Array(4).fill([k, k, k]), f = THREE.ShapeUtils.triangulateShape(poly.map(([o, y]) => new THREE.Vector2(o, y)), []);
      let area = 0; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length]; area += p[0] * q[1] - q[0] * p[1]; }); const R = area > 0 ? poly : [...poly].reverse();
      for (const t of f) { const q = t.map((i) => poly[i]), turn = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[1][1] - q[0][1]) * (q[2][0] - q[0][0]) > 0 ? q : [q[0], q[2], q[1]]; const uv = turn.map(([o, y]) => [o / size, y / size]); tri(m, turn.map(([o, y]) => at(o, y, -w / 2)), uv, col); tri(m, [turn[0], turn[2], turn[1]].map(([o, y]) => at(o, y, w / 2)), [uv[0], uv[2], uv[1]], col); }
      let s = 0; R.forEach((p, i) => { const q = R[(i + 1) % R.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); quad(m, [at(...p, -w / 2), at(...p, w / 2), at(...q, w / 2), at(...q, -w / 2)], [[0, s / size], [w / size, s / size], [w / size, (s + l) / size], [0, (s + l) / size]], col); s += l; });
    };
    // plain colours for the sign's boxes come from textured materials' cousins, so each has a size of its own
    const flat = (color) => { const m = std(color, { vertexColors: true }); m.userData.size = [1, 1]; return m; }, Red = flat(0x8f3532), Teal = flat(0x3f7690), Blue = flat(0x86a9b0);
    plate(Red, [[2.16, 6.86], [2.88, 6.86], [2.88, 15.75], [2.16, 15.75]], .62);
    // the yellow strip: along the foot, up the street edge, and round into the scroll
    const path = [[.95, 6.8], [2.93, 6.8], [2.93, 7.6], [2.93, 9], [2.93, 10.5], [2.93, 12], [2.93, 13.5], [2.93, 15]], c = [2.31, 15.86];
    for (let i = 0; i <= 44; i++) { const f = i / 44, r = .62 - .46 * f, t = f * Math.PI * 3.3; path.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); }
    const th = .07, off = path.map((p, i) => { const q = path[Math.min(i + 1, path.length - 1)], o = path[Math.max(i - 1, 0)], u = i === 1 ? [1, 1] : [q[0] - o[0], q[1] - o[1]], l = Math.hypot(...u) || 1, k = i === 1 ? 1.414 : 1; return [-u[1] / l * th * k, u[0] / l * th * k]; });
    let s = 0; for (let i = 0; i + 1 < path.length; i++) {
      const p = path[i], q = path[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]), w = .375, P = [[p[0] - off[i][0], p[1] - off[i][1]], [q[0] - off[i + 1][0], q[1] - off[i + 1][1]], [q[0] + off[i + 1][0], q[1] + off[i + 1][1]], [p[0] + off[i][0], p[1] + off[i][1]]], z = 2.2, u0 = s / z, u1 = (s + l) / z, one = Array(4).fill([1, 1, 1]);
      quad(M.yellow, [at(...P[0], -w), at(...P[0], w), at(...P[1], w), at(...P[1], -w)], [[0, u0], [.34, u0], [.34, u1], [0, u1]], one);
      quad(M.yellow, [at(...P[3], w), at(...P[3], -w), at(...P[2], -w), at(...P[2], w)], [[.4, u0], [.74, u0], [.74, u1], [.4, u1]], Array(4).fill([.78, .78, .78]));
      quad(M.yellow, [at(...P[0], -w), at(...P[1], -w), at(...P[2], -w), at(...P[3], -w)], [[.8, u0], [.8, u1], [.86, u1], [.86, u0]], one); quad(M.yellow, [at(...P[1], w), at(...P[0], w), at(...P[3], w), at(...P[2], w)], [[.8, u1], [.8, u0], [.86, u0], [.86, u1]], one);
      const n = Math.max(1, Math.round(l / .15)); for (let k = 0; k < n; k++) for (const e of [-1, 1]) if (rnd() < .93) put(M.bulb, at(p[0] + (q[0] - p[0]) * (k + .5) / n, p[1] + (q[1] - p[1]) * (k + .5) / n, e * (w + .02)), [1, 0, 0], [0, 1, 0], [0, 0, 1], [.075, .075, .075], .85 + rnd() * .25, "ball");
      s += l;
    }
    plate(M.yellow, Array.from({ length: 16 }, (_, i) => [c[0] + .5 * Math.cos(i * Math.PI / 8), c[1] + .5 * Math.sin(i * Math.PI / 8)]), .46, .62);      // the scroll's back
    plate(M.yellow, [[.95, 6.42], [.95, 7.18], [.36, 6.8]], .75);                                                                           // the arrowhead, pointing at the door
    plate(Blue, [[.3, 13.75], [2.84, 13.55], [2.84, 15.25], [.3, 14.95]], .74); plate(Teal, [[.42, 7.42], [2.12, 7.42], [2.12, 8.6], [.42, 8.6]], .66); plate(Red, [[1.1, 6.92], [2.14, 6.92], [2.14, 7.38], [1.3, 7.38]], .6); plate(Red, [[1.5, 6.18], [3, 6.18], [3, 6.7], [1.15, 6.7]], .72);
    // the words, on both sides; [u0, u1, v0, v1] in the painted sheet
    const word = ([[o0, yb0, yt0], [o1, yb1, yt1]], w, [u0, u1, v0, v1]) => {
      quad(M.sign, [at(o0, yb0, -w), at(o1, yb1, -w), at(o1, yt1, -w), at(o0, yt0, -w)], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]); quad(M.sign, [at(o1, yb1, w), at(o0, yb0, w), at(o0, yt0, w), at(o1, yt1, w)], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
    };
    word([[2.18, 6.92, 13.2], [2.84, 6.92, 13.2]], .335, [0, .1094, 0, 1]); word([[.34, 13.8, 14.92], [2.8, 13.6, 15.2]], .395, [.25, 1, .63, 1]);
    // brackets to the wall, and stays
    for (const y of [7.9, 9.6, 11.3, 13, 14.4]) for (const e of [-.2, .2]) beam(M.iron, at(-.06, y, e), at(2.2, y, e), .07, .1);
    for (const y of [9.6, 11.3, 13]) beam(M.iron, at(-.06, y + .9, .2), at(2.2, y + .04, .2), .04, .04); for (const e of [-1, 1]) { beam(M.iron, at(-.05, 16.9, e * 2.1), at(2.2, 15.2, e * .28), .03, .03); beam(M.iron, at(-.05, 9, e * 1.9), at(2.2, 8.9, e * .28), .03, .03); }
    for (const y of [7.9, 9.6, 11.3, 13, 14.4]) put(M.steel, at(-.03, y, 0), [1, 0, 0], [0, 1, 0], [0, 0, 1], [.62, .3, .05]);
  }

  // ==================== 2620: patterned brick, cream trim, diamonds ====================
  const A20 = building(RINGS.b2620, 11.3, [[null, 12.6], [null, 0], [null, 11.75], [null, 0]]);
  {
    const W = A20[0], L = W.L, wins = [[1.2, 3.8, 8.4, 10.45], [5.6, 6.85, 8.4, 10.45], [1.2, 3.8, 5, 7.05], [5.6, 6.85, 5, 7.05]], shop = [.62, 7.28, .05, 4.1];
    W.face(M.brown, { y1: 12.6, holes: [...wins, shop], reveal: .22, step: 1.1, vary: .16 });
    wins.forEach((w, i) => W.window(w, { cols: i % 2 ? 1 : [.24, .76], rail: i % 2 ? .5 : .36, o: -.24, w: .07 }));
    W.box(M.buff, .4, L - .4, 12.12, 12.5, 0, .1); W.box(M.coping, .02, L - .02, 12.5, 12.64, -.3, .16, 1.1);
    W.box(M.buff, .4, L - .4, 11.42, 11.62, 0, .26); W.box(M.buff, .4, L - .4, 11.02, 11.2, 0, .1); for (let i = 0; i < 32; i++) W.box(M.buff, .5 + i * .218, .6 + i * .218, 11.2, 11.42, 0, .17, .92);
    for (const [a, b] of [[.03, .38], [L - .38, L - .03]]) { W.box(M.glazed, a, b, 11.75, 12.4, 0, .13, .95); W.box(M.glazed, a, b, 10.75, 11.1, 0, .12, .9); W.box(M.glazed, a + .06, b - .06, 10.5, 10.75, 0, .07, .85); }
    for (const [a, b] of [[.62, 1.12], [3.88, 4.4], [5.02, 5.52], [6.93, 7.42]]) {                                              // cream brick strips beside the bays, with a brick inlay near the top
      W.box(M.glazed, a, b, 4.92, 10.75, 0, .07); W.box(M.terracotta, a + .15, b - .15, 9.25, 10.45, .07, .095, .72); W.box(M.glazed, a - .04, b + .04, 10.75, 10.88, 0, .12); W.box(M.glazed, a - .04, b + .04, 4.92, 5.1, 0, .11);
      for (let y = 5.3; y < 9.1; y += .4) W.box(M.terracotta, a + .02, b - .02, y, y + .02, .07, .078, .95);
    }
    for (const [a, b] of [[1.2, 3.8], [5.6, 6.85]]) {                                                                            // panels between the floors
      const m = (a + b) / 2, big = b - a > 2; for (const [p, q, r, s] of [[a, b, 8.1, 8.18], [a, b, 7.2, 7.28], [a, a + .07, 7.28, 8.1], [b - .07, b, 7.28, 8.1]]) W.box(M.glazed, p, q, r, s, 0, .06);
      W.box(M.glazed, a - .02, b + .02, 8.22, 8.42, -.05, .1); W.box(M.buff, a - .02, b + .02, 4.82, 5.02, -.05, .1); W.box(M.glazed, a - .04, b + .04, 7.05, 7.16, 0, .07);
      const dia = (u, y, r) => { for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) W.bar(M.glazed, u + x * r, y, .03, u, y + z * r * .85, .03, .06, .05); }, dot = (u, y, r) => W.bar(M.glazed, u - r / 1.414, y - r / 1.414, .025, u + r / 1.414, y + r / 1.414, .025, .05, r * 1.414);
      dia(m, 7.69, .34); dot(m, 7.69, .13); if (big) for (const e of [-1, 1]) { dot(m + e * .5, 7.69, .1); dot(m + e * .72, 7.69, .07); W.bar(M.glazed, m + e * .8, 7.69, .02, m + e * 1.12, 7.69, .02, .05, .04); }
      W.box(M.glazed, m - .13, m + .13, 10.5, 10.98, 0, .1); W.box(M.glazed, m - .07, m + .07, 10.32, 10.5, 0, .08); W.box(M.glazed, a, b, 10.43, 10.5, -.05, .04);
    }
    W.box(M.buff, .02, L - .02, 4.42, 4.72, 0, .13); W.box(M.brownframe, .62, 7.28, 3.35, 4.1, -.24, -.12, .9); for (let i = 0; i < 9; i++) W.box(M.board, .7 + i * .73, 1.36 + i * .73, 3.42, 4.03, -.12, -.09, .75 + rnd() * .15);
    W.window([.62, 2.35, .6, 3.35], { rail: 0, o: -.24, blinds: 0 }); W.window([4.1, 5.75, .6, 3.35], { rail: 0, o: -.24, blinds: 0 }); W.window([2.35, 4.1, .05, 3.35], { cols: 2, rail: .78, o: -.75, blinds: 0, w: .09 });
    for (const [a, b] of [[.62, 2.35], [4.1, 5.75]]) W.box(M.limestone, a, b, .05, .6, -.24, -.1, .8); for (const u of [2.35, 4.1]) W.box(M.brownframe, u - .04, u + .04, .05, 3.35, -.78, -.1); W.box(M.frame, 2.35, 4.1, 3.3, 3.35, -.78, -.2);
    W.box(M.brownframe, 5.75, 5.85, .05, 3.35, -.24, -.08); doorIn(W, [5.85, 7.28, .05, 3.35], M.white, .86); for (const u of [.3, L - .3]) for (const y of [1.2, 2.4, 3.6]) W.bar(M.glazed, u - .09, y - .09, .02, u + .09, y + .09, .02, .04, .18, .9);
    const R = A20[2]; pierced(R, M.common, 11.75, [[.8, 1.7, 1.2, 2.9], [3, 4, .1, 2.3, slabDoor], [5, 6, 1.2, 2.9], [.8, 1.7, 5, 6.6], [3, 4, 4.3, 6.4, slabDoor], [5, 6, 5, 6.6], [.8, 1.7, 8.4, 10], [3, 4, 7.7, 9.8, slabDoor], [5, 6, 8.4, 10]]);
    balcony(R, 2.4, 6.4, 4.26); balcony(R, 2.4, 6.4, 7.66); flight(R, 6, 4.3, 3.6, 7.6, .55, .95); flight(R, 6.2, .05, 3.4, 4.2, 1.15, 1.6);
    for (const u of [2.45, 6.35]) R.box(M.board, u - .07, u + .07, 0, 8.7, 1.0, 1.14, .8);
  }

  // ==================== 2624: gray stone ====================
  const A24 = building(RINGS.b2624, 12.2, [[null, 14.2], [7.1, 12.85, M.common], [null, 12.85], [null, 12.85], [null, 12.85], [11.1, 12.85, M.common]]);
  {
    const W = A24[0], L = W.L, wins = [[1.15, 3.8], [4.46, 7.1]].flatMap(([a, b]) => [[a, b, 9.9, 11.35], [a, b, 5.65, 7.1]]), shop = [.65, 7.6, .05, 4.55];
    W.face(M.stone, { y1: 14.2, holes: [...wins, shop], step: 1, vary: .2, soot: .16, shade: (u, y) => 1 - .16 * Math.max(0, 1 - Math.abs(y - 12.5) / .5) - .1 * Math.max(0, 1 - Math.abs(y - 5.2) / .4) });
    for (const w of wins) { W.window(w, { frame: M.white, cols: 3, o: -.18, w: .1, blinds: .55 }); W.box(M.limestone, w[0] - .1, w[1] + .1, w[2] - .16, w[2] + .02, -.05, .09); W.box(M.limestone, w[0] - .1, w[1] + .1, w[3], w[3] + .22, 0, .04, .95); }
    for (const [a, b] of [[.02, .62], [L - .62, L - .02]]) { W.box(M.limestone, a, b, 4.62, 12.6, 0, .08, .97); W.box(M.limestone, a, b, 13.2, 14.45, -.3, .12); W.box(M.coping, a - .01, b + .01, 14.45, 14.56, -.33, .18); W.box(M.limestone, a + .12, b - .12, 13.45, 14.2, .12, .15, .85); }
    W.box(M.limestone, .02, L - .02, 12.6, 12.85, 0, .16, .92); W.box(M.coping, .02, L - .02, 12.85, 13.02, 0, .34); W.box(M.limestone, .02, L - .02, 13.02, 13.2, 0, .2, .9);
    W.box(M.buff, .85, L - .85, 13.32, 14.05, 0, .035, 1.02); W.box(M.coping, .62, L - .62, 14.2, 14.3, -.3, .1); W.box(M.coping, .02, L - .02, 5.22, 5.42, 0, .2, 1.2); W.box(M.limestone, .02, L - .02, 4.62, 5.22, 0, .1, .95);
    W.box(M.limestone, 4.02, 4.24, 5.42, 12.6, 0, .05, .96); for (const y of [7.7, 9.3]) W.box(M.limestone, .62, L - .62, y, y + .06, 0, .03, .85);
    beam(M.awning, W.at(4.125, 4.5, .08), W.at(4.125, 3.1, .78), 6.85, .05); W.box(M.awning, .7, 7.55, 2.92, 3.14, .74, .79, .9);
    W.box(M.shop, .65, 7.6, 3, 4.55, -.24, -.14); W.window([2, 6.15, .75, 3], { cols: 3, rail: 0, o: -.2, blinds: 0 }); W.box(M.limestone, 2, 6.15, .05, .75, -.2, -.06, .75); W.window([.75, 1.9, .05, 3], { rail: .72, o: -.5, blinds: 0, w: .1 }); doorIn(W, [6.3, 7.5, .05, 3], M.shop, 1.1);
    for (const u of [.7, 1.95, 6.22, 7.55]) W.box(M.shop, u - .06, u + .06, .05, 3, -.52, -.08, 1.15);
    const R = A24[3], blue = [[.55, 1.45, 5, 7.15], [.55, 1.45, 8.6, 10.75]];
    R.face(M.common, { y1: 12.85, holes: [...blue, [2.7, 3.4, 9.6, 10.9], [6.2, 6.9, 9.2, 10.8], [2.7, 3.4, 5.9, 7.3], [6.2, 6.9, 5.8, 7.3], [.6, 1.9, .05, 2.3], [4, 5.2, 1.3, 2.7]], vary: .2, step: 1.8, tint: [1.05, 1.02, .96] });
    for (const d of blue) doorIn(R, d, M.door); doorIn(R, [.6, 1.9, .05, 2.3], M.door, .9); for (const w of [[2.7, 3.4, 9.6, 10.9], [6.2, 6.9, 9.2, 10.8], [2.7, 3.4, 5.9, 7.3], [6.2, 6.9, 5.8, 7.3], [4, 5.2, 1.3, 2.7]]) R.window(w, { frame: M.white, sill: M.limestone });
    balcony(R, .35, 7, 8.55); balcony(R, .35, 7, 4.95); flight(R, 6.2, 5, 3.2, 8.45, .55, .95); ladder(R, 4.9, 8.6, 13.4); flight(R, 6.8, .1, 4.2, 4.85, 1.2, 1.65);
    const side = (w, us) => pierced(w, M.common, 12.85, us.flatMap((u) => [[u, u + .85, 1.7, 3.2], [u, u + .85, 5.7, 7.2], [u, u + .85, 9.3, 10.8]]), { step: 2.6 }); side(A24[2], [2.5, 7.5, 12.5]); side(A24[4], [3, 8, 13]);
  }

  // ==================== 2626: tan brick, two floors ====================
  const A26 = building(RINGS.b2626, 7.3, [[null, 8.35], [null, 0], [null, 7.7], [null, 0]]);
  {
    const W = A26[0], L = W.L, wins = [[1.5, 2.5, 4.5, 6.45], [3.95, 6.65, 4.5, 6.45]], shop = [.2, L - .2, .05, 3.95];
    W.face(M.ochre, { y1: 8.35, holes: [...wins, shop], step: 1, vary: .14 }); W.box(M.coping, .02, L - .02, 8.35, 8.47, -.3, .1); W.box(M.limestone, .02, L - .02, 7.55, 7.63, 0, .04);
    W.window(wins[0], { frame: M.frame, o: -.2 }); W.window(wins[1], { frame: M.white, cols: [.25, .75], rail: .68, o: -.2, w: .11, blinds: .7 });
    for (const w of wins) { W.box(M.limestone, w[0] - .3, w[1] + .3, w[3], w[3] + .45, 0, .05); W.box(M.limestone, w[0] - .25, w[1] + .25, w[2] - .2, w[2] + .02, -.05, .09); }
    W.box(M.shop, .04, L - .04, 2.75, 3.95, -.2, .12); W.box(M.shop, .04, L - .04, 3.95, 4.06, 0, .2, 1.25); W.box(M.shop, .04, L - .04, 2.67, 2.75, -.2, .16, 1.25); W.box(M.shop, .3, L - .3, 2.95, 3.75, .12, .14, .85);
    W.window([3.2, 6.7, .9, 2.67], { cols: 3, rail: 0, o: -.14, blinds: 0 }); W.window([1.65, 2.75, .05, 2.67], { rail: .8, o: -.6, blinds: 0, w: .1 }); W.window([.4, 1.3, .05, 2.67], { rail: .8, o: -.14, blinds: 0, w: .12 });
    W.box(M.shop, 3.2, 6.7, .05, .9, -.2, .02, 1.1); for (const [a, b, o] of [[.2, .4, .04], [1.3, 1.65, .04], [2.75, 3.2, .04], [6.7, L - .2, .04]]) W.box(M.shop, a, b, .05, 2.67, -.65, o, 1.05);
    pierced(A26[2], M.common, 7.7, [[1, 2, 4.6, 6.2], [5.6, 6.6, 4.6, 6.2], [1, 2, 1, 2.6], [5.4, 6.4, .05, 2.2, slabDoor]]);
  }

  // ==================== 2628-2630: dark red-brown brick, two floors ====================
  const A28 = building(RINGS.b2628, 7.8, [[null, 8.35], [null, 0], [null, 8.2], [null, 8.2], [null, 8.2], [null, 8.2], [7.1, 8.2, M.common]]);
  {
    const W = A28[0], L = W.L, wins = [[.98, 3.42, 5, 6.55], [4.72, 7.15, 5, 6.55]], shop = [.42, L - .42, .05, 3.62], t = [.95, .97, .97];
    W.face(M.dark, { y1: 8.35, holes: [...wins, shop], step: 1, tint: t }); for (const w of wins) { W.window(w, { cols: 2, o: -.2, w: .08, blinds: .6 }); W.box(M.limestone, w[0] - .13, w[0] + .02, w[2], w[3], -.05, .06); W.box(M.limestone, w[1] - .02, w[1] + .13, w[2], w[3], -.05, .06); }
    W.box(M.limestone, .85, L - .85, 6.55, 6.72, 0, .07); W.box(M.limestone, .02, L - .02, 4.8, 5, 0, .1);
    W.box(M.limestone, .85, L - .85, 7.62, 7.86, 0, .26); for (let i = 0; i < 6; i++) { const u = 1.05 + i * (L - 2.1) / 5; W.box(M.limestone, u - .1, u + .1, 7.38, 7.62, 0, .2, .92); }
    for (const [a, b] of [[.04, .82], [L - .82, L - .04]]) { W.box(M.limestone, a, b, 8.35, 8.5, -.32, .12); W.box(M.limestone, a + .1, b - .1, 7.75, 8.3, 0, .06, .95); beam(M.limestone, W.at((a + b) / 2, 4.32, .01), W.at((a + b) / 2, 4.32, .09), .42, .5, .95, "drum"); }
    const curve = [[.82, 8.35], [2.6, 8.35], [3, 8.45], [3.25, 8.68], [3.55, 8.8], [4.6, 8.8], [4.9, 8.68], [5.15, 8.45], [5.55, 8.35], [L - .82, 8.35]];      // the curved parapet
    for (let i = 0; i + 1 < curve.length; i++) { const [a, b] = [curve[i], curve[i + 1]]; W.bar(M.limestone, a[0], a[1] + .06, -.12, b[0], b[1] + .06, -.12, .44, .12); if (i > 0 && i < 8) { for (const [o, f] of [[0, 1], [-.28, -1]]) { const q = [W.at(a[0], 8.35, o), W.at(b[0], 8.35, o), W.at(b[0], b[1] + .02, o), W.at(a[0], a[1] + .02, o)], uv = [[a[0] / 2.1, 0], [b[0] / 2.1, 0], [b[0] / 2.1, .2], [a[0] / 2.1, .2]]; quad(M.dark, f > 0 ? q : q.reverse(), uv, Array(4).fill([.9, .9, .9])); } } }
    W.box(M.limestone, 3.72, 4.42, 8.08, 8.5, 0, .05);
    W.box(M.limestone, .02, .42, .05, 3.9, 0, .1); W.box(M.limestone, L - .42, L - .02, .05, 3.9, 0, .1); W.box(M.limestone, .42, L - .42, 3.62, 3.9, 0, .1); W.box(M.shop, .42, L - .42, 2.65, 3.62, -.2, -.02); W.box(M.white, .42, L - .42, 2.58, 2.65, -.2, .05, .9);
    W.window([1.95, L - .42, 1, 2.58], { cols: 3, rail: 0, o: -.16, blinds: 0 }); W.window([.55, 1.5, .05, 2.58], { rail: 0, o: -.7, blinds: 0, w: .1 }); W.box(M.shop, 1.5, 1.95, .05, 2.58, -.72, -.06, 1.1); W.box(M.shop, .42, .55, .05, 2.58, -.72, -.1, 1.1);
    W.box(M.terracotta, 1.95, L - .42, .05, 1, -.2, -.04, .75); for (let i = 0; i < 40; i++) { const u = 2.05 + (i % 14) * .4 + rnd() * .1, y = .12 + Math.floor(i / 14) * .29; if (u < L - .85) W.box(M.terracotta, u, u + .3 + rnd() * .08, y, y + .24, -.04, -.01 + rnd() * .03, .65 + rnd() * .35); }
    pierced(A28[4], M.common, 8.2, [[1.2, 2.1, 4.8, 6.4], [4.8, 5.7, 4.8, 6.4], [1, 2, .05, 2.2, slabDoor], [4, 6, 1.2, 2.6, { cols: 2 }]]); pierced(A28[3], M.common, 8.2, [[3, 3.9, 4.8, 6.3], [9, 9.9, 4.8, 6.3], [14, 14.9, 4.8, 6.3]]); A28[2].face(M.common, { y1: 8.2 }); pierced(A28[5], M.common, 8.2, [[4, 4.9, 4.8, 6.3], [10, 10.9, 4.8, 6.3]]);
  }

  // ==================== 2630: dark red brick, a diamond in the parapet ====================
  const A30 = building(RINGS.b2630, 10.5, [[null, 12], [4.9, 11, M.common], [null, 11], [7.6, 11, M.common, [1, .95, .9]]]);
  {
    const W = A30[0], L = W.L, wins = [[.93, 2.13], [2.85, 4.05], [4.77, 5.97]].flatMap(([a, b]) => [[a, b, 7.98, 9.55], [a, b, 4.98, 6.5]]), shop = [.35, L - .35, .05, 4.7];
    W.face(M.dark, { y1: 12, holes: [...wins, shop], step: 1, tint: [1.08, .98, .96] }); wins.forEach((w, i) => { W.window(w, { frame: i % 2 ? M.frame : M.white, cols: i % 2 ? 1 : 2, rail: i % 2 ? .5 : 0, o: -.18, w: .07 }); W.box(M.limestone, w[1] - .02, w[1] + .09, w[2], w[3], -.05, .03); W.box(M.limestone, w[0] - .09, w[0] + .02, w[2], w[3], -.05, .03); });
    W.box(M.limestone, .02, L - .02, 9.66, 9.86, 0, .08); W.box(M.limestone, .7, L - .7, 7.78, 8, -.05, .1); W.box(M.limestone, .02, L - .02, 4.78, 4.98, -.02, .1); W.box(M.coping, .6, L - .6, 12, 12.14, -.32, .12, 1.25); for (const [a, b] of [[.02, .6], [L - .6, L - .02]]) W.box(M.coping, a, b, 12, 12.08, -.32, .1, 1.2);
    const mid = L / 2; W.bar(M.limestone, mid - .19, 10.88 - .19, .03, mid + .19, 10.88 + .19, .03, .07, .54, 1.1); for (const u of [.65, 2.55, L - 2.55, L - .65]) for (const y of [10.5, 11.22]) W.box(M.limestone, u - .09, u + .09, y, y + .19, 0, .05);
    for (const [a, b] of [[.9, 2.35], [L - 2.35, L - .9]]) for (let i = 0; i < 9; i++) for (const y of [10.5, 10.78, 11.06, 11.34]) { const u = a + (i + .5) * (b - a) / 9; if (i % 2) W.bar(M.rust, u - .07, y, .012, u + .07, y + .16, .012, .024, .05, 1.6); else W.bar(M.rust, u - .07, y + .16, .012, u + .07, y, .012, .024, .05, 1.6); }   // herringbone panels
    W.box(M.shop, .35, L - .35, 3.25, 4.7, -.2, -.02, 1.35); for (let u = .7; u < L - .4; u += .42) W.box(M.shop, u, u + .03, 3.25, 4.7, -.02, .005, 1.1); W.box(M.rust, .35, L - .35, 2.45, 3.25, -.2, .02, .85); W.box(M.shop, .02, .35, .05, 4.7, 0, .06, 1.25); W.box(M.shop, L - .35, L - .02, .05, 4.7, 0, .06, 1.25);
    W.window([.35, 2.2, .7, 2.45], { rail: 0, o: -.16, blinds: 0 }); W.window([2.2, 4.2, .7, 2.45], { rail: 0, o: -.16, blinds: 0 }); W.box(M.shop, .35, 4.2, .05, .7, -.2, -.04, 1.2); W.window([4.4, 5.4, .05, 2.45], { rail: .82, o: -.55, blinds: 0, w: .1 }); doorIn(W, [5.6, L - .35, .05, 2.45], M.shop, 1.3); for (const [a, b] of [[4.2, 4.4], [5.4, 5.6]]) W.box(M.shop, a, b, .05, 2.45, -.58, -.06, 1.2);
    pierced(A30[2], M.common, 11, [[.9, 1.8, 8, 9.5], [4.4, 5.3, 8, 9.5], [.9, 1.8, 4.8, 6.3], [4.4, 5.3, 4.8, 6.3], [2.6, 3.6, .05, 2.2, slabDoor], [2.6, 3.6, 7.4, 9.5, slabDoor], [2.6, 3.6, 4.1, 6.2, slabDoor]]); balcony(A30[2], 2.2, 6, 7.36); balcony(A30[2], 2.2, 6, 4.06); flight(A30[2], 5.6, 4.1, 3.3, 7.3, .55, .95);
  }

  // ==================== 2634: one floor, dark shopfront ====================
  const A34 = building(RINGS.b2634, 5.1, [[null, 5.75], [0, 5.45, M.common], [0, 5.45, M.common], [null, 5.45], [0, 5.45, M.common], [null, 0]], { roofTint: [1.12, 1.12, 1.12] });
  {
    const W = A34[0], L = W.L, shop = [.3, L - .3, .05, 3.9]; W.face(M.dark, { y1: 5.75, holes: [shop], step: 1, tint: [.86, .88, .9] }); W.box(M.coping, .02, L - .02, 5.75, 5.87, -.3, .1); W.box(M.limestone, .02, L - .02, 5, 5.12, 0, .06);
    W.box(M.shop, .1, L - .1, 2.95, 3.95, -.2, .1); W.box(M.shop, .1, L - .1, 3.95, 4.04, 0, .16, 1.3); W.window([.5, 2.9, .65, 2.95], { cols: 2, rail: 0, o: -.16, blinds: 0 }); W.window([4.35, 6.85, .65, 2.95], { cols: 2, rail: 0, o: -.16, blinds: 0 }); W.window([3.1, 4.15, .05, 2.95], { rail: .8, o: -.75, blinds: 0, w: .1 });
    for (const [a, b] of [[.5, 2.9], [4.35, 6.85]]) W.box(M.shop, a, b, .05, .65, -.2, -.03, 1.15); for (const [a, b] of [[.3, .5], [2.9, 3.1], [4.15, 4.35], [6.85, L - .3]]) W.box(M.shop, a, b, .05, 2.95, -.78, -.02, 1.1);
    pierced(A34[3], M.common, 5.45, [[1, 2, .05, 2.2, slabDoor], [3.6, 5.6, 1.4, 2.8, { cols: 3 }]]);
  }

  // doorways set back from the street: a step to stand on and a ceiling over it
  for (const [a, b, y] of [[1.32, 13.08, 0], [15.05, 21.69, 0], [22.99, 29.92, 3], [30.79, 37.95, 2.67], [38.59, 45.88, 2.58], [46.67, 52.84, 2.45], [53.51, 60.23, 2.95]]) {
    block(M.limestone, a, b, 0, .075, .012, .82, .9); if (y) block(M.shop, a, b, y + .012, y + .07, .22, .82, .9);
  }

  // ==================== the two alley buildings ====================
  { const W = building(RINGS.alley1, 3.3, [[null, 3.5], [0, 3.5, M.common], [null, 3.5], [0, 3.5, M.common]]); pierced(W[0], M.common, 3.5, [[1, 1.9, .05, 2.2, slabDoor], [3.4, 4.6, 1.2, 2.2]]); W[2].face(M.common, { y1: 3.5, holes: [[1, 4.7, .05, 2.6]] }); W[2].box(M.white, 1, 4.7, .05, 2.6, -.2, -.12, .88); for (let i = 1; i < 5; i++) W[2].box(M.gray, 1, 4.7, i * .51, i * .51 + .03, -.12, -.1); }
  { // the garage behind 2624 to 2626: tan brick, hipped shingle roof
    const R = RINGS.alley2, W = R.map((p, i) => wall(p, R[(i + 1) % 4])), y = 2.35; W[0].face(M.common, { y1: y }); pierced(W[2], M.common, y, [[.9, 1.8, 1.2, 1.75], [2.6, 3.5, .05, 2.1, { frame: M.gray, rail: 0, blinds: 0 }], [4.1, 5, 1.2, 1.75]]); W[1].face(M.common, { y1: y }); W[3].face(M.common, { y1: y, holes: [[1.2, 5.2, .05, 2.1]] }); W[3].box(M.white, 1.2, 5.2, .05, 2.1, -.2, -.12, .85);
    const e = .4, o = [[R[0][0] - e, R[0][1] - e], [R[1][0] + e, R[1][1] - e], [R[2][0] + e, R[2][1] + e], [R[3][0] - e, R[3][1] + e]], z = ([a, d], h) => [a, h, -d], r1 = [33.4, 22.6], r2 = [33.4, 23.4], sh = [.62, .61, .6];
    const slope = (P) => { const c4 = P.map(() => sh); (P.length === 4 ? quad : tri)(M.roof, P, P.map(([a, , d]) => [a / 6, d / 6]), c4); };
    slope([z(o[0], y), z(o[1], y), z(r1, 3.25)]); slope([z(o[1], y), z(o[2], y), z(r2, 3.25), z(r1, 3.25)]); slope([z(o[2], y), z(o[3], y), z(r2, 3.25)]); slope([z(o[3], y), z(o[0], y), z(r1, 3.25), z(r2, 3.25)]);
    quad(M.roof, [z(o[3], y), z(o[2], y), z(o[1], y), z(o[0], y)], null, Array(4).fill([.5, .5, .5]));
  }

  // ==================== roofs of the row ====================
  const unit = (a, d, y, w = 1.5, l = 1.1, h = 1) => { block(M.gray, a, a + w, y + .15, y + h, d, d + l, 1.15); block(M.steel, a + .1, a + w - .1, y, y + .15, d + .1, d + l - .1); beam(M.frame, [a + w / 2, y + h, -(d + l / 2)], [a + w / 2, y + h + .05, -(d + l / 2)], l * .7, l * .7, 1.3, "drum"); block(M.steel, a - .02, a, y + .3, y + h - .15, d + .12, d + l - .12); };
  const pipe = (a, d, y, h = .6, r = .24) => beam(M.gray, [a, y, -d], [a, y + h, -d], r, r, .85, "drum");
  const skylight = (a, d, y) => { block(M.white, a, a + 1.3, y, y + .3, d, d + 2, .9); block(M.glass, a + .08, a + 1.22, y + .3, y + .36, d + .08, d + 1.92, 1.25); };
  const chimney = (a, d, y, h) => { building([[a, d], [a + .85, d], [a + .85, d + .7], [a, d + .7]], y + h, Array(4).fill([y, y + h, M.common, [.92, .82, .76]])); block(M.coping, a - .06, a + .91, y + h, y + h + .1, d - .06, d + .76); block(M.terracotta, a + .25, a + .6, y + h + .1, y + h + .4, d + .2, d + .5, .9); };
  unit(17, 6, 11.3); skylight(18, 12, 11.3); pipe(15.8, 15, 11.3); pipe(20, 4, 11.3, .8); chimney(15, 17.5, 11.3, 1.5);
  unit(24, 7, 12.2, 1.7, 1.2); unit(23.6, 25, 12.2); skylight(25.5, 14, 12.2); chimney(27.4, 21, 12.2, 1.4); pipe(26.6, 30, 12.2); pipe(23, 18, 12.2, .8); block(M.shade, 22.4, 25.2, 12.2, 12.22, 31, 36.6, .82);
  unit(32.4, 10, 7.3); skylight(34, 4.5, 7.3); pipe(31.6, 15.5, 7.3); chimney(36.2, 5.2, 7.3, 2.4); block(M.shade, 32.6, 35.6, 7.3, 7.32, 13, 17, .85);
  unit(40.4, 8, 7.8, 1.9, 1.3); unit(39.5, 28, 7.8); skylight(42, 13, 7.8); skylight(40, 21, 7.8); pipe(43, 5, 7.8); pipe(42, 33, 7.8, .8); chimney(38.6, 16, 7.8, 1.6);
  unit(48.6, 7, 10.5); skylight(47.6, 12, 10.5); pipe(50.8, 4, 10.5); chimney(50.4, 15, 10.5, 1.4);
  unit(55, 6, 5.1, 1.8, 1.3); unit(55.4, 22, 5.1, 1.8, 1.3); skylight(56.6, 12, 5.1); pipe(54, 16, 5.1); pipe(57.8, 28, 5.1, .8); block(M.shade, 53, 56, 5.1, 5.12, 29, 34, .84); pipe(47.6, 31, 3.3); pipe(50, 34, 3.3, .5);

  // ==================== the sidewalk ====================
  {
    const step = 2.2, n = Math.ceil(61.94 / step), y = .05, pits = [[23.3, -3.35], [36.1, -3.35]].map(([a, d]) => [a, d]);
    const cell = (a, b, d, e, k) => quad(M.walk, [[a, y, -d], [b, y, -d], [b, y, -e], [a, y, -e]], [[a / 3, -d / 3], [b / 3, -d / 3], [b / 3, -e / 3], [a / 3, -e / 3]], [[a, d], [b, d], [b, e], [a, e]].map(([p, q]) => { const v = (.92 + noise(p * .5, q * .7 + 40) * .16) * k; return [v, v, v]; }));
    // the walk runs to the fronts; a pale curb along the street
    for (let i = 0; i < n; i++) { const a = -1.4 + i * 61.94 / n, b = a + 61.94 / n; cell(a, b, -4.1, -2.1, 1); cell(a, b, -2.1, 0, .97); }
    block(M.limestone, -1.4, 60.54, 0, .055, -4.3, -4.1, 1.1);
    for (const [a, d] of pits) { block(M.soil, a - .7, a + .7, .03, .075, d - .55, d + .55); for (const [p, q, r, s] of [[-.76, .76, -.61, -.55], [-.76, .76, .55, .61], [-.76, -.7, -.55, .55], [.7, .76, -.55, .55]]) block(M.steel, a + p, a + q, .03, .1, d + r, d + s, 1.2); tree(a, d, a < 30 ? 8.6 : 7.4, a < 30 ? 4 : 11); }
    // street light, hydrant, bike racks
    beam(M.gray, [10.9, .05, 3.8], [10.9, 8.6, 3.8], .18, .18, 1, "drum"); beam(M.gray, [10.9, .05, 3.8], [10.9, .5, 3.8], .34, .34, .9, "drum"); beam(M.gray, [10.9, 8.5, 3.8], [10.7, 9.2, 4.8], .1, .1); beam(M.gray, [10.7, 9.2, 4.8], [10.7, 9.3, 5.9], .1, .1); beam(M.gray, [10.7, 9.28, 5.7], [10.7, 9.3, 6.4], .28, .14, 1.1);
    beam(M.signred, [3.9, .05, 3.6], [3.9, .7, 3.6], .24, .24, 1, "drum"); beam(M.signred, [3.7, .5, 3.6], [4.1, .5, 3.6], .13, .13, 1, "drum"); beam(M.signred, [3.9, .7, 3.6], [3.9, .82, 3.6], .16, .16, 1, "drum");
    for (const a of [18.9, 41, 43.2, 56.5]) { for (const s of [-.38, .38]) beam(M.iron, [a + s, .05, 3.5], [a + s, .8, 3.5], .06, .06); beam(M.iron, [a - .41, .83, 3.5], [a + .41, .83, 3.5], .06, .06); }
  }
  // A street tree: trunk, forking limbs, clumps of foliage with loose leaves over them
  function tree(a, d, h, seed) {
    const r = seeded(seed), z = -d, top = h * .4; beam(M.bark, [a, .05, z], [a + .08, top, z], .22, .22, 1, "drum"); const tips = [];
    for (let i = 0; i < 7; i++) { const t = i * 2.4 + r(), l = h * (.16 + r() * .13), p = [a + .08 + Math.cos(t) * l, top + h * (.14 + r() * .26), z + Math.sin(t) * l * .9]; beam(M.bark, [a + .08, top - .3 + r() * .25, z], p, .09, .09, 1, "drum"); tips.push(p); } tips.push([a, h * .84, z]);
    for (const p of tips) {
      const s = h * (.115 + r() * .035); put(M.leaf2, p, [1, 0, 0], [0, 1, 0], [0, 0, 1], [s * 2, s * 1.6, s * 2], .85 + r() * .3, "ball");
      for (let i = 0; i < 150; i++) { const u = r() * 6.283, v = Math.acos(1 - 2 * r()), k = s * (.85 + r() * .75), n = [Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)], q = [p[0] + n[0] * k, p[1] + n[1] * k * .85, p[2] + n[2] * k], w = r() * 6.283, X = [Math.cos(w), 0, Math.sin(w)], tl = .3 + r() * .9, Y = [-Math.sin(w) * Math.sin(tl), Math.cos(tl), Math.cos(w) * Math.sin(tl)], Z = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]], g = .17 + r() * .14; put(M.leaf, q, X, Y, Z, [g, g * .8, 1], .75 + r() * .5, "leaf"); }
    }
  }

  // ----- everything collected becomes one mesh per material, and one instanced mesh per material and shape -----
  for (const [m, g] of bins) {
    const b = new THREE.BufferGeometry(); for (const [k, s, v] of [["position", 3, g.p], ["normal", 3, g.n], ["uv", 2, g.u], ["color", 3, g.c]]) b.setAttribute(k, new THREE.BufferAttribute(new Float32Array(v), s));
    const mesh = new THREE.Mesh(b, m); mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const shapes = { box: new THREE.BoxGeometry(1, 1, 1), drum: new THREE.CylinderGeometry(.5, .5, 1, 12), ball: new THREE.IcosahedronGeometry(.5, 0), leaf: new THREE.PlaneGeometry(1, 1) }, tone = new THREE.Color();
  for (const [m, kinds] of boxes) for (const [kind, list] of Object.entries(kinds)) {
    const mesh = new THREE.InstancedMesh(shapes[kind], m, list.length); list.forEach(({ m: mat, k }, i) => { mesh.setMatrixAt(i, mat); mesh.setColorAt(i, tone.setRGB(k, k, k)); });
    mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  return root;
}
