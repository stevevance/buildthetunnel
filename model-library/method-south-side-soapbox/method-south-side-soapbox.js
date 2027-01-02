/*
 * Method's soap factory, the "South Side Soapbox", 720 E. 111th St., Chicago (William McDonough + Partners with Heitman
 * Architects, 2015), and Gotham Greens' greenhouse on its roof. An existing building, as it stands. Made for Chicago Cityscape's Real-Time
 * Development Map; standalone, not in the film.
 *
 * Drawn: the factory, its roof, skylights and air handlers; the nine-ridged greenhouse and its white headhouse; the two rows of
 * coloured shades on the south; the planted entrance roof and the roof deck; the tank yard; the wind turbine; the three solar
 * canopies; and (option `landscape`) the patio, walks and prairie.
 *
 * NOT DRAWN: signs; the parking lots and drives (the solar canopies stand in one); parked trailers; the docks' sunken ramps (the map's
 * ground is flat, so their doors start at the ground); the guardhouse permitted in November 2026 (not in the 2025 aerial).
 *
 * Coordinates: local metres, x east, y up, z south, about METHOD_SOUTH_SIDE_SOAPBOX_CENTRE; correct for any origin. y = 0 is the
 * ground at the walls, 180.8 m NAVD88. Built in the building's frame, turned 21.8 degrees: x = u cos + w sin, z = -u sin + w cos,
 * with ROT = -21.8 degrees; u runs along the south wall, w from the north wall to the south.
 *
 * MEASURED (USGS Cook County LiDAR, flown April-May 2017; refs/lidar-heights.png)
 *   - Factory: u -48.1 to 43.6, w 0.1 to 153.4. North roof 13.4 m, south terrace 10.9 m, its parapet 12 m.
 *   - Greenhouse: w 67.5 to 141 (to 153.2 east of u 27.5); valleys 14.9 m, ridges 17.9 m, the edge ones 16.5 to 17.1 m.
 *   - South shades: 1.1 m deep, upper 8.7 falling to 7.7 m, lower 4.2 to 3.4 m. Planted roof 4.9 m, deck 4.6 m, both to w 158.6.
 *   - Turbine: hub 44 m, at u -55.4, w -34.9. Solar canopies: 10.7 m square, tilted 16.5 degrees to the south, 4 to 7 m.
 *   - Roof machines, the stair house (14.8 m), the tanks standing in 2017 (4.9 and 8 m), the round tank on the north-west (13.2 m).
 * FROM THE AERIALS (Cook County, 2015-2025; those of 2015 and 2020 lean enough to show the south wall): the 25 bays and every
 *   shade's colour (upper row as in 2020 and 2025, lower row as in 2015), skylights, headhouse, patio, walks, prairie, newer tanks; the blades,
 *   21.7 m (2016). The turbine's reported 230 ft is a little more than hub and blade give, 216 ft.
 * ASSUMED: the windows under the shades, their exact sizes; the walls as white panels (one report calls them precast concrete); the plain
 *   east, west and north walls and how many dock doors; what stands under the planted roof and deck; the newer tanks' heights; the covered walk's height.
 *
 * Tier M: 17,844 triangles, 20 materials. Options: `landscape` (on).
 */
export const METHOD_SOUTH_SIDE_SOAPBOX_CENTRE = [-87.601, 41.6976];
export const METHOD_SOUTH_SIDE_SOAPBOX_BBOX = [-87.602710, 41.695945, -87.599725, 41.698475];

const [LON0, LAT0] = METHOD_SOUTH_SIDE_SOAPBOX_CENTRE;
const KZ = 111070;
function shift(origin) {
  const kx = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(LON0 - origin[0]) * kx, (origin[1] - LAT0) * KZ];
}
const ROT = (-21.8 * Math.PI) / 180;
const toLocal = ([u, w]) => [u * Math.cos(ROT) + w * Math.sin(ROT), -u * Math.sin(ROT) + w * Math.cos(ROT)];

