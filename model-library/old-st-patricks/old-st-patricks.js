/*
 * The block of Old St. Patrick's Church, 700 W. Adams St, Chicago (1856, Carter & Bauer), between Adams, Desplaines and Monroe: the church with
 * its two unlike spires, the rectory, the covered walk, the Frances Xavier Warde School, the Cardinal Bernardin Archives and Records Center and
 * the brick corner building at 703 W. Monroe. Existing buildings, for Chicago Cityscape's Real-Time Development Map.
 *
 * Local metres: x east, y up, z south; y = 0 is the walk at the church door. Drawn in feet in the block's own frame: u east, v north, h up,
 * turned 1.14 degrees from true north, the way the lot lines and the church run.
 *
 *   MEASURED
 *   - Church: the Historic American Buildings Survey's 1963 photogrammetric plan and front elevation (plan, towers, windows, doors, steps),
 *     placed by the towers in the 2018 and 2022 LiDAR. Roof ridge 59.3 ft (18.1 m), LiDAR.
 *   - South spire: 126 ft to the top of its finial (HABS; LiDAR's highest point 129.9 ft is on the cross), 133 ft (40.5 m) to the top of today's
 *     cross, solved from a camera fitted to a 2020 photo. North tower: 99 ft (30.2 m), solved the same way (LiDAR 96.2 ft).
 *   - The other buildings: outlines and roof heights from the 2022 LiDAR and the County's 2025 aerial; trees from the same.
 *   SCALED FROM PHOTOS: the church's sides and back, the front gable, the rectory, the archives' west side, the school's and 703's fronts.
 *   ASSUMED: the archives' north entrance, east side and south windows, the school's lower west windows, south and north walls, the church's
 *     north side (as the south), 703's west side, planting, lamps, light aging. The ground is level here; the yard really lies 1 to 3 ft lower.
 *
 * Sources: old-st-patricks.md. Triangles and materials: old-st-patricks.json.
 *
 *   import { buildOldStPatricks } from "../model-library/old-st-patricks/old-st-patricks.js";
 *   scene.add(buildOldStPatricks({ THREE, origin: city.origin }));
 */

const FT = 0.3048, TURN = 1.14 * Math.PI / 180, CT = Math.cos(TURN), ST = Math.sin(TURN);
export const OLD_ST_PATRICKS_CENTRE = [-87.644561, 41.8796305];                 // u = v = 0
export const OLD_ST_PATRICKS_BBOX = [-87.64498, 41.8793, -87.64411, 41.88046];  // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

const LOT = [[-104, -114], [109, -114], [115.5, -111.5], [118, -105], [118, 293.6], [-106, 293.6], [-106, 270], [-100.5, 120], [-100.5, -20]];
const FOOT = {                                                                 // building outlines, counterclockwise from above
  church: [[-59.6, -77.1], [-49.4, -86.2], [-43.1, -86.2], [-43.1, -98.7], [-26, -98.7], [-26, -102], [80, -102], [80, -106], [98, -106], [98, -33], [80, -33], [80, -37], [-26, -37], [-43.1, -40], [-43.1, -53], [-49.4, -53], [-59.6, -62.6]],
  rectory: [[-100.2, -88], [-84, -93.5], [-61, -93.5], [-61, -18.3], [-100.2, -18.3]],
  walk: [[73, -33], [86, -33], [86, 31], [73, 31]],
  school: [[5, 25], [62, 25], [62, 31], [95, 31], [97.4, 50], [97.4, 221.6], [5, 221.6]],
  corner: [[7, 221.6], [97.4, 221.6], [97.4, 293], [7, 293]],
  archives: [[-92.6, 124.5], [-2.4, 124.5], [-2.4, 293], [-104.8, 293], [-104.8, 271], [-92.6, 271]],
};
const xz = ([u, v]) => [(u * CT - v * ST) * FT, -(u * ST + v * CT) * FT];
const rings = (list, origin) => {
  const cx = (OLD_ST_PATRICKS_CENTRE[0] - origin[0]) * KX(origin[1]), cz = (origin[1] - OLD_ST_PATRICKS_CENTRE[1]) * KY;
  return list.map((r) => [...r, r[0]].flatMap((p) => { const [x, z] = xz(p); return [x + cx, z + cz]; }));
};
// Closed rings of local metres [x, z, ...] from `origin`: the whole site, and the buildings the map should replace
export function oldStPatricksSite(origin = OLD_ST_PATRICKS_CENTRE) { return rings([LOT], origin); }
export function oldStPatricksBuildingFootprints(origin = OLD_ST_PATRICKS_CENTRE) { return rings(Object.values(FOOT), origin); }

