/*
 * The Halsted St and Chicago Ave viaducts, Chicago, and the Chicago Ave bridge over the North Branch: the two streets
 * meet on one deck over the railroad spur at Chicago/Halsted (800 N / 800 W), each climbing to it on retained fill, then
 * steel multi-girder spans on open concrete piers. Halsted stays up north of Chicago Ave and crosses the North Branch on
 * its bascule bridge (leaves down), then comes down on fill; Chicago Ave comes down east of the viaduct and crosses the
 * river at street level. Drawn as CDOT is rebuilding them (August 2025 to late 2026 / spring 2027): steel-beam spans on
 * open concrete piers replaced in kind, a concrete parapet with a black steel railing, raised bike lanes on Halsted south
 * of Chicago, red CTA bus lanes on Chicago. Pulled out of the cab-ride film's inline scene (assets/cab-ride.js, "the
 * Halsted St and Chicago Ave viaducts"), standalone for Chicago Cityscape's Development Map; the film keeps its own copy.
 *
 * Coordinates: local metres round CHICAGO_HALSTED_VIADUCTS_CENTRE (the middle of the intersection on the deck), x east,
 * y up, z south; the builder places the group at the centre's offset from `origin`. y = 0 is street grade at the ramps'
 * feet, 180.5 m NAVD88 (CHICAGO_HALSTED_VIADUCTS_GROUND_NAVD88). Every ramp meets y = 0 at its end, so the model sits on a
 * flat map. Nothing is drawn below y = 0 except the Chicago Ave river bridge's fascia (to -1.6, hidden by a flat map).
 *
 * MEASURED (2022 Cook County LiDAR, ISGS DTM and DSM, spring 2022, before the rebuild; refs/chicago-halsted-viaducts/
 * lidar-*.csv and x-*.csv; heights above 180.5 m NAVD88)
 *   - Deck over the railroad: 186.5-186.9 m, so +6.2 at the intersection (the film assumed 8.4). The ground under the
 *     open spans is 179.8-180.9 m (the rail spur's level, about 0.6 m under the ramps' feet).
 *   - Halsted: grade at 41.8938; climbs on fill (DSM = DTM) through Huron (+3.2) and Superior (+4.4) to +5.3 at 41.8958;
 *     open spans from 41.89597 to the south bank (41.8977), deck +6.2 to +6.4; the bascule span +5.7 to +4.7 (water
 *     175.6 m); fill again from the north bank (41.89822) to grade at about 41.8999.
 *   - Chicago: grade at -87.6511 (it climbs from under the UP Harvard Subdivision's bridge, which is not modelled); fill
 *     through Green St (+3.6) to +5.3 at -87.64847; open spans from -87.64835 to -87.64690; fill down to the river
 *     approach; the river bridge's real deck is 183.2 m (+2.7) but is drawn at grade (see ASSUMED).
 *   - Cross streets on the fill: Huron and Superior climb from grade 85-90 m west of Halsted; Green St climbs from grade
 *     at Superior to Chicago Ave (LiDAR along each).
 *   - Widths from LiDAR cross-sections and OSM's walls and sidewalk ways: Halsted 22 m on its south fill, about 24 m on
 *     the spans south of Chicago, 30 m north of Chicago, 22 m on the bascule span (OSM outline 1265027459) and 20.5 m on
 *     its north fill; Chicago 25 m on its west fill, 27.6 m on the spans (CDOT: 91 ft), 25.6 m on its east fill.
 *   - The bascule's bridge house on the south-east corner (OSM 210308730), roof +14.0 (DSM 194.5 m).
 * FROM OSM (2026-12-07, © OpenStreetMap contributors, ODbL): centrelines (Halsted 621300836, 464711479/621625478,
 *   242897403, 621625476/77, 435655127, 621625479-82, 1265027454, 24231504, 624683181, 623095622; Chicago 1184438669,
 *   1545753229, 435655136/37, 56631005, 435655135, 621625475, 435655138, 435655129/31, 56631002, 47304031, 47304033),
 *   the active rail spur under the intersection (1005923193/4, 927810931/30), retaining walls (1274493253, 1274493254,
 *   1265027446/48, 1316043709/13, 1421778817), Huron 466906893, Superior 621625474, Green 1545753230.
 * FROM CDOT (project page; Streetsblog Chicago 2024-06-06; ConstructConnect bid listing): 13 spans of steel multi-girder
 *   beams on open concrete piers, in kind; Halsted six lanes north of Chicago, four general lanes plus a bus lane south;
 *   raised bike lanes Chicago to Ancona; Chicago six lanes with bus lanes Sangamon to Larrabee; the new river bridge is a
 *   tied arch with four lanes (NOT modelled: drawn as a plain girder bridge at grade, as in the film).
 * ASSUMED
 *   - Lane widths 3.1-3.2 m, sidewalk widths (whatever is left), bike lanes 1.7 m at sidewalk level; Halsted's bus lane
 *     south of Huron is not drawn. Parapet 0.4 m wide, 0.7 m tall plus a 0.6 m railing, on both sides of every ramp.
 *   - Slab + girders 1.4 m deep, girders about 2.5 m apart, pier caps 1.0 m deep and 1.4 m wide, columns 1.0 m round,
 *     at most about 7 m apart, none within 3 m of the rail spur; pier positions (even spacing) and colours.
 *   - Chicago Ave's river bridge at grade (y = 0.05, the film's choice; really +2.7), 23 m wide, four lanes.
 *   - The flat map has no ground under the spans lower than y = 0, so the clearance reads 4.8 m, not the real 5.4.
 *   - Street lights every 30 m, signals at the four corners (positions and design assumed).
 *
 * Sources: refs/chicago-halsted-viaducts/SOURCES.md. Counts (refs/chicago-halsted-viaducts/export-glb.mjs): see
 * userData.counts; the figures are in the report and NOTES.md. No surface parking lots in the model.
 */
export const CHICAGO_HALSTED_VIADUCTS_CENTRE = [-87.64776, 41.89640];
export const CHICAGO_HALSTED_VIADUCTS_GROUND_NAVD88 = 180.5;

const C0 = CHICAGO_HALSTED_VIADUCTS_CENTRE, KX = 111320 * Math.cos(C0[1] * Math.PI / 180), KZ = 111070;
const loc = ([lon, lat]) => [(lon - C0[0]) * KX, (C0[1] - lat) * KZ];
const toLL = ([x, z]) => [C0[0] + x / KX, C0[1] - z / KZ];

