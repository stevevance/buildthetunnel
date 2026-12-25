/*
 * Apostolic Church of God, 6320 S Dorchester Ave, Woodlawn, Chicago, as it stands today, for Chicago Cityscape's Development Map and
 * the cab-ride film on the Metra Electric, whose elevated tracks run just to the east. It replaces OpenStreetMap way 183374137 only.
 *
 * Three building campaigns (userData.year on each named group; years from the church's own history, places from County aerials):
 *   "sanctuary-1992"      the 3,000-seat sanctuary under a fan of three sloping roof panels, the blocks round it, and the brick tower
 *   "banquet-wing-1998"   the south-west wing on Kenwood Ave and 64th St, with the lobby under half a glass pyramid
 *   "family-center-2007"  the youth and family center on Dorchester Ave: two flat white roofs over a low wing with a planted roof
 * The 1977 church at 63rd St and Kenwood Ave (way 183374129) is a separate building and is not drawn; the low passage to it is.
 *
 * Local metres: x east, y up, z south, round APOSTOLIC_CHURCH_OF_GOD_CENTRE. y = 0 is the ground beside the church (about 179.3 m NAVD88),
 * the same level y = 0 as in woodlawn-central.
 *
 *   MEASURED (2022 LiDAR, 2025 County aerial): every roof's outline and height, the sanctuary's slopes, the glass slope, the tower's
 *     place and height, rooftop units. OpenStreetMap's outline sits about 1.5 m north-west of both; the model follows the LiDAR.
 *   SCALED FROM ONE OPEN PHOTO taken on the 63rd St platform (about 0.3 m): the family center's windows and entrance.
 *   INFERRED: the narthex's two entrances, from the paving laid in front of them; windows on 64th St, from the 2021 master-plan rendering.
 *   ASSUMED: plain brick on the north and west sides, all doors, the lobby's front, wall thicknesses, how far parts stand out.
 *
 * Left out: lettering, parking, paving, planting on the ground. No cross is drawn: no source shows one.
 * Architect: not found in any source. Sources: model-library/apostolic-church-of-god/apostolic-church-of-god.md
 * Counts: 6,157 triangles, 23 materials, 46 meshes.
 *   import { buildApostolicChurchOfGod, apostolicChurchOfGodBuildingFootprints } from "./apostolic-church-of-god.js";
 */
export const APOSTOLIC_CHURCH_OF_GOD_CENTRE = [-87.592336, 41.779351];
export const APOSTOLIC_CHURCH_OF_GOD_BBOX = [-87.592888, 41.778864, -87.591608, 41.780015];   // [west, south, east, north]
const KX = (lat) => 111320 * Math.cos(lat * Math.PI / 180), KY = 111070;

// OpenStreetMap way 183374137, metres from the centre
const OUTLINE = [[-45.24, 52.45], [-45.37, 34.43], [-33.45, 22.41], [-46.58, 9.24], [-33.06, -5.31], [-33.84, -53.64], [-20.54, -67.65],
  [-14.49, -67.89], [-4.62, -67.52], [12.17, -50.09], [32.18, -50.48], [32.61, -31.32], [38.16, -25.37], [38.58, -16.45], [32.7, -10.65],
  [32.89, 9.65], [59.46, 34.34], [43.65, 51.0], [11.45, 51.53], [11.1, 37.85], [3.25, 37.85], [3.43, 51.66]];

const place = (origin) => [(APOSTOLIC_CHURCH_OF_GOD_CENTRE[0] - origin[0]) * KX(origin[1]), (origin[1] - APOSTOLIC_CHURCH_OF_GOD_CENTRE[1]) * KY];

// The basemap building this model replaces, as closed rings of local metres [x, z, ...] round origin
export function apostolicChurchOfGodBuildingFootprints(origin = APOSTOLIC_CHURCH_OF_GOD_CENTRE) {
  const [cx, cz] = place(origin);
  return [[...OUTLINE, OUTLINE[0]].flatMap(([x, z]) => [x + cx, z + cz])];
}

