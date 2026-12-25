/*
 * 19 S LaSalle St, Chicago (the former Central YMCA, or Association Building), on the east side of LaSalle at Arcade Place, as it stands today. Exterior only.
 * Built in 1893 by Jenney & Mundie. In 1913 their successors Jenney, Mundie & Jensen took off its tall peaked roof, added floors and gave the front a Classical face.
 * Sixteen floors; a City landmark. A conversion to apartments is approved, with work listed as starting in 2026; no outside change from it is shown.
 *
 * LaSalle (west) is a street front, and Arcade Place (south) is an alley front whose first two bays repeat it. The rest of the alley side is plainer. The north wall
 * of the front part is a party wall with the Roanoke Building; behind it two wings and a light court face north. The east wall looks onto a narrow gap.
 *
 * Measured: outline and center (OpenStreetMap way 131670518); roofs, penthouse, court floor and equipment heights (2022 LiDAR); roof parts (2025 aerial).
 * Scaled from two 2012 photos with their cameras fitted to the outline: both ornate fronts and the alley side to about 26 m back; roughly 0.3 to 0.5 m.
 * Assumed: the alley side past 26 m, which repeats the bays before it; shopfronts; all north and east walls; depths; aging; small roof units.
 * Left out: signs, flags, flagpoles, lamps, awnings, the 2025 sidewalk shed, and the alley's gateposts. Heads and figures in the ornament are plain bosses.
 * Replaces OpenStreetMap way 131670518. Sources and licenses: 19-s-lasalle.md. 22,993 triangles, 30 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along the alley and v south
 * along LaSalle St, both from the center, turned TURN from true east and south.
 */
export const LASALLE_19_CENTRE = [-87.6318618, 41.8814632];
export const LASALLE_19_BBOX = [-87.632214, 41.881345, -87.631521, 41.881575];   // west, south, east, north: the cornices included

