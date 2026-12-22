// Old Town Canvas: a proposed 36-story, 349-home tower on the north side of North Ave from Wells St to LaSalle Dr,
// Chicago (GREC Architects for Fern Hill; Planned Development 89, approved April 16, 2025; not built). For Chicago
// Cityscape's Development Map, and shareable like the library's other models.
//
// Where the numbers come from (all of them are in refs/measurements.json and old-town-canvas.md):
//   - Position: the lot's printed lengths (331.22 ft on North Ave, 87.42 ft on Wells) hung on Cook County's 2025 parcels
//     and turned 1.17 degrees with them; checked against the City's street centerlines. Good to about 0.5 m.
//   - Printed on the drawings: tower 214 ft long, wings 42 ft and 75 ft 3 in wide, wings 8 ft back from North Ave, podium
//     79 ft, roof 379 ft. Scaled from the drawings, +-1 ft: the other floors, the tower's depth, arches, bays, pool.
//   - Bays: 33 colored panels on North Ave and 10 on the short sides, counted on the color elevations. The north and west
//     faces aren't drawn in color, so they're assumed to match.
//   Assumed: the order of the colors (seeded), which side of a fin is warm, glass tones, brick bond, scrollwork design,
//   all planting, terrace furniture, dog-run equipment, rooftop units, lamps' exact places, storefront interiors.
//   Left out on purpose: signs and logos, balconies (no drawing shows one), the neighbors.
// 57,477 triangles, 19 materials (the check prints both).
//
// The design is GREC Architects'; nothing from their images is copied here: every texture is painted below.
// Coordinates are local meters, x east, z south, y up from the sidewalk, from `origin` ([lon, lat]). Inside, the model is
// laid out on the lot: u east along North Ave from the lot's south-west corner, v north from the lot line.
export const OLD_TOWN_CANVAS_CENTRE = [-87.6339, 41.91142];
export const OLD_TOWN_CANVAS_BBOX = [-87.63468, 41.91123, -87.63257, 41.91183];

const CORNER = [-55.5, 11.65];          // the lot's south-west corner from CENTRE, on the county's parcels
const TURN = 0.0204;                    // radians: the lot runs 1.17 degrees north of due east
const FT = 0.3048;

// floor heights in feet above the sidewalk, level 1 first (0, 79 and 379 printed, the rest scaled from the elevation)
const LEVELS = [0, 15.4, 25.8, 35.6, 45.8, 55.6, 65.8, 79, 88.7, 98.2, 107.8, 117.6, 127.5, 137.1, 146.9, 155.9, 165.7, 175.3,
  185, 194.7, 204.5, 214.1, 224, 233.8, 243.4, 252.7, 262.5, 272.2, 285.1, 295.7, 306.6, 317.3, 327.7, 338.7, 351.2, 365.4,
  379].map((f) => f * FT);
const lv = (n) => LEVELS[n - 1];
// the tower's glass line (the fins stand 0.35 m outside it, to the lot line)
const TW = 13.13, TE = 77.68, TS = 0.36, TN = 20.4;
const ROOF8 = 23.75, POD = lv(8), TOP = lv(37);

function shift(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(OLD_TOWN_CANVAS_CENTRE[0] - origin[0]) * KX, (origin[1] - OLD_TOWN_CANVAS_CENTRE[1]) * 111070];
}
// lot coordinates to local meters about origin
const lotToLocal = (origin) => {
  const [ox, oz] = shift(origin), c = Math.cos(TURN), s = Math.sin(TURN);
  return ([u, v]) => [ox + CORNER[0] + u * c - v * s, oz + CORNER[1] - u * s - v * c];
};
const flat = (r) => [...r, r[0]].flat();

// The ground the model stands on, as closed rings [x0, z0, ..., x0, z0]: the building, the court and the sidewalks, for
// clearing trees. It stops 0.6 m short of the neighbors on the north.
export function oldTownCanvasSite(origin = OLD_TOWN_CANVAS_CENTRE) {
  const P = lotToLocal(origin);
  return [flat([[-5, -5.3], [106.4, -5.3], [106.4, 47], [99.8, 47], [99.8, 42.5], [71, 42.5], [71, 25.9], [-5, 25.9]].map(P))];
}
// What it replaces: the Walgreens (OSM way 31250247), its outline drawn in by a meter so the rear building that shares its
// north edge (way 210684923) stays.
export function oldTownCanvasBuildingFootprints(origin = OLD_TOWN_CANVAS_CENTRE) {
  const [ox, oz] = shift(origin);
  return [flat([[-55.6, 10.3], [12.1, 9.1], [11.6, -14.6], [-56.1, -13.4]].map(([x, z]) => [x + ox, z + oz]))];
}

// ---- seeded chance ----
const hash = (a, b = 0, c = 0) => { let h = (a * 374761393 + b * 668265263 + c * 2147483647 + 1274126177) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; };

