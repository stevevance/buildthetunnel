/*
 * The Loftrium, 815-823 S Wabash Ave (its address is 819), between 8th St and 9th St in the South Loop, Chicago. Completed in 1909
 * as the Munn Building, credited (with doubt) to Christian A. Eckstrom; renovated in 1986, when it got its name; East-West
 * University bought it in 1999. Eight floors of loft offices and classrooms round an eight-story atrium, lit by skylights.
 * It stands mid-block: one street front, on Wabash, party walls north and south, and a back on the alley.
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 150184526, and draws the footbridge, way 150184504, as far as the wall of 816 S Michigan Ave (which
 * belongs to the michigan-avenue model). It does NOT replace way 150184517 (the garage) or 181842577 (825 S Wabash).
 *
 * Where the numbers come from (full list in loftrium.md):
 *   - OpenStreetMap: the outline, 46.2 x 28.1 m, and the footbridge's line.
 *   - Scaled from an openly licensed 2011 photo, by solving its camera on the known width of the front (+-0.4 m): the piers, floors,
 *     sills, belt course, cornice, and the bricked-up openings on the north wall. The State's 2022 LiDAR did not answer.
 *   - Cook County's 2025 orthophoto (+-0.5 m): the 18 skylights, penthouses, cooling tower and paths; its shadows give the
 *     penthouses' heights (+-0.7 m).
 *   - Assumed: the back, the south wall (plain), the footbridge's height and look, recess depths, blinds, small roof units.
 *
 * 12,842 triangles, 32 materials.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level.
 * It needs a DOM with <canvas>: the textures are painted in code. No signs or banners.
 */
export const LOFTRIUM_CENTRE = [-87.625472, 41.871340];
export const LOFTRIUM_BBOX = [-87.625762, 41.871203, -87.625038, 41.871473];   // west, south, east, north; with the cornice and the footbridge

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.871340 * Math.PI / 180);
const TURN = 0.0286;                     // the block's turn here, radians
const NW = [-23.21, -13.23];             // the north-west corner, metres from the center
const W = 46.2, V = 28.1;                // u east from the Wabash front, v south from the north wall

/* Heights: window sills are regular from the 2nd floor to the 8th */
const PITCH = 3.64, SILL2 = 5.53, HEAD = 2.3, DECK = 30.1, SIDE_TOP = 30.9, TOP = 31.4;
const sill = (f) => SILL2 + (f - 2) * PITCH;
/* The middles of the six piers on Wabash, north to south: two narrow bays outside three wide ones. The end piers are slimmer. */
const PIERS = [0.77, 5.1, 11.07, 17.03, 23.0, 27.33], half = (i) => (i === 0 || i === 5 ? 0.3 : 0.41);

