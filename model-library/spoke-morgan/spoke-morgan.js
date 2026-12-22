/*
 * Spoke, Chicago: two apartment towers at 738 and 728 N Morgan St on linked podiums between Carpenter, Chicago Ave and
 * Milwaukee, by FitzGerald Associates, opened in 2018. Drawn as it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 180.58 m NAVD88 (2022 LiDAR ground: 180.56 beside the
 * north tower, 180.60 beside the south one). Inside, the building has its own frame, u east and v south, turned 1.1 degrees.
 *
 * Measured:
 *   - outline: OpenStreetMap ways 477700749, 477700750, 548603184 and 1443435051, checked against the 2022 LiDAR's walls
 *   - roofs 42 and 51.7, penthouse tops 46.2 and 57.2, decks 14.2, stair box 17 (LiDAR)
 *   - floor lines, window columns, glass bays, teal bands, pool and lawn: solved from two 2020 drone photos (refs/spoke_levels.py),
 *     about 0.3 m in height and 0.5 m along a wall
 *   - east and north faces, roofs, south deck: counted on March 2026 aerials, about 1 m along a wall
 * Assumed: the street level, which windows have their blinds down, planting, furniture. The full list and every source are in
 * spoke-morgan.md.
 * Triangles and materials: see spoke-morgan.json.
 */
export const SPOKE_MORGAN_CENTRE = [-87.65309, 41.89558];
const KZ = 111070, TILT = 1.1 * Math.PI / 180;
// OpenStreetMap outlines of the buildings this model replaces
const OSM = {
  477700749: [[-87.6533528, 41.8955246], [-87.65335, 41.8954508], [-87.6534375, 41.8954494], [-87.6534317, 41.8953793], [-87.653455, 41.8953789], [-87.6534477, 41.8951346], [-87.6533827, 41.8951357], [-87.6534203, 41.8951036], [-87.6531636, 41.894937], [-87.6529967, 41.8950795], [-87.6531599, 41.8951854], [-87.652922, 41.8951878], [-87.6527432, 41.8951917], [-87.6527472, 41.8954893], [-87.6528092, 41.8954872], [-87.6528112, 41.8955313], [-87.6529028, 41.8955297], [-87.653035, 41.8955276], [-87.6533528, 41.8955246]],
  477700750: [[-87.6533944, 41.8961882], [-87.6530331, 41.8961938], [-87.6527833, 41.8961977], [-87.652769, 41.895776], [-87.6527459, 41.8957769], [-87.6527432, 41.8956219], [-87.6529045, 41.8956204], [-87.653009, 41.8956186], [-87.6530353, 41.8956182], [-87.6530379, 41.8957164], [-87.6534494, 41.8957077], [-87.6534541, 41.8961458], [-87.6533977, 41.8961474], [-87.6533944, 41.8961882]],
  1443435051: [[-87.6527833, 41.8961977], [-87.6530331, 41.8961938], [-87.653009, 41.8956186], [-87.6529045, 41.8956204], [-87.6527432, 41.8956219], [-87.6527459, 41.8957769], [-87.652769, 41.895776], [-87.6527833, 41.8961977]],
  548603184: [[-87.6530353, 41.8956182], [-87.653009, 41.8956186], [-87.6529045, 41.8956204], [-87.6529028, 41.8955297], [-87.653035, 41.8955276], [-87.6530353, 41.8955584], [-87.6530353, 41.8956182]],   // the bridge, a separate way
};
const SITE = [[-35.6, -73.2], [33.8, -73.2], [33.8, 47.5], [13.5, 47.5], [6.9, 55.6], [-7.4, 71.4], [-10.2, 74.3], [-35.6, 51.3]];

const inFrame = ([u, v]) => { const c = Math.cos(TILT), s = Math.sin(TILT); return [u * c + v * s, -u * s + v * c]; };
const shift = (origin) => [(SPOKE_MORGAN_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - SPOKE_MORGAN_CENTRE[1]) * KZ];
// [W, S, E, N]
export const SPOKE_MORGAN_BBOX = (() => {
  const p = SITE.map(inFrame), k = 111320 * Math.cos(SPOKE_MORGAN_CENTRE[1] * Math.PI / 180), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
  return [SPOKE_MORGAN_CENTRE[0] + Math.min(...xs) / k, SPOKE_MORGAN_CENTRE[1] - Math.max(...zs) / KZ, SPOKE_MORGAN_CENTRE[0] + Math.max(...xs) / k, SPOKE_MORGAN_CENTRE[1] - Math.min(...zs) / KZ].map((v) => +v.toFixed(6));
})();
// The ground the model covers, as one flat closed ring [x0, z0, x1, z1, ..., x0, z0] round origin
export function spokeMorganSite(origin = SPOKE_MORGAN_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...SITE, SITE[0]].map(inFrame).flatMap(([x, z]) => [x + ox, z + oz])];
}
// For the map's `replaces`: the OpenStreetMap buildings this model stands for, as flat closed rings round origin
export function spokeMorganBuildingFootprints(origin = SPOKE_MORGAN_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return Object.values(OSM).map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]));
}

// ---------- heights ----------
const DECK = 14.2, NROOF = 42, SROOF = 51.7;
// Each tower's floors from the top down, and its window sills; the last two are the floors beside the parking podium
const NF = [38.9, 36, 33, 30.05, 27.1, 24.2, 21.2, 18.2, DECK, 8.2, 4.6], NS = [39.5, 36.55, 33.6, 30.65, 27.75, 24.8, 21.85, 18.9, 14.75, 8.9, 5.7];
const SF = [47.2, 44.2, 41.2, 38.25, 35.3, 32.3, 29.35, 26.35, 23.3, 20.3, 17.3, DECK, 8.2, 4.6], SS = [47.85, 44.35, 41.4, 38.45, 35.5, 32.55, 29.6, 26.6, 23.55, 20.55, 17.55, 14.7, 8.9, 5.4];

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const pick = (a, r) => a[Math.floor(r * a.length)];

// ---------- textures ----------
/*
 * Banded brick. The texture's height is the tower's own, so every band sits at its real height: tan at the top with a thin red
 * line under each row of windows, red bands widening through the middle, red-brown below with a few orange lines.
 */
