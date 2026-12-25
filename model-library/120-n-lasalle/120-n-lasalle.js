/*
 * 120 North LaSalle, 120 N LaSalle St, Chicago, on the west side of LaSalle between Washington and Randolph, as it stands today. Exterior only.
 * An office tower by Murphy/Jahn (Helmut Jahn), finished in 1991 or 1992 depending on the source, with 38 to 40 floors; published height 501 ft (153 m).
 *
 * LaSalle (east) is the street front. The north wall faces a narrow alley (Court Place), the west end looks over the tower's own low annex toward Wells, and the
 * south wall faces a gap behind Washington's buildings. Only the southeast part touches a neighbor: a party wall with 100 N LaSalle, blank to its roof.
 *
 * Measured: outline and center (OpenStreetMap way 147013357); roof levels (2022 LiDAR, checked against the published 153 m); roof layout (2025 aerial).
 * Scaled from two 2015 photos with fitted cameras (private/fit.py, private/west.py): floors of 3.9 m, the glass bays, the open frames, the base; about 0.5 m
 * sideways and 1 m up. The roof frame's look comes from a 2011 photo.
 * Assumed: the louvers past the two bays the photo shows, walls hidden in the gaps, the entrance's depth and doors, roof units, light aging.
 * The entrance mosaic is a copyrighted artwork, so it is only an abstract panel of its colors. Left out: signs, lettering, lamps.
 * Not included: the annex to the west (way 1175442363). Sources and licenses: 120-n-lasalle.md. 22,830 triangles, 18 materials.
 * Replaces OpenStreetMap way 147013357.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east and v south from the center,
 * and the whole model is turned half a degree to match the outline.
 */
