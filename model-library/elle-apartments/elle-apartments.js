/*
 * Elle Apartments (opened as Alta Roosevelt), 801 S Financial Pl at Polk St, Chicago. A 33-story, 496-unit rental tower by
 * Pappageorge Haymes Partners for Wood Partners, built 2016-2017 by Walsh Construction. For the Development Map.
 *
 * It replaces two OpenStreetMap ways: 1009409738 (the tower and its low parts) and 542093849 (the attached garage, whose
 * roof is the building's pool deck and garden).
 *
 * What it draws: two bars that slide past each other, each with a lower strip beside it carrying screened mechanical
 * equipment; the concrete core between them; ribbon windows on the west, framed windows on the other sides; corner
 * balconies on round columns; the east bar's roof canopy over a two-story setback; sedum roofs; the low east and
 * north-east parts; the garage with louvers, the panel wall with its big opening on Financial Pl, and the roof garden.
 *
 * Where the numbers come from (details and licenses in elle-apartments.md):
 *   - Measured, 2022 LiDAR (+-0.5 m): the outline, the low roofs (6.2, 9.8, 14.0, 14.7 m), the garage (10.2-11.0 m deck,
 *     12.1 m parapet, 14.4 m wall). LiDAR lost the tower's own roof.
 *   - Published: 107.9 m to the top, 33 floors, highest occupied floor at 97.8 m (Council on Vertical Urbanism).
 *   - Measured, Cook County's 2025 orthophoto (+-0.5 m): every roof's layout.
 *   - Scaled from photos (+-1 m): the other roof heights, bands, bays, balconies, the garage's bands.
 *   - Assumed: floors 1-4's exact heights and finished color, bay counts on the north, equipment heights, garden heights.
 * 20,275 triangles, 20 materials (the check's numbers are in elle-apartments.md).
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Needs a <canvas> for its textures.
 */
export const ELLE_APARTMENTS_CENTRE = [-87.632573, 41.871709];
export const ELLE_APARTMENTS_BBOX = [-87.632858, 41.871041, -87.632196, 41.872047];   // [west, south, east, north]

const KZ = 111070;
// The two replaced outlines, OpenStreetMap, as [lon, lat]
const OSM_TOWER = [[-87.6327023, 41.8713927], [-87.6327033, 41.8714749], [-87.6327064, 41.8717194], [-87.6327704, 41.8717189], [-87.6328406, 41.8717184], [-87.6328452, 41.8718293], [-87.6328543, 41.8720453], [-87.6327358, 41.8720484], [-87.6327358, 41.8720065], [-87.6326030, 41.8720081], [-87.6326016, 41.8719397], [-87.6325122, 41.8719404], [-87.6323914, 41.8719413], [-87.6323873, 41.8718087], [-87.6323269, 41.8718098], [-87.6323178, 41.8714255], [-87.6323096, 41.8714255], [-87.6323091, 41.8713988], [-87.6327023, 41.8713927]];
// The garage's ring in meters from the centre (OpenStreetMap, from the site pack)
const OSM_GARAGE = [[26.04, 34.38], [27.16, 58.12], [29.18, 58.08], [29.43, 71.92], [26.26, 71.25], [-20.36, 72.23], [-21.39, 35.35], [-14.97, 35.22], [-10.72, 35.13], [21.88, 34.45], [26.04, 34.38]];

const shift = (origin) => {
  const kx = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return { kx, ox: (ELLE_APARTMENTS_CENTRE[0] - origin[0]) * kx, oz: (origin[1] - ELLE_APARTMENTS_CENTRE[1]) * KZ };
};
/** The basemap buildings the model replaces, as closed rings [x, z, x, z, ...] in local meters round origin. */
export function elleApartmentsBuildingFootprints(origin = ELLE_APARTMENTS_CENTRE) {
  const { kx, ox, oz } = shift(origin);
  return [OSM_TOWER.flatMap(([lon, lat]) => [(lon - origin[0]) * kx, (origin[1] - lat) * KZ]), OSM_GARAGE.flatMap(([x, z]) => [x + ox, z + oz])];
}

// ---------- heights ----------
const FH = (97.8 - 14.6) / 28;                                       // a typical floor, 2.97 m
const F = (n) => n < 5 ? [0, 0, 4.6, 7.9, 11.2][n] : 14.6 + (n - 5) * FH;  // floor n's level
const ROOF = 102.3, DECK = 97.8, SCREEN = 105.2, TOP = 107.9;
const TILT = 0.022;                                                  // the block's grid, 1.3 degrees off north

