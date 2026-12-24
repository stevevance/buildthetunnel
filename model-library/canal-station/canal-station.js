// Canal Station, 801 S Canal St, Chicago: a six-story, block-long office building between Canal St and the rail yards, south of
// Polk St. It was The Northern Trust Company's operations center for about three decades; The 601W Companies had it reclad in
// orange and gray-green paint, with bigger windows and a new entrance, in 2021-24 (Solomon Cordwell Buenz, architect of that work).
// For Chicago Cityscape's Development Map. First version, December 24, 2026: about 26,800 triangles, 21 materials.
//
// What it draws:
//   - The block, 68.6 x 156.6 m, 29.5 m to the parapet, on a 9 m bay; the 54 m wide, 4.6 m deep recess on Canal St; the three-level
//     cut in the east side with its terraces, curved balcony and buttress wall.
//   - The facades: orange piers with grooves, ribbed and plain orange bands, gray-green bands, four-light windows, steel lanterns, a
//     white coping that steps down at each pier.
//   - The entrance: a two-bay, 16 m metal portal with a glass lobby wall behind it, and the two steel cylinders in the forecourt.
//   - The roof: the central penthouse, the three-fan cooling tower, seven air handlers, a chiller, the screen wall, pipes, hatches,
//     drains and the brown stains round them.
//   - The site: the forecourt, sidewalks and aprons on Canal and Polk; the two-bay loading apron and the plant yard on the south.
//
// Where the numbers come from (sources: canal-station.md):
//   - Measured, Cook County's 2025 orthophoto (about 0.1 m a pixel, +-0.5 m) with OpenStreetMap way 152449871: the plan, the recess, the
//     terraces, every roof unit, the forecourt, aprons and dock. The bay (9.0 m) is the spacing of the piers' caps.
//   - Scaled, about +-1 m: every facade height, from the designer's straight-on rendering, using the measured bay as the scale.
//     The 2022 LiDAR server timed out, so NO height is a LiDAR height.
//   - Scaled, about +-0.5 m: the roof units' heights, from their shadows in the 2022 orthophoto, with the parapet as the yardstick.
//   - The designer's renderings (2023): colors, bands, piers, window lights, lanterns, the portal, the cylinders, the terraces' levels.
// Assumed: the north and east walls' windows (drawn as on the sides that are shown); the penthouse's and units' sides; the screen
//   wall's color; terrace furniture and planters; the lobby seen through the glass; grime.
// Left out: signs; the corner terraces cut into floors 3-6 (permit 101032111, December 2023: the 2025 roof is still whole at both
//   corners); the orange plastic barrier along the Canal St sidewalk in 2024 and 2025 (temporary); trees in the renderings that the
//   2025 orthophoto doesn't show; parked trucks. The yards on the east and south lie 6 m below Canal St; the map's ground is flat,
//   so the lowest level there isn't drawn, and the dock stands at y = 0.
//
//   import { buildCanalStation } from "./canal-station.js";
//   scene.add(buildCanalStation({ THREE, origin: [lon, lat] }));
//
// Coordinates are local meters, x east, z south, y up, from the origin ([lon, lat]; by default the building's center).
export const CANAL_STATION_CENTRE = [-87.638702, 41.871225];
const C0 = CANAL_STATION_CENTRE, KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
// everything the model draws, sidewalks and dock included: [west, south, east, north]
export const CANAL_STATION_BBOX = [C0[0] - 43.5 / kx(C0[1]), C0[1] - 91.3 / KY, C0[0] + 37.2 / kx(C0[1]), C0[1] + 84.3 / KY].map((v) => +v.toFixed(6));

// OpenStreetMap way 152449871, the building this replaces
const OSM_RING = [[-87.6391414, 41.8719199], [-87.6383083, 41.8719371], [-87.6382649, 41.8705272], [-87.6390942, 41.8705154], [-87.6391094, 41.8709732],
  [-87.6390525, 41.8709742], [-87.6390687, 41.8714602], [-87.6391262, 41.8714592], [-87.6391414, 41.8719199]];
