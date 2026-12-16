/*
 * The Field Museum of Natural History, 1400 S DuSable Lake Shore Dr, on the Museum Campus north of Soldier Field.
 * Designed by D. H. Burnham & Co. (Daniel Burnham, d. 1912; Pierce Anderson), carried on by Graham, Burnham & Co. and
 * then Graham, Anderson, Probst & White; opened in 1921. Made for Chicago Cityscape's Real-Time Development Map;
 * standalone, not in the film. A long white Georgia-marble Beaux-Arts block in the Greek Ionic manner: a low plinth, a
 * giant Ionic colonnade standing in front of two rows of windows on every wing, a deep entablature and cornice; four
 * corner pavilions with two columns on each face and low pediments facing north and south; a central pavilion on the
 * north and south fronts with a six-column Ionic portico between two solid piers, a tall attic, and the pediment that is
 * the gable end of Stanley Field Hall's long raised roof (a gable with a skylight strip down its ridge). Raised attic
 * blocks and rooftop units on the wing roofs; the low east entrance block; the north terrace along the front, the
 * forecourts and the grand stairs north and south (portico stairs, forecourt, lower stairs). No lawns, no parking.
 *
 * Coordinates: local metres, x east, y up, z south, about FIELD_MUSEUM_CENTRE; correct for any origin. y = 0 is the
 * ground grade round the building, 186.6 m NAVD88. The building is turned 1.1 degrees clockwise from true north (fit to
 * the OSM outline); it is built in that frame (u east, w south, about the centre) and turned to fit.
 *
 * MEASURED
 *   - Footprint, OSM way 24825537 (Field Museum), in the building frame: main walls u -107.3 to 107.4 (214.7 m) by
 *     w -47.8 to 47.3; corner pavilions about 2.4 m proud (w +-50.0); central pavilions to w +-60.5 for u +-28.5; the
 *     porticos u +-18 to w +-68; the east entrance block u 107 to 132, w -12 to 11.
 *   - Heights, 2022 Cook County LiDAR (ISGS DSM and DTM; refs/lidar-*.csv, three sections). Ground: 186.3-186.6 m
 *     west and south, 187.0 east, so y = 0 at 186.6. North terrace 188.3-188.5 (+1.7..1.8) from the wall to w -66;
 *     the forecourts +1.8 to w +-92, grade by w +-99; portico floors at 191.0 (+4.4), their stairs 11 m deep. Wing
 *     walls' tops 209.0-209.2 (+22.5); Stanley Field Hall eaves 214.5 (+27.9), ridge 217.6-217.9 (+31.1) running
 *     north-south over the whole depth to the portico fronts, about 34 m wide; raised wing blocks 212.1 (+25.5, west)
 *     and 212.6 (+26.0, east); light courts' floors 205.4 (+18.8, narrow, not drawn); east entrance block 190.7-192.4
 *     (+4.1..5.8).
 * ASSUMED (from the Commons photos in refs/; see field-museum.md)
 *   - Facade divisions: plinth 1.9 m, giant columns 1.3 m across to 15.7 m, entablature and attic to 22.4 m with a
 *     cornice at 20.6-21.4 m; the colonnade 1 m in front of the wall; 13 columns on each wing (4.6-4.8 m bays), two
 *     rows of windows behind; corner pavilions 18.4 m square and 23.2 m high with pediments to 25.6 m.
 *   - Porticos: six columns 1.7 m across, from the floor (+4.4) to 18.7 m, between piers 2.2 m wide; entablature and
 *     attic to 27.7 m; the loggia 7.5 m deep. Raised attic blocks' plans, a brick penthouse on the west wing, rooftop
 *     units (seeded), the skylight strip 12 m wide.
 *
 *   - Facade detail (refined 2026-12-15 from refs/commons-field-museum-facade-diesterheft-2007.jpg and the drone
 *     photo): Ionic columns with 20 flutes and a 14% taper, Attic bases on square plinths, capitals with volutes (a
 *     spiral texture), echinus and abacus; wing entablatures as two fasciae, a frieze with small square windows
 *     (assumed: seen on the pavilion attics, placed in the wing friezes), a dentil course, a corona overhanging
 *     0.85 m, cyma and parapet; the portico's three fasciae, frieze, dentils, 1 m corona, a seven-panel attic, the
 *     pediment's horizontal and raking cornices with the tympanum 0.6 m back; the portico's back wall with pilasters,
 *     three bronze doors and two windows below, five tall windows above, a coffered ceiling of beams; window
 *     aedicules (pilasters, apron, cornice, small pediment, a plain panel above: the caryatids and reliefs are
 *     artwork, left out); windows set 0.39 m back in 0.45 m reveals, with frames, sills, mullions and transoms;
 *     the plinth as base course, die and cap; corner piers on the pavilions; stairs with shaded risers and stepped
 *     cheek walls. All of these sizes are assumed from the photos.
 *   - Baked shading and wear (no shadow maps on the Dev Map): vertex colours darken soffits, the loggias behind the
 *     colonnades and the portico (tone 0.56-0.64), window reveals and heads, the risers; a grey-tan grime gradient
 *     from each wall's ground line (about 2 m) and a soot line with a wash under every cornice. The 1024 px marble
 *     texture (8 m tile) has 0.8 m courses of seeded blocks in slightly different warm whites, faint veins, joints
 *     and soot and water streaks. Sill streaks and inside-corner occlusion above the base are not baked.
 *
 * Sources: model-library/field-museum/field-museum.md. Counts are on the group as userData.counts (and in
 * field-museum.json): 46,844 triangles (1,122 instances), 12 materials, 3 canvas textures (marble 1024 px, dentils
 * and volutes 256 px). Without a DOM (Node) the textures are skipped and the materials fall back to plain colours, so
 * refs/check.mjs still builds it, exports the GLB (untextured, vertex colours kept) and loads it back.
 */
export const FIELD_MUSEUM_CENTRE = [-87.61704, 41.86621];
// [west, south, east, north]: the building, its terraces, forecourts and stairs
export const FIELD_MUSEUM_BBOX = [-87.61838, 41.8653, -87.61541, 41.86715];
export const FIELD_MUSEUM_GROUND_NAVD88 = 186.6;

const TH = 1.1 * Math.PI / 180;
const KZ = 111070;
const kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
// The building frame (u east, w south) to local x, z about the centre
const B = (u, w) => [u * Math.cos(TH) + w * Math.sin(TH), -u * Math.sin(TH) + w * Math.cos(TH)];
// Where FIELD_MUSEUM_CENTRE sits in the local metres of `origin`
function shift(origin) {
  const [lon0, lat0] = origin;
  return [(FIELD_MUSEUM_CENTRE[0] - lon0) * kx(lat0), (lat0 - FIELD_MUSEUM_CENTRE[1]) * KZ];
}

