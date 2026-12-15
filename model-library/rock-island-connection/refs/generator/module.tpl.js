/*
 * CREATE P2, the Rock Island Connection (part of the 75th Street Corridor Improvement Project), as PLANNED: a two-track
 * Metra flyover that lifts SouthWest Service trains off the 75th Street freight corridor west of Halsted, carries them
 * over the existing SouthWest Service curve and the north-south Norfolk Southern line near 75th and Parnell, and
 * curves north-east down onto the Rock Island District embankment near 74th and Normal, south of Hamilton Park, so
 * SouthWest Service trains can run to LaSalle Street Station. Final design is underway (CREATE: design completion
 * expected 2026; $300M-$400M needed for construction). Nothing here is built. Standalone: not in the film. The
 * concrete is drawn lighter than the existing railroad's so the new work reads as proposed; no trains are drawn.
 *
 * Coordinates: local metres, x east, y up, z south, round the origin passed to the builder (default
 * ROCK_ISLAND_CONNECTION_CENTRE): x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. Every input is
 * stored in lon/lat and projected about that origin, so the model is right for any origin. y = 0 is street grade,
 * 181.0 m NAVD88 (bare earth along 74th St and 75th St between Halsted and the Rock Island, 2022 LiDAR, 180.6-181.3).
 * The map has no terrain, so everything stands on a flat y = 0.
 *
 * Extent: the 75th St corridor from the east abutment of the Aberdeen St viaduct (the next street under the corridor
 * west of Morgan; the embankment stays ~5-6 m high to Racine and beyond, so it is cut there) to the wye at Union; the
 * NS line, BRC curve and Rock Island from 8 m past the south abutments of the 76th St viaducts (decks drawn) to the
 * south abutments of the 72nd St bridges. Bounding box about -87.6514 to -87.6345 lon, 41.7560 to 41.7635 lat (v3).
 *
 * EXISTING EMBANKMENT SIDES (v3, MEASURED: 2022 LiDAR bare-earth cross-sections every 25 m, SIDES below): concrete
 * retaining walls (near-vertical, 2% batter, coping, pilasters at 8 m joints) on the Rock Island from 76th to 74th St
 * (both sides; the west wall 15-20 m out from the west track, the bed is wide), on its east side at 72nd, on the west
 * side of the NS (SouthWest Service) line from 74th to 72nd, and on the NS line and BRC curve south of 76th. Grass
 * slopes elsewhere: the 75th St corridor (2.5-3.7:1 measured), the NS line and curves between 76th and 74th (1.7-3.3:1),
 * the Rock Island's west side at 76th (steep, 1.7:1) and north of 74th (east 2.3:1, west a long 5:1 bank to Hamilton
 * Park). The tops are cinder/ballast. Not checked against photos (none found).
 *
 * MEASURED
 *   - Every existing track's line: OpenStreetMap (75th St corridor: Metra SouthWest Service main and BRC Kenton Line
 *     tracks; the SouthWest Service curve onto the Norfolk Southern; the NS north-south line; the BRC curve south; the
 *     Rock Island District's two tracks). Street lines (where the embankments cross streets on viaducts): OSM.
 *   - Existing track heights: 2022 Cook County LiDAR bare earth (DSM where a bridge deck shows), sampled every 8 m along
 *     each OSM track and median-filtered over 56 m. Samples within 16 m of a street crossing are dropped, and the rest
 *     are blended into ONE smooth bed-height surface (Gaussian, 20 m) that every existing track, embankment top, deck
 *     and abutment reads, so parallel and merging tracks share one top height and each line's profile runs straight
 *     across its viaducts. Corridor bed ~+4.8 m at Union rising to ~+6 m at Aberdeen, NS line ~+4.0 m, the Rock Island
 *     ~+7 m at 76th falling to +5.4 m at 74th and +4.8 m at 73rd.
 * FROM CREATE (fact sheets Dec 2024 / Apr 2025, page 4 schematic): the flyover leaves the 75th St corridor on its north
 *   side, crosses over the north-south NS line, and curves up onto the Rock Island "in the vicinity of 74th and Normal
 *   and 75th and Parnell".
 * ASSUMED (no drawings are public; final design may differ in every respect)
 *   - The alignment: two tracks, 14 ft (4.27 m) centres, their centreline 6.5 m north of (parallel to) the SouthWest
 *     Service main along the corridor, then one 340 m radius curve (about 5.1 degrees; ~40 mph) tangent to the Rock
 *     Island's centreline, meeting it about 75 m north of 74th St; the new tracks then run 95 m on the Rock Island
 *     embankment, raised up to ~1.6 m and widened, to come down to today's bed just south of 73rd St, where they would
 *     join the Rock Island tracks. Both new tracks branch off the SouthWest main near Morgan (a turnout: they leave its
 *     centreline on S-curves, reaching their final offsets in 150 m) on the corridor's own top, on fill that widens the
 *     corridor northward behind a retaining wall, then climb. Chosen as the simplest geometry that matches the
 *     schematic, passes within ~35 m of 75th & Parnell and ~70 m of 74th & Normal, and keeps to 2%.
 *   - Clearance: 23 ft (7.01 m) top of rail below to the underside of the structure; structure depth 1.8 m (top of
 *     rail to underside: rail, ties, ballast, deck); so the new top of rail is 8.8 m above any track it crosses.
 *   - Grade: at most 2.0% (Metra practice), smoothed with ~60 m vertical curves; the profile is the lowest one meeting
 *     the clearances. Top of rail peaks ~+13.6 m over the SouthWest curve and NS line.
 *   - Structure: retained fill (0.45 m concrete walls) where top of rail is under 6 m above grade; elsewhere, and over
 *     every street and track, a 10 m wide concrete deck on single-column hammerhead piers about 28 m apart, nudged
 *     off tracks and streets. Parapets 1.1 m. Existing streets keep their alignments.
 *   - Existing viaducts: at every OSM street that passes under an embankment, concrete abutments face the street 10 m
 *     each side of its centreline (66 ft right of way; a dual carriageway's two roads are taken as one street), and
 *     a 1.3 m deep steel deck spans between them at bed height, as wide as the embankment's top. Slopes: top 2.6 m out from the outer track unless measured
 *     (SIDES), 2.2:1 unless measured; walls 0.35 m coping, 0.7 x 0.4 m pilasters (sizes assumed).
 *   - The existing tracks are drawn as they are today; the work that would rearrange them (crossovers, the turnout at
 *     the east end) is not drawn.
 *   - Buildings: none are modelled. Those whose OSM footprints fall within the new structure's footprint
 *     (rockIslandConnectionBuildingFootprints) would have to be removed; see REMOVED below.
 * Sources: model-library/rock-island-connection/rock-island-connection.md. The 2014 Final EIS and 2014 hearing exhibits were not used.
 * Generated by model-library/rock-island-connection/refs/generator/gen.py from module.tpl.js; don't edit this file by hand.
 * Counts: /*COUNTS*/
 */

