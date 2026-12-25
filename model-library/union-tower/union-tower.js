/*
 * Union Tower, 550 W Van Buren St, West Loop, Chicago: a 17-story precast concrete office building at Van Buren and Clinton, by
 * OWP&P Architects, finished about 1999 (some listings say 2001). Onni Group owns it and also calls it 550 West Van Buren.
 * Sixteen office floors stand on concrete columns over a recessed ground floor. The columns run on past the top floor to hold a
 * flat roof over an open mechanical story, and a well in the roof holds the cooling tower.
 * Made for Chicago Cityscape's Development Map. 22,626 triangles, 21 materials.
 *
 * It replaces OpenStreetMap way 150864798, one outline for the tower and the low strip along its north side.
 *
 * Measured, Cook County's 2025 orthophoto (6.7 cm a pixel, about +-0.5 m): the roof's outline, the columns' places (five bays by
 *   four), the well, cooling tower, penthouse, roof units, seams, stains, the north strip, sidewalks and tree grates.
 * Fitted to an open photo from Willis Tower (camera solved from the columns' feet, about 1 pixel off): 3.88 m a floor, lowest
 *   window heads at 8.1 m, top ones at 66.3.
 * Scaled from open photos: the roof's edge (74.9 m), 1.95 m windows, panes 1.52 m wide, the joints' rhythm, the low strip.
 * Published: 76.7 m (Emporis), taken here as the penthouse's roof. The 2022 LiDAR server failed twice, so no height is from LiDAR.
 * Position: midway between OpenStreetMap and the aerial, which differ by about 1 m.
 * Assumed: the arcade's depth, everything behind it (lobby glass, doors, alley wall and garage door), the louvered walls' exact
 *   places in the open story, heights of the roof units, tree sizes, light grime.
 * Left out: signs, vehicles, the lawn to the north. Sources: union-tower.md.
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). The street is y = 0. It needs a DOM with <canvas>.
 */
