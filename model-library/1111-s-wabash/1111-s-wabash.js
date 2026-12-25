/*
 * 1111 South Wabash (also "1111 Wabash"), 1111 S. Wabash Ave., South Loop, Chicago: a condominium tower of 2003-2005 on a brick parking
 * base, for Chicago Cityscape's Development Map. The tower and base are one building.
 *
 *   import { buildSouthWabash1111, SOUTH_WABASH_1111_CENTRE } from "./1111-s-wabash.js";
 *   scene.add(buildSouthWabash1111({ THREE, origin: SOUTH_WABASH_1111_CENTRE }));
 *
 * Where the dimensions come from (sources and licenses are in 1111-s-wabash.md):
 *   published  the top, 111.9 m (CTBUH)
 *   measured   both outlines (OpenStreetMap); the base's deck, 16.5 m, and the two lower east roofs, 74.1 and 89.9 m (2022 LiDAR);
 *              setbacks, rooftop and pool deck in plan (Cook County's 2025 aerial)
 *   scaled     floors, windows, balconies, the crown, the base's Wabash front and south wall (three openly licensed photos)
 *   assumed    the other two roofs (96.2 and 99.4 m), the alley and north walls of the base, the south wing's east wall, the lobby
 *              entrance, rooftop unit heights, furniture, light aging
 *
 * Replaces OpenStreetMap ways 150720471 (the tower) and 150720478 (the base). Way 150720485 to the north is a separate hotel.
 * About 18,100 triangles, 13 materials. Not drawn: signs, street trees. Coordinates are local meters: x east, y up, z south; the sidewalk is y = 0. It needs a browser:
 * the textures are painted on canvases.
 */
export const SOUTH_WABASH_1111_CENTRE = [-87.6254, 41.86877];
export const SOUTH_WABASH_1111_BBOX = [-87.625714, 41.868525, -87.625064, 41.868990];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(SOUTH_WABASH_1111_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - SOUTH_WABASH_1111_CENTRE[1]) * KZ];
}

// OpenStreetMap's outlines, in local meters from the center: the tower, then the base
const RINGS = [
  [-23.96, 2.42, -23.03, 2.44, -22.71, 19.55, -1.6, 19.15, -1.77, 2.39, 23.1, 1.79, 22.35, -15.87, 9.05, -15.79, 5.07, -16.92, -1.38, -18.18,
    -9.77, -18.47, -19.11, -18.42, -19.12, -15.36, -24.02, -15.21, -23.98, -6.65, -23.96, 2.42],
  [-24.24, -22.62, -24.11, -18.39, -24.02, -15.21, -23.98, -6.65, -23.96, 2.42, -23.85, 10.85, -23.69, 23.06, -23.65, 26.51, 27.74, 25.3,
    27.32, -6.34, 27.13, -20.24, 27.09, -23.78, -24.24, -22.62],
];

/** The basemap buildings the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function southWabash1111BuildingFootprints(origin = SOUTH_WABASH_1111_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return RINGS.map((r) => r.map((v, i) => v + (i % 2 ? cz : cx)));
}
export const southWabash1111Site = southWabash1111BuildingFootprints;

// ---------- heights, meters above the sidewalk ----------
const DECK = 16.5, LOW = 2.88, HIGH = 3.16, C_ROOF = 74.1, B_ROOF = 89.9, A_ROOF = 96.22, S_ROOF = 99.38, TOP = 111.9, M_ROOF = 110.8;
const slab = (k) => (k <= 20 ? DECK + LOW * k : C_ROOF + HIGH * (k - 20));       // the floor of tower story k, counted from the pool deck
const story = (y) => (y <= C_ROOF ? (y - DECK) / LOW : 20 + (y - C_ROOF) / HIGH);

/*
 * Plan, in building coordinates: u runs east, v south, from the center. The block isn't quite square to north, so the last step leans
 * both axes onto OpenStreetMap's base outline.
 */
const LEAN_U = 0.012, LEAN_V = -0.0226;
const POD = { u0: -23.97, u1: 27.38, v0: -23.16, v1: 25.97 };
const SW = { u0: -22.9, u1: -1.8, v0: 2.35, v1: 19.1 };                          // the south wing
const VS = 2.3, VN = -15.4, UA = 3.4, UB = 9.2, UC = 15.4, UE = 22.9;             // the east wing's steps
const MW = -24.1, MS = 2.35;                                                    // the main block's west and south faces
// the main block's bowed north wall, east to west
const BOW = [[3.4, -15.4], [0.4, -15.98], [-3, -16.5], [-6.5, -16.82], [-10, -16.95], [-12, -16.95], [-15.5, -16.9], [-18.9, -16.8]];

// ---------- colors ----------
const WHITE = 0xffffff, LIME = 0xd6cdb9, TAN = 0xcfc1a3, SOFFIT = 0xc4b18c, SALMON = 0xc98268, PANEL = 0xd39a80, CREAM = 0xe4dac6, BRONZE = 0x4a4540;
const GLASS_DK = 0x3a3f42, LOUVER = 0x5a524a, METAL = 0xb9bcbb, RED = 0x9c2f33, POOL = 0x4aa3b8, GREEN = 0x5f7446, GREY = 0xa9a9a4, ROOFGREY = 0xc3c2ba;

