// The former Blommer Chocolate factory, 600 W Kinzie St, Chicago (Fulton River District), as it stood in December 2026: closed
// in 2024, vacant, not demolished. A four-story brick block with ribbons of glass block, and on its roof a crowd of metal
// sheds, silos, cooling towers, fan units and pipes.
//
// Where the numbers come from (sources: model-library/blommer-chocolate/blommer-chocolate.md):
//   - Measured, Cook County's 2025 orthophoto (3 in. a pixel; about +-0.4 m): the outline, every rooftop shed, silo, cooling
//     tower, fan unit, skylight and pipe that is placed by coordinates below, the roofs' colors and the main roof's stains.
//   - Measured, Cook County's 2022 LiDAR (ISGS, 2 ft grid): the heights. The survey's bare ground tilts under the building,
//     because Kinzie St falls to the east (the roof is 13.0 m above the west sidewalk and 15.7 m above the east one). The roof
//     is level, so here it is 14.4 m above a flat street, and each rooftop height is its rise above the roof beside it (+-0.7 m).
//   - Scaled, a 2019 photo of the east side (CC BY-SA 4.0): the ribbons, their windows, the roll door, the east sheds' order,
//     the dust collector on its legs, the stack, the steel platform at the north-east corner.
//   - Seen, a 1998 photo of the Kinzie side (CC BY 2.0): its ribbons, the darker brick below at the east, the pale stripe.
// Assumed: the west wall (ribbons like Kinzie's, two dock doors), a plain north wall, the materials of walls no photo shows, the
//   heights of pipes and railings, the stains' exact shapes, the sidewalks' joints. The painted signs, the wall's lettering and
//   any mural or graffiti are left out: no open photo shows where the mural is.
// It replaces OpenStreetMap way 149372365, whose outline sits about 1 m west of the walls in the orthophoto.
//
//   import * as THREE from "three";
//   import { buildBlommerChocolate } from "./blommer-chocolate.js";
//   scene.add(buildBlommerChocolate({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, round "origin" ([lon, lat]). It needs a DOM with <canvas>.
export const BLOMMER_CHOCOLATE_CENTRE = [-87.643629, 41.889406];
const KX = 111320 * Math.cos(BLOMMER_CHOCOLATE_CENTRE[1] * Math.PI / 180), KZ = 111070;
const lonLat = (x, z) => [BLOMMER_CHOCOLATE_CENTRE[0] + x / KX, BLOMMER_CHOCOLATE_CENTRE[1] - z / KZ];
export const BLOMMER_CHOCOLATE_BBOX = [...lonLat(-52, 34), ...lonLat(56, -31.5)];   // west, south, east, north

// way 149372365, in meters from the center
const OSM_RING = [[-47.31, -28.33], [1.43, -29.21], [33.66, -29.79], [33.7, -27.68], [33.84, -19.81], [49.35, -20.09], [50.19, 26.23], [50.2, 27.12], [-46.28, 28.86], [-47.31, -28.33]];

/** Meters east and south of the origin for this model's own center. */
function offset(origin) {
  return [(BLOMMER_CHOCOLATE_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - BLOMMER_CHOCOLATE_CENTRE[1]) * 111070];
}

/** The basemap building this model replaces, as closed rings [x, z, x, z, ...] round the origin. */
export function blommerChocolateBuildingFootprints(origin = BLOMMER_CHOCOLATE_CENTRE) {
  const [ox, oz] = offset(origin);
  return [OSM_RING.flatMap(([x, z]) => [x + ox, z + oz])];
}
export const blommerChocolateSite = blommerChocolateBuildingFootprints;

// ---- the block, in its own frame: u along Kinzie to the east, v to the south; turned 1 degree from the compass ----
const TURN = 0.0175;
const W = -45.65, E = 51.0, S = 28.1, N = -30.0, NE_V = -20.7, NE_U = 35.3;       // the walls; the north-east corner is notched
const ROOF = 14.4, TOP = 14.95;                                                  // the main roof and its parapet
const RIBBONS = [[2.4, 4.3], [7.1, 9.3], [11.2, 13.4]];                          // the glass block, bottom and top
const SEAM = 4.4;                                                                // white roof west of this, grey to the east

/** A repeatable random number stream, so every build is the same. */
const seeded = (a) => () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

