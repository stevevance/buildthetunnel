/*
 * Avenir, 730 N Milwaukee Ave, Chicago: a 23-story apartment tower by Antunovich Associates, opened in 2020, joined to
 * an older three-story brick building at Huron and Carpenter. Drawn as it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 180.59 m NAVD88 (median 2022 LiDAR ground).
 * Inside, the building has its own frame: the origin is the corner at Milwaukee and Carpenter, u runs east and v south along
 * Carpenter, turned 1 degree from true north (measured, OSM and LiDAR agree).
 *
 * Measured:
 *   - outline: OpenStreetMap ways 548876546, 210307023 and 210307059, within about 0.5 m of the 2022 LiDAR's walls
 *   - roof 76.2 m (written on the City's drawing); glass screen 79.4 and the tower's plan (scaled from Planned Development
 *     1396's exhibits); podium 15.1 and old building 13.9 (LiDAR, 14.5-15.5 and 13.5-14)
 *   - floor lines, brick top 35 and frame top 37.9: solved from two 2020 drone photos together, good to about 0.5 m; the
 *     LiDAR has the roof terrace at 34-35. The drawings show the brick one row shorter than it was built
 *   - seven brick rows, window columns, balconies, fins, roofs: counted on drone photos (2020) and aerials (2026)
 * Assumed: window columns on Milwaukee, most of the ground floor, tones of single panes, trees, furniture. The whole list, and
 * every source, is in avenir-730-n-milwaukee.md.
 * About 38,000 triangles and 26 materials.
 */
export const AVENIR_730_CENTRE = [-87.65395, 41.8949];
const KZ = 111070, TILT = Math.atan2(0.99, 57), CORNER = [21.74, -10.6];
// OpenStreetMap outlines of the buildings this model replaces
const OSM = {
  548876546: [[-87.6541251, 41.8948165], [-87.6541235, 41.8948534], [-87.6542564, 41.8949412], [-87.6539788, 41.8951799], [-87.6536877, 41.8949954], [-87.6536907, 41.8948485], [-87.6539174, 41.8948433], [-87.6539166, 41.8948232], [-87.6541251, 41.8948165]],
  210307023: [[-87.6539174, 41.8948433], [-87.6536907, 41.8948485], [-87.6536757, 41.8944826], [-87.6539062, 41.8944802], [-87.6539149, 41.8948195], [-87.6539166, 41.8948232], [-87.6539174, 41.8948433]],
  210307059: [[-87.6539062, 41.8944802], [-87.6541165, 41.8944773], [-87.6541251, 41.8948165], [-87.6539149, 41.8948195], [-87.6539062, 41.8944802]],   // the old building's west half, a separate way
};

// ---------- the plan, as [u, v] ----------
const add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k];
const APEX = [-23.77, -20.91];                                   // the lot's north point, on Milwaukee
const EM = [0.7508, 0.6605], NM = [-0.6605, 0.7508];             // along Milwaukee to the southeast; into the lot
const TN = add(APEX, EM, 3.7), TW = add(TN, NM, 18.3);           // the tower's north and west corners
const TC = [-17.4, TW[1] + (-17.4 - TW[0]) / EM[0] * EM[1]];     // its inside corner on the southwest
const TS = 18.6, BS = 30, FS = 32.4;                             // south ends: tower, brick box, open frame
const LW = [-47.2, 5.2], BEND = [-36.3, 15.15], OW = -36.3, OS = 57, ON = 30;   // podium's west corner, bend on Aberdeen; old building
const STEP = 7.64, LOW = add(APEX, NM, STEP);                                  // where the northwest party wall steps up
// ---------- heights ----------
const GF = 11.5, LOWS = [14.1, 17.1, 20.1, 23.1, 26.1, 29, 32];    // the ground floor's top; floor lines behind the brick box
const POD = 15.1, POD_TOP = 15.8, BRICK = 34.95, SCREEN_LOW = 37.6, FRAME = 37.9, ROOF = 76.2, TOP = 79.4, OLD = 13.9, OLD_ROOF = 13.3;
const FLOORS = [35, 38.1, 41.2, 44.2, 47.2, 50.2, 53.2, 56.2, 59.2, 62.2, 65.2, 68.2, 71.9, ROOF];   // floors 11 to 23, and the roof

const inFrame = ([u, v]) => { const c = Math.cos(TILT), s = Math.sin(TILT); return [CORNER[0] + u * c + v * s, CORNER[1] - u * s + v * c]; };
const shift = (origin) => [(AVENIR_730_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - AVENIR_730_CENTRE[1]) * KZ];
const SITE = [[4.6, -1.5], [4.6, 61.4], [-39.7, 61.4], [-39.7, 16], [-49.6, 7.6], add(APEX, NM, -3), [1.2, -3.2]];
// [W, S, E, N]
export const AVENIR_730_BBOX = (() => {
  const p = SITE.map(inFrame), k = 111320 * Math.cos(AVENIR_730_CENTRE[1] * Math.PI / 180), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
  return [AVENIR_730_CENTRE[0] + Math.min(...xs) / k, AVENIR_730_CENTRE[1] - Math.max(...zs) / KZ, AVENIR_730_CENTRE[0] + Math.max(...xs) / k, AVENIR_730_CENTRE[1] - Math.min(...zs) / KZ].map((v) => +v.toFixed(6));
})();
// The ground the model covers, as one flat closed ring [x0, z0, x1, z1, ..., x0, z0] round origin
export function avenir730Site(origin = AVENIR_730_CENTRE) {
  const [ox, oz] = shift(origin), r = [...SITE, SITE[0]].map(inFrame);
  return [r.flatMap(([x, z]) => [x + ox, z + oz])];
}
// For the map's `replaces`: the OpenStreetMap buildings this model stands for, as flat closed rings round origin
export function avenir730BuildingFootprints(origin = AVENIR_730_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return Object.values(OSM).map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]));
}

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };

