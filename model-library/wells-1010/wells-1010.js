/*
 * 1010 S. Wells at Riverline, South Loop: CMK Companies' 22-story, 388-unit rental tower by Gensler, the first building
 * of the Riverline planned development (PD 225, "Building G" on Riverline Parcel G), on the east bank of the South
 * Branch between Wells Street and the river, north of the Roosevelt Collection. Under construction (Brandts Build; DDS
 * permit 101032812, November 2024; tower crane February 2026; 15th floor in August 2026, topping out at 22). Drawn as
 * designed, in the light "proposed" look: a long east-west glass slab with Gensler's "cascading" wavy glass, on a
 * three-story podium (lobby and retail, then two garage levels behind a metal fin screen), cantilevered about 8 m past
 * the podium at both ends on tall columns, with a dark corrugated-metal mechanical screen on the roof.
 *
 * Coordinates: local metres, x east, y up, z south, round WELLS_1010_CENTRE (the middle of the tower); y = 0 is street
 * grade. The building is turned ROT (1.0 degree, counterclockwise seen from above) to OSM's walls. The builder is correct
 * for any origin: the group is placed at the centre's offset from that origin.
 *
 * MEASURED
 *   - Footprint: OSM way 1491636109 ("1010 S. Wells at Riverline", building=construction), which is the union of the
 *     tower (82.4 m east-west x 32.6 m north-south) and the podium (65.8 x 45.0 m); the tower runs 8.2 m past the
 *     podium at the west (river) and east (Wells) ends, as the PD elevations and Gensler's rendering show.
 *   - Height: 227 ft (69.2 m) to the main roof (Urbanize Chicago); 22 stories (Gensler; YIMBY, August 2026). The
 *     mechanical screen's top at 74.6 m sits near the 75.6 m the city layer had from OSM's building parts.
 * ASSUMED
 *   - Floor heights: ground floor 6.1 m, two garage levels to the podium roof and tower soffit at 12.8 m, 19 residential
 *     floors of 2.97 m (scaled roughly off the PD 225 Building G elevations, 04.10.2024).
 *   - The mechanical screen's extent (66 x 18 m, 5.4 m tall) and the overrun box, scaled from the elevations.
 *   - The "cascading" glass, as a canvas texture: 1.52 m panels in bays of four that step out (lighter glass over a
 *     bronze soffit) or sit back, the stepped-out bays moving one bay along each floor; the fin screen, colours, ten columns under each cantilever, the
 *     podium-roof planters. No logos or signs.
 *
 * Sources: model-library/wells-1010/wells-1010.md. 188 triangles, 9 materials, one mesh per material; two canvas textures
 * (facade 1024 px, fin screen 512 x 256). Matte glass and metal (roughness >= 0.5, metalness <= 0.2). No surface parking
 * on the site (the garage is in the podium), so there is no parking option.
 */
export const WELLS_1010_CENTRE = [-87.6341525, 41.86951];
const FILM_ORIGIN = [-87.620063, 41.863968];
const KX = 111320 * Math.cos(WELLS_1010_CENTRE[1] * Math.PI / 180), KZ = 111070;
const ROT = 0.0175;                                       // radians, to OSM's north wall
// OSM way 1491636109, the whole outline (tower and podium), [lon, lat]
const OSM_OUTLINE = [[-87.634554, 41.869658], [-87.634653, 41.869657], [-87.634647, 41.869363], [-87.634548, 41.869364],
  [-87.634547, 41.869309], [-87.633753, 41.869319], [-87.633754, 41.869375], [-87.633652, 41.869376], [-87.633659, 41.86967],
  [-87.633762, 41.869668], [-87.633763, 41.869714], [-87.634555, 41.869703]];
const T = { u0: -41.2, u1: 41.2, v0: -16.3, v1: 16.3 };   // tower, in the building's own frame (u east, v south)
const P = { u0: -33.0, u1: 32.8, v0: -22.7, v1: 22.3 };   // podium
const L1 = 6.1, PODIUM = 12.8, ROOF = 69.2, FLOOR = (ROOF - PODIUM) / 19, MECH = 74.6;

