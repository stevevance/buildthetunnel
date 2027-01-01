/*
 * Lakeside on the Park, 1250 S. Indiana Ave., Near South Side, Chicago: a 14-story, 168-unit brick condominium building of 2003-2005 with
 * a six-story garage behind it, for Chicago Cityscape's Development Map. The slab and the garage share one outline and one address.
 *
 *   import { buildLakesideOnThePark, LAKESIDE_ON_THE_PARK_CENTRE } from "./lakeside-on-the-park.js";
 *   scene.add(buildLakesideOnThePark({ THREE, origin: LAKESIDE_ON_THE_PARK_CENTRE }));
 *
 * Where the dimensions come from (sources and licenses are in lakeside-on-the-park.md):
 *   published  14 stories, a 6-story attached garage, a terrace on the 7th floor (the condominium association)
 *   measured   every roof and setback height: garage garden 20.1 m, steps at 36.0, 39.1 and 42.3 m, main roof 45.4 m, metal roof 48.5 to
 *              52.9 m; where the balconies, the two slots in the Indiana front and their canopies are (2022 LiDAR); the plan of the
 *              roofs, terraces, patios and rooftop units (Cook County's 2025 aerial)
 *   scaled     the north front, its windows, stone base and belts, the garage's north wall (openly licensed photos of 2012 and 2016)
 *   assumed    the south front (a mirror of the north), window columns on the east and west fronts, the garage's south wall and door,
 *              entrance doors, furniture, light aging
 *
 * Replaces OpenStreetMap way 151543014. Way 151544481, the base with the pool to the west, belongs to Sky55 and stays.
 * About 16,900 triangles, 12 materials. Not drawn: trees, signs. Coordinates are local meters: x east, y up, z south; the sidewalk is y = 0. It needs a
 * browser: the textures are painted on canvases.
 */
export const LAKESIDE_ON_THE_PARK_CENTRE = [-87.622995, 41.866279];
export const LAKESIDE_ON_THE_PARK_BBOX = [-87.623276, 41.865900, -87.622752, 41.866580];   // west, south, east, north

const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(LAKESIDE_ON_THE_PARK_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - LAKESIDE_ON_THE_PARK_CENTRE[1]) * KZ];
}

// OpenStreetMap's outline, in local meters from the center
const RINGS = [[-22.42, 15.69, -3.86, 15.47, -3.61, 41.25, 19.61, 40.97, 18.41, -32.07, -5.26, -31.73, -5.27, -32.8, -22.86, -32.62, -22.42, 15.69]];

/** The basemap building the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function lakesideOnTheParkBuildingFootprints(origin = LAKESIDE_ON_THE_PARK_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return RINGS.map((r) => r.map((v, i) => v + (i % 2 ? cz : cx)));
}
export const lakesideOnTheParkSite = lakesideOnTheParkBuildingFootprints;

// ---------- heights, meters above the sidewalk ----------
const FH = 3.13, F = (n) => (n < 2 ? 0 : 4.7 + (n - 2) * FH);                    // the floor of story n
const GARDEN = 20.1, F4 = F(4), F12 = F(12), F13 = F(13), F14 = F(14), ROOF = F(15), TOP = 46.3;

/*
 * Plan, in building coordinates: u runs east and v south from the middle of the slab, (5.7, 5.1) from the center. The outline isn't quite
 * square to north, so the last step leans both axes onto OpenStreetMap's.
 */
const U0 = 5.7, V0 = 5.1, LEAN_U = 0.0177, LEAN_V = -0.0144;
// the slab's outline up to the 12th floor, counterclockwise from its southwest corner: two end blocks, two bays, two slots, the middle
const LOW = [[-10.2, 36.9], [10.1, 36.9], [10.1, 27.5], [10.7, 27.5], [10.7, 12.1], [7.1, 12.1], [7.1, 9.8], [9.4, 9.8], [9.4, -10], [7.1, -10], [7.1, -12.3],
  [10.7, -12.3], [10.7, -27.7], [9.4, -27.7], [9.4, -36.9], [-10.7, -36.9], [-10.7, 27.5], [-10.2, 27.5]];
