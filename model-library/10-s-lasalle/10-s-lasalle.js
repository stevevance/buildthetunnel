/*
 * 10 S LaSalle St, Chicago: the office tower at the southwest corner of LaSalle and Madison, as it stands today. Exterior only.
 * Moriyama & Teshima with Holabird & Root; 37 floors, 153 m. Sources give 1986 or 1989 as its completion. It was once Chemical Plaza, Manufacturers Hanover Plaza and
 * Chase Plaza. The four-story granite and terra cotta front at its foot is what is left of the Otis Building (Holabird & Roche, 1912).
 *
 * LaSalle (east) and Madison (north) are street fronts. The south side is on the alley behind 50 S LaSalle; the west side faces a gap of about
 *   3.5 m beside 181 W Madison and steps back at both ends. No side is a full-height party wall.
 *
 * Measured: outline and center (OpenStreetMap); roof steps, penthouses and cooling well (2022 LiDAR and county aerial). The published height
 *   and the LiDAR agree within a meter.
 * Scaled from three photos with cameras fitted to the outline and roof steps, about 0.3 m: floor height, bays on LaSalle, Madison and the
 *   alley, the old front's levels, pilasters and windows, the bay window from floor 19 up and the hollow below it.
 * Assumed: windows of the west side and of the southwest steps; the alley side below the fifth floor past its first stone bay; the depth of
 *   the round hollow behind the three tall openings; the entrance's place in the middle bay; depths and aging. Relief is plain. No lettering.
 * Replaces OpenStreetMap ways 124865439 and 1175801219. Sources and licenses: 10-s-lasalle.md. 28,786 triangles, 23 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along Madison St
 * and v south along LaSalle St, turned TURN from true east and south.
 */
export const LASALLE_10_CENTRE = [-87.632745, 41.8816046];
export const LASALLE_10_BBOX = [-87.633022, 41.881336, -87.632491, 41.881868];   // west, south, east, north: the cornice and bay window included

const M_LAT = 111070;
const TURN = 0.0157;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude: the building, then the bay on its west side, which has an outline of its own. */
const RINGS = [
  [[-87.6325162, 41.8818574], [-87.6325157, 41.8818343], [-87.6325109, 41.8816045], [-87.6325085, 41.8814907], [-87.6325073, 41.8814317], [-87.6325061, 41.8813772], [-87.6325056, 41.8813516], [-87.632848, 41.8813476], [-87.6328989, 41.881347], [-87.6329, 41.8814004], [-87.6329416, 41.8814], [-87.6329428, 41.8814539], [-87.6329772, 41.8814535], [-87.6329797, 41.8815694], [-87.632982, 41.8816341], [-87.632984, 41.8817283], [-87.6329844, 41.8817453], [-87.6329449, 41.8817458], [-87.6329461, 41.8818027], [-87.6329002, 41.8818033], [-87.6329013, 41.8818529], [-87.6328708, 41.8818533], [-87.6328132, 41.881854], [-87.632554, 41.881857]],
  [[-87.632982, 41.8816341], [-87.6330187, 41.8816337], [-87.6330161, 41.8815685], [-87.6329797, 41.8815694]],
];
/* The walls in the turned frame: the east front, the north and south ends, and the steps of the west side from north to south. */
const E = 19.4, N = -27.78, S = 28.41, N2 = -22.27, N3 = -15.94, S3 = 16.48, S2 = 22.47, W1 = -12.52, W2 = -16.32, W3 = -19.55, X2 = -16.65, X1 = -13.2, BAY = -22.6, BN = -3.59, BS = 3.6;
/* Top of the old front; roof decks and parapets of the three tiers, lowest first. */
const STONE = 18.1, DECK = [129.5, 137.2, 145], EDGE = [130.2, 137.9, 145.9];
/* Window heads and sills by floor: the fifth floor's head is at 21.83 m and the floors are 3.853 m apart. */
const T = (n) => 21.83 + (n - 5) * 3.853, SILL = (n) => T(n) - 2.95;
/* LaSalle's nine bays: spacing, half a window's width, and the middle of the front. */
const PITCH = 6.09, HALF = 2.696, MID = 0.32;

/* The outlines this model replaces, as closed rings of local metres round origin. */
export function laSalle10BuildingFootprints(origin = LASALLE_10_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return RINGS.map((r) => [...r, r[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT]));
}