// OSM way 24825537 (2026-12-16), lon, lat pairs, not closed
const OSM_MUSEUM = [
  -87.6183455, 41.8666475, -87.6182309, 41.8666491, -87.6181162, 41.8666506, -87.6181155, 41.866625, -87.6180855, 41.8666255,
  -87.6176255, 41.8666324, -87.6174367, 41.8666352, -87.6174194, 41.8666351, -87.6173984, 41.8666349, -87.617399, 41.8666573,
  -87.6174013, 41.866736, -87.617402, 41.8667607, -87.6172774, 41.8667627, -87.6172768, 41.8667795, -87.6172756, 41.8668173,
  -87.61727, 41.8668174, -87.6170593, 41.8668212, -87.6168526, 41.866825, -87.6168419, 41.8668252, -87.6168406, 41.8667829,
  -87.6168401, 41.866768, -87.6167138, 41.8667693, -87.6167131, 41.8667458, -87.6167108, 41.8666652, -87.6167102, 41.8666435,
  -87.6166836, 41.866644, -87.615984, 41.8666568, -87.615984, 41.8666795, -87.6157586, 41.8666802, -87.6157438, 41.8663403,
  -87.6157401, 41.8662977, -87.615723, 41.8662985, -87.615723, 41.8663406, -87.6156793, 41.8663412, -87.6156673, 41.8663413,
  -87.6156115, 41.8663421, -87.6156024, 41.8663422, -87.6155878, 41.8663424, -87.6155723, 41.8663426, -87.6155738, 41.8664163,
  -87.6155627, 41.8664171, -87.6155193, 41.8664181, -87.6155198, 41.8663433, -87.6154534, 41.8663433, -87.6154507, 41.8662426,
  -87.6154477, 41.8661322, -87.615518, 41.8661309, -87.615518, 41.8660623, -87.6155547, 41.8660617, -87.6155635, 41.8660617,
  -87.6155653, 41.8661301, -87.6155808, 41.8661298, -87.6155961, 41.8661295, -87.6156036, 41.8661294, -87.6156133, 41.8661292,
  -87.6156358, 41.8661288, -87.6156619, 41.8661284, -87.6156693, 41.8661282, -87.615719, 41.8661274, -87.6157205, 41.8661707,
  -87.6157369, 41.8661704, -87.61573, 41.8657864, -87.6159607, 41.8657824, -87.6159607, 41.8658064, -87.6159817, 41.8658061,
  -87.6159914, 41.8658059, -87.6161775, 41.865803, -87.6164853, 41.8657981, -87.6166778, 41.8657951, -87.6166903, 41.8657949,
  -87.6166892, 41.8657682, -87.6166883, 41.8656651, -87.616813, 41.8656631, -87.6168129, 41.8656012, -87.6168942, 41.8656,
  -87.6170268, 41.8655996, -87.6171738, 41.865597, -87.6172409, 41.8655969, -87.6172428, 41.8656606, -87.6173769, 41.8656566,
  -87.6173790, 41.8657565, -87.6173796, 41.8657824, -87.6176913, 41.8657772, -87.6177442, 41.8657763, -87.6178, 41.8657753,
  -87.6180931, 41.8657704, -87.6180931, 41.8657445, -87.6182084, 41.8657425, -87.6183081, 41.8657407, -87.6183211, 41.8657405,
  -87.6183267, 41.8659798, -87.6183297, 41.8661092, -87.6183319, 41.8662004, -87.6183339, 41.866286,
];

// ---- Plan, in the building frame (metres) ----
const U_WALL = 107.3, W_WALL = 47.5;          // OSM outer line: the front of the colonnade bands
const W_CORE = 45.5, U_CORE = 105.3;          // the wall behind the colonnade
const PAV = { u0: 88.9, u1: 107.3, w0: 31.5, w1: 50.2, top: 23.2, apex: 25.6 };
const CEN = { u: 28.5, w: 60.5, top: 23.2 };  // central pavilions
const POR = { u: 18, w0: 60.5, w1: 68, floor: 4.3, colTop: 18.7, top: 27.7 };
const HALL = { u: 16.5, eave: 17.3, yEave: 27.6, yRidge: 31.1, w: 68.2 };
const Y = { plinth: 1.9, colTop: 15.7, cornice0: 20.6, cornice1: 21.4, attic: 22.4, roof: 22.5 };
const TERRACE = 1.7, FORE = 1.8, SITE_UW = [-108.5, 133.5, -102, 99];

const COL = { marble: 0xe8e1d2, roof: 0xc4c0b6, lead: 0x8e908b, sky: 0x4c5862, glass: 0x3a454e, bronze: 0x4a4236,
  brick: 0x8a5c49, mech: 0x9a9b96, paving: 0xcfc8b8, stair: 0xdcd6c8 };
// The giant order's bays: the six portico columns' u, and the window kinds [width, height, options]
const PCOLS = [-13.75, -8.25, -2.75, 2.75, 8.25, 13.75];
const KINDS = {
  lo: [2.2, 4.2, {}], up: [2.4, 5.2, {}], pav: [2.2, 10, { rows: 3 }], att: [1.0, 0.8, { fw: 0.18, fd: 0.22, hh: 0.22, mull: false }],
  aed: [2.0, 3.6, {}], por: [2.6, 7.0, { rows: 2 }], porLo: [2.6, 4.8, {}], door: [2.6, 4.8, { door: true }],
};