/* A point of the plan as metres from the center. */
const place = (u, v) => { const c = Math.cos(TURN), s = Math.sin(TURN); return [NW[0] + u * c + v * s, NW[1] - u * s + v * c]; };
const OUTLINE = [[0, 0], [W, 0], [W, V], [0, V], [0, 0]].map(([u, v]) => place(u, v));

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function loftriumBuildingFootprints(origin = LOFTRIUM_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LOFTRIUM_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildLoftrium({ THREE, origin = LOFTRIUM_CENTRE } = {}) {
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
  const brick = (base, tones, grime = 0.1) => (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h); const rows = Math.round(w * 0.094), cols = Math.round(w * 0.04), bw = w / cols, bh = h / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { g.globalAlpha = 0.55 * hash(r * 31 + c * 7); g.fillStyle = tones[Math.floor(hash(r * 17 + c * 53) * tones.length)]; g.fillRect(c * bw + (r % 2) * bw / 2, r * bh, bw - 1.5, bh - 1.5); }
    g.globalAlpha = 1; blotch(g, w, h, ["#4a4039", "#94806f", "#5a4c43"], 14, w * 0.4, grime);
  };
  const flat = (color, roughness = 0.85) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });
  const tex = (map, roughness = 0.9) => new THREE.MeshStandardMaterial({ map, roughness, metalness: 0 });
  /*
   * The cast-iron ornament round the ground floor, one repeat 1.1 m long and 0.72 m deep: a diamond with four round leaves,
   * then a small lattice, between two beaded borders. Drawn twice, dark then light, so it looks raised.
   */
  const iron = (upright) => (g, w, h) => {
    g.fillStyle = "#8c867a"; g.fillRect(0, 0, w, h); if (upright) { g.translate(w, 0); g.rotate(Math.PI / 2); [w, h] = [h, w]; }
    for (const [d, line, fill] of [[4, "#59544c", "#5f5a52"], [0, "#bdb7aa", "#a9a396"]]) {
      g.strokeStyle = line; g.fillStyle = fill; g.lineWidth = w * 0.022; const X = w / 2, Y = h / 2 + d, r = h * 0.33;
      g.beginPath(); g.moveTo(X - r, Y); g.lineTo(X, Y - r); g.lineTo(X + r, Y); g.lineTo(X, Y + r); g.closePath(); g.stroke();
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.beginPath(); g.arc(X + a * h * 0.12, Y + b * h * 0.12, h * 0.085, 0, 7); g.fill(); }
      for (const c of [0, w]) { for (const k of [-0.09, 0, 0.09]) { g.fillRect(c + k * w - 3, Y - h * 0.2, 6, h * 0.4); g.fillRect(c - w * 0.2, Y + k * h - 2, w * 0.4, 5); } }
      for (const e of [0.09, 0.91]) for (let i = 0; i < 10; i++) { g.beginPath(); g.arc((i + 0.5) * w / 10, e * h + d / 2, h * 0.032, 0, 7); g.fill(); }
      g.fillRect(0, h * 0.145 + d / 2, w, 3); g.fillRect(0, h * 0.845 + d / 2, w, 3);
    }
  };
  /* The terra cotta band under the 2nd floor: lozenges and crossed leaves on a tan ground. */
  const band = (g, w, h) => {
    g.fillStyle = "#c39f69"; g.fillRect(0, 0, w, h);
    for (const [d, tone] of [[4, "#8a6a40"], [0, "#dfc08c"]]) { g.strokeStyle = tone; g.lineWidth = 7; g.beginPath(); g.moveTo(0, h * 0.2 + d); g.lineTo(w / 2, h * 0.8 + d); g.lineTo(w, h * 0.2 + d); g.moveTo(0, h * 0.8 + d); g.lineTo(w / 2, h * 0.2 + d); g.lineTo(w, h * 0.8 + d); g.stroke();
      g.fillStyle = tone; for (const x of [w * 0.25, w * 0.75]) { g.beginPath(); g.arc(x, h / 2 + d, h * 0.12, 0, 7); g.fill(); } g.fillRect(0, h * 0.05 + d, w, 4); g.fillRect(0, h * 0.9 + d, w, 4); }
  };
  /* The cornice's top molding: a row of sunk triangles. The one below it: eggs between darts. */
  const teeth = (g, w, h) => { g.fillStyle = "#e6dcc1"; g.fillRect(0, 0, w, h); g.fillStyle = "#9c9176"; g.beginPath(); g.moveTo(w * 0.08, h * 0.2); g.lineTo(w * 0.92, h * 0.2); g.lineTo(w / 2, h * 0.72); g.fill(); g.fillStyle = "#cfc4a7"; g.beginPath(); g.moveTo(w * 0.3, h * 0.2); g.lineTo(w * 0.92, h * 0.2); g.lineTo(w / 2, h * 0.72); g.fill(); g.fillStyle = "#b3a88c"; g.fillRect(0, h * 0.9, w, h * 0.1); };
  const eggs = (g, w, h) => { g.fillStyle = "#b8ad91"; g.fillRect(0, 0, w, h); g.fillStyle = "#857b63"; g.fillRect(0, 0, w, h * 0.1); g.beginPath(); g.ellipse(w * 0.3, h * 0.42, w * 0.2, h * 0.3, 0, 0, 7); g.fill(); g.fillStyle = "#e3d9bf"; g.beginPath(); g.ellipse(w * 0.3, h * 0.38, w * 0.15, h * 0.24, 0, 0, 7); g.fill(); g.fillStyle = "#857b63"; g.beginPath(); g.moveTo(w * 0.62, h * 0.12); g.lineTo(w * 0.92, h * 0.12); g.lineTo(w * 0.77, h * 0.7); g.fill(); g.fillStyle = "#e3d9bf"; g.fillRect(0, h * 0.76, w, h * 0.24); };
  const mats = {
    red: tex(tile(1024, 1024, 8, 8, brick("#a16c5f", ["#b37d6c", "#8c594f", "#a87365", "#bb8876"])), 0.92),
    redDeep: tex(tile(512, 512, 4, 4, brick("#8a5a4f", ["#9a685b", "#794c43", "#925f54"])), 0.92),
    common: tex(tile(1024, 1024, 10.4, 10.4, brick("#7c6c61", ["#8f7d70", "#64564d", "#857367", "#9c8a7b"], 0.14)), 0.95),
    infill: tex(tile(256, 256, 3, 3, brick("#bf9585", ["#cda392", "#ad8474", "#c69c8b"])), 0.95),
    buff: tex(tile(256, 256, 4, 4, brick("#ab967d", ["#bda88d", "#98836b", "#b39d83"], 0.12)), 0.95),
    cream: tex(tile(256, 256, 6, 6, (g, w, h) => { g.fillStyle = "#dfd5b9"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#c6b993", "#ece5d0", "#cfc3a4"], 18, 80, 0.35); }), 0.8),
    creamDark: flat("#b5a988"), flare: flat("#d3b27d"), tan: flat("#b58f5b"), band: tex(tile(256, 128, 0.75, 0.42, band), 0.85), teeth: tex(tile(64, 64, 0.52, 0.42, teeth), 0.8), eggs: tex(tile(64, 64, 0.52, 0.45, eggs), 0.8),
    iron: tex(tile(256, 168, 1.1, 0.72, iron(false)), 0.75), ironUp: tex(tile(148, 256, 0.62, 1.1, iron(true)), 0.75), ironPlain: flat("#857f74", 0.75), granite: flat("#a08d7c"),
    frame: flat("#1f2124", 0.7), glass: flat("#343c45", 0.5), glassMid: flat("#4e5b69", 0.5), glassSky: flat("#7488a0", 0.5), blind: flat("#7c765f", 0.7), shop: flat("#93a6a3", 0.6), lobby: flat("#292421", 0.8),
    roof: tex(tile(512, 512, 14, 14, (g, w, h) => { g.fillStyle = "#dedfdb"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#cbccc6", "#e9eae7", "#d3d2ca"], 24, 130, 0.35); g.fillStyle = "rgba(140,142,138,0.35)"; for (let i = 0; i < 5; i++) g.fillRect(0, i * h / 5, w, 1.5); }), 0.95),
    weathered: tex(tile(256, 256, 3, 3, (g, w, h) => { g.fillStyle = "#a59b89"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#77705f", "#c4bba7", "#8c7d68"], 40, 30, 0.5); }), 0.95),
    coping: flat("#9d8475", 0.9), stone: flat("#94826f", 0.9), paver: tex(tile(64, 64, 0.8, 0.8, (g, w, h) => { g.fillStyle = "#aaa18f"; g.fillRect(0, 0, w, h); g.fillStyle = "#948b7a"; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h); }), 0.95),
    white: flat("#d6d8d5"), metal: flat("#9ea4a5", 0.7), dark: flat("#2f3233", 0.9), sky: flat("#8294a2", 0.5),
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
  const FRONT = alongV(0, -1), BACK = alongV(W, 1), NORTH = alongU(0, -1), SOUTH = alongU(V, 1);
  /* A flat panel on a wall, and a bar that stands out from depth d0 to d1; ends, over and under say which edges to draw. */
  const panel = (s, m, a0, a1, y0, y1, d, uv) => quad(m, s.at(a0, y0, d), s.at(a1, y0, d), s.at(a1, y1, d), s.at(a0, y1, d), s.out, uv);
  const bar = (s, m, a0, a1, y0, y1, d0, d1, { ends = false, over = false, under = false } = {}) => {
    panel(s, m, a0, a1, y0, y1, d1);
    if (ends) for (const [a, k] of [[a0, -1], [a1, 1]]) quad(m, s.at(a, y0, d0), s.at(a, y0, d1), s.at(a, y1, d1), s.at(a, y1, d0), s.run.map((q) => q * k));
    if (over) quad(m, s.at(a0, y1, d0), s.at(a1, y1, d0), s.at(a1, y1, d1), s.at(a0, y1, d1), [0, 1, 0]);
    if (under) quad(m, s.at(a0, y0, d0), s.at(a1, y0, d0), s.at(a1, y0, d1), s.at(a0, y0, d1), [0, -1, 0]);
  };
  const ALL = { ends: true, over: true, under: true };
  let seed = 1;
  /* A window's glass: about half dark or reflecting, the rest with blinds or lit ceilings behind. */
  const pane = () => { const r = hash(seed++); return r < 0.42 ? "glass" : r < 0.7 ? "glassMid" : r < 0.88 ? "blind" : "blindPale"; };


  /* ---------- the Wabash front, floors 2 to 8 ---------- */
  const GLASS = -0.45, SPAN = -0.18;
  /* A flat-topped pyramid stuck on the front: a rosette or a boss. */
  const boss = (m, a, y, r, d0, d1) => { const q = [[a - r, y - r], [a + r, y - r], [a + r, y + r], [a - r, y + r]].map(([p, t]) => FRONT.at(p, t, d0)), o = FRONT.at(a, y, d1); for (let i = 0; i < 4; i++) { const n = [0, (i === 2) - (i === 0), (i === 1) - (i === 3)]; tri(m, q[i], q[(i + 1) % 4], o, [-0.5, n[1], n[2]]); } };
  /* A rounded shield or eye, half w wide and h high, bulging out from d0 by k. */
  const dome = (m, a, y, w, h, d0, k) => { const N = 10, P = (r, i) => { const t = i / N * 2 * Math.PI; return FRONT.at(a + r * w * Math.cos(t), y + r * h * Math.sin(t), d0 + k * Math.sqrt(1 - r * r)); };
    for (let i = 0; i < N; i++) { quad(m, P(1, i), P(1, i + 1), P(0.65, i + 1), P(0.65, i), [-1, 0, 0]); tri(m, P(0.65, i), P(0.65, i + 1), P(0, 0), [-1, 0, 0]); } };
  /* A picture window: 2 lights in the outer bays; 3 in the wide ones, the middle light widest. The glass reflects the street. */
  const picture = (a0, a1, y0, y1, wide) => {
    const L = a1 - a0, cuts = wide ? [a0, a0 + L * 0.27, a0 + L * 0.71, a1] : [a0, a0 + L * 0.5, a1];
    for (let i = 0; i + 1 < cuts.length; i++) { const r = hash(seed++), low = y0 + (y1 - y0) * (0.25 + 0.4 * hash(seed + 60));
      if (r < 0.3) { panel(FRONT, "glass", cuts[i], cuts[i + 1], y0, low, GLASS); panel(FRONT, "blind", cuts[i], cuts[i + 1], low, y1, GLASS); } else panel(FRONT, r < 0.62 ? "glass" : r < 0.88 ? "glassMid" : "glassSky", cuts[i], cuts[i + 1], y0, y1, GLASS); }
    cuts.forEach((c, i) => { const m = c + (i === 0 ? 0.05 : i === cuts.length - 1 ? -0.05 : 0); bar(FRONT, "frame", m - 0.05, m + 0.05, y0, y1, GLASS, GLASS + 0.12, { ends: true }); });
    for (const [b, t] of [[y0, y0 + 0.08], [y1 - 0.08, y1]]) bar(FRONT, "frame", a0, a1, b, t, GLASS, GLASS + 0.07, { over: true, under: true });
  };
  const BEAM = 29.05;
  for (let b = 0; b < 5; b++) {
    const a0 = PIERS[b] + half(b), a1 = PIERS[b + 1] - half(b + 1), L = a1 - a0, wide = b > 0 && b < 4;
    for (let f = 2; f <= 8; f++) {
      const y0 = sill(f), y1 = f === 8 ? BEAM : y0 + HEAD, next = sill(f + 1); picture(a0, a1, y0, y1, wide); if (f === 8) continue;
      /* a pale lintel, the brick panel with its raised border and rosettes, and a pale sill */
      bar(FRONT, "cream", a0, a1, y1, y1 + 0.27, GLASS, SPAN + 0.04, { over: true, under: true });
      panel(FRONT, "redDeep", a0, a1, y1 + 0.27, next - 0.13, SPAN);
      bar(FRONT, "cream", a0, a1, next - 0.13, next, GLASS, SPAN + 0.12, { over: true, under: true });
      const lo = y1 + 0.39, hi = next - 0.25, p = 0.16, posts = wide ? [a0 + p, a0 + L * 0.27, a0 + L * 0.71, a1 - p] : [a0 + p, a0 + L * 0.5, a1 - p];
      for (const [s, t] of [[lo, lo + 0.1], [hi - 0.1, hi]]) bar(FRONT, "red", a0 + p, a1 - p, s, t, SPAN, SPAN + 0.07, { over: true, under: true });
      for (const a of posts) { bar(FRONT, "red", a - 0.055, a + 0.055, lo, hi, SPAN, SPAN + 0.1, ALL); for (const y of [lo + 0.05, hi - 0.05]) boss("cream", a, y, 0.075, SPAN + 0.105, SPAN + 0.16); }
    }
    /* the terra cotta beam over the top windows, with four eyes in each wide bay and three in the outer ones */
    bar(FRONT, "cream", a0, a1, BEAM, 29.65, GLASS, 0.2, { over: true, under: true });
    for (const [s, t] of [[BEAM + 0.03, BEAM + 0.09], [29.55, 29.62]]) bar(FRONT, "creamDark", a0, a1, s, t, 0.2, 0.25, { over: true, under: true });
    const n = wide ? 4 : 3; for (let i = 0; i < n; i++) { const a = a0 + (i + 0.5) * L / n; dome("cream", a, 29.32, 0.36, 0.15, 0.205, 0.05); dome("creamDark", a, 29.32, 0.13, 0.1, 0.26, 0.09);
      if (i) { const c = a0 + i * L / n; for (const k of [-0.09, 0, 0.09]) bar(FRONT, "creamDark", c + k - 0.02, c + k + 0.02, 29.18, 29.47, 0.2, 0.25, ALL); bar(FRONT, "creamDark", c - 0.17, c + 0.17, 29.3, 29.35, 0.2, 0.27, ALL); } }
  }
  /* the piers, with flared feet, and the terra cotta capitals with their hanging lattices */
  PIERS.forEach((c, i) => {
    const h = half(i), s = h / 0.41; bar(FRONT, "red", c - h, c + h, 5.55, 29.7, GLASS, 0, { ends: true });
    for (const [y0, y1, w0, w1, d0, d1] of [[5.56, 5.95, 0.2, 0.15, 0.3, 0.22], [5.95, 6.25, 0.15, 0.05, 0.22, 0.09], [6.25, 6.4, 0.05, 0.03, 0.09, 0.06]]) {
      quad("flare", FRONT.at(c - h - w0, y0, d0), FRONT.at(c + h + w0, y0, d0), FRONT.at(c + h + w1, y1, d1), FRONT.at(c - h - w1, y1, d1), [-1, 0.2, 0]);
      for (const k of [-1, 1]) quad("flare", FRONT.at(c + k * (h + w0), y0, GLASS), FRONT.at(c + k * (h + w0), y0, d0), FRONT.at(c + k * (h + w1), y1, d1), FRONT.at(c + k * (h + w1), y1, GLASS), [0, 0.2, k]); }
    quad("flare", FRONT.at(c - h - 0.03, 6.4, 0), FRONT.at(c + h + 0.03, 6.4, 0), FRONT.at(c + h + 0.03, 6.4, 0.06), FRONT.at(c - h - 0.03, 6.4, 0.06), [0, 1, 0]);
    bar(FRONT, "cream", c - 0.48 * s, c + 0.48 * s, 28.8, 29.45, GLASS + 0.1, 0.34, ALL);
    for (const k of [-1, 1]) { panel(FRONT, "creamDark", c + k * 0.32 * s - 0.11 * s, c + k * 0.32 * s + 0.11 * s, 28.95, 29.33, 0.345 + 0.05); boss("cream", c + k * 0.27 * s, 29.53, 0.1, 0.42, 0.56); }
    dome("cream", c, 29.13, 0.17 * s, 0.3, 0.4, 0.13);
    /* the block above flares outward, and rises a little over the beam */
    const T = [[c - 0.5 * s, 29.45], [c + 0.5 * s, 29.45], [c + 0.58 * s, 29.9], [c - 0.58 * s, 29.9]];
    quad("cream", ...T.map(([a, y]) => FRONT.at(a, y, 0.42)), [-1, 0, 0]);
    for (const [p, q, n] of [[0, 1, [0, -1, 0]], [2, 3, [0, 1, 0]], [0, 3, [0, 0, -1]], [1, 2, [0, 0, 1]]]) quad("cream", FRONT.at(...T[p], 0), FRONT.at(...T[q], 0), FRONT.at(...T[q], 0.42), FRONT.at(...T[p], 0.42), n);
    dome("creamDark", c, 29.72, 0.26 * s, 0.11, 0.425, 0.08);
    for (const [k, y] of [[-1, 28.05], [0, 27.72], [1, 28.05]]) { const a = c + k * 0.25 * s; bar(FRONT, "cream", a - 0.065 * s, a + 0.065 * s, y, 28.8, 0, 0.14, ALL); bar(FRONT, "cream", a - 0.1 * s, a + 0.1 * s, y - 0.09, y, 0, 0.19, ALL); }
    for (const y of [28.24, 28.53]) bar(FRONT, "cream", c - 0.45 * s, c + 0.45 * s, y, y + 0.09, 0, 0.2, ALL);
  });
  /* each corner: a strip of red brick beyond a dark groove */
  for (const [p, q, x, y] of [[0, 0.24, 0.24, 0.47], [V - 0.24, V, V - 0.47, V - 0.24]]) { bar(FRONT, "red", p, q, 0, 29.7, -0.45, 0, { ends: true }); panel(FRONT, "red", x, y, 5.0, 29.7, -0.3); }

  /* ---------- frieze and cornice ---------- */
  bar(FRONT, "red", 0, V, 29.7, 30.35, -0.4, 0.03, { ends: true, under: true });
  bar(FRONT, "eggs", 0, V, 30.35, 30.8, -0.4, 0.26, { ends: true, under: true });
  bar(FRONT, "creamDark", 0, V, 30.8, 30.97, -0.4, 0.78, { ends: true, under: true });
  bar(FRONT, "teeth", 0, V, 30.97, TOP, -0.4, 0.88, { ends: true, under: true });
  box("weathered", -0.86, 0.45, TOP - 0.1, TOP + 0.04, 0.02, V - 0.02); quad("red", [0.44, DECK, 0], [0.44, DECK, V], [0.44, TOP - 0.1, V], [0.44, TOP - 0.1, 0], [1, 0, 0]);
  for (const [v, k] of [[0, -1], [V, 1]]) quad("red", [0.4, SIDE_TOP, v], [0.44, SIDE_TOP, v], [0.44, TOP, v], [0.4, TOP, v], [0, 0, k]);

  /* ---------- belt course and ground floor ---------- */
  bar(FRONT, "red", 0, V, 4.67, 4.84, -0.4, 0.02, { ends: true, under: true });
  bar(FRONT, "tan", 0, V, 4.84, 5.1, -0.4, 0.2, { ends: true, under: true });
  for (let i = 0; i < 94; i++) { const a = 0.1 + i * 0.298; bar(FRONT, "flare", a, a + 0.16, 4.9, 5.06, 0.2, 0.36, ALL); }
  bar(FRONT, "band", 0, V, 5.1, 5.52, -0.4, 0.6, { ends: true, under: true }); box("flare", -0.64, 0.45, 5.52, 5.57, 0.01, V - 0.01, { bottom: true });
  const IRON = -0.06, OPEN = 3.95, POSTS = [1.05, 5.1, 11.07, 17.03, 23.0, 27.05];
  for (const [p, q] of [[0.24, 0.72], [V - 0.72, V - 0.24]]) bar(FRONT, "red", p, q, 0, 4.67, -0.5, -0.005, { ends: true });
  bar(FRONT, "iron", 0.72, V - 0.72, OPEN, 4.67, -0.5, IRON, { under: true });
  for (const [y, t] of [[OPEN - 0.02, 0.06], [4.6, 0.06]]) bar(FRONT, "ironPlain", 0.72, V - 0.72, y, y + t, IRON, IRON + 0.06, ALL);
  POSTS.forEach((c) => { const uv = (q) => [q[2] - c + 0.31, q[1]]; panel(FRONT, "ironUp", c - 0.31, c + 0.31, 0.55, OPEN, IRON, uv);
    for (const k of [-1, 1]) { quad("ironPlain", FRONT.at(c + k * 0.31, 0.55, -0.6), FRONT.at(c + k * 0.31, 0.55, IRON), FRONT.at(c + k * 0.31, OPEN, IRON), FRONT.at(c + k * 0.31, OPEN, -0.6), [0, 0, k]); bar(FRONT, "ironPlain", c + k * 0.285 - 0.03, c + k * 0.285 + 0.03, 0.56, OPEN, IRON, IRON + 0.06, { ends: true }); }
    bar(FRONT, "granite", c - 0.34, c + 0.34, 0, 0.55, -0.6, IRON + 0.06, { ends: true, over: true }); });
  for (let b = 0; b < 5; b++) { const a0 = POSTS[b] + 0.31, a1 = POSTS[b + 1] - 0.31, L = a1 - a0;
    if (b > 0 && b < 4) {
      /* shop windows: three lights over a low curb, with a transom bar */
      bar(FRONT, "granite", a0, a1, 0, 0.3, -0.6, -0.3, { over: true });
      const cuts = [a0, a0 + L * 0.29, a0 + L * 0.71, a1];
      for (let i = 0; i < 3; i++) { panel(FRONT, "shop", cuts[i], cuts[i + 1], 0.3, 2.85, -0.5); panel(FRONT, hash(b * 5 + i) < 0.5 ? "shop" : "glassMid", cuts[i], cuts[i + 1], 2.85, OPEN, -0.5); }
      cuts.forEach((c, i) => { const m = c + (i === 0 ? 0.05 : i === 3 ? -0.05 : 0); bar(FRONT, "frame", m - 0.05, m + 0.05, 0.3, OPEN, -0.5, -0.38, { ends: true }); });
      for (const y of [0.3, 2.8, OPEN - 0.09]) bar(FRONT, "frame", a0, a1, y, y + 0.09, -0.5, -0.4, { over: true, under: true });
    } else {
      /* the two doorways (815 to the north, 819 to the south), set back behind the iron frame */
      const D = -1.6; for (const [a, k] of [[a0, 1], [a1, -1]]) quad("lobby", FRONT.at(a, 0, D), FRONT.at(a, 0, -0.6), FRONT.at(a, OPEN, -0.6), FRONT.at(a, OPEN, D), [0, 0, k]);
      quad("lobby", FRONT.at(a0, OPEN, D), FRONT.at(a1, OPEN, D), FRONT.at(a1, OPEN, -0.5), FRONT.at(a0, OPEN, -0.5), [0, -1, 0]); quad("granite", FRONT.at(a0, 0.05, D), FRONT.at(a1, 0.05, D), FRONT.at(a1, 0.05, -0.05), FRONT.at(a0, 0.05, -0.05), [0, 1, 0]); bar(FRONT, "granite", a0, a1, 0, 0.05, -0.1, -0.05);
      panel(FRONT, "glass", a0, a1, 0.05, OPEN, D); for (const y of [0.05, 2.55, OPEN - 0.1]) bar(FRONT, "frame", a0, a1, y, y + 0.12, D, D + 0.12, { over: true, under: true });
      for (const t of [0, 0.23, 0.5, 0.77, 1]) { const m = a0 + 0.06 + t * (L - 0.12); bar(FRONT, "frame", m - 0.06, m + 0.06, 0.17, OPEN - 0.1, D, D + 0.1, { ends: true }); }
      for (const k of [-1, 1]) bar(FRONT, "metal", (a0 + a1) / 2 + k * 0.17 - 0.025, (a0 + a1) / 2 + k * 0.17 + 0.025, 0.9, 1.4, D + 0.1, D + 0.18, ALL);
    } }

  /* ---------- the party walls and the back ---------- */
  /*
   * A masonry wall with recessed openings. holes: [a0, a1, y0, y1, draw]; the wall is cut into a grid along every edge of every
   * opening, so neighboring pieces share corners and no cracks show.
   */
  const pierced = (s, m, a0, a1, y0, y1, holes, depth) => {
    const uniq = (list) => [...new Set(list.map((q) => +q.toFixed(3)))].sort((p, q) => p - q), as = uniq([a0, a1, ...holes.flatMap((h) => [h[0], h[1]])]), ys = uniq([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])]);
    for (let i = 0; i + 1 < as.length; i++) for (let j = 0; j + 1 < ys.length; j++) { const a = (as[i] + as[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2;
      if (!holes.some((h) => a > h[0] && a < h[1] && y > h[2] && y < h[3])) panel(s, m, as[i], as[i + 1], ys[j], ys[j + 1], 0); }
    for (const [p, q, b, t] of holes) {
      for (const [a, k] of [[p, 1], [q, -1]]) quad(m, s.at(a, b, -depth), s.at(a, b, 0), s.at(a, t, 0), s.at(a, t, -depth), s.run.map((r) => r * k));
      quad(m, s.at(p, t, -depth), s.at(q, t, -depth), s.at(q, t, 0), s.at(p, t, 0), [0, -1, 0]); quad("stone", s.at(p, b, -depth), s.at(q, b, -depth), s.at(q, b, 0), s.at(p, b, 0), [0, 1, 0]); }
  };
  /* the north wall: windows bricked up in paler brick under low arches, on the floors the photos show; the red brick turns the corner */
  const niches = [[3.0, [8, 7, 6, 5]], [7.2, [8, 7, 6, 5, 4]], [13.4, [8, 7, 6, 5, 4]], [19.4, [8, 7, 6, 5, 4]], [25.4, [8, 7, 6, 5]], [31.4, [8, 7, 6, 5]], [37.4, [8, 7, 6, 5]], [43.0, [8, 7, 6]]].flatMap(([a, fl]) => fl.map((f) => [a - 0.58, a + 0.58, sill(f) - 0.95, sill(f) + 1.85]));
  panel(NORTH, "red", 0.45, 0.8, 0, SIDE_TOP, 0); pierced(NORTH, "common", 0.8, W, 0, SIDE_TOP, niches, 0.12);
  for (const [a0, a1, y0, y1] of niches) { panel(NORTH, "infill", a0, a1, y0, y1, -0.12);
    /* the arch: a sliver of wall brick across each upper corner */
    for (const [a, k] of [[a0, 1], [a1, -1]]) quad("common", NORTH.at(a, y1, -0.005), NORTH.at(a + k * 0.58, y1, -0.005), NORTH.at(a + k * 0.3, y1 - 0.06, -0.005), NORTH.at(a, y1 - 0.2, -0.005), [0, 0, -1]); }
  for (const s of [NORTH, SOUTH]) panel(s, "red", 0, 0.45, 0, 29.7, 0);
  panel(SOUTH, "common", 0.45, W, 0, SIDE_TOP, 0);
  for (const v0 of [-0.04, V - 0.36]) box("coping", 0.46, W + 0.04, SIDE_TOP, SIDE_TOP + 0.12, v0, v0 + 0.4, { bottom: true });
  panel(alongU(0.36, 1), "white", 0.45, W - 0.36, DECK, SIDE_TOP, 0); panel(alongU(V - 0.36, -1), "white", 0.45, W - 0.36, DECK, SIDE_TOP, 0);
  /* the back, on the alley: common brick with pairs of sashes (assumed); no window where the footbridge lands */
  const BRIDGE = [17.0, 19.4], backs = [];
  for (let b = 0; b < 6; b++) for (let f = 2; f <= 8; f++) { const c = 2.6 + b * 4.58; if (f === 3 && c > 14 && c < 22) continue; backs.push([c - 1.15, c + 1.15, sill(f), sill(f) + 2.1]); }
  pierced(BACK, "common", 0, V, 0, SIDE_TOP, backs, 0.25);
  for (const [a0, a1, y0, y1] of backs) { const m = (a0 + a1) / 2, h = (y0 + y1) / 2; for (const [p, q] of [[a0, m], [m, a1]]) { const r = hash(seed++); panel(BACK, r < 0.5 ? "glass" : r < 0.8 ? "glassMid" : "blind", p, q, y0, y1, -0.25); }
    for (const c of [a0 + 0.05, m, a1 - 0.05]) bar(BACK, "frame", c - 0.05, c + 0.05, y0, y1, -0.25, -0.16, { ends: true }); bar(BACK, "frame", a0, a1, h - 0.04, h + 0.04, -0.25, -0.18, { over: true, under: true }); }
  for (const [p, q] of [[3, 6], [21.5, 23]]) bar(BACK, "dark", p, q, 0.05, 2.9, 0, 0.06, ALL);
  box("coping", W - 0.36, W + 0.04, SIDE_TOP, SIDE_TOP + 0.12, 0.37, V - 0.37, { bottom: true, skip: "ns" }); panel(alongV(W - 0.36, -1), "white", 0.36, V - 0.36, DECK, SIDE_TOP, 0);
  /* the footbridge over the alley, from the third floor to 816 S Michigan Ave: a glazed box on dark steel */
  {
    const U0 = W + 0.02, U1 = 58.95, slope = (u) => -1.72 * (u - W) / 12.7, y0 = 8.3, y1 = 11.3, run = (m, a0, a1, b, t, u0 = U0, u1 = U1) => { const p = (u, y, a) => [u, y, a + slope(u)];
      for (const [a, k] of [[a0, -1], [a1, 1]]) quad(m, p(u0, b, a), p(u1, b, a), p(u1, t, a), p(u0, t, a), [0, 0, k]); quad(m, p(u0, t, a0), p(u1, t, a0), p(u1, t, a1), p(u0, t, a1), [0, 1, 0]); quad(m, p(u0, b, a0), p(u1, b, a0), p(u1, b, a1), p(u0, b, a1), [0, -1, 0]);
      for (const [u, k] of [[u0, -1], [u1, 1]]) quad(m, p(u, b, a0), p(u, b, a1), p(u, t, a1), p(u, t, a0), [k, 0, 0]); };
    const [A, B] = BRIDGE; run("dark", A - 0.1, B + 0.1, y0, y0 + 0.5); run("glassMid", A, B, y0 + 0.5, y1 - 0.25, U0 + 0.03, U1 - 0.03); run("dark", A - 0.12, B + 0.12, y1 - 0.25, y1);
    for (let i = 0; i <= 8; i++) { const u = U0 + 0.012 + i * (U1 - U0 - 0.144) / 8; run("frame", A - 0.07, B + 0.07, y0 + 0.44, y1 - 0.19, u, u + 0.12); }
  }

  /* ---------- the roof, from Cook County's 2025 orthophoto ---------- */
  plate("roof", 0.44, W - 0.36, 0.36, V - 0.36, DECK);
  /*
   * Orthophoto pixels (26.25 to the metre) to plan metres. The photo's roof leans 1.3 m east and 1.0 m south of OpenStreetMap's
   * outline, so (221, 484) is the north-west corner; 0.0355 is the front's turn in the photo.
   */
  const spot = (x, y) => { const c = Math.cos(0.0355), s = Math.sin(0.0355), p = (x - 221) / 26.25, q = (y - 484) / 26.25; return [p * c - q * s, p * s + q * c]; };
  const R = (m, x0, x1, z0, z1, y, h, opts) => { const [u, v] = spot((x0 + x1) / 2, (z0 + z1) / 2), a = (x1 - x0) / 52.5, b = (z1 - z0) / 52.5; box(m, u - a, u + a, DECK + y, DECK + y + h, v - b, v + b, opts); return [u, v]; };
  /* the skylights over the atrium, in a checkerboard: curbs with sloped glass, twelve wide and six small */
  const skylight = (x, y, w, d) => { const [u, v] = spot(x, y), a = w / 2, b = d / 2, y0 = DECK + 0.4, y1 = y0 + 0.3; box("white", u - a, u + a, DECK, y0, v - b, v + b);
    const A = [[u - a + 0.1, v - b + 0.1], [u + a - 0.1, v - b + 0.1], [u + a - 0.1, v + b - 0.1], [u - a + 0.1, v + b - 0.1]].map(([p, q]) => [p, y0 + 0.05, q]), B = [[u - a + 0.35, v - 0.03], [u + a - 0.35, v - 0.03], [u + a - 0.35, v + 0.03], [u - a + 0.35, v + 0.03]].map(([p, q]) => [p, y1, q]);
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([p, q], i) => quad(i === 2 ? "sky" : i === 0 ? "glassMid" : "glassSky", A[i], A[(i + 1) % 4], B[(i + 1) % 4], B[i], [p, 0.5, q])); };
  for (const [x, y] of [[740, 641], [870, 636], [806, 683], [937, 677], [742, 727], [873, 722], [808, 768], [940, 764], [744, 814], [875, 809], [812, 854], [942, 850]]) skylight(x, y, 2.35, 1.3);
  for (const [x, y] of [[985, 631], [690, 686], [988, 717], [692, 773], [990, 804], [695, 858]]) skylight(x, y, 1.3, 1.3);
  /* paths of pavers */
  R("paver", 584, 606, 578, 1190, 0, 0.06); R("paver", 610, 1284, 1058, 1080, 0, 0.06); R("paver", 582, 705, 552, 574, 0, 0.06); R("paver", 582, 598, 508, 548, 0, 0.06); R("paver", 684, 705, 508, 548, 0, 0.06); R("paver", 1224, 1240, 860, 1054, 0, 0.06);
  /* the roof hatch near the north wall */
  R("white", 602, 678, 512, 547, 0, 0.9, { top: "metal" });
  /* the brick penthouse at the south wall near Wabash, seen in the 2003 photo: high parapets round a sunken roof, and a lower north part */
  const [bu, bv] = spot(449, 1160); box("buff", bu - 2.85, bu + 2.85, DECK, DECK + 4.2, bv - 1.66, V - 0.4, { skip: "t" });
  for (const [u0, u1, v0, v1] of [[-2.9, -2.6, -1.7, 0], [2.6, 2.9, -1.7, 0], [-2.58, 2.58, -1.7, -1.4]]) box("coping", bu + u0, bu + u1, DECK + 3.95, DECK + 4.3, bv + v0, v1 ? bv + v1 : V - 0.36);
  plate("roof", bu - 2.84, bu + 2.84, bv - 1.65, V - 0.41, DECK + 3.8); R("buff", 374, 524, 1064, 1114, 0, 3.6, { top: "roof" }); R("coping", 372, 526, 1061, 1067, 3.55, 0.22); R("coping", 372, 378, 1067.5, 1113, 3.55, 0.22); R("coping", 520, 526, 1067.5, 1113, 3.55, 0.22); R("dark", 440, 462, 1058, 1063.5, 0.05, 2.1);
  /* the south-east penthouse, the lower room west of it, and the cooling tower on its steel frame */
  R("buff", 1294, 1447, 1006, 1166, 0, 4.4, { top: "roof" }); for (const [x0, x1, z0, z1] of [[1292, 1301, 1004, 1168], [1440, 1449, 1004, 1168], [1302, 1439, 1004, 1012], [1302, 1439, 1160, 1168]]) R("coping", x0, x1, z0, z1, 4.35, 0.3);
  R("white", 1352, 1400, 1098, 1148, 4.4, 0.6); R("sky", 1356, 1396, 1102, 1144, 5.0, 0.08);
  R("buff", 1145, 1284, 1088, 1164, 0, 3.4, { top: "roof" }); R("coping", 1143, 1286, 1086, 1092, 3.36, 0.2); R("dark", 1200, 1224, 1080, 1087, 0.1, 2.0);
  R("white", 1290, 1442, 834, 880, 0.4, 3.9, { top: "metal" }); R("dark", 1294, 1438, 838, 876, 0, 0.4, { skip: "t" }); for (let i = 0; i < 5; i++) R("dark", 1300, 1432, 853 + i * 5, 855 + i * 5, 4.3, 0.06);
  for (let i = 0; i < 6; i++) R("metal", 1300, 1432, 831, 833.8, 1.0 + i * 0.5, 0.1, { bottom: true });
  R("metal", 1290, 1446, 886, 1000, 0.7, 0.25, { bottom: true }); for (const x of [1296, 1368, 1440]) for (const y of [892, 994]) R("metal", x - 3, x + 3, y - 3, y + 3, 0, 0.68);
  R("white", 1330, 1432, 918, 990, 0.98, 3.2); R("metal", 1304, 1326, 922, 990, 0.98, 2.2); R("dark", 1330, 1432, 914, 917, 1.3, 1.3); R("dark", 1330, 1432, 991, 994, 1.3, 1.3);
  for (const x of [1355, 1407]) { const [u, v] = spot(x, 954), y = DECK + 4.18; drum("metal", u, v, 0.9, y, y + 0.35, "dark", 20);
    /* the fan's four blades */
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + x, p = (r, t) => [u + r * Math.cos(a + t), y + 0.42, v + r * Math.sin(a + t)]; quad("white", p(0.12, -0.6), p(0.78, -0.3), p(0.78, 0.3), p(0.12, 0.6), [0, 1, 0]); } drum("metal", u, v, 0.14, y + 0.43, y + 0.52, "metal", 8); }
  /* the west unit, the long pipe on blocks beside the south wall, and small vents */
  const [fu, fv] = R("metal", 1244, 1273, 874, 906, 0.15, 1.1); drum("dark", fu, fv, 0.38, DECK + 1.25, DECK + 1.31, "dark", 14); R("metal", 1246, 1282, 928, 946, 0.15, 0.7); R("metal", 1252, 1284, 968, 1048, 0.2, 0.8);
  for (let i = 0; i < 5; i++) R("dark", 566 + i * 120, 572 + i * 120, 1134, 1144, 0, 0.3); R("metal", 545, 1130, 1137, 1142, 0.31, 0.13, { bottom: true });
  for (const [x, y, r, h] of [[525, 905, 0.5, 0.7], [1203, 490, 0.35, 0.8], [1172, 882, 0.3, 0.8], [1076, 1098, 0.45, 1.3], [806, 806, 0.25, 0.9], [958, 718, 0.25, 0.9], [823, 646, 0.18, 0.8], [545, 1112, 0.25, 0.9], [1206, 780, 0.22, 0.8], [1008, 1156, 0.18, 0.8]]) { const [u, v] = spot(x, y); drum("metal", u, v, r, DECK, DECK + h, "white", 12); }

  /* ---------- one mesh per material ---------- */
  const group = new THREE.Group(); group.name = "loftrium"; let triangles = 0;
  for (const [name, bin] of Object.entries(bins)) { if (!bin.p.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(bin.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(bin.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(bin.t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); triangles += bin.p.length / 9; }
  group.userData.triangles = triangles;
  const C = LOFTRIUM_CENTRE; group.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - C[1]) * M_LAT);
  return group;
}
