/*
 * Joffrey Tower, 8 E Randolph St at State (Booth Hansen for Smithfield Properties, 2008), and the Page Brothers Building,
 * 177-191 N State St at Lake (John M. Van Osdel, 1872; a sixth story, a new State St front and a new cornice in the 1890s
 * and 1902; gutted and rebuilt behind its fronts in the late 1980s; Chicago Landmark, 1983). Two buildings in one module,
 * for Chicago Cityscape's Development Map (zoom 16-18, tilted). The Chicago Theatre stands between them and has its own
 * model (../chicago-theatre/); nothing here crosses into it, nor into ../state-lake-station/ on Lake St.
 *
 * What it draws:
 *   - Joffrey Tower: the four-story glass and gray metal podium (five bays on State, four on Randolph) with blank blades on
 *     brackets; its sedum roof with planters and small trees; the slab tower on two legs with the opening between them;
 *     the white-gray aluminum grid, 23 residential floors, recessed balconies; the white roof with two penthouses.
 *   - Page Brothers: the eight-bay cast-iron Lake St front (segmental arches on floors 2-5) with its fire escape; the brick
 *     State St front over a dark green iron base; the bracketed cornice; the set-back penthouse and its roof units.
 *
 * It replaces OpenStreetMap ways 124873943 (Joffrey Tower, with its building:part ways 1446193243 and 1446193244) and
 * 124873930 (Page Brothers Building).
 *
 * MEASURED
 *   - Both outlines, and the line between podium and tower: OpenStreetMap, checked against the 2022 LiDAR.
 *   - From the street (181.0 m NAVD88), 2022 Cook County LiDAR: podium roof 27 m, tower roof 119 m, penthouses 125 m (the
 *     published height is 125 m, 410 ft), roof trees 30-31 m; Page Brothers cornice 27 m, penthouse 30.3 m, units 32-34 m.
 *   - From Cook County's 2025 orthophoto (about +-0.5 m): everything on the roofs, the podium's brackets, the cornice's reach.
 * FROM PHOTOS AND DRAWINGS (model-library/joffrey-tower/joffrey-tower.md)
 *   - The bays, the grid, the balconies' places, the four tall bands under the residential floors, the opening's top, and
 *     both of Page Brothers' fronts, scaled between the measured outline and heights (about +-0.4 m).
 *   - The two legs one bay wide, with a core between them: Booth Hansen's model photo, which differs from the built tower
 *     in its details.
 * ASSUMED
 *   - Floor levels between the measured heights: podium 6.7 m, tall bands 5.33 m, residential 3.07 m a floor.
 *   - Joffrey: the opening going right through to the east; the core's size; the balconies' depth (1.9 m); the east face as a
 *     mirror of the west; the podium's plain north and east walls; tree species; ages and stains.
 *   - Page Brothers: the Lake St front's exact heights and the fire escape's shape; the ground floor on Lake St; the
 *     penthouse's windows; the plain east and south walls.
 * Left out: names and logos, ads, the sidewalks, the subway entrance and the bus shelter.
 *
 * Coordinates: local meters about JOFFREY_TOWER_CENTRE (the tower's center): x east, y up, z south; y = 0 is the street.
 * Pass { THREE, origin: [lon, lat] }. Counts are on the group as userData.counts: 24,032 triangles, 31 materials, canvas textures of at most 1024 px.
 */
export const JOFFREY_TOWER_CENTRE = [-87.627507, 41.884842];
// [west, south, east, north]: both buildings with the blades, cornice and fire escape over the sidewalks
export const JOFFREY_TOWER_BBOX = [-87.627736, 41.884592, -87.627294, 41.885660];

const shift = ([lon0, lat0], [lon, lat] = JOFFREY_TOWER_CENTRE) =>
  [(lon - lon0) * 111320 * Math.cos(lat0 * Math.PI / 180), (lat0 - lat) * 111070];

// ---- OpenStreetMap's outlines, [lon, lat], unclosed ----
const OSM_JOFFREY = [[-87.62771, 41.8850651], [-87.6275593, 41.885067], [-87.6273077, 41.88507], [-87.6273065, 41.8850111],
  [-87.6273043, 41.8849138], [-87.6272978, 41.8846157], [-87.6274188, 41.8846142], [-87.6275573, 41.8846126],
  [-87.6276499, 41.8846114], [-87.6277001, 41.8846108]];
const OSM_TOWER_PART = [[-87.6275593, 41.885067], [-87.6275573, 41.8846126], [-87.6274188, 41.8846142], [-87.6272978, 41.8846157],
  [-87.6273065, 41.8850111], [-87.6273077, 41.88507]];
const OSM_PODIUM_PART = [[-87.62771, 41.8850651], [-87.6275593, 41.885067], [-87.6275573, 41.8846126], [-87.6276499, 41.8846114],
  [-87.6277001, 41.8846108]];
const OSM_PAGE = [[-87.6274823, 41.8856455], [-87.6274756, 41.885348], [-87.6277184, 41.8853475], [-87.6277185, 41.8853879],
  [-87.6277187, 41.8854283], [-87.6277188, 41.8854529], [-87.6277201, 41.8856109], [-87.6277199, 41.8856259], [-87.6277202, 41.8856438]];

// The basemap buildings the model replaces, as flat closed rings [x, z, x, z, ...] of local meters round origin
export function joffreyTowerBuildingFootprints(origin = JOFFREY_TOWER_CENTRE) {
  return [OSM_JOFFREY, OSM_TOWER_PART, OSM_PODIUM_PART, OSM_PAGE].map((ring) => [...ring, ring[0]].flatMap((p) => shift(origin, p)));
}
// The same ground as rings of [x, z] points, for clearing a city layer's buildings and trees
export function joffreyTowerSite(origin = JOFFREY_TOWER_CENTRE) {
  return [OSM_JOFFREY, OSM_PAGE].map((ring) => ring.map((p) => shift(origin, p)));
}

// ---- Corners, local meters [x, z] ----
const J = { nw: [-16.82, -24.78], sw: [-16.0, 25.68], se: [17.34, 25.14], ne: [16.52, -25.32] };
// (its south and east walls are held 8 cm inside the outline, clear of the Chicago Theatre's walls)
const G = { nw: [-17.66, -89.06], sw: [-17.53, -56.24], se: [2.51, -56.28], ne: [1.97, -89.22] };

/*
 * A frame is one wall's own axes: s along the wall from a to b, y up, d outward. Walls run north to south on the west side,
 * west to east on the south, and so on round, so that d always points away from the building.
 */
const frame = (a, b, inset = 0) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n = [-t[1], t[0]];
  return { o: [a[0] + t[0] * inset - n[0] * inset, a[1] + t[1] * inset - n[1] * inset], t, n, len: len - 2 * inset };
};
const at = (F, s, y, d) => [F.o[0] + F.t[0] * s + F.n[0] * d, y, F.o[1] + F.t[1] * s + F.n[1] * d];
const WORLD = { o: [0, 0], t: [1, 0], n: [0, 1], len: 0 };      // s = x, d = z

// A seeded random number generator, so every build is the same
const seeded = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// ---- Heights, meters above the street ----
const POD = { floors: [0, 6.9, 13.6, 20.3, 27.0], roof: 26.7, top: 27.6 };
const TALL = [27.0, 32.33, 37.67, 43.0, 48.33];                 // the four tall bands (floors 5-8)
const RES0 = 48.33, RES = 23, PITCH = (119.0 - RES0) / RES;     // the residential floors (9-31 or 32, by the source)
const LOW = RES0 + 6 * PITCH;                                   // the wide balconies start here
const ROOF = 118.9, PARAPET = 119.65, PENT = 124.9;
const PG = { base: 10.35, wall: 25.2, cornice: 27.3, terrace: 26.4, roof: 30.3 };

