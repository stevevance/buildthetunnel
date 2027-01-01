// The Reed at Southbank, 234 W Polk St, Chicago: a 41-story apartment and condominium tower on the South Branch (Perkins&Will for
// Lendlease, 2023). Dark panels and glass over a parking podium wrapped in dark glass (north) and gray metal fins (west, south).
// For the cab-ride film's aerials and Chicago Cityscape's Development Map. First version, December 29, 2026; east side redrawn January 1, 2027: about 49,500 triangles, 10 materials.
//
// What it draws:
//   - The tower: 32 floors of glass between dark panels whose spacing changes at five heights, the stacks of recessed balconies on the
//     north, south and east, the glazed west end with its corner balconies, the open amenity floor under it.
//   - The roof: the dark mechanical storey with its green roof, elevator house, units and open cooling-tower yard.
//   - The podium: deck with pool, lawns, loungers and pergola; dark glass with slot openings; fins; a slab on round columns; the entrance.
//   - The ground round it: riverwalk, two timber platforms, river wall, entrance court, Polk St, planting.
//
// Where the numbers come from (sources: the-reed-southbank.md). y = 0 is 180.35 m NAVD88, the sidewalk on Wells St at Polk St. The
// entrance court is 1.65 m lower (178.7 m) and the river 4.8 m lower (2022 LiDAR); the building's heights below (h) are above the court.
//   - Measured: the podium outline, OpenStreetMap way 1011916999; the deck, h 21.6, 2022 LiDAR (+-0.3 m); roof, pool, lawns, court and
//     platforms, Cook County's 2025 orthophoto (+-0.5 m, more on the tower's roof, which leans in the picture).
//   - Published: 41 stories; 136.2 m (CTBUH news) or 137.4 m to the architectural top (The Skyscraper Center). The top here is h 137.4.
//   - Scaled from Steven Vance's photos: 3.1 m floors (+-0.1), the tall top floor, every panel and pane on the south above floor 16 and
//     most of the north, the balcony stacks, the podium's bands, the mechanical storey (+-0.7 m).
// From the City-approved elevations of May 2021 (Perkins&Will): the tower's east side, its panels and two stacks of balconies, floors 23-41.
//   On the north and south the same drawings and the photos put the balconies within 0.8 m of each other.
// Assumed: the podium's east side; the south's lowest seven floors; the north's west end on floors 17-29, where a reflection hides it; what's
//   behind the lobby glass; the service doors; deck furniture's details; planting. The billboard on the north is a blank panel: no lettering.
//
//   import { buildTheReedSouthbank } from "./the-reed-southbank.js";
//   scene.add(buildTheReedSouthbank({ THREE, origin: [lon, lat], site: true }));   // site: false leaves out the ground round the building
//
// Coordinates are local meters, x east, z south, y up, from the origin ([lon, lat]; by default the building's center).
export const THE_REED_SOUTHBANK_CENTRE = [-87.6347516,41.8723931];
const C0 = THE_REED_SOUTHBANK_CENTRE, KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
// everything the model draws: [west, south, east, north]
export const THE_REED_SOUTHBANK_BBOX = [C0[0] - 43 / kx(C0[1]), C0[1] - 43 / KY, C0[0] + 47 / kx(C0[1]), C0[1] + 32 / KY].map((v) => +v.toFixed(6));

// OpenStreetMap way 1011916999, which this replaces
const OSM_RINGS = [[[-87.6343756,41.8722152],[-87.6343855,41.8725777],[-87.6344803,41.8725765],[-87.6347847,41.8725725],[-87.635045,41.872569],[-87.635096,41.8725683],[-87.6351273,41.872568],[-87.6351202,41.8722025],[-87.6350975,41.8722032],[-87.6349894,41.872205],[-87.6346373,41.8722109],[-87.6343756,41.8722152]]];
export function theReedSouthbankBuildingFootprints(origin = C0) {
  return OSM_RINGS.map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KY]));
}
export const theReedSouthbankSite = theReedSouthbankBuildingFootprints;

// ---- plan, in the building's own frame: u across (east), v along (south), turned 0.95 degrees from the compass ----
const TURN = 0.95 * Math.PI / 180, COURT = -1.65, WATER = -4.76;
const P = { w: -30.8, e: 30.8, n: -20.25, s: 20.25 };                    // podium
const T = { w: -29.2, bay: -31.2, e: 31, n: -6.6, s: 14.9 };              // tower; bay: the glazed west end's face
const M = { w: -17.9, e: 28.6, n: -4.2, s: 11.8, yard: 21.5 };            // mechanical storey, and where its open yard starts
const H = { slab: 8.3, slabTop: 8.9, finLo: 10.7, finHi: 18.6, deck: 21.6, tower: 27.4, fl: 3.1, top: 128.9, roof: 128.5, mech: 135.4, house: 137.4 };
const FLOORS = Array.from({ length: 32 }, (_, i) => H.tower + i * H.fl).concat(H.top);     // floors 10-41, the last one taller
const ZONES = [[0, 7], [7, 13], [13, 20], [20, 27], [27, 32]];            // rows of floors that share a pattern, from the bottom
// Panel (d) and glass (G) widths in meters, read off the photos; south runs west to east, north runs east to west
const SOUTH = [
  "d.8 G1.4 d.7 G.7 d1.4 G2 d.7 G1.4 d.7 G1.4 d1.4 G1.4 d.7 G2.1 d.7 G1.4 d1.4 G.7 d.7 G1.4 d1.4 G2.1 d.7 G1.4 d1.4 G1.4 d.7 G2.1 d1.4 G1.4 d.7 G.7 d.7 G1.4 d1.4 G2 d.7 G1.4 d.7 G1.4 d1.4 G2.1 d.7 G1.4 d1.4 G2.1",
  "d.8 G1.4 d.8 G1.4 d.6 G1.5 d.6 G1.5 d.6 G1.4 d.8 G1.4 d1.4 G2.1 d1.4 G2.1 d.6 G1.5 d2 G1.5 d.6 G1.4 d1.4 G1.5 d.6 G1.4 d.6 G.8 d.8 G1.4 d.6 G1.4 d1.4 G1.4 d1.4 G2.1 d.6 G1.4 d.8 G.6 d.8 G1.4 d.6 G.6 d.8 G1.4 d1.4 G1.4 d1.4 G1.4 d.6 G2.1",
  "d.8 G2.1 d1.4 G1.4 d1.4 G1.5 d1.4 G1.4 d.6 G1.5 d1.2 G1.5 d.6 G1.4 d1.5 G2 d1.4 G2.1 d.6 G1.5 d.6 G1.4 d2.1 G1.4 d1.4 G1.4 d.2 G2.5 d1.4 G1.4 d.6 G1.5 d.6 G1.4 d.6 G1.5 d.6 G2.1 d1.2 G2.1 d.6 G1.4 d1.4 G.8 d1.4 G2.1",
  "d.9 G2 d1.4 G1.4 d1.4 G1.5 d1.4 G1.4 d.6 G1.5 d1.2 G1.5 d.6 G2.1 d1.4 G1.4 d.6 G.8 d.6 G1.5 d.6 G1.4 d.8 G1.4 d1.4 G.6 d.8 G.6 d1.4 G1.4 d.2 G2.5 d.8 G1.4 d1.4 G1.4 d.8 G1.4 d.6 G1.4 d.8 G2 d.8 G2 d1.4 G1.4 d1.4 G1.4 d1.4 G1.5",
  "d.9 G1.2 d.8 G.6 d1.5 G1.4 d.6 G1.4 d1.5 G1.2 d.8 G1.4 d1.4 G1.4 d.8 G2 d1.5 G1.4 d1.4 G2.1 d.6 G1.4 d.8 G1.4 d2 G1.4 d1.4 G1.4 d.2 G2.4 d1.4 G1.4 d.8 G1.4 d.6 G1.4 d.8 G1.4 d.6 G2.1 d1.4 G2 d.8 G1.4 d1.4 G.6 d1.4 G2.2"];
