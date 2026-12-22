/*
 * 150 N Michigan Ave, Chicago: the 1983-84 office tower with the sliced diamond top, by Sheldon Schlegman of A. Epstein and
 * Sons. Drawn as it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 181.24 m NAVD88, Randolph's sidewalk.
 *
 * How it goes together: the plan is cut in two by one diagonal line, from the knife-sharp Randolph corner (A) to the west
 * corner of the northwest notch (W). Each half has one flat sloped roof. Every wall top, roof edge and pane is worked out from
 * the plan's shared corner points and those two planes, so nothing is placed by eye and no two edges can miss each other.
 *
 * Measured:
 *   - outline and slot: OpenStreetMap ways 210671717 and 284816227-9, with the diagonal straightened (points move under 0.6 m)
 *   - roof planes, flat roof (150) and corners (104, 111, 141, 142): 2018 LiDAR; top 177.4: published (CTBUH)
 *   - floor pitch 3.556 m, window height, white edge strip, lobby heights: scaled from the 2015 and 2022 photos
 *   - 29 window bands on the southeast notch, and the rows at Randolph's west corner: counted on the 2015 photo; the model's
 *     rows land within a quarter of a floor of the photo's
 *   - roof grid, openings near both tips: read off the 2020 photo from the southeast
 *   - west, north and northwest faces, their open bands and the slot: checked against 2026 aerial views from north and west
 * Assumed: the ground floor's west and north sides, the frame behind the slopes, trees, lamps, curb lines away from the corner,
 * roof units, aging. The whole list, and every source, is in michigan-150-n.md.
 * About 27,000 triangles and 16 materials.
 */
export const MICHIGAN_150_N_CENTRE = [-87.624972, 41.884826];
const KZ = 111070, kx = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);

// OpenStreetMap outlines of the building and its parts, which this model replaces
const OSM = {
  210671717: [[-87.6251984, 41.8846185], [-87.6252086, 41.8849637], [-87.6251849, 41.884981], [-87.6251613, 41.8849983], [-87.6252038, 41.8850292], [-87.6247448, 41.8850344], [-87.624744, 41.8850059], [-87.6247427, 41.8849565], [-87.6247379, 41.8847857], [-87.6247375, 41.8847566], [-87.6248159, 41.8846976], [-87.6248301, 41.884687], [-87.6248227, 41.8846815], [-87.6247345, 41.8846233], [-87.624814, 41.8846217], [-87.624879, 41.8846221], [-87.6251984, 41.8846185]],
  284816227: [[-87.6250471, 41.8849145], [-87.625093, 41.8848805], [-87.6252086, 41.8849637], [-87.6251849, 41.884981], [-87.6251613, 41.8849983], [-87.6250471, 41.8849145]],
  284816228: [[-87.6247345, 41.8846233], [-87.6248227, 41.8846815], [-87.6248301, 41.884687], [-87.625093, 41.8848805], [-87.6252086, 41.8849637], [-87.6251984, 41.8846185], [-87.624879, 41.8846221], [-87.624814, 41.8846217], [-87.6247345, 41.8846233]],
  284816229: [[-87.6251613, 41.8849983], [-87.6250471, 41.8849145], [-87.625093, 41.8848805], [-87.6248301, 41.884687], [-87.6248159, 41.8846976], [-87.6247375, 41.8847566], [-87.6247379, 41.8847857], [-87.6247427, 41.8849565], [-87.624744, 41.8850059], [-87.6247448, 41.8850344], [-87.6252038, 41.8850292], [-87.6251613, 41.8849983]],
};

// ---------- the plan, as [x, z] ----------
const add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k];
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const unit = (v) => { const l = Math.hypot(v[0], v[1]); return [v[0] / l, v[1] / l]; };
const cross = (p, d, q, e) => { const k = d[0] * e[1] - d[1] * e[0], t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / k; return add(p, d, t); };   // where two lines meet
const A = [19.68, 22.51], SW = [-18.76, 23.04], W = [-19.61, -15.3];      // the southwest half: a triangle
const C = [19.44, 7.7], NE = [18.83, -23.15], NT = [-19.21, -22.57];     // the northeast half's outer corners
const F = unit(sub(A, W)), G = [-F[1], F[0]];                             // down the slip line to the southeast; across it to the southwest
const FACE = unit([-6.5, 6.56]);                                          // the notch's angled face, southwest from C
const B = cross(A, F, C, FACE);                                           // the notch's inside corner
const M = cross(NT, F, W, G), S1 = [-10.03, W[1] + ((-10.03 - W[0]) * F[1]) / F[0]], S2 = cross(NT, F, S1, G);   // the northwest notch and slot
const BC = cross(NT, F, C, FACE);                                         // the northeast half's slip edge, carried on to the notch's face

// ---------- heights ----------
const TOP = 177.4, FLAT = 150, PARAPET = 154;
const plane = (p, q, r) => {                                              // the plane through three [x, z, height] points
  const [ax, az, ah] = p, d = (q[0] - ax) * (r[1] - az) - (r[0] - ax) * (q[1] - az);
  const a = ((q[2] - ah) * (r[1] - az) - (r[2] - ah) * (q[1] - az)) / d, b = ((q[0] - ax) * (r[2] - ah) - (r[0] - ax) * (q[2] - ah)) / d;
  const f = (x, z) => ah + a * (x - ax) + b * (z - az); f.grad = [a, b]; return f;
};
const HS = plane([...W, TOP], [...A, 104.1], [...SW, 141.9]);             // the southwest half's roof
const HN = plane([...NT, TOP], [...C, 111.2], [...NE, 140.7]);            // the northeast half's roof
const PITCH = 3.556, BAND0 = 9.9, HALF = 0.78, MOD = 1.524;               // window bands: BAND0 + k PITCH, HALF either side; a five-foot module
const RAKE = 2.8;                                                         // the white strip under a sloped edge, measured straight down

