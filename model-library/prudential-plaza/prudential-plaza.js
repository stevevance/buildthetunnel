/*
 * Prudential Plaza, Chicago, as it stands today: One Prudential Plaza (130 E Randolph St, 1955), Two Prudential Plaza (180 N Stetson Ave, 1990),
 * One Prudential's lower wings with the 11th-floor roof garden, and the plaza between the towers. Exterior only.
 *
 * Measured: outlines (OpenStreetMap ways 64388666 and 127107034 with its parts); flat roof heights of One Prudential, 157.5 and 173 m, its wings, 42, 83
 * and 12 m (2022 LiDAR); roof layouts, shoulders of Two Prudential, garden and plaza beds in plan (county aerial).
 * Published: mast tip 278 m, spire tip 303 m.
 * Scaled from photos: Two Prudential's eaves (230 to 255 m), its shoulders (peaks at 214.5 and 175 m), corner fills (120 and 82 m), window grids, relief.
 * Assumed: lobby fronts, walls no photo shows, wall depths, small roof units, planting. The street is drawn flat.
 * Left out: the sign and lettering, antennas, window-washing rigs, people, vehicles, street trees.
 * About 16,300 triangles, 29 materials. Sources and licenses: prudential-plaza.md. Replaces OpenStreetMap ways 64388666 and 127107034.
 *
 * Local metres: x east, y up, z south; y = 0 is Randolph St. Inside the builder, u runs east and v south along the buildings' own walls, which are turned
 * 1.1 degrees from true north.
 */
export const PRUDENTIAL_PLAZA_CENTRE = [-87.62325, 41.88525];
export const PRUDENTIAL_PLAZA_BBOX = [-87.623850, 41.884600, -87.622430, 41.885690];   // west, south, east, north

const M_LAT = 111070, TURN = 0.0192;
/* OpenStreetMap's outlines, in metres east and south of PRUDENTIAL_PLAZA_CENTRE: Two Prudential, then One Prudential with its wings. */
const RINGS = [
  [[64.81, 8.57], [63.71, -46.85], [61.39, -46.8], [23.08, -46.49], [23.79, -18.15], [23.82, 1.94], [24.08, 9.54], [27.42, 9.46]],
  [[66.57, 68.99], [28.47, 69.46], [28.4, 54.46], [6.36, 55.11], [-13.83, 55.46], [-22.05, 70], [-47, 70.36], [-47.65, 45.69], [-48.41, 2.24], [-45.66, 2.11], [-22.33, 1.94], [-19, 1.92], [9.39, 1.58], [12.47, 1.69], [23.82, 1.94], [24.08, 9.54], [27.42, 9.46], [64.81, 8.57], [64.8, 13.32]]
];

/* The outlines this model replaces, as closed rings of local metres round origin. */
export function prudentialPlazaFootprints(origin = PRUDENTIAL_PLAZA_CENTRE) {
  const C = PRUDENTIAL_PLAZA_CENTRE, k = 111320 * Math.cos(origin[1] * Math.PI / 180), kc = 111320 * Math.cos(C[1] * Math.PI / 180);
  return RINGS.map((r) => [...r, r[0]].flatMap(([x, z]) => [(C[0] + x / kc - origin[0]) * k, (origin[1] - C[1]) * M_LAT + z]));
}