const rng = (seed) => () => {                                        // seeded random (mulberry32)
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export function buildApostolicChurchOfGod({ THREE, origin = APOSTOLIC_CHURCH_OF_GOD_CENTRE } = {}) {
  const root = new THREE.Group();
  root.name = "apostolic-church-of-god-refined";
  const [px, pz] = place(origin);
  root.position.set(px, 0, pz);

  // ---------------------------------------------------------------- looks
  // A repeating canvas texture that covers w by h metres
  const canvasTex = (size, w, h, draw) => {
    const c = document.createElement("canvas"); c.width = c.height = size;
    draw(c.getContext("2d"), size);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    t.repeat.set(1 / w, 1 / h);
    return t;
  };
  // Base color with faint speckle, so large plain surfaces don't look like plastic
  const speckle = (g, n, hex, amount, seed, dots = 2600, size = 5) => {
    const r = rng(seed);
    g.fillStyle = hex; g.fillRect(0, 0, n, n);
    for (let i = 0; i < dots; i++) {
      g.fillStyle = r() < 0.5 ? "rgba(0,0,0," + r() * amount + ")" : "rgba(255,255,255," + r() * amount + ")";
      const s = 1 + r() * size; g.fillRect(r() * n, r() * n, s, s);
    }
  };
  // Brick: cols by rows per tile, every other course shifted; now and then a much darker brick, as in the photo
  const bricks = (cols, rows, seed, stand = false) => (g, n) => {
    const r = rng(seed), w = n / cols, h = n / rows;
    g.fillStyle = "#8c7a77"; g.fillRect(0, 0, n, n);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const x = (i + (stand ? 0 : (j % 2) / 2)) * w, k = r() < 0.13 ? 0.7 + r() * 0.12 : 0.93 + r() * 0.16;
      g.fillStyle = "#" + new THREE.Color(r() < 0.3 ? "#936b64" : "#8a6d6b").multiplyScalar(k).getHexString();
      g.fillRect(x + 1, j * h + 1, w - 2, h - 2);
      if (x + w > n) g.fillRect(x - n + 1, j * h + 1, w - 2, h - 2);
    }
  };
  // Membrane roof: speckle, soft stains and seams each "seam" part of the tile
  const membrane = (hex, seed, seams, line = "rgba(40,42,40,0.22)", across = 0) => (g, n) => {
    speckle(g, n, hex, 0.07, seed);
    const r = rng(seed + 7);
    for (let i = 0; i < 16; i++) {
      const x = r() * n, y = r() * n, q = n * (0.05 + r() * 0.12), d = r() < 0.6 ? "40,36,26" : "255,252,240";
      for (const [ox, oy] of [[0, 0], [n, 0], [-n, 0], [0, n], [0, -n]]) {
        const s = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, q);
        s.addColorStop(0, "rgba(" + d + ",0.065)"); s.addColorStop(1, "rgba(" + d + ",0)");
        g.fillStyle = s; g.fillRect(0, 0, n, n);
      }
    }
    g.fillStyle = line;
    for (let i = 0; i < seams; i++) g.fillRect(0, i * n / seams, n, Math.max(2, n / 256));
    for (let i = 0; i < across; i++) g.fillRect(i * n / across, 0, Math.max(2, n / 256), n);
  };
  const look = (color, roughness = 0.9, map = null, metalness = 0) => new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, roughness, metalness, map });
  const M = {
    brick: look(0, 0.95, canvasTex(1024, 3.2, 3.2, bricks(16, 48, 11))),
    soldier: look(0, 0.95, canvasTex(512, 2.4, 0.6, bricks(36, 3, 12, true))),
    coping: look("#8a7f78", 0.7, null, 0.1),
    capstone: look("#d8d2c6", 0.9),
    tan: look(0, 0.97, canvasTex(1024, 14, 14, membrane("#b8af9c", 21, 5))),
    stain: look(0, 0.97, canvasTex(256, 6, 6, (g, n) => speckle(g, n, "#9b917c", 0.12, 22, 900, 9))),
    white: look(0, 0.9, canvasTex(512, 8, 8, membrane("#dcddd9", 23, 8, "rgba(90,96,98,0.28)"))),
    fanNorth: look(0, 0.85, canvasTex(1024, 12, 12, membrane("#8b9190", 24, 4, "rgba(30,34,36,0.28)", 2))),
    fanMiddle: look(0, 0.8, canvasTex(1024, 12, 12, membrane("#a0a6a6", 25, 6, "rgba(245,248,248,0.30)", 4))),
    fanEast: look(0, 0.85, canvasTex(1024, 12, 12, membrane("#737a79", 26, 8, "rgba(20,24,26,0.25)"))),
    sedum: look(0, 1, canvasTex(1024, 10, 10, (g, n) => {            // spring sedum: brown with green tufts
      speckle(g, n, "#6d6650", 0.2, 27, 9000, 8);
      const r = rng(28);
      for (let i = 0; i < 1500; i++) {
        g.fillStyle = ["rgba(98,108,62,0.55)", "rgba(120,96,74,0.5)", "rgba(74,72,50,0.5)"][Math.floor(r() * 3)];
        g.beginPath(); g.arc(r() * n, r() * n, 3 + r() * 11, 0, 7); g.fill();
      }
    })),
    gravel: look(0, 1, canvasTex(256, 3, 3, (g, n) => speckle(g, n, "#a9a598", 0.2, 29, 3000, 4))),
    skylight: look(0, 0.5, canvasTex(1024, 3.05, 3.05, (g, n) => {   // the glass slope's square and diagonal bars
      g.fillStyle = "#1a2c52"; g.fillRect(0, 0, n, n);
      const r = rng(30);
      for (const p of [[[0, 0], [n, 0], [n / 2, n / 2]], [[n, 0], [n, n], [n / 2, n / 2]], [[n, n], [0, n], [n / 2, n / 2]], [[0, n], [0, 0], [n / 2, n / 2]]]) {
        g.fillStyle = "rgba(" + (r() < 0.5 ? "70,110,170" : "8,16,34") + ",0.22)";
        g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill();
      }
      g.strokeStyle = "#6f97cc"; g.lineWidth = 34; g.strokeRect(0, 0, n, n);
      g.lineWidth = 20; g.beginPath(); g.moveTo(0, 0); g.lineTo(n, n); g.moveTo(n, 0); g.lineTo(0, n); g.stroke();
    }), 0.1),
    glass: look("#465455", 0.5, null, 0.1),
    entry: look("#2c3638", 0.5, null, 0.1),
    frame: look("#23282a", 0.6, null, 0.15),
    bars: look("#5d7ba3", 0.6, null, 0.15),
    door: look("#5a5450", 0.8),
    concrete: look("#bdb7aa", 0.95),
    teal: look("#9fbab4", 0.75),
    unit: look("#c2c5c2", 0.75),
    fan: look("#3b4040", 0.9),
    duct: look("#aeb4b5", 0.65, null, 0.15),
  };

  // ---------------------------------------------------------------- geometry: one buffer per material in each campaign
  let buf = {};
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  function face(m, pts, uv) {                                        // a convex flat face, counterclockwise from outside
    const u = sub(pts[1], pts[0]), v = sub(pts[pts.length - 1], pts[0]);
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n);
    if (l < 1e-7) return;
    const B = (buf[m] ??= { p: [], n: [], t: [] });
    for (let i = 1; i < pts.length - 1; i++) for (const k of [0, i, i + 1]) { B.p.push(...pts[k]); B.n.push(n[0] / l, n[1] / l, n[2] / l); B.t.push(...uv[k]); }
  }
  const flat = (p) => p.map(([x, z]) => [x, -z]);
  // A flat polygon facing up (or down), any shape
  function slab(m, pts, y, down = false) {
    const v = pts.map(([x, z]) => new THREE.Vector2(x, -z));
    for (const t of THREE.ShapeUtils.triangulateShape(v, [])) {
      const [a, b, c] = t.map((i) => pts[i]);
      const up = (b[0] - a[0]) * (a[1] - c[1]) - (a[1] - b[1]) * (c[0] - a[0]) > 0;
      const q = up !== down ? [a, b, c] : [a, c, b];
      face(m, q.map(([x, z]) => [x, y, z]), flat(q));
    }
  }
  // A box in a wall's own frame: along the wall s, out from it o, up h. Base point a, direction u, outward n.
  const at = (e, s, o, h) => [e.a[0] + e.u[0] * s + e.n[0] * o, h, e.a[1] + e.u[1] * s + e.n[1] * o];
  function obox(m, e, s0, s1, o0, o1, h0, h1, top = m, h1b = h1) {   // h1b: the top's height at s1, for a sloping top
    const c = [[s0, o1, h1], [s1, o1, h1b], [s1, o0, h1b], [s0, o0, h1]];
    for (let i = 0; i < 4; i++) {
      const p = c[i], q = c[(i + 1) % 4], L = Math.hypot(p[0] - q[0], p[1] - q[1]);
      face(m, [at(e, p[0], p[1], h0), at(e, q[0], q[1], h0), at(e, q[0], q[1], q[2]), at(e, p[0], p[1], p[2])], [[0, h0], [L, h0], [L, q[2]], [0, p[2]]]);
    }
    face(top, c.map((p) => at(e, p[0], p[1], p[2])), c.map((p) => [p[0], p[1]]));
    if (h0 > 0.01) face(m, [...c].reverse().map((p) => at(e, p[0], p[1], h0)), [...c].reverse().map((p) => [p[0], p[1]]));
  }
  // An edge from a to b whose outside is on the given side
  const edgeOf = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    return { a, b, L, u, n: [-u[1], u[0]] };
  };
  // A turned box standing on a roof: centre, size, turn in degrees (x axis toward +z)
  const free = (x, z, turn = 0) => { const t = turn * Math.PI / 180, u = [Math.cos(t), Math.sin(t)]; return { a: [x, z], u, n: [-u[1], u[0]] }; };

  /*
   * One wall with openings. The wall is cut along every opening's edges and drawn only between them, so nothing overlaps.
   * An opening: { s: [from, to], h: [from, to], d: depth, m: glass material, bars: panes across, rail: height of a cross bar, steps }
   */
  function wall(e, y0, y1, opens = []) {
    const cuts = (v, lo, hi) => [...new Set([lo, hi, ...v.filter((q) => q > lo + 0.01 && q < hi - 0.01)])].sort((p, q) => p - q);
    const band = y1 - y0 > 3 ? [y1 - 0.62, y1 - 0.38] : null;        // one soldier course under the coping
    const S = cuts(opens.flatMap((o) => o.s), 0, e.L), H = cuts([...opens.flatMap((o) => o.h), ...(band || [])], y0, y1);
    for (let j = 0; j < H.length - 1; j++) for (let i = 0; i < S.length - 1;) {
      const hm = (H[j] + H[j + 1]) / 2, hole = (k) => opens.some((o) => o.s[0] < (S[k] + S[k + 1]) / 2 && o.s[1] > (S[k] + S[k + 1]) / 2 && o.h[0] < hm && o.h[1] > hm);
      if (hole(i)) { i++; continue; }
      let k = i + 1;
      while (k < S.length - 1 && !hole(k)) k++;
      const m = band && hm > band[0] && hm < band[1] ? "soldier" : "brick", o = m === "soldier" ? band[0] : 0;
      face(m, [at(e, S[i], 0, H[j]), at(e, S[k], 0, H[j]), at(e, S[k], 0, H[j + 1]), at(e, S[i], 0, H[j + 1])], [[S[i], H[j] - o], [S[k], H[j] - o], [S[k], H[j + 1] - o], [S[i], H[j + 1] - o]]);
      i = k;
    }
    for (const { s: [a, b], h: [p, q], d, m = "glass", bars = 1, rail = null, steps = false } of opens) {
      face("brick", [at(e, a, 0, p), at(e, a, -d, p), at(e, a, -d, q), at(e, a, 0, q)], [[0, p], [d, p], [d, q], [0, q]]);
      face("brick", [at(e, b, -d, p), at(e, b, 0, p), at(e, b, 0, q), at(e, b, -d, q)], [[0, p], [d, p], [d, q], [0, q]]);
      face(d > 1 ? "concrete" : "brick", [at(e, a, -d, q), at(e, b, -d, q), at(e, b, 0, q), at(e, a, 0, q)], [[a, 0], [b, 0], [b, d], [a, d]]);
      face("concrete", [at(e, a, 0, p), at(e, b, 0, p), at(e, b, -d, p), at(e, a, -d, p)], [[a, 0], [b, 0], [b, d], [a, d]]);
      face(m, [at(e, a, -d, p), at(e, b, -d, p), at(e, b, -d, q), at(e, a, -d, q)], [[a, p], [b, p], [b, q], [a, q]]);
      let f = p;
      if (steps) {                                                   // an entrance porch: three steps up to a landing
        for (let i = 0; i < 3; i++) obox("concrete", e, a, b, -d, -0.35 * (i + 1), p + i * 0.15 + (i ? 0.001 : 0), p + (i + 1) * 0.15);
        f = p + 0.45;
      }
      if (m === "door") continue;
      const w = Math.min(0.09, (b - a) / 12), o0 = -d - 0.05, o1 = -d + 0.07;
      for (let i = 0; i <= bars; i++) { const c = a + (b - a) * i / bars; obox("frame", e, Math.max(a, c - w / 2), Math.min(b, c + w / 2), o0, o1, f, q); }
      for (const y of [f, q - w, ...(rail ? [rail] : [])]) obox("frame", e, a + w / 2, b - w / 2, o0, o1 - 0.02, y, y + w);
    }
  }

  // Lines moved out by d[i] from each edge, and where neighbors meet
  function offset(E, d) {
    return E.map((e, i) => {
      const f = E[(i + E.length - 1) % E.length], df = d[(i + E.length - 1) % E.length], de = d[i];
      const cr = f.u[0] * e.u[1] - f.u[1] * e.u[0];
      const p = [e.a[0] + f.n[0] * df, e.a[1] + f.n[1] * df], q = [e.a[0] + e.n[0] * de, e.a[1] + e.n[1] * de];
      if (Math.abs(cr) < 0.05) return df > de ? q : p;
      const t = ((q[0] - p[0]) * e.u[1] - (q[1] - p[1]) * e.u[0]) / cr;
      return [p[0] + f.u[0] * t, p[1] + f.u[1] * t];
    });
  }
  // Corners [x, z, y0, openings] to edges with the outside on the right side. y0 null: a taller neighbor stands there, so no wall
  function edges(C) {
    const E = C.map((c, i) => ({ c, d: C[(i + 1) % C.length] }));
    const area = C.reduce((t, c, i) => { const q = C[(i + 1) % C.length]; return t + c[0] * q[1] - q[0] * c[1]; }, 0);
    const list = area < 0 ? E : E.reverse();
    return list.map(({ c, d }) => {
      const e = area < 0 ? edgeOf([c[0], c[1]], [d[0], d[1]]) : edgeOf([d[0], d[1]], [c[0], c[1]]);
      e.y0 = c[2] === undefined ? 0 : c[2];
      e.opens = (c[3] || []).map((o) => (area < 0 ? o : { ...o, s: [e.L - o.s[1], e.L - o.s[0]] }));
      return e;
    });
  }
  // A flat-roofed block: brick walls, a parapet with a metal coping, the roof inside it
  function block(C, roofY, top, roof) {
    const E = edges(C), has = E.map((e) => e.y0 !== null);
    const O = offset(E, has.map((h) => (h ? 0.07 : 0))), I = offset(E, has.map((h) => (h ? -0.34 : 0)));
    E.forEach((e, i) => {
      if (!has[i]) return;
      wall(e, e.y0, top, e.opens);
      const k = (i + 1) % E.length, L = e.L, P = (p, y) => [p[0], y, p[1]];
      face("coping", [P(O[i], top - 0.12), P(O[k], top - 0.12), P(O[k], top + 0.07), P(O[i], top + 0.07)], [[0, 0], [L, 0], [L, 0.2], [0, 0.2]]);
      face("coping", [P(O[i], top + 0.07), P(O[k], top + 0.07), P(I[k], top + 0.07), P(I[i], top + 0.07)], [[0, 0], [L, 0], [L, 0.4], [0, 0.4]]);
      face(roof, [P(I[k], roofY), P(I[i], roofY), P(I[i], top + 0.07), P(I[k], top + 0.07)], [[0, 0], [L, 0], [L, 0.4], [0, 0.4]]);
    });
    slab(roof, I, roofY);
    return { E, I };
  }
  // A rooftop unit on a curb, with round fans on top
  function unit(m, x, z, w, d, y, h, turn = 0, fans = 0) {
    const e = free(x, z, turn);
    obox("duct", e, -w / 2 + 0.12, w / 2 - 0.12, -d / 2 + 0.12, d / 2 - 0.12, y, y + 0.25);
    obox(m, e, -w / 2, w / 2, -d / 2, d / 2, y + 0.25, y + h);
    const r = Math.min(0.42, d * 0.2);
    for (let i = 0; i < fans; i++) {
      const s = w / 2 - r * 1.35 - Math.floor(i / 2) * r * 2.5, o = (i % 2 ? 1 : -1) * d * 0.24, P = [];
      for (let k = 0; k < 12; k++) P.push([s + r * Math.cos(k * Math.PI / 6), o + r * Math.sin(k * Math.PI / 6)]);
      slab("fan", P.map(([a, b]) => { const q = at(e, a, b, 0); return [q[0], q[2]]; }), y + h + 0.06);
    }
  }
  const duct = (x0, z0, x1, z1, w, y, h) => { const e = edgeOf([x0, z0], [x1, z1]); obox("duct", e, 0, e.L, -w / 2, w / 2, y + 0.2, y + 0.2 + h); };
  const vent = (x, z, r, y, h) => { const P = []; for (let k = 0; k < 10; k++) P.push([x + r * Math.cos(k * Math.PI / 5), z - r * Math.sin(k * Math.PI / 5)]); P.forEach((p, i) => { const e = edgeOf(p, P[(i + 1) % 10]); face("unit", [at(e, 0, 0, y), at(e, e.L, 0, y), at(e, e.L, 0, y + h), at(e, 0, 0, y + h)], [[0, 0], [1, 0], [1, 1], [0, 1]]); }); slab("unit", P, y + h); };
  // A smooth stain left by ponding water, following the aerial
  const pond = (x, z, a, b, turn, y, seed) => {
    const r = rng(seed), ph = [r() * 6, r() * 6], e = free(x, z, turn), P = [];
    for (let k = 0; k < 28; k++) { const t = k * Math.PI / 14, q = 1 + 0.16 * Math.sin(3 * t + ph[0]) + 0.1 * Math.sin(5 * t + ph[1]); const c = at(e, a * q * Math.cos(t), b * q * Math.sin(t), 0); P.push([c[0], c[2]]); }
    slab("stain", P, y + 0.06);
  };
  const finish = (name, year) => {                                   // one mesh per material, then start the next group
    const g = new THREE.Group(); g.name = name; g.userData = { year };
    for (const [m, b] of Object.entries(buf)) {
      const q = new THREE.BufferGeometry();
      q.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
      q.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
      q.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
      const mesh = new THREE.Mesh(q, M[m]); mesh.name = name + "-" + m; mesh.castShadow = mesh.receiveShadow = true;
      g.add(mesh);
    }
    buf = {}; root.add(g);
  };

  // ---------------------------------------------------------------- shared corners
  const NW = [-18.9, -40.8], N1 = [6, -41.2], E1 = [25.9, -22.8], SE = [26.4, 2.4], S1 = [-8.7, 2.4], W1 = [-17.7, -5.4];   // the sanctuary
  const V1 = [26.28, -3.6], G1 = [2.5, 2.4];                         // where lower roofs meet its walls
  const PN = [-32, -3.1], PE = [-18.3, 9.8], PS = [-32.3, 23], PA = [-45.4, 10.5], PJ = [-31.2, 23.75];   // the glass pyramid's lobby

  // ---------------------------------------------------------------- 1992: the sanctuary and the blocks round it
  /*
   * The sanctuary's roof is a fan of three flat panels. They start at 9.6 m along the short south-west side, behind the platform, and
   * climb to about 18 m along the north, north-east and east walls.
   */
  const LOW = 9.62, HIGH = 17.95, CAP = 0.33;
  const ring = [NW, W1, S1, SE, E1, N1], hgt = [HIGH, LOW, LOW, HIGH, HIGH, HIGH];
  const P3 = (i, up = 0) => [ring[i][0], hgt[i] + up, ring[i][1]];
  const panel = (m, ids, dir) => {                                   // uv along the panel's own seams
    const [c, s] = dir, pts = ids.map((i) => P3(i));
    face(m, pts, pts.map(([x, , z]) => [x * c + z * s, x * -s + z * c]));
  };
  const D = Math.SQRT1_2;
  panel("fanNorth", [0, 1, 5], [1, 0]);
  panel("fanMiddle", [1, 4, 5], [D, D]); panel("fanMiddle", [1, 2, 4], [D, D]);
  panel("fanEast", [2, 3, 4], [0, 1]);
  // Its walls start at the roofs that stand against them, listed as [edge, share of the edge from, to, bottom]
  for (const [i, t0, t1, y] of [[0, 0, 1, 9.15], [1, 0, 1, 9.15], [2, 0, 0.3191, 4.6], [2, 0.3191, 1, 10.4], [3, 0, 0.238, 4.55], [3, 0.238, 1, 4.4], [4, 0, 1, 9.85], [5, 0, 1, 4.55]]) {
    const j = (i + 1) % 6, e = edgeOf(ring[i], ring[j]), h = (t) => hgt[i] + (hgt[j] - hgt[i]) * t + CAP, a = e.L * t0, b = e.L * t1;
    const bands = hgt[i] === HIGH && hgt[j] === HIGH ? [[y, 12.9, 0], [12.9, 13.14, 1], [13.14, h(0) - 0.62, 0], [h(0) - 0.62, h(0) - 0.38, 1], [h(0) - 0.38, h(0), 0]] : [[y, null, 0]];
    for (const [q0, q1, s] of bands) face(s ? "soldier" : "brick", [at(e, a, 0, q0), at(e, b, 0, q0), at(e, b, 0, q1 ?? h(t1)), at(e, a, 0, q1 ?? h(t0))],
      [[a, s ? 0 : q0], [b, s ? 0 : q0], [b, s ? 0.24 : q1 ?? h(t1)], [a, s ? 0.24 : q1 ?? h(t0)]]);
  }
  {                                                                  // its coping, which climbs with the roof
    const E = ring.map((p, i) => edgeOf(p, ring[(i + 1) % 6])), O = offset(E, E.map(() => 0.08)), I = offset(E, E.map(() => -0.36));
    E.forEach((e, i) => {
      const k = (i + 1) % 6, a = hgt[i] + CAP, b = hgt[k] + CAP, L = e.L, P = (p, y) => [p[0], y, p[1]];
      const pts = [[P(O[i], a - 0.14), P(O[k], b - 0.14), P(O[k], b + 0.06), P(O[i], a + 0.06)], [P(I[k], b - 0.6), P(I[i], a - 0.6), P(I[i], a + 0.06), P(I[k], b + 0.06)]];
      for (const p of pts) face("coping", p, [[0, 0], [L, 0], [L, 0.4], [0, 0.4]]);
      const q = [P(O[i], a + 0.06), P(O[k], b + 0.06), P(I[k], b + 0.06), P(I[i], a + 0.06)];
      face("coping", [q[0], q[1], q[2]], [[0, 0], [L, 0], [L, 0.4]]); face("coping", [q[0], q[2], q[3]], [[0, 0], [L, 0.4], [0, 0.4]]);
    });
  }
  // West block on Kenwood Ave: offices, classrooms and the machinery on its roof
  block([[-19.3, -65.9], [-32.7, -52.4, 0, [{ s: [30, 33], h: [0, 2.9], d: 0.3, m: "door" }, { s: [37, 38.1], h: [0, 2.2], d: 0.25, m: "door" }]],
    [...PN, 6.0], [...PE, null], [-8.7, 9.5, 4.6], [...S1, null], [...W1, null], [...NW, 4.55]], 9.3, 9.75, "tan");
  // Low north block, and the passage to the 1977 church
  block([[-19.3, -65.9, null], [...NW, null], [...N1, null], [13.1, -48.7], [12, -50.2, 0, [{ s: [2.5, 4.7], h: [0, 2.5], d: 0.3, m: "door" }]], [-5, -66.1], [-5.3, -66.09, 3.4], [-9, -66.05]], 4.75, 5.15, "tan");
  block([[-5.3, -66.09, null], [-9, -66.05], [-9, -73.2, null], [-5.3, -73.2, 0, [{ s: [2.6, 4.6], h: [0, 2.4], d: 0.25, bars: 2 }]]], 3.35, 3.6, "tan");
  // Narthex block: an entrance on the north and on the east, each behind its own paved forecourt
  const porch = (s0, s1) => ({ s: [s0, s1], h: [0, 3.35], d: 2.2, m: "entry", bars: 6, rail: 2.6 });
  block([[...N1, 4.6], [13.1, -48.7, 0, [porch(5.1, 13.6)]], [33, -48.6, 0, [porch(5, 13.7)]], [33.1, -30.1, 4.45], [...E1, null]], 10.05, 10.42, "tan");
  // Low block between the narthex and the family center's entrance
  block([[...E1, null], [33.1, -30.1], [38.8, -24.5], [38.9, -16], [33.1, -9.7, 4.7], [...V1, null]], 4.62, 5.05, "tan");
  /*
   * The tower on the narthex's corner: two parallel brick slabs with a gap between them, the outer one set further out, both cut to
   * a slope that climbs toward the north-east (LiDAR: about 20.6 to 24.3 m).
   */
  {
    const inner = edgeOf([29.1, -45.75], [33.6, -50.1]), outer = edgeOf([30.75, -45.55], [35.25, -49.9]);
    obox("brick", inner, 0, inner.L, -0.33, 0.33, 0, 20.6, "brick", 23.2);
    obox("brick", outer, 0, outer.L, -0.33, 0.33, 0, 21.6, "brick", 24.3);
    obox("brick", inner, 1.1, inner.L - 0.3, 0.33, 0.95, 0, 13.9, "concrete");
  }
  // Roof: the big air handlers (pale green in the aerials), ducts, vents, stains
  for (const [x, z, w, d, h, t, f] of [[-24.5, -44.4, 3.9, 2.8, 1.4, 0, 2], [-28.1, -37.2, 4.2, 2.7, 1.9, 0, 2], [-23.3, -30.9, 6.4, 2.6, 2, 0, 2], [-25.4, -20, 8.6, 2.5, 2.1, 0, 4], [-20.75, -10.7, 11.9, 2.4, 2.3, 90, 4],
    [-19.7, 2.9, 12.2, 2.4, 2.1, 46, 4], [-13.9, 2.1, 12.2, 2.4, 2.1, 46, 4]]) unit("teal", x, z, w, d, 9.3, h, t, f);
  duct(-31, -41.6, -28, -41.6, 0.7, 9.3, 0.6); duct(-24.4, -23.2, -20.3, -23.2, 0.9, 9.3, 0.7); duct(-27.6, -33.3, -21, -33.3, 0.7, 9.3, 0.5);
  for (const [x, z] of [[-28.6, -23.4], [-28.6, -5.7], [-30.9, -9.8]]) vent(x, z, 0.35, 9.3, 0.5);
  for (const [x, z] of [[-16.5, -57], [-16.5, -49], [-18, -61.5]]) vent(x, z, 0.28, 4.75, 0.45);
  for (const [x, z] of [[28.4, -15.9], [32, -17.6]]) vent(x, z, 0.4, 4.62, 0.4);
  unit("unit", 31, -23.8, 1.1, 1, 4.62, 0.8);
  pond(17.2, -40.6, 6.2, 1.1, 43, 10.05, 41); pond(20.4, -41.9, 3.2, 0.9, 40, 10.05, 42); pond(24.6, -34.8, 4.2, 0.6, 47, 10.05, 43); pond(-5.4, -55.5, 5.6, 0.8, 84, 4.75, 44);
  finish("sanctuary-1992", 1992);

  // ---------------------------------------------------------------- 1998: the banquet wing and its glass-topped lobby
  block([[...PE, 9.15], [-8.7, 9.5, 4.65], [-3.4, 14.7, 4.65], [-3.4, 35, 10.45], [-3.4, 36.7, 4.95], [-3.4, 50.2, 3.8], [-7.4, 50.2, 3.8], [-7.4, 53.6],
    [-42.6, 53.4], [-42.8, 36.3], [...PJ, 6.2]], 10.75, 11.4, "tan");
  {                                                                  // the raised roof over the hall
    const C = [[-32, 29.5], [-32, 41.1], [-10.3, 41.1], [-10.3, 29.5]];
    for (const e of edges(C)) face("coping", [at(e, 0, 0, 10.75), at(e, e.L, 0, 10.75), at(e, e.L, 0, 11.75), at(e, 0, 0, 11.75)], [[0, 0], [e.L, 0], [e.L, 1], [0, 1]]);
    slab("coping", C, 11.75);
    slab("tan", [[-31.7, 29.8], [-31.7, 40.8], [-10.6, 40.8], [-10.6, 29.8]], 11.81);
  }
  for (const [x, z] of [[-19.2, 21.1], [-15.3, 20.8], [-9.6, 21.1], [-8.5, 33.9], [-6.7, 38.2]]) unit("unit", x, z, 2.2, 2.5, 10.75, 1.5, 90, 2);
  vent(-36.1, 39.7, 0.6, 10.75, 0.5);
  // Low rooms and a kitchen roof between the wing and the later gym; the smaller one opens on 64th St
  block([[...S1, null], [...G1, null], [2.5, 35, null], [-3.4, 35, null], [-3.4, 14.7, null], [-8.7, 9.5, null]], 4.8, 5.1, "tan");
  block([[-3.4, 36.7, null], [3, 36.7], [3, 50.2, 3.8], [-3.4, 50.2, null]], 5.1, 5.4, "tan");
  block([[-7.4, 50.2, null], [3.1, 50.2], [3.1, 53.2, 0, [{ s: [3.2, 7.4], h: [0, 2.7], d: 0.5, m: "entry", bars: 4, rail: 2.2 }]], [-7.4, 53.2, null]], 3.7, 4, "white");
  unit("unit", -0.6, 9.9, 1.9, 2.4, 4.8, 1.4, 0, 1); unit("unit", -0.9, 20.2, 2.1, 3.6, 4.8, 1.7, 90, 2);
  for (const [x, z] of [[-2.2, 24.4], [-0.1, 25], [-2.2, 26.6], [0.1, 27.6], [-2.3, 28.1]]) vent(x, z, 0.4, 4.8, 0.7);
  vent(-1, 41.6, 0.3, 5.1, 0.5);
  /*
   * The lobby: a diamond in plan. The half toward Kenwood Ave has a flat roof on brick over a glazed front; the other half is one
   * sloping plane of dark blue glass that climbs from 6.7 m to about 14.6 m where the two wings meet.
   */
  const front = (s0, s1) => ({ s: [s0, s1], h: [0, 3.4], d: 1.4, m: "entry", bars: 5, rail: 2.5 });
  block([[...PN, null], [...PS, 0, [front(3.2, 14.8)]], [...PA, 0, [{ s: [4, 14.5], h: [0.6, 3.4], d: 0.35, bars: 5 }]]], 6.55, 7.05, "tan");
  {
    const gn = [PN[0] + 0.12, 6.75, PN[1] + 0.25], gs = [PS[0] + 0.12, 6.75, PS[1] - 0.2], ge = [PE[0] - 0.2, 14.6, PE[1]];
    face("skylight", [gn, gs, ge], [gn, gs, ge].map(([x, y, z]) => [Math.hypot(x - gn[0], y - gn[1]), z]));
    // its two upright sides, above the wings' roofs, and the curb at its foot
    const foot = (p, y) => [p[0], y, p[2]];
    face("brick", [foot(ge, 9), foot(gn, 6.2), gn, ge], [[0, 9], [18.9, 6.2], [18.9, 6.75], [0, 14.6]]);
    face("brick", [foot(gs, 6.2), foot(ge, 9), ge, gs], [[0, 6.2], [19, 9], [19, 14.6], [0, 6.75]]);
    // edge bars along the glass
    const bar = (p, q, w) => {
      const L = Math.hypot(q[0] - p[0], q[2] - p[2]), u = [(q[0] - p[0]) / L, (q[2] - p[2]) / L], n = [-u[1], u[0]];
      const c = [[p, 1], [q, 1], [q, -1], [p, -1]].map(([k, s]) => [k[0] + n[0] * w * s, k[1], k[2] + n[1] * w * s]), lift = (k, d) => [k[0], k[1] + d, k[2]];
      for (let i = 0; i < 4; i++) face("bars", [lift(c[i], -0.2), lift(c[(i + 1) % 4], -0.2), lift(c[(i + 1) % 4], 0.14), lift(c[i], 0.14)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      face("bars", c.map((k) => lift(k, 0.14)), [[0, 0], [1, 0], [1, 1], [0, 1]]);
    };
    bar(gn, ge, 0.14); bar(gs, ge, 0.14); bar(gn, gs, 0.12);
  }
  slab("tan", [PS, PJ, PE], 6.35);                                   // the narrow gutter beside the wing
  { const e = edgeOf(PJ, PS); face("brick", [at(e, 0, 0, 0), at(e, e.L, 0, 0), at(e, e.L, 0, 6.35), at(e, 0, 0, 6.35)], [[0, 0], [e.L, 0], [e.L, 6.35], [0, 6.35]]); face("brick", [at(e, e.L, 0, 0), at(e, 0, 0, 0), at(e, 0, 0, 6.35), at(e, e.L, 0, 6.35)], [[0, 0], [e.L, 0], [e.L, 6.35], [0, 6.35]]); }
  unit("unit", -43.4, 10.2, 0.7, 0.6, 6.55, 0.6); unit("unit", -43.4, 11.4, 0.7, 0.6, 6.55, 0.6);
  finish("banquet-wing-1998", 1998);

  // ---------------------------------------------------------------- 2007: the youth and family center
  const sq = (s0, w = 2.1) => ({ s: [s0, s0 + w], h: [7.25, 9.05], d: 0.22, bars: 2 });
  // Upper floor windows toward the tracks: the photo shows the first and the last three; the sign on the platform hides the others
  block([[...G1, null], [...SE, 4.75, [sq(1.1), sq(5.9), sq(9.35), sq(12.8), sq(16.25), sq(19.7), sq(23.15), sq(26.6)]], [26.5, 31.8, null], [13.7, 31.8, null],
    [13.7, 36.7, 0, [2.6, 4.6, 6.6, 8.6].map((s) => ({ s: [s - 1.2, s], h: [7.3, 8.7], d: 0.2 }))], [3, 36.7, 5.0], [-3.4, 36.7, null], [-3.4, 35, 4.7], [2.5, 35, 4.7]], 10.6, 10.95, "white");
  block([[13.7, 31.8, 10.45], [26.5, 31.8, 4.75, [2.56, 5.18, 7.86, 10.45].map((s) => sq(s, 1.6))], [44.7, 31.8, 4.75], [44.8, 53.2, 0, [2.2, 6, 9.8, 13.6, 17.4, 21.2, 25, 28.8].map((s) => ({ s: [s - 0.8, s + 0.8], h: [7.3, 8.9], d: 0.22, bars: 2 }))],
    [13.8, 53.2, 0, [{ s: [5.5, 7.6], h: [0, 2.4], d: 0.25, m: "door" }]], [13.7, 36.7, 10.45]], 11.65, 12.15, "white");
  // The low wing: the entrance across its whole east end, wide windows along Dorchester Ave, a planted roof
  const low = (s) => ({ s: [s, s + 2.43], h: [1.55, 3.15], d: 0.25, bars: 2 });
  const wedge = block([[...V1, null], [33.1, -9.7, 0, [{ s: [0.85, 18.1], h: [0, 3.35], d: 3.6, m: "entry", bars: 12, rail: 2.75, steps: true }]],
    [33, 9.4, 0, [17.47, 20.55, 23.62, 26.7, 29.78, 32.86].map(low)], [60, 35.2, 0, [3.5, 9, 14.5].map(low)], [45.8, 53.5], [44.8, 53.2, null], [44.7, 31.8, null], [26.5, 31.8, null], [...SE, null]], 4.85, 5.25, "gravel");
  slab("sedum", offset(wedge.E, wedge.E.map((e) => (e.y0 === null ? -0.55 : e.L < 2 ? -0.4 : -1.35))), 4.95);
  {                                                                  // the brick ramp wall beside the entrance, capped with stone
    const e = edgeOf([33.95, -9.75], [37.3, -13.4]);
    obox("brick", e, 0, e.L, -0.2, 0.2, 0, 1.15, "brick", 0.6);
    const c = [[-0.05, 0.27, 1.25], [e.L + 0.05, 0.27, 0.7], [e.L + 0.05, -0.27, 0.7], [-0.05, -0.27, 1.25]].map((p) => at(e, ...p)), lo = c.map(([x, y, z]) => [x, y - 0.1, z]);
    face("capstone", c, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    for (let i = 0; i < 4; i++) face("capstone", [lo[i], lo[(i + 1) % 4], c[(i + 1) % 4], c[i]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
  }
  // The loading court's canopy on 64th St
  obox("white", free(8.1, 38.1), -5, 5, -1.25, 1.25, 4.75, 5.15);
  // Rooftop units and ducts on the two white roofs
  for (const [x, z, w, d] of [[8.4, 18.4, 2.4, 1.9], [16.3, 19.6, 2.3, 1.8], [15.7, 11, 2.2, 1.6], [22.6, 27, 2.3, 1.9]]) unit("unit", x, z, w, d, 10.6, 1.3, 0, 2);
  duct(16, 6.5, 16, 9.8, 0.7, 10.6, 0.6); duct(8, 20.8, 12.6, 21, 0.6, 10.6, 0.5); duct(8, 23.2, 8, 29, 0.8, 10.6, 0.6); duct(14.8, 21.5, 11.6, 21.8, 0.5, 10.6, 0.5); duct(22.4, 30, 25, 30, 0.7, 10.6, 0.5);
  for (const [x, z] of [[18.9, 15.7], [13.6, 26], [15.8, 27.6], [17.4, 27.4], [15, 29.4]]) vent(x, z, 0.4, 10.6, 0.5);
  unit("unit", 19.2, 43.6, 3.4, 4, 11.65, 2.2, 0, 2);
  for (const [x, z] of [[34, 36.8], [39.6, 36.6], [39.8, 46.4]]) unit("unit", x, z, 2.3, 1.8, 11.65, 1.4, 0, 2);
  duct(30.3, 33.3, 33.6, 33.3, 0.7, 11.65, 0.7); duct(33.9, 33.3, 33.9, 35.7, 0.7, 11.65, 0.7); duct(39.6, 33.2, 42.4, 33.2, 0.7, 11.65, 0.7); duct(39.6, 33.6, 39.6, 35.5, 0.7, 11.65, 0.7); duct(35.8, 42.6, 40, 42.6, 0.7, 11.65, 0.7); duct(40, 43, 40, 45.3, 0.7, 11.65, 0.7);
  for (const [x, z] of [[24.7, 34], [28.9, 37.6], [26.8, 46]]) vent(x, z, 0.35, 11.65, 0.5);
  finish("family-center-2007", 2007);
  root.userData = { centre: APOSTOLIC_CHURCH_OF_GOD_CENTRE, address: "6320 S Dorchester Ave", years: [1992, 1998, 2007] };
  return root;
}