export const UNION_TOWER_CENTRE = [-87.641476, 41.877048];
export const UNION_TOWER_BBOX = [-87.641742, 41.8768, -87.641138, 41.877268];   // [west, south, east, north]: the walks included
const KZ = 111070, kx = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);
const project = (origin) => ([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KZ];
// OpenStreetMap way 150864798
const OSM_RING = [[-87.6412647,41.8772312],[-87.6412653,41.8772541],[-87.6417491,41.8772466],[-87.6417471,41.8771739],[-87.6417378,41.8768415],[-87.6411939,41.87685],[-87.6411952,41.8768964],[-87.6412046,41.8772321],[-87.6412647,41.8772312]];

// The basemap building this model replaces, as a closed ring [x, z, x, z, ...] in local meters round origin
export function unionTowerBuildingFootprints(origin = UNION_TOWER_CENTRE) {
  return [OSM_RING.flatMap((p) => project(origin)(p).map((n) => +n.toFixed(2)))];
}
export const unionTowerSite = unionTowerBuildingFootprints;

/*
 * The building's own axes: u east along Van Buren, v south along Clinton, from the middle of the tower. They are turned one degree
 * from true east.
 */
const TURN = Math.PI / 180, COS = Math.cos(TURN), SIN = Math.sin(TURN), MIDDLE = [0.85, 1.4];
const A = 22.6, B = 21.2;                          // half the tower's width and depth, to the columns' outer faces
const ALONG_S = [-22, -13.716, -4.572, 4.572, 13.716, 22];   // column centers on the north and south sides
const ALONG_E = [-20.6, -7.62, 0, 7.62, 20.6];     // and on the east and west sides: wide, narrow, narrow, wide
const FLOORS = 16, FL = 3.88, HEAD = 8.06, WIN = 1.95, PANE = 1.524;
const UNDER = 4.3, SILL_TOP = 68.2, DECK = 67.3;   // the arcade's soffit, the top parapet, the open story's floor
const SOFFIT = 74.05, ROOF = 74.85, PIER_TOP = 75.15, PENT = 76.7;
const WELL = { u0: -2.1, u1: 19.2, v0: -17.9, v1: -8.0 };

const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

export function buildUnionTower({ THREE, origin = UNION_TOWER_CENTRE } = {}) {
  const rnd = seeded(550);
  const [ox, oz] = project(origin)(UNION_TOWER_CENTRE);
  // From the building's axes to local meters
  const place = (u, v) => [ox + MIDDLE[0] + u * COS + v * SIN, oz + MIDDLE[1] - u * SIN + v * COS];

  // ---------- textures, painted in code ----------
  const canvas = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const tiled = (w, h, m, draw) => { const t = canvas(w, h, draw); t.repeat.set(1 / m, 1 / m); return t; };
  // Precast concrete: a base color with faint blotches and rain streaks
  const concrete = (base, streaks) => tiled(256, 256, 7, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 600; i++) { c.fillStyle = i % 2 ? "rgba(255,250,240,0.05)" : "rgba(70,60,50,0.05)"; const s = 1 + rnd() * 9; c.fillRect(rnd() * w, rnd() * h, s, s); }
    for (let i = 0; i < streaks; i++) { c.fillStyle = "rgba(70,62,52,0.055)"; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 20 + rnd() * 70); }
  });
  // Louvers: dark slats, one every 20 cm
  const louvers = (base, line) => tiled(64, 128, 1.6, (c, w, h) => {
    c.fillStyle = base; c.fillRect(0, 0, w, h); c.fillStyle = line; for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 6);
  });
  /*
   * The roof, drawn once over its whole face from the 2025 aerial: nearly black membrane, pale seams, a border seam near the edge,
   * chalky stains where water stands, and two diagonal lines of drips. X and Y are the aerial's pixels.
   */
  const roofTex = canvas(1024, 952, (c, w, h) => {
    const X = (p) => ((p - 355) / 676) * w, Y = (p) => ((p - 388) / 636) * h;
    c.fillStyle = "#4a504b"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { c.fillStyle = i % 2 ? "rgba(255,255,255,0.015)" : "rgba(0,0,0,0.022)"; const s = 4 + rnd() * 40; c.fillRect(rnd() * w, rnd() * h, s * 1.6, s); }
    const line = (x0, y0, x1, y1, a, wd = 1.6) => { c.strokeStyle = "rgba(205,212,205," + a + ")"; c.lineWidth = wd; c.beginPath(); c.moveTo(X(x0), Y(y0)); c.lineTo(X(x1), Y(y1)); c.stroke(); };
    [[398, 434, 1000, 430], [398, 434, 402, 984], [402, 984, 1004, 976], [1000, 600, 1004, 976]].forEach((s) => line(...s, 0.34));
    [465, 492, 525, 564, 606, 644, 714, 738, 770, 802, 836, 870, 902, 944].forEach((y, i) => line(400, y + 3, i < 6 ? 652 : 1002, y - 1, 0.13 + 0.12 * rnd()));
    c.setLineDash([9, 7]); line(372, 412, 526, 545, 0.32); line(1022, 655, 655, 1014, 0.38); c.setLineDash([]);
    [[722, 802, 52, 10, 0.4], [848, 782, 34, 12, 0.42], [858, 860, 42, 11, 0.36], [558, 872, 24, 7, 0.32], [627, 867, 24, 7, 0.32], [560, 609, 14, 8, 0.3], [492, 785, 9, 26, 0.25], [527, 540, 12, 15, 0.42]].forEach(([x, y, rx, ry, a]) => {
      for (let k = 0; k < 5; k++) { c.fillStyle = "rgba(214,206,186," + a / 4 + ")"; c.beginPath(); c.ellipse(X(x) + (rnd() - 0.5) * rx, Y(y) + (rnd() - 0.5) * ry * 0.6, rx * 1.5 * (1 - k * 0.15), ry * 1.5 * (1 - k * 0.15), 0.25, 0, 7); c.fill(); }
    });
    c.fillStyle = "#23292a"; c.beginPath(); c.ellipse(X(858), Y(861), 15, 7, 0, 0, 7); c.fill();
  });

  // ---------- materials: one for each look, all matte ----------
  const M = {}, mat = (n, p) => { M[n] = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...p }); M[n].name = "union-tower-" + n; };
  mat("pier", { map: concrete("#c4bdb0", 12) });
  mat("panel", { map: concrete("#b1a99b", 30) });
  mat("lip", { color: "#c0b8aa" });
  mat("soffit", { map: concrete("#ada595", 3) });
  mat("joint", { color: "#57534d" });
  mat("frame", { color: "#8d8f8d", roughness: 0.7 });
  mat("glass0", { color: "#2e3b45", roughness: 0.5, metalness: 0.15 });
  mat("glass1", { color: "#394853", roughness: 0.5, metalness: 0.15 });
  mat("glass2", { color: "#263038", roughness: 0.5, metalness: 0.15 });
  mat("blind", { color: "#6f7371", roughness: 0.8 });
  mat("louver", { map: louvers("#827f79", "#5f5c57") });
  mat("roof", { map: roofTex, roughness: 0.95 });
  mat("dark", { color: "#3a3f3f" });
  mat("white", { color: "#d3d5cf" });
  mat("tower", { map: louvers("#c3c6c1", "#8f9491") });
  mat("lobby", { color: "#3a4a50", roughness: 0.5, metalness: 0.1 });
  mat("paver", { map: concrete("#8c8a85", 4) });
  mat("walk", { map: tiled(256, 256, 6, (c, w, h) => { c.fillStyle = "#c9c4b8"; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { c.fillStyle = "rgba(90,80,60," + 0.06 * rnd() + ")"; c.fillRect((i % 4) * 64, Math.floor(i / 4) * 64, 64, 64); } c.strokeStyle = "rgba(90,84,74,0.45)"; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); } }) });
  mat("leaf0", { color: "#5c7a42" }); mat("leaf1", { color: "#6b8a4c" }); mat("bark", { color: "#5d5146" });

  // ---------- geometry: every quad goes to its material's list, then one mesh each ----------
  const lists = {}, list = (m) => (lists[m] ??= { p: [], n: [], t: [], i: [] });
  // One quad from four corners [u, y, v], counterclockwise seen from outside, with a normal in the building's axes
  const quad = (m, c, n, t) => {
    const L = list(m), at = L.p.length / 3, [nx, nz] = [n[0] * COS + n[2] * SIN, -n[0] * SIN + n[2] * COS];
    c.forEach(([u, y, v], k) => { const [x, z] = place(u, v); L.p.push(x, y, z); L.n.push(nx, n[1], nz); L.t.push(...(t ? t[k] : n[1] ? [u, -v] : n[0] ? [v, y] : [u, y])); });
    L.i.push(at, at + 1, at + 2, at, at + 2, at + 3);
  };
  // A box, leaving out the sides named in skip (e w n s t b), which nobody can see
  const box = (m, u0, u1, y0, y1, v0, v1, skip = "b") => {
    const has = (s) => !skip.includes(s);
    if (has("s")) quad(m, [[u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]], [0, 0, 1]);
    if (has("n")) quad(m, [[u1, y0, v0], [u0, y0, v0], [u0, y1, v0], [u1, y1, v0]], [0, 0, -1]);
    if (has("e")) quad(m, [[u1, y0, v1], [u1, y0, v0], [u1, y1, v0], [u1, y1, v1]], [1, 0, 0]);
    if (has("w")) quad(m, [[u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]], [-1, 0, 0]);
    if (has("t")) quad(m, [[u0, y1, v1], [u1, y1, v1], [u1, y1, v0], [u0, y1, v0]], [0, 1, 0]);
    if (has("b")) quad(m, [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]], [0, -1, 0]);
  };
  /*
   * A box on one of the four walls. a runs along the wall (u, or v), d is the distance out from the columns' faces (negative is
   * inward). hide names sides in the wall's own terms: i inner, o outer, l and r the ends, t, b.
   */
  const SIDES = { s: { i: "n", o: "s", l: "w", r: "e" }, n: { i: "s", o: "n", l: "w", r: "e" }, e: { i: "w", o: "e", l: "n", r: "s" }, w: { i: "e", o: "w", l: "n", r: "s" } };
  const on = (side, m, a0, a1, y0, y1, d0, d1, hide = "ib") => {
    const skip = [...hide].map((h) => SIDES[side][h] ?? h).join("");
    if (side === "s") box(m, a0, a1, y0, y1, B + d0, B + d1, skip);
    if (side === "n") box(m, a0, a1, y0, y1, -B - d1, -B - d0, skip);
    if (side === "e") box(m, A + d0, A + d1, y0, y1, a0, a1, skip);
    if (side === "w") box(m, -A - d1, -A - d0, y0, y1, a0, a1, skip);
  };

  // ---------- the four walls ----------
  const head = (k) => HEAD + k * FL;
  for (const side of ["s", "n", "e", "w"]) {
    const cols = side === "s" || side === "n" ? ALONG_S : ALONG_E, foot = side === "n" ? 4.2 : 0.1;
    // Each column between the corners: from the ground to a little above the roof
    cols.slice(1, -1).forEach((a) => on(side, "pier", a - 0.48, a + 0.48, foot, PIER_TOP, -1.15, 0, "b"));
    // Each bay
    cols.slice(0, -1).forEach((c0, b) => {
      const a0 = c0 + (b ? 0.48 : 0.6), a1 = cols[b + 1] - (b === cols.length - 2 ? 0.6 : 0.48), mid = (a0 + a1) / 2, half = (a1 - a0) / 2;
      // Mullions: on the bay's middle and every pane from it on the long sides; half a pane off it on the short sides
      const off = side === "s" || side === "n" ? 0 : 0.5, mulls = [];
      for (let k = -6 + off; k <= 6; k++) if (Math.abs(k * PANE) < half - 0.25) mulls.push(k);
      const isJoint = (k) => (off ? Math.abs(k) === 0.5 || Math.abs(k) === 2.5 : Math.abs(k) === 1);
      // The concrete bands: one under each row of windows, and the parapet over the last
      for (let k = 0; k <= FLOORS; k++) {
        const y0 = k ? head(k - 1) : UNDER, y1 = k < FLOORS ? head(k) - WIN : SILL_TOP, last = k === FLOORS;
        on(side, "panel", a0, a1, y0, y1, last ? -0.65 : -0.55, -0.3, last ? "blr" : k ? "ilr" : "ilr");
        on(side, "lip", a0, a1, y1 - 0.16, y1 - 0.05, -0.3, -0.24, "ilr");   // the ledge under the glass
        if (!last) on(side, "lip", a0, a1, y0 + 0.12, y0 + 0.2, -0.3, -0.26, "ilr");
      }
      // The dark joints between the precast panels, running up the whole wall
      mulls.filter(isJoint).forEach((k) => on(side, "joint", mid + k * PANE - 0.03, mid + k * PANE + 0.03, UNDER + 0.05, SILL_TOP + 0.03, -0.42, -0.21, "ib"));
      // The windows of each floor: panes of slightly different glass, a few with blinds down, thin frames
      for (let f = 0; f < FLOORS; f++) {
        const y1 = head(f), y0 = y1 - WIN, stops = [a0, ...mulls.map((k) => mid + k * PANE), a1];
        for (let p = 0; p < stops.length - 1; p++) {
          const g = "glass" + Math.floor(rnd() * 3), l = stops[p], r = stops[p + 1];
          on(side, g, l, r, y0, y1, -0.6, -0.5, "ilrtb");
          if (rnd() < 0.13) on(side, "blind", l + 0.03, r - 0.03, y1 - WIN * (0.25 + 0.5 * rnd()), y1, -0.6, -0.44, "ilrt");
        }
        mulls.filter((k) => !isJoint(k)).forEach((k) => on(side, "frame", mid + k * PANE - 0.03, mid + k * PANE + 0.03, y0, y1, -0.5, -0.39, "itb"));
        on(side, "frame", a0, a1, y0, y0 + 0.06, -0.5, -0.38, "ilrb");
      }
      // The rail on the open story's parapet
      on(side, "joint", a0, a1, SILL_TOP + 0.42, SILL_TOP + 0.48, -0.5, -0.44, "lr");
    });
  }
  // The four corner columns, square, seen from both sides
  for (const [su, sv] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const u = su * (A - 0.6), v = sv * (B - 0.6); box("pier", u - 0.6, u + 0.6, 0.1, PIER_TOP, v - 0.6, v + 0.6);
  }

  // ---------- the arcade and ground floor: the glass, doors and alley wall are assumed ----------
  const IN_S = B - 4.6, IN_E = A - 4.6, IN_W = -A + 1.7, IN_N = -B + 0.7;
  box("soffit", -A + 0.4, A - 0.4, UNDER + 0.05, UNDER + 0.5, -B + 0.4, B - 0.4, "tewns");
  box("dark", IN_W + 0.5, IN_E, 0.1, UNDER + 0.1, IN_N, IN_S, "tbews");
  box("lobby", IN_W + 0.5, IN_E, 0.1, UNDER + 0.1, IN_N, IN_S, "tbwn");
  box("panel", IN_W - 0.06, IN_W + 0.5, 0.1, UNDER + 0.1, IN_N, IN_S, "tben");
  for (let u = IN_E - 0.1; u > IN_W + 0.6; u -= PANE * 2) box("frame", u - 0.05, u + 0.05, 0.1, UNDER + 0.05, IN_S, IN_S + 0.1, "tbn");
  for (let v = IN_S - 0.4; v > IN_N; v -= PANE * 2) box("frame", IN_E, IN_E + 0.1, 0.1, UNDER + 0.05, v - 0.05, v + 0.05, "tbw");
  for (const y of [0.16, 2.6]) { box("frame", IN_W + 0.6, IN_E, y, y + 0.1, IN_S, IN_S + 0.08, "bn"); box("frame", IN_E, IN_E + 0.08, y, y + 0.1, IN_N, IN_S, "bw"); }
  // Two entrances: a dark-framed vestibule on Van Buren and one on Clinton
  box("joint", -3.2, 3.2, 0.1, 2.95, IN_S, IN_S + 1.1, "bn"); box("glass1", -2.95, 2.95, 0.3, 2.7, IN_S + 1.1, IN_S + 1.16, "bnewt");
  for (const u of [-1.5, 0, 1.5]) box("frame", u - 0.05, u + 0.05, 0.15, 2.75, IN_S + 1.1, IN_S + 1.24, "bnt");
  box("joint", IN_E, IN_E + 1.1, 0.1, 2.95, -1.9, 5.1, "bw"); box("glass1", IN_E + 1.1, IN_E + 1.16, 0.3, 2.7, -1.6, 4.8, "bwnst");
  for (const v of [0, 1.6, 3.2]) box("frame", IN_E + 1.1, IN_E + 1.24, 0.15, 2.75, v - 0.05, v + 0.05, "bwt");
  // The alley side: a garage door, a dock door and louvers
  for (const [v0, v1, m] of [[-15.5, -10.5, "frame"], [-5.5, -2, "frame"], [2, 6.4, "louver"]]) box(m, IN_W - 0.14, IN_W, 0.15, 3.3, v0, v1, "eb");
  // The low strip along the north side, with a coping and a gravel-gray roof
  box("panel", -22.2, 16.8, 0, 4.25, -B - 2.9, -B + 0.8, "bts"); box("paver", -21.9, 16.5, 0, 4.3, -B - 2.6, -B + 0.8, "bsewn");
  for (const [u0, u1, v0, v1] of [[-22.3, 16.9, -B - 3, -B - 2.65], [-22.3, -21.95, -B - 2.65, -B - 0.05], [16.55, 16.9, -B - 2.65, -B - 0.05]]) box("lip", u0, u1, 4.1, 4.55, v0, v1, "");
  for (const u of [-14, -3.5, 9]) box("white", u, u + 0.8, 4.3, 4.9, -B - 1.9, -B - 1.2);

  // ---------- the open story under the roof ----------
  box("paver", -A + 0.62, A - 0.62, DECK - 0.3, DECK, -B + 0.62, B - 0.62, "bewns");
  box("louver", -18.4, 18.4, DECK, SOFFIT + 0.05, -6.9, 14, "tb");
  box("louver", 19.7, 20, DECK, SOFFIT + 0.05, -17, 14, "tb");   // the screen along Clinton, past the well
  box("louver", -18.4, -3.2, DECK, SOFFIT + 0.05, -17, -6.9, "tbs");
  // The roof slab: a deep rim with a flat soffit, open over the well
  const rim = [A - 0.22, B - 0.22], W = WELL;
  const slab = [[-rim[0], rim[0], W.v1, rim[1], "n"], [-rim[0], rim[0], -rim[1], W.v0, "s"], [-rim[0], W.u0, W.v0, W.v1, "ens"], [W.u1, rim[0], W.v0, W.v1, "wns"]];
  slab.forEach(([u0, u1, v0, v1], k) => box("soffit", u0, u1, SOFFIT, ROOF, v0, v1, ["tn", "ts", "tewns", "tewns"][k]));
  // The membrane, its picture spread over the whole roof
  slab.forEach(([u0, u1, v0, v1]) => {
    const t = (u, v) => [(u + rim[0]) / (2 * rim[0]), (rim[1] - v) / (2 * rim[1])];
    quad("roof", [[u0, ROOF, v1], [u1, ROOF, v1], [u1, ROOF, v0], [u0, ROOF, v0]], [0, 1, 0], [t(u0, v1), t(u1, v1), t(u1, v0), t(u0, v0)]);
  });
  // The pale edge round the roof, and the lower shadow line on its face
  const E0 = rim[0] + 0.1, E1 = rim[1] + 0.1;
  box("pier", -E0, E0, ROOF - 0.35, ROOF + 0.14, E1 - 0.42, E1, ""); box("pier", -E0, E0, ROOF - 0.35, ROOF + 0.14, -E1, -E1 + 0.42, "");
  box("pier", E0 - 0.42, E0, ROOF - 0.35, ROOF + 0.14, -E1 + 0.42, E1 - 0.42, "ns"); box("pier", -E0, -E0 + 0.42, ROOF - 0.35, ROOF + 0.14, -E1 + 0.42, E1 - 0.42, "ns");
  // The well: its curb and lining
  for (const [u0, u1, v0, v1, s] of [[W.u0 - 0.3, W.u1 + 0.3, W.v0 - 0.3, W.v0, ""], [W.u0 - 0.3, W.u1 + 0.3, W.v1, W.v1 + 0.3, ""], [W.u0 - 0.3, W.u0, W.v0, W.v1, "ns"], [W.u1, W.u1 + 0.3, W.v0, W.v1, "ns"]]) box("white", u0, u1, SOFFIT - 0.05, ROOF + 0.4, v0, v1, s);
  /*
   * In the well: the six-cell cooling tower on its steel stand, and a pale platform with two air units to its west.
   */
  const CT = { u0: 3.1, u1: 16.2, v0: -15.2, v1: -10.3, top: 73.9 }, cell = (CT.u1 - CT.u0) / 6;
  box("dark", CT.u0, CT.u1, DECK, 69.2, CT.v0 + 0.4, CT.v1 - 0.4, "tb"); box("tower", CT.u0, CT.u1, 69.2, CT.top, CT.v0, CT.v1, "");
  for (let k = 0; k < 6; k++) {
    const u = CT.u0 + k * cell, mu = u + cell / 2, mv = (CT.v0 + CT.v1) / 2;
    box("dark", u + 0.2, u + cell - 0.2, CT.top, CT.top + 0.06, CT.v0 + 0.3, CT.v1 - 0.3);
    // A fan in each cell: a ring and four blades
    for (let s = 0; s < 16; s++) {
      const a = (s / 16) * Math.PI * 2, b = ((s + 1) / 16) * Math.PI * 2, R = 0.82, r = 0.7, y = CT.top + 0.4, P = (q, d) => [mu + Math.cos(q) * d, y, mv - Math.sin(q) * d];
      quad("white", [P(a, r), P(a, R), P(b, R), P(b, r)], [0, 1, 0]);
      const lo = (p) => [p[0], CT.top + 0.06, p[2]], q = (a + b) / 2;
      quad("white", [lo(P(a, R)), lo(P(b, R)), P(b, R), P(a, R)], [Math.cos(q), 0, -Math.sin(q)]);
      if (s % 4 === 0) quad("frame", [[mu, y - 0.12, mv], ...[a, a + 0.32].map((z) => [mu + Math.cos(z) * 0.68, y - 0.12, mv - Math.sin(z) * 0.68]), [mu, y - 0.12, mv]], [0, 1, 0]);
    }
    if (k) box("white", u - 0.09, u + 0.09, CT.top, CT.top + 0.5, CT.v0 - 0.1, CT.v1 + 0.1, "");
  }
  for (const v of [CT.v0 - 0.12, CT.v1 - 0.08]) box("white", CT.u0 - 0.1, CT.u1 + 0.1, CT.top - 0.2, CT.top + 0.42, v, v + 0.2, "");
  box("white", -1.6, 2.4, 72.2, 72.5, -17.3, -8.6, ""); box("frame", -1.0, 1.4, 72.5, 73.9, -17, -15.4); box("tower", -1.2, 1.8, 72.5, 73.6, -13.9, -10.2);
  for (const u of [-0.4, 0.8]) box("dark", u - 0.4, u + 0.4, 73.9, 73.97, -16.6, -15.8);
  box("white", 16.8, 17.2, DECK, 73.6, -15.2, -9.6, "b"); box("frame", 12.5, 18.3, 72.6, 72.75, -17.4, -16.0, "");

  // ---------- on the roof ----------
  box("louver", -10.2, -3.6, ROOF, PENT - 0.1, -4.9, 8.2, "tb"); box("dark", -10.0, -3.8, ROOF, PENT - 0.05, -4.7, 8.0, "bewns");
  for (const [u0, u1, v0, v1, s] of [[-10.35, -3.45, -5.05, -4.75, ""], [-10.35, -3.45, 8.05, 8.35, ""], [-10.35, -10.05, -4.75, 8.05, "ns"], [-3.75, -3.45, -4.75, 8.05, "ns"]]) box("white", u0, u1, PENT - 0.45, PENT + 0.12, v0, v1, s);
  box("white", -5.5, -4.1, PENT - 0.05, PENT + 0.75, 1.8, 5.3); box("white", -5.4, -4.4, PENT - 0.05, PENT + 0.35, -4.3, -3.5);
  box("white", -1.4, 0, ROOF, ROOF + 0.9, -3.2, -1.7); box("white", 4.9, 6.3, ROOF, ROOF + 0.9, -4.0, -2.5); box("white", -10.6, -9.5, ROOF, ROOF + 0.7, -9.9, -9.0);
  // Ducts and pipe runs
  for (const v of [0.35, 1.05]) box("frame", -3.45, -1.4, ROOF + 0.2, ROOF + 0.45, v, v + 0.2, "");
  box("frame", -9.5, -2.6, ROOF + 0.12, ROOF + 0.24, -9.5, -9.35, ""); for (const u of [5.0, 6.0]) box("frame", u, u + 0.12, ROOF + 0.1, ROOF + 0.22, -7.7, -4.0, "");
  // Small vents and drains where the aerial shows them
  [[-18, -15.2], [-17.6, -7.4], [-7.4, -15.7], [-17, 8.4], [-17.2, 16.1], [-6.4, 15.8], [7.4, 15.4], [18.7, 14.9], [13.4, -.7], [17.6, 5.6], [18.2, -6.7], [-7, -7.7], [13.7, 9.3]].forEach(([u, v]) => box("white", u - 0.2, u + 0.2, ROOF, ROOF + 0.4, v - 0.2, v + 0.2));

  // ---------- the ground: arcade paving, the walks to the curbs, trees in grates ----------
  box("paver", -A, A, 0, 0.16, -B, B, "bt"); quad("paver", [[-A, 0.16, B], [A, 0.16, B], [A, 0.16, -B], [-A, 0.16, -B]], [0, 1, 0]);
  box("walk", -22, 27.1, 0, 0.11, B, 25.3); box("walk", A, 27.1, 0, 0.11, -23.5, B, "bs");
  const ball = new THREE.IcosahedronGeometry(1, 1).toNonIndexed(), bp = ball.attributes.position;
  // A street tree: a six-sided trunk and a few rounded clumps of leaves
  const tree = (u, v, h, r) => {
    box("dark", u - 0.75, u + 0.75, 0.05, 0.17, v - 0.75, v + 0.75);
    const L = list("bark");
    for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2, b = ((s + 1) / 6) * Math.PI * 2, P = (q, y, d) => [u + Math.cos(q) * d, y, v - Math.sin(q) * d];
      quad("bark", [P(a, 0.17, 0.14), P(b, 0.17, 0.14), P(b, h * 0.6, 0.09), P(a, h * 0.6, 0.09)], [Math.cos((a + b) / 2), 0, -Math.sin((a + b) / 2)]);
    }
    for (let k = 0; k < 6; k++) {
      const q = k * 1.05 + rnd(), d = k ? r * 0.48 : 0, s = r * (k ? 0.5 + 0.15 * rnd() : 0.72), cu = u + Math.cos(q) * d, cv = v + Math.sin(q) * d, cy = h - r * 0.75 + (k ? (rnd() - 0.65) * r * 0.7 : 0.2);
      const G = list(k % 2 ? "leaf0" : "leaf1");
      for (let i = 0; i < bp.count; i++) {
        const n = [bp.getX(i), bp.getY(i), bp.getZ(i)], w = s * (0.92 + 0.16 * Math.abs(Math.sin(n[0] * 7 + n[1] * 11 + n[2] * 5 + k))), [x, z] = place(cu + n[0] * w, cv + n[2] * w);
        G.i.push(G.p.length / 3); G.p.push(x, cy + n[1] * w * 0.85, z); G.n.push(...n); G.t.push(0, 0);
      }
    }
  };
  [[-16.5, 5.6, 1.7], [-8.7, 5.9, 1.8], [-1.1, 5.4, 1.6], [6.5, 5.9, 1.8], [13.6, 6.4, 2]].forEach(([u, h, r]) => tree(u, 24, h, r));
  [[-14.4, 8.6, 3], [-5.2, 5.8, 1.7], [3.9, 5.6, 1.7]].forEach(([v, h, r]) => tree(25.4, v, h, r));

  // ---------- one mesh for each material ----------
  const group = new THREE.Group(); group.name = "union-tower";
  for (const [m, L] of Object.entries(lists)) {
    if (!L.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(L.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(L.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(L.t, 2)); g.setIndex(L.i);
    const mesh = new THREE.Mesh(g, M[m]); mesh.name = "union-tower-" + m; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
