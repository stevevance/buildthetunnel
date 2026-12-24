/*
 * 55 East Jackson, the Continental Center (later part of CNA Center), Jackson Blvd and Wabash Ave, the Loop, Chicago.
 * Office building by C. F. Murphy Associates (Jacques Brownson and James Ferris), built 1961-62; a Chicago Landmark since
 * 2012. Steel frame with 42-foot bays, painted black at first, red in the 1970s and charcoal gray today.
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 147078399 (tower, the bridges to its two neighbors) and its building:part ways 1268173408 to
 * 1268173418. It does NOT replace way 124865485, 333 S Wabash, which its low south link touches.
 *
 * Where the numbers come from (full list in 55-e-jackson.md):
 *   - Published, the City's landmark report: 42-foot bays, 4 by 3; 8 windows a bay; 12-foot floors; the ground floor plan.
 *   - Measured, 2022 LiDAR: roof 97.4 m, penthouse 104.0, equipment wells 92.3, east link's roof 92.3, south link's 14.3.
 *   - Measured from the report's photos (+-0.4 m): 21 rows of windows, sills, the arcade's soffit at 5.15 m, the crown.
 *   - Measured, Cook County's 2025 orthophoto (+-0.4 m): the wells, ten cooling units, penthouse, rails and vents.
 *   - OpenStreetMap: position and the links' outlines.
 *   - Assumed: recess depths, which blinds are drawn, penthouse walls, what stands in the wells beside the cooling units.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level.
 * It needs a DOM with <canvas>: the textures are painted in code. No signs, and no 'L' on Wabash.
 */
export const E_JACKSON_55_CENTRE = [-87.625559, 41.877960];
export const E_JACKSON_55_BBOX = [-87.625975, 41.877712, -87.625210, 41.878182];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.877960 * Math.PI / 180);
const TURN = 0.0225;                     // the street grid's turn here, radians
const MID = [-2.68, -4.13];              // the middle of the tower, metres from the center

/* The plan in the building's own frame: u east from the west face, v south from the north face. */
const BAY = 12.8, COL = 1.0;             // 42-foot bays; columns 1 m square
const W = 4 * BAY + COL, V = 3 * BAY + COL;
const LINK = { u0: 13.3, v1: 50.72, roof: 14.3 };                      // the low link to 333 S Wabash
const BRIDGE = { u1: W + 5.0, v0: 3.4, v1: 34.2, roof: 92.3 };         // the tall link to 310 S Michigan
/* Heights */
const PITCH = 3.658, PANE = 2.45, SILL1 = 80.2;
const Y = { soffit: 5.15, louver0: SILL1 + PANE + 1.2, louver1: 96.6, parapet: 97.8, deck: 97.4, well: 92.3, pent: 104.0 };
/* Every row of windows, bottom to top: [sill, head]. The second floor's are taller. */
const ROWS = [[6.4, SILL1 - 19 * PITCH - 1.2]];
for (let i = 19; i >= 0; i--) ROWS.push([SILL1 - i * PITCH, SILL1 - i * PITCH + PANE]);

/* A point of the plan as metres from the center. */
const place = (u, v) => { const a = u - W / 2, b = v - V / 2, c = Math.cos(TURN), s = Math.sin(TURN); return [MID[0] + a * c + b * s, MID[1] - a * s + b * c]; };
/* The outline replaced: the tower and both links, clockwise from the north-west corner. */
const OUTLINE = [[0, 0], [W, 0], [W, BRIDGE.v0], [BRIDGE.u1, BRIDGE.v0], [BRIDGE.u1, BRIDGE.v1], [W, BRIDGE.v1], [W, LINK.v1], [LINK.u0, LINK.v1], [LINK.u0, V], [0, V], [0, 0]].map(([u, v]) => place(u, v));

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function eJackson55BuildingFootprints(origin = E_JACKSON_55_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [OUTLINE.flatMap(([x, z]) => [(E_JACKSON_55_CENTRE[0] + x / M_LON - origin[0]) * k, (origin[1] - (E_JACKSON_55_CENTRE[1] - z / M_LAT)) * M_LAT])];
}