export function buildJoffreyTower({ THREE, origin = JOFFREY_TOWER_CENTRE } = {}) {
  const hasDom = typeof document !== "undefined";
  const parts = {};                                             // material name -> { pos, uv }

  // ---- Textures, painted in code; each covers "tile" meters ----
  const paint = (w, h, draw) => {
    if (!hasDom) return null;
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };
  const speckle = (g, w, h, n, colors, r, size) => {
    for (let i = 0; i < n; i++) { g.fillStyle = colors[(r() * colors.length) | 0]; g.beginPath(); g.ellipse(r() * w, r() * h, size * (0.2 + r() * 0.5), size * (0.2 + r() * 0.5), 0, 0, 7); g.fill(); }
  };
  // The tower's glass: 8 floors by 10 panes, each its own shade; some with blinds
  const towerGlass = paint(1024, 1024, (g, w, h) => {
    const r = seeded(21), shades = ["#93aab2", "#8aa2ab", "#9cb2b9", "#8199a3", "#a6bac0", "#78919b", "#8fa8af"];
    const pw = w / 10, ph = h / 8;
    for (let f = 0; f < 8; f++) {
      let shade = shades[(r() * shades.length) | 0];
      for (let p = 0; p < 10; p++) {
        if (r() < 0.45) shade = shades[(r() * shades.length) | 0];
        g.fillStyle = shade; g.fillRect(p * pw, f * ph, pw + 1, ph + 1);
        if (r() < 0.18) { g.fillStyle = "rgba(222,224,218,0.34)"; g.fillRect(p * pw, f * ph, pw, ph * (0.35 + 0.5 * r())); }
        if (r() < 0.2) { g.fillStyle = "rgba(38,54,62,0.16)"; g.fillRect(p * pw, f * ph + ph * 0.45, pw, ph * 0.55); }
        g.fillStyle = "#c6ced0"; g.fillRect(p * pw - 3, f * ph, 6, ph);
      }
    }
  });
  // The podium's glass: dimmer, with ceilings and light behind it
  const podGlass = paint(512, 512, (g, w, h) => {
    const r = seeded(33);
    g.fillStyle = "#6c7f86"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) {     // (each pane a little lighter or darker, brighter toward the top)
      g.fillStyle = ["rgba(160,180,186,0.16)", "rgba(40,54,60,0.14)", "rgba(196,206,204,0.12)"][(r() * 3) | 0]; g.fillRect(i * w / 6, j * h / 4, w / 6, h / 4);
    }
    for (let i = 0; i < 5; i++) { g.fillStyle = "rgba(214,222,220,0.10)"; g.beginPath(); const x = r() * w, k = 30 + r() * 60; g.moveTo(x, 0); g.lineTo(x + k, 0); g.lineTo(x + k - 90, h); g.lineTo(x - 90, h); g.fill(); }
  });
  // Four sash windows side by side, for Page Brothers: green frame, meeting rail, shades at different heights
  const sash = paint(1024, 512, (g, w, h) => {
    const r = seeded(5), u = w / 4;
    for (let i = 0; i < 4; i++) {
      g.fillStyle = "#3f6a5e"; g.fillRect(i * u, 0, u, h);
      g.fillStyle = ["#57696f", "#4b5c62", "#657980", "#516268"][i]; g.fillRect(i * u + 16, 16, u - 32, h - 40);
      g.fillStyle = "rgba(226,224,212,0.85)"; g.fillRect(i * u + 16, 16, u - 32, [150, 40, 230, 90][i]);
      g.fillStyle = "rgba(170,195,202,0.25)"; g.fillRect(i * u + 16 + r() * 60, 16, 50, h - 40);
      g.fillStyle = "#3f6a5e"; g.fillRect(i * u, h * 0.47, u, 20);
    }
  });
  const brick = (base, course) => paint(512, 512, (g, w, h) => {
    const r = seeded(11); g.fillStyle = base; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 1500, ["rgba(255,248,230,0.05)", "rgba(60,46,34,0.045)", "rgba(120,98,76,0.05)"], r, 22);
    g.fillStyle = "rgba(60,48,36,0.16)"; for (let y = 0; y < h; y += course) g.fillRect(0, y, w, 1.5);
  });
  const rustic = paint(256, 512, (g, w, h) => {
    const r = seeded(12); g.fillStyle = "#b0a38d"; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 500, ["rgba(255,248,230,0.10)", "rgba(60,46,34,0.10)"], r, 26);
    for (let y = 0; y < h; y += 64) { g.fillStyle = "rgba(48,38,30,0.62)"; g.fillRect(0, y, w, 9); g.fillStyle = "rgba(255,250,236,0.25)"; g.fillRect(0, y + 9, w, 4); }
  });
  const panel = (base, line, stain) => paint(512, 512, (g, w, h) => {
    const r = seeded(14); g.fillStyle = base; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 260, stain, r, 60);
    g.fillStyle = line; for (let i = 0; i < 4; i++) { g.fillRect(i * w / 4, 0, 3, h); g.fillRect(0, i * h / 4, w, 3); }
  });
  const roofing = (base, marks, seam) => paint(512, 512, (g, w, h) => {
    const r = seeded(17); g.fillStyle = base; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 700, marks, r, 34);
    if (seam) { g.fillStyle = seam; for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, 0, 2, h); }
  });
  const sedum = paint(512, 512, (g, w, h) => {
    const r = seeded(18); g.fillStyle = "#8f8f72"; g.fillRect(0, 0, w, h);
    speckle(g, w, h, 5200, ["#808a62", "#a39c82", "#788258", "#aea68c", "#8b8069", "#8f9670"], r, 13);
  });
  const louver = paint(64, 256, (g, w, h) => { g.fillStyle = "#a3a7a5"; g.fillRect(0, 0, w, h); g.fillStyle = "#5e6463"; for (let y = 0; y < h; y += 16) g.fillRect(0, y, w, 7); });

  // ---- Materials: [color, texture, tile width m, tile height m, roughness] ----
  const LOOKS = {
    towerGlass: ["#84a0a9", towerGlass, 12.5, 8 * PITCH, 0.5], podGlass: ["#5e7178", podGlass, 11, 7, 0.55],
    frame: ["#dde1e1"], spandrel: ["#a9b2b4", panel("#aab3b5", "#959ea1", ["rgba(255,255,255,0.05)", "rgba(70,80,84,0.03)"]), 5, 5],
    recess: ["#b9bfbf"], balGlass: ["#8fb0ae"], dark: ["#39424a"], core: ["#b9b8b1", panel("#bbbab3", "#a4a39c", ["rgba(90,88,80,0.035)", "rgba(255,255,255,0.05)"]), 8, 8],
    podMetal: ["#b3b9ba", panel("#b4babb", "#949b9d", ["rgba(120,124,84,0.05)", "rgba(255,255,255,0.05)", "rgba(80,88,90,0.035)"]), 6, 5.4], podSlot: ["#5c6568"], blade: ["#e2e4e2"],
    sedum: ["#8d9270", sedum, 9, 9, 0.95], soil: ["#6d7a45"], leaf: ["#66803f"], trunk: ["#6a5a4a"],
    membrane: ["#e6e7e3", roofing("#e8e9e5", ["rgba(120,120,110,0.05)", "rgba(255,255,255,0.12)"], "rgba(120,124,122,0.35)"), 12, 12, 0.9],
    pent: ["#dad8d0", panel("#dcdad2", "#c5c2b8", ["rgba(130,120,100,0.035)", "rgba(255,255,255,0.07)"]), 8, 8], louver: ["#8f9593", louver, 1.2, 1.6],
    unit: ["#c9ccc9"], unitDark: ["#7a7f7e"],
    brick: ["#b3a58e", brick("#b4a68f", 8), 3.6, 3.6, 0.9], rustic: ["#a99c86", rustic, 1.5, 3.0, 0.9], trim: ["#bfb39d"], sideBrick: ["#94816b", brick("#978775", 8), 4, 4, 0.95],
    iron: ["#c4b9a4"], ironShade: ["#aa9f8a"], green: ["#34524c"], greenDark: ["#26403b"], sash: ["#4d6660", sash, 4, 1],
    pageRoof: ["#c4c1b6", roofing("#c6c3b8", ["rgba(100,92,76,0.07)", "rgba(255,255,255,0.10)", "rgba(80,76,66,0.05)"]), 10, 10, 0.95], escape: ["#2a2c2d"],
  };

  // ---- Geometry: everything goes into one list of triangles per material ----
  const quad = (m, a, b, c, d, ua, ub, uc, ud) => {
    const p = parts[m] ||= { pos: [], uv: [] }, [, , tw = 1, th = 1] = LOOKS[m];
    const same = (p1, p2) => Math.abs(p1[0] - p2[0]) + Math.abs(p1[1] - p2[1]) + Math.abs(p1[2] - p2[2]) < 1e-5;
    for (const tri of [[[a, ua], [b, ub], [c, uc]], [[a, ua], [c, uc], [d, ud]]]) {
      if (same(tri[0][0], tri[1][0]) || same(tri[1][0], tri[2][0]) || same(tri[0][0], tri[2][0])) continue;   // (a quad may close to a triangle)
      for (const [v, u] of tri) { p.pos.push(...v); p.uv.push(u[0] / tw, u[1] / th); }
    }
  };
  // One flat piece facing outward on a wall, at distance d
  const face = (m, F, s0, s1, y0, y1, d) => quad(m, at(F, s0, y0, d), at(F, s1, y0, d), at(F, s1, y1, d), at(F, s0, y1, d), [s0, y0], [s1, y0], [s1, y1], [s0, y1]);
  // One flat piece facing up (or down, with up = false)
  const flat = (m, F, s0, s1, d0, d1, y, up = true) => (up
    ? quad(m, at(F, s0, y, d1), at(F, s1, y, d1), at(F, s1, y, d0), at(F, s0, y, d0), [s0, d1], [s1, d1], [s1, d0], [s0, d0])
    : quad(m, at(F, s0, y, d0), at(F, s1, y, d0), at(F, s1, y, d1), at(F, s0, y, d1), [s0, d0], [s1, d0], [s1, d1], [s0, d1]));
  // The ends of a box: facing along -s (left) or +s (right)
  const end = (m, F, s, y0, y1, d0, d1, right) => (right
    ? quad(m, at(F, s, y0, d1), at(F, s, y0, d0), at(F, s, y1, d0), at(F, s, y1, d1), [d1, y0], [d0, y0], [d0, y1], [d1, y1])
    : quad(m, at(F, s, y0, d0), at(F, s, y0, d1), at(F, s, y1, d1), at(F, s, y1, d0), [d0, y0], [d1, y0], [d1, y1], [d0, y1]));
  // A box on a wall; "skip" names the faces nobody sees: b back, l left, r right, t top, u underside
  const box = (m, F, s0, s1, y0, y1, d0, d1, skip = "b") => {
    face(m, F, s0, s1, y0, y1, d1);
    if (!skip.includes("b")) quad(m, at(F, s1, y0, d0), at(F, s0, y0, d0), at(F, s0, y1, d0), at(F, s1, y1, d0), [s1, y0], [s0, y0], [s0, y1], [s1, y1]);
    if (!skip.includes("l")) end(m, F, s0, y0, y1, d0, d1, false);
    if (!skip.includes("r")) end(m, F, s1, y0, y1, d0, d1, true);
    if (!skip.includes("t")) flat(m, F, s0, s1, d0, d1, y1);
    if (!skip.includes("u")) flat(m, F, s0, s1, d0, d1, y0, false);
  };
  // A box in plain map axes, standing on a roof: x0..x1, z0..z1
  const block = (m, x0, x1, z0, z1, y0, y1) => box(m, WORLD, x0, x1, y0, y1, z0, z1, "u");
  /*
   * A wall with rectangular holes. Each hole: s0, s1, y0, y1, depth, the look of its sides (rev), and of its back (back;
   * none leaves it open). The wall is cut on a grid of the holes' edges, and cells beside each other are joined.
   */
  const wall = (m, F, s0, s1, y0, y1, holes, d = 0) => {
    const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h.y0, h.y1])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let j = 0; j + 1 < ys.length; j++) {
      const mid = (ys[j] + ys[j + 1]) / 2;
      let s = s0;
      for (const h of holes.filter((q) => q.y0 < mid && q.y1 > mid).sort((a, b) => a.s0 - b.s0)) {
        if (h.s0 > s + 1e-6) face(m, F, s, h.s0, ys[j], ys[j + 1], d);
        s = h.s1;
      }
      if (s1 > s + 1e-6) face(m, F, s, s1, ys[j], ys[j + 1], d);
    }
    for (const h of holes) {
      const e = d - h.depth, rev = h.rev || m;
      end(rev, F, h.s0, h.y0, h.y1, e, d, true); end(rev, F, h.s1, h.y0, h.y1, e, d, false);
      if (h.top !== false) flat(rev, F, h.s0, h.s1, e, d, h.y1, false);
      if (h.sill !== false) flat(rev, F, h.s0, h.s1, e, d, h.y0);
      if (h.back) face(h.back, F, h.s0, h.s1, h.y0, h.y1, e);
    }
  };
  // One sash window from the painted sheet of four
  let sashNo = 0;
  const sashAt = (F, s0, s1, y0, y1, d) => {
    const k = (sashNo++ * 5 + ((sashNo * 7) % 3)) % 4;
    quad("sash", at(F, s0, y0, d), at(F, s1, y0, d), at(F, s1, y1, d), at(F, s0, y1, d), [k, 0], [k + 1, 0], [k + 1, 1], [k, 1]);
  };
  // A square bar between two points
  const beam = (m, a, b, w) => {
    const v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...v), k = v.map((q) => q / L);
    const ref = Math.abs(k[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    let e = cross(k, ref); const el = Math.hypot(...e); e = e.map((q) => q / el);
    const f = cross(k, e), h = w / 2, P = (p, i, j) => [0, 1, 2].map((q) => p[q] + e[q] * i * h + f[q] * j * h), c = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) { const [p, q] = [c[i], c[(i + 1) % 4]]; quad(m, P(a, ...p), P(a, ...q), P(b, ...q), P(b, ...p), [0, 0], [w, 0], [w, L], [0, L]); }
  };
  // An upright cylinder with a flat top: vents and fans
  const cyl = (m, x, z, y0, y1, r, n = 10) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2, p = [x + r * Math.cos(a), z + r * Math.sin(a)], q = [x + r * Math.cos(b), z + r * Math.sin(b)];
      quad(m, [q[0], y0, q[1]], [p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], [0, 0], [1, 0], [1, 1], [0, 1]);
      const o = [x, y1, z]; quad(m, o, [q[0], y1, q[1]], [p[0], y1, p[1]], o, [0, 0], [1, 0], [1, 1], [0, 1]);
    }
  };
  // A lumpy ball of leaves
  const blob = (m, x, y, z, r) => {
    const N = 7, M = 4, pt = (i, j) => {
      const a = ((i % N) / N) * Math.PI * 2, t = (j / M) * Math.PI, k = 1 + 0.16 * Math.sin(3.1 * (i % N) + 2.3 * j + x);
      return [x + r * k * Math.sin(t) * Math.cos(a), y + r * 0.85 * k * Math.cos(t), z + r * k * Math.sin(t) * Math.sin(a)];
    };
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) quad(m, pt(i + 1, j + 1), pt(i, j + 1), pt(i, j), pt(i + 1, j), [0, 0], [1, 0], [1, 1], [0, 1]);
  };

  // ======================== Joffrey Tower: the podium ========================
  const podium = () => {
    const W = frame(J.nw, J.sw), S = frame(J.sw, J.se), E = frame(J.se, J.ne), N = frame(J.ne, J.nw);
    const T = 12.2;                                             // the tower's west face, from the podium's
    const stateLines = [0, 1, 2, 3, 4, 5].map((i) => i * W.len / 5), randLines = [0, T, T + 7.05, T + 14.1, S.len];
    // The two glass fronts: bays between paired piers, with a dark slot between each pair
    for (const [F, lines] of [[W, stateLines], [S, randLines]]) {
      const n = lines.length - 1;
      for (let i = 0; i < n; i++) {
        const a = lines[i] + (i ? 0.95 : 1.0), b = lines[i + 1] - (i < n - 1 ? 0.95 : 1.0), panes = Math.max(3, Math.round((b - a) / 2.05));
        POD.floors.slice(0, 4).forEach((y, f) => {
          const g0 = f ? y + 0.55 : 0, g1 = POD.floors[f + 1] - 0.7;
          face("podGlass", F, a, b, g0, g1, -0.4);
          for (let p = 1; p < panes; p++) { const s = a + (b - a) * p / panes; box("frame", F, s - 0.05, s + 0.05, g0, g1, -0.4, -0.24, "btu"); }
          box("frame", F, a, b, (f ? (g0 + g1) / 2 : 3.6) - 0.06, (f ? (g0 + g1) / 2 : 3.6) + 0.06, -0.4, -0.2, "blr");
        });
        // the metal bands at each floor, with a shadow line's worth of ledge above and below
        [1, 2, 3, 4].forEach((f) => {
          const y0 = POD.floors[f] - 0.7, y1 = f < 4 ? POD.floors[f] + 0.55 : POD.top;
          box("podMetal", F, a, b, y0, y1, -0.4, 0, "blr" + (f === 4 ? "t" : ""));
          box("frame", F, a, b, y0 + 0.02, y0 + 0.14, 0, 0.1, "blr"); if (f < 4) box("frame", F, a, b, y1 - 0.14, y1 - 0.02, 0, 0.1, "blr");
        });
        box("podSlot", F, a + 0.1, b - 0.1, 4.35, 5.25, -0.4, 0.06, "blr");   // the plain sign band over the shops
      }
      // piers: a pair at each inner line, a wide one at each corner
      lines.forEach((s, i) => {
        if (i === 0) box("podMetal", F, 0, 1.0, 0, POD.top, -0.4, 0.05, "btul");
        else if (i === n) box("podMetal", F, s - 1.0, s, 0, POD.top, -0.4, 0.05, "btur");
        else {
          box("podMetal", F, s - 0.95, s - 0.35, 0, POD.top, -0.4, 0.05, "btu"); box("podMetal", F, s + 0.35, s + 0.95, 0, POD.top, -0.4, 0.05, "btu");
          face("podSlot", F, s - 0.35, s + 0.35, 0, POD.top, -0.3);
        }
      });
    }
    // The blank blades and their brackets, at the bay lines
    for (const [F, ss] of [[W, stateLines.slice(1, 5)], [S, [randLines[1], randLines[2]]]]) for (const s of ss) {
      box("blade", F, s - 0.09, s + 0.09, 9.4, 22.4, 0.3, 1.4, "");
      for (const y of [9.36, 22.44]) beam("podSlot", at(F, s, y, -0.3), at(F, s, y, 1.6), 0.13);
    }
    // The plain upright sign box on the corner of State and Randolph
    const cs = J.sw, k = Math.SQRT1_2, C = { o: cs, t: [k, k], n: [-k, k] };
    box("dark", C, -0.22, 0.22, 14.2, 24.6, 0.35, 1.75, "");
    for (const y of [15.2, 23.6]) beam("podSlot", at(C, 0, y, -0.5), at(C, 0, y, 0.6), 0.18);
    // The alley and east walls: gray panels, two rows of service openings on the alley
    wall("podMetal", N, 0, N.len, 0, POD.top, [[3, 7], [9.5, 13.5], [23, 26]].map(([a, b]) => ({ s0: a, s1: b, y0: 0, y1: 4.2, depth: 0.5, rev: "podSlot", back: "dark", sill: false })));
    for (const y of [7.4, 14.1, 20.8]) box("louver", N, N.len - 9.5, N.len - 2, y, y + 4, 0, 0.06);
    wall("podMetal", E, 0, E.len, 0, POD.top, []);
    // The roof: parapet and coping, a gravel edge, sedum, planters and trees, on the west wall's frame (d runs from 0 at
    // State to -w at the east)
    const w = S.len, L = W.len;
    flat("frame", W, 0, L, -0.4, 0, POD.top);
    for (const [a, b] of [[0, 0.4], [L - 0.4, L]]) flat("frame", W, a, b, -w, -0.4, POD.top);
    flat("frame", W, 0.4, L - 0.4, -w, -w + 0.4, POD.top);
    for (const F of [W, S, E, N]) quad("podMetal", at(F, F.len - 0.4, POD.roof, -0.4), at(F, 0.4, POD.roof, -0.4), at(F, 0.4, POD.top, -0.4), at(F, F.len - 0.4, POD.top, -0.4), [0, 0], [F.len, 0], [F.len, 0.9], [0, 0.9]);
    flat("pageRoof", W, 0.4, L - 0.4, -w + 0.4, -0.4, POD.roof);
    flat("sedum", W, 1.3, L - 1.3, -w + 1.4, -1.3, POD.roof + 0.08);
    [3.7, 12.3, 21.3, 30.5, 39.7, 48.0].forEach((s, i) => {
      box("podMetal", W, s - 1.15, s + 1.15, POD.roof, POD.roof + 0.7, -5.4, -3.1, "u"); flat("soil", W, s - 0.95, s + 0.95, -5.2, -3.3, POD.roof + 0.76);
      if (i > 4) return;                                        // (the sixth planter holds only low plants in the LiDAR)
      const [x, , z] = at(W, s, 0, -4.25), h = 29.6 + 0.35 * Math.sin(i * 2.1);
      beam("trunk", [x, POD.roof + 0.7, z], [x, h, z], 0.16);
      blob("leaf", x, h, z, 1.15); blob("leaf", x + 0.6, h - 0.5, z + 0.5, 0.8); blob("leaf", x - 0.5, h - 0.35, z - 0.6, 0.85);
    });
  };

  // ======================== Joffrey Tower: the slab on its two legs ========================
  const tower = () => {
    const U = [J.ne[0] - J.nw[0], J.ne[1] - J.nw[1]], V = [J.sw[0] - J.nw[0], J.sw[1] - J.nw[1]], w = Math.hypot(...U), l = Math.hypot(...V);
    const P = (u, v) => [J.nw[0] + U[0] * u / w + V[0] * v / l, J.nw[1] + U[1] * u / w + V[1] * v / l], G0 = 0.15;
    const nw = P(12.2, G0), sw = P(12.2, l - G0), se = P(w - G0, l - G0), ne = P(w - G0, G0);
    const W = frame(nw, sw), S = frame(sw, se), E = frame(se, ne), N = frame(ne, nw), L = W.len, D = S.len, BASE = 26.75, DEEP = 1.9;
    const opening = { s0: 10.45, s1: L - 10.45, y0: BASE, y1: TALL[3], depth: D / 2, rev: "core", sill: false };
    const wide = { s0: 20.5, s1: L - 20.5, y0: LOW, y1: PARAPET, depth: DEEP, rev: "recess", back: "towerGlass", top: false };
    const slim = [[0.9, 3.6], [17.3, 19.55], [L - 19.55, L - 17.3], [L - 3.6, L - 0.9]].map(([s0, s1]) => ({ s0, s1, y0: RES0, y1: LOW, depth: 1.5, rev: "recess", back: "towerGlass" }));
    const short = { s0: 7.45, s1: D - 7.45, y0: LOW, y1: PARAPET, depth: DEEP, rev: "recess", back: "towerGlass", top: false };
    const long = { holes: [opening, wide, ...slim], main: [10.03, 20.06, L - 20.06, L - 10.03], minor: [3.9, 16.0, L - 16.0, L - 3.9] };
    const narrow = { holes: [short], main: [7.0, D - 7.0], minor: [] };
    const levels = [...TALL.slice(1), ...Array.from({ length: RES - 1 }, (_, i) => RES0 + (i + 1) * PITCH)];
    // The gray band at a floor between s0 and s1, with a white ledge at its top and bottom
    const band = (F, s0, s1, y0, y1) => {
      if (s1 - s0 < 0.05) return;
      box("spandrel", F, s0, s1, y0, y1, 0, 0.1, "b");
      box("frame", F, s0 + 0.02, s1 - 0.02, y0 - 0.02, y0 + 0.12, 0.08, 0.2, "b"); if (y1 - y0 > 0.5) box("frame", F, s0 + 0.02, s1 - 0.02, y1 - 0.12, y1 + 0.02, 0.08, 0.2, "b");
    };
    for (const [F, q] of [[W, long], [E, long], [N, narrow], [S, narrow]]) {
      wall("towerGlass", F, 0, F.len, BASE, PARAPET, q.holes);
      // the bands, broken where a balcony or the opening is
      for (const y of [...levels, ROOF]) {
        const y0 = y === ROOF ? ROOF - 0.25 : y - 0.35, y1 = y === ROOF ? PARAPET : y + 0.6;
        let s = 0.3;
        for (const h of q.holes.filter((k) => k.y0 < y1 && k.y1 > y0).sort((a, b) => a.s0 - b.s0)) {
          band(F, s, h.s0, y0, y1); s = h.s1;
          if (Math.abs(h.y0 - y) < 0.01) band(F, h.s0, h.s1, y0, y - 0.03);      // under the lowest balcony
          if (Math.abs(h.y1 - y) < 0.01) band(F, h.s0, h.s1, y + 0.03, y1);      // over the opening
        }
        band(F, s, F.len - 0.3, y0, y1);
      }
      // a thin rail across the middle of each tall band
      TALL.slice(0, 4).forEach((y, i) => {
        const m = (y + TALL[i + 1]) / 2 + 0.1, parts = F.len > 30 && i < 3 ? [[0.3, 10.45], [F.len - 10.45, F.len - 0.3]] : [[0.3, F.len - 0.3]];
        for (const [a, b] of parts) box("frame", F, a, b, m - 0.06, m + 0.06, 0, 0.08, "blr");
      });
      // the posts: pairs at the bay lines, single ones between
      const foot = F === W ? BASE : POD.top + 0.02;
      const overOpening = (s) => F.len > 30 && s > 10.5 && s < F.len - 10.5;
      for (const s of q.main) for (const e of [-0.42, 0.17]) box("frame", F, s + e, s + e + 0.25, overOpening(s) ? TALL[3] + 0.02 : foot, PARAPET, 0, 0.28, "b");
      for (const s of q.minor) box("frame", F, s - 0.12, s + 0.12, overOpening(s) ? TALL[3] + 0.02 : foot, PARAPET, 0, 0.24, "b");
      // balconies: a slab, a glass rail with its cap, and a dividing wall
      for (const h of q.holes) {
        if (h === opening) continue;
        const n = h.y0 === LOW ? RES - 6 : 6, big = h.y0 === LOW;
        for (let i = 0; i < n; i++) {
          const y = h.y0 + i * PITCH;
          box("recess", F, h.s0, h.s1, y - 0.28, y + 0.06, -h.depth, -0.03, "blr");
          box("balGlass", F, h.s0, h.s1, y + 0.1, y + 1.0, -0.2, -0.14, "lrtu"); box("frame", F, h.s0, h.s1, y + 1.0, y + 1.07, -0.22, -0.1, "lr");
          if (big) { const m = (h.s0 + h.s1) / 2; box("recess", F, m - 0.1, m + 0.1, y + 0.06, y + PITCH - 0.28, -h.depth, -0.5, "btu"); }
        }
        if (big) box("recess", F, h.s0, h.s1, ROOF - 0.35, ROOF, -h.depth, -0.95, "blr");
      }
      // the parapet: its inner side and cap, and round the balconies' notch in the roof
      const cut = q.holes.find((h) => h.y0 === LOW);
      for (const [a, b] of [[0.3, cut.s0], [cut.s1, F.len - 0.3]]) {
        box("frame", F, a, b, ROOF, PARAPET, -0.35, -0.3, "lrtu"); box("frame", F, a, b, PARAPET - 0.01, PARAPET + 0.08, -0.35, 0.14, "lr");
      }
      box("frame", F, cut.s0 - 0.3, cut.s0 + 0.02, ROOF, PARAPET + 0.06, -DEEP - 0.3, -0.36, "u"); box("frame", F, cut.s1 - 0.02, cut.s1 + 0.3, ROOF, PARAPET + 0.06, -DEEP - 0.3, -0.36, "u");
      box("frame", F, cut.s0 + 0.02, cut.s1 - 0.02, ROOF, PARAPET + 0.04, -DEEP - 0.3, -DEEP - 0.02, "lru");
    }
    // The four corner posts
    for (const F of [W, E]) { box("frame", F, -0.28, 0.3, POD.top + 0.03, PARAPET + 0.1, -0.3, 0.28, ""); box("frame", F, F.len - 0.3, F.len + 0.28, POD.top + 0.03, PARAPET + 0.1, -0.3, 0.28, ""); }
    // The opening: glass on the legs' inner sides near State, and the core that stands between the legs
    const inner = [frame([at(W, 10.45, 0, 0)[0], at(W, 10.45, 0, 0)[2]], [at(W, 10.45, 0, -D)[0], at(W, 10.45, 0, -D)[2]]),
      frame([at(W, L - 10.45, 0, -D)[0], at(W, L - 10.45, 0, -D)[2]], [at(W, L - 10.45, 0, 0)[0], at(W, L - 10.45, 0, 0)[2]])];
    inner.forEach((F, i) => TALL.slice(0, 3).forEach((y) => {
      const a = i ? F.len - 6.4 : 0.6, b = a + 5.8;
      box("towerGlass", F, a, b, y + 0.6, y + 5.0, 0, 0.06); box("frame", F, a, b, y + 5.0, y + 5.15, 0, 0.14); box("frame", F, a, b, y + 0.45, y + 0.6, 0, 0.14);
    }));
    box("core", W, 18, L - 18, POD.roof, TALL[3], -17, -5.5, "ut");
    // The roof deck, cut round the four notches
    flat("membrane", W, DEEP, L - DEEP, -D + DEEP, -DEEP, ROOF);
    for (const [d0, d1] of [[-DEEP, 0], [-D, -D + DEEP]]) for (const [a, b] of [[0, wide.s0], [wide.s1, L]]) flat("membrane", W, a, b, d0, d1, ROOF);
    for (const [a, b] of [[0, DEEP], [L - DEEP, L]]) for (const [d0, d1] of [[-short.s0, -DEEP], [-D + DEEP, -short.s1]]) flat("membrane", W, a, b, d0, d1, ROOF);
    // The two penthouses, the louvered panel and fan on the north one, and the vents
    for (const [a, b] of [[6.3, 19.2], [31.7, 46.0]]) {
      box("pent", W, a, b, ROOF, PENT - 0.25, -15.7, -7.1, "bu"); box("pent", W, a, b, ROOF, PENT - 0.25, -15.7, -15.6, "ltru");
      box("membrane", W, a - 0.08, b + 0.08, PENT - 0.25, PENT, -15.78, -7.02, "");
      box("dark", W, a + 2.2, a + 3.2, ROOF, ROOF + 2.1, -7.1, -7.04, "bu");
    }
    box("louver", W, 12.4, 18.8, PENT, PENT + 0.3, -14.6, -9.2, "u");
    { const [x, , z] = at(W, 15.4, 0, -11.2); cyl("unitDark", x, z, PENT + 0.3, PENT + 0.75, 0.6); }
    for (const [s, d, h] of [[13.6, -8.2, 0.6], [16.0, -8.4, 0.8], [7.6, -9.8, 1.4], [36.5, -13.0, 0.5], [38.2, -13.0, 0.5], [40.0, -13.0, 0.5]]) { const [x, , z] = at(W, s, 0, d); cyl("unitDark", x, z, PENT, PENT + h, 0.26, 8); }
    // The cooling units along the east, on their frames
    for (const s0 of [16.9, 28.7]) {
      box("unit", W, s0, s0 + 4.6, ROOF + 0.5, ROOF + 2.6, -18.6, -16.2, "");
      for (const s of [s0 + 0.1, s0 + 4.3]) box("unitDark", W, s, s + 0.2, ROOF, ROOF + 0.5, -18.5, -16.3, "tu");
      for (let i = 0; i < 3; i++) box("louver", W, s0 + 0.25 + i * 1.45, s0 + 1.45 + i * 1.45, ROOF + 2.6, ROOF + 2.68, -18.4, -16.4, "u");
      box("unitDark", W, s0 - 1.5, s0 - 0.4, ROOF, ROOF + 1.2, -18.2, -16.8, "u");
    }
    for (const [s, d] of [[25.4, -2.9], [25.3, -7.1], [25.3, -10.6], [25.3, -14.0], [22.3, -9.2], [27.6, -9.2], [25.6, -18.4], [8.0, -4.2], [10.3, -3.0], [40.2, -3.0], [45.2, -4.4], [7.3, -17.8], [10.4, -17.8], [38.6, -18.2], [43.4, -17.6], [48.3, -4.0]]) {
      const [x, , z] = at(W, s, 0, d); cyl("unitDark", x, z, ROOF, ROOF + 0.7, 0.2, 6);
    }
  };

  // ======================== Page Brothers Building ========================
  const page = () => {
    const W = frame(G.nw, G.sw), S = frame(G.sw, G.se), E = frame(G.se, G.ne), N = frame(G.ne, G.nw), L = W.len, B = N.len;
    // ---- State St: floors 3 to 6 in tan brick; the windows' places from the front-on photo of 2012 ----
    const rows = [[10.95, 13.75], [14.9, 17.4], [18.7, 21.05], [22.35, 24.55]];
    const singles = [[1.8, 3.6], [28.4, 29.95], [30.5, 32.05]], pairs = [[5.75, 8.8], [10.35, 13.35], [14.95, 17.95], [19.4, 22.35], [23.8, 26.6]];
    const holes = rows.flatMap(([y0, y1]) => [...singles, ...pairs].map(([s0, s1]) => ({ s0, s1, y0, y1, depth: 0.32, rev: "trim" })));
    wall("brick", W, 0, L, PG.base, PG.wall, holes);
    for (const [y0, y1] of rows) {
      for (const [a, b] of singles) { sashAt(W, a, b, y0, y1, -0.32); box("trim", W, a - 0.22, a - 0.02, y0 - 0.02, y1 + 0.02, 0, 0.12); box("trim", W, b + 0.02, b + 0.22, y0 - 0.02, y1 + 0.02, 0, 0.12); box("trim", W, a - 0.22, b + 0.22, y1 + 0.02, y1 + 0.24, 0, 0.14); }
      for (const [a, b] of pairs) { const m = (a + b) / 2; sashAt(W, a, m, y0, y1, -0.32); sashAt(W, m, b, y0, y1, -0.32); box("green", W, m - 0.13, m + 0.13, y0, y1, -0.32, -0.14, "btu"); box("trim", W, a - 0.1, b + 0.1, y1 + 0.02, y1 + 0.2, 0, 0.08); }
      for (const [a, b] of [...singles, ...pairs]) box("trim", W, a - 0.15, b + 0.15, y0 - 0.22, y0 - 0.04, 0, 0.17);
    }
    for (const [a, b] of [[0, 1.5], [3.95, 5.4], [26.85, 28.1], [32.32, L - 0.03]]) box("rustic", W, a, b, PG.base, PG.wall, 0, 0.1, "btu");
    for (const s of [9.58, 14.15, 18.68, 23.08]) for (const e of [-0.42, 0.42]) box("trim", W, s + e - 0.07, s + e + 0.07, PG.base, PG.wall, 0, 0.09, "btu");
    // ---- State St: the dark green iron base, two stories of glass ----
    const piers = [0, 4.5, 9.2, 13.9, 18.5, 22.8, 27.1, 30.5, L];
    face("dark", W, 0, L, 0, 5.2, -0.6); face("greenDark", W, 0, L, 5.2, PG.base, -0.3);
    for (let i = 0; i < 8; i++) {
      const a = piers[i] + 0.25, b = piers[i + 1] - 0.25, last = i === 7, u = b - a;
      face("podGlass", W, a, b, 6.15, 9.25, -0.22);
      for (const k of last ? [0.5] : [0.2, 0.8]) box("green", W, a + u * k - 0.05, a + u * k + 0.05, 6.15, 9.25, -0.22, -0.08, "btu");
      box("green", W, a, b, 8.35, 8.45, -0.22, -0.1, "blr");
      if (last) { box("green", W, a, b, 3.2, 5.2, -0.6, 0.02, "blr"); continue; }              // the offices' entrance
      face("podGlass", W, a, b, 0.55, 5.1, -0.5); box("greenDark", W, a, b, 0, 0.55, -0.6, -0.35, "blru");
      box("green", W, a, b, 3.55, 3.7, -0.5, -0.36, "blr"); box("green", W, a + u * 0.5 - 0.06, a + u * 0.5 + 0.06, 0.55, 5.1, -0.5, -0.38, "btu");
      box("greenDark", W, a - 0.05, b + 0.05, 4.95, 5.35, 0.16, 0.75, "b");                       // the rolled-up awnings of 2015
    }
    piers.forEach((s, i) => box("green", W, Math.max(0, s - 0.25), Math.min(L, s + 0.25), 0, 9.3, -0.6, 0.14, "btu" + (i ? "" : "l")));
    for (let i = 0; i < 8; i++) for (let k = 0; k < (i === 7 ? 2 : 4); k++) { const a = piers[i] + 0.35, u = (piers[i + 1] - piers[i] - 0.7) / (i === 7 ? 2 : 4); box("greenDark", W, a + k * u + 0.08, a + (k + 1) * u - 0.08, 5.5, 5.95, 0.05, 0.1); }
    box("green", W, 0, L, 5.2, 6.15, -0.3, 0.05, "blr"); box("green", W, 0, L, 9.25, 10.1, -0.3, 0.17, "blr"); box("green", W, 0, L, 10.1, 10.42, 0, 0.42, "bl");

    // ---- Lake St: eight bays of cast iron, tan paint, seen from the 'L' platform ----
    const s0 = 1.1, bay = (B - 0.95 - s0) / 8, open = 1.72, arches = [[5.95, 9.2], [10.65, 13.75], [14.65, 17.45], [18.4, 21.05]], top = [22.3, 24.55], RISE = 0.42;
    const bays = Array.from({ length: 8 }, (_, i) => s0 + (i + 0.5) * bay);
    const arcY = (yc, t) => yc - RISE * (2 * t - 1) ** 2;
    wall("iron", N, 0, B, 5.6, PG.wall, [...arches, top].flatMap(([y0, y1], f) => bays.map((c) => ({ s0: c - open / 2, s1: c + open / 2, y0, y1, depth: 0.35, rev: "ironShade", top: f === 4 }))));
    for (const c of bays) {
      const a = c - open / 2;
      for (const [y0, y1] of arches) {
        sashAt(N, a, a + open, y0, y1, -0.35);
        for (let i = 0; i < 8; i++) {                           // the arch: the wall over it, its underside, and the raised molding
          const t0 = i / 8, t1 = (i + 1) / 8, p = a + open * t0, q = a + open * t1, u = arcY(y1, t0), v = arcY(y1, t1);
          quad("iron", at(N, p, u, 0), at(N, q, v, 0), at(N, q, y1, 0), at(N, p, y1, 0), [p, u], [q, v], [q, y1], [p, y1]);
          quad("ironShade", at(N, p, u, -0.35), at(N, q, v, -0.35), at(N, q, v, 0), at(N, p, u, 0), [p, 0], [q, 0], [q, 1], [p, 1]);
          const k = 1.13, P = c + (p - c) * k, Q = c + (q - c) * k, U = u + 0.1, V = v + 0.1;
          quad("iron", at(N, P, U, 0.12), at(N, Q, V, 0.12), at(N, Q, V + 0.16, 0.12), at(N, P, U + 0.16, 0.12), [p, u], [q, v], [q, v], [p, u]);
          quad("iron", at(N, P, U + 0.16, 0.12), at(N, Q, V + 0.16, 0.12), at(N, Q, V + 0.16, 0), at(N, P, U + 0.16, 0), [p, 0], [q, 0], [q, 1], [p, 1]);
          quad("ironShade", at(N, P, U, 0), at(N, Q, V, 0), at(N, Q, V, 0.12), at(N, P, U, 0.12), [p, 0], [q, 0], [q, 1], [p, 1]);
        }
        box("iron", N, c - 0.09, c + 0.09, y1 + 0.02, y1 + 0.34, 0, 0.19);                         // the small bracket on the crown
      }
      sashAt(N, a, a + open, ...top, -0.35);
    }
    // the slim columns between windows, their capitals, the panels of the sixth floor, and the sills
    for (let i = 0; i <= 8; i++) {
      const s = s0 + i * bay;
      for (const [y0, y1] of arches) { box("iron", N, s - 0.1, s + 0.1, y0, y1 - RISE - 0.1, 0, 0.09); box("iron", N, s - 0.17, s + 0.17, y1 - RISE - 0.1, y1 - RISE + 0.1, 0, 0.16); }
      box("ironShade", N, s - 0.13, s + 0.13, top[0] + 0.2, top[1] - 0.2, 0, 0.06);
    }
    for (const y of [...arches.slice(1).map((r) => r[0]), top[0]]) { box("iron", N, 0.1, B - 0.95, y - 0.28, y - 0.08, 0, 0.18, "b"); box("ironShade", N, 0.1, B - 0.95, y - 0.62, y - 0.5, 0, 0.07, "b"); }
    box("rustic", N, B - 0.85, B, PG.base, PG.wall, 0, 0.1, "btu"); box("green", N, B - 0.85, B, 0, PG.base, -0.6, 0.12, "bur");
    // the ground floor on Lake: dark columns, glass and a plain band
    face("dark", N, 0, B, 0, 5.6, -0.5);
    for (let i = 0; i <= 8; i++) box("green", N, Math.max(0, s0 + i * bay - 0.16), Math.min(B - 0.9, s0 + i * bay + 0.16), 0, 4.7, -0.5, 0.06, "btu");
    for (const c of bays) { face("podGlass", N, c - bay / 2 + 0.16, c + bay / 2 - 0.16, 0.6, 4.7, -0.35); box("greenDark", N, c - bay / 2 + 0.16, c + bay / 2 - 0.16, 0, 0.6, -0.5, -0.1, "blru"); }
    box("green", N, 0, B - 0.86, 4.7, 5.62, -0.5, 0.1, "b"); box("green", N, 0, 0.8, 0, 4.7, -0.5, 0.03, "btu");

    // ---- The fire escape on Lake St: a landing at each floor and a flight between ----
    const e0 = s0 + 3 * bay + 0.1, e1 = s0 + 6 * bay - 0.1, lands = [10.3, 14.3, 18.05, 21.95];
    lands.forEach((y, i) => {
      box("escape", N, e0, e1, y - 0.06, y, 0.22, 1.05, "");
      for (const h of [0.5, 0.95]) { beam("escape", at(N, e0, y + h, 1.03), at(N, e1, y + h, 1.03), 0.045); for (const s of [e0, e1]) beam("escape", at(N, s, y + h, 0.2), at(N, s, y + h, 1.03), 0.045); }
      for (let k = 0; k <= 6; k++) { const s = e0 + (e1 - e0) * k / 6; beam("escape", at(N, s, y, 1.03), at(N, s, y + 0.95, 1.03), 0.04); }
      for (const s of [e0 + 0.3, e1 - 0.3]) beam("escape", at(N, s, y - 0.06, 1.0), at(N, s, y - 0.95, 0.05), 0.06);
      if (i) { const up = i % 2, a = up ? e0 + 1.0 : e1 - 1.0, b = up ? e1 - 1.2 : e0 + 1.2; for (const d of [0.42, 0.92]) beam("escape", at(N, a, lands[i - 1], d), at(N, b, y, d), 0.09); for (let k = 1; k < 12; k++) { const s = a + (b - a) * k / 12, v = lands[i - 1] + (y - lands[i - 1]) * k / 12; box("escape", N, s - 0.12, s + 0.12, v - 0.02, v + 0.02, 0.42, 0.92, "blr"); } }
    });

    // ---- The one cornice round both fronts: frieze, modillions, soffit and crown ----
    for (const [F, a, b, c, lift] of [[W, 0, L, 1, 0], [N, 0.02, B - 0.02, 0, 0.02]]) {
      const x = (d) => (c ? a - d : a), y = (v) => v - lift;    // (State's pieces turn the corner; Lake's stop against them)
      box("green", F, a, b, y(PG.wall), y(26.05), -0.4, 0.13, "bl"); box("green", F, x(0.24), b, y(25.24), y(25.42), 0.13, 0.24, "b");
      box("green", F, x(0.34), b, y(26.05), y(26.3), -0.4, 0.34, "b");
      box("green", F, x(1.05), b, y(26.68), y(26.95), -0.4, 1.05, "b"); box("greenDark", F, a, b, y(26.3), y(26.68), -0.4, 0.2, "b");
      box("green", F, x(1.2), b, y(26.95), y(PG.cornice), -0.4, 1.2, "");
      for (let s = a + 0.35; s < b - 0.2; s += 0.94) box("green", F, s - 0.14, s + 0.14, y(26.3), y(26.68), 0.2, 0.95, "bt");
    }
    for (const s of [2.7, 9.58, 14.15, 18.68, 23.08, 30.2]) box("green", W, s - 0.28, s + 0.28, 25.48, 26.0, 0.13, 0.3);   // the cartouches, as plain bosses

    // ---- The plain walls against the Chicago Theatre, and the roof ----
    for (const F of [S, E]) { face("sideBrick", F, 0, F.len, 0, PG.terrace, 0); box("trim", F, 0.4, F.len - 0.4, PG.terrace, 27.0, -0.35, 0, ""); }
    quad("pageRoof", at(W, L, PG.terrace, 0), at(S, S.len, PG.terrace, 0), at(N, 0, PG.terrace, 0), at(W, 0, PG.terrace, 0), [0, L], [20, L], [20, 0], [0, 0]);
    // the penthouse behind the cornice (1980s), a strip of windows toward State, and the low step along State
    const p0 = 1.95, p1 = L - 0.45, dW = -2.4, dE = -19.15;
    box("pent", W, p0, p1, PG.terrace, PG.roof - 0.02, dE, dW, "ut"); box("trim", W, p0 - 0.1, p1 + 0.03, PG.roof - 0.2, PG.roof + 0.12, dW - 0.25, dW + 0.1, "b"); box("trim", W, p0 - 0.1, p0 + 0.25, PG.roof - 0.2, PG.roof + 0.1, dE - 0.03, dW - 0.26, "r");
    flat("pageRoof", W, p0, p1, dE, dW, PG.roof);
    for (let s = p0 + 0.8; s < p1 - 2.4; s += 3.05) { box("podGlass", W, s, s + 2.5, 27.4, 29.5, dW, dW + 0.05); box("green", W, s + 1.2, s + 1.3, 27.4, 29.5, dW + 0.05, dW + 0.1, "b"); }
    for (const [a, b] of [[2.6, 14.3], [22.4, L - 0.5]]) box("trim", W, a, b, PG.terrace, 27.9, dW, dW + 1.0, "bu");

    // ---- The roof's equipment, from the 2025 orthophoto, with heights from the LiDAR ----
    const R = PG.roof, fans = (xs, zs, y, r = 0.36) => { for (const x of xs) for (const z of zs) { cyl("unitDark", x, z, y, y + 0.16, r, 8); } };
    block("unit", -2.1, 0.7, -85.0, -81.8, R, 33.8); block("membrane", -2.2, 0.8, -85.1, -81.7, 33.8, 33.95);
    block("unit", -4.7, -2.3, -84.2, -81.9, R, 32.9); fans([-4.1, -2.9], [-83.6, -82.5], 32.9, 0.45);
    block("core", -10.2, -6.6, -81.6, -76.8, R, 33.9); block("dark", -9.1, -8.2, -80.3, -78.4, 33.9, 34.05);
    block("trim", -6.3, -4.5, -81.5, -79.6, R, 32.2); block("unit", -5.9, -4.4, -79.3, -76.9, R, 31.9); fans([-5.15], [-78.6, -77.6], 31.9, 0.42);
    block("unit", -2.4, 1.0, -81.1, -79.4, R, 31.6); block("trim", -0.6, 1.2, -78.4, -77.0, R, 31.5);
    for (const [z0, z1, y] of [[-75.6, -73.2, 34.0], [-68.3, -66.0, 33.3]]) {   // the two long air handlers
      block("unit", -9.2, 1.5, z0, z1, R + 0.35, y); block("unitDark", -8.9, 1.2, z0 + 0.3, z1 - 0.3, R, R + 0.35);
      fans([-8.5, -7.5, -6.5], [z0 + 0.65, z1 - 0.65], y); for (let x = -5.2; x < 1.2; x += 1.6) block("louver", x, x + 1.1, z0 + 0.4, z1 - 0.4, y, y + 0.07);
    }
    beam("unitDark", [-5.0, R + 0.05, -72.6], [-1.6, R + 0.05, -70.2], 0.14); block("trim", 0.2, 1.5, -71.8, -70.4, R, 31.2);
    block("pent", -2.3, 1.6, -65.2, -56.8, R, 34.0); block("membrane", -2.4, 1.7, -65.3, -56.7, 34.0, 34.15);     // the stair and elevator block
    for (const z of [-63.4, -58.0]) { block("unit", -0.3, 1.0, z - 0.6, z + 0.6, 34.15, 34.9); beam("unitDark", [-0.8, 34.3, z - 1.3], [0.4, 34.95, z], 0.25); }
    block("trim", -8.2, -3.3, -62.0, -57.4, R, 31.9); fans([-6.6, -5.6], [-60.5], 31.9, 0.42); block("unit", -7.6, -5.0, -64.4, -62.8, R, 31.6);
    block("unit", -11.2, -8.7, -59.2, -57.0, R, 31.5);
    const pipe = [[-0.3, -85.8], [-11.0, -85.4], [-11.6, -72.4], [-11.1, -71.4], [-11.2, -68.6], [-12.4, -66.4], [-12.1, -57.2]];
    for (let i = 0; i + 1 < pipe.length; i++) beam("membrane", [pipe[i][0], R + 0.4, pipe[i][1]], [pipe[i + 1][0], R + 0.4, pipe[i + 1][1]], 0.32);
    for (const [x, z] of pipe) block("unitDark", x - 0.12, x + 0.12, z - 0.12, z + 0.12, R, R + 0.24);
  };

  podium(); tower(); page();

  // ---- One mesh for each material ----
  const inner = new THREE.Group(), counts = { triangles: 0, materials: 0 };
  for (const [name, p] of Object.entries(parts)) {
    const geo = new THREE.BufferGeometry(), [color, map, , , roughness = 0.75] = LOOKS[name];
    geo.setAttribute("position", new THREE.Float32BufferAttribute(p.pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(p.uv, 2));
    geo.computeVertexNormals();                                 // (no shared corners, so every face stays flat)
    const mat = new THREE.MeshStandardMaterial({ color: map ? "#ffffff" : color, map: map || null, roughness, metalness: 0 });
    mat.name = name;
    const mesh = new THREE.Mesh(geo, mat); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true;
    inner.add(mesh);
    counts.triangles += p.pos.length / 9; counts.materials++;
  }
  const group = new THREE.Group(); group.name = "joffrey-tower";
  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz); group.add(inner); group.userData.counts = counts;
  return group;
}
