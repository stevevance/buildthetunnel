/*
 * 1000 South Clark, 1000 S Clark St, South Loop, Chicago: a 29-story, 469-unit apartment tower on a parking podium, with
 * townhouses around an entrance court. Hartshorne Plunkard Architecture for JDL Development and iStar Financial; finished in 2016.
 * Made for Chicago Cityscape's Development Map. 37,551 triangles, 30 materials.
 *
 * It replaces OpenStreetMap way 495060000 and its building parts, ways 685517072, 685517073, 685517074 and 685517075.
 *
 * Measured, Cook County's 2025 orthophoto (6.7 cm a pixel; about +-0.4 m): every outline in plan, the running track, terraces, pool
 *   building, green roofs, chiller, vents, court, beds and trees.
 * Measured, 2022 LiDAR (about +-0.3 m, above the street at about 180.5 m NAVD88): podium deck 11.1, stair blocks 14.2 to 14.3, pool
 *   building 14.5, covered passage 14.0, wings 10.9 with frames to 12.0, tower roofs 89.6 and 93.7, penthouse 97.5. CTBUH gives 95.9 m
 *   (315 ft) for the architectural height; the difference is probably its starting grade.
 * From the developer's renderings of 2015: the east and north walls, corner balconies, amenity floor, wings, garage doors, portals,
 *   the pool building's color and the west wall's gray panels with punched windows.
 * From an open photo of 2017: the podium's blue-gray panels and four rows of parking slots at the south-west corner.
 * Assumed: the floor-to-floor height (24 equal floors between 15.6 and 89.6), daylight colors, window sizes on the west wall, its
 *   glazed ends, the podium's west wall, the south wing's fronts (mirrored from the north wing), furniture, plants, light grime.
 * Left out: signs, vehicles, tracks, the dog run's equipment. Sources: 1000-s-clark.md.
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). The street is y = 0. It needs a DOM with <canvas>.
 */
export const SOUTH_CLARK_1000_CENTRE = [-87.631317, 41.8695];
export const SOUTH_CLARK_1000_BBOX = [-87.631722, 41.869081, -87.630671, 41.869902];   // [west, south, east, north]
const KZ = 111070, kx = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);
const project = (origin) => ([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KZ];
// OpenStreetMap way 495060000, the outline the building parts lie within
const OSM_RING = [[-87.6307565,41.8691738],[-87.6310066,41.8691742],[-87.6311658,41.869168],[-87.6312326,41.8691672],[-87.6313655,41.8691656],[-87.6314164,41.869165],[-87.6317195,41.8691614],[-87.6317241,41.8693734],[-87.631734,41.8698274],[-87.6307683,41.869839],[-87.6307658,41.8697251],[-87.6310097,41.8697222],[-87.6310063,41.8693041],[-87.6307561,41.8693037],[-87.6307565,41.8691738]];

// The basemap buildings this model replaces, as closed rings [x, z, x, z, ...] in local meters round origin
export function southClark1000BuildingFootprints(origin = SOUTH_CLARK_1000_CENTRE) {
  return [OSM_RING.flatMap((p) => project(origin)(p).map((n) => +n.toFixed(2)))];
}
export const southClark1000Site = southClark1000BuildingFootprints;

/*
 * The building's own axes: u east along its short side, v south along its long side. They are turned 0.013 radians from true
 * north, and (0, 0) is 6 m east and 2 m south of the center. px() turns a pixel of the 2025 aerial crop into [u, v].
 */
const TURN = 0.013, SHIFT = [6, 2];
const px = (x, y) => [(x - 990 - 0.02 * (y - 930)) / 15, (y - 930 + 0.02 * (x - 990)) / 15];

// Heights (LiDAR, except AMENITY and FLOOR)
const DECK = 11.1, AMENITY = 15.6, EAST_ROOF = 89.6, WEST_ROOF = 93.7, PENTHOUSE = 97.5, WING = 10.9, FLOORS = 24;
const FLOOR = (EAST_ROOF - AMENITY) / FLOORS;
// The tower in plan: the west slab and the east slab
const W0 = -2.5, W1 = 8.1, WN = -34.0, WS = 33.3, E0 = 6.8, E1 = 19.6, EN = -38.9, ES = 36.5;
const NOTCH_U = 17.0, NOTCH_V = 4.5;             // the corner balconies' recess

const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };

