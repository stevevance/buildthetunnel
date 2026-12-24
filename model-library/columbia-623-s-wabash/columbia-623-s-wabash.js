/*
 * Columbia College Chicago's Wabash Campus Building, 623 S Wabash Ave, between Harrison St and Balbo Ave, South Loop, Chicago.
 * Built 1895-96 for the Studebaker Brothers Manufacturing Company, by Solon S. Beman; later the headquarters of Brunswick (from
 * about 1913 to 1964); Columbia bought it in 1983. Ten floors of offices, showrooms and lofts, now classrooms and studios.
 * It stands mid-block: one street front, on Wabash, party walls north and south, and a back on the alley.
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 147217794. It does NOT replace way 147217795 (619 S Wabash) or 147217813 (Merle Reskin Theatre).
 *
 * Where the numbers come from (full list in columbia-623-s-wabash.md):
 *   - OpenStreetMap: the outline, 51.7 x 36.95 m, and the tower on the alley, 10.4 x 2.5 m.
 *   - Published: ten floors, 130 feet (39.6 m), the 1906 Sanborn map; the State's 2022 LiDAR did not answer.
 *   - Scaled from a photo of about 1900 (+-0.6 m): the bays, floors, sills and heads.
 *   - Two openly licensed photos, 2003 and 2016: the black stone base, the plain top floor, the south wall, all colors.
 *   - Cook County's 2017-2025 orthophotos (+-0.5 m): everything on the roof.
 *   - Assumed: the back, the north wall's windows, the alley tower's walls and height, heights on the roof, recess depths, blinds.
 *
 * 25,440 triangles, 27 materials.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level.
 * It needs a DOM with <canvas>: the textures are painted in code. No signs, mural or banners.
 */
export const COLUMBIA_623_S_WABASH_CENTRE = [-87.625493, 41.873730];
export const COLUMBIA_623_S_WABASH_BBOX = [-87.625822, 41.873556, -87.625148, 41.873904];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.873730 * Math.PI / 180);
const TURN = 0.023;                      // the street grid's turn here, radians
const NW = [-26.35, -17.75];             // the north-west corner, metres from the center
const W = 51.7, V = 36.95;               // u east from the Wabash front, v south from the north wall
const TOWER = { u1: 54.2, v0: 20.7, v1: 31.1, top: 39.9 };

/* Heights */
const PITCH = 3.68, SILL3 = 10.9, PANE = 2.6, DECK = 39.6, TOP = 41.2, SIDE_TOP = 40.4;
const sill = (f) => SILL3 + (f - 3) * PITCH;                            // floors 3 to 9
/* The middles of the eight piers on Wabash, north to south: three wide bays, a narrow one, three wide */
const PIERS = [0.45, 5.87, 11.28, 16.70, 20.25, 25.66, 31.08, 36.5], HALF = 0.38;

