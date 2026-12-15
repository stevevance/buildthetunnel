/*
 * The JW Marriott Chicago, 208 S LaSalle St / 151 W Adams St: the former Continental and Commercial National Bank
 * Building (D. H. Burnham & Co. and its successor Graham, Burnham & Co., 1914; turned into the hotel and offices in
 * 2010), filling the half block between LaSalle St (east), Adams St (north), Wells St (west) and Quincy St (south, here
 * a closed street beside the Federal Reserve). Made for Chicago Cityscape's Real-Time Development Map; standalone, not
 * in the film. A 21-storey cream granite and terra-cotta block: a granite base with a giant colonnade (columns in a
 * recessed loggia between solid corner pavilions) on LaSalle and Adams, a shaft of continuous piers with two windows
 * to a bay and rosette spandrels, an attic colonnade and the main cornice, a top storey, and taller end blocks on the
 * roof; a light court over the old banking hall's roof. Wells and Quincy are drawn plainer (piers and windows, no
 * colonnades, shallow bands for cornices). The Adams St hotel canopy, the sidewalks to the curbs and ornamental street
 * lamps on LaSalle and Adams are drawn; no street trees (none in the photos or OSM) and no parking.
 *
 * Coordinates: local metres, x east, y up, z south, about JW_MARRIOTT_CENTRE; correct for any origin. y = 0 is the
 * sidewalk grade, 180.87 m NAVD88 (2022 Cook County LiDAR bare earth, 180.5-181.0 round the block); the sidewalks are
 * a 0.15 m slab whose outer edges are the curbs. The street grid here is turned 1.1 degrees clockwise from true north
 * (fit to the OSM footprint, every edge within 0.4 m); the model is built in that "grid frame" (u east, w south, about
 * the centre) and turned to fit.
 *
 * MEASURED
 *   - Footprint, OSM way 64888193 (208 South LaSalle Street), its outer rectangle in the grid frame: u -48.8 to 48.4,
 *     w -24.6 to 24.9, i.e. 97.2 m (Adams and Quincy) by 49.5 m (LaSalle and Wells).
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM minus DTM on a 2.5 m grid; model-library/jw-marriott/refs/lidar-grid.csv):
 *     main roof 84.0 m (the four bars round the light court, medians 83.5-84.0); a raised block in the middle of the
 *     Adams bar to 88 m; two end blocks to 90.0 m (the LaSalle one flush with the LaSalle wall, the Wells one set
 *     back about 8 m); rooftop equipment to 93.2 m (the top return). Main cornice top about 80 m (0.4 m outside
 *     the Adams wall the DSM reads 78.7-80.2). Light court u -23.25 to 24.25, w -8.5 to 6.5 (47.5 x 15 m), its floor
 *     (the banking hall's skylit roof) 24.2-25.8 m.
 *   - Curbs from the DTM's 0.15-0.2 m step: LaSalle u 54.5, Wells u -53.0, Adams w -29.8, Quincy w 29.0.
 *   - Adams St hotel canopy: OSM way 1181800662 (building=roof) for its length, u -13.3 to 14.2; LiDAR for its top,
 *     4.3 m, and its reach, to w -29.2 (OSM's -30.2 reads bare sidewalk in the DSM).
 *   - The Wells and Quincy walls have no deep cornice: the DSM 0.1-0.7 m outside them reads low.
 * ASSUMED (from the Commons photos in model-library/jw-marriott/refs/; see SOURCES.md)
 *   - Corner pavilions 9 m square, 0.15 m proud, at all four corners (two windows a storey on each face).
 *   - Bays: 7 of 4.5 m on LaSalle and Wells, 18 of 4.4 m on Adams and Quincy, between the pavilions; a 0.9 m pier
 *     on each bay line, and a 0.35 m mullion pier mid-bay on LaSalle and Adams.
 *   - Storeys: base 0-22.6 m (giant columns 1.6 m across, on plinths, to 18.7 m, centred 1.7 m in front of a loggia
 *     3.3 m deep, floored by the sidewalk; entablature 18.6-22.7 m; cornice to 23.4 m), a transition storey to
 *     27.6 m, ten shaft storeys of 3.84 m to 66.6 m, three attic-colonnade storeys of 3.2 m (wall set back 1.4 m
 *     behind 0.95 m columns) to 77 m, frieze to 78.7 m, cornice to 80.1 m (1.2 m deep on LaSalle and Adams, 0.45 m
 *     on Wells and Quincy), the top storey set back 0.9 m to the 84 m roof. Windows, spandrels and joints are canvas textures.
 *   - Rooftop units, the light court's skylight (a 1.2 m glazed lantern), lamp posts (4.4 m, about 20 m apart).
 *
 * Sources: model-library/jw-marriott/jw-marriott.md. Counts are on the group as userData.counts (and in model-library/jw-marriott/stills/
 * jw-marriott.json): 3,640 triangles (177 instances), 14 materials, 7 canvas textures (at most 1024 px).
 * Lint: `node tools/scene-lint.mjs --query devmap-models=jw-marriott --station jw-marriott` (no jw-marriott issues).
 */
