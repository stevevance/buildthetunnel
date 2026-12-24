/*
 * Three First National Plaza, 70 W Madison St, the Loop, Chicago: a 57-story office tower (767 feet), a 12-story east block
 * and the nine-story glass atrium between them. Skidmore, Owings & Merrill, 1981. Marketed today as 70 West Madison.
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap ways 686200364 (tower), 686200366 (atrium) and 64888429 (east block, which carries the name).
 * It does NOT replace way 941930055, 10 N Dearborn, a separate building in the block's north-east corner.
 *
 * Where the numbers come from (full list in three-first-national-plaza.md):
 *   - Published: 57 floors, 767 ft (233.7 m), taken as the penthouse's top; 10-foot bay windows; nine-story atrium.
 *   - Measured by fitting a camera to a CC BY-SA photo from Madison and Dearborn (points fit within about 3 px, the tower's
 *     north-east corner within 10; heights good to about +-1 m): the stepped top, one floor a step; 3.96 m floors; the east
 *     block 49.1 m; its rows of windows; the atrium's four tiers at 12.7, 20.4, 28.1 and 35.8 m.
 *   - Measured, Cook County's 2025 orthophoto (+-0.7 m): the sawtooth corners, six roof steps, penthouse, wells, seven fans.
 *   - OpenStreetMap: position and outer faces. The State's 2022 LiDAR server timed out twice, so no LiDAR was used.
 *   - Assumed: the walls on the north alley, bay depths, the entrance after the 2015-17 renovation, small roof equipment.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level.
 * About 6,300 triangles, 13 materials.
 * It needs a DOM with <canvas>: the textures are painted in code. No signs, artwork or street furniture.
 */
export const THREE_FIRST_NATIONAL_PLAZA_CENTRE = [-87.629870, 41.882329];
export const THREE_FIRST_NATIONAL_PLAZA_BBOX = [-87.630769, 41.882086, -87.629550, 41.882568];   // west, south, east, north

/* The OpenStreetMap outlines replaced, [lon, lat]: tower, atrium, east block. */
const RINGS = [
  [[-87.630123,41.882558],[-87.630754,41.882552],[-87.63075,41.882326],[-87.630749,41.882096],[-87.630657,41.882098],[-87.630426,41.882103],[-87.63041,41.882116],[-87.630411,41.882139],[-87.630398,41.882152],[-87.630373,41.882154],[-87.630357,41.882163],[-87.630358,41.882181],[-87.630342,41.882191],[-87.630314,41.882191],[-87.630296,41.882202],[-87.630298,41.882224],[-87.630286,41.882233],[-87.630256,41.882232],[-87.630244,41.882241],[-87.630244,41.882263],[-87.63023,41.882277],[-87.6302,41.882277],[-87.630188,41.882288],[-87.630188,41.882306],[-87.63018,41.882314],[-87.630156,41.882315],[-87.630139,41.882321],[-87.630141,41.882348],[-87.630115,41.882371],[-87.630123,41.882558]],
  [[-87.630139,41.882321],[-87.630156,41.882315],[-87.63018,41.882314],[-87.630188,41.882306],[-87.630188,41.882288],[-87.6302,41.882277],[-87.63023,41.882277],[-87.630244,41.882263],[-87.630244,41.882241],[-87.630256,41.882232],[-87.630286,41.882233],[-87.630298,41.882224],[-87.630296,41.882202],[-87.630314,41.882191],[-87.630342,41.882191],[-87.630358,41.882181],[-87.630357,41.882163],[-87.630373,41.882154],[-87.630398,41.882152],[-87.630411,41.882139],[-87.63041,41.882116],[-87.630426,41.882103],[-87.630098,41.882109],[-87.629774,41.882109],[-87.629789,41.882122],[-87.629788,41.882142],[-87.629801,41.882155],[-87.629825,41.882155],[-87.629843,41.882164],[-87.629845,41.882187],[-87.629856,41.882194],[-87.629888,41.882194],[-87.629897,41.8822],[-87.629898,41.882226],[-87.629912,41.882234],[-87.629945,41.882234],[-87.629957,41.882244],[-87.629951,41.882262],[-87.629971,41.882279],[-87.629997,41.882279],[-87.63001,41.882287],[-87.63001,41.88231],[-87.630023,41.882319],[-87.630139,41.882321]],
  [[-87.630023,41.882319],[-87.63001,41.88231],[-87.63001,41.882287],[-87.629997,41.882279],[-87.629971,41.882279],[-87.629951,41.882262],[-87.629957,41.882244],[-87.629945,41.882234],[-87.629912,41.882234],[-87.629898,41.882226],[-87.629897,41.8822],[-87.629888,41.882194],[-87.629856,41.882194],[-87.629845,41.882187],[-87.629843,41.882164],[-87.629825,41.882155],[-87.629801,41.882155],[-87.629788,41.882142],[-87.629789,41.882122],[-87.629774,41.882109],[-87.629658,41.88211],[-87.629569,41.88211],[-87.62957,41.882258],[-87.629567,41.882303],[-87.629863,41.8823],[-87.629868,41.882558],[-87.630123,41.882558],[-87.630115,41.882371],[-87.630141,41.882348],[-87.630139,41.882321],[-87.630023,41.882319]],
];
const M_LAT = 111070;

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function threeFirstNationalPlazaBuildingFootprints(origin = THREE_FIRST_NATIONAL_PLAZA_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return RINGS.map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT]));
}