export const NORTH_LASALLE_120_CENTRE = [-87.6329637, 41.8837108];
export const NORTH_LASALLE_120_BBOX = [-87.633347, 41.883591, -87.632580, 41.883835];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6333018, 41.8838225], [-87.6333023, 41.8837914], [-87.6332993, 41.8836588], [-87.6329564, 41.8836628], [-87.6329559, 41.8835952], [-87.6328248, 41.8835958], [-87.6326251, 41.8835967], [-87.6326252, 41.8836178], [-87.6326254, 41.8836345], [-87.6326256, 41.8836574], [-87.6326269, 41.8838264]];
/* The turn that lines the walls up with the outline, in radians. */
const TURN = 0.0079;
/* The main block: its street and rear planes, north wall and south wall. The core along the south side starts at CORE and ends at the party wall. */
const E = 28, N = -12.6, S = 5.35, CORE = 0.6, PARTY = 12.85;
/* Floor f starts at level(f); every floor is a stone band 1.5 m high with a window above it. */
const FLOOR = 3.9, level = (f) => 21.7 + FLOOR * f, SILL = 1.5, TOP = level(29);
/* The curved glass bay in plan: an arc from the north end, flush with the wall, to the south end, 3.4 m out. */
const BN = -10.1, BS = 4.4, OUT = 3.4, BR = ((BS - BN) ** 2 + OUT ** 2) / (2 * OUT), bay = (v) => E + OUT - BR + Math.sqrt(BR * BR - (v - BS) ** 2);
/* The curved roof frame, north to south: an arc that climbs 11 m from the top of the north wall. */
const RR = 20.06, RC = [5.3, TOP + 11 - RR], arc = (v) => RC[1] + Math.sqrt(Math.max(0, RR * RR - (v - RC[0]) ** 2));
/* The core's top in section, north to south: a thin high wall, then a roof that rounds over to the south wall. */
const CREST = [[5.35, 152.7], [5.95, 152.7], [7.2, 149.3], [8.8, 148.9], [10, 148.1], [11, 146.8], [11.8, 145.2], [12.4, 143.5], [12.85, 141.6]];
const crest = (v) => { for (let i = 1; i < CREST.length; i++) if (v <= CREST[i][0] + 1e-9) { const [a, p] = CREST[i - 1], [b, q] = CREST[i]; return p + (q - p) * (v - a) / (b - a); } return CREST.at(-1)[1]; };

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function northLaSalle120BuildingFootprints(origin = NORTH_LASALLE_120_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildNorthLaSalle120({ THREE, origin = NORTH_LASALLE_120_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Fine speckle and a few soft upright stains over a finished picture. */
  const wear = (g, w, h, seed, dots) => {
    for (let i = 0; i < dots; i++) { g.fillStyle = i % 2 ? "rgba(40,42,44,0.10)" : "rgba(255,255,255,0.10)"; g.fillRect(hash(i + seed) * w, hash(i + seed + 0.4) * h, 3, 2); }
    for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(60,60,56,0.035)"; g.fillRect(hash(seed + i * 3) * w, 0, 8 + hash(seed + i) * 26, h); }
  };
  /* Stone cladding, one floor high: four courses, pale and blue-gray in turn, in blocks 1.2 m wide. */
  const stone = canvas(512, 416, (g, w, h) => {
    for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) { g.fillStyle = tone(r % 2 ? [188, 187, 181] : [169, 174, 176], (hash(r * 7 + i + 3) - 0.5) * 12); g.fillRect(i * 128, r * 104, 128, 104); }
    wear(g, w, h, 5, 1800);
    g.fillStyle = "rgba(60,64,66,0.55)"; for (let r = 0; r < 4; r++) g.fillRect(0, r * 104, w, 3); for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, h);
  });
  /* Dark speckled granite at the sidewalk. */
  const granite = canvas(256, 256, (g, w, h) => { g.fillStyle = "#7b7876"; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { g.fillStyle = i % 3 ? "rgba(30,30,32,0.22)" : "rgba(205,200,195,0.20)"; g.fillRect(hash(i) * w, hash(i + 0.3) * h, 2, 2); } g.fillStyle = "rgba(24,24,26,0.5)"; g.fillRect(0, 0, w, 2); g.fillRect(0, 0, 2, h); });
  /* The bay's glass, nine panels wide and three floors high: a pale two-part band under a taller pane that mirrors the sky. */
  const curtain = canvas(1024, 1024, (g, w, h) => {
    const f = h / 3, p = w / 9, m = f / 3.9;
    for (let r = 0; r < 3; r++) { const base = h - r * f;
      for (let i = 0; i < 9; i++) {
        const k = hash(r * 9 + i + 2) * 16 - 8, s = g.createLinearGradient(0, base - f, 0, base - 1.5 * m); s.addColorStop(0, tone([178, 196, 207], k)); s.addColorStop(1, tone([152, 171, 184], k)); g.fillStyle = s; g.fillRect(i * p, base - f, p, 2.4 * m);
        g.fillStyle = tone([152, 167, 175], k / 2); g.fillRect(i * p, base - 1.5 * m, p, 1.5 * m);
        if (hash(r * 9 + i + 60) > 0.86) { g.fillStyle = "rgba(62,76,88,0.16)"; g.fillRect(i * p, base - f, p, 2.4 * m); }
      }
      g.fillStyle = "#4e5d68"; g.fillRect(0, base - 0.78 * m, w, 6); g.fillStyle = "#74858f"; for (const y of [0.35, 1.5, 3.9]) g.fillRect(0, base - y * m, w, 4);
      g.fillStyle = "#6b7b86"; for (let i = 0; i < 9; i++) g.fillRect(i * p - 2, base - f, 5, f); g.fillRect(w - 3, base - f, 3, f);
      g.fillStyle = "#d5dde0"; for (let i = 0; i < 9; i++) for (const y of [1.5, 3.86]) g.fillRect(i * p - 4, base - y * m - 3, 9, 8);
    }
  });
  /* The glass screen above the top floor: paler, in broad level bands. */
  const screen = canvas(512, 512, (g, w, h) => { for (let r = 0; r < 4; r++) { g.fillStyle = r % 2 ? "#a9b7bd" : "#bcc6c9"; g.fillRect(0, r * 128, w, 128); g.fillStyle = "#8697a0"; g.fillRect(0, r * 128, w, 4); } g.fillStyle = "rgba(110,126,136,0.7)"; for (let i = 0; i < 5; i++) g.fillRect(i * 102.4, 0, 3, h); });
  /* Four stone-wall windows side by side, each of three lights in thin dark frames. */
  const panes = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 12; i++) {
    const x = i * w / 12, k = hash((i / 3 | 0) + 4) * 26 + hash(i + 9) * 8, s = g.createLinearGradient(x, 0, x + 40, h); s.addColorStop(0, tone([92, 106, 116], k)); s.addColorStop(1, tone([62, 72, 80], k)); g.fillStyle = s; g.fillRect(x, 0, w / 12 + 1, h);
    if (hash(i + 31) > 0.72) { g.fillStyle = "rgba(192,196,192,0.4)"; g.fillRect(x, 0, w / 12, 40 + hash(i) * 90); }
    g.fillStyle = "#2c3236"; g.fillRect(x - 2, 0, 5, h); if (i % 3 === 0) g.fillRect(x, 0, 7, h); if (i % 3 === 2) g.fillRect(x + w / 12 - 7, 0, 7, h); } g.fillStyle = "#2c3236"; g.fillRect(0, 0, w, 9); g.fillRect(0, h - 9, w, 9); });
  /* The dark glazed entrance wall, 16.6 m by 4.1 m: tall lights, with doors in the middle. */
  const entry = canvas(1024, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#5a5148"); s.addColorStop(0.4, "#37383a"); s.addColorStop(1, "#24272a"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(226,190,130,0.35)"; for (const x of [240, 420, 610, 800]) g.fillRect(x, 26, 46, 16);
    g.fillStyle = "#15181a"; for (let i = 0; i <= 12; i++) g.fillRect(i * 85 - 3, 0, 6, h); g.fillRect(0, 88, w, 6);
    g.fillStyle = "#8b8f90"; for (let i = 5; i < 9; i++) { g.fillRect(i * 85 + 4, 98, 4, h); g.fillRect(i * 85 + 76, 98, 4, h); g.fillRect(i * 85 + 4, 98, 76, 4); g.fillRect(i * 85 + 64, 160, 4, 40); }
  });
  /*
   * The panel over the entrance. The real one is a copyrighted mosaic, so this shows only its colors: leaning blocks of blue, brown and pale tile,
   * without its figures or its composition.
   */
  const tiles = canvas(1024, 512, (g, w, h) => {
    const C = [[44, 62, 102], [58, 82, 128], [34, 46, 76], [108, 128, 150], [92, 66, 48], [164, 168, 156], [50, 72, 116], [74, 54, 44]];
    for (let y = 0; y < 32; y++) for (let x = 0; x < 64; x++) { const b = Math.floor((x + y * 0.5) / 4) + 23 * Math.floor((y - x * 0.18 + 20) / 5); g.fillStyle = tone(C[Math.floor(hash(b + 17) * C.length)], (hash(x * 3.1 + y * 57) - 0.5) * 22); g.fillRect(x * 16, y * 16, 15, 15); }
  });
  /* White metal roof panels with fine seams. */
  const panels = canvas(512, 512, (g, w, h) => { g.fillStyle = "#dcdedb"; g.fillRect(0, 0, w, h); wear(g, w, h, 71, 900); g.fillStyle = "rgba(120,126,128,0.55)"; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h); });
  /* Gray roofing on the decks. */
  const roofing = canvas(512, 512, (g, w, h) => { g.fillStyle = "#83898a"; g.fillRect(0, 0, w, h); wear(g, w, h, 41, 2500); g.fillStyle = "rgba(60,64,66,0.4)"; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 3, h); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(stone, 0xffffff, 0.86), granite: mat(granite, 0xffffff, 0.8), curtain: mat(curtain, 0xffffff, 0.5, 0.12), screen: mat(screen, 0xffffff, 0.55, 0.1), pane: mat(panes, 0xffffff, 0.5, 0.1), entry: mat(entry, 0xffffff, 0.55, 0.1),
    mosaic: mat(tiles, 0xffffff, 0.75), panel: mat(panels, 0xffffff, 0.75, 0.1), deck: mat(roofing, 0xffffff, 0.95), reveal: mat(null, 0x858a8c, 0.9), dark: mat(null, 0x23282b, 0.75), louver: mat(null, 0xa0a6a8, 0.6, 0.2),
    frame: mat(null, 0xd6d8d4, 0.8), soffit: new THREE.MeshStandardMaterial({ color: 0xd8d5cb, emissive: 0x4a4842, roughness: 0.85, metalness: 0 }), gold: mat(null, 0x9c8048, 0.6, 0.2), unit: mat(null, 0x9ca2a3, 0.85, 0.1), joint: mat(null, 0x7f929d, 0.6, 0.15), dish: mat(null, 0xa9adab, 0.85),
  };

  /* ---------- drawing helpers ---------- */
  /* Everything is collected per material as triangles, then made into one mesh each. */
  const heap = {};
  /* A flat, convex face, its corners counterclockwise seen from outside; uv is optional, one per corner. */
  const face = (m, P, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] }, [a, b] = P, c = P[P.length - 1], p = b.map((v, i) => v - a[i]), q = c.map((v, i) => v - a[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { h.pos.push(...P[j]); h.nor.push(...n); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* The size of one picture in metres, for materials that repeat; upright pictures start at the first floor's level so the stone courses meet the floors. */
  const TILE = { stone: [4.8, 3.9], granite: [2, 2], curtain: [1, 11.7], screen: [8, 15.6], panel: [3.4, 3.4], deck: [8, 8] };
  const tile = (m, s, y) => { const [w, h] = TILE[m] ?? [1, 1]; return [s / w, (y - 21.7) / h]; };
  /* A wall line from a to b in plan, left to right seen from outside. at(s, y, d) is the point s metres along, y up and d out from the wall. */
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { L, at: (s, y, d = 0) => [a[0] + t[0] * s - t[1] * d, y, a[1] + t[1] * s + t[0] * d] }; };
  /* An upright rectangle on a wall line, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv = null) => { if (s1 - s0 < 1e-4 || y1 - y0 < 1e-4) return; face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? [tile(m, s0, y0), tile(m, s1, y0), tile(m, s1, y1), tile(m, s0, y1)]); };
  /* Level rectangles seen from above and from below. */
  const flat = (m, u0, u1, v0, v1, y) => { const q = (u, v) => tile(m, u, 21.7 - v); face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], [q(u0, v1), q(u1, v1), q(u1, v0), q(u0, v0)]); };
  const under = (m, u0, u1, v0, v1, y) => face(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]]);
  /* A block with six sides, less the ones named in skip: e, w, n, s, t(op), b(ottom). */
  const cub = (m, u0, u1, v0, v1, y0, y1, skip = "") => {
    if (!skip.includes("s")) rect(seg([u0, v1], [u1, v1]), m, 0, u1 - u0, y0, y1); if (!skip.includes("e")) rect(seg([u1, v1], [u1, v0]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("n")) rect(seg([u1, v0], [u0, v0]), m, 0, u1 - u0, y0, y1); if (!skip.includes("w")) rect(seg([u0, v0], [u0, v1]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("t")) flat(m, u0, u1, v0, v1, y1); if (!skip.includes("b")) under(m, u0, u1, v0, v1, y0);
  };
  /* A half-round bar lying along a wall line, bulging r out from d, with closed ends. */
  const roll = (F, m, s0, s1, y, ry, r, d = 0, n = 4) => {
    const P = Array.from({ length: n + 1 }, (_, i) => { const t = -Math.PI / 2 + Math.PI * i / n; return [y + ry * Math.sin(t), d + r * Math.cos(t)]; });
    for (let i = 0; i < n; i++) { const [a, b] = [P[i], P[i + 1]]; face(m, [F.at(s0, ...a), F.at(s1, ...a), F.at(s1, ...b), F.at(s0, ...b)], [[s0 / 2, i / 8], [s1 / 2, i / 8], [s1 / 2, (i + 1) / 8], [s0 / 2, (i + 1) / 8]]); }
    face(m, P.map((p) => F.at(s1, ...p))); face(m, P.map((p) => F.at(s0, ...p)).reverse());
  };
  /* A flat stretch of wall with a window at every crossing of cols [from, to] and rows [sill, head]. */
  let pick = 0;
  const wall = (F, m, s0, s1, y0, y1, cols, rows, glass = "pane", deep = 0.35) => {
    const p = F.at, D = -deep; let s = s0; for (const [a, b] of cols) { rect(F, m, s, a, y0, y1); s = b; } rect(F, m, s, s1, y0, y1);
    for (const [a, b] of cols) { let y = y0; for (const [lo, hi] of rows) {
      const q = Math.floor(hash(++pick) * 4) / 4; rect(F, m, a, b, y, lo); y = hi; rect(F, glass, a, b, lo, hi, D, [[q, 0], [q + 0.25, 0], [q + 0.25, 1], [q, 1]]);
      face("reveal", [p(a, lo, 0), p(a, lo, D), p(a, hi, D), p(a, hi, 0)]); face("reveal", [p(b, lo, D), p(b, lo, 0), p(b, hi, 0), p(b, hi, D)]); face("reveal", [p(a, hi, D), p(b, hi, D), p(b, hi, 0), p(a, hi, 0)]); face("reveal", [p(a, lo, 0), p(b, lo, 0), p(b, lo, D), p(a, lo, D)]);
    } rect(F, m, a, b, y, y1); }
  };
  /* A shallow round dish with a dark rim, set on a wall line. */
  const dish = (F, s, y) => { const n = 12, R = 0.4, q = (r, i) => F.at(s + r * Math.cos(i * 2 * Math.PI / n), y + r * Math.sin(i * 2 * Math.PI / n), 0.05); face("dish", Array.from({ length: n }, (_, i) => q(R - 0.09, i))); for (let i = 0; i < n; i++) face("reveal", [q(R - 0.09, i), q(R, i), q(R, i + 1), q(R - 0.09, i + 1)]); };

  /* ---------- the long walls ---------- */
  const north = seg([E, N], [-E, N]), south = seg([-E, S], [CORE, S]), east = seg([E, PARTY], [E, N]), at = (v) => PARTY - v;
  const floors = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [level(a + i) + SILL, level(a + i) + FLOOR - 0.12]);
  const bays = (first, n, step, wide) => Array.from({ length: n }, (_, i) => [first + step * i, first + step * i + wide]);
  /* North, on the alley: twelve bays of windows over tall louvers. The first two louvered bays are in the 2015 photo; the rest repeat them. */
  const NB = bays(1, 12, 4.6, 3.55);
  wall(north, "stone", 0, 56, 21.3, TOP + 0.5, NB, floors(0, 28));
  wall(north, "stone", 0, 56, 5.4, 21.3, NB, [[5.45, 20.8]], "dark", 0.7);
  for (const [a, b] of NB) for (let i = 0; i < 15; i++) roll(north, "louver", a + 0.02, b - 0.02, 6.2 + i * 1.0, 0.24, 0.24, -0.32, 3);
  rect(north, "granite", 9, 56, 0, 5.4);
  /* South, over the gap: six bays of windows. Its top rows stand in front of the roof, not of rooms. */
  wall(south, "stone", 0, 28.6, 0, 146.9, bays(0.9, 6, 4.62, 3.6), floors(1, 31));
  rect(seg([CORE, S - 0.4], [-E, S - 0.4]), "frame", 0, 28.6, 144.4, 146.9); flat("frame", -E, CORE, S - 0.4, S, 146.9);

  /* ---------- the two ends: glass bay, open stone frames, round dishes ---------- */
  /* sg is 1 for LaSalle and -1 for the west end; first is the lowest floor, low the bay's underside. */
  const end = (sg, first, low, foot) => {
    /* Mirrored corners: the same blocks and faces serve both ends. */
    const X = (m, u0, u1, ...r) => (sg > 0 ? cub(m, u0, u1, ...r) : cub(m, -u1, -u0, ...[...r.slice(0, 4), (r[4] ?? "").replace(/[ew]/g, (c) => (c === "e" ? "w" : "e"))]));
    const Q = (m, P, uv) => { const p = P.map(([u, y, v]) => [sg * u, y, v]); if (sg > 0) face(m, p, uv); else face(m, p.reverse(), uv && [...uv].reverse()); };
    /* The corner column, flush with the north wall, and the open slot beside the glass. */
    X("stone", E - 0.95, E, N, N + 1, foot, TOP, "nb");
    const slot = (y0, y1) => X("stone", E - 0.95, E, N + 1, BN, y0, y1, "nsw");
    for (let f = first; f < 29; f++) slot(f === first ? low : level(f), level(f) + SILL); slot(TOP - 0.1, TOP + 0.5);
    Q("dark", [[E - 0.95, low, BN], [E - 0.95, low, N + 1], [E - 0.95, TOP, N + 1], [E - 0.95, TOP, BN]]);
    Q("joint", [[E, low, BN], [E - 0.95, low, BN], [E - 0.95, TOP + 0.5, BN], [E, TOP + 0.5, BN]]);
    /* The glass: two flat strips to each of its nine panels, up to the roof's curve, with the underside, the sloping top and a slim rail at each floor. */
    const V = Array.from({ length: 19 }, (_, i) => BN + (BS - BN) * i / 18);
    for (let i = 0; i < 18; i++) {
      const [a, b] = [V[i + 1], V[i]], [p, q] = [bay(a), bay(b)], w = (y) => (y - 21.7) / 11.7, s0 = 1 - (i + 1) / 18, s1 = 1 - i / 18, t0 = arc(a) + 0.3, t1 = arc(b) + 0.3;
      Q("curtain", [[p, low, a], [q, low, b], [q, TOP, b], [p, TOP, a]], [[s0, w(low)], [s1, w(low)], [s1, w(TOP)], [s0, w(TOP)]]);
      Q("screen", [[p, TOP, a], [q, TOP, b], [q, t1, b], [p, t0, a]], [[s0 * 1.8, 0], [s1 * 1.8, 0], [s1 * 1.8, (t1 - TOP) / 15.6], [s0 * 1.8, (t0 - TOP) / 15.6]]);
      Q("soffit", [[E, low, b], [q, low, b], [p, low, a], [E, low, a]]); Q("frame", [[E, t0, a], [p, t0, a], [q, t1, b], [E, t1, b]]);
      for (let f = first; f < 30; f++) { const y = level(f) + 0.78, d = 0.09;
        Q("joint", [[p + d, y, a], [q + d, y, b], [q + d, y + 0.14, b], [p + d, y + 0.14, a]]); Q("joint", [[p + d, y + 0.14, a], [q + d, y + 0.14, b], [q, y + 0.14, b], [p, y + 0.14, a]]); Q("joint", [[p, y, a], [q, y, b], [q + d, y, b], [p + d, y, a]]); }
    }
    /* The south return: dark glass behind a pier that stands clear of the building, tied back at every floor and solid at the top. */
    const P = E + OUT; Q("dark", [[E, low, BS], [P, low, BS], [P, TOP, BS], [E, TOP, BS]]);
    X("stone", P - 1, P, BS, S, sg > 0 ? 11.3 : foot, 146.3); for (let f = first; f < 29; f++) X("stone", E, P - 1, BS, S, f === first ? low : level(f), level(f) + SILL, "ewn"); X("stone", E, P - 1, BS, S, TOP - 0.6, 146.3, "ew");
    /* The dishes, one at each floor on both piers. */
    const F0 = sg > 0 ? east : seg([-E, N], [-E, PARTY]), s = (v) => (sg > 0 ? PARTY - v : v - N), F1 = { at: (a, y, d) => F0.at(a, y, d + OUT) };
    for (let f = first; f < 29; f++) { dish(F0, s(N + 0.5), level(f) + 0.75); dish(F1, s(BS + 0.48), level(f) + 0.75); }
    /* The corner of the end wall above the top floor, up to the curve, and the end wall's inner face. */
    const J = [N, -11.8, -11, BN, -8, -5, -2, 1, BS];
    for (let i = 0; i < 8; i++) { const [a, b] = [J[i], J[i + 1]]; if (i < 3) Q("stone", [[E, TOP, b], [E, TOP, a], [E, arc(a), a], [E, arc(b), b]], [tile("stone", -b, TOP), tile("stone", -a, TOP), tile("stone", -a, arc(a)), tile("stone", -b, arc(b))]); Q("screen", [[E - 0.9, TOP, a], [E - 0.9, TOP, b], [E - 0.9, arc(b), b], [E - 0.9, arc(a), a]], [[a / 8, 0], [b / 8, 0], [b / 8, (arc(b) - TOP) / 15.6], [a / 8, (arc(a) - TOP) / 15.6]]); }
  };
  end(1, 0, 21.3, 5.4); end(-1, 1, 25.2, 25.2);
  /* The west end's wall beside its pier, and the wall under its bay, behind the annex. */
  rect(seg([-E, BS], [-E, S]), "stone", 0, S - BS, 25.2, 146.9);
  rect(seg([-E, N], [-E, S]), "stone", 0, S - N, 0, 25.2);

  /* ---------- the core along the south side ---------- */
  /* Its plan: a blank west end, a rounded corner, and a south wall with one column of narrow windows; the top follows the crest. */
  const RAD = 2.6, turn = Array.from({ length: 7 }, (_, i) => { const t = i * Math.PI / 12; return [CORE + RAD - RAD * Math.cos(t), PARTY - RAD + RAD * Math.sin(t)]; });
  const path = [...CREST.map((c) => c[0]).filter((v) => v < PARTY - RAD).map((v) => [CORE, v]), ...turn]; let run = 0;
  for (let i = 1; i < path.length; i++) { const [a, b] = [path[i - 1], path[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), [y0, y1] = [crest(a[1]), crest(b[1])]; face("stone", [[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], y1, b[1]], [a[0], y0, a[1]]], [tile("stone", run, 0), tile("stone", run + l, 0), tile("stone", run + l, y1), tile("stone", run, y0)]); run += l; }
  wall(seg([CORE + RAD, PARTY], [E, PARTY]), "stone", 0, E - CORE - RAD, 0, 141.6, [[6.2, 6.95]], floors(2, 29).map(([a]) => [a, a + 1.7]), "dark", 0.3);
  /* The crest's top, strip by strip, narrower where the corner rounds. */
  const left = (v) => { const d = v - (PARTY - RAD); return d <= 0 ? CORE : CORE + RAD - Math.sqrt(Math.max(0, RAD * RAD - d * d)); };
  const cuts = [...new Set([...CREST.map((c) => c[0]), ...turn.map((t) => +t[1].toFixed(4))])].sort((a, b) => a - b);
  for (let i = 1; i < cuts.length; i++) { const [a, b] = [cuts[i - 1], cuts[i]]; if (b - a < 0.01) continue; const q = (u, v) => [u / 3.4, -v / 3.4]; face("panel", [[left(b), crest(b), b], [E, crest(b), b], [E, crest(a), a], [left(a), crest(a), a]], [q(left(b), b), q(E, b), q(E, a), q(left(a), a)]);
    face("stone", [[E, 141.6, b], [E, 141.6, a], [E, crest(a), a], [E, crest(b), b]], [tile("stone", PARTY - b, 141.6), tile("stone", PARTY - a, 141.6), tile("stone", PARTY - a, crest(a)), tile("stone", PARTY - b, crest(b))]); }
  rect(seg([E, S], [CORE, S]), "panel", 0, E - CORE, 144.4, 152.7, 0, [[0, 0], [19.5, 0], [19.5, 6], [0, 6]]);
  /* A row of small dark vents along the core's roof (2025 aerial). */
  for (let i = 0; i < 9; i++) cub("dark", 2.6 + i * 2.95, 3 + i * 2.95, 7.7, 8.1, 148.9, 149.4, "b");

  /* ---------- the LaSalle front's lower floors ---------- */
  /* The core's front: striped stone over four fat granite rolls. */
  rect(east, "stone", 0, at(BS), 2.7, 141.6); rect(east, "granite", 0, at(BS), 0, 2.7);
  for (let i = 0; i < 4; i++) roll(east, "granite", 0.02, at(BS) - 0.03, 0.62 + i * 0.58, 0.28, 0.27, 0, 6);
  /* The stone wall under the bay, the five posts below it with niches between, and the long beam. */
  const P2 = BN; rect(east, "stone", at(BS), at(P2), 15.4, 21.3); under("reveal", E - 1, E, P2, BS, 15.4); rect(seg([E - 1, BS], [E - 1, P2]), "stone", 0, BS - P2, 12.3, 15.4); rect(seg([E, BS], [E - 1, BS]), "stone", 0, 1, 12.3, 15.4);
  for (const v of [3.05, 0.13, -2.8, -5.75]) cub("stone", E - 1, E, v - 1.2, v, 12.3, 15.4, "wtb");
  cub("stone", E - 1.1, E, N + 1, BS, 11.3, 12.3, "n");
  /* The post and corner column that run down to the canopy, the slot between them, and its cross ties. */
  cub("stone", E - 1.1, E, P2, P2 + 1.1, 5.4, 11.3, "tb"); rect(east, "stone", at(P2 + 1.1), at(P2), 12.3, 15.4); rect(seg([E, P2], [E - 0.95, P2]), "stone", 0, 0.95, 12.3, 21.3);
  rect(seg([E - 0.95, P2], [E - 0.95, N + 1]), "stone", 0, P2 - N - 1, 12.3, 21.3); for (const [a, b] of [[7.7, 8.7], [15.4, 16.4], [18.9, 19.7]]) cub("stone", E - 0.95, E, N + 1, P2, a, b, "ns");
  /* The ties that hold the free pier at the south end. */
  for (const [a, b] of [[11.3, 12.3], [15.4, 16.4], [18.9, 19.7]]) cub("stone", E, E + OUT - 1, BS, S, a, b, "ew");
  /* The long round bar, broken only by the pier's ties. */
  roll(east, "dish", 0.02, at(S) - 0.03, 15.9, 0.48, 0.45, 0, 8); roll(east, "dish", at(BS) + 0.03, at(N) + 0.06, 15.9, 0.48, 0.45, 0.02, 8);

  /* The loggia: a hollow vault with the abstract mosaic, a gold strip and the dark glass entrance set back under it. */
  const BACK = 23.5, VN = N + 0.75; const cove = (t) => [BACK + 3.4 * (1 - Math.cos(t)), 4.8 + 6.5 * Math.sin(t)];
  const T = Array.from({ length: 11 }, (_, i) => cove(i * Math.PI / 20));
  for (let i = 0; i < 10; i++) { const [a, b] = [T[i], T[i + 1]]; face("mosaic", [[a[0], a[1], BS], [a[0], a[1], VN], [b[0], b[1], VN], [b[0], b[1], BS]], [[0, i / 10], [1, i / 10], [1, (i + 1) / 10], [0, (i + 1) / 10]]);
    /* The stone side wall in front of the vault's edge. */
    face("stone", [[E, a[1], BS], [a[0], a[1], BS], [b[0], b[1], BS], [E, b[1], BS]], [tile("stone", 0, a[1]), tile("stone", E - a[0], a[1]), tile("stone", E - b[0], b[1]), tile("stone", 0, b[1])]); }
  const jamb = seg([E, BS], [BACK, BS]); rect(jamb, "stone", 0, E - BACK, 2.7, 4.8); rect(jamb, "granite", 0, E - BACK, 0, 2.7);
  const back = seg([BACK, BS], [BACK, VN]); rect(back, "entry", 0, back.L, 0, 4.1, 0, [[0, 0], [1, 0], [1, 1], [0, 1]]); rect(back, "gold", 0, back.L, 4.1, 4.8);
  /* The open north side of the loggia: glass between the entrance and the granite wall, and the vault's dark end above it. */
  rect(seg([BACK, VN], [19, VN]), "entry", 0, 4.5, 0, 5.4, 0, [[0, 0], [0.27, 0], [0.27, 1], [0, 1]]); rect(seg([19, VN], [19, N]), "granite", 0, 0.75, 0, 5.4);
  rect(seg([BACK, VN], [E - 1, VN]), "dark", 0, 3.5, 4.8, 11.3); under("reveal", 19, BACK, N, VN, 5.4);
  /* The canopy wraps the corner on rough granite columns, with pale panels underneath. */
  cub("stone", E - 1.6, E + 0.7, -13.3, -5.9, 4.4, 5.4); cub("stone", 17.5, E - 1.6, -13.3, N + 0.68, 4.4, 5.35, "e");
  for (const [a, b, c, d] of [[E - 1.2, E + 0.4, -9.6, -7], [E - 1.2, E + 0.4, -12.9, -10.3], [20, 25, -13.1, -12.1]]) cub("soffit", a, b, c, d, 4.32, 4.4, "t");
  for (const v of [P2, N]) { cub("granite", E - 1.1, E, v, v + 1.1, 0, 4.4, "tb"); for (let i = 0; i < 6; i++) roll(seg([E, v + 1.1], [E, v]), "granite", 0, 1.1, 0.4 + i * 0.72, 0.35, 0.16, 0, 4); }
  cub("granite", 22.4, 23.5, N, N + 0.7, 0, 4.4, "tb");

  /* ---------- the roof ---------- */
  /* The deck under the curved frame, a glazed wall and a flat roof behind it, and rooftop units. */
  flat("deck", -E + 0.9, E - 0.9, N, 2, TOP + 0.1); rect(seg([E - 0.9, 2], [-E + 0.9, 2]), "reveal", 0, 2 * E - 1.8, TOP + 0.1, 144.4); flat("deck", -E + 0.9, E - 0.9, 2, S, 144.4);
  for (const [a, b, c, d, h] of [[-24, -20, -6, -1, 2.6], [-16, -11, -5.5, -0.5, 3], [-7, -2, -6, -1.5, 2.4], [3, 8, -5.5, -0.5, 3], [11.5, 16, -6, -1, 2.6], [20, 25, -5, -1, 2.2]]) cub("unit", a, b, c, d, TOP + 0.1, TOP + 0.1 + h, "b");
  /* Low pale frames on the flat strip, in the bays where the aerial shows them. */
  for (const u of [-17.6, -8.4]) for (const [a, b, c, d] of [[0, 7.6, 2.4, 2.6], [0, 7.6, 4.5, 4.7], [0, 0.2, 2.6, 4.5], [2.5, 2.7, 2.6, 4.5], [5, 5.2, 2.6, 4.5], [7.4, 7.6, 2.6, 4.5]]) cub("frame", u + a, u + b, c, d, 144.4, 144.75, "b");
  /* Seven curved ribs, and ten round bars between each pair. */
  const A0 = Math.asin((RC[0] - N) / RR), point = (t, r) => [RC[0] - r * Math.sin(t), RC[1] + r * Math.cos(t)], ribs = [-27.55, -18.4, -9.2, 0, 9.2, 18.4, 27.55];
  for (const u of ribs) for (let i = 0; i < 14; i++) {
    const [a, b] = [A0 * (1 - i / 14), A0 * (1 - (i + 1) / 14)], [p, q, r, s] = [point(a, RR + 0.35), point(b, RR + 0.35), point(b, RR - 0.6), point(a, RR - 0.6)], [l, w] = [u - 0.42, u + 0.42], c = (e, k) => [e, k[1], k[0]];
    face("frame", [c(l, q), c(w, q), c(w, p), c(l, p)]); face("frame", [c(l, s), c(w, s), c(w, r), c(l, r)]); face("frame", [c(w, q), c(w, r), c(w, s), c(w, p)]); face("frame", [c(l, p), c(l, s), c(l, r), c(l, q)]);
  }
  for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) { const t = A0 * (0.95 - i * 0.083), [v, y] = point(t, RR - 0.05), [l, r] = [ribs[j] + 0.42, ribs[j + 1] - 0.42], k = (h) => [v - 0.34 * Math.cos(h), y + 0.34 * Math.sin(h)];
    for (let h = 0; h < 8; h++) { const [p, q] = [k(h * Math.PI / 4), k((h + 1) * Math.PI / 4)]; face("frame", [[l, q[1], q[0]], [r, q[1], q[0]], [r, p[1], p[0]], [l, p[1], p[0]]]); } }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "120 North LaSalle, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to match the outline and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = NORTH_LASALLE_120_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