// outlines at the ground, [u, w]
const FACTORY = [[-48.1, 0.1], [43.6, 0.1], [43.6, 153.4], [-8.5, 153.4], [-8.5, 158.6], [-56.9, 158.6], [-56.9, 152.2], [-48.1, 152.2]];
const SKY = [[-11.3, 5.7], [13.1, 5.7], [29.8, 5.7], [-35.6, 14.6], [-28.1, 14.6], [-18.9, 14.6], [-11.3, 14.6], [-2.2, 14.6], [5.4, 14.6], [13.1, 14.6], [22.1, 14.6], [29.8, 14.6], [37.4, 14.6], [-43.2, 26.9], [-35.6, 26.9], [-28.1, 26.9], [-18.9, 26.9], [-11.3, 26.9], [-2.2, 26.9], [5.4, 26.9], [13.1, 26.9], [22.1, 26.9], [29.8, 26.9], [37.4, 26.9], [-43.2, 39.2], [-35.6, 39.2], [-28.1, 39.2], [-18.9, 39.2], [-11.3, 39.2], [-2.2, 39.2], [5.4, 39.2], [13.1, 39.2], [22.1, 39.2], [29.8, 39.2], [37.4, 39.2], [-43.2, 51.5], [-35.6, 51.5], [-28.1, 51.5], [-18.9, 51.5], [-11.3, 51.5], [-2.2, 51.5], [5.4, 51.5], [13.1, 51.5], [22.1, 51.5], [29.8, 51.5], [37.4, 51.5], [-35.6, 63.8], [-28.1, 63.8], [-18.9, 63.8], [-11.3, 63.8], [-2.2, 63.8], [5.4, 63.8], [13.1, 63.8], [22.1, 63.8]]; // skylights
const TANKS = [[48.96, 100.21], [62.76, 117.31], [48.78, 105.36], [55.91, 105.39], [48.89, 112.32], [55.73, 112.42], [49.01, 117.35], [61.39, 100.71], [55.47, 117.35], [55.43, 99.86], [62.38, 104.79], [62.59, 112.16]];
const NORTH = [[-80.8, 9.76], [-80.8, -52.96], [-78.51, -66.42], [-72.12, -74.83], [-60.97, -78.31], [-15.31, -79.15], [-9.06, -77.47], [-4.38, -70.98], [-2.46, -59.2], [-1.86, -31.57], [5, -5.01], [-51.53, -4.26], [-52.28, 1.15], [-49.52, 62.7], [-67.74, 62.7], [-78.92, 51.14]];
const EASTF = [[30.75, -29.88], [46.08, -53.5], [75.72, -70.45], [84.14, -69.45], [87.4, -64.93], [86.02, -19.2], [87.02, 48.88], [80.49, 54.41], [45.07, 53.28], [44.44, -1.11], [32.13, -13.68]];
const SOUTH = [[[-1, 157.2], [16, 157.2], [16, 175.9], [-1, 175.9]], [[17.8, 157.2], [45, 157.2], [45, 175.9], [17.8, 175.9]], [[-43.4, 158.8], [-34, 158.8], [-31, 166], [-24, 171], [-14, 173], [-5.5, 173], [-3, 175.9], [-43.4, 175.9]]];
const WALL = [[-33.92, 161.28], [-31.44, 163.25], [-28.74, 164.72], [-26, 165.74], [-23.37, 166.47], [-19.98, 167.02], [-16.83, 166.94], [-14.28, 166.43], [-11.86, 165.59], [-9.16, 164.39], [-6.6, 162.85], [-2.47, 159.93]]; // the curved bench wall
const PATIO = [[-30.5, 158.6], ...WALL, [-8.4, 158.6]];
const PITS = [[-28.19, 161.11], [-21.87, 160.91], [-16.35, 161.24], [-9.84, 161.31]], BROLLY = [[-24.97, 160.88], [-19.64, 160.44], [-13.97, 160.84]];
// the ground as drawn
const SITE = [[-76, 136.5], [-62.5, 136.5], [-49, 120], [-49, 70], [-72, 60], [-82, 10], [-82, -56], [-72, -76], [-60, -80], [-8, -80], [30, -32], [72, -72], [89, -66], [89, 56], [66, 62], [66, 120], [46, 122], [46, 178], [-62, 178], [-62, 191], [-76, 191]];

// ---- geometry helpers ----
function bucket() { return { p: [], n: [], t: [] }; }
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((c) => c / l); };
// a flat quad a-b-c-d facing roughly `n`; uv from `uv` (four pairs) if given
function quad(s, a, b, c, d, n, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) {
  let m = unit(cross(sub(b, a), sub(c, a)));
  if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] < 0) { [b, d] = [d, b]; uv = [uv[0], uv[3], uv[2], uv[1]]; m = m.map((v) => -v); }
  const P = [a, b, c, d];
  for (const i of [0, 1, 2, 0, 2, 3]) { s.p.push(...P[i]); s.n.push(...m); s.t.push(...uv[i]); }
}
function tri(s, a, b, c, n, uv = [[0, 0], [1, 0], [0.5, 1]]) {
  let m = unit(cross(sub(b, a), sub(c, a)));
  if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] < 0) { [b, c] = [c, b]; uv = [uv[0], uv[2], uv[1]]; m = m.map((v) => -v); }
  [a, b, c].forEach((p, i) => { s.p.push(...p); s.n.push(...m); s.t.push(...uv[i]); });
}
function box(s, u0, u1, y0, y1, w0, w1, top = s, bottom = false) {
  const q = 4;
  quad(top, [u0, y1, w0], [u1, y1, w0], [u1, y1, w1], [u0, y1, w1], [0, 1, 0], [[u0 / q, w0 / q], [u1 / q, w0 / q], [u1 / q, w1 / q], [u0 / q, w1 / q]]);
  if (bottom) quad(s, [u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1], [0, -1, 0]);
  const U = [[u0 / q, y0 / q], [u1 / q, y0 / q], [u1 / q, y1 / q], [u0 / q, y1 / q]], W = [[w0 / q, y0 / q], [w1 / q, y0 / q], [w1 / q, y1 / q], [w0 / q, y1 / q]];
  quad(s, [u0, y0, w0], [u1, y0, w0], [u1, y1, w0], [u0, y1, w0], [0, 0, -1], U);
  quad(s, [u0, y0, w1], [u1, y0, w1], [u1, y1, w1], [u0, y1, w1], [0, 0, 1], U);
  quad(s, [u0, y0, w0], [u0, y0, w1], [u0, y1, w1], [u0, y1, w0], [-1, 0, 0], W);
  quad(s, [u1, y0, w0], [u1, y0, w1], [u1, y1, w1], [u1, y1, w0], [1, 0, 0], W);
}
function cap(THREE, s, ring, y) {
  const v = ring.map(([x, z]) => new THREE.Vector2(x, z));
  for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
    let [a, b, c] = t.map((i) => [ring[i][0], y, ring[i][1]]);
    if (cross(sub(b, a), sub(c, a))[1] < 0) [b, c] = [c, b];
    for (const q of [a, b, c]) { s.p.push(...q); s.n.push(0, 1, 0); s.t.push(q[0] / 4, q[2] / 4); }
  }
}
// ---- textures ----
function canvas(THREE, w, h, draw) {
  const c = typeof document !== "undefined" ? document.createElement("canvas") : new OffscreenCanvas(w, h);
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}

