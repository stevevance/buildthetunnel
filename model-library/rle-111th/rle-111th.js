// The CTA Red Line Extension's 111th Street station (Roseland), as CTA and its design-builder Walsh-VINCI Transit Community
// Partners show it: an elevated station on the extension's concrete guideway, which runs beside the Union Pacific (old C&WI)
// tracks just east of them, north of 111th Street, between the UP and the Agape Center (CRU Inner City). Not part of the
// CrossTowner network and not in any film: a standalone model for fun and for sharing as glTF. Version 2 (November 28, 2026)
// is built from the shared RLE parts kit (rle-kit.js), so it looks like 103rd, Michigan and 130th, with the heights, track
// spacing, street span and crossover from CTA's 2022 plan-and-profile drawings (refs/rle/DIMENSIONS.md). Version 3 (November 28,
// 2026) moves to kit v3 (hammerhead piers whose caps carry the station deck's edge beams on pedestals, platform signs with the
// grid address, mid-landings on the stairs, the monolith sign, one merged mesh per material through K.bake) and rebuilds the
// plaza from CTA's June 18, 2026 plaza renderings, each matched from a solved camera (VIS02 from above the Agape Center's roof,
// VIS03 at eye level under the deck's east edge looking south, VIS04A and VIS04B from the plaza's north end looking south-west):
// see "the plaza" below. Version 3 (December 22, 2026): the kit's "fine" finish, about 207,000 triangles,
// 61 materials; see rle-111th.md. Counts before it: 184,129 triangles, 65 meshes (one instanced), 64 materials in the glTF; builds in
// about 0.3 s. Camera solves and side-by-sides: the session scratchpad's rle/111th-v3/ (solve.mjs, cams-r2.json).
//
// What it draws (kit parts unless marked "module"):
//   - The guideway from the scissors crossover north of the station to the curve south of 111th Street: the kit's box girder,
//     9.24 m wide between stations and 16.0 m through the platforms (12 m tapers), on the kit's round piers with hammerhead caps
//     (14 m caps under the station deck). The kit's parts are straight, so the module chains them along the line's curve
//     (module: centreline() and span(), below): pieces of at most 8 m (2 m in the tapers), each a chord of the curve, pitched
//     to the drawings' top-of-rail profile, overlapping 0.25 m so the joints don't open on the outside of the curve. The two
//     straight platforms are single pieces. A CTA roundel on each side of the girder over 111th Street.
//   - Two tracks 3.96 m apart, direct-fixed, with the third rail between them; a scissors crossover (module: its diagonal rails)
//     at stations 108+31 to 110+75, just north of the platforms.
//   - Two side platforms, 158.5 m (520 ft) long and 4.4 m wide, 1.07 m above the rails, from just north of 111th to station 111+92; the
//     kit's single canopies over the south 105 m, with glass windscreens; the kit's "111th" signs (white with red arrow tabs; VIS02 shows them grey).
//   - The red vertical circulation: an elevator tower at the south end of each platform (the east one at the stationhouse's
//     north-east corner), an enclosed stair from the walkway beside the Agape Center up to the east platform, rising south to a landing beside the tower (no posts; plate stringers),
//     and the exit-only auxiliary stairs down from each platform's north end.
//   - The stationhouse on the north side of 111th Street (dark brown-grey brick, "111th Station" twice, glass entrance), its
//     front on the sidewalk, partly under the guideway.
//   - Module (site): 111th Street with its sidewalks and bollards, the plaza under and east of the guideway north of the
//     stationhouse (pavers, planters, trees, benches, seat blocks, light poles, bike racks), the walkway between the station and
//     the Agape Center, the parking lot under and east of the line south of 111th Street, and the two UP tracks to the west.
//   - Life: people on the platforms, the plaza and the sidewalk, a stopped northbound 8-car 7000-series train at the north half
//     of the east platform (as in the April 2025 aerial), and a CTA #111 bus on 111th Street (no rendering shows one).
//
// Where the numbers come from:
//   - CTA's 2022 Final EIS plan-and-profile sheets CT-1011 to CT-1013 (refs/rle/DIMENSIONS.md, dimensions.json): the top of
//     rail (TOR), from the profile every 100 ft (TOR elevation minus the station zone's mean ground, 26.33 ft city datum), which
//     puts the rails 8.40 to 8.88 m above the ground through the station and 8.9 m over 111th Street (the street's crown is
//     0.3 m above the model's ground); the 13 ft (3.96 m) track centres between stations; the 16.0 m station deck and 9.24 m
//     deck between stations; the scissors crossover at 108+31 to 110+75; the entrances at 111+89 to 117+23, which bracket the
//     platforms; the stationhouse's south end at 117+23. The 2015 Draft EIS sections (FEIS appendix part 2, p49): the 75 ft
//     (22.9 m) span over 111th Street, the 85 ft (25.9 m) typical span, 7'-6" (2.29 m) from TOR to the girder's soffit (so the
//     clearance over 111th is about 6.4 m) and the 8 ft column.
//   - Stationing: increases southward; station 117+59 is put on the model's origin (111th Street's centreline at the guideway),
//     which puts the stationhouse's south end (117+23) on the sidewalk, as in the renderings (the drawings place 111th Street
//     at about 117+60 to 118+40, plus or minus 50 ft).
//   - CTA's renderings (transitchicago.com/rle/renderings) for everything the drawings don't show, and the layout: the April
//     8, 2025 aerial and the June 18, 2026 platform view (VIS02) both show side platforms, each at the deck's edge with its own
//     canopy on columns along the outer edge, and the trains between them (the 2022 drawings show an island platform with the
//     tracks spread to 10.71 m; the renderings are the newer design, so this model follows them, with the drawings' 3.96 m
//     between-station track spacing, which fits two 4.4 m side platforms on the same 16.0 m deck). The May 22, 2026 stationhouse
//     view (VIS01) for the stationhouse, its brick and signs, the east tower and the stair behind it, the pier cap over the
//     stationhouse, the walkway beside the Agape Center. The plaza views (VIS02 to VIS04B) for the single round piers with wide
//     hammerhead caps, the planting, paths and seating under the tracks.
//   - Position: Chicago Cityscape's stations_cta gid 151 ("111th Street (RLE, proposed)", -87.632524, 41.692470) is the
//     origin. OpenStreetMap's RLE construction ways 1125364745 and 1524103124 give the centreline (their midpoint) and its curve
//     south of 111th; the UP Villa Grove Subdivision ways 58060389 and 58064707 the freight tracks. Nearmap's March 2026
//     vertical survey: the Agape Center's roof at x 27 to 58 m, z -41 to -10 m.
//   - Ground: Cook County's 2022 LiDAR (ISGS IL_Cook_DTM_2022): flat, 184.4 to 184.7 m NAVD88 along the line; y = 0 is 184.6 m.
//   Assumed: the platform height (1.07 m over the rails, the 7000-series floor; no drawing gives it) and the platforms' ends
//   (none drawn); the side-platform layout and track spacing at the station (see above); the canopies' length; the pier
//   positions (85 ft spans counted from the 111th Street span; 2015 spans, not 2022) and the piers' shape (from the renderings);
//   the girder's section (the kit's); the towers' and stairs' sizes and positions (from the renderings); the stationhouse's size
//   (17.5 x 22 m; the 2022 footprint is 15.8 x 33.8 m, but the renderings show the plaza where its north part would be); the
//   plaza's layout and furniture; the parking lot's stalls (the 2022 sheet's 147 x 70 m lot at 119+00 to 123+80, under and east
//   of the structure, cut off where the model's guideway ends); the bus, the train and the people.
//
// Local metres: x = (lon - lon0) * 111320 * cos(lat0) east, z = (lat0 - lat) * 111070 south, y up. Nothing is random: the kit
// varies things through its seeded hash(), and its textures are drawn on canvas in code.