export const JW_MARRIOTT_CENTRE = [-87.63302, 41.87908];
// [west, south, east, north]: the block from curb to curb (the building and its four sidewalks)
export const JW_MARRIOTT_BBOX = [-87.63367, 41.87881, -87.63235, 41.87936];

// ---- The grid frame: u east, w south, about the centre, turned 1.1 degrees clockwise ----
const TH = 1.1 * Math.PI / 180;
const B = (u, w) => [u * Math.cos(TH) + w * Math.sin(TH), -u * Math.sin(TH) + w * Math.cos(TH)];
// The building's outer walls (OSM), the corner pavilions, the curbs (LiDAR), the light court (LiDAR)
const U0 = -48.8, U1 = 48.4, W0 = -24.6, W1 = 24.9, PAV = 9, PROUD = 0.15;
const CURB = { w: -53.0, e: 54.5, n: -29.8, s: 29.0 };
const COURT = { u0: -23.25, u1: 24.25, w0: -8.5, w1: 6.5 };
const ROOF = 84.0, PAVE_Y = 0.15;
// Sides: N Adams, E LaSalle (landmark); S Quincy, W Wells (plainer). Bay widths between the pavilions.
const LANDMARK = { N: true, E: true, S: false, W: false };
const BAY = { N: 4.4, S: 4.4, E: 4.5, W: 4.5 };
// Along-facade coordinate, increasing to a viewer's right when facing the wall, and where its middle section starts
const along = (side, u, w) => ({ N: -u, S: u, E: -w, W: w })[side];
const MID0 = { N: -U1 + PAV, S: U0 + PAV, E: -W1 + PAV, W: W0 + PAV };
const LEN = { N: U1 - U0, S: U1 - U0, E: W1 - W0, W: W1 - W0 };
// (side, a, d) -> [u, w]: a along the facade, d outward from the wall line (negative = set in)
const P = (side, a, d) => ({ N: [-a, W0 - d], S: [a, W1 + d], E: [U1 + d, -a], W: [U0 - d, a] })[side];
const COL = { stone: 0xd6cebd, granite: 0xcbc4b6, roof: 0x77736c, glass: 0x56626c, mech: 0x8a8b88, paving: 0xa8a49c,
  bronze: 0x3a2f24, lamp: 0x23261f };

// The centre's offset from origin, local metres
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(JW_MARRIOTT_CENTRE[0] - origin[0]) * k, (origin[1] - JW_MARRIOTT_CENTRE[1]) * 111070];
}

