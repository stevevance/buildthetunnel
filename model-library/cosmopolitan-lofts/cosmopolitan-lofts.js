/*
 * Cosmopolitan Lofts, 1133 S. Wabash Ave., South Loop, Chicago: an eight-story brick loft building from about 1890-1908, now 49 condos,
 * with the one-story parking garage on its north side that belongs to the same condominium. For Chicago Cityscape's Development Map.
 *
 *   import { buildCosmopolitanLofts, COSMOPOLITAN_LOFTS_CENTRE } from "./cosmopolitan-lofts.js";
 *   scene.add(buildCosmopolitanLofts({ THREE, origin: COSMOPOLITAN_LOFTS_CENTRE }));
 *
 * Where the dimensions come from (sources and licenses are in cosmopolitan-lofts.md):
 *   measured   both outlines (OpenStreetMap); the rooftop and the garage roof in plan (Cook County aerials, 2009-2025)
 *   scaled     heights, floors, the Wabash bays, balconies and south windows (two openly licensed photos, 2024 and 2025)
 *   assumed    the east wall, the north wall's window columns, rooftop unit heights, how far the ground floor steps out, aging
 *
 * Replaces OpenStreetMap ways 150720476 (the lofts) and 150720474 (the garage, tagged there with 8 levels, but one story in photos).
 * 18,000 triangles, 9 materials. Not drawn: signs, street trees, the lot to the south.
 * Coordinates are local meters: x east, y up, z south; the sidewalk is y = 0. It needs a browser: the textures are painted on canvases.
 */
export const COSMOPOLITAN_LOFTS_CENTRE = [-87.625369, 41.868247];
export const COSMOPOLITAN_LOFTS_BBOX = [-87.625700, 41.868160, -87.625050, 41.868544];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(COSMOPOLITAN_LOFTS_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - COSMOPOLITAN_LOFTS_CENTRE[1]) * KZ];
}

// OpenStreetMap's outlines, in local meters from the center: the lofts, then the garage
const RINGS = [
  [-25.66, -7.44, -25.48, 0.88, -25.32, 9.19, 26.03, 7.74, 25.94, -8.84, -25.66, -7.44],
  [-26.22, -31.58, -26.05, -22.25, -25.66, -7.44, 25.94, -8.84, 25.17, -32.79, -26.22, -31.58],
];

/** The basemap buildings the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function cosmopolitanLoftsBuildingFootprints(origin = COSMOPOLITAN_LOFTS_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return RINGS.map((r) => r.map((v, i) => v + (i % 2 ? cz : cx)));
}
export const cosmopolitanLoftsSite = cosmopolitanLoftsBuildingFootprints;

/*
 * Building coordinates: u runs along the building (east), w across it (south), from the middle of the lofts. The block is turned
 * 1.58 degrees from east-west.
 */
const TURN = 1.58 * Math.PI / 180, MID = [0.2475, 0.1625], C = Math.cos(TURN), S = Math.sin(TURN);
const U0 = -25.68, U1 = 25.92, W1 = 8.3;                                   // the lofts
const G = { u0: -25.55, u1: 25.6, w0: -32.2, w1: -8.36 };                    // the garage

// ---------- heights, meters above the sidewalk ----------
const ROOF = 30.65, PARAPET = 31.6, PENTHOUSE = 34.4, BASE = 5.35, GROOF = 4.55, GPAR = 5.5;
const sill = (n) => 5.65 + 3.68 * (n - 2), HEAD = 2.45;                      // window sills by floor, 2 to 8
const BAYS = [[-6.8, -3.0], [-1.9, 1.9], [3.0, 6.8]];                      // the three bays of the Wabash front, in w

// ---------- colors ----------
const STONE = 0xab9b8d, CREAM = 0xd2c7ae, GREEN = 0x35544d, GREEN_DK = 0x22393a, PAINT = 0x55534f, PAINT_LT = 0x66635e, LIME = 0xa8a297;
const STUCCO = 0xd9c8b6, METAL = 0xc7cac8, TIMBER = 0xa58a66, RUST = 0xb58468, DARK = 0x24282a, WHITE = 0xffffff;

