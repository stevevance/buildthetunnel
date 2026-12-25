/*
 * Getz Theater Center of Columbia College Chicago, 72 E 11th St, South Loop: the Chicago Woman's Club building of 1928-29,
 * by Holabird & Roche (renamed Holabird & Root in 1928), six floors, renovated by Gensler (reopened 2018). Shown as in 2020-25.
 *
 *   import { buildGetzTheater, GETZ_THEATER_CENTRE } from "./getz-theater.js";
 *   scene.add(buildGetzTheater({ THREE, origin }));
 *
 * Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Ground is y = 0 at 11th St.
 * Replaces OpenStreetMap ways 150720481 (the building) and 1302109987 (its marquee).
 *
 * Measured: the outline (OpenStreetMap way 150720481).
 * Scaled: heights, windows and moldings of the front and the first 15 m of the west side, from a 2011 photo whose camera was
 *   solved on the outline and checked with a 2020 photo (about 0.7 m at the roof line, less lower down); rooftop plan from the
 *   County's 2021-2025 aerials (about 0.5 m).
 * Assumed: heights of the rooftop boxes and of the northeast low roof; the west entrance's surround (copied from the east one);
 *   the plain north wall, plain east wall behind the stone, and court walls; the fire escape below the fourth floor.
 * Not drawn: the vertical sign, the marquee's display, lettering, stickers, any mural.
 * Sources, licenses and notes: getz-theater.md.
 */
export const GETZ_THEATER_CENTRE = [-87.625084, 41.869554];
export const GETZ_THEATER_BBOX = [-87.625277, 41.869358, -87.624885, 41.869721];   // west, south, east, north

// The outline's corners in meters from the center: southwest, southeast, northeast, northwest. It isn't quite square.
const SW = [-15.15, 18.27], SE = [16.2, 18.14], NE = [15.56, -18.28], NW = [-15.85, -17.65];
const W = 31.35, D = 36;
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

/** Building coordinates (u east along the front, d north from it) to local meters, stretched to fit the outline exactly. */
const place = (u, d) => {
  const s = u / W, t = d / D, m = (i) => (SW[i] * (1 - s) + SE[i] * s) * (1 - t) + (NW[i] * (1 - s) + NE[i] * s) * t;
  return [m(0), m(1)];
};
/** Where the center falls, in local meters from an origin [lon, lat]. */
const centreAt = (origin) => [(GETZ_THEATER_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - GETZ_THEATER_CENTRE[1]) * KZ];

/** Outlines of the basemap buildings this model replaces: the building, and its marquee. */
export function getzTheaterBuildingFootprints(origin = GETZ_THEATER_CENTRE) {
  const [cx, cz] = centreAt(origin);
  const ring = (pts) => [...pts, pts[0]].flatMap(([x, z]) => [x + cx, z + cz]);
  return [ring([SW, SE, NE, NW, [-15.7, -9.75]]), ring([[11.03, 18.16], [11.09, 21.66], [15.88, 21.59], [15.75, 18.14]])];
}
export const getzTheaterSite = getzTheaterBuildingFootprints;

// ---------- heights, meters above the sidewalk ----------
const ROOF = 25.0, STONE_TOP = 26.2, BRICK_TOP = 25.6, METAL_TOP = 26.4, METAL_ROOF = 25.5;
const RETURN = 5.2, FRONT_D = 15.2;        // depth of the stone returns, and of the front part
const SPLIT = 15.4, COURT_U = 25.2;        // east edges of the metal-clad part and of the north wing
const BOX_END = 21.3, BOX_TOP = 22, LOW = 13;
const F2 = [5.2, 8.2], F3 = [10.5, 13.47], F4 = [16.0, 17.7], F5 = [19.15, 20.6], F6 = [22.15, 23.8];
const EDGE = 2.97, BAY = 2.115, WIDE = 4.27;   // end windows' distance from the corners; bays of floors 4-6 and of floors 1-3