function brickTexture(THREE, top, sills, rows) {
  const W = 256, H = 1024, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d"), Y = (y) => H - y / top * H;
  const TAN = "#e4b88b", TAN2 = "#dcaa7c", RED = "#c08260", DEEP = "#b57557", LOW = "#ac6d54";
  const band = (y0, y1, col) => { g.fillStyle = col; g.fillRect(0, Y(y1), W, Y(y0) - Y(y1)); };
  band(0, top, LOW);
  const n = rows.length;
  sills.forEach((s, i) => {
    const up = i ? sills[i - 1] : top + 1, k = i / n, gap = up - s;
    if (k < rows.tan) { band(s - 0.02, up, i % 2 ? TAN : "#e8be93"); band(s - 0.62, s - 0.02, TAN); band(up - 0.62, up - 0.4, RED); if (k > rows.tan * 0.6) band(s + 0.7, s + 1.05, RED); }
    else if (k < rows.mix) { band(s, up, RED); band(s + 0.35, s + 0.95, TAN2); band(s + 1.6, s + 2.15, i % 2 ? TAN : TAN2); band(up - 0.42, up - 0.18, DEEP); }
    else if (i < n) { band(s, up, i % 2 ? DEEP : "#bb7b5c"); band(s + gap * 0.3, s + gap * 0.3 + 0.26, "#d29a72"); band(up - 0.34, up - 0.14, "#cb8f6d"); }
  });
  for (let y = 1.6; y < sills[n - 1]; y += 1.9) { band(y, y + 0.24, "#c98d6a"); band(y + 0.8, y + 1.3, "#a2634b"); }
  // courses, single bricks a shade off, faint streaks and patches
  for (let i = 0; i < 2600; i++) { g.fillStyle = rnd(i, 1) > 0.5 ? "rgba(255,230,205,.11)" : "rgba(45,14,8,.12)"; g.fillRect(rnd(i, 2) * W, Math.floor(rnd(i, 3) * H / 2) * 2, 8 + rnd(i, 4) * 22, 2); }
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(60,30,20,${0.03 + rnd(i, 5) * 0.05})`; g.fillRect(rnd(i, 6) * W, rnd(i, 7) * H * 0.9, 3 + rnd(i, 8) * 12, 40 + rnd(i, 9) * 130); }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// Channel glass: upright ribs in slightly different greens, 8 m wide, paler toward the top
function tealTexture(THREE) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 64; const g = c.getContext("2d");
  for (let i = 0; i < 32; i++) { const k = 0.9 + rnd(i, 3, 1) * 0.18; g.fillStyle = `rgb(${[92, 178, 162].map((v) => Math.round(v * k)).join(",")})`; g.fillRect(i * 16, 0, 16, 64); g.fillStyle = "rgba(20,80,72,.38)"; g.fillRect(i * 16, 0, 2.5, 64); g.fillStyle = "rgba(225,255,245,.16)"; g.fillRect(i * 16 + 4, 0, 4, 64); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
// Speckled surfaces: white roofing with stains, planted roofs, paving slabs, brick paving
function groundTexture(THREE, base, specks, n, size, grid = 0, line = "rgba(0,0,0,.12)") {
  const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < n; i++) { g.fillStyle = pick(specks, rnd(i, 1, size)); const w = size * (0.4 + rnd(i, 2, 4)); g.beginPath(); g.ellipse(rnd(i, 3, 2) * 256, rnd(i, 4, 6) * 256, w, w * (0.4 + rnd(i, 5) * 0.6), rnd(i, 6) * 3, 0, 7); g.fill(); }
  if (grid) { g.fillStyle = line; for (let i = 0; i < 256; i += grid) { g.fillRect(i, 0, 1.5, 256); g.fillRect(0, i, 256, 1.5); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function buildSpokeMorgan({ THREE, origin = SPOKE_MORGAN_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "spoke-morgan";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz); root.rotation.y = TILT;

  const mats = {}, bags = {};
  const mat = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...o }); m.name = `spoke-${name}`; mats[name] = m; bags[name] = []; };
  const NTOP = 42.7, STOP = 52.3, rowsN = { length: 9, tan: 0.34, mix: 0.78 }, rowsS = { length: 12, tan: 0.42, mix: 0.75 };
  mat("brickn", 0xffffff, { map: brickTexture(THREE, NTOP, NS.slice(0, 9), rowsN) });
  mat("bricks", 0xffffff, { map: brickTexture(THREE, STOP, SS.slice(0, 12), rowsS) });
  mat("teal", 0xffffff, { map: tealTexture(THREE) });
  mat("roof", 0xffffff, { map: groundTexture(THREE, "#e6e5e0", ["rgba(120,112,98,.035)", "rgba(255,255,255,.15)", "rgba(95,90,80,.04)"], 70, 26) });
  mat("sedum", 0xffffff, { map: groundTexture(THREE, "#55552f", ["#47562a", "#605f36", "#574833", "#666438", "#404b26"], 900, 6) });
  mat("bed", 0xffffff, { map: groundTexture(THREE, "#75624c", ["#665340", "#87725a", "#5e5a3c", "#7e6a4a"], 700, 5) });
  mat("paving", 0xffffff, { map: groundTexture(THREE, "#d3cfc5", ["rgba(120,115,105,.07)", "rgba(255,255,255,.14)"], 90, 14, 32) });
  mat("walk", 0xffffff, { map: groundTexture(THREE, "#c3c0b7", ["rgba(95,90,82,.08)", "rgba(255,255,255,.1)"], 90, 16, 64) });
  mat("drive", 0xffffff, { map: groundTexture(THREE, "#a37261", ["#966555", "#ad7e6b", "#916052"], 700, 6, 16, "rgba(60,25,15,.22)") });
  mat("bronze", 0x4b4843); mat("gap", 0x24302f); mat("cap", 0x6d665d); mat("frame", 0x9fb0ab); mat("concrete", 0xb9b6ab); mat("kerb", 0xe2ddd0);
  mat("screen", 0x776d64); mat("pale", 0xd8c9ba); mat("turf", 0x4c7038); mat("water", 0x7fbfc9); mat("unit", 0xc9cdcb); mat("dark", 0x33373a); mat("court", 0x9aa09d); mat("trunk", 0x64564a);

  // ---------- geometry helpers: every triangle goes in its material's bag ----------
  const quad = (m, a, b, c, d, uv) => {                          // a, b, c, d counter-clockwise from outside
    const n = new THREE.Vector3().subVectors(new THREE.Vector3(...b), new THREE.Vector3(...a)).cross(new THREE.Vector3().subVectors(new THREE.Vector3(...d), new THREE.Vector3(...a))).normalize();
    for (const i of [0, 1, 2, 0, 2, 3]) bags[m].push([[a, b, c, d][i], uv[i], n]);
  };
  // Texture position: brick by real height, the rest by metres
  const tv = (m, s, y) => m === "brickn" ? [s / 6, y / NTOP] : m === "bricks" ? [s / 6, y / STOP] : m === "teal" ? [s / 8, y / 4] : [s / 8, y / 8];
  // A wall from p to q (left to right, seen from outside): s along it, y up, d outward
  const wall = (p, q) => {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), e = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], n = [-e[1], e[0]];
    return { L, e, n, at: (s, y, d = 0) => [p[0] + e[0] * s + n[0] * d, y, p[1] + e[1] * s + n[1] * d], id: Math.round(Math.abs(p[0] * 31 + p[1] * 17 + q[0] * 7)) };
  };
  const face = (m, w, s0, s1, y0, y1, d = 0) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) quad(m, w.at(s0, y0, d), w.at(s1, y0, d), w.at(s1, y1, d), w.at(s0, y1, d), [tv(m, s0, y0), tv(m, s1, y0), tv(m, s1, y1), tv(m, s0, y1)]); };
  const box = (m, w, s0, s1, y0, y1, d0, d1, skip = "") => {     // skip: faces left out (b back, d bottom, t top, l, r)
    const P = w.at;
    face(m, w, s0, s1, y0, y1, d1);
    if (!skip.includes("b")) quad(m, P(s1, y0, d0), P(s0, y0, d0), P(s0, y1, d0), P(s1, y1, d0), [tv(m, s1, y0), tv(m, s0, y0), tv(m, s0, y1), tv(m, s1, y1)]);
    if (!skip.includes("l")) quad(m, P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), [tv(m, d0, y0), tv(m, d1, y0), tv(m, d1, y1), tv(m, d0, y1)]);
    if (!skip.includes("r")) quad(m, P(s1, y0, d1), P(s1, y0, d0), P(s1, y1, d0), P(s1, y1, d1), [tv(m, d1, y0), tv(m, d0, y0), tv(m, d0, y1), tv(m, d1, y1)]);
    const top = (y) => m.startsWith("brick") || m === "teal" ? [[s0 / 6, y], [s1 / 6, y], [s1 / 6, y], [s0 / 6, y]] : [[s0 / 8, d1 / 8], [s1 / 8, d1 / 8], [s1 / 8, d0 / 8], [s0 / 8, d0 / 8]];
    if (!skip.includes("t")) quad(m, P(s0, y1, d1), P(s1, y1, d1), P(s1, y1, d0), P(s0, y1, d0), top(0.99));
    if (!skip.includes("d")) quad(m, P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), top(0.02));
  };
  const flat = (m, pts, y, scale = 8, down = false) => {         // a level polygon, seen from above (or below)
    for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([a, b]) => new THREE.Vector2(a, b)), [])) {
      const [a, b, c] = t.map((i) => pts[i]), up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0;
      for (const p of up !== down ? [a, b, c] : [a, c, b]) bags[m].push([[p[0], y, p[1]], [p[0] / scale, p[1] / scale], new THREE.Vector3(0, down ? -1 : 1, 0)]);
    }
  };
  const X = wall([0, 0], [1, 0]);                                // free boxes: s is u, d is v
  const block = (m, u0, u1, v0, v1, y0, y1, skip = "d") => box(m, X, u0, u1, y0, y1, v0, v1, skip);
  const slab = (m, u0, u1, v0, v1, y, h = 0.08) => block(m, u0, u1, v0, v1, y, y + h);
  // A planting bed: pale kerb, soil below its rim, shrubs
  const shrubs = [], bed = (u0, u1, v0, v1, y, n = 0, big = 0.45, m = "bed") => {
    block("kerb", u0, u1, v0, v1, y, y + 0.3); slab(m, u0 + 0.16, u1 - 0.16, v0 + 0.16, v1 - 0.16, y + 0.3, 0.06);
    for (let i = 0; i < n; i++) { const s = big * (0.6 + rnd(i, shrubs.length, 1) * 0.8); shrubs.push([u0 + s + rnd(i, shrubs.length, 2) * Math.max(0, u1 - u0 - 2 * s), y + 0.34 + s * 0.35, v0 + s + rnd(i, shrubs.length, 3) * Math.max(0, v1 - v0 - 2 * s), s]); }
  };
  // Parapet round an open or closed line of points: inside the line, `t` thick
  const parapet = (m, pts, y0, y1, t = 0.35, cap = "cap") => {
    for (let i = 0; i + 1 < pts.length; i++) { const w = wall(pts[i], pts[i + 1]); box(m, w, 0, w.L, y0, y1, -t, 0, "d" + (cap ? "t" : "")); if (cap) box(cap, w, -0.04, w.L + 0.04, y1, y1 + 0.12, -t - 0.06, 0.08); }
  };

  // ---------- glass and windows ----------
  const panes = [], pane = (w, s0, s1, y0, y1, d, color) => { if (s1 - s0 > 0.05 && y1 - y0 > 0.05) panes.push({ w, s: (s0 + s1) / 2, y: (y0 + y1) / 2, d, W: s1 - s0, H: y1 - y0, color }); };
  const MINT = [0xc3e0d2, 0xb6d8c9, 0xcfe7da, 0xa9cdbd], SEA = [0x587f76, 0x4f746c, 0x648b81], DARK = [0x3f5a55, 0x4a6660, 0x384f4b, 0x547069], SHOP = [0x6f6d53, 0x5b6156, 0x4e5b56, 0x7a7659];
  // Glass over whole floors: dark floor lines standing out, panels about 1.2 m wide, a short pane under each tall one
  const glazing = (w, s0, s1, levels, d = 0) => {
    const y0 = levels[0], y1 = levels[levels.length - 1]; face("bronze", w, s0, s1, y0, y1, d);
    const n = Math.max(1, Math.round((s1 - s0) / 1.22)), W = (s1 - s0) / n;
    for (let f = 0; f + 1 < levels.length; f++) {
      const a = levels[f], b = levels[f + 1], sill = a + 0.42, mid = sill + (b - sill) * 0.24, id = Math.round(a * 3);
      box("bronze", w, s0, s1, a - 0.02, a + 0.34, d, d + 0.1, "blr");
      for (let i = 0; i < n; i++) {
        /*
         * As photographed: rooms two to four panels wide, most with pale blinds down, others dark; a dark column every few panels
         * that lines up from floor to floor.
         */
        const room = Math.floor((i + (w.id % 3)) / 3), column = rnd(i, w.id, 8) < 0.13, r = rnd(room, id, w.id), q = rnd(i, id, w.id + 1);
        const c = column ? pick(SEA, rnd(i, id, 2)) : r < 0.64 ? (q < 0.9 ? pick(MINT, rnd(i, id, 3)) : pick(DARK, rnd(i, id, 4))) : (q < 0.72 ? pick(DARK, rnd(i, id, 5)) : pick(MINT, rnd(i, id, 6)));
        const x0 = s0 + i * W + 0.045, x1 = s0 + (i + 1) * W - 0.045;
        pane(w, x0, x1, mid + 0.05, b - 0.08, d + 0.03, c); pane(w, x0, x1, sill, mid - 0.02, d + 0.03, r < 0.64 && !column && q < 0.8 ? pick(MINT, rnd(i, id, 7)) : pick(DARK, rnd(i, id, 8)));
      }
    }
  };
  // Panes for one punched window: a wide pane and a narrow one split in two, a blind down or part-way in some
  const window_ = (w, o, d) => {
    const { s0, s1, y0, y1 } = o, id = Math.round(s0 * 9), k = Math.round(y0 * 3), light = rnd(id, k, w.id) < 0.56, flip = rnd(id, w.id, 1) < 0.35;
    face("bronze", w, s0, s1, y0, y1, d);
    const W = s1 - s0, cut = flip ? s0 + W * 0.36 : s0 + W * 0.62, L = pick(MINT, rnd(id, k, 2)), D = pick(DARK, rnd(id, k, 3)), blind = y0 + (y1 - y0) * (0.25 + rnd(id, k, 4) * 0.5);
    const [a0, a1, b0, b1] = flip ? [cut + 0.03, s1 - 0.08, s0 + 0.08, cut - 0.03] : [s0 + 0.08, cut - 0.03, cut + 0.03, s1 - 0.08];
    const half = !light && rnd(id, k, 5) < 0.45;
    if (half) { pane(w, a0, a1, blind, y1 - 0.08, d + 0.03, L); pane(w, a0, a1, y0 + 0.08, blind, d + 0.03, D); } else pane(w, a0, a1, y0 + 0.08, y1 - 0.08, d + 0.03, light ? L : D);
    const m = y0 + (y1 - y0) * 0.42; pane(w, b0, b1, m + 0.03, y1 - 0.08, d + 0.03, light || half ? L : D); pane(w, b0, b1, y0 + 0.08, m - 0.03, d + 0.03, light && rnd(id, k, 6) < 0.7 ? L : D);
  };
  // A brick wall with real openings, 16 cm deep: windows and glass bays
  const facade = (m, w, y0, y1, openings, S0 = 0, S1 = w.L) => {
    const O = openings.map((o) => ({ ...o, y0: Math.max(o.y0, y0), y1: Math.min(o.y1, y1) })).filter((o) => o.y1 - o.y0 > 0.1), ys = [...new Set([y0, y1, ...O.flatMap((o) => [o.y0, o.y1])].map((v) => +v.toFixed(3)))].sort((a, b) => a - b);
    for (let i = 0; i + 1 < ys.length; i++) {
      const a = ys[i], b = ys[i + 1], here = O.filter((o) => o.y0 < b - 1e-3 && o.y1 > a + 1e-3).sort((p, q) => p.s0 - q.s0); let s = S0;
      for (const o of here) { face(m, w, s, o.s0, a, b); s = Math.max(s, o.s1); } face(m, w, s, S1, a, b);
    }
    for (const o of O) {
      const d = -0.16, P = w.at, c = "bronze", z = [[0, 0], [1, 0], [1, 1], [0, 1]];
      quad(c, P(o.s0, o.y0, 0), P(o.s0, o.y0, d), P(o.s0, o.y1, d), P(o.s0, o.y1, 0), z); quad(c, P(o.s1, o.y0, d), P(o.s1, o.y0, 0), P(o.s1, o.y1, 0), P(o.s1, o.y1, d), z);
      if (o.y0 > y0 + 0.01) quad(c, P(o.s0, o.y0, 0), P(o.s1, o.y0, 0), P(o.s1, o.y0, d), P(o.s0, o.y0, d), z); quad(c, P(o.s0, o.y1, d), P(o.s1, o.y1, d), P(o.s1, o.y1, 0), P(o.s0, o.y1, 0), z);
      if (o.levels) glazing(w, o.s0, o.s1, o.levels, d); else if (o.shop) shopfront(w, o.s0, o.s1, o.y0, o.y1, d); else if (o.door) { face("dark", w, o.s0, o.s1, o.y0, o.y1, d); for (let y = o.y0 + 0.5; y < o.y1; y += 0.55) box("screen", w, o.s0, o.s1, y, y + 0.12, d, d + 0.05, "blr"); } else window_(w, o, d);
    }
  };
  function shopfront(w, s0, s1, y0, y1, d) {
    face("bronze", w, s0, s1, y0, y1, d); const n = Math.max(1, Math.round((s1 - s0) / 1.5)), W = (s1 - s0) / n;
    for (let i = 0; i < n; i++) { const c = pick(SHOP, rnd(i, w.id, 9)); pane(w, s0 + i * W + 0.05, s0 + (i + 1) * W - 0.05, y0 + 0.25, y1 - 0.95, d + 0.03, c); pane(w, s0 + i * W + 0.05, s0 + (i + 1) * W - 0.05, y1 - 0.85, y1 - 0.1, d + 0.03, pick(DARK, rnd(i, w.id, 2))); }
  }
  // Openings by row: win(columns, rows) and bay(from, to, first row, last row). f turns a plan position into a distance along the wall
  const maker = (F, S, roof, f) => {
    const order = (a, b) => [f(a), f(b)].sort((p, q) => p - q), out = [];
    const taken = (s0, s1, i) => out.some((o) => o.levels && o.rows[0] <= i && o.rows[1] >= i && o.s0 < s1 + 0.2 && o.s1 > s0 - 0.2);
    const api = {
      bay: (a, b, r0, r1) => { const [s0, s1] = order(a, b), levels = F.slice(r0, r1 + 1).reverse(); levels.push(r0 ? F[r0 - 1] : roof); out.push({ s0, s1, y0: levels[0], y1: levels[levels.length - 1], levels, rows: [r0, r1] }); return api; },
      win: (cols, r0, r1, h = 2.25, from = 0) => { for (let i = r0; i <= r1; i++) for (const [a, b] of cols) { const [s0, s1] = order(a, b); if (!taken(s0, s1, i)) out.push({ s0, s1, y0: S[i] + from, y1: S[i] + from + h }); } return api; },
      shop: (a, b, y1 = 4, y0 = 0.25) => { const [s0, s1] = order(a, b); out.push({ s0, s1, y0, y1, shop: true }); return api; },
      door: (a, b, y1 = 4, y0 = 0.02) => { const [s0, s1] = order(a, b); out.push({ s0, s1, y0, y1, door: true }); return api; }, out };
    return api;
  };
  const fans = [], rings = [], columns = [], seats = [], posts = [], tufts = [], trees = [];
  const span = (c, w) => c.map((x) => [x - w / 2, x + w / 2]);

  // ---------- north tower ----------
  const nW = wall([6, -68.1], [6.8, -4.2]), nS = wall([6.8, -4.2], [28.8, -4.2]), nEg = wall([28.8, -4.2], [28.8, -21.4]), nJ = wall([28.8, -21.4], [26.9, -21.4]), nE = wall([26.9, -21.4], [26.9, -68.1]), nN = wall([26.9, -68.1], [6, -68.1]), nPod = wall([26.9, -68.1], [-23.9, -68.1]);
  const up = (F, i0, roof) => [...F.slice(0, i0 + 1)].reverse().concat(roof);
  {
    const COLS = [[-60.3, -58.5], [-56.4, -54.7], [-54, -51.8], [-50.6, -48.7], [-37.5, -35.5], [-33.5, -31.4]], o = maker(NF, NS, NROOF + 0.1, (v) => v + 68.1);
    o.bay(-67.95, -62.7, 0, 2).bay(-48, -39.8, 0, 2).bay(-56.3, -39.8, 3, 6).bay(-29, -4.35, 0, 6).bay(-34.5, -4.35, 7, 8);
    o.win(COLS, 0, 2).win([[-67.6, -65.6], [-64, -62], ...COLS], 3, 6).win([[-67.6, -65.6], [-64, -62], [-60.3, -58.5], [-56.8, -55.2], [-54.2, -52.4], [-51, -49.4], [-47.5, -45.5], [-43.3, -41.3], [-39.5, -37.5]], 7, 8);
    facade("brickn", nW, DECK, NROOF + 0.6, o.out);
    // Morgan: 11 rows, the lowest with small windows
    const e = maker(NF, NS, NROOF + 0.1, (v) => -21.4 - v);
    e.bay(-44.3, -50.8, 0, 1).bay(-62.4, -67.95, 0, 2).bay(-28.4, -37.6, 2, 4).bay(-43.4, -53, 5, 7).bay(-64, -67.95, 4, 7).bay(-60.2, -67.95, 8, 9).bay(-21.55, -27, 8, 9);
    e.win(span([-23.3, -26.6, -30, -33.7, -37.4, -41.5, -46, -49.5, -53.6, -57.4, -60.9, -65.2], 1.9), 0, 9, 2.1).win(span([-24, -28, -42, -46, -50, -54, -58, -62], 1.5), 10, 10, 1.1);
    e.shop(-60.5, -67.6).door(-52, -56.5, 3.7).shop(-39, -46.5, 4).door(-31, -36.5, 4.1).win([[-24, -25.4], [-27.6, -29]], 10, 10, 1, -3.6);
    facade("brickn", nE, 0, NROOF + 0.6, e.out);
    // Chicago Ave: the tower, then the podium below it running west to the corner pier
    const n = maker(NF, NS, NROOF + 0.1, (u) => 26.9 - u);
    n.bay(26.75, 23.6, 0, 2).bay(26.75, 23.6, 4, 7).win(span([25, 21.7, 18.4, 15.2, 11.6, 8.3], 1.8), 0, 8, 2.1);
    facade("brickn", nN, DECK + 0.4, NROOF + 0.6, n.out);
    const p = maker(NF, NS, 0, (u) => 26.9 - u);
    p.bay(26.75, 21.4, 9, 9).win(span([19, 15.4, 11.8, 8.2, 3.6, -1, -5.6, -10.2], 1.9), 9, 9, 1.9).win(span([24, 19, 15.4, 11.8, 8.2], 1.7), 10, 10, 1.3).shop(26.4, 13).shop(11.6, 1).shop(-0.4, -10.4).shop(-11.8, -17);
    facade("brickn", nPod, 0, DECK + 0.4, p.out);
    glazing(nS, 0.12, nS.L - 0.12, up(NF, 10, NROOF + 0.1)); glazing(nEg, 0.12, nEg.L - 0.12, up(NF, 10, NROOF + 0.1)); glazing(nJ, 0, nJ.L, up(NF, 10, NROOF + 0.1));
    facade("brickn", nS, 0, NF[10], []); face("brickn", nJ, 0, nJ.L, 0, NF[10]);
    facade("brickn", nEg, 0, NF[10], [{ s0: 0.8, s1: 10.6, y0: 0.25, y1: 3.9, shop: true }, { s0: 12, s1: 15.6, y0: 0.25, y1: 3.4, shop: true }]);
    for (const [w, s] of [[nS, 0], [nS, nS.L - 0.12], [nEg, 0], [nEg, nEg.L - 0.12]]) box("bronze", w, s + (s ? -0.03 : 0.03), s + (s ? 0.09 : 0.15), NF[10], NROOF + 0.08, -0.05, 0.1, "bd");   // corner posts
    for (const w of [nS, nEg, nJ]) face("bronze", w, 0, w.L, NROOF + 0.1, NROOF + 0.6);
    const ring = [[6, -68.1], [6.8, -4.2], [28.8, -4.2], [28.8, -21.4], [26.9, -21.4], [26.9, -68.1]];
    flat("roof", ring, NROOF); rim([...ring, ring[0]], NROOF, NROOF + 0.6);
    // Mechanical enclosure: a solid south third with a planted roof, then a tall screen open to the sky
    const [a, b, c, d, t] = [10.6, 21.8, -53.9, -18.8, 46.2], mid = -29.7;
    block("screen", a, b, mid, d, NROOF, 46); slab("roof", a + 0.3, b - 0.3, mid + 0.3, d - 0.3, 46, 0.06); slab("sedum", a + 2.2, b - 2.6, mid + 2, d - 1, 46.06, 0.12);
    parapet("screen", [[b, mid], [b, d]].reverse(), 46, 46.4, 0.25); parapet("screen", [[a, d], [a, mid]].reverse(), 46, 46.4, 0.25); parapet("screen", [[a, d], [b, d]], 46, 46.4, 0.25); parapet("screen", [[b, mid], [a, mid]], 46, 46.4, 0.25);
    screens([[a, c], [a, mid], null, [b, mid], [b, c], [a, c]], NROOF, t);
    block("unit", 15.2, 20.2, -52.4, -44, NROOF + 0.3, 45.4); block("dark", 15.5, 19.9, -44, -43.4, NROOF + 0.5, 44.6); block("unit", 12.2, 13.6, -41, -37.5, NROOF, 43.6); block("unit", 17, 19, -36, -33.6, NROOF, 43.8);
    for (let i = 0; i < 5; i++) fans.push([12.6 + rnd(i, 1) * 7, NROOF + 0.5, -42 + i * 2.1, 0.28, 1]);
    for (const [u0, u1, v0, v1] of [[10.1, 12.6, -14.6, -7.6], [12.6, 16.3, -9.8, -7.6], [10.1, 16.3, -16.8, -15.4], [18, 25.8, -10.6, -7.6], [23.2, 25.8, -14.4, -10.6], [9.7, 12.2, -64.9, -56.6], [12.2, 13.8, -64.9, -62.8], [17.5, 23.3, -64.9, -61.6], [20.9, 23.3, -61.6, -57.2]]) { slab("bronze", u0 - 0.08, u1 + 0.08, v0 - 0.08, v1 + 0.08, NROOF, 0.1); slab("sedum", u0, u1, v0, v1, NROOF + 0.1, 0.07); }
    for (const [u, v] of [[15.5, -12], [21, -13.6], [15, -59], [18.6, -58], [24.4, -40], [8.4, -36]]) fans.push([u, NROOF + 0.25, v, 0.3, 0.5]);
  }

  // Low rim round a roof
  function rim(pts, y0, y1) { for (let i = 0; i + 1 < pts.length; i++) { const w = wall(pts[i], pts[i + 1]); face("roof", wall(pts[i + 1], pts[i]), 0, w.L, y0, y1, 0.36); box("cap", w, 0, w.L, y1, y1 + 0.12, -0.42, 0.06, ""); } }
  // Thin metal screen walls between points, seen from both sides; null breaks the line
  function screens(pts, y0, y1) {
    for (let i = 0; i + 1 < pts.length; i++) if (pts[i] && pts[i + 1]) {
      const w = wall(pts[i], pts[i + 1]); box("screen", w, 0, w.L, y0, y1, -0.1, 0.1, "d");
      const n = Math.max(1, Math.round(w.L / 2.4)); for (let k = 0; k <= n; k++) for (const d of [-0.2, 0.12]) box("cap", w, Math.min(w.L - 0.12, Math.max(0, k * w.L / n - 0.06)), Math.min(w.L, Math.max(0.12, k * w.L / n + 0.06)), y0, y1, d, d + 0.08, "dt");
      for (const y of [y0 + 1.4, y1 - 0.7]) box("cap", w, 0, w.L, y, y + 0.08, 0.1, 0.16, "blr");
    }
  }

  // ---------- south tower, bent along Milwaukee ----------
  {
    const TOP = SROOF + 0.6, COL1 = [[15.4, 17.7], [19.1, 21.1]], COL2 = [[23.4, 25.6], [27.2, 28.9], [30.1, 32.3], [34.6, 36.9], [38.2, 40.4], [42.3, 44], [46.3, 48.4]];
    const w1 = wall([-29.1, 14], [-29.1, 21.8]), wj = wall([-29.1, 21.8], [-30.5, 21.8]), w2 = wall([-30.5, 21.8], [-30.5, 48.9]), n1 = wall([-9.1, 14], [-29.1, 14]), e1 = wall([-9.1, 25.1], [-9.1, 14]), e2 = wall([-9.1, 41.4], [-9.1, 25.1]);
    facade("bricks", w1, 0, TOP, maker(SF, SS, 0, (v) => v - 14).win(COL1, 0, 13).shop(14.3, 21.6, 4.2, 0.4).out); face("bricks", wj, 0, wj.L, 0, TOP);
    facade("bricks", w2, 0, TOP, maker(SF, SS, 0, (v) => v - 21.8).bay(23.4, 29.1, 4, 6).bay(41.7, 48.75, 2, 4).bay(41.7, 48.75, 12, 13).win(COL2, 0, 13).shop(22.2, 32.2, 4, 0.4).door(33, 34.4, 3).shop(35.6, 40.4, 3.9).shop(41.7, 48.6, 4).out);
    const n = maker(SF, SS, 0, (u) => -9.1 - u);
    n.bay(-11.9, -9.25, 2, 4).bay(-20.7, -17, 6, 8).bay(-17.4, -10, 10, 11).win([[-28.5, -26.4], [-24.2, -22.9], [-20.9, -19.4], [-17.2, -15.3], [-11.8, -9.8]], 0, 11);
    facade("bricks", n1, DECK, TOP, n.out);
    facade("bricks", n1, 0, DECK, maker(SF, SS, 0, (u) => -9.1 - u).win([[-28.5, -26.4], [-24.2, -22.9]], 12, 13).shop(-28.8, -23, 4.2, 0.4).out, 12.8, n1.L);
    facade("bricks", e1, DECK, TOP, maker(SF, SS, 0, (v) => 25.1 - v).bay(18.6, 14.15, 2, 4).bay(18.6, 14.15, 10, 11).win([[22.6, 20.6], [18, 16]], 0, 11).out);
    // The wing: glass from the fifth floor up over brick; its top floor stops 4.6 m short of the southeast end
    const P = { a: [-28.4, 52.4], b: [-7.5, 71.3], c: [6.6, 55.7], k: [-6.6, 43.7], j: [-9.1, 41.4], b2: [-10.9, 68.2], c2: [3.2, 52.6] };
    const G = up(SF, 10, SROOF + 0.1), low = up(SF, 10, SROOF + 0.1).slice(0, -1), last = [SF[0], SROOF + 0.1];
    glazing(e2, 0.05, e2.L, up(SF, 11, SROOF + 0.1)); face("bronze", e2, 0, e2.L, SROOF + 0.1, TOP);
    const s1 = wall([-30.5, 48.9], [-25.2, 48.9]), s2 = wall([-25.2, 48.9], P.a), full = up(SF, 13, SROOF + 0.1);
    for (const w of [s1, s2]) { glazing(w, 0.05, w.L - 0.05, full); face("bricks", w, 0, w.L, 0, SF[13]); face("bronze", w, 0, w.L, SROOF + 0.1, TOP); }
    const sw = wall(P.a, P.b), se = wall(P.b, P.c), ne = wall(P.c, P.k), ne2 = wall(P.k, P.j), swT = wall(P.a, P.b2), seT = wall(P.b2, P.c2), neT = wall(P.c2, P.j);
    for (const w of [sw, se]) glazing(w, 0.12, w.L - 0.12, low);
    { const w = wall(P.c, P.j); glazing(w, 0.12, w.L - 0.02, low); }
    for (const w of [swT, seT, neT]) { glazing(w, 0.02, w.L - 0.02, last); face("bronze", w, 0, w.L, SROOF + 0.1, TOP); }
    for (const [w, s, y] of [[sw, 0, SROOF + 0.08], [sw, sw.L - 0.12, SF[0]], [se, 0, SF[0]], [se, se.L - 0.12, SF[0]], [ne, 0, SF[0]]]) box("bronze", w, s, s + 0.12, SF[10], y, -0.05, 0.1, "bd");
    const cols = (L, step, w) => { const n = Math.floor((L - 1.6) / step); return span(Array.from({ length: n }, (_, i) => (L - (n - 1) * step) / 2 + i * step), w); };
    const id = (x) => x;
    facade("bricks", sw, 0, SF[10], maker(SF, SS, 0, id).win(cols(sw.L, 3.4, 1.9), 11, 13).shop(1.2, 10.6).shop(11.8, 20).door(21.4, 24.6, 3.5).out);
    facade("bricks", se, 0, SF[10], maker(SF, SS, 0, id).win(cols(se.L, 3.6, 1.9), 11, 12).out);
    facade("bricks", ne, 0, SF[10], maker(SF, SS, 0, id).win(cols(ne.L, 3.4, 1.8), 11, 13).door(3, 5.2, 2.9).out); face("bricks", ne2, 0, ne2.L, DECK, SF[10]);
    const ring = [[-29.1, 14], [-29.1, 21.8], [-30.5, 21.8], [-30.5, 48.9], [-25.2, 48.9], P.a, P.b2, P.c2, P.j, [-9.1, 14]];
    flat("roof", ring, SROOF); rim([...ring, ring[0]], SROOF, TOP);
    // The step: a terrace on the southeast end, a paved deck with two dark mats, seats, a glass-lined rim
    flat("paving", [P.b2, P.b, P.c, P.c2], SF[0] + 0.02); for (const w of [wall(P.b2, P.b), se, wall(P.c, P.c2)]) { box("bronze", w, 0, w.L, SF[0], SF[0] + 1.05, -0.25, 0.02, "d"); box("kerb", w, 0, w.L, SF[0] + 1.05, SF[0] + 1.15, -0.32, 0.06); }
    for (const [s, l] of [[3, 3.4], [13.5, 3]]) box("dark", se, s, s + l, SF[0] + 0.02, SF[0] + 0.1, -3.4, -1.3, "d"); for (const s of [4, 14.4]) box("unit", se, s, s + 1.5, SF[0] + 0.1, SF[0] + 0.55, -2.8, -1.9, "d"); box("screen", se, 8.6, 11.4, SF[0], SF[0] + 2.6, -4.6, -1.2, "db");

    /*
     * Mechanical enclosure. Its street walls carry the rooftop sign's panel, drawn plain: taller at the north end and falling
     * toward the south. Two large fans stand in an open well behind the north wall.
     */
    const [a, b, c, d] = [-26.4, -11.2, 16.4, 38], hi = 57.2, loY = 54.9, well = 22;
    const slope = (m, w, y0, yl, yr, dd) => quad(m, w.at(0, y0, dd), w.at(w.L, y0, dd), w.at(w.L, yr, dd), w.at(0, yl, dd), [[0, 0], [1, 0], [1, 1], [0, 1]]);
    const wW = wall([a, c], [a, 34]), wE = wall([b, 34], [b, c]), wN = wall([b, c], [a, c]);
    slope("screen", wW, SROOF, hi, loY, 0); slope("screen", wE, SROOF, loY, hi, 0); slope("screen", wall([a + 0.16, 34], [a + 0.16, c]), SROOF, loY, hi, 0); slope("screen", wall([b - 0.16, c], [b - 0.16, 34]), SROOF, hi, loY, 0);
    box("screen", wN, 0, wN.L, SROOF, hi, -0.16, 0, "d"); box("cap", wN, 0, wN.L, hi, hi + 0.14, -0.22, 0.08);
    for (const [u, k] of [[a, -1], [b, 1]]) { const y = (v) => hi - (v - c) / (34 - c) * (hi - loY) + 0.14, [u0, u1] = k < 0 ? [u - 0.08, u + 0.22] : [u - 0.22, u + 0.08]; const z = [[0, 0], [1, 0], [1, 1], [0, 1]];
      quad("cap", [u0, y(34), 34], [u1, y(34), 34], [u1, y(c), c], [u0, y(c), c], z); quad("cap", [u0, y(c) - 0.14, c], [u0, y(34) - 0.14, 34], [u0, y(34), 34], [u0, y(c), c], z); quad("cap", [u1, y(34) - 0.14, 34], [u1, y(c) - 0.14, c], [u1, y(c), c], [u1, y(34), 34], z); }
    for (let i = 1; i < 7; i++) { const v = c + i * 2.5; box("cap", wW, v - c, v - c + 0.1, SROOF + 0.3, hi - (v - c) / (34 - c) * (hi - loY) - 0.1, 0, 0.09, "bdt"); }
    for (const y of [SROOF + 0.35, 54.6]) { box("cap", wW, 0, wW.L, y, y + 0.1, 0, 0.06, "blr"); box("cap", wN, 0, wN.L, y, y + 0.1, 0, 0.06, "blr"); }
    block("screen", a + 0.16, b - 0.16, 33.84, 34, SROOF, loY); block("dark", a + 0.16, b - 0.16, well - 0.2, well, SROOF, 54.75); slab("roof", a + 0.16, b - 0.16, well, 33.84, 54.6, 0.08);
    block("unit", -24.2, -13.4, 17, 21.4, SROOF + 0.4, 55.9); block("dark", -24, -13.6, 17.2, 21.2, SROOF, SROOF + 0.4);
    for (const u of [-21.5, -16.1]) {                               // each fan: a pale ring, a dark throat, five blades and a hub
      rings.push([u, 56.1, 19.2, 2.05, 0.4]); fans.push([u, 56.2, 19.2, 1.85, 0.3]);
      for (let i = 0; i < 5; i++) { const a0 = i * Math.PI * 0.4 + u, w = wall([u, 19.2], [u + Math.cos(a0), 19.2 + Math.sin(a0)]); box("unit", w, 0.2, 1.75, 56.38, 56.42, -0.22, 0.22, "d"); }
      rings.push([u, 56.4, 19.2, 0.35, 0.16]);
    }
    block("roof", -20.4, -19, 24, 31, 54.68, 55.5); block("unit", -25, -17.4, 34.4, 38, SROOF, 53.9); block("screen", -16.6, -11.6, 34.6, 37.4, SROOF, 53.2);
    for (let i = 0; i < 7; i++) fans.push([-13 - (i % 2) * 1.2, 55.1, 23.5 + i * 1.4, 0.16, 0.9]);
    for (const [u, v] of [[-27.6, 41], [-18, 47], [-13, 52], [-19, 56], [-9, 60], [-3, 56], [-12, 62]]) fans.push([u, SROOF + 0.25, v, 0.3, 0.5]); block("unit", -16.4, -14.6, 53.5, 55.3, SROOF, SROOF + 0.7);
  }

  // ---------- podium walls ----------
  /*
   * Channel glass in overlapping bands with metal lines between them. The north podium's stand over a shop base; the south one's
   * hang in the air on round columns.
   */
  const channel = (w, store, l = 0, r = 0) => {
    const lo = store ? 6.3 : 8.8, bottom = store ? 3.8 : 5.7;
    box("teal", w, 0, w.L, lo, 14.5, -0.3, 0, "tb"); box("frame", w, -0.03, w.L + 0.03, 14.5, 14.66, -0.4, 0.07); box("frame", w, 0, w.L, 11.66, 11.78, 0, 0.06, "b"); box("frame", w, 0, w.L, lo - 0.08, lo + 0.02, -0.42, 0.05);
    box("gap", w, l, w.L - r, lo - 0.5, lo - 0.08, -0.9, -0.62, "b"); box("teal", w, l, w.L - r, bottom, lo - 0.5, -0.9, -0.34, "b"); box("frame", w, l, w.L - r, bottom - 0.1, bottom, -0.9, -0.3, "b");
  };
  const tW = wall([-29.2, -63.4], [-29.5, -14.8]), tS = wall([-29.5, -14.8], [4.6, -14.8]), tN = wall([-23.9, -63.4], [-29.2, -63.4]);
  channel(tW, true, 0.34, 0.34); channel(tS, true, 0.34, 0); channel(tN, true, 0, 0.34);
  { const s = wall([-28.4, -63.1], [-28.6, -15.7]), q = wall([-28.6, -15.7], [4.6, -15.7]); shopfront(s, 0, s.L, 0.1, 3.75, 0); shopfront(q, 0, 22, 0.1, 3.75, 0); face("brickn", q, 22, q.L, 0, 3.75); face("brickn", wall([-23.9, -62.95], [-28.4, -62.95]), 0, 4.5, 0, 3.75); flat("gap", [[-29.5, -63.4], [4.6, -63.4], [4.6, -14.8], [-29.5, -14.8]], 3.74, 8, true); }
  // The brick pier at Chicago and Carpenter
  { const [a, b, c, d, t] = [-23.9, -17.6, -68.1, -63.4, 17.4], w = wall([a, c], [a, d]);
    facade("brickn", w, 0, t, [{ s0: 0.9, s1: 3.6, y0: 4.6, y1: 11.4, levels: [4.6, 8, 11.4] }, { s0: 3, s1: 4.2, y0: 0.15, y1: 2.5, door: true }]);
    face("brickn", w, d - c, d - c + 1.2, 0, 6.4);                // closes the slot beside the set-back lower band
    face("brickn", wall([b, c], [a, c]), 0, b - a, DECK + 0.4, t); face("brickn", wall([a, d], [b, d]), 0, b - a, DECK, t); face("brickn", wall([b, d], [b, c]), 0, d - c, DECK, t);
    flat("roof", [[a, c], [b, c], [b, d], [a, d]], t - 0.35); rim([[a, c], [a, d], [b, d], [b, c], [a, c]], t - 0.35, t); }
  // South podium: channel glass toward the drive, a brick step and stair box at Morgan, the low brick wing
  const uN = wall([23, 5.8], [-21.9, 5.8]), uW = wall([-21.9, 5.8], [-21.9, 14]), uE = wall([23, 10.7], [23, 5.8]);
  channel(uN, false, 0.34, 0.34); channel(uW, false, 0.34, 0); channel(uE, false, 0, 0.34);
  flat("concrete", [[-21.6, 6.1], [22.7, 6.1], [22.7, 14], [-21.6, 14]], 5.57, 8, true);
  { const g = wall([23, 10], [-21.6, 10]); facade("bricks", g, 0, 5.62, [{ s0: 2, s1: 12, y0: 0.2, y1: 3.8, shop: true }, { s0: 14, s1: 18, y0: 0.05, y1: 4, door: true }, { s0: 20, s1: 34, y0: 0.2, y1: 3.8, shop: true }, { s0: 36, s1: 43, y0: 0.2, y1: 3.8, shop: true }]); face("bricks", wall([-21.6, 10], [-21.6, 14]), 0, 4, 0, 5.62); face("bricks", wall([23, 10.7], [23, 10]), 0, 0.7, 0, 5.62); }
  const lE = wall([28.2, 43.7], [28.2, 10.7]), lN = wall([28.2, 10.7], [23, 10.7]), lS = wall([-6.6, 43.7], [28.2, 43.7]);
  { const f = (v) => 43.7 - v, op = [];
    for (const c of [38.5, 29.1, 18.1]) op.push([c - 1.05, c + 1.05, 0.16, 2.7, 1], [c - 1.4, c + 1.4, 3.7, 5.9], [c - 0.55, c + 0.55, 7.2, 8.3]);
    for (const c of [42.4, 34.9, 32.6, 25.2, 22.2, 13.4]) op.push([c - 0.75, c + 0.75, 0.9, 2.9], [c - 0.75, c + 0.75, 4.2, 5.9]);
    for (const c of [40.5, 35, 29.5, 24, 18.5, 13]) op.push([c - 1.2, c + 1.2, 10.9, 11.5]);
    const pale = [[40.7, 36.3], [31.3, 26.9], [20.3, 15.9]];
    facade("bricks", lE, 0, DECK + 0.4, op.map(([a, b, y0, y1, door]) => ({ s0: f(b), s1: f(a), y0, y1, door: !!door })));
    // Pale entrance bays: a raised frame round each bay's windows, with a flat canopy over the door
    for (const [a, b] of pale) { const s0 = f(a), s1 = f(b), m = (s0 + s1) / 2; for (const [x0, x1, y0, y1] of [[s0, m - 1.42, 0, 8.7], [m + 1.42, s1, 0, 8.7], [m - 1.42, m + 1.42, 5.92, 7.15], [m - 1.42, m - 0.57, 7.15, 8.35], [m + 0.57, m + 1.42, 7.15, 8.35], [m - 1.42, m + 1.42, 8.35, 8.7], [m - 1.42, m + 1.42, 2.72, 3.68], [m - 1.42, m - 1.07, 0, 2.72], [m + 1.07, m + 1.42, 0, 2.72]]) box("pale", lE, x0, x1, y0, y1, 0, 0.14, "b"); box("bronze", lE, m - 1.5, m + 1.5, 2.85, 3.05, 0.14, 1.1, "b"); }
    facade("bricks", lN, 0, DECK + 0.4, []);
    facade("bricks", lS, 0, DECK + 0.4, [22, 26, 30, 33].map((s) => ({ s0: s - 0.8, s1: s + 0.8, y0: 8.6, y1: 10.2 })).concat([{ s0: 15.2, s1: 19, y0: 0.05, y1: 3.6, door: true }]));
    // Stair box on the deck, and its pale roof
    const [a, b, c, d, t] = [23, 28.2, 10.7, 15.4, 17]; face("bricks", lN, 0, b - a, DECK + 0.4, t); face("bricks", lE, f(d), f(c), DECK + 0.4, t); face("bricks", wall([a, d], [b, d]), 0, b - a, DECK, t); facade("bricks", wall([a, c], [a, d]), DECK, t, [{ s0: 2, s1: 3.1, y0: DECK + 0.1, y1: DECK + 2.3, door: true }]);
    flat("roof", [[a, c], [b, c], [b, d], [a, d]], t - 0.3); rim([[a, c], [a, d], [b, d], [b, c], [a, c]], t - 0.3, t);
  }

  // ---------- bridge over the drive: garage level with a sloping ramp edge, garden deck on top ----------
  {
    const bw = wall([4.6, -14.8], [4.6, 5.8]), be = wall([15.5, 5.8], [15.5, -4.2]);
    flat("concrete", [[4.6, -14.8], [6.7, -14.8], [6.8, -4.2], [15.5, -4.2], [15.5, 5.8], [4.6, 5.8]], 7, 8, true);
    for (const [w, y0, y1] of [[bw, 8.9, 7.4], [be, 7.4, 8.4]]) {
      const z = [[0, 0], [1, 0], [1, 0.2], [0, 0.2]], P = w.at, L = w.L;    // the pale ramp edge, 1.4 m deep, sloping
      quad("concrete", P(0, y0 - 0.4, 0.12), P(L, y1 - 0.4, 0.12), P(L, y1 + 1, 0.12), P(0, y0 + 1, 0.12), z); quad("concrete", P(0, y0 + 1, 0.12), P(L, y1 + 1, 0.12), P(L, y1 + 1, -0.3), P(0, y0 + 1, -0.3), z); quad("concrete", P(0, y0 - 0.4, -0.3), P(L, y1 - 0.4, -0.3), P(L, y1 - 0.4, 0.12), P(0, y0 - 0.4, 0.12), z);
      face("dark", w, 0, L, 7, 13.1, -0.32); const n = Math.round(L / 1.7);
      for (let i = 0; i < n; i++) { const a = i * L / n + 0.07, b = (i + 1) * L / n - 0.07; pane(w, a, b, 10.6, 13, -0.28, pick([0x48605b, 0x3c524e, 0x566f67], rnd(i, w.id, 3))); pane(w, a, b, 8.6, 10.5, -0.28, pick(DARK, rnd(i, w.id, 4))); }
      box("concrete", w, 0, L, 13.1, 14.75, -0.35, 0.1, ""); box("frame", w, 0, L, 14.75, 14.85, -0.4, 0.14);
    }
    for (const u of [5.6, 14.6]) for (const v of [-3.2, 4.6]) columns.push([u, 3.5, v, 0.45, 7]);
  }
  for (let i = 0; i < 6; i++) columns.push([-20.6 + i * 5, 2.8, 6.9, 0.42, 5.6]); for (const u of [17.6, 21.8]) columns.push([u, 2.8, 6.9, 0.42, 5.6]);

  // ---------- north podium deck ----------
  const seat = (u, v, y, a = 1.9, b = 0.62) => seats.push([u, y + 0.2, v, a, b]), fence = (u0, v0, u1, v1, y) => { const w = wall([u0, v0], [u1, v1]), n = Math.round(w.L / 1.9); for (let i = 0; i <= n; i++) { const p = w.at(i * w.L / n, y + 0.6, 0); posts.push([p[0], p[1], p[2], 0.1, 1.2, 0.1]); } for (const y0 of [0.45, 1.08]) box("dark", w, 0, w.L, y + y0, y + y0 + 0.06, -0.03, 0.03, ""); };
  {
    flat("paving", [[-29.5, -63.4], [-23.9, -63.4], [-23.9, -68.1], [6, -68.1], [6.7, -14.8], [-29.5, -14.8]], DECK);
    { const w = wall([-17.6, -67.75], [6, -67.75]); box("kerb", w, 0, w.L, DECK, DECK + 0.42, -0.33, 0, "d"); box("cap", w, 0, w.L, DECK + 0.42, DECK + 0.52, -0.4, 0.06); }
    for (const [u0, u1, v0, v1] of [[-28.9, -28.6, -63.1, -15.1], [-28.6, 4.6, -15.4, -15.1]]) block("kerb", u0, u1, v0, v1, DECK, DECK + 0.45);
    block("kerb", -20.9, 3.7, -67.2, -50.5, DECK, DECK + 0.35); slab("sedum", -17.4, 3.4, -66.9, -50.8, DECK + 0.35, 0.08); slab("sedum", -20.6, -17.4, -63, -50.8, DECK + 0.35, 0.08);   // the square planted roof
    for (let i = 0; i < 60; i++) tufts.push([-19.8 + rnd(i, 1, 3) * 22.4, DECK + 0.44, -62.4 + rnd(i, 2, 3) * 11, 0.7 + rnd(i, 3, 3) * 1.1, i]);
    // Pool, its raised pale deck, loungers and fence
    slab("kerb", -19.2, 0.5, -39.5, -18, DECK, 0.12); block("frame", -17.2, -3, -33.5, -25.1, DECK + 0.12, DECK + 0.2); slab("water", -16.8, -3.4, -33.1, -25.5, DECK + 0.2, 0.03);
    for (let i = 0; i < 3; i++) block("frame", -5.2 - i * 0.45 + 1.3, -4.95 - i * 0.45 + 1.3, -32.8, -25.8, DECK + 0.23, DECK + 0.26);
    for (let i = 0; i < 10; i++) { seat(-15.6 + i * 1.35, -36.4, DECK + 0.12, 0.62, 1.9); seat(-15.6 + i * 1.35, -21.8, DECK + 0.12, 0.62, 1.9); }
    fence(-19.3, -39.6, -19.3, -17.9, DECK); fence(0.6, -17.9, 0.6, -39.6, DECK);
    // Beds, the grilling patio between lawn and pool, the walk along Carpenter, the turf corner
    bed(-18.6, 1.6, -42.6, -40, DECK, 10); slab("court", -14.8, -1.4, -47, -42.9, DECK, 0.06); block("dark", -7.6, -3.2, -46.6, -45.8, DECK + 0.06, DECK + 1); block("dark", -14, -11.2, -46.6, -45.8, DECK + 0.06, DECK + 1); for (const u of [-10.8, -8.6]) block("unit", u, u + 1.4, -44.9, -44.1, DECK + 0.5, DECK + 0.85, "");
    bed(-18.6, 1.6, -50, -47.4, DECK, 9); bed(1.4, 3.6, -47, -43, DECK, 3); bed(-22.6, -19.9, -49.6, -40.4, DECK, 7); bed(-22.6, -19.9, -39.4, -25, DECK, 9); bed(-28.2, -25.2, -56.4, -42.4, DECK, 9); bed(-28.2, -25.2, -41.2, -25, DECK, 10); bed(-18.8, 0.4, -17.3, -15.7, DECK, 10, 0.4); bed(1.5, 3.6, -38.6, -17, DECK, 9, 0.4);
    slab("turf", -28.4, -23, -24.2, -16, DECK, 0.1); for (const v of [-22.4, -20.2, -18]) { seat(-25.7, v, DECK + 0.1, 2.4, 0.9); posts.push([-27.2, DECK + 0.8, v, 0.09, 1.6, 0.09], [-24.2, DECK + 0.8, v, 0.09, 1.6, 0.09]); }
    block("dark", -27.8, -24, -57.8, -57, DECK, DECK + 0.95); seat(-26.4, -60, DECK, 2.2, 1); for (const v of [-52, -46, -38, -31]) seat(-24.1, v, DECK, 0.55, 1.9);
    for (const v of [-37, -31, -25]) { block("court", 4.9, 6.1, v, v + 1.2, DECK, DECK + 0.75, ""); }
  }

  // ---------- south podium deck ----------
  {
    flat("paving", [[4.6, -14.8], [6.7, -14.8], [6.8, -4.2], [15.5, -4.2], [15.5, 5.8], [23, 5.8], [23, 10.7], [28.2, 10.7], [28.2, 43.7], [-6.6, 43.7], [-9.1, 41.4], [-9.1, 14], [-21.9, 14], [-21.9, 5.8], [4.6, 5.8]], DECK + 0.01);
    for (const [u0, u1, v0, v1] of [[-6.4, 27.9, 43.3, 43.6], [27.8, 28.1, 15.4, 43.3], [-21.6, 4.4, 6.1, 6.4], [15.8, 22.7, 6.1, 6.4]]) block("kerb", u0, u1, v0, v1, DECK, DECK + 0.45);
    slab("bed", -21.4, 4, 6.5, 13.6, DECK, 0.3); slab("bed", -8.8, 4, 13.6, 24, DECK, 0.3); for (let i = 0; i < 46; i++) { const s = 0.35 + rnd(i, 1, 9) * 0.45, west = i < 26; shrubs.push([(west ? -20.6 : -8) + rnd(i, 2, 9) * (west ? 14 : 11), DECK + 0.32 + s * 0.35, west ? 7.2 + rnd(i, 3, 9) * 5.6 : 14.2 + rnd(i, 3, 9) * 9, s]); }
    for (let i = 0; i < 9; i++) slab("kerb", -6.5 + i * 1.2, -5.7 + i * 1.2, 15.6 + Math.sin(i / 2) * 0.5, 16.2 + Math.sin(i / 2) * 0.5, DECK + 0.3, 0.07); for (const [u, v] of [[-7, 10], [-5, 10], [-6, 11.6]]) block("court", u, u + 1.1, v, v + 1, DECK + 0.3, DECK + 0.75, "");
    bed(-6.2, 3.2, 26, 38.4, DECK, 0, 0.4, "sedum"); bed(-6, 4, 40.6, 43.2, DECK, 6);                    // the square lawn and the bed south of it
    // East of the main walk: two long gray courts between beds, a seating court, then the planted roof over the Morgan wing
    for (const u of [9.6, 13.4]) { block("kerb", u, u + 3, 27, 41, DECK, DECK + 0.3); slab("court", u + 0.2, u + 2.8, 27.2, 40.8, DECK + 0.3, 0.05); }
    bed(7.4, 9.2, 24.4, 42.6, DECK, 9, 0.4); bed(16.8, 19.4, 16.4, 42.6, DECK, 12); bed(7.4, 9, 11, 22, DECK, 6, 0.4); bed(16.2, 22.4, 6.8, 10, DECK, 6);
    slab("kerb", 9.4, 16.2, 12.4, 22.6, DECK, 0.1); for (const [u, v] of [[10.6, 14], [13.4, 14], [10.6, 18.4], [13.4, 18.4]]) { block("court", u, u + 1.8, v, v + 0.8, DECK + 0.1, DECK + 0.55, ""); block("court", u, u + 0.7, v + 1.2, v + 2.6, DECK + 0.1, DECK + 0.5, ""); }
    block("kerb", 20, 27.6, 16, 43, DECK, DECK + 0.35); slab("sedum", 20.3, 27.3, 16.3, 42.7, DECK + 0.35, 0.08); for (let i = 0; i < 40; i++) tufts.push([21.2 + rnd(i, 1, 5) * 5.2, DECK + 0.44, 17.4 + rnd(i, 2, 5) * 24, 0.7 + rnd(i, 3, 5), i]);
    // Bridge garden: a long table in a fenced court, beds at both sides
    slab("kerb", 7.4, 13.8, -2.6, 4.4, DECK, 0.1); block("dark", 8.8, 12.4, 0, 1.6, DECK + 0.1, DECK + 0.85); for (let i = 0; i < 4; i++) { seat(9.2 + i * 0.95, -0.7, DECK + 0.1, 0.5, 0.5); seat(9.2 + i * 0.95, 2.3, DECK + 0.1, 0.5, 0.5); }
    bed(14, 15.1, -3.8, 5.4, DECK, 5, 0.35); fence(7.2, -3.4, 7.2, 4.8, DECK); fence(7.2, 4.8, 13.8, 4.8, DECK);
  }

  // ---------- ground: sidewalks, brick-paved drive, beds, young street trees ----------
  {
    const D0 = -7.4, D1 = 2.2, W0 = -35.6, W1 = 33.8;
    flat("walk", [[W0, -73.2], [W1, -73.2], [W1, D0], [W0, D0]], 0.1); flat("drive", [[W0, D0], [W1, D0], [W1, D1], [W0, D1]], 0.06);
    flat("walk", [[W0, D1], [W1, D1], [W1, 47.5], [13.5, 47.5], [6.9, 55.6], [-7.4, 71.4], [-10.2, 74.3], [W0, 51.3]], 0.1);
    for (const v of [D0, D1]) block("concrete", W0, W1, v - 0.12, v + 0.12, 0, 0.16); slab("drive", -34.4, -25.6, D1 + 0.12, 6.4, 0.1, 0.05);
    bed(-26, -8, -10.4, -8.6, 0.1, 9, 0.4); bed(-5, 3, -10.4, -8.6, 0.1, 4, 0.4); bed(-15, -3, 3.2, 4.8, 0.1, 6, 0.4); bed(17, 26, 3, 4.6, 0.1, 5, 0.4);
    for (let i = 0; i < 9; i++) posts.push([-32 + i * 4, 0.6, D1 + 0.5, 0.16, 1, 0.16]);
    const pit = (u, v, along, l = 4.6) => { const a = along ? l / 2 : 0.8, b = along ? 0.8 : l / 2; bed(u - a, u + a, v - b, v + b, 0.02, 2, 0.3); trees.push([u, v]); };
    for (const v of [-56, -47, -38, -29, -20, 18, 27, 36, 45]) pit(-34, v, false); for (const u of [-14, -4, 6, 16]) pit(u, -71.4, true); for (const v of [-57, -31, -15, 17, 32, 40]) pit(32.1, v, false); pit(-25, 58.4, true, 1.8); pit(-16.4, 66.2, true, 1.8);
  }

  // ---------- put it together ----------
  for (const [name, bag] of Object.entries(bags)) {
    if (!bag.length) continue;
    const g = new THREE.BufferGeometry(), p = new Float32Array(bag.length * 3), n = new Float32Array(bag.length * 3), t = new Float32Array(bag.length * 2);
    bag.forEach(([a, uv, m], i) => { p.set(a, i * 3); n.set([m.x, m.y, m.z], i * 3); t.set(uv, i * 2); });
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); g.setAttribute("uv", new THREE.BufferAttribute(t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = `spoke-${name}`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
  const instances = (name, geo, m, list, place, tint) => {
    const mesh = new THREE.InstancedMesh(geo, m, list.length); mesh.name = `spoke-${name}`;
    list.forEach((o, i) => { const [pos, turn, size] = place(o, i); mesh.setMatrixAt(i, M.compose(new THREE.Vector3(...pos), Q.setFromAxisAngle(UP, turn), new THREE.Vector3(...size))); if (tint) mesh.setColorAt(i, col.set(tint(o, i))); });
    mesh.castShadow = name !== "panes"; mesh.receiveShadow = true; root.add(mesh);
  };
  const plain = (name) => { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0 }); m.name = `spoke-${name}`; return m; };
  const cube = new THREE.BoxGeometry(1, 1, 1), tube = new THREE.CylinderGeometry(1, 1, 1, 14), ball = new THREE.IcosahedronGeometry(1, 0), leaf = plain("leaf");
  instances("panes", new THREE.PlaneGeometry(1, 1), plain("panes"), panes, (o) => [o.w.at(o.s, o.y, o.d), Math.atan2(-o.w.e[1], o.w.e[0]), [o.W, o.H, 1]], (o) => o.color);
  instances("fans", tube, mats.dark, fans, ([x, y, z, r, h]) => [[x, y, z], 0, [r, h, r]]);
  instances("rings", tube, mats.unit, rings, ([x, y, z, r, h]) => [[x, y, z], 0, [r, h, r]]);
  instances("columns", tube, mats.concrete, columns, ([x, y, z, r, h]) => [[x, y, z], 0, [r, h, r]]);
  instances("seats", cube, mats.kerb, seats, ([x, y, z, a, b]) => [[x, y, z], 0, [a, 0.4, b]]);
  instances("posts", cube, mats.dark, posts, ([x, y, z, a, b, c]) => [[x, y, z], 0, [a, b, c]]);
  instances("tufts", new THREE.CylinderGeometry(0.4, 0.5, 0.1, 7), leaf, tufts, ([x, y, z, s, i]) => [[x, y, z], i, [s, 1, s * 0.7]], ([, , , , i]) => pick([0x5d6636, 0x6f6c3d, 0x57502f, 0x4f5c30], rnd(i, 3)));
  instances("shrubs", ball, leaf, shrubs, ([x, y, z, s], i) => [[x, y, z], i, [s, s * 0.8, s]], (o, i) => pick([0x5c7040, 0x6d7a48, 0x4e6238, 0x7d7a4c, 0x807050], rnd(i, 4)));
  instances("trunks", new THREE.CylinderGeometry(0.07, 0.11, 1, 6), mats.trunk, trees, ([u, v]) => [[u, 1.7, v], 0, [1, 3, 1]]);
  const crowns = trees.flatMap(([u, v], i) => [0, 1, 2, 3, 4].map((k) => { const a = k * 1.6 + i, r = k ? 0.75 : 0, s = (k ? 0.8 : 1.15) * (0.85 + 0.3 * rnd(i, k)); return [u + Math.cos(a) * r, 3.7 + (k ? rnd(i, k, 2) * 0.9 : 0.8), v + Math.sin(a) * r, s]; }));
  instances("leaves", new THREE.IcosahedronGeometry(1, 1), leaf, crowns, ([x, y, z, s], i) => [[x, y, z], i, [s, s * 1.15, s]], (o, i) => pick([0x5f7d43, 0x6b8a4c, 0x557239, 0x748f55], rnd(i, 5)));
  return root;
}