export function buildFieldMuseum({ THREE, origin = FIELD_MUSEUM_CENTRE, terraces = true, rooftop = true } = {}) {
  // ---- Materials: one per look; the marble, dentil and volute looks are canvas textures when there is a DOM ----
  const tMarble = canvasTex(THREE, 1024, marbleTex), tDentil = canvasTex(THREE, 256, dentilTex), tVolute = canvasTex(THREE, 256, voluteTex);
  const mats = {};
  const M = (k, color, map, o = {}) => {
    mats[k] = new THREE.MeshStandardMaterial({ color: map ? 0xffffff : color, map: map || null, roughness: 0.85, metalness: 0, vertexColors: true, ...o });
    mats[k].name = `field-museum-${k}`;
  };
  M('marble', COL.marble, tMarble); M('dentil', 0xd9d2c3, tDentil); M('volute', COL.marble, tVolute);
  M('roof', COL.roof); M('lead', COL.lead); M('sky', COL.sky, null, { roughness: 0.55, metalness: 0.1 });
  M('glass', COL.glass, null, { roughness: 0.5, metalness: 0.1 }); M('bronze', COL.bronze, null, { roughness: 0.6, metalness: 0.2 });
  M('brick', COL.brick); M('mech', COL.mech); M('paving', COL.paving); M('stair', COL.stair);

  /*
   * Baked shading (the Development Map has no shadow maps): every piece gets vertex colours from finish(): soffits
   * (faces looking down) darkened, a tone for recesses (the loggias behind the colonnades, the portico's back wall),
   * a warm grey-tan grime gradient up from its ground line `gl` (splash zone and base occlusion), and a soot line and
   * wash running down from each cornice in `drip`. Boxes get extra vertex rows at those heights so the gradients show.
   * UVs are world metres in the building frame (one marble tile = 8 m), so the coursing lines up across pieces.
   */
  const finish = (g, o = {}) => {
    const p = g.attributes.position.array, n = g.attributes.normal.array, cnt = p.length / 3, tile = o.tile ?? 8;
    const uv = o.keepUV ? null : new Float32Array(cnt * 2), col = new Float32Array(cnt * 3);
    for (let i = 0; i < cnt; i++) {
      const x = p[3 * i], y = p[3 * i + 1], z = p[3 * i + 2], nx = n[3 * i], ny = n[3 * i + 1], nz = n[3 * i + 2];
      if (uv) {
        const [a, b] = Math.abs(ny) > 0.7 ? [x, z] : Math.abs(nx) > Math.abs(nz) ? [z, y] : [x, y];
        uv[2 * i] = a / tile; uv[2 * i + 1] = b / tile;
      }
      col.set(shadeAt(y, ny, nx, o), 3 * i);
    }
    if (uv) g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  };
  const prep = (g) => { if (g.index) g = g.toNonIndexed(); if (!g.attributes.normal) g.computeVertexNormals(); return g; };
  const parts = {};
  const add = (k, g, o = {}) => (parts[k] ||= []).push(finish(prep(g), o));
  // A box as a triangle soup, with extra rows of vertices at `levels`; `skip` leaves out faces: b(ottom), k (back, -w)
  const boxG = (u0, u1, y0, y1, w0, w1, levels = [], skip = '') => {
    const ys = [y0, ...levels.filter((y) => y > y0 + 0.05 && y < y1 - 0.05).sort((a, b) => a - b), y1];
    const pos = [], nor = [];
    const quad = (a, b, c, d, nn) => { pos.push(...a, ...b, ...c, ...a, ...c, ...d); for (let i = 0; i < 6; i++) nor.push(...nn); };
    for (let i = 0; i < ys.length - 1; i++) {
      const ya = ys[i], yb = ys[i + 1];
      quad([u0, ya, w1], [u1, ya, w1], [u1, yb, w1], [u0, yb, w1], [0, 0, 1]);
      if (!skip.includes('k')) quad([u1, ya, w0], [u0, ya, w0], [u0, yb, w0], [u1, yb, w0], [0, 0, -1]);
      quad([u1, ya, w1], [u1, ya, w0], [u1, yb, w0], [u1, yb, w1], [1, 0, 0]);
      quad([u0, ya, w0], [u0, ya, w1], [u0, yb, w1], [u0, yb, w0], [-1, 0, 0]);
    }
    quad([u0, y1, w1], [u1, y1, w1], [u1, y1, w0], [u0, y1, w0], [0, 1, 0]);
    if (!skip.includes('b')) quad([u0, y0, w0], [u1, y0, w0], [u1, y0, w1], [u0, y0, w1], [0, -1, 0]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    return g;
  };
  const levelsOf = (o) => {
    const L = [];
    if (o.gl !== undefined) L.push(o.gl + 0.3, o.gl + 0.9, o.gl + 2.0);
    for (const d of o.drip || []) L.push(d - 0.2, d - 0.8, d - 2.2, d - 5);
    return L;
  };
  const box = (k, u0, u1, y0, y1, w0, w1, o = {}) => add(k, boxG(u0, u1, y0, y1, w0, w1, levelsOf(o)), o);
  // d0..d1 measured outward from the centre line on the south (s = 1) or north (s = -1) side
  const span = (s, d0, d1) => (s > 0 ? [d0, d1] : [-d1, -d0]);
  const quad4 = (fn) => { for (const su of [1, -1]) for (const sw of [1, -1]) fn(su, sw); };
  // A closed convex triangle soup; each face turned to face away from the solid's centre `c`
  const solid = (k, tris, c, o) => {
    const pos = [];
    const v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), m = new THREE.Vector3();
    for (const [p, q, r] of tris) {
      a.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
      b.set(r[0] - p[0], r[1] - p[1], r[2] - p[2]);
      v.crossVectors(a, b);
      m.set((p[0] + q[0] + r[0]) / 3 - c[0], (p[1] + q[1] + r[1]) / 3 - c[1], (p[2] + q[2] + r[2]) / 3 - c[2]);
      pos.push(...(v.dot(m) >= 0 ? [...p, ...q, ...r] : [...p, ...r, ...q]));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    add(k, g, o);
  };
  // A gable prism, ridge along w at u = (u0 + u1) / 2: a pediment's tympanum and roof
  const gable = (k, u0, u1, w0, w1, yb, yr, o = {}) => {
    const um = (u0 + u1) / 2;
    const A = [u0, yb, w0], Bq = [u1, yb, w0], C = [um, yr, w0], D = [u0, yb, w1], E = [u1, yb, w1], F = [um, yr, w1];
    solid(k, [[A, Bq, C], [D, E, F], [A, C, F], [A, F, D], [Bq, E, F], [Bq, F, C], [A, D, E], [A, E, Bq]],
      [um, (yb * 2 + yr) / 3, (w0 + w1) / 2], o);
  };
  // A raking cornice: a slab t thick whose underside runs from (uA, yA) to (uB, yB), from w0 to w1
  const rake = (k, uA, yA, uB, yB, t, w0, w1, o = {}) => {
    const c = [[uA, yA, w0], [uB, yB, w0], [uB, yB + t, w0], [uA, yA + t, w0], [uA, yA, w1], [uB, yB, w1], [uB, yB + t, w1], [uA, yA + t, w1]];
    const q = (a, b, cc, d) => [[c[a], c[b], c[cc]], [c[a], c[cc], c[d]]];
    const ctr = [0, 1, 2].map((j) => c.reduce((s, p) => s + p[j], 0) / 8);
    solid(k, [...q(0, 1, 2, 3), ...q(4, 5, 6, 7), ...q(0, 1, 5, 4), ...q(3, 2, 6, 7), ...q(0, 3, 7, 4), ...q(1, 2, 6, 5)], ctr, o);
  };
  // Stairs going south from wt (top yt) to yb, n risers, tread t, u +-hw; risers shaded darker than the treads
  const stairs = (k, hw, wt, yt, yb, n, t, s) => {
    const g = new THREE.ExtrudeGeometry(stepShape(THREE, wt, yt, yb, n, t), { depth: 2 * hw, bevelEnabled: false });
    g.rotateY(-Math.PI / 2);
    g.translate(hw, 0, 0);
    if (s < 0) g.rotateY(Math.PI);
    add(k, g, { riser: 0.74, tile: 4 });
  };

  // ---- Main block: the wall behind the colonnades, in the loggias' shade, and the roof slab ----
  box('marble', -U_CORE, U_CORE, 0, Y.roof - 0.2, -W_CORE, W_CORE, { tone: 0.64, gl: 1.95, drip: [15.65] });
  box('roof', -U_CORE - 0.1, U_CORE + 0.1, Y.roof - 0.3, Y.roof, -W_CORE - 0.1, W_CORE + 0.1);
  /*
   * The colonnade bands of one front, as offsets from its wall line `core`: the plinth (base course, die, cap), the
   * architrave's two fasciae, the frieze (set back), a dentil course, the corona (0.85 m overhang; its soffit and the
   * soot line it casts on the frieze are baked), the cyma, the parapet and its cap.
   */
  const bands = (ns, s, a0, a1, core, gl) => {
    // (the dentil course stops 6 cm short of the others' ends, inside the pavilions, so their end faces don't meet)
    const b = (k, y0, y1, e0, e1, o = {}) => {
      const c = k === 'dentil' ? 0.06 : 0;
      return ns ? box(k, a0 + c, a1 - c, y0, y1, ...span(s, core + e0, core + e1), o)
        : box(k, ...span(s, core + e0, core + e1), y0, y1, a0 + c, a1 - c, o);
    };
    b('marble', -0.3, 0.6, -0.1, 2.2, { gl });
    b('marble', 0.55, 1.75, -0.1, 2.0, { gl });
    b('marble', 1.7, 1.95, -0.1, 2.12);
    b('marble', 15.65, 16.35, -0.1, 1.95, { drip: [20.35] });
    b('marble', 16.3, 16.95, -0.1, 2.03, { drip: [20.35] });
    b('marble', 16.9, 20.1, -0.1, 1.9, { drip: [20.35] });
    b('dentil', 20.05, 20.4, 0.3, 2.22, { tile: 0.5 });
    b('marble', 20.35, 21.2, -0.1, 2.75);
    b('marble', 21.15, 21.45, -0.1, 2.6);
    b('marble', 21.4, 22.4, -0.1, 1.85, { drip: [22.6] });
    b('marble', 22.35, 22.6, -0.1, 1.95);
  };
  for (const s of [1, -1]) {
    bands(true, s, -PAV.u0 - 0.1, PAV.u0 + 0.1, W_CORE, s < 0 ? TERRACE : 0);
    bands(false, s, -PAV.w0 - 0.1, PAV.w0 + 0.1, U_CORE, 0);
  }

  // ---- Corner pavilions: plinth, entablature rings, corner piers, pediments with raking cornices ----
  quad4((su, sw) => {
    const [u0, u1] = su > 0 ? [PAV.u0, PAV.u1] : [-PAV.u1, -PAV.u0];
    const [w0, w1] = sw > 0 ? [PAV.w0, PAV.w1] : [-PAV.w1, -PAV.w0];
    box('marble', u0, u1, -0.5, PAV.top, w0, w1, { gl: 0, drip: [21.2, 15.65] });
    const R = (k, y0, y1, e, o = {}) => box(k, u0 - e, u1 + e, y0, y1, w0 - e, w1 + e, o);
    R('marble', -0.35, 0.6, 0.2, { gl: 0 }); R('marble', 0.55, 1.75, 0.08, { gl: 0 }); R('marble', 1.7, 1.95, 0.16);
    R('marble', 15.65, 16.35, 0.08, { drip: [21.2] }); R('marble', 16.3, 16.95, 0.14, { drip: [21.2] });
    R('dentil', 20.85, 21.25, 0.3, { tile: 0.5 }); R('marble', 21.2, 22.0, 0.85); R('marble', 21.95, 22.25, 0.7);
    const uo = su > 0 ? u1 : u0, ui = su > 0 ? u0 : u1, wo = sw > 0 ? w1 : w0, wi = sw > 0 ? w0 : w1;
    for (const [cu, cw] of [[uo, wo], [ui, wo], [uo, wi]]) {
      const pu = cu === u1 ? [cu - 1.2, cu + 0.25] : [cu - 0.25, cu + 1.2], pw = cw === w1 ? [cw - 1.2, cw + 0.25] : [cw - 0.25, cw + 1.2];
      box('marble', ...pu, 1.9, 15.7, ...pw, { drip: [15.65] });
    }
    const uc = (u0 + u1) / 2, slope = (PAV.apex - PAV.top + 0.1) / ((u1 - u0) / 2);
    const [gw0, gw1] = sw > 0 ? [w0, w1 + 0.2] : [w0 - 0.2, w1];
    gable('marble', u0, u1, gw0, gw1, PAV.top - 0.1, PAV.apex, { tone: 0.86 });
    const [rw0, rw1] = sw > 0 ? [w1 - 0.6, w1 + 0.91] : [w0 - 0.91, w0 + 0.6];
    const yL = PAV.top - 0.2 - 0.85 * slope;
    rake('marble', u0 - 0.85, yL, uc, PAV.apex - 0.1, 0.5, rw0, rw1);
    rake('marble', u1 + 0.85, yL, uc, PAV.apex - 0.1, 0.5, rw0, rw1);
  });

  // ---- Central pavilions and porticos, north and south ----
  for (const s of [1, -1]) {
    const D = (d0, d1) => span(s, d0, d1);
    box('marble', -CEN.u, CEN.u, -0.7, CEN.top, ...D(W_CORE - 0.1, CEN.w), { gl: FORE, drip: [21.2] });
    const CP = (k, y0, y1, e, o = {}) => box(k, -CEN.u - e, CEN.u + e, y0, y1, ...D(W_CORE - 0.1, CEN.w + e), o);
    CP('marble', FORE - 0.3, FORE + 1.0, 0.15, { gl: FORE });
    CP('marble', 15.65, 16.35, 0.08, { drip: [21.2] }); CP('marble', 16.3, 16.95, 0.16, { drip: [21.2] });
    box('dentil', -CEN.u - 0.3, CEN.u + 0.3, 20.85, 21.25, ...D(CEN.w - 0.5, CEN.w + 0.3), { tile: 0.5 }); CP('marble', 21.2, 22.0, 0.85); CP('marble', 21.95, 22.25, 0.7);
    // window aedicules either side of the portico: pilasters, apron, cornice and a small pediment; a plain panel above
    for (const su of [1, -1]) {
      const uc = su * 23.2;
      for (const du of [-1, 1]) box('marble', uc + du * 1.6 - (du < 0 ? 0.5 : 0), uc + du * 1.6 + (du > 0 ? 0.5 : 0), 5.6, 10.05,
        ...D(CEN.w - 0.1, CEN.w + 0.5), { drip: [10.0] });
      box('marble', uc - 1.9, uc + 1.9, 4.6, 5.9, ...D(CEN.w - 0.1, CEN.w + 0.3));
      box('marble', uc - 2.45, uc + 2.45, 10.0, 10.45, ...D(CEN.w - 0.1, CEN.w + 0.75));
      gable('marble', uc - 2.3, uc + 2.3, ...D(CEN.w - 0.1, CEN.w + 0.55), 10.4, 11.35, { tone: 0.92 });
      box('marble', uc - 3, uc + 3, 12.3, 12.55, ...D(CEN.w - 0.1, CEN.w + 0.12));
      box('marble', uc - 3, uc + 3, 15.05, 15.3, ...D(CEN.w - 0.1, CEN.w + 0.12));
      for (const du of [-1, 1]) box('marble', uc + du * 2.875 - 0.125, uc + du * 2.875 + 0.125, 12.35, 15.25, ...D(CEN.w - 0.1, CEN.w + 0.12));
    }
    // the portico floor, its back wall (deep shade) with pilasters behind the columns, the coffered ceiling's beams
    box('marble', -POR.u, POR.u, -0.9, POR.floor, ...D(CEN.w - 0.1, POR.w1 + 0.4));
    box('marble', -15.85, 15.85, POR.floor - 0.1, POR.colTop + 0.05, ...D(CEN.w - 0.1, CEN.w + 0.25), { tone: 0.56, gl: POR.floor, drip: [POR.colTop] });
    for (const u of PCOLS) {
      box('marble', u - 0.7, u + 0.7, POR.floor - 0.05, POR.colTop + 0.05, ...D(CEN.w, CEN.w + 0.55), { tone: 0.62, gl: POR.floor, drip: [POR.colTop] });
      box('marble', u - 0.35, u + 0.35, POR.colTop - 0.5, POR.colTop + 0.05, ...D(CEN.w + 0.2, POR.w1 - 0.2), { tone: 0.62 });
    }
    box('marble', -15.9, 15.9, POR.colTop - 0.45, POR.colTop + 0.05, ...D(63.8, 64.5), { tone: 0.62 });
    box('marble', -15.9, 15.9, POR.colTop - 0.45, POR.colTop + 0.05, ...D(CEN.w + 0.2, CEN.w + 0.8), { tone: 0.62 });
    // the piers either side, with bases and capitals
    for (const su of [1, -1]) {
      const [p0, p1] = su > 0 ? [15.8, 18] : [-18, -15.8];
      box('marble', p0, p1, POR.floor - 0.1, POR.colTop + 0.1, ...D(CEN.w - 0.1, POR.w1), { gl: POR.floor, drip: [POR.colTop - 0.8] });
      box('marble', p0 - 0.15, p1 + 0.15, POR.floor - 0.05, POR.floor + 0.6, ...D(CEN.w - 0.1, POR.w1 + 0.15), { gl: POR.floor });
      box('marble', p0 - 0.15, p1 + 0.15, POR.colTop - 0.8, POR.colTop + 0.08, ...D(CEN.w - 0.1, POR.w1 + 0.15));
    }
    // the portico's entablature (three fasciae, frieze, dentils, corona, cyma), the panelled attic, the pediment
    const PE = (k, y0, y1, e, f, o = {}) => box(k, -POR.u - 0.6 - e, POR.u + 0.6 + e, y0, y1, ...D(CEN.w - 0.1, f), o);
    PE('marble', 18.7, 19.25, 0, 68.1, { drip: [21.75] });
    PE('marble', 19.2, 19.75, 0.08, 68.18, { drip: [21.75] });
    PE('marble', 19.7, 20.3, 0.16, 68.26, { drip: [21.75] });
    PE('marble', 20.25, 21.5, -0.1, 68.0, { drip: [21.75] });
    box('dentil', -POR.u - 0.85, POR.u + 0.85, 21.45, 21.8, ...D(67.5, 68.36), { tile: 0.5 });
    PE('marble', 21.75, 22.45, 0.9, 69.0);
    PE('marble', 22.4, 22.7, 0.75, 68.85);
    PE('marble', 22.65, 27.65, -0.05, 68.1, { drip: [27.6] });
    PE('marble', 22.75, 23.15, 0.05, 68.2);
    PE('marble', 26.95, 27.35, 0.05, 68.2);
    box('dentil', -POR.u - 0.85, POR.u + 0.85, 27.3, 27.6, ...D(67.5, 68.4), { tile: 0.5 });
    PE('marble', 27.55, 28.2, 0.95, 68.95);
    for (let i = 0; i <= 7; i++) {
      const u = -POR.u - 0.3 + i * (2 * POR.u + 0.6) / 7;
      box('marble', u - 0.3, u + 0.3, 23.1, 27.0, ...D(CEN.w, 68.28));
    }
    const ridge = HALL.yRidge + 0.35, pslope = (ridge - 28.1) / (POR.u + 0.6);
    gable('marble', -POR.u - 0.6, POR.u + 0.6, ...D(67.95, 68.3), 28.1, ridge, { tone: 0.84 });
    for (const su of [1, -1]) rake('marble', su * 19.55, 28.0 - 0.95 * pslope, 0, ridge - 0.1, 0.7, ...D(67.9, 69.0));
  }

  // ---- Stanley Field Hall: clerestory walls, the gable roof that ends in the portico pediments, the skylight ----
  box('marble', -HALL.u, HALL.u, Y.roof - 0.1, HALL.yEave + 0.1, -CEN.w, CEN.w, { tone: 0.95 });
  gable('lead', -HALL.eave, HALL.eave, -HALL.w, HALL.w, HALL.yEave, HALL.yRidge);
  const ySky = HALL.yEave + (HALL.eave - 6) * (HALL.yRidge - HALL.yEave) / HALL.eave;
  gable('sky', -6, 6, -56, 56, ySky - 0.1, HALL.yRidge + 0.3);

  // ---- Raised attic blocks on the wings ----
  box('roof', -58, -30, Y.roof - 0.1, 25.6, -16.2, 24);
  box('brick', -84, -32, Y.roof - 0.1, 26.0, -26, -16);
  box('roof', 32, 92, Y.roof - 0.1, 26.0, -24, 26);
  box('roof', -84, -62, Y.roof - 0.1, 24.4, 8, 30);
  // ---- East entrance block ----
  box('marble', U_WALL - 0.1, 132.3, -0.5, 4.6, -12.3, 11.2, { gl: 0 });
  box('glass', 132.15, 132.45, 0.3, 3.4, -6, 5, { grad: [0.3, 3.4, 1, 0.6] });

  // ---- Terraces, forecourts, the grand stairs and their cheek walls ----
  if (terraces) {
    box('paving', -95, 95, -1.3, TERRACE, -66, -W_CORE + 0.3);                          // north terrace
    for (const s of [1, -1]) {
      const D = (d0, d1) => span(s, d0, d1);
      box('paving', -32, 32, -1.1, FORE, ...D(CEN.w - 1, 92));                         // forecourt
      stairs('stair', POR.u - 0.5, POR.w1 + 0.4, POR.floor, FORE, 15, 0.7, s);        // portico stairs
      stairs('stair', 30, 92, FORE, 0, 11, 0.6, s);                                     // lower stairs
      for (const su of [1, -1]) {
        const cu = su > 0 ? [17.45, 19.6] : [-19.6, -17.45], lu = su > 0 ? [29.95, 31.3] : [-31.3, -29.95];
        box('marble', ...cu, FORE - 0.3, POR.floor + 1.0, ...D(POR.w1 - 0.5, POR.w1 + 4.4), { gl: FORE });
        box('marble', ...cu, FORE - 0.3, 3.9, ...D(POR.w1 + 4.4, POR.w1 + 7.9), { gl: FORE });
        box('marble', ...cu, FORE - 0.3, 2.9, ...D(POR.w1 + 7.9, POR.w1 + 11.1), { gl: FORE });
        box('marble', ...lu, -0.36, FORE + 0.7, ...D(91.5, 94.5), { gl: 0 });
        box('marble', ...lu, -0.36, 1.0, ...D(94.5, 98.9), { gl: 0 });
      }
    }
  }

  // ---- Merge each material's geometry ----
  const group = new THREE.Group();
  group.name = 'field-museum';
  const frame = new THREE.Group();
  frame.rotation.y = TH;
  const [ox, oz] = shift(origin);
  frame.position.set(ox, 0, oz);
  group.add(frame);
  let tris = 0, instances = 0;
  for (const [k, list] of Object.entries(parts)) {
    const g = mergeSoup(THREE, list);
    tris += g.attributes.position.count / 3;
    const mesh = new THREE.Mesh(g, mats[k]);
    mesh.name = `field-museum-${k}`;
    frame.add(mesh);
  }

  // ---- Repeated parts (InstancedMesh): columns, windows and doors, rooftop units ----
  const cols = [], win = Object.fromEntries(Object.keys(KINDS).map((k) => [k, []]));
  const NS = (s) => (s > 0 ? 0 : Math.PI), EW = (s) => (s > 0 ? Math.PI / 2 : -Math.PI / 2);
  // [u, w, diameter, y0, y1, facing] for columns; [u, w, sill y, facing] for windows (on the wall face, facing out)
  const colRow = (alongU, s, fixed, a0, a1, n) => {
    const p = (a1 - a0) / n, ang = alongU ? NS(s) : EW(s);
    for (let i = 0; i < n; i++) {
      const a = a0 + p * (i + 0.5);
      cols.push(alongU ? [a, s * fixed, 1.3, Y.plinth, Y.colTop, ang] : [s * fixed, a, 1.3, Y.plinth, Y.colTop, ang]);
    }
    for (let i = 1; i < n; i++) {
      const a = a0 + p * i, core = alongU ? [a, s * W_CORE] : [s * U_CORE, a], fr = alongU ? [a, s * (W_CORE + 1.9)] : [s * (U_CORE + 1.9), a];
      win.lo.push([...core, 3.2, ang]); win.up.push([...core, 9.0, ang]); win.att.push([...fr, 18.0, ang]);
    }
  };
  for (const s of [1, -1]) {
    colRow(true, s, 46.5, CEN.u, PAV.u0, 13);
    colRow(true, s, 46.5, -PAV.u0, -CEN.u, 13);
    colRow(false, s, 106.3, -PAV.w0, PAV.w0, 13);
    for (const u of PCOLS) cols.push([u, s * (POR.w1 - 0.9), 1.7, POR.floor, POR.colTop + 0.09, NS(s)]);
    for (const u of [-11, -5.5, 0, 5.5, 11]) {
      (Math.abs(u) < 6 ? win.door : win.porLo).push([u, s * (CEN.w + 0.25), POR.floor + 0.06, NS(s)]);
      win.por.push([u, s * (CEN.w + 0.25), 10.2, NS(s)]);
    }
    for (const su of [1, -1]) win.aed.push([su * 23.2, s * CEN.w, 6.2, NS(s)]);
  }
  // pavilions: two engaged columns on each outer face, a tall window between them
  quad4((su, sw) => {
    const uc = su * (PAV.u0 + PAV.u1) / 2, wc = sw * (PAV.w0 + PAV.w1) / 2;
    cols.push([uc - 3, sw * PAV.w1, 1.3, Y.plinth, Y.colTop, NS(sw)], [uc + 3, sw * PAV.w1, 1.3, Y.plinth, Y.colTop, NS(sw)],
      [su * PAV.u1, wc - 3, 1.3, Y.plinth, Y.colTop, EW(su)], [su * PAV.u1, wc + 3, 1.3, Y.plinth, Y.colTop, EW(su)]);
    win.pav.push([uc, sw * PAV.w1, 4.0, NS(sw)], [su * PAV.u1, wc, 4.0, EW(su)]);
  });
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), P3 = new THREE.Vector3(), S3 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
  const inst = (name, geom, mat, list, fn) => {
    if (!list.length || !geom.attributes.position.count) return;
    const im = new THREE.InstancedMesh(geom, mat, list.length);
    list.forEach((it, i) => { fn(it); im.setMatrixAt(i, M4.compose(P3, Q, S3)); });
    im.name = `field-museum-${name}`;
    frame.add(im);
    tris += triCount(geom) * list.length;
    instances += list.length;
  };
  const merged = (list) => mergeSoup(THREE, list);
  // the column: a fluted, tapered shaft (20 flutes), an Attic base on a square plinth, an Ionic capital (echinus,
  // volute bolster, abacus) with its two volutes (a spiral texture on their faces), all for diameter 1
  const shaft = finish(fluteShaft(THREE), { grad: [0, 1, 0.9, 0.97] });
  const lathe = prep(new THREE.LatheGeometry([[0.62, 0.2], [0.65, 0.29], [0.56, 0.38], [0.58, 0.47], [0.5, 0.56]].map(([r, y]) => new THREE.Vector2(r, y)), 8));
  const base = merged([finish(lathe), finish(boxG(-0.68, 0.68, 0, 0.2, -0.68, 0.68, [], 'b'))]);
  const ech = prep(new THREE.CylinderGeometry(0.56, 0.47, 0.2, 8, 1, true)); ech.translate(0, 0.1, 0);
  const cap = merged([finish(ech), finish(boxG(-0.6, 0.6, 0.14, 0.5, -0.42, 0.42)), finish(boxG(-0.66, 0.66, 0.48, 0.62, -0.64, 0.64))]);
  const vols = [-1, 1].map((sx) => {
    const g = prep(new THREE.CylinderGeometry(0.21, 0.21, 0.96, 8));
    g.rotateX(Math.PI / 2); g.translate(sx * 0.6, 0.3, 0);
    const n = g.attributes.normal.array, uv = g.attributes.uv.array;
    for (let i = 0; i < n.length / 3; i++) if (Math.abs(n[3 * i + 2]) < 0.5) { uv[2 * i] = 0.02; uv[2 * i + 1] = 0.02; }
    return finish(g, { keepUV: true });
  });
  const volute = merged(vols);
  const colAt = (u, w, a) => { Q.setFromAxisAngle(UP, a); P3.set(u, 0, w); };
  inst('column-shafts', shaft, mats.marble, cols, ([u, w, d, y0, y1, a]) => { colAt(u, w, a); P3.y = y0 + 0.55 * d; S3.set(d, y1 - y0 - 1.15 * d, d); });
  inst('column-bases', base, mats.marble, cols, ([u, w, d, y0, , a]) => { colAt(u, w, a); P3.y = y0; S3.set(d, d, d); });
  inst('column-capitals', cap, mats.marble, cols, ([u, w, d, , y1, a]) => { colAt(u, w, a); P3.y = y1 - 0.62 * d; S3.set(d, d, d); });
  inst('column-volutes', volute, mats.volute, cols, ([u, w, d, , y1, a]) => { colAt(u, w, a); P3.y = y1 - 0.62 * d; S3.set(d, d, d); });
  /*
   * A window or door unit, facing +w from the wall face at w = 0, sill top at y = 0: jambs and head (the reveal,
   * fd deep, its inner faces and the head's soffit shaded), a projecting sill, the glass (or a bronze door) 6 cm proud
   * of the wall and shaded under the head, and bronze mullions and transoms in front of it.
   */
  const unit = (wd, ht, { fw = 0.35, fd = 0.45, hh = 0.45, mull = true, rows = 1, door = false }) => {
    const hw = wd / 2, m = [], gl = [], br = [];
    for (const sx of [-1, 1]) m.push(finish(boxG(...(sx > 0 ? [hw, hw + fw] : [-hw - fw, -hw]), -0.05, ht + 0.1, 0, fd, [], 'kb'), { sideTone: 0.66 }));
    m.push(finish(boxG(-hw - fw - 0.1, hw + fw + 0.1, ht, ht + hh, 0, fd + 0.08, [], 'k')));
    m.push(finish(boxG(-hw - fw - 0.1, hw + fw + 0.1, -0.25, 0, 0, fd + 0.12, [], 'k')));
    const pg = new THREE.PlaneGeometry(wd + 0.04, ht + 0.04); pg.translate(0, ht / 2, 0.06);
    (door ? br : gl).push(finish(prep(pg), { grad: [0, ht, 1, door ? 0.75 : 0.55] }));
    if (mull || door) {
      br.push(finish(boxG(-0.04, 0.04, 0, ht, 0.04, 0.14, [], 'kb')));
      const ts = door ? [ht * 0.82] : Array.from({ length: rows }, (_, i) => ht * (i + 1) / (rows + 1) + (rows === 1 ? ht * 0.18 : 0));
      for (const y of ts) br.push(finish(boxG(-hw, hw, y - 0.05, y + 0.05, 0.04, 0.12, [], 'kb')));
    }
    return { marble: m.length ? merged(m) : null, glass: gl.length ? merged(gl) : null, bronze: br.length ? merged(br) : null };
  };
  for (const [kind, [wd, ht, o]] of Object.entries(KINDS)) {
    const U = unit(wd, ht, o);
    for (const part of ['marble', 'glass', 'bronze']) if (U[part]) inst(`${kind}-window-${part}`, U[part], mats[part], win[kind], ([u, w, y, a]) => {
      Q.setFromAxisAngle(UP, a); P3.set(u, y, w); S3.set(1, 1, 1);
    });
  }
  if (rooftop) {
    // seeded rooftop units on the raised blocks and the wing roofs: [u0, u1, w0, w1, roof y]
    const zones = [[36, 88, -20, 22, 26.0], [-55, -33, -12, 20, 25.6], [-80, -36, 30, 42, Y.roof], [36, 84, -42, -30, Y.roof]];
    let seed = 1921;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
    const units = [];
    for (const [u0, u1, w0, w1, y] of zones) for (let i = 0; i < 8; i++) {
      units.push([u0 + rnd() * (u1 - u0), w0 + rnd() * (w1 - w0), y, 2 + rnd() * 3, 1.4 + rnd() * 1.2]);
    }
    const cube = finish(boxG(-0.5, 0.5, -0.5, 0.5, -0.5, 0.5), { gl: -0.5 });
    inst('rooftop-units', cube, mats.mech, units, ([u, w, y, l, h]) => { Q.identity(); P3.set(u, y + h / 2 - 0.16, w); S3.set(l, h, 2.2); });
  }
  const textures = [tMarble, tDentil, tVolute].filter(Boolean).length;
  group.userData.counts = { triangles: tris, materials: Object.keys(mats).length, instances, textures };
  group.userData.groundNAVD88 = FIELD_MUSEUM_GROUND_NAVD88;
  return group;
}