export function buildOldTownCanvas({ THREE, origin = OLD_TOWN_CANVAS_CENTRE } = {}) {
  const root = new THREE.Group(); root.name = "old-town-canvas";
  const lot = new THREE.Group(), [px, pz] = lotToLocal(origin)([0, 0]);
  lot.position.set(px, 0, pz); lot.rotation.y = TURN; root.add(lot);
  const C = (h) => new THREE.Color(h);

  // ---- painted textures ----
  const paint = (w, h, draw, repeat = true) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const rgb = (r, g, b) => `rgb(${r | 0},${g | 0},${b | 0})`;
  // running bond, 2.4 m square: 32 courses, 12 bricks a course
  const brickTex = paint(512, 512, (g, w, h) => {
    g.fillStyle = "#cfaa97"; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 32; r++) for (let i = -1; i < 12; i++) {
      const k = hash((i + 12) % 12, r, 3), t = 0.86 + 0.24 * k;
      g.fillStyle = rgb(214 * t, 156 * t - 6 * hash(i + 12, r, 5), 130 * t); g.fillRect(i * w / 12 + (r % 2) * w / 24 + 1.2, r * 16 + 1.2, w / 12 - 2.2, 13.8);
    }
  });
  // ribbed metal, 1.2 m: six ribs
  const ribTex = paint(256, 64, (g, w, h) => {
    for (let i = 0; i < 6; i++) { const x = i * w / 6; g.fillStyle = "#ffffff"; g.fillRect(x, 0, w / 6, h); g.fillStyle = "#a59c97"; g.fillRect(x + w / 10, 0, w / 15, h); g.fillStyle = "#c9c2be"; g.fillRect(x, 0, 5, h); }
  });
  // one window: frame, sash line, a sky that fades down it
  const paneTex = paint(128, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w * 0.35, h); s.addColorStop(0, "#ffffff"); s.addColorStop(0.45, "#dfe5e8"); s.addColorStop(1, "#b9c2c8");
    g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(255,255,255,.34)"; g.beginPath(); g.moveTo(w * 0.1, h); g.lineTo(w * 0.62, 0); g.lineTo(w * 0.95, 0); g.lineTo(w * 0.43, h); g.fill();
    g.fillStyle = "#6d6660"; g.fillRect(0, h * 0.74, w, 5);
    g.strokeStyle = "#5e554f"; g.lineWidth = 10; g.strokeRect(0, 0, w, h);
  }, false);
  // shop glass: a dim lit room, 4 m by 4 m
  const shopTex = paint(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#c3c9c8"); s.addColorStop(0.3, "#93a0a5"); s.addColorStop(1, "#66737a");
    g.fillStyle = s; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(250,232,196,${0.3 + 0.3 * hash(i, 1)})`; g.fillRect(i * 29 + 4, 26 + 9 * (i % 2), 20, 5); }
    for (let r = 0; r < 4; r++) for (let i = 0; i < 16; i++) { const k = hash(i, r, 9); g.fillStyle = `rgba(${90 + 110 * k | 0},${95 + 60 * hash(i, r, 4) | 0},${80 + 50 * k | 0},.33)`; g.fillRect(i * 16, 128 + r * 27 + 8 * k, 13, 20 - 8 * k); }
    g.fillStyle = "rgba(255,255,255,.12)"; g.beginPath(); g.moveTo(20, h); g.lineTo(130, 0); g.lineTo(190, 0); g.lineTo(80, h); g.fill();
  });
  const speck = (base, spots, n, size) => paint(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { g.fillStyle = spots[(hash(i, 7) * spots.length) | 0]; const r = size * (0.4 + hash(i, 8)); const x = hash(i, 1) * w, y = hash(i, 2) * h; for (const dx of [0, -w, w]) for (const dy of [0, -h, h]) if (x + dx > -r && x + dx < w + r && y + dy > -r && y + dy < h + r) { g.beginPath(); g.arc(x + dx, y + dy, r, 0, 7); g.fill(); } }
  });
  const sedumTex = speck("#7f9a5c", ["#6c8a4d", "#94ab68", "#5f7f4a", "#a3a865", "#8b8f5a", "#a9826a"], 420, 9);
  const tiles = (a, b, line, n) => paint(256, 256, (g, w) => {
    const s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = hash(i, j, 6) > 0.5 ? a : b; g.fillRect(i * s, j * s, s, s); }
    g.fillStyle = line; for (let i = 0; i < n; i++) { g.fillRect(i * s, 0, 2, w); g.fillRect(0, i * s, w, 2); }
  });
  const leafTex = speck("#cdd6bb", ["#f1f5e4", "#a7b592", "#e2ebcf", "#94a47f", "#dfe7c8", "#b7c3a0"], 1500, 6); leafTex.repeat.set(5, 3);
  const paverTex = tiles("#d3cbbd", "#c8bfb0", "#a69d8f", 4), walkTex = tiles("#cbc8c0", "#c5c2ba", "#aaa69e", 2);
  const waterTex = paint(256, 256, (g, w, h) => {
    g.fillStyle = "#54b7c9"; g.fillRect(0, 0, w, h); g.lineWidth = 3;
    for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(215,246,248,${0.15 + 0.3 * hash(i, 3)})`; const x = hash(i, 1) * w, y = hash(i, 2) * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 18, y - 12, x + 38, y + 4); g.stroke(); }
  });
  // The screen wall's metalwork: scrolls of our own, mirrored about the middle, over 4.16 m by 7.07 m
  const scrollTex = paint(512, 870, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = g.fillStyle = "#6b4738"; g.lineCap = "round";
    const curl = (x, y, r, a, dir, lw) => { g.lineWidth = lw; g.beginPath(); for (let i = 0; i <= 60; i++) { const t = i / 60, q = r * (1 - 0.86 * t), th = a + dir * t * 9.6; const X = x + q * Math.cos(th), Y = y + q * Math.sin(th); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); g.beginPath(); g.arc(x, y, lw * 0.95, 0, 7); g.fill(); };
    const leaf = (x, y, a, s) => { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(s * 0.5, -s * 0.45, s, 0); g.quadraticCurveTo(s * 0.5, s * 0.45, 0, 0); g.fill(); g.restore(); };
    for (const m of [1, -1]) {
      g.save(); g.translate(w / 2, 0); g.scale(m, 1);
      const rows = [70, 185, 385, 500, 620, 745];
      rows.forEach((y, i) => {
        const R = i % 2 ? 62 : 54;
        curl(74, y, R, i % 2 ? 2.6 : -0.4, i % 2 ? 1 : -1, 12); curl(182, y + 40, R * 0.92, i % 2 ? 0.4 : 3.4, i % 2 ? -1 : 1, 12);
        curl(130, y - 34, 27, 1, -1, 9); curl(228, y - 32, 25, 2, 1, 9); curl(18, y + 58, 22, 0, 1, 9);
        leaf(120, y + 8, 0.7, 46); leaf(140, y + 62, 2.3, 42); leaf(232, y + 88, -1.9, 40); leaf(20, y - 30, 0.9, 40);
        g.lineWidth = 9; g.beginPath(); g.moveTo(0, y + 95); g.quadraticCurveTo(70, y + 60, 128, y + 90); g.quadraticCurveTo(190, y + 118, 256, y + 82); g.stroke();
      });
      g.lineWidth = 9; g.beginPath(); g.moveTo(2, 0); g.lineTo(2, h); g.stroke();
      g.restore();
    }
    g.fillRect(0, h - 26, w, 26); g.fillRect(0, h - 118, w, 10);
    g.lineWidth = 22; g.strokeRect(0, 0, w, h);
  }, false);

  // ---- materials: matte throughout ----
  const M = {};
  const mat = (name, o = {}) => (M[name] = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, metalness: 0, vertexColors: true, ...o, name: `otc-${name}` }));
  mat("brick", { map: brickTex, roughness: 0.95 }); mat("metal", { roughness: 0.7 }); mat("rib", { map: ribTex, roughness: 0.75 });
  mat("shop", { map: shopTex }); mat("window", { map: paneTex }); mat("sedum", { map: sedumTex, roughness: 1 });
  mat("paver", { map: paverTex }); mat("walk", { map: walkTex, roughness: 0.95 }); mat("water", { map: waterTex, roughness: 0.6 });
  mat("plain"); mat("turf", { roughness: 1 });
  mat("clear", { transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
  mat("scroll", { map: scrollTex, alphaTest: 0.45, side: THREE.DoubleSide });
  // instanced looks: their color comes from each instance
  const inst = (name, o = {}) => mat(name, { vertexColors: false, ...o });
  inst("pane", { map: paneTex }); inst("panel", { side: THREE.DoubleSide }); inst("fin", { side: THREE.DoubleSide, roughness: 0.75 });
  inst("leaf", { map: leafTex, roughness: 1 }); inst("bark", { roughness: 1 }); inst("globe", { emissive: 0x5a574c });

  // ---- merged geometry, one batch per material ----
  const B = {};
  const bat = (m) => (B[m] ||= { p: [], n: [], t: [], c: [], i: [] });
  const V = (u, y, v) => [u, y, -v];
  const SCALE = { brick: 2.4, rib: 1.2, shop: 4, sedum: 5, paver: 2.4, walk: 3.2, water: 4 };
  const white = C("#ffffff"), cache = {}, col = (c) => (c?.isColor ? c : c ? (cache[c] ||= C(c)) : white);
  // a flat quad, A-B-C-D counterclockwise from outside; `face` flips it toward a point; `uv` = "fit" stretches the picture
  function quad(m, a, b, c, d, color, { toward, fit } = {}) {
    let U = [0, 1, 2].map((k) => b[k] - a[k]), W = [0, 1, 2].map((k) => d[k] - a[k]);
    let n = [U[1] * W[2] - U[2] * W[1], U[2] * W[0] - U[0] * W[2], U[0] * W[1] - U[1] * W[0]];
    if (toward && n[0] * (toward[0] - a[0]) + n[1] * (toward[1] - a[1]) + n[2] * (toward[2] - a[2]) < 0) { [b, d] = [d, b];[U, W] = [W, U]; n = n.map((x) => -x); }
    const L = Math.hypot(...n) || 1, lu = Math.hypot(...U) || 1, lw = Math.hypot(...W) || 1, q = bat(m), k = q.p.length / 3, s = SCALE[m] || 1, cc = col(color);
    const vert = Math.abs(U[1]) > Math.abs(W[1]);       // keep brick courses level when the quad was flipped
    for (const P of [a, b, c, d]) {
      q.p.push(...P); q.n.push(n[0] / L, n[1] / L, n[2] / L); q.c.push(cc.r, cc.g, cc.b);
      let tu = (P[0] * U[0] + P[1] * U[1] + P[2] * U[2]) / lu / s, tv = (P[0] * W[0] + P[1] * W[1] + P[2] * W[2]) / lw / s;
      if (fit) { tu = P === b || P === c ? 1 : 0; tv = P === c || P === d ? 1 : 0; } else if (vert) [tu, tv] = [tv, tu];
      q.t.push(tu, tv);
    }
    q.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  // a box in lot coordinates; `skip` names the faces left out (s n e w t b), the bottom always unless `under`
  function box(m, u0, u1, y0, y1, v0, v1, color, skip = "", under = false) {
    if (!skip.includes("s")) quad(m, V(u0, y0, v0), V(u1, y0, v0), V(u1, y1, v0), V(u0, y1, v0), color);
    if (!skip.includes("e")) quad(m, V(u1, y0, v0), V(u1, y0, v1), V(u1, y1, v1), V(u1, y1, v0), color);
    if (!skip.includes("n")) quad(m, V(u1, y0, v1), V(u0, y0, v1), V(u0, y1, v1), V(u1, y1, v1), color);
    if (!skip.includes("w")) quad(m, V(u0, y0, v1), V(u0, y0, v0), V(u0, y1, v0), V(u0, y1, v1), color);
    if (!skip.includes("t")) quad(m, V(u0, y1, v0), V(u1, y1, v0), V(u1, y1, v1), V(u0, y1, v1), color);
    if (under) quad(m, V(u0, y0, v1), V(u1, y0, v1), V(u1, y0, v0), V(u0, y0, v0), color);
  }
  const top = (m, u0, u1, v0, v1, y, color) => quad(m, V(u0, y, v0), V(u1, y, v0), V(u1, y, v1), V(u0, y, v1), color);
  // a wall to build on: side S N E W, at `at` (v for S and N, u for E and W); s runs along it, o out from it
  const wall = (side, at) => ({ side, at });
  const back = { S: "n", N: "s", E: "w", W: "e" };
  const span = (w, s0, s1, o0, o1) => w.side === "S" ? [s0, s1, w.at - o1, w.at - o0] : w.side === "N" ? [s0, s1, w.at + o0, w.at + o1] : w.side === "E" ? [w.at + o0, w.at + o1, s0, s1] : [w.at - o1, w.at - o0, s0, s1];
  const wbox = (m, w, s0, s1, y0, y1, o0, o1, color, skip = "", under = true) => { const [a, b, c, d] = span(w, s0, s1, o0, o1); box(m, a, b, y0, y1, c, d, color, back[w.side] + skip, under); };
  const pt = (w, s, y, o) => w.side === "S" ? V(s, y, w.at - o) : w.side === "N" ? V(s, y, w.at + o) : w.side === "E" ? V(w.at + o, y, s) : V(w.at - o, y, s);
  const rh = (w) => w.side === "S" || w.side === "E";
  const wquad = (m, w, s0, s1, y0, y1, o, color, fit = true) => { const [a, b] = rh(w) ? [s0, s1] : [s1, s0]; quad(m, pt(w, a, y0, o), pt(w, b, y0, o), pt(w, b, y1, o), pt(w, a, y1, o), color, { fit }); };

  // ---- colors ----
  const BR = "#ffffff", BRD = "#5b4a45", BAND = "#f1ded4", BZ = "#84553f", BZD = "#54342a", BZL = "#99664f", STONE = "#d8d2c6", ROOFC = "#dcd9d0";
  const tone = (a, b = 0, amp = 0.1) => 1 - amp / 2 + amp * hash(a, b, 77);
  const tint = (h, k) => C(h).multiplyScalar(k);

  // ======================== the tower's window wall ========================
  const panes = [], panels = [], finsL = [], finsR = [], coolL = [], coolR = [];         // [matrix, color]
  const mtx = (O, d, n, sx, sy, sz) => new THREE.Matrix4().makeBasis(new THREE.Vector3(...d).multiplyScalar(sx), new THREE.Vector3(0, sy, 0), new THREE.Vector3(...n).multiplyScalar(sz)).setPosition(...O);
  // the renderings' colors, dulled a little: each is moved a quarter of the way to the gray of its own brightness
  const dull = (hex, k = 0.26) => { const c = C(hex), g = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; return c.lerp(new THREE.Color(g, g, g), k); };
  const WARM = ["#ea9a36", "#f2b545", "#dd7a34", "#f5cc62", "#e88d33", "#dda545"].map((h) => dull(h)), COOL = ["#74bd97", "#98d0ae", "#4f9c8a", "#6ba0ba", "#b3dcc5", "#83c2b6"].map((h) => dull(h));
  const GREENS = ["#93c0a5", "#a8cfb4", "#79ab95", "#bcd9c8", "#88b7a8", "#b2c9c0", "#8fb2c0"].map((h) => dull(h)), DARK = ["#5d7a6c", "#567068", "#5a6f70"];
  const GLASS = ["#aebfc7", "#a2b5c0", "#bac8cd", "#98acb8", "#b5c1c3", "#a9bcbf"];
  /* What the glass reflects, painted, since the Development Map takes real shine off every model: a sky that pales with
     height and has soft clouds, over the dark, stepped outline of the buildings across the street. */
  const soft = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), e = (t) => t * t * (3 - 2 * t), a = e(x - i), b = e(y - j), h = (p, q) => hash(i + p, j + q, z); return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b; };
  const SKYLO = C("#86a3b6"), SKYHI = C("#cfe0eb"), CLOUD = C("#f4f7f8"), CITY = C("#566b78");
  const reflection = (s, y, id) => {
    const line = 24 + 30 * hash(Math.floor(s / 8.5 + id * 0.37), id, 90) ** 1.5, c = SKYLO.clone().lerp(SKYHI, Math.min(1, y / 112));
    const cloud = 0.65 * soft(s / 17 + y / 60, y / 13, 91 + id) + 0.35 * soft(s / 7, y / 6, 95 + id);
    c.lerp(CLOUD, 0.8 * Math.min(1, Math.max(0, (cloud - 0.46) / 0.24)));
    return y < line ? c.lerp(CITY, 0.72) : c;
  };
  // each side: right-handed along d (s from 0 to len), n outward; `mirror` puts the warm side of a fin on its far side
  const SIDES = {
    S: { O: [TW, TS], d: [1, 0, 0], n: [0, 0, 1], len: TE - TW, bays: 33, lead: 0.36, mirror: false, id: 1 },
    N: { O: [TE, TN], d: [-1, 0, 0], n: [0, 0, -1], len: TE - TW, bays: 33, lead: 0.36, mirror: false, id: 2 },
    E: { O: [TE, TS], d: [0, 0, -1], n: [1, 0, 0], len: TN - TS, bays: 10, lead: 0.74, mirror: false, id: 3 },
    W: { O: [TW, TN], d: [0, 0, 1], n: [-1, 0, 0], len: TN - TS, bays: 10, lead: 0.74, mirror: true, id: 4 },
  };
  const FIN_T = 0.15, FIN_D = 0.36, PANEL = 0.5;
  // what color a fin's side, a panel or a window has: slow drifts up and along the wall, broken by chance
  const pick = (list, a, b, c) => list[(hash(a, b, c) * list.length) | 0];
  function windowWall(S, from, to, { s0 = 0, s1 = S.len, screen = false } = {}) {
    const P = S.len / (S.bays + S.lead), at = (s, y, o) => [S.O[0] + S.d[0] * s + S.n[0] * o, y, -S.O[1] + S.d[2] * s + S.n[2] * o];
    const pos = (s) => (S.mirror ? S.len - s : s);        // the pattern starts at the south or west (or east) end
    const inside = (a, b) => (a + b) / 2 > s0 - 0.01 && (a + b) / 2 < s1 + 0.01;
    for (let f = from; f < to; f++) {
      const y0 = lv(f), y1 = lv(f + 1), h = y1 - y0, k = (f - 2) / 34, garage = f < 8;
      const pane = (a, b, i) => {
        let [p, q] = [pos(a), pos(b)]; if (p > q) [p, q] = [q, p];
        if (!inside(p, q)) return;
        if (screen) { quad("clear", at(p, y0, 0), at(q, y0, 0), at(q, y1, 0), at(p, y1, 0), "#cfe0e2"); return; }
        const r = hash(i, f, S.id * 10), c = r > 0.94 ? C("#c6c5ba") : C(pick(GLASS, i, f, S.id));
        c.multiplyScalar(0.9 + 0.16 * hash(i, f, 40 + S.id)); if (garage) c.lerp(C("#7b8a8a"), 0.7).multiplyScalar(0.86);
        c.lerp(reflection((p + q) / 2, (y0 + y1) / 2, S.id), garage ? 0.22 : 0.6);
        panes.push([mtx(at((p + q) / 2, (y0 + y1) / 2, 0), S.d, S.n, q - p, h, 1), c]);
      };
      pane(0, S.lead * P, 0);
      for (let i = 0; i < S.bays; i++) {
        const a = (S.lead + i) * P, b = a + PANEL; pane(b, a + P, i + 1);
        const p = pos((a + b) / 2); if (!inside(p, p)) continue;
        // the narrow panel: greens, with dark ones scattered in runs of two or three floors; navy among them on Wells
        const run = Math.floor((f + 3 * hash(i, S.id, 5)) / (2 + (hash(i, S.id, 6) * 2 | 0))), dk = hash(i, run, S.id + 60) < (garage ? 0.05 : 0.085);
        let c = dk ? C(pick(DARK, i, run, 61)) : pick(GREENS, i, f, 62 + S.id).clone().multiplyScalar(0.86 + 0.2 * hash(i, f, 63));
        if (!dk && S.id === 4 && hash(i, run, 64) < 0.3) c = C("#5b7689");
        if (garage && !dk) c.multiplyScalar(0.82);
        panels.push([mtx(at(p, (y0 + y1) / 2, 0.0), S.d, S.n, PANEL, h, 1), c]);
        // the fin at its near edge, the warm side with the front edge, and the cool side toward the panel. It keeps its colors for
        // one to three floors, and turns more golden with height
        const fr = 1 + (hash(i, S.id, 70) * 3 | 0), g = Math.floor((f + (hash(i, S.id, 71) * 3 | 0)) / fr), first = f === from || Math.floor((f - 1 + (hash(i, S.id, 71) * 3 | 0)) / fr) !== g;
        if (!first) continue;
        let e = f; while (e + 1 < to && Math.floor((e + 1 + (hash(i, S.id, 71) * 3 | 0)) / fr) === g) e++;
        const Y0 = lv(f), Y1 = lv(e + 1), swap = hash(i, g, 72 + S.id) < (S.id === 1 && f < 9 ? 0.45 : 0.1);
        const warm = (swap ? pick(COOL, i, g, 73) : pick(WARM, i, g, 74 + S.id)).clone(), cool = (hash(i, g, 75) < 0.1 ? pick(WARM, i, g, 76) : pick(COOL, i, g, 77 + S.id)).clone();
        warm.lerp(dull("#b65a26"), swap ? 0 : 0.4 * (1 - k)); if (garage) cool.multiplyScalar(0.85);
        const lw = S.mirror ? 1 : -1, fs = pos(a), mk = (list, dir, cc) => list.push([mtx(at(fs, (Y0 + Y1) / 2, FIN_D / 2), S.d, S.n, FIN_T, Y1 - Y0, FIN_D), cc]);
        mk(lw < 0 ? finsL : finsR, lw, warm); mk(lw < 0 ? coolR : coolL, -lw, cool);
      }
    }
  }
  // the projecting line at every floor: rust low down, orange at the top, from s0 to s1 along a side
  function floorLine(S, f, s0 = 0, s1 = S.len, y = lv(f)) {
    const D = 0.44, k = Math.max(0, (f - 2) / 35), n = Math.max(1, Math.round((s1 - s0) / 11));
    const w = S.id === 1 ? wall("S", TS) : S.id === 2 ? wall("N", TN) : S.id === 3 ? wall("E", TE) : wall("W", TW);
    const [b0] = S.id === 1 || S.id === 2 ? [TW] : [TS];
    for (let i = 0; i < n; i++) {
      const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n, c = C("#74402c").lerp(dull("#cf7a30"), Math.min(1, k * 0.95 + 0.3 * (hash(i, f, 80 + S.id) - 0.4)));
      const e0 = i ? 0 : s0 === 0 ? D : 0, e1 = i < n - 1 ? 0 : s1 === S.len ? D : 0;
      // the long sides run past the corners; the short ones stop at them
      const g0 = S.id < 3 ? e0 : 0, g1 = S.id < 3 ? e1 : 0;
      wbox("metal", w, b0 + a - g0, b0 + b + g1, y - 0.11, y + 0.11, 0, D, c, (S.id < 3 ? (i ? "w" : "") + (i < n - 1 ? "e" : "") : "sn"));
    }
  }
  const T35W = 21.4, T35E = 44.9, T35N = 10.85, T36E = 71.2;           // the terraces' inner lines, from the roof plan
  const SU = (u) => u - TW, NU = (u) => TE - u;
  windowWall(SIDES.S, 2, 35); windowWall(SIDES.S, 35, 36, { s0: SU(T35E) }); windowWall(SIDES.S, 36, 37, { s0: SU(T35E), s1: SU(T36E) });
  windowWall(SIDES.S, 35, 37, { s1: SU(T35E), screen: true }); windowWall(SIDES.S, 36, 37, { s0: SU(T36E), screen: true });
  windowWall(SIDES.N, 8, 35); windowWall(SIDES.N, 35, 36, { s1: NU(T35W) }); windowWall(SIDES.N, 36, 37, { s0: NU(T36E), s1: NU(T35W) });
  windowWall(SIDES.N, 35, 37, { s0: NU(T35W), screen: true }); windowWall(SIDES.N, 36, 37, { s1: NU(T36E), screen: true });
  windowWall(SIDES.W, 5, 35); windowWall(SIDES.W, 35, 37, { screen: true }); windowWall(SIDES.W, 2, 5, { s0: SIDES.W.len - 3.3 });
  windowWall(SIDES.E, 8, 36); windowWall(SIDES.E, 36, 37, { screen: true }); windowWall(SIDES.E, 2, 8, { s1: 3.3 });
  for (let f = 3; f <= 37; f++) {
    floorLine(SIDES.S, f); if (f > 8) floorLine(SIDES.N, f);
    floorLine(SIDES.W, f, 0, f < 6 ? 2.05 : undefined); floorLine(SIDES.E, f, 0, f < 9 ? 2.05 : undefined);
  }
  // corner posts, so the four walls meet in a solid edge
  for (const [u, v, y0] of [[TW, TS, lv(2)], [TE, TS, lv(2)], [TW, TN, lv(5)], [TE, TN, POD - 0.4]]) {
    const du = u === TW ? -1 : 1, dv = v === TS ? -1 : 1;
    box("metal", Math.min(u, u + du * 0.12), Math.max(u, u + du * 0.12), y0, TOP, Math.min(v, v + dv * 0.12), Math.max(v, v + dv * 0.12), dull("#b0672f"));
  }
  floorLine(SIDES.N, 8, 0, SIDES.N.len, POD - 0.02);

  // ======================== the tower's base ========================
  const BV = 0.95, LOW = 4.25;
  {
    const S = wall("S", BV), u0 = TW, u1 = TE;
    box("metal", TW - 0.1, TE + 0.1, LOW, lv(2) + 0.02, -0.3, 2.6, BZ, "n", true);              // the soffit and its edge
    wquad("shop", S, u0, u1, 0.45, LOW, -0.42, "#ffffff", false);
    const open = []; for (let i = 0; i < 10; i++) open.push([14.35 + i * 3.95, 17.45 + i * 3.95]);
    open.push([53.6, 60.9], [61.65, 68.7], [69.45, 76.75]);
    let s = u0 + 0.05;
    for (const [a, b] of [...open, [u1 - 0.05, 0]]) {
      wbox("brick", S, s, a, 0.5, LOW, -0.42, 0, BR, "", false); wbox("brick", S, s - 0.03, a + 0.03, 0, 0.5, -0.42, 0.04, BRD, "", false);
      if (b) {
        const lobby = b - a > 5, n = lobby ? 6 : 3;
        wbox("brick", S, a, b, 0, 0.45, -0.42, lobby ? -0.3 : -0.14, BRD, "ew", false);
        for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; wbox("metal", S, Math.max(a, x - 0.04), Math.min(b, x + 0.04), 0.45, LOW, -0.42, -0.32, BZD, "tb", false); }
        wbox("metal", S, a, b, 3.1, 3.2, -0.42, -0.34, BZD, "ew"); wbox("metal", S, a, b, LOW - 0.16, LOW, -0.42, -0.3, BZ, "ew");
      }
      s = b;
    }
    // the residents' entrance: a pair of doors under a small canopy (the middle wide bay)
    for (const x of [64.2, 65.18]) { wbox("metal", S, x, x + 0.92, 0.02, 2.55, -0.42, -0.27, BZD); wquad("shop", S, x + 0.11, x + 0.81, 0.3, 2.42, -0.24, "#e9efef", false); }
    box("metal", 62.6, 67.7, 3.32, 3.5, -0.5, 0.6, BZL, "", true);
    // the brick returns at both ends, behind the wings' line
    box("brick", TW, TW + 0.4, 0, LOW, BV, 2.6, BR, "n"); box("brick", TE - 0.4, TE, 0, LOW, BV, 2.6, BR, "n");
  }

  // ======================== brick walls ========================
  // piers, bands and recessed infill; bays = [[s0, s1], ...], rows = [[y0, y1, [mid lines]], ...]
  function baywall(w, s0, s1, y0, y1, bays, rows, { fill = "rib", fillColor = BZD, skipEnds = "", pier = BR, m = "brick", subM = "brick", subs = 3, subW = 0.34, bar = BZ } = {}) {
    let s = s0; const lo = w.side === "S" || w.side === "N" ? "w" : "s", hi = lo === "w" ? "e" : "n";
    for (const [i, [a, b]] of [...bays, [s1, 0]].entries()) { wbox(m, w, s, a, y0, y1, -0.42, 0, m === "brick" ? pier : tint(pier, tone(i, y0 | 0, 0.08)), (i === 0 ? lo : "") + (i === bays.length ? hi : ""), false); s = b; }
    for (const [i, [a, b]] of bays.entries()) {
      let y = y0;
      for (const [r0, r1] of [...rows, [y1, 0]]) { if (r0 - y > 0.02) wbox(m, w, a, b, y, r0, -0.42, -0.04, m === "brick" ? BAND : pier, lo + hi); y = r1; }
      for (const [j, [r0, r1, mids = []]] of rows.entries()) {
        const cw = (b - a - (subs - 1) * subW) / subs;
        for (let q = 0; q < subs; q++) {
          const x = a + q * (cw + subW);
          if (q) wbox(subM, w, x - subW, x, r0, r1, -0.42, -0.12, subM === "brick" ? BR : tint(pier, 0.92), "tb", false);
          const ys = [r0, ...mids, r1];
          for (let z = 0; z + 1 < ys.length; z++) wquad(fill, w, x, x + cw, ys[z], ys[z + 1], -0.36, tint(fillColor, tone(i * 9 + q, j * 5 + z, 0.16)), fill === "window");
          for (const z of mids) wbox("metal", w, x, x + cw, z - 0.13, z + 0.13, -0.42, -0.22, bar, lo + hi);
        }
      }
    }
  }
  // a brick wall with round arches: the front, the reveals, a raised ring, dark pier feet
  const SEG = 14;
  function archwall(w, s0, s1, y1, arches, { depth = 0.5, o = 0, ring = true } = {}) {
    const sh = new THREE.Shape(); sh.moveTo(s0, 0);
    for (const [c, r, sp] of arches) { sh.lineTo(c - r, 0); sh.lineTo(c - r, sp); for (let i = 1; i <= SEG; i++) { const t = Math.PI * (1 - i / SEG); sh.lineTo(c + r * Math.cos(t), sp + r * Math.sin(t)); } sh.lineTo(c + r, 0); }
    sh.lineTo(s1, 0); sh.lineTo(s1, y1); sh.lineTo(s0, y1); sh.closePath();
    const g = new THREE.ShapeGeometry(sh), q = bat("brick"), k = q.p.length / 3, a = g.attributes.position, n = pt({ side: w.side, at: 0 }, 0, 0, 1);
    for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); q.p.push(...pt(w, x, y, o)); q.n.push(...n); q.t.push(x / 2.4, y / 2.4); q.c.push(1, 1, 1); }
    const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) q.i.push(...(rh(w) ? [k + ix[i], k + ix[i + 1], k + ix[i + 2]] : [k + ix[i], k + ix[i + 2], k + ix[i + 1]]));
    for (const [c, r, sp] of arches) {
      const mid = pt(w, c, sp, o - depth / 2), arc = [[c - r, 0], ...Array.from({ length: SEG + 1 }, (_, i) => { const t = Math.PI * (1 - i / SEG); return [c + r * Math.cos(t), sp + r * Math.sin(t)]; }), [c + r, 0]];
      for (let i = 0; i + 1 < arc.length; i++) { const [p, z] = [arc[i], arc[i + 1]]; quad("brick", pt(w, p[0], p[1], o), pt(w, z[0], z[1], o), pt(w, z[0], z[1], o - depth), pt(w, p[0], p[1], o - depth), "#e6d2c8", { toward: mid }); }
      if (!ring) continue;
      for (const [r0, r1, pr, cc] of [[r + 0.04, r + 0.32, 0.07, "#d9b8a8"]]) for (let i = 0; i < SEG; i++) {
        const A = (rr, j, oo) => { const t = Math.PI * (1 - j / SEG); return pt(w, c + rr * Math.cos(t), sp + rr * Math.sin(t), oo); }, out = pt(w, c, sp, o + 9), far = pt(w, c + 60 * Math.cos(Math.PI * (1 - (i + 0.5) / SEG)), sp + 60 * Math.sin(Math.PI * (1 - (i + 0.5) / SEG)), o + pr / 2);
        quad("brick", A(r0, i, o + pr), A(r0, i + 1, o + pr), A(r1, i + 1, o + pr), A(r1, i, o + pr), cc, { toward: out });
        quad("brick", A(r1, i, o + pr), A(r1, i + 1, o + pr), A(r1, i + 1, o), A(r1, i, o), cc, { toward: far });
        quad("brick", A(r0, i, o + pr), A(r0, i + 1, o + pr), A(r0, i + 1, o), A(r0, i, o), cc, { toward: pt(w, c, sp, o + pr / 2) });
      }
    }
    let s = s0; for (const [c, r] of [...arches, [s1, 0]]) { wbox("brick", w, s, c - r, 0, 0.6, o - 0.2, o + 0.045, BRD, "", false); s = c + r; }
  }
  // shopfront glass in an arch: two mullions, a transom, sometimes a door
  function archglass(w, c, r, sp, door) {
    wquad("shop", w, c - r - 0.05, c + r + 0.05, 0.02, sp + r, -0.5, "#ffffff", false);
    wbox("metal", w, c - r, c + r, sp - 0.35, sp + 0.02, -0.5, -0.34, BZ, "ew"); wbox("metal", w, c - r, c + r, 0.0, 0.3, -0.5, -0.36, BZD, "ew", false);
    for (const x of [-r / 3, r / 3]) wbox("metal", w, c + x - 0.05, c + x + 0.05, 0.3, sp + Math.sqrt(r * r - x * x) + 0.1, -0.5, -0.38, BZD, "tb", false);
    if (door) { wbox("metal", w, c - 0.62, c + 0.62, 0.02, 2.75, -0.5, -0.31, BZD); wquad("shop", w, c - 0.48, c + 0.48, 0.3, 2.6, -0.28, "#eef3f3", false); }
  }

  // ---- the LaSalle wing ----
  const GN = 26.45, GE = 69.66, XE = 100.95, XV = 2.44, NV = 21.9, NC = 98.1, EV = 20.05, Y1 = 8.0, YB = 20.94;
  {
    const S = wall("S", XV), E = wall("E", XE), N = wall("N", NV), sc = [81.49, 86.96, 92.45, 97.9], ec = [5.45, 10.85, 16.25];
    const rows = [[8.25, 13.6, [11.0]], [14.15, 20.4, [17.3]]];
    archwall(S, 78.0, XE, Y1, sc.map((c) => [c, 2.18, 4.89])); archwall(E, XV, EV, Y1, ec.map((c) => [c, 2.12, 4.95]));
    sc.forEach((c, i) => archglass(S, c, 2.18, 4.89, i === 3)); ec.forEach((c, i) => archglass(E, c, 2.12, 4.95, i === 1));
    baywall(S, 78.0, XE, Y1, YB, sc.map((c) => [c - 2.1, c + 2.1]), rows); baywall(E, XV, EV, Y1, YB, ec.map((c) => [c - 2.05, c + 2.05]), rows);
    wbox("brick", S, 78.0, XE + 0.08, 7.72, 8.02, 0, 0.08, "#e3c6b8"); wbox("brick", E, XV, EV, 7.72, 8.02, 0, 0.08, "#e3c6b8", "s");
    // the re-entrant corner, then the driveway front: five bays, two loading doors (north elevation)
    const nb = [0, 1, 2, 3, 4].map((i) => [71.3 + i * 5.42, 76.15 + i * 5.42]);
    wbox("brick", wall("N", EV), NC, XE, 0, YB, -0.4, 0, BR, "", false); wbox("brick", wall("E", NC), EV, NV, 0, YB, -0.4, 0, BR, "sn", false);
    baywall(N, GE, NC, 0, YB, nb, [[4.95, 7.4], [7.85, 13.45, [10.8]], [14.1, 20.4, [17.3]]]);
    wbox("brick", N, GE, NC + 0.03, 0, 0.6, 0, 0.045, BRD, "", false);
    dockdoor(N, 76.95, 81.25, 4.1); dockdoor(N, 82.35, 88.85, 4.1);
    wbox("metal", N, 91.5, 92.6, 0.05, 2.3, 0, 0.08, BZD);
    // the bronze metal story
    const metal = (w, s0, s1, bays) => { baywall(w, s0, s1, YB + 0.22, POD, bays, [[YB + 0.6, POD - 0.4]], { m: "metal", subM: "metal", pier: BZL, subs: 3, subW: 0.42, fillColor: "#43291f" }); wbox("metal", w, s0 - (w.side === "S" ? 0 : 0), s1, YB, YB + 0.24, -0.4, 0.1, BZD); wbox("metal", w, s0, s1, POD - 0.12, POD + 0.1, -0.45, 0.1, BZD); };
    metal(S, 78.0, XE + 0.1, sc.map((c) => [c - 2.1, c + 2.1])); metal(E, XV, EV, ec.map((c) => [c - 2.05, c + 2.05])); metal(N, GE, NC, nb);
    for (const [w, a, b] of [[wall("N", EV), NC, XE], [wall("E", NC), EV, NV]]) { wbox("metal", w, a, b, YB, POD, -0.4, 0.03, BZL, "", false); wbox("metal", w, a, b, POD - 0.12, POD + 0.1, -0.45, 0.12, BZD); }
    // the garage elevator's housing
    box("metal", 92.1, NC - 0.05, ROOF8, 25.69, 18.6, NV - 0.05, BZ); box("metal", 92.0, NC + 0.05, 25.6, 25.75, 18.5, NV + 0.05, BZD, "", true);
  }
  function dockdoor(w, a, b, h) {
    wbox("metal", w, a - 0.14, b + 0.14, 0, h + 0.2, 0, 0.12, BZD, "", false); wquad("rib", w, a, b, 0.05, h, 0.15, "#a79b91", false);
    for (let i = 1; i < 5; i++) wbox("metal", w, a, b, h * i / 5 - 0.03, h * i / 5 + 0.03, 0.12, 0.19, "#8d8279", "ew");
  }

  // ---- the garage behind the tower: ribbed bronze over a brick base ----
  {
    const N = wall("N", GN), E = wall("E", GE), W = wall("W", TW);
    const ribs = (w, a, b, y0) => {
      wquad("rib", w, a, b, y0, POD - 0.16, 0, "#a87058", false);
      const n = Math.round((b - a) / 1.95); for (let i = 0; i <= n; i++) { const s = a + 0.06 + (b - a - 0.12) * i / n; wbox("metal", w, s - 0.06, s + 0.06, y0, POD, 0, 0.13, BZL, "tb", false); }
      for (const y of [3, 4, 5, 6, 7].map(lv)) if (y > y0) wbox("metal", w, a, b, y - 0.06, y + 0.06, 0, 0.09, BZD);
      wbox("metal", w, a, b, POD - 0.16, POD + 0.1, -0.35, 0.16, BZD);
    };
    ribs(N, TW, GE, 4.69); ribs(E, NV, GN, 4.69); ribs(W, TN, GN, 13.7);
    wquad("brick", N, TW, GE, 0, 4.69, 0, BR, false); wquad("brick", E, NV, GN, 0, 4.69, 0, BR, false);
    for (const [w, a, b] of [[N, TW, GE], [E, NV, GN]]) wbox("brick", w, a, b, 4.5, 4.75, 0, 0.1, "#e3c6b8");
    dockdoor(E, 22.5, 26.0, 3.9);                                                               // the garage's way in
    for (const u of [61, 53.1, 45.2, 37.3, 29.4, 21.5]) wbox("brick", N, u - 0.3, u + 0.3, 0, 4.5, 0, 0.09, BR, "t", false);        // brick pilasters
  }

  // ---- the Wells wing ----
  {
    const S = wall("S", XV), W = wall("W", 0.1), yt = 14.42, sb = [[1.85, 6.05], [7.35, 11.55]], wb = [0, 1, 2, 3].map((i) => [3.0 + i * 5.2, 7.05 + i * 5.2]);
    const rows = [[5.2, 13.45, [7.72, 10.72]]], o = { fill: "window", fillColor: "#8397a0" };
    baywall(S, 0.1, 13.2, 4.05, yt, sb, rows, o); baywall(W, XV, 23.7, 4.05, yt, wb, rows, o);
    // the last stretch on Wells: a plain recessed wall with a service door (west elevation)
    wbox("brick", W, 23.7, GN, 0, yt, -0.5, -0.2, "#f3e6df", "sn", false); wbox("metal", W, 24.8, 25.9, 0.1, 2.5, -0.2, -0.12, BZD); wbox("brick", W, 26.05, GN, 0, yt, -0.5, 0, BR, "n", false);
    wbox("brick", wall("N", GN), 0.1, TW, 0, yt, -0.4, 0, "#f3e6df", "ew", false);
    for (const [w, bays, a, b] of [[S, sb, 0.1, 13.2], [W, wb, XV, 23.7]]) {
      let s = a;
      for (const [k, [p, q]] of [...bays, [b, 0]].entries()) { wbox("brick", w, s, p, 0.6, 4.05, -0.42, 0, BR, "", false); wbox("brick", w, k ? s - 0.03 : s, k < bays.length ? p + 0.03 : p, 0, 0.6, -0.42, 0.045, BRD, "", false); s = q; }
      for (const [k, [p, q]] of bays.entries()) {
        const door = w === S && k === 0;
        wquad("shop", w, p, q, 0.0, 4.05, -0.4, "#ffffff", false);
        if (!door) wbox("brick", w, p, q, 0, 0.45, -0.42, -0.15, BRD, "ew", false);
        wbox("metal", w, p, q, 3.0, 3.14, -0.42, -0.26, BZ, "ew"); wbox("metal", w, p, q, 3.85, 4.07, -0.42, -0.2, BZ, "ew");
        for (let i = 0, n = door ? 4 : 2; i <= n; i++) { const x = p + (q - p) * i / n; wbox("metal", w, Math.max(p, x - 0.05), Math.min(q, x + 0.05), 0, 3.9, -0.42, -0.28, BZ, "tb", false); }
        if (door) { const m = (p + q) / 2; for (const x of [m - 1.0, m + 0.04]) { wbox("metal", w, x, x + 0.96, 0.02, 2.62, -0.42, -0.22, BZ); wquad("shop", w, x + 0.12, x + 0.84, 0.28, 2.48, -0.19, "#f3f6f5", false); } }
      }
      wbox("brick", w, a, b, 4.62, 4.9, 0, 0.06, "#e3c6b8", w === W ? "s" : ""); wbox("metal", w, w === S ? 0 : a, w === W ? GN : b, yt, 14.76, -0.45, 0.12, BZ);
    }
    wbox("metal", wall("N", GN), 0, TW, yt, 14.76, -0.45, 0.02, BZ);
  }

  // ---- the LaSalle screen wall and its beam over the driveway ----
  const SW0 = 29.4, SW1 = 46.9, SWT = 7.7, arches = [[32.65, 2.08, 4.99], [38.15, 2.08, 4.99], [43.7, 2.08, 4.99]];
  {
    const E = wall("E", XE), W = wall("W", XE - 1.1);
    archwall(E, SW0, SW1, SWT, arches, { depth: 0.55 }); archwall(W, SW0, SW1, SWT, arches, { depth: 0.55 });
    for (const [side, at] of [["S", SW0], ["N", SW1]]) wquad("brick", wall(side, at), XE - 1.1, XE, 0, SWT, 0, BR, false);
    box("brick", XE - 1.0, XE - 0.06, 6.64, SWT - 0.02, EV, SW0, BAND, "sn", true);
    box("plain", XE - 1.18, XE + 0.08, SWT - 0.02, SWT + 0.14, EV + 0.05, SW1 + 0.08, "#c79f8d", "", true);
    for (const [c, r, sp] of arches) {
      const u = XE - 0.55, y1 = sp + r; quad("scroll", V(u, 0.05, c - r), V(u, 0.05, c + r), V(u, y1, c + r), V(u, y1, c - r), BR, { fit: true });
      box("metal", u - 0.09, u + 0.09, sp - 0.32, sp, c - r, c + r, BZ, "sn", true); box("metal", u - 0.06, u + 0.06, 0, 0.16, c - r, c + r, BZD, "sn");
    }
  }

  // ======================== roofs ========================
  const parapet = (m, u0, u1, v0, v1, y0, y1, c, t = 0.3) => { box(m, u0, u1, y0, y1, v0, v0 + t, c); box(m, u0, u1, y0, y1, v1 - t, v1, c); box(m, u0, u0 + t, y0, y1, v0 + t, v1 - t, c, "sn"); box(m, u1 - t, u1, y0, y1, v0 + t, v1 - t, c, "sn"); };
  const bed = (u0, u1, v0, v1, y, h = 0.14) => { box("plain", u0, u1, y, y + h, v0, v1, "#b9b2a4", "t"); top("sedum", u0, u1, v0, v1, y + h, white); };
  const planter = (u0, u1, v0, v1, y, h = 0.5) => { box("metal", u0, u1, y, y + h, v0, v1, BZ, "t"); top("sedum", u0, u1, v0, v1, y + h - 0.02, "#9db07d"); };
  const rail = (u0, v0, u1, v1, y) => { const alongU = Math.abs(u1 - u0) > Math.abs(v1 - v0), t = 0.03; quad("clear", V(u0, y + 0.08, v0), V(u1, y + 0.08, v1), V(u1, y + 1.02, v1), V(u0, y + 1.02, v0), "#d5e4e4"); box("metal", u0 - (alongU ? 0 : t), u1 + (alongU ? 0 : t), y + 1.02, y + 1.09, v0 - (alongU ? t : 0), v1 + (alongU ? t : 0), BZD, "", true); };
  const shrubs = [], blob = (u, y, v, sx, sy, sz, c, i) => shrubs.push([new THREE.Matrix4().compose(new THREE.Vector3(...V(u, y, v)), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 6.28 * hash(i, 5)), new THREE.Vector3(sx, sy, sz)), C(c).multiplyScalar(0.85 + 0.3 * hash(i, 6))]);
  const SHRUB = ["#8fb068", "#a5c475", "#7da05f", "#b6c884", "#c3c27c"], FLOWER = ["#d08a6a", "#dcaa72", "#c48a94", "#dcc678"];
  const row = (u0, u1, v0, v1, y, n, h, seed, flowers = 0.15) => { for (let i = 0; i < n; i++) { const a = hash(i, seed, 1), f = hash(i, seed, 3) < flowers, r = 0.32 + 0.2 * hash(i, seed, 4); blob(u0 + (u1 - u0) * (i + 0.2 + 0.6 * a) / n, y + h * 0.35, v0 + (v1 - v0) * (0.2 + 0.6 * hash(i, seed, 2)), r * 1.15, h * (0.6 + 0.4 * a), r, pick(f ? FLOWER : SHRUB, i, seed, 7), i + seed * 100); } };
  const table = (u, v, y) => { box("plain", u - 0.45, u + 0.45, y + 0.7, y + 0.76, v - 0.45, v + 0.45, "#e9e4d8", "", true); box("metal", u - 0.05, u + 0.05, y, y + 0.7, v - 0.05, v + 0.05, BZD, "t"); for (const [a, b] of [[-0.85, 0], [0.85, 0], [0, 0.85], [0, -0.85]]) box("plain", u + a - 0.22, u + a + 0.22, y, y + 0.45, v + b - 0.22, v + b + 0.22, "#8f8a80"); };
  const lounger = (u, v, y, c = "#efe9dc") => { box("plain", u - 0.33, u + 0.33, y + 0.1, y + 0.36, v - 0.95, v + 0.55, c); quad("plain", V(u - 0.33, y + 0.36, v + 0.4), V(u + 0.33, y + 0.36, v + 0.4), V(u + 0.33, y + 0.85, v + 0.95), V(u - 0.33, y + 0.85, v + 0.95), c); quad("plain", V(u + 0.33, y + 0.3, v + 0.46), V(u - 0.33, y + 0.3, v + 0.46), V(u - 0.33, y + 0.85, v + 0.98), V(u + 0.33, y + 0.85, v + 0.98), c); };
  const umbrella = (u, v, y, c) => { box("metal", u - 0.04, u + 0.04, y, y + 2.3, v - 0.04, v + 0.04, BZD, "t"); const P = Array.from({ length: 8 }, (_, i) => [u + 1.4 * Math.cos(i * 0.7854), v + 1.4 * Math.sin(i * 0.7854)]); P.forEach(([a, b], i) => { const [p, q] = P[(i + 1) % 8], A = V(a, y + 2.15, b), D = V(p, y + 2.15, q), T = V(u, y + 2.7, v); quad("plain", A, D, T, T, c, { toward: V((a + p) / 2, 999, (b + q) / 2) }); }); };
  const ac = (u, v, y, w = 2.4, d = 2.0, h = 1.6) => { box("plain", u - w / 2, u + w / 2, y + 0.2, y + h, v - d / 2, v + d / 2, "#c4c6c4"); box("plain", u - w / 2 + 0.15, u + w / 2 - 0.15, y, y + 0.2, v - d / 2 + 0.1, v + d / 2 - 0.1, "#5f6160", "t"); box("plain", u - w * 0.32, u + w * 0.32, y + h, y + h + 0.16, v - d * 0.36, v + d * 0.36, "#4e5355"); };
  // Wells wing: green roof, the dog run, green roof (roof plan)
  {
    const y = 13.98; top("plain", 0.4, TW, 2.8, 26.1, y, ROOFC);
    bed(1.3, 11.8, 3.6, 13.0, y); bed(1.3, 12.6, 22.6, 25.3, y);
    top("turf", 1.3, 12.6, 13.6, 22.1, y + 0.05, "#86a662"); box("plain", 1.3, 4.2, y, y + 0.09, 13.6, 22.1, "#c9bca4", "");
    rail(1.2, 13.45, 12.7, 13.45, y); rail(1.2, 22.25, 12.7, 22.25, y); rail(1.2, 13.45, 1.2, 22.25, y);
    for (const v of [15.5, 17.2]) { box("plain", 7.0, 9.0, y + 0.45, y + 0.55, v - 0.05, v + 0.05, "#d9a441", "", true); for (const u of [7, 9]) box("plain", u - 0.05, u + 0.05, y, y + 0.9, v - 0.05, v + 0.05, "#e8e2d2"); }
    quad("plain", V(8.2, y + 0.06, 19.0), V(9.8, y + 0.8, 19.0), V(9.8, y + 0.8, 20.0), V(8.2, y + 0.06, 20.0), "#b8623f", { toward: V(9, 99, 19.5) }); quad("plain", V(9.8, y + 0.8, 19.0), V(11.4, y + 0.06, 19.0), V(11.4, y + 0.06, 20.0), V(9.8, y + 0.8, 20.0), "#b8623f", { toward: V(9, 99, 19.5) });
    for (const [a, b] of [[2.2, 15], [2.2, 20.4]]) box("plain", a, a + 0.5, y + 0.09, y + 0.5, b, b + 1.7, "#8b6b4c");
    row(1.6, 12.3, 22.8, 25.1, y + 0.14, 12, 0.5, 11); row(1.6, 11.5, 3.9, 6.2, y + 0.14, 9, 0.45, 12); row(1.6, 11.5, 8, 12.6, y + 0.14, 10, 0.45, 13);
  }
  // the garage roof: residents' terraces along the tower, green roof beyond
  {
    const y = ROOF8; top("plain", TW, GE + 0.02, TN, GN - 0.3, y, ROOFC); top("plain", GE + 0.02, 78, TN, NV - 0.3, y, ROOFC);
    bed(15, 68, 23.7, 25.7, y); top("paver", 16.4, 62.4, TN + 0.06, 23.2, y + 0.06, white); bed(63, 68, 20.9, 23.7, y);
    rail(16.4, 23.3, 62.4, 23.3, y + 0.06);
    for (let i = 0; i <= 8; i++) { const u = 16.4 + i * 5.75; box("metal", u - 0.05, u + 0.05, y, y + 1.9, TN, 23.2, BZ); if (i < 8) { planter(u + 0.4, u + 1.9, 22.5, 23.0, y + 0.06, 0.45); row(u + 0.4, u + 1.9, 22.5, 23.0, y + 0.45, 3, 0.45, 20 + i); if (i % 2) table(u + 3.9, 21.7, y + 0.06); else { lounger(u + 3.5, 22.0, y + 0.06); lounger(u + 4.6, 22.0, y + 0.06, "#d8cdb8"); } } }
    row(15.4, 67.6, 23.9, 25.5, y + 0.14, 34, 0.45, 30);
  }
  // the LaSalle wing's roof
  {
    const y = ROOF8; top("plain", 78.0, XE - 0.4, XV + 0.4, EV - 0.3, y, ROOFC); top("plain", 78.0, NC - 0.3, EV - 0.3, NV - 0.3, y, ROOFC);
    top("paver", 78.1, 80.6, 3.2, 20.6, y + 0.06, white); rail(80.7, 3.2, 80.7, 20.6, y + 0.06);
    for (const v of [8.9, 14.7]) box("metal", 78.0, 80.65, y, y + 1.9, v - 0.05, v + 0.05, BZ);
    for (const v of [4.6, 10.6, 16.6]) { table(79.4, v + 1, y + 0.06); planter(78.5, 80.2, v + 2.6, v + 3.1, y + 0.06, 0.45); row(78.5, 80.2, v + 2.6, v + 3.1, y + 0.4, 3, 0.45, 40 + v); }
    bed(80.95, 91.2, 3.6, 20.8, y); bed(91.2, 99.8, 3.6, 12.6, y);
    row(81.4, 90.8, 4, 9, y + 0.14, 10, 0.5, 45); row(81.4, 90.8, 10, 20.4, y + 0.14, 14, 0.5, 46); row(91.4, 99.4, 4, 12.2, y + 0.14, 13, 0.5, 47);
    for (const [u, v] of [[93.4, 15.2], [96.4, 15.2], [99, 15.2]]) ac(u, v, y, 2.1, 2.4, 1.5);
  }
  // the top: terraces on 35 (west and south-west, with the pool) and 36 (east), the roof on 37
  {
    const y = lv(35) + 0.05, z = lv(36) + 0.05, r = TOP + 0.02;
    top("paver", TW, T35W, TS, TN, y, white); top("paver", T35W, T35E, TS, T35N, y, white); top("paver", T36E, TE, TS, TN, z, white);
    // the glass fronts that face the terraces
    const front = (w, s0, s1, y0, y1, n) => { const p = (s1 - s0) / n; const ys = y0 < z - 1 ? [y0, z, y1] : [y0, y1]; for (let k = 0; k + 1 < ys.length; k++) for (let i = 0; i < n; i++) wquad("window", w, s0 + i * p, s0 + (i + 1) * p, ys[k], ys[k + 1], 0, tint("#9db3bd", tone(i, k, 0.18))); for (let i = 0; i <= n; i++) { const s = Math.min(s1 - 0.12, Math.max(s0 + 0.12, s0 + i * p)); wbox("metal", w, s - 0.06, s + 0.06, y0, y1, 0, 0.12, BZ, "tb", false); } for (const q of ys.slice(1)) wbox("metal", w, s0 + 0.04, s1 - 0.04, q - 0.2, q - 0.02, 0, 0.18, "#b0672f"); };
    front(wall("W", T35W), T35N, TN, y, r, 5); front(wall("S", T35N), T35W, T35E, y, r, 12); front(wall("W", T35E), TS, T35N, y, r, 5); front(wall("E", T36E), TS, TN, z, r, 10);
    // the pool, 50 by 14 ft, with a low curb, chairs and shade
    box("plain", 22.5, 38.3, y, y + 0.16, 2.9, 7.7, "#e6e0d3", "t"); for (const [a, b, c, d] of [[22.5, 38.3, 2.9, 3.18], [22.5, 38.3, 7.42, 7.7], [22.5, 22.78, 3.18, 7.42], [38.02, 38.3, 3.18, 7.42]]) top("plain", a, b, c, d, y + 0.16, "#e6e0d3"); top("water", 22.78, 38.02, 3.18, 7.42, y + 0.1, white);
    for (let i = 0; i < 9; i++) lounger(23.4 + i * 1.65, 9.0, y, i % 3 ? "#f1ece0" : "#d98a45"); for (const u of [25.0, 30.0, 35.0]) umbrella(u, 9.4, y, "#e9dfc8");
    for (const v of [3, 8, 13, 17.5]) table(15.4, v, y); umbrella(15.4, 8, y, "#d98a45"); umbrella(15.4, 17.5, y, "#e9dfc8");
    planter(18.6, 19.4, 2, 9.5, y); planter(18.6, 19.4, 11.5, 18.5, y); planter(39.8, 44.2, 1.0, 1.9, y); planter(23, 38, 1.0, 1.7, y);
    row(18.6, 19.4, 2, 9.5, y + 0.45, 3, 0.6, 50); for (let i = 0; i < 10; i++) blob(19, y + 0.6, i < 5 ? 2.6 + i * 1.5 : 12 + (i - 5) * 1.45, 0.5, 0.6, 0.55, pick(SHRUB, i, 51, 1), 510 + i); row(39.8, 44.2, 1.0, 1.9, y + 0.45, 7, 0.6, 52); row(23, 38, 1.0, 1.7, y + 0.45, 18, 0.5, 53, 0.3);
    box("plain", 40.2, 43.6, y, y + 0.42, 8.4, 9.2, "#cfc6b4"); box("plain", 40.2, 41.0, y, y + 0.42, 5.4, 8.4, "#cfc6b4", "n"); box("metal", 41.6, 42.8, y, y + 0.35, 6.4, 7.4, BZD);
    for (const v of [3.2, 10.4, 17]) table(74.6, v, z); planter(72, 72.6, 5.5, 8.5, z); planter(72, 72.6, 12.4, 15.2, z); for (let i = 0; i < 6; i++) blob(72.3, z + 0.6, i < 3 ? 6 + i : 12.8 + (i - 3), 0.45, 0.6, 0.5, pick(SHRUB, i, 54, 1), 540 + i); lounger(75.6, 6.8, z); lounger(76.6, 6.8, z); lounger(75.6, 13.8, z); lounger(76.6, 13.8, z);
    // the roof itself
    top("plain", T35W, T36E, T35N, TN, r, ROOFC); top("plain", T35E, T36E, TS, T35N, r, ROOFC);
    bed(46.2, 69.8, 0.9, 2.4, r); bed(46.2, 69.8, 4.0, 6.4, r); bed(61.0, 69.8, 6.4, 9.8, r);
    row(46.6, 69.4, 4.2, 6.2, r + 0.14, 16, 0.4, 55); row(61.3, 69.5, 6.6, 9.6, r + 0.14, 8, 0.4, 56);
    // the mechanical screen (open to the sky, cooling units inside) and the elevator housing
    const m0 = 21.8, m1 = 70.8, n0 = 11.0, n1 = 19.9, my = lv(37) + 2.56;
    for (const [w, a, b] of [[wall("S", n0), m0, m1], [wall("N", n1), m0, m1], [wall("W", m0), n0, n1], [wall("E", m1), n0, n1]]) { wquad("rib", w, a, b, r, my, 0, "#a5796a", false); const n = Math.round((b - a) / 3); for (let i = 0; i <= n; i++) { const s = Math.min(b - 0.06, Math.max(a + 0.06, a + (b - a) * i / n)); wbox("metal", w, s - 0.06, s + 0.06, r, my, 0, 0.1, BZL, "tb", false); } }
    parapet("metal", m0 + 0.02, m1 - 0.02, n0 + 0.02, n1 - 0.02, r, my + 0.03, BZ, 0.14);
    box("rib", 46.1, 59.9, r, 119.39, 7.4, 16.0, "#93695a"); box("metal", 46.0, 60.0, 119.27, 119.45, 7.3, 16.1, BZD, "", true); bed(47.6, 58.4, 8.9, 14.5, 119.45, 0.12);
    for (const u of [25.5, 30.5, 35.5, 40.5]) ac(u, 15.4, r, 3.4, 4.6, 2.2); for (const u of [63.5, 67.4]) ac(u, 15.4, r, 2.8, 4.4, 2.0); for (const u of [28, 33, 38]) box("plain", u - 0.25, u + 0.25, r, r + 0.5, 12, 18.6, "#a9aca9");
  }

  // ======================== the ground ========================
  const trees = [];
  {
    // sidewalks from the walls to the curb, with the corners' curves (landscape plan)
    const arc = (cu, cv, r, a0, a1) => Array.from({ length: 7 }, (_, i) => { const t = a0 + (a1 - a0) * i / 6; return [cu + r * Math.cos(t), cv + r * Math.sin(t)]; });
    const PI = Math.PI, curb = [[-4.95, 26.6], [-4.95, 7.4], [-7.0, 6.4], ...arc(-1.8, -0.1, 5.2, PI, 1.5 * PI), [91.5, -5.3], [93.8, -7.0], ...arc(101.6, -2.2, 4.8, 1.5 * PI, 2 * PI), [106.4, 29.2], [104.1, 31.6], [104.1, 47.2]];
    const inner = [[100.2, 47.2], [100.2, 3], [77.4, 3], [77.4, 1.5], [13.4, 1.5], [13.4, 3], [0.5, 3], [0.5, 26.6]], Y = 0.1;
    const sh = new THREE.Shape([...curb, ...inner].map(([u, v]) => new THREE.Vector2(u, v))), g = new THREE.ShapeGeometry(sh), q = bat("walk"), k = q.p.length / 3, a = g.attributes.position;
    for (let i = 0; i < a.count; i++) { q.p.push(...V(a.getX(i), Y, a.getY(i))); q.n.push(0, 1, 0); q.t.push(a.getX(i) / 3.2, a.getY(i) / 3.2); q.c.push(1, 1, 1); }
    q.i.push(...Array.from(g.index.array, (x) => x + k));
    for (let i = 0; i + 1 < curb.length; i++) { const [p, z] = [curb[i], curb[i + 1]]; quad("plain", V(p[0], 0, p[1]), V(z[0], 0, z[1]), V(z[0], Y, z[1]), V(p[0], Y, p[1]), "#b4b0a7", { toward: V((p[0] + z[0]) / 2 + (z[1] - p[1]) * -99, 0, (p[1] + z[1]) / 2 + (z[0] - p[0]) * -99) }); }
    // the court behind the screen wall, and the drive out to LaSalle
    top("walk", GE, 100.2, NV, 43, 0.06, "#b9b6b0"); top("plain", 100.3, 106.3, 22.4, 29.0, 0.13, "#a9a6a0");
    // beds along the curb: a low bronze-gray edge, soil, plants
    const curbbed = (u0, u1, v0, v1, n, seed) => { box("plain", u0, u1, Y, Y + 0.2, v0, v1, "#a39d92", "t"); top("sedum", u0 + 0.0, u1, v0, v1, Y + 0.2, "#8c8f62"); const along = u1 - u0 > v1 - v0; for (let i = 0; i < n; i++) { const t = (i + 0.2 + 0.6 * hash(i, seed, 1)) / n, w = 0.25 + 0.5 * hash(i, seed, 2), f = hash(i, seed, 3) < 0.3; blob(along ? u0 + (u1 - u0) * t : u0 + (u1 - u0) * w, Y + 0.38, along ? v0 + (v1 - v0) * w : v0 + (v1 - v0) * t, 0.42, 0.34 + 0.22 * hash(i, seed, 4), 0.42, pick(f ? FLOWER : SHRUB, i, seed, 5), seed * 50 + i); } };
    curbbed(16.3, 29.5, -4.95, -3.65, 17, 61); curbbed(34.7, 47.0, -4.95, -3.65, 16, 62); curbbed(54.5, 72.0, -4.95, -3.65, 22, 63); curbbed(75.6, 91.2, -4.95, -3.65, 20, 64);
    curbbed(104.5, 106.0, 10.0, 20.6, 14, 65); curbbed(96.8, 99.5, 30.0, 42.0, 18, 66);
    for (const u of [18.5, 27.3, 36.8, 45.8, 55.1, 61.9, 69.6, 77.6, 85.3, 90.4]) trees.push([u, -4.3]);
    for (const v of [9.5, 17.8, 25.6]) trees.push([-3.9, v]); trees.push([105.2, 11.7], [105.2, 19.2], [103.1, 35.7]);
    for (const [u, v] of [[-3.9, 9.5], [-3.9, 17.8], [-3.9, 25.6], [103.1, 35.7]]) box("metal", u - 0.75, u + 0.75, Y, Y + 0.03, v - 0.75, v + 0.75, "#5d534b");
    // climbing plants on the two southern arches' lower screens
    for (const [j, c] of [32.65, 38.15].entries()) for (let i = 0; i < 60; i++) { const s = (hash(i, j, 91) - 0.5) * 3.7, h = 0.3 + 3.9 * hash(i, j, 92) * (0.65 + 0.35 * Math.cos(s * 1.7 + j)); blob(XE - 0.42 + 0.1 * hash(i, j, 93), h, c + s, 0.24, 0.42, 0.42, pick(SHRUB, i, j, 94), 900 + i + j * 60); }
    // bike racks by the store and the lobby, and litter bins
    for (const [u, v] of [[-3.8, 13.2], [-3.8, 14.1], [-3.8, 21.4], [50.2, -4.1], [51.0, -4.1], [51.8, -4.1]]) { box("metal", u - 0.3, u - 0.25, Y, Y + 0.85, v - 0.03, v + 0.03, "#4a4744"); box("metal", u + 0.25, u + 0.3, Y, Y + 0.85, v - 0.03, v + 0.03, "#4a4744"); box("metal", u - 0.3, u + 0.3, Y + 0.8, Y + 0.86, v - 0.03, v + 0.03, "#4a4744", "", true); }
  }

  // ======================== instances ========================
  const addInst = (geo, m, list, name) => { if (!list.length) return; const im = new THREE.InstancedMesh(geo, M[m], list.length); list.forEach(([x, c], i) => { im.setMatrixAt(i, x); im.setColorAt(i, c); }); im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; im.name = `otc-${name}`; im.computeBoundingSphere?.(); lot.add(im); };
  const plane = new THREE.PlaneGeometry(1, 1);
  addInst(plane, "pane", panes, "windows"); addInst(plane, "panel", panels, "panels");
  // a fin: one side with the front edge, and the other side alone
  const half = (d, edge) => { const g = new THREE.BufferGeometry(), x = d * 0.5; g.setAttribute("position", new THREE.Float32BufferAttribute([x, -.5, -.5, x, -.5, .5, x, .5, .5, x, .5, -.5, -.5, -.5, .5, .5, -.5, .5, .5, .5, .5, -.5, .5, .5], 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute([d, 0, 0, d, 0, 0, d, 0, 0, d, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); g.setIndex([...(d < 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]), ...(edge ? [4, 5, 6, 4, 6, 7] : [])]); return g; };
  addInst(half(-1, true), "fin", finsL, "fins-warm-a"); addInst(half(1, true), "fin", finsR, "fins-warm-b"); addInst(half(-1), "fin", coolL, "fins-cool-a"); addInst(half(1), "fin", coolR, "fins-cool-b");
  // a lumpy ball, for crowns and shrubs
  const lump = (detail, amp) => { const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i), k = 1 - amp / 2 + amp * hash(Math.round(v.x * 50), Math.round(v.y * 50), Math.round(v.z * 50)); n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, v.x * k, v.y * k, v.z * k); } return g; };
  const crowns = [], trunks = [];
  trees.forEach(([u, v], t) => {
    const h = 6.6 + 1.6 * hash(t, 1), R = 1.55 + 0.35 * hash(t, 2), q = new THREE.Quaternion();
    trunks.push([new THREE.Matrix4().compose(new THREE.Vector3(...V(u, 0.05 + h * 0.31, v)), q, new THREE.Vector3(1, h * 0.62, 1)), C("#6d5a49")]);
    // nine lumps over an egg-shaped crown, the lower ones wider and darker
    for (let i = 0; i < 9; i++) {
      const f = (i + 0.5) / 9, up = 1 - 2 * f, a = i * 2.4 + t * 1.7, w = Math.sqrt(1 - up * up) * 0.62 * R * (up > 0 ? 0.85 : 1.05), r = R * (0.5 + 0.16 * hash(t, i, 4));
      crowns.push([new THREE.Matrix4().compose(new THREE.Vector3(...V(u + w * Math.cos(a), h * 0.67 + up * h * 0.21, v + w * Math.sin(a))), new THREE.Quaternion().setFromEuler(new THREE.Euler(a, a * 1.3, 0)), new THREE.Vector3(r, r, r)), C(pick(["#a3c46f", "#94b765", "#b0cc7c", "#8aae5e"], t, i, 5)).multiplyScalar(0.8 + 0.16 * hash(t, i, 6) + 0.12 * up)]);
    }
  });
  const trunk = new THREE.CylinderGeometry(0.08, 0.14, 1, 6, 1, true); addInst(trunk, "bark", trunks, "trunks");
  addInst(lump(1, 0.55), "leaf", crowns, "crowns"); addInst(lump(0, 0.4), "leaf", shrubs, "shrubs");
  // globe lamps on the Wells wing's piers
  const globes = [], G = 0.2;
  for (const [u, v, du, dv] of [[0.1, 2.72, -1, 0], [0.1, 7.7, -1, 0], [0.1, 12.9, -1, 0], [0.1, 18.05, -1, 0], [0.1, 23.2, -1, 0], [0.9, XV, 0, -1], [6.7, XV, 0, -1], [12.3, XV, 0, -1]]) {
    const cu = u + du * 0.55, cv = v + dv * 0.55; box("metal", Math.min(u, cu) - (du ? 0 : 0.04), Math.max(u, cu) + (du ? 0 : 0.04), 3.3, 3.38, Math.min(v, cv) - (dv ? 0 : 0.04), Math.max(v, cv) + (dv ? 0 : 0.04), "#2e2b29", "", true);
    for (const [a, b, y] of [[0, 0, 3.78], [dv ? 0.27 : 0, du ? 0.27 : 0, 3.5], [dv ? -0.27 : 0, du ? -0.27 : 0, 3.5]]) globes.push([new THREE.Matrix4().makeScale(G, G, G).setPosition(...V(cu + a, y, cv + b)), C("#fbf7ea")]);
  }
  addInst(new THREE.IcosahedronGeometry(1, 1), "globe", globes, "globes");

  for (const [m, q] of Object.entries(B)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(q.t, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(q.c, 3)); g.setIndex(q.i);
    const mesh = new THREE.Mesh(g, M[m]); mesh.name = `otc-${m}`; if (m === "clear") mesh.renderOrder = 2; lot.add(mesh);
  }
  return root;
}