const NORTH = [
  "G2.8 d.7 G.8 d1.3 G2 d.8 G.7 d.7 G1.3 d.7 G1.4 d.7 G1.4 d.7 G1.2 d.9 G1.4 d.7 G.7 d.7 G.9 d.6 G.6 d.8 G2.2 d.7 G2.1 d1.4 G1.3 d.7 G2.1 d1.4 G1.4 d.7 G.7 d.7 G.8 d1.4 G2 d1.4 G1.3 d.7 G1.3 d.8 G1.9 d.7 G1.4 d2.1 G2 d.7 G.7 d.7",
  "G2.2 d.8 G1.4 d1.4 G1.4 d.6 G1.4 d.8 G.6 d.8 G2 d.8 G1.4 d.6 G.8 d.6 G1.4 d.8 G2 d1.4 G.8 d.6 G1.4 d1.4 G2 d1.5 G.6 d.8 G2 d.8 G.6 d.8 G1.4 d.6 G1.4 d.8 G.6 d1.4 G.8 d.6 G.8 d1.4 G1.4 d.6 G2 d1.4 G1.4 d.8 G1.4 d1.4 G2.1 d.6 G1.4 d.9",
  "G2.2 d1.4 G1.4 d1.4 G2.1 d1.4 G.6 d1.4 G1.4 d1.4 G.8 d.6 G2 d2.6 G1.5 d.6 G1.4 d.8 G.6 d.8 G1.4 d.6 G.8 d1.4 G2 d.8 G1.4 d1.4 G2 d.8 G1.4 d2 G2.1 d.6 G1.4 d1.4 G2.1 d1.4 G1.4 d.8 G1.4 d1.4 G2 d.8 G1.4 d.9",
  "G3 d.6 G1.4 d1.4 G2.1 d1.4 G1.4 d.6 G1.4 d1.4 G2.1 d.6 G.8 d2.8 G1.4 d.6 G1.4 d.8 G1.4 d1.4 G1.4 d.6 G.8 d.6 G1.4 d.8 G1.4 d1.4 G2 d.8 G1.4 d2 G2.1 d.6 G1.4 d1.5 G1.4 d1.4 G2.1 d1.4 G1.4 d.6 G1.4 d1.4 G1.4 d.9",
  "G2.2 d1.4 G1.4 d.8 G.6 d.8 G1.4 d.6 G.8 d1.4 G2 d1.4 G1.4 d.8 G1.4 d2.8 G1.4 d.6 G1.4 d2.1 G2 d1.4 G2.1 d1.4 G2 d1.4 G1.4 d1.4 G1.4 d1.4 G2.1 d1.4 G1.4 d1.4 G1.4 d.8 G1.4 d1.4 G1.4 d1.4 G2.1 d.6 G1.4 d.9"];
const EAST = [   // south to north, read from the elevation the City approved in 2021
  "G1.65 G1.65 d1.5 G1.9 d1.4 G1.3 d.7 G1.3 d.8 G1.2 d1.4 G1.3 d.7 G1.3 d.7 G1.35 G1.35",
  "G1.35 G1.35 d1.5 G1.8 d1.5 G1.2 d1.4 G1.3 d.8 G1.2 d1.4 G2 d.7 G1.3 d.7 G2",
  "G2 d.8 G1.9 G1.9 d.9 G1.8 d1.5 G1.9 d1.5 G1.95 G1.95 d1.4 G2",
  "G2 d.8 G1.9 G1.9 d1.5 G1.9 d1.5 G1.9 d.8 G1.95 G1.95 d.7 G1.35 G1.35",
  "G2 d.8 G1.9 G1.9 d.8 G1.9 d1.5 G1.8 d1.6 G1.9 G1.9 d.8 G1.35 G1.35"];