const M_LAT = 111070;
const TURN = 0.0178;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6322016, 41.8814944], [-87.6322011, 41.8813523], [-87.631896, 41.8813562], [-87.6317268, 41.8813583], [-87.6315219, 41.8813639], [-87.6315268, 41.8815741], [-87.6316897, 41.881572], [-87.631687, 41.8814566], [-87.6317888, 41.8814553], [-87.6317915, 41.8815716], [-87.6319409, 41.8815696], [-87.6319393, 41.8815006], [-87.6319635, 41.8815002], [-87.6319631, 41.8814812], [-87.6320044, 41.8814807], [-87.6320028, 41.8814975]];
/* The walls in the turned frame: the front part, the notch, the middle wing, the light court and the east wing. */
const W = -28.22, S = 11.8, N = -3.97, E = 27.97, WING = -11.88, COURT = 0.98, NOTCH = [-11.7, -8.36, -2.15], MID = [-6.35, 6.04], EAST = 14.47;
/* Where the tall front part ends, and the south edge of the middle wing's higher roof. */
const STEP = -7.62, MS = 2.9;
/* Heights: roofs of the front, middle, rear and court, the front's parapet and the rear coping. */
const FRONT = 63, MIDDLE = 63.8, REAR = 59.2, LOW = 29.9, TOP = 63.2, RTOP = 59.6, MTOP = 64.15;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function laSalle19BuildingFootprints(origin = LASALLE_19_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildLaSalle19({ THREE, origin = LASALLE_19_CENTRE } = {}) {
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
  const blocks = (base, joint, vary, line = 2) => canvas(1024, 1024, (g, w) => {
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) {
      const x = i * 256 + (r % 2) * 128, y = r * 128, q = ((i + 4) % 4) * 7 + r * 31; g.fillStyle = tone([base[0] + (hash(q + 3) - 0.5) * 5, base[1], base[2] - (hash(q + 5) - 0.5) * 6], (hash(q) - 0.5) * vary); g.fillRect(x, y, 256, 128);
      g.fillStyle = joint; g.fillRect(x, y, 256, line); g.fillRect(x, y, line, 128);
    }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(84,68,46,0.03)"; g.fillRect(hash(i) * w, hash(i + 50) * w, 20 + hash(i + 9) * 90, 100 + hash(i + 7) * 260); }
  });
  /* Four wide windows side by side: a dark frame, sky above and a drawn shade. */
  const sash = canvas(1024, 384, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = g.createLinearGradient(x, 0, x + 160, h); s.addColorStop(0, tone([88, 100, 106], hash(i) * 20)); s.addColorStop(0.55, tone([58, 68, 72], hash(i + 4) * 20)); s.addColorStop(1, tone([78, 88, 90], hash(i + 8) * 16)); g.fillStyle = s; g.fillRect(x, 0, 256, h);
      g.fillStyle = "rgba(150,148,140," + (0.18 + hash(i + 3) * 0.3) + ")"; g.fillRect(x, 0, 256, 70 + hash(i * 3 + 1) * 130); g.fillStyle = "#26272a"; for (const q of [0, 244]) g.fillRect(x + q, 0, 12, h); g.fillRect(x, 0, 256, 13); g.fillRect(x, h - 14, 256, 14);
    }
  });
  /* The half-round window: dark glass with curved and spreading bars. */
  const fanlight = canvas(512, 384, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, "#4b565b"); s.addColorStop(1, "#30383c"); g.fillStyle = s; g.fillRect(0, 0, w, h); g.strokeStyle = "#1d1f22"; g.lineWidth = 9;
    for (const r of [0.28, 0.72]) { g.beginPath(); g.ellipse(w / 2, h, r * w / 2, r * h, 0, Math.PI, 2 * Math.PI); g.stroke(); }
    for (let i = 1; i < 6; i++) { const t = Math.PI * i / 6; g.beginPath(); g.moveTo(w / 2 + 0.28 * w / 2 * Math.cos(t), h - 0.28 * h * Math.sin(t)); g.lineTo(w / 2 + 0.99 * w / 2 * Math.cos(t), h - 0.99 * h * Math.sin(t)); g.stroke(); }
  });
  /* Four large shop panes with dim rooms behind. */
  const shop = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 4; i++) { const x = i * 256, s = g.createLinearGradient(x, 0, x + 120, h); s.addColorStop(0, "#59646a"); s.addColorStop(0.5, tone([70, 70, 66], hash(i) * 20)); s.addColorStop(1, "#5d5548"); g.fillStyle = s; g.fillRect(x, 0, 256, h); g.fillStyle = "#222325"; for (const q of [0, 246]) g.fillRect(x + q, 0, 10, h); g.fillRect(x, 0, 256, 9); g.fillRect(x, h - 12, 256, 12); } });
  /* Repeating ornament bands, each one repeat wide: the squared key pattern, dentils, round beads, leafy carving and small upright bars. */
  const band = (w, h, base, paint) => canvas(w, h, (g) => { g.fillStyle = base; g.fillRect(0, 0, w, h); paint(g); });
  const key = band(256, 128, "#d8d3c8", (g) => { g.strokeStyle = "#7f796d"; g.lineWidth = 13; for (const x of [0, 128]) { g.beginPath(); g.moveTo(x, 104); g.lineTo(x + 108, 104); g.lineTo(x + 108, 26); g.lineTo(x + 34, 26); g.lineTo(x + 34, 72); g.lineTo(x + 74, 72); g.stroke(); } });
  const dentil = band(128, 64, "#6d675d", (g) => { g.fillStyle = "#cdc7ba"; for (const x of [6, 70]) g.fillRect(x, 0, 42, 46); });
  const bead = band(128, 64, "#8c867b", (g) => { g.fillStyle = "#dcd6ca"; for (const x of [32, 96]) { g.beginPath(); g.ellipse(x, 32, 24, 26, 0, 0, 7); g.fill(); } });
  const carved = band(512, 256, "#77716a", (g) => {
    for (let i = 0; i < 4; i++) { const x = 64 + i * 128, up = i % 2 ? 1 : -1; g.lineCap = "round"; for (const [c, o] of [["#4c4843", 7], ["#bdb6aa", 0]]) { g.strokeStyle = c; g.lineWidth = 15; g.beginPath(); g.arc(x, 128 + up * 14 + o, 52, up > 0 ? 0.4 : 3.6, up > 0 ? 5.2 : 8.4); g.stroke(); g.beginPath(); g.arc(x, 128 + up * 14 + o, 22, 0, 5); g.stroke(); } }
    g.fillStyle = "#c8c1b4"; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(hash(i) * 512, 20 + hash(i + 40) * 216, 14, 7, hash(i + 80) * 3, 0, 7); g.fill(); }
  });
  const bars = band(256, 128, "#dbd8d0", (g) => { g.fillStyle = "#a6a196"; g.fillRect(28, 22, 200, 84); g.fillStyle = "#e6e3dc"; for (let i = 0; i < 6; i++) g.fillRect(40 + i * 31, 30, 19, 68); });
  /* Square sunk panels with a boss, for the undersides of the arches. */
  const coffer = band(128, 128, "#cfc7b8", (g) => { g.fillStyle = "#8f8778"; g.fillRect(20, 20, 88, 88); g.fillStyle = "#c2baab"; g.fillRect(30, 30, 68, 68); g.fillStyle = "#a39b8b"; g.beginPath(); g.arc(64, 64, 24, 0, 7); g.fill(); g.fillStyle = "#d9d2c4"; g.beginPath(); g.arc(62, 61, 15, 0, 7); g.fill(); });
  /* A plain covering cut by a grid of thin lines, with faint stains: pavers, roof sheets, the pool's tiles, metal panels. */
  const grid = (base, line, nx, ny, vary, wide = 2) => canvas(512, 512, (g, w) => {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { g.fillStyle = tone(base, (hash(i * 13 + j * 7 + 1) - 0.5) * vary); g.fillRect(i * w / nx, j * w / ny, w / nx + 1, w / ny + 1); }
    for (let i = 0; i < 24; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(88,90,80,0.05)" : "rgba(255,255,250,0.07)"; g.fillRect(hash(i + 7) * w, hash(i + 21) * w, 30 + hash(i + 3) * 120, 30 + hash(i + 13) * 120); }
    g.fillStyle = line; for (let i = 0; i < nx; i++) g.fillRect(i * w / nx, 0, wide, w); for (let j = 0; j < ny; j++) g.fillRect(0, j * w / ny, w, wide);
  });
  /* Dark metal roofing with close ribs. */
  const ribs = band(256, 64, "#5d605c", (g) => { for (let i = 0; i < 4; i++) { g.fillStyle = "#777a75"; g.fillRect(i * 64, 0, 26, 64); g.fillStyle = "#444743"; g.fillRect(i * 64 + 26, 0, 7, 64); } });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(blocks([222, 213, 197], "rgba(120,104,80,0.2)", 8), 0xffffff, 0.92), trim: mat(null, 0xdfd8ca, 0.9), shade: mat(null, 0x98917f, 0.95),
    glazed: mat(blocks([221, 218, 210], "rgba(110,106,98,0.3)", 9), 0xffffff, 0.75), white: mat(null, 0xe3e1da, 0.8), dim: mat(blocks([184, 180, 170], "rgba(90,86,78,0.35)", 14, 3), 0xffffff, 0.85), pale: mat(null, 0xc5c0b5, 0.9),
    spandrel: mat(null, 0x7d776d, 0.85), dark: mat(null, 0x5b564f, 0.85), brick: mat(blocks([176, 160, 136], "rgba(110,96,76,0.4)", 18, 4), 0xffffff, 0.95), reveal: mat(null, 0x9c8d77, 0.95), sill: mat(null, 0xb9b1a2, 0.95),
    sash: mat(sash, 0xffffff, 0.5, 0.05), fanlight: mat(fanlight, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05), iron: mat(null, 0x2b2c30, 0.75, 0.1),
    key: mat(key, 0xffffff, 0.9), dentil: mat(dentil, 0xffffff, 0.9), bead: mat(bead, 0xffffff, 0.9), carved: mat(carved, 0xffffff, 0.95), bars: mat(bars, 0xffffff, 0.85), coffer: mat(coffer, 0xffffff, 0.92), tile: mat(grid([158, 152, 144], "rgba(88,82,76,0.6)", 8, 4, 12), 0xffffff, 0.8),
    coping: mat(null, 0xd3cec2, 0.9), roof: mat(grid([234, 234, 230], "rgba(140,146,146,0.28)", 4, 1, 4), 0xffffff, 0.92), ribs: mat(ribs, 0xffffff, 0.85, 0.1), strip: mat(null, 0xa9b1b8, 0.85, 0.05), unit: mat(null, 0xcfd2d0, 0.75, 0.1), metal: mat(null, 0x8b8d8a, 0.7, 0.15), house: mat(null, 0xc9c1b2, 0.92),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { stone: [6.4, 5.6], glazed: [5.6, 3.4], dim: [5.6, 3.4], brick: [2, 1.3], tile: [2.4, 1.2], roof: [8, 8], ribs: [1.6, 1.6], coffer: [0.95, 0.9] };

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
  /* One of four windows painted side by side, picked by number. */
  const glass = (F, m, a, b, y0, y1, d, n) => { const i = Math.floor(hash(n) * 4) / 4; rect(F, m, a, b, y0, y1, d, [[i, 0], [i + 0.25, 0], [i + 0.25, 1], [i, 1]]); };
  /* A flat piece of wall d metres out, with openings [from, to, bottom, top, depth, true for a door without a sill] side by side in it. */
  const wall = (F, m, a, b, y0, y1, d, ops = [], side = "stone") => {
    let s = a;
    for (const [p, q, lo, hi, dep, door] of ops.filter((o) => o[0] >= a - 0.01 && o[1] <= b + 0.01).sort((x, y) => x[0] - y[0])) {
      if (p > s + 0.001) rect(F, m, s, p, y0, y1, d); if (lo > y0) rect(F, m, p, q, y0, lo, d); if (hi < y1) rect(F, m, p, q, hi, y1, d);
      jambs(F, side, p, q, lo, hi, dep, "lr" + (door ? "" : "s") + "h", d); s = q;
    }
    if (b > s + 0.001) rect(F, m, s, b, y0, y1, d);
  };

  /* ---------- helpers for ornament ---------- */
  /* A box on a wall whose front shows a repeating band, one repeat every p metres. */
  const strip = (F, m, s0, s1, y0, y1, d1, p, faces = "ftb", d0 = 0) => box(F, m, s0, s1, y0, y1, d0, d1, faces, [[s0 / p, 0], [s1 / p, 0], [s1 / p, 1], [s0 / p, 1]]);
  /* A round or oval boss standing d1 out from the wall. */
  const boss = (F, m, s, y, rx, ry, d0, d1, n = 14) => {
    const p = (i, d) => F.at(s + rx * Math.cos(i / n * 2 * Math.PI), y + ry * Math.sin(i / n * 2 * Math.PI), d), k = Array.from({ length: n }, (_, i) => i);
    face(m, k.map((i) => p(i, d1))); for (const i of k) face(m, [p(i, d0), p(i + 1, d0), p(i + 1, d1), p(i, d1)]);
  };
  /* A round column standing free, d metres out from the wall. */
  const column = (F, m, s, d, r, y0, y1, n = 12) => { const [x, , z] = F.at(s, 0, d); drum(m, x, z, r, y0, y1, n); };
  let pick = 0;
  /* A row of panes from a to b, split at the posts in cuts. */
  const lights = (F, a, b, y0, y1, d, cuts) => { const e = [a, ...cuts, b]; for (let i = 0; i + 1 < e.length; i++) glass(F, "sash", e[i], e[i + 1], y0, y1, d, ++pick); };
  const shopfront = (F, a, b, y0, y1, d) => { const n = Math.max(1, Math.round((b - a) / 1.3)) / 4; rect(F, "shop", a, b, y0, y1, d, [[0, 0], [n, 0], [n, 1], [0, 1]]); };

  /* ---------- the ornate front, two bays wide, built once on LaSalle and once on the alley ---------- */
  /* The bays' centers from the left end, half the width of an opening, and the front's length. */
  const LS = S - N, BAYS = [4.47, 11.25], H = 2.38, POST = 0.82;
  const west = seg([W, N], [W, S]), south = seg([W, S], [E, S]);
  /* A half-round strip of wall between radii r0 and r1 with straight legs down to y, standing d out. */
  const RISE = 9.45, R = 2.4, ARC = 24;
  const hoop = (F, m, c, r0, r1, y, d) => {
    const p = (r, i, o) => { const t = Math.PI * (1 - i / ARC); return F.at(c + r * Math.cos(t), RISE + r * Math.sin(t), o); }, q = [0, 1, 1, 0], v = [0, 0, 1, 1], uv = (i) => q.map((a, k) => [(i + a) * 0.8, v[k]]);
    for (let i = 0; i < ARC; i++) { face(m, [p(r0, i, d), p(r0, i + 1, d), p(r1, i + 1, d), p(r1, i, d)], uv(i)); face(m, [p(r1, i, d), p(r1, i + 1, d), p(r1, i + 1, 0), p(r1, i, 0)]); face(m, [p(r0, i, 0), p(r0, i + 1, 0), p(r0, i + 1, d), p(r0, i, d)]); }
    const n = (RISE - y) / 0.4; for (const [a, b] of [[c - r1, c - r0], [c + r0, c + r1]]) box(F, m, a, b, y, RISE, 0, d, "flr", [[0, 0], [0, 1], [n, 1], [n, 0]]);
  };
  const SILLS = [14, 17.55, 21.4, 25.3, 29.25, 32.75];
  const ornate = (F, street) => {
    /* Bands run past the corner on LaSalle by as much as they stand out, so the alley's bands meet them there. */
    const end = (d) => LS + (street ? d : 0), side = street ? "ftbr" : "ftb", piers = [[0, BAYS[0] - H], [BAYS[0] + H, BAYS[1] - H], [BAYS[1] + H, LS]];
    /* The base: two tall arches with sunk panels on their undersides. */
    const DEEP = 0.95, TOPB = 13.15; let from = 0;
    for (const c of BAYS) {
      rect(F, "stone", from, c - R, 0, TOPB); from = c + R;
      const p = (i, o) => { const t = Math.PI * (1 - i / ARC); return [c + R * Math.cos(t), RISE + R * Math.sin(t), o]; }, [tw, th] = TILE.stone;
      for (let i = 0; i < ARC; i++) {
        const a = p(i), b = p(i + 1); face("stone", [F.at(a[0], a[1]), F.at(b[0], b[1]), F.at(b[0], TOPB), F.at(a[0], TOPB)], [[a[0] / tw, a[1] / th], [b[0] / tw, b[1] / th], [b[0] / tw, TOPB / th], [a[0] / tw, TOPB / th]]);
        const k = i / 3; face("coffer", [F.at(a[0], a[1], -DEEP), F.at(b[0], b[1], -DEEP), F.at(b[0], b[1], 0), F.at(a[0], a[1], 0)], [[k, 0], [k + 1 / 3, 0], [k + 1 / 3, 1], [k, 1]]);
      }
      const uv = [[0, 0], [1, 0], [1, 5], [0, 5]]; face("coffer", [F.at(c - R, 4.9, 0), F.at(c - R, 4.9, -DEEP), F.at(c - R, RISE, -DEEP), F.at(c - R, RISE, 0)], uv); face("coffer", [F.at(c + R, 4.9, -DEEP), F.at(c + R, 4.9, 0), F.at(c + R, RISE, 0), F.at(c + R, RISE, -DEEP)], uv);
      jambs(F, "stone", c - R, c + R, 0, 4.9, DEEP, "lr");
      hoop(F, "trim", c, R + 0.01, 2.84, 2.55, 0.08); hoop(F, "bead", c, 2.84, 3.02, 2.55, 0.14);
      /* The scrolled keystone, as three stepped blocks and a roll. */
      box(F, "trim", c - 0.26, c + 0.26, 11.6, 11.98, 0, 0.3); box(F, "trim", c - 0.33, c + 0.33, 11.98, 12.38, 0, 0.42); box(F, "trim", c - 0.5, c + 0.5, 12.38, 12.72, 0, 0.55); for (const q of [-0.17, 0, 0.17]) box(F, "shade", c + q - 0.025, c + q + 0.025, 12.0, 12.36, 0.42, 0.44, "f");
      /* Inside the arch: a shop, gray tiles, a sill, a three-part window between columns, a stone band and the half-round window. */
      shopfront(F, c - R, c + R, 0, 2.55, -DEEP); rect(F, "tile", c - R, c + R, 2.55, 4.62, -DEEP); box(F, "iron", c - R, c + R, 2.45, 2.65, -DEEP, -DEEP + 0.08, "ftb"); box(F, "trim", c - R, c + R, 4.62, 4.9, -DEEP, -DEEP + 0.32, "ftb");
      lights(F, c - R, c + R, 4.9, 7.7, -DEEP, [c - 1.5, c, c + 1.5]); box(F, "trim", c - R, c + R, 7.7, 8.75, -DEEP, -DEEP + 0.3, "ftb"); strip(F, "dentil", c - R, c + R, 8.75, 8.95, -DEEP + 0.42, 0.36, "ftb", -DEEP);
      for (const q of [-1.5, 1.5]) { column(F, "trim", c + q, -DEEP + 0.2, 0.16, 5.05, 7.45, 10); box(F, "trim", c + q - 0.2, c + q + 0.2, 4.9, 5.05, -DEEP, -DEEP + 0.38); box(F, "trim", c + q - 0.24, c + q + 0.24, 7.45, 7.7, -DEEP, -DEEP + 0.4); }
      const arc = Array.from({ length: ARC + 1 }, (_, i) => p(ARC - i)); const fan = [[c - R, 8.95], [c + R, 8.95], ...arc.map(([s, y]) => [s, y])]; face("fanlight", fan.map(([s, y]) => F.at(s, y, -DEEP)), fan.map(([s, y]) => [(s - c + R) / (2 * R), (y - 8.95) / (RISE + R - 8.95)]));
      /* The north arch on LaSalle has a small gable over its window. */
      if (street && c === BAYS[0]) { const A = [c - 1.85, 8.1], B = [c + 1.85, 8.1], T = [c, 9.05], q = (P, o) => F.at(P[0], P[1], o), a = -DEEP + 0.3, b = -DEEP + 0.55; face("trim", [q(A, b), q(B, b), q(T, b)]); face("trim", [q(T, b), q(B, b), q(B, a), q(T, a)]); face("trim", [q(A, b), q(T, b), q(T, a), q(A, a)]); face("trim", [q(A, a), q(B, a), q(B, b), q(A, b)]); boss(F, "shade", c, 8.4, 0.42, 0.18, b, b + 0.05); }
    }
    rect(F, "stone", from, LS, 0, TOPB);
    /* Pier bases with a ledge and a foot; the end one wraps the corner. */
    piers.forEach(([a, b], i) => { const x = i === 2 ? 1 : 0, w = (d) => x ? end(d) : b + 0.02, s = i ? a - 0.02 : 0; box(F, "trim", s, w(0.18), 0.4, 2.3, 0, 0.18, "flr"); box(F, "trim", s, w(0.26), 0, 0.4, 0, 0.26, "flrt"); box(F, "trim", s, w(0.3), 2.3, 2.55, 0, 0.3, "flrtb"); });
    /* The belt over the base: dentils, the squared key pattern and a cap. On the alley it stops a little past the second arch. */
    const B = (d) => street ? end(d) : LS + 0.9, bs = "ftbr"; strip(F, "dentil", 0, B(0.2), 13.15, 13.42, 0.2, 0.4, bs); strip(F, "key", 0, B(0.3), 13.42, 13.86, 0.3, 0.8, bs); box(F, "trim", 0, B(0.38), 13.86, 13.98, 0, 0.38, bs);

    /* Six floors in two tall frames with rounded upper corners. */
    const LO = 13.98, HI = 35.5, D = 0.45, C = 0.65; wall(F, "glazed", 0, LS, LO, 36.5, 0, BAYS.map((c) => [c - H, c + H, LO, HI, D, true]), "white");
    for (const c of BAYS) {
      for (const g of [-1, 1]) {
        /* A rounded corner: wall face, and its curved underside. */
        const q = (i) => { const t = i / 6 * Math.PI / 2; return [c + g * (H - C + C * Math.cos(t)), HI - C + C * Math.sin(t)]; }, K = [c + g * H, HI];
        for (let i = 0; i < 6; i++) { const a = q(i), b = q(i + 1), t = [K, b, a], o = g > 0 ? t : [K, a, b]; face("white", o.map((z) => F.at(z[0], z[1], 0))); const u = g > 0 ? [b, a] : [a, b]; face("white", [F.at(...u[0], -D), F.at(...u[1], -D), F.at(...u[1], 0), F.at(...u[0], 0)]); }
        /* The beaded frame. */
        const s = c + g * (H + 0.17); box(F, "bead", s - 0.09, s + 0.09, LO, HI + 0.08, 0, 0.07, "flr", [[0, 0], [0, 1], [50, 1], [50, 0]]);
      }
      strip(F, "bead", c - H - 0.26, c + H + 0.26, HI + 0.08, HI + 0.26, 0.07, 0.4, "ftblr");
      SILLS.forEach((y, i) => {
        const top = i < 5 ? SILLS[i + 1] - 1.12 : HI; lights(F, c - H, c + H, y, top, -D, [c - POST, c + POST]);
        for (const q of [-POST, POST]) { box(F, "pale", c + q - 0.13, c + q + 0.13, y, top, -D, -D + 0.2, "flr"); box(F, "pale", c + q - 0.18, c + q + 0.18, y, y + 0.22, -D, -D + 0.25, "flrt"); box(F, "pale", c + q - 0.18, c + q + 0.18, top - 0.18, top, -D, -D + 0.25, "flrb"); }
        if (i < 5) { box(F, "spandrel", c - H, c + H, top, y + (SILLS[i + 1] - y) - 0.14, -D, -D + 0.14, "fb"); box(F, "dark", c - H + 0.2, c + H - 0.2, top + 0.24, SILLS[i + 1] - 0.36, -D + 0.14, -D + 0.17, "ftblr"); box(F, "spandrel", c - H, c + H, SILLS[i + 1] - 0.14, SILLS[i + 1], -D, -D + 0.26, "ftb"); box(F, "spandrel", c - H, c + H, top, top + 0.1, -D + 0.14, -D + 0.24, "ftb"); }
      });
    }

    /* The low floor: short round columns, and shields on the piers, under a carved band. */
    box(F, "trim", 0, end(0.2), 36.5, 36.85, 0, 0.2, side); wall(F, "pale", 0, LS, 36.85, 38.85, 0, BAYS.map((c) => [c - H, c + H, 36.85, 38.7, 0.5]), "white");
    for (const c of BAYS) { lights(F, c - H, c + H, 36.85, 38.7, -0.5, [c - POST, c + POST]); for (const q of [-POST, POST]) { column(F, "white", c + q, -0.18, 0.17, 36.85, 38.4, 12); box(F, "pale", c + q - 0.24, c + q + 0.24, 38.4, 38.7, -0.45, 0.02, "flrb"); } }
    piers.forEach(([a, b]) => { const m = (a + b) / 2, w = (b - a) / 2; strip(F, "carved", a + 0.06, b - 0.06, 36.9, 38.8, 0.1, 1.9, "flrt"); boss(F, "trim", m, 37.85, 0.42, 0.62, 0.1, 0.3); boss(F, "white", m, 37.85, 0.25, 0.4, 0.3, 0.38); for (const g of [-1, 1]) { boss(F, "trim", m + g * w * 0.66, 38.4, 0.2, 0.2, 0.1, 0.22, 10); boss(F, "trim", m + g * w * 0.6, 37.2, 0.24, 0.17, 0.1, 0.22, 10); } });
    box(F, "trim", 0, end(0.16), 38.85, 39, 0, 0.16, side); strip(F, "carved", 0, end(0.12), 39, 39.95, 0.12, 2, side); strip(F, "dentil", 0, end(0.36), 39.95, 40.2, 0.36, 0.4, side); strip(F, "bead", 0, end(0.55), 40.2, 40.55, 0.55, 0.9, side);

    /* The loggia floor: grooved piers with one column in each opening, under the main cornice. */
    wall(F, "shade", 0, LS, 40.55, 45.55, 0, BAYS.map((c) => [c - H, c + H, 40.55, 45.1, 0.8]), "pale");
    piers.forEach(([a, b], i) => { for (let k = 0; k < 7; k++) { const y = 40.62 + k * 0.645, s0 = i ? a : 0; box(F, "white", s0, i === 2 ? end(0.13) : b, y, y + 0.5, 0, 0.13, "flrtb"); } });
    for (const c of BAYS) {
      strip(F, "carved", c - H, c + H, 40.55, 41.95, -0.7, 2.4, "ft", -0.8); lights(F, c - H, c + H, 41.95, 43.8, -0.8, [c]); rect(F, "pale", c - H, c + H, 43.8, 45.1, -0.8);
      box(F, "iron", c - 0.12, c + 0.12, 41.95, 43.8, -0.8, -0.72, "flr"); column(F, "white", c, -0.28, 0.27, 40.8, 44.45, 16); box(F, "white", c - 0.34, c + 0.34, 40.55, 40.8, -0.62, 0.06, "flrt"); box(F, "pale", c - 0.3, c + 0.3, 44.45, 44.75, -0.58, 0.02, "flrb"); box(F, "white", c - 0.4, c + 0.4, 44.75, 45.1, -0.68, 0.1, "flrb");
    }
    /* The main cornice: blocks, dentils and a deep pale cap. */
    box(F, "trim", 0, end(0.15), 45.1, 45.55, 0, 0.15, side); box(F, "shade", 0, end(0.2), 45.55, 46.35, 0, 0.2, side);
    for (let k = 0; k < 24; k++) { const s = 0.33 + k * (LS - 0.5) / 23.4; box(F, "pale", s - 0.14, s + 0.14, 45.68, 46.35, 0.2, 0.48, "flrb"); }
    strip(F, "dentil", 0, end(0.52), 46.35, 46.75, 0.52, 0.42, side); strip(F, "bead", 0, end(0.6), 46.75, 47.05, 0.6, 0.5, side); box(F, "white", 0, end(0.78), 47.05, 47.6, 0, 0.78, side);

    /* The three pale floors on top, with banded panels between the windows and paneled piers. */
    const T0 = 47.6, D2 = 0.4; wall(F, "white", 0, LS, T0, 57.3, 0, BAYS.map((c) => [c - H + 0.05, c + H - 0.05, T0, 56.2, D2, true]), "white");
    for (const c of BAYS) {
      const a = c - H + 0.05, b = c + H - 0.05;
      for (const [y0, y1] of [[T0, 48.5], [49.85, 52], [53.25, 55.6]]) { lights(F, a, b, y0, y1, -D2, [c - POST, c + POST]); }
      for (const [y0, y1] of [[48.5, 49.85], [52, 53.25]]) { box(F, "white", a, b, y0, y1, -D2, -D2 + 0.12, "ftb"); box(F, "white", a, b, y1 - 0.16, y1, -D2 + 0.12, -D2 + 0.24, "ftb"); for (const q of [-1.57, 0, 1.57]) strip(F, "bars", c + q - 0.55, c + q + 0.55, y0 + 0.2, y1 - 0.24, -D2 + 0.16, 1.1, "flrtb", -D2 + 0.12); }
      for (const q of [-POST, POST]) box(F, "white", c + q - 0.15, c + q + 0.15, T0, 55.6, -D2 + 0.121, -D2 + 0.22, "flr");
      for (const q of [-POST, POST]) for (const [y0, y1] of [[T0, 48.5], [49.85, 52], [53.25, 55.6]]) box(F, "white", c + q - 0.15, c + q + 0.15, y0, y1, -D2, -D2 + 0.121, "lr");
      strip(F, "dentil", a, b, 55.6, 56.2, -D2 + 0.15, 0.42, "fb", -D2); for (const g of [-1, 1]) box(F, "bead", c + g * (H + 0.1) - 0.08, c + g * (H + 0.1) + 0.08, T0, 56.3, 0, 0.06, "flr", [[0, 0], [0, 1], [20, 1], [20, 0]]);
    }
    /* Raised frames on the piers, two round bosses in each, and a carved drop at the head. */
    piers.forEach(([a, b]) => { const m = (a + b) / 2, w = (b - a) / 2 - 0.42; for (const [p, q] of [[m - w, m - w + 0.09], [m + w - 0.09, m + w]]) box(F, "white", p, q, T0, 56.7, 0, 0.09, "flr"); box(F, "white", m - w, m + w, 56.7, 56.8, 0, 0.09, "flrtb"); for (const y of [49.75, 53.2]) { boss(F, "trim", m, y, 0.42, 0.46, 0, 0.1, 16); boss(F, "white", m, y, 0.22, 0.25, 0.1, 0.2, 12); } box(F, "trim", m - 0.3, m + 0.3, 55.7, 56.4, 0, 0.16); boss(F, "trim", m, 55.45, 0.16, 0.3, 0, 0.14, 10); });
    strip(F, "dentil", 0, end(0.2), 57, 57.3, 0.2, 0.5, side); box(F, "white", 0, end(0.45), 57.3, 57.8, 0, 0.45, side);
    /* The attic floor: short windows between scrolled brackets, then a small cornice and a plain parapet. */
    wall(F, "white", 0, LS, 57.8, TOP, 0, BAYS.map((c) => [c - H + 0.05, c + H - 0.05, 57.8, 59.65, 0.35]), "white");
    for (const c of BAYS) { lights(F, c - H + 0.05, c + H - 0.05, 57.8, 59.65, -0.35, [c - POST, c + POST]); for (const q of [-POST, POST]) box(F, "white", c + q - 0.17, c + q + 0.17, 57.8, 59.65, -0.35, -0.12, "flr"); }
    piers.forEach(([a, b]) => { const m = (a + b) / 2; box(F, "trim", m - 0.62, m + 0.62, 57.8, 58.3, 0, 0.34); box(F, "white", m - 0.52, m + 0.52, 58.3, 59, 0, 0.24); box(F, "trim", m - 0.42, m + 0.42, 59, 59.9, 0, 0.36); boss(F, "trim", m, 57.35, 0.24, 0.5, 0.45, 0.62, 12); boss(F, "white", m, 59.5, 0.32, 0.4, 0.36, 0.5, 12); });
    strip(F, "dentil", 0, end(0.2), 60.1, 60.6, 0.2, 0.36, side); box(F, "white", 0, end(0.32), 60.6, 60.95, 0, 0.32, side);
  };
  ornate(west, true); ornate(south, false);

  /* ---------- the plain bays along the alley ---------- */
  /* Nine bays with two windows each, 4.3 m apart; the tall part takes the first. The stair in the second bay drops its left windows by half a floor or so. */
  const L = south.L, X = STEP - W, PLAIN = Array.from({ length: 9 }, (_, k) => LS + 2.15 + k * 4.3), P = 1.45;
  /* A run of floors in one tall slot per bay, with dark panels between the windows. */
  const slots = (m, side, lo, hi, floors, panel) => {
    wall(south, m, LS, L, lo, hi, 0, PLAIN.map((c) => [c - P, c + P, lo + 0.1, hi - 0.1, 0.35]), side);
    for (const c of PLAIN) {
      let y = lo + 0.1; for (const [s, h] of floors) { if (s > y) rect(south, panel, c - P, c + P, y, s, -0.35); if (s > y + 0.3) box(south, panel, c - P, c + P, s - 0.12, s, -0.35, -0.2, "ftb"); lights(south, c - P, c + P, s, s + h, -0.35, [c]); y = s + h; }
      if (hi - 0.1 > y) rect(south, panel, c - P, c + P, y, hi - 0.1, -0.35); box(south, side, c - 0.13, c + 0.13, lo + 0.1, hi - 0.1, -0.35, -0.24, "flr");
    }
  };
  wall(south, "dim", LS, L, 0, 4.4, 0, PLAIN.map((c, k) => [c - P, c + P, k % 4 === 3 ? 0 : 0.5, 3.4, 0.35, k % 4 === 3]), "pale"); PLAIN.forEach((c, k) => { if (k % 4 === 3) rect(south, "dark", c - P, c + P, 0, 3.4, -0.35); else shopfront(south, c - P, c + P, 0.5, 3.4, -0.35); });
  slots("dim", "pale", 4.4, 36.4, [[4.9, 3], [9.3, 3.1], ...SILLS.map((y, i) => [y, (i < 5 ? SILLS[i + 1] : 36.4) - y - 1.05])], "dark");
  slots("dim", "pale", 36.4, 40, [[37.1, 2.1]], "spandrel"); slots("glazed", "white", 40, 46.8, [[41.2, 1.9], [44.2, 2]], "white");
  /* Upper floors: single windows in a pale wall, up to each part's own top. */
  const upper = (a, b, top, list, rows) => rows.forEach(([y, h], i) => {
    const ops = list.flatMap((c) => [[c - P, c - 0.12], [c + 0.12, c + P]].map(([p, q], k) => { const s = c === PLAIN[1] && !k && i ? y - 0.6 : y; return [p, q, s, s + h, 0.3]; }));
    wall(south, "glazed", a, b, i ? y - 0.75 : 46.8, i + 1 < rows.length ? rows[i + 1][0] - 0.75 : top, 0, ops, "white");
    for (const [p, q, s, e] of ops) { glass(south, "sash", p, q, s, e, -0.3, ++pick); box(south, "pale", p - 0.05, q + 0.05, s - 0.14, s - 0.01, 0, 0.09); }
  });
  upper(LS, X, TOP, [PLAIN[0]], [[47.9, 0.65], [50.2, 2.1], [53.5, 2.1], [56.8, 2.1], [60, 1.1]]); upper(X, L, RTOP, PLAIN.slice(1), [[47.7, 2.1], [51.1, 2], [54.4, 2], [57.7, 0.7]]);
  /* Plain ledges carry on from the ornate part; the main cornice reaches the end of the tall part. */
  box(south, "trim", LS, L, 36.4, 36.62, 0, 0.14, "ftbr"); box(south, "white", LS, X, 40, 40.5, 0, 0.36, "ftbr"); box(south, "white", X, L, 40, 40.3, 0, 0.16, "ftbr"); box(south, "white", LS, X, 46.8, 47.55, 0, 0.55, "ftbr"); box(south, "white", X, L, 46.8, 47.1, 0, 0.16, "ftbr");

  /* ---------- the north and east walls ---------- */
  /* Buff brick with evenly spaced windows from floor y0 up; short walls stay blank. */
  const FLOORS = [[5.2, 2.2], [9.6, 2.2], ...SILLS.map((y) => [y, 2]), [37.1, 1.9], [41.2, 1.8], [44.2, 1.9], [47.7, 1.9], [51.1, 1.9], [54.4, 1.9]];
  const back = (a, b, y0, top, first, blank) => {
    const F = seg(a, b), n = blank ? 0 : Math.floor((F.L - 0.9) / 3.1), rows = FLOORS.filter((f) => f[0] > first && f[0] + f[1] < top - 0.2); if (!n) { rect(F, "brick", 0, F.L, y0, top); return; }
    const cs = Array.from({ length: n }, (_, i) => F.L / 2 + (i - (n - 1) / 2) * 3.1);
    rows.forEach(([y, h], i) => {
      wall(F, "brick", 0, F.L, i ? y - 0.4 : y0, i + 1 < rows.length ? rows[i + 1][0] - 0.4 : top, 0, cs.map((c) => [c - 0.7, c + 0.7, y, y + h, 0.2]), "reveal");
      for (const c of cs) { glass(F, "sash", c - 0.7, c + 0.7, y, y + h, -0.2, ++pick); box(F, "sill", c - 0.78, c + 0.78, y - 0.14, y - 0.01, 0, 0.07); }
    });
  };
  const [NA, NB, NV] = NOTCH, JOG = -4.27;
  back([E, S], [E, WING], 0, RTOP, 4); back([E, WING], [EAST, WING], 0, RTOP, 4); back([EAST, WING], [EAST, COURT], LOW, RTOP, 31); back([EAST, COURT], [MID[1], COURT], LOW, RTOP, 31); back([MID[1], COURT], [MID[1], WING], LOW, MTOP, 31); back([MID[1], WING], [MID[0], WING], 0, MTOP, 12); back([MID[0], WING], [MID[0], JOG], 0, MTOP, 12);
  back([MID[0], JOG], [NB, JOG], 0, MTOP, 12, true); back([NB, JOG], [NB, NV], 0, MTOP, 12, true); back([NB, NV], [NA, NV], 0, FRONT + 0.35, 12, true); back([NA, NV], [NA, N], 0, FRONT + 0.35, 12, true); back([NA, N], [W, N], 0, TOP, 12, true);
  /* The low part that fills the light court up to the eighth floor, a little behind the wings' north walls. */
  const CN = WING + 0.3; back([EAST, CN], [MID[1], CN], 0, LOW + 0.3, 4);
  rect(seg([EAST, WING], [EAST, CN]), "brick", 0, CN - WING, 0, LOW); rect(seg([MID[1], CN], [MID[1], WING]), "brick", 0, CN - WING, 0, LOW);

  /* ---------- the roofs ---------- */
  /* Walls between roofs of different heights. */
  rect(seg([STEP, S], [STEP, MS]), "white", 0, S - MS, REAR, TOP); rect(seg([MID[1], MS], [MID[1], COURT]), "brick", 0, MS - COURT, REAR, MTOP); rect(seg([STEP, MS], [MID[1], MS]), "white", 0, MID[1] - STEP, REAR, MTOP); rect(seg([NB, MS], [STEP, MS]), "white", 0, STEP - NB, FRONT, MTOP); rect(seg([NB, NV], [NB, MS]), "white", 0, MS - NV, FRONT, MTOP);
  /* The front roof rises a little from the street, then runs level round the notch. */
  const K = 0.4, RU = -21.3, slope = [[W + K, S - K], [RU, S - K], [RU, N], [W + K, N]]; face("roof", slope.map(([u, v]) => [u, u < -25 ? 61.75 : FRONT, v]), slope.map(([u, v]) => [u / 8, v / 8]));
  flat("roof", RU, NA, N, S - K, FRONT); flat("roof", NA, NB, NV, S - K, FRONT); flat("roof", NB, STEP - 0.3, MS, S - K, FRONT);
  flat("roof", NB, MID[0], JOG, MS, MIDDLE); flat("roof", MID[0], MID[1], WING, MS, MIDDLE);
  flat("roof", STEP, MID[1], MS, S, REAR); flat("roof", MID[1], EAST, COURT, S, REAR); flat("roof", EAST, E, WING, S, REAR); flat("ribs", MID[1], EAST, CN, COURT, LOW);
  /* The front parapet's inner faces and copings, and low copings round the other roofs. */
  rect(seg([W + K, S - K], [W + K, N]), "white", 0, S - K - N, 61.7, TOP); rect(seg([STEP - 0.3, S - K], [W + K, S - K]), "white", 0, STEP - 0.3 - W - K, 61.7, TOP); rect(seg([STEP - 0.3, MS], [STEP - 0.3, S - K]), "white", 0, S - K - MS, FRONT, TOP);
  const curb = (u0, u1, v0, v1, y0, y1) => { block("coping", u0, u1, v0, v1, y0, y1); };
  curb(W - 0.06, W + K, N - 0.05, S + 0.06, TOP, TOP + 0.1); curb(W + K, STEP, S - K, S + 0.06, TOP, TOP + 0.1); curb(STEP - 0.3, STEP + 0.05, MS, S - K, TOP, TOP + 0.1); curb(W + K, NA + 0.05, N - 0.05, N + 0.3, FRONT - 1.4, TOP + 0.1); curb(NA - 0.3, NA + 0.05, N + 0.3, NV - 0.05, FRONT, FRONT + 0.4); curb(NA - 0.3, NB + 0.05, NV - 0.05, NV + 0.3, FRONT, FRONT + 0.4);
  const T2 = 0.3; curb(MID[1], EAST, CN - 0.05, CN + 0.25, LOW, LOW + 0.36); curb(STEP + 0.05, E + 0.05, S - T2, S + 0.05, REAR, RTOP + 0.06); curb(E - T2, E + 0.05, WING + T2, S - T2, REAR, RTOP + 0.06); curb(EAST - 0.05, E + 0.05, WING - 0.05, WING + T2, REAR, RTOP + 0.06); curb(EAST - 0.05, EAST + T2, WING + T2, COURT - 0.05, REAR, RTOP + 0.06); curb(MID[1] + 0.05, EAST + T2, COURT - 0.05, COURT + T2, REAR, RTOP + 0.06);
  curb(MID[0], MID[1] + 0.05, WING - 0.05, WING + T2, MIDDLE, MTOP + 0.06); curb(MID[1] - T2, MID[1] + 0.05, WING + T2, MS + 0.05, MIDDLE, MTOP + 0.06); curb(NB - 0.05, MID[1] - T2, MS - 0.25, MS + 0.05, MIDDLE, MTOP + 0.06); curb(MID[0] - 0.05, MID[0] + T2, WING + T2, JOG + T2, MIDDLE, MTOP + 0.06); curb(NB, MID[0] - 0.05, JOG - 0.05, JOG + T2, MIDDLE, MTOP + 0.06); curb(NB - 0.05, NB + T2, JOG + T2, MS - 0.25, MIDDLE, MTOP + 0.06);

  /* ---------- on the roofs ---------- */
  /* The penthouse against the Roanoke Building, its white roof inside a thin edge, and a lower box behind it. */
  const top = (u0, u1, v0, v1, y0, y1, m = "house") => { for (const F of sides(u0, u1, v0, v1)) rect(F, m, 0, F.L, y0, y1); flat("roof", u0 + 0.25, u1 - 0.25, v0 + 0.25, v1 - 0.25, y1 - 0.15); for (const [a, b, c, d] of [[u0 - 0.05, u1 + 0.05, v0 - 0.05, v0 + 0.25], [u0 - 0.05, u1 + 0.05, v1 - 0.25, v1 + 0.05], [u0 - 0.05, u0 + 0.25, v0 + 0.25, v1 - 0.25], [u1 - 0.25, u1 + 0.05, v0 + 0.25, v1 - 0.25]]) block("coping", a, b, c, d, y1 - 0.2, y1 + 0.06); };
  top(-21.9, -12.45, -3.6, 5.4, FRONT, 67.75); top(-12.35, -9.3, 0.6, 5.3, FRONT, 65.2);
  /* A door and two vents on the penthouse. */
  box(seg([-21.9, 5.4], [-12.45, 5.4]), "dark", 7.2, 8.2, FRONT, FRONT + 2.1, 0, 0.05); for (const [u, v] of [[-13.4, -2.4], [-13.7, 1]]) drum("metal", u, v, 0.4, 67.6, 68.3, 12, "iron");
  /* Cooling units and small frames on the front roof. */
  const unit = (u0, u1, v0, v1, y, h, fans = 1) => { block("metal", u0 + 0.1, u1 - 0.1, v0 + 0.1, v1 - 0.1, y, y + 0.25); block("unit", u0, u1, v0, v1, y + 0.25, y + h); const long = u1 - u0 > v1 - v0, r = Math.min(u1 - u0, v1 - v0) * 0.34; for (let i = 0; i < fans; i++) { const t = (i + 0.5) / fans; drum("iron", long ? u0 + (u1 - u0) * t : (u0 + u1) / 2, long ? (v0 + v1) / 2 : v0 + (v1 - v0) * t, r, y + h, y + h + 0.1, 14); } };
  unit(-12.4, -10, 6.3, 8.9, FRONT, 1.5, 1); unit(-19.1, -18.3, 7.3, 8.9, FRONT, 0.9, 1); unit(-14.9, -14.1, 7.3, 9, FRONT, 0.9, 1);
  /* The middle roof: a glazed hatch, vents, and units along its south edge. */
  block("house", -2.1, -0.4, -1.9, 0.8, MIDDLE, 64.6); block("shop", -1.95, -0.55, -1.75, 0.65, 64.6, 64.75, "strip"); for (const [u, v, y] of [[-2.5, -10.3, MIDDLE], [3.7, -10.3, MIDDLE], [-7.1, -1.2, MIDDLE], [15.6, -3.4, REAR], [15.6, 1.5, REAR]]) drum("metal", u, v, 0.42, y, y + 0.7, 12, "iron");
  unit(-7.2, -5.4, 3.3, 4.9, REAR, 4.4, 1); unit(-5, -4, 3.3, 5.1, REAR, 3.2, 1); block("metal", -6.2, -3.8, 7.2, 7.6, REAR, REAR + 0.6);
  /* The long air handler on the east roof, on a steel frame with ducts to the west. */
  block("metal", 20.5, 22.6, -3.6, 3.9, REAR + 0.3, REAR + 1.6); for (let i = 0; i < 4; i++) block("unit", 20.55, 22.55, -3.6 + i * 1.88, -3.6 + i * 1.88 + 1.8, REAR + 1.6, 64.4); block("metal", 22.6, 23.7, -3, -2.7, 61, 61.4); block("metal", 23.4, 23.7, -2.7, 2.5, 61, 61.4); block("metal", 22.6, 23.7, 2.5, 2.8, 61, 61.4);
  for (const v of [-3.2, -0.6, 2]) { block("metal", 18.6, 20.5, v, v + 0.35, 61.2, 61.7); block("metal", 18.6, 18.95, v, v + 0.35, REAR, 61.2); } block("unit", 19.2, 21.6, -8.4, -5.2, REAR, 60.6);
  /* The northeast corner: an equipment platform with a taller cooling tower, and gray roofing along the east edge. */
  block("house", 23.2, E - 0.35, -7.9, -3.4, REAR, 62.6, "strip"); block("metal", 23.4, E - 0.35, WING + 0.35, -7.95, REAR, 62.4); block("unit", 24.6, 27.4, -11.3, -8.4, 62.4, 66, "metal"); drum("iron", 26, -9.85, 1.1, 66, 66.5, 18); for (const [u, v] of [[23.5, -11.4], [23.5, -8.4]]) block("metal", u, u + 0.2, v, v + 0.2, 62.4, 65.6); block("metal", 23.5, 23.7, -11.4, -8.2, 65.6, 65.8);
  flat("strip", 25.8, E - T2, -3.35, S - T2, REAR + 0.06);
  /* A small steel stand near the alley. */
  for (const v of [7.2, 8.7]) block("metal", 15, 16.6, v, v + 0.15, REAR + 0.5, REAR + 0.65); for (const u of [15.1, 16.35]) block("metal", u, u + 0.12, 7.1, 9, REAR, REAR + 0.45);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "19 South LaSalle Street, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_19_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