const toLocal = (origin) => { const k = 111320 * Math.cos(origin[1] * Math.PI / 180); return ([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * KZ]; };
// [W, S, E, N]
export const WELLS_1010_BBOX = (() => {
  const lons = OSM_OUTLINE.map((p) => p[0]), lats = OSM_OUTLINE.map((p) => p[1]);
  return [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)].map((v) => +v.toFixed(6));
})();
// The site, in the film's format: a list of closed flat polygons [x0, z0, x1, z1, ..., x0, z0] round origin. It is OSM's
// outline pushed out 1.5 m, and clears the city layer's two boxes for the site (i 10636, the tower part, and i 10637)
export function wells1010Site(origin = FILM_ORIGIN) {
  const L = toLocal(origin), [cx, cz] = L(WELLS_1010_CENTRE);
  const pts = OSM_OUTLINE.map(L).map(([x, z]) => { const dx = x - cx, dz = z - cz, d = Math.hypot(dx, dz); return [x + 1.5 * dx / d, z + 1.5 * dz / d]; });
  const flat = pts.flat();
  return [[...flat, flat[0], flat[1]]];
}
// For the dev map's `replaces`: the OSM building this model stands for, as [x, z] pairs round origin
export function wells1010BuildingFootprints(origin = WELLS_1010_CENTRE) {
  // Flat closed rings [x0, z0, x1, z1, ..., x0, z0], the format ml_addModelsLayer()'s `replaces` reads
  const r = OSM_OUTLINE.map(toLocal(origin)).flat();
  return [[...r, r[0], r[1]]];
}

