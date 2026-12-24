// Harold Washington College (City Colleges of Chicago), 30 E Lake St at the north-west corner of Wabash Ave, Chicago: an
// 11-story concrete building opened in 1982-83 as Loop College. For Chicago Cityscape's Development Map, beside
// state-lake-station and chicago-theatre; not in a film. 22,418 triangles, 20 materials.
//
// What it draws:
//   - The box, 61 x 42 m, roof 41.0 m: ten projecting light concrete bands with sloped sills, recessed tan piers (seven bays on
//     Lake St, five on Wabash Ave), ribbon windows ten panes to a bay, and the blank mechanical floor (the ninth).
//   - The two-story base: brown-gray piers, four-pane storefronts with a transom, paneled spandrels, a granite curb, and the
//     plain sign band over it (no name or logo, on purpose). The corner of Lake and Wabash is glass with no door; the entrance
//     is in the middle bay on Lake St.
//   - The roof as in 2025: white membrane with grime, the big penthouse with its roll-up door, louvers and round vents, the
//     sunken cooling tower with two fans, the curved exhaust duct, flues, hatch, small dish, vents and units.
//
// Where the numbers come from (sources: harold-washington-college.md):
//   - Measured: the outline, OpenStreetMap way 124865486; the roof (41.0 m), the penthouse (48.5 m, and its plan) and the cooling
//     tower's height above the street at 181.5 m NAVD88, Cook County's 2022 LiDAR; what stands on the roofs, Cook County's 2025
//     orthophoto (+-0.5 m). Both were moved to fit OpenStreetMap's outline (the LiDAR by 1.7 m west and 0.9 m north).
//   - Scaled (+-0.3 m): every band, window and base height and the pier spacing, from a camera solved on a 2008 photo; its
//     parapet (41.5 m) agrees with the LiDAR roof.
//   - Assumed: the west and north walls (no open photo shows them), the doors, the depth of the bands, heights of small roof units.
//
//   import { buildHaroldWashingtonCollege } from "./harold-washington-college.js";
//   scene.add(buildHaroldWashingtonCollege({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]; the building's center by default). Options:
//   entranceCanopy (default false): the glass canopy over the Lake St entrance. It is real, but it stands inside a footprint
//   that state-lake-station exports (OSM roof at -87.62686, 41.88586), so it stays off unless the map's owner wants it.
// It needs a browser (or another DOM with <canvas>): two textures are painted on canvases.
// Replaces one basemap building: OpenStreetMap way 124865486.
export const HAROLD_WASHINGTON_COLLEGE_CENTRE = [-87.626868, 41.886065];
// west, south, east, north: the outline plus 0.1 m
export const HAROLD_WASHINGTON_COLLEGE_BBOX = [-87.627235, 41.885871, -87.626493, 41.886256];

// ---- the plan, in meters from the center ----
const SW = [-30.11, 21.49], SE = [31.0, 20.99], NE = [30.65, -21.16], NW = [-30.33, -20.77];
// OpenStreetMap way 124865486, as drawn there
const OSM_WAY = [[-30.33, -20.77], [-13.03, -20.79], [30.65, -21.16], [30.75, -9.73], [31, 20.99], [7.98, 21.18], [0.45, 21.24],
  [-7.24, 21.3], [-30.11, 21.49], [-30.12, 20.05], [-30.17, 9.71]];
// The four walls, each left to right as seen from outside: Lake St, Wabash Ave, the alley, the State St side
const WALLS = [[SW, SE, 7], [SE, NE, 5], [NE, NW, 7], [NW, SW, 5]].map(([a, b, bays], id) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
  return { a, d, n: [-d[1], d[0]], L, bays, id };
});

// ---- heights above the street (m) ----
const ROOF = 41.0, PARAPET = 41.5, PENT = 48.5, PENT_TOP = 48.8;
// the concrete bands: [underside, top of the outer face]; the first is the sign band, the last the parapet
const BANDS = [[6.98, 8.88], [10.33, 12.52], [13.87, 16.2], [17.55, 19.88], [21.2, 23.55], [24.87, 27.2], [28.55, 30.87], [32.2, 33.7],
  [35.78, 37.16], [39.55, PARAPET]];
const BLANK = 6;                                  // no windows above this band: the mechanical floor
const SILL = 0.28;                                // rise of the sloped sill
const PIER_IN = 0.45, GLASS_IN = 0.8, PIER_W = 1.05;
const PH = { x0: -23.0, x1: 23.4, z0: -13.1, z1: 13.1 };        // the penthouse
const WELL = { x0: -22.4, x1: -15.2, z0: 2.8, z1: 12.6 };       // the cooling tower's open well in its roof
const RX0 = -30.6, RX1 = 31.2, RZ0 = -21.4, RZ1 = 21.7;         // what the roof texture covers