/** Paint the textures: brick, glass block, ribbed metal, and the main roof's two membranes. */
function paint(THREE) {
  const canvas = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  };
  /* Brick in running bond: one tile is 16 bricks by 32 courses, 3.6 x 2.4 m. */
  const brick = (base, seed) => canvas(512, 512, (g, w, h) => {
    const r = seeded(seed); g.fillStyle = "#9b8a78"; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 32; j++) for (let i = -1; i < 16; i++) {
      const k = 0.86 + r() * 0.26, x = i * 32 + (j % 2) * 16;
      g.fillStyle = "rgb(" + base.map((c) => Math.round(Math.min(255, c * k))).join(",") + ")"; g.fillRect(x + 1, j * 16 + 1, 30, 14);
      if (i === -1 && j % 2) g.fillRect(w - 15, j * 16 + 1, 30, 14);
    }
  });
  /* Glass block: 8 x 8 blocks to 1.6 m, uneven in tone. */
  const glass = canvas(512, 512, (g, w) => {
    const r = seeded(7); g.fillStyle = "#6c7270"; g.fillRect(0, 0, w, w);
    for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
      const k = Math.round(126 + r() * 34); g.fillStyle = "rgb(" + (k - 4) + "," + (k + 3) + "," + k + ")"; g.fillRect(i * 32 + 2, j * 32 + 2, 28, 28);
      g.fillStyle = "rgba(225,235,232,.20)"; g.fillRect(i * 32 + 6, j * 32 + 6, 9, 9);
    }
  });
  /* Ribbed metal, drawn light and tinted by each material: ribs run up the wall. */
  const ribs = canvas(256, 256, (g, w) => {
    const r = seeded(11); g.fillStyle = "#f4f4f2"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 8; i++) { g.fillStyle = "#b9bab8"; g.fillRect(i * 32, 0, 5, w); g.fillStyle = "#ffffff"; g.fillRect(i * 32 + 5, 0, 4, w); }
    for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(110,95,80," + (r() * 0.10).toFixed(3) + ")"; g.fillRect(r() * w, r() * w, 3 + r() * 6, 30 + r() * 120); }
  });
  /* The main roof, over the whole outline: u across, v down. */
  const roof = canvas(1024, 616, (g, w, h) => {
    const r = seeded(23), X = (u) => (u - W) / (E - W) * w, Y = (v) => (v - N) / (S - N) * h;
    const area = (u0, u1, v0, v1, c) => { g.fillStyle = c; g.fillRect(X(u0), Y(v0), X(u1) - X(u0), Y(v1) - Y(v0)); };
    g.fillStyle = "#edece8"; g.fillRect(0, 0, w, h);
    /* Ponding stains between the drains: rows and columns read from the orthophoto. */
    for (const u of [-41.5, -34, -27, -20, -14.5]) for (const v of [-26.5, -18.5, -11.5, -4.5, 4, 10.5, 18.5, 25]) {
      const big = 1.3 + r() * 1.2;
      for (let i = 0; i < 46; i++) {
        const a = r() * 6.283, d = Math.sqrt(r()) * big, s = 3 + r() * 9; g.fillStyle = "rgba(" + (r() < 0.25 ? "112,96,88" : "158,140,131") + "," + (0.12 + r() * 0.2).toFixed(2) + ")";
        g.beginPath(); g.ellipse(X(u + Math.cos(a) * d * 1.15), Y(v + Math.sin(a) * d), s, s * (0.5 + r() * 0.7), r() * 3, 0, 6.3); g.fill();
      }
    }
    /* The grey walkway strips. */
    const grey = "#9c9a94";
    area(-36.5, -12, -27.2, -25.6, grey); area(-12.8, -11.2, -26.5, 14.5, grey); area(-10.5, -0.8, -16.2, -14.7, grey); area(-1, 0.8, N, -9, grey); area(-12.8, -4.4, 14, 20.3, grey); area(-6, -4.4, 20, 27.2, grey);
    g.strokeStyle = grey; g.lineWidth = 17; g.beginPath(); g.moveTo(X(-37), Y(-24.5)); g.lineTo(X(-12), Y(0.5)); g.stroke(); area(-38.3, -34, -26, -22.4, "#8f918e");
    /* The grey membrane east of the seam: patched, streaked, darker by the equipment. */
    area(SEAM, E, N, S, "#a3a39f");
    for (let i = 0; i < 240; i++) {
      const u = SEAM + r() * (E - SEAM), v = N + r() * (S - N), k = Math.round(120 + r() * 75);
      g.fillStyle = "rgba(" + k + "," + k + "," + (k - 5) + "," + (0.12 + r() * 0.22).toFixed(2) + ")"; g.fillRect(Math.max(X(SEAM), X(u)), Y(v), 6 + r() * 42, 5 + r() * 26);
    }
    for (let i = 0; i < 26; i++) { g.fillStyle = "rgba(80,68,58," + (0.08 + r() * 0.16).toFixed(2) + ")"; g.beginPath(); g.ellipse(X(6 + r() * 43), Y(11 + r() * 16), 5 + r() * 16, 3 + r() * 9, r() * 3, 0, 6.3); g.fill(); }
  });
  roof.wrapS = roof.wrapT = THREE.ClampToEdgeWrapping;
  return { tan: brick([181, 133, 95], 3), red: brick([134, 82, 66], 5), glass, ribs, roof };
}