export const ROCK_ISLAND_CONNECTION_CENTRE = [-87.6400, 41.7592];
const G0 = 181.0;                                   // NAVD88 m at y = 0
const COR_W = [-87.65862, 41.75785], COR_E = [-87.64192, 41.75822];    // north SouthWest Service track along 75th (OSM 57716903)
const RI_A = [-87.639000, 41.751645], RI_B = [-87.634645, 41.763415];  // Rock Island centreline (mean of OSM 56237807, 57781902)
const START_LON = -87.6486;                         // where the new tracks leave the SouthWest main (assumed)
const OFFSET = 6.5, RADIUS = 340, CTRS = 4.27, HALF = 2.9; // assumed (see header)
const TURN = 150;                                   // assumed: length of the turnout S-curves off the SouthWest main
const EXTRA = 95;                                   // assumed: the new tracks run on the raised Rock Island embankment this far past the curve
const CLEAR = 7.01, DEPTH = 1.8, GRADE = 0.02, ELEV_MIN = 6.0;
// existing railroad: assumed viaduct and embankment sizes (see header)
const STREET_W = 10, BERM_W = 2.6, SLOPE = 2.2, TOPDROP = 0.25, DECK_D = 1.3;
// the model's edges: [lon, lat, lon, lat (a line), shift in m toward the model, track kind it cuts (null: all), end face material]
const CUTS = [
  [-87.65150, 41.75763, -87.65151, 41.75821, STREET_W, null, "eabut"],   // Aberdeen St: the corridor ends at its east abutment
  // 76th St: the NS line, BRC curve and Rock Island cross it on viaducts (OSM tunnel=yes under both); the model ends 8 m
  // past the south abutments, so the north abutments, the decks and a stub of the south abutments are drawn
  [-87.64000, 41.75615, -87.63700, 41.75621, -(STREET_W + 8), null, "eabut"],
  // 72nd St: the NS (SouthWest Service) line and the Rock Island cross it on bridges (OSM bridge=yes); both end at the
  // south abutments. (73rd St dead-ends at both embankments, with footway tunnels under them; not drawn.)
  [-87.63962, 41.76346, -87.63442, 41.76355, STREET_W, null, "eabut"],
];
/*
 * The sides of the existing embankments, from 2022 LiDAR bare-earth cross-sections every 25 m (SOURCES.md, v3): a wall
 * where the ground drops the embankment's height within less than its height across (run:rise under ~1), a grass slope
 * elsewhere. [lon0, lat0, lon1, lat1 (a box the track centreline is in), side the face looks to ("E", "W"; null: any),
 * "wall", face offset from that track's centre (m)] or [..., "slope", top half-width (m), run per rise]. The first match
 * wins; anything else is a slope (BERM_W, SLOPE: the 75th St corridor and the NS line and curves between 76th and 74th
 * measure 1.7-3.7:1). A side with another track within 12 m is inside the embankment: its top runs on to that track.
 */
const SIDES = [
  [-87.6390, 41.7550, -87.6330, 41.7581, "E", "wall", 6.5],       // Rock Island, 76th to 75th, east: wall (run:rise 0.2-0.7)
  [-87.6390, 41.7581, -87.6330, 41.7599, "E", "wall", 10],        // Rock Island, 75th to 74th, east: wall (0.5-1.5)
  [-87.6390, 41.7628, -87.6330, 41.7640, "E", "wall", 5],         // Rock Island at 72nd, east: wall (0.8)
  [-87.6390, 41.7599, -87.6330, 41.7640, "E", "slope", 2.6, 2.3], // Rock Island, 74th to 72nd, east: slope (2.0-2.6)
  [-87.6390, 41.7550, -87.6330, 41.7569, "W", "slope", 13.5, 1.7],// Rock Island at 76th, west: steep bank (1.4-2.0), wide bed
  [-87.6390, 41.7569, -87.6330, 41.7581, "W", "wall", 19.5],      // Rock Island, to 75th, west: wall 19-20 m out (0.4-0.7)
  [-87.6390, 41.7581, -87.6330, 41.7599, "W", "wall", 15],        // Rock Island, 75th to 74th, west: wall 13-22 m out (0.3-0.9)
  [-87.6390, 41.7599, -87.6330, 41.7640, "W", "slope", 11, 5],    // Rock Island, 74th to 72nd, west: long bank to Hamilton Park (4-13)
  [-87.6403, 41.7600, -87.6390, 41.7640, "W", "wall", 5.5],       // NS (SouthWest Service) line, 74th to 72nd, west: wall (0.8-1.9)
  [-87.6420, 41.7550, -87.6385, 41.7561, null, "wall", 4],        // NS line and BRC curve south of 76th: walls (0.5-1.5)
];
// existing tracks: [osm id, kind ("ri" Rock Island, "x" other), lon, lat, y, lon, lat, y, ...]
const TRACKS = /*TRACKS*/;
// streets: [name, lon, lat, lon, lat, ...]
const STREETS = /*STREETS*/;
// OSM buildings inside the new structure's footprint: [osm way id, address or description, lon, lat, lon, lat, ...]
const REMOVED = /*REMOVED*/;

const proj = (origin) => { const k = 111320 * Math.cos(origin[1] * Math.PI / 180); return (lon, lat) => [(lon - origin[0]) * k, (origin[1] - lat) * 111070]; };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b, s = 1) => [a[0] + b[0] * s, a[1] + b[1] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1], crs = (a, b) => a[0] * b[1] - a[1] * b[0];
const nrm = (a) => { const l = Math.hypot(a[0], a[1]); return [a[0] / l, a[1] / l]; };
const segDist = (p, a, b) => { const d = sub(b, a), l2 = d[0] * d[0] + d[1] * d[1]; const t = l2 ? Math.max(0, Math.min(1, ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / l2)) : 0; return [Math.hypot(p[0] - a[0] - d[0] * t, p[1] - a[1] - d[1] * t), t]; };
// segment a-b against segment c-d: [t along a-b, point] or null
const segX = (a, b, c, d) => { const r = sub(b, a), s = sub(d, c), den = crs(r, s); if (Math.abs(den) < 1e-9) return null; const t = crs(sub(c, a), s) / den, u = crs(sub(c, a), r) / den; return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [t, add(a, r, t)] : null; };
const sstep = (a, b, s) => { const f = Math.max(0, Math.min(1, (s - a) / (b - a))); return f * f * (3 - 2 * f); };