// ---------- the plan, from OSM and LiDAR (see the header) ----------
const HAL_LINE = [[-87.64770, 41.89385], [-87.64773, 41.89497], [-87.64775, 41.89585], [-87.64775, 41.89640], [-87.64777, 41.89687],
  [-87.64782, 41.89763], [-87.64782, 41.89800], [-87.64786, 41.89841], [-87.64788, 41.89905], [-87.64790, 41.89990]];
const CHI_LINE = [[-87.65110, 41.89634], [-87.64892, 41.89638], [-87.64776, 41.89640], [-87.64680, 41.89642], [-87.64576, 41.89644], [-87.64492, 41.89645]];
// heights above 180.5 m NAVD88, keyed by latitude (Halsted) or longitude (Chicago)
const HAL_Y = [[41.89385, 0], [41.89408, 0.5], [41.89440, 1.5], [41.89480, 2.4], [41.89516, 3.3], [41.89552, 4.2], [41.89579, 5.3], [41.89597, 5.95],
  [41.89620, 6.2], [41.89660, 6.2], [41.89715, 6.4], [41.89759, 6.1], [41.89777, 5.7], [41.89800, 5.2], [41.89822, 4.7], [41.89849, 3.5],
  [41.89885, 2.2], [41.89920, 1.3], [41.89950, 0.6], [41.89975, 0.15], [41.89990, 0]];
const CHI_Y = [[-87.65110, 0], [-87.65052, 0.9], [-87.65003, 2.0], [-87.64955, 2.8], [-87.64907, 3.6], [-87.64871, 4.4], [-87.64847, 5.2],
  [-87.64823, 5.9], [-87.64776, 6.2], [-87.64714, 5.9], [-87.64690, 5.6], [-87.64666, 4.9], [-87.64617, 3.4], [-87.64569, 1.9], [-87.64521, 0.6], [-87.64492, 0]];
// cross-sections: [key, left edge, right edge, curb (half the roadway), bike lane], lats from the centreline (left = west
// on Halsted, north on Chicago). Halsted steps at Chicago Ave (inside the intersection, where nothing shows it)
const HAL_X = [[41.89385, -9.8, 12.3, 7.75, 1.7], [41.89585, -9.8, 12.3, 7.75, 1.7], [41.89600, -10.5, 13.5, 7.75, 1.7], [41.896399, -10.5, 13.5, 7.75, 1.7],
  [41.896401, -14.5, 15.5, 9.6, 0], [41.89740, -14.5, 15.5, 9.6, 0], [41.89768, -11.4, 10.6, 6.4, 0], [41.89822, -11.4, 10.6, 6.4, 0], [41.89860, -10, 10.5, 6.4, 0], [41.89990, -10, 10.5, 6.4, 0]];
const CHI_X = [[-87.65110, -13, 12, 9.6, 0], [-87.64847, -13, 12, 9.6, 0], [-87.64823, -13.8, 13.8, 9.6, 0], [-87.64690, -13.8, 13.8, 9.6, 0], [-87.64640, -13.8, 11.8, 9.6, 0], [-87.64492, -13.8, 11.8, 9.6, 0]];
// open spans (key ranges); between them retained fill. Halsted's river: no piers between the banks
const HAL_OPEN = [41.89597, 41.89822], HAL_RIVER = [41.89770, 41.89816], CHI_OPEN = [-87.64835, -87.64690];
// the cross streets on the fill: line (from the main street's edge outward), heights keyed by the axis that changes
const STUBS = [
  { name: "Huron", main: "H", side: -1, line: [[-87.647843, 41.89516], [-87.64880, 41.89514]], key: 0, y: [[-87.64815, 2.1], [-87.64844, 0.9], [-87.64863, 0.3], [-87.64880, 0]], half: 6.5, curb: 4 },
  { name: "Superior", main: "H", side: -1, line: [[-87.647843, 41.89557], [-87.64881, 41.89554]], key: 0, y: [[-87.64814, 2.8], [-87.64843, 1.6], [-87.64862, 0.7], [-87.64881, 0]], half: 6.5, curb: 4 },
  { name: "Green", main: "C", side: 1, line: [[-87.64895, 41.896285], [-87.64895, 41.89558]], key: 1, y: [[41.89616, 2.9], [41.89601, 2.2], [41.89587, 1.4], [41.89572, 0.6], [41.89558, 0]], half: 6, curb: 4 }];
// the Chicago Ave bridge over the North Branch, bank to bank
const RIVER_BRIDGE = { line: [[-87.64455, 41.89646], [-87.64385, 41.89647]], half: 11.5, curb: 6.4 };
// the rail spur under the intersection (OSM 1005923193/4, 927810931, 927810930's first stretch)
const SPUR = [[-87.64740, 41.89568], [-87.64758, 41.89588], [-87.64781, 41.89612], [-87.64790, 41.89622], [-87.64825, 41.89654], [-87.64870, 41.89690]].map(loc);
// the Halsted bridge's house (OSM 210308730), a ring [lon, lat]
const HOUSE = [[-87.64770, 41.89773], [-87.64770, 41.89777], [-87.64764, 41.89778], [-87.64764, 41.89773]];
const HOUSE_TOP = 14.0;

