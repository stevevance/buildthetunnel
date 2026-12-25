/*
 * Federal Reserve Bank of Chicago, 230 S LaSalle St, as it stands today. Public exterior only: the street walls and the roof.
 *
 * The 1922 bank (Graham, Anderson, Probst & White) fills the LaSalle St end of the block, 49.6 m on LaSalle St and 47.5 m on
 * Jackson Blvd and Quincy St. The additions fill the Wells St end: southwest by Naess & Murphy (1957 to 1960) and northwest by
 * Holabird & Root (1986 to 1989). All four sides are street fronts; no building shares a wall with it.
 *
 * Measured: the outline and center (OpenStreetMap way 64888136); the main roof at 70.8 m and every penthouse height (2022 LiDAR; the
 *   northwest corner has none, so it takes the same 70.8 m, matching the flat roof in the 2025 aerial); penthouses, units and
 *   walkways in plan (2025 aerial).
 * Scaled from photos with a camera fitted to the outline: window rows and bays, columns, entablature, belts, the top three floors.
 * Assumed: the Quincy St front past LaSalle St, the Wells St front north of Jackson Blvd, penthouse walls, doors, light aging.
 * Replaces OpenStreetMap way 64888136. The low structure beside it on Quincy St (way 1181800629) is not modeled or replaced.
 * Sources and licenses: federal-reserve-bank.md. 35,491 triangles, 22 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs along Jackson
 * Blvd and v along LaSalle St, turned TURN from true east and south.
 */
