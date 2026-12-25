/*
 * Kimpton Gray Hotel, 39 S LaSalle St, Chicago: the former New York Life Building, at the northeast corner of LaSalle and Monroe, as it stands today.
 * Exterior only: outside walls and roof. By Jenney & Mundie. The 12-story west part along LaSalle was finished in 1894; in 1898 a 13-story east part
 * lengthened the Monroe front from 141 to 233 ft and the west part got a 13th floor; the 14th floor came in 1903. The top cornice was removed in
 * the 1900s, which left the brick band under the roof edge. It became a hotel, designed by Gensler, in 2016, with a glass-roofed rooftop bar.
 *
 * LaSalle (west) and Monroe (south) are street fronts: gray granite up to the third floor, brown-gray terra cotta above. The finished front turns
 * the north corner for one bay; the rest of the north side is glazed brick on an alley, with a light court. The east side is a party wall.
 *
 * Measured: outline and center (OpenStreetMap way 147486327); roof edge, decks, penthouses and court floor (2022 LiDAR); roof parts (2025 aerial).
 * Scaled from three photos with cameras fitted together to the outline: bays, piers, windows, ledges; about 0.2 m on the west half, 0.5 m farther east.
 * Assumed: the alley and court walls and their windows; the penthouses' walls; storefronts and doors since the hotel opened; depths; aging.
 * Left out: signs, awnings, lamps, flags. The carved panels are plain scrollwork without figures.
 * Replaces OpenStreetMap way 147486327. Sources and licenses: kimpton-gray-hotel.md. 39,941 triangles, 25 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along Monroe St
 * and v south along LaSalle St, turned TURN from true east and south.
 */
export const KIMPTON_GRAY_HOTEL_CENTRE = [-87.631761, 41.880889];
export const KIMPTON_GRAY_HOTEL_BBOX = [-87.632208, 41.880765, -87.631326, 41.881016];   // west, south, east, north: the ledges included

const M_LAT = 111070;
const TURN = 0.0153;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6313407, 41.8809611], [-87.6313418, 41.8809969], [-87.6316237, 41.8809924], [-87.6316237, 41.881002], [-87.6317889, 41.8810001], [-87.6317872, 41.8809311], [-87.6319013, 41.8809278], [-87.6319018, 41.8809585], [-87.6319891, 41.8809572], [-87.63199, 41.8809983], [-87.632192, 41.8809952], [-87.6321911, 41.8809626], [-87.6321893, 41.8808921], [-87.6321871, 41.8808091], [-87.6321863, 41.8807781], [-87.6321387, 41.8807787], [-87.6319476, 41.8807809], [-87.6319319, 41.880781], [-87.6317047, 41.8807836], [-87.6314212, 41.8807868], [-87.6313342, 41.8807878]];
/* The walls in the turned frame: the outer lines, the inner corners of the light court, and the step in the alley wall. */
const W = -35.5, E = 35, N = -12.35, S = 11.81, CW = -18.82, CM = -11.58, CE = -2.13, CN = -7.84, CS = -4.5, JOG = 11.5, NE = -11.4;
/* Along each front: the first pier's center from the corner, bay spacing on Monroe and LaSalle, and half a pier's width. */
const C0 = 5.35, PM = 4.6, PL = 4.49, HALF = 0.65;
/*
 * Heights: ledge over the second floor, ledge over the third, first terra cotta sill and floor spacing, ledge under the four ornate floors,
 * brick band, and roof edge; then the roof deck and the light court's floor.
 */