const local = (origin) => { const k = kx(origin[1]); return ([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]; };

// The ground the model covers: walls, sidewalks to the curbs, and the alley's edge
const SITE = [[-20, -23.6], [24.6, -23.6], [25.4, 13], [27.8, 17], [27.8, 28.6], [-20, 28.6]];
// [west, south, east, north] in degrees
export const MICHIGAN_150_N_BBOX = (() => {
  const [lon, lat] = MICHIGAN_150_N_CENTRE, k = kx(lat), xs = SITE.map((p) => p[0]), zs = SITE.map((p) => p[1]);
  return [lon + Math.min(...xs) / k, lat - Math.max(...zs) / KZ, lon + Math.max(...xs) / k, lat - Math.min(...zs) / KZ].map((v) => +v.toFixed(6));
})();
// The same ground as one flat closed ring [x0, z0, x1, z1, ..., x0, z0] round origin, for clearing city buildings and trees
export function michigan150NSite(origin = MICHIGAN_150_N_CENTRE) {
  const [x, z] = local(origin)(MICHIGAN_150_N_CENTRE);
  return [[...SITE, SITE[0]].flatMap((p) => [p[0] + x, p[1] + z])];
}
// For the map's `replaces`: the OpenStreetMap building and its parts, as flat closed rings round origin
export function michigan150NBuildingFootprints(origin = MICHIGAN_150_N_CENTRE) {
  return Object.values(OSM).map((ring) => ring.flatMap(local(origin)));
}

// Seeded variation, 0 to 1
const rnd = (a, b = 0, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
const soft = (x, y, z) => {                                               // smooth noise, for clouds
  const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z);
  return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b;
};
// Cut a convex polygon with a line or plane: keep the points where f(p) >= 0
const clip = (poly, f) => {
  const out = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], a = f(p), b = f(q);
    if (a >= 0) out.push(p);
    if ((a > 1e-9 && b < -1e-9) || (a < -1e-9 && b > 1e-9)) out.push(p.map((v, n) => v + ((q[n] - v) * a) / (a - b)));
  });
  return out.length > 2 ? out : [];
};