export function buildPrudentialPlaza({ THREE, origin = PRUDENTIAL_PLAZA_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v + t)))).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Stone panels, each a slightly different shade, with thin joints. */
  const blocks = (base, spread, rows, cols, joint = "rgba(110,100,88,0.35)", bond = true) => canvas(512, 512, (g, w, h) => {
    const bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) { g.fillStyle = tone(base, (hash(r * 31 + (c + cols) % cols) - 0.5) * spread); g.fillRect(c * bw + (bond ? (r % 2) * bw / 2 : 0), r * bh, bw + 1, bh + 1); }
    g.fillStyle = joint; for (let r = 0; r < rows; r++) { g.fillRect(0, r * bh, w, 2); for (let c = 0; c < cols; c++) g.fillRect(c * bw + (bond ? (r % 2) * bw / 2 : 0), r * bh, 2, bh); }
  });
  /* Eight by eight windows, one per bay and floor: each its own shade of sky, some with a lowered blind. */
  const panes = (top, low, blind, share) => canvas(1024, 1024, (g) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const n = r * 8 + c, x = c * 128, y = r * 128, s = g.createLinearGradient(x, y, x + 40, y + 128), t = (hash(n) - 0.5) * 26;
    s.addColorStop(0, tone(top, t)); s.addColorStop(1, tone(low, t)); g.fillStyle = s; g.fillRect(x, y, 128, 128);
    if (hash(n + 90) < share) { g.fillStyle = blind; g.fillRect(x, y + 60, 128, 20 + hash(n + 40) * 44); }
  } });
  /* Fluted aluminum: narrow upright ribs. */
  const flutes = canvas(128, 32, (g) => { g.fillStyle = "#e2e2dc"; g.fillRect(0, 0, 128, 32); for (let i = 0; i < 8; i++) { g.fillStyle = "#c2c2bb"; g.fillRect(i * 16, 0, 5, 32); g.fillStyle = "#f1f1ec"; g.fillRect(i * 16 + 8, 0, 4, 32); } });
  /* The tall glass strips: sky-blue panes, five across, with thin reddish bars and pale uprights. */
  const strip = canvas(512, 1024, (g) => { for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) {
    const x = c * 102.4, y = r * 128, s = g.createLinearGradient(x, y, x + 60, y + 128), t = (hash(r * 5 + c + 300) - 0.5) * 16; s.addColorStop(0, tone([108, 154, 198], t)); s.addColorStop(1, tone([84, 130, 178], t)); g.fillStyle = s; g.fillRect(x, y, 103, 129);
    g.fillStyle = "#77738a"; g.fillRect(x, y, 103, 4); g.fillRect(x, y + 64, 103, 3); g.fillStyle = "#cfdae4"; g.fillRect(x, y, 5, 128);
  } });
  const speck = (base, a, b, n = 2600) => canvas(256, 256, (g, w) => { g.fillStyle = base; g.fillRect(0, 0, w, w); for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? a : b; g.fillRect(hash(i) * w, hash(i + 0.4) * w, 4, 4); } });
  const louver = canvas(64, 64, (g) => { g.fillStyle = "#777a7b"; g.fillRect(0, 0, 64, 64); g.fillStyle = "#54585a"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 16, 64, 7); });
  const wood = canvas(64, 64, (g) => { for (let i = 0; i < 4; i++) { g.fillStyle = tone([146, 98, 72], (hash(i + 5) - 0.5) * 24); g.fillRect(0, i * 16, 64, 15); g.fillStyle = "#6b4836"; g.fillRect(0, i * 16 + 15, 64, 1); } });
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o });
  const M = {
    lime: mat({ map: blocks([214, 206, 191], 12, 8, 4) }), rib: mat({ map: blocks([226, 220, 208], 9, 4, 1, "rgba(120,110,96,0.25)", false) }), alum: mat({ map: flutes, roughness: 0.7 }),
    pane1: mat({ map: panes([112, 128, 144], [70, 82, 95], "rgba(212,212,204,0.6)", 0.25), roughness: 0.55 }), carved: mat({ color: "#cbbfa9" }), groove: mat({ color: "#a99c86" }), chalk: mat({ color: "#e0d7c5" }),
    rib10: mat({ map: blocks([222, 217, 207], 8, 4, 1, "rgba(110,104,96,0.45)", false) }), taupe: mat({ color: "#a39a94" }),
    granite: mat({ map: blocks([225, 216, 205], 9, 4, 1, "rgba(116,106,98,0.4)", false) }), spandrel: mat({ map: blocks([164, 156, 150], 8, 4, 2, "rgba(90,84,80,0.3)") }),
    pane2: mat({ map: panes([112, 154, 200], [78, 116, 162], "rgba(200,214,228,0.35)", 0.2), roughness: 0.55 }), strip: mat({ map: strip, roughness: 0.55 }),
    metal: mat({ color: "#eaedef", roughness: 0.6, metalness: 0.1 }), under: mat({ color: "#8e8f8f" }), spire: mat({ color: "#7f8891", roughness: 0.6, metalness: 0.15 }), mast: mat({ color: "#e6e9ea", roughness: 0.6, metalness: 0.1 }),
    crown: mat({ color: "#46535e", roughness: 0.55 }), louver: mat({ map: louver }), deck: mat({ map: blocks([196, 184, 166], 14, 8, 8, "rgba(120,108,92,0.4)", false) }), white: mat({ color: "#ecece6" }),
    paving: mat({ map: blocks([200, 192, 181], 16, 8, 8, "rgba(120,112,100,0.45)", false) }), band: mat({ color: "#a89c8e" }), wood: mat({ map: wood }), grass: mat({ map: speck("#7fa04f", "rgba(60,96,34,0.25)", "rgba(170,196,110,0.25)") }),
    plants: mat({ map: speck("#6f8d4c", "rgba(196,120,104,0.4)", "rgba(214,190,110,0.35)") }), leaf: mat({ map: speck("#5f8a42", "rgba(40,74,26,0.3)", "rgba(150,184,96,0.3)") }), trunk: mat({ color: "#7a6654" }), water: mat({ color: "#7fa9ba", roughness: 0.55 })
  };
  /* Metres covered by one repeat of each tiled texture, across and up. */
  const SIZE = { lime: [9.6, 9.6], rib: [2, 7.5], alum: [1.2, 2], rib10: [2, 5.4], granite: [2.2, 5.3], spandrel: [5, 4], strip: [8, 31.6], louver: [1.2, 1.2], deck: [8, 8], paving: [10, 10], wood: [1.2, 1.2], grass: [6, 6], plants: [5, 5], leaf: [2, 2] };

  /* ---------- drawing helpers: everything is collected per material, then merged ---------- */
  const heap = {}, bin = (m) => heap[m] ||= { pos: [], nor: [], uv: [] };
  /* One triangle, turned to face the way of the hint. Without uvs, its texture is laid out in metres. */
  const tri = (m, p, q, r, hint, uvs) => {
    const a = q.map((v, i) => v - p[i]), b = r.map((v, i) => v - p[i]); let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const l = Math.hypot(...n); if (l < 1e-6) return; n = n.map((v) => v / l); let pts = [p, q, r], t = uvs;
    if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) { n = n.map((v) => -v); pts = [p, r, q]; if (t) t = [t[0], t[2], t[1]]; }
    const [sx, sy] = SIZE[m] || [4, 4]; if (!t) t = pts.map(([x, y, z]) => Math.abs(n[1]) > 0.9 ? [x / sx, z / sy] : Math.abs(n[0]) > Math.abs(n[2]) ? [z / sx, y / sy] : [x / sx, y / sy]);
    const h = bin(m); for (let i = 0; i < 3; i++) { h.pos.push(...pts[i]); h.nor.push(...n); h.uv.push(...t[i]); }
  };
  const quad = (m, a, b, c, d, hint, uv) => { tri(m, a, b, c, hint, uv && [uv[0], uv[1], uv[2]]); tri(m, a, c, d, hint, uv && [uv[0], uv[2], uv[3]]); };
  /* A flat polygon, cut into triangles. at turns its 2D points into 3D. */
  const flat = (m, ring, at, hint, uv) => { const V = ring.map(([x, y]) => new THREE.Vector2(x, y)); for (const f of THREE.ShapeUtils.triangulateShape(V, [])) tri(m, ...f.map((i) => at(ring[i])), hint, uv && f.map((i) => uv(ring[i]))); };
  /* An upright block on any outline [[u, v], ...]; no underside. */
  const prism = (m, ring, y0, y1, top = m) => {
    const area = ring.reduce((s, [x, z], i) => { const [X, Z] = ring[(i + 1) % ring.length]; return s + x * Z - X * z; }, 0), sg = Math.sign(area);
    if (top) flat(top, ring, ([x, z]) => [x, y1, z], [0, 1, 0]);
    if (m) ring.forEach(([x, z], i) => { const [X, Z] = ring[(i + 1) % ring.length]; quad(m, [x, y0, z], [X, y0, Z], [X, y1, Z], [x, y1, z], [sg * (Z - z), 0, -sg * (X - x)]); });
  };
  const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const box = (m, u0, u1, v0, v1, y0, y1, top = m) => prism(m, rect(u0, u1, v0, v1), y0, y1, top);
  const solid = (m, geo, x, y, z) => { const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal, t = g.attributes.uv, h = bin(m); for (let i = 0; i < p.count; i++) { h.pos.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z); h.nor.push(n.getX(i), n.getY(i), n.getZ(i)); h.uv.push(t.getX(i), t.getY(i)); } };
  const ringPts = (cx, cz, r, a0 = 0, a1 = 2 * Math.PI, n = 24) => Array.from({ length: n + (a1 - a0 < 6.28 ? 1 : 0) }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * Math.cos(a), cz + r * Math.sin(a)]; });
  const arcBand = (cx, cz, r0, r1, a0, a1, n = 20) => [...ringPts(cx, cz, r1, a0, a1, n), ...ringPts(cx, cz, r0, a0, a1, n).reverse()];
  /* A low rim just inside a rectangle's edges. */
  const rim = (m, u0, u1, v0, v1, y0, y1, t = 0.5) => { box(m, u0, u1, v0, v0 + t, y0, y1); box(m, u0, u1, v1 - t, v1, y0, y1); box(m, u0, u0 + t, v0 + t, v1 - t, y0, y1); box(m, u1 - t, u1, v0 + t, v1 - t, y0, y1); };
  /* One side of a building: a runs to the right as seen from outside, d outward, both from the point (ox, oz). */
  const side = (s, ox = 0, oz = 0) => ({
    S: { at: (a, y, d) => [ox + a, y, oz + d], out: [0, 0, 1], right: [1, 0, 0] }, E: { at: (a, y, d) => [ox + d, y, oz - a], out: [1, 0, 0], right: [0, 0, -1] },
    N: { at: (a, y, d) => [ox - a, y, oz - d], out: [0, 0, -1], right: [-1, 0, 0] }, W: { at: (a, y, d) => [ox - d, y, oz + a], out: [-1, 0, 0], right: [0, 0, 1] } })[s];

  /*
   * A wall of windows in three layers: glass at the back, a band of panels under each row of windows, and upright ribs in front. top is a height, or
   * {peak, slope} for a wall that ends in a gable centered on a = 0. mid is the half width of a glass strip up the middle.
   */
  const wall = (F, look, a0, a1, d, y0, top, n, mid = 0) => {
    const { rib, panel, glass, width, floor, win, sill = 0.9, base = 0, edge = "metal" } = look, left = F.right.map((v) => -v), g = typeof top === "object", at = (a) => g ? top.peak - top.slope * Math.abs(a) : top;
    const yMax = g ? top.peak : top, outline = [[a0, y0], [a1, y0], [a1, at(a1)], ...(g && a0 < 0 && a1 > 0 ? [[0, top.peak]] : []), [a0, at(a0)]];
    const edges = mid ? [[a0, -mid], [mid, a1]].flatMap(([p, q]) => Array.from({ length: n + 1 }, (_, i) => [p + (q - p) * i / n, i === 0, i === n])) : Array.from({ length: n + 1 }, (_, i) => [a0 + (a1 - a0) * i / n, i === 0, i === n]);
    const pitch = mid ? (a1 - mid) / n : (a1 - a0) / n;
    flat(glass, outline, ([a, y]) => F.at(a, y, d - 0.4), F.out, ([a, y]) => [(a - a0) / pitch / 8, (y - base) / floor / 8]);
    /* The bands of panels, floor by floor, cut short where a gable narrows. */
    for (let i = Math.floor((y0 - base) / floor); base + i * floor < yMax; i++) {
      const lo = Math.max(y0, base + i * floor - (floor - win - sill)), hi = Math.min(base + i * floor + sill, g ? yMax : top - 0.06); if (hi - lo < 0.1) continue;
      let p = a0, q = a1; if (g) { const h = (top.peak - hi) / top.slope; if (h < 0.5) continue; p = Math.max(p, -h); q = Math.min(q, h); if (q <= p) continue; }
      const mech = look.mech && lo > look.mech[0] && lo < look.mech[1], m = mech ? "louver" : panel, h1 = mech ? hi + win : hi, e = d - 0.16;
      quad(m, F.at(p, lo, e), F.at(q, lo, e), F.at(q, h1, e), F.at(p, h1, e), F.out);
      quad(m, F.at(p, h1, e), F.at(q, h1, e), F.at(q, h1, d - 0.4), F.at(p, h1, d - 0.4), [0, 1, 0]); quad(m, F.at(p, lo, e), F.at(q, lo, e), F.at(q, lo, d - 0.4), F.at(p, lo, d - 0.4), [0, -1, 0]);
    }
    /* The ribs. The first and last are half as wide and close the wall's ends. */
    for (const [a, first, last] of width ? edges : []) {
      const p = first ? a : a - width / 2, q = last ? a : a + width / 2;
      quad(rib, F.at(p, y0, d), F.at(q, y0, d), F.at(q, at(q), d), F.at(p, at(p), d), F.out);
      quad(rib, F.at(p, y0, d), F.at(p, y0, d - 0.4), F.at(p, at(p), d - 0.4), F.at(p, at(p), d), left); quad(rib, F.at(q, y0, d), F.at(q, y0, d - 0.4), F.at(q, at(q), d - 0.4), F.at(q, at(q), d), F.right);
    }
    /* The glass strip, with a pointed top. */
    if (mid) { const r = [[-mid, y0], [mid, y0], [mid, at(mid)], [0, at(0)], [-mid, at(mid)]]; flat("strip", r, ([a, y]) => F.at(a, y, d + 0.12), F.out, ([a, y]) => [(a + mid) / (2 * mid), y / 31.6]);
      for (const s of [-1, 1]) quad("strip", F.at(s * mid, y0, d + 0.12), F.at(s * mid, y0, d - 0.4), F.at(s * mid, at(mid), d - 0.4), F.at(s * mid, at(mid), d + 0.12), s > 0 ? F.right : left); }
    /* An edge along the gable: pale metal on the main roof, granite on the shoulders. */
    if (g && a0 < 0 && a1 > 0) for (const s of [-1, 1]) { const w = s > 0 ? a1 : -a0, P = [[0, at(0) + 0.5], [s * w, at(w) + 0.5], [s * w, at(w) - 0.5], [0, at(0) - 0.6]]; flat(edge, P, ([a, y]) => F.at(a, y, d + 0.3), F.out); quad(edge, F.at(0, P[0][1], d + 0.3), F.at(s * w, P[1][1], d + 0.3), F.at(s * w, P[1][1], d - 0.3), F.at(0, P[0][1], d - 0.3), [0, 1, 0]); }
  };

  /* ==================== One Prudential Plaza ==================== */
  const S = side("S"), E = side("E"), N = side("N"), W = side("W");
  const ONE = { rib: "rib", panel: "alum", glass: "pane1", width: 1.12, floor: 3.76, win: 1.75, sill: 1, base: 6.4 };
  const DECK = 157.5, CORE = 173, CROWN = 152.6;
  /* The ribbed walls: south, east, north, and the walls of the stem behind. */
  wall(S, ONE, -34.4, 37.3, 55, 8.2, CROWN, 30); wall(E, ONE, -55, -32.7, 37.3, 40, CROWN, 9); wall(N, ONE, -37.3, -9, -32.7, 40, CROWN, 12);
  wall(N, ONE, -9, 20, -16.8, 80, CORE - 6, 12); wall(W, ONE, 16.8, 27.3, 20, 12, CORE - 6, 4); wall(N, ONE, 20, 33.6, -27.3, 12, 156, 6); wall(N, ONE, -13.5, 10, -10, 12, 80, 10);
  /* Plain limestone ends. */
  quad("lime", [-34.43, 0, 48], [-34.43, 0, 55], [-34.43, CROWN, 55], [-34.43, CROWN, 48], [-1, 0, 0]);
  quad("lime", [-37, 0, 32.3], [-37, 0, 48], [-37, CORE - 3, 48], [-37, CORE - 3, 32.3], [-1, 0, 0]); quad("lime", [-37, 0, 48], [-34.4, 0, 48], [-34.4, DECK + 0.02, 48], [-37, DECK + 0.02, 48], [0, 0, 1]);
  quad("lime", [-37, 0, 32.3], [-33.6, 0, 32.3], [-33.6, CORE - 3, 32.3], [-37, CORE - 3, 32.3], [0, 0, -1]); quad("lime", [-33.64, 0, 27.3], [-33.64, 0, 32.3], [-33.64, 156, 32.3], [-33.64, 156, 27.3], [-1, 0, 0]);
  quad("lime", [9, 40, 16.8], [9, 40, 32.7], [9, CORE - 3, 32.7], [9, CORE - 3, 16.8], [1, 0, 0]);
  /* The dark glass crown round the deck, with pale posts and a pale roof edge. */
  box("crown", -34.1, 37, 33, 54.7, CROWN - 0.3, DECK - 0.7, null); box("white", -34.5, 37.4, 32.6, 55.1, DECK - 0.7, DECK, "deck"); box("white", -34.4, 37.3, 32.7, 55, CROWN - 0.02, CROWN + 0.25, null);
  for (let i = 0; i <= 30; i++) box("white", -34.4 + i * 2.383, -34.22 + i * 2.383, 54.7, 54.95, CROWN + 0.25, DECK - 0.7, null);
  for (let i = 0; i < 9; i++) box("white", 37, 37.22, 33.2 + i * 2.47, 33.4 + i * 2.47, CROWN + 0.25, DECK - 0.7, null);
  rim("white", -34.5, 37.4, 48.4, 55.1, DECK, DECK + 0.7, 0.4); rim("white", 14, 37.4, 32.6, 55.1, DECK, DECK + 0.72, 0.45);
  /* The core block above the deck: plain stone, then a band of dark louvers with pale posts under the roof edge. */
  const core = [[-37, 32.3], [-20, 32.3], [-20, 16.8], [9, 16.8], [9, 32.3], [13.5, 32.3], [13.5, 48], [-37, 48]];
  prism("lime", core.map(([u, v]) => [u, v]), DECK + 0.02, CORE - 3, null); box("lime", -20, 9, 16.8, 27, CORE - 6, CORE - 5.98, "lime");
  const inner = [[-36.8, 32.5], [-19.8, 32.5], [-19.8, 17], [8.8, 17], [8.8, 32.5], [13.3, 32.5], [13.3, 47.8], [-36.8, 47.8]];
  prism("crown", inner, CORE - 3, CORE - 0.5, null); prism("white", core, CORE - 0.5, CORE, "deck");
  for (let i = 0; i <= 34; i++) box("white", -37 + i * 1.48, -36.86 + i * 1.48, 47.8, 47.97, CORE - 3, CORE - 0.5, null);
  for (let i = 0; i <= 10; i++) box("white", -36.98, -36.8, 32.4 + i * 1.54, 32.54 + i * 1.54, CORE - 3, CORE - 0.5, null);
  for (const [u0, u1, v0, v1] of [[-37, 13.5, 47.6, 48], [13.1, 13.5, 32.3, 47.6], [-37, -36.6, 32.3, 47.6], [-36.6, -20, 32.3, 32.7], [-20, -19.6, 16.8, 32.7], [-19.6, 9, 16.8, 17.2], [8.6, 9, 17.2, 32.3]]) box("white", u0, u1, v0, v1, CORE, CORE + 0.8);
  rim("white", -32.5, 8.4, 36.5, 43.3, CORE, CORE + 0.35, 0.3);
  /* Roof equipment: two pale cooling units, a stair head, three dishes. */
  box("white", 0.6, 6.8, 21, 24.6, CORE, CORE + 3, "louver"); box("white", 1.2, 8, 27.2, 33.4, CORE, CORE + 2.6, "louver"); box("lime", -14, -10.4, 31.2, 34, CORE, CORE + 2.6, "white"); box("lime", -7, -1.2, 36.9, 41, CORE, CORE + 1.2, "louver");
  for (const [u, v, r] of [[-3, 28, 2.2], [-4, 34.8, 1.2]]) { solid("mast", new THREE.CylinderGeometry(0.2, 0.3, 1.4, 8), u, CORE + 0.7, v); solid("white", new THREE.SphereGeometry(r, 14, 4, 0, Math.PI * 2, 0, 1.1).scale(1, 0.6, 1), u, CORE + 0.7, v); }
  /* The lower decks on the north side. */
  box("white", -33.7, -20, 27.2, 32.3, 156, 160, "deck"); box("lime", 9, 16.4, 26.5, 32.7, 42, 154, "deck"); box("lime", -10, 13.5, 10, 16.8, 80, 83, "deck"); quad("lime", [-10, 12, 10], [-10, 12, 16.8], [-10, 80, 16.8], [-10, 80, 10], [-1, 0, 0]); quad("lime", [13.5, 42, 10], [13.5, 42, 16.8], [13.5, 80, 16.8], [13.5, 80, 10], [1, 0, 0]);
  wall(N, ONE, 10, 20, -16.8, 12, 80, 4);
  /* The plain back of the east wing, where it shows between the towers. */
  quad("lime", [13.45, 12, 10], [23.9, 12, 10], [23.9, 41.4, 10], [13.45, 41.4, 10], [0, 0, -1]); quad("lime", [23.8, 12, 9.98], [23.8, 41.4, 9.98], [27.7, 41.4, 9.98], [27.7, 12, 9.98], [0, 0, -1]);
  /* The mast: a tapering tube in three stages with flanges, on a round base. */
  for (const [r0, r1, y0, y1] of [[1.5, 1.45, DECK, 190], [1.2, 1.1, 190, 222], [0.9, 0.75, 222, 266], [0.3, 0.12, 266, 278]]) solid("mast", new THREE.CylinderGeometry(r1, r0, y1 - y0, 16), 18.1, (y0 + y1) / 2, 40.2);
  for (const [y, r] of [[190, 2.1], [193.5, 1.8], [222, 1.9], [266, 1.3]]) solid("mast", new THREE.CylinderGeometry(r, r, 0.5, 16), 18.1, y, 40.2);
  solid("white", new THREE.CylinderGeometry(2.4, 2.6, 1.6, 20), 18.1, DECK + 0.8, 40.2); rim("white", 15.2, 21, 37.2, 43.2, DECK, DECK + 1.1, 0.3);
  /* The lobby front on Randolph: tall glass between stone piers under a thin canopy. */
  box("crown", -14, 27.2, 54, 54.6, 0, 8.2, null); for (let i = 0; i <= 8; i++) box("rib", -14.4 + i * 5.1, -13.4 + i * 5.1, 54.4, 55, 0, 8.2, null); box("white", -4, 14, 54.7, 59, 4.6, 5.1);

  /* ---------- the ten-floor east wing ---------- */
  const TEN = { rib: "rib10", panel: "taupe", glass: "pane1", width: 1.2, floor: 4, win: 1.8, sill: 1, base: 1.4 }, ROOF = 41.4;
  wall(S, TEN, 27.3, 65, 70, 0, ROOF, 16); wall(E, TEN, -70, -10.1, 65, 0, ROOF, 25);
  quad("lime", [27.26, 0, 55], [27.26, 0, 70], [27.26, ROOF, 70], [27.26, ROOF, 55], [-1, 0, 0]);
  prism(null, [[13.5, 10.05], [65, 10.05], [65, 70], [27.3, 70], [27.3, 45], [13.5, 45]], 0, ROOF, "deck");
  box("lime", 27.3, 65, 69.5, 70, ROOF, ROOF + 1.1); box("lime", 64.5, 65, 10.1, 69.5, ROOF, ROOF + 1.1); box("lime", 27.3, 27.8, 55, 69.5, ROOF, ROOF + 1.1);
  /* The carved Rock of Gibraltar on the wing's west wall, as shallow layers: the rock, its lit upper face, buttresses, and the waves below. */
  const rock = (pts, m, o) => { const at = ([a, y], d) => W.at(55 + a, y, d), d = -27.3 + o; flat(m, pts, (p) => at(p, d), W.out); pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], cx = pts.reduce((s, v) => s + v[0], 0) / pts.length, cy = pts.reduce((s, v) => s + v[1], 0) / pts.length; quad("groove", at(p, d), at(q, d), at(q, -27.3), at(p, -27.3), [0, (p[1] + q[1]) / 2 - cy, (p[0] + q[0]) / 2 - cx]); }); };
  rock([[2.6, 27.4], [3.2, 31], [4.3, 34.8], [4.6, 34.9], [5.2, 36.7], [6.6, 36.6], [11.2, 33.9], [12.2, 33.4], [12.4, 31], [12.5, 27.4]], "carved", 0.22);
  rock([[5.3, 36.5], [6.6, 36.4], [11.1, 33.7], [12, 33.2], [8.9, 33.5], [6.4, 34.7]], "chalk", 0.36);
  for (const [a, b, h] of [[4.5, 8.8, 30.9], [5.9, 8.95, 30.5], [7.1, 9.1, 30], [9.2, 11, 30.2], [11.9, 11.1, 29.6]]) rock([[a, 27.4], [a + 0.35, 27.4], [(a + b) / 2 + 0.35, 29.6], [b, h], [(a + b) / 2 - 0.1, 29.7]], "chalk", 0.34);
  for (let k = 0; k < 3; k++) { const y = 27.3 - k * 0.42, top = Array.from({ length: 41 }, (_, i) => [1.1 + i * 0.31, y + 0.1 * Math.sin(i * 1.05 + k)]); rock([...top.reverse(), [1.1, y - 0.5], [13.5, y - 0.5]], k % 2 ? "carved" : "chalk", 0.62 - k * 0.14); }

  /* ---------- the roof garden and the wing's roof ---------- */
  const Y = ROOF + 0.02, gu = 44.4, gv = 49;
  prism("wood", [[38.5, 33.5], [64.4, 33.5], [64.4, 69.4], [27.9, 69.4], [27.9, 55.3], [38.5, 55.3]], Y, Y + 0.12); 
  prism("grass", arcBand(gu, gv, 0.02, 8.6, -Math.PI / 2, Math.PI / 2), Y + 0.12, Y + 0.5); prism("white", arcBand(gu, gv, 8.9, 9.6, -1.5, 1.5), Y + 0.12, Y + 0.6); prism("lime", arcBand(gu, gv, 9.9, 10.6, -1.4, 1.5), Y + 0.12, Y + 0.9); prism("white", arcBand(gu, gv, 10.9, 11.6, -1.4, 1.5), Y + 0.12, Y + 1.2);
  prism("paving", arcBand(gu, gv, 14.6, 17, -1.3, 1.2), Y + 0.12, Y + 0.22);
  const bed = (ring, y, h) => { prism("wood", ring, y, y + h - 0.08, null); prism("plants", ring, y + h - 0.08, y + h); };
  for (const [v0, v1] of [[35, 40.6], [42.4, 49.2], [51, 60]]) bed(rect(39.2, 41.6, v0, v1), Y + 0.12, 0.65);
  bed(arcBand(gu, gv, 12, 14.3, -1.25, -0.6, 8), Y + 0.12, 0.7); bed(arcBand(gu, gv, 12, 14.3, -0.45, 0.25, 8), Y + 0.12, 0.7); bed(arcBand(gu, gv, 12, 14.3, 0.42, 1.05, 8), Y + 0.12, 0.7); bed(rect(42.6, 46, 63.8, 67), Y + 0.12, 0.6); bed(rect(50, 57, 66.4, 68.8), Y + 0.12, 0.6);
  for (const [u, v, r] of [[56.6, 42.5, 1.9], [57.4, 47, 2], [57.2, 52, 1.8], [55.5, 56.4, 1.7], [47.8, 63, 1.6], [56, 63.5, 1.6], [38, 63, 1.5]]) { solid("trunk", new THREE.CylinderGeometry(0.09, 0.13, 2.4, 6), u, Y + 1.7, v); solid("leaf", new THREE.IcosahedronGeometry(r, 1).scale(1, 1.15, 1), u, Y + 3.9, v); }
  /* Two round pergolas: posts under a flat ring with cross slats; and pale globes in the planting. */
  for (const [u, v, r] of [[38, 62.6, 4], [60.3, 63.8, 3.2]]) { prism("white", arcBand(u, v, r - 0.8, r, 0, 5.2, 20), Y + 3, Y + 3.25); for (let i = 0; i < 9; i++) solid("white", new THREE.CylinderGeometry(0.07, 0.07, 3, 5), u + (r - 0.4) * Math.cos(i * 0.65), Y + 1.6, v + (r - 0.4) * Math.sin(i * 0.65)); }
  for (const [u, v] of [[40.4, 37], [40.4, 45.5], [40.4, 55.5], [55.5, 40.5], [57.8, 50], [56, 57.5]]) solid("white", new THREE.SphereGeometry(0.55, 10, 7), u, Y + 1.1, v);
  /* The skylight, the long pale penthouse and two units north of the garden. */
  box("lime", 18.4, 30.4, 15.6, 30, ROOF, ROOF + 1.6, "white"); for (const [p, q, h] of [[[19, 16.2], [29.8, 16.2], [0, 0.6, -1]], [[29.8, 16.2], [29.8, 29.4], [1, 0.6, 0]], [[29.8, 29.4], [19, 29.4], [0, 0.6, 1]], [[19, 29.4], [19, 16.2], [-1, 0.6, 0]]]) tri("strip", [p[0], ROOF + 1.7, p[1]], [q[0], ROOF + 1.7, q[1]], [24.4, ROOF + 5, 22.8], h);
  box("white", 34.6, 39.2, 11, 32, ROOF, ROOF + 3); box("white", 41.8, 48.4, 12, 15.2, ROOF, ROOF + 1.6, "louver"); box("white", 42.4, 45.8, 29, 31.6, ROOF, ROOF + 2.2, "louver");

  /* ---------- the three-floor base on the west and north ---------- */
  const LOW = { rib: "rib", panel: "lime", glass: "pane1", width: 1.1, floor: 4, win: 2.4, sill: 0.7, base: 0.2 };
  wall(W, LOW, 1.4, 69.5, 48.4, 0, 12, 18); wall(N, LOW, -23.7, 48.4, -1.4, 0, 12, 19); wall(S, LOW, -48.4, -23.4, 69.5, 0, 12, 7);
  quad("strip", [-23.4, 0, 69.5], [-14.9, 0, 55], [-14.9, 12, 55], [-23.4, 12, 69.5], [1, 0, 0.6]);
  prism(null, [[-48.4, 1.4], [23.7, 1.4], [23.7, 10.05], [13.4, 10.05], [13.4, 50], [-14.9, 50], [-14.9, 55], [-23.4, 69.5], [-48.4, 69.5]], 0, 12, "deck"); quad("lime", [23.7, 0, 1.4], [23.7, 0, 10], [23.7, 12, 10], [23.7, 12, 1.4], [1, 0, 0]);
  prism("white", [[-48, 56.4], [-16.2, 56.4], [-23.6, 69.1], [-48, 69.1]], 12, 12.7); box("lime", -48.4, 23.7, 1.4, 1.9, 12, 13); box("lime", -48.4, -47.9, 1.9, 56, 12, 13); box("white", -47.4, -41.6, 52.2, 55.8, 12, 15, "louver"); for (const [v0, v1] of [[6, 18], [27.5, 41]]) box("white", -46.8, -39.6, v0, v1, 12, 13.6, "louver");

  /* ==================== Two Prudential Plaza ==================== */
  const CU = 44.25, CV = -18, HU = 20.35, HV = 19, STEP = 4.4, MID = 4, APEX = 280, FALL = 25, FL = 3.95;
  const TWO = { rib: "granite", panel: "spandrel", glass: "pane2", width: 1.4, floor: FL, win: 1.95, sill: 1, base: 1.4, mech: [153, 160] }, BAND = { ...TWO, width: 0 };
  const F2 = Object.fromEntries(["S", "E", "N", "W"].map((s) => [s, side(s, CU, CV)]));
  /* The shoulders on the north and south: [half width, face, gable peak, top of the filled corners]. */
  const TIERS = [[HU - 1.9, HV + STEP, 214.5, 120], [HU - 3.8, HV + 2 * STEP, 175, 82]], slopeU = FALL / HU, slopeV = FALL / HV;
  for (const s of ["E", "W"]) wall(F2[s], TWO, -HV, HV, HU, 0, { peak: APEX - FALL, slope: slopeV }, 5, MID);
  for (const s of ["N", "S"]) {
    const F = F2[s], y0 = s === "S" ? 38 : 0; wall(F, TWO, -HU, HU, HV, 118, { peak: APEX - FALL, slope: slopeU }, 5, MID);
    TIERS.forEach(([w, d, peak, fill], i) => {
      const back = d - STEP, drop = peak - slopeU * w; wall(F, { ...TWO, edge: "granite" }, -w, w, d, y0, { peak, slope: slopeU }, i ? 4 : 5, MID);
      for (const q of [-1, 1]) {
        /* The shoulder's end wall: one bay of windows, from the filled corner up to the eave. */
        const G = F2[(s === "S") === (q > 0) ? "E" : "W"], sgn = (s === "S" ? 1 : -1) * (q * (s === "S" ? 1 : -1) > 0 ? -1 : 1), lo = Math.min(sgn * back, sgn * d), hi = Math.max(sgn * back, sgn * d); wall(G, TWO, lo, hi, w, fill, drop, 1);
        /* The filled corner below: bands of glass and granite with no ribs, and a sloped cap. */
        const p = q > 0 ? w : -HU, r = q > 0 ? HU : -w; wall(F, BAND, p, r, d, y0, fill, 1); wall(G, BAND, lo, hi, HU, 0, fill, 1);
        const c = (a, y, e) => F.at(q * a, y, e); quad("granite", c(w, fill + 2.6, back), c(w, fill + 2.6, d), c(HU, fill, d), c(HU, fill, back), [0, 1, 0]); tri("granite", c(w, fill, d), c(HU, fill, d), c(w, fill + 2.6, d), F.out);
        /* The shoulder's roof: a sloping deck with pale beams running back to the wall behind. */
        quad("under", c(0, peak - 0.3, back), c(w, drop - 0.3, back), c(w, drop - 0.3, d), c(0, peak - 0.3, d), [0, 1, 0]);
        for (let k = 0; k <= 5; k++) { const a = MID + (w - MID - 0.5) * k / 5, y = peak - slopeU * a, b = (x, yy, e) => c(x, yy, e); quad("metal", b(a, y + 0.44, back), b(a + 0.6, y + 0.44 - slopeU * 0.6, back), b(a + 0.6, y + 0.44 - slopeU * 0.6, d), b(a, y + 0.44, d), [0, 1, 0]); }
        quad("strip", c(0, peak + 0.35, back), c(MID, peak - slopeU * MID + 0.35, back), c(MID, peak - slopeU * MID + 0.35, d), c(0, peak + 0.35, d), [0, 1, 0]);
      }
    });
  }
  /*
   * The pyramid, turned so its four ridges run to the middles of the walls and its four planes fall to the corners. In each quarter, p and q run from 0 at the
   * center to 1 at the walls and the height is APEX - FALL * (p + q), so a line of equal p + q is level: that is how the pale slats lie.
   */
  const near = [MID / HV, MID / HU];
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const len = Math.hypot(1, slopeU, slopeV), nn = [x * slopeU / len, 1 / len, z * slopeV / len], at = (p, q, o) => [CU + x * p * HU + nn[0] * o, APEX - FALL * (p + q) + nn[1] * o, CV + z * q * HV + nn[2] * o];
    quad("under", at(0, 0, -0.5), at(1, 0, -0.5), at(1, 1, -0.5), at(0, 1, -0.5), nn);
    /* The two ends of the level line p + q = c, between the solid ridges. */
    const ends = (c) => { const p = Math.min(1, c / (1 + near[0])), q = Math.min(1, c / (1 + near[1])); return [[p, c - p], [c - q, q]]; };
    const slat = (a, b, c, d) => { const o = 0.45; quad("metal", at(...a, o), at(...b, o), at(...c, o), at(...d, o), nn); quad("metal", at(...c, o), at(...d, o), at(...d, -0.5), at(...c, -0.5), [x, -0.6, z]); quad("under", at(...a, o), at(...b, o), at(...b, -0.5), at(...a, -0.5), [-x, 1, -z]); };
    for (let k = 1; k < 16; k++) { const c = k * 0.125, [a, b] = ends(c), [d, e] = ends(Math.min(1.99, c + 0.068)); slat(a, b, e, d); }
    /* The metal-clad ridges, in panels with narrow gaps that make the chevrons. */
    for (let k = 0; k < 10; k++) { const c = k * 0.125, e = c + 0.1; for (const t of [0, 1]) { const f = near[t], o = 0.75, P = (g, w) => { const m = g / (1 + w * f), pq = [Math.min(1, m), g - Math.min(1, m)]; return at(...(t ? pq.reverse() : pq), o); }; const lim = (g) => Math.min(g, 1); quad("metal", P(lim(c), 0), P(c, 1), P(e, 1), P(lim(e), 0), nn); } }
  }
  /* The spire: a slender four-sided needle, its ridges in line with the roof's. */
  solid("spire", new THREE.CylinderGeometry(0.04, 1.7, 25, 4, 1), CU, 290.5, CV); solid("metal", new THREE.CylinderGeometry(1.7, 2.1, 1.4, 4, 1), CU, 278.7, CV);
  /* The street entrances: a glass front and a thin canopy, east and north. */
  for (const s of ["E", "N"]) { const F = F2[s], d = s === "E" ? HU : HV + 2 * STEP; for (const [m, a, y0, y1, o] of [["crown", 3.6, 0, 6, 0.28], ["metal", 4.4, 6, 6.5, 0.6]]) { const p = F.at(-a, 0, d - 0.2), q = F.at(a, 0, d + o); box(m, Math.min(p[0], q[0]), Math.max(p[0], q[0]), Math.min(p[2], q[2]), Math.max(p[2], q[2]), y0, y1); } }

  /* ==================== the plaza between the towers, and the forecourt on Randolph ==================== */
  box("paving", -47.4, 23.6, -45, 1.2, 0, 0.25); prism("paving", [[-22.8, 69.4], [-14.6, 55.3], [27, 55.3], [27, 69.4]], 0, 0.2);
  /* The large round terrace and pool, and the small round fountain. */
  for (const [r, m, y] of [[11.8, "band", 0.33], [9.6, "paving", 0.45], [7.2, "band", 0.57], [5, "white", 0.8], [4.4, "water", 0.86]]) prism(m, ringPts(-19.7, -17.4, r, 0, 2 * Math.PI, 36), 0.25, y);
  for (const [r, m, y] of [[5, "band", 0.34], [3.4, "white", 0.75], [2.9, "water", 0.82]]) prism(m, ringPts(11.7, -17.6, r), 0.25, y);
  const plant = (u0, u1, v0, v1, m, y = 0.25) => { box("lime", u0, u1, v0, v1, y, y + 0.5, null); box(m, u0 + 0.01, u1 - 0.01, v0 + 0.01, v1 - 0.01, y, y + 0.56); };
  plant(-40, -22, -42.6, -33, "grass"); plant(-17, 10.6, -42.6, -35.8, "grass"); plant(-6.6, 4.6, -22, -12.4, "plants"); plant(-19, 9.6, -5, -0.4, "plants"); plant(-46, -36, -30, -20, "grass");
  plant(-13.6, -2.6, 60, 68.8, "plants", 0.2); plant(17.4, 25.4, 66.6, 68.8, "plants", 0.2);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Prudential Plaza, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the buildings' own grid and move to the caller's origin. */
  const C = PRUDENTIAL_PLAZA_CENTRE; g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