/* The plan in the street grid's frame: u east, v south, metres from the center; the grid is turned 0.0134 radians. */
const TURN = 0.0134;
const MOD = 4.572, BAY = 3.05, CUT = 1.2;                    // 15-foot module, 10-foot bays, the cut corners of the sawtooth
const NORTH = -25.8, WEST = -73.1, EAST = -20.6, SOUTH = 24.9;  // the tower's pier faces
const C = (k) => [-21.2 - MOD * k, 24.7 - MOD * (5 - k)];    // the tower's six sawtooth corners, k = 0 (north-east) to 5
const D = (j) => [6.7 - MOD * j, 24.1 - MOD * j];            // the east block's five, j = 0 (south) to 4
const BLOCK = { e: 25.1, s: 24.5, n: 3.35, link: 1.3, w: 0.1 };
/* Heights */
const FLOOR = 3.96, SILL0 = 8.44, CAP = 1.05, TOP = 227.3, PENT = 233.7, EB = 49.1, DECK = 48.6;
const L = (k) => TOP - FLOOR * (6 - k);                      // the roof of step k; k = 6 is the main roof
/* The atrium's tiers: [front v, top y, west u, east u] */
const TIERS = [[24.5, 12.7, C(5)[0] - 1.05, 10.3], [20.9, 20.4, C(5)[0], D(0)[0]], [16.3, 28.1, C(4)[0], D(1)[0]], [11.7, 35.8, C(3)[0], D(2)[0]]];
const SLOPE = 1.8, RISE = 1.2;                               // each tier's sloped glass edge

