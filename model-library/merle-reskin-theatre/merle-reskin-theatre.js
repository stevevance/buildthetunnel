/*
 * The Merle Reskin Theatre, 60 E Balbo Ave, South Loop, Chicago: the Blackstone Theatre of 1910, by Marshall & Fox, beside their
 * Blackstone Hotel. DePaul University's since the late 1980s and renamed in 1992; DePaul's shows there ended in spring 2026 and no
 * sale was found. In the Historic Michigan Boulevard District. For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 147217813 only (not 147217794, 623 S Wabash, or 147077312, the Blackstone Hotel).
 *
 * Where the numbers come from (full list in merle-reskin-theatre.md):
 *   - OpenStreetMap: the outline, 24.0 m on Balbo and 36.4 m deep, with the low wing on the west side of the stage house.
 *   - Solved from three openly licensed photos, scaled by that 24 m (+-0.5 m): the front, cornice 12.6 m, balustrade 14.45 m,
 *     top of the mansard 18.5 m, west wall 19.4 m, corner piers 19.9 m.
 *   - Estimated from one photo and the 2024 orthophoto's shadow: the stage house, 23.6 m (+-2 m).
 *   - Cook County's 2017-2025 orthophotos (+-0.5 m): the roof's layout, the stage's smoke hatch, the marquee's reach.
 *   - The State's 2022 LiDAR timed out on every try, so NO height here is a LiDAR height.
 *   - Assumed: the east, north and stage house walls (plain brick), the west wing's height, the stairs' exact run, depths of recesses.
 *
 * 10,278 triangles, 27 materials.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level. It needs a DOM with <canvas>: the textures are
 * painted in code. No lettering, posters or signs; the marquee and its reader boards are plain shapes.
 */
export const MERLE_RESKIN_THEATRE_CENTRE = [-87.625327, 41.873408];
export const MERLE_RESKIN_THEATRE_BBOX = [-87.625515, 41.873185, -87.625150, 41.873573];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.873408 * Math.PI / 180);
const TURN = 0.022;                      // the street grid's turn here, radians
const SW = [-10.57, 19.06];              // the front's west corner, metres from the center
/* Plan coordinates: u east from the west corner, v south from the front wall (so the building runs to negative v). */
const W = 24, HALL = -23.1, REAR = -36.15, WING = -3.55, STAGE_W = 1.5, STAGE_E = W - 0.3;

/* Heights */
const LEDGE = 5.9, CAPS = 11.25, CORNICE = 12.65, RAIL = 14.45, ROOF = 18.5, WALL = 19.4, PIER = 19.9, STAGE = 23.6;
const PITCH = 3.73, PAIR = 0.93;         // the five bays, and the two columns of a pair
const BAYS = [0, 1, 2, 3, 4].map((i) => W / 2 + (i - 2) * PITCH);

