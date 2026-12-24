/*
 * Three buildings of Jewelers Row, on the east side of S. Wabash Ave. between Madison and Monroe streets, Chicago, as they stand
 * today. For Chicago Cityscape's Development Map.
 *   Mallers Building, 5 S. Wabash: Christian A. Eckstorm, 1911-12 (the City's report says 1911), 21 stories, white enameled terra cotta
 *   Jewelers' Building, 15-19 S. Wabash: Adler & Sullivan for Martin Ryerson, 1881-82, 5 stories, a Chicago Landmark
 *   Sharp Building, 37 S. Wabash: Holabird & Roche, 1901-02, 13 stories; the Powers, then Champlain Building, now the School of the Art Institute's
 *
 *   import { buildJewelersRowWabash, JEWELERS_ROW_WABASH_CENTRE } from "./jewelers-row-wabash.js";
 *   scene.add(buildJewelersRowWabash({ THREE, origin: JEWELERS_ROW_WABASH_CENTRE }));
 *
 * Where the dimensions come from (sources and licenses are in jewelers-row-wabash.md):
 *   measured    the three outlines (OpenStreetMap); the Jewelers' front, to the inch: 86 ft 2 1/2 in high, every window, belt and panel, and
 *               its alley and rear windows in plan (Historic American Buildings Survey drawings, 1967); the Mallers roof, 79.4 m, and the
 *               Sharp roof, 51-53 m, its penthouses, 61 and 58.8 m, and light court (2022 LiDAR); rooftop units in plan (2025 aerial)
 *   scaled      floors, bays, belts and cornices of the Mallers and Sharp buildings, from photos
 *   assumed     the Mallers penthouse's height, the east walls' windows, the Jewelers' roof level, the depth of its light well and today's
 *               ground floor, the storefronts' divisions, the aging
 *
 * 39,782 triangles, 7 materials. Replaces OpenStreetMap ways 147478105, 147478106 and 147478374. Not drawn: the 'L', signs, awnings,
 * lettering, and the buildings between these three.
 * Coordinates are local meters: x east, y up, z south; the street is y = 0. It needs a browser: the textures are painted on canvases.
 */
export const JEWELERS_ROW_WABASH_CENTRE = [-87.625690, 41.881435];
export const JEWELERS_ROW_WABASH_BBOX = [-87.626018, 41.880880, -87.625328, 41.882009];   // west, south, east, north

// The outlines in meters from the center (x east, z south), northwest corner first, then down Wabash
const MALLERS = [[-25.83, -61.11], [-25.07, -32.27], [2.17, -32.99], [7.28, -37.26], [26.44, -37.77], [25.78, -62.48]];
const JEWELERS = [[-22.99, -29.16], [-25.47, -26.62], [-24.87, -12.03], [22.83, -13.12], [22.72, -19.12], [26.7, -19.2], [26.65, -24.16], [25.3, -24.2], [25.33, -27.12], [22.56, -27.18], [22.5, -29.91]];
const SHARP = [[-24.34, 36.78], [-23.93, 60.33], [28.69, 59.3], [27.69, 36.03], [15.23, 36.21], [15.27, 41.83], [5.0, 41.92], [4.84, 36.35]];
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(JEWELERS_ROW_WABASH_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - JEWELERS_ROW_WABASH_CENTRE[1]) * KZ];
}