// A triangle soup per material: positions, normals and uvs in the grid frame (x = u, y, z = w)
function soup() { return { p: [], n: [], t: [] }; }
// A quad a-b-c-d, counter-clockwise seen from outside; uv(x, y, z) gives the texture coordinates
function quad(s, a, b, c, d, uv) {
  const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
  const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
  for (const v of [a, b, c, a, c, d]) { s.p.push(...v); s.n.push(...n); s.t.push(...(uv ? uv(...v) : [v[0] / 8, v[2] / 8])); }
}
// One outward wall on a rectangle's side; uv(side, a, y) from the along-facade coordinate
function wall(s, side, r, y0, y1, uv, inward = false) {
  const f = uv ? (x, y, z) => uv(side, along(side, x, z), y) : null;
  const q = { N: [[r.u1, y0, r.w0], [r.u0, y0, r.w0], [r.u0, y1, r.w0], [r.u1, y1, r.w0]],
    S: [[r.u0, y0, r.w1], [r.u1, y0, r.w1], [r.u1, y1, r.w1], [r.u0, y1, r.w1]],
    E: [[r.u1, y0, r.w1], [r.u1, y0, r.w0], [r.u1, y1, r.w0], [r.u1, y1, r.w1]],
    W: [[r.u0, y0, r.w0], [r.u0, y0, r.w1], [r.u0, y1, r.w1], [r.u0, y1, r.w0]] }[side];
  if (inward) quad(s, q[1], q[0], q[3], q[2], f); else quad(s, ...q, f);
}
const top = (s, r, y) => quad(s, [r.u0, y, r.w1], [r.u1, y, r.w1], [r.u1, y, r.w0], [r.u0, y, r.w0]);
const bottom = (s, r, y) => quad(s, [r.u0, y, r.w0], [r.u1, y, r.w0], [r.u1, y, r.w1], [r.u0, y, r.w1]);
const SIDES = ["N", "E", "S", "W"];
// A box: walls into `ws`, top into `ts` (null to skip), bottom only if asked
function box(ws, ts, r, y0, y1, uv, bot = false) {
  for (const sd of SIDES) wall(ws, sd, r, y0, y1, uv);
  if (ts) top(ts, r, y1);
  if (bot) bottom(ws, r, y0);
}
// The building's outline moved out by d[side] (negative = set in)
const outline = (d) => ({ u0: U0 - d.W, u1: U1 + d.E, w0: W0 - d.N, w1: W1 + d.S });
const per = (land, plain) => ({ N: LANDMARK.N ? land : plain, E: LANDMARK.E ? land : plain, S: LANDMARK.S ? land : plain, W: LANDMARK.W ? land : plain });
// A band round the building between an outer and an inner rectangle: outer walls into `ws`, the top as four strips
// into `ts` (null to skip); the inner walls are never seen (inside the building)
function ring(ws, ts, o, i, y0, y1, uv, botS = null) {
  for (const sd of SIDES) wall(ws, sd, o, y0, y1, uv);
  const strips = [{ u0: o.u0, u1: o.u1, w0: o.w0, w1: i.w0 }, { u0: o.u0, u1: o.u1, w0: i.w1, w1: o.w1 },
    { u0: o.u0, u1: i.u0, w0: i.w0, w1: i.w1 }, { u0: i.u1, u1: o.u1, w0: i.w0, w1: i.w1 }];
  for (const r of strips) { if (ts) top(ts, r, y1); if (botS) bottom(botS, r, y0); }
}

