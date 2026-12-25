/*
 * 180 North LaSalle, 180 N LaSalle St, Chicago, at the southwest corner of LaSalle and Lake, as it stands today. Exterior only.
 * An all-concrete office tower by Harry Weese Associates, finished in 1972; also called LaSalle Plaza and the Heitman Center. The Skyscraper Center counts 39 floors, others 37 or 38.
 * A pale grid, 9 bays by 6, holds 37 rows of dark ribbon windows. Ricardo Bofill's 1990s renovation gave the bottom two floors a beige stone front with pediments.
 *
 * LaSalle (east) and Lake (north) are the street fronts. The south wall faces the alley, Couch Place. The low wing on the west touches the garage on Wells St, so only the
 * wing's west wall is a party wall; the tower stands clear above it.
 *
 * Measured: outline and center (OpenStreetMap way 124873923); parapet 128.9 m, upper roof 132 m, roof house 133 to 136 m, east deck 126 m, low wing 6.6 m (2022 LiDAR);
 * roof layout (2025 aerial). The published height is 132.6 m.
 * Scaled from photos of 2012 and 2013: floor height 3.2 m, windows, piers, cornice, pediments and doorways on LaSalle. Expect about 0.3 m, more in the base.
 * Assumed: the base on Lake St and the alley, the low wing's walls, heights of small roof parts, light aging, the LaSalle front's north half (mirrored from the south half).
 * Left out: flags and poles, signs, lettering, the Loop elevated structure on Lake St.
 * Sources and licenses: 180-n-lasalle.md. About 36,200 triangles, 21 materials.
 * Replaces OpenStreetMap way 124873923 (tower and low wing are one outline there).
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east and v south from the tower's center,
 * and the whole model is turned about one degree to match the street grid.
 */