/** The three basemap buildings the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function jewelersRowWabashBuildingFootprints(origin = JEWELERS_ROW_WABASH_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [MALLERS, JEWELERS, SHARP].map((r) => [...r, r[0]].flatMap(([x, z]) => [x + cx, z + cz]));
}
export const jewelersRowWabashSite = jewelersRowWabashBuildingFootprints;

// ---------- colors ----------
const ENAMEL = 0xe6e4dc, ENAMEL2 = 0xd9d7ce, GRANITE = 0x45423f;                          // Mallers
const RED = 0xa65c4a, BUFF = 0xd3c7ab, BUFF2 = 0xc2b598, IRON = 0x39574f, COMMON = 0x9a7a62, GREY = 0x9b9894;   // Jewelers
const TAN = 0xad9676, TAN2 = 0x9d8769, GOLD = 0xab8a55, STEEL = 0x2c3835, PARTY = 0xa58f76;   // Sharp
const WHITE = 0xe2e3e0, PALE = 0xc9ccca;

export function buildJewelersRowWabash({ THREE, origin = JEWELERS_ROW_WABASH_CENTRE } = {}) {
  let seed = 1882;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const grey = (v, a = 1) => "rgba(" + [v, v, v].map(Math.round).join(",") + "," + a + ")";
  // soft grime: faint vertical streaks, shared by the walls and the roofs
  const grime = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, r = 8 + rnd() * 34; g.fillStyle = grey(rnd() < 0.6 ? 90 : 255, a * rnd()); for (const q of [x, x - w]) g.fillRect(q, y, r * 0.5, r * 2); } };
  // brick, 2.4 x 2.4 m a tile
  const brickTex = paint(512, 512, (g, w, h) => {
    g.fillStyle = grey(212); g.fillRect(0, 0, w, h);
    for (let r = 0; r < 32; r++) for (let i = 0; i < 12; i++) { g.fillStyle = grey(226 + rnd() * 29); g.fillRect((i + (r % 2) / 2) * w / 12 + 1, r * 16 + 1, w / 12 - 2, 14); if (i === 11 && r % 2) g.fillRect(-w / 24, r * 16 + 1, w / 12 - 1, 14); }
    grime(g, w, h, 36, 0.08);
  });
  // stone and terra-cotta blocks, 2.4 x 2.4 m a tile
  const stoneTex = paint(256, 256, (g, w, h) => {
    g.fillStyle = grey(226); g.fillRect(0, 0, w, h);
    for (let r = 0; r < 4; r++) for (let i = -1; i < 3; i++) { g.fillStyle = grey(238 + rnd() * 16); g.fillRect((i + (r % 2) / 2) * w / 3 + 1, r * 64 + 1, w / 3 - 2, 62); }
    grime(g, w, h, 24, 0.07);
  });
  const roofTex = paint(512, 512, (g, w, h) => {
    g.fillStyle = grey(243); g.fillRect(0, 0, w, h); grime(g, w, h, 80, 0.07);
    g.fillStyle = grey(212); for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, h);
  });
  /*
   * The windows. Top row: eight dark one-over-one sashes, some with four-light tops (Mallers). Second row: eight green
   * one-over-one sashes (Jewelers). Third row: four Chicago windows, a wide light between two narrow sashes (Sharp).
   */
  const glassTex = paint(1024, 768, (g) => {
    const pane = (x, y, w, h, shade) => { const s = g.createLinearGradient(0, y, 0, y + h); s.addColorStop(0, "#7d8f99"); s.addColorStop(0.5, "#4b5a63"); s.addColorStop(1, "#323e46"); g.fillStyle = s; g.fillRect(x, y, w, h); g.fillStyle = "#bdbbae"; g.fillRect(x, y, w, h * shade); };
    for (const [y, frame] of [[0, "#4a4742"], [256, "#3f5f59"]]) for (let i = 0; i < 8; i++) {
      const x = i * 128; g.fillStyle = frame; g.fillRect(x, y, 128, 256); pane(x + 11, y + 10, 106, 234, [0.45, 0, 0.62, 0.3, 0, 0.5, 0.2, 0][i]);
      g.fillStyle = frame; g.fillRect(x + 8, y + 122, 112, 9); if (!y && i % 2) { g.fillRect(x + 61, y + 10, 5, 114); g.fillRect(x + 8, y + 62, 112, 4); }
    }
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = [0.25, 0, 0.5, 0.1][i]; g.fillStyle = "#33433e"; g.fillRect(x, 512, 256, 256);
      pane(x + 8, 522, 46, 236, s); pane(x + 68, 522, 120, 236, s); pane(x + 202, 522, 46, 236, s);
      g.fillStyle = "#33433e"; for (const q of [x + 8, x + 202]) g.fillRect(q, 634, 46, 8);
    }
  });
  // shopfronts and wide lower windows: three big panes under a transom
  const shopTex = paint(256, 256, (g) => {
    g.fillStyle = "#272c2b"; g.fillRect(0, 0, 256, 256);
    for (const [x, w] of [[7, 74], [91, 74], [175, 74]]) for (const [y, h] of [[7, 48], [63, 186]]) { const s = g.createLinearGradient(0, y, 0, y + h); s.addColorStop(0, "#6b7a81"); s.addColorStop(1, "#38434a"); g.fillStyle = s; g.fillRect(x, y, w, h); if (h > 60) { g.fillStyle = "rgba(224,205,165,0.2)"; g.fillRect(x, 150, w, 70); } }
  });
  /*
   * Sullivan's ornament, redrawn from the 1967 drawings and 1964 photos, and the other two buildings' trim: 16 pictures of
   * 256 px, light relief over a dark ground.
   */
  const ornTex = paint(1024, 1024, (g) => {
    const cell = (n, ground, f) => { g.save(); g.translate((n % 4) * 256, Math.floor(n / 4) * 256); g.beginPath(); g.rect(0, 0, 256, 256); g.clip(); g.fillStyle = grey(ground); g.fillRect(0, 0, 256, 256); f(); g.restore(); };
    const line = (v, w, f) => { g.strokeStyle = grey(v); g.lineWidth = w; g.lineCap = "round"; g.beginPath(); f(); g.stroke(); };
    const both = (w, f) => { g.save(); g.translate(4, 6); line(112, w + 3, f); g.restore(); line(248, w, f); };   // a line with its shadow
    const dot = (x, y, r, v) => { g.fillStyle = grey(v); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
    const rose = (x, y, r) => { dot(x + 3, y + 5, r + 3, 110); dot(x, y, r, 246); dot(x, y, r * 0.68, 128); for (let i = 0; i < 8; i++) dot(x + r * 0.8 * Math.cos(i * 0.785), y + r * 0.8 * Math.sin(i * 0.785), r * 0.13, 150); dot(x, y, r * 0.42, 250); dot(x, y, r * 0.16, 100); };
    const curl = (x, y, r, s, w) => both(w, () => { for (let i = 0; i <= 40; i++) { const t = i / 40 * 9, q = r * (1 - i / 48); g[i ? "lineTo" : "moveTo"](x + s * q * Math.cos(t + 1.6), y + q * Math.sin(t + 1.6)); } });
    const edge = () => line(226, 14, () => g.rect(3, 3, 250, 250));
    // 0: four roses on stems round a bud
    cell(0, 152, () => { both(9, () => { for (const s of [-1, 1]) { g.moveTo(128, 246); g.quadraticCurveTo(128 + s * 30, 150, 128 + s * 92, 176); g.moveTo(128, 246); g.quadraticCurveTo(128 + s * 20, 90, 128 + s * 60, 74); } }); for (const [x, y] of [[36, 176], [220, 176], [54, 64], [202, 64]]) rose(x, y, 34); g.fillStyle = grey(250); g.beginPath(); g.ellipse(128, 96, 22, 66, 0, 0, 7); g.fill(); line(120, 6, () => { g.moveTo(128, 40); g.lineTo(128, 160); }); edge(); });
    // 1: a fan of plumes over two curled leaves
    cell(1, 150, () => { both(8, () => { for (let i = -5; i <= 5; i++) { g.moveTo(128, 190); g.quadraticCurveTo(128 + i * 14, 90, 128 + i * 23, 26 + Math.abs(i) * 5); } }); rose(128, 78, 26); for (const s of [-1, 1]) curl(128 + s * 66, 190, 46, s, 12); edge(); });
    // 2: fern leaves lying left and right
    cell(2, 150, () => { both(8, () => { for (const s of [-1, 1]) { g.moveTo(128, 200); g.quadraticCurveTo(128 + s * 60, 60, 128 + s * 118, 110); for (let i = 1; i < 7; i++) { const x = 128 + s * i * 17, y = 200 - i * 21 + i * i * 1.6; g.moveTo(x, y); g.lineTo(x + s * 26, y + 50); g.moveTo(x, y); g.lineTo(x + s * 6, y - 40); } } }); edge(); });
    // 3: a row of four pointed pyramids with a bead in each
    cell(3, 206, () => { for (let i = 0; i < 4; i++) { const x = i * 64; const t = (v, p) => { g.fillStyle = grey(v); g.beginPath(); p.forEach(([a, b], k) => g[k ? "lineTo" : "moveTo"](x + a, b)); g.fill(); }; t(120, [[4, 16], [60, 16], [32, 240]]); t(250, [[4, 16], [32, 90], [32, 240]]); t(165, [[4, 16], [60, 16], [32, 90]]); dot(32, 86, 12, 252); dot(34, 90, 5, 90); } });
    // 4: three roses joined by bars, over a small ribbed block
    cell(4, 214, () => { both(16, () => { g.moveTo(40, 84); g.lineTo(216, 84); }); for (const x of [40, 128, 216]) { dot(x + 3, 90, 44, 90); dot(x, 84, 40, 250); dot(x, 84, 28, 130); dot(x, 84, 18, 246); dot(x, 84, 7, 90); } g.fillStyle = grey(120); for (let i = 0; i < 4; i++) g.fillRect(90, 160 + i * 22, 76, 10); });
    // 5: two squares crossed corner to corner
    cell(5, 200, () => { for (const x of [4, 132]) { g.fillStyle = grey(168); g.fillRect(x, 10, 120, 236); both(7, () => { g.moveTo(x + 8, 20); g.lineTo(x + 112, 236); g.moveTo(x + 112, 20); g.lineTo(x + 8, 236); }); dot(x + 60, 128, 22, 250); dot(x + 60, 128, 9, 100); line(110, 5, () => g.rect(x + 3, 12, 114, 232)); } });
    // 6: two arched panels with a disc in each, in the iron
    cell(6, 214, () => { for (const x of [0, 128]) { line(110, 12, () => { g.moveTo(x + 16, 236); g.lineTo(x + 16, 86); g.arc(x + 64, 86, 48, Math.PI, 0); g.lineTo(x + 112, 236); g.closePath(); }); dot(x + 67, 146, 24, 90); dot(x + 64, 142, 21, 252); dot(x + 64, 142, 8, 110); } });
    // 7: the cresting: tulips hanging in a row under a ragged band
    cell(7, 210, () => { g.fillStyle = grey(242); g.fillRect(0, 0, 256, 70); for (let i = 0; i < 8; i++) { const x = i * 32 + 16; both(5, () => { g.moveTo(x, 60); g.lineTo(x, 200); g.moveTo(x - 11, 90); g.lineTo(x, 180); g.lineTo(x + 11, 90); }); dot(x, 40, 9, 150); } g.fillStyle = grey(140); g.fillRect(0, 70, 256, 7); });
    // 8: a pair of sunk panels in the iron
    cell(8, 226, () => { for (const x of [14, 134]) { line(110, 10, () => g.rect(x, 40, 108, 176)); line(250, 6, () => g.rect(x + 10, 52, 88, 154)); } });
    // 9: the ground-floor pilaster: a leafy capital, crossed squares, a fluted shaft and a paneled foot
    cell(9, 226, () => { curl(76, 26, 26, -1, 8); curl(180, 26, 26, 1, 8); for (const [x, y] of [[40, 66], [136, 66], [40, 88], [136, 88]]) { line(120, 5, () => { g.rect(x, y, 80, 18); g.moveTo(x, y); g.lineTo(x + 80, y + 18); g.moveTo(x + 80, y); g.lineTo(x, y + 18); }); } for (const x of [86, 122, 158]) line(140, 9, () => { g.moveTo(x, 124); g.lineTo(x, 172); }); for (const y of [56, 112, 182, 234]) { g.fillStyle = grey(130); g.fillRect(0, y, 256, 5); } for (const x of [40, 136]) line(130, 6, () => g.rect(x, 196, 80, 28)); });
    // 10: scrolls under the arch
    cell(10, 150, () => { for (const s of [-1, 1]) { curl(128 + s * 62, 176, 54, s, 11); curl(128 + s * 66, 76, 38, -s, 9); } both(9, () => { for (let i = -3; i <= 3; i++) { g.moveTo(128, 150); g.lineTo(128 + i * 22, 20 + Math.abs(i) * 7); } }); rose(128, 70, 24); edge(); });
    // 11: a Greek key
    cell(11, 236, () => line(140, 16, () => { for (const x of [0, 128]) { g.moveTo(x, 216); g.lineTo(x + 16, 216); g.lineTo(x + 16, 40); g.lineTo(x + 112, 40); g.lineTo(x + 112, 170); g.lineTo(x + 60, 170); g.lineTo(x + 60, 104); } }));
    // 12: small arches on corbels, for the frieze of the Sharp Building
    cell(12, 226, () => { for (let i = 0; i < 4; i++) { const x = i * 64; line(120, 9, () => { g.moveTo(x + 8, 210); g.lineTo(x + 8, 90); g.arc(x + 32, 90, 24, Math.PI, 0); g.lineTo(x + 56, 210); }); dot(x + 32, 120, 11, 250); dot(x, 224, 14, 160); } });
    // 13: a rope of beads
    cell(13, 120, () => { for (let i = 0; i < 16; i++) { g.fillStyle = grey(250); g.beginPath(); g.ellipse(120, i * 16 + 8, 84, 6, 0.05, 0, 7); g.fill(); } });
    // 14: a hood on a palmette stem
    cell(14, 236, () => { both(9, () => { g.moveTo(128, 60); g.lineTo(128, 176); }); for (let i = 0; i < 9; i++) both(7, () => { g.moveTo(128, 60); g.lineTo(128 + 44 * Math.cos(i * 0.785), 50 + 40 * Math.sin(i * 0.785)); }); g.fillStyle = grey(130); g.fillRect(8, 196, 240, 14); g.fillStyle = grey(252); g.fillRect(8, 180, 240, 14); dot(128, 206, 26, 250); });
    // 15: a target of rings
    cell(15, 236, () => { for (const [r, v] of [[112, 110], [98, 250], [66, 110], [54, 246], [26, 90]]) dot(128, 128, r, v); });
  });

  // ======== geometry: one buffer per material ========
  const std = (map, rough, metal = 0) => new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: metal, vertexColors: true });
  // material, meters per texture tile
  const MATS = { brick: [std(brickTex, 0.95), 2.4], stone: [std(stoneTex, 0.88), 2.4], orn: [std(ornTex, 0.88), 1], glass: [std(glassTex, 0.55, 0.05), 1], shop: [std(shopTex, 0.55, 0.05), 1], roof: [std(roofTex, 0.92), 8], metal: [std(null, 0.75, 0.15), 1] };
  const buf = {}; for (const k in MATS) buf[k] = { p: [], n: [], u: [], c: [] };
  const col = new THREE.Color();
  const tri = (m, a, b, c, ua, ub, uc, hex) => {
    const t = buf[m], e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n); if (l < 1e-7) return;
    col.setHex(hex);
    for (const [p, u] of [[a, ua], [b, ub], [c, uc]]) { t.p.push(...p); t.n.push(n[0] / l, n[1] / l, n[2] / l); t.u.push(...u); t.c.push(col.r, col.g, col.b); }
  };
  // a flat convex shape seen counterclockwise from its front; texture coordinates in meters unless given
  const poly = (m, pts, hex, uv) => {
    const k = MATS[m][1], a = pts[0], b = pts[1], c = pts[pts.length - 1], wide = (i) => Math.max(...pts.map((p) => p[i])) - Math.min(...pts.map((p) => p[i]));
    const flat = Math.abs((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])) > 1e-4, alongX = wide(0) > wide(2);   // flat: it has an area in plan, like a roof
    const U = uv || pts.map((p) => (flat ? [p[0] / k, p[2] / k] : [(alongX ? p[0] : p[2]) / k, p[1] / k]));
    for (let i = 1; i < pts.length - 1; i++) tri(m, pts[0], pts[i], pts[i + 1], U[0], U[i], U[i + 1], hex);
  };
  /* A wall's own frame: u to the right as seen from outside, y up, d out of the wall. (x, z) is where u = 0, (nx, nz) faces out */
  const frame = (x, z, nx, nz) => ({ at: (u, y, d) => [x + nz * u + nx * d, y, z - nx * u + nz * d] });
  // the wall from corner P to corner Q, left to right from outside; back sets it behind the outline
  const wallOf = (P, Q, back = 0) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), nz = (Q[0] - P[0]) / L, nx = -(Q[1] - P[1]) / L; return { ...frame(P[0] - nx * back, P[1] - nz * back, nx, nz), L }; };
  const sub = (F, d0) => ({ at: (u, y, d) => F.at(u, y, d + d0) });
  // a box in a wall's frame. faces: f front, l left, r right, t top, b bottom, k back
  const box = (m, F, u0, u1, y0, y1, d0, d1, hex, faces = "flrtb") => {
    const P = (u, y, d) => F.at(u, y, d), q = (a, b, c, d) => poly(m, [a, b, c, d], hex);
    if (faces.includes("f")) q(P(u0, y0, d1), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d1));
    if (faces.includes("k")) q(P(u1, y0, d0), P(u0, y0, d0), P(u0, y1, d0), P(u1, y1, d0));
    if (faces.includes("l")) q(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0));
    if (faces.includes("r")) q(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1));
    if (faces.includes("t")) q(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0));
    if (faces.includes("b")) q(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1));
  };
  // a picture from one of the painted sheets, upright in a wall's frame
  const card = (m, F, u0, u1, y0, y1, d, s0, s1, hex = 0xffffff, t0 = 0, t1 = 1) => poly(m, [F.at(u0, y0, d), F.at(u1, y0, d), F.at(u1, y1, d), F.at(u0, y1, d)], hex, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]]);
  // one of the 16 ornaments, on a slab d thick. part: how much of the picture to use, [left, right, bottom, top]
  const orn = (F, n, u0, u1, y0, y1, d, hex, part = [0, 1, 0, 1], sides = "lrtb") => {
    const s = (n % 4) / 4, t = 0.75 - Math.floor(n / 4) / 4, e = 0.002, k = 0.25 - 2 * e;
    card("orn", F, u0, u1, y0, y1, d, s + e + part[0] * k, s + e + part[1] * k, hex, t + e + part[2] * k, t + e + part[3] * k);
    if (sides) box("stone", F, u0, u1, y0, y1, d - 0.12, d, hex, sides);
  };
  const TINT = [0xffffff, 0xe6ebee, 0xd3dade];
  const sash = (F, l, r, y0, y1, d, row = 0) => { const i = Math.floor(rnd() * 8), t = 1 - row / 3; card("glass", F, l, r, y0, y1, d, i / 8 + 0.001, (i + 1) / 8 - 0.001, TINT[Math.floor(rnd() * 3)], t - 1 / 3 + 0.002, t - 0.002); };
  const wide = (F, l, r, y0, y1, d) => { const i = Math.floor(rnd() * 4); card("glass", F, l, r, y0, y1, d, i / 4 + 0.001, (i + 1) / 4 - 0.001, TINT[Math.floor(rnd() * 3)], 0.002, 1 / 3 - 0.002); };
  /*
   * A flat wall with holes. zones is a list of [top, material, color], bottom up; cols a list of { a, b, holes: [[y0, y1, draw]], hex, m }.
   * Between the columns the wall runs its full height; in a column it fills between the holes. depth is how far each hole's sides go in.
   */
  const facade = (F, u0, u1, y0, y1, zones, cols, depth = 0.25) => {
    const strip = (a, b, p, q, m, hex) => {
      if (b - a < 0.005 || q - p < 0.005) return;
      if (hex !== undefined) return box(m, F, a, b, p, q, 0, 0, hex, "f");
      let y = p; for (const [t, zm, zh] of zones) { if (t <= y) continue; const e = Math.min(t, q); box(zm, F, a, b, y, e, 0, 0, zh, "f"); y = e; if (y >= q) break; }
    };
    let u = u0;
    for (const c of cols) {
      strip(u, c.a, y0, y1); let y = y0;
      const [, zm, zh] = zones[0], m = c.m || zm, hex = c.hex === undefined ? zh : c.hex;
      for (const [s, h, draw] of c.holes) {
        strip(c.a, c.b, y, s, m, c.hex);
        box(m, F, c.a - 0.1, c.a, s, h, -depth, 0, hex, "r"); box(m, F, c.b, c.b + 0.1, s, h, -depth, 0, hex, "l");
        box(m, F, c.a, c.b, h, h + 0.1, -depth, 0, hex, "b"); box(m, F, c.a, c.b, s - 0.1, s, -depth, 0, hex, "t");
        draw(c.a, c.b, s, h, -depth); y = h;
      }
      strip(c.a, c.b, y, y1, m, c.hex); u = c.b;
    }
    strip(u, u1, y0, y1);
  };
  // an outline moved out by d (in, when negative), corners mitered; closed or an open run of walls
  const offset = (pts, d, closed) => pts.map((p, i) => {
    const N = pts.length, nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const n1 = i || closed ? nrm(pts[(i - 1 + N) % N], p) : null, n2 = i < N - 1 || closed ? nrm(p, pts[(i + 1) % N]) : null, a = n1 || n2, b = n2 || n1, k = d / (1 + a[0] * b[0] + a[1] * b[1]);
    return [p[0] + (a[0] + b[0]) * k, p[1] + (a[1] + b[1]) * k];
  });
  // a molding along an open run of walls, d out from them, with closed ends
  const band = (pts, y0, y1, d, m, hex) => {
    const o = offset(pts, d), i = offset(pts, -0.03), V = (p, y) => [p[0], y, p[1]], N = pts.length - 1;
    for (let k = 0; k < N; k++) { const a = o[k], b = o[k + 1]; poly(m, [V(a, y0), V(b, y0), V(b, y1), V(a, y1)], hex); poly(m, [V(a, y1), V(b, y1), V(i[k + 1], y1), V(i[k], y1)], hex); poly(m, [V(i[k], y0), V(i[k + 1], y0), V(b, y0), V(a, y0)], hex); }
    poly(m, [V(i[0], y0), V(o[0], y0), V(o[0], y1), V(i[0], y1)], hex); poly(m, [V(o[N], y0), V(i[N], y0), V(i[N], y1), V(o[N], y1)], hex);
  };
  // the back and top of a parapet round a roof: base is the roof's height, a number or a function of z
  const parapet = (ring, base, top, t, hex, m = "stone") => {
    const i = offset(ring, -t, true), N = ring.length, B = typeof base === "function" ? base : () => base;
    for (let k = 0; k < N; k++) { const n = (k + 1) % N, a = i[k], b = i[n], P = ring[k], Q = ring[n]; poly(m, [[b[0], B(b[1]) - 0.05, b[1]], [a[0], B(a[1]) - 0.05, a[1]], [a[0], top, a[1]], [b[0], top, b[1]]], hex); poly(m, [[P[0], top, P[1]], [Q[0], top, Q[1]], [b[0], top, b[1]], [a[0], top, a[1]]], hex); }
    return i;
  };
  // a roof of any shape, with holes
  const cap = (ring, base, hex, holes = [], m = "roof") => {
    const B = typeof base === "function" ? base : () => base, v = (r) => r.map(([x, z]) => new THREE.Vector2(x, z)), all = [ring, ...holes].flat();
    for (const f of THREE.ShapeUtils.triangulateShape(v(ring), holes.map(v))) {
      let [a, b, c] = f.map((j) => [all[j][0], B(all[j][1]), all[j][1]]);
      if ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0) [b, c] = [c, b];
      poly(m, [a, b, c], hex);
    }
  };
  // a round part: rings of [radius, height]
  const round = (x, z, rings, n, hex, top) => {
    const at = ([r, y], i) => { const t = i * 2 * Math.PI / n; return [x + r * Math.sin(t), y, z + r * Math.cos(t)]; };
    for (let r = 1; r < rings.length; r++) for (let i = 0; i < n; i++) poly("metal", [at(rings[r - 1], i), at(rings[r - 1], i + 1), at(rings[r], i + 1), at(rings[r], i)], hex);
    poly("metal", Array.from({ length: n }, (_, i) => at(rings[rings.length - 1], i)), top);
  };
  // boxes on the roofs, turned with their building: x and z ranges are where the middle of the box is measured
  const turned = (nx) => { const nz = Math.sqrt(1 - nx * nx), F = frame(0, 0, nx, nz); return (m, x0, x1, z0, z1, y0, y1, hex, faces = "fklrt") => { const x = (x0 + x1) / 2, z = (z0 + z1) / 2, u = x * nz - z * nx, d = x * nx + z * nz, w = (x1 - x0) / 2, h = (z1 - z0) / 2; box(m, F, u - w, u + w, y0, y1, d - h, d + h, hex, faces); }; };
  const along = (P, Q, u) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) * u / L, P[1] + (Q[1] - P[1]) * u / L]; };

  // ================================ Mallers Building ================================
  {
    const [NW, SW, A, B, SE, NE] = MALLERS, F2 = 5.2, BH = 3.6, F5 = 16, FH = 3.72, ROOF = 79.4, TOP = 80.6;
    const fl = (k) => (k < 5 ? F2 + (k - 2) * BH : F5 + (k - 5) * FH), hole = (k, d) => [fl(k) + 0.72, fl(k) + 2.86, d];
    // the two street fronts: bays of paired windows between piers, over a base of wider windows and dark shopfronts
    for (const [P, Q, n, w] of [[NW, SW, 5, 1.55], [NE, NW, 11, 1.22]]) {
      const F = wallOf(P, Q), L = F.L, C = 0.75, p = (L - 2 * C) / n, pier = n === 5 ? 1.0 : 0.85, cols = [], low = [], shops = [], G = sub(F, -0.16);
      for (let i = 0; i < n; i++) {
        const a = C + i * p + pier / 2, b = a + p - pier, m = (a + b) / 2;
        cols.push({ a, b, holes: [[F5 + 0.35, ROOF - 0.75, () => {
          // inside a bay: two windows a floor, a slim mullion between, spandrels a little back from the piers
          const g = n === 5 ? 0.34 : 0.26, s = [[m - g / 2 - w, m - g / 2], [m + g / 2, m + g / 2 + w]];
          facade(G, a, b, F5 + 0.35, ROOF - 0.75, [[99, "stone", ENAMEL2]], s.map(([l, r]) => ({ a: l, b: r, holes: Array.from({ length: 17 }, (_, k) => hole(k + 5, (x0, x1, y0, y1, d) => sash(G, x0, x1, y0, y1, d))) })), 0.2);
          for (let k = 5; k <= 21; k++) box("stone", G, s[0][0] - 0.06, s[1][1] + 0.06, fl(k) + 0.57, fl(k) + 0.7, 0, 0.09, ENAMEL, "ftb");
        }]] });
        low.push({ a: a + 0.05, b: b - 0.05, holes: [2, 3, 4].map((k) => [fl(k) + 0.8, fl(k) + 2.95, (x0, x1, y0, y1, d) => { if (n === 5) wide(F, x0, x1, y0, y1, d); else { const h = (x0 + x1) / 2; sash(F, x0, h - 0.05, y0, y1, d); sash(F, h + 0.05, x1, y0, y1, d); box("metal", F, h - 0.05, h + 0.05, y0, y1, d, d + 0.08, 0x4a4742, "flr"); } }]) });
        shops.push({ a: a - 0.05, b: b + 0.05, holes: [[0.45, 4.1, (x0, x1, y0, y1, d) => card("shop", F, x0, x1, y0, y1, d, 0, n === 5 ? 1 : 0.67)]] });
        for (const k of [2, 3, 4]) box("stone", F, a - 0.03, b + 0.03, fl(k) + 0.64, fl(k) + 0.79, 0, 0.12, ENAMEL, "flrtb");
      }
      facade(F, 0, L, 0, 4.75, [[99, "stone", GRANITE]], shops, 0.4);
      facade(F, 0, L, 4.75, F5, [[99, "brick", ENAMEL]], low, 0.3);
      facade(F, 0, L, F5, TOP, [[99, "stone", ENAMEL]], cols, 0.16);
      // brackets under the cornice, and the Greek key on it and on the belt over the 4th floor
      const m = Math.round(L / 1.15); for (let i = 0; i < m; i++) { const u = (i + 0.5) * L / m; box("stone", F, u - 0.16, u + 0.16, 79.12, 79.6, 0.05, 0.75, ENAMEL2, "flrb"); }
      const q = Math.round(L / 1.6); for (let i = 0; i < q; i++) { orn(F, 11, i * L / q, (i + 1) * L / q, 79.98, 80.44, 1.06, ENAMEL, [0, 1, 0, 1], ""); orn(F, 11, i * L / q, (i + 1) * L / q, 15.62, 15.98, 0.45, ENAMEL, [0, 1, 0, 1], ""); }
    }
    // the plainer south walls on the alley and the east wall: columns of single and paired windows in white brick
    const plain = (P, Q, at, from) => {
      const F = wallOf(P, Q); facade(F, 0, F.L, 0, TOP, [[4.75, "stone", GRANITE], [99, "brick", ENAMEL]], at.map((u) => ({ a: u - 0.58, b: u + 0.58, m: "brick", hex: ENAMEL, holes: Array.from({ length: 22 - from }, (_, k) => hole(k + from, (x0, x1, y0, y1, d) => sash(F, x0, x1, y0, y1, d))) })), 0.2);
      for (const u of at) for (let k = from; k <= 21; k++) box("stone", F, u - 0.66, u + 0.66, fl(k) + 0.57, fl(k) + 0.7, 0, 0.08, ENAMEL2, "ft");
    };
    const pair = (...c) => c.flatMap((u) => [u - 0.82, u + 0.82]);
    plain(SW, A, [3.5, ...pair(7.9, 12.25, 16.6, 20.95, 25.2)], 2); plain(A, B, [3.3], 2); plain(B, SE, [2.2, ...pair(6, 11, 16)], 2); plain(SE, NE, pair(3, 7.7, 12.4, 17.1, 21.8), 2);
    // belts and the cornice, turning a little onto the plain walls
    const run = [along(NE, SE, 1.7), NE, NW, SW, along(SW, A, 1.7)];
    for (const [y0, y1, d] of [[4.75, 5.05, 0.18], [15.3, 15.6, 0.22], [15.6, 16.0, 0.4], [16.0, 16.18, 0.52], [67.75, 68.0, 0.2], [68.0, 68.3, 0.42], [78.8, 79.1, 0.18], [79.6, 79.95, 0.88], [79.95, 80.46, 1.0], [80.46, 80.66, 1.12]]) band(run, y0, y1, d, "stone", ENAMEL);
    cap(parapet(MALLERS, ROOF, TOP, 0.4, ENAMEL2), ROOF, 0xc4c9cd);
    // the low penthouse over the middle of the roof (2025 aerial), its height assumed
    const put = turned(0.0264), PH = 82.2;
    for (const [x0, x1, z0, z1, f] of [[-17.5, 3, -50.9, -36.6, "fkl"], [3, 17.4, -50.9, -38.4, "fkr"]]) { put("brick", x0, x1, z0, z1, ROOF - 0.1, PH, ENAMEL2, f); }
    cap([[-17.12, -50.45], [-16.75, -36.17], [3.38, -36.7], [3.33, -38.57], [17.35, -38.94], [17.03, -51.35]], PH, 0xced2d5);
    put("stone", -17.6, 3.1, -36.75, -36.45, PH - 0.12, PH + 0.18, ENAMEL, "fklrtb"); put("stone", -17.6, 17.5, -51.05, -50.75, PH - 0.12, PH + 0.18, ENAMEL, "fklrtb"); put("stone", 3.1, 17.5, -38.55, -38.25, PH - 0.12, PH + 0.18, ENAMEL, "fklrtb"); put("stone", -17.65, -17.35, -50.7, -36.8, PH - 0.12, PH + 0.18, ENAMEL, "fklrtb"); put("stone", 17.25, 17.55, -50.7, -38.6, PH - 0.12, PH + 0.18, ENAMEL, "fklrtb");
    // the brick chimney with its round flue, fan units, brown vents and white caps
    put("brick", 2.4, 6.6, -45.2, -43.4, PH - 0.1, PH + 1.1, 0x9b6f58); round(5.2, -44.3, [[0.75, PH + 1.1], [0.75, PH + 2.6], [0.85, PH + 2.6], [0.85, PH + 2.85], [0.6, PH + 2.85]], 18, 0x3a3532, 0x171515);
    for (const x of [-5.6, -4.1, -2.6]) { put("metal", x, x + 1.3, -47.2, -45.2, PH - 0.05, PH + 1.2, 0xb9bfc0); round(x + 0.63, -46.35, [[0.5, PH + 1.2], [0.5, PH + 1.32]], 12, 0x7b8284, 0x3a4042); }
    for (const x of [-11.6, -5.7, -2.3, 3.2, 8.1]) { put("brick", x, x + 1.1, -49.6, -48.7, PH - 0.05, PH + 0.8, 0x8d6a57); put("metal", x - 0.05, x + 1.15, -49.65, -48.65, PH + 0.8, PH + 0.88, 0x6d6964); }
    for (const [x, z, y] of [[-11.8, -47.1, PH], [-6.3, -39.4, PH], [12.6, -42.8, PH], [14.5, -58.6, ROOF], [-11, -57.9, ROOF]]) round(x, z, [[0.45, y], [0.45, y + 0.5], [0.62, y + 0.5], [0.4, y + 0.85]], 14, WHITE, WHITE);
    for (const [x, z, y] of [[-8, -58.2, ROOF], [6.3, -58.7, ROOF], [6.3, -55.3, ROOF], [-8, -54.6, ROOF], [22.6, -51.5, ROOF], [-22.6, -44.6, ROOF], [12.4, -48.4, PH], [21.6, -42.2, ROOF]]) put("metal", x - 0.55, x + 0.55, z - 0.45, z + 0.45, y - 0.05, y + 0.35, PALE);
    put("metal", 18.3, 19.8, -49.8, -46.4, ROOF - 0.05, ROOF + 1.8, 0x8d7868); put("metal", 18.2, 20.6, -46.2, -45.1, ROOF - 0.05, ROOF + 1, 0x7f817e);
  }

  // ================================ Jewelers' Building ================================
  {
    const a = JEWELERS[0], b = JEWELERS[1], c = JEWELERS[2], s = JEWELERS[3], ne = JEWELERS[10], ROOF = 24.5, TOP = 25.7;
    const W = wallOf(b, c), CH = wallOf(a, b), K = W.L / 595, U = (px) => (px - 407) * K, Y = (py) => (1340 - py) / 41.5;   // px, py: the 1967 elevation's own pixels
    // the front's bands of red brick and buff stone, bottom up
    const Z = [[6.75, "stone", BUFF], [8.0, "brick", RED], [8.5, "stone", BUFF], [9.6, "brick", RED], [11.55, "stone", BUFF], [13.75, "brick", RED], [15.95, "stone", BUFF], [18.1, "brick", RED], [20.05, "stone", BUFF], [21.15, "brick", RED], [21.6, "stone", BUFF], [22.4, "brick", RED], [TOP, "stone", BUFF]];
    // a slim iron colonette with blocks at its foot, middle and head
    const post = (F, u, w, y0, y1, d0, d1, blocks) => { box("metal", F, u - w / 2, u + w / 2, y0, y1, d0, d1, IRON, "flr"); for (const [y, h, e] of blocks) box("metal", F, u - w / 2 - e, u + w / 2 + e, y, y + h, d0, d1 + e, IRON); };
    /* One narrow bay, uc its middle: windows with their lintels, colonettes and three tiers of carved panels. Shared by both ends of the front and the cut corner. */
    const h = 42 * K, bay = (F, uc) => {
      const l = uc - h, r = uc + h, one = (x0, x1, y0, y1, d) => sash(F, x0, x1, y0, y1, d, 1);
      // the carved work: 5th floor panels, 4th floor points, 3rd floor roses, 2nd floor hood
      for (const [x0, x1] of [[l - 0.08, uc - 0.07], [uc + 0.07, r + 0.08]]) { orn(F, 0, x0, x1, Y(337), Y(312), 0.06, BUFF, [0, 1, 0.02, 0.98]); orn(F, 1, x0, x1, Y(362), Y(339.5), 0.06, BUFF); orn(F, 2, x0, x1, Y(387), Y(367), 0.06, BUFF, [0, 1, 0.1, 0.9]); orn(F, 3, x0, x1, Y(555), Y(532), 0.06, BUFF, [0, 1, 0, 1]); }
      orn(F, 4, l - 0.05, r + 0.05, Y(742), Y(708), 0.06, BUFF); orn(F, 14, l - 0.05, r + 0.05, Y(926), Y(888.5), 0.06, BUFF, [0, 1, 0.1, 1]);
      box("stone", F, l - 0.1, r + 0.1, Y(927), Y(921), 0, 0.16, BUFF);
      for (const y of [Y(562), Y(742)]) for (const [x0, x1] of [[l, l + 0.5], [r - 0.5, r]]) poly("stone", x0 === l ? [F.at(x0, y - 0.3, -0.02), F.at(x0 + 0.5, y - 0.01, -0.02), F.at(x0, y - 0.01, -0.02)] : [F.at(x1, y - 0.3, -0.02), F.at(x1, y - 0.01, -0.02), F.at(x0, y - 0.01, -0.02)], BUFF);   // the lintels' curved ends
      const tl = uc - 0.1, tr = uc + 0.1;
      return { a: l, b: r, m: "stone", hex: BUFF, holes: [[Y(1078), Y(928), one], [Y(868), Y(743), one], [Y(690), Y(563), one], [Y(518), Y(389), (x0, x1, y0, y1, d) => { one(x0, tl, y0, y1, d); one(tr, x1, y0, y1, d); post(F, uc, 0.2, y0, y1, d, 0, [[y0, 0.3, 0.03], [(y0 + y1) / 2 - 0.12, 0.26, 0.05], [y1 - 0.36, 0.3, 0.05]]); }]] };
    };
    const star = (F, u0, u1) => orn(F, 5, u0, u1, Y(408), Y(395), 0.06, BUFF);
    // ---- the wide middle bay: iron from the 3rd floor to the arch ----
    const L = U(562), R = U(851), mid = (L + R) / 2, IR = -0.3;
    const arc = (u) => Y(372) + (Y(338) - Y(372)) * (1 - ((u - mid) / ((R - L) / 2)) ** 2);
    const screen = () => {
      const three = [[572, 655], [665, 748], [757, 840]].map((p) => p.map(U)), six = [[570, 608], [616, 654], [663, 700], [709, 746], [755, 793], [802, 840]].map((p) => p.map(U)), G = sub(W, IR);
      const pane = (x0, x1, y0, y1, d) => sash(G, x0, x1, y0, y1, d, 1);
      facade(G, L, R, Y(877), Y(528), [[99, "metal", IRON]], three.map(([x0, x1]) => ({ a: x0, b: x1, holes: [[Y(868), Y(745), pane], [Y(690), Y(568), pane]] })), 0.12);
      facade(G, L, R, Y(528), Y(392), [[99, "metal", IRON]], six.map(([x0, x1]) => ({ a: x0, b: x1, holes: [[Y(517), Y(393), pane]] })), 0.12);
      // sunk panels over the 3rd floor, arched panels with discs over the 4th, and their moldings
      three.forEach(([x0, x1]) => orn(G, 8, x0, x1, Y(737), Y(706), 0.06, IRON, [0, 1, 0.1, 0.9]));
      six.forEach(([x0, x1]) => orn(G, 6, x0 - 0.05, x1 + 0.05, Y(556), Y(529), 0.14, IRON));
      for (const [y0, y1, d] of [[Y(744), Y(739), 0.14], [Y(703), Y(697), 0.16], [Y(562), Y(557), 0.16], [Y(527), Y(522), 0.2]]) box("metal", G, L + 0.01, R - 0.01, y0, y1, 0, d, IRON, "ftb");
      for (const px of [660, 752.5]) { const u = U(px); post(G, u, 0.17, Y(877), Y(528), 0, 0.26, [[Y(877), 0.24, 0.13], [Y(871), 0.5, 0.07], [Y(815), 0.2, 0.05], [Y(752), 0.3, 0.05], [Y(720), 0.2, 0.06], [Y(690), 0.2, 0.05], [Y(580), 0.3, 0.05]]); }
      for (const px of [612, 658.5, 704.5, 750.5, 797.5]) post(G, U(px), 0.1, Y(566), Y(393), 0, 0.3, [[Y(566), 0.18, 0.05], [Y(522), 0.28, 0.05], [Y(460), 0.22, 0.06], [Y(405), 0.26, 0.06]]);
      // the six carved panels under the arch, cut to its curve
      const S = sub(W, -0.2); poly("stone", [G.at(L, Y(392), 0.1), G.at(R, Y(392), 0.1), ...Array.from({ length: 13 }, (_, i) => { const u = R + (L - R) * i / 12; return G.at(u, arc(u), 0.1); })], BUFF2);
      box("stone", G, L, R, Y(392), Y(387), 0.1, 0.2, BUFF, "ftb");
      six.forEach(([x0, x1], i) => { const xs = [0, 1, 2, 3, 4].map((k) => x0 + (x1 - x0) * k / 4), y0 = Y(385), H = Y(341) - y0; for (let k = 0; k < 4; k++) { const [p, q] = [xs[k], xs[k + 1]], tp = arc(p) - 0.09 - y0, tq = arc(q) - 0.09 - y0, s0 = 0.502 + 0.246 * (i % 2 ? 1 - k / 4 : k / 4), s1 = 0.502 + 0.246 * (i % 2 ? 1 - (k + 1) / 4 : (k + 1) / 4), v = (t) => 0.252 + 0.246 * Math.min(1, t / H); poly("orn", [S.at(p, y0, 0.06), S.at(q, y0, 0.06), S.at(q, y0 + tq, 0.06), S.at(p, y0 + tp, 0.06)], BUFF, [[s0, 0.252], [s1, 0.252], [s1, v(tq)], [s0, v(tp)]]); } });
    };
    // the stone over the arch, and the arch's underside
    const over = () => { const n = 16, p = (i) => L + (R - L) * i / n; for (let i = 0; i < n; i++) { const u = p(i), v = p(i + 1); poly("stone", [W.at(u, arc(u), 0), W.at(v, arc(v), 0), W.at(v, 24.95, 0), W.at(u, 24.95, 0)], BUFF); poly("stone", [W.at(u, arc(u), IR), W.at(v, arc(v), IR), W.at(v, arc(v), 0), W.at(u, arc(u), 0)], BUFF2); }
      for (let i = 1; i < 8; i++) { const u = L + (R - L) * i / 8, t = u + (u - mid) * 0.12, y = arc(u) + 0.03; poly("stone", [W.at(u - 0.02, y, 0.05), W.at(u + 0.02, y, 0.05), W.at(t + 0.02, 24.88, 0.05), W.at(t - 0.02, 24.88, 0.05)], 0x9c8f76); } };
    // the big three-part window of the 2nd floor in its molded green frame
    const second = (x0, x1, y0, y1, d) => { const G = sub(W, d); facade(G, x0, x1, y0, y1, [[99, "metal", IRON]], [[576, 655], [668, 747], [760, 839]].map(([p, q]) => ({ a: U(p), b: U(q), holes: [[Y(1066), Y(930), (l, r, y, t, e) => sash(G, l, r, y, t, e, 1)]] })), 0.1); for (const [e, w] of [[0.18, 0.13], [0.3, 0.06]]) { box("metal", G, x0, x0 + w, y0, y1, 0, e, IRON, "fr"); box("metal", G, x1 - w, x1, y0, y1, 0, e, IRON, "fl"); box("metal", G, x0 + w, x1 - w, y1 - w, y1, 0, e, IRON, "fb"); box("metal", G, x0 + w, x1 - w, y0, y0 + w, 0, e, IRON, "ft"); } };
    const north = bay(W, U(484)), south = bay(W, U(926.5));
    for (const F of [W, CH]) box("stone", F, 0, F.L, 5.4, 6.02, 0, 0, GREY, "f");
    facade(W, 0, W.L, 6.02, 24.95, Z, [north, { a: L, b: R, m: "stone", hex: BUFF, holes: [[Y(1077), Y(915), second]] }, south].map((k, i) => (i === 1 ? { ...k, holes: [k.holes[0], [Y(877), 24.95, screen]] } : k)), 0.3);
    over();
    facade(CH, 0, CH.L, 6.02, 24.95, Z, [bay(CH, CH.L / 2)], 0.3);
    star(W, 0.12, U(437)); star(W, U(531), U(558)); star(W, U(854), U(880)); star(W, U(972), W.L - 0.12); star(CH, 0.06, CH.L / 2 - h - 0.1); star(CH, CH.L / 2 + h + 0.1, CH.L - 0.06);
    // ---- sill belts, cornice and the crested parapet ----
    const all = [along(a, ne, 0.5), a, b, c], left = [along(a, ne, 0.5), a, b, along(b, c, L)], right = [along(b, c, R), c];
    band(all, Y(1091), Y(1080), 0.14, "metal", IRON); band(all, Y(886), Y(881), 0.1, "stone", BUFF2); band(all, Y(881), Y(876), 0.18, "stone", BUFF);
    for (const r of [left, right]) for (const [p, q] of [[703, 692], [528, 518]]) { band(r, Y(p), Y(p) + 0.12, 0.1, "stone", BUFF2); band(r, Y(p) + 0.12, Y(q), 0.18, "stone", BUFF); }
    for (const [y0, y1, d] of [[24.8, 24.95, 0.12], [24.95, 25.08, 0.24], [25.08, 25.24, 0.36]]) band(all, y0, y1, d, "stone", BUFF);
    for (const [F, n] of [[W, 10], [CH, 2]]) {
      box("stone", F, 0, F.L, 24.95, TOP, 0, 0, BUFF, "f");
      for (let i = 0; i < n; i++) orn(F, 7, i * F.L / n + 0.01, (i + 1) * F.L / n - 0.01, 25.3, 25.68, 0.06, BUFF, [0, 1, 0, 1], "tb");
      const t = Math.round(F.L / 0.27); for (let i = 0; i < t; i++) { const u = (i + 0.5) * F.L / t, y = TOP + 0.05 + 0.05 * (i % 2); box("stone", F, u - 0.08, u + 0.08, TOP - 0.02, y, -0.2, 0.02, BUFF2, "fklrt"); }
    }
    // the finials: a gabled block with a target and a knob
    const finial = (F, u) => {
      const P = [[-0.44, 25.24], [0.44, 25.24], [0.44, 25.72], [0.2, 26.02], [0.2, 26.18], [0.1, 26.28], [-0.1, 26.28], [-0.2, 26.18], [-0.2, 26.02], [-0.44, 25.72]], d0 = -0.3, d1 = 0.16;
      poly("stone", P.map(([x, y]) => F.at(u + x, y, d1)), BUFF); poly("stone", [...P].reverse().map(([x, y]) => F.at(u + x, y, d0)), BUFF);
      P.forEach(([x, y], i) => { const [p, q] = P[(i + 1) % P.length]; if (i) poly("stone", [F.at(u + p, q, d1), F.at(u + x, y, d1), F.at(u + x, y, d0), F.at(u + p, q, d0)], BUFF2); });
      orn(F, 15, u - 0.21, u + 0.21, 25.6, 26.02, 0.21, BUFF, [0, 1, 0, 1], ""); box("stone", F, u - 0.03, u + 0.03, 25.26, 25.6, 0.16, 0.2, 0x8f836c, "flr");
    };
    for (const px of [425, 542, 865, 984]) finial(W, U(px)); finial(CH, 0.5); finial(CH, CH.L - 0.5);
    // ---- the ground floor: carved stone piers, shopfronts between them, a plain granite band above ----
    const shop = (F) => (x0, x1, y0, y1, d) => card("shop", F, x0, x1, y0, y1, d, 0, Math.min(1, (x1 - x0) / 3.2 * 0.67));
    const hole = [[0.35, 4.25]], G0 = [[0.35, "stone", GRANITE], [4.4, "stone", BUFF2], [5.4, "stone", GREY]];
    const shops = [[446, 525], [570, 657], [664, 751], [758, 846], [889, 964]].map((p) => p.map(U));
    facade(W, 0, W.L, 0, 5.4, G0, shops.map(([x0, x1], i) => ({ a: x0, b: x1, m: "stone", hex: GREY, holes: hole.map(([p, q]) => [i === 4 ? 0.06 : p, q, shop(W)]) })), 0.45);
    facade(CH, 0, CH.L, 0, 5.4, G0, [{ a: 0.7, b: CH.L - 0.7, m: "stone", hex: GREY, holes: [[0.35, 4.25, shop(CH)]] }], 0.45);
    band(all, 4.4, 4.62, 0.14, "stone", GREY);
    for (const [F, u0, u1] of [[W, 0.1, U(442)], [W, U(530), U(564)], [W, U(851), U(885)], [W, U(969), W.L - 0.1], [CH, 0.08, 0.62], [CH, CH.L - 0.62, CH.L - 0.08]]) { orn(F, 9, u0, u1, 0.62, 4.36, 0.1, BUFF); box("stone", F, u0 - 0.04, u1 + 0.04, 0, 0.62, 0, 0.18, BUFF2, "flrt"); }
    // ---- the alley wall: common brick, ten columns of windows toward the middle (1967 plan), and the plain south and east walls ----
    const NO = wallOf(ne, a), at = [516, 550, 584, 630, 664, 699, 733, 780, 815, 850, 993].map((p) => NO.L - (p + 21.5 - 275) / 17.03).reverse(), floors = [[7.0, 9.4], [11.6, 13.9], [15.8, 18.1], [20, 22.2]];
    facade(NO, 0, NO.L, 0, TOP, [[TOP, "brick", COMMON]], at.map((u) => ({ a: u - 0.6, b: u + 0.6, holes: floors.map(([p, q]) => [p, q, (x0, x1, y0, y1, d) => sash(NO, x0, x1, y0, y1, d, 1)]) })), 0.2);
    for (const u of at) for (const [p] of floors) box("stone", NO, u - 0.7, u + 0.7, p - 0.17, p - 0.02, 0, 0.1, BUFF2, "ftlrb");
    orn(NO, 9, NO.L - 1.0, NO.L - 0.1, 0.62, 4.36, 0.1, BUFF); box("stone", NO, NO.L - 1.05, NO.L - 0.06, 0, 0.62, 0, 0.18, BUFF2, "flrt");
    const SO = wallOf(c, s), EA = wallOf(s, ne); box("brick", SO, 0, SO.L, 0, TOP, 0, 0, COMMON, "f");
    facade(EA, 0, EA.L, 0, TOP, [[TOP, "brick", COMMON]], [1.7, 4.2].map((u) => ({ a: u - 0.6, b: u + 0.6, holes: floors.map(([p, q]) => [p, q, (x0, x1, y0, y1, d) => sash(EA, x0, x1, y0, y1, d, 1)]) })), 0.2);
    // ---- the roof: a light well by the south wall, the chimney and elevator shaft at the back, ducts and units (2025 aerial) ----
    const put = turned(0.0229), ring = [a, b, c, s, ne], WELL = [[-4.3, -15.55], [-4.26, -13.45], [8.75, -13.75], [8.7, -15.85]], WB = 19.4;
    cap(parapet(ring, ROOF, TOP, 0.36, COMMON, "brick"), ROOF, 0xc9c5bb, [WELL]);
    WELL.forEach((p, i) => { const q = WELL[(i + 1) % 4]; poly("stone", [[q[0], WB, q[1]], [p[0], WB, p[1]], [p[0], ROOF + 0.85, p[1]], [q[0], ROOF + 0.85, q[1]]], 0x8f8d86); });
    cap(WELL, WB, 0x77766f);
    const rim = offset(WELL, 0.22, true); WELL.forEach((p, i) => { const n = (i + 1) % 4, q = WELL[n], o = rim[i], r = rim[n]; poly("metal", [[o[0], ROOF - 0.05, o[1]], [r[0], ROOF - 0.05, r[1]], [r[0], ROOF + 0.85, r[1]], [o[0], ROOF + 0.85, o[1]]], PALE); poly("metal", [[o[0], ROOF + 0.85, o[1]], [r[0], ROOF + 0.85, r[1]], [q[0], ROOF + 0.85, q[1]], [p[0], ROOF + 0.85, p[1]]], WHITE); });
    put("stone", 1.95, 2.25, -15.6, -13.68, WB, ROOF + 0.8, 0x9a988f, "lrt");
    put("brick", 22.62, 26.55, -24.1, -19.3, 0, 25.9, COMMON); put("stone", 22.6, 26.65, -24.16, -19.24, 25.9, 26.02, PALE, "fklrtb"); put("brick", 22.62, 25.2, -27.1, -24.14, 0, 23.4, COMMON, "klrt");
    put("brick", 21, 22.35, -19.2, -17.2, ROOF - 0.05, 28, COMMON); put("stone", 20.92, 22.43, -19.28, -17.12, 28, 28.16, BUFF2, "fklrtb");
    for (const [x0, x1, z0, z1, h, hex] of [[-11.4, -10.2, -19.2, -15.7, 0.95, PALE], [-10.1, -6.9, -19.2, -18.3, 0.95, PALE], [-8.6, -6.9, -18.2, -15.9, 1.3, 0xa9aaa2], [-7, 4.6, -20.6, -19.6, 0.8, 0x9fb0bc], [3.6, 4.6, -21.7, -20.65, 1, 0xb4bcc2], [-0.9, 1.6, -19.5, -17.5, 0.55, 0x7d97a8], [-19, -16.2, -21.6, -19.9, 0.9, 0x9c9a92], [15.2, 17.2, -20.6, -19.1, 1.1, 0x8a9092], [13, 14.3, -19.8, -18.9, 0.9, PALE], [17.8, 19.6, -18.2, -16.9, 1, 0x6f7170], [-19.8, -17.3, -15.5, -13.8, 1.6, 0xd6d3c8], [-15.8, -14.6, -28.2, -27.2, 0.8, 0x7e7468], [-4.4, -3, -27.8, -26.5, 0.9, 0x857f75], [9.8, 11.2, -27.7, -26.6, 0.8, 0x8c867b], [-2.6, -1.2, -22.2, -21.4, 0.7, 0x6b6259]]) { put("metal", x0, x1, z0, z1, ROOF - 0.05, ROOF + h, hex); put("metal", x0 - 0.04, x1 + 0.04, z0 - 0.04, z1 + 0.04, ROOF + h, ROOF + h + 0.06, 0x8a8c88, "fklrtb"); }
    for (const [x0, x1, z] of [[-15.5, 9.6, -24.2], [8, 20, -23.6]]) put("metal", x0, x1, z, z + 0.12, ROOF + 0.08, ROOF + 0.2, 0x6a5e50, "fklrtb");
  }

  // ================================ Sharp Building ================================
  {
    const [NW, SW, SE, NE, C1, C2, C3, C4] = SHARP, F3 = 10.2, FH = 3.66, TOP = 53.0, fl = (k) => F3 + (k - 3) * FH, HEAD = fl(13) + 2.95;
    const roof = (z) => 52.75 - Math.max(0, Math.min(1, (z - 44) / 15)) * 1.5;   // it drains south (2022 LiDAR)
    for (const [P, Q, n, pier] of [[NW, SW, 4, 1.3], [SW, SE, 8, 1.4]]) {
      const F = wallOf(P, Q), L = F.L, C = 0.45, p = (L - 2 * C) / n, cols = [], low = [], G = sub(F, -0.3);
      for (let i = 0; i < n; i++) {
        const a = C + i * p + pier / 2 - 0.05, b = a + p - pier + 0.1;
        // a bay: Chicago windows with two green mullions, brick spandrels set back from the piers
        cols.push({ a, b, holes: [[F3 + 0.12, HEAD, () => {
          facade(G, a, b, F3 + 0.12, HEAD, [[99, "brick", TAN2]], [{ a: a + 0.12, b: b - 0.12, holes: Array.from({ length: 11 }, (_, k) => [fl(k + 3) + 0.62, fl(k + 3) + 2.92, (x0, x1, y0, y1, d) => { wide(G, x0, x1, y0, y1, d); for (const t of [0.238, 0.762]) { const u = x0 + (x1 - x0) * t; box("metal", G, u - 0.09, u + 0.09, y0, y1, d, d + 0.14, 0x33433e, "flr"); } }]) }], 0.18);
          for (let k = 3; k <= 13; k++) { box("stone", G, a, b, fl(k) + 0.46, fl(k) + 0.6, 0, 0.12, TAN, "ftb"); if (k > 3) box("stone", G, a, b, fl(k) - 0.62, fl(k) - 0.5, 0, 0.07, TAN, "ftb"); }
        }]] });
        // the rope moldings beside each bay
        for (const u of [a - 0.24, b + 0.1]) for (let k = 3; k <= 13; k++) orn(F, 13, u, u + 0.14, k === 3 ? F3 + 0.12 : fl(k), Math.min(HEAD, fl(k + 1)), 0.07, 0xb89c76, [0.1, 0.85, 0, 1], "lr");
        // the two lower floors: big panes in dark green steel
        const door = n === 4 && i === 0, x0 = a - 0.1, x1 = b + 0.1;
        low.push({ a: x0, b: x1, m: "metal", hex: STEEL, holes: [...(door ? [] : [[0.5, 4.5, (l, r, y0, y1, d) => card("shop", F, l, r, y0, y1, d, 0, 1)]]), [5.75, 8.85, (l, r, y0, y1, d) => { card("shop", F, l, r, y0, y1, d, 0, 1); for (const t of [0.34, 0.67]) { const u = l + (r - l) * t; box("metal", F, u - 0.07, u + 0.07, y0, y1, d, d + 0.14, STEEL, "flr"); } }]] });
        if (door) {
          // the terra-cotta entrance at the north end
          box("stone", F, x0, x0 + 0.75, 0, 4.7, 0, 0.3, GOLD); box("stone", F, x1 - 0.75, x1, 0, 4.7, 0, 0.3, GOLD); box("stone", F, x0, x1, 4.7, 5.3, 0, 0.36, GOLD); box("stone", F, x0 - 0.1, x1 + 0.1, 5.3, 5.5, 0, 0.55, GOLD);
          const m = 6; for (let j = 0; j < m; j++) orn(F, 12, x0 + j * (x1 - x0) / m, x0 + (j + 1) * (x1 - x0) / m, 4.76, 5.26, 0.42, 0xc2a26a, [0, 0.5, 0, 1], "tb");
          for (const u of [x0 + 0.14, x1 - 0.61]) for (let j = 0; j < 4; j++) orn(F, 13, u, u + 0.47, 0.5 + j, 1.5 + j, 0.36, 0xc2a26a, [0.1, 0.9, 0, 0.5], "lr");
          box("metal", F, x0 + 0.75, x1 - 0.75, 3.1, 4.7, 0, 0.12, 0x5a4a2e, "fb"); card("shop", F, x0 + 0.75, x1 - 0.75, 0, 3.1, 0.06, 0, 0.67);
        }
      }
      facade(F, 0, L, 0, F3 - 0.8, [[0.4, "stone", GRANITE], [99, "brick", TAN]], low, 0.35);
      facade(F, 0, L, F3 - 0.8, TOP, [[99, "brick", TAN]], cols, 0.3);
      const m = Math.round(L / 2.1); for (let i = 0; i < m; i++) orn(F, 12, i * L / m, (i + 1) * L / m, 50.35, 51.5, 0.06, 0xb0946f, [0, 1, 0, 1], "tb");
      const q = Math.round(L / 0.7); for (let i = 0; i < q; i++) { const u = (i + 0.5) * L / q; box("stone", F, u - 0.12, u + 0.12, 51.72, 52.08, 0.05, 0.5, TAN2, "flrb"); }
    }
    const run = [along(NW, C4, 1.4), NW, SW, SE, along(SE, NE, 1.4)];
    for (const [y0, y1, d] of [[9.4, 9.75, 0.16], [9.75, 10.05, 0.36], [10.05, 10.27, 0.55], [HEAD + 0.03, HEAD + 0.26, 0.14], [51.5, 51.72, 0.2], [52.08, 52.45, 0.66], [52.45, 52.85, 0.8], [52.85, 53.04, 0.92]]) band(run, y0, y1, d, "stone", y0 > 50 || y0 < 11 ? TAN : TAN2);
    // plain brick: the north party wall, the alley wall with its windows (assumed), the light court
    const side = (P, Q, at, from, y0) => { const F = wallOf(P, Q); facade(F, 0, F.L, y0, TOP, [[99, "brick", PARTY]], at.map((u) => ({ a: u - 0.65, b: u + 0.65, holes: Array.from({ length: 14 - from }, (_, k) => [fl(k + from) + 0.75, fl(k + from) + 2.85, (l, r, p, q, d) => sash(F, l, r, p, q, d)]) })), 0.2); for (const u of at) for (let k = from; k <= 13; k++) box("stone", F, u - 0.75, u + 0.75, fl(k) + 0.59, fl(k) + 0.73, 0, 0.09, TAN, "ftb"); };
    const pair = (...c) => c.flatMap((u) => [u - 0.85, u + 0.85]);
    side(SE, NE, pair(3.2, 7.4, 11.7, 16, 20.2), 3, 0); side(NE, C1, [], 13, 0); side(C4, NW, [], 13, 0);
    side(C1, C2, [2.8], 3, F3); side(C2, C3, pair(2.4, 7.8), 3, F3); side(C3, C4, [2.8], 3, F3);
    cap([C1, C2, C3, C4], F3, 0xb9b7b0); { const F = wallOf(C1, C4); box("brick", F, 0, F.L, 0, F3, 0, 0, PARTY, "f"); }
    cap(parapet(SHARP, roof, TOP, 0.36, 0xb7a58c), roof, WHITE);
    // ---- penthouses: a tall one by the north wall, lower ones behind (2022 LiDAR, 2025 aerial) ----
    const put = turned(0.0175), hut = (x0, x1, z0, z1, top, hex, m = "brick") => { put(m, x0, x1, z0, z1, 50.5, top, hex, "fklr"); put("roof", x0 + 0.25, x1 - 0.25, z0 + 0.25, z1 - 0.25, top - 0.4, top, WHITE, "t"); for (const [a, b, c, d] of [[x0 - 0.05, x1 + 0.05, z0 - 0.05, z0 + 0.25], [x0 - 0.05, x1 + 0.05, z1 - 0.25, z1 + 0.05], [x0 - 0.05, x0 + 0.25, z0 + 0.25, z1 - 0.25], [x1 - 0.25, x1 + 0.05, z0 + 0.25, z1 - 0.25]]) put("stone", a, b, c, d, top, top + 0.3, 0xb48a6e, "fklrtb"); };
    hut(-17.6, -6.3, 37.6, 43.3, 60.7, 0xa9775a); hut(-6.1, 3.9, 37.2, 41, 56.2, PARTY); hut(17, 21.6, 36.9, 41.4, 59.4, 0xb29a80); hut(21.8, 25.6, 37.4, 41, 55.4, PARTY);
    for (const x of [-15.5, -12.5, -9.5]) put("metal", x, x + 1.1, 43.28, 43.42, 57.2, 59, 0x3c4443, "flrt");
    // the cooling tower with its two fans, on a steel frame
    put("metal", 15, 21.2, 44.6, 50.4, 55.6, 58.6, 0xaab2b2, "fklrtb"); for (let y = 56; y < 58.4; y += 0.5) put("metal", 14.94, 21.26, 44.54, 50.46, y, y + 0.2, 0x7d8789, "fklrtb");
    for (const x of [16.6, 19.7]) round(x + 0.02, 47.5, [[1.4, 58.6], [1.4, 59.3], [1.25, 59.3], [1.2, 58.9]], 20, 0x8c9596, 0x3a4244);
    for (const x of [15.1, 18, 20.9]) for (const z of [44.8, 50]) put("metal", x, x + 0.2, z, z + 0.2, roof(z) - 0.05, 55.6, 0x7f8482, "fklr");
    put("metal", 14.2, 22, 43.9, 44.64, 55.3, 55.42, 0x8f9694, "fklrtb"); put("metal", 14.2, 22, 50.36, 51.1, 55.3, 55.42, 0x8f9694, "fklrtb");
    // greenhouse skylights and a row of small pyramids in weathered green metal
    const glassy = (x0, x1, z0, z1, h) => { const y = roof(z1), F = [[x0, y + 0.45, z0], [x0, y + 0.45, z1], [x1, y + 0.45, z1], [x1, y + 0.45, z0]], t = [(x0 + x1) / 2, y + 0.45 + h, (z0 + z1) / 2]; put("metal", x0 - 0.12, x1 + 0.12, z0 - 0.12, z1 + 0.12, y - 0.4, y + 0.45, 0x7f9a90); F.forEach((p, i) => poly("metal", [p.map((v, k) => v + (k === 1 ? 0.06 : 0)), F[(i + 1) % 4].map((v, k) => v + (k === 1 ? 0.06 : 0)), t], [0x8fa9a0, 0xa9beb6, 0x9ab3aa, 0x7c958c][i])); };
    for (const x of [-9.3, -3.7, 1.9, 7.4, 13]) glassy(x, x + 1.8, 52.8, 54.6, 0.6);
    for (const [x0, x1, z0, z1] of [[-20.2, -14.8, 44.6, 48.3], [-9.4, -6.6, 43.7, 47.6]]) {
      const y = roof(z0); put("metal", x0, x1, z0, z1, y - 0.8, y + 0.7, 0x8a8f88, "fklr"); const xm = (x0 + x1) / 2, e = y + 0.7, r = y + 1.7;
      poly("metal", [[x0, e, z0], [x0, e, z1], [xm, r, z1], [xm, r, z0]], 0x89a89d); poly("metal", [[x1, e, z1], [x1, e, z0], [xm, r, z0], [xm, r, z1]], 0x9bb8ae); poly("metal", [[x0, e, z1], [x1, e, z1], [xm, r, z1]], 0x7b988e); poly("metal", [[x1, e, z0], [x0, e, z0], [xm, r, z0]], 0x7b988e);
      const n = Math.round((z1 - z0) / 0.6); for (let i = 0; i <= n; i++) { const z = z0 + i * (z1 - z0) / n; poly("metal", [[x0, e + 0.06, z - 0.03], [x0, e + 0.06, z + 0.03], [xm, r + 0.06, z + 0.03], [xm, r + 0.06, z - 0.03]], 0x5f7a71); poly("metal", [[xm, r + 0.06, z - 0.03], [xm, r + 0.06, z + 0.03], [x1, e + 0.06, z + 0.03], [x1, e + 0.06, z - 0.03]], 0x5f7a71); }
    }
    // air handlers, ducts and fans
    for (const [x0, x1, z0, z1, h, hex] of [[17.6, 26.4, 51.2, 53.4, 2.2, 0x9ca3a3], [1.2, 2.6, 42.2, 45.6, 3.2, 0xb6bcbc], [1.2, 2.6, 48.2, 52, 3, 0xb6bcbc], [4.6, 13.2, 43.1, 44.4, 1.6, 0xcfd3d2], [8.4, 9.4, 44.4, 48.6, 1.3, 0xbfc5c5], [4.8, 6.2, 47.6, 49.4, 1.4, 0xa7adad], [-2.6, -1.1, 48.4, 49.8, 0.9, WHITE], [-14.6, -13, 52.6, 54.2, 0.6, PALE], [22.8, 25, 54.6, 56.6, 1.1, 0xb59a7c], [4, 5.2, 55.8, 57, 0.9, 0xa7825f], [8.7, 10.2, 49.6, 51, 0.9, PALE]]) { const y = roof(z0); put("metal", x0, x1, z0, z1, y - 0.6, y + h, hex); put("metal", x0 - 0.05, x1 + 0.05, z0 - 0.05, z1 + 0.05, y + h, y + h + 0.08, 0x878d8c, "fklrtb"); }
    for (const z of [43, 44.7, 49, 50.7]) round(1.9, z, [[0.5, roof(z) + 3], [0.5, roof(z) + 3.5]], 14, 0x8f9696, 0x3a4142);
    round(17.6, 42.6, [[0.6, 52], [0.6, 60.2], [0.75, 60.2], [0.75, 60.5], [0.5, 60.5]], 16, 0x5b5148, 0x1d1a18);
  }

  // ======== one mesh per material ========
  const g = new THREE.Group(); g.name = "jewelers-row-wabash";
  for (const k in MATS) {
    const b = buf[k], geo = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, MATS[k][0]); mesh.name = "jewelers-row-" + k; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  const [cx, cz] = centreAt(origin);
  g.position.set(cx, 0, cz);
  return g;
}