// ---- Canvas textures (at most 1024 px); none outside a browser ----
function canvasTex(THREE, w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const GLASS = "#2f3a44", FRAME = "#a59d8c", CREAM = "#d9d1c0", BRONZE = "#4a3b2c";
// Window with a frame and a transom: x, y (top), w, h in px
function win(g, x, y, w, h, panes = 2) {
  g.fillStyle = FRAME; g.fillRect(x - 4, y - 4, w + 8, h + 8);
  g.fillStyle = GLASS; g.fillRect(x, y, w, h);
  g.fillStyle = "#6f7a83"; g.fillRect(x, y, w, Math.max(2, h * 0.04));          // a lit band at the head
  g.fillStyle = FRAME; g.fillRect(x, y + h * 0.3, w, 4);
  for (let k = 1; k < panes; k++) g.fillRect(x + (w * k) / panes - 2, y + h * 0.3, 4, h * 0.7);
}
const TEX = {
  // The shaft: one bay (4.4-4.5 m) by one storey (3.84 m); two windows, rosette spandrel panels below them
  shaft: (g, w, h) => {
    const m = w / 4.45, ys = h / 3.84;
    g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
    for (const x0 of [0.6, 2.45]) {
      win(g, x0 * m, h - 3.45 * ys, 1.4 * m, 2.5 * ys);
      g.fillStyle = "#c9c0ad"; g.fillRect(x0 * m + 8, h - 0.82 * ys, 1.4 * m - 16, 0.62 * ys);   // spandrel panel
      g.strokeStyle = "#9d9482"; g.lineWidth = 5;
      g.beginPath(); g.arc((x0 + 0.7) * m, h - 0.51 * ys, 0.22 * ys, 0, 2 * Math.PI); g.stroke();    // rosette
    }
  },
  // The corner pavilions above the base: coursed stone, one window per 4.5 m
  pav: (g, w, h) => {
    const m = w / 4.5, ys = h / 3.84;
    g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
    g.fillStyle = "#c8c0ae"; for (let k = 0; k < 6; k++) g.fillRect(0, k * h / 6, w, 2);
    win(g, 1.6 * m, h - 3.3 * ys, 1.3 * m, 2.3 * ys);
  },
  // The loggia's back wall: one bay by the colonnade's height (18.6 m); a tall bronze window wall, doors at the foot
  loggia: (g, w, h) => {
    const m = w / 4.5, ys = h / 18.6;
    g.fillStyle = "#a89f8d"; g.fillRect(0, 0, w, h);
    g.fillStyle = BRONZE; g.fillRect(0.55 * m, 1.2 * ys, 3.4 * m, h - 1.2 * ys);
    g.fillStyle = GLASS;
    for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) g.fillRect((0.65 + c * 1.12) * m, (1.4 + r * 2.4) * ys, 1.0 * m, 2.1 * ys);
    g.fillStyle = "#1e1813"; g.fillRect(1.3 * m, h - 3.2 * ys, 1.9 * m, 3.2 * ys);                   // doors
    g.fillStyle = "#3f4a52"; g.fillRect(1.4 * m, h - 3.0 * ys, 0.8 * m, 2.9 * ys); g.fillRect(2.3 * m, h - 3.0 * ys, 0.8 * m, 2.9 * ys);
  },
  // The plain base (Wells, Quincy and the pavilions): granite, one tall window per 4.5 m, a shop window at the foot
  base: (g, w, h) => {
    const m = w / 4.5, ys = h / 22.7;
    g.fillStyle = "#cbc4b6"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#b6ae9f"; for (let k = 1; k < 30; k++) g.fillRect(0, h - k * 0.75 * ys, w, 2);
    g.fillStyle = BRONZE; g.fillRect(1.35 * m, 4.2 * ys, 1.8 * m, 12.5 * ys);
    g.fillStyle = GLASS; for (let r = 0; r < 5; r++) g.fillRect(1.45 * m, (4.4 + r * 2.48) * ys, 1.6 * m, 2.2 * ys);
    win(g, 1.5 * m, 18.4 * ys, 1.5 * m, 2.2 * ys);
    win(g, 1.3 * m, h - 3.6 * ys, 1.9 * m, 3.0 * ys, 3);
  },
  // The entablature: three fasciae under a frieze with wreaths, 9 m by 4.1 m
  frieze: (g, w, h) => {
    g.fillStyle = CREAM; g.fillRect(0, 0, w, h);
    g.fillStyle = "#b9b09d"; for (const y of [0.55, 0.7, 0.82]) g.fillRect(0, y * h, w, 3);
    g.fillRect(0, 0.42 * h, w, 4);
    g.strokeStyle = "#a39a87"; g.lineWidth = 6;
    for (const x of [0.25, 0.75]) { g.beginPath(); g.arc(x * w, 0.22 * h, 0.13 * h, 0, 2 * Math.PI); g.stroke(); }
  },
  // The light court, the top storey and the roof blocks: cream brick, one window per 3 m by 3.6 m
  court: (g, w, h) => {
    g.fillStyle = "#d3ccbd"; g.fillRect(0, 0, w, h);
    win(g, 0.27 * w, 0.2 * h, 0.46 * w, 0.52 * h);
  },
  // The hotel canopy's fascia: one tile along the canopy, the hotel's name
  sign: (g, w, h) => {
    g.fillStyle = BRONZE; g.fillRect(0, 0, w, h);
    g.fillStyle = "#efe9dc"; g.font = `${Math.round(h * 0.62)}px Georgia, serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("JW MARRIOTT", w / 2, h * 0.54);
  },
};

function toGeometry(THREE, s) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
  return g;
}

export function buildJwMarriott({ THREE, origin = JW_MARRIOTT_CENTRE, lamps = true, sidewalks = true } = {}) {
  // One matte material per look (roughness >= 0.5, metalness <= 0.2, so MapLibre shows no white streaks)
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.8, metalness: 0, ...extra });
  const tx = (name, w, h, color) => { const map = canvasTex(THREE, w, h, TEX[name]); return mat(`jw-${name}`, map ? 0xffffff : color, { map }); };
  const M = {
    stone: mat("jw-stone", COL.stone),
    shaft: tx("shaft", 512, 512, COL.stone),
    pav: tx("pav", 512, 512, COL.stone),
    loggia: tx("loggia", 256, 1024, 0x8f8676),
    base: tx("base", 256, 1024, COL.granite),
    frieze: tx("frieze", 1024, 512, COL.stone),
    court: tx("court", 256, 256, 0xd3ccbd),
    roof: mat("jw-roof", COL.roof, { roughness: 0.9 }),
    glass: mat("jw-skylight", COL.glass, { roughness: 0.5, metalness: 0.2 }),
    mech: mat("jw-rooftop-units", COL.mech, { roughness: 0.6, metalness: 0.2 }),
    paving: mat("jw-sidewalk", COL.paving, { roughness: 0.9 }),
    bronze: mat("jw-bronze", COL.bronze, { roughness: 0.6, metalness: 0.2 }),
    sign: tx("sign", 1024, 64, COL.bronze),
    lamp: mat("jw-lamp-iron", COL.lamp, { roughness: 0.6, metalness: 0.2 }),
  };
  const s = Object.fromEntries(Object.keys(M).map((k) => [k, soup()]));
  // uv makers: tiles along the facade from the middle section's start (bay lines), and up from y0
  const bays = (y0, h) => (side, a, y) => [(a - MID0[side]) / BAY[side], (y - y0) / h];
  const tiles = (tw, y0, h) => (side, a, y) => [a / tw, (y - y0) / h];
  const shaftUV = bays(28.2, 3.84), courtUV = tiles(3, 25, 3.6);

  // ---- The base, 0-25 m: the block behind the loggias (LaSalle, Adams) and the plain walls (Wells, Quincy) ----
  const LOGGIA = 3.3;
  const baseR = outline({ N: -LOGGIA, E: -LOGGIA, S: 0, W: 0 });
  // (its top, 23.0 m, is hidden inside the base cornice; the light court's floor is its own quad at 25 m)
  for (const sd of SIDES) wall(LANDMARK[sd] ? s.loggia : s.base, sd, baseR, 0, 23.0, LANDMARK[sd] ? bays(0, 18.6) : bays(0, 22.7));
  // The corner pavilions: granite to the base cornice, coursed stone with single windows above (they meet inside the base cornice)
  const pavs = [[U0 - PROUD, U0 + PAV, W0 - PROUD, W0 + PAV], [U1 - PAV, U1 + PROUD, W0 - PROUD, W0 + PAV],
    [U0 - PROUD, U0 + PAV, W1 - PAV, W1 + PROUD], [U1 - PAV, U1 + PROUD, W1 - PAV, W1 + PROUD]]
    .map(([u0, u1, w0, w1]) => ({ u0, u1, w0, w1 }));
  for (const r of pavs) {
    box(s.base, null, r, 0, 22.85, tiles(4.5, 0, 22.7));
    box(s.pav, null, r, 22.85, 77.2, tiles(4.5, 28.2, 3.84));
  }
  // The loggias: the sidewalk runs in to their back walls (below); the giant columns (instanced, below) and the
  // entablature over them
  const deep = outline({ N: -3.5, E: -3.5, S: -3.5, W: -3.5 });              // inner edge of the bands, inside the block
  ring(s.frieze, s.stone, outline({ N: 0.3, E: 0.3, S: 0.3, W: 0.3 }), deep, 18.6, 22.7, tiles(9, 18.6, 4.1), s.stone);
  ring(s.stone, s.stone, outline(per(1.0, 0.45)), deep, 22.6, 23.4, null, s.stone);
  // ---- The shaft, 23.3-79 m: the four bars round the light court (outer walls only; the court is its own tube) ----
  const inset = (d) => outline({ N: -d.N, E: -d.E, S: -d.S, W: -d.W });
  const court = { u0: COURT.u0, u1: COURT.u1, w0: COURT.w0, w1: COURT.w1 };
  const all = (v) => ({ N: v, E: v, S: v, W: v });
  ring(s.shaft, null, inset(all(0.35)), court, 23.3, 27.9, bays(23.4, 4.2));          // the transition storey
  ring(s.shaft, null, inset(all(0.35)), court, 27.9, 67.2, shaftUV);                  // ten shaft storeys
  ring(s.stone, s.stone, outline(per(0.5, 0.25)), inset(all(0.6)), 27.6, 28.2, null, s.stone);    // belt courses
  ring(s.stone, s.stone, outline(per(0.45, 0.25)), inset(all(1.6)), 66.6, 67.4, null, s.stone);
  ring(s.shaft, null, inset(per(1.4, 0.35)), court, 67.3, 79.0, bays(67.4, 3.2));      // the attic colonnade's wall
  const deep2 = inset(all(2.0));
  ring(s.frieze, null, outline(all(0.3)), deep2, 77.0, 78.7, tiles(9, 77.0, 1.7), s.stone);
  ring(s.stone, s.stone, outline(per(1.2, 0.45)), deep2, 78.6, 80.1, null, s.stone);   // the main cornice
  ring(s.court, s.roof, inset(all(0.9)), court, 80.0, ROOF, tiles(3, 80, 4.0));        // the top storey and roof
  // The light court: four inward walls from the banking hall's roof to the main roof, and the skylight lantern
  for (const sd of SIDES) wall(s.court, sd, court, 24.9, ROOF, courtUV, true);
  top(s.roof, court, 25.0);
  const lantern = { u0: COURT.u0 + 1.5, u1: COURT.u1 - 1.5, w0: COURT.w0 + 1.5, w1: COURT.w1 - 1.5 };
  box(s.glass, s.glass, lantern, 25.0, 26.2);
  // ---- The roof: the raised block on the Adams bar (88 m), the two end blocks (90 m), rooftop units ----
  // (the LaSalle block stands 0.3 m proud of the top storey, so its walls start inside the main cornice)
  const blocks = [[-7, 9, -22, -12, ROOF - 0.1, 88.0], [-40.5, -25.5, -21, 21.5, ROOF - 0.1, 90.0], [31.5, U1 - 0.6, -21, 21.5, 80.0, 90.0]];
  for (const [u0, u1, w0, w1, y0, y1] of blocks) box(s.court, s.roof, { u0, u1, w0, w1 }, y0, y1, tiles(3, ROOF, 3.0));
  const units = [[-36, -30, -6, 4, 89.9, 93.2], [36, 42, -4, 6, 89.9, 91.6], [-14, -8, 12, 18, ROOF - 0.1, 86.5],
    [12, 18, 12, 18, ROOF - 0.1, 86.5], [-2, 4, -20, -15, 87.9, 89.6]];
  for (const [u0, u1, w0, w1, y0, y1] of units) box(s.mech, s.mech, { u0, u1, w0, w1 }, y0, y1);
  // ---- The Adams St hotel canopy (OSM and LiDAR), its fascia signed ----
  const can = { u0: -13.3, u1: 14.2, w0: -29.2, w1: W0 + 0.95 };
  for (const sd of ["E", "S", "W"]) wall(s.bronze, sd, can, 3.8, 4.3);
  top(s.bronze, can, 4.3); bottom(s.bronze, can, 3.8);
  wall(s.sign, "N", can, 3.8, 4.3, (side, a, y) => [(a + can.u1) / (can.u1 - can.u0), (y - 3.8) / 0.5]);
  // ---- The sidewalks, curb to curb, sunk 0.4 m under the walls and in to the loggias' back walls ----
  if (sidewalks) {
    const curb = { u0: CURB.w, u1: CURB.e, w0: CURB.n, w1: CURB.s };
    ring(s.paving, s.paving, curb, inset(per(LOGGIA + 0.15, 0.4)), 0, PAVE_Y, null);
  }

  const inner = new THREE.Group();
  inner.rotation.y = TH;
  const counts = { triangles: 0, materials: 0, instances: 0 };
  const used = new Set();
  for (const [k, so] of Object.entries(s)) {
    if (!so.p.length) continue;
    const m = new THREE.Mesh(toGeometry(THREE, so), M[k]);
    m.name = `jw-marriott-${k}`; inner.add(m);
    counts.triangles += so.p.length / 9; used.add(M[k]);
  }
  // ---- Instanced parts: piers, mullion piers, giant columns and their bases and capitals, attic columns, lamps ----
  const o = new THREE.Object3D();
  const unit = soup(); box(unit, null, { u0: -0.5, u1: 0.5, w0: -0.5, w1: 0.5 }, 0, 1);   // open top and bottom
  const capped = soup(); box(capped, capped, { u0: -0.5, u1: 0.5, w0: -0.5, w1: 0.5 }, 0, 1, null, true);
  const cyl = new THREE.CylinderGeometry(0.46, 0.5, 1, 16, 1, true); cyl.translate(0, 0.5, 0);
  const add = (name, geo, material, list, tris) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, material, list.length);
    list.forEach(([u, y, w, ry, sx, sy, sz], i) => {
      o.position.set(u, y, w); o.rotation.set(0, ry, 0); o.scale.set(sx, sy, sz); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    });
    im.name = `jw-marriott-${name}`; inner.add(im); used.add(material);
    counts.triangles += list.length * tris; counts.instances += list.length;
  };
  const piers = [], mullions = [], columns = [], plinths = [], capitals = [], attic = [];
  // A box instance on a side: width along the facade, depth from d0 (outer) to d1 (inner), y0-y1
  const onSide = (list, sd, a, d0, d1, wd, y0, y1) => {
    const [u, w] = P(sd, a, (d0 + d1) / 2), ry = sd === "N" || sd === "S" ? 0 : Math.PI / 2;
    list.push([u, y0, w, ry, wd, y1 - y0, d0 - d1]);
  };
  for (const sd of SIDES) {
    const n = Math.round((LEN[sd] - 2 * PAV) / BAY[sd]);
    for (let k = 1; k < n; k++) {
      const a = MID0[sd] + k * BAY[sd];
      // piers: on the landmark sides through the transition storey and shaft; on the plain sides up to the frieze
      onSide(piers, sd, a, 0, -0.45, 0.9, 23.3, LANDMARK[sd] ? 67.3 : 77.1);
      if (LANDMARK[sd]) {
        const [u, w] = P(sd, a, -1.7), [ua, wa] = P(sd, a, -1.05);
        columns.push([u, 0.85, w, 0, 1.6, 17.1, 1.6]);
        onSide(plinths, sd, a, -0.75, -2.65, 1.9, 0.05, 0.95);
        onSide(capitals, sd, a, -0.7, -2.7, 2.0, 17.85, 18.7);
        attic.push([ua, 67.3, wa, 0, 0.95, 9.8, 0.95]);
      }
    }
    if (LANDMARK[sd]) for (let k = 0; k < n; k++) onSide(mullions, sd, MID0[sd] + (k + 0.5) * BAY[sd], -0.18, -0.45, 0.35, 23.3, 67.3);
  }
  add("piers", toGeometry(THREE, unit), M.stone, [...piers, ...mullions], unit.p.length / 9);
  add("columns", cyl, M.stone, [...columns, ...attic], 32);
  add("plinths", toGeometry(THREE, capped), M.stone, [...plinths, ...capitals], capped.p.length / 9);
  // Ornamental street lamps on LaSalle and Adams, 0.6 m in from the curb (assumed spacing)
  if (lamps) {
    const posts = [];
    for (const u of [-42, -24, 24, 42]) posts.push([u, PAVE_Y - 0.1, CURB.n + 0.6]);
    for (const w of [-17, 0, 17]) posts.push([CURB.e - 0.6, PAVE_Y - 0.1, w]);
    const post = new THREE.CylinderGeometry(0.08, 0.14, 1, 8, 1, true); post.translate(0, 0.5, 0);
    const globe = new THREE.IcosahedronGeometry(0.5, 1);
    add("lamp-posts", post, M.lamp, posts.map(([u, y, w]) => [u, y, w, 0, 1, 4.3, 1]), 16);
    add("lamp-globes", globe, M.lamp, posts.map(([u, y, w]) => [u, 4.55, w, 0, 0.55, 0.65, 0.55]), 80);
  }
  counts.materials = used.size;
  const group = new THREE.Group();
  group.name = "jw-marriott";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.add(inner);
  group.userData.counts = counts;
  return group;
}

// The block from curb to curb (the building and its sidewalks), one ring of [x, z] local metres round origin: clears
// the city layer's buildings and trees
export function jwMarriottSite(origin = JW_MARRIOTT_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[CURB.w, CURB.n], [CURB.e, CURB.n], [CURB.e, CURB.s], [CURB.w, CURB.s]]
    .map(([u, w]) => { const [x, z] = B(u, w); return [x + ox, z + oz]; });
}

// The building's footprint (OSM way 64888193, with the pavilions' 0.15 m) and the Adams St hotel canopy (OSM way
// 1181800662, which the basemap draws as a building) for the Development Map's `replaces`, so it can hide the
// basemap's own extrusions there: flat closed rings [x, z, x, z, ...] of local metres round origin, the same form as
// lakeShore400BuildingFootprints(). x east, z south.
export function jwMarriottBuildingFootprints(origin = JW_MARRIOTT_CENTRE) {
  const [ox, oz] = shift(origin);
  const rects = [[U0 - PROUD, U1 + PROUD, W0 - PROUD, W1 + PROUD], [-13.3, 14.2, -29.2, W0]];
  return rects.map(([u0, u1, w0, w1]) => {
    const r = [[u0, w0], [u1, w0], [u1, w1], [u0, w1], [u0, w0]];
    return r.flatMap(([u, w]) => { const [x, z] = B(u, w); return [x + ox, z + oz]; });
  });
}