// ---------- textures ----------
// Brick: 4 x 4 m a tile, faint courses, patches of tone and a little grime
function brickTexture(THREE, rgb, wear) {
  const c = document.createElement("canvas"); c.width = c.height = 512;
  const g = c.getContext("2d"), css = (k) => `rgb(${rgb.map((v) => Math.round(Math.min(255, v * k))).join(",")})`;
  g.fillStyle = css(1); g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 64; r++) for (let i = 0; i < 20; i++) {
    g.fillStyle = css(1 + (rnd(i, r, 5) - 0.5) * wear); g.fillRect(((i + (r % 2) / 2) * 25.6) % 512, r * 8, 24.6, 7.2);
  }
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${rnd(i, 2) > 0.5 ? "255,235,220" : "10,8,8"},${0.035 * wear * 3})`; g.fillRect(rnd(i, 3) * 440, rnd(i, 4) * 470, 30 + rnd(i, 5) * 70, 14 + rnd(i, 6) * 40); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
// The pool terrace's paving: white, light gray and mid gray slabs, 8 x 8 m a tile
function pavingTexture(THREE) {
  const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d");
  for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const r = rnd(i, j, 9); g.fillStyle = r < 0.2 ? "#a7a9a9" : r < 0.42 ? "#c6c7c4" : "#dedcd6"; g.fillRect(i * 16, j * 16, 16, 16); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.anisotropy = 4; return t;
}

export function buildAvenir730({ THREE, origin = AVENIR_730_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "avenir-730-n-milwaukee";
  const [ox, oz] = shift(origin), [cx, cz] = inFrame([0, 0]);
  root.position.set(cx + ox, 0, cz + oz); root.rotation.y = TILT;

  const mats = {}, bags = {};
  const mat = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...o }); m.name = `avenir-${name}`; mats[name] = m; bags[name] = []; };
  const see = { transparent: true, side: THREE.DoubleSide, depthWrite: false };
  mat("brick", 0xffffff, { map: brickTexture(THREE, [126, 106, 103], 0.2) });
  mat("oldbrick", 0xffffff, { map: brickTexture(THREE, [170, 92, 68], 0.4) });
  mat("oldtrim", 0x945039); mat("stain", 0x84452f);
  mat("black", 0x191c1f); mat("frame", 0x24282b); mat("slab", 0xc9c9c2); mat("roof", 0xe4e4df); mat("roofgray", 0xc9cac6);
  mat("coping", 0xefeee9); mat("paving", 0xffffff, { map: pavingTexture(THREE) }); mat("sedum", 0x6c5d3c); mat("sedum2", 0x7c7449);
  mat("turf", 0x45683a); mat("wood", 0xa35f38); mat("water", 0x5e9fae); mat("walk", 0xbdbab2); mat("soil", 0x55493b);
  mat("unit", 0xdfe0dc); mat("unitdark", 0x5b6063); mat("trunk", 0x64564a); mat("lamp", 0xe8d7a8);

  // ---------- geometry helpers: every triangle goes in its material's bag ----------
  const quad = (m, a, b, c, d, uv) => {                          // a, b, c, d counter-clockwise from outside
    const n = new THREE.Vector3().subVectors(new THREE.Vector3(...b), new THREE.Vector3(...a)).cross(new THREE.Vector3().subVectors(new THREE.Vector3(...d), new THREE.Vector3(...a))).normalize();
    for (const i of [0, 1, 2, 0, 2, 3]) bags[m].push([[a, b, c, d][i], uv[i], n]);
  };
  // A wall from p to q (left to right, seen from outside): s along it, y up, d outward
  const wall = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]];
    return { L, e, n, at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], id: Math.round(p[0] * 31 + p[1] * 17 + q[0] * 7) };
  };
  const face = (m, w, s0, s1, y0, y1, d = 0) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) quad(m, w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1, d), w.at(s0, y1, d), [[s0 / 4, y0 / 4], [s1 / 4, y0 / 4], [s1 / 4, y1 / 4], [s0 / 4, y1 / 4]]); };
  const box = (m, w, s0, s1, y0, y1, d0, d1, skip = "") => {     // skip: faces left out (b back, d bottom, t top, l, r)
    const P = (s, y, d) => w.at(s, y, d), u = (a, b) => [[0, 0], [a / 4, 0], [a / 4, b / 4], [0, b / 4]], H = y1 - y0, S = s1 - s0, D = d1 - d0;
    face(m, w, s0, s1, y0, y1, d1);
    if (!skip.includes("b")) quad(m, P(s1, y0, d0), P(s0, y0, d0), P(s0, y1, d0), P(s1, y1, d0), u(S, H));
    if (!skip.includes("l")) quad(m, P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), u(D, H));
    if (!skip.includes("r")) quad(m, P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), u(D, H));
    if (!skip.includes("t")) quad(m, P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), u(S, D));
    if (!skip.includes("d")) quad(m, P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), u(S, D));
  };
  const flat = (m, pts, y, scale = 8) => {                       // a level polygon, seen from above
    const v = pts.map(([a, b]) => new THREE.Vector2(a, b));
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
      const [a, b, c] = t.map((i) => pts[i]), up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0;
      for (const p of up ? [a, b, c] : [a, c, b]) bags[m].push([[p[0], y, p[1]], [p[0] / scale, p[1] / scale], new THREE.Vector3(0, 1, 0)]);
    }
  };
  const X = wall([0, 0], [1, 0]);                                // free boxes: s is u, d is v
  const block = (m, u0, u1, v0, v1, y0, y1, skip = "d") => box(m, X, u0, u1, y0, y1, v0, v1, skip);

  // ---------- glass: single panes as instances, in front of a black backing ----------
  const panes = [], pale = [], rails = [], posts = [], dentils = [], fans = [], blobs = [];
  const pane = (w, s0, s1, y0, y1, d, color, list = panes) => list.push({ w, s: (s0 + s1) / 2, y: (y0 + y1) / 2, d, W: s1 - s0, H: y1 - y0, color });
  const TEAL = [0x79c0b4, 0x68b0a8, 0x5ba39e, 0x8accc0], MID = [0x24555a, 0x2b656b, 0x204c54, 0x33706f], DARK = [0x183039, 0x1c3842, 0x142932, 0x204048], SKY = [0x1f3f55, 0x274b62, 0x1a374b];
  const BLUE = [[0x82b8c0, 0x70a9b5, 0x639cab, 0x93c4c9], [0x2b5768, 0x336376, 0x254d60, 0x3a6c7c]];   // Carpenter's face reads bluer in the 2025 photo
  const pick = (a, r) => a[Math.floor(r * a.length)];
  /*
   * Calmer glass: each pane is drawn halfway to one deep teal, then takes on a painted reflection (the Development Map
   * takes real shine off every model): a sky that pales with height, with soft clouds.
   */
  const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (m, n) => rnd(i + m, j + n, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };
  const DEEP_TEAL = new THREE.Color(0x3b6a6e), SKY_LOW = new THREE.Color(0x5f8a96), SKY_HIGH = new THREE.Color(0xa9c8d3), CLOUDS = new THREE.Color(0xdbe7e9);
  const calm = (w, s, y, hex) => {
    const cloud = 0.65 * soft(s / 13 + y / 50, y / 12, 201 + w.id) + 0.35 * soft(s / 5, y / 5, 231 + w.id);
    const sky = SKY_LOW.clone().lerp(SKY_HIGH, Math.min(1, y / 76)).lerp(CLOUDS, 0.7 * Math.min(1, Math.max(0, (cloud - 0.5) / 0.25)));
    return new THREE.Color(hex).lerp(DEEP_TEAL, 0.52).lerp(sky, 0.24);
  };
  // One story of the tower's glass: metre-wide panels, some split by transoms, in rooms that are curtained (light) or not (dark)
  const story = (w, s0, s1, y0, y1, row, { light = 0.24, strips = 0.8, blue = false, high = false, d = 0.08 } = {}) => {
    const n = Math.max(1, Math.round((s1 - s0) / 1.02)), W = (s1 - s0) / n, [LITE, HALF] = blue ? BLUE : [TEAL, MID];
    /*
     * As photographed: a light full-height strip about every fourth panel, in line from floor to floor; between them, dark
     * rooms with small framed sashes; some rooms, and now and then a whole floor, with light shades down; a few dark stacks.
     */
    const phase = Math.floor(rnd(w.id, 1) * 4), wash = !high && rnd(w.id, row, 8) < 0.13;
    for (let i = 0; i < n; i++) {
      const col = i + phase + Math.round(s0), bay = Math.floor(col / 4), strip = col % 4 === 0, shut = wash || rnd(w.id + bay, row, 1) < light * 0.6, black = !shut && rnd(w.id + bay, 77) < 0.17;
      const q = rnd(w.id + i, row, 2), k = strip ? rnd(w.id + i, row, 3) * 0.6 : 0.3 + rnd(w.id + i, row, 3) * 0.7;
      const tone = (t) => { const z = rnd(w.id + i, row, 4 + Math.round(t * 9)); return shut ? pick(t < 0.88 ? LITE : HALF, z) : black ? pick(DARK, z) : strip ? pick(t < strips ? LITE : HALF, z) : pick(t < 0.08 ? LITE : t < 0.46 ? HALF : high ? SKY : DARK, z); };
      const a = s0 + i * W + 0.055, b = a + W - 0.11, lo = y0 + 0.16, hi = y1 - 0.12, mid = (hi - lo);
      if (k < 0.42) pane(w, a, b, lo, hi, d, calm(w, (a + b) / 2, (lo + hi) / 2, tone(q)));
      else if (k < 0.7) { const t = lo + mid * 0.27; pane(w, a, b, lo, t - 0.045, d, calm(w, (a + b) / 2, (lo + t - 0.045) / 2, tone(rnd(w.id + i, row, 6)))); pane(w, a, b, t + 0.045, hi, d, calm(w, (a + b) / 2, (t + 0.045 + hi) / 2, tone(q))); }
      else { const t = lo + mid * 0.7; pane(w, a, b, lo, t - 0.045, d, calm(w, (a + b) / 2, (lo + t - 0.045) / 2, tone(q))); pane(w, a, b, t + 0.045, hi, d, calm(w, (a + b) / 2, (t + 0.045 + hi) / 2, tone(rnd(w.id + i, row, 7)))); }
    }
    box("black", w, s0, s1, y0 - 0.11, y0 + 0.13, 0, 0.16, "b"); // the dark line at the floor
  };
  const glassWall = (w, s0, s1, lines, o = {}) => {
    face("black", w, s0, s1, lines[0], lines[lines.length - 1]);
    for (let i = 0; i < lines.length - 1; i++) story(w, s0, s1, lines[i], lines[i + 1], i + Math.round(lines[0]), { ...o, high: lines[i] > 71 });
  };
  // Pale see-through glass between dark posts
  const screen = (w, s0, s1, y0, y1, d, { color = 0xc4dad5, step = 1.02, cap = 0.16 } = {}) => {
    const n = Math.max(1, Math.round((s1 - s0) / step)), W = (s1 - s0) / n;
    for (let i = 0; i < n; i++) pane(w, s0 + i * W + 0.04, s0 + (i + 1) * W - 0.04, y0, y1 - cap, d, color, pale);
    for (let i = 0; i <= n; i++) posts.push([w.at(s0 + i * W, (y0 + y1 - cap) / 2, d), Math.atan2(-w.e[1], w.e[0]), 0.07, y1 - cap - y0, 0.09]);
    if (cap) box("black", w, s0, s1, y1 - cap, y1, d - 0.12, d + 0.12);
  };
  const rail = (w, s0, s1, y, d, h = 1.05) => {
    pane(w, s0, s1, y + 0.08, y + h - 0.05, d, 0xffffff, rails);
    box("frame", w, s0, s1, y + h - 0.05, y + h, d - 0.03, d + 0.03);
    const n = Math.max(1, Math.round((s1 - s0) / 1.6)); for (let i = 0; i <= n; i++) posts.push([w.at(s0 + (s1 - s0) * i / n, y + h / 2, d), Math.atan2(-w.e[1], w.e[0]), 0.05, h, 0.05]);
  };
  // A balcony: a pale slab with a glass rail on its open sides
  const balcony = (w, s0, s1, y, depth, d0 = 0.1) => {
    box("slab", w, s0, s1, y - 0.16, y + 0.06, d0, d0 + depth, "b");
    rail(w, s0 + 0.06, s1 - 0.06, y + 0.06, d0 + depth - 0.07);
    for (const s of [s0 + 0.06, s1 - 0.06]) { const a = w.at(s, 0, d0 + 0.1), b = w.at(s, 0, d0 + depth - 0.1), side = wall([a[0], a[2]], [b[0], b[2]]); rail(side, 0, side.L, y + 0.06, 0); }
  };
  // A brick wall with openings: rows of {y0, y1, cols: [[s0, s1], ...]}, windows set back in real reveals
  const DEEP = 0.24;
  const punched = (m, w, s0, s1, y0, y1, rows, { d = 0, arch = false, lit = 0.3, glaze = true, old = false } = {}) => {
    let y = y0;
    for (const [ri, r] of rows.entries()) {
      face(m, w, s0, s1, y, r.y0, d);
      let s = s0;
      for (const [ci, [a, b]] of r.cols.entries()) {
        face(m, w, s, a, r.y0, r.y1, d); s = b;
        const P = (S, Y, D) => w.at(S, Y, d - D), z = [[0, 0], [0.06, 0], [0.06, 0.5], [0, 0.5]];
        quad(m, P(a, r.y0, 0), P(a, r.y0, DEEP), P(a, r.y1, DEEP), P(a, r.y1, 0), z); quad(m, P(b, r.y0, DEEP), P(b, r.y0, 0), P(b, r.y1, 0), P(b, r.y1, DEEP), z);
        quad(old ? "oldtrim" : "frame", P(a, r.y0, 0), P(b, r.y0, 0), P(b, r.y0, DEEP), P(a, r.y0, DEEP), z); quad(m, P(a, r.y1, DEEP), P(b, r.y1, DEEP), P(b, r.y1, 0), P(a, r.y1, 0), z);
        face("black", w, a, b, r.y0, r.y1, d - DEEP);
        if (arch) {                                              // the arch's shoulders, two brick corners just behind the face
          const c = (b - a) * 0.3, D = 0.03, e = [[0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1]];
          quad(m, P(a, r.y1 - 0.24, D), P(a + c * 0.4, r.y1 - 0.12, D), P(a + c, r.y1, D), P(a, r.y1, D), e); quad(m, P(b, r.y1, D), P(b - c, r.y1, D), P(b - c * 0.4, r.y1 - 0.12, D), P(b, r.y1 - 0.24, D), e);
          box("oldtrim", w, a - 0.12, b + 0.12, r.y0 - 0.16, r.y0, d, d + 0.08, "b");
        }
        if (r.kind === "louver") { const n = 9, h = (r.y1 - r.y0) / n; for (let i = 0; i < n; i++) box("frame", w, a, b, r.y0 + i * h + 0.05, r.y0 + (i + 0.62) * h, d - DEEP, d - 0.08, "blr"); continue; }
        if (!glaze) continue;
        const k = Math.max(1, Math.round((b - a) / (r.kind === "shop" ? 1.7 : 0.95))), W = (b - a) / k, t = rnd(w.id + ci, ri, 3), lights = r.kind === "shop" ? [0, 0.42, 0.72, 1] : r.kind === "door" ? [0, 0.28, 0.52, 0.76, 1] : old ? [0, 0.5, 1] : [0, 0.34, 1];
        for (let i = 0; i < k; i++) for (let j = 0; j < lights.length - 1; j++) {
          const q = rnd(w.id + ci * 5 + i, ri, j + 5), H = r.y1 - r.y0;
          const color = r.kind === "shop" ? pick([0x35474d, 0x2a3a41, 0x465a5e, 0x6d7a72], q) : r.kind === "door" ? pick([0x2e3a3e, 0x38474b, 0x26343a], q) : old ? pick([0x2b3336, 0x353e40, 0x4b5552, 0x232a2e], q) : t < lit ? pick(TEAL, q) : pick([0x1c2f37, 0x263d46, 0x31505a, 0x182830], q);
          pane(w, a + i * W + 0.05, a + (i + 1) * W - 0.05, r.y0 + H * lights[j] + 0.05, r.y0 + H * lights[j + 1] - 0.04, d - DEEP + 0.07, color);
        }
      }
      face(m, w, s, s1, r.y0, r.y1, d); y = r.y1;
    }
    face(m, w, s0, s1, y, y1, d);
  };
  const cols = (list) => list.map(([c, w]) => [c - w / 2, c + w / 2]);

  // ---------- the tower ----------
  const east = wall([0, TS], [0, 0]), south = wall([-17.4, TS], [0, TS]), west = wall(TC, [-17.4, TS]), sw = wall(TW, TC);
  // (left to right from outside: Milwaukee runs from the Carpenter corner to the north point, and so on)
  const milR = wall([0, 0], TN), swR = sw, nwR = wall(TN, TW);
  const BM = 14, SLOT = milR.L - BM, SG = 7.3;                   // brick on Milwaukee; glass left of the brick on the southwest
  const low = LOWS, full = [GF, ...low, ...FLOORS], fromPod = [POD, ...low.slice(1), ...FLOORS];
  glassWall(milR, 0, BM - 0.04, FLOORS, { light: 0.16, strips: 0.55 }); glassWall(milR, BM, milR.L, full, { light: 0.16, strips: 0.55 });
  glassWall(east, 0, TS, FLOORS, { light: 0.3, blue: true });
  glassWall(south, 0, 17.4, FLOORS, { light: 0.06, strips: 0.35 });
  glassWall(west, 0, west.L, FLOORS, { light: 0.32 });
  glassWall(swR, 0, SG - 0.03, fromPod, { light: 0.42 }); glassWall(swR, SG + 0.04, swR.L, FLOORS, { light: 0.26 });
  glassWall(nwR, 0, 7.6, full, { light: 0.12 }); glassWall(nwR, 7.6, nwR.L, fromPod, { light: 0.36 });
  // dark uprights that divide the faces into bays
  for (const [w, list, y0] of [[milR, [0.12, 5.1, 9.2], BRICK], [milR, [BM + 0.1, 18.4, 23.4, milR.L - 0.12], GF], [east, [0.12, 5.1, 9.2, 13.3], BRICK], [south, [8.7], BRICK], [west, [0.1], BRICK], [swR, [0.12, SG - 0.14], POD], [swR, [12.1, 16.2, swR.L - 0.1], BRICK], [nwR, [0.12, 4.75], GF], [nwR, [7.62], GF], [nwR, [nwR.L - 0.12], POD]])
    for (const s of list) box("black", w, s - 0.11, s + 0.11, y0, w === south ? ROOF - 0.12 : TOP - 0.16, 0, 0.2, "bd");
  // the glass screen round the roof, on every face but the south, and the fins that run past the walls beside the balconies
  for (const w of [milR, east, west, swR, nwR]) screen(w, 0.06, w.L - 0.06, ROOF + 0.12, TOP, 0.06);
  const fin = (w, s0, s1, lines, color) => {
    for (let i = 0; i < lines.length - 1; i++) { screen(w, s0, s1, lines[i] + 0.1, lines[i + 1] - 0.1, 0, { color, cap: 0, step: 1.3 }); box("black", w, s0, s1, lines[i] - 0.1, lines[i] + 0.1, -0.09, 0.09); }
    box("black", w, s0, s1, TOP - 0.16, TOP, -0.12, 0.12);
  };
  const high = [...FLOORS.slice(2), TOP - 0.06], FIN = 2.6;
  fin(wall([0, TS + FIN], [0, TS + 0.04]), 0, FIN - 0.04, high, 0xc3dcd9); fin(wall([-17.4, TS + 0.04], [-17.4, TS + FIN]), 0, FIN - 0.04, high, 0xc3dcd9);
  fin(wall(add(TN, EM, -0.04), add(TN, EM, -FIN)), 0, FIN - 0.04, [...full.slice(2), TOP - 0.06], 0xc3dcd9);
  // balconies: two stacks of eleven on the south face, one of nineteen on the northwest
  for (let i = 2; i < 13; i++) { balcony(south, 0.2, 5.1, FLOORS[i], 2.35, 0.18); balcony(south, 12.3, 17.2, FLOORS[i], 2.35, 0.18); }
  for (const y of full.slice(2, -1)) balcony(nwR, 0.2, 4.5, y, 2.35, 0.26);

  // ---------- the tower's roof ----------
  flat("roof", [TN, [0, 0], [0, TS], [-17.4, TS], TC, TW], ROOF + 0.1);
  box("coping", south, 0.14, 17.26, ROOF - 0.1, ROOF + 0.32, -0.3, 0.1);
  const at = (s, t) => add(add(TN, EM, s), NM, t);               // along Milwaukee and into the roof
  {
    // the raised plant roof behind the southwest screen, white on top with dark sides
    const inner = [at(0.4, 9.6), at(24.2, 9.6)], ring = [inner[0], inner[1], [inner[1][0], 13.2], [-17.0, 13.2], [-17.0, TC[1] - 0.1], at(0.4, 17.9)], y = TOP - 0.35;
    flat("roof", ring, y);
    for (let i = 0; i < ring.length; i++) { const w = wall(ring[(i + 1) % ring.length], ring[i]); face("frame", w, 0, w.L, ROOF + 0.1, y); }
    const put = (m, s0, s1, t0, t1, y0, y1, k = "d") => box(m, wallT, s0, s1, y0, y1, t0, t1, k), wallT = wall(at(0, 0), at(28, 0));
    put("black", 11.2, 18.2, 10.6, 14.4, y, 81.3); put("coping", 11, 18.4, 10.4, 14.6, 81.3, 81.52, "");
    for (let i = 0; i < 7; i++) put("unit", 4 + i * 1.5, 4.5 + i * 1.5, 15.6, 16.1, y, y + 1.1);
    for (const s of [3.4, 7]) {                                  // two cooling towers with round fans
      put("unit", s, s + 3.1, 3.2, 6.6, ROOF + 0.7, ROOF + 3.4); put("unitdark", s + 0.2, s + 2.9, 3.4, 6.4, ROOF + 0.1, ROOF + 0.7);
      const [a, b] = at(s + 1.55, 4.9); fans.push([a, ROOF + 3.48, b, 1.25]);
    }
    put("unit", 12.6, 19.8, 4.2, 7.6, ROOF + 0.1, ROOF + 2.5); put("roofgray", 12.6, 14.6, 7.6, 9.2, ROOF + 0.1, ROOF + 1.9);
    for (let i = 0; i < 4; i++) { const [a, b] = at(13.8 + i * 1.6, 5.9); fans.push([a, ROOF + 2.6, b, 0.6]); }
    put("unit", 22.4, 24.6, 3.4, 5.4, ROOF + 0.1, ROOF + 1.5); put("unitdark", 9.8, 11.2, 7.4, 8.8, ROOF + 0.1, ROOF + 1.2);
    for (const [u, v] of [[-13.5, 15.2], [-9, 16.4], [-4, 11], [-3, 15.6]]) block("unit", u, u + 0.8, v, v + 0.8, ROOF + 0.1, ROOF + 0.8);
    put("roofgray", 1.5, 26, 1.2, 1.9, ROOF + 0.1, ROOF + 0.16);   // walkway pads
  }

  // ---------- the brick box, seven rows ----------
  const PR = 0.35, off = (p, n, d) => add(p, n, d), nMil = [-NM[0], -NM[1]];
  const DROP = [1.1, 0.5, 0, 0, 0, 0, 0];                      // the two lowest rows sit a little lower
  const rows = (c, from = 0, to = 7) => { const r = []; for (let k = from; k < to; k++) r.push({ y0: LOWS[k] + 0.6 - DROP[k], y1: LOWS[k] + 2.5 - DROP[k], cols: c }); return r; };
  const cornerOut = [PR, PR * (1 - nMil[0]) / nMil[1]];          // where the two faces, both PR proud, meet
  const bE = wall([PR, BS], cornerOut), bMend = off(add([0, 0], EM, -BM), nMil, PR), bM = wall(cornerOut, bMend);
  // Carpenter, left (south) to right: counted on the March 2026 aerial
  punched("brick", bE, 0, bE.L, GF, BRICK, rows(cols([[2.2, 1.75], [4.7, 1.75], [6.6, 0.62], [9.2, 1.75], [11.1, 0.62], [13.1, 0.62], [15.0, 1.75], [17.4, 1.75], [20.7, 1.75], [22.5, 0.62], [24.4, 1.75], [28.1, 2.3]])), { lit: 0.22 });
  for (const s of [0.5, 7.7, 12.1, 19.05, 26.1]) box("brick", bE, s - 0.36, s + 0.36, GF + 0.12, BRICK, 0, 0.16, "bd");
  punched("brick", bM, 0, bM.L, GF, BRICK, rows(cols([[2.0, 2.3], [4.6, 1.0], [6.9, 1.75], [9.4, 1.75], [12.0, 1.75]])), { lit: 0.22 });
  for (const s of [0.42, 5.75, 10.7]) box("brick", bM, s - 0.34, s + 0.34, GF + 0.12, BRICK, 0, 0.16, "bd");
  { const p = add([0, 0], EM, -BM), w = wall(bMend, p); face("brick", w, 0, w.L, GF, BRICK); }
  // west and southwest, over the terrace: five rows and a taller one with doors at the bottom
  const PW = 0.25, wI = [-17.4 - PW, TC[1] + 0.12], bW = wall(wI, [-17.4 - PW, BS]), bSs = add(add(TW, EM, SG), NM, PW), bSW = wall(bSs, wI);
  const upper = (c) => rows(c, 2, 7), door = (c, h = 18.2) => ({ y0: POD + 0.12, y1: h, cols: c, kind: "door" });
  punched("brick", bW, 0, bW.L, POD, BRICK, [door(cols([[1.6, 1.0], [5.6, 2.0], [10.4, 1.4], [16.3, 4.4]])), ...upper(cols([[1.5, 0.95], [3.7, 0.95], [5.9, 0.95], [8.9, 1.5], [11.5, 1.5], [15.0, 1.9], [18.2, 1.9]]))], { lit: 0.34 });
  punched("brick", bSW, 0, bSW.L, POD, BRICK, [door(cols([[1.6, 1.0], [4.7, 3.0], [9.6, 4.3]])), ...upper(cols([[2.0, 2.0], [4.9, 2.0], [7.7, 1.0], [9.6, 1.0], [11.5, 1.0]]))], { lit: 0.34 });
  { const w = wall(add(TW, EM, SG), bSs); face("brick", w, 0, w.L, POD, BRICK); }
  // dark cap on the brick, and the glass screen that closes the roof terrace
  for (const w of [bE, bM, bW, bSW]) box("black", w, 0, w.L, BRICK, BRICK + 0.3, -PR - 0.02, 0.2);
  screen(wall([0.1, BS], [0.1, TS + 0.3]), 0, BS - TS - 0.3, BRICK + 0.3, SCREEN_LOW, 0, { color: 0x9fb9ba });
  screen(wall([-17.5, TS + 0.3], [-17.5, BS]), 0, BS - TS - 0.3, BRICK + 0.3, SCREEN_LOW, 0, { color: 0x7f9a9e });
  // the south end: glass, five pairs of balconies, and the brick frame standing free beyond it
  const bS = wall([-17.4 - PW, BS], [PR, BS]), SW18 = bS.L;
  glassWall(bS, 0, SW18, [OLD_ROOF, ...low.slice(1), BRICK - 0.45], { light: 0.06, strips: 0.3 });
  box("slab", bS, 0.95, SW18 - 0.95, BRICK - 0.45, BRICK + 0.03, -0.3, 1.3); rail(bS, 0.95, SW18 - 0.95, BRICK + 0.03, 1.2);
  for (const y of low.slice(2)) { balcony(bS, 1.0, 5.9, y, 2.2, 0.18); balcony(bS, SW18 - 5.9, SW18 - 1.0, y, 2.2, 0.18); }
  const FD = FS - BS;
  for (const s of [0, SW18 - 0.85]) {
    box("brick", bS, s, s + 0.85, OLD_ROOF, FRAME, FD - 0.95, FD, "d");                               // the outer pier
    box("brick", bS, s + 0.02, s + 0.83, BRICK + 0.3, FRAME - 0.02, -0.02, 0.5, "d");                 // the inner one, above the wall
    for (const y of [...low.slice(1), BRICK - 0.2]) box("brick", bS, s + 0.05, s + 0.8, y - 0.3, y + 0.25, 0, FD - 0.95, "b");
    box("brick", bS, s + 0.03, s + 0.82, FRAME - 0.6, FRAME - 0.03, 0.5, FD - 0.95, "lr");
  }
  for (const d of [0.05, FD - 0.75]) box("black", bS, 0.85, SW18 - 0.85, FRAME - 0.5, FRAME - 0.08, d, d + 0.35, "lr");
  // the terrace on the eleventh floor
  flat("paving", [[-17.6, TS + 0.05], [0.3, TS + 0.05], [0.3, BS + 0.2], [-17.6, BS + 0.2]], BRICK + 0.06);
  for (const [a, b, c, d] of [[-16.6, -11.6, 20.4, 23.4], [-16.6, -11.6, 25, 28.6], [-9.8, -4.8, 26.2, 28.8], [-3.4, -1, 20, 25.4]]) { block("frame", a, b, c, d, BRICK + 0.06, BRICK + 0.42); flat("sedum2", [[a + 0.12, c + 0.12], [b - 0.12, c + 0.12], [b - 0.12, d - 0.12], [a + 0.12, d - 0.12]], BRICK + 0.46); }
  for (const [a, c] of [[-9.6, 21], [-7.2, 21], [-9.6, 23.4], [-7.2, 23.4]]) { block("unit", a, a + 1.7, c, c + 0.75, BRICK + 0.06, BRICK + 0.5); block("unitdark", a + 0.1, a + 1.6, c + 0.55, c + 0.73, BRICK + 0.5, BRICK + 0.85); }

  // ---------- the tall ground floor on Milwaukee and Carpenter ----------
  const PB = 0.6, gc = [PB, PB * (1 - nMil[0]) / nMil[1]], gE = wall([PB, ON], gc), gMend = off(APEX, nMil, PB), gM = wall(gc, gMend);
  const shop = (c, y1 = 9.4) => [{ y0: 0.45, y1, cols: c, kind: "shop" }];
  punched("brick", gE, 6.4, gE.L, 0, GF, shop([[7.4, 9.7], [11.6, 16.6], [18.4, 23.6], [25.4, gE.L - 0.9]]));
  punched("brick", gE, 0, 6.4, 0, GF, [2.0, 5.0, 8.0].map((y) => ({ y0: y - 1.5, y1: y + 0.9, cols: [[1.0, 5.6]], kind: "louver" })));
  const gl = gM.L; punched("brick", gM, 0, gl, 0, GF, shop([[0.9, 5.2], [6.9, 11.6], [13.3, 18.0], [19.7, 24.4], [26.1, gl - 1.1]]));
  for (const w of [gE, gM]) { box("black", w, 0, w.L, GF - 0.3, GF + 0.04, 0, 0.32, "b"); box("frame", w, 0, w.L, 0, 0.4, 0, 0.06, "b"); }
  for (const [w, list] of [[gE, [[11.6, 16.6], [18.4, 23.6]]], [gM, [[6.9, 11.6], [13.3, 18], [19.7, 24.4]]]]) for (const [a, b] of list) box("black", w, a, b, 3.55, 3.8, -0.1, 1.05);   // shop awnings
  box("coping", gE, 25.2, gE.L - 0.3, 3.6, 3.95, 0, 2.1, "b"); box("black", gE, 26.4, 29, 0.1, 3, -0.16, 0.12, "bd");   // the lobby's canopy and doors
  for (const [w, s] of [[gE, 6.8], [gE, 10.6], [gE, 17.5], [gE, 24.5], [gM, 6.05], [gM, 12.45], [gM, 18.85], [gM, 25.25]]) box("lamp", w, s - 0.11, s + 0.11, 4.3, 4.85, 0, 0.16, "b");
  for (const [u, y0, y1] of [[PB, 0, GF], [PR, GF, OLD_ROOF]]) { const w = wall([0, ON], [u, ON]); face("brick", w, 0, u, y0, y1); }   // the step where it meets the old building
  // its ledge: the strips between the base and the walls that stand on it
  for (const [w, d] of [[bE, 0.25], [bM, 0.25]]) quad("roofgray", w.at(0, GF + 0.07, 0), w.at(0, GF + 0.07, d), w.at(w.L, GF + 0.07, d), w.at(w.L, GF + 0.07, 0), [[0, 0], [0, 1], [1, 1], [1, 0]].reverse());
  flat("roofgray", [gMend, off(add([0, 0], EM, -BM), nMil, PB), add([0, 0], EM, -BM), TN, add(TN, NM, STEP), LOW], GF + 0.09);
  const milGl = wall(add([0, 0], EM, -BM - 0.3), add(APEX, EM, 0.2)); rail(milGl, SLOT, milGl.L, GF + 0.09, 0.4);

  // ---------- the parking podium and its party wall ----------
  const party = wall(APEX, LW), pH = STEP;              // the northwest side, against the neighbor
  face("brick", party, pH, party.L, 0, POD); face("brick", party, 0, pH, 0, GF + 0.09);
  { const w = wall(gMend, APEX); face("brick", w, 0, w.L, 0, GF + 0.09); }
  { const r = wall(add(TN, NM, STEP), LOW); face("brick", r, 0, r.L - 0.3, GF + 0.09, POD); box("brick", r, 0.3, r.L - 0.3, POD, POD_TOP, -0.3, 0, "d"); }
  const dia = wall(LW, BEND), abe = wall([OW, BEND[1]], [OW, ON]);
  const three = (c) => [5.1, 8.35, 11.6].map((y) => ({ y0: y, y1: y + 1.75, cols: c }));
  punched("brick", dia, 0, dia.L, 0, POD, [{ y0: 0.05, y1: 4, cols: [[1.9, 5.0], [6.0, 11.0]], kind: "door" }, ...three(cols([[2.5, 1.5], [6.6, 1.15], [8.2, 1.15], [9.8, 1.15], [12.4, 1.15]]))], { lit: 0 });
  punched("brick", abe, 0, abe.L, 0, POD, [{ y0: 0.05, y1: 4, cols: [[1.0, 3.6], [7.4, 13.6]], kind: "door" }, ...three(cols([[1.6, 1.1], [3.5, 1.1], [5.4, 1.1], [8.6, 1.1], [10.9, 1.1], [13.2, 1.1]]))], { lit: 0 });
  box("frame", party, pH, party.L - 0.36, POD, POD_TOP + 1.2, -0.3, 0, "d");
  box("brick", dia, 0, dia.L - 0.1, POD, POD_TOP, -0.3, 0, "d"); box("brick", abe, 0, abe.L, POD, POD_TOP, -0.3, 0, "d");
  for (const w of [dia, abe]) box("frame", w, 0, w.L, POD_TOP, POD_TOP + 0.1, -0.36, 0.06, "d");
  flat("paving", [LW, LOW, add(TN, NM, STEP), TW, TC, [-17.4, ON], [OW, ON], BEND], POD + 0.04);
  { const S = wall([OW, ON], [-17.4 - PW, ON]); face("brick", S, 0, S.L, OLD_ROOF, POD + 0.04); box("frame", S, 0.4, S.L - 0.04, POD + 0.04, POD + 0.3, -0.2, 0.03, "d"); rail(S, 0, S.L, POD + 0.3, -0.1); }
  // the pool terrace: pool in a white surround, wood screens, trellis, turf, planters
  block("coping", -30.4, -20.4, 21.6, 28.7, POD + 0.04, POD + 0.5); flat("water", [[-29.2, 23.4], [-21.8, 23.4], [-21.8, 27.7], [-29.2, 27.7]], POD + 0.54);
  block("black", -29.4, -21.6, 23.2, 27.9, POD + 0.2, POD + 0.52, "dt"); block("coping", -26.2, -23.2, 22.0, 22.9, POD + 0.5, POD + 0.56);
  block("wood", -22.6, -22.3, 16.2, 20.6, POD + 0.04, POD + 2.1); block("wood", -21.4, -19.4, 21.0, 21.4, POD + 0.04, POD + 0.9);
  block("coping", -28.2, -23.4, 17.0, 20.0, POD + 0.04, POD + 0.5); flat("water", [[-27.6, 17.6], [-24, 17.6], [-24, 19.4], [-27.6, 19.4]], POD + 0.54);
  for (let i = 0; i < 6; i++) { const v = 16.8 + i * 2.5; for (const u of [-35.4, -32.8]) block("frame", u, u + 0.16, v, v + 0.16, POD + 0.04, POD + 2.75); block("frame", -35.7, -32.3, v, v + 0.16, POD + 2.78, POD + 2.95, ""); }
  for (const u of [-35.4, -32.8]) block("frame", u, u + 0.16, 16.8, 29.5, POD + 2.6, POD + 2.77, "");
  for (let i = 0; i < 4; i++) { const v = 18.2 + i * 2.6; block("unit", -34.6, -33, v, v + 0.7, POD + 0.04, POD + 0.42); }
  const D = (m, s0, s1, d0, d1, y0, y1) => box(m, dia, s0, s1, y0, y1, d0, d1, "d");
  D("roofgray", 3.4, 12.2, -9.2, -1.2, POD + 0.04, POD + 0.2); D("turf", 3.7, 11.9, -4.9, -1.5, POD + 0.2, POD + 0.26); D("turf", 3.7, 11.9, -8.9, -5.6, POD + 0.2, POD + 0.26);
  D("frame", 0.6, 3.0, -9, -1.2, POD + 2.55, POD + 2.8); for (const s of [0.7, 2.8]) for (const d of [-8.9, -5.2, -1.5]) D("frame", s, s + 0.14, d, d + 0.14, POD + 0.04, POD + 2.55);
  D("frame", 1.0, 2.6, -14.8, -10.2, POD + 0.04, POD + 0.6); D("sedum2", 1.15, 2.45, -14.6, -10.4, POD + 0.6, POD + 0.66); D("frame", 1.0, 2.6, -21, -16, POD + 0.04, POD + 0.6); D("sedum2", 1.15, 2.45, -20.8, -16.2, POD + 0.6, POD + 0.66);
  D("wood", 8.5, 9.1, -16.2, -12.4, POD + 0.04, POD + 0.8); D("frame", 9.1, 9.9, -16.2, -12.4, POD + 0.04, POD + 0.5);

  // ---------- the old brick building ----------
  const oW = wall([OW, ON], [OW, OS]), oS = wall([OW, OS], [0, OS]), oE = wall([0, OS], [0, ON]);
  const spread = (n, a, b, w) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1)).map((c) => [c - w / 2, c + w / 2]);
  const win = [[2.15, 4.35], [5.75, 7.95], [9.35, 11.6]], levels = (c, base) => [{ y0: 0.35, y1: 1.2, cols: base }, ...win.map(([y0, y1]) => ({ y0, y1, cols: c }))];
  const wc = spread(11, 1.6, 21.6, 1.12).concat([[24.7, 25.8]]);
  punched("oldbrick", oW, 0, oW.L, 0, OLD, levels(wc, spread(11, 1.6, 21.6, 1.05)), { arch: true, old: true });
  const sc = [...spread(5, 1.9, 13.4, 1.15), [16.6, 17.7], ...spread(6, 21, 34.4, 1.15)];
  punched("oldbrick", oS, 0, oS.L, 0, OLD, levels(sc, [...spread(4, 1.9, 10.5, 1.05), ...spread(6, 21, 34.4, 1.05)]), { arch: true, old: true });
  const pairs = Array.from({ length: 8 }, (_, i) => [1.35 + i * 3.35, 3.65 + i * 3.35]);
  punched("oldbrick", oE, 0, oE.L, 0, OLD, levels(pairs, pairs.slice(0, 7)), { old: true });
  for (const w of [oW, oS, oE]) {
    for (const [y, h, d] of [[1.45, 0.2, 0.1], [5.1, 0.16, 0.08], [8.7, 0.16, 0.08], [12.15, 0.22, 0.14], [12.6, 0.14, 0.22]]) box("oldtrim", w, 0, w.L, y, y + h, 0, d, "b");
    const n = Math.round(w.L / 0.75); for (let i = 0; i < n; i++) dentils.push([w.at((i + 0.5) * w.L / n, 12.49, 0.1), Math.atan2(-w.e[1], w.e[0]), 0.3, 0.2, 0.2]);
    for (let i = 0; i < 5; i++) { const s = 1.8 + rnd(w.id, i, 1) * (w.L - 5); face("stain", w, s, s + 0.1 + rnd(w.id, i, 2) * 0.16, 12.9, OLD - 0.02, 0.03); }   // water marks under the coping
    box("coping", w, 0, w.L, OLD, OLD + 0.14, -0.42, 0.1);
  }
  const inn = [[OW + 0.4, ON], [OW + 0.4, OS - 0.4], [-0.4, OS - 0.4], [-0.4, ON]];
  flat("roof", [[OW, ON], [OW, OS], [0, OS], [0, ON]], OLD_ROOF);
  for (let i = 0; i < 3; i++) { const w = wall(inn[i + 1], inn[i]); face("roof", w, 0, w.L, OLD_ROOF, OLD); }
  for (const [a, b, c, d] of [[-34.6, -25.6, 34.6, 54.2], [-12.4, -2, 35.6, 54.2]]) {   // the two green beds, with their pale paths
    block("coping", a - 0.18, b + 0.18, c - 0.18, d + 0.18, OLD_ROOF, OLD_ROOF + 0.14); flat("sedum", [[a, c], [b, c], [b, d], [a, d]], OLD_ROOF + 0.18);
    for (let i = 0; i < 10; i++) { const u = a + 0.4 + rnd(i, 1, 6) * (b - a - 3), v = c + 0.4 + rnd(i, 2, 6) * (d - c - 4), W = 1.2 + rnd(i, 3, 6) * 1.4, H = 1.4 + rnd(i, 4, 6) * 2; blobs.push([u + W / 2, OLD_ROOF + 0.17, v + H / 2, W * 0.8, H * 0.8, i]); }
    block("roofgray", a + 3, a + 3.25, c, d - 5, OLD_ROOF + 0.18, OLD_ROOF + 0.24); block("roofgray", a + 3.25, b, d - 5.2, d - 5, OLD_ROOF + 0.18, OLD_ROOF + 0.24);
  }
  for (const u of [-23.4, -17.4]) {                              // the two large white rooftop units
    block("unitdark", u + 0.2, u + 2.6, 39.4, 46.4, OLD_ROOF, OLD_ROOF + 0.35, "d"); block("unit", u, u + 2.8, 39.2, 45.4, OLD_ROOF + 0.35, OLD_ROOF + 2.3, ""); block("unit", u + 0.3, u + 2.5, 45.4, 47, OLD_ROOF + 0.5, OLD_ROOF + 1.6, "");
    for (let i = 0; i < 3; i++) for (const k of [0.75, 2.05]) fans.push([u + k, OLD_ROOF + 2.38, 40.4 + i * 1.5, 0.52]);
  }
  for (const [u, v] of [[-24, 50.4], [-17, 50.4]]) block("unit", u, u + 2.4, v, v + 2.6, OLD_ROOF, OLD_ROOF + 1);
  block("black", -21.8, -16.2, ON + 0.05, ON + 3.2, OLD_ROOF, OLD_ROOF + 2.4); flat("walk", [[-21.6, ON + 0.2], [-16.4, ON + 0.2], [-16.4, ON + 3], [-21.6, ON + 3]], OLD_ROOF + 2.45);
  // Huron's entrance: a dark box with a pale canopy
  box("black", oS, 14.8, 19.6, 0, 3.6, 0, 1.5, "b"); box("coping", oS, 14.2, 20.2, 3.6, 3.95, 0, 2.6, "b"); for (const s of [15.2, 16.75, 18.3]) pane(oS, s, s + 1.2, 0.2, 3.2, 1.56, 0x3a4a4f);

  // ---------- sidewalks, planters, street trees ----------
  const WALK = 0.1;
  flat("walk", [[-0.02, OS + 4], [4.2, OS + 4], [4.2, -0.6], [1.2, -2.4], add(gMend, nMil, 2.1), gMend, gc, [PB, ON], [0, ON], [0, OS]], WALK, 4);
  flat("walk", [[OW, OS], [0, OS], [0, OS + 4], [OW - 3, OS + 4], [OW - 3, BEND[1] + 1], add(add(LW, NM, 2.4), EM, -0), LW, BEND, [OW, ON]], WALK, 4);
  const trees = [];
  for (let i = 0; i < 5; i++) trees.push([3.1, 11 + i * 7.6, 0]);
  for (let i = 0; i < 3; i++) trees.push([OW - 1.9, 34.5 + i * 7.6, 0]);
  for (const u of [-34, -27.4, -13.4, -5.8]) trees.push([u, OS + 2.9, 1]);
  for (const [u, v, along] of trees) { const a = along ? 2.4 : 0.75, b = along ? 0.75 : 2.4; block("coping", u - a, u + a, v - b, v + b, 0, 0.28); flat("soil", [[u - a + 0.1, v - b + 0.1], [u + a - 0.1, v - b + 0.1], [u + a - 0.1, v + b - 0.1], [u - a + 0.1, v + b - 0.1]], 0.32); }
  for (let i = 0; i < 4; i++) block("frame", 2.4, 3.4, 50.4 + i * 0.95, 50.46 + i * 0.95, WALK, 0.95);   // bike racks

  // ---------- put it together ----------
  for (const [name, bag] of Object.entries(bags)) {
    if (!bag.length) continue;
    const g = new THREE.BufferGeometry(), p = new Float32Array(bag.length * 3), n = new Float32Array(bag.length * 3), t = new Float32Array(bag.length * 2);
    bag.forEach(([a, uv, m], i) => { p.set(a, i * 3); n.set([m.x, m.y, m.z], i * 3); t.set(uv, i * 2); });
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); g.setAttribute("uv", new THREE.BufferAttribute(t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = `avenir-${name}`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  const instances = (name, geo, m, list, place, tint) => {
    if (!list.length) return;
    const mesh = new THREE.InstancedMesh(geo, m, list.length); mesh.name = name;
    list.forEach((o, i) => { const [pos, turn, size] = place(o, i); mesh.setMatrixAt(i, M.compose(new THREE.Vector3(...pos), Q.setFromAxisAngle(UP, turn), new THREE.Vector3(...size))); if (tint) mesh.setColorAt(i, col.set(tint(o, i))); });
    mesh.castShadow = name !== "avenir-panes" && !m.transparent; mesh.receiveShadow = true; mesh.computeBoundingSphere?.(); root.add(mesh);
  };
  const glass = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o }); m.name = `avenir-${name}`; return m; };
  const onWall = (o) => [o.w.at(o.s, o.y, o.d), Math.atan2(-o.w.e[1], o.w.e[0]), [o.W, o.H, 1]], sheet = new THREE.PlaneGeometry(1, 1), cube = new THREE.BoxGeometry(1, 1, 1);
  instances("avenir-panes", sheet, glass("panes", 0xffffff), panes, onWall, (o) => o.color);
  instances("avenir-screen", sheet, glass("screen", 0xffffff, { ...see, opacity: 0.72 }), pale, onWall, (o) => o.color);
  instances("avenir-rails", sheet, glass("rails", 0x8ba5a2, { ...see, opacity: 0.4 }), rails, onWall);
  instances("avenir-posts", cube, mats.frame, posts, ([p, r, a, b, c]) => [p, r, [a, b, c]]);
  instances("avenir-dentils", cube, mats.oldtrim, dentils, ([p, r, a, b, c]) => [p, r, [a, b, c]]);
  instances("avenir-fans", new THREE.CylinderGeometry(1, 1, 0.24, 14), mats.unitdark, fans, ([x, y, z, r]) => [[x, y, z], 0, [r, 1, r]]);
  instances("avenir-sedum", new THREE.CylinderGeometry(0.5, 0.5, 0.06, 9), mats.sedum2, blobs, ([x, y, z, a, b, i]) => [[x, y, z], i, [a, 1, b]]);
  instances("avenir-trunks", new THREE.CylinderGeometry(0.09, 0.14, 1, 6), mats.trunk, trees, ([u, v]) => [[u, 1.6, v], 0, [1, 3, 1]]);
  const crown = new THREE.IcosahedronGeometry(1, 1), leaf = glass("leaf", 0xffffff), tufts = [];
  trees.forEach(([u, v], i) => { for (let k = 0; k < 4; k++) { const a = k * 1.7 + i, r = k ? 1.05 : 0, s = (k ? 0.95 : 1.4) * (0.85 + 0.3 * rnd(i, k)); tufts.push([u + Math.cos(a) * r, 3.9 + (k ? rnd(i, k, 2) * 0.9 : 0.6), v + Math.sin(a) * r, s, i * 4 + k]); } });
  instances("avenir-leaves", crown, leaf, tufts, ([x, y, z, s, i]) => [[x, y, z], i, [s, s * 1.15, s]], ([, , , , i]) => pick([0x5f7d43, 0x6b8a4c, 0x557239, 0x748f55], rnd(i, 5)));
  return root;
}