export function buildLaSalle10({ THREE, origin = LASALLE_10_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Stone in eight courses of four blocks, each a slightly different tone, with thin joints and faint weathering. */
  const blocks = canvas(1024, 1024, (g, w) => {
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) {
      const x = i * 256 + (r % 2) * 128, y = r * 128, q = ((i + 4) % 4) * 7 + r * 31; g.fillStyle = tone([190 + (hash(q + 3) - 0.5) * 8, 173, 148], (hash(q) - 0.5) * 12); g.fillRect(x, y, 256, 128);
      g.fillStyle = "rgba(92,78,60,0.4)"; g.fillRect(x, y, 256, 3); g.fillRect(x, y, 3, 128);
    }
    for (let i = 0; i < 50; i++) { g.fillStyle = "rgba(84,70,52,0.04)"; g.fillRect(hash(i) * w, hash(i + 50) * w, 20 + hash(i + 9) * 90, 100 + hash(i + 7) * 260); }
  });
  /* Four rows of eight lights each: blue glass that mirrors the sky, with a bar above and below the middle pane, as in the photos. */
  const sky = canvas(1024, 1024, (g) => {
    for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) {
      const x = i * 128, y = r * 256, s = g.createLinearGradient(x, y, x + 60, y + 256), q = (hash(r * 8 + i) - 0.5) * 12 + [6, -4, -12, 2][r];
      s.addColorStop(0, tone([146, 196, 234], q)); s.addColorStop(0.55, tone([120, 174, 220], q)); s.addColorStop(1, tone([98, 150, 198], q)); g.fillStyle = s; g.fillRect(x, y, 128, 256);
      if (hash(r * 13 + i * 5) > 0.86) { g.fillStyle = "rgba(255,246,214,0.55)"; g.fillRect(x + 30, y + 84, 52, 12); }
      g.fillStyle = "#3d6a93"; g.fillRect(x - 4, y, 8, 256); g.fillRect(x + 124, y, 4, 256); for (const [a, b] of [[0, 8], [62, 6], [186, 6], [248, 8]]) g.fillRect(x, y + a, 128, b);
    }
  });
  /* Darker glass for the hollows and the lowest floors: upright bars only. */
  const deep = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, "#22303b"); s.addColorStop(1, tone([64, 86, 102], hash(i) * 14)); g.fillStyle = s; g.fillRect(i * 128, 0, 128, h); g.fillStyle = "#4a7297"; g.fillRect(i * 128, 0, 6, h); g.fillRect(i * 128 + 122, 0, 6, h); } });
  /* The old front's windows, four side by side: dark green frames with pale shades part of the way down. */
  const shade = canvas(1024, 256, (g, w, h) => {
    for (let i = 0; i < 4; i++) { const x = i * 256; g.fillStyle = tone([44, 54, 50], hash(i) * 14); g.fillRect(x, 0, 256, h); g.fillStyle = "rgba(168,172,140,0.5)"; g.fillRect(x + 24, 14, 100, 90 + hash(i + 3) * 110); g.fillRect(x + 134, 14, 100, 80 + hash(i + 8) * 120); g.fillStyle = "#1c2722"; for (const q of [0, 122, 240]) g.fillRect(x + q, 0, 16, h); g.fillRect(x, 0, 256, 14); g.fillRect(x, h - 14, 256, 14); }
  });
  /* The blue metal between floors, one panel high: two long joints and an upright one. */
  const panel = canvas(256, 128, (g, w, h) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(20,40,62,0.42)"; g.fillRect(0, 30, w, 4); g.fillRect(0, 96, w, 4); g.fillRect(0, 0, 3, h); g.fillStyle = "rgba(20,40,62,0.1)"; g.fillRect(0, 100, w, 28); });
  /* The terra cotta band: small leaf shapes in a row, plain relief. */
  const leaf = canvas(256, 128, (g, w, h) => { g.fillStyle = "#c6b595"; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(88,72,48,0.45)"; g.beginPath(); g.ellipse(34 + i * 64, 68, 20, 38, 0, 0, 7); g.fill(); g.fillStyle = "#d9caac"; g.beginPath(); g.ellipse(32 + i * 64, 62, 13, 30, 0, 0, 7); g.fill(); } g.fillStyle = "#ddceb1"; g.fillRect(0, 0, w, 12); g.fillRect(0, h - 12, w, 12); });
  /* The white roof covering with faint seams and stains. */
  const deck = canvas(512, 512, (g, w) => { g.fillStyle = "#e9eae2"; g.fillRect(0, 0, w, w); for (let i = 0; i < 40; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(96,98,84,0.05)" : "rgba(255,255,255,0.14)"; g.fillRect(hash(i + 7) * w, hash(i + 21) * w, 30 + hash(i + 3) * 120, 30 + hash(i + 13) * 120); } g.fillStyle = "rgba(110,112,104,0.18)"; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, w); });
  /* Cooling tower grilles. */
  const grille = canvas(128, 128, (g, w) => { g.fillStyle = "#6f8088"; g.fillRect(0, 0, w, w); g.fillStyle = "#b9c4c8"; for (let i = 0; i < 8; i++) g.fillRect(0, i * 16, w, 9); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(blocks, 0xffffff, 0.9), trim: mat(null, 0xc2b08e, 0.9), dirty: mat(null, 0x9a8a70, 0.95), leaf: mat(leaf, 0xffffff, 0.9),
    steel: mat(null, 0x4a7dab, 0.6, 0.1), span: mat(panel, 0x4f84b2, 0.6, 0.1), frame: mat(null, 0x2b567f, 0.7, 0.1), rim: mat(null, 0x86b0d0, 0.7, 0.05), pent: mat(null, 0x7fb0d6, 0.7, 0.05), green: mat(null, 0x4cc436, 0.6),
    sky: mat(sky, 0xffffff, 0.5, 0.1), deep: mat(deep, 0xffffff, 0.5, 0.1), shade: mat(shade, 0xffffff, 0.55, 0.05), dark: mat(null, 0x24302e, 0.85), soffit: mat(null, 0x1f3850, 0.9), bronze: mat(null, 0x9a7434, 0.6, 0.2),
    deck: mat(deck, 0xffffff, 0.95), walk: mat(null, 0xd3c06a, 0.95), pad: mat(null, 0xb4b7b1, 0.95), unit: mat(null, 0xc3cdd0, 0.75, 0.1), grille: mat(grille, 0xffffff, 0.8, 0.1), beam: mat(null, 0xa58863, 0.85), louver: mat(null, 0x5f8fb8, 0.75, 0.1),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { stone: [5.6, 5.6], leaf: [1.6, 0.42], span: [2.7, 0.903], deck: [6, 6], grille: [1.2, 1.2] };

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

  /* A roll lying along a wall from s0 to s1, for scrolls and brackets. */
  const roll = (F, m, s0, s1, y, d, r, n = 12) => {
    const p = (i, s) => F.at(s, y + r * Math.sin(i / n * 2 * Math.PI), d + r * Math.cos(i / n * 2 * Math.PI));
    for (let i = 0; i < n; i++) face(m, [p(i, s0), p(i, s1), p(i + 1, s1), p(i + 1, s0)]);
    face(m, Array.from({ length: n }, (_, i) => p(i, s1)).reverse()); face(m, Array.from({ length: n }, (_, i) => p(i, s0)));
  };
  /* A disk on a wall: a rim and a flat face. */
  const disk = (F, m, s, y, r, d0, d1, n = 16) => { const p = (i, d) => F.at(s + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI), d); for (let i = 0; i < n; i++) face(m, [p(i, d1), p(i, d0), p(i + 1, d0), p(i + 1, d1)]); face(m, Array.from({ length: n }, (_, i) => p(i, d1))); };
  /* A flat piece of wall d metres out, with openings [from, to, bottom, top, depth, true for a door without a sill] side by side in it. */
  const wall = (F, m, a, b, y0, y1, d, ops = [], side = "trim") => {
    let s = a;
    for (const [p, q, lo, hi, dep, door] of ops.filter((o) => o[0] >= a - 0.01 && o[1] <= b + 0.01).sort((x, y) => x[0] - y[0])) {
      if (p > s + 0.001) rect(F, m, s, p, y0, y1, d); if (lo > y0) rect(F, m, p, q, y0, lo, d); if (hi < y1) rect(F, m, p, q, hi, y1, d);
      jambs(F, side, p, q, lo, hi, dep, "lr" + (door ? "" : "s") + "h", d); s = q;
    }
    if (b > s + 0.001) rect(F, m, s, b, y0, y1, d);
  };

  /* ---------- the blue walls ---------- */
  /* Panes n lights wide from one of the four painted rows, picked by a number. */
  const panes = (F, a, b, y0, y1, d, n, id) => { const i = Math.floor(hash(id) * 8) / 8, r = Math.floor(hash(id + 77) * 4) / 4; rect(F, "sky", a, b, y0, y1, d, [[i, r], [i + n / 8, r], [i + n / 8, r + 0.25], [i, r + 0.25]]); };
  const dim = (F, a, b, y0, y1, d, n) => rect(F, "deep", a, b, y0, y1, d, [[0, 0], [n / 8, 0], [n / 8, 1], [0, 1]]);
  let seed = 0;
  /* A green pipe from one point of a wall to another, upright or level. */
  const pipe = (F, s0, s1, y0, y1, d, r = 0.1) => {
    if (y0 === y1) return roll(F, "green", s0, s1, y0, d, r, 6);
    const [u, , v] = F.at(s0, 0, d); drum("green", u, v, r, y0, y1, 8);
  };
  /*
   * A stretch of blue wall from y0 to y1. bays holds [from, to, lights, openings]; openings runs upward as [sill, head, kind], where kind is
   * "w" for a window, "d" for dark glass, "l" for glass with louvers over it, "o" for the deep green-edged openings above the old front,
   * and "x" for a hole that something else fills.
   */
  const curtain = (F, y0, y1, bays, d = 0) => {
    let s = 0;
    for (const [a, b, n, ops] of bays) {
      if (a > s + 0.01) rect(F, "steel", s, a, y0, y1, d); s = b; let y = y0;
      for (const [lo, hi, kind] of ops) {
        if (lo > y + 0.01) rect(F, "span", a, b, y, lo, d, [[a / 2.7, 0], [b / 2.7, 0], [b / 2.7, 1], [a / 2.7, 1]]); y = hi;
        if (kind === "x") continue;
        const dep = kind === "o" ? 0.8 : kind === "d" ? 0.5 : 0.2; jambs(F, kind === "o" ? "steel" : "frame", a, b, lo, hi, dep, kind === "o" ? "lrh" : "lrsh", d); if (kind === "o") jambs(F, "trim", a, b, lo + 0.05, hi, dep, "s", d);
        if (kind === "w") panes(F, a, b, lo, hi, d - dep, n, ++seed);
        else if (kind === "l") { dim(F, a, b, lo, hi - 0.9, d - dep, n); rect(F, "louver", a, b, hi - 0.9, hi, d - dep); for (let k = 0; k < 4; k++) box(F, "frame", a, b, hi - 0.85 + k * 0.22, hi - 0.79 + k * 0.22, d - dep, d - dep + 0.08, "ftb"); }
        else dim(F, a, b, lo, hi, d - dep, n);
        if (kind === "o") { box(F, "steel", a, a + 0.42, lo, hi - 0.4, d - dep, d - 0.6, "fr"); box(F, "steel", b - 0.42, b, lo, hi - 0.4, d - dep, d - 0.6, "fl"); box(F, "steel", a, b, hi - 0.4, hi, d - dep, d - 0.6, "fb"); pipe(F, a + 0.12, 0, lo, hi - 0.12, d - 0.35); pipe(F, b - 0.12, 0, lo, hi - 0.12, d - 0.35); pipe(F, a + 0.1, b - 0.1, hi - 0.13, hi - 0.13, d - 0.35); }
      }
      if (y1 > y + 0.01) rect(F, "span", a, b, y, y1, d, [[a / 2.7, 0], [b / 2.7, 0], [b / 2.7, 1], [a / 2.7, 1]]);
    }
    if (F.L > s + 0.01) rect(F, "steel", s, F.L, y0, y1, d);
  };
  /* Ordinary windows on floors p to q, and what lies under the fifth floor where the blue wall reaches the ground. */
  const rows = (p, q) => Array.from({ length: q - p + 1 }, (_, i) => [SILL(p + i), T(p + i), "w"]);
  const FIRST = [STONE, T(5), "o"], LOW = [[0.1, 3.6, "d"], [5.2, 8.8, "l"], [10.2, 12.9, "w"], [14.2, 16.8, "w"]];

  /* LaSalle St: nine bays, floor 5 up. Bay k counts from the south, and its middle is mid(k) metres from the south corner. */
  const east = seg([E, S], [E, N]), LE = east.L, mid = (k) => S - MID + (k - 5) * PITCH;
  curtain(east, STONE, EDGE[0], [1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => [mid(k) - HALF, mid(k) + HALF, 4, k === 5 ? [[STONE, T(7), "x"], ...rows(8, 16), [SILL(17), T(18), "x"]] : k === 4 || k === 6 ? [[STONE, T(7), "x"], ...rows(8, 33)] : [FIRST, ...rows(6, 33)]]));
  /* The upper tiers' east walls: each starts at its own corner, so its outer piers are wider. */
  const upper = (a, b, y0, y1, ks, p, q) => { const F = seg([E, S - a], [E, S - b]); curtain(F, y0, y1, ks.map((k) => [mid(k) - HALF - a, mid(k) + HALF - a, 4, k === 5 ? [] : rows(p, q)])); };
  upper(S - S2, S - N2, EDGE[0], EDGE[1], [2, 3, 4, 5, 6, 7, 8], 34, 35); upper(S - S3, S - N3, EDGE[1], EDGE[2], [3, 4, 5, 6, 7], 36, 37);

  /* The three tall openings over the middle of the old front, and the round hollow behind them: curved glass, three floors high. */
  {
    const a = mid(4) - HALF, b = mid(6) + HALF, hi = T(7), c = mid(5), R = (b - a) / 2, D = 5.6, n = 20;
    for (const k of [4, 5, 6]) { const p = mid(k) - HALF, q = mid(k) + HALF; jambs(east, "steel", p, q, STONE, hi, 0.8, "lrh"); for (const s of [p + 0.12, q - 0.12]) pipe(east, s, 0, STONE, hi - 0.12, -0.35); pipe(east, p + 0.1, q - 0.1, hi - 0.13, hi - 0.13, -0.35); }
    for (const k of [4, 5]) face("steel", [[mid(k + 1) - HALF, STONE], [mid(k) + HALF, STONE], [mid(k) + HALF, hi], [mid(k + 1) - HALF, hi]].map(([s, y]) => east.at(s, y, -0.8)));
    const arc = (i) => { const t = i / n * Math.PI, [u, , v] = east.at(c - R * Math.cos(t), 0, -0.8 - D * Math.sin(t)); return [u, v]; }, ring = Array.from({ length: n + 1 }, (_, i) => arc(i));
    for (let i = 0; i < n; i++) { const F = seg(ring[i], ring[i + 1]); for (const f of [5, 6, 7]) { dim(F, 0, F.L, f === 5 ? STONE : SILL(f), T(f), 0, 1); if (f < 7) box(F, "span", 0, F.L, T(f), SILL(f + 1), 0, 0.06, "ftb"); } }
    face("soffit", ring.map(([u, v]) => [u, hi, v])); face("pad", ring.map(([u, v]) => [u, STONE - 0.02, v]).reverse());
  }
  /* The bay window that runs from floor 19 to the roof, the hollow of the same shape under it, and the green line beside the hollow. */
  {
    const c = mid(5), lo = SILL(19) - 0.55, hi = EDGE[2] + 0.25, P = [[-3.02, 0], [-1.6, 1.2], [1.6, 1.2], [3.02, 0]].map(([s, d]) => { const [u, , v] = east.at(c + s, 0, d); return [u, v]; });
    [[0.14, 1], [0.12, 2], [0.14, 1]].forEach(([m, n], i) => { const F = seg(P[i], P[i + 1]); curtain(F, lo, hi, [[m, F.L - m, n, rows(19, 37)]]); pipe(F, 0, F.L, lo - 0.02, lo - 0.02, 0.02, 0.09); });
    face("rim", P.map(([u, v]) => [u, hi, v])); face("soffit", P.map(([u, v]) => [u, lo, v]).reverse()); rect(east, "steel", c - 3.02, c + 3.02, EDGE[2] - 0.05, hi, -0.3); face("rim", [[c - 3.02, 0.02], [c + 3.02, 0.02], [c + 3.02, -0.3], [c - 3.02, -0.3]].map(([s, d]) => east.at(s, hi - 0.04, d)));
    const y0 = SILL(17), y1 = T(18), Q = [[-HALF, 0], [-1.5, -1.7], [1.5, -1.7], [HALF, 0]].map(([s, d]) => { const [u, , v] = east.at(c + s, 0, d); return [u, v]; });
    [2, 2, 2].forEach((n, i) => { const F = seg(Q[i], Q[i + 1]); if (i === 1) { dim(F, 0, F.L, y0, T(17), 0, n); dim(F, 0, F.L, SILL(18), y1, 0, n); box(F, "span", 0, F.L, T(17), SILL(18), 0, 0.05, "ftb"); } else rect(F, "steel", 0, F.L, y0, y1); });
    face("soffit", Q.map(([u, v]) => [u, y1, v])); face("pad", Q.map(([u, v]) => [u, y0, v]).reverse());
    for (const s of [c - HALF, c + HALF]) pipe(east, s, 0, y0, y1 + 0.2, 0.05); const g = T(17) + 0.45; pipe(east, 0.1, c - HALF, g, g, 0.06, 0.07); pipe(east, c + HALF, LE - 0.1, g, g, 0.06, 0.07);
  }

  /* Madison St and the alley side share one rhythm: a narrow bay, two wide ones, a narrow one. Edges are u, from the east. */
  const NB = [[18.44, 14.28, 3], [13.59, 3.46, 8], [2.8, -7.85, 8], [-8.55, -11.66, 2]], SB = [[-12.4, -8.23, 3], [-7.73, 2.55, 8], [3.02, 13.63, 8], [14.2, 18.55, 3]];
  const north = seg([E, N], [W1, N]), south = seg([X1, S], [E, S]);
  curtain(north, STONE, EDGE[0], NB.map(([a, b, n]) => [E - a, E - b, n, [FIRST, ...rows(6, 33)]])); curtain(south, STONE, EDGE[0], SB.map(([a, b, n]) => [a - X1, b - X1, n, [FIRST, ...rows(6, 33)]]));
  const more = (list, a, b, n) => [...list.slice(0, 3), [a, b, n]], first = (list, a, b, n) => [[a, b, n], ...list.slice(1)];
  curtain(seg([E, N2], [W2, N2]), DECK[0], EDGE[1], more(NB, -8.55, -15.45, 5).map(([a, b, n]) => [E - a, E - b, n, rows(34, 35)])); curtain(seg([E, N3], [W3, N3]), DECK[1], EDGE[2], more(NB, -8.55, -18.7, 7).map(([a, b, n]) => [E - a, E - b, n, rows(36, 37)]));
  curtain(seg([X2, S2], [E, S2]), DECK[0], EDGE[1], first(SB, -15.8, -8.23, 5).map(([a, b, n]) => [a - X2, b - X2, n, rows(34, 35)])); curtain(seg([W3, S3], [E, S3]), DECK[1], EDGE[2], first(SB, -18.7, -8.23, 7).map(([a, b, n]) => [a - W3, b - W3, n, rows(36, 37)]));

  /* The steps of the west side, to the ground: an outer pier at each corner and glass right into the inner ones. top is the last floor. */
  const step = (a, b, outer, n, top, y1) => { const F = seg(a, b), L = F.L; curtain(F, 0, y1, [[outer === "l" ? 0.85 : 0.16, outer === "r" ? L - 0.85 : L - 0.16, n, [...LOW, ...rows(5, top)]]]); };
  step([W1, N], [W1, N2], "l", 4, 33, EDGE[0]); step([W1, N2], [W2, N2], "r", 2, 33, DECK[0]); step([W2, N2], [W2, N3], "l", 4, 35, EDGE[1]); step([W2, N3], [W3, N3], "r", 2, 35, DECK[1]);
  step([X2, S2], [X1, S2], "l", 2, 33, DECK[0]); step([X1, S2], [X1, S], "r", 4, 33, EDGE[0]); step([W3, S3], [X2, S3], "l", 2, 35, DECK[1]); step([X2, S3], [X2, S2], "r", 4, 35, EDGE[1]);
  const west = [...LOW, ...rows(5, 37)];
  curtain(seg([W3, N3], [W3, BN]), 0, EDGE[2], [[0.85, 6.2, 4, west], [6.8, 12.15, 4, west]]); curtain(seg([W3, BS], [W3, S3]), 0, EDGE[2], [[0.2, 6.1, 4, west], [6.7, 12.03, 4, west]]);
  curtain(seg([W3, BN], [BAY, BN]), 0, EDGE[2], [[0.3, 2.45, 2, west]]); curtain(seg([BAY, BN], [BAY, BS]), 0, EDGE[2], [[0.7, 6.49, 4, west]]); curtain(seg([BAY, BS], [W3, BS]), 0, EDGE[2], [[0.6, 2.75, 2, west]]);
  /* The green pipes set in the tower's corners. */
  const corner = (u, v, y0, y1) => drum("green", u, v, 0.13, y0, y1, 8);
  corner(E - 0.03, N + 0.03, STONE, EDGE[0] + 0.05); corner(E - 0.03, S - 0.03, STONE, EDGE[0] + 0.05); corner(E - 0.03, N2 + 0.03, EDGE[0], EDGE[1] + 0.05); corner(E - 0.03, S2 - 0.03, EDGE[0], EDGE[1] + 0.05); corner(E - 0.03, N3 + 0.03, EDGE[1], EDGE[2] + 0.05); corner(E - 0.03, S3 - 0.03, EDGE[1], EDGE[2] + 0.05);
  for (const [u, v, t] of [[W1, N + 0.03, 0], [W2, N2 + 0.03, 1], [W3, N3 + 0.03, 2], [X1, S - 0.03, 0], [X2, S2 - 0.03, 1], [W3, S3 - 0.03, 2]]) corner(u + 0.03, v, 0.3, EDGE[t] + 0.05);

  /* ---------- the old stone front ---------- */
  /*
   * Three stretches: LaSalle, Madison as far as the tower's blue corner, and one bay round the corner on the alley. For each, pilasters as
   * [from, to] and bays as [from, to, kind], in metres from its left end: "c" for a corner bay with single windows in stone, "m" for a bay
   * filled by three-part windows, "e" for the entrance.
   */
  const XS = 12.9, WN = 30.75, B = 0.58, eb = [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((k) => S - MID + k * PITCH), nb = [6.25, 11.87, 17.5, 23.12];
  const fronts = [
    { F: seg([XS, S], [E, S]), pil: [[0.5, 1.6], [5.05, 6.2]], bays: [[1.6, 5.05, "c"]], l: 0, r: 1, id: 1 },
    { F: east, pil: [[0.3, 1.94], ...eb.map((s) => [s - B, s + B]), [LE - 1.94, LE - 0.3]], bays: [[1.94, eb[0] - B, "c"], ...eb.slice(0, 7).map((s, i) => [s + B, eb[i + 1] - B, i === 3 ? "e" : "m"]), [eb[7] + B, LE - 1.94, "c"]], l: 0, r: 0, id: 2 },
    { F: seg([E, N], [E - WN, N]), pil: [[0.3, 1.94], ...nb.map((s) => [s - B, s + B]), [WN - 1.75, WN - 0.4]], bays: [[1.94, nb[0] - B, "c"], [nb[0] + B, nb[1] - B, "m"], [nb[1] + B, nb[2] - B, "m"], [nb[2] + B, nb[3] - B, "m"], [nb[3] + B, WN - 1.75, "c"]], l: 1, r: 0, id: 3 },
  ];
  /* A band along all three stretches, p metres out, carried round both street corners by the Madison and alley stretches. */
  const belt = (m, y0, y1, p, faces = "ftb") => fronts.forEach(({ F, l, r }) => box(F, m, l ? -p : 0, F.L + (r ? p : 0), y0, y1, 0, p, faces + (l || r ? "lr" : "")));
  /* One of the four painted window pairs, picked by number. */
  const old = (F, a, b, y0, y1, d, n) => { const i = Math.floor(hash(n) * 4) / 4; rect(F, "shade", a, b, y0, y1, d, [[i, 0], [i + 0.25, 0], [i + 0.25, 1], [i, 1]]); };
  const REC = -0.35;
  for (const { F, pil, bays, id, l, r } of fronts) {
    /* The wall behind the pilasters, one bay at a time, with its openings. */
    bays.forEach(([a, b, kind], i) => {
      const c = (a + b) / 2, q = id * 20 + i * 3, w = kind === "c" ? 1.08 : (b - a) / 2 - 0.28, door = kind === "e";
      const ops = door ? [[0, 5.2], [7.35, 8.75], [10.24, 12.5]] : [[0, 3.7], [5.3, 8.75], [10.24, 12.5]];
      let y = 0;
      ops.forEach(([lo, hi], j) => {
        const p = j ? c - w : door ? c - 2 : a + 0.12, z = j ? c + w : door ? c + 2 : b - 0.12, dep = j ? 0.45 : door ? 2.4 : 0.5, e = j < 2 ? (ops[j + 1][0] + hi) / 2 : 13.28;
        wall(F, "stone", a, b, y, e, REC, [[p, z, lo, hi, dep, !j]], j ? "dark" : "trim"); y = e;
        if (j) {
          old(F, p, z, lo, hi, REC - dep, q + j);
          /* Stone posts divide the windows: one in a corner bay, two in a wide one. The corner bay's tall window has none. */
          for (const s of kind === "c" ? (j === 2 ? [c] : []) : [c - w * 0.5, c + w * 0.5]) box(F, "trim", s - 0.1, s + 0.1, lo, hi, REC - dep, REC - 0.04, "flr");
        } else if (door) {
          /* The entrance: dark glass set back, two revolving doors in bronze, and a pale band above them. */
          dim(F, p, z, 0, 3.6, REC - dep, 3); rect(F, "pad", p, z, 3.6, hi, REC - dep); for (const s of [-1, 1]) { const [u, , v] = F.at(c + s, 0, REC - dep + 0.1); drum("bronze", u, v, 0.86, 2.35, 2.6, 16); drum("dark", u, v, 0.7, 0.02, 2.35, 12); for (let k = 0; k < 6; k++) { const t = (k + 0.5) / 6 * Math.PI, [x, , z] = F.at(c + s - 0.8 * Math.cos(t), 0, REC - dep + 0.1 + 0.8 * Math.sin(t)); drum("bronze", x, z, 0.045, 0.02, 2.35, 5); } }
        } else { rect(F, "dark", p, z, 3, hi, REC - dep); dim(F, p, z, 0.5, 3, REC - dep, 3); rect(F, "stone", p, z, 0, 0.5, REC - dep + 0.02); }
      });
      if (door) {
        /* Its frame: posts, a lintel with a plain dark plate, small blocks and a deep ledge. */
        for (const s of [-1, 1]) box(F, "trim", s < 0 ? c - 2.35 : c + 2, s < 0 ? c - 2 : c + 2.35, 0, 5.2, REC, 0.12, "flr");
        box(F, "trim", c - 2.35, c + 2.35, 5.2, 6.8, REC, 0.12, "flrb"); box(F, "dark", c - 1.5, c + 1.5, 5.95, 6.4, 0.12, 0.17); for (let k = 0; k < 18; k++) box(F, "trim", c - 2.3 + k * 0.262, c - 2.16 + k * 0.262, 6.62, 6.78, 0.12, 0.24, "flrb"); box(F, "trim", c - 2.45, c + 2.45, 6.8, 7, REC, 0.45); box(F, "dirty", c - 2.45, c + 2.45, 7, 7.3, REC, 0.6);
      } else {
        box(F, "trim", a, b, 3.7, 4.35, REC, -0.18, "ftb"); box(F, "trim", a, b, 5.08, 5.3, REC, -0.08, "ftb"); for (const s of kind === "c" ? [-0.85, 0.85] : [-1.2, 0, 1.2]) box(F, "trim", c + s - 0.12, c + s + 0.12, 4.45, 5.08, REC, -0.17, "flr");
      }
      if (kind === "c") {
        for (const s of [-1, 1]) box(F, "trim", s < 0 ? c - w - 0.28 : c + w, s < 0 ? c - w : c + w + 0.28, 5.3, 9.05, REC, -0.22, "flr"); box(F, "trim", c - w, c + w, 8.75, 9.05, REC, -0.22, "fb"); box(F, "trim", c - w - 0.4, c + w + 0.4, 9.05, 9.3, REC, -0.08); box(F, "dirty", c - w - 0.5, c + w + 0.5, 9.3, 9.5, REC, 0.06); box(F, "trim", a, b, 10, 10.24, REC, -0.18, "ftb");
      } else { rect(F, "leaf", c - w, c + w, 9.35, 9.95, REC + 0.05); box(F, "trim", a, b, 8.95, 9.2, REC, -0.14, "ftb"); box(F, "trim", a, b, 10.05, 10.24, REC, -0.18, "ftb"); }
      /* The fourth floor: a pair of windows between posts of relief. */
      const g = kind === "c" ? 1.2 : 1.75, k = kind === "c" ? 0.11 : 0.26; wall(F, "trim", a - 0.5, b + 0.5, 14.9, 17.2, -0.1, [[c - g, c - k, 15.1, 16.7, 0.4], [c + k, c + g, 15.1, 16.7, 0.4]], "dark"); old(F, c - g, c - k, 15.1, 16.7, -0.5, q + 7); old(F, c + k, c + g, 15.1, 16.7, -0.5, q + 8);
    });
    /* Between pilasters the wall steps back; its ends, and the stone behind each pilaster on the fourth floor. */
    const L = F.L, ends = bays.map(([a, b]) => [a, b]); let s = 0;
    for (const [a, b] of [...ends, [L, L]]) { rect(F, "stone", s === 0 && (l || id === 2) ? 0.05 : s, a === L && (r || id === 2) ? L - 0.05 : a, 0, 13.28, -0.05); if (a < L) { box(F, "stone", a, a, 0, 13.28, REC, -0.05, "r"); box(F, "stone", b, b, 0, 13.28, REC, -0.05, "l"); } rect(F, "trim", s === 0 ? (l || id === 2 ? 0.1 : 0) : s + 0.5, a === L ? (r || id === 2 ? L - 0.1 : L) : a - 0.5, 14.9, 17.2, -0.1); s = b; }
    pil.forEach(([a, b], i) => {
      const c = (a + b) / 2, h = (b - a) / 2, shield = id !== 2 || i < 2 || i > pil.length - 3;
      /* A pilaster: a molded foot, a plain shaft and a leafy capital, given here as three flaring steps with a curl at each side. */
      box(F, "stone", a - 0.1, b + 0.1, 0, 2.1, -0.05, 0.12, "flr"); box(F, "trim", a - 0.13, b + 0.13, 2.1, 2.32, -0.05, 0.16, "flrt"); box(F, "stone", a, b, 2.32, 11.84, -0.05, 0.03, "flr"); box(F, "trim", a - 0.05, b + 0.05, 11.78, 11.92, -0.05, 0.1);
      for (const [y0, y1, o] of [[11.92, 12.35, 0.02], [12.35, 12.75, 0.1], [12.75, 13.08, 0.17]]) { box(F, "trim", a - o, b + o, y0, y1, -0.05, 0.06 + o, "flrb"); const n = 4; for (let k = 0; k < n; k++) { const x = a + (k + 0.5) * (b - a) / n; box(F, "leaf", x - 0.11, x + 0.11, y0 + 0.04, y1 - 0.02, 0.06 + o, 0.12 + o, "flrt"); } }
      for (const q of [-1, 1]) { disk(F, "trim", c + q * (h + 0.02), 12.9, 0.21, 0.1, 0.34, 12); disk(F, "dirty", c + q * (h + 0.02), 12.9, 0.09, 0.34, 0.37, 8); } box(F, "trim", a - 0.2, b + 0.2, 13.08, 13.28, -0.05, 0.3, "flrb");
      /* Over it on the fourth floor, a framed panel with a plain round boss near the corners, or a narrow upright panel elsewhere. */
      const p = Math.min(0.82, h + 0.12); box(F, "leaf", c - p, c + p, 15.05, 16.75, -0.1, -0.04, "flrtb"); if (shield) { disk(F, "trim", c, 15.9, 0.62, -0.04, 0.06, 20); disk(F, "dirty", c, 15.9, 0.48, 0.06, 0.09, 18); disk(F, "trim", c, 15.9, 0.32, 0.09, 0.17, 14); } else { box(F, "trim", c - 0.3, c + 0.3, 15.2, 16.6, -0.04, 0.04); box(F, "dirty", c - 0.17, c + 0.17, 15.4, 16.4, 0.04, 0.08); }
    });
    /* The brackets under the great cornice. */
    const n = Math.round(L / 0.72); for (let k = 0; k < n; k++) { const x = (k + 0.5) * L / n; box(F, "trim", x - 0.16, x + 0.16, 14.08, 14.4, 0.16, 0.74, "flrb"); }
  }
  /* Undersides and ledges between the bands and the walls set back behind them. */
  for (const { F, l, r } of fronts) {
    const p = F.at, under = (m, y, d) => { const a = l ? -d : 0, b = r ? F.L + d : F.L; face(m, [p(a, y, d), p(b, y, d), p(b, y, 0), p(a, y, 0)]); };
    under("dirty", 13.28, REC - 0.02); under("dirty", 17.2, -0.12); const a = l ? 0.12 : 0, b = r ? F.L - 0.12 : F.L; face("trim", [p(a, 14.9, 0), p(b, 14.9, 0), p(b, 14.9, -0.12), p(a, 14.9, -0.12)]);
  }
  belt("stone", 13.28, 13.75, 0.06); belt("dirty", 13.75, 14.08, 0.16); belt("dirty", 14.08, 14.4, 0.17, "f"); belt("trim", 14.4, 14.62, 0.86); belt("trim", 14.62, 14.9, 0.95);
  belt("leaf", 17.2, 17.55, 0.06); belt("trim", 17.55, 17.8, 0.2); belt("dirty", 17.8, STONE + 0.03, 0.32);
  /* The end of the stone on Madison, the tower's blue corner beside it, and the plain blue alley side below the fifth floor. */
  { const F = seg([E - WN, N], [W1, N]); rect(F, "steel", 0, F.L, 0, STONE, -0.02); const low = seg([X1, S], [XS, S]), ops = [[0.1, 3.6, "d"], ...LOW.slice(1)]; curtain(low, 0, STONE, [[0.8, 4.97, 3, ops], [5.47, 15.75, 8, ops], [16.22, 25.3, 7, ops]], -0.06); }

  /* ---------- roofs ---------- */
  /* A tier's deck with its parapet: rims on the sides named, each [from u, to u, from v, to v] seen from above. */
  const tier = (t, u0, u1, v0, v1, open) => {
    const d = DECK[t], y = EDGE[t], w = 0.5, a = open.includes("w") ? w : 0, n = open.includes("n") ? w : 0, s = open.includes("s") ? w : 0; flat("deck", u0 + a, u1 - w, v0 + n, v1 - s, d);
    const R = [[u1 - w, u1, v0, v1, "e"], ...(a ? [[u0, u0 + w, v0, v1, "w"]] : []), ...(n ? [[u0 + a, u1 - w, v0, v0 + w, "n"]] : []), ...(s ? [[u0 + a, u1 - w, v1 - w, v1, "s"]] : [])];
    for (const [p, q, r, z, k] of R) { flat("rim", p, q, r, z, y); const [nn, ww, ss, ee] = sides(p, q, r, z), F = { e: ww, w: ee, n: ss, s: nn }[k]; rect(F, "rim", 0, F.L, d, y); }
  };
  tier(0, W1, E, N, N2, "nw"); tier(1, W2, E, N2, N3, "nw"); tier(1, X2, E, S3, S2, "sw"); tier(0, X1, E, S2, S, "sw"); tier(2, W3, E, N3, S3, "nsw");
  /* The west bay's own small roof. */
  flat("deck", BAY + 0.4, W3 + 0.5, BN + 0.4, BS - 0.4, EDGE[2] - 0.3); for (const [a, b, c, d] of [[BAY, BAY + 0.4, BN, BS], [BAY + 0.4, W3, BN, BN + 0.4], [BAY + 0.4, W3, BS - 0.4, BS]]) flat("rim", a, b, c, d, EDGE[2]);
  { const q = sides(BAY + 0.4, W3 + 0.5, BN + 0.4, BS - 0.4), y = EDGE[2]; for (const F of q) face("rim", [F.at(F.L, y - 0.3, 0), F.at(0, y - 0.3, 0), F.at(0, y, 0), F.at(F.L, y, 0)]); }
  /* Yellow walkways round the main roof and along the outer tiers; gray ones on the middle tiers. */
  const strip = (m, a, b, c, d, y) => block(m, a, b, c, d, y, y + 0.07);
  for (const [a, b, c, d] of [[-18.6, 18.3, -15.1, -14.2], [-18.6, 18.3, 14.7, 15.6], [-18.6, -17.7, -14.2, 14.7], [17.4, 18.3, -14.2, 14.7], [-13.6, -12.8, -14.2, 14.7], [6.6, 7.4, -14.2, 14.7], [7.4, 17.4, 7.6, 8.3]]) strip("walk", a, b, c, d, DECK[2]);
  strip("walk", -11.6, 18.3, -26.8, -25.8, DECK[0]); strip("walk", -12.2, 18.3, 26.4, 27.4, DECK[0]); strip("walk", 17.3, 18.3, 23, 26.4, DECK[0]); strip("walk", -12.2, -11.2, 23, 26.4, DECK[0]); strip("pad", -15.4, 18.3, -21.3, -20.3, DECK[1]); strip("pad", -15.8, 18.3, 20.6, 21.5, DECK[1]);
  /* Window washers' posts and drains. */
  for (const [t, v, us] of [[0, -23.9, [-8, 1, 10]], [1, -18.3, [-10, 0, 10]], [1, 18.6, [-10, 0, 10]], [0, 24.6, [-9, 7]], [2, -8.5, [-15.5, 12]], [2, 5.6, [-15.5, 12]]]) for (const u of us) { drum("unit", u, v, 0.22, DECK[t], DECK[t] + 0.35, 8, "dark"); }
  /* The penthouses: a long one, a taller one, and the open-topped well for the cooling towers, under steel beams. */
  const H = 152.2, w0 = -7.1, w1 = 5.9, v0 = -14, v1 = 1.7;
  const cap = (a, b, c, d, y) => { block("pent", a, b, c, d, DECK[2], y, "deck"); for (const [p, q, r, s] of [[a - 0.06, b + 0.06, c - 0.06, c + 0.25], [a - 0.06, b + 0.06, d - 0.25, d + 0.06], [a - 0.06, a + 0.25, c + 0.25, d - 0.25], [b - 0.25, b + 0.06, c + 0.25, d - 0.25]]) { block("rim", p, q, r, s, y - 0.15, y + 0.18); flat("rim", p, q, r, s, y - 0.15, true); } };
  cap(-12, w0 - 0.1, -13.4, 13.6, 149.1); cap(w0, w1, v1 + 0.02, 13.6, H);
  for (const [a, b, c, d] of [[w0, w1, v0, v0 + 0.3], [w0, w0 + 0.3, v0 + 0.3, v1], [w1 - 0.3, w1, v0 + 0.3, v1]]) { block("pent", a, b, c, d, DECK[2], H, "rim"); }
  flat("dark", w0 + 0.3, w1 - 0.3, v0 + 0.3, v1, 145.35);
  for (const v of [-10.6, -6.05, -0.4]) { block("beam", w0 + 0.3, w1 - 0.3, v - 0.14, v + 0.14, 151.7, 152); flat("beam", w0 + 0.3, w1 - 0.3, v - 0.14, v + 0.14, 151.7, true); }
  /* Two braces from the well's north corners to the middle of its north wall. */
  for (const s of [-1, 1]) { const c = (w0 + w1) / 2, p = [c + s * 6, -10.7], q = [c + s * 0.2, -13.6], F = s > 0 ? seg(q, p) : seg(p, q); box(F, "beam", 0, F.L, 151.72, 151.98, -0.12, 0.12, "ftb"); face("beam", [F.at(F.L, 151.72, -0.12), F.at(0, 151.72, -0.12), F.at(0, 151.98, -0.12), F.at(F.L, 151.98, -0.12)]); }
  for (const [c, d] of [[-10.2, -6.6], [-5.5, -1.9]]) {
    block("grille", -6.3, 4.8, c, d, 146.2, 150.4, "unit"); block("dark", -6.1, 4.6, c + 0.2, d - 0.2, 145.35, 146.2);
    for (let i = 0; i < 3; i++) { const u = -4.45 + i * 3.7; block("unit", u - 1.5, u + 1.5, c + 0.35, d - 0.35, 150.4, 150.9, "pent"); drum("dark", u, (c + d) / 2, 1.1, 150.9, 151.15, 20); }
  }
  /* A hatch and small units on the two penthouse roofs and the east deck. */
  block("dark", -10.2, -7.9, 4.2, 5.6, 149.1, 149.9, "unit"); block("unit", 10.2, 11.3, 2, 4.3, DECK[2], DECK[2] + 0.9, "dark"); drum("unit", 1.5, 6.5, 0.3, H, H + 0.6, 10, "dark"); for (const u of [9.8, 11.8, 13.8]) drum("unit", u, 9.8, 0.2, DECK[2], DECK[2] + 0.6, 8, "dark");

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "10 S LaSalle St, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_10_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
