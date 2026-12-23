/*
 * 727 West Madison, 727 W Madison St, Chicago (formerly One South Halsted): the 45-storey, 492-home elliptical glass tower of
 * 2018-2019 on its garage and shops, where Madison and Halsted meet beside the Kennedy Expressway. Fifield Companies and
 * F&F Realty; FitzGerald Associates Architects. Made for Chicago Cityscape's Real-Time Development Map; not in a film.
 *
 * DRAWN: the smooth elliptical tower with its spiral of dark panels, crown, roof garden, penthouse and cooling tower; the
 * podium with its shingled glass on Madison and on the drive, the ribbed glass screen over Halsted on steel columns, and the
 * black louvred corners; shops, the drive-through passage, the lobby with its canopy and curved glass, and the garage ramp on
 * the expressway side; the pool deck; walks, street planter and the paved drive.
 * NOT DRAWN: Madison's walk toward the expressway bridge, east of the lobby; streets, neighbours (the hotel's glass canopy over the south drive is the hotel's), people, cars, tenants' signs.
 *
 * Coordinates: local metres, x east, y up, z south, about W_MADISON_727_CENTRE. y = 0 is the walk: 180.8 m NAVD88 (2022 LiDAR).
 *
 * MEASURED
 *   - Ellipse 24.0 by 60.4 m, podium, Halsted screen, pool, deck and roof layout: Cook County aerial of 2025, checked against
 *     OpenStreetMap (within about 0.5 m) and Cook County parcel 17-16-100-049, which holds the whole tower.
 *   - Deck 23.3 m, deck pavilions 26.4 m, club wing 28.2 m, cabanas 25.6 m above the walk: 2022 LiDAR.
 *   - Tower 151.1 m: Council on Tall Buildings and Urban Habitat (the LiDAR misses most of the glass).
 *   - 45 floors, 492 homes, 376 parking spaces: building permit 100685260 (2017).
 * SCALED FROM PHOTOS: glass modules (96 round the tower, every fourth one dark, one step round per floor), six rows of podium
 *   shingles, soffits (5 and 5.8 m), columns, louvres, canopy, penthouse height.
 * ASSUMED: equal floor heights; the wall behind the ramp on the expressway side, which trees hide in every photo, and the
 *   ramp's slope; furniture, plants and small roof units beyond what the aerial shows; which panes have their blinds down.
 *
 * Sources and notes: model-library/727-w-madison/727-w-madison.md
 * About 48,000 triangles, 11 materials, seven small canvas textures. Options, all on: rooftop, deck, landscape.
 */
export const W_MADISON_727_CENTRE = [-87.6469, 41.8814];
export const W_MADISON_727_BBOX = [-87.64728, 41.88101, -87.64649, 41.88173];   // [west, south, east, north]: walks and drive included

const KZ = 111070, TAU = Math.PI * 2;
// The tower's ellipse: middle, half-width (east-west), half-length (north-south)
const EX = 20.4, EZ = -1.6, EA = 12.0, EB = 30.2;
const RING0 = 5.8, RING1 = 6.9;                  // the metal ring at the tower's foot
const DECK = 23.3, FLOORS = 38, CROWN = 1.9, TOP = 151.1;
const FH = (TOP - CROWN - DECK) / FLOORS;        // floors 8 to 45
const LOW = (DECK - RING1) / 5;                  // floors 3 to 7, beside the podium
const MODULES = 96, SEG = 384;                   // panes round the tower; facets, four to a pane, so none shows
const SKIN0 = 5.9, SKIN1 = 24.3;                 // the podium's glass

// Podium corners: clockwise from the north-west, [x, z]
const NW = [-24.05, -28.25], NE = [15.4, -28.8], SE = [16.6, 27.0], SW = [-22.85, 27.0];
// The glass screen over the Halsted walk
const HN = [-27.6, -23.5], HS = [-26.8, 22.3], HNi = [-23.9, -23.5], HSi = [-22.95, 22.3];
const PASS = [-3.5, 5.8];                        // the drive-through passage, west and east walls

/*
 * The ellipse by arc length: s = 0 to 1 from the east point, by north and west. Panes are the same width all the way round.
 */
const ARC = (() => {
  const n = 7200, t = [0]; let l = 0;
  for (let i = 1; i <= n; i++) { const a = i / n * TAU, b = (i - 1) / n * TAU; l += Math.hypot(EA * (Math.cos(a) - Math.cos(b)), EB * (Math.sin(a) - Math.sin(b))); t.push(l); }
  return t.map((v) => v / l);
})();
function angleAt(s) {
  const f = ((s % 1) + 1) % 1; let a = 0, b = ARC.length - 1;
  while (b - a > 1) { const m = (a + b) >> 1; if (ARC[m] <= f) a = m; else b = m; }
  return (a + (f - ARC[a]) / (ARC[b] - ARC[a])) / (ARC.length - 1) * TAU;
}
// A point on the ellipse at angle a, pushed out by d along its normal: [x, z, nx, nz]
function onEllipse(a, d = 0) {
  const c = Math.cos(a), s = Math.sin(a), l = Math.hypot(c / EA, s / EB), nx = c / EA / l, nz = -s / EB / l;
  return [EX + EA * c + nx * d, EZ - EB * s + nz * d, nx, nz];
}
const east = (z, d = 0) => { const q = Math.min(1, Math.abs((z - EZ) / (EB + d))); return EX + (EA + d) * Math.sqrt(1 - q * q); };
const west = (z, d = 0) => 2 * EX - east(z, d);

function shift(origin) {
  return [(W_MADISON_727_CENTRE[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - W_MADISON_727_CENTRE[1]) * KZ];
}

// Seeded random (mulberry32), so every build is the same
const rng = (seed) => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// Small canvas textures; none in Node, where the materials keep their plain colours
function canvas(THREE, w, h, draw) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 16;
  return t;
}
/*
 * The tower's glass: 16 panes by 16 floors to a tile, 64 pixels each way. Bars are painted, so they fade evenly with
 * distance instead of shimmering. u runs east, north, west, south; the dark panes step one pane that way with each floor up.
 */
