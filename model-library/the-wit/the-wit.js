// theWit, the hotel at 201 N State St, at the north-east corner of State and Lake in the Loop, Chicago: 26 floors, opened in
// 2009, by Koo and Associates (Jackie Koo; now KOO LLC) for ECD Company. For Chicago Cityscape's Development Map, beside
// state-lake-station, chicago-theatre and harold-washington-college; not in a film. 12,100 triangles,
// 27 materials.
//
// What it draws:
//   - The two halves the architect made: the white concrete frame with ribbon windows to the north, the folded glass tower at
//     the corner, and the recessed glass slot between them.
//   - The yellow-green "lightning bolt": a glass fold that climbs State St from the entrance, turning at the 11th floor and
//     again at the 20th. North of it the glass stands 0.7 m further out.
//   - The Lake St side (glass, green-gray panels, white pier, corner windows), the east side (white panels, one column of stair
//     windows, one big field of room windows) and the plain alley side.
//   - The roof as in 2025: the glazed roof over the terrace, the folded metal roof over the bar, the open concrete frame with
//     its small terrace and glass balcony, and the mechanical yard behind its parapet.
//
// Where the numbers come from (sources: the-wit.md):
//   - Measured: the outline, OpenStreetMap way 144846553; every roof height, Cook County's 2022 LiDAR (+-0.3 m, moved 1.2 m
//     west and 1 m north to fit the outline); what stands on the roofs, the 2025 orthophoto (+-0.5 m).
//   - Scaled from photos: floor heights (20 room floors of 2.86 m from 27.4 m to the terrace at 84.7 m, which is also the
//     published top floor), the bolt's corners (+-0.5 m), the walls' divisions, the east side's windows.
//   - Assumed: the alley side, the foot of the north half, the depth of the folds, the terrace's furniture.
//
//   import { buildTheWit } from "./the-wit.js";
//   scene.add(buildTheWit({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]; the building's center by default). Options:
//   entranceCanopy (default true): the yellow-green glass canopy over the State St entrance. Its outer edge is drawn 1.5 m short
//   of the real one, to stay clear of the new State/Lake station's stair (state-lake-station).
// It needs a browser (or another DOM with <canvas>): its textures are painted on canvases.
// Replaces one basemap building: OpenStreetMap way 144846553. The canopy's way, 1177936133, is already replaced by
// state-lake-station; without that model on the map, add it to "replaces" too.
export const THE_WIT_CENTRE = [-87.627623, 41.886064];
// west, south, east, north: the outline, the canopy, and the balcony on the east side
export const THE_WIT_BBOX = [-87.627786, 41.885868, -87.627469, 41.886253];

// ---- the plan, in meters from the center ----
const NW = [-10.18, -20.45], SW = [-9.27, 21.43], SE = [10.32, 20.97], NE = [10.1, -20.76];
// OpenStreetMap way 144846553, as drawn there
const OSM_WAY = [[-10.18, -20.45], [2.65, -20.63], [10.1, -20.76], [10.27, 9.73], [10.29, 16.86], [10.31, 19.83], [10.31, 19.93],
  [10.32, 20.24], [10.32, 20.97], [4.04, 21.11], [-9.27, 21.43], [-9.38, 16.41], [-9.46, 12.72], [-9.54, 9.03], [-10.09, -16.89]];
// The four walls, each left to right as seen from outside: State St, Lake St, the east side, the alley
const [WEST, SOUTH, EAST, NORTH] = [[NW, SW], [SW, SE], [SE, NE], [NE, NW]].map(([a, b]) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
  return { a, d, n: [-d[1], d[0]], L };
});

// ---- heights above the street (m) ----
const ROOMS = 27.4, FLOOR = 2.865, N = 20, TERRACE = ROOMS + N * FLOOR;       // the room floors; the terrace is at 84.7
const lev = (k) => ROOMS + k * FLOOR;
const TOP = 94.2, YARD = 91.35, SLOT_ROOF = 88.3, SIDE_ROOF = 88.5;           // the parapet and concrete frame, the decks
// State St from the north: the white frame, the slot, the glass tower
const FRAME = 22.9, U0 = 26.7, OUT = 0.7, SLOT_IN = 0.9;
// the glass tower's top edge: north corner, south-west corner, south-east corner, north-east corner
const HN = 89.3, HSW = 92.7, HSE = 90.6, HNE = 89.5, GW = 9.2;
const topW = (u) => HN + (HSW - HN) * (u - U0) / (WEST.L - U0);
// Lake St from the west: glass, green-gray panels, pier, corner windows
const GREEN1 = 12.3, PIER1 = 15.8;
// the wide bands of the tall floors at the foot: [bottom, top]
const BASE_BANDS = [[4.5, 4.9], [11.1, 12.0], [17.5, 18.0], [23.0, 23.95]];
const BASE_RAILS = [1.0, 7.9, 9.9, 13.2, 15.4, 19.3, 21.5, 24.7, 26.4];
// The bolt's corners: height, distance along State St of its middle, width
const BOLT = [[0, 29.8, 1.5], [41.7, 38.55, 0.5], [67.5, 32.6, 1.0], [91.9, 38.5, 0.5]];
const boltAt = (y) => {
  let i = 0; while (i < 2 && y > BOLT[i + 1][0]) i++;
  const [y0, u0, w0] = BOLT[i], [y1, u1, w1] = BOLT[i + 1], t = (y - y0) / (y1 - y0), u = u0 + (u1 - u0) * t, w = w0 + (w1 - w0) * t;
  return [u - w / 2, u + w / 2];
};

// repeatable variation, 0 to 1, from whole numbers
const rnd = (a, b = 0, c = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7 + 2.9) * 43758.5453; return s - Math.floor(s); };

// This model's center in local meters from another origin
const shift = ([lon0, lat0]) => {
  const [lon, lat] = THE_WIT_CENTRE;
  return [(lon - lon0) * 111320 * Math.cos(lat0 * Math.PI / 180), (lat0 - lat) * 111070];
};

// The basemap building this model replaces: flat closed rings [x, z, x, z, ...] of local meters round origin
export function theWitBuildingFootprints(origin = THE_WIT_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[...OSM_WAY, OSM_WAY[0]].flatMap(([x, z]) => [x + ox, z + oz])];
}

// The site: the outline, one ring of [x, z] local meters round origin
export function theWitSite(origin = THE_WIT_CENTRE) {
  const [ox, oz] = shift(origin);
  return OSM_WAY.map(([x, z]) => [x + ox, z + oz]);
}