export const NORTH_LASALLE_180_CENTRE = [-87.6329038, 41.8853876];
export const NORTH_LASALLE_180_BBOX = [-87.633362, 41.885126, -87.632660, 41.885650];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6326828, 41.8856354], [-87.6326834, 41.8855513], [-87.6326831, 41.885446], [-87.6326828, 41.8853901], [-87.6326825, 41.885336], [-87.6326807, 41.8852262], [-87.6326802, 41.8851422], [-87.6331221, 41.8851375], [-87.6332325, 41.885138], [-87.6333428, 41.8851385], [-87.6333516, 41.885556], [-87.6333521, 41.8855774], [-87.6333147, 41.8855774], [-87.63317, 41.8855775], [-87.6331283, 41.8855776], [-87.6331302, 41.8856352], [-87.6328898, 41.8856353]];
/* The turn that lines the walls up with the street grid, in radians. */
const TURN = 0.0185;
/* Half the tower's width and depth. */
const W = 18.4, S = 27.5;
/* The window grid: first sill, floor height, window height, number of rows, corner pier, pier, usual window width, and the setback of the glass. */
const SILL = 10.55, FLOOR = 3.2, TALL = 2.02, ROWS = 37, CORNER = 1.05, PIER = 1, WIDE = 5.05, DEEP = 0.3;
/* Heights: parapet, the edge and the flat top of the sloped roof, the east deck and the low wing. */
const TOP = 128.9, EAVE = 128.5, RIDGE = 132, DECK = 126, WING = 6.6;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function northLaSalle180BuildingFootprints(origin = NORTH_LASALLE_180_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildNorthLaSalle180({ THREE, origin = NORTH_LASALLE_180_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Fine speckle in two shades. */
  const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "rgba(70,66,58," + a + ")" : "rgba(255,255,255," + a + ")"; g.fillRect(hash(i) * w, hash(i + 0.4) * h, 3, 3); } };
  /* One bay by one floor of the concrete frame: a joint under the windows, one in the middle of each floor band, and faint streaks. */
  const frame = canvas(512, 272, (g, w, h) => {
    g.fillStyle = "#cfcabd"; g.fillRect(0, 0, w, h); speck(g, w, h, 1500, 0.05);
    for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(96,86,70,0.045)"; g.fillRect(hash(i + 3) * w, 0, 6 + hash(i) * 22, h); }
    g.fillStyle = "rgba(92,84,72,0.42)"; g.fillRect(0, 12, w, 3); g.fillRect(w / 2 - 1, 0, 3, h);
  });
  /* Beige limestone, 3.6 m by 1.8 m: three courses of long blocks with fine joints. */
  const stone = canvas(1024, 512, (g, w, h) => {
    for (let r = 0; r < 3; r++) for (let i = -1; i < 4; i++) { const x = i * 341 + (r % 2 ? 170 : 0); g.fillStyle = tone([210, 196, 164], (hash(r * 11 + i + 40) - 0.5) * 9); g.fillRect(x, r * 171, 341, 171); g.fillStyle = "rgba(110,96,66,0.4)"; g.fillRect(x, r * 171, 3, 171); }
    speck(g, w, h, 2400, 0.06); g.fillStyle = "rgba(110,96,66,0.4)"; for (let r = 0; r < 3; r++) g.fillRect(0, r * 171, w, 4);
  });
  /* 32 ribbon windows, 4 across and 8 down. Bronze-gray glass, some with sky, some with blinds behind one or more of the four panes. */
  const panes = canvas(1024, 1024, (g) => { for (let n = 0; n < 32; n++) {
    const x = (n % 4) * 256, y = Math.floor(n / 4) * 128, k = hash(n + 9), base = k > 0.62 ? [92, 100, 109] : k > 0.3 ? [68, 71, 73] : [62, 59, 55], s = g.createLinearGradient(x, y, x + 70, y + 128);
    s.addColorStop(0, tone(base, 12)); s.addColorStop(1, tone(base, -10)); g.fillStyle = s; g.fillRect(x, y, 256, 128);
    for (let i = 0; i < 4; i++) if (hash(n * 4 + i + 71) > 0.7) { g.fillStyle = "rgba(172,160,138," + (0.26 + hash(n + i) * 0.22) + ")"; g.fillRect(x + i * 64, y, 64, hash(n * 5 + i) > 0.5 ? 100 : 44); }
    g.fillStyle = "rgba(24,24,26,0.55)"; g.fillRect(x, y + 102, 256, 26);
    g.fillStyle = "#2b2926"; g.fillRect(x, y + 100, 256, 4); g.fillRect(x, y, 256, 4); g.fillRect(x, y + 123, 256, 5);
  } });
  /* Doorway glass: a transom over tall lights with a pair of doors. */
  const door = canvas(512, 1024, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#5f7469"); s.addColorStop(0.45, "#4d5a52"); s.addColorStop(1, "#3a3f3a"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(214,184,120," + (0.05 + hash(i) * 0.12) + ")"; g.fillRect(hash(i + 3) * w, 120 + hash(i + 7) * 300, 60, 12); }
    g.fillStyle = "#23282a"; for (const x of [0, 160, 330, w - 14]) g.fillRect(x, 0, 14, h); g.fillRect(250, 480, 8, h); g.fillRect(0, 0, w, 14); g.fillRect(0, 462, w, 18); g.fillRect(0, h - 14, w, 14);
  });
  /* A window with a transom, for the shops in the base. */
  const shop = canvas(512, 512, (g, w, h) => { const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, "#66767c"); s.addColorStop(1, "#3c464b"); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "#4b5a5c"; for (const x of [0, 160, 336, w - 16]) g.fillRect(x, 0, 16, h); for (const y of [0, 130, 160, h - 18]) g.fillRect(0, y, w, 18); });
  /* Roof membrane with seams, scuffs and patches. */
  const roofing = (base, seam) => canvas(512, 512, (g, w, h) => { g.fillStyle = tone(base, 0); g.fillRect(0, 0, w, h); speck(g, w, h, 1500, 0.06); for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(110,104,90,0.06)"; g.beginPath(); g.arc(hash(i + 2) * w, hash(i + 50) * h, 20 + hash(i) * 44, 0, 7); g.fill(); } g.fillStyle = seam; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, h); });
  /* The east deck, north part: white membrane with rust streaks that run south from an old stain (2025 aerial). North is at the top. */
  const rust = canvas(512, 1024, (g, w, h) => {
    g.fillStyle = "#e4e1d6"; g.fillRect(0, 0, w, h); speck(g, w, h, 1800, 0.06); g.fillStyle = "rgba(120,116,104,0.5)"; for (const y of [250, 278, 330, 430, 520, 580]) g.fillRect(0, y, w * 0.8, 3);
    for (let i = 0; i < 150; i++) { const x = (i % 3 ? 0.36 : 0.08) * w + (hash(i) - 0.5) * 90, y = 90 + hash(i + 40) * 820, r = 12 + hash(i + 80) * 30, s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, "rgba(186,128,58,0.17)"); s.addColorStop(1, "rgba(186,128,58,0)"); g.fillStyle = s; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    g.fillStyle = "#c98240"; g.beginPath(); g.ellipse(40, 390, 40, 27, 0, 0, 7); g.fill();
  });
  /* A round fan on top of a cooling tower cell. */
  const fan = canvas(512, 512, (g, w) => { const c = w / 2; g.fillStyle = "#d3d4d0"; g.fillRect(0, 0, w, w); g.fillStyle = "#3d454c"; g.beginPath(); g.arc(c, c, 222, 0, 7); g.fill(); g.strokeStyle = "#b9c0c4"; g.lineWidth = 34; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(c + 40 * Math.cos(a), c + 40 * Math.sin(a)); g.lineTo(c + 205 * Math.cos(a + 0.12), c + 205 * Math.sin(a + 0.12)); g.stroke(); } g.fillStyle = "#9aa1a5"; g.beginPath(); g.arc(c, c, 48, 0, 7); g.fill(); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    frame: mat(frame, 0xffffff, 0.9), reveal: mat(null, 0xaca698, 0.92), pane: mat(panes, 0xffffff, 0.5, 0.15), mull: mat(null, 0x35322e, 0.7, 0.15), stone: mat(stone, 0xffffff, 0.88), mold: mat(null, 0xd6c9aa, 0.88), under: mat(null, 0xb8a985, 0.92), granite: mat(null, 0x7d7566, 0.8),
    door: mat(door, 0xffffff, 0.55, 0.1), shop: mat(shop, 0xffffff, 0.55, 0.1), cap: mat(null, 0xe0ded5, 0.88), membrane: mat(roofing([226, 225, 217], "rgba(130,128,118,0.4)"), 0xffffff, 0.95), rust: mat(rust, 0xffffff, 0.95), wing: mat(roofing([118, 120, 104], "rgba(70,72,62,0.45)"), 0xffffff, 0.95), path: mat(null, 0xaaa79b, 0.95),
    louver: mat(null, 0x5c574b, 0.9), cream: mat(null, 0xd8cdb4, 0.9), unit: mat(null, 0xb9bcb8, 0.8, 0.1), fan: mat(fan, 0xffffff, 0.8, 0.1), dark: mat(null, 0x2a2c2c, 0.9), teal: mat(null, 0x5d8a88, 0.8),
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
  /* The size of one picture in metres, for materials that repeat. The frame's picture is lined up with the first inner pier and the first sill. */
  const BAY = WIDE + PIER, FIRST = 6.3, TILE = { stone: [3.6, 1.8], membrane: [8, 8], wing: [8, 8] };
  const tile = (m, s, y) => { if (m === "frame") return [(s - FIRST) / BAY, (y - SILL) / FLOOR]; const [w, h] = TILE[m] ?? [1, 1]; return [s / w, y / h]; };
  /* A wall line from a to b in plan, left to right seen from outside. at(s, y, d) is the point s metres along, y up and d out from the wall. */
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { L, at: (s, y, d = 0) => [a[0] + t[0] * s - t[1] * d, y, a[1] + t[1] * s + t[0] * d] }; };
  const FULL = [[0, 0], [1, 0], [1, 1], [0, 1]];
  /* An upright rectangle on a wall line, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv = null) => { if (s1 - s0 < 1e-4 || y1 - y0 < 1e-4) return; face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? [tile(m, s0, y0), tile(m, s1, y0), tile(m, s1, y1), tile(m, s0, y1)]); };
  /* A raised strip on a wall from depth d0 out to d1: front, top, underside and two ends, less the ones named in skip: t(op), b(ottom), e(nds). */
  const strip = (F, m, s0, s1, y0, y1, d1, d0 = 0, skip = "") => {
    const p = F.at; rect(F, m, s0, s1, y0, y1, d1); if (!skip.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)]); if (!skip.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)]);
    if (!skip.includes("e")) { face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)]); face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)]); }
  };
  /* The four sides of an opening, from the wall's face (depth d0) in to depth d1. */
  const jambs = (F, m, a, b, lo, hi, d0, d1) => { const p = F.at; face(m, [p(a, lo, d0), p(a, lo, d1), p(a, hi, d1), p(a, hi, d0)]); face(m, [p(b, lo, d1), p(b, lo, d0), p(b, hi, d0), p(b, hi, d1)]); face(m, [p(a, hi, d1), p(b, hi, d1), p(b, hi, d0), p(a, hi, d0)]); if (lo > 0.01) face(m, [p(a, lo, d0), p(b, lo, d0), p(b, lo, d1), p(a, lo, d1)]); };
  /* A level rectangle seen from above, and a block with six sides, less the ones named in skip: e, w, n, s, t(op), b(ottom). */
  const flat = (m, u0, u1, v0, v1, y, uv) => { const q = (u, v) => tile(m, u, -v); face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], uv ?? [q(u0, v1), q(u1, v1), q(u1, v0), q(u0, v0)]); };
  const cub = (m, u0, u1, v0, v1, y0, y1, skip = "b") => {
    if (!skip.includes("s")) rect(seg([u0, v1], [u1, v1]), m, 0, u1 - u0, y0, y1); if (!skip.includes("e")) rect(seg([u1, v1], [u1, v0]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("n")) rect(seg([u1, v0], [u0, v0]), m, 0, u1 - u0, y0, y1); if (!skip.includes("w")) rect(seg([u0, v0], [u0, v1]), m, 0, v1 - v0, y0, y1);
    if (!skip.includes("t")) flat(m, u0, u1, v0, v1, y1); if (!skip.includes("b")) face(m, [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]]);
  };
  /* An upright cylinder with a top. */
  const drum = (m, top, u, v, r, y0, y1, n = 24) => { const q = (i, y) => [u + r * Math.cos(i * 2 * Math.PI / n), y, v - r * Math.sin(i * 2 * Math.PI / n)]; for (let i = 0; i < n; i++) { face(m, [q(i, y0), q(i + 1, y0), q(i + 1, y1), q(i, y1)]); const t = (j) => [0.5 + 0.45 * Math.cos(j * 2 * Math.PI / n), 0.5 + 0.45 * Math.sin(j * 2 * Math.PI / n)]; face(top, [[u, y1, v], q(i, y1), q(i + 1, y1)], [[0.5, 0.5], t(i), t(i + 1)]); } };

  /* ---------- the tower's grid ---------- */
  const east = seg([W, S], [W, -S]), north = seg([W, -S], [-W, -S]), west = seg([-W, -S], [-W, S]), south = seg([-W, S], [W, S]);
  const sill = (r) => SILL + FLOOR * r, HEAD = sill(ROWS - 1) + TALL;
  /* The windows of a wall line, as [left, right]; the two end bays are a little narrower. */
  const bays = (F, n) => { const end = (F.L - 2 * CORNER - (n - 2) * WIDE - (n - 1) * PIER) / 2, out = [[CORNER, CORNER + end]]; for (let i = 1; i < n; i++) { const a = out[i - 1][1] + PIER; out.push([a, a + (i === n - 1 ? end : WIDE)]); } return out; };
  const E = bays(east, 9), N = bays(north, 6);
  let pick = 0;
  for (const [F, cols] of [[east, E], [north, N], [west, E], [south, N]]) {
    /* Piers run the full height; floor bands fill in between them, over and under the windows. */
    let s = 0; for (const [a, b] of [...cols, [F.L, F.L]]) { rect(F, "frame", s, a, SILL - 0.4, TOP); s = b; }
    for (const [a, b] of cols) {
      rect(F, "frame", a, b, SILL - 0.4, SILL); rect(F, "frame", a, b, HEAD, TOP);
      for (let r = 0; r < ROWS; r++) {
        const lo = sill(r), hi = lo + TALL, n = Math.floor(hash(++pick) * 32), x = (n % 4) / 4, y = 1 - Math.floor(n / 4) / 8, e = 0.004;
        if (r) rect(F, "frame", a, b, lo - FLOOR + TALL, lo);
        rect(F, "pane", a, b, lo, hi, -DEEP, [[x + e, y - 0.125 + e], [x + 0.25 - e, y - 0.125 + e], [x + 0.25 - e, y - e], [x + e, y - e]]); jambs(F, "reveal", a, b, lo, hi, 0, -DEEP);
        /* Three upright bars make four panes. */
        for (const i of [1, 2, 3]) { const c = a + (b - a) * i / 4; strip(F, "mull", c - 0.045, c + 0.045, lo, hi, -DEEP + 0.1, -DEEP, "tb"); }
      }
    }
  }

  /* ---------- the stone base ---------- */
  const OUT = 0.15, BASE = 10.3;
  /* A ledge that follows a run of walls and turns their corners with clean miters. It spans y0 to y1 and reaches from d0 to d metres out. path lists corners left to right seen from outside. */
  const ledge = (path, m, d, y0, y1, d0 = OUT) => {
    const nor = path.slice(1).map((b, i) => { const a = path[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; });
    const off = (e) => path.map((p, i) => { const a = nor[i - 1], b = nor[i]; return [p[0] + e * ((a?.[0] ?? 0) + (b?.[0] ?? 0)), p[1] + e * ((a?.[1] ?? 0) + (b?.[1] ?? 0))]; });
    const out = off(d), back = off(d0), P = (q, y) => [q[0], y, q[1]], n = path.length - 1;
    for (let i = 0; i < n; i++) { const F = seg(out[i], out[i + 1]); rect(F, m, 0, F.L, y0, y1); face("under", [P(back[i], y0), P(back[i + 1], y0), P(out[i + 1], y0), P(out[i], y0)]); face(m, [P(out[i], y1), P(out[i + 1], y1), P(back[i + 1], y1), P(back[i], y1)]); }
    face(m, [P(back[0], y0), P(out[0], y0), P(out[0], y1), P(back[0], y1)]); face(m, [P(out[n], y0), P(back[n], y0), P(back[n], y1), P(out[n], y1)]);
  };
  /* The base's own wall lines, a hand's width in front of the grid, meeting at the corners. */
  const w = W + OUT, z = S + OUT, eB = seg([w, z], [w, -z]), nB = seg([w, -z], [-w, -z]), wB = seg([-w, -z], [-w, z]), sB = seg([-w, z], [w, z]);
  /* A stretch of stone wall with openings [left, right, bottom, top, setback, glass]. */
  const base = (F, list, y0 = 0) => { let s = 0; for (const [a, b, lo, hi, deep, glass] of list) { rect(F, "stone", s, a, y0, BASE); rect(F, "stone", a, b, y0, lo); rect(F, "stone", a, b, hi, BASE); rect(F, glass, a, b, lo, hi, -deep, glass === "louver" ? null : FULL); jambs(F, "mold", a, b, lo, hi, 0, -deep); if (deep > 0.6) face("granite", [F.at(a, 0.04, 0), F.at(b, 0.04, 0), F.at(b, 0.04, -deep), F.at(a, 0.04, -deep)]); s = b; } rect(F, "stone", s, F.L, y0, BASE); };
  const mid = ([a, b]) => (a + b) / 2 + OUT;
  /* A pediment on two flat pilasters round an opening: c its middle, h half its width, o half the opening. */
  const pediment = (F, c, h, o) => {
    const p = F.at, y0 = 6.95, y1 = 8.55, d = 0.42;
    for (const q of [-1, 1]) { const a = q < 0 ? c - o - 1.05 : c + o + 0.15; strip(F, "stone", a, a + 0.9, 0, 6.05, 0.14, 0, "tb"); strip(F, "mold", a - 0.08, a + 0.98, 5.75, 6.05, 0.22); strip(F, "granite", a - 0.05, a + 0.95, 0, 0.5, 0.2, 0, "b"); }
    strip(F, "mold", c - h + 0.25, c + h - 0.25, 6.05, 6.7, 0.2); strip(F, "mold", c - h, c + h, 6.7, y0, d);
    /* The sloped edges: two bands that meet at the peak, over a plain triangle set back between them. */
    face("stone", [p(c - h + 0.3, y0, 0.12), p(c + h - 0.3, y0, 0.12), p(c, y1 - 0.2, 0.12)], [tile("stone", 0, 0), tile("stone", 2 * h, 0), tile("stone", h, 1.4)]);
    for (const q of [-1, 1]) { const A = (y, e) => p(c + q * h, y, e), B = (y, e) => p(c, y, e), t = 0.32, f = (P) => face("mold", q < 0 ? P : P.slice().reverse());
      f([A(y0, d), B(y1 - t, d), B(y1, d), A(y0 + 0.06, d)]); f([A(y0 + 0.06, d), B(y1, d), B(y1, 0), A(y0 + 0.06, 0)]); face("under", q < 0 ? [A(y0, 0), B(y1 - t, 0), B(y1 - t, d), A(y0, d)] : [A(y0, d), B(y1 - t, d), B(y1 - t, 0), A(y0, 0)]); }
  };
  /* LaSalle: doorways in the middle three bays, shop windows in the second bay from each end, all under pediments; the other bays are plain stone. */
  const big = [3, 4, 5].map((i) => mid(E[i])), small = [1, 7].map((i) => mid(E[i]));
  base(eB, [...big.map((c) => [c - 1.65, c + 1.65, 0, 5.75, 1.3, "door"]), ...small.map((c) => [c - 1.35, c + 1.35, 0.95, 5.6, 0.3, "shop"])].sort((a, b) => a[0] - b[0]));
  for (const c of big) pediment(eB, c, 2.95, 1.65); for (const c of small) pediment(eB, c, 2.75, 1.35);
  /* Lake St: shop windows and one doorway under plain ledges (assumed). */
  base(nB, N.map((b, i) => [mid(b) - 1.6, mid(b) + 1.6, i === 1 ? 0 : 0.95, 5.6, i === 1 ? 1.3 : 0.3, i === 1 ? "door" : "shop"]));
  for (const b of N) { const c = mid(b); strip(nB, "mold", c - 1.9, c + 1.9, 5.75, 6.05, 0.16); }
  /* The alley wall: stone, three dark service doors and two louvers (assumed). */
  base(sB, [[4, 7.6, 0, 4.2, 0.4, "louver"], [10.5, 14.1, 0, 4.2, 0.4, "louver"], [18, 19.2, 0, 2.4, 0.2, "dark"], [22.5, 26, 5, 7, 0.2, "louver"], [28.5, 32, 5, 7, 0.2, "louver"]]);
  /* West, above the low wing's roof, and the short free stretch by Lake St. */
  base(wB, [], WING); rect(wB, "stone", 0, z - 21, 0, WING);
  /* A dark granite foot along the walls, broken at the doorways. */
  const foot = (F, gaps) => { let s = 0; for (const [a, b] of [...gaps, [F.L, F.L]]) { strip(F, "granite", s, a, 0, 0.42, 0.05, 0, "b"); s = b; } };
  foot(eB, big.map((c) => [c - 2.7, c + 2.7])); foot(nB, [[mid(N[1]) - 1.6, mid(N[1]) + 1.6]]); foot(sB, [[4, 7.6], [10.5, 14.1], [18, 19.2]]);
  /* The layered cornice under the lowest windows, all the way round. */
  const loop = (m, d, y0, y1, d0 = OUT) => { ledge([[W, 0], [W, -S], [-W, -S], [-W, 0]], m, d, y0, y1, d0); ledge([[-W, 0], [-W, S], [W, S], [W, 0]], m, d, y0, y1, d0); };
  loop("mold", 0.24, 8.72, 8.95); loop("mold", 0.38, 9.12, 9.4); loop("mold", 0.56, 9.4, 9.72); loop("mold", 0.72, 9.72, 10.02); loop("mold", 0.42, 10.02, BASE, 0);

  /* ---------- the low wing on the west ---------- */
  /* It fills the space to the garage, 6 m back from Lake St. Its fronts are assumed: a glass bay and a ramp door on Lake St, service doors on the alley. */
  { const x0 = -36.9, v0 = -21, F = seg([-W, v0], [x0, v0]), G = seg([x0, z], [-W, z]), wall = (Q, list) => { let s = 0; for (const [a, b, lo, hi, deep, m] of list) { rect(Q, "stone", s, a, 0, WING); rect(Q, "stone", a, b, 0, lo); rect(Q, "stone", a, b, hi, WING); rect(Q, m, a, b, lo, hi, -deep, m === "shop" ? FULL : null); jambs(Q, "mold", a, b, lo, hi, 0, -deep); s = b; } rect(Q, "stone", s, Q.L, 0, WING); };
    wall(F, [[1.6, 5.4, 0.6, 4.6, 0.3, "shop"], [6.8, 10.6, 0.6, 4.6, 0.3, "shop"], [12.2, 16.8, 0, 4.4, 0.6, "dark"]]); wall(G, [[2, 6.5, 0, 4.4, 0.4, "louver"], [8, 12.5, 0, 4.4, 0.4, "louver"], [14.6, 15.8, 0, 2.4, 0.2, "dark"]]);
    strip(F, "mold", 0, F.L, 5.2, 5.5, 0.2); rect(seg([x0, v0], [x0, z]), "stone", 0, z - v0, 0, WING);
    /* Its roof: a gray-green deck, a low wall round it, a big fan unit near the alley, two small units and a duct (aerial and LiDAR). */
    flat("wing", x0 + 0.35, -w, v0 + 1, z - 0.35, WING); cub("cap", x0 - 0.05, -w - 0.01, v0 - 0.06, v0 + 1, WING, WING + 0.62, "e"); cub("cap", x0 - 0.05, x0 + 0.35, v0 + 1, z - 0.35, WING, WING + 0.62); cub("cap", x0 - 0.05, -w - 0.01, z - 0.35, z + 0.06, WING, WING + 0.62, "e");
    cub("unit", -35, -29.6, 16.4, 20.8, WING + 0.7, 9.6, ""); cub("teal", -34.4, -30.2, 16.9, 20.3, 9.6, 10.9); drum("dark", "fan", -32.3, 18.6, 1.5, 10.9, 11.2); for (const a of [-34.8, -30]) for (const b of [16.7, 20.2]) cub("dark", a, a + 0.25, b, b + 0.25, WING, WING + 0.7, "bt"); cub("unit", -29.6, -26.4, 17.6, 19.6, WING + 0.3, 8.1, "");
    cub("unit", -33.9, -32.3, -15.9, -14.2, WING + 0.2, 8); cub("dark", -34, -32.9, -11.2, -8.7, WING + 0.2, 7.6); cub("path", -32.9, -30.6, -10.5, -10.2, WING, 6.9); cub("path", -30.9, -30.6, -13.4, -10.5, WING, 6.9); cub("path", -30.6, -21.8, -13.4, -13.1, WING, 6.9);
  }

  /* ---------- the roof ---------- */
  /* The parapet: a flat cap half a metre wide, with an inner face down to the roof. */
  const T = 0.5; for (const [a, b, c, d] of [[-W, W, -S, -S + T], [-W, W, S - T, S], [-W, -W + T, -S + T, S - T], [W - T, W, -S + T, S - T]]) flat("cap", a, b, c, d, TOP);
  const X0 = -W + T, X1 = 5.3, V0 = -S + T, V1 = S - T, U0 = -4.8, P0 = -14.5, P1 = 18.5, XE = W - T;
  rect(seg([XE, V0], [XE, V1]), "cap", 0, V1 - V0, DECK, TOP); rect(seg([X0, V0], [XE, V0]), "cap", 0, XE - X0, DECK, TOP); rect(seg([XE, V1], [X0, V1]), "cap", 0, XE - X0, DECK, TOP); rect(seg([X0, V1], [X0, V0]), "cap", 0, V1 - V0, DECK, TOP);
  /* The west two thirds: a pale roof that slopes up from three sides to a flat top. */
  const map = (P) => P.map(([u, , v]) => tile("membrane", u, -v)), slope = (P) => face("membrane", P, map(P));
  slope([[X0, EAVE, V0], [X0, EAVE, V1], [U0, RIDGE, P1], [U0, RIDGE, P0]]); slope([[X1, EAVE, V0], [X0, EAVE, V0], [U0, RIDGE, P0], [X1, RIDGE, P0]]); slope([[X0, EAVE, V1], [X1, EAVE, V1], [X1, RIDGE, P1], [U0, RIDGE, P1]]); flat("membrane", U0, X1, P0, P1, RIDGE);
  /* Its straight east side, down to the lower deck. */
  face("cream", [[X1, DECK, V1], [X1, DECK, V0], [X1, EAVE, V0], [X1, RIDGE, P0], [X1, RIDGE, P1], [X1, EAVE, V1]]);
  /* Four dark slots and a pale panel on the west slope, each set just above it, and a gutter line along the parapet. */
  const up = (u) => EAVE + (u - X0) / (U0 - X0) * (RIDGE - EAVE), lay = (m, u0, u1, v0, v1, h) => { const a = up(u0) + h, b = up(u1) + h; face(m, [[u0, a, v1], [u1, b, v1], [u1, b, v0], [u0, a, v0]]); for (const [v, q] of [[v1, 1], [v0, -1]]) { const P = [[u0, a - h, v], [u1, b - h, v], [u1, b, v], [u0, a, v]]; face(m, q > 0 ? P : P.reverse()); } face(m, [[u0, a - h, v0], [u0, a - h, v1], [u0, a, v1], [u0, a, v0]]); face(m, [[u1, b - h, v1], [u1, b - h, v0], [u1, b, v0], [u1, b, v1]]); };
  for (const [a, b, c, d] of [[-16.3, -11.1, -15.9, -15.2], [-15.2, -8.6, -10.7, -9.2], [-15, -8.4, 9.6, 11.1], [-15.8, -11, 15.9, 16.7]]) { lay("cap", a - 0.2, b + 0.2, c - 0.2, d + 0.2, 0.12); lay("louver", a, b, c, d, 0.2); }
  lay("unit", -16.4, -14.9, -5.6, 6.2, 0.1); lay("path", -17.7, -17, -21, 24, 0.07);
  /* Gray walkways on the flat top. */
  for (const [a, b, c, d] of [[-4.3, -3.5, -13.9, 2.5], [-3.5, 4.6, -13.9, -13.2], [-3.5, 4.5, -7.8, -7.1], [-3.9, -3.1, 15.6, 18.2], [-3.1, 4.7, 17.8, 18.4]]) cub("path", a, b, c, d, RIDGE, RIDGE + 0.08);
  /* The roof house: a low block, and a stair house whose north side slopes down. */
  const RH = 133.2; cub("cream", U0 - 0.2, X1 + 0.02, 3.2, 15.1, RIDGE, RH, "bt"); flat("membrane", U0 - 0.2, X1 + 0.02, 3.2, 15.1, RH); for (const [a, b, c, d] of [[U0 - 0.2, X1, 3.2, 3.45], [U0 - 0.2, X1, 14.85, 15.1], [U0 - 0.2, U0 + 0.05, 3.45, 14.85]]) cub("cap", a, b, c, d, RH, RH + 0.25);
  { const a = U0 + 0.3, b = -0.5, n = 7.6, m = 10.4, s = 14.6, lo = 133.7, hi = 136.1; face("cream", [[a, lo, n], [a, RH, n], [a, RH, s], [a, hi, s], [a, hi, m]].slice(1).concat([[a, lo, n]])); face("cream", [[b, RH, s], [b, RH, n], [b, lo, n], [b, hi, m], [b, hi, s]]); rect(seg([a, s], [b, s]), "cream", 0, b - a, RH, hi); rect(seg([b, n], [a, n]), "cream", 0, b - a, RH, lo); face("cream", [[a, lo, n], [a, hi, m], [b, hi, m], [b, lo, n]]); flat("cap", a, b, m, s, hi); }
  for (const [m, a, b, c, d, y] of [["path", -4, -3.3, 3.8, 7.2, RH], ["path", -0.2, 0.5, 9.8, 14.4, RH], ["path", 0.5, 4.8, 13.7, 14.4, RH]]) cub(m, a, b, c, d, y, y + 0.08); cub("louver", 1.3, 5, 4, 6.3, RH, RH + 0.5);
  /* A round vent with a dark hood, a dark hatch and little boxes. */
  drum("unit", "dark", 1.6, -0.2, 1.2, RIDGE, 134.6); drum("dark", "dark", 1.6, -0.2, 0.75, 134.6, 135.9, 16); cub("unit", -2.8, -0.8, -5.6, -3.4, RIDGE, 133.7); cub("dark", -2.5, -1.1, -5.3, -3.7, 133.7, 133.9); cub("dark", -6.9, -5.8, -0.2, 0.9, up(-6.9) - 0.1, RIDGE + 0.5); cub("unit", 0.1, 1.1, -2.3, -1.6, RIDGE, 133); cub("unit", -3, -1.6, -1.2, -0.8, RIDGE, 132.8);

  /* The lower deck on the east, stained with rust in its north part, with a raised gutter ledge along LaSalle. */
  flat("rust", X1, 15.6, V0, 2, DECK, FULL); flat("membrane", X1, 15.6, 2, V1, DECK); cub("cap", 15.6, XE, V0, V1, DECK, 127.4, "bens"); cub("path", 16.1, 17.2, V0 + 0.6, V1 - 0.6, 127.4, 127.47);
  /* A cooling tower: a box on a steel stand with dark louvers and two round fans. */
  const cooler = (u0, u1, v0, v1, lo, hi, fans, r) => {
    cub("unit", u0, u1, v0, v1, lo, hi, ""); for (const F of [seg([u1, v1], [u1, v0]), seg([u0, v0], [u0, v1]), seg([u0, v1], [u1, v1]), seg([u1, v0], [u0, v0])]) for (let i = 0; i < 4; i++) { const y = lo + (hi - lo) * (0.12 + i * 0.2); strip(F, "louver", 0.3, F.L - 0.3, y, y + (hi - lo) * 0.11, 0.06); }
    for (const [u, v] of fans) drum("unit", "fan", u, v, r, hi, hi + 0.8, 28); for (const a of [u0, (u0 + u1) / 2 - 0.15, u1 - 0.3]) for (const b of [v0, (v0 + v1) / 2 - 0.15, v1 - 0.3]) cub("dark", a, a + 0.3, b, b + 0.3, DECK, lo, "bt");
  };
  cooler(6.5, 12.9, 2.8, 15.8, 127.3, 132.2, [[9.7, 6], [9.7, 12.5]], 2.65); cooler(7, 14.3, 18, 23.6, 126.9, 130, [[8.9, 20.9], [12.4, 20.9]], 1.55);
  /* Pipes and a small frame north of the cooling towers, and a pipe rack beside them. */
  for (const v of [-2, -1, 0.2]) cub("unit", 5.6, 13.4, v, v + 0.3, 127, 127.3, ""); for (const a of [6, 12.9]) cub("dark", a, a + 0.25, -2.1, 0.6, DECK, 127, "b"); cub("unit", 11.8, 12.8, -3, 0.4, 127.5, 128.5, ""); cub("dark", 12, 12.6, -2.6, 0, DECK, 127.5, "bt"); cub("unit", 13.6, 13.9, -1.9, 24, 126.6, 126.9, ""); for (const v of [3, 8, 13, 18, 23.6]) cub("dark", 13.6, 13.9, v, v + 0.3, DECK, 126.6, "bt");

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "180 North LaSalle, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to match the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = NORTH_LASALLE_180_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
