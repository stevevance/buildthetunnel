/*
 * Casa Nayarit, phase 1: 76 affordable apartments over an early childhood center at 18th and Peoria in Pilsen, Chicago, by
 * Canopy / Architecture + Design for The Resurrection Project. PROPOSED, not approved. For Chicago Cityscape's Development Map.
 *
 * Coordinates: local metres round `origin`, x east, y up, z south; y = 0 is 180.2 m NAVD88. Inside, everything is in the
 * drawings' own frame, in feet: x along 18th St from the lot's southwest corner, y north, z up. `bake` turns that 1.12 degrees
 * (18th St isn't quite due east) and scales it to metres.
 *
 * Measured, from the zoning application's drawings (City Council matter O2026-0029362, October 2026):
 *   - plan: landscape plan, about 2 ft either way. Floor heights 13/23/33/43/53/63/73 ft and mural blocks 80 ft: printed
 *   - every window, pocket and color block on floors 2 to 7: read off the four elevations on a one-foot grid, about 0.5 ft
 * Position: the lot's southwest corner is county parcel 1720404028's; its 242 ft fit inside that parcel's 248 ft. Today's
 * curbs are read from the county's 2025 aerial. See casa-nayarit.md.
 * Assumed: how deep pockets, color blocks and fins are; exact colors; roof planting, units and furniture; play equipment.
 * The murals are invented patterns: the filing says "mural with local artist contribution", so the real art isn't known.
 * About 56,300 triangles and 30 materials.
 */
export const CASA_NAYARIT_CENTRE = [-87.6492892, 41.858373];
const KZ = 111070, FT = 0.3048, TURN = 0.019485, CORNER = [-87.64972816, 41.85814706];
const kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const CURB_S = -10.5, CURB_E = 256.2;                             // today's curbs, 2025 aerial

// A point of the drawings' frame, in feet, as [x, z] metres round `origin`
const place = ([x, y], origin) => {
  const c = Math.cos(TURN) * FT, s = Math.sin(TURN) * FT;
  return [(CORNER[0] - origin[0]) * kx(origin[1]) + x * c - y * s, (origin[1] - CORNER[1]) * KZ - x * s - y * c];
};
const arc = (cx, cy, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
const SITE = [[0, CURB_S], ...arc(CURB_E - 11, CURB_S + 11, 11, -90, 0, 8), [CURB_E, 136.5], [141.5, 136.5], [141.5, 196.5], [-0.5, 196.5], [-0.5, CURB_S]];
const OUTLINE = [[20.9, 2.7], [241.6, 2.7], [241.6, 65.7], [95.8, 65.7], [95.8, 127.8], [20.9, 127.8]];
const ring = (pts, origin) => [...pts, pts[0]].flatMap((p) => place(p, origin));
// The ground the model covers, as one flat closed ring [x0, z0, x1, z1, ..., x0, z0] round origin
export function casaNayaritSite(origin = CASA_NAYARIT_CENTRE) { return [ring(SITE, origin)]; }
// OpenStreetMap has no building here, so this is the building's own outline
export function casaNayaritBuildingFootprints(origin = CASA_NAYARIT_CENTRE) { return [ring(OUTLINE, origin)]; }
// [W, S, E, N]
export const CASA_NAYARIT_BBOX = (() => {
  const C = CASA_NAYARIT_CENTRE, p = SITE.map((q) => place(q, C)), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]), k = kx(C[1]);
  return [C[0] + (Math.min(...xs) - 0.3) / k, C[1] - (Math.max(...zs) + 0.3) / KZ, C[0] + (Math.max(...xs) + 0.3) / k, C[1] - (Math.min(...zs) - 0.3) / KZ].map((v) => +v.toFixed(6));
})();

// Repeatable values 0-1 from whole numbers
const rnd = (a, b = 0, c = 0) => { let h = Math.imul(a + 11, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// Smooth noise 0-1, for the sky in the glass
const soft = (x, y, seed) => {
  const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), u = e(x - i), v = e(y - j), q = (a, b) => rnd(a, b, seed);
  return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v;
};

// ---------- colors: the October palette, a little deeper than the washed-out scan ----------
const C = {
  teal: "#62b3a4", blue: "#bfdce4", orange: "#f0a252", coral: "#ea6f74", pink: "#f3c0c4", sage: "#a9c087", mint: "#dbe8d3", mustard: "#edb44a", yellow: "#f4cf88",
  cream: "#f3e2cb", peach: "#f6bd92", salmon: "#ef9b85", lilac: "#cfcde0", sky: "#aed9e2", pale: "#cfe0b8", white: "#faf6ee", seafoam: "#a5d3c2", cloud: "#eaf0df", gold: "#f3cf8c", chalk: "#f3f1ea",
};
// ---------- the elevations: each floor's color blocks as [end, color], from floor 2 up; s runs left to right seen from outside ----------
const FL = [13, 23, 33, 43, 53];
const SOUTH = { from: [20.6, 0, 0, 0], rows: [
  [[40.5, "blue"], [70.5, "orange"], [98, "coral"], [140, "pink"], [162, "mint"], [220.7, "sage"]],
  [[20.5, "teal"], [58, "blue"], [84, "orange"], [110, "coral"], [150, "pink"], [183.5, "mint"], [220.7, "sage"]],
  [[40.5, "teal"], [70.5, "blue"], [98.5, "orange"], [130, "coral"], [165.5, "pink"], [198, "mint"], [220.7, "sage"]],
  [[58, "teal"], [86, "blue"], [110, "orange"], [139.5, "coral"], [176.5, "pink"], [220.7, "mint"]]], high: ["blue", "coral", "mint"] };
const NORTH = { from: [0, 0, 0, 0], rows: [
  [[35.5, "mustard"], [66, "yellow"], [95, "coral"], [119, "cream"], [145.8, "blue"]],
  [[31, "mustard"], [54, "yellow"], [85.5, "coral"], [119, "cream"], [125.5, "blue"], [145.8, "teal"]],
  [[24, "mustard"], [45, "yellow"], [76, "coral"], [110.5, "cream"], [135, "blue"], [145.8, "teal"]],
  [[15, "mustard"], [36, "yellow"], [65, "coral"], [110, "cream"], [125.5, "blue"], [145.8, "teal"]]], high: ["yellow", "cream", "teal"] };
const WING = { from: [0, 0, 0, 0], rows: [
  [[19.5, "seafoam"], [33.6, "mint"], [59.5, "mural"], [74.9, "mustard"]],
  [[7.3, "seafoam"], [57.5, "mint"], [74.9, "mustard"]],
  [[53, "mint"], [74.9, "mustard"]],
  [[34.2, "mint"], [74.9, "mustard"]]], high: ["seafoam"] };
const W = (u) => u * 0.966;                                       // the west sheet draws 125 ft as 129.5
const WEST = { from: [0, 0, 0, 0], rows: [
  [[W(23), "cream"], [W(40), "sage"], [W(67.5), "mint"], [W(90.3), "blue"], [99.3, "teal"]],
  [[W(8), "gold"], [W(28.5), "cream"], [W(57), "sage"], [W(67.5), "mint"], [W(79), "pale"], [W(100), "blue"], [125.1, "teal"]],
  [[W(15), "gold"], [W(38.5), "cream"], [W(67.5), "sage"], [W(89), "pale"], [W(109), "mint"], [125.1, "teal"]],
  [[W(23), "gold"], [W(47.5), "cream"], [W(79), "sage"], [W(99), "pale"], [125.1, "mint"]]], high: ["sage", "blue", "mint"] };
const EAST = { from: [0, 0, 0, 0], rows: [
  [[24, "cloud"], [53.3, "peach"], [63, "salmon"]],
  [[14.5, "cloud"], [43.6, "peach"], [63, "salmon"]],
  [[10, "cloud"], [38, "peach"], [63, "salmon"]],
  [[24.2, "peach"], [63, "salmon"]]], high: ["peach"] };
const COURT = { from: [0, 0, 0, 0], rows: [
  [[12, "lilac"], [39, "sky"], [49.5, "sage"], [62.1, "chalk"]],
  [[7.8, "lilac"], [32, "seafoam"], [49.5, "sage"], [62.1, "chalk"]],
  [[13, "seafoam"], [39.5, "sage"], [62.1, "chalk"]],
  [[7.8, "seafoam"], [23.2, "sage"], [62.1, "chalk"]]], high: ["sage", "lilac"] };
// Which finish each color block is cast in, from the drawings' notes and hatching
const FINISH = { blue: "ribbed", cream: "ribbed", pale: "ribbed", mint: "ribbed", yellow: "ribbed", chalk: "ribbed", pink: "rough", sage: "rough", coral: "rough" };
/*
 * Windows as [left edge, kind, side]. T: a tall window, 5 x 6.5 ft; S: a smaller one, 5.4 x 4.7 ft. side: where its pocket is wider
 * ("l", "r", or "" for even). They stack, so one list serves every floor of a wall; `skip` drops some on floor 2.
 */
const win = (t) => t.trim().split(/\s+/).map((w) => { const m = w.match(/^([\d.]+)([TS])([lr]?)$/); return [+m[1], m[2], m[3]]; });
const SW = win("5.2Tr 15.6Sl 28.2Sl 42.4Sl 51.6Sl 62.6Tl 77.7Sl 88Tl 101.4Tr 112Sl 121.2Sl 131.2Sl 141.3Sl 151.6Tl 165.3Tr 177.2Sl 187.2Sl 198.1Tl 212.2Tl");
const NW = win("5.4Tr 16Sr 25Sr 36.6Sr 45.9Sr 56.2Tl 69.2Tr 79.8Sr 88.4Sr 98.4Sr 111.8Tl 127.8Tr 138.9Sl");
const GW = win("8.4Sr 24.6Tr 34.2T 43.9Tl 61.5Sr");
const WW = [[W(17.6), "T", "l"], [W(32.3), "S", "r"], [W(47.8), "T", "r"], [W(59.6), "S", "r"], [W(71.4), "S", "r"], [W(81.6), "S", "r"], [W(113.6), "T", "l"]];
const EW = win("17Tl 25T 44Tr"), CW = win("13.4Tr 25.8Sr 39.4Tr");
// Floors 6 and 7: the same, with the color of each pocket
const HIGH_S = [[[88, "T", "l", "coral"], [112, "S", "", "coral"], [120.7, "S", "", "coral"], [132.2, "S", "", "teal"], [152.2, "T", "l", "peach"], [165.4, "T", "r", "yellow"]],
  [[88, "T", "l", "coral"], [112, "S", "", "teal"], [120.7, "S", "", "coral"], [132.2, "S", "", "peach"], [152.2, "T", "l", "orange"], [165.4, "T", "r", "yellow"]]];
const HIGH_N = [[[12.4, "T", "r", "yellow"], [25, "S", "", "cream"], [33.8, "S", "", "coral"], [43.5, "T", "l", "coral"], [56.4, "T", "r", "cream"], [71.8, "T", "l", "cream"], [86.4, "T", "l", "cream"], [99.4, "S", "", "cream"], [110.4, "S", "", "mint"], [119.3, "S", "", "teal"], [129.2, "S", "", "mint"], [139.2, "S", "", "cream"]],
  [[12.4, "T", "r", "coral"], [24, "T", "r", "coral"], [32.4, "T", "r", "coral"], [43.5, "T", "l", "coral"], [54.2, "S", "", "yellow"], [65.6, "T", "l", "cream"], [78.4, "T", "r", "cream"], [89.4, "S", "", "yellow"], [99.4, "S", "", "cream"], [111.8, "T", "r", "teal"], [127.8, "T", "r", "cream"], [139.2, "S", "", "cream"]]];

// ---------- textures ----------
const canvasTexture = (THREE, w, h, draw, repeat = true) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
// One tile is 4 x 4 ft of wall. Ribs are 6 inches apart; the rough finish is a fine slanted rake with a little grain
const ribTexture = (THREE) => canvasTexture(THREE, 256, 64, (g) => {
  const r = g.createLinearGradient(0, 0, 32, 0); for (const [t, c] of [[0, "#c9c9c9"], [0.12, "#ececec"], [0.3, "#ffffff"], [0.62, "#fbfbfb"], [0.8, "#dedede"], [0.92, "#bdbdbd"], [1, "#c9c9c9"]]) r.addColorStop(t, c);
  for (let i = 0; i < 8; i++) { g.save(); g.translate(i * 32, 0); g.fillStyle = r; g.fillRect(0, 0, 32, 64); g.restore(); }
});
const rakeTexture = (THREE) => canvasTexture(THREE, 256, 256, (g) => {
  g.fillStyle = "#f4f4f4"; g.fillRect(0, 0, 256, 256);
  g.lineWidth = 3; for (let i = -16; i < 32; i++) { g.strokeStyle = `rgba(120,120,120,${0.16 + 0.1 * rnd(i & 15, 3)})`; g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16 + 128, 256); g.stroke(); g.beginPath(); g.moveTo(i * 16 - 128, 0); g.lineTo(i * 16, 256); g.stroke(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = rnd(i, 5) < 0.5 ? "rgba(255,255,255,.35)" : "rgba(110,110,110,.14)"; g.fillRect(rnd(i, 1) * 253, rnd(i, 2) * 253, 3, 3); }
});
const speckle = (THREE, base, tones, n, r) => canvasTexture(THREE, 256, 256, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < n; i++) { g.fillStyle = tones[i % tones.length]; g.globalAlpha = 0.55; const x = rnd(i, 1, r) * 256, y = rnd(i, 2, r) * 256, q = r * (0.5 + rnd(i, 3, r)); for (const a of [-256, 0, 256]) for (const b of [-256, 0, 256]) { if (x + a > -q && x + a < 256 + q && y + b > -q && y + b < 256 + q) { g.beginPath(); g.arc(x + a, y + b, q, 0, 7); g.fill(); } } }
  g.globalAlpha = 1;
});
const slabTexture = (THREE, base, joint, cells) => canvasTexture(THREE, 256, 256, (g) => {
  const q = 256 / cells;
  for (let i = 0; i < cells; i++) for (let j = 0; j < cells; j++) { const t = 1 + (rnd(i, j, 4) - 0.5) * 0.05; g.fillStyle = `rgb(${base.map((v) => Math.round(v * t))})`; g.fillRect(i * q, j * q, q, q); }
  g.strokeStyle = joint; g.lineWidth = 2; for (let i = 0; i <= cells; i++) { g.beginPath(); g.moveTo(i * q, 0); g.lineTo(i * q, 256); g.moveTo(0, i * q); g.lineTo(256, i * q); g.stroke(); }
});