export function buildEJackson55({ THREE, origin = E_JACKSON_55_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A repeating texture that covers w x h metres, painted by paint(context, px). */
  const tile = (px, w, h, paint) => {
    const c = document.createElement("canvas"); c.width = c.height = px; paint(c.getContext("2d"), px);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Horizontal louver blades: a lit edge over a dark gap. */
  const louvers = (lit, gap) => (g, px) => { g.fillStyle = lit; g.fillRect(0, 0, px, px); g.fillStyle = gap; for (let i = 0; i < 4; i++) g.fillRect(0, (i + 0.52) * px / 4, px, px * 0.12); };
  /* Faint blotches, so big flat surfaces don't look like plastic. */
  const blotch = (base, tones, n, size) => (g, px) => {
    g.fillStyle = base; g.fillRect(0, 0, px, px); g.globalAlpha = 0.22;
    for (let i = 0; i < n; i++) { g.fillStyle = tones[i % tones.length]; g.fillRect(hash(i) * px, hash(i + 900) * px, size * (0.4 + hash(i + 40)), size * (0.4 + hash(i + 77))); }
    g.globalAlpha = 1;
  };
  const flat = (color, roughness = 0.85, more = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...more });
  const tex = (map, roughness = 0.9) => new THREE.MeshStandardMaterial({ map, roughness, metalness: 0 });
  const mats = {
    /* the painted steel: columns, then the spandrels, a touch darker */
    steel: tex(tile(256, 11, 11, blotch("#80858a", ["#787d81", "#888d92", "#7b8085"], 70, 40)), 0.75),
    spandrel: tex(tile(256, 9, 9, blotch("#73787d", ["#6b7075", "#7b8085", "#6f7479"], 70, 40)), 0.75), rib: flat("#5b6064", 0.8),
    mullion: flat("#a9aca8", 0.6, { metalness: 0.15 }),
    /* gray-tinted glass: clear, with a lit ceiling behind, and with blinds drawn */
    glass: flat("#394144", 0.5), glassMid: flat("#4a5353", 0.5), blind: flat("#626a65", 0.6), blindPale: flat("#737b75", 0.6),
    louver: tex(tile(64, 1, 0.8, louvers("#34383a", "#1d2022"))), vent: tex(tile(64, 1, 0.6, louvers("#8c908e", "#55595a"))),
    lobby: flat("#2f393b", 0.5), lobbyPale: flat("#5a6460", 0.6), frame: flat("#25282a", 0.7), granite: flat("#9a8b78", 0.8), soffit: tex(tile(64, 1.2, 1.2, louvers("#bdb4a4", "#a59c8d"))),
    deck: tex(tile(512, 26, 26, (g, px) => { blotch("#b9b8aa", ["#a8a796", "#c8c7ba", "#a3a38e", "#b1b19c"], 90, 60)(g, px); g.fillStyle = "rgba(120,120,104,0.28)"; for (let i = 0; i < 13; i++) g.fillRect(0, i * px / 13, px, 1.5); })),
    lowRoof: tex(tile(256, 12, 12, blotch("#8e8f83", ["#7d7e72", "#9c9d91", "#85867a"], 120, 24))),
    coping: flat("#c3c6c3", 0.65), rail: flat("#4b4a46", 0.8), white: flat("#d3d7d5", 0.75), metal: flat("#969b9b", 0.7), dark: flat("#25282a", 0.9), wellFloor: flat("#6d6f69", 0.95), pent: flat("#8d9290", 0.8),
    grate: tex(tile(64, 0.7, 40, (g, px) => { g.fillStyle = "#5e6462"; g.fillRect(0, 0, px, px); g.fillStyle = "#b5bab6"; g.fillRect(0, 0, px * 0.62, px); })),
    oldRed: flat("#8f4034", 0.85), bulkhead: flat("#bcc4c8", 0.7), yellow: flat("#b8863a", 0.85),
    paver: tex(tile(256, 6, 6, (g, px) => { blotch("#aaa194", ["#9c9386", "#b6ada0"], 90, 30)(g, px); g.fillStyle = "#8d8579"; for (let i = 0; i < 4; i++) { g.fillRect(0, i * px / 4, px, 2); g.fillRect(i * px / 4, 0, 2, px); } })),
    asphalt: flat("#55564f", 0.95), leafA: flat("#4f7036", 0.95), leafB: flat("#64853f", 0.95),
  };

  /* ---------- geometry, gathered into one bin per material ---------- */
  const bins = Object.fromEntries(Object.keys(mats).map((k) => [k, { p: [], n: [], t: [] }]));
  /* One triangle; it is flipped, if need be, to face the way "face" points. */
  const tri = (m, a, b, c, face) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const l = Math.hypot(...n); if (l < 1e-9) return;
    n = n.map((q) => q / l); if (face && n[0] * face[0] + n[1] * face[1] + n[2] * face[2] < 0) { [b, c] = [c, b]; n = n.map((q) => -q); }
    const g = bins[m], up = Math.abs(n[1]) > 0.7, side = Math.abs(n[0]) > 0.7;
    for (const q of [a, b, c]) { g.p.push(...q); g.n.push(...n); g.t.push(...(up ? [q[0], q[2]] : side ? [q[2], q[1]] : [q[0], q[1]])); }
  };
  const quad = (m, a, b, c, d, face) => { tri(m, a, b, c, face); tri(m, a, c, d, face); };
  /* A flat rectangle at height y. */
  const plate = (m, u0, u1, v0, v1, y, up = true) => quad(m, [u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1], [0, up ? 1 : -1, 0]);
  /* A box; skip names the sides left out (n, s, e, w, t, b). The bottom is drawn only when asked for. */
  const box = (m, u0, u1, y0, y1, v0, v1, { skip = "", bottom = false, top = m } = {}) => {
    if (!skip.includes("w")) quad(m, [u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0], [-1, 0, 0]);
    if (!skip.includes("e")) quad(m, [u1, y0, v0], [u1, y0, v1], [u1, y1, v1], [u1, y1, v0], [1, 0, 0]);
    if (!skip.includes("n")) quad(m, [u0, y0, v0], [u1, y0, v0], [u1, y1, v0], [u0, y1, v0], [0, 0, -1]);
    if (!skip.includes("s")) quad(m, [u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1], [0, 0, 1]);
    if (!skip.includes("t")) plate(top, u0, u1, v0, v1, y1);
    if (bottom) plate(m, u0, u1, v0, v1, y0, false);
  };
  /* A low wall round a rectangle, t thick, inside its edge. */
  const curb = (m, u0, u1, v0, v1, y0, y1, t) => { box(m, u0, u1, y0, y1, v0, v0 + t); box(m, u0, u1, y0, y1, v1 - t, v1); box(m, u0, u0 + t, y0, y1, v0 + t, v1 - t, { skip: "ns" }); box(m, u1 - t, u1, y0, y1, v0 + t, v1 - t, { skip: "ns" }); };
  /* A round tube or disc on a vertical axis. */
  const drum = (m, u, v, r, y0, y1, top = m, seg = 16) => {
    for (let i = 0; i < seg; i++) { const a = i / seg * 2 * Math.PI, b = (i + 1) / seg * 2 * Math.PI, A = [u + r * Math.cos(a), v + r * Math.sin(a)], B = [u + r * Math.cos(b), v + r * Math.sin(b)];
      quad(m, [A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)]); tri(top, [u, y1, v], [A[0], y1, A[1]], [B[0], y1, B[1]], [0, 1, 0]); } };

  /* ---------- the walls ---------- */
  /*
   * A wall is described along "a" (metres along it) and "d" (metres out from the column face; negative is inward).
   * Each side turns (a, y, d) into a point, and knows which way is out and which way a runs.
   */
  const alongV = (u, k) => ({ at: (a, y, d) => [u + k * d, y, a], out: [k, 0, 0], run: [0, 0, 1] });
  const alongU = (v, k) => ({ at: (a, y, d) => [a, y, v + k * d], out: [0, 0, k], run: [1, 0, 0] });
  const SIDES = { w: alongV(0, -1), e: alongV(W, 1), n: alongU(0, -1), s: alongU(V, 1), linkW: alongV(LINK.u0, -1), linkE: alongV(W, 1), bridgeN: alongU(BRIDGE.v0, -1), bridgeS: alongU(BRIDGE.v1, 1) };
  /* A flat panel on a wall, and a bar that stands out from depth d0 to d1; ends, over and under say which edges to draw. */
  const panel = (s, m, a0, a1, y0, y1, d) => quad(m, s.at(a0, y0, d), s.at(a1, y0, d), s.at(a1, y1, d), s.at(a0, y1, d), s.out);
  const bar = (s, m, a0, a1, y0, y1, d0, d1, { ends = false, over = false, under = false } = {}) => {
    panel(s, m, a0, a1, y0, y1, d1);
    if (ends) for (const [a, k] of [[a0, -1], [a1, 1]]) quad(m, s.at(a, y0, d0), s.at(a, y0, d1), s.at(a, y1, d1), s.at(a, y1, d0), s.run.map((q) => q * k));
    if (over) quad(m, s.at(a0, y1, d0), s.at(a1, y1, d0), s.at(a1, y1, d1), s.at(a0, y1, d1), [0, 1, 0]);
    if (under) quad(m, s.at(a0, y0, d0), s.at(a1, y0, d0), s.at(a1, y0, d1), s.at(a0, y0, d1), [0, -1, 0]);
  };
  const GLASS = -0.34, SPAN = -0.14, MULL = -0.22;
  let seed = 1;
  /* A window's glass: blinds are drawn in runs, so neighbors often match. */
  const pane = () => { const r = hash(Math.floor(seed / 3)) * 0.7 + hash(seed + 4000) * 0.3; seed++; return r < 0.26 ? "glass" : r < 0.5 ? "glassMid" : r < 0.78 ? "blind" : "blindPale"; };
  /*
   * One bay between two columns: n windows across. Rows of glass (or louvers) with the spandrel girders between them,
   * from y0 up to y1. a0 and a1 are the columns' inner edges.
   */
  const bay = (s, a0, a1, n, rows, y0, y1, fill = pane) => {
    const step = (a1 - a0) / n; let below = y0;
    /* one spandrel, with the thin upright ribs that cover the plate joints, two windows apart */
    const girder = (b, t) => { bar(s, "spandrel", a0, a1, b, t, GLASS, SPAN, { over: true, under: true });
      for (let i = 2; i < n; i += 2) bar(s, "rib", a0 + i * step - 0.035, a0 + i * step + 0.035, b, t, SPAN, SPAN + 0.07, { ends: true }); };
    /* each row: the girder under it, its panes, then the pale metal frame round every pane */
    for (const [sill, head] of rows) { girder(below, sill);
      for (let i = 0; i < n; i++) panel(s, fill(), a0 + i * step, a0 + (i + 1) * step, sill, head, GLASS);
      for (let i = 0; i <= n; i++) { const w = i % n ? 0.05 : 0.04, m = a0 + i * step + (i === 0 ? w : i === n ? -w : 0); bar(s, "mullion", m - w, m + w, sill, head, GLASS, MULL, { ends: i > 0 && i < n }); }
      for (const y of [sill, head - 0.08]) bar(s, "mullion", a0, a1, y, y + 0.08, GLASS, MULL - 0.03, { over: y === sill, under: y !== sill });
      below = head; }
    girder(below, y1);
  };
  /* The two mechanical floors at the top: dark louvers behind thin uprights, no girders across. */
  const crown = (s, a0, a1, n) => { const step = (a1 - a0) / n;
    panel(s, "louver", a0, a1, Y.louver0, Y.louver1, GLASS - 0.1);
    for (let i = 1; i < n; i++) bar(s, "mullion", a0 + i * step - 0.055, a0 + i * step + 0.055, Y.louver0, Y.louver1, GLASS - 0.1, MULL, { ends: true });
    bar(s, "spandrel", a0, a1, Y.louver1, Y.parapet - 0.25, GLASS - 0.1, SPAN, { under: true });
    for (let i = 2; i < n; i += 2) bar(s, "rib", a0 + i * step - 0.035, a0 + i * step + 0.035, Y.louver1, Y.parapet - 0.25, SPAN, SPAN + 0.07, { ends: true }); };

  /* the four sides: 4 bays on Jackson and the south, 3 on Wabash and the alley */
  for (const key of ["n", "s", "w", "e"]) { const s = SIDES[key], count = key === "n" || key === "s" ? 4 : 3;
    for (let i = 0; i < count; i++) { const a0 = i * BAY + COL, a1 = (i + 1) * BAY;
      /* the south link covers the lowest rows of three bays, and the bridge covers the alley side's middle bay */
      const covered = key === "s" && i > 0 ? LINK.roof : key === "e" && i === 1 ? 90 : 0, rows = ROWS.filter((r) => r[0] > covered);
      if (rows.length) bay(s, a0, a1, 8, rows, covered ? LINK.roof - 0.2 : Y.soffit, Y.louver0); crown(s, a0, a1, 8); } }
  /* the columns: outside ones run from the sidewalk to the roof, as whole square posts */
  for (let i = 0; i <= 4; i++) for (let j = 0; j <= 3; j++) { if (i % 4 && j % 3) continue; box("steel", i * BAY, i * BAY + COL, 0.1, Y.parapet - 0.25, j * BAY, j * BAY + COL, { skip: "t" }); }
  /* the thin pale coping, just past the columns */
  curb("coping", -0.07, W + 0.07, -0.07, V + 0.07, Y.parapet - 0.25, Y.parapet, 0.5);
  box("coping", -0.07, W + 0.07, Y.parapet - 0.25, Y.parapet - 0.2, -0.07, V + 0.07, { skip: "nsewt", bottom: true });
  curb("spandrel", 0.35, W - 0.35, 0.35, V - 0.35, Y.deck, Y.parapet - 0.27, 0.08);

  /* ---------- the low link to 333 S Wabash: two floors of the same wall over the garage ramp ---------- */
  const lowRows = ROWS.slice(0, 2), LV = LINK.v1 - 0.02;
  for (const key of ["linkW", "linkE"]) { const s = SIDES[key]; bay(s, V + 0.02, LV - 0.45, 8, lowRows, Y.soffit, LINK.roof + 0.1); bar(s, "steel", LV - 0.45, LV, 0.1, LINK.roof + 0.1, GLASS, 0, { ends: true }); }
  plate("lowRoof", LINK.u0 + 0.3, W - 0.3, V, LV - 0.2, LINK.roof - 0.05);
  box("coping", LINK.u0 - 0.03, LINK.u0 + 0.35, LINK.roof + 0.1, LINK.roof + 0.28, V + 0.02, LV, { bottom: true }); box("coping", W - 0.35, W + 0.03, LINK.roof + 0.1, LINK.roof + 0.28, V + 0.02, LV, { bottom: true }); box("coping", LINK.u0 + 0.35, W - 0.35, LINK.roof - 0.05, LINK.roof + 0.28, LV - 0.25, LV);
  /* its plain back, against 333 S Wabash */
  quad("spandrel", [LINK.u0 + 0.34, Y.soffit, LV - 0.05], [W - 0.34, Y.soffit, LV - 0.05], [W - 0.34, LINK.roof - 0.05, LV - 0.05], [LINK.u0 + 0.34, LINK.roof - 0.05, LV - 0.05], [0, 0, 1]);
  /* drains and small vents on its roof, assumed */
  for (const u of [20, 32.5, 44]) { box("metal", u, u + 0.7, LINK.roof - 0.05, LINK.roof + 0.55, 44.2, 44.9); drum("rail", u + 4, 47.2, 0.2, LINK.roof - 0.05, LINK.roof + 0.05, "rail", 8); }

  /* ---------- the tall link over the alley to 310 S Michigan ---------- */
  const highRows = [...ROWS, [Y.louver0, 86.6], [87.8, 91.3]];
  for (const key of ["bridgeN", "bridgeS"]) bay(SIDES[key], W + 0.02, BRIDGE.u1, 4, highRows, Y.soffit, BRIDGE.roof, () => "louver");
  quad("spandrel", [BRIDGE.u1, Y.soffit, BRIDGE.v0], [BRIDGE.u1, Y.soffit, BRIDGE.v1], [BRIDGE.u1, BRIDGE.roof - 0.05, BRIDGE.v1], [BRIDGE.u1, BRIDGE.roof - 0.05, BRIDGE.v0], [1, 0, 0]);
  plate("deck", W, BRIDGE.u1 - 0.25, BRIDGE.v0 + 0.25, BRIDGE.v1 - 0.25, BRIDGE.roof - 0.05); plate("soffit", W, BRIDGE.u1, BRIDGE.v0 + 0.3, BRIDGE.v1 - 0.3, Y.soffit, false);
  for (const [v0, v1] of [[BRIDGE.v0, BRIDGE.v0 + 0.36], [BRIDGE.v1 - 0.36, BRIDGE.v1]]) box("coping", W + 0.02, BRIDGE.u1, BRIDGE.roof, BRIDGE.roof + 0.22, v0, v1, { skip: "w" });
  box("coping", BRIDGE.u1 - 0.3, BRIDGE.u1, BRIDGE.roof - 0.05, BRIDGE.roof + 0.22, BRIDGE.v0 + 0.36, BRIDGE.v1 - 0.36, { skip: "ns" });

  /* ---------- street level: the arcade, and the glass ground floor set back behind it ---------- */
  box("paver", 0, W, 0, 0.12, 0, V + 2.6); box("asphalt", 0, W, 0, 0.1, V + 2.6, LV, { skip: "n" });
  plate("soffit", 0.3, W - 0.3, 0.3, V - 0.3, Y.soffit + 0.03, false); plate("soffit", LINK.u0 + 0.3, W - 0.3, V - 0.3, LV, Y.soffit + 0.03, false);
  /* the ground floor's outline, from the City's plan: glass, then the granite service core out to the alley */
  const LOBBY = [[6.5, 4.2], [48.1, 4.2], [48.1, 12.9], [52.0, 12.9], [52.0, 24.1], [39.4, 24.1], [39.4, 37.7], [6.5, 37.7], [6.5, 4.2]];
  /* each length of wall: the panes between slim uprights about 3.2 m apart, a base and a head */
  for (let i = 0; i < 8; i++) { const [p, q] = [LOBBY[i], LOBBY[i + 1]], len = Math.hypot(q[0] - p[0], q[1] - p[1]), run = [(q[0] - p[0]) / len, 0, (q[1] - p[1]) / len], out = [run[2], 0, -run[0]], solid = i > 1 && i < 6;
    const s = { at: (a, y, d) => [p[0] + run[0] * a + out[0] * d, y, p[1] + run[2] * a + out[2] * d], out, run };
    if (solid) { panel(s, i === 5 ? "spandrel" : "granite", 0, len, 0.12, Y.soffit, 0); continue; }
    const n = Math.round(len / 3.2), step = len / n;
    for (let k = 0; k < n; k++) { panel(s, hash(k + i * 31) < 0.28 ? "lobbyPale" : "lobby", k * step, (k + 1) * step, 0.12, Y.soffit, 0); bar(s, "frame", k * step - 0.06, k * step + 0.06, 0.12, Y.soffit, 0, 0.13, { ends: true }); }
    bar(s, "frame", 0, len, 0.12, 0.34, 0, 0.08, { over: true }); bar(s, "frame", 0, len, Y.soffit - 0.25, Y.soffit, 0, 0.08, { under: true }); bar(s, "frame", 0, len, 2.75, 2.87, 0, 0.09, { over: true, under: true }); }
  /* two revolving doors and two plain ones on Jackson */
  for (const u of [21.5, 31.2]) { drum("lobby", u, 4.2, 1.05, 0.12, 2.6, "frame", 18); drum("metal", u, 4.2, 1.13, 2.6, 2.9, "metal", 18); }
  for (const u of [18.4, 34.3]) { box("metal", u - 1.15, u + 1.15, 0.12, 2.7, 4.0, 4.18, { skip: "s" }); box("glassMid", u - 1.05, u - 0.05, 0.22, 2.6, 3.94, 4.0, { skip: "s" }); box("glassMid", u + 0.05, u + 1.05, 0.22, 2.6, 3.94, 4.0, { skip: "s" }); }
  /* the garage ramp under the low link: its dark mouth, side rails, and the glass wall at its far end */
  plate("dark", 17, 39.3, V + 3.2, 48.9, 0.16); box("lobby", 39.4, 39.6, 0.1, Y.soffit, V - 1.7, LV, { skip: "tns" });
  for (const v of [V + 3.0, 49.1]) { box("rail", 11, 39.3, 1.05, 1.12, v - 0.04, v + 0.04, { bottom: true, skip: "e" }); for (let u = 11; u < 39; u += 1.4) box("rail", u, u + 0.06, 0.12, 1.05, v - 0.03, v + 0.03, { skip: "t" }); }
  /* two planters by the Wabash curb, where the aerial shows them, with low shrubs */
  const ico = new THREE.IcosahedronGeometry(1, 1).toNonIndexed().attributes.position;
  /* a rough ball of leaves */
  const ball = (m, u, y, v, r) => { const at = (i) => { const x = ico.getX(i), q = ico.getY(i), z = ico.getZ(i), k = r * (0.85 + 0.28 * hash(Math.round(x * 50) * 3 + Math.round(q * 50) * 7 + Math.round(z * 50) * 11 + v * 5)); return [u + x * k, y + q * k * 0.75, v + z * k]; };
    for (let i = 0; i < ico.count; i += 3) { const p = [at(i), at(i + 1), at(i + 2)]; tri(m, ...p, [p[0][0] + p[1][0] + p[2][0] - 3 * u, p[0][1] + p[1][1] + p[2][1] - 3 * y, p[0][2] + p[1][2] + p[2][2] - 3 * v]); } };
  for (const [v0, v1] of [[9.6, 13.8], [28.0, 35.4]]) { box("coping", -5.0, -3.6, 0, 0.45, v0, v1); for (let v = v0 + 0.6, i = 0; v < v1 - 0.3; v += 0.85, i++) ball(i % 3 ? "leafA" : "leafB", i % 2 ? -4.5 : -4.15, 0.6, v, 0.5 + 0.12 * hash(i + v0)); }

  /* ---------- the main roof ---------- */
  const D = Y.deck, NW_ = [13.0, 38.6, 2.6, 11.1], SW_ = [13.1, 38.0, 27.7, 36.1], i0 = 0.4, u9 = W - 0.4, v9 = V - 0.4;
  /* the deck, in pieces round the two equipment wells */
  plate("deck", i0, u9, i0, NW_[2], D); plate("deck", i0, NW_[0], NW_[2], NW_[3], D); plate("deck", NW_[1], u9, NW_[2], NW_[3], D); plate("deck", i0, u9, NW_[3], SW_[2], D);
  plate("deck", i0, SW_[0], SW_[2], SW_[3], D); plate("deck", SW_[1], u9, SW_[2], SW_[3], D); plate("deck", i0, u9, SW_[3], v9, D);
  /* each well: floor, louvered walls, a low curb, five cooling units and what stands round them */
  for (const [w, us, north] of [[NW_, [17.1, 20.1, 26.0, 31.7, 34.7], true], [SW_, [16.9, 19.9, 25.6, 31.4, 34.5], false]]) { const [a, b, c, d] = w, F = Y.well;
    plate("wellFloor", a, b, c, d, F);
    quad("vent", [a, F, c], [a, F, d], [a, D, d], [a, D, c], [1, 0, 0]); quad("vent", [b, F, c], [b, F, d], [b, D, d], [b, D, c], [-1, 0, 0]); quad("vent", [a, F, c], [b, F, c], [b, D, c], [a, D, c], [0, 0, 1]); quad("vent", [a, F, d], [b, F, d], [b, D, d], [a, D, d], [0, 0, -1]);
    box("metal", a - 0.12, a, D, D + 0.22, c - 0.12, d + 0.12); box("metal", b, b + 0.12, D, D + 0.22, c - 0.12, d + 0.12); box("metal", a, b, D, D + 0.22, c - 0.12, c, { skip: "ew" }); box("metal", a, b, D, D + 0.22, d, d + 0.12, { skip: "ew" });
    /* the pale grating along the well's outer side */
    const g0 = north ? c : d - 1.8, g1 = north ? c + 1.8 : d; plate("grate", a, b, g0, g1, D - 0.15); plate("dark", a, b, g0, g1, D - 0.3, false); box("metal", a, b, D - 0.3, D - 0.1, north ? g1 : g0 - 0.1, north ? g1 + 0.1 : g0, { skip: "ew" });
    /* the units: a white case on dark legs, and one big fan on top at the outer end */
    const vf = north ? 6.0 : 32.9, k0 = north ? 4.6 : 29.6, k1 = north ? 9.2 : 34.2;
    for (const u of us) { box("dark", u - 1.05, u + 1.05, F, 93.6, k0 + 0.2, k1 - 0.2, { skip: "t" }); box("white", u - 1.2, u + 1.2, 93.6, 96.5, k0, k1, { bottom: true });
      drum("metal", u, vf, 1.12, 96.5, 96.85, "dark", 20); drum("white", u, vf, 0.26, 96.85, 97.0, "white", 8);
      for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4 + 0.2, p = (r, q) => [u + r * Math.cos(q), 96.93, vf + r * Math.sin(q)]; quad("white", p(0.22, t - 0.25), p(1.08, t - 0.09), p(1.08, t + 0.09), p(0.22, t + 0.25), [0, 1, 0]); }
      /* the end of the case away from the fan steps down, with a dark vent */
      const e = north ? k1 : k0 - 0.9; box("metal", u - 1.0, u + 1.0, 93.2, 95.3, e, e + 0.9, { skip: north ? "n" : "s", bottom: true }); plate("dark", u - 0.75, u + 0.75, e + 0.2, e + 0.7, 95.36); }
    /* pipes along the units, crossbeams over the well, and the old red steel at its east end */
    const pv = north ? 10.4 : 28.3; box("metal", a + 0.6, b - 1.6, 93.9, 94.35, pv - 0.22, pv + 0.22, { bottom: true }); box("white", a + 0.6, b - 1.6, 94.7, 95.0, pv + 0.3, pv + 0.6, { bottom: true });
    for (const u of north ? [23.4, 33.2] : [18.4, 23.1, 32.9]) box("metal", u - 0.1, u + 0.1, D - 0.35, D - 0.04, c, d, { skip: "ns", bottom: true });
    box("oldRed", b - 0.9, b - 0.05, 93.0, D - 0.06, north ? 10.2 : 27.75, north ? 11.05 : 28.6); box("oldRed", b - 0.25, b - 0.05, D - 0.5, D - 0.3, c + 0.1, d - 0.1, { bottom: true });
    for (const u of [22.9, 28.9]) box("metal", u - 0.7, u + 0.7, F, 95.0, north ? 5.4 : 30.6, north ? 8.6 : 33.8);
    box("wellFloor", a + 0.4, a + 2.3, F, 94.2, north ? 5.2 : 29.0, north ? 9.6 : 33.4); }
  /* the elevator penthouse, with a flat metal roof, a door and vents */
  box("pent", 12.9, 30.9, D, Y.pent - 0.2, 11.2, 18.3, { top: "deck" }); quad("pent", [13.0, Y.well, 11.15], [30.9, Y.well, 11.15], [30.9, D, 11.15], [13.0, D, 11.15], [0, 0, -1]); curb("metal", 12.82, 30.98, 11.12, 18.38, Y.pent - 0.2, Y.pent, 0.2);
  for (let u = 14.4; u < 30; u += 1.5) for (const [v0, v1, k] of [[18.3, 18.36, "n"], [11.14, 11.2, "s"]]) box("rib", u - 0.03, u + 0.03, D, Y.pent - 0.2, v0, v1, { skip: k + "t" });
  for (const u of [17.0, 21.5, 26.0]) box("vent", u, u + 2.2, 101.0, 102.8, 18.3, 18.4, { skip: "n", bottom: true, top: "metal" }); box("dark", 28.2, 29.2, D, 99.6, 18.3, 18.42, { skip: "n" }); drum("dark", 22.1, 14.5, 0.16, Y.pent - 0.2, Y.pent + 0.2, "dark", 8);
  /* the pale bulkhead, the two round vents, and a small cart */
  box("bulkhead", 33.0, 36.6, D, 98.9, 20.2, 25.5); curb("metal", 32.93, 36.67, 20.13, 25.57, 98.78, 98.98, 0.15);
  for (const [u, v] of [[46.7, 19.9], [46.3, 24.3]]) { drum("metal", u, v, 0.42, D, D + 0.85, "metal", 16); drum("white", u, v, 0.66, D + 0.85, D + 1.2, "white", 16); }
  box("yellow", 47.4, 48.5, D, D + 0.75, 34.2, 35.0);
  /* a rounded rectangle's outline, and a low rail along a path */
  const loop = (u0, u1, v0, v1, r) => { const p = []; for (const [cu, cv, a] of [[u1 - r, v0 + r, -90], [u1 - r, v1 - r, 0], [u0 + r, v1 - r, 90], [u0 + r, v0 + r, 180]]) for (let i = 0; i <= 6; i++) { const t = (a + i * 15) * Math.PI / 180; p.push([cu + r * Math.cos(t), cv + r * Math.sin(t)]); } p.push(p[0]); return p; };
  const track = (p, w, y0, y1) => { for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], du = b[0] - a[0], dv = b[1] - a[1], l = Math.hypot(du, dv); if (l < 1e-6) continue; const n = [-dv / l * w / 2, du / l * w / 2], q = (c, k, y) => [c[0] + k * n[0], y, c[1] + k * n[1]];
    quad("rail", q(a, 1, y1), q(b, 1, y1), q(b, -1, y1), q(a, -1, y1), [0, 1, 0]); for (const k of [1, -1]) quad("rail", q(a, k, y0), q(b, k, y0), q(b, k, y1), q(a, k, y1), [n[0] * k, 0, n[1] * k]); } };
  /* the window-washing rig's two rails: round the west end, along both long sides, and a spur; sleepers between them */
  const rails = (inset, r) => { const p = []; const a = inset, b = V - inset, end = 49.2; p.push([end, a]); for (let i = 0; i <= 6; i++) { const t = (-90 - i * 15) * Math.PI / 180; p.push([a + r + r * Math.cos(t), a + r + r * Math.sin(t)]); } for (let i = 0; i <= 6; i++) { const t = (180 - i * 15) * Math.PI / 180; p.push([a + r + r * Math.cos(t), b - r + r * Math.sin(t)]); } p.push([end, b]); return p; };
  track(rails(0.85, 2.3), 0.13, D, D + 0.28); track(rails(2.05, 1.4), 0.13, D, D + 0.28);
  for (const v of [13.2, 14.6]) track([[2.1, v], [10.4, v]], 0.13, D, D + 0.28);
  for (let u = 4.6; u < 49.3; u += 2.23) for (const v of [0.92, V - 1.98]) box("rail", u - 0.05, u + 0.05, D, D + 0.2, v, v + 1.06, { skip: "ns" });
  for (let v = 4.4; v < V - 3.6; v += 2.23) box("rail", 0.92, 1.98, D, D + 0.2, v - 0.05, v + 0.05, { skip: "ew" }); for (let u = 4; u < 10.5; u += 2.1) box("rail", u - 0.05, u + 0.05, D, D + 0.2, 13.27, 14.53, { skip: "ns" });
  /* roof drains */
  for (const [u, v] of [[6.5, 8], [6.5, 31], [44, 8], [44, 31], [28, 23]]) drum("rail", u, v, 0.22, D, D + 0.07, "rail", 10);

  /* ---------- one mesh per material ---------- */
  const group = new THREE.Group(); group.name = "55-e-jackson";
  for (const [name, g] of Object.entries(bins)) { if (!g.p.length) continue; const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.t, 2));
    const mesh = new THREE.Mesh(geo, mats[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); }
  /* the building's frame: its north-west corner, turned with the street grid */
  const x0 = (E_JACKSON_55_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), z0 = (origin[1] - E_JACKSON_55_CENTRE[1]) * M_LAT, [nx, nz] = place(0, 0);
  group.position.set(x0 + nx, 0, z0 + nz); group.rotation.y = TURN;
  return group;
}
