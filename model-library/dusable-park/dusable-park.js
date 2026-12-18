/*
 * DuSable Park (401 N. DuSable Lake Shore Drive; Chicago Park District, significant project 127): the 3.5-acre
 * peninsula east of Lake Shore Drive at the mouth of the Chicago River, drawn as designed and finished (Ross Barney
 * Architects with Brook Architecture; broke ground 2026-10-27, opening summer 2028; $15 M, $10 M from Related Midwest).
 * Made for Chicago Cityscape's Real-Time Development Map in the lighter "proposed" look; standalone, not in the film.
 *
 * Coordinates: local metres, x east, y up, z south, about DUSABLE_PARK_CENTRE (or any origin [lon, lat]).
 * y = 0 is grade; the map has no terrain, so nothing goes below 0 and the landforms stay low.
 *
 * MEASURED
 *   - The park outline: OSM way 30503627 (landuse=construction, name=DuSable Park), lightly simplified along the
 *     Lake Shore Drive bridge piers. About 113 m east-west by 160 m north-south, 1.4 ha (= 3.5 acres).
 *   - Lake Shore Drive's bridge (OSM 59427920 / man_made=bridge 751520462) lies west of x = -57 m; the Navy Pier
 *     Flyover (OSM 756335277) runs north along the park's west strip at x -45.9 (4.9 m wide, OSM outline 927021733),
 *     then its branch (OSM 267163766) turns east over Ogden Slip. The park stays east of the drive, clear of 400 Lake Shore.
 *   - The flyover's deck top beside the park: 183.9 m NAVD88, 4.5 m above grade (2022 Cook County LiDAR DSM, cross-
 *     sections at z -30, -45, -58; the Lake Shore Drive bridge model's FLY run gives 4.56). Ogden Slip north of the
 *     park reads water (175.7 m) to z about -97, so the old bridge (due north to z -78) ended over open water.
 * FROM PERMITS (451 N Lake Shore Dr): 101077431 hills, seating, signage, lighting, a 20 ft (6.1 m) open steel
 *   pavilion/trellis; 101082662 a pedestrian bridge to the existing flyover trail.
 * FROM RENDERINGS (Urbanize Chicago 2025-04, credited Ross Barney Architects and Brook Architecture), placed by eye:
 *   - The plan: a paved entry plaza at the west/south-west (from under the drive), a promenade looping the site, a
 *     raised oval lawn in the middle, a big planted hill in the north-east with stone steps up to an arched white
 *     bridge onto the flyover, a lawn hill to the south-east, a prairie/wetland with a ring of stone stumps to the
 *     south, conifers and the corten "word" portal frames between them, a mural wall under the flyover/drive, a
 *     boardwalk along the river and lake edges with a white seawall cap and a rock strip (the corten DUSABLE pylon
 *     from rendering 4 is left out: unlettered, it read as a stray post).
 *   - Two pavilions = two groups of three gabled corten lattice portals either side of a path (renderings 1, 4, 5).
 * ASSUMED
 *   - Every position and size inside the outline (from the axonometric, about +-5 m); hill heights 1.4-3.4 m; portal
 *     6.1 m to the ridge (the permit's 20 ft), 4.2 m wide; boardwalk 4 m wide; seawall cap 0.7 m wide, 0.45 m high.
 *   - The bridge (v3, 2026-12-17): leaves the top of the hill's steps (13, -29) at the hill's height and runs W 13 deg N,
 *     57.9 m, to the flyover's east edge (-43.45, -42); 3.6 m deck, posts every 4 m, top and mid rails; the white arch
 *     springs from a 1.6 m footing 1 m short of the flyover and from the hill's west flank (where it is 1.2 m high).
 *     The route is read from renderings 3 and 7, not from the permit drawings (not published). With flyoverLanding
 *     (default true) it lands on an 18 m piece of the flyover (deck, one column, railings) because the map's Lake Shore
 *     Drive bridge copy has no flyover; pass false once the map's copy is v2, which draws the flyover there.
 *   - The statue of Jean Baptiste Point DuSable (no design published): a 2.7 m bronze figure on a 1.2 m granite
 *     plinth in the entry plaza.
 *   - Grade = 179.4 m NAVD88 as on the 400 Lake Shore site next door (not measured on the peninsula).
 *   - Trees (2026-12-03 v2): 31 deciduous shade trees 8-14 m (tapered trunk into the crown, three limbs, four lumpy
 *     lobes) and 4 layered conifers 9-12 m between the pavilions; species, sizes and tones assumed, from a seed.
 *     Positions are the named TREE_GROUPS, placed from the axonometric to about +-5 m; each base y = groundAt(),
 *     the top of the prism or mound mesh under it (checked in Node: 35/35 within 5 cm by a downward ray).
 * Sources: model-library/dusable-park/dusable-park.md. Counts: 19,224 triangles (instances counted), 23 materials, 28 meshes.
 */

export const DUSABLE_PARK_CENTRE = [-87.6132, 41.88954];
const REF = [-87.6131, 41.8897]; // the outline below is in metres about this point
const kOf = (lat) => 111320 * Math.cos((lat * Math.PI) / 180);
const shift = (origin) => [(REF[0] - origin[0]) * kOf(origin[1]), (origin[1] - REF[1]) * 111070];

