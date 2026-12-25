/*
 * Manhattan Building, 431 S Dearborn St, Chicago: the 16-story skeleton-frame tower by William Le Baron Jenney, 1889 to 1891, with
 * ten-story wings on its north and south ends. Condominiums today. It replaces OpenStreetMap way 73636095. For Chicago Cityscape's
 * Development Map.
 *
 * Streets: Dearborn St (west) and Plymouth Ct (east). The north end is a party wall against 417 S Dearborn, whose roof is higher than
 * the wing. The south end is an old party wall, bare since its neighbor came down for Congress Pkwy (now Ida B. Wells Dr); it faces a small green space.
 *
 * Where the numbers come from (sources: manhattan-building.md):
 *   - Measured, OpenStreetMap: the outline, 20.3 x 45 m, and its place.
 *   - Measured, the State's 2022 LiDAR above the street: tower parapet 59 m, tower roof 58.2 m, wing roofs 36.1 m, wing parapets 37.3 m,
 *     penthouse 60.6 to 62.6 m, and the lines where the wings step down.
 *   - Scaled from a straight-on photo of Dearborn St (2020), +-0.2 m: every bay, sill and head, belts, cornices.
 *   - The Historic American Buildings Survey (ILL-1051): which bays project on each street, their shapes and their floors.
 *   - The 2025 aerial: the hipped penthouse, air units, ducts, vents.
 * Assumed: the Plymouth Ct shopfronts' details and upper-floor ornament, the north walls, relief depths, blinds, grime.
 * About 35,600 triangles, 22 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in harold-washington-library and fisher-building.
 * No lettering, figures, signs or artwork: the carved faces are plain bosses, and the mural on the south wall is left out.
 */
export const MANHATTAN_BUILDING_CENTRE = [-87.628983, 41.876071];
export const MANHATTAN_BUILDING_BBOX = [-87.629123, 41.875863, -87.628838, 41.876275];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.876071 * Math.PI / 180);
const TURN = 0.02;                          // the walls' turn from the compass, radians
const MID = [0.22, 0.23];                   // the plan's middle, metres from the center
const HU = 10.15, HV = 22.5, WING = 4.9;    // half the width, half the length, and each wing's width along the street
const L = 2 * HV, HT = HV - WING;           // a street front's length, and half the tower's length
/* OpenStreetMap way 73636095, metres east and south of the center */
const OUTLINE = [[-10.36, -22.1], [10.15, -22.52], [10.41, -0.44], [10.59, 22.62], [-9.49, 22.93], [-9.93, -0.4], [-10.36, -22.1]];

