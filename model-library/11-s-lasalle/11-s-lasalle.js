/*
 * 11 S LaSalle St, Chicago (the Roanoke Building and Tower, first the Lumber Exchange Building; a Residence Inn hotel since 2015), at the southeast corner of LaSalle
 * and Madison, as it stands today. Exterior only.
 * The 16-story block was built in 1915 by Holabird & Roche. Five floors went on top in 1922, and the tower on Madison followed in 1925, with Andrew Rebori (Rebori,
 * Wentworth, Dewey & McCormick). The cornice is gone: a plain brick parapet takes its place. A Chicago Landmark and a National Register listing, both from 2007.
 *
 * LaSalle (west) and Madison (north) are street fronts, seven bays each, and the Madison front runs on under the tower. The south wall is a party wall with 19 S LaSalle,
 * the east wall one with the building next door, and the other walls face a rear court.
 *
 * Measured: outline and center (OpenStreetMap way 147096407); roofs and the tower's setbacks (2022 LiDAR); roof parts (2025 aerial).
 * Scaled from four photos with their cameras fitted to the outline: both fronts, all floor levels, the tower's west side; about 0.3 to 0.6 m.
 * Assumed: the tower's north, east and south sides past what the photos show; all court and party walls; shopfronts; depths; aging; small roof parts.
 * Left out: signs, flags, lamps, awnings. Ornament is plain bands, blocks and painted relief.
 * Replaces OpenStreetMap way 147096407. Sources and licenses: 11-s-lasalle.md. 38,140 triangles, 33 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along Madison and v south
 * along LaSalle St, both from the center, turned TURN from true east and south.
 */
export const LASALLE_11_CENTRE = [-87.6319513, 41.8816843];
export const LASALLE_11_BBOX = [-87.63222, 41.881493, -87.631689, 41.881883];   // west, south, east, north: the ledges included

