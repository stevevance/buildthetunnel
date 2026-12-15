/*
 * The Old Main Post Office (433 W. Van Buren St., Chicago): Graham, Anderson, Probst & White's 1932 Art Deco mail
 * terminal between Canal St and the South Branch, Van Buren St to Harrison St, renovated 2019-2021 as offices ("The Post")
 * with a 3.5-acre park on its roof. The Eisenhower Expressway / Congress Pkwy runs straight through it at street level
 * and the tracks into Union Station's south side run under its west part; both are left open here.
 *
 * Modeled: the 12-storey limestone main block; its four corner towers; the lower river wing along its east side with
 * two small towers; the central pavilion on the main block's east side; the window grid (a canvas texture of piers,
 * window strips and dark spandrels, plus pier relief as instances); the ground storey with the expressway's passage
 * and the open track undercroft and its columns; the rooftop park (lawn, paths, planters, trees as InstancedMesh) and
 * the roof's mechanical penthouses.
 *
 * Measured
 *   - Footprint and parts: OpenStreetMap's building parts for "Old Chicago Post Office" (via the film's city layer,
 *     assets/city.js), x -11..96 m, z -162..77 m from (-87.6392, 41.8752): 107 x 239 m. The 2022 LiDAR's plateau
 *     matches to a grid cell (4 m).
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM; model-library/old-post-office/refs/lidar-text.txt), above the streets round it
 *     (Van Buren, Harrison and Canal read 183.0-184.0 m NAVD88; 183.5 taken as y = 0): main roof 55.5 m; corner towers
 *     67.5 m; river wing 32.5 m; its two small towers 36.5 m; the east pavilion 59 m; penthouses 5-8 m over the roof;
 *     the north light court's floor about 15 m.
 *   - The grid's turn, 1.2 degrees (east edging north): OSM's Congress Pkwy and Van Buren St centrelines.
 *   - The passage: where the film's two Congress carriageways cross the block (z -37 and -51, 9.6 m wide each) and the
 *     LiDAR's 40 m band (z -62 to -22); 32 m wide here.
 *   - The tracks: the LiDAR reads them 6 m below the streets just north of Van Buren at x -6..34 m and along the
 *     building's west wall; the undercroft is that strip, x -11..34 m.
 * From photos (model-library/old-post-office/old-post-office.md): the massing (corner towers, central east pavilion, lower river wing),
 *   the window strips between continuous piers with dark spandrels, the plain base, and the low portal in the west face.
 * Assumed: the passage's clear height (7.5 m) and the undercroft's (6.5 m; the film draws the tracks at street level,
 *   the real ones are 6 m lower); the bay (3.05 m) and floor height (4.36 m, 11 floors over a 7.5 m base); the light
 *   court's exact size; the penthouses' outlines beyond the LiDAR's 4 m cells; the park's layout (paths, planters, 90
 *   trees), drawn from its general description, not a plan; all colours.
 * Left out: the 1990s-2000s structures south of Harrison St (a separate block, not part of the post office's), the
 *   lobby and interiors, signage, the river-level dock and riverwalk.
 *
 * Sources: model-library/old-post-office/old-post-office.md. Generator scripts: model-library/old-post-office/refs/*.py.
 * Counts: 13,486 triangles, 14 materials (11 merged meshes, 4 instanced: 525 instances); builds in about 45 ms.
 *
 * Coordinates are local metres, y up: x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. The model has
 * its own frame: u across the block toward the river (east), v along it toward Harrison St (south).
 */
const FILM_ORIGIN = [-87.620063, 41.863968];
export const OLD_POST_OFFICE_CENTRE = [-87.638688, 41.875583];            // the block's middle (frame u = v = 0)
export const OLD_POST_OFFICE_BBOX = [-87.63935, 41.87449, -87.63802, 41.87667];   // west, south, east, north

