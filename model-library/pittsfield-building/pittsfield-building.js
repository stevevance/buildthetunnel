/*
 * The Pittsfield Building, 55 E. Washington St. at Wabash Ave., Chicago: Graham, Anderson, Probst & White, 1927, a Chicago
 * Landmark since 2002. Shown as it stands today. For Chicago Cityscape's Development Map.
 *
 *   import { buildPittsfieldBuilding, PITTSFIELD_BUILDING_CENTRE } from "./pittsfield-building.js";
 *   scene.add(buildPittsfieldBuilding({ THREE, origin: PITTSFIELD_BUILDING_CENTRE }));
 *
 * Where the dimensions come from (sources and licenses are in pittsfield-building.md):
 *   documented  38 stories, a 21-story base that fills the lot, setbacks at the 22nd, 35th and 38th floors, black granite
 *               below terra cotta, a copper roof (the City's landmark designation report, 2001)
 *   measured    the lot (OpenStreetMap way 124865459); the tower, wings, crown, light court and rooftop units in plan
 *               (Cook County's 2025 orthophoto, checked against the floor plans in the landmark report); the heights of
 *               the main roof 84.7 m, its gutters 81.5, the wings 131, the tower's shoulder 140.8, the light court's floor
 *               21.4 and the rooftop rooms (2022 LiDAR)
 *   scaled      the crown: the LiDAR missed it, so its cornice (150.3 m) and lantern (163.2 m) come from a 2005 aerial photo
 *               whose camera was solved from the LiDAR heights, +-1.5 m. The report's 557 ft (169.8 m) doesn't fit that photo;
 *               see pittsfield-building.md. Also the window bays, from photos and the floor plans
 *   assumed     the south wall's and the light court's brick and windows, the lower floors' heights, the aging
 *
 * 31,700 triangles, 12 materials. Replaces OpenStreetMap way 124865459 only. Not drawn: the Garland Building, the 'L', and the building's lettering.
 * Coordinates are local meters: x east, y up, z south; the street is y = 0. It needs a browser: the textures are painted on canvases.
 */
export const PITTSFIELD_BUILDING_CENTRE = [-87.625739, 41.882954];
export const PITTSFIELD_BUILDING_BBOX = [-87.626062, 41.882770, -87.625412, 41.883136];   // west, south, east, north

// OpenStreetMap way 124865459's corners, in meters from the center (x east, z south)
const OUTLINE = [[-25.0, -17.69], [25.05, -18.15], [25.57, 17.99], [-24.5, 18.44]];
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(PITTSFIELD_BUILDING_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - PITTSFIELD_BUILDING_CENTRE[1]) * KZ];
}