export function buildSouthClark1000({ THREE, origin = SOUTH_CLARK_1000_CENTRE } = {}) {
  const rnd = seeded(1000);
  // ---------- textures, painted in code; each covers a set number of meters ----------
  const paint = (w, h, mw, mh, draw, offY = 0) => {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    t.repeat.set(1 / mw, 1 / mh); t.offset.y = offY; return t;
  };
  const speckle = (c, w, h, cols, n, size) => { for (let i = 0; i < n; i++) { c.fillStyle = cols[Math.floor(rnd() * cols.length)]; const s = 1 + rnd() * size; c.fillRect(rnd() * w, rnd() * h, s, s); } };
  /*
   * Window wall: 16 panes of 1.5 m by 8 floors. Panes differ in tone, some with pale blinds part of the way down, and each has a
   * thin mullion. The texture starts at the first apartment floor.
   */
  const windowWall = (base, blind) => (c, w, h) => {
    const pw = w / 16, fh = h / 8;
    for (let f = 0; f < 8; f++) {
      let tone = 0, shade = 0;
      for (let i = 0; i < 16; i++) {
        if (i % 3 === 0 || rnd() < 0.2) { tone = rnd() * 26 - 13; shade = rnd() < 0.42 ? 0.25 + rnd() * 0.55 : 0; }
        const y = f * fh, k = (v) => Math.round(v + tone);
        const g = c.createLinearGradient(0, y, 0, y + fh); g.addColorStop(0, "rgb(" + base.map((v) => k(v + 14)).join(",") + ")"); g.addColorStop(1, "rgb(" + base.map((v) => k(v - 12)).join(",") + ")");
        c.fillStyle = g; c.fillRect(i * pw, y, pw + 1, fh + 1);
        if (shade) { c.fillStyle = blind; c.fillRect(i * pw, y, pw + 1, fh * shade); }
        c.fillStyle = "rgba(38,43,48,0.85)"; c.fillRect(i * pw, y, 3, fh);
      }
    }
  };
  const FH8 = FLOOR * 8, off = -((AMENITY / FH8) % 1);
  const T = {
    glass: paint(1024, 1024, 24, FH8, windowWall([140, 160, 173], "rgba(208,214,214,0.62)"), off),
    podium: paint(512, 512, 12, 12, (c, w, h) => {
      c.fillStyle = "#828e9a"; c.fillRect(0, 0, w, h);
      for (let y = 0; y < 8; y++) for (let x = 0; x < 2; x++) { c.fillStyle = "rgba(" + (rnd() < 0.5 ? "255,255,255," : "30,36,44,") + (rnd() * 0.05).toFixed(3) + ")"; c.fillRect((x * w) / 2, (y * h) / 8, w / 2, h / 8); }
      for (let i = 0; i < 26; i++) { const x = rnd() * w, g = c.createLinearGradient(0, 0, 0, h * 0.5); g.addColorStop(0, "rgba(45,48,52,0.12)"); g.addColorStop(1, "rgba(45,48,52,0)"); c.fillStyle = g; c.fillRect(x, 0, 3 + rnd() * 9, h * 0.5); }
      c.fillStyle = "rgba(50,58,68,0.55)"; for (let y = 0; y < 8; y++) c.fillRect(0, (y * h) / 8, w, 2); c.fillRect(0, 0, 2, h); c.fillRect(w / 2, 0, 2, h);
    }),
    panel: paint(512, 512, 6, 6, (c, w, h) => {
      c.fillStyle = "#8b9298"; c.fillRect(0, 0, w, h);
      for (let y = 0; y < 10; y++) { c.fillStyle = "rgba(255,255,255," + (rnd() * 0.07).toFixed(3) + ")"; c.fillRect(0, (y * h) / 10, w, h / 10); c.fillStyle = "rgba(52,58,64,0.6)"; c.fillRect(0, (y * h) / 10, w, 3); c.fillRect(((y % 2) * 0.5 + 0.2) * w, (y * h) / 10, 3, h / 10); }
    }),
    towerPanel: paint(256, 256, 6, 6, (c, w, h) => { c.fillStyle = "#777d82"; c.fillRect(0, 0, w, h); speckle(c, w, h, ["rgba(255,255,255,0.05)", "rgba(20,24,28,0.06)"], 700, 4); }),
    brick: paint(512, 512, 2.4, 2.4, (c, w, h) => {
      c.fillStyle = "#2a2827"; c.fillRect(0, 0, w, h); const bh = h / 32, bw = w / 12;
      for (let r = 0; r < 32; r++) for (let i = -1; i < 12; i++) { const v = 48 + Math.round(rnd() * 22); c.fillStyle = "rgb(" + (v + 4) + "," + v + "," + (v - 2) + ")"; c.fillRect(i * bw + (r % 2) * bw * 0.5 + 1, r * bh + 1, bw - 2, bh - 2); }
    }),
    sedum: paint(1024, 1024, 16, 16, (c, w, h) => {
      c.fillStyle = "#7c8a42"; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) { const x = rnd() * w, y = rnd() * h, r = 40 + rnd() * 110; const col = rnd() < 0.36 ? "142,98,62" : rnd() < 0.5 ? "98,122,50" : "150,154,92";
        for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); g.addColorStop(0, "rgba(" + col + ",0.42)"); g.addColorStop(1, "rgba(" + col + ",0)"); c.fillStyle = g; c.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } }
      speckle(c, w, h, ["rgba(70,92,34,0.5)", "rgba(166,172,104,0.45)", "rgba(136,84,58,0.4)", "rgba(200,196,160,0.35)"], 16000, 4);
    }),
    paver: paint(512, 512, 4.8, 4.8, (c, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const v = 168 + Math.round(rnd() * 20); c.fillStyle = "rgb(" + v + "," + (v - 1) + "," + (v - 5) + ")"; c.fillRect(x * 64, y * 64, 64, 64); } c.fillStyle = "rgba(96,96,94,0.65)"; for (let i = 0; i < 8; i++) { c.fillRect(i * 64, 0, 2, h); c.fillRect(0, i * 64, w, 2); } }),
    gravel: paint(512, 512, 6, 6, (c, w, h) => { c.fillStyle = "#b3aea1"; c.fillRect(0, 0, w, h); speckle(c, w, h, ["#cfcabd", "#9a958a", "#bdb6a6", "#8b877e"], 9000, 4); }),
    concrete: paint(512, 512, 12, 12, (c, w, h) => { c.fillStyle = "#c3bfb4"; c.fillRect(0, 0, w, h); speckle(c, w, h, ["rgba(255,255,255,0.10)", "rgba(80,76,68,0.09)"], 2600, 7); c.fillStyle = "rgba(110,106,98,0.5)"; for (let i = 0; i < 4; i++) { c.fillRect((i * w) / 4, 0, 2, h); c.fillRect(0, (i * h) / 4, w, 2); } }),
  };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o });
  const M = {
    glass: mat("#ffffff", { map: T.glass, roughness: 0.55, metalness: 0.05 }), podium: mat("#ffffff", { map: T.podium }), panel: mat("#ffffff", { map: T.panel }),
    towerPanel: mat("#ffffff", { map: T.towerPanel }), brick: mat("#ffffff", { map: T.brick }), sedum: mat("#ffffff", { map: T.sedum, roughness: 1 }), paver: mat("#ffffff", { map: T.paver }),
    gravel: mat("#ffffff", { map: T.gravel, roughness: 1 }), concrete: mat("#ffffff", { map: T.concrete }),
    band: mat("#2b2f33", { roughness: 0.6 }), dark: mat("#17191b", { roughness: 0.9 }), pane: mat("#6f8796", { roughness: 0.55 }), brown: mat("#613f31", { roughness: 0.7 }), cream: mat("#cfc6b2"), pale: mat("#d6d5cf"),
    tan: mat("#c79c80"), track: mat("#9c4a34", { roughness: 1 }), drive: mat("#aaa79f"), door: mat("#6a6e70"), water: mat("#9cc3d2", { roughness: 0.5 }), rail: mat("#a9c0c8", { roughness: 0.5, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false }),
    white: mat("#ecece8"), metal: mat("#9aa0a3", { roughness: 0.6, metalness: 0.15 }), red: mat("#c4513f"), wood: mat("#85796a"), hedge: mat("#4f6a35", { roughness: 1 }), soil: mat("#5a4c3b", { roughness: 1 }), leaf: mat("#5e7d3a", { roughness: 1 }), turf: mat("#5f8a4c", { roughness: 1 }), trunk: mat("#5b4a3a", { roughness: 1 }),
  };
  // ---------- geometry: everything is merged into one mesh per material ----------
  const buckets = {};
  const bucket = (m) => (buckets[m] ??= { pos: [], nor: [], uv: [], idx: [] });
  // one flat four-cornered face; the texture's coordinates are meters along the wall (or the roof)
  const quad = (m, p, n) => {
    const b = bucket(m), o = b.pos.length / 3;
    for (const q of p) { b.pos.push(...q); b.nor.push(...n); b.uv.push(...(n[1] ? [q[0], -q[2]] : n[0] ? [-n[0] * q[2], q[1]] : [n[2] * q[0], q[1]])); }
    b.idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  };
  // an upright box from (u0, v0) to (u1, v1); top: another material for its top; no underside when it stands on something
  const box = (m, u0, u1, y0, y1, v0, v1, { top = m, under = false } = {}) => {
    quad(m, [[u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]], [0, 0, 1]); quad(m, [[u1, y0, v0], [u0, y0, v0], [u0, y1, v0], [u1, y1, v0]], [0, 0, -1]);
    quad(m, [[u1, y0, v1], [u1, y0, v0], [u1, y1, v0], [u1, y1, v1]], [1, 0, 0]); quad(m, [[u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]], [-1, 0, 0]);
    if (top) quad(top, [[u0, y1, v1], [u1, y1, v1], [u1, y1, v0], [u0, y1, v0]], [0, 1, 0]);
    if (under) quad(under === true ? m : under, [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]], [0, -1, 0]);
  };
  // the same, from two opposite corners in aerial pixels
  const rect = (x0, y0, x1, y1) => { const xm = (x0 + x1) / 2, ym = (y0 + y1) / 2; return [px(x0, ym)[0], px(x1, ym)[0], px(xm, y0)[1], px(xm, y1)[1]]; };
  const slab = (m, r, y0, y1, o) => { const [u0, u1, v0, v1] = rect(...r); box(m, u0, u1, y0, y1, v0, v1, o); };
  // a flat-topped shape with any outline, [u, v] corners
  const prism = (m, pts, y0, y1) => {
    const area = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0), P = area > 0 ? pts.slice() : pts.slice().reverse();
    const b = bucket(m); let o = b.pos.length / 3;
    P.forEach(([u, v]) => { b.pos.push(u, y1, v); b.nor.push(0, 1, 0); b.uv.push(u, -v); });
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(P.map(([u, v]) => new THREE.Vector2(u, v)), [])) {
      const [a, c, d] = [P[i], P[j], P[k]], up = (c[0] - a[0]) * (d[1] - a[1]) - (c[1] - a[1]) * (d[0] - a[0]) < 0; b.idx.push(...(up ? [o + i, o + j, o + k] : [o + i, o + k, o + j]));
    }
    P.forEach((p, i) => {
      const q = P[(i + 1) % P.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [(q[1] - p[1]) / l, 0, -(q[0] - p[0]) / l]; o = b.pos.length / 3;
      b.pos.push(p[0], y0, p[1], q[0], y0, q[1], q[0], y1, q[1], p[0], y1, p[1]); for (let k = 0; k < 4; k++) b.nor.push(...n); b.uv.push(0, y0, l, y0, l, y1, 0, y1); b.idx.push(o, o + 2, o + 1, o, o + 3, o + 2);
    });
  };
  const outline = (list) => list.map(([x, y]) => px(x, y));
  // a round post, vent or fan
  const drum = (m, u, v, r, y0, y1, seg = 12) => prism(m, Array.from({ length: seg }, (_, i) => [u + r * Math.cos((i / seg) * 2 * Math.PI), v + r * Math.sin((i / seg) * 2 * Math.PI)]), y0, y1);
  /*
   * A piece on a wall. face is "e", "w", "n" or "s"; plane is the wall's own line; a0 to a1 runs along the wall; d0 to d1 is how
   * far it stands out from the wall.
   */
  const on = (m, face, plane, a0, a1, y0, y1, d0, d1, o) => {
    const s = face === "e" || face === "s" ? 1 : -1, p = plane + s * d0, q = plane + s * d1, lo = Math.min(p, q), hi = Math.max(p, q);
    if (face === "e" || face === "w") box(m, lo, hi, y0, y1, a0, a1, o); else box(m, a0, a1, y0, y1, lo, hi, o);
  };
  // a window: a dark frame, its glass, a mullion every 1.1 m or so and crossbars at the given heights
  const win = (face, plane, a0, a1, y0, y1, bars = [], d = 0.16) => {
    on("band", face, plane, a0, a1, y0, y1, d - 0.1, d + 0.06, { under: true }); on("pane", face, plane, a0 + 0.1, a1 - 0.1, y0 + 0.1, y1 - 0.1, d - 0.05, d + 0.12);
    const n = Math.max(1, Math.round((a1 - a0) / 1.1)); for (let i = 1; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n; on("band", face, plane, a - 0.04, a + 0.04, y0 + 0.05, y1 - 0.05, d, d + 0.18); }
    for (const y of bars) on("band", face, plane, a0 + 0.05, a1 - 0.05, y - 0.12, y + 0.12, d, d + 0.24, { under: true });
  };
  // a bronze-brown frame standing out from the wall round a tall window
  const framed = (face, plane, a0, a1, y0, y1, out, bars, w = 0.5) => {
    on("brown", face, plane, a0, a0 + w, y0, y1, -0.2, out, { under: true }); on("brown", face, plane, a1 - w, a1, y0, y1, -0.2, out, { under: true }); on("brown", face, plane, a0 + w, a1 - w, y1 - w, y1, -0.2, out, { under: true });
    if (y0 > 1) on("brown", face, plane, a0 + w, a1 - w, y0, y0 + w * 0.6, -0.2, out, { under: true });
    win(face, plane, a0 + w, a1 - w, y0 > 1 ? y0 + w * 0.6 : 0.35, y1 - w, bars, 0.18);
  };

  // ======== the podium: four parking levels, a dark core behind precast bands ========
  const P0 = -38.7, PN = -37.4, PS = 36.6, WALL = 0.45, TOP = 12.0;
  box("dark", P0 + 1, W0 - 0.5, 0, DECK - 0.4, PN + 1, PS - 1, { top: null });
  box("gravel", P0 + WALL - 0.05, W0 + 0.6, DECK - 0.3, DECK, PN + WALL - 0.05, PS - WALL + 0.05);
  box("podium", W0 - 0.5, W0 + 0.06, 0, TOP - 0.06, PN + 0.06, WN + 0.7);        // the podium's end wall at its north-east corner
  // the slots between the bands, from the 2017 photo; the bands run between the solid pieces a0 and a1
  const SLOTS = [[1.0, 2.5], [3.9, 5.1], [6.4, 7.7], [9.0, 10.4]];
  const parkingWall = (face, plane, lo, hi, a0, a1) => {
    on("podium", face, plane, lo, a0, 0, TOP, -WALL, 0); on("podium", face, plane, a1, hi, 0, TOP, -WALL, 0);
    let y = 0; for (const [s0, s1] of [...SLOTS, [TOP, TOP]]) { on("podium", face, plane, a0, a1, y, s0, -WALL, 0, { under: y > 0 }); y = s1; }
    const n = Math.round((a1 - a0) / 8.5); for (let i = 1; i < n; i++) { const a = a0 + ((a1 - a0) * i) / n; on("podium", face, plane, a - 0.3, a + 0.3, 0.5, TOP - 0.6, -1.0, -0.12); }
  };
  parkingWall("w", P0, PN + WALL, PS - WALL, -31, 30);
  parkingWall("n", PN, P0, W0, -31.4, -12);
  parkingWall("s", PS, P0, W0, -30.0, -17.5);
  // the garage's way in from the south: two doors (their place from the aerial's driveway)
  for (const a of [-14.6, -10.6]) { on("dark", "s", PS, a, a + 3.4, 0, 3.4, -0.2, 0.06); on("door", "s", PS, a + 0.12, a + 3.28, 0.05, 3.25, 0, 0.12); }
  on("pane", "n", PN, -10.6, -4.2, 9.2, 10.2, -0.2, 0.05); for (let i = 1; i < 6; i++) on("podium", "n", PN, -10.6 + i * 1.07 - 0.1, -10.6 + i * 1.07 + 0.1, 9.1, 10.3, -0.1, 0.11);
  // stair blocks at the two west corners
  slab("podium", [402, 380, 501, 437], DECK - 0.2, 14.3, { top: "gravel" }); slab("podium", [422, 1431, 519, 1487], DECK - 0.2, 14.2, { top: "gravel" });

  // ======== the podium's deck ========
  /*
   * The running track's middle line, in aerial pixels, smoothed with a Catmull-Rom curve so its bends have no corners.
   */
  const trackPts = outline([[936, 418], [740, 430], [588, 446], [524, 471], [481, 521], [461, 600], [462, 900], [467, 1225], [484, 1302], [526, 1363], [594, 1399], [760, 1410], [950, 1422]]);
  const curve = new THREE.CatmullRomCurve3(trackPts.map(([u, v]) => new THREE.Vector3(u, 0, v)), false, "centripetal").getPoints(120).map((p) => [p.x, p.z]);
  const side = (d) => curve.map((p, i) => { const a = curve[Math.max(0, i - 1)], b = curve[Math.min(curve.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] + ((b[1] - a[1]) / l) * d, p[1] - ((b[0] - a[0]) / l) * d]; });
  prism("track", [...side(-0.68), ...side(0.68).reverse()], DECK - 0.05, DECK + 0.13);
  prism("sedum", curve, DECK - 0.05, DECK + 0.06);
  // paved terraces, each a little apart in height so their tops never share a plane
  const Y1 = DECK + 0.19, Y2 = DECK + 0.25;
  slab("paver", [542, 497, 706, 731], DECK, Y1); slab("paver", [553, 1113, 718, 1351], DECK, Y1);
  slab("paver", [713, 742, 941, 892], DECK, Y1); slab("paver", [716, 949, 949, 1096], DECK, Y1);
  prism("paver", outline([[762, 490], [823, 468], [885, 490], [888, 682], [843, 707], [843, 750], [811, 750], [811, 707], [765, 682]]), DECK, Y2);
  prism("paver", outline([[774, 1162], [820, 1145], [820, 1088], [849, 1088], [849, 1143], [894, 1165], [901, 1350], [839, 1373], [779, 1350]]), DECK, Y2);
  slab("paver", [700, 541, 768, 571], DECK, Y2 + 0.06); slab("paver", [712, 1271, 784, 1300], DECK, Y2 + 0.06);
  slab("pale", [505, 409, 570, 440], DECK, DECK + 0.3); slab("pale", [522, 1405, 586, 1454], DECK, DECK + 0.3);
  // the hot tub, set in a pale curb
  slab("pale", [596, 601, 654, 682], DECK, Y1 + 0.4); slab("water", [602, 607, 648, 676], DECK, Y1 + 0.46);
  // the pool building: tan walls, tall windows on its ends and long sides, a green roof with a pale border
  const pool = rect(546, 733, 712, 1111), [pu0, pu1, pv0, pv1] = pool;
  box("tan", pu0, pu1, DECK - 0.1, 14.5, pv0, pv1, { top: "paver" }); box("tan", pu0 - 0.12, pu1 + 0.12, 14.1, 14.75, pv0 - 0.12, pv0 + 0.25, { under: true }); box("tan", pu0 - 0.12, pu1 + 0.12, 14.1, 14.75, pv1 - 0.25, pv1 + 0.12, { under: true });
  box("tan", pu0 - 0.12, pu0 + 0.25, 14.1, 14.75, pv0 + 0.25, pv1 - 0.25, { under: true }); box("tan", pu1 - 0.25, pu1 + 0.12, 14.1, 14.75, pv0 + 0.25, pv1 - 0.25, { under: true });
  slab("sedum", [568, 757, 691, 1094], 14.4, 14.62);
  for (let i = 0; i < 5; i++) { const a = pv0 + 1.2 + i * 4.75; win("w", pu0, a, a + 3.6, 11.5, 13.7); win("e", pu1, a, a + 3.6, 11.5, 13.7); }
  for (const [f, p] of [["n", pv0], ["s", pv1]]) { win(f, p, pu0 + 1, pu0 + 5, 11.5, 13.7); win(f, p, pu0 + 6, pu0 + 10, 11.5, 13.7); }
  // the covered passage from the pool building to the tower: gray piers, a planted roof
  { const [a0, a1, b0, b1] = rect(713, 894, 943, 947); box("panel", a0, a1, 13.4, 14.0, b0, b1, { top: "pale", under: true }); box("sedum", a0 + 0.4, a1 - 0.4, 13.9, 14.12, b0 + 0.4, b1 - 0.4);
    for (let i = 0; i < 9; i++) { const a = a0 + 0.15 + ((a1 - a0 - 0.9) * i) / 8; box("panel", a, a + 0.6, DECK, 13.45, b0 + 0.12, b0 + 0.5); box("panel", a, a + 0.6, DECK, 13.45, b1 - 0.5, b1 - 0.12); } }
  // furniture: sun loungers, tables with chairs, a kitchen counter (kinds and places from the aerial, sizes assumed)
  const lounge = (x, y, along = false) => { const [u, v] = px(x, y); box("white", u - (along ? 0.35 : 0.95), u + (along ? 0.35 : 0.95), Y1 - 0.05, Y1 + 0.38, v - (along ? 0.95 : 0.35), v + (along ? 0.95 : 0.35)); };
  for (const y of [555, 582, 632, 662, 692]) { lounge(562, y); lounge(688, y - 6); }
  for (const y of [1165, 1186, 1212, 1236, 1262, 1290]) { lounge(572, y); lounge(697, y - 4); lounge(637, y - 12); }
  for (const x of [614, 635, 656, 677, 698]) lounge(x, 1331, true);
  const chairs = (x, y, n, r) => { const [u, v] = px(x, y); drum("dark", u, v, r * 0.55, Y1 - 0.05, Y1 + 0.5, 10); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI, cu = u + r * Math.cos(a), cv = v + r * Math.sin(a); box("white", cu - 0.3, cu + 0.3, Y1 - 0.05, Y1 + 0.45, cv - 0.3, cv + 0.3); } };
  chairs(777, 820, 8, 1.7); chairs(781, 1020, 8, 1.7);
  { const [u, v] = px(836, 1312); box("dark", u - 2.2, u + 2.2, Y2 - 0.05, Y2 + 0.75, v - 0.5, v + 0.5); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) box("white", u - 1.95 + i * 0.85, u - 1.45 + i * 0.85, Y2 - 0.05, Y2 + 0.45, v + s * 0.95 - 0.25, v + s * 0.95 + 0.25); }
  { const [u, v] = px(836, 517); box("wood", u - 2.2, u + 2.2, Y2 - 0.05, Y2 + 0.9, v - 0.45, v + 0.45); for (let i = 0; i < 6; i++) box("white", u - 2.1 + i * 0.75, u - 1.7 + i * 0.75, Y2 - 0.05, Y2 + 0.6, v + 1.1, v + 1.5); }
  for (const [x, y] of [[797, 1188], [797, 1208], [797, 1228], [786, 628], [800, 628], [866, 575], [872, 612], [868, 650]]) { const [u, v] = px(x, y); box("wood", u - 0.7, u + 0.7, Y2 - 0.05, Y2 + 0.4, v - 0.4, v + 0.4); }

  // ======== the base under the tower and the court's west wall ========
  const BE = 19.3;
  box("podium", W0 - 0.2, E0 + 0.5, 0, DECK - 0.05, WN + 0.5, PS - 0.1, { top: null });
  box("podium", E0, BE, 0, DECK, EN + 0.5, ES - 0.1, { top: "paver" });
  // black brick below, gray panels above, a pale coping
  on("brick", "e", BE, -26.0, 22.4, 0, 7.4, -0.1, 0.1); on("panel", "e", BE, -26.0, 22.4, 7.4, 11.5, -0.1, 0.05); on("band", "e", BE, -26.0, 22.4, 11.4, 11.62, -0.13, 0.2);
  // three portals, at the aerial's three brown frames: townhouse bays north and south, and the taller entrance in the middle
  framed("e", BE, -20.6, -10.9, 0, 11.9, 1.1, [3.6, 7.4]); framed("e", BE, 13.0, 18.7, 0, 8.2, 1.1, [3.8]);
  framed("e", BE, -6.3, 3.4, 0, 8.6, 1.3, [3.4, 5.6], 1.1);
  on("band", "e", BE, -5.4, 2.5, 3.2, 3.45, 0, 2.6, { under: true }); on("dark", "e", BE, -2.9, 0, 0.1, 3.0, 0.1, 0.42);
  for (const [a, b] of [[-9.6, -7.6], [4.6, 6.4], [8.2, 10.8], [19.6, 21.4]]) { win("e", BE, a, b, 1.0, 3.3); win("e", BE, a, b, 4.4, 6.9); win("e", BE, a, b, 8.2, 10.7); }
  for (const [a, b] of [[-5.6, -3.4], [-2.6, -0.4], [0.6, 2.8], [13.6, 15.4], [16.4, 18.2]]) win("e", BE, a, b, 9.0, 10.9);
  win("e", BE, -25.2, -22.0, 1.0, 10.4, [3.6, 7.4]);

  // ======== the tower ========
  // the amenity floor: glass set back from the edge, pale round columns, a dark soffit
  box("glass", W1 - 0.2, E1 - 2.4, DECK - 0.05, AMENITY - 0.05, EN + 2.4, ES - 2.4, { top: null });
  for (let i = 0; i <= 9; i++) { const v = EN + 1.2 + ((ES - EN - 2.4) * i) / 9; drum("pale", E1 - 1.1, v, 0.38, DECK - 0.05, AMENITY + 0.02, 14); }
  for (const v of [EN + 1.1, ES - 1.1]) for (const u of [8.6, 13.4]) drum("pale", u, v, 0.38, v < 0 ? DECK - 0.05 : DECK - 0.05, AMENITY + 0.02, 14);
  for (let y = 0; y < 26; y++) { const v = EN + 4 + y * 2.7; if (v < ES - 4) box("band", E1 - 2.45, E1 - 2.3, DECK, AMENITY - 0.05, v - 0.05, v + 0.05); }
  // the glass bodies: the west slab, the east slab's inner part, and its outer 2.6 m, which stops short of both corners
  box("glass", W0, W1, DECK - 0.05, EAST_ROOF, WN, WS, { top: null });
  box("glass", E0, NOTCH_U, AMENITY, EAST_ROOF, EN, ES, { top: null, under: "band" });
  box("glass", NOTCH_U - 0.1, E1, AMENITY, EAST_ROOF, EN + NOTCH_V, ES - NOTCH_V, { top: null, under: "band" });
  /*
   * A glazed wall's dark lines: a band at every floor, black verticals that shift half a bay from one floor to the next, and a
   * thin sill line in every other bay.
   */
  const glazed = (face, plane, a0, a1, bay, floors = FLOORS) => {
    for (let f = 0; f <= floors; f++) { const y = AMENITY + f * FLOOR; on("band", face, plane, a0, a1, y - (f ? 0.2 : 0.35), y + 0.2, -0.1, 0.16, { under: true }); }
    const n = Math.max(1, Math.round((a1 - a0) / bay)), w = (a1 - a0) / n;
    for (let f = 0; f < floors; f++) {
      const y = AMENITY + f * FLOOR, shift = f % 2 ? 0.5 : 0;
      for (let i = 0; i <= n; i++) { const a = a0 + (i + shift) * w; if (a > a0 + 0.2 && a < a1 - 0.2) on("band", face, plane, a - 0.09, a + 0.09, y + 0.15, y + FLOOR - 0.15, -0.1, 0.12, { top: null }); if ((i + f) % 2 === 0) { const s0 = Math.max(a0, a), s1 = Math.min(a1, a + w); if (s1 - s0 > 0.6) on("band", face, plane, s0, s1, y + 0.92, y + 1.0, -0.05, 0.08, { under: true }); } }
    }
  };
  glazed("e", E1, EN + NOTCH_V, ES - NOTCH_V, 8.3); glazed("n", EN, E0, NOTCH_U, 5.1); glazed("s", ES, E0, NOTCH_U, 5.1);
  glazed("w", E0, EN, WN - 0.06, 5); glazed("w", E0, WS + 0.06, ES, 3.5); glazed("n", WN, W0, E0, 4.6); glazed("s", WS, W0, E0, 4.6);
  // the corner balconies: a slab at each floor filling the notch, glass rails, and a frame at the roof
  for (const s of [-1, 1]) {
    const out = s < 0 ? EN : ES, inn = out - s * NOTCH_V, lo = Math.min(out, inn), hi = Math.max(out, inn);
    for (let f = 0; f <= FLOORS; f++) {
      const y = AMENITY + f * FLOOR; box("pale", NOTCH_U - 0.05, E1 + 0.14, y - 0.2, y + 0.06, s < 0 ? lo - 0.14 : lo + 0.05, s < 0 ? hi - 0.05 : hi + 0.14, { under: true });
      if (f === FLOORS) continue;
      const v = out + s * 0.06; quad("rail", [[E1 + 0.06, y + 0.06, lo], [E1 + 0.06, y + 0.06, hi], [E1 + 0.06, y + 1.12, hi], [E1 + 0.06, y + 1.12, lo]], [1, 0, 0]); quad("rail", [[NOTCH_U, y + 0.06, v], [E1, y + 0.06, v], [E1, y + 1.12, v], [NOTCH_U, y + 1.12, v]], [0, 0, s]);
      box("metal", E1 + 0.02, E1 + 0.1, y + 1.12, y + 1.18, lo, hi, { under: true }); box("metal", NOTCH_U, E1, y + 1.13, y + 1.19, v - 0.04, v + 0.04, { under: true });
    }
  }
  /*
   * The west wall: gray panels with tall punched windows between v = -22 and 21; the ends are glazed. Piers and spandrels stand in
   * front of the glass body, so the windows are real recesses.
   */
  const G0 = -22, G1 = 21.4, bays = 13, bw = (G1 - G0) / bays;
  for (let i = 0; i <= bays; i++) { const a = G0 + i * bw; on("towerPanel", "w", W0, a - (i ? 0.55 : 0), a + (i < bays ? 0.55 : 0), DECK, WEST_ROOF + 0.38, -0.1, 0.34); }
  for (let f = 0; f <= FLOORS; f++) { const y = AMENITY + f * FLOOR; on("towerPanel", "w", W0, G0 + 0.1, G1 - 0.1, y - 0.55, y + 0.4, -0.1, 0.27, { under: true }); }
  on("towerPanel", "w", W0, G0 + 0.1, G1 - 0.1, WEST_ROOF - 0.7, WEST_ROOF + 0.24, -0.1, 0.27, { under: true });
  for (let f = 0; f < FLOORS; f++) for (let i = 0; i < bays; i++) { const a = G0 + (i + 0.5) * bw + (f % 2 ? 0.28 : -0.28), y = AMENITY + f * FLOOR; on("band", "w", W0, a - 0.05, a + 0.05, y + 0.4, y + FLOOR - 0.55, -0.05, 0.09, { top: null }); }
  glazed("w", W0, WN, G0, 6); glazed("w", W0, G1, WS, 6);

  // ======== the tower's roofs ========
  // a roof: pavers, a raised rim, and a green bed; r and g are the roof and its bed in aerial pixels
  const rim = (m, u0, u1, v0, v1, y0, y1, t = 0.3) => { box(m, u0, u1, y0, y1, v0, v0 + t); box(m, u0, u1, y0, y1, v1 - t, v1); box(m, u0, u0 + t, y0, y1, v0 + t, v1 - t); box(m, u1 - t, u1, y0, y1, v0 + t, v1 - t); };
  box("paver", E0 + 0.1, NOTCH_U - 0.06, EAST_ROOF - 0.3, EAST_ROOF, EN + 0.1, ES - 0.1); box("paver", NOTCH_U - 0.12, E1 - 0.05, EAST_ROOF - 0.35, EAST_ROOF - 0.06, EN + NOTCH_V + 0.1, ES - NOTCH_V - 0.1);
  // the east edge: a dark coping with a glass rail above it
  const edge = (u0, u1, v0, v1) => box("band", u0, u1, EAST_ROOF - 0.1, EAST_ROOF + 0.42, v0, v1);
  edge(E1 - 0.25, E1 + 0.17, EN + NOTCH_V, ES - NOTCH_V); edge(E0 - 0.1, E1 + 0.17, EN - 0.17, EN + 0.2); edge(E0 - 0.1, E1 + 0.17, ES - 0.2, ES + 0.17); edge(E1 - 0.2, E1 + 0.16, EN + 0.2, EN + NOTCH_V); edge(E1 - 0.2, E1 + 0.16, ES - NOTCH_V, ES - 0.2);
  edge(E0 - 0.12, E0 + 0.25, EN + 0.2, WN); edge(E0 - 0.12, E0 + 0.25, WS, ES - 0.2);
  quad("rail", [[E1 - 0.04, EAST_ROOF + 0.42, ES], [E1 - 0.04, EAST_ROOF + 0.42, EN], [E1 - 0.04, EAST_ROOF + 1.35, EN], [E1 - 0.04, EAST_ROOF + 1.35, ES]], [1, 0, 0]);
  for (const v of [EN, ES]) quad("rail", [[E0, EAST_ROOF + 0.42, v], [E1, EAST_ROOF + 0.42, v], [E1, EAST_ROOF + 1.35, v], [E0, EAST_ROOF + 1.35, v]], [0, 0, Math.sign(v)]);
  // the 29th floor: apartments at the north and south ends of the west slab, the lounge behind the roof terrace, and the penthouse
  const upper = (r, y, bed, m = "towerPanel") => {
    const [u0, u1, v0, v1] = r; box(m, u0, u1, EAST_ROOF - 0.1, y, v0, v1, { top: "paver" }); rim("pale", u0 - 0.06, u1 + 0.06, v0 - 0.06, v1 + 0.06, y - 0.35, y + 0.3); if (bed) slab("sedum", bed, y - 0.1, y + 0.12);
  };
  const nBlock = [W0, W1, WN, px(1025, 621)[1]], pent = [W0, W1 + 0.2, px(1025, 621)[1], px(1030, 1056)[1]], sBlock = [W0, W1, px(1030, 1154)[1], WS], lounge29 = [W1 - 0.2, px(1171, 900)[0], px(1140, 692)[1], px(1140, 1131)[1]];
  upper(nBlock, WEST_ROOF, [967, 441, 1090, 612]); upper(pent, PENTHOUSE, [973, 651, 1090, 1043]); upper(sBlock, WEST_ROOF, [999, 1162, 1107, 1414]); upper(lounge29, WEST_ROOF - 0.12, [1121, 700, 1163, 1121]);
  win("n", WN, W0 + 0.8, W1 - 0.8, 90.2, 93.0); win("s", WS, W0 + 3.2, W1 - 0.8, 90.2, 93.0); win("e", W1, nBlock[2] + 1, nBlock[3] - 1, 90.3, 92.9); win("e", W1, sBlock[2] + 1.5, sBlock[3] - 1, 90.3, 92.9);
  win("e", lounge29[1], lounge29[2] + 0.8, lounge29[3] - 0.8, 90.0, 93.0);
  for (let i = 0; i < 9; i++) on("band", "w", W0, pent[2] + 1.3 + i * 3.1, pent[2] + 2.9 + i * 3.1, 94.8, 96.4, -0.05, 0.08);       // louvers (assumed)
  // the chiller in its well: a walled pit, a pale cabinet, four fans in a row
  { const [u0, u1, v0, v1] = [W0, W1, pent[3], sBlock[2]]; box("dark", u0 + 0.1, u1 - 0.1, EAST_ROOF - 0.2, EAST_ROOF + 0.5, v0 - 0.1, v1 + 0.1); box("towerPanel", u0, u0 + 0.3, EAST_ROOF - 0.1, WEST_ROOF, v0 - 0.05, v1 + 0.05); box("towerPanel", u1 - 0.3, u1, EAST_ROOF - 0.1, WEST_ROOF, v0 - 0.05, v1 + 0.05);
    const [a0, a1, b0, b1] = rect(983, 1073, 1096, 1137); box("metal", a0, a1, 90.6, 93.4, b0, b1, { under: true }); box("white", a0 + 0.1, a1 - 0.1, 93.3, 93.6, b0 + (b1 - b0) * 0.6, b1 - 0.1); for (const u of [a0 + 0.2, a1 - 0.5]) box("dark", u, u + 0.3, EAST_ROOF + 0.4, 90.7, b0 + 0.2, b1 - 0.2);
    for (let i = 0; i < 4; i++) { const u = a0 + ((i + 0.5) * (a1 - a0)) / 4, v = b0 + (b1 - b0) * 0.3; drum("white", u, v, 0.86, 93.3, 93.75, 20); drum("dark", u, v, 0.74, 93.6, 93.81, 20); drum("metal", u, v, 0.2, 93.7, 93.9, 8); for (let k = 0; k < 3; k++) { const c = Math.cos((k * Math.PI) / 3 + i), s = Math.sin((k * Math.PI) / 3 + i), w = 0.07; prism("metal", [[u + 0.7 * c - w * s, v + 0.7 * s + w * c], [u - 0.7 * c - w * s, v - 0.7 * s + w * c], [u - 0.7 * c + w * s, v - 0.7 * s - w * c], [u + 0.7 * c + w * s, v + 0.7 * s - w * c]], 93.78, 93.865); } } }
  // green beds on the east slab's roof, stepped round the private terraces as in the aerial
  prism("sedum", outline([[1112, 379], [1200, 379], [1200, 426], [1231, 426], [1235, 655], [1118, 655], [1117, 585], [1164, 585], [1162, 412], [1112, 408]]), EAST_ROOF - 0.1, EAST_ROOF + 0.12);
  prism("sedum", outline([[1130, 1148], [1172, 1148], [1172, 1160], [1243, 1160], [1245, 1390], [1220, 1390], [1220, 1446], [1133, 1446], [1133, 1424], [1177, 1424], [1175, 1246], [1130, 1246]]), EAST_ROOF - 0.1, EAST_ROOF + 0.12);
  slab("turf", [1108, 417, 1160, 455], EAST_ROOF - 0.05, EAST_ROOF + 0.08); { const r = rect(1106, 413, 1163, 582); rim("pale", r[0], r[1], r[2], r[3], EAST_ROOF - 0.05, EAST_ROOF + 0.9, 0.12); const q = rect(1121, 1247, 1174, 1422); rim("pale", q[0], q[1], q[2], q[3], EAST_ROOF - 0.05, EAST_ROOF + 0.9, 0.12); }
  for (const [x0, y0, x1, y1, m] of [[1126, 1256, 1168, 1268, "red"], [1122, 1278, 1132, 1290, "red"], [1160, 1276, 1171, 1300, "red"], [1122, 1308, 1132, 1330, "red"], [1160, 1307, 1171, 1328, "red"], [1140, 1284, 1152, 1300, "dark"], [1140, 1318, 1150, 1328, "dark"], [1110, 548, 1126, 576, "dark"], [1132, 556, 1158, 576, "wood"]]) slab(m, [x0, y0, x1, y1], EAST_ROOF - 0.05, EAST_ROOF + 0.5);
  // the roof terrace: hedges in boxes, sofas and tables, a glass wall at each end
  for (const [x0, y0, x1, y1] of [[1175, 664, 1250, 683], [1197, 837, 1243, 853], [1198, 968, 1243, 984], [1184, 1139, 1258, 1150]]) { slab("wood", [x0, y0, x1, y1], EAST_ROOF - 0.05, EAST_ROOF + 0.55); slab("hedge", [x0 + 2, y0 + 2, x1 - 2, y1 - 2], EAST_ROOF + 0.5, EAST_ROOF + 1.45); }
  for (const [x0, y0, x1, y1, m] of [[1193, 724, 1235, 737, "wood"], [1195, 743, 1234, 756, "white"], [1206, 787, 1224, 794, "metal"], [1194, 824, 1236, 833, "white"], [1224, 812, 1237, 822, "white"], [1200, 857, 1240, 866, "white"], [1195, 927, 1208, 938, "white"], [1226, 927, 1245, 938, "dark"], [1195, 950, 1208, 963, "white"], [1228, 950, 1245, 963, "white"], [1200, 990, 1240, 998, "white"], [1198, 1000, 1208, 1016, "white"], [1214, 1025, 1230, 1032, "metal"], [1198, 1060, 1212, 1082, "white"], [1214, 1064, 1242, 1076, "white"], [1198, 1084, 1243, 1095, "wood"]]) slab(m, [x0, y0, x1, y1], EAST_ROOF - 0.05, EAST_ROOF + (m === "metal" ? 0.4 : 0.65));
  for (const [x, y] of [[1206, 768], [1220, 770], [1229, 925], [1240, 1005]]) { const [u, v] = px(x, y); drum("dark", u, v, 0.45, EAST_ROOF - 0.05, EAST_ROOF + 0.7, 10); }
  // round white vents and small pipes
  for (const [x, y, h] of [[1047, 588, WEST_ROOF], [1159, 638, EAST_ROOF], [1169, 1180, EAST_ROOF], [1060, 1306, WEST_ROOF], [1003, 945, PENTHOUSE]]) { const [u, v] = px(x, y); drum("gravel", u, v, 1.05, h, h + 0.18, 18); drum("white", u, v, 0.62, h, h + 1.2, 16); drum("metal", u, v, 0.4, h + 1.1, h + 1.32, 12); }
  for (const [x, y] of [[1003, 657], [1004, 672], [1006, 687], [1053, 768], [1055, 787], [1057, 806], [1055, 826]]) { const [u, v] = px(x, y); box("metal", u - 0.25, u + 0.25, PENTHOUSE, PENTHOUSE + 0.8, v - 0.3, v + 0.3); }

  // ======== the townhouse wings ========
  const wing = (north) => {
    const s = north ? -1 : 1, u0 = BE - 0.1, u1 = 40.5, court = north ? -26.3 : 22.5, back = north ? -37.8 : 34.7, cf = north ? "s" : "n", bf = north ? "n" : "s";
    const lo = Math.min(court, back), hi = Math.max(court, back);
    box("panel", u0, u1, 0, WING - 0.1, lo, hi, { top: "paver" }); rim("pale", u0 + 0.3, u1 + 0.1, lo - 0.1, hi + 0.1, WING - 0.4, WING + 0.25, 0.35);
    slab("sedum", north ? [1314, 367, 1570, 519] : [1328, 1262, 1586, 1420], WING - 0.2, WING + 0.02);
    // black brick: a low base on Clark St, and full height between the court's frames
    on("brick", "e", u1, lo + 0.05, hi - 0.05, 0, 3.0, -0.1, 0.1); on("brick", cf, court, u0 + 1.5, u1 + 0.05, 0, 7.2, -0.1, 0.1);
    // court side: brown frames round tall windows, at the aerial's places
    const near = north ? [21.9, 30.3] : [21.8, 29.9], far = north ? [36.6, 40.95] : [36.9, 40.95];
    framed(cf, court, near[0], near[1], 0, 12.0, 1.0, [3.5, 7.2]); framed(cf, court, far[0], far[1], 3.1, 12.0, 0.95, [7.2]);
    for (const a of [31.4, 34.0]) { win(cf, court, a, a + 1.7, 3.9, 6.7); win(cf, court, a, a + 1.7, 8.0, 10.2); } win(cf, court, 31.4, 33.1, 0.8, 3.0); on("dark", cf, court, 34.2, 35.3, 0.05, 2.5, 0.05, 0.2); on("band", cf, court, 33.9, 35.6, 2.6, 2.75, 0, 1.1, { under: true });
    // Clark St: two tall two-story windows
    for (const k of [0.3, 0.72]) { const a = lo + (hi - lo) * k; win("e", u1, a - 0.9, a + 0.9, 3.9, 10.0, [6.9]); }
    // the back: three cream bays, each a garage door under a brown-framed window
    on("cream", bf, back, 23.8, u1 - 0.05, 0, WING + 0.05, -0.1, 0.1);
    for (const a of [24.1, 29.6, 35.1]) { framed(bf, back, a + 0.9, a + 4.1, 3.5, 10.1, 0.45, [6.8], 0.35); on("dark", bf, back, a + 0.4, a + 4.6, 0, 2.75, 0, 0.16); on("door", bf, back, a + 0.55, a + 4.45, 0.04, 2.6, 0, 0.22); for (const y of [0.7, 1.35, 2.0]) on("dark", bf, back, a + 0.6, a + 4.4, y - 0.03, y + 0.03, 0.13, 0.27); on("band", bf, back, a + 4.95, a + 5.05, 0.2, WING - 0.3, 0, 0.16); }
    // vents and units on the roof (aerial)
    for (const [x, y] of north ? [[1334, 455], [1440, 453], [1513, 453]] : [[1342, 1330], [1472, 1330], [1510, 1330]]) { const [u, v] = px(x, y); box("metal", u - 0.45, u + 0.45, WING, WING + 0.75, v - 0.45, v + 0.45); drum("dark", u, v, 0.32, WING + 0.7, WING + 0.81, 10); }
    for (const [x, y] of north ? [[1346, 436], [1452, 434], [1505, 434], [1345, 502]] : [[1359, 1366], [1466, 1364], [1520, 1364]]) { const [u, v] = px(x, y); drum("white", u, v, 0.3, WING, WING + 0.6, 10); }
  };
  wing(true); wing(false);

  // ======== the ground: the court, the aprons, beds and trees ========
  const G = 0.06;
  box("concrete", BE, 46.2, -0.1, G, -26.3, 22.5); slab("drive", [1332, 684, 1684, 1146], 0, 0.12);
  // north and south aprons to the garage doors, and the paved strip on the south with the garage's two lanes
  slab("concrete", [1085, 252, 1588, 341], -0.1, G); slab("concrete", [1090, 1476, 1612, 1546], -0.1, G); slab("drive", [752, 1481, 888, 1580], 0, 0.12); slab("concrete", [500, 1545, 1090, 1582], -0.1, G);
  slab("pale", [1085, 243, 1590, 252], -0.1, 0.9); slab("brick", [1212, 1547, 1612, 1553], -0.1, 0.6, { top: "pale" });
  // the island: a stone bench on its west side, a hedge and low planting
  slab("pale", [1435, 805, 1534, 1006], 0, 0.3); slab("soil", [1469, 811, 1529, 1000], 0, 0.38); slab("pale", [1438, 855, 1464, 966], 0, 0.62);
  // the townhouses' gardens and walks north of the court; beds round the drive and along Clark St
  for (const r of [[1318, 598, 1432, 640], [1455, 535, 1505, 640], [1533, 598, 1600, 640], [1320, 552, 1430, 590], [1531, 552, 1598, 588]]) { slab("pale", r, 0, 0.16); slab("turf", [r[0] + 3, r[1] + 3, r[2] - 3, r[3] - 3], 0, 0.24); }
  for (const r of [[1318, 662, 1610, 683], [1318, 684, 1331, 848], [1318, 966, 1331, 1146], [1332, 1147, 1628, 1166]]) slab("gravel", r, 0, 0.2);
  for (const [x0, y0, x1, y1] of [[1634, 690, 1684, 838], [1634, 960, 1684, 1150]]) { slab("pale", [x0, y0, x1, y1], 0, 0.26); slab("turf", [x0 + 5, y0 + 5, x1 - 5, y1 - 5], 0, 0.34); slab("hedge", [x0 + 12, y0 + 12, x0 + 24, y1 - 12], 0.3, 1.1); }
  slab("turf", [1614, 255, 1682, 655], -0.05, 0.1); slab("turf", [1616, 1172, 1682, 1530], -0.05, 0.1);
  for (const r of [[1622, 262, 1634, 640], [1624, 1180, 1636, 1430]]) slab("hedge", r, 0, 0.95);
  slab("turf", [526, 1492, 716, 1538], -0.05, 0.1); slab("turf", [890, 1484, 962, 1540], -0.05, 0.1); for (const r of [[530, 1494, 712, 1510], [894, 1488, 956, 1502]]) slab("hedge", r, 0, 0.9);
  // planters on the island
  for (let i = 0; i < 6; i++) { const [u, v] = px(1484 + (i % 2) * 30, 828 + i * 31); drum("hedge", u, v, 0.75 + 0.2 * rnd(), 0.3, 1.0 + 0.4 * rnd(), 9); }
  // trees: rough crowns on thin trunks, at the aerial's places; r is the crown's radius
  const tree = (x, y, r, h) => {
    const [u, v] = px(x, y); drum("trunk", u, v, 0.11 + r * 0.02, 0, h * 0.55, 7); const b = bucket("leaf");
    for (let k = 0; k < 8; k++) {
      const g = new THREE.IcosahedronGeometry(r * (0.42 + 0.14 * rnd()), 1), a = k * 2.4 + rnd() * 0.8, far = k ? r * (0.34 + 0.22 * rnd()) : 0, cu = u + Math.cos(a) * far, cv = v + Math.sin(a) * far, cy = h - r * (k ? 0.75 + 0.13 * k : 0.5), P = g.attributes.position, o = b.pos.length / 3;
      for (let i = 0; i < P.count; i++) { const x1 = P.getX(i), y1 = P.getY(i), z1 = P.getZ(i), l = Math.hypot(x1, y1, z1), n = 1 + 0.14 * Math.sin(x1 * 5 + k) * Math.cos(z1 * 6 + y1 * 4); b.pos.push(cu + x1 * n, cy + y1 * n * 1.05, cv + z1 * n); b.nor.push(x1 / l, y1 / l, z1 / l); b.uv.push(0, 0); b.idx.push(o + i); }
      g.dispose();
    }
  };
  for (const [x, y, r, h] of [[1662, 703, 2.7, 6.8], [1664, 1088, 2.6, 6.6], [1650, 355, 2.2, 6.2], [1652, 460, 2.2, 6], [1660, 560, 1.9, 5.4], [1652, 1200, 1.8, 5.2], [1650, 1305, 2.1, 6], [1652, 1412, 2.0, 5.8]]) tree(x, y, r, h);
  for (const [x, y, r, h] of [[1360, 1158, 1.1, 3.6], [1414, 1173, 1.5, 4.4], [1486, 1172, 1.5, 4.4], [1576, 1168, 1.5, 4.4], [1360, 618, 1.2, 3.4], [1410, 618, 1.3, 3.6], [1480, 612, 1.2, 3.4], [1562, 618, 1.3, 3.6], [1604, 676, 1.0, 3.4], [1606, 1112, 1.1, 3.4]]) tree(x, y, r, h);

  // ---------- one mesh per material, turned and moved into place ----------
  const inner = new THREE.Group(); inner.rotation.y = TURN; inner.position.set(SHIFT[0], 0, SHIFT[1]);
  for (const [name, b] of Object.entries(buckets)) {
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2)); g.setIndex(b.idx);
    const mesh = new THREE.Mesh(g, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = name !== "rail"; inner.add(mesh);
  }
  const group = new THREE.Group(), [cx, cz] = project(origin)(SOUTH_CLARK_1000_CENTRE); group.name = "1000-s-clark"; group.position.set(cx, 0, cz); group.add(inner);
  return group;
}