/*
 * The murals: seven invented patterns of plain shapes in the building's own palette. `w` and `h` are the wall in feet; the
 * painter works in feet, y down.
 */
const DEEP = { teal: "#1f7f78", ink: "#24545c", red: "#d9534f", rose: "#ea8f94", sun: "#f2b544", tang: "#ec8a3d", leaf: "#8fae62", sky: "#9fd0dc", shell: "#f6e6d0", plum: "#a65a6e" };
const MURALS = {
  // quarter circles in square tiles, some with an inner ring
  tiles: (g, w, h) => {
    const q = 9, set = [DEEP.teal, DEEP.sun, DEEP.red, DEEP.sky, DEEP.shell, DEEP.tang, DEEP.leaf, DEEP.ink, DEEP.rose];
    for (let i = 0; i < w / q; i++) for (let j = 0; j < h / q; j++) {
      const a = Math.floor(rnd(i, j, 21) * 9), b = (a + 2 + Math.floor(rnd(i, j, 22) * 6)) % 9, e = (b + 3) % 9 === a ? (b + 4) % 9 : (b + 3) % 9, k = Math.floor(rnd(i, j, 23) * 4), cx = (i + (k & 1)) * q, cy = (j + (k >> 1)) * q;
      g.save(); g.beginPath(); g.rect(i * q, j * q, q + 0.02, q + 0.02); g.clip(); g.fillStyle = set[a]; g.fillRect(i * q, j * q, q + 0.02, q + 0.02);
      for (const [r, c] of [[q, b], [q * 0.66, e], [q * 0.33, a]]) { g.fillStyle = set[c]; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); if (rnd(i, j, 24) < 0.3) break; }
      g.restore();
    }
  },
  // wide rings spreading from two corners
  rings: (g, w, h) => {
    const set = [DEEP.sun, DEEP.tang, DEEP.red, DEEP.rose, DEEP.shell, DEEP.sky, DEEP.teal, DEEP.ink];
    g.fillStyle = DEEP.teal; g.fillRect(0, 0, w, h);
    for (let i = 9; i >= 0; i--) { g.fillStyle = set[i % 8]; g.beginPath(); g.arc(0, h, 3 + i * 3.4, 0, 7); g.fill(); }
    for (let i = 5; i >= 0; i--) { g.fillStyle = set[(i * 3 + 5) % 8]; g.beginPath(); g.arc(w, 0, 3.5 + i * 3, 0, 7); g.fill(); }
  },
  // tall wandering ribbons with a few discs
  ribbons: (g, w, h) => {
    const set = [DEEP.red, DEEP.tang, DEEP.teal, DEEP.sun, DEEP.ink, DEEP.rose, DEEP.sky, DEEP.shell];
    g.fillStyle = DEEP.shell; g.fillRect(0, 0, w, h);
    for (let i = 0; i < w / 4 + 2; i++) { g.fillStyle = set[(i * 5) % 8]; g.beginPath(); const x = (y, k) => (i + k) * 4 - 3 + 2.6 * Math.sin(y / 4.6 + 0.35 * (i + k)); g.moveTo(x(0, 0), 0); for (let y = 0; y <= h; y += 0.5) g.lineTo(x(y, 0), y); for (let y = h; y >= 0; y -= 0.5) g.lineTo(x(y, 1.04), y); g.fill(); }
    for (const [x, y, r, c] of [[9, 6, 3.6, DEEP.sun], [22, 15, 4.4, DEEP.sky], [35, 6.5, 4, DEEP.shell], [43, 17, 3, DEEP.sun]]) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  },
  // rows of overlapping scallops
  scallops: (g, w, h) => {
    const set = [DEEP.sky, DEEP.teal, DEEP.sun, DEEP.rose, DEEP.leaf, DEEP.red, DEEP.shell];
    g.fillStyle = DEEP.shell; g.fillRect(0, 0, w, h);
    for (let j = 0; j * 2.6 < h + 4; j++) for (let i = -1; i < w / 5 + 1; i++) { const x = (i + (j % 2) / 2) * 5 + 2.5, y = j * 2.6 + 2.2, c = Math.floor(rnd(i, j, 31) * 7); for (const [r, k] of [[2.6, c], [1.7, (c + 2) % 7], [0.8, (c + 5) % 7]]) { g.fillStyle = set[k]; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
  },
  // stepped pyramids with half discs between, like the building's own color blocks
  steps: (g, w, h) => {
    const set = [DEEP.red, DEEP.sun, DEEP.teal, DEEP.rose, DEEP.sky, DEEP.tang];
const q = 11.5, n = 7, u = h / n;
    for (let i = 0; i <= w / q; i++) {
      g.fillStyle = i % 2 ? DEEP.ink : DEEP.shell; g.fillRect(i * q, 0, q + 0.03, h);
      for (let k = 0; k < n; k++) { const half = q / 2 * (1 - k / n) * 0.98; g.fillStyle = set[(k + (i % 2 ? 0 : 2)) % 6]; g.fillRect((i + 0.5) * q - half, h - (k + 1) * u, half * 2, u + 0.03); }
    }
    for (let i = 0; i <= w / q + 1; i++) for (const [r, c] of [[4, DEEP.sun], [2.8, DEEP.red], [1.5, DEEP.shell]]) { g.fillStyle = c; g.beginPath(); g.arc(i * q, 0, r, 0, 7); g.fill();
    }
  },
  // a patchwork of plain and striped rectangles
  patches: (g, w, h) => {
    const set = [DEEP.sun, DEEP.teal, DEEP.rose, DEEP.sky, DEEP.red, DEEP.leaf, DEEP.shell, DEEP.tang, DEEP.plum];
    let x = 0, i = 0; while (x < w) { const dx = 4 + 4 * rnd(i, 41); let y = 0, j = 0; while (y < h) { const dy = 3 + 4 * rnd(i, j, 42), a = Math.floor(rnd(i, j, 43) * 9), b = (a + 1 + Math.floor(rnd(i, j, 44) * 7)) % 9; g.fillStyle = set[a]; g.fillRect(x, y, dx + 0.03, dy + 0.03); const m = rnd(i, j, 45); g.fillStyle = set[b]; if (m < 0.35) for (let k = 0.5; k < dy; k += 1) g.fillRect(x, y + k, dx, Math.min(0.5, dy - k)); else if (m < 0.55) for (let k = 0.5; k < dx; k += 1) g.fillRect(x + k, y, Math.min(0.5, dx - k), dy); else if (m < 0.75) { g.beginPath(); g.arc(x + dx / 2, y + dy / 2, Math.min(dx, dy) * 0.36, 0, 7); g.fill(); } y += dy; j++; } x += dx; i++; }
  },
  // slanted bands crossed by big half discs
  bands: (g, w, h) => {
    const set = [DEEP.ink, DEEP.teal, DEEP.sky, DEEP.shell, DEEP.sun, DEEP.rose];
    for (let i = -8; i < w / 3 + 2; i++) { g.fillStyle = set[((i * 5) % 6 + 6) % 6]; g.beginPath(); g.moveTo(i * 3, h); g.lineTo(i * 3 + 3.05, h); g.lineTo(i * 3 + 3.05 + h * 0.8, 0); g.lineTo(i * 3 + h * 0.8, 0); g.fill(); }
    for (let i = 0; i < w / 11; i++) for (const [r, c] of [[4.2, DEEP.red], [2.8, DEEP.sun], [1.4, DEEP.teal]]) { g.fillStyle = c; g.beginPath(); g.arc(5.5 + i * 11, i % 2 ? 0 : h, r, 0, 7); g.fill(); }
  },
};
const muralTexture = (THREE, style, w, h) => {
  const k = Math.min(1024 / w, 1024 / h, 26);
  return canvasTexture(THREE, Math.round(w * k), Math.round(h * k), (g, W1, H1) => { g.scale(W1 / w, H1 / h); MURALS[style](g, w, h); }, false);
};

export function buildCasaNayarit({ THREE, origin = CASA_NAYARIT_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "casa-nayarit";
  const [ox, oz] = place([0, 0], origin);
  // drawings' feet, as (x, z up, -y), to local metres
  const bake = new THREE.Matrix4().makeRotationY(TURN).scale(new THREE.Vector3(FT, FT, FT)).setPosition(ox, 0, oz);

  // ---------- materials ----------
  const mats = {}, bags = {};
  const mat = (name, o = {}) => { const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0, ...o }); m.name = `casa-${name}`; mats[name] = m; bags[name] = { p: [], n: [], t: [], c: [] }; };
  const tint = { vertexColors: true };
  mat("smooth", tint); mat("ribbed", { ...tint, map: ribTexture(THREE) }); mat("rough", { ...tint, map: rakeTexture(THREE) });
  mat("glass", { ...tint, roughness: 0.6 }); mat("plain", tint);
  mat("clear", { color: 0xdcebea, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false });
  mat("walk", { map: slabTexture(THREE, [206, 202, 193], "#b0aca2", 4) }); mat("deck", { map: slabTexture(THREE, [190, 160, 130], "#94785e", 8) });
  mat("asphalt", { map: speckle(THREE, "#a5a4a1", ["#aeada9", "#9b9a97", "#b3b1ad"], 700, 3) });
  mat("bed", { map: speckle(THREE, "#6f8a50", ["#7f9c5a", "#5f7a45", "#8fa768", "#667f3f", "#a39a5c"], 520, 9) });
  mat("sedum", { map: speckle(THREE, "#92a56c", ["#a3b47a", "#7f9459", "#b3b583", "#88996a", "#c0a98a", "#74894f"], 620, 8) });
  mat("turf", { map: speckle(THREE, "#7fae5e", ["#88b766", "#76a556"], 500, 4) });
  const region = {};
  // A wall painting: `name` becomes a material, and quads look themselves up in the region [s0, s1, z0, z1]
  const mural = (name, style, s0, s1, z0, z1) => { mat(name, { map: muralTexture(THREE, style, s1 - s0, z1 - z0) }); region[name] = [s0, s1, z0, z1]; };
  mural("m-roofwest", "tiles", 0, 57.3, 53, 80); mural("m-roofeast", "rings", 0, 35, 53, 80); mural("m-porch", "ribbons", 0, 46.4, 0, 23);
  mural("m-south", "scallops", 129, 162, 0, 13); mural("m-east", "steps", 0, 23, 0, 13); mural("m-wing", "patches", 27.5, 71.3, 0, 23); mural("m-lounge", "bands", 0, 23, 63, 73);

  // ---------- putting faces in the bags ----------
  const col = new THREE.Color(), V = (x, y, z) => [x, z, -y];
  const lin = (hex, k = 1) => { col.set(hex); return [col.r * k, col.g * k, col.b * k]; };
  // Four corners [x, y, z] in feet, anticlockwise from outside; color: one [r, g, b] or four
  const quad = (name, a, b, c, d, color, uv) => {
    const B = bags[name], q = [a, b, c, d].map((p) => V(...p)), e = q[1].map((v, i) => v - q[0][i]), f = q[3].map((v, i) => v - q[0][i]);
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1;
    for (const i of [0, 1, 2, 0, 2, 3]) { B.p.push(...q[i]); B.n.push(n[0] / l, n[1] / l, n[2] / l); B.t.push(...(uv ? uv[i] : [0, 0])); B.c.push(...(color ? (Array.isArray(color[0]) ? color[i] : color) : [1, 1, 1])); }
  };
  // A wall line: starts at [x, y], runs along dir with outside on its right
  const wall = (x, y, dx, dy, L) => ({ L, at: (s, z, d = 0) => [x + dx * s + dy * d, y + dy * s - dx * d, z] });
  const face = (name, w, s0, s1, z0, z1, d = 0, color = null) => {
    if (s1 - s0 < 0.01 || z1 - z0 < 0.01) return;
    const r = region[name], uv = (s, z) => r ? [(s - r[0]) / (r[1] - r[0]), (z - r[2]) / (r[3] - r[2])] : [s / 4, z / 4];
    quad(name, w.at(s0, z0, d), w.at(s1, z0, d), w.at(s1, z1, d), w.at(s0, z1, d), color, [uv(s0, z0), uv(s1, z0), uv(s1, z1), uv(s0, z1)]);
  };
  // An end of a wall block, facing along it (+1) or back (-1), between depths d0 and d1
  const jamb = (w, s, z0, z1, d0, d1, way, color, name = "smooth") => way > 0 ? quad(name, w.at(s, z0, d1), w.at(s, z0, d0), w.at(s, z1, d0), w.at(s, z1, d1), color) : quad(name, w.at(s, z0, d0), w.at(s, z0, d1), w.at(s, z1, d1), w.at(s, z1, d0), color);
  const shelf = (w, s0, s1, z, d0, d1, up, color, name = "smooth") => { if (s1 - s0 < 0.01) return; up ? quad(name, w.at(s0, z, d1), w.at(s1, z, d1), w.at(s1, z, d0), w.at(s0, z, d0), color) : quad(name, w.at(s0, z, d0), w.at(s1, z, d0), w.at(s1, z, d1), w.at(s0, z, d1), color); };
  // A box on a wall line; `open` leaves out faces: b back, u under, t top
  const boxOn = (name, w, s0, s1, z0, z1, d0, d1, color, open = "b") => {
    face(name, w, s0, s1, z0, z1, d1, color); jamb(w, s0, z0, z1, d0, d1, -1, color, name); jamb(w, s1, z0, z1, d0, d1, 1, color, name);
    if (!open.includes("t")) shelf(w, s0, s1, z1, d0, d1, true, color, name); if (!open.includes("u")) shelf(w, s0, s1, z0, d0, d1, false, color, name);
    if (!open.includes("b")) quad(name, w.at(s1, z0, d0), w.at(s0, z0, d0), w.at(s0, z1, d0), w.at(s1, z1, d0), color);
  };
  const block = (name, x0, x1, y0, y1, z0, z1, color, open = "u") => boxOn(name, wall(x0, y0, 1, 0, x1 - x0), 0, x1 - x0, z0, z1, y0 - y1, 0, color, open);
  const flat = (name, x0, x1, y0, y1, z, color = null, scale = 8) => quad(name, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], color, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map((p) => p.map((v) => v / scale)));
  const under = (x0, x1, y0, y1, z, color) => quad("smooth", [x0, y1, z], [x1, y1, z], [x1, y0, z], [x0, y0, z], color);
  // A flat shape of any outline (anticlockwise or not), optionally with a skirt down to z - drop
  const sheet = (name, pts, z, { color = null, scale = 8, drop = 0, edge = "plain", edgeColor = lin("#b9b5ab") } = {}) => {
    const v = pts.map((p) => new THREE.Vector2(...p)); if (THREE.ShapeUtils.area(v) < 0) { v.reverse(); pts = [...pts].reverse(); }
    const B = bags[name]; for (const t of THREE.ShapeUtils.triangulateShape(v, [])) for (const i of t) { B.p.push(...V(...pts[i], z)); B.n.push(0, 1, 0); B.t.push(pts[i][0] / scale, pts[i][1] / scale); B.c.push(...(color || [1, 1, 1])); }
    if (drop) pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; quad(edge, [...p, z - drop], [...q, z - drop], [...q, z], [...p, z], edgeColor); });
  };
  // Things drawn many times: [name of material, geometry, list of matrices]
  const many = {}; const M4 = (x, y, z, sx = 1, sy = 1, sz = 1, ry = 0) => new THREE.Matrix4().compose(new THREE.Vector3(...V(x, y, z)), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(sx, sy, sz));
  const put = (kind, m) => (many[kind] ||= []).push(m);
  const bar = (kind, w, s, z, d, ws, hz, dd) => { const a = w.at(0, 0), b = w.at(1, 0); put(kind, M4(...w.at(s, z, d), ws, hz, dd, Math.atan2(b[1] - a[1], b[0] - a[0]))); };

  // ---------- glass: calm, with a painted sky ----------
  const LOW = new THREE.Color("#8fa9b2"), HIGHSKY = new THREE.Color("#6f98b4"), CLOUD = new THREE.Color("#dfe7e8"), DARK = new THREE.Color("#44545c");
  let glassId = 0;
  const calm = (s, z, id, hint, mix, shade) => {
    const cloud = 0.65 * soft(s / 16 + z / 40, z / 11, 201 + id) + 0.35 * soft(s / 6, z / 5, 231 + id);
    const sky = LOW.clone().lerp(HIGHSKY, Math.min(1, z / 75)).lerp(CLOUD, 0.75 * Math.min(1, Math.max(0, (cloud - 0.45) / 0.3)));
    const q = DARK.clone().lerp(sky, 0.56 + 0.16 * shade); if (hint) q.lerp(new THREE.Color(hint), mix); return [q.r, q.g, q.b];
  };
  const pane = (w, s0, s1, z0, z1, d, id, { hint = null, mix = 0.3, shade = 0.5 } = {}) => quad("glass", w.at(s0, z0, d), w.at(s1, z0, d), w.at(s1, z1, d), w.at(s0, z1, d), [calm(s0, z0, id, hint, mix, shade - 0.5), calm(s1, z0, id, hint, mix, shade - 0.5), calm(s1, z1, id, hint, mix, shade + 0.7), calm(s0, z1, id, hint, mix, shade + 0.7)]);

  // ---------- windows in deep, off-center pockets ----------
  const KIND = { T: { w: 5, h: 6.5, up: 1.85, rail: 0.36 }, S: { w: 5.4, h: 4.7, up: 2.9, rail: 0.5 } }, DEEPIN = 1.15;
  const pocket = ([s, k, side], z) => {
    const K = KIND[k], wide = k === "T" ? 2 : 1.3, even = k === "S" && !side ? 0.75 : 0.22, plain = k === "T" && !side ? 0.22 : even;
    return { a: s - (side === "l" ? wide : plain), b: s + K.w + (side === "r" ? wide : plain), lo: z + K.up - (k === "S" ? (side ? 0.3 : 0.75) : 0.2), hi: z + K.up + K.h + (k === "S" ? 0.85 : 0.3), s, K, k, side, z };
  };
  const window_ = (w, q, d, color, id) => {
    const back = -DEEPIN, z0 = q.z + q.K.up, z1 = z0 + q.K.h, dark = color.map((v) => v * 0.55), deep = color.map((v) => v * 0.45);
    jamb(w, q.a, q.lo, q.hi, back, d, 1, dark); jamb(w, q.b, q.lo, q.hi, back, d, -1, dark);                // colored sides
    shelf(w, q.a, q.b, q.lo, back, d, true, color); shelf(w, q.a, q.b, q.hi, back, d, false, deep);
    face("smooth", w, q.a, q.b, q.lo, q.hi, back, color.map((v) => v * 0.68));
    const blind = rnd(id, 7) < 0.3, m = z0 + q.K.h * q.K.rail, g = back + 0.1;
    pane(w, q.s + 0.2, q.s + q.K.w - 0.2, z0 + 0.2, m, g, id % 7, { shade: rnd(id, 2) * 0.6 });
    pane(w, q.s + 0.2, q.s + q.K.w - 0.2, m, z1 - 0.2, g, id % 7, blind ? { hint: "#e6e2d8", mix: 0.55 } : { shade: 0.3 + rnd(id, 3) * 0.6 });
    bar("frame" + q.k, w, q.s + q.K.w / 2, z0, back, 1, 1, 1);
  };
  let winId = 0;
  /*
   * Floors 2 to 5 of one wall. Each floor is a row of color blocks; alternate colors stand 3.5 inches proud, so the steps
   * between blocks cast the thin shadow lines the drawings show. `ends` says how a wall meets its neighbors at its corners.
   */
  const depthOf = (E, name) => name && E.high.includes(name) ? 0.3 : 0;
  const facade = (E, w, wins, { skip = [], ends = [null, null], murals = null, only = [] } = {}) => {
    const rows = E.rows.map((r, i) => {
      const z = FL[i], P = [...wins.filter((q) => q[0] + 3 > E.from[i] && !(i === 0 && skip.includes(q[0]))), ...(i ? [] : only)].map((q) => pocket(q, z));
      const out = []; let s = E.from[i];
      for (const [end, color] of r) { let e = end; for (const q of P) if (e > q.a - 0.12 && e < q.b + 0.12 && e < E.rows[i][r.length - 1][0]) e = e - q.a < q.b - e ? q.a - 0.25 : q.b + 0.25; out.push({ a: s, b: e, color, d: depthOf(E, color) }); s = e; }
      return { out, P, z0: z, z1: i === 3 ? 53.9 : FL[i + 1] };
    });
    rows.forEach((r, i) => {
      const last = r.out.length - 1;
      r.out.forEach((b, j) => {
        // tiny tone variation from panel to panel
        const c = b.color === "mural" ? null : lin(C[b.color], 1 + (rnd(i, j, 60) - 0.5) * 0.035), name = b.color === "mural" ? murals : FINISH[b.color] || "smooth", accent = c || lin(C.white);
        let a = b.a, e = b.b; if (j === 0 && ends[0] && a === 0) a -= ends[0](i); if (j === last && ends[1] && e >= w.L - 0.01) e += ends[1](i);
        let s = a;
        for (const q of r.P.filter((p) => (p.a + p.b) / 2 > b.a && (p.a + p.b) / 2 < b.b)) { face(name, w, s, q.a, r.z0, r.z1, b.d, c); face(name, w, q.a, q.b, r.z0, q.lo, b.d, c); face(name, w, q.a, q.b, q.hi, r.z1, b.d, c); window_(w, q, b.d, accent, winId++); s = q.b; }
        face(name, w, s, e, r.z0, r.z1, b.d, c);
        const prev = r.out[j - 1], next = r.out[j + 1], edge = accent.map((v) => v * 0.9);
        if (b.d > (prev ? prev.d : 0) && (prev || a > 0.5)) jamb(w, b.a, r.z0, r.z1, prev ? prev.d : 0, b.d, -1, edge);
        if (b.d > (next ? next.d : 0) && (next || e < w.L - 0.5)) jamb(w, b.b, r.z0, r.z1, next ? next.d : 0, b.d, 1, edge);
      });
    });
    // the ledges where a block stands proud of the one above or below it
    const extra = (i) => (ends[1] && i >= 0 ? Math.max(0, ends[1](i)) : 0), cut = ends[1] ? Math.min(0, ...[0, 1, 2, 3].map((i) => ends[1](i))) : 0;
    const at = (i, s) => { if (i < 0) return [0, "white"]; const r = rows[i].out; if (s > w.L) return s < w.L + extra(i) ? [r[r.length - 1].d, r[r.length - 1].color] : [0, "white"]; const b = r.find((q) => s >= q.a && s < q.b); return b ? [b.d, b.color] : [0, "white"]; };
    for (let i = 0; i < 4; i++) {
      const cuts = [...new Set([0, w.L + cut, ...[i - 1, i].filter((k) => k >= 0).flatMap((k) => [...rows[k].out.flatMap((b) => [b.a, b.b]), w.L + extra(k)])])].filter((s) => s <= w.L + cut + 0.001 || cut === 0).sort((p, q) => p - q);
      for (let k = 0; k < cuts.length - 1; k++) { const m = (cuts[k] + cuts[k + 1]) / 2, [lo, lc] = at(i - 1, m), [hi, hc] = at(i, m); if (lo > hi) shelf(w, cuts[k], cuts[k + 1], FL[i], hi, lo, true, lin(C[lc] || C.white)); else if (hi > lo) shelf(w, cuts[k], cuts[k + 1], FL[i], lo, hi, false, lin(C[hc] || C.white, 0.7)); }
    }
  };
  const endDepth = (E, last) => (i) => { const r = E.rows[i]; return depthOf(E, r[last ? r.length - 1 : 0][1]); };
  const wS = wall(20.9, 2.7, 1, 0, 220.7), wE = wall(241.6, 2.7, 0, 1, 63), wN = wall(241.6, 65.7, -1, 0, 145.8), wC = wall(95.8, 65.7, 0, 1, 62.1), wG = wall(95.8, 127.8, -1, 0, 74.9), wW = wall(20.9, 127.8, 0, -1, 125.1);
  facade(SOUTH, wS, SW, { skip: [5.2, 15.6], ends: [endDepth(WEST, 1), endDepth(EAST, 0)] });
  facade(EAST, wE, EW, { ends: [endDepth(SOUTH, 1), endDepth(NORTH, 0)] });
  facade(NORTH, wN, NW, { ends: [endDepth(EAST, 1), (i) => -endDepth(COURT, 0)(i)] });
  facade(COURT, wC, CW, { ends: [(i) => -endDepth(NORTH, 1)(i), endDepth(WING, 0)] });
  facade(WING, wG, GW, { murals: "m-wing", ends: [endDepth(COURT, 1), endDepth(WEST, 0)] });
  facade(WEST, wW, WW, { skip: [WW[4][0], WW[6][0]], only: [[W(91.2), "T", ""]], ends: [endDepth(WING, 1), endDepth(SOUTH, 0)] });

  // ---------- roofs ----------
  const white = lin(C.white), cap = lin("#e4dfd5"), black = lin("#2b2f31");
  const DECKZ = 52.7, up = 53.9;
  // parapet: its inside face and its cap, along the outline of floors 2 to 5
  const parapet = (pts, z0, z1, color, over = 0.55, thick = 0.9) => {
    const n = pts.length, off = (i, k) => { const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n], u = [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])], v = [Math.sign(c[0] - b[0]), Math.sign(c[1] - b[1])]; return [b[0] + k * (u[1] + v[1]), b[1] - k * (u[0] + v[0])]; };
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, A = off(i, over), B = off(j, over), P = off(i, -thick), Q = off(j, -thick); quad("smooth", [...Q, z0], [...P, z0], [...P, z1 + 0.35], [...Q, z1 + 0.35], color); quad("smooth", [...A, z1 + 0.35], [...B, z1 + 0.35], [...Q, z1 + 0.35], [...P, z1 + 0.35], color); quad("smooth", [...A, z1], [...B, z1], [...B, z1 + 0.35], [...A, z1 + 0.35], color); quad("smooth", [...B, z1], [...A, z1], [...off(i, 0), z1], [...off(j, 0), z1], color); }
  };
  parapet(OUTLINE, DECKZ, up, cap);
  // planted roof with a gravel-colored walk strip against the walls; a paved deck on the west wing's northwest
  sheet("sedum", [[21.8, 3.6], [240.7, 3.6], [240.7, 64.8], [234, 64.8], [234, 21], [198.7, 21], [198.7, 33], [95.8, 33], [95.8, 21], [38.5, 21], [38.5, 88], [21.8, 88]], DECKZ, { scale: 12 });
  sheet("deck", [[21.8, 88], [38.5, 88], [38.5, 108], [94.9, 108], [94.9, 126.9], [21.8, 126.9]], DECKZ, { scale: 8 });
  for (const [x0, x1, y0, y1] of [[97, 197.5, 30.6, 32.6], [40, 94, 18.6, 20.6], [200, 233, 18.6, 20.6]]) flat("walk", x0, x1, y0, y1, DECKZ + 0.09, null, 8);

  // ---------- floors 6 and 7: off-white blocks, the mural blocks, the glass room ----------
  const highWall = (w, s0, s1, z0, z1, wins, off, lift = 0) => {                                            // wins: per floor, s in the elevation's own feet
    [63, 73].forEach((top, i) => {
      if (top <= z0 || top - 10 >= z1) return; const base = top - 10, low = base + (i ? 0 : lift), hi = i ? 73.9 : 63, P = (wins[i] || []).map(([s, k, side, c]) => ({ ...pocket([s + off, k, side], base), c }));
      let s = s0; for (const q of P) { face("rough", w, s, q.a, low, hi, 0, white); face("rough", w, q.a, q.b, low, q.lo, 0, white); face("rough", w, q.a, q.b, q.hi, hi, 0, white); window_(w, q, 0, lin(C[q.c]), winId++); s = q.b; } face("rough", w, s, s1, low, hi, 0, white);
    });
  };
  const X0 = 38.5, X1 = 95.8, X2 = 234;
  const slot = (w, s0, s1, z0, z1, id) => {                                                       // the tall two-story glass slot
    for (let k = 0; k < 2; k++) for (let j = 0; j < 4; j++) pane(w, s0 + (s1 - s0) * k / 2, s0 + (s1 - s0) * (k + 1) / 2, z0 + (z1 - z0) * j / 4, z0 + (z1 - z0) * (j + 1) / 4, -0.5, id, { shade: 0.4 });
    for (let k = 0; k <= 2; k++) bar("post", w, s0 + 0.15 + (s1 - s0 - 0.3) * k / 2, z0, -0.38, 0.3, z1 - z0, 0.5);
    for (let j = 0; j <= 4; j++) bar("post", w, (s0 + s1) / 2, z0 + (z1 - z0 - 0.3) * j / 4, -0.39, s1 - s0, 0.3, 0.46);
    jamb(w, s0, z0, z1, -0.5, 0, 1, white); jamb(w, s1, z0, z1, -0.5, 0, -1, white); shelf(w, s0, s1, z1, -0.5, 0, false, white);
  };
  // long upper block, east of x = 95.8
  highWall(wall(X1, 33, 1, 0, 102.9), 0, 102.9, 53, 73, HIGH_S, -74.9, -0.3);
  { const w = wall(X2, 33, 0, 1, 32.7); slot(w, 0.4, 5, 53.2, 72.4, 3); face("rough", w, 0, 0.4, 52.7, 73.9, 0, white); face("rough", w, 0.4, 5, 72.4, 73.9, 0, white); face("rough", w, 0.4, 5, 52.7, 53.2, 0, white); highWall(w, 5, 32.7, 53, 73, [[[25.9, "T", "l", "orange"]], [[25.9, "T", "l", "peach"]]], 0, -0.3); }
  highWall(wall(X2, 65.7, -1, 0, 138.2), 0, 138.2, 53, 73, [HIGH_N[0].slice(0, 11).concat([[139.2, "S", "", "cream"]]), HIGH_N[1]], -7.6, 1);
  // its west end, over the glass room
  face("rough", wall(X1, 65.7, 0, -1, 32.7), 0, 4.7, 63, 73.9, 0, white);
  // floor 7 above the glass room, with glass on its north side and a painted panel on its west
  const wL = wall(X1, 61, -1, 0, 57.3), wLW = wall(X0, 61, 0, -1, 28);
  face("rough", wL, 0, 5.2, 62.8, 73.9, 0, white); face("rough", wL, 34.2, 57.3, 62.8, 73.9, 0, white); face("rough", wL, 5.2, 34.2, 72.6, 73.9, 0, white);
  const curtain = (w, s0, s1, z0, z1, d, step, id, o = {}) => {                                   // a wall of tall panes between thin black posts
    const n = Math.max(1, Math.round((s1 - s0) / step)), q = (s1 - s0) / n;
    for (let i = 0; i < n; i++) pane(w, s0 + i * q, s0 + (i + 1) * q, z0, z1, d, id, { shade: 0.2 + 0.6 * rnd(i, id, 5), ...(o.hint ? o.hint(i, s0 + i * q) : {}) });
    for (let i = 0; i <= n; i++) bar("post", w, s0 + i * q + (i === 0 ? 0.3 : i === n ? -0.3 : 0), z0, d + 0.11, 0.24, z1 - z0, 0.42);
    for (const z of [z0, z1 - 0.3]) bar("post", w, (s0 + s1) / 2, z, d + 0.1, s1 - s0 - 0.4, 0.3, 0.44);
    if (o.mid) bar("post", w, (s0 + s1) / 2, o.mid, d + 0.08, s1 - s0 - 0.4, 0.2, 0.36);
  };
  curtain(wL, 5.2, 34.2, 62.8, 72.6, -0.4, 3, 11, { hint: (i) => i === 2 ? { hint: C.teal, mix: 0.45 } : {} }); jamb(wL, 5.2, 62.8, 72.6, -0.4, 0, 1, white); jamb(wL, 34.2, 62.8, 72.6, -0.4, 0, -1, white); shelf(wL, 5.2, 34.2, 72.6, -0.4, 0, false, white);
  face("rough", wLW, 0, 23.4, 52.7, 73.9, 0, white); face("m-lounge", wLW, 0.6, 22.6, 63.9, 72.9, 0.08); boxOn("smooth", wLW, 0.3, 22.9, 63.6, 63.9, 0, 0.2, black); boxOn("smooth", wLW, 0.3, 22.9, 72.9, 73.2, 0, 0.2, black);
  face("rough", wLW, 27.6, 28, 52.7, 73.9, 0, white); face("rough", wLW, 23.4, 27.6, 72.4, 73.9, 0, white); face("rough", wLW, 23.4, 27.6, 52.7, 53.2, 0, white); slot(wLW, 23.4, 27.6, 53.2, 72.4, 4);
  // the glass room on floor 6, its glass on three sides, under a planted roof
  const wRE = wall(X1 - 0.8, 65.7, 0, 1, 42.3), wRN = wall(X1 - 0.8, 108, -1, 0, 56.5), wRW = wall(X0, 108, 0, -1, 47);
  curtain(wRE, 0, 42.3, DECKZ, 62.6, 0, 4, 12); curtain(wRN, 0, 56.5, DECKZ, 62.6, 0, 4, 13); curtain(wRW, 0, 21.5, DECKZ, 62.6, 0, 4, 14); face("rough", wRW, 21.5, 31.5, DECKZ, 62.6, 0.1, white); jamb(wRW, 21.5, DECKZ, 62.6, 0, 0.1, -1, white); jamb(wRW, 31.5, DECKZ, 62.6, 0, 0.1, 1, white); curtain(wRW, 31.5, 47, DECKZ, 62.6, 0, 3.9, 15);
  parapet([[X0, 61], [X1 - 0.8, 61], [X1 - 0.8, 108], [X0, 108]], 62.8, 62.6 + 1, lin("#3b4043"), 0.6, 0.5);
  boxOn("smooth", wRE, -0.2, 42.3, 62.6, 63.6, -0.3, 0, lin("#3b4043"), "btu"); boxOn("smooth", wRN, 0, 56.5, 62.6, 63.6, -0.3, 0, lin("#3b4043"), "btu"); boxOn("smooth", wRW, 0, 46.9, 62.6, 63.6, -0.3, 0, lin("#3b4043"), "btu");
  flat("sedum", X0 + 0.5, X1 - 1.3, 61, 107.5, 62.9, null, 12);
  // the roof at 73 ft
  sheet("walk", [[X0 + 0.5, 33.2], [X2 - 0.9, 33.2], [X2 - 0.9, 64.8], [X1 + 0.9, 64.8], [X1 + 0.9, 60.1], [X0 + 0.5, 60.1]], 72.9, { scale: 40 });
  parapet([[X0, 33], [X2, 33], [X2, 65.7], [X1, 65.7], [X1, 61], [X0, 61]], 72.9, 73.9, cap, 0.35, 0.8);
  // the two mural blocks: painted to the south, plain elsewhere
  for (const [x0, x1, name] of [[X0, X1, "m-roofwest"], [198.7, X2, "m-roofeast"]]) {
    const s = wall(x0, 21, 1, 0, x1 - x0), L = x1 - x0; face(name, s, 0, L, 52.7, 80, 0);
    jamb(s, 0, 52.7, 80, -12, 0, -1, white, "rough"); jamb(s, L, 52.7, 80, -12, 0, 1, white, "rough"); face("rough", wall(x1, 33, -1, 0, L), 0, L, 72.9, 80, 0.02, white);
    flat("smooth", x0, x1, 21, 33, 79.2, cap); parapet([[x0, 21], [x1, 21], [x1, 33], [x0, 33]], 79.2, 80, cap, 0.25, 0.6);
  }

  // ---------- the ground floor ----------
  const G0 = 0.1, HD = 13;
  const PC = [C.teal, C.orange, C.coral, C.pink, C.lilac, C.sage, C.mustard, C.sky, "#b56a72", "#7d9a66", C.peach];
  under(41.5, 241.6, 2.7, 6.3, HD, lin("#dedad0")); under(237.7, 241.6, 6.3, 31, HD, lin("#dedad0")); under(230.5, 241.6, 31, 65.7, HD, lin("#dedad0")); under(20.9, 24.5, 31.5, 127.8, HD, lin("#dedad0"));
  // glass between posts, with colored fins standing in front
  const shop = (w, s0, s1, id, { fins = true, step = 4.8, colors = null } = {}) => {
    boxOn("smooth", w, s0 + 0.1, s1 - 0.1, G0, 0.8, -0.2, 0.2, lin("#54595b")); face("smooth", w, s0, s1, G0, 0.8, -0.1, lin("#54595b")); face("smooth", w, s0 - 0.1, s1 + 0.1, 11.9, HD, 0.1, lin("#3b4043")); shelf(w, s0, s1, 11.9, -0.2, 0.1, false, black);
    curtain(w, s0, s1, 0.8, 11.9, -0.1, step, id, { mid: 9.2, hint: (i) => { const c = colors ? colors(s0 + (i + 0.5) * step) : PC[Math.floor(rnd(i, id, 9) * 11)]; return fins && rnd(i, id, 8) < 0.72 ? { hint: c, mix: 0.55 } : { hint: "#d8c9a8", mix: 0.12 }; } });
    if (!fins) return; const n = Math.round((s1 - s0) / 2.4);
    for (let i = 0; i < n; i++) { if (rnd(i, id, 12) < 0.12) continue; const s = s0 + (i + 0.5) * (s1 - s0) / n, c = colors && rnd(i, id, 13) < 0.6 ? colors(s) : PC[Math.floor(rnd(i, id, 14) * 11)], wd = 0.35 + 0.5 * rnd(i, id, 15); boxOn("smooth", w, s - wd / 2, s + wd / 2, G0, HD, 0.35, 1.7, lin(c, 0.94), "ut"); quad("smooth", w.at(s + wd / 2, G0, 0.35), w.at(s - wd / 2, G0, 0.35), w.at(s - wd / 2, HD, 0.35), w.at(s + wd / 2, HD, 0.35), lin(c, 0.7)); }
  };
  const over = (E, k) => (s) => { const r = E.rows[0], b = r.find((q) => s + k < q[0]) || r[r.length - 1]; return C[b[1]] || C.teal; };
  const door = (w, s, color = "#2b2f31", wide = 6.4) => { boxOn("smooth", w, s, s + wide, 0.8, 9.2, 0.02, 0.34, lin(color)); for (const k of wide > 4 ? [0, 1] : [0]) { const a = s + 0.35 + k * (wide / 2 - 0.05), b = a + (wide > 4 ? wide / 2 - 0.65 : wide - 0.7); pane(w, a, b, 1.3, 8.8, 0.42, 21, { shade: 0.8 }); } };
  const w1S = wall(41.5, 6.3, 1, 0, 196.2), w1E = wall(237.7, 6.3, 0, 1, 24.7), w1R = wall(237.7, 31, -1, 0, 7.2), w1E2 = wall(230.5, 31, 0, 1, 34.7), w1N = wall(230.5, 65.7, -1, 0, 134.7), w1C = wC, w1W = wall(24.5, 127.8, 0, -1, 96.3);
  shop(w1S, 0, 129, 31, { colors: over(SOUTH, 20.6) }); face("m-south", w1S, 129, 162, G0, HD, 0); shop(w1S, 162, 196.2, 32, { colors: over(SOUTH, 20.6) });
  for (const s of [23, 66.2, 104.6]) door(w1S, s);
  shop(w1E, 0, 24.7, 33, { fins: false, step: 3.1 }); door(w1E, 7.8);                               // the Peoria St entrance
  face("smooth", w1R, 0, 7.2, G0, HD, 0, white);
  face("m-east", w1E2, 0, 23, G0, HD, 0); shop(w1E2, 23, 34.7, 34, { fins: false, step: 3.6 });
  block("smooth", 238.9, 241.6, 63, 65.7, G0, HD, lin(C.mustard), "ut");                          // the thin northeast pier
  // north side: painted end, glass, then a plain wall with service doors and windows
  const uN = -11.1;
  shop(w1N, 0, 24, 35, { fins: false, step: 3.6 });
  const wide = (w, s0, s1, z0, z1, n, id, hot = -1, hue = C.orange) => { boxOn("smooth", w, s0 - 0.3, s1 + 0.3, z0 - 0.3, z1 + 0.3, 0, 0.18, black); for (let i = 0; i < n; i++) { const q = (s1 - s0) / n; pane(w, s0 + i * q + 0.1, s0 + (i + 1) * q - 0.1, z0, z1, 0.26, id, i === hot ? { hint: hue, mix: 0.75 } : {}); } };
  face("smooth", w1N, 24, 134.7, G0, HD, 0, white); wide(w1N, 43.3 + uN, 56 + uN, 3, 11, 4, 41, 1); wide(w1N, 67 + uN, 80 + uN, 3, 11, 4, 42, 3, C.coral); wide(w1N, 132 + uN, 143 + uN, 3, 11, 3, 43, 0, C.peach);
  boxOn("smooth", w1N, 105.5 + uN, 112 + uN, G0, 9.6, 0, 0.2, lin("#d9d2c4")); door(w1N, 114 + uN, "#8d8f8c", 3.4); door(w1N, 126 + uN, "#54595b", 3.4);
  // the west wing: court side, north side
  face("smooth", w1C, 0, 62.1, G0, HD, 0, white); face("smooth", w1C, 0, 3, G0, HD, 0.07, lin(C.seafoam)); door(w1C, 7.5, "#54595b", 3.4); face("smooth", w1C, 21, 24, G0, HD, 0.07, lin(C.sage)); wide(w1C, 12.5, 19, 3, 9.5, 2, 44); wide(w1C, 28, 40, 3, 9.5, 4, 45, 2, C.sky);
  face("smooth", wG, 0, 26.2, G0, HD, 0, lin(C.seafoam)); face("smooth", wG, 26.2, 27.5, G0, HD, 0, lin(C.mint)); door(wG, 1.6, "#1f6b52", 3.2); wide(wG, 5.6, 22.2, 2.6, 7.8, 6, 46); face("m-wing", wG, 27.5, 71.3, G0, HD, 0);
  shop(w1W, 0, 96.3, 36); for (const s of [30.4, 62.2]) door(w1W, s, "#2b2f31", 3.4);

  // ---------- the porch at the southwest corner ----------
  const teal = lin(C.teal), PZ = 23;
  const pB = wall(20.9, 28.5, 1, 0, 20.6), pE = wall(41.5, 28.5, 0, -1, 25.8);                      // back wall, then the wall by the entrance
  face("m-porch", pB, 0, 20.6, G0, PZ, 0);
  { const r = region["m-porch"], keep = [...r]; r[0] -= 20.6; r[1] -= 20.6; face("m-porch", pE, 0, 22.2, G0, HD, 0); face("m-porch", pE, 0, 25.8, HD, PZ, 0); region["m-porch"] = keep; }
  under(20.9, 41.5, 2.7, 28.5, PZ, lin("#cfe5de")); under(41.5, 41.6, 2.7, 6.3, HD, teal);
  door(pE, 9.5, "#2b2f31", 7); boxOn("smooth", pE, 8.6, 17.4, 9.6, 10.1, 0, 3.4, black, "b");
  block("smooth", 20.9, 24.6, 2.7, 6.9, G0, PZ, teal, "ut");
  { const w = wall(20.9, 31.5, 0, -1, 3); face("smooth", w, 0, 3, G0, HD, 0, teal); face("smooth", wall(24.5, 31.5, -1, 0, 3.6), 0, 3.6, G0, HD, 0, teal); }

  // ---------- the ground ----------
  const L1 = 0.2, L2 = 0.3, L3 = 0.4;
  sheet("walk", SITE, G0, { scale: 20, drop: 0.55 });
  const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  // rear court and its drive, in plain paving
  sheet("asphalt", [[107.5, 81], [218, 81], [218, 96], [CURB_E - 0.1, 94], [CURB_E - 0.1, 119], [230, 117], [203, 117], [203, 134.6], [101.5, 134.6], [101.5, 97], [107.5, 97]], L1, { scale: 10 });
  const curbed = (pts, name = "bed", z = 0.6) => sheet(name, pts, z, { scale: 9, drop: z - G0, edgeColor: lin("#c9c5bb") });
  const round = (x0, x1, y0, y1, r) => [...arc(x1 - r, y0 + r, r, -90, 0, 5), ...arc(x1 - r, y1 - r, r, 0, 90, 5), ...arc(x0 + r, y1 - r, r, 90, 180, 5), ...arc(x0 + r, y0 + r, r, 180, 270, 5)];
  curbed([[96.2, 66.4], [107, 66.4], [107, 96], [101, 98], [101, 117], [106, 119], [106, 135.4], [96.2, 135.4]]); curbed(round(134.6, 141, 117.5, 135, 2.6)); curbed(rect(230.5, 241.4, 118.5, 135.4)); curbed(round(221, 233, 89, 95, 2)); curbed(rect(236, 241.4, 73, 95));
  // enclosed pad with two service boxes
  for (const x of [206, 217.5]) block("plain", x, x + 7.5, 121, 129.5, G0, 5.4, lin("#7c9a86"));
  // planters on the two streets, each with a low rail on three sides, and a tree or two
  const trees = [], shrubs = [], tufts = [];
  const planter = (x0, x1, y0, y1, along, ts, street) => {
    curbed(rect(x0, x1, y0, y1), "bed", 0.55);
    const rail = (ax, ay, bx, by) => { const L = Math.hypot(bx - ax, by - ay), w = wall(ax, ay, (bx - ax) / L, (by - ay) / L, L); bar("post", w, L / 2, 1.9, 0, L, 0.12, 0.12); for (let s = 0; s <= L + 0.01; s += L / Math.max(1, Math.round(L / 2.6))) bar("post", w, s, 0.5, 0, 0.12, 1.5, 0.12); };
    if (along === "x") { rail(x0, y1, x1, y1); rail(x0, y0, x0, y1); rail(x1, y0, x1, y1); for (let x = x0 + 1.2; x < x1 - 0.8; x += 1.7) tufts.push([x, (y0 + y1) / 2 + (rnd(Math.round(x * 7), 1) - 0.5) * 2.8, 0.5, 0.9]); } else { rail(x0, y0, x0, y1); rail(x0, y0, x1, y0); rail(x0, y1, x1, y1); for (let y = y0 + 1.2; y < y1 - 0.8; y += 1.7) tufts.push([(x0 + x1) / 2 + (rnd(Math.round(y * 7), 2) - 0.5) * 2.8, y, 0.5, 0.9]); }
    for (const t of ts) trees.push([...t, 0.5, street]);
  };
  for (const [a, b, ...t] of [[7, 38, 11.5, 33.5], [57, 88, 61.5, 83.5], [107.2, 138.2, 111.7, 133.7], [157.6, 188.6, 162, 184], [204, 218, 211]]) planter(a, b, -9.2, -4.2, "x", t.map((x) => [x, -6.7]), 21);
  for (const [a, b] of [[79.4, 93], [51, 65.5], [26, 40.6]]) planter(249, 254, a, b, "y", [[251.5, (a + b) / 2]], 19);
  // bike racks: low hoops in rows
  const rack = (x, y, turn) => put("hoop", M4(x, y, G0, 1, 1, 1, turn));
  for (let i = 0; i < 14; i++) rack(147 + i * 4.1, 70.2, Math.PI / 2); for (let i = 0; i < 4; i++) { rack(26.5 + i * 3.6, 25.2, Math.PI / 2); } for (let i = 0; i < 5; i++) { rack(222.5, 74.5 + i * 3.1, 0); rack(231, 74.5 + i * 3.1, 0); }

  // ---------- the playgrounds ----------
  // child care yard on the west and north: turf, a winding trike track, planting beds
  sheet("turf", [[0.7, 33], [19.5, 33], [19.5, 129.5], [96, 129.5], [94.5, 137], [84.6, 155.4], [59, 171], [44, 193], [43, 195.4], [0.7, 195.4]], L1, { scale: 14 });
  const smoothLoop = (pts, n = 72) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "centripetal").getSpacedPoints(n).slice(0, n).map((p) => [p.x, p.y]);
  const ribbon = (name, loop, width, z, color) => loop.forEach((p, i) => { const n = loop.length, nor = (k) => { const a = loop[(k + n - 1) % n], b = loop[(k + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }, j = (i + 1) % n, q = loop[j], u = nor(i), v = nor(j), h = width / 2; quad(name, [p[0] - u[0] * h, p[1] - u[1] * h, z], [q[0] - v[0] * h, q[1] - v[1] * h, z], [q[0] + v[0] * h, q[1] + v[1] * h, z], [p[0] + u[0] * h, p[1] + u[1] * h, z], color); });
  const loop = smoothLoop([[8, 183], [17.6, 191], [36, 186], [50.5, 174], [55, 163.5], [74, 159.5], [77.5, 151], [70, 143], [54, 141.8], [41, 137.5], [25, 134], [10.5, 134.6], [8, 143.6], [20.5, 159], [10.5, 173]]); if (THREE.ShapeUtils.area(loop.map((p) => new THREE.Vector2(...p))) < 0) loop.reverse();
  ribbon("plain", loop, 4.4, L2, lin("#d9d3c6"));
  const disc = (x, y, r, z, hex, sy = 1) => sheet("plain", arc(x, y, r, 0, 352, 44).map(([a, b]) => [a, y + (b - y) * sy]), z, { color: lin(hex) });
  disc(42, 169, 9, L2, C.mustard); disc(62.5, 151, 10, L2, C.coral, 0.6); disc(24, 147, 7.5, L2, C.teal, 0.7); disc(21, 180.5, 6, L2, C.peach);
  sheet("walk", [[0.7, 33.5], [12, 33.5], [19.4, 46], [19.4, 126], [13, 126], [14.8, 100], [11.6, 84], [15.4, 66], [9, 52]], L2, { scale: 20 });
  // the residents' yard, with its big round play area and a smaller one
  sheet("bed", [[96, 136.4], [140.4, 136.4], [140.4, 195.4], [44.6, 195.4], [60, 172], [85.6, 156.3]], L1, { scale: 14 });
  disc(80, 180.7, 14.6, L2, "#d9d3c6"); disc(115.8, 165.7, 24.4, L2, "#d9d3c6"); disc(80, 180.7, 11.8, L3, C.sky); disc(115.8, 165.7, 21.6, L3, C.teal); disc(108, 172, 8, 0.5, C.mustard); disc(123, 159, 8.6, 0.5, C.coral);
  // simple equipment: a climbing tower with a slide, domes, a spinner, balance steps, a small house
  const post = (x, y, z0, h, hex, t = 0.35) => block("plain", x - t / 2, x + t / 2, y - t / 2, y + t / 2, z0, z0 + h, lin(hex));
  const tower = (x, y, s, h, hue, roof, slide) => {
    for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) post(x + i * s, y + j * s, L3, h + 4.6, hue);
    block("plain", x - s, x + s, y - s, y + s, h, h + 0.35, lin(C.white), ""); const p = [[x - s - 0.5, y - s - 0.5], [x + s + 0.5, y - s - 0.5], [x + s + 0.5, y + s + 0.5], [x - s - 0.5, y + s + 0.5]], z = h + 4.9;
    p.forEach((a, i) => { const b = p[(i + 1) % 4]; quad("plain", [...a, z], [...b, z], [x, y, z + 1.9], [x, y, z + 1.9], lin(roof, i % 2 ? 1 : 0.9)); }); quad("plain", [...p[3], z], [...p[2], z], [...p[1], z], [...p[0], z], lin(roof, 0.7));
    const [ax, ay] = slide, l = Math.hypot(ax, ay), u = [ax / l, ay / l], v = [-u[1] * 0.9, u[0] * 0.9], S = (t, k, q) => [x + u[0] * (s + t) + v[0] * k, y + u[1] * (s + t) + v[1] * k, q];
    quad("plain", S(l, -1, 0.9), S(l, 1, 0.9), S(0, 1, h + 0.3), S(0, -1, h + 0.3), lin(C.orange)); quad("plain", S(0, -1, h + 0.1), S(0, 1, h + 0.1), S(l, 1, 0.7), S(l, -1, 0.7), lin(C.orange, 0.7));
    for (const k of [-1, 1]) for (const f of [1, -1]) { const A = S(0, k, h + 0.3), B = S(l, k, 0.9), A2 = S(0, k, h + 1.1), B2 = S(l, k, 1.6); k * f > 0 ? quad("plain", A, B, B2, A2, lin(C.mustard)) : quad("plain", B, A, A2, B2, lin(C.mustard)); }
  };
  tower(118, 168, 2.6, 5, C.coral, DEEP.sun, [9, -9]); tower(108, 160, 2, 3.4, C.white, DEEP.red, [-7, 5]); tower(78, 182, 1.6, 2.6, C.white, DEEP.tang, [5, -4]); tower(42, 169, 1.6, 2.4, C.white, DEEP.teal, [-5, 3.5]);
  block("plain", 118 - 8, 118, 163.5, 165, 5, 5.3, lin(C.white), ""); post(110.2, 163.7, L3, 5, C.coral);
  for (const [x, y, r, c] of [[104, 174, 2, "domeA"], [109, 178.5, 1.5, "domeB"], [112.5, 173.5, 1.2, "domeA"], [24, 147, 1.7, "domeB"], [28.5, 145.5, 1.1, "domeA"], [58, 150.5, 1.3, "domeA"], [67, 151.5, 1.5, "domeB"], [84, 176, 1.2, "domeB"]]) put(c, M4(x, y, 0.3, r, r * 0.75, r));
  for (let i = 0; i < 6; i++) block("plain", 124 + i * 1.6 - 0.6, 124 + i * 1.6 + 0.6, 152 + i * 1.8, 153.2 + i * 1.8, L3, 0.9 + (i % 3) * 0.4, lin(PC[i]));
  // outdoor classroom: a curved bench; vegetable planters in a wandering row; benches
  for (let i = 0; i < 12; i++) { const a0 = -105 + i * 17.5, a1 = a0 + 17.5, o = arc(7.4, 112, 6.4, a0, a1, 1), n = arc(7.4, 112, 4.6, a0, a1, 1); quad("plain", [...o[0], 1.7], [...o[1], 1.7], [...n[1], 1.7], [...n[0], 1.7], lin(C.orange)); quad("plain", [...o[0], G0], [...o[1], G0], [...o[1], 1.7], [...o[0], 1.7], lin(C.orange, 0.85)); quad("plain", [...n[1], G0], [...n[0], G0], [...n[0], 1.7], [...n[1], 1.7], lin(C.orange, 0.7)); }
  for (const [x, y] of [[7.6, 95], [6.8, 88.6], [10, 81.5], [12.8, 74.5], [12.4, 66.8], [8.6, 60.2]]) { put("pot", M4(x, y, L2, 1.6, 1.7, 1.6)); tufts.push([x, y, 1.9, 1.15]); }
  for (const [x, y, t] of [[68.6, 189, 0.7], [91.5, 192.2, 0], [97, 151.5, -0.6], [137, 180, 1.4]]) put("bench", M4(x, y, L2, 5.5, 1, 1.5, t));
  // the solid 6 ft fence, in upright boards of a few warm tones, with posts
  const fence = (pts) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 6)), w = wall(...a, (b[0] - a[0]) / L, (b[1] - a[1]) / L, L); for (let k = 0; k < n; k++) boxOn("plain", w, k * L / n + 0.12, (k + 1) * L / n - 0.12, 0.35, 5.8, -0.12, 0.12, lin("#b98f63", 0.93 + 0.14 * rnd(k, i, 71)), ""); for (let k = 0; k <= n; k++) { const p = w.at(k * L / n, 0); post(p[0], p[1], G0, 6, "#8f6b48", 0.45); } } };
  fence([[20.4, 32.4], [0.2, 32.4], [0.2, 195.9], [140.9, 195.9], [140.9, 135.9], [229.5, 135.9]]); fence([[43.8, 195.6], [59.4, 171.6], [85.2, 155.8], [95.4, 136.8], [95.4, 128.2]]); fence([[202.4, 135.6], [202.4, 118.2]]);
  curbed([[0.3, -1], [12, -1], [11, 12], [14.5, 20], [8, 27], [9.5, 31.8], [0.3, 31.8]], "bed", 0.45);
  for (const [x, y, r] of [[5, 5, 11], [6, 24, 10], [6, 40, 10], [4.4, 126, 12], [4, 150, 11], [8, 165, 12], [14, 191.5, 13], [34, 192, 13], [54, 189, 12], [32, 131.6, 0], [100, 191, 14], [128, 190, 13], [137, 183, 11], [137, 146, 12], [89, 159, 12], [101.4, 125.5, 15], [102.2, 90.6, 15], [137.8, 126, 15], [236, 127, 15], [227, 92, 13], [236.6, 84, 12]]) if (r) trees.push([x, y, G0, r * 1.25]);
  for (const [x, y] of [[99, 72], [104, 70], [103.5, 78], [98.5, 82], [99, 105], [98.6, 111], [104, 132], [134, 193], [120, 193.4], [112, 193], [91, 194], [62, 192], [47, 192], [58, 178], [70, 167], [95, 148], [101, 143], [108, 139], [118, 138.6], [128, 139], [138.6, 160], [138.8, 168], [4, 14], [9, 10], [3, 29.5], [8, 17.5], [233, 121], [239, 131], [239, 121.5], [224, 90.5], [231, 93], [239, 76], [238.6, 91], [2.6, 181], [2.6, 137], [3, 53], [4, 47], [3.4, 73]]) shrubs.push([x, y, 0.3, 1.5 + rnd(x | 0, y | 0) * 0.9]);

  // ---------- roof planting, deck furniture and units (all assumed) ----------
  const drift = (x0, x1, y0, y1, z, n, id) => { for (let i = 0; i < n; i++) tufts.push([x0 + rnd(i, id, 1) * (x1 - x0), y0 + rnd(i, id, 2) * (y1 - y0), z, 0.55 + rnd(i, id, 3) * 0.7]); };
  drift(25, 238, 5.5, 17, DECKZ, 95, 1); drift(98, 196, 19, 29, DECKZ, 42, 2); drift(24, 36.5, 24, 86, DECKZ, 32, 3); drift(41, 92, 63.5, 105.5, 62.9, 64, 4); drift(236, 239.5, 24, 63, DECKZ, 14, 5);
  for (const [x0, x1, y0, y1] of [[24, 36, 88.4, 90.8], [45, 57, 123, 125.4], [66, 78, 123, 125.4], [23.4, 25.8, 98, 112]]) { block("plain", x0, x1, y0, y1, DECKZ, DECKZ + 1.8, lin("#a88460")); for (let x = x0 + 1.2; x < x1; x += 2) for (let y = y0 + 1.2; y < y1; y += 2) tufts.push([x, y, DECKZ + 1.7, 1.25]); }
  for (const [x, y, c] of [[31, 96, "coral"], [31, 105, "teal"], [48, 116, "mustard"], [60, 117, "coral"], [72, 116, "teal"], [84, 117, "mustard"]]) { put("table", M4(x, y, DECKZ)); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.5; block("plain", x + 2.9 * Math.cos(a) - 0.7, x + 2.9 * Math.cos(a) + 0.7, y + 2.9 * Math.sin(a) - 0.7, y + 2.9 * Math.sin(a) + 0.7, DECKZ, DECKZ + 1.5, lin(C[c])); } }
  for (const [x, y, a, b, h] of [[108, 52, 9, 6, 4.4], [122, 52, 9, 6, 4.4], [150, 50, 11, 7, 5], [168, 52, 7, 6, 4], [180, 52, 7, 6, 4], [212, 48, 10, 8, 4.6], [72, 47, 14, 10, 5.2]]) {
    block("plain", x - a / 2 - 0.5, x + a / 2 + 0.5, y - b / 2 - 0.5, y + b / 2 + 0.5, 72.9, 73.5, lin("#a9aaa6")); block("plain", x - a / 2, x + a / 2, y - b / 2, y + b / 2, 73.5, 73 + h, lin("#d5d7d3"));
    const w = wall(x - a / 2, y - b / 2, 1, 0, a); for (let k = 0; k < 4; k++) boxOn("plain", w, 0.6, a - 0.6, 74.1 + k * (h - 1.8) / 4, 74.4 + k * (h - 1.8) / 4, 0, 0.12, lin("#8d918e")); put("fan", M4(x - a / 5, y, 73 + h, 1.7, 0.3, 1.7)); put("fan", M4(x + a / 5, y, 73 + h, 1.7, 0.3, 1.7));
  }

  // ---------- trees, shrubs and tufts ----------
  trees.forEach(([x, y, z, h, street], i) => {
    const H = street ? h - 2 + rnd(i, 81) * 3 : h, R = H * (street ? 0.24 : 0.29); put("trunk", M4(x, y, z, H * 0.018 + 0.12, H * 0.55, H * 0.018 + 0.12));
    // a crown of overlapping balls: a low ring, a smaller high one, and a top
    const low = street ? 5 : 4, n = low + (street ? 4 : 2); for (let k = 0; k < n; k++) { const top = k === n - 1, high = k >= low && !top, a = i + k * (high ? 2.1 : Math.PI * 2 / low), r = top ? 0 : R * (high ? 0.38 : 0.55), q = R * ((street ? 0.58 : 0.62) + 0.14 * rnd(i, k, 82)); put(`leaf${(i + (k & 1)) % 3}`, M4(x + r * Math.cos(a), y + r * Math.sin(a), z + H * (top ? 0.82 : high ? 0.7 : 0.5 + 0.07 * rnd(i, k, 83)), q, q * 0.9, q, a)); }
  });
  shrubs.forEach(([x, y, z, r], i) => { put(`leaf${i % 3}`, M4(x, y, z + r * 0.4, r, r * 0.8, r, i)); });
  tufts.forEach(([x, y, z, r], i) => put(`tuft${i % 3}`, M4(x, y, z, r, r * 1.1, r, i)));

  // ---------- everything into meshes ----------
  for (const [name, B] of Object.entries(bags)) {
    if (!B.p.length) continue; const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    if (mats[name].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(B.t, 2)); if (mats[name].vertexColors) g.setAttribute("color", new THREE.Float32BufferAttribute(B.c, 3));
    g.applyMatrix4(bake); const m = new THREE.Mesh(g, mats[name]); m.name = `casa-${name}`; m.castShadow = name !== "clear"; m.receiveShadow = true; root.add(m);
  }
  const solid = (hex, o = {}) => { const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, metalness: 0, ...o }); return m; };
  // join boxes [x0, x1, y0, y1, z0, z1] into one geometry
  const boxes = (list) => { const p = [], n = []; for (const [x0, x1, y0, y1, z0, z1] of list) { const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2).toNonIndexed(); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); return g; };
  // a window's black frame: two sides, head, sill and meeting rail; origin at the sill's middle, on the pocket's back
  const frame = ({ w, h, rail }) => { const t = 0.3, D = 0.42, a = w / 2; return boxes([[-a, -a + t, 0, h, 0, D], [a - t, a, 0, h, 0, D], [-a + t, a - t, h - t, h, 0, D], [-a + t, a - t, 0, t, 0, D], [-a + t, a - t, h * rail - 0.13, h * rail + 0.13, 0, D - 0.1]]); };
  // a clump of grass or herbs: twelve broad blades leaning out from the middle, full from above
  const clump = (seed) => { const p = [], n = []; for (let i = 0; i < 12; i++) { const a = i * 2.4 + seed, l = 0.45 + 0.55 * rnd(i, seed, 91), h = 1.25 - 0.55 * l + 0.2 * rnd(i, seed, 92), w = 0.24, c = Math.cos(a), s = Math.sin(a); p.push(0.12 * c + w * s, 0, 0.12 * s - w * c, 0.12 * c - w * s, 0, 0.12 * s + w * c, l * c, h, l * s); for (let k = 0; k < 3; k++) n.push(c * 0.35, 0.94, s * 0.35); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); return g; };
  // a leafy ball: an icosphere pushed in and out
  const blob = (seed, detail) => { const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], k = 0.9 + 0.19 * rnd(Math.round(v[0] * 50), Math.round(v[1] * 50), Math.round(v[2] * 50) + seed); p.setXYZ(i, v[0] * k, v[1] * k, v[2] * k); } const nn = p.array.slice(); for (let i = 0; i < p.count; i++) { const l = Math.hypot(nn[i * 3], nn[i * 3 + 1], nn[i * 3 + 2]); for (let k = 0; k < 3; k++) nn[i * 3 + k] /= l; } g.setAttribute("normal", new THREE.Float32BufferAttribute(nn, 3)); return g; };
  const ink = solid("#2b2f31"), leaves = ["#6f9350", "#7fa35a", "#5f8449"].map((c) => solid(c)), herbs = ["#86a458", "#b7a0b2", "#b5ab62"].map((c) => solid(c, { side: THREE.DoubleSide })), steel = solid("#7b8185"), coral = solid(C.coral), gold = solid(C.mustard), wood = solid("#a88460");
  const hoop = boxes([[-0.09, 0.09, 0, 2.8, -1.25, -1.07], [-0.09, 0.09, 0, 2.8, 1.07, 1.25], [-0.09, 0.09, 2.62, 2.8, -1.07, 1.07]]);
  const table = boxes([[-0.18, 0.18, 0, 2.3, -0.18, 0.18], [-1.6, 1.6, 2.3, 2.5, -1.6, 1.6]]), dome = new THREE.SphereGeometry(1, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2);
  const kinds = {
    frameT: [frame(KIND.T), ink], frameS: [frame(KIND.S), ink], post: [boxes([[-0.5, 0.5, 0, 1, -0.5, 0.5]]), ink], hoop: [hoop, steel], table: [table, wood], bench: [boxes([[-0.5, 0.5, 1.3, 1.6, -0.5, 0.5], [-0.42, -0.34, 0, 1.3, -0.4, 0.4], [0.34, 0.42, 0, 1.3, -0.4, 0.4]]), wood],
    pot: [new THREE.CylinderGeometry(1, 0.85, 1, 12).translate(0, 0.5, 0), wood], domeA: [dome, coral], domeB: [dome, gold], fan: [new THREE.CylinderGeometry(1, 1, 1, 14).translate(0, 0.5, 0), steel], trunk: [new THREE.CylinderGeometry(0.7, 1, 1, 6, 1, true).translate(0, 0.5, 0), solid("#6d5a49")],
    leaf0: [blob(1, 1), leaves[0]], leaf1: [blob(2, 1), leaves[1]], leaf2: [blob(3, 1), leaves[2]], tuft0: [clump(4), herbs[0]], tuft1: [clump(5), herbs[1]], tuft2: [clump(6), herbs[2]],
  };
  for (const [kind, list] of Object.entries(many)) {
    const [g, m] = kinds[kind], mesh = new THREE.InstancedMesh(g, m, list.length); m.name ||= `casa-${kind}`; mesh.name = `casa-${kind}`; mesh.castShadow = !kind.startsWith("tuft"); mesh.receiveShadow = true;
    list.forEach((q, i) => mesh.setMatrixAt(i, new THREE.Matrix4().multiplyMatrices(bake, q))); mesh.instanceMatrix.needsUpdate = true; mesh.computeBoundingSphere?.(); root.add(mesh);
  }
  return root;
}
