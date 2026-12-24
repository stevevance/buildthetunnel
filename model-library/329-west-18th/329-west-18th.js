// 329 W 18th Street (also 1801-1811 S Lumber St), Chicago: the ten-story concrete-frame loft building on the west bank of
// the South Branch, at the south side of the 18th Street bridge and across the river from Ping Tom Memorial Park. As it
// stands in 2026. The County gives 1911; a listing gives 1913. Architect and first use not found.
//
// y = 0 is Lumber St grade, 179.8 m NAVD88. The river is about 3.8 m lower, so the river wall and its bushes go down to
// y = -3.9 ({ belowGrade: false } stops them at 0). 18th Street's viaduct isn't drawn: its deck meets the north wall at 6.4 m.
//
// Measured: the outline (OpenStreetMap way 210537369, its north and south walls moved 0.6 and 1.1 m south to fit the
//   LiDAR); the roof deck (37.7 m), parapet (38.8 m), middle penthouse and larger roof units (2022 LiDAR, 2025 aerial).
// Scaled from photos: floor levels, bands, bays, window sizes, the banner, the river wall's openings.
// From older photos, so it may have changed: the 18th Street front (1990s), the south front (2011 and 1990s).
// Assumed: dock doors inside the Lumber St arcade, dumpsters' exact place, small roof units and pipes, which lights are
//   boarded or louvered, exact stains, the brick's size.
// Left out: the viaduct, bridge, bridge house, parking lot, vehicles, the fire escapes of the 1990s photos.
// Sources: 329-west-18th.md. Weight: 29,840 triangles, 8 materials.
//
//   scene.add(buildWest18th329({ THREE, origin: WEST_18TH_329_CENTRE }));   // { banner: true } hangs the 2026 leasing banner
//
// Local metres, x east, z south, y up, from `origin` ([lon, lat]). Needs a DOM with <canvas>.
export const WEST_18TH_329_CENTRE = [-87.63617, 41.8573];
export const WEST_18TH_329_BBOX = [-87.63671, 41.85686, -87.63562, 41.85765];   // [west, south, east, north]
const FILM_ORIGIN = [-87.620063, 41.863968];

// the corners, clockwise from the south-west
const SW = [-41.52, 29.9], NW = [-23.32, -34.9], NE = [40.0, -36.05], E = [41.6, -23.16], SE = [12.0, 45.35];
const RING = [SW, NW, NE, E, SE, SW];
const OSM = [[-41.22, 28.83], [-23.15, -35.5], [-18.66, -35.59], [-0.73, -35.92], [7.37, -36.06], [27.49, -36.44], [28.84, -36.46],
  [39.99, -36.68], [39.94, -34.27], [41.6, -23.16], [12.47, 44.29], [-41.22, 28.83]];
const shift = (origin) => [(WEST_18TH_329_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - WEST_18TH_329_CENTRE[1]) * 111070];

// The basemap building it stands in for, as flat closed rings [x, z, ...] of local metres.
export function west18th329BuildingFootprints(origin = FILM_ORIGIN) {
  const [dx, dz] = shift(origin);
  return [OSM.flatMap(([x, z]) => [+(x + dx).toFixed(2), +(z + dz).toFixed(2)])];
}
export const west18th329Site = west18th329BuildingFootprints;

// levels, metres above Lumber St
const F2 = 5.4, F3 = 9.5, FH = 3.5, F10 = 34.0, DECK = 37.7, PAR = 38.8, BANK = -3.9;