/** The basemap building the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function pittsfieldBuildingBuildingFootprints(origin = PITTSFIELD_BUILDING_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}
export const pittsfieldBuildingFootprints = pittsfieldBuildingBuildingFootprints;   // the shorter name
export const pittsfieldBuildingSite = pittsfieldBuildingBuildingFootprints;

// ---------- the plan, square to the building (it stands 0.6 degrees off the axes) ----------
const HW = 25.03, HD = 18.05, SOUTH = 18.0, TURN = 0.011, MID = [0.28, 0.15];
const CORE = { x: 12, z0: -18.05, z1: -0.6 };                       // the tower, sheer with the Washington face
const WING = { x: 14.2, z0: -14.6, z1: -3.0 };                      // its east and west wings, up to the 35th floor
const CROWN = { x: 9.3, z0: -15.6, z1: -3.2 };                      // the gabled top
const COURT = { x: 10.6, z0: -0.6, z1: 11.8, y: 21.4 };             // the light court, over the five-story atrium
// ---------- heights ----------
const F2 = 5.6, F6 = 21.1, ROOF = 81.5, RIDGE = 84.7, BF = (ROOF - F6) / 16, TF = 3.64;   // ROOF: the gutters behind the street parapets; RIDGE: the main roof
const WTOP = 130.2, CTOP = ROOF + 16 * TF, CORNICE = 150.3, TOP = 163.2;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const LOW = range(4, (i) => F2 + i * (F6 - F2) / 4), BASE = range(16, (i) => F6 + i * BF), TOWER = range(16, (i) => ROOF + i * TF);

export function buildPittsfieldBuilding({ THREE, origin = PITTSFIELD_BUILDING_CENTRE } = {}) {
  let seed = 55;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  const grey = (v) => { const g = Math.round(255 * Math.min(1, v)); return "rgb(" + g + "," + g + "," + g + ")"; };
  // terra cotta: 9.6 x 9.6 m of blocks, 1.2 x 0.6 m, in running bond; a few replaced ones; faint soot
  const terraTex = paint(1024, 1024, (c, n) => {
    const M = n / 9.6;
    c.fillStyle = "#c9c4ba"; c.fillRect(0, 0, n, n);
    for (let r = 0; r < 16; r++) for (let i = -1; i < 8; i++) { c.fillStyle = grey(rnd() < 0.03 ? 0.905 : 0.93 + rnd() * 0.07); c.fillRect((i * 1.2 + (r % 2) * 0.6) * M + 1.5, r * 0.6 * M + 1.5, 1.2 * M - 3, 0.6 * M - 3); }
    for (let i = 0; i < 80; i++) { const x = rnd() * n, y = rnd() * n, l = (1 + rnd() * 3) * M, g = c.createLinearGradient(0, y, 0, y + l); g.addColorStop(0, "rgba(92,80,62,0.12)"); g.addColorStop(1, "rgba(92,80,62,0)"); c.fillStyle = g; c.fillRect(x, y, 3 + rnd() * 10, l); }
  });
  // a pair's spandrel: vertical ribs, 1.6 m to the tile
  const ribTex = paint(256, 128, (c, w, h) => {
    c.fillStyle = "#a39a8b"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 6; i++) { const x = i * w / 6; c.fillStyle = "#f4f0e8"; c.fillRect(x + 8, 0, 17, h); c.fillStyle = "#c9c1b3"; c.fillRect(x + 25, 0, 6, h); }
    c.fillStyle = "#eee9df"; c.fillRect(0, 0, w, 14); c.fillRect(0, h - 16, w, 16); c.fillStyle = "#8d8475"; c.fillRect(0, 14, w, 4); c.fillRect(0, h - 19, w, 3);
  });
  // a single window's spandrel: a sunk panel
  const panelTex = paint(128, 128, (c, w, h) => { c.fillStyle = "#f3efe6"; c.fillRect(0, 0, w, h); c.fillStyle = "#a79e90"; c.fillRect(14, 22, w - 28, h - 44); c.fillStyle = "#e6e0d4"; c.fillRect(20, 29, w - 40, h - 56); });
  // Gothic lace: rows of little pointed arches under tracery, 1.2 m to the tile
  const laceTex = paint(256, 256, (c, w, h) => {
    c.fillStyle = "#efeae0"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#82796b";
    for (let i = 0; i < 4; i++) {
      const x = i * 64;
      c.fillRect(x + 14, 26, 14, 40); c.fillRect(x + 36, 26, 14, 40);
      c.beginPath(); c.arc(x + 32, 92, 14, 0, 7); c.fill();
      c.fillRect(x + 14, 122, 14, 46); c.fillRect(x + 36, 122, 14, 46);
      c.beginPath(); c.moveTo(x + 8, h); c.lineTo(x + 8, 222); c.quadraticCurveTo(x + 12, 198, x + 32, 186); c.quadraticCurveTo(x + 52, 198, x + 56, 222); c.lineTo(x + 56, h); c.fill();
    }
    c.fillStyle = "#b9b0a1"; c.fillRect(0, 12, w, 5); c.fillRect(0, 176, w, 4);
  });
  // windows: 8 double-hung sashes, with blinds at different heights
  const winTex = paint(1024, 512, (c) => {
    const blind = [0, 0.32, 0, 0.55, 0.18, 0, 0.8, 0.42], sky = ["#5d6b74", "#4b565d", "#68767e", "#535e65", "#424c53", "#5a6972", "#505a60", "#606d75"];
    for (let i = 0; i < 8; i++) {
      const x = (i % 4) * 256, y = i < 4 ? 0 : 256, g = c.createLinearGradient(0, y, 0, y + 256);
      g.addColorStop(0, sky[i]); g.addColorStop(1, "#2c3338"); c.fillStyle = "#33302c"; c.fillRect(x, y, 256, 256);
      c.fillStyle = g; c.fillRect(x + 18, y + 14, 220, 226);
      if (blind[i]) { c.fillStyle = i % 2 ? "#a9a698" : "#8f8d84"; c.fillRect(x + 18, y + 14, 220, 226 * blind[i]); }
      c.fillStyle = "#33302c"; c.fillRect(x + 10, y + 122, 236, 13);
    }
  });
  const brickTex = paint(512, 512, (c, n) => {                      // buff brick, 4 x 4 m
    c.fillStyle = "#b9b2a4"; c.fillRect(0, 0, n, n);
    for (let r = 0; r < 52; r++) for (let i = -1; i < 18; i++) { c.fillStyle = grey(0.84 + rnd() * 0.16); c.fillRect(i * 28.44 + (r % 2) * 14.2 + 1, r * 9.846 + 1, 26.6, 8); }
    for (let i = 0; i < 24; i++) { const x = rnd() * n, y = rnd() * n, g = c.createLinearGradient(0, y, 0, y + 150); g.addColorStop(0, "rgba(70,60,46,0.16)"); g.addColorStop(1, "rgba(70,60,46,0)"); c.fillStyle = g; c.fillRect(x, y, 8 + rnd() * 20, 150); }
  });
  const copperTex = paint(512, 512, (c, n) => {                     // weathered copper, 6 x 6 m: battens and lapped sheets
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, n, n);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = grey(0.82 + rnd() * 0.18); c.fillRect(x * 64, y * 64, 64, 64); }
    for (let i = 0; i < 90; i++) { const x = rnd() * n; c.fillStyle = rnd() < 0.5 ? "rgba(255,255,255,0.14)" : "rgba(30,60,50,0.13)"; c.fillRect(x, rnd() * n, 2 + rnd() * 6, 40 + rnd() * 120); }
    for (let i = 0; i < 8; i++) { c.fillStyle = "#8ba398"; c.fillRect(i * 64, 0, 8, n); c.fillRect(0, i * 64, n, 6); c.fillStyle = "#ffffff"; c.fillRect(i * 64 + 8, 0, 4, n); }
  });
  // the main roof in plan, after the 2025 orthophoto: seams, drains with their stains, paver walks
  const X0 = -HW, Z0 = -HD, PW = 2 * HW, PD = 2 * HD;
  const deckTex = paint(1024, 740, (c, w, h) => {
    c.setTransform(w / PW, 0, 0, h / PD, -X0 * w / PW, -Z0 * h / PD);
    c.fillStyle = "#b9bab6"; c.fillRect(X0, Z0, PW, PD);
    for (let i = 0; i < 2600; i++) { c.fillStyle = rnd() < 0.5 ? "rgba(90,88,80,0.08)" : "rgba(255,255,255,0.10)"; const r = 0.2 + rnd() * 0.9; c.fillRect(X0 + rnd() * PW, Z0 + rnd() * PD, r, r * 2); }
    c.fillStyle = "rgba(96,98,96,0.5)";
    for (let x = -18; x < -11; x += 0.95) c.fillRect(x, 2, 0.07, 16);
    for (let z = -16; z < 18; z += 1) c.fillRect(-24, z, 6, 0.06);
    for (let x = -10; x < 9; x += 1.4) c.fillRect(x, 12, 0.07, 6);
    for (let x = 12; x < 20; x += 1) c.fillRect(x, -17, 0.07, 10);
    const line = (pts, wide, col) => { c.strokeStyle = col; c.lineWidth = wide; c.beginPath(); pts.forEach(([x, z], i) => i ? c.lineTo(x, z) : c.moveTo(x, z)); c.stroke(); };
    line([[-22.8, 5.3], [-17.3, 11.2]], 0.14, "rgba(60,58,54,0.6)"); line([[14.8, -16.6], [17, -11.5]], 0.14, "rgba(60,58,54,0.6)");
    for (const w0 of [[[-18, -3.5], [-14.6, 0], [-10.8, 0.1]], [[11.2, 0.6], [17.6, 0.6], [17.6, -5.6], [24, -6]]]) { line(w0, 0.95, "#7b7567"); line(w0, 0.75, "#a39c8b"); }
    for (const [x, z] of [[-17.2, 11.3], [17.2, -11.3]]) { const g = c.createRadialGradient(x, z, 0, x, z, 1.8); g.addColorStop(0, "rgba(104,70,40,0.75)"); g.addColorStop(1, "rgba(104,70,40,0)"); c.fillStyle = g; c.fillRect(x - 2, z - 2, 4, 4); }
  });

  // ======== materials, one mesh each ========
  const mat = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, vertexColors: true, ...o });
  const MATS = {
    terra: [mat({ map: terraTex }), 9.6, 9.6], rib: [mat({ map: ribTex }), 1.6, 0], panel: [mat({ map: panelTex }), 0, 0], lace: [mat({ map: laceTex }), 1.2, 0],
    window: [mat({ map: winTex, roughness: 0.6 }), 0, 0], brick: [mat({ map: brickTex }), 4, 4], copper: [mat({ map: copperTex, roughness: 0.8 }), 6, 6], deck: [mat({ map: deckTex, roughness: 0.95 }), 0, 0],
    granite: [mat({ roughness: 0.55 }), 1, 1], bronze: [mat({ roughness: 0.6, metalness: 0.2 }), 1, 1], shop: [mat({ roughness: 0.55 }), 1, 1], metal: [mat({ roughness: 0.75, metalness: 0.1 }), 1, 1],
  };
  const buf = {}; for (const k in MATS) buf[k] = { p: [], n: [], u: [], c: [] };
  const lin = {}; const colour = (hex) => lin[hex] || (lin[hex] = (() => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; })());
  const CREAM = 0xeae5d9, SOOT = 0xd8d0c1, SNOW = 0xf1eee6, BUFF = 0xd6cbb4, GREEN = 0xadccbf, DGREEN = 0x86a89a, GRANITE = 0x24262a, BRONZE = 0x7c6240, GREY = 0xb4b6b3;

  // one triangle or quad: corners counterclockwise from outside, uv pairs, a color
  const tri = (m, a, b, c, ua, ub, uc, hex) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n) || 1, o = buf[m], k = colour(hex);
    o.p.push(...a, ...b, ...c); o.u.push(...ua, ...ub, ...uc); for (let i = 0; i < 3; i++) { o.n.push(n[0] / l, n[1] / l, n[2] / l); o.c.push(...k); }
  };
  const quad = (m, a, b, c, d, uv, hex) => { tri(m, a, b, c, uv[0], uv[1], uv[2], hex); tri(m, a, c, d, uv[0], uv[2], uv[3], hex); };
  /*
   * A wall's own frame: o a point on it, n its outward direction (in plan). at(u, y, d) is a point u meters to the right seen
   * from outside, y up, and d meters out from the wall.
   */
  const frame = (ox, oz, nx, nz) => ({ at: (u, y, d) => [ox + u * nz + d * nx, y, oz - u * nx + d * nz] });
  // a box in a wall's frame. skip: the faces to leave out (f front, b back, l, r, t top, u underside)
  const box = (m, F, u0, u1, y0, y1, d0, d1, hex, skip = "b") => {
    const P = F.at, [, su, sv] = MATS[m], fit = (w, h, a, b) => { const U = su ? [a / su, (a + w) / su] : [0, 1], V = sv ? [b / sv, (b + h) / sv] : [0, 1]; return [[U[0], V[0]], [U[1], V[0]], [U[1], V[1]], [U[0], V[1]]]; };
    const on = (f) => !skip.includes(f), w = u1 - u0, h = y1 - y0, t = d1 - d0;
    if (on("f")) quad(m, P(u0, y0, d1), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d1), fit(w, h, u0, y0), hex);
    if (on("b")) quad(m, P(u1, y0, d0), P(u0, y0, d0), P(u0, y1, d0), P(u1, y1, d0), fit(w, h, u0, y0), hex);
    if (on("r")) quad(m, P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), fit(t, h, u1, y0), hex);
    if (on("l")) quad(m, P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), fit(t, h, u0, y0), hex);
    if (on("t")) quad(m, P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), fit(w, t, u0, 0), hex);
    if (on("u")) quad(m, P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), fit(w, t, u0, 0), hex);
  };
  const PLAN = frame(0, 0, 0, 1);                                   // u is x, d is z: for anything placed in plan
  const block = (m, x0, x1, z0, z1, y0, y1, hex, skip = "u") => box(m, PLAN, x0, x1, y0, y1, z0, z1, hex, skip);
  // a flat shape in a wall's frame, pushed out from d0 to d1; pts counterclockwise [u, y], with an optional hole
  const plate = (m, F, pts, d0, d1, hex, hole, back = true) => {
    const V = (p) => new THREE.Vector2(p[0], p[1]), all = hole ? [...pts, ...hole] : pts, [, su, sv] = MATS[m], uv = (p) => [p[0] / (su || 1.2), p[1] / (sv || 1.2)];
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts.map(V), hole ? [hole.map(V)] : [])) {
      const A = all[a], B = all[b], C = all[c], ccw = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) > 0, [Q, R] = ccw ? [B, C] : [C, B];
      tri(m, F.at(...A, d1), F.at(...Q, d1), F.at(...R, d1), uv(A), uv(Q), uv(R), hex);
      if (back) tri(m, F.at(...A, d0), F.at(...R, d0), F.at(...Q, d0), uv(A), uv(R), uv(Q), hex);
    }
    const rim = (r, flip) => r.forEach((p, i) => { const q = r[(i + 1) % r.length], [a, b] = flip ? [q, p] : [p, q]; quad(m, F.at(...a, d1), F.at(...a, d0), F.at(...b, d0), F.at(...b, d1), [uv(a), uv(a), uv(b), uv(b)], hex); });
    rim(pts, false); if (hole) rim(hole, true);
  };
  const windowAt = (F, u0, u1, y0, y1, d) => {
    const i = Math.floor(rnd() * 8), a = (i % 4) / 4 + 0.004, b = a + 0.242, t = i < 4 ? 0.996 : 0.496, s = t - 0.492, v = 0.82 + rnd() * 0.18, g = Math.round(255 * v);
    quad("window", F.at(u0, y0, d), F.at(u1, y0, d), F.at(u1, y1, d), F.at(u0, y1, d), [[a, s], [b, s], [b, t], [a, t]], (g << 16) | (g << 8) | g);
  };
  // a projecting band of Gothic lace with its little buttresses
  const lace = (F, u0, u1, y0, y1, d0, d1, hex, skip = "b") => {
    box("lace", F, u0, u1, y0, y1, d0, d1, hex, skip);
    const n = Math.max(2, Math.round((u1 - u0) / 0.9)), w = 0.2;
    for (let i = 0; i <= n; i++) { const u = u0 + w / 2 + 0.03 + (u1 - u0 - w - 0.06) * i / n; box("terra", F, u - w / 2, u + w / 2, y0 - 0.22, y1 + 0.18, d1 - 0.1, d1 + 0.14, hex, ""); }
  };

  /*
   * A stretch of the terra-cotta wall: piers between the window bays (cols: [center, opening width, 1 or 2 windows]), and at each floor a
   * recessed window and spandrel. floors are the floor heights, top the wall's; laces are the floors whose spandrel is Gothic lace.
   */
  const IN = -0.55, SP = -0.28;
  const wall = (F, u0, u1, floors, top, cols, { tint = CREAM, laces = [], ends = "", cap = true, sill = 0.95, head = 0.5, crest = 0 } = {}) => {
    const y0 = floors[0]; let u = u0;
    const skipTop = cap ? "" : "t";
    [...cols, [u1 + 1, 2, 0]].forEach(([c, w], i) => {               // the piers
      const a = u, b = i === cols.length ? u1 : c - w / 2;
      box("terra", F, a, b, y0, top, IN, 0, tint, "bu" + skipTop + (i === 0 && !ends.includes("l") ? "l" : "") + (i === cols.length && !ends.includes("r") ? "r" : ""));
      u = c + w / 2;
    });
    for (const [c, w, n] of cols) {
      const a = c - w / 2, b = c + w / 2;
      if (n === 2) box("terra", F, c - 0.17, c + 0.17, y0, top, IN, -0.12, tint, "bu" + skipTop);
      floors.forEach((y, k) => {
        const next = floors[k + 1] ?? top, y1 = y + sill, y2 = next - (k === floors.length - 1 ? crest : 0) - head, low = k ? y - head : y, m = laces.includes(k) ? "lace" : n === 2 ? "rib" : "panel";
        const parts = n === 2 ? [[a, c - 0.17], [c + 0.17, b]] : [[a, b]];
        for (const [p, q] of parts) { box(m, F, p, q, low, y1, IN, laces.includes(k) ? -0.06 : SP, tint, "blr" + (k ? "" : "u")); windowAt(F, p, q, y1, y2, IN); }
        if (k === floors.length - 1) box(laces.includes(k + 1) ? "lace" : "terra", F, a, b, y2, top, IN, laces.includes(k + 1) ? -0.06 : SP, tint, "blr" + skipTop);
      });
    }
  };

  // ======== the 21-story base ========
  const N = frame(0, -HD, 0, -1), E = frame(HW, 0, 1, 0), W = frame(-HW, 0, -1, 0), S = frame(0, SOUTH, 0, 1);
  const NCOLS = (s, p) => [[-22.3, s, 1], [-18, p, 2], [-13.6, p, 2], [-9.2, s, 1], [-4.6, p, 2], [0, p, 2], [4.6, p, 2], [9.2, s, 1], [13.6, p, 2], [18, p, 2], [22.3, s, 1]];
  const SCOLS = (s, p) => [[-15.9, s, 1], [-13.3, s, 1], [-9.7, p, 2], [-4.85, p, 2], [0, p, 2], [4.85, p, 2], [9.7, p, 2], [13.3, s, 1], [15.9, s, 1]];
  for (const [F, half, cols] of [[N, HW, NCOLS], [E, HD, SCOLS], [W, HD, SCOLS]]) {
    const [a, b] = F === N ? [-half, half] : F === E ? [-SOUTH, HD] : [-HD, SOUTH];   // right end of the east wall is its north end
    // floors 2 to 5: wider windows under a corbelled belt
    wall(F, a, b, LOW, F6 - 0.05, cols(1.8, 3.8), { tint: SOOT, cap: false });
    for (const [c, w, n] of cols(1.8, 3.8)) if (n === 2) {
      lace(F, c - w / 2 - 0.25, c + w / 2 + 0.25, F6 - 0.35, F6 + 1.05, -0.5, 0.42, SOOT);
      for (const e of [c - w / 2 - 0.13, c + w / 2 + 0.13]) box("lace", F, e - 0.1, e + 0.1, F2 + 0.45, F6 - 0.6, -0.1, 0.07, SOOT, "b");   // the patterned strips beside each pair
    }
    // floors 6 to 21; on Washington the tower's bays go on up
    const flank = (c) => F !== N || Math.abs(c[0]) > 12;
    if (F === N) {
      wall(F, a, -CORE.x, BASE, ROOF, cols(1.5, 3.3).filter((c) => c[0] < -12), { laces: [12, 16] });
      wall(F, CORE.x, b, BASE, ROOF, cols(1.5, 3.3).filter((c) => c[0] > 12), { laces: [12, 16] });
      wall(F, -CORE.x, CORE.x, BASE, ROOF, cols(1.5, 3.3).filter((c) => !flank(c)), { cap: false });
    } else wall(F, a, b, BASE, ROOF, cols(1.5, 3.3), { laces: [12, 16] });
    // the parapet, with a gabled head on the piers between the pairs
    const dy = F === N ? 0.06 : 0, runs = F === N ? [[a, -CORE.x], [CORE.x, b]] : [[a, b]];
    for (const [p, q] of runs) {
      box("terra", F, p, q, ROOF, ROOF + 1.3 + dy, -0.62, -0.16, CREAM, "u");
      for (const c of cols(1.5, 3.3)) if (c[2] === 2 && c[0] > p && c[0] < q) lace(F, c[0] - 1.7, c[0] + 1.7, ROOF - 0.35, ROOF + 1.75, -0.5, 0.08, CREAM, "");
    }
    for (const u of F === N ? [-20.2, -15.8, 15.8, 20.2] : [-12, -7.27, -2.42, 2.42, 7.27, 12]) plate("terra", F, [[u - 0.42, ROOF - 2], [u + 0.42, ROOF - 2], [u + 0.42, ROOF + 2.5], [u, ROOF + 3.3], [u - 0.42, ROOF + 2.5]], -0.75, 0.22, SNOW);
  }
  for (const x of [-1, 1]) block("terra", x < 0 ? -HW - 0.03 : HW - 1.25, x < 0 ? -HW + 1.25 : HW + 0.03, -HD - 0.03, -HD + 1.25, ROOF - 0.1, ROOF + 1.75, CREAM);   // the corner posts

  // ======== the ground floor: black granite, bronze shopfronts, a terra-cotta frieze ========
  const shops = (F, a, b, bays) => {
    let u = a;
    for (const [c, w, kind] of [...bays, [b + 1, 2]]) {
      const e = kind ? c - w / 2 : b;
      box("granite", F, u, e, 0, 4.85, -1.1, 0, GRANITE, "but" + (u === a ? "l" : "") + (kind ? "" : "r"));
      if (!kind) break;
      const l = c - w / 2, r = c + w / 2; u = r;
      if (kind === "wall") { box("granite", F, l, r, 0, 4.85, -1.1, -0.12, 0x2d3034, "blrut"); continue; }
      if (kind === "freight") { box("metal", F, l, r, 0, 4.0, -1.1, -0.35, 0x565a5c, "blru"); box("granite", F, l, r, 4.0, 4.85, -1.1, -0.1, GRANITE, "blrt"); continue; }
      box("lace", F, l, r, 4.05, 4.85, -1.1, -0.14, 0xb08d5c, "blrt");                          // the bronze valance
      if (kind === "door") {
        box("shop", F, l, r, 0, 4.05, -1.2, -1.0, 0x2a2d2e, "blrut");
        box("bronze", F, l, r, 2.6, 2.85, -1.0, -0.82, BRONZE, "b");
        for (let i = 0; i <= 4; i++) { const v = l + 0.07 + (w - 0.14) * i / 4; box("bronze", F, v - 0.06, v + 0.06, 0, 4.05, -0.98, -0.84, BRONZE, "but"); }
      } else {
        box("granite", F, l, r, 0, 0.7, -1.1, -0.2, GRANITE, "blru");
        box("shop", F, l, r, 0.7, 4.05, -0.6, -0.5, 0x59636a, "blrut");
        for (const v of [l + 0.06, c, r - 0.06]) box("bronze", F, v - 0.06, v + 0.06, 0.7, 4.05, -0.48, -0.36, BRONZE, "but");
        box("bronze", F, l, r, 3.0, 3.12, -0.48, -0.37, BRONZE, "blr");
      }
    }
    // the frieze over the ground floor, with its row of small corbels
    box("terra", F, a - (F === N ? 0.14 : 0), b + (F === N ? 0.14 : 0), 4.85, F2 + 0.35, -0.6, F === N ? 0.16 : 0.14, SOOT, F === N ? "b" : "blr");
    for (let v = a + 0.5; v < b - 0.3; v += 0.92) box("terra", F, v - 0.16, v + 0.16, 4.62, 4.97, -0.02, 0.24, SOOT, "b");
  };
  shops(N, -HW, HW, NCOLS(3.3, 3.5).map(([c]) => [c, Math.abs(c) > 22 ? 3.4 : 3.5, Math.abs(c) < 5 ? "door" : "shop"]));
  shops(W, -HD, SOUTH, [-15.2, -10.4, -5.6, -0.8, 4.1, 8.9, 14.4].map((c) => [c, 3.7, c === 8.9 ? "door" : "shop"]));   // the Wabash lobby is the sixth bay
  shops(E, -SOUTH, HD, [-14.4, -9.4, -4.4, 0.6, 5.6, 10.6, 15.2].map((c) => [c, 3.6, c < -9 ? "freight" : c < 9 ? "wall" : "shop"]));

  // ======== the south party wall and the light court ========
  const plain = (F, a, b, y0, y1, hex, centres, floors) => {        // brick, with windows set just proud of it
    box("brick", F, a, b, y0, y1, -0.4, 0, hex, "blrut");
    for (const y of floors) for (const u of centres) { windowAt(F, u - 0.75, u + 0.75, y + 0.95, y + 3.05, 0.06); box("terra", F, u - 0.85, u + 0.85, y + 0.78, y + 0.95, 0.01, 0.14, SOOT, "b"); }
  };
  plain(S, -HW, HW, 0, ROOF, BUFF, range(6, (i) => -7.25 + i * 2.9), BASE.slice(4));                  // the neighbor hides the lower 34 m
  plate("brick", S, [[-22.4, ROOF], [22.4, ROOF], [18.2, RIDGE], [-18.2, RIDGE]], -0.4, 0, BUFF);
  for (const s of [-1, 1]) box("terra", S, Math.min(s * 18.3, s * HW), Math.max(s * 18.3, s * HW), ROOF - 0.1, ROOF + 1.2, -0.46, 0.06, CREAM, "");
  box("terra", S, -18.3, 18.3, RIDGE - 0.1, RIDGE + 0.6, -0.45, 0.05, CREAM, "");
  box("terra", S, -4.2, 4.2, RIDGE - 3.6, RIDGE + 1.5, -0.55, 0.12, CREAM, "");                  // where the building's name is (left blank)
  for (const [u, y] of [[-20.8, ROOF], [-9.6, RIDGE], [9.6, RIDGE]]) plate("terra", S, [[u - 0.9, y - 2.4], [u + 0.9, y - 2.4], [u + 0.9, y + 1.5], [u, y + 2.4], [u - 0.9, y + 1.5]], -0.7, 0.2, CREAM);
  const CN = frame(0, COURT.z0, 0, 1), CS = frame(0, COURT.z1, 0, -1), CW = frame(-COURT.x, 5.6, 1, 0), CE = frame(COURT.x, 5.6, -1, 0), half = (COURT.z1 - COURT.z0) / 2;
  const eight = range(8, (i) => -9.1 + i * 2.6), five = range(5, (i) => -4.9 + i * 2.45), WHITE = 0xddd6c6;
  plain(CN, -COURT.x, COURT.x, COURT.y, ROOF, WHITE, eight, BASE); plain(CS, -COURT.x, COURT.x, COURT.y, RIDGE, WHITE, eight, BASE);
  plain(CW, -half, half, COURT.y, RIDGE, WHITE, five, BASE); plain(CE, -half, half, COURT.y, RIDGE, WHITE, five, BASE);
  for (const [F, h] of [[CS, COURT.x], [CW, half], [CE, half]]) box("terra", F, -h, h, RIDGE - 0.2, RIDGE + (F === CS ? 0.65 : 0.6), -0.45, 0.08, CREAM, "");
  // the court's floor, over the atrium: a dark roof with two seams
  block("metal", -COURT.x, COURT.x, COURT.z0, COURT.z1, COURT.y - 0.3, COURT.y, 0x5a5c57, "ufblr");
  for (const x of [-8.2, 4]) block("metal", x, x + 0.25, COURT.z0 + 0.4, COURT.z1 - 0.4, COURT.y, COURT.y + 0.12, 0x8a8c85);
  block("metal", -8, 10, 5.6, 5.85, COURT.y, COURT.y + 0.18, 0x8a8c85);

  // ======== the main roof, and what stands on it (the 2025 orthophoto; heights assumed) ========
  const RY = RIDGE + 0.1, GY = ROOF + 0.1;
  // a piece of roof: four corners [x, z, height], turned to face up
  const roof = (...r) => {
    const area = r.reduce((s, [x, z], i) => { const q = r[(i + 1) % 4]; return s + x * q[1] - q[0] * z; }, 0), v = area > 0 ? [...r].reverse() : r;
    quad("deck", ...v.map(([x, z, y]) => [x, y, z]), v.map(([x, z]) => [(x - X0) / PW, 1 - (z - Z0) / PD]), 0xffffff);
  };
  const flat = (x0, x1, z0, z1, y) => roof([x0, z0, y], [x1, z0, y], [x1, z1, y], [x0, z1, y]);
  // flat over the middle; behind the street parapets it slopes down 3.2 m to a gutter (LiDAR)
  const ZS = SOUTH - 0.4, XI = COURT.x + 0.3;
  flat(-XI, XI, COURT.z1 + 0.35, ZS, RY);
  for (const s of [-1, 1]) {
    flat(...[s * XI, s * 18.2].sort((p, q) => p - q), -12, ZS, RY);
    flat(...[s * 22.4, s * (HW - 0.5)].sort((p, q) => p - q), -HD + 0.5, ZS, GY); flat(...[s * 11.5, s * 22.4].sort((p, q) => p - q), -HD + 0.5, -16.6, GY);
    roof([s * 22.4, -16.6, GY], [s * 22.4, ZS, GY], [s * 18.2, ZS, RY], [s * 18.2, -12, RY]); roof([s * 11.5, -16.6, GY], [s * 22.4, -16.6, GY], [s * 18.2, -12, RY], [s * 11.5, -12, RY]);
  }
  // a rooftop room, up to a height above the street
  const unit = (x0, x1, z0, z1, top, hex, m = "metal") => { block(m, x0, x1, z0, z1, x1 > 18 ? GY : RY - 0.1, top, hex); block("metal", x0 - 0.12, x1 + 0.12, z0 - 0.12, z1 + 0.12, top, top + 0.18, 0xc6c8c4, ""); };
  unit(12.05, 16.9, -2.7, 0.0, 88.2, CREAM, "terra"); unit(14.5, 16.9, -8, -2.95, 88.5, CREAM, "terra");
  unit(10.95, 22.3, 7.2, 10.9, 88.9, GREY); unit(8.9, 22.3, 12.3, 17.2, 92.2, BUFF, "brick"); unit(-0.3, 2.8, 13.3, 17.0, 90, 0xd5d8d8);
  block("metal", 2.95, 6.6, 14.4, 14.7, RY + 1.2, RY + 1.6, 0xc4c6c4, "");
  for (const x of [4, 6]) block("metal", x, x + 0.15, 14.47, 14.62, RY, RY + 1.2, 0x8c8f8d);
  // a round part: rings of [radius x, radius z, height], open or closed at the top
  const round = (m, x, z, rings, n, hex, cap, turn = 0) => {
    const at = ([a, b, y], i) => { const t = turn + i * 2 * Math.PI / n; return [x + a * Math.sin(t), y, z + b * Math.cos(t)]; };
    for (let r = 1; r < rings.length; r++) for (let i = 0; i < n; i++) quad(m, at(rings[r - 1], i), at(rings[r - 1], i + 1), at(rings[r], i + 1), at(rings[r], i), [[i / 4, 0], [(i + 1) / 4, 0], [(i + 1) / 4, 0.4], [i / 4, 0.4]], hex);
    const last = rings[rings.length - 1]; if (cap !== undefined) for (let i = 0; i < n; i++) tri(m, at(last, i), at(last, i + 1), [x, last[2], z], [0, 0], [1, 0], [0, 1], cap);
  };
  for (const [x, z] of [[13, 4.9], [17, 3.9]]) {                    // the two cooling towers
    round("metal", x, z, [[1.75, 1.75, RY + 0.5], [1.95, 1.95, RY + 3.6], [1.95, 1.95, RY + 4.1], [1.6, 1.6, RY + 4.1], [1.5, 1.5, RY + 3.5]], 20, 0xe2e4e2, 0x4c4f4f);
    round("metal", x, z, [[0.35, 0.35, RY + 3.5], [0.35, 0.35, RY + 3.85]], 8, 0x8a8d8c, 0x9a9d9c);
    for (let i = 0; i < 4; i++) { const t = i * Math.PI / 2 + 0.4; block("metal", x + 1.4 * Math.cos(t) - 0.1, x + 1.4 * Math.cos(t) + 0.1, z + 1.4 * Math.sin(t) - 0.1, z + 1.4 * Math.sin(t) + 0.1, RY, RY + 0.6, 0x77797a); }
  }

  // ======== the tower ========
  const TN = frame(0, CORE.z0, 0, -1), TS = frame(0, CORE.z1, 0, 1);
  const five5 = NCOLS(1.5, 3.3).filter((c) => Math.abs(c[0]) < 12);
  wall(TN, -CORE.x, CORE.x, TOWER, CTOP, five5, { laces: [11, 15, 16], tint: SNOW });
  wall(TS, -CORE.x, CORE.x, TOWER, CTOP, five5, { laces: [11, 15, 16], tint: SNOW });
  const zm = (CORE.z0 + CORE.z1) / 2, hd = (CORE.z1 - CORE.z0) / 2, wm = (WING.z0 + WING.z1) / 2, wh = (WING.z1 - WING.z0) / 2;
  for (const s of [-1, 1]) {
    const F = frame(s * CORE.x, zm, s, 0), G = frame(s * WING.x, wm, s, 0), low = TOWER.slice(0, 13), up = TOWER.slice(13);
    const n = (z) => -s * (z - zm);                                 // the core's frame: u from a z
    // beside the wings, up to the 35th floor: one window at each corner
    for (const [z0, z1] of [[CORE.z0, WING.z0], [WING.z1, CORE.z1]]) {
      const [a, b] = [n(z0), n(z1)].sort((p, q) => p - q);
      wall(F, a, b, low, WTOP, [[(a + b) / 2, 1.4, 1]], { tint: SNOW, cap: false, crest: WTOP - ROOF - 13 * TF });
    }
    // above them, five bays: 1, 1, 2, 1, 1
    wall(F, -hd, hd, [WTOP, ...up.slice(1)], CTOP, [[-7.1, 1.4, 1], [-3.7, 1.4, 1], [0, 3.2, 2], [3.7, 1.4, 1], [7.1, 1.4, 1]], { tint: SNOW, laces: [1, 2, 3], cap: false });
    // the wing: 1, 2, 1, and a window in each return
    wall(G, -wh, wh, low, WTOP, [[-3.9, 1.4, 1], [0, 3.2, 2], [3.9, 1.4, 1]], { tint: SNOW, laces: [12, 13], cap: false, crest: WTOP - ROOF - 13 * TF });
    for (const [z, d] of [[WING.z0, -1], [WING.z1, 1]]) {
      const R = frame(s * (CORE.x + WING.x) / 2, z, 0, d), h = (WING.x - CORE.x) / 2;
      wall(R, -h, h, low, WTOP, [[0, 0.95, 1]], { tint: SNOW, cap: false, crest: WTOP - ROOF - 13 * TF });
    }
    const x0 = s < 0 ? -WING.x : CORE.x, x1 = s < 0 ? -CORE.x : WING.x;
    block("metal", x0 + 0.03, x1 - 0.03, WING.z0 + 0.03, WING.z1 - 0.03, WTOP - 0.2, WTOP + 0.06, 0xa8a99f, "ufblr");
    box("terra", G, -wh - 0.04, wh + 0.04, WTOP - 0.05, WTOP + 0.95, -0.5, 0.05, SNOW, "u");
    for (const z of [WING.z0 - 0.04, WING.z1 - 0.46]) block("terra", s < 0 ? -WING.x + 0.45 : CORE.x, s < 0 ? -CORE.x : WING.x - 0.45, z, z + 0.5, WTOP - 0.04, WTOP + 0.9, SNOW);
    lace(G, -1.65, 1.65, WTOP - 0.5, WTOP + 1.3, -0.45, 0.14, SNOW);
  }
  // the core's roof at the 38th floor, its parapet and lace crests
  block("metal", -CORE.x + 0.4, CORE.x - 0.4, CORE.z0 + 0.4, CORE.z1 - 0.4, CTOP - 0.2, CTOP + 0.08, 0xa8a99f, "ufblr");
  for (const F of [TN, TS]) { box("terra", F, -CORE.x - 0.04, CORE.x + 0.04, CTOP - 0.05, CTOP + 0.8, -0.5, 0.04, SNOW, "u"); for (const u of [-4.6, 0, 4.6]) lace(F, u - 1.7, u + 1.7, CTOP - 0.5, CTOP + 1.15, -0.45, 0.12, SNOW); }
  for (const s of [-1, 1]) { const F = frame(s * CORE.x, zm, s, 0); box("terra", F, -hd + 0.46, hd - 0.46, CTOP - 0.05, CTOP + 0.75, -0.5, 0.05, SNOW, "ulr"); for (const [u, w] of [[-3.7, 0.8], [0, 1.65], [3.7, 0.8]]) lace(F, u - w, u + w, CTOP - 0.5, CTOP + 1.1, -0.45, 0.12, SNOW); }

  // ======== the crown: three floors under gables, a copper roof and a lantern ========
  const cz = (CROWN.z0 + CROWN.z1) / 2, ch = (CROWN.z1 - CROWN.z0) / 2, CF = [CTOP, CTOP + 3.4, CTOP + 6.6];
  const gable = [[-1.75, -0.6], [1.75, -0.6], [1.75, 0.75], [1.3, 0.95], [1.3, 1.5], [0.95, 1.7], [0.32, 3.35], [0.32, 3.75], [0, 4.2], [-0.32, 3.75], [-0.32, 3.35], [-0.95, 1.7], [-1.3, 1.5], [-1.3, 0.95], [-1.75, 0.75]];
  for (const [F, h, us, plainUs, north] of [[frame(0, CROWN.z0, 0, -1), CROWN.x, [-5.4, 0, 5.4], [], true], [frame(0, CROWN.z1, 0, 1), CROWN.x, [-5.4, 0, 5.4], [], false],
    [frame(CROWN.x, cz, 1, 0), ch, [0], [-4, 4], false], [frame(-CROWN.x, cz, -1, 0), ch, [0], [-4, 4], false]]) {
    const cols = [...us, ...plainUs].sort((a, b) => a - b).map((u) => [u, 1.85, 1]);
    wall(F, -h, h, CF, CORNICE - 0.5, cols, { tint: SNOW, head: 0.45, sill: 0.7 });
    for (const u of us) {
      // the pointed arch over each gabled window, then the gable
      const y0 = CF[2] + 0.7, y1 = CORNICE - 0.5, hole = [[u - 0.8, y0 + 0.06], [u + 0.8, y0 + 0.06], [u + 0.8, y1 - 1.45], [u + 0.66, y1 - 0.95], [u + 0.36, y1 - 0.5], [u, y1 - 0.2], [u - 0.36, y1 - 0.5], [u - 0.66, y1 - 0.95], [u - 0.8, y1 - 1.45]];
      plate("terra", F, [[u - 0.92, y0], [u + 0.92, y0], [u + 0.92, y1], [u - 0.92, y1]], -0.4, -0.08, SNOW, hole, false);
      plate("terra", F, gable.map(([a, b]) => [u + a, CORNICE + b]), -0.5, 0.2, SNOW);
      box("lace", F, u - 0.55, u + 0.55, CORNICE + 0.2, CORNICE + 0.9, 0, 0.27, SNOW, "b");
    }
    if (north) for (const u of [-2.7, 2.7]) box("metal", F, u - 0.55, u + 0.55, CF[1] + 0.5, CF[2] + 3, -0.05, 0.07, 0x8b8b7a, "b");   // the sheet-copper panels between the arches
    const e = F.at(1, 0, 0)[0] !== F.at(0, 0, 0)[0];                // true for the two long walls
    box("terra", F, -h - (e ? 0.18 : 0), h + (e ? 0.18 : 0), CORNICE - 0.55, CORNICE - (e ? 0 : 0.05), -0.45, e ? 0.18 : 0.15, SNOW, e ? "b" : "blr");
    for (let u = -h + 0.8; u < h - 0.5; u += 0.62) if (us.every((g) => Math.abs(u - g) > 1.95)) box("terra", F, u - 0.17, u + 0.17, CORNICE - 0.06, CORNICE + 0.42, -0.3, 0.06, SNOW, "u");   // the cresting
  }
  // a shell at each corner of the cornice
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const q = Math.SQRT1_2, F = frame(sx * CROWN.x, cz + sz * ch, sx * q, sz * q);
    plate("terra", F, [[-0.35, CORNICE - 0.1], [0.35, CORNICE - 0.1], ...range(9, (i) => { const t = -0.35 + i * (Math.PI + 0.7) / 8; return [0.85 * Math.cos(t), CORNICE + 1.05 + 0.85 * Math.sin(t)]; })], -0.45, 0.05, SNOW);
    block("terra", sx * (CROWN.x - 0.35) - 0.45, sx * (CROWN.x - 0.35) + 0.45, cz + sz * (ch - 0.35) - 0.45, cz + sz * (ch - 0.35) + 0.45, CORNICE - 0.3, CORNICE + 0.3, SNOW);
  }
  // the hipped roof, a little steeper toward the top: [half width, half depth, height]
  const HIP = [[CROWN.x - 0.4, ch - 0.4, CORNICE - 0.15], [5.1, 3.6, 153.9], [1.75, 1.45, 157.6]];
  const ring = ([a, b, y]) => [[-a, y, cz - b], [-a, y, cz + b], [a, y, cz + b], [a, y, cz - b]];
  for (let r = 1; r < 3; r++) {
    const A = ring(HIP[r - 1]), B = ring(HIP[r]);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4, wide = Math.hypot(A[j][0] - A[i][0], A[j][2] - A[i][2]), thin = Math.hypot(B[j][0] - B[i][0], B[j][2] - B[i][2]), v0 = (HIP[r - 1][2] - 150) / 4, v1 = (HIP[r][2] - 150) / 4;
      quad("copper", A[i], A[j], B[j], B[i], [[-wide / 12, v0], [wide / 12, v0], [thin / 12, v1], [-thin / 12, v1]], GREEN);
      for (let k = 0; k < 6; k++) {                                 // the crockets up each hip
        const t = (k + 0.5) / 6, p = [0, 1, 2].map((x) => A[i][x] + (B[i][x] - A[i][x]) * t);
        round("copper", p[0], p[2], [[0.2, 0.2, p[1] - 0.25], [0.24, 0.24, p[1] + 0.2], [0.02, 0.02, p[1] + 0.62]], 4, DGREEN);
      }
    }
  }
  // the little copper dormers: two to the north and south, one to the east and west
  const dormer = (F, u, y, d) => { box("copper", F, u - 0.5, u + 0.5, y, y + 1.3, d - 1.8, d, GREEN, "bu"); plate("copper", F, [[u - 0.65, y + 1.25], [u + 0.65, y + 1.25], [u, y + 2.2]], d - 1.8, d + 0.1, DGREEN); box("shop", F, u - 0.27, u + 0.27, y + 0.2, y + 1.15, d, d + 0.06, 0x20292a, "b"); };
  for (const s of [-1, 1]) { for (const u of [-2.3, 2.3]) dormer(frame(0, cz, 0, s), u, 153.2, 4.25); dormer(frame(0, cz, s, 0), 0, 153.2, 6.1); }
  // the lantern: an eight-sided open drum, green below and pale metal at the top, ribbed, with four spires at its foot
  const T8 = Math.PI / 8, LX = 1.95, LZ = 1.65;
  round("copper", 0, cz, [[LX, LZ, 156.2], [LX, LZ, 160.6]], 8, 0x6b8a7d, undefined, T8);
  round("metal", 0, cz, [[LX + 0.05, LZ + 0.05, 160.6], [LX + 0.05, LZ + 0.05, TOP - 0.35], [LX - 0.4, LZ - 0.4, TOP - 0.35], [LX - 0.4, LZ - 0.4, 160.4]], 8, 0xb9bab2, 0x23292a, T8);
  for (let i = 0; i < 16; i++) {
    const t = i * T8, k = i % 2 ? 1.02 : 0.96, x = LX * k * Math.sin(t), z = LZ * k * Math.cos(t), w = i % 2 ? 0.17 : 0.09, l = Math.hypot(x, z), F = frame(x, cz + z, x / l, z / l), end = TOP - (i % 2 ? 0 : 0.2);
    box("copper", F, -w, w, 156.4, 160.8, -0.1, 0.16, DGREEN, "b"); box("metal", F, -w, w, 160.8, end, -0.35, 0.16, 0xc6c6bd, "");
  }
  for (const y of [158.2, 160]) round("copper", 0, cz, [[LX + 0.02, LZ + 0.02, y], [LX + 0.12, LZ + 0.12, y + 0.05], [LX + 0.12, LZ + 0.12, y + 0.25], [LX, LZ, y + 0.3]], 8, DGREEN, undefined, T8);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) round("copper", sx * 2.15, cz + sz * 1.9, [[0.28, 0.28, 155.8], [0.24, 0.24, 157.4], [0.34, 0.34, 157.5], [0.16, 0.16, 158.2], [0.24, 0.24, 158.4], [0.02, 0.02, 160]], 6, DGREEN);

  // ======== the fire escapes on Wabash and Garland Court ========
  const TAN = 0xa8946e;
  for (const [F, c] of [[W, -4.85], [E, 4.85]]) for (let k = 0; k < 16; k++) {
    const y = BASE[k] + 0.9 + (k ? 0 : 0.35), a = c - 2.05, b = c + 2.05, s = k % 2 ? 1 : -1;
    box("metal", F, a, b, y, y + 0.07, 0.3, 1.2, TAN, "");
    for (const h of [0.55, 1.0]) box("metal", F, a, b, y + h, y + h + 0.05, 1.12, 1.17, TAN, "lr");
    for (const u of [a, c - 0.02, b - 0.05]) box("metal", F, u, u + 0.05, y + 0.07, y + 1.0, 1.125, 1.165, TAN, "tu");
    for (const u of [a + 0.3, b - 0.36]) box("metal", F, u, u + 0.06, y - 0.12, y, 0, 1.15, TAN, "bt");
    if (k < 15) {                                                   // the stair up to the next landing
      const y2 = BASE[k + 1] + 0.9, p = c - s * 1.7, q = c + s * 1.3, pts = [[p, y + 0.1], [p + s * 0.3, y + 0.1], [q + s * 0.3, y2 - 0.02], [q, y2 - 0.02]];
      plate("metal", F, s > 0 ? pts : pts.reverse(), 0.55, 0.95, TAN);
    }
  }

  // ======== one mesh per material ========
  const g = new THREE.Group(), body = new THREE.Group(); g.name = "pittsfield-building";
  for (const k in MATS) {
    const b = buf[k], geo = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, MATS[k][0]); mesh.name = "pittsfield-" + k; mesh.castShadow = mesh.receiveShadow = true; body.add(mesh);
  }
  const [cx, czz] = centreAt(origin);
  body.rotation.y = TURN; body.position.set(MID[0], 0, MID[1]);
  g.position.set(cx, 0, czz); g.add(body);
  return g;
}