const TURN = 1.2 * Math.PI / 180;
const CX = [Math.cos(TURN), -Math.sin(TURN)];       // u, east (edging north), as [x, z]
const AX = [Math.sin(TURN), Math.cos(TURN)];        // v, south
const W = -53.5, E = 53.5, N = -119.5, S = 119.5;   // the block's walls
const BASE = 7.5, BAY = 3.05, FLOOR = 4.36, PARAPET = 1.0;
const MAIN = 55.5, TOWER = 67.5, WING = 32.5;
const PASS = [-17.5, 14.5, 7.5];                    // the expressway's passage: v0, v1, clear height
const UNDER = [W, -8.5, 6.5];                       // the track undercroft: u0, u1, clear height
const MAIN_E = 31.5;                                // the main block's east wall, over the river wing
// the volumes above the ground storey, [u0, u1, v0, v1, top, kind]
const VOLUMES = [
  [W, MAIN_E, -79.5, 75.5, MAIN, "main"],
  [W, -30.5, N, -79.5, TOWER, "tower"], [25.5, E, N, -79.5, TOWER, "tower"],
  [-30.5, 25.5, N, -99.5, MAIN, "main"], [-30.5, -12.5, -99.5, -79.5, MAIN, "main"], [13.5, 25.5, -99.5, -79.5, MAIN, "main"],
  [-12.5, 13.5, -99.5, -85.5, 15, "court"], [-12.5, 13.5, -85.5, -79.5, MAIN, "main"],
  [W, -24.5, 75.5, S, TOWER, "tower"], [30.5, E, 73.5, S, TOWER, "tower"], [-24.5, 30.5, 75.5, S, MAIN, "main"],
  [MAIN_E, E, -79.5, 73.5, WING, "wing"],
  [41.5, E, -56.5, -46.5, 36.5, "wing"], [41.5, E, 55.5, 66.5, 36.5, "wing"],
  [23.5, 37.5, -6, 38, 59, "pavilion"],
];
// mechanical penthouses on the roofs, [u0, u1, v0, v1, base, height]
const PENTHOUSES = [
  [-32.5, -24.5, -51.5, -19.5, MAIN, 5], [-4, 4, -28, -20, MAIN, 5], [23.5, 31.5, -43.5, -35.5, MAIN, 7],
  [-46, -36, -112, -100, TOWER, 3.5], [33, 46, -112, -100, TOWER, 3.5], [-46, -34, 92, 106, TOWER, 3.5], [36, 47, 92, 106, TOWER, 3.5],
  [36, 48, -30, -10, WING, 3], [36, 48, 20, 40, WING, 3],
];
// the park: the main roof between the towers, kept 2 m in from the parapets
const PARK = [W + 2, MAIN_E - 2, -77.5, 73.5];

function centreAt(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [(OLD_POST_OFFICE_CENTRE[0] - origin[0]) * KX, (origin[1] - OLD_POST_OFFICE_CENTRE[1]) * 111070];
}
function ringOf(origin, u0, v0, u1, v1) {
  const [ox, oz] = centreAt(origin);
  const P = (u, v) => [+(ox + u * CX[0] + v * AX[0]).toFixed(2), +(oz + u * CX[1] + v * AX[1]).toFixed(2)];
  const r = [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)].flat();
  return [...r, r[0], r[1]];
}
// The ground the model stands on, for clearing the city layer's buildings and trees: the block, 2 m round (not the
// streets, nor the structures south of Harrison St)
export function oldPostOfficeSite(origin = FILM_ORIGIN) {
  return [ringOf(origin, W - 2, N - 2, E + 2, S + 2)];
}
// The modeled building's footprint, so a map can hide its own copy of it
export function oldPostOfficeFootprints(origin = OLD_POST_OFFICE_CENTRE) {
  return [ringOf(origin, W, N, E, S)];
}

// seeded variation (no Math.random)
function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