export function buildThreeFirstNationalPlaza({ THREE, origin = THREE_FIRST_NATIONAL_PLAZA_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const paintTexture = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /*
   * Bay windows: eight floors high, four facets wide (one pane; a narrow and a wide pane; two even panes; the same again).
   * Each floor is a ribbed metal spandrel under dark tinted glass.
   */
  const bays = paintTexture(1024, 1024, (g) => {
    for (let c = 0; c < 4; c++) for (let f = 0; f < 8; f++) {
      const x = c * 256, y = 1024 - (f + 1) * 128, n = c * 31 + f * 7;            // y: the top of this floor, on a canvas
      const splits = [[0, 1], [0, 0.4, 1], [0, 0.5, 1], [0, 0.5, 1]][c];
      for (let p = 0; p + 1 < splits.length; p++) {
        const x0 = x + splits[p] * 256, w = (splits[p + 1] - splits[p]) * 256, r = hash(n + p * 3.7), b = 26 + r * 26;
        const grad = g.createLinearGradient(0, y, 0, y + 79); grad.addColorStop(0, `rgb(${b + 22},${b + 34},${b + 48})`); grad.addColorStop(1, `rgb(${b},${b + 6},${b + 13})`);
        g.fillStyle = grad; g.fillRect(x0, y, w, 80);
        if (hash(n + p * 9.1 + 2) > 0.62) { g.fillStyle = "rgba(196,190,176,0.30)"; g.fillRect(x0, y, w, 14 + 34 * hash(n + p + 5)); }   // blinds
        g.fillStyle = "#8d8a86"; g.fillRect(x0 - 3, y, 6, 80);
      }
      g.fillStyle = "#68625f"; g.fillRect(x, y + 80, 256, 48);
      for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "rgba(0,0,0,0.10)" : "rgba(255,255,255,0.05)"; g.fillRect(x, y + 82 + i * 6, 256, 3); }
      g.fillStyle = "#3b3836"; g.fillRect(x, y + 78, 256, 3); g.fillRect(x, y + 125, 256, 3);
      g.fillStyle = "#4b4745"; g.fillRect(x, y, 4, 128); g.fillRect(x + 252, y, 4, 128);
    }
  });
  /* Carnelian granite: 7.92 m square, four courses (two a floor), faint differences from stone to stone, light grime. */
  const stone = paintTexture(512, 512, (g) => {
    for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
      const k = (hash(r * 5 + c) - 0.5) * 12; g.fillStyle = `rgb(${160 + k},${140 + k},${131 + k})`; g.fillRect(c * 102.4, r * 128, 103, 128);
    }
    for (let i = 0; i < 2600; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(90,60,52,0.13)" : "rgba(235,215,205,0.12)"; g.fillRect(hash(i + 0.3) * 512, hash(i + 0.7) * 512, 2, 2); }
    g.fillStyle = "rgba(70,55,50,0.55)"; for (let r = 0; r < 4; r++) g.fillRect(0, r * 128, 512, 3);
    g.fillStyle = "rgba(70,55,50,0.30)"; for (let c = 0; c < 5; c++) g.fillRect(c * 102.4, 0, 2, 512);
  });
  /* The atrium's green glass: eight panes (12.2 m) wide, 6.1 m high, with the pale steel trusses that show through it. */
  const atrium = paintTexture(1024, 512, (g) => {
    for (let i = 0; i < 8; i++) for (let r = 0; r < 2; r++) { const k = hash(i * 3 + r * 17) * 20;
      const grad = g.createLinearGradient(0, r * 256, 0, r * 256 + 256); grad.addColorStop(0, `rgb(${46 + k},${61 + k},${64 + k})`); grad.addColorStop(1, `rgb(${27 + k},${37 + k},${38 + k})`);
      g.fillStyle = grad; g.fillRect(i * 128, r * 256, 128, 256); }
    g.strokeStyle = "rgba(160,184,170,0.42)";
    for (let i = 0; i < 4; i++) { const x = i * 256 + 90; g.lineWidth = 13; g.beginPath(); g.moveTo(x, 512); g.lineTo(x, 60); g.lineTo(x + 46, 0); g.stroke();
      g.lineWidth = 6; for (let y = 0; y < 5; y++) { g.beginPath(); g.moveTo(x, 90 + y * 90); g.lineTo(x + 52, 130 + y * 90); g.stroke(); } g.beginPath(); g.moveTo(x + 54, 512); g.lineTo(x + 54, 40); g.stroke(); }
    g.fillStyle = "rgba(168,196,180,0.22)"; g.fillRect(0, 235, 1024, 9);
  });
  /* Sloped glass: one pane is 1.524 m wide, two panes up the slope. */
  const slopeTex = paintTexture(256, 128, (g) => {
    for (let i = 0; i < 2; i++) for (let r = 0; r < 2; r++) { const k = hash(i * 5 + r * 3 + 1) * 18; g.fillStyle = `rgb(${62 + k},${82 + k},${92 + k})`; g.fillRect(i * 128, r * 64, 128, 64); }
    g.fillStyle = "#a9aba6"; for (let i = 0; i < 2; i++) g.fillRect(i * 128, 0, 7, 128); for (let r = 0; r < 2; r++) g.fillRect(0, r * 64, 256, 5);
  });
  /* Roof pavers: 6.1 m square, faint joints and stains. */
  const paver = paintTexture(256, 256, (g) => {
    g.fillStyle = "#cdbfb2"; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(120,100,88,${0.03 + 0.05 * hash(i)})`; g.fillRect(hash(i + 0.2) * 256, hash(i + 0.6) * 256, 10 + 50 * hash(i + 0.4), 6 + 30 * hash(i + 0.9)); }
    g.fillStyle = "rgba(120,100,90,0.35)"; for (let i = 0; i < 4; i++) { g.fillRect(i * 64, 0, 2, 256); g.fillRect(0, i * 64, 256, 2); }
  });
  const membrane = paintTexture(256, 256, (g) => {
    g.fillStyle = "#e4e5e4"; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(150,145,130,${0.02 + 0.035 * hash(i + 3)})`; g.beginPath(); g.ellipse(hash(i) * 256, hash(i + 0.5) * 256, 8 + 30 * hash(i + 0.1), 5 + 14 * hash(i + 0.8), 0, 0, 7); g.fill(); }
    g.fillStyle = "rgba(150,155,160,0.25)"; for (let i = 0; i < 5; i++) g.fillRect(0, i * 51, 256, 1.5);
  });
  const M = (o) => new THREE.MeshStandardMaterial({ roughness: 0.8, metalness: 0, ...o });
  const mats = {
    bays: M({ map: bays, roughness: 0.55, metalness: 0.05 }), stone: M({ map: stone }), atrium: M({ map: atrium, roughness: 0.55 }), slope: M({ map: slopeTex, roughness: 0.55 }),
    paver: M({ map: paver, roughness: 0.95 }), white: M({ map: membrane, roughness: 0.95 }), metal: M({ color: 0x6b6562 }), mull: M({ color: 0x8f9892, roughness: 0.6 }),
    shop: M({ color: 0x20272b, roughness: 0.55 }), dark: M({ color: 0x35393a }), pale: M({ color: 0xb9b3a9 }), beige: M({ color: 0xc9bfb0, roughness: 0.95 }), blade: M({ color: 0x9aa2a4 }),
  };
  const bins = {}; for (const n in mats) bins[n] = { p: [], n: [], t: [] };

  /* ---------- drawing helpers; every point is [u, y, v] ---------- */
  const tri = (m, a, b, c, ta, tb, tc) => {
    const x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], y = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(...n);
    if (l < 1e-7) return; const g = bins[m]; g.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) g.n.push(n[0] / l, n[1] / l, n[2] / l); g.t.push(...ta, ...tb, ...tc);
  };
  /* bottom left, bottom right, top right, top left, as seen from outside; t: their texture coordinates */
  const quad = (m, a, b, c, d, t = [[0, 0], [1, 0], [1, 1], [0, 1]]) => { tri(m, a, b, c, t[0], t[1], t[2]); tri(m, a, c, d, t[0], t[2], t[3]); };
  const at = (p, y) => [p[0], y, p[1]];
  const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  /* A wall from p to q (left to right from outside), its texture w by h metres. */
  const wall = (m, p, q, y0, y1, w = 7.92, h = 7.92, s = 0) => { const l = len(p, q) / w; quad(m, at(p, y0), at(q, y0), at(q, y1), at(p, y1), [[s, y0 / h], [s + l, y0 / h], [s + l, y1 / h], [s, y1 / h]]); };
  /* One facet of windows: column 0-3 of the bay texture, floors lined up with the building's; seed shifts it by whole floors. */
  const win = (p, q, y0, y1, col, seed = 0) => { const v = (y) => (y - SILL0) / (8 * FLOOR) + Math.floor(hash(seed) * 8) / 8, a = col / 4 + 0.004, b = (col + 1) / 4 - 0.004; quad("bays", at(p, y0), at(q, y0), at(q, y1), at(p, y1), [[a, v(y0)], [b, v(y0)], [b, v(y1)], [a, v(y1)]]); };
  /* A flat shape seen from above (or from below), with holes. */
  const flat = (m, pts, y, { holes = [], s = 6.1, down = false } = {}) => {
    const V = (r) => r.map(([a, b]) => new THREE.Vector2(a, b)); let c = V(pts), hs = holes.map(V);
    if (THREE.ShapeUtils.isClockWise(c)) c.reverse(); hs = hs.map((h) => (THREE.ShapeUtils.isClockWise(h) ? h : h.reverse()));
    const all = [c, ...hs].flat();
    for (const f of THREE.ShapeUtils.triangulateShape(c, hs)) { const [a, b, d] = f.map((i) => all[i]), up = (b.y - a.y) * (d.x - a.x) - (b.x - a.x) * (d.y - a.y) > 0, o = up !== down ? [a, b, d] : [a, d, b]; tri(m, ...o.map((e) => [e.x, y, e.y]), ...o.map((e) => [e.x / s, e.y / s])); }
  };
  const box = (m, u0, u1, y0, y1, v0, v1, top = m) => { wall(m, [u0, v1], [u1, v1], y0, y1); wall(m, [u1, v1], [u1, v0], y0, y1); wall(m, [u1, v0], [u0, v0], y0, y1); wall(m, [u0, v0], [u0, v1], y0, y1); flat(top, [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], y1); };
  const drum = (m, u, v, r, y0, y1, n = 20, top = m) => { const P = (i) => [u + r * Math.cos(i / n * 6.28319), v - r * Math.sin(i / n * 6.28319)]; const ring = []; for (let i = 0; i < n; i++) { ring.push(P(i)); wall(m, P(i), P(i + 1), y0, y1); } if (top) flat(top, ring, y1); };
  let seed = 1;

  /*
   * A straight face from p to q with ten-foot bay windows between granite piers. starts: how far along each bay begins.
   * y1: the wall's top; bayTop: the bays' (a sloped cap of glass, or of metal under the east block's parapet).
   * street: the base has recessed shop windows, a metal panel and a window under each bay, else plain granite.
   */
  const face = (p, q, starts, y1, { bayTop = y1, street = true, tops = null, glassCap = true } = {}) => {
    const l = len(p, q), d = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [-d[1], d[0]], P = (a, o = 0) => [p[0] + d[0] * a + n[0] * o, p[1] + d[1] * a + n[1] * o];
    const HEAD = 7.62, IN = -0.45;
    if (!tops) wall("stone", p, q, street ? HEAD : 0, y1);
    let last = 0;
    starts.forEach((s, i) => {
      const top = tops ? tops[i] : bayTop, low = top - (glassCap ? CAP : 0.45), OUT = 0.85, e = s + BAY, a = P(s), b = P(s + 0.72, OUT), c = P(e - 0.72, OUT), f = P(e), k = seed++;
      win(a, b, SILL0, low, 0, k); win(b, c, SILL0, low, 1, k + 0.4); win(c, f, SILL0, low, 0, k + 0.7);
      flat("metal", [a, b, c, f], SILL0, { down: true });
      const m = glassCap ? "slope" : "metal";
      quad(m, at(b, low), at(c, low), at(f, top), at(a, top), [[0, 0], [0.6, 0], [1, 1], [0, 1]]); tri(m, at(a, low), at(b, low), at(a, top), [0, 0], [0.3, 0], [0, 1]); tri(m, at(c, low), at(f, low), at(f, top), [0, 0], [0.3, 0], [0.3, 1]);
      if (street) {
        wall("stone", P(last), P(s), 0, HEAD);
        const g0 = P(s, IN), g1 = P(e, IN);
        wall("shop", g0, g1, 0, 2.74); wall("metal", g0, g1, 2.74, 5.1); wall("shop", g0, g1, 5.1, HEAD);
        wall("stone", P(s), g0, 0, HEAD); wall("stone", g1, P(e), 0, HEAD);
        quad("stone", at(P(s), HEAD), at(g0, HEAD), at(g1, HEAD), at(P(e), HEAD));
        /* a mullion in both windows, and a transom over the shopfront */
        for (const t of [0.4, 0.75]) for (const [y0, yy] of [[0, 2.74], [5.1, HEAD]]) { const x = s + BAY * t; wall("mull", P(x - 0.04, IN + 0.07), P(x + 0.04, IN + 0.07), y0, yy); }
        last = e;
      }
    });
    if (street) wall("stone", P(last), q, 0, HEAD);
  };
  const row = (first, count) => Array.from({ length: count }, (_, i) => first + i * MOD);

  /* ---------- the tower ---------- */
  const c5 = C(5), c0 = C(0), sEnd = c5[0] - MOD + CUT;
  face([WEST, NORTH], [WEST, SOUTH], row(0.98, 11), TOP);
  face([WEST, SOUTH], [sEnd - 0.2, SOUTH], row(1.9, 5), TOP);
  wall("stone", [sEnd - 0.2, SOUTH], [sEnd, c5[1]], 0, TOP);
  face([EAST, c0[1] - BAY - 0.6], [EAST, NORTH], row(0.92, 5), L(0), { street: false });
  wall("stone", [c0[0], c0[1] - BAY], [EAST, c0[1] - BAY - 0.6], 0, L(0));
  /* the north face steps down with the roof: granite for each step, and each bay as high as its own step */
  const starts = row(EAST - WEST - 51.7 + 0.7, 11);
  const stepOf = (u) => { for (let k = 0; k < 6; k++) if (u > C(k + 1)[0]) return k; return 6; };
  face([EAST, NORTH], [WEST, NORTH], starts, TOP, { street: false, tops: starts.map((s) => L(stepOf(EAST - s - BAY / 2))) });
  for (let k = 0; k <= 6; k++) wall("stone", [k ? C(k)[0] : EAST, NORTH], [k < 6 ? C(k + 1)[0] : WEST, NORTH], 0, L(k));

  /*
   * The sawtooth: six corners, each a bay of three facets round a cut corner, with a granite pier in the notch. The roof drops a
   * floor at each, and the wall of that floor runs back to the north face under a sloped edge of glass.
   */
  const IN8 = 0.8, T = IN8 * Math.tan(Math.PI / 8);
  for (let k = 5; k >= 0; k--) {
    const [u, v] = C(k), top = L(k), low = top - CAP, uw = u - MOD, s = [uw + CUT, v], a = [u - CUT, v], b = [u, v - CUT], c = [u, k ? v - MOD + CUT : v - BAY], q = seed++;
    win(s, a, SILL0, low, 2, q); win(a, b, SILL0, low, 1, q + 0.3); win(b, c, SILL0, low, 3, q + 0.6);
    if (k === 5) { wall("shop", s, a, 0, SILL0); wall("shop", a, b, 0, SILL0); wall("shop", b, c, 0, SILL0); }
    /* the pier in the notch between this corner and the next */
    if (k) wall("stone", c, [u + CUT, v - MOD], 0, L(k - 1));
    /* the sloped glass round the corner, back to the north face (to the pier for the last corner) */
    const s2 = [s[0], v - IN8], a2 = [a[0] - T, v - IN8], b2 = [u - IN8, b[1] - T], end = k ? [u, NORTH] : c, e2 = [u - IN8, end[1]];
    const slope = (p0, p1, p2, p3) => { const l = len(p0, p1) / 3.048; quad("slope", at(p0, low), at(p1, low), at(p2, top), at(p3, top), [[0, 0], [l, 0], [l, 1], [0, 1]]); };
    slope(s, a, a2, s2); slope(a, b, b2, a2); slope(b, end, e2, b2);
    /* the end of the slope against the granite */
    tri("stone", at(s, low), at(s2, top), at(s, top), [0, 0], [0.1, 0.1], [0, 0.1]);
    tri("stone", at(end, low), at(end, top), at(e2, top), [0, 0], [0, 0.1], [0.1, 0.1]);
    /* the top floor's wall over the next roof down */
    if (k) { const n = 12, dv = (c[1] - NORTH) / n; for (let i = 0; i < n; i++) win([u, c[1] - i * dv], [u, c[1] - (i + 1) * dv], L(k - 1), low, 2, 0.5 + i); }
    /* the roof of this step, inside its sloped edge, with a pale curb on the line where the glass starts */
    const west = k < 5 ? [uw, v + CUT] : [uw, SOUTH - 0.4];
    const edge = k ? [[uw, NORTH], e2, b2, a2, s2, s, west] : [[uw, NORTH], [EAST, NORTH], [EAST, c[1] - 0.6], c, e2, b2, a2, s2, s, west];
    flat("paver", k === 5 ? [[uw, NORTH], e2, b2, a2, s2, s, [sEnd - 0.2, SOUTH], [uw, SOUTH]] : edge, top);
    box("pale", u - IN8 - 0.45, u - IN8 - 0.1, top, top + 0.22, (k ? NORTH : c[1]) + 0.3, b2[1] - 0.4);
    /* small vents and a roof drain on each step, as the aerial shows */
    box("pale", uw + 1.3, uw + 2.2, top, top + 0.35, -9 + k * 2.6, -7.4 + k * 2.6); drum("dark", uw + 2.0, v - 6.5, 0.16, top, top + 0.06, 8);
  }
  /* the wall between the last step and the main roof, then the main roof, its curb and the penthouse */
  const um = C(6)[0]; { const n = 12, dv = (SOUTH - NORTH) / n; for (let i = 0; i < n; i++) win([um, SOUTH - i * dv], [um, SOUTH - (i + 1) * dv], L(5), TOP, 2, 0.5 + i); }
  flat("white", [[WEST, NORTH], [um, NORTH], [um, SOUTH], [WEST, SOUTH]], TOP, { s: 14 });
  box("white", WEST + 0.1, um - 0.1, TOP, TOP + 0.3, NORTH + 0.1, NORTH + 0.5); box("white", WEST + 0.1, um - 0.1, TOP, TOP + 0.3, SOUTH - 0.5, SOUTH - 0.1);
  box("white", WEST + 0.1, WEST + 0.5, TOP, TOP + 0.3, NORTH + 0.5, SOUTH - 0.5); box("white", um - 0.5, um - 0.1, TOP, TOP + 0.3, NORTH + 0.5, SOUTH - 0.5);
  /* the penthouse, granite walls as in a 2017 skyline photo, with two open wells in its roof */
  const PH = { u0: -60.3, u1: -50.2, v0: -13.0, v1: 9.9 }, wells = [[[-59.4, 0.0], [-58.0, 0.0], [-58.0, 2.9], [-59.4, 2.9]], [[-59.4, 3.2], [-58.0, 3.2], [-58.0, 4.6], [-59.4, 4.6]]];
  wall("stone", [PH.u0, PH.v1], [PH.u1, PH.v1], TOP, PENT); wall("stone", [PH.u1, PH.v1], [PH.u1, PH.v0], TOP, PENT); wall("stone", [PH.u1, PH.v0], [PH.u0, PH.v0], TOP, PENT); wall("stone", [PH.u0, PH.v0], [PH.u0, PH.v1], TOP, PENT);
  flat("white", [[PH.u0, PH.v0], [PH.u1, PH.v0], [PH.u1, PH.v1], [PH.u0, PH.v1]], PENT, { holes: wells });
  /* the inside of a sunken well: its four sides and its floor */
  const pit = (r, y1, depth, m = "dark") => { for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; wall(m, a, b, y1 - depth, y1); } flat(m, r, y1 - depth); };
  for (const w of wells) pit(w, PENT, 1.6);
  for (const [u0, u1, v0, v1, h] of [[-59.5, -58.3, -18.4, -17.2, 0.9], [-61.8, -61.0, -7.0, 1.0, 0.5], [-62.9, -61.4, 4.0, 5.5, 0.6], [-61.2, -59.9, 8.6, 9.6, 0.7], [-48.95 - 0.75, -49.2, 2.5, 7.0, 0.4], [-60.8, -52.3, -19.9, -19.75, 0.35]]) box("pale", u0, u1, TOP, TOP + h, v0, v1);
  for (let i = 0; i < 10; i++) { drum("dark", WEST + 1.7, NORTH + 2.7 + i * MOD, 0.17, TOP, TOP + 0.07, 8); }

  /* ---------- the east block and the link behind the atrium ---------- */
  face([BLOCK.e - 14.3, BLOCK.s], [BLOCK.e, BLOCK.s], row(0.75, 3), EB, { bayTop: 40.55, glassCap: false });
  face([BLOCK.e, BLOCK.s], [BLOCK.e, BLOCK.n], row(1.9, 4), EB, { bayTop: 40.55, glassCap: false });
  for (let j = 4; j >= 0; j--) {
    const [u, v] = D(j), s = [u, v - MOD + CUT], a = [u, v - CUT], b = [u + CUT, v], c = [u + MOD - CUT, v], q = seed++;
    win(s, a, SILL0, EB, 3, q); win(a, b, SILL0, EB, 1, q + 0.3); win(b, c, SILL0, EB, 2, q + 0.6);
    wall("stone", c, j ? [u + MOD, v + CUT] : [BLOCK.e - 14.3, BLOCK.s], 0, EB);
  }
  const d4 = D(4), n4 = [d4[0], d4[1] - MOD + CUT], l4 = [d4[0] - CUT, BLOCK.link];
  wall("stone", l4, n4, 0, EB);
  /* the link's south face: windows from side to side, floor over floor */
  { const n = 4, u0 = c0[0] - 0.7, w = (l4[0] - u0) / n; for (let i = 0; i < n; i++) win([u0 + i * w, BLOCK.link], [u0 + (i + 1) * w, BLOCK.link], SILL0, EB - 1.0, 2, 0.5 + i); wall("metal", [u0, BLOCK.link], l4, EB - 1.0, EB); }
  /* its north face on the alley, and the blank walls against 10 N Dearborn */
  wall("stone", [BLOCK.w, NORTH + 0.25], [EAST, NORTH + 0.25], 0, EB); for (let i = 0; i < 4; i++) { const u = BLOCK.w - 1.6 - i * 5.0; win([u, NORTH + 0.17], [u - 3.05, NORTH + 0.17], SILL0, EB - 1.0, 1, i); }
  wall("stone", [BLOCK.w, BLOCK.n], [BLOCK.w, NORTH + 0.25], 0, EB); wall("stone", [BLOCK.e, BLOCK.n], [BLOCK.w, BLOCK.n], 0, EB);
  /* a low parapet: a strip along each roof's edge, with a level top and an inner face */
  const parapet = (pts, w, m, y0, y1) => {
    const n = pts.length, inner = pts.map((p, i) => { const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], d1 = [p[0] - a[0], p[1] - a[1]], d2 = [b[0] - p[0], b[1] - p[1]], l1 = Math.hypot(...d1), l2 = Math.hypot(...d2), n1 = [d1[1] / l1, -d1[0] / l1], n2 = [d2[1] / l2, -d2[0] / l2], k = w / (1 + n1[0] * n2[0] + n1[1] * n2[1]); return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k]; });
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(m, at(pts[i], y1), at(pts[j], y1), at(inner[j], y1), at(inner[i], y1)); wall(m, inner[j], inner[i], y0, y1); }
    return inner;
  };
  const tooth = (j) => { const [u, v] = D(j); return [[u, v - MOD + CUT], [u, v - CUT], [u + CUT, v], [u + MOD - CUT, v]]; };
  /* the white roof takes in the northernmost corner; the block with the cooling fans has the other four */
  const SEAM = 4.3, cut = [D(3)[0], D(3)[1] - MOD + CUT], whiteEdge = [[c0[0] - 0.7, NORTH + 0.25], [c0[0] - 0.7, BLOCK.link], l4, ...tooth(4), cut, [cut[0], SEAM], [BLOCK.w, SEAM], [BLOCK.w, NORTH + 0.25]];
  const blockEdge = [cut, ...tooth(3).slice(1), ...tooth(2), ...tooth(1), ...tooth(0), [BLOCK.e - 14.3, BLOCK.s], [BLOCK.e, BLOCK.s], [BLOCK.e, BLOCK.n], [BLOCK.w, BLOCK.n], [BLOCK.w, SEAM], [cut[0], SEAM]];
  flat("white", parapet(whiteEdge, 0.35, "white", DECK, EB), DECK, { s: 14 });
  /* from the aerial's pixels to the plan, with its lean at this height taken off */
  const px = (x, y) => [-77.3 + x * 0.0667, -29.5 + y * 0.0667];
  const pits = [[[1062, 517], [1502, 517], [1502, 556], [1092, 560]], [[1202, 656], [1506, 652], [1506, 692], [1232, 699]], [[1272, 725], [1506, 719], [1506, 761], [1305, 765]]].map((r) => r.map(([x, y]) => px(x, y)));
  const fans = Array.from({ length: 7 }, (_, i) => px(1175 + i * 54.8, 606 - i * 0.7)), FAN = 1.52;
  const circle = ([u, v], r, n = 24) => Array.from({ length: n }, (_, i) => [u + r * Math.cos(i / n * 6.28319), v + r * Math.sin(i / n * 6.28319)]);
  flat("beige", parapet(blockEdge, 0.35, "pale", DECK, EB), DECK, { holes: [...pits, ...fans.map((f) => circle(f, FAN))] });
  const sunk = (r) => (THREE.ShapeUtils.isClockWise(r.map(([a, b]) => new THREE.Vector2(a, b))) ? [...r].reverse() : r);   // counterclockwise, so the walls face in
  /* three wells crossed by steel beams, with the units that stand in them */
  pits.forEach((r, i) => {
    pit(sunk(r), DECK, 2.6); const v0 = Math.min(...r.map((p) => p[1])), v1 = Math.max(...r.map((p) => p[1])), uw = Math.max(r[0][0], r[3][0]), ue = r[1][0], step = [3.7, 3.9, 4.2][i];
    for (let u = ue - step; u > uw + 0.3; u -= step) box("pale", u - 0.09, u + 0.09, DECK - 0.4, DECK - 0.08, v0 + 0.1, v1 - 0.1); box("pale", uw + 0.2, ue - 0.1, DECK - 0.42, DECK - 0.12, (v0 + v1) / 2 - 0.08, (v0 + v1) / 2 + 0.08);
    for (let u = uw + 1.2; u < ue - 2.4; u += 3.1) box("blade", u, u + 2.3, DECK - 2.6, DECK - 0.75, i ? v1 - 1.25 : v0 + 0.15, i ? v1 - 0.15 : v0 + 1.25);
  });
  /* seven cooling fans: a dark throat, six blades, a hub and a raised lip */
  fans.forEach((f, i) => {
    pit(sunk(circle(f, FAN)), DECK, 1.4); const o = circle(f, FAN + 0.14), n = circle(f, FAN);
    for (let a = 0; a < 24; a++) { const b = (a + 1) % 24; wall("pale", o[b], o[a], DECK, DECK + 0.25); wall("pale", n[a], n[b], DECK, DECK + 0.25); quad("pale", at(o[b], DECK + 0.25), at(o[a], DECK + 0.25), at(n[a], DECK + 0.25), at(n[b], DECK + 0.25)); }
    for (let b = 0; b < 6; b++) { const t = i * 0.37 + b * Math.PI / 3, P = (r, d) => [f[0] + r * Math.cos(t + d), f[1] + r * Math.sin(t + d)]; flat("blade", [P(0.25, 0), P(1.42, -0.17), P(1.42, 0.17), P(0.25, 0.7)], DECK - 0.35 - b * 0.012); }
    drum("pale", f[0], f[1], 0.3, DECK - 0.6, DECK - 0.15, 12);
  });
  /* the pipes and boxes on the north well, and what stands on the white roof */
  for (const [x, y, w] of [[1262, 548, 1.1], [1402, 530, 0.8]]) { const [u, v] = px(x, y); box("white", u - w / 2, u + w / 2, DECK - 0.1, DECK + 0.8, v - w / 2, v + w / 2); }
  { const [u, v] = px(1045, 187); box("pale", u - 0.8, u + 0.8, DECK, DECK + 0.5, v - 0.9, v + 0.9); flat("dark", [[u - 0.5, v - 0.6], [u + 0.5, v - 0.6], [u + 0.5, v + 0.6], [u - 0.5, v + 0.6]], DECK + 0.56); }
  for (const [x, y] of [[950, 281], [1000, 334], [1022, 334], [963, 82], [1032, 82]]) { const [u, v] = px(x, y); drum("pale", u, v, 0.25, DECK, DECK + 0.45, 10); }
  /* two slim vent pipes at the edge over the atrium */
  for (const [u, v] of [[D(3)[0] + 2, D(3)[1] - 1.2], [D(2)[0] + 2, D(2)[1] - 1.2]]) { drum("dark", u, v, 0.07, DECK, EB + 1.7, 8); box("dark", u - 0.07, u + 0.45, EB + 1.7, EB + 1.84, v - 0.07, v + 0.07); }

  /* ---------- the atrium ---------- */
  const PANE = 1.524;
  TIERS.forEach(([v, top, u0, u1], i) => {
    const low = top - RISE, y0 = i ? TIERS[i - 1][1] : 0, next = i < 3 ? TIERS[i + 1][0] : BLOCK.link - 0.3, n = Math.round((u1 - u0) / PANE), w = (u1 - u0) / n;
    wall("atrium", [u0, v], [u1, v], y0, low, 12.19, 6.1, i * 0.37);
    const s = n / 2; quad("slope", [u0, low, v], [u1, low, v], [u1, top, v - SLOPE], [u0, top, v - SLOPE], [[0, 0], [s, 0], [s, 1], [0, 1]]);
    flat("paver", [[u0, next], [u1, next], [u1, v - SLOPE], [u0, v - SLOPE]], top);
    /* the sloped ends that show past the buildings' corners */
    wall("atrium", [u1, v], [u1, next], y0, low, 12.19, 6.1); tri("atrium", [u1, low, v], [u1, low, v - SLOPE], [u1, top, v - SLOPE], [0, 0], [0.1, 0], [0.1, 0.2]); wall("atrium", [u1, v - SLOPE], [u1, next], low, top, 12.19, 6.1);
    /* mullions, and the bars across at the panes' joints */
    for (let k = 0; k <= n; k++) { const u = u0 + k * w; box("mull", u - 0.035, u + 0.035, y0, low, v, v + 0.11); }
    for (const y of i ? [y0 + 0.12, y0 + (low - y0) * 0.36, low] : [3.3, 6.05, 8.8, low]) box("mull", u0, u1, y - 0.05, y + 0.05, v, v + 0.16);
    /* the roof's low curb behind the glass */
    box("pale", u0, u1, top, top + 0.18, v - SLOPE - 0.3, v - SLOPE - 0.08);
  });
  /* the way in from Madison Street, since the renovation: assumed, a plain thin canopy over glass doors */
  box("metal", -24, -9, 3.42, 3.74, 24.62, 26.0); for (let i = 0; i < 6; i++) { const u = -22.4 + i * 2.35; box("shop", u, u + 1.9, 0, 2.75, 24.6, 24.72); box("mull", u + 0.92, u + 0.98, 0, 2.7, 24.72, 24.78); }

  /* ---------- one mesh per material ---------- */
  const group = new THREE.Group(); group.name = "three-first-national-plaza";
  for (const [name, g] of Object.entries(bins)) { if (!g.p.length) continue; const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.t, 2));
    const mesh = new THREE.Mesh(geo, mats[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); }
  group.position.set((THREE_FIRST_NATIONAL_PLAZA_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - THREE_FIRST_NATIONAL_PLAZA_CENTRE[1]) * M_LAT);
  group.rotation.y = TURN;
  return group;
}