import { rleKit, KIT_DEFAULTS } from "../rle-kit/rle-kit.js";

export const RLE_111TH_BBOX = [-87.63338, 41.69072, -87.63112, 41.69515];   // [west, south, east, north], round everything drawn
export const RLE_111TH_CENTRE = [-87.632524, 41.69247];          // stations_cta gid 151: on 111th Street, at the guideway

// ---- the guideway's centreline, local metres from the centre, north to south (OpenStreetMap's two tracks' midpoint, made
// straight through the platforms) ----
const CTRL = [[1.0, -320], [1.2, -300], [1.65, -290], [3.1, -219], [4.25, -167], [5.9, -92], [7.68, -12], [10.6, 22], [19.2, 64.3], [43.65, 168.4], [62, 228], [80, 280]];
const Z_NORTH = -296, Z_SOUTH = 192;                             // where the model's guideway ends

// ---- CTA's 2022 drawings (refs/rle/dimensions.json, 111th): stationing in feet, increasing southward ----
const FT = 0.3048;
const STA0 = 11759;                                              // the station at the origin (111th Street at the guideway)
const PROFILE = [[10400, 56.69], [10500, 54.38], [10600, 52.98], [10700, 52.48], [10800, 52.71], [10900, 53.01], [11000, 53.31],
  [11100, 53.61], [11200, 53.91], [11300, 54.21], [11400, 54.51], [11500, 54.81], [11600, 55.11], [11700, 55.41], [11800, 55.63],
  [11900, 55.41], [12000, 55.11], [12100, 54.81], [12200, 54.51], [12300, 54.21], [12400, 53.91]];   // [station, TOR (ft, city datum)]
const GROUND_FT = 26.33;                                         // the station zone's mean ground in the profile (111+80 to 117+20)
const torAtSta = (sta) => {
  const P = PROFILE; if (sta <= P[0][0]) return (P[0][1] - GROUND_FT) * FT;
  for (let i = 1; i < P.length; i++) if (sta <= P[i][0]) { const f = (sta - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return (P[i - 1][1] + f * (P[i][1] - P[i - 1][1]) - GROUND_FT) * FT; }
  return (P[P.length - 1][1] - GROUND_FT) * FT;
};
const PLAT_N_STA = 11192, PLAT_S_STA = 11712;                    // the platforms' ends: 520 ft, the FEIS length (assumed ends; south of the scissors, 110+75)
const XO_N_STA = 10831, XO_S_STA = 11075;                        // the scissors crossover
const CANOPY_LEN = 105;                                          // the canopies cover the south 105 m
// the section (metres)
const TC = 3.96 / 2;                                             // track centres +-1.98 (13 ft between them)
const TOR_D = 0.35;                                              // top of rail above the deck
const PLAT_H = 1.07;                                             // platform above top of rail (assumed)
const SOFFIT_BELOW_TOR = 2.29;                                   // 7'-6" (2015)
const P_EDGE = TC + 1.55, P_W = 4.4;                             // the platforms: edge 3.53 m from the centreline, 4.4 m wide
const W_STATION = 16.0, W_LINE = 9.24;                           // deck widths

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}

// The ground the model stands on, as closed rings of local metres [x0, z0, x1, z1, ..., x0, z0], for clearing OpenStreetMap's
// buildings that were demolished for the extension: the guideway's right-of-way (9 m each side of the centreline) from end
// to end, and the station's block (the stationhouse, towers, stairs and plaza) from 111th Street to the auxiliary exits.
export function rle111thSite(origin = RLE_111TH_CENTRE) {
  const [cx, cz] = local(origin)(...RLE_111TH_CENTRE);
  const path = centreline();
  const W = 9, left = [], right = [];
  for (let s = 0; s <= path.len; s += 5) {
    const p = path.at(Math.min(s, path.len));
    left.push([p.x - p.ex * W, p.z - p.ez * W]); right.push([p.x + p.ex * W, p.z + p.ez * W]);
  }
  const ring = (pts) => { const r = pts.flatMap(([x, z]) => [cx + x, cz + z]); return [...r, r[0], r[1]]; };
  return [
    ring([...right, ...left.reverse()]),
    ring([[-11, -8], [25, -8], [25, -41], [34, -41], [34, -205], [-11, -205]]),
  ];
}

// The curve helper: the centreline as a function of arc length s from the north end (position, the unit tangent heading
// south, and the unit vector to the east of the line). Centripetal Catmull-Rom through CTRL, sampled finely, cut to
// Z_NORTH..Z_SOUTH and re-measured.
function centreline() {
  const seg = [], P = CTRL;
  for (let i = 0; i < P.length - 3; i++) {
    const [p0, p1, p2, p3] = [P[i], P[i + 1], P[i + 2], P[i + 3]];
    const d = (a, b) => Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.5);
    const t0 = 0, t1 = t0 + d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
    const lerp = (a, b, ta, tb, t) => [a[0] + (b[0] - a[0]) * (t - ta) / (tb - ta), a[1] + (b[1] - a[1]) * (t - ta) / (tb - ta)];
    const n = 200;
    for (let k = 0; k < n; k++) {
      const t = t1 + (t2 - t1) * k / n;
      const A1 = lerp(p0, p1, t0, t1, t), A2 = lerp(p1, p2, t1, t2, t), A3 = lerp(p2, p3, t2, t3, t);
      const B1 = lerp(A1, A2, t0, t2, t), B2 = lerp(A2, A3, t1, t3, t);
      seg.push(lerp(B1, B2, t1, t2, t));
    }
  }
  const pts = seg.filter(([, z]) => z >= Z_NORTH && z <= Z_SOUTH);
  const S = [0];
  for (let i = 1; i < pts.length; i++) S.push(S[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = S[S.length - 1];
  const at = (s) => {
    s = Math.max(0, Math.min(len, s));
    let lo = 0, hi = S.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; }
    const f = (s - S[lo]) / ((S[hi] - S[lo]) || 1);
    const x = pts[lo][0] + (pts[hi][0] - pts[lo][0]) * f, z = pts[lo][1] + (pts[hi][1] - pts[lo][1]) * f;
    const a = Math.max(0, lo - 2), b = Math.min(pts.length - 1, hi + 2);
    let tx = pts[b][0] - pts[a][0], tz = pts[b][1] - pts[a][1];
    const l = Math.hypot(tx, tz); tx /= l; tz /= l;                                   // heading south
    return { x, z, tx, tz, ex: tz, ez: -tx };                                       // east of the line
  };
  const sAtZ = (z) => { for (let i = 1; i < pts.length; i++) if (pts[i][1] >= z) return S[i - 1] + (S[i] - S[i - 1]) * (z - pts[i - 1][1]) / (pts[i][1] - pts[i - 1][1]); return len; };
  return { len, at, sAtZ };
}