// The vertex colour for a point at height y with normal (nx, ny): tone, soffit, riser and reveal shading, base
// grime and cornice soot (see finish() above), as linear RGB
function shadeAt(y, ny, nx, o) {
  let t = o.tone ?? 1;
  if (o.grad) { const [ya, yb, ta, tb] = o.grad, f = Math.min(1, Math.max(0, (y - ya) / (yb - ya))); t *= ta + (tb - ta) * f; }
  const vert = Math.abs(ny) < 0.5;
  if (ny < -0.5) t *= o.soffit ?? 0.6;
  if (vert && o.riser) t *= o.riser;
  if (vert && o.sideTone && Math.abs(nx) > 0.7) t *= o.sideTone;
  let grime = 0, soot = 0;
  if (vert && o.gl !== undefined) { const h = Math.max(0, y - o.gl); grime = 0.24 * Math.exp(-h / 0.55) + 0.07 * Math.exp(-h / 2.2); }
  if (vert) for (const d of o.drip || []) if (y <= d + 0.01) { const h = d - y; soot += 0.15 * Math.exp(-h / 0.3) + 0.06 * Math.exp(-h / 2.5); }
  const lin = (v) => Math.pow(Math.min(1, Math.max(0.04, v)), 2.2);
  return [lin(t * (1 - grime * 0.8 - soot)), lin(t * (1 - grime - soot * 1.02)), lin(t * (1 - grime * 1.3 - soot * 1.06))];
}

