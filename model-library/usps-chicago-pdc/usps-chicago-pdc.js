// USPS Chicago Central Processing & Distribution (the Cardiss Collins plant), 433 W Harrison St, Chicago: the mail plant that took
// over from the Old Main Post Office, on a deck over Union Station's south tracks between Canal St and the river.
// For the cab-ride film's aerials and Chicago Cityscape's Development Map. First version, December 28, 2026: about 50,000 triangles, 28 materials.
//
// What it draws:
//   - The main block's roofs at three levels, the penthouses, the cooling tower, the two trussed wells, patches, pads and vents.
//   - Harrison St: the buff office tower on its open arcade, the long curve of blue-green glass over round columns, the white canopy on
//     yellow steel frames, the stepped spine behind them, the raised terrace with its planter walls and steps.
//   - Canal St: banded precast with a ribbon window over two open decks crossed by big yellow-brown trusses, on a solid base.
//   - The river side: the truck dock with the same trusses, the yard, trailers, lawn and bank. The south truck court and its gate canopy.
//
// Where the numbers come from (sources: usps-chicago-pdc.md). y = 0 is 183.56 m NAVD88, the street at Canal St.
//   - Measured: the outline, OpenStreetMap way 116032542; roof heights, 2022 Cook County LiDAR (+-0.2 m); every roof line, penthouse
//     and trailer, Cook County's 2025 orthophoto (+-0.5 m).
//   - Scaled from photos, about +-0.5 m: the tower's bay (3.1 m), floors (4.3 m), windows, louvers and arcade; the bands, decks and
//     trusses on Canal St and the river side; the canopy's frames; the terrace walls.
//   - From Steven Vance's photos of the river side and from above, 2022-26: the dock's set-back lower level, the south wall's decks and ribbon window, the
//     blank banded walls, the truck entrance, the court's wall with its openings, the bank. The ground there: LiDAR every 3 x 5 m.
// Assumed: the southwest block's walls; what's behind the arcade's glass; the undercroft's piers; planting; light poles; grime.
// Option depth: how far below the street to draw the river side (yard 5.8 m down, river wall to 7.6 m; default all of it). On a flat map, lift
//   the model 2.76 m (Canal St is raised) and pass depth: 2.76, so nothing is drawn under the map.
// Left out: lettering and logos; the undercroft. The tracks run through it about 6 m below the street and come out south of the truck
//   court, so no ground is drawn under the plant or south of the court.
//
//   import { buildUspsChicagoPdc } from "./usps-chicago-pdc.js";
//   scene.add(buildUspsChicagoPdc({ THREE, origin: [lon, lat], parking: true }));   // parking: false leaves out the trailers, their lines and light poles
//
// Coordinates are local meters, x east, z south, y up, from the origin ([lon, lat]; by default the building's center).
export const USPS_CHICAGO_PDC_CENTRE = [-87.6378567, 41.8732317];
const C0 = USPS_CHICAGO_PDC_CENTRE, KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
// everything the model draws, yard and river bank included: [west, south, east, north]
export const USPS_CHICAGO_PDC_BBOX = [C0[0] - 122 / kx(C0[1]), C0[1] - 150 / KY, C0[0] + 178 / kx(C0[1]), C0[1] + 126 / KY].map((v) => +v.toFixed(6));

// OpenStreetMap ways 116032542 (the building) and 1229167772 (the gate canopy), which this replaces
const OSM_RINGS = [[[-87.6391506,41.8742545],[-87.638885,41.8742595],[-87.6388823,41.8742425],[-87.6385778,41.8742775],[-87.6385725,41.8741936],[-87.6383847,41.8742096],[-87.6383868,41.8742785],[-87.6382379,41.874268],[-87.6380582,41.874251],[-87.6379562,41.8742365],[-87.6369811,41.8743151],[-87.6369803,41.8742269],[-87.637031,41.8742253],[-87.6370269,41.874132],[-87.6368636,41.8741357],[-87.6367951,41.8741357],[-87.636794,41.8741037],[-87.6366575,41.8741053],[-87.636651,41.8737878],[-87.6364977,41.8737895],[-87.6364704,41.8729674],[-87.6364678,41.8728904],[-87.6364996,41.8728902],[-87.6366088,41.8728897],[-87.6367535,41.872889],[-87.6367403,41.8724907],[-87.6368983,41.8724899],[-87.6368894,41.8723814],[-87.6368859,41.8721937],[-87.6370798,41.8721883],[-87.637083,41.8722354],[-87.6372513,41.872232],[-87.6372483,41.8721834],[-87.6373623,41.8721805],[-87.6373899,41.8721798],[-87.6376373,41.8721757],[-87.6391922,41.8721483],[-87.6392457,41.873892],[-87.6391424,41.873892],[-87.6391506,41.8742545]],
  [[-87.637152,41.8719884],[-87.637158,41.872148],[-87.6370499,41.8721501],[-87.6370441,41.8719906],[-87.637152,41.8719884]]];