/* A point of the plan as metres from the center. */
const place = (u, v) => { const c = Math.cos(TURN), s = Math.sin(TURN); return [SW[0] + u * c + v * s, SW[1] - u * s + v * c]; };
/* OpenStreetMap's outline of the building replaced. */
const OUTLINE = [[-14.8, -17.24], [-14.57, -4.07], [-11.39, -4.15], [-10.57, 19.06], [13.4, 18.62], [12.44, -17.72], [-14.8, -17.24]];

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function merleReskinTheatreBuildingFootprints(origin = MERLE_RESKIN_THEATRE_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = MERLE_RESKIN_THEATRE_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildMerleReskinTheatre({ THREE, origin = MERLE_RESKIN_THEATRE_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A repeating texture that covers w x h metres, painted by paint(context, width, height). */
  const tile = (px, py, w, h, paint) => {
    const c = document.createElement("canvas"); c.width = px; c.height = py; paint(c.getContext("2d"), px, py);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Soft blotches, wrapped at the edges, for grime and uneven color. */
  const blotch = (g, w, h, tones, n, size, alpha) => {
    for (let i = 0; i < n; i++) { const x = hash(i) * w, y = hash(i + 900) * h, r = size * (0.5 + hash(i + 40)), tone = tones[i % tones.length];
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        const f = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); f.addColorStop(0, tone); f.addColorStop(1, tone + "00");
        g.globalAlpha = alpha; g.fillStyle = f; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } }
    g.globalAlpha = 1;
  };
  /* Common brick: courses about 0.11 m high (drawn coarse), each brick a slightly different brown. */
  const brick = (base, tones) => (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h); const rows = Math.round(w * 0.094), cols = Math.round(w * 0.04), bw = w / cols, bh = h / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { g.globalAlpha = 0.55 * hash(r * 31 + c * 7); g.fillStyle = tones[Math.floor(hash(r * 17 + c * 53) * tones.length)]; g.fillRect(c * bw + (r % 2) * bw / 2, r * bh, bw - 1.5, bh - 1.5); }
    g.globalAlpha = 1; blotch(g, w, h, ["#65523f", "#8a7158", "#6b5745"], 14, w * 0.3, 0.16);
  };
  const flat = (color, roughness = 0.85, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...more });
  const tex = (map, roughness = 0.9) => new THREE.MeshStandardMaterial({ map, roughness, metalness: 0 });
  /* Limestone blocks: thin joints, soot in soft blotches. */
  const ashlar = (base, joint, tones, rows) => (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h); blotch(g, w, h, tones, 22, w * 0.28, 0.32); g.fillStyle = joint;
    for (let r = 0; r < rows; r++) { g.fillRect(0, r * h / rows, w, 2); for (let c = 0; c < 2; c++) g.fillRect((c + (r % 2) / 2) * w / 2, r * h / rows, 2, h / rows); }
  };
  /* The ribbed roof, with standing seams about 1 m apart; the dirt along the gutters is painted for the hall's roof only. */
  const ribs = (stains) => (g, w, h) => {
    g.fillStyle = "#c3c9cb"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#b3babd", "#d3d8d9", "#bcc0be"], 26, w * 0.2, 0.35);
    for (const [x, y, r, a] of stains) { const f = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, r * w); f.addColorStop(0, "#6b6252"); f.addColorStop(1, "#6b625200"); g.globalAlpha = a; g.fillStyle = f; g.fillRect(0, 0, w, h); }
    g.globalAlpha = 0.5; g.fillStyle = "#98a1a5"; for (let i = 0; i < 24; i++) g.fillRect(i * w / 24, 0, 2, h); g.globalAlpha = 1;
  };
  const mats = {
    stone: tex(tile(512, 512, 2.8, 2.8, ashlar("#b8ae9c", "#9d9382", ["#a0968a", "#cbc3b3", "#948a7c"], 6)), 0.88),
    trim: tex(tile(256, 256, 5, 5, (g, w, h) => { g.fillStyle = "#c4bcac"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#a79e8f", "#d5cec0", "#9c9486"], 18, 80, 0.35); }), 0.86),
    rustic: tex(tile(512, 512, 2.64, 2.64, (g, w, h) => { g.fillStyle = "#b3a896"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#9b907f", "#c6bcab", "#a59a88"], 18, 130, 0.35); for (let r = 0; r < 6; r++) { g.fillStyle = "#857b6d"; g.fillRect(0, r * h / 6, w, 7); g.fillStyle = "#cdc4b4"; g.fillRect(0, r * h / 6 + 7, w, 3); } }), 0.9),
    dark: flat("#8f8575", 0.9), column: flat("#cdc6b7", 0.82), capital: flat("#a39a8a", 0.88),
    slate: tex(tile(512, 512, 5, 5, (g, w, h) => { g.fillStyle = "#5b626c"; g.fillRect(0, 0, w, h); const tones = ["#525963", "#646b75", "#5d646e", "#707781", "#565d68"];
      for (let r = 0; r < 20; r++) for (let c = 0; c < 16; c++) { const q = hash(r * 41 + c * 13); g.globalAlpha = 0.6; g.fillStyle = tones[Math.floor(q * 5)]; g.fillRect((c + (r % 2) / 2) * w / 16, r * h / 20, w / 16 - 1.5, h / 20 - 2); } g.globalAlpha = 1; }), 0.85),
    ridge: flat("#6d7b87", 0.75), paint: tex(tile(512, 512, 5.2, 5.2, (g, w, h) => { brick("#a5a4a0", ["#b3b2ae", "#969591", "#adaba5"])(g, w, h); g.globalAlpha = 0.8; g.fillStyle = "#a9a8a4"; g.fillRect(0, 0, w, h); g.globalAlpha = 1; blotch(g, w, h, ["#bcbbb6", "#94938f"], 16, 90, 0.25); }), 0.95),
    white: tex(tile(256, 256, 4, 4, (g, w, h) => { g.fillStyle = "#cfcabd"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#bdb6a6", "#dedacf", "#aaa495"], 20, 70, 0.4); }), 0.92),
    brick: tex(tile(1024, 1024, 10.4, 10.4, brick("#7d6853", ["#8d7760", "#6c5947", "#85705a", "#977f66"])), 0.95),
    roof: tex(tile(512, 512, W, 21, ribs([[0.06, 0.1, 0.1, 0.8], [0.13, 0.3, 0.09, 0.7], [0.08, 0.72, 0.13, 0.75], [0.2, 0.9, 0.1, 0.6], [0.93, 0.15, 0.08, 0.8], [0.9, 0.42, 0.1, 0.75], [0.36, 0.95, 0.08, 0.45], [0.5, 0.3, 0.04, 0.4], [0.67, 0.55, 0.04, 0.4]])), 0.93),
    stageRoof: tex(tile(512, 512, 24, 14, ribs([[0.1, 0.92, 0.09, 0.8], [0.3, 0.12, 0.04, 0.5], [0.95, 0.85, 0.06, 0.7], [0.55, 0.95, 0.03, 0.5]])), 0.93),
    tar: flat("#9c9d9a", 0.95), hatch: flat("#7a4f3a", 0.9), coping: flat("#8b8a84", 0.9), metal: flat("#a3a8a9", 0.75), iron: flat("#34363a", 0.85),
    marquee: flat("#322d2a", 0.75), gold: flat("#a98d4c", 0.65), board: flat("#20272a", 0.65), soffit: flat("#77736c", 0.85), lamp: flat("#f2ead2", 0.7),
    door: flat("#24211f", 0.7), glass: flat("#46525c", 0.5), blind: flat("#7f837e", 0.65), frame: flat("#2f2d2a", 0.7),
  };

  /* ---------- geometry, gathered into one bin per material ---------- */
  const bins = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], t: [] }]));
  /* One triangle in plan coordinates [u, y, v]; it is flipped, if need be, to face the way "face" points. "uv" overrides the texture coordinates. */
  const tri = (m, a, b, c, face, uv) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const l = Math.hypot(...n); if (l < 1e-9) return;
    n = n.map((q) => q / l); if (face && n[0] * face[0] + n[1] * face[1] + n[2] * face[2] < 0) { [b, c] = [c, b]; n = n.map((q) => -q); }
    const g = bins[m], up = Math.abs(n[1]) > 0.7, side = Math.abs(n[0]) > 0.7, cs = Math.cos(TURN), sn = Math.sin(TURN), nx = n[0] * cs + n[2] * sn, nz = -n[0] * sn + n[2] * cs;
    for (const q of [a, b, c]) { const [x, z] = place(q[0], q[2]); g.p.push(x, q[1], z); g.n.push(nx, n[1], nz); g.t.push(...(uv ? uv(q) : up ? [q[0], q[2]] : side ? [q[2], q[1]] : [q[0], q[1]])); }
  };
  const quad = (m, a, b, c, d, face, uv) => { tri(m, a, b, c, face, uv); tri(m, a, c, d, face, uv); };
  const plate = (m, u0, u1, v0, v1, y, up = true) => quad(m, [u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1], [0, up ? 1 : -1, 0]);
  /* A box; skip names the sides left out (n, s, e, w, t). The bottom is drawn only when asked for. */
  const box = (m, u0, u1, y0, y1, v0, v1, { skip = "", bottom = false, top = m } = {}) => {
    if (!skip.includes("w")) quad(m, [u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0], [-1, 0, 0]);
    if (!skip.includes("e")) quad(m, [u1, y0, v0], [u1, y0, v1], [u1, y1, v1], [u1, y1, v0], [1, 0, 0]);
    if (!skip.includes("n")) quad(m, [u0, y0, v0], [u1, y0, v0], [u1, y1, v0], [u0, y1, v0], [0, 0, -1]);
    if (!skip.includes("s")) quad(m, [u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1], [0, 0, 1]);
    if (!skip.includes("t")) plate(top, u0, u1, v0, v1, y1);
    if (bottom) plate(m, u0, u1, v0, v1, y0, false);
  };
  /* A round tube or disc on a vertical axis. */
  const drum = (m, u, v, r, y0, y1, top = m, seg = 16) => {
    for (let i = 0; i < seg; i++) { const a = i / seg * 2 * Math.PI, b = (i + 1) / seg * 2 * Math.PI, A = [u + r * Math.cos(a), v + r * Math.sin(a)], B = [u + r * Math.cos(b), v + r * Math.sin(b)];
      quad(m, [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]); tri(top, [u, y1, v], [A[0], y1, A[1]], [B[0], y1, B[1]], [0, 1, 0]); } };

  /*
   * A wall is described along "a" (metres along it) and "d" (metres out from its face; negative is inward).
   * Each side turns (a, y, d) into a point, and knows which way is out and which way a runs.
   */
  const alongV = (u, k) => ({ at: (a, y, d) => [u + k * d, y, a], out: [k, 0, 0], run: [0, 0, 1] });
  const alongU = (v, k) => ({ at: (a, y, d) => [a, y, v + k * d], out: [0, 0, k], run: [1, 0, 0] });
  const FRONT = alongU(0, 1), WEST = alongV(0, -1), EAST = alongV(W, 1);
  /* A flat panel on a wall, and a bar that stands out from depth d0 to d1; ends, over and under say which edges to draw. */
  const panel = (s, m, a0, a1, y0, y1, d, uv) => quad(m, s.at(a0, y0, d), s.at(a1, y0, d), s.at(a1, y1, d), s.at(a0, y1, d), s.out, uv);
  const bar = (s, m, a0, a1, y0, y1, d0, d1, { ends = false, over = false, under = false } = {}) => {
    panel(s, m, a0, a1, y0, y1, d1);
    if (ends) for (const [a, k] of [[a0, -1], [a1, 1]]) quad(m, s.at(a, y0, d0), s.at(a, y0, d1), s.at(a, y1, d1), s.at(a, y1, d0), s.run.map((q) => q * k));
    if (over) quad(m, s.at(a0, y1, d0), s.at(a1, y1, d0), s.at(a1, y1, d1), s.at(a0, y1, d1), [0, 1, 0]);
    if (under) quad(m, s.at(a0, y0, d0), s.at(a1, y0, d0), s.at(a1, y0, d1), s.at(a0, y0, d1), [0, -1, 0]);
  };
  const ALL = { ends: true, over: true, under: true };
  /* The four sides of an opening, from the wall's face (d = 0) back to depth d. */
  const reveal = (s, m, a0, a1, y0, y1, d, face = 0) => {
    for (const [a, k] of [[a0, 1], [a1, -1]]) quad(m, s.at(a, y0, d), s.at(a, y0, face), s.at(a, y1, face), s.at(a, y1, d), s.run.map((q) => q * k));
    quad(m, s.at(a0, y1, d), s.at(a1, y1, d), s.at(a1, y1, face), s.at(a0, y1, face), [0, -1, 0]); quad(m, s.at(a0, y0, d), s.at(a1, y0, d), s.at(a1, y0, face), s.at(a0, y0, face), [0, 1, 0]);
  };
  /* A wall with rectangular holes [a0, a1, y0, y1], cut into upright strips; each hole gets its reveals. */
  const pierced = (s, m, a0, a1, y0, y1, holes, depth, face = 0) => {
    const cuts = [...new Set([a0, a1, ...holes.flatMap((h) => [h[0], h[1]])])].sort((p, q) => p - q);
    for (let i = 0; i + 1 < cuts.length; i++) { const mid = (cuts[i] + cuts[i + 1]) / 2; let y = y0;
      for (const h of holes.filter((q) => q[0] < mid && q[1] > mid).sort((p, q) => p[2] - q[2])) { if (h[2] > y) panel(s, m, cuts[i], cuts[i + 1], y, h[2], face); y = h[3]; }
      if (y < y1) panel(s, m, cuts[i], cuts[i + 1], y, y1, face); }
    for (const h of holes) reveal(s, m, ...h, face - depth, face);
  };

  /* ---------- the Balbo front: ground floor with five arched doorways ---------- */
  const R = 0.83, SPRING = 2.47, N = 14, arc = (c, r, i, d) => FRONT.at(c - r * Math.cos(i * Math.PI / N), SPRING + r * Math.sin(i * Math.PI / N), d);
  {
    const edges = [0, ...BAYS.flatMap((c) => [c - R, c + R]), W];
    for (let i = 0; i < edges.length; i += 2) panel(FRONT, "rustic", edges[i], edges[i + 1], 0, 4.4, 0);
    panel(FRONT, "stone", 0, W, 4.4, LEDGE, 0);
  }
  for (const c of BAYS) {
    /* the wall over the arch, the jambs, the raised molding round it and the keystone */
    for (let i = 0; i < N; i++) { const A = arc(c, R, i, 0), B = arc(c, R, i + 1, 0);
      quad("trim", A, B, [B[0], 4.4, 0], [A[0], 4.4, 0], FRONT.out);
      const t = (i + 0.5) * Math.PI / N; quad("dark", arc(c, R, i, -0.55), arc(c, R, i + 1, -0.55), B, A, [Math.cos(t), -Math.sin(t), 0]);
      quad("trim", arc(c, R + 0.02, i, 0.1), arc(c, R + 0.02, i + 1, 0.1), arc(c, R + 0.26, i + 1, 0.1), arc(c, R + 0.26, i, 0.1), FRONT.out);
      quad("trim", arc(c, R + 0.26, i, 0), arc(c, R + 0.26, i + 1, 0), arc(c, R + 0.26, i + 1, 0.1), arc(c, R + 0.26, i, 0.1), [-Math.cos(t), Math.sin(t), 0]);
      tri("door", [c, SPRING, -0.55], arc(c, R, i, -0.55), arc(c, R, i + 1, -0.55), FRONT.out);
      /* the fanlight, split by thin dark bars */
      if (i % 2 === 0) quad("glass", arc(c, 0.24, i + 0.25, -0.5), arc(c, 0.24, i + 1.75, -0.5), arc(c, R - 0.09, i + 1.75, -0.5), arc(c, R - 0.09, i + 0.25, -0.5), FRONT.out); }
    for (const k of [-1, 1]) { quad("dark", FRONT.at(c + k * R, 0, -0.55), FRONT.at(c + k * R, 0, 0), FRONT.at(c + k * R, SPRING, 0), FRONT.at(c + k * R, SPRING, -0.55), [-k, 0, 0]);
      bar(FRONT, "trim", Math.min(c + k * (R + 0.02), c + k * (R + 0.26)), Math.max(c + k * (R + 0.02), c + k * (R + 0.26)), 0, SPRING, 0, 0.1, ALL); }
    bar(FRONT, "trim", c - 0.14, c + 0.14, 3.2, 3.85, 0, 0.2, ALL);
    /* a pair of doors, each with small panes and a brass pull */
    panel(FRONT, "door", c - R, c + R, 0, SPRING, -0.55);
    for (const k of [-1, 1]) { for (let r = 0; r < 4; r++) for (const j of [0, 1]) { const a = c + k * (0.17 + j * 0.28); panel(FRONT, "glass", a - 0.11, a + 0.11, 0.42 + r * 0.48, 0.82 + r * 0.48, -0.49); }
      bar(FRONT, "gold", c + k * 0.07 - 0.025, c + k * 0.07 + 0.025, 0.9, 1.35, -0.55, -0.4, ALL); }
  }
  /* empty poster cases between the doorways (no posters drawn), and the plinth */
  for (const [a, w] of [[1.55, 0.5], [2.95, 0.28], ...[0, 1, 2, 3].map((i) => [(BAYS[i] + BAYS[i + 1]) / 2, 0.52]), [21.05, 0.28], [22.45, 0.5]]) { bar(FRONT, "frame", a - w, a + w, 0.95, 2.45, 0, 0.12, ALL); panel(FRONT, "board", a - w + 0.08, a + w - 0.08, 1.03, 2.37, 0.18); }
  { const e = [0, ...BAYS.flatMap((c) => [c - R - 0.27, c + R + 0.27]), W]; for (let i = 0; i < e.length; i += 2) bar(FRONT, "trim", e[i], e[i + 1], 0, 0.62, 0, 0.07, ALL); }

  /* ---------- the upper front: ten columns before a sunk wall, between two plain corner blocks ---------- */
  const IN = 2.62, BACK = -0.75;
  for (const [a, b] of [[0, IN], [W - IN, W]]) panel(FRONT, "stone", a, b, LEDGE, CAPS + 0.02, 0);
  plate("trim", IN, W - IN, BACK, 0, LEDGE); plate("dark", IN, W - IN, BACK, 0, CAPS, false);
  for (const [a, k] of [[IN, 1], [W - IN, -1]]) quad("stone", [a, LEDGE, BACK], [a, LEDGE, 0], [a, CAPS, 0], [a, CAPS, BACK], [k, 0, 0]);
  const holes = BAYS.flatMap((c) => [[c - 0.56, c + 0.56, 6.0, 8.15], [c - 0.5, c + 0.5, 10.0, 11.0]]);
  pierced(FRONT, "stone", IN, W - IN, LEDGE, CAPS, holes, 0.25, BACK);
  holes.forEach(([a0, a1, y0, y1], i) => {
    /* sash windows; the westernmost tall one is blanked off */
    const g = BACK - 0.25, m = (y0 + y1) / 2 + 0.1; panel(FRONT, i === 0 ? "blind" : "glass", a0, a1, y0, y1, g);
    for (const [p, q] of [[a0, a0 + 0.08], [a1 - 0.08, a1]]) bar(FRONT, "frame", p, q, y0, y1, g, g + 0.1, { ends: true });
    for (const [p, q] of [[y0, y0 + 0.08], [m - 0.04, m + 0.04], [y1 - 0.08, y1]]) bar(FRONT, "frame", a0 + 0.08, a1 - 0.08, p, q, g, g + 0.08, { over: true, under: true });
    /* the raised frame round it */
    for (const [p, q] of [[a0 - 0.26, a0 - 0.01], [a1 + 0.01, a1 + 0.26]]) bar(FRONT, "trim", p, q, y0, y1, BACK, BACK + 0.09, ALL);
    if (i % 2) { bar(FRONT, "trim", a0 - 0.26, a1 + 0.26, y1 + 0.01, y1 + 0.18, BACK, BACK + 0.09, ALL); bar(FRONT, "trim", a0 - 0.3, a1 + 0.3, y0 - 0.16, y0 - 0.01, BACK, BACK + 0.18, ALL); }
    else {
      /* the tall window's frieze and its sloping hood */
      bar(FRONT, "trim", a0 - 0.26, a1 + 0.26, y1 + 0.01, 8.72, BACK, BACK + 0.09, ALL); bar(FRONT, "trim", a0 - 0.42, a1 + 0.42, 8.72, 8.9, BACK, BACK + 0.45, ALL);
      const p = a0 - 0.42, q = a1 + 0.42; quad("trim", FRONT.at(p, 8.9, BACK + 0.45), FRONT.at(q, 8.9, BACK + 0.45), FRONT.at(q - 0.2, 9.2, BACK + 0.02), FRONT.at(p + 0.2, 9.2, BACK + 0.02), [0, 1, 0.5]);
      for (const [e, k] of [[p, -1], [q, 1]]) tri("trim", FRONT.at(e, 8.9, BACK + 0.45), FRONT.at(e, 8.9, BACK + 0.02), FRONT.at(e - k * 0.2, 9.2, BACK + 0.02), [k, 0.3, 0]);
    }
  });
  /* one column: a square block, two rings, a shaft that narrows upward, and a capital that flares with four corner scrolls */
  const cone = (m, u, v, r0, r1, y0, y1, seg = 16) => { for (let i = 0; i < seg; i++) { const a = i / seg * 2 * Math.PI, b = (i + 1) / seg * 2 * Math.PI, p = (r, t, y) => [u + r * Math.cos(t), y, v + r * Math.sin(t)]; quad(m, p(r0, a, y0), p(r0, b, y0), p(r1, b, y1), p(r1, a, y1), [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]); } };
  const COLS = [BAYS[0] - PITCH / 2 + PAIR / 2, ...[0, 1, 2, 3].flatMap((i) => [BAYS[i] + (PITCH - PAIR) / 2, BAYS[i] + (PITCH + PAIR) / 2]), BAYS[4] + PITCH / 2 - PAIR / 2];
  for (const u of COLS) { const v = -0.34; box("trim", u - 0.43, u + 0.43, LEDGE, LEDGE + 0.14, v - 0.4, v + 0.4);
    drum("trim", u, v, 0.42, LEDGE + 0.14, LEDGE + 0.25, "trim", 16); cone("column", u, v, 0.36, 0.355, LEDGE + 0.25, 7.6); cone("column", u, v, 0.355, 0.305, 7.6, 10.62); drum("trim", u, v, 0.34, 10.62, 10.68, "trim", 16);
    cone("capital", u, v, 0.31, 0.4, 10.68, 11.06, 12); box("capital", u - 0.43, u + 0.43, 11.08, CAPS + 0.03, v - 0.4, v + 0.39, { bottom: true });
    for (const a of [-1, 1]) for (const b of [-1, 1]) box("capital", u + a * 0.36 - 0.08, u + a * 0.36 + 0.08, 10.9, 11.08, v + b * 0.33 - 0.08, v + b * 0.33 + 0.08, { bottom: true }); }
  /* a plain gilt lantern on each corner block, simplified from the photos */
  for (const u of [1.42, W - 1.42]) { box("gold", u - 0.12, u + 0.12, 8.75, 8.95, 0.02, 0.45, { bottom: true }); drum("gold", u, 0.4, 0.3, 8.95, 9.1, "gold", 12); drum("gold", u, 0.4, 0.17, 9.1, 9.85, "gold", 12); drum("gold", u, 0.4, 0.24, 9.85, 9.95, "gold", 12); }

  /* ---------- moldings that turn the corners, as solid slabs a little bigger than the front block ---------- */
  const slab = (m, y0, y1, d, back = -5) => box(m, -d, W + d, y0, y1, back, d, { bottom: true });
  for (const [u0, u1] of [[-0.3, 1.95], [W - 1.95, W + 0.3]]) { box("trim", u0, u1, 4.42, 4.65, -4.6, 0.18, { bottom: true }); box("trim", u0 - 0.08, u1 + 0.08, 4.65, 4.86, -4.65, 0.34, { bottom: true }); }
  slab("trim", CAPS, 11.52, 0.07, -5.04); slab("stone", 11.5, 12.02, 0.03); slab("trim", 11.98, 12.12, 0.14, -5.08); slab("trim", 12.28, 12.46, 0.74, -5.16); slab("trim", 12.44, CORNICE, 0.9, -5.2);
  slab("dark", 12.1, 12.3, 0.2, -5.12);
  for (let i = 0; i < 50; i++) { const u = 0.05 + i * (W - 0.1) / 49; box("trim", u - 0.09, u + 0.09, 12.12, 12.29, 0.18, 0.64, { bottom: true, skip: "nt" }); }
  for (let i = 0; i < 11; i++) for (const k of [0, 1]) { const v = -0.2 - i * 0.46; box("trim", k ? W + 0.18 : -0.64, k ? W + 0.64 : -0.18, 12.12, 12.29, v - 0.09, v + 0.09, { bottom: true, skip: "t" }); }

  /* ---------- the balustrade ---------- */
  box("trim", 0.1, W - 0.1, CORNICE, 13.2, -4.6, -0.1);
  box("trim", 0.05, W - 0.05, 14.12, RAIL, -0.55, -0.05, { bottom: true });
  for (const [u0, u1] of [[0.05, 0.55], [W - 0.55, W - 0.05]]) { box("trim", u0, u1, 14.12, RAIL, -4.55, -0.56, { bottom: true }); box("stone", u0 + 0.05, u1 - 0.05, 13.2, 14.13, -4.52, -0.5, { skip: "t" }); }
  {
    const open = 0.88;   // half of one opening: two groups of balusters round a small post
    const solid = [0.12, ...BAYS.flatMap((c) => [c - open, c + open]), W - 0.12];
    for (let i = 0; i < solid.length; i += 2) { const a = solid[i], b = solid[i + 1]; box("trim", a, b, 13.2, 14.13, -0.48, -0.12, { skip: "t" });
      /* sunk panels read as raised blocks from the street */
      const n = i === 0 || i === solid.length - 2 ? 1 : 2; for (let j = 0; j < n; j++) { const p = a + (b - a) * j / n + 0.13, q = a + (b - a) * (j + 1) / n - 0.13; bar(FRONT, "stone", p, q, 13.32, 14.0, -0.12, -0.05, ALL); } }
    for (const c of BAYS) { box("trim", c - 0.11, c + 0.11, 13.2, 14.13, -0.46, -0.14, { skip: "t" });
      for (const k of [-1, 1]) for (let j = 0; j < 3; j++) { const u = c + k * (0.25 + j * 0.24); cone("column", u, -0.3, 0.07, 0.1, 13.2, 13.5, 8); cone("column", u, -0.3, 0.1, 0.05, 13.5, 13.95, 8); cone("column", u, -0.3, 0.05, 0.09, 13.95, 14.13, 8); } }
  }

  /* shade behind the balusters */
  panel(FRONT, "dark", 0.6, W - 0.6, 13.2, 14.13, -0.52);

  /* ---------- the slate mansard, its metal hips and ridge, and the stone piers behind it ---------- */
  const lo = 0.75, hiU = 1.75, hiV = 1.95, y0 = 13.2, end = -4.55;
  const slope = Math.hypot(ROOF - y0, 1.2), up = (q) => (q[1] - y0) / (ROOF - y0) * slope;
  quad("slate", [lo, y0, -lo], [W - lo, y0, -lo], [W - hiU, ROOF, -hiV], [hiU, ROOF, -hiV], [0, 0.3, 1], (q) => [q[0], up(q)]);
  for (const k of [0, 1]) { const e = (u) => k ? W - u : u, f = [k ? 1 : -1, 0.3, 0];
    quad("slate", [e(lo), y0, -lo], [e(lo), y0, end], [e(hiU), ROOF, end], [e(hiU), ROOF, -hiV], f, (q) => [q[2], up(q)]);
    /* the hip: a flat metal strip each side of the corner, just clear of the slates */
    const o = 0.07, w = 0.24, A = [e(lo - o), y0, -lo + o], B = [e(hiU - o), ROOF + o, -hiV + o];
    quad("ridge", A, B, [B[0] + (k ? -w : w), B[1], B[2]], [A[0] + (k ? -w : w), A[1], A[2]], [0, 0.3, 1]); quad("ridge", A, B, [B[0], B[1], B[2] - w], [A[0], A[1], A[2] - w], f);
    box("ridge", k ? W - hiU - 0.16 : hiU - 0.1, k ? W - hiU + 0.1 : hiU + 0.16, ROOF - 0.12, ROOF + 0.16, end, -hiV - 0.17, { bottom: true });
    /* the pier, with a molded cap */
    const p0 = k ? W - 2.5 : 0.02, p1 = k ? W - 0.02 : 2.5; box("white", p0, p1, CORNICE, 19.3, -6.5, -4.5, { skip: "t" }); box("trim", p0 - 0.06, p1 + 0.06, 18.75, 18.9, -6.56, -4.44, { bottom: true });
    box("trim", p0 - 0.16, p1 + 0.16, 19.28, 19.5, -6.66, -4.34, { bottom: true }); box("trim", p0 - 0.28, p1 + 0.28, 19.5, PIER, -6.78, -4.22, { bottom: true });
  }
  box("ridge", hiU - 0.1, W - hiU + 0.1, ROOF - 0.12, ROOF + 0.18, -hiV - 0.16, -hiV + 0.1, { bottom: true });

  /* ---------- the side walls: a painted stone return at the front, then gray-painted brick ---------- */
  const big = [-19.6, -17.2, 16.1, 18.0], west = [[-9.7, -9.0], [-11.3, -10.6], [-12.7, -12.1], [-14.2, -13.6], [-16.5, -15.8], [-20.6, -20.0]].map(([a, b]) => [a, b, 16.1, 18.0]), exits = [[-14.0, -13.0, 8.8, 11.2], [-21.4, -20.4, 12.95, 15.1], [-10.2, -9.2, 0.1, 2.3]];
  for (const [s, wall, m] of [[WEST, [big, ...west, ...exits], "paint"], [EAST, [[-14.0, -13.0, 8.8, 11.2], [-10.2, -9.2, 0.1, 2.3]], "brick"]]) {
    panel(s, "white", -7, 0, 0, CORNICE, 0); panel(s, m, -7, -6.4, CORNICE, WALL, 0); pierced(s, m, HALL, -7, 0, WALL, wall, 0.3);
    for (const h of wall) panel(s, h === big ? "iron" : h[3] === 18 ? "glass" : "door", ...h, -0.3);
    if (s === WEST) { for (let i = 0; i < 9; i++) bar(s, "coping", big[0], big[1], 16.2 + i * 0.2, 16.27 + i * 0.2, -0.3, -0.12, { over: true, under: true }); for (const h of west) bar(s, "coping", h[0] - 0.08, h[1] + 0.08, 15.98, 16.1, 0, 0.1, ALL); }
  }
  /* parapets round the hall's roof */
  for (const k of [0, 1]) { const a = k ? W - 0.35 : 0, b = k ? W : 0.35; panel(alongV(k ? W - 0.33 : 0.33, k ? -1 : 1), k ? "brick" : "paint", HALL, -6.5, ROOF, WALL, 0); box("coping", a - 0.05, b + 0.05, WALL, WALL + 0.12, HALL, -6.8, { bottom: true }); }
  for (const [a, b] of [[0, STAGE_W], [STAGE_E, W]]) panel(alongU(HALL, -1), "paint", a, b, 0, WALL, 0);
  plate("roof", 0.33, W - 0.33, HALL, -6.4, ROOF); plate("roof", hiU, W - hiU, -6.4, -hiV, ROOF);
  /* four low raised panels in the roof, seen in every year's orthophoto, and small vents */
  for (const [u0, u1, v0, v1] of [[4.3, 7.3, -18.6, -13.6], [4.4, 7.4, -12.5, -7.6], [16.4, 19.3, -18.8, -13.6], [16.5, 19.4, -12.7, -7.6]]) box("metal", u0, u1, ROOF, ROOF + 0.18, v0, v1, { top: "roof" });
  for (const [u, v, r, h] of [[22.7, -21.9, 0.35, 0.8], [22.9, -18.2, 0.16, 0.7], [15.2, -3.4, 0.18, 0.6], [5.4, -20.8, 0.15, 0.8], [11.5, -14, 0.14, 0.6]]) drum("metal", u, v, r, ROOF, ROOF + h, "iron", 12);

  /* ---------- the stage house ---------- */
  box("brick", STAGE_W, STAGE_E, 0, STAGE, REAR, HALL, { skip: "ts" }); panel(alongU(HALL, 1), "brick", STAGE_W, STAGE_E, ROOF - 0.05, STAGE, 0);
  plate("stageRoof", STAGE_W + 0.35, STAGE_E - 0.35, REAR + 0.35, HALL - 0.35, STAGE - 0.5);
  for (const [s, a0, a1] of [[alongU(HALL - 0.35, -1), STAGE_W, STAGE_E], [alongU(REAR + 0.35, 1), STAGE_W, STAGE_E], [alongV(STAGE_W + 0.35, 1), REAR, HALL], [alongV(STAGE_E - 0.35, -1), REAR, HALL]]) panel(s, "brick", a0, a1, STAGE - 0.55, STAGE, 0);
  for (const [u0, u1, v0, v1] of [[STAGE_W - 0.06, STAGE_E + 0.06, HALL - 0.38, HALL + 0.06], [STAGE_W - 0.06, STAGE_E + 0.06, REAR - 0.02, REAR + 0.38], [STAGE_W - 0.06, STAGE_W + 0.38, REAR + 0.38, HALL - 0.38], [STAGE_E - 0.38, STAGE_E + 0.06, REAR + 0.38, HALL - 0.38]]) box("coping", u0, u1, STAGE, STAGE + 0.12, v0, v1, { bottom: true });
  /* the rust-colored smoke hatch over the stage: a low pyramid on a curb */
  { const u0 = 8.8, u1 = 15.1, v0 = -34.0, v1 = -27.6, y = STAGE - 0.5, c = [(u0 + u1) / 2, y + 2.0, (v0 + v1) / 2]; box("hatch", u0, u1, y, y + 0.7, v0, v1, { skip: "t" });
    const q = [[u0 - 0.1, y + 0.7, v0 - 0.1], [u1 + 0.1, y + 0.7, v0 - 0.1], [u1 + 0.1, y + 0.7, v1 + 0.1], [u0 - 0.1, y + 0.7, v1 + 0.1]], f = [[0, 1, -1], [1, 1, 0], [0, 1, 1], [-1, 1, 0]];
    q.forEach((p, i) => tri("hatch", p, q[(i + 1) % 4], c, f[i])); drum("coping", c[0], c[2], 0.25, c[1] - 0.15, c[1] + 0.25, "coping", 10); }
  /* a small pipe frame in the north-east corner */
  for (const [u0, u1, v0, v1] of [[20.6, 22.6, -34.9, -34.8], [22.5, 22.6, -34.75, -33.5], [20.6, 20.7, -34.75, -33.5]]) box("iron", u0, u1, STAGE - 0.3, STAGE - 0.15, v0, v1, { bottom: true });

  /* ---------- the low wing west of the stage (its height is assumed) ---------- */
  box("brick", WING, STAGE_W, 0, 10.5, REAR, -30.6, { top: "tar" }); box("brick", WING, STAGE_W, 0, 8.6, -30.6, -27.9, { skip: "ns", top: "tar" }); box("brick", WING, STAGE_W, 0, 9.6, -27.9, HALL, { skip: "s", top: "tar" });
  panel(alongU(HALL, 1), "brick", WING, 0, 0, 9.6, 0);
  for (const [v0, v1, y] of [[REAR, -30.6, 10.5], [-27.9, HALL, 9.6]]) box("coping", WING - 0.05, WING + 0.3, y + 0.01, y + 0.4, v0 - 0.04, v1 + 0.04, { bottom: true });
  box("metal", -2.9, -1.2, 8.6, 10.3, -30.1, -28.5); drum("iron", -2.05, -29.3, 0.55, 10.3, 10.42, "iron", 16); box("iron", -0.6, 0.4, 10.5, 11.1, -33.6, -32.6);

  /* ---------- the fire stairs on the west alley: two landings and three flights ---------- */
  const deck = (v0, v1, y) => { box("iron", -1.35, -0.06, y - 0.14, y, v0, v1, { bottom: true }); for (const h of [0.55, 1.05]) box("iron", -1.35, -1.3, y + h - 0.02, y + h + 0.03, v0, v1, { bottom: true });
    for (let v = v0; v <= v1 + 0.01; v += (v1 - v0) / 4) { box("iron", -1.36, -1.29, y, y + 1.08, v - 0.03, v + 0.03); } for (const v of [v0 + 0.3, v1 - 0.3]) quad("iron", [-1.3, y - 0.14, v], [-0.02, y - 1.3, v], [-0.02, y - 1.42, v], [-1.3, y - 0.26, v], [0, 0, 1]); };
  /* a flight from (v0, y0) down to (v1, y1), between u0 and u1 */
  const flight = (vA, yA, vB, yB, u0, u1) => { const n = Math.round((yA - yB) / 0.21), dv = (vB - vA) / n, dy = (yB - yA) / n;
    for (let i = 0; i < n; i++) { const v = vA + (i + 0.5) * dv; box("iron", u0 + 0.04, u1 - 0.04, yA + (i + 0.5) * dy - 0.03, yA + (i + 0.5) * dy, v - 0.13, v + 0.13, { bottom: true }); }
    for (const u of [u0, u1]) for (const [h0, h1] of [[-0.22, 0.06], [0.95, 1.01]]) for (const k of [-1, 1]) quad("iron", [u + k * 0.02, yA + h0, vA], [u + k * 0.02, yB + h0, vB], [u + k * 0.02, yB + h1, vB], [u + k * 0.02, yA + h1, vA], [k, 0, 0]); };
  deck(-22.6, -18.6, 12.9); deck(-14.6, -11.2, 8.75); deck(-8.4, -6.2, 4.6);
  flight(-18.6, 12.9, -14.6, 8.75, -1.3, -0.45); flight(-11.2, 8.75, -8.4, 4.6, -1.3, -0.45); flight(-6.2, 4.6, -2.6, 0.02, -1.3, -0.45);

  /* ---------- the marquee, plain, with an upright reader board at each end ---------- */
  const M0 = 2.2, M1 = W - 2.2, OUT = 4.0; box("marquee", M0, M1, 4.15, 5.4, 0.05, OUT, { skip: "t" }); plate("tar", M0 + 0.1, M1 - 0.1, 0.05, OUT - 0.1, 5.3); plate("soffit", M0 + 0.1, M1 - 0.1, 0.1, OUT - 0.1, 4.09, false);
  for (const [u0, u1, v0, v1] of [[M0, M1, OUT - 0.1, OUT], [M0, M0 + 0.1, 0.05, OUT - 0.1], [M1 - 0.1, M1, 0.05, OUT - 0.1]]) box("marquee", u0, u1, 5.29, 5.42, v0, v1);
  for (const y of [4.24, 5.26]) bar(alongU(OUT, 1), "gold", M0 + 0.1, M1 - 0.1, y, y + 0.05, 0, 0.05, ALL);
  for (let i = 0; i < 14; i++) for (const v of [1.0, 2.2, 3.4]) box("lamp", M0 + 0.8 + i * 1.385, M0 + 0.92 + i * 1.385, 4.03, 4.08, v - 0.06, v + 0.06, { bottom: true });
  for (const k of [0, 1]) { const a = k ? M1 - 0.45 : M0 - 0.06, b = k ? M1 + 0.06 : M0 + 0.45, s = alongV(k ? b : a, k ? 1 : -1); box("marquee", a, b, 4.05, 7.1, 0.5, OUT + 0.06, { bottom: true }); panel(s, "board", 0.7, OUT - 0.12, 5.0, 6.9, 0.05); bar(s, "soffit", 0.7, OUT - 0.12, 4.25, 4.8, 0, 0.05, ALL);
    for (const v of [0.9, 2.0]) quad("iron", [k ? a : b, 6.6, v], [k ? a - 0.9 : b + 0.9, 5.42, v], [k ? a - 0.8 : b + 0.8, 5.42, v], [k ? a : b, 6.7, v], [0, 0, 1]); }
  /* four rods from the columns to the marquee's edge, and the cooling units on top */
  for (const i of [0, 1, 2, 3]) { const u = (BAYS[i] + BAYS[i + 1]) / 2, r = 0.03; for (const [a, b] of [[[r, 0], [-r, 0]], [[0, r], [0, -r]]]) for (const k of [-1, 1]) quad("iron", [u + a[0], 7.3 + a[1], 0.02], [u + b[0], 7.3 + b[1], 0.02], [u + b[0], 5.4 + b[1], OUT - 0.3], [u + a[0], 5.4 + a[1], OUT - 0.3], a[0] ? [0, k, k * 0.5] : [k, 0, 0]); }
  box("metal", 4.2, 5.5, 5.36, 6.05, 1.2, 2.1); box("metal", 4.2, 5.5, 5.36, 6.05, 2.4, 3.3); for (const v of [1.65, 2.85]) drum("iron", 4.85, v, 0.32, 6.05, 6.12, "iron", 14); drum("metal", 9.9, 1.6, 0.3, 5.3, 5.65, "iron", 12);

  /* ---------- one mesh per material ---------- */
  const group = new THREE.Group(); group.name = "merle-reskin-theatre"; let triangles = 0;
  for (const [name, bin] of Object.entries(bins)) { if (!bin.p.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(bin.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(bin.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(bin.t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); triangles += bin.p.length / 9; }
  group.userData.triangles = triangles;
  const C = MERLE_RESKIN_THEATRE_CENTRE; group.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - C[1]) * M_LAT);
  return group;
}
