/*
 * Abrams Intergenerational Village, 5300 S Calumet Ave, Chicago (Washington Park): a six-storey building of 71 affordable
 * homes for seniors, grandparents raising children and young adults, as it will look when finished (building permit
 * 101069022, issued 2026-01-27; construction began 2026-12-21). The Renaissance Collaborative with Hispanic Housing
 * Development Corporation; Moody Nolan, architect; Ujamaa Construction. Made for Chicago Cityscape's Development Map.
 *
 * WHICH DESIGN: the charcoal one with a yellow-framed bay on Calumet, called the current design in July 2025 and shown with
 * the permit (January 2026) and funding (July 2026) news. The yellow-cornered design of autumn 2024 isn't used. Floors and
 * homes match the permit. The permit has 24 outdoor parking spaces, the plan 26; no parking is drawn.
 *
 * DRAWN: the L-shaped building on all four sides, window by window; the two-storey corner plaza with its wood soffit and
 * V-shaped column; the yellow bay and second-floor band; the notch at floors 5 and 6; the drive-through under the 53rd St
 * wing and the covered patio; roof; walks, lawns, trees, drive, garden beds and playground as the site plan has them.
 * NOT DRAWN: streets, neighbours, people, cars, the parking lot, the Green Line.
 *
 * Coordinates: local metres, x east, y up, z south, about CALUMET_5300_CENTRE; right for any origin. y = 0 is the walk:
 * 183.1 m NAVD88 (2022 Cook County LiDAR bare earth, 182.9 to 183.2 m across the lot).
 *
 * MEASURED: lot corner and direction, Cook County parcels 20-10-312-018 to -020 (2025). WRITTEN ON THE SITE PLAN: setbacks,
 *   overall 122 ft 7 in on 53rd St by 166.6 ft on Calumet, wings 58 ft deep.
 * SCALED FROM THE RENDERINGS (refs/fit.py solves the camera from the 53rd St length): floor lines (second floor 14.1 ft,
 *   then 10.9 ft a floor, parapet 71.5 ft), every window column, the bay, band, notch and storefronts. The rendering's
 *   Calumet front comes out 155 ft long, so its columns are spread over the plan's 166.6 ft.
 * ASSUMED: the wing's west end (no source shows it), rooftop units, lift overrun to 78 ft (the height published in 2024),
 *   depth of the reliefs, playground and patio furniture, tree sizes, everything about colours the renderings' light hides.
 *
 * Sources and notes: model-library/5300-s-calumet/5300-s-calumet.md
 * About 34,000 triangles, 11 materials, eight small canvas textures. Options, both on: rooftop, landscape.
 */
export const CALUMET_5300_CENTRE = [-87.6180466, 41.7981008];   // the middle of the building
export const CALUMET_5300_BBOX = [-87.61840, 41.79776, -87.61772, 41.79840];   // [west, south, east, north]: the site and its walks

const FT = 0.3048, KZ = 111070;
const CORNER = [-87.6178176, 41.7983525];     // the lot's north-east corner, 53rd and Calumet (Cook County parcel 20-10-312-018)
const YAW = Math.atan2(1.17, 63.23);          // the lot's Calumet Ave line runs 1.06 degrees west of north
const LOT_U = -3, LOT_V = -7.6;               // the building's corner stands this far inside the lot's (site plan), feet

/*
 * The building's own frame, in feet: u east and v north from the building's north-east corner (so both run negative), h up
 * from the walk. The wall lists below are written as distances from that corner: south along Calumet, west along 53rd.
 */
const LEN = 166.6, WID = 122.6, WING = 58, MAIN = 58;   // Calumet front, 53rd St front, depth of the 53rd St wing, width of the Calumet wing
const L2 = 14.1, FL = 10.9, L3 = L2 + FL, L5 = L2 + 3 * FL, RF = L2 + 5 * FL, TOP = 71.5;   // second floor, floor height, roof, parapet top
const SOF = 22.97;                            // the underside of the corner overhang
const KE = LEN / 155.12;                      // the rendering's Calumet front is 155 ft long; the site plan's 166.6
const PZ_S = 40.2 * KE, PZ_W = 26.75;        // the corner plaza: its south and west walls
const HEAD = 11;                              // the ground floor's openings end here
const PATIO = 140.9;                          // the covered patio's north wall (site plan)

const K0 = 111320 * Math.cos(CALUMET_5300_CENTRE[1] * Math.PI / 180);
const CX = (CORNER[0] - CALUMET_5300_CENTRE[0]) * K0, CZ = (CALUMET_5300_CENTRE[1] - CORNER[1]) * KZ;
const COS = Math.cos(YAW), SIN = Math.sin(YAW);
// (u, v) feet to local metres [x, z] round the centre
function toLocal(u, v) {
  const a = (u + LOT_U) * FT, b = (v + LOT_V) * FT;
  return [CX + a * COS - b * SIN, CZ - a * SIN - b * COS];
}
function shift(origin) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(CALUMET_5300_CENTRE[0] - origin[0]) * k, (origin[1] - CALUMET_5300_CENTRE[1]) * KZ];
}

// Seeded random (mulberry32), so every build is the same
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Small canvas textures; none in Node, where the materials keep their plain colours
function canvas(THREE, w, h, draw, repeat = true) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
// Running-bond masonry: `rows` courses and `cols` units to a tile
function masonry(THREE, rows, cols, joint, seed) {
  return canvas(THREE, 256, 256, (g, w, h) => {
    const r = rng(seed); g.fillStyle = joint; g.fillRect(0, 0, w, h);
    for (let y = 0; y < rows; y++) for (let x = -1; x < cols; x++) {
      const s = 222 + Math.round(r() * 33), bw = w / cols, bh = h / rows;
      g.fillStyle = `rgb(${s},${s},${s})`;
      g.fillRect((x + (y % 2) / 2) * bw + 1, y * bh + 1, bw - 2, bh - 2);
    }
  });
}
// Grey cladding: faint mottling, and the joint at each floor line. One tile is 8 ft by one floor
const cladding = (THREE) => canvas(THREE, 128, 256, (g, w, h) => {
  const r = rng(21); g.fillStyle = "#f4f4f4"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const s = 232 + Math.round(r() * 23); g.fillStyle = `rgba(${s},${s},${s},0.5)`; g.fillRect(r() * w - 8, r() * h - 4, 6 + r() * 22, 3 + r() * 10); }
  g.fillStyle = "#8f9092"; g.fillRect(0, h - 3, w, 3);
});
// Window bars are painted, so they blur with distance instead of shimmering. Each tile is one whole light.
const sash = (THREE) => canvas(THREE, 128, 256, (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, "#8795a5"); f.addColorStop(0.55, "#66727f"); f.addColorStop(1, "#4d5761");
  g.fillStyle = f; g.fillRect(0, 0, w, h); g.fillStyle = "#24282c";
  g.fillRect(0, 0, w, 7); g.fillRect(0, h - 8, w, 8); g.fillRect(0, 0, 7, h); g.fillRect(w - 7, 0, 7, h); g.fillRect(w * 0.36, 0, 7, h); g.fillRect(w * 0.36, h * 0.66, w * 0.64, 7);
}, false);
const storefront = (THREE) => canvas(THREE, 128, 256, (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, "#c9d0d2"); f.addColorStop(0.4, "#a3abae"); f.addColorStop(1, "#6d7478");
  g.fillStyle = f; g.fillRect(0, 0, w, h); g.fillStyle = "#2a2d31"; g.fillRect(0, 0, 5, h); g.fillRect(w - 5, 0, 5, h); g.fillRect(0, 0, w, 6); g.fillRect(0, h - 8, w, 8);
}, false);
const curtain = (THREE) => canvas(THREE, 128, 256, (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, "#eef0f1"); f.addColorStop(0.5, "#cfd5d8"); f.addColorStop(1, "#a4adb2");
  g.fillStyle = f; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(255,255,255,0.35)"; for (let x = 12; x < w * 0.6; x += 14) g.fillRect(x, 8, 5, h - 16);
  g.fillStyle = "#3a3f44"; g.fillRect(0, 0, 5, h); g.fillRect(w - 5, 0, 5, h); g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6);
}, false);
// A yellow panel of the bay with the bay's dark grid lines at its edges
const bayPanel = (THREE) => canvas(THREE, 64, 128, (g, w, h) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h); g.fillStyle = "#6b6a52"; g.fillRect(0, 0, 2, h); g.fillRect(w - 2, 0, 2, h); g.fillRect(0, 0, w, 2); g.fillRect(0, h - 2, w, 2);
}, false);
const boards = (THREE) => canvas(THREE, 128, 128, (g, w, h) => {
  const r = rng(8); for (let i = 0; i < 8; i++) { const s = 218 + Math.round(r() * 37); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(i * 16, 0, 16, h); g.fillStyle = "#9a9a9a"; g.fillRect(i * 16, 0, 1, h); }
});

