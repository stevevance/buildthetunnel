/*
 * The former Cook County Hospital (Paul Gerhardt, 1914), 1835 W Harrison St, Chicago, restored in 2018-2020 as two hotels
 * and offices. Drawn as it stands, for Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 180.8 m NAVD88. Inside, the building has its own
 * frame: u runs along the front (east is +), v runs south, turned 1.35 degrees. The turn is baked into every vertex.
 *
 * Measured (refs/measurements.json):
 *   - outline: OpenStreetMap ways 1504318157, 209825217, 1504318156 and 1504318158, within about 1 m of the 2022 LiDAR
 *   - roofs: LiDAR; floor levels, columns, arches, dormers and windows of the front: solved from two drone photos (about 0.4 m)
 *   - the back: counted and scaled on March 2026 aerials
 * Assumed: the recess behind the columns (1.7 m), how far bands project, the sides' window spacing, panel colors, trees.
 * The whole list, and every source, is in cook-county-hospital.md.
 * About 58,600 triangles and 32 materials.
 */
export const COOK_COUNTY_HOSPITAL_CENTRE = [-87.6727, 41.87384];
const KZ = 111070, TILT = 1.35 * Math.PI / 180;
// OpenStreetMap outlines of the buildings this model replaces
const OSM = {
  209825217: [[-87.6722877, 41.8737552], [-87.6722942, 41.8739479], [-87.6721888, 41.8739484], [-87.672189, 41.8739568], [-87.6720386, 41.8739598], [-87.6720108, 41.8739602], [-87.6718922, 41.8739617], [-87.6718812, 41.8739619], [-87.6718808, 41.8739463], [-87.6716843, 41.8739496], [-87.6716816, 41.873862], [-87.6716793, 41.873786], [-87.6717883, 41.8737842], [-87.6717872, 41.8737467], [-87.6722872, 41.8737382], [-87.6722877, 41.8737552]],
  1504318156: [[-87.6731269, 41.8739339], [-87.6731212, 41.8737412], [-87.6731208, 41.8737284], [-87.6731454, 41.8737279], [-87.6735714, 41.8737205], [-87.6735972, 41.87372], [-87.6735983, 41.8737543], [-87.673717, 41.8737522], [-87.6737195, 41.8738303], [-87.6737223, 41.8739197], [-87.6735138, 41.8739233], [-87.6735142, 41.8739351], [-87.673372, 41.8739376], [-87.673222, 41.8739402], [-87.6732213, 41.8739324], [-87.6731269, 41.8739339]],
  1504318157: [[-87.6722877, 41.8737552], [-87.6726078, 41.8737496], [-87.6726071, 41.8737263], [-87.6726959, 41.8737247], [-87.6727799, 41.8737233], [-87.6727807, 41.8737472], [-87.6731212, 41.8737412], [-87.6731269, 41.8739339], [-87.6729254, 41.8739372], [-87.6729257, 41.8739449], [-87.6728281, 41.8739465], [-87.6727305, 41.8739481], [-87.6726982, 41.8739487], [-87.6726722, 41.8739491], [-87.6725786, 41.8739506], [-87.672485, 41.8739522], [-87.6724819, 41.8739438], [-87.6722942, 41.8739479], [-87.6722877, 41.8737552]],
  1504318158: [[-87.6727305, 41.8739481], [-87.6727312, 41.873978], [-87.6726735, 41.8739795], [-87.6726722, 41.8739491], [-87.6726982, 41.8739487], [-87.6727305, 41.8739481]],
};
const COS = Math.cos(TILT), SIN = Math.sin(TILT);
const turn = ([u, v]) => [u * COS + v * SIN, -u * SIN + v * COS];
const shift = (origin) => [(COOK_COUNTY_HOSPITAL_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - COOK_COUNTY_HOSPITAL_CENTRE[1]) * KZ];
const CURB = -22.4, BAY = -19.4, BACK = 15.4;                    // Harrison's curb, the curb in the drop-off bay, the back drive's edge
const SITE = [[89, CURB], [31, CURB], [26, BAY], [-26, BAY], [-31, CURB], [-88.4, CURB], [-88.4, BACK], [89, BACK]];
// [W, S, E, N]
export const COOK_COUNTY_HOSPITAL_BBOX = (() => {
  const p = SITE.map(turn), [lon, lat] = COOK_COUNTY_HOSPITAL_CENTRE, k = 111320 * Math.cos(lat * Math.PI / 180), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
  return [lon + Math.min(...xs) / k, lat - Math.max(...zs) / KZ, lon + Math.max(...xs) / k, lat - Math.min(...zs) / KZ].map((v) => +v.toFixed(6));
})();
// The ground the model covers, as one flat closed ring [x0, z0, x1, z1, ..., x0, z0] round origin
export function cookCountyHospitalSite(origin = COOK_COUNTY_HOSPITAL_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...SITE, SITE[0]].map(turn).flatMap(([x, z]) => [x + ox, z + oz])];
}
// For the map's `replaces`: the OpenStreetMap buildings this model stands for, as flat closed rings round origin
export function cookCountyHospitalBuildingFootprints(origin = COOK_COUNTY_HOSPITAL_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return Object.values(OSM).map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]));
}

// ---------- the building's numbers ----------
const FRONT = -11.2;                                             // the central wall's plane; D below is metres north of it
const PAV = 0.85, END = -1.1, ENT = 0.95, DEEP = 1.7;            // pavilions, end sections, entrance; how far the orange wall sits back
// The two wings of the front, east and west: pavilion's inner and outer edge, building's end, columns, windows
const WINGS = [
  { m: 1, i: 42.5, o: 68, e: 84.4, cols: [59.3, 52], ends: [64.6, 46.7], rec: [50.1, 61.3], arch: 55.7, ew: [82.5, 79.3, 77.2, 75.1, 73, 70] },
  { m: -1, i: -43.3, o: -67.5, e: -84.5, cols: [-51.5, -59.1], ends: [-46.5, -64.1], rec: [-60.9, -49.5], arch: -55.3, ew: [-81.8, -78.5, -76.4, -74.3, -72.2, -69.3] },
];
const COLS = [36, 28.1, 25.2, 17.6, 14.5, 6.7, 3.8, -3.8, -6.8, -14.3, -17.3, -24.9, -28.1, -35.9];
const BAYS = [32.1, 21.4, 10.6, 0, -10.6, -21.1, -32], MIDS = [26.7, 15.9, 5.3, -5.3, -15.9, -26.5], REC = [-37.9, 38.3];
// Window sill and head on each floor, 1 to 8
const FL = [null, [0.55, 2.35], [4.5, 6.8], [9.95, 11.85], [13.95, 16.55], [18.4, 21.2], [22.95, 25.8], [28.56, 30.3], [32.55, 34.5]];
const VB = 6.2, VE = 8.1, VS = 10.15, VW = 12.1;                 // back walls: behind the new wings, end sections, brick center, new wings
const WING_COLS = [2.7, 6.9, 9.8, 14.5, 18.2, 23.5, 27.5, 31.3, 34.6, 38.8];   // the panel walls' windows, metres from the inner edge

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const pick = (a, r) => a[Math.min(a.length - 1, Math.floor(r * a.length))];
const wingShift = (i, f) => Math.round((rnd(i, f >> 1, 41) - 0.5) * 3) * 0.6;   // panel-wall windows keep in line for two floors, then step sideways