const LEDGE = 8.95, GRANITE = 13, SILL = 13.1, FLOOR = 3.4, FRIEZE = 37.5, BRICK = 50.85, TOP = 53.1, DECK = 52.6, COURT = 12;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function kimptonGrayHotelBuildingFootprints(origin = KIMPTON_GRAY_HOTEL_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildKimptonGrayHotel({ THREE, origin = KIMPTON_GRAY_HOTEL_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Eight courses of four blocks, each a slightly different tone, with thin joints and faint weathering. */
  const blocks = (base, joint, vary, line = 3) => canvas(1024, 1024, (g, w) => {
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) {
      const x = i * 256 + (r % 2) * 128, y = r * 128, q = ((i + 4) % 4) * 7 + r * 31; g.fillStyle = tone([base[0] + (hash(q + 3) - 0.5) * 8, base[1], base[2] - (hash(q + 5) - 0.5) * 8], (hash(q) - 0.5) * vary); g.fillRect(x, y, 256, 128);
      g.fillStyle = joint; g.fillRect(x, y, 256, line); g.fillRect(x, y, line, 128);
    }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(60,50,42,0.035)"; g.fillRect(hash(i) * w, hash(i + 50) * w, 20 + hash(i + 9) * 90, 100 + hash(i + 7) * 260); }
  });
  const LIGHT = "#b3a391", TAN = "#958574", DARK = "rgba(52,42,34,0.62)";
  /* The carved panel: a beaded frame round plain scrollwork with a boss in the middle. */
  const panel = canvas(256, 384, (g, w, h) => {
    g.fillStyle = "#84766a"; g.fillRect(0, 0, w, h); g.fillStyle = LIGHT; for (let i = 0; i < 16; i++) for (const y of [16, h - 16]) { g.beginPath(); g.arc(12 + i * 15.5, y, 5.5, 0, 7); g.fill(); } for (let i = 0; i < 23; i++) for (const x of [16, w - 16]) { g.beginPath(); g.arc(x, 24 + i * 15.3, 5.5, 0, 7); g.fill(); }
    g.strokeStyle = LIGHT; g.lineWidth = 8; g.strokeRect(34, 34, w - 68, h - 68); g.fillStyle = "#6d6157"; g.fillRect(40, 40, w - 80, h - 80);
    for (const [o, c] of [[3, "rgba(40,32,26,0.7)"], [0, LIGHT]]) { g.strokeStyle = g.fillStyle = c; g.lineWidth = 9; for (const sx of [-1, 1]) for (const sy of [-1, 1]) { g.beginPath(); g.arc(128 + sx * 40 + o, 192 + sy * 92 + o, 25, 0, 5.2); g.stroke(); g.beginPath(); g.arc(128 + sx * 36 + o, 192 + sy * 38 + o, 17, 1, 6.6); g.stroke(); g.beginPath(); g.arc(128 + sx * 40 + o, 192 + sy * 92 + o, 9, 0, 7); g.fill(); } g.beginPath(); g.ellipse(128 + o, 192 + o, 24, 32, 0, 0, 7); g.fill(); g.fillRect(124 + o, 66 + o, 8, 252); }
    g.fillStyle = TAN; g.beginPath(); g.ellipse(128, 192, 13, 20, 0, 0, 7); g.fill();
  });
  /* Running bands. Eggs: carved band between the top floors. Swag: hanging scallops. Leaf: upright tongues on the pier heads. Wave: running scrolls in granite. */
  const strip = (bg, paint) => canvas(256, 128, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); paint(g, w, h); });
  const eggs = strip(TAN, (g, w, h) => { g.fillStyle = DARK; g.fillRect(0, 30, w, 58); g.fillStyle = LIGHT; for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(32 + i * 64, 58, 21, 25, 0, 0, 7); g.fill(); g.fillRect(i * 64 - 3, 32, 6, 54); } g.fillRect(0, 0, w, 20); for (let i = 0; i < 12; i++) g.fillRect(i * 21.33 + 3, 98, 13, 22); });
  const swag = strip(TAN, (g, w, h) => { g.fillStyle = DARK; g.fillRect(0, 44, w, 84); for (let i = 0; i < 3; i++) { g.fillStyle = LIGHT; g.beginPath(); g.arc(42.7 + i * 85.33, 44, 39, 0, Math.PI); g.fill(); g.fillStyle = TAN; g.beginPath(); g.arc(42.7 + i * 85.33, 44, 26, 0, Math.PI); g.fill(); g.fillStyle = LIGHT; g.beginPath(); g.arc(42.7 + i * 85.33, 56, 9, 0, 7); g.fill(); } g.fillRect(0, 0, w, 26); });
  const leaf = strip(TAN, (g, w, h) => { for (let i = 0; i < 4; i++) { g.fillStyle = DARK; g.beginPath(); g.ellipse(32 + i * 64, 70, 28, 48, 0, 0, 7); g.fill(); g.fillStyle = LIGHT; g.beginPath(); g.ellipse(32 + i * 64, 70, 19, 40, 0, 0, 7); g.fill(); g.fillStyle = TAN; g.fillRect(30 + i * 64, 40, 4, 66); } g.fillStyle = LIGHT; g.fillRect(0, 0, w, 14); g.fillRect(0, h - 10, w, 10); });
  const stoneLeaf = strip("#a5a39b", (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(62,62,58,0.6)"; g.fillRect(i * 32 + 4, 22, 22, 66); g.fillStyle = "#bfbdb4"; g.fillRect(i * 32 + 8, 24, 13, 60); } g.fillStyle = "#c2c0b7"; g.fillRect(0, 0, w, 16); g.fillRect(0, 96, w, 32); });
  const wave = strip("#a3a199", (g, w) => { g.strokeStyle = "rgba(60,60,56,0.7)"; g.lineWidth = 9; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(32 + i * 64, 66, 22, 0.6, 5.6); g.stroke(); g.beginPath(); g.arc(32 + i * 64, 66, 7, 0, 7); g.stroke(); } g.fillStyle = "#bdbbb2"; g.fillRect(0, 0, w, 20); g.fillRect(0, 112, w, 16); });
  /* Four sash windows side by side: two dark-framed sashes each, with sky and shades. */
  const sash = canvas(1024, 384, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = g.createLinearGradient(x, 0, x + 180, h); s.addColorStop(0, tone([112, 124, 132], hash(i) * 18)); s.addColorStop(0.5, tone([66, 74, 80], hash(i + 4) * 22)); s.addColorStop(1, tone([88, 94, 96], hash(i + 8) * 18)); g.fillStyle = s; g.fillRect(x, 0, 256, h);
      g.fillStyle = "rgba(216,210,196," + (0.35 + hash(i + 3) * 0.35) + ")"; g.fillRect(x, 0, 256, 60 + hash(i * 3 + 1) * 130); g.fillStyle = "#26272a"; for (const q of [0, 240]) g.fillRect(x + q, 0, 16, h); g.fillRect(x, 0, 256, 16); g.fillRect(x, h - 18, 256, 18); g.fillRect(x, 184, 256, 18);
    }
  });
  /* Four large panes with dim warm rooms behind, for the first two floors. */
  const shop = canvas(1024, 256, (g, w, h) => {
    for (let i = 0; i < 4; i++) { const x = i * 256, s = g.createLinearGradient(x, 0, x + 120, h); s.addColorStop(0, "#5d676c"); s.addColorStop(0.45, tone([84, 80, 72], hash(i) * 22)); s.addColorStop(1, "#6e5f4c"); g.fillStyle = s; g.fillRect(x, 0, 256, h); g.fillStyle = "rgba(226,190,132,0.32)"; for (let j = 0; j < 3; j++) g.fillRect(x + 34 + j * 74, 52 + hash(i + j) * 26, 26, 12); g.fillStyle = "#222325"; for (const q of [0, 246]) g.fillRect(x + q, 0, 10, h); g.fillRect(x, 0, 256, 9); g.fillRect(x, h - 12, 256, 12); }
  });
  /* The rooftop bar's glass roof, one framed bay to a tile. */
  const glaze = canvas(256, 512, (g, w, h) => { const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, "#8fa9a2"); s.addColorStop(1, "#a9bebd"); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(70,92,88,0.35)"; for (let i = 0; i < 7; i++) g.fillRect(hash(i) * 200, hash(i + 9) * 420, 46, 80); g.fillStyle = "#dfe4e1"; g.fillRect(0, 0, 12, h); g.fillStyle = "#c3ccc9"; g.fillRect(124, 0, 6, h); for (let i = 0; i < 4; i++) g.fillRect(0, i * 128, w, 7); });
  /* Roof coverings with faint sheets and stains. */
  const sheet = (base, line, n) => canvas(512, 512, (g, w) => { g.fillStyle = base; g.fillRect(0, 0, w, w); for (let i = 0; i < 40; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(88,90,80,0.05)" : "rgba(255,255,250,0.1)"; g.fillRect(hash(i + 7) * w, hash(i + 21) * w, 30 + hash(i + 3) * 120, 30 + hash(i + 13) * 120); } g.fillStyle = line; for (let i = 0; i < n; i++) g.fillRect(i * w / n, 0, 2, w); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    terra: mat(blocks([154, 141, 127], "rgba(70,56,46,0.42)", 14), 0xffffff, 0.9), trim: mat(null, 0xa09282, 0.9), shade: mat(null, 0x82746a, 0.95), panel: mat(panel, 0xffffff, 0.9), eggs: mat(eggs, 0xffffff, 0.9), swag: mat(swag, 0xffffff, 0.9), leaf: mat(leaf, 0xffffff, 0.9),
    granite: mat(blocks([176, 174, 166], "rgba(78,78,72,0.4)", 11), 0xffffff, 0.9), stone: mat(null, 0xb1afa6, 0.9), joint: mat(null, 0x7d7b74, 0.95), stoneLeaf: mat(stoneLeaf, 0xffffff, 0.9), wave: mat(wave, 0xffffff, 0.9),
    brick: mat(blocks([160, 141, 132], "rgba(196,186,178,0.35)", 16, 5), 0xffffff, 0.95), glazed: mat(blocks([205, 199, 183], "rgba(120,114,98,0.3)", 10), 0xffffff, 0.75), sash: mat(sash, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05), dark: mat(null, 0x2a2b2e, 0.8), bronze: mat(null, 0x55504a, 0.7, 0.15), steel: mat(null, 0xa7aaab, 0.6, 0.2),
    deck: mat(sheet("#c9cabe", "rgba(110,112,100,0.25)", 4), 0xffffff, 0.95), white: mat(sheet("#ecedea", "rgba(140,146,146,0.3)", 5), 0xffffff, 0.9), coping: mat(null, 0xc9c6bb, 0.9), metal: mat(null, 0xc6c9c6, 0.8, 0.1), unit: mat(null, 0xd9dcda, 0.75, 0.1), glaze: mat(glaze, 0xffffff, 0.5, 0.05),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { terra: [2.6, 2.72], granite: [5.2, 4.4], brick: [1.6, 1], glazed: [1.8, 1.2], eggs: [1.1, 0.85], swag: [1.35, 0.8], leaf: [0.9, 0.75], stoneLeaf: [1.1, 0.6], wave: [1.4, 0.35], deck: [6, 6], white: [6, 6], glaze: [1.63, 5.2] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat convex face, corners counterclockwise from outside; uv has a pair for each corner. */
  const face = (m, pts, uv) => {
    const n = [0, 0, 0], h = heap[m] ??= { pos: [], nor: [], uv: [] };
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(...n) || 1, k = n.map((v) => v / l);
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { h.pos.push(...pts[j]); h.nor.push(...k); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* A wall's own frame, from its left end a to its right end b as seen from outside. at(s, y, d): s metres from the left, y up, d out. */
  const seg = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
    return { L, at: (s, y, d = 0) => [a[0] + dx * s - dz * d, y, a[1] + dz * s + dx * d] };
  };
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A flat rectangle on a wall, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv) => face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? span(m, s0, s1, y0, y1));
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb", uv) => {
    const p = F.at;
    if (faces.includes("f")) rect(F, m, s0, s1, y0, y1, d1, uv);
    if (faces.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], span(m, d0, d1, y0, y1));
    if (faces.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], span(m, d0, d1, y0, y1));
    if (faces.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)], span(m, s0, s1, d0, d1));
    if (faces.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)], span(m, s0, s1, d0, d1));
  };
  /* A level rectangle facing up, or down with down = true. */
  const flat = (m, u0, u1, v0, v1, y, down) => {
    const q = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]], [w, h] = TILE[m] ?? [1, 1]; if (down) q.reverse();
    face(m, q.map(([u, v]) => [u, y, v]), q.map(([u, v]) => [u / w, v / h]));
  };
  /* The four walls of a rectangle in plan, each from its left end to its right end seen from outside: north, west, south, east. */
  const sides = (u0, u1, v0, v1) => [seg([u1, v0], [u0, v0]), seg([u0, v0], [u0, v1]), seg([u0, v1], [u1, v1]), seg([u1, v1], [u1, v0])];
  /* A plain block: four walls and a top. */
  const block = (m, u0, u1, v0, v1, y0, y1, top = m) => { for (const F of sides(u0, u1, v0, v1)) rect(F, m, 0, F.L, y0, y1); flat(top, u0, u1, v0, v1, y1); };
  /* An upright drum with a flat top. */
  const drum = (m, u, v, r, y0, y1, n, top = m) => {
    const p = (i) => [u + r * Math.cos(i / n * 2 * Math.PI), v - r * Math.sin(i / n * 2 * Math.PI)], ring = Array.from({ length: n }, (_, i) => p(i));
    for (let i = 0; i < n; i++) { const F = seg(ring[i], ring[(i + 1) % n]); rect(F, m, 0, F.L, y0, y1); }
    face(top, ring.map(([a, b]) => [a, y1, b]));
  };
  /* The four sides of an opening from a to b and y0 to y1, dep metres deep. ends picks from l(eft), r(ight), s(ill), h(ead). */
  const jambs = (F, m, a, b, y0, y1, dep, ends = "lrsh", d = 0) => {
    const p = F.at, i = d - dep;
    if (ends.includes("l")) face(m, [p(a, y0, d), p(a, y0, i), p(a, y1, i), p(a, y1, d)]);
    if (ends.includes("r")) face(m, [p(b, y0, i), p(b, y0, d), p(b, y1, d), p(b, y1, i)]);
    if (ends.includes("s")) face(m, [p(a, y0, d), p(b, y0, d), p(b, y0, i), p(a, y0, i)]);
    if (ends.includes("h")) face(m, [p(a, y1, i), p(b, y1, i), p(b, y1, d), p(a, y1, d)]);
  };

  /* A turned shape, smooth all round: profile holds [radius, height] pairs from the bottom up. */
  const turned = (m, u, v, y, profile, n) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] };
    for (let j = 0; j + 1 < profile.length; j++) {
      const [r0, y0] = profile[j], [r1, y1] = profile[j + 1], l = Math.hypot(y1 - y0, r0 - r1) || 1, ny = (r0 - r1) / l, nr = (y1 - y0) / l;
      for (let i = 0; i < n; i++) {
        const c = (k, r, q) => { const t = k / n * 2 * Math.PI; h.pos.push(u + r * Math.cos(t), y + q, v - r * Math.sin(t)); h.nor.push(nr * Math.cos(t), ny, -nr * Math.sin(t)); h.uv.push(k / n * 0.7, (y + q) / 6); };
        c(i, r0, y0); c(i + 1, r0, y0); c(i + 1, r1, y1); c(i, r0, y0); c(i + 1, r1, y1); c(i, r1, y1);
      }
    }
  };
  /* A disk on a wall: a rim and a flat face. */
  const disk = (F, m, s, y, r, d0, d1, n = 16) => { const p = (i, d) => F.at(s + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI), d); for (let i = 0; i < n; i++) face(m, [p(i, d1), p(i, d0), p(i + 1, d0), p(i + 1, d1)]); face(m, Array.from({ length: n }, (_, i) => p(i, d1))); };
  /* One of four windows painted side by side, picked by number. */
  const glass = (F, m, a, b, y0, y1, d, n) => { const i = Math.floor(hash(n) * 4) / 4; rect(F, m, a, b, y0, y1, d, [[i, 0], [i + 0.25, 0], [i + 0.25, 1], [i, 1]]); };
  /* A flat piece of wall d metres out, with openings [from, to, bottom, top, depth, true for a door without a sill] side by side in it. */
  const wall = (F, m, a, b, y0, y1, d, ops = [], side = "trim") => {
    let s = a;
    for (const [p, q, lo, hi, dep, door] of ops.filter((o) => o[0] >= a - 0.01 && o[1] <= b + 0.01).sort((x, y) => x[0] - y[0])) {
      if (p > s + 0.001) rect(F, m, s, p, y0, y1, d); if (lo > y0) rect(F, m, p, q, y0, lo, d); if (hi < y1) rect(F, m, p, q, hi, y1, d);
      jambs(F, side, p, q, lo, hi, dep, "lr" + (door ? "" : "s") + "h", d); s = q;
    }
    if (b > s + 0.001) rect(F, m, s, b, y0, y1, d);
  };

  /* ---------- the fronts ---------- */
  /*
   * Each runs from its left end to its right end seen from outside. piers and bays are [from, to]; a bay is a single arched one or a double one.
   * The alley front is the finished return, one bay long.
   */
  const SM = E - W, SL = S - N, MID = SL / 2, R = 6;
  const pierM = [...Array(8).keys()].map((i) => C0 + i * PM).concat([5, 4, 3, 2, 1, 0].map((i) => SM - C0 - i * PM)), pierL = [-1.5, -0.5, 0.5, 1.5].map((k) => MID + k * PL);
  /* The spaces between piers, given the piers' centers and the front's length. */
  const between = (c, L) => [1.5, ...c.map((p) => p + HALF)].map((a, i) => [a, i < c.length ? c[i] - HALF : L - 1.5]);
  const make = (F, L, centers, single, id) => { const gaps = between(centers, L); return { F, L, id, centers, arched: gaps.filter((_, i) => single.includes(i)), double: gaps.filter((_, i) => !single.includes(i)), piers: [[0, 1.5], ...centers.map((c) => [c - HALF, c + HALF]), [L - 1.5, L]] }; };
  const monroe = make(seg([W, S], [E, S]), SM, pierM, [0, 8, 14], 1), lasalle = make(seg([W, N], [W, S]), SL, pierL, [0, 4], 2);
  const alley = { F: seg([W + R, N], [W, N]), L: R, id: 3, centers: [HALF], arched: [[1.3, R - 1.5]], double: [], piers: [[0, 1.3], [R - 1.5, R]] };
  const fronts = [monroe, lasalle, alley];
  /* A band round all the fronts from y0 to y1, standing p metres out, mitered at the two corners. */
  const belt = (m, y0, y1, p, faces = "tb") => {
    const line = [[W + R, N - p], [W - p, N - p], [W - p, S + p], [E, S + p]], wall0 = [[W + R, N], [W, N], [W, S], [E, S]];
    for (let i = 0; i < 3; i++) {
      const a = line[i], b = line[i + 1], c = wall0[i], d = wall0[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), P = (q, y) => [q[0], y, q[1]];
      face(m, [P(a, y0), P(b, y0), P(b, y1), P(a, y1)], span(m, 0, L, y0, y1));
      if (faces.includes("t")) face(m, [P(a, y1), P(b, y1), P(d, y1), P(c, y1)]); if (faces.includes("b")) face(m, [P(c, y0), P(d, y0), P(b, y0), P(a, y0)]);
    }
    face(m, [[W + R, y0, N], [W + R, y0, N - p], [W + R, y1, N - p], [W + R, y1, N]]); face(m, [[E, y0, S + p], [E, y0, S], [E, y1, S], [E, y1, S + p]]);
  };
  /* A flat wall from a to b and y0 to y1 with one round-headed opening: center c, radius r, arch starting at height sp, dep metres deep. */
  const arched = (F, m, a, b, y0, y1, d, c, r, sp, dep, side) => {
    const n = 14, p = (i) => [c - r * Math.cos(i / n * Math.PI), sp + r * Math.sin(i / n * Math.PI)], q = (s, y, o = d) => F.at(s, y, o), [w, h] = TILE[m] ?? [1, 1];
    rect(F, m, a, c - r, y0, y1, d); rect(F, m, c + r, b, y0, y1, d); jambs(F, side, c - r, c + r, y0, sp, dep, "lr", d);
    for (let i = 0; i < n; i++) { const [s0, t0] = p(i), [s1, t1] = p(i + 1); face(m, [q(s0, t0), q(s1, t1), q(s1, y1), q(s0, y1)], [[s0 / w, t0 / h], [s1 / w, t1 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]); face(side, [q(s0, t0, d - dep), q(s1, t1, d - dep), q(s1, t1), q(s0, t0)]); }
  };
  /* A raised molding round such an opening, from radius r to r1 and d0 to d1 out, with straight legs down to y0. */
  const molding = (F, m, c, r, r1, sp, y0, d0, d1) => {
    const n = 14, p = (i, q, d) => F.at(c - q * Math.cos(i / n * Math.PI), sp + q * Math.sin(i / n * Math.PI), d);
    for (let i = 0; i < n; i++) { face(m, [p(i, r, d1), p(i + 1, r, d1), p(i + 1, r1, d1), p(i, r1, d1)]); face(m, [p(i, r1, d1), p(i + 1, r1, d1), p(i + 1, r1, d0), p(i, r1, d0)]); face(m, [p(i, r, d0), p(i + 1, r, d0), p(i + 1, r, d1), p(i, r, d1)]); }
    if (y0 < sp) for (const s of [-1, 1]) box(F, m, c + Math.min(s * r, s * r1), c + Math.max(s * r, s * r1), y0, sp, d0, d1, "flr");
  };
  /* A slim round column between a pair of windows, on a block, with a small head. */
  const column = (F, s, y0, y1, d) => {
    const [u, , v] = F.at(s, 0, d); box(F, "trim", s - 0.24, s + 0.24, y0, y0 + 0.14, d - 0.24, d + 0.24, "flrt"); box(F, "trim", s - 0.25, s + 0.25, y1 - 0.2, y1, d - 0.25, d + 0.25, "flrb");
    turned("trim", u, v, y0 + 0.14, [[0.2, 0], [0.16, y1 - y0 - 0.34]], 8);
  };

  /* ---------- first and second floors: granite piers with shopfronts and wide windows between them ---------- */
  const cap = 6.85, lintel = 7.45;
  /* A bay between two piers: shopfront, dark panel, second-floor window. */
  const shopBay = (F, a, b, n) => {
    const c = (a + b) / 2; rect(F, "stone", a, b, 0, 0.35, -0.42); face("stone", [F.at(a, 0.35, -0.42), F.at(b, 0.35, -0.42), F.at(b, 0.35, -0.6), F.at(a, 0.35, -0.6)]);
    glass(F, "shop", a, b, 0.35, 3.15, -0.6, n); box(F, "bronze", a, b, 3.15, 4.05, -0.6, -0.36, "ftb"); box(F, "bronze", a, b, 3.95, 4.15, -0.36, -0.18, "ftb"); box(F, "bronze", c - 0.05, c + 0.05, 0.35, 3.15, -0.6, -0.5, "flr");
    glass(F, "shop", a, b, 4.05, lintel, -0.6, n + 3); for (const s of [a + 0.42, b - 0.42]) box(F, "bronze", s - 0.05, s + 0.05, 4.15, lintel, -0.6, -0.5, "flr");
  };
  /* A granite pier with a foot and a carved head. */
  const pier = (F, a, b, d, l = true, r = true) => {
    const e = (l ? "l" : "") + (r ? "r" : ""), x = l ? 0.09 : 0, z = r ? 0.09 : 0; box(F, "granite", a, b, 0, lintel, -0.6, d, "f" + e);
    box(F, "stone", a - x, b + z, 0, 0.8, -0.1, d + 0.1, "ft" + e); box(F, "stone", a - x * 0.6, b + z * 0.6, 0.8, 0.95, -0.1, d + 0.06, "ft" + e); box(F, "stoneLeaf", a - x, b + z, cap, lintel - 0.12, d, d + 0.08, "ftb" + e); box(F, "stone", a - x * 1.4, b + z * 1.4, lintel - 0.12, lintel, d, d + 0.14, "fb" + e);
  };
  /* An arched entrance between two forward piers: c center, r radius of the opening, w half the space between the piers. */
  const portal = (F, c, r, w, sp, out, door, n) => {
    arched(F, "granite", c - w, c + w, 0, lintel, -0.12, c, r, sp, 1.1, "stone"); molding(F, "stone", c, r, r + 0.24, sp, sp, -0.12, -0.02); molding(F, "stoneLeaf", c, r + 0.24, r + 0.4, sp, sp, -0.12, -0.06);
    for (const s of [-1, 1]) { const q = c + s * (r + 0.2); box(F, "stone", q - 0.24, q + 0.24, sp - 0.3, sp, -0.12, 0.06, "flrtb"); box(F, "stoneLeaf", q - 0.13, q + 0.13, sp - 1.5, sp - 0.3, -0.12, -0.04, "flrb"); disk(F, "stone", c + s * (w - 0.42), lintel - 0.42, 0.27, -0.12, -0.05, 14); disk(F, "joint", c + s * (w - 0.42), lintel - 0.42, 0.13, -0.05, -0.02, 10); }
    rect(F, "shop", c - r, c + r, 0, sp + r, -1.2, [[0, 0], [0.25, 0], [0.25, 1], [0, 1]]); for (const q of [-r / 3, r / 3]) box(F, "bronze", c + q - 0.05, c + q + 0.05, 2.5, sp + r * 0.92, -1.2, -1.1, "flr"); box(F, "bronze", c - r, c + r, sp - 0.35, sp - 0.23, -1.2, -1.08, "ftb");
    if (door) { box(F, "steel", c - r, c + r, 2.25, 2.55, -1.2, -0.35, "ftb"); for (let i = 0; i <= 6; i++) { const s = c - r + 0.05 + i * (2 * r - 0.1) / 6; box(F, "steel", s - 0.04, s + 0.04, 0, 2.25, -1.2, -1.08, "flr"); } }
    else { box(F, "bronze", c - r, c + r, 3.15, 4.05, -1.2, -0.7, "ftb"); box(F, "bronze", c - 0.05, c + 0.05, 0, 3.15, -1.2, -1.1, "flr"); }
    face("stone", [F.at(c - r, 0.06, -0.1), F.at(c + r, 0.06, -0.1), F.at(c + r, 0.06, -1.2), F.at(c - r, 0.06, -1.2)]);
    /* The ledges step forward over the entrance. */
    const a = c - w - 1.4, b = c + w + 1.4; box(F, "granite", a, b, lintel, 8.45, 0.1, 0.14 + out, "flrb"); box(F, "stone", a - 0.06, b + 0.06, 7.72, 7.86, 0.1, 0.22 + out, "flrtb"); box(F, "stone", a - 0.2, b + 0.2, 8.4, 8.7, 0.1, 0.42 + out, "flrb"); box(F, "stone", a - 0.45, b + 0.45, 8.7, LEDGE + 0.08, 0, 0.75 + out, "flrtb");
  };
  /* LaSalle: shops at the ends, narrow bays, and the main arch in the middle. */
  {
    const F = lasalle.F, x = 3.15, p = [[0, 1.6, 0.05, 0, 1], [MID - 7.43, MID - 6.13, 0.05, 1, 1], [MID - x - 0.65, MID - x + 0.65, 0.3, 1, 1], [MID + x - 0.65, MID + x + 0.65, 0.3, 1, 1], [MID + 6.13, MID + 7.43, 0.05, 1, 1], [SL - 1.6, SL, 0.05, 1, 0]];
    p.forEach(([a, b, d, l, r]) => pier(F, a, b, d, !!l, !!r)); [[1.6, MID - 7.43], [MID - 6.13, MID - x - 0.65], [MID + x + 0.65, MID + 6.13], [MID + 7.43, SL - 1.6]].forEach(([a, b], i) => shopBay(F, a, b, i * 5 + 1));
    portal(F, MID, 1.98, x - 0.65, 5.1, 0.3, true, 1);
  }
  /* Monroe: a pier under each pier above, with an arch in the middle of the first building and one at the start of the 1898 part. */
  {
    const F = monroe.F, at = [3, 7], gaps = between(pierM, SM); pier(F, 0, 1.5, 0.05, false, true); pier(F, SM - 1.5, SM, 0.05, true, false);
    pierM.forEach((c, i) => pier(F, c - HALF, c + HALF, [7, 8].includes(i) ? 0.3 : [3, 4].includes(i) ? 0.14 : 0.05));
    gaps.forEach(([a, b], i) => { if (i === 4 || i === 8) portal(F, (a + b) / 2, 1.3, (b - a) / 2, 5.6, i === 8 ? 0.3 : 0.12, i === 8, i); else shopBay(F, a, b, i * 3 + 2); });
  }
  pier(alley.F, 0, 1.3, 0.05); pier(alley.F, R - 1.5, R, 0.05, true, false); shopBay(alley.F, 1.3, R - 1.5, 31);
  belt("granite", lintel, 8.45, 0.1, "b"); belt("stone", 7.7, 7.84, 0.18); belt("stone", 8.45, 8.65, 0.4, "b"); belt("stone", 8.65, LEDGE, 0.75);
  /* Pairs of small wreaths in the frieze over the piers. */
  for (const f of fronts) for (const c of [0.8, ...f.centers, f.L - 0.8]) if (!(f.id === 2 && Math.abs(c - MID) < 4) && !(f.id === 1 && [3, 4, 7, 8].some((i) => pierM[i] === c)) && !(f.id === 3 && c === HALF)) for (const s of [-0.32, 0.32]) molding(f.F, "joint", c + s, 0.12, 0.19, 8.14, 8.14, 0.1, 0.15);

  /* ---------- third floor: rough granite in deep courses, with splayed stones over the windows ---------- */
  for (const f of fronts) {
    const { F, L } = f, y0 = LEDGE, sill = 9.2, top = 11.3, H = (12.6 - y0) / 6.5, wins = [...f.arched.map(([a, b]) => [(a + b) / 2 - 0.95, (a + b) / 2 + 0.95]), ...f.double.flatMap(([a, b]) => [[(a + b) / 2 - 1.5, (a + b) / 2 - 0.27], [(a + b) / 2 + 0.27, (a + b) / 2 + 1.5]])].sort((a, b) => a[0] - b[0]);
    wall(F, "joint", 0, L, y0, 12.65, -0.03, wins.map(([a, b]) => [a, b, sill, top, 0.5])); wins.forEach(([a, b], i) => glass(F, "sash", a, b, sill, top, -0.53, i + f.id * 9));
    for (let k = 0; k < 4; k++) { const y = sill + k * (top - sill) / 4, z = y + (top - sill) / 4; let s = 0; for (const [a, b] of [...wins, [L, L]]) { box(F, "granite", s, a, (k ? y : y0) + 0.03, z - 0.04, -0.03, 0.07, "ftb" + (s > 0 ? "l" : "") + (a < L ? "r" : "")); s = b; } }
    /* Splayed stones: five over each window, leaning out from its middle, and plain stones on the piers between. */
    let s = 0;
    for (const [a, b] of [...wins, [L, L]]) {
      const lo = s ? s + 0.3 : 0, hi = a < L ? a - 0.3 : L; if (s && a < L && a - s < 0.6) face("granite", [F.at(s + 0.03, top, 0.05), F.at(a - 0.03, top, 0.05), F.at((s + a) / 2, 12.45, 0.05)], [[0, 0], [0.1, 0], [0.05, 0.1]]);
      if (hi - lo > 0.35) for (const [p, q] of [[top + 0.03, 11.88], [11.94, 12.6]]) box(F, "granite", s ? s + 0.04 + (p - top) * 0.28 : 0, a < L ? a - 0.04 - (p - top) * 0.28 : L, p, q, -0.03, 0.07, "ftb");
      if (a < L) { const c = (a + b) / 2, w = (b - a) / 5; for (let i = 0; i < 5; i++) { const e = (j, up) => { const x = a + j * w; return x + (x - c) / (b - a) * 0.56 * up; }; face("granite", [F.at(e(i, 0) + 0.02, top, 0.03), F.at(e(i + 1, 0) - 0.02, top, 0.03), F.at(e(i + 1, 1) - 0.02, 12.6, 0.03), F.at(e(i, 1) + 0.02, 12.6, 0.03)], [[i / 5, 0], [i / 5 + 0.1, 0], [i / 5 + 0.1, 0.1], [i / 5, 0.1]]); } }
      s = b;
    }
  }
  belt("wave", 12.4, 12.75, 0.14); belt("stone", 12.75, GRANITE, 0.34);

  /* ---------- fourth to tenth floors: tall terra cotta piers with windows and panels set back between them ---------- */
  const HEAD = 35, NECK = 36.2;
  /* The undersides that close the recesses between piers, at the top of the second floor and of the tenth. */
  for (const { F, L } of fronts) for (const y of [lintel, NECK]) face(y === NECK ? "shade" : "joint", [F.at(0, y, -0.6), F.at(L, y, -0.6), F.at(L, y, 0), F.at(0, y, 0)]);
  for (const f of fronts) {
    const { F, L } = f;
    f.piers.forEach(([a, b]) => {
      const e = (a > 0 || f.id === 3 ? "l" : "") + (b < L ? "r" : ""), x = a > 0 || f.id === 3 ? 0.07 : 0, z = b < L ? 0.07 : 0; box(F, "terra", a, b, GRANITE, NECK, -0.55, 0, "f" + e);
      box(F, "trim", a - x, b + z, GRANITE, 13.45, -0.1, 0.09, "ft" + e); box(F, "trim", a - x * 0.5, b + z * 0.5, 13.45, 13.65, -0.1, 0.05, "ft" + e); box(F, "leaf", a - x, b + z, HEAD, 35.75, -0.1, 0.07, "ftb" + e); box(F, "trim", a - x * 1.6, b + z * 1.6, 35.75, 36, -0.1, 0.13, "ftb" + e);
    });
    /* Double bays: two sash windows with a column between them on every floor, over a molded panel. */
    f.double.forEach(([a, b], i) => {
      const c = (a + b) / 2; box(F, "trim", a, b, GRANITE, SILL, -0.55, -0.06, "ft");
      for (let k = 0; k < 7; k++) {
        const y = SILL + k * FLOOR, h = k === 6 ? 35.9 : y + 2.3; glass(F, "sash", a, c, y, h, -0.52, i * 7 + k * 3 + f.id); glass(F, "sash", c, b, y, h, -0.52, i * 11 + k * 5 + f.id); column(F, c, y, h, -0.3);
        if (k < 6) { box(F, "trim", a, b, h, y + FLOOR, -0.55, -0.22, "f"); box(F, "shade", a, b, h, h + 0.12, -0.52, -0.17, "ftb"); box(F, "trim", a, b, h + 0.22, h + 0.34, -0.22, -0.12, "ftb"); box(F, "trim", a, b, y + FLOOR - 0.16, y + FLOOR, -0.55, -0.06, "ftb"); }
      }
      box(F, "trim", a, b, 35.9, NECK, -0.55, -0.15, "fb");
    });
    /* Single bays: one tall round-headed frame through all seven floors, with a beaded molding. */
    f.arched.forEach(([a, b], i) => {
      const c = (a + b) / 2, r = 1.08, sp = 34.6; box(F, "trim", c - r, c + r, GRANITE, SILL, -0.52, -0.16, "ft"); arched(F, "terra", a, b, GRANITE, NECK, -0.12, c, r, sp, 0.4, "trim"); molding(F, "trim", c, r, r + 0.12, sp, GRANITE, -0.12, -0.04); molding(F, "shade", c, r + 0.2, r + 0.34, sp, GRANITE, -0.12, -0.06); box(F, "trim", c - 0.14, c + 0.14, sp + r - 0.05, NECK - 0.05, -0.12, 0.05, "flrb");
      for (let k = 0; k < 7; k++) { const y = SILL + k * FLOOR, h = k === 6 ? sp + r : y + 2.3; glass(F, "sash", c - r, c + r, y, h, -0.52, i * 5 + k * 3 + f.id * 2); if (k < 6) { box(F, "trim", c - r, c + r, h, y + FLOOR, -0.52, -0.28, "fb"); box(F, "trim", c - r, c + r, y + FLOOR - 0.15, y + FLOOR, -0.52, -0.16, "ftb"); box(F, "shade", c - r + 0.15, c + r - 0.15, h + 0.24, h + 0.8, -0.28, -0.23, "flrtb"); disk(F, "trim", c, h + 0.52, 0.2, -0.23, -0.16, 10); } }
    });
  }
  belt("trim", NECK, 36.3, 0.1, "b"); belt("swag", 36.3, 37.05, 0.16); belt("trim", 37.05, 37.25, 0.36, "b"); belt("trim", 37.25, FRIEZE, 0.52);

  /* ---------- eleventh to fourteenth floors: smaller deep windows with carved panels between ---------- */
  /* Window rows: [wall from, wall to, sill, head]. */
  const rows = [[FRIEZE, 40.9, 37.7, 39.65], [40.9, 44, 40.98, 43], [44, 47.5, 44.15, 46.05], [47.5, BRICK, 48.05, 50.4]];
  for (const f of fronts) {
    const { F, L, id } = f, ops = [...f.arched.map(([a, b]) => [(a + b) / 2 - 0.95, (a + b) / 2 + 0.95, 1]), ...f.double.map(([a, b]) => [a, b, 2])].sort((a, b) => a[0] - b[0]);
    rows.forEach(([y0, y1, lo, hi], k) => {
      wall(F, "terra", 0, L, y0, y1, 0, ops.map(([a, b]) => [a, b, lo, hi, 0.6]));
      ops.forEach(([a, b, n], i) => { const c = (a + b) / 2; if (n === 1) glass(F, "sash", a, b, lo, hi, -0.58, i * 3 + k * 7 + id); else { glass(F, "sash", a, c, lo, hi, -0.58, i * 5 + k * 7 + id); glass(F, "sash", c, b, lo, hi, -0.58, i * 5 + k * 3 + id + 1); column(F, c, lo, hi, -0.27); } });
      /* The solid stretches between windows, each with one carved panel, or flat fluted strips on the eleventh floor. */
      let s = 0;
      for (const [a, b, n] of [...ops, [L, L, 0]]) {
        const w = Math.min((a - s) - 0.36, 1.35), c = s === 0 ? 0.84 : a === L ? L - 0.84 : (s + a) / 2, near = a - s > 1.45;
        if (k) { if (w > 0.5) { box(F, "panel", c - w / 2, c + w / 2, lo + 0.05, hi - 0.03, 0, 0.09, "flrtb", [[0, 0], [1, 0], [1, 1], [0, 1]]); } }
        else if (near) { disk(F, "trim", c, 38.95, 0.4, 0, 0.12, 16); disk(F, "shade", c, 38.95, 0.24, 0.12, 0.15, 12); disk(F, "trim", c, 38.25, 0.3, 0, 0.14, 14); for (const q of [-1, 1]) disk(F, "trim", c + q * 0.34, 38.6, 0.15, 0, 0.09, 10); disk(F, "trim", c, 39.42, 0.16, 0, 0.09, 10); }
        else for (const q of [-0.47, 0.47]) { box(F, "leaf", c + q - 0.13, c + q + 0.13, 37.6, 39.65, 0, 0.09, "flr", [[0, 0], [0.25, 0], [0.25, 2], [0, 2]]); disk(F, "trim", c + q, 40.12, 0.2, 0.05, 0.3, 10); }
        s = b;
      }
    });
    /* Over each single window of the eleventh floor, a shallow gable on two brackets. */
    f.arched.forEach(([a, b]) => {
      const c = (a + b) / 2, g = 1.5; for (const q of [-1.16, 1.16]) box(F, "leaf", c + q - 0.16, c + q + 0.16, 38.5, 39.8, 0, 0.22, "flrb", [[0, 0], [0.25, 0], [0.25, 1.5], [0, 1.5]]);
      const p = (s, y, d) => F.at(c + s, y, d); face("shade", [p(-g + 0.2, 40.3, 0.2), p(g - 0.2, 40.3, 0.2), p(0, 40.86, 0.2)]);
      for (const s of [-1, 1]) { const q = [[s * g, 40.32], [0, 41], [0, 40.8], [s * (g - 0.42), 40.3]], out = q.map(([x, y]) => p(x, y, 0.48)), inn = q.map(([x, y]) => p(x, y, 0)); face("trim", s < 0 ? out.slice().reverse() : out); for (const j of [0, 2]) { const t = [out[j], out[j + 1], inn[j + 1], inn[j]]; face("trim", s < 0 ? t : t.reverse()); } }
      disk(F, "trim", c, 40.52, 0.24, 0.2, 0.42, 12);
    });
  }
  belt("trim", 39.75, 39.92, 0.12); belt("trim", 40.12, 40.3, 0.42); belt("trim", 40.72, 40.86, 0.12);
  belt("eggs", 43.1, 43.8, 0.16); belt("trim", 43.8, 43.98, 0.3); belt("eggs", 46.15, 46.85, 0.16); belt("trim", 46.85, 47.02, 0.3); belt("trim", 47.5, 47.68, 0.14); belt("trim", 47.68, 47.85, 0.26);
  belt("trim", 50.5, 50.68, 0.1); belt("trim", 50.68, BRICK, 0.22);
  /* The brick band where the cornice was, and the roof's edge. */
  for (const f of fronts) rect(f.F, "brick", 0, f.L, BRICK, 52.92, 0); belt("coping", 52.92, TOP, 0.06);

  /* ---------- the alley side, the light court and the party wall ---------- */
  /* Glazed brick with a row of windows on each floor; spots gives how many windows. */
  const plain = (F, spots, from, top) => {
    const ys = [0, 4.05, 9.2, ...Array.from({ length: 7 }, (_, k) => SILL + k * FLOOR), 37.7, 41, 44.15, 48.05], c = Array.from({ length: spots }, (_, i) => F.L * (i + 0.5) / spots); let y = from;
    ys.filter((q) => q >= from).forEach((q, k, all) => {
      const next = all[k + 1] ? all[k + 1] - 0.5 : top, w = q === 0 ? [] : c.map((s) => [s - 0.62, s + 0.62, q + 0.3, q + 2.2, 0.22]);
      wall(F, "glazed", 0, F.L, y, next, 0, w, "coping"); w.forEach(([a, b, l, h], i) => { glass(F, "sash", a, b, l, h, -0.2, i + k * 5 + spots); box(F, "stone", a - 0.1, b + 0.1, l - 0.16, l, 0, 0.09, "flrtb"); }); y = next;
    });
  };
  plain(seg([E, NE], [JOG, NE]), 9, 0, TOP - 0.15); rect(seg([JOG, NE], [JOG, N]), "glazed", 0, NE - N, 0, TOP - 0.15); plain(seg([JOG, N], [CE, N]), 5, 0, TOP - 0.15);
  plain(seg([CE, N], [CE, CS]), 3, COURT, TOP - 0.15); plain(seg([CE, CS], [CM, CS]), 3, COURT, TOP - 0.15); plain(seg([CM, CS], [CM, CN]), 1, COURT, TOP - 0.15); plain(seg([CM, CN], [CW, CN]), 3, COURT, TOP - 0.15); plain(seg([CW, CN], [CW, N]), 2, COURT, TOP - 0.15); plain(seg([CW, N], [W + R, N]), 4, 0, TOP - 0.15);
  rect(seg([CE, N], [CW, N]), "glazed", 0, CE - CW, 0, COURT + 0.5); rect(seg([CW, N + 0.3], [CE, N + 0.3]), "glazed", 0, CE - CW, COURT, COURT + 0.5); flat("coping", CW, CE, N, N + 0.3, COURT + 0.5);
  flat("deck", CW, CM, N + 0.3, CN, COURT); flat("deck", CM, CE, N + 0.3, CS, COURT);
  rect(seg([E, S], [E, NE]), "glazed", 0, S - NE, 0, TOP);

  /* ---------- the roof ---------- */
  /* Decks, one step below the roof's edge, in strips round the light court. */
  for (const [a, b, c, d] of [[W + 0.45, E - 0.35, CS + 0.35, S - 0.45], [W + 0.45, CW - 0.35, N + 0.45, CS + 0.35], [CW - 0.35, CM - 0.35, CN + 0.35, CS + 0.35], [CE + 0.35, JOG - 0.35, N + 0.35, CS + 0.35], [JOG - 0.35, E - 0.35, NE + 0.35, CS + 0.35]]) flat("deck", a, b, c, d, DECK);
  /* The roof's edge: a low curb of copings, from the outer line to the inner line. */
  const curb = (a, b, c, d, y = TOP) => { flat("coping", a, b, c, d, y); for (const F of sides(a + 0.03, b - 0.03, c + 0.03, d - 0.03)) rect(F, "coping", 0, F.L, y - 0.55, y); };
  curb(W, W + 0.45, N, S); curb(W + 0.45, E, S - 0.45, S); curb(E - 0.35, E, NE, S - 0.45);
  for (const [a, b, c, d] of [[W + 0.45, W + R, N, N + 0.45]]) curb(a, b, c, d);
  for (const [a, b, c, d] of [[W + R, CW, N - 0.05, N + 0.35], [CW - 0.35, CW + 0.05, N + 0.35, CN + 0.35], [CW + 0.05, CM, CN - 0.05, CN + 0.35], [CM - 0.35, CM + 0.05, CN + 0.35, CS + 0.35], [CM + 0.05, CE, CS - 0.05, CS + 0.35], [CE - 0.05, CE + 0.35, N, CS - 0.05], [CE + 0.35, JOG + 0.05, N - 0.05, N + 0.35], [JOG - 0.35, E - 0.35, NE - 0.05, NE + 0.35]]) curb(a, b, c, d, TOP - 0.06);
  /* A penthouse block with a shallow metal rim; walls of pale metal panels with upright seams. */
  const house = (a, b, c, d, y, open = "") => {
    sides(a, b, c, d).forEach((F, i) => { if (open.includes("nwse"[i])) return; rect(F, "metal", 0, F.L, DECK, y); for (let s = 1.5; s < F.L - 0.4; s += 1.5) box(F, "coping", s - 0.03, s + 0.03, DECK, y - 0.25, 0, 0.05, "flr"); box(F, "coping", 0, F.L, y - 0.25, y, 0, 0.08, "flrtb"); }); flat("white", a, b, c, d, y);
  };
  house(-31.1, -20.6, -7.4, 7.6, 56.28, "e"); rect(seg([-20.6, 7.6], [-20.6, 2.3]), "metal", 0, 5.3, DECK, 56.28);
  house(-20.6, -11.95, -7.4, 2.3, 56.28, "we"); house(-11.95, -2.5, -4.1, 2.45, 56.28, "we"); rect(seg([-11.95, -4.1], [-11.95, -7.4]), "metal", 0, 3.3, DECK, 56.28);  house(-1.7, 11.1, -11.9, -4.7, 58.7, "s"); house(11.1, 16.5, -10.95, -1.5, 58.62, "w"); house(-2.5, 2.8, -4.7, 2.5, 60.6); house(2.8, 11.1, -4.7, -1.5, 58.7, "wne"); house(2.8, 7.4, -1.5, 1.2, 58.76, "wn");
  rect(seg([-1.7, -4.7], [2.8, -4.7]), "metal", 0, 0.8, DECK, 58.7);
  /* The rooftop bar: glass walls on a curb under a low glass gable in eight bays, its ridge running east and west. */
  {
    const a = 17.5, b = 30.5, c = -3.2, d = 7, r = 1.75, e = 54, t = 55.2, n = 8;
    for (const F of sides(a, b, c, d)) { rect(F, "metal", 0, F.L, DECK, 53.05); rect(F, "glaze", 0, F.L, 53.05, e, 0, [[0, 0], [F.L / 1.63, 0], [F.L / 1.63, 0.24], [0, 0.24]]); box(F, "unit", -0.08, F.L + 0.08, e - 0.12, e + 0.04, 0, 0.12, "flrtb"); }
    face("glaze", [[a, e, d], [b, e, d], [b, t, r], [a, t, r]], [[0, 0], [n, 0], [n, 1], [0, 1]]); face("glaze", [[b, e, c], [a, e, c], [a, t, r], [b, t, r]], [[0, 0], [n, 0], [n, 1], [0, 1]]);
    face("glaze", [[a, e, c], [a, e, d], [a, t, r]], [[0, 0], [5, 0], [2.5, 0.25]]); face("glaze", [[b, e, d], [b, e, c], [b, t, r]], [[0, 0], [5, 0], [2.5, 0.25]]);
    /* Rafters over the bay lines and a ridge beam. */
    for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; for (const [z0, z1] of [[d + 0.05, r], [c - 0.05, r]]) { const s = z0 > z1, w = 0.07, q = [[u - w, e + 0.1, z0], [u + w, e + 0.1, z0], [u + w, t + 0.1, z1], [u - w, t + 0.1, z1]]; face("unit", s ? q : q.slice().reverse()); for (const k of [-1, 1]) { const x = u + k * w, f4 = [[x, e, z0], [x, t, z1], [x, t + 0.1, z1], [x, e + 0.1, z0]]; face("unit", (k > 0) === s ? f4 : f4.reverse()); } } }
    block("unit", a - 0.05, b + 0.05, r - 0.13, r + 0.13, t + 0.02, t + 0.2);
    /* The raised pale walk on the bar's south and west sides. */
    block("white", a - 1.3, b + 2.6, d + 0.2, d + 1.05, DECK, DECK + 0.3); block("white", a - 1.1, a - 0.25, c, d, DECK, DECK + 0.3);
  }
  /* The cooling tower on its steel stand, with two fans. */
  { const a = 21.8, b = 27, c = -9.5, d = -4.7; for (const u of [a + 0.2, b - 0.4]) for (const v of [c + 0.2, d - 0.4]) block("dark", u, u + 0.2, v, v + 0.2, DECK, 54.4); block("dark", a - 0.3, b + 0.3, c + 0.4, c + 0.65, 54.1, 54.4); block("dark", a - 0.3, b + 0.3, d - 0.65, d - 0.4, 54.1, 54.4); flat("dark", a, b, c, d, 54.4, true); block("unit", a, b, c, d, 54.4, 59.2); for (const F of sides(a, b, c, d)) box(F, "dark", 0.3, F.L - 0.3, 54.8, 56.6, 0, 0.06, "flrtb"); for (const u of [a + 1.32, b - 1.32]) { drum("unit", u, -7.6, 1.18, 59.2, 59.65, 24, "dark"); block("unit", u - 1.05, u + 1.05, -7.66, -7.54, 59.72, 59.78); drum("metal", u, -7.6, 0.25, 59.65, 59.85, 10); } }
  /* Two long air handlers on the south deck, with fans, and a pale screen wall at the west end. */
  const handler = (a, b, c, d, y, fans, r) => { block("dark", a + 0.15, b - 0.15, c + 0.15, d - 0.15, DECK, 53.1); block("unit", a, b, c, d, 53.1, y); flat("unit", a, b, c, d, 53.1, true); for (const [u, v] of fans) drum("dark", u, v, r, y, y + 0.12, 14); for (let s = 1.2; s < b - a - 0.5; s += 1.3) box(seg([a, d], [b, d]), "metal", s - 0.35, s + 0.35, 53.5, y - 0.5, 0, 0.06, "flrtb"); };
  handler(-9, -1, 4.3, 8.5, 57, [-4.2, -2.6].flatMap((u) => [5.1, 6, 6.9, 7.8].map((v) => [u, v])), 0.36); handler(1.5, 11.6, 4.3, 6.7, 56.95, [9.7, 10.9].flatMap((u) => [5, 6].map((v) => [u, v])), 0.42);
  block("white", -13.4, -12.5, 3.8, 10.8, DECK, 56.7);
  /* Vents and small fans on the penthouse roofs. */
  for (let i = 0; i < 5; i++) for (const u of [6.1, 7.2]) { drum("unit", u, -11 + i * 1.35 + (u > 7 ? 0.35 : 0), 0.24, 58.7, 59.25, 10, "dark"); }
  for (const [u, v, y, r] of [[0.4, -10, 58.7, 0.5], [12.9, -9.6, 58.62, 0.7], [13, -7, 58.62, 0.4], [13.1, -3.6, 58.62, 0.4], [-26.2, -6.7, 56.28, 0.4], [-26, 6.2, 56.28, 0.55], [0.2, -4.1, 60.6, 0.3]]) drum("unit", u, v, r, y, y + 0.5, 16, "dark");
  for (const u of [8.9, 10.2]) { block("unit", u - 0.5, u + 0.5, -8.4, -7.2, 58.7, 59.4); drum("dark", u, -7.8, 0.36, 59.4, 59.46, 12); }
  /* The pale rail loops for window washers at the west end, and a dark equipment rack in the corner. */
  for (const [a, b, c, d] of [[-32, -22.6, -9.7, -9.4], [-32, -31.7, -9.4, -8], [-22.9, -22.6, -9.4, -8], [-29.2, -23.8, 9.2, 9.5], [-29.2, -28.9, 8, 9.2], [-24.1, -23.8, 8, 9.2]]) block("unit", a, b, c, d, DECK + 0.3, DECK + 0.65); for (const [u, v] of [[-31.85, -9.55], [-27.3, -9.55], [-22.75, -9.55], [-29.05, 9.35], [-26.5, 9.35], [-23.95, 9.35]]) block("dark", u - 0.08, u + 0.08, v - 0.08, v + 0.08, DECK, DECK + 0.3);
  for (const u of [-33.8, -32.2, -30.6]) for (const v of [8.6, 10.5]) block("dark", u, u + 0.12, v, v + 0.12, DECK, 53.6); for (const v of [8.6, 10.5]) block("dark", -33.8, -30.48, v, v + 0.12, 53.6, 53.72);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Kimpton Gray Hotel, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = KIMPTON_GRAY_HOTEL_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