const M_LAT = 111070;
const TURN = 0.0215;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6320028, 41.8814975], [-87.6320087, 41.8817082], [-87.6318377, 41.8817108], [-87.6318357, 41.8816387], [-87.6316902, 41.881641], [-87.6316968, 41.8818767], [-87.6318051, 41.881875], [-87.6319203, 41.8818732], [-87.6320849, 41.8818706], [-87.6321812, 41.8818691], [-87.6322121, 41.8818686], [-87.6322051, 41.8816206], [-87.6322016, 41.8814944]];
/* The walls in the turned frame. The west wing ends at WING, the north wing at BACK, and the tower's south part starts at NOTCH. */
const W = -21.18, E = 21.5, N = -20.93, S = 20.55, WING = -4.71, BACK = -2.76, NOTCH = 9.48, SOUTH = 5.22;
/* Heights: the main roof and its parapet, the raised roof on the west wing, and the low part behind the tower. */
const ROOF = 81.35, TOP = 82.2, RAISED = 86.6, LOW = 21;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function laSalle11BuildingFootprints(origin = LASALLE_11_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildLaSalle11({ THREE, origin = LASALLE_11_CENTRE } = {}) {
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
  /* Four windows side by side: a dark frame, two sashes, a center bar, sky above and a drawn shade. */
  const sash = canvas(1024, 384, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = g.createLinearGradient(x, 0, x + 160, h); s.addColorStop(0, tone([92, 106, 114], hash(i) * 22)); s.addColorStop(0.55, tone([58, 68, 74], hash(i + 4) * 20)); s.addColorStop(1, tone([76, 86, 90], hash(i + 8) * 16)); g.fillStyle = s; g.fillRect(x, 0, 256, h);
      g.fillStyle = "rgba(168,164,152," + (0.15 + hash(i + 3) * 0.3) + ")"; g.fillRect(x, 0, 256, 60 + hash(i * 3 + 1) * 130);
      g.fillStyle = "#2f2b29"; for (const q of [0, 242]) g.fillRect(x + q, 0, 14, h); g.fillRect(x, 0, 256, 14); g.fillRect(x, h - 16, 256, 16); g.fillRect(x, h / 2 - 9, 256, 18); g.fillRect(x + 124, 0, 8, h);
    }
  });
  /* Four large shop panes with dim rooms behind and a blank dark band on top. */
  const shop = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 4; i++) { const x = i * 256, s = g.createLinearGradient(x, 0, x + 120, h); s.addColorStop(0, "#4d575c"); s.addColorStop(0.5, tone([68, 68, 64], hash(i) * 20)); s.addColorStop(1, "#5a5246"); g.fillStyle = s; g.fillRect(x, 0, 256, h); g.fillStyle = "#1f2123"; for (const q of [0, 246]) g.fillRect(x + q, 0, 10, h); g.fillRect(x, 0, 256, 62); g.fillRect(x, h - 14, 256, 14); } });
  /* Repeating ornament, each picture one repeat wide. */
  const band = (w, h, base, paint) => canvas(w, h, (g) => { g.fillStyle = base; g.fillRect(0, 0, w, h); paint(g); });
  /* The panels under the windows: a row of small pointed arches on slim posts. */
  const arcade = band(512, 256, "#8a6853", (g) => {
    g.fillStyle = "#5a4336"; for (let i = 0; i < 4; i++) { const x = i * 128; g.beginPath(); g.moveTo(x + 24, 214); g.lineTo(x + 24, 112); g.quadraticCurveTo(x + 28, 62, x + 64, 44); g.quadraticCurveTo(x + 100, 62, x + 104, 112); g.lineTo(x + 104, 214); g.closePath(); g.fill(); }
    g.fillStyle = "#a07d66"; for (let i = 0; i < 4; i++) { const x = i * 128; g.fillRect(x - 9, 108, 18, 106); g.fillRect(x + 119, 108, 9, 106); g.beginPath(); g.arc(x + 64, 104, 15, 0, 7); g.fill(); g.fillRect(x + 57, 112, 14, 40); } g.fillRect(0, 0, 512, 20); g.fillRect(0, 226, 512, 30);
  });
  /* Dense leafy carving for the belts, spandrels and pier panels. */
  const carved = band(512, 256, "#76594a", (g) => {
    g.lineCap = "round"; for (let i = 0; i < 4; i++) { const x = 64 + i * 128, up = i % 2 ? 1 : -1; for (const [c, o] of [["#4b382e", 7], ["#a98770", 0]]) { g.strokeStyle = c; g.lineWidth = 14; g.beginPath(); g.arc(x, 128 + up * 14 + o, 54, up > 0 ? 0.4 : 3.6, up > 0 ? 5.2 : 8.4); g.stroke(); g.beginPath(); g.arc(x, 128 + up * 14 + o, 22, 0, 5); g.stroke(); } }
    for (let i = 0; i < 44; i++) { g.fillStyle = hash(i) > 0.5 ? "#a5846e" : "#5a4437"; g.beginPath(); g.ellipse(hash(i + 11) * 512, 14 + hash(i + 40) * 228, 13, 6, hash(i + 80) * 3, 0, 7); g.fill(); }
  });
  /* A twisted rope, for the corner columns and the rings round the arches. */
  const rope = band(128, 64, "#a5826c", (g) => { g.strokeStyle = "#65493b"; g.lineWidth = 12; for (const x of [-64, 0, 64, 128]) { g.beginPath(); g.moveTo(x, 70); g.lineTo(x + 58, -6); g.stroke(); } });
  const dentil = band(128, 64, "#4b382e", (g) => { g.fillStyle = "#a07d67"; for (const x of [6, 70]) g.fillRect(x, 0, 42, 48); });
  /* The half-round shell over each top-floor window: ribs that spread from the middle. */
  const shell = canvas(512, 256, (g, w, h) => {
    g.fillStyle = "#7d6151"; g.fillRect(0, 0, w, h); for (let i = 0; i < 15; i++) { const a = Math.PI * (1 + i / 15), b = Math.PI * (1 + (i + 0.62) / 15); g.fillStyle = "#b08e78"; g.beginPath(); g.moveTo(w / 2 + 50 * Math.cos(a), h + 50 * Math.sin(a)); g.lineTo(w / 2 + 226 * Math.cos(a), h + 226 * Math.sin(a)); g.lineTo(w / 2 + 226 * Math.cos(b), h + 226 * Math.sin(b)); g.lineTo(w / 2 + 50 * Math.cos(b), h + 50 * Math.sin(b)); g.fill(); }
    g.fillStyle = "#96745f"; g.beginPath(); g.arc(w / 2, h, 46, 0, 7); g.fill();
  });
  /* Gray-green marble with dark clouds and pale veins, for the ground floor. */
  const marble = canvas(1024, 512, (g, w, h) => {
    g.fillStyle = "#808b87"; g.fillRect(0, 0, w, h); for (let i = 0; i < 150; i++) { g.fillStyle = hash(i) > 0.45 ? "rgba(38,50,50," + (0.1 + hash(i + 5) * 0.2) + ")" : "rgba(170,188,182,0.16)"; g.beginPath(); g.ellipse(hash(i + 17) * w, hash(i + 31) * h, 14 + hash(i + 3) * 70, 6 + hash(i + 7) * 26, hash(i + 9) * 3, 0, 7); g.fill(); }
    g.strokeStyle = "rgba(196,208,202,0.4)"; g.lineWidth = 3; for (let i = 0; i < 26; i++) { const x = hash(i + 60) * w, y = hash(i + 70) * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 40 + hash(i) * 70, y + (hash(i + 2) - 0.5) * 110); g.lineTo(x + 90 + hash(i + 4) * 90, y + (hash(i + 6) - 0.5) * 160); g.stroke(); }
    g.fillStyle = "rgba(30,40,40,0.5)"; for (let i = 0; i < 4; i++) g.fillRect(i * 256, 0, 3, h); for (const y of [0, 256]) g.fillRect(0, y, w, 3);
  });
  /* The grilles and small upright bars under some tower windows. */
  const bars = band(256, 128, "#5f4e42", (g) => { g.fillStyle = "#b29a86"; for (let i = 0; i < 6; i++) g.fillRect(12 + i * 42, 10, 20, 108); });
  /* A planted roof: short sedum in patches. */
  const green = canvas(512, 512, (g, w) => { g.fillStyle = "#768a48"; g.fillRect(0, 0, w, w); for (let i = 0; i < 700; i++) { g.fillStyle = ["rgba(96,124,48,0.5)", "rgba(138,160,78,0.45)", "rgba(120,112,60,0.35)"][i % 3]; g.beginPath(); g.ellipse(hash(i) * w, hash(i + 900) * w, 4 + hash(i + 5) * 12, 3 + hash(i + 6) * 8, 0, 0, 7); g.fill(); } });
  /* A plain covering cut by a grid of thin lines, with faint stains: pavers, roof sheets, the pool's tiles, metal panels. */
  const grid = (base, line, nx, ny, vary, wide = 2) => canvas(512, 512, (g, w) => {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { g.fillStyle = tone(base, (hash(i * 13 + j * 7 + 1) - 0.5) * vary); g.fillRect(i * w / nx, j * w / ny, w / nx + 1, w / ny + 1); }
    for (let i = 0; i < 24; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(88,90,80,0.05)" : "rgba(255,255,250,0.07)"; g.fillRect(hash(i + 7) * w, hash(i + 21) * w, 30 + hash(i + 3) * 120, 30 + hash(i + 13) * 120); }
    g.fillStyle = line; for (let i = 0; i < nx; i++) g.fillRect(i * w / nx, 0, wide, w); for (let j = 0; j < ny; j++) g.fillRect(0, j * w / ny, w, wide);
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    brick: mat(blocks([166, 142, 125], "rgba(92,72,58,0.3)", 14, 3), 0xffffff, 0.92), spandrel: mat(blocks([139, 117, 102], "rgba(80,62,50,0.3)", 12, 3), 0xffffff, 0.93), rib: mat(null, 0xb59c8a, 0.9), sunk: mat(null, 0x7a6354, 0.92), base: mat(blocks([148, 124, 109], "rgba(78,60,50,0.3)", 12, 2), 0xffffff, 0.88), trim: mat(null, 0x9c8170, 0.88), shade: mat(null, 0x64503f, 0.92),
    parapet: mat(blocks([166, 142, 128], "rgba(98,78,66,0.35)", 18, 3), 0xffffff, 0.93), tower: mat(blocks([170, 149, 129], "rgba(98,80,64,0.3)", 16, 3), 0xffffff, 0.92), towerRib: mat(null, 0xb9a28f, 0.9), towerSunk: mat(null, 0x7e6a5a, 0.92), pale: mat(null, 0xc0a995, 0.9),
    court: mat(blocks([172, 158, 138], "rgba(104,92,74,0.4)", 18, 4), 0xffffff, 0.95), reveal: mat(null, 0x93836f, 0.95), sill: mat(null, 0xb3a896, 0.95),
    sash: mat(sash, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05), iron: mat(null, 0x2b2a2a, 0.75, 0.1), marble: mat(marble, 0xffffff, 0.6), plinth: mat(null, 0x26292a, 0.7),
    arcade: mat(arcade, 0xf0f8ff, 0.9), carved: mat(carved, 0xf0f8ff, 0.92), rope: mat(rope, 0xf0f8ff, 0.9), dentil: mat(dentil, 0xf0f8ff, 0.9), shell: mat(shell, 0xf0f8ff, 0.9), bars: mat(bars, 0xffffff, 0.9),
    coping: mat(null, 0xcfc8bc, 0.9), roof: mat(grid([235, 235, 231], "rgba(140,146,146,0.28)", 4, 1, 4), 0xffffff, 0.92), gravel: mat(grid([166, 160, 148], "rgba(110,104,92,0.35)", 3, 3, 10), 0xffffff, 0.95), green: mat(green, 0xffffff, 0.98), unit: mat(null, 0xcfd2d0, 0.75, 0.1), metal: mat(null, 0x8b8d8a, 0.7, 0.15), house: mat(null, 0xd9d8d2, 0.9),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { brick: [2.4, 1.6], spandrel: [2.4, 1.6], base: [4.4, 3.6], parapet: [2.4, 1.6], tower: [2.4, 1.6], court: [2, 1.3], roof: [8, 8], gravel: [5, 5], green: [4, 4], marble: [5.6, 2.8], carved: [1.9, 0.95] };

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

  /* ---------- the street fronts, seven bays each ---------- */
  /* A half-round strip between radii r0 and r1 round (c, y), standing d out. */
  const ARC = 14;
  const hoop = (F, m, c, y, r0, r1, d) => {
    const p = (r, i, o) => { const t = Math.PI * (1 - i / ARC); return F.at(c + r * Math.cos(t), y + r * Math.sin(t), o); };
    for (let i = 0; i < ARC; i++) { face(m, [p(r0, i, d), p(r0, i + 1, d), p(r1, i + 1, d), p(r1, i, d)], [[i, 0], [i + 1, 0], [i + 1, 1], [i, 1]]); face(m, [p(r1, i, d), p(r1, i + 1, d), p(r1, i + 1, 0), p(r1, i, 0)]); face(m, [p(r0, i, 0), p(r0, i + 1, 0), p(r0, i + 1, d), p(r0, i, d)]); }
  };
  /* Floor levels: the window sills of floors 6 to 17, then the sills and heads of 18 to 21. */
  const SILLS = Array.from({ length: 12 }, (_, i) => 21.85 + i * 3.63), WH = 2.35, UPPER = [[66, 68.1], [70.2, 72], [72.95, 75.1], [76.4, 78.45]];
  const LEDGE = 5.2, SPRING = 15.85, HEAD = 80.55;
  /*
   * One front. piers holds the centers of the six inner piers, from the left end; each bay between them has two windows and a slim post.
   * lead and tail lengthen the ledges at the ends that turn the corner. cap bounds the plain brick parapet.
   */
  const front = (F, piers, lead, tail, cap) => {
    const P = 0.85, POST = 0.34, L = F.L, edges = [0, ...piers, L], bays = [], solid = [];
    for (let i = 0; i < 7; i++) bays.push([i ? edges[i] + P : FIRST(F, 0), i < 6 ? edges[i + 1] - P : L - FIRST(F, 1)]);
    for (let i = 0; i <= 7; i++) solid.push([i ? bays[i - 1][1] : 0, i < 7 ? bays[i][0] : L]);
    /* A ledge the whole length, standing d out; it runs past an end that turns the corner. */
    const run = (m, y0, y1, d, p, faces = "ftb") => { const a = -lead * d, b = L + tail * d; p ? strip(F, m, a, b, y0, y1, d, p, faces + "lr") : box(F, m, a, b, y0, y1, 0, d, faces + "lr"); };
    const ends = (i) => [i === 0 ? lead : 0, i === 7 ? tail : 0];
    /* A box on pier i that also wraps the corner. */
    const wrap = (m, i, y0, y1, d, grow = 0, faces = "flrtb") => { const [a, b] = solid[i], [p, q] = ends(i); box(F, m, a - (i ? grow : p ? d : -0.02), b + (i < 7 ? grow : q ? d : -0.02), y0, y1, 0, d, faces, m === "carved" ? span(m, a, b, y0, y1) : undefined); };

    /* Ground floor: marble with wide shopfronts over a black plinth, then a dentil band and a ledge. */
    wall(F, "marble", 0, L, 0, 4.3, 0, bays.map(([a, b]) => [a, b, 0, 3.85, 0.5, true]), "plinth");
    bays.forEach(([a, b], i) => { shopfront(F, a, b, 0.45, 3.85, -0.5); box(F, "plinth", a, b, 0, 0.45, -0.5, -0.4, "ft"); if (i % 3 === 1) { const c = (a + b) / 2; box(F, "iron", c - 1, c + 1, 0, 2.75, -0.5, -0.36, "flrt"); for (const q of [-0.92, 0.04]) rect(F, "sash", c + q, c + q + 0.88, 0.12, 2.6, -0.35, [[0.02, 0], [0.23, 0], [0.23, 0.45], [0.02, 0.45]]); } });
    solid.forEach((_, i) => wrap("plinth", i, 0, 0.42, 0.05, -0.02, "flrt"));
    run("dentil", 4.3, 4.8, 0.16, 0.42); run("trim", 4.8, 5.02, 0.3); run("trim", 5.02, LEDGE, 0.42);

    /* Floors 2 to 4: tall piers, dark windows, arched panels and a pair of round arches in each bay. */
    solid.forEach(([a, b], i) => { rect(F, "base", a, b, LEDGE, 15.05, 0); wrap("trim", i, LEDGE, 5.85, 0.13, -0.03); wrap("trim", i, 6.05, 6.17, 0.11, -0.03); wrap("carved", i, 15.05, 15.5, 0.12, 0.05); wrap("trim", i, 15.5, 15.64, 0.2, 0.1); });
    bays.forEach(([a, b]) => {
      const c = (a + b) / 2, D = 0.55, r = (b - a) / 4 - POST / 2, cs = [a + r, b - r], top = SPRING + r, K = 17.2;
      jambs(F, "sunk", a, b, LEDGE, SPRING, D, "lrs"); box(F, "base", c - POST, c + POST, LEDGE, 15.05, -D, 0, "flr"); box(F, "trim", c - POST - 0.05, c + POST + 0.05, LEDGE, 5.85, -D, 0.07, "flrt"); box(F, "carved", c - POST - 0.05, c + POST + 0.05, 15.05, 15.5, -D, 0.07, "flrb"); box(F, "trim", c - POST - 0.1, c + POST + 0.1, 15.5, 15.64, -D, 0.13, "flrtb"); box(F, "base", c - POST, c + POST, 15.64, SPRING, -D, 0, "flr");
      for (const e of cs) {
        const [p, q] = [e - r, e + r]; glass(F, "sash", p, q, LEDGE, 7.95, -D, ++pick); rect(F, "iron", p, q, 7.95, 9.16, -D); box(F, "trim", p, q, 9.06, 9.2, -D, -0.12, "fb"); strip(F, "arcade", p, q, 9.2, 10.08, -0.16, 1.7, "fb", -D); box(F, "trim", p, q, 10.08, 10.24, -D, -0.08, "ftb");
        glass(F, "sash", p, q, 10.24, 12.46, -D, ++pick); box(F, "trim", p, q, 12.46, 12.98, -D, -0.2, "fb"); strip(F, "arcade", p, q, 12.98, 13.74, -0.16, 1.7, "fb", -D); box(F, "trim", p, q, 13.74, 13.9, -D, -0.08, "ftb");
        /* The round-headed window: the glass, the wall round it, its curved underside and two rings. */
        const arc = Array.from({ length: ARC + 1 }, (_, i) => { const t = Math.PI * (1 - i / ARC); return [e + r * Math.cos(t), SPRING + r * Math.sin(t)]; }), g = Math.floor(hash(++pick) * 4) / 4;
        const pts = [[p, 13.9], [q, 13.9], ...arc.slice().reverse()]; face("sash", pts.map(([s, y]) => F.at(s, y, -D)), pts.map(([s, y]) => [g + (s - p) / (q - p) / 4, (y - 13.9) / (top - 13.9)]));
        for (let i = 0; i < ARC; i++) { const A = arc[i], B = arc[i + 1], [tw, th] = TILE.carved; face("carved", [F.at(...A), F.at(...B), F.at(B[0], K), F.at(A[0], K)], [[A[0] / tw, A[1] / th], [B[0] / tw, B[1] / th], [B[0] / tw, K / th], [A[0] / tw, K / th]]); face("sunk", [F.at(...A, -D), F.at(...B, -D), F.at(...B, 0), F.at(...A, 0)]); }
        hoop(F, "trim", e, SPRING, r + 0.02, r + 0.16, 0.07); hoop(F, "rope", e, SPRING, r + 0.16, r + 0.32, 0.12);
      }
      rect(F, "carved", c - POST, c + POST, SPRING, K, 0); box(F, "trim", a, b, K, K + 0.14, -0.4, 0.14, "ftblr"); rect(F, "carved", a, b, K + 0.14, 17.8, 0.02); box(F, "trim", a, b, 17.8, 17.95, -0.4, 0.16, "ftblr");
      /* Floor 5: two windows and a short round column with a capital. */
      jambs(F, "sunk", a, b, 17.95, 20.4, 0.4, "lrh"); for (const e of cs) glass(F, "sash", e - r, e + r, 17.95, 19.95, -0.4, ++pick); rect(F, "sunk", a, b, 19.95, 20.4, -0.4); box(F, "sunk", c - POST, c + POST, 17.95, 20.4, -0.4, -0.2, "flr"); column(F, "trim", c, -0.12, 0.26, 17.95, 20.05); box(F, "carved", c - 0.36, c + 0.36, 20.05, 20.4, -0.3, 0.1, "flrb");
    });
    /* Carved piers through floors 4 and 5, their caps, and the carved belt with a ledge that steps out over each pier. */
    solid.forEach(([a, b], i) => { rect(F, "base", a, b, 15.05, 20.4, 0); const m = (b - a) * 0.24; box(F, "carved", a + m, b - m, 15.75, 19.9, 0, 0.07, "flrt", [[0, 0], [1, 0], [1, 5], [0, 5]]); for (const q of [a + m / 2, b - m / 2]) box(F, "trim", q - 0.07, q + 0.07, 15.64, 19.95, 0, 0.1, "flr"); wrap("trim", i, 19.95, 20.4, 0.16, 0.04); });
    rect(F, "carved", 0, L, 20.4, 21.5, 0); run("trim", 20.4, 20.55, 0.18); run("trim", 21.35, 21.6, 0.24); solid.forEach((_, i) => { wrap("trim", i, 20.55, 21.35, 0.12, 0.04); wrap("trim", i, 21.3, 21.62, 0.36, 0.08); });

    /* Floors 6 to 17, then 18, then 19 to 21: each window sits in a tall slot between ribbed piers. */
    const slots = [[21.5, 65.45], [65.9, 69.65], [70.05, HEAD]], CUT = 0.4;
    for (const [k, [lo, hi]] of slots.entries()) {
      const rows = k === 0 ? SILLS.map((y) => [y, y + WH]) : k === 1 ? [UPPER[0]] : UPPER.slice(1);
      solid.forEach(([a, b]) => rect(F, "brick", a, b, lo, hi, 0));
      bays.forEach(([a, b]) => {
        const c = (a + b) / 2; jambs(F, "sunk", a, b, lo, hi, CUT, "lrh"); rect(F, "brick", c - POST, c + POST, lo, hi, -0.06); for (const g of [-1, 1]) face("sunk", (g < 0 ? [-CUT, -0.06] : [-0.06, -CUT]).flatMap((d, i) => i ? [F.at(c + g * POST, lo, d), F.at(c + g * POST, hi, d)] : [F.at(c + g * POST, hi, d), F.at(c + g * POST, lo, d)]));
        for (const [p, q] of [[a, c - POST], [c + POST, b]]) {
          let y = lo; for (const [s, h] of [...rows, [hi, hi]]) { if (s > y) { box(F, "spandrel", p, q, y, s, -CUT, -0.24, "ftb"); } if (h > s) { glass(F, "sash", p, q, s, h, -CUT, ++pick); box(F, "trim", p, q, s, s + 0.1, -CUT, -0.1, "ftb"); } y = h; }
        }
        /* Rounded ribs on the post and beside the piers. */
        box(F, "rib", c - 0.09, c + 0.09, lo, hi, -0.06, 0.05, "flr"); for (const q of [a - 0.1, b + 0.1]) box(F, "rib", q - 0.09, q + 0.09, lo, hi, 0, 0.08, "flr");
        /* A ribbed shell over each top window. */
        if (k === 2) for (const [p, q] of [[a, c - POST], [c + POST, b]]) { const e = (p + q) / 2, rx = (q - p) / 2 - 0.03, ry = 1.42, n = 12, y0 = 78.62, z = Array.from({ length: n + 1 }, (_, i) => { const t = Math.PI * i / n; return [Math.cos(t), Math.sin(t)]; }); face("shell", z.map(([x, y]) => F.at(e + rx * x, y0 + ry * y, -0.02)), z.map(([x, y]) => [(x + 1) / 2, y])); for (let i = 0; i < n; i++) { const A = z[i], B = z[i + 1]; face("trim", [F.at(e + rx * A[0], y0 + ry * A[1], -0.16), F.at(e + rx * B[0], y0 + ry * B[1], -0.16), F.at(e + rx * B[0], y0 + ry * B[1], -0.02), F.at(e + rx * A[0], y0 + ry * A[1], -0.02)]); } }
      });
    }
    /* The two ledges round floor 18, the lower one on brackets under each pier, with carved panels between. */
    run("trim", 65.45, 65.65, 0.14); run("shade", 65.65, 65.9, 0.24); run("trim", 69.65, 69.85, 0.2); run("shade", 69.85, 70.05, 0.32);
    solid.forEach(([a, b], i) => {
      const c = (a + b) / 2, w = Math.min(0.55, (b - a) * 0.36); wrap("trim", i, 65.5, 65.95, 0.4, 0.05); wrap("trim", i, 69.6, 70.12, 0.5, 0.05);
      box(F, "trim", c - w, c + w, 64.95, 65.5, 0, 0.32); box(F, "shade", c - w * 0.65, c + w * 0.65, 64.5, 64.95, 0, 0.2); box(F, "carved", c - w, c + w, 65.95, 69.6, 0, 0.16, "flr", [[0, 0], [1, 0], [1, 4], [0, 4]]);
      /* Grooved piers up the top three floors, with a small cap. */
      const n = Math.max(3, Math.round((b - a) / 0.42)), s = (b - a) / n; for (let j = 0; j < n; j++) box(F, "rib", a + s * (j + 0.2), a + s * (j + 0.8), 70.12, HEAD - 0.12, 0, 0.17, "flr"); wrap("trim", i, HEAD - 0.12, HEAD + 0.14, 0.22, 0.03);
    });
    /* The plain brick parapet where the cornice was; past it, the pier tops stand against the tower. */
    const [c0, c1] = cap; box(F, "parapet", c0 - (c0 === 0 ? lead * 0.12 : 0), c1 + (c1 === L ? tail * 0.12 : 0), HEAD, TOP, 0, 0.12, "flrb"); if (c0 > 0) { rect(F, "brick", 0, c0, HEAD, TOP, 0); solid.forEach(([a, b]) => { if (b < c0) box(F, "trim", a + 0.05, b - 0.05, HEAD + 0.14, TOP - 0.1, 0, 0.2, "flrt"); }); }
  };
  const west = seg([W, N], [W, S]), north = seg([E, N], [W, N]);
  /* The width of the pier at each end of a front: the Madison side of the corner is the wide one. */
  const FIRST = (F, end) => F === north ? (end ? 2.1 : 1.1) : (end ? 1.36 : 1.2);
  const TW = 5.3;                                                  // where the tower's front begins
  front(west, [0, 1, 2, 3, 4, 5].map((k) => 6.11 + 5.82 * k), 1, 0, [0, west.L]);
  front(north, [5, 4, 3, 2, 1, 0].map((k) => E - W - 7.05 - 5.91 * k), 0, 1, [E - TW, north.L]);
  /* The twisted columns at the corner, up the base and again at the top. */
  for (const [y0, y1] of [[6.2, 15], [15.7, 20.4], [70.15, HEAD - 0.15]]) { const n = 10, r = 0.17, p = (i) => [W - 0.02 + r * Math.cos(i / n * 2 * Math.PI), N - 0.02 - r * Math.sin(i / n * 2 * Math.PI)]; for (let i = 0; i < n; i++) { const F = seg(p(i), p(i + 1)); rect(F, "rope", 0, F.L, y0, y1, 0, [[y0 * 2.2, i / n], [y0 * 2.2, (i + 1) / n], [y1 * 2.2, (i + 1) / n], [y1 * 2.2, i / n]]); } }

  /* ---------- the tower ---------- */
  /* Window rows, 3.42 m apart, by the middle of the window; the last is the row of round windows. */
  const ROW = (i) => 83.95 + 3.42 * i;
  /*
   * One side of a tower stage from y0 to y1: a window wall with a recessed column at each center in cs, and between the columns broad piers standing
   * out by out, up to their own pale sloped tops at py. ends says which end piers wrap a corner.
   */
  const stage = (F, cs, y0, y1, out, py, round, ends = [0, 0]) => {
    const w = 0.66, cut = 0.22, rows = []; for (let i = -24; i < 14; i++) { const y = ROW(i); if (i < 13 && y - 0.95 > y0 + 0.05 && y + 0.95 < y1 - 0.05) rows.push(y); }
    let s = 0; for (const c of [...cs, null]) {
      const e = c === null ? F.L : c - w; if (e > s + 0.01) {
        rect(F, "tower", s, e, y0, y1, 0);
        if (py > y0) { const a = s ? s + 0.14 : -out * ends[0], b = c === null ? F.L + out * ends[1] : e - 0.14; box(F, "tower", a, b, y0, py - 0.5, 0, out, "flr"); const q = F.at; face("pale", [q(a, py - 0.5, out), q(b, py - 0.5, out), q(b, py, 0), q(a, py, 0)]); face("pale", [q(a, py - 0.5, 0), q(a, py - 0.5, out), q(a, py, 0)]); face("pale", [q(b, py - 0.5, out), q(b, py - 0.5, 0), q(b, py, 0)]); if (b - a > 1) for (const x of [a + 0.22, b - 0.22]) box(F, "towerRib", x - 0.08, x + 0.08, y0, py - 0.6, out, out + 0.07, "flrt"); }
        if (y1 > Math.max(y0, py) + 1 && s && c !== null) for (const x of [(s + e) / 2 - 0.22, (s + e) / 2 + 0.22]) box(F, "towerRib", x - 0.09, x + 0.09, Math.max(y0, py), y1 - 0.4, 0, 0.14, "flrt");
      }
      if (c === null) break; s = c + w;
      jambs(F, "towerSunk", c - w, c + w, y0, y1, cut, "lrh"); let y = y0; for (const m of [...rows, null]) { const lo = m === null ? y1 : m - 0.95; if (lo > y) rect(F, "towerSunk", c - w, c + w, y, lo, -cut); if (m === null) break; glass(F, "sash", c - w, c + w, m - 0.95, m + 0.95, -cut, ++pick); box(F, "towerRib", c - w, c + w, m - 1.07, m - 0.95, -cut, 0.03, "ftb"); y = m + 0.95; }
      if (round) { boss(F, "pale", c, ROW(13), 0.55, 0.55, -cut, 0.05, 16); boss(F, "coping", c, ROW(13), 0.38, 0.38, 0.05, 0.08, 16); }
      if (py > y0) rect(F, "bars", c - w, c + w, py - 0.75, py - 0.1, -cut + 0.06);
    }
  };
  /* Even columns on a side of length L, the outer ones off from the middle by the given steps. */
  const mid = (F, steps) => steps.map((q) => F.L / 2 + q);
  const WC = [-18, -14.9, -11.75, -8.55, -5.4], NC = [-3.8, -1.3, 1.3, 3.8];
  /* A stage with its north, west and east sides; south is plain. Bounds u0 to u1 and v0 to v1. */
  const ring4 = (u0, u1, v0, v1, y0, y1, out, py, round, cols = WC) => {
    const [Nf, Wf, Sf, Ef] = sides(u0, u1, v0, v1); stage(Nf, mid(Nf, NC), y0, y1, out, py, round, [1, 1]); stage(Wf, cols.map((v) => v - v0), y0, y1, out, py, round, [1, 0]); stage(Ef, cols.map((v) => v1 - v).reverse(), y0, y1, out, py, round, [0, 1]); rect(Sf, "tower", 0, Sf.L, y0, y1);
  };
  const band2 = (u0, u1, v0, v1, y0, y1, d, m, p) => { for (const F of sides(u0, u1, v0, v1)) { box(F, m, -d, F.L + d, y0, y1, 0, d, "ftb", p && [[0, 0], [F.L / p, 0], [F.L / p, 1], [0, 1]]); } };
  /* The shaft to 120.6, with broad piers to 110.9; the next stage to 130.8, with piers to 124; then the grooved top. */
  const T1 = [7, 17.3, -19.95, -2.86], T2 = [7.6, 16.75, -19.4, -3], CORE = [8.5, 16.1, -15.8, -3.3];
  ring4(...T1, ROOF - 0.1, 120.6, 0.58, 110.9); band2(...T1, 119.6, 120.3, 0.16, "bars", 1.6); band2(...T1, 120.27, 120.65, 0.28, "towerRib");
  ring4(...T2, 120.6, 130.4, 0.5, 124, true); band2(...T2, 130.35, 130.85, 0.24, "towerRib");
  /* The ledge between the two stages. */
  flat("gravel", T1[0], T1[1], T1[2], T2[2], 120.62); flat("gravel", T1[0], T2[0], T2[2], T1[3], 120.62); flat("gravel", T2[1], T1[1], T2[2], T1[3], 120.62);
  /* A parapet round a roof: a low wall t thick from the deck to y1, just outside the given bounds. */
  const curb = (u0, u1, v0, v1, deck, y1, m = "coping", t = 0.3, o = 0.05) => { u0 -= o; u1 += o; v0 -= o; v1 += o; for (const [a, b, c, d] of [[u0, u1, v0, v0 + t], [u0, u1, v1 - t, v1], [u0, u0 + t, v0 + t, v1 - t], [u1 - t, u1, v0 + t, v1 - t]]) block(m, a, b, c, d, deck, y1); };
  flat("gravel", T2[0] + 0.3, T2[1] - 0.3, T2[2] + 0.3, T2[3], 130.4); for (const [a, b, c, d] of [[T2[0], T2[1], T2[2], T2[2] + 0.3], [T2[0], T2[0] + 0.3, T2[2] + 0.3, T2[3]], [T2[1] - 0.3, T2[1], T2[2] + 0.3, T2[3]]]) block("pale", a, b, c, d, 130.4, 131);
  /* The grooved top: close ribs with pointed tips, and two small windows on the west side. */
  for (const F of sides(...CORE)) {
    rect(F, "towerSunk", 0, F.L, 130.4, 135.3); const n = Math.round(F.L / 1.27), s = F.L / n; for (let i = 0; i <= n; i++) { const c = i * s; box(F, "towerRib", c - 0.26, c + 0.26, 130.4, 135.35, 0, 0.26, "flr"); box(F, "tower", c - 0.2, c + 0.2, 135.35, 135.95, -0.25, 0.3); face("pale", [F.at(c - 0.34, 135.4, 0.3), F.at(c + 0.34, 135.4, 0.3), F.at(c + 0.34, 135.4, -0.3), F.at(c - 0.34, 135.4, -0.3)]); }
    if (F.L > 10) for (const i of [4, 5]) rect(F, "sash", i * s + 0.32, (i + 1) * s - 0.32, 131.9, 133.6, 0.05, [[0.02, 0], [0.24, 0], [0.24, 1], [0.02, 1]]); box(F, "towerRib", 0, F.L, 134.75, 135.1, 0, 0.16, "ftb");
  }
  curb(CORE[0], CORE[1], CORE[2], CORE[3], 134.4, 135.35, "tower", 0.35); flat("gravel", CORE[0] + 0.35, CORE[1] - 0.35, CORE[2] + 0.35, CORE[3] - 0.35, 134.4);
  /* The machine room in the middle, with a white roof and small fittings. */
  for (const F of sides(10.4, 14.4, -13.1, -4.6)) rect(F, "tower", 0, F.L, 134.4, 137.9); flat("roof", 10.4, 14.4, -13.1, -4.6, 137.9); curb(10.4, 14.4, -13.1, -4.6, 137.9, 138.15, "house", 0.2);
  for (const [u, v] of [[12.4, -9.9], [13.3, -9.2], [11.6, -6.6]]) drum("metal", u, v, 0.28, 137.9, 138.4, 10); block("unit", 11.2, 13.6, -8.4, -7.6, 137.9, 138.3);

  /* The lower wings of the shaft: a broad one over the old roof to the west and one to the east, both to about 100 m. */
  const wing = (u0, u1, v0, v1, F, cs) => { stage(F, cs, ROOF - 0.1, 100.6, 0.55, 100.6); flat("gravel", u0, u1, v0, v1, 100.6); };
  { const u = 5.3, a = -16.5, b = BACK - 0.06, F = seg([u, a], [u, b]); wing(u, T1[0], a, b, F, WC.slice(1).map((v) => v - a)); rect(seg([T1[0], a], [u, a]), "tower", 0, T1[0] - u, ROOF - 0.1, 100.6); }
  { const u = 19.3, a = -16.5, b = 0.9, F = seg([u, b], [u, a]), cs = [...WC.slice(1), -1.2].map((v) => b - v).sort((x, y) => x - y); wing(T1[1], u, a, b, F, cs); rect(seg([u, a], [T1[1], a]), "tower", 0, u - T1[1], ROOF - 0.1, 100.6); rect(seg([T1[1], b], [u, b]), "tower", 0, u - T1[1], ROOF - 0.1, 100.6); }

  /* The two narrower parts that step down to the south, 130.6 and 127.6 m, rising from the ground on the court side. */
  const SW = 10.05, V1 = 0.9, V2 = SOUTH, SE = 15;
  /* West sides: one column of windows each, between broad piers that reach the outline. */
  { const F = seg([SW, BACK], [SW, V1]), G = seg([SW, V1], [SW, V2]); stage(F, [-1 - BACK], LOW, 130.6, 0.0, 0, true); stage(G, [3 - V1], LOW, 127.6, 0, 0); for (const [H, c, t] of [[F, -1 - BACK, 110.9], [G, 3 - V1, 107.5]]) { for (const [a, b] of [[0, c - 0.85], [c + 0.85, H.L]]) { box(H, "tower", a, b, 0, t, 0, SW - NOTCH, "flr"); const q = H.at, d = SW - NOTCH; face("pale", [q(a, t, d), q(b, t, d), q(b, t + 0.6, 0), q(a, t + 0.6, 0)]); } rect(H, "court", c - 0.85, c + 0.85, 0, LOW, 0.02); } }
  /* South and east sides. */
  { const F = seg([SW, V2], [SE, V2]); rect(F, "court", 0, F.L, 0, LOW); stage(F, mid(F, [-1.15, 1.15]), LOW, 127.6, 0, 0); rect(seg([NOTCH, V2], [SW, V2]), "tower", 0, SW - NOTCH, 0, 107.5); const G = seg([SE, V2], [SE, V1]); stage(G, [G.L / 2], LOW, 127.6, 0, 0); const H = seg([SE, V1], [T1[1], V1]); stage(H, [H.L / 2], 99.6, 130.6, 0, 0); rect(H, "tower", 0, H.L, LOW, 99.6); const J = seg([T1[1], V1], [T1[1], T1[3]]); stage(J, [J.L / 2], 99.6, 130.6, 0, 0, true); }
  rect(seg([SW, V1], [SE, V1]), "tower", 0, SE - SW, 127, 130.6);
  flat("gravel", SW, T1[1], T2[3], V1, 130); curb(SW, T1[1], T2[3] + 0.02, V1, 130, 130.65, "pale"); flat("gravel", SW, SE, V1, V2, 127); curb(SW, SE, V1 + 0.02, V2, 127, 127.65, "pale");
  for (const [u, v, y] of [[12.6, -0.9, 130], [14.2, -0.9, 130], [11.9, 3.2, 127], [13.4, 3.2, 127]]) { block("house", u - 0.4, u + 0.4, v - 0.4, v + 0.4, y, y + 0.35); }

  /* ---------- the other walls ---------- */
  /* Buff brick with evenly spaced windows from floor y0 up. */
  const BACKS = [[6, 2], [10.2, 2], [14.2, 2], [17.9, 1.9], ...SILLS.map((y) => [y, 2]), [66, 1.9], [70, 1.9], [73.1, 1.9], [76.6, 1.9]];
  const back = (a, b, y0, top, blank) => {
    const F = seg(a, b), n = blank ? 0 : Math.floor((F.L - 0.9) / 3), rows = BACKS.filter((f) => f[0] > y0 + 0.5 && f[0] + f[1] < top - 0.3); if (!n) { rect(F, "court", 0, F.L, y0, top); return; }
    const cs = Array.from({ length: n }, (_, i) => F.L / 2 + (i - (n - 1) / 2) * 3);
    rows.forEach(([y, h], i) => { wall(F, "court", 0, F.L, i ? y - 0.4 : y0, i + 1 < rows.length ? rows[i + 1][0] - 0.4 : top, 0, cs.map((c) => [c - 0.65, c + 0.65, y, y + h, 0.2]), "reveal"); for (const c of cs) { glass(F, "sash", c - 0.65, c + 0.65, y, y + h, -0.2, ++pick); box(F, "sill", c - 0.73, c + 0.73, y - 0.14, y - 0.01, 0, 0.07); } });
  };
  /* The north wing's court wall (it carries on up as the tower's west wing), the west wing's court wall, and the party walls. */
  back([WING, BACK], [5.3, BACK], 0, 85.7); back([5.3, BACK], [SW, BACK], 0, ROOF - 0.1); rect(seg([5.3, BACK], [T1[0], BACK]), "tower", 0, T1[0] - 5.3, ROOF - 0.1, 100.6); rect(seg([T1[0], BACK], [SW, BACK]), "tower", 0, SW - T1[0], ROOF - 0.1, 120.6);
  back([WING, S], [WING, BACK], 0, RAISED); back([W, S], [WING, S], 0, ROOF, true); back([E, V1 + 0.9], [E, N], 0, TOP, true); back([SE, SOUTH], [E, SOUTH], 0, LOW + 0.4); back([E, SOUTH], [E, V1 + 0.9], 0, LOW + 0.4, true); back([SE, V1 + 0.9], [E, V1 + 0.9], LOW, TOP);
  /* ---------- the roofs ---------- */
  const t = 0.4; flat("gravel", SE, E, V1 + 0.9, SOUTH, LOW); 
  /* The main white roof, its parapets, and the narrow roofs beside the tower. */
  flat("roof", W + t, 5.3, N + t, BACK, ROOF); flat("roof", W + t, WING, BACK, S, ROOF); flat("roof", 5.3, T1[0], N + t, -16.5, ROOF);
  for (const [a, b, c, d] of [[W - 0.16, W + t, N - 0.16, S], [W + t, TW, N - 0.16, N + t], [W + t, -14.7, S - 0.3, S]]) block("coping", a, b, c, d, TOP, TOP + 0.08);
  rect(seg([W + t, S], [W + t, N + t]), "parapet", 0, S - N - t, ROOF, TOP); rect(seg([W + t, N + t], [TW, N + t]), "parapet", 0, TW - W - t, ROOF, TOP); rect(seg([-14.7, S - 0.3], [W + t, S - 0.3]), "parapet", 0, -14.7 - W - t, ROOF, TOP); rect(seg([W, S], [-14.7, S]), "court", 0, -14.7 - W, ROOF, TOP);
  /* Behind the front, over the tower's foot and the strip to its east. */
  flat("gravel", TW, E, N, T1[2], TOP - 0.02); flat("gravel", T1[1], E, T1[2], V1 + 0.9, TOP - 0.02); flat("gravel", SE, T1[1], V1, V1 + 0.9, TOP - 0.02); rect(seg([TW, T1[2]], [TW, N]), "parapet", 0, T1[2] - N, ROOF, TOP - 0.02); rect(seg([TW, T1[2]], [T1[0], T1[2]]), "parapet", 0, T1[0] - TW, ROOF, TOP - 0.02);
  curb(20.2, E, -16.3, V1 + 0.9, TOP - 0.02, TOP + 0.35, "coping", 0.25);

  /* The raised roof on the west wing: equipment behind a low wall, with planted strips. */
  const RW = -14.4, RN = -0.4; for (const F of [seg([RW, RN], [RW, S]), seg([WING, RN], [RW, RN])]) rect(F, "house", 0, F.L, ROOF, RAISED + 0.3); rect(seg([RW, S], [WING, S]), "court", 0, WING - RW, ROOF, RAISED + 0.3); rect(seg([WING, S], [WING, RN]), "court", 0, S - RN, RAISED, RAISED + 0.3); flat("roof", RW, WING, RN, S, RAISED); curb(RW, WING, RN, S, RAISED, RAISED + 0.4, "coping", 0.3);
  const plant = (u0, u1, v0, v1, y) => { block("metal", u0, u1, v0, v1, y, y + 0.12, "green"); };
  plant(-13.8, -12.8, 0.3, 11, RAISED); plant(-12.8, -9.6, 7.6, 8.6, RAISED); plant(-13.7, -9.4, 17.4, 19.9, RAISED); plant(-10.4, -9.4, 14.8, 17.4, RAISED);
  /* The ribbed white housing, and the long slanting duct with its round fan. */
  block("house", -11.9, -8.8, 1.2, 7, RAISED, 89.25, "roof"); for (let i = 0; i < 4; i++) block("coping", -11.85, -8.85, 2.3 + i * 1.2, 2.45 + i * 1.2, 89.25, 89.33);
  { const A = [-4.95, 7.9], B = [-11.7, 14.9], y = 88.5, r = 1.15, n = 16, dx = B[0] - A[0], dz = B[1] - A[1], l = Math.hypot(dx, dz), px = -dz / l, pz = dx / l, q = (P, i) => { const a = i / n * 2 * Math.PI; return [P[0] + px * r * Math.cos(a), y + r * Math.sin(a), P[1] + pz * r * Math.cos(a)]; };
    for (let i = 0; i < n; i++) face("unit", [q(A, i), q(A, i + 1), q(B, i + 1), q(B, i)]); face("metal", Array.from({ length: n }, (_, i) => q(A, n - i))); face("metal", Array.from({ length: n }, (_, i) => q(B, i)));
    drum("unit", -11.95, 15.15, 1.25, RAISED, 90.3, 18, "iron"); block("metal", -6.5, -5.8, 8.9, 9.6, RAISED, 87.42); block("metal", -9.6, -8.9, 12.1, 12.8, RAISED, 87.42); }
  /* Cooling units: a box on feet with round fans. */
  const unit = (u0, u1, v0, v1, y, h, fans = 1) => { block("metal", u0 + 0.1, u1 - 0.1, v0 + 0.1, v1 - 0.1, y, y + 0.25); block("unit", u0, u1, v0, v1, y + 0.25, y + h); const long = u1 - u0 > v1 - v0, r = Math.min(u1 - u0, v1 - v0) * 0.34; for (let i = 0; i < fans; i++) { const k = (i + 0.5) / fans; drum("iron", long ? u0 + (u1 - u0) * k : (u0 + u1) / 2, long ? (v0 + v1) / 2 : v0 + (v1 - v0) * k, r, y + h, y + h + 0.1, 12); } };
  unit(-8.2, -6.4, 0.6, 2.4, RAISED, 1.3); unit(-8.1, -6.9, 3.2, 6.4, RAISED, 1.2, 2); unit(-6.4, -5.2, 3.2, 5.4, RAISED, 1.5, 2); unit(-7, -5.2, 11.6, 15.6, RAISED, 1.6, 3); unit(-11.4, -9.9, 16.1, 17.1, RAISED, 1); block("metal", -8.4, -5.1, 17, 17.6, RAISED, 88.1); unit(-7.2, -5.2, 18.3, 19.9, RAISED, 1.1);
  /* The planted roof on the north wing, and the L of white equipment rooms round it. */
  plant(-13.2, -11.8, -12.2, -2.9, ROOF); plant(-7, 4.9, -12.2, -5.5, ROOF); plant(-11.8, -7, -12.2, -10.7, ROOF);
  const room = (u0, u1, v0, v1, y) => { for (const F of sides(u0, u1, v0, v1)) rect(F, "house", 0, F.L, ROOF, y); flat("roof", u0, u1, v0, v1, y - 0.1); curb(u0, u1, v0, v1, y - 0.1, y + 0.12, "coping", 0.2); };
  room(-11, -7.1, -10.6, -5.32, 85.6); for (const F of [seg([5.25, -5.3], [-11, -5.3]), seg([-11, -5.3], [-11, BACK])]) rect(F, "house", 0, F.L, ROOF, 85.6); rect(seg([-11, BACK], [WING, BACK]), "house", 0, WING + 11, ROOF, 85.7); flat("roof", -11, 5.25, -5.3, BACK, 85.5); block("coping", -11.09, 5.25, BACK - 0.25, BACK + 0.05, 85.45, 85.75);
  unit(-9.9, -8.2, -10, -8.6, 85.5, 0.9); unit(-9.6, -8.1, -8.2, -6.9, 85.5, 0.8); unit(-10.6, -9.6, -6.6, -5.6, 85.5, 0.8); unit(-8.8, -7.6, -6.7, -5.6, 85.5, 0.8);
  /* Small curbs and vents on the white roof. */
  block("house", -15.4, -13.9, -16.4, -14.9, ROOF, 82.9); block("house", -6.2, -3.2, -14.2, -13.5, ROOF, 83.2); block("house", -20.1, -19.2, -7.7, -7.3, ROOF, 82.3); for (const [u, v] of [[-18.7, 3.4], [-2.2, -18], [-11.3, -17.2], [-18.4, 14], [-17.8, -3.4]]) drum("metal", u, v, 0.28, ROOF, ROOF + 0.6, 10);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "11 South LaSalle Street, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_11_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