// OSM way 30503627, REF-local [x, z], counter-clockwise on the map (NE corner first)
const OUTLINE = [
  [41.7, -53.0], [34.5, -59.0], [32.0, -60.0], [-42.6, -58.5], [-50.4, -58.3], [-50.0, -22.6], [-49.5, 10.6],
  [-59.0, 11.0], [-59.6, 17.0], [-66.1, 66.9], [-67.0, 79.9], [-63.4, 79.8], [-59.0, 94.0], [-57.9, 103.0],
  [-42.8, 87.6], [46.5, 67.7],
];
// water's edge for the boardwalk: river (south) then lake (east)
const SHORE = [[-57.9, 103.0], [-42.8, 87.6], [46.5, 67.7], [41.7, -53.0], [34.5, -59.0]];
/*
 * The pedestrian bridge (permit 101082662): from the top of the north-east hill's steps (BRIDGE_S) to the Navy Pier
 * Flyover's east edge beside the drive (BRIDGE_E). The flyover there (OSM 756335277) is centred on x -45.9 and 4.9 m
 * wide (OSM outline 927021733; the Lake Shore Drive bridge model's FLY run), so its east edge is x -43.45; its deck
 * top is 4.55 m above grade (2022 LiDAR DSM 183.9 m NAVD88 at z -30 to -58, 4.5 m over 179.4).
 */
const BRIDGE_S = [13, -29], BRIDGE_E = [-43.45, -42], FLY_X = [-48.35, -43.45], FLY_Y = 4.55;

const toLL = (x, z) => [REF[0] + x / kOf(REF[1]), REF[1] - z / 111070];
const r5 = (v) => Math.round(v * 1e6) / 1e6;
export const DUSABLE_PARK_BBOX = (() => {
  const xs = OUTLINE.map((p) => p[0]), zs = OUTLINE.map((p) => p[1]); // the bridge and its landing lie inside these
  const [w, n] = toLL(Math.min(...xs), Math.min(...zs)), [e, s] = toLL(Math.max(...xs), Math.max(...zs));
  return [r5(w), r5(s), r5(e), r5(n)];
})();

// the park outline as one closed ring [x, z, ...] round origin (clears the basemap's construction-site fill)
export function dusableParkSite(origin = DUSABLE_PARK_CENTRE) {
  const [ox, oz] = shift(origin);
  const out = [];
  for (const [x, z] of OUTLINE.concat([OUTLINE[0]])) out.push(+(x + ox).toFixed(2), +(z + oz).toFixed(2));
  return out;
}

// The basemap's buildings on the park site, as closed rings [x, z, ...] round origin, so Chicago Cityscape's
// development map can hide them ("replaces"): OSM way 1361811960, a plain building=yes outline (about 16 x 22 m) by the
// river edge east of the entry plaza, which the basemap extruded through the park's trees
const OSM_BUILDINGS = [
  [[-87.6134118, 41.8892154], [-87.6133544, 41.8890194], [-87.6131421, 41.8890539], [-87.6131995, 41.8892499], [-87.6134118, 41.8892154]],
];
export function dusableParkBuildingFootprints(origin = DUSABLE_PARK_CENTRE) {
  const k = kOf(origin[1]);
  return OSM_BUILDINGS.map((ring) => ring.flatMap(([lon, lat]) => [+((lon - origin[0]) * k).toFixed(2), +((origin[1] - lat) * 111070).toFixed(2)]));
}

// deterministic random
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