export function buildTheWit({ THREE, origin = THE_WIT_CENTRE, entranceCanopy = true } = {}) {
  // ---- textures ----
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
  };
  /*
   * Room glass: 8 panes across by 4 floors, repeated. Most panes show pale curtains behind blue-green glass, a few are open and
   * dark; the lower light of each pane is a little deeper in color.
   */
  const rooms = canvas(1024, 1024, (g, w, h) => {
    const pw = w / 8, ph = h / 4;
    for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) {
      const x = i * pw, y = k * ph, open = rnd(i, k) < 0.13, s = rnd(i, k, 3);
      g.fillStyle = open ? "#3f5654" : ["#8fb0a4", "#86a89d", "#98b7ab", "#7f9f96"][Math.floor(s * 4)]; g.fillRect(x, y, pw, ph);
      if (!open) for (let j = 0; j < 13; j++) { g.fillStyle = j % 2 ? "rgba(214,228,216,0.20)" : "rgba(52,84,80,0.13)"; g.fillRect(x + j * pw / 13, y, pw / 13 * (0.5 + rnd(i, j, k)), ph); }
      if (open && rnd(i, k, 5) > 0.4) { g.fillStyle = "#93ada1"; g.fillRect(x, y, pw * 0.3, ph); }
      g.fillStyle = "rgba(40,86,84,0.20)"; g.fillRect(x, y + ph * 0.68, pw, ph * 0.32);
      g.fillStyle = "rgba(40,66,66,0.25)"; g.fillRect(x, y, pw, ph * 0.1);
    }
  });
  // The taller panes of the foot and the bar: clear blue-green glass with faint tall reflections
  const clear = canvas(512, 512, (g, w, h) => {
    g.fillStyle = "#7299a0"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let k = 0; k < 4; k++) { g.fillStyle = ["rgba(150,186,186,0.30)", "rgba(34,60,68,0.28)", "rgba(110,150,160,0.25)", "rgba(60,92,92,0.2)"][Math.floor(rnd(i, k, 8) * 4)]; g.fillRect(i * w / 8, k * h / 4, w / 8, h / 4); }
    for (let i = 0; i < 16; i++) { g.fillStyle = "rgba(205,222,216,0.10)"; g.fillRect(rnd(i, 9) * w, 0, 4 + rnd(i, 10) * 16, h); }
  });
  // White wall panels, 6 m wide by one floor: a joint along the bottom edge, faint streaks and grime
  const panels = canvas(512, 256, (g, w, h) => {
    g.fillStyle = "#d9dcde"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) { g.fillStyle = i % 3 ? "rgba(120,128,134,0.035)" : "rgba(255,255,255,0.10)"; g.fillRect(rnd(i, 21) * w, 0, 3 + rnd(i, 22) * 26, h); }
    g.fillStyle = "rgba(96,104,110,0.50)"; g.fillRect(0, h - 7, w, 7);
  });
  // The glazed roof over the terrace: 12 bays by 2, each of narrow white and blue-gray strips
  const glazed = canvas(512, 1024, (g, w, h) => {
    g.fillStyle = "#a9c0c8"; g.fillRect(0, 0, w, h);
    for (let b = 0; b < 12; b++) for (let i = 0; i < 44; i++) { g.fillStyle = i % 2 ? "rgba(236,243,245,0.60)" : "rgba(120,150,162," + (0.10 + rnd(b, i, 31) * 0.18) + ")"; g.fillRect(i * w / 44, b * h / 12, w / 44, h / 12); }
  });
  // Gray standing-seam metal over the bar; seams run with v
  const seams = canvas(256, 256, (g, w, h) => {
    g.fillStyle = "#a9b0b6"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(255,255,255," + (0.05 + rnd(i, 41) * 0.08) + ")"; g.fillRect(i * w / 4, 0, w / 4, h); g.fillStyle = "#858d94"; g.fillRect(i * w / 4, 0, 4, h); }
  });
  // Pale roof decks with stains
  const gravel = canvas(512, 512, (g, w, h) => {
    g.fillStyle = "#cfcabd"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = i % 2 ? "rgba(112,106,92,0.06)" : "rgba(240,238,230,0.10)"; g.beginPath(); g.ellipse(rnd(i, 51) * w, rnd(i, 52) * h, 5 + rnd(i, 53) * 34, 4 + rnd(i, 54) * 18, 0, 0, 7); g.fill(); }
  });

  // ---- materials, all matte ----
  const std = (color, more = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0, ...more });
  const glassy = { roughness: 0.55 };
  const M = {
    rooms: std("#ffffff", { map: rooms, ...glassy }), clear: std("#ffffff", { map: clear, ...glassy }), bar: std("#97a3ac", { map: clear, ...glassy }),
    panel: std("#ffffff", { map: panels }), white: std("#dfe2e4"), strip: std("#dbe3e1", { roughness: 0.7 }), frame: std("#aebbbb", { roughness: 0.65, metalness: 0.1 }),
    silver: std("#d3d8da", { roughness: 0.6, metalness: 0.1 }), green: std("#bac8b8"), greenJoint: std("#93a494"), pane: std("#7fa59b", glassy), dark: std("#3a474a", { roughness: 0.6 }),
    boltA: std("#a5c81f", glassy), boltB: std("#dbe32c", glassy), boltC: std("#83aa1c", glassy), glazed: std("#ffffff", { map: glazed, roughness: 0.6 }),
    seams: std("#ffffff", { map: seams, roughness: 0.7 }), deck: std("#ffffff", { map: gravel }), rail: std("#9dbcb8", glassy), metal: std("#b4babc", { roughness: 0.65, metalness: 0.15 }),
    louver: std("#7e8b93"), black: std("#2a2d2e"), tan: std("#b5a48f"), wood: std("#a06a3c"), leaf: std("#4c7a3c"), spandrel: std("#9aa0a4"), paving: std("#8b8c8a"),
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
  // a box square to the axes; bottom left out unless asked for
  const box = (mat, x0, x1, y0, y1, z0, z1, bottom = false, top = mat) => {
    quad(mat, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); quad(mat, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]);
    quad(mat, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); quad(mat, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
    quad(top, [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]);
    if (bottom) quad(mat, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
  };
  // a level piece of deck facing up, any four corners [x, z] counterclockwise from above starting south-west
  const level = (mat, y, ...c) => quad(mat, ...c.map(([x, z]) => [x, y, z]), c.map(([x, z]) => [x / 10, -z / 10]));
  // an upright cylinder with a cap
  const tube = (mat, x, z, r, y0, y1, seg = 14, cap = mat) => {
    for (let i = 0; i < seg; i++) {
      const [c0, s0, c1, s1] = [i, i + 1].flatMap((j) => { const a = -j / seg * 2 * Math.PI; return [Math.cos(a) * r, Math.sin(a) * r]; });
      quad(mat, [x + c0, y0, z + s0], [x + c1, y0, z + s1], [x + c1, y1, z + s1], [x + c0, y1, z + s0]);
      quad(cap, [x, y1, z], [x + c0, y1, z + s0], [x + c1, y1, z + s1], null);
    }
  };
  // a square bar between two points
  const bar = (mat, p, q, r) => {
    const A = new THREE.Vector3(...p), B = new THREE.Vector3(...q), D = B.clone().sub(A).normalize();
    const s = new THREE.Vector3().crossVectors(D, Math.abs(D.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(r), t = new THREE.Vector3().crossVectors(s, D).normalize().multiplyScalar(r);
    const ring = (P) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => P.clone().addScaledVector(s, i).addScaledVector(t, j).toArray()), a = ring(A), b = ring(B);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(mat, a[j], a[i], b[i], b[j]); }
    quad(mat, b[3], b[2], b[1], b[0]); quad(mat, a[0], a[1], a[2], a[3]);
  };
  // a point on a wall: u meters along it, inset meters behind its outer line, y up
  const at = (w, u, inset, y) => [w.a[0] + w.d[0] * u - w.n[0] * inset, y, w.a[1] + w.d[1] * u - w.n[1] * inset];
  /*
   * How far a texture repeats on a wall: [meters across, meters up, the height where it starts, turns across]. The room glass and
   * the panels start at a floor line, so curtains and joints line up with the floors.
   */
  const MAPS = { rooms: [12.16, FLOOR * 4, ROOMS], clear: [12.16, 24, 0], bar: [12.16, 16, TERRACE], panel: [6, FLOOR, ROOMS] };
  const uvOf = (mat, u, y) => { const [su, sv, y0] = MAPS[mat] || [1, 1, 0]; return [u / su, (y - y0) / sv]; };
  // a flat piece of a wall with four free corners [u, y], and the usual rectangle
  const poly = (mat, w, inset, a, b, c, d, du = 0) => {
    /*
     * Room glass is cut at every floor, and each floor starts at another pane of the texture, so open curtains don't line up
     * from floor to floor.
     */
    if (mat === "rooms" && d && !du) {
      const mix = (p, q, y) => [p[0] + (q[0] - p[0]) * (y - p[1]) / (q[1] - p[1]), y], ys = [a[1]];
      for (let k = Math.ceil((a[1] - ROOMS) / FLOOR + 0.02); lev(k) < d[1] - 0.05; k++) ys.push(lev(k));
      ys.push(d[1]);
      for (let i = 0; i + 1 < ys.length; i++) poly(mat, w, inset, mix(a, d, ys[i]), mix(b, c, ys[i]), mix(b, c, ys[i + 1]), mix(a, d, ys[i + 1]), 1.52 * (1 + Math.floor(rnd(Math.round((ys[i] - ROOMS) / FLOOR * 2), w.L, 81) * 8)));
      return;
    }
    quad(mat, at(w, a[0], inset, a[1]), at(w, b[0], inset, b[1]), at(w, c[0], inset, c[1]), d && at(w, d[0], inset, d[1]), [a, b, c, d].map((p) => p && uvOf(mat, p[0] + du, p[1])));
  };
  const face = (mat, w, u0, u1, y0, y1, inset) => poly(mat, w, inset, [u0, y0], [u1, y0], [u1, y1], [u0, y1]);
  // a block standing out of a wall: front, ends, top and underside
  const block = (mat, w, u0, u1, y0, y1, front, back, { ends = true, caps = true } = {}) => {
    face(mat, w, u0, u1, y0, y1, front);
    if (ends) {
      quad(mat, at(w, u0, back, y0), at(w, u0, front, y0), at(w, u0, front, y1), at(w, u0, back, y1), [[0, y0], [0, y0], [0, y1], [0, y1]].map(([u, y]) => uvOf(mat, u, y)));
      quad(mat, at(w, u1, front, y0), at(w, u1, back, y0), at(w, u1, back, y1), at(w, u1, front, y1), [[0, y0], [0, y0], [0, y1], [0, y1]].map(([u, y]) => uvOf(mat, u, y)));
    }
    if (caps) { quad(mat, at(w, u0, front, y1), at(w, u1, front, y1), at(w, u1, back, y1), at(w, u0, back, y1)); quad(mat, at(w, u0, back, y0), at(w, u1, back, y0), at(w, u1, front, y0), at(w, u0, front, y0)); }
  };
  /*
   * A window opening cut in a panel wall: the pane set back, its four reveals, and mullions. The wall around it is drawn by wall()
   * below.
   */
  const opening = (w, u0, u1, y0, y1, mat, depth, panes, rail) => {
    face(mat, w, u0, u1, y0, y1, depth);
    quad("white", at(w, u0, 0, y0), at(w, u0, depth, y0), at(w, u0, depth, y1), at(w, u0, 0, y1)); quad("white", at(w, u1, depth, y0), at(w, u1, 0, y0), at(w, u1, 0, y1), at(w, u1, depth, y1));
    quad("white", at(w, u0, 0, y0), at(w, u1, 0, y0), at(w, u1, depth, y0), at(w, u0, depth, y0)); quad("white", at(w, u0, depth, y1), at(w, u1, depth, y1), at(w, u1, 0, y1), at(w, u0, 0, y1));
    for (let i = 1; i < panes; i++) { const u = u0 + (u1 - u0) * i / panes; block("frame", w, u - 0.04, u + 0.04, y0, y1, depth - 0.08, depth, { caps: false }); }
    if (rail) face("frame", w, u0, u1, y0 + rail, y0 + rail + 0.07, depth - 0.1);
  };
  /*
   * A panel wall from u0 to u1 and y0 to y1 with openings [u0, u1, y0, y1]: cut into rows at every opening's edges, and each row
   * into the stretches between its openings.
   */
  const wall = (mat, w, u0, u1, y0, y1, holes, inset = 0) => {
    const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 0; i + 1 < ys.length; i++) {
      const ym = (ys[i] + ys[i + 1]) / 2; let u = u0;
      for (const h of holes.filter((q) => q[2] < ym && q[3] > ym).sort((a, b) => a[0] - b[0])) { if (h[0] > u + 0.001) face(mat, w, u, h[0], ys[i], ys[i + 1], inset); u = h[1]; }
      if (u < u1 - 0.001) face(mat, w, u, u1, ys[i], ys[i + 1], inset);
    }
  };

  // ==== State St, north half: the white frame, three bays of ribbon windows ====
  const holesW = [], bay = (i) => [0.75 + i * 7.3, 7.35 + i * 7.3];
  for (let i = 0; i < 3; i++) for (let k = 0; k < N; k++) holesW.push([...bay(i), lev(k) + 0.62, lev(k) + 2.4, "rooms", 0.4, 5, 0.5]);
  // the taller fifth floor (the south bay only half glazed), then blank panels down to the restaurants' own glass at the north end
  holesW.push([...bay(0), 24.1, 26.7, "rooms", 0.4, 5, 0.6], [...bay(1), 24.1, 26.7, "rooms", 0.4, 5, 0.6], [15.35, 18.6, 24.1, 26.7, "rooms", 0.4, 2, 0.6]);
  holesW.push([...bay(0), 12.6, 21.2, "clear", 0.5, 5, 4.2], [0.75, 14.65, 5.4, 10.6, "clear", 0.5, 9, 3.6], [0.75, 14.65, 0.5, 4.3, "clear", 0.5, 9, 2.9]);
  wall("panel", WEST, 0, FRAME, 0, TERRACE + 0.25, holesW); holesW.forEach((h) => opening(WEST, ...h));
  // slim ledges between the ribbon rows, as the joints and sills read in the photos
  for (let k = 0; k <= N; k++) block("white", WEST, 0.02, FRAME - 0.04, lev(k) - 0.1, lev(k) + 0.12, -0.07, 0);
  // the frame's south end, seen past the slot
  quad("panel", at(WEST, FRAME, 0, 0), at(WEST, FRAME, SLOT_IN + 0.05, 0), at(WEST, FRAME, SLOT_IN + 0.05, TERRACE + 0.25), at(WEST, FRAME, 0, TERRACE + 0.25), [[0, (0 - ROOMS) / FLOOR], [0.15, (0 - ROOMS) / FLOOR], [0.15, N], [0, N]]);

  // ==== the slot ====
  const glassRows = (w, u0, u1, inset, top) => { face("clear", w, u0, u1, 0.35, ROOMS, inset); face("rooms", w, u0, u1, ROOMS, TERRACE, inset); if (top) face("bar", w, u0, u1, TERRACE, top, inset); };
  glassRows(WEST, FRAME, U0, SLOT_IN, SLOT_ROOF);
  face("dark", WEST, FRAME, U0, 0, 0.35, SLOT_IN);
  // Horizontal lines of a glass wall: a pale strip at each floor and a thin rail over it, and the foot's own bands
  const strips = (w, inset, span, y1 = TERRACE + 0.3) => {
    const put = (mat, a, b, out) => { if (b > y1) return; const [u0, u1] = span((a + b) / 2); block(mat, w, u0, u1, a, b, inset - out, inset, { ends: false }); };
    for (let k = 0; k <= N; k++) { put("strip", lev(k) - 0.25, lev(k) + 0.2, 0.1); if (k < N) put("frame", lev(k) + 0.8, lev(k) + 0.87, 0.08); }
    BASE_BANDS.forEach(([a, b]) => put("strip", a, b, 0.1)); BASE_RAILS.forEach((a) => put("frame", a, a + 0.07, 0.08));
    put("strip", TERRACE + 2.6, TERRACE + 2.75, 0.1); put("strip", TERRACE + 3.0, TERRACE + 3.1, 0.1);
  };
  strips(WEST, SLOT_IN, () => [FRAME, U0], 200);
  for (const u of [FRAME + 1.25, FRAME + 2.5]) block("frame", WEST, u - 0.035, u + 0.035, 0.35, SLOT_ROOF, SLOT_IN - 0.12, SLOT_IN, { caps: false });

  // ==== the glass tower on State St, folded along the bolt ====
  const LW = WEST.L, topBolt = topW(38.25);
  const cuts = [0, 0.35, ROOMS, BOLT[1][0], BOLT[2][0], TERRACE, topBolt];
  for (let i = 0; i + 1 < cuts.length; i++) {
    const y0 = cuts[i], y1 = cuts[i + 1], [a0, b0] = boltAt(y0), [a1, b1] = boltAt(y1), mat = y1 <= 0.35 ? "dark" : y1 <= ROOMS ? "clear" : y1 <= TERRACE ? "rooms" : "bar", last = y1 === topBolt;
    poly(mat, WEST, -OUT, [U0, y0], [a0, y0], [a1, last ? topW(a1) : y1], [U0, last ? HN : y1]);
    poly(mat, WEST, 0, [b0, y0], [LW, y0], [LW, last ? HSW : y1], [b1, last ? topW(b1) : y1]);
  }
  // the outer glass's north end, back to the slot
  for (const [mat, y0, y1] of [["clear", 0, ROOMS], ["rooms", ROOMS, TERRACE], ["bar", TERRACE, HN]])
    quad(mat, at(WEST, U0, SLOT_IN + 0.05, y0), at(WEST, U0, -OUT, y0), at(WEST, U0, -OUT, y1), at(WEST, U0, SLOT_IN + 0.05, y1), [[0, y0], [1.6, y0], [1.6, y1], [0, y1]].map((p) => uvOf(mat, ...p)));
  strips(WEST, -OUT, (y) => [U0, boltAt(y)[0]], 200); strips(WEST, 0, (y) => [boltAt(y)[1], LW], 200);
  /*
   * Upright mullions every 1.52 m, stopped where the bolt crosses them: walk each one's height in 0.1 m steps and draw the runs
   * that lie on their own side of the bolt.
   */
  for (let i = 0; i <= 10; i++) {
    const u = Math.min(U0 + 0.1 + i * 1.51, LW - 0.05), end = topW(u);
    for (const [side, inset] of [[0, -OUT], [1, 0]]) {
      let start = null;
      for (let y = 0.35; y <= end + 0.05; y += 0.1) {
        const [a, b] = boltAt(Math.min(y, topBolt)), on = y <= end && (side ? u > b + 0.05 : u < a - 0.05);
        if (on && start === null) start = y;
        if (!on && start !== null) { if (y - start > 0.3) block("frame", WEST, u - 0.035, u + 0.035, start, Math.min(y, end), inset - 0.14, inset, { caps: false }); start = null; }
      }
      if (start !== null) block("frame", WEST, u - 0.035, u + 0.035, start, end, inset - 0.14, inset, { caps: false });
    }
  }
  // The bolt's glass: the slanted face between the two planes, in panes of three greens and yellow, with a rail between each two
  const rows = [0]; for (let y = 1.45; y < topBolt - 0.6; y += FLOOR / 2) rows.push(y); rows.push(topBolt); BOLT.slice(1, 3).forEach((b) => rows.push(b[0]));
  rows.sort((a, b) => a - b);
  for (let i = 0; i + 1 < rows.length; i++) {
    const y0 = rows[i], y1 = rows[i + 1], [a0, b0] = boltAt(y0), [a1, b1] = boltAt(y1), r = rnd(i, 61); if (y1 - y0 < 0.05) continue;
    quad(y1 < 16 ? (r < 0.65 ? "boltC" : "boltA") : r < 0.5 ? "boltA" : r < 0.8 ? "boltB" : "boltC", at(WEST, a0, -OUT, y0), at(WEST, b0, 0, y0), at(WEST, b1, 0, y1), at(WEST, a1, -OUT, y1));
    if (i) { const p = at(WEST, a0, -OUT, y0), q = at(WEST, b0, 0, y0); bar("silver", p, q, 0.045); }
  }
  // its two silver edges, bent at the corners
  for (let i = 0; i < 3; i++) {
    const y0 = BOLT[i][0], y1 = i < 2 ? BOLT[i + 1][0] : topBolt, [a0, b0] = boltAt(y0), [a1, b1] = boltAt(y1);
    for (const [u0, u1, wd, inset, d] of [[a0, a1, 0.3, -OUT, 0.18], [b0, b1, 0.16, 0, 0.16]]) {
      const l0 = inset ? u0 - wd : u0, l1 = inset ? u1 - wd : u1, f = inset - d;
      poly("silver", WEST, f, [l0, y0], [l0 + wd, y0], [l1 + wd, y1], [l1, y1]);
      quad("silver", at(WEST, l0, inset, y0), at(WEST, l0, f, y0), at(WEST, l1, f, y1), at(WEST, l1, inset, y1)); quad("silver", at(WEST, l0 + wd, f, y0), at(WEST, l0 + wd, inset, y0), at(WEST, l1 + wd, inset, y1), at(WEST, l1 + wd, f, y1));
    }
  }

  // ==== Lake St ====
  const topS = (u) => HSW + (HSE - HSW) * u / GW;
  face("clear", SOUTH, 0, GREEN1, 0.35, ROOMS, 0); face("dark", SOUTH, 0, GREEN1, 0, 0.35, 0); face("rooms", SOUTH, 0, GW, ROOMS, TERRACE, 0);
  poly("bar", SOUTH, 0, [0, TERRACE], [GW, TERRACE], [GW, HSE], [0, HSW]);
  strips(SOUTH, 0, (y) => [0, y < ROOMS - 0.3 ? GREEN1 : GW], 200);
  for (let i = 0; i <= 8; i++) { const u = Math.min(0.05 + i * 1.53, GREEN1 - 0.05), end = i <= 6 ? topS(Math.min(u, GW)) : ROOMS; block("frame", SOUTH, u - 0.035, u + 0.035, 0.35, end, -0.14, 0, { caps: false }); }
  // green-gray panels with a small and a larger window on each floor, and dark windows at the bar
  const holesG = [];
  for (let k = 0; k < N; k++) holesG.push([9.55, 10.55, lev(k) + 1.35, lev(k) + 2.1, rnd(k, 71) < 0.2 ? "dark" : "pane", 0.08, 1], [10.95, 12.0, lev(k) + 0.65, lev(k) + 2.3, rnd(k, 72) < 0.25 ? "dark" : "pane", 0.08, 1]);
  holesG.push([9.55, 10.6, TERRACE + 0.7, TERRACE + 2.6, "dark", 0.08, 1], [10.95, 12.0, TERRACE + 0.7, TERRACE + 2.6, "dark", 0.08, 1]);
  wall("green", SOUTH, GW, GREEN1, ROOMS, SIDE_ROOF + 0.2, holesG); holesG.forEach((h) => opening(SOUTH, ...h));
  for (let k = 0; k <= N; k++) for (const y of [lev(k) - 0.02, lev(k) + 0.45]) face("greenJoint", SOUTH, GW, GREEN1, y, y + 0.05, -0.05);
  // the white pier and the plain wall at the corner's foot
  face("panel", SOUTH, GREEN1, PIER1, 0, TERRACE - 0.5, -0.12); face("panel", SOUTH, PIER1, SOUTH.L, 0, ROOMS, -0.12);
  quad("panel", at(SOUTH, GREEN1, 0.1, 0), at(SOUTH, GREEN1, -0.12, 0), at(SOUTH, GREEN1, -0.12, TERRACE - 0.5), at(SOUTH, GREEN1, 0.1, TERRACE - 0.5), [[0, 0], [0.02, 0], [0.02, 0.9], [0, 0.9]]);
  quad("white", at(SOUTH, PIER1, -0.12, ROOMS), at(SOUTH, PIER1, 0.1, ROOMS), at(SOUTH, PIER1, 0.1, TERRACE - 0.5), at(SOUTH, PIER1, -0.12, TERRACE - 0.5));
  quad("white", at(SOUTH, PIER1, -0.12, ROOMS), at(SOUTH, SOUTH.L, -0.12, ROOMS), at(SOUTH, SOUTH.L, 0.1, ROOMS), at(SOUTH, PIER1, 0.1, ROOMS));
  face("spandrel", SOUTH, 13.2, 15.4, 0, 2.6, -0.17);                                  // a service door
  // the corner windows, wrapping onto the east side
  const CORNER = 4.5;
  face("rooms", SOUTH, PIER1, SOUTH.L, ROOMS, TERRACE - 0.5, 0.05); face("rooms", EAST, 0, CORNER, ROOMS, TERRACE - 0.5, 0.05);
  for (let k = 0; k < N; k++) for (const [w, a, b] of [[SOUTH, PIER1, SOUTH.L + 0.05], [EAST, -0.05, CORNER]]) {
    if (k) block("strip", w, a, b, lev(k) - 0.22, lev(k) + 0.18, -0.08, 0.05, { ends: false });
    block("frame", w, a, b, lev(k) + 0.8, lev(k) + 0.87, -0.03, 0.05, { ends: false });
  }
  for (const [w, us] of [[SOUTH, [PIER1 + 1.85, SOUTH.L - 0.04]], [EAST, [0.04, 1.6, 3.1]]]) for (const u of us) block("frame", w, u - 0.04, u + 0.04, ROOMS, TERRACE - 0.5, -0.06, 0.05, { caps: false });

  // ==== the east side ====
  const FIELD = [16.0, 35.4, ROOMS - 0.1, TERRACE - 0.1], holesE = [[-0.01, CORNER, ROOMS, TERRACE - 0.5], FIELD];
  const stair = []; for (let k = -5; k < N + 3; k++) stair.push([10.6, 13.0, lev(k) + (k < N ? 0.75 : 0.9), lev(k) + 2.45, k === N + 2 ? "pane" : "dark", 0.15, 1]);
  const PORTAL = [1.0, 4.0, TERRACE + 0.3, TOP - 1.5];                                  // the concrete frame's east opening
  wall("panel", EAST, 0, EAST.L, 0, TOP, [...holesE, ...stair, PORTAL]); stair.forEach((h) => opening(EAST, ...h));
  for (let k = -5; k < N + 2; k++) face("spandrel", EAST, 10.6, 13.0, lev(k) + 2.5, lev(k + 1) + 0.7, -0.05);
  // the big field of room windows, with a wide band every seven floors
  face("rooms", EAST, FIELD[0], FIELD[1], FIELD[2], FIELD[3], 0.06);
  for (let k = 0; k <= N; k++) { const wide = k === 7 || k === 14, y = Math.min(lev(k), TERRACE - 0.1); block("spandrel", EAST, FIELD[0], FIELD[1], y - (wide ? 0.75 : 0.2), y + (k === N ? 0.12 : 0.18), -0.09, 0.06, { ends: false }); if (k < N) face("frame", EAST, FIELD[0], FIELD[1], y + 0.8, y + 0.87, 0); }
  for (let i = 0; i <= 13; i++) { const u = FIELD[0] + (FIELD[1] - FIELD[0]) * i / 13, r = i % 13 ? 0.04 : 0.13; block(i % 13 ? "frame" : "spandrel", EAST, u - r, u + r, FIELD[2], FIELD[3], i % 13 ? -0.03 : -0.12, 0.06, { caps: false }); }

  // ==== the alley side: plain panels and one column of corridor windows (assumed) ====
  const corridor = []; for (let k = -4; k < N; k++) corridor.push([9.3, 10.8, lev(k) + 0.75, lev(k) + 2.35, "dark", 0.15, 1]);
  const YW = 8.9;                                                                    // where the mechanical yard's parapet stops
  corridor.push([2.0, 5.2, 0, 3.4, "spandrel", 0.2, 1]);
  wall("panel", NORTH, 0, YW, 0, TOP, corridor); wall("panel", NORTH, YW, NORTH.L, 0, TERRACE + 0.25, corridor);
  corridor.forEach((h) => { if (h[1] > YW || h[0] < YW) opening(NORTH, ...h); });

  // ==== roofs ====
  const xe = (z) => 10.1 + (z + 20.76) * 0.0053, xw = (z) => -10.18 + (z + 20.45) * 0.0217, X0 = 1.2;
  // the terrace under its glazed roof: the ledge round it, the glass guard, the glazed walls, the two slopes
  const T0 = -19.7, T1 = 2.4, TE = 0.35, EW = 91.7, RIDGE = 93.1, EE = 92.2, XR = -4.5;
  level("deck", TERRACE + 0.15, [xw(T1) + 0.3, T1], [X0, T1], [X0, -20.4], [xw(-20.4) + 0.3, -20.4]);
  for (const [w, a, b] of [[WEST, 0.1, FRAME - 0.1], [NORTH, YW + 0.1, NORTH.L - 0.1]]) { face("rail", w, a, b, TERRACE + 0.25, TERRACE + 1.35, 0.1); face("rail", { ...w, n: w.n.map((v) => -v), a: at(w, w.L, 0, 0).filter((_, i) => i !== 1), d: w.d.map((v) => -v) }, w.L - b, w.L - a, TERRACE + 0.25, TERRACE + 1.35, -0.16); block("silver", w, a, b, TERRACE + 1.35, TERRACE + 1.42, 0.06, 0.2); block("white", w, a - 0.1, b + 0.1, TERRACE + 0.05, TERRACE + 0.25, -0.03, 0.35); }
  const tw = (z) => xw(z) + 0.95;
  const wq = (a, b, y0, y1, ya = y1, yb = y1) => quad("bar", [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], yb, b[1]], [a[0], ya, a[1]], [[0, 0], [2, 0], [2, 0.5], [0, 0.5]]);
  wq([tw(T0), T0], [tw(T1), T1], TERRACE, EW); wq([TE, T1], [TE, T0], TERRACE, EE);
  wq([tw(T1), T1], [XR, T1], TERRACE, EW, EW, RIDGE); wq([XR, T1], [TE, T1], TERRACE, EE, RIDGE, EE); wq([TE, T0], [XR, T0], TERRACE, EE, EE, RIDGE); wq([XR, T0], [tw(T0), T0], TERRACE, EW, RIDGE, EW);
  quad("glazed", [tw(T1) - 0.15, EW, T1 + 0.1], [XR, RIDGE, T1 + 0.1], [XR, RIDGE, T0 - 0.1], [tw(T0) - 0.15, EW, T0 - 0.1], [[0, 0], [0.5, 0], [0.5, 1], [0, 1]]);
  quad("glazed", [XR, RIDGE, T1 + 0.1], [TE + 0.1, EE, T1 + 0.1], [TE + 0.1, EE, T0 - 0.1], [XR, RIDGE, T0 - 0.1], [[0.5, 0], [1, 0], [1, 1], [0.5, 1]]);
  for (let i = 0; i <= 12; i++) {
    const z = T0 + (T1 - T0) * i / 12;
    bar("silver", [tw(z) - 0.15, EW + 0.03, z], [XR, RIDGE + 0.03, z], 0.06); bar("silver", [XR, RIDGE + 0.03, z], [TE + 0.1, EE + 0.03, z], 0.06); bar("silver", [tw(z) - 0.08, TERRACE + 0.15, z], [tw(z) - 0.08, EW, z], 0.07);
  }
  bar("silver", [XR, RIDGE + 0.04, T0 - 0.1], [XR, RIDGE + 0.04, T1 + 0.1], 0.1); bar("louver", [tw(T0) - 0.15, EW - 0.12, T0 - 0.1], [tw(T1) - 0.15, EW - 0.12, T1 + 0.1], 0.17); bar("silver", [TE + 0.1, EE, T0 - 0.1], [TE + 0.1, EE, T1 + 0.1], 0.1);
  bar("silver", [tw(T0) - 0.08, TERRACE + 3.4, T0], [tw(T1) - 0.08, TERRACE + 3.4, T1], 0.05);
  // the low roof over the slot, with its duct, hatch and vent
  const Z6 = 6.25;
  level("deck", SLOT_ROOF, [xw(Z6) + SLOT_IN, Z6], [X0, Z6], [X0, T1], [xw(T1) + SLOT_IN, T1]); level("paving", TERRACE + 0.05, [TE, T1], [X0, T1], [X0, -20.4], [TE, -20.4]);
  box("white", -2.9, -0.4, SLOT_ROOF, SLOT_ROOF + 0.7, 4.6, 5.3); box("metal", -3.7, -3.1, SLOT_ROOF, SLOT_ROOF + 1.0, 4.4, 5.6); tube("white", -1.4, 3.4, 0.55, SLOT_ROOF, SLOT_ROOF + 1.2); tube("louver", -3.8, 3.3, 0.45, SLOT_ROOF, SLOT_ROOF + 0.6);
  // the bar's folded roof: a fan of triangles from its north-east corner, creased toward the State and Lake corner
  const [ba, bb] = boltAt(topBolt), rx = 0, ne = [rx, HNE, Z6], roofUV = (p) => [(p[0] * 0.8 + p[2] * 0.25) / 2, (p[2] * 0.8 - p[0] * 0.25) / 2], flatUV = (p) => [p[2] / 2, p[0] / 2];
  const rim = [at(WEST, U0, -OUT, HN), at(WEST, ba, -OUT, topW(ba)), at(WEST, bb, 0, topW(bb)), at(WEST, LW, 0, HSW), at(SOUTH, GW, 0, HSE)];
  for (let i = 0; i < 4; i++) { const f = i < 3 ? roofUV : flatUV, a = rim[i], b = rim[i + 1]; quad("seams", ne, a, b, null, [f(ne), f(a), f(b)]); }
  bar("louver", ne, rim[3], 0.035);
  for (const [a, b] of [[rim[0], rim[1]], [rim[2], rim[3]], [rim[3], rim[4]]]) bar("silver", a, b, 0.13);
  bar("silver", rim[4], ne, 0.09); bar("silver", ne, rim[0], 0.09);
  // the bar's back walls, above the lower roofs
  quad("white", [rx - 0.05, SIDE_ROOF - 0.3, rim[4][2]], [rx - 0.05, SIDE_ROOF - 0.3, Z6], [rx - 0.05, HNE, Z6], [rx - 0.05, HSE, rim[4][2]]); quad("white", [rx, SLOT_ROOF - 0.1, Z6], [rim[0][0], SLOT_ROOF - 0.1, Z6], [rim[0][0], HN, Z6], [rx, HNE, Z6]);
  // the roof over the green-gray panels, and its low parapet
  level("deck", SIDE_ROOF, [0, 21.1], [3.03, 21.05], [3.03, Z6], [0, Z6]); block("white", SOUTH, GW, GREEN1, SIDE_ROOF + 0.2, SIDE_ROOF + 1.0, -0.06, 0.25);
  level("deck", YARD, [X0, 16.4], [xe(16), 16.4], [10.05, -20.5], [X0, -20.5]);

  // ==== the mechanical yard ====
  const thin = 0.35, ZF = 16.4;                                                     // ZF: the north wall of the open concrete frame
  box("white", X0, X0 + thin, SLOT_ROOF - 3.7, 92.6, -20.45, Z6); box("white", X0, 3.03 + thin, SIDE_ROOF - 0.1, 92.6, Z6, Z6 + thin); box("white", 3.03, 3.03 + thin, SIDE_ROOF - 0.1, 92.6, Z6 + thin, ZF);
  // the inner faces and caps of the east and alley parapets
  quad("white", [xe(-20) - thin, YARD, -20.4], [xe(16) - thin, YARD, ZF], [xe(16) - thin, TOP, ZF], [xe(-20) - thin, TOP, -20.4]);
  quad("white", [xe(16) - thin, TOP, 20.95], [xe(20.9), TOP, 20.95], [10.1, TOP, -20.75], [xe(-20) - thin, TOP, -20.75]);
  quad("white", [X0, YARD, -20.3], [xe(-20) - thin, YARD, -20.3], [xe(-20) - thin, TOP, -20.3], [X0, TOP, -20.3]); quad("white", [X0, TOP, -20.3], [xe(-20) - thin, TOP, -20.3], [xe(-20) - thin, TOP, -20.72], [X0, TOP, -20.6]);
  quad("white", [X0, 92.6, -20.62], [X0, 92.6, -20.3], [X0, TOP, -20.3], [X0, TOP, -20.62]);
  // stair and elevator houses: gray-tan roofs, white walls
  const house = (mat, x0, x1, z0, z1, y) => { box(mat, x0, x1, YARD, y, z0, z1); box("tan", x0 + 0.3, x1 - 0.3, y, y + 0.08, z0 + 0.3, z1 - 0.3, false, "deck"); };
  house("white", 3.4, 9.2, -18.6, -13.3, 95.6); house("tan", 4.5, 9.0, 6.9, 10.6, 96.7); house("tan", 4.5, 9.3, 12.0, 15.5, 96.4); box("white", 4.5, 9.3, YARD, 94.4, 10.6, 12.0);
  box("dark", 3.32, 3.4, YARD, YARD + 2.1, -16.6, -15.6); box("dark", 4.42, 4.5, YARD, YARD + 2.1, 8.1, 9.1);
  // the big white duct that turns round the north house
  box("white", 1.9, 3.0, YARD + 0.5, 93.2, -18.6, -12.2); box("white", 3.0, 5.0, YARD + 0.5, 93.0, -13.1, -12.2);
  // units with round fans in their tops: x0, x1, z0, z1, top, fans across, fans along, radius
  const unit = (x0, x1, z0, z1, y, nx, nz, r) => {
    box("white", x0, x1, YARD + 0.35, y, z0, z1, true); for (const x of [x0 + 0.1, x1 - 0.2]) box("louver", x, x + 0.1, YARD, YARD + 0.35, z0 + 0.1, z1 - 0.1);
    for (const x of [x0 - 0.06, x1 + 0.01]) box("louver", x, x + 0.05, YARD + 0.7, y - 0.35, z0 + 0.15, z1 - 0.15);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const x = x0 + (x1 - x0) * (i + 0.5) / nx, z = z0 + (z1 - z0) * (j + 0.5) / nz; tube("metal", x, z, r, y, y + 0.22, 16, "black"); box("metal", x - r * 0.9, x + r * 0.9, y + 0.23, y + 0.29, z - 0.05, z + 0.05); box("metal", x - 0.05, x + 0.05, y + 0.23, y + 0.3, z - r * 0.9, z + r * 0.9); tube("metal", x, z, r * 0.25, y + 0.23, y + 0.36, 8); }
  };
  unit(5.2, 7.8, -11.4, -5.4, 95.3, 1, 2, 0.95); unit(5.6, 7.8, -3.7, 0.0, 94.1, 2, 3, 0.42); unit(5.6, 7.8, 1.2, 4.3, 94.3, 2, 2, 0.45); unit(2.2, 3.3, 2.5, 4.8, 92.7, 1, 2, 0.34);
  // the louvered screen along the east parapet, the pipe racks, the small units and pipes
  box("louver", 8.4, 9.5, YARD, 93.3, -12.8, 5.4); for (let z = -12.5; z < 5.3; z += 0.6) box("metal", 8.42, 9.48, 93.3, 93.38, z, z + 0.12);
  for (let i = 0; i < 6; i++) bar("black", [1.75, YARD + 0.5 + (i % 2) * 0.12, -4.9 + i * 1.0], [2.95, YARD + 0.5 + (i % 2) * 0.12, -3.7 + i * 1.0], 0.07);
  for (let i = 0; i < 5; i++) box("tan", 3.5, 3.9, YARD, YARD + 0.55, -3.8 + i * 0.85, -3.4 + i * 0.85);
  bar("metal", [4.2, YARD + 0.35, -12.0], [4.2, YARD + 0.35, 5.8], 0.12); bar("metal", [4.6, YARD + 0.35, -11.0], [4.6, YARD + 0.35, 5.6], 0.08); tube("white", 4.9, -4.6, 0.35, YARD, YARD + 0.9); tube("metal", 2.6, -9.6, 0.3, YARD, YARD + 1.1);

  // ==== the open concrete frame and its small terrace, at Lake St's east end ====
  const FX = -9.27 + GREEN1, fz = (x) => 21.43 - (x + 9.27) * 0.0235;
  // Lake St face: two posts, a deep beam, the band below; the east face is part of the wall above
  const S0 = 13.35, S1 = 18.7;
  wall("panel", SOUTH, GREEN1, SOUTH.L, TERRACE - 0.5, TOP, [[S0, S1, TERRACE + 0.3, TOP - 1.3]], -0.12);
  quad("white", at(SOUTH, PIER1, 0.1, TERRACE - 0.5), at(SOUTH, SOUTH.L, 0.1, TERRACE - 0.5), at(SOUTH, SOUTH.L, -0.12, TERRACE - 0.5), at(SOUTH, PIER1, -0.12, TERRACE - 0.5));
  quad("white", at(SOUTH, SOUTH.L, -0.12, 0), at(SOUTH, SOUTH.L, 0.0, 0), at(SOUTH, SOUTH.L, 0.0, ROOMS), at(SOUTH, SOUTH.L, -0.12, ROOMS)); quad("white", at(SOUTH, SOUTH.L, -0.12, TERRACE - 0.5), at(SOUTH, SOUTH.L, 0, TERRACE - 0.5), at(SOUTH, SOUTH.L, 0, TOP), at(SOUTH, SOUTH.L, -0.12, TOP));
  // posts and beams behind the two faces, 0.7 m thick
  const inS = 20.35, inE = 9.6, lo = TERRACE + 0.3;
  const rect = (mat, x0, x1, y0, y1, z0, z1) => box(mat, x0, x1, y0, y1, z0, z1, true);
  rect("white", FX, -9.27 + S0, TERRACE - 0.4, TOP - 0.05, inS, 21.1); rect("white", -9.27 + S1, 10.28, TERRACE - 0.4, TOP - 0.05, inS, 20.93); rect("white", -9.27 + S0, -9.27 + S1, TOP - 1.3, TOP - 0.05, inS, 20.98); rect("white", -9.27 + S0, -9.27 + S1, TERRACE - 0.4, lo, inS, 20.98);
  rect("white", inE, 10.27, TOP - 1.5, TOP - 0.05, 16.9, inS); rect("white", inE, 10.27, TERRACE - 0.4, TOP - 1.5, 16.4, 16.9);
  rect("white", FX, FX + 0.7, TOP - 1.3, TOP - 0.05, ZF, inS); rect("white", FX, FX + 0.7, SIDE_ROOF - 4, SIDE_ROOF + 0.9, ZF, inS);
  // its caps, just over the faces
  quad("white", at(SOUTH, GREEN1, -0.12, TOP), at(SOUTH, SOUTH.L, -0.12, TOP), at(SOUTH, SOUTH.L, 0.75, TOP), at(SOUTH, GREEN1, 0.75, TOP));
  // the floor, the back wall with its dark glass doors, the white canvas panel
  level("paving", TERRACE + 0.1, [FX + 0.7, inS], [10.2, inS], [10.2, ZF], [FX + 0.7, ZF]); box("white", FX, 10.2, TERRACE, TOP - 0.1, ZF - 0.35, ZF); face("dark", { ...SOUTH, a: [-9.27, ZF + 0.06], d: [1, 0], n: [0, 1] }, 13.6, 18.4, TERRACE + 0.1, TERRACE + 2.7, 0); box("white", 6.3, 9.0, TERRACE + 3.2, TERRACE + 7.2, ZF + 0.25, ZF + 0.45, true);
  // planters and a glass guard in the Lake St opening, tables under wooden parasols
  face("rail", SOUTH, S0, S1, lo, lo + 1.1, 0.15); block("silver", SOUTH, S0, S1, lo + 1.1, lo + 1.17, 0.1, 0.22); for (let i = 0; i < 4; i++) { const x = 4.35 + i * 1.32; box("louver", x, x + 1.1, TERRACE + 0.1, TERRACE + 0.65, 19.75, 20.2); box("leaf", x + 0.06, x + 1.04, TERRACE + 0.65, TERRACE + 1.15, 19.8, 20.15); }
  for (const [x, z] of [[5.3, 17.7], [8.3, 17.8], [5.5, 19.2], [8.2, 19.1]]) { tube("wood", x, z, 0.5, TERRACE + 0.75, TERRACE + 0.82, 12); tube("silver", x, z, 0.05, TERRACE + 0.1, TERRACE + 2.3, 6); for (let i = 0; i < 8; i++) { const a = -i / 4 * Math.PI, b = -(i + 1) / 4 * Math.PI, y = TERRACE + 2.25; quad("wood", [x, y + 0.35, z], [x + Math.cos(a) * 0.85, y, z + Math.sin(a) * 0.85], [x + Math.cos(b) * 0.85, y, z + Math.sin(b) * 0.85], null); } }
  // the glass balcony over the east side
  const bz0 = 16.85, bz1 = 19.95, bx0 = xe(18) + 0.02, bx1 = 12.55; rect("white", bx0, bx1, TERRACE - 0.35, TERRACE + 0.1, bz0, bz1);
  rect("rail", bx1 - 0.08, bx1, TERRACE + 0.1, TERRACE + 1.25, bz0, bz1); rect("rail", bx0, bx1 - 0.08, TERRACE + 0.1, TERRACE + 1.25, bz1 - 0.08, bz1); rect("rail", bx0, bx1 - 0.08, TERRACE + 0.1, TERRACE + 1.25, bz0, bz0 + 0.08);
  tube("wood", 11.4, 18.4, 0.45, TERRACE + 0.75, TERRACE + 0.82, 12); tube("silver", 11.4, 18.4, 0.05, TERRACE + 0.1, TERRACE + 0.75, 6);

  // ==== the entrance ====
  // the doors, south of the bolt's foot
  block("silver", WEST, 31.0, 34.3, 0, 3.3, -0.12, 0); face("dark", WEST, 31.15, 32.55, 0.05, 2.9, -0.18); face("dark", WEST, 32.7, 34.15, 0.05, 2.9, -0.18); block("silver", WEST, 33.38, 33.46, 0.05, 2.9, -0.26, -0.18, { caps: false });
  for (const u of [30.0, 34.9]) { const p = at(WEST, u + 0.35, -0.95, 0); box("spandrel", p[0] - 0.3, p[0] + 0.3, 0, 0.7, p[2] - 0.3, p[2] + 0.3); for (let i = 0; i < 6; i++) { const a = -i / 3 * Math.PI, b = -(i + 1) / 3 * Math.PI; quad("leaf", [p[0], 2.3, p[2]], [p[0] + Math.cos(a) * 0.32, 0.7, p[2] + Math.sin(a) * 0.32], [p[0] + Math.cos(b) * 0.32, 0.7, p[2] + Math.sin(b) * 0.32], null); } }
  if (entranceCanopy) {
    /*
     * The canopy: OpenStreetMap's outline (way 1177936133), cut back to x -12.8 in front of the new station's stair. Yellow-green
     * glass on a silver rim and cross bars, hung from two struts that lean out from the band over the lobby.
     */
    const C = [[-10.35, 8.38], [-12.8, 6.4], [-12.8, 14.7], [-10.15, 16.02]], y0 = 4.22, y1 = 4.36, up = (p, y) => [p[0], y, p[1]];
    quad("boltA", up(C[2], y1), up(C[3], y1), up(C[0], y1), up(C[1], y1)); quad("boltC", up(C[1], y0), up(C[0], y0), up(C[3], y0), up(C[2], y0));
    for (const [i, j] of [[0, 1], [1, 2], [2, 3]]) bar("silver", up(C[i], (y0 + y1) / 2), up(C[j], (y0 + y1) / 2), 0.13);
    for (let i = 1; i < 6; i++) { const t = i / 6, p = [C[0][0] + (C[3][0] - C[0][0]) * t, C[0][1] + (C[3][1] - C[0][1]) * t], q = [-12.8, C[1][1] + (C[2][1] - C[1][1]) * t]; bar("silver", up(p, 4.4), up(q, 4.4), 0.06); }
    bar("silver", at(WEST, 30.2, -OUT - 0.1, 11.6), [-12.65, 4.4, 7.5], 0.09); bar("silver", at(WEST, 37.7, 0, 11.6), [-12.65, 4.4, 13.7], 0.09);
  }

  // ---- one mesh per material ----
  const group = new THREE.Group(); group.name = "the-wit";
  let triangles = 0;
  for (const [mat, g] of bags) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(g.n, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.t, 2));
    const mesh = new THREE.Mesh(geo, M[mat]); mesh.name = "the-wit-" + mat; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh); triangles += g.p.length / 9;
  }
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz);
  group.userData.counts = { triangles, materials: bags.size };
  return group;
}