export function buildWest18th329({ THREE, origin = FILM_ORIGIN, belowGrade = true, banner = false } = {}) {
  let seed = 329; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const canvas = (w, h, draw, wrap = false) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };

  // ---- textures ----
  // painted concrete, 8 x 8 m, near white: faint blotches, runs of dirt and a few paler repairs
  const concreteTex = canvas(512, 512, (g, w, h) => {
    g.fillStyle = "#f3f2ef"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = rnd() < 0.5 ? "rgba(90,84,74,0.035)" : "rgba(255,255,255,0.09)"; const s = 14 + rnd() * 70; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, s, s * 0.6, rnd() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(70,64,56,${0.03 + rnd() * 0.05})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 40 + rnd() * 140); }
    for (let i = 0; i < 9; i++) { g.fillStyle = "rgba(196,206,216,0.35)"; g.fillRect(rnd() * w, rnd() * h, 14 + rnd() * 40, 8 + rnd() * 22); }
  }, true);
  // painted brick, 2 x 2 m
  const brickTex = canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#f0eeea"; g.fillRect(0, 0, w, h);
    const rows = 26, rh = h / rows, bw = w / 9;
    for (let r = 0; r < rows; r++) for (let c = -1; c < 9; c++) {
      const v = 222 + Math.floor(rnd() * 26); g.fillStyle = `rgb(${v},${v - 2},${v - 6})`;
      g.fillRect(c * bw + (r % 2 ? bw / 2 : 0) + 0.7, r * rh + 0.7, bw - 1.4, rh - 1.4);
    }
  }, true);
  // the windows: 18 four-by-two-light sash, 3 across and 6 down; a narrow window uses one light's column
  const AC = 3, AR = 6;
  const glassTex = canvas(1024, 1024, (g, W, H) => {
    const cw = W / AC, ch = H / AR;
    for (let r = 0; r < AR; r++) for (let c = 0; c < AC; c++) {
      const id = r * AC + c, x0 = c * cw, y0 = r * ch, lw = cw / 4, lh = ch / 2;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
        const x = x0 + i * lw, y = y0 + j * lh, gr = g.createLinearGradient(0, y, 0, y + lh);
        const blind = id % 3 === 0 || (id % 3 === 1 && j === 0);
        if (blind) { gr.addColorStop(0, "#c3cdd3"); gr.addColorStop(1, "#a3b0b8"); } else { gr.addColorStop(0, "#74838d"); gr.addColorStop(1, "#465059"); }
        g.fillStyle = gr; g.fillRect(x, y, lw, lh);
        g.fillStyle = `rgba(20,28,36,${rnd() * 0.22})`; g.fillRect(x, y, lw, lh);
        if (!blind && rnd() < 0.3) { g.fillStyle = "rgba(205,214,220,0.55)"; g.fillRect(x, y, lw, lh * (0.25 + rnd() * 0.5)); }
      }
      if (id % 5 === 2) { g.fillStyle = "#23262b"; g.fillRect(x0 + (id % 2 ? 0 : 3) * lw, y0, lw, lh); }              // a boarded light with its vent
      if (id === 7 || id === 16) for (let k = 0; k < 22; k++) { g.fillStyle = k % 2 ? "#17191c" : "#3a3d41"; g.fillRect(x0, y0 + k * ch / 22, lw * (id === 7 ? 1 : 2), ch / 22); }   // louvers
      g.fillStyle = "#1d2126";
      for (let i = 0; i <= 4; i++) g.fillRect(x0 + i * lw - 4, y0, 8, ch);
      for (const y of [0, lh, ch]) g.fillRect(x0, y0 + y - 4, cw, 8);
    }
  });
  const blockTex = canvas(128, 128, (g) => { g.fillStyle = "#8b8f8c"; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const v = 128 + Math.floor(rnd() * 44); g.fillStyle = `rgb(${v - 10},${v + 4},${v + 2})`; g.fillRect(i * 21.3 + 2, j * 21.3 + 2, 17.5, 17.5); } });
  // the white membrane roof, 24 x 24 m: seams, scuffs, ponding stains
  const roofTex = canvas(512, 512, (g, w, h) => {
    g.fillStyle = "#f1f0ec"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(110,104,92,${0.02 + rnd() * 0.05})`; const s = 10 + rnd() * 60; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, s, s * 0.5, rnd() * 3, 0, 7); g.fill(); }
    g.fillStyle = "rgba(120,116,108,0.28)"; for (let i = 0; i < 8; i++) g.fillRect(0, i * 64, w, 1.5);
    for (let i = 0; i < 8; i++) g.fillRect(rnd() * w, i * 64, 1.5, 64);
  }, true);
  const signTex = canvas(1024, 64, (g, w, h) => {
    g.fillStyle = "#e9ebec"; g.fillRect(0, 0, w, h);
    const px = 768; g.fillStyle = "#1d2733"; g.fillRect(px, 0, w - px, h);
    g.strokeStyle = "#1c3f63"; g.lineWidth = 3;
    for (let a = 0; a < 6; a++) { const t = a * Math.PI / 6 + 0.2, r = a % 2 ? 15 : 24; g.beginPath(); g.moveTo(42 - Math.cos(t) * r, 32 - Math.sin(t) * r); g.lineTo(42 + Math.cos(t) * r, 32 + Math.sin(t) * r); g.stroke(); }
    g.textBaseline = "middle"; g.fillStyle = "#1b2430";
    g.font = "bold 26px Helvetica, Arial, sans-serif"; g.fillText("BLUE STAR", 76, 25, 136);
    g.font = "12px Helvetica, Arial, sans-serif"; g.fillText("P R O P E R T I E S", 86, 48, 116);
    g.font = "bold 40px Helvetica, Arial, sans-serif"; g.fillText("COMMERCIAL LOFT SPACE FOR LEASE", 228, 34, 528);
    g.fillStyle = "#f2f4f5"; g.font = "bold 46px Helvetica, Arial, sans-serif"; g.fillText("312.548.0831", px + 12, 34, 232);
  });

  // ---- materials and the batcher: every quad goes into one mesh per material, tinted by vertex color ----
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, vertexColors: true, ...o });
  const M = {
    concrete: std({ map: concreteTex }), brick: std({ map: brickTex }), glass: std({ map: glassTex, roughness: 0.5, metalness: 0.1 }),
    block: std({ map: blockTex, roughness: 0.6 }), roof: std({ map: roofTex }), sign: std({ map: signTex, roughness: 0.8 }),
    plain: std({}), metal: std({ roughness: 0.6, metalness: 0.2 }), leaf: std({ roughness: 1, flatShading: true }),
  };
  const SC = { concrete: 8, brick: 2, roof: 24 };                  // metres one texture tile covers
  const B = {}; for (const k in M) B[k] = { p: [], n: [], u: [], c: [] };
  const col = new THREE.Color(), rgb = (hex, f = 1) => { col.set(hex); return [col.r * f, col.g * f, col.b * f]; };
  // a, b, c, d counter-clockwise from outside; uv: [u0, v0, u1, v1], or null for the texture's own scale from (s, t)
  function quad(m, a, b, c, d, color, uv, color2) {
    const t = B[m], e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    const w = Math.hypot(...e1), h = Math.hypot(...e2), s = SC[m] || 1;
    const o = uv ? null : [((a[0] * 0.7 + a[2] * 0.71) / s) % 1, (a[1] / s) % 1];
    const U = uv || [o[0], o[1], o[0] + w / s, o[1] + h / s], hi = color2 || color;
    const V = [[a, U[0], U[1], color], [b, U[2], U[1], color], [c, U[2], U[3], hi], [d, U[0], U[3], hi]];
    for (const i of [0, 1, 2, 0, 2, 3]) { const [q, u, v, k] = V[i]; t.p.push(...q); t.n.push(...n); t.u.push(u, v); t.c.push(...k); }
  }
  // a frame: L its origin, r its right-hand direction, n outward (both [x, z]); P(u, y, o) -> a point
  const frame = (L, r, n) => (u, y, o) => [L[0] + r[0] * u + n[0] * o, y, L[1] + r[1] * u + n[1] * o];
  // a box in a frame: faces is any of f(ront) l(eft) r(ight) t(op) b(ottom) k (back)
  function box(m, P, u0, u1, y0, y1, o0, o1, color, faces = "flrt") {
    const q = (a, b, c, d, f = 1) => quad(m, a, b, c, d, color.map((v) => v * f));
    if (faces.includes("f")) q(P(u0, y0, o1), P(u1, y0, o1), P(u1, y1, o1), P(u0, y1, o1));
    if (faces.includes("k")) q(P(u1, y0, o0), P(u0, y0, o0), P(u0, y1, o0), P(u1, y1, o0));
    if (faces.includes("l")) q(P(u0, y0, o0), P(u0, y0, o1), P(u0, y1, o1), P(u0, y1, o0));
    if (faces.includes("r")) q(P(u1, y0, o1), P(u1, y0, o0), P(u1, y1, o0), P(u1, y1, o1));
    if (faces.includes("t")) q(P(u0, y1, o1), P(u1, y1, o1), P(u1, y1, o0), P(u0, y1, o0));
    if (faces.includes("b")) q(P(u0, y0, o0), P(u1, y0, o0), P(u1, y0, o1), P(u0, y0, o1), 0.75);
  }

  // colors: concrete frame, brick panels, the newer top story, the blue-gray repairs, sash
  const FRAME = "#c7bfae", PANEL = "#b6ad9b", TOP = "#aea593", REPAIR = "#b4b2a9", SASH = "#1f2328", WHITE = [1, 1, 1];
  const IN = -0.16, GL = -0.36;                                    // the panels' and the glass's depth behind the frame

  // one window: glass, reveals and a sill; lights = 4 (a whole sash) or 1-2 of its columns
  function win(P, u0, u1, y0, y1, lights = 4, wall = PANEL) {
    const v = Math.floor(rnd() * AC * AR), c = v % AC, r = Math.floor(v / AC), k = lights >= 4 ? 0 : Math.floor(rnd() * (5 - lights));
    const f = 0.86 + rnd() * 0.2;
    quad("glass", P(u0, y0, GL), P(u1, y0, GL), P(u1, y1, GL), P(u0, y1, GL), [f, f, f], [(c + k / 4) / AC, 1 - (r + 1) / AR, (c + (k + lights) / 4) / AC, 1 - r / AR]);
    reveal(P, u0, u1, y0, y1, GL, wall);
    box("concrete", P, u0 - 0.08, u1 + 0.08, y0 - 0.13, y0, IN, IN + 0.12, rgb(FRAME, 0.96));
  }
  function reveal(P, u0, u1, y0, y1, d, wall) {
    const k = rgb(wall, 0.72), q = (a, b, c, e) => quad("plain", a, b, c, e, k);
    q(P(u0, y0, IN), P(u0, y0, d), P(u0, y1, d), P(u0, y1, IN)); q(P(u1, y0, d), P(u1, y0, IN), P(u1, y1, IN), P(u1, y1, d));
    q(P(u0, y1, d), P(u1, y1, d), P(u1, y1, IN), P(u0, y1, IN)); q(P(u0, y0, IN), P(u1, y0, IN), P(u1, y0, d), P(u0, y0, d));
  }
  // a bay on one floor: the wall round a row of openings [[u0, u1, lights], ...] between y0 and y1
  function cell(P, a, b, lo, hi, holes, y0, y1, { wall = PANEL, mat = "brick", fill = win } = {}) {
    const k = rgb(wall, 0.95 + rnd() * 0.09), panel = (u0, u1, v0, v1) => { if (u1 - u0 > 0.01 && v1 - v0 > 0.01) quad(mat, P(u0, v0, IN), P(u1, v0, IN), P(u1, v1, IN), P(u0, v1, IN), k); };
    if (!holes.length) return panel(a, b, lo, hi);
    panel(a, b, lo, y0); panel(a, b, y1, hi);
    let u = a; for (const [u0, u1, n] of holes) { panel(u, u0, y0, y1); if (fill) fill(P, u0, u1, y0, y1, n, wall); u = u1; } panel(u, b, y0, y1);
  }
  const one = (a, b, w, n = 1, at = 0.5) => { const m = a + (b - a) * at; return [[m - w / 2, m + w / 2, n]]; };
  const wide = (a, b) => [[a + 0.03, b - 0.03, 4]];
  const several = (a, b, k, w, gap) => { const t = k * w + (k - 1) * gap, s = (a + b - t) / 2; return Array.from({ length: k }, (_, i) => [s + i * (w + gap), s + i * (w + gap) + w, 1]); };
  // a window air conditioner, with a rust-brown sleeve now and then
  const aircon = (P, u, y) => box("metal", P, u - 0.38, u + 0.38, y, y + 0.46, GL, 0.3, rgb("#c9cac6", 0.85 + rnd() * 0.15), "flrtb");
  // an opening with no glass: a room of dark walls
  function hollow(P, u0, u1, y0, y1, d = -4, color = "#4b483f") {
    const k = rgb(color), q = (a, b, c, e, f) => quad("plain", a, b, c, e, k.map((v) => v * f));
    q(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), 0.6);
    q(P(u0, y0, IN), P(u0, y0, d), P(u0, y1, d), P(u0, y1, IN), 0.8); q(P(u1, y0, d), P(u1, y0, IN), P(u1, y1, IN), P(u1, y1, d), 0.8);
    q(P(u0, y0, IN), P(u1, y0, IN), P(u1, y0, d), P(u0, y0, d), 1.3); q(P(u0, y1, d), P(u1, y1, d), P(u1, y1, IN), P(u0, y1, IN), 0.45);
  }

  // ---- the walls ----
  // each wall runs from the viewer's left to right, seen from outside
  function wall(L, R) {
    const len = Math.hypot(R[0] - L[0], R[1] - L[1]), r = [(R[0] - L[0]) / len, (R[1] - L[1]) / len], n = [-r[1], r[0]];
    return { len, P: frame(L, r, n), r, n };
  }
  const PW = 1.3;                                                  // the piers' width
  // bay lines -> clear bays between piers, and the piers and floor beams themselves
  function skeleton(W, lines, { base = 0, beams = [], top = PAR, arcade = false } = {}) {
    const { P } = W, last = lines.length - 1;
    lines.forEach((u, i) => {
      const a = i === 0 ? 0 : i === last ? W.len - PW : u - PW / 2, b = i === last ? W.len : i === 0 ? PW : u + PW / 2;
      // piers in lifts, each a slightly different shade, darker at the foot; repairs here and there
      const lifts = [base, F2, F3, F3 + FH * 2, F3 + FH * 4, F3 + FH * 6, top];
      for (let k = 0; k + 1 < lifts.length; k++) {
        const c0 = rgb(rnd() < 0.05 ? REPAIR : FRAME, (k === 0 ? 0.86 : 0.95) + rnd() * 0.08), y0 = lifts[k], y1 = lifts[k + 1], d = k === 0 && arcade ? -1.0 : -0.4;
        quad("concrete", P(a, y0, 0), P(b, y0, 0), P(b, y1, 0), P(a, y1, 0), c0);
        const s = c0.map((v) => v * 0.9);
        if (i > 0) quad("concrete", P(a, y0, d), P(a, y0, 0), P(a, y1, 0), P(a, y1, d), s);
        if (i < last) quad("concrete", P(b, y0, 0), P(b, y0, d), P(b, y1, d), P(b, y1, 0), s);
      }
      box("concrete", P, a, b, top, top + 0.32, -0.45, 0.06, rgb(FRAME, 0.98), "flrtbk");           // its cap on the parapet
    });
    const bays = []; for (let i = 0; i < last; i++) bays.push([i === 0 ? PW : lines[i] + PW / 2, i + 1 === last ? W.len - PW : lines[i + 1] - PW / 2]);
    for (const [a, b] of bays) for (const [y0, y1] of beams) box("concrete", P, a, b, y0, y1, IN, -0.05, rgb(rnd() < 0.12 ? REPAIR : FRAME, 0.94 + rnd() * 0.08), "ftb");
    return bays;
  }
  const upperBeams = Array.from({ length: 7 }, (_, k) => [F3 + FH * (k + 1) - 0.62, F3 + FH * (k + 1)]);
  const beams = [[F2 - 0.55, F2 + 0.1], [F3 - 0.7, F3 + 0.1], ...upperBeams];
  // a projecting band: a slab over a smaller molding, with a bracket at each bay line, and the dirt that runs from it
  function band(W, u0, u1, y, lines) {
    const { P } = W, k = rgb(FRAME, 1.02), e0 = u0 <= 0 ? -0.45 : u0, e1 = u1 >= W.len ? W.len + 0.45 : u1;
    box("concrete", P, e0, e1, y + 0.1, y + 0.4, 0, 0.5, k, "flrtb"); box("concrete", P, Math.max(u0, 0), Math.min(u1, W.len), y - 0.28, y + 0.1, 0, 0.24, rgb(FRAME, 0.9), "flrb");
    for (const u of lines) if (u >= u0 - 0.1 && u <= u1 + 0.1) { const c = Math.min(Math.max(u, 0.35), W.len - 0.35); box("concrete", P, c - 0.2, c + 0.2, y - 0.5, y + 0.1, 0.24, 0.42, k, "flrb"); }
  }
  // the parapet's inside face and top
  const coping = (W) => { box("concrete", W.P, 0, W.len, DECK, PAR, -0.45, -0.17, rgb(FRAME, 0.9), "k"); box("metal", W.P, 0, W.len, PAR, PAR + 0.07, -0.5, 0.05, rgb("#8f8d86"), "fkt"); };
  const equal = (len, n) => Array.from({ length: n + 1 }, (_, i) => len * i / n);
  const F = (k) => F3 + FH * (k - 3);                              // the floor of story k, 3 to 9
  const W0 = 0.72, W1 = FH - 0.62;                                 // sill and head above it

  // the river front, south to north: a corner bay, then eleven; the banner; two bays open to the air on the fifth floor
  {
    const W = wall(SE, E), { P } = W, lines = equal(W.len, 12), base = belowGrade ? BANK : 0;
    const bays = skeleton(W, lines, { base: 0.3, beams });
    bays.forEach(([a, b], i) => {
      for (let k = 3; k <= 9; k++) {
        const y = F(k);
        if (i === 0) { cell(P, a, b, y, y + W1, one(a, b, 1.15, 1, 0.76), y + W0, y + W1 - 0.1); if (k === 3) aircon(P, a + (b - a) * 0.76, y + W0); continue; }
        if (k === 5 && (i === 8 || i === 9)) { cell(P, a, b, y, y + W1, wide(a, b), y + W0 + 0.1, y + W1, { fill: (Q, u0, u1, v0, v1) => hollow(Q, u0, u1, v0, v1) }); continue; }
        cell(P, a, b, y, y + W1, wide(a, b), y + W0, y + W1);
        if (rnd() < (k === 3 ? 0.55 : 0.16)) aircon(P, a + (b - a) * pick([0.13, 0.38, 0.62, 0.87]), y + W0 + 0.02);
      }
      // the second floor: taller windows; the corner bay has two blind panels
      cell(P, a, b, F2 + 0.1, F3 - 0.7, i ? wide(a, b) : [], 6.35, F3 - 0.7);
      // the first floor: the windows' sizes vary bay to bay
      const T = ["pair", "tall", "short", "tall", "small", "short", "tall", "short", "tall", "short", "small", "short"][i];
      const holes = T === "pair" ? several(a, b, 2, 1.15, 0.7) : T === "small" ? one(a, b, 2.1, 2) : wide(a, b);
      cell(P, a, b, 0.3, F2 - 0.55, holes, T === "tall" ? 1.7 : 2.25, 3.75);
      // the attic: threes, a blind bay, and wide windows in the three north bays
      if (i >= 9) cell(P, a, b, F10, PAR, wide(a, b), F10 + 0.9, F10 + 2.9, { wall: TOP, mat: "concrete" });
      else cell(P, a, b, F10, PAR, i === 4 ? [] : several(a, b, i ? 3 : 2, 1.15, 0.5), F10 + 1.05, F10 + 2.65, { wall: FRAME, mat: "concrete" });
      if (i === 4) for (const [u0, u1] of several(a, b, 3, 1.1, 0.5)) box("concrete", P, u0, u1, F10 + 1.05, F10 + 2.6, IN, IN + 0.05, rgb(PANEL, 0.93));
      if (i === 0) for (const [u0, u1] of several(a, b, 2, 1.5, 0.5)) box("concrete", P, u0, u1, 6.0, 8.5, IN, IN + 0.05, rgb(PANEL, 0.95));
    });
    band(W, 0, W.len, F3, lines); band(W, 0, lines[9] + PW / 2, F10, lines);
    // the river wall under a ledge, with two glass-block windows a bay
    box("concrete", P, 0, W.len, 0.12, 0.34, 0, 0.12, rgb(FRAME, 0.9), "flrtb");
    if (belowGrade) bays.forEach(([a, b], i) => {
      const u0 = i ? lines[i] : 0, u1 = i === 11 ? W.len : lines[i + 1], y0 = -2.0, y1 = -0.45, hs = i === 4 ? [] : several(a, b, 2, 1.1, 1.5), q = (p, r, lo, hi, f0, f1) => quad("concrete", P(p, lo, 0), P(r, lo, 0), P(r, hi, 0), P(p, hi, 0), rgb(FRAME, f0), null, rgb(FRAME, f1));
      q(u0, u1, base, y0, 0.6, 0.84); q(u0, u1, y1, 0.3, 0.86, 0.88);
      let u = u0; for (const [h0, h1] of hs) {
        q(u, h0, y0, y1, 0.84, 0.86); u = h1;
        const solid = i < 2 && rnd() < 0.8, k = solid ? rgb("#8d7a69") : WHITE;
        quad(solid ? "plain" : "block", P(h0, y0, -0.12), P(h1, y0, -0.12), P(h1, y1, -0.12), P(h0, y1, -0.12), k, [0, 0, 1, 1]);
        const s = rgb(FRAME, 0.6); quad("plain", P(h0, y0, 0), P(h0, y0, -0.12), P(h0, y1, -0.12), P(h0, y1, 0), s); quad("plain", P(h1, y0, -0.12), P(h1, y0, 0), P(h1, y1, 0), P(h1, y1, -0.12), s);
        quad("plain", P(h0, y0, 0), P(h1, y0, 0), P(h1, y0, -0.12), P(h0, y0, -0.12), s); quad("plain", P(h0, y1, -0.12), P(h1, y1, -0.12), P(h1, y1, 0), P(h0, y1, 0), s);
      } q(u, u1, y0, y1, 0.84, 0.86);
    });
    else quad("concrete", P(0, 0, 0), P(W.len, 0, 0), P(W.len, 0.3, 0), P(0, 0.3, 0), rgb(FRAME, 0.85));
    // the leasing banner of the 2026 photo, hung on the parapet from the third bay to the tenth: off unless { banner: true },
    // since it's a temporary ad with a phone number
    if (banner) {
    const s0 = lines[3] - 2.4, s1 = lines[9] + 2.0, y0 = PAR - 1.85, y1 = PAR + 0.42, o = 0.2;
    quad("sign", P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), WHITE, [0, 0, 1, 1]);
    quad("plain", P(s1, y0, o - 0.04), P(s0, y0, o - 0.04), P(s0, y1, o - 0.04), P(s1, y1, o - 0.04), rgb("#d5d6d4"));
    }
    coping(W);
    // bushes and vines along the bank, and broken concrete at the water's edge
    const g0 = belowGrade ? BANK : 0;
    const bush = (u, o, rad, h, tall = 1) => { const c = P(u, g0, o); for (let k = 0; k < 11 * tall; k++) { const t = rnd(), s = Math.sqrt(1 - t * t * 0.8), a = rnd() * 6.283, q = Math.sqrt(rnd()) * rad * 0.5 * s; blob(c[0] + Math.cos(a) * q, g0 + h * (0.15 + t * 0.72), c[2] + Math.sin(a) * q, rad * (0.17 + rnd() * 0.13)); } };
    bush(lines[8] + 3.2, 1.0, 3.8, 3.9, 2); bush(lines[7] + 2.4, 0.8, 1.8, 1.7); bush(lines[6] + 1, 0.7, 1.2, 1.1); bush(1.2, 1.1, 2.8, 4.4, 2); bush(3.8, 0.9, 1.8, 2.6);
    bush(lines[11] + 1.2, 0.9, 2.6, 4.4, 2); bush(W.len - 1.2, 1.0, 3.0, 5.6, 2); bush(lines[10] + 1.5, 0.8, 2.0, 2.4);
    if (belowGrade) for (let u = 1; u < W.len - 1; u += 1.3 + rnd() * 2.6) { const w = 0.5 + rnd() * 1.3, d = 0.5 + rnd() * 0.6; box("concrete", P, u, Math.min(u + w, W.len), BANK - 0.1, BANK + 0.2 + rnd() * 0.45, 0, d, rgb("#9c968a", 0.8 + rnd() * 0.3)); }
  }
  // leaves: a faceted, uneven ball
  function blob(x, y, z, r) {
    const g = new THREE.IcosahedronGeometry(r, 1), p = g.attributes.position, t = B.leaf, seen = {}, k0 = rgb(pick(["#4d6632", "#587238", "#415a2c", "#667d3f"]));
    for (let i = 0; i < p.count; i += 3) {
      const V = [0, 1, 2].map((j) => { const v = [p.getX(i + j), p.getY(i + j), p.getZ(i + j)], id = v.map((q) => q.toFixed(2)).join(); const f = (seen[id] ??= 0.78 + rnd() * 0.44); return v.map((q) => q * f); });
      const f = 0.8 + rnd() * 0.35 + (V[0][1] + V[1][1] + V[2][1]) / (r * 14);
      const a = V[0], b = V[1], c = V[2], e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], h = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [e[1] * h[2] - e[2] * h[1], e[2] * h[0] - e[0] * h[2], e[0] * h[1] - e[1] * h[0]], l = Math.hypot(...n) || 1;
      for (const v of V) { t.p.push(v[0] + x, v[1] + y, v[2] + z); t.n.push(...n.map((q) => q / l)); t.u.push(0, 0); t.c.push(...k0.map((q) => q * f)); }
    }
    g.dispose();
  }

  // the cut-off north-east corner: a wide bay and a narrower one, no bands
  {
    const W = wall(E, NE), { P } = W, lines = [0, W.len * 0.55, W.len], base = belowGrade ? BANK : 0;
    const bays = skeleton(W, lines, { base: 0, beams });
    bays.forEach(([a, b], i) => {
      for (let k = 2; k <= 9; k++) { const y = k === 2 ? F2 + 0.1 : F(k), y1 = k === 2 ? F3 - 0.7 : y + W1; cell(P, a, b, y, y1, i ? one(a, b, 2.3, 2) : wide(a, b), y1 - 2.16, y1); }
      cell(P, a, b, 0, F2 - 0.55, i ? [] : wide(a, b), 2.25, 3.75);
      cell(P, a, b, F10, PAR, wide(a, b), F10 + 0.9, F10 + 2.9, { wall: TOP, mat: "concrete" });
    });
    if (belowGrade) quad("concrete", P(0, base, 0), P(W.len, base, 0), P(W.len, 0, 0), P(0, 0, 0), rgb(FRAME, 0.62), null, rgb(FRAME, 0.85));
    coping(W);
  }

  // the 18th Street front, east to west: twelve bays of big windows, vehicle doors at the viaduct's level toward the west
  {
    const W = wall(NE, NW), { P } = W, lines = equal(W.len, 12), bays = skeleton(W, lines, { beams });
    bays.forEach(([a, b], i) => {
      for (let k = 3; k <= 9; k++) cell(P, a, b, F(k), F(k) + W1, wide(a, b), F(k) + W0, F(k) + W1);
      cell(P, a, b, F10, PAR, wide(a, b), F10 + 0.9, F10 + 2.9, { wall: TOP, mat: "concrete" });
      cell(P, a, b, 0, F2 - 0.55, [], 0, 0, { mat: "concrete", wall: FRAME });
      const door = (Q, u0, u1, v0, v1) => { rollDoor(Q, u0, u1, v0, v1, GL, i === 7 || i === 10 ? "#2c2f33" : "#6f706c"); reveal(Q, u0, u1, v0, v1, GL, FRAME); };
      if (i >= 7 && i <= 10) cell(P, a, b, F2 + 0.1, F3 - 0.7, wide(a, b), 6.4, i === 7 || i === 10 ? 8.8 : 8.4, { fill: door });
      else cell(P, a, b, F2 + 0.1, F3 - 0.7, wide(a, b), 6.9, F3 - 0.7);
    });
    coping(W);
  }
  // a ribbed rolling door
  function rollDoor(P, u0, u1, y0, y1, o, color) {
    const n = 6, k = rgb(color);
    for (let i = 0; i < n; i++) { const a = y0 + (y1 - y0) * i / n, b = y0 + (y1 - y0) * (i + 1) / n; quad("metal", P(u0, a, o), P(u1, a, o), P(u1, b, o), P(u0, b, o), k.map((v) => v * 1.08), null, k.map((v) => v * 0.82)); }
  }

  // the Lumber Street front, north to south: an arcade at the ground, two plain north bays, then threes in the attic
  {
    const W = wall(NW, SW), { P } = W, lines = equal(W.len, 11), bays = skeleton(W, lines, { beams, arcade: true });
    const DEEP = -4.6, OPEN = 4.35;
    bays.forEach(([a, b], i) => {
      const end = i === 10;
      for (let k = 3; k <= 9; k++) {
        const y = F(k);
        cell(P, a, b, y, y + W1, end ? one(a, b, 1.15, 1, 0.45) : i === 0 ? one(a, b, 2.3, 2) : wide(a, b), y + W0, y + W1);
        if (!end && rnd() < 0.08) aircon(P, a + (b - a) * pick([0.13, 0.62, 0.87]), y + W0 + 0.02);
      }
      cell(P, a, b, F2 + 0.1, F3 - 0.7, i < 2 ? [] : end ? one(a, b, 1.15, 1, 0.45) : wide(a, b), 6.35, F3 - 0.7);
      if (i < 2) cell(P, a, b, F10, PAR, wide(a, b), F10 + 0.9, F10 + 2.9, { wall: TOP, mat: "concrete" });
      else cell(P, a, b, F10, PAR, several(a, b, end ? 2 : 3, 1.15, 0.5), F10 + 1.05, F10 + 2.65, { wall: FRAME, mat: "concrete" });
      // the lintel over the arcade, front and underside
      box("concrete", P, a, b, OPEN, F2 - 0.5, -0.9, -0.1, rgb(FRAME, 0.9), "fb");
      // inside: a dock with rubber bumpers and rolling doors on the back wall (assumed)
      if (i > 0 && !end) {
        rollDoor(P, a + 0.5, a + 3.3, 1.15, 3.9, DEEP + 0.03, pick(["#8a8d8b", "#7c6a52", "#5e6b73"]));
        box("plain", P, a + 0.4, a + 0.75, 0.55, 1.05, DEEP + 1.3, DEEP + 1.42, rgb("#202020")); box("plain", P, a + 3.05, a + 3.4, 0.55, 1.05, DEEP + 1.3, DEEP + 1.42, rgb("#202020"));
      }
    });
    const k = (f) => rgb("#8d877a", f), l = W.len;
    quad("concrete", P(0, 0, DEEP), P(l, 0, DEEP), P(l, F2 - 0.5, DEEP), P(0, F2 - 0.5, DEEP), k(0.62));                       // the back wall
    quad("concrete", P(0.5, 0.03, 0), P(l - 0.5, 0.03, 0), P(l - 0.5, 0.03, DEEP), P(0.5, 0.03, DEEP), k(0.85));               // the floor
    quad("concrete", P(0.5, OPEN + 0.3, DEEP), P(l - 0.5, OPEN + 0.3, DEEP), P(l - 0.5, OPEN + 0.3, -0.5), P(0.5, OPEN + 0.3, -0.5), k(0.4));   // the ceiling
    quad("concrete", P(0.5, 0, 0), P(0.5, 0, DEEP), P(0.5, OPEN + 0.3, DEEP), P(0.5, OPEN + 0.3, 0), k(0.55)); quad("concrete", P(l - 0.5, 0, DEEP), P(l - 0.5, 0, 0), P(l - 0.5, OPEN + 0.3, 0), P(l - 0.5, OPEN + 0.3, DEEP), k(0.55));
    box("concrete", P, lines[1], lines[10], 0, 1.1, DEEP, DEEP + 1.3, k(0.9));                                                    // the dock
    for (const u of [1.5, 3.4]) { box("metal", P, lines[10] + u - 0.1, lines[10] + u + 1.6, 0.12, 1.45, -2.4, -1.0, rgb("#2f5a41"), "flrt"); }   // two green dumpsters (2024 photo)
    band(W, lines[2] - PW / 2, W.len, F3, lines); band(W, lines[2] - PW / 2, W.len, F10, lines);
    coping(W);
  }

  // the south front, west to east: openings where the 2011 and 1990s photos show them; w wide, n narrow, s small, - blank
  {
    const W = wall(SW, SE), { P } = W, wts = [1.05, 1.1, 0.6, 1, 1, 1, 0.95, 0.95, 0.9, 1, 1, 0.95], sum = wts.reduce((a, b) => a + b); let acc = 0;
    const lines = [0, ...wts.map((w) => (acc += w) * W.len / sum)];
    const bays = skeleton(W, lines, { beams: [[F2 - 0.4, F2], ...upperBeams] });
    const G = { 9: "nwnwww-nwwwn", 8: "nwnwww-wwwwn", 7: "nwnwww--wwwn", 6: "nwnwww-wwwwn", 5: "nw---------n", 4: "n------s-sss", 3: "nw-w-s-----n", 2: "-------s----" };
    const A = "221222012221";                                      // attic windows in each bay
    bays.forEach(([a, b], i) => {
      for (let k = 2; k <= 9; k++) {
        const t = G[k][i], y = k === 2 ? F2 : F(k), y1 = k === 2 ? F3 : y + W1;
        const holes = t === "w" ? wide(a, b) : t === "n" ? one(a, b, Math.min(1.15, b - a - 0.1)) : t === "s" ? one(a, b, 1.2) : [];
        const h1 = k === 2 ? 8.2 : y1, h0 = h1 - (t === "s" ? 1.35 : 2.1);
        cell(P, a, b, y, y1, holes, h0, h1);
        if (t === "-" && rnd() < 0.55) box("concrete", P, a + 0.15, b - 0.15, y1 - 2.2, y1 - 0.02, IN, IN + 0.05, rgb(pick([PANEL, FRAME, "#b5b0a4"]), 0.93 + rnd() * 0.1));    // a filled-in window
      }
      const n = +A[i]; cell(P, a, b, F10, PAR, n ? several(a, b, n, Math.min(1.25, (b - a - 0.5) / n), 0.45) : [], F10 + 1.05, F10 + 2.65, { wall: FRAME, mat: "concrete" });
      if (i === 0 || i === 6 || i === 8) cell(P, a, b, 0, F2 - 0.4, wide(a, b), 0.03, i ? 2.9 : 3.7, { fill: (Q, u0, u1, v0, v1) => { rollDoor(Q, u0, u1, v0, v1, GL, i ? "#4a4d50" : "#a5a49c"); reveal(Q, u0, u1, v0, v1, GL, FRAME); } });
      else cell(P, a, b, 0, F2 - 0.4, [], 0, 0);
    });
    band(W, 0, W.len, F3, lines); band(W, 0, W.len, F10, lines);
    coping(W);
  }

  // ---- the roof ----
  if (belowGrade) { // a slab just under grade: seen from the west, it hides the river wall's bushes and rubble
    const t = B.plain, k = rgb("#6f6b63");
    for (let i = 0; i + 1 < RING.length; i++) for (const q of [[0, 0], RING[i + 1], RING[i]]) { t.p.push(q[0], -0.08, q[1]); t.n.push(0, 1, 0); t.u.push(0, 0); t.c.push(...k); }
  }
  { // the deck, as a fan of triangles from the middle
    const t = B.roof, c = [0, 0], k = rgb("#dcdad3");
    for (let i = 0; i + 1 < RING.length; i++) for (const q of [c, RING[i + 1], RING[i]]) { t.p.push(q[0], DECK, q[1]); t.n.push(0, 1, 0); t.u.push(q[0] / 24, q[1] / 24); t.c.push(...k); }
  }
  // the middle penthouse's frame: u across it (to the east), o along it (to the south), parallel to Lumber St
  const S = [-0.2688, 0.9632], X = [0.9632, 0.2688];
  const R = (u, y, o) => [0.1 + X[0] * u + S[0] * o, y, X[1] * u + S[1] * o];
  const Q = (u, y, o) => R(u, y, o);
  // boxes on the roof: u and o centers, sizes; all but the bottom
  const unit = (m, u, o, w, d, y0, y1, color) => box(m, Q, u - w / 2, u + w / 2, y0, y1, o - d / 2, o + d / 2, rgb(color), "flrtk");
  const north = -33.3, south = 37.9;                               // its ends, along o
  {
    const top = DECK + 2.45, hw = 2.9, wallC = "#c3bfb4";
    unit("concrete", 0, (north + 6.8 + south) / 2, hw * 2, south - north - 6.8, DECK, top, wallC);
    unit("concrete", 0.3, north + 3.4, hw * 2 + 1.2, 6.8, DECK, DECK + 3.7, "#b9b3a6");            // the taller box at the north end
    unit("roof", 0.3, north + 3.4, hw * 2 + 0.7, 6.3, DECK + 3.7, DECK + 3.76, "#cfcdc6");
    unit("metal", 0.6, north + 3.2, 2.6, 2.2, DECK + 3.76, DECK + 4.9, "#9a9c9b");
    unit("roof", 0, (north + 7 + south - 0.2) / 2, hw * 2 - 0.5, south - north - 7.4, top, top + 0.06, "#b3b1ab");     // its gravel-gray top
    for (const e of [-1, 1]) unit("concrete", e * (hw - 0.13), (north + 6.8 + south) / 2, 0.26, south - north - 6.8, top, top + 0.35, "#cbc7bc");
    // equipment along it, thick on the ground in the aerial: ducts, condensers, curbs and pipes (each one's shape assumed)
    let o = north + 8; const y = top + 0.06;
    while (o < south - 2.5) {
      const d = 1.2 + rnd() * 2.2, t = rnd();
      if (t < 0.35) { unit("metal", -1.1, o + d / 2, 1.6, d, y, y + 0.7 + rnd() * 0.7, pick(["#9ea1a0", "#b4b5b0", "#85898a"])); unit("metal", 1.1, o + d / 2, 1.1, d * 0.7, y, y + 0.5 + rnd() * 0.5, "#a9aba8"); }
      else if (t < 0.65) { for (const u of [-1.5, 0, 1.5]) if (rnd() < 0.8) { unit("metal", u, o + d / 2, 0.95, 0.95, y, y + 0.95, "#a7aaa8"); fan(u, o + d / 2, 0.36, y + 0.96); } }
      else if (t < 0.85) unit("plain", 0.4, o + d / 2, 3.4, d * 0.8, y, y + 0.35, pick(["#77756f", "#8b8880"]));
      else unit("concrete", -0.3, o + d / 2, 2.4, d, y, y + 1.3, "#aaa497");
      o += d + 0.35 + rnd() * 0.9;
    }
    unit("metal", 2.1, (north + 9 + south - 2) / 2, 0.45, south - north - 12, y, y + 0.42, "#94989a"); unit("metal", -2.25, (north + 10 + south - 4) / 2, 0.16, south - north - 15, y, y + 0.22, "#b8b6ae");
    // doors out to the roof
    for (const o2 of [-12, 9]) { box("plain", (u, y2, w) => R(-hw + 0 - w, y2, o2 + u), 0, 1.0, DECK, DECK + 2.1, 0, 0.05, rgb("#5b5f60"), "ftlr"); }
  }
  // a dark fan disc, lying flat
  function fan(u, o, r, y) { for (let i = 0; i < 4; i++) { const p = (a) => R(u + Math.cos(a) * r, y, o + Math.sin(a) * r), a = i * Math.PI / 2, q = p(a + Math.PI / 4 * 2), m = p(a + Math.PI / 4), c = R(u, y, o); quad("plain", c, q, m, p(a), rgb("#33373a")); } }
  // places on the roof in local x, z -> the penthouse's frame
  const at = (x, z) => { const dx = x - 0.1; return [dx * X[0] + z * X[1], dx * S[0] + z * S[1]]; };
  // the five big square units west of the penthouse, on curbs, each with two fans on its south side (LiDAR, aerial)
  for (const [x, z] of [[-7.5, -19.8], [-25.4, -6.7], [-12, -3.4], [-28.8, 17], [-15.8, 22]]) {
    const [u, o] = at(x, z);
    unit("plain", u, o, 3.3, 3.3, DECK, DECK + 0.4, "#8f8c84"); unit("metal", u, o, 3.0, 3.0, DECK + 0.4, DECK + 1.65, "#cdc9bc");
    unit("metal", u, o - 0.55, 3.1, 1.7, DECK + 1.65, DECK + 1.75, "#b7b2a4");
    for (const e of [-0.75, 0.75]) fan(u + e, o + 0.95, 0.48, DECK + 1.67);
    unit("metal", u + 2.0, o, 0.9, 0.6, DECK, DECK + 0.7, "#9fa19f");
  }
  // small condensers, vents and hatches where the aerial shows marks (their shapes assumed)
  for (const [x, z, w, d, h] of [[35.3, -29.3, 1.8, 1.8, 1.1], [20.6, -26, 2.2, 1.2, 0.5], [19.8, -8.4, 1, 1, 1], [21.3, -8.4, 1, 1, 1], [17.4, -5.2, 1, 1, 1], [20.1, -4.6, 1, 2.6, 1.3], [11.6, 7.8, 0.7, 0.7, 0.9],
    [10.6, 16.3, 1.6, 1.2, 0.8], [13, 15, 0.8, 0.8, 0.6], [8, 27, 1.2, 1.8, 1], [9.4, 31.2, 1, 1, 0.8], [16, -19.4, 0.6, 0.6, 0.8], [-21.6, 17.8, 0.9, 0.9, 0.8], [-19.8, 17.4, 0.7, 0.7, 0.6], [-30.8, -0.3, 0.7, 1.1, 0.7],
    [-7.8, -25.6, 0.5, 0.5, 0.6], [-13.2, -18.6, 1, 1, 1], [-12, -17.2, 1, 1, 1], [-14, -16.8, 1, 1, 1], [-12.6, -20, 0.8, 0.8, 0.9]]) {
    const [u, o] = at(x, z); unit("metal", u, o, w, d, DECK, DECK + h, pick(["#a6a9a7", "#bdbcb6", "#8d9091"])); if (w === 1 && d === 1) fan(u, o, 0.36, DECK + h + 0.02);
  }
  // pipe runs from the condensers to the penthouse, and a duct along its east side
  { const [u, o] = at(-11, -17.4); unit("metal", (u - 2.9) / 2, o, Math.abs(u + 2.9), 0.14, DECK + 0.15, DECK + 0.3, "#8a8d8e"); unit("metal", (u - 2.9) / 2, o + 3.1, Math.abs(u + 2.9), 0.14, DECK + 0.15, DECK + 0.3, "#8a8d8e"); unit("metal", 4.3, -3.5, 0.6, 11.5, DECK + 0.1, DECK + 0.6, "#a2a5a5"); }

  // ---- one mesh per material ----
  const root = new THREE.Group(); root.name = "329-west-18th";
  const [dx, dz] = shift(origin); root.position.set(dx, 0, dz);
  for (const k in M) {
    const b = B[k]; if (!b.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3));
    const m = new THREE.Mesh(g, M[k]); m.name = `329-west-18th-${k}`; m.castShadow = m.receiveShadow = true; root.add(m);
  }
  return root;
}