// ---------- street geometry ----------
const lerpTab = (tab, k, cols) => {                           // a table [[key, ...values]] at key k (keys ascending or descending)
  const asc = tab[tab.length - 1][0] > tab[0][0], before = (a, b) => asc ? a <= b : a >= b;
  if (before(k, tab[0][0])) return tab[0].slice(1, cols + 1);
  for (let i = 1; i < tab.length; i++) if (before(k, tab[i][0])) {
    const t = (k - tab[i - 1][0]) / (tab[i][0] - tab[i - 1][0]);
    return tab[i].slice(1, cols + 1).map((v, j) => tab[i - 1][j + 1] + (v - tab[i - 1][j + 1]) * t);
  }
  return tab[tab.length - 1].slice(1, cols + 1);
};
function polyline(ll) {
  const p = ll.map(loc), cum = [0];
  for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
  const len = cum[cum.length - 1];
  const seg = (s) => { let i = 1; while (i < p.length - 1 && s > cum[i]) i++; return i; };
  const at = (s) => { const i = seg(s), t = (s - cum[i - 1]) / (cum[i] - cum[i - 1]); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; };
  const dir = (s) => { const a = at(Math.max(0, s - 2)), b = at(Math.min(len, s + 2)), m = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / m, (b[1] - a[1]) / m]; };
  const sOf = (x, z) => {                                     // the nearest point's s
    let best = Infinity, bs = 0;
    for (let i = 1; i < p.length; i++) {
      const ax = p[i - 1][0], az = p[i - 1][1], dx = p[i][0] - ax, dz = p[i][1] - az, L2 = dx * dx + dz * dz;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2)), d = Math.hypot(ax + dx * t - x, az + dz * t - z);
      if (d < best) { best = d; bs = cum[i - 1] + t * Math.sqrt(L2); }
    }
    return bs;
  };
  // a point `lat` metres right of the line at s (right of the direction of travel: east on Halsted, south on Chicago)
  const P = (s, lat) => { const [x, z] = at(s), [dx, dz] = dir(s); return [x - dz * lat, z + dx * lat]; };
  return { len, at, dir, sOf, P };
}
// a street: its line, heights, cross-sections, each turned from keys into s
function street(line, yTab, xTab, keyIsLat) {
  const pl = polyline(line), ref = line[0];
  const sKey = (k) => pl.sOf(...loc(keyIsLat ? [ref[0], k] : [k, ref[1]]));
  const ys = yTab.map(([k, y]) => [sKey(k), y]), xs = xTab.map(([k, ...v]) => [sKey(k), ...v]);
  const st = { ...pl, sKey, y: (s) => lerpTab(ys, s, 1)[0] };
  st.x = (s) => lerpTab(xs, s, 4);                            // [left, right, curb, bike]
  st.left = (s) => st.x(s)[0]; st.right = (s) => st.x(s)[1];
  st.mid = (s) => (st.x(s)[0] + st.x(s)[1]) / 2; st.curb = (s) => st.x(s)[2]; st.bike = (s) => st.x(s)[3];
  return st;
}

// ---------- exports for the map ----------
const H0 = street(HAL_LINE, HAL_Y, HAL_X, true), C1 = street(CHI_LINE, CHI_Y, CHI_X, false);
const outline = (st, s0, s1, step = 10) => {
  const L = [], R = [];
  for (let s = s0; ; s = Math.min(s + step, s1)) { L.push(st.P(s, st.left(s))); R.push(st.P(s, st.right(s))); if (s >= s1) break; }
  return [...L, ...R.reverse()];
};
const stubPl = STUBS.map((k) => polyline(k.line));
const SITE = (() => {
  const rb = polyline(RIVER_BRIDGE.line), rbRing = [rb.P(0, -RIVER_BRIDGE.half), rb.P(rb.len, -RIVER_BRIDGE.half), rb.P(rb.len, RIVER_BRIDGE.half), rb.P(0, RIVER_BRIDGE.half)];
  return [outline(H0, 0, H0.len), outline(C1, 0, C1.len),
    ...STUBS.map((k, i) => { const p = stubPl[i]; return [p.P(0, -k.half), p.P(p.len, -k.half), p.P(p.len, k.half), p.P(0, k.half)]; }), rbRing, HOUSE.map(loc)];
})();
const offset = (origin) => { const k = 111320 * Math.cos(origin[1] * Math.PI / 180); return [(C0[0] - origin[0]) * k, (origin[1] - C0[1]) * KZ]; };
const ring = (poly, origin) => { const [ox, oz] = offset(origin); const r = poly.flatMap(([x, z]) => [x + ox, z + oz]); return [...r, r[0], r[1]]; };
// The footprint (both decks and their ramps, the three cross-street ramps, the river bridge, the bridge house) as closed
// rings of local metres [x, z, ...] round origin: cut the flat street and clear the city layer's boxes and trees inside
export function chicagoHalstedViaductsSite(origin = CHICAGO_HALSTED_VIADUCTS_CENTRE) { return SITE.map((p) => ring(p, origin)); }
export const CHICAGO_HALSTED_VIADUCTS_BBOX = (() => {         // [W, S, E, N]
  const ll = SITE.flat().map(toLL), lo = ll.map((p) => p[0]), la = ll.map((p) => p[1]);
  return [Math.min(...lo), Math.min(...la), Math.max(...lo), Math.max(...la)].map((v) => +v.toFixed(6));
})();
// The buildings this replaces on a basemap: the Halsted bridge's house (OSM 210308730), as one closed ring round origin.
// No other basemap building overlaps the decks (734 N Halsted and 825 W Chicago touch their edges)
export function chicagoHalstedViaductsBuildingFootprints(origin = CHICAGO_HALSTED_VIADUCTS_CENTRE) { return [ring(HOUSE.map(loc), origin)]; }