/** Build the factory as one group, one mesh per material. */
export function buildBlommerChocolate({ THREE, origin = BLOMMER_CHOCOLATE_CENTRE }) {
  const T = paint(THREE), group = new THREE.Group(), store = new Map(); group.name = "blommer-chocolate";
  /* Each material's color, its texture and that texture's size in meters. */
  const M = {
    brick: ["#ffffff", T.tan, 3.6, 2.4], red: ["#ffffff", T.red, 3.6, 2.4], glass: ["#ffffff", T.glass, 3.2, 3.2], roof: ["#ffffff", T.roof, 1, 1],
    white: ["#e9ebea", T.ribs, 2.4, 9], silver: ["#c3c8c9", T.ribs, 2.4, 9], tan: ["#cdb898", T.ribs, 2.4, 9], tanRoof: ["#c6bba8"], cream: ["#d9ccb6"], pale: ["#efefeb"], stone: ["#c4bdb0"],
    greyRoof: ["#7d807b"], galv: ["#a9aeae"], steel: ["#6d7170"], dark: ["#2f3231"], black: ["#3b3d3d"], rust: ["#8a5a3c"], yellow: ["#d2a92f"], blue: ["#3f5fb8"],
    window: ["#4c5a5e"], door: ["#77746c"], walk: ["#bdb9b0"], asphalt: ["#8b8a86"], sky: ["#b4c2c8"],
  };
  const R = (k) => { if (!store.has(k)) store.set(k, { p: [], n: [], t: [] }); return store.get(k); };
  /** One flat four-cornered face, counterclockwise from outside; texture coordinates come from the wall's own meters. */
  const quad = (k, a, b, c, d, uv) => {
    const e = b.map((v, i) => v - a[i]), f = d.map((v, i) => v - a[i]);
    let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    const [, , sw = 1, sh = 1] = M[k], o = R(k), at = (q) => k === "roof" ? [(q[0] - W) / (E - W), 1 - (q[2] - N) / (S - N)]
      : Math.abs(n[1]) > 0.7 ? [q[0] / sw, q[2] / sh] : Math.abs(n[0]) > Math.abs(n[2]) ? [q[2] / sw, q[1] / sh] : [q[0] / sw, q[1] / sh];
    for (const q of [a, b, c, a, c, d]) { o.p.push(...q); o.n.push(...n); o.t.push(...(uv || at(q))); }
  };
  /** A box in the block's frame. "skip" names faces to leave out: t b n s e w. */
  const box = (k, u0, u1, v0, v1, y0, y1, skip = "b", top = k) => {
    if (!skip.includes("t")) quad(top, [u0, y1, v1], [u1, y1, v1], [u1, y1, v0], [u0, y1, v0]);
    if (!skip.includes("b")) quad(k, [u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]);
    if (!skip.includes("s")) quad(k, [u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]);
    if (!skip.includes("n")) quad(k, [u1, y0, v0], [u0, y0, v0], [u0, y1, v0], [u1, y1, v0]);
    if (!skip.includes("e")) quad(k, [u1, y0, v1], [u1, y0, v0], [u1, y1, v0], [u1, y1, v1]);
    if (!skip.includes("w")) quad(k, [u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]);
  };
  /** A round drum or cone, smooth-sided, with a top. */
  const drum = (k, u, v, r, y0, y1, n = 16, r1 = r, top = k) => {
    const o = R(k), c = R(top);
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * Math.PI, b = (i + 1) / n * 2 * Math.PI, P = (t, q, y) => [u + Math.cos(t) * q, y, v + Math.sin(t) * q], sl = (r - r1) / (y1 - y0), nn = (t) => { const l = Math.hypot(1, sl); return [Math.cos(t) / l, sl / l, Math.sin(t) / l]; };
      for (const [t, q, y] of [[a, r, y0], [b, r1, y1], [b, r, y0], [a, r, y0], [a, r1, y1], [b, r1, y1]]) { o.p.push(...P(t, q, y)); o.n.push(...nn(t)); o.t.push(t * r / 2.4, y / 9); }
      if (r1 > 0.02) for (const q of [[u, y1, v], P(b, r1, y1), P(a, r1, y1)]) { c.p.push(...q); c.n.push(0, 1, 0); c.t.push(q[0], q[2]); }
    }
  };
  /** A pipe through a list of points [u, y, v], with eight sides. */
  const pipe = (k, r, pts, n = 8) => {
    const o = R(k);
    for (let s = 0; s + 1 < pts.length; s++) {
      const a = new THREE.Vector3(...pts[s]), b = new THREE.Vector3(...pts[s + 1]), d = b.clone().sub(a).normalize(), x = new THREE.Vector3(Math.abs(d.y) > 0.9 ? 1 : 0, Math.abs(d.y) > 0.9 ? 0 : 1, 0).cross(d).normalize(), y = d.clone().cross(x);
      a.addScaledVector(d, -r * 0.6); b.addScaledVector(d, r * 0.6);
      const dir = (i) => { const t = i / n * 2 * Math.PI; return x.clone().multiplyScalar(Math.cos(t)).addScaledVector(y, Math.sin(t)); };
      for (let i = 0; i < n; i++) {
        const p = dir(i), q = dir(i + 1), at = (c, e) => c.clone().addScaledVector(e, r);
        for (const [c, e] of [[a, p], [a, q], [b, q], [a, p], [b, q], [b, p]]) { const w = at(c, e); o.p.push(w.x, w.y, w.z); o.n.push(e.x, e.y, e.z); o.t.push(0, 0); }
        for (const [c, e0, e1, m] of [[a, q, p, -1], [b, p, q, 1]]) for (const w of [c, at(c, e0), at(c, e1)]) { o.p.push(w.x, w.y, w.z); o.n.push(d.x * m, d.y * m, d.z * m); o.t.push(0, 0); }
      }
    }
  };
  /** A pipe-rail fence along points [u, v] at height y. */
  const rail = (k, y, pts, h = 1.05) => {
    for (let s = 0; s + 1 < pts.length; s++) {
      const [a, b] = [pts[s], pts[s + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / 1.8));
      for (const t of [h, h * 0.55]) pipe(k, 0.035, [[a[0], y + t, a[1]], [b[0], y + t, b[1]]], 4);
      for (let i = 0; i <= n; i++) { const u = a[0] + (b[0] - a[0]) * i / n, v = a[1] + (b[1] - a[1]) * i / n; box(k, u - 0.03, u + 0.03, v - 0.03, v + 0.03, y - 0.05, y + h - 0.05); }
    }
  };
  /** Orthophoto coordinates (x, z) into the block's frame. */
  const F = (x, z) => [x - TURN * z, z + TURN * x];
  /** A box given by its orthophoto extent. */
  const obox = (k, x0, x1, z0, z1, y0, y1, top = k, skip = "b") => { const [u, v] = F((x0 + x1) / 2, (z0 + z1) / 2), a = (x1 - x0) / 2, b = (z1 - z0) / 2; box(k, u - a, u + a, v - b, v + b, y0, y1, skip, top); return [u - a, u + a, v - b, v + b]; };
  /** A metal shed: ribbed walls down into the roof, a flat top, and a thin edge trim that stands proud. */
  const shed = (k, top, x0, x1, z0, z1, y1, y0 = ROOF - 0.3) => {
    const q = obox(k, x0, x1, z0, z1, y0, y1, top), [a, b, c, d] = q, e = 0.09, i = 0.16;
    for (const [p, r, s, t] of [[a - e, b + e, c - e, c + i], [a - e, b + e, d - i, d + e], [a - e, a + i, c + i, d - i], [b - i, b + e, c + i, d - i]]) box(top === "greyRoof" ? "cream" : "pale", p, r, s, t, y1 - 0.18, y1 + 0.1, "");
    return q;
  };
  /** A fan unit: a cabinet, dark louvers round its foot, and fans on top in nu x nv. */
  const fans = (k, x0, x1, z0, z1, h, nu, nv, y = ROOF, blades = 4) => {
    const [a, b, c, d] = obox(k, x0, x1, z0, z1, y + 0.35, y + h, k, ""); box("black", a + 0.12, b - 0.12, c + 0.12, d - 0.12, y - 0.05, y + 0.5, "tb");
    const r = Math.min((b - a) / nu, (d - c) / nv) * 0.42;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const u = a + (b - a) * (i + 0.5) / nu, v = c + (d - c) * (j + 0.5) / nv; drum(k, u, v, r * 1.08, y + h - 0.05, y + h + 0.14, 16, r * 1.08, "dark");
      for (let q = 0; q < blades; q++) { const t = q * Math.PI / blades, s = Math.sin(t) * r * 0.9, m = Math.cos(t) * r * 0.9; pipe("steel", 0.045, [[u - m, y + h + 0.17, v - s], [u + m, y + h + 0.17, v + s]], 4); }
      drum("steel", u, v, r * 0.2, y + h + 0.1, y + h + 0.24, 8);
    }
  };

  // ---- the ground: sidewalks on Desplaines and Kinzie, the concrete strip on the east ----
  box("walk", -50.6, W, N, S, -0.1, 0.12); box("walk", -50.6, 52.6, S, 32.9, -0.1, 0.12); box("asphalt", E, 54.6, NE_V, S, -0.1, 0.07);
  for (let u = -47; u < 52; u += 3.05) box("stone", u, u + 0.05, S + 0.1, 32.8, 0.05, 0.17);
  for (let v = -28; v < 28; v += 3.05) box("stone", -50.5, W - 0.1, v, v + 0.05, 0.05, 0.17);
  for (const u of [2.8, 8.3]) box("steel", u, u + 3.2, 29.2, 31.5, 0.05, 0.19);                     // the two sidewalk hatches on Kinzie

  // ---- the brick block: full-width courses, set back at the ribbons, which the glass block then fills ----
  const slab = (k, y0, y1, d, skip) => { box(k, W + d, NE_U - d, N + d, NE_V + d, y0, y1, skip + "s"); box(k, W + d, E - d, NE_V + d, S - d, y0, y1, skip + "n"); quad(k, [E - d, y0, NE_V + d], [NE_U - d, y0, NE_V + d], [NE_U - d, y1, NE_V + d], [E - d, y1, NE_V + d]); };
  slab("brick", 0, 14.2, 0.3, "bt");                                                               // the core behind the ribbons
  const courses = [[0, RIBBONS[0][0]], [RIBBONS[0][1], RIBBONS[1][0]], [RIBBONS[1][1], RIBBONS[2][0]], [RIBBONS[2][1], TOP]];
  /** One wall: brick courses, the piers at its ends, glass between, windows and mullions. "side" is s, w or e. */
  const wall = (side, a, b, ends, redTo) => {
    const lay = (k, p, q, y0, y1, din, dout) => { const w = side === "s" ? [p, q, S - din, S + dout] : side === "e" ? [E - din, E + dout, p, q] : [W - dout, W + din, p, q]; box(k, ...w, y0, y1, ""); };
    const T = 0.34;
    courses.forEach(([y0, y1], i) => {
      const split = i < 2 && redTo ? redTo : null, yr = i === 1 ? 5.3 : y1;
      if (!split) return lay("brick", a, b, y0, y1, T, 0);
      lay("red", split[0], split[1], y0, yr, T, 0); if (yr < y1) lay("brick", split[0], split[1], yr, y1, T, 0);
      if (split[0] > a) lay("brick", a, split[0], y0, y1, T, 0); if (split[1] < b) lay("brick", split[1], b, y0, y1, T, 0);
    });
    RIBBONS.forEach(([y0, y1], i) => {
      const [g0, g1] = ends; lay(redTo && i === 0 && redTo[0] <= a + 1 ? "red" : "brick", a, g0, y0, y1, T, 0); lay(redTo && i === 0 && redTo[1] >= b - 1 ? "red" : "brick", g1, b, y0, y1, T, 0);
      lay("glass", g0, g1, y0, y1, 0.32, -0.1); lay("stone", g0 - 0.1, g1 + 0.1, y0 - 0.12, y0 + 0.05, 0.2, 0.09);
      const n = Math.round((g1 - g0) / 5.9), step = (g1 - g0) / n;
      for (let j = 0; j < n; j++) {
        const c = g0 + step * (j + 0.5); if (j) lay("steel", g0 + step * j - 0.05, g0 + step * j + 0.05, y0 + 0.02, y1 - 0.02, 0.2, -0.04);
        const odd = (j * 5 + i * 3) % 7; lay("pale", c - 0.52, c + 0.52, y0 + 0.06, y0 + 1.42, 0.2, -0.03); lay(odd === 2 ? "rust" : "window", c - 0.42, c + 0.42, y0 + 0.16, y0 + 1.32, 0.14, 0.02);
        if (odd === 5 && i) { lay("galv", c + 0.9, c + 2.3, y0 + 0.5, y0 + 1.7, 0.2, 0.75); lay("dark", c + 1.0, c + 2.2, y0 + 0.42, y0 + 0.55, 0.1, 0.7); }   // a vent hood
      }
    });
    lay("stone", a - (side === "s" ? 0.1 : 0), b + (side === "s" ? 0.1 : 0), TOP - 0.02, TOP + 0.12, 0.42, 0.1);
  };
  wall("s", W, E, [W + 1.4, E - 1.4], [SEAM, E]);
  wall("e", NE_V, S - 0.34, [-14.3, S - 1.4], [3.2, S - 0.34]);
  wall("w", N, S - 0.34, [N + 2, S - 1.6], null);
  /* The plain north walls and their parapets. */
  box("brick", W + 0.34, NE_U, N, N + 0.34, 0, TOP, ""); box("brick", NE_U - 0.34, NE_U, N + 0.34, NE_V + 0.34, 0, TOP, ""); box("brick", NE_U, E - 0.34, NE_V, NE_V + 0.34, 0, TOP, "");
  box("stone", W + 0.4, 4.6, N - 0.1, N + 0.42, TOP - 0.02, TOP + 0.12, "");
  /* The pale stripe low on the east corner, and the doors. */
  box("stone", 24, E + 0.03, S - 0.1, S + 0.06, 1.35, 1.6, ""); box("stone", E - 0.1, E + 0.06, -8, S - 0.06, 1.35, 1.6, "");
  box("door", E - 0.1, E + 0.08, -14.2, -9.7, 0, 2.1); box("black", E - 0.12, E + 0.4, -14.5, -9.4, 2.05, 2.25, ""); for (let y = 0.4; y < 2; y += 0.4) box("steel", E, E + 0.11, -14.1, -9.8, y, y + 0.05, "");
  box("pale", 6, 7.2, S - 0.1, S + 0.08, 0.1, 2.3); box("window", 46.2, 48.8, S - 0.14, S + 0.13, 0.1, 2.2);
  for (const v of [-24, 14]) { box("door", W - 0.08, W + 0.1, v, v + 4, 0.1, 2.3); box("steel", W - 0.14, W + 0.06, v - 0.2, v + 4.2, 2.25, 2.39, ""); }
  pipe("stone", 0.26, [[E + 0.34, 0.1, 7.6], [E + 0.34, 16.6, 7.6]]); box("stone", E - 0.05, E + 0.8, 6.9, 8.3, 16.5, 18.3, "");   // the tall grey pipe on the east wall

  // ---- the main roof ----
  quad("roof", [W + 0.3, ROOF, NE_V], [NE_U, ROOF, NE_V], [NE_U, ROOF, N + 0.3], [W + 0.3, ROOF, N + 0.3]);
  quad("roof", [W + 0.3, ROOF, S - 0.3], [E - 0.3, ROOF, S - 0.3], [E - 0.3, ROOF, NE_V], [W + 0.3, ROOF, NE_V]);

  // ---- the roof's big volumes ----
  shed("white", "pale", -45.6, -38.5, -28.9, -21.7, 19.7);                                         // the white stair and machine room, north-west
  { const [a, b, c, d] = shed("cream", "cream", -9.2, 6.3, -8.6, 14.4, 22.0);                       // the long cream penthouse, with skylights and vents
    for (const v of [-6, -1.6, 4.1, 10]) for (const u of [-3.6, 2.4]) { box("pale", u - 1.05, u + 1.05, v - 0.62, v + 0.62, 21.9, 22.22); box("sky", u - 0.92, u + 0.92, v - 0.5, v + 0.5, 22.1, 22.38); }
    for (const v of [-3.5, 2.5]) { drum("galv", 2.4, v, 0.42, 21.9, 22.7, 12); drum("pale", 2.4, v, 0.6, 22.7, 23.0, 12, 0.2); } box("stone", a + 0.2, b - 0.2, 7.2, 7.3, 21.95, 22.06);
    for (const v of [-4, 3, 10]) box("galv", a - 0.9, a + 0.1, v - 0.6, v + 0.6, 18.4, 19.7, "");
    box("galv", -14, -0.2, c - 1.6, c - 0.2, 16.2, 17.4, ""); for (const u of [-13, -7, -1]) box("steel", u - 0.1, u + 0.1, c - 1.2, c - 0.9, ROOF - 0.05, 16.3); }   // the long duct on its north side
  /* The tan metal-roofed penthouse: a notched plan, standing seams running north and south. */
  { const y = 20.7, a = [6.0, 39.4], v = [-14.3, 9.8], c = [14.2, 4.2];
    const wallK = "tan", o = 12.9; box(wallK, c[0], a[1], v[0], v[1], ROOF - 0.3, y, "b", "tanRoof"); box(wallK, a[0], c[0], v[0], -7.6, ROOF - 0.3, y, "be", "tanRoof"); box(wallK, o, c[0], c[1], v[1], ROOF - 0.3, y, "be", "tanRoof");
    for (let u = a[0] + 0.35; u < a[1]; u += 0.68) { const s = u < o ? [[v[0], -7.6]] : u < c[0] ? [[v[0], -7.6], [c[1], v[1]]] : [v]; for (const [p, q] of s) box("cream", u - 0.035, u + 0.035, p + 0.05, q - 0.05, y - 0.02, y + 0.07); }
    box("galv", a[1], a[1] + 1.5, -13.2, 0.6, 19.3, 19.9, "w"); box("galv", a[1], a[1] + 1.5, 5, 9.2, 19.3, 19.9, "w"); box("steel", a[1] - 0.05, a[1] + 1.2, -13, 0.3, ROOF - 0.1, 19.35, "wt"); box("steel", a[1] - 0.05, a[1] + 1.2, 5.2, 9, ROOF - 0.1, 19.35, "wt");
    box("cream", 39.8, 42.4, 1.6, 3.6, 19.5, 22.3, ""); for (const u of [40, 42.2]) for (const w of [1.8, 3.4]) box("steel", u - 0.07, u + 0.07, w - 0.07, w + 0.07, ROOF - 0.05, 19.6); }
  fans("galv", 8.4, 10.7, -2.4, 3.4, 2.5, 2, 4); rail("steel", ROOF, [[6.5, -3.2], [13.9, -3.2]]); rail("steel", ROOF, [[6.6, 4.0], [12.7, 4.0]]);
  /* The tall tan bean tower on the north side, a step higher at its south-east corner. */
  shed("tan", "greyRoof", 4.6, 35.0, -30.6, -20.5, 26.0); shed("tan", "greyRoof", 31.1, 34.6, -26.9, -20.9, 29.4, 25.8);
  /* Its siding hangs down over the brick on the north and east walls (the 2019 photo). */
  box("tan", 5.03, NE_U + 0.17, N - 0.27, N + 0.1, 8.2, ROOF, ""); box("tan", NE_U - 0.05, NE_U + 0.17, N + 0.1, NE_V + 0.2, 8.2, ROOF, "");
  pipe("cream", 0.17, [[5.4, 26.14, -25.6], [15, 26.14, -26]]); for (let u = 5.8; u < 24; u += 1.05) box("stone", u, u + 0.8, -27.5, -26.8, 25.95, 26.07); for (let u = 5.8; u < 15; u += 1.05) box("stone", u, u + 0.8, -24.9, -24.2, 25.95, 26.07);
  rail("galv", 26.05, [[31, -30.0], [34.5, -30.0], [34.5, -27.1]]);
  /* The four sheds along the east wall, from the north: brick tower, white shed over a windowed penthouse, white tower, brick and tan tower, white tower. */
  box("brick", 44.9, E + 0.03, NE_V - 0.03, -14.3, 12, 19.0, "b", "greyRoof"); for (const q of [[44.8, E + 0.13, NE_V - 0.13, NE_V + 0.3], [44.8, E + 0.13, -14.6, -14.2], [44.8, 45.2, NE_V + 0.3, -14.6], [E - 0.3, E + 0.13, NE_V + 0.3, -14.6]]) box("stone", ...q, 18.95, 19.2, "");
  box("brick", 40.9, 49.0, -13.4, -3.4, ROOF - 0.3, 16.7, "b", "greyRoof"); for (const v of [-12.2, -7.4]) { box("pale", 48.9, 49.07, v, v + 3.8, 15.0, 16.35, ""); for (let i = 0; i < 4; i++) box("window", 48.95, 49.12, v + 0.1 + i * 0.93, v + 0.9 + i * 0.93, 15.1, 16.25, ""); }
  shed("white", "pale", 44.6, 48.6, -13.7, -4.2, 18.8, 16.5); box("pale", 49.0, 49.5, -13.4, -3.4, 16.5, 16.72, "w"); rail("steel", ROOF + 0.55, [[E - 0.2, -14.2], [E - 0.2, -3]]);
  shed("white", "pale", 44.8, 51.35, -2.6, 2.9, 25.0); shed("white", "pale", 45.6, 52.0, 15.0, 21.2, 25.4);
  { box("brick", 45.2, E + 0.03, 3.6, 11.0, ROOF - 0.3, 17.6, "b", "greyRoof"); box("stone", E - 0.4, E + 0.13, 3.55, 11.05, 17.55, 17.75, ""); rail("steel", 17.6, [[E - 0.3, 3.8], [E - 0.3, 10.8], [45.4, 10.8]]); }
  shed("tan", "cream", 46.6, 51.85, 10.95, 14.85, 21.4); shed("white", "pale", 49.2, 52.0, 21.4, 23.6, 17.3);
  box("dark", E + 0.2, E + 0.5, 12.6, 13.6, 16.1, 16.7, "");

  // ---- the dust collector on its legs at Kinzie, with its black elbow and yellow ladder ----
  { const [cu, cv] = F(47.7, 25.6), a = 1.75; for (const i of [-1, 1]) for (const j of [-1, 1]) box("galv", cu + i * a - 0.1, cu + i * a + 0.1, cv + j * a - 0.1, cv + j * a + 0.1, ROOF - 0.05, 20.8);
    for (const y of [16.2, 18.6]) for (const s of [-1, 1]) { box("galv", cu - a, cu + a, cv + s * a - 0.06, cv + s * a + 0.06, y, y + 0.14, ""); box("galv", cu + s * a - 0.06, cu + s * a + 0.06, cv - a, cv + a, y, y + 0.14, ""); }
    box("galv", cu - a - 0.12, cu + a + 0.12, cv - a - 0.12, cv + a + 0.12, 20.5, 25.4, ""); const y0 = 16.6, y1 = 20.52, r = 0.3, q = a, C = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
    C.forEach(([i, j], n) => { const [k, l] = C[(n + 1) % 4]; quad("galv", [cu + i * r, y0, cv + j * r], [cu + k * r, y0, cv + l * r], [cu + k * q, y1, cv + l * q], [cu + i * q, y1, cv + j * q]); });
    drum("steel", cu, cv, 0.32, ROOF - 0.05, 16.7, 10); for (const y of [21.8, 23.4]) box("steel", cu - a - 0.2, cu + a + 0.2, cv - a - 0.2, cv + a + 0.2, y, y + 0.1, "");
    rail("yellow", 25.4, [[cu - a, cv - a], [cu + a, cv - a], [cu + a, cv + a], [cu - a, cv + a], [cu - a, cv - a]]);
    const lu = cu + a + 0.35; for (const s of [-0.25, 0.25]) pipe("yellow", 0.04, [[lu, 15, cv + s], [lu, 26.2, cv + s]], 4); for (let y = 15.3; y < 26; y += 0.42) pipe("yellow", 0.025, [[lu, y, cv - 0.25], [lu, y, cv + 0.25]], 4);
    pipe("black", 0.4, [[cu - 0.6, 24.6, cv - a + 0.2], [cu - 0.6, 24.6, cv - a - 0.75], [cu - 0.6, 24.0, cv - a - 1.05], [cu - 0.6, ROOF + 0.4, cv - a - 1.05]], 12); }

  // ---- the two big silos, their caps, legs and the pipe bridge west of them ----
  for (const z of [12.9, 18.0]) { const [u, v] = F(16.0, z); drum("galv", u, v, 2.45, 17.6, 27.2, 28); drum("galv", u, v, 2.45, 27.2, 27.75, 28, 0.9); drum("cream", u - 1.35, v, 0.85, 27.3, 28.5, 16); drum("steel", u, v, 0.5, 15.2, 17.7, 14, 2.4);
    for (const y of [20, 22.4, 24.8]) drum("steel", u, v, 2.5, y, y + 0.12, 28); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.5; box("steel", u + Math.cos(a) * 2.2 - 0.11, u + Math.cos(a) * 2.2 + 0.11, v + Math.sin(a) * 2.2 - 0.11, v + Math.sin(a) * 2.2 + 0.11, ROOF - 0.05, 18); }
    const p = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * 2 * Math.PI; p.push([u + Math.cos(a) * 2.3, v + Math.sin(a) * 2.3]); } rail("steel", 27.25, p); }
  for (const [z, y] of [[15.4, 22.6], [16.2, 22.9], [16.9, 22.6]]) pipe("pale", 0.13, [[3.6, ROOF, z], [3.6, y, z], [14.2, y, z]], 6); box("steel", 3.4, 14, 15.3, 17.4, 22.2, 22.35, ""); for (const u of [5, 10.5]) for (const v of [15.5, 17.2]) box("steel", u - 0.08, u + 0.08, v - 0.08, v + 0.08, ROOF - 0.05, 22.3);

  // ---- the south-east roof: cooling towers, fan units, ducts, tank and pipes ----
  fans("pale", 20.0, 23.6, 15.7, 21.9, 4.7, 1, 1, ROOF, 6); fans("pale", 26.8, 29.2, 15.5, 19.8, 4.4, 1, 1, ROOF, 5); obox("cream", 26.8, 28.0, 20.4, 22.1, ROOF - 0.05, 16.4); obox("pale", 28.1, 29.3, 20.4, 22.1, ROOF - 0.05, 17.2);
  fans("galv", 36.0, 38.3, 19.8, 21.9, 1.9, 2, 2); fans("galv", 40.6, 42.8, 19.7, 21.8, 1.9, 2, 2);
  for (const z of [13.4, 16.8]) { obox("pale", 36.8, 41.3, z - 0.65, z + 0.65, 15.1, 16.3, "pale", ""); for (const x of [37.4, 40.7]) obox("steel", x - 0.1, x + 0.1, z - 0.5, z + 0.5, ROOF - 0.05, 15.2); pipe("pale", 0.24, [[41.2, 15.7, z + 0.7], [43.6, 15.7, z + 0.7], [44.4, 15.7, 14.8], [45.6, 15.7, 14.8]]); }
  { const [u, v] = F(23.6, 13.4); drum("pale", u, v, 1.05, ROOF - 0.05, 17.4, 18); drum("pale", u, v, 1.05, 17.4, 17.75, 18, 0.3); } obox("pale", 25.4, 26.1, 10.7, 15.4, 16.4, 17.0, "pale", ""); obox("steel", 25.65, 25.85, 12.8, 13.0, ROOF - 0.05, 16.5);
  obox("blue", 27.9, 29.2, 10.9, 12.2, ROOF - 0.05, 16.4); pipe("blue", 0.22, [[26.6, 15.4, 12.2], [28.2, 15.4, 12.2]]); obox("yellow", 28.2, 29.3, 13.0, 14.2, ROOF - 0.05, 15.2);
  obox("pale", 13.0, 15.9, 21.8, 23.9, ROOF - 0.05, 17.0); obox("galv", 10.7, 11.8, 12.1, 13.8, ROOF - 0.05, 15.2); obox("pale", 36.3, 38, 24.4, 25.7, ROOF - 0.05, 15.7); obox("pale", 36.3, 38.8, 26.6, 27.4, ROOF - 0.05, 15.3); obox("sky", 45.3, 47.5, 22.3, 23.3, ROOF - 0.05, 16.0);
  pipe("galv", 0.24, [[26.3, 15.5, 26.5], [44.7, 15.5, 26.6]]); for (const u of [28, 32, 36, 40, 44]) box("steel", u - 0.07, u + 0.07, 26.2, 26.9, ROOF - 0.05, 15.35);
  for (const [u, v0, v1] of [[24.9, 15.8, 27], [31.2, 11, 20.5]]) pipe("rust", 0.09, [[u, 15.1, v0], [u, 15.1, v1]], 6);
  for (let i = 0; i < 5; i++) pipe("stone", 0.07, [[35.4 + i * 1.9, 14.85, 11.2], [35.4 + i * 1.9, 14.85, 18.6]], 6);
  /* The slim white shed at the seam, and pipe racks beside it. */
  shed("white", "pale", 1.5, 4.2, 17.2, 27.0, 18.4); for (let i = 0; i < 3; i++) pipe("pale", 0.09, [[-2.4 + i * 1.1, 15.2, 18.4], [-2.4 + i * 1.1, 15.2, 26.4]], 6); for (const v of [19, 22.4, 25.8]) box("steel", -2.9, 0.2, v - 0.06, v + 0.06, ROOF - 0.05, 15.1);

  // ---- the well between the tan penthouse and the bean tower: hoods, brown tanks, a white tank, pipes ----
  for (const [x, s] of [[3.6, 1], [17.6, -1]]) { const [u, v] = F(x, -17.2), h = 17.4, n = u + s * 1.2; box("silver", Math.min(u - s * 2.2, n), Math.max(u - s * 2.2, n), v - 1.55, v + 1.55, ROOF - 0.05, h, "b", "galv"); const t = n - s * 0.05, w = n + s * 1.7;   // each hood ends in a wedge
    const A = [[t, v + 1.5], [w, v + 0.25], [w, v - 0.25], [t, v - 1.5]], B = s > 0 ? A : A.slice().reverse(); for (let i = 0; i < 3; i++) quad("galv", [B[i][0], ROOF, B[i][1]], [B[i + 1][0], ROOF, B[i + 1][1]], [B[i + 1][0], h - 0.1, B[i + 1][1]], [B[i][0], h - 0.1, B[i][1]]); quad("galv", ...B.map(([p, q]) => [p, h - 0.1, q])); }
  for (const x of [22.5, 25.0]) { const [u, v] = F(x, -18.2); drum("rust", u, v, 1.05, ROOF - 0.05, 17.8, 16); drum("rust", u, v, 1.05, 17.8, 18.1, 16, 0.3); } obox("rust", 21.6, 26.2, -16.7, -15.8, ROOF - 0.05, 16.2);
  { const [u, v] = F(29.1, -18.2); drum("pale", u, v, 1.2, ROOF - 0.05, 18.0, 18); drum("pale", u, v, 1.2, 18.0, 18.5, 18, 0.3); } obox("cream", 30.6, 31.7, -17.3, -16.1, ROOF - 0.05, 16.2); obox("rust", 37.7, 42.8, -20.4, -18.7, ROOF - 0.05, 17.2);
  pipe("rust", 0.16, [[30.8, 16.8, -17.9], [37.6, 16.8, -18.1]]); pipe("yellow", 0.09, [[31, 17.4, -18.6], [36.8, 17.4, -18.6]], 6); for (const u of [31.6, 34, 36.4]) box("steel", u - 0.06, u + 0.06, -18.66, -18.54, ROOF - 0.05, 17.4); obox("yellow", 36.0, 37.0, -18.9, -18.0, ROOF - 0.05, 16.5); pipe("pale", 0.28, [[37.9, 16.0, -17.6], [43.4, 16.0, -17.4]]); for (const u of [38.6, 41]) box("steel", u - 0.08, u + 0.08, -17.65, -17.4, ROOF - 0.05, 15.85);
  pipe("cream", 0.12, [[27.4, 19.6, -15.2], [40.2, 19.6, -14.9], [40.6, 18, -13]], 6); for (const u of [8.2, 9.6]) for (const v of [-19.6, -15.4]) box("steel", u - 0.09, u + 0.09, v - 0.09, v + 0.09, ROOF - 0.05, 20.2); for (const y of [16.3, 18.2, 20.1]) for (const v of [-19.6, -15.4]) box("steel", 8.2, 9.6, v - 0.06, v + 0.06, y, y + 0.12, "");
  for (const x of [3.2, 3.8, 4.4]) pipe("pale", 0.1, [[x, 15.3, -15.4], [x, 15.3, -9.4]], 6);
  /* The long white pipe run beside the penthouse, and the thin stack. */
  pipe("pale", 0.2, [[42.9, 17.2, -17.2], [42.8, 17.2, -6.4], [44.0, 17.2, -4.6], [44.1, 17.2, 3.2], [46.2, 17.9, 4.9]]); { const [u, v] = F(42.9, -15.4); drum("pale", u, v, 0.6, 16, 18.4, 12); drum("steel", u, v, 0.15, ROOF, 16.1, 8); }
  pipe("rust", 0.22, [[44.4, ROOF, -13.9], [44.4, 25.6, -13.9]]); pipe("pale", 0.24, [[44.4, 25.6, -13.9], [44.4, 27.4, -13.9]]); for (const v of [-10.8, -8.4]) pipe("black", 0.24, [[42.2, 16.6, v], [42.2, 18.9, v]]);
  /* The deck between the white tower and the tan one: ducts and small tanks. */
  obox("steel", 41.9, 44.2, 4.6, 8.9, ROOF - 0.05, 16.0); obox("rust", 41.0, 44.0, -4.0, 0.2, ROOF - 0.05, 16.2, "steel"); { const [u, v] = F(45.0, 9.0); drum("pale", u - 0.6, v, 0.4, 16, 18.6, 12); box("steel", u - 1, u - 0.2, v - 0.4, v + 0.4, ROOF - 0.05, 16.1); }
  for (const [x, z] of [[47.6, 5.0], [48.6, 7.6]]) pipe("pale", 0.15, [[x, 17.6, z], [x, 20.0, z], [x + 0.6, 20.0, 9.6], [x + 0.6, 20.0, 11.3]], 6); obox("pale", 49.6, 51, 7.4, 8.6, 17.5, 18.8);

  // ---- the white roof: units on frames, condensers, hatches, vents, pipe frames ----
  for (const [x, z] of [[-20.4, -18.4], [-19.4, 9.9]]) { obox("blue", x - 2.5, x + 2.5, z - 1.3, z + 1.3, 15.3, 17.0, "blue", ""); obox("steel", x - 1.4, x + 1.1, z - 0.5, z + 0.5, 16.9, 17.2); obox("galv", x + 2.5, x + 4.6, z - 0.7, z + 0.7, 15.3, 16.6, "galv", "");
    for (const s of [-3.7, 3.7]) { pipe("galv", 0.09, [[x + s, 17.2, z - 3.1], [x + s, 17.2, z + 3.1]], 6); for (const q of [-2.9, 2.9]) box("galv", x + s - 0.07, x + s + 0.07, z + q - 0.45, z + q - 0.31, ROOF - 0.05, 17.2); } for (const s of [-2.2, 2.2]) obox("steel", x + s - 0.12, x + s + 0.12, z - 1.2, z + 1.2, ROOF - 0.05, 15.35); }
  obox("galv", -11.0, -7.3, -25.1, -20.4, ROOF - 0.05, 17.8); obox("galv", -7.3, -6.4, -23.2, -22.2, ROOF - 0.05, 16.4); fans("pale", -3.9, -2.2, -25.4, -20.4, 3.4, 1, 3); obox("yellow", -1.7, -0.6, -25.7, -24.7, ROOF - 0.05, 15.3); obox("cream", -11.0, -9.5, -8.6, -6.0, ROOF - 0.05, 16.4);
  for (const [x, z] of [[-41.3, -10.9], [-40.2, -10.9]]) fans("galv", x - 0.5, x + 0.5, z - 0.5, z + 0.5, 1.0, 1, 1); for (const z of [-7.6, -5.1]) fans("galv", -41.9, -40.5, z - 0.7, z + 0.7, 1.1, 1, 1); fans("galv", -35.2, -33.4, 17, 19.4, 1.4, 2, 2); fans("galv", -25.8, -23.9, 23.9, 26.1, 1.6, 2, 2);
  obox("rust", -42.2, -40.6, 21.7, 23.6, ROOF - 0.05, 15.6); obox("steel", -19, -16.7, 20.6, 22.2, ROOF - 0.05, 14.9, "stone"); obox("galv", -39.4, -38.4, 25, 26.4, ROOF - 0.05, 15.4); obox("galv", -32.6, -31.7, 24.6, 26.7, ROOF - 0.05, 15.4); obox("galv", -11.4, -9.3, 23.9, 26, ROOF - 0.05, 16.0); obox("galv", -31.3, -30, -22, -20.9, ROOF - 0.05, 15.5);
  for (const x of [-20.6, -18.9, -15.4, -14.2]) obox("galv", x - 0.4, x + 0.4, 23.8, 26.4, 14.9, 16.1, "galv", ""); for (const x of [-19.8, -14.8]) for (const z of [24.2, 26]) obox("steel", x - 1.3, x + 1.3, z - 0.07, z + 0.07, ROOF - 0.05, 15);
  pipe("black", 0.07, [[-43.4, 15.0, 21.3], [-34.6, 15.0, 21.4]], 6); for (const u of [-43, -39, -35]) box("steel", u - 0.05, u + 0.05, 20.5, 20.9, ROOF - 0.05, 15.1); pipe("galv", 0.06, [[-25.6, 15.9, 22.9], [-21.8, 15.9, 22.8], [-21.8, 15.9, 27]], 6); for (const p of [[-25.4, 22.45], [-21.8, 22.5], [-21.7, 26.4]]) box("galv", p[0] - 0.05, p[0] + 0.05, p[1] - 0.05, p[1] + 0.05, ROOF - 0.05, 15.9);
  for (const [x, z] of [[-37.8, -10.4], [-39.7, 9.3], [-18.4, 16.6], [-26.7, 22], [-7.8, 25.2], [-13.2, -24.2]]) { const [u, v] = F(x, z); drum("steel", u, v, 0.28, ROOF - 0.05, 15.2, 10); drum("galv", u, v, 0.45, 15.2, 15.45, 10, 0.1); }

  // ---- the steel platform at the north-east corner: a deck on posts, pale screens, a long air unit, a white riser ----
  { const [u0, v0] = F(36.0, -27.5), u1 = u0 + 14.6, v1 = NE_V - 0.35; box("steel", u0, u1, v0, v1, 6.0, 6.35, "", "greyRoof"); for (const u of [u0 + 0.3, (u0 + u1) / 2, u1 - 0.3]) for (const v of [v0 + 0.3, v1 - 0.4]) box("steel", u - 0.15, u + 0.15, v - 0.15, v + 0.15, 0, 6.1);
    for (let i = 0; i < 6; i++) { const y = 6.45 + i * 0.29; box("pale", u1 - 0.1, u1 - 0.03, v0 + 0.05, v1, y, y + 0.22, ""); box("pale", u0 + 0.1, u1 - 0.1, v0 + 0.03, v0 + 0.1, y, y + 0.22, ""); } for (let v = v0 + 0.2; v < v1; v += 1.9) box("steel", u1 - 0.18, u1 - 0.1, v, v + 0.09, 6.3, 8.2);
    box("pale", u0 - 0.5, u0 + 0.5, v0 - 0.2, v1 + 0.2, 6.6, 12.2, ""); box("galv", u0 + 1.1, u1 - 1.6, v0 + 2.0, v0 + 4.6, 6.8, 9.4, ""); for (let u = u0 + 5; u < u1 - 2; u += 0.75) box("steel", u, u + 0.05, v0 + 1.96, v0 + 4.64, 6.85, 9.46, "");
    for (const u of [u0 + 1.8, u1 - 2.4]) box("steel", u, u + 0.25, v0 + 2.1, v0 + 4.5, 6.3, 6.85); for (let i = 0; i < 3; i++) for (const s of [2.65, 3.95]) { drum("galv", u0 + 1.8 + i * 1.2, v0 + s, 0.5, 9.35, 9.56, 14, 0.5, "dark"); drum("steel", u0 + 1.8 + i * 1.2, v0 + s, 0.12, 9.5, 9.66, 8); }
    for (const s of [2.55, 4.05]) pipe("galv", 0.42, [[u1 - 1.8, 7.7, v0 + s], [u1 + 0.4, 7.7, v0 + s], [u1 + 0.75, 7.2, v0 + s]], 12); pipe("galv", 0.95, [[u1 - 5.5, 4.4, v0 + 3], [u1 - 0.8, 4.4, v0 + 3]], 16); for (const u of [u1 - 5, u1 - 1.4]) box("steel", u, u + 0.15, v0 + 2.9, v0 + 3.05, 5.2, 6.05); }

  // ---- one mesh per material ----
  for (const [k, o] of store) {
    const [color, map] = M[k], g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(o.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(o.n, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(o.t, 2));
    const metal = ["galv", "steel", "silver"].includes(k); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, map: map || null, roughness: k === "glass" || k === "window" ? 0.6 : 0.85, metalness: metal ? 0.1 : 0 }));
    m.name = "blommer-" + k; m.castShadow = m.receiveShadow = true; group.add(m);
  }
  const [ox, oz] = offset(origin); group.position.set(ox, 0, oz); group.rotation.y = TURN;
  return group;
}