export function uspsChicagoPdcBuildingFootprints(origin = C0) {
  return OSM_RINGS.map((r) => r.flatMap(([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KY]));
}
export const uspsChicagoPdcSite = uspsChicagoPdcBuildingFootprints;

// ---- plan, in the building's own frame: u across (east), v along (south), turned 1.32 degrees from the compass ----
const TURN = 1.32 * Math.PI / 180, CT = Math.cos(TURN), ST = Math.sin(TURN);
// Q: a point read off the orthophoto overlay (3.96 pixels a meter, the center at 750, 750)
const Q = (px, py) => { const x = (px - 750) / 3.96, z = (py - 750) / 3.96; return [x * CT - z * ST, x * ST + z * CT]; };
const W = -113.4, MW = -87.4, ME = 63.5, E = 90.6, DE = 114.1, N = -76, SP = -67.5, MS = 95.5, S = 117.7;
const H = { main: 20.9, west: 16.4, east: 16.3, south: 16.2, sw: 16.6, dock: 12.1, spineW: 29.3, spineM: 25.0, spineE: 20.8, top: 43.3, ledge: 37.8, bay: 24.9, podA: 25.0, podB: 20.6, low: 12.2, pent: 26.5,
  arc: 5.6, sill: 7.9, terr: 1.1 };                                                              // the arcade's ceiling, the foot of the curved glass, the terrace

export function buildUspsChicagoPdc({ THREE, origin = C0, parking = true, depth = 7.6 }) {
  const g = new THREE.Group(); g.name = "usps-chicago-pdc";
  g.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY); g.rotation.y = TURN;
  let seed = 41; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const tex = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const grime = (c, w, h, n, a, l = 9) => { for (let i = 0; i < n; i++) { c.fillStyle = rnd() < 0.6 ? "rgba(50,40,30," + a * rnd() + ")" : "rgba(255,248,235," + a * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * l); } };
  const buffTex = tex(512, 256, (c, w, h) => { c.fillStyle = "#d0c1ac"; c.fillRect(0, 0, w, h); c.fillStyle = "rgba(120,100,85,0.10)"; c.fillRect(0, 0, w / 2, h / 2); grime(c, w, h, 1500, 0.1, 24);
    c.fillStyle = "#857564"; for (const y of [0, 0.5]) c.fillRect(0, y * h, w, 3); c.fillRect(0, 0, 3, h); c.fillRect(w / 2, 0, 2, h); });                                              // panels 3 x 1.2 m
  const stripeTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#cfcac2"; c.fillRect(0, 0, w, h); c.fillStyle = "#98928b"; for (let i = 0; i < 4; i++) c.fillRect(0, i * 64 + 34, w, 30); grime(c, w, h, 500, 0.1, 16); c.fillStyle = "#847e78"; c.fillRect(0, 0, 2, h); });   // 6 x 6 m
  const louvTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#b1adab"; c.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) { c.fillStyle = "#77736f"; c.fillRect(0, i * 16, w, 6); c.fillStyle = "#cbc7c4"; c.fillRect(0, i * 16 + 9, w, 2); } });
  const glassTex = tex(512, 128, (c, w, h) => { for (let i = 0; i < 8; i++) { const l = c.createLinearGradient(0, 0, 0, h), k = i % 8 === 2 || i % 8 === 5 ? 1 : 0; l.addColorStop(0, k ? "#3f5c5e" : "#6f9ba3"); l.addColorStop(0.7, k ? "#527274" : "#8ab0b6"); l.addColorStop(1, "#1f3331"); c.fillStyle = l; c.fillRect(i * 64, 0, 64, h); }
    c.fillStyle = "#1c3532"; for (let i = 0; i < 16; i++) c.fillRect(i * 32 - 1, 0, 3, h); c.fillRect(0, h * 0.8, w, 3); });                                                       // 8 bays
  // the curtain wall: two courses a floor, clear glass over a dark spandrel, panels 1.5 m wide
  const greenTex = tex(512, 256, (c, w, h) => { for (let i = 0; i < 8; i++) { const k = rnd(), l = c.createLinearGradient(0, 0, 0, 136); l.addColorStop(0, k < 0.5 ? "#a3c3c9" : "#86adb5"); l.addColorStop(1, k < 0.5 ? "#7ea3aa" : "#6b929a"); c.fillStyle = l; c.fillRect(i * 64, 0, 64, 136); c.fillStyle = k < 0.5 ? "#5a7277" : "#4e666b"; c.fillRect(i * 64, 136, 64, 120); }
    c.fillStyle = "#1a3633"; for (let i = 0; i < 8; i++) c.fillRect(i * 64, 0, 4, h); for (const y of [0, 134]) c.fillRect(0, y, w, 5); });                                          // 12 x 4.3 m
  const RU0 = -115, RUW = 232, RV0 = -118, RVH = 238;
  const roofTex = tex(1024, 1024, (c, w, h) => { const X = (u) => (u - RU0) / RUW * w, Y = (v) => (v - RV0) / RVH * h, k = w / RUW;
    c.fillStyle = "#a39d8b"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5200; i++) { const a = rnd(); c.fillStyle = a < 0.4 ? "rgba(168,138,100," + 0.13 * rnd() + ")" : a < 0.75 ? "rgba(92,95,86," + 0.13 * rnd() + ")" : "rgba(205,200,184," + 0.16 * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 7, 4 + rnd() * 42); }
    c.strokeStyle = "rgba(70,72,64,0.6)"; c.lineWidth = 1.3; const line = (a, b) => { c.beginPath(); c.moveTo(X(a[0]), Y(a[1])); c.lineTo(X(b[0]), Y(b[1])); c.stroke(); };
    line(Q(805, 480), Q(826, 1125)); line(Q(306, 968), Q(1005, 945));                                                                                // expansion joints
    const pad = (x0, y0, x1, y1) => { const [a, b] = Q(x0, y0), [d, e] = Q(x1, y1); c.fillStyle = "rgba(98,108,103,0.55)"; const L = Math.hypot(d - a, e - b), n = Math.max(1, Math.round(L / 1.7)); for (let i = 0; i < n; i++) c.fillRect(X(a + (d - a) * i / n) - 0.8 * k, Y(b + (e - b) * i / n) - 0.8 * k, 1.45 * k, 1.45 * k); };   // walkway pads
    for (const p of [[566, 560, 576, 900], [570, 562, 940, 552], [943, 480, 953, 835], [880, 840, 1195, 828], [880, 845, 888, 1110], [320, 1032, 880, 1012], [500, 940, 640, 936], [302, 540, 318, 1130], [500, 1213, 820, 1206], [1187, 520, 1200, 890]]) pad(...p);
    // the drains, each with a dark patch and a faint fan of dirt
    for (const [x, y, r] of [[572, 617, 5], [694, 612, 5], [928, 605, 4], [577, 704, 5], [697, 700, 6], [932, 690, 6], [458, 795, 5], [580, 790, 5], [700, 786, 6], [935, 777, 5], [461, 880, 5], [583, 877, 5], [704, 872, 6], [936, 862, 5], [705, 914, 5], [937, 907, 5], [366, 1013, 5], [466, 1000, 5], [590, 1086, 5], [703, 1083, 5], [368, 1093, 5], [652, 1178, 6], [1060, 818, 6], [928, 518, 6], [440, 385, 5], [600, 330, 4], [560, 400, 4], [820, 520, 7], [820, 694, 7], [822, 867, 7], [822, 910, 7], [828, 1080, 7]]) { const [u, v] = Q(x, y);
      for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, t = rnd(); c.fillStyle = "rgba(70,68,58," + 0.07 * (1 - t) + ")"; c.beginPath(); c.ellipse(X(u + s * t * r * 1.7), Y(v), (1 + rnd() * 3) * k, (0.3 + rnd() * 0.5) * k, 0, 0, 7); c.fill(); }
      c.fillStyle = "rgba(74,77,71,0.6)"; c.fillRect(X(u) - 1.2 * k, Y(v) - 1.4 * k, 2.4 * k, 2.8 * k); }
    // water's dark fans along the dock roof and the low canopy
    for (let y = 545; y < 880; y += 27) { const [u, v] = Q(1112, y); for (let i = 0; i < 30; i++) { const t = rnd(); c.fillStyle = "rgba(55,55,48," + 0.16 * (1 - t) + ")"; c.beginPath(); c.ellipse(X(u + t * 7), Y(v + (rnd() - 0.5) * t * 7), 1.6 * k, 0.4 * k, 0, 0, 7); c.fill(); } }
    for (const [x, y] of [[905, 325], [945, 320], [985, 312], [965, 360], [1010, 370], [1015, 330], [925, 345]]) { const [u, v] = Q(x, y); for (let i = 0; i < 26; i++) { c.fillStyle = "rgba(60,56,46," + 0.12 * rnd() + ")"; c.beginPath(); c.ellipse(X(u + (rnd() - 0.5) * 2), Y(v + (rnd() - 0.5) * 11), 0.7 * k, 2 * k, 0, 0, 7); c.fill(); } }
  });
  // the river side's precast: rough aggregate panels between smooth bands with double joints, 12.8 x 4.6 m
  const aggrTex = tex(512, 256, (c, w, h) => { c.fillStyle = "#bfb39e"; c.fillRect(0, 0, w, h); for (let i = 0; i < 5200; i++) { c.fillStyle = rnd() < 0.55 ? "rgba(95,80,62," + 0.2 * rnd() + ")" : "rgba(240,230,210," + 0.22 * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 1.5, 1.5); }
    c.fillStyle = "#cdc4b3"; c.fillRect(0, 0, w, h * 0.45); grime(c, w, h, 500, 0.08, 26); c.fillStyle = "#8b7d6b"; for (const y of [0, 0.15, 0.3, 0.45]) c.fillRect(0, y * h, w, 2.5); for (let i = 0; i < 4; i++) c.fillRect(i * 128, 0, 2.5, h); });
  const whiteTex = tex(512, 512, (c, w, h) => { c.fillStyle = "#e6e5e0"; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.fillStyle = "rgba(90,82,70," + 0.16 * rnd() * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 26, 1 + rnd() * 4); }
    c.fillStyle = "rgba(110,108,100,0.28)"; for (let i = 0; i < 8; i++) c.fillRect(0, i * 64, w, 1.5); for (let i = 0; i < 9; i++) { const x = rnd() * w, y = rnd() * h; for (let j = 0; j < 9; j++) { c.fillStyle = "rgba(60,54,46,0.35)"; c.fillRect(x + rnd() * 34, y + rnd() * 9, 2 + rnd() * 7, 1 + rnd() * 3); } } });   // 24 m
  const ribTex = tex(64, 64, (c, w, h) => { c.fillStyle = "#d3d4d1"; c.fillRect(0, 0, w, h); c.fillStyle = "#b3b5b2"; for (let i = 0; i < 4; i++) c.fillRect(i * 16, 0, 4, h); });
  const paveTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#c3beb4"; c.fillRect(0, 0, w / 2, h); c.fillStyle = "#83817e"; c.fillRect(w / 2, 0, w / 2, h); grime(c, w, h, 900, 0.14, 4); c.fillStyle = "rgba(60,55,50,0.3)"; for (let i = 0; i < 8; i++) { c.fillRect(i * 32, 0, 1, h); c.fillRect(0, i * 32, w, 1); } });   // 10 m
  const asphTex = tex(512, 512, (c, w, h) => { c.fillStyle = "#a9a59c"; c.fillRect(0, 0, w, h); grime(c, w, h, 2600, 0.16, 8); c.strokeStyle = "rgba(60,60,58,0.55)"; for (let i = 0; i < 16; i++) { let x = rnd() * w, y = rnd() * h; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 7; j++) c.lineTo(x += (rnd() - 0.5) * 50, y += (rnd() - 0.3) * 40); c.stroke(); } });   // 24 m
  const grassTex = tex(256, 256, (c, w, h) => { c.fillStyle = "#7f8f52"; c.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(60,80,35," + 0.3 * rnd() + ")" : "rgba(165,165,95," + 0.3 * rnd() + ")"; c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 5, 2 + rnd() * 5); } });   // 16 m

  // ======== materials: one merged mesh each ========
  const M = {}, mat = (n, color, map, us = 1, vs = 1, rough = 0.9, metal = 0) => { M[n] = { m: new THREE.MeshStandardMaterial({ color, map: map || null, roughness: rough, metalness: metal }), us, vs, p: [], n: [], t: [] }; M[n].m.name = "usps-" + n; };
  mat("buff", "#ffffff", buffTex, 6.2, 2.4); mat("aggr", "#ffffff", aggrTex, 12.8, 4.6); mat("stripe", "#ffffff", stripeTex, 6, 6); mat("louver", "#ffffff", louvTex, 4, 4, 0.75); mat("glass", "#ffffff", glassTex, 24.8, 2.4, 0.5, 0.1); mat("green", "#ffffff", greenTex, 12, 4.3, 0.5, 0.1);
  mat("roof", "#ffffff", roofTex); mat("white", "#ffffff", whiteTex, 24, 24); mat("coping", "#dedbd2"); mat("rib", "#ffffff", ribTex, 1.6, 1.6, 0.8); mat("amber", "#c79f6c", null, 1, 1, 0.75); mat("dark", "#2c2f30"); mat("teal", "#23443f", null, 1, 1, 0.6);
  mat("steel", "#a9adad", null, 1, 1, 0.6, 0.15); mat("rust", "#8b5a38"); mat("pile", "#6d5745", ribTex, 2.4, 2.4); mat("pave", "#ffffff", paveTex, 10, 10); mat("walk", "#c9c1ae"); mat("asphalt", "#ffffff", asphTex, 24, 24); mat("grass", "#ffffff", grassTex, 16, 16); mat("concrete", "#b7aa92"); mat("canopy", "#8ea3ad", ribTex, 3, 3, 0.7); mat("paint", "#d9b04a"); mat("blue", "#4d7f95");

  const quad = (m, a, b, c, d, nn, uv) => { const k = M[m], ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; const flip = (uy * vz - uz * vy) * nn[0] + (uz * vx - ux * vz) * nn[1] + (ux * vy - uy * vx) * nn[2] < 0;
    const P = [a, b, c, d]; for (const i of flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]) { k.p.push(...P[i]); k.n.push(...nn); k.t.push(uv[i][0] / k.us, uv[i][1] / k.vs); } };
  const area = (p) => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);
  const frame = (a, b, sg = 1) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { a, d, L, n: [d[1] * sg, -d[0] * sg] }; };   // n: to the left, looking from a to b on the plan
  const at = (f, s, y, o) => [f.a[0] + f.d[0] * s + f.n[0] * o, y, f.a[1] + f.d[1] * s + f.n[1] * o];
  const plane = (m, f, s0, s1, y0, y1, o = 0) => quad(m, at(f, s0, y0, o), at(f, s1, y0, o), at(f, s1, y1, o), at(f, s0, y1, o), [f.n[0], 0, f.n[1]], [[s0, y0], [s1, y0], [s1, y1], [s0, y1]]);
  // a slab on a wall: from s0 to s1 along it, y0 to y1, standing out from o0 to o1; its back isn't drawn unless asked
  const slab = (m, f, s0, s1, y0, y1, o0, o1, back) => { plane(m, f, s0, s1, y0, y1, o1);
    for (const [s, q] of [[s0, -1], [s1, 1]]) quad(m, at(f, s, y0, o0), at(f, s, y0, o1), at(f, s, y1, o1), at(f, s, y1, o0), [f.d[0] * q, 0, f.d[1] * q], [[o0, y0], [o1, y0], [o1, y1], [o0, y1]]);
    for (const [y, q] of [[y1, 1], [y0, -1]]) if (y > 0.05) quad(m, at(f, s0, y, o0), at(f, s1, y, o0), at(f, s1, y, o1), at(f, s0, y, o1), [0, q, 0], [[s0, o0], [s1, o0], [s1, o1], [s0, o1]]);
    if (back) quad(m, at(f, s0, y0, o0), at(f, s1, y0, o0), at(f, s1, y1, o0), at(f, s0, y1, o0), [-f.n[0], 0, -f.n[1]], [[s0, y0], [s1, y0], [s1, y1], [s0, y1]]); };
  const box = (m, u0, v0, u1, v1, y0, y1) => slab(m, frame([u0, v0], [u1, v0]), 0, u1 - u0, y0, y1, -(v1 - v0), 0, true);
  const flat = (m, pts, y, up = 1) => { const k = M[m], tri = THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), []);
    for (const t of tri) { let [a, b, c] = t.map((i) => pts[i]); if (((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) * up > 0) [b, c] = [c, b];
      for (const q of [a, b, c]) { k.p.push(q[0], y, q[1]); k.n.push(0, up, 0); if (m === "roof") k.t.push((q[0] - RU0) / RUW, 1 - (q[1] - RV0) / RVH); else k.t.push(q[0] / k.us, -q[1] / k.vs); } } };
  // a block: its roof, and a wall under each edge down to base[i] (null: no wall there); cop: which edges have a coping
  const block = (pts, y, wallM, base, roofM = "roof", cop = true, w = 0.45) => { const sg = Math.sign(area(pts)); flat(roofM, pts, y); return pts.map((a, i) => { const f = frame(a, pts[(i + 1) % pts.length], sg), b = Array.isArray(base) ? base[i] : base;
    if (b !== null && wallM) plane(wallM, f, 0, f.L, b, y); if (cop === true || (cop && cop[i])) slab("coping", f, 0, f.L, y - 0.35, y + 0.4, -w, 0.12, true); return f; }); };
  const R = (u0, v0, u1, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];                          // edges: north, east, south, west
  const bar = (m, p, q, r) => { const a = new THREE.Vector3(...p), b = new THREE.Vector3(...q), d = b.clone().sub(a).normalize(), s = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(r), t = new THREE.Vector3().crossVectors(s, d).normalize().multiplyScalar(r);
    const c = (e, i, j) => e.clone().addScaledVector(s, i).addScaledVector(t, j).toArray(), nv = (v, k) => v.clone().normalize().multiplyScalar(k).toArray();
    for (const [i, j, i2, j2, n] of [[-1, 1, 1, 1, nv(t, 1)], [-1, -1, 1, -1, nv(t, -1)], [1, -1, 1, 1, nv(s, 1)], [-1, -1, -1, 1, nv(s, -1)]]) quad(m, c(a, i, j), c(b, i, j), c(b, i2, j2), c(a, i2, j2), n, [[0, 0], [1, 0], [1, 1], [0, 1]]); };
  const inst = (geo, material, list) => { const m = new THREE.InstancedMesh(geo, material, list.length), q = new THREE.Object3D(); list.forEach(([x, y, z, sx, sy, sz, r = 0, col], i) => { q.position.set(x, y, z); q.rotation.set(0, r, 0); q.scale.set(sx, sy, sz); q.updateMatrix(); m.setMatrixAt(i, q.matrix); if (col) m.setColorAt(i, new THREE.Color(col)); }); g.add(m); return m; };

  // the open decks: columns every 9 m or so and, from every other one, a pair of long diagonals that cross both openings
  const decks = (F, n, lo, hi, skip = 0) => { const b = F.L / n; for (let k = 0; k <= n; k++) { const s = Math.min(F.L - 0.6, Math.max(0.6, k * b)); for (const [y0, y1] of [lo, hi]) slab("amber", F, s - 0.42, s + 0.42, y0, y1, -1.35, -0.5, true);
    if (k % 2 !== skip) for (const q of [-1, 1]) { const e = s + q * b * 0.88; if (e > 0.3 && e < F.L - 0.3) for (const [y0, y1] of [lo, hi]) { const x = (y) => s + q * 0.45 + (e - s - q * 0.45) * (hi[1] - y) / (hi[1] - lo[0]); bar("amber", at(F, x(y1), y1, -0.92), at(F, x(y0), y0, -0.92), 0.27); } } } };

  // ======== the main block ========
  block([[MW, SP], [ME, SP], [ME, MS], [MW, MS]], H.main, "stripe", [null, H.east, H.south, H.west]);
  // west strip, with an open well at each end
  const VN = [-101.2, -57.4], VS = [-99.5, 86];
  const wf = block([[VN[0], SP], [MW, SP], [MW, MS], [VS[0], MS], [VS[0], VS[1]], [W, VS[1]], [W, VN[1]], [VN[0], VN[1]]], H.west, "buff", [null, null, null, 0, 0, null, 0, 0], "roof", [0, 0, 0, 1, 1, 1, 1, 1]);
  // Canal St: solid base, two open decks with the trusses, a ribbon window, the parapet (Steven Vance's photo, September 2014)
  const trussWall = (F, n, top) => { for (const [a, b] of [[0, 3.6], [6.1, 8.2], [10.7, 12.3], [15.3, top - 0.35]]) slab("buff", F, 0, F.L, a, b, -0.5, 0, true);
    plane("dark", F, 0, F.L, 3.6, 10.7, -5); for (const y of [3.55, 8.15]) { const q = [at(F, 0, y, -0.4), at(F, F.L, y, -0.4), at(F, F.L, y, -5), at(F, 0, y, -5)]; flat("concrete", q.map((p) => [p[0], p[2]]), y); } for (const y of [6.15, 10.75]) flat("concrete", [at(F, 0, y, -0.4), at(F, F.L, y, -0.4), at(F, F.L, y, -5), at(F, 0, y, -5)].map((p) => [p[0], p[2]]), y, -1);
    plane("glass", F, 0, F.L, 12.3, 15.3, -0.25); slab("teal", F, 0.04, F.L - 0.04, 12.3, 12.75, -0.25, -0.12); for (let s = 0; s <= F.L; s += F.L / 96) slab("teal", F, Math.max(0.04, s - 0.05), Math.min(F.L - 0.04, s + 0.05), 12.75, 15.3, -0.25, -0.14);
    decks(F, n, [3.6, 6.1], [8.2, 10.7]); for (let i = 1; i < n; i += 3) slab("louver", F, i * F.L / n + 3, i * F.L / n + 4.3, 0.9, 2.5, 0, 0.05);
    for (let i = 0; i < n; i++) { const s = (i + 0.5) * F.L / n; bar("dark", at(F, s, 7.3, 0), at(F, s, 7.6, 1.2), 0.05); slab("dark", F, s - 0.25, s + 0.25, 7.4, 7.65, 1.1, 1.7, true); } };
  trussWall(wf[5], 16, H.west);
  for (const [v0, v1] of [[SP, VN[1]], [VS[1], MS]]) { const f = frame([W, v1], [W, v0], 1); slab("buff", f, 0, f.L, H.west - 2.6, H.west + 0.05, -0.5, 0, true); slab("coping", f, 0, f.L, H.west + 0.05, H.west + 0.4, -0.45, 0.12, true); }   // the beam across each well
  box("concrete", W, SP, VN[0], VN[1], 0, 0.3); box("concrete", W, VS[1], VS[0], MS, 0, 0.3);
  // east strip, white at its south end
  block([[ME, SP], [E, SP], [E, 50], [ME, 50]], H.east, "aggr", [null, 0, null, null], "roof", [0, 1, 0, 0]);
  { const f = frame([E, -8], [E, 42], 1); slab("glass", f, 0, f.L, 12.9, 15.0, 0, 0.05); slab("teal", f, 0, f.L, 12.75, 12.95, 0, 0.12); }                      // the ribbon window over the river dock's roof
  const ef = block([[ME, 50], [E, 50], [E, 84.4], [77.6, 84.4], [77.6, 94.3], [ME, 94.3]], H.east - 0.02, "aggr", [null, 0, 0, 0, null, null], "white", [0, 1, 1, 1, 0, 0]);
  const se = block(R(ME, 94.3, 78.4, 116.2), H.sw, "aggr", [0, 0, 0, null], "white");
  for (const f of se) slab("aggr", f, 0, f.L, H.sw, 19, -0.4, 0.02, true);                                                                                    // its parapet stands higher than its neighbors'
  // south strip: the cooling tower's block, the plain roof, the white patch, two open wells
  const P1 = [-72.6, -58.8, 107.5], P2 = [48.4, 62.8, 106];
  const sw = block(R(W, MS, -73.1, S), H.sw, "buff", [H.west, null, 0, 0], "white");
  block([[-73.1, MS], [17.2, MS], [17.2, S], [P1[1], S], [P1[1], P1[2]], [-73.1, P1[2]]], H.south, "buff", [null, null, null, 3.7, 3.7, null], "roof", [0, 0, 1, 1, 1, 0]);
  block([[17.2, MS], [ME, MS], [ME, P2[2]], [P2[0], P2[2]], [P2[0], S], [17.2, S]], H.south, "buff", [null, null, 8.4, 8.4, null, null], "white", [0, 0, 1, 1, 1, 0]);
  plane("buff", frame([-73.1, P1[2]], [-73.1, S], 1), 0, S - P1[2], 3.7, H.sw); plane("buff", frame([ME, P2[2]], [ME, 116.2], -1), 0, 116.2 - P2[2], 8.4, H.sw);
  flat("roof", R(-73.1, P1[2], P1[1], S), 3.7); flat("roof", R(P2[0], P2[2], ME, S), 8.4);
  for (const [a, b, v0] of [[-73.1, P1[1], P1[2]], [P2[0], ME, P2[2]]]) { const y = 15.6, m = (a + b) / 2;                       // steel over the wells
    bar("coping", [a, y, S - 0.35], [b, y, S - 0.35], 0.3); bar("steel", [a, y, (v0 + S) / 2], [b, y, (v0 + S) / 2], 0.18); bar("steel", [m, y, v0], [m, y, S - 0.6], 0.18);
    for (const [p, q] of [[a, (a + m) / 2], [(a + m) / 2, m], [m, (m + b) / 2], [(m + b) / 2, b]]) bar("coping", [p, y, p === a || p === m ? S - 0.7 : v0], [q, y, p === a || p === m ? v0 : S - 0.7], 0.14); }
  // the southwest block's walls (assumed), and the south wall: the same open decks, trusses and ribbon window as on Canal St (Steven Vance's photos, July 2022)
  const plant = (f, s0, s1, top, win, foot) => { slab("glass", f, s0 + 1, s1 - 1, win, win + 2.4, 0, 0.05); slab("teal", f, s0 + 1, s1 - 1, win - 0.3, win, 0, 0.12); for (const y of [3.6, 8.2, 11.9]) slab("concrete", f, s0, s1, y, y + 0.25, 0, 0.12);
    const n = Math.max(1, Math.round((s1 - s0) / 9.1)), b = (s1 - s0) / n; for (let i = 0; i < n; i++) { const k = foot(i); if (k) slab(k, f, s0 + b * (i + 0.5) - 2, s0 + b * (i + 0.5) + 2, 0.3, 3.3, 0, 0.1); } };
  plant(sw[3], 0, sw[3].L, H.sw, 5.0, () => null); plant(sw[2], 0, sw[2].L, H.sw, 5.0, (i) => (i % 2 ? "louver" : null));
  { const f = frame([P2[0], S], [P1[1], S], 1); trussWall(f, 12, H.south); for (const s of [0, f.L]) { const a = at(f, s, 0, 0), b = at(f, s, 0, -5); slab("buff", frame([a[0], a[2]], [b[0], b[2]]), 0, 5, 0, H.south - 0.4, -0.2, 0.2, true); } }
  for (const [a, b, y] of [[P2[0], ME, 8.4], [-73.1, P1[1], 3.7]]) { const f = frame([a, S], [b, S], -1); slab("buff", f, 0, f.L, 0, y + 0.7, -0.4, 0, true); }
  // the truck entrance in the notch, a dark portal; wall lamps. The rest of the river side has no doors (Steven Vance's photos, 2022-26)
  { const f = ef[3]; slab("dark", f, 0.7, f.L - 0.7, 1.9, 6.9, 0, 0.05); slab("coping", f, 0.5, f.L - 0.5, 6.9, 7.2, 0, 0.12); for (const [q, n] of [[ef[1], 4], [se[1], 3]]) for (let i = 0; i < n; i++) { const s = (i + 0.5) * q.L / n; slab("dark", q, s - 0.25, s + 0.25, 7.4, 7.7, 0, 0.45); } }

  // ======== the roof: penthouses, cooling tower, pads and vents ========
  const pent = [[505, 495, 543, 546], [574, 488, 659, 546], [509, 606, 545, 672], [514, 750, 551, 816], [952, 476, 991, 533], [959, 591, 995, 657], [964, 735, 999, 801], [520, 961, 587, 1007], [684, 954, 786, 1002], [942, 947, 1005, 994], [427, 1048, 470, 1098]].map(([a, b, c, d]) => [...Q((a + c) / 2, (b + d) / 2), (c - a) / 7.92, (d - b) / 7.92]);
  pent.forEach(([u, v, a, b], i) => { const u1 = Math.min(u + a, ME - 0.55), f = block(R(u - a, v - b, u1, v + b), H.pent, "rib", H.main, "roof", true, 0.35); slab("dark", f[i % 2 ? 1 : 0], 1.2, 2.3, H.main, H.main + 2.2, 0, 0.06); slab("louver", f[2], f[2].L * 0.3, f[2].L * 0.7, H.main + 2.6, H.main + 4.6, 0, 0.08);
    box("coping", u + a * 0.2, v + b * 0.3, u + a * 0.2 + 1.5, v + b * 0.3 + 1.4, H.pent, H.pent + 0.9); });
  const big = pent[8]; { const [cu, cv] = Q(733, 939); block(R(cu - 3.6, cv - 3.4, cu + 3.6, big[1] - big[3] - 0.15), H.pent, "rib", H.main, "roof", true, 0.3);                    // the lift tower north of the big penthouse
    const [a, b] = Q(675, 971); block(R(a - 2.4, b - 3.4, big[0] - big[2] - 0.15, b + 3.4), H.pent - 1.7, "rib", H.main, "white", true, 0.3); }
  for (const [x, y, w, d] of [[692, 946, 3, 3], [758, 941, 5, 2.6], [774, 944, 3.2, 3]]) { const [u, v] = Q(x, y); box("rust", u - w / 2, v - d / 2 - 0.5, u + w / 2, v + d / 2 - 0.5, H.main, H.main + 3.4); }
  function fan(c, v, y, r) { const k = 14, T4 = [[0, 0], [1, 0], [1, 1], [0, 1]]; for (let i = 0; i < k; i++) { const a = i / k * 6.2832, b = (i + 1) / k * 6.2832, p = (t, q, h) => [c + Math.cos(t) * q, h, v + Math.sin(t) * q], m = (a + b) / 2;
      quad("steel", p(a, r, y), p(b, r, y), p(b, r, y + 0.8), p(a, r, y + 0.8), [Math.cos(m), 0, Math.sin(m)], T4); quad("steel", p(a, r - 0.12, y), p(b, r - 0.12, y), p(b, r - 0.12, y + 0.8), p(a, r - 0.12, y + 0.8), [-Math.cos(m), 0, -Math.sin(m)], T4);
      quad("steel", p(a, r - 0.12, y + 0.8), p(b, r - 0.12, y + 0.8), p(b, r, y + 0.8), p(a, r, y + 0.8), [0, 1, 0], T4); }
    flat("dark", Array.from({ length: k }, (_, i) => [c + Math.cos(i / k * 6.2832) * (r - 0.13), v + Math.sin(i / k * 6.2832) * (r - 0.13)]), y + 0.25);
    for (let i = 0; i < 3; i++) { const a = i * 1.0472, h = y + 0.5 + i * 0.03; bar("steel", [c - Math.cos(a) * (r - 0.2), h, v - Math.sin(a) * (r - 0.2)], [c + Math.cos(a) * (r - 0.2), h, v + Math.sin(a) * (r - 0.2)], 0.1); } }
  { const [u, v] = Q(382, 1172), y = H.sw;                                                                                                            // the four-fan cooling tower
    for (const s of [-6.8, -2.3, 2.3, 6.8]) for (const t of [-3, 3]) box("steel", u + s - 0.15, v + t - 0.15, u + s + 0.15, v + t + 0.15, y, y + 1.3);
    box("steel", u - 7.6, v - 3.6, u + 7.6, v + 3.6, y + 1.3, y + 5.0); slab("louver", frame([u - 7.6, v - 3.6], [u + 7.6, v - 3.6]), 0.4, 14.8, y + 1.7, y + 4.4, 0, 0.1); slab("louver", frame([u + 7.6, v + 3.6], [u - 7.6, v + 3.6]), 0.4, 14.8, y + 1.7, y + 4.4, 0, 0.1);
    for (let i = 0; i < 4; i++) fan(u - 5.7 + i * 3.8, v, y + 5.0, 1.65);
    bar("steel", [u + 8.4, y + 0.33, v + 1], [u + 8.4, y + 0.33, v + 9], 0.35); bar("steel", [u + 9.6, y + 0.33, v - 2], [u + 9.6, y + 0.33, v + 9], 0.35); bar("steel", [u + 7.6, y + 2, v], [u + 9.7, y + 0.5, v], 0.3); }
  for (const du of [4.2, 10.4]) { box("steel", P2[0] + du - 2.4, P2[2] + 1.4, P2[0] + du + 2.4, P2[2] + 5.6, 8.4, 9.6); fan(P2[0] + du, P2[2] + 3.5, 9.6, 1.9); }
  // hatches, curbs and vents where the orthophoto shows them: x, y, width, depth, height, material, roof
  const Z = H.main, small = [[520, 701, 3.2, 3.2, 0.7, "coping", Z], [632, 621, 3.2, 3.2, 0.7, "coping", Z], [408, 615, 2, 1.8, 0.8, "coping", Z], [811, 607, 5, 1.6, 0.9, "coping", Z], [830, 604, 1.6, 1.6, 0.7, "coping", Z], [818, 781, 5, 1.6, 0.9, "coping", Z], [823, 984, 5, 1.6, 0.9, "coping", Z], [691, 527, 1.7, 2.8, 1, "coping", Z], [934, 777, 1.4, 2, 0.8, "coping", Z], [607, 959, 1.8, 6, 1.1, "coping", Z], [992, 862, 2, 1.8, 0.8, "coping", Z], [982, 1006, 2, 2, 0.8, "coping", Z], [490, 510, 1, 2.4, 0.8, "rust", Z], [982, 561, 1.8, 1.8, 0.8, "coping", Z],
    [390, 690, 1.6, 6, 1.4, "steel", H.west], [361, 813, 3, 1.4, 1.2, "steel", H.west], [361, 840, 1.6, 2, 1, "coping", H.west], [330, 878, 3, 1.2, 0.9, "rust", H.west], [364, 924, 1.8, 2.4, 0.9, "coping", H.west], [353, 581, 1.4, 1.8, 0.8, "steel", H.west],
    [1057, 731, 1.8, 2.4, 0.9, "coping", H.east], [1015, 745, 1.4, 1.4, 1, "rust", H.east], [1063, 904, 1.6, 2.2, 0.8, "coping", H.east], [1043, 535, 0.7, 26, 0.9, "coping", H.east],
    [933, 404, 1.7, 2.4, 0.9, "coping", H.podB], [920, 419, 1.7, 2, 0.8, "coping", H.podB], [757, 422, 1.7, 2, 0.8, "coping", H.podA], [694, 423, 2.2, 2.4, 0.7, "dark", H.podA], [691, 351, 1.4, 1.8, 0.8, "coping", H.podA], [1069, 383, 2, 2, 0.8, "coping", H.low], [1070, 425, 2.4, 1.6, 0.8, "coping", H.low], [416, 390, 1.6, 6, 0.9, "steel", H.top], [444, 380, 2, 1.4, 0.8, "rust", H.top], [404, 410, 1.6, 1.6, 0.9, "coping", H.top], [463, 408, 1.4, 1.6, 0.8, "steel", H.top], [650, 1178, 1.6, 2.6, 0.5, "dark", H.south], [773, 1172, 1.6, 2, 0.8, "coping", H.south]];
  for (const [x, y, w, d, h, m, b] of small) { const [u, v] = Q(x, y); box(m, u - w / 2, v - d / 2, u + w / 2, v + d / 2, b, b + h); }
  const vents = [[533, 438, H.podA], [533, 408, H.podA], [558, 438, H.podA], [558, 408, H.podA], [545, 379, H.podA], [783, 358, H.podB], [783, 376, H.podB], [820, 358, H.podB], [820, 376, H.podB], [355, 616, H.west], [382, 667, H.west], [360, 727, H.west], [819, 648, Z], [450, 526, Z], [1062, 578, H.east], [465, 925, Z], [1072, 702, H.east], [436, 372, H.top], [390, 340, H.top], [470, 360, H.top], [670, 422, H.podA], [679, 422, H.podA]];
  inst(new THREE.CylinderGeometry(0.75, 0.6, 1, 10), M.coping.m, vents.map(([x, y, b]) => { const [u, v] = Q(x, y); return [u, b + 0.5, v, 1, 1, 1]; }));

  // ======== the spine: a stepped, banded wall between the plant and the Harrison St side, with a row of skylights ========
  const SA = -57.8, SB = 15.7;
  block(R(W, N, SA, SP), H.spineW, "stripe", [0, H.spineM, 0, 0]); block(R(SA, N, SB, SP), H.spineM, "stripe", [H.podB, H.spineE, H.main, null], "roof", [1, 1, 1, 0]); block(R(SB, N, E, SP), H.spineE - 0.1, "stripe", [H.low, 0, H.east, null], "roof", [1, 1, 1, 0]);
  for (let i = 0; i < 29; i++) { const u = -108.5 + i * 6.85, y = u < SA ? H.spineW : u < SB ? H.spineM : H.spineE - 0.1; if (Math.abs(u - SA) < 1.8 || Math.abs(u - SB) < 1.8) continue; box("coping", u - 0.95, -72.4, u + 0.95, -70.5, y, y + 0.35); box("glass", u - 0.7, -72.15, u + 0.7, -70.75, y + 0.35, y + 0.55); }

  // ======== the office tower at Canal and Harrison ========
  // floors of windows between buff bands, 3.1 m bays and 4.3 m floors
  const offices = (f, s0, s1, y0, yTop) => { const n = Math.max(1, Math.round((s1 - s0) / 3.1)), b = (s1 - s0) / n; plane("glass", f, s0, s1, y0, yTop, -0.3); let y = yTop; const tops = []; for (let t = 35.5; t > y0 + 2.4; t -= 4.3) if (t < yTop - 0.4) tops.push(t);
    for (const t of tops) { slab("buff", f, s0, s1, t, y, -0.3, 0); y = t - 2.25; for (let i = 0; i <= n; i++) slab("buff", f, Math.max(s0, s0 + i * b - 0.5), Math.min(s1, s0 + i * b + 0.5), y, t, -0.3, 0); slab("concrete", f, s0, s1, y - 0.16, y, 0, 0.09); } slab("buff", f, s0, s1, y0, y, -0.3, 0); };
  const T = [Q(322, 306), Q(412, 303.5), Q(412, 343), Q(507, 340.5), Q(507, 465), Q(375, 465), Q(375, 401), Q(324, 402.5)];
  const tu0 = T[0][0], tu1 = T[1][0], tn = T[0][1], tm = T[2][1], tu2 = SA - 1.6, tu3 = T[5][0], tw = T[7][1], tu4 = Q(345, 430)[0];
  const tf = block([[tu0, tn], [tu1, tn], [tu1, tm], [tu2, tm], [tu2, N], [tu3, N], [tu3, tw], [tu0, tw]], H.top, null, null, "roof", true, 0.5);
  offices(tf[0], 0, tf[0].L, H.arc, H.ledge); offices(tf[7], 0, tf[7].L, H.arc, H.ledge);
  const lv = (f, s0, s1) => { const n = Math.max(1, Math.round((s1 - s0) / 3.1)), b = (s1 - s0) / n; plane("louver", f, s0, s1, H.ledge, H.top - 0.35, -0.15); for (let i = 0; i <= n; i++) slab("coping", f, Math.max(s0, s0 + i * b - 0.18), Math.min(s1, s0 + i * b + 0.18), H.ledge, H.top - 0.35, -0.15, 0.03); slab("coping", f, s0, s1, H.top - 1.3, H.top - 0.35, -0.15, 0.06); };
  lv(tf[0], 0, tf[0].L); { const f = tf[7]; lv(f, f.L - 12.6, f.L); plane("stripe", f, 0, f.L - 12.6, H.ledge, H.top - 0.35); }
  for (const i of [1, 2, 3, 5]) plane("stripe", tf[i], 0, tf[i].L, H.ledge, H.top - 0.35); plane("stripe", tf[4], 0, tf[4].L, H.spineW, H.top - 0.35);
  plane("buff", tf[6], 0, tf[6].L, H.arc, H.top - 0.35); plane("buff", tf[1], 0, tf[1].L, H.bay, H.ledge);
  // the lower ledges behind a parapet on the north, east and west
  const ln = Q(460, 318)[1], nz1 = Q(543, 356)[1], L1 = block([[tu1, ln], [SA, ln], [SA, N], [tu2, N], [tu2, tm], [tu1, tm]], H.ledge, null, null, "roof", [1, 1, 0, 0, 0, 0]); offices(L1[0], 0, L1[0].L, H.bay, H.ledge); offices(L1[1], 0, L1[1].L, H.podA, H.ledge); plane("green", L1[1], 0, nz1 - ln, H.arc, H.podA);
  const L2 = block([[tu4, tw], [tu3, tw], [tu3, N], [tu4, N]], H.ledge, null, null, "roof", [0, 0, 0, 1]); offices(L2[3], 0, L2[3].L, H.terr, H.ledge);
  // the glass bay on the tower's west face, and the one on its north side
  { const p = [[tu0, Q(322, 358)[1]], [tu0, Q(322, 397)[1]], [tu0 - 2.9, Q(322, 385)[1]]], sg = Math.sign(area(p)); flat("teal", p, 28.4); flat("teal", p, 13.4, -1); for (const i of [1, 2]) { const f = frame(p[i], p[(i + 1) % 3], sg); plane("green", f, 0, f.L, 13.4, 28.4); } }
  const by = [Q(412, 311)[1], Q(512, 294)[1]];
  { const f = block([[tu1, ln], [tu1, by[0]], [SA, by[1]], [SA, ln]], H.bay, "green", [H.sill, H.sill, H.sill, null], "roof", [0, 1, 1, 0]); slab("teal", f[1], 0, f[1].L, H.bay - 1.6, H.bay - 0.35, 0, 0.12); for (const i of [0, 1, 2]) slab("buff", f[i], 0, f[i].L, H.arc, H.sill, -0.4, 0.05); }
  // the Canal St canopy: a white roof on a yellow frame and concrete posts
  { const a = Q(289, 358), b = Q(322, 397), u1 = tu0 - 0.1; block(R(a[0], a[1], u1, b[1]), H.low, "coping", H.low - 0.9, "white", [1, 0, 1, 1]); flat("coping", R(a[0], a[1], u1, b[1]), H.low - 0.9, -1);
    for (const u of [a[0] + 1.6, u1 - 1.2]) for (const v of [a[1] + 1.3, b[1] - 1.3]) { box("concrete", u - 0.55, v - 0.55, u + 0.55, v + 0.55, 0, 5.2); bar("amber", [u, 5.2, v], [u, H.low - 0.9, v], 0.26); }
    for (const y of [5.5, 7.4, H.low - 1.2]) { for (const v of [a[1] + 1.3, b[1] - 1.3]) bar("amber", [a[0] + 0.3, y, v], [u1 - 0.1, y, v], 0.24); for (const u of [a[0] + 1.6, u1 - 1.2]) bar("amber", [u, y + 0.03, a[1] + 1.3], [u, y + 0.03, b[1] - 1.3], 0.22); } }

  // ======== the curve ========
  const key = [[572, 294], [640, 299], [705, 310], [765, 323.5], [850, 348], [905, 368], [948, 386], [1000, 413], [1050, 441]], curve = [];
  for (let i = 0; i < key.length - 1; i++) { const p = [key[Math.max(0, i - 1)], key[i], key[i + 1], key[Math.min(key.length - 1, i + 2)]]; for (let j = 0; j < 5; j++) { const t = j / 5, k = (d) => 0.5 * (2 * p[1][d] + (p[2][d] - p[0][d]) * t + (2 * p[0][d] - 5 * p[1][d] + 4 * p[2][d] - p[3][d]) * t * t + (3 * p[1][d] - p[0][d] - 3 * p[2][d] + p[3][d]) * t * t * t); curve.push(Q(k(0), k(1))); } } curve.push([Q(1050, 441)[0], N]);
  const cA = curve.slice(0, 16), cB = curve.slice(15, 31), cC = curve.slice(30), c0 = cA[0], cE = cA[15];
  const glassWall = (pts, y0, y1, back, band) => { let s = 0; for (let i = 0; i < pts.length - 1; i++) { const f = frame(pts[i], pts[i + 1]), e = s + f.L; f.a = [f.a[0] - f.d[0] * s, f.a[1] - f.d[1] * s]; plane("green", f, s, e, band ? H.sill : y0, y1); if (band) slab("buff", f, s, e, H.arc, H.sill, -0.4, 0.12);
    if (back) plane("green", { ...f, n: [-f.n[0], -f.n[1]] }, s, e, H.low, y1 - 0.5, 0.45); slab("teal", f, s, e, y1 - 0.5, y1 + 0.45, -0.5, 0.15, true); s = e; } };
  flat("roof", [...cA, [cE[0], N], [SA, N], [SA, nz1], [c0[0], nz1]], H.podA); flat("roof", [...cB, [cB[15][0], N], [cE[0], N]], H.podB);
  glassWall(cA, 0, H.podA, false, true); glassWall(cB, 0, H.podB); glassWall(cC, 0, H.podB, true);
  const trim = (f, y) => slab("teal", f, 0, f.L, y - 0.35, y + 0.4, -0.4, 0.1, true);
  { const e = frame(cE, [cE[0], N]); plane("green", e, 0, e.L, H.podB, H.podA); trim(e, H.podA); const e2 = frame(cB[15], [cB[15][0], N]); plane("green", e2, 0, e2.L, H.low, H.podB); trim(e2, H.podB);
    const w1 = frame([c0[0], nz1], c0); plane("green", w1, 0, w1.L, H.sill, H.podA); slab("buff", w1, 0, w1.L, H.arc, H.sill, -0.4, 0.05); trim(w1, H.podA); const w2 = frame([SA, nz1], [c0[0], nz1]); plane("green", w2, 0, w2.L, H.low, H.podA); trim(w2, H.podA);
    block(R(SA, Q(543, 330)[1], c0[0], nz1), H.low, "buff", [H.arc, null, null, null], "roof", [1, 0, 0, 0]); }                                          // the low link in the notch
  flat("roof", [...cC, [cC[0][0], N]], H.low);
  for (const [x, y] of [[980, 402], [1016, 421]]) { const p = Q(x, y); bar("coping", [p[0], H.podB - 1.2, p[1]], [p[0], H.podB - 1.2, N], 0.22); }                                   // struts from the free wall to the spine
  // the arcade under the tower and the curve: its ceiling, square piers, round columns, and the lobby's glass set back
  flat("coping", [[tu0, tw], [tu0, tn], [tu1, tn], [tu1, by[0]], [SA, by[1]], [SA, Q(543, 330)[1]], [c0[0], Q(543, 330)[1]], ...cA, [cE[0], N], [tu4, N], [tu4, tw]], H.arc + 0.04, -1);
  for (let i = 0; i < 4; i++) for (const o of i ? [0, 8.5] : [0, 8.5, 17]) { const u = tu0 + 1 + i * ((tu1 - tu0 - 2) / 3); box("buff", u - 0.95, tn + 0.05 + o, u + 0.95, tn + 1.95 + o, H.terr, H.arc); }
  box("buff", tu0 + 0.05, tw - 2, tu0 + 1.95, tw - 0.1, H.terr, H.arc);
  { const rounds = []; for (const [i, o] of [[1, 2], [4, 2], [7, 2], [10, 2], [13, 2]]) rounds.push([curve[i][0], (H.terr + H.arc) / 2, curve[i][1] + o, 1, H.arc - H.terr, 1]); for (const u of [tu1 + 9, SA - 3]) rounds.push([u, (H.terr + H.arc) / 2, ln - 0.5, 1, H.arc - H.terr, 1]); const m = M.concrete.m; inst(new THREE.CylinderGeometry(0.85, 0.85, 1, 18), m, rounds); }
  { const back = [[tu4, -85], [tu0 + 10, -94], [tu1 - 2, -98.5], [SA - 4, -100.5], ...[1, 4, 7, 10, 13].map((i) => [curve[i][0], curve[i][1] + 11 - i * 0.55]), cE]; let s = 0; for (let i = 0; i < back.length - 1; i++) { const f = frame(back[i], back[i + 1]), e = s + f.L; f.a = [f.a[0] - f.d[0] * s, f.a[1] - f.d[1] * s]; plane("green", f, s, e, H.terr, H.arc); slab("teal", f, s, e, 3.7, 3.95, 0, 0.12); s = e; } }

  // ======== the white canopy along Harrison St, on yellow frames over concrete posts ========
  { const low = [Q(712, 311), Q(1034, 273), Q(1034, 311), Q(1019, 312), Q(1019, 353), [E, Q(1096, 352)[1]], [E, N], ...curve.slice(11).reverse()], f = block(low, H.low, null, null, "roof", [0, 0, 0, 0, 1, 1]);
    for (const i of [0, 1, 2, 3]) slab("coping", f[i], 0, f[i].L, H.low - 1.0, H.low + 0.4, -0.5, 0.05, true); flat("coping", low, H.low - 0.9, -1);
    const o1 = -2.6, o2 = -6.6, F = f[0], s0 = 13.5, n = 15, st = (F.L - s0 - 1.6) / n;
    for (let k = 0; k <= n; k++) { const s = s0 + k * st; for (const o of [o1, o2]) { if (o === o2 && s < 31) continue; const p = at(F, s, 0, o); if (k % 2 === 0) box("concrete", p[0] - 0.6, p[2] - 0.6, p[0] + 0.6, p[2] + 0.6, H.terr, 5.0); bar("amber", [p[0], 5.0, p[2]], [p[0], H.low - 0.9, p[2]], 0.2); }
      const a = at(F, s, 5.35, 0.1 + o1), b = at(F, s, 5.35, s < 31 ? o1 - 2 : o2 - 1.6); bar("amber", a, b, 0.2); bar("amber", [a[0], H.low - 1.25, a[2]], [b[0], H.low - 1.25, b[2]], 0.2); }
    for (const [o, a] of [[o1, s0 - 0.5], [o2, 31]]) for (const y of [5.3, 7.7, H.low - 1.3]) bar("amber", at(F, a, y, o), at(F, F.L - 1.2, y, o), 0.24);
    plane("buff", f[4], 0, f[4].L, 0, H.low); plane("buff", f[5], 0, f[5].L, 0, H.low);                                                               // the blank precast cube at the east end
    const a = Q(905, 341), b = Q(1019, 328), r = frame(a, b); plane("green", r, 0, r.L, 0.2, H.low - 0.9); const e = frame(b, Q(1019, 353)); plane("green", e, 0, e.L, 0.2, H.low - 0.9, -0.6); const w = frame(Q(905, 368), a); plane("green", w, 0, w.L, 0.2, H.low - 0.9); }
  // How high the ground is on the river side: a truck yard 5.8 m below the street, a road climbing from it to the gate, the truck court 2 m up behind
  // its wall, and the bank (2022 LiDAR, every 3 x 5 m). depth: how far below y = 0 to draw; a flat map passes how high it lifts the model.
  const cl = (y) => Math.max(-depth, y), lerp = (T) => (v) => { if (v <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (v <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (v - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[T.length - 1][1]; };
  const roadY = lerp([[-5, -5.8], [1, -5.3], [26, -4.3], [51, -3.2], [76, -2.2], [101, -1.5], [111, -0.9], [121, 0.0], [124, 0.08]]), lawnY = lerp([[29, -5.6], [100, -5.7], [108, -5], [116, -3.2], [121, 0]]), courtY = lerp([[88, 2], [113, 0.08]]);
  const wallU = (v) => (v < -98 ? E + 0.3 : v < -59.35 ? 101.65 : v < 40.5 ? DE - 1.5 : 110.9);                                                                 // the foot of the plant's river side
  const roadW = lerp([[29, 128], [64, 133], [98, 134.5], [109, 131], [115, 122.5], [120, 113]]), roadE = lerp([[-66, 119], [-64, 124], [-22, 124.3], [-18, 129.5], [28, 136], [78, 142], [109, 146], [122, 143], [126, 139.7], [140, 126]]), river = lerp([[-121, 128.5], [-94, 131.5], [-64, 136], [-34, 139], [-4, 143.5], [26, 149], [56, 153.5], [86, 158], [116, 162], [141, 168]]);
  const groundY = (u, v) => { if (v > -98 && v < -59.4 && u < 101.6) return 2.4; if (v > 40.5 && u < 110.9) return u < 92 && v > 94.4 && v < 117 ? 2 : courtY(v); if (u < wallU(v) || (v > 121 && u < roadE(v))) return 0.08;
    const a = roadW(v), b = roadE(v), r = river(v); if (v > 29 && v < 120 && u < a) return cl(lawnY(v) + (roadY(v) - lawnY(v)) * (u - wallU(v)) / (a - wallU(v))); if (u <= b) return cl(roadY(v)); return cl(roadY(v) + (-5.3 - roadY(v)) * Math.min(1, (u - b) / (r - b))); };
  // the ramp deck off its east side
  { const f = block(R(E, -98, 101.6, -59.4), 2.4, "buff", [cl(-5.8), cl(-5.8), null, null], "concrete", false); for (const i of [0, 1]) slab("buff", f[i], 0, f[i].L, 1.2, 3.5, -0.3, 0.05, true);
    if (depth > 2) for (let v = -94; v < -62; v += 7.2) { const q = frame([101.6, v], [101.6, v + 5.6], 1); slab("dark", q, 0, q.L, cl(-5.8), -1.2, 0, 0.04); } }

  // ======== the river-side truck dock: two open decks in the same steel over a set-back lower level (Steven Vance's photos from the river, 2024) ========
  { const v0 = -59.3, v1 = 40.5, low = Math.max(-0.3, -depth), f = block(R(E, v0, DE, v1), H.dock, null, null, "roof", [1, 1, 1, 0]); flat("concrete", R(E, v0, DE, v1), H.dock - 1.1, -1); flat("concrete", R(E, v0, DE - 0.4, v1), 5.4); flat("concrete", R(E, v0, DE - 0.4, v1), 4.9, -1); flat("concrete", R(E, v0, DE - 0.4, v1), 1.2);
    for (const i of [0, 1, 2]) for (const [a, b] of [[low, 3.1], [5.3, 7.3], [9.6, H.dock - 0.35]]) slab("buff", f[i], 0, f[i].L, a, b, -0.4, 0, true);
    decks(f[1], 11, [3.1, 5.3], [7.3, 9.6]); for (const i of [0, 2]) decks(f[i], 3, [3.1, 5.3], [7.3, 9.6]);
    { const q = frame([DE - 9, v0 + 0.5], [DE - 9, v1 - 0.5], 1); plane("dark", q, 0, q.L, 1.2, H.dock - 1.1); }                                               // the decks are dark inside
    if (depth > 1) { const G = frame([DE - 1.5, v0], [DE - 1.5, v1], 1), b = G.L / 11; flat("concrete", R(DE - 2, v0, DE, v1), low, -1); plane("buff", G, 0, G.L, cl(-5.8), -1.3); plane("dark", G, 0, G.L, -1.3, low, -0.3);
      for (const [v, s] of [[v0, 1], [v1, -1]]) plane("buff", frame([E, v], [DE - 1.5, v], s), 0, DE - 1.5 - E, cl(-5.8), low);
      for (let i = 0; i < 11; i++) { const s = (i + 0.5) * b; if (i > 8) slab("dark", G, s - 3, s + 3, cl(-5.8), -1.7, 0, 0.05); else if (depth > 4) for (const q of [-2.1, 0, 2.1]) slab("dark", G, s + q - 0.95, s + q + 0.95, -4.7, -3.5, 0, 0.04); slab("coping", G, i * b + 0.1, i * b + 0.5, -2.2, -1.9, 0, 0.3); } } }

  // ======== the ground: only what's outside the walls. Nothing under the plant or over the open tracks ========
  const pad = (m, pts, y, y0 = 0) => { const sg = Math.sign(area(pts)); flat(m, pts, y); pts.forEach((a, i) => { const f = frame(a, pts[(i + 1) % pts.length], sg); plane(m, f, 0, f.L, y0, y); }); };
  const tE = Q(1056, 300)[0], tv = (u) => -123.3 + (u + 102.8) * 0.0044, nz = (u) => tv(u) - 3.1;   // the terrace's edge on Harrison St, and the walk's curb (2025 aerial, +-0.3 m)
  const own = depth > 3;                                                                            // on the raised streets, canal-street-viaducts draws Harrison St's walk
  pad("walk", own ? [[W - 5.6, nz(W - 5.6)], [tE, nz(tE)], [tE, tv(tE)], [W - 0.05, tv(W)], [W - 0.05, S], [W - 5.6, S]] : [[W - 5.6, tv(W - 5.6)], [W - 0.05, tv(W)], [W - 0.05, S], [W - 5.6, S]], 0.16);
  // south of the walls the truck court is a deck over the tracks: its edge, and dark openings between piers down to the ground
  if (depth > 1) { const f = frame(Q(330, 1322), Q(880, 1302), -1); slab("concrete", f, 0, f.L, -1.1, 0.06, -0.5, 0, true); plane("dark", f, 0, f.L, cl(-5.8), -1.1, -3); for (let s = 0.6; s < f.L; s += 9) slab("concrete", f, s - 0.5, s + 0.5, cl(-5.8), -1.1, -1.2, -0.2, true); const e = frame(Q(880, 1302), [126, 140], -1); plane("concrete", e, 0, e.L, cl(-5.8), 0.08); }
  // the raised terrace: striped pavers, walls and planters along both streets, steps through them
  const gaps = [[-99.8, 6], [-44.3, 6.5], [38.2, 7]], IN = 1.6;                                      // the breaks in the planters on the aerial; the steps are set back in them
  flat("pave", [[W, tv(W)], ...gaps.flatMap(([c, w]) => [[c - w / 2, 0], [c - w / 2, IN], [c + w / 2, IN], [c + w / 2, 0]].map(([u, d]) => [u, tv(u) + d])), [tE, tv(tE)], [tE, Q(1019, 352)[1]], [Q(1019, 0)[0], Q(1019, 352)[1]], [Q(1019, 352)[0], N], [W, N]], H.terr);
  const plants = [], trunks = [];
  { let u = W; const wall = (u0, u1) => { const f = frame([u0, tv(u0)], [u1, tv(u1)]); slab("concrete", f, 0, f.L, 0, 1.75, -0.35, 0, true); slab("concrete", f, 0.6, f.L - 0.6, H.terr, 1.55, -3.1, -2.75, true); for (const s of [0.45, f.L - 0.45]) slab("concrete", f, s - 0.45, s + 0.45, 0, 2.1, -3.1, 0.06, true);
      for (let s = 1.9, i = 0; s < f.L - 1.6; s += 1.75, i++) { const p = at(f, s, 0, -1.55), t = (i * 7 + Math.round(u0)) % 5; plants.push([p[0], 1.75, p[2], 0.95, 0.6 + 0.2 * rnd(), 1.05, rnd() * 6, t === 1 ? "#c9d0a0" : t === 3 ? "#8b5a48" : t % 2 ? "#5f7a40" : "#4f6b37"]);
        if (i % 6 === 3) { trunks.push([p[0], 2.0, p[2], 0.6, 2, 0.6]); for (let j = 0; j < 4; j++) plants.push([p[0] + Math.cos(j * 2.1 + s) * 0.9 * (j ? 1 : 0), j ? 3.2 : 4.0, p[2] + Math.sin(j * 2.1 + s) * 0.9 * (j ? 1 : 0), 1.25, 1.0, 1.25, rnd() * 6, ["#6b7f4b", "#7a8c55"][j % 2]]); } } };
    for (const [c, w] of [...gaps, [tE + 50, 100]]) { wall(u, c - w / 2); u = c + w / 2; if (u > tE) break; for (let i = 0; i < 6; i++) { const a = c - w / 2, f = frame([a, tv(a) + IN], [u, tv(u) + IN]); slab("walk", f, 0, f.L, 0, H.terr + (i ? 0 : 0.02) - i * 0.183, i ? 0.32 * (i - 1) : -0.3, 0.32 * i); }
      for (const x of [c - w / 2 + 0.3, c + w / 2 - 0.3]) { bar("dark", [x, 1.05, tv(x) - 1.7 + IN], [x, 2.05, tv(x) - 0.1 + IN], 0.03); bar("dark", [x, 0.16, tv(x) - 1.7 + IN], [x, 1.05, tv(x) - 1.7 + IN], 0.03); } } }
  { const vg = Q(300, 377)[1]; for (const [a, b] of [[vg - 4.4, tv(W)], [N, vg + 4.4]]) { const f = frame([W, a], [W, b], 1); slab("concrete", f, 0, f.L, 0, 1.75, -0.35, 0, true); for (const y of [2.05, 2.35, 2.65]) bar("dark", at(f, 0.2, y, -0.2), at(f, f.L - 0.2, y, -0.2), 0.03); for (let s = 0.2; s < f.L; s += (f.L - 0.4) / 6) bar("dark", at(f, s, 1.75, -0.2), at(f, s, 2.68, -0.2), 0.035); }
    const f = frame([W, vg + 4.4], [W, vg - 4.4], 1); for (let i = 0; i < 6; i++) slab("walk", f, 0, f.L, 0, H.terr + (i ? 0 : 0.02) - i * 0.183, i ? 0.32 * (i - 1) : -0.3, 0.32 * i); }
  { const f = frame([tE, N], [tE, tv(tE)], -1); slab("concrete", f, N - Q(1019, 352)[1], f.L, 0, 1.75, -0.35, 0, true); }
  // the two signposts (their panels left blank) and the flagpole at the corner
  for (const u of [24, -106]) { const v = tv(u) + 5; box("blue", u - 0.75, v - 0.35, u + 0.75, v + 0.35, H.terr, 2.7); box("white", u - 0.75, v - 0.35, u + 0.75, v + 0.35, 2.7, 4.6); }
  bar("steel", [-110, H.terr, tv(-110) + 5], [-110, 21, tv(-110) + 5], 0.12);
  // river side: the lawn, the bank and its shrubs
  const ruled = (m, a0, a1, b1, b0) => { const x = a1.map((q, i) => q - a0[i]), y = b0.map((q, i) => q - a0[i]), n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(...n) * (n[1] < 0 ? -1 : 1); quad(m, a0, a1, b1, b0, n.map((q) => q / l), [a0, a1, b1, b0].map((p) => [p[0], -p[2]])); };
  const VS2 = [-121, -110, -98, -84, -66, -64, -59.35, -42, -22, -18, -5, 1, 12, 26, 29, 40.5, 51, 64, 76, 88, 98, 104, 109, 113, 116, 120, 121, 124, 126, 131, 140], up = (u, v, y) => [u, y, v];
  for (let i = 1; i < VS2.length; i++) { const v0 = VS2[i - 1], v1 = VS2[i], w = wallU((v0 + v1) / 2), lawn = v0 >= 29 && v1 <= 120, y0 = cl(roadY(v0)), y1 = cl(roadY(v1)), e0 = roadE(v0), e1 = roadE(v1), r0 = river(v0), r1 = river(v1), k0 = cl(-5.3), k1 = cl(-5.3);
    if (lawn) ruled("grass", up(w, v0, cl(lawnY(v0))), up(roadW(v0), v0, y0), up(roadW(v1), v1, y1), up(w, v1, cl(lawnY(v1))));
    if (v1 <= 121) ruled("asphalt", up(lawn ? roadW(v0) : w, v0, y0), up(e0, v0, y0), up(e1, v1, y1), up(lawn ? roadW(v1) : w, v1, y1));
    ruled("grass", up(e0, v0, y0), up(r0, v0, k0), up(r1, v1, k1), up(e1, v1, y1));
    if (depth > 5.5) { const f = frame([r0, v0], [r1, v1], 1); slab(v0 < 60 ? "pile" : "concrete", f, 0, f.L, -depth, -5.1, -0.5, 0, true); } }                      // the river wall: sheet piles, then concrete
  if (depth > 0.5) { ruled("asphalt", up(77.5, -118, cl(-0.2)), up(E + 0.3, -118, cl(-0.4)), up(E + 0.3, -98, cl(-2)), up(77.5, -98, cl(-1.6))); const f = frame([E + 0.3, -121], [E + 0.3, -98], 1); slab("concrete", f, 0, f.L, cl(-5.8), 0.6, -0.3, 0, true); }
  // the wall that holds up the truck court, with the lower level's openings in it
  for (let i = 1, T = [40.5, 88, 100, 113, 120]; i < T.length; i++) { const f = frame([110.9, T[i - 1]], [110.9, T[i]], 1), a = courtY(T[i - 1]) + 1.1, b = courtY(T[i]) + 1.1, w0 = cl(-5.8);
    for (const o of [0, -0.35]) quad("aggr", at(f, 0, o ? 0 : w0, o), at(f, f.L, o ? 0 : w0, o), at(f, f.L, b, o), at(f, 0, a, o), [o ? -1 : 1, 0, 0], [[0, o ? 0 : w0], [f.L, o ? 0 : w0], [f.L, b], [0, a]]); ruled("coping", at(f, 0, a, 0.05), at(f, f.L, b, 0.05), at(f, f.L, b, -0.4), at(f, 0, a, -0.4)); }
  if (depth > 2) for (let v = 42; v < 100; v += 6.4) { const f = frame([110.9, v], [110.9, v + 5.5], 1); slab("dark", f, 0, f.L, cl(-2.9), -1.2, 0, 0.04); }
  for (const [x, y, r] of [[1236, 318, 4], [1240, 350, 4.6], [1238, 385, 4.4], [1246, 420, 5], [1258, 455, 4.6], [1272, 500, 5], [1278, 525, 5], [1278, 660, 3.6], [1292, 690, 4], [1288, 770, 4], [1297, 798, 3], [1296, 825, 3], [1306, 850, 3], [1312, 880, 4.6], [1326, 900, 5], [1330, 940, 4.6], [1338, 975, 4.6], [1345, 1010, 4.2], [1330, 1035, 4], [1350, 1060, 4.6], [1362, 1090, 4], [1352, 1115, 4.4], [1372, 1135, 4.4], [1385, 1170, 4], [1365, 1200, 5], [1397, 1210, 4.6], [1380, 1245, 5.4], [1402, 1262, 5], [1330, 1275, 5], [1300, 1285, 3.6], [1355, 1280, 4.4], [1236, 1190, 3.6]]) { const [u, v] = Q(x, y), g0 = groundY(u, v); trunks.push([u, g0 + r * 0.35, v, 1, r * 0.7, 1]); const c = ["#64793d", "#566d36", "#77894a"];
    for (let j = 0; j < 4; j++) plants.push([u + (j ? Math.cos(j * 2.1 + x) * r * 0.42 : 0), g0 + r * (j ? 0.62 : 0.95), v + (j ? Math.sin(j * 2.1 + x) * r * 0.42 : 0), r * (j ? 0.5 : 0.58), r * (j ? 0.42 : 0.5), r * (j ? 0.5 : 0.58), rnd() * 6, c[(j + x) % 3]]); }
  // the thicket on the bank: green and silver-green shrubs, thicker to the south, and a few conifers by the dock
  for (let i = 0; i < 78; i++) { const v = i < 14 ? -60 + i * 6 : 22 + (i - 14) * 1.75, a = roadE(v) + 2, b = river(v) - 1.5, u = a + (b - a) * rnd(), r = 1.5 + rnd() * 1.7, y = groundY(u, v); plants.push([u, y + r * 0.6, v, r, r * 0.85, r * 1.05, rnd() * 6, ["#5d7339", "#6f8544", "#93a390", "#4f6732", "#a3b09c"][(rnd() * 5) | 0]]); }
  const firs = [[133, -14], [137, 2], [139, 14], [131, -34]].flatMap(([u, v]) => [0, 1, 2].map((k) => [u, groundY(u, v) + 1.9 + k * 1.7, v, 2.1 - k * 0.55, 2.6, 2.1 - k * 0.55, k])); inst(new THREE.ConeGeometry(1, 1, 7), new THREE.MeshStandardMaterial({ color: "#3f5a3a", roughness: 1, flatShading: true, name: "usps-fir" }), firs);
  { const geo = new THREE.IcosahedronGeometry(1, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.86 + 0.24 * Math.abs(Math.sin(p.getX(i) * 9.1 + p.getY(i) * 5.3 + p.getZ(i) * 7.7)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } geo.computeVertexNormals(); inst(geo, new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 1, flatShading: true, name: "usps-leaf" }), plants); inst(new THREE.CylinderGeometry(0.14, 0.2, 1, 6), new THREE.MeshStandardMaterial({ color: "#5d4b3a", roughness: 1, name: "usps-trunk" }), trunks); }
  // the gate canopy on the truck court
  { const [u, v] = Q(1001.5, 1258); box("canopy", u - 4.6, v - 8.7, u + 4.6, v + 8.7, 6.9, 7.6); box("steel", u - 0.9, v - 4.5, u + 0.9, v + 4.5, 7.6, 8.0); for (const a of [-3.6, 3.6]) for (const b of [-6.5, 0, 6.5]) box("steel", u + a - 0.2, v + b - 0.2, u + a + 0.2, v + b + 0.2, 0, 6.9); for (const b of [-3.6, 3.6]) { box("rib", u - 1.1, v + b - 1.6, u + 1.1, v + b + 1.6, 0.1, 2.9); box("glass", u - 1.14, v + b - 1.2, u + 1.14, v + b + 1.2, 1.3, 2.3); } }

  // ======== the truck court's decks, which are raised, so they're always drawn; then its lines, trailers and light poles, which parking: false leaves out ========
  {
    const S0 = S + 4.4; pad("walk", [[W, S + 0.45], [Q(905, 1230)[0], S + 0.45], [Q(905, 1230)[0], S0], [W, S0]], 0.16);
    pad("asphalt", [[W, S0 + 0.02], Q(908, 1231), Q(1100, 1222), [110.9, 120], [113, 121], [143, 121], Q(1314, 1236), Q(1262, 1296), Q(880, 1302), Q(868, 1312), Q(606, 1318), Q(330, 1322)], 0.08);
    { const x = Q(905, 1230)[0]; pad("asphalt", [[x, 108], [110.5, 108], [110.5, 120.3], Q(1100, 1223), Q(908, 1232), [x, S0 + 0.1]], 0.07); }                                        // up to the foot of the southeast block
    for (const [w, a, b] of [[E + 0.05, 40.55, 84.5], [77.7, 84.5, 88], [77.7, 88, 94.4], [78.5, 94.4, 113], [78.5, 113, 119.9]]) ruled("asphalt", up(w, a, courtY(a)), up(110.6, a, courtY(a)), up(110.6, b, courtY(b)), up(w, b, courtY(b)));      // the truck court, 2 m up
    { const f = block(R(78.45, 97, 92, 117), 2, "concrete", 0, "concrete", false); slab("concrete", f[1], 0, f[1].L, 2, 3, -0.3, 0.02, true); }
    { const f = frame(Q(606, 1317), Q(868, 1311)); slab("concrete", f, 0, f.L, 0, 1.25, -0.3, 0.1, true); }                                                                        // the parapet over the tracks
  }
  if (parking) {
    const ln2 = (a, b, m = "paint", r = 0.09) => { const f = frame(a, b); quad(m, at(f, 0, 0.14, -r), at(f, f.L, 0.14, -r), at(f, f.L, 0.14, r), at(f, 0, 0.14, r), [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]); };
    ln2(Q(540, 1270), Q(760, 1262)); ln2(Q(760, 1262), Q(880, 1254)); ln2(Q(480, 1278), Q(760, 1266)); for (let x = 345; x < 460; x += 22) ln2(Q(x, 1270), Q(x + 11, 1270), "coping"); for (let y = 1243; y < 1310; y += 7) { const [u, v] = Q(330, y); ln2([u - 1.2, v], [u + 1.2, v], "coping", 0.3); }
    const EQ = (x, y) => Q((1780 + x) * 0.6017, (400 + y) * 0.6017), tr = [];                                                                          // from the full-size orthophoto's crop
    for (const [x, y, l = 14.4] of [[228, 140], [232, 233], [234, 345, 11.5], [139, 200, 12], [159, 217, 12.4], [140, 288, 11.6], [163, 304, 12], [141, 385, 12], [161, 390, 12], [147, 1140, 12], [167, 1140, 12], [187, 1130, 9], [147, 1225, 9], [169, 1218, 9], [190, 1206, 12], [147, 1300, 10], [170, 1300, 10], [192, 1296, 12], [97, 1165, 11], [260, 918, 7], [263, 1000, 7]]) tr.push([...EQ(x, y), 0, l]);
    for (const [x, y, l = 13] of [[296, 722], [314, 820], [327, 915], [344, 1035], [352, 1120], [340, 1170, 11], [364, 1205], [350, 1255, 11], [377, 1290]]) tr.push([...EQ(x, y), 0.13, l]);
    for (const y of [397, 442, 466, 488]) tr.push([...EQ(284, y), 1.5708, 6.4]); for (const x of [555, 598, 641, 684, 727, 772, 815]) tr.push([...Q(x, 1246 - (x - 555) * 0.024), 1.5708, 10.2]); tr.push([...Q(728, 1297), 1.5708, 14.4]);
    for (const x of [1086, 1096, 1106, 1116]) tr.push([...Q(x, 1181), 0, 8]); tr.push([...Q(1303, 1192), -0.35, 12], [...Q(1284, 1230), -0.8, 12], [...Q(1244, 1262), -1.35, 11]);
    const bx = new THREE.BoxGeometry(1, 1, 1), tone = ["#ececea", "#dcdedd", "#f3f2ee", "#cfd2d3"], off = (t, d) => [t[0] + Math.sin(t[2]) * d, t[1] + Math.cos(t[2]) * d];
    inst(bx, new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.75, name: "usps-trailer" }), tr.map((t, i) => [t[0], groundY(t[0], t[1]) + 2.54, t[1], 2.55, 2.8, t[3], t[2], tone[i % 4]]));
    inst(bx, M.dark.m, tr.flatMap((t) => { const a = off(t, t[3] * 0.32), b = off(t, -t[3] * 0.3), y = groundY(t[0], t[1]) - 0.08; return [[a[0], y + 0.55, a[1], 2.3, 0.94, 2.3, t[2]], [b[0], y + 0.64, b[1], 1.7, 1.1, 0.35, t[2]], [t[0], y + 1.11, t[1], 0.9, 0.2, t[3] * 0.9, t[2]]]; }));
    for (const [x, y] of [[1210, 330], [1232, 560], [1245, 700], [1262, 810], [1196, 960], [1196, 1100], [1180, 1218]]) { const [u, v] = Q(x, y), h = groundY(u, v); bar("coping", [u, h, v], [u, h + 10.5, v], 0.11); bar("coping", [u - 1.6, h + 10.5, v], [u + 0.1, h + 10.5, v], 0.08); box("coping", u - 2.1, v - 0.2, u - 1.3, v + 0.2, h + 10.3, h + 10.6); }
  }

  for (const k of Object.values(M)) { if (!k.p.length) continue; const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute(k.p, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(k.n, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(k.t, 2)); const m = new THREE.Mesh(b, k.m); m.name = k.m.name; m.castShadow = m.receiveShadow = true; g.add(m); }
  return g;
}
