/*
 * LaSalle-Wacker Building, 221 N LaSalle St, Chicago, at the southeast corner of LaSalle and Wacker, as it stands today. Exterior only.
 * An Art Deco office tower finished in 1930, 41 stories. Below 82 m the plan is an H with light courts to the north and south; a stepped tower stands on the crossbar.
 *
 * Wacker (north) and LaSalle (west) are street fronts. The south wall faces an alley, and the east wall a narrow gap.
 *
 * Measured: outline (OpenStreetMap way 124873924); courts, wing roofs 82 and 85.5 m, tower steps 131.5, 135, 143 and 147 m (2022 LiDAR); roof parts (2025 aerial).
 * Published: 156.06 m to the top of the spire, which the photos bear out. (A 165.51 m tip is also published; the photos show nothing that tall.)
 * Scaled from photos of 2008 to 2016: window columns and rows, dark panels, tower corners and their 128 m step, base arches, lantern and spire; about 0.5 m.
 * Assumed: the south, east and south court walls; the LaSalle front below about 40 m, its arches and doors; the Wacker doors; depths; aging; small roof parts.
 * Left out: lettering, signs, flags, the fire escape. Relief is plain ribs and angular patterns.
 * Replaces OpenStreetMap way 124873924. Sources and licenses: lasalle-wacker-building.md. 33,945 triangles, 23 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk. Inside the builder, u runs east along Wacker and v south along LaSalle, turned TURN from true.
 */
export const LASALLE_WACKER_CENTRE = [-87.6320028, 41.8865139];
export const LASALLE_WACKER_BBOX = [-87.632265, 41.886306, -87.631742, 41.886744];   // west, south, east, north: the Wacker canopy included

