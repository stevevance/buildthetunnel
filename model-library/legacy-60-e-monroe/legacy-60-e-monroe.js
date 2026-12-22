/*
 * The Legacy at Millennium Park, 60 E Monroe St, Chicago: a 72-story glass wedge by Solomon Cordwell Buenz, finished in 2009,
 * behind three restored fronts at 21-35 S Wabash Ave. Drawn as it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 181.15 m NAVD88 (the Wabash sidewalk).
 *
 * Measured: the outline and its parts (OpenStreetMap way 147478372 and its seven parts); podium roof 53.8 and the roofs behind the
 *   fronts, 26.7 and 25.1 (2022 LiDAR); windows, arches and doors of the fronts (scaled from the user's 2023 photo, w100).
 * Published: top 249.3 (CTBUH). From the Planned Development 969 drawings: terraces 136.5 and 191.5, north roof 236.2 and its
 *   parapet 241.5, the 3 m slant of the south top, 3.06 m floors, cornices.
 * Counted or placed by eye on photos: the balcony slots, the slits near the top, louvers, columns.
 * Assumed: planting, roof equipment, the alley's lower wall, the Wabash ground floors, tones of single panes. All of it, and every source, is in
 *   legacy-60-e-monroe.md. 49,322 triangles and 20 materials.
 */
export const LEGACY_60_E_MONROE_CENTRE = [-87.625664, 41.881328];
export const LEGACY_60_E_MONROE_BBOX = [-87.62608, 41.8811, -87.62533, 41.88156];   // W, S, E, N
const KZ = 111070, CENTRE = LEGACY_60_E_MONROE_CENTRE;
// OpenStreetMap: the building and its parts, all inside this one outline
const OUTLINE = [[-87.6259901, 41.8815433], [-87.6259887, 41.8815029], [-87.625987, 41.8814521], [-87.6259878, 41.8814401], [-87.6259878, 41.8814111], [-87.6259873, 41.8813859], [-87.6259855, 41.8812976], [-87.6259835, 41.8812098], [-87.625984, 41.8811198], [-87.6259837, 41.8811039], [-87.6259616, 41.8811041], [-87.62579, 41.881106], [-87.6256316, 41.8811077], [-87.6255063, 41.881109], [-87.6253559, 41.8811106], [-87.6253565, 41.8811361], [-87.6253569, 41.8811504], [-87.6253572, 41.881163], [-87.6253584, 41.8812091], [-87.6253781, 41.8812093], [-87.62538, 41.8812372], [-87.6253373, 41.8812438], [-87.6253384, 41.8812884], [-87.6253867, 41.8812979], [-87.6253867, 41.8813186], [-87.625361, 41.8813192], [-87.625362, 41.8813576], [-87.625363, 41.881396], [-87.625367, 41.8815531], [-87.6254146, 41.8815531], [-87.6257876, 41.8815467], [-87.6259901, 41.8815433]];
export const LEGACY_60_E_MONROE_OSM = [147478372, 147478375, 1179837735, 1179837736, 1179837738, 1179837739, 1178245971, 1178245973];

const shift = (origin) => [(CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - CENTRE[1]) * KZ];
// The ground the model covers, sidewalk included, as one flat closed ring round origin
export function legacy60EMonroeSite(origin = CENTRE) {
  const [ox, oz] = shift(origin);
  return [[[-33.3, -23.9], [25, -24.95], [27.1, 4.4], [27.1, 9.4], [25.5, 23.6], [-33, 24.3], [-33.3, -23.9]].flatMap(([x, z]) => [x + ox, z + oz])];
}
// For the map's `replaces`: the OpenStreetMap building this model stands for (its parts lie inside), as a flat closed ring
export function legacy60EMonroeBuildingFootprints(origin = CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [OUTLINE.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ])];
}

// ---------- heights ----------
const POD = 53.8, NLOW = 26.7, SLOW = 25.1, TIP = 28, L42 = 136.5, L60 = 191.5, NROOF = 236.2, NTOP = 241.5, SDECK = 240.2, TOP = 249.3;
const FLOOR = 3.062, lv = (i) => 53.7 + i * FLOOR;                // level 15 is i = 0, 42 is 27, 60 is 45
const slant = (x) => TOP - 3.05 * (27.08 - x) / 39.1;             // the south half's top: high at the park, 3 m lower toward Wabash
// ---------- plan corners, [x, z], from OpenStreetMap ----------
const A = [[26.99, 4.4], [27.08, 9.35], [-10.82, 17.25], [-11.64, 11.75], [-11.97, 7.09], [-12.03, 2.77], [-11.89, -3.23], [22.98, 3.34]];   // south half
const J = [-4.15, -14.39], NS = -24.15, SS = 23.95;               // where the level 42 block meets the north face; the party walls, trimmed

const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };

/* A wall surface, 4 x 4 m a tile: courses of brick or stone with slight differences in tone, faint joints and soft grime */
function masonry(THREE, rgb, rows, cols, vary, joint, grime) {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d"), css = (k) => `rgb(${rgb.map((v) => Math.round(Math.min(255, v * k))).join(",")})`, H = 512 / rows, W = 512 / cols;
  g.fillStyle = css(joint); g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < rows; r++) for (let i = -1; i < cols; i++) { g.fillStyle = css(1 + (rnd(i + 1 === cols ? 0 : i + 1, r, rows) - 0.5) * vary); g.fillRect((i + (r % 2) / 2) * W + 1, r * H + 1, W - 1.6, H - 1.6); }
  for (let i = 0; i < 40; i++) { const x = rnd(i, 3) * 512, y = rnd(i, 4) * 400, r = 24 + rnd(i, 5) * 60, s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, `rgba(52,46,38,${grime})`); s.addColorStop(1, "rgba(52,46,38,0)"); g.fillStyle = s; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function buildLegacy60EMonroe({ THREE, origin = CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "legacy-60-e-monroe";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);
  const V = (p) => new THREE.Vector3(...p), C = (h) => new THREE.Color(h);
  const mats = {}, bags = {};
  const mat = (name, color, o = {}) => { mats[name] = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...o }); mats[name].name = `legacy-${name}`; bags[name] = []; };
  mat("backing", 0x3f6283); mat("inside", 0x8b9aa6); mat("slot", 0x3a4650); mat("slab", 0x59646d); mat("cap", 0x8fa5b7); mat("soffit", 0x76828b);
  mat("oldstone", 0xffffff, { map: masonry(THREE, [194, 188, 177], 10, 4, 0.1, 0.9, 0.1) });
  mat("newstone", 0xffffff, { map: masonry(THREE, [208, 206, 199], 8, 3, 0.05, 0.9, 0.05) });
  mat("terracotta", 0xffffff, { map: masonry(THREE, [229, 222, 210], 14, 9, 0.07, 0.86, 0.05) });
  mat("whitebrick", 0xffffff, { map: masonry(THREE, [238, 239, 230], 44, 12, 0.07, 0.86, 0.04) });
  mat("block", 0xffffff, { map: masonry(THREE, [142, 136, 128], 20, 10, 0.1, 0.9, 0.08) });
  mat("gravel", 0xb9b7af); mat("paver", 0xffffff, { map: masonry(THREE, [186, 182, 173], 6, 6, 0.1, 0.9, 0.05) }); mat("sedum", 0x6f7f4a); mat("walk", 0xffffff, { map: masonry(THREE, [188, 184, 175], 3, 3, 0.05, 0.86, 0.06) }); 

  // ---------- helpers ----------
  // A four-sided face turned to look along `toward`
  const quad = (m, pts, toward, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => {
    const n = V(pts[1]).sub(V(pts[0])).cross(V(pts[2]).sub(V(pts[0]))).normalize(), flip = n.dot(V(toward)) < 0; if (flip) n.negate();
    for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) bags[m].push([pts[i], uv[i], n]);
  };
  // A wall from p to q, left to right seen from outside: s along it, y up, d outward
  const wall = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]];
    return { p, q, L, e, n, N: [n[0], 0, n[1]], at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], ...(Math.abs(n[0]) > Math.abs(n[1]) ? { id: n[0] > 0 ? 41 : 43, axis: 1 } : { id: n[1] > 0 ? 42 : 44, axis: 0 }) };
  };
  const face = (m, w, s0, s1, y0, y1, d = 0, y1b = y1) => quad(m, [w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1b, d), w.at(s0, y1, d)], w.N, [[s0 / 4, y0 / 4], [s1 / 4, y0 / 4], [s1 / 4, y1b / 4], [s0 / 4, y1 / 4]]);
  const flat = (m, pts, y, up = true) => {
    for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([a, b]) => new THREE.Vector2(a, b)), [])) {
      const [a, b, c] = t.map((i) => pts[i]), ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0;
      for (const p of ccw === up ? [a, b, c] : [a, c, b]) bags[m].push([[p[0], y, p[1]], [p[0] / 4, p[1] / 4], new THREE.Vector3(0, up ? 1 : -1, 0)]);
    }
  };
  const panes = [], rails = [], cubes = [], drums = [], leaves = [];
  // Small boxes, each with its own color, on a wall: s0-s1, y0-y1, d0-d1 outward
  const bar = (w, s0, s1, y0, y1, d0, d1, color) => cubes.push([w.at((s0 + s1) / 2, (y0 + y1) / 2, (d0 + d1) / 2), Math.atan2(-w.e[1], w.e[0]), [s1 - s0, y1 - y0, d1 - d0], color]);
  const X = wall([0, 0], [1, 0]), block = (x0, x1, z0, z1, y0, y1, color) => bar(X, x0, x1, y0, y1, z0, z1, color);
  const pane = (w, s0, s1, y0, y1, d, color, list = panes) => list.push([w.at((s0 + s1) / 2, (y0 + y1) / 2, d), Math.atan2(-w.e[1], w.e[0]), [s1 - s0, y1 - y0, 1], color]);

  /*
   * Painted reflection: the map removes real shine, so each pane takes the color of the sky it would mirror. The sky pales
   * with height, soft clouds run across panes and round the bends, and near the bottom there's the quiet dusk of the streets.
   */
  const DEEP = C(0x5f88ad), LOW = C(0x7298bb), HIGH = C(0xbcd4e6), CLOUD = C(0xe6eef3), CITY = C(0x4f7190);
  const sky = (w, s, y) => {
    const u = w.p[w.axis] + w.e[w.axis] * s, a = u * 0.86 + y * 0.5, b = y * 0.86 - u * 0.5, cloud = 0.55 * soft(a / 27, b / 17, w.id) + 0.29 * soft(a / 12, b / 7.5, w.id + 50) + 0.16 * soft(a / 5, b / 3.6, w.id + 90);
    const c = LOW.clone().lerp(HIGH, Math.min(1, y / 235)).lerp(CLOUD, 0.72 * Math.min(1, Math.max(0, (cloud - 0.42) / 0.36)));
    c.lerp(CITY, 0.36 * Math.min(1, Math.max(0, (72 + 34 * soft(u / 9, 1, w.id + 9) - y) / 30)));
    // the side toward the lake and sun needs no help; the sides the map keeps in shade are painted a little lighter, so they stay pale
    return DEEP.clone().lerp(c, 0.8).multiplyScalar(w.n[1] < -0.5 ? 1.3 : w.n[0] < -0.5 ? 1 : w.n[0] > 0.5 ? 1.26 : 1.02);
  };
  /* Glass curtain wall: a blue-gray backing whose gaps read as the thin floor lines and joints, and two panes a story: a tall one, and a
     low one over the floor's edge. `top` may slope: each column of panes is then cut at its own height */
  const curtain = (w, y0, top, s0 = 0, s1 = w.L, dark = null) => {
    if (s1 - s0 < 0.15) return;
    const T = typeof top === "function" ? top : () => top, ta = T(w.at(s0, 0)[0]), tb = T(w.at(s1, 0)[0]), t = Math.max(ta, tb), cut = (s) => ta + (tb - ta) * (s - s0) / (s1 - s0);
    face("backing", w, s0, s1, y0, ta, 0, tb);
    const n = Math.max(1, Math.round((s1 - s0) / 1.55)), W = (s1 - s0) / n;
    for (let i = Math.floor((y0 - 53.7) / FLOOR); lv(i) < t; i++) {
      for (const [a, b, k] of [[0.04, 0.54, 0.9], [0.6, FLOOR - 0.02, 1]]) {
        for (let j = 0; j < n; j++) {
          const s = s0 + j * W, p = Math.max(y0 + 0.03, lv(i) + a), q = Math.min(cut(s) - 0.03, cut(s + W) - 0.03, lv(i) + b); if (q - p < 0.14) continue;
          const c = sky(w, s + W / 2, (p + q) / 2).multiplyScalar(k * (0.975 + 0.05 * rnd(j + w.id, i, 5)));
          if (dark && dark(i)) c.set(0x3b4c5b);
          pane(w, s + 0.035, s + W - 0.035, p, q, 0.03, c);
        }
      }
    }
  };
  // A recessed stack of balconies: dark back and sides, a slab and a glass rail at every floor
  const slot = (w, s0, s1, y0, y1, D) => {
    face("slot", w, s0, s1, y0, y1, -D);
    for (const [s, k] of [[s0, 1], [s1, -1]]) quad("slot", [w.at(s, y0, -D), w.at(s, y0, 0), w.at(s, y1, 0), w.at(s, y1, -D)], [w.e[0] * k, 0, w.e[1] * k]);
    quad("slab", [w.at(s0, y0, -D), w.at(s1, y0, -D), w.at(s1, y0, 0), w.at(s0, y0, 0)], [0, 1, 0]); quad("slot", [w.at(s0, y1, -D), w.at(s1, y1, -D), w.at(s1, y1, 0), w.at(s0, y1, 0)], [0, -1, 0]);
    for (let i = Math.ceil((y0 - 53.7) / FLOOR + 0.2); lv(i) < y1 - 1.5; i++) {
      const y = lv(i); face("slab", w, s0, s1, y, y + 0.3, -0.06);
      quad("slab", [w.at(s0, y + 0.3, -D), w.at(s1, y + 0.3, -D), w.at(s1, y + 0.3, -0.06), w.at(s0, y + 0.3, -0.06)], [0, 1, 0]); quad("slot", [w.at(s0, y, -D), w.at(s1, y, -D), w.at(s1, y, -0.06), w.at(s0, y, -0.06)], [0, -1, 0]);
      pane(w, s0 + 0.04, s1 - 0.04, y + 0.36, y + 1.3, -0.1, sky(w, s0, y).multiplyScalar(0.88), rails);
    }
  };
  const chain = (pts, y0, top, dark) => { for (let i = 0; i + 1 < pts.length; i++) curtain(wall(pts[i], pts[i + 1]), y0, top, 0, undefined, dark); };
  /* The inner side of a parapet round a roof: outline `pts` going the same way as the walls; `open` lists the edges without one */
  const rim = (pts, deck, top, open = [], t = 0.32) => {
    const T = typeof top === "function" ? top : () => top, N = pts.length, inn = pts.map((p, i) => {
      const a = wall(pts[(i + N - 1) % N], p), b = wall(p, pts[(i + 1) % N]), k = 1 + a.n[0] * b.n[0] + a.n[1] * b.n[1];
      return [p[0] - (a.n[0] + b.n[0]) / k * t, p[1] - (a.n[1] + b.n[1]) / k * t];
    });
    for (let i = 0; i < N; i++) {
      if (open.includes(i)) continue;
      const j = (i + 1) % N, [a, b, c, d] = [pts[i], pts[j], inn[j], inn[i]], w = wall(a, b), ya = T(a[0]), yb = T(b[0]);
      quad("inside", [[d[0], deck, d[1]], [c[0], deck, c[1]], [c[0], T(c[0]), c[1]], [d[0], T(d[0]), d[1]]], [-w.n[0], 0, -w.n[1]]);
      const o = [w.n[0] * 0.05, w.n[1] * 0.05];
      quad("cap", [[a[0] + o[0], ya, a[1] + o[1]], [b[0] + o[0], yb, b[1] + o[1]], [c[0], T(c[0]), c[1]], [d[0], T(d[0]), d[1]]], [0, 1, 0]);
    }
  };

  // ---------- the tower ----------
  // South half
  const SA = wall([-10.82, 17.25], [27.08, 9.35]), sx = (x) => (x + 10.82) / (37.9) * SA.L, S0 = sx(-3.37), S1 = S0 + 2.5, SE = sx(23.54), BAL = 57, SBT = lv(56);
  curtain(SA, L60, slant, 0, S0); curtain(SA, SBT, slant, S0, S1); curtain(SA, POD, slant, S1, SE); curtain(SA, TIP, slant, SE, SA.L);
  curtain(SA, POD, BAL, S0, S1); slot(SA, S0, S1, BAL, SBT, 1.7);
  for (let i = 0; i < 7; i++) { const s = 6 + i * 3.55; face("slot", SA, s, s + 0.42, 238.2, slant(SA.at(s, 0)[0]) - 1.2, 0.06); }   // dark slits near the top
  const TIPW = wall(A[1], A[0]); curtain(TIPW, TIP, slant);
  // The east slot between the halves; the balconies start above the podium, with glass below them
  const NE = [25.11, 0.98], MOUTH = wall([26.2, 4.19], [25.13, 1.0]), IN1 = [22.98, 3.34], IN2 = [22.98, 1.04];
  curtain(wall(A[0], [26.2, 4.19]), TIP, slant); curtain(MOUTH, TIP, BAL); quad("slab", [[26.2, BAL, 4.19], [25.13, BAL, 1.0], [22.98, BAL, 1.04], [22.98, BAL, 3.34]], [0, 1, 0]);
  const G = NROOF - 0.35; curtain(wall([26.2, 4.19], IN1), G, slant); quad("slot", [[26.2, BAL, 4.19], [22.98, BAL, 3.34], [22.98, G, 3.34], [26.2, G, 4.19]], [0, 0, -1]);
  quad("slot", [[22.98, BAL, 3.34], [22.98, BAL, 1.04], [22.98, G, 1.04], [22.98, G, 3.34]], [1, 0, 0]); quad("slot", [[22.98, BAL, 1.04], [25.11, BAL, 0.98], [25.11, G, 0.98], [22.98, G, 1.04]], [0, 0, 1]);
  curtain(wall(IN2, NE), G, NTOP); curtain(wall(IN1, IN2), G, NTOP);
  for (let i = 2; lv(i) < G - 2; i++) {
    const y = lv(i), P = (h) => [[26.12, h, 4.1], [25.06, h, 1.0], [22.98, h, 1.04], [22.98, h, 3.32]];
    quad("slab", P(y + 0.3), [0, 1, 0]); quad("slot", P(y), [0, -1, 0]); face("slab", MOUTH, 0.06, MOUTH.L - 0.02, y, y + 0.3, -0.06); pane(MOUTH, 0.1, MOUTH.L - 0.06, y + 0.36, y + 1.3, -0.1, sky(MOUTH, 1, y).multiplyScalar(0.88), rails);
  }
  // The south half above the north roof, and its west end above level 60
  curtain(wall(IN1, A[6]), NROOF, slant); chain([A[6], A[5], A[4]], NROOF, slant); chain([A[4], A[3], A[2]], L60, slant);
  // North half: a louvered band one story below its roof
  const band = (i) => i === 58, N1 = [24.95, -7.55], N2 = [-12.75, -16.41];
  curtain(wall(NE, N1), TIP, NTOP, 0, undefined, band);
  const NW = wall(N1, N2), nj = Math.hypot(J[0] - N1[0], J[1] - N1[1]), a1 = 11, a2 = 24, NST = lv(56);
  for (const [s0, s1] of [[0, a1], [a1 + 1.35, a2], [a2 + 1.35, nj]]) curtain(NW, POD, NTOP, s0, s1, band);
  curtain(NW, L42, NTOP, nj, NW.L, band);
  for (const s of [a1, a2]) { curtain(NW, POD, BAL, s, s + 1.35); slot(NW, s, s + 1.35, BAL, NST, 1.3); curtain(NW, NST, NTOP, s, s + 1.35, band); }
  chain([N2, [-14.01, -10.7], [-14.63, -4.98]], L42, NTOP, band); chain([[-14.63, -4.98], [-14.79, -0.3], [-14.75, 7.23], A[4]], L60, NTOP, band);
  // The block up to level 60, southwest, and the one up to level 42, northwest; each wall runs on up as a glass parapet
  const P60 = L60 + 1.15, P42 = L42 + 1.15, louver = [];
  chain([[-14.63, -4.98], [-16.19, -5.06], [-16.49, 0.34], [-16.39, 5.13], [-16.15, 10.35]], L42, P60);
  chain([[-16.15, 10.35], [-15.42, 15.34], [-14.3, 20.07], [-10.46, 19.91]], SLOW - 0.1, P60); chain([[-10.46, 19.91], [-3.38, 19.61], [-3.37, 15.69]], POD, P60);
  chain([J, [-4.14, -20.47], [-10.24, -20.37]], POD, P42); chain([[-10.24, -20.37], [-15.18, -20.28]], NLOW - 0.1, P42);
  const W42 = [[-15.18, -20.28], [-16.93, -11.26], [-17.94, -2.42], [-18, 0.34], [-18.18, 7.44]]; chain(W42, SLOW - 0.1, P42);
  chain([[-18.18, 7.44], [-18.08, 10.32], [-16.15, 10.35]], SLOW - 0.1, P42);
  // The podium's louvered band toward Wabash, between round columns
  const LB = [46.7, 53.1];
  for (let i = 0; i < 4; i++) {
    const w = wall(W42[i], W42[i + 1]), n = Math.max(1, Math.round(w.L / 4.6));
    face("slot", w, 0.05, w.L - 0.05, LB[0], LB[1], 0.06);
    for (let y = LB[0] + 0.2; y < LB[1]; y += 0.42) bar(w, 0.05, w.L - 0.05, y, y + 0.13, 0.06, 0.16, 0x8d99a2);
    for (let j = 0; j <= n; j++) if (j < n || i === 3) drums.push([w.at(Math.min(w.L - 0.5, Math.max(0.5, j * w.L / n)), (LB[0] + LB[1]) / 2, 0.22), [0.42, LB[1] - LB[0], 0.42], 0xb9c3ca]);
    bar(w, 0, w.L, LB[1], LB[1] + 0.35, 0.02, 0.5, 0x9db0bf); bar(w, 0, w.L, LB[0] - 0.35, LB[0], 0.02, 0.5, 0x9db0bf);
  }

  // ---------- roofs of the tower ----------
  const B = [NE, N1, N2, [-14.01, -10.7], [-14.63, -4.98], [-14.79, -0.3], [-14.75, 7.23], A[4], A[5], A[6], [22.98, 3.34], IN2];
  flat("gravel", B, NROOF); rim(B, NROOF, NTOP, [7, 8, 9]);
  flat("gravel", A, SDECK); rim([...A].reverse(), SDECK, slant);
  const TW = wall([-9, -8.6], [19, -2.1]);                         // the 72nd floor's rooms and elevator tops on the north half's roof
  bar(TW, 0, 27.5, NROOF + 0.02, NROOF + 3.6, 0, 5.4, 0xb9c0c4); bar(TW, 3, 10, NROOF + 3.6, NROOF + 4.7, 1, 4.4, 0xa7afb4); for (let i = 0; i < 6; i++) bar(TW, 12.5 + i * 2.4, 14.2 + i * 2.4, NROOF + 3.6, NROOF + 4.5, 1.6, 3.6, i % 2 ? 0xced2d3 : 0x9aa2a7);
  const CT = wall([5, 8.2], [22, 6.4]);
  for (let i = 0; i < 3; i++) { bar(CT, i * 5, i * 5 + 4.4, SDECK + 0.02, SDECK + 3.7, -1.6, 2.2, 0xaab4ba); drums.push([CT.at(i * 5 + 2.2, SDECK + 3.95, 0.3), [1.45, 0.5, 1.45], 0x59636a]); }
  block(-8.5, 1, 3, 9.5, SDECK + 0.02, SDECK + 2.8, 0xc3c9cb); block(-6.5, -3.5, 4.5, 8, SDECK + 2.8, SDECK + 3.8, 0x9aa3a8);

  // ---------- planted terraces ----------
  const T42 = [J, [-4.14, -20.47], [-10.24, -20.37], ...W42, [-18.08, 10.32], [-16.15, 10.35], [-16.39, 5.13], [-16.49, 0.34], [-16.19, -5.06], [-14.63, -4.98], [-14.01, -10.7], N2];
  flat("paver", T42, L42 + 0.02); rim(T42, L42 + 0.02, P42, [8, 9, 10, 11, 12, 13, 14, 15], 0.12);
  const T60 = [[-14.63, -4.98], [-16.19, -5.06], [-16.49, 0.34], [-16.39, 5.13], [-16.15, 10.35], [-15.42, 15.34], [-14.3, 20.07], [-10.46, 19.91], [-3.38, 19.61], [-3.37, 15.69], A[2], A[3], A[4], [-14.75, 7.23], [-14.79, -0.3]];
  flat("paver", T60, L60 + 0.02); rim(T60, L60 + 0.02, P60, [9, 10, 11, 12, 13, 14], 0.12);
  const GREENS = [0x66824a, 0x748f55, 0x587341, 0x839a60, 0x6d7f4c];
  const shrub = (x, y, z, r, i) => leaves.push([[x, y + r * 0.55, z], i * 1.3, [r, r * 0.85, r], GREENS[(rnd(i, 71) * 5) | 0]]);
  const tree = (x, y, z, h, i) => { drums.push([[x, y + h * 0.3, z], [0.09, h * 0.6, 0.09], 0x6a5b4c]); for (let k = 0; k < 4; k++) { const a = k * 2.1 + i, r = k ? h * 0.16 : 0; leaves.push([[x + Math.cos(a) * r, y + h * (k ? 0.62 + 0.1 * rnd(i, k) : 0.8), z + Math.sin(a) * r], a, [h * 0.22, h * 0.24, h * 0.22], GREENS[(rnd(i, k, 8) * 5) | 0]]); } };
  // A planter with shrubs along an edge from p to q, set in from it
  const hedge = (p, q, y, inset, id, wide = 0.9) => { const w = wall(p, q); bar(w, 0.7, w.L - 0.7, y, y + 0.5, -inset - wide, -inset, 0x9a9a94); for (let s = 1.2, i = 0; s < w.L - 0.9; s += 0.95, i++) shrub(...w.at(s, y + 0.45, -inset - wide / 2), 0.42 + 0.2 * rnd(i, id), i + id * 40); };
  hedge([-4.14, -20.47], [-10.24, -20.37], L42 + 0.03, 0.3, 1); hedge([-10.24, -20.37], [-15.18, -20.28], L42 + 0.03, 0.3, 2); hedge(W42[0], W42[1], L42 + 0.03, 0.3, 3); hedge(W42[1], W42[2], L42 + 0.03, 0.25, 4, 0.7); hedge(W42[3], W42[4], L42 + 0.03, 0.25, 5, 0.6);
  [[-5.8, -18.7], [-8.3, -18.9], [-10.9, -18.9], [-13.6, -18.7], [-14.7, -15.6]].forEach(([x, z], i) => tree(x, L42 + 0.4, z, 3.3 + 0.8 * rnd(i, 5), i));
  hedge([-14.3, 20.07], [-10.46, 19.91], L60 + 0.03, 0.3, 6); hedge([-10.46, 19.91], [-3.38, 19.61], L60 + 0.03, 0.3, 7); hedge([-15.42, 15.34], [-14.3, 20.07], L60 + 0.03, 0.3, 8); hedge([-16.15, 10.35], [-15.42, 15.34], L60 + 0.03, 0.25, 9, 0.7); hedge([-16.49, 0.34], [-16.39, 5.13], L60 + 0.03, 0.2, 10, 0.6);
  [[-5, 18.2], [-7.4, 18.4], [-9.8, 18.5], [-12.8, 18.4], [-13.6, 15.6]].forEach(([x, z], i) => tree(x, L60 + 0.4, z, 3.2 + 0.8 * rnd(i, 6), i + 20));

  // ---------- the podium ----------
  const NEC = [24.62, NS - 0.55], NWC = [-10.24, NS], SEC = [25.48, SS - 0.55], SWC = [-10.44, SS], MID = [25.33, 13.21], EBASE = wall(MID, NE), P1 = POD + 1.1;
  curtain(wall(NEC, NWC), TIP, P1); face("block", wall(NEC, NWC), 0, 34.88, 0, TIP); curtain(wall(NWC, [-10.24, -20.37]), NLOW - 0.1, P1); curtain(wall(N1, NEC), TIP, P1);
  face("block", wall(SWC, SEC), 0, wall(SWC, SEC).L, 0, P1); curtain(wall([-10.46, 19.91], SWC), SLOW - 0.1, P1); curtain(wall(SEC, MID), TIP, P1);
  chain([MID, [23.7, 13.18], [23.54, 10.09]], TIP, P1);
  // the lower wall on the alley: masonry with garage louvers and loading doors
  const alley = [wall(SEC, MID), EBASE, wall(NE, N1), wall(N1, NEC)];
  for (const w of alley) {
    face("block", w, 0, w.L, 0, TIP); bar(w, 0, w.L, TIP - 0.4, TIP, 0.02, 0.12, 0x9aa7b0);
    for (const y of [6.2, 9.6, 13, 16.4, 19.8]) { face("slot", w, 0.7, w.L - 0.7, y, y + 1.6, 0.03); for (let k = 0; k < 3; k++) bar(w, 0.7, w.L - 0.7, y + 0.25 + k * 0.5, y + 0.35 + k * 0.5, 0.03, 0.11, 0x7f8990); }
    for (let s = 1.2; s + 3.4 < w.L; s += 4.6) { face("slot", w, s, s + 3.4, 0, 4, 0.03); for (let k = 0; k < 4; k++) bar(w, s + 0.05, s + 3.35, 0.9 * k + 0.35, 0.9 * k + 0.42, 0.03, 0.08, 0x59636a); }
  }
  flat("soffit", [NE, MID, [23.54, 13.2], [23.54, 10.09], A[1], A[0], [26.2, 4.19]], TIP, false); flat("soffit", [[23.54, 10.09], [23.7, 13.18], MID, [25.27, 9.73]], TIP + 0.02);
  const PN = [NEC, NWC, [-10.24, -20.37], [-4.14, -20.47], J, N1], PS = [SWC, SEC, MID, [23.7, 13.18], [23.54, 10.09], [-3.37, 15.69], [-3.38, 19.61], [-10.46, 19.91]];
  flat("sedum", PN, POD); rim(PN, POD, P1, [2, 3, 4]); flat("sedum", PS, POD); rim(PS, POD, P1, [4, 5, 6]);
  // paved terraces, as on the roof plan, and low planting between them
  for (const [x0, x1, z0, z1] of [[-9, -5, -23.6, -21], [1, 5.6, -22.6, -14.4], [12.8, 18.4, -20, -11.6], [-1.5, 3.4, 15.6, 23], [5.4, 18.5, 16.4, 23]]) { flat("paver", [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], POD + 0.12); for (const z of [z0, z1]) block(x0, x1, z - 0.06, z + 0.06, POD, POD + 0.5, 0x99a09c); }
  for (let i = 0; i < 30; i++) { const n = i % 2, x = n ? -1 + rnd(i, 1) * 24 : -2 + rnd(i, 1) * 25, z = n ? 21 + rnd(i, 2) * 1.6 : -23.4 + rnd(i, 2) * 3; shrub(x, POD, z, 0.45 + 0.35 * rnd(i, 3), i + 700); }

  // ---------- the three fronts on Wabash ----------
  const F = wall([-27, -23.72], [-26.5, SS]), FL = F.L, E1 = 11.82, E2 = 24.05;
  const GLASSY = [0x6b7d86, 0x74878f, 0x64767f, 0x7b9099, 0x6d818a], BLIND = [0xacc6c3, 0xbbcfcb];
  const pickGlass = (i, j) => (rnd(i, j, 33) < 0.16 ? BLIND[(rnd(i, j, 34) * 2) | 0] : GLASSY[(rnd(i, j, 35) * 5) | 0]);
  /* One front: a sheet of masonry with real openings, each with side walls and a window set back in it. A hole is [s0, s1, y0, y1, rise];
     with a rise its top is an arch */
  const front = (m, s0, s1, y0, y1, holes, depth = 0.3) => {
    const v2 = (a, b) => new THREE.Vector2(a, b), rings = holes.map(([a, b, c, d, r]) => {
      const pts = [v2(a, c), v2(b, c), v2(b, d)]; if (r) for (let k = 1; k < 10; k++) { const t = k / 10 * Math.PI; pts.push(v2((a + b) / 2 + Math.cos(t) * (b - a) / 2, d + Math.sin(t) * r)); } pts.push(v2(a, d)); return pts;
    });
    const outer = [v2(s0, y0), v2(s1, y0), v2(s1, y1), v2(s0, y1)], all = [...outer, ...rings.flat()], n = V(F.N);
    for (const t of THREE.ShapeUtils.triangulateShape(outer, rings)) {
      const [a, b, c] = t.map((i) => all[i]), ccw = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0;
      for (const p of ccw ? [a, b, c] : [a, c, b]) bags[m].push([F.at(p.x, p.y), [p.x / 4, p.y / 4], n]);
    }
    rings.forEach((r, i) => {
      const [a, b, c, d, rise = 0] = holes[i];
      r.forEach((p, k) => { const q = r[(k + 1) % r.length], mid = v2((a + b) / 2, (c + d) / 2), o = mid.sub(p.clone().add(q).multiplyScalar(0.5)), e = q.clone().sub(p), nn = v2(-e.y, e.x); if (nn.dot(o) < 0) nn.negate();
        quad(m, [F.at(p.x, p.y), F.at(q.x, q.y), F.at(q.x, q.y, -depth), F.at(p.x, p.y, -depth)], [F.e[0] * nn.x, nn.y, F.e[1] * nn.x], [[p.x / 4, p.y / 4], [q.x / 4, q.y / 4], [q.x / 4, q.y / 4 + 0.07], [p.x / 4, p.y / 4 + 0.07]]); });
      pane(F, a - 0.02, b + 0.02, c - 0.02, d + rise + 0.02, -depth + 0.02, pickGlass(Math.round(a * 7), Math.round(c)));
    });
  };
  const line = (a, b, y0, y1, d, color, from = 0.01) => bar(F, a, b, y0, y1, from, d, color);
  // frames: a border, bars at the given fractions across, and a rail part way up
  const sash = (a, b, c, d, ups, rail, color, t = 0.07, D = -0.28) => {
    const b2 = (p, q, r, s) => bar(F, p, q, r, s, D + 0.02, D + 0.09, color);
    b2(a, a + t, c, d); b2(b - t, b, c, d); b2(a, b, c, c + t); b2(a, b, d - t, d); for (const u of ups) b2(a + (b - a) * u - t / 2, a + (b - a) * u + t / 2, c, d); if (rail) b2(a, b, c + (d - c) * rail - t / 2, c + (d - c) * rail + t / 2);
  };
  // 21-23 S Wabash: weathered gray-buff limestone with arched windows two-one-two; the two floors above in smooth lighter stone
  const STONE = 0xc0b9ac, SHADE = 0xa79f92, PALE = 0xd2d0c8, DK = 0x474d51, N0 = 28, sB = [1.35, 4.4, 5.6, 8.7, 9.45, 11.3];
  const arches = [[1, 2.2], [2.75, 3.97], [5.25, 6.8], [8.02, 9.24], [9.75, 10.97]], tops = [[0.9, 4.15], [5.02, 6.95], [7.8, 11.05]];
  front("newstone", 0, E1, 0, 9.65, [[1.35, 4.4, 0.13, 4.7], [5.6, 8.7, 0.13, 4.7], [9.45, 11.3, 0.13, 4.7], [0.75, 4.35, 6.1, 9.4], [4.9, 7.3, 6.1, 9.4], [7.78, 11.4, 6.1, 9.4]]);
  front("oldstone", 0, E1, 9.65, 18.35, [10.7, 14.8].flatMap((y) => arches.map(([a, b], i) => [a, b, y, y + 2.22, (b - a) / 2 * 0.86])));
  front("newstone", 0, E1, 18.35, N0, [18.8, 22.55].flatMap((y) => tops.map(([a, b]) => [a, b, y, y + 2.45])));
  for (const [a, b] of [[1.35, 4.4], [5.6, 8.7], [9.45, 11.3]]) { bar(F, a, b, 0.13, 4.7, -0.27, -0.2, DK); for (let y = 0.8; y < 4.6; y += 0.62) bar(F, a + 0.05, b - 0.05, y, y + 0.06, -0.2, -0.16, 0x646b70); bar(F, a + (b - a) / 2 - 0.04, a + (b - a) / 2 + 0.04, 0.13, 4.7, -0.2, -0.15, 0x646b70); }
  for (const [a, b] of [[0.75, 4.35], [4.9, 7.3], [7.78, 11.4]]) { sash(a, b, 6.1, 9.4, [b - a > 3 ? 0.5 : 0.5], 0.7, DK); bar(F, a, b, 8.42, 9.4, -0.27, -0.24, 0x5d686e); }
  line(0, E1, 5.0, 5.35, 0.16, PALE); line(0, E1, 9.62, 9.95, 0.3, PALE); line(0, E1, 9.95, 10.28, 0.48, 0xb9b3a4); for (let s = 0.15; s < E1 - 0.1; s += 0.33) line(s, s + 0.17, 9.72, 9.93, 0.4, PALE, 0.3);
  for (const y of [10.7, 14.8]) {
    for (const [a, b] of arches) {
      const c = (a + b) / 2, r = (b - a) / 2, sp = y + 2.22, wide = b - a > 1.4;
      sash(a, b, y, sp + r * 0.86, [], 0.5, 0x6a6f6e, 0.06); line(a - 0.12, b + 0.12, y - 0.16, y, 0.14, STONE);
      for (let k = 0; k < 10; k++) {                              // the hood over the arch
        const P = (t, R, d) => F.at(c + Math.cos(t) * R, sp + Math.sin(t) * R * 0.88, d), t0 = k / 10 * Math.PI, t1 = (k + 1) / 10 * Math.PI, R0 = r + 0.05, R1 = r + 0.27, m = (t0 + t1) / 2;
        quad("oldstone", [P(t0, R0, 0.13), P(t0, R1, 0.13), P(t1, R1, 0.13), P(t1, R0, 0.13)], F.N); quad("oldstone", [P(t0, R1, 0), P(t0, R1, 0.13), P(t1, R1, 0.13), P(t1, R1, 0)], [F.e[0] * Math.cos(m), Math.sin(m), F.e[1] * Math.cos(m)]);
        quad("oldstone", [P(t0, R0, 0), P(t0, R0, 0.13), P(t1, R0, 0.13), P(t1, R0, 0)], [-F.e[0] * Math.cos(m), -Math.sin(m), -F.e[1] * Math.cos(m)]);
      }
      const k = sp + r * 0.86; line(c - 0.15, c + 0.15, k - 0.05, k + 0.42, 0.24, SHADE); line(c - 0.2, c + 0.2, k + 0.36, k + 0.5, 0.29, STONE);
      if (wide) { line(c - 0.55, c + 0.55, k + 0.22, k + 0.4, 0.2, SHADE); line(c - 0.34, c + 0.34, k + 0.4, k + 0.55, 0.22, STONE); }
      for (const s of [a - 0.13, b + 0.13]) { drums.push([F.at(s, y + 1.05, 0.06), [0.085, 2.1, 0.085], STONE]); line(s - 0.13, s + 0.13, y + 2.08, y + 2.24, 0.19, SHADE); }
    }
    for (const s of [0.3, 4.6, 7.45, E1 - 0.3]) { line(s - 0.19, s + 0.19, y - 0.35, y + 3.05, 0.17, STONE); line(s - 0.27, s + 0.27, y + 2.85, y + 3.2, 0.28, SHADE); line(s - 0.24, s + 0.24, y - 0.35, y + 0.05, 0.24, SHADE); }
    line(0, E1, y + 3.38, y + 3.52, 0.22, STONE); line(0, E1, y + 3.52, y + 3.66, 0.34, SHADE);
  }
  for (const y of [18.8, 22.55]) { for (const [a, b] of tops) { sash(a, b, y, y + 2.45, [0.5], 0.5, 0x686e70); line(a - 0.14, b + 0.14, y - 0.18, y, 0.12, PALE); } for (const s of [0.45, 4.58, 7.38, E1 - 0.4]) line(s - 0.2, s + 0.2, y - 0.2, y + 2.7, 0.1, PALE); line(0, E1, y + 2.75, y + 2.95, 0.2, PALE); }
  line(0, E1, 26.7, 27.0, 0.25, PALE); for (let s = 0.2; s < E1 - 0.3; s += 0.62) line(s, s + 0.24, 27, 27.4, 0.42, PALE); line(0, E1, 27.4, 27.7, 0.6, PALE); line(0, E1, 27.7, N0, 0.72, 0xb4b2a9);
  // 25-27 S Wabash: cream glazed terra cotta, four windows a floor between fluted piers, a pediment on the cornice
  const CREAM = 0xe5ddd0, CSH = 0xd6cbba, four = [[0.92, 2.65], [3.75, 5.45], [6.62, 8.3], [9.45, 11.15]].map((r) => r.map((s) => s + E1)), rows = [10.85, 14.65, 18.45, 22.2], M0 = 27.6;
  front("terracotta", E1, E2, 0, M0, [[E1 + 0.7, E1 + 3.9, 0.5, 4.9], [E1 + 4.6, E1 + 7.6, 0.13, 4.9], [E1 + 8.3, E1 + 11.5, 0.5, 4.9], [E1 + 0.65, E1 + 5.75, 6.3, 9.35], [E1 + 6.45, E1 + 11.55, 6.3, 9.35], ...rows.flatMap((y) => four.map(([a, b]) => [a, b, y, y + 2.45]))]);
  for (const [a, b, y] of [[0.7, 3.9, 0.5], [4.6, 7.6, 0.13], [8.3, 11.5, 0.5]]) sash(E1 + a, E1 + b, y, 4.9, a === 4.6 ? [0.25, 0.5, 0.75] : [0.33, 0.67], 0.72, DK); for (const a of [0.65, 6.45]) sash(E1 + a, E1 + a + 5.1, 6.3, 9.35, [0.5], 0, 0x50575a);
  line(E1, E2, 5.1, 5.4, 0.2, CSH); line(E1, E2, 9.6, 9.8, 0.16, CREAM); for (let s = E1 + 0.15; s < E2 - 0.1; s += 0.36) line(s, s + 0.18, 9.85, 10.05, 0.24, CREAM); line(E1, E2, 10.08, 10.34, 0.36, CREAM);
  rows.forEach((y, i) => four.forEach(([a, b]) => { sash(a, b, y, y + 2.45, [], 0.5, 0xbfc0ba, 0.06); line(a - 0.12, b + 0.12, y - 0.15, y, 0.14, CREAM); line(a - 0.1, b + 0.1, y + 2.5, y + 2.62, 0.1, CREAM); if (i) { line(a, b, y - 0.95, y - 0.4, 0.05, 0xe2d9cb); line(a + 0.05, b - 0.05, y - 1.02, y - 0.95, 0.08, CSH); } }));
  for (const [s, h] of [[0.32, 0.2], [3.2, 0.36], [6.03, 0.36], [8.87, 0.36], [11.88, 0.2]]) {
    const c = E1 + s; for (let k = -1; k <= 1; k++) line(c + k * h * 0.66 - h * 0.24, c + k * h * 0.66 + h * 0.24, 10.5, 21.35, 0.12, CREAM);
    line(c - h - 0.05, c + h + 0.05, 10.36, 10.7, 0.18, CSH); line(c - h - 0.1, c + h + 0.1, 21.62, 21.78, 0.26, CREAM); line(c - h, c + h, 21.32, 21.62, 0.18, CSH);
    for (const k of [-1, 1]) line(c + k * h - 0.13, c + k * h + 0.13, 21.34, 21.62, 0.3, CREAM);      // the scrolls of an Ionic capital
    line(c - h * 0.8, c + h * 0.8, 21.8, 25.0, 0.1, CREAM); line(c - h * 0.45, c + h * 0.45, 22.7, 24.3, 0.17, CSH);
  }
  line(E1, E2, 25.1, 25.35, 0.24, CREAM); line(E1, E2, 25.35, 26.1, 0.08, 0xe2d9cb); for (let s = E1 + 0.2; s < E2 - 0.3; s += 0.58) line(s, s + 0.26, 26.1, 26.55, 0.5, CSH); line(E1, E2, 26.55, 26.85, 0.68, CREAM); line(E1, E2, 26.85, 27.05, 0.8, CSH);
  { const c = (E1 + E2) / 2, y = 27.05, top = 28.35, h = 2.7;     // the pediment, with its small ball
    for (const [d, up] of [[0.72, 1], [-0.45, -1]]) quad("terracotta", [F.at(c - h, y, d), F.at(c + h, y, d), F.at(c + 0.02, top, d), F.at(c - 0.02, top, d)], F.N.map((v) => v * up), [[0, 0], [1.3, 0], [0.7, 0.3], [0.6, 0.3]]);
    for (const k of [-1, 1]) { quad("terracotta", [F.at(c + k * h, y, -0.45), F.at(c + k * h, y, 0.85), F.at(c, top + 0.1, 0.85), F.at(c, top + 0.1, -0.45)], [0, 1, 0]); quad("terracotta", [F.at(c + k * h, y, 0.85), F.at(c + k * (h - 0.45), y, 0.85), F.at(c, top - 0.12, 0.85), F.at(c, top + 0.1, 0.85)], F.N); }
    leaves.push([F.at(c, 27.55, 0.78), 0, [0.26, 0.26, 0.2], CREAM]); }
  // 29-35 S Wabash: white glazed brick, wide three-part windows in dark frames, a dark bracketed cornice
  const WHT = 0xeeeee5, WSH = 0xdcdbd0, FR = 0x3c444c, S0T = 25.45, wide = [[0.95, 5.75], [6.75, 11.5], [12.6, 17.35], [18.35, 23.1]].map((r) => r.map((s) => s + E2)), wr = [7.35, 11.4, 15.5, 19.6];
  front("whitebrick", E2, FL, 0, S0T, [...wide.map(([a, b], i) => [a - 0.25, b + 0.25, i === 1 ? 0.13 : 0.55, 5.1]), ...wr.flatMap((y) => wide.map(([a, b]) => [a, b, y, y + 2.75]))]);
  wide.forEach(([a, b], i) => { sash(a - 0.25, b + 0.25, i === 1 ? 0.13 : 0.55, 5.1, [0.28, 0.52, 0.76], 0.76, FR, 0.1); for (const y of wr) { sash(a, b, y, y + 2.75, [0.22, 0.78], 0, FR, 0.1); for (const [p, q] of [[a, a + (b - a) * 0.22], [a + (b - a) * 0.78, b]]) bar(F, p, q, y + 1.62, y + 1.7, -0.26, -0.2, FR); line(a - 0.1, b + 0.1, y - 0.16, y, 0.13, WHT); line(a, b, y + 2.8, y + 2.9, 0.06, WSH); } });
  for (const s of [0.42, 6.25, 12.05, 17.85, FL - E2 - 0.4]) { line(E2 + s - 0.36, E2 + s + 0.36, 6.9, 22.45, 0.1, WHT); line(E2 + s - 0.42, E2 + s + 0.42, 22.3, 22.55, 0.18, WSH); }
  line(E2, FL, 5.5, 5.75, 0.14, WSH); line(E2, FL, 5.75, 6.5, 0.06, 0xd8d3c4); line(E2, FL, 6.5, 6.8, 0.26, WSH);
  line(E2, FL, 23.55, 23.9, 0.2, FR); for (let s = E2 + 0.2; s < FL - 0.3; s += 0.68) line(s, s + 0.26, 23.9, 24.5, 0.62, 0x4a5159); line(E2, FL, 24.5, 24.85, 0.85, FR); line(E2, FL, 24.85, 25.1, 1, 0x4a5159); line(E2, FL, 25.1, S0T, 0.12, WSH);

  // ---------- behind the fronts: backs, side walls, low roofs ----------
  for (const [m, a, b, top, deck] of [["newstone", 0, E1, N0, NLOW], ["terracotta", E1, E2, M0, NLOW], ["whitebrick", E2, FL, S0T, SLOW]]) {
    quad(m, [F.at(a, deck, -0.45), F.at(b, deck, -0.45), F.at(b, top, -0.45), F.at(a, top, -0.45)], [1, 0, 0]); quad("cap", [F.at(a, top, -0.45), F.at(b, top, -0.45), F.at(b, top, 0), F.at(a, top, 0)], [0, 1, 0]);
  }
  for (const [s, k, y0, y1, m] of [[0, -1, 0, N0, "newstone"], [E1, 1, M0, N0, "newstone"], [E2, 1, S0T, M0, "terracotta"], [FL, 1, 0, S0T, "whitebrick"]]) quad(m, [F.at(s, y0, -0.45), F.at(s, y0, 0), F.at(s, y1, 0), F.at(s, y1, -0.45)], [0, 0, k], [[0, y0 / 4], [0.11, y0 / 4], [0.11, y1 / 4], [0, y1 / 4]]);
  const NP = wall(NWC, F.at(0, 0, -0.45).filter((_, i) => i !== 1)), SP = wall(F.at(FL, 0, -0.45).filter((_, i) => i !== 1), SWC);
  face("block", NP, 0, NP.L, 0, NLOW + 0.6); face("block", SP, 0, SP.L, 0, SLOW + 0.6);
  quad("block", [NP.at(0, NLOW, -0.3), NP.at(NP.L, NLOW, -0.3), NP.at(NP.L, NLOW + 0.6, -0.3), NP.at(0, NLOW + 0.6, -0.3)], [0, 0, 1]); quad("cap", [NP.at(0, NLOW + 0.6, -0.3), NP.at(NP.L, NLOW + 0.6, -0.3), NP.at(NP.L, NLOW + 0.6, 0), NP.at(0, NLOW + 0.6, 0)], [0, 1, 0]);
  quad("block", [SP.at(0, SLOW, -0.3), SP.at(SP.L, SLOW, -0.3), SP.at(SP.L, SLOW + 0.6, -0.3), SP.at(0, SLOW + 0.6, -0.3)], [0, 0, -1]); quad("cap", [SP.at(0, SLOW + 0.6, -0.3), SP.at(SP.L, SLOW + 0.6, -0.3), SP.at(SP.L, SLOW + 0.6, 0), SP.at(0, SLOW + 0.6, 0)], [0, 1, 0]);
  const bx = (s) => { const p = F.at(s, 0, -0.45); return [p[0], p[2]]; };
  flat("paver", [bx(0), NWC, [-10.24, -20.37], W42[0], W42[1], W42[2], [-18, 0.33], bx(E2)], NLOW); flat("paver", [bx(E2), [-18, 0.33], W42[4], [-18.08, 10.32], [-16.15, 10.35], [-15.42, 15.34], [-14.3, 20.07], [-10.46, 19.91], SWC, bx(FL)], SLOW);
  quad("block", [[bx(E2)[0], SLOW, 0.33], [-18, SLOW, 0.33], [-18, NLOW, 0.33], [bx(E2)[0], NLOW, 0.33]], [0, 0, 1]);
  // planting beds and a few units on the low roofs
  for (const [x0, x1, z0, z1, y] of [[-25.6, -19.4, -22.6, -13.4, NLOW], [-25.6, -20, -11, -2.6, NLOW], [-25.4, -20.4, 3.4, 11.8, SLOW], [-25.4, -17.6, 13.6, 22.6, SLOW]]) { block(x0, x1, z0, z1, y, y + 0.22, 0xa3a29b); flat("sedum", [[x0 + 0.2, z0 + 0.2], [x1 - 0.2, z0 + 0.2], [x1 - 0.2, z1 - 0.2], [x0 + 0.2, z1 - 0.2]], y + 0.26); for (let i = 0; i < 9; i++) shrub(x0 + 0.8 + rnd(i, 1, x0 * 9 | 0) * (x1 - x0 - 1.6), y + 0.2, z0 + 0.8 + rnd(i, 2, z0 * 9 | 0) * (z1 - z0 - 1.6), 0.35 + 0.35 * rnd(i, 4), i + 900 + Math.round(z0)); }

  // ---------- the Wabash sidewalk ----------
  const CURB = 6.3; quad("walk", [F.at(0, 0.12, 0), F.at(FL, 0.12, 0), F.at(FL, 0.12, CURB - 0.2), F.at(0, 0.12, CURB - 0.2)], [0, 1, 0], [[0, 0], [FL / 4, 0], [FL / 4, 1.5], [0, 1.5]]);
  bar(F, 0, FL, 0, 0.13, CURB - 0.2, CURB, 0xa5a39c);
  // a raised bed with an iron fence in front of 25-27, and planters farther south (w100)
  bar(F, E1 + 1, E1 + 8, 0.12, 0.5, 3.6, 5.5, 0xa8a59c); { const a = E1 + 1.15, b = E1 + 7.85; bar(F, a, b, 0.5, 0.55, 3.75, 5.35, 0x54483a); for (const d of [3.7, 5.4]) { bar(F, a, b, 1.08, 1.12, d - 0.02, d + 0.02, 0x23272a); for (let s = a; s <= b + 0.01; s += 0.42) bar(F, s - 0.015, s + 0.015, 0.5, 1.15, d - 0.015, d + 0.015, 0x23272a); } for (let i = 0; i < 12; i++) shrub(...F.at(a + 0.4 + i * 0.54, 0.5, 4.15 + 0.75 * rnd(i, 44)), 0.3 + 0.2 * rnd(i, 45), i + 1200); }
  for (let i = 0; i < 6; i++) { const s = E2 + 1.8 + i * 3.8; bar(F, s, s + 1.3, 0.12, 0.62, 4.9, 5.5, 0x4b5054); for (let k = 0; k < 3; k++) shrub(...F.at(s + 0.28 + k * 0.37, 0.58, 5.2), 0.24 + 0.08 * rnd(i, k), i * 3 + k + 1300); }
  bar(F, E1 + 8.6, E1 + 11, 0.48, 0.56, 0.5, 1, 0x8b6b4c); for (const s of [8.8, 10.7]) bar(F, E1 + s, E1 + s + 0.1, 0.12, 0.48, 0.55, 0.95, 0x34393c);
  for (const s of [-0.2 + 1, E1 + 0.4, FL - 8.5]) { drums.push([F.at(s, 0.5, 5.75), [0.2, 0.76, 0.2], 0x2a2f31]); drums.push([F.at(s, 2.3, 5.75), [0.07, 3.9, 0.07], 0x2a2f31]); bar(F, s - 0.42, s + 0.42, 4.1, 4.17, 5.71, 5.79, 0x2a2f31); for (const k of [-0.36, 0.36]) leaves.push([F.at(s + k, 4.42, 5.75), 0, [0.19, 0.28, 0.19], 0xe9e4d4]); }

  // ---------- put it together ----------
  for (const [name, bag] of Object.entries(bags)) {
    if (!bag.length) { delete mats[name]; continue; }
    const g = new THREE.BufferGeometry(), p = new Float32Array(bag.length * 3), n = new Float32Array(bag.length * 3), t = new Float32Array(bag.length * 2);
    bag.forEach(([a, uv, m], i) => { p.set(a, i * 3); n.set([m.x, m.y, m.z], i * 3); t.set(uv, i * 2); });
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); g.setAttribute("uv", new THREE.BufferAttribute(t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = `legacy-${name}`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  const instances = (name, geo, list, o = {}) => {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88, metalness: 0, ...o }); m.name = `legacy-${name}`;
    const mesh = new THREE.InstancedMesh(geo, m, list.length); mesh.name = `legacy-${name}`;
    list.forEach(([pos, turn, size, color], i) => { mesh.setMatrixAt(i, M.compose(V(pos), Q.setFromAxisAngle(UP, turn), V(size))); mesh.setColorAt(i, col.set(color)); });
    mesh.castShadow = !["panes", "rails"].includes(name); mesh.receiveShadow = true; mesh.computeBoundingSphere(); root.add(mesh);
  };
  const sheet = new THREE.PlaneGeometry(1, 1);
  instances("panes", sheet, panes); instances("rails", sheet, rails); instances("cubes", new THREE.BoxGeometry(1, 1, 1), cubes);
  instances("drums", new THREE.CylinderGeometry(1, 1, 1, 10), drums.map(([p, s, c]) => [p, 0, s, c])); instances("leaves", new THREE.IcosahedronGeometry(1, 0), leaves);
  return root;
}