// The new buildings' outlines (the stationhouse, the two towers, the two exit enclosures), as closed rings [x0, z0, ...] of
// local metres round origin, for a map's own buildings standing there
export function rle111thBuildingFootprints(origin = RLE_111TH_CENTRE) {
  const [cx, cz] = local(origin)(...RLE_111TH_CENTRE), path = centreline(), s0 = path.sAtZ(0), sTow = path.sAtZ(-17), sTop = s0 + (PLAT_N_STA - STA0) * FT + 12, rise = torAtSta(PLAT_N_STA + 12 / FT) + PLAT_H;
  const box = (s, u, a, b) => { const p = path.at(s), q = (da, du) => [cx + p.x + p.tx * da + p.ex * (u + du), cz + p.z + p.tz * da + p.ez * (u + du)]; return [q(-a, -b), q(a, -b), q(a, b), q(-a, b), q(-a, -b)].flat(); };
  const house = [[1, -33], [18.5, -33], [18.5, -11], [1, -11], [1, -33]].flatMap(([x, z]) => [cx + x, cz + z]);
  return [house, box(sTow, 10.1, 2.2, 2), box(sTow, -10.1, 2.2, 2), ...[1, -1].map((e) => box(sTop - rise * 1.6 - 4.5, e * 9.8, 2.5, 1.7))];
}

