/*
 * Southbridge Phase 1C, 2305 S State St (also 3 E 23rd St): an 80-unit, 13-storey mixed-income building on the former
 * Harold Ickes Homes site, on the south-east corner of State and 23rd, its back to the CTA Green Line embankment
 * (The Community Builders with McCaffery Interests; Gensler with Nia Architects; McHugh Construction; started April
 * 2026, due June 2027). Made for Chicago Cityscape's Real-Time Development Map; standalone, not in the film. Drawn as
 * finished, to the design shown at the January 2025 Plan Commission (plans and elevations as published by Chicago
 * YIMBY): a dark manganese-ironspot brick base with the corner retail storefront on 23rd and State and the lobby on
 * State; ten floors of white metal panels with staggered butt-glazed windows and grey panel accents (colours A, B, C);
 * a black metal-panel "spine" running the full height of the State and Green Line faces and wrapping the south face of
 * the wing; a roof deck with a glass railing on the 23rd St side of level 12; the dark mechanical level on top. The
 * upper floors are an L wrapped round the ComEd easement and open loading court at the south-east; nothing is drawn
 * there (no parking, no paving). The earlier Southbridge phases across State St are not drawn.
 *
 * Coordinates: local metres, x east, y up, z south, about SOUTHBRIDGE_1C_CENTRE; correct for any origin. y = 0 is the
 * ground round the building, 180.60 m NAVD88 (2022 Cook County LiDAR bare earth, 180.5-180.7 across the then-empty
 * lot; model-library/southbridge-1c/refs/lidar-grid.csv). The walls run 0.2 m below grade. The street grid here is turned 1.35
 * degrees clockwise from true north (fit to the OSM footprint); the model is built in that grid frame (u east from
 * the State St face, w south from the 23rd St face) and turned to fit.
 *
 * MEASURED
 *   - Position and turn: OSM way 1554050075 (2305 South State Street, building=construction, 13 levels, 80 flats),
 *     a 26.05 x 29.82 m rectangle whose centre is SOUTHBRIDGE_1C_CENTRE; both long edges turned 1.34-1.35 degrees.
 *   - Ground: 180.60 m NAVD88, the median of the DTM over the lot (LiDAR, 2022).
 * FROM THE DESIGN (Gensler / Nia Architects, January 2025: "Floor plans" and "Elevations" sheets, Chicago YIMBY)
 *   - Ground floor 86'5" x 99'0" (26.34 x 30.18 m, centred on the OSM rectangle); its east part 60'4" deep, leaving the
 *     open loading court 41'10" wide at the south-east. Retail 39'2" x 43'3" on the corner; lobby on State.
 *   - Typical floor: an L, the north bar 86'5" x 62'5" and the wing 42'5" wide reaching 94'3" (84'2" for its west
 *     18'11"). Upper walls are drawn 0.1 m inside the base's (no shared planes); the bar overhangs the court 0.6 m.
 *   - Levels: L2 17'4" (5.28 m), nine storeys of 10'0" to L11 107'4", L11 12'8" to L12 120'0" (36.58 m), L12 12'0" to
 *     the mechanical level 132'0" (40.23 m), upper roof 141'0" (42.98 m), matching the published 141 ft. The 13th
 *     storey of the permit is the mechanical level. L12 (lounge, fitness) is set back 24'5" from 23rd St behind the
 *     roof deck's glass railing; the mechanical level spans the bar between the deck and the wing (24'5" to 62'5").
 *   - Facade: the dark spine on State from 24'5" to 52' and on the east face from 24'5" to 62'5", the wing's south
 *     faces and the upper storeys' north wall; white panels elsewhere, with staggered windows and grey accents; brick
 *     base on a granite plinth, the storefront glass on the corner, a metal-panel canopy over the lobby door.
 * ASSUMED
 *   - Window sizes (1.6 m wide on the white faces, one to each 4-4.5 m pair of bays, alternating sides floor by floor;
 *     1.4 m in every ~2.2 m bay on the dark faces), sill 0.15 m, head 0.5 m below the next floor; grey accent panels
 *     beside every other window (colour B or C from a seeded hash). Railing 1.07 m. Rooftop units, sizes and places.
 *   - Lobby canopy 4.0 x 1.8 m at 4.2 m. Storefront mullions every ~1.5 m.
 *
 * Sources: model-library/southbridge-1c/southbridge-1c.md. Counts are on the group as userData.counts (and in model-library/southbridge-1c/stills/
 * southbridge-1c.json).
 * Lint: `node tools/scene-lint.mjs --query devmap-models=southbridge-1c --station southbridge-1c`.
 */
