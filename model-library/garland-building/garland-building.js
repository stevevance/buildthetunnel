/*
 * The Garland Building, 111 N. Wabash Ave. at Washington St., Chicago: Christian A. Eckstorm for Heyworth & Graham, 16 stories
 * in 1914-15 and five more in the early 1920s. Shown as it stands today. For Chicago Cityscape's Development Map.
 *
 *   import { buildGarlandBuilding, GARLAND_BUILDING_CENTRE } from "./garland-building.js";
 *   scene.add(buildGarlandBuilding({ THREE, origin: GARLAND_BUILDING_CENTRE }));
 *
 * Where the dimensions come from (sources and licenses are in garland-building.md):
 *   documented  the architect, 16 stories plus 5, the U-shaped plan with its light court open to Washington Street, tan brick
 *               with terra-cotta trim
 *   measured    the lot, 49.3 x 30.5 m, and the court's width (OpenStreetMap way 147397544); the court's depth, penthouses and
 *               rooftop units in plan (Cook County's 2025 orthophoto); the roofs' heights: 79.1 m at the gutters, 82 at the
 *               ridges, penthouses 85.3 and 88.2, light court 25.2 and 39.4 (2022 LiDAR)
 *   scaled      floor heights, bays, belts, parapet, chimney and fire escapes, from photos of 2005, 2009 and 2022 and a
 *               postcard of about 1917
 *   assumed     the court's windows, the north wall's western windows, the storefronts' divisions, the aging
 *
 * 37,327 triangles, 7 materials. Replaces OpenStreetMap way 147397544 only. Not drawn: the 'L', signs, lettering.
 * Coordinates are local meters: x east, y up, z south; the street is y = 0. It needs a browser: the textures are painted on canvases.
 */
export const GARLAND_BUILDING_CENTRE = [-87.625753, 41.883474];
export const GARLAND_BUILDING_BBOX = [-87.626072, 41.883303, -87.625428, 41.883612];   // west, south, east, north

// OpenStreetMap way 147397544's corners, in meters from the center (x east, z south); the notch is the Washington entrance
const OUTLINE = [[-24.41, -14.92], [-24.37, 15.51], [-3.49, 15.52], [-3.54, 14.26], [4.95, 14.12], [4.98, 15.52], [24.94, 15.53], [24.8, -15.02]];
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(GARLAND_BUILDING_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - GARLAND_BUILDING_CENTRE[1]) * KZ];
}

/** The basemap building the model replaces, as closed rings [x, z, x, z, ...] of local meters round origin. */
export function garlandBuildingBuildingFootprints(origin = GARLAND_BUILDING_CENTRE) {
  const [cx, cz] = centreAt(origin);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}
export const garlandBuildingFootprints = garlandBuildingBuildingFootprints;   // the shorter name
export const garlandBuildingSite = garlandBuildingBuildingFootprints;

// ---------- the plan, round the middle of the block ----------
const MID = [0.235, 0.275], HW = 24.6, HD = 15.2, NZ = -15.1;       // half width, half depth, the north wall
const CW = -3.75, CE = 4.7, CN = -2.6, CM = 3.7;                    // the light court: west, east and north sides, and its step
const PEN = { x0: -14.2, x1: 20.2, t0: 10, t1: 15, z: -8.3 };       // the penthouses along the north wall; t0-t1 is the taller one
// ---------- heights ----------
const F3 = 9.9, F4 = 13.9, FH = 3.62, F17 = 61.1, UH = 3.6;         // FH: a floor of the 1914 building, UH: of the addition
const fl = (k) => (k < 4 ? F3 : k < 17 ? F4 + (k - 4) * FH : F17 + (k - 17) * UH);
const GUT = 79.1, RIDGE = 82, PAR = 80.4, LOW = 25.2, STEP = 39.4;  // gutters, ridges, parapet, the court's two floors
// ---------- colors ----------
const TAN = 0xc0ad8e, PIER = 0xaf9c86, TERRA = 0xd6c4a0, PALE = 0xddd0b4, BUFF = 0xb09c78, SPAN = 0xb8a381, CREAM = 0xd9d3c5, WHITE = 0xe4e5e2, IRON = 0x26282a, TEAL = 0x2c4a48;