export function buildTheReedSouthbank({ THREE, origin = C0, site = true }) {
  const g = new THREE.Group(); g.name = "the-reed-southbank";
  g.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY); g.rotation.y = TURN;
  let seed = 234; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const tex = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const speck = (c, w, h, n, a, s = 3) => { for (let i = 0; i < n; i++) { c.fillStyle = (rnd() < 0.5 ? "rgba(0,0,0," : "rgba(255,255,255,") + a * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * s, 1 + rnd() * s); } };
  // one window: a slight sheen, the vent's sash low on one side
  // (four side by side, some reflecting more sky; the same picture lights the glass a little, as the sky's reflection does)
  const SKY = [1, 0.86, 0.7, 0.55], paneTex = tex(512, 256, (c, W, h) => SKY.forEach((t, i) => { const w = W / 4, x = i * w, q = c.createLinearGradient(x, 0, x + w, h), g1 = (a) => { const l = Math.round(255 * a * (0.55 + 0.45 * t)); return "rgb(" + l + "," + l + "," + l + ")"; }; q.addColorStop(0, g1(1)); q.addColorStop(0.5, g1(0.93)); q.addColorStop(1, g1(0.84)); c.fillStyle = q; c.fillRect(x, 0, w, h);
    c.strokeStyle = "rgba(20,26,32,0.55)"; c.lineWidth = 3; c.strokeRect(x + 1, h * 0.66, w - 2, h * 0.4); c.lineWidth = 2; c.strokeRect(x + 1, 0, w - 2, h); }));
  const grainTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#f4f4f4"; c.fillRect(0, 0, w, h); speck(c, w, h, 2600, 0.1); });                                   // 4 m
  const greenTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#e6e6e6"; c.fillRect(0, 0, w, h); speck(c, w, h, 6000, 0.3, 4); });                                 // 4 m
  const plankTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#f2eeea"; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { c.fillStyle = "rgba(40,25,15," + 0.16 * rnd() + ")"; c.fillRect(i * 16, 0, 16, h); c.fillStyle = "rgba(20,12,8,0.5)"; c.fillRect(i * 16, 0, 1.5, h); c.fillRect(i * 16, rnd() * h, 16, 1.5); } speck(c, w, h, 900, 0.08); });

  // ======== one mesh per material, colors by vertex ========
  const col = new THREE.Color(), mats = {}, B = {};
  const mat = (name, o) => { mats[name] = new THREE.MeshStandardMaterial({ name, color: 0xffffff, vertexColors: true, roughness: 0.85, metalness: 0, ...o }); B[name] = { p: [], n: [], t: [], c: [] }; };
  mat("tower glass", { map: paneTex, emissive: 0x4f6678, emissiveMap: paneTex, emissiveIntensity: 0.6, roughness: 0.5, metalness: 0.2 }); mat("dark glass", { roughness: 0.5, metalness: 0.15 }); mat("dark metal", { roughness: 0.6, metalness: 0.2 });
  mat("gray metal", { roughness: 0.65, metalness: 0.15 }); mat("concrete", { map: grainTex }); mat("green", { map: greenTex, roughness: 1 }); mat("timber", { map: plankTex }); mat("matte", {});
  mat("clear glass", { roughness: 0.5, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false });
  mat("foliage", { roughness: 1, flatShading: true });
  const tri = (m, a, b, c, n, ta, tb, tc, k) => { const o = B[m]; o.p.push(...a, ...b, ...c); o.n.push(...n, ...n, ...n); o.t.push(...ta, ...tb, ...tc); col.set(k[0]).multiplyScalar(k[1]); for (let i = 0; i < 3; i++) o.c.push(col.r, col.g, col.b); };
  // a quad a b c d, counterclockwise from outside; uv: "fit" or meters / 4
  const quad = (m, a, b, c, d, k, tone = 1, fit = false) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1, w = Math.hypot(...e) / 4, h = Math.hypot(...f) / 4;
    const sky = fit ? Math.floor(rnd() * 4) / 4 : 0, N = n.map((x) => x / l), flat = Math.abs(N[1]) > 0.7, uv = (q, i) => fit ? [[sky, 0], [sky + 0.25, 0], [sky + 0.25, 1], [sky, 1]][i] : flat ? [q[0] / 4, -q[2] / 4] : [[0, 0], [w, 0], [w, h], [0, h]][i], K = [k, tone];
    tri(m, a, b, c, N, uv(a, 0), uv(b, 1), uv(c, 2), K); tri(m, a, c, d, N, uv(a, 0), uv(c, 2), uv(d, 3), K);
  };
  // a box by its ranges; skip: faces to leave out, of "news" and t(op), b(ottom)
  const box = (m, u0, u1, y0, y1, v0, v1, k, skip = "b", tone = 1) => {
    const s = (x) => !skip.includes(x);
    if (s("s")) quad(m, [u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1], k, tone); if (s("n")) quad(m, [u1, y0, v0], [u0, y0, v0], [u0, y1, v0], [u1, y1, v0], k, tone);
    if (s("e")) quad(m, [u1, y0, v1], [u1, y0, v0], [u1, y1, v0], [u1, y1, v1], k, tone); if (s("w")) quad(m, [u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0], k, tone);
    if (s("t")) quad(m, [u0, y1, v1], [u1, y1, v1], [u1, y1, v0], [u0, y1, v0], k, tone); if (s("b")) quad(m, [u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1], k, tone);
  };
  const cyl = (m, u, v, r, y0, y1, k, n = 14, r1 = r, cap = true) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, q = (t, R, y) => [u + Math.cos(t) * R, y, v - Math.sin(t) * R];
    if (r1 > 0.001) quad(m, q(a, r, y0), q(b, r, y0), q(b, r1, y1), q(a, r1, y1), k); else tri(m, q(a, r, y0), q(b, r, y0), [u, y1, v], [Math.cos(a), 0.3, -Math.sin(a)], [0, 0], [1, 0], [0, 1], [k, 1]);
    if (cap && r1 > 0.001) tri(m, [u, y1, v], q(a, r1, y1), q(b, r1, y1), [0, 1, 0], [0, 0], [1, 0], [0, 1], [k, 1]); } };
  // a flat polygon seen from above, points clockwise on the map or not, with a skirt down to y1
  const area = (m, pts, y, k, drop = 0) => { const s = pts.map((q) => new THREE.Vector2(q[0], -q[1])); if (THREE.ShapeUtils.area(s) < 0) { s.reverse(); pts = [...pts].reverse(); } const Y = (q) => q[2] ?? y;
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(s, [])) tri(m, ...[a, b, c].map((i) => [pts[i][0], Y(pts[i]), pts[i][1]]), [0, 1, 0], ...[a, b, c].map((i) => [pts[i][0] / 4, -pts[i][1] / 4]), [k, 1]);
    if (drop) pts.forEach((q, i) => { const r = pts[(i + 1) % pts.length]; quad(m, [q[0], Y(q) - drop, q[1]], [r[0], Y(r) - drop, r[1]], [r[0], Y(r), r[1]], [q[0], Y(q), q[1]], k, 0.85); }); };
  // A wall's own coordinates: s along it (left to right from outside), y, o outward
  const wall = (side, at, from) => { const f = { s: (s, o) => [from + s, at + o], n: (s, o) => [from - s, at - o], e: (s, o) => [at + o, from - s], w: (s, o) => [at - o, from + s] }[side];
    return { q: (m, s0, s1, y0, y1, o, k, tone, fit) => { const a = f(s0, o), b = f(s1, o); quad(m, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], k, tone, fit); },
      b: (m, s0, s1, y0, y1, o0, o1, k, skip, tone) => { const a = f(s0, o0), b = f(s1, o1); box(m, Math.min(a[0], b[0]), Math.max(a[0], b[0]), y0, y1, Math.min(a[1], b[1]), Math.max(a[1], b[1]), k, skip, tone); } }; };
  const runs = (str, len) => { const r = str.split(" ").map((x) => [x[0], +x.slice(1)]), k = len / r.reduce((a, x) => a + x[1], 0); let s = 0; return r.map(([t, w]) => { const o = [t, s, s + w * k]; s += w * k; return o; }); };
  const cut = (s0, s1, holes) => holes.reduce((l, [a, b]) => l.flatMap(([p, q]) => b <= p || a >= q ? [[p, q]] : [[p, a], [b, q]].filter((x) => x[1] - x[0] > 0.05)), [[s0, s1]]);

  const DARK = "#2b3035", DARK2 = "#343a40", GRAY = "#78828c", FIN = "#aeb4ba", SLAB = "#a3a7aa", WHITE = "#dcdcd6", SEDUM = "#76804a", LAWN = "#5f7a3c", STEEL = "#aeb3b5";

  // ======== the tower ========
  const glassTone = (i, side) => { const t = i / 31, base = { s: 0.86, n: 0.7, e: 0.8, w: 0.92 }[side]; return base * (0.72 + 0.36 * t) * (0.86 + 0.28 * rnd()); };
  const pane = (W, s0, s1, i, side) => { const y0 = FLOORS[i], y1 = FLOORS[i + 1], r = rnd(), k = r < 0.04 ? "#dfe5e8" : r < 0.2 ? "#a9bdc9" : r < 0.5 ? "#a3bacb" : "#9ab4c8"; W.q("tower glass", s0, s1, y0, y1, 0, k, glassTone(i, side), true); };
  const facade = (side, at, from, len, pats, bal) => {      // bal: the stacks of recessed balconies, [start, end] along the wall, on floors 23-41
    const W = wall(side, at, from);
    ZONES.forEach(([a, b], z) => { const hole = z >= 2 ? bal : [];
      for (const [t, s0, s1] of runs(pats[z], len)) for (const [p, q] of cut(s0, s1, hole)) {
        if (t === "d") W.b("dark metal", p, q, FLOORS[a], FLOORS[b], -0.3, 0.12, DARK, "tb", 0.92 + 0.16 * rnd());
        else for (let i = a; i < b; i++) pane(W, p, q, i, side);
      }
      for (let i = a; i < b; i++) for (const [p, q] of cut(0.02, len - 0.02, hole)) W.b("dark metal", p, q, FLOORS[i] - 0.17, FLOORS[i] + 0.17, -0.1, i === a ? 0.2 : 0.15, DARK2, "");
    });
    for (const [t, s0, s1] of runs(pats[4], len)) if (t === "G") for (const [p, q] of cut(s0, s1, bal)) W.b("dark metal", p, q, H.top - 2.35, H.top - 2.27, 0.01, 0.05, DARK2, "");          // the tall top floor's extra bar
    W.b("dark metal", 0.01, len - 0.01, H.top - 0.21, H.top + 0.4, -0.45, 0.17, DARK, "");
    for (const [p, q] of bal) for (let i = 13; i < 32; i++) { const y0 = FLOORS[i], y1 = FLOORS[i + 1];
      W.b("gray metal", p, q, y0 - 0.12, y0 + 0.12, -1.65, 0.1, "#8a9096", ""); W.q("tower glass", p, q, y0 + 0.12, y1 - 0.12, -1.6, "#4c5d6c", 0.8, true);
      W.b("dark metal", p - 0.02, p + 0.06, y0, y1, -1.65, -0.02, DARK, "tb"); W.b("dark metal", q - 0.06, q + 0.02, y0, y1, -1.65, -0.02, DARK, "tb");
      W.q("clear glass", p, q, y0 + 0.2, y0 + 1.15, 0.02, "#9fb2bd"); W.b("dark metal", p, q, y0 + 1.13, y0 + 1.19, -0.01, 0.05, DARK, ""); }
    for (const [p, q] of bal) W.b("dark metal", p, q, FLOORS[32] - 0.5, FLOORS[32] - 0.2, -1.6, 0.1, DARK, "");
  };
  const LEN = T.e - T.w;
  box("dark metal", T.w + 1.75, T.e - 1.75, H.tower, H.roof, T.n + 1.75, T.s - 1.75, "#15181b", "tb");
  facade("s", T.s, T.w, LEN, SOUTH, [[35.2, 38.1]]); facade("n", T.n, T.e, LEN, NORTH, [[18, 20.9]]);
  facade("e", T.e, T.s, T.s - T.n, EAST, [[4.1, 6.6], [14.25, 16.7]]); seed = 1215516687;   // the seed: so a change to the east wall leaves every other random shade as it was
  // the west end: a glazed bay between two notches of corner balconies
  const bn = T.n + 1.9, bs = T.s - 1.9, WW = wall("w", T.bay, bn), bl = bs - bn;
  for (let i = 0; i < 32; i++) { const y0 = FLOORS[i], y1 = FLOORS[i + 1], n = 12;
    for (let j = 0; j < n; j++) pane(WW, bl * j / n, bl * (j + 1) / n, i, "w");
    WW.b("gray metal", 0.03, bl - 0.03, y0 - 0.14, y0 + 0.14, -0.1, 0.12, "#8f989f", "");
    for (const [side, at] of [["n", bn], ["s", bs]]) { const w2 = side === "n" ? wall("n", at, T.w) : wall("s", at, T.bay), y = side === "n" ? [T.n - 0.35, bn] : [bs, T.s + 0.35];
      w2.q("tower glass", 0, 2, y0, y1, 0, "#5d7486", glassTone(i, side), true);
      box("gray metal", T.bay - 0.4, T.w - 0.02, y0 - 0.12, y0 + 0.12, y[0], y[1], "#9aa0a5", "");                                                                   // balcony slab
      const edge = side === "n" ? y[0] + 0.05 : y[1] - 0.05;
      quad("clear glass", [T.bay - 0.35, y0 + 0.16, edge], [T.w - 0.05, y0 + 0.16, edge], [T.w - 0.05, y0 + 1.18, edge], [T.bay - 0.35, y0 + 1.18, edge], "#a9bcc6"); quad("clear glass", [T.bay - 0.35, y0 + 0.16, y[0] + 0.05], [T.bay - 0.35, y0 + 0.16, y[1] - 0.05], [T.bay - 0.35, y0 + 1.18, y[1] - 0.05], [T.bay - 0.35, y0 + 1.18, y[0] + 0.05], "#a9bcc6");
      box("gray metal", T.bay - 0.38, T.w - 0.03, y0 + 1.18, y0 + 1.23, edge - 0.03, edge + 0.03, STEEL, ""); box("gray metal", T.bay - 0.38, T.bay - 0.32, y0 + 1.175, y0 + 1.225, y[0] + 0.1, y[1] - 0.1, STEEL, "");
      const c = side === "n" ? [T.n + 0.02, bn] : [bs, T.s - 0.02];
      quad("dark metal", [T.w, y0, c[0]], [T.w, y0, c[1]], [T.w, y1, c[1]], [T.w, y1, c[0]], DARK, 1); }
  }
  box("gray metal", T.bay - 0.12, T.w + 0.3, H.top - 0.15, H.top + 0.36, bn - 0.04, bs + 0.04, "#7f8a93", "");
  box("dark metal", T.bay + 0.03, T.e - 0.02, H.tower - 0.5, H.tower - 0.02, T.n + 0.03, T.s - 0.03, "#3a3f44", "");                                                    // the soffit

  // ======== the roof ========
  box("concrete", T.bay + 0.1, T.e - 0.4, H.roof - 0.3, H.roof, T.n + 0.4, T.s - 0.4, WHITE, "nsewb");
  area("green", [[-27.8, -2.6], [-19.2, -2.6], [-19.2, 13.2], [-26, 13.2], [-26, 11.4], [-28.8, 11.4], [-28.8, -1], [-27.8, -1]], H.roof + 0.12, SEDUM, 0.12);
  box("concrete", -21.2, -19.3, H.roof + 0.1, H.roof + 0.45, 2.2, 5.2, WHITE);
  const mechWall = (u0, u1, v0, v1, skip) => box("dark metal", u0, u1, H.roof, H.mech, v0, v1, "#2a2e32", skip);
  mechWall(M.w, M.e, M.s - 0.3, M.s, "b"); mechWall(M.w, M.e, M.n, M.n + 0.3, "b"); mechWall(M.w, M.w + 0.3, M.n + 0.3, M.s - 0.3, "nsb"); mechWall(M.e - 0.3, M.e, M.n + 0.3, M.s - 0.3, "nsb"); mechWall(M.yard, M.yard + 0.3, M.n + 0.3, M.s - 0.3, "nsb");
  for (let u = M.w + 1.5; u < M.e; u += 1.5) { box("dark metal", u - 0.03, u + 0.03, H.roof, H.mech - 0.1, M.s, M.s + 0.04, "#1c1f22", "nb"); box("dark metal", u - 0.03, u + 0.03, H.roof, H.mech - 0.1, M.n - 0.04, M.n, "#1c1f22", "sb"); }
  for (const u of [-4, 1.6]) { box("dark glass", u, u + 2.3, 129.5, 131.6, M.s, M.s + 0.07, "#07090a", "nb"); for (let y = 129.7; y < 131.5; y += 0.3) box("dark metal", u, u + 2.3, y, y + 0.06, M.s + 0.07, M.s + 0.13, "#33383d", "n"); }
  const R0 = H.mech - 0.9;                                                                                                                       // the mechanical storey's own roof, inside its parapet
  box("concrete", M.w + 0.3, M.yard, R0 - 0.2, R0, M.n + 0.3, M.s - 0.3, WHITE, "nsewb"); area("green", [[M.w + 1.8, M.n + 1.8], [M.yard - 1.5, M.n + 1.8], [M.yard - 1.5, M.s - 1.7], [M.w + 1.8, M.s - 1.7]], R0 + 0.12, "#6f8a42", 0.12);
  const unit = (u, v, w, d, h, y = R0 + 0.12, k = "#c9ccca") => { box("gray metal", u - w / 2, u + w / 2, y, y + h, v - d / 2, v + d / 2, k); };
  const fan = (u, v, r, y) => { cyl("gray metal", u, v, r, y, y + 0.3, "#b7bbba", 16, r, false); cyl("dark metal", u, v, r * 0.93, y, y + 0.12, "#1b1e20", 16); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a), q = (l, w) => [u + c * l - s * w, y + 0.2, v + s * l + c * w]; quad("gray metal", q(0.1, 0.12 * r), q(r * 0.88, 0.2 * r), q(r * 0.88, -0.12 * r), q(0.1, -0.08 * r), "#d5d8d6"); } };
  box("gray metal", -5.4, 2.4, R0, H.house, 0.1, 8, "#32373b"); box("concrete", -5.2, 2.2, H.house, H.house + 0.05, 0.3, 7.8, WHITE);                                       // elevator house
  for (const [u, v] of [[-4.6, 1], [1.5, 1], [-4.6, 7], [1.5, 7]]) cyl("gray metal", u, v, 0.12, H.house + 0.05, H.house + 0.35, "#8d9190", 6);
  unit(-7.2, 5.3, 2.2, 6.2, 0.12, R0 + 0.12, WHITE); unit(-7.1, 6.6, 1.3, 1.6, 1.5, R0 + 0.24); cyl("gray metal", -7.1, 3.6, 0.75, R0 + 0.24, R0 + 1.5, "#bcc0bf"); unit(4.6, 6, 3, 2.8, 0.12, R0 + 0.12, WHITE); unit(4.6, 5.5, 1.8, 1, 1.1, R0 + 0.24); fan(4.2, 5.5, 0.4, R0 + 1.34); fan(5, 5.5, 0.4, R0 + 1.34);
  unit(-12, -0.7, 2.8, 2.4, 0.12, R0 + 0.12, WHITE); cyl("gray metal", -12, -0.8, 0.8, R0 + 0.24, R0 + 1.1, "#c6cac8"); unit(14.9, 5, 5.6, 4, 1.9, R0 + 0.12, "#d2d4d1"); unit(19.4, 3.6, 3.5, 0.7, 0.6, R0 + 0.12); 
  for (let i = 0; i < 3; i++) { unit(5 + i * 1.1, -1.6, 0.7, 1.8, 0.8); unit(5.6 + i * 1.2, 2.5, 0.8, 1.7, 0.8); } for (let i = 0; i < 7; i++) unit(13.6 + i * 0.9, 8.2, 0.6, 0.6, 0.18, R0 + 0.12, WHITE);
  for (const [u, v] of [[13.4, -1.2], [15.8, -0.8], [10, 0.4], [0.8, 9.4], [8.5, 9.1], [-14.6, 9.6]]) { cyl("gray metal", u, v, 0.16, R0 + 0.12, R0 + 0.9, "#a4a8a6", 7); unit(u + 0.7, v, 0.6, 0.5, 0.3, R0 + 0.12, WHITE); }
  box("concrete", M.yard + 0.3, M.e - 0.3, H.roof, H.roof + 0.05, M.n + 0.3, M.s - 0.3, "#8c8f8f", "nsewb"); unit(24.6, 3.8, 3.2, 8, 4.6, H.roof + 0.5, "#b9bdbb"); box("gray metal", 22.6, 26.6, H.roof + 0.05, H.roof + 0.5, -0.4, 8, "#7d8283"); fan(24.6, 2, 1.35, H.roof + 5.1); fan(24.6, 5.7, 1.35, H.roof + 5.1);
  for (const v of [-2.4, 9.9]) { cyl("gray metal", 23.2, v, 0.25, H.roof + 0.05, H.roof + 2.6, "#9da2a1", 8); cyl("gray metal", 25.8, v, 0.25, H.roof + 0.05, H.roof + 3.4, "#9da2a1", 8); }
  for (let u = -24; u < 30; u += 6) { box("concrete", u, u + 0.5, H.roof, H.roof + 0.5, T.s - 1.6, T.s - 1.1, "#b9bbb8"); box("concrete", u, u + 0.5, H.roof, H.roof + 0.5, T.n + 1, T.n + 1.5, "#b9bbb8"); }   // davit bases

  // ======== the amenity floor, open at the west end ========
  const AW = -21.5, a0 = H.deck, a1 = H.tower - 0.5;
  const amen = (side, at, from, len, door) => { const W = wall(side, at, from), n = Math.round(len / 1.5); for (let i = 0; i < n; i++) W.q("dark glass", len * i / n, len * (i + 1) / n, a0, a1, 0, i % 5 === 2 ? "#6f8378" : "#34434a", 0.8 + 0.4 * rnd());
    for (let i = 0; i <= n; i++) W.b("dark metal", len * i / n - 0.04, len * i / n + 0.04, a0, a1, 0, 0.09, DARK, "tb"); W.b("dark metal", 0, len, a0 + 3, a0 + 3.1, 0.01, 0.08, DARK, ""); if (door) for (const s of door) W.b("dark metal", s, s + 1.1, a0, a0 + 2.6, 0.1, 0.14, "#3d454a", ""); };
  amen("n", T.n + 1.5, T.e - 1, T.e - 1 - AW, [14.5, 33]); amen("s", T.s - 1.5, AW, T.e - 1 - AW, [4, 30]); amen("w", AW, T.n + 1.5, T.s - T.n - 3, [6]); amen("e", T.e - 1, T.s - 1.5, T.s - T.n - 3);
  for (let u = -14; u < 30; u += 7.6) for (const v of [T.n + 0.7, T.s - 0.7]) box("dark metal", u - 0.45, u + 0.45, a0, a1, v - 0.4, v + 0.4, "#2b3034", "tb");
  for (const v of [T.n + 1, 1, 7.4, T.s - 1]) cyl("gray metal", -28.6, v, 0.5, a0, a1, "#858d94", 16, 0.5, false);

  // ======== the podium ========
  const pN = wall("n", P.n, P.e), pS = wall("s", P.s, P.w), pW = wall("w", P.w, P.n), pE = wall("e", P.e, P.s), PL = P.e - P.w, PD = P.s - P.n;
  box("concrete", P.w, P.e, H.deck - 0.85, H.deck, P.n, P.s, SLAB, "t"); box("concrete", P.w, P.e, H.deck - 0.02, H.deck, P.n, P.s, "#b9bab5", "nsewb");
  box("concrete", P.w, P.e, H.slab, H.slabTop, P.n, P.s, "#c9cdce", "");
  box("dark metal", P.w + 0.9, P.e - 0.35, H.slabTop, H.deck - 0.85, P.n + 0.35, P.s - 0.9, "#1f2326", "tb");                                       // what shows in the slots
  // north: three rows of dark glass with narrow openings, then the blank sign panel
  const gE = 0.6, gW = 53.4, r0 = H.slabTop, rh = (H.deck - 0.85 - r0) / 3, bays = 72, bw = (gW - gE) / bays;
  for (let j = 0; j < 3; j++) { let s = 0; while (s < bays) { const n = Math.min(bays - s, 1 + Math.floor(rnd() * 3)), a = gE + s * bw, b = gE + (s + n) * bw; pN.q("dark glass", a, b, r0 + j * rh, r0 + (j + 1) * rh, 0, rnd() < 0.12 ? "#66757a" : "#41494e", 0.8 + 0.45 * rnd());
      if (s > 7 && rnd() < 0.62) { const h = rh * (rnd() < 0.5 ? 0.42 : 0.62), y = r0 + j * rh + (rnd() < 0.5 ? 0.05 : rh - h - 0.05); pN.b("dark glass", a, a + 0.62, y, y + h, 0, 0.03, "#050607", ""); }
      pN.b("dark metal", a - 0.025, a + 0.025, r0 + j * rh, r0 + (j + 1) * rh, 0.01, 0.1, "#14171a", "tb"); s += n; }
    if (j) pN.b("dark metal", gE, gW, r0 + j * rh - 0.03, r0 + j * rh + 0.03, 0.01, 0.07, "#14171a", ""); }
  pN.b("gray metal", 0, gE, r0, H.deck - 0.85, -0.35, 0.06, GRAY, "tb"); pN.b("gray metal", gW, gW + 0.35, r0, H.deck - 0.85, -0.35, 0.1, GRAY, "tb"); pN.b("gray metal", PL - 0.4, PL, r0, H.deck - 0.85, -0.9, 0.1, GRAY, "tb");
  pN.b("dark metal", gW + 0.35, PL - 0.4, r0, H.deck - 0.85, -0.35, 0.05, "#22344a", "tb");
  // west and south: a screen of fins between two open slots
  const fins = (W, a, b) => { W.b("gray metal", a, b, H.finLo, H.finHi, -0.6, -0.2, "#6d747b", ""); for (let s = a + 0.12; s < b - 0.1; s += 0.36) { W.q("gray metal", s, s + 0.15, H.finLo - 0.05, H.finHi + 0.05, 0.02, FIN, 0.93 + 0.12 * rnd()); W.b("gray metal", s, s + 0.15, H.finLo - 0.05, H.finHi + 0.05, -0.2, 0, "#8b9198", "tb"); } };
  fins(pW, 0.5, PD - 0.2); fins(pS, 0.2, PL - 0.9);
  for (const v of [-18.6, -9.8, -1, 7.8, 16.6]) for (const [y0, y1] of [[H.slabTop, H.finLo], [H.finHi, H.deck - 0.85]]) cyl("concrete", P.w + 0.75, v, 0.4, y0, y1, "#8e9498", 10, 0.4, false);
  pS.b("gray metal", PL - 0.8, PL + 0.03, 0, H.deck - 0.85, -2, 0.03, GRAY, "tb");
  // east (assumed): dark glass panels over a gray base
  for (let j = 0; j < 3; j++) for (let i = 0; i < 18; i++) pE.q("dark glass", 2.1 + i * (PD - 2.5) / 18, 2.1 + (i + 1) * (PD - 2.5) / 18, r0 + j * rh, r0 + (j + 1) * rh, 0, "#2f3539", 0.75 + 0.5 * rnd());
  for (let i = 0; i <= 18; i++) pE.b("dark metal", 2.1 + i * (PD - 2.5) / 18 - 0.03, 2.1 + i * (PD - 2.5) / 18 + 0.03, r0, H.deck - 0.85, 0.01, 0.08, "#14171a", "tb");
  pE.b("gray metal", 2, PD, 0, H.slab, -0.6, 0, GRAY, "tb"); for (const s of [8, 17, 26]) { pE.b("dark metal", s, s + 5, 4.6, 6.6, 0.01, 0.06, "#30363b", ""); for (let y = 4.8; y < 6.5; y += 0.25) pE.b("gray metal", s, s + 5, y, y + 0.06, 0.06, 0.12, "#5b646c", ""); }
  // the base, north: a gray wall, then a long glazed room set back under a canopy, and a covered terrace at the west
  pN.b("gray metal", 0, 6.6, 0, H.slab, -1.6, -0.05, "#8b95a0", "tb"); pN.b("gray metal", 6.6, 54, 7, H.slab, -1.6, -0.05, "#8b95a0", "");
  { const W = wall("n", P.n + 1.7, P.e), a = 6.6, b = 47, n = 30; for (let i = 0; i < n; i++) W.q("dark glass", a + (b - a) * i / n, a + (b - a) * (i + 1) / n, 0.5, 7, 0, i % 6 === 3 ? "#6f8f86" : "#27353a", 0.8 + 0.4 * rnd()); for (let i = 0; i <= n; i += 2) W.b("dark metal", a + (b - a) * i / n - 0.05, a + (b - a) * i / n + 0.05, 0.5, 7, 0.01, 0.12, DARK, "tb");
    W.b("dark metal", a, b, 0, 0.55, -0.2, 0.25, "#3b4248", ""); W.b("gray metal", a + 0.8, 47, 5.2, 5.6, 0.02, 2.3, "#6f7983", ""); W.b("dark metal", a + 0.4, 54, 5.9, 6.5, 0.02, 2, "#2f353a", ""); 
    W.b("concrete", 47, 54, 0, 0.6, -5, 1.6, "#8b8f90", ""); W.b("dark glass", 47, 54, 0.6, 7, -5.4, -5, "#1e282c", ""); W.b("matte", 48.4, 51.6, 0.6, 1.2, -2.6, -1.6, "#b9bab6", ""); W.b("matte", 48.4, 51.6, 1.2, 1.6, -2.6, -2.3, "#b9bab6", ""); cyl("concrete", P.e - 53.4, P.n + 1.2, 0.38, 0, H.slab, "#7f878d", 14, 0.38, false); }
  // the base, west: columns along the river, the wall set back behind them
  for (const v of [-18.6, -9.8, -1, 7.8, 16.6]) cyl("concrete", P.w + 1.5, v, 0.52, -0.6, H.slab, "#8f969b", 20, 0.52, false);
  { const W = wall("w", -25, -18.5), n = 20, L = 31.9; for (let i = 0; i < n; i++) W.q("dark glass", L * i / n, L * (i + 1) / n, 0.3, 4.4, 0, "#2b3a40", 0.8 + 0.4 * rnd()); for (let i = 0; i <= n; i++) W.b("dark metal", L * i / n - 0.04, L * i / n + 0.04, 0.3, 4.4, 0.01, 0.1, DARK, "tb");
    for (let i = 0; i < 16; i++) W.b("gray metal", i * 2 + 0.02, i * 2 + 1.98, 4.4, H.slab, -0.3, 0.12, "#59616a", "t", 0.92 + 0.16 * rnd()); W.b("concrete", 0, L, -0.6, 0.3, -0.3, 0.15, "#83888a", ""); }
  // the base, south: the entrance under a dark canopy, then service doors
  { const v0 = 13.5, W = wall("s", v0, -25), L = 31, n = 22; for (let i = 0; i < n; i++) { const lit = i > 6 && i < 18; W.q("dark glass", L * i / n, L * (i + 1) / n, 0, 5.2, 0, lit ? "#8d6f42" : "#2d3a40", 0.75 + 0.5 * rnd()); }
    for (let i = 0; i <= n; i++) W.b("dark metal", L * i / n - 0.05, L * i / n + 0.05, 0, 5.2, 0.01, 0.14, DARK, "tb"); W.b("dark metal", 0, L, 2.7, 2.82, 0.02, 0.12, DARK, ""); for (const s of [13, 15.2]) { W.b("dark metal", s, s + 0.06, 0.9, 1.9, 0.15, 0.22, STEEL, ""); W.b("dark metal", s - 1.1, s + 1.1, 2.55, 2.72, 0.13, 0.3, DARK, ""); }
    for (let i = 8; i < 18; i++) W.b("matte", L * i / n + 0.3, L * i / n + 0.42, 0.3, 4.9, 0.035, 0.07, "#f0c778", "");
    box("dark metal", -23.5, P.e - 0.8, 5.2, 6.9, 13.5, P.s - 1.1, "#2c3136", ""); box("gray metal", -23.55, P.e - 0.8, 6.9, 7, 13.5, P.s - 1.05, "#4a5157", "");
    box("gray metal", 6, 30, 0, 5.2, 16.2, 16.6, "#59616a", "tb"); for (const [a, b, h] of [[7.4, 13.4, 4.3], [15, 18.6, 3.6], [20.4, 26.6, 4.5]]) { box("gray metal", a, b, 0, h, 16.6, 16.66, "#8b9196", "n"); for (let y = 0.5; y < h; y += 0.5) box("gray metal", a, b, y, y + 0.04, 16.66, 16.69, "#5f676d", "n"); }
    box("concrete", 5.6, 6, 0, 5.2, 13.5, 18.4, "#7c8387", "tb"); for (const u of [-20.6, -13, -5.4, 2.2]) cyl("concrete", u, 17.4, 0.48, 0, 5.2, "#8f969b", 18, 0.48, false); }

  // ======== the deck ========
  const D = H.deck; 
  const rail = (pts, y, h, post = STEEL, step = 1.6) => pts.slice(1).forEach((b, i) => { const a = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / step)); quad("clear glass", [a[0], y + 0.08, a[1]], [b[0], y + 0.08, b[1]], [b[0], y + h, b[1]], [a[0], y + h, a[1]], "#a8c0bd");
    for (let j = 0; j < n; j++) { const u = a[0] + (b[0] - a[0]) * j / n, v = a[1] + (b[1] - a[1]) * j / n; box("gray metal", u - 0.03, u + 0.03, y, y + h, v - 0.03, v + 0.03, post, "tb"); }
    const c = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]); c ? box("gray metal", Math.min(a[0], b[0]), Math.max(a[0], b[0]), y + h, y + h + 0.05, a[1] - 0.04, a[1] + 0.04, STEEL, "") : box("gray metal", a[0] - 0.04, a[0] + 0.04, y + h + 0.005, y + h + 0.055, Math.min(a[1], b[1]), Math.max(a[1], b[1]), STEEL, ""); });
  rail([[P.w + 0.25, T.s - 2], [P.w + 0.25, P.s - 0.25], [-20.3, P.s - 0.25]], D, 1.15); rail([[P.w + 0.25, T.s - 2], [P.w + 0.25, P.n + 0.25], [P.e - 0.25, P.n + 0.25], [P.e - 0.25, T.n]], D, 1.15);
  const lawn = (u0, u1, v0, v1, k = LAWN, h = 0.18) => box("green", u0, u1, D, D + h, v0, v1, k);
  // the mound at the west end of the lawn
  { const a = [-25.2, -17.8], b = [-17.6, -8], c = [-20, -14.5], q = [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]], y = D + 0.18; lawn(a[0], b[0], a[1], b[1]); q.forEach((e, i) => { const f = q[(i + 1) % 4]; quad("green", [f[0], y, f[1]], [e[0], y, e[1]], [c[0], y + 1.1, c[1]], [c[0], y + 1.1, c[1] + 0.01], "#65803f"); }); }
  lawn(-15.8, -5, -17.8, -8, "#667a3e"); box("concrete", -17.4, -16, D, D + 0.06, P.n + 0.6, T.n + 1, "#5c6165"); box("dark metal", -4.8, -3.6, D, D + 0.7, -17.8, -8, "#4a4035"); 
  box("concrete", 0.6, 16.6, D, D + 0.1, -19, -12.8, "#cfcfca"); box("matte", 1.1, 16.1, D + 0.1, D + 0.13, -18.5, -13.3, "#2f6f86"); box("concrete", 2, 3.6, D, D + 0.05, -12.5, -6.6, "#5c6165");
  const lounger = (u, v, alongU, k = "#e4e4de") => { const w = alongU ? 1.9 : 0.65, d = alongU ? 0.65 : 1.9; box("matte", u - w / 2, u + w / 2, D + 0.22, D + 0.34, v - d / 2, v + d / 2, k, ""); box("dark metal", u - w * 0.4, u + w * 0.4, D, D + 0.22, v - d * 0.4, v + d * 0.4, "#50565a", "tb"); if (alongU) box("matte", u + 0.55, u + 0.95, D + 0.34, D + 0.62, v - d / 2, v + d / 2, k); else box("matte", u - w / 2, u + w / 2, D + 0.34, D + 0.62, v - 0.95, v - 0.55, k); };
  for (let i = 0; i < 7; i++) { lounger(18.4, -18.6 + i * 0.95, true); lounger(21.3, -18.6 + i * 0.95, true); if (i < 6) lounger(-1.4, -18.4 + i * 0.95, true); if (i < 8) lounger(17.6 + i * 1, -10.8, false); }
  for (let i = 0; i < 4; i++) { const u = 5 + i * 3; box("timber", u, u + 1.9, D + 2.25, D + 2.4, -12, -9.9, "#5b4334", ""); for (const [x, z] of [[0.08, -11.9], [1.8, -11.9], [0.08, -10], [1.8, -10]]) box("dark metal", u + x - 0.05, u + x + 0.05, D, D + 2.25, z - 0.05, z + 0.05, DARK, "tb"); box("matte", u + 0.2, u + 1.7, D, D + 0.45, -11.8, -10.2, "#d8d6cc"); }
  lawn(4.4, 25.6, -9.4, -7.4, "#5b7038", 0.3); box("timber", 24, 24.9, D, D + 0.5, -19, -13.4, "#8a5d3d"); lawn(-3, 1, -9.6, -7.6, "#5b7038", 0.3);
  // pergola at the east end
  for (let u = 27.3; u <= 30.1; u += 0.35) box("timber", u, u + 0.12, D + 2.8, D + 3, -16.4, -7.6, "#6b4734", ""); for (const v of [-16.2, -12, -7.9]) { box("timber", 27.2, 30.3, D + 2.6, D + 2.8, v - 0.08, v + 0.08, "#5a3a2a", ""); for (const u of [27.3, 30.1]) box("timber", u - 0.08, u + 0.08, D, D + 2.6, v - 0.08, v + 0.08, "#5a3a2a", "tb"); } box("timber", 27.8, 29.6, D + 0.7, D + 0.8, -15.4, -8.8, "#7a5440", ""); box("dark metal", 28.4, 29, D, D + 0.7, -15, -9.2, DARK, "tb");
  const sofa = (u, v, w, d) => { box("matte", u, u + w, D, D + 0.42, v, v + d, "#6d7276"); box("matte", u, u + w, D + 0.42, D + 0.75, v, v + 0.25, "#6d7276"); };
  for (const [u, v] of [[-29.4, -17.8], [-29.4, -11.4], [-28.6, 16.2]]) { sofa(u, v, 2.8, 0.85); sofa(u, v + 2.6, 2.8, 0.85); box("concrete", u + 0.7, u + 2.1, D, D + 0.4, v + 1.3, v + 2.1, "#8c8f90"); }
  // the long south terrace: green roof, a line of pavers
  lawn(-19.8, 18.2, 15.6, 19.2, "#837f55", 0.12); for (let i = 0; i < 44; i++) box("concrete", -19.2 + i * 0.85, -18.65 + i * 0.85, D + 0.12, D + 0.17, 17.7, 18.3, WHITE); lawn(18.6, 30, 15.6, 19.6, "#78833f", 0.14); box("concrete", -20.6, -20.1, D, D + 0.9, 15.4, 19.9, "#a9acab");
  const tuft = (u, v, y, h, k) => cyl("foliage", u, v, h * 0.42, y, y + h, k, 5, 0, false);
  for (let i = 0; i < 26; i++) tuft(5 + i * 0.8, -8.4 + rnd() * 0.6, D + 0.3, 0.7 + rnd() * 0.5, rnd() < 0.4 ? "#b39a62" : "#7c8a4b"); for (let i = 0; i < 12; i++) tuft(-4.2, -17.4 + i * 0.8, D + 0.7, 0.6 + rnd() * 0.4, "#a8935f");

  // ======== the ground ========
  if (site) {
    // heights here are from the court too: Wells St is h 1.65, so Polk St climbs to it
    const lift = (u) => u <= 5 ? 0 : u <= 31 ? (u - 5) / 26 * 0.3 : 0.3 + (u - 31) / 14 * 0.25, W0 = WATER - COURT;
    // river wall, north to south, then the land behind it
    const bank = [[-41.2, -30], [-38.6, -8], [-33.6, 21.2]];
    area("green", [...bank, [-33.6, 41], [3.2, 41], [3.2, 33.6], [45, 33.6], [45, -30]], -0.9, "#6d5a44");
    bank.concat([[-33.6, 41]]).slice(1).forEach((b, i) => { const a = bank[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / 0.9); for (let j = 0; j < n; j++) { const p = (t, o) => [a[0] + (b[0] - a[0]) * t - o, a[1] + (b[1] - a[1]) * t], s = j % 2 ? 0.28 : 0, A = p(j / n, s), C = p((j + 1) / n, s); quad("gray metal", [A[0], W0 - 0.3, A[1]], [C[0], W0 - 0.3, C[1]], [C[0], -0.75, C[1]], [A[0], -0.75, A[1]], "#7a4630", 0.8 + 0.3 * rnd()); const E = p((j + 1) / n, 0.28 - s); quad("gray metal", s ? [C[0], W0 - 0.3, C[1]] : [E[0], W0 - 0.3, E[1]], s ? [E[0], W0 - 0.3, E[1]] : [C[0], W0 - 0.3, C[1]], s ? [E[0], -0.75, E[1]] : [C[0], -0.75, C[1]], s ? [C[0], -0.75, C[1]] : [E[0], -0.75, E[1]], "#6b3d2a"); }
      quad("concrete", [a[0] - 0.4, -0.75, a[1]], [b[0] - 0.4, -0.75, b[1]], [b[0] + 0.5, -0.75, b[1]], [a[0] + 0.5, -0.75, a[1]], "#8a5a42"); });
    // riverwalk, passing under the podium's edge
    area("concrete", [[-33.4, -30], [-27.2, -30], [-26.4, -20.6], [-26.4, 21], [-31.4, 21], [-32.6, 0], [-33.2, -12]], -0.32, "#b9b4a8", 0.6);
    // two timber platforms on the river, with rails
    const plat = (u0, u1, v0, v1, y) => { box("timber", u0, u1, y - 0.3, y, v0, v1, "#85776b", ""); for (let v = v0 + 0.6; v < v1; v += 2.6) cyl("concrete", u0 + 0.6, v, 0.18, W0 - 0.3, y - 0.3, "#6d6a64", 8, 0.18, false); };
    plat(-41.4, -33.3, -21.6, -11.6, -0.14); plat(-39, -20.4, 21.6, 34.4, -0.02);
    const rRail = (pts, y) => pts.slice(1).forEach((b, i) => { const a = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(l / 1.9), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l; quad("clear glass", [a[0], y + 0.1, a[1]], [b[0], y + 0.1, b[1]], [b[0], y + 1.02, b[1]], [a[0], y + 1.02, a[1]], "#8b8f90");
      for (let j = 0; j <= n; j++) { const u = a[0] + (b[0] - a[0]) * j / n, v = a[1] + (b[1] - a[1]) * j / n; box("gray metal", u - 0.04, u + 0.04, y - 0.05, y + 1.05, v - 0.04, v + 0.04, STEEL, "tb"); }
      const q = (p, o, h) => [p[0] - dz * o, y + h, p[1] + dx * o]; quad("timber", q(a, 0.07, 1.12), q(b, 0.07, 1.12), q(b, -0.07, 1.12), q(a, -0.07, 1.12), "#a98d6c"); quad("timber", q(a, 0.07, 1.05), q(b, 0.07, 1.05), q(b, 0.07, 1.12), q(a, 0.07, 1.12), "#8d7355"); quad("timber", q(b, -0.07, 1.05), q(a, -0.07, 1.05), q(a, -0.07, 1.12), q(b, -0.07, 1.12), "#8d7355"); });
    rRail([[-33.4, -21.5], [-41.3, -21.5], [-41.3, -11.7], [-33.4, -11.7]], -0.14); rRail([[-31.6, 21.7], [-38.9, 21.7], [-38.9, 34.3], [-20.6, 34.3]], -0.02); rRail([[-33.1, -11.2], [-32.5, 0], [-31.3, 20.8]], -0.32);
    // entrance court, planter wall, Polk St and its sidewalk
    area("concrete", [[-26.4, 13.2], [5.8, 13.2], [5.8, 21], [-26.4, 21]], 0, "#7d7f80", 0.5); area("concrete", [[-20.2, 21], [3, 21], [3, 34.4], [-20.2, 34.4]], -0.04, "#6c6f71", 0.6);
    for (let i = 1; i < 6; i++) box("concrete", -20.2 + i * 3.8, -20.1 + i * 3.8, -0.04, -0.025, 21.1, 34.3, "#56595b", "nsewb");
    box("concrete", -20.4, -19.4, -0.3, 0.75, 22.6, 33.6, "#cfccc2"); box("green", -20.25, -19.55, 0.75, 0.8, 22.8, 33.4, "#77824a");
    const strip = (m, u0, u1, v0, v1, dy, k) => area(m, [[u0, v0, lift(u0) + dy], [31, v0, lift(31) + dy], [u1, v0, lift(u1) + dy], [u1, v1, lift(u1) + dy], [31, v1, lift(31) + dy], [u0, v1, lift(u0) + dy]], 0, k, 0.5);
    strip("concrete", 5.8, 45, 16.4, 24.8, 0, "#c4c1b8"); strip("concrete", 3.4, 45, 24.95, 31.2, -0.14, "#64676a"); strip("concrete", 3.4, 45, 31.35, 33.4, 0, "#c0bdb4"); strip("concrete", 3.4, 45, 24.8, 24.95, 0.02, "#a9a79f"); strip("concrete", 3.4, 45, 31.2, 31.35, 0.02, "#a9a79f");
    for (let u = 8; u < 45; u += 3) box("concrete", u, u + 0.03, lift(u) + 0.004, lift(u) + 0.012, 18.6, 24.7, "#8f8d86", "nsewb");
    area("green", [[3.2, 21], [5.7, 21], [5.7, 24.7], [3.2, 24.7]], 0.12, "#6b7c42", 0.4);
    for (let i = 0; i < 5; i++) cyl("gray metal", -22 + i * 1.5, 20.6, 0.09, 0, 0.95, STEEL, 10);                                                       // bollards
    // south planting with its curved walk
    area("green", [[-20, 34.6], [3, 34.6], [3, 41], [-33.4, 41], [-33.4, 34.6]], -0.1, "#6f8346", 0.6);
    { const c = [[-26, 34.6], [-24.6, 38], [-21, 39.6], [-13, 39.4], [-6, 39.6], [0, 38], [2.2, 34.6]]; c.slice(1).forEach((b, i) => { const a = c[i], n = (j) => { const p = c[Math.max(0, j - 1)], q = c[Math.min(c.length - 1, j + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / l * 0.95, (q[0] - p[0]) / l * 0.95]; }, A = n(i), Z = n(i + 1); area("concrete", [[a[0] + A[0], a[1] + A[1]], [b[0] + Z[0], b[1] + Z[1]], [b[0] - Z[0], b[1] - Z[1]], [a[0] - A[0], a[1] - A[1]]], -0.03, "#d3d0c6"); }); }
    // east side: lawn on a low wall, the paved way, the vent house
    box("concrete", 31.6, 38.2, -0.3, 0.85, -12.6, 11, "#a9a79f"); box("green", 31.8, 38, 0.85, 0.95, -12.4, 10.8, "#4f7a35"); area("concrete", [[31, 11.2, 0.3], [38.2, 11.2, 0.45], [38.2, 16.4, 0.45], [31, 16.4, 0.3]], 0, "#c0bdb4", 0.4);
    box("concrete", 31.7, 35.3, -0.3, 3, -20.8, -12.8, "#8f959a"); for (const v of [-18.9, -16.9]) for (const u of [32.8, 34.3]) cyl("dark metal", u, v, 0.5, 3, 3.25, "#33393d", 12); box("gray metal", 32, 35, 3, 3.5, -15.6, -13.2, "#a7acae");
    // north: planted slope with boulders and a path
    area("green", [[-26.2, -30], [45, -30], [45, -21.4], [36, -21.4], [31, -20.6], [-26.2, -20.6]], 0.42, "#5e4c3a", 1.3);
    area("concrete", [[38.6, -29.9], [41, -29.9], [41, 16.2], [38.6, 16.2]], 0.56, "#cbc8be", 0.5); area("green", [[41.2, -21], [45, -21], [45, 16.2], [41.2, 16.2]], 0.6, "#6d8145", 1.4);
    const rock = (u, v, y, s) => { const n = 6, a0 = rnd() * 6, q = Array.from({ length: n }, (_, i) => { const a = a0 + i / n * 2 * Math.PI, r = s * (0.75 + 0.4 * rnd()); return [u + Math.cos(a) * r * 1.35, v - Math.sin(a) * r]; }), h = s * (0.5 + 0.35 * rnd()), k = rnd() < 0.5 ? "#c2b9a5" : "#aaa395"; q.forEach((p, i) => { const r = q[(i + 1) % n], z = (w) => [u + (w[0] - u) * 0.7, y + h, v + (w[1] - v) * 0.7]; quad("matte", [p[0], y - 0.15, p[1]], [r[0], y - 0.15, r[1]], z(r), z(p), k, 0.85); tri("matte", [u, y + h, v], z(p), z(r), [0, 1, 0], [0, 0], [1, 0], [0, 1], [k, 1]); }); };
    for (let i = 0; i < 46; i++) rock(-2 + rnd() * 25, -23.6 + rnd() * 1.6, 0.42, 0.35 + rnd() * 0.5); for (let i = 0; i < 16; i++) rock(-25.4 + rnd() * 4, -29 + rnd() * 6, 0.42, 0.5 + rnd() * 0.7); for (let i = 0; i < 14; i++) rock(-40 + rnd() * 6, -23.6 + rnd() * 1.4, -0.9, 0.4 + rnd() * 0.4);
    // plants: several-stemmed small trees, shrubs, grasses
    const ico = new THREE.IcosahedronGeometry(1, 1).attributes.position;
    const blob = (u, v, y, r, k) => { const t = 0.85 + 0.3 * rnd(), a = rnd() * 6, c = Math.cos(a), s = Math.sin(a), pt = (i) => { const x = ico.getX(i), yy = ico.getY(i), z = ico.getZ(i), w = 1 + 0.16 * Math.sin(x * 7 + z * 5 + yy * 6 + a); return [u + (x * c - z * s) * r * w, y + yy * r * 0.8 * w, v + (x * s + z * c) * r * w]; };
      for (let i = 0; i < ico.count; i += 3) { const A = pt(i), Z = pt(i + 1), Q = pt(i + 2), e = [Z[0] - A[0], Z[1] - A[1], Z[2] - A[2]], f = [Q[0] - A[0], Q[1] - A[1], Q[2] - A[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n); tri("foliage", A, Z, Q, n.map((x) => x / l), [0, 0], [1, 0], [0, 1], [k, t * (0.85 + 0.3 * rnd())]); } };
    const tree = (u, v, y, h, tint) => { const k = "#" + new THREE.Color(tint).lerp(new THREE.Color("#5a5f45"), 0.45).getHexString(); for (let i = 0; i < 4; i++) { const a = i * 1.57 + rnd(), x = u + Math.cos(a) * 0.2, z = v + Math.sin(a) * 0.2, X = u + Math.cos(a) * h * 0.2, Z = v + Math.sin(a) * h * 0.2; for (const [p, q] of [[0.05, 0], [0, 0.05]]) { quad("matte", [x - p, y - 0.1, z - q], [x + p, y - 0.1, z + q], [X + p, y + h * 0.6, Z + q], [X - p, y + h * 0.6, Z - q], "#5a4a3c"); quad("matte", [x + p, y - 0.1, z + q], [x - p, y - 0.1, z - q], [X - p, y + h * 0.6, Z - q], [X + p, y + h * 0.6, Z + q], "#5a4a3c"); } for (let b = 0; b < 3; b++) blob(X + (rnd() - 0.5) * h * 0.32, Z + (rnd() - 0.5) * h * 0.32, y + h * (0.5 + 0.38 * rnd()), h * (0.1 + 0.06 * rnd()), k); } blob(u, v, y + h * 0.84, h * 0.17, k); };
    for (const [u, v, y, h, k] of [[-24.6, 23.2, -0.9, 5, "#8a8f3e"], [-22.6, 22.4, -0.9, 4.4, "#7f8c40"], [-12, -27.4, 0.42, 5.5, "#6c8443"], [-4, -28.2, 0.42, 5, "#758a45"], [8, -27.6, 0.42, 5.6, "#64803f"], [20, -27.2, 0.42, 5.2, "#6f8643"], [30, -26.4, 0.42, 5, "#66803e"], [43, -12, 0.6, 5.4, "#5f7c3c"], [43, 0, 0.6, 5, "#6b8442"], [43, 11, 0.6, 5.2, "#64803f"], [4.5, 22.8, 0.12, 4.6, "#6f8643"], [-15, 36.6, -0.1, 4.6, "#6b8442"], [-4, 36.8, -0.1, 4.8, "#728845"], [-36, -3, -0.9, 3.6, "#6f8445"]]) tree(u, v, y, h, k);
    for (let i = 0; i < 90; i++) { const z = Math.floor(i / 30); const [u, v, y] = z === 0 ? [-36.4 + (i % 30) * 0.12 + rnd() * 1.6, -10 + (i % 30) * 0.98, -0.9] : z === 1 ? [-24 + (i % 30) * 2.2, -26.6 + rnd() * 1.8, 0.42] : [-18 + rnd() * 18, 35.4 + rnd() * 1.6, -0.1]; if (z === 0 && u < -35.5 + (v + 8) * 0.17) continue; rnd() < 0.35 ? blob(u, v, y + 0.35, 0.5 + rnd() * 0.3, rnd() < 0.5 ? "#6a7d40" : "#8a6a4a") : tuft(u, v, y, 0.7 + rnd() * 0.6, rnd() < 0.5 ? "#8e8b52" : "#6f7f45"); }
    for (let i = 0; i < 14; i++) tuft(-19.9, 23.2 + i * 0.75, 0.8, 0.45 + rnd() * 0.25, "#93905a");
    for (const [u, v, y] of [[-27, -24, -0.32], [6.6, 24.2, 0.02], [24, 24.2, 0.2], [-19, 33.8, -0.04]]) { cyl("dark metal", u, v, 0.07, y, y + 4.4, DARK, 8); box("dark metal", u - 0.35, u + 0.35, y + 4.4, y + 4.52, v - 0.12, v + 0.12, DARK, ""); }   // lamps
  }

  // ======== meshes: from heights above the court to heights above Wells St ========
  for (const name of Object.keys(B)) { const b = B[name]; if (!b.p.length) continue; const geo = new THREE.BufferGeometry();
    for (let i = 1; i < b.p.length; i += 3) b.p[i] += COURT;
    geo.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2)); geo.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3));
    const m = new THREE.Mesh(geo, mats[name]); m.name = name; m.castShadow = name !== "clear glass"; m.receiveShadow = true; g.add(m); }
  return g;
}
