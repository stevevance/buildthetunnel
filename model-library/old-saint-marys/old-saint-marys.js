/*
 * Old St. Mary's Catholic Church, 1500 S Michigan Ave, South Loop, Chicago. The sixth church of the city's oldest Catholic
 * parish, run by the Paulist Fathers; designed by Prisco Serena Sturm Architects (now Serena Sturm Architects) and dedicated
 * July 21, 2002. Two metal roofs, each a single tilted plane with one curved side: the gray one over the nave climbs toward
 * Michigan Ave, the white one beside it climbs north to a pointed prow. Round them are flat-roofed concrete wings, a courtyard
 * on the south, and a small wedge-shaped tower with a white cross. For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 153273205 (the church). It does not replace way 153273203 (the parish center next door, which
 * closes the courtyard on the south, by Newman Architects) or way 231111855 (Old St. Mary's School, 1474 S Michigan Ave).
 *
 * Where the numbers come from (full list in old-saint-marys.md):
 *   - Measured on Cook County's 2023 and 2025 aerials (+-0.4 m), then moved 0.8 m west and 2.1 m north to sit on
 *     OpenStreetMap's outline: both roofs' edges, seam directions and joints, the wings, tower, courtyard, rooftop units.
 *   - Scaled from one photo by the parish center's architect (+-0.7 m; camera worked out from eye height and the aerial): the
 *     tower (16.7 m) and cross (21.2 m), the Michigan Ave wall (4.8 m), the white roof's east edge and slope, panel joints.
 *   - Estimated from shadows on the aerials (+-1.5 m): the gray roof's slope, the west wing (7 m), the white prow (13.8 m).
 *   - Not measured: the State's 2022 LiDAR server was down, so no height here is checked against LiDAR.
 *   - Assumed: every window and door except the entrance under the blue awning; the stained glass's place and colors (the
 *     parish says the nave and chapel have it, no open photo shows it from outside); planting, tables.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level. It needs a DOM with <canvas>: the
 * textures are painted in code. The awning's lettering is left out on purpose. 15,523 triangles, 29 materials.
 */
export const OLD_SAINT_MARYS_CENTRE = [-87.624505, 41.861336];
export const OLD_SAINT_MARYS_BBOX = [-87.624830, 41.861070, -87.624145, 41.861575];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.861336 * Math.PI / 180);
/* The outline replaced, metres from the center, x then z. */
const OUTLINE = [[-22.06, -15.13], [7.11, -21.58], [24.37, -18.53], [21.83, -6.64], [23.86, -1.04], [26.41, 5.86], [27.04, 27.69],
  [19.19, 27.51], [18.71, 11.11], [-2.79, 7.84], [-14.51, 10.11], [-14.25, 27.91], [-25.08, 28.09], [-25.29, 5.05], [-22.06, -15.13]];

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function oldSaintMarysBuildingFootprints(origin = OLD_SAINT_MARYS_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [OUTLINE.flatMap(([x, z]) => [(OLD_SAINT_MARYS_CENTRE[0] + x / M_LON - origin[0]) * k, (origin[1] - (OLD_SAINT_MARYS_CENTRE[1] - z / M_LAT)) * M_LAT])];
}

/* Everything below is in the aerial's frame; SHIFT moves it onto OpenStreetMap's outline. */
const SHIFT = [-0.8, -2.1];
/* The curved sides, points along them as measured; smooth() rounds them. */
const NAVE_CURVE = [[-5.5, -14.9], [-2.5, -15.15], [0, -14.95], [2, -14.3], [4, -13.05], [6, -11.3], [8, -9.1], [9.6, -7]];
const PROW_CURVE = [[27.5, -17.5], [24.1, -17.2], [22, -16.7], [19.9, -15.75], [17.8, -14.4], [15.75, -12.6], [13.7, -10.3], [12.2, -8.1], [11.2, -6.1]];