export function buildGarlandBuilding({ THREE, origin = GARLAND_BUILDING_CENTRE } = {}) {
  let seed = 111;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const grey = (v, a = 1) => "rgba(" + [v, v, v].map(Math.round).join(",") + "," + a + ")";
  // soft grime: faint vertical streaks and blotches, shared by the walls and the roof
  const grime = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, r = 8 + rnd() * 34; g.fillStyle = grey(rnd() < 0.6 ? 90 : 255, a * rnd()); for (const q of [x, x - w]) g.fillRect(q, y, r * 0.5, r * 2); } };
  // brick, 2.4 x 2.4 m a tile: 32 courses, each brick a little lighter or darker
  const brickTex = paint(512, 512, (g, w, h) => {
    g.fillStyle = grey(214); g.fillRect(0, 0, w, h);
    for (let r = 0; r < 32; r++) for (let i = 0; i < 12; i++) { g.fillStyle = grey(228 + rnd() * 27); g.fillRect((i + (r % 2) / 2) * w / 12 + 1, r * 16 + 1, w / 12 - 2, 14); if (i === 11 && r % 2) g.fillRect(-w / 24, r * 16 + 1, w / 12 - 1, 14); }
    grime(g, w, h, 36, 0.07);
  });
  // terra-cotta and panel blocks, 2.4 x 2.4 m a tile
  const terraTex = paint(256, 256, (g, w, h) => {
    g.fillStyle = grey(222); g.fillRect(0, 0, w, h);
    for (let r = 0; r < 4; r++) for (let i = -1; i < 3; i++) { g.fillStyle = grey(238 + rnd() * 16); g.fillRect((i + (r % 2) / 2) * w / 3 + 1, r * 64 + 1, w / 3 - 2, 62); }
    grime(g, w, h, 20, 0.06);
  });
  const roofTex = paint(512, 512, (g, w, h) => {
    g.fillStyle = grey(243); g.fillRect(0, 0, w, h); grime(g, w, h, 60, 0.05);
    g.fillStyle = grey(214); for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, h);
  });
  /*
   * The windows: eight in a row, dark green sashes. The first five are one-over-one, the last three four-over-four, as the
   * photos show a mix. Each has its shade at another height.
   */
  const glassTex = paint(1024, 256, (g) => {
    for (let i = 0; i < 8; i++) {
      const x = i * 128; g.fillStyle = "#24332f"; g.fillRect(x, 0, 128, 256);
      const sky = g.createLinearGradient(0, 0, 0, 256); sky.addColorStop(0, "#7d929d"); sky.addColorStop(0.5, "#4d5e68"); sky.addColorStop(1, "#33414a");
      g.fillStyle = sky; g.fillRect(x + 11, 10, 106, 234);
      const s = [0.45, 0, 0.62, 0.3, 0, 0.5, 0.2, 0][i]; g.fillStyle = "#b9b8ab"; g.fillRect(x + 11, 10, 106, 234 * s);
      g.fillStyle = "#24332f"; g.fillRect(x + 8, 122, 112, 9);
      if (i > 4) { g.fillRect(x + 61, 10, 6, 234); for (const y of [66, 186]) g.fillRect(x + 8, y, 112, 5); }
    }
  });
  // shopfronts and the wide second-floor windows: big panes, dim inside
  const shopTex = paint(256, 256, (g) => {
    g.fillStyle = "#26302f"; g.fillRect(0, 0, 256, 256);
    for (const [x, w] of [[8, 74], [91, 74], [174, 74]]) { const s = g.createLinearGradient(0, 0, 0, 256); s.addColorStop(0, "#6b7c84"); s.addColorStop(1, "#39444a"); g.fillStyle = s; g.fillRect(x, 8, w, 240); g.fillStyle = "rgba(220,205,170,0.16)"; g.fillRect(x, 150, w, 60); }
  });
  /* Terra-cotta ornament, two tiles side by side: a wreathed roundel in a frame for the piers, and a frieze of small arches */
  const ornTex = paint(1024, 512, (g) => {
    g.fillStyle = grey(236); g.fillRect(0, 0, 1024, 512);
    const line = (v, w, f) => { g.strokeStyle = grey(v); g.lineWidth = w; g.beginPath(); f(); g.stroke(); };
    line(150, 16, () => g.rect(34, 26, 444, 460)); line(252, 7, () => g.rect(46, 38, 420, 436));
    line(140, 34, () => g.arc(256, 256, 138, 0, 7)); line(250, 12, () => g.arc(252, 250, 142, 0, 7)); line(165, 14, () => g.arc(256, 256, 84, 0, 7));
    g.fillStyle = grey(186); g.beginPath(); g.arc(256, 256, 60, 0, 7); g.fill(); g.fillStyle = grey(250); g.beginPath(); g.arc(250, 248, 40, 0, 7); g.fill();
    for (let i = 0; i < 16; i++) { const t = i * Math.PI / 8; g.fillStyle = grey(i % 2 ? 168 : 250); g.beginPath(); g.arc(256 + 138 * Math.cos(t), 256 + 138 * Math.sin(t), 17, 0, 7); g.fill(); }
    for (const [x, y] of [[92, 84], [420, 84], [92, 428], [420, 428]]) { g.fillStyle = grey(160); g.beginPath(); g.arc(x, y, 30, 0, 7); g.fill(); g.fillStyle = grey(248); g.beginPath(); g.arc(x - 4, y - 5, 18, 0, 7); g.fill(); }
    for (let i = 0; i < 4; i++) { const x = 512 + i * 128; line(150, 14, () => { g.moveTo(x + 14, 470); g.lineTo(x + 14, 210); g.arc(x + 64, 210, 50, Math.PI, 0); g.lineTo(x + 114, 470); }); g.fillStyle = grey(176); g.beginPath(); g.ellipse(x + 64, 320, 24, 92, 0, 0, 7); g.fill(); g.fillStyle = grey(250); g.beginPath(); g.ellipse(x + 60, 312, 13, 72, 0, 0, 7); g.fill(); }
    g.fillStyle = grey(160); g.fillRect(512, 60, 512, 14); g.fillRect(512, 486, 512, 12);
  });

  // ======== geometry: one buffer per material ========
  const std = (map, rough, metal = 0) => new THREE.MeshStandardMaterial({ map, roughness: rough, metalness: metal, vertexColors: true });
  // material, meters per texture tile
  const MATS = { brick: [std(brickTex, 0.95), 2.4], terra: [std(terraTex, 0.85), 2.4], orn: [std(ornTex, 0.88), 1], glass: [std(glassTex, 0.55, 0.05), 1], shop: [std(shopTex, 0.55, 0.05), 1], roof: [std(roofTex, 0.92), 8], metal: [std(null, 0.75, 0.15), 1] };
  const buf = {}; for (const k in MATS) buf[k] = { p: [], n: [], u: [], c: [] };
  const col = new THREE.Color();
  const tri = (m, a, b, c, ua, ub, uc, hex) => {
    const t = buf[m], e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...n); if (l < 1e-7) return;
    col.setHex(hex);
    for (const [p, u] of [[a, ua], [b, ub], [c, uc]]) { t.p.push(...p); t.n.push(n[0] / l, n[1] / l, n[2] / l); t.u.push(...u); t.c.push(col.r, col.g, col.b); }
  };
  // a flat shape seen counterclockwise from its front; texture coordinates in meters unless given
  const poly = (m, pts, hex, uv) => {
    const k = MATS[m][1], a = pts[0], b = pts[1], c = pts[pts.length - 1], wide = (i) => Math.max(...pts.map((p) => p[i])) - Math.min(...pts.map((p) => p[i]));
    const flat = Math.abs((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])) > 1e-4, alongX = wide(0) > wide(2);   // flat: it has an area in plan, like a roof
    const U = uv || pts.map((p) => (flat ? [p[0] / k, p[2] / k] : [(alongX ? p[0] : p[2]) / k, p[1] / k]));
    for (let i = 1; i < pts.length - 1; i++) tri(m, pts[0], pts[i], pts[i + 1], U[0], U[i], U[i + 1], hex);
  };
  /* A wall's own frame: u to the right as seen from outside, y up, d out of the wall. (x, z) is where u = 0, (nx, nz) faces out */
  const frame = (x, z, nx, nz) => ({ at: (u, y, d) => [x + nz * u + nx * d, y, z - nx * u + nz * d] });
  // a box in a wall's frame. faces: f front, l left, r right, t top, b bottom, k back
  const box = (m, F, u0, u1, y0, y1, d0, d1, hex, faces = "flrtb") => {
    const P = (u, y, d) => F.at(u, y, d), q = (a, b, c, d) => poly(m, [a, b, c, d], hex);
    if (faces.includes("f")) q(P(u0, y0, d1), P(u1, y0, d1), P(u1, y1, d1), P(u0, y1, d1));
    if (faces.includes("k")) q(P(u1, y0, d0), P(u0, y0, d0), P(u0, y1, d0), P(u1, y1, d0));
    if (faces.includes("l")) q(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0));
    if (faces.includes("r")) q(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1));
    if (faces.includes("t")) q(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0));
    if (faces.includes("b")) q(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1));
  };
  const PLAN = frame(0, 0, 0, 1);                                   // u = x, d = z
  const block = (m, x0, x1, z0, z1, y0, y1, hex, faces = "fklrt") => box(m, PLAN, x0, x1, y0, y1, z0, z1, hex, faces);
  // a picture from one of the painted sheets, upright in a wall's frame
  const card = (m, F, u0, u1, y0, y1, d, s0, s1, hex = 0xffffff, t0 = 0, t1 = 1) => poly(m, [F.at(u0, y0, d), F.at(u1, y0, d), F.at(u1, y1, d), F.at(u0, y1, d)], hex, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]]);
  const window1 = (F, u, w, y0, y1, d) => { const i = Math.floor(rnd() * 8); card("glass", F, u - w / 2, u + w / 2, y0, y1, d, i / 8 + 0.001, (i + 1) / 8 - 0.001, [0xffffff, 0xe6ebee, 0xd3dade][Math.floor(rnd() * 3)]); };

  /*
   * One wall of the building, from its first floor of windows to the parapet. plan is a list of widths, left to right: a number
   * is a pier, [width, windows] a bay; they are stretched to fill u0-u1. o.from and o.to are the floors; o.foot is where the wall starts.
   * o.l and o.r say how each end meets its neighbor: 1 a corner this wall's trim wraps, 0 a corner the other wall's trim wraps,
   * -1 an inside corner, 2 the same wall going on. o.broad lists the piers (by number) with roundels.
   */
  const SILL = 0.85, HEAD = 2.95, BACK = -0.45, T = 0.35;           // T: how thick the parapets are
  const cor = (v) => v === 0 || v === 1, ext = (v, d) => (v === 1 ? d : v === -1 ? -d : 0);
  const wall = (F, u0, u1, plan, o) => {
    const total = plan.reduce((s, p) => s + (p.length ? p[0] : p), 0), k = (u1 - u0) / total, parts = [];
    let u = u0; for (const p of plan) { const w = (p.length ? p[0] : p) * k; parts.push(p.length ? { u, w, n: p[1] } : { u, w }); u += w; }
    const { from, to, foot, top, full } = o, piers = parts.filter((p) => !p.n), bays = parts.filter((p) => p.n), end = piers.length - 1;
    const last = full ? GUT : top;                                  // where the wall itself ends and the parapet starts
    // ---- piers, in the darker brick at the corners ----
    piers.forEach((p, i) => {
      const corner = (i === 0 && cor(o.l)) || (i === end && cor(o.r));
      const cuts = full ? [[foot, 56.4, corner ? PIER : TAN], [56.4, 61.0, TERRA], [61.0, 73.3, corner ? PIER : TAN], [73.3, last, TERRA]] : [[foot, last, TAN]];
      for (const [a, b, hex] of cuts) if (b > a) box(hex === TERRA ? "terra" : "brick", F, p.u, p.u + p.w, a, b, BACK, 0, hex, (i ? "l" : "") + (i < end ? "r" : "") + "f");
      if (!full) return;
      if (corner) for (let f = Math.ceil(from / 2) * 2; f < 21; f += 2) if (f !== 16 && f > from) box("terra", F, p.u + 0.04, p.u + p.w - 0.04, fl(f) + 0.45, fl(f) + 0.53, 0, 0.05, PALE);
      // the roundels at the 16th and 21st floors and the capitals under the cornice
      const a = p.u + p.w / 2, s = Math.min(p.w * 0.46, 1.0);
      if (o.broad.includes(i)) { for (const y of [57.95, 76.05]) card("orn", F, a - s, a + s, y, y + 2.3, 0.05, 0.003, 0.497, TERRA); card("orn", F, a - s, a + s, 73.4, 74.5, 0.06, 0.003, 0.497, PALE, 0.25, 0.75); }
      else for (const y of [57.95, 76.05]) box("terra", F, a - s * 0.6, a + s * 0.6, y, y + 2.2, 0, 0.06, PALE);
    });
    // ---- bays: brick mullions, windows, spandrels ----
    for (const b of bays) {
      const pitch = b.w / b.n, w = Math.min(1.7, pitch - 0.42);
      for (let i = 0; i <= b.n; i++) {
        const a = i === 0 ? b.u : b.u + i * pitch - (pitch - w) / 2, c = i === b.n ? b.u + b.w : b.u + i * pitch + (pitch - w) / 2;
        box("brick", F, a, c, foot, last, BACK, -0.1, full ? TAN : SPAN, (i ? "l" : "") + (i < b.n ? "r" : "") + "f");
      }
      for (let i = 0; i < b.n; i++) {
        const c = b.u + (i + 0.5) * pitch, l = c - w / 2, r = c + w / 2; let y = foot;
        for (let f = from; f <= to; f++) {
          const s = fl(f) + SILL, h = fl(f) + HEAD, tc = full && (f === 16 || f === 21);
          box(tc ? "terra" : "brick", F, l, r, y, s, BACK, -0.2, tc ? TERRA : SPAN, "fb");
          if (full && f === 18) card("orn", F, l, r, y + 0.2, s - 0.16, -0.14, 0.503, 0.997, TERRA);   // the arcaded spandrels under the 18th floor
          box("terra", F, l, r, s - 0.12, s + 0.03, -0.3, -0.04, PALE, "ftb");
          box("terra", F, l, r, s - 0.12, s + 0.03, BACK, -0.3, PALE, "t");
          window1(F, c, w, s + 0.03, h, -0.4);
          box("terra", F, l, r, h, h + 0.16, -0.2, -0.14, PALE, "fb");
          y = h;
        }
        box("brick", F, l, r, y, last, BACK, -0.2, full ? TERRA : SPAN, "fb");
      }
    }
    // ---- the parapet, with a raised block over each pier ----
    const cap = full ? PAR : top + 0.9;
    box("terra", F, u0 + (o.l === 0 ? T : 0), u1 - (o.r === 0 ? T : 0), last, cap, -T, 0, full ? CREAM : TAN, "fkt" + (o.l === 1 ? "l" : "") + (o.r === 1 ? "r" : ""));
    if (!full) return;
    piers.forEach((p, i) => {
      const trim = (v) => (v === 0 ? T + 0.07 : v === 1 ? -0.06 : 0.02), a = p.u + (i === 0 ? trim(o.l) : 0), b = p.u + p.w - (i === end ? trim(o.r) : 0);
      if (b - a > 0.2) box("terra", F, a, b, last + 0.15, cap + 0.3, -T - 0.06, 0.06, CREAM, "fklrtb");
    });
    // ---- the cornice and belts: [bottom, top, how far out] ----
    const belts = [[74.75, 75.05, 0.2], [75.05, 75.35, 0.34], [75.75, 75.93, 0.14], [60.25, 60.55, 0.2], [60.55, 60.85, 0.36], [56.75, 57.05, 0.16], [57.05, 57.55, 0.26]];
    if (from <= 4) belts.push([13.15, 13.45, 0.22], [13.45, 13.85, 0.42], [13.85, 14.3, 0.12]);
    for (const [y0, y1, d] of belts) box("terra", F, u0 - ext(o.l, d), u1 + ext(o.r, d), y0, y1, BACK + 0.2, d, PALE, "ftb" + (cor(o.l) ? "l" : "") + (cor(o.r) ? "r" : ""));
    for (const y of [74.5, 60.0, 12.9]) if (y > foot) for (let x = u0 + 0.35; x < u1 - 0.3; x += 0.5) box("terra", F, x - 0.11, x + 0.11, y, y + 0.27, 0, 0.17, PALE, "flrb");
  };

  // ======== the outside walls ========
  const E = frame(HW, 0, 1, 0), W = frame(-HW, 0, -1, 0), S = frame(0, HD, 0, 1), N = frame(0, NZ, 0, -1);
  const SIDE = [1.9, [3.5, 2], 2.0, [4.4, 2], 1.3, [4.4, 2], 1.3, [4.4, 2], 2.0, [3.5, 2], 1.9];
  const shaft = { from: 3, to: 21, foot: F3 + 0.3, full: true };
  wall(E, -HD, -NZ, SIDE, { ...shaft, l: 1, r: 0, broad: [0, 1, 4, 5] });
  wall(W, NZ, HD, SIDE, { ...shaft, l: 0, r: 1, broad: [0, 1, 4, 5] });
  const FRONT = [1.9, [3.4, 2], 1.7, [3.7, 2], 1.2, [3.7, 2], 1.7, [3.4, 2], 1.7];
  wall(S, -HW, CW, FRONT, { ...shaft, l: 0, r: 0, broad: [0, 1, 3, 4] });
  wall(S, CE, HW, [...FRONT].reverse(), { ...shaft, l: 0, r: 0, broad: [0, 1, 3, 4] });

  // ======== the light court: its infill to the 6th floor, the step at the 10th, and the walls above ========
  const infill = frame(0, HD - 0.5, 0, 1), PAIRS = [0.5, [3.3, 2], 0.85, [3.3, 2], 0.5];
  wall(infill, CW, CE, PAIRS, { from: 3, to: 6, foot: F3 + 0.3, top: LOW, l: -1, r: -1, broad: [] });
  box("terra", infill, CW, CE, 13.2, 13.9, 0, 0.3, PALE, "ftb");
  wall(frame(0, CM, 0, 1), CW, CE, PAIRS, { from: 7, to: 10, foot: LOW, top: STEP, l: -1, r: -1, broad: [] });
  wall(frame(0, CN, 0, 1), CW, CE, [0.7, [3, 2], 1.05, [3, 2], 0.7], { from: 11, to: 21, foot: STEP, full: true, l: -1, r: -1, broad: [] });
  for (const s of [1, -1]) {                                        // 1: the west wing's side, facing east; -1: the east wing's, facing west
    const F = frame(s > 0 ? CW : CE, 0, s, 0), span = (a, b) => (s > 0 ? [-b, -a] : [a, b]), put = (l) => (s > 0 ? l : [...l].reverse());
    // over the infill's roof: a corner pier, one window beside it, then pairs; behind the step the wall starts at the 11th floor
    const [a0, a1] = span(CM, HD), [b0, b1] = span(CN, CM), [c0, c1] = span(HD - 0.95, HD);
    wall(F, a0, a1, put([1.7, [1.8, 1], 1.5, [3.0, 2], 1.0, [3.0, 2], 0.5]), { from: 7, to: 21, foot: LOW, full: true, l: s > 0 ? 1 : 2, r: s > 0 ? 2 : 1, broad: [s > 0 ? 0 : 3] });
    wall(F, b0, b1, put([0.5, [2.8, 2], 1.0, [2.0, 1], 0.6]), { from: 11, to: 21, foot: STEP, full: true, l: s > 0 ? 2 : -1, r: s > 0 ? -1 : 2, broad: [] });
    box("brick", F, c0, c1, F3 + 0.3, LOW, -0.3, 0, PIER, "f");     // the wing's corner in front of the infill
    block("terra", s > 0 ? CW - T : CE, s > 0 ? CW : CE + T, CN - T, CN, GUT, PAR, CREAM, "fklrt");   // the parapet's inside corner
  }
  for (const [z0, z1, y] of [[CM - 0.2, HD - 0.84, LOW], [CN - 0.2, CM - 0.34, STEP]]) block("roof", CW, CE, z0, z1, y - 0.4, y, y < 30 ? 0x8f918c : 0x77797a, "t");
  // what stands on the court's lower roof: three condensers and a duct (2025 orthophoto)
  for (const [x, z, w, d, h] of [[-2.7, 9.6, 1, 3.2, 1.5], [0.4, 11.2, 1.1, 1.9, 1.4], [2.2, 6.2, 1.4, 1.4, 1.2]]) { block("metal", x, x + w, z, z + d, LOW + 0.05, LOW + h, 0xc9ccca, "fklrt"); for (let q = z + 0.5; q < z + d - 0.2; q += 0.8) block("metal", x + 0.2, x + w - 0.2, q - 0.25, q + 0.25, LOW + h, LOW + h + 0.06, 0x54595b, "fklrt"); }
  block("metal", -0.9, -0.3, 5, 9.5, LOW + 0.05, LOW + 0.6, 0xa9adab);

  // ======== the base: two floors in smooth cream panels, put on long after the building opened ========
  const BT = F3 + 0.3, BD = 0.14;
  /* bays is a list of [center, width]; each gets a wide window upstairs and a shopfront or a door below */
  const base = (F, u0, u1, bays, wrap, below) => {
    const cuts = [u0, ...bays.flatMap(([c, w]) => [c - w / 2, c + w / 2]), u1];
    const a = u0 - (wrap[0] ? BD : 0), b = u1 + (wrap[1] ? BD : 0), G = 3.75, Y0 = 5.9, Y1 = 8.5;
    for (let i = 0; i < cuts.length; i += 2) box("terra", F, i ? cuts[i] : a, i === cuts.length - 2 ? b : cuts[i + 1], 0, BT, -0.35, BD, CREAM, "f" + (i || wrap[0] ? "l" : "") + (i < cuts.length - 2 || wrap[1] ? "r" : ""));
    bays.forEach(([c, w], i) => {
      const l = c - w / 2, r = c + w / 2, kind = below(i);
      box("terra", F, l, r, G, Y0, -0.35, BD - 0.05, CREAM, "ftb"); box("terra", F, l, r, Y1, BT, -0.35, BD - 0.05, CREAM, "fb");
      box("terra", F, l + 0.02, r - 0.02, Y0 - 0.02, Y0 + 0.12, -0.2, BD + 0.08, PALE);
      card("shop", F, l, r, Y0, Y1, -0.22, 0, 1);
      if (kind === "door") { box("metal", F, l, r, 0, G, -0.35, -0.12, 0x4a4f50, "f"); for (let y = 0.4; y < G; y += 0.4) box("metal", F, l, r, y, y + 0.05, -0.12, -0.06, 0x5d6364, "ftb"); return; }
      box("terra", F, l, r, 0, 0.5, -0.35, 0.02, 0x6d675e, "ft"); card("shop", F, l, r, 0.5, G, -0.22, 0, 1);
      if (kind === "awning") {                                      // a plain red awning
        poly("metal", [F.at(l, 3.1, 1.15), F.at(r, 3.1, 1.15), F.at(r, 3.9, BD + 0.02), F.at(l, 3.9, BD + 0.02)], 0x8e2b2c); poly("metal", [F.at(r, 3.05, BD), F.at(l, 3.05, BD), F.at(l, 3.05, 1.08), F.at(r, 3.05, 1.08)].reverse(), 0x5e2022);
        box("metal", F, l, r, 2.88, 3.1, 1.08, 1.15, 0x7c2627, "fklrb"); poly("metal", [F.at(l, 3.1, BD), F.at(l, 3.1, 1.15), F.at(l, 3.9, BD)], 0x7c2627); poly("metal", [F.at(r, 3.1, 1.15), F.at(r, 3.1, BD), F.at(r, 3.9, BD)], 0x7c2627);
      }
    });
    for (const [y0, y1, d] of [[BT - 0.35, BT, 0.34], [4.7, 4.95, 0.24]]) box("terra", F, u0 - (wrap[0] ? d : 0), u1 + (wrap[1] ? d : 0), y0, y1, y0 > 5 ? BACK - 0.2 : BD, d, PALE, "ftb" + (wrap[0] ? "l" : "") + (wrap[1] ? "r" : ""));
  };
  const sideBays = [-11.5, -6, 0, 6, 11.5].map((c) => [c, Math.abs(c) > 10 ? 3.6 : 4.3]);
  base(E, -HD, -NZ, sideBays, [1, 0], (i) => (i > 1 ? "door" : "shop"));
  base(W, NZ, HD, sideBays, [0, 1], (i) => (i > 1 ? "awning" : "shop"));
  base(S, -HW, CW, [-20.9, -16.1, -11.1, -6.3].map((c) => [c, 3.4]), [0, 0], (i) => (i < 2 ? "awning" : "shop"));
  base(S, CE, HW, [7.2, 11.9, 16.6, 21.1].map((c) => [c, 3.3]), [0, 0], () => "shop");
  /* the Washington Street entrance, 1.3 m back from the sidewalk between the wings, under a stepped green canopy with no name on it */
  const door = frame(0, HD - 1.3, 0, 1);
  box("terra", S, CW, CE, 4.3, BT - 0.35, -0.35, 0.08, CREAM, "fb"); for (const [a, b] of [[CW, -0.3], [1.25, CE]]) { card("shop", S, a + 0.45, b - 0.1, 5.9, 8.5, 0.14, 0, 1); box("terra", S, a + 0.4, b - 0.05, 5.72, 5.9, 0.08, 0.2, PALE); }
  box("terra", S, CW, CE, BT - 0.35, BT, -0.9, 0.34, PALE, "ftb");
  box("terra", door, CW, CE, 0, 4.4, -0.2, 0, CREAM, "f"); for (const [u0, u1] of [[-3.3, -0.9], [-0.7, 1.65], [1.85, 4.25]]) card("shop", door, u0, u1, 0.05, 3.6, 0.06, 0, 1);
  for (const [x, s] of [[CW, 1], [CE, -1]]) box("terra", frame(x, HD - 0.65, s, 0), -0.65, 0.65, 0, 4.4, -0.1, 0.01, CREAM, "f");
  for (const [h, y, d] of [[2.9, 3.55, 2.6], [2.6, 4.2, 2.35], [2.3, 4.45, 2.1]]) box("metal", S, 0.475 - h, 0.475 + h, y, y + (y < 4 ? 0.65 : 0.25), 0.1, d, TEAL);

  // ======== the north wall: plain buff brick, stepping up to the penthouses ========
  const P1 = 85.3, P2 = 88.2, PZ = PEN.z, R = 0.5, NB = 0xb3a184;
  // from east to west: [from x, to x, top]
  const tops = [[22.9, HW, PAR], [22.0, 22.9, 81.3], [21.1, 22.0, 82.1], [PEN.x1, 21.1, 82.9], [PEN.t1, PEN.x1, P1 + R], [PEN.t0, PEN.t1, P2 + R], [PEN.x0, PEN.t0, P1 + R], [-HW, PEN.x0, PAR]];
  for (const [x0, x1, top] of tops) {
    // the two columns of windows, one near each corner; the eastern one is in the 2009 photo
    const hole = x0 === 21.1 ? [21.1, 22.0] : x0 === -HW ? [-21.5, -20.3] : null;
    if (!hole) box("brick", N, -x1, -x0, 0, top, -0.35, 0, NB, "f");
    else {
      const [l, r] = hole, c = (l + r) / 2, w = r - l; let y = 0;
      if (x1 > r) box("brick", N, -x1, -r, 0, top, -0.35, 0, NB, "f"); if (l > x0) box("brick", N, -l, -x0, 0, top, -0.35, 0, NB, "f");
      for (let f = 10; f <= 21; f++) {
        const s = fl(f) + SILL, h = fl(f) + HEAD;
        box("brick", N, -r, -l, y, s, -0.3, 0, NB, "ft"); window1(N, -c, w, s, h, -0.24); box("terra", N, -r - 0.08, -l + 0.08, s - 0.14, s, 0, 0.05, PALE);
        box("brick", N, -r - 0.1, -r, s, h, -0.3, -0.002, NB, "r"); box("brick", N, -l, -l + 0.1, s, h, -0.3, -0.002, NB, "l"); y = h;
      }
      box("brick", N, -r, -l, y, top, -0.3, 0, NB, "fb");
    }
    if (top < 84) { const a = -x1 + (x1 === HW ? T : 0), b = -x0 - (x0 === -HW ? T : 0); box("terra", N, a, b, top, top + 0.12, -T, 0.05, PALE, "fklrtb"); box("terra", N, a, b, GUT - 0.2, top, -T, -0.3, WHITE, "klr"); }
  }
  // the terra cotta turns the two north corners for about a meter, in thin slabs
  for (const [u0, u1] of [[-HW + 0.02, -HW + 1.1], [HW - 1.1, HW - 0.02]]) for (const [y0, y1] of [[56.75, 60.85], [73.3, 79.9]]) box("terra", N, u0, u1, y0, y1, 0, 0.05, TERRA);

  // ======== the roof: a white membrane, hipped over each wing, flat across the middle ========
  const zs = HD - T, zn = NZ + T, zc = -3.9, zi = 6;
  const WINGS = [[-HW + T, CW - T, -14.5, -9.5], [CE + T, HW - T, 10.5, 15.5]];   // [west edge, east edge, west ridge, east ridge]
  const roofY = (x, z) => { const g = WINGS[x < 0 ? 0 : 1], d = Math.min((x - g[0]) / (g[2] - g[0]), (g[1] - x) / (g[1] - g[3]), (zs - z) / (zs - zi), 1); return z < zc && x > -14.5 && x < 15.5 ? RIDGE : GUT + (RIDGE - GUT) * Math.max(0, d); };
  const up = (pts, hex = WHITE) => poly("roof", pts, hex);          // counterclockwise from above: x, y, z
  for (const [a, b, c, d] of WINGS) {
    const nw = a < 0 ? zn : zc, ne = a < 0 ? zc : zn;               // the outer slopes run to the north wall, the court's stop at the flat
    up([[a, GUT, zs], [b, GUT, zs], [d, RIDGE, zi], [c, RIDGE, zi]]);
    up([[a, GUT, nw], [a, GUT, zs], [c, RIDGE, zi], [c, RIDGE, nw]], 0xe0e2e0);
    up([[b, GUT, zs], [b, GUT, ne], [d, RIDGE, ne], [d, RIDGE, zi]], 0xe8e9e6);
    up([[c, RIDGE, zc], [c, RIDGE, zi], [d, RIDGE, zi], [d, RIDGE, zc]]);
  }
  up([[-14.5, RIDGE, zn], [-14.5, RIDGE, zc], [15.5, RIDGE, zc], [15.5, RIDGE, zn]]);
  // the drop to the walk along the court
  const DROP = 0xcfd1ce;
  poly("roof", [[-9.5, RIDGE, zc], [CW - T, GUT, zc], [CW - T, RIDGE, zc]], DROP); poly("roof", [[CE + T, RIDGE, zc], [CE + T, GUT, zc], [10.5, RIDGE, zc]], DROP);
  poly("roof", [[CW - T, GUT, zc], [CE + T, GUT, zc], [CE + T, RIDGE, zc], [CW - T, RIDGE, zc]], DROP);
  up([[CW - T, GUT, zc], [CW - T, GUT, CN - T], [CE + T, GUT, CN - T], [CE + T, GUT, zc]]);
  block("metal", -9.3, 10.3, zc - 0.12, zc + 0.05, RIDGE - 0.1, RIDGE + 0.12, 0xb9bbb7, "fklrtb");

  // ======== the penthouses, cooling towers and chimney ========
  for (const [x0, x1, h, fs] of [[PEN.x0, PEN.t0, P1, "fl"], [PEN.t0, PEN.t1, P2, "flr"], [PEN.t1, PEN.x1, P1, "fr"]]) {
    block("brick", x0, x1, NZ + 0.3, PZ, RIDGE - 2.9, h + R, BUFF, fs);
    up([[x0, h, NZ + 0.3], [x0, h, PZ - 0.3], [x1, h, PZ - 0.3], [x1, h, NZ + 0.3]]);
    const c = (a, b, z0, z1) => block("terra", a, b, z0, z1, h + R, h + R + 0.14, PALE, "fklrtb"), liner = (a, b, z0, z1, f) => block("roof", a, b, z0, z1, h, h + R, WHITE, f);
    c(x0 - 0.05, x1 + 0.05, PZ - 0.3, PZ + 0.06); c(x0 - 0.05, x1 + 0.05, NZ - 0.05, NZ + 0.3); c(x0 - 0.05, x0 + 0.28, NZ + 0.3, PZ - 0.3); c(x1 - 0.28, x1 + 0.05, NZ + 0.3, PZ - 0.3);
    liner(x0, x1, PZ - 0.3, PZ - 0.25, "k"); liner(x0, x1, NZ + 0.25, NZ + 0.3, "f"); liner(x0 + 0.23, x0 + 0.28, NZ + 0.3, PZ - 0.3, "r"); liner(x1 - 0.28, x1 - 0.23, NZ + 0.3, PZ - 0.3, "l");
  }
  // the penthouses' own windows and doors, dark in the brick
  const PS = frame(0, PZ, 0, 1), PE = frame(PEN.x1, 0, 1, 0);
  for (const u of [-12, -8.6, -1.2, 2.2, 7.8, 11.4, 13.6, 17.4]) { window1(PS, u, 0.9, 83.1, 84.5, 0.05); box("terra", PS, u - 0.55, u + 0.55, 82.94, 83.09, 0, 0.12, PALE); }
  box("metal", PS, 4.6, 5.6, RIDGE, 84.1, 0, 0.06, 0x596062, "flrt");
  window1(PE, 10.1, 0.95, 82.6, 84.1, 0.05); box("terra", PE, 9.55, 10.65, 82.44, 82.59, 0, 0.12, PALE);
  // a low hipped cricket against the west end
  { const a = -17.6, b = PEN.x0, z0 = -13.6, z1 = -9.4, q = [b, 85, (z0 + z1) / 2], y = (x) => roofY(x, 0) - 0.05; poly("roof", [[a, y(a), z0], [a, y(a), z1], q], 0xd3d6d6); poly("roof", [[a, y(a), z1], [b, y(b), z1], q], WHITE); poly("roof", [[b, y(b), z0], [a, y(a), z0], q], WHITE); }
  // a round part: rings of [radius, height]
  const round = (x, z, rings, n, hex, cap, turn = 0) => {
    const at = ([r, y], i) => { const t = turn + i * 2 * Math.PI / n; return [x + r * Math.sin(t), y, z + r * Math.cos(t)]; };
    for (let r = 1; r < rings.length; r++) for (let i = 0; i < n; i++) poly("metal", [at(rings[r - 1], i), at(rings[r - 1], i + 1), at(rings[r], i + 1), at(rings[r], i)], hex);
    if (cap !== undefined) poly("metal", Array.from({ length: n }, (_, i) => at(rings[rings.length - 1], i)), cap);
  };
  // the cooling towers on their steel frame
  for (const x0 of [-4.6, 0.9]) {
    const x1 = x0 + 4.1, z0 = -13.2, z1 = -9.9, m = (x0 + x1) / 2, zm = (z0 + z1) / 2;
    block("metal", x0, x1, z0, z1, 86.35, 89.2, 0xaeb5b1, "fklrt");
    for (let y = 86.8; y < 88.9; y += 0.42) block("metal", x0 - 0.07, x1 + 0.07, z0 - 0.07, z1 + 0.07, y, y + 0.16, 0x7c8683, "fklrtb");
    for (const x of [m - 1.02, m + 1.02]) round(x, zm, [[0.95, 89.2], [0.95, 89.85], [0.84, 89.85], [0.8, 89.5]], 16, 0x8c9693, 0x343a3b);
  }
  const RAIL = 0x8b908e, rail = (x0, x1, z0, z1, y, h) => {
    for (const k of [0.55, 1]) { const a = y + h * k - 0.05, b = y + h * k; block("metal", x0, x1, z1 - 0.05, z1, a, b, RAIL, "fktb"); block("metal", x0, x1, z0, z0 + 0.05, a, b, RAIL, "fktb"); for (const x of [x0, x1 - 0.05]) block("metal", x, x + 0.05, z0 + 0.05, z1 - 0.05, a, b, RAIL, "lrtb"); }
    for (let i = 0; i <= 6; i++) for (const z of [z0, z1 - 0.06]) { const x = x0 + i * (x1 - x0 - 0.06) / 6; block("metal", x + 0.005, x + 0.055, z + 0.005, z + 0.055, y, y + h - 0.06, RAIL, "fklr"); }
  };
  block("metal", -5.3, 5.7, -13.9, -9.2, 86.15, 86.35, 0x9a9f9c, "fklrtb"); rail(-5.3, 5.7, -13.9, -9.2, 86.35, 1.1);
  for (const x of [-5, -1.6, 1.8, 5.2]) for (const z of [-13.6, -9.6]) block("metal", x, x + 0.2, z, z + 0.2, P1, 86.15, 0x7f8482, "fklr");
  for (const [z0, z1, y1] of [[-12, -11.6, 85.75], [-11.2, -10.9, 85.65]]) block("metal", 5.9, 9.4, z0, z1, P1, y1, 0xb3b7b4);
  // the dark metal chimney on its flared base
  { const x = 18.6, z = -13.2, r = Math.SQRT2; round(x, z, [[1.3 * r, P1], [1.3 * r, P1 + 0.9], [0.78 * r, P1 + 1.6]], 4, 0x4a3f3a, 0x3a3230, Math.PI / 4); round(x, z, [[0.78, P1 + 1.6], [0.78, 91], [0.86, 91], [0.86, 91.25], [0.7, 91.25], [0.68, 90.7]], 20, 0x3b3330, 0x141414); }

  // ======== what else stands on the roof (2025 orthophoto): [x, z, width, depth, height, color] ========
  for (const [x, z, w, d, h, hex] of [[-20, -11.3, 2, 1.8, 0.8, WHITE], [-19.7, -8.7, 1.8, 3.4, 0.9, WHITE], [-19.5, 0.4, 1.6, 1.7, 0.9, WHITE], [-10.9, -1.1, 1.6, 3.8, 0.8, WHITE], [-16, 8, 3.8, 1.7, 1.2, WHITE], [9.6, -1.3, 1.8, 3.6, 1.1, WHITE], [18.7, -6.9, 1.5, 3.5, 1, WHITE],
    [18.8, 0.1, 2, 2.2, 1.2, 0xb4babb], [-9.2, -7.4, 1.8, 1.4, 1.1, 0xb4babb], [4, -7.4, 1.8, 1.4, 1.1, 0xb4babb], [16.3, 9.6, 0.8, 0.6, 0.8, 0x8c6a50], [13.2, 7.2, 0.5, 0.5, 1.1, 0x9fa6a6], [14.1, 8.2, 1.1, 0.7, 0.9, 0x9fa6a6], [-18.8, 6.2, 0.4, 0.4, 0.8, 0x4c5050]]) {
    const y0 = Math.min(...[[x, z], [x + w, z], [x, z + d], [x + w, z + d]].map(([a, b]) => roofY(a, b))) - 0.03, y1 = roofY(x + w / 2, z + d / 2) + h;
    block(hex === WHITE ? "roof" : "metal", x, x + w, z, z + d, y0, y1, hex, "fklr"); block("metal", x - 0.05, x + w + 0.05, z - 0.05, z + d + 0.05, y1, y1 + 0.08, hex === WHITE ? 0xd2d4d1 : 0x6e7576, "fklrtb");
  }

  // ======== the black iron fire escapes on Wabash and Garland Court, on the second bay from Washington ========
  for (const [F, c] of [[E, -6.1], [W, 6.1]]) {
    const ys = []; for (let f = 3; f <= 21; f++) ys.push(fl(f) + 0.72);
    ys.forEach((y, k) => {
      const a = c - 2.1, b = c + 2.1, s = k % 2 ? 1 : -1, D0 = 0.45, D1 = 1.45;
      box("metal", F, a, b, y, y + 0.07, D0, D1, IRON);
      for (const h of [0.5, 0.95]) { box("metal", F, a, b, y + h, y + h + 0.05, D1 - 0.05, D1, IRON, "fkt"); for (const u of [a, b - 0.05]) box("metal", F, u, u + 0.05, y + h, y + h + 0.05, D0, D1 - 0.05, IRON, "lrt"); }
      for (const u of [a, c - 0.7, c + 0.7, b - 0.05]) box("metal", F, u + 0.003, u + 0.047, y + 0.07, y + 0.95, D1 - 0.045, D1 - 0.005, IRON, "flr");
      for (const u of [a + 0.25, b - 0.32]) { poly("metal", [F.at(u, y, D1 - 0.1), F.at(u, y, 0.02), F.at(u, y - 0.75, 0.02)], IRON); poly("metal", [F.at(u + 0.05, y, 0.02), F.at(u + 0.05, y, D1 - 0.1), F.at(u + 0.05, y - 0.75, 0.02)], IRON); }
      if (k === ys.length - 1) { for (const u of [c + 1.2, c + 1.65]) box("metal", F, u, u + 0.05, y, PAR + 1.3, 0.5, 0.55, IRON, "fklrt"); for (let r = y + 0.4; r < PAR + 1.2; r += 0.4) box("metal", F, c + 1.25, c + 1.65, r, r + 0.04, 0.505, 0.545, IRON, "fkt"); return; }
      // the stair up to the next landing: two thin sides, open treads between them and a rail
      const y2 = ys[k + 1], p = c - s * 1.5, q = c + s * 1.5, slab = (o2, t, d0, d1) => {
        const A = [p, y + 0.07 + o2], B = [q, y2 + o2], [L, M] = s > 0 ? [A, B] : [B, A], v = (e, h, d) => F.at(e[0], e[1] + h, d);
        poly("metal", [v(L, 0, d1), v(M, 0, d1), v(M, t, d1), v(L, t, d1)], IRON); poly("metal", [v(M, 0, d0), v(L, 0, d0), v(L, t, d0), v(M, t, d0)], IRON);
        poly("metal", [v(L, t, d1), v(M, t, d1), v(M, t, d0), v(L, t, d0)], IRON); poly("metal", [v(L, 0, d0), v(M, 0, d0), v(M, 0, d1), v(L, 0, d1)], IRON);
      };
      slab(-0.12, 0.14, 0.62, 0.66); slab(-0.12, 0.14, 1.18, 1.22); slab(0.85, 0.05, 1.18, 1.22);
      for (let i = 1; i < 11; i++) { const t = i / 11, u = p + (q - p) * t, h = y + 0.07 + (y2 - y - 0.07) * t; box("metal", F, u - 0.12, u + 0.12, h - 0.02, h + 0.02, 0.66, 1.18, IRON, "ftb"); }
    });
  }

  // ======== one mesh per material ========
  const g = new THREE.Group(), body = new THREE.Group(); g.name = "garland-building";
  for (const k in MATS) {
    const b = buf[k], geo = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    const mesh = new THREE.Mesh(geo, MATS[k][0]); mesh.name = "garland-" + k; mesh.castShadow = mesh.receiveShadow = true; body.add(mesh);
  }
  const [cx, czz] = centreAt(origin);
  body.position.set(MID[0], 0, MID[1]);
  g.position.set(cx, 0, czz); g.add(body);
  return g;
}