/* A point of the plan as metres from the center. */
const place = (u, v) => { const c = Math.cos(TURN), s = Math.sin(TURN); return [NW[0] + u * c + v * s, NW[1] - u * s + v * c]; };
/* The outline replaced: the block and its alley tower. */
const OUTLINE = [[0, 0], [W, 0], [W, TOWER.v0], [TOWER.u1, TOWER.v0], [TOWER.u1, TOWER.v1], [W, TOWER.v1], [W, V], [0, V], [0, 0]].map(([u, v]) => place(u, v));

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function columbia623SWabashBuildingFootprints(origin = COLUMBIA_623_S_WABASH_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = COLUMBIA_623_S_WABASH_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildColumbia623SWabash({ THREE, origin = COLUMBIA_623_S_WABASH_CENTRE } = {}) {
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
    g.globalAlpha = 1; blotch(g, w, h, ["#47362a", "#8a6a4c", "#533f30"], 14, w * 0.4, 0.22);
  };
  const flat = (color, roughness = 0.85, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...more });
  const tex = (map, roughness = 0.9) => new THREE.MeshStandardMaterial({ map, roughness, metalness: 0 });
  /* A spandrel's relief: an X between two ovals inside a sunk frame, 2.33 m wide and repeated. */
  const relief = (g, w, h) => {
    g.fillStyle = "#d6cdb6"; g.fillRect(0, 0, w, h); g.strokeStyle = "#a79c83"; g.lineWidth = 5; g.strokeRect(-20, h * 0.2, w + 40, h * 0.6);
    const line = (color, dy) => { g.strokeStyle = color; g.lineWidth = 6; g.beginPath(); g.ellipse(0, h / 2 + dy, w * 0.17, h * 0.21, 0, 0, 7); g.moveTo(w + w * 0.17, h / 2 + dy); g.ellipse(w, h / 2 + dy, w * 0.17, h * 0.21, 0, 0, 7);
      g.moveTo(w * 0.24, h * 0.27 + dy); g.lineTo(w * 0.76, h * 0.73 + dy); g.moveTo(w * 0.24, h * 0.73 + dy); g.lineTo(w * 0.76, h * 0.27 + dy); g.stroke(); };
    line("#998d74", 4); line("#ebe4d0", -2);
  };
  const mats = {
    cream: tex(tile(256, 256, 7, 7, (g, w, h) => { g.fillStyle = "#dad1ba"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#c3b9a1", "#ece5d3", "#cbc1a9"], 20, 90, 0.35); }), 0.8),
    creamDark: flat("#aba084", 0.85), stud: flat("#c4b99f", 0.85), relief: tex(tile(256, 128, 2.33, 1.08, relief), 0.8),
    /* polished black stone in slabs, kept matte so the map doesn't show white streaks */
    black: tex(tile(256, 256, 2.4, 2.4, (g, w, h) => { g.fillStyle = "#3a3836"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#46433f", "#302e2d"], 14, 60, 0.6); g.fillStyle = "#575350"; for (let i = 0; i < 4; i++) g.fillRect(0, i * h / 4, w, 2); for (let i = 0; i < 2; i++) g.fillRect(i * w / 2, 0, 2, h); }), 0.55),
    ledge: flat("#b9b3a6", 0.85), frame: flat("#4b3f33", 0.7),
    glass: flat("#3f5166", 0.5), glassMid: flat("#61758a", 0.5), blind: flat("#8f948c", 0.65), blindPale: flat("#b9b7a8", 0.7), shop: flat("#46504f", 0.55), lobby: flat("#20211f", 0.8),
    brick: tex(tile(1024, 1024, 10.4, 10.4, brick("#665242", ["#77604d", "#56463a", "#6d5746", "#836b57"])), 0.95),
    patch: tex(tile(256, 256, 3, 3, brick("#8f7159", ["#a58369", "#7d624c", "#997a60"])), 0.95), strip: flat("#7f6750", 0.95), stone: flat("#a39781", 0.9), coping: flat("#7b6a56", 0.9),
    back: tex(tile(256, 256, 4, 4, brick("#77624c", ["#8b7359", "#665340", "#806a52"])), 0.95),
    roof: tex(tile(512, 512, 14, 14, (g, w, h) => { g.fillStyle = "#d9dad6"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#c6c7c1", "#e6e7e4", "#cfcec6"], 24, 130, 0.35); g.fillStyle = "rgba(140,142,138,0.4)"; for (let i = 0; i < 7; i++) g.fillRect(0, i * h / 7, w, 1.5); }), 0.95),
    metalRoof: tex(tile(64, 64, 8, 0.9, (g, w, h) => { g.fillStyle = "#c0c7c9"; g.fillRect(0, 0, w, h); g.fillStyle = "#8f999c"; g.fillRect(0, 0, w, 6); g.fillStyle = "#d3d9da"; g.fillRect(0, 6, w, 5); }), 0.75),
    siding: tex(tile(64, 64, 0.8, 8, (g, w, h) => { g.fillStyle = "#a2a7a5"; g.fillRect(0, 0, w, h); g.fillStyle = "#878d8c"; g.fillRect(0, 0, 14, h); }), 0.8),
    white: flat("#cfd1ce", 0.85), metal: flat("#969b9b", 0.7), dark: flat("#2c2e2f", 0.9), rail: flat("#55534e", 0.8),
    sedum: tex(tile(256, 256, 5, 5, (g, w, h) => { g.fillStyle = "#7f8449"; g.fillRect(0, 0, w, h); blotch(g, w, h, ["#94904f", "#667438", "#9a7f4c", "#5f7034"], 80, 34, 0.55); }), 0.98),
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
  const FRONT = alongV(0, -1), BACK = alongV(W - 0.06, 1), NORTH = alongU(0.06, -1), SOUTH = alongU(V - 0.06, 1);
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

  /* ---------- the Wabash front, floors 3 to 10 ---------- */
  const GLASS = -0.5, FACE = -0.12;
  /* One wide window: two big panes between narrow lights that have a low rail; the narrow bay has just two lights. */
  const window = (s, a0, a1, y0, y1, wide, g, f) => {
    const mid = (a0 + a1) / 2, cuts = wide ? [a0, a0 + 0.82, mid, a1 - 0.82, a1] : [a0, mid, a1];
    for (let i = 0; i + 1 < cuts.length; i++) panel(s, pane(), cuts[i], cuts[i + 1], y0, y1, g);
    cuts.forEach((c, i) => { const w = 0.055, m = c + (i === 0 ? w : i === cuts.length - 1 ? -w : 0); bar(s, "frame", m - w, m + w, y0, y1, g, f, { ends: true }); });
    for (const [b, t] of [[y0, y0 + 0.1], [y1 - 0.1, y1]]) bar(s, "frame", a0, a1, b, t, g, f - 0.055, { over: true, under: true });
    /* the low rail across each side light, or across both lights of the narrow bay */
    const lights = wide ? [[cuts[0], cuts[1]], [cuts[3], cuts[4]]] : [[cuts[0], cuts[1]], [cuts[1], cuts[2]]];
    for (const [p, q] of lights) bar(s, "frame", p, q, y0 + 0.88, y0 + 0.96, g, f - 0.055, { over: true, under: true });
  };
  for (let b = 0; b < 7; b++) {
    const a0 = PIERS[b] + (b ? HALF : 0.45), a1 = PIERS[b + 1] - (b < 6 ? HALF : 0.45), wide = b !== 3, mid = (a0 + a1) / 2;
    for (let f = wide ? 3 : 4; f <= 9; f++) {
      window(FRONT, a0, a1, sill(f), sill(f) + PANE, wide, GLASS, GLASS + 0.17);
      if (f === 9) {
        /* rounded top corners */
        for (const [c, k] of [[a0, 1], [a1, -1]]) { const r = 0.6, y = sill(9) + PANE, o = FRONT.at(c, y, FACE - 0.05);
          for (let i = 0; i < 6; i++) { const p = (q) => { const t = q / 6 * Math.PI / 2; return FRONT.at(c + k * r * (1 - Math.cos(t)), y - r * (1 - Math.sin(t)), FACE - 0.05); }; tri("cream", o, p(i), p(i + 1), FRONT.out); } }
        continue;
      }
      /* the spandrel above: relief panel between a projecting sill and a thin lower molding; the pattern repeats a whole number of times */
      const y0 = sill(f) + PANE, y1 = sill(f + 1), n = wide ? 2 : 1;
      panel(FRONT, "relief", a0, a1, y0, y1, FACE, (q) => [(q[2] - a0) / (a1 - a0) * n * 2.33, q[1] - y0]);
      quad("cream", FRONT.at(a0, y0, GLASS), FRONT.at(a1, y0, GLASS), FRONT.at(a1, y0, FACE), FRONT.at(a0, y0, FACE), [0, -1, 0]);
      bar(FRONT, "cream", a0, a1, y1 - 0.16, y1, GLASS, FACE + 0.1, { over: true, under: true });
      bar(FRONT, "cream", a0, a1, y0, y0 + 0.1, FACE, FACE + 0.06, { over: true, under: true });
    }
    /* the belt over the ninth floor, with a carved spray in the middle of each bay */
    for (const [da, dy, r] of [[0, 0.12, 0.26], [-0.3, 0, 0.19], [0.3, 0, 0.19], [-0.62, -0.05, 0.14], [0.62, -0.05, 0.14]]) {
      const o = [mid + da, 36.15 + dy], tip = FRONT.at(o[0], o[1], 0.3);
      for (let i = 0; i < 6; i++) { const p = (q) => FRONT.at(o[0] + r * Math.cos(q * Math.PI / 3), o[1] + r * Math.sin(q * Math.PI / 3), 0.02); tri("stud", tip, p(i), p(i + 1), FRONT.out); }
    }
    /* the tenth floor: narrow windows in a plain face, each under a thin incised arch */
    const n = wide ? 3 : 2, step = (a1 - a0 + 0.3) / n, start = a0 - 0.15, half = 0.44, y0 = 37.0, y1 = 39.2;
    for (let i = 0; i < n; i++) { const c = start + (i + 0.5) * step;
      panel(FRONT, pane(), c - half, c + half, y0, y1, -0.4);
      for (const [p, q] of [[c - half, c - half + 0.08], [c + half - 0.08, c + half]]) bar(FRONT, "frame", p, q, y0, y1, -0.4, -0.3, { ends: true });
      bar(FRONT, "frame", c - half, c + half, 38.05, 38.14, -0.4, -0.34, { over: true, under: true });
      for (let j = 0; j < 8; j++) { const R = step / 2 - 0.12, p = (q, r) => FRONT.at(c - r * Math.cos(q * Math.PI / 8), 39.45 + r * 0.95 * Math.sin(q * Math.PI / 8), 0.05); quad("creamDark", p(j, R), p(j + 1, R), p(j + 1, R + 0.06), p(j, R + 0.06), FRONT.out); }
      /* the plain wall to the left of this window, then under and over it */
      const left = i ? c - step + half : PIERS[b]; panel(FRONT, "cream", left, c - half, y0, y1, 0);
      if (i === n - 1) panel(FRONT, "cream", c + half, PIERS[b + 1], y0, y1, 0);
      for (const [e, k] of [[c - half, 1], [c + half, -1]]) quad("cream", FRONT.at(e, y0, -0.4), FRONT.at(e, y0, 0), FRONT.at(e, y1, 0), FRONT.at(e, y1, -0.4), [0, 0, k]);
      quad("creamDark", FRONT.at(c - half, y1, -0.4), FRONT.at(c + half, y1, -0.4), FRONT.at(c + half, y1, 0), FRONT.at(c - half, y1, 0), [0, -1, 0]);
      quad("cream", FRONT.at(c - half, y0, -0.4), FRONT.at(c + half, y0, -0.4), FRONT.at(c + half, y0, 0), FRONT.at(c - half, y0, 0), [0, 1, 0]);
    }
  }
  /* the wall beside the end piers' middles, the wall over the top windows, the belt, and the parapet with its stubs */
  panel(FRONT, "cream", 0, PIERS[0], 37.0, 39.2, 0); panel(FRONT, "cream", PIERS[7], V, 37.0, 39.2, 0);
  bar(FRONT, "cream", 0, V, 39.2, TOP, -0.45, 0, { over: true }); panel(alongV(0.45, 1), "cream", 0, V, DECK, TOP, 0);
  bar(FRONT, "cream", 0, V, sill(9) + PANE, 37.0, GLASS, 0, { under: true });
  bar(FRONT, "cream", 0, V, 36.62, 36.95, 0, 0.22, ALL); bar(FRONT, "creamDark", 0, V, 36.5, 36.62, 0, 0.12, ALL); bar(FRONT, "cream", 0, V, 35.62, 35.76, 0, 0.1, ALL);
  for (const p of PIERS) { const c = Math.min(V - 0.33, Math.max(0.33, p)); box("cream", -0.1, 0.55, TOP - 0.7, TOP + 0.42, c - 0.3, c + 0.3, { bottom: true }); box("creamDark", -0.16, 0.61, TOP + 0.42, TOP + 0.52, c - 0.36, c + 0.36, { bottom: true }); }
  /* the piers: a flat shaft, a round-looking middle rib, and a row of studs down each side */
  PIERS.forEach((p, i) => {
    const end = i === 0 || i === 7, a0 = i === 0 ? 0 : p - (end ? 0.45 : HALF), a1 = i === 7 ? V : p + (end ? 0.45 : HALF), y0 = end ? 11.6 : i === 3 || i === 4 ? 14.4 : 10.7, y1 = sill(9) + PANE;
    bar(FRONT, "cream", a0, a1, y0, y1, GLASS, 0, { ends: true }); bar(FRONT, "cream", p - 0.13, p + 0.13, y0, y1, 0, 0.12, { ends: true });
    bar(FRONT, "creamDark", a0 + 0.06, a0 + 0.1, y0, y1, 0, 0.055, { ends: true }); bar(FRONT, "creamDark", a1 - 0.1, a1 - 0.06, y0, y1, 0, 0.055, { ends: true });
    for (let y = y0 + 0.4; y < y1 - 0.2; y += 0.613) for (const k of [-0.21, 0.21]) bar(FRONT, "stud", p + k - 0.045, p + k + 0.045, y, y + 0.13, 0, 0.09, { ends: true, over: true });
  });

  /* ---------- the black stone base, floors 1 and 2 ---------- */
  /*
   * A band that steps out from the wall with angled ends, from depth 0 to OUT; it is the shape of the belts and the bay windows
   * between them. cut is how far the angled end runs along the wall.
   */
  const OUT = 0.8;
  const canted = (m, a0, a1, y0, y1, out, cut, caps) => {
    const pts = [[a0, 0], [a0 + cut, out], [a1 - cut, out], [a1, 0]];
    for (let i = 0; i < 3; i++) { const [p, q] = [pts[i], pts[i + 1]], face = i === 1 ? FRONT.out : [-1, 0, i ? 1 : -1]; quad(m, FRONT.at(p[0], y0, p[1]), FRONT.at(q[0], y0, q[1]), FRONT.at(q[0], y1, q[1]), FRONT.at(p[0], y1, p[1]), face); }
    if (caps) for (const [y, k, c] of [[y1, 1, caps], [y0, -1, m]]) quad(c, ...pts.map(([a, d]) => FRONT.at(a, y, d)), [0, k, 0]);
  };
  for (let b = 0; b < 7; b++) {
    if (b === 3) continue;
    const a0 = PIERS[b] + (b ? HALF : 0.7), a1 = PIERS[b + 1] - (b < 6 ? HALF : 0.7), g0 = a0 + 0.3, g1 = a1 - 0.3, cut = 0.75;
    /* the two belts, with a pale metal flashing on top */
    canted("black", a0, a1, 4.95, 6.2, OUT, 0.55, "ledge"); canted("black", a0, a1, 9.4, 10.62, OUT, 0.55, "ledge");
    /* the bay window between them: the front in two big panes, one in each angled side, all with a high rail */
    const inner = OUT - 0.16, mid = (a0 + a1) / 2, pts = [[g0, 0], [g0 + cut, inner], [mid, inner], [g1 - cut, inner], [g1, 0]];
    for (let i = 0; i < 4; i++) { const [p, q] = [pts[i], pts[i + 1]], dx = q[0] - p[0], dd = q[1] - p[1], len = Math.hypot(dx, dd), run = [dx / len, dd / len], nrm = [-run[1], run[0]];
      /* this pane's own little wall */
      const s = { at: (a, y, d) => FRONT.at(p[0] + run[0] * a + nrm[0] * d, y, p[1] + run[1] * a + nrm[1] * d), out: [-nrm[1], 0, nrm[0]], run: [-run[1], 0, run[0]] };
      const kind = pane(); panel(s, kind, 0, len, 6.2, 9.4, 0);
      for (const [x0, x1] of [[0, 0.11], [len - 0.11, len]]) bar(s, "frame", x0, x1, 6.2, 9.4, 0, 0.07, { ends: true });
      for (const [y0, y1] of [[6.2, 6.38], [8.35, 8.45], [9.26, 9.4]]) bar(s, "frame", 0.11, len - 0.11, y0, y1, 0, 0.06, { over: true, under: true }); }
    /* black wall beside the bay window, the soffit line, and the shop window below */
    for (const [p, q] of [[a0, g0], [g1, a1]]) panel(FRONT, "black", p, q, 6.2, 9.4, 0);
    panel(FRONT, "black", a0, a1, 3.95, 4.95, 0); panel(FRONT, "black", a0, a1, 0, 0.75, 0); panel(FRONT, "black", a0, a1, 10.62, 10.9, 0);
    bar(FRONT, "ledge", a0, a1, 0.75, 0.83, -0.3, 0.05, { over: true, under: true });
    quad("black", FRONT.at(a0, 3.95, -0.3), FRONT.at(a1, 3.95, -0.3), FRONT.at(a1, 3.95, 0), FRONT.at(a0, 3.95, 0), [0, -1, 0]);
    quad("black", FRONT.at(a0, 10.9, GLASS), FRONT.at(a1, 10.9, GLASS), FRONT.at(a1, 10.9, 0), FRONT.at(a0, 10.9, 0), [0, 1, 0]);
    panel(FRONT, "shop", a0, a1, 0.83, 3.95, -0.3);
    for (const [c, w] of [[a0 + 0.05, 0.05], [mid, 0.04], [a1 - 0.05, 0.05]]) bar(FRONT, "metal", c - w, c + w, 0.83, 3.95, -0.3, -0.2, { ends: true });
    bar(FRONT, "metal", a0 + 0.1, a1 - 0.1, 3.86, 3.95, -0.3, -0.22, { under: true });
  }
  /* the black piers, and the flat panel over the entrance that hides the narrow bay's second and third floors */
  PIERS.forEach((p, i) => { if (i === 3 || i === 4) return; const a0 = i === 0 ? 0 : p - (i === 7 ? 0.7 : HALF), a1 = i === 7 ? V : p + (i === 0 ? 0.7 : HALF);
    bar(FRONT, "black", a0, a1, 0, i % 7 ? 10.7 : 11.6, GLASS, i % 7 ? 0.06 : 0.16, { ends: true, over: true }); });
  const E0 = PIERS[3] - HALF, E1 = PIERS[4] + HALF;
  bar(FRONT, "black", E0, E1, 3.4, 14.4, -0.5, 0.18, ALL);
  for (const [p, q] of [[E0, E0 + 0.75], [E1 - 0.75, E1]]) bar(FRONT, "black", p, q, 0, 3.4, -2.2, 0.18, { ends: true });
  /* the recessed entrance: two pairs of glass doors in metal frames */
  quad("lobby", [0.4, 3.4, E0], [2.2, 3.4, E0], [2.2, 3.4, E1], [0.4, 3.4, E1], [0, -1, 0]); plate("stone", 0, 2.2, E0 + 0.75, E1 - 0.75, 0.06);
  panel(FRONT, "shop", E0 + 0.75, E1 - 0.75, 0.06, 3.4, -2.2);
  for (let i = 0; i <= 4; i++) { const a = E0 + 0.8 + i * (E1 - E0 - 1.6) / 4; bar(FRONT, "metal", a - 0.04, a + 0.04, 0.06, 3.4, -2.2, -2.1, { ends: true }); }
  bar(FRONT, "metal", E0 + 0.75, E1 - 0.75, 2.4, 2.5, -2.2, -2.12, { over: true, under: true });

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
  /* A small double-hung window in a party wall. */
  const sash = (s, [a0, a1, y0, y1]) => { const m = (y0 + y1) / 2, k = pane(); panel(s, k, a0, a1, y0, y1, -0.25);
    for (const [p, q] of [[a0, a0 + 0.07], [a1 - 0.07, a1]]) bar(s, "frame", p, q, y0, y1, -0.25, -0.18, { ends: true }); bar(s, "frame", a0, a1, m - 0.05, m + 0.05, -0.25, -0.19, { over: true, under: true });
    bar(s, "stone", a0 - 0.12, a1 + 0.12, y0 - 0.18, y0 - 0.02, 0, 0.08, ALL); };
  /*
   * The south wall, read from the 2016 photo: [metres from Wabash, the floors with a window, how far it sits above the usual
   * sill, half its width]. East of 25 m the theater covers the wall below about the sixth floor.
   */
  const COLUMNS = [[3.8, [6, 8, 9, 10], 0, 0.55], [5.4, [8, 10], -0.5, 0.45], [6.9, [6, 9, 10], 0.1, 0.42], [8.0, [9, 10], -0.5, 0.36], [10.1, [4, 5, 7, 8, 9, 10], 0, 0.5], [12.8, [5, 6, 7, 8, 9, 10], 0, 0.5],
    [15.9, [4, 5, 7, 8, 9, 10], 0, 0.5], [19.7, [5, 6, 7, 8, 9, 10], 0, 0.5], [23.1, [6, 7, 8, 9, 10], 0, 0.5], [25.4, [7, 8, 9], -0.4, 0.42], [28.8, [7, 8, 9, 10], 0, 0.5], [34.0, [7, 8, 9, 10], 0, 0.5], [38.2, [7, 8, 9, 10], 0, 0.5], [42.6, [7, 9, 10], 0, 0.5], [47.2, [7, 8, 9, 10], 0, 0.5]];
  const holesFor = (cols, keep) => cols.flatMap(([a, floors, dy, h]) => floors.filter((f) => keep(a, f)).map((f) => [a - h, a + h, sill(f) + 0.35 + dy, sill(f) + 2.3 + dy]));
  const south = [...holesFor(COLUMNS, () => true), [2.6, 4.0, 5.2, 7.3], [11.2, 13.4, 7.6, 9.2], [16.6, 18.4, 7.6, 9.2], [21.8, 23.0, 7.2, 9.0]];
  /* the north wall isn't in any photo found: the same rhythm, above the two-story neighbor */
  const north = holesFor(COLUMNS.map(([a, floors, dy, h], i) => [a, floors.filter((f) => (f + i) % 5), dy, h]), () => true);
  pierced(SOUTH, "brick", 0.4, W - 0.06, 0, SIDE_TOP, south, 0.25); south.forEach((h) => sash(SOUTH, h));
  pierced(NORTH, "brick", 0.4, W - 0.06, 0, SIDE_TOP, north, 0.25); north.forEach((h) => sash(NORTH, h));
  /* the terra cotta turns the corner; black stone below it */
  for (const s of [NORTH, SOUTH]) { bar(s, "cream", 0, 0.4, 11.6, TOP, -0.3, 0, {}); bar(s, "black", 0, 0.4, 0, 11.6, -0.3, 0.05, { ends: true, over: true }); }
  /* bricked-up openings in paler brick, and the brick strips that run up the wall */
  for (const [a, y, h] of [[7.4, 22.6, 2.9], [11.4, 19.4, 2.6], [14.3, 20.6, 2.4], [17.8, 19.2, 2.6], [21.4, 16.0, 2.3], [7.0, 15.4, 3.0], [13.0, 12.3, 2.6], [18.2, 12.2, 2.0], [22.2, 12.0, 2.6]]) bar(SOUTH, "patch", a - 0.6, a + 0.6, y, y + h, 0, 0.05, ALL);
  for (const [a, y0] of [[8.95, 11.8], [27.2, 20], [30.6, 20], [49.5, 20]]) bar(SOUTH, "strip", a - 0.17, a + 0.17, y0, SIDE_TOP - 0.1, 0, 0.14, ALL);
  /* tile coping along both party walls, and the parapets' inner faces */
  for (const v0 of [-0.02, V - 0.42]) box("coping", 0.55, W + 0.02, SIDE_TOP, SIDE_TOP + 0.14, v0, v0 + 0.44, { bottom: true });
  panel(alongU(0.4, 1), "white", 0.45, W - 0.4, DECK, SIDE_TOP, 0); panel(alongU(V - 0.4, -1), "white", 0.45, W - 0.4, DECK, SIDE_TOP, 0);
  /* the back: brick piers and wide windows, as the 1895 reports describe it ("front and rear ... glass and iron"); its look today is assumed */
  const backHoles = [];
  for (let b = 0; b < 7; b++) { const a0 = PIERS[b] + 0.55, a1 = PIERS[b + 1] - 0.55; if (b === 4 || b === 5) continue; for (let f = 1; f <= 10; f++) { const y = f > 2 ? sill(f) : f === 2 ? 6.4 : 1.4; backHoles.push([a0, a1, y + 0.1, y + 2.5, b !== 3]); } }
  pierced(BACK, "back", 0.06, V - 0.06, 0, SIDE_TOP, backHoles, 0.3);
  for (const [a0, a1, y0, y1, wide] of backHoles) window(BACK, a0, a1, y0, y1, wide, -0.3, -0.13);
  box("coping", W - 0.42, W + 0.02, SIDE_TOP, SIDE_TOP + 0.14, 0.44, V - 0.44, { bottom: true, skip: "ns" }); panel(alongV(W - 0.4, -1), "white", 0.4, V - 0.4, DECK, SIDE_TOP, 0);
  /* the tower on the alley: a plain shaft with a pale rim and small stair windows (assumed) */
  const T = alongV(TOWER.u1, 1), stairs = Array.from({ length: 9 }, (_, i) => [TOWER.v0 + 2, TOWER.v0 + 3, 5 + i * PITCH, 6.6 + i * PITCH]);
  pierced(T, "back", TOWER.v0, TOWER.v1, 0, TOWER.top, stairs, 0.2); for (const [a0, a1, y0, y1] of stairs) panel(T, pane(), a0, a1, y0, y1, -0.2);
  for (const v of [TOWER.v0, TOWER.v1]) quad("back", [W - 0.06, 0, v], [TOWER.u1, 0, v], [TOWER.u1, TOWER.top, v], [W - 0.06, TOWER.top, v], [0, 0, v === TOWER.v0 ? -1 : 1]);
  plate("roof", W + 0.02, TOWER.u1 - 0.3, TOWER.v0 + 0.3, TOWER.v1 - 0.3, TOWER.top - 0.35);
  for (const [u0, u1, v0, v1] of [[W + 0.04, TOWER.u1 + 0.05, TOWER.v0 - 0.05, TOWER.v0 + 0.3], [W + 0.04, TOWER.u1 + 0.05, TOWER.v1 - 0.3, TOWER.v1 + 0.05], [TOWER.u1 - 0.3, TOWER.u1 + 0.05, TOWER.v0 + 0.3, TOWER.v1 - 0.3]]) box("white", u0, u1, TOWER.top - 0.4, TOWER.top + 0.1, v0, v1);

  /* ---------- the roof, from Cook County's 2025 orthophoto ---------- */
  plate("roof", 0.45, W - 0.4, 0.4, V - 0.4, DECK);
  /*
   * A box given by its edges in the orthophoto's metres (x0, x1, z0, z1 from the center). The photo's roof sits 1.3 m east and
   * 1.0 m south of OpenStreetMap's outline, so that is taken off, and the middle is turned into plan coordinates.
   */
  const spot = (x, z) => { const a = x - 1.3 - NW[0], b = z - 1.0 - NW[1], c = Math.cos(TURN), s = Math.sin(TURN); return [a * c - b * s, a * s + b * c]; };
  const R = (m, x0, x1, z0, z1, h, opts, y = DECK) => { const [u, v] = spot((x0 + x1) / 2, (z0 + z1) / 2), a = (x1 - x0) / 2, b = (z1 - z0) / 2; box(m, u - a, u + a, y, y + h, v - b, v + b, opts); return [u, v]; };
  /* the house over the old light court, with its ribbed metal roof and two small bumps on the north side */
  R("siding", -6.0, 7.4, -7.6, 2.6, 2.9, { skip: "t" }); R("metalRoof", -6.2, 7.6, -7.8, 2.8, 0.2, { bottom: true }, DECK + 2.9);
  R("siding", -6.0, -0.4, -8.5, -7.62, 2.5, { top: "metalRoof" }); R("siding", 4.4, 7.2, -9.0, -7.62, 2.5, { top: "metalRoof" });
  R("dark", -0.3, 1.4, -8.6, -7.62, 1.3); R("dark", 5.4, 5.8, -0.9, -0.5, 0.4, {}, DECK + 3.1);
  /* the west bulkhead, where the 1906 map has the passenger elevators' house */
  R("white", -15.4, -8.8, -0.6, 3.4, 2.3, { top: "roof" }); R("white", -8.78, -6.02, -0.6, 3.0, 2.0, { top: "metalRoof" });
  /* the east elevator house in three parts */
  R("siding", 15.7, 21.4, -1.5, 4.0, 3.2, { top: "metalRoof" }); R("siding", 16.4, 20.6, -4.2, -1.52, 2.7, { top: "metalRoof" }); R("white", 16.6, 21.0, 4.02, 7.8, 2.8, { top: "roof" });
  R("dark", 17.0, 18.2, 0.4, 1.8, 0.5, {}, DECK + 3.2); for (let i = 0; i < 6; i++) R("rail", 18.8, 21.2, -1.1 + i * 0.8, -0.9 + i * 0.8, 0.12, {}, DECK + 3.2);
  /* the cooling tower on its steel frame, with one big fan, and the pipe to the bulkhead */
  R("rail", -15.5, -10.7, -11.7, -5.7, 0.25, {}, DECK + 0.5); for (const x of [-15.3, -10.9]) for (const z of [-11.5, -5.9]) R("rail", x - 0.12, x + 0.12, z - 0.12, z + 0.12, 0.48);
  const [cu, cv] = R("white", -14.9, -11.6, -11.2, -6.2, 2.5, {}, DECK + 0.75); drum("metal", cu, cv, 1.35, DECK + 3.25, DECK + 3.75, "dark", 20);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, p = (r, t) => [cu + r * Math.cos(a + t), DECK + 3.82, cv + r * Math.sin(a + t)]; quad("white", p(0.15, -0.5), p(1.2, -0.12), p(1.2, 0.12), p(0.15, 0.5), [0, 1, 0]); }
  drum("metal", cu, cv, 0.24, DECK + 3.76, DECK + 3.92, "metal", 10);
  for (const x of [-11.4, -10.95]) R("metal", x - 0.12, x + 0.12, -6.0, -0.7, 0.25, { bottom: true }, DECK + 0.9);
  /* the chimney at the north-east corner (on the 1906 map, 10 feet above the roof), the long unit beside it and its walkway */
  { const [u, v] = spot(18.9, -16.6); drum("stone", u, v, 1.15, DECK, DECK + 3.0, "coping", 24); drum("dark", u, v, 0.8, DECK + 3.0, DECK + 3.06, "dark", 20); }
  R("metal", 19.8, 24.4, -15.0, -13.4, 1.7, {}, DECK + 0.4); R("dark", 20.0, 24.2, -14.9, -13.5, 0.38, { skip: "t" }); R("rail", 19.7, 24.4, -13.2, -12.4, 0.12, { bottom: true }, DECK + 0.5);
  R("metal", 20.4, 22.8, -17.2, -15.8, 1.1); for (const x of [23.3, 24.0]) R("metal", x - 0.12, x + 0.12, -17.4, -15.1, 0.25, { bottom: true }, DECK + 0.8);
  /* smaller units, hatches and duct runs */
  R("metal", 7.7, 11.2, -1.4, 0.2, 1.1); R("white", -3.5, -2.2, -14.4, -13.3, 0.8, { top: "metal" });
  for (const [x0, x1, z0, z1, h] of [[-14.6, -13.5, 4.2, 5.7, 0.7], [-12.8, -11.7, 4.2, 5.6, 0.7], [-10.4, -8.6, 3.3, 5.2, 0.9], [-7.4, -6.0, 3.2, 4.4, 0.8], [20.2, 21.4, 7.95, 9.2, 0.6], [21.6, 26.0, -3.5, -2.4, 0.8]]) R("metal", x0, x1, z0, z1, h);
  for (const [x0, x1, z0, z1] of [[11.9, 16.2, -3.7, -3.2], [9.0, 12.6, 2.6, 3.0], [9.4, 13.2, 12.0, 12.4], [22.3, 25.0, 2.9, 3.3], [17.3, 17.8, -6.8, -4.4]]) R("metal", x0, x1, z0, z1, 0.4, { bottom: true }, DECK + 0.35);
  for (const [x, z, r, h] of [[-16.0, 6.8, 0.22, 0.9], [-15.9, 9.0, 0.45, 0.8], [13.0, 10.7, 0.5, 0.9], [24.2, 8.0, 0.4, 0.8], [22.7, 9.9, 0.35, 0.7], [25.4, -6.2, 0.4, 0.9], [22.2, -7.0, 0.3, 0.8], [25.6, 0.1, 0.6, 1.0], [12.4, -5.6, 0.3, 0.9], [8.2, 13.2, 0.45, 1.2], [24.8, -10.5, 0.3, 0.8]]) { const [u, v] = spot(x, z); drum("metal", u, v, r, DECK, DECK + h, "white", 12); }
  /* the three sedum beds in metal edging, added after 2022 */
  for (const [x0, x1, z0, z1] of [[-22.1, -18.7, 7.1, 18.0], [-16.8, -8.3, 11.7, 17.7], [-6.5, 2.0, 11.3, 17.4]]) { R("metal", x0, x1, z0, z1, 0.14); R("sedum", x0 + 0.12, x1 - 0.12, z0 + 0.12, z1 - 0.12, 0.06, {}, DECK + 0.14); }

  /* ---------- one mesh per material ---------- */
  const group = new THREE.Group(); group.name = "columbia-623-s-wabash"; let triangles = 0;
  for (const [name, bin] of Object.entries(bins)) { if (!bin.p.length) continue;
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(bin.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(bin.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(bin.t, 2));
    const mesh = new THREE.Mesh(g, mats[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); triangles += bin.p.length / 9; }
  group.userData.triangles = triangles;
  const C = COLUMBIA_623_S_WABASH_CENTRE; group.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - C[1]) * M_LAT);
  return group;
}