const M_LAT = 111070;
const TURN = 0.0084;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6317504,41.886718],[-87.6317501,41.8866912],[-87.6317494,41.8866206],[-87.631746,41.886319],[-87.6317459,41.8863128],[-87.6318635,41.8863121],[-87.6322553,41.8863098],[-87.6322566,41.8864309],[-87.6322579,41.8865513],[-87.6322593,41.886678],[-87.6322598,41.8867149],[-87.6322145,41.8867152],[-87.6321548,41.8867156],[-87.6319199,41.886717],[-87.631882,41.8867172],[-87.6318306,41.8867176],[-87.6317907,41.8867178],[-87.6317504,41.886718]];
/* The outline in the turned frame; the two courts; where the southeast wing ends above the base. */
const W = -21.1, E = 21.1, N = -22.5, S = 22.5, NW = -7.7, NE = 7.1, SW = -4.1, SE = 7.7, SEND = 16.5;
/* Levels: the fluted base, the low roofs in the courts, the wings, their higher inner part. */
const FLUTE = 8.2, LOW = 12, RIM = 12.9, WING = 82, WRIM = 82.9, ATTIC = 85.5, ARIM = 86.1;
/* Window middles, from the top: 15 tower floors, the wings' 20 floors, and the row over the base. */
const TOP_ROW = 133.05, TOWER_ROWS = Array.from({ length: 15 }, (_, i) => 129.7 - i * 3.353), WING_ROWS = Array.from({ length: 20 }, (_, i) => 79.4 - i * 3.44), LAST = 9.6;
/* The tower's middle, east to west. */
const AX = -0.3;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function laSalleWackerBuildingFootprints(origin = LASALLE_WACKER_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildLaSalleWacker({ THREE, origin = LASALLE_WACKER_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Eight courses of four blocks, each a slightly different tone, with thin joints and faint streaks of grime. */
  const blocks = (base, joint, vary, line = 2) => canvas(1024, 1024, (g, w) => {
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) {
      const x = i * 256 + (r % 2) * 128, y = r * 128, q = ((i + 4) % 4) * 7 + r * 31; g.fillStyle = tone([base[0] + (hash(q + 3) - 0.5) * 5, base[1], base[2] - (hash(q + 5) - 0.5) * 6], (hash(q) - 0.5) * vary); g.fillRect(x, y, 256, 128);
      g.fillStyle = joint; g.fillRect(x, y, 256, line); g.fillRect(x, y, line, 128);
    }
    for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(84,68,50,0.035)"; g.fillRect(hash(i) * w, hash(i + 50) * w, 20 + hash(i + 9) * 90, 100 + hash(i + 7) * 260); }
  });
  /* Four windows side by side: a blue-gray frame, sky above, a drawn shade and a low sill rail. */
  const sash = canvas(1024, 384, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = g.createLinearGradient(x, 0, x + 140, h); s.addColorStop(0, tone([112, 136, 156], hash(i) * 26)); s.addColorStop(0.6, tone([72, 90, 106], hash(i + 4) * 22)); s.addColorStop(1, tone([86, 100, 112], hash(i + 8) * 20)); g.fillStyle = s; g.fillRect(x, 0, 256, h);
      g.fillStyle = "rgba(200,206,206," + (0.25 + hash(i + 3) * 0.35) + ")"; g.fillRect(x, 0, 256, 40 + hash(i * 3 + 1) * 110);
      g.fillStyle = "#56646e"; for (const q of [0, 242]) g.fillRect(x + q, 0, 14, h); g.fillRect(x, 0, 256, 14); g.fillRect(x, h - 18, 256, 18); g.fillRect(x, h * 0.68, 256, 9);
    }
  });
  /* Shop glass with thin dark frames, three lights wide. */
  const pane = canvas(768, 512, (g, w, h) => { for (let i = 0; i < 3; i++) { const x = i * 256, s = g.createLinearGradient(x, 0, x + 150, h); s.addColorStop(0, "#6f7d86"); s.addColorStop(0.6, tone([74, 80, 82], hash(i) * 20)); s.addColorStop(1, "#6a665c"); g.fillStyle = s; g.fillRect(x, 0, 256, h); g.fillStyle = "#2a2826"; g.fillRect(x, 0, 12, h); g.fillRect(x + 244, 0, 12, h); g.fillRect(x, 0, 256, 14); g.fillRect(x, h - 14, 256, 14); g.fillRect(x, 150, 256, 10); } });
  /* The dark metal panels between windows: four squares in low relief around a small boss. */
  const spandrel = canvas(256, 256, (g) => { g.fillStyle = "#35312f"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#57504b"; g.lineWidth = 8; g.strokeRect(14, 14, 228, 228); for (const x of [40, 140]) for (const y of [40, 140]) { g.strokeRect(x, y, 76, 76); g.fillStyle = "#463f3b"; g.fillRect(x + 20, y + 20, 36, 36); } g.fillStyle = "#6a615a"; g.fillRect(114, 114, 28, 28); });
  /* The base's fluted stone: upright grooves, one repeat 1.6 m wide. */
  const flute = canvas(512, 512, (g, w) => { for (let i = 0; i < 4; i++) { const x = i * 128, s = g.createLinearGradient(x, 0, x + 128, 0); for (const [q, c] of [[0, "#8d8172"], [0.14, "#c6b9a5"], [0.5, "#bbae9a"], [0.86, "#a89b88"], [1, "#83776a"]]) s.addColorStop(q, c); g.fillStyle = s; g.fillRect(x, 0, 128, w); } g.fillStyle = "rgba(90,78,66,0.35)"; g.fillRect(0, 0, w, 4); g.fillRect(0, 256, w, 4); for (let i = 0; i < 20; i++) { g.fillStyle = "rgba(74,62,50,0.05)"; g.fillRect(hash(i) * w, hash(i + 40) * w, 60, 200); } });
  /* The metal grille over the tall base windows: a fan of angular bars. */
  const grille = canvas(256, 128, (g, w, h) => { g.fillStyle = "#4c4a46"; g.fillRect(0, 0, w, h); g.strokeStyle = "#a59c8c"; g.lineWidth = 7; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0, 20 + i * 26); g.lineTo(64, 6 + i * 26); g.lineTo(128, 40 + i * 26); g.lineTo(192, 6 + i * 26); g.lineTo(256, 20 + i * 26); g.stroke(); } g.strokeRect(3, 3, w - 6, h - 6); });
  /* A pair of glazed bronze doors. */
  const door = canvas(256, 384, (g) => { g.fillStyle = "#8a6d42"; g.fillRect(0, 0, 256, 384); for (const x of [0, 128]) { g.fillStyle = "#2a2e32"; g.fillRect(x + 20, 24, 88, 310); g.fillStyle = "#a58452"; g.fillRect(x + 20, 200, 88, 12); } g.fillStyle = "#4d3b22"; g.fillRect(125, 0, 6, 384); });
  /* Black louvers in a metal grid. */
  const louver = canvas(256, 256, (g) => { g.fillStyle = "#1d1d1d"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#3a3632"; for (let y = 8; y < 256; y += 16) g.fillRect(0, y, 256, 5); g.fillStyle = "#5b4f46"; for (const x of [0, 82, 164, 248]) g.fillRect(x, 0, 8, 256); g.fillRect(0, 120, 256, 10); });
  /* A roof covering: patches of slightly different tone, stains and thin seams. */
  const grid = (base, line, nx, ny, vary) => canvas(512, 512, (g, w) => {
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { g.fillStyle = tone(base, (hash(i * 13 + j * 7 + 1) - 0.5) * vary); g.fillRect(i * w / nx, j * w / ny, w / nx + 1, w / ny + 1); }
    for (let i = 0; i < 40; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(80,80,72,0.06)" : "rgba(255,255,250,0.07)"; g.fillRect(hash(i + 7) * w, hash(i + 21) * w, 20 + hash(i + 3) * 90, 20 + hash(i + 13) * 90); }
    g.fillStyle = line; for (let i = 0; i < nx; i++) g.fillRect(i * w / nx, 0, 2, w); for (let j = 0; j < ny; j++) g.fillRect(0, j * w / ny, w, 2);
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(blocks([197, 186, 169], "rgba(100,88,74,0.3)", 16), 0xffffff, 0.92), side: mat(blocks([187, 176, 159], "rgba(100,90,76,0.3)", 18, 3), 0xffffff, 0.94), trim: mat(null, 0xcec2af, 0.9), sunk: mat(null, 0x857a6b, 0.94), rib: mat(null, 0xbdb09b, 0.92), flute: mat(flute, 0xffffff, 0.92), coping: mat(null, 0xc4b9a7, 0.92),
    sash: mat(sash, 0xffffff, 0.5, 0.05), pane: mat(pane, 0xffffff, 0.5, 0.05), spandrel: mat(spandrel, 0xffffff, 0.7, 0.1), grille: mat(grille, 0xffffff, 0.7, 0.1), door: mat(door, 0xffffff, 0.6, 0.15), bronze: mat(null, 0x7d643f, 0.6, 0.15), louver: mat(louver, 0xffffff, 0.8), iron: mat(null, 0x34322f, 0.7, 0.1),
    white: mat(grid([222, 220, 212], "rgba(150,150,144,0.3)", 4, 2, 7), 0xffffff, 0.92), pale: mat(grid([184, 180, 168], "rgba(120,118,108,0.3)", 3, 3, 16), 0xffffff, 0.95), gray: mat(grid([122, 126, 122], "rgba(84,86,82,0.35)", 3, 3, 12), 0xffffff, 0.95), dark: mat(grid([86, 90, 84], "rgba(60,62,58,0.35)", 3, 3, 12), 0xffffff, 0.95), green: mat(grid([124, 130, 84], "rgba(98,104,62,0.3)", 5, 5, 26), 0xffffff, 0.97),
    metal: mat(null, 0x9da19f, 0.75, 0.1), house: mat(null, 0xcfcbc0, 0.92), spire: mat(null, 0xdfe0dc, 0.65, 0.1),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { stone: [4.8, 5.2], side: [4.8, 5.2], flute: [1.6, 4], white: [8, 8], pale: [6, 6], gray: [5, 5], dark: [5, 5], green: [5, 5], louver: [3.2, 4.4] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat convex face, corners counterclockwise from outside; uv has a pair for each corner. */
  const face = (m, pts, uv) => {
    const n = [0, 0, 0], h = heap[m] ??= { pos: [], nor: [], uv: [] };
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(...n) || 1, k = n.map((v) => v / l);
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { h.pos.push(...pts[j]); h.nor.push(...k); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* A wall's own frame, from its left end a to its right end b as seen from outside. at(s, y, d): s metres from the left, y up, d out; pos(q): metres from the left for a map position q (u or v). */
  const seg = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
    return { L, at: (s, y, d = 0) => [a[0] + dx * s - dz * d, y, a[1] + dz * s + dx * d], pos: (q) => Math.abs(q - (Math.abs(dx) > 0.5 ? a[0] : a[1])) };
  };
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A flat rectangle on a wall, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv) => face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? span(m, s0, s1, y0, y1));
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom), k (back). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb", uv) => {
    const p = F.at;
    if (faces.includes("f")) rect(F, m, s0, s1, y0, y1, d1, uv);
    if (faces.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], span(m, d0, d1, y0, y1));
    if (faces.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], span(m, d0, d1, y0, y1));
    if (faces.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)], span(m, s0, s1, d0, d1));
    if (faces.includes("k")) face(m, [p(s1, y0, d0), p(s0, y0, d0), p(s0, y1, d0), p(s1, y1, d0)], span(m, s0, s1, y0, y1));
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


  /* Walls by the way they face: a map line and the stretch along it. */
  const north = (v, u0, u1) => seg([u1, v], [u0, v]), south = (v, u0, u1) => seg([u0, v], [u1, v]), west = (u, v0, v1) => seg([u, v0], [u, v1]), east = (u, v0, v1) => seg([u, v1], [u, v0]);

  /* ---------- window walls ---------- */
  let pick = 0; const H = 0.97;                                    // half a window's height
  /*
   * A wall from y0 to y1 cut by window columns [map position, width, slot]. In a slot, neighboring rows that share a group (from group(y); null stands alone) sit in one tall
   * recess with dark metal panels between them. The rest are separate windows, with sills when sill is true.
   */
  const shaft = (F, m, y0, y1, columns, all, group = () => null, sill = true) => {
    const rows = all.filter((y) => y - H > y0 + 0.05 && y + H < y1 - 0.05).sort((a, b) => a - b), cols = columns.map(([q, w, slot]) => [F.pos(q), w, slot]).sort((a, b) => a[0] - b[0]);
    let s = 0; for (const [c, w, slot] of cols) {
      const a = c - w / 2, b = c + w / 2; rect(F, m, s, a, y0, y1); s = b;
      const list = []; for (const y of rows) { const k = slot ? group(y) : null, l = list[list.length - 1]; if (k && l && l.k === k) l.ys.push(y); else list.push({ k, ys: [y] }); }
      let y = y0; for (const { ys } of list) {
        const lo = ys[0] - H, hi = ys[ys.length - 1] + H, deep = ys.length > 1 ? 0.42 : 0.26; rect(F, m, a, b, y, lo); jambs(F, "sunk", a, b, lo, hi, deep); y = hi;
        ys.forEach((q, i) => { glass(F, "sash", a, b, q - H, q + H, -deep, ++pick); if (i) box(F, "spandrel", a, b, ys[i - 1] + H, q - H, -deep, -0.24, "ftb", [[0, 0], [1, 0], [1, 1], [0, 1]]); });
        if (sill && ys.length < 2) box(F, "trim", a - 0.06, b + 0.06, lo - 0.16, lo - 0.01, 0, 0.07, "ftb");
      }
      rect(F, m, a, b, y, y1);
    }
    rect(F, m, s, F.L, y0, y1);
  };
  const ROWS = [...WING_ROWS, LAST], wing = (y) => y > WING_ROWS[2] + 1 || y < 11 ? null : y > WING_ROWS[5] + 1 ? "high" : "low", core = (y) => y > 128 ? null : "core";
  const plain = (a, b, n, w = 1.2) => Array.from({ length: n }, (_, i) => [a + (i + 0.5) * (b - a) / n, w]);

  /* ---------- the wings ---------- */
  const five = (u0) => [[2.05, 1.15], [4.45, 1.3, 1], [6.8, 1.3, 1], [9.15, 1.3, 1], [11.6, 1.15]].map(([q, w, k]) => [u0 + q, w, k]);
  const FRONT = [-20.2, -18, -14.3, -5.6, 5.6, 14.3, 18, 20.2].map((q) => [q, 1.15]).concat([-11.5, -8.9, -2.7, 0, 2.7, 8.9, 11.5].map((q) => [q, 1.3, 1]));
  const fronts = [[north(N, W, NW), five(W - 0.15)], [north(N, NE, E), five(NE + 0.15)], [west(W, N, S), FRONT]];
  for (const [F, cols] of fronts) {
    shaft(F, "stone", FLUTE, WRIM, cols, ROWS, wing);
    /* The attic: a ledge under the top floor, a carved band as plain ribs beside the windows below it, and small vents above. */
    const at = cols.map(([q, , k]) => [F.pos(q), k]); box(F, "trim", 0, F.L, 77.45, 77.75, 0, 0.12, "ftblr"); box(F, "trim", 0, F.L, RIM - 0.1, RIM + 0.12, 0, 0.08, "ftblr"); box(F, "trim", 0, F.L, WING_ROWS[5] + 1.3, WING_ROWS[5] + 1.5, 0, 0.05, "ftb");
    for (const [c] of at) { box(F, "iron", c - 0.5, c + 0.5, 80.95, 81.2, 0, 0.03, "f"); box(F, "trim", c - 0.62, c + 0.62, 80.8, 80.92, 0, 0.07, "ftb"); }
    for (const [c, k] of at) if (k) for (const d of [-1.3, -1.05, 1.05, 1.3]) if (!at.some(([o]) => o !== c && Math.abs(o - c - d) < 0.75)) box(F, "rib", c + d - 0.07, c + d + 0.07, 75, 77.45, 0, 0.1, "flrb");
  }
  /* The small stepped ornament over the middle of each front. */
  const crest = (F, s) => { box(F, "trim", s - 0.8, s + 0.8, WRIM - 0.7, WRIM + 0.5, -0.4, 0.15, "flrtbk"); box(F, "trim", s - 0.35, s + 0.35, WRIM + 0.5, WRIM + 1.2, -0.3, 0.08, "flrtk"); };
  crest(fronts[0][0], 6.7); crest(fronts[1][0], 7.1); crest(fronts[2][0], 22.5);
  /* The north court's sides, in pairs of windows. */
  const pairs = [-20.4, -18.7, -15.8, -14.1].map((q) => [q, 1.1]);
  for (const F of [east(NW, N, -12), west(NE, N, -12)]) shaft(F, "stone", LOW, WRIM, pairs, WING_ROWS, undefined, false);
  /* The south court, the south ends, and the east side. */
  shaft(east(SW, 7, S), "side", LOW, WRIM, plain(7, S, 6), WING_ROWS, undefined, false); shaft(west(SE, 7, SEND), "side", LOW, ARIM, plain(7, SEND, 4), WING_ROWS, undefined, false);
  shaft(south(S, W, SW), "side", LOW + 0.9, WRIM, plain(W, SW, 6), WING_ROWS); shaft(south(SEND, SE, E), "side", LOW, ARIM, plain(SE, E, 5), WING_ROWS);
  shaft(east(E, N, -12.9), "side", LOW, WRIM, plain(N, -12.9, 4), WING_ROWS, undefined, false); shaft(east(E, -12.9, SEND), "side", LOW, ARIM, plain(-12.9, SEND, 11), WING_ROWS, undefined, false);
  /* The tower's south wall down in the court. */
  shaft(south(7, SW, SE), "side", LOW, ATTIC, [[AX - 1.3, 1.25, 1], [AX + 1.3, 1.25, 1], [3.5, 1.2], [5.2, 1.2]], WING_ROWS, core, false);

  /* ---------- the wings' roofs ---------- */
  const roof = (m, u0, u1, v0, v1, y) => flat(m, u0, u1, v0, v1, y);
  roof("gray", W, NW, N, -16.3, WING); roof("pale", W, -15.7, -16.3, S, WING); roof("pale", -15.7, SW, 15.6, S, WING); roof("gray", NE, E, N, -12.9, WING);
  roof("gray", -15.7, NW, -16.3, -11.4, ATTIC); roof("pale", -15.7, SW, -11.4, 15.6, ATTIC); roof("white", NE, 14, -16.3, -12.9, ATTIC); roof("white", NE, E, -12.9, SEND, ATTIC); roof("pale", SW, NE, 5, 7, ATTIC);
  /* The higher inner roofs' own walls. */
  for (const [F, y0] of [[west(-15.7, -16.3, 15.6), WING], [north(-16.3, -15.7, NW), WING], [south(15.6, -15.7, SW), WING], [north(-16.3, NE, 14), WING], [east(14, -16.3, -12.9), WING], [north(-12.9, 14, E), WING], [east(NW, -16.3, -12), WRIM], [west(NE, -16.3, -12), WRIM], [east(SW, 7, 15.6), WRIM]]) rect(F, "stone", 0, F.L, y0, ARIM);
  /* Parapets, just inside the walls: [u0, u1, v0, v1]. */
  const t = 0.42, lip = (y0, y1, list) => { for (const [a, b, c, d] of list) block("coping", a, b, c, d, y0, y1 + 0.02); };
  lip(WING, WRIM, [[W + 0.02, W + t, N + 0.02, S - 0.02], [W + t, NW - 0.02, N + 0.02, N + t], [NW - t, NW - 0.02, N + t, -16.4], [W + t, SW - 0.02, S - t, S - 0.02], [SW - t, SW - 0.02, 15.7, S - t], [NE + 0.02, E - 0.02, N + 0.02, N + t], [NE + 0.02, NE + t, N + t, -16.4], [E - t, E - 0.02, N + t, -13]]);
  lip(ATTIC, ARIM, [[-15.68, -15.7 + t, -16.28, 15.58], [-15.7 + t, NW - 0.02, -16.28, -16.3 + t], [NW - t, NW - 0.02, -16.3 + t, -12.02], [-15.7 + t, SW - 0.02, 15.6 - t, 15.58], [SW - t, SW - 0.02, 7.02, 15.6 - t], [NE + 0.02, 13.98, -16.28, -16.3 + t], [NE + 0.02, NE + t, -16.3 + t, -12.02], [14 - t, 13.98, -16.3 + t, -12.9], [14, E - 0.02, -12.88, -12.9 + t], [E - t, E - 0.02, -12.9 + t, SEND - 0.02], [SE + 0.02, E - t, SEND - t, SEND - 0.02], [SE + 0.02, SE + t, 7.02, SEND - t]]);
  /* Planted strips on the west roof, seen in the aerial. */
  block("metal", W + 0.9, -16.3, -7.4, 5.2, WING, WING + 0.12, "green"); block("metal", -17.6, -16.4, -16.8, -9, WING, WING + 0.12, "green");
  /* Roof units, vents and hatches. */
  const unit = (u0, u1, v0, v1, y, h, fans = 1) => { block("house", u0, u1, v0, v1, y, y + h, "metal"); const long = u1 - u0 > v1 - v0, r = Math.min(u1 - u0, v1 - v0) * 0.34; for (let i = 0; i < fans; i++) { const k = (i + 0.5) / fans; drum("iron", long ? u0 + (u1 - u0) * k : (u0 + u1) / 2, long ? (v0 + v1) / 2 : v0 + (v1 - v0) * k, r, y + h, y + h + 0.08, 12); } };
  unit(17.6, 18.8, 8.2, 10.4, ATTIC, 1.1, 2); unit(14.3, 15.3, 11.8, 13.4, ATTIC, 0.9); unit(-18.6, -16.8, -20.6, -18.6, WING, 1.2); unit(-13, -10.6, -14.8, -13.2, ATTIC, 1.1, 2); unit(17.4, 19.2, -18.4, -16.2, WING, 1.3, 2);
  for (const [u, v, y] of [[9.7, 13, ATTIC], [16.6, 5.8, ATTIC], [19, 2.4, ATTIC], [16.8, -3.6, ATTIC], [18.6, -8.6, ATTIC], [-8.6, 12, ATTIC], [-12.6, 9.4, ATTIC], [-19.2, 16.4, WING], [-10, 19, WING], [10.4, -19.4, WING], [-10.6, -18.4, WING]]) drum("metal", u, v, 0.28, y, y + 0.7, 10);
  /* The low roofs in the courts, with their parapets. */
  roof("dark", NW, NE, N, -10.9, LOW); block("trim", NW, NE, N + 0.02, N + 0.55, LOW, RIM + 0.02, "coping"); roof("dark", SW, SE, 7, SEND, LOW); roof("dark", SW, E, SEND, S, LOW); block("coping", SW, E - t, S - t, S - 0.02, LOW, RIM); block("coping", E - t, E - 0.02, SEND + 0.02, S - 0.02, LOW, RIM);
  unit(-1.4, 1.6, 10.4, 12.6, LOW, 1.7, 2); unit(3.4, 5.2, 13.2, 15, LOW, 1.3); unit(11, 14, 18.6, 20.6, LOW, 1.5, 2); unit(-5.4, -3.4, -17.6, -15.8, LOW, 1.2); drum("metal", 3.2, -15, 0.3, LOW, LOW + 0.9, 10); drum("metal", -1.6, -19, 0.25, LOW, LOW + 0.7, 10);

  /* ---------- the tower ---------- */
  const PAV = 131.6, STEP = 128, BODY = 135, BRIM = 135.7, BAR = 143.4, CROWN = 146.8;
  /* Half widths of the lower corners, the body and the crossing bar; and where each faces north and south. */
  const T1 = [AX - 13.4, AX + 13.4, -11.4, 6.4], T2 = [AX - 12.6, AX + 12.6, -10.9, 5.9], T3 = [AX - 14.1, AX + 14.1, -6, 0.6];
  /* Upright ribs on the corners, stopping under a small cap. */
  const ribs = (F, q, y0, y1) => { const c = F.pos(q); for (const d of [-0.66, -0.22, 0.22, 0.66]) box(F, "rib", c + d - 0.11, c + d + 0.11, y0, y1, 0, 0.13, "flrtb"); };
  for (const g of [-1, 1]) {
    const face0 = g < 0 ? north : south, v = (T) => g < 0 ? T[2] : T[3], front = g < 0 ? -12 : 7, foot = g < 0 ? LOW : ATTIC, rows = g < 0 ? [...TOWER_ROWS, ...WING_ROWS] : TOWER_ROWS;
    /* The middle, two columns of windows with dark panels, rising past the bays beside it. */
    const mid = face0(v(T2), AX - 2.7, AX + 2.7); shaft(mid, "stone", foot, BRIM, [[AX - 1.3, 1.25, 1], [AX + 1.3, 1.25, 1]], [TOP_ROW, ...rows], core); box(mid, "rib", 2.5, 2.9, foot, 127.4, 0, 0.12, "flrt");
    for (const h of [-1, 1]) {
      const [a, b] = h < 0 ? [AX - 7.4, AX - 2.7] : [AX + 2.7, AX + 7.4];
      /* A projecting bay with pairs of windows. */
      const F = face0(front, a, b); shaft(F, "stone", foot, PAV, [[AX + h * 3.95, 1.2], [AX + h * 5.75, 1.2]], rows); box(F, "rib", F.pos(AX + h * 4.85) - 0.14, F.pos(AX + h * 4.85) + 0.14, foot, PAV - 0.8, 0, 0.08, "flrt");
      const [c, d] = g < 0 ? [front, v(T2)] : [v(T2), front]; for (const R of [west(a, c, d), east(b, c, d)]) rect(R, "stone", 0, R.L, foot, PAV); flat("coping", a, b, c, d, PAV); shaft(face0(v(T2), a, b), "stone", PAV, BRIM, [[AX + h * 3.95, 1.2], [AX + h * 5.75, 1.2]], [TOP_ROW], undefined, false);
      /* The outer window column, with the ribbed corner beside it, on the lower corner block and the body above. */
      const [p, q] = h < 0 ? [T1[0], a] : [b, T1[1]], L = face0(v(T1), p, q); shaft(L, "stone", ATTIC, STEP, [[AX + h * 9.1, 1.2]], TOWER_ROWS); ribs(L, AX + h * 11.6, ATTIC + 0.4, STEP - 1.4);
      const [r, s] = h < 0 ? [T2[0], a] : [b, T2[1]], U = face0(v(T2), r, s); shaft(U, "stone", STEP, BRIM, [[AX + h * 9.1, 1.2]], [TOP_ROW, 129.7]); ribs(U, AX + h * 11.3, STEP + 0.3, BRIM - 1);
    }
  }
  for (const h of [-1, 1]) {
    const side = h < 0 ? west : east, u = (T) => h < 0 ? T[0] : T[1];
    for (const [c, d, q, k] of [[T1[2], T3[2], -8, -10.4], [T3[3], T1[3], 2.6, 5.2]]) {
      /* Either side of the bar: one window column and ribs, on the lower corner and above it. */
      const F = side(u(T1), c, d); shaft(F, "stone", ATTIC, STEP, [[q, 1.2]], TOWER_ROWS); ribs(F, k, ATTIC + 0.4, STEP - 1.4);
      const U = side(u(T2), Math.max(c, T2[2]), Math.min(d, T2[3])); shaft(U, "stone", STEP, BRIM, [[q, 1.2]], [TOP_ROW, 129.7]); ribs(U, k + (k < 0 ? 0.25 : -0.25), STEP + 0.3, BRIM - 1);
    }
    /* The end of the bar: a pair of windows a floor, and the big black louver near the top. */
    const B = side(u(T3), T3[2], T3[3]); shaft(B, "stone", ATTIC, 135.2, [[-3.55, 1.15], [-1.85, 1.15]], [TOP_ROW, ...TOWER_ROWS]); wall(B, "stone", 0, B.L, 135.2, BAR, 0, [[1.8, 4.8, 136.8, 141.4, 0.5]]); rect(B, "louver", 1.8, 4.8, 136.8, 141.4, -0.5, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    const [a, b] = h < 0 ? [T3[0], T2[0]] : [T2[1], T3[1]]; for (const F of [north(T3[2], a, b), south(T3[3], a, b)]) rect(F, "stone", 0, F.L, ATTIC, BODY);
  }
  flat("coping", T1[0], T1[1], T1[2], T1[3], STEP); flat("pale", T2[0], T2[1], T2[2], T2[3], BODY);
  const frame = ([a, b, c, d], y0, y1) => lip(y0, y1, [[a + 0.02, b - 0.02, c + 0.02, c + t], [a + 0.02, b - 0.02, d - t, d - 0.02], [a + 0.02, a + t, c + t, d - t], [b - t, b - 0.02, c + t, d - t]]);
  for (const [a, b] of [[T2[0], T2[1]]]) lip(BODY, BRIM, [[a + 0.02, b - 0.02, T2[2] + 0.02, T2[2] + t], [a + 0.02, b - 0.02, T2[3] - t, T2[3] - 0.02], [a + 0.02, a + t, T2[2] + t, T3[2] - 0.02], [a + 0.02, a + t, T3[3] + 0.02, T2[3] - t], [b - t, b - 0.02, T2[2] + t, T3[2] - 0.02], [b - t, b - 0.02, T3[3] + 0.02, T2[3] - t]]);
  /* The bar above the roof: three tall slits in the middle, small vents and ribs toward the ends. */
  for (const F of [north(T3[2], T3[0], T3[1]), south(T3[3], T3[0], T3[1])]) {
    const c = F.L / 2; wall(F, "stone", 0, F.L, BODY, BAR, 0, [-1.7, 0, 1.7].map((q) => [c + q - 0.4, c + q + 0.4, 137.2, 141.6, 0.4])); for (const q of [-1.7, 0, 1.7]) rect(F, "louver", c + q - 0.4, c + q + 0.4, 137.2, 141.6, -0.4);
    for (const q of [-11.6, -5.6, 5.6, 11.6]) { box(F, "trim", c + q - 0.4, c + q + 0.4, 139.6, 141.6, 0, 0.07, "flrtb"); rect(F, "iron", c + q - 0.2, c + q + 0.2, 139.9, 141.3, 0.13); } for (const q of [-9.2, -8.6, -8, 8, 8.6, 9.2]) box(F, "rib", c + q - 0.13, c + q + 0.13, 139, 142.4, 0, 0.1, "flrtb");
  }
  flat("pale", ...T3, BAR - 0.8); frame(T3, BAR - 0.8, BAR);
  /* The crown block, with blank panels, then the round lantern of rings and posts and its spire. */
  const C = [AX - 4.6, AX + 4, T3[2] + 0.25, T3[3] - 0.25]; block("stone", ...C, BAR - 0.8, CROWN, "pale"); frame(C, CROWN, CROWN + 0.35); for (const F of sides(...C)) for (let i = 0, n = F.L > 7 ? 3 : 2; i < n; i++) { const s = (i + 0.5) * F.L / n; box(F, "trim", s - 0.9, s + 0.9, 145, 145.9, 0, 0.07, "flrtb"); }
  const cu = AX - 0.4, cv = -2.7; drum("stone", cu, cv, 1.7, CROWN, 147.4, 16, "coping"); drum("house", cu, cv, 0.85, 147.4, 150.3, 12);
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; drum("spire", cu + 1.3 * Math.cos(a), cv + 1.3 * Math.sin(a), 0.07, 147.4, 150.2, 5); }
  for (const [y, r] of [[148, 1.45], [148.8, 1.45], [149.6, 1.4], [150.2, 1.25]]) { drum("spire", cu, cv, r, y, y + 0.14, 16); const R = Array.from({ length: 16 }, (_, i) => [cu + r * Math.cos(i * Math.PI / 8), y, cv + r * Math.sin(i * Math.PI / 8)]); face("spire", R); }
  /* The tapering spire: two eight-sided cones, one over the other. */
  const cone = (r0, r1, y0, y1) => { for (let i = 0; i < 8; i++) { const p = (k, r, y) => [cu + r * Math.cos(k * Math.PI / 4), y, cv - r * Math.sin(k * Math.PI / 4)]; face("spire", r1 ? [p(i, r0, y0), p(i + 1, r0, y0), p(i + 1, r1, y1), p(i, r1, y1)] : [p(i, r0, y0), p(i + 1, r0, y0), p(0, 0, y1)]); } };
  cone(0.95, 0.42, 150.34, 151.5); cone(0.42, 0.24, 151.5, 155.4); cone(0.24, 0, 155.4, 156.06);
  /* Roof parts on the tower: hatch, units and thin antennas. */
  unit(5.4, 8, -4.8, -2.9, BAR - 0.8, 1.2, 2); unit(9.4, 11.8, -2.4, -0.4, BAR - 0.8, 1.1); block("house", -11.4, -7.6, -4.4, -1.2, BAR - 0.8, BAR - 0.35, "metal"); for (const [u, v, y] of [[-10.4, -9.6, BODY], [9.2, -9.4, BODY], [6.4, 4.4, BODY]]) { drum("metal", u, v, 0.4, BODY, BODY + 0.4, 8); drum("metal", u, v, 0.06, y + 0.4, y + 3.2, 5); }

  /* ---------- the base ---------- */
  /* The row of windows across the foot of the north court. */
  const foot = north(N, NW, NE); shaft(foot, "stone", FLUTE, RIM, [-6.1, -3.7, -1.3, 1.1, 3.5, 5.9].map((u) => [u, 1.15]), [LAST]); box(foot, "trim", 0, foot.L, RIM - 0.25, RIM + 0.05, 0, 0.14, "ftblr");
  /*
   * A fluted street wall with bays [middle, width, kind], in metres from its left end. Each bay has a low shop window and a tall window over it with an arched head and a metal
   * grille. Kind 1 is a doorway below; kind 2 is a tall entrance with no shop window.
   */
  const arcade = (F, bays) => {
    const SPRING = 6.55, HEAD = 7.25, D = 0.5, up = [], down = [];
    for (const [c, w, k] of bays) { up.push([c - w / 2, c + w / 2, k === 2 ? 3.4 : 3.75, HEAD, D, k === 2]); down.push([c - w / 2, c + w / 2, k ? 0.02 : 0.55, k === 2 ? 3.4 : 2.95, D, k]); }
    wall(F, "flute", 0, F.L, 0, 3.4, 0, down, "trim"); wall(F, "flute", 0, F.L, 3.4, FLUTE, 0, up, "trim"); box(F, "sunk", 0, F.L, 0, 0.35, 0, 0.06, "flrt");
    box(F, "trim", 0, F.L, FLUTE - 0.12, FLUTE + 0.12, 0, 0.1, "ftblr");
    for (const [c, w, k] of bays) {
      const a = c - w / 2, b = c + w / 2, n = 10, uv = [[0, 0], [1, 0], [1, 1], [0, 1]];
      /* The arched head: thin wall pieces in the opening's upper corners. */
      const arc = Array.from({ length: n + 1 }, (_, i) => { const x = i / n * 2 - 1; return [c + x * w / 2, SPRING + (HEAD - SPRING) * Math.sqrt(1 - x * x)]; });
      for (let i = 0; i < n; i++) { const [p, q] = [arc[i], arc[i + 1]]; face("trim", [F.at(...p, -0.06), F.at(...q, -0.06), F.at(q[0], HEAD, -0.06), F.at(p[0], HEAD, -0.06)]); face("sunk", [F.at(...p, -D), F.at(...q, -D), F.at(...q, -0.06), F.at(...p, -0.06)]); }
      rect(F, "pane", a, b, k === 2 ? 3.4 : 3.75, 5.9, -D, uv); rect(F, "grille", a, b, 5.9, HEAD, -D, uv); box(F, "iron", a, b, 5.82, 5.95, -D, -D + 0.1, "ftb"); for (const q of [0.22, 0.78]) box(F, "iron", a + w * q - 0.05, a + w * q + 0.05, k === 2 ? 3.4 : 3.75, 5.82, -D, -D + 0.1, "flr");
      if (!k) rect(F, "pane", a, b, 0.55, 2.95, -D, uv);
      else { const top = k === 2 ? 3.4 : 2.95, m = Math.max(1, Math.round(w / 1.9)); rect(F, "bronze", a, b, 0.02, top, -D); for (let i = 0; i < m; i++) { const s = a + (i + 0.5) * w / m; rect(F, "door", s - 0.82, s + 0.82, 0.05, 2.45, -D + 0.07, uv); } box(F, "bronze", a, b, 2.55, 2.75, -D, -D + 0.2, "ftb"); if (k === 2) box(F, "bronze", a, b, 3.3, 3.5, -D, -D + 0.25, "ftb"); }
      for (const q of [a - 0.2, b + 0.02]) box(F, "trim", q, q + 0.18, 0.35, SPRING, 0, 0.07, "flrt");
    }
  };
  arcade(north(N, W, E), [[3.8, 4], [8, 1.5], [12, 4, 1], [17.7, 3.1], [22.9, 3.1], [28.1, 3.1], [33.1, 3], [36.6, 1.1], [39.6, 2.5]]);
  arcade(west(W, N, S), [[3.4, 3], [8.6, 3.1], [14, 3.1], [22.5, 4.2, 2], [31, 3.1], [36.4, 3.1], [41.6, 3]]);
  /* The dark canopy over the Wacker entrance. */
  block("iron", 6.8, 20.2, -25.3, N - 0.12, 3.05, 3.6, "metal"); flat("iron", 6.8, 20.2, -25.3, N - 0.12, 3.05, true); block("bronze", 6.7, 20.3, -25.4, N - 0.3, 3.25, 3.4);
  /* The alley and east sides: plain walls with service doors. */
  const alley = south(S, W, E); wall(alley, "side", 0, alley.L, 0, RIM, 0, [[8, 11.4, 0.02, 3.6, 0.3, 1], [22, 26, 0.02, 4, 0.3, 1], [33, 34.4, 0.02, 2.4, 0.3, 1]]); for (const [a, b, y] of [[8, 11.4, 3.6], [22, 26, 4], [33, 34.4, 2.4]]) rect(alley, "iron", a, b, 0.02, y, -0.3); const gap = east(E, N, S); rect(gap, "side", 0, gap.L, 0, LOW); rect(gap, "side", 0, S - SEND, LOW, RIM);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "LaSalle-Wacker Building, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), O = LASALLE_WACKER_CENTRE;
  g.rotation.y = TURN; g.position.set((O[0] - origin[0]) * k, 0, (origin[1] - O[1]) * M_LAT);
  return g;
}