// The existing railroad: tracks joined into chains, cut at the model's edges, resampled, on one smooth bed surface.
function railroad(P) {
  const raw = TRACKS.map(([id, kind, ...f]) => { const pts = []; for (let i = 0; i < f.length; i += 3) pts.push([...P(f[i], f[i + 1]), f[i + 2]]); return { id, kind, pts }; });
  const streets = STREETS.map(([name, ...f]) => { const pts = []; for (let i = 0; i < f.length; i += 2) pts.push(P(f[i], f[i + 1])); return { name, pts }; });
  // every point where a track crosses a street (to drop LiDAR samples there, and to find the viaducts)
  const xings = (pts) => { const out = []; let s0 = 0;
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (const st of streets) for (let j = 1; j < st.pts.length; j++) { const x = segX(a, b, st.pts[j - 1], st.pts[j]); if (!x) continue;
        const u = nrm(sub(st.pts[j], st.pts[j - 1])), d = nrm(sub(b, a)); if (Math.abs(dot(u, d)) > 0.82) continue;   // crossing at under ~35 degrees: not a viaduct
        out.push({ s: s0 + L * x[0], c: x[1], u, name: st.name }); }
      s0 += L; }
    return out; };
  // the bed-height samples: every LiDAR sample not within 16 m of a street crossing
  const drop = raw.flatMap((t) => xings(t.pts).map((x) => x.c));
  const samples = raw.flatMap((t) => t.pts.filter((p) => p[2] > 1.5 && !drop.some((c) => Math.hypot(p[0] - c[0], p[1] - c[1]) < 16)));
  // H(p): the one smooth bed surface (top of ballast), a Gaussian blend of the samples (sigma 20 m)
  const cell = (x) => Math.floor(x / 60), grid = new Map();
  for (const q of samples) { const k = cell(q[0]) + "," + cell(q[1]); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(q); }
  const H = (p) => { let sw = 0, sy = 0, best = 1e18, by = 0; const cx = cell(p[0]), cz = cell(p[1]);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const q of grid.get((cx + i) + "," + (cz + j)) || []) {
      const dx = q[0] - p[0], dz = q[1] - p[1], d2 = dx * dx + dz * dz; if (d2 < best) { best = d2; by = q[2]; }
      if (d2 < 3600) { const w = Math.exp(-d2 / 800); sw += w; sy += w * q[2]; } }
    if (best === 1e18) for (const q of samples) { const d2 = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d2 < best) { best = d2; by = q[2]; } }   // far from every track
    return sw > 1e-6 ? sy / sw : by; };
  // join ways end to end into chains (same kind, ends close, heading on)
  let chains = raw.map((t) => ({ kind: t.kind, ids: [t.id], pts: t.pts.map((p) => [p[0], p[1]]) }));
  const dirAt = (pts, end) => end ? nrm(sub(pts[pts.length - 1], pts[pts.length - 2])) : nrm(sub(pts[0], pts[1]));   // outward
  for (let merged = true; merged;) { merged = false;
    outer: for (const A of chains) for (const B of chains) { if (A === B || A.kind !== B.kind) continue;
      for (const ea of [true, false]) for (const eb of [true, false]) {
        const pa = ea ? A.pts[A.pts.length - 1] : A.pts[0], pb = eb ? B.pts[B.pts.length - 1] : B.pts[0];
        // (the LiDAR resampling leaves up to ~8 m between joined ways' ends; the lateral test keeps parallel tracks apart)
        if (Math.hypot(pa[0] - pb[0], pa[1] - pb[1]) > 8.5 || dot(dirAt(A.pts, ea), dirAt(B.pts, eb)) > -0.85 || Math.abs(crs(dirAt(A.pts, ea), sub(pb, pa))) > 1.5) continue;
        const a = ea ? A.pts : [...A.pts].reverse(), b = eb ? [...B.pts].reverse() : B.pts;
        A.pts = [...a, ...b.slice(1)]; A.ids.push(...B.ids); chains = chains.filter((c) => c !== B); merged = true; break outer; } } }
  // the cuts, as lines with an inward normal (toward the origin of the model)
  const cuts = CUTS.map(([lo0, la0, lo1, la1, shift, kind, mat]) => { const a = P(lo0, la0), b = P(lo1, la1), u = nrm(sub(b, a)); let m = [-u[1], u[0]];
    const ctr = P(...ROCK_ISLAND_CONNECTION_CENTRE); if (dot(sub(ctr, a), m) < 0) m = [-m[0], -m[1]];
    return { P0: add(a, m, shift), N: m, kind, mat }; });
  const sd = (p, c) => dot(sub(p, c.P0), c.N);
  // extend chain ends that stop just short of a cut, so every track reaches it
  for (const ch of chains) for (const end of [false, true]) { const p = end ? ch.pts[ch.pts.length - 1] : ch.pts[0], d = dirAt(ch.pts, end);
    for (const c of cuts) { if (c.kind && c.kind !== ch.kind) continue; const dist = sd(p, c), dn = dot(d, c.N);
      if (dist > 0 && dist < 30 && dn < -0.5) { const q = add(p, d, dist / -dn + 3); if (end) ch.pts.push(q); else ch.pts.unshift(q); } } }
  // clip at the cuts (a chain can split); each piece remembers the cut at each end
  let pieces = chains.map((ch) => ({ ...ch, cut0: null, cut1: null }));
  for (const c of cuts) { const next = [];
    for (const ch of pieces) { if (c.kind && c.kind !== ch.kind) { next.push(ch); continue; }
      let cur = null;
      for (let i = 0; i < ch.pts.length; i++) { const p = ch.pts[i], inn = sd(p, c) >= 0;
        if (i) { const q = ch.pts[i - 1], dq = sd(q, c), dp = sd(p, c);
          if ((dq >= 0) !== (dp >= 0)) { const x = add(q, sub(p, q), dq / (dq - dp));
            if (cur) { cur.pts.push(x); cur.cut1 = c; next.push(cur); cur = null; } else cur = { kind: ch.kind, ids: ch.ids, pts: [x], cut0: c, cut1: ch.cut1 }; } }
        if (inn) { if (!cur) cur = { kind: ch.kind, ids: ch.ids, pts: [], cut0: i ? null : ch.cut0, cut1: ch.cut1 }; cur.pts.push(p); } }
      if (cur) next.push(cur); }
    pieces = next.filter((ch) => ch.pts.length > 1); }
  // resample every ~4 m, smooth the kinks between OSM vertices, then read heights off the bed surface
  const tracks = [];
  for (const ch of pieces) {
    const L = []; let tot = 0; for (let i = 0; i < ch.pts.length; i++) { if (i) tot += Math.hypot(ch.pts[i][0] - ch.pts[i - 1][0], ch.pts[i][1] - ch.pts[i - 1][1]); L.push(tot); }
    if (tot < 3) continue;
    const n = Math.max(1, Math.ceil(tot / 4)), pts = [];
    for (let k = 0, j = 1; k <= n; k++) { const s = tot * k / n; while (j < L.length - 1 && L[j] < s) j++; const f = (s - L[j - 1]) / ((L[j] - L[j - 1]) || 1); pts.push(add(ch.pts[j - 1], sub(ch.pts[j], ch.pts[j - 1]), Math.max(0, Math.min(1, f)))); }
    for (let pass = 0; pass < 3; pass++) { const o = pts.map((p) => [...p]); for (let i = 1; i < pts.length - 1; i++) pts[i] = [(o[i - 1][0] + 2 * o[i][0] + o[i + 1][0]) / 4, (o[i - 1][1] + 2 * o[i][1] + o[i + 1][1]) / 4]; }
    const S = [0]; for (let i = 1; i < pts.length; i++) S.push(S[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const dirs = pts.map((p, i) => nrm(sub(pts[Math.min(i + 1, pts.length - 1)], pts[Math.max(i - 1, 0)])));
    // the viaducts: crossings of the same street within 30 m merged (dual carriageways round a centre pier)
    const xs = [];
    for (const x of xings(pts)) { const nu = [-x.u[1], x.u[0]], o = xs.find((y) => y.name === x.name && Math.abs(y.s - x.s) < 30);
      if (o) { const sep = Math.abs(dot(sub(x.c, o.c0), o.nu)); o.c = add(o.c0, sub(x.c, o.c0), 0.5); o.s = (o.s0 + x.s) / 2; o.W = Math.max(STREET_W, sep / 2 + 6.5); }
      else xs.push({ ...x, c0: x.c, s0: x.s, nu, W: STREET_W }); }
    tracks.push({ id: ch.ids[0], ids: ch.ids, kind: ch.kind, pts: pts.map((p) => [p[0], p[1], H(p)]), S, dirs, xs, cut0: ch.cut0, cut1: ch.cut1 });
  }
  return { tracks, streets, H };
}

// The horizontal alignment (centreline of the two new tracks) and its profile, in the origin's local metres.
function design(origin) {
  const P = proj(origin);
  const { tracks, streets, H } = railroad(P);
  const w = P(...COR_W), e = P(...COR_E), d = nrm(sub(e, w)), n = [d[1], -d[0]];     // n: left of east = north
  const p0 = add(w, n, OFFSET), a = P(...RI_A), r = nrm(sub(P(...RI_B), a));
  // intersection X of the offset corridor line and the Rock Island line
  const den = d[0] * r[1] - d[1] * r[0], t = ((a[0] - p0[0]) * r[1] - (a[1] - p0[1]) * r[0]) / den, X = add(p0, d, t);
  const delta = Math.acos(d[0] * r[0] + d[1] * r[1]), tl = RADIUS * Math.tan(delta / 2);
  const TC = add(X, d, -tl), CT = add(X, r, tl), C = add(TC, n, RADIUS);
  const S = P(START_LON, COR_W[1] + (COR_E[1] - COR_W[1]) * (START_LON - COR_W[0]) / (COR_E[0] - COR_W[0]));
  const start = add(p0, d, ((S[0] - p0[0]) * d[0] + (S[1] - p0[1]) * d[1]));
  const sTC = Math.hypot(...sub(TC, start)), sCT = sTC + RADIUS * delta, sEnd = sCT + EXTRA;
  const v0 = sub(TC, C), sgn = Math.sign(d[0] * r[1] - d[1] * r[0]);
  const at = (s) => {
    if (s <= sTC) return { p: add(start, d, s), dir: d };
    if (s >= sCT) return { p: add(CT, r, s - sCT), dir: r };
    const f = (s - sTC) / RADIUS * sgn, c = Math.cos(f), si = Math.sin(f);
    const v = [v0[0] * c - v0[1] * si, v0[0] * si + v0[1] * c];
    return { p: add(C, v), dir: nrm([-v[1] * sgn, v[0] * sgn]) };
  };
  // the two tracks' offsets (+ = left/north of the direction of travel): both start on the SouthWest main's centreline
  // (-OFFSET) and leave it on S-curves (a turnout), the north track first, to their final places
  const offs = (s) => [-OFFSET + (OFFSET - CTRS / 2) * sstep(40, TURN, s), -OFFSET + (OFFSET + CTRS / 2) * sstep(0, TURN - 30, s)];
  const near = (p, list, test) => { for (const tr of list) for (let i = 1; i < tr.pts.length; i++) { const [dd, tt] = segDist(p, tr.pts[i - 1], tr.pts[i]); if (test(dd, tr, i, tt)) return true; } return false; };
  // a street crossing (at more than ~35 degrees) within rad of p, for a line heading dir
  const crossing = (p, dir, rad) => near(p, streets, (dd, tr, i) => { if (dd >= rad) return false; const u = nrm(sub(tr.pts[i], tr.pts[i - 1])); return Math.abs(u[0] * dir[0] + u[1] * dir[1]) < 0.82; });
  const ds = 4, N = Math.ceil(sEnd / ds), st = [];
  for (let i = 0; i <= N; i++) { const s = Math.min(sEnd, i * ds); const q = { s, ...at(s), o: offs(s) }; q.base = H(q.p) - TOPDROP + 0.05 + 0.6; st.push(q); }
  // base: the new deck/fill top 5 cm above the existing bed surface (so the new fill on the corridor sits on its top)
  const END = at(sEnd).p, yA = st[0].base, yT = st[st.length - 1].base;
  // clearance requirements: every existing (non-Rock Island) track passing under the deck, past the first 120 m
  const req = [];
  for (const q of st) {
    if (q.s < 120) continue;
    let need = -1e9;
    for (const tr of tracks) if (tr.kind !== "ri") for (let i = 1; i < tr.pts.length; i++) {
      const [dd, tt] = segDist(q.p, tr.pts[i - 1], tr.pts[i]);
      if (dd < HALF + CTRS / 2 + 0.5) need = Math.max(need, tr.pts[i - 1][2] + (tr.pts[i][2] - tr.pts[i - 1][2]) * tt + CLEAR + DEPTH);
    }
    if (need > -1e9) req.push([q.s, need + 0.3]);
  }
  for (const q of st) {
    let y = q.base;
    for (const [s, h] of req) y = Math.max(y, h - GRADE * Math.abs(q.s - s));
    q.y = y;
  }
  // fill the sags between requirements (a level top over the crossings), then round the grade breaks
  if (req.length) { const s0 = req[0][0], s1 = req[req.length - 1][0], h = Math.max(...req.map((x) => x[1]));
    for (const q of st) if (q.s >= s0 && q.s <= s1) q.y = Math.max(q.y, h); }
  // no step steeper than the grade (raise the low side), then ~60 m vertical curves; never below the existing bed
  for (let i = 1; i < st.length; i++) st[i].y = Math.max(st[i].y, st[i - 1].y - GRADE * 0.97 * (st[i].s - st[i - 1].s));
  for (let i = st.length - 2; i >= 0; i--) st[i].y = Math.max(st[i].y, st[i + 1].y - GRADE * 0.97 * (st[i + 1].s - st[i].s));
  for (let pass = 0; pass < 4; pass++) { const ys = st.map((q) => q.y); st.forEach((q, i) => { if (i > 0 && i < st.length - 1) { let t = 0, c = 0; for (let j = i - 3; j <= i + 3; j++) { t += ys[Math.max(0, Math.min(ys.length - 1, j))]; c++; } q.y = t / c; } }); }
  for (const q of st) q.y = Math.max(q.y, q.base);
  // elevated (deck on piers) or retained fill
  for (const q of st) {
    const under = q.s >= 120 && req.some(([s]) => Math.abs(s - q.s) < 3);
    const street = crossing(q.p, q.dir, STREET_W + 1);
    q.elev = q.y >= ELEV_MIN || under || street;
  }
  return { P, H, st, tracks, streets, start, TC, CT, END, sEnd, yA, yT, req, near, crossing };
}

export function rockIslandConnectionDesign(origin = ROCK_ISLAND_CONNECTION_CENTRE) {
  const D = design(origin);
  let g = 0; for (let i = 1; i < D.st.length; i++) g = Math.max(g, Math.abs(D.st[i].y - D.st[i - 1].y) / (D.st[i].s - D.st[i - 1].s));
  return { length: D.sEnd, yStart: D.yA, yEnd: D.yT, yMax: Math.max(...D.st.map((q) => q.y)), maxGrade: g, TC: D.TC, CT: D.CT, END: D.END, stations: D.st.map((q) => [q.s, q.p[0], q.p[1], q.y, q.elev ? 1 : 0]) };
}

// The new structure's footprint (local metres, closed ring [x, z, ...]): clears the map's buildings and trees.
export function rockIslandConnectionSite(origin = ROCK_ISLAND_CONNECTION_CENTRE) {
  const { st } = design(origin), L = [], R = [];
  for (const q of st) { const n = [q.dir[1], -q.dir[0]]; L.push(add(q.p, n, Math.max(...q.o) + HALF + 1)); R.push(add(q.p, n, Math.min(...q.o) - HALF - 1)); }
  const ring = [...L, ...R.reverse()]; ring.push(ring[0]);
  return ring.flat();
}

// Footprints of the existing buildings the alignment would remove, as closed rings [x, z, ...] in local metres.
export function rockIslandConnectionBuildingFootprints(origin = ROCK_ISLAND_CONNECTION_CENTRE) {
  const P = proj(origin);
  return REMOVED.map(([, , ...f]) => { const out = []; for (let i = 0; i < f.length; i += 2) out.push(...P(f[i], f[i + 1])); if (out[0] !== out[out.length - 2] || out[1] !== out[out.length - 1]) out.push(out[0], out[1]); return out; });
}
export const ROCK_ISLAND_CONNECTION_REMOVED = REMOVED.map(([id, what]) => ({ osm: id, what }));

export function buildRockIslandConnection({ THREE, origin = ROCK_ISLAND_CONNECTION_CENTRE, existing = true } = {}) {
  const D = design(origin), { st, H } = D;
  // p*: proposed (light); e*: existing. psoff (deck undersides, piers) and the existing decks get some emissive light
  // so they read under the map's flat top-down lighting.
  const COL = { pconc: 0xe2ded3, pcap: 0xd3cfc3, pwall: 0xdcd7ca, psoff: 0xe6e2d8, pball: 0xb9b2a6, rail: 0x6e6862, eball: 0x7a7168, efill: 0x6f7a58, eabut: 0x9c978d, edeck: 0x5f6870, ewall: 0x8f887d, ecap: 0x9a948a, etop: 0x5f5951 };
  const EMI = { psoff: 0x6e6b64, pconc: 0x1e1d1a, eabut: 0x2a2825, edeck: 0x2c3136, ewall: 0x1c1a17, ecap: 0x1c1a17 };
  const bin = {}, uv = {};
  const tri = (m, p, q, r, hint, t) => {
    const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2];
    const nn = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    if (Math.hypot(...nn) < 1e-7) return;
    const flip = nn[0] * hint[0] + nn[1] * hint[1] + nn[2] * hint[2] < 0;
    (bin[m] ||= []).push(...p, ...(flip ? r : q), ...(flip ? q : r));
    if (t) (uv[m] ||= []).push(...t[0], ...(flip ? t[2] : t[1]), ...(flip ? t[1] : t[2]));
  };
  const quad = (m, p, q, r, s, hint, t) => { tri(m, p, q, r, hint, t && [t[0], t[1], t[2]]); tri(m, p, r, s, hint, t && [t[0], t[2], t[3]]); };
  const UP = [0, 1, 0], DOWN = [0, -1, 0];
  const L3 = (p2, y) => [p2[0], y, p2[1]];
  // a box centred on p (2D), long axis along unit dir, sizes along/across, from y0 to y1
  const box = (m, p, dir, along, across, y0, y1) => {
    const a = [dir[0] * along / 2, dir[1] * along / 2], c = [-dir[1] * across / 2, dir[0] * across / 2];
    const k = [add(add(p, a), c), add(add(p, a), c, -1), add(add(p, a, -1), c, -1), add(add(p, a, -1), c)];
    quad(m, L3(k[0], y1), L3(k[1], y1), L3(k[2], y1), L3(k[3], y1), UP);
    quad(m, L3(k[0], y0), L3(k[1], y0), L3(k[2], y0), L3(k[3], y0), DOWN);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, mid = [(k[i][0] + k[j][0]) / 2 - p[0], 0, (k[i][1] + k[j][1]) / 2 - p[1]]; quad(m, L3(k[i], y0), L3(k[j], y0), L3(k[j], y1), L3(k[i], y1), mid); }
  };
  // a ribbon between two polylines of 3D points (same length); hint is the outward normal
  const ribbon = (m, A, B, hint, vA, vB, us) => { for (let i = 1; i < A.length; i++) quad(m, A[i - 1], B[i - 1], B[i], A[i], hint, us && [[us[0], vA[i - 1]], [us[1], vB[i - 1]], [us[1], vB[i]], [us[0], vA[i]]]); };

  // ---- the proposed flyover ----
  const side = (q, o) => add(q.p, [q.dir[1], -q.dir[0]], o);          // left of travel (north at the west end)
  // runs of elevated / fill stations
  const runs = []; for (const q of st) { const last = runs[runs.length - 1]; if (last && last.elev === q.elev) last.q.push(q); else { if (last) last.q.push(q); runs.push({ elev: q.elev, q: [q] }); } }
  const top = (q) => q.y - 0.6, bot = (q) => q.y - DEPTH;
  // the south edge runs close to the south new track while it is beside the SouthWest main (clear of its ballast)
  const lo = (q) => Math.min(...q.o) - (1.9 + (HALF - 1.9) * sstep(260, 340, q.s)), hi = (q) => Math.max(...q.o) + HALF;
  // no south parapet while the new fill is level with the corridor's top
  const ph = (q, sgn) => sgn < 0 && q.y - q.base < 0.8 ? 0 : 1.1;
  for (const run of runs) {
    const Q = run.q;
    const TL = Q.map((q) => L3(side(q, hi(q)), top(q))), TR = Q.map((q) => L3(side(q, lo(q)), top(q)));
    ribbon("pconc", TR, TL, UP);                                           // deck / fill top (under the ballast)
    // parapets / wall tops, both edges
    for (const [edge, sgn] of [[hi, 1], [lo, -1]]) {
      const Oe = Q.map((q) => L3(side(q, edge(q)), 0)), In = Q.map((q) => L3(side(q, edge(q) - sgn * 0.3), 0));
      const yT = (q) => top(q) + ph(q, sgn);
      const OT = Q.map((q, i) => [Oe[i][0], yT(q), Oe[i][2]]), IT = Q.map((q, i) => [In[i][0], yT(q), In[i][2]]), IB = Q.map((q, i) => [In[i][0], top(q), In[i][2]]);
      const OB = Q.map((q, i) => [Oe[i][0], run.elev ? bot(q) : 0, Oe[i][2]]);
      const nOut = (i) => { const q = Q[i], n = [q.dir[1], -q.dir[0]]; return [n[0] * sgn, 0, n[1] * sgn]; };
      for (let i = 1; i < Q.length; i++) {
        const no = nOut(i), ni = [-no[0], 0, -no[2]];
        quad(run.elev ? "pconc" : "pwall", OB[i - 1], OB[i], OT[i], OT[i - 1], no);        // outer face: deck edge or retaining wall
        quad("pcap", OT[i - 1], OT[i], IT[i], IT[i - 1], UP);                               // coping
        quad("pconc", IT[i - 1], IT[i], IB[i], IB[i - 1], ni);                              // inner face of parapet
      }
    }
    if (run.elev) { // deck soffit
      const BL = Q.map((q) => L3(side(q, hi(q)), bot(q))), BR = Q.map((q) => L3(side(q, lo(q)), bot(q)));
      ribbon("psoff", BL, BR, DOWN);
    } else { // the ends of a fill run: closed by abutment walls where it meets a deck
      for (const q of [Q[0], Q[Q.length - 1]]) { const h0 = q === Q[0] ? -1 : 1; quad("pwall", L3(side(q, lo(q)), 0), L3(side(q, hi(q)), 0), L3(side(q, hi(q)), top(q)), L3(side(q, lo(q)), top(q)), [q.dir[0] * h0, 0, q.dir[1] * h0]); }
    }
  }
  // piers: about every 28 m along elevated runs, nudged off existing tracks and streets
  const blocked = (p) => D.near(p, D.tracks, (dd) => dd < 4.5) || D.near(p, D.streets, (dd) => dd < 7.5);
  let lastPier = -1e9; const piers = [];
  for (const run of runs) if (run.elev) {
    const Q = run.q; const s0 = Q[0].s, s1 = Q[Q.length - 1].s;
    for (let s = s0 + 4; s <= s1 - 4; s += 4) {
      if (s - lastPier < 26) continue;
      const q = st.reduce((b, x) => Math.abs(x.s - s) < Math.abs(b.s - s) ? x : b, st[0]);
      const c = side(q, (Math.max(...q.o) + Math.min(...q.o)) / 2);
      if (blocked(c) || bot(q) < 1.2) continue;
      piers.push(q); lastPier = s;
    }
  }
  for (const q of piers) {
    const c = side(q, (Math.max(...q.o) + Math.min(...q.o)) / 2), w = hi(q) - lo(q);
    box("psoff", c, q.dir, 2.2, w - 0.6, bot(q) - 1.4, bot(q));
    box("psoff", c, q.dir, 1.8, 2.4, 0, bot(q) - 1.4);
  }
  // track: ballast-and-tie strips (textured) and rails
  const trackStrip = (m, mr, pts3, dirs, every = 1) => {   // pts3: [x, y, z] along the track, dirs: unit 2D directions; rails use every n-th point
    const A = [], B = [], vv = []; let v = 0;
    for (let i = 0; i < pts3.length; i++) { if (i) v += Math.hypot(pts3[i][0] - pts3[i - 1][0], pts3[i][2] - pts3[i - 1][2]) / 2.4;
      const n = [dirs[i][1], -dirs[i][0]]; A.push([pts3[i][0] + n[0] * 1.6, pts3[i][1], pts3[i][2] + n[1] * 1.6]); B.push([pts3[i][0] - n[0] * 1.6, pts3[i][1], pts3[i][2] - n[1] * 1.6]); vv.push(v); }
    ribbon(m, B, A, UP, vv, vv, [0, 1]);
    const ri = pts3.map((_, i) => i).filter((i) => i % every === 0 || i === pts3.length - 1);
    for (const g of [-0.72, 0.72]) {
      const R0 = [], R1 = [], T0 = [], T1 = [];
      for (const i of ri) { const n = [dirs[i][1], -dirs[i][0]], y = pts3[i][1];
        const a = [pts3[i][0] + n[0] * (g - 0.04), pts3[i][2] + n[1] * (g - 0.04)], b = [pts3[i][0] + n[0] * (g + 0.04), pts3[i][2] + n[1] * (g + 0.04)];
        R0.push([a[0], y, a[1]]); R1.push([b[0], y, b[1]]); T0.push([a[0], y + 0.16, a[1]]); T1.push([b[0], y + 0.16, b[1]]); }
      ribbon(mr, T0, T1, UP); ribbon(mr, R0, T0, [0, 0, 0]); ribbon(mr, R1, T1, [0, 0, 0]);
    }
  };
  for (const k of [0, 1]) trackStrip("pball", "rail", st.map((q) => L3(side(q, q.o[k]), q.y - 0.3)), st.map((q) => q.dir));

  // ---- the existing railroad beneath (as today) ----
  // Every embankment is a continuous strip along its smoothed track, all reading one bed surface H, so parallel and
  // merging embankments make one body with one cinder top. Each outer side is a concrete retaining wall (slight batter,
  // coping, pilasters every 8 m) or a grass slope, as the LiDAR shows (SIDES). At each street the embankment stops at
  // concrete abutments facing the street and a steel deck carries the tracks across.
  const Htop = (p) => H(p) - TOPDROP;
  const ZN = SIDES.map(([lo0, la0, lo1, la1, side, kind, a, b]) => { const A = D.P(lo0, la0), B = D.P(lo1, la1);
    return { x0: Math.min(A[0], B[0]), x1: Math.max(A[0], B[0]), z0: Math.min(A[1], B[1]), z1: Math.max(A[1], B[1]), side, kind, a, b }; });
  const compass = (n) => Math.abs(n[0]) > Math.abs(n[1]) ? (n[0] > 0 ? "E" : "W") : (n[1] > 0 ? "S" : "N");
  // every existing track station in a 20 m grid, to find a neighbouring track beside a station
  const grid = new Map(), cellK = (x, z) => Math.floor(x / 20) + "," + Math.floor(z / 20);
  D.tracks.forEach((t, ti) => t.pts.forEach((p) => { const k = cellK(p[0], p[1]); if (!grid.has(k)) grid.set(k, []); grid.get(k).push([p[0], p[1], ti]); }));
  // one side (sgn -1: the section's left, +1: its right) of station i of track ti: inside ("in", top runs halfway to the
  // neighbour), a wall (face at top) or a slope (top half-width, r run per rise)
  const sideOf = (ti, i, sgn) => {
    const tr = D.tracks[ti], p = tr.pts[i], d = tr.dirs[i], n = [d[1] * sgn, -d[0] * sgn];
    let l = 1e9; const cx = Math.floor(p[0] / 20), cz = Math.floor(p[1] / 20);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const q of grid.get((cx + a) + "," + (cz + b)) || []) {
      if (q[2] === ti) continue; const v = [q[0] - p[0], q[1] - p[1]]; if (Math.abs(dot(v, d)) > 3) continue;
      const o = dot(v, n); if (o > 0.5 && o < l) l = o; }
    if (l <= 12) return { k: "in", top: l / 2 + 0.4 };
    const c = compass(n), z = ZN.find((z) => p[0] >= z.x0 && p[0] <= z.x1 && p[1] >= z.z0 && p[1] <= z.z1 && (!z.side || z.side === c));
    if (z && z.kind === "wall") return { k: "wall", top: z.a };
    return { k: "slope", top: z ? z.a : BERM_W, r: z ? z.b : SLOPE };
  };
  // a cross-section [left toe, left top, right top, right toe] at station i of track tr with sides sd ([left, right]);
  // plane {P0, N}: slide each point along the track onto that plane (a viaduct abutment or a model edge)
  const section = (tr, i, plane, sd) => {
    const p = tr.pts[i], d = tr.dirs[i], n = [d[1], -d[0]];
    const toe = (s, sg) => { if (s.k === "in") return s.top; const h = Math.max(0.3, Htop(add(p, n, sg * s.top))); return s.top + (s.k === "wall" ? 0.02 : s.r) * h; };
    return [-toe(sd[0], -1), -sd[0].top, sd[1].top, toe(sd[1], 1)].map((o, k) => {
      let q = add(p, n, o);
      if (plane) { const dn = dot(d, plane.N); if (Math.abs(dn) > 0.05) q = add(q, d, -dot(sub(q, plane.P0), plane.N) / dn); }
      return [q[0], k === 1 || k === 2 ? Htop(q) : 0, q[1]];
    });
  };
  const pil = [];   // pilasters: [x, z, height, rotation about y]
  if (existing) for (const [ti, tr] of D.tracks.entries()) {
    const n = tr.pts.length, sides = tr.pts.map((_, i) => [sideOf(ti, i, -1), sideOf(ti, i, 1)]);
    trackStrip("eball", "rail", tr.pts.map((p) => [p[0], p[2] + 0.05, p[1]]), tr.dirs, 2);
    // which stations are clear of every viaduct gap (all four section points at least W from the street's centreline)
    const gapOf = (i) => { const sec = section(tr, i, null, sides[i]);
      for (const x of tr.xs) { if (Math.abs(tr.S[i] - x.s) > 80) continue; for (const q of sec) if (Math.abs(dot(sub([q[0], q[2]], x.c), x.nu)) < x.W) return x; }
      return null; };
    const gap = tr.pts.map((_, i) => gapOf(i));
    const abut = (x, i) => { const sg = Math.sign(dot(sub(tr.pts[i], x.c), x.nu)) || 1; return { P0: add(x.c, x.nu, sg * x.W), N: x.nu, mat: "eabut" }; };
    for (let i = 0; i < n;) {
      if (gap[i]) { i++; continue; }
      let j = i; while (j + 1 < n && !gap[j + 1]) j++;
      if (j > i) {
        const pa = i === 0 ? tr.cut0 : abut(gap[i - 1], i), pb = j === n - 1 ? tr.cut1 : abut(gap[j + 1], j);
        const secs = [section(tr, i, pa, sides[i])]; for (let k = i + 1; k < j; k++) secs.push(section(tr, k, null, sides[k])); secs.push(section(tr, j, pb, sides[j]));
        const ws = [0, 0];   // distance along each side's wall (texture u, pilaster spacing)
        for (let k = 1; k < secs.length; k++) {
          const a = secs[k - 1], b = secs[k], d = tr.dirs[i + Math.min(k, j - i)], nn = [d[1], -d[0]];
          quad("etop", a[1], a[2], b[2], b[1], UP);                                                  // cinder top
          for (const [s, o0, o1, sg] of [[0, 0, 1, -1], [1, 3, 2, 1]]) {
            const sa = sides[i + k - 1][s], sb = sides[i + k][s], no = [nn[0] * sg, 0, nn[1] * sg];
            const kind = sa.k === "slope" || sb.k === "slope" ? "slope" : sa.k === "wall" || sb.k === "wall" ? "wall" : null;
            if (kind === "slope") { quad("efill", a[o0], a[o1], b[o1], b[o0], [no[0], 0.6, no[2]]); ws[s] = 0; continue; }
            if (!kind) { ws[s] = 0; continue; }
            // the wall face (texture: an 8 m panel between expansion joints, 8 m tall)
            const L = Math.hypot(b[o1][0] - a[o1][0], b[o1][2] - a[o1][2]), u0 = ws[s] / 8, u1 = (ws[s] + L) / 8;
            quad("ewall", a[o0], b[o0], b[o1], a[o1], no, [[u0, a[o0][1] / 8], [u1, b[o0][1] / 8], [u1, b[o1][1] / 8], [u0, a[o1][1] / 8]]);
            if (sa.k === "wall" && sb.k === "wall") {
              // coping: 0.35 m tall, overhanging the face by 0.15 m, 0.5 m wide
              const off = (pt, o, y) => [pt[0] + nn[0] * sg * o, y, pt[2] + nn[1] * sg * o];
              const Oa = off(a[o1], 0.15, a[o1][1] + 0.35), Ob = off(b[o1], 0.15, b[o1][1] + 0.35), Ia = off(a[o1], -0.35, a[o1][1] + 0.35), Ib = off(b[o1], -0.35, b[o1][1] + 0.35);
              quad("ecap", off(a[o1], 0.15, a[o1][1] - 0.3), off(b[o1], 0.15, b[o1][1] - 0.3), Ob, Oa, no);
              quad("ecap", Oa, Ob, Ib, Ia, UP);
              quad("ecap", Ia, Ib, off(b[o1], -0.35, b[o1][1]), off(a[o1], -0.35, a[o1][1]), [-no[0], 0, -no[2]]);
              // pilasters at every 8 m joint along the wall (instanced below)
              for (let m = Math.ceil((ws[s] + 0.01) / 8) * 8; m < ws[s] + L; m += 8) {
                const f = (m - ws[s]) / L, x = a[o1][0] + (b[o1][0] - a[o1][0]) * f, z = a[o1][2] + (b[o1][2] - a[o1][2]) * f, y = a[o1][1] + (b[o1][1] - a[o1][1]) * f;
                pil.push([x + nn[0] * sg * 0.15, z + nn[1] * sg * 0.15, y + 0.05, Math.atan2(-(b[o1][2] - a[o1][2]), b[o1][0] - a[o1][0])]);
              }
            }
            ws[s] += L;
          }
        }
        // end faces: abutment walls at viaducts, a plain cut at the model's edge or a loose end
        for (const [sec, pl, sgn, di] of [[secs[0], pa, -1, i], [secs[secs.length - 1], pb, 1, j]]) {
          const d = tr.dirs[di], mat = pl ? pl.mat : "efill";
          quad(mat, sec[0], sec[1], sec[2], sec[3], [d[0] * sgn, 0, d[1] * sgn]);
          if (mat === "eabut") quad("eabut", sec[1], sec[2], [sec[2][0], sec[2][1] + 0.3, sec[2][2]], [sec[1][0], sec[1][1] + 0.3, sec[1][2]], [d[0] * sgn, 0, d[1] * sgn]);   // backwall
        }
      }
      i = j + 1;
    }
    // the viaduct decks: from abutment to abutment (bearing 0.4 m on each), the bed's width, top at the embankment top
    for (const x of tr.xs) {
      let k = 0; while (k < n - 1 && tr.S[k + 1] < x.s) k++;
      const f = Math.max(0, Math.min(1, (x.s - tr.S[k]) / ((tr.S[k + 1] - tr.S[k]) || 1))), c = add(tr.pts[k], sub(tr.pts[k + 1] || tr.pts[k], tr.pts[k]), f), d = tr.dirs[k], nn = [d[1], -d[0]];
      const dn = dot(d, x.nu); if (Math.abs(dn) < 0.05) continue;
      const corner = (o, sg) => { const q = add(c, nn, o); return add(q, d, -dot(sub(q, add(x.c, x.nu, sg * (x.W + 0.4))), x.nu) / dn); };
      const T = [], B = [], wl = sides[k][0].top - 0.1, wr = sides[k][1].top - 0.1;   // the deck spans the embankment's top
      for (const [o, sg] of [[-wl, -1], [wr, -1], [wr, 1], [-wl, 1]]) { const q = corner(o, sg), y = Htop(q); T.push([q[0], y, q[1]]); B.push([q[0], y - DECK_D, q[1]]); }
      quad("edeck", T[0], T[1], T[2], T[3], UP); quad("edeck", B[0], B[1], B[2], B[3], DOWN);
      quad("edeck", B[0], B[3], T[3], T[0], [-nn[0], 0, -nn[1]]); quad("edeck", B[1], B[2], T[2], T[1], [nn[0], 0, nn[1]]);
    }
  }

  // ---- meshes, one per material ----
  const tieTex = (() => {
    if (typeof document === "undefined") return null;
    const cv = document.createElement("canvas"); cv.width = 128; cv.height = 256; const g = cv.getContext("2d");
    g.fillStyle = "#a9a296"; g.fillRect(0, 0, 128, 256);
    g.fillStyle = "#6b6259"; for (let i = 0; i < 4; i++) g.fillRect(10, i * 64 + 18, 108, 26);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  // the existing retaining walls: one 8 m x 8 m panel of weathered concrete (darker than the proposed work): form-board
  // lines, rain streaks below the coping and a dark expansion joint at the panel's edge; streaks from a seeded sequence
  const wallTex = (() => {
    if (typeof document === "undefined") return null;
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d");
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.fillStyle = "#8f887d"; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 26; i++) { const x = rnd() * 256, w = 2 + rnd() * 10; g.fillStyle = `rgba(${55 + rnd() * 20},${50 + rnd() * 15},45,${0.08 + rnd() * 0.14})`; g.fillRect(x, 0, w, 80 + rnd() * 176); }
    g.fillStyle = "rgba(255,250,240,0.05)"; for (let y = 16; y < 256; y += 32) g.fillRect(0, y, 256, 2);
    g.fillStyle = "#4b463f"; g.fillRect(0, 0, 3, 256);
    const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const group = new THREE.Group(); group.name = "rock-island-connection";
  const mats = {};
  for (const [m, pos] of Object.entries(bin)) {
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    if (uv[m] && uv[m].length / 2 === pos.length / 3) geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv[m], 2));
    geo.computeVertexNormals();
    const map = geo.getAttribute("uv") ? (m === "pball" || m === "eball" ? tieTex : m === "ewall" ? wallTex : null) : null;
    const mat = new THREE.MeshStandardMaterial({ color: map ? (m === "eball" ? 0xb8b0a8 : 0xffffff) : COL[m], map, roughness: m === "rail" ? 0.5 : 0.92, metalness: m === "rail" ? 0.3 : 0 });
    if (EMI[m]) mat.emissive = new THREE.Color(EMI[m]);
    mat.name = m; if (m === "rail" || m === "eabut") mat.side = THREE.DoubleSide;
    mats[m] = mat;
    const mesh = new THREE.Mesh(geo, mat); mesh.name = m; group.add(mesh);
  }
  // the walls' pilasters: one box, instanced (0.7 m along the wall, 0.4 m deep, ground to coping), in the coping's material
  if (pil.length) {
    const geo = new THREE.BoxGeometry(1, 1, 1); geo.translate(0, 0.5, 0);
    const im = new THREE.InstancedMesh(geo, mats.ecap, pil.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0);
    pil.forEach(([x, z, h, a], k) => { m4.compose(new THREE.Vector3(x, 0, z), q.setFromAxisAngle(Y, a), new THREE.Vector3(0.7, h, 0.4)); im.setMatrixAt(k, m4); });
    im.name = "pilasters"; group.add(im);
  }
  return group;
}