// ---------- textures, all drawn here ----------
const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")]; };
const asTexture = (THREE, c, repeat = true) => { const t = new THREE.CanvasTexture(c); if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const shade = (rgb, k) => `rgb(${rgb.map((v) => Math.round(Math.max(0, Math.min(255, v * k)))).join(",")})`;
// Soft patches of tone that wrap round the tile's edges
function blotches(g, S, n, seed, light, dark, alpha) {
  for (let i = 0; i < n; i++) {
    const x = rnd(i, 1, seed) * S, y = rnd(i, 2, seed) * S, r = S * (0.05 + 0.13 * rnd(i, 3, seed)), k = rnd(i, 4, seed) > 0.5 ? light : dark;
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); q.addColorStop(0, `rgba(${k},${alpha})`); q.addColorStop(1, `rgba(${k},0)`); g.fillStyle = q; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); }
  }
}
// Brick, 4 x 4 m a tile; `groove` paints the base's sunk courses every half metre
function brickTexture(THREE, rgb, wear, groove = false) {
  const [c, g] = canvas(512, 512);
  g.fillStyle = shade(rgb, 0.97); g.fillRect(0, 0, 512, 512);
  for (let r = 0; r < 64; r++) for (let i = 0; i < 20; i++) { g.fillStyle = shade(rgb, 1 + (rnd(i, r, 5) - 0.5) * wear); g.fillRect(((i + (r % 2) / 2) * 25.6) % 512, r * 8, 24.8, 7.2); }
  blotches(g, 512, 14, 3, "255,246,230", "70,55,45", 0.035);
  if (groove) for (let r = 0; r < 8; r++) { g.fillStyle = "rgba(92,74,60,0.55)"; g.fillRect(0, r * 64 + 56, 512, 6); g.fillStyle = "rgba(255,248,236,0.35)"; g.fillRect(0, r * 64 + 62, 512, 2); }
  return asTexture(THREE, c);
}
// Glazed blocks with fine joints and light grime, 4 x 4 m a tile
function blockTexture(THREE, rgb, { w = 0.8, h = 0.5, wear = 0.05, joint = 0.16, grime = 0.07 } = {}) {
  const [c, g] = canvas(512, 512), W = w * 128, H = h * 128;
  for (let r = 0; r < 512 / H; r++) for (let i = 0; i < 512 / W; i++) {
    const x = (i + (r % 2) / 2) * W; g.fillStyle = shade(rgb, 1 + (rnd(i, r, 8) - 0.5) * wear);
    for (const q of [x, x - 512]) { g.fillRect(q, r * H, W, H); }
    g.save(); g.fillStyle = `rgba(70,58,44,${joint})`; for (const q of [x, x - 512]) g.fillRect(q, r * H, 1.6, H); g.fillRect(0, r * H, 512, 1.6); g.restore();
  }
  blotches(g, 512, 12, 17, "255,255,250", "96,84,66", grime);
  return asTexture(THREE, c);
}
// The columns' shaft: 24 painted flutes and the joints between drums
function fluteTexture(THREE) {
  const [c, g] = canvas(768, 512);
  for (let i = 0; i < 24; i++) { const q = g.createLinearGradient(i * 32, 0, i * 32 + 32, 0); for (const [t, k] of [[0, "#fbf8ee"], [0.17, "#f7f3e8"], [0.24, "#b9b2a2"], [0.42, "#cfc9ba"], [0.72, "#ece7db"], [0.88, "#fffdf5"], [1, "#fbf8ee"]]) q.addColorStop(t, k); g.fillStyle = q; g.fillRect(i * 32, 0, 32, 512); }
  for (let r = 1; r < 12; r++) { g.fillStyle = "rgba(100,88,70,0.22)"; g.fillRect(0, r * 42.67, 768, 2); }
  for (const y of [0, 500]) { g.fillStyle = "#f3efe4"; g.fillRect(0, y, 768, 12); }
  return asTexture(THREE, c);
}
// The capitals' scroll: one turning band
function scrollTexture(THREE) {
  const [c, g] = canvas(128, 128); g.fillStyle = "#f6f2e7"; g.fillRect(0, 0, 128, 128);
  for (const [col, w, o] of [["#a89f8d", 7, 0], ["#fffef8", 3, 3]]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); for (let a = 0; a < Math.PI * 5; a += 0.1) { const r = 56 - a * 3 - o; g[a ? "lineTo" : "moveTo"](64 + Math.cos(a - 1.57) * r, 64 + Math.sin(a - 1.57) * r); } g.stroke(); }
  g.fillStyle = "#e9e3d5"; g.beginPath(); g.arc(64, 64, 9, 0, 7); g.fill(); return asTexture(THREE, c, false);
}
// The Greek key over the entrance, one turn a tile
function keyTexture(THREE) {
  const [c, g] = canvas(128, 128); g.fillStyle = "#c4b09a"; g.fillRect(0, 0, 128, 128);
  for (const [dx, col] of [[3, "#8b7662"], [0, "#d6c5b0"]]) { g.strokeStyle = col; g.lineWidth = 8; g.beginPath(); [[0, 100], [104, 100], [104, 26], [30, 26], [30, 76], [76, 76], [76, 52], [54, 52]].forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](x + dx, y + dx)); g.stroke(); g.beginPath(); g.moveTo(100, 100 + dx); g.lineTo(128, 100 + dx); g.stroke(); }
  return asTexture(THREE, c);
}
// The orange wall's grilles: sunk squares, stars and upright bars, 2.6 m a tile
function grilleTexture(THREE) {
  const [c, g] = canvas(256, 128); g.fillStyle = "#d29a4c"; g.fillRect(0, 0, 256, 128); g.fillStyle = "#8a5f2c"; g.fillRect(0, 14, 256, 100);
  g.strokeStyle = g.fillStyle = "#c9944a";
  for (const x of [0, 156]) { g.lineWidth = 7; g.strokeRect(x + 6, 20, 88, 88); g.lineWidth = 6; for (const [a, b] of [[1, 0], [0, 1], [0.7, 0.7], [0.7, -0.7]]) { g.beginPath(); g.moveTo(x + 50 - a * 34, 64 - b * 34); g.lineTo(x + 50 + a * 34, 64 + b * 34); g.stroke(); } }
  for (let i = 0; i < 4; i++) g.fillRect(104 + i * 13, 20, 7, 88);
  return asTexture(THREE, c);
}
// A white roof with ponding stains
function roofTexture(THREE) {
  const [c, g] = canvas(512, 512); g.fillStyle = "#dfdcd3"; g.fillRect(0, 0, 512, 512);
  blotches(g, 512, 46, 29, "246,244,238", "112,98,80", 0.2);
  g.fillStyle = "rgba(120,112,98,0.25)"; for (let i = 0; i < 8; i++) g.fillRect(i * 64, 0, 1.5, 512);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(84,72,58,${0.03 + 0.05 * rnd(i, 9)})`; g.beginPath(); g.ellipse(rnd(i, 7) * 512, rnd(i, 8) * 512, 3 + rnd(i, 5) * 16, 2 + rnd(i, 6) * 7, rnd(i, 4) * 3, 0, 7); g.fill(); }
  return asTexture(THREE, c);
}
// Standing-seam metal, 4 m a tile
function seamTexture(THREE, rgb) {
  const [c, g] = canvas(256, 256); g.fillStyle = shade(rgb, 1); g.fillRect(0, 0, 256, 256); blotches(g, 256, 10, 51, "255,255,255", "70,70,60", 0.08);
  for (let i = 0; i < 8; i++) { g.fillStyle = shade(rgb, 0.72); g.fillRect(i * 32, 0, 3, 256); g.fillStyle = shade(rgb, 1.12); g.fillRect(i * 32 + 3, 0, 2, 256); } return asTexture(THREE, c);
}
function speckle(THREE, rgb, wear, slab = 0) {
  const [c, g] = canvas(256, 256); g.fillStyle = shade(rgb, 1); g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) { g.fillStyle = shade(rgb, 1 + (rnd(i, 3, 61) - 0.5) * wear); g.fillRect(rnd(i, 1, 61) * 256, rnd(i, 2, 61) * 256, 3, 3); }
  blotches(g, 256, 12, 63, "255,255,240", "60,50,40", 0.08);
  if (slab) for (let i = 0; i < 256; i += slab) { g.fillStyle = "rgba(90,82,70,0.35)"; g.fillRect(i, 0, 1.5, 256); g.fillRect(0, i, 256, 1.5); } return asTexture(THREE, c);
}
/*
 * The new back walls' panels, 41.5 x 22.9 m, seen from the south with the inner edge on the left: rows of light, taupe and
 * brown boards of mixed lengths, and charcoal boards above and below the windows.
 */
function panelTexture(THREE) {
  const [c, g] = canvas(1024, 512), kx = 1024 / 41.5, ky = 512 / 22.9, tones = ["#cfcac0", "#c4beb3", "#8f857a", "#82776b", "#6f655b", "#7a6f64"];
  for (let r = 0; r < 30; r++) for (let x = -1 - rnd(r, 1, 71) * 3, i = 0; x < 41.5; i++) { const w = 2 + 4 * rnd(r, i, 72); g.fillStyle = pick(tones, rnd(r, i, 73)); g.fillRect(x * kx, r * 0.763 * ky, w * kx + 1, 0.763 * ky + 1); x += w; }
  g.fillStyle = "#3b4043"; WING_COLS.forEach((s, i) => { for (let f = 0; f < 5; f++) { const x = s + wingShift(i, f) - 0.85, y = 22.9 - (f * 4.55 + 1.1 + 2.3); g.fillRect(x * kx, (y - (rnd(i, f, 74) > 0.35 ? 2.3 : 0.4)) * ky, 1.7 * kx, (rnd(i, f, 74) > 0.35 ? 4.8 : 3) * ky); } });
  g.fillStyle = "rgba(40,36,32,0.35)"; for (let r = 0; r <= 30; r++) g.fillRect(0, r * 0.763 * ky, 1024, 1);
  return asTexture(THREE, c, false);
}
/*
 * Every window, as one sheet of 8 x 4 cells of 128 x 256: sashes with their shades, doors, arched windows, skylights, the new
 * walls' windows, white sunburst grilles. Glass is calm: a deep teal that pales to a soft sky, never black.
 */
const CELL = { sash: [0, 0], open: [0, 1], small: [4, 1], door: [6, 1], arch: [0, 2, 2], sky: [2, 2, 2], wing: [4, 2], round: [0, 3, 1], lower: [1, 3, 2], sun: [3, 3], brickup: [4, 3], coal: [5, 3], shop: [6, 3, 2] };
function windowAtlas(THREE) {
  const [c, g] = canvas(1024, 1024), CREAM = "#e9e2cb";
  const glass = (x, y, w, h, seed, deep = 0) => {
    const q = g.createLinearGradient(x, y, x + w * 0.35, y + h), A = ["#6f949b", "#5d858e", "#7fa1a6"], B = ["#345661", "#2d4d59", "#3c606a"];
    q.addColorStop(0, pick(deep ? B : A, rnd(seed, 1, 81))); q.addColorStop(0.55, pick(B, rnd(seed, 2, 81))); q.addColorStop(1, "#2b4650"); g.fillStyle = q; g.fillRect(x, y, w, h);
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let i = 0; i < 3; i++) { const a = x + rnd(seed, i, 82) * w, b = y + rnd(seed, i, 83) * h, r = w * 0.7, k = g.createRadialGradient(a, b, 0, a, b, r); k.addColorStop(0, "rgba(200,220,224,0.2)"); k.addColorStop(1, "rgba(200,220,224,0)"); g.fillStyle = k; g.fillRect(x, y, w, h); } g.restore();
  };
  const bars = (x, y, w, h, nx, ny, t, col) => { g.fillStyle = col; for (let i = 0; i <= nx; i++) g.fillRect(x + i * (w - t) / nx, y, t, h); for (let j = 0; j <= ny; j++) g.fillRect(x, y + j * (h - t) / ny, w, t); };
  const sash = (x, y, seed, drop, h = 256) => {
    g.fillStyle = CREAM; g.fillRect(x, y, 128, h); glass(x + 11, y + 11, 106, h / 2 - 17, seed); glass(x + 11, y + h / 2 + 6, 106, h / 2 - 19, seed + 9, 1);
    if (drop) { const D = Math.min(h - 24, drop * h); g.fillStyle = pick(["#8fb5a6", "#84ac9f", "#9bbdad", "#a9c4b2"], rnd(seed, 5, 84)); g.fillRect(x + 11, y + 11, 106, D); g.fillStyle = "rgba(60,90,88,0.25)"; g.fillRect(x + 11, y + 11, 106, 7); g.fillRect(x + 11, y + 11 + D - 3, 106, 3); }
    g.fillStyle = CREAM; g.fillRect(x, y + h / 2 - 6, 128, 12); g.fillStyle = "rgba(90,80,60,0.45)"; g.fillRect(x, y + h / 2 + 5, 128, 3); g.fillRect(x, y, 128, 3);
  };
  for (let i = 0; i < 8; i++) sash(i * 128, 0, i, [0.44, 0.44, 0.6, 0.44, 0.8, 0.3, 0.52, 0.44][i]);
  for (let i = 0; i < 4; i++) sash(i * 128, 256, 20 + i, i % 2 ? 0.16 : 0);
  for (const i of [4, 5]) sash(i * 128, 256, 30 + i, i === 4 ? 0.42 : 0.2);
  for (const i of [6, 7]) { const x = i * 128; g.fillStyle = "#efe9d3"; g.fillRect(x, 256, 128, 256); glass(x + 22, 282, 84, 168, 40 + i, 1); bars(x + 20, 280, 88, 172, 2, 5, 5, "#efe9d3"); g.fillStyle = "rgba(90,80,60,0.5)"; g.fillRect(x, 256, 2, 256); g.fillRect(x + 126, 256, 2, 256); g.fillRect(x + 24, 470, 80, 2); }
  glass(0, 512, 256, 256, 51); bars(0, 512, 256, 256, 8, 5, 4, CREAM); bars(0, 512, 256, 256, 4, 2, 11, CREAM);
  glass(256, 512, 256, 256, 53); g.fillStyle = "rgba(143,181,166,0.55)"; g.fillRect(256, 512, 256, 70); bars(256, 512, 256, 256, 9, 3, 5, "#dcdccf");
  for (let i = 4; i < 8; i++) { g.fillStyle = "#33383b"; g.fillRect(i * 128, 512, 128, 256); glass(i * 128 + 9, 521, 110, 160, 60 + i); glass(i * 128 + 9, 690, 110, 69, 70 + i, 1); }
  glass(0, 768, 128, 256, 81, 1); bars(0, 768, 128, 256, 4, 4, 6, CREAM);
  glass(128, 768, 256, 256, 83); bars(128, 768, 256, 256, 8, 4, 5, CREAM); bars(128, 768, 256, 256, 4, 1, 11, CREAM);
  g.fillStyle = "#f4f0e4"; g.fillRect(384, 768, 128, 256); g.fillStyle = "#8d8371"; g.fillRect(394, 788, 108, 216); g.strokeStyle = "#f4f0e4"; g.lineWidth = 9; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(448, 896); g.lineTo(448 + Math.cos(a) * 80, 896 + Math.sin(a) * 160); g.stroke(); } g.fillStyle = "#f4f0e4"; g.beginPath(); g.ellipse(448, 896, 20, 40, 0, 0, 7); g.fill();
  g.fillStyle = "#a8926f"; g.fillRect(512, 768, 128, 256); g.fillStyle = "rgba(80,62,42,0.3)"; for (let i = 0; i < 32; i++) g.fillRect(512, 768 + i * 8, 128, 1.5);
  g.fillStyle = "#393e41"; g.fillRect(640, 768, 128, 256);
  g.fillStyle = "#4a4f50"; g.fillRect(768, 768, 256, 256); glass(776, 776, 240, 240, 91); bars(768, 768, 256, 256, 3, 1, 8, "#4a4f50");
  return asTexture(THREE, c, false);
}

export function buildCookCountyHospital({ THREE, origin = COOK_COUNTY_HOSPITAL_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "cook-county-hospital";
  const [ox, oz] = shift(origin); root.position.set(ox, 0, oz);

  // ---------- materials: one per look, all matte. `tile` is the texture's size in metres ----------
  const mats = {}, bags = {}, tile = {};
  const mat = (name, color, o = {}, t = 4) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...o }); m.name = `cch-${name}`; mats[name] = m; bags[name] = []; tile[name] = t; };
  const map = (name, texture, t) => mat(name, 0xffffff, { map: texture }, t);
  map("terra", blockTexture(THREE, [250, 246, 234])); mat("trim", 0xf3eee1); mat("grime", 0xd9d1c0);
  map("brick", brickTexture(THREE, [226, 211, 193], 0.1)); map("rustic", brickTexture(THREE, [227, 212, 194], 0.08, true));
  map("tan", brickTexture(THREE, [203, 181, 147], 0.14)); map("orange", blockTexture(THREE, [222, 166, 82], { w: 1, h: 0.5, wear: 0.12, joint: 0.22, grime: 0.09 }));
  map("grille", grilleTexture(THREE), 2.6); map("key", keyTexture(THREE), 1); mat("keystone", 0xc9b6a0); map("glass", windowAtlas(THREE));
  map("flute", fluteTexture(THREE)); map("scroll", scrollTexture(THREE)); map("roof", roofTexture(THREE), 26); map("panel", panelTexture(THREE)); mat("white", 0xeff0ee);
  map("seam", seamTexture(THREE, [196, 190, 176])); map("seamgreen", seamTexture(THREE, [158, 170, 164])); mat("granite", 0x8b8884); mat("stone", 0xc9c0b0);
  mat("duct", 0xccb9a2); mat("unit", 0xd3d2ca); mat("unitdark", 0x747a7b); mat("steel", 0x2f3537); mat("coal", 0x3d4245);
  map("walk", speckle(THREE, [206, 199, 185], 0.08, 64), 6); map("lawn", speckle(THREE, [104, 128, 66], 0.35), 7); mat("mulch", 0x72553f); mat("trunk", 0x6b5a4b); mat("curb", 0xb9b2a4);

  // ---------- geometry: every triangle goes in its material's bag, in the building's frame ----------
  const V = (a) => new THREE.Vector3(...a);
  const quad = (m, a, b, c, d, uv, normals) => {                 // counter-clockwise from outside
    const n = normals ? null : V(b).sub(V(a)).cross(V(d).sub(V(a))).normalize();
    for (const i of [0, 1, 2, 0, 2, 3]) bags[m].push([[a, b, c, d][i], uv[i], normals ? normals[i] : n]);
  };
  const tri = (m, a, b, c, uv) => { const n = V(b).sub(V(a)).cross(V(c).sub(V(a))).normalize(); [a, b, c].forEach((p, i) => bags[m].push([p, uv[i], n])); };
  // A wall plane that faces N, S, E or W: c along it (u or v), y up, d outward. `sg` is -1 where c runs right to left from outside
  const facing = (dir, k) => ({ N: { at: (c, y, d = 0) => [c, y, k - d], sg: -1 }, S: { at: (c, y, d = 0) => [c, y, k + d], sg: 1 }, E: { at: (c, y, d = 0) => [k + d, y, c], sg: -1 }, W: { at: (c, y, d = 0) => [k - d, y, c], sg: 1 } })[dir];
  const front = (D) => facing("N", FRONT - D);
  const face = (m, w, c0, c1, y0, y1, d = 0) => {
    if (c1 - c0 < 1e-3 || y1 - y0 < 1e-3) return;
    const [a, b] = w.sg > 0 ? [c0, c1] : [c1, c0], t = tile[m], p = a * w.sg / t, q = b * w.sg / t;
    quad(m, w.at(a, y0, d), w.at(b, y0, d), w.at(b, y1, d), w.at(a, y1, d), [[p, y0 / t], [q, y0 / t], [q, y1 / t], [p, y1 / t]]);
  };
  // A box on a wall. skip: b back, d bottom, t top, l the low-c end, h the high-c end
  const box = (m, w, c0, c1, y0, y1, d0, d1, skip = "b") => {
    const [a, b] = w.sg > 0 ? [c0, c1] : [c1, c0], [sa, sb] = w.sg > 0 ? ["l", "h"] : ["h", "l"], P = w.at, t = tile[m], u = (A, B) => [[0, 0], [A / t, 0], [A / t, B / t], [0, B / t]], H = y1 - y0, S = c1 - c0, D = d1 - d0;
    if (!skip.includes("f")) face(m, w, c0, c1, y0, y1, d1);
    if (!skip.includes("b")) quad(m, P(b, y0, d0), P(a, y0, d0), P(a, y1, d0), P(b, y1, d0), u(S, H));
    if (!skip.includes(sa)) quad(m, P(a, y0, d0), P(a, y0, d1), P(a, y1, d1), P(a, y1, d0), u(D, H));
    if (!skip.includes(sb)) quad(m, P(b, y0, d1), P(b, y0, d0), P(b, y1, d0), P(b, y1, d1), u(D, H));
    if (!skip.includes("t")) quad(m, P(a, y1, d1), P(b, y1, d1), P(b, y1, d0), P(a, y1, d0), u(S, D));
    if (!skip.includes("d")) quad(m, P(a, y0, d0), P(b, y0, d0), P(b, y0, d1), P(a, y0, d1), u(S, D));
  };
  const X = facing("S", 0), block = (m, u0, u1, v0, v1, y0, y1, skip = "d") => box(m, X, u0, u1, y0, y1, v0, v1, skip);
  const flat = (m, pts, y) => {                                  // a level polygon, seen from above
    const v = pts.map(([a, b]) => new THREE.Vector2(a, b)), t = tile[m];
    for (const f of THREE.ShapeUtils.triangulateShape(v, [])) {
      const [a, b, c] = f.map((i) => pts[i]), up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0;
      const q = up ? [a, b, c] : [a, c, b]; tri(m, ...q.map((p) => [p[0], y, p[1]]), q.map((p) => [p[0] / t, p[1] / t]));
    }
  };
  const level = (m, u0, u1, v0, v1, y) => flat(m, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], y);
  // A cell of the window sheet, as [u0, v0, u1, v1]
  const cell = (kind, seed = 0) => { const [x, y, w = 1] = CELL[kind], n = { sash: 8, open: 4, small: 2, door: 2, wing: 4 }[kind] || 1, k = 1 / 1024, i = x + Math.floor(rnd(seed, 5, 91) * n) * (w === 1 && n > 1 ? 1 : 0); return [i * 0.125 + k, 1 - (y + 1) * 0.25 + k, (i + w) * 0.125 - k, 1 - y * 0.25 - k]; };
  const pane = (w, c0, c1, y0, y1, d, kind, seed = Math.round(c0 * 7 + y0 * 31)) => {
    const [a, b] = w.sg > 0 ? [c0, c1] : [c1, c0], [p, q, r, s] = cell(kind, seed);
    quad("glass", w.at(a, y0, d), w.at(b, y0, d), w.at(b, y1, d), w.at(a, y1, d), [[p, q], [r, q], [r, s], [p, s]]);
  };
  /*
   * A wall with real openings. Each opening is cut out, lined with reveals and closed by its panes. The wall is split into
   * upright strips between the openings' edges; strips with the same openings are drawn as one.
   */
  const wallWith = (m, w, c0, c1, y0, y1, d, holes) => {
    const cuts = [...new Set([c0, c1, ...holes.flatMap((h) => [h.c0, h.c1])].map((v) => +v.toFixed(3)))].filter((v) => v >= c0 - 1e-3 && v <= c1 + 1e-3).sort((a, b) => a - b);
    for (let i = 0; i + 1 < cuts.length; i++) {
      const mid = (cuts[i] + cuts[i + 1]) / 2, over = holes.filter((h) => h.c0 < mid && h.c1 > mid).sort((a, b) => a.y0 - b.y0); let y = y0;
      for (const h of over) { face(m, w, cuts[i], cuts[i + 1], y, h.y0, d); y = h.y1; } face(m, w, cuts[i], cuts[i + 1], y, y1, d);
    }
  };
  const reveals = (m, w, c0, c1, y0, y1, d, r, skip = "") => {
    const [a, b] = w.sg > 0 ? [c0, c1] : [c1, c0], P = w.at, t = tile[m], H = (y1 - y0) / t, S = (c1 - c0) / t, D = r / t, u = (A, B) => [[0, 0], [A, 0], [A, B], [0, B]];
    quad(m, P(a, y0, d), P(a, y0, d - r), P(a, y1, d - r), P(a, y1, d), u(D, H)); quad(m, P(b, y0, d - r), P(b, y0, d), P(b, y1, d), P(b, y1, d - r), u(D, H));
    quad(m, P(a, y0, d), P(b, y0, d), P(b, y0, d - r), P(a, y0, d - r), u(S, D)); if (!skip.includes("t")) quad(m, P(a, y1, d - r), P(b, y1, d - r), P(b, y1, d), P(a, y1, d), u(S, D));
  };
  // A window: n sashes side by side in one opening. sur adds a raised white surround, sill a projecting sill
  const win = (holes, w, c, W, y0, y1, d, { kind = "sash", n = 1, r = 0.32, lining = "trim", sur = 0, sill = true, out = 0.1, m = "trim" } = {}) => {
    const a = c - W / 2, b = c + W / 2; holes.push({ c0: a, c1: b, y0, y1 }); if (sur) reveals(lining, w, a, b, y0, y1, d + out, r + out); else reveals(lining, w, a, b, y0, y1, d, r);
    for (let i = 0; i < n; i++) pane(w, a + W * i / n, a + W * (i + 1) / n, y0, y1, d - r, kind);
    if (sur) { box(m, w, a - sur, a, y0, y1, d, d + out, "bdth"); box(m, w, b, b + sur, y0, y1, d, d + out, "bdtl"); box(m, w, a - sur, b + sur, y1, y1 + sur, d, d + out + 0.05, "b"); }
    if (sill) box(m, w, a - sur - 0.08, b + sur + 0.08, y0 - 0.2, y0, d, d + out + 0.12);
  };
  // Points of an ellipse on a wall, counter-clockwise from outside
  const on = (w, c, y, rx, ry, a, d) => w.at(c + w.sg * rx * Math.cos(a), y + ry * Math.sin(a), d);
  const out = (w, a, k = 1) => V(w.at(w.sg * Math.cos(a) * k, Math.sin(a) * k, 0)).sub(V(w.at(0, 0, 0)));
  // A raised ring or arch moulding
  const ring = (m, w, c, y, rx, ry, t, d0, d1, a0 = 0, a1 = Math.PI * 2, n = 20) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, I = (q, d) => on(w, c, y, rx, ry, q, d), O = (q, d) => on(w, c, y, rx + t, ry + t, q, d), uv = [[i * 0.1, 0], [i * 0.1, 0.1], [i * 0.1 + 0.1, 0.1], [i * 0.1 + 0.1, 0]];
      quad(m, I(a, d1), O(a, d1), O(b, d1), I(b, d1), uv); quad(m, O(a, d1), O(a, d0), O(b, d0), O(b, d1), uv, [out(w, a), out(w, a), out(w, b), out(w, b)]);
      quad(m, I(a, d0), I(a, d1), I(b, d1), I(b, d0), uv, [out(w, a, -1), out(w, a, -1), out(w, b, -1), out(w, b, -1)]);
    }
  };
  // Fills the corners between a rectangular opening and the round or arched one inside it, lines it, and puts a pane in
  const rounded = (m, w, c, y, rx, ry, d, r, kind, { full = false, yb = y, n = 16, lining = "trim" } = {}) => {
    const t = tile[m], uvOf = (p, q) => [p * w.sg / t, q / t], end = full ? 2 * Math.PI : Math.PI, N = full ? n * 2 : n;
    for (let i = 0; i < N; i++) {
      const a = end * i / N, b = end * (i + 1) / N, mid = (a + b) / 2, sx = Math.cos(mid) > 0 ? 1 : -1, sy = Math.sin(mid) > 0 ? 1 : -1, C = [c + w.sg * rx * sx, y + ry * sy];
      const A = [c + w.sg * rx * Math.cos(a), y + ry * Math.sin(a)], B = [c + w.sg * rx * Math.cos(b), y + ry * Math.sin(b)];
      tri(m, w.at(...C, d), w.at(...B, d), w.at(...A, d), [uvOf(...C), uvOf(...B), uvOf(...A)]);
      quad(lining, w.at(...A, d - r), w.at(...A, d), w.at(...B, d), w.at(...B, d - r), [[0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1]], [out(w, a, -1), out(w, a, -1), out(w, b, -1), out(w, b, -1)]);
      const [p, q, e, f] = cell(kind), lo = full ? y - ry : yb, hi = y + ry, UV = ([x, z]) => [p + (e - p) * (0.5 + w.sg * (x - c) / (2 * rx)), q + (f - q) * (z - lo) / (hi - lo)];
      const O = [c, y]; tri("glass", w.at(...O, d - r), w.at(...A, d - r), w.at(...B, d - r), [UV(O), UV(A), UV(B)]);
    }
    if (!full && y > yb) { const [p, q, e, f] = cell(kind), h = q + (f - q) * (y - yb) / (y + ry - yb), [a, b] = w.sg > 0 ? [c - rx, c + rx] : [c + rx, c - rx]; quad("glass", w.at(a, yb, d - r), w.at(b, yb, d - r), w.at(b, y, d - r), w.at(a, y, d - r), [[p, q], [e, q], [e, h], [p, h]]); }
  };
  const reliefs = [], shields = [], balusters = [], drops = [], lamps = [], columns = [];
  const blob = (w, c, y, d, sx, sy, sz) => reliefs.push([w, c, y, d, sx, sy, sz]);     // a soft raised shape: keystones, garlands
  const shield = (w, c, y, d, sx, sy, sz) => shields.push([w, c, y, d, sx, sy, sz]);
  // A balustrade: a foot, a rail, and turned balusters every 0.3 m
  const balustrade = (w, c0, c1, y0, y1, d, m = "trim") => {
    box(m, w, c0, c1, y0, y0 + 0.12, d - 0.14, d + 0.14, "d"); box(m, w, c0, c1, y1 - 0.16, y1, d - 0.16, d + 0.16, "");
    const n = Math.max(1, Math.round((c1 - c0) / 0.35)); for (let i = 0; i < n; i++) balusters.push([w, c0 + (i + 0.5) * (c1 - c0) / n, y0 + 0.12, d, y1 - y0 - 0.28, m]);
  };
  /*
   * White bands that run round the building, as [bottom, top, projection]. Projecting sections carry theirs round the corner;
   * the ones beside them stop short, so no two tops share a plane.
   */
  const BANDS = [[8.35, 8.65, 0.16], [8.65, 9.3, 0.1], [9.3, 9.62, 0.42], [12.55, 12.8, 0.14], [12.8, 13.12, 0.4], [28.02, 28.36, 0.42], [30.6, 30.85, 0.14], [31.85, 32.2, 0.46]];

  // ---------- the front, section by section ----------
  const C = front(0), centreBase = [], centre3 = [], centre7 = [], centreEnds = [];
  // Two-story arches: a lower window or door, a white panel and an arched window above, in one tall opening
  const tallArch = (holes, w, c, W, top, { door = false, m = "rustic", t = 0.62 } = {}) => {
    const r = W / 2, ys = top - r, a = c - r, b = c + r, yb = door ? 0 : 0.5;
    holes.push({ c0: a, c1: b, y0: yb, y1: top }); reveals("trim", w, a, b, yb, ys, 0, 0.55, "t");
    if (door) for (let i = 0; i < 3; i++) pane(w, a + W * i / 3, a + W * (i + 1) / 3, 0.1, 2.75, -0.5, "door", i); else pane(w, a, b, 0.5, 2.7, -0.5, "lower");
    box("trim", w, a, b, 2.7, 4.05, -0.55, -0.3, "blh"); box("trim", w, c - r * 0.62, c + r * 0.62, 2.98, 3.78, -0.3, -0.22);
    rounded(m, w, c, ys, r, r, 0, 0.5, "arch", { yb: 4.05 });
    ring("trim", w, c, ys, r, r, t, 0, 0.2, 0, Math.PI, 16); for (const s of [a - t, b]) box("trim", w, s, s + t, 0.5, ys, 0, 0.2, "bdt");
    ring("trim", w, c, ys, r + t - 0.14, r + t - 0.14, 0.16, 0.2, 0.3, 0, Math.PI, 16);
    shield(w, c, top + 0.28, 0.2, 0.5, 0.56, 0.34); for (const s of [-1, 1]) blob(w, c + s * 0.72, top + 0.1, 0.2, 0.34, 0.15, 0.16);
  };
  // Floors 1 and 2, centre: the two outer arches on each side of the entrance, and single windows
  const E0 = -19.1, E1 = 18.4;                                   // the entrance's edges
  for (const c of [32.1, -32]) tallArch(centreBase, C, c, 3.9, 7.6);
  for (const c of [21.4, -22]) tallArch(centreBase, C, c, 2.9, 7.6, { t: 0.55 });
  for (const c of [41, 37.4, 26.8, -26.9, -37, -40.9]) { win(centreBase, C, c, 1.45, ...FL[1], 0, { kind: "small", sur: 0.2 }); win(centreBase, C, c, 1.45, ...FL[2], 0, { sur: 0.2 }); blob(C, c, 2.72, 0.1, 0.28, 0.34, 0.2); }
  const beside = (z) => z.filter((h) => h.c1 < E0 || h.c0 > E1);
  wallWith("rustic", C, WINGS[1].i, E0, 0, 8.5, 0, beside(centreBase)); wallWith("rustic", C, E1, WINGS[0].i, 0, 8.5, 0, beside(centreBase));
  // Floor 3, centre
  for (const c of [32.1, 21.4, 10.6, 0, -10.6, -21.1, -32]) win(centre3, C, c, 4.1, ...FL[3], 0, { n: 4, kind: "small", sur: 0.3 });
  for (const c of [41, 37.4, 26.7, -26.5, -37, -40.8]) win(centre3, C, c, 1.35, ...FL[3], 0, { kind: "small", sur: 0.24 });
  for (const c of [15.9, 5.3, -5.3, -15.9]) centre3.push({ c0: c - 0.62, c1: c + 0.62, y0: 10.08, y1: 11.72 });
  wallWith("brick", C, WINGS[1].i, WINGS[0].i, 8.5, 13.5, 0, centre3);
  // Floors 4 to 6: the brick ends, then the recess with its orange wall
  for (const c of [40.8, -40.7]) for (const f of [4, 5, 6]) { win(centreEnds, C, c, 1.45, ...FL[f], 0, { sur: 0.26 }); for (const s of [-1, 1]) blob(C, c + s * 0.8, FL[f][0] - 0.35, 0.1, 0.14, 0.2, 0.16); }
  wallWith("brick", C, WINGS[1].i, REC[0], 13.5, 27.4, 0, centreEnds.filter((h) => h.c0 < 0)); wallWith("brick", C, REC[1], WINGS[0].i, 13.5, 27.4, 0, centreEnds.filter((h) => h.c0 > 0));
  const recess = (D, c0, c1, bays, singles, cols, k = 1) => {
    const w = front(D), o = front(D - DEEP), holes = [];
    for (const c of bays) for (const f of [4, 5, 6]) {
      win(holes, o, c, 2.5 * k, ...FL[f], 0, { n: 2, r: 0.2, lining: "orange", m: "orange", sill: f > 4 }); for (const s of [-1, 1]) win(holes, o, c + s * 2.35 * k, 1.02 * k, ...FL[f], 0, { r: 0.2, lining: "orange", m: "orange", sill: false });
    }
    for (const [c, W] of singles) for (const f of [4, 5, 6]) win(holes, o, c, W, ...FL[f], 0, { r: 0.2, lining: "orange", m: "orange", sill: false });
    wallWith("orange", o, c0, c1, 13.5, 26.05, 0, holes); face("grille", o, c0, c1, 26.05, 27.4); box("orange", o, c0, c1, 25.98, 26.12, 0, 0.12, "blh");
    // raised uprights and sills that divide the orange wall into panels
    for (const c of bays) for (const s of [-1, 1]) for (const q of [1.55 * k, 3.02 * k]) box("orange", o, c + s * q - 0.09, c + s * q + 0.09, 13.5, 26, 0, 0.09, "bdt");
    for (const y of [17.0, 21.65]) box("orange", o, c0, c1, y, y + 0.14, 0, 0.07, "blh");
    level("grime", c0, c1, FRONT - D, FRONT - D + DEEP, 13.5);
    for (const [c, dir] of [[c0, "E"], [c1, "W"]]) face("brick", facing(dir, c), FRONT - D, FRONT - D + DEEP, 13.5, 27.4);
    for (const c of cols) { box("trim", w, c - 1, c + 1, 13.12, 14.1, -DEEP + 0.1, 0.3, "b"); box("trim", w, c - 0.92, c + 0.92, 9.62, 12.55, 0, 0.2, "bdt"); columns.push([c, FRONT - D + 0.75]); }
  };
  recess(0, ...REC, BAYS, [...MIDS.map((c) => [c, 1.15]), [37.45, 0.8], [-37.2, 0.8]], COLS);
  for (const c of BAYS) balustrade(C, c - 2.75, c + 2.75, 13.12, 13.92, 0.05);
  // Floor 7, centre: small windows, round windows, hanging ornaments
  for (const c of BAYS) { win(centre7, C, c, 2.9, ...FL[7], 0, { n: 2, kind: "small", r: 0.4 }); for (const s of [-1, 1]) { win(centre7, C, c + s * 2.42, 1.3, ...FL[7], 0, { kind: "small", r: 0.4 }); } }
  for (const c of [40.8, 37.4, -37, -40.7]) win(centre7, C, c, 1.45, ...FL[7], 0, { kind: "small", r: 0.4, sur: 0.16 });
  for (const c of MIDS) { centre7.push({ c0: c - 0.62, c1: c + 0.62, y0: 28.76, y1: 30 }); rounded("terra", C, c, 29.38, 0.62, 0.62, 0, 0.3, "round", { full: true, n: 10 }); ring("trim", C, c, 29.38, 0.6, 0.6, 0.38, 0, 0.26); for (const s of [-1, 1]) drops.push([C, c + s * 1.45, 30.45, 0]); }
  for (const c of [39.1, -38.9]) drops.push([C, c, 30.45, 0]);
  wallWith("terra", C, WINGS[1].i, WINGS[0].i, 28.3, 32, 0, centre7);
  // The beam over the columns
  const beam = (w, c0, c1) => box("trim", w, c0 + 0.02, c1 - 0.02, 27.4, 28.3, -DEEP, 0.12, "bt"); beam(C, WINGS[1].i, WINGS[0].i);

  // ---------- floor 8, centre: dormers, skylights and the roof edge ----------
  const TOP8 = 37.3, ROOF = 36.95;
  const cap = (w, c0, c1, d0, d1) => { box("trim", w, c0, c1, 36, 36.3, d0, d1 + 0.12); box("terra", w, c0 + 0.02, c1 - 0.02, 36.3, 37.05, d0, d1 + 0.04, "bdt"); box("trim", w, c0 - 0.16, c1 + 0.16, 37.05, 37.72, d0 - 0.2, d1 + 0.34, ""); };
  for (const c of MIDS) {
    const h = [], F = front(-0.45); win(h, F, c, 1.3, ...FL[8], 0, { r: 0.55, lining: "brick", sill: true }); wallWith("brick", F, c - 2.65, c + 2.65, 32.2, 36, 0, h);
    for (const [s, dir] of [[-1, "W"], [1, "E"]]) { face("brick", facing(dir, c + s * 2.65), FRONT + 0.45, FRONT + 3.3, 32.2, 36); box("trim", F, c + s * 1.65 - 0.72, c + s * 1.65 + 0.72, 32.2, 33.05, 0, 0.42); box("trim", F, c + s * 1.65 - 0.5, c + s * 1.65 + 0.5, 33.05, 33.3, 0, 0.3); box("brick", F, c + s * 1.65 - 0.62, c + s * 1.65 + 0.62, 33.3, 36, 0, 0.12, "bdt"); }
    cap(front(0), c - 2.65, c + 2.65, -3.3, -0.33);
  }
  for (const c of BAYS) {
    const a = c + 2.72, b = c - 2.72, [p, q, r, s] = cell("sky"), P = C.at;
    quad("trim", P(a, 32.2, -0.85), P(b, 32.2, -0.85), P(b, 32.65, -0.85), P(a, 32.65, -0.85), [[0, 0], [1, 0], [1, 1], [0, 1]]);
    quad("glass", P(a, 32.65, -0.85), P(b, 32.65, -0.85), P(b, 34.6, -1.3), P(a, 34.6, -1.3), [[p, q], [r, q], [r, s], [p, s]]);
    box("trim", C, b, a, 34.55, 34.72, -1.4, -1.1, "blh"); quad("seam", P(a, 34.7, -1.2), P(b, 34.7, -1.2), P(b, 36, -2.95), P(a, 36, -2.95), [[0, 0], [1.36, 0], [1.36, 0.55], [0, 0.55]]);
    box("trim", C, b, a, 36, TOP8, -3.35, -2.8, "blh");
  }
  level("grime", REC[0] - 0.1, REC[1] + 0.1, FRONT - 0.02, FRONT + 1.6, 32.19);
  for (const { m, i } of WINGS) {                       // the brick pieces between the last skylight and the pavilion
    const a = m * 34.82, F = front(-0.45), h = [], g = [], k = m * 38.5, lo = Math.min(a, k), hi = Math.max(a, k), lo2 = Math.min(k, i), hi2 = Math.max(k, i);
    win(h, F, m * 36.9, 1.1, ...FL[8], 0, { r: 0.4, lining: "brick" }); wallWith("brick", F, lo, hi, 32.2, 36, 0, h); face("brick", facing(m > 0 ? "W" : "E", a), FRONT + 0.45, FRONT + 3.3, 32.2, 36);
    win(g, C, m * 40.8, 1.45, ...FL[8], 0, { kind: "sash", sur: 0.3 }); wallWith("brick", C, lo2, hi2, 32, 36, 0, g); face("brick", facing(m > 0 ? "W" : "E", k), FRONT, FRONT + 0.45, 32.2, 36);
    cap(C, Math.min(a, k - m * 0.02), Math.max(a, k - m * 0.02), -3.3, -0.33); cap(C, lo2 + (m < 0 ? 0.18 : 0), hi2 - (m > 0 ? 0.18 : 0), -3.32, 0.02);
  }

  // ---------- the pavilions and the end sections ----------
  for (const W of WINGS) {
    const { m, i, o, e, ends, rec, arch } = W, lo = Math.min(i, o), hi = Math.max(i, o), P = front(PAV);
    const base = [], f3 = [], up = [], f7 = [], f8 = [], inner = facing(m > 0 ? "W" : "E", i), outer = facing(m > 0 ? "E" : "W", o);
    tallArch(base, P, arch, 3.4, 7.6, { door: true, t: 0.7 });
    for (const c of [...ends, arch + 5.8, arch - 5.8]) { win(base, P, c, 1.4, ...FL[1], 0, { kind: "small", sur: 0.2 }); win(base, P, c, 1.4, ...FL[2], 0, { sur: 0.2 }); blob(P, c, 2.72, 0.1, 0.28, 0.34, 0.2); }
    wallWith("rustic", P, lo, hi, 0, 8.5, 0, base);
    win(f3, P, arch, 4.6, ...FL[3], 0, { n: 4, kind: "small", sur: 0.3 }); for (const c of ends) win(f3, P, c, 1.55, ...FL[3], 0, { kind: "small", sur: 0.26 }); for (const s of [-1, 1]) win(f3, P, arch + s * 5.7, 0.75, ...FL[3], 0, { kind: "small", sur: 0.18 });
    wallWith("brick", P, lo, hi, 8.5, 13.5, 0, f3);
    for (const c of ends) for (const f of [4, 5, 6]) { win(up, P, c, 1.5, ...FL[f], 0, { sur: 0.28 }); for (const s of [-1, 1]) blob(P, c + s * 0.85, FL[f][0] - 0.35, 0.1, 0.14, 0.2, 0.16); }
    wallWith("brick", P, lo, rec[0], 13.5, 27.4, 0, up.filter((h) => h.c1 < rec[0])); wallWith("brick", P, rec[1], hi, 13.5, 27.4, 0, up.filter((h) => h.c0 > rec[1]));
    recess(PAV, ...rec, [arch], [[rec[0] + 0.55, 0.75], [rec[1] - 0.55, 0.75]], W.cols, 0.92);
    // the balcony between the columns, on brackets
    box("trim", P, arch - 3.5, arch + 3.5, 12.72, 13.13, 0, 0.95); balustrade(P, arch - 3.2, arch + 3.2, 13.13, 13.95, 0.75); for (const s of [-1, 1]) { box("trim", P, arch + s * 3.35 - 0.18, arch + s * 3.35 + 0.18, 13.13, 14.02, 0.3, 0.93); blob(P, arch + s * 2.9, 12.35, 0.2, 0.3, 0.6, 0.5); }
    win(f7, P, arch, 2.7, ...FL[7], 0, { n: 2, kind: "small", r: 0.4 }); for (const s of [-1, 1]) { win(f7, P, arch + s * 2.3, 1.25, ...FL[7], 0, { kind: "small", r: 0.4 }); win(f7, P, arch + s * 4.95, 1.25, ...FL[7], 0, { kind: "small", r: 0.4 }); for (const q of [3.55, 6.45]) drops.push([P, arch + s * q, 30.45, 0]); }
    for (const c of ends) { win(f7, P, c, 1.6, ...FL[7], 0, { kind: "small", r: 0.4 }); for (const s of [-1, 1]) drops.push([P, c + s * 1.5, 30.45, 0]); }
    wallWith("terra", P, lo, hi, 28.3, 32, 0, f7); beam(P, lo, hi);
    // floor 8: a blank brick recess between two arched round windows
    const bay = [arch - 5.9, arch + 5.9], T = 37.45; f8.push({ c0: bay[0], c1: bay[1], y0: 32.5, y1: 36.1 }); reveals("trim", P, ...bay, 32.5, 36.1, 0, 0.95); face("brick", P, ...bay, 32.5, 36.1, -0.95);
    for (const s of [-1, 1]) { box("brick", P, arch + s * 4.05 - 0.65, arch + s * 4.05 + 0.65, 32.5, 36.1, -0.95, -0.12, "bdt"); box("trim", P, arch + s * 4.05 - 0.72, arch + s * 4.05 + 0.72, 32.5, 32.95, -0.12, 0.05, "bd"); }
    box("trim", P, arch - 3, arch + 3, 35.3, 35.55, -0.95, -0.8, "blh"); pane(P, arch - 5.75, arch - 4.85, 32.9, 35.6, -0.9, "coal"); pane(P, arch + 4.85, arch + 5.75, 32.9, 35.6, -0.9, "coal");
    for (const c of ends) {
      win(f8, P, c, 1.35, 32.6, 34.45, 0, { sur: 0.22 }); f8.push({ c0: c - 0.55, c1: c + 0.55, y0: 35.55, y1: 36.65 }); rounded("terra", P, c, 36.1, 0.55, 0.55, 0, 0.3, "round", { full: true, n: 10 });
      ring("trim", P, c, 36.1, 0.55, 0.55, 0.3, 0, 0.24); ring("trim", P, c, 36.1, 1.18, 1.18, 0.5, 0, 0.5, 0, Math.PI, 16); ring("trim", P, c, 36.1, 1.62, 1.62, 0.14, 0, 0.62, 0, Math.PI, 16);
      for (const s of [-1, 1]) { box("trim", P, c + s * 1.45 - 0.31, c + s * 1.45 + 0.31, 32.2, 35.75, 0, 0.36, "bd"); box("trim", P, c + s * 1.45 - 0.42, c + s * 1.45 + 0.42, 35.75, 36.1, 0, 0.5); } blob(P, c, 37.72, 0.35, 0.34, 0.5, 0.4);
    }
    wallWith("terra", P, lo, hi, 32, T, 0, f8); box("trim", P, bay[0] + 0.6, bay[1] - 0.6, 36.75, 37.05, 0, 0.3); level("trim", lo, hi, FRONT - PAV, FRONT - PAV + 0.6, T);
    // the tan boxes and the sloped metal roof in the notch between them
    const vF = FRONT - PAV + 0.5, vK = 1, Y = 41.2, n0 = arch - 5.75, n1 = arch + 5.75, vN = vF + 5.2, B = facing("N", vF), b0 = m > 0 ? 43.5 : lo + 0.02, b1 = m > 0 ? hi - 0.02 : -43.5;
    face("tan", B, b0, n0, 37.4, Y); face("tan", B, n1, b1, 37.4, Y); for (const [k, d] of [[n0, "E"], [n1, "W"]]) face("tan", facing(d, k), vF, vN, 37.4, Y); face("tan", facing("N", vN), n0, n1, 40.4, Y);
    quad("seamgreen", B.at(n1, 37.6, 0.2), B.at(n0, 37.6, 0.2), B.at(n0, 40.5, -5.2), B.at(n1, 40.5, -5.2), [[0, 0], [2.87, 0], [2.87, 1.5], [0, 1.5]]); box("trim", B, n0, n1, 37.44, 37.75, -0.1, 0.32, "b");
    face("tan", facing("E", b1), vF, vK, 35.6, Y); face("tan", facing("W", b0), vF, vK, 35.6, Y); wallWith("tan", facing("S", vK), b0, b1, 35.6, Y, 0, []);
    flat("roof", [[b0, vF], [n0, vF], [n0, vN], [n1, vN], [n1, vF], [b1, vF], [b1, vK], [b0, vK]], Y - 0.02);
    const lip = (u0, u1, v0, v1, y) => block("stone", u0, u1, v0, v1, y, y + 0.16, "d");   // thin copings, a little over the edge
    lip(b0 - 0.06, n0 + 0.06, vF - 0.06, vF + 0.34, Y - 0.04); lip(n1 - 0.06, b1 + 0.06, vF - 0.06, vF + 0.34, Y - 0.04); lip(b0 - 0.06, b1 + 0.06, vK - 0.34, vK + 0.06, Y - 0.04); lip(b0 - 0.06, b0 + 0.3, vF + 0.34, vK - 0.34, Y - 0.04); lip(b1 - 0.3, b1 + 0.06, vF + 0.34, vK - 0.34, Y - 0.04); lip(n0 - 0.3, n0 + 0.06, vF + 0.34, vN, Y - 0.04); lip(n1 - 0.06, n1 + 0.3, vF + 0.34, vN, Y - 0.04);
    // returns where the pavilion steps forward
    for (const [mm, y0, y1] of [["rustic", 0, 8.5], ["brick", 8.5, 27.4], ["terra", 27.4, 37.45]]) { face(mm, inner, FRONT - PAV, FRONT, y0, y1); face(mm, outer, FRONT - PAV, FRONT - END, y0, y1); }
    face("terra", outer, FRONT - END, FRONT - END + 0.5, 35.6, 37.45); face("terra", inner, FRONT, FRONT + 3.4, 35.6, 37.45);

    // ---- the plainer end section, its side and its back ----
    const F = front(END), ea = Math.min(o, e), eb = Math.max(o, e), vF2 = FRONT - END, G = facing(m > 0 ? "E" : "W", e), K = facing("S", VE), kb = m > 0 ? [75.7, e] : [e, -75.7];
    const endWall = (w, c0, c1, solo, group, sun = true) => {
      const g0 = Math.min(...group) - 1.0, g1 = Math.max(...group) + 1.0, W4 = group.length > 3 ? 1.28 : 1.4, L = [], M = [], H = [], T8 = [];
      const mid = (group[0] + group[group.length - 1]) / 2, big = group.length ? Math.abs(group[0] - group[group.length - 1]) * 0.62 : 0;
      for (const c of solo) { win(L, w, c, 1.3, ...FL[1], 0, { kind: "small", sur: 0.16 }); win(L, w, c, 1.3, ...FL[2], 0, { sur: 0.16 }); win(L, w, c, 1.3, ...FL[3], 0, { kind: "small", sur: 0.2 }); for (const f of [4, 5, 6]) win(M, w, c, 1.3, ...FL[f], 0, { sur: 0.14 }); }
      if (group.length) { win(L, w, mid, big, ...FL[2], 0, { n: 3, kind: "open", sur: 0.3 }); for (const c of group) { win(L, w, c, W4, ...FL[1], 0, { kind: "small" }); win(L, w, c, W4, ...FL[3], 0, { kind: "small", sur: 0.16 }); for (const f of [4, 5, 6]) win(H, w, c, W4, ...FL[f], 0.1, { sill: true, out: 0.04 }); if (sun) pane(w, c - W4 / 2, c + W4 / 2, 26.12, 27.2, 0.125, "sun"); } }
      for (const c of [...solo, ...group]) { win(T8, w, c, 1.25, ...FL[7], 0, { kind: "small" }); win(T8, w, c, 1.25, 32.5, 34.3, 0, { sur: 0.12 }); }
      wallWith("rustic", w, c0, c1, 0, 8.5, 0, L.filter((h) => h.y1 < 8.5)); wallWith("brick", w, c0, c1, 8.5, 13.5, 0, L.filter((h) => h.y0 > 8.5));
      if (group.length) { wallWith("brick", w, c0, g0, 13.5, 27.4, 0, M); wallWith("brick", w, g1, c1, 13.5, 27.4, 0, M); wallWith("terra", w, g0, g1, 13.5, 27.4, 0.1, H); for (const [k, s] of [[g0, -1], [g1, 1]]) box("terra", w, Math.min(k, k + s * 0.02), Math.max(k, k + s * 0.02), 13.5, 27.4, 0, 0.098, "bdt" + (s > 0 ? "l" : "h")); } else wallWith("brick", w, c0, c1, 13.5, 27.4, 0, M);
      wallWith("terra", w, c0, c1, 27.4, 36, 0, T8);
      for (let k = 0; k + 1 < group.length; k++) box("trim", w, (group[k] + group[k + 1]) / 2 - 0.2, (group[k] + group[k + 1]) / 2 + 0.2, 13.5, 27.3, 0.1, 0.24, "bdt");
    };
    endWall(F, ea, eb, [W.ew[0], W.ew[5]], W.ew.slice(1, 5));
    endWall(G, vF2, VE, [-8, 5.9], [-3.9, -1.05, 1.8]);
    endWall(K, ...kb, [m * 79.9], []);
    // the bands of all three walls, and the end section's roof edge
    for (const [y0, y1, p] of [...BANDS, [27.4, 28.02, 0.1], [35.5, 35.78, 0.16], [35.78, 36.3, 0.3]]) {
      const f = m > 0 ? [o + p, e + p] : [e - p, o - p], low = m > 0 ? "l" : "h"; if (y0 > 35) f[m > 0 ? 0 : 1] = o;
      box("trim", F, ...f, y0, y1, 0, p, "b" + low); box("trim", G, vF2, VE + p, y0, y1, 0, p, "bl"); box("trim", K, ...(m > 0 ? [75.7, e] : [e, -75.7]), y0, y1, 0, p, "b" + (m > 0 ? "h" : "l"));
    }
    block("stone", ...(m > 0 ? [o + 0.02, e - 0.02] : [e + 0.02, o - 0.02]), vF2 + 0.02, vF2 + 0.35, 35.6, 36.29); block("stone", ...(m > 0 ? [e - 0.35, e - 0.02] : [e + 0.02, e + 0.35]), vF2 + 0.35, VE - 0.02, 35.6, 36.29); block("stone", ...(m > 0 ? [75.72, e - 0.35] : [e + 0.35, -75.72]), VE - 0.35, VE - 0.02, 35.6, 36.29);
    // pavilion bands wrap their corners; the pavilion's grime line sits under the ledge
    for (const [y0, y1, p] of BANDS) { box("trim", P, lo - p, hi + p, y0, y1, 0, p, "blh"); for (const [w, a, b] of [[inner, FRONT - PAV - p, FRONT], [outer, FRONT - PAV - p, FRONT - END]]) box("trim", w, a, b, y0, y1, 0, p, "blh"); }
    // granite and stone foot
    const foot = (w, c0, c1, gaps = []) => { let a = c0; for (const [g0, g1] of [...gaps.sort((x, y) => x[0] - y[0]), [c1, c1]]) { box("stone", w, a, g0, 0, 0.42, 0, 0.24); a = g1; } };
    foot(P, lo - 0.24, hi + 0.24, [[arch - 2.4, arch + 2.4]]); foot(F, ea + (m > 0 ? 0.24 : -0.24), eb + (m > 0 ? 0.24 : -0.24)); foot(G, vF2, VE + 0.24); foot(outer, FRONT - PAV, FRONT - END); foot(inner, FRONT - PAV, FRONT);
    foot(C, ...(m > 0 ? [E1 + 0.24, i - 0.24] : [i + 0.24, E0 - 0.24]));
  }
  for (const [y0, y1, p] of BANDS) {                             // the central section's bands, stopping at the entrance and pavilions
    if (y0 < 9.7) { box("trim", C, WINGS[1].i + p, E0 - (y0 < 9 ? 0 : 0.3), y0, y1, 0, p, "blh"); box("trim", C, E1 + (y0 < 9 ? 0 : 0.3), WINGS[0].i - p, y0, y1, 0, p, "blh"); } else box("trim", C, WINGS[1].i + p, WINGS[0].i - p, y0, y1, 0, p, "blh");
  }

  // ---------- the entrance ----------
  {
    const N = front(ENT), holes = [], DOORS = [10.6, 0, -10.6];
    for (const c of DOORS) {
      holes.push({ c0: c - 1.75, c1: c + 1.75, y0: 0, y1: 2.72 }); reveals("trim", N, c - 1.75, c + 1.75, 0, 2.72, 0, 0.45); for (let k = 0; k < 4; k++) pane(N, c - 1.75 + k * 0.875, c - 0.875 + k * 0.875, 0.08, 2.72, -0.42, "door", k);
      for (const s of [-1, 1]) box("trim", N, c + s * 2 - 0.25, c + s * 2 + 0.25, 0, 3, 0, 0.14, "bd"); box("trim", N, c - 2.25, c + 2.25, 2.72, 3.1, 0, 0.18);
      holes.push({ c0: c - 2, c1: c + 2, y0: 4.2, y1: 7.45 }); reveals("trim", N, c - 2, c + 2, 4.2, 5.75, 0, 0.5, "t"); rounded("terra", N, c, 5.75, 2, 1.7, 0, 0.5, "arch", { yb: 4.2 });
      ring("trim", N, c, 5.75, 2, 1.7, 0.42, 0, 0.16, 0, Math.PI, 16); ring("trim", N, c, 5.75, 2.42, 2.12, 0.16, 0, 0.3, 0, Math.PI, 16); for (const s of [-1, 1]) box("trim", N, c + s * 2.29 - 0.29, c + s * 2.29 + 0.29, 4, 5.75, 0, 0.2, "bd");
      shield(N, c, 7.72, 0.28, 0.52, 0.5, 0.34); for (const s of [-1, 1]) blob(N, c + s * 0.85, 7.6, 0.28, 0.4, 0.15, 0.16);
      // balcony with a lamp at each end
      box("trim", N, c - 2.75, c + 2.75, 3.5, 3.95, 0, 1); box("trim", N, c - 2.6, c + 2.6, 3.3, 3.5, 0, 0.8, "bt"); balustrade(N, c - 2.4, c + 2.4, 3.95, 4.62, 0.82);
      for (const s of [-1, 1]) { box("trim", N, c + s * 2.57 - 0.18, c + s * 2.57 + 0.18, 3.95, 4.72, 0, 1); lamps.push([N, c + s * 2.57, 4.72, 0.8]); }
    }
    for (const c of [15.9, 5.3, -5.3, -15.9]) {
      win(holes, N, c, 1.2, 0.95, 2.4, 0, { kind: "round", sur: 0.22, sill: true }); win(holes, N, c, 1.3, 4.25, 6.15, 0, { kind: "round", sur: 0.24 });
      box("trim", N, c - 1.25, c + 1.25, 2.85, 3.07, 0, 0.42); box("trim", N, c - 0.2, c + 0.2, 2.62, 3.75, 0, 0.5, "b"); for (const s of [-1, 1]) { box("trim", N, c + s * 0.8 - 0.4, c + s * 0.8 + 0.4, 3.07, 3.26, 0, 0.34); box("trim", N, c + s * 0.48 - 0.28, c + s * 0.48 + 0.28, 3.26, 3.48, 0, 0.28); box("trim", N, c + s * 1.05 - 0.11, c + s * 1.05 + 0.11, 0.9, 2.85, 0, 0.18, "bd"); }
      shield(N, c, 7.35, 0.05, 0.56, 0.78, 0.36); for (const s of [-1, 1]) { blob(N, c + s * 0.68, 7.2, 0.03, 0.22, 0.5, 0.2); box("trim", N, c + s * 1.86 - 0.3, c + s * 1.86 + 0.3, 0.9, 7.75, 0, 0.26, "bd"); box("trim", N, c + s * 1.86 - 0.38, c + s * 1.86 + 0.38, 7.75, 8.1, 0, 0.36); }
      // the framed oval window above, on floor 3
      const y = 10.9; rounded("brick", C, c, y, 0.62, 0.82, 0, 0.3, "round", { full: true, n: 10 });
            ring("trim", C, c, y, 0.62, 0.82, 0.66, 0, 0.7); ring("trim", C, c, y, 1.06, 1.26, 0.22, 0.7, 0.9); ring("trim", C, c, y + 0.35, 1.42, 1.62, 0.34, 0, 1.05, 0.06 * Math.PI, 0.94 * Math.PI, 14);
      for (const s of [-1, 1]) { box("trim", C, c + s * 1.8 - 0.52, c + s * 1.8 + 0.52, 9.62, 11.9, 0, 0.55, "bd"); box("trim", C, c + s * 1.86 - 0.66, c + s * 1.86 + 0.66, 11.9, 12.2, 0, 0.8); blob(C, c + s * 1.2, 9.98, 0.5, 0.36, 0.4, 0.42); } shield(C, c, 12.62, 0.85, 0.4, 0.44, 0.42);
    }
    wallWith("terra", N, E0, E1, 0, 8.1, 0, holes); for (const [k, d] of [[E0, "W"], [E1, "E"]]) face("terra", facing(d, k), FRONT - ENT, FRONT, 0, 8.1);
    for (const [a, b] of [[E0 - 0.1, -12.9], [-8.3, -2.3], [2.3, 8.3], [12.9, E1 + 0.1]]) box("granite", N, a, b, 0, 0.8, 0, 0.12);
    // the band with the Greek key, and the tan balustrade on top of it
    const a = E0 - 0.3, b = E1 + 0.3; box("keystone", N, a, b, 8.1, 8.55, -ENT, 0.3, "bt"); face("key", N, a, b, 8.55, 9.3, 0.3); for (const [k, d] of [[a, "W"], [b, "E"]]) face("key", facing(d, k), FRONT - ENT - 0.3, FRONT, 8.55, 9.3); box("keystone", N, a - 0.16, b + 0.16, 9.3, 9.62, -ENT, 0.52);
    for (const c of DOORS) balustrade(N, c - 2.9, c + 2.9, 9.62, 10.22, 0.2, "keystone");
    for (const s of [-1, 1]) balustrade(N, s > 0 ? 17.8 : E0 + 0.2, s > 0 ? E1 - 0.2 : -17.9, 9.62, 10.22, 0.2, "keystone");
    // the thin steel and glass canopy over the middle door
    const y = 3.0; for (const s of [-2.8, 2.72]) box("steel", N, s, s + 0.08, y, y + 0.24, 0.1, 3.3, ""); box("steel", N, -2.8, 2.8, y, y + 0.24, 3.22, 3.32, ""); for (const s of [-1.4, 0, 1.4]) box("steel", N, s - 0.03, s + 0.03, y + 0.04, y + 0.18, 0.1, 3.22, "");
  }

  // ---------- the back, east and west alike ----------
  for (const m of [1, -1]) {
    const R = (a, b) => (m > 0 ? [a, b] : [-b, -a]), east = m > 0 ? "E" : "W", west = m > 0 ? "W" : "E", S = facing("S", VS), Q = { lining: "tan", m: "stone", r: 0.22 };
    const [c0, c1] = R(18, 28.5), [t0, t1] = R(28.5, 34.2), [b0, b1] = R(32.6, 44.5), [w0, w1] = R(34.2, 75.7);
    // the court: a low roof, the wall behind it, and the bridge across it at floor 8
    const deep = [], low = [], bridge = [], shaft = [], D = facing("S", 2.4), BR = facing("S", 8);
    for (const u of [20.2, 23.2, 26.2]) for (const f of [4, 5, 6, 7]) win(deep, D, m * u, u === 23.2 ? 1.1 : 2.2, ...FL[f], 0, { ...Q, n: u === 23.2 ? 1 : 2 }); wallWith("tan", D, c0, c1, 13.4, 37.2, 0, deep);
    for (const u of [20.2, 23.2, 26.2]) win(bridge, BR, m * u, u === 23.2 ? 1.1 : 2.2, 32.4, 34.3, 0, { ...Q, n: u === 23.2 ? 1 : 2 }); wallWith("tan", BR, c0, c1, 31.1, 36.3, 0, bridge);
    block("coal", c0, c1, 4.4, 8, 30.8, 31.1, "tlh"); face("tan", facing("N", 4.4), c0, c1, 31.1, 36.3); level("roof", c0, c1, 4.4, 8, 36.05);
    for (const [k, u] of [19.9, 22, 24.6, 26.8].entries()) { win(low, S, m * u, 1.2, 9.9, 11.7, 0, { ...Q, kind: "small" }); if (k < 3) win(low, S, m * (u + 0.6), 1.3, 5.2, 7, 0, { ...Q, kind: "small" }); }
    win(low, S, m * 23, 5, 0.1, 3, 0, { ...Q, n: 2, kind: "shop", sill: false }); wallWith("tan", S, c0, c1, 0, 13.7, 0, low); level("roof", c0, c1, 2.4, VS - 0.3, 13.4); block("stone", c0, c1, VS - 0.3, VS + 0.05, 13.4, 13.86, "d"); box("coal", S, ...R(20, 26), 3.3, 3.55, 0, 1.9, "b");
    // the shaft beside it, with one stack of windows, and the tall box on the roof
    for (const f of [2, 3, 4, 5, 6, 7, 8]) win(shaft, S, m * 31.2, 1.35, ...FL[f], 0, { ...Q }); wallWith("tan", S, t0, t1, 0, 36.3, 0, shaft);
    const court = facing(west, m * 28.5), ch = []; for (const f of [4, 5, 6, 7]) win(ch, court, 6, 1.2, ...FL[f], 0, Q); wallWith("tan", court, 2.4, VS, 13.4, 36.3, 0, ch);
    box("stone", S, t0, t1, 27.2, 27.5, 0, 0.1, "blh"); box("stone", S, t0, t1, 31.1, 31.4, 0, 0.1, "blh");
    wallWith("tan", S, Math.max(b0, m > 0 ? 34.2 : -99), Math.min(b1, m > 0 ? 99 : -34.2), 31, 41.7, 0, []); wallWith("tan", S, ...R(32.6, 34.2), 36.3, 41.7, 0, []);
    face("tan", facing(west, m * 32.6), 3.6, VS, 36, 41.7); face("tan", facing(east, m * 44.5), 3.6, VS, 31, 41.7); face("tan", facing("N", 3.6), b0, b1, 36, 41.7); level("roof", b0, b1, 3.6, VS, 41.62);
    for (const [a, b, c, d] of [[b0 - 0.06, b1 + 0.06, 3.54, 3.9], [b0 - 0.06, b1 + 0.06, VS - 0.3, VS + 0.06], [b0 - 0.06, b0 + 0.3, 3.9, VS - 0.3], [b1 - 0.3, b1 + 0.06, 3.9, VS - 0.3]]) block("stone", a, b, c, d, 41.6, 41.84);
    level("roof", ...R(28.5, 32.6), 2.4, VS - 0.3, 36.05); block("stone", ...R(28.5, 32.6), VS - 0.3, VS + 0.05, 36.05, 36.45); level("roof", ...R(32.6, 44.5), 2.4, 3.6, 36.05); face("tan", facing("S", 2.4), ...R(28.5, 43.5), 36, 37.2);
    // floor 8 behind the new wing
    const B8 = facing("S", VB), h8 = []; for (const u of [48, 50.6, 54.6, 60, 62.4, 67.4, 71.4]) win(h8, B8, m * u, 1.5, 32.7, 34.3, 0, { ...Q, kind: "small" }); wallWith("tan", B8, ...R(44.5, 75.7), 31, 36.2, 0, h8); block("stone", ...R(44.5, 75.7), VB - 0.3, VB + 0.08, 35.9, 36.25);
    face("tan", facing(west, m * 75.7), VB, VE, 31, 36.2);
    // the new wing: a white two-story base with tall dark bays, then the patterned panels in a white frame
    const N = facing("S", VW), wb = [], wp = [], flip = (s) => (m > 0 ? 34.2 + s : -75.7 + s);   // both walls run the same pattern left to right
    WING_COLS.forEach((s, i) => {
      const c = flip(s); wb.push({ c0: c - 0.95, c1: c + 0.95, y0: 0.35, y1: 7.7 }); reveals("coal", N, c - 0.95, c + 0.95, 0.35, 7.7, 0, 0.2); pane(N, c - 0.95, c + 0.95, 0.35, 3.3, -0.2, "wing", i); pane(N, c - 0.95, c + 0.95, 3.3, 4.6, -0.2, "coal"); pane(N, c - 0.95, c + 0.95, 4.6, 7.7, -0.2, "wing", i + 3);
      for (let f = 0; f < 5; f++) { const q = c + wingShift(i, f), y = 8.6 + f * 4.55 + 1.1; wp.push({ c0: q - 0.8, c1: q + 0.8, y0: y, y1: y + 2.3 }); reveals("coal", N, q - 0.8, q + 0.8, y, y + 2.3, 0, 0.16); pane(N, q - 0.8, q + 0.8, y, y + 2.3, -0.16, "wing", i * 5 + f); }
    });
    const first = bags.panel.length; wallWith("white", N, w0, w1, 0, 8.6, 0, wb); wallWith("panel", N, w0, w1, 8.6, 31.5, 0, wp);
    for (const v of bags.panel.slice(first)) v[1] = [(v[0][0] - w0) / 41.5, (v[0][1] - 8.6) / 22.9];
    box("white", N, w0, w0 + 0.55, 8.6, 31.5, 0, 0.14, "bd"); box("white", N, w1 - 0.55, w1, 8.6, 31.5, 0, 0.14, "bd"); box("white", N, w0, w1, 31.5, 32.2, -0.4, 0.2, "d");
    face("white", facing(west, m * 34.2), VS, VW, 0, 32.2); face("white", facing(east, m * 75.7), VE, VW, 0, 32.2); level("roof", ...R(44.5, 75.7), VB, VW - 0.4, 31.55); level("roof", ...R(34.2, 44.5), VS, VW - 0.4, 31.55); face("white", facing(east, m * 75.7), VB, VE, 31, 31.9);
    // roofs
    level("roof", ...(m > 0 ? [68, 75.7] : [-75.7, -67.5]), FRONT - END + 0.35, VB - 0.3, 35.9); level("roof", ...(m > 0 ? [75.7, 84.05] : [-84.15, -75.7]), FRONT - END + 0.35, VE - 0.35, 35.9); level("roof", ...(m > 0 ? [44.5, 68] : [-67.5, -44.5]), 1, VB - 0.3, 35.9); level("roof", ...R(43.5, 44.5), 1, 2.4, 35.9);
  }
  // the brick center: windows, a row of filled arches, and stacked porches
  {
    const S = facing("S", VS), h = [], Q = { lining: "tan", m: "stone", r: 0.22 };
    for (const s of [-1, 1]) for (const u of [16.1, 13.4, 10.9, 8.7]) for (const f of [2, 3, 4, 5, 6, 7]) if (!(f === 2 && u === 10.9)) win(h, S, s * u + 0.5, 1.15, ...FL[f], 0, Q);
    for (const u of [-4.6, -1.6, 1.6, 4.6]) win(h, S, u + 0.5, 1.15, ...FL[7], 0, Q);
    for (const s of [-1, 1]) win(h, S, s * 12.4 + 0.5, 4.6, 0.1, 3, 0, { ...Q, n: 1, kind: "shop", sill: false });
    for (let i = 0; i < 9; i++) { const c = 0.5 + (i - 4) * 3.55; h.push({ c0: c - 1.15, c1: c + 1.15, y0: 33, y1: 36.6 }); reveals("tan", S, c - 1.15, c + 1.15, 33, 35.45, 0, 0.24, "t"); rounded("tan", S, c, 35.45, 1.15, 1.15, 0, 0.24, "brickup", { yb: 33, n: 12, lining: "tan" }); }
    wallWith("tan", S, -18, 18, 0, 41.2, 0, h); for (const y of [27.4, 31.4, 38.3]) box("stone", S, -18, 18, y, y + 0.28, 0, 0.12, "blh");
    for (const [d, k] of [["W", -18], ["E", 18]]) { const g = [], w = facing(d, k); for (const f of [4, 5, 6]) win(g, w, 6.2, 1.2, ...FL[f], 0, Q); wallWith("tan", w, 2.4, VS, 13.4, 36, 0, g); face("tan", w, 2, VS, 36, 41.2); }
    face("tan", facing("N", 2), -18, 18, 36.5, 41.2); level("roof", -18, 18, 2, VS, 41.1); for (const [a, b, c, d] of [[-18.06, 18.06, 1.94, 2.3], [-18.06, 18.06, VS - 0.3, VS + 0.06], [-18.06, -17.7, 2.3, VS - 0.3], [17.7, 18.06, 2.3, VS - 0.3]]) block("stone", a, b, c, d, 41.08, 41.4);
    // porches: floors 3 to 6 open behind parapets, floors 1 and 2 solid
    const vP = 12.8, p0 = -6.7, p1 = 7.7, P = facing("S", vP), ph = []; for (const u of [-5, -2.3, 0.5, 3.3, 6]) win(ph, P, u, 1.2, 5, 7, 0, Q); for (const u of [-5, 6]) win(ph, P, u, 1.4, 1, 2.9, 0, { ...Q, kind: "small" }); win(ph, P, 0.5, 4.6, 0.1, 3, 0, { ...Q, kind: "door", n: 5, sill: false });
    for (const f of [3, 4, 5, 6]) for (const [a, b] of [[p0 + 0.7, -3.4], [-2.6, 3.6], [4.4, p1 - 0.7]]) { const y0 = [0, 0, 0, 10.4, 14.7, 19.1, 23.4][f], y1 = y0 + 2.5; ph.push({ c0: a, c1: b, y0, y1 }); reveals("tan", P, a, b, y0, y1, 0, 2.55); face("tan", P, a, b, y0, y1, -2.55); const k = b - a > 4 ? 3 : 1; for (let i = 0; i < k; i++) { const c = a + (b - a) * (i + 0.5) / k; pane(P, c - 0.6, c + 0.6, y0 + 0.02, y1 - 0.2, -2.5, "sash"); } }
    wallWith("tan", P, p0, p1, 0, 27, 0, ph); for (const [d, k] of [["W", p0], ["E", p1]]) face("tan", facing(d, k), VS, vP, 0, 27); level("roof", p0, p1, VS, vP, 26.85); box("stone", P, p0 - 0.1, p1 + 0.1, 26.8, 27.15, -0.35, 0.12, "d");
    for (const y of [9, 13.35, 17.75, 22.1]) box("stone", P, p0 - 0.08, p1 + 0.08, y, y + 0.26, 0, 0.1, "b");
    for (const [d, k] of [["W", p0], ["E", p1]]) block("stone", k - (d === "W" ? 0.1 : 0.3), k + (d === "W" ? 0.3 : 0.1), VS, vP - 0.35, 26.8, 27.15);
  }

  // ---------- the middle roof and its equipment ----------
  level("roof", -43.5, 43.5, FRONT + 3.3, 2.4, ROOF);
  const fans = [];
  {
    // the long beige duct: two runs with round elbows, on short legs
    const run = (path, w, y0, y1) => {
      const L = [], R = [], NL = []; path.forEach((p, i) => { const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; L.push([p[0] + n[0] * w / 2, p[1] + n[1] * w / 2]); R.push([p[0] - n[0] * w / 2, p[1] - n[1] * w / 2]); NL.push(n); });
      const at = (p, y) => [p[0], y, p[1]], uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
      for (let i = 0; i + 1 < path.length; i++) {
        const n0 = new THREE.Vector3(NL[i][0], 0, NL[i][1]), n1 = new THREE.Vector3(NL[i + 1][0], 0, NL[i + 1][1]), up = new THREE.Vector3(0, 1, 0), dn = new THREE.Vector3(0, -1, 0);
        quad("duct", at(L[i + 1], y0), at(L[i], y0), at(L[i], y1), at(L[i + 1], y1), uv, [n1, n0, n0, n1]); quad("duct", at(R[i], y0), at(R[i + 1], y0), at(R[i + 1], y1), at(R[i], y1), uv, [n0, n1, n1, n0].map((n) => n.clone().negate()));
        quad("duct", at(R[i], y1), at(R[i + 1], y1), at(L[i + 1], y1), at(L[i], y1), uv, [up, up, up, up]); quad("duct", at(L[i], y0), at(L[i + 1], y0), at(R[i + 1], y0), at(R[i], y0), uv, [dn, dn, dn, dn]);
      }
      const k = path.length - 1; quad("duct", at(L[0], y0), at(R[0], y0), at(R[0], y1), at(L[0], y1), uv); quad("duct", at(R[k], y0), at(L[k], y0), at(L[k], y1), at(R[k], y1), uv);
    };
    const bend = (cx, cz, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + Math.cos(a) * r, cz + Math.sin(a) * r]; });
    const PI = Math.PI;
    run([[-40.2, 3.5], ...bend(-38.4, -4.7, 1.8, PI, PI * 1.5), ...bend(-4.6, -4.7, 1.8, PI * 1.5, PI * 2), [-2.8, -3.4]], 2, 38.7, 40.3);
    run([[-29.8, 7.4], ...bend(-28, -2.2, 1.8, PI, PI * 1.5), [-13.2, -4]], 1.9, 38.75, 40.2); block("duct", -30.75, -28.85, 6.45, 8.35, 36.05, 38.75, "dt");
    for (const u of [-36, -30.5, -25, -19.5, -14, -8.5]) block("unitdark", u, u + 0.14, -7.3, -5.7, ROOF, 38.71, "dt"); for (const v of [-1, 2.4]) block("unitdark", -41, -39.4, v, v + 0.14, ROOF - 0.9, 38.71, "dt"); for (const u of [-24, -18]) block("unitdark", u, u + 0.14, -4.8, -3.2, ROOF, 38.76, "dt");
    // the twin-fan cooling tower on its steel frame, and the gray-green unit beside it
    for (const u of [2, 4.45, 6.9]) for (const v of [-3.6, 0.7]) block("steel", u, u + 0.15, v, v + 0.15, ROOF, 39, "dt"); block("steel", 1.9, 7.15, -3.7, 0.95, 38.8, 39, ""); block("unitdark", 2.05, 7, -3.55, 0.8, 39, 40.6, "dt"); for (const u of [2, 4.55]) { block("unit", u, u + 2.45, -3.6, 0.85, 40.6, 42.6, ""); fans.push([u + 1.22, 42.85, -1.4, 1.08]); }
    block("unitdark", -12.4, 1, -2.6, 0.9, ROOF, 37.3, "d"); block("seamgreen", -12.4, -3.1, -2.55, 0.85, 37.3, 40.1, "d"); block("unit", -3, 0.95, -2.55, 0.85, 37.3, 40.3, "d"); for (let i = 0; i < 6; i++) fans.push([-2.35 + (i % 3) * 1.32, 40.4, -1.65 + Math.floor(i / 3) * 1.65, 0.56]);
    // small vents, hatches and curbs, assumed
    for (const [u, v, y, s] of [[12, -5, ROOF, 0.9], [20, -2, ROOF, 0.7], [29, -5.5, ROOF, 0.8], [36, -1, ROOF, 1.1], [-20, 0.2, ROOF, 0.7], [-36, 0.6, ROOF, 1.2], [74, -3, 35.9, 1], [79.5, 3, 35.9, 1.3], [-73, 1.5, 35.9, 0.9], [-80, -4, 35.9, 0.8], [55, 4, 35.9, 0.9], [-56, 4, 35.9, 0.9], [9, 6, 41.1, 0.9], [-9, 5, 41.1, 0.7], [38, 7, 41.62, 0.9], [-38, 7, 41.62, 0.9], [52, 9, 31.55, 0.8], [66, 9.4, 31.55, 0.7], [-50, 9, 31.55, 0.8], [-64, 9.4, 31.55, 0.7]]) block("unit", u, u + s, v, v + s, y, y + s * 0.7);
    for (const u of [-13, -11, -9, 13.5, 15]) fans.push([u, 41.7, 4.4, 0.16, 1.4]);
    for (const u0 of [78, -82.6]) { block("tan", u0, u0 + 4.6, 3.6, VE - 0.4, 35.9, 36.9); level("roof", u0 + 0.02, u0 + 4.58, 3.62, VE - 0.42, 36.92); }
  }

  // ---------- the ground: forecourt, lawns, beds, walks and young trees ----------
  const Y0 = 0.06, trees = [], shrubs = [];
  flat("walk", SITE, Y0);
  const bed = (m, pts, y) => { flat(m, pts, y); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], up = [[p[0], Y0 - 0.02, p[1]], [q[0], Y0 - 0.02, q[1]], [q[0], y, q[1]], [p[0], y, p[1]]]; quad("curb", ...up, [[0, 0], [1, 0], [1, 1], [0, 1]]); }); };   // corners clockwise from above
  const ring4 = (u0, u1, v0, v1) => [[u0, v1], [u1, v1], [u1, v0], [u0, v0]];
  const vL = -19.6;                                              // where the lawns end and the public sidewalk starts
  for (const s of [1, -1]) {
    const R = (a, b, v0, v1) => (s > 0 ? ring4(a, b, v0, v1) : ring4(-b, -a, v0, v1)), wall = -11.6;
    bed("mulch", R(19.8, 24.6, -16.6, wall), 0.16); bed("lawn", s > 0 ? [[24.6, wall], [42, wall], [42, -12.5], [49.6, -12.5], [49.6, vL], [31.5, vL], [24.6, -16.6]] : [[-24.6, wall], [-24.6, -16.6], [-31.5, vL], [-49.6, vL], [-49.6, -12.5], [-42.9, -12.5], [-42.9, wall]], 0.16);
    bed("lawn", s > 0 ? [[62, -12.5], [68.4, -12.5], [68.4, -10.5], [84.4, -10.5], [84.4, vL], [62, vL]] : [[-62, -12.5], [-62, vL], [-84.4, vL], [-84.4, -10.5], [-68, -10.5], [-68, -12.5]], 0.16);
    for (const [u, v] of [[29, -15.3], [36.5, -17], [44.5, -15.6], [66.5, -16.4], [73, -14.8], [79.5, -16.6]]) trees.push([s * u, v]);
    for (let i = 0; i < 9; i++) shrubs.push([s * (20.6 + (i % 3) * 1.6), -12.6 - Math.floor(i / 3) * 1.5, i]); for (let i = 0; i < 7; i++) shrubs.push([s * (70 + i * 2), -11.5, 20 + i]);
    bed("lawn", s > 0 ? ring4(77.5, 83.8, 9, 12) : ring4(-83.8, -77.5, 9, 12), 0.16); trees.push([s * 80.6, 10.6]);
    for (const u of [13.4, 7.4]) { block("steel", s * u - 0.4, s * u + 0.4, -13.9, -13.1, Y0, 0.72); shrubs.push([s * u, -13.5, 40 + u, 0.75]); }     // planters by the doors
  }
  block("curb", -88.4, -31, CURB - 0.16, CURB, 0, 0.1); block("curb", 31, 89, CURB - 0.16, CURB, 0, 0.1); block("curb", -26, 26, BAY - 0.16, BAY, 0, 0.1);
  block("mulch", -6, 6, BAY + 0.1, BAY + 0.7, 0, 0.09);           // the tactile strip at the crosswalk

  // ---------- put it together: one mesh a material, the turn baked in ----------
  for (const [name, bag] of Object.entries(bags)) {
    if (!bag.length) continue;
    const g = new THREE.BufferGeometry(), p = new Float32Array(bag.length * 3), n = new Float32Array(bag.length * 3), t = new Float32Array(bag.length * 2);
    bag.forEach(([a, uv, q], i) => { const [x, z] = turn([a[0], a[2]]), [nx, nz] = turn([q.x, q.z]); p.set([x, a[1], z], i * 3); n.set([nx, q.y, nz], i * 3); t.set(uv, i * 2); });
    g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); g.setAttribute("uv", new THREE.BufferAttribute(t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = `cch-${name}`; mesh.castShadow = mesh.receiveShadow = true; root.add(mesh);
  }
  const M = new THREE.Matrix4(), QT = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), tone = new THREE.Color();
  // Copies of one shape: place() gives [u, y, v], the turn in the building's frame, and the size
  const instances = (name, geo, m, list, place, tint) => {
    if (!list.length) return; const mesh = new THREE.InstancedMesh(geo, m, list.length); mesh.name = `cch-${name}`;
    list.forEach((o, i) => { const [pos, a, size] = place(o, i), [x, z] = turn([pos[0], pos[2]]); mesh.setMatrixAt(i, M.compose(new THREE.Vector3(x, pos[1], z), QT.setFromAxisAngle(UP, a + TILT), new THREE.Vector3(...size))); if (tint) mesh.setColorAt(i, tone.set(tint(o, i))); });
    mesh.castShadow = mesh.receiveShadow = true; mesh.computeBoundingSphere(); root.add(mesh);
  };
  const join = (parts) => {                                       // several simple shapes as one geometry
    const all = parts.map((g) => (g.index ? g.toNonIndexed() : g)), out2 = new THREE.BufferGeometry();
    for (const [k, s] of [["position", 3], ["normal", 3], ["uv", 2]]) { const a = new Float32Array(all.reduce((t, g) => t + g.attributes[k].array.length, 0)); let o = 0; for (const g of all) { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; } out2.setAttribute(k, new THREE.BufferAttribute(a, s)); }
    return out2;
  };
  const lathe = (pts, n) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), n), cube = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  const N0 = (w) => Math.atan2(w.at(0, 0, 1)[0] - w.at(0, 0, 0)[0], w.at(0, 0, 1)[2] - w.at(0, 0, 0)[2]);   // the way a wall faces
  const BASE = 14.1, stand = ([u, v]) => [[u, BASE, v], Math.PI, [1, 1, 1]];
  // Columns: a tapering fluted shaft, a moulded foot, and a capital with two scrolls, a cushion and a slab
  instances("shafts", lathe([[0.8, 0.5], [0.8, 3.6], [0.765, 7.6], [0.69, 12.35]], 24), mats.flute, columns, stand);
  const scroll = (s) => new THREE.CylinderGeometry(0.5, 0.5, 1.5, 14).rotateX(Math.PI / 2).translate(s * 0.84, 12.55, 0);
  instances("feet", lathe([[0.98, 0.16], [1.0, 0.28], [0.88, 0.4], [0.8, 0.52]], 18), mats.trim, columns, stand);
  instances("capitals", join([cube(1.96, 0.17, 1.96, 0, 0.085, 0), lathe([[0.69, 12.2], [0.76, 12.28], [0.72, 12.36], [0.95, 12.74]], 12), scroll(-1), scroll(1), cube(1.7, 0.36, 1.42, 0, 12.8, 0), cube(2.26, 0.26, 1.72, 0, 13.12, 0), cube(0.22, 0.85, 0.2, -0.62, 11.75, 0.68), cube(0.22, 0.85, 0.2, 0.62, 11.75, 0.68), new THREE.IcosahedronGeometry(0.24, 0).translate(0, 12.86, 0.74)]), mats.trim, columns, stand);
  instances("scrolls", new THREE.CircleGeometry(0.49, 18), mats.scroll, columns.flatMap((c) => [[...c, -1], [...c, 1]]), ([u, v, s]) => [[u + s * 0.84, BASE + 12.55, v - 0.775], Math.PI, [s, 1, 1].map(Math.abs)]);
  const baluster = lathe([[0.06, 0], [0.11, 0.35], [0.05, 1]], 5), onWall = ([w, c, y, d, sx, sy, sz]) => [w.at(c, y, d), N0(w), [sx, sy, sz]];
  for (const m of ["trim", "keystone"]) instances(`balusters-${m}`, baluster, mats[m], balusters.filter((b) => b[5] === m), ([w, c, y, d, h]) => [w.at(c, y, d), N0(w), [1, h, 1]]);
  const dome = new THREE.SphereGeometry(1, 8, 2, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(Math.PI / 2);
  instances("reliefs", dome, mats.trim, reliefs, onWall);
  // A shield: a pointed outline with a raised rim and a swelling middle
  const edge = [[0, -1], [0.55, -0.72], [0.92, -0.2], [0.85, 0.35], [1, 0.8], [0.45, 0.72], [0, 1], [-0.45, 0.72], [-1, 0.8], [-0.85, 0.35], [-0.92, -0.2], [-0.55, -0.72]], sp = [];
  edge.forEach(([x, y], i) => { const [p, q] = edge[(i + 1) % edge.length], k = 0.72; sp.push(x, y, 0, p, q, 0, p, q, 0.55, x, y, 0, p, q, 0.55, x, y, 0.55, x, y, 0.55, p, q, 0.55, p * k, q * k, 0.4, x, y, 0.55, p * k, q * k, 0.4, x * k, y * k, 0.4, x * k, y * k, 0.4, p * k, q * k, 0.4, 0, 0, 1); });
  const crest = new THREE.BufferGeometry(); crest.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)); crest.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(sp.length / 3 * 2), 2)); crest.computeVertexNormals();
  instances("shields", crest, mats.trim, shields, onWall);
  instances("drops", join([cube(0.46, 0.26, 0.42, 0, -0.13, 0.2), cube(0.34, 0.34, 0.32, 0, -0.43, 0.16), new THREE.CylinderGeometry(0.17, 0.06, 1.05, 5, 1, true).translate(0, -1.1, 0.12)]), mats.trim, drops, ([w, c, y, d]) => [w.at(c, y, d), N0(w), [1, 1, 1]]);
  instances("lamp-posts", lathe([[0.17, 0], [0.12, 0.14], [0.08, 0.3], [0.1, 0.95], [0.17, 1.05]], 8), mats.steel, lamps, ([w, c, y, d]) => [w.at(c, y, d), 0, [1, 1, 1]]);
  const plain = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...o }); m.name = `cch-${name}`; return m; };
  instances("lamp-globes", new THREE.IcosahedronGeometry(0.23, 1), mats.unit, lamps, ([w, c, y, d]) => [w.at(c, y + 1.24, d), 0, [1, 1, 1]]);
  instances("canopy-glass", new THREE.BoxGeometry(1, 1, 1), plain("canopy-glass", 0x8fb0ad, { transparent: true, opacity: 0.62, depthWrite: false }), [0], () => [[0, 3.2, FRONT - ENT - 1.7], 0, [5.4, 0.04, 3]]);
  instances("fans", new THREE.CylinderGeometry(1, 1, 1, 12), mats.unitdark, fans, ([u, y, v, r, h = 0.5]) => [[u, y, v], 0, [r, h, r]]);
  instances("trunks", new THREE.CylinderGeometry(0.05, 0.08, 1, 6), mats.trunk, trees, ([u, v]) => [[u, 1.3, v], 0, [1, 2.5, 1]]);
  const leaf = plain("leaf", 0xffffff), puffs = trees.flatMap(([u, v], i) => [0, 1, 2].map((k) => { const a = k * 2.6 + i, r = k ? 0.5 : 0, s = (k ? 0.62 : 0.86) * (0.85 + 0.35 * rnd(i, k)); return [u + Math.cos(a) * r, 2.9 + (k ? rnd(i, k, 2) * 0.9 : 0.5), v + Math.sin(a) * r, s, i * 4 + k]; }));
  const bushes = shrubs.map(([u, v, i, y = 0.35]) => [u, y + 0.1, v, 0.42 + 0.2 * rnd(i, 7), i + 90]);
  instances("shrubs", new THREE.SphereGeometry(1, 7, 4), leaf, bushes, ([x, y, z, s, i]) => [[x, y, z], i, [s, s, s]], ([, , , , i]) => pick([0x6a8a48, 0x5f7f42, 0x7c8f4e], rnd(i, 5)));
  instances("leaves", new THREE.IcosahedronGeometry(1, 1), leaf, puffs, ([x, y, z, s, i]) => [[x, y, z], i, [s, s * 1.3, s]], ([, , , , i]) => pick([0x6a8a48, 0x76964f, 0x5f7f42, 0x82a05a], rnd(i, 5)));
  return root;
}