// repeatable variation, 0 to 1, from whole numbers
const rnd = (a, b = 0, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7 + 5.3) * 43758.5453; return s - Math.floor(s); };

// This model's center in local meters from another origin
const shift = ([lon0, lat0]) => {
  const [lon, lat] = HAROLD_WASHINGTON_COLLEGE_CENTRE;
  return [(lon - lon0) * 111320 * Math.cos(lat0 * Math.PI / 180), (lat0 - lat) * 111070];
};

// The basemap building this model replaces: flat closed rings [x, z, x, z, ...] of local meters round origin
export function haroldWashingtonCollegeBuildingFootprints(origin = HAROLD_WASHINGTON_COLLEGE_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...OSM_WAY, OSM_WAY[0]].flatMap(([x, z]) => [x + ox, z + oz])];
}

// The site: the outline, one ring of [x, z] local meters round origin
export function haroldWashingtonCollegeSite(origin = HAROLD_WASHINGTON_COLLEGE_CENTRE) {
  const [ox, oz] = shift(origin);
  return OSM_WAY.map(([x, z]) => [x + ox, z + oz]);
}

export function buildHaroldWashingtonCollege({ THREE, origin = HAROLD_WASHINGTON_COLLEGE_CENTRE, entranceCanopy = false } = {}) {
  // ---- textures ----
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  // Concrete, one panel (half a bay) wide by 2.4 m: a fine mottle, faint rain streaks, and the joint at its edge
  const concrete = canvas(512, 256, (g, w, h) => {
    g.fillStyle = "#d3cec3"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = rnd(i, 1) > 0.5 ? "rgba(255,252,244,0.10)" : "rgba(120,110,95,0.07)";
      g.fillRect(rnd(i, 2) * w, rnd(i, 3) * h, 2 + rnd(i, 4) * 7, 2 + rnd(i, 5) * 5);
    }
    for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(110,100,86,0.05)"; g.fillRect(rnd(i, 6) * w, 0, 3 + rnd(i, 7) * 10, h); }
    g.fillStyle = "rgba(96,88,76,0.55)"; g.fillRect(0, 0, 4, h);
  });
  concrete.wrapS = concrete.wrapT = THREE.RepeatWrapping;
  // Both roof levels share one picture laid over the plan: white membrane, seams, and the stains the 2025 aerial shows
  const roofTex = canvas(1024, 720, (g, w, h) => {
    const X = (x) => (x - RX0) / (RX1 - RX0) * w, Z = (z) => (z - RZ0) / (RZ1 - RZ0) * h, k = w / (RX1 - RX0);
    g.fillStyle = "#e6e5df"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(120,118,108,0.16)";
    for (let z = RZ0; z < RZ1; z += 3.05) g.fillRect(0, Z(z), w, 1.5);
    for (let i = 0; i < 700; i++) { g.fillStyle = "rgba(125,118,100,0.05)"; g.beginPath(); g.ellipse(rnd(i, 11) * w, rnd(i, 12) * h, 4 + rnd(i, 13) * 22, 3 + rnd(i, 14) * 9, 0, 0, 7); g.fill(); }
    // stains: center x, z, half width, half depth
    const STAINS = [[-25.0, -19.3, 2.2, 0.5], [-18.0, -18.7, 2.6, 1.1], [13.0, -17.8, 1.4, 0.8], [18.5, -18.6, 2.0, 0.9], [22.5, -19.0, 1.4, 0.6],
      [-27.8, -13.3, 0.6, 1.2], [-29.0, -2.4, 0.4, 1.1], [-19.0, 14.6, 1.3, 0.8], [18.8, 14.6, 2.3, 0.8], [18.5, 18.3, 1.8, 0.6], [8.3, 18.2, 0.6, 0.6],
      [-7.2, 15.8, 0.8, 0.9], [-5.8, -5.8, 0.6, 0.4], [17.8, 9.6, 2.4, 0.7]];
    STAINS.forEach(([x, z, a, b], i) => {
      for (let j = 0; j < 26; j++) {
        g.fillStyle = "rgba(112,100,76,0.10)"; g.beginPath();
        g.ellipse(X(x + (rnd(i, j, 1) - 0.5) * a * 1.3), Z(z + (rnd(i, j, 2) - 0.5) * b * 1.3), a * k * (0.25 + rnd(i, j, 3) * 0.5), b * k * (0.25 + rnd(i, j, 4) * 0.5), 0, 0, 7); g.fill();
      }
    });
    // the drains along the edges
    g.fillStyle = "rgba(60,58,52,0.8)";
    for (let i = 0; i < 9; i++) for (const z of [-19.6, 19.8]) { g.beginPath(); g.arc(X(-28.6 + i * 7.15), Z(z), 2.6, 0, 7); g.fill(); }
  });

  // ---- materials, all matte ----
  const std = (color, more = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...more });
  const M = {
    band: std("#ffffff", { map: concrete }), roof: std("#ffffff", { map: roofTex }), pier: std("#aca290"), base: std("#7d7567"), trim: std("#676055"),
    curb: std("#64564b"), frame: std("#3b3731", { roughness: 0.8 }), glassA: std("#39403f", { roughness: 0.55 }), glassB: std("#4d5650", { roughness: 0.55 }),
    glassC: std("#8f8258", { roughness: 0.6 }), shade: std("#76867d", { roughness: 0.6 }), coping: std("#83837f", { roughness: 0.75 }), wall: std("#d9d6cc"),
    seam: std("#a7a398"), metal: std("#a3aaac", { roughness: 0.65, metalness: 0.15 }), dark: std("#2b2c2c"), door: std("#757a7e", { roughness: 0.75 }),
    louver: std("#b8b1a4"), tan: std("#b9a488"), canopy: std("#6f9a8c", { roughness: 0.55 }), white: std("#eeeeea"),
  };

  // ---- one bag of triangles per material ----
  const bags = new Map();
  // a flat piece, corners counterclockwise from outside; a triangle if d is null
  const quad = (mat, a, b, c, d, uv = [[0, 0], [1, 0], [1, 1], [0, 1]]) => {
    if (!bags.has(mat)) bags.set(mat, { p: [], n: [], t: [] });
    const g = bags.get(mat), u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1;
    for (const i of d ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]) { g.p.push(...[a, b, c, d][i]); g.n.push(n[0] / l, n[1] / l, n[2] / l); g.t.push(...uv[i]); }
  };
  const roofUV = (x, z) => [(x - RX0) / (RX1 - RX0), 1 - (z - RZ0) / (RZ1 - RZ0)];
  // a level rectangle facing up, with the roof picture
  const deck = (x0, x1, z0, z1, y) => quad("roof", [x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], [roofUV(x0, z1), roofUV(x1, z1), roofUV(x1, z0), roofUV(x0, z0)]);
  // a box square to the axes; bottom left out unless asked for
  const box = (mat, x0, x1, y0, y1, z0, z1, bottom = false) => {
    quad(mat, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); quad(mat, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
    quad(mat, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); quad(mat, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
    quad(mat, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
    if (bottom) quad(mat, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
  };
  // an upright cylinder, or a cone if r1 differs
  const tube = (mat, x, z, r0, r1, y0, y1, seg = 14) => {
    for (let i = 0; i < seg; i++) {
      const [c0, s0, c1, s1] = [i, i + 1].flatMap((j) => { const a = -j / seg * 2 * Math.PI; return [Math.cos(a), Math.sin(a)]; });
      quad(mat, [x + c0 * r0, y0, z + s0 * r0], [x + c1 * r0, y0, z + s1 * r0], [x + c1 * r1, y1, z + s1 * r1], [x + c0 * r1, y1, z + s0 * r1]);
      quad(mat, [x, y1, z], [x + c0 * r1, y1, z + s0 * r1], [x + c1 * r1, y1, z + s1 * r1], null);
    }
  };
  // a point on a wall: u meters along it, inset meters behind its outer line, y up
  const at = (w, u, inset, y) => [w.a[0] + w.d[0] * u - w.n[0] * inset, y, w.a[1] + w.d[1] * u - w.n[1] * inset];
  // a flat piece of a wall, and a block standing out of it (front, sides, top, underside)
  const face = (mat, w, u0, u1, y0, y1, inset, uv) => quad(mat, at(w, u0, inset, y0), at(w, u1, inset, y0), at(w, u1, inset, y1), at(w, u0, inset, y1), uv);
  const block = (mat, w, u0, u1, y0, y1, front, back, { left = true, right = true, top = false, under = false } = {}) => {
    face(mat, w, u0, u1, y0, y1, front);
    if (left) quad(mat, at(w, u0, back, y0), at(w, u0, front, y0), at(w, u0, front, y1), at(w, u0, back, y1));
    if (right) quad(mat, at(w, u1, front, y0), at(w, u1, back, y0), at(w, u1, back, y1), at(w, u1, front, y1));
    if (top) quad(mat, at(w, u0, front, y1), at(w, u1, front, y1), at(w, u1, back, y1), at(w, u0, back, y1));
    if (under) quad(mat, at(w, u0, back, y0), at(w, u1, back, y0), at(w, u1, front, y0), at(w, u0, front, y0));
  };
  // Sweep a profile of [inset, y] round all four walls with mitered corners. The corners are near enough to square that the
  // same inset along the next wall gives the miter.
  const sweep = (mat, profile) => WALLS.forEach((w) => profile.slice(1).forEach(([i1, y1], k) => {
    const [i0, y0] = profile[k], s = 2 * w.bays / w.L, v = (y, i) => (y - i) / 2.4;
    quad(mat, at(w, i0, i0, y0), at(w, w.L - i0, i0, y0), at(w, w.L - i1, i1, y1), at(w, i1, i1, y1),
      [[i0 * s, v(y0, i0)], [(w.L - i0) * s, v(y0, i0)], [(w.L - i1) * s, v(y1, i1)], [i1 * s, v(y1, i1)]]);
  }));

  // ---- the bands: underside, outer face, sloped sill back to the glass ----
  BANDS.slice(0, -1).forEach(([b, t]) => sweep("band", [[GLASS_IN + 0.1, b], [0, b], [0, t], [0.5, t + SILL], [GLASS_IN + 0.1, t + SILL]]));
  sweep("band", [[GLASS_IN + 0.1, BANDS[9][0]], [0, BANDS[9][0]], [0, PARAPET]]);
  sweep("coping", [[0, PARAPET], [-0.05, PARAPET + 0.02], [-0.05, PARAPET + 0.16], [0.75, PARAPET + 0.16], [0.75, ROOF]]);

  // ---- piers, ribbon windows and the blank floor ----
  const pierAt = (w, k) => 0.58 + k * (w.L - 1.16) / w.bays;       // the pier's center
  WALLS.forEach((w) => {
    for (let k = 0; k <= w.bays; k++) {
      const c = pierAt(w, k), first = k === 0, last = k === w.bays;
      // corner piers start at the neighbor's face, so the two fronts meet in a clean edge
      block("pier", w, first ? PIER_IN : c - PIER_W / 2, last ? w.L - PIER_IN : c + PIER_W / 2, BANDS[0][1], BANDS[9][0], PIER_IN, GLASS_IN, { left: !first, right: !last });
    }
    for (let f = 0; f < BANDS.length - 1; f++) {
      const y0 = BANDS[f][1] + SILL, y1 = BANDS[f + 1][0];
      for (let k = 0; k < w.bays; k++) {
        const u0 = pierAt(w, k) + PIER_W / 2, u1 = pierAt(w, k + 1) - PIER_W / 2, n = 10, s = (u1 - u0) / n;
        if (f === BLANK) { face("band", w, u0, u1, y0 - 0.12, y1, 0.3, [[0.02, 0], [1.96, 0], [1.96, 0.5], [0.02, 0.5]]); continue; }
        // Panes in runs of the same look: mostly dark, some paler with shades, and now and then a lit room
        for (let i = 0; i < n; i++) {
          const room = rnd(w.id * 10 + k, f, i > 4 ? 2 : 1), mat = room > 0.9 ? "glassC" : room > 0.55 ? "glassB" : "glassA";
          face(rnd(i, k * 7 + f, w.id) > 0.93 ? "glassB" : mat, w, u0 + i * s, u0 + (i + 1) * s, y0, y1, GLASS_IN);
        }
        for (let i = 0; i <= n; i++) { const u = Math.min(u1 - 0.035, Math.max(u0 + 0.035, u0 + i * s)); block("frame", w, u - 0.035, u + 0.035, y0, y1, GLASS_IN - 0.11, GLASS_IN); }
        block("frame", w, u0, u1, y0, y0 + 0.08, GLASS_IN - 0.05, GLASS_IN, { left: false, right: false, top: true });
        block("frame", w, u0, u1, y1 - 0.09, y1, GLASS_IN - 0.05, GLASS_IN, { left: false, right: false });
      }
    }
  });

  // ---- the two-story base ----
  const TOP = BANDS[0][0], B_IN = 0.16, B_GLASS = 0.62;
  WALLS.forEach((w) => {
    const street = w.id < 2;                      // Lake St and Wabash Ave; the other two walls are plain (assumed)
    for (let k = 0; k <= w.bays; k++) {
      const c = pierAt(w, k), first = k === 0, last = k === w.bays, h = 0.6;
      const u0 = first ? B_IN : c - h, u1 = last ? w.L - B_IN : c + h;
      block(street ? "base" : "pier", w, u0, u1, 0, TOP, B_IN, B_GLASS, { left: !first, right: !last });
      if (street) face("trim", w, (u0 + u1) / 2 - 0.02, (u0 + u1) / 2 + 0.02, 0.05, TOP, B_IN - 0.05);       // the panel joint
    }
    for (let k = 0; k < w.bays; k++) {
      const u0 = pierAt(w, k) + 0.6, u1 = pierAt(w, k + 1) - 0.6, s = (u1 - u0) / 4;
      if (!street) {
        // the alley: two dock doors and a service door in blank panels; the State St side stands against the station building
        face("wall", w, u0, u1, 0, TOP, 0.4);
        for (let i = 1; i < 3; i++) face("seam", w, u0 + (u1 - u0) * i / 3 - 0.02, u0 + (u1 - u0) * i / 3 + 0.02, 0.02, TOP, 0.34);
        if (w.id === 2 && (k === 2 || k === 3)) { block("frame", w, u0 + 1.2, u1 - 1.2, 0, 4.3, 0.22, 0.4, { top: true }); face("door", w, u0 + 1.4, u1 - 1.4, 0.05, 4.1, 0.16); }
        if (w.id === 2 && k === 5) { block("frame", w, u0 + 2.6, u0 + 3.8, 0, 2.3, 0.28, 0.4, { top: true }); face("door", w, u0 + 2.7, u0 + 3.7, 0.05, 2.2, 0.22); }
        continue;
      }
      const door = w.id === 0 && k === 3;         // the entrance, in the middle bay on Lake St
      if (!door) block("curb", w, u0, u1, 0, 0.56, 0.3, B_GLASS, { left: false, right: false, top: true });
      const sill = door ? 0.05 : 0.56;
      for (let i = 0; i < 4; i++) {
        const a = u0 + i * s, b = a + s, lit = rnd(k, i, 31 + w.id);
        face(door ? "glassA" : "shade", w, a, b, sill, 2.35, B_GLASS); face(door || lit > 0.75 ? "glassB" : "shade", w, a, b, 2.35, 3.2, B_GLASS);
        face(lit > 0.5 ? "glassA" : "glassB", w, a, b, 4.4, TOP, B_GLASS);
        block("trim", w, a + 0.06, b - 0.06, 3.36, 4.24, 0.36, 0.46);                                         // the spandrel's panels
      }
      block("base", w, u0, u1, 3.2, 4.4, 0.42, B_GLASS, { left: false, right: false, top: true, under: true });
      for (let i = 0; i <= 4; i++) {
        const u = Math.min(u1 - 0.05, Math.max(u0 + 0.05, u0 + i * s));
        block("trim", w, u - 0.05, u + 0.05, sill, 3.2, 0.48, B_GLASS); block("trim", w, u - 0.05, u + 0.05, 4.4, TOP, 0.48, B_GLASS);
      }
      block("trim", w, u0, u1, 2.29, 2.41, 0.55, B_GLASS, { left: false, right: false, top: true, under: true });
      block("trim", w, u0, u1, sill, sill + 0.1, 0.55, B_GLASS, { left: false, right: false, top: true });
      block("trim", w, u0, u1, TOP - 0.14, TOP, 0.55, B_GLASS, { left: false, right: false });
      if (door) for (let i = 0; i < 4; i++) {     // four pairs of doors: a middle stile and two pulls each
        const m = u0 + (i + 0.5) * s;
        block("frame", w, m - 0.05, m + 0.05, 0.15, 2.29, 0.5, B_GLASS);
        for (const o of [-0.14, 0.14]) block("metal", w, m + o - 0.02, m + o + 0.02, 0.8, 1.5, 0.5, B_GLASS);
      }
    }
  });
  if (entranceCanopy) {                           // six panes on a steel frame, 15.3 x 3.5 m (the 2025 orthophoto); height from the LiDAR
    const x0 = -7.0, x1 = 8.3, z0 = 21.3, z1 = 24.8, y = 4.3;
    box("canopy", x0 + 0.1, x1 - 0.1, y + 0.06, y + 0.14, z0, z1 - 0.1, true);
    box("metal", x0, x1, y - 0.1, y + 0.2, z1 - 0.12, z1, true);
    for (let i = 0; i <= 6; i++) { const x = x0 + 0.05 + i * (x1 - x0 - 0.1) / 6; box("metal", x - 0.05, x + 0.05, y - 0.05, y + 0.2, z0, z1 - 0.12, true); }
  }

  // ---- the main roof, round the penthouse; it runs a little way under the parapet's inner face ----
  const e = 0.72;
  const ring = [[NW[0] + e, NW[1] + e], [NE[0] - e, NE[1] + e], [SE[0] - e, SE[1] - e], [SW[0] + e, SW[1] - e]], pent = [[PH.x0, PH.z0], [PH.x1, PH.z0], [PH.x1, PH.z1], [PH.x0, PH.z1]];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, pts = [pent[i], pent[j], ring[j], ring[i]];
    quad("roof", ...pts.map(([x, z]) => [x, ROOF, z]), pts.map(([x, z]) => roofUV(x, z)));
  }

  // ---- the penthouse ----
  const P = [[PH.x0, PH.z1], [PH.x1, PH.z1], [PH.x1, PH.z0], [PH.x0, PH.z0]].map((a, i, all) => {
    const b = all[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    return { a, d, n: [-d[1], d[0]], L };
  });
  P.forEach((w, i) => {
    face("wall", w, 0, w.L, ROOF, PENT_TOP, 0);
    const n = Math.round(w.L / 2.9);
    for (let k = 1; k < n; k++) face("seam", w, k * w.L / n - 0.025, k * w.L / n + 0.025, ROOF + 0.3, PENT_TOP, -0.05);
    block("coping", w, 0, w.L, ROOF, ROOF + 0.25, -0.1, 0, { left: false, right: false, top: true });              // base flashing
    block("coping", w, -0.1, w.L + 0.1, PENT_TOP, PENT_TOP + 0.12, -0.1, 0.3, { left: false, right: false, under: true });
    quad("coping", at(w, -0.1, -0.1, PENT_TOP + 0.12), at(w, w.L + 0.1, -0.1, PENT_TOP + 0.12), at(w, w.L - 0.3, 0.3, PENT_TOP + 0.12), at(w, 0.3, 0.3, PENT_TOP + 0.12));
    quad("wall", at(w, w.L - 0.3, 0.3, PENT), at(w, 0.3, 0.3, PENT), at(w, 0.3, 0.3, PENT_TOP + 0.12), at(w, w.L - 0.3, 0.3, PENT_TOP + 0.12));   // the parapet's back
    if (i === 1) {                                // the Wabash side: the roll-up door and its hood, round vents, the weathered louver
      block("frame", w, 0.9, 4.0, ROOF + 0.25, ROOF + 4.1, -0.12, 0, { top: true }); face("door", w, 1.05, 3.85, ROOF + 0.27, ROOF + 3.95, -0.18);
      block("coping", w, 0.8, 4.1, ROOF + 4.1, ROOF + 4.6, -0.5, 0, { top: true, under: true });
      for (const u of [6.6, 8.0, 10.2, 11.6]) block("dark", w, u - 0.2, u + 0.2, ROOF + 3.6, ROOF + 4.0, -0.3, 0, { top: true, under: true });
      block("louver", w, 17.3, w.L - 0.5, ROOF + 0.3, PENT_TOP - 0.4, -0.1, 0, { top: true });
      for (let y = ROOF + 0.9; y < PENT_TOP - 0.6; y += 0.6) face("tan", w, 17.5, w.L - 0.7, y, y + 0.12, -0.15);
    }
    if (i === 0) {                                // the Lake side: a small louver, and the cooling tower's stained screen at the west end
      block("coping", w, 24.0, 25.3, ROOF + 3.4, ROOF + 5.0, -0.12, 0, { top: true, under: true });
      block("louver", w, 0.5, 7.4, ROOF + 0.3, PENT_TOP - 0.4, -0.1, 0, { top: true });
      for (let y = ROOF + 0.9; y < PENT_TOP - 0.6; y += 0.6) face("tan", w, 0.7, 7.2, y, y + 0.12, -0.15);
    }
  });
  // its roof, in four pieces round the cooling tower's well, then the well's walls and floor
  const q = 0.25;
  deck(PH.x0 + q, PH.x1 - q, PH.z0 + q, WELL.z0, PENT); deck(PH.x0 + q, PH.x1 - q, WELL.z1, PH.z1 - q, PENT);
  deck(PH.x0 + q, WELL.x0, WELL.z0, WELL.z1, PENT); deck(WELL.x1, PH.x1 - q, WELL.z0, WELL.z1, PENT);
  const wy = PENT - 4.5;
  quad("dark", [WELL.x0, wy, WELL.z1], [WELL.x1, wy, WELL.z1], [WELL.x1, wy, WELL.z0], [WELL.x0, wy, WELL.z0]);
  quad("door", [WELL.x0, wy, WELL.z0], [WELL.x1, wy, WELL.z0], [WELL.x1, PENT, WELL.z0], [WELL.x0, PENT, WELL.z0]);
  quad("door", [WELL.x1, wy, WELL.z1], [WELL.x0, wy, WELL.z1], [WELL.x0, PENT, WELL.z1], [WELL.x1, PENT, WELL.z1]);
  quad("door", [WELL.x0, wy, WELL.z1], [WELL.x0, wy, WELL.z0], [WELL.x0, PENT, WELL.z0], [WELL.x0, PENT, WELL.z1]);
  quad("door", [WELL.x1, wy, WELL.z0], [WELL.x1, wy, WELL.z1], [WELL.x1, PENT, WELL.z1], [WELL.x1, PENT, WELL.z0]);
  // the tower: two cells, each with a round fan stack, six blades and a hub; tops about 0.9 m below the roof (LiDAR)
  for (const z of [6.75, 10.35]) {
    const x = -19.0, y = PENT - 0.9;
    box("metal", x - 1.8, x + 1.8, wy, y, z - 1.72, z + 1.72);
    tube("dark", x, z, 1.47, 1.47, y, y + 0.1, 24);
    for (let i = 0; i < 24; i++) {                // the fan's ring
      const r = (R, j) => [x + Math.cos(j / 12 * Math.PI) * R, z - Math.sin(j / 12 * Math.PI) * R], p = r(1.62, i), p1 = r(1.62, i + 1), o = r(1.48, i), o1 = r(1.48, i + 1);
      quad("metal", [p[0], y, p[1]], [p1[0], y, p1[1]], [p1[0], y + 0.34, p1[1]], [p[0], y + 0.34, p[1]]);
      quad("metal", [p[0], y + 0.34, p[1]], [p1[0], y + 0.34, p1[1]], [o1[0], y + 0.34, o1[1]], [o[0], y + 0.34, o[1]]);
      quad("metal", [o1[0], y + 0.1, o1[1]], [o[0], y + 0.1, o[1]], [o[0], y + 0.34, o[1]], [o1[0], y + 0.34, o1[1]]);
    }
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * 2 * Math.PI + 0.3, c = Math.cos(a), s = Math.sin(a), pt = (r, o, h) => [x + c * r - s * o, y + h, z + s * r + c * o];
      quad("white", pt(0.2, 0.14, 0.18), pt(1.4, 0.14, 0.18), pt(1.4, -0.14, 0.24), pt(0.2, -0.14, 0.24));
    }
    tube("metal", x, z, 0.26, 0.2, y + 0.1, y + 0.36, 10);
    box("metal", -17.2, -15.2, y - 0.5, y - 0.3, z - 0.1, z + 0.1, true);        // the pipe across to the well's wall
  }

  // ---- what stands on the penthouse roof (places from the 2025 orthophoto) ----
  // the curved exhaust duct: a run on feet, an elbow down into the roof, and its fan and stack (1.8 m, LiDAR)
  box("metal", 16.9, 17.7, PENT + 0.45, PENT + 1.1, 2.2, 6.2, true); box("metal", 16.8, 17.8, PENT, PENT + 1.18, 6.2, 7.0); box("metal", 16.6, 18.1, PENT, PENT + 1.0, 0.7, 2.2);
  tube("metal", 17.35, 1.45, 0.42, 0.42, PENT + 1.0, PENT + 2.0);
  for (const z of [3.4, 5.0]) box("coping", 16.95, 17.65, PENT, PENT + 0.45, z - 0.06, z + 0.06);
  for (const z of [0.85, 1.9, 5.2, 6.7]) { tube("metal", 22.2, z, 0.13, 0.13, PENT, PENT + 1.3, 10); tube("coping", 22.2, z, 0.2, 0.2, PENT + 1.3, PENT + 1.5, 10); }
  box("louver", -5.1, -1.4, PENT, PENT + 0.75, 4.9, 6.5); box("coping", -5.2, -1.3, PENT + 0.75, PENT + 0.85, 4.8, 6.6, true);        // the hatch
  box("white", -20.2, -18.7, PENT, PENT + 1.1, -1.9, -0.5); tube("white", -18.1, -1.2, 0.42, 0.42, PENT, PENT + 1.4);                 // the fan and its gooseneck
  box("metal", -15.0, -13.6, PENT, PENT + 0.7, -0.7, 0.1); tube("tan", -14.9, 0.7, 0.3, 0.3, PENT, PENT + 0.6);
  for (const [x, z] of [[-12.8, 7.7], [1.9, 8.9], [-0.5, -4.3], [-11.6, -0.3], [12.3, 1.2]]) { tube("metal", x, z, 0.22, 0.22, PENT, PENT + 0.55, 10); tube("coping", x, z, 0.36, 0.2, PENT + 0.55, PENT + 0.75, 10); }
  // the empty frame the big dish stood on in 2011
  for (const o of [0, 1.7]) { box("coping", 9.6, 11.6, PENT, PENT + 0.16, 5.6 + o, 5.75 + o); box("metal", 9.8 + o, 9.95 + o, PENT + 0.05, PENT + 0.24, 5.4, 7.7); }
  // the small dish: a mast and a shallow bowl tipped to the south
  tube("metal", 17.3, -9.2, 0.07, 0.07, PENT, PENT + 1.0, 8); box("coping", 16.7, 17.9, PENT, PENT + 0.12, -9.8, -8.6);
  const dish = (r, k) => { const a = k / 16 * 2 * Math.PI, u = Math.cos(a) * r, v = Math.sin(a) * r, dep = 0.45 * r * r; return [17.3 + u, PENT + 1.1 + v * 0.8 + dep * 0.6, -9.05 + dep * 0.8 - v * 0.6]; };
  const back = (p) => p && [p[0], p[1] - 0.05, p[2] - 0.07];
  for (let k = 0; k < 16; k++) {
    const c = dish(0, 0), a = dish(0.35, k), a1 = dish(0.35, k + 1), b = dish(0.65, k), b1 = dish(0.65, k + 1);
    quad("white", c, a, a1, null); quad("white", a, b, b1, a1); quad("coping", back(c), back(a1), back(a), null); quad("coping", back(a1), back(b1), back(b), back(a));
  }

  // ---- what stands on the main roof ----
  for (const [x, z, a, d, h, mat] of [[8.6, 14.3, 1.5, 1.2, 1.2, "white"], [15.4, 14.2, 1.3, 1.0, 1.0, "metal"], [-23.3, 18.7, 1.3, 1.0, 0.9, "metal"], [27.3, 16.2, 0.9, 0.9, 0.8, "metal"],
    [-26.6, 7.3, 1.2, 2.3, 1.1, "tan"], [27.1, 9.0, 1.4, 1.0, 0.7, "metal"]]) {
    box("coping", x - a / 2 - 0.12, x + a / 2 + 0.12, ROOF, ROOF + 0.14, z - d / 2 - 0.12, z + d / 2 + 0.12); box(mat, x - a / 2, x + a / 2, ROOF + 0.14, ROOF + h, z - d / 2, z + d / 2);
  }
  box("tan", -29.0, -28.2, ROOF + 0.2, ROOF + 0.75, 4.9, 9.6, true); for (const z of [5.3, 9.0]) box("coping", -28.9, -28.3, ROOF, ROOF + 0.2, z, z + 0.2);
  for (const [x, z] of [[-28.3, 11.8], [-28.2, 13.4], [-26.6, 11.6], [-26.7, 12.9], [-26.9, 14.0], [-11.6, 14.8], [-11.9, 16.8], [26.9, 13.4], [4.7, 19.3]]) tube("metal", x, z, 0.2, 0.2, ROOF, ROOF + 0.5, 10);
  for (let i = 0; i < 6; i++) box("coping", -9.8 + i * 1.32, -9.65 + i * 1.32, ROOF, ROOF + 0.18, 14.0, 18.6);         // low rails south of the penthouse
  // a davit leaning over the alley side
  box("coping", 15.2, 16.4, ROOF, ROOF + 0.12, -17.7, -16.5); box("metal", 15.7, 15.95, ROOF + 0.12, ROOF + 1.6, -17.2, -16.95); box("metal", 15.65, 16.0, ROOF + 1.6, ROOF + 1.78, -19.6, -16.9, true);

  // ---- one mesh per material ----
  const group = new THREE.Group(); group.name = "harold-washington-college";
  const inner = new THREE.Group(); let triangles = 0;
  for (const [mat, g] of bags) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.t, 2));
    const mesh = new THREE.Mesh(geo, M[mat]); mesh.name = "hwc-" + mat; mesh.castShadow = mesh.receiveShadow = true; inner.add(mesh); triangles += g.p.length / 9;
  }
  const [ox, oz] = shift(origin);
  inner.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials: bags.size };
  return group;
}