export function canalStationBuildingFootprints(origin = C0) {
  return [OSM_RING.flatMap(([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KY])];
}
export const canalStationSite = canalStationBuildingFootprints;

// ---- plan, in the building's own frame: u across (east), v along (south), turned 1.5 degrees from the compass ----
const TURN = 1.5 * Math.PI / 180;
const W = -34.3, E = 34.3, N = -78.2, S = 78.4, RW = -29.7, RN = -26.9, RS = 27.1, TE = 27.2, TN = -35.9, TS = 36.1;   // recess, terraces
// ---- heights above Canal St ----
const WIN = [[0.3, 2.65], [5.0, 7.35], [9.8, 12.1], [14.6, 16.85], [19.4, 21.6], [24.5, 26.7]];
const GREEN = [[2.65, 3.7], [7.35, 8.55], [12.1, 13.4], [16.85, 18.1], [21.6, 22.9], [26.7, 28.0]];
const ORANGE = [[3.7, 5.0], [8.55, 9.8], [13.4, 14.6], [18.1, 19.4], [22.9, 24.5], [28.0, 29.5]];
const TOP = 29.5, DECK = 28.7, PIER_TOP = 29.2, LOW = 4.3, HIGH = 9.1, PORTAL = 16.0;
const PW = 0.49, PD = 0.35, REVEAL = -0.3;                       // piers: half width and projection; the windows' depth

export function buildCanalStation({ THREE, origin = C0 }) {
  const g = new THREE.Group(); g.name = "canal-station";
  g.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  let seed = 23;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const canvas = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); return cv; };
  const tex = (cv) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  // fine speckle and faint drips, so that no painted concrete panel is one flat color
  const grime = (c, w, h, n, a) => { for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.6 ? "rgba(40,30,20," + a * rnd() + ")" : "rgba(255,240,220," + a * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 7); } };
  // a gray-green band, one bay wide (8 m): paired vertical joints and two horizontal ones
  const greenTex = tex(canvas(512, 80, (c, w, h) => {
    c.fillStyle = "#8b8771"; c.fillRect(0, 0, w, h); grime(c, w, h, 500, 0.12); c.fillStyle = "#3d3b32";
    for (const m of [2.1, 2.75, 5.25, 5.9]) c.fillRect(m / 8 * w, 0, 2, h);
    c.fillRect(0, h * 0.62, w, 2); c.fillRect(0, h * 0.86, w, 2);
  }));
  // the ribbed orange band: five courses of ribs, and joints
  const ribTex = tex(canvas(512, 80, (c, w, h) => {
    c.fillStyle = "#d86f35"; c.fillRect(0, 0, w, h); grime(c, w, h, 400, 0.1);
    for (let i = 0; i < 6; i++) { c.fillStyle = "#7d3114"; c.fillRect(0, 7 + i * 13, w, 4); c.fillStyle = "#e98a50"; c.fillRect(0, 12 + i * 13, w, 2); }
    c.fillStyle = "#7d3114"; for (const m of [2.1, 5.9]) c.fillRect(m / 8 * w, 0, 2, h);
  }));
  // the plain orange band and parapet, with stepped joints
  const plainTex = tex(canvas(512, 96, (c, w, h) => {
    c.fillStyle = "#dc7238"; c.fillRect(0, 0, w, h); grime(c, w, h, 600, 0.1); c.fillStyle = "#7d3114";
    for (const m of [2.1, 5.3]) { c.fillRect(m / 8 * w, 0, 2, h * 0.3); c.fillRect(m / 8 * w, h * 0.3, 0.6 / 8 * w, 2); c.fillRect((m + 0.6) / 8 * w, h * 0.3, 2, h * 0.7); }
  }));
  // a pier's face, 1 m x 4.9 m: two grooves and short cross joints
  const pierTex = tex(canvas(64, 320, (c, w, h) => {
    c.fillStyle = "#d66c33"; c.fillRect(0, 0, w, h); grime(c, w, h, 260, 0.1); c.fillStyle = "#8a3817"; c.fillRect(24, 0, 3, h); c.fillRect(38, 0, 3, h);
    for (let i = 0; i < 4; i++) c.fillRect(18, 20 + i * 80, 30, 2);
  }));
  const glassTex = tex(canvas(256, 64, (c, w, h) => {
    const l = c.createLinearGradient(0, 0, 0, h); l.addColorStop(0, "#38536a"); l.addColorStop(0.5, "#5b7d95"); l.addColorStop(1, "#42596a"); c.fillStyle = l; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) { c.strokeStyle = "rgba(225,235,240,0.28)"; const x = rnd() * w, y = 3 + rnd() * 14; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 7, y + 9); c.stroke(); }
    for (let i = 0; i < 5; i++) { c.fillStyle = "rgba(20,30,38," + 0.25 * rnd() + ")"; c.fillRect(rnd() * w, 0, 14 + rnd() * 40, h); }
  }));
  // the lobby through its glass wall, 16.3 x 15.4 m: balconies, a blank screen, the metal band over the doors
  const lobbyTex = tex(canvas(512, 512, (c, w, h) => {
    const m = w / 16.3, y = (v) => h - v * h / 15.4;
    const l = c.createLinearGradient(0, 0, 0, h); l.addColorStop(0, "#949c9a"); l.addColorStop(1, "#c4c3ba"); c.fillStyle = l; c.fillRect(0, 0, w, h);
    for (const f of [14.4, 9.6]) { c.fillStyle = "#c9c4b8"; c.fillRect(0, y(f), w, 0.9 * m); c.fillStyle = "#5e6667"; c.fillRect(0, y(f - 0.9), w, 1.3 * m); for (let i = 0; i < 9; i++) { c.fillStyle = "#f3ecd8"; c.fillRect((1 + i * 1.75) * m, y(f - 1), 10, 3); } }
    c.fillStyle = "#cfd8de"; c.fillRect(6.2 * m, y(12.6), 4.0 * m, 7.6 * m);
    c.fillStyle = "#a7a9a8"; c.fillRect(0, y(4.8), w, 1.9 * m); c.fillStyle = "#4b5355"; c.fillRect(0, y(2.9), w, 2.9 * m);
    c.fillStyle = "#8f9696"; for (const d of [4.4, 6.6, 9.2, 11.4]) c.fillRect(d * m, y(2.6), 3, 2.6 * m);
    c.fillStyle = "#e6e2d6"; c.fillRect(7.4 * m, y(2.4), 1.6 * m, 1.1 * m);
    c.fillStyle = "#3f474a"; for (let i = 0; i <= 10; i++) c.fillRect(i * w / 10 - 1.5, 0, 3, y(4.8)); for (const v of [12, 8.4]) c.fillRect(0, y(v), w, 3); c.fillRect(w / 2 - 4, 0, 8, y(4.8));
  }));
  // the roof, white membrane with gray walkway pads, drains and brown stains, over the whole block
  const RU = E - W, RV = S - N;
  const uvOf = (x, z) => { const p = x + 0.5, q = z - 0.2; return [p * Math.cos(TURN) - q * Math.sin(TURN), p * Math.sin(TURN) + q * Math.cos(TURN)]; };   // from the orthophoto's meters
  const roofTex = tex(canvas(1024, 1024, (c, w, h) => {
    const X = (u) => (u - W) / RU * w, Y = (v) => (v - N) / RV * h, sx = w / RU, sy = h / RV;
    c.fillStyle = "#dedbd3"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 1800; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(120,105,85," + 0.05 * rnd() + ")" : "rgba(255,255,255," + 0.22 * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 8 + rnd() * 90, 2 + rnd() * 14); }
    c.fillStyle = "rgba(125,118,106,0.16)"; for (let v = N; v < S; v += 3.05) c.fillRect(0, Y(v), w, 1); for (let u = W; u < E; u += 15.2) c.fillRect(X(u), 0, 1, h);
    const pad = (x0, z0, x1, z1) => { const [a, b] = uvOf(x0, z0), [d, e] = uvOf(x1, z1); c.fillStyle = "rgba(130,124,114,0.42)"; c.fillRect(X(a), Y(b), (d - a) * sx, (e - b) * sy); };
    pad(0.5, -57, 1.7, -36); pad(-24.5, -56.8, 22, -55.9); pad(8.5, 38, 9.7, 78); pad(-22, 62.7, 26, 63.5); pad(-26, -68, -8, -67.2); pad(5, -68, 22, -67.2); pad(-22, 54.2, -4, 55); pad(9, 54.2, 25, 55);
    // the water's brown streaks: a drain, then two thin fans of dirt
    const stain = (x, z, r, a, s) => { const [u, v] = uvOf(x, z);
      for (let i = 0; i < 90; i++) { const side = i % 2 ? 1 : -1, t = 0.06 + 0.94 * rnd(), wide = 0.13 * r * t, q = s * r * t * 0.1 + (rnd() - 0.5) * wide * 1.6; c.fillStyle = "rgba(" + (88 + 34 * rnd()) + "," + (70 + 24 * rnd()) + ",50," + a * 0.42 * (1.1 - t) * rnd() + ")";
        c.beginPath(); c.ellipse(X(u + side * t * r), Y(v + q), (0.4 + rnd() * 1.3) * sx, (0.12 + 0.28 * rnd()) * sy, 0, 0, 7); c.fill(); }
      c.fillStyle = "#3a3733"; c.beginPath(); c.ellipse(X(u), Y(v), 0.22 * sx, 0.22 * sy, 0, 0, 7); c.fill(); };
    for (const [x, z, r, a, s] of [[-1, -62, 7, 0.75, 1], [-26, -61.5, 6, 0.6, 1], [24, -61, 6, 0.45, -1], [-3, -35.6, 7, 0.7, -1], [14, -35.2, 7, 0.6, 1], [-27, -31, 6, 0.6, 1], [-25, -7, 5, 0.65, 1], [-25, 10, 5, 0.75, -1],
      [-25, 13, 5, 0.45, 1], [24, 9, 4, 0.5, 1], [-22, 37, 6, 0.55, 1], [27, 36, 5, 0.55, -1], [12, 37, 6, 0.4, 1], [-22, 66.5, 8, 0.7, 1], [-5, 67, 9, 0.75, 1], [22, 66.5, 9, 0.45, 1], [-14, 42, 6, 0.35, 1]]) stain(x, z, r, a, s);
  }));
  // pavers of the east terraces, 9 x 7.1 m: pale squares and a pink-brown border
  const paverTex = tex(canvas(256, 208, (c, w, h) => {
    c.fillStyle = "#a28378"; c.fillRect(0, 0, w, h); c.fillStyle = "#b3a893"; c.fillRect(26, 14, w - 52, h - 28);
    for (let i = 0; i < 260; i++) { c.fillStyle = "rgba(255,248,230," + 0.12 * rnd() + ")"; c.fillRect(Math.floor(rnd() * 15) * 17, Math.floor(rnd() * 12) * 17, 17, 17); }
    c.fillStyle = "rgba(80,68,58,0.35)"; for (let i = 0; i < w; i += 17) c.fillRect(i, 0, 1, h); for (let i = 0; i < h; i += 17) c.fillRect(0, i, w, 1);
  }));
  const walkTex = tex(canvas(128, 128, (c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); grime(c, w, h, 500, 0.16); c.fillStyle = "rgba(70,64,56,0.4)"; c.fillRect(0, 0, w, 2); c.fillRect(0, 0, 2, h); }));   // 1.6 m flags
  const ribbedMetal = tex(canvas(64, 64, (c, w, h) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(60,62,64,0.35)"; for (let i = 0; i < 4; i++) c.fillRect(i * 16, 0, 3, h); }));

  // ======== materials: one mesh each, tinted by vertex colors ========
  const M = {}, mat = (name, color, map, rough = 0.85, metal = 0, side) => { M[name] = { m: new THREE.MeshStandardMaterial({ color, map: map || null, roughness: rough, metalness: metal, vertexColors: true, ...(side ? { side } : {}) }), p: [], n: [], t: [], c: [] }; };
  mat("green", "#ffffff", greenTex); mat("rib", "#ffffff", ribTex); mat("plain", "#ffffff", plainTex); mat("pier", "#ffffff", pierTex);
  mat("glass", "#ffffff", glassTex, 0.55, 0.1); mat("lobby", "#ffffff", lobbyTex, 0.6); mat("frame", "#6d6f6c", null, 0.6, 0.15); mat("steel", "#b9bbba", null, 0.55, 0.2);
  mat("coping", "#e6e4de"); mat("roof", "#ffffff", roofTex, 0.95); mat("white", "#e4e2dc"); mat("panel", "#c3c4c0", ribbedMetal, 0.75, 0.1); mat("dark", "#3b3d3e"); mat("rust", "#8a5a3c");
  mat("paver", "#ffffff", paverTex, 0.95); mat("walk", "#ffffff", walkTex, 0.95); mat("asphalt", "#55575a", walkTex, 0.98); mat("fan", "#24282a", null, 0.7); mat("rail", "#a9bcc4", null, 0.55, 0.1, THREE.DoubleSide);
  mat("leaf", "#5d7340", null, 0.95); mat("wood", "#a98a66");

  // ======== geometry helpers, in the building's frame ========
  const quad = (name, a, b, c, d, uv = [0, 0, 1, 1], tint = 1) => {          // corners counterclockwise from outside; uv = [s0, t0, s1, t1]
    const B = M[name], e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], L = Math.hypot(...n) || 1, k = Array.isArray(tint) ? tint : [tint, tint, tint];
    const T = [[uv[0], uv[1]], [uv[2], uv[1]], [uv[2], uv[3]], [uv[0], uv[3]]], P = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) { B.p.push(...P[i]); B.n.push(n[0] / L, n[1] / L, n[2] / L); B.t.push(...T[i]); B.c.push(...k); }
  };
  // a facade: starts at (u, v), runs along r; a = along, y = up, d = outward
  const face = (u, v, ru, rv) => (a, y, d) => [u + ru * a - rv * d, y, v + rv * a + ru * d];
  // a box on a facade; "which" picks sides: f front, t top, b bottom, l left, r right, k back
  const fbox = (F, name, a0, a1, y0, y1, d0, d1, which = "ftblr", uv, tint = 1) => {
    const s = uv || [0, 0, 1, 1], q = (...p) => quad(name, ...p, tint), thin = [s[0], s[1], s[0] + 0.05, s[3]];
    if (which.includes("f")) quad(name, F(a0, y0, d1), F(a1, y0, d1), F(a1, y1, d1), F(a0, y1, d1), s, tint);
    if (which.includes("t")) quad(name, F(a0, y1, d1), F(a1, y1, d1), F(a1, y1, d0), F(a0, y1, d0), [s[0], 0.02, s[2], 0.1], tint);
    if (which.includes("b")) quad(name, F(a0, y0, d0), F(a1, y0, d0), F(a1, y0, d1), F(a0, y0, d1), [s[0], 0.02, s[2], 0.1], tint);
    if (which.includes("l")) quad(name, F(a0, y0, d0), F(a0, y0, d1), F(a0, y1, d1), F(a0, y1, d0), thin, tint);
    if (which.includes("r")) quad(name, F(a1, y0, d1), F(a1, y0, d0), F(a1, y1, d0), F(a1, y1, d1), thin, tint);
    if (which.includes("k")) quad(name, F(a1, y0, d0), F(a0, y0, d0), F(a0, y1, d0), F(a1, y1, d0), s, tint);
  };
  const plan = face(0, 0, 1, 0);                                              // for free-standing things: a = u, d = v
  const box = (name, u0, u1, v0, v1, y0, y1, tint = 1, scale = 0, which = "ftlrk") => {
    if (!scale) return fbox(plan, name, u0, u1, y0, y1, v0, v1, which, null, tint);
    fbox(plan, name, u0, u1, y0, y1, v0, v1, which.replace("t", "").replace("l", "").replace("r", ""), [0, 0, (u1 - u0) / scale, (y1 - y0) / scale], tint);
    const D = plan; quad(name, D(u0, y1, v1), D(u1, y1, v1), D(u1, y1, v0), D(u0, y1, v0), [u0 / scale, -v1 / scale, u1 / scale, -v0 / scale], tint);
    quad(name, D(u0, y0, v0), D(u0, y0, v1), D(u0, y1, v1), D(u0, y1, v0), [0, 0, (v1 - v0) / scale, (y1 - y0) / scale], tint);
    quad(name, D(u1, y0, v1), D(u1, y0, v0), D(u1, y1, v0), D(u1, y1, v1), [0, 0, (v1 - v0) / scale, (y1 - y0) / scale], tint);
  };
  const ring = (name, cu, cv, r, y0, y1, k = 20, cap = true, tint = 1) => {   // an upright cylinder
    for (let i = 0; i < k; i++) { const a = i / k * 2 * Math.PI, b = (i + 1) / k * 2 * Math.PI, p = (t, y) => [cu + r * Math.cos(t), y, cv - r * Math.sin(t)];
      const s = 0.94 + 0.08 * Math.sin(a * 3); quad(name, p(a, y0), p(b, y0), p(b, y1), p(a, y1), [i / k, 0, (i + 1) / k, 1], tint * s); if (cap) quad(name, [cu, y1, cv], p(a, y1), p(b, y1), [cu, y1, cv], undefined, tint); }
  };

  // ======== the facades ========
  // one bay between two piers (centers a0, a1), floors from..to. style: how many upper bands are plain rather than ribbed
  const bay = (F, a0, a1, from, to, plainFrom, parapet, y0 = 0) => {
    const l = a0 + PW, r = a1 - PW, mid = (l + r) / 2, half = Math.min(3.7, (r - l) / 2 - 0.35), k = 0.95 + 0.08 * rnd(), across = [0.5 - (r - l) / 16, 0, 0.5 + (r - l) / 16, 1];
    for (let f = from; f <= to; f++) {
      const [w0, w1] = WIN[f], sill = f === from ? Math.max(y0, f ? ORANGE[f - 1][1] - 0.02 : 0) : w0;
      if (sill < w0 - 0.03) fbox(F, "dark", l, r, sill, w0, REVEAL, 0.05, "ft");
      const s = rnd(), t = 0.95 + 0.5 * rnd();
      quad("glass", F(mid - half, w0, REVEAL), F(mid + half, w0, REVEAL), F(mid + half, w1, REVEAL), F(mid - half, w1, REVEAL), [s, 0, s + half / 3.7, 1], [t, t, t * 1.02]);
      for (const [p, q, side] of [[l, mid - half, "r"], [mid + half, r, "l"]]) fbox(F, "green", p, q, w0, w1, REVEAL, 0.05, "f" + side, [0.02, 0.1, 0.07, 0.5], k * 0.9);
      const lights = half > 3 ? (f < 3 ? [-1.88, 0, 1.88] : [-1.88, 1.88]) : half > 1.7 ? [0] : [];
      for (const m of [-half + 0.05, ...lights, half - 0.05]) fbox(F, "frame", mid + m - 0.05, mid + m + 0.05, w0, w1, REVEAL, REVEAL + 0.12, "flr");
      fbox(F, "frame", mid - half, mid + half, w1 - 0.09, w1, REVEAL, REVEAL + 0.1, "fb"); fbox(F, "frame", mid - half, mid + half, w0, w0 + 0.09, REVEAL, REVEAL + 0.1, "ft");
      fbox(F, "green", l, r, ...GREEN[f], REVEAL, 0.05, "fb", across, k);
      const last = f === 5, [o0, o1] = ORANGE[f];
      if (!last) fbox(F, f >= plainFrom ? "plain" : "rib", l, r, o0, o1, REVEAL, 0.14, "ftb", across, k);
      else if (parapet) { fbox(F, "plain", l, r, o0, o1, -0.4, 0.14, "fb", across, k); fbox(F, "white", l, r, DECK, o1, -0.4, 0, "k"); fbox(F, "coping", l, r, TOP, TOP + 0.1, -0.46, 0.2, "ftbklr"); }
    }
  };
  const pier = (F, a, y0, y1 = PIER_TOP, half = "both", light = false) => {
    const l = half === "right" ? a : a - PW, r = half === "left" ? a : a + PW;
    fbox(F, "pier", l, r, y0, y1, -0.4, PD, "flrk", [half === "right" ? 0.5 : 0, y0 / 4.9, half === "left" ? 0.5 : 1, y1 / 4.9], 0.95 + 0.07 * rnd());
    if (y1 === PIER_TOP) { fbox(F, "coping", l - 0.04, r + 0.04, y1, y1 + 0.1, -0.46, PD + 0.06, "ftblrk"); fbox(F, "steel", a - 0.03, a + 0.03, y1 + 0.1, y1 + 1.2, -0.2, -0.14, "flrk"); }
    if (y0 === 0) fbox(F, "dark", l - 0.02, r + 0.02, 0, 0.7, 0, PD + 0.06, "ftlr");
    if (light) {                                                             // the tapered steel lantern, wider at the top
      const w0 = 0.2, w1 = 0.36, p = (s, y, d) => F(a + s, y, d), D0 = PD + 0.05, D1 = PD + 0.34;
      quad("steel", p(-w0, 5.0, D0 + 0.1), p(w0, 5.0, D0 + 0.1), p(w1, 6.45, D1), p(-w1, 6.45, D1)); quad("steel", p(-w1, 6.45, D1), p(w1, 6.45, D1), p(w1, 6.45, D0 - 0.1), p(-w1, 6.45, D0 - 0.1));
      quad("steel", p(-w0, 5.0, D0 - 0.1), p(-w0, 5.0, D0 + 0.1), p(-w1, 6.45, D1), p(-w1, 6.45, D0 - 0.1)); quad("steel", p(w0, 5.0, D0 + 0.1), p(w0, 5.0, D0 - 0.1), p(w1, 6.45, D0 - 0.1), p(w1, 6.45, D1));
      quad("white", p(-w0 * 0.6, 5.2, D0 + 0.19), p(w0 * 0.6, 5.2, D0 + 0.19), p(w1 * 0.6, 6.25, D1 + 0.01), p(-w1 * 0.6, 6.25, D1 + 0.01));
    }
  };
  // a square post at an outside corner, drawn once for both of its walls
  const post = (u, v, su, sv, y0 = 0) => {
    const u0 = Math.min(u - su * PW, u + su * PD), v0 = Math.min(v - sv * PW, v + sv * PD), w = PW + PD;
    fbox(plan, "pier", u0, u0 + w, y0, PIER_TOP, v0, v0 + w, "flrk", [0, y0 / 4.9, 1, PIER_TOP / 4.9]); fbox(plan, "coping", u0 - 0.05, u0 + w + 0.05, PIER_TOP, PIER_TOP + 0.1, v0 - 0.05, v0 + w + 0.05, "ftblrk");
    if (!y0) fbox(plan, "dark", u0 - 0.05, u0 + w + 0.05, 0, 0.7, v0 - 0.05, v0 + w + 0.05, "ftlrk");
  };
  // a whole wall: pier centers, which of its ends are outside corners (their posts are drawn apart)
  const wall = (F, at, { plainFrom = 9, ends = "", lights = false, floors = () => [0, 5, 0], skip = () => false } = {}) => {
    at.forEach((a, i) => {
      const first = i === 0, last = i === at.length - 1, y0 = Math.min(floors(Math.max(0, i - 1))[2], floors(Math.min(at.length - 2, i))[2]);
      if ((first && ends.includes("a")) || (last && ends.includes("b"))) return;
      pier(F, a, skip(i) ? PORTAL : y0, PIER_TOP, first ? "right" : last ? "left" : "both", lights && !first && !last && !skip(i));
    });
    for (let i = 0; i < at.length - 1; i++) {
      const outA = i === 0 && ends.includes("a"), outB = i === at.length - 2 && ends.includes("b"), [f0, f1, y0] = floors(i);
      bay(F, at[i], at[i + 1], f0, f1, plainFrom, true, y0);
    }
  };
  const every = (n, start = 0, step = 9) => Array.from({ length: n }, (_, i) => start + i * step);
  const NS = 8.9;                                                             // the bay on the north and south walls
  wall(face(W, N, 0, 1), [0, ...every(6, 6.3)], { ends: "ab", lights: true });                                     // Canal St, north wing
  wall(face(W, RN, 1, 0), [0, RW - W], { ends: "a" }); wall(face(RW, RS, -1, 0), [0, RW - W], { ends: "b" });       // the recess's sides
  wall(face(W, RS, 0, 1), [...every(6), 51.3], { ends: "ab", lights: true, plainFrom: 2 });                        // Canal St, south wing
  wall(face(W, S, 1, 0), [0, ...every(8, 6.3, NS)], { ends: "ab", lights: true, plainFrom: 2 });                    // south
  wall(face(E, N, -1, 0), [...every(8, 0, NS), 68.6], { ends: "ab", lights: true });                              // Polk St
  wall(face(E, S, 0, -1), [0, ...every(5, 6.3)], { ends: "ab" }); wall(face(E, TN, 0, -1), [...every(5), 42.3], { ends: "ab" });   // the yards
  for (const [u, v, su, sv] of [[W, N, -1, -1], [W, S, -1, 1], [E, S, 1, 1], [E, N, 1, -1], [W, RN, -1, 1], [W, RS, -1, -1], [E, TN, 1, 1], [E, TS, 1, -1]]) post(u, v, su, sv);

  // the recess on Canal St, with the entrance in its two middle bays
  const R = face(RW, RN, 0, 1), at = every(7);
  at.forEach((a, i) => pier(R, a, i === 3 ? PORTAL + 0.1 : 0, PIER_TOP, i === 0 ? "right" : i === 6 ? "left" : "both", i > 0 && i < 6 && i !== 3));
  for (let i = 0; i < 6; i++) {
    const middle = i === 2 || i === 3; bay(R, at[i], at[i + 1], middle ? 4 : 0, 5, 9, true, middle ? 19.4 : 0);
    if (middle) { fbox(R, "green", at[i] + PW, at[i + 1] - PW, PORTAL, 18.1, REVEAL, 0.05, "fb", [0, 0, 1, 1]); fbox(R, "rib", at[i] + PW, at[i + 1] - PW, 18.1, 19.4, REVEAL, 0.14, "ftb", [0, 0, 1, 1]); }
  }
  const P0 = 18.52, P1 = 35.48, T = 0.35, PF = 0.6, PB = -3.6;                // the portal's sides, frame, front and glass line
  fbox(R, "steel", P0, P0 + T, 0, PORTAL, PB, PF, "flr"); fbox(R, "steel", P1 - T, P1, 0, PORTAL, PB, PF, "flr"); fbox(R, "steel", P0, P1, PORTAL - T, PORTAL, PB, PF + 0.04, "ftblr");
  for (let i = 1; i < 6; i++) { const y = i * 2.6; for (const a of [P0 + T + 0.015, P1 - T - 0.015]) { const s = a < 27 ? 1 : -1; quad("frame", ...(s > 0 ? [R(a, y, PF - 0.1), R(a, y, PB), R(a, y + 0.05, PB), R(a, y + 0.05, PF - 0.1)] : [R(a, y, PB), R(a, y, PF - 0.1), R(a, y + 0.05, PF - 0.1), R(a, y + 0.05, PB)])); } }
  quad("lobby", R(P0 + T, 0.2, PB + 0.05), R(P1 - T, 0.2, PB + 0.05), R(P1 - T, PORTAL - T, PB + 0.05), R(P0 + T, PORTAL - T, PB + 0.05));
  fbox(R, "steel", P0 + T, P1 - T, 3.1, 4.9, PB, PB + 0.7, "ftb");
  for (let i = 1; i < 10; i++) fbox(R, "frame", P0 + T + i * 1.626 - 0.05, P0 + T + i * 1.626 + 0.05, 4.9, PORTAL - T, PB, PB + 0.25, "flr");
  for (const a of [23.2, 27, 30.8]) fbox(R, "frame", a - 1.2, a + 1.2, 0.2, 3.0, PB, PB + 0.55, "ftlr", null, 0.75);     // the doors' vestibules
  for (const v of [-21.9, 24.4]) { ring("steel", -32.9, v, 1.25, 0.2, 4.9, 28); ring("frame", -32.9, v, 1.29, 0.2, 0.45, 28); }

  // ======== the east side's terraces ========
  const Q = face(E, TS, 0, -1), Z = face(TE, TS, 0, -1);                       // the outer wall and the set-back wall, both from the south
  const eight = every(9);
  eight.forEach((a, i) => {
    if (i > 0 && i < 8) { fbox(Q, "pier", a - PW, a + PW, 0, 10.1, -1.0, PD, "flrk", [0, 0, 1, 2.05]); fbox(Q, "coping", a - PW - 0.06, a + PW + 0.06, 10.1, 10.25, -1.06, PD + 0.06, "ftblrk"); fbox(Q, "dark", a - PW - 0.02, a + PW + 0.02, 0, 0.7, 0, PD + 0.06, "ftlr"); }
    pier(Z, a, i >= 2 && i <= 6 ? LOW : HIGH, PIER_TOP, i === 0 ? "right" : i === 8 ? "left" : "both");
  });
  for (let i = 0; i < 8; i++) {
    const low = i >= 2 && i <= 5, a0 = eight[i], a1 = eight[i + 1];
    bay(Z, a0, a1, low ? 1 : 2, 5, 9, true, low ? LOW : HIGH);
    if (low) {                                                               // the buttress wall: a sloping back, open bays of gray panels
      bay(Q, a0, a1, 0, 0, 9, false); const l = a0 + PW, r = a1 - PW;
      fbox(Q, "green", l, r, 5.0, 8.4, -0.3, 0.05, "f", [0, 0, 1, 2.6]);
      quad("dark", Q(l, 8.4, 0.05), Q(r, 8.4, 0.05), Q(r, 8.0, -0.85), Q(l, 8.0, -0.85), undefined, 1.5); quad("green", Q(r, LOW, -0.85), Q(l, LOW, -0.85), Q(l, 8.0, -0.85), Q(r, 8.0, -0.85), [0, 0, 1, 2]);
    } else { bay(Q, a0 - (i ? 0 : 0.2), a1 + (i < 7 ? 0 : 0.2), 0, 1, 9, false); fbox(Q, "rail", a0 + PW, a1 - PW, 9.8, 10.5, -0.1, -0.06, "f"); fbox(Q, "coping", a0 + PW, a1 - PW, 9.8, 9.88, -0.4, 0.2, "ftbk"); }
    const y = low ? LOW : HIGH, p = [Q(a0, y, 0), Q(a1, y, 0), Z(a1, y, 0), Z(a0, y, 0)]; quad("paver", ...p, [0, 0, 1, 1]);
  }
  for (const [v, s] of [[TS - 18, 1], [TN + 18, -1]]) {                        // the steps between the levels
    const F = s > 0 ? face(E, v, -1, 0) : face(TE, v, 1, 0); fbox(F, "green", 0, 7.1, LOW, HIGH + 0.12, -0.3, 0.02, "ftk", [0, 0, 1, 2]); fbox(F, "rail", 0.2, 6.9, HIGH + 0.12, HIGH + 1.1, -0.16, -0.12, "f"); fbox(F, "steel", 0.2, 6.9, HIGH + 1.1, HIGH + 1.16, -0.18, -0.1, "ftbk");
  }
  wall(face(E, TS, -1, 0), [0, 7.1], { ends: "a", floors: () => [2, 5, HIGH] }); wall(face(TE, TN, 1, 0), [0, 7.1], { ends: "b", floors: () => [2, 5, HIGH] });
  // the curved balcony over the lower terrace
  const arc = Array.from({ length: 25 }, (_, i) => { const t = i / 24; return [TE + 0.36 + 2.1 * Math.sin(Math.PI * t), -9.2 + 18 * t]; });
  for (let i = 0; i < 24; i++) {
    const [u0, v0] = arc[i], [u1, v1] = arc[i + 1], i0 = TE, y = HIGH;
    quad("walk", [i0, y, v1], [u1, y, v1], [u0, y, v0], [i0, y, v0], undefined, [0.72, 0.66, 0.58]); quad("white", [i0, y - 0.6, v0], [u0, y - 0.6, v0], [u1, y - 0.6, v1], [i0, y - 0.6, v1]);
    quad("green", [u1, y - 0.6, v1], [u0, y - 0.6, v0], [u0, y + 0.05, v0], [u1, y + 0.05, v1], [i / 24, 0, (i + 1) / 24, 1]); quad("rail", [u1, y + 0.05, v1], [u0, y + 0.05, v0], [u0, y + 1.05, v0], [u1, y + 1.05, v1]); quad("steel", [u1, y + 1.05, v1], [u0, y + 1.05, v0], [u0 - 0.09, y + 1.09, v0], [u1 - 0.09, y + 1.09, v1]);
  }
  // furniture and planters (assumed: the 2024 orthophoto shows the terraces furnished, not with what)
  const table = (u, v, y) => { ring("wood", u, v, 0.45, y + 0.68, y + 0.74, 10); box("dark", u - 0.05, u + 0.05, v - 0.05, v + 0.05, y, y + 0.68, 1, 0, "flrk"); for (const [a, b] of [[0.9, 0], [-0.9, 0], [0, 0.9], [0, -0.9]]) { box("white", u + a - 0.24, u + a + 0.24, v + b - 0.24, v + b + 0.24, y, y + 0.46, 0.85); box("white", u + a * 1.24 - (a ? 0.03 : 0.24), u + a * 1.24 + (a ? 0.03 : 0.24), v + b * 1.24 - (b ? 0.03 : 0.24), v + b * 1.24 + (b ? 0.03 : 0.24), y + 0.42, y + 0.85, 0.85); } };
  for (const v of [-14.5, -10.6, 11.2, 15]) table(31.6, v, LOW); for (const v of [-6, -1.6, 3, 7]) table(32, v, LOW); for (const v of [-32, -23, 21.5, 31]) table(30.7, v, HIGH);
  const planter = (u, v, y, l) => { box("frame", u - 0.35, u + 0.35, v - l / 2, v + l / 2, y, y + 0.55); for (let i = 0; i < l / 0.6; i++) { const q = v - l / 2 + 0.3 + i * 0.6, s = 0.25 + 0.09 * rnd(), h = 0.35 + 0.35 * rnd(); box("leaf", u - s, u + s, q - s, q + s, y + 0.5, y + 0.55 + h, 0.8 + 0.4 * rnd()); } };
  for (const v of [-13.4, 13.6]) planter(28.1, v, LOW, 6); for (const v of [-27, 27]) planter(33.2, v, HIGH, 6.6);

  // ======== the roof ========
  const roofRect = (u0, u1, v0, v1) => quad("roof", [u0, DECK, v1], [u1, DECK, v1], [u1, DECK, v0], [u0, DECK, v0], [(u0 - W) / RU, 1 - (v1 - N) / RV, (u1 - W) / RU, 1 - (v0 - N) / RV]);
  roofRect(W, E, N, TN); roofRect(W, TE, TN, RN); roofRect(RW, TE, RN, RS); roofRect(W, TE, RS, TS); roofRect(W, E, TS, S);
  // a thing on the roof, by its center and size in the orthophoto's meters
  const on = (name, x, z, w, d, h, y = 0, tint = 1, scale = 0) => { const [u, v] = uvOf(x, z); box(name, u - w / 2, u + w / 2, v - d / 2, v + d / 2, DECK + y, DECK + y + h, tint, scale); return [u, v]; };
  const PH = 5.3, [pu, pv] = on("panel", -0.5, 13.2, 17.2, 43.5, PH, 0, 1, 1.6); box("white", pu - 8.35, pu + 8.35, pv - 21.5, pv + 21.5, DECK + PH, DECK + PH + 0.06, 1, 0, "t");
  for (const [a, b, c, d] of [[-8.6, 8.6, -21.75, -21.5], [-8.6, 8.6, 21.5, 21.75], [-8.6, -8.35, -21.5, 21.5], [8.35, 8.6, -21.5, 21.5]]) box("coping", pu + a, pu + b, pv + c, pv + d, DECK + PH, DECK + PH + 0.3);
  for (const [x, z, w, d, h] of [[-4, -3.7, 1.2, 1.1, 0.8], [-6.2, 3.5, 0.5, 0.5, 0.5], [3.2, 29, 1, 0.7, 0.5], [6, 31.3, 1.4, 0.3, 0.6], [-6.5, 27.5, 0.5, 0.5, 0.5], [-7.6, -0.6, 2.4, 0.2, 0.5]]) on(w > 1.1 ? "frame" : "dark", x, z, w, d, h, PH);
  for (const [x, z, w, d] of [[0.5, 17.9, 7.2, 0.35], [4.9, 17.3, 0.35, 1.5], [7, 16.7, 4.4, 0.35]]) on("dark", x, z, w, d, 0.35, PH + 0.25); for (const x of [-2.5, -0.5, 1.5, 3.5, 6.5]) on("frame", x, x > 5 ? 16.7 : 17.9, 0.15, 0.9, 0.25, PH + 0.06);
  for (const [x, z] of [[-9.9, 2.6], [8.6, 20], [8.3, 9]]) on("frame", x, z, 1.3, 1.4, 2.1, 0, 0.9);
  // air handlers: casing on a dark curb, seams, a hooded end, ducts down one side. dir: the hood's end; ducts: the side they leave from
  const handler = (x, z, w, d, h, dir, side) => {
    const [u, v] = on("dark", x, z, w - 0.5, d - 0.5, 0.45), y = DECK + 0.45, long = w > d; box("white", u - w / 2, u + w / 2, v - d / 2, v + d / 2, y, y + h);
    const L = long ? w : d; for (let i = 1; i < 6; i++) { const q = -L / 2 + i * L / 6; if (long) box("frame", u + q - 0.04, u + q + 0.04, v - d / 2 - 0.05, v + d / 2 + 0.05, y, y + h + 0.05, 1.5); else box("frame", u - w / 2 - 0.05, u + w / 2 + 0.05, v + q - 0.04, v + q + 0.04, y, y + h + 0.05, 1.5); }
    const e = (L / 2 + 0.75) * dir, m = (long ? d : w) * 0.62; if (long) box("steel", u + e - 0.72, u + e + 0.72, v - m / 2, v + m / 2, y + 0.2, y + h * 0.8); else box("steel", u - m / 2, u + m / 2, v + e - 0.72, v + e + 0.72, y + 0.2, y + h * 0.8);
    for (let i = 0; i < 4; i++) { const q = -L / 2 + 1.7 + i * (L - 3.4) / 3, r = ((long ? d : w) / 2 + 0.55) * side, n = i % 2 ? "frame" : "rust"; if (long) box(n, u + q - 0.7, u + q + 0.7, v + r - 0.52, v + r + 0.52, DECK, y + h * (0.35 + 0.12 * (i % 3))); else box(n, u + r - 0.52, u + r + 0.52, v + q - 0.7, v + q + 0.7, DECK, y + h * (0.35 + 0.12 * (i % 3))); }
  };
  handler(-15.6, -60.4, 13.3, 5.6, 2.5, -1, 1); handler(13.4, -61.7, 13.1, 5.7, 2.5, 1, 1); handler(-12.3, 60.1, 13.2, 5.8, 2.5, -1, 1); handler(16.8, 58.6, 13.4, 5.9, 2.5, 1, 1);
  handler(-14.4, -23.8, 5.8, 13.4, 2.6, 1, 1); handler(-13.1, 27.2, 5.8, 13.0, 2.6, -1, -1); handler(12.5, 0.7, 5.8, 13.3, 2.6, 1, 1);
  on("panel", -5.3, -28.9, 9.8, 5.5, 3.6, 0, 1.08, 1.6); on("frame", -6, -25.4, 2.2, 1.2, 1.2); on("dark", -2.4, -32.4, 2, 1.4, 1.7);
  // the chiller east of the penthouse
  on("dark", 13.5, 19, 7.2, 2.7, 0.3); on("frame", 13.5, 19, 7, 1.7, 1.2, 0.3); on("white", 13.6, 19.4, 2.3, 2.3, 1.7, 0.35); for (let i = 0; i < 5; i++) on("steel", 10.6 + i * 1.45, 18.1, 0.25, 0.9, 1.3, 0.35);
  // the cooling tower in its pit between the penthouse and the north units
  { const [u, v] = on("dark", -0.9, -13, 17.6, 9, 0.08); for (const s of [-1, 1]) box("panel", u + s * 8.8 - 0.1, u + s * 8.8 + 0.1, v - 4.5, v + 4.4, DECK, DECK + 2.6); box("panel", u - 8.7, u + 8.7, v - 4.6, v - 4.4, DECK, DECK + 2.6, 1, 1.6);
    const y = DECK + 3.6, cv = v - 1.2; box("steel", u - 8.3, u + 8.3, cv - 2.5, cv + 2.5, DECK + 1.1, y); box("dark", u - 8.1, u + 8.1, cv - 2.3, cv + 2.3, DECK + 0.3, DECK + 1.1, 1.2, 0, "flrk");
    for (let i = -1; i <= 1; i++) { const c = u + i * 5.6; ring("dark", c, cv, 2.05, y, y + 0.6, 28, false, 1.5); ring("fan", c, cv, 2.0, y + 0.02, y + 0.3, 28);
      for (let k = 0; k < 28; k++) { const a = k / 28 * 2 * Math.PI, b = (k + 1) / 28 * 2 * Math.PI, p = (t, r) => [c + r * Math.cos(t), y + 0.6, cv - r * Math.sin(t)]; quad("steel", p(a, 1.9), p(a, 2.12), p(b, 2.12), p(b, 1.9)); }
      for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + i * 0.4, p = (t, r, h) => [c + r * Math.cos(t), y + h, cv - r * Math.sin(t)]; quad("coping", p(a, 0.3, 0.42), p(a, 1.8, 0.4), p(a + 0.24, 1.8, 0.5), p(a + 0.5, 0.3, 0.5), undefined, 0.8); } ring("steel", c, cv, 0.38, y + 0.3, y + 0.56, 12); }
    box("steel", u - 6, u + 6, v + 2.4, v + 2.65, DECK + 1.5, DECK + 1.75); for (const q of [-5, 0.2, 5]) box("steel", u + q - 0.12, u + q + 0.12, v + 1.3, v + 4.3, DECK + 1.55, DECK + 1.8, 1.1); }
  // the screen wall round the plant, 3.5 m, open on the south where the pipes pass
  const screen = (pts) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = uvOf(...pts[i]), [c, d] = uvOf(...pts[i + 1]), h = 0.09, u0 = Math.min(a, c) - h, u1 = Math.max(a, c) + h, v0 = Math.min(b, d) - h, v1 = Math.max(b, d) + h;
    const lx = Math.abs(c - a) > Math.abs(d - b) ; const s = lx ? [u0, u1, (b + d) / 2 - h, (b + d) / 2 + h] : [(a + c) / 2 - h, (a + c) / 2 + h, v0 + 2 * h, v1 - 2 * h]; box("panel", ...s, DECK, DECK + 3.4, 1.02, 1.6); box("rust", s[0] - 0.05, s[1] + 0.05, s[2] - 0.05, s[3] + 0.05, DECK + 3.4, DECK + 3.5); } };
  screen([[-7.5, -35.7], [-21, -35.4], [-18.9, 38.3], [-5.5, 38]]); screen([[1.2, -32.5], [9.9, -32.7], [10, -27.3], [20.2, -27.5], [21.8, 28.1], [9.6, 28.4]]);
  for (const [x, z, w, d, h, n] of [[1, 37.5, 0.5, 4, 0.9, "steel"], [3.2, 38, 1.3, 2.6, 1.2, "rust"], [2.4, 41.4, 2.3, 1.7, 1, "frame"], [4.6, 41.4, 0.9, 1.6, 0.9, "rust"], [-1.7, 40.4, 1.5, 1.5, 1.1, "white"], [-7.8, 40.4, 1, 0.8, 0.8, "frame"],
    [7.2, 39.7, 0.9, 0.9, 1, "steel"], [-12.7, 36, 1.2, 1.2, 1, "white"], [-14.6, -33.5, 1.2, 1.2, 1, "white"], [-0.4, 47, 1.3, 5.2, 0.7, "steel"], [14.5, -22.4, 1.6, 1.4, 1.2, "frame"], [21.6, -62, 1.2, 1, 0.9, "frame"], [3, 65.8, 9, 0.12, 0.35, "dark"]]) on(n, x, z, w, d, h);

  // ======== the site, lifted clear of the map's ground and the rail yards' ========
  const slab = (name, u0, u1, v0, v1, tint, y = 0.24, scale = 1.6) => box(name, u0, u1, v0, v1, 0, y, tint, scale, "ftlrk");
  const CURB = -41.2, LINE = -37.9, tan = [0.5, 0.42, 0.29], gray = [0.4, 0.4, 0.39], pale = [0.55, 0.54, 0.5];
  slab("walk", CURB, LINE, -78.2, -20.4, tan); slab("walk", CURB, LINE, -20.4, -11.8, pale); slab("walk", CURB, LINE, -11.8, 13.4, tan); slab("walk", CURB, LINE, 13.4, 21.4, pale); slab("walk", CURB, LINE, 21.4, 80.4, tan);
  slab("walk", LINE, W, N, RN, gray, 0.27, 3); slab("walk", LINE, W, RS, S, gray, 0.27, 3);                           // the paving along the wings
  slab("asphalt", LINE, RW, RN, RS, 1, 0.24, 6);                                                             // the forecourt
  // the pale curved line between the drive and the walk, from the 2025 orthophoto
  { const line = [[-38.6, -19.4], [-36.4, -17.6], [-34.7, -15], [-33.5, -12], [-33, -8.5], [-32.7, -2], [-32.3, 6], [-32.1, 11], [-32.4, 14], [-33.4, 16.4], [-35.4, 18.6], [-37.4, 20.2]].map((p) => uvOf(...p));
    for (let i = 0; i < line.length - 1; i++) { const [a, b] = line[i], [c, d] = line[i + 1], L = Math.hypot(c - a, d - b), nu = (d - b) / L * 0.08, nv = -(c - a) / L * 0.08; quad("coping", [a - nu, 0.3, b - nv], [c - nu, 0.3, d - nv], [c + nu, 0.3, d + nv], [a + nu, 0.3, b + nv]); } }
  fbox(R, "walk", P0 + T, P1 - T, 0, 0.29, PB, 0, "t", null, pale);   // the walk at the doors
  for (let i = 0; i < 11; i++) { const v = -14.6 + i * 2.9; ring("steel", RW - 3.7, v, 0.09, 0.24, 1.2, 8); } for (const v of [-18, -7.6, 3.2, 14]) ring("steel", LINE + 0.8, v, 0.1, 0.24, 1.2, 8);
  slab("walk", CURB, E + 0.55, -83.3, N, tan);                                                                // Polk St
  // the south side: the dock's double apron between curb walls, a stair, the plant yard (measured in plan; it lies 6 m lower)
  const yard = (name, x0, x1, z0, z1, y0, y1, tint = 1, scale = 0) => { const [u, v] = uvOf((x0 + x1) / 2, (z0 + z1) / 2); box(name, u - (x1 - x0) / 2, u + (x1 - x0) / 2, v - (z1 - z0) / 2, v + (z1 - z0) / 2, y0, y1, tint, scale); };
  const con = [0.54, 0.45, 0.31];
  yard("walk", -17.4, -9.3, 79.9, 89.2, 0, 0.24, con, 3); yard("walk", -18.4, -17.5, 79.9, 90, 0, 1.1, con, 3); yard("walk", -9.2, -8.3, 79.9, 90, 0, 1.1, con, 3); yard("walk", -13.6, -13.1, 79.9, 88, 0.24, 0.75, con, 3);
  yard("walk", -32, -18.5, 79.9, 82.6, 0, 0.26, [0.42, 0.36, 0.25], 3); yard("walk", -8.2, 25, 79.9, 90, 0, 0.24, [0.36, 0.35, 0.32], 3); yard("walk", 25.1, 35.4, 79.6, 83, 0, 0.26, con, 3);
  for (let i = 0; i < 6; i++) yard("walk", -5.7, -4, 80.6 + i * 0.8, 81.4 + i * 0.8, 0.24, 1.6 - i * 0.22, con, 3);
  yard("walk", 11, 18, 82.9, 90, 0.24, 0.4, pale, 3); yard("white", 11.2, 17.7, 84, 89, 0.4, 3.4); for (let i = 0; i < 3; i++) yard("frame", 12.4 + i * 1.6, 13.2 + i * 1.6, 87, 88, 3.4, 3.8);
  yard("dark", 20.6, 24, 83.9, 87.3, 0.24, 2.6); yard("white", 15.4, 16.7, 79.9, 81.2, 0.24, 1.8); yard("walk", 1.7, 5, 83.8, 90, 0.24, 0.4, pale, 3); yard("white", 2.6, 4.2, 84.5, 86.6, 0.4, 2.2); yard("white", 2.6, 4.2, 88, 89.8, 0.4, 2.2);
  { const F = face(W, S, 1, 0); for (const a of [18.3, 22.2]) { fbox(F, "frame", a - 1.7, a + 1.7, 0.26, 4.3, 0.2, 0.42, "ftlr"); fbox(F, "panel", a - 1.5, a + 1.5, 0.28, 4.05, 0.2, 0.49, "f", [0, 0, 2, 2]); fbox(F, "dark", a - 1.75, a + 1.75, 0.24, 1.2, 0.2, 0.62, "ftlr"); } }

  // ======== one mesh per material, turned to the street grid ========
  const body = new THREE.Group(); body.rotation.y = TURN; g.add(body);
  for (const [name, B] of Object.entries(M)) {
    if (!B.p.length) continue;
    const geo = new THREE.BufferGeometry(); for (const [k, arr, s] of [["position", B.p, 3], ["normal", B.n, 3], ["uv", B.t, 2], ["color", B.c, 3]]) geo.setAttribute(k, new THREE.Float32BufferAttribute(arr, s));
    const m = new THREE.Mesh(geo, B.m); m.name = "canal-station-" + name; m.castShadow = m.receiveShadow = true; body.add(m);
  }
  return g;
}