// ---------- the model ----------
export function buildChicagoHalstedViaducts({ THREE, origin = CHICAGO_HALSTED_VIADUCTS_CENTRE, lights = true, signals = true } = {}) {
  const H = street(HAL_LINE, HAL_Y, HAL_X, true), C = street(CHI_LINE, CHI_Y, CHI_X, false);
  const SLAB = 0.28, DEPTH = 1.4, PAR_W = 0.4, PAR_H = 0.7, CURB = 0.15, RAIL = 0.6, BAND = SLAB + CURB + PAR_H;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const hash = (n) => { const x = Math.sin(n * 74.7 + 13.9) * 43758.5453; return x - Math.floor(x); };
  const F = (v, s) => typeof v === "function" ? v(s) : v;

  // everything is gathered by material and drawn as one mesh each
  const batches = new Map();
  const bat = (m) => { if (!batches.has(m)) batches.set(m, { p: [], uv: [] }); return batches.get(m); };
  const quad = (m, a, b, c, d, ta = [0, 0], tb = [1, 0], tc = [1, 1], td = [0, 1]) => {
    const B = bat(m);
    for (const [q, t] of [[a, ta], [b, tb], [c, tc], [a, ta], [c, tc], [d, td]]) { B.p.push(q.x, q.y, q.z); B.uv.push(t[0], t[1]); }
  };
  const put = (m, geo, mx) => {
    const g = (geo.index ? geo.toNonIndexed() : geo.clone()).applyMatrix4(mx), p = g.attributes.position, uv = g.attributes.uv, B = bat(m);
    for (let i = 0; i < p.count; i++) { B.p.push(p.getX(i), p.getY(i), p.getZ(i)); B.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0); }
  };
  const BOX = new THREE.BoxGeometry(1, 1, 1), COL = new THREE.CylinderGeometry(0.5, 0.5, 1, 12, 1, true);

  // a point on street st: s along, lat across, y above the deck (or a function of s giving y outright)
  const Pt = (st, s, lat, y) => { const [x, z] = st.P(s, F(lat, s)); return V(x, typeof y === "function" ? y(s) : st.y(s) + y, z); };
  // a matrix on st at s: x along the street, z across it
  const frame = (st, s, lat, y, sx = 1, sy = 1, sz = 1) => { const [dx, dz] = st.dir(s), [x, z] = st.P(s, lat); return new THREE.Matrix4().makeBasis(V(dx, 0, dz), V(0, 1, 0), V(-dz, 0, dx)).setPosition(x, y, z).scale(V(sx, sy, sz)); };
  const boxS = (m, st, s0, s1, l0, l1, y0, y1) => put(m, BOX, frame(st, (s0 + s1) / 2, (l0 + l1) / 2, (y0 + y1) / 2, s1 - s0, y1 - y0, l1 - l0));
  // sample points along st over [from, to]: every 4 m, and at every break
  const sample = (st, from, to) => {
    const v = [from, to, ...(st.breaks || [])];
    for (let s = Math.ceil(from / 4) * 4; s < to; s += 4) v.push(s);
    return [...new Set(v.filter((s) => s >= from && s <= to).map((s) => Math.round(s * 1000) / 1000))].sort((a, b) => a - b);
  };
  // a strip along st over [from, to], from (latA, yA) to (latB, yB); u along it one per `tile` m, v from vA to vB across
  const strip = (m, st, [from, to], latA, yA, latB, yB, tile = 1, vA = 0, vB = 1, swap = false) => {
    if (to - from < 0.01) return;
    const ss = sample(st, from, to), T = (u, v) => swap ? [v, u] : [u, v];
    for (let i = 1; i < ss.length; i++) {
      const a = ss[i - 1], b = ss[i];
      quad(m, Pt(st, a, latA, yA), Pt(st, b, latA, yA), Pt(st, b, latB, yB), Pt(st, a, latB, yB),
        T(a / tile, F(vA, a)), T(b / tile, F(vA, b)), T(b / tile, F(vB, b)), T(a / tile, F(vB, a)));
    }
  };
  const minus = (ranges, [c0, c1]) => ranges.flatMap(([a, b]) => b <= c0 || a >= c1 ? [[a, b]] : [[a, Math.min(b, c0)], [Math.max(a, c1), b]].filter(([p, q]) => q - p > 0.01));
  const minusAll = (ranges, cuts) => cuts.reduce((r, c) => minus(r, c), ranges);

  /* the look: canvas textures and materials (matte: roughness >= 0.5, metalness <= 0.2) */
  const canvas = (w, h) => { const cv = typeof document !== "undefined" ? Object.assign(document.createElement("canvas"), { width: w, height: h }) : new OffscreenCanvas(w, h); return [cv, cv.getContext("2d")]; };
  const tex = (w, h, draw) => { const [cv, c] = canvas(w, h); draw(c); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const std = (name, o) => Object.assign(new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, side: THREE.DoubleSide, ...o }), { name });
  const linerMat = std("form-lined concrete", { map: tex(256, 256, (c) => {   // a fractured-fin liner, ribs every 15 cm (2.4 m a tile)
    c.fillStyle = "#bdbcb2"; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 16; i++) {
      const x = i * 16; c.fillStyle = `rgba(62, 62, 56, ${0.3 + 0.15 * hash(i)})`; c.fillRect(x, 0, 4, 256);
      for (let y = 0; y < 256; y += 8) { c.fillStyle = `rgba(255, 255, 248, ${0.04 + 0.14 * hash(i * 31 + y)})`; c.fillRect(x + 5 + 3 * hash(i + y * 0.37), y, 7, 8); }
    }
    c.fillStyle = "rgba(55, 55, 50, 0.5)"; c.fillRect(0, 253, 256, 3);
  }) });
  const bandMat = std("parapet concrete", { map: tex(384, 72, (c) => {      // the deck edge and the parapet: a joint at the deck, a drip line, joints every 6 m
    c.fillStyle = "#c9c8bf"; c.fillRect(0, 0, 384, 72);
    for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(90, 90, 80, ${0.06 * hash(i)})`; c.fillRect(hash(i + 0.3) * 384, hash(i + 0.6) * 72, 18, 4); }
    const y = (m) => 72 - (m / BAND) * 72;
    c.fillStyle = "rgba(45, 47, 45, 0.6)"; c.fillRect(0, y(SLAB) - 1, 384, 2); c.fillStyle = "rgba(25, 27, 25, 0.75)"; c.fillRect(0, y(0.05), 384, 3);
    c.fillStyle = "rgba(45, 47, 45, 0.5)"; c.fillRect(0, 0, 2, 72);
  }) });
  const railMat = std("black steel railing", { color: 0x23272a, roughness: 0.6, metalness: 0.2, alphaTest: 0.5, map: tex(512, 104, (c) => {
    c.clearRect(0, 0, 512, 104); c.fillStyle = "#fff"; c.fillRect(0, 0, 512, 8); c.fillRect(0, 86, 512, 7); c.fillRect(0, 0, 12, 104);
    for (let x = 22; x < 512; x += 20) c.fillRect(x, 0, 4, 93);
  }) });
  const fasciaMat = std("painted steel fascia", { roughness: 0.6, metalness: 0.2, map: tex(128, 68, (c) => {
    c.fillStyle = "#506069"; c.fillRect(0, 0, 128, 68); c.fillStyle = "rgba(0, 0, 0, 0.32)"; c.fillRect(0, 0, 128, 5); c.fillRect(0, 63, 128, 5);
    c.fillStyle = "rgba(255, 255, 255, 0.16)"; c.fillRect(59, 0, 4, 68); c.fillStyle = "rgba(0, 0, 0, 0.3)"; c.fillRect(63, 0, 6, 68);
  }) });
  const paint = std("painted steel", { color: 0x506069, roughness: 0.6, metalness: 0.2 });
  const paintDark = std("steel in shade", { color: 0x323b41, roughness: 0.7, metalness: 0.2, emissive: 0x323b41, emissiveIntensity: 0.35 });
  const concrete = std("concrete", { color: 0xbebdb3 }), soffit = std("deck soffit", { color: 0x8e908a, emissive: 0x8e908a, emissiveIntensity: 0.22 });
  const bearingMat = std("bearings", { color: 0x2b2c2c, roughness: 0.8 });
  const PX = 16;                                              // road markings: canvas pixels a metre
  const asphalt = (c, w, h) => { c.fillStyle = "#4b4e51"; c.fillRect(0, 0, w, h); for (let i = 0; i < w * h / 60; i++) { c.fillStyle = hash(i) < 0.5 ? "rgba(20, 20, 20, 0.12)" : "rgba(140, 140, 136, 0.1)"; c.fillRect(hash(i + 0.1) * w, hash(i + 0.2) * h, 3, 3); } };
  // a roadway texture across [-curb, curb] (x) and 12 m along (y): lanes listed left to right as widths, the double yellow
  // after lane `yel`, red bus lanes where `bus` says so
  const roadTex = (lanes, yel, bus = []) => {
    const Wm = lanes.reduce((a, b) => a + b, 0), W = Math.round(Wm * PX), L = 12 * PX;
    return tex(W, L, (c) => {
      asphalt(c, W, L);
      let x = 0;
      lanes.forEach((w, i) => {
        if (bus.includes(i)) { c.fillStyle = "#a3282b"; c.fillRect(x * PX, 0, w * PX, L); }
        x += w;
        if (i === lanes.length - 1) return;
        if (i === yel) { c.fillStyle = "#e0b43a"; c.fillRect(x * PX - 4, 0, 2, L); c.fillRect(x * PX + 2, 0, 2, L); }
        else { c.fillStyle = "#e8e8e2"; c.fillRect(x * PX - 1, 0, 2, L * 0.25); c.fillRect(x * PX - 1, L * 0.5, 2, L * 0.25); }
      });
      if (bus.length) for (const i of bus) {                  // BUS ONLY, read by those driving in the lane
        const x0 = lanes.slice(0, i).reduce((a, b) => a + b, 0) + lanes[i] / 2, flip = i <= yel;
        c.save(); c.translate(x0 * PX, L / 2); if (flip) c.rotate(Math.PI); c.scale(1, 2.6);
        c.fillStyle = "#efefe8"; c.font = "bold 12px Arial, Helvetica, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
        ["ONLY", "BUS"].forEach((w, k) => c.fillText(w, 0, (k - 0.5) * 16)); c.restore();
      }
    });
  };
  const hRoadS = std("Halsted roadway, south", { map: roadTex([3.1, 3.1, 3.1, 3.1, 3.1], 1) });          // 2 south, 3 north
  const hRoadN = std("Halsted roadway, north", { map: roadTex([3.2, 3.2, 3.2, 3.2, 3.2, 3.2], 2) });     // 3 each way
  const road4 = std("four-lane roadway", { map: roadTex([3.2, 3.2, 3.2, 3.2], 1) });                      // the bascule span, the north fill, the river bridge
  const cRoad = std("Chicago roadway", { map: roadTex([3.2, 3.2, 3.2, 3.2, 3.2, 3.2], 2, [0, 5]) });     // bus lanes at the curbs
  const plainRoad = std("asphalt", { color: 0x4b4e51 }), white = std("road markings", { color: 0xe8e8e2 });
  const walkMat = std("sidewalk", { map: tex(48, 48, (c) => { c.fillStyle = "#bfbeb6"; c.fillRect(0, 0, 48, 48); c.fillStyle = "rgba(80, 80, 72, 0.45)"; c.fillRect(0, 0, 2, 48); }) });
  const bikeMat = std("raised bike lane", { map: tex(32, 32, (c) => { c.fillStyle = "#3f8a52"; c.fillRect(0, 0, 32, 32); c.fillStyle = "#e6e6df"; c.fillRect(0, 0, 32, 3); }) });
  const poleMat = std("light and signal poles", { color: 0x9ba1a5, roughness: 0.55, metalness: 0.15 }), signalMat = std("signal heads", { color: 0x1b1d1f, roughness: 0.6 });
  const houseMat = std("bridge house", { color: 0xb9a990 }), roofMat = std("bridge house roof", { color: 0x5d6264, roughness: 0.8 });

  /* where things are: the crossing, the cuts at the intersection, the ends of the parapets */
  const ccH = H.sOf(0, 0), ccC = C.sOf(0, 0);
  const cX = C.x(ccC), hS = H.x(ccH - 1), hN = H.x(ccH + 1);     // [left, right, curb, bike] at the crossing
  const cMid = (cX[0] + cX[1]) / 2, hMid = (hS[0] + hS[1] + hN[0] + hN[1]) / 4, hCurb = Math.max(hS[2], hN[2]);
  // Chicago's lat L is Halsted's s = ccH - L; Halsted's lat L is Chicago's s = ccC + L
  H.cut = { road: [ccH - cMid - cX[2], ccH - cMid + cX[2]], edge: [ccH - cX[1], ccH - cX[0]], par: [ccH - cX[1] + PAR_W, ccH - cX[0] - PAR_W] };
  C.cut = { road: [ccC + hMid - hCurb, ccC + hMid + hCurb] };
  for (const [sg, x] of [[-1, hN], [1, hS]]) C.cut[sg] = { walk: [ccC + x[0] + PAR_W, ccC + x[1] - PAR_W], edge: [ccC + x[0], ccC + x[1]] };
  H.cut[-1] = H.cut[1] = { walk: H.cut.road, edge: H.cut.edge };
  H.texAt = (s) => s < ccH ? hRoadS : s < H.sKey(41.89740) ? hRoadN : road4; C.texAt = () => cRoad;
  H.open = HAL_OPEN.map(H.sKey); C.open = CHI_OPEN.map(C.sKey); H.river = HAL_RIVER.map(H.sKey);
  // the cross streets: where they leave the main street, and the parapet gap there
  const stubs = STUBS.map((k, i) => { const pl = stubPl[i], main = k.main === "H" ? H : C, s = main.sOf(...pl.P(0, 0)); return { ...k, pl, main, s }; });
  for (const st of [H, C]) {
    st.gaps = { [-1]: [], [1]: [] };
    for (const k of stubs) if (k.main === st) st.gaps[k.side].push([k.s - k.half, k.s + k.half]);
    st.on = 0; while (st.y(st.on) < 0.3) st.on += 0.5;          // where the parapets begin and end on the ramps
    st.off = st.len; while (st.y(st.off) < 0.3) st.off -= 0.5;
    st.breaks = [st.on, st.off, ...st.open, ...(st.river || []), ...st.cut.road, ...(st.cut.edge || []), ...(st.cut.par || []), ...[-1, 1].flatMap((sg) => [...st.gaps[sg].flat(), ...(st.cut[sg] ? [...st.cut[sg].walk, ...st.cut[sg].edge] : [])])];
    if (st === H) st.breaks.push(ccH, H.sKey(41.89740), H.sKey(41.89768));
  }
  const L = (st, sg, k) => (s) => sg < 0 ? st.left(s) + k : st.right(s) - k;          // k metres in from the edge on side sg
  const Cb = (st, sg, k = 0) => (s) => st.mid(s) + sg * (st.curb(s) + k);             // k metres out from the curb

  /* the decks: roadway, curbs, bike lanes, sidewalks, the deck edge, the parapet and its railing, the retaining walls */
  for (const st of [H, C]) {
    const all = [[0, st.len]];
    // the roadway in stretches by texture (Halsted's lanes change at Chicago Ave and before the river)
    const texCuts = st === H ? [0, ccH, H.sKey(41.89740), st.len] : [0, st.len];
    for (let i = 1; i < texCuts.length; i++) for (const r of minus([[texCuts[i - 1], texCuts[i]]], st.cut.road)) {
      const m = st.texAt((r[0] + r[1]) / 2);
      strip(m, st, r, Cb(st, -1), 0.02, Cb(st, 1), 0.02, 12, 0, 1, true);
    }
    for (const sg of [-1, 1]) {
      const cw = st.cut[sg];
      for (const r of minus(all, st.cut.road)) strip(concrete, st, r, Cb(st, sg), 0.02, Cb(st, sg), CURB);                   // the curb's face
      for (const r of minus(all, cw.walk)) {
        const inner = (s) => st.mid(s) + sg * (st.curb(s) + st.bike(s));
        if (st === H) for (const q of minus([r], [ccH, st.len])) strip(bikeMat, st, q, Cb(st, sg), CURB, inner, CURB, 4);
        strip(walkMat, st, r, inner, CURB, L(st, sg, PAR_W), CURB, 1.5);
      }
      for (const r of minus([[st.on, st.off]], cw.edge)) strip(bandMat, st, r, L(st, sg, 0), -SLAB, L(st, sg, 0), CURB, 6, 0, (SLAB + CURB) / BAND);
      const par = minusAll([[st.on, st.off]], [st.cut.par || cw.edge, ...st.gaps[sg]]);
      for (const r of par) {
        strip(bandMat, st, r, L(st, sg, 0), CURB, L(st, sg, 0), CURB + PAR_H, 6, (SLAB + CURB) / BAND, 1);
        strip(concrete, st, r, L(st, sg, 0), CURB + PAR_H, L(st, sg, PAR_W), CURB + PAR_H);
        strip(concrete, st, r, L(st, sg, PAR_W), CURB, L(st, sg, PAR_W), CURB + PAR_H);
        strip(railMat, st, r, L(st, sg, PAR_W / 2), CURB + PAR_H, L(st, sg, PAR_W / 2), CURB + PAR_H + RAIL, 3);
        for (const s of r) quad(concrete, Pt(st, s, L(st, sg, 0), CURB), Pt(st, s, L(st, sg, PAR_W), CURB), Pt(st, s, L(st, sg, PAR_W), CURB + PAR_H), Pt(st, s, L(st, sg, 0), CURB + PAR_H));
      }
      // the ramps' retaining walls, form-lined, from the ground to the deck edge (where the fill is, not under the spans)
      const fill = minusAll([[st.on, st.off]], [st.open]);
      for (const r of fill) strip(linerMat, st, r, L(st, sg, 0), () => 0, L(st, sg, 0), -SLAB, 2.4, 0, (s) => (st.y(s) - SLAB) / 2.4);
      // and the fill's top where the ramp's foot is too low for walls: the sidewalk's edge down to the ground
      for (const r of [[0, st.on], [st.off, st.len]]) strip(concrete, st, r, L(st, sg, 0), () => 0, L(st, sg, 0), CURB);
    }
  }
  // the intersection: plain asphalt between the four curb corners, crosswalks and stop bars on each approach
  {
    const yI = (H.y(ccH) + C.y(ccC)) / 2 + 0.02;
    const corner = (a, b) => { const [x, z] = H.P(ccH - cMid - b * cX[2], hMid + a * hCurb); return V(x, yI, z); };
    quad(plainRoad, corner(-1, 1), corner(1, 1), corner(1, -1), corner(-1, -1));
    for (const [st, cc, half, k0] of [[H, ccH, cX[2], -cMid], [C, ccC, hCurb, hMid]]) for (const k of [-1, 1]) {
      const s = cc + k0 + k * (half + 2.2), y = st.y(s) + 0.05, c0 = st.mid(s) - st.curb(s), c1 = st.mid(s) + st.curb(s);
      for (let lat = c0 + 0.5; lat < c1 - 0.3; lat += 1.2) quad(white, Pt(st, s - 1.5, lat, () => y), Pt(st, s + 1.5, lat, () => y), Pt(st, s + 1.5, lat + 0.6, () => y), Pt(st, s - 1.5, lat + 0.6, () => y));
      const sb = cc + k0 + k * (half + 4.4), l0 = k < 0 ? st.mid(sb) + 0.15 : c0, l1 = k < 0 ? c1 : st.mid(sb) - 0.15;     // traffic keeps right
      quad(white, Pt(st, sb - 0.25, l0, () => y), Pt(st, sb + 0.25, l0, () => y), Pt(st, sb + 0.25, l1, () => y), Pt(st, sb - 0.25, l1, () => y));
    }
  }

  /* the cross streets on the fill: roadway, curbs, sidewalks, retaining walls down to the ground */
  for (const k of stubs) {
    const y0 = k.main.y(k.s), rows = [[0, y0], ...k.y.map(([key, y]) => [k.pl.sOf(...loc(k.key ? [k.line[0][0], key] : [key, k.line[0][1]])), y])];
    const st = { ...k.pl, y: (s) => lerpTab(rows, s, 1)[0], breaks: [] }, end = k.pl.len;
    strip(plainRoad, st, [0, end], -k.curb, 0.01, k.curb, 0.01, 4);
    for (const sg of [-1, 1]) {
      strip(concrete, st, [0, end], sg * k.curb, 0.01, sg * k.curb, CURB);
      strip(walkMat, st, [0, end], sg * k.curb, CURB, sg * k.half, CURB, 1.5);
      strip(linerMat, st, [0, end], sg * k.half, () => 0, sg * k.half, CURB, 2.4, 0, (s) => (st.y(s) + CURB) / 2.4);
    }
  }

  /* the structure over the railroad and the river: girders under a slab, abutments with bearings, piers */
  const nearSpur = (x, z, d) => {
    for (let i = 1; i < SPUR.length; i++) {
      const [ax, az] = SPUR[i - 1], dx = SPUR[i][0] - ax, dz = SPUR[i][1] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
      if (Math.hypot(ax + dx * t - x, az + dz * t - z) < d) return true;
    }
    return false;
  };
  const inHalsted = (x, z) => { const s = H.sOf(x, z), [px, pz] = H.P(s, 0), [dx, dz] = H.dir(s), lat = (x - px) * -dz + (z - pz) * dx; return Math.abs(s - ccH) < 20 && lat > H.left(s) - 1 && lat < H.right(s) + 1; };
  // girder lats: n evenly across the deck, 0.8 m in from each edge; under the intersection Halsted's fan out smoothly
  const gEdge = (st, s) => {
    if (st !== H || Math.abs(s - ccH) > 14) return [st.left(s), st.right(s)];
    const a = H.x(ccH - 14), b = H.x(ccH + 14), t = (s - ccH + 14) / 28; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  for (const st of [H, C]) {
    const [a, b] = st.open, maxW = st === H ? 30 : 27.6, n = Math.round((maxW - 1.6) / 2.5) + 1;
    const gl = (i) => (s) => { const [l, r] = gEdge(st, s); return l + 0.8 + (i / (n - 1)) * (r - l - 1.6); };
    // Chicago's girders stop at Halsted's outer girders; Halsted's run through
    const runs = st === H ? [[a, b]] : minus([[a, b]], [ccC + gEdge(H, ccH)[0] + 0.8, ccC + gEdge(H, ccH)[1] - 0.8]);
    for (const r of runs) {
      for (let i = 0; i < n; i++) {
        const outer = i === 0 || i === n - 1, sg = i === 0 ? -1 : 1, e = gl(i);
        if (outer) { strip(fasciaMat, st, r, (s) => e(s) + sg * 0.02, -DEPTH + 0.05, (s) => e(s) + sg * 0.02, -SLAB - 0.02, 2); strip(paintDark, st, r, (s) => e(s) - sg * 0.02, -DEPTH + 0.05, (s) => e(s) - sg * 0.02, -SLAB - 0.02); }
        else strip(paintDark, st, r, e, -DEPTH + 0.05, e, -SLAB - 0.02);
        strip(outer ? paint : paintDark, st, r, (s) => e(s) - 0.225, -DEPTH, (s) => e(s) + 0.225, -DEPTH);
      }
      strip(soffit, st, r, (s) => st.left(s), -SLAB, (s) => st.right(s), -SLAB);
      // the deck slab's overhang beyond the fascia girders
    }
    // the abutments where the fill ends: a form-lined wall to the bridge seat, the seat, the backwall; a bearing per girder
    for (const [sa, dir] of [[a, 1], [b, -1]]) {
      const h = st.y(sa), seat = h - DEPTH - 0.12, l = st.left(sa), rr = st.right(sa);
      const wall = (s, y0, y1) => quad(linerMat, Pt(st, s, l, () => y0), Pt(st, s, rr, () => y0), Pt(st, s, rr, () => y1), Pt(st, s, l, () => y1), [l / 2.4, y0 / 2.4], [rr / 2.4, y0 / 2.4], [rr / 2.4, y1 / 2.4], [l / 2.4, y1 / 2.4]);
      wall(sa, 0, seat); wall(sa - dir * 0.9, seat, h - SLAB);
      quad(concrete, Pt(st, sa, l, () => seat), Pt(st, sa, rr, () => seat), Pt(st, sa - dir * 0.9, rr, () => seat), Pt(st, sa - dir * 0.9, l, () => seat));
      for (let i = 0; i < n; i++) { const e = gl(i)(sa); boxS(bearingMat, st, sa + dir * 0.3 - 0.22, sa + dir * 0.3 + 0.22, e - 0.26, e + 0.26, seat, seat + 0.12); }
    }
    // the piers: evenly spaced, at most about 28 m apart, between the abutments and on either side of the intersection
    // (and, on Halsted, a solid pier at each river bank, nothing between them)
    const supports = [[a, "abut"], [b, "abut"]];
    const keepOut = [[(st === H ? ccH : ccC) - (st === H ? 17 : 0), (st === H ? ccH : ccC) + (st === H ? 17 : 0)]];
    if (st === H) { supports.push([ccH - 17, "pier"], [ccH + 17, "pier"], [H.river[0], "bank"], [H.river[1] + 0, "bank"]); keepOut.push(H.river); }
    else { supports.push([ccC + gEdge(H, ccH)[0] - 2.5, "pier"], [ccC + gEdge(H, ccH)[1] + 2.5, "pier"]); }
    supports.sort((p, q) => p[0] - q[0]);
    const piers = [];
    for (let i = 0; i < supports.length; i++) {
      if (supports[i][1] !== "abut") piers.push(supports[i]);
      if (i === 0) continue;
      const s0 = supports[i - 1][0], s1 = supports[i][0], mid = (s0 + s1) / 2;
      if (keepOut.some(([p, q]) => mid > p && mid < q)) continue;
      const k = Math.ceil((s1 - s0) / 28);
      for (let j = 1; j < k; j++) piers.push([s0 + (j / k) * (s1 - s0), "pier"]);
    }
    st.piers = piers;
    for (const [s, kind] of piers) {
      const h = st.y(s), l = st.left(s), rr = st.right(s), capTop = h - DEPTH, capBot = capTop - 1.0;
      if (kind === "bank") {                                  // the river bank's pier: a solid wall to the girders
        boxS(linerMat, st, s - 0.9, s + 0.9, l, rr, 0, capTop);
        continue;
      }
      boxS(concrete, st, s - 0.7, s + 0.7, l + 0.4, rr - 0.4, capBot, capTop);
      const w = rr - l - 2.4, nc = Math.max(2, Math.ceil(w / 7) + 1);
      for (let j = 0; j < nc; j++) {
        const e = l + 1.2 + (j / (nc - 1)) * w, [x, z] = st.P(s, e);
        if (nearSpur(x, z, 3.0) || (st === C && inHalsted(x, z))) continue;
        put(concrete, COL, frame(st, s, e, capBot / 2, 1, capBot, 1));
      }
    }
  }

  /* the Halsted bascule's bridge house (OSM 210308730), on the south-east corner at the bank */
  {
    const p = HOUSE.map(loc), xs = p.map((q) => q[0]), zs = p.map((q) => q[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    put(houseMat, BOX, new THREE.Matrix4().makeTranslation(mx, (HOUSE_TOP - 0.6) / 2, mz).scale(V(x1 - x0, HOUSE_TOP - 0.6, z1 - z0)));
    put(roofMat, BOX, new THREE.Matrix4().makeTranslation(mx, HOUSE_TOP - 0.3, mz).scale(V(x1 - x0 + 0.5, 0.6, z1 - z0 + 0.5)));
    // a band of windows facing the bridge
    for (const k of [0, 1]) quad(signalMat, V(x0 - 0.02, HOUSE_TOP - 3.2, z0 + 0.6 + k * 2.2), V(x0 - 0.02, HOUSE_TOP - 3.2, z0 + 2.4 + k * 2.2), V(x0 - 0.02, HOUSE_TOP - 1.6, z0 + 2.4 + k * 2.2), V(x0 - 0.02, HOUSE_TOP - 1.6, z0 + 0.6 + k * 2.2));
  }

  /* the Chicago Ave bridge over the North Branch, at street level (leaves down): deck, sidewalks, fascia, railings */
  {
    const pl = polyline(RIVER_BRIDGE.line), W = RIVER_BRIDGE.half, cb = RIVER_BRIDGE.curb, Y = 0.05;
    const st = { ...pl, y: () => Y, breaks: [] }, r = [0, pl.len];
    strip(road4, st, r, -cb, 0, cb, 0, 12, 0, 1, true);
    for (const sg of [-1, 1]) {
      strip(concrete, st, r, sg * cb, 0, sg * cb, CURB);
      strip(walkMat, st, r, sg * cb, CURB, sg * (W - 0.3), CURB, 1.5);
      strip(fasciaMat, st, r, sg * W, -1.6, sg * W, CURB + 0.2, 2);
      strip(paint, st, r, sg * (W - 0.3), CURB, sg * W, CURB + 0.2);
      strip(railMat, st, r, sg * (W - 0.15), CURB + 0.2, sg * (W - 0.15), CURB + 1.2, 3);
    }
    strip(soffit, st, r, -W, -1.6, W, -1.6);
  }

  /* street lights (instanced) and the intersection's signals */
  const merge = (parts) => {                                  // [[geometry, matrix], ...] into one non-indexed geometry
    const pos = [], nor = [];
    for (const [geo, m] of parts) { const g = (geo.index ? geo.toNonIndexed() : geo.clone()).applyMatrix4(m); pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); return g;
  };
  const M = (x, y, z, sx = 1, sy = 1, sz = 1, rz = 0) => new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationZ(rz)).scale(V(sx, sy, sz));
  const extra = [];
  if (lights) {
    // Chicago's standard: a grey steel pole, its arm out over the road to an LED cobra head 9.1 m up (local: arm along +x)
    const LIGHT = 9.1, ARM = 2.4, POLE = new THREE.CylinderGeometry(0.075, 0.12, 1, 8, 1, true);
    const geo = merge([[BOX, M(0, 0.3, 0, 0.36, 0.6, 0.36)], [POLE, M(0, (LIGHT + 0.6) / 2, 0, 1, LIGHT - 0.6, 1)],
      [BOX, M(ARM / 2, LIGHT - 0.05, 0, ARM + 0.2, 0.09, 0.09, 0.2)], [BOX, M(ARM + 0.3, LIGHT + 0.2, 0, 0.8, 0.14, 0.34)]]);
    const mats = [];
    for (const st of [H, C]) for (const sg of [-1, 1]) for (let s = st.on + 8 + (sg > 0 ? 15 : 0); s < st.off - 4; s += 30) {
      const cc = st === H ? ccH : ccC;
      if (Math.abs(s - cc) < 24 || st.gaps[sg].some(([a, b]) => s > a - 3 && s < b + 3)) continue;
      const lat = L(st, sg, PAR_W + 0.3)(s), [x, z] = st.P(s, lat), [dx, dz] = st.dir(s), ix = sg * dz, iz = -sg * dx;   // toward the road
      mats.push(new THREE.Matrix4().makeBasis(V(ix, 0, iz), V(0, 1, 0), V(-iz, 0, ix)).setPosition(x, st.y(s) + CURB, z));
    }
    const im = new THREE.InstancedMesh(geo, poleMat, mats.length); mats.forEach((m, i) => im.setMatrixAt(i, m)); im.name = "street lights";
    extra.push(im);
  }
  if (signals) {
    // a galvanized pole on each corner, its mast arm out over the far side of one approach, two heads on it (assumed)
    const yI = H.y(ccH) + CURB;
    for (const [a, b, along] of [[1, -1, "C"], [-1, 1, "C"], [-1, -1, "H"], [1, 1, "H"]]) {
      const [px, pz] = H.P(ccH - cMid - b * (cX[2] + 2.0), hMid + a * (hCurb + 2.0));
      put(poleMat, BOX, M(px, yI + 0.25, pz, 0.5, 0.5, 0.5)); put(poleMat, BOX, M(px, yI + 3.25, pz, 0.24, 6.5, 0.24));
      const [ax, az] = along === "C" ? [-a, 0] : [0, -b], ARM2 = 7, ya = yI + 6.2;      // the arm reaches into the intersection
      put(poleMat, BOX, M(px + ax * ARM2 / 2, ya, pz + az * ARM2 / 2, ax ? ARM2 : 0.14, 0.14, az ? ARM2 : 0.14));
      for (const k of [3, 6]) put(signalMat, BOX, M(px + ax * k, ya - 0.75, pz + az * k, 0.4, 1.1, 0.4));
    }
  }

  const g = new THREE.Group(); g.name = "chicago-halsted-viaducts";
  for (const [mat, B] of batches) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(B.uv, 2)); geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat); mesh.name = mat.name; g.add(mesh);
  }
  for (const m of extra) g.add(m);
  let tris = 0, inst = 0; const mats = new Set();
  g.traverse((o) => { if (o.isMesh) { const n = o.isInstancedMesh ? o.count : 1; if (o.isInstancedMesh) inst += o.count; tris += n * (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; mats.add(o.material); } });
  const [ox, oz] = offset(origin);
  g.position.set(ox, 0, oz);
  g.userData = { centre: CHICAGO_HALSTED_VIADUCTS_CENTRE, bbox: CHICAGO_HALSTED_VIADUCTS_BBOX, groundNavd88: CHICAGO_HALSTED_VIADUCTS_GROUND_NAVD88,
    counts: { triangles: Math.round(tris), materials: mats.size, instances: inst, piers: { halsted: H.piers.length, chicago: C.piers.length } } };
  return g;
}