// White metal panels: joints every four windows and at each band, with faint rain streaks. One tile is 8 windows by 4 floors.
function panelTexture(THREE) {
  const S = 1024, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d"); g.fillStyle = "#fbfbf9"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 260; i++) { const x = rnd(i, 1) * S, y = rnd(i, 2) * S, l = 30 + rnd(i, 3) * 120, s = g.createLinearGradient(0, y, 0, y + l); s.addColorStop(0, `rgba(120,116,104,${0.03 + rnd(i, 4) * 0.06})`); s.addColorStop(1, "rgba(120,116,104,0)"); g.fillStyle = s; g.fillRect(x, y, 2 + rnd(i, 5) * 9, l); }
  g.fillStyle = "rgba(110,112,112,0.5)"; for (let i = 0; i < 2; i++) g.fillRect((i * S) / 2, 0, 3, S);
  g.fillStyle = "rgba(110,112,112,0.32)"; for (let i = 0; i < 4; i++) g.fillRect(0, (i * S) / 4, S, 2);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// Paving: big slabs in a few close tones. One tile is 6 m.
function slabTexture(THREE, tones, joint) {
  const S = 512, N = 4, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d"), q = S / N;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { g.fillStyle = tones[Math.floor(rnd(i, j, 9) * 5)]; g.fillRect(i * q, j * q, q, q); }
  for (let i = 0; i < 2600; i++) { g.fillStyle = rnd(i, 7) < 0.5 ? "rgba(40,26,20,0.16)" : "rgba(225,200,180,0.14)"; g.fillRect(rnd(i, 8) * S, rnd(i, 9) * S, 2, 2); }
  g.fillStyle = joint; for (let i = 0; i < N; i++) { g.fillRect(i * q, 0, 3, S); g.fillRect(0, i * q, S, 3); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// The flat roof: grey, stained where water stands
function roofTexture(THREE) {
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d"); g.fillStyle = "#a9a69e"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 46; i++) { const x = rnd(i, 21) * S, y = rnd(i, 22) * S, r = 20 + rnd(i, 23) * 80, s = g.createRadialGradient(x, y, r * 0.2, x, y, r); s.addColorStop(0, `rgba(74,68,58,${0.08 + rnd(i, 24) * 0.14})`); s.addColorStop(1, "rgba(74,68,58,0)"); g.fillStyle = s; g.fillRect(0, 0, S, S); }
  g.fillStyle = "rgba(80,78,72,0.35)"; for (let i = 0; i < 5; i++) g.fillRect(0, (i * S) / 5, S, 2);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildMichigan150N({ THREE, origin = MICHIGAN_150_N_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "michigan-150-n";
  const [ox, oz] = local(origin)(MICHIGAN_150_N_CENTRE); root.position.set(ox, 0, oz);
  const bags = {}, mats = {}, col = (h) => new THREE.Color(h), WHITE = col(0xffffff);
  const mat = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0, vertexColors: true, ...o }); m.name = `m150-${name}`; mats[name] = m; bags[name] = { p: [], n: [], t: [], c: [] }; };
  mat("panel", 0xe9ebe8, { map: panelTexture(THREE) }); mat("glass", 0xffffff, { roughness: 0.8 }); mat("mullion", 0x4c5763); mat("grid", 0x6c7c95);
  mat("steel", 0x515a66); mat("trim", 0xdfe2e1); mat("gutter", 0x747d88); mat("roof", 0xffffff, { map: roofTexture(THREE) }); mat("granite", 0xffffff, { map: slabTexture(THREE, ["#806255", "#79594d", "#8a6d5f", "#725347", "#93796a"], "#b9a390") }); mat("tan", 0xffffff, { map: slabTexture(THREE, ["#b3a083", "#aa9779", "#b9a78c", "#a69478", "#b0a08a"], "#8b7c67") });
  mat("walk", 0xb8ae9d); mat("soil", 0x55493b); mat("lamp", 0x39423f); mat("globe", 0xf2ecda); mat("bark", 0x65574a); mat("leaf", 0xffffff);

  // ---------- geometry helpers: every triangle goes in its material's bag ----------
  // A flat convex polygon of [x, y, z] points, counter-clockwise from outside. tint: one colour, or a colour for each point
  const poly = (m, pts, uv = null, tint = WHITE) => {
    if (pts.length < 3) return;
    let nx = 0, ny = 0, nz = 0;                                           // Newell's normal, safe with points close together
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]); });
    const l = Math.hypot(nx, ny, nz); if (l < 1e-4) return;
    const bag = bags[m];
    for (let i = 1; i < pts.length - 1; i++) for (const k of [0, i, i + 1]) { bag.p.push(...pts[k]); bag.n.push(nx / l, ny / l, nz / l); bag.t.push(...(uv ? uv[k] : [0, 0])); const c = Array.isArray(tint) ? tint[k] : tint; bag.c.push(c.r, c.g, c.b); }
  };
  // A wall from p to q (left to right, seen from outside): s along it, y up, d outward
  const wall = (p, q, id = 0) => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = unit(sub(q, p)), n = [-e[1], e[0]]; return { p, q, L, e, n, id, at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d] }; };
  const onWall = (m, w, sy, d = 0, tint = WHITE) => poly(m, sy.map(([s, y]) => w.at(s, y, d)), sy.map(([s, y]) => [s / (MOD * 8), y / (PITCH * 4)]), tint);
  const rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  const hexa = (m, P, tint, skip = "") => {                               // P(i, j, k) with i, j, k of 0 or 1: a box, however skewed
    const f = (key, ...v) => { if (!skip.includes(key)) poly(m, v.map((q) => P(...q)), [[0, 0], [0.3, 0], [0.3, 0.3], [0, 0.3]], tint); };
    f("f", [0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]); f("b", [1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]); f("l", [0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]);
    f("r", [1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]); f("t", [0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]); f("d", [0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]);
  };
  const box = (m, w, s0, s1, y0, y1, d0, d1, skip = "", tint = WHITE) => hexa(m, (i, j, k) => w.at(i ? s1 : s0, j ? y1 : y0, k ? d1 : d0), tint, skip);
  const EAST = wall([0, 0], [1, 0]), block = (m, x0, x1, z0, z1, y0, y1, skip = "d") => box(m, EAST, x0, x1, y0, y1, z0, z1, skip);
  // A bar along a sloped edge from a to b ([x, y, z]), reaching `out` and `into` sideways of it, and up and down
  const bar = (m, a0, b0, out, into, up, down) => {
    const l = Math.hypot(b0[0] - a0[0], b0[1] - a0[1], b0[2] - a0[2]), a = a0.map((v, i) => v - ((b0[i] - v) / l) * 0.04), b = b0.map((v, i) => v + ((v - a0[i]) / l) * 0.04);   // a little past each end, so corners close
    const e = unit([b[0] - a[0], b[2] - a[2]]), n = [-e[1], e[0]];
    hexa(m, (i, j, k) => { const p = i ? b : a, d = k ? out : -into; return [p[0] + n[0] * d, p[1] + (j ? up : -down), p[2] + n[1] * d]; }, WHITE);
  };

  // ---------- glass colours: the map takes real shine away, so the sky's reflection is painted in ----------
  const SKY_LOW = col(0x6f8daf), SKY_HIGH = col(0x9fbad6), CLOUD = col(0xd3dde7), mix = (a, b, t) => a.clone().lerp(b, Math.min(1, Math.max(0, t)));
  const sky = (s, y, id) => mix(mix(SKY_LOW, SKY_HIGH, y / 175), CLOUD, (0.6 * soft(s / 17 + y / 60, y / 13, 201 + id) + 0.4 * soft(s / 7, y / 6, 231 + id) - 0.5) / 0.28);
  const BAND = [0x242d38, 0x28323e, 0x2d3845, 0x262f3b].map(col), SHADE = col(0x6e7c88);
  const bandGlass = (w, s, y, i, k) => { const c = BAND[Math.floor(rnd(w.id * 40 + i, k, 3) * 4)], shut = rnd(w.id * 9 + Math.floor(i / 3), k, 5) < 0.07; return mix(shut ? mix(c, SHADE, 0.45) : c, sky(s, y, w.id), 0.2 + 0.14 * soft(s / 21, y / 26, 77 + w.id)); };
  const NAVY = col(0x202b43), NAVY2 = col(0x26334e);

  /*
   * A banded wall. top(s) is its sloped or level edge, `off` the white strip under it, sl and sr the white margins at its ends.
   * White panels lie on the face; window glass sits 10 cm in, in front of one dark sheet that shows between panes as mullions.
   * tip: the wall rises past the flat roof. Its glass stops at row 39, row 40 is plain panel, rows 41 to 43 are open bands with
   * white braces behind them, and the tip above is plain panel (2026 aerial views).
   */
  const banded = (w, y0, top, { off = RAKE, sl = 0.07, sr = 0.07, k0 = 0, k1 = 38, tip = false } = {}) => {
    const under = (o) => ([s, y]) => top(s) - o - y, whole = (a, b) => clip(rect(0, w.L, a, b), under(0)), hi = Math.max(top(0), top(w.L));
    const lit = (k) => { const v = 0.965 + 0.035 * rnd(w.id, k, 6); return new THREE.Color(v, v, v * 0.995); };
    const open = tip ? 41 : 99, sheetTop = tip ? BAND0 + 40 * PITCH : 999, L0 = sl;
    onWall("mullion", w, clip(rect(0.1, w.L - 0.1, y0 + 0.05, Math.min(hi, sheetTop)), under(0.3)), -0.15);
    const n = Math.max(1, Math.round((w.L - sl - sr) / MOD)), W0 = (w.L - sl - sr) / n;
    let y = y0;
    for (let k = k0; ; k++) {
      const a = BAND0 + k * PITCH - HALF, b = a + 2 * HALF;
      if (a > hi - 0.3 || k > (tip ? 43 : k1)) { onWall("panel", w, whole(y, hi), 0, lit(k)); break; }
      if (tip && k === 40) continue;
      sl = k >= open ? Math.max(L0, 1.5) : L0;
      onWall("panel", w, whole(y, a), 0, lit(k)); y = b;
      const row = whole(a, b);
      if (sl > 0) onWall(sl < 0.1 ? "mullion" : "panel", w, clip(row, ([s]) => sl - s), 0, lit(k));
      if (sr > 0) onWall(sr < 0.1 ? "mullion" : "panel", w, clip(row, ([s]) => s - (w.L - sr)), 0, lit(k));
      const mid = clip(clip(row, ([s]) => s - sl), ([s]) => w.L - sr - s);
      onWall("panel", w, clip(mid, (p) => -under(off)(p)), 0, lit(k));
      const hole = clip(mid, under(off));
      if (!hole.length) continue;
      const deep = k >= open ? 0.3 : 0.12;                                // the opening's own edges, all round it
      hole.forEach((p, i) => { const q = hole[(i + 1) % hole.length]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.02) poly("trim", [w.at(...p, 0), w.at(...p, -deep), w.at(...q, -deep), w.at(...q, 0)]); });
      for (let i = 0; i < n; i++) {
        const s0 = L0 + i * W0, s1 = s0 + W0;
        if (k >= open) {                                                    // posts, and white braces zigzagging behind them
          if (i % 2 || s0 < sl + 0.2 || s0 > w.L - sr - 0.2 || top(s0) - off < b) continue;
          box("trim", w, s0 - 0.07, s0 + 0.07, a, b, -0.28, -0.08, "td");
          const t = s0 + 2 * W0; if (t < w.L - sr && top(t) - off > b) for (const [y0, y1, m] of [[a, b, s0], [b, a, s0 + W0]]) bar("trim", w.at(m, y0, -0.7), w.at(m + W0, y1, -0.7), 0.05, 0.05, 0.05, 0.05);
          continue;
        }
        const g = clip(rect(s0 + 0.045, s1 - 0.045, a + 0.03, b - 0.03), under(off));
        if (g.length) onWall("glass", w, g, -0.1, g.map(([s, v]) => bandGlass(w, s, v, i, k)));
      }
    }
    // the back of the wall where it stands free above the flat roof
    if (tip) for (const [a, b] of [[FLAT - 0.2, 41], [41, 42], [42, 43], [43, 60]].map(([a, b]) => [a < 60 ? BAND0 + a * PITCH + HALF : a, BAND0 + b * PITCH - HALF])) {
      const P = clip(rect(0.3, w.L - 0.3, a, Math.min(b, hi)), under(0.35)); if (P.length) poly("steel", P.map(([s, v]) => w.at(s, v, -0.31)).reverse());
    }
  };
  /*
   * An all-glass wall: panes on a pale sheet, over the area between lo(s) and hi(s). mirror: tones alternate by floor, as the
   * notches' glass sides reflect the banded face beside them.
   */
  const curtain = (w, s0, s1, lo, hi, { mirror = 0, gone = () => false, frame = "grid" } = {}) => {
    const n = Math.round((s1 - s0) / MOD), W0 = (s1 - s0) / n, V = PITCH / 2, y0 = Math.min(lo(s0), lo(s1)), y1 = Math.max(hi(s0), hi(s1));
    const inside = (p, e = 0) => clip(clip(p, ([s, y]) => y - lo(s) - e), ([s, y]) => hi(s) - e - y);
    for (let i = 0; i < n; i++) for (let j = Math.floor(y0 / V); j * V < y1; j++) {
      const a = s0 + i * W0, b = a + W0, c = j * V + (BAND0 - V / 2) % V, d = c + V;
      if (gone(i, (c + d) / 2)) continue;
      const cell = inside(rect(a, b, c, d)); if (!cell.length) continue;
      onWall(frame, w, cell);
      const g = inside(rect(a + 0.04, b - 0.04, c + 0.035, d - 0.035), 0.03), band = Math.abs((((c + d) / 2 - BAND0 + PITCH / 2) % PITCH + PITCH) % PITCH - PITCH / 2) < 0.6;
      const base = mix(band ? NAVY : col(0x5d6c80), NAVY, 1 - (mirror ? 0.95 : 0.12));
      if (g.length) onWall("glass", w, g, 0.03, g.map(([s, y]) => mix(mix(base, BAND[Math.floor(rnd(i, j, w.id) * 4)], 0.25), sky(s, y, w.id), 0.17)));
      if (c > FLAT - 0.1 && !mirror) poly("steel", cell.map(([s, y]) => w.at(s, y, -0.1)).reverse());
    }
  };

  // ---------- the walls ----------
  const topOf = (w, h) => { const a = h(...w.p), b = h(...w.q); return (s) => a + ((b - a) * s) / w.L; };
  const wS = wall(SW, A, 1), wR = wall(A, B, 2), wF = wall(B, C, 3), wE = wall(C, NE, 4), wN = wall(NE, NT, 5), wQ = wall(NT, M, 6), wP = wall(M, W, 7), wW = wall(W, SW, 8);
  const LOW = 4.85, LOBBY = 7.4, KNIFE = 7.4;                  // soffits on Randolph and Michigan; the solid length at the sharp corner
  banded(wS, LOW, topOf(wS, HS), { sr: 1.5, k0: -1 });
  banded(wF, LOBBY, topOf(wF, HN), { off: 0.55, sl: 1.5 });
  banded(wE, LOBBY, topOf(wE, HN));
  banded(wN, 0, topOf(wN, HN), { sr: 1.5, k0: -1, tip: true });
  banded(wP, 0, () => PARAPET, { off: 0.6, sl: 1.3, k0: -1, k1: 39 });
  banded(wW, 0, topOf(wW, HS), { k0: -1, tip: true });
  // the notches' glass sides, then the slip between the halves and the walls of the slot
  const slip = wall(A, W, 9), edge2 = wall(NT, S2, 10), along = (w, p) => (p[0] - w.p[0]) * w.e[0] + (p[1] - w.p[1]) * w.e[1];
  const hiS = topOf(slip, HS), hiN = topOf(edge2, HN), sB = along(slip, B), s1 = along(slip, S1), sM = along(edge2, M);
  const BASE = 5.55;
  onWall("panel", slip, rect(0, sB, 0, BASE));
  curtain(slip, 0, sB, () => BASE, hiS, { mirror: 1 });
  const nAt = (s) => HN(...add(slip.p, slip.e, s));                       // the lower half's roof, along the slip line
  curtain(slip, sB, s1, (s) => nAt(s) - 0.25, hiS);
  curtain(slip, s1, slip.L, () => FLAT - 0.1, hiS, { gone: (i, y) => i === Math.round((slip.L - s1) / MOD) - 2 && y > 158 && y < 171 && Math.floor(y / 1.778) % 3 > 0 });
  curtain(edge2, 0, sM, () => 0, hiN, { mirror: 1 });
  curtain(edge2, sM, edge2.L, () => FLAT - 0.1, hiN, { frame: "trim", gone: (i, y) => i === 0 && y > 158 && y < 167 && Math.floor(y / 1.778) % 3 > 0 });
  const wEnd = wall(S2, S1, 11); curtain(wEnd, 0, wEnd.L, () => FLAT - 0.1, topOf(wEnd, HN));

  // ---------- the two sloped roofs ----------
  const lift = (h, d) => { const [a, b] = h.grad, l = Math.hypot(a, b, 1); return ([x, z]) => [x - (a / l) * d, h(x, z) + d / l, z - (b / l) * d]; };
  /*
   * One flat area of sloped glass. ring: its plan, clockwise from above (x east, z south); borders: how far the glass stays in
   * from each side; start and u: the grid's first corner and pane width; holes: [row, first pane, count] left open.
   */
  const slope = (h, ring, borders, start, u, holes = []) => {
    const [ga, gb] = h.grad, STEP = 1.43 / Math.abs(ga * F[0] + gb * F[1]);   // rows run level, 1.43 m apart in height
    const middle = ring.reduce((a, p) => add(a, p, 1 / ring.length), [0, 0]);
    let c = unit([gb, -ga]); if ((middle[0] - start[0]) * G[0] * (c[0] * G[0] + c[1] * G[1]) + (middle[1] - start[1]) * G[1] * (c[0] * G[0] + c[1] * G[1]) < 0) c = [-c[0], -c[1]];   // level, away from the slip line
    const sides = ring.map((p, i) => { const e = unit(sub(ring[(i + 1) % ring.length], p)); let n = [-e[1], e[0]]; if ((middle[0] - p[0]) * n[0] + (middle[1] - p[1]) * n[1] < 0) n = [-n[0], -n[1]]; return (q, d) => (q[0] - p[0]) * n[0] + (q[1] - p[1]) * n[1] - d; });
    const up = (pts) => { let s = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; s += p[0] * q[1] - q[0] * p[1]; }); return s > 0 ? [...pts].reverse() : pts; };   // turn it to face the sky
    let rest = ring;
    sides.forEach((f, i) => { if (borders[i]) { const strip = up(clip(rest, (p) => -f(p, borders[i]))); poly("gutter", strip.map(lift(h, 0))); if (strip.length) poly("steel", strip.map(lift(h, -0.12)).reverse()); rest = clip(rest, (p) => f(p, borders[i])); } });
    const at = (i, j) => add(add(start, c, i * u), F, j * STEP);
    for (let i = -30; i < 30; i++) for (let j = -40; j < 60; j++) {
      const cell = (g, v) => [at(i + g, j + v), at(i + 1 - g, j + v), at(i + 1 - g, j + 1 - v), at(i + g, j + 1 - v)];
      const cut = (pts) => up(sides.reduce((a, f, n) => clip(a, (p) => f(p, borders[n])), pts)), whole = cut(cell(0, 0));
      if (!whole.length) continue;
      const mid = at(i + 0.5, j + 0.5), high = h(...mid);
      if (holes.some(([r, a, n]) => j === r && i >= a && i < a + n) && whole.length === 4) {   // open: only the frame, and a strut
        const [p, q, r, s] = cell(0, 0).map(lift(h, 0)), L = (a, b, t) => a.map((v, m) => v + (b[m] - v) * t);
        bar("grid", p, s, 0.06, 0.06, 0.02, 0.14); bar("grid", q, r, 0.06, 0.06, 0.01, 0.13); bar("trim", L(p, r, 0.04), L(p, r, 0.96), 0.05, 0.05, -0.16, 0.26); continue;
      }
      poly("grid", whole.map(lift(h, 0)));
      const pane = cut(cell(0.045, 0.045));
      if (pane.length) poly("glass", pane.map(lift(h, 0.03)), null, pane.map((p) => {
        const s = (p[0] - start[0]) * c[0] + (p[1] - start[1]) * c[1], t = (high - 104) / 73, y = h(...p), cloud = (0.6 * soft(s / 19 + y / 31, y / 11 - s / 40, 303) + 0.4 * soft(s / 8 + y / 20, y / 5, 311) - 0.36) / 0.42;
        return mix(mix(mix(NAVY, NAVY2, rnd(i, j, 8)), SKY_LOW, 0.05 + 0.22 * t * t), SKY_HIGH, 0.2 * Math.min(1, Math.max(0, cloud)));
      }));
      if (high > FLAT - 1) poly("steel", whole.map(lift(h, -0.12)).reverse());
    }
  };
  const strip = Math.hypot(S1[0] - S2[0], S1[1] - S2[1]);
  // rows of open panes near each tip, counted down from the tip on the 2020 photo
  slope(HS, [W, SW, A], [0.85, 0.85, 0.2], W, MOD, [[7, 1, 2], [9, 1, 4], [11, 1, 4], [14, 1, 5]]);
  slope(HN, [NT, BC, C, NE], [0.2, 0.45, 0.85, 0.85], NT, MOD, [[7, 1, 2], [9, 1, 4], [11, 1, 5], [14, 1, 6]]);
  slope(HN, [S2, S1, B, BC], [0.12, 0, 0.45, 0], S2, strip / 4);
  // pale metal caps along every edge, from corner to corner
  const P = (p, h) => [p[0], h(...p), p[1]], back = (p, q) => add(p, unit(sub(q, p)), 0.42);   // back: stop short of a sharp corner, where the slip line's own cap runs
  for (const [a, b, h, into] of [[SW, back(A, SW), HS, 0.4], [back(W, SW), SW, HS, 0.4], [C, NE, HN, 0.4], [NE, back(NT, NE), HN, 0.4], [back(B, C), C, HN, 0.25]]) bar("trim", P(a, h), P(b, h), 0.06, into, 0.12, 0.3);
  bar("gutter", P(A, HS), P(W, HS), 0.07, 0.16, 0.1, 0.16); bar("trim", P(NT, HN), P(S2, HN), 0.07, 0.16, 0.1, 0.16); bar("trim", P(S2, HN), P(S1, HN), 0.05, 0.12, 0.08, 0.12);
  // the row of small teeth in the gutter by the upper part of the two back edges
  for (const [a, b, h, from] of [[NT, NE, HN, 1], [W, SW, HS, -1]]) {
    const e = unit(sub(b, a)), n = [-e[1] * from, e[0] * from], q = lift(h, 0.03);
    for (let i = 0; i < 24; i++) { const s = 2.2 + i * 0.95, p = add(add(a, e, s), n, 0.47), r = [p, add(p, e, 0.5), add(add(p, e, 0.5), n, 0.32), add(p, n, 0.32)]; const t = r.map(q); poly("steel", from > 0 ? t.reverse() : t); }
  }

  // ---------- the flat roof, in the slot and under the tips ----------
  const level = (m, pts, y, scale = 9, down = false) => { let s = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; s += p[0] * q[1] - q[0] * p[1]; }); const v = s > 0 !== down ? [...pts].reverse() : pts; poly(m, v.map(([x, z]) => [x, typeof y === "function" ? y(x, z) : y, z]), v.map(([x, z]) => [x / scale, z / scale])); };
  level("roof", clip([W, SW, A], (p) => HS(...p) - FLAT - 0.3), FLAT); level("roof", clip([NT, BC, C, NE], (p) => HN(...p) - FLAT - 0.3), FLAT); level("roof", [M, W, S1, S2], FLAT);
  bar("trim", [M[0], PARAPET, M[1]], [W[0], PARAPET, W[1]], 0.06, 0.4, 0.1, 0.02); onWall("steel", wall(W, M), rect(0.05, wP.L - 0.05, FLAT, PARAPET), -0.38 + 0);
  { const w = wall(add(M, G, 1.2), add(S2, G, 1.2)); box("trim", w, 5, 9.4, FLAT, FLAT + 1.5, 0, 1.9, "d"); box("gutter", w, 5.3, 9.1, FLAT + 1.5, FLAT + 1.62, 0.3, 1.6, "d"); box("trim", w, 10.6, 11.6, FLAT, FLAT + 0.8, 0.5, 1.5, "d"); }

  // ---------- the ground floor ----------
  const gy = (x, z) => 0.05 + 0.26 * Math.min(1, Math.max(0, (20 - z) / 16));   // the paving climbs 0.26 m from Randolph to Michigan
  const lobbyGlass = (w, h, { from = 0, to = w.L, doors = [] } = {}) => {    // tall clear glass in pale frames, shades above and dark rooms below
    const n = Math.max(1, Math.round((to - from) / 2.05)), W0 = (to - from) / n;
    onWall("trim", w, rect(from, to, 0, h));
    for (let i = 0; i < n; i++) {
      const a = from + i * W0 + 0.05, b = a + W0 - 0.1, split = 2.75, door = doors.includes(i);
      for (const [y0, y1, up] of [[door ? 0.36 : 0.5, split - 0.06, 0], [split + 0.06, h - 0.12, 1]]) {
        const base = up ? mix(col(0x7f9a9c), col(0x93aaa8), rnd(i, w.id, 3)) : mix(col(0x37454c), col(0x46565c), rnd(i, w.id, 4));
        onWall("glass", w, rect(a, b, y0, y1), 0.03, rect(a, b, y0, y1).map(([s, y]) => mix(base, sky(s * 2, y * 4, w.id), 0.2)));
      }
      if (door) { box("steel", w, a - 0.05, a + 0.06, 0.3, split, 0.05, 0.22, "bd"); box("steel", w, b - 0.06, b + 0.05, 0.3, split, 0.05, 0.22, "bd"); box("steel", w, a - 0.05, b + 0.05, split, split + 0.18, 0.05, 0.5, "b"); box("steel", w, (a + b) / 2 - 0.04, (a + b) / 2 + 0.04, 0.3, split, 0.05, 0.1, "bd"); }
    }
  };
  // Michigan and the notch: glass 2.6 m back from the face, under a flat soffit
  const IN = 2.6, b1 = add(B, F, -IN), c1 = cross(b1, FACE, [C[0] - IN - 0.03, 0], unit(sub(NE, C))), eEnd = add(C, wE.e, 27.2), e1 = cross(c1, wE.e, eEnd, [1, 0]);
  const lF = wall(b1, c1, 21), lE = wall(c1, e1, 22);
  lobbyGlass(lF, LOBBY, { doors: [1] }); lobbyGlass(lE, LOBBY, { doors: [4, 9] });
  onWall("panel", wall(B, b1), rect(0, IN, 0, LOBBY)); onWall("panel", wall(e1, eEnd), rect(0, Math.hypot(...sub(eEnd, e1)), 0, LOBBY)); onWall("panel", wE, rect(27.2, wE.L, 0, LOBBY));
  level("trim", [B, C, c1, b1], LOBBY, 9, true); level("trim", [C, eEnd, e1, c1], LOBBY, 9, true);
  for (const s of [0.12, 6.9, 13.7, 20.5]) box("panel", wE, s, s + 0.95, 0, LOBBY, -1.0, -0.04, "td");
  // Randolph: a lower arcade between the west pier and the sharp corner
  const p0 = 2.4, p1 = wS.L - KNIFE, lS = wall([wS.at(p0, 0, -2.4)[0], wS.at(p0, 0, -2.4)[2]], [wS.at(p1, 0, -2.4)[0], wS.at(p1, 0, -2.4)[2]], 23);
  onWall("panel", wS, rect(0, p0, 0, LOW)); onWall("panel", wS, rect(p1, wS.L, 0, LOW)); lobbyGlass(lS, LOW, { doors: [6, 12] });
  const xz = (s, d) => { const q = wS.at(s, 0, d); return [q[0], q[2]]; };
  onWall("panel", wall(xz(p0, 0), xz(p0, -2.4)), rect(0, 2.4, 0, LOW)); onWall("panel", wall(xz(p1, -2.4), xz(p1, 0)), rect(0, 2.4, 0, LOW));
  level("trim", [xz(p0, 0), xz(p1, 0), xz(p1, -2.4), xz(p0, -2.4)], LOW, 9, true);
  for (let i = 1; i < 4; i++) { const s = p0 + ((p1 - p0) * i) / 4; box("panel", wS, s - 0.45, s + 0.45, 0, LOW, -0.94, -0.04, "td"); }
  // Garland Court: two steel service doors, drawn on the wall
  for (const [s, l] of [[12, 4.2], [18, 4.2], [25, 1.3]]) { onWall("gutter", wW, rect(s, s + l, 0.02, l > 2 ? 3.9 : 2.3), 0.03); for (let i = 1; i < 4 && l > 2; i++) box("steel", wW, s, s + l, i * 0.97, i * 0.97 + 0.05, 0.03, 0.06, "b"); }

  // ---------- sidewalks ----------
  const paved = (m, pts, dy = 0) => { for (const [a, b] of [[-60, 4], [4, 20], [20, 60]]) { const q = clip(clip(pts, (p) => p[1] - a), (p) => b - p[1]); if (q.length) level(m, q, (x, z) => gy(x, z) + dy, 6); } };
  const CURB = 28.4, K = 0.55, CM = [[24.3, NE[1] - 0.02], [25.2, 13], [27.5, 17]];   // Randolph's curb; Michigan's, wider at the crossing
  paved("tan", [wS.p, add(wS.p, [0, 1], CURB - K - wS.p[1]), [A[0], CURB - K], A]);
  paved("tan", [A, [A[0], CURB - K], [25.4, CURB - K], [27.5 - K, 26.3], [27.5 - K, 17.2], [A[0], 17.2]]);
  paved("granite", [add(A, [-0.9, 0.06]), [A[0] - 0.5, A[1] + 1.5], [A[0] + 1.3, A[1] + 1.1], [A[0] + 0.5, A[1] - 0.6], add(A, [0.03, 0])], 0.02);   // a few red slabs round the sharp corner
  paved("granite", [[A[0], 17.2], [27.5 - K, 17.2], [25.2 - K, 13], [A[0], 13]]);
  paved("granite", [[A[0], 13], [25.2 - K, 13], [24.3 - K, NE[1]], [A[0], NE[1]]]);
  paved("granite", [B, A, [A[0], C[1]], C]);                                                 // the notch
  paved("granite", [C, [A[0], C[1]], [A[0], NE[1]], NE]);
  paved("granite", [b1, B, C, c1]); paved("granite", [c1, C, eEnd, e1]); paved("tan", [xz(p0, 0), xz(p1, 0), xz(p1, -2.4), xz(p0, -2.4)]);
  // pale concrete along the curb, then the curb's edge
  const outer = [[SW[0], CURB], [25.6, CURB], [27.5, 26.5], [27.5, 17], [25.2, 13], [24.3, NE[1]]], inner = [[SW[0], CURB - K], [25.4, CURB - K], [27.5 - K, 26.3], [27.5 - K, 17.2], [25.2 - K, 13], [24.3 - K, NE[1]]];
  for (let i = 0; i < 5; i++) { paved("walk", [outer[i], outer[i + 1], inner[i + 1], inner[i]]); const [a, b] = [outer[i], outer[i + 1]]; poly("walk", [[a[0], -0.05, a[1]], [b[0], -0.05, b[1]], [b[0], gy(...b), b[1]], [a[0], gy(...a), a[1]]]); }

  // ---------- street trees and the Loop's twin-globe lamps ----------
  const trees = [[23.1, -17.5], [23.2, -8.5], [23.4, 0.5], [-13.5, 26.4], [-4.5, 26.4], [4.5, 26.4]], lamps = [[23.3, -13], [23.6, 5], [-9, 26.7], [13, 26.7]];
  for (const [x, z] of trees) { const g = gy(x, z); block("walk", x - 0.85, x + 0.85, z - 0.85, z + 0.85, g - 0.04, g + 0.1); level("soil", [[x - 0.7, z - 0.7], [x + 0.7, z - 0.7], [x + 0.7, z + 0.7], [x - 0.7, z + 0.7]], g + 0.13); }
  for (const [x, z] of lamps) { const g = gy(x, z); block("lamp", x - 0.22, x + 0.22, z - 0.22, z + 0.22, g, g + 0.9); block("lamp", x - 0.07, x + 0.07, z - 0.07, z + 0.07, g + 0.9, g + 4.7); block("lamp", x - 0.62, x + 0.62, z - 0.05, z + 0.05, g + 4.3, g + 4.42, ""); }

  // ---------- put it together ----------
  for (const [name, b] of Object.entries(bags)) {
    if (!b.p.length) continue;
    const g = new THREE.BufferGeometry(); for (const [k, v, n] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.t, 2], ["color", b.c, 3]]) g.setAttribute(k, new THREE.BufferAttribute(new Float32Array(v), n));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = `m150-${name}`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const X4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  const instances = (name, geo, list) => {                                // list: [x, y, z, turn, sx, sy, sz, colour]
    geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3).fill(1), 3));
    const mesh = new THREE.InstancedMesh(geo, mats[name], list.length); mesh.name = `m150-${name}s`;
    list.forEach(([x, y, z, t, a, b, c, h], i) => { mesh.setMatrixAt(i, X4.compose(new THREE.Vector3(x, y, z), Q.setFromAxisAngle(UP, t), new THREE.Vector3(a, b, c))); if (h) mesh.setColorAt(i, col(h)); });
    mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  };
  const GREEN = [0x5c7443, 0x657d4b, 0x556c3d, 0x6b8250], tufts = [];
  trees.forEach(([x, z], i) => { for (let k = 0; k < 9; k++) { const a = k * 2.4 + i, r = k ? 0.75 + 0.45 * rnd(i, k, 5) : 0, s = (k ? 0.68 : 1.3) * (0.85 + 0.35 * rnd(i, k)); tufts.push([x + Math.cos(a) * r, 4 + (k ? k * 0.27 : 1.1), z + Math.sin(a) * r, a, s, s * 0.95, s, GREEN[Math.floor(rnd(i, k, 7) * 4)]]); } });
  instances("leaf", new THREE.IcosahedronGeometry(1, 1), tufts);
  instances("bark", new THREE.CylinderGeometry(0.08, 0.13, 1, 6), trees.map(([x, z]) => [x, 1.9, z, 0, 1, 3.7, 1]));
  instances("globe", new THREE.IcosahedronGeometry(0.21, 1), lamps.flatMap(([x, z]) => [-0.55, 0.55].map((d) => [x + d, gy(x, z) + 4.66, z, 0, 1, 1.15, 1])));
  return root;
}