export function buildMethodSouthSideSoapbox({ THREE, origin = METHOD_SOUTH_SIDE_SOAPBOX_CENTRE, landscape = true } = {}) {
  const mat = (name, color, extra = {}) => new THREE.MeshStandardMaterial({ name: `msss-${name}`, color, roughness: 0.92, metalness: 0, ...extra });
  const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // white wall panels: one repeat = 4 x 4 m
  const panels = canvas(THREE, 256, 256, (g, w, h) => { g.fillStyle = "#e9e8e3"; g.fillRect(0, 0, w, h); g.fillStyle = "#c9c8c2"; g.fillRect(0, 0, 3, h); g.fillRect(0, 0, w, 3); });
  // greenhouse glass: one repeat = 4 x 4 m, bars every metre, a little green showing through
  const panes = canvas(THREE, 256, 256, (g, w, h) => {
    const r = seeded(3); g.fillStyle = "#b3c3c6"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { g.fillStyle = ["#a9bdbd", "#bccbce", "#a3b9b0", "#b6c6ca"][Math.floor(r() * 4)]; g.fillRect((i * w) / 4, (j * h) / 4, w / 4, h / 4); }
    g.fillStyle = "#e4eaea"; for (let i = 0; i < 4; i++) { g.fillRect((i * w) / 4, 0, 4, h); g.fillRect(0, (i * h) / 4, w, i % 2 ? 2 : 5); }
  });
  // solar panels: the whole deck, 6 across and 10 down, split in the middle
  const cells = canvas(THREE, 512, 512, (g, w, h) => { g.fillStyle = "#d9dcdc"; g.fillRect(0, 0, w, h); g.fillStyle = "#39414d"; for (let j = 0; j < 10; j++) for (let i = 0; i < 6; i++) g.fillRect((i * w) / 6 + 5 + (i > 2 ? 3 : 0), (j * h) / 10 + 4, w / 6 - 13, h / 10 - 8); });
  const M = {
    wall: mat("white-panels", 0xffffff, { map: panels }),
    white: mat("white-metal", 0xeeeeea),
    roof: mat("white-roof", 0xe9e7e0),
    pane: mat("greenhouse-glass", 0xffffff, { map: panes, roughness: 0.5 }),
    glass: mat("windows", 0x37444d, { roughness: 0.5 }),
    door: mat("dock-doors", 0xc4c8c8),
    dark: mat("dark-trim", 0x3a3d3e),
    unit: mat("roof-machines", 0xa2a8a6, { roughness: 0.7 }),
    sky: mat("skylights", 0xb9b8cf, { roughness: 0.5 }),
    tank: mat("tanks", 0xdfe2e1, { roughness: 0.6, metalness: 0.1 }),
    solar: mat("solar-panels", 0xffffff, { map: cells, roughness: 0.5 }),
    steel: mat("grey-steel", 0x8b9192, { roughness: 0.7, metalness: 0.1 }),
    shade: mat("coloured-shades", 0xffffff, { roughness: 0.8 }),
    sedum: mat("planted-roof", 0x6d6a42, { roughness: 1 }),
    walk: mat("concrete", 0xd8d3c6, { roughness: 1 }),
    stripe: mat("dark-paving", 0x8d8d8a, { roughness: 1 }),
    prairie: mat("prairie", 0x98894f, { roughness: 1 }),
    orange: mat("umbrellas", 0xee6a35),
    plant: mat("plants", 0xffffff, { roughness: 1, flatShading: true, side: THREE.DoubleSide }),
    bark: mat("bark", 0x5b4d3e, { roughness: 1 }),
  };
  const B = Object.fromEntries(Object.keys(M).map((k) => [k, bucket()]));
  const bars = { steel: [], white: [] }; // straight members: [from, to, width, depth]
  const bar = (k, a, b, w = 0.15, d = w) => bars[k].push([a, b, w, d]);

  // An upright plane: N, S face front and back at w = d; E, W at u = d. `at(a, y, o)`: along, up, out.
  const plane = (side, d) => ({
    N: { at: (a, y, o = 0) => [a, y, d - o], n: [0, 0, -1] }, S: { at: (a, y, o = 0) => [a, y, d + o], n: [0, 0, 1] },
    E: { at: (a, y, o = 0) => [d + o, y, a], n: [1, 0, 0] }, W: { at: (a, y, o = 0) => [d - o, y, a], n: [-1, 0, 0] },
  })[side];
  // +1 if `along` runs left to right for someone facing the plane from outside
  const hand = { N: -1, S: 1, E: -1, W: 1 };
  // a flat shape on a plane, [[along, up], ...], with world-scale uv (or uv fitted to `fit` = [a0, y0, size, mirror])
  const shape = (s, f, pts, o = 0, fit) => {
    for (const t of THREE.ShapeUtils.triangulateShape(pts.map(([a, y]) => new THREE.Vector2(a, y)), [])) {
      let q = t.map((i) => pts[i]), P = q.map(([a, y]) => f.at(a, y, o));
      const m = cross(sub(P[1], P[0]), sub(P[2], P[0]));
      if (m[0] * f.n[0] + m[2] * f.n[2] < 0) { q = [q[0], q[2], q[1]]; P = [P[0], P[2], P[1]]; }
      P.forEach((p, i) => { s.p.push(...p); s.n.push(...f.n); s.t.push(...(fit ? [fit[3] * (q[i][0] - fit[0]) / fit[2] + (fit[3] < 0 ? 1 : 0), (q[i][1] - fit[1]) / fit[2]] : [q[i][0] / 4, q[i][1] / 4])); });
    }
  };
  const rect = (s, f, a0, a1, y0, y1, o = 0) => shape(s, f, [[a0, y0], [a1, y0], [a1, y1], [a0, y1]], o);
  // a raised strip: front face and its four edges
  const strip = (s, f, a0, a1, y0, y1, o) => {
    const P = (a, y, e) => f.at(a, y, e), side = sub(f.at(1, 0), f.at(0, 0));
    rect(s, f, a0, a1, y0, y1, o);
    quad(s, P(a0, y1, 0), P(a1, y1, 0), P(a1, y1, o), P(a0, y1, o), [0, 1, 0]); quad(s, P(a0, y0, 0), P(a1, y0, 0), P(a1, y0, o), P(a0, y0, o), [0, -1, 0]);
    quad(s, P(a0, y0, 0), P(a0, y0, o), P(a0, y1, o), P(a0, y1, 0), side.map((v) => -v)); quad(s, P(a1, y0, 0), P(a1, y0, o), P(a1, y1, o), P(a1, y1, 0), side);
  };

  const lid = (s, u0, u1, w0, w1, y) => quad(s, [u0, y, w0], [u1, y, w0], [u1, y, w1], [u0, y, w1], [0, 1, 0], [[u0 / 4, w0 / 4], [u1 / 4, w0 / 4], [u1 / 4, w1 / 4], [u0 / 4, w1 / 4]]);
  const [U0, U1, W0, W1] = [-48.1, 43.6, 0.1, 153.4], GW = 67.5, GE = 141, EAST = 27.5, NR = 13.4, SR = 10.9, PAR = 12, VALLEY = 14.9;
  const shades = []; // coloured pieces: [centre, size, tilt about u, colour]

  // ======== factory ========
  rect(B.wall, plane("N", W0), U0, U1, 0, NR); rect(B.wall, plane("S", W1), U0, EAST, 0, SR); rect(B.wall, plane("S", W1), EAST, U1, 0, PAR);
  for (const [side, d] of [["W", U0], ["E", U1]]) { rect(B.wall, plane(side, d), W0, GW, 0, NR); rect(B.wall, plane(side, d), GW, side === "W" ? GE : W1, 0, PAR); }
  rect(B.wall, plane("W", U0), GE, W1, 0, SR);
  lid(B.roof, U0 + 0.3, U1 - 0.3, W0 + 0.3, GW, NR);
  box(B.white, U0, U1, NR, NR + 0.3, W0, W0 + 0.3); for (const u of [U0, U1 - 0.3]) box(B.white, u, u + 0.3, NR, NR + 0.3, W0 + 0.3, GW);
  lid(B.roof, U0 + 0.35, EAST, GE, W1 - 0.35, SR);
  box(B.white, U0, EAST, SR, PAR, W1 - 0.35, W1); box(B.white, U0, U0 + 0.35, SR, PAR, GE, W1 - 0.35);
  // dock doors, grey personnel doors
  for (let i = 0; i < 6; i++) { strip(B.door, plane("N", W0), 5.4 + i * 3.9, 8.2 + i * 3.9, 0.1, 3.4, 0.05); strip(B.door, plane("W", U0), 65.2 + i * 3.9, 68 + i * 3.9, 0.1, 3.4, 0.05); for (const q of [0.15, 2.65]) { box(B.dark, 5.3 + i * 3.9 + q - 0.1, 5.3 + i * 3.9 + q + 0.2, 0.6, 1.3, W0 - 0.3, W0); box(B.dark, U0 - 0.3, U0, 0.6, 1.3, 65.1 + i * 3.9 + q - 0.1, 65.1 + i * 3.9 + q + 0.2); } }
  for (const w of [20, 46]) { strip(B.door, plane("W", U0), w, w + 1.1, 0, 2.3, 0.05); strip(B.door, plane("E", U1), w, w + 1.1, 0, 2.3, 0.05); }
  strip(B.door, plane("E", U1), 84, 88, 0, 4.2, 0.05); strip(B.door, plane("E", U1), 132, 133.1, 0, 2.3, 0.05);

  // ======== greenhouse ========
  {
    const V = [U0, -42, -32.8, -20.8, -8.8, 3.2, 15.5, EAST, 36.2, U1], RG = [[-45, 16.5], [-37.5, 17.1], [-26.8, 17.9], [-14.8, 17.9], [-2.8, 17.9], [9.4, 17.9], [21.6, 17.9], [32, 17.1], [39.8, 16.6]];
    const HEAD = 111; // the white headhouse, north of this, east of EAST
    const slope = (s, a, ya, b, yb, w0, w1) => { const l = Math.hypot(b - a, yb - ya) / 4; quad(s, [a, ya, w0], [b, yb, w0], [b, yb, w1], [a, ya, w1], [0, 1, 0], [[0, w0 / 4], [l, w0 / 4], [l, w1 / 4], [0, w1 / 4]]); };
    const gable = (s, side, w, i, y0) => { const [r, h] = RG[i]; shape(s, plane(side, w), [[V[i], y0], [V[i + 1], y0], [V[i + 1], VALLEY], [r, h], [V[i], VALLEY]]); };
    RG.forEach(([r, h], i) => {
      const east = i > 6, parts = east ? [[B.white, GW, HEAD], [B.pane, HEAD, W1 - 0.15]] : [[B.pane, GW, GE]], end = east ? W1 - 0.15 : GE;
      for (const [s, a, b] of parts) { slope(s, V[i], VALLEY, r, h, a, b); slope(s, V[i + 1], VALLEY, r, h, a, b); }
      gable(east ? B.white : B.pane, "N", GW, i, NR); gable(B.pane, "S", end, i, east ? PAR : SR);
      for (const w of [GW, end]) { const o = w === GW ? -0.05 : 0.05; bar("white", [V[i], VALLEY, w + o], [r, h, w + o], 0.14); bar("white", [V[i + 1], VALLEY, w + o], [r, h, w + o], 0.14); bar("white", [V[i], VALLEY - 0.01, w + o], [V[i + 1], VALLEY - 0.01, w + o], 0.16); }
      bar("white", [r, h + 0.04, GW - 0.14], [r, h + 0.04, end + 0.14], 0.22); if (i) bar("white", [V[i], VALLEY + 0.02, GW - 0.15], [V[i], VALLEY + 0.02, (i > 7 ? W1 - 0.15 : GE) + 0.15], 0.35);
      // exhaust fans in the north gables, and the boxes where the headhouse ends
      if (!east) for (const q of [-1.1, 1.1]) strip(B.steel, plane("N", GW), (V[i] + V[i + 1]) / 2 + q - 0.6, (V[i] + V[i + 1]) / 2 + q + 0.6, NR + 0.3, NR + 1.5, 0.2);
      else for (const q of [-2, 2]) box(B.unit, r + q - 0.7, r + q + 0.7, 15.6, 16.7, HEAD - 0.6, HEAD + 0.7);
    });
    // side walls
    rect(B.pane, plane("W", U0), GW, GE, PAR, VALLEY - 0.05); rect(B.white, plane("E", U1), GW, HEAD, PAR, VALLEY); rect(B.pane, plane("E", U1), HEAD, W1 - 0.15, PAR, VALLEY - 0.05); rect(B.pane, plane("W", EAST), GE, W1 - 0.15, SR, VALLEY);
    bar("white", [U0, VALLEY, GW - 0.16], [U0, VALLEY, GE + 0.16], 0.25); bar("white", [U1, VALLEY, GW - 0.16], [U1, VALLEY, W1], 0.25); bar("white", [EAST, VALLEY, GE + 0.2], [EAST, VALLEY, W1], 0.25);
  }

  // ======== the south wall: 25 bays ========
  {
    const C = { g: "#a3c463", r: "#dc4a58", p: "#ee8fb6", o: "#f0875a", a: "#f3ad62", y: "#f2d77a", l: "#c9db84", s: "#8fd0dd", b: "#7ba6de", v: "#7a5fb0", w: "#f0efee", t: "#4fb3a4" };
    const UP = "grpoayls".split("").concat(["b", "v", "w"], "yrpoalls".split("").slice(0, 0), ["y", "r", "p", "o", "a", "y", "l", "s", "b", "v", "w", "r", "p", "o"]);
    const ROW = ["g", "r", "p", "o", "a", "y", "l", "s", "b", "v", "w", ...UP.slice(-14)], LOW = ["y", "r", "g", "v", "t", "r", "s", "g", "r", "a", "s", "g", "v", "t"];
    const P = (U1 - U0) / 25, f = plane("S", W1);
    for (let i = 0; i < 25; i++) {
      const a = U0 + i * P, m = a + P / 2;
      rect(B.glass, f, a + 0.25, a + P - 0.25, 5.6, 7.9, 0.03); shades.push([[m, 8.2, W1 + 0.55], [P - 0.25, 0.1, 1.45], 0.74, C[ROW[i]]]);
      if (i < 11) continue;
      const c = C[LOW[i - 11]]; rect(B.glass, f, a + 0.25, a + P - 0.25, 0.7, 3.5, 0.03);
      shades.push([[m, 3.8, W1 + 0.55], [P - 0.25, 0.1, 1.33], 0.63, c]); shades.push([[a + 0.06, 2.1, W1 + 0.4], [0.12, 4.2, 0.8], 0, c]);
    }
  }
  // planted entrance roof, open west of the wall; roof deck beside it
  {
    const a = -56.9, b = -30.5, c = -8.5, n = 152.2, s = 158.6, f = plane("S", s - 0.6);
    box(B.white, a, U0, 4.3, 4.85, n, W1, B.white, true); box(B.white, a, b, 4.3, 4.85, W1, s, B.white, true); lid(B.sedum, a + 0.25, b - 0.1, W1 + 0.05, s - 0.25, 4.93); lid(B.sedum, a + 0.25, U0 - 0.05, n + 0.25, W1 + 0.05, 4.93);
    for (const u of [-52.6, -43.5, -34.6]) { box(B.white, u - 0.8, u + 0.8, 4.9, 5.25, 155.2, 156.8); lid(B.sky, u - 0.55, u + 0.55, 155.45, 156.55, 5.29); }
    for (const w of [152.9, 157.8]) box(B.white, -56.4, -56, 0, 4.3, w - 0.2, w + 0.2);
    rect(B.wall, f, U0, b, 0, 4.3); rect(B.wall, plane("W", U0), W1, s - 0.6, 0, 4.3); for (let i = 0; i < 6; i++) rect(B.glass, f, -46.6 + i * 2.6, -44.6 + i * 2.6, 0.9, 3.2, 0.03);
    box(B.white, b, c, 4.1, 4.6, W1, s, B.walk, true); rect(B.glass, plane("S", s - 1.6), b, c, 0, 4.1); rect(B.glass, plane("E", c - 1), W1, s - 1.6, 0, 4.1);
    for (let i = 0; i <= 11; i++) { const u = b + 0.1 + ((c - b - 0.2) * i) / 11; bar("steel", [u, 4.6, s - 0.1], [u, 5.7, s - 0.1], 0.06); if (i % 2 === 0) bar("white", [u, 0, s - 0.5], [u, 4.1, s - 0.5], 0.22); if (i) bar("steel", [u, 0, s - 1.56], [u, 4.1, s - 1.56], 0.08); }
    for (const y of [4.95, 5.3, 5.7]) { bar("steel", [b, y, s - 0.1], [c, y, s - 0.1], 0.05); bar("steel", [c - 0.1, y, W1 + 0.1], [c - 0.1, y, s - 0.1], 0.05); }
  }

  // ======== roofs ========
  for (const [u, w] of SKY) { box(B.white, u - 0.75, u + 0.75, NR, NR + 0.3, w - 0.75, w + 0.75); lid(B.sky, u - 0.6, u + 0.6, w - 0.6, w + 0.6, NR + 0.34); }
  const at = (s, u, w, a, c, h, y = NR) => box(s, u - a / 2, u + a / 2, y, y + h, w - c / 2, w + c / 2);
  // air handlers [u, w] and the duct each sends out [du, dw]
  for (const [u, w, du, dw] of [[-38.6, 15.6, -1, -4.4], [-31, 13, 5.2, 0], [-43, 32, 2.4, 3.6], [-30.6, 29.7, 5.2, 0], [-39, 45.2, -4.6, 0], [-31.2, 45.6, 5.2, 0], [32, 60.6, 0.6, -4.8], [37, 62.6, 0, -3.4]]) {
    at(B.unit, u, w, 3, 2.3, 1.8); at(B.dark, u + 0.7, w, 0.8, 0.8, 1.86);
    at(B.unit, u + (du ? Math.sign(du) * 1.4 + du / 2 : 0), w + (dw ? Math.sign(dw) * 1 + dw / 2 : 0), Math.abs(du) > 2.3 && !dw ? Math.abs(du) : 0.9, Math.abs(dw) > 1 ? Math.abs(dw) : 0.9, 1);
  }
  at(B.unit, -23.6, 4.2, 3.2, 5.6, 4.9); for (const w of [2.7, 5.6]) cap(THREE, B.dark, Array.from({ length: 12 }, (_, i) => [-23.6 + 1.1 * Math.cos((i * Math.PI) / 6), w + 1.1 * Math.sin((i * Math.PI) / 6)]), NR + 4.94);
  for (const [u, w, a, c, h] of [[-12.6, 9.6, 2.5, 2.6, 1.3], [-37.3, 55.3, 2.4, 2.8, 1.4], [-37, 60.9, 2.4, 2.8, 1.5], [11.4, 22.6, 1.3, 4.6, 1.8], [-42.9, 58.6, 0.9, 5.5, 1], [-41.2, 63.2, 2.4, 1.2, 1.7]]) at(B.unit, u, w, a, c, h);
  at(B.white, -6.8, 144.9, 3.7, 7.2, 3.9, SR); at(B.dark, -34.2, 142.9, 5.4, 2.4, 1.1, SR); at(B.unit, -41.2, 142.6, 5, 2, 1, SR); at(B.unit, -45.4, 145.4, 1.3, 4.6, 1, SR); at(B.unit, 21.5, 143.4, 4.6, 1.1, 1, SR); at(B.unit, 23, 147, 3.2, 2.6, 1.2, SR);

  // ======== tank yard, round tank ========
  const drums = [[-50.1, 9.3, 1.85, 13.2], ...TANKS.map(([u, w], i) => [u, w, 1.95, [8, 8, 5, 5, 5, 5, 5, 8, 5, 5, 5, 5][i]])];
  for (const [side, a] of [["u", [45.4, 65]]]) { void side; box(B.walk, a[0], a[1], 0, 0.5, 119.2, 119.5); box(B.walk, a[1] - 0.3, a[1], 0, 0.5, 97.5, 119.2); box(B.walk, a[0], a[1] - 0.3, 0, 0.5, 97.2, 97.5); box(B.walk, a[0], a[0] + 0.3, 0, 0.5, 97.5, 119.2); lid(B.walk, a[0] + 0.3, a[1] - 0.3, 97.5, 119.2, 0.07); }
  for (const q of [0, 0.5, 1]) { bar("steel", [51.75 + q, 3.5, 97.8], [51.75 + q, 3.5, 118], 0.16); bar("steel", [U1, 3.4, 108.8 + q], [58, 3.4, 108.8 + q], 0.16); }
  for (const w of [98.5, 103, 107.5, 112, 117]) for (const u of [51.6, 52.9]) bar("steel", [u, 0, w], [u, 3.4, w], 0.16);

  // ======== solar canopies ========
  {
    const h = 5.35, k = Math.tan((16.5 * Math.PI) / 180), y = (q) => 5.5 - q * k;
    for (const c of [142.4, 163.5, 184.6]) {
      const u = -70, q = (s, d, n) => quad(s, [u - h, y(-5.15) + d, c - 5.15], [u + h, y(-5.15) + d, c - 5.15], [u + h, y(5.15) + d, c + 5.15], [u - h, y(5.15) + d, c + 5.15], [0, n, 0]);
      q(B.solar, 0.12, 1); q(B.steel, 0, -1);
      for (const e of [-1, 1]) { bar("steel", [u + e * h, y(-5.15) + 0.06, c - 5.15], [u + e * h, y(5.15) + 0.06, c + 5.15], 0.16); bar("steel", [u - h, y(e * 5.15) + 0.06, c + e * 5.15], [u + h, y(e * 5.15) + 0.06, c + e * 5.15], 0.16); for (const g of [-1, 1]) bar("steel", [u, 2.9, c], [u + e * 3.4, y(g * 3.2) - 0.1, c + g * 3.2], 0.2); }
      bar("steel", [u, 0, c], [u, 5.4, c], 0.5); box(B.walk, u - 0.6, u + 0.6, 0, 0.8, c - 0.6, c + 0.6);
    }
  }

  // ======== wind turbine, facing south-west as in 2025 ========
  const turbine = { u: -55.4, w: -34.9, hub: 44, a: 0.65 + ROT };
  box(B.walk, -61.2, -49.6, 0, 0.2, -40.7, -29.1); box(B.unit, -56, -53.4, 0, 1.9, -25.6, -23.6);

  // ======== grounds ========
  const trees = [], clumps = [], umbrellas = [];
  if (landscape) {
    const rnd = seeded(17), inside = (pts, x, z) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) if (pts[i][1] > z !== pts[j][1] > z && x < ((pts[j][0] - pts[i][0]) * (z - pts[i][1])) / (pts[j][1] - pts[i][1]) + pts[i][0]) c = !c; return c; };
    const field = (pts, d) => {
      cap(THREE, B.prairie, pts, 0.05); const X = pts.map((p) => p[0]), Z = pts.map((p) => p[1]), x0 = Math.min(...X), z0 = Math.min(...Z), dx = Math.max(...X) - x0, dz = Math.max(...Z) - z0;
      for (let i = 0; i < dx * dz * d; i++) { const x = x0 + rnd() * dx, z = z0 + rnd() * dz; if (inside(pts, x, z) && !(Math.abs(x + 55.4) < 6.8 && Math.abs(z + 33) < 10)) clumps.push([x, z, 0.35 + rnd() * 0.4]); }
    };
    field(NORTH, 0.12); field(EASTF, 0.12); for (const r of SOUTH) field(r, 0.5);
    // patio: a half circle of striped paving inside a curved bench wall
    cap(THREE, B.walk, PATIO, 0.1);
    for (const u of [-27.4, -21.6, -15.8, -10]) { const e = (q) => { let m = 158.6; for (let w = 158.6; w < 173; w += 0.1) if (inside(PATIO, q, w)) m = w; return m; }; cap(THREE, B.stripe, [[u, 158.7], [u + 2.6, 158.7], [u + 2.6, e(u + 2.6) - 0.1], [u, e(u) - 0.1]], 0.14); }
    for (let i = 0; i < WALL.length - 1; i++) bar("white", [WALL[i][0], 0.28, WALL[i][1]], [WALL[i + 1][0], 0.28, WALL[i + 1][1]], 0.75, 0.56);
    for (const [u, w] of PITS) { lid(B.stripe, u - 0.9, u + 0.9, w - 0.9, w + 0.9, 0.17); trees.push([u, w, 4.6]); }
    for (const [u, w] of BROLLY) umbrellas.push([u, w]);
    // walks along the south wall and between the prairie beds
    lid(B.walk, -8.3, U1 + 1.6, 155.2, 157.1, 0.1); lid(B.walk, -2.8, -1.1, 157.1, 176, 0.1); lid(B.walk, 16.1, 17.7, 157.1, 176, 0.1); lid(B.walk, -56.5, U1 + 1.6, 176, 177.7, 0.1);
    lid(B.walk, -52.4, -50.4, 158.8, 176, 0.1);
    // the covered walk added south of the entrance
    box(B.dark, -46.9, -43.5, 2.85, 3.05, 159, 175.4, B.dark, true); for (let w = 159.6; w < 175.4; w += 3.8) for (const u of [-46.6, -43.8]) bar("steel", [u, 0, w], [u, 2.85, w], 0.12);
    for (const [u, w] of [[-54, 20], [-56, 33], [3, 170], [10, 172], [24, 168], [31, 171], [38, 168], [-38, 173], [-31, 174]]) trees.push([u, w, 3.4]);
  }

  // ======== meshes ========
  const inner = new THREE.Group();
  inner.rotation.y = ROT; inner.name = "building";
  const group = new THREE.Group();
  group.name = "method-south-side-soapbox"; group.add(inner);
  const counts = { triangles: 0, instances: 0 };
  for (const k of Object.keys(B)) {
    const s = B[k]; if (!s.p.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(s.t, 2));
    const m = new THREE.Mesh(g, M[k]); m.name = M[k].name; m.castShadow = m.receiveShadow = true; inner.add(m);
    counts.triangles += s.p.length / 9;
  }
  const inst = (name, geo, material, list, place, paint) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, material, list.length), m = new THREE.Matrix4(); im.name = `msss-${name}`; im.castShadow = im.receiveShadow = true;
    list.forEach((it, i) => { place(it, m, i); im.setMatrixAt(i, m); if (paint) im.setColorAt(i, paint(it, i)); });
    im.instanceMatrix.needsUpdate = true; inner.add(im);
    counts.triangles += ((geo.index ? geo.index.count : geo.attributes.position.count) / 3) * list.length; counts.instances += list.length;
  };
  const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), ref = new THREE.Vector3();
  for (const k of Object.keys(bars)) inst(`${k}-members`, new THREE.BoxGeometry(1, 1, 1), M[k], bars[k], ([a, b, w, d], m) => {
    Y.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = Y.length(); Y.divideScalar(l);
    ref.set(0, 1, 0); if (Math.abs(Y.y) > 0.97) ref.set(0, 0, 1);
    X.crossVectors(Y, ref).normalize(); Z.crossVectors(X, Y);
    m.makeBasis(X.multiplyScalar(w), Y.multiplyScalar(l), Z.multiplyScalar(d)); m.setPosition((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  });
  const col = new THREE.Color(), q0 = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), sc = new THREE.Vector3();
  const crowns = trees.flatMap(([u, w, h], t) => Array.from({ length: h > 6 ? 5 : 2 }, (_, i) => { const a = t + i * 2.4, r = h * 0.2, d = i ? r * 0.75 : 0; return [u + d * Math.cos(a), h - r * (1 + (i ? 0.5 : 0)), w + d * Math.sin(a), r, t]; }));
  inst("trunks", new THREE.CylinderGeometry(0.018, 0.028, 1, 5, 1, true), M.bark, trees, ([u, w, h], m) => m.compose(pos.set(u, h * 0.35, w), q0.identity(), sc.set(h, h * 0.7, h)));
  inst("crowns", new THREE.IcosahedronGeometry(1, 0), M.plant, crowns, ([u, y, w, r], m, i) => m.compose(pos.set(u, y, w), q0.setFromAxisAngle(up, i), sc.set(r, r * 1.15, r)), ([, , , , t]) => col.set(t % 3 ? "#5b7a3c" : "#6d8444"));
  inst("grasses", new THREE.ConeGeometry(1, 1, 5, 1, true), M.plant, clumps, ([u, w, r], m, i) => m.compose(pos.set(u, r * 0.6, w), q0.setFromAxisAngle(up, i), sc.set(r * 0.9, r * 1.2, r * 0.9)), (_, i) => col.set(["#9c8c50", "#80803f", "#ad9a5c", "#8a7a45"][i % 4]));
  const ax = new THREE.Vector3(1, 0, 0);
  inst("shade-pieces", new THREE.BoxGeometry(1, 1, 1), M.shade, shades, ([p, s, t], m) => m.compose(pos.set(...p), q0.setFromAxisAngle(ax, t), sc.set(...s)), ([, , , c]) => col.set(c));
  inst("drums", new THREE.CylinderGeometry(1, 1, 1, 20), M.tank, drums, ([u, w, r, h], m) => m.compose(pos.set(u, h / 2, w), q0.identity(), sc.set(r, h, r)));
  inst("drum-tops", new THREE.ConeGeometry(1, 1, 20, 1, true), M.tank, drums, ([u, w, r, h], m) => m.compose(pos.set(u, h + 0.2, w), q0.identity(), sc.set(r, 0.4, r)));
  inst("umbrella-tops", new THREE.ConeGeometry(1.25, 0.6, 8), M.orange, umbrellas, ([u, w], m) => m.makeTranslation(u, 2.5, w));
  inst("umbrella-posts", new THREE.CylinderGeometry(0.04, 0.04, 2.3, 5), M.steel, umbrellas, ([u, w], m) => m.makeTranslation(u, 1.15, w));
  // the turbine: mast, housing, hub, three tapered blades (one up)
  {
    const T = new THREE.Group(); T.position.set(turbine.u, 0, turbine.w); T.rotation.y = -turbine.a; T.name = "wind-turbine"; inner.add(T);
    const add = (g, x, y, z, rx = 0) => { const m = new THREE.Mesh(g, M.white); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = true; m.name = "msss-turbine"; T.add(m); counts.triangles += (g.index ? g.index.count : g.attributes.position.count) / 3; };
    add(new THREE.CylinderGeometry(1.05, 1.75, 43, 20), 0, 21.5, 0); add(new THREE.BoxGeometry(2.3, 2.4, 7.6), 0, 43.9, -1.2); add(new THREE.SphereGeometry(1.05, 12, 8), 0, 44, 3.5); add(new THREE.CylinderGeometry(1, 1, 1, 12), 0, 44, 2.9, Math.PI / 2);
    const s = bucket(), ST = [[0.98, 0.45, 0.45, 0], [3.2, 0.95, 0.32, 0.25], [8, 0.78, 0.2, 0.16], [15, 0.48, 0.11, 0.08], [21.7, 0.1, 0.03, 0]]; // [out, half chord, half thickness, sweep]
    for (let b = 0; b < 3; b++) { const A = (b * 2 * Math.PI) / 3, P = (r, c, z) => [r * Math.sin(A) + c * Math.cos(A), 44 + r * Math.cos(A) - c * Math.sin(A), 3.4 + z];
      for (let i = 0; i < 4; i++) { const [r0, c0, t0, e0] = ST[i], [r1, c1, t1, e1] = ST[i + 1], R4 = (r, c, t, e) => [P(r, e - c, 0), P(r, e, t), P(r, e + c, 0), P(r, e, -t)], a = R4(r0, c0, t0, e0), d = R4(r1, c1, t1, e1), m0 = P((r0 + r1) / 2, (e0 + e1) / 2, 0);
        for (let j = 0; j < 4; j++) { const k = (j + 1) % 4, mid = a[j].map((v, q) => (v + a[k][q] + d[j][q] + d[k][q]) / 4); quad(s, a[j], a[k], d[k], d[j], sub(mid, m0)); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(s.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(s.n, 3)); add(g, 0, 0, 0);
  }

  const [ox, oz] = shift(origin);
  group.position.set(ox, 0, oz);
  group.userData.counts = counts;
  return group;
}

// Closed rings of local metres, [x, z, x, z, ...], first point repeated: the grounds as drawn, and its building.
const place = (ring, [ox, oz]) => [...ring, ring[0]].flatMap((p) => { const [x, z] = toLocal(p); return [x + ox, z + oz]; });
export function methodSouthSideSoapboxSite(origin = METHOD_SOUTH_SIDE_SOAPBOX_CENTRE) {
  return [place(SITE, shift(origin))];
}
export function methodSouthSideSoapboxBuildingFootprints(origin = METHOD_SOUTH_SIDE_SOAPBOX_CENTRE) {
  return [FACTORY].map((r) => place(r, shift(origin)));
}