function canvasTexture(THREE, w, h, draw, repeat = true) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// trees: true (the park's trees); park: true (the rooftop park; false leaves a bare roof)
export function buildOldPostOffice({ THREE, origin = FILM_ORIGIN, park = true, trees = true } = {}) {
  const root = new THREE.Group();
  root.name = "old-post-office";
  const [ox, oz] = centreAt(origin);
  const frame = new THREE.Group();
  frame.position.set(ox, 0, oz); frame.rotation.y = TURN;
  root.add(frame);

  // textures: one bay by one floor of the window grid; one bay of the base
  const winTex = canvasTexture(THREE, 128, 192, (g, w, h) => {
    g.fillStyle = "#d3c8b2"; g.fillRect(0, 0, w, h);                          // limestone pier
    g.fillStyle = "#c4b9a2"; g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h);
    const x0 = Math.round(w * 0.24), x1 = Math.round(w * 0.76);
    g.fillStyle = "#8a8174"; g.fillRect(x0, 0, x1 - x0, h);                   // the spandrel strip
    g.fillStyle = "#353b41"; g.fillRect(x0 + 4, Math.round(h * 0.2), x1 - x0 - 8, Math.round(h * 0.68));
    g.fillStyle = "#59636b"; g.fillRect(x0 + 4, Math.round(h * 0.2), x1 - x0 - 8, 3);
    g.fillStyle = "#3b3a36";
    g.fillRect((x0 + x1) / 2 - 2, Math.round(h * 0.2), 4, Math.round(h * 0.68));   // mullion
    g.fillRect(x0 + 4, Math.round(h * 0.56), x1 - x0 - 8, 3);                    // transom
    g.fillStyle = "#6f675c"; for (let y = 8; y < h * 0.2; y += 10) g.fillRect(x0 + 6, y, x1 - x0 - 12, 2);   // spandrel ribs
  });
  const baseTex = canvasTexture(THREE, 128, 256, (g, w, h) => {
    g.fillStyle = "#bdb19a"; g.fillRect(0, 0, w, h);
    g.fillStyle = "#a99d86"; for (let y = 0; y < h; y += 24) g.fillRect(0, y, w, 2);   // coursing
    g.fillStyle = "#2c2f32"; g.fillRect(w * 0.22, h * 0.18, w * 0.56, h * 0.62);
    g.fillStyle = "#4b4a46"; g.fillRect(w * 0.22, h * 0.42, w * 0.56, 4); g.fillRect(w * 0.5 - 2, h * 0.18, 4, h * 0.62);
    g.fillStyle = "#9b907b"; g.fillRect(0, h * 0.86, w, h * 0.14);              // the granite plinth
  });
  const lawnTex = canvasTexture(THREE, 256, 256, (g, w, h) => {
    g.fillStyle = "#5f7d3a"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) { const a = hash(i), b = hash(i + 5000), c = hash(i + 9000);
      g.fillStyle = c < 0.5 ? "#55722f" : "#6c8a44"; g.fillRect(a * w, b * h, 3, 3); }
  });

  const mat = (name, color, roughness = 0.9, metalness = 0, extra = {}) =>
    Object.assign(new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }), { name: `opo-${name}` });
  const M = {
    windows: mat("window-grid", winTex ? 0xffffff : 0xb9ae98, 0.85, 0, winTex ? { map: winTex } : {}),
    base: mat("base", baseTex ? 0xffffff : 0xb3a78f, 0.9, 0, baseTex ? { map: baseTex } : {}),
    stone: mat("limestone", 0xcfc4ad, 0.9),
    roof: mat("roof", 0x77746e, 0.95),
    concrete: mat("concrete", 0x8d8a84, 0.95),
    soffit: mat("soffit", 0x5d5b57, 0.95),
    lawn: mat("lawn", lawnTex ? 0xffffff : 0x5f7d3a, 1, 0, lawnTex ? { map: lawnTex } : {}),
    path: mat("path", 0xb8b1a3, 0.95),
    planter: mat("planter", 0x6f6a62, 0.9),
    mech: mat("penthouse", 0x9a9890, 0.7, 0.15),
    louvre: mat("louvre", 0x55585a, 0.7, 0.2),
    trunk: mat("trunk", 0x4a3b2d, 0.9),
    canopy: mat("canopy", 0x4f6f36, 0.9),
    pier: mat("pier", 0xd8ceb9, 0.9),
  };

  // static parts merge into one mesh per material
  const buf = new Map();
  const into = (m) => { if (!buf.has(m)) buf.set(m, { p: [], n: [], uv: [] }); return buf.get(m); };
  // a quad a-b-c-d (counter-clockwise seen from its front), with uvs
  function quad(m, a, b, c, d, ua, ub, uc, ud) {
    const B = into(m), e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    for (const [p, uv] of [[a, ua], [b, ub], [c, uc], [a, ua], [c, uc], [d, ud]]) { B.p.push(...p); B.n.push(...n); B.uv.push(...uv); }
  }
  // a wall from (u0, v0) to (u1, v1), facing (-(v1 - v0), u1 - u0): its outside is on the left when walking from 0 to 1
  // in the u/v plane (box() lists each face that way)
  function wall(m, u0, v0, u1, v1, y0, y1, texY0 = y0, texH = FLOOR) {
    const L = Math.hypot(u1 - u0, v1 - v0), s0 = (u0 + v0) / BAY, s1 = s0 + L / BAY;
    const t0 = (y0 - texY0) / texH, t1 = (y1 - texY0) / texH;
    quad(m, [u0, y0, v0], [u1, y0, v1], [u1, y1, v1], [u0, y1, v0], [s0, t0], [s1, t0], [s1, t1], [s0, t1]);
  }
  // the four walls of a box (outward), optionally with only some faces: faces = "nesw"
  function box(mWall, u0, u1, v0, v1, y0, y1, { top = null, bottom = null, faces = "nesw", texY0 = y0, texH = FLOOR } = {}) {
    if (faces.includes("n")) wall(mWall, u1, v0, u0, v0, y0, y1, texY0, texH);
    if (faces.includes("s")) wall(mWall, u0, v1, u1, v1, y0, y1, texY0, texH);
    if (faces.includes("w")) wall(mWall, u0, v0, u0, v1, y0, y1, texY0, texH);
    if (faces.includes("e")) wall(mWall, u1, v1, u1, v0, y0, y1, texY0, texH);
    const f = (m, y, up) => up
      ? quad(m, [u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0], [u0 / 4, v1 / 4], [u1 / 4, v1 / 4], [u1 / 4, v0 / 4], [u0 / 4, v0 / 4])
      : quad(m, [u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1], [u0 / 4, v0 / 4], [u1 / 4, v0 / 4], [u1 / 4, v1 / 4], [u0 / 4, v1 / 4]);
    if (top) f(top, y1, true);
    if (bottom) f(bottom, y0, false);
  }
  // a parapet round a roof: outer face, inner face, cap
  function parapet(u0, u1, v0, v1, y, h = PARAPET, t = 0.45) {
    box(M.stone, u0, u1, v0, v1, y, y + h);
    const a = u0 + t, b = u1 - t, c = v0 + t, d = v1 - t;      // inner faces, facing in
    wall(M.stone, a, c, b, c, y, y + h); wall(M.stone, b, d, a, d, y, y + h);
    wall(M.stone, a, d, a, c, y, y + h); wall(M.stone, b, c, b, d, y, y + h);
    const cap = (p, q, r, s) => quad(M.stone, [p, y + h, s], [q, y + h, s], [q, y + h, r], [p, y + h, r], [0, 0], [1, 0], [1, 1], [0, 1]);
    cap(u0, u1, v0, c); cap(u0, u1, d, v1); cap(u0, a, c, d); cap(b, u1, c, d);
  }

  // the volumes above the ground storey: window grid to 2 m under the roof, a plain band, the parapet
  for (const [u0, u1, v0, v1, top, kind] of VOLUMES) {
    const y0 = BASE;
    if (kind === "court") { box(M.windows, u0, u1, v0, v1, y0, top, { top: M.roof, texY0: BASE }); continue; }
    box(M.windows, u0, u1, v0, v1, y0, top - 2.2, { texY0: BASE, bottom: M.soffit });
    box(M.stone, u0, u1, v0, v1, top - 2.2, top, { top: M.roof });
    if (kind !== "main") parapet(u0, u1, v0, v1, top);
  }
  // the main roof's parapets, along its outside walls only (between the towers)
  for (const [u0, u1, v0, v1] of [[W, W + 0.45, -79.5, 75.5], [MAIN_E - 0.45, MAIN_E, -79.5, 73.5], [-30.5, 25.5, N, N + 0.45], [-24.5, 30.5, S - 0.45, S],
    [-12.5, 13.5, -99.95, -99.5], [-12.5, 13.5, -85.5, -85.05], [-12.95, -12.5, -99.5, -85.5], [13.5, 13.95, -99.5, -85.5]])
    box(M.stone, u0, u1, v0, v1, MAIN, MAIN + PARAPET, { top: M.stone });

  // the ground storey: north and south of the passage, east of the undercroft
  const [pv0, pv1, ph] = PASS, [uu0, uu1, uh] = UNDER;
  for (const [v0, v1] of [[N, pv0], [pv1, S]]) {
    box(M.base, uu1, E, v0, v1, 0, BASE, { faces: v0 === N ? "ne" : "se", texY0: 0, texH: BASE });
    wall(M.concrete, uu1, v0, uu1, v1, 0, uh);                                   // the undercroft's east side (facing west)
    box(M.base, uu0, uu0 + 1.5, v0, v1, 0, BASE, { faces: "w", texY0: 0, texH: BASE });   // the Canal St wall
    wall(M.concrete, uu0 + 1.5, v1, uu0 + 1.5, v0, 0, uh);                        // its inside
    box(M.soffit, uu0 + 1.5, uu1, v0, v1, uh, BASE, { bottom: M.soffit, faces: v0 === N ? "n" : "s" });   // the deck over the tracks
  }
  // the passage's sides and its portals' heads (concrete), and the base above the passage on the outside walls
  // (east of the undercroft only: the tracks' bay stays open to the passage)
  wall(M.concrete, uu1, pv0, E, pv0, 0, ph); wall(M.concrete, E, pv1, uu1, pv1, 0, ph);
  box(M.concrete, W - 0.4, W, pv0 - 1, pv1 + 1, ph - 0.9, BASE + 0.8, { faces: "nsw", bottom: M.soffit, top: M.concrete });
  box(M.concrete, E, E + 0.4, pv0 - 1, pv1 + 1, ph - 0.9, BASE + 0.8, { faces: "nse", bottom: M.soffit, top: M.concrete });

  // penthouses: louvred walls, flat roofs
  for (const [u0, u1, v0, v1, y, h] of PENTHOUSES) box(M.louvre, u0, u1, v0, v1, y, y + h, { top: M.mech });

  // the rooftop park: lawn, a ring path and cross paths, planters
  const trunkI = [], canopyI = [];
  if (park) {
    const [a, b, c, d] = PARK, Y = MAIN + 0.3;
    box(M.lawn, a, b, c, d, MAIN, Y, { top: M.lawn, faces: "" });
    const path = (u0, u1, v0, v1) => box(M.path, u0, u1, v0, v1, Y, Y + 0.05, { top: M.path });
    path(a + 3, b - 3, c + 3, c + 6.5); path(a + 3, b - 3, d - 6.5, d - 3);             // the ring
    path(a + 3, a + 6.5, c + 3, d - 3); path(b - 6.5, b - 3, c + 3, d - 3);
    path(-14, -10, c + 6.5, d - 6.5);                                                   // the spine
    for (const v of [-50, 0, 48]) path(a + 6.5, b - 6.5, v - 2, v + 2);                 // three crossings
    // planters along the spine, each with a tree
    for (let k = 0; k < 14; k++) {
      const v = c + 14 + k * 10.6; if (Math.abs(v + 50) < 5 || Math.abs(v) < 5 || Math.abs(v - 48) < 5) continue;
      for (const u of [-20, -4]) { box(M.planter, u - 1.6, u + 1.6, v - 1.6, v + 1.6, Y, Y + 0.7, { top: M.lawn }); trunkI.push([u, Y + 0.7, v, 0.9 + 0.3 * hash(k * 7 + u)]); }
    }
    // the lawn's trees, in loose groves, clear of paths and penthouses
    const clearOf = (u, v) => !PENTHOUSES.some(([u0, u1, v0, v1, y]) => y === MAIN && u > u0 - 3 && u < u1 + 3 && v > v0 - 3 && v < v1 + 3)
      && Math.abs(u + 12) > 4.5 && ![-50, 0, 48].some((q) => Math.abs(v - q) < 4) && u > a + 8 && u < b - 8 && v > c + 8 && v < d - 8;
    for (let k = 0, n = 0; k < 600 && n < 64; k++) {
      const u = a + (b - a) * hash(k * 3 + 1), v = c + (d - c) * hash(k * 3 + 2);
      if (!clearOf(u, v) || hash(Math.floor(u / 14) * 31 + Math.floor(v / 18) * 17) < 0.35) continue;
      if (trunkI.some((t) => Math.hypot(t[0] - u, t[2] - v) < 5)) continue;
      trunkI.push([u, Y, v, 0.8 + 0.5 * hash(k + 77)]); n++;
    }
  }

  for (const [m, B] of buf) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(B.n, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(B.uv, 2));
    const mesh = new THREE.Mesh(g, m); mesh.name = `opo-${m.name.slice(4)}`;
    frame.add(mesh);
  }

  // instanced: pier relief on the window-grid walls, columns under the deck, trees
  const unit = new THREE.BoxGeometry(1, 1, 1); unit.translate(0, 0.5, 0);
  const tmp = new THREE.Object3D();
  const instance = (geo, m, list, name, set) => {
    if (!list.length) return;
    const im = new THREE.InstancedMesh(geo, m, list.length); im.name = name;
    list.forEach((it, i) => { set(it); tmp.updateMatrix(); im.setMatrixAt(i, tmp.matrix); });
    im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere?.(); frame.add(im);
  };
  const piers = [];
  for (const [u0, u1, v0, v1, top, kind] of VOLUMES) {
    if (kind === "court") continue;
    const y1 = top - 2.2, edges = [[u0, v0, u1, v0, 0, -1], [u0, v1, u1, v1, 0, 1], [u0, v0, u0, v1, -1, 0], [u1, v0, u1, v1, 1, 0]];
    for (const [a0, b0, a1, b1, nu, nv] of edges) {
      const L = Math.hypot(a1 - a0, b1 - b0), n = Math.floor(L / (2 * BAY));
      for (let k = 1; k < n; k++) {
        const f = (k * 2 * BAY) / L, u = a0 + (a1 - a0) * f + nu * 0.15, v = b0 + (b1 - b0) * f + nv * 0.15;
        piers.push([u, v, nu !== 0, BASE, y1]);
      }
    }
  }
  instance(unit, M.pier, piers, "opo-piers", ([u, v, alongV, y0, y1]) => {
    tmp.position.set(u, y0, v); tmp.rotation.set(0, 0, 0); tmp.scale.set(alongV ? 0.3 : 0.7, y1 - y0, alongV ? 0.7 : 0.3);
  });
  const cols = [];
  for (let u = uu0 + 6; u < uu1 - 2; u += 9) for (let v = N + 6; v < S - 3; v += 9.5) if (v < pv0 - 1 || v > pv1 + 1) cols.push([u, v]);
  instance(unit, M.concrete, cols, "opo-columns", ([u, v]) => { tmp.position.set(u, 0, v); tmp.rotation.set(0, 0, 0); tmp.scale.set(0.9, uh, 0.9); });
  if (trees && trunkI.length) {
    const trunkGeo = new THREE.CylinderGeometry(0.12, 0.18, 1, 6); trunkGeo.translate(0, 0.5, 0);
    const crownGeo = new THREE.IcosahedronGeometry(1, 1);
    instance(trunkGeo, M.trunk, trunkI, "opo-tree-trunks", ([u, y, v, s]) => { tmp.position.set(u, y, v); tmp.rotation.set(0, 0, 0); tmp.scale.set(s, 2.6 * s, s); });
    instance(crownGeo, M.canopy, trunkI, "opo-tree-crowns", ([u, y, v, s]) => {
      tmp.position.set(u, y + 3.6 * s, v); tmp.rotation.set(0, hash(u * 13 + v) * 3, 0); tmp.scale.set(2.4 * s, 2.0 * s, 2.4 * s);
    });
  }
  return root;
}