export function buildCalumet5300({ THREE, origin = CALUMET_5300_CENTRE, rooftop = true, landscape = true } = {}) {
  const inner = new THREE.Group(), r = rng(5300);
  const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  const tint = (a, f) => a.map((x) => x * f);

  /* ---- materials: one per look; the shades within a look are vertex colours ---- */
  const std = (o) => new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.85, metalness: 0, ...o });
  const plain = typeof document === "undefined";
  const MAT = {
    panel: std({ roughness: 0.9, map: cladding(THREE) }),
    win: std({ roughness: 0.5, metalness: 0.1, map: sash(THREE), color: plain ? "#59646f" : "#ffffff" }),
    store: std({ roughness: 0.5, metalness: 0.1, map: storefront(THREE), color: plain ? "#808b92" : "#ffffff" }),
    curtain: std({ roughness: 0.55, map: curtain(THREE), color: plain ? "#b9c0c4" : "#ffffff" }),
    bay: std({ roughness: 0.8, map: bayPanel(THREE) }),
    brick: std({ roughness: 0.92, map: masonry(THREE, 12, 4, "#b9b9b9", 3) }),
    wood: std({ roughness: 0.8, map: boards(THREE) }),
    paver: std({ roughness: 0.95, map: masonry(THREE, 8, 4, "#cfcac4", 7) }),
    metal: std({ roughness: 0.6, metalness: 0.15 }),
    matte: std({ roughness: 0.92 }),
    leaf: std({ roughness: 1 }),
  };
  const UV = { brick: 1 / 3.2, paver: 1 / 5, panel: 1 / 8, wood: 1 / 4 };   // texture tiles to the foot
  const BUF = Object.fromEntries(Object.keys(MAT).map((k) => [k, { p: [], n: [], c: [], t: [], i: [] }]));

  /*
   * One four-sided face, corners [u, h, v] in feet in order round it. `out` is the way it faces ([u, h, v]); the winding
   * follows from it. `c` is one colour, or four, one to a corner.
   */
  function quad(mat, pts, out, c, round = null, tile = null) {
    const b = BUF[mat], k = b.p.length / 3, four = Array.isArray(c[0]);
    const e1 = pts[1].map((x, i) => x - pts[0][i]), e2 = pts[3].map((x, i) => x - pts[0][i]);
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    // (u, h, v) is left-handed (v runs north, z runs south), so a face whose normal agrees with `out` here is wound backwards
    const same = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] > 0; if (!same) n = n.map((x) => -x);
    const nx = n[0] * COS - n[2] * SIN, nz = -n[0] * SIN - n[2] * COS, s = UV[mat] || 0.1;
    pts.forEach((p, i) => {
      const [x, z] = toLocal(p[0], p[2]), q = four ? c[i] : c;
      b.p.push(x, p[1] * FT, z);
      const m = round && round[i];   // a rounded shape gives each corner its own normal
      if (m) b.n.push(m[0] * COS - m[2] * SIN, m[1], -m[0] * SIN - m[2] * COS); else b.n.push(nx, n[1], nz); b.c.push(q[0], q[1], q[2]);
      const along = Math.abs(n[1]) > 0.7 || Math.abs(n[2]) > 0.7 ? p[0] : p[2], up = Math.abs(n[1]) > 0.7 ? p[2] : p[1] - (mat === "panel" ? L2 : 0);
      b.t.push(along * s, up * (mat === "panel" ? 1 / FL : s));
    });
    if (tile) for (let i = 0; i < 4; i++) { b.t[b.t.length - 8 + i * 2] = tile[i][0]; b.t[b.t.length - 7 + i * 2] = tile[i][1]; }
    if (same) b.i.push(k, k + 2, k + 1, k, k + 3, k + 2); else b.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  // A box from (u0, h0, v0) to (u1, h1, v1); `skip` names the faces left off: e w n s t b
  function box(mat, u0, u1, h0, h1, v0, v1, c, skip = "b") {
    const f = (k, pts, o, cc = c) => { if (!skip.includes(k)) quad(mat, pts, o, cc); };
    f("t", [[u0, h1, v0], [u1, h1, v0], [u1, h1, v1], [u0, h1, v1]], [0, 1, 0]);
    f("b", [[u0, h0, v0], [u1, h0, v0], [u1, h0, v1], [u0, h0, v1]], [0, -1, 0]);
    f("s", [[u0, h0, v0], [u1, h0, v0], [u1, h1, v0], [u0, h1, v0]], [0, 0, -1]);
    f("n", [[u0, h0, v1], [u1, h0, v1], [u1, h1, v1], [u0, h1, v1]], [0, 0, 1]);
    f("w", [[u0, h0, v0], [u0, h0, v1], [u0, h1, v1], [u0, h1, v0]], [-1, 0, 0]);
    f("e", [[u1, h0, v0], [u1, h0, v1], [u1, h1, v1], [u1, h1, v0]], [1, 0, 0]);
  }
  const flat = (mat, u0, u1, v0, v1, h, c, up = 1) => quad(mat, [[u0, h, v0], [u1, h, v0], [u1, h, v1], [u0, h, v1]], [0, up, 0], c);

  /* ---- colours ---- */
  const GRAY = col("#a0a1a1"), PIER = col("#a7a8a8"), GAP = col("#45484a"), PANEL = col("#f0f2f4"), YEL = col("#fff59a"), GOLD = col("#f4c93a");
  const BRICK = col("#c4c5c6"), WOOD = col("#e08a52"), MULL = col("#2a2e33"), CONC = col("#c2c0ba"), WALK = col("#cbc8c0"), WHITE = col("#ffffff");
  const MEMB = col("#d6d5d0"), UNIT = col("#b2b6b9"), LAWN = col("#6f8d45"), POST = col("#dcdddc"), DARK = col("#4a4d50");

  /*
   * Walls. Each stands on a line: E faces Calumet, N 53rd St, W and S the rear. `t` runs along it in feet: south from the
   * corner on E and W walls, west from it on N and S walls. rect() is a flat piece `d` feet out from the wall's plane.
   */
  const OUT = { E: [1, 0, 0], W: [-1, 0, 0], N: [0, 0, 1], S: [0, 0, -1] };
  const at3 = (side, at, t, h, d) => (side === "E" || side === "W" ? [at + OUT[side][0] * d, h, -t] : [-t, h, at + OUT[side][2] * d]);
  function rect(mat, side, at, a, b, h0, h1, d, c, tile = false) {
    if (b - a < 0.01 || h1 - h0 < 0.01) return;
    // seen from outside, left is north on W and south on E; a tile's own left-right follows that
    const flip = side === "E" || side === "N", l = flip ? b : a, q = flip ? a : b;
    quad(mat, [at3(side, at, l, h0, d), at3(side, at, q, h0, d), at3(side, at, q, h1, d), at3(side, at, l, h1, d)], OUT[side], c, null, tile ? [[0, 0], [1, 0], [1, 1], [0, 1]] : null);
  }
  // The four returns of a recess from depth d0 to d1 (d1 the deeper): two jambs, a sill and a head
  function returns(mat, side, at, a, b, h0, h1, d0, d1, c, which = "lrbt") {
    const f = (p, q, o) => quad(mat, [at3(side, at, p[0], p[1], d0), at3(side, at, q[0], q[1], d0), at3(side, at, q[0], q[1], d1), at3(side, at, p[0], p[1], d1)], o, c);
    const along = side === "E" || side === "W" ? [0, 0, -1] : [-1, 0, 0], back = along.map((x) => -x);
    if (which.includes("l")) f([a, h0], [a, h1], along);
    if (which.includes("r")) f([b, h0], [b, h1], back);
    if (which.includes("b")) f([a, h0], [b, h0], [0, 1, 0]);
    if (which.includes("t")) f([a, h1], [b, h1], [0, -1, 0]);
  }
  const GLASS = () => tint(WHITE, 0.86 + r() * 0.28);
  // One opening's row of lights: G a window, P a pale panel, Y a yellow one; `cells` are [kind, share of the width], in the wall's t direction
  function lights(side, at, a, b, h0, h1, cells, d) {
    const sum = cells.reduce((s, c) => s + c[1], 0); let t = a;
    for (const [k, w] of cells) {
      const e = t + (b - a) * w / sum;
      if (k === "G") rect("win", side, at, t, e, h0, h1, d, GLASS(), true);
      else { rect("panel", side, at, t, e, h0, h1, d, tint(k === "P" ? PANEL : k === "Y" ? GOLD : YEL, 0.97 + r() * 0.05)); }
      t = e;
    }
  }
  const REC = -0.4;   // the window columns sit this far behind the piers between them
  /*
   * A stretch of the grey upper wall from a to b: piers, and between them recessed columns of windows and panels. `cols` is a
   * list of [a, b, kind]; kind A alternates panel-and-window with window-and-panel floor by floor, B is window, panel,
   * window, N one narrow window. `floors` are the ones with openings; `gold` a set of "column.floor" with a yellow strip.
   */
  function wall(side, at, a, b, h0, h1, cols, floors, { gold = new Set(), odd = 0 } = {}) {
    let t = a;
    cols.forEach(([p, q, kind, only], i) => {
      rect("panel", side, at, t, p, h0, h1, 0, PIER);
      returns("panel", side, at, p, q, h0, h1, 0, REC, GAP, h1 >= TOP ? "lr" : "lrt");
      let h = h0;
      for (const f of (only || floors)) {
        const s = L2 + FL * (f - 2) + 1.8, e = s + 7.25;
        rect("panel", side, at, p, q, h, s, REC, GRAY);
        returns("panel", side, at, p, q, s, e, REC, REC - 0.3, GAP);
        const even = (f + odd) % 2 === 0, g = gold.has(`${i}.${f}`), pan = g ? [["P", 0.33], ["Y", 0.24]] : [["P", 0.57]];
        // on Calumet and at the rear t runs south, on 53rd it runs west: even floors have the window on the north or west side
        const winFirst = side === "E" ? even : side === "N" ? !even : side === "W" ? !even : even;
        const cells = kind === "N" ? [["G", 1]] : kind === "B" ? [["G", 0.32], ["P", 0.36], ["G", 0.32]] : kind === "G" ? [["G", 1]]
          : winFirst ? [["G", 0.43], ...[...pan].reverse()] : [...pan, ["G", 0.43]];
        lights(side, at, p, q, s, e, cells, REC - 0.3);
        h = e;
      }
      rect("panel", side, at, p, q, h, h1, REC, GRAY);
      t = q;
    });
    rect("panel", side, at, t, b, h0, h1, 0, PIER);
  }
  // Brick at street level with glazed openings [a, b, sill] up to HEAD
  function base(side, at, a, b, open, { h1 = L2, warm = false, head = HEAD } = {}) {
    let t = a;
    for (const [p, q, kind = "S"] of open) {
      rect("brick", side, at, t, p, 0, h1, 0, BRICK);
      rect("brick", side, at, p, q, head, h1, 0, BRICK);
      if (kind !== "O") {
        returns("panel", side, at, p, q, 0, head, 0, -0.9, DARK, "lrt");
        returns("matte", side, at, p, q, 0.36, head, 0, -0.9, WALK, "b");   // the sill at walk level
        const n = Math.max(1, Math.round((q - p) / 3.9));
        for (let i = 0; i < n; i++) rect(kind === "D" ? "matte" : "store", side, at, p + (q - p) * i / n, p + (q - p) * (i + 1) / n, 0, head, -0.9, kind === "D" ? DARK : tint(WHITE, 0.9 + r() * 0.16), kind !== "D");
      }
      t = q;
    }
    rect("brick", side, at, t, b, 0, h1, 0, BRICK);
  }

  /* ---- Calumet Ave, facing east ---- */
  const S = (l) => l.map(([a, b, ...x]) => [a * KE, b * KE, ...x]), ALL = [2, 3, 4, 5, 6], UP = [3, 4, 5, 6];
  const F0 = 60.1 * KE, F1 = 107.7 * KE, FB = 25.1, FT1 = 56.2;   // the yellow bay
  wall("E", 0, 0, PZ_S, SOF, TOP, S([[3.2, 11.3, "A"], [15.4, 27.7, "B"], [31.9, 39.7, "A"]]), UP);
  wall("E", 0, PZ_S, F0, L2, TOP, S([[44.3, 52.2, "A"]]), ALL);
  wall("E", 0, F0, F1, FT1, TOP, S([[60.8, 68.7, "A"], [73.3, 81.1, "A"], [85.9, 93.3, "A"], [97.9, 106, "A"]]), [6]);
  wall("E", 0, F0, F1, L2, FB, S([[62.5, 70.4, "A"], [75.1, 82.9, "A", [2]], [93.3, 101.6, "A"]]), [2]);
  wall("E", 0, F1, LEN, L2, TOP, S([[112.3, 115.9, "N"], [120.6, 128.9, "A"], [133.5, 141, "A"], [145.7, 153, "A"]]), ALL);
  {
    // the bay's frame stands a foot proud, its glass and yellow panels sit back inside it, on a grid of 11 lights to a floor
    const D = 1.0, IN = -0.9, W = 0.55, a = F0 + W, b = F1 - W, lo = FB + W, hi = FT1 - W;
    for (const q of [[F0, a, FB, FT1], [b, F1, FB, FT1], [a, b, FB, lo], [a, b, hi, FT1]]) rect("panel", "E", 0, ...q, D, YEL);
    returns("panel", "E", 0, a, b, lo, hi, D, IN, YEL);
    for (const [p, q, h, k, o] of [[F0, F1, FB, FB, [0, -1, 0]], [F0, F1, FT1, FT1, [0, 1, 0]]]) quad("panel", [at3("E", 0, p, h, 0), at3("E", 0, q, h, 0), at3("E", 0, q, k, D), at3("E", 0, p, k, D)], o, YEL);
    for (const [t, o] of [[F0, [0, 0, 1]], [F1, [0, 0, -1]]]) quad("panel", [at3("E", 0, t, FB, 0), at3("E", 0, t, FT1, 0), at3("E", 0, t, FT1, D), at3("E", 0, t, FB, D)], o, tint(YEL, 0.95));
    const n = 11, w = (b - a) / n, rows = { 3: "YGGYGGYGGYG", 4: "GGYGGYGGYGG", 5: "YGGYGGYGGYG" };
    for (const f of [3, 4, 5]) {
      const s = L2 + FL * (f - 2) + 1.8, e = s + 7.1, from = f === 3 ? lo : L2 + FL * (f - 3) + 8.9, last = f === 5;
      for (let i = 0; i < n; i++) {
        // the pattern is written from the south end, as seen from the street
        const p = b - w * (i + 1), q = b - w * i, g = rows[f][i] === "G";
        rect("bay", "E", 0, p, q, from, s, IN, tint(YEL, 0.97 + r() * 0.05), true);
        if (g) rect("curtain", "E", 0, p, q, s, e, IN, tint(WHITE, 0.88 + r() * 0.14), true);
        else rect("bay", "E", 0, p, q, s, e, IN, tint(YEL, 0.97 + r() * 0.05), true);
        if (last) rect("bay", "E", 0, p, q, e, hi, IN, YEL, true);
      }
    }
  }
  base("E", 0, PZ_S, LEN - 9.9 * KE, S([[44, 55.6], [60.1, 70.8], [75.5, 87.3], [91.8, 104.9], [108, 115.9], [120.3, 128.8]]));

  /* ---- 53rd St, facing north ---- */
  const NT = [27.6, 43.8], ND = 3.7, NF = 48.6;   // the notch at floors 5 and 6: its ends, depth and railing height
  wall("N", 0, 0, PZ_W, SOF, TOP, [[3.2, 11, "A"], [15.5, 23.2, "A"]], UP);
  rect("panel", "N", 0, PZ_W, NT[0], SOF, TOP, 0, PIER);
  wall("N", 0, NT[0], NT[1], SOF, NF, [[27.8, 35.3, "A"], [39.7, 43.1, "N"]], [3, 4]);
  wall("N", 0, NT[1], 89.1, SOF, TOP, [[48.4, 56, "A"], [60.6, 68, "A"], [72.5, 79.3, "A"], [85.7, 89.1, "N"]], UP);
  wall("N", 0, 89.1, WID, L2, TOP, [[91.7, 98.1, "A"], [104, 110.7, "A"], [116.2, 122, "A"]], ALL);
  {
    // the notch: a yellow return on its west side, a pale wall at the back with amber glass, open to the sky
    rect("panel", "N", -ND, NT[0], NT[1], L5, TOP - 0.6, 0, tint(PANEL, 0.72));
    for (const h of [L5 + 0.6, L5 + FL + 0.9]) for (let i = 0; i < 3; i++) rect("curtain", "N", -ND, 30 + i * 4.3, 34.1 + i * 4.3, h, h + 7.6, 0.12, col("#e8d58a"), true);
    quad("panel", [[-NT[1], L5, 0], [-NT[1], L5, -ND], [-NT[1], TOP, -ND], [-NT[1], TOP, 0]], [1, 0, 0], YEL);
    quad("panel", [[-NT[0], L5, 0], [-NT[0], L5, -ND], [-NT[0], TOP, -ND], [-NT[0], TOP, 0]], [-1, 0, 0], YEL);
    flat("matte", -NT[1], -NT[0], -ND, 0, L5 + 0.1, CONC);
    rect("panel", "N", -0.45, NT[0], NT[1], L5 + 0.1, NF, 0, GAP); quad("panel", [[-NT[1], L5, -0.45], [-NT[0], L5, -0.45], [-NT[0], NF, -0.45], [-NT[1], NF, -0.45]], [0, 0, -1], GRAY);
    flat("panel", -NT[1], -NT[0], -0.45, 0, NF, DARK);
  }
  // The yellow band at the second floor, with its strip of windows: along 53rd St, and round into the plaza
  function band(side, at, a, b, w0, w1, n) {
    const lo = 16.1, hi = 21.6, D = 0.35;
    for (const q of [[a, w0, L2, SOF + 0.3], [w1, b, L2, SOF + 0.3], [w0, w1, L2, lo], [w0, w1, hi, SOF + 0.3]]) rect("panel", side, at, ...q, D, YEL);
    returns("panel", side, at, w0, w1, lo, hi, D, -0.9, YEL);
    for (let i = 0; i < n; i++) rect("curtain", side, at, w0 + (w1 - w0) * i / n, w0 + (w1 - w0) * (i + 1) / n, lo, hi, -0.9, tint(WHITE, 0.72 + r() * 0.2), true);
  }
  band("N", 0, PZ_W, 89.1, 31.6, 84.5, 15);
  quad("panel", [[-PZ_W, SOF + 0.3, 0], [-89.1, SOF + 0.3, 0], [-89.1, SOF + 0.3, 0.35], [-PZ_W, SOF + 0.3, 0.35]], [0, 1, 0], YEL);
  quad("panel", [[-PZ_W, L2, 0], [-89.1, L2, 0], [-89.1, L2, 0.35], [-PZ_W, L2, 0.35]], [0, -1, 0], YEL);
  quad("panel", [[-89.1, L2, 0], [-89.1, SOF + 0.3, 0], [-89.1, SOF + 0.3, 0.35], [-89.1, L2, 0.35]], [-1, 0, 0], YEL);
  band("E", -PZ_W, 0, PZ_S, 3, PZ_S - 3, 8);
  box("panel", -PZ_W, -PZ_W + 0.35, L2, SOF + 0.3, 0, 0.35, YEL, "ws");   // the band's outside corner
  base("N", 0, PZ_W, WID, [[31.2, 54.5], [59.9, 98.5, "O"]]);

  /* ---- the corner plaza under the overhang ---- */
  rect("wood", "N", -PZ_S, 0, PZ_W, L2, SOF, 0, WOOD);
  base("N", -PZ_S, 0, PZ_W, [[2.6, 24.2]]);
  base("E", -PZ_W, 0, PZ_S, [[3, 15], [15.6, PZ_S - 2]]);
  flat("wood", -PZ_W, 0, -PZ_S, 0, SOF, WOOD, -1);
  // the V-shaped column: two legs from one foot
  function leg(a, b, r0, r1, c) {
    const n = 18, L = Math.hypot(...b.map((x, i) => x - a[i])), dir = b.map((x, i) => (x - a[i]) / L);
    for (let k = 0; k < n; k++) {
      const P = (p, rr, q) => { const g = q / n * 2 * Math.PI; return [p[0] + rr * Math.cos(g), p[1], p[2] + rr * Math.sin(g)]; }, N = (q) => { const g = q / n * 2 * Math.PI, m = [Math.cos(g), 0, Math.sin(g)], e = m[0] * dir[0] + m[2] * dir[2], o = m.map((x, i) => x - e * dir[i]), l = Math.hypot(...o); return o.map((x) => x / l); };
      const m = (k + 0.5) / n * 2 * Math.PI;
      quad("matte", [P(a, r0, k), P(a, r0, k + 1), P(b, r1, k + 1), P(b, r1, k)], [Math.cos(m), 0, Math.sin(m)], c, [N(k), N(k + 1), N(k + 1), N(k)]);
    }
  }
  leg([-3.6, 0.1, -8.0], [-3.6, SOF, -2.9], 1.0, 1.25, POST); leg([-3.6, 0.1, -8.9], [-3.6, SOF, -14.1], 1.0, 1.25, POST);

  /* ---- the rear: the Calumet wing's west side, and the 53rd St wing's south side and west end ---- */
  const yx = (l) => l.map(([a, b, ...x]) => [LEN - b, LEN - a, ...x]);   // the rear rendering was read from the south corner
  wall("W", -MAIN, WING, LEN, L2, TOP, yx([[83.8, 92.6, "A"], [72.6, 80, "A"], [61.1, 68.6, "A"], [50.3, 57, "A"], [38.6, 45.5, "A"], [27, 34.4, "A"], [17.4, 22.9, "A"], [3.9, 13.4, "A"]]), ALL,
    { gold: new Set(["7.2", "6.3", "5.4", "5.2", "3.5", "3.3", "2.4", "2.2", "1.5", "1.3", "0.6", "0.4"]) });
  base("W", -MAIN, 0, LEN, [[2, 12, "S"], [18, 22, "D"], [30, 38], [46, 50, "D"], [64, 68, "D"], [74, 78, "D"], [86, 98], [102, 118], [121, 138], [LEN - 17.4, LEN - 6.6, "O"]]);
  wall("S", -WING, MAIN, WID - 8.6, L2, TOP, [[65.9, 73.7, "A"], [77.7, 85.9, "A"], [89.9, 97.9, "A"], [101.9, 110, "A"]], ALL, { gold: new Set(["3.6", "2.5", "3.4", "1.4", "2.3", "3.2", "1.2", "0.3"]) });
  rect("brick", "S", -WING, WID - 8.6, WID, 0, TOP, 0, BRICK);
  base("S", -WING, MAIN, WID - 8.6, [[MAIN + 0.01, WID - 18.6, "O"]]);
  // no source shows the west end: plain wall with the stair's and corridor's narrow windows
  wall("W", -WID, 0, WING - 8.6, L2, TOP, [[13.5, 17, "N"], [30.5, 34, "N"]], ALL);
  rect("brick", "W", -WID, WING - 8.6, WING, 0, TOP, 0, BRICK);
  base("W", -WID, 0, WING - 8.6, [[25.5, 33.5, "D"]]);
  // south front, over the covered patio
  wall("S", -LEN, 0, MAIN, L2, TOP, [[3.5, 10.9, "A"], [26.9, 30.4, "N"], [47.2, 54.7, "A"]], ALL);
  base("S", -LEN, 0, MAIN, [[3.4, 21.5, "O"], [23.3, 46.4, "O"]]);
  rect("brick", "E", 0, LEN - 9.9 * KE, LEN, HEAD, L2, 0, BRICK); rect("brick", "E", 0, LEN - 1.6, LEN, 0, HEAD, 0, BRICK);

  /* ---- under the 53rd St wing and inside the covered patio ---- */
  const X1 = WID - 18.6;   // the brick block at the wing's west end (bins, switchgear, stair)
  flat("matte", -X1, -MAIN, -WING + 1.6, -1.6, HEAD, DARK, -1);
  rect("brick", "E", -X1, 0, WING, 0, HEAD, 0, BRICK);
  for (const [side, at, out] of [["N", 0, -1.6], ["S", -WING, 1.6]]) quad("brick", [[-X1, HEAD, at + out], [-MAIN, HEAD, at + out], [-MAIN, HEAD, at], [-X1, HEAD, at]], [0, -1, 0], BRICK);
  for (const y of [2.6, 32, 55.5]) box("matte", -76.5, -74.6, 0, HEAD, -y - 0.95, -y + 0.95, DARK, "tb");
  const PT = LEN - 1.6;
  rect("brick", "S", -PATIO, 0, MAIN, 0, HEAD, 0, tint(BRICK, 0.95));
  for (const [a, b] of [[24.5, 31], [33, 56]]) { const n = Math.round((b - a) / 3.8); for (let i = 0; i < n; i++) rect("store", "S", -PATIO, a + (b - a) * i / n, a + (b - a) * (i + 1) / n, 0, HEAD - 0.5, 0.12, WHITE, true); }
  // the brick stair that comes forward at the patio's Calumet end
  const SY = LEN - 9.9 * KE; rect("brick", "S", -SY, 0.01, 21, 0, HEAD, 0, BRICK); rect("brick", "W", -21, PATIO, SY, 0, HEAD, 0, BRICK);
  flat("matte", -MAIN, 0, -LEN, -PATIO, HEAD, tint(CONC, 0.8), -1);
  // inner faces of the patio's piers
  for (const [a, b] of [[0, 3.4], [21.5, 23.3], [46.4, MAIN]]) { rect("brick", "N", -PT, a, b, 0, HEAD, 0, BRICK); quad("brick", [[-b, 0, -PT], [-b, 0, -LEN], [-b, HEAD, -LEN], [-b, HEAD, -PT]], [-1, 0, 0], BRICK); quad("brick", [[-a, 0, -PT], [-a, 0, -LEN], [-a, HEAD, -LEN], [-a, HEAD, -PT]], [1, 0, 0], BRICK); }
  box("brick", -MAIN + 0.02, -46.4, 0, HEAD, -PT, -LEN + 6.6, BRICK, "tbws"); box("brick", -MAIN + 0.02, -MAIN + 1.6, 0, HEAD, -LEN + 17.4, -PATIO, BRICK, "tbwn");

  /* ---- roof ---- */
  const cap = tint(DARK, 0.9), C0 = 1.1;
  flat("matte", -MAIN, 0, -LEN, -WING, RF, MEMB); flat("matte", -WID, -NT[1], -WING, 0, RF, MEMB); flat("matte", -NT[0], 0, -WING, 0, RF, MEMB); flat("matte", -NT[1], -NT[0], -WING, -ND, RF, MEMB);
  // the parapet: a dark metal cap along every edge, and the wall's inside face
  const EDGE = [[0, 0], [0, -LEN], [-MAIN, -LEN], [-MAIN, -WING], [-WID, -WING], [-WID, 0], [-NT[1], 0], [-NT[1], -ND], [-NT[0], -ND], [-NT[0], 0]];
  const orient = (i) => { const a = EDGE[i], b = EDGE[(i + 1) % EDGE.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(a[1] - b[1]) / l * -1, (a[0] - b[0]) / l * -1].map((x, k) => (k ? (b[0] - a[0]) / l : -(b[1] - a[1]) / l)); };
  const inset = (i, d) => { const n = orient((i + EDGE.length - 1) % EDGE.length), m = orient(i); return [EDGE[i][0] - (n[0] + m[0]) * d, EDGE[i][1] - (n[1] + m[1]) * d]; };
  for (let i = 0; i < EDGE.length; i++) {
    const j = (i + 1) % EDGE.length, n = orient(i), o = [n[0], 0, n[1]], q = o.map((x) => -x), p0 = inset(i, -0.12), p1 = inset(j, -0.12), q0 = inset(i, C0), q1 = inset(j, C0), at = (p, h) => [p[0], h, p[1]];
    quad("metal", [at(p0, TOP + 0.05), at(p1, TOP + 0.05), at(q1, TOP + 0.05), at(q0, TOP + 0.05)], [0, 1, 0], cap);
    quad("metal", [at(p0, TOP - 0.45), at(p1, TOP - 0.45), at(p1, TOP + 0.05), at(p0, TOP + 0.05)], o, cap);
    quad("matte", [at(q0, RF), at(q1, RF), at(q1, TOP + 0.05), at(q0, TOP + 0.05)], q, tint(MEMB, 0.9));
  }
  if (rooftop) {
    box("panel", -52, -31, RF, 78, -43.5, -32, tint(GRAY, 1.05)); flat("matte", -51.4, -31.6, -42.9, -32.6, 78.06, MEMB);   // lift overrun
    box("panel", -20, -9, RF, 77, -LEN + 8, -LEN + 26, tint(GRAY, 1.05)); flat("matte", -19.4, -9.6, -LEN + 8.6, -LEN + 25.4, 77.06, MEMB); // stair to the roof
    const unit = (u, v, a, b, t) => {
      box("matte", u - a - 0.3, u + a + 0.3, RF, RF + 0.9, v - b - 0.3, v + b + 0.3, tint(UNIT, 0.7)); box("metal", u - a, u + a, RF + 0.9, RF + t, v - b, v + b, UNIT);
      for (const k of (b > a ? [-0.45, 0.45] : [0])) disc(u, v + k * b, RF + t, RF + t + 0.35, Math.min(a, b) * 0.62, tint(UNIT, 0.6), tint(UNIT, 0.42), 16);
    };
    unit(-29, -70, 3.4, 6, 5.2); unit(-29, -112, 3.4, 6, 5.2); unit(-82, -29, 6, 3.2, 5); unit(-104, -29, 3, 3, 4.2);
    for (const y of [84, 92, 100, 126, 134]) for (const x of [24, 31]) { box("matte", -x - 1.3, -x + 1.3, RF, RF + 2.9, -y - 1.3, -y + 1.3, tint(UNIT, 0.92)); disc(-x, -y, RF + 2.9, RF + 3.05, 0.95, DARK, tint(DARK, 0.7), 12); }
    for (const [u, v] of [[-12, -60], [-46, -88], [-12, -120], [-70, -14], [-95, -46], [-112, -12], [-46, -140]]) disc(u, v, RF, RF + 1.5, 0.35, UNIT, tint(UNIT, 0.5), 8);
  }

  /* ---- the site, as the site plan draws it: walks, plaza paving, lawns, drive, garden and playground ---- */
  if (landscape) {
    const G = 0.16, H = 0.34, LOTW = -147.5, LOTS = LEN + 30, k = -LOTS;
    // flat pieces only touch, never overlap; big ones are cut up so light falls evenly
    const slab = (mat, u0, u1, v0, v1, h, c) => { const nu = Math.max(1, Math.round(Math.abs(u1 - u0) / 16)), nv = Math.max(1, Math.round(Math.abs(v1 - v0) / 16)); for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) flat(mat, u0 + (u1 - u0) * i / nu, u0 + (u1 - u0) * (i + 1) / nu, v0 + (v1 - v0) * j / nv, v0 + (v1 - v0) * (j + 1) / nv, h, tint(c, 0.985 + r() * 0.03)); };
    const lawn = (a, b, c, d) => slab("leaf", a, b, c, d, G, LAWN), walk = (a, b, c, d) => slab("matte", a, b, c, d, H, WALK);
    // 53rd St: public walk, then grass with trees on both sides of the path to the rear door
    walk(-126, 3.4, 16.4, 22); walk(-147.5, -144.2, 16.4, 22);
    slab("matte", -144.2, -126, 16.4, 22, 0.26, tint(WALK, 0.93));
    lawn(-126, -64.4, 0.4, 16.4); walk(-64.4, -58, -LEN + 0, 16.4); lawn(-58, -PZ_W, 0.4, 16.4); flat("matte", -58, -PZ_W, 0, 0.4, G, WALK);
    // Calumet Ave: public walk, parkway with street trees, the planted strip along the building
    walk(3.4, 10, k, 22); lawn(10, 17.4, k, 6); walk(10, 17.4, 6, 22);
    lawn(0.02, 3.4, -PATIO + 0, -PZ_S); lawn(0.02, 3.4, k, -PATIO);
    slab("paver", -PZ_W, 0, -PZ_S, 16.4, H, col("#b9694a")); slab("paver", 0, 3.4, -PZ_S, 16.4, H, col("#b9694a"));
    // the covered patio, garden beds and play area at the south end
    walk(-MAIN, -0.02, -LEN, -PATIO); walk(-64.4, -58, k + 2, -LEN); lawn(-64.4, 0.02, k, k + 2);
    slab("leaf", -58, -48.5, k + 2, -LEN, G, tint(LAWN, 0.95)); slab("matte", -48.5, 0.02, k + 2, -LEN, 0.26, col("#b4583c"));
    for (let i = 0; i < 4; i++) { const v = -LEN - 3 - i * 6.6; box("wood", -56.5, -50, G, G + 1.5, v - 3.4, v, tint(WOOD, 0.85)); clump(-56, -50.5, v - 3, v - 0.4, G + 1.4, 1.2); }
    // the drive from 53rd St, bending south-west to the alley under the Green Line, and the grass between it and the parking
    const ASPH = col("#8d8d8b"), dq = (p) => quad("matte", p.map(([a, b]) => [a, 0.2, b]), [0, 1, 0], ASPH);
    dq([[-143.8, 16.4], [-125.6, 16.4], [-125.6, -88], [-143.8, -88]]); dq([[-143.8, -88], [-125.6, -88], [-125.6, -112], [-141.8, -112]]);
    dq([[-141.8, -112], [-125.6, -112], [-143.2, k], [LOTW, k], [LOTW, -141]].slice(0, 4)); quad("matte", [[-141.8, 0.2, -112], [-143.2, 0.2, k], [LOTW, 0.2, k], [LOTW, 0.2, -141]], [0, 1, 0], ASPH);
    quad("leaf", [[-125.6, G, -80.6], [-120.2, G, -80.6], [-120.2, G, k], [-125.6, G, -112]], [0, 1, 0], LAWN); quad("leaf", [[-125.6, G, -112], [-120.2, G, -112], [-120.2, G, k], [-143.2, G, k]].filter((_, i) => i !== 1).concat([[-125.6, G, -112]]), [0, 1, 0], LAWN);
    lawn(-125.6, WID * -1, -WING, 0.4); lawn(LOTW, -143.8, -88, 16.4);
    // kerbs' faces to the streets
    for (const [p, o] of [[[[17.4, 0, k], [17.4, 0, 22]], [1, 0, 0]], [[[LOTW, 0, 22], [17.4, 0, 22]], [0, 0, 1]]]) quad("matte", [p[0], p[1], [p[1][0], G, p[1][2]], [p[0][0], G, p[0][2]]], o, WALK);
    // trees where the plan puts them
    for (const y of [2, 20, 41, 61, 81, 101, 121, 142, 162, 182]) tree(13.7, -y, G, 17 + r() * 4);
    for (const x of [111.7, 92.6, 72.9, 51.4, 33.2]) tree(-x, 9.6, G, 15 + r() * 4);
    for (const [u, v] of [[-126, -160.5], [-128.5, -187]]) tree(u, v, G, 16 + r() * 3);
    // the low hedge along the Calumet front
    clump(0.5, 3, -PATIO + 1, -PZ_S - 1, G, 1.3);
    // plaza: planters and bike racks; patio: tables
    for (const [u, v] of [[-7.6, -4.4], [-3.2, -22.5], [-21, -24.5], [-16.2, -22], [-16.5, -27]]) planter(u - 1.6, u + 1.6, v - 1.6, v + 1.6, H, 1.7, 1.4);
    const hoop = (u, v, along) => { for (const d of [-1.3, 1.3]) { const a = along ? u + d : u, b = along ? v : v + d; box("metal", a - 0.1, a + 0.1, H, H + 2.8, b - 0.1, b + 0.1, MULL, "b"); } box("metal", u - (along ? 1.4 : 0.1), u + (along ? 1.4 : 0.1), H + 2.7, H + 2.9, v - (along ? 0.1 : 1.4), v + (along ? 0.1 : 1.4), MULL, ""); };
    for (let i = 0; i < 4; i++) hoop(1.6, -PZ_S + 3 + i * 2.6, true); for (let i = 0; i < 8; i++) hoop(-25 - i * 2.6, -PATIO - 3.4, false);
    for (const [u, v] of [[-30, -156], [-39, -156]]) { disc(u, v, H + 2.4, H + 2.55, 1.7, MULL, tint(UNIT, 1.05), 16); disc(u, v, H, H + 2.4, 0.18, MULL, MULL, 8); for (const a of [0.8, 2.4, 3.9, 5.5]) disc(u + 2.7 * Math.cos(a), v + 2.7 * Math.sin(a), H, H + 1.5, 0.65, MULL, tint(YEL, 0.85), 10); }
    // playground: a platform with a roof and slide, a climber and swings (the plan's kinds of equipment, simplified)
    const B = 0.26, py = -LEN - 14, blue = col("#3d6f96"), red = col("#c9503a");
    for (const a of [-39, -33]) for (const b of [py - 3, py + 3]) box("metal", a - 0.2, a + 0.2, B, B + 9.4, b - 0.2, b + 0.2, blue, "b");
    box("matte", -39.1, -32.9, B + 4, B + 4.4, py - 3.1, py + 3.1, YEL, ""); for (const s of [-1, 1]) quad("panel", [[-39.8, B + 9.2, py + s * 3.8], [-32.2, B + 9.2, py + s * 3.8], [-32.2, B + 11.6, py], [-39.8, B + 11.6, py]], [0, 1, s], red);
    quad("panel", [[-32.8, B + 4.4, py - 1.1], [-32.8, B + 4.4, py + 1.1], [-24, B + 0.5, py + 1.1], [-24, B + 0.5, py - 1.1]], [0.4, 1, 0], red); for (const s of [-1.1, 1.1]) quad("panel", [[-32.8, B + 4.4, py + s], [-24, B + 0.5, py + s], [-24, B + 1.2, py + s], [-32.8, B + 5.1, py + s]], [0, 0, s], red);
    for (const a of [-17.5, -6]) for (const s of [-2, 2]) box("metal", a - 0.17, a + 0.17, B, B + 8, py - 4 + s - 0.17, py - 4 + s + 0.17, blue, "b"); box("metal", -17.6, -5.9, B + 8, B + 8.35, py - 4.2, py - 3.8, blue, ""); for (const a of [-17.5, -6]) box("metal", a - 0.17, a + 0.17, B + 7.8, B + 8, py - 6, py - 2, blue, "");
    for (const a of [-14.4, -9.2]) { for (const s of [-0.8, 0.8]) box("metal", a + s - 0.04, a + s + 0.04, B + 1.9, B + 8, py - 4.04, py - 3.96, MULL, "tb"); box("matte", a - 0.9, a + 0.9, B + 1.75, B + 1.95, py - 4.4, py - 3.6, MULL, ""); }
    // the fence round the play area and garden
    rail([[-0.6, -LEN - 0.4], [-0.6, k + 1.2]], G, 4, 1.6, DARK); rail([[-0.6, k + 1.2], [-58, k + 1.2]], G, 4, 1.6, DARK);
  }
  function disc(u, v, h0, h1, rad, c, cap, n = 20) {
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, A = [u + rad * Math.cos(a), v + rad * Math.sin(a)], B = [u + rad * Math.cos(b), v + rad * Math.sin(b)];
      quad("matte", [[A[0], h0, A[1]], [B[0], h0, B[1]], [B[0], h1, B[1]], [A[0], h1, A[1]]], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)], c);
      if (i % 2 === 0) { const e = (i + 2) / n * 2 * Math.PI; quad("matte", [[u, h1, v], [A[0], h1, A[1]], [B[0], h1, B[1]], [u + rad * Math.cos(e), h1, v + rad * Math.sin(e)]], [0, 1, 0], cap); }
    }
  }
  // Metal rails and posts along a path; `step` is the picket spacing
  function rail(path, h, height, step, c = MULL, w = 0.09) {
    for (let i = 0; i + 1 < path.length; i++) {
      const [a, b] = [path[i], path[i + 1]], along = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]), len = along ? Math.abs(b[0] - a[0]) : Math.abs(b[1] - a[1]);
      const lo = [Math.min(a[0], b[0]), Math.min(a[1], b[1])], n = Math.max(1, Math.round(len / step));
      for (const y of [h + 0.3, h + height - 0.2]) box("metal", lo[0] - (along ? 0 : w), along ? lo[0] + len : lo[0] + w, y, y + 0.2, lo[1] - (along ? w : 0), along ? lo[1] + w : lo[1] + len, c, "");
      for (let j = 0; j <= n; j++) {
        const x = lo[0] + (along ? len * j / n : 0), y = lo[1] + (along ? 0 : len * j / n), t = w * 0.7;
        box("metal", x - t, x + t, h, h + height - 0.2, y - t, y + t, c, "tb");
      }
    }
  }
  // A planter: a dark metal box with a mound of leaves
  function planter(u0, u1, v0, v1, h, tall, leaf = 1.2) {
    box("metal", u0, u1, h, h + tall, v0, v1, col("#4a4e51"));
    clump(u0 + 0.15, u1 - 0.15, v0 + 0.15, v1 - 0.15, h + tall - 0.1, leaf);
  }
  // Low leafy mounds filling a bed: rounded six-sided tufts in several greens
  function clump(u0, u1, v0, v1, h, height) {
    const s = Math.max(1.1, Math.min(2.4, Math.min(u1 - u0, v1 - v0))), nu = Math.max(1, Math.round((u1 - u0) / s)), nv = Math.max(1, Math.round((v1 - v0) / s));
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const u = u0 + (u1 - u0) * (i + 0.5) / nu, v = v0 + (v1 - v0) * (j + 0.5) / nv, ru = (u1 - u0) / nu * 0.62, rv = (v1 - v0) / nv * 0.62;
      const top = height * (0.75 + r() * 0.4), c = tint(mix(col("#4f6b34"), col("#7e9350"), r()), 0.9 + r() * 0.2), n = 10, a0 = r();
      const ring = (k, f, y) => { const a = (k / n + a0) * 2 * Math.PI; return [u + ru * f * Math.cos(a), h + y, v + rv * f * Math.sin(a)]; };
      for (let k = 0; k < n; k++) {
        const m = (k + 0.5 + a0 * n) / n * 2 * Math.PI, o = [Math.cos(m), 0.3, Math.sin(m)], N = (q, y) => { const a = (q / n + a0) * 2 * Math.PI, w = Math.sqrt(1 - y * y); return [w * Math.cos(a), y, w * Math.sin(a)]; };
        quad("leaf", [ring(k, 1, 0), ring(k + 1, 1, 0), ring(k + 1, 0.82, top * 0.7), ring(k, 0.82, top * 0.7)], o, [tint(c, 0.7), tint(c, 0.7), c, c], [N(k, 0.1), N(k + 1, 0.1), N(k + 1, 0.6), N(k, 0.6)]);
        if (k % 2 === 0) quad("leaf", [[u, h + top, v], ring(k, 0.82, top * 0.7), ring(k + 1, 0.82, top * 0.7), ring(k + 2, 0.82, top * 0.7)], [0, 1, 0], c, [[0, 1, 0], N(k, 0.6), N(k + 1, 0.6), N(k + 2, 0.6)]);
      }
    }
  }

  // A young street tree: a tapered trunk, three limbs and a crown of overlapping leafy lobes
  function tree(u, v, h, tall) {
    const bark = col("#5d5146"), n = 7, tr = (y) => 0.42 - 0.2 * (y / (tall * 0.6));
    const ring = (y, k) => { const a = k / n * 2 * Math.PI; return [u + tr(y) * Math.cos(a), h + y, v + tr(y) * Math.sin(a)]; };
    for (let k = 0; k < n; k++) { const a = (k + 0.5) / n * 2 * Math.PI; quad("leaf", [ring(0, k), ring(0, k + 1), ring(tall * 0.6, k + 1), ring(tall * 0.6, k)], [Math.cos(a), 0, Math.sin(a)], bark); }
    const base = mix(col("#4c6b34"), col("#66853f"), r());
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4 + r(), d = i === 0 ? 0 : 1.5 + r() * 1.3, y = tall * (i === 0 ? 0.8 : 0.5 + 0.05 * i), rad = 3 + r() * 0.9, seed = r() * 9;
      lobe(u + d * Math.cos(a), h + y, v + d * Math.sin(a), rad, seed, tint(base, 0.85 + r() * 0.3));
    }
  }
  function lobe(u, h, v, rad, seed, c) {
    const nA = 12, nB = 8, pt = (i, j) => { const a = i / nA * 2 * Math.PI, b = -Math.PI / 2 + j / nB * Math.PI, w = rad * (1 + 0.16 * Math.sin((i % nA) * 1.9 + seed + j * 1.7)); return [u + w * Math.cos(b) * Math.cos(a), h + w * 0.85 * Math.sin(b), v + w * Math.cos(b) * Math.sin(a)]; };
    const shade = (p) => tint(c, 0.78 + 0.3 * (p[1] - h + rad) / (2 * rad));
    for (let i = 0; i < nA; i++) for (let j = 0; j < nB; j++) { const q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)], m = (i + 0.5) / nA * 2 * Math.PI, e = -Math.PI / 2 + (j + 0.5) / nB * Math.PI;
      const o = [Math.cos(e) * Math.cos(m), Math.sin(e), Math.cos(e) * Math.sin(m)]; const Q = j === 0 ? [q[2], q[3], q[0], q[1]] : q, N = Q.map((p) => { const d = [p[0] - u, (p[1] - h) / 0.72, p[2] - v], l = Math.hypot(...d); return d.map((x) => x / l); });
      quad("leaf", Q, o, Q.map(shade), N); }
  }

  /* ---- one mesh per material ---- */
  let triangles = 0, materials = 0;
  for (const [k, b] of Object.entries(BUF)) {
    if (!b.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); if (MAT[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, MAT[k]); m.name = k; m.castShadow = k !== "guard"; m.receiveShadow = true; inner.add(m);
    triangles += b.i.length / 3; materials++;
  }
  const group = new THREE.Group(); group.name = "5300-s-calumet";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials };
  return group;
}

// The building's outline seen from above, feet
const OUTLINE = [[0, 0], [0, -LEN], [-MAIN, -LEN], [-MAIN, -WING], [-WID, -WING], [-WID, 0]];
const ring = (pts, origin) => { const [ox, oz] = shift(origin); return pts.map(([u, v]) => { const [x, z] = toLocal(u, v); return [x + ox, z + oz]; }); };

// The site and its walks, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function calumet5300Site(origin = CALUMET_5300_CENTRE) {
  return ring([[17.4, 22], [17.4, -LEN - 30], [-147.5, -LEN - 30], [-147.5, 22]], origin);
}
// The building as one flat closed ring [x, z, x, z, ...] of local metres round origin, so the map can hide its own copy
export function calumet5300BuildingFootprints(origin = CALUMET_5300_CENTRE) {
  return [ring([...OUTLINE, OUTLINE[0]], origin).flat()];
}