/* Window sills and heads above the sidewalk, by floor; the first two entries are not used. */
const SILL = [0, 0, 5.25, 8.95, 12.75, 16.1, 19.55, 23.1, 26.6, 30.1, 33.4, 36.7, 40.0, 43.8, 46.85, 50.2, 53.85];
const HEAD = [0, 0, 7.5, 11.05, 15.0, 18.5, 22.0, 25.5, 29.0, 32.15, 35.4, 38.8, 42.0, 45.5, 48.9, 52.2, 55.35];
const WING_ROOF = 36.1, WING_TOP = 37.3, ROOF = 58.2, TOP = 58.95;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function manhattanBuildingFootprints(origin = MANHATTAN_BUILDING_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = MANHATTAN_BUILDING_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildManhattanBuilding({ THREE, origin = MANHATTAN_BUILDING_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (r, g, b, t = 0) => "rgb(" + [r + t, g + t * 0.9, b + t * 0.8].map(Math.round).join() + ")";
  /* Brick or tile courses in running bond, each unit a slightly different tone, with faint soot. */
  const courses = (r, g0, b, spread, nx, ny, joint, seed) => canvas(512, 512, (g, w, h) => {
    const bw = w / nx, bh = h / ny;
    for (let j = 0; j < ny; j++) for (let i = -1; i < nx; i++) {
      g.fillStyle = rgb(r, g0, b, (hash(seed + ((i + nx) % nx) * 13 + j * 71) - 0.5) * spread);
      g.fillRect((i + (j % 2) / 2) * bw, j * bh, bw + 1, bh + 1);
      g.fillStyle = joint; g.fillRect((i + (j % 2) / 2) * bw, j * bh, 1.5, bh);
    }
    g.fillStyle = joint; for (let j = 0; j < ny; j++) g.fillRect(0, j * bh, w, 1.5);
    for (let i = 0; i < 260; i++) { g.fillStyle = hash(i + seed) > 0.5 ? "rgba(45,28,20,0.09)" : "rgba(255,225,195,0.07)"; g.fillRect(hash(i + 3) * w, hash(i + 500) * h, 22, 7); }
  });
  /* Rock-faced granite: two-foot blocks with broken faces lit from above. One tile is 2.4 x 2.0 m, four courses. */
  const rock = canvas(512, 512, (g, w, h) => {
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) {
      const x = (i + (j % 2) * 0.4) * w / 3, y = j * 128, t = (hash(i * 7 + j * 31) - 0.5) * 26;
      for (const ox of [0, -w]) {
        g.fillStyle = rgb(176, 171, 162, t); g.fillRect(x + ox, y, w / 3 + 1, 128);
        for (let k = 0; k < 26; k++) {
          const a = hash(k + i * 50 + j * 170), b = hash(k * 3 + i * 91 + j * 37), px = x + ox + a * (w / 3 - 50), py = y + 6 + b * 90;
          g.fillStyle = k % 2 ? "rgba(225,222,212,0.30)" : "rgba(80,76,72,0.17)";
          g.beginPath(); g.moveTo(px, py + 14); g.lineTo(px + 26, py); g.lineTo(px + 56, py + 9); g.lineTo(px + 30, py + 24); g.fill();
        }
        g.fillStyle = "rgba(60,52,48,0.55)"; g.fillRect(x + ox, y, 4, 128); g.fillStyle = "rgba(235,232,224,0.35)"; g.fillRect(x + ox, y + 5, w / 3, 5);
      }
      g.fillStyle = "rgba(60,52,48,0.6)"; g.fillRect(0, y, w, 5);
    }
  });
  /* Carved leaf scrolls for friezes and capitals: curls either side of a palmette. One tile is 0.9 m wide. */
  const leaf = canvas(256, 128, (g, w, h) => {
    g.fillStyle = "#86624a"; g.fillRect(0, 0, w, h);
    const draw = (dx, dy, color, width) => {
      g.strokeStyle = color; g.lineWidth = width; g.lineCap = "round";
      for (const x of [0, 128, 256]) for (const s of [-1, 1]) {
        g.beginPath(); g.arc(x + s * 32 + dx, 74 + dy, 22, 0.4, 5.2); g.stroke(); g.beginPath(); g.arc(x + s * 32 + dx, 74 + dy, 8, 0, 6.3); g.stroke();
        for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(x + dx, 112 + dy); g.quadraticCurveTo(x + s * k * 9 + dx, 60 + dy, x + s * (4 + k * 15) + dx, 22 + k * 8 + dy); g.stroke(); }
      }
    };
    draw(3, 4, "#573b2b", 10); draw(0, 0, "#bb9573", 9); draw(-1, -2, "#cba883", 3);
  });
  /* The square lattice of the panels between floors 13, 14 and 15. One tile is four squares wide, two high. */
  const lattice = canvas(256, 128, (g, w, h) => {
    g.fillStyle = "#b08a6c"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const x = i * 64, y = j * 64; g.fillStyle = "#54392a"; g.fillRect(x + 11, y + 11, 42, 42); g.fillStyle = "#a07a5d"; g.fillRect(x + 16, y + 18, 34, 34); g.fillStyle = "#6e4c38"; g.beginPath(); g.arc(x + 33, y + 35, 9, 0, 7); g.fill(); }
  });
  /* Eight double-hung windows side by side: a bright upper sash with sky or a blind, and a screened, darker lower sash. */
  const panes = canvas(1024, 256, (g) => {
    const blind = [0, 0.9, 0.45, 0, 1, 0.3, 0, 0.7];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 70, 128);
      s.addColorStop(0, i % 3 ? "#b4c6d2" : "#8496a2"); s.addColorStop(1, "#73838f"); g.fillStyle = s; g.fillRect(x, 0, 128, 128);
      g.fillStyle = i % 2 ? "#e6e4dc" : "#d3d0c6"; g.fillRect(x, 0, 128, 128 * blind[i]);
      const t = g.createLinearGradient(x, 128, x, 256); t.addColorStop(0, i % 2 ? "#8b8781" : "#67696b"); t.addColorStop(1, "#4a4d50"); g.fillStyle = t; g.fillRect(x, 128, 128, 128);
      g.strokeStyle = "#2e2723"; g.lineWidth = 15; g.strokeRect(x, 0, 128, 256); g.fillStyle = "#2e2723"; g.fillRect(x, 122, 128, 11);
      g.fillStyle = "rgba(255,255,255,0.15)"; g.fillRect(x + 10, 135, 108, 2);
    }
  });
  /* Shop glass: dark rooms behind a soft reflection. */
  const shop = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 90, h); s.addColorStop(0, "#75828a"); s.addColorStop(0.5, "#40494f"); s.addColorStop(1, "#262b2f");
    g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(230,215,180,0.12)"; g.fillRect(0, 0, w, 60);
  });
  /* The shopfront's gray iron with rows of rivets along its edges. One tile is 1.0 x 1.07 m. */
  const iron = canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#6a6664"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) for (const y of [16, 240]) { g.fillStyle = "#3f3c3b"; g.fillRect(i * 43 + 14, y - 7, 15, 15); g.fillStyle = "#8d8986"; g.fillRect(i * 43 + 14, y - 8, 12, 11); }
  });
  /*
   * The south end wall: painted old party-wall brick, scars of the neighbor that stood here, then a pale band with four blocked
   * windows and red tile at the top. One tile covers the whole wall. The mural seen in 2025 is not drawn.
   */
  const party = canvas(1024, 1024, (g, w, h) => {
    const Y = (m) => h - m / WING_TOP * h;
    g.fillStyle = "#7d5a4c"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const t = hash(i + 9); g.fillStyle = t > 0.6 ? "rgba(195,165,140,0.16)" : "rgba(70,42,32,0.15)"; g.fillRect(hash(i) * w, Y(29.6) + hash(i + 4000) * h, 10 + t * 36, 4); }
    g.fillStyle = "rgba(75,50,40,0.35)"; for (const m of [5, 8.6, 12.2, 15.8, 19.4, 23, 26.4]) g.fillRect(0, Y(m), w, 5);
    g.fillStyle = "#3f2c26"; for (const [x, y0, y1] of [[0.2, 29, 22], [0.6, 28.5, 0], [0.86, 28, 21], [0.022, 29, 12]]) g.fillRect(x * w, Y(y0), 8, (y0 - y1) / WING_TOP * h);
    g.fillStyle = "#e0ab8e"; g.fillRect(0, Y(33.3), w, (33.3 - 29.6) / WING_TOP * h);
    g.strokeStyle = "#c08d72"; g.lineWidth = 4; for (const x of [0.13, 0.36, 0.6, 0.83]) g.strokeRect(x * w, Y(32.6), 78, 2.5 / WING_TOP * h);
    for (let j = 0; j < 14; j++) for (let i = 0; i < 68; i++) { g.fillStyle = rgb(190, 112, 86, (hash(i * 3 + j * 91) - 0.5) * 26); g.fillRect(i * 15.2, j * 7.85, 14.5, 7.2); }
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    brick: mat(courses(184, 148, 122, 26, 8, 24, "rgba(80,52,38,0.35)", 5), 0xffffff, 0.9),
    brickE: mat(courses(156, 127, 107, 24, 8, 24, "rgba(60,40,30,0.4)", 77), 0xffffff, 0.9),
    tc: mat(courses(186, 148, 114, 14, 3, 6, "rgba(90,58,40,0.25)", 31), 0xffffff, 0.8),
    rock: mat(rock, 0xffffff, 0.95), stone: mat(null, 0xaaa69c, 0.9),
    leaf: mat(leaf, 0xffffff, 0.85), lattice: mat(lattice, 0xffffff, 0.85),
    tile: mat(courses(196, 124, 100, 26, 8, 16, "rgba(110,55,40,0.35)", 60), 0xffffff, 0.85), party: mat(party, 0xffffff, 0.95), quoin: mat(null, 0xe3cfa6, 0.9),
    glass: mat(panes, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05), sash: mat(null, 0x2e2723, 0.7),
    iron: mat(iron, 0xffffff, 0.7, 0.1), post: mat(null, 0x625e5c, 0.7, 0.1), door: mat(null, 0x7a4b2c, 0.7),
    roof: mat(null, 0xe2e1dc, 0.95), wingroof: mat(null, 0xc9c5bb, 0.95), coping: mat(null, 0x9d7a62, 0.9),
    seam: mat(null, 0x98a2a8, 0.7, 0.15), unit: mat(null, 0xc2c4c2, 0.75, 0.1), fan: mat(null, 0x3b3b3b, 0.8),
  };
  /* The size of one texture tile in metres, for walls mapped by distance. */
  const TILE = { brick: [1.8, 1.8], brickE: [1.8, 1.8], tc: [2.1, 2.4], rock: [2.4, 2.1], leaf: [0.9, 0.62], lattice: [1.5, 0.72], tile: [2.4, 2.4], party: [2 * HU, WING_TOP], shop: [3.4, 3.4], iron: [1.0, 1.07] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat four-sided face, corners counterclockwise from outside; uv lists four [u, v] pairs. */
  const quad = (m, a, b, c, d, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] };
    const p = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    if (Math.hypot(...n) < 1e-9) { const r = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; n = [p[1] * r[2] - p[2] * r[1], p[2] * r[0] - p[0] * r[2], p[0] * r[1] - p[1] * r[0]]; }
    const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    uv ??= [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const [v, t] of [[a, uv[0]], [b, uv[1]], [c, uv[2]], [a, uv[0]], [c, uv[2]], [d, uv[3]]]) { h.pos.push(...v); h.nor.push(...n); h.uv.push(...t); }
  };
  /* A wall's own frame: s metres along it, y up, d metres out from it. dir is the direction of s in plan; out is to its right-hand side. */
  const frame = (x, z, dx, dz) => ({
    at: (s, y, d) => [x + dx * s - dz * d, y, z + dz * s + dx * d],
    sub: (s0, d0, s1, d1) => { const l = Math.hypot(s1 - s0, d1 - d0), a = (s1 - s0) / l, b = (d1 - d0) / l; return [frame(x + dx * s0 - dz * d0, z + dz * s0 + dx * d0, dx * a - dz * b, dz * a + dx * b), l]; },
  });
  /* Texture coordinates by distance for a face from (s0, y0) to (s1, y1). */
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) quad(m, p(s0, y0, d1), p(s1, y0, d1), p(s1, y1, d1), p(s0, y1, d1), span(m, s0, s1, y0, y1));
    if (faces.includes("l")) quad(m, p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0), span(m, d0, d1, y0, y1));
    if (faces.includes("r")) quad(m, p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1), span(m, d0, d1, y0, y1));
    if (faces.includes("t")) quad(m, p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0), span(m, s0, s1, d0, d1));
    if (faces.includes("b")) quad(m, p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1), span(m, s0, s1, d0, d1));
  };
  /* An upright shaft with n sides at (s, d) on a wall; r1 is its radius at the top. */
  const shaft = (F, m, s, d, r, y0, y1, n = 6, r1 = r, cap = false) => {
    if (m === "leaf") m = "tc";   // carved knobs are too small for the leaf pattern
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI, at = (t, q, y) => F.at(s + Math.sin(t) * q, y, d + Math.cos(t) * q);
      quad(m, at(a, r, y0), at(b, r, y0), at(b, r1, y1), at(a, r1, y1), span(m, i * 0.2, i * 0.2 + 0.2, y0, y1));
      if (cap) quad(m, at(a, r1, y1), at(b, r1, y1), F.at(s, y1, d), F.at(s, y1, d));
    }
  };
  /* A raised band between two lines of [s, y] points (inner and outer), from depth d0 out to d1: front, outer and inner edges. */
  const ribbon = (F, m, inner, outer, d0, d1) => {
    let run = 0;
    for (let i = 0; i + 1 < inner.length; i++) {
      const [a, b, c, e] = [inner[i], outer[i], outer[i + 1], inner[i + 1]], l = Math.hypot(c[0] - b[0], c[1] - b[1]), w = TILE[m]?.[0] ?? 1;
      const p = (q, d) => F.at(q[0], q[1], d);
      quad(m, p(a, d1), p(e, d1), p(c, d1), p(b, d1), [[run / w, 0], [(run + l) / w, 0], [(run + l) / w, 0.9], [run / w, 0.9]]);
      quad(m, p(b, d1), p(c, d1), p(c, d0), p(b, d0)); quad(m, p(a, d0), p(e, d0), p(e, d1), p(a, d1));
      run += l;
    }
  };
  /* Points of a half circle from the left side over the top to the right side. */
  const half = (cs, cy, r, n, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [cs + Math.cos(a) * r, cy + Math.sin(a) * ry]; });
  const arcBand = (F, m, cs, cy, r0, r1, d0, d1, n = 12, ry = 1) => ribbon(F, m, half(cs, cy, r0, n, r0 * ry), half(cs, cy, r1, n, r1 * ry), d0, d1);
  /* A wall panel from s0 to s1 and cy to y1 with a round-headed opening, its curved underside, and glass set back in it. */
  const archWall = (F, m, s0, s1, cy, y1, cs, r, d, back, glass, n = 12, ry = 1) => {
    const pts = half(cs, cy, r, n, r * ry), p = F.at, face = (a, b) => quad(m, p(a[0], a[1], d), p(b[0], b[1], d), p(b[0], y1, d), p(a[0], y1, d), [[a[0], a[1]], [b[0], b[1]], [b[0], y1], [a[0], y1]].map(([s, y]) => [s / (TILE[m]?.[0] ?? 1), y / (TILE[m]?.[1] ?? 1)]));
    if (cs - r - s0 > 0.01) face([s0, cy], pts[0]); if (s1 - cs - r > 0.01) face(pts[n], [s1, cy]);
    for (let i = 0; i < n; i++) {
      face(pts[i], pts[i + 1]);
      quad(m, p(...pts[i], back), p(...pts[i + 1], back), p(...pts[i + 1], d), p(...pts[i], d));
      quad(glass, p(pts[i][0], cy, back), p(pts[i + 1][0], cy, back), p(...pts[i + 1], back), p(...pts[i], back), [[0.03, 0.3], [0.1, 0.3], [0.1, 0.6], [0.03, 0.6]]);
    }
  };

  /* ---------- shared parts ---------- */
  const GL = -0.28;                                        // window glass sits this far behind the wall
  let serial = 0;
  /* One double-hung window from s0 to s1 at depth d, picked from the eight painted ones. */
  const sash = (F, s0, s1, y0, y1, d = GL) => { const k = Math.floor(hash(++serial) * 8), p = F.at; quad("glass", p(s0, y0, d), p(s1, y0, d), p(s1, y1, d), p(s0, y1, d), [[k / 8, 0], [(k + 1) / 8, 0], [(k + 1) / 8, 1], [k / 8, 1]]); };
  /* n windows between s0 and s1 with terra-cotta mullions between them. */
  const windows = (F, s0, s1, y0, y1, n, mull = 0.24, m = "tc") => {
    const w = (s1 - s0 - mull * (n - 1)) / n;
    for (let i = 0; i < n; i++) { const a = s0 + i * (w + mull); sash(F, a, a + w, y0, y1); if (i) box(F, m, a - mull, a, y0, y1, GL, -0.08, "flr"); }
  };
  /* The wall between two floors' windows, and the ledge under the upper ones. */
  const under = (F, m, s0, s1, y0, y1, ledge = "tc") => { box(F, m, s0, s1, y0, y1 - 0.16, GL, -0.05, "fb"); box(F, ledge, s0, s1, y1 - 0.16, y1, GL, 0.06, "ftb"); };
  /* A band that follows a projecting bay's plan: pts is a list of [s, d] from left to right. */
  const ring = (F, m, pts, y0, y1, faces = "f") => {
    let run = 0; const p = F.at, B = -0.24;
    for (let i = 0; i + 1 < pts.length; i++) {
      const [a, b] = [pts[i], pts[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      quad(m, p(a[0], y0, a[1]), p(b[0], y0, b[1]), p(b[0], y1, b[1]), p(a[0], y1, a[1]), span(m, run, run + l, y0, y1)); run += l;
      if (faces.includes("t")) quad(m, p(a[0], y1, a[1]), p(b[0], y1, b[1]), p(b[0], y1, B), p(a[0], y1, B));
      if (faces.includes("b")) quad(m, p(a[0], y0, B), p(b[0], y0, B), p(b[0], y0, b[1]), p(a[0], y0, a[1]));
    }
  };
  /* A sloping skin between a lower plan and an upper plan with the same number of points. */
  const loft = (F, m, lo, y0, hi, y1) => { for (let i = 0; i + 1 < lo.length; i++) quad(m, F.at(lo[i][0], y0, lo[i][1]), F.at(lo[i + 1][0], y0, lo[i + 1][1]), F.at(hi[i + 1][0], y1, hi[i + 1][1]), F.at(hi[i][0], y1, hi[i][1]), [[i * 0.2, y0 / 2], [i * 0.2 + 0.2, y0 / 2], [i * 0.2 + 0.2, y1 / 2], [i * 0.2, y1 / 2]]); };
  const shrink = (pts, c, k) => pts.map(([s, d]) => [c + (s - c) * k, d * k]);
  /* Plans of the two kinds of bay, grown outward by g: a round segment, and three straight sides. */
  const DEEP = 1.0, SLANT = 0.98;
  const roundPlan = (s0, s1) => (g = 0) => {
    const w = (s1 - s0) / 2, c = s0 + w, R = (w * w + DEEP * DEEP) / (2 * DEEP), A = Math.asin(w / R), n = 10;
    return Array.from({ length: n + 1 }, (_, i) => { const a = -A + 2 * A * i / n; return [c + Math.sin(a) * (R + g), i % n ? DEEP - R + Math.cos(a) * (R + g) : 0]; });
  };
  const threePlan = (s0, s1) => (g = 0) => [[s0 - g * 1.4, 0], [s0 + SLANT - g * 0.41, DEEP + g], [s1 - SLANT + g * 0.41, DEEP + g], [s1 + g * 1.4, 0]];
  /*
   * One projecting bay, floors f0 to f1. round: two flat windows meeting at a middle post behind curved bands; else three sides with
   * a window each. carved lists the floors whose sill band is carved leaf work; cap adds a carved band over the top floor.
   */
  const bay = (F, wall, s0, s1, f0, f1, round, carved, cap) => {
    const plan = (round ? roundPlan : threePlan)(s0, s1), c = (s0 + s1) / 2, full = plan();
    const nodes = round ? [[s0 + 0.12, -0.02], [c, DEEP - 0.14], [s1 - 0.12, -0.02]] : [[s0 + 0.05, 0], [full[1][0], DEEP - 0.05], [full[2][0], DEEP - 0.05], [s1 - 0.05, 0]];
    for (let f = f0; f <= f1; f++) {
      const y0 = f === f0 ? SILL[f] - 0.95 : HEAD[f - 1], y1 = SILL[f];
      if (f > f0) { ring(F, "tc", plan(0.03), y0, y0 + 0.2, "fb"); ring(F, carved.includes(f) ? "leaf" : wall, full, y0 + 0.2, y1 - 0.16); ring(F, "tc", plan(0.1), y1 - 0.16, y1, "ftb"); }
      for (let i = 0; i + 1 < nodes.length; i++) { const [G, l] = F.sub(...nodes[i], ...nodes[i + 1]); sash(G, 0.1, l - 0.1, SILL[f], HEAD[f], -0.06); }
      for (const [s, d] of nodes) shaft(F, "tc", s, d, 0.13, SILL[f], HEAD[f], 6);
    }
    if (cap) { const y = HEAD[f1]; ring(F, "tc", plan(0.03), y, y + 0.2, "fb"); ring(F, "leaf", plan(0.05), y + 0.2, y + 0.95); ring(F, "tc", plan(0.16), y + 0.95, y + 1.15, "ftb"); if (!round) ring(F, "coping", plan(0.02), y + 1.15, y + 1.5, "ft"); }
    else { const y = HEAD[f1]; ring(F, "tc", plan(0.05), y, y + 0.4, "fb"); ring(F, "tc", plan(0.14), y + 0.4, y + 0.6, "ftb"); }
    return { plan, c, full };
  };
  /* The smooth bowl under a round bay, with a carved strip down its middle. */
  const bowl = (F, { plan, c }) => {
    ring(F, "tc", plan(0.16), 12.55, 12.75, "ftb"); ring(F, "tc", plan(0.07), 12.3, 12.55, "fb");
    const steps = [[1, 12.3], [0.98, 11.95], [0.86, 11.85], [0.84, 11.72], [0.74, 11.66], [0.55, 11.4], [0.3, 11.2], [0.08, 11.1]], base = plan();
    for (let i = 0; i + 1 < steps.length; i++) {
      const [k1, y1] = steps[i], [k0, y0] = steps[i + 1]; loft(F, "tc", shrink(base, c, k0), y0, shrink(base, c, k1), y1);
      if (i > 2) quad("leaf", F.at(c - 0.17, y0, DEEP * k0 + 0.07), F.at(c + 0.17, y0, DEEP * k0 + 0.07), F.at(c + 0.17, y1, DEEP * k1 + 0.07), F.at(c - 0.17, y1, DEEP * k1 + 0.07), [[0.1, i * 0.4], [0.5, i * 0.4], [0.5, i * 0.4 + 0.4], [0.1, i * 0.4 + 0.4]]);
    }
    shaft(F, "tc", c, DEEP * 0.78, 0.16, 11.5, 11.8, 6, 0.22, true);
  };
  /* The plain stepped corbel under a three-sided bay on Plymouth Ct. */
  const corbel = (F, { plan, c }) => {
    ring(F, "tc", plan(0.14), 12.5, 12.75, "ftb"); const b = plan(0.02);
    [[1, 12.5, 0.9, 12.2], [0.9, 12.2, 0.72, 11.75], [0.72, 11.75, 0.62, 11.3]].forEach(([k1, y1, k0, y0]) => loft(F, "tc", b.map(([s, d]) => [c + (s - c) * (0.5 + k0 / 2), d * (k0 * 1.6 - 0.62)]), y0, b.map(([s, d]) => [c + (s - c) * (0.5 + k1 / 2), d * (k1 * 1.6 - 0.6)]), y1));
  };
  /* Two sloping carved brackets that carry a three-sided bay on Dearborn, and the carved underside with its bosses. */
  const brackets = (F, { plan, c }) => {
    ring(F, "leaf", plan(0.05), 15.0, 15.9, "fb"); ring(F, "tc", plan(0.14), 15.9, 16.1, "ftb"); ring(F, "tc", plan(0.1), 14.88, 15.02, "fb");
    const curve = [[12.6, 0.14], [13.2, 0.2], [13.9, 0.42], [14.5, 0.72], [14.9, 0.98]], p = F.at;
    for (const s of [c - 0.78, c + 0.78]) for (let i = 0; i + 1 < curve.length; i++) {
      const [[y0, d0], [y1, d1]] = [curve[i], curve[i + 1]], a = s - 0.15, b = s + 0.15;
      quad("leaf", p(a, y0, d0), p(b, y0, d0), p(b, y1, d1), p(a, y1, d1), [[0.05, y0], [0.4, y0], [0.4, y1], [0.05, y1]]);
      quad("tc", p(a, y0, GL), p(a, y0, d0), p(a, y1, d1), p(a, y1, GL)); quad("tc", p(b, y0, d0), p(b, y0, GL), p(b, y1, GL), p(b, y1, d1));
    }
    for (const s of [c - 1.45, c, c + 1.45]) shaft(F, "tc", s, s === c ? 0.62 : 0.32, 0.1, 14.55, 14.9, 6, 0.32);
  };
  /* A carved wheel: two rings and a boss on the cornice frieze. */
  const wheel = (F, s, y, r, d) => {
    const at = (a, q, e) => F.at(s + Math.sin(a) * q, y + Math.cos(a) * q, e), n = 10;
    for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n; quad("tc", at(a, r * 0.72, d + 0.1), at(b, r * 0.72, d + 0.1), at(b, r, d + 0.1), at(a, r, d + 0.1)); quad("tc", at(a, r, d + 0.1), at(b, r, d + 0.1), at(b, r, d), at(a, r, d)); quad("coping", at(b, r * 0.72, d + 0.1), at(a, r * 0.72, d + 0.1), at(a, r * 0.72, d), at(b, r * 0.72, d)); }
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.785; box(F, "tc", s + Math.sin(a) * r * 0.36 - 0.07, s + Math.sin(a) * r * 0.36 + 0.07, y + Math.cos(a) * r * 0.36 - 0.07, y + Math.cos(a) * r * 0.36 + 0.07, d, d + 0.09, "flrtb"); }
  };

  /* ---------- the two street fronts ---------- */
  /* Nine bays from the left end of each front; both fronts are symmetrical. The pier between bays runs from one's end to the next's start. */
  const half9 = [[1.5, 4.8], [6.5, 9.8], [10.55, 13.85], [15.35, 19.55]], BAYS = [...half9, [HV - 2.12, HV + 2.12], ...half9.map(([a, b]) => [L - b, L - a]).reverse()];
  const W = frame(-HU, -HV, 0, 1), E = frame(HU, HV, 0, -1), T0 = WING, T1 = L - WING;
  const street = (F, west) => {
    const wall = west ? "brick" : "brickE", p = F.at;
    /* Piers: floors 2 and 3, then brick up to the wings' or the tower's top. */
    const gaps = BAYS.map(([a], i) => [i ? BAYS[i - 1][1] : 0, a]).concat([[BAYS[8][1], L]]);
    gaps.forEach(([a, b], i) => {
      const ta = Math.max(a, T0), tb = Math.min(b, T1), end = i === 0 || i === 9, sides = "f" + (i ? "l" : "") + (i < 9 ? "r" : ""), side = i ? "lr" : "";
      if (west) { box(F, "stone", a, b, 5.07, 12.15, GL, 0, sides); for (let j = 0; j < 12; j++) { const y = 5.12 + j * 0.585, d = 0.06 + hash(i * 40 + j) * 0.1; box(F, "rock", a + 0.03, b - 0.03, y, y + 0.55, 0, d, "flrtb"); } }
      else box(F, wall, a, b, 5.07, 12.15, GL, 0, sides);
      /* Wing piers stop at the wing's parapet; the tower's end piers start behind it. */
      box(F, wall, a, b, 12.6, i === 0 || i === 9 ? 29.65 : 56.1, GL, 0, sides);
      /* Shopfront columns. */
      box(F, "post", a + (end ? 0 : 0.1), b - (end ? 0 : 0.1), 0, 4.0, -0.6, 0.04, sides); box(F, "post", a + 0.02, b - 0.02, 0, 0.35, 0, 0.1, "flrt"); box(F, "post", a + 0.02, b - 0.02, 3.75, 4.0, 0, 0.09, "flrb");
      if (i > 0 && i < 9) {
        /* The leafy capitals of floor 12. */
        box(F, "leaf", ta + 0.03, tb - 0.03, 41.05, 41.9, 0, 0.12, "flrb"); box(F, "leaf", ta + 0.01, tb - 0.01, 41.9, 42.25, 0, 0.24, "flrb");
        const n = b - a > 1 ? 2 : 1; for (let k = 0; k < n; k++) shaft(F, "tc", ta + (tb - ta) * (k + 0.5) / n, 0.14, 0.12, 41.2, 41.75, 5, 0.26);
      }
    });
    /* The wings' own 10th floor and parapet, and their 9th-floor wall. */
    for (const s of [0, 1]) {
      const at = (x) => (s ? L - x : x), pair = (a, b) => [Math.min(at(a), at(b)), Math.max(at(a), at(b))];
      const [w0, w1] = pair(1.05, 4.1), [o0, o1] = pair(0, 1.05), [i0, i1] = pair(4.1, WING), [a, b] = pair(0, WING);
      box(F, wall, o0, o1, 33.35, 35.4, GL, 0, s ? "fl" : "fr"); box(F, wall, i0, i1, 33.35, 35.4, GL, 0, s ? "fr" : "fl"); windows(F, w0, w1, SILL[10], HEAD[10], 2);
      box(F, wall, a, b, 35.4, WING_TOP, GL, 0, "fb"); box(F, "coping", a, b, WING_TOP, WING_TOP + 0.12, -0.35, 0.07, "fktb" + (s ? "r" : "l"));
      /* The tower's end pier shows above the wing; below that it's the pier between the first two bays. */
      const [t0, t1] = pair(WING, 6.5); box(F, wall, t0, t1, 35.2, 36.2, 0, 0.05, "flrtb");
      /* The 9th floor: three small arched windows on Dearborn, a pair on Plymouth Ct. */
      const [b0, b1] = BAYS[s ? 8 : 0], [e0, e1] = pair(0, 1.5); box(F, wall, e0, e1, 29.65, 33.05, GL, 0, s ? "fl" : "fr"); const [g0, g1] = pair(4.8, WING); box(F, wall, g0, g1, 29.65, 33.05, GL, 0, "f");
      if (west) { const w = (b1 - b0) / 3; box(F, wall, b0, b1, 29.65, 30.2, GL, 0, "ft"); for (let k = 0; k < 3; k++) { const s0 = b0 + k * w, c = s0 + w / 2, r = 0.36; sash(F, c - r, c + r, 30.2, 31.45); box(F, wall, s0, c - r, 30.2, 31.45, GL, 0, "fr"); box(F, wall, c + r, s0 + w, 30.2, 31.45, GL, 0, "fl"); archWall(F, wall, s0, s0 + w, 31.45, 33.05, c, r, 0, GL, "glass", 8); arcBand(F, "tc", c, 31.45, r, r + 0.1, 0, 0.05, 8); } }
      else { windows(F, b0, b1, SILL[9], HEAD[9], 2); box(F, wall, b0, b1, HEAD[9], 33.05, GL, -0.05, "fb"); }
    }
    /* Belts: the sills of floors 4, 9 and 10. The wing's 10th floor stands on the last one. */
    box(F, "tc", 0, L, 12.15, 12.45, 0, 0.12, "fb"); box(F, "tc", 0, L, 12.45, 12.6, 0, 0.2, "ftb"); box(F, "tc", 0, L, 29.65, 29.9, 0, 0.1, "ftb");
    box(F, "leaf", 0, L, 33.0, 33.2, 0, 0.1, "fb"); box(F, "tc", 0, L, 33.2, 33.36, 0, 0.17, "ftb");
    /* The bays themselves. */
    BAYS.forEach(([a, b], i) => {
      const mid = i > 2 && i < 6, edge = i === 0 || i === 8, projects = west || mid || edge;
      const low = !west && projects ? 3 : 2, m = west ? "rock" : wall, lip = west ? "stone" : "tc";
      /* Floors 2 and 3, and the wall over them. */
      box(F, "stone", a, b, 5.07, 5.25, GL, 0.1, "ftb"); windows(F, a, b, SILL[2], HEAD[2], low); box(F, m, a, b, HEAD[2], 8.7, GL, west ? 0.05 : -0.05, "fb"); box(F, lip, a, b, 8.7, 8.95, GL, 0.1, "ftb");
      windows(F, a, b, SILL[3], HEAD[3], low); box(F, m, a, b, HEAD[3], 12.15, GL, west ? 0.05 : -0.05, "fb");
      if (!west || mid) { windows(F, a, b, SILL[4], HEAD[4], projects ? 3 : 2); box(F, "tc", a, b, 12.45, 12.75, GL, 0.06, "ftb"); }
      if (projects) {
        const first = west && mid ? 5 : 4, last = mid ? 11 : 8, B = bay(F, wall, a, b, first, last, west && !mid, west ? (mid ? [9] : [5]) : [], west);
        if (!west) corbel(F, B); else if (mid) brackets(F, B); else bowl(F, B);
      }
      /* Flat windows above the bays, or all the way up where nothing projects. */
      const from = mid ? 12 : edge ? 99 : west ? 9 : 5;
      for (let f = from; f <= 12; f++) { const y = SILL[f] + (mid ? 0.32 : 0); under(F, wall, a, b, HEAD[f - 1] + (f === from && projects ? 0.35 : 0), y); windows(F, a, b, y, HEAD[f], mid ? 3 : 2); }
      if (edge) return;
      /* Floors 13 to 15: windows between round shafts, lattice panels, and round arches at the top; floor 16 has three small windows. */
      const n = mid ? 3 : 2, w = (b - a) / n, panel = west ? "lattice" : wall; box(F, wall, a, b, HEAD[12], SILL[13], GL, -0.05, "fb");
      for (const f of [13, 14, 15]) {
        if (f > 13) { box(F, "tc", a, b, HEAD[f - 1], HEAD[f - 1] + 0.16, GL, 0.02, "fb"); box(F, panel, a, b, HEAD[f - 1] + 0.16, SILL[f] - 0.16, GL, -0.05); box(F, "tc", a, b, SILL[f] - 0.16, SILL[f], GL, 0.06, "ftb"); }
        const top = f === 15 ? 51.3 : HEAD[f]; windows(F, a, b, SILL[f], top, n, 0.3, wall);
        for (let k = 1; k < n; k++) { const s = a + k * w; shaft(F, "tc", s, 0, 0.13, SILL[f], top - 0.3, 6); shaft(F, "tc", s, 0.02, 0.13, top - 0.34, top, 6, 0.26); }
      }
      for (let k = 0; k < n; k++) { const s0 = a + k * w, c = s0 + w / 2, r = w / 2 - 0.15; archWall(F, wall, s0, s0 + w, 51.3, 53.3, c, r, 0, GL, "glass", 10); arcBand(F, "tc", c, 51.3, r - 0.01, r + 0.13, 0, 0.09, 10); box(F, "sash", c - r, c + r, 51.27, 51.36, GL, -0.18, "ftb"); }
      box(F, wall, a, b, 53.3, SILL[16], GL, -0.02, "ft"); windows(F, a, b, SILL[16], HEAD[16], 3, 0.26); box(F, wall, a, b, HEAD[16], 56.1, GL, -0.02, "fb");
    });
    /* The carved cornice over floor 12, the belts of floors 15 and 16, and the crowning cornice. */
    const belt = (m, y0, y1, d, faces = "flrtb") => box(F, m, T0 - d, T1 + d, y0, y1, 0, d, faces);
    belt("tc", 42.25, 42.55, 0.2); belt("leaf", 42.55, 43.2, 0.3); belt("tc", 43.2, 43.62, 0.44);
    for (let s = T0 + 0.1; s < T1; s += 0.4) box(F, "tc", s, s + 0.2, 42.38, 42.55, 0.2, 0.3, "flrb");
    belt("tc", 53.3, 53.55, 0.12); belt("tc", 56.1, 56.35, 0.16); belt(wall, 56.35, 58.2, 0.05, "flr");
    belt("tc", 56.95, 57.15, 0.2); belt("tc", 58.2, 58.5, 0.4, "flrb"); belt("tc", 58.5, 58.75, 0.5, "flrtb"); belt("coping", 58.75, TOP, 0.42, "flrt");
    /* Pairs of carved wheels over the wide piers and single ones over the narrow piers, with little corbels between. */
    const wheels = []; gaps.slice(1, 9).forEach(([a, b], i) => { const c = (Math.max(a, T0) + b) / 2; wheels.push(...(b - a > 1 && west ? [c - 0.53, c + 0.53] : west ? [c] : [])); });
    for (const s of wheels) { box(F, "leaf", s - 0.53, s + 0.53, 57.15, 58.2, 0.05, 0.22, "flr"); wheel(F, s, 57.68, 0.45, 0.22); }
    for (let k = 0; k < 47; k++) { const s = T0 + 0.35 + k * (T1 - T0 - 0.7) / 46; if (wheels.some((w) => Math.abs(w - s) < 0.66)) continue; box(F, "tc", s - 0.13, s + 0.13, 57.5, 58.2, 0.05, 0.32, "flrb"); box(F, "tc", s - 0.1, s + 0.1, 57.15, 57.5, 0.05, 0.18, "flr"); }
    /* The shopfront: a riveted iron beam, glass between posts, and doors. */
    box(F, "iron", 0, L, 4.0, 5.07, 0, 0.06, "ftb"); box(F, "post", 0, L, 4.0, 5.07, -0.6, 0, "b");
    BAYS.forEach(([a0, b0], i) => {
      const a = a0 - 0.1, b = b0 + 0.1, c = (a + b) / 2, D = i === 4 ? -1.5 : -0.55, glass = (s0, s1, y0, y1, d = D) => quad("shop", p(s0, y0, d), p(s1, y0, d), p(s1, y1, d), p(s0, y1, d), span("shop", s0 + i, s1 + i, y0, y1));
      glass(a, b, 0, 4.0); box(F, "post", a, b, 3.0, 3.12, D, D + 0.1, "ftb"); box(F, "post", a, b, 3.85, 4.0, D, D + 0.12, "fb");
      if (i === 4) {
        /* The entrance: a deep recess with round iron columns and four wooden doors on Dearborn, two on Plymouth Ct. */
        for (const s of [a, b]) { const l = s === a; quad("post", ...(l ? [p(s, 0, -0.6), p(s, 0, D), p(s, 4, D), p(s, 4, -0.6)] : [p(s, 0, D), p(s, 0, -0.6), p(s, 4, -0.6), p(s, 4, D)]), [[0, 0], [1, 0], [1, 4], [0, 4]]); }
        quad("post", p(a, 4.0, D), p(b, 4.0, D), p(b, 4.0, -0.6), p(a, 4.0, -0.6));
        if (west) for (const s of [a + 0.32, b - 0.32]) { shaft(F, "post", s, -0.3, 0.27, 0.3, 3.7, 14, 0.24); shaft(F, "post", s, -0.3, 0.33, 0, 0.3, 14, 0.33, true); shaft(F, "post", s, -0.3, 0.25, 3.7, 4.0, 14, 0.38); }
        const n = west ? 4 : 2; for (let k = 0; k < n; k++) { const s = c + (k - n / 2) * 0.95; box(F, "door", s + 0.03, s + 0.92, 0.02, 2.6, D, D + 0.08, "flrt"); glass(s + 0.2, s + 0.75, 0.6, 2.35, D + 0.14); }
      } else {
        box(F, "post", a, b, 0, 0.45, D, D + 0.12, "ft"); for (const s of [a + (b - a) / 3, b - (b - a) / 3]) box(F, "post", s - 0.05, s + 0.05, 0.45, 3.9, D, D + 0.12, "flr");
        if (i % 3 === 2) { box(F, "sash", b - 1.15, b - 0.12, 0.02, 2.5, D, D + 0.17, "flrt"); glass(b - 1.0, b - 0.27, 0.35, 2.3, D + 0.23); }
      }
    });
  };
  street(W, true); street(E, false);

  /* ---------- the end walls ---------- */
  const S = frame(-HU, HV, 1, 0), N = frame(HU, -HV, -1, 0), TS = frame(-HU, HT, 1, 0), TN = frame(HU, -HT, -1, 0), Wd = 2 * HU;
  box(S, "party", 0, Wd, 0, WING_TOP, 0, 0, "f"); box(N, "brickE", 0, Wd, 0, WING_TOP, 0, 0, "f");
  for (const F of [S, N]) box(F, "coping", 0, Wd, WING_TOP, WING_TOP + 0.12, -0.35, 0.07, "fkt");
  /* The tower's ends: brown brick corners and top, red tile between, and four columns of windows with cream toothed borders. */
  for (const [F, west] of [[TS, 0], [TN, 1]]) {
    const cols = [3.4, 7.3, 13.0, 16.9].map((c) => [c - 0.55, c + 0.55]), C0 = 1.75, C1 = Wd - 1.75;
    let from = C0;
    for (const [a, b] of [...cols, [C1, C1]]) {
      box(F, "tile", from, a, WING_ROOF, 56.1, 0, 0, "f"); from = b; if (a === b) break;
      let y = WING_ROOF;
      for (let f = 11; f <= 16; f++) {
        const y0 = SILL[f] + 0.2, y1 = Math.min(HEAD[f], SILL[f] + 1.95); box(F, "tile", a, b, y, y0, GL, 0, "ft"); box(F, "tile", a, b, y1, y1 + 0.02, GL, 0, "b"); sash(F, a, b, y0, y1); y = y1;
        box(F, "tile", a, a + 0.01, y0, y1, GL, 0, "r"); box(F, "tile", b - 0.01, b, y0, y1, GL, 0, "l"); box(F, "quoin", a - 0.1, b + 0.1, y0 - 0.14, y0, 0, 0.09, "flrtb");
        for (let k = 0; k < 4; k++) { const h = (y1 - y0) / 4, w = k % 2 ? 0.14 : 0.26; box(F, "quoin", a - w, a, y0 + k * h, y0 + k * h + h, 0, 0.05, "flrt"); box(F, "quoin", b, b + w, y0 + k * h, y0 + k * h + h, 0, 0.05, "flrt"); }
      }
      box(F, "tile", a, b, y, 56.1, 0, 0, "f");
    }
    for (const [a, b, m] of [[0, C0, west ? "brickE" : "brick"], [C1, Wd, west ? "brick" : "brickE"]]) {
      box(F, m, a, b, WING_ROOF, 56.1, 0, 0.08, "flr");
      const carved = m === "brick"; box(F, carved ? "leaf" : "tc", a, b, 41.05, 41.9, 0.08, 0.2, "flrb"); box(F, carved ? "leaf" : "tc", a, b, 41.9, 42.25, 0.08, 0.28, "flrb");
      const inner = a ? "l" : "r"; box(F, "tc", a, b, 42.25, 42.55, 0.08, 0.2, "f" + inner); box(F, "leaf", a, b, 42.55, 43.2, 0.08, 0.3, "fb" + inner); box(F, "tc", a, b, 43.2, 43.62, 0.08, 0.44, "ftb" + inner); box(F, "tc", a, b, 53.3, 53.55, 0.08, 0.12, "ftb" + inner);
    }
    box(F, "brick", 0, Wd, 56.35, 58.2, 0, 0.05, "f"); box(F, "tc", 0, Wd, 56.1, 56.35, 0, 0.16, "ftb"); box(F, "tc", 0, Wd, 56.95, 57.15, 0, 0.2, "ftb");
    box(F, "tc", 0, Wd, 58.2, 58.5, 0, 0.4, "fb"); box(F, "tc", 0, Wd, 58.5, 58.75, 0, 0.5, "ftb"); box(F, "coping", 0, Wd, 58.75, TOP, 0, 0.42, "ft");
    for (let k = 0; k < 27; k++) { const s = 0.35 + k * (Wd - 0.7) / 26; box(F, "tc", s - 0.13, s + 0.13, 57.45, 58.2, 0.05, 0.32, "flrb"); }
  }

  /* ---------- roofs ---------- */
  /* A box in plan coordinates: u east, v south from the middle. "k" is its north face. */
  const block = (m, u0, u1, v0, v1, y0, y1, faces = "flrkt") => {
    const F = frame(u0, v1, 1, 0), B = frame(u1, v0, -1, 0), w = u1 - u0, d = v1 - v0;
    box(F, m, 0, w, y0, y1, -d, 0, faces.replace("k", "")); if (faces.includes("k")) box(B, m, 0, w, y0, y1, 0, 0, "f");
  };
  /* Wing roofs with their inside parapets, then the tower's roof and parapet. */
  for (const s of [-1, 1]) {
    const v0 = s > 0 ? HT : -HV, v1 = s > 0 ? HV : -HT; block("wingroof", -HU + 0.35, HU - 0.35, v0 + (s < 0 ? 0.35 : 0), v1 - (s > 0 ? 0.35 : 0), WING_ROOF - 0.1, WING_ROOF, "t");
    for (const u of [-1, 1]) { const x = u * (HU - 0.35), f = u > 0 ? frame(x, v0, 0, 1) : frame(x, v1, 0, -1); box(f, "coping", 0, WING, WING_ROOF, WING_TOP, 0, 0, "f"); }
    const f = s > 0 ? frame(HU, HV - 0.35, -1, 0) : frame(-HU, -HV + 0.35, 1, 0); box(f, "coping", 0, Wd, WING_ROOF, WING_TOP + 0.12, 0, 0, "f");
  }
  for (const u of [-6.2, 2.5, 7.4]) shaft(frame(0, HT + 2.4, 1, 0), "unit", u, 0, 0.12, WING_ROOF, WING_ROOF + 0.7, 8, 0.12, true);
  block("coping", -9.3, -8.3, HT + 1.2, HT + 2.2, WING_ROOF, WING_ROOF + 0.6);
  block("roof", -HU + 0.45, HU - 0.45, -HT + 0.45, HT - 0.45, ROOF - 0.2, ROOF, "t");
  for (const [u0, u1, v0, v1] of [[-HU, HU, -HT, -HT + 0.45], [-HU, HU, HT - 0.45, HT], [-HU, -HU + 0.45, -HT + 0.45, HT - 0.45], [HU - 0.45, HU, -HT + 0.45, HT - 0.45]]) block("coping", u0, u1, v0, v1, ROOF - 0.1, TOP, u1 - u0 > 1 ? (v0 < 0 ? "ft" : "kt") : (u0 < 0 ? "rt" : "lt"));
  /* The penthouse: metal walls and a hipped standing-seam roof, with a taller elevator house on its north end. */
  const P = { u0: -3.3, u1: 3.8, v0: -7.5, v1: 8.5, e: 60.7, r: 62.6 }, um = 0.25;
  block("unit", P.u0 + 0.25, P.u1 - 0.25, P.v0, P.v1 - 0.25, ROOF, P.e, "flr"); block("seam", P.u0, P.u1, P.v0, P.v1, P.e - 0.22, P.e, "flrb");
  { const a = [P.u0, P.e, P.v1], b = [P.u1, P.e, P.v1], c = [P.u1, P.e, P.v0], d = [P.u0, P.e, P.v0], r0 = [um, P.r, P.v0 + 3.2], r1 = [um, P.r, P.v1 - 3.4]; quad("seam", a, b, r1, r1); quad("seam", b, c, r0, r1); quad("seam", c, d, r0, r0); quad("seam", d, a, r1, r0);
    /* Raised seams down the two long slopes. */
    for (let v = P.v0 + 3.4; v < P.v1 - 3.4; v += 0.75) for (const s of [-1, 1]) { const e = s > 0 ? P.u1 : P.u0, w = 0.035, y = 0.07, k = [[e, P.e + y, v + w], [e, P.e + y, v - w], [um, P.r + y, v - w], [um, P.r + y, v + w]]; quad("unit", ...(s > 0 ? k : [k[1], k[0], k[3], k[2]])); } }
  block("unit", 0.9, 1.6, 0.2, 1.4, 61.6, 62.75); block("unit", -3.5, 3.9, -10.2, P.v0 + 0.02, ROOF, 62.9); block("seam", -3.65, 4.05, -10.35, P.v0 + 0.15, 62.9, 63.15, "flrktb");
  /* Two long air units with fans, the ducts round the penthouse, and small exhaust units. */
  for (const [v0, v1, fv] of [[-9.3, -4.0, -4.7], [1.5, 7.1, 2.2]]) { block("fan", 6.5, 9.0, v0 + 0.1, v1 - 0.1, ROOF, ROOF + 0.4, "flrk"); block("unit", 6.4, 9.1, v0, v1, ROOF + 0.4, 61.3); for (const u of [7.1, 8.4]) shaft(frame(0, fv, 1, 0), "fan", u, 0, 0.5, 61.28, 61.5, 12, 0.5, true); }
  for (const [u0, u1, v0, v1, y] of [[-4.7, -3.9, 2.4, 8.7, 59.9], [-4.7, 6.2, 8.8, 9.7, 59.7], [5.3, 6.2, 4.6, 8.75, 59.7], [-7.0, -4.75, 2.0, 2.9, 59.7], [-5.6, -3.4, -5.6, -2.4, 60.0]]) block("unit", u0, u1, v0, v1, ROOF + 0.25, y, "flrktb");
  for (const [u, v] of [[-7.6, 1.5], [-6.3, -1.8]]) { block("unit", u - 0.6, u + 0.6, v - 0.6, v + 0.6, ROOF, 60.1); shaft(frame(0, v, 1, 0), "fan", u, 0, 0.4, 60.08, 60.3, 10, 0.4, true); }
  /* Clusters of vent pipes near the corners. */
  for (const [u, v, n] of [[-7.2, -13.2, 4], [7.0, -13.4, 4], [-6.6, 13.4, 5], [6.6, 12.2, 5], [0, 12.2, 2]]) for (let k = 0; k < n; k++) shaft(frame(0, v + (k % 2) * 0.3, 1, 0), "seam", u + (k - n / 2) * 0.6, 0, 0.13, ROOF, ROOF + 1.6 + 0.3 * (k % 2), 7, 0.13, true);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Manhattan Building, 431 S Dearborn St";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = MANHATTAN_BUILDING_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k + MID[0], 0, (origin[1] - C[1]) * M_LAT + MID[1]);
  return g;
}