// ---------- textures ----------
function facadeTex(THREE) {
  // One tile: 16 panels (24.3 m) x 8 floors (23.8 m)
  const c = document.createElement("canvas"); c.width = 1024; c.height = 1024;
  const g = c.getContext("2d"), PW = 64, FH = 128;
  // Bays of 4 panels (6.1 m) either step out (lighter glass over a bronze soffit) or sit back (darker); the stepped-out
  // bays move one bay along every floor, so they cascade diagonally across the face, as in Gensler's rendering
  for (let f = 0; f < 8; f++) for (let p = 0; p < 16; p++) {
    const out = ((Math.floor(p / 4) + f) % 4) < 2, w = out ? 1 : 0;
    const x = p * PW, y = (7 - f) * FH;
    const grad = g.createLinearGradient(0, y, 0, y + FH);
    const lo = 140 + 34 * w, hi = 176 + 34 * w;
    grad.addColorStop(0, `rgb(${hi - 30},${hi - 8},${hi + 12})`); grad.addColorStop(1, `rgb(${lo - 45},${lo - 22},${lo})`);
    g.fillStyle = grad; g.fillRect(x, y, PW, FH);
    g.fillStyle = "#e4e7ea"; g.fillRect(x, y + FH - 12, PW, 12);                      // slab edge
    if (out) { g.fillStyle = "#b38a52"; g.fillRect(x, y + FH - 20, PW, 8); }          // the stepped-out bay's bronze soffit
    g.fillStyle = "rgba(70,82,94,0.35)"; g.fillRect(x, y, 2, FH);                     // mullion
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function finTex(THREE) {
  // The podium's undulating fin screen: one tile is 12 m wide, the two garage levels tall
  const c = document.createElement("canvas"); c.width = 512; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#8a8780"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 64; i++) {
    const w = 0.5 + 0.5 * Math.sin(2 * Math.PI * i / 32);
    const v = Math.round(170 + 40 * w);
    g.fillStyle = `rgb(${v},${v - 6},${v - 16})`; g.fillRect(i * 8, 0, 3 + 2 * w, 256);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- builder ----------
export function buildWells1010({ THREE, origin = FILM_ORIGIN } = {}) {
  const mat = (name, color, o = {}) => new THREE.MeshStandardMaterial({ name, color, roughness: 0.85, metalness: 0, ...o });
  const M = {
    facade: mat("w1010-glass-facade", 0xffffff, { roughness: 0.55, metalness: 0.1, map: facadeTex(THREE) }),
    fins: mat("w1010-fin-screen", 0xffffff, { roughness: 0.6, metalness: 0.15, map: finTex(THREE) }),
    lobby: mat("w1010-lobby-glass", 0x8396a4, { roughness: 0.5, metalness: 0.1 }),
    soffit: mat("w1010-soffit", 0xc49a5a, { roughness: 0.6, metalness: 0.15 }),
    roof: mat("w1010-roof", 0xd2d3d0, { roughness: 0.9 }),
    deck: mat("w1010-deck", 0xb9b3a8, { roughness: 0.9 }),
    mech: mat("w1010-mech-screen", 0x4b4f55, { roughness: 0.6, metalness: 0.15 }),
    concrete: mat("w1010-concrete", 0xc9c6bf, { roughness: 0.9 }),
    green: mat("w1010-planting", 0x5d7a45, { roughness: 0.95 }),
  };
  const bins = new Map();
  const bin = (m) => { if (!bins.has(m)) bins.set(m, { p: [], uv: [] }); return bins.get(m); };
  // a quad a-b-c-d (counterclockwise seen from outside), with uvs
  const quad = (m, a, b, c, d, ua, ub, uc, ud) => {
    const B = bin(m);
    for (const [q, t] of [[a, ua], [b, ub], [c, uc], [a, ua], [c, uc], [d, ud]]) { B.p.push(...q); B.uv.push(...t); }
  };
  // a box u0..u1 x y0..y1 x v0..v1 (z = v); side material, top, bottom; side uvs in tiles of tw x th metres from yBase
  const box = (u0, u1, y0, y1, v0, v1, side, top = side, bottom = null, tw = 1, th = 1, yb = 0) => {
    const U = (s, y) => [s / tw, (y - yb) / th];
    const sides = [
      [[u0, v1], [u1, v1]], [[u1, v1], [u1, v0]], [[u1, v0], [u0, v0]], [[u0, v0], [u0, v1]],   // south, east, north, west
    ];
    let run = 0;
    for (const [[ax, az], [bx, bz]] of sides) {
      const len = Math.hypot(bx - ax, bz - az);
      quad(side, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], U(run, y0), U(run + len, y0), U(run + len, y1), U(run, y1));
      run += len;
    }
    if (top) quad(top, [u0, y1, v1], [u1, y1, v1], [u1, y1, v0], [u0, y1, v0], [u0 / 10, v1 / 10], [u1 / 10, v1 / 10], [u1 / 10, v0 / 10], [u0 / 10, v0 / 10]);
    if (bottom) quad(bottom, [u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1], [0, 0], [1, 0], [1, 1], [0, 1]);
  };

  // Podium: the glazed ground floor (set in 0.6 m), then the garage levels behind the fin screen, and the roof deck
  box(P.u0 + 0.6, P.u1 - 0.6, 0, L1, P.v0 + 0.6, P.v1 - 0.6, M.lobby, null);
  box(P.u0, P.u1, L1 - 0.4, L1, P.v0, P.v1, M.concrete, null, M.concrete);              // the slab edge over the storefronts
  box(P.u0, P.u1, L1, PODIUM, P.v0, P.v1, M.fins, M.deck, null, 12, PODIUM - L1, L1);
  // Planters on the podium roof, north and south of the tower (assumed)
  for (const [v0, v1] of [[P.v0 + 1.5, P.v0 + 3.0], [P.v1 - 3.0, P.v1 - 1.5]]) for (const [u0, u1] of [[-28, -6], [6, 28]]) box(u0, u1, PODIUM, PODIUM + 0.7, v0, v1, M.concrete, M.green);
  // The tower, with the soffit under its cantilevers
  box(T.u0, T.u1, PODIUM, ROOF, T.v0, T.v1, M.facade, M.roof, M.soffit, 16 * 1.52, 8 * FLOOR, PODIUM);
  box(T.u0 - 0.15, T.u1 + 0.15, ROOF, ROOF + 1.1, T.v0 - 0.15, T.v1 + 0.15, M.facade, null, null, 16 * 1.52, 8 * FLOOR, PODIUM - 1.1);  // parapet glass rail
  // Columns under the cantilevers, five a side at each end
  for (const u of [T.u0 + 2.4, T.u1 - 2.4]) for (const v of [-13.5, -6.75, 0, 6.75, 13.5]) box(u - 0.45, u + 0.45, 0, PODIUM, v - 0.45, v + 0.45, M.concrete, null);
  // The mechanical screen and the overrun
  box(-30, 36, ROOF, MECH, -9, 9, M.mech, M.roof);
  box(28, 34, MECH, MECH + 2.6, -4, 4, M.mech, M.roof);

  const group = new THREE.Group();
  group.name = "wells-1010";
  let tris = 0;
  for (const [m, B] of bins) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(B.uv, 2));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, m);
    mesh.name = m.name; mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    tris += B.p.length / 9;
  }
  const [ox, oz] = toLocal(origin)(WELLS_1010_CENTRE);
  group.position.set(ox, 0, oz);
  group.rotation.y = ROT;
  group.userData = { triangles: tris, materials: bins.size };
  return group;
}