export function buildGetzTheater({ THREE, origin = GETZ_THEATER_CENTRE } = {}) {
  let seed = 1929;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  /** Paints a repeating canvas texture. */
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + ")";
  // Limestone: 8 m by 6 m, eight courses of large blocks in slightly different buffs
  const stoneMap = paint(1024, 768, (g, w, h) => {
    for (let r = 0; r < 8; r++) {
      let x = (r % 2) * 90 - 200;
      while (x < w) {
        const len = 150 + rnd() * 120, k = 0.95 + rnd() * 0.09;
        g.fillStyle = rgb([192, 178, 156], k); g.fillRect(x, r * 96, len, 96);
        g.fillStyle = "rgba(92,80,64,0.42)"; g.fillRect(x, r * 96, 2, 96); x += len;
      }
      g.fillStyle = "rgba(92,80,64,0.42)"; g.fillRect(0, r * 96, w, 2);
    }
    // faint streaks of grime
    for (let i = 0; i < 90; i++) { g.fillStyle = "rgba(80,70,58," + (0.02 + rnd() * 0.035) + ")"; g.fillRect(rnd() * w, rnd() * h, 4 + rnd() * 16, 60 + rnd() * 200); }
  });
  // Buff-gray side brick: 2.4 m square, 32 courses
  const brickMap = paint(512, 512, (g, w, h) => {
    g.fillStyle = "#948b7c"; g.fillRect(0, 0, w, h);
    for (let r = 0; r < 32; r++) for (let i = -1; i < 11; i++) {
      g.fillStyle = rgb([171, 159, 139], 0.92 + rnd() * 0.14); g.fillRect(i * 51.2 + (r % 2) * 25.6 + 1, r * 16 + 1, 49, 14);
    }
  });
  // Ribbed blue metal: 4 m wide, a rib every half meter, low in contrast so it does not shimmer from afar
  const metalMap = paint(256, 64, (g, w, h) => {
    g.fillStyle = "#8a96ad"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { g.fillStyle = "#7986a0"; g.fillRect(i * 32, 0, 10, h); g.fillStyle = "#97a3b8"; g.fillRect(i * 32 + 10, 0, 6, h); }
  });
  // White roof membrane: 12 m square, seams every 1.5 m, stains
  const roofMap = paint(1024, 1024, (g, w, h) => {
    g.fillStyle = "#dedcd4"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = rnd() * w, y = rnd() * h, r = 30 + rnd() * 110, f = g.createRadialGradient(x, y, 0, x, y, r);
      f.addColorStop(0, "rgba(128,120,104," + (0.05 + rnd() * 0.12) + ")"); f.addColorStop(1, "rgba(128,120,104,0)"); g.fillStyle = f; g.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
    for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(110,106,98,0.35)"; g.fillRect(i * 128, 0, 3, h); }
  });
  // Rusty steel: the open box and the hatch
  const rustMap = paint(256, 256, (g, w, h) => {
    g.fillStyle = "#a98d6d"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { g.fillStyle = ["rgba(146,88,48,0.16)", "rgba(196,178,150,0.3)", "rgba(110,76,52,0.12)"][i % 3]; g.beginPath(); g.arc(rnd() * w, rnd() * h, 6 + rnd() * 26, 0, 7); g.fill(); }
  });

  // ======== materials ========
  const mat = (name, color, roughness = 0.9, map = null, metalness = 0) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness, map }); m.name = name; return m;
  };
  const M = {
    stone: mat("limestone", 0xffffff, 0.92, stoneMap), trim: mat("limestone trim", 0xc3b59e), carved: mat("carved limestone", 0xb0a189), shade: mat("limestone in recesses", 0x9a8d78),
    brick: mat("side brick", 0xffffff, 0.95, brickMap), siding: mat("ribbed blue metal", 0xffffff, 0.7, metalMap, 0.1),
    roof: mat("roof membrane", 0xffffff, 0.95, roofMap), lowRoof: mat("low roof", 0x6f6c66, 0.95), coping: mat("coping", 0xa9a192, 0.85),
    glass: mat("glass", 0x31434f, 0.5, null, 0.1), glass2: mat("glass, shades drawn", 0x5d6a6e, 0.55, null, 0.05), frame: mat("window frames", 0x24221f, 0.7),
    spandrel: mat("dark spandrels", 0x565954, 0.8), granite: mat("base course", 0x857a69), dark: mat("dark stone", 0x2f312f, 0.7), bronze: mat("green bronze", 0x5d8272, 0.75, null, 0.1),
    door: mat("metal doors", 0x8d877c, 0.6, null, 0.15), marquee: mat("marquee", 0x2b2a2c, 0.65, null, 0.1), rim: mat("marquee rim", 0x8b8990, 0.6, null, 0.1),
    teal: mat("fire escape", 0x2f8584, 0.75, null, 0.1), rust: mat("rusty steel", 0xffffff, 0.9, rustMap), unit: mat("roof equipment", 0xa9aba8, 0.7, null, 0.15), black: mat("fan openings", 0x222323, 0.9),
  };
  const bins = new Map();                                   // positions and texture coordinates for each material
  const TILE = new Map([[M.stone, [8, 6]], [M.brick, [2.4, 2.4]], [M.siding, [4, 4]], [M.roof, [12, 12]], [M.rust, [3, 3]]]);

  // ======== parts, in building coordinates [u, y, d] ========
  /** One flat four-sided face, corners in order, turned so that it faces "out"; uv gives each corner's texture position in meters. */
  const quad = (m, p, out, uv) => {
    const a = [0, 1, 2].map((i) => p[1][i] - p[0][i]), b = [0, 1, 2].map((i) => p[2][i] - p[0][i]);
    /* d runs north, against z, so the (u, y, d) system is left-handed and the cross product's sign flips */
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]].map((v) => -v);
    const o = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] >= 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2];
    if (!bins.has(m)) bins.set(m, { p: [], t: [] });
    const bin = bins.get(m), [tu, tv] = TILE.get(m) || [4, 4];
    for (const i of o) { const [x, z] = place(p[i][0], p[i][2]); bin.p.push(x, p[i][1], z); bin.t.push(uv[i][0] / tu, uv[i][1] / tv); }
  };
  /** An upright box. "skip" names faces to leave out: w, e (sides), s, n (front, back), b, t (bottom, top). */
  const box = (m, u0, u1, y0, y1, d0, d1, skip = "") => {
    const has = (f) => !skip.includes(f);
    if (has("s")) quad(m, [[u0, y0, d0], [u1, y0, d0], [u1, y1, d0], [u0, y1, d0]], [0, 0, -1], [[u0, y0], [u1, y0], [u1, y1], [u0, y1]]);
    if (has("n")) quad(m, [[u0, y0, d1], [u1, y0, d1], [u1, y1, d1], [u0, y1, d1]], [0, 0, 1], [[u0, y0], [u1, y0], [u1, y1], [u0, y1]]);
    if (has("w")) quad(m, [[u0, y0, d0], [u0, y0, d1], [u0, y1, d1], [u0, y1, d0]], [-1, 0, 0], [[d0, y0], [d1, y0], [d1, y1], [d0, y1]]);
    if (has("e")) quad(m, [[u1, y0, d0], [u1, y0, d1], [u1, y1, d1], [u1, y1, d0]], [1, 0, 0], [[d0, y0], [d1, y0], [d1, y1], [d0, y1]]);
    if (has("t")) quad(m, [[u0, y1, d0], [u1, y1, d0], [u1, y1, d1], [u0, y1, d1]], [0, 1, 0], [[u0, d0], [u1, d0], [u1, d1], [u0, d1]]);
    if (has("b")) quad(m, [[u0, y0, d0], [u1, y0, d0], [u1, y0, d1], [u0, y0, d1]], [0, -1, 0], [[u0, d0], [u1, d0], [u1, d1], [u0, d1]]);
  };
  /*
   * Walls are drawn in wall coordinates: s along the wall, y up, o outward from its face. Each "side" turns those into
   * building coordinates.
   */
  const SOUTH = { at: (s, y, o) => [s, y, -o], out: [0, 0, -1], along: [1, 0, 0] };
  const WEST = { at: (s, y, o) => [-o, y, s], out: [-1, 0, 0], along: [0, 0, 1] };
  const EAST = { at: (s, y, o) => [W + o, y, s], out: [1, 0, 0], along: [0, 0, 1] };
  const north = (d) => ({ at: (s, y, o) => [s, y, d + o], out: [0, 0, 1], along: [1, 0, 0] });
  const facing = (u) => ({ at: (s, y, o) => [u + o, y, s], out: [1, 0, 0], along: [0, 0, 1] });
  const neg = (v) => v.map((c) => -c);
  /** A box on a wall: from s0 to s1, y0 to y1, standing out from o0 to o1. The hidden back face is left out. */
  const slab = (side, m, s0, s1, y0, y1, o0, o1) => {
    const f = (list, out, uv) => quad(m, list.map((q) => side.at(...q)), out, uv);
    f([[s0, y0, o1], [s1, y0, o1], [s1, y1, o1], [s0, y1, o1]], side.out, [[s0, y0], [s1, y0], [s1, y1], [s0, y1]]);
    f([[s0, y0, o0], [s0, y0, o1], [s0, y1, o1], [s0, y1, o0]], neg(side.along), [[o0, y0], [o1, y0], [o1, y1], [o0, y1]]);
    f([[s1, y0, o0], [s1, y0, o1], [s1, y1, o1], [s1, y1, o0]], side.along, [[o0, y0], [o1, y0], [o1, y1], [o0, y1]]);
    f([[s0, y1, o0], [s1, y1, o0], [s1, y1, o1], [s0, y1, o1]], [0, 1, 0], [[s0, o0], [s1, o0], [s1, o1], [s0, o1]]);
    f([[s0, y0, o0], [s1, y0, o0], [s1, y0, o1], [s0, y0, o1]], [0, -1, 0], [[s0, o0], [s1, o0], [s1, o1], [s0, o1]]);
  };
  /** A wall face with rectangular openings [s0, s1, y0, y1, depth], with the sides of each opening drawn in. */
  const wall = (side, m, s0, s1, y0, y1, holes = [], reveal = m) => {
    const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 0; i + 1 < ys.length; i++) {
      const a = ys[i], b = ys[i + 1], cut = holes.filter((h) => h[2] < b - 1e-6 && h[3] > a + 1e-6).sort((p, q) => p[0] - q[0]);
      let s = s0;
      for (const [e, next] of [...cut.map((h) => [h[0], h[1]]), [s1, s1]]) {   // the solid stretches between openings
        if (e - s > 1e-6) quad(m, [[s, a, 0], [e, a, 0], [e, b, 0], [s, b, 0]].map((q) => side.at(...q)), side.out, [[s, a], [e, a], [e, b], [s, b]]);
        s = next;
      }
    }
    for (const [a, b, c, e, k = 0.25] of holes) {           // the four sides of each opening
      const f = (list, out) => quad(reveal, list.map((q) => side.at(...q)), out, list.map((q) => [q[0] + q[2], q[1]]));
      f([[a, c, 0], [a, c, -k], [a, e, -k], [a, e, 0]], side.along); f([[b, c, 0], [b, c, -k], [b, e, -k], [b, e, 0]], neg(side.along));
      f([[a, c, 0], [b, c, 0], [b, c, -k], [a, c, -k]], [0, 1, 0]); f([[a, e, 0], [b, e, 0], [b, e, -k], [a, e, -k]], [0, -1, 0]);
    }
  };
  /** A double-hung window at the back of an opening: glass, frame, meeting rail and a stone sill. */
  const sash = (side, s0, s1, y0, y1, k = 0.25, sill = true, rail = 0.36) => {
    const g = rnd() < 0.24 ? M.glass2 : M.glass, b = 0.075, at = (q) => side.at(...q);
    quad(g, [[s0, y0, -k], [s1, y0, -k], [s1, y1, -k], [s0, y1, -k]].map(at), side.out, [[s0, y0], [s1, y0], [s1, y1], [s0, y1]]);
    slab(side, M.frame, s0, s0 + b, y0, y1, -k, -k + 0.09); slab(side, M.frame, s1 - b, s1, y0, y1, -k, -k + 0.09);
    slab(side, M.frame, s0 + b, s1 - b, y1 - b, y1, -k, -k + 0.08); slab(side, M.frame, s0 + b, s1 - b, y0, y0 + b, -k, -k + 0.08);
    const m = y0 + (y1 - y0) * rail; slab(side, M.frame, s0 + b, s1 - b, m - 0.04, m + 0.04, -k, -k + 0.07);
    if (sill) slab(side, M.trim, s0 - 0.08, s1 + 0.08, y0 - 0.14, y0 - 0.001, 0, 0.08);
  };
  /** A flat bar standing on a wall between two points, for rays, hoods and brackets: "w" wide, from o0 to o1. */
  const bar = (side, m, a, b, w, o0, o1, w2 = w) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), n = [-dy / l, dx / l];
    const c = [[a[0] + n[0] * w / 2, a[1] + n[1] * w / 2], [b[0] + n[0] * w2 / 2, b[1] + n[1] * w2 / 2], [b[0] - n[0] * w2 / 2, b[1] - n[1] * w2 / 2], [a[0] - n[0] * w / 2, a[1] - n[1] * w / 2]];
    quad(m, c.map((q) => side.at(q[0], q[1], o1)), side.out, c);
    for (let i = 0; i < 4; i++) {
      const p = c[i], q = c[(i + 1) % 4], mid = [(p[0] + q[0]) / 2 - (a[0] + b[0]) / 2, (p[1] + q[1]) / 2 - (a[1] + b[1]) / 2];
      quad(m, [side.at(p[0], p[1], o0), side.at(q[0], q[1], o0), side.at(q[0], q[1], o1), side.at(p[0], p[1], o1)],
        [0, 1, 2].map((j) => side.along[j] * mid[0] + (j === 1 ? mid[1] : 0)), [[0, 0], [l, 0], [l, 0.1], [0, 0.1]]);
    }
  };
  /** A round rod or rail between two points in building coordinates (four-sided). */
  const rod = (m, a, b, r = 0.03) => {
    const v = [0, 1, 2].map((i) => b[i] - a[i]), l = Math.hypot(...v), t = v.map((c) => c / l), ref = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    let e1 = cross(t, ref); const e = Math.hypot(...e1); e1 = e1.map((c) => c / e); const e2 = cross(t, e1);
    const off = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([p, q]) => [0, 1, 2].map((i) => (e1[i] * p + e2[i] * q) * r));
    for (let i = 0; i < 4; i++) {
      const p = off[i], q = off[(i + 1) % 4], w = (o, f) => o.map((c, j) => c + f[j]);
      quad(m, [w(a, p), w(b, p), w(b, q), w(a, q)], w(p, q), [[0, 0], [l, 0], [l, 0.1], [0, 0.1]]);
    }
  };

  // ======== the 11th St front ========
  const ten = [...Array(10)].map((_, j) => W / 2 + (j - 4.5) * BAY), five = [...Array(5)].map((_, j) => W / 2 + (j - 2) * WIDE);
  const ends = [EDGE, W - EDGE], hw = 0.555, hw3 = 0.65;
  const DOOR = 1.75, DOOR_H = 3.63, doors = ends.map((c) => (c < W / 2 ? c + 0.05 : c - 0.03));       // half width and height of the dark stone surrounds
  const holes = [
    ...ten.flatMap((c) => [[c - hw, c + hw, F4[0], F4[1]], [c - hw, c + hw, F5[0], F6[1], 0.3]]),
    ...ends.flatMap((c) => [[c - hw, c + hw, F4[0], F4[1]], [c - hw, c + hw, F5[0], F5[1]], [c - hw, c + hw, F6[0], F6[1]]]),
    ...[...five, ...ends].flatMap((c) => [[c - hw3, c + hw3, ...F2], [c - hw3, c + hw3, ...F3]]),
    ...five.map((c) => [c - 1.01, c + 1.01, 1.5, 3.15, 0.3]),
    ...doors.map((c) => [c - DOOR, c + DOOR, 0, DOOR_H, 0.35]),
  ];
  wall(SOUTH, M.stone, 0, W, 0, STONE_TOP, holes, M.shade);
  /** A segmental head: fills the two upper corners of an opening so it reads as an arch. */
  const archHead = (side, c, half, top, rise = 0.17) => {
    const N = 8, y = (s) => top - rise * (s / half) * (s / half);
    for (let i = 0; i < N; i++) {
      const a = -half + 2 * half * i / N, b = a + 2 * half / N;
      quad(M.stone, [side.at(c + a, y(a), 0), side.at(c + b, y(b), 0), side.at(c + b, top, 0), side.at(c + a, top, 0)], side.out, [[c + a, y(a)], [c + b, y(b)], [c + b, top], [c + a, top]]);
      quad(M.shade, [side.at(c + a, y(a), 0), side.at(c + b, y(b), 0), side.at(c + b, y(b), -0.2), side.at(c + a, y(a), -0.2)], [0, -1, 0], [[a, 0], [b, 0], [b, 0.2], [a, 0.2]]);
    }
  };
  // Floors 5 and 6: ten bays, each with two windows, a dark spandrel with a small square medallion, and a carved fan above
  for (const c of ten) {
    sash(SOUTH, c - hw, c + hw, F5[0], F5[1], 0.3, false); sash(SOUTH, c - hw, c + hw, F6[0], F6[1], 0.3, false);
    slab(SOUTH, M.spandrel, c - hw, c + hw, F5[1], F6[0], -0.3, -0.16);
    slab(SOUTH, M.spandrel, c - hw - 0.03, c + hw + 0.03, F6[0] - 0.1, F6[0], -0.3, -0.06);
    slab(SOUTH, M.dark, c - 0.17, c + 0.17, 21.12, 21.46, -0.16, -0.1);
    archHead(SOUTH, c, hw, F6[1]);
    slab(SOUTH, M.shade, c - 0.64, c + 0.64, 23.98, 24.62, 0, 0.06);
    for (let i = 0; i < 7; i++) {                            // the fan's rays
      const a = Math.PI * (0.06 + 0.88 * i / 6), l = Math.min(0.55, 0.52 / Math.max(0.2, Math.sin(a)));
      bar(SOUTH, M.trim, [c + Math.cos(a) * 0.14, 24.03 + Math.sin(a) * 0.12], [c + Math.cos(a) * l, 24.03 + Math.sin(a) * l], 0.05, 0.06, 0.12, 0.13);
    }
  }
  // Fluted piers between the bays: nine ribs each
  for (let j = 0; j < 9; j++) {
    const c = (ten[j] + ten[j + 1]) / 2;
    slab(SOUTH, M.shade, c - 0.41, c + 0.41, F5[0] - 0.05, 24.62, 0, 0.05);
    for (let i = 0; i < 9; i++) slab(SOUTH, M.trim, c - 0.4 + i * 0.09375, c - 0.4 + i * 0.09375 + 0.05, F5[0], 24.62, 0.05, 0.1);
  }
  for (const c of ten) sash(SOUTH, c - hw, c + hw, ...F4);
  for (const c of ends) { sash(SOUTH, c - hw, c + hw, ...F4); sash(SOUTH, c - hw, c + hw, ...F5, 0.25, false); sash(SOUTH, c - hw, c + hw, ...F6); archHead(SOUTH, c, hw, F6[1]); }
  // Floors 2 and 3: tall windows with molded frames and fluted keystones
  for (const c of [...five, ...ends]) {
    sash(SOUTH, c - hw3, c + hw3, ...F2, 0.25, false); sash(SOUTH, c - hw3, c + hw3, ...F3, 0.25, false);
    for (const s of [-1, 1]) slab(SOUTH, M.trim, c + s * (hw3 + 0.08) - 0.07, c + s * (hw3 + 0.08) + 0.07, F3[0], F3[1], 0, 0.06);
    slab(SOUTH, M.trim, c - hw3 - 0.2, c + hw3 + 0.2, F3[1], F3[1] + 0.13, 0, 0.12);
    for (const s of [-1, 0, 1]) bar(SOUTH, M.carved, [c + s * 0.09, F3[1] + 0.32], [c + s * 0.15, F3[1] + 1.22], 0.06, 0, 0.09, 0.11);
  }
  for (const c of five) {                                    // the middle five: curved hood, cartouche and side strips
    const hood = (s) => 9.93 + 0.3 * Math.pow(Math.cos(Math.max(-1, Math.min(1, s / 0.72)) * Math.PI / 2), 1.2), N = 14;
    for (let i = 0; i < N; i++) {
      const a = -0.98 + 1.96 * i / N, b = -0.98 + 1.96 * (i + 1) / N;
      quad(M.trim, [SOUTH.at(c + a, hood(a) + 0.13, 0), SOUTH.at(c + b, hood(b) + 0.13, 0), SOUTH.at(c + b, hood(b) + 0.13, 0.24), SOUTH.at(c + a, hood(a) + 0.13, 0.24)], [0, 1, 0], [[a, 0], [b, 0], [b, 0.2], [a, 0.2]]);
      quad(M.trim, [SOUTH.at(c + a, hood(a), 0.24), SOUTH.at(c + b, hood(b), 0.24), SOUTH.at(c + b, hood(b) + 0.13, 0.24), SOUTH.at(c + a, hood(a) + 0.13, 0.24)], [0, 0, -1], [[a, 0], [b, 0], [b, 0.2], [a, 0.2]]);
      quad(M.shade, [SOUTH.at(c + a, hood(a), 0), SOUTH.at(c + b, hood(b), 0), SOUTH.at(c + b, hood(b), 0.24), SOUTH.at(c + a, hood(a), 0.24)], [0, -1, 0], [[a, 0], [b, 0], [b, 0.2], [a, 0.2]]);
    }
    for (const s of [-1, 1]) quad(M.trim, [SOUTH.at(c + s * 0.98, 9.93, 0), SOUTH.at(c + s * 0.98, 9.93, 0.24), SOUTH.at(c + s * 0.98, 10.06, 0.24), SOUTH.at(c + s * 0.98, 10.06, 0)], [s, 0, 0], [[0, 0], [0.2, 0], [0.2, 0.1], [0, 0.1]]);
    slab(SOUTH, M.shade, c - hw3, c + hw3, 8.36, 9.9, 0, 0.05);
    for (let i = 0; i < 12; i++) {                            // the oval cartouche
      const p = (k) => [c + Math.cos(k * Math.PI / 6) * 0.25, 9.17 + Math.sin(k * Math.PI / 6) * 0.46];
      bar(SOUTH, M.trim, p(i), p(i + 1), 0.09, 0.05, 0.13);
    }
    bar(SOUTH, M.carved, [c, 8.88], [c, 9.46], 0.2, 0.05, 0.12, 0.26);
    slab(SOUTH, M.trim, c - hw3, c + hw3, F2[1], 8.36, 0, 0.1);
    for (const s of [-1, 1]) for (const [o, w, k] of [[0.77, 0.12, 0.12], [0.91, 0.09, 0.07]]) slab(SOUTH, M.trim, c + s * o - w / 2, c + s * o + w / 2, 4.42, 9.9, 0, k);
    slab(SOUTH, M.carved, c - hw3, c + hw3, F2[0] - 0.75, F2[0], 0, 0.05);
  }
  for (const c of ends) {                                    // the end two: a framed carved panel on small brackets
    slab(SOUTH, M.shade, c - 0.72, c + 0.72, 9.5, 10.42, 0, 0.12);
    slab(SOUTH, M.trim, c - 0.8, c + 0.8, 10.3, 10.42, 0.12, 0.2); slab(SOUTH, M.trim, c - 0.8, c + 0.8, 9.5, 9.6, 0.12, 0.2);
    for (const s of [-1, 1]) {
      slab(SOUTH, M.trim, c + s * 0.76 - 0.05, c + s * 0.76 + 0.05, 9.6, 10.3, 0.1, 0.2);
      slab(SOUTH, M.carved, c + s * 0.62 - 0.1, c + s * 0.62 + 0.1, 9.3, 9.49, 0, 0.16);
      for (const o of [0.55, 0.69]) slab(SOUTH, M.trim, c + s * o - 0.035, c + s * o + 0.035, F2[1] + 0.02, 9.3, 0, 0.07);
    }
    for (let i = 0; i < 9; i++) if (i !== 4) { const a = Math.PI * (0.04 + 0.92 * i / 8); bar(SOUTH, M.carved, [c + Math.cos(a) * 0.17, 9.68 + Math.sin(a) * 0.1], [c + Math.cos(a) * 0.6, 9.68 + Math.sin(a) * 0.52], 0.05, 0.12, 0.17, 0.12); }
    slab(SOUTH, M.trim, c - 0.11, c + 0.11, 9.65, 10.22, 0.12, 0.19);
  }
  // The street floor: five wide windows; the one beside the east entrance is a black panel
  five.forEach((c, j) => {
    const a = c - 1.01, b = c + 1.01;
    if (j === 4) quad(M.frame, [SOUTH.at(a, 1.5, -0.12), SOUTH.at(b, 1.5, -0.12), SOUTH.at(b, 3.15, -0.12), SOUTH.at(a, 3.15, -0.12)], [0, 0, -1], [[0, 0], [2, 0], [2, 1], [0, 1]]);
    else { sash(SOUTH, a, b, 1.5, 3.15, 0.3, true, 0.3); }
    slab(SOUTH, M.trim, a - 0.12, b + 0.12, 3.15, 3.27, 0, 0.06);
  });
  // The entrances: dark stone, fluted green bronze piers, and a pair of metal doors under a dark panel
  for (const c of doors) {
    const back = 0.35;
    slab(SOUTH, M.dark, c - DOOR, c + DOOR, 3.0, DOOR_H, -back, 0.05);
    for (const s of [-1, 1]) {
      const p = c + s * 1.33;
      slab(SOUTH, M.dark, p - 0.42, p + 0.42, 0, 3.0, -back, 0.02); slab(SOUTH, M.granite, p - 0.45, p + 0.45, 0, 0.32, 0.02, 0.13);
      for (let i = 0; i < 6; i++) slab(SOUTH, M.bronze, p - 0.36 + i * 0.13, p - 0.36 + i * 0.13 + 0.06, 0.32, 2.78, 0.02, 0.08);
      slab(SOUTH, M.bronze, p - 0.41, p + 0.41, 2.78, 2.98, 0.02, 0.12);
    }
    slab(SOUTH, M.dark, c - 0.91, c + 0.91, 2.22, 3.0, -back, -0.1); slab(SOUTH, M.bronze, c - 0.91, c + 0.91, 2.18, 2.27, -0.1, -0.03); slab(SOUTH, M.bronze, c - 0.91, c + 0.91, 2.9, 3.0, -0.1, -0.03);
    for (const s of [-1, 1]) bar(SOUTH, M.bronze, [c + s * 0.42, 2.42], [c + s * 0.15, 2.74], 0.09, -0.1, -0.04, 0.05);   // the relief, simplified
    slab(SOUTH, M.bronze, c - 0.09, c + 0.09, 2.38, 2.78, -0.1, -0.04);
    for (const s of [-1, 1]) {
      const p = c + s * 0.455;
      slab(SOUTH, M.door, p - 0.445, p + 0.445, 0.02, 2.17, -back, -0.27); slab(SOUTH, M.glass, p - 0.29, p + 0.29, 0.38, 1.8, -0.27, -0.21);
      slab(SOUTH, M.frame, c + s * 0.1 - 0.02, c + s * 0.1 + 0.02, 0.2, 2.05, -0.27, -0.18);
    }
  }
  // Base, belts and cornice, carried around both stone returns
  const around = (m, y0, y1, o, ends0 = RETURN) => {
    slab(SOUTH, m, -o, W + o, y0, y1, 0, o); slab(WEST, m, 0, ends0, y0, y1, 0, o); slab(EAST, m, 0, ends0, y0, y1, 0, o);
  };
  const gaps = [0, doors[0] - DOOR, doors[0] + DOOR, doors[1] - DOOR, doors[1] + DOOR, W];
  for (let i = 0; i < 6; i += 2) slab(SOUTH, M.granite, gaps[i] - (i ? 0 : 0.07), gaps[i + 1] + (i === 4 ? 0.07 : 0), 0, 0.45, 0, 0.07);
  slab(WEST, M.granite, 0, RETURN, 0, 0.45, 0, 0.07); slab(EAST, M.granite, 0, RETURN, 0, 0.45, 0, 0.07);
  around(M.trim, 3.98, 4.07, 0.1); around(M.trim, 4.12, 4.36, 0.16);
  around(M.shade, 18.6, 18.7, 0.07); around(M.trim, 18.7, 18.9, 0.17);
  around(M.shade, 24.86, 25.0, 0.1); around(M.trim, 25.2, 25.42, 0.38);
  around(M.shade, 25.0, 25.2, 0.14);
  for (let i = 0; i < 78; i++) slab(SOUTH, M.trim, 0.15 + i * 0.4, 0.37 + i * 0.4, 25.02, 25.2, 0.14, 0.27);                    // dentils
  for (const side of [WEST, EAST]) for (let i = 0; i < 13; i++) slab(side, M.trim, 0.12 + i * 0.4, 0.34 + i * 0.4, 25.02, 25.2, 0.14, 0.27);
  around(M.coping, STONE_TOP - 0.02, STONE_TOP + 0.12, 0.06);

  // ======== the sides ========
  const mid = [2.02, 3.12];                                  // the one column of windows in each stone return
  const returnHoles = [[...mid, ...F2], [...mid, ...F3], [...mid, ...F4], [...mid, ...F5], [...mid, ...F6]].map((h) => (h[3] < 14 ? [h[0] - 0.1, h[1] + 0.1, h[2], h[3]] : h));
  for (const side of [WEST, EAST]) {
    const low = side === WEST ? [[3.62, 4.8, 1.46, 3.3, 0.15]] : [];
    wall(side, M.stone, 0, RETURN, 0, STONE_TOP, [...returnHoles, ...low], M.shade);
    for (const h of returnHoles) sash(side, h[0], h[1], h[2], h[3], 0.25);
    archHead(side, 2.57, 0.55, F6[1]);
    for (const h of low) quad(M.frame, [side.at(h[0], h[2], -0.15), side.at(h[1], h[2], -0.15), side.at(h[1], h[3], -0.15), side.at(h[0], h[3], -0.15)], side.out, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    slab(side, M.trim, 1.85, 3.3, F3[1], F3[1] + 0.12, 0, 0.1);
  }
  // West: buff brick with small windows, five doors onto the fire escape, and blue ribbed metal behind
  const LEVELS = [21.48, 18.46, 15.4, 10.3, 5.1];            // the fire escape's door landings
  const small = [[22.12, 23.8], [19.13, 20.74], [16.0, 17.66], [11.7, 13.3], [6.5, 8.1]].map(([a, b]) => [6.62, 7.27, a, b, 0.18]);
  const larger = [[21.87, 23.74], [18.85, 20.7]].map(([a, b]) => [10.43, 11.44, a, b, 0.18]);
  const exits = LEVELS.map((y) => [8.02, 8.95, y + 0.02, y + 2.3, 0.15]);
  wall(WEST, M.brick, RETURN, FRONT_D, 0, BRICK_TOP, [...small, ...larger, ...exits]);
  for (const h of [...small, ...larger]) sash(WEST, h[0], h[1], h[2], h[3], 0.18);
  for (const h of exits) { quad(M.teal, [WEST.at(h[0], h[2], -0.15), WEST.at(h[1], h[2], -0.15), WEST.at(h[1], h[3], -0.15), WEST.at(h[0], h[3], -0.15)], WEST.out, [[0, 0], [1, 0], [1, 1], [0, 1]]); slab(WEST, M.frame, h[0] + 0.12, h[1] - 0.12, h[3] - 0.4, h[3] - 0.1, -0.15, -0.09); }
  wall(WEST, M.siding, FRONT_D, D, 0, METAL_TOP); wall(north(D), M.siding, 0, SPLIT, 0, METAL_TOP);
  slab(WEST, M.coping, FRONT_D - 0.05, FRONT_D + 0.1, 0, METAL_TOP, 0, 0.06);
  // East: plain brick (no source shows it), stepping down behind the stair box to the low northeast roof
  wall(EAST, M.brick, RETURN, 16.1, 0, BRICK_TOP); wall(EAST, M.brick, 16.1, BOX_END, 0, BOX_TOP + 0.5); wall(EAST, M.brick, BOX_END, D, 0, LOW + 0.8);
  wall(north(D), M.brick, SPLIT, COURT_U, 0, BRICK_TOP); wall(north(D), M.brick, COURT_U, W, 0, LOW + 0.8);
  wall(facing(COURT_U), M.brick, BOX_END, D, LOW, BRICK_TOP); wall(facing(COURT_U), M.brick, 16.1, BOX_END, BOX_TOP, BRICK_TOP);
  wall(north(16.1), M.brick, COURT_U, W, BOX_TOP, BRICK_TOP); wall(north(BOX_END), M.brick, COURT_U, W, LOW, BOX_TOP + 0.5);

  // ---- the teal fire escape: a landing at each door, a half landing to the north, and flights between them ----
  const OUT = 1.15, IN = 0.06;
  /** Railing along a line of points on the outer edge (or an end) of a landing or flight. */
  const rail = (a, b) => {
    const up = (p, h) => [p[0], p[1] + h, p[2]];
    rod(M.teal, up(a, 1), up(b, 1), 0.022); rod(M.teal, up(a, 0.5), up(b, 0.5), 0.016);
    const n = Math.max(1, Math.round(Math.hypot(b[1] - a[1], b[2] - a[2], b[0] - a[0]) / 1.1));
    for (let i = 0; i <= n; i++) { const p = a.map((v, j) => v + (b[j] - v) * i / n); rod(M.teal, p, up(p, 1), 0.02); }
  };
  const landing = (y, d0, d1) => {
    box(M.teal, -OUT, -IN, y - 0.07, y, d0, d1);
    rail([-OUT + 0.03, y, d0 + 0.03], [-OUT + 0.03, y, d1 - 0.03]);
    for (const d of [d0 + 0.2, d1 - 0.2]) rod(M.teal, [-OUT + 0.1, y - 0.08, d], [-0.02, y - 1.0, d], 0.03);
  };
  const flight = (y0, d0, y1, d1, u0, u1) => {               // from the upper end to the lower end, between two distances from the wall
    const n = Math.max(6, Math.round((y0 - y1) / 0.21));
    for (let i = 1; i < n; i++) { const y = y0 - (y0 - y1) * i / n, d = d0 + (d1 - d0) * i / n; box(M.teal, u0 + 0.03, u1 - 0.03, y - 0.03, y, d - 0.11, d + 0.11); }
    for (const u of [u0, u1]) rod(M.teal, [u, y0 - 0.06, d0], [u, y1 - 0.06, d1], 0.045);
    rail([u0, y0, d0], [u0, y1, d1]);
  };
  LEVELS.forEach((y, i) => {
    landing(y, 7.45, 9.8); rail([-OUT + 0.03, y, 7.48], [-0.1, y, 7.48]);
    const next = i + 1 < LEVELS.length ? LEVELS[i + 1] : 0.35, half = (y + next) / 2;
    landing(half, 12, 13.1); rail([-OUT + 0.03, half, 13.07], [-0.1, half, 13.07]);
    flight(y, 9.8, half, 12, -OUT + 0.02, -0.62); flight(half, 12, next, 9.8, -0.56, -0.12);
  });
  box(M.granite, -OUT, -IN, 0, 0.35, 8.8, 9.85);             // the step at the bottom
  for (const d of [8.05, 8.5]) { rod(M.teal, [-0.22, LEVELS[0], d], [-0.22, 26.6, d], 0.025); rod(M.teal, [-0.22, 26.6, d], [0.25, 26.6, d], 0.025); }
  for (let y = LEVELS[0] + 0.3; y < 26.5; y += 0.32) rod(M.teal, [-0.22, y, 8.05], [-0.22, y, 8.5], 0.014);

  // ======== roofs ========
  const flat = (m, u0, u1, y, d0, d1) => quad(m, [[u0, y, d0], [u1, y, d0], [u1, y, d1], [u0, y, d1]], [0, 1, 0], [[u0, d0], [u1, d0], [u1, d1], [u0, d1]]);
  const T = 0.32;                                            // parapets' thickness
  flat(M.roof, 0, W, ROOF, 0, FRONT_D); flat(M.roof, SPLIT, COURT_U, ROOF, FRONT_D, D); flat(M.roof, COURT_U, W, ROOF, FRONT_D, 16.1);
  flat(M.roof, 0, SPLIT, METAL_ROOF, FRONT_D, D); flat(M.lowRoof, COURT_U, W, BOX_TOP, 16.1, BOX_END); flat(M.lowRoof, COURT_U, W, LOW, BOX_END, D);
  /** A parapet strip above a roof. The outer face (skipped) is the wall below carried up; the top is a coping. */
  const parapet = (m, u0, u1, y0, y1, d0, d1, outer, lip = 0.04) => {
    box(m, u0, u1, y0, y1, d0, d1, outer + "tb");
    const o = (f) => (outer.includes(f) ? lip : 0.03); box(M.coping, u0 - o("w"), u1 + o("e"), y1, y1 + 0.09, d0 - o("s"), d1 + o("n"));
  };
  box(M.trim, 0, W, ROOF, STONE_TOP, 0, T, "swetb"); flat(M.coping, 0, W, STONE_TOP + 0.12, 0, T + 0.05); quad(M.coping, [[0, STONE_TOP - 0.05, T + 0.05], [W, STONE_TOP - 0.05, T + 0.05], [W, STONE_TOP + 0.12, T + 0.05], [0, STONE_TOP + 0.12, T + 0.05]], [0, 0, 1], [[0, 0], [W, 0], [W, 0.2], [0, 0.2]]);
  for (const [a, b, f] of [[0, T, "w"], [W - T, W, "e"]]) {   // the stone returns' parapets
    box(M.trim, a, b, ROOF, STONE_TOP, T, RETURN, f + "stb"); box(M.coping, a, b, STONE_TOP, STONE_TOP + 0.12, T + 0.05, RETURN + 0.04, f + "sb");
  }
  parapet(M.brick, 0, T, ROOF, BRICK_TOP, 6.2, FRONT_D, "wsn");
  box(M.brick, -0.05, 0.75, ROOF - 1.2, 26.55, RETURN + 0.05, 6.2); box(M.coping, -0.12, 0.82, 26.55, 26.68, RETURN - 0.02, 6.27);   // the raised pier behind the stone
  parapet(M.brick, W - T, W, ROOF, BRICK_TOP, RETURN + 0.05, 10.3, "esn");
  parapet(M.brick, SPLIT + 3.8, COURT_U, ROOF, BRICK_TOP, D - T, D, "nwe"); parapet(M.brick, COURT_U - T, COURT_U, ROOF, BRICK_TOP, 16.2, D - T - 0.03, "esn");
  parapet(M.brick, W - T, W, BOX_TOP, BOX_TOP + 0.5, 16.1, BOX_END - T, "esn"); parapet(M.brick, COURT_U, W, BOX_TOP, BOX_TOP + 0.5, BOX_END - T, BOX_END, "nwe");
  parapet(M.brick, W - T, W, LOW, LOW + 0.8, BOX_END, D - T, "esn"); parapet(M.brick, COURT_U, W, LOW, LOW + 0.8, D - T, D, "nwe");
  // The metal-clad part stands a little higher than the rest
  quad(M.siding, [[0, ROOF, FRONT_D], [SPLIT, ROOF, FRONT_D], [SPLIT, METAL_TOP, FRONT_D], [0, METAL_TOP, FRONT_D]], [0, 0, -1], [[0, 0], [SPLIT, 0], [SPLIT, 1.4], [0, 1.4]]);
  quad(M.siding, [[SPLIT, ROOF, FRONT_D], [SPLIT, ROOF, D], [SPLIT, METAL_TOP, D], [SPLIT, METAL_TOP, FRONT_D]], [1, 0, 0], [[0, 0], [20, 0], [20, 1.4], [0, 1.4]]);
  parapet(M.coping, 0, T, METAL_ROOF, METAL_TOP, FRONT_D + T, D - T, "wsn"); parapet(M.coping, SPLIT - T, SPLIT, METAL_ROOF, METAL_TOP, FRONT_D + T, D - T, "esn");
  parapet(M.coping, 0, SPLIT, METAL_ROOF, METAL_TOP, FRONT_D, FRONT_D + T - 0.04, "swe"); parapet(M.coping, 0, SPLIT, METAL_ROOF, METAL_TOP, D - T + 0.04, D, "nwe");

  // Stair and elevator boxes at the east wall
  /** A rooftop box with a roof set down inside a low parapet. */
  const house = (m, top, u0, u1, y1, d0, d1, y0 = ROOF) => {
    box(m, u0, u1, y0, y1, d0, d1, "tb"); flat(top, u0 + 0.2, u1 - 0.2, y1 - 0.3, d0 + 0.2, d1 - 0.2);
    for (const q of [[u0 - 0.05, u1 + 0.05, d0 - 0.05, d0 + 0.2], [u0 - 0.05, u1 + 0.05, d1 - 0.2, d1 + 0.05], [u0 - 0.05, u0 + 0.2, d0 + 0.2, d1 - 0.2], [u1 - 0.2, u1 + 0.05, d0 + 0.2, d1 - 0.2]]) box(M.coping, q[0], q[1], y1 - 0.32, y1 + 0.08, q[2], q[3]);
  };
  house(M.brick, M.roof, COURT_U + 0.35, W - 0.03, 30.3, 10.4, 16.03); house(M.brick, M.roof, 21.3, COURT_U + 0.25, 27.8, 10.4, 16.05);
  box(M.door, 21.24, 21.31, ROOF + 0.1, 27.1, 12.7, 13.6);                                    // a door onto the roof
  // The rusty open box at the north wall, with its cowl
  box(M.brick, 14.3, 19.15, ROOF, 27.9, 30.9, D - 0.04, "tb"); flat(M.rust, 14.5, 18.95, 28.0, 31.1, D - 0.24);
  for (const q of [[14.24, 19.21, 30.84, 31.1], [14.24, 19.21, D - 0.24, D + 0.02], [14.24, 14.5, 31.1, D - 0.24], [18.95, 19.21, 31.1, D - 0.24]]) box(M.rust, q[0], q[1], 27.9, 28.9, q[2], q[3]);
  box(M.unit, 15.0, 16.7, 28.0, 29.0, 31.9, 33.0, "b"); box(M.black, 15.2, 16.5, 29.0, 29.06, 32.1, 32.8, "b");
  // The rusty hatch and gutter stains on the front part
  box(M.rust, 11.2, 13.9, ROOF, 25.75, 10.4, 13.1, "b"); box(M.coping, 11.45, 13.65, 25.75, 25.82, 10.65, 12.85, "b");
  for (const [a, b] of [[6.3, 8.2], [8.5, 10.4], [10.7, 12.4]]) box(M.rust, a, b, ROOF, ROOF + 0.08, 14.35, 14.95, "b");
  // Ducts and air handlers, as the aerials show them
  /** A gray roof unit on short legs, with a fan or two on top. */
  const unit = (u0, u1, y, h, d0, d1, fans = 0) => {
    box(M.unit, u0, u1, y + 0.25, y + 0.25 + h, d0, d1); box(M.frame, u0 + 0.15, u1 - 0.15, y, y + 0.25, d0 + 0.15, d1 - 0.15, "tb");
    for (let i = 0; i < fans; i++) disc(M.black, (u0 + u1) / 2, d0 + (d1 - d0) * (i + 0.5) / fans, Math.min((u1 - u0) / 2, (d1 - d0) / fans / 2) * 0.78, y + 0.32 + h, 0.07);
  };
  /** A short round drum: fans, vents and stacks. */
  const disc = (m, u, d, r, top, h, n = 14) => {
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, p = [u + Math.cos(a) * r, d + Math.sin(a) * r], q = [u + Math.cos(b) * r, d + Math.sin(b) * r];
      quad(m, [[p[0], top - h, p[1]], [q[0], top - h, q[1]], [q[0], top, q[1]], [p[0], top, p[1]]], [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)], [[0, 0], [0.3, 0], [0.3, h], [0, h]]);
      if (i < n / 2) { const c = 2 * Math.PI * (n - i - 1) / n, e = 2 * Math.PI * (n - i) / n;
        quad(m, [[p[0], top, p[1]], [q[0], top, q[1]], [u + Math.cos(c) * r, top, d + Math.sin(c) * r], [u + Math.cos(e) * r, top, d + Math.sin(e) * r]], [0, 1, 0], [[0, 0], [0, 0], [0, 0], [0, 0]]); }
    }
  };
  unit(1.0, 2.5, METAL_ROOF, 1.0, 33.0, 35.0); unit(2.5, 4.9, METAL_ROOF, 0.7, 32.7, 34.0);                                          // northwest
  unit(1.4, 3.8, METAL_ROOF, 0.9, 16.3, 18.3); unit(2.6, 3.7, METAL_ROOF, 0.8, 18.3, 20.7); disc(M.unit, 4.4, 19.6, 0.4, METAL_ROOF + 0.9, 0.9);
  unit(16.0, 16.8, ROOF, 0.8, 18.4, 22.8); disc(M.unit, 18.3, 25.6, 0.28, ROOF + 0.7, 0.7);                                           // north wing
  disc(M.unit, 28.9, 6.3, 0.42, ROOF + 1.1, 1.1); disc(M.black, 28.9, 6.3, 0.3, ROOF + 1.15, 0.05); disc(M.unit, 30.1, 5.5, 0.25, ROOF + 0.8, 0.8);
  disc(M.unit, 4.1, 12.6, 0.12, ROOF + 0.6, 0.6); disc(M.unit, 19.5, 5.2, 0.12, ROOF + 0.6, 0.6); disc(M.unit, 14.0, 18.8, 0.2, METAL_ROOF + 0.6, 0.6);
  unit(28.6, 29.9, LOW, 1.5, 30.0, 35.2, 4); unit(26.0, 28.2, BOX_TOP, 0.8, 17.6, 19.0); box(M.unit, 26.0, 26.5, LOW + 0.2, LOW + 0.7, 23, 34);    // condensers over the low roof, duct

  // ======== the 2018 marquee: a dark canopy with rounded corners, without its display ========
  {
    const u0 = 26.05, u1 = 30.95, out = 3.4, R = 0.75, pts = [];
    pts.push([u0, 0.02]);
    for (let i = 0; i <= 6; i++) { const a = Math.PI * i / 12; pts.push([u0 + R - Math.cos(a) * R, out - R + Math.sin(a) * R]); }
    for (let i = 0; i <= 6; i++) { const a = Math.PI * i / 12; pts.push([u1 - R + Math.sin(a) * R, out - R + Math.cos(a) * R]); }
    pts.push([u1, 0.02]);
    const c = (u0 + u1) / 2, low = pts.map(([u, o]) => [c + (u - c) * 0.86, o * 0.9]), ring = (y, list, k = 0) => list.map(([u, o]) => [u + Math.sign(u - c) * k, y, -(o + (o > 1 ? k : 0))]);
    const band = (m, a, b) => { for (let i = 0; i + 1 < a.length; i++) { const v = [(a[i][0] + a[i + 1][0]) / 2 - c, 0, (a[i][2] + a[i + 1][2]) / 2 + 1.3]; quad(m, [a[i], a[i + 1], b[i + 1], b[i]], v, [[0, 0], [1, 0], [1, 1], [0, 1]]); } };
    /** Fills the canopy's top or bottom, in strips across from one side to the other. */
    const cap = (m, r, up) => { const n = r.length; for (let i = 0; i < n / 2 - 1; i++) quad(m, [r[i], r[i + 1], r[n - 2 - i], r[n - 1 - i]], [0, up, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]); };
    band(M.marquee, ring(4.72, pts), ring(5.36, pts)); band(M.marquee, ring(4.46, low), ring(4.72, pts));
    cap(M.marquee, ring(5.36, pts), 1); cap(M.marquee, ring(4.46, low), -1);
    for (const y of [4.74, 5.23]) { const a = ring(y, pts, 0.05), b = ring(y + 0.09, pts, 0.05); band(M.rim, a, b); cap(M.rim, b, 1); cap(M.rim, a, -1); }
    for (const u of [27.2, 29.75]) { rod(M.frame, [u, 5.4, -2.5], [u, 9.25, -0.05], 0.035); slab(SOUTH, M.frame, u - 0.07, u + 0.07, 9.05, 9.45, 0, 0.07); }
  }

  // ======== one mesh for each material ========
  const group = new THREE.Group(); group.name = "Getz Theater Center, 72 E 11th St";
  for (const [m, b] of bins) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const [cx, cz] = centreAt(origin); group.position.set(cx, 0, cz);
  return group;
}