export function buildSouthWabash1111({ THREE, origin = SOUTH_WABASH_1111_CENTRE } = {}) {
  let seed = 1111;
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
  const speckle = (g, w, h, base, n, spread) => {
    g.fillStyle = rgb(base); g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { g.fillStyle = rgb(base, 1 - spread / 2 + rnd() * spread, 0.5); g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); }
  };
  const pane = (g, x, y, w, h, top, bottom) => {
    const q = g.createLinearGradient(0, y, 0, y + h); q.addColorStop(0, top); q.addColorStop(1, bottom); g.fillStyle = q; g.fillRect(x, y, w, h);
  };
  const LOOKS = [["#6d7a80", "#3b444a"], ["#c9c6b8", "#aeb0a8"], ["#8d999c", "#565f63"], ["#59666d", "#2f373c"]];   // dark, blinds down, sky, dark
  const TEX = {
    // eight stories a tile: the scored joints at every floor and window head
    wall: paint(1024, 1024, (g, w, h) => {
      speckle(g, w, h, [207, 193, 163], 9000, 0.07); blotches(g, w, h, 30, 60, 240, [[186, 170, 138], [222, 210, 184]], 0.16);
      for (let i = 0; i < 8; i++) for (const [f, a] of [[0, 0.5], [0.13, 0.34]]) {
        const y = h - (i + 1 - f) * h / 8 + 2; g.fillStyle = "rgba(122,106,78," + a + ")"; g.fillRect(0, y, w, 4); g.fillStyle = "rgba(240,230,206,.5)"; g.fillRect(0, y + 4, w, 4);
      }
    }),
    brick: paint(1024, 1024, (g, w, h) => {
      g.fillStyle = "#a88876"; g.fillRect(0, 0, w, h); const rows = 56, cols = 20, bh = h / rows, bw = w / cols, cs = [[148, 84, 66], [139, 76, 60], [158, 92, 72], [132, 72, 58]];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = (c + (r % 2) / 2) * bw; g.fillStyle = rgb(cs[Math.floor(rnd() * 4)], 0.94 + rnd() * 0.12);
        g.fillRect(x + 1, r * bh + 1, bw - 2, bh - 2); if (x + bw > w) g.fillRect(x - w + 1, r * bh + 1, bw - 2, bh - 2);
      }
      blotches(g, w, h, 24, 60, 220, [[104, 58, 46], [186, 128, 104]], 0.12);
    }),
    plain: paint(256, 256, (g, w, h) => speckle(g, w, h, [246, 246, 246], 5000, 0.1)),
    // four looks side by side: two tall lights over two low vents, in pale frames
    windows: paint(1024, 320, (g, w, h) => LOOKS.forEach(([a, b], i) => {
      const x = i * 256; g.fillStyle = "#ddd6c4"; g.fillRect(x, 0, 256, h);
      for (const s of [18, 134]) { pane(g, x + s, 18, 104, 218, a, b); pane(g, x + s, 250, 104, 52, "#2f3436", "#25292b"); }
    })),
    // four looks of a wide balcony door: four lights with a transom
    doors: paint(1024, 256, (g, w, h) => LOOKS.forEach((_, i) => {
      const x = i * 256; g.fillStyle = "#dbd4c2"; g.fillRect(x, 0, 256, h);
      for (let j = 0; j < 4; j++) { const [a, b] = LOOKS[(i + j * (i % 3)) % 4]; pane(g, x + 8 + j * 61, 8, 55, 44, a, b); pane(g, x + 8 + j * 61, 60, 55, 192, a, b); }
    })),
    // the base's tall garage openings: dark screens between green panels
    tall: paint(256, 1024, (g, w, h) => {
      g.fillStyle = "#2c3331"; g.fillRect(0, 0, w, h);
      for (const [y0, y1, c] of [[10, 90, "#2f5b50"], [100, 314, "#4a433d"], [324, 398, "#2f5b50"], [408, 622, "#4a433d"], [632, 706, "#2f5b50"], [716, 930, "#4a433d"], [940, 1014, "#2f5b50"]])
        for (const x of [10, 132]) { g.fillStyle = c; g.fillRect(x, y0, 114, y1 - y0); }
    }),
    square: paint(256, 256, (g) => { g.fillStyle = "#2b2d2c"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#4a433d"; for (const x of [10, 132]) for (const y of [10, 132]) g.fillRect(x, y, 114, 114); }),
    // blind panels on the painted south wall
    blind: paint(256, 256, (g) => { g.fillStyle = "#e4dac6"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#cf957a"; for (const x of [6, 134]) for (const y of [6, 134]) g.fillRect(x, y, 116, 116); }),
    louver: paint(128, 256, (g, w, h) => { g.fillStyle = "#4b443e"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = "#6a6057"; g.fillRect(0, y, w, 8); } g.fillStyle = "#3b3530"; g.fillRect(61, 0, 6, h); g.fillRect(0, 125, w, 6); }),
    roof: paint(1024, 1024, (g, w, h) => {
      speckle(g, w, h, [236, 236, 234], 9000, 0.08); blotches(g, w, h, 26, 40, 170, [[196, 196, 192], [250, 250, 248], [186, 180, 168]], 0.25);
      g.strokeStyle = "rgba(150,148,140,.45)"; g.lineWidth = 2; for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    }),
    pavers: paint(512, 512, (g) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = rgb([232, 226, 212], 0.93 + rnd() * 0.12); g.fillRect(i * 64, j * 64, 64, 64); g.strokeStyle = "rgba(140,128,106,.55)"; g.lineWidth = 2; g.strokeRect(i * 64, j * 64, 64, 64); } }),
  };
  const SIZE = { brick: 4.6, plain: 2, roof: 14, pavers: 4.8 };                  // meters a tile

  // ======== geometry: one buffer a material ========
  const buf = {}, col = new THREE.Color(), [ox, oz] = centreAt(origin);
  const world = ([u, y, v]) => [u + LEAN_U * v + ox, y, v + LEAN_V * u + oz];
  /* A flat polygon as a fan. pts are [u, y, v], counterclockwise from outside; uv follows the points. */
  const poly = (key, pts, uv, color = WHITE) => {
    const b = buf[key] ??= { p: [], n: [], u: [], c: [] }, P = pts.map(world); let n = [0, 0, 0];
    P.forEach((p, i) => { const q = P[(i + 1) % P.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); });
    const l = Math.hypot(...n) || 1; n = n.map((v) => v / l); col.setHex(color);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { b.p.push(...P[j]); b.n.push(...n); b.u.push(...uv[j]); b.c.push(col.r, col.g, col.b); }
  };
  /*
   * A wall runs from (u0, v0) to (u1, v1), left to right as seen from outside. at(a, y, d) is the point a meters along it, y up, and
   * d meters out from its face.
   */
  const wall = (u0, v0, u1, v1) => {
    const len = Math.hypot(u1 - u0, v1 - v0), du = (u1 - u0) / len, dv = (v1 - v0) / len;
    return { len, at: (a, y, d = 0) => [u0 + du * a - dv * d, y, v0 + dv * a + du * d] };
  };
  // a rectangle on a wall. fit: [s0, s1] stretches that slice of the picture over it; otherwise it tiles
  const rect = (W, key, a0, a1, y0, y1, d, color = WHITE, fit) => {
    const s = SIZE[key] || 1, uv = fit ? [[fit[0], 0], [fit[1], 0], [fit[1], 1], [fit[0], 1]] : [[a0 / s, y0 / s], [a1 / s, y0 / s], [a1 / s, y1 / s], [a0 / s, y1 / s]];
    poly(key, [W.at(a0, y0, d), W.at(a1, y0, d), W.at(a1, y1, d), W.at(a0, y1, d)], uv, color);
  };
  // the tan wall, its joints lined up with the floors, whose height changes at the first setback
  const tan = (W, y0, y1, a0 = 0, a1 = W.len) => {
    for (const [lo, hi] of [[y0, Math.min(y1, C_ROOF)], [Math.max(y0, C_ROOF), y1]]) if (hi > lo + 0.01) {
      const s0 = story(lo) / 8, s1 = story(hi) / 8;
      poly("wall", [W.at(a0, lo), W.at(a1, lo), W.at(a1, hi), W.at(a0, hi)], [[a0 / 9, s0], [a1 / 9, s0], [a1 / 9, s1], [a0 / 9, s1]]);
    }
  };
  // a block standing out from a wall between d0 and d1; the back is left open
  const block = (W, key, a0, a1, y0, y1, d0, d1, color = WHITE) => {
    const s = SIZE[key] || 1, q = (pts, w, h) => poly(key, pts, [[0, 0], [w / s, 0], [w / s, h / s], [0, h / s]], color), L = a1 - a0, H = y1 - y0, D = d1 - d0;
    q([W.at(a0, y0, d1), W.at(a1, y0, d1), W.at(a1, y1, d1), W.at(a0, y1, d1)], L, H);
    q([W.at(a0, y0, d0), W.at(a0, y0, d1), W.at(a0, y1, d1), W.at(a0, y1, d0)], D, H);
    q([W.at(a1, y0, d1), W.at(a1, y0, d0), W.at(a1, y1, d0), W.at(a1, y1, d1)], D, H);
    q([W.at(a0, y1, d1), W.at(a1, y1, d1), W.at(a1, y1, d0), W.at(a0, y1, d0)], L, D);
    if (y0 > 0.05) q([W.at(a0, y0, d0), W.at(a1, y0, d0), W.at(a1, y0, d1), W.at(a0, y0, d1)], L, D);
  };
  // a free-standing box, closed on top and on four sides
  const box = (key, u0, u1, y0, y1, v0, v1, color = WHITE, under = false) => {
    const W = wall(u0, v1, u1, v1), s = SIZE[key] || 1; block(W, key, 0, W.len, y0, y1, v0 - v1, 0, color);
    poly(key, [[u1, y0, v0], [u0, y0, v0], [u0, y1, v0], [u1, y1, v0]], [[0, 0], [(u1 - u0) / s, 0], [(u1 - u0) / s, (y1 - y0) / s], [0, (y1 - y0) / s]], color);
  };
  const flat = (key, u0, u1, v0, v1, y, color = WHITE) => { const s = SIZE[key] || 1; poly(key, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], [[u0 / s, -v1 / s], [u1 / s, -v1 / s], [u1 / s, -v0 / s], [u0 / s, -v0 / s]], color); };
  // a flat face of any outline, looking up
  const slabTop = (key, ring, y, color) => {
    const V = ring.map(([u, v]) => new THREE.Vector2(u, -v)), s = SIZE[key] || 1;
    for (const t of THREE.ShapeUtils.triangulateShape(V, [])) {
      let q = t.map((i) => ring[i]); const area = (q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1]); if (area > 0) q = [q[0], q[2], q[1]];
      poly(key, q.map(([u, v]) => [u, y, v]), q.map(([u, v]) => [u / s, -v / s]), color);
    }
  };
  /*
   * A parapet's cap and inner face round a roof. ring goes southwest, southeast, northeast, northwest; base[i] is the roof beside edge i,
   * or null where a taller block stands. Corners are mitered, so no two caps overlap.
   */
  const parapet = (ring, base, top, color = LIME, thick = 0.35, inner = "plain", innerColor = TAN) => {
    const n = ring.length, dir = ring.map((p, i) => { const q = ring[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; });
    const inset = ring.map((p, i) => {
      const e = dir[(i + n - 1) % n], f = dir[i], te = base[(i + n - 1) % n] === null ? 0 : thick, tf = base[i] === null ? 0 : thick;
      const P = [p[0] + e[1] * te, p[1] - e[0] * te], Q = [p[0] + f[1] * tf, p[1] - f[0] * tf], den = e[0] * f[1] - e[1] * f[0];
      if (Math.abs(den) < 1e-6) return Q;
      const t = ((Q[0] - P[0]) * f[1] - (Q[1] - P[1]) * f[0]) / den; return [P[0] + e[0] * t, P[1] + e[1] * t];
    });
    ring.forEach((p, i) => {
      if (base[i] === null) return; const q = ring[(i + 1) % n], P = inset[i], Q = inset[(i + 1) % n], uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
      poly("plain", [[p[0], top, p[1]], [q[0], top, q[1]], [Q[0], top, Q[1]], [P[0], top, P[1]]], uv, color);
      poly(inner, [[Q[0], base[i], Q[1]], [P[0], base[i], P[1]], [P[0], top, P[1]], [Q[0], top, Q[1]]], uv, innerColor);
    });
  };

  // ======== parts ========
  const look = () => { const i = [0, 1, 2, 3, 3, 0, 1][Math.floor(rnd() * 7)]; return [i / 4 + 0.001, (i + 1) / 4 - 0.001]; };
  const windowAt = (W, a, k, w = 1.55) => rect(W, "windows", a - w / 2, a + w / 2, slab(k) + 0.62, slab(k) + 2.5, 0.06, WHITE, look());
  const doorAt = (W, a, k, w = 3.3) => rect(W, "doors", a - w / 2, a + w / 2, slab(k) + 0.06, slab(k) + 2.42, 0.06, WHITE, look());
  // a slab with a railing. outline: points [a, d] from the wall's left round to its right, in wall coordinates
  const balcony = (W, outline, y) => {
    const T = 0.22, uvs = outline.map(([a, d]) => [a / 2, d / 2]), n = outline.length;
    poly("plain", outline.map(([a, d]) => W.at(a, y + 0.02, d)), uvs, GREY); poly("plain", outline.map(([a, d]) => W.at(a, y - T, d)).reverse(), uvs, SOFFIT);
    for (let i = 0; i < n - 1; i++) {
      const [a0, d0] = outline[i], [a1, d1] = outline[i + 1], l = Math.hypot(a1 - a0, d1 - d0), q = (y0, y1) => [W.at(a0, y0, d0), W.at(a1, y0, d1), W.at(a1, y1, d1), W.at(a0, y1, d0)];
      poly("plain", q(y - T, y + 0.02), [[0, 0], [l / 2, 0], [l / 2, 0.1], [0, 0.1]], SOFFIT);
      poly("rail", q(y + 0.1, y + 1.0), [[0, 0], [1, 0], [1, 1], [0, 1]], BRONZE); poly("metal", q(y + 1.0, y + 1.08), [[0, 0], [1, 0], [1, 1], [0, 1]], BRONZE);
    }
  };
  const boxy = (a0, a1, d = 1.5, c = 0.45) => [[a0, 0], [a0, d - c], [a0 + c * 0.35, d - c * 0.35], [a0 + c, d], [a1 - c, d], [a1 - c * 0.35, d - c * 0.35], [a1, d - c], [a1, 0]];
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  // the coping and the thin belt under a tan wall's top edge
  const coping = (W, top, a0 = 0, a1 = W.len) => { block(W, "plain", a0, a1, top - 0.3, top - 0.02, 0, 0.09, LIME); block(W, "plain", a0, a1, top - 1.15, top - 1.0, 0, 0.06, LIME); };

  // ======== the south wing: 28 stories over the base ========
  const S_TOP = S_ROOF + 1.1, sS = wall(SW.u0, SW.v1, SW.u1, SW.v1), sW = wall(SW.u0, SW.v0, SW.u0, SW.v1), sE = wall(SW.u1, SW.v1, SW.u1, SW.v0);
  for (const W of [sS, sW, sE]) { tan(W, DECK, S_TOP); coping(W, S_TOP); }
  for (const k of range(0, 27)) {
    for (const a of [7.5, 9.75, 12.95, 15.0]) windowAt(sS, a, k); doorAt(sS, 3.4, k); doorAt(sS, 18.6, k);
    for (const a of [7.8, 10.0, 12.6, 14.8]) windowAt(sW, a, k, 1.4); doorAt(sW, 3.4, k, 2.9);
    for (const a of [2.0, 4.3, 6.8, 9.0]) windowAt(sE, a, k, 1.4); doorAt(sE, 13.6, k, 2.9);
    if (k) { balcony(sS, boxy(0.9, 6.1), slab(k)); balcony(sS, boxy(16.2, 21.0), slab(k)); balcony(sW, boxy(0.9, 5.9), slab(k)); balcony(sE, boxy(11.1, 16.1), slab(k)); }
  }
  parapet([[SW.u0, SW.v1], [SW.u1, SW.v1], [SW.u1, SW.v0], [SW.u0, SW.v0]], [S_ROOF, S_ROOF, null, S_ROOF], S_TOP);
  flat("pavers", SW.u0, SW.u1, SW.v0, SW.v1, S_ROOF);

  // ======== the main block, down to the sidewalk on Wabash ========
  const mW = wall(MW, -14.9, MW, MS), mS = wall(MW, MS, UA, MS), mE = wall(UA, MS, UA, VN), mN1 = wall(-18.9, -14.9, MW, -14.9), mN2 = wall(-18.9, -16.8, -18.9, -14.9);
  tan(mW, 0, TOP); tan(mS, DECK, TOP, SW.u1 - MW, mS.len); tan(mS, S_ROOF, TOP, 0, SW.u1 - MW); tan(mS, DECK, S_ROOF, 0, SW.u0 - MW); tan(mE, A_ROOF, TOP);
  tan(mN1, DECK, TOP); tan(mN2, DECK, TOP);
  const bow = BOW.slice(0, -1).map((p, i) => wall(p[0], p[1], BOW[i + 1][0], BOW[i + 1][1]));
  for (const W of bow) tan(W, DECK, TOP); for (const W of [mW, mS, mE, mN1, mN2, ...bow]) block(W, "plain", 0, W.len, TOP - 0.3, TOP - 0.02, 0, 0.08, LIME);
  // the curved balconies along the bow: outer edge from OpenStreetMap's outline, inner edge on the wall
  const straight = wall(3.4, 0, -20, 0), curve = [[2.9, -15.45], [2.5, -16.5], [1.2, -17.25], [-1.4, -18.0], [-5, -18.5], [-9.8, -18.8], [-14, -18.7], [-16.8, -18.3], [-17.8, -17.6], [-18.1, -16.8]].map(([u, v]) => [3.4 - u, -v]);
  const back = BOW.slice(1, -1).map(([u, v]) => [3.4 - u, -v]).reverse();
  for (const k of range(0, 27)) {
    for (const a of [1.8, 4.2, 11.4, 13.6]) windowAt(mW, a, k, 1.4); doorAt(mW, 7.8, k, 2.9); windowAt(mS, 25.1, k, 1.4); windowAt(mN1, 2.6, k);
    doorAt(bow[1], 1.7, k, 2.9); doorAt(bow[3], 1.7, k, 2.9); doorAt(bow[5], 1.7, k, 2.9); windowAt(bow[0], 1.5, k, 1.4); windowAt(bow[2], 1.7, k, 1.4); windowAt(bow[6], 1.7, k, 1.4);
    if (!k) continue; balcony(mW, boxy(6.0, 9.6, 0.6, 0.15), slab(k));
    // the slab's faces need the wall edge too; the railing follows only the outer curve
    const y = slab(k), all = [...curve, ...back], T = 0.22;
    slabTop("plain", all.map(([a, d]) => { const p = straight.at(a, 0, d); return [p[0], p[2]]; }), y + 0.02, GREY);
    const V = all.map(([a, d]) => new THREE.Vector2(a, d));
    for (const t of THREE.ShapeUtils.triangulateShape(V, [])) { let q = t.map((i) => all[i]); if ((q[1][0] - q[0][0]) * (q[2][1] - q[0][1]) - (q[2][0] - q[0][0]) * (q[1][1] - q[0][1]) < 0) q = [q[0], q[2], q[1]]; poly("plain", q.map(([a, d]) => straight.at(a, y - T, d)), q.map(([a, d]) => [a / 2, d / 2]), SOFFIT); }
    for (let i = 0; i < curve.length - 1; i++) {
      const [a0, d0] = curve[i], [a1, d1] = curve[i + 1], q = (y0, y1) => [straight.at(a0, y0, d0), straight.at(a1, y0, d1), straight.at(a1, y1, d1), straight.at(a0, y1, d0)], uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
      poly("plain", q(y - T, y + 0.02), uv, SOFFIT); poly("rail", q(y + 0.1, y + 1.0), uv, BRONZE); poly("metal", q(y + 1.0, y + 1.08), uv, BRONZE);
    }
    box("plain", -8.35, -8.15, y + 0.02, y + 1.9, -18.5, -16.95, TAN);           // the screen between neighbors
  }
  // the crown: one more floor of windows, then tall louvers that hide the machinery
  const crown = (W, a, w) => { rect(W, "windows", a - w / 2, a + w / 2, 101.2, 103.9, 0.06, WHITE, look()); rect(W, "louver", a - w / 2, a + w / 2, 104.9, 109.9, 0.06, WHITE, [0, 1]); };
  crown(mE, 2.7, 2.9); crown(mE, 8.4, 2.4); crown(mE, 14.4, 3.0);
  for (const [i, w] of [[0, 1.6], [1, 1.0], [2, 1.0], [3, 1.0], [5, 1.0], [6, 1.6]]) crown(bow[i], bow[i].len / 2, w);
  for (const a of [3.6, 11.6, 19.6]) rect(mS, "louver", a - 1.3, a + 1.3, 104.9, 109.9, 0.06, WHITE, [0, 1]); for (const a of [2.8, 8.6, 14.4]) crown(mW, a, 2.4); crown(mN1, 2.6, 2.2);
  // its roof, with an open well at the northwest corner for the cooling towers
  const WELL = { u: -12, v: -8.7, y: 104 }, ring = [[MW, MS], [UA, MS], ...BOW, [-18.9, -14.9], [MW, -14.9], [MW, WELL.v]];
  parapet(ring, ring.map((p, i) => (i >= 7 && i <= 11 ? WELL.y : M_ROOF)), TOP);
  slabTop("roof", [[MW, MS], [UA, MS], ...BOW.slice(0, 6), [WELL.u, WELL.v], [MW, WELL.v]], M_ROOF, ROOFGREY);
  slabTop("roof", [[WELL.u, WELL.v], ...BOW.slice(5), [-18.9, -14.9], [MW, -14.9], [MW, WELL.v]], WELL.y, 0x8a7a62);
  rect(wall(WELL.u, -16.9, WELL.u, WELL.v), "plain", 0, 8.2, WELL.y, M_ROOF, 0, SOFFIT); rect(wall(WELL.u, WELL.v, MW, WELL.v), "plain", 0, 12.1, WELL.y, M_ROOF, 0, SOFFIT);
  box("metal", -22.2, -14.0, WELL.y, 109.6, -13.0, -9.4, METAL);
  for (const u of [-20.2, -16.0]) { flat("metal", u - 1.4, u + 1.4, -12.6, -9.8, 109.68, GLASS_DK); box("metal", u - 1.4, u + 1.4, 109.7, 109.86, -11.3, -11.1, METAL); box("metal", u - 0.1, u + 0.1, 109.7, 109.92, -12.6, -9.8, METAL); }
  box("roof", -16.4, -2.0, M_ROOF, 112.4, -9.3, -3.4, 0xaeaca4);
  for (const [u, v, s] of [[-10, -13, 0.5], [-6.2, -12.8, 0.6], [-4.8, -13.3, 0.7], [-0.2, -13.2, 0.8], [0.6, -8.5, 0.4], [1.4, -3.6, 0.5], [-19.8, -3.9, 0.5], [-19, -2.3, 0.9], [-9.2, -1.3, 0.8], [-0.6, -5.6, 0.4]]) box("metal", u - s / 2, u + s / 2, M_ROOF, M_ROOF + 0.5 + s * 0.4, v - s / 2, v + s / 2, METAL);

  // ======== the east wing: three steps down to the alley ========
  // each step: west and east edges, roof, parapet top
  const STEPS = [[UA, UB, A_ROOF, 97.2, B_ROOF], [UB, UC, B_ROOF, 91.0, C_ROOF], [UC, UE, C_ROOF, 75.2, DECK]];
  for (const [u0, u1, roof, top, below] of STEPS) {
    const s = wall(u0, VS, u1, VS), n = wall(u1, VN, u0, VN), e = wall(u1, VS, u1, VN); tan(s, DECK, top); tan(n, DECK, top); tan(e, below, top); for (const W of [s, n, e]) coping(W, top);
    parapet([[u0, VS], [u1, VS], [u1, VN], [u0, VN]], [roof, roof, roof, null], top); flat("pavers", u0, u1, VN, VS, roof, u1 === UE ? 0xe0cfb0 : WHITE);
  }
  const south = wall(UA, VS, UE, VS), north = wall(UE, VN, UA, VN), eA = wall(UB, VS, UB, VN), eB = wall(UC, VS, UC, VN), eC = wall(UE, VS, UE, VN);
  for (const k of range(0, 26)) {
    if (k <= 20) { doorAt(south, 2.9, k); if (k) balcony(south, boxy(0.7, 5.5), slab(k)); } else windowAt(south, 2.9, k);
    windowAt(north, UE - 6, k); if (k > 24) continue;
    for (const u of [10.9, 13.6]) windowAt(south, u - UA, k); for (const u of [10.6, 14]) windowAt(north, UE - u, k); if (k > 19) continue;
    windowAt(south, 13.5, k, 1.2); windowAt(south, 17.0, k, 2.2); for (const u of [17.2, 20.6]) windowAt(north, UE - u, k, 1.4);
    windowAt(eC, 6.3, k); windowAt(eC, 9.8, k); doorAt(eC, 2.5, k); doorAt(eC, 14.3, k, 3.4); if (k) { balcony(eC, boxy(0.3, 4.9), slab(k)); balcony(eC, boxy(10.9, 17.1), slab(k)); }
  }
  for (const k of range(20, 24)) { windowAt(eB, 5.7, k); windowAt(eB, 8.9, k); doorAt(eB, 2.4, k); doorAt(eB, 13.4, k, 3.4); if (k > 20) { balcony(eB, boxy(0.3, 4.4), slab(k)); balcony(eB, boxy(10.2, 16.2), slab(k)); } }
  windowAt(eA, 6.9, 25); windowAt(eA, 9.9, 25); doorAt(eA, 3.0, 25); doorAt(eA, 14.4, 25, 3.4);
  // private terraces: dividing walls, a white pergola, planters and furniture as the aerial shows them
  const PINK = 0xd8c3a4;
  box("plain", UA + 0.02, UB - 0.36, A_ROOF, A_ROOF + 1.6, -7.9, -7.6, PINK); box("plain", UB + 0.02, UC - 0.36, B_ROOF, B_ROOF + 1.6, -7.2, -6.9, PINK); box("plain", UC + 0.02, UE - 0.36, C_ROOF, C_ROOF + 1.6, -6.7, -6.4, PINK);
  for (const u of [4.0, 8.5]) for (const v of [-6.9, -2.6, 1.5]) box("plain", u - 0.08, u + 0.08, A_ROOF, A_ROOF + 2.5, v - 0.08, v + 0.08, CREAM);
  for (const u of [4.0, 5.1, 6.25, 7.4, 8.5]) box("plain", u - 0.06, u + 0.06, A_ROOF + 2.5, A_ROOF + 2.66, -7.3, 1.8, CREAM); for (let i = 0; i < 12; i++) box("plain", 3.7, 8.8, A_ROOF + 2.68, A_ROOF + 2.78, -7.1 + i * 0.78, -7.02 + i * 0.78, CREAM);
  box("metal", 9.7, 11.9, B_ROOF, B_ROOF + 1.3, -9.4, -7.4, METAL); box("plain", 12.6, 14.8, B_ROOF, B_ROOF + 0.45, -10.4, -9.4, CREAM); box("plain", 9.5, 10.0, B_ROOF, B_ROOF + 0.9, -14.6, -10.2, GREEN); box("plain", 8.2, 8.8, A_ROOF, A_ROOF + 1.2, -12.6, -8.2, GREEN);
  for (const v of [-13.6, -9.2, -4.6, -1.2]) box("plain", 16.0, 16.7, C_ROOF, C_ROOF + 0.7, v - 0.9, v + 0.9, v < -8 ? CREAM : METAL);
  // the south wing's roof: a gray plant room and two terraces
  box("roof", -18.9, -7.0, S_ROOF, S_ROOF + 2.7, 3.1, 8.6, ROOFGREY); box("plain", SW.u0 + 0.36, -18.92, S_ROOF, S_ROOF + 1.7, 8.3, 8.58, PINK); box("plain", -6.98, SW.u1 - 0.36, S_ROOF, S_ROOF + 1.7, 8.0, 8.28, PINK);
  box("plain", -8.6, -7.8, S_ROOF, S_ROOF + 0.5, 14.2, 14.8, METAL);

  // ======== the base: five levels, brick on Wabash and round the corner, painted beyond ========
  const P_TOP = 17.6, pW = wall(POD.u0, POD.v0, POD.u0, POD.v1), pS = wall(POD.u0, POD.v1, POD.u1, POD.v1), pE = wall(POD.u1, POD.v1, POD.u1, POD.v0), pN = wall(POD.u1, POD.v0, POD.u0, POD.v0), TURN = 5.9;
  rect(pW, "brick", 0, pW.len, 0, P_TOP, 0); rect(pS, "brick", 0, TURN, 0, P_TOP, 0); rect(pS, "plain", TURN, pS.len, 0, P_TOP, 0, SALMON); rect(pE, "plain", 0, pE.len, 0, P_TOP, 0, SALMON); rect(pN, "plain", 0, pN.len, 0, P_TOP, 0, SALMON);
  parapet([[POD.u0, POD.v1], [POD.u1, POD.v1], [POD.u1, POD.v0], [POD.u0, POD.v0]], [DECK, DECK, DECK, DECK], P_TOP);
  const MA = POD.v0 * -1 - 14.9, MB = MS - POD.v0;                               // where the main block interrupts the Wabash front
  // stone frame round an opening, then the opening's picture
  const framed = (W, key, a0, a1, y0, y1, fit = [0, 1]) => { block(W, "plain", a0 - 0.22, a1 + 0.22, y0 - 0.22, y1 + 0.22, 0, 0.07, LIME); rect(W, key, a0, a1, y0, y1, 0.13, WHITE, fit); };
  const belts = (W, a0, a1, low = true) => { block(W, "plain", a0, a1, 17.0, P_TOP - 0.02, 0, 0.16, LIME); block(W, "plain", a0, a1, 16.35, 16.55, 0, 0.08, LIME); block(W, "plain", a0, a1, 13.25, 13.6, 0, 0.1, LIME); if (low) block(W, "plain", a0, a1, 4.2, 4.46, 0, 0.1, LIME); };
  for (const [a0, a1, n] of [[0, MA, 3], [MB, pW.len, 8]]) {
    belts(pW, a0 + (a0 ? 0.02 : 0), a1);
    for (let i = 0; i < n; i++) { const c = a0 + (i + 0.5) * (a1 - a0) / n; framed(pW, "square", c - 0.85, c + 0.85, 14.1, 15.9); framed(pW, "tall", c - 0.85, c + 0.85, 5.05, 12.9); }
  }
  belts(pS, 0, TURN); for (const c of [1.5, 4.35]) { framed(pS, "square", c - 0.75, c + 0.75, 14.1, 15.9); framed(pS, "tall", c - 0.75, c + 0.75, 5.6, 12.9); }
  belts(pS, TURN + 0.02, pS.len, false);
  for (let i = 0; i < 15; i++) { const c = TURN + (i + 0.5) * (pS.len - TURN) / 15; rect(pS, "blind", c - 0.95, c + 0.95, 14.0, 16.0, 0.06, WHITE, [0, 1]); rect(pS, "plain", c - 0.95, c + 0.95, 6.0, 13.0, 0.06, CREAM); rect(pS, "plain", c - 0.79, c + 0.79, 6.16, 12.84, 0.12, PANEL); }
  belts(pE, 0, pE.len, false); for (let i = 0; i < 12; i++) { const c = (i + 0.5) * pE.len / 12; rect(pE, "louver", c - 1.0, c + 1.0, 14.1, 15.8, 0.06, WHITE, [0, 1]); if (i % 4 === 1) rect(pE, "plain", c - 1.6, c + 1.6, 0, 3.6, 0.06, 0x6f6a62); }
  // the street level: shops under plain red awnings, the garage entrance at the south end
  const shop = (W, a0, a1, d, top = 3.75) => { block(W, "plain", a0 - 0.2, a1 + 0.2, 0, top + 0.2, 0, d, LIME); const n = Math.max(1, Math.round((a1 - a0) / 1.6)); for (let i = 0; i < n; i++) { const w = (a1 - a0) / n; rect(W, "metal", a0 + i * w + 0.06, a0 + (i + 1) * w - 0.06, 0.45, top, d + 0.06, GLASS_DK); } };
  for (const c of [MB + 3.0, MB + 6.6, MB + 10.2, MB + 13.8]) shop(pW, c - 1.5, c + 1.5, 0.08); for (const c of [2.1, 6.0]) shop(pW, c - 1.5, c + 1.5, 0.08);
  for (const c of [MB + 3.0, MB + 6.6, MB + 10.2]) {
    const p = (a, y, d) => pW.at(a, y, d), a0 = c - 1.55, a1 = c + 1.55, uv = [[0, 0], [1.5, 0], [1.5, 0.8], [0, 0.8]];
    poly("plain", [p(a0, 2.75, 1.3), p(a1, 2.75, 1.3), p(a1, 3.9, 0.2), p(a0, 3.9, 0.2)], uv, RED); poly("plain", [p(a0, 2.5, 1.3), p(a1, 2.5, 1.3), p(a1, 2.75, 1.3), p(a0, 2.75, 1.3)], uv, RED);
    poly("plain", [p(a0, 2.75, 0.2), p(a0, 2.75, 1.3), p(a0, 3.9, 0.2)], uv.slice(0, 3), RED); poly("plain", [p(a1, 2.75, 1.3), p(a1, 2.75, 0.2), p(a1, 3.9, 0.2)], uv.slice(0, 3), RED);
  }
  { const a1 = pW.len - 0.9, a0 = a1 - 6.2; block(pW, "plain", a0 - 0.3, a1 + 0.3, 0, 4.0, 0, 0.08, LIME); rect(pW, "plain", a0, a1, 0, 2.75, 0.14, 0x2b2927); rect(pW, "plain", a0, a1, 2.9, 3.75, 0.14, 0x4a433d); for (const f of [1 / 3, 2 / 3]) rect(pW, "plain", a0 + 6.2 * f - 0.04, a0 + 6.2 * f + 0.04, 2.9, 3.75, 0.2, METAL); }
  // the main block's own street front: small square windows over tall ones, and the lobby
  for (const a of [1.8, 4.2, 11.4, 13.6]) { rect(mW, "square", a - 0.6, a + 0.6, 12.4, 13.9, 0.06, WHITE, [0, 1]); rect(mW, "tall", a - 0.6, a + 0.6, 5.0, 11.4, 0.06, WHITE, [0, 1]); }
  rect(mW, "tall", 6.4, 9.2, 5.0, 13.9, 0.06, WHITE, [0, 1]); block(mW, "plain", 0, mW.len, 4.2, 4.5, 0, 0.1, LIME);
  shop(mW, 1.0, 4.9, 0.08, 3.5); shop(mW, 6.0, 9.6, 0.08, 3.5); shop(mW, 10.9, 15.6, 0.08, 3.5); block(mW, "metal", 5.7, 9.9, 3.72, 3.95, 0.05, 1.7, BRONZE);

  // ======== the pool deck ========
  flat("pavers", POD.u0, POD.u1, POD.v0, POD.v1, DECK, 0xe9e4d8);
  flat("plain", 9.4, 22.7, 13.3, 19.8, DECK + 0.06, CREAM); flat("metal", 9.9, 22.2, 13.8, 19.3, DECK + 0.12, POOL);
  box("plain", 1.95, 2.25, DECK, DECK + 1.7, 8.8, 25.6, PINK); box("rail", 5.0, 5.08, DECK + 0.1, DECK + 1.2, 9.5, 25.4, BRONZE);
  const lounger = (u, v, turn) => { const [w, l] = turn ? [1.9, 0.65] : [0.65, 1.9]; box("plain", u - w / 2, u + w / 2, DECK + 0.02, DECK + 0.36, v - l / 2, v + l / 2, 0x6d6a66); };
  for (const u of [12.7, 14.6, 16, 17.5, 19.1, 20.5, 21.6]) lounger(u, 10.6, 0); for (const u of [13.9, 15.7, 17.8, 19.4, 21.4]) lounger(u, 23.0, 0); for (const v of [14.9, 16.3, 17.9]) lounger(25, v, 1); for (const v of [15, 17.1]) lounger(7.4, v, 1); lounger(-19.4, 24.6, 1); lounger(-18.6, 23.2, 1);
  for (const [u, v] of [[14.8, 7.2], [19.3, 6.8]]) box("plain", u - 0.6, u + 0.6, DECK, DECK + 0.75, v - 0.6, v + 0.6, METAL);
  for (const u of [-12, 0, 12]) box("plain", u - 3.5, u + 3.5, DECK, DECK + 0.7, -22.3, -21.2, GREEN);

  // ======== one mesh a material ========
  const group = new THREE.Group(); group.name = "1111 South Wabash";
  const MATS = { metal: { map: TEX.plain, roughness: 0.65, metalness: 0.1 }, rail: { transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false } };
  for (const [key, b] of Object.entries(buf)) {
    const geo = new THREE.BufferGeometry();
    for (const [name, data, n] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(name, new THREE.Float32BufferAttribute(data, n));
    const mat = new THREE.MeshStandardMaterial({ map: TEX[key] || null, vertexColors: true, roughness: 0.88, metalness: 0, ...(["windows", "doors"].includes(key) ? { roughness: 0.6 } : {}), ...MATS[key] });
    const mesh = new THREE.Mesh(geo, mat); mesh.name = key; mesh.castShadow = key !== "rail"; mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