export function buildDusablePark({ THREE, origin = DUSABLE_PARK_CENTRE, previewWater = false, flyoverLanding = true } = {}) {
  const [ox, oz] = shift(origin);
  const group = new THREE.Group();
  group.name = "dusable-park";
  const rand = rng(127);

  // ---------- materials (matte: roughness >= 0.5, metalness <= 0.2) ----------
  const M = (name, color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...o }); m.name = name; return m; };
  const tex = (size, draw) => {
    const c = document.createElement("canvas"); c.width = c.height = size; draw(c.getContext("2d"), size);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
  };
  // corten lattice of word-like blocks (renderings 1 and 5): alpha-tested
  const lattice = tex(512, (g, n) => {
    const r = rng(9); g.fillStyle = "#000"; g.fillRect(0, 0, n, n); g.fillStyle = "#fff";
    g.fillRect(0, 0, n, 22); g.fillRect(0, n - 22, n, 22); g.fillRect(0, 0, 22, n); g.fillRect(n - 22, 0, 22, n);
    for (let y = 22; y < n - 22; y += 34) for (let x = 22; x < n - 22;) {
      const w = 14 + r() * 50; g.fillRect(x, y, Math.min(w, n - 22 - x), 8); g.fillRect(x, y + 8, 7, 18); g.fillRect(x + w * 0.5, y + 8, 6, 18);
      x += w + 6;
    }
  });
  const mural = tex(1024, (g, n) => {
    const r = rng(31), cols = ["#e5533d", "#f3b33d", "#3f8fd2", "#5bbf72", "#9b59b6", "#f07ab0", "#2bb3a8", "#ffd84d"];
    g.fillStyle = "#e9e2cf"; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 260; i++) { g.fillStyle = cols[i % cols.length]; g.beginPath(); g.ellipse(r() * n, r() * n, 15 + r() * 70, 10 + r() * 45, r() * 3, 0, 7); g.fill(); }
    g.strokeStyle = "#333"; g.lineWidth = 3; for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(r() * n, r() * n, 10 + r() * 40, 0, 4); g.stroke(); }
  });
  mural.repeat.set(1, 1);
  const pavers = tex(256, (g, n) => {
    g.fillStyle = "#d9d6cf"; g.fillRect(0, 0, n, n); const r = rng(5);
    for (let y = 0; y < n; y += 16) for (let x = (y / 16) % 2 ? -16 : 0; x < n; x += 32) { const v = 205 + r() * 25 | 0; g.fillStyle = `rgb(${v},${v - 2},${v - 8})`; g.fillRect(x + 1, y + 1, 30, 14); }
  });
  pavers.repeat.set(1 / 8, 1 / 8);
  const mat = {
    paving: M("paving", 0xffffff, { map: pavers }),
    plaza: M("plaza-granite", 0xb9b6b0),
    lawn: M("lawn", 0x8cc152),
    hillLawn: M("lawn-hill", 0x7cb342),
    prairie: M("prairie", 0xa7b45a),
    planting: M("planting-bed", 0x5d8a3a),
    trail: M("trail-red", 0xc98265),
    deck: M("boardwalk-timber", 0xb59a7a),
    cap: M("seawall-cap", 0xe8e5de),
    rock: M("rock-strip", 0x6f6c68),
    stone: M("limestone", 0xd8cfbd),
    corten: M("corten-lattice", 0x9a4a22, { alphaMap: lattice, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8, metalness: 0.1 }),
    cortenSolid: M("corten", 0x7a3a1c, { roughness: 0.8, metalness: 0.1 }),
    bronze: M("bronze", 0x6b4a2e, { roughness: 0.6, metalness: 0.2 }),
    granite: M("granite", 0x4d4b4a, { roughness: 0.6 }),
    wall: M("mural-wall", 0xffffff, { map: mural }),
    bridge: M("bridge-white", 0xf0efea, { roughness: 0.6 }),
    rail: M("rail-steel", 0x9aa0a4, { roughness: 0.55, metalness: 0.2 }),
    trunk: M("trunk", 0x5a4632),
    leaf: M("leaf", 0x7fb04a),
    leaf2: M("leaf-dark", 0x5f9440),
    conifer: M("conifer", 0x2f5a35),
    shrub: M("shrub", 0x4f8a34),
  };

  // ---------- geometry helpers: collect triangles per material, merge at the end ----------
  const buckets = new Map();
  const add = (m, geo, fn) => {
    const g = geo.index ? geo.toNonIndexed() : geo; if (fn) fn(g);
    if (!buckets.has(m)) buckets.set(m, []); buckets.get(m).push(g);
  };
  const P = (x, z) => [x + ox, z + oz];
  // every ground surface as it's drawn, so groundAt() can stand the trees on it: flat prisms [ring, top y], and mounds
  const surfaces = [], hills = [];
  // a flat-topped prism from a ring of REF-local [x, z], y0..y1 (UVs in metres for tiling)
  const prism = (m, ring, y0, y1) => {
    surfaces.push([ring, y1]);
    const shape = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x + ox, -(z + oz))));
    const g = new THREE.ExtrudeGeometry(shape, { depth: y1 - y0, bevelEnabled: false });
    g.rotateX(-Math.PI / 2); g.translate(0, y0, 0);
    add(m, g);
  };
  const box = (m, w, h, d, x, y, z, ry = 0) => { // x,z REF-local; y = base
    const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); g.rotateY(ry); g.translate(x + ox, y, z + oz); add(m, g);
  };
  const ellipse = (cx, cz, rx, rz, rot = 0, n = 40) => {
    const out = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, x = Math.cos(a) * rx, z = Math.sin(a) * rz;
      out.push([cx + x * Math.cos(rot) - z * Math.sin(rot), cz + x * Math.sin(rot) + z * Math.cos(rot)]); }
    return out;
  };
  // a low mound: smooth cosine profile on an elliptical grid, edge at y0
  const mound = (m, cx, cz, rx, rz, h, rot = 0, y0 = 0.12) => {
    const R = 10, S = 48, pos = [];
    const pt = (i, j) => { const r = i / R, a = (j / S) * Math.PI * 2, x = Math.cos(a) * rx * r, z = Math.sin(a) * rz * r;
      const y = y0 + h * 0.5 * (1 + Math.cos(Math.PI * r));
      return [cx + ox + x * Math.cos(rot) - z * Math.sin(rot), y, cz + oz + x * Math.sin(rot) + z * Math.cos(rot)]; };
    for (let i = 0; i < R; i++) for (let j = 0; j < S; j++) {
      const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
      if (i === 0) pos.push(...a, ...c, ...b); else pos.push(...a, ...d, ...b, ...b, ...d, ...c);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    add(m, g);
    /*
     * The height as the mesh draws it (straight between its R rings, so it matches the triangles, not the smooth
     * cosine between them), or null off the mound. The trees stand on this.
     */
    hills.push((x, z) => {
      const dx = x - cx, dz = z - cz, u = (dx * Math.cos(rot) + dz * Math.sin(rot)) / rx, v = (-dx * Math.sin(rot) + dz * Math.cos(rot)) / rz;
      const t = Math.hypot(u, v) * R; if (t >= R) return null;
      const yr = (k) => y0 + h * 0.5 * (1 + Math.cos((Math.PI * k) / R)), i = Math.floor(t);
      return yr(i) + (yr(i + 1) - yr(i)) * (t - i);
    });
    return (x, z) => { const dx = x - cx, dz = z - cz, u = (dx * Math.cos(rot) + dz * Math.sin(rot)) / rx, v = (-dx * Math.sin(rot) + dz * Math.cos(rot)) / rz;
      const r = Math.hypot(u, v); return r >= 1 ? y0 : y0 + h * 0.5 * (1 + Math.cos(Math.PI * r)); };
  };
  // a band along a polyline, inward offsets a..b (metres; inward = to the left of the SHORE walk, i.e. into the park)
  const band = (m, line, a, b, y0, y1) => {
    const off = (d) => line.map((p, i) => {
      const n1 = i > 0 ? norm(line[i - 1], p) : norm(p, line[i + 1]);
      const n2 = i < line.length - 1 ? norm(p, line[i + 1]) : n1;
      const nx = n1[0] + n2[0], nz = n1[1] + n2[1], l = Math.hypot(nx, nz), dot = (nx / l) * n1[0] + (nz / l) * n1[1];
      return [p[0] + (nx / l) * d / dot, p[1] + (nz / l) * d / dot];
    });
    const A = off(a), B = off(b);
    for (let i = 0; i < line.length - 1; i++) prism(m, [A[i], A[i + 1], B[i + 1], B[i]], y0, y1);
    return { A, B };
  };
  // inward (left-hand, x east / z south) unit normal of segment p->q
  function norm(p, q) { const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1; return [dz / l, -dx / l]; }

  // ---------- ground: paved promenade over the whole peninsula, then lawns, beds and hills ----------
  prism(mat.paving, OUTLINE, 0, 0.1);
  // the boardwalk at the water's edge (rendering 6): white cap, rock strip, timber deck
  band(mat.cap, SHORE, 0, 0.7, 0, 0.45);
  band(mat.rock, SHORE, 0.7, 1.4, 0, 0.16);
  const bw = band(mat.deck, SHORE, 1.4, 5.4, 0, 0.2);
  // inner edge of the boardwalk: a timber rail with posts (rendering 1), broken at the entry plaza
  const railPts = [];
  for (let i = 1; i < bw.B.length - 1; i++) {
    const p = bw.B[i], q = bw.B[i + 1], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    for (let s = 0; s < L; s += 3) railPts.push([p[0] + ((q[0] - p[0]) * s) / L, p[1] + ((q[1] - p[1]) * s) / L, Math.atan2(-(q[1] - p[1]), q[0] - p[0])]);
  }
  const railed = railPts.filter(([x, z]) => x > -20 && z > -40); // the prairie and lake reach, not the plaza
  for (const [x, z, ry] of railed) box(mat.deck, 0.12, 0.95, 0.12, x, 0.2, z, ry);
  for (let i = 0; i < railed.length - 1; i++) {
    const [x1, z1] = railed[i], [x2, z2] = railed[i + 1], L = Math.hypot(x2 - x1, z2 - z1);
    if (L < 3.5) box(mat.deck, L, 0.1, 0.22, (x1 + x2) / 2, 1.1, (z1 + z2) / 2, Math.atan2(-(z2 - z1), x2 - x1));
  }

  // planting along the drive and under the flyover (bed), the red trail along the north edge
  prism(mat.planting, [[-49, -56], [30, -57.5], [36, -53], [36, -47], [-46, -47]], 0.1, 0.16);
  prism(mat.trail, [[-46, -47], [36, -47], [36, -43], [-46, -43]], 0.1, 0.13);
  prism(mat.planting, [[-48, -40], [-40, -40], [-40, 8], [-48, 8]], 0.1, 0.16);
  // entry plaza (granite) at the south-west, from under the drive
  prism(mat.plaza, [[-64, 74], [-58, 20], [-40, 22], [-26, 52], [-22, 76], [-40, 86], [-57, 98]], 0.1, 0.13);

  // the trio of hills: the oval lawn (middle), the big planted hill (north-east), the lawn hill (south-east)
  const hOval = mound(mat.lawn, -14, 4, 19, 13, 1.6, -0.25);
  const hNE = mound(mat.hillLawn, 14, -26, 22, 15, 3.4, 0.35);
  mound(mat.hillLawn, 18, 32, 20, 13, 1.4, -0.3);
  // prairie and wetland to the south with a ring of stone stumps (rendering 1)
  prism(mat.prairie, ellipse(6, 58, 24, 8, -0.22), 0.1, 0.22);
  const ring = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; ring.push([18 + Math.cos(a) * 6, 55 + Math.sin(a) * 4.5]); }
  { const g = new THREE.CylinderGeometry(0.42, 0.42, 0.45, 12); const im = new THREE.InstancedMesh(g, mat.stone, ring.length); im.name = "stone-stumps";
    const o = new THREE.Object3D(); ring.forEach(([x, z], i) => { o.position.set(x + ox, 0.35, z + oz); o.scale.set(1 + rand() * 0.4, 1 + rand() * 0.6, 1 + rand() * 0.4); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); group.add(im); }
  // stone steps up the north-east hill to the bridge (rendering 7)
  for (let i = 0; i < 11; i++) {
    const t = i / 10, x = 10 + t * 4, z = -10 - t * 16, y = hNE(x, z);
    box(mat.stone, 6 - t * 1.5, Math.max(0.3, y + 0.05), 1.8, x, 0, z, 0.35);
  }

  // ---------- the pedestrian bridge to the Navy Pier Flyover (permit 101082662; renderings 3 and 7) ----------
  /*
   * From the top of the stone steps on the north-east hill, west-north-west across the north promenade to the
   * flyover's east edge where it runs along the drive (rendering 7: the bridge leaves the stair top and crosses to the
   * flyover beside the drive and the mural wall; rendering 3 puts the joint near the flyover's turn east). Laid out in
   * the bridge's own frame (u along it from the hilltop, v across), then turned into place. The deck top rises
   * evenly from the hill to the flyover's 4.55 m (LiDAR); the white arch springs from a footing at the flyover's foot
   * and from the hill's west flank, and rises to meet the deck's underside, as in rendering 7.
   */
  {
    const [sx, sz] = BRIDGE_S, [ex, ez] = BRIDGE_E, y0 = hNE(sx, sz), y1 = FLY_Y, w = 3.6, n = 14;
    const L = Math.hypot(ex - sx, ez - sz), th = Math.atan2(-(ez - sz), ex - sx);
    const deckY = (u) => y0 + ((y1 - y0) * u) / L;
    // one box from (u0, ya) to (u1, yb) at v across, h tall and d wide, in the bridge frame, then placed
    const seg = (m, u0, ya, u1, yb, v, h, d) => {
      const len = Math.hypot(u1 - u0, yb - ya), g = new THREE.BoxGeometry(len, h, d);
      g.rotateZ(Math.atan2(yb - ya, u1 - u0)); g.translate((u0 + u1) / 2, (ya + yb) / 2, v);
      g.rotateY(th); g.translate(sx + ox, 0, sz + oz); add(m, g);
    };
    for (let i = 0; i < n; i++) {
      const ua = (L * i) / n, ub = (L * (i + 1)) / n, ya = deckY(ua), yb = deckY(ub);
      seg(mat.bridge, ua, ya - 0.225, ub, yb - 0.225, 0, 0.45, w); // deck slab, top at deckY
      for (const s of [-1, 1]) { // rails: a post every 4 m, a top rail and a mid rail each side
        const v = s * (w / 2 - 0.1);
        seg(mat.rail, ua, ya + 0.55, ua + 0.08, ya + 0.55, v, 1.1, 0.08);
        seg(mat.rail, ua, ya + 1.1, ub, yb + 1.1, v, 0.08, 0.08);
        seg(mat.rail, ua, ya + 0.55, ub, yb + 0.55, v, 0.05, 0.05);
      }
    }
    // the white arch: its east foot where the hill's west flank is about 1.2 m high, its west foot on a footing 1 m
    // short of the flyover's edge; sin^0.6 lifts it steeply off its feet and runs it just under the deck mid-span
    const at = (u) => [sx + (u * (ex - sx)) / L, sz + (u * (ez - sz)) / L];
    let uE = 0; while (uE < L && (hNE(...at(uE)) ?? 0) > 1.2) uE += 0.5;
    const yE = hNE(...at(uE)) ?? 0, uW = L - 1, A = 28, pts = [];
    for (let i = 0; i <= A; i++) {
      const t = i / A, u = uW + (uE - uW) * t, base = yE * t, top = deckY(u) - 0.45 - 0.25;
      pts.push([u, base + (top - base) * Math.pow(Math.sin(Math.PI * t), 0.6)]);
    }
    for (let i = 0; i < A; i++) seg(mat.bridge, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], 0, 0.5, 0.9);
    { const [fx, fz] = at(uW); box(mat.plaza, 1.6, 0.5, 1.6, fx, 0, fz, th); } // the arch's footing
    // a short piece of the flyover for the bridge to arrive on (the map's Lake Shore Drive bridge copy has no flyover)
    if (flyoverLanding) {
      const [x0, x1] = FLY_X, cx = (x0 + x1) / 2, z0 = ez - 9, z1 = ez + 9, gap = w / 2 / Math.cos(th) + 0.2;
      box(mat.plaza, x1 - x0, 0.9, z1 - z0, cx, FLY_Y - 0.9, ez);
      box(mat.plaza, 0.9, FLY_Y - 0.9, 0.9, cx, 0, ez); // one column
      box(mat.rail, 0.08, 1.1, z1 - z0, x0 + 0.1, FLY_Y, ez); // west railing
      for (const [za, zb] of [[z0, ez - gap], [ez + gap, z1]]) box(mat.rail, 0.08, 1.1, zb - za, x1 - 0.1, FLY_Y, (za + zb) / 2);
    }
  }
  // prairie tufts (instanced) so the wetland reads as tall grass, not a lawn
  {
    const tufts = [];
    for (let i = 0; i < 160; i++) {
      const a = rand() * Math.PI * 2, r = Math.sqrt(rand()), x = 6 + Math.cos(a) * 23 * r, z = 58 + Math.sin(a) * 7.5 * r;
      if (Math.hypot((x - 18) / 7.5, (z - 55) / 6) < 1) continue; // the stone ring's clearing
      tufts.push([x, 0.2, z, rand() * 6, 0.7 + rand() * 0.6]);
    }
    const tg = new THREE.ConeGeometry(0.45, 1.1, 5).translate(0, 0.55, 0), im = new THREE.InstancedMesh(tg, mat.prairie, tufts.length);
    im.name = "prairie-tufts"; const o = new THREE.Object3D();
    tufts.forEach(([x, y, z, ry, s], i) => { o.position.set(x + ox, y, z + oz); o.rotation.set(0, ry, 0); o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    group.add(im);
  }

  // ---------- mural wall under the drive and flyover (rendering 7) ----------
  {
    const wall = [[-50, 10], [-50, -57.5], [28, -58.8]], H = 2.6;
    for (let i = 0; i < wall.length - 1; i++) {
      const [x1, z1] = wall[i], [x2, z2] = wall[i + 1], L = Math.hypot(x2 - x1, z2 - z1);
      const g = new THREE.BoxGeometry(L, H, 0.4); const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * L / 20, uv.getY(k) * H / 20 * 4);
      g.translate(0, H / 2, 0); g.rotateY(Math.atan2(-(z2 - z1), x2 - x1)); g.translate((x1 + x2) / 2 + ox, 0, (z1 + z2) / 2 + oz); add(mat.wall, g);
    }
  }

  // ---------- the two pavilions: gabled corten lattice portals either side of a path (permit: 20 ft open steel) ----------
  {
    const cx = -10, cz = 38, dir = -0.35; // the path runs south-east toward the water through both
    const ex = Math.cos(dir), ez = -Math.sin(dir); // along the path
    const lx = -ez, lz = ex; // across it
    const W = 4.2, EAVE = 4.4, RIDGE = 6.1, T = 0.12, PW = 0.55;
    const portal = (px, pz) => {
      const parts = [];
      for (const s of [-1, 1]) {
        parts.push([PW, EAVE, s * (W / 2 - PW / 2), EAVE / 2, 0]); // posts
        const rl = Math.hypot(W / 2, RIDGE - EAVE) + 0.3; parts.push([rl, PW, s * W / 4, (EAVE + RIDGE) / 2 - 0.15, s * Math.atan2(RIDGE - EAVE, W / 2)]);
      }
      for (const [w, h, u, v, rz] of parts) {
        const g = new THREE.PlaneGeometry(w, h); const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w / 2, uv.getY(k) * h / 2);
        g.rotateZ(-rz); g.translate(u, v + 0.1, 0); g.rotateY(Math.atan2(-lz, lx)); g.translate(px + ox, 0, pz + oz); add(mat.corten, g);
      }
      // a thin solid base plate under each post, so the portal reads as grounded
      for (const s of [-1, 1]) box(mat.cortenSolid, PW, 0.12, T * 2, px - ox + ox + lx * s * (W / 2 - PW / 2), 0.1, pz + lz * s * (W / 2 - PW / 2), Math.atan2(-lz, lx));
    };
    for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
      const off = side * (W / 2 + 1.8), along = (k - 1) * 2.4 + side * 1.2;
      portal(cx + lx * off + ex * along, cz + lz * off + ez * along);
    }
    // the path through the pavilions, and stone seat blocks (rendering 5)
    prism(mat.plaza, [[cx - ex * 14 - lx * 1.6, cz - ez * 14 - lz * 1.6], [cx + ex * 14 - lx * 1.6, cz + ez * 14 - lz * 1.6],
      [cx + ex * 14 + lx * 1.6, cz + ez * 14 + lz * 1.6], [cx - ex * 14 + lx * 1.6, cz - ez * 14 + lz * 1.6]], 0.1, 0.14);
    for (const [a, l] of [[-2, -3.2], [3, 3.4], [6, -3.0]]) box(mat.stone, 1.8, 0.45, 0.6, cx + ex * a + lx * l, 0.1, cz + ez * a + lz * l, dir);
  }

  // ---------- the statue of Jean Baptiste Point DuSable (rendering 4) ----------
  // (the corten DUSABLE pylon at the river edge was taken out on 2026-12-03: unlettered, it read as a stray post)
  {
    const sx = -40, sz = 52;
    box(mat.granite, 2.4, 1.2, 2.4, sx, 0.1, sz);
    const fig = (g) => { g.translate(sx + ox, 0, sz + oz); add(mat.bronze, g); };
    const y = 1.3;
    for (const s of [-1, 1]) fig(new THREE.CylinderGeometry(0.13, 0.11, 1.25, 8).translate(s * 0.17, y + 0.62, 0));
    fig(new THREE.CylinderGeometry(0.3, 0.36, 1.15, 10).translate(0, y + 1.8, 0)); // coat/torso
    fig(new THREE.CylinderGeometry(0.42, 0.5, 0.7, 10).translate(0, y + 1.25, 0)); // long coat skirt
    fig(new THREE.SphereGeometry(0.17, 10, 8).translate(0, y + 2.55, 0));
    for (const s of [-1, 1]) fig(new THREE.CylinderGeometry(0.08, 0.07, 0.95, 6).rotateZ(s * 0.25).translate(s * 0.45, y + 1.85, 0));
  }

  // ---------- seating (permit 101077431; the 1 m black bollards round the oval lawn were removed 2026-12-17) ----------
  const inst = (geo, m, list, name) => {
    const im = new THREE.InstancedMesh(geo, m, list.length); im.name = name; const o = new THREE.Object3D();
    list.forEach(([x, y, z, ry = 0, s = 1], i) => { o.position.set(x + ox, y, z + oz); o.rotation.set(0, ry, 0); o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    group.add(im); return im;
  };
  const benchSpots = [[-28, 0.1, 22, 0.2], [-2, 0.1, 18, 0.5], [6, 0.1, -6, 0.35], [-30, 0.1, -20, 1.4], [26, 0.1, 10, 1.6], [34, 0.1, 30, 1.6],
    [33, 0.1, -10, 1.6], [-50 + 12, 0.1, 70, 0.2], [-14, 0.1, 70, 0.2], [24, 0.1, 64, 0.2], [-38, 0.1, -36, 1.57], [-20, 0.1, -38, 0]];
  inst(new THREE.BoxGeometry(2.0, 0.45, 0.6).translate(0, 0.225, 0), mat.deck, benchSpots, "benches");

  // ---------- trees (instanced): deciduous shade trees, layered conifers between the pavilions, shrubs on the hills ----------
  /*
   * Where the trees stand, REF-local [x, z], as named groups so they're easy to move. Placed from the Ross Barney /
   * Brook axonometric to about +-5 m: groves in the beds along Lake Shore Drive and the north edge, a few on the big
   * hill's flanks, rows along the lake and river promenades and the loop round the oval lawn, a frame round the
   * statue plaza, and conifers either side of the pavilions (the renderings show conifers between the corten frames).
   * None stands on a path, the boardwalk, a plaza, a pavilion, the bridge or an open lawn top.
   */
  const TREE_GROUPS = {
    lakeShoreDriveBed: { kind: "shade", at: [[-43, -25], [-45, -15], [-43, -5], [-44.5, 4]] },
    northBed: { kind: "shade", at: [[-41, -51.5], [-32, -53], [-23, -51.5], [-14, -53], [-5, -51.5], [4, -53], [28, -51.5], [33.5, -51]] },
    bigHillFlanks: { kind: "shade", at: [[-3, -22], [29.5, -20.3], [25, -32.3]] },
    lakePromenade: { kind: "shade", at: [[35, -40], [36, -6], [36.5, 9], [37.5, 50]] },
    riverPromenade: { kind: "shade", at: [[-16, 72], [32, 61]] },
    statuePlazaFrame: { kind: "shade", at: [[-21, 52], [-20, 64], [-44, 15], [-34, 17]] },
    ovalLoop: { kind: "shade", at: [[-30, -28], [-18, -22], [-34, -6], [6, 12], [22, 2]] },
    pavilionConifers: { kind: "conifer", at: [[-11.4, 27.4], [-3, 30.4], [-17, 45.6], [-8.6, 48.6]] },
  };
  // the ground's top surface at x, z: the highest flat prism or mound under the point (paving is 0.1)
  const inRing = (ring, x, z) => { let c = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; }
    return c; };
  const groundAt = (x, z) => { let y = -Infinity;
    for (const [ring, top] of surfaces) if (top > y && inRing(ring, x, z)) y = top;
    for (const hy of hills) { const v = hy(x, z); if (v !== null && v > y) y = v; }
    return Number.isFinite(y) ? y : 0; };
  // each tree's size, turn and green from a seed (no Math.random): shade trees 8-14 m, conifers 9-12 m
  const treeRand = rng(2061), shade = [], conifers = [];
  for (const g of Object.values(TREE_GROUPS)) for (const [x, z] of g.at) {
    const isShade = g.kind === "shade", H = isShade ? 8 + treeRand() * 6 : 9 + treeRand() * 3, s = H / 10;
    const w = s * (isShade ? 0.78 + treeRand() * 0.36 : 0.85 + treeRand() * 0.25);
    (isShade ? shade : conifers).push({ x, y: groundAt(x, z), z, ry: treeRand() * Math.PI * 2, s, w, a: treeRand(), b: treeRand() });
  }
  // unit trees, 10 m tall, base at y = 0 (a 0.12 m root collar runs into the ground so a slope never shows a gap)
  const mergeG = (list) => {
    const gs = list.map((g) => (g.index ? g.toNonIndexed() : g)); let n = 0; for (const g of gs) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3); let o = 0;
    for (const g of gs) { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; }
    const out = new THREE.BufferGeometry(); out.setAttribute("position", new THREE.BufferAttribute(pos, 3)); out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
    return out;
  };
  const limb = (a, b, r0, r1, seg) => { // a tapered open tube from point a (radius r0) to b (radius r1)
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), L = d.length();
    const g = new THREE.CylinderGeometry(r1, r0, L, seg, 1, true).translate(0, L / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate(a[0], a[1], a[2]);
    return g;
  };
  const lobe = (cx, cy, cz, rx, ry, rz, k) => { // a lumpy ellipsoid: the bumps are a function of position, so seams stay shut
    const g = new THREE.SphereGeometry(1, 7, 5), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), b = 1 + 0.14 * Math.sin(3.7 * x + k) * Math.cos(2.9 * z - 1.3 * y + 0.7 * k);
      p.setXYZ(i, cx + x * rx * b, cy + y * ry * b, cz + z * rz * b); }
    g.computeVertexNormals(); return g;
  };
  // shade tree: a flared, tapered trunk reaching into the crown, three main limbs, three upper lobes and a darker under-lobe
  const shadeWood = mergeG([limb([0, -0.12, 0], [0, 0.6, 0], 0.36, 0.24, 7), limb([0, 0.6, 0], [0.1, 5.2, 0.05], 0.24, 0.1, 7),
    limb([0.03, 3.0, 0], [1.8, 5.5, 0.4], 0.12, 0.05, 5), limb([0, 3.3, 0.05], [-1.3, 5.7, 1.3], 0.11, 0.05, 5), limb([0.05, 3.6, -0.05], [-0.4, 6.0, -1.7], 0.1, 0.04, 5)]);
  const shadeCrown = mergeG([lobe(0, 7.0, 0, 2.9, 2.2, 2.8, 0), lobe(1.6, 6.3, 0.6, 2.2, 1.8, 2.1, 1.3), lobe(-1.3, 6.5, -1.1, 2.3, 1.9, 2.1, 2.6)]);
  const shadeUnder = lobe(0.2, 5.3, 0.6, 2.7, 1.4, 2.5, 4.1);
  // conifer: a straight trunk and four drooping tiers, narrowing upward
  const conWood = limb([0, -0.12, 0], [0, 7.5, 0], 0.26, 0.06, 7);
  const conTiers = mergeG([[2.5, 3.4, 1.3], [2.0, 3.2, 3.4], [1.5, 3.0, 5.4], [0.9, 2.8, 7.4]].map(([r, h, y]) =>
    new THREE.ConeGeometry(r, h, 8, 1).translate(0, y + h / 2, 0)));
  const plant = (geo, m, list, name, tone) => { // one InstancedMesh per part; per-tree scale, turn and (for leaves) tone
    const im = new THREE.InstancedMesh(geo, m, list.length); im.name = name;
    const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color();
    list.forEach((t, i) => {
      M4.compose(new THREE.Vector3(t.x + ox, t.y, t.z + oz), q.setFromAxisAngle(up, t.ry), new THREE.Vector3(t.w, t.s, t.w)); im.setMatrixAt(i, M4);
      if (tone) { const k = tone * (0.84 + 0.22 * t.a); im.setColorAt(i, c.setRGB(k * (0.9 + 0.18 * t.b), k, k * (1.05 - 0.14 * t.b))); }
    });
    group.add(im);
  };
  plant(shadeWood, mat.trunk, shade, "tree-trunks");
  plant(shadeCrown, mat.leaf, shade, "tree-crowns", 1);
  plant(shadeUnder, mat.leaf2, shade, "tree-crowns-under", 0.95);
  plant(conWood, mat.trunk, conifers, "conifer-trunks");
  plant(conTiers, mat.conifer, conifers, "conifers", 1);

  const shrubs = [];
  for (let i = 0; i < 70; i++) { // shrubs on the north-east hill's flanks and along the north bed
    const a = rand() * Math.PI * 2, r = 0.45 + rand() * 0.5, x = 14 + Math.cos(a) * 22 * r, z = -26 + Math.sin(a) * 15 * r;
    if (Math.abs(x - 12) < 4.5 && z > -28 && z < -8) continue; // keep the steps clear
    { const [sx, sz] = BRIDGE_S, [ex, ez] = BRIDGE_E, dx = ex - sx, dz = ez - sz, t = Math.max(0, Math.min(1, ((x - sx) * dx + (z - sz) * dz) / (dx * dx + dz * dz)));
      if (Math.hypot(x - sx - t * dx, z - sz - t * dz) < 3.2) continue; } // and the bridge deck, which runs just above the hill
    shrubs.push([x, hNE(x, z) - 0.2, z, rand() * 6, 0.9 + rand() * 0.8]);
  }
  for (let x = -44; x < 30; x += 4) shrubs.push([x + rand() * 2, 0.1, -52 + rand() * 3, rand() * 6, 0.9 + rand() * 0.5]);
  inst(new THREE.IcosahedronGeometry(1.1, 0).scale(1.3, 0.75, 1.3).translate(0, 0.8, 0), mat.shrub, shrubs, "shrubs");

  // ---------- optional: water round the peninsula, for previews only (the map draws its own) ----------
  if (previewWater) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(600, 600).rotateX(-Math.PI / 2).translate(ox + 60, -0.03, oz + 60),
      new THREE.MeshStandardMaterial({ color: 0x7fb7d8, roughness: 0.5 }));
    w.name = "preview-water"; group.add(w);
  }

  // ---------- merge one mesh per material ----------
  for (const [m, geos] of buckets) {
    let n = 0; for (const g of geos) n += g.attributes.position.count;
    const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
    let o = 0;
    for (const g of geos) {
      if (!g.attributes.normal) g.computeVertexNormals();
      pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3);
      if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
      o += g.attributes.position.count; g.dispose();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    // the paving and plaza tile in metres: planar UVs from x, z
    if (m === mat.paving || m === mat.wall) { /* paving: world-planar; wall keeps its own */ }
    if (m === mat.paving) for (let k = 0; k < n; k++) { uv[k * 2] = pos[k * 3]; uv[k * 2 + 1] = pos[k * 3 + 2]; }
    const mesh = new THREE.Mesh(geo, m); mesh.name = m.name; group.add(mesh);
  }
  return group;
}