export function buildCosmopolitanLofts({ THREE, origin = COSMOPOLITAN_LOFTS_CENTRE } = {}) {
  let seed = 1133;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1, a = 1) => "rgba(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + "," + a + ")";
  // soft blotches that wrap round the tile's edges, so no seam shows
  const blotches = (g, w, h, n, r0, r1, colors, a) => {
    for (let i = 0; i < n; i++) {
      const x = rnd() * w, y = rnd() * h, r = r0 + rnd() * (r1 - r0), c = colors[Math.floor(rnd() * colors.length)];
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        q.addColorStop(0, rgb(c, 1, a)); q.addColorStop(1, rgb(c, 1, 0)); g.fillStyle = q; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  };
  const bricks = (mortar, colors, spread, stain) => paint(1024, 1024, (g, w, h) => {
    g.fillStyle = rgb(mortar); g.fillRect(0, 0, w, h);
    const rows = 88, cols = 28, bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = (c + (r % 2) / 2) * bw, k = 1 - spread / 2 + rnd() * spread;
      g.fillStyle = rgb(colors[Math.floor(rnd() * colors.length)], k);
      g.fillRect(x + 1, r * bh + 1, bw - 2, bh - 2); if (x + bw > w) g.fillRect(x - w + 1, r * bh + 1, bw - 2, bh - 2);
    }
    blotches(g, w, h, 34, 60, 240, stain, 0.13);
  });
  const speckle = (g, w, h, base, n, spread) => {
    g.fillStyle = rgb(base); g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { g.fillStyle = rgb(base, 1 - spread / 2 + rnd() * spread, 0.5); g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); }
  };
  const pane = (g, x, y, w, h) => {                                        // one light of glass: sky above, a dim room below, maybe a blind
    const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, "#8d9ca4"); q.addColorStop(0.5, "#5f6d75"); q.addColorStop(1, "#3c464c");
    g.fillStyle = q; g.fillRect(x, y, w, h);
  };
  const TEX = {
    // [texture, meters across, meters up]; null: the picture is stretched over each piece
    face: [bricks([150, 122, 92], [[190, 158, 120], [181, 148, 111], [198, 167, 129], [172, 139, 104], [186, 153, 114]], 0.12, [[128, 100, 74], [214, 186, 150]]), 6, 6],
    common: [bricks([172, 146, 116], [[194, 160, 126], [184, 149, 116], [204, 172, 138], [174, 139, 107], [197, 153, 122], [210, 182, 149]], 0.14, [[140, 108, 82], [222, 196, 162], [178, 128, 100]]), 7, 7],
    plain: [paint(256, 256, (g, w, h) => speckle(g, w, h, [246, 246, 246], 5000, 0.14)), 2, 2],
    // the raised crosses on the panels between the floors
    lattice: [paint(256, 160, (g, w, h) => {
      speckle(g, w, h, [150, 134, 121], 1800, 0.16); g.lineCap = "round";
      const X = (dx, dy, c, lw) => { g.strokeStyle = c; g.lineWidth = lw; for (const x of [28, 128]) { g.beginPath(); g.moveTo(x + dx, 44 + dy); g.lineTo(x + 100 + dx, 116 + dy); g.moveTo(x + 100 + dx, 44 + dy); g.lineTo(x + dx, 116 + dy); g.stroke(); } g.strokeRect(20 + dx, 34 + dy, 216, 92); };
      X(3, 4, "#6d5d52", 12); X(0, 0, "#b3a294", 9);
    }), null, null],
    glass: [paint(256, 256, (g, w, h) => { pane(g, 0, 0, w, h); blotches(g, w, h, 10, 30, 90, [[196, 208, 212], [44, 52, 58]], 0.3); }), null, null],
    // a green double-hung window
    sash: [paint(128, 256, (g, w, h) => {
      g.fillStyle = "#3b5a53"; g.fillRect(0, 0, w, h); pane(g, 13, 12, w - 26, 108); pane(g, 13, 132, w - 26, 110);
      g.fillStyle = "rgba(216,216,206,.55)"; g.fillRect(13, 12, w - 26, 62);
    }), null, null],
    // a pair of glazed doors to a balcony, with a light over them
    doors: [paint(256, 384, (g, w, h) => {
      g.fillStyle = "#2f4a46"; g.fillRect(0, 0, w, h); for (const x of [14, 134]) { pane(g, x, 12, 108, 76); pane(g, x, 100, 108, 268); }
    }), null, null],
    roof: [paint(1024, 512, (g, w, h) => {
      speckle(g, w, h, [220, 221, 219], 9000, 0.08); blotches(g, w, h, 26, 40, 170, [[184, 187, 188], [240, 241, 240], [170, 168, 160]], 0.25);
      g.strokeStyle = "rgba(150,156,160,.5)"; g.lineWidth = 2; for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(96,92,84," + (0.1 + rnd() * 0.25) + ")"; g.fillRect(rnd() * w, rnd() * h, 4 + rnd() * 26, 2 + rnd() * 7); }
    }), 26, 13],
    boards: [paint(256, 256, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = rgb([226, 220, 210], 0.86 + rnd() * 0.2); g.fillRect(0, i * 16, w, 16); g.fillStyle = "rgba(50,40,30,.7)"; g.fillRect(0, i * 16, w, 2); } }), 2.2, 2.2],
  };
  const ROUGH = { glass: 0.55, sash: 0.6, doors: 0.6 };

  // ======== geometry: one buffer a material, in building coordinates ========
  const buf = {}, col = new THREE.Color();
  const [ox, oz] = centreAt(origin);
  const world = (u, w) => [MID[0] + u * C + w * S + ox, MID[1] - u * S + w * C + oz];
  /* A flat polygon as a fan. pts are [u, y, w], counterclockwise from outside; uv follows the points. */
  const poly = (key, pts, uv, color = WHITE) => {
    const b = buf[key] ??= { p: [], n: [], u: [], c: [] }, P = pts.map(([u, y, w]) => { const [x, z] = world(u, w); return [x, y, z]; });
    let n = [0, 0, 0];
    P.forEach((p, i) => { const q = P[(i + 1) % P.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); });
    const L = Math.hypot(...n) || 1; n = n.map((v) => v / L); col.setHex(color);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { b.p.push(...P[j]); b.n.push(...n); b.u.push(...uv[j]); b.c.push(col.r, col.g, col.b); }
  };
  // the four walls' frames: a runs to the right seen from outside, d outward
  const F = {
    west: (a, y, d) => [U0 - d, y, a], south: (a, y, d) => [a, y, W1 + d], east: (a, y, d) => [U1 + d, y, -a], north: (a, y, d) => [-a, y, -W1 - d],
    gwest: (a, y, d) => [G.u0 - d, y, a], geast: (a, y, d) => [G.u1 + d, y, -a], gnorth: (a, y, d) => [-a, y, G.w0 - d], gsouth: (a, y, d) => [a, y, G.w1 + d],
  };
  const uvOf = (key, a0, a1, y0, y1) => { const [, mx, my] = TEX[key]; return mx ? [[a0 / mx, y0 / my], [a1 / mx, y0 / my], [a1 / mx, y1 / my], [a0 / mx, y1 / my]] : [[0, 0], [1, 0], [1, 1], [0, 1]]; };
  const panel = (f, key, a0, a1, y0, y1, d, color) => poly(key, [f(a0, y0, d), f(a1, y0, d), f(a1, y1, d), f(a0, y1, d)], uvOf(key, a0, a1, y0, y1), color);
  /* A box standing on a wall, between distances d0 (inside, not drawn) and d1 (outside). */
  const block = (f, key, a0, a1, y0, y1, d0, d1, color) => {
    panel(f, key, a0, a1, y0, y1, d1, color);
    poly(key, [f(a0, y1, d1), f(a1, y1, d1), f(a1, y1, d0), f(a0, y1, d0)], uvOf(key, a0, a1, 0, d1 - d0), color);
    poly(key, [f(a0, y0, d0), f(a1, y0, d0), f(a1, y0, d1), f(a0, y0, d1)], uvOf(key, a0, a1, 0, d1 - d0), color);
    poly(key, [f(a0, y0, d0), f(a0, y0, d1), f(a0, y1, d1), f(a0, y1, d0)], uvOf(key, 0, d1 - d0, y0, y1), color);
    poly(key, [f(a1, y0, d1), f(a1, y0, d0), f(a1, y1, d0), f(a1, y1, d1)], uvOf(key, 0, d1 - d0, y0, y1), color);
  };
  /* A freestanding box: u0-u1, w0-w1, y0-y1, with no bottom. The top may have its own material and color. */
  const box = (key, u0, u1, w0, w1, y0, y1, color, topKey = key, topColor = color) => {
    const f = { s: (a, y) => [a, y, w1], n: (a, y) => [-a, y, w0], e: (a, y) => [u1, y, -a], w: (a, y) => [u0, y, a] };
    panel(f.s, key, u0, u1, y0, y1, 0, color); panel(f.n, key, -u1, -u0, y0, y1, 0, color); panel(f.e, key, -w1, -w0, y0, y1, 0, color); panel(f.w, key, w0, w1, y0, y1, 0, color);
    poly(topKey, [[u0, y1, w1], [u1, y1, w1], [u1, y1, w0], [u0, y1, w0]], uvOf(topKey, u0, u1, -w1, -w0), topColor);
  };
  /* A wall with rectangular openings [a0, a1, y0, y1, depth], each with its four reveals. */
  const wall = (f, key, a0, a1, y0, y1, open, color, reveal = color) => {
    const as = [...new Set([a0, a1, ...open.flatMap((o) => [o[0], o[1]])])].sort((p, q) => p - q), ys = [...new Set([y0, y1, ...open.flatMap((o) => [o[2], o[3]])])].sort((p, q) => p - q);
    for (let j = 0; j < ys.length - 1; j++) {
      const m = (ys[j] + ys[j + 1]) / 2; let from = null;
      for (let i = 0; i < as.length; i++) {
        const mid = (as[i] + as[i + 1]) / 2, solid = i < as.length - 1 && !open.some((o) => mid > o[0] && mid < o[1] && m > o[2] && m < o[3]);
        if (solid && from === null) from = as[i];
        if (!solid && from !== null) { panel(f, key, from, as[i], ys[j], ys[j + 1], 0, color); from = null; }
      }
    }
    for (const [p, q, r, s, d] of open) {
      const D = -d;
      poly(key, [f(p, r, 0), f(p, r, D), f(p, s, D), f(p, s, 0)], uvOf(key, 0, d, r, s), reveal); poly(key, [f(q, r, D), f(q, r, 0), f(q, s, 0), f(q, s, D)], uvOf(key, 0, d, r, s), reveal);
      poly(key, [f(p, r, 0), f(q, r, 0), f(q, r, D), f(p, r, D)], uvOf(key, p, q, 0, d), reveal); poly(key, [f(p, s, D), f(q, s, D), f(q, s, 0), f(p, s, 0)], uvOf(key, p, q, 0, d), reveal);
    }
  };
  /* A green steel balcony: a deck on channels, corner and middle posts, thin pickets and a top rail. */
  const balcony = (f, a0, a1, y, depth = 1.4) => {
    block(f, "boards", a0, a1, y - 0.2, y, 0, depth, GREEN);
    const top = y + 1.05, t = 0.035;
    block(f, "plain", a0, a1, top - 0.05, top, depth - 0.06, depth, GREEN_DK);
    for (const a of [a0, a1 - 0.05]) block(f, "plain", a, a + 0.05, top - 0.05, top, 0, depth - 0.07, GREEN_DK);
    const bar = (a, d, k) => { panel(f, "plain", a, a + k, y, top - 0.05, d, GREEN_DK); poly("plain", [f(a + k, y, d - k), f(a, y, d - k), f(a, top - 0.05, d - k), f(a + k, top - 0.05, d - k)], uvOf("plain", 0, k, 0, 1), GREEN_DK); poly("plain", [f(a, y, d - k), f(a, y, d), f(a, top - 0.05, d), f(a, top - 0.05, d - k)], uvOf("plain", 0, k, 0, 1), GREEN_DK); poly("plain", [f(a + k, y, d), f(a + k, y, d - k), f(a + k, top - 0.05, d - k), f(a + k, top - 0.05, d)], uvOf("plain", 0, k, 0, 1), GREEN_DK); };
    const n = Math.round((a1 - a0) / 0.24); for (let i = 0; i <= n; i++) bar(a0 + (a1 - a0 - t) * i / n, depth - 0.01, i === 0 || i === n ? 0.05 : t * 0.8);
    for (const a of [a0 + 0.005, a1 - 0.045]) for (let d = 0.25; d < depth - 0.15; d += 0.27) bar(a, d, t * 0.8);
  };
  const disc = (u, w, y, r, color, seg = 12) => { const p = [], v = []; for (let i = 0; i < seg; i++) { const a = -i / seg * 2 * Math.PI; p.push([u + Math.cos(a) * r, y, w + Math.sin(a) * r]); v.push([Math.cos(a) / 2, Math.sin(a) / 2]); } poly("plain", p, v, color); };

  // ======== the lofts: south, north and east walls ========
  const col10 = [...Array(10)].map((_, i) => -18.6 + 4.2 * i);              // the south wall's ten columns, 4.2 m apart
  const RED = 30.55;                                                        // rebuilt redder brick above this
  {
    const open = [], w = 1.36;
    for (let n = 2; n <= 8; n++) for (const i of [0, 1, 2, 7, 8, 9]) if (i < 3 || n >= (i === 7 ? 6 : 8)) open.push([col10[i] - w / 2, col10[i] + w / 2, sill(n), sill(n) + HEAD, 0.2]);
    wall(F.south, "common", U0, U1, 0, RED, open, 0xf0e8de);
    for (const [a, b, y0, y1] of open) { panel(F.south, "sash", a, b, y0, y1, -0.2, WHITE); block(F.south, "plain", a - 0.08, b + 0.08, y0 - 0.14, y0, 0, 0.07, LIME); }
    // windows bricked up long ago, in paler brick, and the ones lost from the east columns
    for (let n = 3; n <= 8; n++) for (const i of [3, 4, 5, 6]) panel(F.south, "common", col10[i] - 0.75, col10[i] + 0.75, sill(n), sill(n) + 2.6, 0.05, n % 2 === i % 2 ? 0xffffff : 0xfffaf0);
    panel(F.south, "common", U0, U1, RED, PARAPET, 0, 0xcfa594);
    for (const y of [19.85, 12.4]) block(F.south, "plain", U0 + 0.02, 14, y, y + 0.09, 0, 0.05, 0x9b6a4b);
    for (const a of [-12.7, 12, 20.8]) block(F.south, "common", a - 0.25, a + 0.25, RED - 0.6, PARAPET + 0.25, 0, 0.09, 0xcba08c);
  }
  // the north wall over the garage: balconies in five stacks, from the aerials, with decks on the garage roof under them
  const stacks = [[-24.7, -20.9], [-7.5, -3.7], [0.1, 3.9], [6.3, 10.1], [21.4, 25.0]];
  {
    const open = [];
    for (let n = 2; n <= 8; n++) {
      for (const [a, b] of stacks) open.push([-(a + b) / 2 - 1, -(a + b) / 2 + 1, sill(n) - 0.72, sill(n) + HEAD, 0.2, 1]);
      for (const u of [-18.4, -14.6, -10.8, -1.9, 13.2, 17.2]) open.push([-u - 0.55, -u + 0.55, sill(n), sill(n) + HEAD, 0.2, 0]);
    }
    wall(F.north, "common", -U1, -U0, 0, RED, open, 0xf3e2d0); panel(F.north, "common", -U1, -U0, RED, PARAPET, 0, 0xc99a80);
    for (const [a, b, y0, y1, , door] of open) { panel(F.north, door ? "doors" : "sash", a, b, y0, y1, -0.2, WHITE); if (!door) block(F.north, "plain", a - 0.06, b + 0.06, y0 - 0.12, y0, 0, 0.07, LIME); }
    for (let n = 3; n <= 8; n++) for (const [a, b] of stacks) balcony(F.north, -b, -a, sill(n) - 0.75, 1.5);
  }
  {
    const open = [];                                                        // the alley wall: assumed
    for (let n = 2; n <= 8; n++) for (const a of [-5.4, 0, 5.4]) open.push([a - 1.45, a + 1.45, sill(n), sill(n) + HEAD, 0.2]);
    const dock = [-6.4, -3.4, 0.05, 3.3, 0.25];
    wall(F.east, "common", -W1, W1, 0, PARAPET, [...open, dock], 0xeedbc8);
    for (const [a, b, y0, y1] of open) { for (const k of [0, 1]) panel(F.east, "sash", a + k * 1.45, a + 1.45 + k * 1.45, y0, y1, -0.2, WHITE); block(F.east, "plain", a - 0.08, b + 0.08, y0 - 0.14, y0, 0, 0.07, LIME); }
    panel(F.east, "boards", dock[0], dock[1], dock[2], dock[3], -0.25, 0x6b6e6c);
  }

  // ======== the Wabash front ========
  {
    const TOP7 = sill(7) + HEAD, f = F.west;
    // three full-height bays between brick piers, then the top floor's one wide opening
    wall(f, "face", -W1, W1, 0, 27.3, BAYS.map(([a, b]) => [a, b, 5.65, TOP7, 0.35]), WHITE);
    wall(f, "plain", -W1, W1, 27.3, PARAPET, [[-6.8, 6.8, 27.85, 30.3, 0.35]], 0xa98f7f, CREAM);
    const lights = (a, b, y, h, d) => {                                     // three lights, each with two bars, in green steel
      const k = (b - a) / 3; panel(f, "glass", a, b, y, y + h, d, WHITE);
      for (let i = 0; i < 4; i++) block(f, "plain", i ? a + k * i - 0.05 : a, i < 3 ? a + k * i + 0.05 : b, y, y + h, d, d + 0.1, GREEN);
      for (const v of [0, 0.36, 0.7]) block(f, "plain", a + 0.05, b - 0.05, y + h * v, y + h * v + 0.07, d, d + 0.07, GREEN);
      block(f, "plain", a + 0.05, b - 0.05, y + h - 0.1, y + h, d, d + 0.08, GREEN);
    };
    for (let n = 2; n <= 7; n++) for (const [a, b] of BAYS) {
      lights(a, b, sill(n), HEAD, -0.35);
      if (n < 7) {                                                          // the panel up to the next floor: crosses, a ledge and a sill
        const y0 = sill(n) + HEAD, y1 = sill(n + 1), k = (b - a) / 3;
        block(f, "plain", a, b, y0, y1, -0.35, -0.12, STONE);
        for (let i = 0; i < 3; i++) panel(f, "lattice", a + k * i + 0.05, a + k * (i + 1) - 0.05, y0 + 0.24, y1 - 0.3, -0.06, WHITE);
        block(f, "plain", a, b, y1 - 0.2, y1 - 0.02, -0.12, 0.08, STONE); block(f, "plain", a, b, y0 + 0.02, y0 + 0.16, -0.12, 0.0, 0x8b7c70);
      }
    }
    block(f, "plain", -W1 + 0.02, W1 - 0.02, TOP7 + 0.12, 27.05, 0, 0.06, 0xa98f7f);
    // the cornice under the top floor, on small blocks
    block(f, "plain", -W1 - 0.12, W1 + 0.12, 27.35, 27.65, 0, 0.42, 0xb59f8e); for (let a = -W1 + 0.1; a < W1 - 0.2; a += 0.5) block(f, "plain", a, a + 0.22, 27.13, 27.35, 0.06, 0.3, 0x9a8474);
    // the top floor: a cream frame, slim green piers between three groups
    for (const [a, b] of [[-6.8, -2.6], [-2.1, 2.1], [2.6, 6.8]]) lights(a, b, 27.85, 2.45, -0.35);
    for (const a of [-2.6, 2.1]) block(f, "plain", a, a + 0.5, 27.85, 30.3, -0.35, -0.1, 0xb7bba9);
    block(f, "plain", -7.0, 7.0, 30.3, 30.5, 0, 0.08, CREAM); for (const a of [-7.0, 6.8]) block(f, "plain", a, a + 0.2, 27.7, 30.3, 0, 0.08, CREAM);
    for (const a of [-5, -1.7, 1.7, 5]) block(f, "plain", a - 0.12, a + 0.12, 30.85, 31.05, 0, 0.1, DARK);
    for (let n = 3; n <= 8; n++) balcony(f, 2.75, 7.05, sill(n) - 0.12, 1.4);

    // the painted ground floor, a step in front of the brick: three doorways, the middle one arched
    const g = (a, y, d) => f(a, y, d + 0.6), E = W1 - 0.06, N0 = W1 + 0.04, R = 0.95, SP = 2.75;
    const doors = [[-6.5, -5.1, 0.05, 3.15, 0.5], [-R, R, 0.05, SP + R, 0.5], [5.2, 6.6, 0.05, 3.0, 0.5]];
    wall(g, "plain", -N0, E, 0, BASE, doors, PAINT);
    for (const [a, b, y0, y1] of doors) { panel(g, "doors", a, b, y0, y1, -0.5, 0xb4b8b4); }
    for (const e of [-1, 1]) {                                              // the arch's corners, and its pale ring
      const p = [], q = []; for (let i = 0; i <= 8; i++) { const t = Math.PI / 2 * i / 8; p.push([e * Math.cos(t) * R, SP + Math.sin(t) * R]); q.push([e * Math.cos(t) * (R + 0.28), SP + Math.sin(t) * (R + 0.28)]); }
      for (let i = 0; i < 8; i++) {
        const tri = e > 0 ? [[e * R, SP + R], p[i + 1], p[i]] : [[e * R, SP + R], p[i], p[i + 1]]; poly("plain", tri.map(([a, y]) => g(a, y, 0)), tri, PAINT);
        const s = e > 0 ? [p[i], q[i], q[i + 1], p[i + 1]] : [p[i + 1], q[i + 1], q[i], p[i]]; poly("plain", s.map(([a, y]) => g(a, y, 0.06)), s, LIME);
      }
      block(g, "plain", e > 0 ? R : -R - 0.28, e > 0 ? R + 0.28 : -R, 1.6, SP, 0, 0.06, LIME);
    }
    for (const [a, b, , y1] of [doors[0], doors[2]]) { block(g, "plain", a - 0.42, a, 1.6, y1, 0, 0.07, LIME); block(g, "plain", b, b + 0.42, 1.6, y1, 0, 0.07, LIME); block(g, "plain", a - 0.42, b + 0.42, y1, y1 + 0.42, 0, 0.07, LIME); }
    // low stone walls beside the doors
    for (const [a, b] of [[-8.1, -6.55], [-5.05, -1.35], [1.35, 5.15], [6.65, 8.1]]) { block(g, "plain", a, b, 0, 1.5, 0, 0.28, LIME); block(g, "plain", a - 0.04, b + 0.04, 1.5, 1.6, 0, 0.33, 0xbab3a6); }
    for (const e of [-N0, E]) poly("plain", e < 0 ? [g(e, 0, -0.6), g(e, 0, 0), g(e, BASE, 0), g(e, BASE, -0.6)] : [g(e, 0, 0), g(e, 0, -0.6), g(e, BASE, -0.6), g(e, BASE, 0)], uvOf("plain", 0, 0.6, 0, BASE), PAINT);
    block(f, "plain", -W1 + 0.03, W1 - 0.03, BASE, 5.6, 0, 0.78, CREAM);
    for (const [a, b] of [[-8.27, -6.83], [-2.97, -1.93], [1.93, 2.97], [6.83, 8.27]]) block(f, "plain", a, b, 5.6, 6.5, 0, 0.1, CREAM);
  }

  // ======== the lofts' roof ========
  {
    const T = 0.35, i = [U0 + T, U1 - T, -W1 + T, W1 - T];
    poly("roof", [[i[0], ROOF, i[3]], [i[1], ROOF, i[3]], [i[1], ROOF, i[2]], [i[0], ROOF, i[2]]], uvOf("roof", i[0], i[1], -i[3], -i[2]));
    // the parapet: inner faces, then coping, stone on Wabash and clay tile elsewhere
    const inn = 0xcfcac0;
    poly("plain", [[i[1], ROOF, i[3]], [i[0], ROOF, i[3]], [i[0], PARAPET, i[3]], [i[1], PARAPET, i[3]]], uvOf("plain", 0, 51, 0, 1), inn); poly("plain", [[i[0], ROOF, i[2]], [i[1], ROOF, i[2]], [i[1], PARAPET, i[2]], [i[0], PARAPET, i[2]]], uvOf("plain", 0, 51, 0, 1), inn);
    poly("plain", [[i[0], ROOF, i[3]], [i[0], ROOF, i[2]], [i[0], PARAPET, i[2]], [i[0], PARAPET, i[3]]], uvOf("plain", 0, 16, 0, 1), inn); poly("plain", [[i[1], ROOF, i[2]], [i[1], ROOF, i[3]], [i[1], PARAPET, i[3]], [i[1], PARAPET, i[2]]], uvOf("plain", 0, 16, 0, 1), inn);
    box("plain", U0 - 0.06, U0 + T + 0.05, -W1 - 0.05, W1 + 0.05, PARAPET, PARAPET + 0.12, 0xaea295);
    box("plain", U0 + T + 0.05, U1 - T - 0.05, W1 - T - 0.05, W1 + 0.05, PARAPET, PARAPET + 0.1, RUST); box("plain", U0 + T + 0.05, U1 - T - 0.05, -W1 - 0.05, -W1 + T + 0.05, PARAPET, PARAPET + 0.1, RUST);
    box("plain", U1 - T - 0.05, U1 + 0.05, -W1 - 0.05, W1 + 0.05, PARAPET, PARAPET + 0.12, 0xb98261);
    // the stucco penthouse at the south edge, its lower east end, and the elevator machine room beside it
    box("plain", -6.2, 8.0, 5.1, 7.9, ROOF, PENTHOUSE, STUCCO, "roof", 0xe4e2dc); box("plain", -6.28, 8.08, 5.02, 7.98, PENTHOUSE, PENTHOUSE + 0.14, 0xb9b4a8, "roof", 0xd8d6d0);
    box("plain", 8.0, 9.9, 5.5, 7.6, ROOF, ROOF + 1.9, 0x8f938f); disc(8.9, 6.5, ROOF + 1.95, 0.6, DARK);
    box("plain", -0.9, 1.7, 1.9, 3.3, ROOF, ROOF + 2.3, METAL, "plain", 0xe6e7e4); box("plain", 0.5, 1.4, 3.3, 5.1, ROOF + 0.5, ROOF + 1.2, 0xb4b8b6); box("plain", -3.2, 0.2, 4.0, 4.5, ROOF + 0.4, ROOF + 0.95, 0xa3a8a7);
    // the northeast corner: a screened pair of cooling units, the stair house, and a room with a dark roof
    for (const [a, b, c, d] of [[16.9, 21.6, -7.9, -7.75], [16.9, 21.6, -5.35, -5.2], [16.9, 17.05, -7.75, -5.35], [21.45, 21.6, -7.75, -5.35]]) box("plain", a, b, c, d, ROOF, ROOF + 2.0, 0x9fb0a8);
    for (const u of [18.4, 20.1]) { box("plain", u - 0.65, u + 0.65, -7.2, -5.9, ROOF, ROOF + 1.4, 0xb8bcb9); disc(u, -6.55, ROOF + 1.46, 0.5, DARK); }
    box("face", 21.9, 25.5, -7.9, -5.6, ROOF, ROOF + 3.0, 0xe8dccb, "roof", WHITE); box("plain", 21.9, 25.5, -5.6, -1.7, ROOF, ROOF + 2.7, 0x7d9089, "roof", 0xa7a197);
    panel((a, y, d) => [21.9 - d, y, a], "doors", -4.4, -2.9, ROOF + 0.1, ROOF + 2.2, 0.05, WHITE); panel((a, y, d) => [a, y, -1.7 + d], "doors", 22.6, 24.8, ROOF + 0.2, ROOF + 2.3, 0.05, WHITE);
    // the roof deck beside it, with a rail, planters and a table
    box("boards", 17.4, 21.8, -5.0, 0.4, ROOF, ROOF + 0.22, 0xc4aa84); box("boards", 21.8, 25.4, -1.6, 0.4, ROOF, ROOF + 0.22, 0xc4aa84);
    for (const [a, b, c, d] of [[17.4, 25.4, 0.32, 0.38], [17.42, 17.48, -5.0, 0.32]]) for (const y of [0.6, 0.9, 1.2]) box("plain", a, b, c, d, ROOF + y, ROOF + y + 0.05, GREEN_DK);
    for (let u = 17.5; u < 25.5; u += 1.55) box("plain", u, u + 0.07, 0.27, 0.31, ROOF + 0.22, ROOF + 1.25, GREEN_DK); for (let w = -4.6; w < 0; w += 1.5) box("plain", 17.5, 17.56, w, w + 0.07, ROOF + 0.22, ROOF + 1.25, GREEN_DK);
    for (const [u, w] of [[18, -4.4], [18, -0.3], [20.3, -0.3], [23.4, -0.3]]) { box("plain", u - 0.1, u + 0.9, w - 0.3, w + 0.2, ROOF + 0.22, ROOF + 0.72, 0x77604a); box("plain", u - 0.03, u + 0.83, w - 0.23, w + 0.13, ROOF + 0.72, ROOF + 1.12, 0x637a4a); }
    box("plain", 19.4, 20.8, -2.8, -1.9, ROOF + 0.85, ROOF + 0.92, 0x8d7d66); box("plain", 19.95, 20.25, -2.5, -2.2, ROOF + 0.22, ROOF + 0.85, 0x5d5348);
    // rows of condensers, where the aerials show them: [first u, first w, count, step in u, step in w]
    for (const [u, w, n, du, dw] of [[-14.2, 0.9, 6, 0.92, 0], [-10.2, 2.3, 6, 0.92, 0], [-4.9, 2.5, 4, 0.92, 0], [-17.6, -0.4, 6, 0, 0.9], [8.9, 1.7, 5, 0.92, 0], [13.7, -1.6, 6, 0, 0.9], [16.2, 1.0, 5, 0, 0.9]]) {
      for (let k = 0; k < n; k++) { const a = u + du * k, b = w + dw * k, h = 0.72 + 0.14 * rnd(); box("plain", a - 0.36, a + 0.36, b - 0.36, b + 0.36, ROOF + 0.12, ROOF + h, k % 3 ? 0x8d938f : 0xa4a8a3); disc(a, b, ROOF + h + 0.06, 0.27, DARK, 10); }
      box("plain", u - 0.5, u + du * (n - 1) + 0.5, w - 0.5, w + dw * (n - 1) + 0.5, ROOF, ROOF + 0.12, 0x6f6a60);
    }
    // a hatch, flat curbs and pipe vents
    box("plain", 16.4, 18.6, 3.3, 6.4, ROOF, ROOF + 0.16, 0xb9bdba); box("plain", -17.4, -16.3, -7.2, -4.6, ROOF, ROOF + 0.3, 0xc3c6c3); box("plain", 12.4, 12.9, -6.6, -4.4, ROOF, ROOF + 0.3, 0xc3c6c3);
    for (const [u, w] of [[-21, -3], [-19.3, 1.8], [-8.6, -3.2], [-7, 6.2], [2.8, -1.6], [6, -4.8], [9.6, -3.6], [11.3, 6.2], [-13, 5.6], [22, 5.4]]) box("plain", u - 0.12, u + 0.12, w - 0.12, w + 0.12, ROOF, ROOF + 0.55, 0x5d615f);
  }

  // ======== the garage ========
  {
    const f = F.gwest, PAN = [[-31.4, -26.6], [-15.7, -9.9]], REC = [-25.6, -17.0], N = [G.w0, G.w1];
    wall(f, "plain", N[0], N[1], 0, 5.0, [...PAN.map(([a, b]) => [a, b, 0.4, 4.15, 0.14]), [REC[0], REC[1], 0.05, 4.25, 1.1]], PAINT);
    // the blind arches in the side panels
    for (const [k, [a, b]] of PAN.entries()) {
      panel(f, "plain", a, b, 0.4, 4.15, -0.14, PAINT_LT);
      const m = k ? -13.0 : -29.0, r = 1.35, s = 2.35;
      for (const e of [-1, 1]) block(f, "plain", e < 0 ? m - r - 0.22 : m + r, e < 0 ? m - r : m + r + 0.22, 0.4, s, -0.14, -0.05, PAINT);
      for (let i = 0; i < 16; i++) { const p = (t, q) => f(m + Math.cos(t) * q, s + Math.sin(t) * q, -0.05), t0 = Math.PI * i / 16, t1 = Math.PI * (i + 1) / 16; poly("plain", [p(t0, r), p(t0, r + 0.22), p(t1, r + 0.22), p(t1, r)], [[0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1]], PAINT); }
    }
    // the drive's recess, with the overhead door
    panel(f, "plain", REC[0], REC[1], 0.05, 4.25, -1.1, 0x4a4845); const dg = [-24.7, -22.0];
    panel(f, "boards", dg[0], dg[1], 0.05, 2.9, -1.02, 0x5c5a56);
    block(f, "plain", dg[0] - 0.45, dg[0], 0.05, 3.4, -1.1, -0.95, 0x7d7a74); block(f, "plain", dg[1], dg[1] + 0.45, 0.05, 3.4, -1.1, -0.95, 0x7d7a74); block(f, "plain", dg[0], dg[1], 2.9, 3.4, -1.1, -0.95, 0x7d7a74);
    for (const a of [REC[0] - 0.42, REC[1]]) block(f, "plain", a, a + 0.42, 0, 4.4, 0, 0.07, PAINT_LT);
    // the cornice, and the raised middle with its curved shoulders
    const A = -26.0, B = -16.4, HI = 6.55, r = 0.9, D = 0.35;
    const line = [[N[0], GPAR], [A - r, GPAR]]; for (let i = 1; i <= 6; i++) { const t = Math.PI / 2 * i / 6; line.push([A - r * Math.cos(t), GPAR + (HI - GPAR) * Math.sin(t)]); } for (let i = 6; i >= 1; i--) { const t = Math.PI / 2 * i / 6; line.push([B + r * Math.cos(t), GPAR + (HI - GPAR) * Math.sin(t)]); } line.push([B + r, GPAR], [N[1], GPAR]);
    for (let i = 0; i < line.length - 1; i++) {
      const [a, y0] = line[i], [b, y1] = line[i + 1]; if (b - a < 1e-6) continue;
      const q = (c, y, d) => f(c, y, d), uv = [[a / 2, 0], [b / 2, 0], [b / 2, 0.5], [a / 2, 0.5]];
      poly("plain", [q(a, 5.0, 0), q(b, 5.0, 0), q(b, y1 - 0.3, 0), q(a, y0 - 0.3, 0)], uv, PAINT);            // the wall under the molding
      poly("plain", [q(b, 4.6, -D), q(a, 4.6, -D), q(a, y0, -D), q(b, y1, -D)], uv, 0x8a877f);                  // the parapet's back
      poly("plain", [q(a, y0 - 0.3, 0.16), q(b, y1 - 0.3, 0.16), q(b, y1, 0.16), q(a, y0, 0.16)], uv, CREAM);     // the molding's face, top and underside
      poly("plain", [q(a, y0, 0.16), q(b, y1, 0.16), q(b, y1, -D), q(a, y0, -D)], uv, CREAM); poly("plain", [q(a, y0 - 0.3, 0), q(b, y1 - 0.3, 0), q(b, y1 - 0.3, 0.16), q(a, y0 - 0.3, 0.16)], uv, 0x9c937f);
    }
    // the alley, north and south walls, and their copings
    const gd = [12, 16.8, 0.05, 3.6, 0.3]; wall(F.geast, "common", -G.w1, -G.w0, 0, GPAR, [gd], 0xdcc7b2); panel(F.geast, "boards", gd[0], gd[1], gd[2], gd[3], -0.3, 0x6b6e6c);
    panel(F.gnorth, "common", -G.u1, -G.u0, 0, GPAR, 0, 0xdcc7b2); panel(F.gsouth, "common", G.u0, G.u1, 0, GROOF + 0.25, 0, 0xdcc7b2);
    const u0 = G.u0 + D, u1 = G.u1 - 0.3, w0 = G.w0 + 0.3, w1 = G.w1;
    poly("plain", [[u0, 4.4, w0], [u1, 4.4, w0], [u1, GPAR, w0], [u0, GPAR, w0]], uvOf("plain", 0, 50, 0, 1), 0xbdbab2); poly("plain", [[u1, 4.4, w0], [u1, 4.4, w1], [u1, GPAR, w1], [u1, GPAR, w0]], uvOf("plain", 0, 24, 0, 1), 0xbdbab2);
    box("plain", u0, G.u1 + 0.05, G.w0 - 0.03, w0 + 0.05, GPAR, GPAR + 0.1, 0xb9b2a4); box("plain", u1 - 0.05, G.u1 + 0.05, w0 + 0.05, w1 - 0.02, GPAR, GPAR + 0.1, 0xb98261);
    // the roof rises gently on all sides to the long, low monitor in the middle
    const m = [-14.1, 15.0, -23.75, -19.3], e = GROOF, t = 5.05, P = [[u0, e, w1], [u1, e, w1], [u1, e, w0], [u0, e, w0]], Q = [[m[0], t, m[3]], [m[1], t, m[3]], [m[1], t, m[2]], [m[0], t, m[2]]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, pts = [P[i], P[j], Q[j], Q[i]]; poly("roof", pts, pts.map(([u, , w]) => [u / 26, -w / 13]), [0xf4f4f2, 0xdfe0de, 0xf4f4f2, 0xeceded][i]); }
    box("plain", ...m, t - 0.1, t + 0.55, 0xc9cbc7, "roof", WHITE); box("plain", m[0] - 0.1, m[1] + 0.1, m[2] - 0.1, m[3] + 0.1, t + 0.55, t + 0.62, 0xaaaeac, "roof", WHITE);
    for (const [u, w] of [[-11.8, -25.0], [-11.4, -18.0], [12.8, -18.1], [18.6, -29.9]]) { box("plain", u - 0.6, u + 0.6, w - 0.5, w + 0.5, 4.5, 5.7, 0xc2c5c2, "plain", 0xdadcd9); panel((a, y, d) => [u - 0.6 - d, y, a], "boards", w - 0.4, w + 0.4, 5.15, 5.6, 0.05, 0x6f7472); }
    for (const [u, w] of [[-3.5, -26.8], [4.8, -26.9], [9.5, -17], [-2.4, -27.9]]) box("plain", u - 0.13, u + 0.13, w - 0.13, w + 0.13, 4.6, 5.35, 0x5d615f);
    // timber decks under the balconies, with rails, and a few planters and chairs
    for (const [k, [a, b]] of [[-24.6, -19.6], [-7.8, -2.9], [-0.2, 4.2], [6.1, 10.3], [21.2, 25.2]].entries()) {
      const c = -11.7, y = 4.93, d = G.w1 - 0.02; box("boards", a, b, c, d, 4.5, y, TIMBER);
      for (const h of [0.35, 0.65, 0.95]) { box("plain", a, b, c + 0.01, c + 0.07, y + h, y + h + 0.09, 0x94794f); for (const s of [a + 0.01, b - 0.07]) box("plain", s, s + 0.06, c + 0.07, d, y + h, y + h + 0.09, 0x94794f); }
      for (let i = 0; i <= 4; i++) { const u = a + 0.09 + (b - a - 0.28) * i / 4; box("plain", u, u + 0.1, c + 0.08, c + 0.18, y, y + 1.08, 0x856b45); }
      box("plain", b - 1.3, b - 0.3, c + 0.25, c + 0.7, y, y + 0.45, 0x6d5945); box("plain", b - 1.23, b - 0.37, c + 0.32, c + 0.63, y + 0.45, y + 0.8, k % 2 ? 0x5f7848 : 0x6f8450);
      box("plain", a + 1.1, a + 2.1, -10.4, -9.6, y + 0.66, y + 0.73, 0x5a5f5d); box("plain", a + 1.5, a + 1.7, -10.1, -9.9, y, y + 0.66, 0x44484a); for (const u of [a + 0.45, a + 2.3]) box("plain", u, u + 0.45, -10.25, -9.8, y, y + 0.45, 0x44484a);
    }
  }

  // ======== one mesh a material ========
  const g = new THREE.Group(); g.name = "cosmopolitan-lofts";
  for (const [k, b] of Object.entries(buf)) {
    const geo = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: TEX[k][0], roughness: ROUGH[k] ?? 0.9, metalness: 0, vertexColors: true }));
    mesh.name = "cosmopolitan-lofts-" + k; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  return g;
}