// A tapered shaft of diameter 1 at the foot, 0.86 at the top, height 1, with 20 flutes (alternate vertices sunk 8%)
function fluteShaft(THREE) {
  const N = 40, pos = [];
  const ring = (y, R) => Array.from({ length: N }, (_, k) => {
    const a = k / N * Math.PI * 2, r = R * (k % 2 ? 0.92 : 1);
    return [r * Math.sin(a), y, r * Math.cos(a)];
  });
  const lo = ring(0, 0.5), hi = ring(1, 0.43);
  for (let k = 0; k < N; k++) { const j = (k + 1) % N; pos.push(...lo[k], ...lo[j], ...hi[j], ...lo[k], ...hi[j], ...hi[k]); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

// ---- Canvas textures (none without a DOM: the materials fall back to plain colours) ----
function canvasTex(THREE, size, draw) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
// a seeded generator (no Math.random)
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
/*
 * Georgia marble, one tile = 8 by 8 m: ten 0.8 m courses of blocks 1.2-2.6 m long, each a slightly different warm
 * white, with faint mottling and veins, grey-tan joints, and soot and water streaks fading downward.
 */
function marbleTex(g, n) {
  const r = rng(1921), px = n / 8, ch = 0.8 * px;
  g.fillStyle = '#ebe4d5'; g.fillRect(0, 0, n, n);
  const tints = [[226, 219, 204], [240, 234, 222], [230, 225, 215], [236, 229, 214], [233, 226, 210]];
  for (let row = 0; row < 10; row++) {
    let x = -r() * 2 * px;
    while (x < n) {
      const w = (1.2 + r() * 1.4) * px, [tr, tg, tb] = tints[Math.floor(r() * tints.length)], j = (r() - 0.5) * 8;
      g.fillStyle = `rgb(${(tr + j) | 0},${(tg + j) | 0},${(tb + j) | 0})`;
      g.fillRect(x, row * ch, w, ch);
      for (let k = 0; k < 16; k++) {
        g.fillStyle = r() < 0.5 ? 'rgba(150,140,120,0.06)' : 'rgba(255,252,245,0.08)';
        const sz = 3 + r() * 14; g.fillRect(x + r() * w, row * ch + r() * ch, sz, sz * 0.6);
      }
      g.strokeStyle = 'rgba(160,150,135,0.12)'; g.lineWidth = 1; g.beginPath();
      let vx = x + r() * w, vy = row * ch; g.moveTo(vx, vy);
      for (let k = 0; k < 4; k++) { vx += (r() - 0.4) * w * 0.3; vy += ch / 4; g.lineTo(vx, vy); }
      g.stroke();
      g.fillStyle = 'rgba(120,108,90,0.45)'; g.fillRect(x, row * ch, 1.5, ch);
      x += w;
    }
    g.fillStyle = 'rgba(120,108,90,0.5)'; g.fillRect(0, row * ch, n, 1.5);
  }
  for (let k = 0; k < 26; k++) {
    const x = r() * n, y = r() * n, len = (0.6 + r() * 3.5) * px, w = 2 + r() * 9, a = 0.04 + r() * 0.08;
    for (const oy of [y, y - n]) {
      const grd = g.createLinearGradient(0, oy, 0, oy + len);
      grd.addColorStop(0, `rgba(105,96,82,${a})`); grd.addColorStop(1, 'rgba(105,96,82,0)');
      g.fillStyle = grd; g.fillRect(x, oy, w, len);
    }
  }
}
// dentils: one block and its shadowed gap per 0.5 m
function dentilTex(g, n) {
  g.fillStyle = '#e6dfd0'; g.fillRect(0, 0, n, n);
  g.fillStyle = 'rgba(70,62,50,0.6)'; g.fillRect(n * 0.62, 0, n * 0.38, n);
  g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(0, 0, n * 0.08, n);
}
// the Ionic volute: a three-turn spiral to the eye, carved (dark) on the marble
function voluteTex(g, n) {
  g.fillStyle = '#e8e1d2'; g.fillRect(0, 0, n, n);
  g.strokeStyle = 'rgba(80,72,60,0.75)'; g.lineWidth = n * 0.035; g.beginPath();
  for (let t = 0; t <= 1.0001; t += 0.005) {
    const a = t * 6 * Math.PI, rr = n * (0.46 - 0.36 * t), x = n / 2 + rr * Math.cos(a), y = n / 2 + rr * Math.sin(a);
    if (t === 0) g.moveTo(x, y); else g.lineTo(x, y);
  }
  g.stroke();
  g.fillStyle = 'rgba(80,72,60,0.8)'; g.beginPath(); g.arc(n / 2, n / 2, n * 0.07, 0, 7); g.fill();
}

// The stair profile in (w, y): level treads and vertical risers, sunk 0.2 m into the landing at the top and 0.3 m
// into the ground
function stepShape(THREE, wt, yt, yb, n, t) {
  const r = (yt - yb) / n, s = new THREE.Shape();
  s.moveTo(wt - 0.2, -0.3);
  s.lineTo(wt - 0.2, yt - r);
  // the last riser comes down onto the ground (no tread lying in the ground's plane)
  for (let i = 1; i < n; i++) {
    s.lineTo(wt + i * t, yt - i * r);
    s.lineTo(wt + i * t, yt - (i + 1) * r);
  }
  s.lineTo(wt + (n - 1) * t, -0.3);
  s.closePath();
  return s;
}

function triCount(g) { return (g.index ? g.index.count : g.attributes.position.count) / 3; }

// Position, normal, uv and colour, one non-indexed geometry
function mergeSoup(THREE, list) {
  let n = 0;
  for (const g of list) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3);
  let o = 0;
  for (const g of list) {
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    uv.set(g.attributes.uv.array, o * 2);
    col.set(g.attributes.color.array, o * 3);
    o += c;
  }
  const m = new THREE.BufferGeometry();
  m.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  m.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  m.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  m.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return m;
}

// The museum with its terraces and stairs, one closed ring of [x, z] local metres round origin: clears the city
// layer's buildings and trees
export function fieldMuseumSite(origin = FIELD_MUSEUM_CENTRE) {
  const [ox, oz] = shift(origin);
  const [u0, u1, w0, w1] = SITE_UW;
  return [[u0, w0], [u1, w0], [u1, w1], [u0, w1]].map(([u, w]) => B(u, w)).map(([x, z]) => [x + ox, z + oz]);
}

// OSM's museum (way 24825537) as a flat closed ring [x, z, x, z, ...] of local metres round origin, so the map can
// hide the basemap's own building there
export function fieldMuseumBuildingFootprints(origin = FIELD_MUSEUM_CENTRE) {
  const [lon0, lat0] = origin, k = kx(lat0);
  const r = [];
  for (let i = 0; i < OSM_MUSEUM.length; i += 2) r.push([(OSM_MUSEUM[i] - lon0) * k, (lat0 - OSM_MUSEUM[i + 1]) * KZ]);
  return [[...r, r[0]].flatMap(([x, z]) => [x, z])];
}