const MID = [[-10.7, 27.5], ...LOW.slice(3, 13), [-10.7, -27.7]];                // the 12th and 13th floors, without the end blocks
const HIGH = [[-9.2, 27.5], [8.6, 27.5], [8.6, 20.7], [10.7, 20.7], [10.7, 12.1], [7.1, 12.1], [7.1, -12.3], [10.7, -12.3], [10.7, -20.2], [8.6, -20.2],
  [8.6, -27.7], [-9.2, -27.7], [-9.2, -20], [-10.7, -20], [-10.7, 20.4], [-9.2, 20.4]];   // the 14th floor
const POD = { u0: -28.1, u1: -10.7, v0: -38.1, v1: 10.2 };                       // the garage

// ---------- colors ----------
const WHITE = 0xffffff, LIME = 0xd5cab2, STONE = 0xc8bda6, SOFFIT = 0xbdb29c, BRONZE = 0x34302d, METAL = 0xb7bab9, PALE = 0xdcdad3, DARK = 0x2e3031;
const TANROOF = 0xffffff, ROOFGREY = 0x74787a, GREEN = 0x5d7343, PATH = 0xcfc3b0;

export function buildLakesideOnThePark({ THREE, origin = LAKESIDE_ON_THE_PARK_CENTRE } = {}) {
  let seed = 1250;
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
  const LOOKS = [["#5b666c", "#2f373c"], ["#a9a79c", "#8c8d86"], ["#74838a", "#454f55"], ["#4b565c", "#272d31"]];   // dark, blinds down, sky, dark
  const TEX = {
    brick: paint(1024, 1024, (g, w, h) => {
      g.fillStyle = "#8a6657"; g.fillRect(0, 0, w, h); const rows = 56, cols = 20, bh = h / rows, bw = w / cols, cs = [[140, 74, 56], [131, 67, 51], [149, 80, 61], [123, 63, 49]];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const x = (c + (r % 2) / 2) * bw; g.fillStyle = rgb(cs[Math.floor(rnd() * 4)], 0.94 + rnd() * 0.12);
        g.fillRect(x + 1, r * bh + 1, bw - 2, bh - 2); if (x + bw > w) g.fillRect(x - w + 1, r * bh + 1, bw - 2, bh - 2);
      }
      blotches(g, w, h, 24, 60, 220, [[94, 44, 36], [168, 98, 78]], 0.13);
    }),
    // large pale blocks, two courses a meter
    stone: paint(512, 512, (g, w, h) => {
      speckle(g, w, h, [240, 238, 232], 7000, 0.08); blotches(g, w, h, 14, 40, 150, [[206, 198, 182], [250, 248, 242]], 0.2); g.fillStyle = "rgba(120,110,92,.5)";
      for (let r = 0; r < 4; r++) { g.fillRect(0, r * 128, w, 3); for (const x of [0, 256]) g.fillRect(x + (r % 2) * 128, r * 128, 3, 128); }
    }),
    plain: paint(256, 256, (g, w, h) => speckle(g, w, h, [246, 246, 246], 5000, 0.1)),
    // four looks side by side: two double-hung units, two lights each, in dark frames
    windows: paint(1024, 256, (g, w, h) => LOOKS.forEach(([a, b], i) => {
      const x = i * 256; g.fillStyle = "#2b2724"; g.fillRect(x, 0, 256, h);
      for (const s of [8, 68, 136, 196]) { pane(g, x + s, 10, 52, 108, a, b); pane(g, x + s, 128, 52, 118, a, b); } g.fillStyle = "#6f4437"; g.fillRect(x + 123, 0, 10, h);
    })),
    doors: paint(1024, 256, (g, w, h) => LOOKS.forEach((_, i) => {
      const x = i * 256; g.fillStyle = "#2b2724"; g.fillRect(x, 0, 256, h);
      for (let j = 0; j < 3; j++) { const [a, b] = LOOKS[(i + j * (i % 3)) % 4]; pane(g, x + 8 + j * 82, 8, 74, 240, a, b); }
    })),
    louver: paint(128, 128, (g, w, h) => { g.fillStyle = "#2c2a28"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = "#4a4642"; g.fillRect(0, y, w, 7); } }),
    // the tan standing-seam roof: a seam every half meter
    seam: paint(512, 512, (g, w, h) => {
      speckle(g, w, h, [181, 167, 143], 6000, 0.06); blotches(g, w, h, 14, 60, 200, [[160, 146, 122], [200, 188, 166]], 0.18);
      for (let x = 0; x < w; x += 64) { g.fillStyle = "rgba(110,98,78,.6)"; g.fillRect(x, 0, 4, h); g.fillStyle = "rgba(226,216,196,.6)"; g.fillRect(x + 4, 0, 4, h); }
    }),
    roof: paint(1024, 1024, (g, w, h) => {
      speckle(g, w, h, [236, 236, 234], 9000, 0.08); blotches(g, w, h, 26, 40, 170, [[196, 196, 192], [250, 250, 248], [186, 180, 168]], 0.25);
      g.strokeStyle = "rgba(120,118,112,.45)"; g.lineWidth = 2; for (let y = 0; y < h; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    }),
    pavers: paint(512, 512, (g) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = rgb([226, 220, 208], 0.93 + rnd() * 0.12); g.fillRect(i * 64, j * 64, 64, 64); g.strokeStyle = "rgba(140,128,106,.55)"; g.lineWidth = 2; g.strokeRect(i * 64, j * 64, 64, 64); } }),
    lawn: paint(512, 512, (g, w, h) => { speckle(g, w, h, [106, 128, 76], 12000, 0.3); blotches(g, w, h, 30, 30, 130, [[84, 108, 58], [134, 148, 92], [122, 116, 78]], 0.3); }),
  };
  const SIZE = { brick: 4.6, stone: 2.4, plain: 2, seam: 4, roof: 14, pavers: 4.8, lawn: 9 };   // meters a tile

  // ======== geometry: one buffer a material ========
  const buf = {}, col = new THREE.Color(), [ox, oz] = centreAt(origin);
  const world = ([u, y, v]) => [U0 + u + LEAN_U * v + ox, y, V0 + v + LEAN_V * u + oz];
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
  const parapet = (ring, base, top, color = LIME, thick = 0.35, inner = "plain", innerColor = STONE) => {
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

  // the ring moved d meters outward, its corners mitered
  const outward = (ring, d) => {
    const n = ring.length, dir = ring.map((p, i) => { const q = ring[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; });
    return ring.map((p, i) => { const e = dir[(i + n - 1) % n], f = dir[i], k = e[0] * f[1] - e[1] * f[0]; return [p[0] + d * (f[0] - e[0]) / k, p[1] + d * (f[1] - e[1]) / k]; });
  };
  // a stone band all round a ring, d meters proud of it
  const band = (ring, y0, y1, d, color = LIME) => {
    const o = outward(ring, d), n = ring.length;
    for (let i = 0; i < n; i++) {
      const p = ring[i], q = ring[(i + 1) % n], P = o[i], Q = o[(i + 1) % n], l = Math.hypot(Q[0] - P[0], Q[1] - P[1]) / 2, uv = [[0, 0], [l, 0], [l, 0.3], [0, 0.3]];
      poly("plain", [[P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]]], uv, color);
      poly("plain", [[P[0], y1, P[1]], [Q[0], y1, Q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], uv, color);
      poly("plain", [[p[0], y0, p[1]], [q[0], y0, q[1]], [Q[0], y0, Q[1]], [P[0], y0, P[1]]], uv, color);
    }
  };
  const walls = (ring, key, y0, y1, color = WHITE) => ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length], W = wall(p[0], p[1], q[0], q[1]); rect(W, key, 0, W.len, y0, y1, 0, color); });

  // ======== parts ========
  // the four directions a wall can face, measured by the plan: E(u) is the plane at u, and put() takes the v (or u) along it
  const E = (u) => ({ W: wall(u, 50, u, -50), a: (v) => 50 - v }), Wst = (u) => ({ W: wall(u, -50, u, 50), a: (v) => v + 50 });
  const N = (v) => ({ W: wall(50, v, -50, v), a: (u) => 50 - u }), S = (v) => ({ W: wall(-50, v, 50, v), a: (u) => u + 50 });
  const look = () => { const i = [0, 0, 1, 2, 3, 3, 0][Math.floor(rnd() * 7)]; return [i / 4 + 0.001, (i + 1) / 4 - 0.001]; };
  const half = () => { const [s] = look(); return [s + 0.005, s + 0.115]; };
  // a window with a pale lintel and a thin sill
  const win = (P, c, n, w = 2.5, y = F(n) + 0.72, h = 1.88) => {
    const a = P.a(c); rect(P.W, "windows", a - w / 2, a + w / 2, y, y + h, 0.06, WHITE, w < 2 ? half() : look());
    block(P.W, "plain", a - w / 2 - 0.12, a + w / 2 + 0.12, y + h, y + h + 0.26, 0, 0.09, LIME); block(P.W, "plain", a - w / 2, a + w / 2, y - 0.12, y, 0, 0.09, STONE);
  };
  const door = (P, c, n, w = 2.6) => { const a = P.a(c), y = F(n) + 0.06; rect(P.W, "doors", a - w / 2, a + w / 2, y, y + 2.45, 0.06, WHITE, look()); block(P.W, "plain", a - w / 2 - 0.12, a + w / 2 + 0.12, y + 2.45, y + 2.7, 0, 0.09, LIME); };
  // a balcony: a pale slab with a dark railing, and a door behind it
  const balcony = (P, c, n, w = 3.5, d = 1.55) => {
    const a0 = P.a(c) - w / 2, a1 = a0 + w, y = F(n), W = P.W; door(P, c, n);
    block(W, "plain", a0, a1, y - 0.26, y + 0.02, 0, d, LIME);
    for (const [p, q] of [[[a0, 0], [a0, d - 0.06]], [[a0, d - 0.06], [a1, d - 0.06]], [[a1, d - 0.06], [a1, 0]]]) {
      const inner = p[0] === q[0] ? (p[0] === a0 ? 0.06 : -0.06) : 0, quad = (y0, y1) => [W.at(p[0] + inner, y0, p[1]), W.at(q[0] + inner, y0, q[1]), W.at(q[0] + inner, y1, q[1]), W.at(p[0] + inner, y1, p[1])];
      poly("rail", quad(y + 0.1, y + 1.0), [[0, 0], [1, 0], [1, 1], [0, 1]], BRONZE); poly("metal", quad(y + 1.0, y + 1.07), [[0, 0], [1, 0], [1, 1], [0, 1]], BRONZE);
    }
  };
  /* A setback terrace: its paving, and a brick parapet with a stone cap on the open sides (any of "s", "e", "n", "w"). */
  const terrace = (u0, u1, v0, v1, y, open, up = 1.05, key = "pavers", color = WHITE) => {
    const ring = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]], base = ["s", "e", "n", "w"].map((s) => (open.includes(s) ? y : null));
    flat(key, u0, u1, v0, v1, y, color); parapet(ring, base, y + up, LIME, 0.32, "brick", WHITE);
    ring.forEach((p, i) => { if (base[i] === null) return; const q = ring[(i + 1) % 4], W = wall(p[0], p[1], q[0], q[1]); rect(W, "brick", 0, W.len, y, y + up, 0); block(W, "plain", 0, W.len, y + up - 0.42, y + up - 0.02, 0, 0.1, LIME); });
  };
  const floors = (a, b, f) => { for (let n = a; n <= b; n++) f(n); };

  // ======== the slab ========
  walls(LOW, "stone", 0, F4, LIME); walls(LOW, "brick", F4, F12); walls(MID, "brick", F12, F14); walls(HIGH, "brick", F14, TOP);
  band(LOW, F4 - 0.2, F4 + 0.2, 0.14); band(LOW, 4.35, 4.62, 0.1); band(LOW, F12 - 0.22, F12 + 0.5, 0.13); band(HIGH, TOP - 0.62, TOP - 0.02, 0.2); band(HIGH, TOP - 1.0, TOP - 0.85, 0.1);
  // the end blocks: the 12th floor is narrower, with a terrace for the 13th on top
  for (const [u0, u1, v0, v1, side, w, e] of [[-8.2, 7.5, -36.9, -27.7, "n", -10.7, 9.4], [-8.5, 8.4, 27.5, 36.9, "s", -10.2, 10.1]]) {
    const P = side === "n" ? N(v0) : S(v1); rect(P.W, "brick", Math.min(P.a(u0), P.a(u1)), Math.max(P.a(u0), P.a(u1)), F12, F13, 0);
    for (const X of [Wst(u0), E(u1)]) { const a = [X.a(v0), X.a(v1)].sort((p, q) => p - q); rect(X.W, "brick", a[0], a[1], F12, F13, 0); win(X, (v0 + v1) / 2, 12, 2.5); }
    terrace(u0, u1, v0, v1, F13, side + "ew"); terrace(w, u0, v0, v1, F12, side + "w", 0.9); terrace(u1, e, v0, v1, F12, side + "e", 0.9);
    // the north front as photographed: four window columns, the outer two narrowing on the 12th floor (the south front is assumed the same)
    const mid = (w + e) / 2, cols = [-7.1, -2.05, 2.55, 7.15].map((c) => mid + (side === "n" ? c : -c));
    floors(1, 11, (n) => cols.forEach((c) => (n === 1 ? win(P, c, 1, 3.1, 1.0, 2.6) : win(P, c, n, 3.1)))); win(P, cols[1], 12, 3.1); win(P, cols[2], 12, 3.1); win(P, u0 + 1.55, 12, 1.5); win(P, u1 - 1.55, 12, 1.5);
    // the 13th and 14th floors behind the terrace: two groups of four windows and a blank brick bay between them
    const Q = side === "n" ? N(-27.7) : S(27.5); for (const c of [-5.2, 4.7]) { win(Q, c, 14, 5.0); door(Q, c, 13, 4.4); } win(Q, -9.6, 13, 1.2); win(Q, 9.3, 13, 1.4);
    const b0 = -1.6, b1 = 1.6, B = side === "n" ? N(-27.7) : S(27.5), a = [B.a(b0), B.a(b1)].sort((p, q) => p - q); block(B.W, "brick", a[0], a[1], F13, TOP + 0.04, 0, 1.75); block(B.W, "plain", a[0] - 0.12, a[1] + 0.12, TOP + 0.05, TOP + 0.35, 0, 1.87, LIME);
  }
  // narrow terraces beside the 14th floor
  terrace(-10.7, -9.2, -27.7, -20, F14, "nw"); terrace(8.6, 10.7, -27.7, -20.2, F14, "ne"); terrace(8.6, 10.7, 20.7, 27.5, F14, "se"); terrace(-10.7, -9.2, 20.4, 27.5, F14, "sw"); terrace(7.1, 9.4, -10, 9.8, F14, "nes");
  box("brick", 7.12, 9.06, F14, F14 + 1.7, -0.35, -0.1);                         // the wall between the two middle terraces

  // ======== Indiana Avenue ========
  const e1 = E(9.4), e2 = E(10.7), e3 = E(10.1), e4 = E(7.1), e5 = E(8.6);
  for (const [P, bal, wins, top] of [[e1, [-34.4], [-30.2], 11], [e2, [-24.6, -14.9], [-21.2, -18.2], 13], [e1, [-7.2, 6.8], [-3.6, -0.2, 3.2], 13], [e2, [14.7, 24.6], [18.1, 21.2], 13], [e3, [33.6], [30.1], 11]]) {
    door(P, bal[0], 1); if (bal[1]) door(P, bal[1], 1); wins.forEach((c) => win(P, c, 1, 2.5, 1.0, 2.6));
    floors(2, top, (n) => { bal.forEach((c) => balcony(P, c, n)); wins.forEach((c) => win(P, c, n)); });
  }
  for (const c of [-24, 24]) door(e5, c, 14); for (const c of [-16.3, 16.4]) win(e2, c, 14); for (const c of [-7.2, 6.8]) door(e4, c, 14); for (const c of [-3.4, 3.2]) win(e4, c, 14);
  // the two slots: a window a floor at the back, and an entrance under a canopy at the bottom
  for (const v of [-11.15, 10.95]) {
    floors(2, 14, (n) => win(e4, v, n, 1.3)); rect(e4.W, "doors", e4.a(v) - 1.0, e4.a(v) + 1.0, 0.05, 2.7, 0.06, WHITE, [0.001, 0.249]);
    box("plain", 7.2, 12.3, 3.05, 3.3, v - 1.05, v + 1.05, BRONZE, true); for (const s of [-0.9, 0.9]) box("metal", 11.95, 12.1, 0, 3.05, v + s - 0.08, v + s + 0.08, BRONZE);
    flat("pavers", 7.12, 13.2, v - 1.1, v + 1.1, 0.07);
  }
  // private patios behind low walls, one for each ground-floor home
  for (const [u0, v0, v1] of [[9.4, -36.4, -32.4], [10.7, -27.2, -22.4], [10.7, -17.2, -12.9], [9.4, -9.4, -4.8], [9.4, 4.4, 9.2], [10.7, 12.7, 17], [10.7, 22.2, 27], [10.1, 31.4, 36.4]]) {
    const u1 = 13.0; flat("pavers", u0 + 0.02, u1, v0, v1, 0.12); box("stone", u1 - 0.3, u1, 0, 0.95, v0, v1, LIME); box("stone", u0 + 0.16, u1 - 0.32, 0, 0.95, v0, v0 + 0.3, LIME); box("stone", u0 + 0.16, u1 - 0.32, 0, 0.95, v1 - 0.3, v1, LIME);
    box("plain", u1 - 0.95, u1 - 0.36, 0, 0.8, v0 + 0.4, v1 - 0.4, GREEN);
  }

  // ======== the west front, above the garden and down to the ground at the south end ========
  const w1 = Wst(-10.7), w2 = Wst(-10.2), w3 = Wst(-9.2);
  for (const [c, top] of [[-32.4, 11], [-24.6, 13], [-14.2, 14], [-6, 14], [8, 14], [15.5, 14], [24.6, 13]]) { const low = c > 10.2 ? 1 : 7; door(w1, c, low); floors(low + 1, top, (n) => balcony(w1, c, n)); }
  for (const c of [-29, -20.9, -17.6, -10.4, -2.6, 0.9, 4.4, 11.8, 19, 21.7]) floors(c > 10.3 ? 1 : 7, c < -27.7 ? 11 : Math.abs(c) > 20 ? 13 : 14, (n) => win(w1, c, n, c > 21 || c < -28.5 ? 1.9 : 2.5));
  for (const c of [30.2, 34]) floors(1, 11, (n) => win(w2, c, n)); for (const c of [-24, 24]) door(w3, c, 14);

  // ======== roofs ========
  parapet(HIGH, HIGH.map(() => ROOF), TOP, LIME, 0.35, "plain", STONE); slabTop("roof", HIGH, ROOF, ROOFGREY);
  /*
   * The tan metal roof: a long hipped roof over a recessed band of louvers, with a taller pyramid in the middle. eave() is the roof's
   * edge board; slope() lays the seams down the slope.
   */
  const R = { u0: -5.2, u1: 6.0, v0: -21, v1: 21.2, e: 48.5, r: 50.2 }, M = { v0: -5, v1: 5.7, e: 51.3, r: 52.9 }, um = (R.u0 + R.u1) / 2;
  const slope = (pts, along) => poly("seam", pts, pts.map(([u, y, v]) => (along === "v" ? [v / 4, u / 4] : [u / 4, v / 4])), TANROOF);
  const louvers = (u0, u1, v0, v1, y0, y1) => { const r = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]]; r.forEach((p, i) => { const q = r[(i + 1) % 4], W = wall(p[0], p[1], q[0], q[1]); rect(W, "louver", 0, W.len, y0, y1, 0, WHITE, [0, W.len / 1.5]); }); };
  louvers(R.u0 + 0.6, R.u1 - 0.6, R.v0 + 0.6, R.v1 - 0.6, ROOF, R.e - 0.3);
  const eave = (u0, u1, v0, v1, y) => { box("plain", u0, u1, y - 0.3, y, v0, v1, 0xb09f86); };
  const hip = (u0, u1, v0, v1, e, r, run) => {
    const a = [um, r, v0 + run], b = [um, r, v1 - run], y = e + 0.05; eave(u0, u1, v0, v1, e);
    slope([[u0, y, v1], [u1, y, v1], b], "u"); slope([[u1, y, v0], [u0, y, v0], a], "u");
    slope([[u1, y, v1], [u1, y, v0], a, b], "v"); slope([[u0, y, v0], [u0, y, v1], b, a], "v");
  };
  hip(R.u0, R.u1, R.v0, R.v1, R.e, R.r, 5.6);
  const MU0 = R.u0 + 0.08, MU1 = R.u1 + 0.3; louvers(MU0 + 0.3, MU1 - 0.6, M.v0 + 0.3, M.v1 - 0.3, R.e + 0.06, M.e - 0.3); hip(MU0, MU1, M.v0, M.v1, M.e, M.r, 4.4);
  // rooftop units: rows of condensers, placed as the aerial shows them [u, v, how many, turned]
  const unit = (u, v, w = 0.82, h = 0.85, d = 0.82) => { box("metal", u - w / 2, u + w / 2, ROOF, ROOF + h, v - d / 2, v + d / 2, METAL); flat("plain", u - w * 0.36, u + w * 0.36, v - d * 0.36, v + d * 0.36, ROOF + h + 0.05, DARK); };
  for (const [px, py, n] of [[415, 256, 5], [564, 253, 5], [450, 306, 4], [549, 283, 3], [549, 301, 3], [465, 324, 4], [382, 392, 4], [382, 409, 4], [384, 650, 4], [384, 668, 3], [388, 735, 2], [388, 752, 2],
    [392, 1018, 4], [392, 1036, 4], [417, 1122, 6], [417, 1150, 6], [435, 1182, 5], [586, 1180, 5], [672, 1118, 1], [672, 1136, 1], [652, 455, 3], [652, 474, 3], [668, 952, 3], [668, 971, 3], [694, 1030, 1]]) for (let i = 0; i < n; i++) {
    const x = (px + i * 18.5) / 17.52 - 25, z = py / 17.5 - 36, v = z - V0; unit(x - U0 - LEAN_U * v, v);
  }
  box("metal", -8.5, -6.2, ROOF, ROOF + 2.5, -15.4, -12.0, PALE); for (const u of [-7.9, -6.8]) for (const v of [-14.8, -13.7, -12.6]) flat("plain", u - 0.4, u + 0.4, v - 0.4, v + 0.4, ROOF + 2.56, DARK);
  { const D = wall(2.2, -21.7, 7.0, -24.2); block(D, "metal", 0, D.len, ROOF + 0.3, ROOF + 1.7, -1.4, 0, PALE); rect(wall(7.0, -24.2, 2.2, -21.7), "metal", 0, D.len, ROOF + 0.3, ROOF + 1.7, 1.4, PALE); }
  // vents through the metal roof
  for (const [u, v] of [[3.9, -18.9], [3.4, -12], [4.2, -10], [-4.2, -14.8], [-4.4, -8], [4.3, 6.9], [4.2, 10.4], [-4.3, 11.8], [-4.2, 17.4], [4.2, 17.6]]) { const y = R.r - Math.abs(u - um) / 5.6 * (R.r - R.e); box("metal", u - 0.28, u + 0.28, y - 0.2, y + 0.75, v - 0.28, v + 0.28, METAL); }
  // the big end terraces, each split between two homes
  for (const [v0, v1, c] of [[-36.5, -29.5, 0.6], [29.6, 36.5, 0.9]]) {
    box("plain", c - 0.1, c + 0.1, F13, F13 + 1.7, v0, v1, LIME);
    for (const [u, v, w, d, h, k] of [[-6.6, v0 + 1.2, 1.6, 0.7, 0.7, GREEN], [-2.4, v0 + 1, 2.4, 0.6, 0.7, GREEN], [-4.4, v0 + 3.8, 1.5, 0.9, 0.72, SOFFIT], [-4.4, v0 + 2.8, 1.2, 0.45, 0.45, DARK], [-4.4, v0 + 4.8, 1.2, 0.45, 0.45, DARK], [4.2, v0 + 3.2, 2.2, 0.85, 0.65, 0x8d8a84], [6.2, v0 + 1.1, 0.8, 1.6, 0.7, GREEN]]) box("plain", u - w / 2, u + w / 2, F13, F13 + h, v - d / 2, v + d / 2, k);
  }

  // ======== the garage and the garden on its roof ========
  const pN = wall(POD.u1, POD.v0, POD.u0, POD.v0), pS = wall(POD.u0, POD.v1, POD.u1, POD.v1), pW = wall(POD.u0, POD.v0, POD.u0, POD.v1), pE = wall(POD.u1, -36.9, POD.u1, POD.v0), P_TOP = 21.5;
  for (const W of [pN, pS, pW, pE]) { rect(W, "stone", 0, W.len, 0, F4, 0, LIME); rect(W, "brick", 0, W.len, F4, P_TOP, 0); block(W, "plain", 0, W.len, P_TOP - 0.9, P_TOP - 0.02, 0, W === pW ? 0.02 : 0.12, LIME); if (W !== pW) block(W, "plain", 0, W.len, F4 - 0.2, F4 + 0.2, 0, 0.14, LIME); }
  parapet([[POD.u0, POD.v1], [POD.u1, POD.v1], [POD.u1, POD.v0], [POD.u0, POD.v0]], [GARDEN, null, GARDEN, GARDEN], P_TOP, LIME, 0.35, "brick", WHITE);
  rect(wall(POD.u1, POD.v0, POD.u1, -36.9), "brick", 0, 1.2, GARDEN, P_TOP, 0.02);
  for (const y of [14.8, 17.9]) rect(pN, "louver", 1.5, 2.4, y, y + 0.9, 0.06, WHITE, [0, 1]);   // the two small vents in the 2012 photo
  block(pN, "plain", 6.6, 13.4, 0, 4.0, 0, 0.09, STONE); rect(pN, "louver", 7, 13, 0, 3.6, 0.15, 0x9a9690, [0, 4]);
  for (const y of [F(4) + 0.9, F(5) + 0.9, F(6) + 0.7]) for (const a of [2.6, 6.7, 10.8, 14.9]) rect(pS, "louver", a - 1.2, a + 1.2, y, y + 1.4, 0.06, WHITE, [0, 1.6]);
  flat("lawn", POD.u0, POD.u1, POD.v0, POD.v1, GARDEN); flat("pavers", -12.7, POD.u1, -36.6, POD.v1 - 0.36, GARDEN + 0.07);
  // the winding walk, from the aerial
  { const pts = [[-23.0, -29.7], [-22.0, -25.8], [-21.7, -21.9], [-22.6, -16], [-23.9, -10.5], [-24.2, -5.2], [-23.2, 0.4], [-21.4, 5.2], [-18.4, 7.1], [-12.8, 7.4]], curve = new THREE.CatmullRomCurve3(pts.map(([u, v]) => new THREE.Vector3(u, 0, v))), n = 44, L = [], Rr = [];
    for (let i = 0; i <= n; i++) { const p = curve.getPoint(i / n), t = curve.getTangent(i / n), l = Math.hypot(t.x, t.z); L.push([p.x + t.z / l * 0.75, p.z - t.x / l * 0.75]); Rr.push([p.x - t.z / l * 0.75, p.z + t.x / l * 0.75]); }
    for (let i = 0; i < n; i++) poly("plain", [Rr[i], Rr[i + 1], L[i + 1], L[i]].map(([u, v]) => [u, GARDEN + 0.13, v]), [[0, 0], [1, 0], [1, 1], [0, 1]], PATH); }
  // low planting along the edge toward Sky55's pool, and beds by the walk
  box("plain", POD.u0 + 0.4, POD.u0 + 2.2, GARDEN, GARDEN + 1.3, -37.2, 9.4, GREEN); for (const v of [-31, -19, -7, 3]) box("plain", -15.6, -14.2, GARDEN, GARDEN + 0.7, v - 2.6, v + 2.6, GREEN);

  // ======== one mesh a material ========
  const group = new THREE.Group(); group.name = "Lakeside on the Park";
  const MATS = { metal: { map: TEX.plain, roughness: 0.65, metalness: 0.1 }, rail: { transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false }, seam: { roughness: 0.7, metalness: 0.1 } };
  for (const [key, b] of Object.entries(buf)) {
    const geo = new THREE.BufferGeometry();
    for (const [name, data, n] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(name, new THREE.Float32BufferAttribute(data, n));
    const mat = new THREE.MeshStandardMaterial({ map: TEX[key] || null, vertexColors: true, roughness: 0.88, metalness: 0, ...(["windows", "doors"].includes(key) ? { roughness: 0.6 } : {}), ...MATS[key] });
    const mesh = new THREE.Mesh(geo, mat); mesh.name = key; mesh.castShadow = key !== "rail"; mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