const rng = (seed) => () => {                                                  // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export function buildOldStPatricks({ THREE, origin = OLD_ST_PATRICKS_CENTRE, trees = true } = {}) {
  const root = new THREE.Group(); root.name = "old-st-patricks";
  root.position.set((OLD_ST_PATRICKS_CENTRE[0] - origin[0]) * KX(origin[1]), 0, (origin[1] - OLD_ST_PATRICKS_CENTRE[1]) * KY);
  const body = new THREE.Group(); body.name = "old-st-patricks-body"; body.rotation.y = TURN; body.scale.setScalar(FT); root.add(body);

  // ------------------------------------------------------------------ looks
  const hasDom = typeof document !== "undefined";
  const tone = (hex, k) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();
  // a canvas texture covering w by h feet; atlas textures use uvs from 0 to 1 instead
  const canvas = (cw, ch, draw, w = 1, h = 1) => {
    if (!hasDom) return null;
    const c = document.createElement("canvas"); c.width = cw; c.height = ch; draw(c.getContext("2d"), cw, ch);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h); t.anisotropy = 8;
    if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const mats = {};
  const mat = (name, color, map = null, extra = {}) => { mats[name] = new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, map, roughness: 0.9, metalness: 0, ...extra }); mats[name].name = name; return name; };
  // soft stains, darker and lighter, that wrap at the tile's edges
  const stains = (g, W, H, r, n, a) => { for (let i = 0; i < n; i++) { const x = r() * W, y = r() * H, q = 30 + r() * 110; for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) { const v = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, q); const c = i % 3 ? "38,30,20" : "255,240,210"; v.addColorStop(0, `rgba(${c},${a})`); v.addColorStop(1, `rgba(${c},0)`); g.fillStyle = v; g.fillRect(x + dx - q, y + dy - q, 2 * q, 2 * q); } } };
  // brickwork: 16 ft by 12 ft, 54 courses; `odd` is the share of off-color bricks
  const brick = (hex, mortar, seed, spread, odd = [], share = 0) => canvas(1024, 756, (g) => {
    const r = rng(seed); g.fillStyle = mortar; g.fillRect(0, 0, 1024, 756);
    for (let j = 0; j < 54; j++) for (let i = 0; i < 24; i++) { const x = i * 42.667 + (j % 2) * 21.33, c = odd.length && r() < share ? odd[Math.floor(r() * odd.length)] : hex; g.fillStyle = tone(c, 1 - spread + r() * spread * 2); g.fillRect(x + 1, j * 14 + 1, 40.6, 12); if (x > 982) g.fillRect(x - 1023, j * 14 + 1, 40.6, 12); }
    stains(g, 1024, 756, r, 26, 0.07);
  }, 16, 12);
  mat("buff brick", 0xc4ad7e, brick(0xc9b283, "#ab986f", 3, 0.09, [0xaa9163, 0xd8c497], 0.22));
  mat("tan brick", 0xa89572, brick(0xad9a78, "#94866a", 5, 0.12, [0x8a7455, 0xc2b08d], 0.3));
  mat("belfry brick", 0x8a4531, brick(0x91492f, "#7a4a38", 7, 0.09));
  mat("rectory brick", 0x8a4234, brick(0x86463a, "#7d4a3e", 9, 0.08, [0x72382d], 0.2));
  mat("common brick", 0x94806a, brick(0x9b856a, "#8c7e6a", 11, 0.14, [0x7a5f49, 0xb7a488, 0x8f6a50], 0.4));
  mat("reused brick", 0xb09a7e, brick(0xb39c7e, "#a5967e", 13, 0.12, [0xd0c2a8, 0x937458, 0xc4a98a], 0.5));
  mat("school brick", 0xab8f68, brick(0xbf9f76, "#a08b6c", 15, 0.07, [0x9d8059], 0.15));
  mat("archives brick", 0xb68c66, brick(0xbd9169, "#a78c70", 17, 0.11, [0xa0714e, 0xcfae88], 0.3));
  mat("corner brick", 0x6c3d32, brick(0x743f33, "#634138", 19, 0.1, [0x5c3029], 0.25));
  const blocks = (hex, joint, seed, cols, rows, w, h, spread, slip = true) => canvas(768, 768, (g) => {
    const r = rng(seed), a = 768 / cols, b = 768 / rows; g.fillStyle = joint; g.fillRect(0, 0, 768, 768);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = i * a + (slip && j % 2 ? a / 2 : 0); g.fillStyle = tone(hex, 1 - spread + r() * 2 * spread); g.fillRect(x + 1.5, j * b + 1.5, a - 3, b - 3); if (x + a > 768) g.fillRect(x - 766.5, j * b + 1.5, a - 3, b - 3); }
    stains(g, 768, 768, r, 16, 0.07);
  }, w, h);
  mat("base stone", 0xbfb7a4, blocks(0xc4bca9, "#a19a89", 21, 5, 9, 14, 12, 0.07));
  mat("limestone panels", 0xcdbd9c, blocks(0xcfbf9f, "#b7a88a", 23, 5, 6, 25, 21, 0.045));
  mat("limestone", 0xd2c9b4); mat("cream paint", 0xddd1a8); mat("white stone", 0xe2d9c4);
  const seams = (hex, seed, n, w, h, streak) => canvas(512, 512, (g) => {
    const r = rng(seed), p = 512 / n; for (let i = 0; i < n; i++) { g.fillStyle = tone(hex, 0.94 + r() * 0.12); g.fillRect(i * p, 0, p, 512); }
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "20,40,32" : "190,225,205"},${streak * r()})`; g.fillRect(r() * 512, r() * 400, 2 + r() * 10, 80 + r() * 300); }
    for (let i = 0; i < n; i++) { g.fillStyle = tone(hex, 0.68); g.fillRect(i * p - 2, 0, 4, 512); g.fillStyle = tone(hex, 1.16); g.fillRect(i * p + 2, 0, 2, 512); }
  }, w, h);
  mat("copper", 0x55967c, seams(0x50876f, 25, 6, 9, 24, 0.12), { roughness: 0.75, metalness: 0.1 });
  mat("dark copper", 0x2f463e); mat("dome metal", 0x716c68, seams(0x78726d, 27, 6, 12, 12, 0.05), { roughness: 0.62, metalness: 0.2 });
  mat("vault roof", 0x7d8a7e, seams(0x829084, 29, 8, 12, 30, 0.04), { roughness: 0.7, metalness: 0.1 });
  const shingles = (hex, seed) => canvas(512, 512, (g) => { const r = rng(seed); for (let j = 0; j < 32; j++) for (let i = 0; i < 16; i++) { g.fillStyle = tone(hex, 0.84 + r() * 0.3); g.fillRect(i * 32 + (j % 2) * 16, j * 16, 32, 16); g.fillRect(i * 32 + (j % 2) * 16 - 512, j * 16, 32, 16); g.fillStyle = "rgba(20,18,16,.28)"; g.fillRect(i * 32, j * 16, 32, 2); } stains(g, 512, 512, r, 10, 0.08); }, 14, 14);
  mat("church shingles", 0x7c756a, shingles(0x837b6f, 31)); mat("dark shingles", 0x4a4440, shingles(0x504944, 33));
  const flatRoof = (hex, seed) => canvas(512, 512, (g) => { const r = rng(seed); g.fillStyle = tone(hex, 1); g.fillRect(0, 0, 512, 512); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(60,56,48,${0.05 + r() * 0.08})`; g.fillRect(0, i * 57, 512, 3); } stains(g, 512, 512, r, 24, 0.09); }, 36, 36);
  mat("gravel roof", 0xa7a18f, flatRoof(0xaca693, 35)); mat("dark roof", 0x86807a, flatRoof(0x8b857d, 37)); mat("white roof", 0xc9c2b4, flatRoof(0xcfc8ba, 39));
  // windows: eight sash windows side by side, each a little different
  const atlas = (cell, n, draw) => canvas(cell * n, 256, (g) => { for (let i = 0; i < n; i++) { g.save(); g.translate(i * cell, 0); g.beginPath(); g.rect(0, 0, cell, 256); g.clip(); draw(g, i, cell); g.restore(); } });
  const pane = (frame, seed, bars) => atlas(96, 8, (g, i, w) => { const r = rng(seed + i), k = 0.8 + r() * 0.35, v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, tone(0x72838e, k)); v.addColorStop(0.55, tone(0x4a565e, k)); v.addColorStop(1, tone(0x343b40, k)); g.fillStyle = v; g.fillRect(0, 0, w, 256);
    if (r() < 0.55) { g.fillStyle = "rgba(216,212,198,.55)"; g.fillRect(0, 0, w, 30 + r() * 110); } g.fillStyle = "rgba(210,226,236,.14)"; g.beginPath(); g.moveTo(w * 0.3, 0); g.lineTo(w * 0.75, 0); g.lineTo(w * 0.25, 256); g.lineTo(0, 256); g.lineTo(0, 170); g.fill();
    g.fillStyle = frame; g.fillRect(0, 0, 9, 256); g.fillRect(w - 9, 0, 9, 256); g.fillRect(0, 0, w, 8); g.fillRect(0, 246, w, 10); for (const [x, y, a, b] of bars) g.fillRect(x * w, y * 256, a * w, b * 256); });
  const glossy = { roughness: 0.55, metalness: 0.05 };
  mat("sash windows", 0x4d5960, pane("#c9c0ac", 41, [[0, 0.48, 1, 0.045]]), glossy);
  mat("dark windows", 0x434d54, pane("#2c2a29", 51, [[0, 0.5, 1, 0.035]]), glossy);
  mat("school windows", 0x4d5b62, pane("#4b443c", 61, [[0.47, 0, 0.06, 1], [0, 0.3, 1, 0.03], [0, 0.66, 1, 0.03]]), glossy);
  // leaded glass seen from outside by day: gray-green, with a hint of its colors
  mat("stained glass", 0x5f6660, atlas(192, 4, (g, i, w) => { const r = rng(71 + i), pal = ["#5e6b66", "#6d7a78", "#54605e", "#7a7b6a", "#6a5f6c", "#5b6f7c", "#7d6d58"]; g.fillStyle = "#59635f"; g.fillRect(0, 0, w, 256);
    for (let b = 0; b < 16; b++) for (let a = 0; a < 6; a++) { g.fillStyle = pal[Math.floor(r() * pal.length)]; g.globalAlpha = 0.55; g.fillRect(a * w / 6, b * 16, w / 6, 16); } g.globalAlpha = 1; g.strokeStyle = "#2f3331"; g.lineWidth = 2.5; for (let b = 1; b < 9; b++) { g.beginPath(); g.moveTo(0, b * 28); g.lineTo(w, b * 28); g.stroke(); }
    g.lineWidth = 3; g.strokeStyle = "#8f978f"; for (const [x, y, q] of [[0.5, 0.12, 0.34], [0.5, 0.42, 0.26], [0.5, 0.76, 0.32]]) { g.beginPath(); g.ellipse(x * w, y * 256, q * w, q * 128, 0, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, 256); g.stroke(); }), glossy);
  mat("dark", 0x26231f); mat("iron", 0x2b2a29); mat("bronze", 0x5c5046); mat("steel", 0xc3c6c8, null, { roughness: 0.5, metalness: 0.2 }); mat("louvers", 0x3f454b, canvas(64, 64, (g) => { g.fillStyle = "#3b4147"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#565d63"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 16, 64, 5); }, 3, 3));
  mat("red doors", 0x78302a, atlas(128, 1, (g, i, w) => { g.fillStyle = "#7b322b"; g.fillRect(0, 0, w, 256); g.fillStyle = "#5a211c"; for (const x of [0.06, 0.29, 0.56, 0.79]) for (const y of [0.06, 0.36, 0.68]) g.fillRect(x * w, y * 256, 0.15 * w, 0.25 * 256); g.fillStyle = "#2a1411"; g.fillRect(w / 2 - 2, 0, 4, 256); g.fillStyle = "#c2a45c"; g.fillRect(w * 0.44, 128, 4, 22); g.fillRect(w * 0.53, 128, 4, 22); }));
  mat("brown doors", 0x5d4032, atlas(128, 1, (g, i, w) => { g.fillStyle = "#624435"; g.fillRect(0, 0, w, 256); g.fillStyle = "#4a3126"; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) g.fillRect(a * 32 + 4, b * 64 + 5, 24, 54); g.fillStyle = "#39465066"; for (let a = 0; a < 4; a++) g.fillRect(a * 32 + 5, 70, 22, 20); }));
  const paving = (hex, seed, n, w) => canvas(512, 512, (g) => { const r = rng(seed), p = 512 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = tone(hex, 0.95 + r() * 0.09); g.fillRect(i * p, j * p, p, p); } g.fillStyle = "rgba(70,66,60,.35)"; for (let i = 0; i < n; i++) { g.fillRect(i * p, 0, 2, 512); g.fillRect(0, i * p, 512, 2); } stains(g, 512, 512, r, 14, 0.05); }, w, w);
  mat("sidewalk", 0xbab4a8, paving(0xbfb9ad, 81, 6, 30)); mat("drive", 0xa9a498, paving(0xaea99d, 83, 2, 30));
  const grass = (hex, seed) => canvas(256, 256, (g) => { const r = rng(seed); g.fillStyle = tone(hex, 1); g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { g.fillStyle = tone(hex, 0.82 + r() * 0.36); g.fillRect(r() * 256, r() * 256, 2, 4); } }, 20, 20);
  mat("lawn", 0x7f8f5c, grass(0x84955f, 85)); mat("play turf", 0x4f7f55, grass(0x52845a, 87)); mat("mulch", 0x5a4636);
  mat("bark", 0x5f5145); mat("leaves", 0x5f8046); mat("dark leaves", 0x4a6a40); mat("shrub", 0x4c6b3d); mat("lamp glass", 0xf0ead8);
  const ATLAS = { "sash windows": 8, "dark windows": 8, "school windows": 8, "stained glass": 4, "red doors": 1, "brown doors": 1 };

  // ------------------------------------------------------------------ geometry, merged into one mesh per look; points are [u, v, h] in feet
  const B = {}; const buf = (m) => (B[m] ||= { p: [], n: [], t: [] });
  const vert = (T, [u, v, h], n, t) => { T.p.push(u, h, -v); T.n.push(n[0], n[2], -n[1]); T.t.push(t[0], t[1]); };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); };
  const autoUV = (n) => { if (Math.abs(n[2]) > 0.95) return (q) => [q[0], q[1]]; const l = Math.hypot(n[0], n[1]) || 1, a = [-n[1] / l, n[0] / l], k = 1 / Math.max(0.3, Math.sqrt(1 - n[2] * n[2])); return (q) => [q[0] * a[0] + q[1] * a[1], q[2] * k]; };
  const tri = (m, a, b, c, uv, nn) => { const n = unit(cross(sub(b, a), sub(c, a))), f = uv || autoUV(n), T = buf(m); [a, b, c].forEach((q, i) => vert(T, q, nn ? nn[i] : n, f(q))); };   // counterclockwise from outside
  const quad = (m, a, b, c, d, uv, nn) => { const n = unit(cross(sub(c, a), sub(d, b))), f = uv || autoUV(n); tri(m, a, b, c, f, nn && [nn[0], nn[1], nn[2]]); tri(m, a, c, d, f, nn && [nn[0], nn[2], nn[3]]); };
  const V2 = (r) => r.map(([x, y]) => new THREE.Vector2(x, y));
  const area = (r) => r.reduce((s, p, i) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  const ccw = (r) => (area(r) < 0 ? r.slice().reverse() : r);
  const fill = (outline, holes, put) => { const o = ccw(outline), hs = holes.map((h) => ccw(h).slice().reverse()), all = [...o, ...hs.flat()]; for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(V2(o), hs.map(V2))) put(...(area([all[a], all[b], all[c]]) > 0 ? [all[a], all[b], all[c]] : [all[a], all[c], all[b]])); };
  const flat = (m, ring, h, down = false, holes = []) => fill(ring, holes, (a, b, c) => { const P = (q) => [q[0], q[1], h]; down ? tri(m, P(a), P(c), P(b)) : tri(m, P(a), P(b), P(c)); });
  // a wall's own frame from plan point a to b, left to right as seen from outside: s along it, h up, o feet out from it
  const F = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [t[1], -t[0]], at = (s, h, o = 0) => [a[0] + t[0] * s + n[0] * o, a[1] + t[1] * s + n[1] * o, h];
    const r = rng(Math.round(Math.abs(a[0] * 31 + a[1] * 17 + b[0] * 7) * 10) + 1);
    const f = { L, at,
      // the glass or door in an opening, its picture stretched to the opening
      face: (m, pts, o) => { const s = pts.map((p) => p[0]), h = pts.map((p) => p[1]), s0 = Math.min(...s), s1 = Math.max(...s), h0 = Math.min(...h), h1 = Math.max(...h), N = ATLAS[m], c = N ? Math.floor(r() * N) : 0; fill(pts, [], (p, q, w) => { if (!N) return tri(m, at(...p, o), at(...q, o), at(...w, o)); const T = buf(m), nn = [n[0], n[1], 0]; for (const k of [p, q, w]) vert(T, at(...k, o), nn, [(c + (k[0] - s0) / (s1 - s0)) / N, (k[1] - h0) / (h1 - h0)]); }); },
      // a wall with real openings: { pts, d (depth), m (what stands in it, or none), r (the reveal's look) }
      wall: (m, outline, open = [], o = 0) => { fill(outline, open.map((q) => q.pts), (p, q, w) => tri(m, at(...p, o), at(...q, o), at(...w, o))); for (const q of open) { const c = ccw(q.pts), d = q.d ?? 0.5; c.forEach((p, i) => { const e = c[(i + 1) % c.length]; quad(q.r || m, at(...p, o), at(...e, o), at(...e, o - d), at(...p, o - d)); }); if (q.m) f.face(q.m, c, o - d); } },
      // a shape standing off the wall from o0 to o1
      raise: (m, outline, o0, o1, back = false) => { const c = ccw(outline); fill(c, [], (p, q, w) => { tri(m, at(...p, o1), at(...q, o1), at(...w, o1)); if (back) tri(m, at(...p, o0), at(...w, o0), at(...q, o0)); }); c.forEach((p, i) => { const e = c[(i + 1) % c.length]; quad(m, at(...e, o1), at(...p, o1), at(...p, o0), at(...e, o0)); }); },
      bar: (m, s0, s1, h0, h1, o0, o1) => f.raise(m, [[s0, h0], [s1, h0], [s1, h1], [s0, h1]], o0, o1),
      // a round hood over an arch, from radius r0 to r1, with short feet
      hood: (m, s, h, r0, r1, o0, o1, leg = 0, feet = 0, n = 10) => { const A = []; for (let i = 0; i <= n; i++) { const q = Math.PI * i / n; A.push([Math.cos(q), Math.sin(q)]); } const out = A.map(([c, k]) => [s + c * r1, h + k * r1]), inn = A.map(([c, k]) => [s + c * r0, h + k * r0]); for (let i = 0; i < n; i++) f.raise(m, [out[i], out[i + 1], inn[i + 1], inn[i]], o0, o1); for (const g of [-1, 1]) { if (leg) f.bar(m, Math.min(s + g * r0, s + g * r1), Math.max(s + g * r0, s + g * r1), h - leg, h, o0, o1); if (feet) f.bar(m, Math.min(s + g * (r0 - 0.1), s + g * (r1 + 0.2)), Math.max(s + g * (r0 - 0.1), s + g * (r1 + 0.2)), h - leg - feet, h - leg, o0, o1 + 0.15); } },
    }; return f;
  };
  const rect = (s0, s1, h0, h1) => [[s0, h0], [s1, h0], [s1, h1], [s0, h1]];
  const arched = (s, w, h0, spring, n = 8, rise = w / 2) => { const p = [[s - w / 2, h0], [s + w / 2, h0]]; for (let i = 0; i <= n; i++) { const a = Math.PI * i / n; p.push([s + Math.cos(a) * w / 2, spring + Math.sin(a) * rise]); } return p; };
  const disc = (s, h, r, n = 14) => Array.from({ length: n }, (_, i) => [s + Math.cos(2 * Math.PI * i / n) * r, h + Math.sin(2 * Math.PI * i / n) * r]);
  const box = (m, u0, v0, h0, u1, v1, h1, bottom = false) => { const c = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]; c.forEach((p, i) => { const q = c[(i + 1) % 4]; quad(m, [...p, h0], [...q, h0], [...q, h1], [...p, h1]); }); flat(m, c, h1); if (bottom) flat(m, c, h0, true); };
  const tube = (m, a, b, r0, r1 = r0, n = 6) => { const d = unit(sub(b, a)), x = unit(cross(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1])), y = cross(d, x), P = (c, r, i) => { const q = 2 * Math.PI * i / n; return [0, 1, 2].map((k) => c[k] + (x[k] * Math.cos(q) + y[k] * Math.sin(q)) * r); }, N = (i) => unit(sub(P(a, 1, i), a)); for (let i = 0; i < n; i++) quad(m, P(a, r0, i), P(a, r0, i + 1), P(b, r1, i + 1), P(b, r1, i), null, [N(i), N(i + 1), N(i + 1), N(i)]); };
  // a turned shape round (u, v): profile of [radius, height] from the bottom up
  const lathe = (m, [u, v], prof, n = 16) => { for (let j = 0; j + 1 < prof.length; j++) { const [r0, h0] = prof[j], [r1, h1] = prof[j + 1], l = Math.hypot(r1 - r0, h1 - h0) || 1, nr = (h1 - h0) / l, nh = (r0 - r1) / l; for (let i = 0; i < n; i++) { const A = [i, i + 1].map((k) => 2 * Math.PI * k / n), P = (q, r, h) => [u + Math.cos(q) * r, v + Math.sin(q) * r, h], N = A.map((q) => [Math.cos(q) * nr, Math.sin(q) * nr, nh]), uv = (q) => [Math.atan2(q[1] - v, q[0] - u) * Math.max(r0, r1), q[2]]; const uu = [A[0], A[1]].map((q) => q * Math.max(r0, r1)); const T = buf(m), a = P(A[0], r0, h0), b = P(A[1], r0, h0), c = P(A[1], r1, h1), d = P(A[0], r1, h1); void uv; if (r0 > 0.001) { vert(T, a, N[0], [uu[0], h0]); vert(T, b, N[1], [uu[1], h0]); vert(T, c, N[1], [uu[1], h1]); } if (r1 > 0.001) { vert(T, a, N[0], [uu[0], h0]); vert(T, c, N[1], [uu[1], h1]); vert(T, d, N[0], [uu[0], h1]); } } } };
  // eight-sided work: corners of an octagon `w` across its flat sides; face k looks toward 45k degrees (0 east, 6 south)
  const oct = ([u, v], w) => Array.from({ length: 8 }, (_, k) => { const a = (k - 0.5) * Math.PI / 4, r = w / 2 / Math.cos(Math.PI / 8); return [u + Math.cos(a) * r, v + Math.sin(a) * r]; });
  const octFaces = (c, w) => { const p = oct(c, w); return p.map((q, k) => F(q, p[(k + 1) % 8])); };
  const octRing = (m, c, w0, h0, w1, h1) => { const p = oct(c, w0), q = oct(c, w1); for (let k = 0; k < 8; k++) { const j = (k + 1) % 8, mid = (x) => [(x[k][0] + x[j][0]) / 2, (x[k][1] + x[j][1]) / 2], a = Math.PI * k / 4, uv = (z) => [-(z[0] - mid(p)[0]) * Math.sin(a) + (z[1] - mid(p)[1]) * Math.cos(a), z[2]]; quad(m, [...p[k], h0], [...p[j], h0], [...q[j], h1], [...q[k], h1], uv); } };
  const octBand = (m, c, w, h0, h1, over) => { octRing(m, c, w, h0, w, h1); flat(m, oct(c, w), h1); if (over) flat(m, oct(c, w), h0, true); };
  // a pitched or hipped roof plane with a thin dark edge
  const slope = (m, pts) => { for (let i = 1; i + 1 < pts.length; i++) tri(m, pts[0], pts[i], pts[i + 1]); };

  // small round-arched corbel table under an eave: a raised strip with a scalloped lower edge and stone feet
  const corbels = (f, m, s0, s1, top, spring, n, o = 0.4, stone = "limestone") => { const p = (s1 - s0) / n, r = p * 0.36, out = [[s1, top], [s0, top], [s0, spring - 1]]; for (let i = 0; i < n; i++) { const c = s0 + p * (i + 0.5); out.push([c - r, spring - 1]); for (let k = 0; k <= 5; k++) { const a = Math.PI * (1 - k / 5); out.push([c + Math.cos(a) * r, spring + Math.sin(a) * r]); } out.push([c + r, spring - 1]); } out.push([s1, spring - 1]); f.raise(m, out.filter((q, i) => !i || Math.hypot(q[0] - out[i - 1][0], q[1] - out[i - 1][1]) > 1e-3), 0, o); for (let i = 1; i < n; i++) f.bar(stone, s0 + p * i - (p / 2 - r) - 0.08, s0 + p * i + (p / 2 - r) + 0.08, spring - 1.55, spring - 1, 0, o + 0.12); };

  // ================================================================== the church
  const MID = -69.3, TS = [89.5, MID - 28.5], TN = [89.5, MID + 28.5], WALL = 31.3, WE = -25.9, EAVE = 44.2, RIDGE = 59.3;
  {
    const wins = [-16, 0.9, 17.7, 34.7, 51.6, 68.7], butts = [-24.2, -7.7, 9.3, 26.1, 42.9, 60, 76.9];
    // the two long sides; the north one repeats the south one, mirrored
    for (const g of [-1, 1]) {
      const v = MID + g * WALL, f = g < 0 ? F([WE, v], [85, v]) : F([85, v], [WE, v]), S = (u) => (g < 0 ? u - WE : 85 - u);
      f.wall("buff brick", rect(0, f.L, 6.4, EAVE), wins.map((u) => ({ pts: arched(S(u), 4.2, 11.6, 32.2, 10), d: 0.9, m: "stained glass" })));
      f.wall("base stone", rect(0, f.L, 0, 6), wins.map((u) => ({ pts: arched(S(u), 3.6, 1.2, 3.8, 6, 0.8), d: 0.8, m: "dark windows" })), 0.45);
      quad("limestone", f.at(0, 6, 0.45), f.at(f.L, 6, 0.45), f.at(f.L, 6.4, 0), f.at(0, 6.4, 0));
      for (const u of wins) { f.bar("limestone", S(u) - 2.6, S(u) + 2.6, 11.0, 11.6, 0, 0.45); f.hood("buff brick", S(u), 32.2, 2.1, 2.75, 0, 0.18, 0, 0, 10); }
      for (const u of butts) { const s = S(u), w = 1.38;
        f.bar("base stone", s - w - 0.35, s + w + 0.35, 0, 6, 0, 1.85); f.bar("buff brick", s - w, s + w, 6, 33.2, 0, 1.4);
        quad("limestone", f.at(s - w - 0.35, 6, 1.85), f.at(s + w + 0.35, 6, 1.85), f.at(s + w, 6.5, 1.4), f.at(s - w, 6.5, 1.4));
        // the stone niche with its small gable, and the plain pier above it
        f.raise("limestone", [[s - w - 0.25, 33.2], [s + w + 0.25, 33.2], [s + w + 0.25, 34], [s, 37.6], [s - w - 0.25, 34]], 0, 1.75); f.bar("limestone", s - w - 0.15, s - w + 0.55, 29.6, 33.2, 0.2, 1.6); f.bar("limestone", s + w - 0.55, s + w + 0.15, 29.6, 33.2, 0.2, 1.6);
        f.face("dark", arched(s, 1.35, 29.2, 33.5, 6), 1.8); f.raise("limestone", [[s - w - 0.1, 29.6], [s + w + 0.1, 29.6], [s, 27.4]], 0.2, 1.7); f.bar("limestone", s - 0.28, s + 0.28, 37.2, 38.5, 0.7, 1.4);
        f.bar("buff brick", s - w, s + w, 35, EAVE - 0.4, 0, 0.42); }
      for (let i = 0; i < 6; i++) { const a = S(butts[i]), b = S(butts[i + 1]); corbels(f, "buff brick", Math.min(a, b) + 1.38, Math.max(a, b) - 1.38, EAVE - 0.4, 41.6, 7); }
      f.bar("dark", 0, f.L, EAVE - 0.4, EAVE + 0.2, 0, 1.2); f.bar("dark", -0.5, f.L, 43.6, 44.7, 1.2, 2.05);
      // two downspouts by the end buttresses
      for (const u of [-22, 79.3]) tube("iron", f.at(S(u), 6.5, 0.3), f.at(S(u), 43.8, 0.3), 0.2);
    }
    // the roof
    const k = (RIDGE - EAVE - 0.35) / WALL, e = RIDGE - k * (WALL + 2.05), a0 = MID - WALL - 2.05, a1 = MID + WALL + 2.05, x0 = WE - 1.1, x1 = 88.4;
    slope("church shingles", [[x0, a0, e], [x1, a0, e], [x1, MID, RIDGE], [x0, MID, RIDGE]]); slope("church shingles", [[x1, a1, e], [x0, a1, e], [x0, MID, RIDGE], [x1, MID, RIDGE]]);
    tube("dark", [x0, MID, RIDGE], [x1, MID, RIDGE], 0.22);
    const w = F([WE, MID + WALL], [WE, MID - WALL]);
    w.wall("tan brick", [[0, 6.4], [w.L, 6.4], [w.L, EAVE + 0.2], [WALL, RIDGE - 0.25], [0, EAVE + 0.2]]); w.wall("base stone", rect(0, w.L, 0, 6.4), [], 0.4);
    for (const g of [0, 1]) { const s0 = g ? w.L + 1.4 : -1.4, s1 = g ? w.L - 1.3 : 1.3, m = (s0 + s1) / 2; w.bar("buff brick", Math.min(s0, s1), Math.max(s0, s1), 6.4, EAVE - 0.4, 0, 0.42); w.bar("base stone", Math.min(s0, s1) - 0.2, Math.max(s0, s1) + 0.2, 0, 6.4, 0, 0.8); w.raise("limestone", [[m - 1.5, 33.2], [m + 1.5, 33.2], [m + 1.5, 34], [m, 37.4], [m - 1.5, 34]], 0.3, 0.95); w.bar("limestone", m - 1.35, m + 1.35, 29.4, 33.2, 0.3, 0.8); w.face("dark", arched(m, 1.3, 29.8, 33.6, 6), 1.02); }
    // white-painted rake boards at the back gable
    for (const g of [-1, 1]) { const p = (o, d) => [MID + g * (WALL + 2.05) * (1 - o), e + (RIDGE - e) * o - d]; const Q = (o, d, x) => [x, ...p(o, d)]; const q = [Q(0, 1.3, x0), Q(1, 1.3, x0), Q(1, 0.02, x0), Q(0, 0.02, x0)]; g < 0 ? quad("white stone", q[1], q[0], q[3], q[2]) : quad("white stone", ...q); const b = [Q(0, 1.3, x0), Q(0, 1.3, WE), Q(1, 1.3, WE), Q(1, 1.3, x0)]; g < 0 ? quad("white stone", ...b.reverse()) : quad("white stone", ...b); }
    for (const [u, v] of [[78, MID - 5], [78, MID + 1.5], [80, MID + 7]]) box("steel", u, v, 55, u + 1.6, v + 1.6, 60.2);

    // the rounded back: five sides, a hipped roof with a skylight, and the two low sacristies
    const ap = [[WE, -53], [-49.4, -53], [-59.6, -62.6], [-59.6, -77.1], [-49.4, -86.2], [WE, -86.2]], AH = 36.4;
    for (let i = 0; i < 5; i++) { const f = F(ap[i], ap[i + 1]), m = f.L / 2, side = i === 0 || i === 4, open = side ? [] : i === 2 ? [{ pts: arched(m, 2.6, 11.5, 19, 8), d: 0.6, m: "stained glass" }, { pts: disc(m, 26.5, 1.9), d: 0.6, m: "stained glass" }] : [{ pts: arched(m - 1.7, 2, 11.5, 18, 8), d: 0.6, m: "stained glass" }, { pts: arched(m + 1.7, 2, 11.5, 18, 8), d: 0.6, m: "stained glass" }, { pts: disc(m, 26.5, 2.1), d: 0.6, m: "stained glass" }];
      f.wall("buff brick", rect(0, f.L, 6.4, AH), open); f.wall("base stone", rect(-0.18, f.L + 0.18, 0, 6.4), i === 3 ? [{ pts: arched(m, 3.4, 0.2, 4.4, 8), d: 1, m: "dark" }] : [], 0.45); flat("limestone", [f.at(-0.18, 0, 0.45), f.at(f.L + 0.18, 0, 0.45), f.at(f.L, 0, 0), f.at(0, 0, 0)].map((q) => [q[0], q[1]]), 6.4);
      const n = Math.round(f.L / 2.2); corbels(f, "buff brick", 0.9, f.L - 0.9, AH - 0.2, AH - 2.6, n); f.bar("buff brick", 0, 0.9, 6.4, AH - 0.2, 0, 0.42); f.bar("buff brick", f.L - 0.9, f.L, 6.4, AH - 0.2, 0, 0.42); if (!side) for (const q of open) if (q.pts.length === 14) f.raise("limestone", disc(m, 26.5, 0.35), -0.55, -0.4); f.bar("dark", -0.5, f.L + 0.5, AH - 0.4, AH + 0.5, 0, 1.3); }
    const ov = [[WE, -51.6], [-50, -51.6], [-61, -62], [-61, -77.7], [-50, -87.6], [WE, -87.6]], top = [-37.5, -69.6, 48.5], ridge = [WE, -69.6, 48.5], H = AH + 0.5;
    slope("dark shingles", [[...ov[0], H], [...ov[1], H], top, ridge]); for (let i = 1; i < 4; i++) slope("dark shingles", [[...ov[i], H], [...ov[i + 1], H], top]); slope("dark shingles", [[...ov[4], H], [...ov[5], H], ridge, top]);
    { const z = (v) => 48.5 - Math.abs(v + 69.6) * (48.5 - H) / 18 + 0.35; for (const g of [-1, 1]) { const v0 = -69.6 + g * 0.3, v1 = -69.6 + g * 8.2, q = [[-37, v0, z(v0)], [-37, v1, z(v1)], [-31, v1, z(v1)], [-31, v0, z(v0)]]; quad("dark windows", ...(g < 0 ? q : q.reverse()), (p) => [(p[1] + 78) / 17, (p[0] + 37) / 6]); for (let i = 0; i <= 4; i++) { const v = -69.6 + g * i * 2.05; tube("steel", [-37, v, z(v) + 0.1], [-31, v, z(v) + 0.1], 0.13, 0.13, 4); } } for (const u of [-37, -34, -31]) for (const g of [-1, 1]) tube("steel", [u, -69.6, z(-69.6) + 0.1], [u, -69.6 + g * 8.2, z(-69.6 + g * 8.2) + 0.1], 0.13, 0.13, 4); }
    for (const g of [-1, 1]) { const a = g < 0 ? -98.7 : -53, b = g < 0 ? -86.2 : -39.9, h = g < 0 ? 20.6 : 16.6, r = 4, W = F([-43.1, b], [-43.1, a]), O = g < 0 ? F([-43.1, a], [WE, a]) : F([WE, b], [-43.1, b]);
      for (const f of [W, O]) { const m = f === W ? f.L / 2 : g < 0 ? 6.6 : f.L - 6.6; f.wall("buff brick", rect(0, f.L, 6.4, h), [-1.35, 1.35].map((d) => ({ pts: arched(m + d, 1.9, 9.6, 13.6, 8), d: 0.55, m: "stained glass" }))); f.bar("limestone", m - 2.9, m + 2.9, 9, 9.6, 0, 0.4); f.wall("base stone", rect(-0.3, f.L + 0.3, 0, 6.4), [], 0.45); quad("limestone", f.at(-0.3, 6.4, 0.45), f.at(f.L + 0.3, 6.4, 0.45), f.at(f.L, 6.45, 0), f.at(0, 6.45, 0)); corbels(f, "buff brick", 0.8, f.L - 0.8, h - 0.2, h - 2, 6, 0.35); f.bar("buff brick", 0, 0.8, 6.4, h - 0.2, 0, 0.36); f.bar("buff brick", f.L - 0.8, f.L, 6.4, h - 0.2, 0, 0.36); f.bar("dark", -0.9, f.L + 0.9, h - 0.3, h + 0.4, 0, 0.95); }
      const x = -44.1, y = g < 0 ? a - 1 : b + 1, z = g < 0 ? b : a, q = [[x, y, h + 0.4], [WE, y, h + 0.4], [WE, z, h + 0.4 + r], [-36, z, h + 0.4 + r]], q2 = [[x, z, h + 0.4], [x, y, h + 0.4], [-36, z, h + 0.4 + r]]; slope("dark shingles", g < 0 ? q : q.reverse()); slope("dark shingles", g < 0 ? q2 : q2.reverse()); }

    // -------------------------------------------------------------- the front on Desplaines St
    const f = F([89.3, MID - 21.2], [89.3, MID + 21.2]), c0 = 21.2;
    const plane = 1.6;                                                            // how far the middle bay stands out
    for (const g of [-1, 1]) { const d = c0 + g * 15.4, a = g < 0 ? 0 : c0 + 10, b = g < 0 ? c0 - 10 : f.L;
      f.wall("buff brick", rect(a, b, 6.4, 54.4), [{ pts: arched(d, 5.5, 6.6, 15.6, 10), d: 1.5 }, { pts: rect(d - 0.35, d + 0.35, 21, 24.2), d: 0.6, m: "dark" }, { pts: arched(d, 4, 28.1, 41.3, 10), d: 0.8, m: "stained glass" }]);
      f.face("red doors", rect(d - 2.75, d + 2.75, 6.6, 15), -1.5); f.bar("limestone", d - 2.75, d + 2.75, 15, 15.6, -1.5, -1.1); f.face("stained glass", arched(d, 5.5, 15.6, 15.61, 10), -1.45);
      f.hood("limestone", d, 15.6, 2.75, 3.75, 0, 0.5, 0, 0.55); f.hood("limestone", d, 41.3, 2, 2.9, 0, 0.45, 0, 0.55); f.bar("limestone", d - 2.4, d + 2.4, 27.5, 28.1, 0, 0.4);
      corbels(f, "buff brick", d - 4, d + 4, 51.5, 48.6, 4, 0.45); f.bar("buff brick", a, d - 4, 27, 51.5, 0, 0.45); f.bar("buff brick", d + 4, b, 27, 51.5, 0, 0.45); f.bar("buff brick", a, b, 51.5, 54.4, -2.2, 0.45);
      // the little round gablet with a cross cut in it
      const arc = Array.from({ length: 9 }, (_, i) => { const q = Math.PI * i / 8; return [d + Math.cos(q) * 2.9, 54.4 + Math.sin(q) * 2.4]; }); f.raise("buff brick", arc, -1.9, 0.45, true); for (let i = 0; i < 8; i++) { const [p, q] = [arc[i], arc[i + 1]], u = (z) => [d + (z[0] - d) * 1.14, 54.4 + (z[1] - 54.4) * 1.18]; f.raise("limestone", [p, u(p), u(q), q], -2.1, 0.75, true); } for (const [p, q] of [[a, d - 2.9], [d + 2.9, b]]) f.raise("limestone", rect(p, q, 54.4, 54.95), -2.4, 0.8, true); f.face("dark", rect(d - 0.18, d + 0.18, 52.4, 55.4), 0.6); f.face("dark", rect(d - 0.7, d + 0.7, 54, 54.36), 0.6);
      f.raise("limestone", rect(a, b, 25.9, 27), 0, 0.7); quad("tan brick", f.at(b, 44, -2.2), f.at(a, 44, -2.2), f.at(a, 54.4, -2.2), f.at(b, 54.4, -2.2)); }
    { // the middle bay with its gable
      const o = plane, steps = [[0, 58.4, 62.4], [2.1, 57, 60.8], [4.2, 55.2, 59.2], [6.3, 53.4, 57.4]], out = [[c0 - 10, 6.4], [c0 + 10, 6.4], [c0 + 10, 61.6], [c0 + 6.9, 61.6], [c0 + 1.9, 68.2], [c0 - 1.9, 68.2], [c0 - 6.9, 61.6], [c0 - 10, 61.6]];
      const niches = steps.flatMap(([s, a, b]) => (s ? [-s, s] : [0]).map((q) => ({ pts: arched(c0 + q, 1.15, a, b, 6), d: 0.5, m: "common brick" })));
      f.wall("buff brick", out, [{ pts: arched(c0, 6.8, 6.6, 16, 12), d: 1.8 }, { pts: arched(c0, 6.6, 27.8, 46.3, 14), d: 0.9, m: "stained glass" }, ...niches], o - 0.6);
      for (const g of [-1, 1]) { const a = c0 + g * 10, b = c0 + g * 7.1, s0 = Math.min(a, b), s1 = Math.max(a, b); f.wall("buff brick", rect(s0, s1, 6.4, 61.6), [{ pts: arched((s0 + s1) / 2, 1.1, 52.2, 57.4, 6), d: 0.45, m: "common brick" }], o); for (const s of [s0, s1]) { const r = s === s1, q = [f.at(s, 6.4, o), f.at(s, 6.4, -2.2), f.at(s, 61.6, -2.2), f.at(s, 61.6, o)]; quad("buff brick", ...(r ? q : q.reverse())); }
        f.raise("limestone", rect(Math.min(c0 + g * 10.4, c0 + g * 6.7), Math.max(c0 + g * 10.4, c0 + g * 6.7), 61.6, 62.2), -2.5, o + 0.4, true); f.raise("limestone", [[c0 + g * 6.9, 61.6], [c0 + g * 6.9, 62.3], [c0 + g * 1.9, 68.9], [c0 + g * 1.9, 68.2]], -2.5, o + 0.2, true); f.bar("limestone", Math.min(a, b) - 0.15, Math.max(a, b) + 0.15, 25.9, 27, 0, o + 0.6); }
      fill(out.slice(2), [], (p, q, w2) => tri("tan brick", f.at(...p, -2.2), f.at(...w2, -2.2), f.at(...q, -2.2))); quad("tan brick", f.at(c0 + 10, 44, -2.2), f.at(c0 - 10, 44, -2.2), f.at(c0 - 10, 61.6, -2.2), f.at(c0 + 10, 61.6, -2.2));
      f.bar("limestone", c0 - 7, c0 + 7, 25.9, 27, 0, o + 0.05); for (const s of [-3.15, -1.05, 1.05, 3.15, 5.25, -5.25]) { const b = 62.4 - Math.abs(s) * 0.76 - 5; f.bar("limestone", c0 + s - 0.5, c0 + s + 0.5, b - 0.5, b, o - 0.6, o - 0.2); }
      f.raise("buff brick", rect(c0 - 1.9, c0 + 1.9, 66, 69.8), -2.3, o + 0.1, true); f.raise("limestone", rect(c0 - 2.2, c0 + 2.2, 69.8, 70.4), -2.6, o + 0.4, true);
      f.face("red doors", rect(c0 - 3.4, c0 + 3.4, 6.6, 15.2), o - 2.4); f.bar("limestone", c0 - 3.4, c0 + 3.4, 15.2, 16, o - 2.4, o - 1.9); f.face("stained glass", arched(c0, 6.8, 16, 16.01, 12), o - 2.35); f.hood("limestone", c0, 16, 3.4, 4.6, o - 0.6, o + 0.1, 0, 0.6, 12); f.hood("limestone", c0, 46.3, 3.3, 4.6, o - 0.6, o - 0.05, 2, 0.65, 14); f.bar("limestone", c0 - 3.9, c0 + 3.9, 27.1, 27.8, o - 0.6, o);
      // tracery: a round light above and a cross below
      const T = (a, b, r = 0.11) => tube("limestone", f.at(c0 + a[0], a[1], o - 1.4), f.at(c0 + b[0], b[1], o - 1.4), r, r, 4); const ring = (s, h, r, n = 12) => { const p = disc(s, h, r, n); p.forEach((q, i) => T(q, p[(i + 1) % n])); }; ring(0, 46.4, 3.05, 16); for (let i = 0; i < 6; i++) ring(Math.cos(Math.PI * (i / 3 + 1 / 6)) * 1.9, 46.4 + Math.sin(Math.PI * (i / 3 + 1 / 6)) * 1.9, 0.92, 9); T([-0.6, 27.8], [-0.6, 43.3]); T([0.6, 27.8], [0.6, 43.3]); for (const h of [40.4, 41.7, 36, 34.5]) T([-3.3, h], [3.3, h]); ring(0, 28, 3, 16);
      // the stone cross on the gable
      const C = (a, b, r) => tube("white stone", f.at(c0 + a[0], a[1], -0.3), f.at(c0 + b[0], b[1], -0.3), r, r, 6); C([0, 70.3], [0, 77.2], 0.3); C([-1.9, 75], [1.9, 75], 0.28); for (const [s, h] of [[0, 77.2], [-1.95, 75], [1.95, 75]]) for (const [x, y] of [[0, 0.3], [-0.32, -0.12], [0.32, -0.12]]) lathe("white stone", [f.at(c0 + s + x, 0, -0.3)[0], f.at(c0 + s + x, 0, -0.3)[1]], [[0, h + y - 0.33], [0.3, h + y], [0, h + y + 0.33]], 6); }

    // the front steps: nine broad treads, widening toward the street, with iron rails
    for (let i = 8; i >= 0; i--) { const h = 6.5 - i * 0.7, w1 = 20.6 + i * 0.95, u = 95 + i * 1.05; box("limestone", 86, MID - w1, 0, u, MID + w1, h); }
    for (const v of [-8.1, 8.1, -19, 19]) for (const d of [-0.0]) { tube("iron", [95, MID + v + d, 9.4], [103.6, MID + v * (Math.abs(v) > 10 ? 1.3 : 1) + d, 3.6], 0.12); tube("iron", [95, MID + v, 8], [103.6, MID + v * (Math.abs(v) > 10 ? 1.3 : 1), 2.2], 0.09); for (const t of [0, 0.5, 1]) { const u = 95 + 8.6 * t, y = MID + v * (1 + (Math.abs(v) > 10 ? 0.3 * t : 0)); tube("iron", [u, y, 6.5 - 5.8 * t - 0.3], [u, y, 9.4 - 5.8 * t], 0.13); } }
    for (const v of [-5.6, 5.6]) lathe("iron", [92.6, MID + v], [[0.7, 6.5], [1.1, 8.3], [1.1, 8.6]], 10);

    // -------------------------------------------------------------- the two towers
    const visible = (k, c) => c === TS ? k !== 2 && k !== 3 && k !== 4 : k !== 6 && k !== 5 && k !== 4;                 // faces clear of the church below its roof
    for (const c of [TS, TN]) {
      const south = c === TS;
      octFaces(c, 15.9).forEach((q, k) => q.wall("base stone", rect(0, q.L, 0, 6.6), south && k === 7 ? [{ pts: arched(q.L / 2, 1.7, 0.3, 4, 6), d: 0.6, m: "dark" }] : [])); octRing("limestone", c, 15.9, 6.6, 15.3, 7.3);
      octFaces(c, 15.3).forEach((q, k) => { const m = q.L / 2, open = [], v = visible(k, c); if (v) { open.push({ pts: disc(m, 22.5, 1.35), d: 0.5, m: "stained glass" }); if (k % 2 === 0) open.push({ pts: arched(m, 1.05, 11.2, 18, 6), d: 0.5, m: "dark windows" }); } q.wall("buff brick", rect(0, q.L, 7.3, 25.9), open);
        if (v) { const p = disc(m, 22.5, 1.35, 16), z = disc(m, 22.5, 1.75, 16); p.forEach((a, i) => q.raise("limestone", [a, z[i], z[(i + 1) % 16], p[(i + 1) % 16]], 0, 0.22)); for (const [x, y] of [[0.62, 0], [-0.62, 0], [0, 0.62], [0, -0.62]]) { const r = disc(m + x, 22.5 + y, 0.6, 9); r.forEach((a, i) => tube("limestone", q.at(...a, -0.42), q.at(...r[(i + 1) % 9], -0.42), 0.07, 0.07, 4)); } if (k % 2 === 0) q.bar("limestone", m - 0.95, m + 0.95, 10.7, 11.2, 0, 0.35); } });
      octRing("limestone", c, 15.3, 25.9, 16.3, 26.2); octRing("limestone", c, 16.3, 26.2, 16.3, 26.7); octRing("limestone", c, 16.3, 26.7, 15.2, 27.2); octRing("buff brick", c, 15.2, 27.2, 15.2, 28.8); octRing("limestone", c, 15.2, 28.8, 14.2, 29.8);
      octFaces(c, 14.2).forEach((q, k) => { const m = q.L / 2, card = k % 2 === 0, hs = card ? [[43.6, 51]] : [[31.9, 39.4], [54.3, 61.7]], v = visible(k, c), open = hs.filter((h) => v || h[0] > 52).map(([a, b]) => ({ pts: arched(m, 1.2, a, b - 0.6, 6), d: 0.5, m: "dark windows" }));
        q.wall("buff brick", rect(0, q.L, 29.8, 67.3), open); for (const w1 of open) { const a = w1.pts[0][1], b = w1.pts[2][1]; q.bar("limestone", m - 1, m + 1, a - 0.5, a, 0, 0.32); q.hood("limestone", m, b, 0.6, 0.95, 0, 0.2, 0, 0, 6); }
        for (const [a, b] of [[0, 1], [q.L - 1, q.L]]) { q.bar("buff brick", a, b, 29.6, south ? 67.3 : 63.4, 0, 0.32); q.bar("limestone", a, b, south ? 65.6 : 63.4, south ? 66.7 : 64.8, 0.1, 0.55); }
        if (!south) { const out = [[q.L, 67.3], [0, 67.3], [0, 64.8], [1, 64.8]]; for (let i = 0; i <= 8; i++) { const z = Math.PI * (1 - i / 8); out.push([m + Math.cos(z) * (m - 1), 64.8 + Math.sin(z) * 1.75]); } out.push([q.L, 64.8]); q.raise("buff brick", out.filter((p, i) => !i || Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1]) > 1e-3), 0, 0.32); } });
      if (south) {
        octBand("belfry brick", c, 14.36, 66.9, 67.42); octRing("limestone", c, 14.4, 67.3, 15, 67.7); octBand("limestone", c, 15, 67.7, 68.9, true);
        octFaces(c, 13.4).forEach((q) => { const m = q.L / 2; q.wall("belfry brick", rect(0, q.L, 68.9, 79.4), [{ pts: arched(m, 2.4, 69.6, 75.3, 8), d: 1.1, m: "dark" }]); for (const [a, b] of [[0, m - 1.2], [m + 1.2, q.L]]) { q.bar("belfry brick", a, b, 73.6, 74.2, 0, 0.22); q.bar("belfry brick", a, b, 74.7, 75.3, 0, 0.3); q.bar("belfry brick", a, b, 69.4, 73.6, 0, 0.1); } q.hood("belfry brick", m, 75.3, 1.2, 1.8, 0, 0.22, 0, 0, 8); });
        // the green spire: dark cornice, a gable on each side, small triangular lights, seams, finial and cross
        octRing("dark copper", c, 13.4, 78.9, 13.9, 79.4); octRing("dark copper", c, 13.9, 79.4, 14.3, 80.2); octRing("dark copper", c, 14.3, 80.2, 16.6, 81.3); octRing("dark copper", c, 16.6, 81.3, 16.6, 81.7);
        const R = (h) => 16.3 - (h - 81.6) * (16.3 - 2.9) / 35.3; octRing("copper", c, 16.3, 81.6, 2.9, 116.9);
        const lo = oct(c, 16.4), hi = oct(c, 2.95); lo.forEach((p, i) => tube("copper", [...p, 81.6], [...hi[i], 116.9], 0.13, 0.09, 5));
        octFaces(c, 16.6).forEach((q, k) => { const m = q.L / 2, w2 = m - 0.05, A = 87.2; q.raise("dark copper", [[m - w2, 81.7], [m + w2, 81.7], [m, A]], -0.4, 0.02); const back = -(16.6 - R(A)) / 2 - 0.1; const tip = q.at(m, A + 0.3, 0.35), foot = [q.at(m - w2 - 0.1, 81.5, 0.35), q.at(m + w2 + 0.1, 81.5, 0.35)], in0 = q.at(m, A + 0.3, back); tri("copper", foot[1], [...in0], tip); tri("copper", in0, foot[0], tip); for (const g of [0, 1]) { const s = g ? 1 : -1; q.raise("copper", [[m + s * w2, 81.7], [m + s * (w2 - 0.95), 81.7], [m, A - 1.6], [m, A]], 0.02, 0.36); }
          if (k % 2 === 0) { const h0 = 96.2, h1 = 100.2, o0 = (R(h0) - 16.6) / 2, o1 = (R(h1) - 16.6) / 2, P = (s, h, o) => q.at(m + s, h, o); tri("dark", P(-1.05, h0, o0 + 0.35), P(1.05, h0, o0 + 0.35), P(0, h1 - 0.5, o0 + 0.3)); for (const s of [-1, 1]) { const a = P(s * 1.6, h0 - 0.2, o0 + 0.1), b = P(0, h1, o0 + 0.55), d = P(0, h1, o1 - 0.05), e2 = P(s * 1.6, h0 - 0.2, o0 + 0.55), i0 = P(s * 1.0, h0 - 0.2, o0 + 0.55), i1 = P(0, h1 - 0.95, o0 + 0.55); s > 0 ? tri("copper", a, d, b) : tri("copper", b, d, a); s > 0 ? tri("copper", a, b, e2) : tri("copper", b, a, e2); s > 0 ? quad("copper", i0, e2, b, i1) : quad("copper", e2, i0, i1, b); } } });
        octRing("copper", c, 3.4, 116.6, 3.4, 117.1); flat("copper", oct(c, 3.4), 116.6, true); lathe("copper", c, [[1.65, 117.1], [1.15, 118.6], [0.85, 120.4], [1.15, 120.6], [1.15, 121], [0.8, 121.2], [0.75, 122.3], [1.05, 122.6], [1.05, 123], [0.65, 123.3], [0.6, 124.2], [0.8, 124.5], [0.5, 125.6], [0.1, 126]], 10);
        tube("steel", [...c, 125.4], [...c, 133], 0.24); tube("steel", [c[0], c[1] - 2.1, 130.4], [c[0], c[1] + 2.1, 130.4], 0.22);
      } else {
        octRing("belfry brick", c, 14.26, 66.95, 15.2, 67.5); octRing("belfry brick", c, 15.2, 67.5, 15.2, 68); octRing("cream paint", c, 15.2, 68, 16.2, 68.3); octBand("cream paint", c, 16.2, 68.3, 68.9);
        // the open lantern: arches you can see through
        const ins = octFaces(c, 11.9); octFaces(c, 13.8).forEach((q, k) => { const m = q.L / 2, w2 = 4.1, hole = arched(m, w2, 69.8, 74.4, 10, 1.75); q.wall("cream paint", rect(0, q.L, 68.9, 77.8), [{ pts: hole, d: 0.93 }]); const i = ins[k], d = (i.L - q.L) / 2, back = ccw(hole).map(([s, h]) => [s + d, h]); fill(rect(0, i.L, 68.9, 77.8), [back], (a, b, e1) => tri("cream paint", i.at(...a), i.at(...e1), i.at(...b)));
          for (const s of [m - 2.05, m + 2.05]) { tube("cream paint", q.at(s, 69.6, 0.1), q.at(s, 74, 0.1), 0.24, 0.22, 7); q.bar("cream paint", s - 0.4, s + 0.4, 69, 70.2, 0, 0.4); q.bar("cream paint", s - 0.4, s + 0.4, 73.8, 74.4, 0, 0.4); } tube("cream paint", q.at(m, 69.8, -0.45), q.at(m, 73.9, -0.45), 0.2, 0.17, 7); q.bar("cream paint", m - 2.05, m + 2.05, 73.8, 74.4, -0.75, -0.15); for (const s of [-0.8, 0.8]) q.hood("cream paint", m + s, 74.4, 0.55, 0.8, -0.6, -0.3, 0, 0, 5); });
        flat("cream paint", oct(c, 13.8), 77.6, true); octRing("cream paint", c, 14, 77, 14.9, 77.8); flat("cream paint", oct(c, 15.8), 77.8, true);
        // the onion dome, ribbed, with its neck and cross
        const prof = [[7.9, 77.8], [7.95, 78.5], [7.75, 80.2], [7.35, 81.6], [6.7, 82.9], [5.7, 84.2], [4.5, 85.4], [3.3, 86.4], [2.3, 87.3], [1.55, 88.2]]; for (let i = 0; i + 1 < prof.length; i++) { octRing("dome metal", c, prof[i][0] * 2, prof[i][1], prof[i + 1][0] * 2, prof[i + 1][1]); const a = oct(c, prof[i][0] * 2 + 0.05), b = oct(c, prof[i + 1][0] * 2 + 0.05); a.forEach((p, k) => tube("dome metal", [...p, prof[i][1]], [...b[k], prof[i + 1][1]], 0.12, 0.12, 4)); }
        lathe("dome metal", c, [[1.5, 88.1], [1.75, 88.3], [1.75, 88.7], [1.2, 88.9], [1.2, 89.5], [1.4, 89.8], [1.1, 90.1], [0.7, 91.6], [0.42, 93.2], [0.5, 93.5], [0, 93.9]], 10); tube("steel", [...c, 93.4], [...c, 99], 0.2); tube("steel", [c[0], c[1] - 1.7, 97.2], [c[0], c[1] + 1.7, 97.2], 0.18);
      }
    }
    { // the bronze Celtic cross on the corner tower, and its blank plaque
      const q = octFaces(TS, 15.3)[7], m = q.L / 2; q.raise("bronze", [[m - 0.75, 8.6], [m + 0.75, 8.6], [m + 0.4, 15.8], [m - 0.4, 15.8]], 0, 0.45); q.bar("bronze", m - 1.65, m + 1.65, 13.3, 14.2, 0, 0.42); const a = disc(m, 13.75, 1.05), b = disc(m, 13.75, 1.4); a.forEach((p, i) => q.raise("bronze", [p, b[i], b[(i + 1) % 14], a[(i + 1) % 14]], 0, 0.36)); q.bar("bronze", m - 2.2, m + 2.2, 7.4, 8.6, 0, 0.6); }
  }

  // ================================================================== the rectory, 718 W Adams St
  {
    const W = -100.2, E = -64.3, N = -18.3, S = -83.6, TOP = 47.6, turret = [-67.6, -84], TR = 6.6;
    const f = F([W, N], [W, S]), sash = (s, w, a, b) => ({ pts: arched(s, w, a, b - 0.45, 6, 0.45), d: 0.45, m: "sash windows" });
    // the side toward the expressway: re-used pale brick, then common brick, then the red front brick with stone bands
    const A = 20, C = 46.5, rows = [[3, 11.2], [16.6, 24.8], [30.2, 38]], cut = (s0, s1, cols) => rows.flatMap(([a, b], i) => cols.filter((c) => c[1].includes(i)).map(([c]) => sash(c, 2.9, a, b)));
    const seg = (m, s0, s1, cols, top) => { const open = cut(s0, s1, cols); f.wall(m, rect(s0, s1, 0, top), open); for (const q of open) { const s = (q.pts[0][0] + q.pts[1][0]) / 2, w = 1.45; f.bar("limestone", s - w - 0.3, s + w + 0.3, q.pts[0][1] - 0.45, q.pts[0][1], 0, 0.28); f.raise(m, [[s - w - 0.4, q.pts[2][1]], [s + w + 0.4, q.pts[2][1]], [s + w + 0.4, q.pts[2][1] + 0.55], [s, q.pts[2][1] + 1.25], [s - w - 0.4, q.pts[2][1] + 0.55]].slice(2).concat([[s - w - 0.4, q.pts[2][1] + 0.35], [s, q.pts[2][1] + 0.6], [s + w + 0.4, q.pts[2][1] + 0.35]]), 0, 0.12); } };
    seg("reused brick", 0, A, [[5.4, [0, 1, 2]], [14.4, [0, 1, 2]]], 46.2); seg("common brick", A, C, [[27, [0, 1, 2]], [33.6, [0, 1, 2]], [41, [2]]], 48.4);
    f.bar("common brick", 36.3, 39, 0, 47.4, 0, 0.55); f.bar("common brick", 20, 21, 0, 48.4, 0, 0.3); f.bar("limestone", 0, A, 46.2, 46.75, -1, 0.25); f.bar("limestone", A, C, 48.4, 48.9, -1, 0.25);
    f.wall("rectory brick", [[C, 0], [f.L + 4.2, 0], [f.L + 4.2, 30.4], [f.L + 1, 40], [f.L - 2.6, 49.6], [C, 49.6]]); f.bar("rectory brick", C + 1.4, C + 4.4, 26, 51.6, 0, 0.55); f.raise("limestone", rect(C + 1.1, C + 4.7, 51.6, 52.1), -2.4, 0.8, true); f.bar("rectory brick", C + 1.4, C + 4.4, 49.6, 51.6, -2.2, 0); f.raise("rectory brick", rect(C + 1.4, C + 4.4, 49.6, 51.6), -2.3, -2.2, true);
    for (const [a, b] of [[25.9, 26.9], [15.7, 16.4], [11.4, 12.6], [0, 3.4]]) f.bar("limestone", C + 1.5, f.L + 4.2, a, b, 0, 0.3);
    f.raise("limestone", [[f.L + 5, 30.2], [f.L + 5.4, 31.8], [f.L + 1.4, 41], [f.L - 2.2, 50.2], [f.L - 3.4, 50.2], [f.L - 3.4, 49.6], [f.L - 2.7, 49.6], [f.L + 0.9, 40], [f.L + 4.1, 30.4]], -1.1, 0.4, true); f.bar("limestone", C, f.L - 3.2, 49.6, 50.1, -1, 0.3); f.bar("limestone", f.L + 3.2, f.L + 5, 27, 30.2, -0.6, 0.6);
    // north and east sides
    const n = F([E, N], [W, N]); n.wall("common brick", rect(0, n.L, 0, 46.2), rows.flatMap(([a, b]) => [8, 18, 28].map((s) => sash(s, 2.9, a, b)))); n.bar("limestone", 0.08, n.L, 46.2, 46.75, -1, 0.25); for (const [a] of rows) for (const s of [8, 18, 28]) n.bar("limestone", s - 1.8, s + 1.8, a - 0.45, a, 0, 0.28);
    const e = F([E, S], [E, N]); e.wall("common brick", rect(0, e.L, 0, 47.4), rows.flatMap(([a, b]) => [14, 24, 36, 48].map((s) => sash(s, 2.9, a, b)))); e.bar("limestone", 0, e.L, 47.4, 47.9, -1, 0.25); for (const [a] of rows) for (const s of [14, 24, 36, 48]) e.bar("limestone", s - 1.8, s + 1.8, a - 0.45, a, 0, 0.28);
    // the small stair turret at the north-east corner
    box("common brick", E - 1, -27, 0, -58.4, -19.4, 57.6); box("limestone", E - 1.4, -27.4, 57.6, -58, -19, 58.3); flat("dark roof", [[E - 1, -27], [-58.4, -27], [-58.4, -19.4], [E - 1, -19.4]], 58.5);
    flat("gravel roof", [[W + 1, S + 3], [E - 0.9, S + 3], [E - 0.9, N - 1], [W + 1, N - 1]], 45.5); for (const g of [0, 1]) { const q = g ? F([E - 0.95, N - 1], [E - 0.95, S]) : F([W + 0.95, S], [W + 0.95, N - 1]); q.wall("common brick", rect(0, q.L, 45.6, 47.6)); } { const q = F([W + 1, N - 0.95], [E - 1, N - 0.95]); q.wall("common brick", rect(0, q.L, 45.6, 46.3)); }
    box("white roof", -97.5, -40, 45.6, -86, -20, 46); box("steel", -79, -36, 45.6, -76, -33, 48); box("steel", -72, -55, 45.6, -69.6, -52.6, 47.4); box("steel", -72.5, -68, 45.6, -70, -65.5, 47.4); box("common brick", -84, -58, 45.6, -80.5, -55, 49.5);

    // the front on Adams St: a stone basement, an angled two-story bay, a steep slate roof with a dormer, and the porch
    const s = F([W, S - 4.2], [turret[0] - 3, S - 4.2]), L = s.L; const bay = [[W + 0.6, S - 4.2], [W + 3.4, S - 7], [W + 12, S - 7], [W + 14.8, S - 4.2]];
    s.wall("rectory brick", rect(0, L, 3.4, 30.4), [[19.4, 2.8], [25, 2.8]].flatMap(([c, w]) => [[16.8, 24.2]].map(([a, b]) => ({ pts: rect(c - w / 2, c + w / 2, a, b), d: 0.45, m: "sash windows" }))).concat([{ pts: rect(20.2, 24.6, 3.6, 11), d: 0.8, m: "brown doors" }])); s.wall("base stone", rect(0, L, 0, 3.4), [], 0.4);
    for (const [a, b] of [[25.9, 26.9], [15.7, 16.4], [11.4, 12.6]]) s.bar("limestone", 0, L, a, b, 0, 0.3); s.bar("limestone", 0, L, 29.2, 30.4, 0, 0.7); for (let i = 0; i < 16; i++) s.bar("limestone", 15.6 + i * 0.95, 16 + i * 0.95, 28.4, 29.2, 0, 0.6);
    for (let i = 0; i < 3; i++) { const q = F(bay[i], bay[i + 1]), m = q.L / 2, w = i === 1 ? 4.4 : 2.2; q.wall("rectory brick", rect(0, q.L, 3.4, 28.6), rows.slice(0, 2).map(([a, b]) => ({ pts: rect(m - w / 2, m + w / 2, a + 1, b - 0.4), d: 0.4, m: "sash windows" }))); q.wall("base stone", rect(-0.1, q.L + 0.1, 0, 3.4), [], 0.3); for (const [a, b] of [[25.9, 26.9], [15.7, 16.4], [11.4, 12.6]]) q.bar("limestone", -0.1, q.L + 0.1, a, b, 0, 0.3); q.bar("limestone", -0.3, q.L + 0.3, 28.6, 30, 0, 0.8); }
    flat("dark roof", bay, 30);
    { const q = F([turret[0] - 3, S - 4.2], [E, S]); q.wall("rectory brick", rect(0, q.L, 3.4, 30)); q.wall("base stone", rect(0, q.L, 0, 3.4)); }
    // the steep slate roof, cut back at the side wall, and the dormer over the bay
    slope("dark shingles", [[W + 0.4, S - 4.2, 30.4], [turret[0], S - 4.2, 30.4], [turret[0], S + 2.6, 49.4], [W + 0.4, S + 2.6, 49.4]]); quad("dark shingles", [turret[0], S + 3, 45.6], [W + 0.4, S + 3, 45.6], [W + 0.4, S + 2.6, 49.4], [turret[0], S + 2.6, 49.4]);
    tube("dark", [W, S + 2.6, 49.4], [turret[0], S + 2.6, 49.4], 0.25); { const d = F([W + 3.6, S - 5.2], [W + 11.8, S - 5.2]), m = d.L / 2; d.wall("rectory brick", rect(0, d.L, 30, 38.4), [-2, 2].map((x) => ({ pts: rect(m + x - 1.4, m + x + 1.4, 31.4, 37.6), d: 0.35, m: "sash windows" }))); d.bar("limestone", -0.4, d.L + 0.4, 38.4, 39.1, -1, 0.6); const a = W + 3, b = W + 12.4, mid = (a + b) / 2, y = S - 5.9; slope("dark shingles", [[a, y, 39], [b, y, 39], [mid, S + 1.4, 47]]); const wl = (h) => S - 4.2 + (h - 30.4) * 6.8 / 19; tri("dark shingles", [b, y, 39], [b, wl(39), 39], [mid, S + 1.4, 47]); tri("dark shingles", [a, wl(39), 39], [a, y, 39], [mid, S + 1.4, 47]); for (const [x, g] of [[W + 3.6, 0], [W + 11.8, 1]]) { const q = [[x, S - 5.2, 30], [x, wl(30), 30], [x, wl(38.4), 38.4], [x, S - 5.2, 38.4]]; quad("dark shingles", ...(g ? q : q.reverse())); } }
    // the round corner turret
    lathe("rectory brick", turret, [[TR, 12.6], [TR, 47]], 24); for (const [a, b] of [[14.4, 15.8], [23.8, 24.8], [26.6, 27.6], [36.2, 37.2], [40.4, 41.3], [44.8, 45.6]]) lathe("limestone", turret, [[TR, a], [TR + 0.28, a], [TR + 0.28, b], [TR, b]], 24); lathe("limestone", turret, [[TR, 45.9], [TR + 0.7, 46.7], [TR + 0.7, 47.3]], 24); for (let i = 0; i < 24; i++) { const a = 2 * Math.PI * i / 24; tube("limestone", [turret[0] + Math.cos(a) * (TR + 0.35), turret[1] + Math.sin(a) * (TR + 0.35), 45.9], [turret[0] + Math.cos(a) * (TR + 0.35), turret[1] + Math.sin(a) * (TR + 0.35), 46.7], 0.24, 0.24, 4); }
    lathe("dark shingles", turret, [[TR + 1.1, 47], [TR + 0.9, 47.8], [0.35, 62.2]], 24); flat("dark", Array.from({ length: 24 }, (_, i) => [turret[0] + Math.cos(i * Math.PI / 12) * (TR + 1.1), turret[1] + Math.sin(i * Math.PI / 12) * (TR + 1.1)]), 47, true); lathe("copper", turret, [[0.55, 61.6], [0.35, 62.6], [0.1, 63.6]], 8); tube("iron", [...turret, 63.4], [...turret, 66], 0.09); tube("iron", [turret[0] - 0.7, turret[1], 65], [turret[0] + 0.7, turret[1], 65], 0.08);
    for (const deg of [-20, -65, -110, -155]) { const a = deg * Math.PI / 180, r = TR * Math.cos(0.24) + 0.32, w = 1.45, c = [turret[0] + Math.cos(a) * r, turret[1] + Math.sin(a) * r], t = [-Math.sin(a), Math.cos(a)], q = F([c[0] - t[0] * w, c[1] - t[1] * w], [c[0] + t[0] * w, c[1] + t[1] * w]); for (const [h0, h1] of [[16.4, 23.8], [28.4, 36.2]]) { q.bar("limestone", -0.15, 2 * w + 0.15, h0 - 0.4, h1 + 0.4, -0.7, 0); q.face("sash windows", rect(0.1, 2 * w - 0.1, h0, h1), 0.1); } }
    // the porch under the turret: stone floor, paired columns, entablature and a railing above; steps to the walk
    const P = [[-81.5, -94], [-61.6, -94], [-61.6, -83], [-81.5, -83]]; box("base stone", P[0][0], P[0][1], 0, P[2][0], P[2][1], 3.4); box("limestone", P[0][0] + 0.5, P[0][1] + 0.5, 11.4, P[2][0] - 0.5, P[2][1], 13.4, true); box("limestone", P[0][0], P[0][1], 13.4, P[2][0], P[2][1], 14, true);
    for (const [x, y] of [[-79.6, -92.6], [-77.2, -92.6], [-66.2, -92.6], [-63.6, -92.6], [-63.6, -85.6], [-79.6, -85.6]]) { lathe("limestone", [x, y], [[0.85, 3.4], [0.85, 3.9], [0.65, 4.2], [0.6, 7], [0.52, 10.5], [0.8, 10.8], [0.8, 11.4]], 10); }
    for (const [a, b] of [[P[0], P[1]], [P[1], P[2]], [P[3], P[0]]]) { const q = F(a, b); q.bar("limestone", 0, q.L, 16.6, 17, -0.6, -0.2); const k = Math.round(q.L / 1.1); for (let i = 0; i <= k; i++) q.bar("limestone", Math.max(0, Math.min(q.L - 0.35, i * q.L / k - 0.17)), Math.max(0.35, Math.min(q.L, i * q.L / k + 0.17)), 14, 16.6, -0.55, -0.25); }
    for (let i = 0; i < 5; i++) box("limestone", -75.4, -94 - (5 - i) * 1, 0, -67.4, -94 - (4 - i) * 1 + 0.01, 0.65 * (i + 1) - 0.2);
  }

  // ================================================================== the covered walk along Desplaines St
  {
    const f = F([86, -30], [86, 31]), n = 6, p = 8.8, w = F([73.4, 31], [73.4, -30]); const holes = (L) => Array.from({ length: n }, (_, i) => ({ pts: arched(L / 2 + (i - (n - 1) / 2) * p, 5.8, 0.15, 7.6, 10), d: 1.3 }));
    f.wall("school brick", rect(0, f.L, 0, 15.2), holes(f.L).map((q) => ({ ...q, d: 1.3 }))); w.wall("school brick", rect(0, w.L, 0, 15.2), holes(w.L)); for (const q of [f, w]) { for (const h of holes(q.L)) { const s = (h.pts[0][0] + h.pts[1][0]) / 2; q.hood("limestone", s, 7.6, 2.9, 3.4, 0, 0.2, 0, 0, 10); q.bar("limestone", s + 2.7, s + 6.1, 7, 7.6, 0, 0.25); } q.bar("limestone", 0, q.L, 15.2, 16, -1, 0.35); q.bar("limestone", 0, q.L, 12.4, 12.9, 0, 0.2); }
    // the arches' back faces, so the walk is open from street to garden
    for (const q of [f, w]) fill(rect(0, q.L, 0, 13), holes(q.L).map((h) => h.pts), (a, b, c) => tri("school brick", q.at(...a, -1.3), q.at(...c, -1.3), q.at(...b, -1.3)));
    flat("limestone", [[73.4, -30], [86, -30], [86, 31], [73.4, 31]], 13, true); flat("white roof", [[74.3, -30], [85, -30], [85, 31], [74.3, 31]], 15.4); for (const v of [-14, -9, -4, 1, 6, 11]) box("steel", 78.4, v, 15.4, 81, v + 2.4, 17.8);
  }

  // ================================================================== Frances Xavier Warde School, 120 S Desplaines St
  {
    const W = 5.4, E = 97.4, TOP = 41.5, f = F([E, 50], [E, 221.6]);
    // Desplaines front: tall bays of dark metal and glass under round-arched top windows, brick piers between them
    const bays = Array.from({ length: 12 }, (_, i) => 21.5 + i * 11.55), pair = [9.2, 163.4], open = [];
    for (const s of bays) open.push({ pts: arched(s, 7.4, 1.6, 33.4, 12), d: 0.9 }); for (const d of [-1.7, 1.7]) { for (const [a, b] of [[4, 11.4], [16.6, 24.4]]) open.push({ pts: rect(pair[1] + d - 1.25, pair[1] + d + 1.25, a, b), d: 0.6, m: "school windows" }); open.push({ pts: arched(pair[1] + d, 2.5, 29.4, 35, 8), d: 0.6, m: "school windows" }, { pts: arched(pair[0] + d, 2.5, 29.4, 35, 8), d: 0.6, m: "school windows" }); }
    open.push({ pts: arched(pair[0], 6, 0.4, 8, 10), d: 1.6, m: "brown doors" }); f.wall("school brick", rect(0, f.L, 0, TOP), open);
    for (const s of bays) { f.face("school brick", arched(s, 7.4, 28.6, 33.4, 12), -0.9); for (const d of [-1.75, 1.75]) { f.face("school windows", arched(s + d, 2.7, 29.4, 33.6, 8), -0.82); f.hood("limestone", s + d, 33.6, 1.35, 1.6, -0.9, -0.6, 0, 0, 8); } f.bar("limestone", s - 3.7, s + 3.7, 28.4, 29, -0.9, -0.2); f.hood("limestone", s, 33.4, 3.7, 4.05, 0, 0.12, 0, 0, 12);
      // a shallow angled bay window, two floors tall
      const q = [f.at(s - 3.6, 0, -0.85), f.at(s, 0, 0.7), f.at(s + 3.6, 0, -0.85)].map((p) => [p[0], p[1]]); for (let i = 0; i < 2; i++) { const g = F(q[i], q[i + 1]); for (const [a, b] of [[2.6, 12], [15.6, 26.4]]) g.face("school windows", rect(0.35, g.L - 0.35, a, b), 0.06); g.wall("bronze", rect(0, g.L, 1.6, 28.4)); } flat("bronze", ccw(q), 28.4); }
    for (const d of [-1.7, 1.7]) for (const h of [4, 16.6, 29.4]) f.bar("limestone", pair[1] + d - 1.5, pair[1] + d + 1.5, h - 0.45, h, 0, 0.25); f.bar("limestone", 0, f.L, TOP - 0.1, TOP + 1, -1.2, 0.3); f.bar("limestone", 15, f.L, 0, 1.6, 0, 0.45);
    // north and south sides of the front wing, and the round glass stair
    const n = F([E, 221.6], [W, 221.6]); n.wall("school brick", rect(0, n.L, 0, TOP)); n.bar("limestone", 0, n.L, TOP - 0.1, TOP + 1, -1.2, 0.15); const s1 = F([62, 31], [90, 31]); s1.wall("school brick", rect(0, s1.L, 0, TOP)); s1.bar("limestone", 0, s1.L, TOP - 0.1, TOP + 1, -1.2, 0.3); const s2 = F([90, 31], [90, 50]), s3 = F([90, 50], [E, 50]); for (const q of [s2, s3]) { q.wall("school brick", rect(0, q.L, 0, TOP)); q.bar("limestone", 0, q.L, TOP - 0.1, TOP + 1, -1.2, 0.3); }
    const c = [86.6, 40.6], R = 8.2; lathe("base stone", c, [[R + 0.5, 0], [R + 0.5, 3], [R, 3]], 32); for (let i = 0; i < 22; i++) { const a = 2 * Math.PI * i / 22, b = 2 * Math.PI * (i + 1) / 22, P = (q) => [c[0] + Math.cos(q) * R, c[1] + Math.sin(q) * R], q = F(P(a), P(b)); if (Math.cos((a + b) / 2) < -0.75) continue; for (const [h0, h1] of [[3, 8.4], [8.4, 14.5], [14.5, 20.6], [20.6, 26.7], [26.7, 32.8], [32.8, 39]]) q.face("school windows", rect(0, q.L, h0, h1), 0); tube("bronze", [...P(a), 3], [...P(a), 39], 0.2, 0.2, 5); }
    for (const h of [8.4, 14.5, 20.6, 26.7, 32.8]) lathe("bronze", c, [[R, h - 0.3], [R + 0.16, h - 0.3], [R + 0.16, h + 0.3], [R, h + 0.3]], 22); lathe("bronze", c, [[R, 38.8], [R + 0.5, 39], [R + 0.5, 47]], 44); for (let i = 0; i < 44; i += 2) { const a = 2 * Math.PI * i / 44; tube("bronze", [c[0] + Math.cos(a) * (R + 0.55), c[1] + Math.sin(a) * (R + 0.55), 39], [c[0] + Math.cos(a) * (R + 0.55), c[1] + Math.sin(a) * (R + 0.55), 47.2], 0.14, 0.14, 4); } { const ring = (r) => Array.from({ length: 44 }, (_, i) => [c[0] + Math.cos(i * Math.PI / 22) * r, c[1] + Math.sin(i * Math.PI / 22) * r]); flat("dark roof", ring(R + 0.3), 45.4); const a = ring(R + 0.5), b = ring(R - 0.4); a.forEach((p, i) => { const j = (i + 1) % 44; quad("bronze", [...p, 47], [...a[j], 47], [...b[j], 47], [...b[i], 47]); quad("bronze", [...b[j], 45.4], [...b[i], 45.4], [...b[i], 47], [...b[j], 47]); }); }
    flat("gravel roof", [[60, 32], [90, 32], [90, 50.8], [96.4, 50.8], [96.4, 220.6], [5.6, 220.6], [5.6, 210], [60, 210]], 41.2); box("white roof", 63, 121.2, 41.2, 88, 122.4, 42.4); { const q = F([96.35, 220.6], [96.35, 51]); q.wall("school brick", rect(0, q.L, 41.2, 42)); }

    // the side toward the expressway: tall arched windows, a stone coping, a dark louvered band and the curved metal roof
    const w = F([W, 221.6], [W, 25.4]), cols = Array.from({ length: 15 }, (_, i) => 13 + i * 12.4); w.wall("school brick", rect(0, w.L, 0, TOP), cols.flatMap((s) => [{ pts: arched(s, 5, 22.6, 33.4, 10), d: 0.6, m: "school windows" }, { pts: rect(s - 2.5, s + 2.5, 5, 13.6), d: 0.6, m: "school windows" }])); for (const s of cols) { w.bar("limestone", s - 2.9, s + 2.9, 22, 22.6, 0, 0.3); w.bar("limestone", s - 2.9, s + 2.9, 4.4, 5, 0, 0.3); w.hood("school brick", s, 33.4, 2.5, 3.1, 0, 0.14, 0, 0, 10); } w.bar("limestone", 0, w.L, TOP - 0.6, TOP + 0.8, -1.4, 0.3);
    const g = F([W, 25.4], [62, 25.4]), sc = [7, 17.8, 28.3, 38.8, 49.6]; g.wall("school brick", rect(0, g.L, 0, TOP), sc.flatMap((s) => [{ pts: arched(s, 5, 22.6, 33.4, 10), d: 0.6, m: "school windows" }, { pts: arched(s, 5.4, 0.3, 9, 10), d: 0.7, m: "school windows" }])); for (const s of sc) g.bar("limestone", s - 2.9, s + 2.9, 22, 22.6, 0, 0.3); g.bar("limestone", 0, g.L, TOP - 0.6, TOP + 0.8, -1.4, 0.3); const g2 = F([62, 25.4], [62, 31]); g2.wall("school brick", rect(0, g2.L, 0, TOP)); g2.bar("limestone", 0, g2.L, TOP - 0.6, TOP + 0.8, -1.4, 0.3); flat("gravel roof", [[6, 26.4], [61, 26.4], [61, 32], [6, 32]], 41.2);
    const V0 = 30.6, V1 = 210.6, arc = [[3.6, 51], [7, 52.7], [10, 54], [15, 55.9], [20, 57.3], [26, 58.4], [33, 58.9], [40, 58.5], [46, 57.2], [53, 54.8], [58, 52.8], [62.8, 50.6]], inner = arc.map(([u, h]) => [Math.max(7, Math.min(60.6, u)), h - 0.9]);
    // two wells in the roof hold the machinery
    const wells = [[10, 53, 80, 122], [10, 33, 52, 77]], cutV = [V0 - 0.8, 52, 77, 80, 122, V1 + 0.8]; let len = 0; for (let i = 0; i + 1 < arc.length; i++) { const [a, b] = [arc[i], arc[i + 1]], d = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let j = 0; j + 1 < cutV.length; j++) { const v0 = cutV[j], v1 = cutV[j + 1]; if (wells.some((q) => a[0] >= q[0] - 0.01 && b[0] <= q[1] + 0.01 && v0 >= q[2] - 0.01 && v1 <= q[3] + 0.01)) continue; const l = len, nn = (k) => { const p = arc[Math.max(0, k - 1)], q = arc[Math.min(arc.length - 1, k + 1)]; return unit([-(q[1] - p[1]), 0, q[0] - p[0]]); }; quad("vault roof", [a[0], v0, a[1]], [b[0], v0, b[1]], [b[0], v1, b[1]], [a[0], v1, a[1]], (q) => [q[1], l + (q[0] - a[0])], [nn(i), nn(i + 1), nn(i + 1), nn(i)]); } len += d; }
    const hAt = (u) => { for (let i = 0; i + 1 < arc.length; i++) if (u <= arc[i + 1][0]) return arc[i][1] + (arc[i + 1][1] - arc[i][1]) * (u - arc[i][0]) / (arc[i + 1][0] - arc[i][0]); return arc.at(-1)[1]; };
    for (const [u0, u1, v0, v1] of wells) { const up = (a, b) => [a, ...arc.filter(([u]) => u > a && u < b).map(([u]) => u), b]; const us = up(u0, u1); for (const [v, inn] of [[v0, 1], [v1, 0]]) { const poly = [[u0, 42], [u1, 42], ...us.slice().reverse().map((u) => [u, hAt(u)])]; const q = inn ? F([u1, v], [u0, v]) : F([u0, v], [u1, v]); q.wall("louvers", inn ? poly.map(([u, h]) => [u1 - u, h]) : poly.map(([u, h]) => [u - u0, h])); } for (const [u, inn] of [[u0, 1], [u1, 0]]) { const q = inn ? F([u, v0], [u, v1]) : F([u, v1], [u, v0]); q.wall("louvers", rect(0, q.L, 42, hAt(u))); } flat("white roof", [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], 42); }
    for (const [v0, v1] of [[105.5, 114], [82.5, 91]]) { box("steel", 13, v0, 42.6, 51, v1, 50.4); for (const u of [16.5, 21.5]) for (const v of [2.1, 6.3]) lathe("dark", [u, v0 + v], [[1.6, 50.4], [1.6, 50.75], [0, 50.76]], 12); } box("steel", 13, 95, 42, 26, 102, 48); box("limestone", 28, 94.6, 42, 45, 101, 46.6); box("steel", 13, 54, 42, 22, 60, 47); box("dark", 24, 62, 42, 31, 74, 47.4); box("steel", 12, 65, 42, 20, 73, 46.6);
    // the band under the eaves, the end walls and the eave itself
    const lv = F([7, V1], [7, V0]); lv.wall("louvers", rect(0, lv.L, 41.2, 51.7)); for (let i = 0; i <= 18; i++) lv.bar("dark", i * 9.95, i * 9.95 + 0.45, 41.2, 51.4, 0, 0.3); const lr = F([60.6, V0], [60.6, V1]); lr.wall("louvers", rect(0, lr.L, 41.2, 50.8)); for (const [v, south] of [[V0, 1], [V1, 0]]) { const q = south ? F([7, v], [60.6, v]) : F([60.6, v], [7, v]), poly = [[7, 41.2], [60.6, 41.2], ...inner.slice().reverse()].filter((p, i, a) => !i || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > 0.05); q.wall("louvers", poly.map(([u, h]) => [south ? u - 7 : 60.6 - u, h])); for (let i = 0; i + 1 < arc.length; i++) { const [a, b] = [arc[i], arc[i + 1]], y = south ? V0 - 0.8 : V1 + 0.8, z = [[a[0], y, a[1] - 0.9], [b[0], y, b[1] - 0.9], [b[0], y, b[1]], [a[0], y, a[1]]]; quad("dark", ...(south ? z : z.reverse())); const k = [[a[0], V0 - 0.8, a[1] - 0.9], [a[0], V1 + 0.8, a[1] - 0.9], [b[0], V1 + 0.8, b[1] - 0.9], [b[0], V0 - 0.8, b[1] - 0.9]]; if (south) quad("dark", ...k); } }
    quad("dark", [3.6, V1 + 0.8, 50.1], [3.6, V0 - 0.8, 50.1], [3.6, V0 - 0.8, 51], [3.6, V1 + 0.8, 51]); quad("dark", [62.8, V0 - 0.8, 49.7], [62.8, V1 + 0.8, 49.7], [62.8, V1 + 0.8, 50.6], [62.8, V0 - 0.8, 50.6]);
  }

  // ================================================================== 703 W Monroe St, at Desplaines
  {
    const W = 7, E = 97.2, S = 222.2, N = 293, TOP = 31, e = F([E, S], [E, N]), n = F([E, N], [W, N]), w = F([W, N], [W, S]);
    const two = (c, a, b, d = 1.75, k = 2.9) => [-d, d].map((x) => ({ pts: rect(c + x - k / 2, c + x + k / 2, a, b), d: 0.5, m: "sash windows", r: "limestone" }));
    const doors = [[8.6, 10], [25.6, 13.4], [44.6, 11], [61.6, 11]], tudor = (s, k) => arched(s, k, 0.2, 11.4, 12, 4.4);
    e.wall("corner brick", rect(0, e.L, 0, TOP), [...doors.map(([s, k]) => ({ pts: tudor(s, k), d: 1.2, m: "brown doors", r: "limestone" })), ...two(8.6, 18.6, 25.6), ...two(61.6, 18.6, 25.6), ...Array.from({ length: 9 }, (_, i) => ({ pts: rect(18.6 + i * 3.6, 20.7 + i * 3.6, 18.6, 25.6), d: 0.5, m: "sash windows" }))]);
    for (const [s, k] of doors) { const q = tudor(s, k).slice(2), o = q.map(([x, h]) => [s + (x - s) * (1 + 1.7 / k), 11.4 + (h - 11.4) * 1.2]); for (let i = 0; i + 1 < q.length; i++) e.raise("limestone", [q[i], o[i], o[i + 1], q[i + 1]], 0, 0.35); for (const g of [-1, 1]) for (let i = 0; i < 6; i++) e.bar("limestone", Math.min(s + g * k / 2, s + g * (k / 2 + (i % 2 ? 1.3 : 0.85))), Math.max(s + g * k / 2, s + g * (k / 2 + (i % 2 ? 1.3 : 0.85))), i * 1.9, (i + 1) * 1.9, 0, 0.35); }
    n.wall("corner brick", rect(0, n.L, 0, TOP), [{ pts: rect(8.4, 13.4, 0.4, 11), d: 0.8, m: "brown doors", r: "limestone" }, ...two(10.9, 17.6, 25.4), ...[31, 45, 59, 73].flatMap((c) => [...two(c, 18.6, 25.4), ...two(c, 5.6, 12.6)])]);
    n.raise("limestone", [[7.2, 0], [8.4, 0], [8.4, 11], [13.4, 11], [13.4, 0], [14.6, 0], [14.6, 12.2], [7.2, 12.2]], 0, 0.3); n.bar("limestone", 7.4, 14.4, 25.4, 26.3, 0, 0.3); n.bar("limestone", 7.4, 14.4, 16.7, 17.6, 0, 0.3); e.bar("limestone", 58, 65.2, 25.6, 26.3, 0, 0.3); e.bar("limestone", 58, 65.2, 17.8, 18.6, 0, 0.3); e.bar("limestone", 5, 12.2, 25.6, 26.3, 0, 0.3); e.bar("limestone", 5, 12.2, 17.8, 18.6, 0, 0.3); e.bar("limestone", 17.6, 51, 17.9, 18.6, 0, 0.3); for (const c of [31, 45, 59, 73]) for (const h of [18.6, 5.6]) n.bar("limestone", c - 3.6, c + 3.6, h - 0.6, h, 0, 0.3);
    n.bar("limestone", 0, 8.4, 0, 4.6, 0, 0.35); n.bar("limestone", 13.4, n.L, 0, 4.6, 0, 0.35); for (const f of [e, n]) { f.bar("limestone", 0, f.L, 27.6, 28.4, 0, 0.45); f.bar("limestone", 0, f.L, TOP, TOP + 0.55, -1.1, 0.3); } for (const s of [3.6, 18.2, 87.6]) n.bar("limestone", s - 0.45, s + 0.45, 4.6, 32.4, 0, 0.3); for (const s of [0.6, 16.6, 53.4, 69.8]) e.bar("limestone", s - 0.45, s + 0.45, 16.8, 32.4, 0, 0.3);
    // stepped parapets over the corner bays, with plain stone shields
    for (const [f, s] of [[n, 10.9], [e, 61.6], [e, 8.6]]) { f.raise("corner brick", [[s - 6.6, TOP], [s + 6.6, TOP], [s + 6.6, 32.6], [s + 3.8, 32.6], [s + 3.8, 33.6], [s - 3.8, 33.6], [s - 3.8, 32.6], [s - 6.6, 32.6]], -1, 0.02, true); f.raise("limestone", rect(s - 3.9, s + 3.9, 33.6, 34), -1.1, 0.2, true); f.raise("limestone", rect(s - 1.3, s + 1.3, 28.4, 34.8), -0.6, 0.42, true); }
    w.wall("common brick", rect(0, w.L, 0, TOP), [14, 30, 46].flatMap((s) => [[18.6, 25.4], [5.6, 12.6]].map(([a, b]) => ({ pts: rect(s - 1.6, s + 1.6, a, b), d: 0.45, m: "sash windows" })))); w.bar("limestone", 0, w.L, TOP, TOP + 0.55, -1.1, 0.2);
    // the roof, with the light court beside the school
    const court = [[8, 223], [72, 223], [72, 228.4], [60, 228.4], [60, 236], [8, 236]]; flat("white roof", [[8, 236], [60, 236], [60, 228.4], [72, 228.4], [72, 223], [96.2, 223], [96.2, 292], [8, 292]], 30); flat("dark roof", court, 18); for (const [a, b] of [[[60, 236], [8, 236]], [[60, 228.4], [60, 236]], [[72, 228.4], [60, 228.4]], [[72, 223], [72, 228.4]]]) { const q = F(b, a); q.wall("common brick", rect(0, q.L, 18, 30.6)); }
    { const q = F([96.2, 292], [96.2, 223]), r = F([8, 292], [96.2, 292]); void r; q.wall("corner brick", rect(0, q.L, 30, 30.95)); const k = F([8, 291.95], [96.2, 291.95]); k.wall("corner brick", rect(0, k.L, 30, 30.95)); }
    for (const [u0, v0, u1, v1, h] of [[25, 262, 29, 288, 34], [48, 262, 72, 266, 33], [52, 250, 74, 254, 33.4], [73, 247, 96, 250, 33], [13, 245, 19, 257, 35], [10, 238, 32, 241, 32], [20, 262, 24, 270, 33.6]]) box("steel", u0, v0, 30, u1, v1, h);
  }

  // ================================================================== Cardinal Bernardin Archives and Records Center, 711 W Monroe St
  {
    const TOP = 44.3, m = "limestone panels", c = [[-92.6, 271], [-92.6, 134.4]], w = F(...c), dk = (s, k, a, b) => ({ pts: rect(s - k / 2, s + k / 2, a, b), d: 0.75, m: "dark windows" });
    // the side toward the expressway: small windows by the corner, then eleven regular bays, and wider windows on the ground floor
    const reg = Array.from({ length: 11 }, (_, i) => 30 + i * 10.4), rows = [[32.6, 39.8], [20.6, 26.8]], open = rows.flatMap(([a, b]) => [dk(1.9, 2.2, a, b), dk(14, 2.4, a + (a > 30 ? 2.6 : 0), b), ...reg.map((s) => dk(s, 3.6, a, b))]); open.push(...[10, 54, 72, 92, 111, 133].map((s) => dk(Math.min(s, w.L - 4), 6.4, 8.4, 16.2)), dk(31, 4.4, 8.4, 13));
    w.wall(m, rect(0, w.L, 0, TOP), open); for (const [s, h, k] of [[14, 32.8, 2.4], [31, 13.3, 4.4]]) w.raise("louvers", rect(s - k / 2, s + k / 2, h, h + 2.2), 0, 0.12); for (const q of open) w.bar("limestone", q.pts[0][0] - 0.2, q.pts[1][0] + 0.2, q.pts[0][1] - 0.35, q.pts[0][1], 0, 0.16);
    const j1 = F([-104.8, 293], [-104.8, 271]), j2 = F([-104.8, 271], [-92.6, 271]), n = F([-2.4, 293], [-104.8, 293]), e = F([-2.4, 124.5], [-2.4, 293]), s = F([-92.6, 124.5], [-2.4, 124.5]);
    j1.wall(m, rect(0, j1.L, 0, TOP)); j2.wall(m, rect(0, j2.L, 0, TOP)); const nc = Array.from({ length: 8 }, (_, i) => 9 + i * 10.6), no = [...rows, [7, 14.8]].flatMap(([a, b], r) => nc.filter((_, i) => r < 2 || i !== 4).map((q) => dk(q, r < 2 ? 3.6 : 4.2, a, b))); n.wall(m, rect(0, n.L, 0, TOP), [...no, { pts: rect(nc[4] - 3, nc[4] + 3, 0.4, 10), d: 1.2, m: "brown doors" }]); for (const q of no) n.bar("limestone", q.pts[0][0] - 0.2, q.pts[1][0] + 0.2, q.pts[0][1] - 0.35, q.pts[0][1], 0, 0.16); n.bar("limestone", nc[4] - 4.4, nc[4] + 4.4, 10, 11.4, 0, 0.6);
    e.wall("archives brick", rect(0, e.L, 0, TOP), rows.flatMap(([a, b]) => [20, 42, 64, 86, 108, 130, 150].map((q) => dk(q, 3.4, a, b))));
    const so = [[10, 1], [18, 1], [47, 0], [52, 0], [66, 1], [80, 1]].flatMap(([q, big]) => rows.map(([a, b]) => dk(q, big ? 3.4 : 2.2, big ? a : a + 3, b))).concat([dk(16, 6, 6, 14), dk(66, 5, 6, 14), { pts: rect(28, 38, 0.3, 11), d: 0.9, m: "brown doors" }]); s.wall("archives brick", rect(0, s.L, 0, TOP), so); for (const q of so) if (q.m !== "brown doors") s.bar("limestone", q.pts[0][0] - 0.2, q.pts[1][0] + 0.2, q.pts[0][1] - 0.35, q.pts[0][1], 0, 0.16);
    for (const f of [w, j1, j2, n, e, s]) { f.bar("limestone", 0, f.L, TOP, TOP + 0.5, -1.1, 0.12); f.bar("limestone", 0, f.L, 0, 1.4, 0, 0.2); }
    // the chimney at the south-west corner, limestone to the west and brick behind
    box(m, -97.4, 125.4, 0, -92.4, 134.4, 55.8); box("archives brick", -92.4, 125.4, 44, -91.2, 134.4, 55.8); box("limestone", -97.8, 125, 55.8, -90.8, 134.8, 56.6); box("dark", -96.6, 126.4, 56.6, -92, 133.4, 56.75); { const q = F([-92.6, 126], [-92.6, 124.5]); void q; const f = F([-92.6, 125.4], [-92.6, 124.5]); f.wall("archives brick", rect(0, f.L, 0, TOP)); }
    const inside = [[-91.6, 125.5], [-3.4, 125.5], [-3.4, 292], [-103.8, 292], [-103.8, 272], [-91.6, 272]]; flat("gravel roof", inside, 43.1); inside.forEach((p, i) => { const q = F(inside[(i + 1) % 6], p); q.wall("limestone", rect(0, q.L, 43.1, TOP)); });
    box("archives brick", -67.6, 125.6, 43.1, -46.4, 147.6, 52.2); box("limestone", -68, 125.2, 52.2, -46, 148, 52.8); box("dark roof", -67, 126.2, 52.8, -47, 147, 52.9);
    // ducts and units on the roof
    box("steel", -72, 186, 43.1, -64.4, 208, 48.4); box("steel", -88.6, 196.6, 43.6, -72, 200.4, 46); box("steel", -89, 133, 43.6, -85.4, 200.4, 46); box("steel", -85.4, 131, 43.6, -67.6, 134.2, 46); box("steel", -84.6, 137.4, 43.6, -81.6, 193, 45.6); box("steel", -81.6, 190, 43.6, -72, 193, 45.6); box("steel", -81.6, 137.4, 43.6, -67.6, 140.2, 45.6);
    for (const [u0, v0, u1, v1, h] of [[-22, 201, -10, 207, 47], [-64, 164, -56, 168, 46.4], [-46, 161, -42, 170, 46.6], [-37, 163, -33, 172, 47], [-81, 155, -67, 158, 45.6], [-60, 155, -52, 158, 46], [-50, 155, -46, 158, 46], [-32, 254, -11, 256, 45], [-32, 260, -28, 262, 45], [-90, 257, -83, 260, 45]]) box("steel", u0, v0, 43.1, u1, v1, h);
  }

  // ================================================================== the ground
  {
    const G = 0.35, inset = [[-103.6, -101.6], [99, -101.6], [99, 293.6], [-106, 293.6], [-106, 270], [-100.4, 120], [-100.4, -17]];
    // sidewalks on Desplaines and Adams, then the paved parts of the block
    const slab = (m, ring, h) => { flat(m, ring, h); const c = ccw(ring); c.forEach((p, i) => { const q = c[(i + 1) % c.length]; quad(m, [...p, -0.4], [...q, -0.4], [...q, h], [...p, h]); }); };
    slab("sidewalk", [[-104, -114], [109, -114], [113.6, -113], [117, -109.6], [118, -105], [118, 293.6], [99, 293.6], [99, -101.6], [-104, -101.6]], G); slab("drive", inset, G - 0.02);
    const patch = (m, ring, h = G + 0.2) => slab(m, ring, h);
    patch("play turf", [[-88, -16], [-6.5, -16], [-6.5, 24], [2, 32], [2, 72], [-88, 72]]); patch("lawn", [[-5.5, -18], [62.5, -18], [62.5, 21], [-5.5, 21]]); patch("mulch", [[-100, -14], [-88.6, -14], [-88.6, 76], [-100, 76]]); for (const u of [15.5, 26, 37, 47.5]) patch("mulch", [[u, 21.6], [u + 6, 21.6], [u + 6, 25], [u, 25]]);
    patch("mulch", [[88, -29], [97.5, -29], [97.5, -11], [88, -11]]); patch("mulch", [[88.5, 16], [97.5, 16], [98.4, 48], [95.6, 49.4], [95, 36], [88.5, 30]]); patch("mulch", [[-58, -101], [-28, -101], [-28, -99.6], [-44.2, -99.6], [-44.2, -88], [-51, -88], [-58, -95]]); patch("mulch", [[-24, -108.4], [80, -108.4], [80, -103.6], [-24, -103.6]]);
    // the round stone seat in the play yard
    for (let i = 0; i < 9; i++) { const a = -1.75 + i * 0.22, b = a + 0.22, c = [-28, 32], p = [[9.4, a], [11, a], [11, b], [9.4, b]].map(([r, q]) => [c[0] + Math.cos(q) * r, c[1] + Math.sin(q) * r]); slab("limestone", p, 2); } flat("sidewalk", disc(-28, 32, 9.3, 20), G + 0.35); box("steel", -72, 40, 0.5, -66, 46, 1.2); for (const [u, v] of [[-72, 40], [-66, 40], [-72, 46], [-66, 46]]) tube("steel", [u, v, 0.4], [u, v, 9], 0.2); box("play turf", -73, 39, 9, -65, 47, 9.4, true);
    // iron fences: along Adams St beside the church, and round the play yard
    const fence = (a, b, h) => { const f = F(a, b), k = Math.round(f.L / 8); for (let i = 0; i <= k; i++) tube("iron", f.at(i * f.L / k, 0), f.at(i * f.L / k, h + 0.3), 0.14, 0.14, 4); for (const z of [0.9, h - 0.4]) f.bar("iron", 0, f.L, z, z + 0.14, -0.05, 0.05); const n = Math.round(f.L / 1.1); for (let i = 1; i < n; i++) { const s = i * f.L / n; quad("iron", f.at(s - 0.05, 0.9, 0.02), f.at(s + 0.05, 0.9, 0.02), f.at(s + 0.05, h, 0.02), f.at(s - 0.05, h, 0.02)); quad("iron", f.at(s + 0.05, 0.9, -0.02), f.at(s - 0.05, 0.9, -0.02), f.at(s - 0.05, h, -0.02), f.at(s + 0.05, h, -0.02)); } };
    fence([-24, -108.9], [80, -108.9], 4); fence([-58, -101.4], [-28, -101.4], 4); fence([-100.2, 76.6], [-1, 76.6], 6); fence([-100.2, 76.6], [-100.2, -16], 6);
    // twin-globe street lamps
    for (const [u, v] of [[111, -40], [111, 4], [111, 60], [111, 120], [111, 180], [111, 240]]) { lathe("iron", [u, v], [[0.75, 0.3], [0.7, 1.6], [0.35, 2.4], [0.26, 12]], 8); tube("iron", [u, v - 1.7, 12], [u, v + 1.7, 12], 0.16, 0.16, 5); for (const d of [-1.7, 1.7]) lathe("lamp glass", [u, v + d], [[0.3, 12], [0.7, 12.7], [0.72, 13.4], [0.35, 14.2], [0, 14.4]], 8); }

    // ---- trees and shrubs, instanced: [u, v, height, crown radius, dark]
    if (trees) {
      const list = [[-66, 67, 31, 16, 0], [-19, 48, 31, 15, 0], [-50, 28, 23, 10, 0], [-48, -21, 20, 10, 0], [-29, -23, 18, 7, 0], [-93.5, -7, 18, 8, 1], [-93.5, 7, 21, 9, 1], [-93.5, 22, 20, 9, 1], [-93.5, 37, 21, 9, 1], [-93.5, 52, 20, 9, 1], [-93.5, 66, 19, 8, 1], [108, 206, 31, 10, 0], [108, 186, 30, 10, 0], [108, 165, 31, 9, 0], [108, 146, 30, 9, 0], [108, 114, 31, 10, 0], [108, 92, 29, 10, 0], [109, 44, 17, 6, 0], [109, 22, 16, 6, 0], [109, 2, 18, 6, 0], [109, -18, 17, 6, 0], [-48, -109, 30, 10, 1], [-9, -110, 12, 4, 0], [46, -110, 21, 7, 0], [84, -111, 15, 4.5, 0], [112, -84, 15, 4.5, 0]];
      const r = rng(97), blobs = { leaves: [], "dark leaves": [] }; for (const [u, v, h, R, d] of list) { const trunk = h * 0.42; tube("bark", [u, v, 0.2], [u, v, trunk + R * 0.4], Math.max(0.35, R * 0.055), Math.max(0.2, R * 0.03), 6); const n = 8; for (let i = 0; i < n; i++) { const a = i * 2.4 + r(), q = i ? R * (0.42 + r() * 0.16) : 0, z = i ? trunk + (h - trunk) * (0.18 + 0.55 * ((i * 0.37) % 1)) : trunk + (h - trunk) * 0.6, s = R * (i ? 0.5 + r() * 0.12 : 0.62); blobs[d ? "dark leaves" : "leaves"].push([u + Math.cos(a) * q, v + Math.sin(a) * q, Math.min(z, h - s * 0.8), s, r() * 6, Math.min(s, (h - trunk) * 0.42)]); for (let k = 0; k < 1; k++) if (i % 3 === 1) tube("bark", [u, v, trunk * 0.85], [u + Math.cos(a) * q * 0.8, v + Math.sin(a) * q * 0.8, z], R * 0.028, R * 0.012, 4); } }
      const shrubs = []; const row = (a, b, n, s) => { for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; shrubs.push([a[0] + (b[0] - a[0]) * t + (r() - 0.5), a[1] + (b[1] - a[1]) * t + (r() - 0.5), 0.6 + s * 0.35, s * (0.85 + r() * 0.3), r() * 6, s * 0.8]); } };
      row([-22, -106], [78, -106], 26, 1.5); row([92, -27], [92, -13], 5, 2); row([94, 19], [96, 44], 7, 1.9); row([-52, -97], [-32, -100.2], 6, 1.5); for (const u of [18.5, 29, 40, 50.5]) row([u - 2, 23.3], [u + 2, 23.3], 3, 1.2); row([-96, -12], [-96, 74], 20, 2); blobs.shrub = shrubs;
      // one lumpy ball, a little squashed, repeated
      const g = new THREE.IcosahedronGeometry(1, 1), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), k = 0.9 + 0.14 * Math.sin(x * 5 + y * 3) * Math.cos(z * 4 - y * 2); q.setXYZ(i, x * k, y * k, z * k); } g.deleteAttribute("uv"); { const n = g.attributes.normal; for (let i = 0; i < q.count; i++) { const l = Math.hypot(q.getX(i), q.getY(i), q.getZ(i)); n.setXYZ(i, q.getX(i) / l, q.getY(i) / l, q.getZ(i) / l); } }
      const o = new THREE.Object3D(), col = new THREE.Color(); for (const [m, L] of Object.entries(blobs)) { const I = new THREE.InstancedMesh(g, mats[m], L.length); I.name = `trees: ${m}`; L.forEach(([u, v, h, s, a, k], i) => { o.position.set(u, h, -v); o.rotation.set(0, a, 0); o.scale.set(s, k, s); o.updateMatrix(); I.setMatrixAt(i, o.matrix); const t = 0.86 + rng(i + 5)() * 0.28; I.setColorAt(i, col.setRGB(t, t, t * 0.95)); }); I.computeBoundingSphere(); body.add(I); }
    }
  }

  for (const [m, T] of Object.entries(B)) {                                     // one mesh per look
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(T.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(T.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(T.t, 2));
    const mesh = new THREE.Mesh(g, mats[m]); mesh.name = m; mesh.castShadow = mesh.receiveShadow = true; body.add(mesh);
  }
  root.updateMatrixWorld(true);
  return root;
}