// train: false leaves out the stopped train (a platform view); parkingLot: false leaves out the parking lot south of 111th
// Street and its trees (Chicago Cityscape's development map draws the station without it)
// makeTrain(opts) builds the stopped train in place of the kit's train() (Chicago Cityscape passes in its CTA 7000-series)
// street: false leaves out 111th Street (its pavement, markings, curbs and sidewalks) and upTracks: false the Union
// Pacific's tracks: Chicago Cityscape's 360 views draw their own
export function buildRle111th({ THREE, origin = RLE_111TH_CENTRE, train = true, street = true, upTracks = true, parkingLot = true, makeTrain = null }) {
  const L = local(origin), [cx, cz] = L(...RLE_111TH_CENTRE), g = new THREE.Group();
  g.name = "rle-111th";
  g.position.set(cx, 0, cz);
  const K = rleKit({ THREE, seed: 111, finish: "fine" }), M = K.M;
  const path = centreline();
  const s0 = path.sAtZ(0);
  const sOf = (sta) => s0 + (sta - STA0) * FT;                                      // arc length at a station (ft)
  const torY = (s) => torAtSta(STA0 + (s - s0) / FT);                               // top of rail above the ground at s
  const deckY = (s) => torY(s) - TOR_D;
  const sPN = sOf(PLAT_N_STA), sPS = sOf(PLAT_S_STA), sCN = sPS - CANOPY_LEN;
  const surfY = (s) => torY(s) + PLAT_H;                                             // the platforms' walking surface

  // ======== helpers: placing straight kit parts on the curved, sloping line ========
  const at = (s, u = 0) => { const p = path.at(s); return [p.x + p.ex * u, p.z + p.ez * u]; };
  const yawAt = (s) => { const p = path.at(s); return Math.atan2(-p.tz, p.tx); };     // a kit part's +x heading south (its +z west)
  // a straight kit part (built along x, centred on x = 0) laid as the chord from arc length a to b, u east of the centreline,
  // its y = 0 at yA and yB at the ends (so it is pitched to the profile); flip turns it to face north (its +z then east)
  const span = (obj, a, b, u, yA, yB, flip = false) => {
    const [xa, za] = at(a, u), [xb, zb] = at(b, u), dx = xb - xa, dz = zb - za, len = Math.hypot(dx, dz);
    obj.position.set((xa + xb) / 2, (yA + yB) / 2, (za + zb) / 2);
    obj.rotation.set(0, Math.atan2(-dz, dx) + (flip ? Math.PI : 0), Math.atan2(yB - yA, len) * (flip ? -1 : 1));
    g.add(obj); return obj;
  };
  const chord = (a, b, u = 0) => { const [xa, za] = at(a, u), [xb, zb] = at(b, u); return Math.hypot(xb - xa, zb - za); };
  // a part standing on the ground at arc length s, u east, square to the line (flip: its +x north)
  const stand = (obj, s, u, y = 0, flip = false) => { const [x, z] = at(s, u); obj.position.set(x, y, z); obj.rotation.y = yawAt(s) + (flip ? Math.PI : 0); g.add(obj); return obj; };
  const put = (obj, x, y, z, ry = 0) => { obj.position.set(x, y, z); obj.rotation.y = ry; g.add(obj); return obj; };
  const boxMesh = (mat, x0, x1, y0, y1, z0, z1, name) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    if (name) m.name = name; g.add(m); return m;
  };

  // ======== the guideway: chained chords of the curve ========
  const wAt = (s) => {                                            // deck width: 16 m through the platforms, 12 m tapers
    const a = sPN - 3, b = sPS + 3, T = 12;
    if (s >= a && s <= b) return W_STATION;
    const d = s < a ? a - s : s - b;
    return d >= T ? W_LINE : W_STATION + (W_LINE - W_STATION) * d / T;
  };
  const breaks = [];
  { let s = 0;
    while (s < path.len - 0.01) {
      let next;
      if (s >= sPN - 3 - 0.01 && s < sPS + 3 - 0.01) next = sPS + 3;                 // the straight station deck: one piece
      else if ((s >= sPN - 15 - 0.01 && s < sPN - 3) || (s >= sPS + 3 - 0.01 && s < sPS + 15)) next = s + 12;   // the tapers: one piece each (until December 2026 six steps)
      else next = s + 8;
      if (s < sPN - 15 && next > sPN - 15) next = sPN - 15;
      if (s < sPS + 15 && next > sPS + 15 && s >= sPS + 3) next = sPS + 15;
      next = Math.min(next, path.len); breaks.push([s, next]); s = next;
    } }
  const guide = new THREE.Group(); guide.name = "guideway";
  for (const [a, b] of breaks) {
    const mid = (a + b) / 2, w = wAt(mid), station = w > W_LINE + 0.01;
    const depth = SOFFIT_BELOW_TOR - TOR_D;
    const deck = station && mid > sPN && mid < sPS, L = chord(a, b) + (station && !deck ? 0.02 : 0.25);
    const piece = K.guideway({ length: L, width: deck ? w : W_LINE, depth, soffitWidth: deck ? 9.0 : 5.4, parapets: deck ? [false, false] : [true, true] });
    // a taper is a line girder splayed out to the station deck's section at its station end
    if (station && !deck) piece.traverse((o) => { if (!o.isMesh || o.isInstancedMesh) return; const p = o.geometry.attributes.position, toStation = mid < sPN ? 1 : -1;
      for (let i = 0; i < p.count; i++) { const f = Math.max(0, Math.min(1, 0.5 + toStation * p.getX(i) / L)), z = p.getZ(i), q = Math.abs(z); if (q > 2) p.setZ(i, z + Math.sign(z) * f * (q > 3.45 ? (W_STATION - W_LINE) / 2 : 1.8)); }
      o.geometry.computeVertexNormals(); });
    span(piece, a, b, 0, deckY(a), deckY(b));
  }
  // the wide deck's end faces, closing its edge beams where the tapers meet it
  for (const s of [sPN - 3, sPS + 3]) for (const e of [-1, 1]) { const b = K.builder("deck end"); b.box("girder", -0.12, 0.12, -1.17, -0.02, -0.45, 0.45, 3); stand(b.done(), s, e * (W_STATION / 2 - 0.44), deckY(s)); }
  // the tracks (the same chords; plinths and rails)
  for (const [a, b] of breaks) span(K.trackPair({ length: chord(a, b) + 0.02, centres: 2 * TC, fasteners: false }), a, b, 0, deckY(a), deckY(b));
  // the scissors crossover (module): two diagonals between the tracks, each pair of rails eased from one track to the other
  { const xa = sOf(XO_N_STA), xb = sOf(XO_S_STA), n = 24, gauge = 0.7525;
    const railGeo = new THREE.BoxGeometry(1, 0.15, 0.075);
    const list = [];
    for (const dir of [1, -1]) for (const r of [-gauge, gauge]) for (let i = 0; i < n; i++) {
      const f0 = i / n, f1 = (i + 1) / n, e = (f) => 0.5 - 0.5 * Math.cos(Math.PI * f);
      const sa = xa + (xb - xa) * f0, sb = xa + (xb - xa) * f1, ua = dir * TC * (1 - 2 * e(f0)) + r, ub = dir * TC * (1 - 2 * e(f1)) + r;
      const [x0, z0] = at(sa, ua), [x1, z1] = at(sb, ub), len = Math.hypot(x1 - x0, z1 - z0);
      list.push([(x0 + x1) / 2, (torY(sa) + torY(sb)) / 2 - 0.1, (z0 + z1) / 2, Math.atan2(-(z1 - z0), x1 - x0), len]);
    }
    const im = new THREE.InstancedMesh(railGeo, M.rail, list.length), o = new THREE.Object3D();
    list.forEach(([x, y, z, yaw, len], i) => { o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.set(len + 0.02, 1, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.name = "scissors crossover rails"; g.add(im); }

  // ======== the piers: 75 ft over 111th Street, 85 ft spans either side, one at each end ========
  { const sN = path.sAtZ(-13.4), sS = sN + 22.9, list = [];
    for (let s = sN; s > 4; s -= 25.9) list.push(s);
    for (let s = sS; s < path.len - 4; s += 25.9) list.push(s);
    list.push(1.5, path.len - 1.5);
    for (const s of list) {
      const z = path.at(s).z;
      if ((z > -212 && z < -198) || (z > 98 && z < 113)) continue;                   // 110th Street, 111th Place
      const w = wAt(s), station = w > W_LINE + 0.01;
      // kit v6: station piers are hammerheads, a crossbeam across the deck out under the edge beams (Steven, November 28)
      const opts = station ? { style: "crossbeam", carryWidth: w - 0.5, depth: SOFFIT_BELOW_TOR - TOR_D, spine: 9.0 } : { capWidth: 6.4 };
      stand(K.pier({ height: torY(s) - SOFFIT_BELOW_TOR, radius: station ? 1.22 : 1.1, ...opts }), s, 0, 0, true);   // (turned so the drainpipe is on the north face, VIS03)
    }
  }
  // the roundel on each side of the girder over 111th Street (at z 3.2, clear of the deck's taper, which hid half of it at z -1)
  { const s = path.sAtZ(3.2), rg = new THREE.PlaneGeometry(2.0, 2.0), y = deckY(s) - 1.0;
    for (const side of [-1, 1]) {
      const [x, z] = at(s, side * (W_LINE / 2 + 0.12)), m = new THREE.Mesh(rg, K.signs.roundel("blue"));
      m.position.set(x, y, z); m.rotation.y = yawAt(s) + (side > 0 ? Math.PI : 0);   // facing out from the deck (until December 2026 it faced along the line)
      m.name = "CTA roundel"; g.add(m);
      const back = new THREE.Mesh(new THREE.CylinderGeometry(0.97, 0.97, 0.12, 32), M.darkSteel), [bx, bz] = at(s, side * (W_LINE / 2 + 0.04)); back.position.set(bx, y, bz); back.rotation.set(Math.PI / 2, m.rotation.y, 0, "YXZ"); g.add(back);   // its casing, fixed to the deck's edge
    } }

  // ======== the platforms and canopies ========
  const pLen = chord(sPN, sPS);
  for (const side of [1, -1]) {                                    // east (flipped: its +z points east), west
    const flip = side > 0;
    // windscreens under the canopy: the platform's local x runs north on the east side, south on the west
    const scr = flip ? [[-pLen / 2 + 1, -pLen / 2 + CANOPY_LEN - 1]] : [[pLen / 2 - CANOPY_LEN + 1, pLen / 2 - 1]];
    const signs = []; for (let x = -pLen / 2 + 12; x < pLen / 2 - 6; x += 24) signs.push(x);
    span(K.platform({ kind: "side", length: pLen, width: P_W, tor: TOR_D, height: PLAT_H, name: "111th", grid: "11100 S | 350 W", screens: scr, signs }), sPN, sPS, side * P_EDGE, deckY(sPN), deckY(sPS), flip);
    span(K.canopy({ length: CANOPY_LEN, kind: "single", width: P_W + 0.3, screens: false }), sCN, sPS, side * P_EDGE, surfY(sCN), surfY(sPS), flip);
  }

  // ======== the red towers and stairs ========
  const sTow = path.sAtZ(-17), surfT = surfY(sTow), towerH = surfT + 4.6;
  stand(K.elevatorTower({ width: 4.4, depth: 4.0, height: towerH, doors: [{ face: "+x", y: 0 }, { face: "-z", y: surfT }] }), sTow, 10.1, 0, true);
  stand(K.elevatorTower({ width: 4.4, depth: 4.0, height: towerH, doors: [{ face: "+x", y: 0 }, { face: "-z", y: surfT }] }), sTow, -10.1, 0, false);
  // the east stair, rising south (VIS01): its foot on the walkway beside the Agape Center, its top landing just north of the
  // tower (0.1 m clear of its north face), a bridge from that landing across to the platform. No posts: it hangs on red
  // plate stringers from the bridge at the deck edge (VIS01, VIS02 show nothing standing under it)
  { const LT = 3, sTop = sTow - 2.2 - 0.1 - LT, rise = surfY(sTop), run = rise * 1.6, sFoot = sTop - run;
    stand(K.stairEnclosure({ rise, run, width: 3.2, landingTop: LT, legs: false, stringers: true }), sFoot, 11.2, 0, false);   // against the deck edge
    // the bridge at platform level from the stair's top landing across to the platform
    const sBr = sTop + LT / 2, [x, z] = at(sBr, 9.4);
    // a short covered bridge in the stair's own panels: a concrete floor, perforated sides on a dark frame, folded edges
    const bb = K.builder("east stair bridge"), tile = (w, h) => [[0, 0], [w / 0.6, 0], [w / 0.6, h / 0.6], [0, h / 0.6]];
    bb.box("concrete", -1.44, 1.44, -0.28, -0.03, -2.55, 0.15, 2); bb.quad("redMesh", [-1.5, 3.16, 0.2], [1.5, 3.16, 0.2], [1.5, 3.16, -2.6], [-1.5, 3.16, -2.6], 1, tile(3, 2.8));
    for (const q of [-1, 1]) { bb.quad("redMesh", [q * 1.5, 0, 0.2], [q * 1.5, 0, -2.6], [q * 1.5, 3.1, -2.6], [q * 1.5, 3.1, 0.2], 1, tile(2.8, 3.1)); for (const [ya, yb] of [[-0.34, 0.06], [2.96, 3.2]]) K.ibox(bb, "redSolid", q * 1.47, q * 1.58, ya, yb, -2.6, 0.2); for (const zz of [-2.5, -1.7, -0.9, -0.1]) K.ibox(bb, "redSolid", q * 1.49, q * 1.57, 0.04, 2.98, zz - 0.02, zz + 0.02); K.ibox(bb, "redDark", q * 1.36, q * 1.46, -0.02, 3.1, -1.35, -1.25); }
    const br = bb.done(); br.position.set(x, rise, z); br.rotation.y = yawAt(sBr); br.name = "east stair bridge"; g.add(br); }
  // the exit-only auxiliary stairs at the north end: down from each platform, their feet to the north
  { const sTop = sPN + 12, rise = surfY(sTop), run = rise * 1.6;
    for (const side of [1, -1]) stand(K.stairEnclosure({ rise, run, width: 3.0, landingTop: 3 }), sTop - run, side * 9.8, 0, false);
    for (const side of [1, -1]) stand(K.exitEnclosure({ width: 5, depth: 3.4, sign: "Exit only" }), sTop - run - 4.5, side * 9.8, 0, side < 0); }


  // ======== the stationhouse (square to 111th Street; its front faces south) ========
  const SH = { x0: 1.0, x1: 18.5, z0: -33, z1: -11, h: 4.8 };
  put(K.stationhouse({ width: SH.x1 - SH.x0, depth: SH.z1 - SH.z0, height: SH.h, brick: "brown", name: "111th", front: { x0: -4.5, x1: 4.5 }, sideGlass: true }), (SH.x0 + SH.x1) / 2, 0, (SH.z0 + SH.z1) / 2);

  // ======== the street, sidewalks and plaza (module: the site) ========
  // (each layer 2 cm or more above the last: asphalt 0.3, paint 0.345, sidewalks 0.42, curbs 0.44)
  if (street) {
    const b = K.builder("111th Street"), T0 = -26.4, T1 = -10.2, paint = (k, x0, x1, z0, z1, y = 0.345) => b.box(k, x0, x1, 0.29, y, z0, z1, 1, "y-x+x-z+z-");   // T0..T1: the railroad crossing
    b.box("asphalt", -70, 80, 0, 0.3, -7.5, 7.5, 6, "y-");
    for (const sg of [-1, 1]) {
      b.box("walk", -70, 80, 0, 0.42, sg * 7.66, sg * 11, 6, "y-"); b.box("concreteDark", -70, 80, 0, 0.44, sg * 7.48, sg * 7.68, 2, "y-");   // the walk; its curb
      for (const x of [T0 - 1.6, T1 + 0.4]) b.box("redDark", x, x + 0.6, 0.4, 0.445, sg * 8.4, sg * 10.4, 1, "y-");       // tactile plates at the crossing
      for (const [xa, xb] of [[-70, T0 - 3], [T1 + 3, 80]]) { paint("white", xa, xb, sg * 4.2 - 0.05, sg * 4.2 + 0.05); paint("tactileLine", xa, xb, sg * 0.14 - 0.05, sg * 0.14 + 0.05); }
    }
    paint("white", T1 + 2, T1 + 2.5, -7, -0.4); paint("white", T0 - 2.5, T0 - 2, 0.4, 7);     // stop lines at the crossing
    for (const x of [26, 49.9]) paint("white", x, x + 0.12, 4.35, 7.4);      // the bus stop's box, where the bus stands
    g.add(b.done());
    put(K.busShelter(), 47, 0.42, 9.4, Math.PI);
  }
  { const p = K.pavers({ width: 5, depth: 25, bands: "none", colours: ["#c9b792", "#d2c19d", "#c4b18b"] }); put(p, 24.5, 0.03, -23.5); p.name = "walkway beside the Agape Center"; }
  plaza();
  put(K.bikeRack({ n: 5 }), 24.6, 0, -16.5, Math.PI / 2);
  for (let x = -6; x < 26; x += 2.4) put(K.bollard(), x, 0.42, -8.3);
  put(K.trashCan(), 20.5, 0.42, -9.6);

  // ======== the parking lot south of 111th Street (module): under and east of the structure, 119+00 to 123+80 ========
  const lotOutline = [];                     // its outline, [x, z] in the model's metres: the west edge, then the east edge back (out.userData.parkingLot)
  if (parkingLot) {
    const a = sOf(11900), b = Math.min(sOf(12380), path.len - 1), u0 = -8, u1 = 62, n = 24, pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const s = a + (b - a) * i / n;
      for (const u of [u0, u1]) { const [x, z] = at(s, u); pos.push(x, 0.03, z); uv.push(u / 18, (s - a) / 2.7); }
    }
    for (let i = 0; i < n; i++) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    for (let i = 0; i <= n; i++) lotOutline.push([pos[i * 6], pos[i * 6 + 2]]);
    for (let i = n; i >= 0; i--) lotOutline.push([pos[i * 6 + 3], pos[i * 6 + 5]]);
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    // stalls: a tile 18 m across (u) and 2.7 m along the line: a 5.5 m stall row, a 7 m aisle, a 5.5 m stall row
    const cv = document.createElement("canvas"); cv.width = 360; cv.height = 54; const c = cv.getContext("2d");
    c.fillStyle = "#4f5055"; c.fillRect(0, 0, 360, 54); c.fillStyle = "#e9e9e4";
    c.fillRect(0, 0, 110, 2); c.fillRect(250, 0, 110, 2); c.fillRect(0, 0, 2, 54); c.fillRect(358, 0, 2, 54);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    const lot = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide })); lot.name = "parking lot"; g.add(lot);
    // trees along its east edge and in islands
    const spots = [];
    for (let s = a + 6, i = 0; s < b; s += 14, i++) { const [x, z] = at(s, u1 + 3); spots.push({ x, z, height: 8 + (i % 3), crown: 3 + (i % 2) * 0.6, seed: 200 + i, detail: 1 }); }
    for (let s = a + 20, i = 0; s < b - 10; s += 36, i++) for (const u of [19, 37]) { const [x, z] = at(s, u); spots.push({ x, z, height: 7.5, crown: 2.8, seed: 260 + i * 2 + u, detail: 1 });
      const [x2, z2] = at(s + 1, u); put(K.planter({ width: 2.4, depth: 5.4, curb: 0.15, seed: 300 + i * 2 + u, density: 0.4 }), x, 0.03, z, Math.atan2(x2 - x, z2 - z)); }   // a curbed island under each (2026-11-28)
    g.add(K.trees(spots)); }

  // ======== trees, people, a bus, a train ========
  { const spots = [], xz = (z, u) => at(path.sAtZ(z), u);
    // the lawn east of the plaza's path (VIS02), skipping the 110th Place cul-de-sac; a few in the beds east of the walk (VIS03)
    for (let z = -47, i = 0; z > -200; z -= 13, i++) if (z < -110 || z > -92) { const [x, zz] = xz(z, 22.5 + (i % 3) * 1.7); spots.push({ x, z: zz, height: 8.5 + (i % 3), crown: 3.1 + (i % 2) * 0.5, seed: 1 + i }); }
    for (const [z, u, i] of [[-86, 12.2, 0], [-91, 11.8, 1], [-129, 12.2, 2], [-151, 11.9, 3]]) { const [x, zz] = xz(z, u); spots.push({ x, z: zz, height: 7, crown: 2.5, seed: 40 + i }); }
    for (let x = -40, i = 0; x < -30; x += 9, i++) spots.push({ x, z: -14 - (i % 2) * 3, height: 9, crown: 3.2, seed: 70 + i });
    g.add(K.trees(spots)); }
  // people on the platforms (under the canopies), on the plaza and the sidewalk: few, since each of the kit's figures is ~7,000 triangles
  for (const side of [1, -1]) { const s = sPS - 40, [x, z] = at(s, side * (P_EDGE + 2.0)); const c = K.crowd({ n: 2, width: 40, depth: 2.4, seed: side > 0 ? 3 : 5 }); c.position.set(x, surfY(s), z); c.rotation.y = yawAt(s); g.add(c); }
  put(K.crowd({ n: 6, width: 22, depth: 2.5, seed: 7, walkers: 0.7 }), 8, 0.42, -9.3);
  { const xz = (z, u) => at(path.sAtZ(z), u), crowd = (z, u, y, o) => { const [x, zz] = xz(z, u); put(K.crowd(o), x, y, zz); };
    crowd(-53, 6.5, 0.06, { n: 5, width: 6, depth: 6, seed: 13, walkers: 0.8 });          // children on the play court (VIS02)
    crowd(-44, 3.0, 0.05, { n: 3, width: 3, depth: 3, seed: 17, walkers: 0 });            // at the tables by the pier (VIS02)
    crowd(-58, 6.8, 0.05, { n: 4, width: 2.4, depth: 26, seed: 9, walkers: 0.9 });        // on the walk (VIS03)
    crowd(-190, 6.0, 0.06, { n: 8, width: 9, depth: 16, seed: 21, walkers: 0.5 });       // the market (VIS04A)
  }
  // a northbound train stopped at the north half of the east platform (the April 2025 aerial shows one there)
  if (train) { const a = sPN + 1, b = a + 8 * (14.63 + 0.3); span((makeTrain || K.train)({ cars: 8, number: 7111, dest: "95th / Dan Ryan" }), a, b, TC, torY(a), torY(b), true); }
  // a CTA #111 bus, eastbound on 111th Street
  put(K.bus({ route: "111", dest: "111th/King Drive", number: "8111" }), 42, 0.3, 3.6);

  // ======== the UP tracks beside the station (module: Villa Grove Subdivision, OSM 58060389 and 58064707) ========
  // two tracks 4.8 m apart, 26 m west of the guideway, raised 0.8 m on ballast (the LiDAR)
  // At 111th Street (z = 0) the crossing is at grade: the rails come down flush with the asphalt (top 0.3, the ballast
  // buried under it) between z -7.5 and 7.5 and with the sidewalks (top 0.42) out to z ±11, on 14 m ramps either side
  // (Steven, 2026-11-28: "the railroad crossing needs to be same level as the asphalt")
  if (upTracks) { const upX = (z) => -18.3 + 0.0455 * z, RAISED = 1.0, ROAD = 0.31, WALK = 0.43;
    const piece = (za, zb, ya, yb) => {                            // ya, yb: the rails' top at each end
      const xa = upX(za) + 2.4, xb = upX(zb) + 2.4, run = Math.hypot(xb - xa, zb - za);
      const t = K.ballastedTrack({ length: Math.hypot(run, yb - ya), tracks: [-2.4, 2.4], railTop: RAISED, thirdRail: "none" });
      t.position.set((xa + xb) / 2, (ya + yb) / 2 - RAISED, (za + zb) / 2);
      t.rotation.y = Math.atan2(-(zb - za), xb - xa); t.rotation.z = Math.atan2(yb - ya, run); t.name = "UP tracks"; g.add(t);
    };
    piece(-150, -25, RAISED, RAISED); piece(-25, -11, RAISED, WALK); piece(-11, -7.5, WALK, WALK); piece(-7.5, 7.5, ROAD, ROAD);
    piece(7.5, 11, WALK, WALK); piece(11, 25, WALK, RAISED); piece(25, 40, RAISED, RAISED); }

  // ======== merge: one mesh per material (kit v3's bake), its copies kept instanced ========
  g.updateMatrixWorld(true);
  const out = K.bake(g, "rle-111th"); out.name = "rle-111th"; out.position.copy(g.position);
  out.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  out.userData.parkingLot = lotOutline;      // (the merge drops the lot's own mesh name, so a scene clearing buildings off the lot reads this)
  return out;

  // ======== the plaza, 111th Street to 110th Street (module), laid out from CTA's June 18, 2026 plaza renderings through
  // their solved cameras: a beige walk under the deck's east edge (VIS03); a hexagonal play court with white game lines, a
  // dining court by the pier and a court with red hexagons (VIS02); planting beds with boulders on both sides (VIS02,
  // VIS03); black bollards along an asphalt path on the east edge and a lawn with trees beyond it (VIS02); double-headed
  // light poles under the deck (VIS03); the red zigzag screen along the west side (all four); a market court at the north
  // end with produce stands, cafe tables and the "Farmers' Market" banner on the screen (VIS04A); the 110th Place cul-de-sac
  // meeting the plaza's east side (the fall 2025 boards' aerial). Sizes and positions read off the solved views; assumed. ========
  function plaza() {
    const mat = (hex, o = {}) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.95, ...o });
    const PM = { beige: mat(0xd8c7a3), grey: mat(0x9d9b95), ground: mat(0x55633a), lawn: mat(0x86995c),
      wood: mat(0x9a7350, { roughness: 0.8 }), redPave: mat(0xbf3b30), post: mat(0x2b2d30, { roughness: 0.6, metalness: 0.4 }) };
    const hh = (n) => { const v = K.hash(n); return v - Math.floor(v); };
    const sz = (z) => path.sAtZ(z), xz = (z, u) => at(sz(z), u);
    // a flat slab along the line: z from zA to zB (north negative), u0..u1 east of the centreline, its top at y
    const slab = (m, zA, zB, u0, u1, y = 0.05, t = 0.06, name = "slab") => {
      const a = sz(zA), b = sz(zB), mid = (a + b) / 2, [x, z] = at(mid, (u0 + u1) / 2), L = Math.abs(b - a) / 2, W = (u1 - u0) / 2;
      const q = K.builder(name); q.box(m, -L, L, y - t, y, -W, W, m === M.bed ? 3 : m === M.asphalt ? 6 : 6, "y-");
      const o = q.done(); o.position.set(x, 0, z); o.rotation.y = yawAt(mid); g.add(o); return o;
    };
    const disc = (m, z, u, r, y, rot = 0, seg = 6) => { const s = sz(z), [x, zz] = at(s, u), gm = new THREE.CircleGeometry(r, seg); if (m !== PM.play) { const U = gm.attributes.uv, k = 2 * r / 6; for (let i = 0; i < U.count; i++) U.setXY(i, U.getX(i) * k, U.getY(i) * k); } const o = new THREE.Mesh(gm, m); o.rotation.set(-Math.PI / 2, 0, rot + yawAt(s)); o.position.set(x, y, zz); g.add(o); return o; };
    // the play court's game lines
    const cv = document.createElement("canvas"); cv.width = cv.height = 512; const c = cv.getContext("2d");
    c.fillStyle = "#e5d5b3"; c.fillRect(0, 0, 512, 512); c.strokeStyle = "#ffffff"; c.lineWidth = 8;
    const hp = (r) => { c.beginPath(); for (let k = 0; k <= 6; k++) { const a = k * Math.PI / 3; c[k ? "lineTo" : "moveTo"](256 + r * Math.cos(a), 256 + r * Math.sin(a)); } c.stroke(); };
    hp(232); hp(150); hp(58);
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; c.beginPath(); c.moveTo(256 + 50 * Math.cos(a), 256 + 50 * Math.sin(a)); c.lineTo(256 + 200 * Math.cos(a), 256 + 200 * Math.sin(a)); c.stroke(); }
    for (let i = 0; i < 3; i++) c.strokeRect(226, 300 + i * 50, 60, 50);
    const pt = new THREE.CanvasTexture(cv); pt.colorSpace = THREE.SRGBColorSpace; PM.play = new THREE.MeshStandardMaterial({ map: pt, roughness: 0.9 });
    // the walks' beige concrete (VIS03): 1.5 m squares; the courts' purple-grey stone setts (VIS02, VIS04A)
    { const paint = (w, draw) => { const k = document.createElement("canvas"); k.width = k.height = w; draw(k.getContext("2d")); const t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
      PM.beige = new THREE.MeshStandardMaterial({ roughness: 0.95, map: paint(512, (k) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = Math.round((hh(i * 5 + j * 3) - 0.5) * 14); k.fillStyle = `rgb(${216 + v},${201 + v},${168 + v})`; k.fillRect(i * 128, j * 128, 128, 128); }
        for (let i = 0; i < 6000; i++) { k.fillStyle = hh(i * 1.7) < 0.5 ? "rgba(0,0,0,0.035)" : "rgba(255,255,255,0.05)"; k.fillRect(hh(i * 2.3) * 512, hh(i * 3.1) * 512, 2, 2); } k.fillStyle = "rgba(110,92,60,0.5)"; for (let i = 0; i < 512; i += 128) { k.fillRect(i, 0, 2, 512); k.fillRect(0, i, 512, 2); } }) });
      PM.grey = new THREE.MeshStandardMaterial({ roughness: 0.95, map: paint(512, (k) => { k.fillStyle = "#807d80"; k.fillRect(0, 0, 512, 512); for (let r = 0; r < 24; r++) for (let q = -1; q < 12; q++) { const v = Math.round((hh(r * 13 + ((q + 12) % 12) * 1.7) - 0.5) * 26); k.fillStyle = `rgb(${154 + v},${150 + v},${154 + v})`; k.fillRect((q + (r % 2) / 2) * 42.67 + 1, r * 21.33 + 1, 40.6, 19.3); } }) }); }

    // ground, walks, paths, lawn
    slab(M.bed, -36, -205, -12, 14.5, 0.0, 0.04, "plaza planting ground");
    slab(PM.beige, -34, -205, 5, 8.5, 0.05, 0.06, "plaza walk");
    slab(M.asphalt, -36, -205, 14.5, 19, 0.03, 0.06, "plaza east path");
    slab(PM.lawn, -41, -205, 19, 34, 0.0, 0.04, "lawn");
    slab(PM.beige, -96, -105, 8.52, 14.5, 0.055, 0.06);                                   // to the cul-de-sac
    for (const z of [-66, -118, -141, -163]) slab(PM.beige, z, z - 3, -4.5, 4.98, 0.05, 0.06);   // cross walks between the beds
    slab(PM.beige, -179, -205, -9.5, 14.48, 0.075, 0.08, "market court");
    slab(M.asphalt, -95, -107, 19, 46, 0.055, 0.06, "110th Place"); disc(M.asphalt, -101, 27, 9.5, 0.08, 0, 32);
    // the courts
    disc(PM.grey, -50, 4.5, 8.2, 0.078, 0.3);
    disc(PM.play, -53, 6.5, 5.2, 0.125);
    disc(PM.grey, -43, 1.6, 4.4, 0.1, 0.5);
    disc(PM.grey, -77, 5.5, 6.6, 0.078, 0.1);
    for (const [dz, du] of [[-2, -1], [1.6, 1.2], [0.4, -3.2], [-3.2, 2.4], [2.9, -1.6], [-0.8, 3.6]]) disc(PM.redPave, -77 + dz, 5.5 + du, 0.95, 0.1);
    // tables with chairs (VIS02: wooden lounge chairs; VIS04A: cafe tables)
    const table = (z, u, n = 4, rot = 0) => { const [x, zz] = xz(z, u);
      const b = K.builder("table"), cr = Math.cos(rot), sr = Math.sin(rot);   // a slatted top on a steel post; low wooden armchairs with slatted, leaning backs
      for (let k = 0; k < 4; k++) K.ibox(b, PM.wood, -0.45, 0.45, 0.72, 0.755, -0.45 + k * 0.23, -0.25 + k * 0.23); K.ibox(b, "darkSteel", -0.04, 0.04, 0, 0.72, -0.04, 0.04); K.ibox(b, "darkSteel", -0.28, 0.28, 0, 0.03, -0.28, 0.28);
      const o = b.done(); o.position.set(x, 0.08, zz); o.rotation.y = rot; g.add(o);
      for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n + Math.PI / 4, c = K.builder("chair");
        for (let j = 0; j < 3; j++) { K.ibox(c, PM.wood, -0.27, 0.27, 0.36, 0.39, -0.25 + j * 0.17, -0.1 + j * 0.17); K.ibox(c, PM.wood, -0.26 + j * 0.18, -0.1 + j * 0.18, 0.4, 0.92, 0.27, 0.3, [0.22, 0, 0]); }
        for (const q of [-0.27, 0.27]) { K.ibox(c, PM.wood, q - 0.03, q + 0.03, 0, 0.58, -0.25, -0.19); K.ibox(c, PM.wood, q - 0.03, q + 0.03, 0, 0.58, 0.21, 0.27); K.ibox(c, PM.wood, q - 0.04, q + 0.04, 0.58, 0.61, -0.28, 0.3); }
        const p = c.done(), dx = Math.cos(a) * 1.05, dz = Math.sin(a) * 1.05; p.position.set(x + dx * cr + dz * sr, 0.08, zz - dx * sr + dz * cr); p.rotation.y = rot + Math.atan2(dx, dz); g.add(p); }
    };
    table(-42.5, 2.6); table(-45.2, 4.9, 4, 0.5); table(-75, 4.2); table(-79.4, 7.2, 4, 0.4);
    table(-190.5, 9.2, 2); table(-196.8, 10.2, 2, 0.6); table(-193.6, 12.4, 2, 0.3);
    // planting beds (low curbs: the renderings' beds are flush), boulders
    const bed = (zA, zB, u0, u1, sd, rot = 0) => { const [x, zz] = xz((zA + zB) / 2, (u0 + u1) / 2); put(K.planter({ width: u1 - u0, depth: Math.abs(zB - zA), curb: 0.12, seed: sd, density: 0.36 }), x, 0.03, zz, rot); };
    [[-36, -45], [-60, -70], [-84, -95], [-106, -117], [-121, -137], [-143, -158]].forEach(([a, b], i) => bed(a, b, 9.0, 14.2, 50 + i, i % 2 ? 0.05 : -0.04));
    [[-38, -62], [-68, -88], [-93, -113], [-120, -138], [-144, -160]].forEach(([a, b], i) => bed(a, b, -10.8, -4.4, 60 + i, i % 2 ? -0.03 : 0.03));
    [[-58.5, -64], [-84.5, -89], [-108, -114], [-123, -136], [-146, -158]].forEach(([a, b], i) => bed(a, b, -3, 4, 70 + i, 0.1));
    const rocks = [];
    [[-40, 9.5], [-41.4, 10.1], [-39.2, 10.8], [-61.5, 9.4], [-63, 9.9], [-65.6, 4.3], [-66.8, 5.0], [-65.2, 3.5], [-88.2, 9.6], [-90, 9.3],
     [-110, 9.5], [-127.5, 9.7], [-129.4, 9.3], [-60.8, 1.6], [-62.2, 2.3], [-150, 9.5], [-71.5, 4.6], [-72.6, 3.8]].forEach(([z, u], i) => {
      const [x, zz] = xz(z, u); rocks.push({ x, z: zz, y: 0.06, r: 0.46 + hh(i * 7 + 3) * 0.4, seed: i + 1 }); });
    g.add(K.boulders(rocks));
    // double-headed light poles along the walk (VIS03), bollards along the east path (VIS02)
    for (let z = -46; z > -200; z -= 15) { const s = sz(z), [x, zz] = at(s, 4.3); for (const r of [0, Math.PI]) put(K.lightPole({ height: 5.0, arm: 0.75 }), x, 0, zz, yawAt(s) + Math.PI / 2 + r); }
    for (let z = -40; z > -204; z -= 4.5) { const [x, zz] = xz(z, 14.7); put(K.bollard(), x, 0.03, zz); }
    // the monolith at the plaza's south end, where the walk beside the Agape Center meets it, facing 111th Street
    { const [x, zz] = xz(-38.5, 15.5); put(K.monolith({ name: "111th", line2: "Station" }), x, 0.05, zz, yawAt(sz(-38.5)) + Math.PI / 2); }
    // the red screen along the west side: perforated red panels in a zigzag 2.6 to 4.4 m tall with a solid red band inside the
    // zigzag (VIS03: the band; VIS04A: the panels' height against the people), on posts; 12.5 m west of the centreline
    // (December 2026: the kit's fence(), a 7 m length at a time so it follows the line: perforated panels with the band as a
    // second layer of the same metal, a folded cap, dark posts and rails behind)
    for (let z = -36; z - 7 >= -205; z -= 7) { const [x, zz] = xz(z, -12.5); put(K.fence({ length: 7, pitch: 7, lo: 2.6, hi: 4.4, last: z - 14 < -205 }), x, 0, zz, yawAt(sz(z - 3.5)) + Math.PI); }
    // the "Farmers' Market" banner on the screen (VIS04A)
    { const bc = document.createElement("canvas"); bc.width = 1024; bc.height = 256; const b = bc.getContext("2d");
      b.fillStyle = "#f3f0e8"; b.fillRect(0, 0, 1024, 256); b.fillStyle = "#b5322a"; b.font = "bold 150px 'Arial Narrow', Arial, sans-serif"; b.textAlign = "center"; b.textBaseline = "middle"; b.fillText("FARMERS' MARKET", 512, 136, 980);
      const t = new THREE.CanvasTexture(bc); t.colorSpace = THREE.SRGBColorSpace; const s = sz(-180), [x, zz] = at(s, -12.3);
      const o = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.5), new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 })); o.position.set(x, 2.3, zz); o.rotation.y = yawAt(s) + Math.PI; o.name = "market banner"; g.add(o); }
    // produce stands (VIS04A): a wooden base, a sloped tray and a back rack of crates
    { const pc = document.createElement("canvas"); pc.width = 256; pc.height = 128; const p = pc.getContext("2d"); p.fillStyle = "#6e4c2f"; p.fillRect(0, 0, 256, 128);
      const cols = ["#d8402c", "#f2a23a", "#f4d03f", "#7cb342", "#3d8b3d", "#8e3b6e", "#e57373", "#c0ca33", "#e8e0c8"];
      for (let i = 0; i < 240; i++) { p.fillStyle = cols[Math.floor(hh(i * 3 + 1) * cols.length)]; p.beginPath(); p.arc(hh(i * 3 + 2) * 256, hh(i * 3 + 3) * 128, 5 + hh(i * 5 + 7) * 6, 0, 7); p.fill(); }
      const t = new THREE.CanvasTexture(pc); t.colorSpace = THREE.SRGBColorSpace; PM.produce = new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 });
      for (const [z, u, r] of [[-197.2, 7.6, 0.6], [-194.2, 8.5, 0.6], [-183.2, 3.8, 0.2], [-185.4, 5.6, 0.2], [-187.4, 1.4, -0.3], [-191.2, 4.0, 0.9]]) {
        const [x, zz] = xz(z, u), st = new THREE.Group(), add = (geo, m, px, py, pz, rx = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.rotation.x = rx; st.add(o); };
        add(new THREE.BoxGeometry(2.2, 0.75, 1.0), PM.wood, 0, 0.375, 0); add(new THREE.BoxGeometry(2.1, 0.22, 1.0), PM.produce, 0, 0.92, 0.05, -0.45); add(new THREE.BoxGeometry(2.1, 0.7, 0.35), PM.produce, 0, 1.3, -0.48);
        st.position.set(x, 0.06, zz); st.rotation.y = r; g.add(st); } }
  }
}