/** Builds the tower and garage; returns a THREE.Group. */
export function buildElleApartments({ THREE, origin = ELLE_APARTMENTS_CENTRE }) {
  const group = new THREE.Group(); group.name = "Elle Apartments";
  const { ox, oz } = shift(origin);

  // ---------- textures ----------
  let seed = 801;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;   // a fixed sequence, the same on every build
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  };
  /*
   * Windows: 8 panes by 4 floors to a tile, each floor a tall pane over a short operable one between white frames.
   * dark deepens the glass for the recesses behind the balconies.
   */
  const windows = (dark) => canvas(1024, 1024, (g, w, h) => {
    g.fillStyle = "#e4e7e8"; g.fillRect(0, 0, w, h);
    const px = h / (4 * FH), y = (f, m) => h - (f * FH + m) * px;     // canvas y of m meters above floor f of the tile
    const blues = dark ? ["#4c5f6e", "#56697a", "#435563", "#607586"] : ["#86a6c1", "#7b9dba", "#90afc8", "#6f92b0", "#9bb7cc"];
    for (let f = 0; f < 4; f++) for (let i = 0; i < 8; i++) {
      const c = blues[Math.floor(rnd() * blues.length)];
      const x = i * w / 8 + 7, pw = w / 8 - 14;
      const gr = g.createLinearGradient(0, y(f, 2.8), 0, y(f, 1.2)); gr.addColorStop(0, c); gr.addColorStop(1, dark ? "#6b7f8e" : "#a4bfd2");
      g.fillStyle = gr; g.fillRect(x, y(f, FH - 0.1), pw, y(f, 1.22) - y(f, FH - 0.1));
      g.fillStyle = dark ? "#3d4e5b" : rnd() < 0.12 ? "#4b6177" : "#7492ac"; g.fillRect(x, y(f, 1.12), pw, y(f, 0.12) - y(f, 1.12));
      if (!dark && rnd() < 0.2) { g.fillStyle = "rgba(235,238,238,.55)"; g.fillRect(x, y(f, FH - 0.1), pw, (y(f, 1.22) - y(f, FH - 0.1)) * (0.3 + rnd() * 0.6)); }
    }
  });
  // Horizontal slats: n to a tile
  const slats = (a, b, n) => canvas(64, 256, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = a; g.fillRect(0, i * h / n, w, h / n); g.fillStyle = b; g.fillRect(0, (i + 0.68) * h / n, w, 0.32 * h / n); } });
  // White wall panels, laid in a running bond, with slight differences between them
  const panels = canvas(512, 512, (g, w, h) => {
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) { const v = 224 + Math.floor(rnd() * 8); g.fillStyle = "rgb(" + v + "," + (v - 1) + "," + (v - 5) + ")"; g.fillRect(i * 128 + (r % 2) * 64, r * 64, 128, 64); }
    g.fillStyle = "#c3c2bd"; for (let r = 0; r < 8; r++) { g.fillRect(0, r * 64, w, 2); for (let i = 0; i < 5; i++) g.fillRect(i * 128 + (r % 2) * 64, r * 64, 2, 64); }
  });
  // Mottled planting: a base color with patches
  const plants = (base, spots) => canvas(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.globalAlpha = 0.3; g.fillStyle = spots[Math.floor(rnd() * spots.length)]; g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 9, 0, 7); g.fill(); } g.globalAlpha = 1;
  });

  // ---------- materials: [settings, meters a tile covers across and up] ----------
  const M = {}, S = {}, data = {};
  const mat = (name, opt, su = 1, sv = 1) => { M[name] = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...opt }); M[name].name = name; S[name] = [su, sv]; data[name] = { p: [], n: [], t: [] }; };
  mat("white paint", { color: 0xe9e8e4 });
  mat("window band", { color: 0xdedcd6 });
  mat("panels", { map: panels }, 4.8, 4.8);
  mat("windows", { map: windows(false), roughness: 0.55 }, 11.6, 4 * FH);
  mat("recess glass", { map: windows(true), roughness: 0.6 }, 11.6, 4 * FH);
  mat("storefront", { color: 0x3f4d57, roughness: 0.6 });
  mat("concrete", { color: 0xb9b7b0 });
  mat("roof white", { color: 0xe6e5e1 });
  mat("deck gray", { color: 0x9b9c9b });
  mat("path", { color: 0xcfccc4 });
  mat("sedum", { map: plants("#77753c", ["#5f6a2f", "#8c8045", "#6d5f36", "#87904a"]) }, 9, 9);
  mat("lawn", { map: plants("#668844", ["#577a39", "#789a50", "#6a8246"]) }, 9, 9);
  mat("shrubs", { color: 0x52673a });
  mat("screen louver", { map: slats("#b9bab8", "#92959a", 8) }, 2, 2.4);
  mat("garage louver", { map: slats("#a3a6a8", "#5f6468", 8) }, 2, 1.6);
  mat("steel", { color: 0xc3c7c9, metalness: 0.1, roughness: 0.6 });
  mat("equipment", { color: 0xd2d4d3 });
  mat("dark", { color: 0x34383b });
  mat("water", { color: 0x7fa3ab, roughness: 0.5 });
  mat("rail glass", { color: 0xbcd0d9, transparent: true, opacity: 0.5, roughness: 0.55, side: THREE.DoubleSide, depthWrite: false });

  // ---------- geometry: quads gathered by material, in the block's own grid (u along the block's east, v its south) ----------
  const cs = 1 / Math.hypot(1, TILT), sn = TILT * cs;
  const put = (m, pts, n, uv) => {                                    // a flat polygon fan, wound to face n
    const d = data[m], [a, b, c] = pts;
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const flip = (ab[1] * ac[2] - ab[2] * ac[1]) * n[0] + (ab[2] * ac[0] - ab[0] * ac[2]) * n[1] + (ab[0] * ac[1] - ab[1] * ac[0]) * n[2] < 0;
    const nx = n[0] * cs + n[2] * sn, nz = n[2] * cs - n[0] * sn;
    for (let i = 1; i + 1 < pts.length; i++) for (const k of flip ? [0, i + 1, i] : [0, i, i + 1]) {
      const [u, y, v] = pts[k]; d.p.push(u * cs + v * sn + ox, y, v * cs - u * sn + oz); d.n.push(nx, n[1], nz); d.t.push(uv[k][0] / S[m][0], uv[k][1] / S[m][1]);
    }
  };
  const flat = (m, ring, y, up = 1) => put(m, ring.map(([u, v]) => [u, y, v]), [0, up, 0], ring);   // a convex level polygon
  // A wall from P to Q, y0 to y1, facing n; its texture runs along the wall and is level with floor 5
  const wall = (m, P, Q, y0, y1, n) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]);
    put(m, [[P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]]], [n[0], 0, n[1]], [[0, y0 - 14.6], [L, y0 - 14.6], [L, y1 - 14.6], [0, y1 - 14.6]]); };
  // A right-angled box along a direction d with outward normal n: s0-s1 along, o0-o1 outward from P. back: draw the inner face too
  const bar = (m, P, d, n, s0, s1, o0, o1, y0, y1, back = false) => {
    const at = (s, o) => [P[0] + d[0] * s + n[0] * o, P[1] + d[1] * s + n[1] * o];
    const a = at(s0, o1), b = at(s1, o1), c = at(s1, o0), e = at(s0, o0);
    wall(m, a, b, y0, y1, n); wall(m, b, c, y0, y1, d); wall(m, e, a, y0, y1, [-d[0], -d[1]]);
    if (back) wall(m, c, e, y0, y1, [-n[0], -n[1]]);
    flat(m, [a, b, c, e], y1); if (y0 > 0.01) flat(m, [a, b, c, e], y0, -1);
  };
  const box = (m, u0, u1, v0, v1, y0, y1) => bar(m, [u0, v0], [1, 0], [0, 1], 0, u1 - u0, 0, v1 - v0, y0, y1, true);
  // A sloping or crossing beam in plan from A to B, w wide
  const beam = (m, A, B, w, y0, y1) => { const L = Math.hypot(B[0] - A[0], B[1] - A[1]), d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], n = [-d[1], d[0]]; bar(m, A, d, n, 0, L, -w / 2, w / 2, y0, y1, true); };
  // An upright cylinder with a top
  const drum = (m, u, v, r, y0, y1, k = 10) => { const ring = [...Array(k)].map((_, i) => [u + r * Math.cos(i * 2 * Math.PI / k), v + r * Math.sin(i * 2 * Math.PI / k)]);
    ring.forEach((p, i) => { const q = ring[(i + 1) % k], a = (i + 0.5) * 2 * Math.PI / k; wall(m, p, q, y0, y1, [Math.cos(a), Math.sin(a)]); }); flat(m, ring, y1); };

  // ---------- the facades ----------
  const GI = 0.18;                                                    // the glass stands this far behind the white frame
  const facade = {
    // West sides: ribbon windows; a white band at every floor, thin on the top three
    ribbon(P, d, n, L, f0, top) {
      bar("windows", P, d, n, GI, L - GI, -0.6, -GI, F(f0), top);
      for (const s of [0, L - 0.3]) bar("window band", P, d, n, s, s + 0.3, -0.5, -0.06, F(f0), top);   // white jambs
      for (let f = f0; f <= 33 && F(f) < top - 1; f++) { const thin = f > 31; bar("window band", P, d, n, 0, L, -0.4, 0, F(f) - (thin ? 0.14 : 0.42), F(f) + (thin ? 0.22 : 0.66)); }
    },
    // The other sides: a painted concrete frame, bays of about 5 m between piers
    frame(P, d, n, L, f0, top) {
      bar("windows", P, d, n, GI, L - GI, -0.6, -GI, F(f0), top);
      const k = Math.max(1, Math.round(L / 5.1)), pier = 0.95;
      for (let i = 0; i <= k; i++) { const s = i * (L - pier) / k; bar("white paint", P, d, n, s, s + pier, -0.4, 0, F(f0), top); }
      for (let f = f0; f <= 33 && F(f) < top - 1; f++) bar("white paint", P, d, n, 0.1, L - 0.1, -0.4, -0.07, F(f) - 0.3, F(f) + 0.5);
    },
    solid(P, d, n, L, f0, top) { wall("white paint", P, [P[0] + d[0] * L, P[1] + d[1] * L], F(f0), top, n); },
    recess(P, d, n, L, f0, top) { const a = [P[0] + n[0] * 0.06, P[1] + n[1] * 0.06]; wall("recess glass", a, [a[0] + d[0] * L, a[1] + d[1] * L], F(f0), top, n); },
    none() {},
  };
  // Walks a plan clockwise (seen from above); each corner is [u, v, the facade of the edge that starts there]
  const body = (plan, f0, top) => plan.forEach(([u, v, kind], i) => {
    const [u2, v2] = plan[(i + 1) % plan.length], L = Math.hypot(u2 - u, v2 - v), d = [(u2 - u) / L, (v2 - v) / L];
    facade[kind]([u, v], d, [d[1], -d[0]], L, f0, top);
  });
  const HI = 101.0;                                                   // the underside of the bars' white roof band
  // The west bar, floors 5-33
  body([[-19.4, -36.8, "frame"], [-12.5, -36.8, "frame"], [-12.5, -32.4, "none"], [-12.5, -0.3, "solid"], [-16.4, -0.3, "recess"], [-18.6, -0.3, "recess"], [-18.6, -4.2, "recess"],
    [-22, -4.2, "ribbon"], [-22, -33, "recess"], [-19.4, -33, "recess"]], 5, HI);
  // The lower strip: north-east part, middle and south-west part, floors 5-32
  body([[-12.5, -32.4, "frame"], [-3.6, -32.4, "recess"], [-3.6, -29, "recess"], [-1, -29, "frame"], [-1, -10.3, "none"], [-0.5, -10.3, "none"], [-0.5, 29.9, "frame"], [-7.9, 29.9, "recess"],
    [-7.9, 26.5, "recess"], [-10.5, 26.5, "ribbon"], [-10.5, -0.3, "solid"], [-12.5, -0.3, "none"]], 5, DECK);
  // The east bar: floors 5-31, then 32-33 set back 2 m behind the columns
  const east = (e, f0, top) => body([[-0.5, -10.3, "frame"], [7.1, -10.3, "recess"], [7.1, -6.9, "recess"], [e, -6.9, "frame"], [e, 30.2, "recess"], [7.1, 30.2, "recess"], [7.1, 33.8, "frame"],
    [-0.5, 33.8, "solid"], [-0.5, 29.9, "none"]], f0, top);
  east(9.7, 5, F(32)); east(7.7, 32, HI);
  flat("path", [[7.0, -7], [9.7, -7], [9.7, 30.3], [7.0, 30.3]], F(32) + 0.12);
  bar("rail glass", [9.62, -6.9], [0, 1], [1, 0], 0, 37.1, 0, 0.04, F(32) + 0.1, F(32) + 1.15);
  box("white paint", 7.5, 9.74, -6.8, 30.1, F(33) - 0.15, F(33) + 0.1);
  bar("rail glass", [9.62, -6.9], [0, 1], [1, 0], 0, 37.1, 0, 0.04, F(33) + 0.1, F(33) + 1.15);
  for (let i = 0; i < 6; i++) drum("white paint", 9.15, -6 + i * 7.1, 0.3, F(32), HI + 0.05, 10);

  // Corner balconies: [u0, u1, v0, v1, open side in u (-1 west, 1 east), open side in v (-1 north, 1 south), the top floor]
  for (const [u0, u1, v0, v1, su, sv, last] of [[-22, -19.4, -36.8, -33, -1, -1, 33], [-22, -18.6, -4.2, -0.3, -1, 1, 33], [-3.6, -1, -32.4, -29, 1, -1, 32],
    [-10.5, -7.9, 26.5, 29.9, -1, 1, 32], [7.1, 9.7, -10.3, -6.9, 1, -1, 33], [7.1, 9.7, 30.2, 33.8, 1, 1, 33]]) {
    const o = 0.35, a0 = u0 - (su < 0 ? o : 0), a1 = u1 + (su > 0 ? o : 0), b0 = v0 - (sv < 0 ? o : 0), b1 = v1 + (sv > 0 ? o : 0);
    for (let f = 5; f <= last; f++) {                                 // every third slab has a deep edge
      const y = F(f), deep = (33 - f) % 3 === 0; box(deep ? "window band" : "white paint", a0, a1, b0, b1, y - (deep ? 0.6 : 0.2), y + 0.06);
      const ue = su < 0 ? a0 + 0.08 : a1 - 0.08, ve = sv < 0 ? b0 + 0.08 : b1 - 0.08;
      wall("rail glass", [ue, b0 + 0.1], [ue, b1 - 0.1], y + 0.1, y + 1.12, [su, 0]); wall("rail glass", [a0 + 0.1, ve], [a1 - 0.1, ve], y + 0.1, y + 1.12, [0, sv]);
      bar("steel", [ue, b0 + 0.1], [0, 1], [su, 0], 0, b1 - b0 - 0.2, -0.03, 0.03, y + 1.12, y + 1.18, true); bar("steel", [a0 + 0.14, ve], [1, 0], [0, sv], 0, a1 - a0 - 0.28, -0.03, 0.03, y + 1.12, y + 1.18, true);
    }
    drum("concrete", su < 0 ? u0 + 0.6 : u1 - 0.6, sv < 0 ? v0 + 0.6 : v1 - 0.6, 0.36, F(5), last === 33 ? HI + 0.05 : DECK + 0.05, 10);
  }

  // ---------- floors 1-4 ----------
  // Floors 2-4 run out to the corners; the glass ground floor is set back behind round columns on the west
  body([[-22, -36.8, "frame"], [-12.5, -36.8, "frame"], [-12.5, -32.4, "none"], [-12.5, -0.3, "frame"], [-22, -0.3, "frame"]], 2, F(5) - 0.05);
  body([[-12.5, -32.4, "frame"], [-1, -32.4, "frame"], [-1, -10.3, "none"], [-0.5, -10.3, "none"], [-0.5, 29.9, "frame"], [-10.5, 29.9, "frame"], [-10.5, -0.3, "none"]], 2, F(5) - 0.05);
  body([[-0.5, -10.3, "frame"], [9.7, -10.3, "frame"], [9.7, 33.8, "frame"], [-0.5, 33.8, "solid"], [-0.5, 29.9, "none"]], 2, F(5) - 0.05);
  for (const [a, b, c, e] of [[-22.05, -12.45, -36.85, -0.25], [-12.4, -0.95, -32.45, -0.3], [-10.55, -0.55, -0.2, 29.95], [-0.45, 9.75, -10.35, 33.85]]) {
    box("white paint", a, b, c, e, F(2) - 0.5, F(2) + 0.35); box("white paint", a, b, c, e, F(5) - 0.45, F(5) - 0.02);
  }
  box("storefront", -20, -12.5, -34.8, -2, 0, F(2) - 0.4); box("storefront", -12.4, -1.4, -32, -0.4, 0, F(2) - 0.4); box("storefront", -8.2, -0.6, -0.5, 29.5, 0, F(2) - 0.4); box("concrete", -0.4, 9.6, -10, 33.6, 0, F(2) - 0.4);
  for (let v = -36.1; v < 0; v += 7) { drum("concrete", -21.3, v, 0.4, 0, F(2) - 0.45); for (let k = 0; k < 4; k++) box("white paint", -20.08, -19.9, v + 0.9 + k * 1.6, v + 1.0 + k * 1.6, 0, F(2) - 0.45); }
  for (let v = 1.2; v < 30; v += 5.6) { drum("concrete", -9.9, v, 0.4, 0, F(2) - 0.45); for (let k = 0; k < 3; k++) box("white paint", -8.28, -8.1, v + 0.8 + k * 1.6, v + 0.9 + k * 1.6, 0, F(2) - 0.45); }
  for (const u of [-17.5, -13.5]) { drum("concrete", u, -1, 0.4, 0, F(2) - 0.45); drum("concrete", u, -36.1, 0.4, 0, F(2) - 0.45); }
  // The glass and steel entrance canopy in the corner court (5.5 m by LiDAR)
  box("rail glass", -20.9, -10.7, 0.2, 6.4, 5.4, 5.5);
  for (let i = 0; i <= 5; i++) box("steel", -20.9 + i * 2.02, -20.78 + i * 2.02, 0.1, 6.5, 5.12, 5.34);
  box("steel", -21, -10.6, 6.5, 6.7, 5.05, 5.6); box("steel", -21.2, -21, 0, 6.7, 5.05, 5.6);
  for (const u of [-20.6, -11.2]) drum("steel", u, 6.1, 0.15, 0, 5.1, 8);

  // ---------- the tower's roofs ----------
  // A white rim round a sedum bed: the outside rectangle, then the rim's widths on the west, east, north and south
  const bed = (u0, u1, v0, v1, w, e, n, s, y0, y1, m = "sedum", drop = 0.35) => {
    box("roof white", u0, u1, v0, v0 + n, y0, y1); box("roof white", u0, u1, v1 - s, v1, y0, y1);
    box("roof white", u0, u0 + w, v0 + n, v1 - s, y0, y1); box("roof white", u1 - e, u1, v0 + n, v1 - s, y0, y1);
    flat(m, [[u0 + w, v0 + n], [u1 - e, v0 + n], [u1 - e, v1 - s], [u0 + w, v1 - s]], y1 - drop);
    flat("white paint", [[u0 + w, v0 + n], [u1 - e, v0 + n], [u1 - e, v1 - s], [u0 + w, v1 - s]], y0, -1);
  };
  bed(-22.4, -12.55, -37.15, 0.05, 2.5, 0.9, 2.5, 2.3, HI, ROOF);
  bed(-0.45, 10.05, -10.65, 34.15, 1.1, 2.1, 2.2, 1.9, HI, ROOF);
  bed(-12.45, -0.55, -9.7, -1.2, 0.8, 0.8, 1.2, 1.2, DECK, TOP);
  // Exhaust hoods and hatches on their white pads
  for (const [u, v] of [[-18, -29.3], [-13.6, -25.4], [-13.7, -5.6], [-16.4, -3.6], [-18.6, -15.8], [2.2, -5], [1.6, 0.6], [2.6, 2.4], [0.9, 5.2], [0.9, 9.9], [3.9, 9.5], [1.2, 19], [1.5, 22.8], [2.6, 25.6]]) {
    box("roof white", u - 0.65, u + 0.65, v - 0.65, v + 0.65, ROOF - 0.4, ROOF - 0.1); drum("equipment", u, v, 0.38, ROOF - 0.1, ROOF + 0.55, 10);
  }
  // Mechanical decks inside tall screens: white panels on the north-east strip, gray louvers on the south-west one
  const screen = (u0, u1, v0, v1, sides) => {
    const t = 0.25, y0 = DECK - 0.3;
    for (const [side, m] of sides) {
      if (side === "n") box(m, u0, u1, v0, v0 + t, y0, SCREEN); if (side === "s") box(m, u0, u1, v1 - t, v1, y0, SCREEN);
      if (side === "w") box(m, u0, u0 + t, v0 + t, v1 - t, y0, SCREEN); if (side === "e") box(m, u1 - t, u1, v0 + t, v1 - t, y0, SCREEN);
    }
  };
  flat("deck gray", [[-12.5, -32.4], [-1, -32.4], [-1, -9.6], [-12.5, -9.6]], DECK + 0.1); flat("deck gray", [[-10.5, -1.3], [-0.5, -1.3], [-0.5, 29.9], [-10.5, 29.9]], DECK + 0.1);
  screen(-12.45, -0.92, -32.48, -9.75, [["n", "panels"], ["e", "panels"], ["w", "panels"]]);
  screen(-10.58, -0.55, -1.15, 29.98, [["w", "screen louver"], ["s", "screen louver"], ["e", "panels"]]);
  // The bar walls that stand above the lower strip's decks
  wall("white paint", [-12.55, -32.4], [-12.55, -0.3], DECK - 0.5, HI, [1, 0]); wall("white paint", [-0.5, -10.3], [-0.5, 29.9], DECK - 0.5, HI, [-1, 0]);
  // North-east: the two-fan cooling tower, the eight-fan chiller, a unit
  const fans = (u0, u1, v0, v1, y0, y1, nu, nv, r) => { box("equipment", u0, u1, v0, v1, y0, y1);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const u = u0 + (i + 0.5) * (u1 - u0) / nu, v = v0 + (j + 0.5) * (v1 - v0) / nv; drum("steel", u, v, r, y1, y1 + 0.25, 14); drum("dark", u, v, r * 0.82, y1 + 0.2, y1 + 0.31, 14); drum("steel", u, v, r * 0.22, y1 + 0.25, y1 + 0.38, 8); } };
  fans(-8.6, -4.6, -30.2, -23.6, DECK, 103.4, 1, 2, 1.45); fans(-7.8, -3.6, -20.2, -15, DECK, 101.4, 3, 4, 0.5); box("equipment", -11.6, -8.7, -20.5, -14.1, DECK + 0.05, 100.4); box("roof white", -11.4, -2, -14, -10.4, DECK, 100.2);
  // South-west: a white roof over the north part, the open equipment yard south of it
  box("roof white", -10.2, -0.9, -1.0, 17, DECK, 103.6);
  for (const [u, v] of [[-7.8, 1.2], [-5.4, 1.2]]) { box("equipment", u - 0.6, u + 0.6, v - 1.1, v + 1.1, 103.6, 104.6); drum("dark", u, v, 0.42, 104.6, 104.68, 10); }
  for (const [u, v] of [[-7.4, 4.4], [-7.2, 7.2], [-5, 6], [-4.6, 9], [-6.2, 11.4], [-8.6, 13]]) drum("dark", u, v, 0.22, 103.6, 104.3, 8);
  box("equipment", -8.6, -1.8, 18, 20.6, DECK, 101.4); fans(-8.4, -2, 21.4, 26.6, DECK, 102.2, 4, 3, 0.6);
  // Steel bracing across the open tops of the screens
  for (const [v0, v1] of [[-32.2, -22.6], [18, 29.7]]) {
    beam("steel", [-10.3, v0], [-1.2, v1], 0.22, 104.55, 104.8); beam("steel", [-1.2, v0], [-10.3, v1], 0.22, 104.86, 105.1); beam("steel", [-10.3, v0 > 0 ? v0 : v1], [-1.2, v0 > 0 ? v0 : v1], 0.3, 104.2, 104.5);
  }

  // ---------- the low parts of the tower ----------
  // North-east: 6.2 m, a lawn roof
  box("panels", -0.95, 15.7, -25.4, -10.4, 0, 5.7); bed(-0.95, 15.75, -25.45, -10.45, 3.9, 0.5, 0.5, 1.9, 5.7, 6.55, "lawn");
  // East: 9.8 m, terraces and planting
  box("panels", 9.8, 21.7, -10.3, 34.9, 0, 9.75);
  for (const [a, b, c, e] of [[9.8, 21.7, -10.3, -9.95], [21.35, 21.7, -9.95, 29.2]]) box("panels", a, b, c, e, 9.75, 10.75);
  flat("deck gray", [[10.1, -9.95], [17, -9.95], [17, -2.9], [10.1, -2.9]], 9.85);
  flat("lawn", [[17.2, -9.95], [21.35, -9.95], [21.35, 20.2], [17.2, 20.2]], 9.95); flat("lawn", [[10.1, 13.9], [17.2, 13.9], [17.2, 18], [10.1, 18]], 9.95);
  flat("path", [[9.9, 18], [17.2, 18], [17.2, 34.6], [9.9, 34.6]], 9.86); flat("path", [[17.2, 20.2], [21.35, 20.2], [21.35, 34.6], [17.2, 34.6]], 9.86);
  for (let i = 0; i < 19; i++) box("path", 18.6, 19.5, -4.6 + i * 1.28, -3.75 + i * 1.28, 9.9, 10.02);
  box("windows", 9.85, 16.8, -2.6, 13.6, 9.8, 14.2); for (let i = 0; i < 4; i++) box("white paint", 16.6, 16.95, -2.7 + i * 5.33, -2.3 + i * 5.33, 9.8, 14.2);
  bed(9.85, 17.1, -2.8, 5.4, 3.6, 0.35, 0.35, 0.35, 14.2, 14.7, "sedum", 0.2); bed(9.85, 17.1, 5.45, 13.8, 3.6, 0.35, 0.35, 0.35, 14.2, 14.7, "sedum", 0.2);
  box("panels", 15.6, 21.75, 29.2, 34.95, 9.7, 14.0); box("roof white", 15.4, 21.95, 29.0, 35.15, 14.0, 14.2);
  box("dark", 13.6, 16.2, 21.6, 24.6, 9.9, 10.65); for (const v of [21, 25.2]) for (const u of [14.2, 15.6]) box("dark", u - 0.3, u + 0.3, v - 0.3, v + 0.3, 9.9, 10.35);
  // South: the strip between the tower and the garage
  box("panels", -10.4, 9.6, 30.05, 35.55, 0, 10.1); box("lawn", -9.6, -3.4, 30.8, 33, 10.1, 10.35); box("deck gray", -9.6, -1, 33.15, 35.4, 10.1, 10.2); box("roof white", 1, 9.7, 34.3, 35.5, 10.1, 10.6);

  // ---------- the garage ----------
  const GU0 = -21.3, GU1 = 27, GV0 = 35.7, GV1 = 72.9;
  // Louvered fronts: white panel bands, gray louvers between, dark slots with a round column in each
  const louvered = (P, d, n, L, slots, top) => {
    bar("garage louver", P, d, n, 0.08, L - 0.08, -0.55, -0.2, 0, 10.6);
    for (const [y0, y1] of [[0, 1], [3.3, 4.55], [6.6, 7.95], [10, top]]) bar("panels", P, d, n, 0, L, -0.6, 0, y0, y1, true);
    for (let i = 0; i < slots; i++) { const s = (i + 0.5) * L / slots;
      for (const [y0, y1] of [[1, 3.3], [4.55, 6.6], [7.95, 10]]) bar("dark", P, d, n, s - 0.75, s + 0.75, -0.4, -0.12, y0, y1);
      const c = [P[0] + d[0] * (s + 0.3) - n[0] * 0.2, P[1] + d[1] * (s + 0.3) - n[1] * 0.2]; for (const [y0, y1] of [[1, 3.3], [4.55, 6.6], [7.95, 10]]) drum("concrete", c[0], c[1], 0.26, y0, y1 - 0.06, 8); }
  };
  louvered([22.6, GV1], [-1, 0], [0, 1], 22.6 - GU0 - 0.05, 5, 12.1);                 // south, on 9th Street Park
  louvered([GU0, GV1 - 0.65], [0, -1], [-1, 0], GV1 - 0.65 - 57.1, 2, 12.1);          // west, the south third
  louvered([GU1, GV0 + 0.1], [0, 1], [1, 0], 58 - GV0 - 0.1, 3, 11.9);                // east, on the tracks (no source shows it)
  box("garage louver", GU0 + 1.2, GU1 - 0.7, GV0, GV0 + 0.3, 0, 10.6);                // north
  // The panel wall on Financial Pl: raised on columns, with the big opening at the pool deck
  const W0 = GV0 - 0.1, W1 = 57;
  box("panels", GU0 - 0.1, GU0 + 3, W0, W1, 3, 11.3); box("panels", GU0 - 0.1, GU0 + 3, W0, W1, 13.75, 14.4);
  box("panels", GU0 - 0.1, GU0 + 0.35, W0, 38, 11.3, 13.75); box("panels", GU0 - 0.1, GU0 + 0.35, 52.6, W1, 11.3, 13.75);
  for (const v of [36.2, 43.2, 50.2, 56.4]) drum("concrete", GU0 + 2.5, v, 0.28, 11.3, 13.8, 8);
  bar("rail glass", [GU0 + 0.1, 38], [0, 1], [-1, 0], 0, 14.6, 0, 0.05, 11.32, 12.3);
  box("dark", GU0 + 2, GU0 + 3, W0 + 0.4, W1, 0, 3); for (let v = 36.4; v < 57; v += 5) drum("concrete", GU0 + 0.6, v, 0.35, 0, 3, 10);
  // The decks: the pool terrace, then the garden 0.8 m higher
  flat("path", [[GU0 + 3, GV0], [GU1 - 0.5, GV0], [GU1 - 0.5, 56.4], [GU0 + 3, 56.4]], 10.15);
  flat("deck gray", [[GU0 + 0.5, 56.4], [GU1 - 0.3, 56.4], [GU1 - 0.3, GV1 - 0.5], [GU0 + 0.5, GV1 - 0.5]], 10.95);
  box("panels", GU0 + 0.5, GU1 - 0.5, 56.4, 58, 10.1, 11.3);
  // The pool with its pale surround and underwater steps' edge
  box("roof white", -15.4, 1.2, 41.2, 49.5, 10.15, 10.3); box("water", -14.6, 0.4, 42, 48.7, 10.2, 10.36);
  for (let i = 0; i < 9; i++) { box("white paint", -14.2 + i * 1.6, -13.5 + i * 1.6, 38.6, 40.5, 10.2, 10.5); }           // loungers
  for (let i = 0; i < 5; i++) { box("white paint", 2.2, 4, 41.6 + i * 1.5, 42.3 + i * 1.5, 10.2, 10.5); }
  // Cabanas: white roofs on posts, the eastern two slatted
  for (const [a, b, open] of [[-11.6, -9, 0], [-8.6, -6, 0], [-5.2, 2.4, 0], [3.2, 5.8, 1], [6.2, 8.8, 1]]) {
    for (const u of [a + 0.1, b - 0.1]) for (const v of [50, 53.6]) box("dark", u - 0.08, u + 0.08, v - 0.08, v + 0.08, 10.15, 12.8);
    if (!open) box("roof white", a, b, 49.8, 53.8, 12.8, 13); else for (const u of [a + 0.1, b - 0.1]) box("dark", u - 0.05, u + 0.05, 49.85, 53.75, 12.6, 12.86);
    if (open) for (let v = 49.9; v < 53.8; v += 0.55) box("dark", a, b, v, v + 0.16, 12.8, 13);
  }
  box("shrubs", -15, 22.6, 55, 56.2, 10.15, 11.05);
  // North-east garden: planting crossed by a pale diagonal walk, with a sitting area round a fire table
  flat("lawn", [[10.4, 36.4], [26, 36.4], [26, 54.2], [10.4, 54.2]], 10.3);
  beam("path", [12.7, 36.6], [24.6, 54], 1.7, 10.3, 10.46); beam("path", [19, 45.4], [25.6, 50.2], 0.7, 10.3, 10.4); beam("path", [10.6, 52.6], [18.8, 45.6], 0.5, 10.3, 10.4);
  const deck = [[11.2, 41], [14.6, 41], [16.4, 43], [15.2, 45.4], [11.2, 45.4]]; flat("deck gray", deck, 10.55); deck.forEach((p, i) => { const q = deck[(i + 1) % 5], L = Math.hypot(q[0] - p[0], q[1] - p[1]); wall("deck gray", p, q, 10.3, 10.55, [(q[1] - p[1]) / L, -(q[0] - p[0]) / L]); });
  box("path", 12.4, 14.4, 42.4, 43.8, 10.55, 11); box("dark", 12.9, 13.9, 42.8, 43.4, 11, 11.06);
  for (const [u, v, r] of [[18.4, 38.2, 0.8], [21, 38.6, 1], [23.6, 39.6, 0.8], [24.8, 43, 0.9], [22, 42, 0.7], [17.4, 49.8, 1], [19, 51.8, 1], [16, 52.4, 0.8], [13, 38.8, 0.6], [24.9, 46.6, 0.6]]) { drum("shrubs", u, v, r, 10.3, 10.95, 9); drum("shrubs", u, v, r * 0.65, 10.9, 11.3, 9); }
  // South garden: lawns, gray walks, the pale diagonal walk
  const lawn = (ring) => flat("lawn", ring, 11.1);
  lawn([[-19, 59.2], [-14.6, 59.2], [-19, 65.6]]); lawn([[-12.6, 58.9], [6.2, 58.9], [2.6, 63.6], [-9.4, 63.6]]); lawn([[-17.6, 65], [1.4, 65], [-4, 71.2], [-19, 71.2], [-19, 67]]);
  lawn([[9, 59.6], [21.6, 59.6], [21.6, 68.6], [0.6, 68.6]]);
  beam("path", [7.2, 58.1], [-5.2, 71.6], 1.8, 10.95, 11.2); for (let i = 0; i < 6; i++) box("path", 2.4 + i * 0.8, 3.1 + i * 0.8, 64.2 + i * 0.7, 64.8 + i * 0.7, 11.05, 11.18);
  box("white paint", 10, 13, 58.6, 59.4, 11, 11.45);
  // The south-east stair block and its slatted canopy
  box("panels", 22.7, 29.3, 66, GV1 + 0.1, 0, 14.4); box("roof white", 22.55, 29.45, 65.85, GV1 + 0.25, 14.4, 14.6);
  box("panels", GU1 - 0.6, 29.25, 58.1, 66, 0, 11); box("dark", 22.8, 26.3, 65.8, 66.1, 11, 13.4);
  for (let i = 0; i < 9; i++) { const v = 59 + i * 0.8; box("steel", 28.4 - i * 0.7, 29.2, v, v + 0.2, 13.9, 14.1); } beam("steel", [28.3, 58.9], [22.7, 65.6], 0.25, 13.62, 13.95); box("steel", 28.9, 29.1, 58.9, 66, 13.6, 13.94); box("steel", 28.85, 29.1, 58.9, 59.15, 11, 13.6);

  // ---------- one mesh a material ----------
  for (const name of Object.keys(data)) {
    const d = data[name]; if (!d.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(d.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(d.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(d.t, 2));
    const mesh = new THREE.Mesh(g, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  return group;
}