export const FEDERAL_RESERVE_BANK_CENTRE = [-87.63313, 41.87838];
export const FEDERAL_RESERVE_BANK_BBOX = [-87.633620, 41.878210, -87.632385, 41.878686];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.87838 * Math.PI / 180);
const TURN = 0.0146;                                               // the street grid's turn, radians
/* OpenStreetMap's outline, metres round the center. */
const OUTLINE = [[-38.76,17.67],[-4.16,17.22],[15.2,16.96],[56.82,16.42],[56.58,3.15],[56.48,-2.5],[56.36,-8.22],[56.26,-14.07],[56.17,-18.87],[55.91,-33.42],[53.89,-33.41],[50.76,-33.36],[30.45,-33],[23.72,-32.84],[-25.17,-31.92],[-39.2,-31.57],[-39.82,-31.69],[-39.15,-0.47]];
/* The four walls, and the line where the 1922 bank meets its additions, set back by STEP. */
const W = -39, E = 56.5, N = -32.4, S = 17.2, SEAM = 9.2, STEP = 0.15;
/* Rows: every floor from the fifth up is FLOOR apart. sill(0) is the fifth floor. */
const FLOOR = 4.37, sill = (i) => 18.4 + i * FLOOR, WIN_H = 2.7, ROOF = 70.8, TOP = 71.7;
/* Bays: 11 on LaSalle St round the portico's axis; 9 on the long fronts of the 1922 bank. */
const AXIS = -7.75, BAY = 4.27, MID = 33, LONG = 5.08;
/* The big order: windows between pilasters, then architrave, frieze, dentils and cornice. */
const CAP = 13.1, FRIEZE = 14, DENT = 15.2, CORN = 15.65, CTOP = 16.5;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function federalReserveBankBuildingFootprints(origin = FEDERAL_RESERVE_BANK_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = FEDERAL_RESERVE_BANK_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildFederalReserveBank({ THREE, origin = FEDERAL_RESERVE_BANK_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const rgb = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Courses of limestone in slightly different tones, with thin joints and faint streaks. */
  const masonry = (base, spread, cols, rows, joint) => canvas(512, 512, (g, w, h) => {
    for (let r = 0; r < rows; r++) for (let c = -1; c < cols; c++) {
      const x = (c + (r % 2) / 2) * w / cols, y = r * h / rows;
      g.fillStyle = rgb(base, (hash(((c + cols) % cols) * 7 + r * 31) - 0.5) * spread); g.fillRect(x, y, w / cols + 1, h / rows + 1);
      g.fillStyle = joint; g.fillRect(x, y, 2, h / rows); g.fillRect(x, y, w / cols, 2);
    }
    for (let i = 0; i < 500; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(80,66,48,0.06)" : "rgba(255,248,235,0.09)"; g.fillRect(hash(i + 0.3) * w, hash(i + 0.7) * h, 4, 3); }
    for (let i = 0; i < 20; i++) { g.fillStyle = "rgba(92,74,54,0.035)"; g.fillRect(hash(i + 40) * w, 0, 5 + hash(i + 90) * 16, h); }
  });
  const old = [205, 191, 172], pale = [207, 203, 194];
  /* Eight double-hung windows in a row: dark frame, a shade in the upper sash, a glint of sky. */
  const sashes = canvas(1024, 256, (g) => {
    const blind = [0.46, 0.46, 0.3, 0.46, 0.62, 0.46, 0.2, 0.46];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 50, 256);
      s.addColorStop(0, "#74899b"); s.addColorStop(0.5, i % 2 ? "#879eb0" : "#64778a"); s.addColorStop(1, "#46535e"); g.fillStyle = s; g.fillRect(x, 0, 128, 256);
      g.fillStyle = "#77736c"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.fillStyle = "#23262a"; g.fillRect(x, 0, 12, 256); g.fillRect(x + 116, 0, 12, 256); g.fillRect(x, 0, 128, 10); g.fillRect(x, 242, 128, 14); g.fillRect(x, 122, 128, 11);
    }
  });
  /* The additions' windows: a dark metal head over one tall pane with an off-center bar. */
  const modern = canvas(1024, 256, (g) => {
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 60, x + 60, 256);
      s.addColorStop(0, i % 3 ? "#65737c" : "#7b8a93"); s.addColorStop(1, "#343d43"); g.fillStyle = s; g.fillRect(x, 0, 128, 256);
      g.fillStyle = "#4b4e52"; g.fillRect(x, 0, 128, 62); g.fillStyle = "#2a2c2f"; g.fillRect(x, 60, 128, 7); g.fillRect(x, 0, 6, 256); g.fillRect(x + 122, 0, 6, 256); g.fillRect(x + 34, 62, 6, 194); g.fillRect(x, 250, 128, 6);
    }
  });
  /* The big windows between the pilasters: two casements of small panes in dark metal. */
  const steel = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, "#56616b"); s.addColorStop(0.5, "#323a41"); s.addColorStop(1, "#22282d"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { g.fillStyle = "rgba(176,190,200," + (hash(r * 7 + c * 3) * 0.2).toFixed(2) + ")"; g.fillRect(c * 43, r * 64, 43, 64); }
    g.fillStyle = "#3d4147"; for (let c = 1; c < 6; c++) g.fillRect(c * 42.7 - 2, 0, 4, h); for (let r = 1; r < 4; r++) g.fillRect(0, r * 64 - 2, w, r === 2 ? 8 : 4);
    g.fillStyle = "#2f3237"; g.fillRect(0, 0, 12, h); g.fillRect(w - 12, 0, 12, h); g.fillRect(w / 2 - 9, 0, 18, h); g.fillRect(0, 0, w, 10); g.fillRect(0, h - 10, w, 10);
  });
  /* Dark metal panels between the big windows. */
  const spandrel = canvas(256, 128, (g, w, h) => {
    g.fillStyle = "#484b51"; g.fillRect(0, 0, w, h); g.strokeStyle = "#5e6268"; g.lineWidth = 5; g.strokeRect(26, 34, w - 52, 60); g.fillStyle = "#34373c"; g.fillRect(0, 10, w, 6); g.fillRect(0, h - 14, w, 6);
  });
  /* A shallow carved band: upright tongues and plain rosettes in panels. */
  const carved = canvas(512, 128, (g, w, h) => {
    g.fillStyle = "#bfb09a"; g.fillRect(0, 0, w, h);
    for (const [d, col] of [[3, "rgba(84,68,48,0.6)"], [0, "rgba(232,220,200,0.95)"]]) {
      g.strokeStyle = col; g.lineWidth = 5;
      for (let i = 0; i < 4; i++) { const x = i * 128; g.beginPath(); g.arc(x + 32, 64 + d, 17, 0, 7); g.stroke(); for (const o of [68, 82, 96, 110]) { g.beginPath(); g.moveTo(x + o, 40 + d); g.lineTo(x + o, 92 + d); g.stroke(); } g.strokeRect(x + 6, 26 + d, 52, 78); }
      g.fillStyle = col; g.fillRect(0, 8 + d, w, 6); g.fillRect(0, 114 + d, w, 6);
    }
  });
  /* Column flutes: 24 round a shaft, so 6 a tile and 4 tiles round. */
  const flutes = canvas(384, 64, (g, w, h) => {
    for (let i = 0; i < 6; i++) { const s = g.createLinearGradient(i * 64, 0, i * 64 + 64, 0); s.addColorStop(0, "#d8c9b3"); s.addColorStop(0.18, "#d2c2ab"); s.addColorStop(0.24, "#83735e"); s.addColorStop(0.55, "#b09f88"); s.addColorStop(0.84, "#cdbda6"); s.addColorStop(1, "#d8c9b3"); g.fillStyle = s; g.fillRect(i * 64, 0, 64, h); }
  });
  /* The white roof membrane, with seams and faint water marks. */
  const membrane = canvas(512, 512, (g, w) => {
    g.fillStyle = "#e6e4dc"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 70; i++) { const r = 10 + hash(i + 7) * 40; g.fillStyle = hash(i) > 0.4 ? "rgba(120,112,96,0.045)" : "rgba(255,255,252,0.2)"; g.beginPath(); g.ellipse(60 + hash(i + 70) * (w - 120), 60 + hash(i + 170) * (w - 120), r * 1.4, r, 0, 0, 7); g.fill(); }
    g.fillStyle = "rgba(130,126,114,0.3)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 128, w, 2);
  });
  /* Upright louvers in shadow, and a cooling fan seen from above. */
  const louver = canvas(128, 64, (g, w, h) => { g.fillStyle = "#a9a89c"; g.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { g.fillStyle = "#77776d"; g.fillRect(0, i * 8, w, 4); } });
  const fan = canvas(256, 256, (g, w) => {
    g.fillStyle = "#24261f"; g.fillRect(0, 0, w, w); g.translate(128, 128);
    for (let i = 0; i < 10; i++) { g.rotate(Math.PI / 5); g.fillStyle = "#8d9082"; g.beginPath(); g.moveTo(14, -6); g.lineTo(120, -20); g.lineTo(120, 12); g.lineTo(14, 6); g.fill(); }
    g.fillStyle = "#b5b7a8"; g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill();
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(masonry(old, 11, 5, 5, "rgba(118,100,78,0.26)"), 0xffffff, 0.9), pale: mat(masonry(pale, 9, 5, 5, "rgba(112,106,94,0.3)"), 0xffffff, 0.9),
    trim: mat(null, 0xd0c2ae, 0.9), trimPale: mat(null, 0xcfcbc2, 0.9), carved: mat(carved, 0xffffff, 0.92), flutes: mat(flutes, 0xffffff, 0.9), leaf: mat(null, 0xc2b299, 0.92), shade: mat(null, 0x8f806b, 0.95),
    sash: mat(sashes, 0xffffff, 0.5, 0.05), modern: mat(modern, 0xffffff, 0.5, 0.05), steel: mat(steel, 0xffffff, 0.5, 0.05), spandrel: mat(spandrel, 0xffffff, 0.75, 0.1), attic: mat(null, 0x7d7568, 0.85),
    roof: mat(membrane, 0xffffff, 0.95), pad: mat(null, 0x93947f, 0.95), panel: mat(masonry([211, 206, 194], 7, 4, 3, "rgba(120,114,100,0.35)"), 0xffffff, 0.9), coping: mat(null, 0xdedbd2, 0.85), louver: mat(louver, 0xffffff, 0.85), fan: mat(fan, 0xffffff, 0.8), unit: mat(null, 0xa9b6bd, 0.7, 0.1), dark: mat(null, 0x4a4b45, 0.85), brass: mat(null, 0x9a7a3c, 0.6, 0.2),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { stone: [6, FLOOR], pale: [6, FLOOR], carved: [4, 1], spandrel: [2.6, 1.1], roof: [16, 16], louver: [2, 2.4], panel: [6, 4.5], steel: [2.6, 2.9], flutes: [1, 4] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  const bin = (m) => heap[m] ??= { pos: [], nor: [], uv: [] };
  /* One flat convex face, corners counterclockwise from outside; uv has a pair for each corner. */
  const face = (m, pts, uv) => {
    const n = [0, 0, 0], h = bin(m);
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(...n) || 1, k = n.map((v) => v / l);
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { h.pos.push(...pts[j]); h.nor.push(...k); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /*
   * A wall's own frame, for a wall that faces n, s, e or w: plane is its u or v, lo and hi its ends along the other axis.
   * at(s, y, d): s metres from the left as seen from outside, y up, d metres out. pos(c) turns a u or v into s.
   */
  const side = (dir, plane, lo, hi) => {
    const [x, z, dx, dz] = { n: [hi, plane, -1, 0], s: [lo, plane, 1, 0], w: [plane, lo, 0, 1], e: [plane, hi, 0, -1] }[dir];
    return { L: hi - lo, at: (s, y, d = 0) => [x + dx * s - dz * d, y, z + dz * s + dx * d], pos: (c) => (dir === "n" || dir === "e" ? hi - c : c - lo) };
  };
  /* Texture coordinates by distance, with stone courses lined up to the window rows. */
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1], o = 0; return [[s0 / w, (y0 - o) / h], [s1 / w, (y0 - o) / h], [s1 / w, (y1 - o) / h], [s0 / w, (y1 - o) / h]]; };
  /* A flat rectangle on a wall, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? span(m, s0, s1, y0, y1)); };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) rect(F, m, s0, s1, y0, y1, d1);
    if (faces.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], span(m, d0, d1, y0, y1));
    if (faces.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], span(m, d0, d1, y0, y1));
    if (faces.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)], span(m, s0, s1, d0, d1));
    if (faces.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)], span(m, s0, s1, d0, d1));
  };
  /* A convex shape on a wall, standing out from d0 to d1. pts are [s, y], counterclockwise. */
  const plate = (F, m, pts, d0, d1) => {
    const [w, h] = TILE[m] ?? [1, 1];
    face(m, pts.map(([s, y]) => F.at(s, y, d1)), pts.map(([s, y]) => [s / w, y / h]));
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; face(m, [F.at(...a, d1), F.at(...a, d0), F.at(...b, d0), F.at(...b, d1)], [[0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1]]); });
  };
  const round = (s, y, r, n = 28, sy = 1) => Array.from({ length: n }, (_, i) => [s + Math.cos(i * 2 * Math.PI / n) * r, y + Math.sin(i * 2 * Math.PI / n) * r * sy]);
  /* A level rectangle facing up, or down. */
  const flat = (m, u0, u1, v0, v1, y, down = false, uv) => down
    ? face(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]], span(m, u0, u1, v0, v1))
    : face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], uv ?? span(m, u0, u1, -v1, -v0));
  /* A free-standing box with its own top; no bottom face. */
  const block = (m, u0, u1, y0, y1, v0, v1, top = m) => {
    rect(side("n", v0, u0, u1), m, 0, u1 - u0, y0, y1); rect(side("s", v1, u0, u1), m, 0, u1 - u0, y0, y1);
    rect(side("w", u0, v0, v1), m, 0, v1 - v0, y0, y1); rect(side("e", u1, v0, v1), m, 0, v1 - v0, y0, y1); flat(top, u0, u1, v0, v1, y1);
  };
  /* A flat wall from s0 to s1 and y0 to y1, cut round every opening {s0, s1, y0, y1}. */
  const wall = (F, m, s0, s1, y0, y1, holes = []) => {
    const hs = holes.filter((q) => q.s1 > s0 && q.s0 < s1 && q.y1 > y0 && q.y0 < y1);
    const ys = [...new Set([y0, y1, ...hs.flatMap((q) => [q.y0, q.y1])].map((v) => Math.min(y1, Math.max(y0, v))))].sort((a, b) => a - b);
    for (let i = 0; i + 1 < ys.length; i++) {
      const [c, e] = [ys[i], ys[i + 1]]; let s = s0;
      for (const q of hs.filter((v) => v.y0 <= c + 1e-6 && v.y1 >= e - 1e-6).sort((a, b) => a.s0 - b.s0)) { rect(F, m, s, q.s0, c, e); s = Math.max(s, q.s1); }
      rect(F, m, s, s1, c, e);
    }
  };
  /* The sides, head and foot of an opening, back metres deep. */
  const jambs = (F, m, q, back) => {
    const p = F.at, { s0, s1, y0, y1 } = q, r = -back;
    face(m, [p(s0, y0, 0), p(s0, y0, r), p(s0, y1, r), p(s0, y1, 0)], span(m, 0, back, y0, y1)); face(m, [p(s1, y0, r), p(s1, y0, 0), p(s1, y1, 0), p(s1, y1, r)], span(m, 0, back, y0, y1));
    face(m, [p(s0, y0, 0), p(s1, y0, 0), p(s1, y0, r), p(s0, y0, r)], span(m, s0, s1, 0, back)); face(m, [p(s0, y1, r), p(s1, y1, r), p(s1, y1, 0), p(s0, y1, 0)], span(m, s0, s1, 0, back));
  };
  let serial = 0;
  /* Texture coordinates of one of the eight painted windows. */
  const pane = () => { const i = Math.floor(hash(serial++) * 8) / 8; return [[i, 0], [i + 0.125, 0], [i + 0.125, 1], [i, 1]]; };
  /* Punched windows whose openings are already cut, each with a sill. */
  const windows = (F, m, hs, glass, back = 0.32) => { for (const q of hs) { jambs(F, m, q, back); rect(F, glass, q.s0, q.s1, q.y0, q.y1, -back, pane()); box(F, m === "pale" ? "trimPale" : "trim", q.s0 - 0.08, q.s1 + 0.08, q.y0 - 0.16, q.y0, 0, 0.08, "ftb"); } };
  const opening = (s, w, y0, y1) => ({ s0: s - w / 2, s1: s + w / 2, y0, y1 });
  /* A parapet's inner face and its top, on the roof side of a wall. */
  const parapet = (dir, plane, lo, hi, y, top, m, th = 0.45) => { const F = side(dir, plane, lo, hi); box(F, m, 0, F.L, y, top, -th, 0, "t"); face(m, [F.at(F.L, y, -th), F.at(0, y, -th), F.at(0, top, -th), F.at(F.L, top, -th)], span(m, 0, F.L, y, top)); };
  /* A band round a corner: it runs past the wall's ends by lead and tail, so bands on two walls meet without overlapping. */
  const band = (F, m, y0, y1, d, lead = 0, tail = 0, s0 = 0, s1 = F.L) => box(F, m, s0 - lead, s1 + tail, y0, y1, 0, d);
  /* A round shape turned from a profile of [radius, height], centered at (u, v). wrap is how many texture tiles go round. */
  const turned = (m, u, v, profile, n = 16, wrap = 1) => {
    for (let j = 0; j + 1 < profile.length; j++) {
      const [r0, y0] = profile[j], [r1, y1] = profile[j + 1];
      for (let i = 0; i < n; i++) {
        const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, p = (t, r, y) => [u + Math.sin(t) * r, y, v + Math.cos(t) * r];
        face(m, [p(a, r0, y0), p(b, r0, y0), p(b, r1, y1), p(a, r1, y1)], [[i / n * wrap, y0 / 4], [(i + 1) / n * wrap, y0 / 4], [(i + 1) / n * wrap, y1 / 4], [i / n * wrap, y1 / 4]]);
      }
    }
  };
  /* A Corinthian column: base, fluted shaft, two rows of leaves, corner scrolls and a square top. */
  const column = (u, v, y0) => {
    block("trim", u - 0.93, u + 0.93, y0, y0 + 0.25, v - 0.93, v + 0.93);
    turned("trim", u, v, [[0.93, y0 + 0.25], [0.93, y0 + 0.42], [0.8, y0 + 0.5], [0.86, y0 + 0.62], [0.75, y0 + 0.72]]);
    turned("flutes", u, v, [[0.75, y0 + 0.72], [0.74, 5], [0.64, 11.65]], 24, 4);
    turned("leaf", u, v, [[0.7, 11.65], [0.7, 11.75], [0.61, 11.78], [0.64, 12.4], [0.8, 12.86]]);
    for (const [y, h, r, o] of [[11.78, 0.42, 0.65, 0], [12.1, 0.46, 0.67, 0.5]]) for (let i = 0; i < 8; i++) {
      const a = (i + o) * Math.PI / 4, p = (t, rr, yy) => [u + Math.sin(a + t) * rr, yy, v + Math.cos(a + t) * rr];
      face("trim", [p(-0.3, r, y), p(0.3, r, y), p(0.24, r + 0.07, y + h * 0.7), p(-0.24, r + 0.07, y + h * 0.7)]); face("trim", [p(-0.24, r + 0.07, y + h * 0.7), p(0.24, r + 0.07, y + h * 0.7), p(0.12, r + 0.22, y + h), p(-0.12, r + 0.22, y + h)]);
      face("shade", [p(-0.12, r + 0.19, y + h - 0.02), p(0.12, r + 0.19, y + h - 0.02), p(0.24, r + 0.04, y + h * 0.7 - 0.02), p(-0.24, r + 0.04, y + h * 0.7 - 0.02)]);
    }
    for (const a of [-1, 1]) for (const b of [-1, 1]) block("trim", u + a * 0.76 - 0.17, u + a * 0.76 + 0.17, 12.46, 12.87, v + b * 0.76 - 0.17, v + b * 0.76 + 0.17);
    const [a, b, c, d] = [u - 0.96, u + 0.96, v - 0.96, v + 0.96]; block("trim", a, b, 12.87, CAP, c, d); flat("trim", a, b, c, d, 12.87, true);
  };
  /* Dentils in a row on a wall. */
  const dentils = (F, s0, s1, d) => { const n = Math.round((s1 - s0) / 0.5), p = (s1 - s0) / n; for (let i = 0; i < n; i++) box(F, "trim", s0 + p * (i + 0.22), s0 + p * (i + 0.78), DENT, DENT + 0.36, d, d + 0.2, "flrb"); };
  /* The big entablature along a wall: architrave, frieze molding, dentils, cornice, and the sloping course above. at is its distance from the wall. */
  const entablature = (F, s0, s1, lead, tail) => {
    const run = (m, y0, y1, d) => box(F, m, s0 - lead * d, s1 + tail * d, y0, y1, 0, d);
    run("trim", CAP, CAP + 0.42, 0.14); run("trim", CAP + 0.42, FRIEZE - 0.14, 0.2); run("trim", FRIEZE - 0.14, FRIEZE + 0.1, 0.34); run("trim", DENT - 0.12, DENT + 0.4, 0.3);
    run("trim", DENT + 0.4, CORN + 0.12, 0.62); run("trim", CORN + 0.12, CTOP - 0.18, 0.85); run("trim", CTOP - 0.18, CTOP, 0.98); run("trim", CTOP, CTOP + 0.55, 0.42); run("trim", CTOP + 0.55, 17.75, 0.2);
    dentils(F, s0 - lead * 0.3, s1 + tail * 0.3, 0.3);
  };

  /* ---------- the 1922 bank ---------- */
  /*
   * One street wall. bays: s of each bay; pairs: which upper bays have two windows (the rest have one); wide: bays with a big window in the base;
   * blind: bays with no fifth-floor window; gap: openings cut in the base; lead and tail: whether the bands turn that corner.
   */
  const bankWall = (dir, plane, lo, hi, pitch, bays, { single = [], wide = bays, slim = [], blind = [], gap = [], lead = 1, tail = 1, cut = null } = {}) => {
    const F = side(dir, plane, lo, hi), half = pitch * 0.21, holes = [], big = [], attic = [];
    const cols = bays.flatMap((s) => single.includes(s) ? [[s, s]] : [[s - half, s], [s + half, s]]);
    for (let i = 0; i <= 8; i++) for (const [c, b] of cols) if (i || !blind.includes(b)) holes.push(opening(c, 1.25, sill(i), sill(i) + WIN_H));
    for (const s of wide) big.push([s, slim.includes(s) ? 1.35 : 2.6]);
    const lows = big.flatMap(([s, w]) => [opening(s, w * 0.86, 1.4, 3.8), opening(s, w, 5.3, 12.2)]);
    for (const s of bays) attic.push(opening(s, pitch * 0.6, 58.5, 64.5), opening(s, pitch * 0.6, 65.9, 68.3));
    wall(F, "stone", 0, F.L, 0, TOP, [...holes, ...lows, ...attic, ...gap]); windows(F, "stone", holes, "sash");
    /* Base: ground-floor windows, a carved band, and two tiers of big windows with a dark panel between. */
    lows.forEach((q, i) => { jambs(F, "stone", q, 0.45); if (i % 2) { rect(F, "steel", q.s0, q.s1, 5.3, 8.5, -0.45, [[0, 0], [1, 0], [1, 1], [0, 1]]); rect(F, "steel", q.s0, q.s1, 9.6, 12.2, -0.45, [[0, 0], [1, 0], [1, 1], [0, 1]]); box(F, "spandrel", q.s0, q.s1, 8.5, 9.6, -0.45, -0.32, "ftb"); } else { rect(F, "steel", q.s0, q.s1, q.y0, q.y1, -0.45, [[0, 0], [1, 0], [1, 1], [0, 1]]); box(F, "dark", q.s0 + 0.1, q.s1 - 0.1, 2.5, 2.6, -0.45, -0.35, "ftb"); } });
    for (const [s, w] of big) { box(F, "carved", s - w / 2, s + w / 2, 4.2, 5.1, 0, 0.09); box(F, "trim", s - w / 2 - 0.1, s + w / 2 + 0.1, 5.1, 5.3, 0, 0.16); }
    /* Pilasters: between the big windows, each with a small molded cap. */
    const at = [...new Set(wide.flatMap((s) => [s - pitch / 2, s + pitch / 2]).map((s) => s.toFixed(3)))].map(Number).filter((s) => !gap.some((q) => s > q.s0 - 0.4 && s < q.s1 + 0.4) && !(cut && s > cut[0] - 0.5 && s < cut[1] + 0.5));
    for (const s of at) { const a = Math.max(0.05, s - (pitch - 2.6) / 2 + 0.12), b = Math.min(F.L - 0.05, s + (pitch - 2.6) / 2 - 0.12); box(F, "stone", a, b, 0.9, CAP - 0.6, 0, 0.13); box(F, "trim", a - 0.05, b + 0.05, CAP - 0.6, CAP - 0.02, 0, 0.19); }
    const parts = cut ? [[0, cut[0]], [cut[1], F.L]] : gap.length ? [[0, gap[0].s0], [gap[0].s1, F.L]] : [[0, F.L]];
    parts.forEach(([a, b], i) => box(F, "trim", a - (i ? 0 : lead * 0.22), b + (i === parts.length - 1 ? tail * 0.22 : 0), 0, 0.9, 0, 0.22));
    if (cut) { entablature(F, 0, cut[0], lead, 0); entablature(F, cut[1], F.L, 0, tail); } else entablature(F, 0, F.L, lead, tail);
    /* Fifth floor: flat pilasters between the pairs, a molded belt with a carved line under it. */
    for (let i = 0; i <= bays.length; i++) { const s = i < bays.length ? bays[i] - pitch / 2 : bays[i - 1] + pitch / 2; if (s > 0.7 && s < F.L - 0.7 && !(blind.includes(bays[i]) && blind.includes(bays[i - 1]))) { box(F, "stone", s - 0.42, s + 0.42, 17.75, 21.3, 0, 0.09, "flr"); box(F, "trim", s - 0.48, s + 0.48, 21.3, 21.62, 0, 0.14); } }
    const run = (m, y0, y1, d) => box(F, m, -lead * d, F.L + tail * d, y0, y1, 0, d);
    run("trim", 21.62, 21.78, 0.1); run("trim", 22.15, 22.45, 0.2); run("trim", 22.45, 22.68, 0.36);
    run("trim", 56.75, 56.95, 0.12); run("trim", 57.35, 57.6, 0.22); run("trim", 57.6, 57.9, 0.4);
    /* Top three floors: wide windows, the lower two joined by a dull panel, between piers that rise above the parapet. */
    attic.forEach((q, i) => { jambs(F, "stone", q, 0.4); const w3 = (y0, y1) => { rect(F, "sash", q.s0, q.s0 + (q.s1 - q.s0) / 2, y0, y1, -0.4, pane()); rect(F, "sash", q.s0 + (q.s1 - q.s0) / 2, q.s1, y0, y1, -0.4, pane()); }; if (i % 2) w3(q.y0, q.y1); else { w3(58.5, 60.7); w3(62.3, 64.5); box(F, "attic", q.s0, q.s1, 60.7, 62.3, -0.4, -0.22, "ftb"); } });
    for (let i = 0; i <= bays.length; i++) { const s = i < bays.length ? bays[i] - pitch / 2 : bays[i - 1] + pitch / 2, w = pitch * 0.17, a = Math.max(0.05, s - w), b = Math.min(F.L - 0.05, s + w); box(F, "stone", a, b, 57.9, 71.98, 0, 0.16); box(F, "stone", a, b, TOP, 71.98, -0.44, 0, "lrt"); face("stone", [F.at(b, TOP, -0.44), F.at(a, TOP, -0.44), F.at(a, 71.98, -0.44), F.at(b, 71.98, -0.44)], span("stone", a, b, TOP, 71.98)); }
    return F;
  };
  const ks = (n) => Array.from({ length: 2 * n + 1 }, (_, i) => i - n);

  /* LaSalle St: the portico covers the middle five of 11 bays. */
  const LP = 11.35, lasalle = ks(5).map((k) => (S - AXIS) + k * BAY), mid = S - AXIS;
  const FE = bankWall("e", E, N, S, BAY, lasalle, { wide: lasalle, blind: lasalle.slice(3, 8), cut: [mid - LP, mid + LP] });
  /* The portico: a low step, six columns, an entablature, then the pediment. Its front is DEEP metres out. */
  {
    const DEEP = 3, a = mid - LP, b = mid + LP, F = side("e", E + DEEP, N, S);
    box(FE, "trim", a - 0.35, b + 0.35, 0, 0.3, 0, DEEP + 0.5, "flrt");
    for (let i = 0; i < 6; i++) column(E + DEEP - 0.62, AXIS + (i - 2.5) * BAY, 0.3);
    /* Three-sided bands: the front, and both returns to the wall. */
    const ring = (m, y0, y1, d) => box(FE, m, a - d, b + d, y0, y1, 0, DEEP + d);
    ring("stone", CAP, DENT - 0.12, 0); ring("trim", CAP + 0.42, FRIEZE - 0.14, 0.07); ring("trim", FRIEZE - 0.14, FRIEZE + 0.1, 0.2); ring("trim", DENT - 0.12, DENT + 0.4, 0.18); ring("trim", DENT + 0.4, CORN + 0.12, 0.5); ring("trim", CORN + 0.12, CTOP - 0.18, 0.72); ring("trim", CTOP - 0.18, CTOP, 0.86);
    dentils(F, a - 0.18, b + 0.18, 0.18); dentils(side("s", S - a, E, E + DEEP), 0.45, DEEP, 0.18); dentils(side("n", S - b, E, E + DEEP), 0, DEEP - 0.45, 0.18);
    /* Pediment: a set-back triangle, and two sloping cornices whose tops are its roof. */
    const lo = a - 0.86, hi = b + 0.86, APEX = 19.9, rise = APEX - CTOP - 0.35, run = mid - lo, on = (s) => CTOP + 0.35 + rise * (1 - Math.abs(s - mid) / run);
    plate(FE, "stone", [[lo + 0.5, CTOP], [hi - 0.5, CTOP], [mid, APEX - 0.25]], 0.5, DEEP + 0.02);
    for (const [p, q] of [[lo, mid], [mid, hi]]) {
      plate(FE, "trim", [[p, Math.max(CTOP + 0.002, on(p) - 0.42)], [q, Math.max(CTOP + 0.002, on(q) - 0.42)], [q, on(q)], [p, on(p)]], 0, DEEP + 0.88);
      plate(FE, "trim", [[p + (p === lo ? 1.6 : 0), on(p + (p === lo ? 1.6 : 0)) - 0.7], [q - (q === hi ? 1.6 : 0), on(q - (q === hi ? 1.6 : 0)) - 0.7], [q - (q === hi ? 1.6 : 0), on(q - (q === hi ? 1.6 : 0)) - 0.4], [p + (p === lo ? 1.6 : 0), on(p + (p === lo ? 1.6 : 0)) - 0.4]], 1, DEEP + 0.4);
      for (let i = 0; i < 20; i++) { const s = p + (p === lo ? 2.4 : 0.25) + i * 0.505; plate(FE, "trim", [[s, on(s) - 0.9], [s + 0.28, on(s + 0.28) - 0.9], [s + 0.28, on(s + 0.28) - 0.66], [s, on(s) - 0.66]], DEEP, DEEP + 0.3); }
    }
    /* A plain round medallion: rings only. */
    plate(FE, "trim", round(mid, 17.95, 0.92, 24), DEEP, DEEP + 0.14); plate(FE, "shade", round(mid, 17.95, 0.74, 24), DEEP, DEEP + 0.2); plate(FE, "trim", round(mid, 17.95, 0.62, 24), DEEP, DEEP + 0.26);
    /* Shell-shaped ornaments on the pediment's peak and ends: a block, a fan of lobes, two scrolls. */
    for (const [s, y] of [[lo + 0.95, on(lo + 0.95) - 0.3], [mid, APEX - 0.15], [hi - 0.95, on(hi - 0.95) - 0.3]]) {
      const d = DEEP + 0.1; box(FE, "trim", s - 0.75, s + 0.75, y, y + 0.55, d - 0.5, d + 0.4);
      plate(FE, "leaf", [[s - 0.45, y + 0.5], [s + 0.45, y + 0.5], [s + 0.92, y + 0.95], [s + 0.82, y + 1.45], [s + 0.48, y + 1.85], [s, y + 2], [s - 0.48, y + 1.85], [s - 0.82, y + 1.45], [s - 0.92, y + 0.95]], d - 0.2, d + 0.1);
      for (let i = -3; i <= 3; i++) { const t = i * 0.36, x = Math.sin(t), c = Math.cos(t), p = (r, w) => [s + x * r + c * w, y + 0.62 + c * r - x * w]; plate(FE, "trim", [p(0.1, 0.04), p(0.1, -0.04), p(1.12, -0.17), p(1.42, 0), p(1.12, 0.17)].reverse(), d + 0.1, d + 0.2); }
      for (const k of [-1, 1]) plate(FE, "trim", round(s + k * 0.62, y + 0.76, 0.24, 10), d - 0.15, d + 0.24);
    }
    /* The blank wall above the pediment has one large panel, outlined. */
    for (const [s0, s1, y0, y1] of [[a + 0.4, b - 0.4, 21.05, 21.2], [a + 0.4, a + 0.55, 17.9, 21.05], [b - 0.55, b - 0.4, 17.9, 21.05]]) box(FE, "trim", s0, s1, y0, y1, 0, 0.07);
    /* Two angled flagpoles, without flags. */
    for (const s of [mid - LP - 1.35, mid + LP + 1.35]) {
      const p = (t, o, h) => FE.at(s + o, 4.6 + t * 6 + h, 0.1 + t * 4.2), r = 0.07;
      box(FE, "brass", s - 0.2, s + 0.2, 4.1, 5, 0.12, 0.3);
      face("brass", [p(0, -r, r), p(0, r, r), p(1, r, r), p(1, -r, r)].reverse()); face("brass", [p(0, -r, -r), p(0, r, -r), p(1, r, -r), p(1, -r, -r)]);
      face("brass", [p(0, r, -r), p(0, r, r), p(1, r, r), p(1, r, -r)].reverse()); face("brass", [p(0, -r, -r), p(0, -r, r), p(1, -r, r), p(1, -r, -r)]);
      face("brass", [p(1, -r, -r), p(1, r, -r), p(1, r, r), p(1, -r, r)]);
    }
  }

  /* Jackson Blvd: six columns standing in a deep recess, one narrow window at each end. */
  const jackson = ks(4).map((k) => MID - SEAM + k * LONG), J0 = MID - SEAM - 3 * LONG - 2.1, J1 = MID - SEAM + 3 * LONG + 2.1, IN = 2.3;
  const ends = [jackson[0], jackson[8]];
  const recess = { s0: J0, s1: J1, y0: 0.5, y1: CAP };
  const FS = bankWall("s", S, SEAM, E, LONG, jackson, { single: ends, wide: ends, slim: ends, gap: [recess], lead: 1, tail: 0 });
  {
    jambs(FS, "stone", recess, IN); const B = side("s", S - IN, SEAM, E), ws = jackson.slice(1, 8).flatMap((s) => [opening(s, 2, 1.4, 3.8), opening(s, 2.2, 5.3, 12.2)]);
    wall(B, "stone", J0, J1, 0.5, CAP, ws); for (const q of ws) { jambs(B, "stone", q, 0.35); rect(B, "steel", q.s0, q.s1, q.y0, q.y1, -0.35, [[0, 0], [1, 0], [1, q.y1 > 5 ? 2 : 1], [0, q.y1 > 5 ? 2 : 1]]); if (q.y1 > 5) { box(B, "spandrel", q.s0, q.s1, 8.5, 9.6, -0.35, -0.22, "ftb"); box(B, "carved", q.s0, q.s1, 4.2, 5.1, 0, 0.09); } }
    for (let i = 0; i < 6; i++) column(MID + (i - 2.5) * LONG, S - 0.95, 0.5);
    /* Hoods over the two end doors. */
    for (const s of ends) { box(FS, "trim", s - 1.15, s + 1.15, 3.9, 4.15, 0, 0.35); }
  }
  /* Quincy St: nine bays of paired windows over big windows and pilasters. */
  bankWall("n", N, SEAM, E, LONG, ks(4).map((k) => E - MID + k * LONG), { lead: 0, tail: 1 });

  /* ---------- the additions: southwest 1957-1960, northwest 1986-1989 ---------- */
  /* One wall: tall strips of glass at the foot, a row of small windows, a triple molding, then plain windows floor by floor. */
  const plainWall = (dir, plane, lo, hi, cols, w, lead, tail) => {
    const F = side(dir, plane, lo, hi), up = [], small = [], tall = [];
    for (const s of cols) { for (let i = 0; i < 12; i++) up.push(opening(s, w, sill(i), sill(i) + 2.8)); small.push(opening(s, w * 0.9, 14.1, 15.8)); tall.push(opening(s, w, 1.2, 12.9)); }
    wall(F, "pale", 0, F.L, 0, TOP, [...up, ...small, ...tall]); windows(F, "pale", up, "modern", 0.28); windows(F, "pale", small, "sash", 0.28);
    for (const q of tall) { jambs(F, "pale", q, 0.5); for (const [y0, y1] of [[1.2, 4.1], [5.2, 8.4], [9.5, 12.9]]) rect(F, "steel", q.s0, q.s1, y0, y1, -0.5, [[0, 0], [0.5, 0], [0.5, 1], [0, 1]]); for (const [y0, y1] of [[4.1, 5.2], [8.4, 9.5]]) box(F, "spandrel", q.s0, q.s1, y0, y1, -0.5, -0.36, "ftb"); }
    const run = (y0, y1, d) => box(F, "trimPale", -lead * d, F.L + tail * d, y0, y1, 0, d);
    run(13.35, 13.6, 0.1); run(16.25, 16.35, 0.06); run(16.95, 17.15, 0.1); run(17.3, 17.5, 0.16); run(17.65, 17.85, 0.22); run(71.35, TOP, 0.12);
    return F;
  };
  const W1 = W + STEP, S1 = S - STEP, N1 = N + STEP, even = (n, a, b) => Array.from({ length: n }, (_, i) => a + i * (b - a) / (n - 1));
  const LS = SEAM - W1;
  plainWall("s", S1, W1, SEAM, even(12, 2.1, LS - 2.1), 1.8, 0, 0);
  plainWall("n", N1, W1, SEAM, even(12, 2.1, LS - 2.1), 1.8, 0, 0);
  plainWall("w", W1, N1, S1, even(14, 2.8, S1 - N1 - 2.8), 1.8, 1, 1);
  /* The 1922 bank's sides, where its walls stand STEP proud of the additions. */
  for (const [v0, v1] of [[N, N1 + 0.45], [S1 - 0.45, S]]) rect(side("w", SEAM, v0, v1), "stone", 0, v1 - v0, 0, TOP);

  /* ---------- roof ---------- */
  const uvRoof = (u0, u1, v0, v1) => span("roof", u0, u1, -v1, -v0);
  face("roof", [[W1, ROOF, S1], [SEAM, ROOF, S1], [SEAM, ROOF, N1], [W1, ROOF, N1]], uvRoof(W1, SEAM, N1, S1)); face("roof", [[SEAM, ROOF, S], [E, ROOF, S], [E, ROOF, N], [SEAM, ROOF, N]], uvRoof(SEAM, E, N, S));
  parapet("e", E, N, S, ROOF, TOP, "coping"); parapet("s", S, SEAM, E - 0.45, ROOF, TOP, "coping"); parapet("n", N, SEAM, E - 0.45, ROOF, TOP, "coping");
  parapet("s", S1, W1 + 0.45, SEAM, ROOF, TOP, "coping"); parapet("n", N1, W1 + 0.45, SEAM, ROOF, TOP, "coping"); parapet("w", W1, N1, S1, ROOF, TOP, "coping");
  /* Aerial pixels to u and v. The aerial and LiDAR sit about 1.7 m southeast of OpenStreetMap's outline, taken off here. */
  const uv = (px, py) => { const x = px / 16 - 46, z = py / 16 - 40; return [x - TURN * z - 1.75, z + TURN * x - 1.55]; };
  /* A penthouse with a thin rim. */
  const house = (u0, u1, v0, v1, y0, y1, m = "panel") => { block(m, u0, u1, y0, y1, v0, v1, "roof"); };
  const rim = (F, s0, s1, y) => box(F, "coping", s0, s1, y - 0.35, y + 0.25, -0.3, 0.08);
  house(-33.3, 2.6, -14.6, -3.3, ROOF, 85); house(-33.3, -2.9, -3.3, 7.7, ROOF, 85);
  house(1.2, 14.3, -24.9, -3.3, ROOF, 79.6); house(-2.85, 14.25, -3.25, 6.5, ROOF, 79.65);
  house(14.3, 39.7, -13.6, -4.8, ROOF, 75.8); house(9.4, 39.65, -4.9, 6.8, ROOF, 85);
  rim(side("n", -14.6, -33.3, 2.6), -0.08, 35.98, 85); rim(side("w", -33.3, -14.6, 7.7), 0.31, 21.99, 85); rim(side("s", 7.7, -33.3, -2.9), -0.08, 30.48, 85); rim(side("e", -2.9, -3.3, 7.7), 0.31, 10.9, 85); rim(side("s", -3.3, -2.9, 2.6), 0.09, 5.58, 85); rim(side("e", 2.6, -14.6, -3.3), 0.31, 10.99, 85);
  rim(side("n", -4.9, 9.4, 39.65), -0.08, 30.33, 85); rim(side("s", 6.8, 9.4, 39.65), -0.08, 30.33, 85); rim(side("e", 39.65, -4.9, 6.8), 0.31, 11.39, 85); rim(side("w", 9.4, -4.9, 6.8), 0.31, 11.39, 85);
  /* The cooling tower: louvered sides, three fans on top, pipes at its foot. */
  house(1.7, 9.7, -24.2, -13.2, 79.6, 88.3, "louver"); 
  for (const v of [-22.3, -18.7, -15.1]) { turned("dark", 5.6, v, [[1.75, 88.3], [1.75, 88.75]], 20); const n = 20, y = 88.75, ring = Array.from({ length: n }, (_, i) => [Math.sin(i * 2 * Math.PI / n), Math.cos(i * 2 * Math.PI / n)]); face("fan", ring.map(([a, b]) => [5.6 + a * 1.75, y, v + b * 1.75]), ring.map(([a, b]) => [0.5 + a / 2, 0.5 + b / 2])); }
  for (const v of [-12, -10.8, -9.6]) block("unit", 3, 9.6, 79.6, 80.9, v, v + 0.5);
  /* Rooftop units on the west penthouse, from the aerial: four pale ridged units, two grilles, three round vents, boxes. */
  const box2 = (m, px, py, w, d, y, h, top) => { const [u, v] = uv(px, py); block(m, u - w / 2, u + w / 2, y, y + h, v - d / 2, v + d / 2, top); };
  for (const [px, w] of [[287, 2.3], [367, 2.4], [453, 2.8], [512, 1.9]]) { const [u, v] = uv(px, 599), a = u - w / 2, b = u + w / 2, c = v - (w < 2 ? 1.4 : 2.1), d = v + (w < 2 ? 1.4 : 2.1), y = 86.2, t = 86.95; block("unit", a, b, 85, y, c, d); face("unit", [[a, y, d], [b, y, d], [b, t, v], [a, t, v]]); face("unit", [[b, y, c], [a, y, c], [a, t, v], [b, t, v]]); face("unit", [[b, y, d], [b, y, c], [b, t, v]]); face("unit", [[a, y, c], [a, y, d], [a, t, v]]); }
  for (const px of [340, 425]) { box2("panel", px, 690, 2.8, 2.9, 85, 1.6); box2("pad", px, 704, 2.2, 1.9, 86.6, 0.12); }
  for (const px of [278, 318, 355]) { const [u, v] = uv(px, 492); turned("unit", u, v, [[0.95, 85], [0.95, 85.5], [0.6, 85.75], [0, 85.75]], 14); }
  for (const [px, py] of [[382, 430], [513, 428], [644, 424], [727, 423], [268, 460], [348, 458]]) { const [u, v] = uv(px, py); turned("unit", u, v, [[0.38, 85], [0.38, 85.9], [0, 86]], 10); }
  box2("unit", 414, 440, 1.9, 2.1, 85, 1.1); box2("panel", 552, 482, 3.2, 3.2, 85, 2.5, "coping"); box2("panel", 614, 632, 1.6, 3.4, 85, 0.5, "pad"); box2("dark", 494, 700, 1.4, 2, 85, 0.9); box2("unit", 640, 712, 1.8, 1.6, 85, 0.8);
  { const [u, v] = uv(755, 650); turned("coping", u, v, [[1.1, 79.65], [1.1, 80.2], [0.7, 80.2]], 16); } box2("panel", 826, 656, 2.4, 2.6, 79.65, 4.1, "coping");
  box2("unit", 1090, 263, 2.6, 3.6, ROOF, 1.3); box2("panel", 1090, 263, 5.4, 4.4, ROOF, 0.3); box2("panel", 935, 640, 0.9, 1.2, 85, 0.9); box2("unit", 995, 634, 1.2, 0.8, 85, 0.7);
  /* Walkway pads: runs of gray-green pavers, each [x0, y0, x1, y1] in aerial pixels measured at its west or north end, on the main roof, then on each penthouse. */
  const pads = (list, y) => { for (const [a, b, c, d] of list) { const [u, v] = uv(a, b); block("pad", u, u + (c - a) / 16, y, y + 0.07, v, v + (d - b) / 16); } };
  pads([[136, 168, 152, 935], [168, 155, 1632, 169], [1637, 160, 1652, 905], [168, 918, 1637, 932], [285, 169, 300, 398], [550, 169, 565, 390], [1382, 169, 1397, 762], [1088, 169, 1100, 232], [160, 800, 690, 813], [700, 790, 1640, 803], [1397, 411, 1637, 424], [350, 813, 364, 918], [498, 813, 512, 918], [790, 803, 804, 918], [1130, 803, 1144, 918], [1033, 232, 1046, 415], [1052, 299, 1140, 311], [1052, 222, 1140, 234], [152, 402, 214, 415], [152, 598, 214, 610]], ROOF);
  pads([[248, 466, 263, 752], [268, 549, 473, 561], [268, 640, 545, 652], [263, 740, 664, 752], [550, 513, 564, 728], [564, 531, 750, 543], [460, 520, 545, 532], [440, 455, 490, 467]], 85);
  pads([[714, 632, 726, 745], [726, 753, 888, 764], [726, 620, 800, 631], [800, 688, 888, 699], [814, 520, 827, 610], [958, 340, 970, 500]], 79.65);
  pads([[992, 497, 1376, 508], [1178, 462, 1192, 490]], 75.8); pads([[948, 650, 1380, 662], [929, 632, 942, 688], [1010, 626, 1024, 650]], 85);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Federal Reserve Bank of Chicago, 230 S LaSalle St";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = FEDERAL_RESERVE_BANK_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