export const SOUTHBRIDGE_1C_CENTRE = [-87.626704, 41.850852];
// [west, south, east, north]: the building with about a metre round it
export const SOUTHBRIDGE_1C_BBOX = [-87.62688, 41.8507, -87.62653, 41.851];

const FT = 0.3048;
const TH = 1.35 * Math.PI / 180;
// The design's plan, u east from the State St face, w south from the 23rd St face (metres)
const W = 26.34, D0 = 30.18, DE = 18.39, UN = 13.39;                       // ground floor
const I = 0.1, NB = 19.02, WG = 12.93, UJ = 5.77, WS1 = 25.65, WS2 = 28.73; // typical floor (the L)
const DK = 7.44, SPINE_W = 52 * FT;                                         // deck strip; the dark spine on State
const Y = { base: 5.4, l2: 5.283, l11: 32.715, l12: 36.576, mech: 40.234, top: 42.977, sink: -0.2 };
// OSM way 1554050075, [lon, lat]
const OSM = [[-87.6265422, 41.8507211], [-87.6268564, 41.8507155], [-87.6268649, 41.8509839], [-87.6265508, 41.8509894]];

const ll = ([lon, lat], origin) => [(lon - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), (origin[1] - lat) * 111070];
const shift = (origin) => ll(SOUTHBRIDGE_1C_CENTRE, origin);
// Plan (u, w) to local (x, z) about the centre
const B = (u, w) => {
  const a = u - W / 2, b = w - D0 / 2;
  return [a * Math.cos(TH) + b * Math.sin(TH), -a * Math.sin(TH) + b * Math.cos(TH)];
};
// A seeded hash in [0, 1)
const hash = (i, j, k = 0) => {
  let h = (i * 374761393 + j * 668265263 + k * 2147483647 + 1013904223) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

// ---- Massing: plan polygons (counter-clockwise with w taken as y), stacked stage on stage ----
const GROUND = [[0, 0], [0, D0], [UN, D0], [UN, DE], [W, DE], [W, 0]];
// The upper L, with extra points where the facade changes (the spine's ends)
const UPPER = [[I, I], [I, DK], [I, SPINE_W], [I, WS1], [UJ, WS1], [UJ, WS2], [WG, WS2], [WG, NB], [W - I, NB], [W - I, DK], [W - I, I]];
const L12 = [[I, DK], [I, SPINE_W], [I, NB], [I, WS1], [UJ, WS1], [UJ, WS2], [WG, WS2], [WG, NB], [W - I, NB], [W - I, DK]];
const MECH = [[I, DK], [I, NB], [W - I, NB], [W - I, DK]];

// Which facade a wall of the upper storeys gets: "dark" (black panel, stacked windows) or "white" (staggered)
function faceStyle(p, q, n) {
  const mu = (p[0] + q[0]) / 2, mw = (p[1] + q[1]) / 2;
  if (n[0] < -0.5) return mw > DK && mw < SPINE_W ? "dark" : "white";          // State St
  if (n[0] > 0.5) return mu > W - 1 && mw > DK && mw < NB ? "dark" : "white";  // the Green Line side
  if (n[1] < -0.5) return mw > DK - 0.5 ? "dark" : "white";                    // 23rd St: the set-back storeys dark
  return mw > NB + 1 ? "dark" : "white";                                       // south: the wing dark, the bar white
}

export function buildSouthbridge1c({ THREE, origin = SOUTHBRIDGE_1C_CENTRE, rooftop = true } = {}) {
  const [ox, oz] = shift(origin);
  const P = (u, w, y) => { const [x, z] = B(u, w); return [x + ox, y, z + oz]; };
  const DIR = (du, dw) => [du * Math.cos(TH) + dw * Math.sin(TH), 0, -du * Math.sin(TH) + dw * Math.cos(TH)];

  const M = (name, color, rough = 0.85, metal = 0) => new THREE.MeshStandardMaterial({ name, color, roughness: rough, metalness: metal });
  const mat = {
    brick: M("sb1c-brick-manganese", 0x3b3533, 0.92),
    granite: M("sb1c-granite-base", 0x5d5b58, 0.8),
    white: M("sb1c-panel-white", 0xe6e6e2, 0.6, 0.1),
    greyB: M("sb1c-panel-grey-b", 0xc4c5c3, 0.6, 0.1),
    greyC: M("sb1c-panel-grey-c", 0x9c9e9e, 0.6, 0.1),
    dark: M("sb1c-panel-black", 0x2a2c2f, 0.6, 0.15),
    glass: M("sb1c-glass", 0x6f8698, 0.5, 0.2),
    frame: M("sb1c-frame-dark", 0x1d1f21, 0.6, 0.2),
    roof: M("sb1c-roof", 0x9a9893, 0.95),
    deck: M("sb1c-roof-deck", 0x8a8178, 0.9),
    rail: M("sb1c-glass-railing", 0xb8c8cf, 0.5, 0.1),
    rtu: M("sb1c-rooftop-units", 0xb3b5b5, 0.6, 0.2),
  };
  mat.rail.transparent = true; mat.rail.opacity = 0.45;

  // ---- merged static geometry, one bucket per material ----
  const buckets = new Map();
  const tri = (m, a, b, c, n) => {
    if (!buckets.has(m)) buckets.set(m, { p: [], n: [] });
    const k = buckets.get(m);
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const cr = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    if (cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] < 0) [b, c] = [c, b];
    k.p.push(...a, ...b, ...c); k.n.push(...n, ...n, ...n);
  };
  const quad = (m, a, b, c, d, n) => { tri(m, a, b, c, n); tri(m, a, c, d, n); };
  // the rings run clockwise (u east, w south), so the outward normal is (-dw, du)
  const edgeNormal = (p, q) => { const du = q[0] - p[0], dw = q[1] - p[1], l = Math.hypot(du, dw); return [-dw / l, du / l]; };
  // A prism's walls (material per wall from wallMat(p, q, n)) and its top cap; no bottom cap
  const prism = (ring, y0, y1, wallMat, capMat) => {
    ring.forEach((p, i) => {
      const q = ring[(i + 1) % ring.length], n = edgeNormal(p, q);
      quad(wallMat(p, q, n), P(p[0], p[1], y0), P(q[0], q[1], y0), P(q[0], q[1], y1), P(p[0], p[1], y1), DIR(n[0], n[1]));
    });
    const tris = THREE.ShapeUtils.triangulateShape(ring.map(([u, w]) => new THREE.Vector2(u, w)), []);
    for (const [a, b, c] of tris) tri(capMat, P(...ring[a], y1), P(...ring[b], y1), P(...ring[c], y1), [0, 1, 0]);
  };
  // An axis-aligned box in the plan frame (u0..u1, w0..w1, y0..y1), all six faces
  const box = (m, u0, u1, w0, w1, y0, y1) => {
    prism([[u0, w0], [u0, w1], [u1, w1], [u1, w0]], y0, y1, () => m, m);
    quad(m, P(u0, w0, y0), P(u1, w0, y0), P(u1, w1, y0), P(u0, w1, y0), [0, -1, 0]);
  };

  // ---- instanced parts: unit boxes placed on a wall, in the wall's frame (along, up, out) ----
  const inst = new Map();
  const place = (m, p, q, s, y, out, len, h, depth) => {
    if (!inst.has(m)) inst.set(m, []);
    const n2 = edgeNormal(p, q), L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const u = p[0] + (q[0] - p[0]) * s / L + n2[0] * out, w = p[1] + (q[1] - p[1]) * s / L + n2[1] * out;
    inst.get(m).push({ pos: P(u, w, y), n: DIR(n2[0], n2[1]), sx: len, sy: h, sz: depth });
  };
  const len2 = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);

  // ---- the base: brick on a granite plinth ----
  prism(GROUND, Y.sink, Y.base, () => mat.brick, mat.roof);
  GROUND.forEach((p, i) => {                                   // plinth 0.08 or 0.14 m proud, 0.4 or 0.5 m tall, by turns
    const q = GROUND[(i + 1) % GROUND.length], L = len2(p, q), top = i % 2 ? 0.5 : 0.4;
    place(mat.granite, p, q, L / 2, (top - 0.2) / 2, i % 2 ? 0.05 : 0.02, L + 0.2, top + 0.2, i % 2 ? 0.18 : 0.12);
  });
  // Storefront and lobby glass (0.1 m proud) with mullions (0.16 m proud, 0.06 m past the glass at both ends)
  const store = (p, q, s0, s1) => {
    const L = s1 - s0, c = (s0 + s1) / 2;
    place(mat.glass, p, q, c, 0.55 + 4.05 / 2, 0.03, L, 4.05, 0.16);
    const n = Math.max(2, Math.round(L / 1.5));
    for (let k = 0; k <= n; k++) place(mat.frame, p, q, s0 + L * k / n, 0.49 + 4.17 / 2, 0.06, 0.08, 4.17, 0.2);
    place(mat.frame, p, q, c, 2.9, 0.06, L, 0.08, 0.2);       // transom
  };
  const WEST = [[0, 0], [0, D0]], NORTH = [[W, 0], [0, 0]], EAST = [[W, DE], [W, 0]];
  store(...NORTH, W - 11.94, W - 0.6);                         // retail on 23rd (39'2" from the corner)
  store(...WEST, 0.6, 13.0);                                    // retail on State
  store(...WEST, 14.2, 17.4);                                   // the lobby
  place(mat.frame, ...WEST, 15.8, 4.85, 0.8, 4.0, 0.3, 1.8);   // lobby canopy, sunk 0.1 m into the brick
  // Louvres and service doors (dark frames) on the east and the north
  for (const s of [3, 8, 13.5]) place(mat.frame, ...EAST, s, 3.2, 0.03, 2.2, 1.2, 0.12);
  for (const s of [2.5, 5.0, 7.5, 10.0]) place(mat.frame, ...NORTH, s, 1.85, 0.03, 1.0, 2.5, 0.12);

  // ---- the upper storeys ----
  const wallMat = (p, q, n) => mat[faceStyle(p, q, n)];
  prism(UPPER, Y.base - 0.15, Y.l12, wallMat, mat.deck);
  prism(L12, Y.l12, Y.mech, wallMat, mat.roof);
  prism(MECH, Y.mech, Y.top, () => mat.dark, mat.roof);
  // The bar's soffit where it overhangs the loading court
  quad(mat.dark, P(UN, DE, Y.base - 0.15), P(W - I, DE, Y.base - 0.15), P(W - I, NB, Y.base - 0.15), P(UN, NB, Y.base - 0.15), [0, -1, 0]);

  // Floors: [floor bottom, height]; L2-L10 at 10'0", L11 12'8"; L12 only on the stage above the deck
  const floors = [];
  for (let k = 0; k < 9; k++) floors.push([Y.l2 + k * 3.048, 3.048]);
  floors.push([Y.l11, Y.l12 - Y.l11]);
  const windows = (ring, fl, f0) => ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length], n = edgeNormal(p, q), L = len2(p, q), style = faceStyle(p, q, n);
    if (L < 2) return;
    fl.forEach(([y0, h], fi) => {
      const f = fi + f0, gy = y0 + 0.15, gh = h - 0.65;
      if (style === "dark") {
        const nb = Math.max(1, Math.round(L / 2.2)), bw = L / nb;
        for (let b = 0; b < nb; b++) place(mat.glass, p, q, (b + 0.5) * bw, gy + gh / 2, 0.03, Math.min(1.4, bw - 0.5), gh, 0.16);
      } else {
        const np = Math.max(1, Math.round(L / 4.4)), pw = L / np, side = pw / 4;
        for (let b = 0; b < np; b++) {
          const flip = (f + b + i) % 2 ? 1 : -1, c = (b + 0.5) * pw;
          place(mat.glass, p, q, c + flip * side, gy + gh / 2, 0.03, Math.min(1.6, pw / 2 - 0.4), gh, 0.16);
          if (hash(i, b, f) < 0.55) place(hash(b, f, i + 7) < 0.5 ? mat.greyB : mat.greyC, p, q, c - flip * side, gy + gh / 2, 0.01,
            Math.min(1.2, pw / 2 - 0.6), gh, 0.1);
        }
      }
    });
  });
  // The north strip (under the deck) has its windows on the main stage, the rest of UPPER too
  windows(UPPER, floors, 0);
  windows(L12, [[Y.l12, Y.mech - Y.l12]], 10);

  // Roof deck railing (glass, 1.07 m, sunk 0.1 m into the deck), along 23rd St and down both ends to the L12 wall
  const rail = (p, q) => {
    const L = len2(p, q), n = Math.max(1, Math.round(L / 1.6)), pw = L / n;
    for (let k = 0; k < n; k++) place(mat.rail, p, q, (k + 0.5) * pw, Y.l12 - 0.1 + 1.17 / 2, -0.35, pw - 0.06, 1.17, 0.04);
  };
  rail([W - I, I], [I, I]); rail([I, I + 0.5], [I, DK - 0.4]); rail([W - I, DK - 0.4], [W - I, I + 0.5]);
  // Parapet caps (dark metal) round the wing's and the mechanical level's roofs: 0.3 m tall, 0.25 m wide, sunk 0.1 m
  // (0.15 m proud; tops 0.3 or 0.38 m by turns, so the corners never share a plane)
  const coping = (line, y, closed) => line.forEach((p, i) => {
    if (!closed && i === line.length - 1) return;
    const q = line[(i + 1) % line.length], L = len2(p, q), h = i % 2 ? 0.48 : 0.4;
    place(mat.frame, p, q, L / 2, y - 0.1 + h / 2, 0, L - 0.06, h, 0.3);
  });
  coping(MECH, Y.top, true);
  coping([[I, NB], [I, WS1], [UJ, WS1], [UJ, WS2], [WG, WS2], [WG, NB]], Y.mech, false);

  // Rooftop units on the mechanical level's roof and the wing's roof, sunk 0.1 m
  if (rooftop) {
    const rt = [[4, 10, 3.2, 2.2, 1.6], [9, 10.5, 2.4, 2.4, 1.4], [16, 12, 3.6, 2.0, 1.8], [21, 11, 2.0, 2.0, 1.2], [12, 15.5, 2.8, 1.8, 1.3],
      [4, 22, 2.0, 1.6, 1.1], [9, 25, 1.6, 1.6, 1.0]];
    for (const [u, w, a, b, h] of rt) {
      const y = w > NB ? Y.mech : Y.top;
      if (!inst.has(mat.rtu)) inst.set(mat.rtu, []);
      inst.get(mat.rtu).push({ pos: P(u, w, y - 0.1 + h / 2), n: DIR(0, 1), sx: a, sy: h, sz: b });
    }
  }

  // ---- assemble ----
  const group = new THREE.Group();
  group.name = "southbridge-1c";
  let tris = 0, instances = 0;
  for (const [m, k] of buckets) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(k.p, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(k.n, 3));
    const mesh = new THREE.Mesh(g, m);
    mesh.name = m.name;
    group.add(mesh);
    tris += k.p.length / 9;
  }
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const mx = new THREE.Matrix4(), bx = new THREE.Vector3(), by = new THREE.Vector3(0, 1, 0), bz = new THREE.Vector3();
  for (const [m, list] of inst) {
    const im = new THREE.InstancedMesh(unit, m, list.length);
    im.name = m.name + "-inst";
    list.forEach((o, k) => {
      bz.set(o.n[0], 0, o.n[2]).normalize();
      bx.set(bz.z, 0, -bz.x);                                  // along = up x out (right-handed)
      mx.makeBasis(bx, by, bz).scale(new THREE.Vector3(o.sx, o.sy, o.sz)).setPosition(...o.pos);
      im.setMatrixAt(k, mx);
    });
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere?.();
    group.add(im);
    tris += 12 * list.length; instances += list.length;
  }
  const mats = new Set([...buckets.keys(), ...inst.keys()]);
  group.userData.counts = { triangles: Math.round(tris), materials: mats.size, instances, meshes: group.children.length };
  return group;
}

// The building's plan (the ground floor and the L above it), one ring of [x, z] local metres round origin, with 1 m to
// spare: clears the city layer's buildings and trees
export function southbridge1cSite(origin = SOUTHBRIDGE_1C_CENTRE) {
  const [ox, oz] = shift(origin);
  return [[-1, -1], [-1, D0 + 1], [W + 1, D0 + 1], [W + 1, -1]].map(([u, w]) => { const [x, z] = B(u, w); return [x + ox, z + oz]; });
}

// OSM's building on the site (way 1554050075, 2305 S State St) as flat closed rings [x, z, x, z, ...] of local metres
// round origin, so the map can hide the basemap's own copy of it
export function southbridge1cBuildingFootprints(origin = SOUTHBRIDGE_1C_CENTRE, options = {}) {
  void options;
  return [OSM.map((p) => ll(p, origin))].map((r) => [...r, r[0]].flatMap(([x, z]) => [x, z]));
}