const towerGlass = (THREE) => canvas(THREE, 1024, 1024, (g) => {
  const r = rng(727), P = 64;
  for (let f = 0; f < 16; f++) for (let m = 0; m < 16; m++) {
    const x = m * P, y = 1024 - (f + 1) * P, dark = (((m - f) % 4) + 4) % 4 === 0, k = (r() - 0.5) * 14;
    const rgb = (a, d = 0) => `rgb(${a.map((v) => Math.round(v + k + d)).join(",")})`;
    if (dark) {
      const pale = r() < 0.07;   // a few dark panes show a drawn blind
      g.fillStyle = rgb(pale ? [158, 176, 176] : [84, 114, 134]); g.fillRect(x, y, P, P);
      g.fillStyle = "rgba(20,34,46,0.28)"; g.fillRect(x, y, P, 7); g.fillRect(x, y, 7, P);   // the pane sits back in its frame
    } else {
      const s = g.createLinearGradient(0, y, 0, y + P); s.addColorStop(0, rgb([156, 190, 217])); s.addColorStop(1, rgb([136, 173, 204]));
      g.fillStyle = s; g.fillRect(x, y, P, P);
      if (r() < 0.22) { g.fillStyle = "rgba(214,226,232,0.32)"; g.fillRect(x + 6 + (r() < 0.5 ? 0 : 30), y + 6, 22, 44); }   // curtains
      g.fillStyle = rgb([120, 156, 188]); g.fillRect(x, y + 50, P, 14);     // the pane over the floor slab
      g.fillStyle = "rgb(86,114,140)"; g.fillRect(x, y + 49, P, 2.5);
    }
    g.fillStyle = "rgb(78,102,126)"; g.fillRect(x, y, 2.5, P); g.fillRect(x, y + P - 3, P, 3);
  }
});
// Plain shop and lobby glass, one pane to a tile
const paneGlass = (THREE) => canvas(THREE, 128, 128, (g) => {
  g.fillStyle = "#3b4043"; g.fillRect(0, 0, 128, 128);
  const s = g.createLinearGradient(0, 0, 40, 128); s.addColorStop(0, "#ffffff"); s.addColorStop(0.55, "#dfe6e9"); s.addColorStop(1, "#c3cdd2");
  g.fillStyle = s; g.fillRect(4, 4, 120, 120);
});
// The Halsted screen: ribbed frosted glass, two panes by one storey
const ribbedGlass = (THREE) => canvas(THREE, 256, 256, (g) => {
  g.fillStyle = "#e4f1ec"; g.fillRect(0, 0, 256, 256);
  const s = g.createLinearGradient(0, 0, 0, 256);
  for (const [a, c] of [[0, "rgba(255,255,255,0.35)"], [0.35, "rgba(110,150,145,0.30)"], [0.62, "rgba(110,150,145,0.34)"], [1, "rgba(255,255,255,0.30)"]]) s.addColorStop(a, c);
  g.fillStyle = s; g.fillRect(0, 0, 256, 256);
  const r = rng(5);
  for (let y = 0; y < 256; y += 8) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "120,165,158"},${0.18 + r() * 0.2})`; g.fillRect(0, y, 256, 4); }
  for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(90,130,126,0.4)"; g.fillRect(r() * 220, Math.floor(r() * 32) * 8, 20 + r() * 40, 3); }
  g.fillStyle = "rgba(96,132,128,0.8)"; g.fillRect(0, 0, 3, 256); g.fillRect(128, 0, 3, 256); g.fillRect(0, 0, 256, 4);
});
const louvres = (THREE) => canvas(THREE, 64, 128, (g) => {
  g.fillStyle = "#8f9396"; g.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 128; y += 16) { g.fillStyle = "#ffffff"; g.fillRect(0, y, 64, 8); }
  g.fillStyle = "#74787b"; g.fillRect(0, 0, 2, 128);
});
const pavers = (THREE) => canvas(THREE, 256, 256, (g) => {
  g.fillStyle = "#c6c6c6"; g.fillRect(0, 0, 256, 256); const r = rng(9);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { const s = 226 + Math.round(r() * 29); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect(((i + (j % 2) / 2) % 4) * 64 + 1, j * 32 + 1, 62, 30); }
});
const brick = (THREE) => canvas(THREE, 256, 256, (g) => {
  g.fillStyle = "#c9c5bf"; g.fillRect(0, 0, 256, 256); const r = rng(4);
  for (let j = 0; j < 12; j++) for (let i = -1; i < 4; i++) { const s = 212 + Math.round(r() * 43); g.fillStyle = `rgb(${s},${s},${s})`; g.fillRect((i + (j % 2) / 2) * 64 + 1, j * 21.33 + 1, 62, 19); }
});

export function buildWMadison727({ THREE, origin = W_MADISON_727_CENTRE, rooftop = true, deck = true, landscape = true } = {}) {
  const inner = new THREE.Group(), r = rng(7270);
  const col = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t), tint = (a, f) => a.map((x) => x * f);

  /* ---- materials: one per look; the shades within a look are vertex colours ---- */
  const std = (o) => new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.75, metalness: 0, ...o });
  const MAT = {
    tower: std({ roughness: 0.5, metalness: 0.1, map: towerGlass(THREE) }),
    pane: std({ roughness: 0.5, metalness: 0.1, map: paneGlass(THREE) }),
    ribbed: std({ roughness: 0.6, map: ribbedGlass(THREE) }),
    louvre: std({ roughness: 0.7, map: louvres(THREE) }),
    metal: std({ roughness: 0.5, metalness: 0.2 }),
    matte: std({ roughness: 0.9 }),
    paver: std({ roughness: 0.95, map: pavers(THREE) }),
    brick: std({ roughness: 0.92, map: brick(THREE) }),
    leaf: std({ roughness: 1 }),
    clear: std({ roughness: 0.5, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false }),
  };
  const UV = { paver: 1 / 2.4, brick: 1 / 1.6, louvre: 1 / 1.2 };   // texture tiles to the metre, where a face gives no uv of its own
  const BUF = Object.fromEntries(Object.keys(MAT).map((k) => [k, { p: [], n: [], c: [], t: [], i: [] }]));

  // One four-sided face; `out` is the way it faces, and sets the winding. Colours and normals can be given per corner.
  function quad(mat, P, out, c, uv = null, N = null) {
    const b = BUF[mat], k = b.p.length / 3, four = Array.isArray(c[0]), s = UV[mat] || 0.5;
    const e1 = P[1].map((x, i) => x - P[0][i]), e2 = P[3].map((x, i) => x - P[0][i]), e3 = P[2].map((x, i) => x - P[0][i]);
    const cross = (a, d) => [a[1] * d[2] - a[2] * d[1], a[2] * d[0] - a[0] * d[2], a[0] * d[1] - a[1] * d[0]];
    let n = cross(e1, e2); if (Math.hypot(...n) < 1e-9) n = cross(e1, e3);
    const l = Math.hypot(...n) || 1; n = n.map((x) => x / l);
    const same = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] >= 0; if (!same) n = n.map((x) => -x);
    P.forEach((p, i) => {
      b.p.push(...p); b.n.push(...(N ? N[i] : n)); b.c.push(...(four ? c[i] : c));
      if (uv) b.t.push(...uv[i]); else if (Math.abs(n[1]) > 0.7) b.t.push(p[0] * s, p[2] * s); else b.t.push((Math.abs(n[0]) > Math.abs(n[2]) ? p[2] : p[0]) * s, p[1] * s);
    });
    b.i.push(...(same ? [k, k + 1, k + 2, k, k + 2, k + 3] : [k, k + 2, k + 1, k, k + 3, k + 2]));
  }
  // An upright box; `no` lists faces to leave out: w e n s t b
  function box(mat, x0, x1, y0, y1, z0, z1, c, no = "b") {
    const f = [["w", [x0, z0], [x0, z1], [-1, 0, 0]], ["e", [x1, z0], [x1, z1], [1, 0, 0]], ["n", [x0, z0], [x1, z0], [0, 0, -1]], ["s", [x0, z1], [x1, z1], [0, 0, 1]]];
    for (const [k, a, b, o] of f) if (!no.includes(k)) quad(mat, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], o, c);
    if (!no.includes("t")) quad(mat, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], c);
    if (!no.includes("b")) quad(mat, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], c);
  }
  // A flat face of any outline, looking up (or down)
  function flat(mat, pts, y, c, up = true) {
    const b = BUF[mat], k = b.p.length / 3, s = UV[mat] || 0.5, h = typeof y === "function" ? y : () => y;
    const v = pts.map(([x, z]) => new THREE.Vector2(x, z)), cw = THREE.ShapeUtils.isClockWise(v);
    for (const [x, z] of pts) { b.p.push(x, h(x, z), z); b.n.push(0, up ? 1 : -1, 0); b.c.push(...c); b.t.push(x * s, z * s); }
    for (const [i, j, m] of THREE.ShapeUtils.triangulateShape(cw ? v.slice().reverse() : v, [])) {
      const f = cw ? [i, j, m].map((q) => pts.length - 1 - q) : [i, j, m];
      b.i.push(...(up ? [k + f[0], k + f[2], k + f[1]] : [k + f[0], k + f[1], k + f[2]]));
    }
  }
  // Upright sides round an outline, and its top
  function prism(mat, pts, y0, y1, c, topMat = mat, topC = c) {
    const area = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], dx = q[0] - p[0], dz = q[1] - p[1], g = area > 0 ? 1 : -1;
      if (Math.hypot(dx, dz) > 1e-4) quad(mat, [[p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]], [dz * g, 0, -dx * g], c); });
    if (topMat) flat(topMat, pts, y1, topC);
  }
  // An upright cylinder, smooth
  function cyl(mat, x, z, rad, y0, y1, c, n = 20, cap = true, r1 = rad) {
    const pt = (i, y, q) => [x + q * Math.cos(i / n * TAU), y, z + q * Math.sin(i / n * TAU)], nn = (i) => [Math.cos(i / n * TAU), 0, Math.sin(i / n * TAU)];
    for (let i = 0; i < n; i++) quad(mat, [pt(i, y0, rad), pt(i + 1, y0, rad), pt(i + 1, y1, r1), pt(i, y1, r1)], nn(i + 0.5), c, [[i / n * 4, y0 / 3], [(i + 1) / n * 4, y0 / 3], [(i + 1) / n * 4, y1 / 3], [i / n * 4, y1 / 3]], [nn(i), nn(i + 1), nn(i + 1), nn(i)]);
    if (cap) flat(mat, Array.from({ length: n }, (_, i) => { const p = pt(i, 0, r1); return [p[0], p[2]]; }), y1, c);
  }
  // A wall's own frame, from p to q clockwise round the building (seen from above): u along it, d out from it
  function frame(p, q) {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]), a = [(q[0] - p[0]) / len, (q[1] - p[1]) / len], o = [a[1], -a[0]];
    const at = (u, y, d = 0) => [p[0] + a[0] * u + o[0] * d, y, p[1] + a[1] * u + o[1] * d], O = [o[0], 0, o[1]], A = [a[0], 0, a[1]], B = A.map((x) => -x);
    const face = (mat, u0, u1, y0, y1, d, c, uv) => quad(mat, [at(u0, y0, d), at(u1, y0, d), at(u1, y1, d), at(u0, y1, d)], O, c, uv);
    // a pane-glass face cut into whole panes about `w` wide and `h` high
    const glazed = (u0, u1, y0, y1, d, c, w = 1.5, h = 2.5) => { const n = Math.max(1, Math.round((u1 - u0) / w)), m = Math.max(1, Math.round((y1 - y0) / h)); face("pane", u0, u1, y0, y1, d, c, [[0, 0], [n, 0], [n, m], [0, m]]); };
    const bar = (mat, u0, u1, y0, y1, d0, d1, c) => {
      face(mat, u0, u1, y0, y1, d1, c);
      quad(mat, [at(u0, y0, d0), at(u0, y0, d1), at(u0, y1, d1), at(u0, y1, d0)], B, c); quad(mat, [at(u1, y0, d0), at(u1, y0, d1), at(u1, y1, d1), at(u1, y1, d0)], A, c);
      quad(mat, [at(u0, y1, d0), at(u1, y1, d0), at(u1, y1, d1), at(u0, y1, d1)], [0, 1, 0], c); quad(mat, [at(u0, y0, d0), at(u1, y0, d0), at(u1, y0, d1), at(u0, y0, d1)], [0, -1, 0], c);
    };
    return { len, at, O, A, B, face, glazed, bar };
  }
  /*
   * A strip that follows the ellipse from s0 to s1, `d` out from it, between two heights; normals are the ellipse's own, so
   * it shades as one smooth curve. `inward` turns it to face the middle.
   */
  function curve(mat, s0, s1, d, y0, y1, c, uv = null, inward = false, n = Math.max(4, Math.round((s1 - s0) * SEG))) {
    for (let i = 0; i < n; i++) {
      const a = s0 + (s1 - s0) * i / n, b = s0 + (s1 - s0) * (i + 1) / n, P = onEllipse(angleAt(a), d), Q = onEllipse(angleAt(b), d), g = inward ? -1 : 1;
      const nP = [P[2] * g, 0, P[3] * g], nQ = [Q[2] * g, 0, Q[3] * g];
      quad(mat, [[P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]]], nP, typeof c === "function" ? [c(a, y0), c(b, y0), c(b, y1), c(a, y1)] : c, uv && [uv(a, y0), uv(b, y0), uv(b, y1), uv(a, y1)], [nP, nQ, nQ, nP]);
    }
  }
  // A flat band round the ellipse between two offsets
  function curveFlat(mat, s0, s1, d0, d1, y, c, up = true, n = Math.max(4, Math.round((s1 - s0) * SEG / 2))) {
    for (let i = 0; i < n; i++) {
      const a = angleAt(s0 + (s1 - s0) * i / n), b = angleAt(s0 + (s1 - s0) * (i + 1) / n), p = onEllipse(a, d0), q = onEllipse(b, d0), u = onEllipse(b, d1), v = onEllipse(a, d1);
      quad(mat, [[p[0], y, p[1]], [q[0], y, q[1]], [u[0], y, u[1]], [v[0], y, v[1]]], [0, up ? 1 : -1, 0], c);
    }
  }
  const oval = (d, n = 128) => Array.from({ length: n }, (_, i) => onEllipse(angleAt(i / n), d).slice(0, 2));

  /* ---- colours ---- */
  const C = {
    steel: col("#cbc7be"), ring: col("#b5b3ad"), soffit: col("#b9b7b0"), black: col("#4c5155"), dark: col("#3b4043"), coping: col("#8d979d"),
    mint: col("#b3e0d4"), mintN: col("#b4dedd"), screen: col("#d6f0e8"), slot: col("#26302f"), shop: col("#5e6a70"), lobby: col("#d2dde0"),
    conc: col("#bdbab3"), walk: col("#c9c7c1"), drive: col("#6f7276"), band: col("#cfcdc7"), brickG: col("#77736d"), tan: col("#b3a68f"), white: col("#eceae5"),
    deckP: col("#a3a5a6"), deckL: col("#d5d1c9"), gravel: col("#d3c9b6"), sedum: col("#7f8a55"), sedumB: col("#7a6a52"), soil: col("#5d4f40"), wood: col("#94714f"),
  };
  const slope = (x, y) => 0.92 + 0.22 * Math.min(1, y / TOP) + 0.05 * Math.sin(x * TAU * 2 + 0.8) + 0.03 * Math.sin(x * TAU * 5 + y * 0.02);

  /* ================= the tower ================= */
  {
    const uv = (y0, f0, h) => (s, y) => [s * MODULES / 16, (f0 + (y - y0) / h) / 16];
    const shade = (s, y) => { const k = slope(s, y); return [k * 0.95, k, k * 1.04]; };
    curve("tower", 0, 1, 0, RING1, DECK, shade, uv(RING1, 11, LOW));
    // floors 8 to 45 in bands, so the shading can change with height
    for (let f = 0; f < FLOORS; f += 9.5) curve("tower", 0, 1, 0, DECK + f * FH, DECK + (f + 9.5) * FH, shade, uv(DECK, 0, FH));
    const y = TOP - CROWN;
    curve("pane", 0, 1, 0, y, TOP - 0.12, (s) => tint(col("#b3d0e6"), slope(s, y)), (s, v) => [s * MODULES, (v - y) / CROWN]);
    curve("metal", 0, 1, 0.05, TOP - 0.14, TOP, C.coping); curveFlat("metal", 0, 1, -0.4, 0.05, TOP, C.coping);
    // the metal ring at the foot, its ledge, and the low glass rail on it
    curve("metal", 0, 1, 0.3, RING0, RING1, C.ring); curveFlat("metal", 0, 1, 0, 0.3, RING1, tint(C.ring, 1.08));
    curve("metal", 0, 1, 0.33, RING0 + 0.36, RING0 + 0.42, tint(C.ring, 0.72));
    flat("matte", oval(0.3), RING0, C.soffit, false);
  }

  /* ================= the ground under the tower: lobby, south end, garage ramp ================= */
  const S = (deg) => deg / 360;   // rough position round the ellipse, by arc length: 0 east, 0.25 north, 0.5 west, 0.75 south
  {
    // the lobby's tall curved glass, round the north end
    const lobby = [S(38), S(116)];
    const n = Math.round((lobby[1] - lobby[0]) * MODULES);
    curve("pane", lobby[0], lobby[1], -1.0, 0.12, RING0, C.lobby, (s, y) => [(s - lobby[0]) / (lobby[1] - lobby[0]) * n, y > 1 ? 2 : 0]);
    curve("metal", lobby[0], lobby[1], -0.94, 0.12, 0.42, C.dark);
    for (let i = 0; i <= n; i += 1) { const p = onEllipse(angleAt(lobby[0] + (lobby[1] - lobby[0]) * i / n), -0.93); cyl("metal", p[0], p[1], 0.05, 0.12, RING0, C.steel, 6, false); }
    // brick behind the ramp and up to the lobby on the expressway side (assumed: trees hide it in every photo)
    const wallS = [S(-52), S(38)];
    curve("brick", wallS[0], wallS[1], -5.6, 0, RING0, C.brickG, (s, y) => [s * 87, y / 1.6]);
    const e = onEllipse(angleAt(S(38)), -1), k = onEllipse(angleAt(S(38)), -5.6); quad("brick", [[e[0], 0, e[1]], [k[0], 0, k[1]], [k[0], RING0, k[1]], [e[0], RING0, e[1]]], [0.3, 0, 1], C.brickG);
    // the ramp climbs north from the drive to the garage's second level
    const zs = Array.from({ length: 41 }, (_, i) => 29.5 - i * 1.2), yr = (z) => Math.max(0.05, Math.min(5.2, (29.5 - z) * 0.118)), outer = (z) => Math.min(32.35, 32.35 - Math.max(0, z - 24) * 0.02);
    const inn = (z) => (z > 24.4 ? 25.3 : Math.max(25.3 - (24.4 - z) * 0.05, east(z) - 6.1));
    for (let i = 0; i < 40; i++) {
      const a = zs[i], b = zs[i + 1], ya = yr(a), yb = yr(b), t = 1.0;
      quad("matte", [[inn(a), ya, a], [outer(a), ya, a], [outer(b), yb, b], [inn(b), yb, b]], [0, 1, 0], C.conc);
      const X = outer(a), Y = outer(b);
      quad("matte", [[X + 0.25, 0, a], [Y + 0.25, 0, b], [Y + 0.25, yb + t, b], [X + 0.25, ya + t, a]], [1, 0, 0], tint(C.conc, 0.96));
      quad("matte", [[X, ya, a], [Y, yb, b], [Y, yb + t, b], [X, ya + t, a]], [-1, 0, 0], C.conc);
      quad("matte", [[X, ya + t, a], [Y, yb + t, b], [Y + 0.25, yb + t, b], [X + 0.25, ya + t, a]], [0, 1, 0], tint(C.conc, 1.06));
    }
    const zN = zs[40]; quad("matte", [[inn(zN), 0, zN], [outer(zN) + 0.25, 0, zN], [outer(zN) + 0.25, 6.0, zN], [inn(zN), 6.0, zN]], [0, 0, -1], C.conc);
    quad("matte", [[32.35, 0.05, 29.5], [32.6, 0.05, 29.5], [32.6, 1.05, 29.5], [32.35, 1.05, 29.5]], [0, 0, 1], C.conc);
    for (const z of [18.5, 9.5, 0.5, -8.5]) box("matte", east(z) - 1.35, east(z) - 0.75, yr(z), RING0, z - 0.3, z + 0.3, C.conc, "tb");
    // the gate at its foot
    box("metal", 32.0, 32.3, 0.05, 1.15, 28.2, 28.5, C.white); box("metal", 27.2, 32.0, 0.95, 1.05, 28.3, 28.4, C.white, "");
    // the south end: steel columns, a dark shopfront between them, and the elevator lobby's door in the corner
    for (const x of [16.6, 24.6]) cyl("metal", x, 25.3, 0.62, 0.05, RING0, C.steel, 28, false);
    const f = frame([24.2, 24.6], [18.4, 24.6]);
    f.face("matte", 0, f.len, 0.05, 2.9, 0, C.black); f.glazed(0.1, f.len - 0.1, 2.9, 4.6, 0.02, C.shop, 1.9, 1.7); f.face("louvre", 0, f.len, 4.6, RING0, 0.02, C.black);
    quad("brick", [[18.4, 0.05, 24.6], [18.4, 0.05, 22.6], [18.4, RING0, 22.6], [18.4, RING0, 24.6]], [-1, 0, 0], C.tan);
    quad("brick", [[14.4, 0.05, 22.6], [18.4, 0.05, 22.6], [18.4, RING0, 22.6], [14.4, RING0, 22.6]], [0, 0, 1], C.tan);
    box("matte", 16.9, 17.9, 0.05, 2.2, 22.55, 22.65, C.dark, "nb");
    quad("brick", [[24.2, 0.05, 24.6], [24.2, 0.05, 14.0], [24.2, RING0, 14.0], [24.2, RING0, 24.6]], [1, 0, 0], C.brickG);
  }

  /* ================= the podium ================= */
  const north = frame(NW, NE), south = frame(SE, SW), hal = frame(HS, HN), cornerN = frame(HNi, NW), cornerS = frame(SW, HSi);
  /*
   * Shingled glass: six rows of frosted panes in overlapping pairs, one hung forward of the other, with a narrow slot between
   * pairs that steps half a pair sideways from row to row. The forward pane shows the garage behind it: pale where it hides
   * a floor slab, darker over the opening. The slots show the slab and the opening bare.
   */
  function shingles(f, u0, u1, c) {
    f.face("matte", u0, u1, SKIN0, SKIN1, 0, C.slot);
    const rows = 6, h = (SKIN1 - SKIN0) / rows, n = Math.round((u1 - u0) / 2.1), w = (u1 - u0) / n, slab = col("#cfd3c6");
    for (let j = 0; j < rows; j++) f.face("matte", u0, u1, SKIN0 + (j + 0.64) * h, SKIN0 + (j + 1) * h, 0.03, slab);
    // one pane: its foot hangs out over the row below; `cols` are its colours at heights 0 to 1
    const pane = (a, b, j, d0, d1, cols) => {
      const y0 = SKIN0 + j * h - 0.1, y1 = SKIN0 + (j + 1) * h - 0.05, at = (u, t, e = 0) => f.at(u, y0 + (y1 - y0) * t, d0 + (d1 - d0) * t - e), T = 0.07, edge = tint(c, 0.82);
      for (let i = 0; i < cols.length - 1; i++) { const [t0, c0] = cols[i], [t1, c1] = cols[i + 1]; quad("metal", [at(a, t0), at(b, t0), at(b, t1), at(a, t1)], f.O, [c0, c0, c1, c1]); }
      quad("metal", [at(a, 0, T), at(a, 0), at(a, 1), at(a, 1, T)], f.B, edge); quad("metal", [at(b, 0, T), at(b, 0), at(b, 1), at(b, 1, T)], f.A, edge);
      quad("metal", [at(a, 1, T), at(b, 1, T), at(b, 1), at(a, 1)], [0, 1, 0], tint(c, 1.1)); quad("metal", [at(a, 0, T), at(b, 0, T), at(b, 0), at(a, 0)], [0, -1, 0], tint(c, 0.7));
    };
    for (let j = 0; j < rows; j++) for (let i = -1; i < n; i++) {
      const s = u0 + (i + (j % 2) * 0.5) * w, cut = (a, b, go) => { a = Math.max(u0, a); b = Math.min(u1, b); if (b - a > 0.12) go(a, b); }, k = 0.95 + r() * 0.1;
      cut(s + 0.12, s + w * 0.54, (a, b) => pane(a, b, j, 0.46, 0.34, [[0, tint(c, 0.94 * k)], [0.2, tint(c, 0.8 * k)], [0.52, tint(c, 0.72 * k)], [0.72, tint(mix(c, slab, 0.45), 1.03 * k)], [1, tint(c, k)]]));
      cut(s + w * 0.47, s + w - 0.12, (a, b) => pane(a, b, j, 0.3, 0.2, [[0, tint(c, 0.97 * k)], [1, tint(c, 1.04 * k)]]));
    }
  }
  {
    const uN = 34, uS = 5.4;   // where the shingles stop short of the tower, along each wall
    shingles(north, 0.05, uN, C.mintN); shingles(south, uS, south.len - 0.05, C.mint);
    north.face("louvre", uN, north.len + 1.5, SKIN0 - 0.9, SKIN1 - 0.7, -0.5, C.dark); south.face("louvre", -1.5, uS, SKIN0 - 0.9, SKIN1 - 0.7, -0.5, C.dark);
    for (const [f, u, o] of [[north, uN, "A"], [south, uS, "B"]]) quad("matte", [f.at(u, SKIN0, -0.5), f.at(u, SKIN0, 0), f.at(u, SKIN1, 0), f.at(u, SKIN1, -0.5)], f[o], C.dark);
    // the black louvred corners either side of the Halsted screen
    for (const f of [cornerN, cornerS]) { f.face("louvre", 0, f.len, SKIN0 - 0.1, SKIN1 + 0.2, 0, C.black); }
    // the Halsted screen: ribbed frosted glass, 6 rows, its ends, foot and top
    const n = Math.round(hal.len / 3), t = 23.9;
    hal.face("ribbed", 0, hal.len, SKIN0, t, 0, C.screen, [[0, 0], [n, 0], [n, 6], [0, 6]]);
    for (const f of [frame(HN, HNi), frame(HSi, HS)]) f.face("ribbed", 0, f.len, SKIN0, t, 0, tint(C.screen, 0.9), [[0, 0], [1.2, 0], [1.2, 6], [0, 6]]);
    const band = [HN, HNi, HSi, HS]; flat("matte", band, SKIN0, C.soffit, false);
    hal.bar("metal", 0, hal.len, t - 0.05, t + 0.08, -0.3, 0.05, C.coping);
    quad("matte", [hal.at(0, 22.5, -0.3), hal.at(hal.len, 22.5, -0.3), hal.at(hal.len, t, -0.3), hal.at(0, t, -0.3)], hal.O.map((x) => -x), C.dark);
    flat("matte", band, 22.6, C.soil);
    // fascia and soffit of the arcade under it
    const fas = (f, a, b, d) => f.bar("metal", a, b, 5.0, SKIN0, d - 0.5, d, col("#6d6e6e"));
    fas(hal, 0.02, hal.len - 0.02, -0.12); fas(cornerN, 0.02, cornerN.len, -0.02); fas(cornerS, 0, cornerS.len - 0.02, -0.02);
    flat("matte", [HN, [-20.6, -23.5], [-20.6, 22.3], HS], 5.05, C.soffit, false);
    flat("matte", [[-23.95, -28.1], [-20.6, -28.1], [-20.6, -23.5], [-23.9, -23.5]], 5.04, C.soffit, false); flat("matte", [HSi, [-20.6, 22.3], [-20.6, 26.9], [-22.85, 26.9]], 5.04, C.soffit, false);
    // the shops' glass on Halsted, set back behind the columns
    const shop = frame([-21.2, 26.2], [-21.7, -27.4]);
    shop.glazed(0, shop.len, 0.45, 5.1, 0, C.shop, 1.55, 2.4); shop.bar("matte", 0, shop.len, 0.02, 0.46, -0.1, 0.06, C.black); shop.bar("metal", 0, shop.len, 3.5, 3.66, -0.1, 0.05, C.dark);
    for (const u of [8.2, 17, 28.3, 39.6, 48]) { shop.bar("metal", u, u + 1.9, 0.03, 2.6, -0.1, 0.08, C.steel); for (const e of [0.12, 0.99]) shop.glazed(u + e, u + e + 0.79, 0.22, 2.5, 0.09, C.lobby, 1, 3); }
    // steel-clad columns along Halsted
    const L = hal.len;
    for (const u of [0.9, 9.6, 18.4, 27.2, 36, L - 0.9]) { const p = hal.at(u, 0, -0.75); cyl("metal", p[0], p[2], 0.5, 0.12, 5.05, C.steel, 28, false); cyl("metal", p[0], p[2], 0.54, 0.12, 0.42, C.dark, 28); }
    for (const [x, z] of [[-23.3, -27.5], [-22.2, 26.3]]) { cyl("metal", x, z, 0.5, 0.12, 5.05, C.steel, 28, false); cyl("metal", x, z, 0.54, 0.12, 0.42, C.dark, 28); }
  }
  /* ---- street level on Madison and on the drive, either side of the passage ---- */
  {
    const uOf = (f, x) => (f === north ? x - NW[0] : SE[0] - x), run = (f, x0, x1) => [uOf(f, x0), uOf(f, x1)].sort((a, b) => a - b), D = -0.45;
    const [n0, n1] = run(north, -21.7, PASS[0] - 0.03), [s0, s1] = run(south, -21.2, PASS[0] - 0.03);
    for (const [f, a, b] of [[north, n0, n1], [south, s0, s1]]) {
      f.glazed(a, b, 0.45, 4.5, D, C.shop, 1.6, 2.1); f.bar("matte", a, b, 0.05, 0.46, D - 0.1, D + 0.06, C.black); f.face("louvre", a, b, 4.5, SKIN0, D, C.dark);
      const d = f === north ? a + 7.4 : b - 13; f.bar("metal", d, d + 1.9, 0.12, 2.6, D - 0.1, D + 0.08, C.steel); for (const e of [0.12, 0.99]) f.glazed(d + e, d + e + 0.79, 0.22, 2.5, D + 0.09, C.lobby, 1, 3);
    }
    for (const [f, a, b] of [[north, 0, north.len], [south, 0, south.len]]) quad("matte", [f.at(a, SKIN0, -0.6), f.at(b, SKIN0, -0.6), f.at(b, SKIN0, 0.02), f.at(a, SKIN0, 0.02)], [0, -1, 0], C.dark);
    for (const [f, x] of [[north, -13], [north, PASS[0] - 0.55], [south, -13], [south, PASS[0] - 0.55]]) { const p = f.at(uOf(f, x), 0, -0.1); cyl("metal", p[0], p[2], 0.5, 0.05, SKIN0, C.steel, 28, false); }
    // the passage: paved, walled in pale brick, lit ceiling, a black header over each mouth
    const zn = -28.5, zs = 27;
    quad("paver", [[PASS[0], 0.06, zn], [PASS[1], 0.06, zn], [PASS[1], 0.06, zs], [PASS[0], 0.06, zs]], [0, 1, 0], C.drive);
    quad("brick", [[PASS[0], 0, zn], [PASS[0], 0, zs], [PASS[0], 4.8, zs], [PASS[0], 4.8, zn]], [1, 0, 0], C.tan); quad("brick", [[PASS[1], 0, zn], [PASS[1], 0, zs], [PASS[1], 4.8, zs], [PASS[1], 4.8, zn]], [-1, 0, 0], C.tan);
    quad("matte", [[PASS[0], 4.8, zn], [PASS[1], 4.8, zn], [PASS[1], 4.8, zs], [PASS[0], 4.8, zs]], [0, -1, 0], C.soffit);
    for (let z = -22; z < 25; z += 6) for (const x of [-1.2, 3.5]) box("matte", x - 0.6, x + 0.6, 4.72, 4.82, z - 0.12, z + 0.12, C.white, "t");
    for (const f of [north, south]) { const [a, b] = run(f, ...PASS); f.bar("matte", a - 0.05, b + 0.05, 4.4, SKIN0, -0.45, -0.05, C.black); f.bar("metal", a + 0.6, b - 0.6, 4.55, 5.15, -0.1, 0.12, C.dark); }
    // dark brick piers east of the passage, then the lobby and elevator-lobby glass
    for (const f of [north, south]) { const [a, b] = run(f, PASS[1], PASS[1] + 1.6); f.bar("brick", a, b, 0.05, SKIN0, -1.2, -0.1, C.brickG); }
    const [l0, l1] = run(north, PASS[1] + 1.6, 14.6), [m0, m1] = run(south, PASS[1] + 1.6, 16.4);
    north.glazed(l0, l1, 0.12, 3.9, -0.7, C.lobby, 1.5, 2.6); north.bar("matte", l0, l1, 3.9, SKIN0, -0.9, -0.55, C.black);
    south.glazed(m0, m1, 0.12, 4.4, -0.7, C.shop, 1.5, 2.2); south.bar("matte", m0, m1, 4.4, SKIN0, -0.9, -0.55, C.black);
    { const p = south.at(m0 + 5.2, 0, -0.1); cyl("metal", p[0], p[2], 0.55, 0.05, SKIN0, C.steel, 28, false); } { const p = north.at(l1 + 0.1, 0, 0.0); cyl("metal", p[0], p[2], 0.55, 0.12, SKIN0, C.steel, 28, false); }
    // the entrance: a revolving door, a swing door each side, and the glass canopy, tipped up toward the street on steel ribs
    const du = l0 + 4.1; { const p = north.at(du, 0, -0.35); cyl("pane", p[0], p[2], 1.15, 0.13, 2.7, C.lobby, 24); cyl("metal", p[0], p[2], 1.2, 2.7, 3.05, C.steel, 24); }
    for (const u of [du - 2.6, du + 1.6]) north.bar("metal", u, u + 1.0, 0.12, 2.5, -0.72, -0.6, C.steel);
    const c0 = uOf(north, 6.5), c1 = uOf(north, 15.6), yi = 4.0, yo = 4.75, di = -0.3, dO = 2.35;
    for (const [dy, o] of [[0.05, 1], [0, -1]]) quad("clear", [north.at(c0, yi + dy, di), north.at(c1, yi + dy, di), north.at(c1, yo + dy, dO), north.at(c0, yo + dy, dO)], [0, o, 0], col("#bfe0e2"));
    for (let i = 0; i <= 6; i++) { const u = c0 + (c1 - c0 - 0.1) * i / 6; const P = [north.at(u, yi - 0.2, di), north.at(u, yo - 0.08, dO), north.at(u, yo, dO), north.at(u, yi, di)], Q = P.map((p) => [p[0] + north.A[0] * 0.1, p[1], p[2] + north.A[2] * 0.1]); quad("metal", P, north.B, C.steel); quad("metal", Q, north.A, C.steel); quad("metal", [P[0], P[1], Q[1], Q[0]], [0, -1, 0], C.steel); }
    north.bar("metal", c0, c1, yo - 0.14, yo + 0.06, dO - 0.05, dO + 0.04, C.steel);
    // the house number over the door
    const map = canvas(THREE, 128, 64, (g) => { g.fillStyle = "#2f3336"; g.fillRect(0, 0, 128, 64); g.fillStyle = "#d9b56a"; g.font = "500 52px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("727", 64, 34); });
    const g = new THREE.BufferGeometry(), A = [[du + 0.7, 3.12], [du - 0.7, 3.12], [du - 0.7, 3.82], [du + 0.7, 3.82]].map(([u, y]) => north.at(u, y, -0.52));
    g.setAttribute("position", new THREE.Float32BufferAttribute(A.flat(), 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, color: map ? "#ffffff" : "#2f3336", roughness: 0.7 })); m.name = "sign"; inner.add(m);
  }

  /* ================= the pool deck ================= */
  const leafA = col("#4f7036"), leafB = col("#6d8c45");
  const inPool = (x, z) => x > -20 && x < -1.8 && z > -3.8 && z < 2.2;
  {
    // paving round the pool's hole, then gravel along the edges and the parapet
    const P = [-19.95, -1.9, -3.8, 2.3], y = DECK, E = 14;
    for (const [x0, x1, z0, z1] of [[-23.4, E, -28.2, P[2]], [-23.0, E, P[3], 26.9], [-23.2, P[0], P[2], P[3]], [P[1], E, P[2], P[3]]]) quad("paver", [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], [0, 1, 0], C.deckP);
    for (const f of [north, south, cornerN, cornerS]) { const a = f === south ? 0 : 0, b = f.len; f.bar("metal", a, b, SKIN1 - 0.05, SKIN1 + 0.12, -0.35, 0.05, f === north || f === south ? C.coping : C.black); quad("matte", [f.at(a, y, -0.35), f.at(b, y, -0.35), f.at(b, SKIN1, -0.35), f.at(a, SKIN1, -0.35)], f.O.map((v) => -v), C.dark); }
    // a pipe rail behind the glass on Madison and over the drive
    for (const [f, a, b] of [[north, 0.4, 36], [south, 5, south.len - 0.4]]) { for (const h of [24.75, 25.1]) f.bar("metal", a, b, h, h + 0.05, -0.27, -0.22, C.coping); for (let u = a + 0.05; u < b; u += 1.75) f.bar("metal", u, u + 0.05, SKIN1 + 0.1, 25.1, -0.28, -0.21, C.coping); }
    const inwall = frame(HSi, HNi); quad("matte", [inwall.at(0, 22.6, 0), inwall.at(inwall.len, 22.6, 0), inwall.at(inwall.len, SKIN1, 0), inwall.at(0, SKIN1, 0)], inwall.O, C.dark); inwall.bar("metal", 0, inwall.len, SKIN1 - 0.05, SKIN1 + 0.05, -0.2, 0.02, C.coping);
    quad("matte", [inwall.at(0, y, -0.2), inwall.at(inwall.len, y, -0.2), inwall.at(inwall.len, SKIN1, -0.2), inwall.at(0, SKIN1, -0.2)], inwall.O.map((v) => -v), C.dark);
    // the club wing beside the tower: glass under a planted roof
    const cw = [[5.8, -4.8], [5.8, 24.4], [12.2, 24.4], [14.5, 20], [11.0, 6], [11.0, -4.8]], wt = 28.2;
    for (const [a, b] of [[cw[1], cw[0]], [cw[2], cw[1]], [cw[0], cw[5]]]) { const f = frame(a, b); f.glazed(0, f.len, y, wt - 0.7, 0, C.lobby, 1.6, 2.1); f.bar("metal", -0.25, f.len + 0.25, wt - 0.7, wt + 0.15, -0.3, 0.25, C.white); }
    flat("matte", cw, wt - 0.1, C.sedumB); flat("matte", [[6.4, 20.4], [6.4, 24], [12, 24], [13.6, 20.4]], wt - 0.06, C.deckP);
    if (deck) deckFurniture(P, y);
    else quad("matte", [[P[0], y, P[2]], [P[1], y, P[2]], [P[1], y, P[3]], [P[0], y, P[3]]], [0, 1, 0], C.deckL);
  }
  function deckFurniture(P, y) {
    // pale paving round the pool, the water and its steps
    const pale = (x0, x1, z0, z1, h = 0.03) => quad("paver", [[x0, y + h, z0], [x1, y + h, z0], [x1, y + h, z1], [x0, y + h, z1]], [0, 1, 0], C.deckL);
    pale(-23.0, 0.9, -11.8, P[2]); pale(-22.7, 0.9, P[3], 11); pale(-22.8, P[0], P[2], P[3]); pale(P[1], 0.9, P[2], P[3]);
    const w = y - 0.12, water = col("#5fbfd6");
    quad("metal", [[P[0], w, P[2]], [P[1], w, P[2]], [P[1], w, P[3]], [P[0], w, P[3]]], [0, 1, 0], [tint(water, 1.1), tint(water, 0.95), water, tint(water, 1.12)]);
    for (const [a, b, o] of [[[P[0], P[2]], [P[1], P[2]], [0, 0, 1]], [[P[0], P[3]], [P[1], P[3]], [0, 0, -1]], [[P[0], P[2]], [P[0], P[3]], [1, 0, 0]], [[P[1], P[2]], [P[1], P[3]], [-1, 0, 0]]]) quad("matte", [[a[0], w, a[1]], [b[0], w, b[1]], [b[0], y + 0.04, b[1]], [a[0], y + 0.04, a[1]]], o, C.white);
    for (let i = 0; i < 3; i++) quad("matte", [[P[0] + 0.3, w + 0.02, P[3] - 0.35 - i * 0.42], [P[1] - 0.3, w + 0.02, P[3] - 0.35 - i * 0.42], [P[1] - 0.3, w + 0.02, P[3] - 0.23 - i * 0.42], [P[0] + 0.3, w + 0.02, P[3] - 0.23 - i * 0.42]], [0, 1, 0], col("#3f8fae"));
    box("matte", -21.2, -18.1, y, y + 0.35, 4.2, 7.9, C.deckL); quad("metal", [[-20.9, y + 0.37, 4.5], [-18.4, y + 0.37, 4.5], [-18.4, y + 0.37, 7.6], [-20.9, y + 0.37, 7.6]], [0, 1, 0], col("#4aa3c4"));
    // gravel along the edges
    const gr = (pts, h = 0.05) => flat("matte", pts, y + h, C.gravel);
    gr([[-23.4, -27.7], [9.0, -28.1], [9.0, -25.6], [3, -25.3], [-9.8, -27], [-9.8, -25.6], [-13.8, -25], [-22, -23.6], [-22, -13], [-23.1, -13]]); gr([[-22.8, 12], [-21.6, 12], [-21.6, 22.4], [-14.5, 24.8], [-6, 25.8], [4.5, 25.8], [4.5, 26.5], [-22.5, 26.5]]);
    // loungers in four rows by the pool
    const lounger = (x, z, g, c) => { box("matte", x - 0.32, x + 0.32, y + 0.05, y + 0.36, z - 0.95, z + 0.95, c); quad("matte", [[x - 0.3, y + 0.38, z + 0.35 * g], [x + 0.3, y + 0.38, z + 0.35 * g], [x + 0.3, y + 0.85, z + 0.95 * g], [x - 0.3, y + 0.85, z + 0.95 * g]], [0, 1, -g], tint(c, 1.1)); quad("matte", [[x - 0.3, y + 0.38, z + 0.36 * g], [x + 0.3, y + 0.38, z + 0.36 * g], [x + 0.3, y + 0.84, z + 0.97 * g], [x - 0.3, y + 0.84, z + 0.97 * g]], [0, -0.2, g], tint(c, 0.8)); };
    const grey = col("#8d9196"), dk = col("#54585c");
    for (let i = 0; i < 17; i++) { const x = -18.6 + i * 1.02; if (![5, 9, 13].includes(i)) lounger(x, -6.2, -1, grey); if (i > 3 && ![9, 13].includes(i)) lounger(x, 3.95, 1, grey); }
    for (let i = 0; i < 17; i++) if (![4, 8].includes(i)) lounger(-17.8 + i * 1.02, -11.2 + 0.012 * (i - 8) ** 2, -1, i % 5 === 1 ? dk : grey);
    // four cabanas south of the pool, and two pavilions with planted roofs
    for (const x of [-13, -10, -7, -4, -0.9]) box("metal", x - 0.08, x + 0.08, y, 25.6, 6.3, 9.3, C.white, "b");
    box("metal", -13.1, -0.8, 25.5, 25.66, 7.6, 9.4, C.white, ""); box("metal", -13.1, -0.8, 25.5, 25.66, 6.2, 6.35, C.white, ""); box("matte", -13, -0.9, y, 25.5, 9.25, 9.35, C.wood);
    for (let i = 0; i < 4; i++) box("matte", -12.5 + i * 3.05, -10.6 + i * 3.05, y, y + 0.5, 7.9, 9.0, C.white);
    for (const [x0, x1, z0, z1] of [[-9.5, -0.5, -26.4, -21.8], [-14.1, -6.4, 20.9, 24.9]]) { box("brick", x0 + 0.3, x1 - 0.3, y, 26.0, z0 + 0.3, z1 - 0.3, C.brickG, "tb"); box("metal", x0, x1, 25.95, 26.4, z0, z1, col("#7d858a"), ""); quad("matte", [[x0 + 0.35, 26.42, z0 + 0.35], [x1 - 0.35, 26.42, z0 + 0.35], [x1 - 0.35, 26.42, z1 - 0.35], [x0 + 0.35, 26.42, z1 - 0.35]], [0, 1, 0], C.sedum); }
    box("matte", -9.3, -0.7, y, y + 1.0, -21.4, -20.6, col("#4a4d50")); box("matte", -13.6, -7, y, y + 1.0, 19.4, 20.1, col("#4a4d50"));   // grills
    // curved planters: [z at the middle, bend, x from, x to, depth]
    for (const [zm, k, x0, x1, d] of [[-15.0, 0.011, -21.4, 1.8, 1.7], [11.2, -0.011, -21.6, 1.6, 1.7], [15.9, -0.008, -15.8, 2.2, 1.6]]) {
      const n = 16, z = (x) => zm + k * (x + 10) ** 2, a = [], b = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; a.push([x, z(x)]); b.push([x, z(x) + d]); }
      const gap = Math.abs(k) > 0.01; const parts = gap ? [[0, 5], [6, 16]] : [[0, 16]];
      for (const [i0, i1] of parts) { prism("matte", [...a.slice(i0, i1 + 1), ...b.slice(i0, i1 + 1).reverse()], y, y + 0.5, C.white, "leaf", mix(leafA, C.soil, 0.45)); for (let x = a[i0][0] + 0.7; x < a[i1][0] - 0.3; x += 1.05) shrub(x, z(x) + d / 2 + (r() - 0.5) * 0.5, y + 0.45, 0.36 + r() * 0.24); }
    }
    box("matte", 1.0, 2.5, y, y + 0.5, -12.6, 10.4, C.white, "bt"); quad("leaf", [[1.0, y + 0.5, -12.6], [2.5, y + 0.5, -12.6], [2.5, y + 0.5, 10.4], [1.0, y + 0.5, 10.4]], [0, 1, 0], mix(leafA, C.soil, 0.45)); for (let z = -12; z < 10; z += 1.05) shrub(1.75 + (r() - 0.5) * 0.4, z, y + 0.45, 0.36 + r() * 0.22);
    for (const [x, z] of [[-19, -13.3], [-11.3, -14.1], [-3.7, -13.6], [1.7, -9], [1.7, 6.5], [-19.3, 11.3], [-11.4, 12], [-3.4, 11.6], [-14.8, 16.5], [-7, 16.7], [0.8, 16]]) tree(x, z, y + 0.45, 2.9 + r() * 0.6, 0.95);
    // tables with umbrellas, fire tables with chairs, and the putting green
    for (const [x, z] of [[-9, -18.1], [-5.5, -18.1], [-3, -17.8], [0, -17.7], [2.6, -17.4]]) { cyl("matte", x, z, 0.5, y + 0.68, y + 0.74, C.white, 12); cyl("metal", x, z, 0.035, y, y + 2.4, C.dark, 6, false); cyl("matte", x, z, 1.15, y + 2.15, y + 2.65, col("#e9e2d2"), 16, false, 0.03); for (const a of [0.6, 2.2, 3.8, 5.3]) box("matte", x + 1.05 * Math.cos(a) - 0.2, x + 1.05 * Math.cos(a) + 0.2, y + 0.04, y + 0.45, z + 1.05 * Math.sin(a) - 0.2, z + 1.05 * Math.sin(a) + 0.2, dk); }
    for (const [x, z] of [[-17.6, -20.6], [-18.7, 21.8]]) { cyl("matte", x, z, 0.8, y, y + 0.45, C.deckL, 18); cyl("matte", x, z, 0.35, y + 0.45, y + 0.5, C.dark, 12); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; box("matte", x + 1.75 * Math.cos(a) - 0.33, x + 1.75 * Math.cos(a) + 0.33, y, y + 0.6, z + 1.75 * Math.sin(a) - 0.33, z + 1.75 * Math.sin(a) + 0.33, dk); } }
    flat("matte", [[-5.4, 21.3], [4.7, 19.9], [4.7, 23.9], [-5.4, 25.2]], y + 0.07, col("#6f9a4c")); flat("matte", Array.from({ length: 24 }, (_, i) => [-1 + 2.3 * Math.cos(i / 24 * TAU), 22.7 + 1.25 * Math.sin(i / 24 * TAU)]), y + 0.09, col("#527d3a"));
    for (const x of [3.2, 3.3]) for (const z of [-12.3, -10, -8, 3, 5, 8]) if (x < 3.25) cyl("matte", x + 0.3, z, 0.32, y, y + 0.45, C.white, 12);
    // pergolas north-east of the pool
    for (const [x, z] of [[4.2, -23], [3.2, -18.2]]) { for (const a of [-1.6, 1.6]) for (const b of [-1.5, 1.5]) box("metal", x + a - 0.06, x + a + 0.06, y, y + 2.5, z + b - 0.06, z + b + 0.06, col("#6b7075")); for (const a of [-1.6, 1.6]) box("metal", x + a - 0.07, x + a + 0.07, y + 2.4, y + 2.52, z - 1.6, z + 1.6, col("#6b7075"), ""); for (let i = 0; i < 7; i++) box("metal", x - 1.7, x + 1.7, y + 2.5, y + 2.6, z - 1.5 + i * 0.5 - 0.05, z - 1.5 + i * 0.5 + 0.05, col("#6b7075"), ""); cyl("matte", x, z, 0.55, y, y + 0.45, C.dark, 14); }
    // the row of small trees in the planter over Halsted
    for (let i = 0; i < 9; i++) { const u = 3 + i * 4.95, p = hal.at(u, 0, -1.95); tree(p[0], p[2], 22.6, 3.1 + r() * 0.8, 1.35); shrub(p[0] + 0.4, p[2] + 2.3, 22.6, 0.6 + r() * 0.2); }
  }

  /* ================= the tower's roof ================= */
  if (rooftop) {
    const y = TOP - 1.35, ry = (h) => y + h;
    flat("paver", oval(-0.35, 192), y, C.white); curve("matte", 0, 1, -0.4, y, TOP, C.white, null, true, 192);
    // the window-washing track, and its davits
    for (const d of [-1.45, -2.25]) { curveFlat("metal", 0, 1, d - 0.07, d + 0.07, ry(0.14), C.coping, true, 160); curve("metal", 0, 1, d + 0.07, y, ry(0.14), C.coping, null, false, 160); }
    for (let i = 0; i < 40; i++) { const p = onEllipse(angleAt((i + 0.5) / 40), -0.95); box("metal", p[0] - 0.09, p[0] + 0.09, y, ry(0.5), p[1] - 0.09, p[1] + 0.09, C.dark); }
    // planted roof inside it, in the plots the aerial shows
    const lens = (z) => [Math.max(west(z, -3.6), 13.6), Math.min(east(z, -3.6), 27.6)];
    for (const [z0, z1, x0, x1] of [[-27, -20.4, 0, 99], [-20.4, -11.4, 0, 19.4], [-20.4, -12.2, 21.6, 99], [-10.4, -6.4, 0, 14.9], [-6.2, 1.0, 0, 15.8], [-8.4, 0.6, 25, 99], [2.4, 9.4, 0, 21.6], [9.8, 22.6, 0, 18], [15.6, 22.6, 18, 21.2], [11.9, 20.2, 21.6, 99]]) {
      const n = 10, a = [], b = []; for (let i = 0; i <= n; i++) { const z = z0 + (z1 - z0) * i / n, [p, q] = lens(z), u = Math.max(p, x0), v = Math.min(q, x1); if (v - u > 0.4) { a.push([u, z]); b.push([v, z]); } }
      if (a.length > 2) prism("matte", [...a, ...b.reverse()], y, ry(0.12), C.deckP, "matte", mix(C.sedum, C.sedumB, r() * 0.3));
    }
    // penthouse (elevators and stairs), the cooling tower and its two fans, small units
    const ph = 155.6, L = [[21.0, -14.1], [24.7, -14.1], [24.7, 1.3], [16.4, 1.3], [16.4, -5.6], [21.0, -5.6]];
    prism("matte", L, y, ph, col("#a9a8a2"), "matte", C.white); prism("metal", L.map(([x, z]) => [x + (x > 20.7 && x < 22 ? -0.08 : x > 22 ? 0.08 : -0.08), z + (z > 0 ? 0.08 : -0.08)]), ph - 0.35, ph + 0.02, C.coping, null);
    box("louvre", 22.3, 28.4, y, ry(2.55), 1.7, 11.2, col("#9aa0a4"), "tb"); box("matte", 22.4, 28.3, ry(2.2), ry(2.25), 1.8, 11.1, C.dark, "bnsew"); for (const [a, b, c, d] of [[22.3, 28.4, 1.6, 1.8], [22.3, 28.4, 11.1, 11.3], [22.2, 22.4, 1.6, 11.3], [28.3, 28.5, 1.6, 11.3]]) box("metal", a, b, ry(2.56), ry(a < 22.25 || a > 28 ? 2.68 : 2.67), c, d, C.white, "");
    for (const z of [4.4, 8.3]) { cyl("metal", 25.4, z, 1.75, ry(2.25), ry(2.75), C.white, 28, false); cyl("matte", 25.4, z, 1.72, ry(2.25), ry(2.6), C.dark, 28); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU, q = (rr, t) => [25.4 + rr * Math.cos(a + t), ry(2.66), z + rr * Math.sin(a + t)]; quad("metal", [q(0.2, -0.5), q(1.6, -0.14), q(1.6, 0.14), q(0.2, 0.5)], [0, 1, 0], col("#c9ccce")); } }
    for (const [x0, x1, z0, z1, h] of [[18, 20.6, -20, -16.6, 1.3], [13.3, 16.1, 2.2, 4.2, 1.1], [21.4, 23.0, 20, 22.6, 1.2], [18.1, 19.8, -9.9, -7, 1.2]]) box("metal", x0, x1, y, ry(h), z0, z1, C.white);
    for (const [x, z] of [[18.9, 11.6], [18.9, 13.8], [16.0, -13], [15.7, -5.9]]) cyl("metal", x, z, 0.75, y, ry(0.95), C.white, 18);
  }

  /* ================= walks, the drive and planting ================= */
  if (landscape) {
    const w = 0.1, cz = -35.6, cx = -30.3, arc = Array.from({ length: 7 }, (_, i) => { const a = Math.PI + i / 6 * Math.PI / 2; return [cx + 3.4 + 3.4 * Math.cos(a), cz + 3.4 + 3.4 * Math.sin(a)]; });
    // Madison's and Halsted's walks, in one piece, with the walk under the arcade; the drive's apron is let into each
    const top = [...arc, [PASS[0] - 0.6, cz], [PASS[0] - 0.6, -28], [-20.8, -27.6], [-20.8, 27], [-22.6, 27], [-22.6, 43], [cx + 0.6, 43]];
    prism("matte", top, 0, w, C.walk); prism("matte", [[PASS[1] + 0.6, cz], [22.3, cz], [22.3, -32.0], [32.7, -32.0], [30.5, -31.9], [28.6, -24], [18, -26], [PASS[1] + 0.6, -27.5]], 0, w, C.walk);
    flat("paver", [[PASS[0] - 0.6, cz], [PASS[1] + 0.6, cz], [PASS[1] + 0.6, -28.4], [PASS[0] - 0.6, -28.4]], 0.06, C.drive);
    // expansion joints
    for (let x = -26; x < 22; x += 3) if (x < PASS[0] - 0.7 || x > PASS[1] + 0.7) quad("matte", [[x, w + 0.012, cz + 0.2], [x + 0.05, w + 0.012, cz + 0.2], [x + 0.05, w + 0.012, -31.6], [x, w + 0.012, -31.6]], [0, 1, 0], tint(C.walk, 0.8));
    for (let z = -28; z < 42; z += 3) quad("matte", [[cx + 0.75, w + 0.012, z], [-27.9, w + 0.012, z], [-27.9, w + 0.012, z + 0.05], [cx + 0.75, w + 0.012, z + 0.05]], [0, 1, 0], tint(C.walk, 0.8));
    // the paved drive between the tower and the hotel, with its curved pale bands
    const D = [[-22.6, 26.7], [33.1, 26.7], [33.1, 42.6], [-22.6, 43]]; flat("paver", D, 0.04, C.drive);
    const line = (pts, wd = 0.5) => { for (let i = 0; i < pts.length - 1; i++) { const m = (k) => { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l * wd / 2, (b[0] - a[0]) / l * wd / 2]; }, p = pts[i], q = pts[i + 1], n = m(i), o = m(i + 1); quad("matte", [[p[0] + n[0], 0.065, p[1] + n[1]], [q[0] + o[0], 0.065, q[1] + o[1]], [q[0] - o[0], 0.065, q[1] - o[1]], [p[0] - n[0], 0.065, p[1] - n[1]]], [0, 1, 0], C.band); } };
    const bez = (a, b, c, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; });
    line(bez([-19.3, 27.4], [-17.5, 34], [-13.6, 42.6])); line(bez([-12.4, 27.4], [-11, 34], [-5.8, 42.4])); line(bez([-5.3, 27.4], [-2.8, 35.5], [4.6, 42.6]));
    line(bez([2.0, 27.4], [3.2, 31.5], [7.2, 35.4])); line([...bez([8.9, 27.2], [12.5, 34.4], [21, 34.5]), ...bez([21, 34.5], [29.5, 34], [33, 26.9]).slice(1)]); line(bez([20.8, 41], [27, 41], [32.0, 37.2])); line([[-22, 33.5], [-3, 33.6], [24, 33.4]], 0.2);
    // the long planter with its street tree on Madison, fenced
    box("matte", -21.4, -11.2, 0, 0.5, -34.9, -33.5, C.conc, "bt"); quad("leaf", [[-21.4, 0.46, -34.9], [-11.2, 0.46, -34.9], [-11.2, 0.46, -33.5], [-21.4, 0.46, -33.5]], [0, 1, 0], mix(leafA, C.soil, 0.5));
    for (const z of [-34.85, -33.55]) { box("metal", -21.3, -11.3, 0.95, 1.0, z - 0.02, z + 0.02, C.black, ""); for (let x = -21.2; x < -11; x += 0.65) box("metal", x - 0.02, x + 0.02, 0.5, 0.95, z - 0.02, z + 0.02, C.black); }
    for (let x = -20.8; x < -11.6; x += 0.85) shrub(x, -34.2 + (r() - 0.5) * 0.4, 0.42, 0.42 + r() * 0.15); tree(-18.6, -34.2, 0.4, 6.2, 1.7); tree(-13.4, -34.2, 0.4, 5.6, 1.6);
    // the entrance's blue pots
    for (const x of [7.9, 13.4]) { cyl("matte", x, -29.6, 0.42, w, 0.95, col("#35547f"), 16, true, 0.52); shrub(x, -29.6, 0.95, 0.62); }
    // planting between the tower and the lot line on the expressway side
    const bed = []; for (let z = -31.8; z <= -20; z += 1.2) bed.push([Math.min(32.6, Math.max(east(z), 20.4) + 0.75), z]); const lot = [[32.95, -20], [32.75, -31.8]];
    bed.splice(0, bed.findIndex((p) => p[1] > -30.5)); prism("matte", [...bed, ...lot], 0, 0.14, C.soil); for (let i = 0; i < 16; i++) { const z = -29.6 + i * 0.58, x0 = east(z) + 1.3; if (32.3 - x0 > 0) shrub(x0 + r() * (32.3 - x0), z, 0.1, 0.5 + r() * 0.35); }
    // the raised island at the drive's east end
    { const n = 20, p = Array.from({ length: n }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a); return [32.35 + 0.7 * c, 34 + (s > 0 ? 3.3 : -3.3) + 0.7 * s]; }); prism("matte", p, 0, 0.4, C.conc, "leaf", leafA); for (let z = 30.8; z < 37.6; z += 0.8) shrub(32.35, z, 0.36, 0.45); }
  }
  // A small tree: tapered trunk and a crown of overlapping leafy lobes
  function tree(x, z, y, tall, wide) {
    cyl("leaf", x, z, 0.05 + tall * 0.014, y, y + tall * 0.6, col("#5d5146"), 6, false, 0.05); const base = mix(leafA, leafB, r());
    for (let i = 0; i < 6; i++) { const a = i * 2.4 + r(), d = i === 0 ? 0 : wide * (0.42 + r() * 0.2), rad = wide * (i === 0 ? 0.68 : 0.52); lobe(x + d * Math.cos(a), y + tall * (i === 0 ? 0.8 : 0.52 + 0.05 * i), z + d * Math.sin(a), rad, r() * 9, tint(base, 0.86 + r() * 0.28), 10, 6); }
  }
  function shrub(x, z, y, rad) { lobe(x, y + rad * 0.45, z, rad, r() * 9, tint(mix(leafA, leafB, r()), 0.85 + r() * 0.3), 8, 4); }
  function lobe(x, y, z, rad, seed, c, nA, nB) {
    const pt = (i, j) => { const a = i / nA * TAU, b = -Math.PI / 2 + j / nB * Math.PI, w = rad * (1 + 0.14 * Math.sin((i % nA) * 1.9 + seed + j * 1.7)); return [x + w * Math.cos(b) * Math.cos(a), y + w * 0.85 * Math.sin(b), z + w * Math.cos(b) * Math.sin(a)]; };
    const nrm = (p) => { const d = [p[0] - x, (p[1] - y) / 0.72, p[2] - z], l = Math.hypot(...d) || 1; return d.map((v) => v / l); }, sh = (p) => tint(c, 0.8 + 0.3 * (p[1] - y + rad) / (2 * rad));
    for (let i = 0; i < nA; i++) for (let j = 0; j < nB; j++) { let q = [pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)]; if (j === 0) q = [q[2], q[3], q[0], q[1]]; const a = (i + 0.5) / nA * TAU, b = -Math.PI / 2 + (j + 0.5) / nB * Math.PI; quad("leaf", q, [Math.cos(b) * Math.cos(a), Math.sin(b), Math.cos(b) * Math.sin(a)], q.map(sh), null, q.map(nrm)); }
  }

  /* ---- one mesh per material ---- */
  let triangles = 2, materials = 1;   // the house number
  for (const [k, b] of Object.entries(BUF)) {
    if (!b.i.length) continue;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3)); if (MAT[k].map) g.setAttribute("uv", new THREE.Float32BufferAttribute(b.t, 2));
    g.setIndex(b.i);
    const m = new THREE.Mesh(g, MAT[k]); m.name = k; m.castShadow = k !== "clear"; m.receiveShadow = true; inner.add(m);
    triangles += b.i.length / 3; materials++;
  }
  const group = new THREE.Group(); group.name = "727-w-madison";
  const [ox, oz] = shift(origin); group.position.set(ox, 0, oz); group.add(inner);
  group.userData.counts = { triangles, materials };
  return group;
}

const ring = (pts, origin) => { const [ox, oz] = shift(origin); return pts.map(([x, z]) => [x + ox, z + oz]); };
// The building, its walks and the drive, one ring of [x, z] local metres round origin: clears the city layer's buildings and trees
export function wMadison727Site(origin = W_MADISON_727_CENTRE) {
  return ring([[-30.4, -35.7], [22.3, -35.7], [22.3, -32], [33, -32], [33.1, 42.6], [-30, 43]], origin);
}
// The building as one flat closed ring [x, z, x, z, ...] of local metres round origin, so the map can hide its own copy
export function wMadison727BuildingFootprints(origin = W_MADISON_727_CENTRE) {
  const half = Array.from({ length: 25 }, (_, i) => onEllipse(Math.PI * (0.62 - i / 24 * 1.24)).slice(0, 2));
  const pts = [HS, HN, HNi, NW, [half[0][0], -28.8], ...half, [half[24][0], 27], SW, HSi];
  return [ring([...pts, pts[0]], origin).flat()];
}