export function buildOldSaintMarys({ THREE, origin = OLD_SAINT_MARYS_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const gray = (s) => "rgb(" + s + "," + s + "," + s + ")";
  /* Soft blotches that wrap round the edges, for concrete and roofs. */
  const blotches = (g, w, h, n, seed, dark) => {
    for (let i = 0; i < n; i++) {
      const x = hash(i + seed) * w, y = hash(i + seed + 500) * h, r = 30 + 70 * hash(i + seed + 900); g.fillStyle = "rgba(" + dark + "," + (0.008 + 0.016 * hash(i + seed + 77)) + ")";
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.beginPath(); g.arc(x + dx, y + dy, r, 0, 7); g.fill(); }
    }
  };
  /* Two concrete panels, each 4 m wide and 4.4 m high, slightly different, with dark joints. */
  const panelTex = canvas(1024, 512, (g, w, h) => {
    for (let i = 0; i < 2; i++) { g.fillStyle = gray(i ? 246 : 253); g.fillRect(i * w / 2, 0, w / 2, h); }
    blotches(g, w, h, 90, 3, "90,75,55");
    g.fillStyle = "#968d80"; g.fillRect(0, 0, 7, h); g.fillRect(w / 2, 0, 7, h); g.fillRect(0, h - 7, w, 7);
  });
  /* Flat roof: gray strips 1 m wide with darker laps and grime. */
  const deckTex = canvas(512, 512, (g, w, h) => {
    for (let i = 0; i < 6; i++) { g.fillStyle = gray(226 + Math.round(hash(i * 5 + 2) * 28)); g.fillRect(i * w / 6, 0, w / 6, h); g.fillStyle = "#8f8d8a"; g.fillRect(i * w / 6, 0, 4, h); g.fillRect(i * w / 6, hash(i + 40) * h, w / 6, 4); }
    blotches(g, w, h, 70, 21, "50,48,45");
  });
  /* Metal roof pans, a little uneven along their length. */
  const panTex = canvas(256, 256, (g, w, h) => { g.fillStyle = "#fbfbfb"; g.fillRect(0, 0, w, h); blotches(g, w, h, 40, 61, "70,70,70"); });
  /* Pavers, 1.2 m */
  const paverTex = canvas(256, 256, (g, w, h) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = gray(232 + Math.round(hash(i * 13 + j * 5) * 23)); g.fillRect(i * 64, j * 64, 64, 64); g.fillStyle = "#a89c86"; g.fillRect(i * 64, j * 64, 2, 64); g.fillRect(i * 64, j * 64, 64, 2); }
  });
  /* Colored glass: slanted pieces in quiet blues, golds and greens between dark leads. A plain pattern, not the real design. */
  const stainedTex = canvas(256, 512, (g, w, h) => {
    const colors = ["#3f5f86", "#6d8fb0", "#c9a65a", "#8aa79a", "#a9b9c4", "#7c4f4a", "#4f7a78", "#d9cda6"];
    g.fillStyle = "#26282c"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) {
      const s = (k) => (hash(k) - 0.5) * 20, x = i * 64, y = j * h / 9, d = h / 9; g.fillStyle = colors[Math.floor(hash(i * 17 + j * 29 + 5) * colors.length)];
      g.beginPath(); g.moveTo(x + 4, y + 14 + s(j * 5 + i)); g.lineTo(x + 60, y + 14 + s(j * 5 + i + 1)); g.lineTo(x + 60, y + d + 8 + s(j * 5 + i + 6)); g.lineTo(x + 4, y + d + 8 + s(j * 5 + i + 5)); g.fill();
    }
  });
  /* key: [color, roughness, metalness, texture, the metres one repeat covers] */
  const LOOKS = {
    concrete: ["#d2c7b3", 0.95, 0, panelTex, [8, 4.4]], tower: ["#d8ceba", 0.95, 0, panelTex, [9.5, 5.6]], coping: ["#bdb4a4", 0.85, 0.05], plinth: ["#a69c8c", 0.95, 0], soffit: ["#d9d3c6", 0.95, 0],
    nave: ["#92979a", 0.7, 0.15, panTex, [9, 9]], naveRib: ["#7f8588", 0.7, 0.15], prow: ["#e6e5df", 0.7, 0.05, panTex, [9, 9]], prowRib: ["#d0cfc8", 0.7, 0.05], fascia: ["#efeee9", 0.7, 0.05], fasciaGray: ["#a3a8aa", 0.7, 0.1],
    deck: ["#a9a7a3", 0.95, 0, deckTex, [6, 6]], unit: ["#d5dad6", 0.75, 0.1], duct: ["#b9bfc6", 0.7, 0.15], rust: ["#a4643e", 0.95, 0], fan: ["#4d5257", 0.85, 0.05],
    glass: ["#50616d", 0.5, 0.15], stained: ["#ffffff", 0.55, 0.05, stainedTex, [1.2, 4]], frame: ["#4a4640", 0.65, 0.15], door: ["#39444b", 0.55, 0.1],
    awning: ["#2f5c88", 0.9, 0], cross: ["#f3f2ee", 0.65, 0.05], plaza: ["#e6e1d7", 0.95, 0], paver: ["#cdbd9f", 0.95, 0, paverTex, [4.8, 4.8]],
    bed: ["#6b6a45", 1, 0], leaf: ["#5e7a3c", 1, 0], leaf2: ["#74894a", 1, 0], trunk: ["#5d5044", 1, 0], table: ["#8b9094", 0.7, 0.15],
  };
  const bins = {}, K = 111320 * Math.cos(origin[1] * Math.PI / 180);
  const X0 = (OLD_SAINT_MARYS_CENTRE[0] - origin[0]) * K + SHIFT[0], Z0 = (origin[1] - OLD_SAINT_MARYS_CENTRE[1]) * M_LAT + SHIFT[1];

  /*
   * A flat polygon from corners [x, y, z]. "out" is a rough outward direction; it settles which way the face looks. Concave
   * outlines are cut into triangles. Texture coordinates are given, or worked out from the metres.
   */
  const face = (key, pts, out, uvs) => {
    const b = (bins[key] ||= { p: [], n: [], t: [] }), T = LOOKS[key][4] || [1, 1];
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], d = pts[(i + 1) % pts.length]; nx += (a[1] - d[1]) * (a[2] + d[2]); ny += (a[2] - d[2]) * (a[0] + d[0]); nz += (a[0] - d[0]) * (a[1] + d[1]); }
    const len = Math.hypot(nx, ny, nz); if (len < 1e-6) return;
    const s = (nx * out[0] + ny * out[1] + nz * out[2] < 0 ? -1 : 1) / len; nx *= s; ny *= s; nz *= s;
    const drop = Math.abs(ny) > 0.5 ? 1 : Math.abs(nx) > Math.abs(nz) ? 0 : 2;
    const flat = pts.map((p) => new THREE.Vector2(...(drop === 1 ? [p[0], p[2]] : drop === 0 ? [p[2], p[1]] : [p[0], p[1]])));
    const uv = uvs || flat.map((v) => [v.x / T[0], v.y / T[1]]);
    for (const tri of pts.length === 3 ? [[0, 1, 2]] : THREE.ShapeUtils.triangulateShape(flat, [])) {
      const [a, c, d] = tri.map((i) => pts[i]), e = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
      const turn = (e[1] * f[2] - e[2] * f[1]) * nx + (e[2] * f[0] - e[0] * f[2]) * ny + (e[0] * f[1] - e[1] * f[0]) * nz;
      for (const i of turn > 0 ? tri : [tri[0], tri[2], tri[1]]) { b.p.push(pts[i][0] + X0, pts[i][1], pts[i][2] + Z0); b.n.push(nx, ny, nz); b.t.push(...uv[i]); }
    }
  };
  const num = (h) => (typeof h === "function" ? h : () => h);
  /* A wall from p to q ([x, z]), bottom h0, top h1 (numbers or functions of x, z); side is +1 if outside is on the left. */
  const wall = (key, p, q, h0, h1, side = 1, start = 0) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), T = LOOKS[key][4] || [1, 1], lo = num(h0), hi = num(h1), n = [(q[1] - p[1]) / L * side, 0, -(q[0] - p[0]) / L * side];
    face(key, [[p[0], lo(...p), p[1]], [q[0], lo(...q), q[1]], [q[0], hi(...q), q[1]], [p[0], hi(...p), p[1]]], n,
      [[start / T[0], lo(...p) / T[1]], [(start + L) / T[0], lo(...q) / T[1]], [(start + L) / T[0], hi(...q) / T[1]], [start / T[0], hi(...p) / T[1]]]);
    return start + L;
  };
  const isLeft = (ring) => { let a = 0; ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; a += p[0] * q[1] - q[0] * p[1]; }); return a > 0 ? 1 : -1; };   // which side of a closed ring is outside
  const cap = (key, ring, h, up = 1) => face(key, ring.map(([x, z]) => [x, num(h)(x, z), z]), [0, up, 0]);
  const prism = (key, ring, h0, h1, topKey = key) => { const s = isLeft(ring); let u = 0; ring.forEach((p, i) => { u = wall(key, p, ring[(i + 1) % ring.length], h0, h1, s, u); }); cap(topKey, ring, h1); };
  const box = (key, x0, x1, h0, h1, z0, z1) => prism(key, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], h0, h1);
  /* A square bar from p to q ([x, y, z]), w thick, d deep. */
  const bar = (key, p, q, w, d = w) => {
    const dir = new THREE.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]).normalize(), up = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const a = new THREE.Vector3().crossVectors(dir, up).normalize(), b = new THREE.Vector3().crossVectors(dir, a);
    const at = (o, i, j) => [o[0] + a.x * i * w / 2 + b.x * j * d / 2, o[1] + a.y * i * w / 2 + b.y * j * d / 2, o[2] + a.z * i * w / 2 + b.z * j * d / 2], ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    ring.forEach(([i, j], k) => { const [i2, j2] = ring[(k + 1) % 4], m = [(i + i2) / 2, (j + j2) / 2]; face(key, [at(p, i, j), at(p, i2, j2), at(q, i2, j2), at(q, i, j)], [a.x * m[0] + b.x * m[1], a.y * m[0] + b.y * m[1], a.z * m[0] + b.z * m[1]]); });
    for (const [o, g] of [[p, -1], [q, 1]]) face(key, ring.map(([i, j]) => at(o, i, j)), [dir.x * g, dir.y * g, dir.z * g]);
  };
  /* A smooth line through the points (Catmull-Rom), n steps between each two. */
  const smooth = (pts, n = 4) => pts.slice(0, -1).flatMap((p, i) => Array.from({ length: n }, (_, k) => {
    const t = k / n, a = pts[Math.max(i - 1, 0)], c = pts[i + 1], d = pts[Math.min(i + 2, pts.length - 1)];
    return [0, 1].map((j) => 0.5 * (2 * p[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * p[j] + 4 * c[j] - d[j]) * t * t + (3 * p[j] - a[j] - 3 * c[j] + d[j]) * t * t * t));
  })).concat([pts[pts.length - 1]]);
  /* Keeps the part of a convex ring where test([x, z]) >= 0; inset() moves every side in by dist(p, q). */
  const clip = (ring, test) => ring.flatMap((p, i) => { const q = ring[(i + 1) % ring.length], a = test(p), b = test(q), o = a >= 0 ? [p] : []; if ((a >= 0) !== (b >= 0)) o.push([p[0] + (q[0] - p[0]) * a / (a - b), p[1] + (q[1] - p[1]) * a / (a - b)]); return o; });
  const inset = (ring, dist) => { const s = isLeft(ring); return ring.reduce((r, p, i) => { const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / L * s, (q[0] - p[0]) / L * s], d = dist(p, q); return clip(r, (c) => (c[0] - p[0]) * n[0] + (c[1] - p[1]) * n[1] - d); }, ring); };

  /*
   * A window on the wall from p to q (outside on the left when side = 1): from s0 to s1 metres along it, h0 to h1 up, in nx by
   * ny panes. The glass stands 9 cm out from the wall and the frame about 17 cm, so nothing is flush.
   */
  const windowOn = (p, q, side, s0, s1, h0, h1, nx, ny, key = "glass") => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), d = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [d[1] * side, -d[0] * side], T = LOOKS[key][4];
    const at = (s, h, o) => [p[0] + d[0] * s + n[0] * o, h, p[1] + d[1] * s + n[1] * o];
    face(key, [at(s0, h0, 0.09), at(s1, h0, 0.09), at(s1, h1, 0.09), at(s0, h1, 0.09)], [n[0], 0, n[1]], T ? [[s0 / T[0], h0 / T[1]], [s1 / T[0], h0 / T[1]], [s1 / T[0], h1 / T[1]], [s0 / T[0], h1 / T[1]]] : undefined);
    for (let i = 0; i <= nx; i++) { const s = s0 + (s1 - s0) * i / nx; bar("frame", at(s, h0, 0.09), at(s, h1, 0.09), 0.1, 0.16); }
    for (let j = 0; j <= ny; j++) { const h = h0 + (h1 - h0) * j / ny; bar("frame", at(s0, h, 0.08), at(s1, h, 0.08), 0.13, 0.09); }
  };

  /* ---------- the two metal roofs ---------- */
  /*
   * Each roof is one plane. Its height grows along the seams' direction, dir, from a base point; slope and base come from the
   * photo and the shadows (see the header).
   */
  const plane = (base, dir, h, slope) => (x, z) => h + slope * ((x - base[0]) * dir[0] + (z - base[1]) * dir[1]);
  const NAVE_DIR = [0.9975, 0.07], PROW_DIR = [0.198, -0.98];
  const naveH = plane([-21.2, -11.6], NAVE_DIR, 4.95, 0.205), prowH = plane([21.6, 12.2], PROW_DIR, 8, 0.19);
  const nave = [[-23.4, 3], [-21.2, -11.6], ...smooth(NAVE_CURVE), [9.2, 2], [8.7, 11.3]];
  const prow = [...smooth(PROW_CURVE), [10.4, 0], [9.1, 10.2], [21.6, 12.2]];
  const metalRoof = (ring, h, dir, key, rib, edge, joints, walls) => {
    const s = isLeft(ring), side = [-dir[1], dir[0]], low = (x, z) => h(x, z) - 0.42;
    cap(key, ring, h); cap("soffit", ring, low, -1);
    ring.forEach((p, i) => wall(edge, p, ring[(i + 1) % ring.length], low, h, s));
    /* standing seams, 45 cm apart, cut off at the roof's edge */
    const across = ring.map((p) => p[0] * side[0] + p[1] * side[1]), inner = inset(ring, () => 0.08);
    for (let a = Math.min(...across) + 0.3; a < Math.max(...across) - 0.2; a += 0.45) {
      const strip = clip(clip(inner, (p) => p[0] * side[0] + p[1] * side[1] - a + 0.035), (p) => a + 0.035 - p[0] * side[0] - p[1] * side[1]); if (strip.length < 3) continue;
      const along = strip.map((p) => p[0] * dir[0] + p[1] * dir[1]), lo = Math.min(...along), hi = Math.max(...along); if (hi - lo < 0.5) continue;
      const end = (t) => { const x = dir[0] * t + side[0] * a, z = dir[1] * t + side[1] * a; return [x, h(x, z) + 0.01, z]; }; bar(rib, end(lo + 0.03), end(hi - 0.03), 0.07, 0.12);
    }
    for (const [p, q] of joints) bar(rib, [p[0], h(...p) + 0.03, p[1]], [q[0], h(...q) + 0.03, q[1]], 0.16, 0.16);
    /* the walls under it */
    let u = 0; const sw = isLeft(walls); walls.forEach((p, i) => { u = wall("concrete", p, walls[(i + 1) % walls.length], 0, (x, z) => low(x, z) + 0.05, sw, u); });
  };
  const naveWalls = inset(nave, () => 0.6), prowWalls = inset(prow, (p, q) => (Math.abs(p[0] - 21.6) < 0.01 && q[0] > 27 ? 1.7 : 0.6));   // the white roof reaches out over the sidewalk side
  metalRoof(nave, naveH, NAVE_DIR, "nave", "naveRib", "fasciaGray", [[[-10, -13.7], [-12.3, 5.6]], [[1.1, -14.3], [-1.4, 8.4]]], naveWalls);
  metalRoof(prow, prowH, PROW_DIR, "prow", "prowRib", "fascia", [[[10.6, -0.5], [24, 1.2]]], prowWalls);

  /* ---------- the flat-roofed parts ---------- */
  /*
   * ring is the whole outline; only sides listed in open face the outside and get a wall, a parapet and a coping. The other
   * sides end inside a neighbouring part.
   */
  const lowPart = (ring, open, deck, top, plinth = true) => {
    const s = isLeft(ring); cap("deck", ring, deck);
    let u = 0;
    for (const i of open) {
      const p = ring[i], q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [(q[1] - p[1]) / L * s, -(q[0] - p[0]) / L * s], mv = (c, o) => [c[0] - n[0] * o, c[1] - n[1] * o];
      u = wall("concrete", p, q, 0, top, s, u); wall("coping", mv(p, 0.32), mv(q, 0.32), deck, top, -s);
      const d = [(q[0] - p[0]) / L * 0.05, (q[1] - p[1]) / L * 0.05], a = [p[0] - d[0], p[1] - d[1]], b = [q[0] + d[0], q[1] + d[1]];
      prism("coping", [mv(a, -0.07), mv(b, -0.07), mv(b, 0.38), mv(a, 0.38)], top - 0.02, top + 0.1); if (plinth) prism("plinth", [mv(a, -0.04), mv(b, -0.04), mv(b, 0.2), mv(a, 0.2)], 0, 0.5);
    }
  };
  const NORTH = [[-21.1, -13.3], [9.5, -19.8], [25.1, -17.1], [24.6, -14.6], [14, -8], [8, -4], [-10, -8], [-20.7, -11]];
  const LINK = [[-13.6, 11.9], [-2, 9.7], [19.9, 12.3], [19.5, 6], [-13.6, 4.6]];
  const EAST = [[24.05, -0.9], [27.2, 6.9], [27.7, 29.6], [20, 29.6], [20, 8], [21.5, -0.9]];
  const WEST = [[-23.6, 4.35], [-13.6, 5.9], [-13.3, 29.75], [-24.2, 29.75], [-24.4, 7]];
  lowPart(NORTH, [7, 0, 1, 2], 4.3, 4.75); lowPart(LINK, [0, 1], 4.3, 4.75); lowPart(EAST, [0, 1, 2, 3], 4.3, 4.8); lowPart(WEST, [0, 1, 2, 3, 4], 6.6, 7.05);
  /* A low wall on the east wing's roof, tapering away from the tower */
  { const x = 26.3, z0 = 17.5, z1 = 27; face("concrete", [[x + 0.12, 4.3, z0], [x + 0.12, 4.3, z1], [x + 0.12, 6.1, z1], [x + 0.12, 4.5, z0]], [1, 0, 0]); face("concrete", [[x - 0.12, 4.3, z0], [x - 0.12, 4.3, z1], [x - 0.12, 6.1, z1], [x - 0.12, 4.5, z0]], [-1, 0, 0]); bar("coping", [x, 4.5, z0], [x, 6.1, z1], 0.34, 0.1); box("concrete", x - 0.12, x + 0.12, 4.3, 4.5, z0 - 0.05, z0 + 0.05); }

  /* ---------- the tower and the cross ---------- */
  /*
   * An open-topped wedge: the south wall climbs to its south-east corner, the east wall falls away to the north, and the north
   * wall leans back from its foot. Inside the parapet is a sloping metal roof.
   */
  {
    const w = 23.1, e = 27.86, s = 29.75, nf = 25.9, nt = 27.1, H = { sw: 14.2, se: 16.7, ne: 15, nw: 12.7 }, t = 0.3;
    const UV = (a) => a.map(([u, h]) => [u / 9.5, h / 5.6]);
    face("tower", [[w, 0, s], [e, 0, s], [e, H.se, s], [w, H.sw, s]], [0, 0, 1], UV([[0, 0], [4.76, 0], [4.76, H.se], [0, H.sw]]));
    face("tower", [[e, 0, s], [e, 0, nf], [e, H.ne, nt], [e, H.se, s]], [1, 0, 0], UV([[4.75, 0], [8.6, 0], [7.4, H.ne], [4.75, H.se]]));
    face("tower", [[w, 0, s], [w, 0, nf], [w, H.nw, nt], [w, H.sw, s]], [-1, 0, 0], UV([[4.75, 0], [8.6, 0], [7.4, H.nw], [4.75, H.sw]]));
    face("tower", [[w, 0, nf], [e, 0, nf], [e, H.ne, nt], [w, H.nw, nt]], [0, 0.1, -1], UV([[0, 0], [4.76, 0], [4.76, H.ne], [0, H.nw]]));
    /* the sloping roof inside, the parapet's inner faces and its metal cap */
    const inn = { w: w + t, e: e - t, s: s - t, n: nt + t }, hin = (x, z) => 11.9 + (x - w) * 0.38 + (z - nt) * 0.3, topS = (x) => H.sw + (x - w) / (e - w) * (H.se - H.sw), topN = (x) => H.nw + (x - w) / (e - w) * (H.ne - H.nw), topAt = (x, z) => topN(x) + (topS(x) - topN(x)) * (z - nt) / (s - nt);
    const C = [[inn.w, inn.n], [inn.e, inn.n], [inn.e, inn.s], [inn.w, inn.s]], O = [[w, nt], [e, nt], [e, s], [w, s]];
    face("naveRib", [C[0], C[1], C[2]].map(([x, z]) => [x, hin(x, z), z]), [0, 1, 0]); face("naveRib", [C[0], C[2], C[3]].map(([x, z]) => [x, hin(x, z), z]), [0, 1, 0]);
    C.forEach((p, i) => wall("coping", p, C[(i + 1) % 4], (x, z) => hin(x, z) - 0.02, topAt, -isLeft(C)));
    O.forEach((p, i) => { const q = O[(i + 1) % 4], c = C[i], d = C[(i + 1) % 4], y = (r) => topAt(...r) + 0.06; face("fascia", [p, q, d].map((r) => [r[0], y(r), r[1]]), [0, 1, 0]); face("fascia", [p, d, c].map((r) => [r[0], y(r), r[1]]), [0, 1, 0]); bar("fascia", [p[0], topAt(...p), p[1]], [q[0], topAt(...q), q[1]], 0.12, 0.14); });
    /* the cross: its arm lies about west-northwest to east-southeast, as in the photo */
    const cx = 27.45, cz = 29.35, ax = 0.857 * 0.95, az = 0.515 * 0.95; bar("cross", [cx, 13, cz], [cx, 21.2, cz], 0.2); bar("cross", [cx - ax, 19.8, cz - az], [cx + ax, 19.8, cz + az], 0.19, 0.22);
  }

  /* ---------- the entrance on Michigan Ave ---------- */
  {
    const q = EAST[2], x = (z) => 27.2 + (z - 6.9) * 0.5 / 22.85;
    windowOn(EAST[1], q, 1, 16.6, 18.75, 0.1, 2.6, 2, 1, "door");
    /* the blue awning: a sloping top, a front edge and two closed ends */
    const a = 23.3, b = 25.75, w0 = x(24.5) + 0.08, w1 = w0 + 1.55, hi = 3.95, lo = 2.95, bt = 2.65;
    face("awning", [[w0, hi, a], [w0, hi, b], [w1, lo, b], [w1, lo, a]], [1, 1, 0]); face("awning", [[w1, bt, a], [w1, bt, b], [w1, lo, b], [w1, lo, a]], [1, 0, 0]); face("awning", [[w0, bt, a], [w0, bt, b], [w1, bt, b], [w1, bt, a]], [0, -1, 0]);
    for (const [z, d] of [[a, -1], [b, 1]]) face("awning", [[w0, bt, z], [w1, bt, z], [w1, lo, z], [w0, hi, z]], [0, 0, d]);
  }

  /* ---------- windows (assumed; see the header) ---------- */
  /* Finds the wall of a ring that passes nearest to a point, for placing windows on it. */
  const sideNear = (ring, x, z) => ring.map((p, i) => [p, ring[(i + 1) % ring.length]]).sort((a, b) => { const d = ([p, q]) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), t = Math.max(0, Math.min(1, ((x - p[0]) * (q[0] - p[0]) + (z - p[1]) * (q[1] - p[1])) / L / L)); return Math.hypot(p[0] + t * (q[0] - p[0]) - x, p[1] + t * (q[1] - p[1]) - z); }; return d(a) - d(b); })[0];
  const len = ([p, q]) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  { /* the narthex's street wall: tall stained glass, and glass doors where the walk widens */
    const [p, q] = sideNear(prowWalls, 24.5, -8), s = isLeft(prowWalls), L = len([p, q]), at = (z) => (z - p[1]) / (q[1] - p[1]) * L;
    for (let i = 0; i < 4; i++) { const c = at(-8.6 - i * 2.1); windowOn(p, q, s, c - 0.45, c + 0.45, 1.2, 8.2 + i * 0.35, 1, 4, "stained"); }
    const c = at(-4.2); windowOn(p, q, s, c - 1.9, c + 1.9, 0.1, 3.1, 4, 1, "door"); windowOn(p, q, s, c - 1.9, c + 1.9, 3.2, 6.8, 4, 2);
  }
  { /* the nave: a glazed strip high on its east side over the white roof, and stained glass over the courtyard */
    const s = isLeft(naveWalls), [p, q] = sideNear(naveWalls, 8.4, 5), L = len([p, q]), k = q[1] > p[1] ? 1 : -1;
    const at = (z) => (z - p[1]) / (q[1] - p[1]) * L, z0 = at(-1 * k + (k < 0 ? 0 : 1)), z1 = at(9.6); if (Math.abs(z1 - z0) > 3) windowOn(p, q, s, Math.min(at(2.6), z1), Math.max(at(2.6), z1), 9.2, 10.4, 6, 1);
    const [a, b] = sideNear(naveWalls, -5, 7.4), M = len([a, b]), ax = (x) => (x - a[0]) / (b[0] - a[0]) * M;
    for (let i = 0; i < 7; i++) { const x = -10.6 + i * 2.6, c = ax(x); windowOn(a, b, s, c - 0.5, c + 0.5, 5.15, 6.35 + i * 0.5, 1, 1 + Math.floor(i / 2), "stained"); }
    const [c, d] = sideNear(naveWalls, -21.8, -3), W = len([c, d]); for (let i = 0; i < 3; i++) windowOn(c, d, s, W / 2 - 3.6 + i * 2.7, W / 2 - 1.8 + i * 2.7, 1.6, 3.4, 2, 1);
  }
  { /* the wings: glass toward the courtyard, small windows on the alley, the north side and the west wing */
    const se = isLeft(EAST), sl = isLeft(LINK), sw = isLeft(WEST), sn = isLeft(NORTH);
    for (let i = 0; i < 5; i++) windowOn(EAST[3], EAST[4], se, 2.9 + i * 3.0, 5.3 + i * 3.0, 0.6, 3.4, 2, 2);
    windowOn(LINK[1], LINK[2], sl, 1, 20.8, 0.3, 3.5, 12, 2); windowOn(LINK[0], LINK[1], sl, 1.2, 10.6, 0.3, 3.5, 6, 2);
    for (let i = 0; i < 6; i++) for (const h of [1.1, 4.3]) { if (h < 4 || i < 6) windowOn(WEST[1], WEST[2], sw, 7.2 + i * 2.8, 8.8 + i * 2.8, h, h + 1.6, 2, 1); windowOn(WEST[3], WEST[4], sw, 1.8 + i * 3.5, 3.4 + i * 3.5, h, h + 1.6, 2, 1); }
    for (let i = 0; i < 6; i++) windowOn(NORTH[0], NORTH[1], sn, 4 + i * 4.4, 5.4 + i * 4.4, 1.3, 3.1, 1, 2);
  }

  /* ---------- rooftop units, placed from the aerial ---------- */
  const unit = (key, x0, x1, z0, z1, deck, h, fans = 0) => {
    box("fan", x0 + 0.12, x1 - 0.12, deck, deck + 0.25, z0 + 0.12, z1 - 0.12); box(key, x0, x1, deck + 0.2, deck + h, z0, z1);
    for (let i = 0; i < fans; i++) cylinder("fan", x0 + 0.55 + Math.floor(i / 2) * 0.95, (z0 + z1) / 2 + (i % 2 ? 0.5 : -0.5), deck + h - 0.05, 0.38, 0.13);
  };
  const cylinder = (key, x, z, y, r, h, n = 16) => { const ring = Array.from({ length: n }, (_, i) => [x + r * Math.cos(i * 2 * Math.PI / n), z + r * Math.sin(i * 2 * Math.PI / n)]); prism(key, ring, y, y + h); };
  unit("unit", 4.6, 10.4, -18.2, -16.1, 4.3, 1.9, 4); unit("rust", 10.45, 12.2, -17.8, -16.2, 4.3, 1.4); unit("duct", 12.3, 14, -17.4, -16.3, 4.3, 1.1);
  cylinder("duct", 10.5, -12.2, 4.3, 0.85, 0.7, 20); cylinder("unit", 10.5, -12.2, 4.95, 0.95, 0.15, 20); unit("duct", 12.9, 13.8, -13.4, -11.6, 4.3, 0.9);
  unit("unit", 23.6, 24.9, 4.7, 7.4, 4.3, 1.1, 1); unit("duct", 23.4, 26.4, 8.9, 9.7, 4.3, 0.7); unit("rust", 25.2, 26.3, 5.6, 6.8, 4.3, 0.6); cylinder("duct", 23.6, 13.2, 4.3, 0.28, 0.9); unit("unit", 22.2, 24.4, 21.7, 22.9, 4.3, 1.1, 1); unit("duct", 21.4, 22.05, 22, 26.2, 4.3, 0.7);
  unit("duct", -22.2, -19, 17.4, 19.4, 6.6, 1.2, 2); unit("duct", -18.9, -16.9, 18, 19, 6.6, 0.8); unit("rust", -17.2, -16.1, 15, 16.2, 6.6, 1); unit("duct", -22.1, -21.4, 21.2, 25.6, 6.6, 0.7); unit("unit", -20.7, -18.5, 26, 27.5, 6.6, 1.1, 1); cylinder("duct", -22, 9.9, 6.6, 0.3, 0.9);

  /* ---------- the courtyard and the planting ---------- */
  cap("paver", [[-13.6, 11.2], [20.2, 11.2], [20.2, 29.4], [-13.4, 29.4]], 0.06);
  cap("plaza", [...smooth([[-9.5, 11.2], [-7, 13.6], [-4.5, 15.6], [-1.5, 17.7], [1.5, 19.2], [4, 19.6], [6.5, 19.4], [9.5, 18.2], [11.4, 16], [11.8, 13.5], [11.2, 11.2]], 4)], 0.13);
  cap("bed", smooth([[-13.3, 12.4], [-9.6, 13], [-6.4, 16.6], [-3.6, 20.6], [-4.6, 24.6], [-13.2, 25.2]], 4), 0.14); cap("bed", smooth([[19.8, 12.6], [13.8, 13], [13, 17], [12.9, 21.6], [14.6, 25.6], [19.8, 26.4]], 4), 0.14);
  cap("bed", [[-21.6, -13.4], [9.5, -20], [24.4, -17.4], [23.6, -20.8], [8, -22.8], [-20.6, -20.6]], 0.06);
  for (const [x, z] of [[0.2, 13], [3.2, 14.6], [6.3, 12.9], [2.4, 17], [7.2, 16.4]]) { cylinder("table", x, z, 0.8, 0.55, 0.06); cylinder("table", x, z, 0.1, 0.07, 0.72, 6); for (let i = 0; i < 3; i++) { const t = i * 2.094 + x; box("table", x + Math.cos(t) * 0.95 - 0.2, x + Math.cos(t) * 0.95 + 0.2, 0.1, 0.58, z + Math.sin(t) * 0.95 - 0.2, z + Math.sin(t) * 0.95 + 0.2); } }
  /* Trees: a trunk and a few overlapping round clumps, from the aerial's places and widths */
  const ball = new THREE.IcosahedronGeometry(1, 2).toNonIndexed().getAttribute("position");
  const clump = (key, x, y, z, r, seed) => {
    const b = (bins[key] ||= { p: [], n: [], t: [] }), q = [];
    for (let i = 0; i < ball.count; i++) { const v = [ball.getX(i), ball.getY(i), ball.getZ(i)], k = r * (0.88 + 0.24 * hash(Math.round(v[0] * 50) * 3 + Math.round(v[1] * 50) * 7 + Math.round(v[2] * 50) * 13 + seed)); q.push([x + v[0] * k, y + v[1] * k * 0.85, z + v[2] * k, ...v]); }
    for (const v of q) { b.p.push(v[0] + X0, v[1], v[2] + Z0); b.n.push(v[3], v[4], v[5]); b.t.push(0, 0); }
  };
  [[-9.8, 16, 3, 7.4], [-7, 21.6, 2.7, 6.8], [15.9, 15.8, 2.8, 7], [16.6, 21.4, 2.6, 6.4], [-18.6, -17.6, 2.3, 5.2], [-11.8, -19.2, 2.7, 6.6], [-5.6, -20.4, 2.6, 6.8], [0.2, -20.9, 2.2, 5.8], [5, -21.7, 1.7, 4.8]].forEach(([x, z, r, h], i) => {
    bar("trunk", [x, 0, z], [x, h - r, z], 0.28); const key = i % 3 ? "leaf" : "leaf2";
    for (let k = 0; k < 4; k++) { const t = k * 1.571 + i; clump(key, x + Math.cos(t) * r * 0.42, h - r * (0.95 - 0.12 * k), z + Math.sin(t) * r * 0.42, r * 0.62, i * 9 + k); } clump(key, x, h - r * 0.5, z, r * 0.6, i * 9 + 5);
  });

  /* ---------- one mesh per material ---------- */
  const group = new THREE.Group(); group.name = "old-saint-marys";
  for (const [key, b] of Object.entries(bins)) {
    const [color, roughness, metalness, map] = LOOKS[key], g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness, metalness, map: map || null }));
    mesh.name = "old-saint-marys-" + key; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
