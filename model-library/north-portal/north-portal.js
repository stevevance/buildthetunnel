// The CrossTowner's north portal and its ramp: where the line comes up out of its one bore (two tracks) under the Ohio St
// feeder ramp, near Ohio and Des Plaines Sts, and climbs north-west in an open U-shaped "boat section" to street grade
// 196.5 m on, on the old C&NW strip between Halsted St and the Tribune (Bally's) site, toward Chicago/Halsted. For the
// cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers): the cab comes out of the portal at t = 211.1 s, and shot 2
// (t = 210.1-233.7 s) looks down on it from above. Meant to replace the north half of cab-ride.js's "the ramps' retaining
// walls and the two portals" block (TRENCH2's ribbon walls, PORTAL2's bore wall and torus).
//
// What it draws (cab-ride.js keeps the track, ties, ballast, the trench floor at 0.15 m under the rail, the bore's tube,
// the overhead wire and its frames, and the surface tracks 10.5 m either side):
//   - The portal headwall: a cast-in-place face 1.2 m thick across the line, 16.8 m wide, its middle 13.2 m standing
//     2.6 m above grade (1.1 m at the ends), with a precast coping, a formliner (fractured-fin) finish, the bore cut
//     through it (R 5.3 m, the hole's sides are the cut edge), a projecting reveal ring round the opening, a dark granite
//     name panel above it ("CLINTON–ROOSEVELT CONNECTOR / CROSSTOWNER · NORTH PORTAL": wording assumed), short return
//     wings at its ends, and two floodlights on top aimed down the ramp.
//   - The boat section: retaining walls either side 5.65 m off the line (cab-ride's TRENCH) from 0.8 m under the rail to a
//     shelf 0.15 m above grade, a 0.35 m parapet to 1.1 m with a coping; the parapets rise to 2.6 m over the last 8 m to
//     the headwall (the flared wing walls) and fall to the shelf over the ramp's last 14 m. Two concrete struts across the
//     deep end (top 0.15 m below grade, 1.0 m deep, where the wire is at least 1.2 m below them), expansion joints every
//     18 m, a drainage channel with a grating at the foot of each walkway, a cross drain at the portal mouth and a sump
//     hatch and its rising main up the east wall.
//   - Safety and systems: a 1.1 m walkway each side (top 0.55 m above the rail, yellow edge) with a wall handrail, from the
//     portal until the ramp is under 1 m deep; anti-climb mesh fence (2.4 m with an out-cranked top) on the shelf both
//     sides; color-light signals at the mouth (outside, facing southbound trains; inside, 30 m in, facing northbound
//     ones); the daylight-transition lamps in the bore's first 40 m (close together at the mouth, spreading out), wall
//     lights along the ramp; the overhead's transition at the face (a steel beam across the mouth, the insulators, the
//     ends of the tunnel's conductor rail, section insulators in the open wire); two emergency exit stair headhouses at
//     grade beside the walls (doors on the walkways); a pump and equipment house and a signal bungalow on the tunnel's
//     cover behind the headwall, in a fenced compound.
//   No street crosses the ramp (the film's OSM streets come no nearer than 20 m), so no road bridge. The Low Line's legs
//   join the film's surface tracks 40 m short of the portal (model-library/low-line/low-line.js); nothing of theirs is drawn here.
//
// Where the numbers come from:
//   - The line: the film's own alignment (model-library/north-portal/refs/portal-geometry.json, from tools/portal-geometry.mjs), baked in
//     below by model-library/north-portal/refs/bake-line.mjs as [lon, lat, rail height] every 2 m; the portal at d = 15021.5, rail
//     8.72 m under grade there (the bore's crown 0.72 m under), grade reached at d = 15218. Bank (at most 5.5 degrees in
//     the film's curves, none to speak of on this nearly straight ramp) is left out; the walls go 0.8 m under the rail
//     and the drains sit 3 cm over the trench floor to take up a few cm. Measured (from the film's geometry).
//   - Clearances: the Ohio feeder's girders are 5.5 m over the ground at the portal (NOTES.md, model-library/ohio-feeder/ohio-feeder.js); the
//     tallest thing under it here is the pump house's roof units at 4.4 m. Its nearest bent is 36 m east and its west
//     abutment 31 m west. The film's surface tracks run 10.5 m off the line, so nothing here goes past 8.6 m. Measured.
//   - Everything else is assumed: there are no drawings of this portal, and no reference photos could be fetched on the
//     droplet (Wikimedia Commons answered HTTP 429 twice; see model-library/north-portal/north-portal.md). The headwall, reveal,
//     formliner, struts, walkways, fencing and lights follow the general pattern of recent cut-and-cover rail portals
//     (e.g. Crossrail's Pudding Mill Lane and Royal Oak portals, Toronto's Eglinton Crosstown portals), from memory, not
//     checked against photos in this run; sizes are typical, not measured.
//
// v2 (2026-12-08), from 19 photos of real portals (refs/portals/commons/; what each gave: model-library/south-portal/refs/NOTES-entry-v2.md),
// to match the south portal's v2: plain cast concrete with form seams and tie holes, not the fractured-fin formliner;
// expansion joints every 12 m; the parapet steps down to the shelf in three 8 m steps at the ramp's top; the walkway's top
// as cable-trough lids with cables on brackets above it; the overhead's cantilevers off the walls (or masts beside them
// where the walls are lower than the wire) between cab-ride.js's frames; v1's pump-house roof units removed (the feeder's
// girders are 5.1-5.4 m up over the cover, not 5.5: model-library/north-portal/refs/clearance.mjs measures the modules themselves; the
// highest thing within 20 m of the portal is now the pump house's roof, 3.76 m); egress headhouses off by default
// ({ egress: true }); and, { boundary: true } by default, a 1.8 m black picket fence on brick piers 13.2 m east of the
// line with a hedge on Bally's side (the resort's nearest ground, the Jefferson St sidewalk, is 14 m off; nothing of it
// stands within 23 m; nothing of it at all west of the line within 30 m). northPortalTrench() gives the film's ground hole.
// Counts (node model-library/north-portal/refs/check.mjs): v2 17,774 triangles, 25 materials (v1 12,574 / 21), built in about 0.17 s;
// with { apron: true } (the GLB) 18,198 and 27.
//
//   import { buildNorthPortal, northPortalSite, NORTH_PORTAL_CENTRE } from "./north-portal.js";
//   scene.add(buildNorthPortal({ THREE, origin: city.origin }));
//
// Coordinates are local metres, x east, z south, y up (0 = the film's street grade), from `origin` ([lon, lat]; by default
// the film's, Roosevelt Rd at the lakefront): x = (lon - lon0) * 111320 * cos(lat0), z = (lat0 - lat) * 111070. Pass
// { origin: NORTH_PORTAL_CENTRE } to have the ramp's middle at (0, 0, 0). No randomness (a seeded generator for the
// textures). Options: { textures: false } skips the canvas textures (for node); { apron: true } adds the ground round it
// (off in the film, which draws its own ground and stencils the trench; on for the GLB and the standalone previews).
export const NORTH_PORTAL_CENTRE = [-87.64499, 41.89307];      // the ramp's middle, d = 15102.5
const FILM_ORIGIN = [-87.620063, 41.863968];

const R = 5.3, CY = 2.7, TRENCH = 5.65, OFF = 2.15;          // cab-ride.js: the bore, its centre over the rail, the walls, the tracks
const PORTAL2 = 15021.5, RAMP_END = 15218;                    // cab-ride.js's north portal and the ramp's top
const D0 = 14981.5, STEP = 2;                                 // the baked line's first sample and spacing
const WALL_OUT = 6.7, PARAPET = 1.1, SHELF = 0.15;            // the wall's back, the parapet's top, the shelf over grade
const HEAD_HALF = 8.2, HEAD_UP = 2.6, HEAD_UP_HALF = 6.6, HEAD_T = 1.2;   // the headwall
const WALK_IN = 4.55, WALK_UP = 0.55;                        // walkway's track-side edge, and its top over the rail
const FENCE_S = 6.3, FENCE_H = 2.4;
// [lon, lat, rail height above grade] every 2 m from d = D0, on the approved Low Line route (assets/low-line-route.js, 2026-12-25) (model-library/north-portal/refs/bake-line.mjs)
const LINE = /*BAKE-START*/[
  [-87.6440774,41.8922153,-10.446], [-87.6440925,41.8922294,-10.375], [-87.6441076,41.8922434,-10.303], [-87.6441228,41.8922574,-10.228], [-87.6441379,41.8922714,-10.152], [-87.6441530,41.8922854,-10.074],
  [-87.6441682,41.8922994,-9.994], [-87.6441833,41.8923134,-9.913], [-87.6441985,41.8923274,-9.830], [-87.6442137,41.8923414,-9.745], [-87.6442289,41.8923553,-9.659], [-87.6442440,41.8923693,-9.571],
  [-87.6442592,41.8923833,-9.482], [-87.6442744,41.8923973,-9.391], [-87.6442896,41.8924112,-9.299], [-87.6443047,41.8924252,-9.206], [-87.6443199,41.8924392,-9.112], [-87.6443351,41.8924532,-9.016],
  [-87.6443502,41.8924671,-8.919], [-87.6443654,41.8924811,-8.820], [-87.6443806,41.8924951,-8.721], [-87.6443957,41.8925091,-8.620], [-87.6444109,41.8925231,-8.519], [-87.6444260,41.8925370,-8.416],
  [-87.6444411,41.8925510,-8.313], [-87.6444563,41.8925650,-8.208], [-87.6444714,41.8925790,-8.103], [-87.6444865,41.8925930,-7.996], [-87.6445016,41.8926071,-7.889], [-87.6445167,41.8926211,-7.782],
  [-87.6445317,41.8926351,-7.673], [-87.6445468,41.8926491,-7.564], [-87.6445618,41.8926632,-7.454], [-87.6445769,41.8926772,-7.343], [-87.6445919,41.8926913,-7.232], [-87.6446069,41.8927053,-7.121],
  [-87.6446219,41.8927194,-7.009], [-87.6446369,41.8927335,-6.896], [-87.6446518,41.8927476,-6.783], [-87.6446668,41.8927617,-6.670], [-87.6446817,41.8927758,-6.556], [-87.6446967,41.8927899,-6.442],
  [-87.6447116,41.8928040,-6.328], [-87.6447265,41.8928181,-6.214], [-87.6447414,41.8928322,-6.099], [-87.6447562,41.8928464,-5.984], [-87.6447711,41.8928605,-5.870], [-87.6447860,41.8928747,-5.755],
  [-87.6448008,41.8928888,-5.640], [-87.6448156,41.8929030,-5.525], [-87.6448304,41.8929172,-5.410], [-87.6448452,41.8929314,-5.296], [-87.6448600,41.8929455,-5.181], [-87.6448748,41.8929597,-5.067],
  [-87.6448896,41.8929739,-4.953], [-87.6449044,41.8929881,-4.840], [-87.6449191,41.8930023,-4.726], [-87.6449339,41.8930165,-4.613], [-87.6449487,41.8930308,-4.501], [-87.6449634,41.8930450,-4.389],
  [-87.6449781,41.8930592,-4.277], [-87.6449929,41.8930734,-4.166], [-87.6450076,41.8930876,-4.055], [-87.6450224,41.8931019,-3.945], [-87.6450371,41.8931161,-3.836], [-87.6450518,41.8931303,-3.727],
  [-87.6450666,41.8931445,-3.619], [-87.6450813,41.8931587,-3.512], [-87.6450960,41.8931730,-3.406], [-87.6451108,41.8931872,-3.300], [-87.6451255,41.8932014,-3.196], [-87.6451403,41.8932156,-3.092],
  [-87.6451550,41.8932299,-2.990], [-87.6451697,41.8932441,-2.888], [-87.6451845,41.8932583,-2.787], [-87.6451992,41.8932725,-2.688], [-87.6452140,41.8932867,-2.589], [-87.6452288,41.8933010,-2.492],
  [-87.6452435,41.8933152,-2.396], [-87.6452583,41.8933294,-2.302], [-87.6452731,41.8933436,-2.208], [-87.6452879,41.8933578,-2.116], [-87.6453026,41.8933720,-2.025], [-87.6453174,41.8933862,-1.936],
  [-87.6453322,41.8934004,-1.848], [-87.6453470,41.8934146,-1.762], [-87.6453618,41.8934288,-1.677], [-87.6453766,41.8934430,-1.594], [-87.6453914,41.8934572,-1.512], [-87.6454062,41.8934714,-1.433],
  [-87.6454210,41.8934856,-1.354], [-87.6454358,41.8934998,-1.278], [-87.6454506,41.8935140,-1.203], [-87.6454654,41.8935282,-1.131], [-87.6454803,41.8935424,-1.060], [-87.6454951,41.8935566,-0.991],
  [-87.6455099,41.8935708,-0.923], [-87.6455247,41.8935850,-0.858], [-87.6455395,41.8935992,-0.795], [-87.6455543,41.8936134,-0.734], [-87.6455692,41.8936276,-0.676], [-87.6455840,41.8936418,-0.619],
  [-87.6455988,41.8936560,-0.564], [-87.6456136,41.8936702,-0.512], [-87.6456284,41.8936844,-0.462], [-87.6456432,41.8936986,-0.415], [-87.6456581,41.8937128,-0.369], [-87.6456729,41.8937270,-0.326],
  [-87.6456877,41.8937412,-0.286], [-87.6457025,41.8937555,-0.248], [-87.6457173,41.8937697,-0.213], [-87.6457321,41.8937839,-0.180], [-87.6457469,41.8937981,-0.150], [-87.6457617,41.8938123,-0.122],
  [-87.6457765,41.8938265,-0.097], [-87.6457913,41.8938408,-0.075], [-87.6458060,41.8938550,-0.056], [-87.6458208,41.8938692,-0.039], [-87.6458356,41.8938835,-0.025], [-87.6458504,41.8938977,-0.015],
  [-87.6458652,41.8939119,-0.007], [-87.6458799,41.8939262,-0.002], [-87.6458947,41.8939404,0.000], [-87.6459095,41.8939546,0.000], [-87.6459242,41.8939689,0.000], [-87.6459390,41.8939831,0.000],
  [-87.6459537,41.8939974,0.000], [-87.6459685,41.8940116,0.000], [-87.6459832,41.8940259,0.000], [-87.6459980,41.8940401,0.000]]/*BAKE-END*/;
const D1 = D0 + (LINE.length - 1) * STEP;

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
const clamp01 = (u) => Math.max(0, Math.min(1, u));

// The line's frame: at(d, s) is the point s metres right of the line (right = cross(tangent, up)), with the rail's height
// and the horizontal tangent there.
function lineFrame(origin) {
  const P = local(origin);
  const pts = LINE.map(([lo, la, y]) => { const [x, z] = P(lo, la); return { x, y, z }; });
  const tans = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], n = Math.hypot(b.x - a.x, b.z - a.z);
    return [(b.x - a.x) / n, (b.z - a.z) / n];
  });
  return (d, s = 0) => {
    const f = Math.max(0, Math.min(pts.length - 1.0001, (d - D0) / STEP)), k = Math.floor(f), u = f - k, a = pts[k], b = pts[k + 1];
    let tx = tans[k][0] * (1 - u) + tans[k + 1][0] * u, tz = tans[k][1] * (1 - u) + tans[k + 1][1] * u;
    const n = Math.hypot(tx, tz); tx /= n; tz /= n;
    const ext = d < D0 ? d - D0 : d > D1 ? d - D1 : 0;
    return { x: a.x + (b.x - a.x) * u + tx * ext - tz * s, z: a.z + (b.z - a.z) * u + tz * ext + tx * s, rail: a.y + (b.y - a.y) * u, tx, tz };
  };
}

// The ground the portal and ramp take, as one closed ring of local metres [x0, z0, x1, z1, ..., x0, z0]: 9 m either side of
// the line from the compound behind the headwall (21 m back) to just past the ramp's top. For clearing OSM's buildings and
// keeping trees off.
export function northPortalSite(origin = FILM_ORIGIN) {
  const at = lineFrame(origin), left = [], right = [];
  for (let d = PORTAL2 - 21; d <= RAMP_END + 3 + 1e-6; d += 6) {
    const a = at(d, -9), b = at(d, 9); left.push(a.x, a.z); right.unshift(b.x, b.z);
  }
  const ring = [...left, ...right]; return [[...ring, ring[0], ring[1]]];
}

// The open trench, as cab-ride.js cuts it from the ground (TRENCH2: TRENCH either side of the line from the portal to the
// ramp's top + 2 m), as one closed ring of local metres [x0, z0, ...]: for the context stills' ground
export function northPortalTrench(origin = FILM_ORIGIN) {
  const at = lineFrame(origin), left = [], right = [];
  for (let d = PORTAL2; d <= RAMP_END + 2 + 1e-6; d += 4) { const a = at(d, -TRENCH), b = at(d, TRENCH); left.push(a.x, a.z); right.unshift(b.x, b.z); }
  const ring = [...left, ...right]; return [...ring, ring[0], ring[1]];
}

// A tiny seeded generator (mulberry32), for the textures' variation
function seeded(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function makeTextures(THREE) {
  if (typeof document === "undefined") return {};
  const canvas = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  };
  const rnd = seeded(15022);
  // plain cast-in-place concrete (as in the photos of the Central Subway's, the DLR's and Crossrail's U walls), 4 m square:
  // steel-form panels 2 m x 1.33 m with faint seams, form-tie holes on a 0.67 m grid, faint run-off streaks
  const form = canvas(512, 512, (g, w, h) => {
    g.fillStyle = "#aeaea6"; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 256) for (let y = 0; y < h; y += 170.7) {
      const sh = 166 + Math.floor(rnd() * 16); g.fillStyle = `rgba(${sh},${sh},${sh - 7},0.55)`; g.fillRect(x, y, 256, 170.7);
    }
    g.fillStyle = "rgba(80,80,76,0.35)";
    for (let x = 0; x < w; x += 256) g.fillRect(x, 0, 1.5, h);
    for (let y = 0; y < h; y += 170.7) g.fillRect(0, y, w, 1.5);
    g.fillStyle = "rgba(40,40,38,0.5)";
    for (let y = 42.7; y < h; y += 85.3) for (let x = 42.7; x < w; x += 85.3) { g.beginPath(); g.arc(x, y, 2.5, 0, Math.PI * 2); g.fill(); }
    for (let i = 0; i < 14; i++) {
      const x = rnd() * w, len = 120 + rnd() * 300, gr = g.createLinearGradient(0, 0, 0, len);
      gr.addColorStop(0, "rgba(70,72,66,0.22)"); gr.addColorStop(1, "rgba(70,72,66,0)");
      g.fillStyle = gr; g.fillRect(x, 0, 6 + rnd() * 10, len);
    }
  });
  // welded anti-climb mesh (358 style), 1 m square: close verticals, wider horizontals
  const mesh = canvas(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = "rgba(120,126,128,0.9)";
    for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h);
    for (let y = 0; y < h; y += 16) g.fillRect(0, y, w, 1.5);
  });
  // a bar grating, 1 m square
  const grate = canvas(128, 128, (g, w, h) => {
    g.fillStyle = "#1d1f20"; g.fillRect(0, 0, w, h); g.fillStyle = "#6c7073";
    for (let x = 0; x < w; x += 8) g.fillRect(x, 0, 3, h);
    for (let y = 0; y < h; y += 32) g.fillRect(0, y, w, 2);
  });
  // the name panel (wording assumed)
  const panel = canvas(1024, 160, (g, w, h) => {
    g.fillStyle = "#2b2d2f"; g.fillRect(0, 0, w, h);
    g.strokeStyle = "#8d9094"; g.lineWidth = 3; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = "#e6e2d8"; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = "700 62px Helvetica, Arial, sans-serif"; g.fillText("CLINTON–ROOSEVELT CONNECTOR", w / 2, 64, w - 60);
    g.font = "500 34px Helvetica, Arial, sans-serif"; g.fillText("CROSSTOWNER  ·  NORTH PORTAL", w / 2, 122, w - 60);
  });
  // the walkway's top: precast cable-trough lids 0.6 m long (u along the line, 4 m a tile)
  const lids = canvas(256, 32, (g, w, h) => {
    g.fillStyle = "#55554f"; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 38.4) { const sh = 140 + Math.floor(rnd() * 25); g.fillStyle = `rgb(${sh},${sh},${sh - 6})`; g.fillRect(x + 1, 0, 36.4, h); }
  });
  // a black steel picket fence, 1 m square: pickets 0.12 m apart, two rails (the boundary on the resort's side)
  const picket = canvas(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = "#1e2022";
    for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 3, h);
    g.fillRect(0, 10, w, 5); g.fillRect(0, h - 20, w, 5);
  });
  return { form, mesh, grate, panel, lids, picket };
}

export function buildNorthPortal({ THREE, origin = FILM_ORIGIN, textures = true, apron = false, egress = false, boundary = true } = {}) {
  const at = lineFrame(origin), rail = (d) => at(d).rail;
  const group = new THREE.Group(); group.name = "north-portal";
  const T = textures ? makeTextures(THREE) : {};
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, side: THREE.DoubleSide, ...o });
  const lit = (color, k = 1.4) => std(color, { emissive: color, emissiveIntensity: k, roughness: 0.6 });
  const M = {
    form: std(T.form ? 0xffffff : 0xa9aaa3, { map: T.form || null }),
    conc: std(0xb1b2ab), coping: std(0xc6c5bd), dark: std(0x3a3b3a), walk: std(0x8f908a), yellow: std(0xd8b21e, { roughness: 0.7 }),
    steel: std(0x9aa0a2, { roughness: 0.55, metalness: 0.2 }),
    fence: std(T.mesh ? 0xffffff : 0x8a9092, { map: T.mesh || null, transparent: true, opacity: T.mesh ? 1 : 0.45, depthWrite: false, roughness: 0.6, metalness: 0.2 }),
    grate: std(T.grate ? 0xffffff : 0x3d3f40, { map: T.grate || null, roughness: 0.7, metalness: 0.2 }),
    sig: std(0x1b1c1d, { roughness: 0.7 }), lensOff: std(0x2c2c2a, { roughness: 0.5 }),
    green: lit(0x2bff7a, 2.0), red: lit(0xff2a1a, 2.0), lamp: lit(0xfff1d6, 1.6), exit: lit(0x1f9d55, 1.2),
    panel: std(T.panel ? 0xffffff : 0x2b2d2f, { map: T.panel || null, roughness: 0.6 }),
    ins: std(0x6b3a24, { roughness: 0.6 }), bldg: std(0x9d9a90), roof: std(0x5b5d5e), door: std(0x46525a, { roughness: 0.6, metalness: 0.2 }),
    louvre: std(0x737879, { roughness: 0.6, metalness: 0.2 }),
    lids: std(T.lids ? 0xffffff : 0x8f908a, { map: T.lids || null }), cable: std(0x26282a, { roughness: 0.6 }),
    picket: std(T.picket ? 0xffffff : 0x1e2022, { map: T.picket || null, alphaTest: 0.4, transparent: !T.picket, opacity: T.picket ? 1 : 0.5, roughness: 0.6, metalness: 0.2 }),
    brick: std(0x8a5a46), hedge: std(0x4d6b3a, { roughness: 1 }),
  };
  for (const [k, m] of Object.entries(M)) m.name = `north-portal-${k}`;

  // Geometry is gathered per material and merged into one mesh each.
  const acc = new Map();
  const bucket = (m) => { if (!acc.has(m)) acc.set(m, { p: [], uv: [], i: [] }); return acc.get(m); };
  const UV = 4;                                               // metres per texture tile (the formliner's)
  const quad = (m, a, b, c, d, ua, ub, uc, ud) => {
    const B = bucket(m), n = B.p.length / 3;
    B.p.push(...a, ...b, ...c, ...d); B.uv.push(...ua, ...ub, ...uc, ...ud); B.i.push(n, n + 1, n + 2, n, n + 2, n + 3);
  };
  const W = (d, s, y) => { const q = at(d, s); return [q.x, y, q.z]; };
  // A surface swept along the line: sec(d) gives the cross-section as [[s, y], ...] (world y)
  const loft = (m, d0, d1, sec, step = 2, uvScale = UV) => {
    const n = Math.max(1, Math.ceil((d1 - d0) / step));
    let A = sec(d0), da = d0;
    for (let i = 1; i <= n; i++) {
      const db = d0 + (i / n) * (d1 - d0), Bs = sec(db);
      let va = 0, vb = 0;
      for (let j = 0; j + 1 < A.length; j++) {
        const la = Math.hypot(A[j + 1][0] - A[j][0], A[j + 1][1] - A[j][1]), lb = Math.hypot(Bs[j + 1][0] - Bs[j][0], Bs[j + 1][1] - Bs[j][1]);
        const vy = (y, v) => (A[j][0] === A[j + 1][0] ? y : v) / uvScale;   // a vertical face: v by height, so the fins line up
        quad(m, W(da, ...A[j]), W(da, ...A[j + 1]), W(db, ...Bs[j + 1]), W(db, ...Bs[j]),
          [da / uvScale, vy(A[j][1], va)], [da / uvScale, vy(A[j + 1][1], va + la)], [db / uvScale, vy(Bs[j + 1][1], vb + lb)], [db / uvScale, vy(Bs[j][1], vb)]);
        va += la; vb += lb;
      }
      A = Bs; da = db;
    }
  };
  // The line's frame as a matrix at (d, s, y): local x to the left of the line (so text on a plane facing +z reads from
  // the ramp), y up, z along the line toward the ramp's top; then a roll about z and a yaw about y
  const frameM = (d, s, y, roll = 0, yaw = 0) => {
    const q = at(d, s), m = new THREE.Matrix4().makeBasis(new THREE.Vector3(q.tz, 0, -q.tx), new THREE.Vector3(0, 1, 0), new THREE.Vector3(q.tx, 0, q.tz));
    m.setPosition(q.x, y, q.z);
    if (roll) m.multiply(new THREE.Matrix4().makeRotationZ(roll));
    if (yaw) m.multiply(new THREE.Matrix4().makeRotationY(yaw));
    return m;
  };
  const addGeom = (m, g, mat4) => {
    g.applyMatrix4(mat4);
    const B = bucket(m), n = B.p.length / 3, P = g.attributes.position, U = g.attributes.uv;
    for (let k = 0; k < P.count; k++) { B.p.push(P.getX(k), P.getY(k), P.getZ(k)); B.uv.push(U ? U.getX(k) : 0, U ? U.getY(k) : 0); }
    if (g.index) for (let k = 0; k < g.index.count; k++) B.i.push(n + g.index.getX(k)); else for (let k = 0; k < P.count; k++) B.i.push(n + k);
    g.dispose();
  };
  // A box in the line's frame: w across the line, h high, l along it, centred at (d, s, y)
  const box = (m, d, s, y, w, h, l, roll = 0, yaw = 0) => addGeom(m, new THREE.BoxGeometry(w, h, l), frameM(d, s, y, roll, yaw));
  const instanced = [];
  const inst = (geo, m, mats) => { if (!mats.length) return; const im = new THREE.InstancedMesh(geo, m, mats.length); mats.forEach((x, i) => im.setMatrixAt(i, x)); instanced.push(im); };
  const firstWhere = (f, from, to, step = 0.5) => { for (let d = from; d <= to; d += step) if (f(d)) return d; return to; };

  /* ---- the boat section's walls ---- */
  // (the parapet steps down to the shelf over the ramp's last 24 m, three steps of 8 m, as the Central Subway's does)
  const parapetY = (d) => SHELF + (PARAPET - SHELF) * Math.min(1, Math.ceil(clamp01((RAMP_END + 2 - d) / 24) * 3 - 1e-6) / 3) +(HEAD_UP - PARAPET) * clamp01(1 - (d - PORTAL2) / 8);
  const WALL_END = RAMP_END + 2;
  for (const sg of [-1, 1]) {
    loft(M.form, PORTAL2, WALL_END, (d) => [[sg * TRENCH, rail(d) - 0.8], [sg * TRENCH, parapetY(d) - 0.05]]);
    loft(M.coping, PORTAL2, WALL_END, (d) => { const y = parapetY(d); return [[sg * (TRENCH - 0.07), y - 0.05], [sg * (TRENCH - 0.07), y + 0.1], [sg * 6.07, y + 0.1], [sg * 6.07, y - 0.05]]; });
    loft(M.conc, PORTAL2, WALL_END, (d) => [[sg * 6.0, parapetY(d) - 0.05], [sg * 6.0, SHELF], [sg * WALL_OUT, SHELF], [sg * WALL_OUT, -0.4]]);
  }
  // end faces at the ramp's top
  box(M.conc, WALL_END - 0.15, -(TRENCH + WALL_OUT) / 2, (rail(WALL_END) - 0.8 + SHELF) / 2, WALL_OUT - TRENCH, SHELF - rail(WALL_END) + 0.8, 0.3);
  box(M.conc, WALL_END - 0.15, (TRENCH + WALL_OUT) / 2, (rail(WALL_END) - 0.8 + SHELF) / 2, WALL_OUT - TRENCH, SHELF - rail(WALL_END) + 0.8, 0.3);
  // struts across the deep end (clear of the wire frame cab-ride.js puts at PORTAL2 + 12)
  for (const d of [PORTAL2 + 5, PORTAL2 + 19]) {
    box(M.conc, d, 0, -0.65, 2 * TRENCH + 0.1, 1.0, 0.9);
    for (const sg of [-1, 1]) box(M.conc, d, sg * (TRENCH - 0.35), -1.35, 0.7, 0.5, 0.9);   // haunches
  }
  // expansion joints: a dark sealant strip up each wall's face and across the coping
  for (let d = PORTAL2 + 12; d < WALL_END - 4; d += 12) for (const sg of [-1, 1]) {
    const y0 = rail(d) - 0.1, y1 = parapetY(d) + 0.11;
    box(M.dark, d, sg * (TRENCH - 0.01), (y0 + y1) / 2, 0.04, y1 - y0, 0.03);
    box(M.dark, d, sg * 5.86, y1, 0.44, 0.012, 0.03);
  }

  /* ---- the walkways, handrails and drains ---- */
  const WALK_END = firstWhere((d) => rail(d) > -1.0, PORTAL2, RAMP_END);
  const railBrackets = [];
  for (const sg of [-1, 1]) {
    loft(M.walk, PORTAL2, WALK_END, (d) => { const r = rail(d); return [[sg * WALK_IN, r - 0.15], [sg * WALK_IN, r + WALK_UP]]; });
    loft(M.lids, PORTAL2, WALK_END, (d) => { const r = rail(d); return [[sg * WALK_IN, r + WALK_UP], [sg * (TRENCH - 0.01), r + WALK_UP]]; });   // the walkway is the cable trough
    // cables on brackets along the wall over it (Tel Aviv's, the DLR's)
    for (const h of [0.42, 0.56]) loft(M.cable, PORTAL2, WALK_END, (d) => { const y = rail(d) + WALK_UP + h; return [[sg * (TRENCH - 0.07), y], [sg * (TRENCH - 0.07), y + 0.07]]; }, 4);
    for (let d = PORTAL2 + 0.6; d < WALK_END; d += 1.5) railBrackets.push(frameM(d, sg * (TRENCH - 0.05), rail(d) + WALK_UP + 0.52).multiply(new THREE.Matrix4().makeScale(0.8, 7, 1)));
    loft(M.yellow, PORTAL2, WALK_END, (d) => { const r = rail(d) + WALK_UP + 0.006; return [[sg * WALK_IN, r], [sg * (WALK_IN + 0.15), r]]; });
    box(M.walk, WALK_END + 0.05, sg * (WALK_IN + TRENCH) / 2, rail(WALK_END) + 0.2, TRENCH - WALK_IN, 0.7, 0.1);
    const hy = (d) => rail(d) + WALK_UP + 1.0;
    loft(M.steel, PORTAL2 + 0.3, WALK_END - 0.3, (d) => { const y = hy(d), s = sg * 5.5; return [[s - 0.025, y - 0.025], [s - 0.025, y + 0.025], [s + 0.025, y + 0.025], [s + 0.025, y - 0.025], [s - 0.025, y - 0.025]]; }, 4);
    for (let d = PORTAL2 + 1; d < WALK_END - 0.5; d += 2.4) railBrackets.push(frameM(d, sg * 5.58, hy(d) - 0.04));
    // the drainage channel's grating at the foot of the walkway
    loft(M.grate, PORTAL2 + 0.2, WALL_END - 1, (d) => { const r = rail(d) - 0.09; return [[sg * 4.2, r], [sg * WALK_IN, r]]; }, 4, 1);
  }
  inst(new THREE.BoxGeometry(0.15, 0.04, 0.04), M.steel, railBrackets);
  // the cross drain at the mouth, the sump's hatch on the east walkway, and its rising main up the wall
  box(M.grate, PORTAL2 + 3, 0, rail(PORTAL2 + 3) - 0.09, 2 * WALK_IN, 0.02, 0.6);
  box(M.grate, PORTAL2 + 6, 5.1, rail(PORTAL2 + 6) + WALK_UP + 0.01, 0.9, 0.02, 1.2);
  {
    const d = PORTAL2 + 7.2, y0 = rail(d) + WALK_UP, y1 = parapetY(d) + 0.25;
    addGeom(M.steel, new THREE.CylinderGeometry(0.1, 0.1, y1 - y0, 10, 1, true), frameM(d, 5.5, (y0 + y1) / 2));
    for (let y = y0 + 1; y < y1 - 0.5; y += 2) box(M.steel, d, 5.6, y, 0.12, 0.06, 0.3);
    box(M.steel, d - 0.5, 6.1, y1 - 0.05, 0.2, 0.2, 1.0);       // over the coping, back toward the pump house
  }

  /* ---- the headwall ---- */
  {
    const r0 = rail(PORTAL2), yb = r0 - 3.0;
    const sh = new THREE.Shape([[-HEAD_HALF, yb], [HEAD_HALF, yb], [HEAD_HALF, PARAPET], [HEAD_UP_HALF, PARAPET], [HEAD_UP_HALF, HEAD_UP],
      [-HEAD_UP_HALF, HEAD_UP], [-HEAD_UP_HALF, PARAPET], [-HEAD_HALF, PARAPET]].map(([x, y]) => new THREE.Vector2(x, y)));
    const hole = new THREE.Path(); hole.absarc(0, r0 + CY, R, 0, Math.PI * 2, true); sh.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(sh, { depth: HEAD_T, bevelEnabled: false, curveSegments: 48 });
    g.translate(0, 0, -HEAD_T);
    // world-scaled uvs on the caps so the formliner's fins match the walls'
    const P = g.attributes.position, U = g.attributes.uv;
    for (let k = 0; k < P.count; k++) U.setXY(k, (Math.abs(P.getZ(k)) < 0.01 || Math.abs(P.getZ(k) + HEAD_T) < 0.01) ? P.getX(k) / UV : U.getX(k) / UV, (Math.abs(P.getZ(k)) < 0.01 || Math.abs(P.getZ(k) + HEAD_T) < 0.01) ? P.getY(k) / UV : U.getY(k) / UV);
    addGeom(M.form, g, frameM(PORTAL2, 0, 0));
    // the reveal: a ring standing 0.4 m proud round the opening, a chamfered edge
    const ring = new THREE.Shape(); ring.absarc(0, 0, R + 0.35, 0, Math.PI * 2, false);
    const rh = new THREE.Path(); rh.absarc(0, 0, R, 0, Math.PI * 2, true); ring.holes.push(rh);
    const rg = new THREE.ExtrudeGeometry(ring, { depth: 0.35, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 1, curveSegments: 48 });
    addGeom(M.coping, rg, frameM(PORTAL2, 0, r0 + CY));
    // coping along the top, and the wings' copings
    box(M.coping, PORTAL2 - HEAD_T / 2, 0, HEAD_UP + 0.08, 2 * HEAD_UP_HALF + 0.2, 0.16, HEAD_T + 0.3);
    for (const sg of [-1, 1]) {
      box(M.coping, PORTAL2 - HEAD_T / 2, sg * (HEAD_UP_HALF + HEAD_HALF) / 2, PARAPET + 0.08, HEAD_HALF - HEAD_UP_HALF + 0.1, 0.16, HEAD_T + 0.3);
      // return wings, angled back over the cover
      box(M.conc, PORTAL2 - HEAD_T - 1.6, sg * (HEAD_HALF - 0.2), PARAPET / 2 - 0.2, 0.4, PARAPET + 0.4, 3.2, 0, sg * 0.25);
      box(M.coping, PORTAL2 - HEAD_T - 1.6, sg * (HEAD_HALF - 0.2), PARAPET + 0.06, 0.55, 0.12, 3.3, 0, sg * 0.25);
    }
    // a slim band at the foot of the upstand, where the face steps back over the opening
    box(M.coping, PORTAL2 + 0.06, 0, 0.0, 2 * HEAD_UP_HALF - 0.4, 0.14, 0.12);
    // the name panel: dark granite, set in a frame
    box(M.dark, PORTAL2 + 0.03, 0, 1.0, 8.5, 1.55, 0.08);
    addGeom(M.panel, new THREE.PlaneGeometry(8.0, 1.25), frameM(PORTAL2 + 0.075, 0, 1.0));
    // floodlights on the coping, aimed down the ramp
    for (const sg of [-1, 1]) {
      box(M.steel, PORTAL2 - 0.3, sg * 4.2, HEAD_UP + 0.35, 0.1, 0.45, 0.1);
      box(M.sig, PORTAL2 - 0.15, sg * 4.2, HEAD_UP + 0.62, 0.6, 0.28, 0.4, 0, 0);
      addGeom(M.lamp, new THREE.PlaneGeometry(0.5, 0.2), frameM(PORTAL2 + 0.06, sg * 4.2, HEAD_UP + 0.6, 0, 0).multiply(new THREE.Matrix4().makeRotationX(0.5)));
    }
  }

  /* ---- the overhead's transition at the face ---- */
  {
    const d = PORTAL2 - 0.6, r = rail(d), by = r + 5.3 + 0.6, half = Math.sqrt(R * R - (by - r - CY) ** 2) - 0.1;
    box(M.steel, d, 0, by, 2 * half, 0.24, 0.22);
    for (const sg of [-1, 1]) {
      addGeom(M.ins, new THREE.CylinderGeometry(0.07, 0.07, 0.36, 8), frameM(d, sg * OFF, by - 0.3));
      box(M.steel, d, sg * OFF, by - 0.5, 0.06, 0.1, 0.06);
      // the tunnel's conductor rail, ending in a ramped end piece at the face
      const e0 = PORTAL2 - 3.5, e1 = PORTAL2 + 0.8, ey = rail(PORTAL2) + 5.36;
      box(M.steel, (e0 + e1) / 2, sg * OFF, ey, 0.1, 0.12, e1 - e0);
      // a section insulator in each open-air wire
      const ds = PORTAL2 + 5;
      box(M.sig, ds, sg * OFF, rail(ds) + 5.38, 0.22, 0.09, 1.3);
    }
  }

  /* ---- signals ---- */
  const lenses = { off: [], green: [], red: [] };
  const signal = (d, s, y0, facing, on) => {
    const yaw = facing > 0 ? 0 : Math.PI, fz = 0.16 * facing;
    box(M.sig, d, s, y0 + 0.65, 0.42, 1.3, 0.28);
    box(M.sig, d - fz * 0.1, s, y0 + 0.65, 0.72, 1.55, 0.03);
    ["green", "yellow", "red"].forEach((c, k) => {
      const y = y0 + 1.05 - k * 0.4, mtx = frameM(d + fz, s, y, 0, yaw);
      (c === on ? lenses[on] : lenses.off).push(mtx);
      box(M.sig, d + fz * 1.4, s, y + 0.12, 0.26, 0.03, 0.22);   // hood
    });
    const wall = Math.sign(s) * (TRENCH - 0.02);
    box(M.steel, d, (s + wall) / 2, y0 + 0.65, Math.abs(wall - s), 0.1, 0.1);
  };
  for (const sg of [-1, 1]) {
    signal(PORTAL2 + 7, sg * 5.2, rail(PORTAL2 + 7) + 3.0, 1, "red");      // for trains about to enter (southbound)
    signal(PORTAL2 - 30, sg * 4.35, rail(PORTAL2 - 30) + 2.6, -1, "green"); // for trains about to come out (northbound)
  }
  const lensGeo = new THREE.CircleGeometry(0.1, 14);
  inst(lensGeo, M.lensOff, lenses.off); inst(lensGeo, M.green, lenses.green); inst(lensGeo, M.red, lenses.red);

  /* ---- lights: the daylight-transition lamps in the bore's first 40 m, wall lights down the ramp ---- */
  {
    const mats = [];
    for (let d = PORTAL2 - 1.5, gap = 1.6; d > PORTAL2 - 40; d -= gap, gap *= 1.13) {
      const r = rail(d), rows = d > PORTAL2 - 14 ? [0.82, 0.55] : [0.82];
      for (const th of rows) for (const sg of [-1, 1]) {
        const a = sg * th, rr = R - 0.12;
        mats.push(frameM(d, rr * Math.sin(a), r + CY + rr * Math.cos(a), -a));
      }
    }
    inst(new THREE.BoxGeometry(0.34, 0.1, 1.25), M.lamp, mats);
    const wall = [];
    for (let d = PORTAL2 + 9; d < WALK_END - 6; d += 12) for (const sg of [-1, 1]) wall.push(frameM(d, sg * (TRENCH - 0.06), rail(d) + 3.2));
    inst(new THREE.BoxGeometry(0.12, 0.16, 0.6), M.lamp, wall);
  }

  /* ---- the anti-climb fence on the shelf, and the compound behind the headwall ---- */
  {
    const FENCE_END = firstWhere((d) => rail(d) > -0.6, PORTAL2, RAMP_END), posts = [];
    const fence = (d0, d1, s0, s1, y0) => {           // from (d0, s0) to (d1, s1), mesh to FENCE_H, then the out-cranked top
      const n = Math.max(1, Math.ceil(Math.hypot(d1 - d0, s1 - s0) / 4)), out = Math.sign(s0 + s1) * 0.3;
      for (let i = 0; i < n; i++) {
        const u0 = i / n, u1 = (i + 1) / n, da = d0 + (d1 - d0) * u0, db = d0 + (d1 - d0) * u1, sa = s0 + (s1 - s0) * u0, sb = s0 + (s1 - s0) * u1;
        const L = Math.hypot(d1 - d0, s1 - s0), ua = u0 * L, ub = u1 * L;
        quad(M.fence, W(da, sa, y0), W(db, sb, y0), W(db, sb, y0 + FENCE_H), W(da, sa, y0 + FENCE_H), [ua, 0], [ub, 0], [ub, FENCE_H], [ua, FENCE_H]);
        quad(M.fence, W(da, sa, y0 + FENCE_H), W(db, sb, y0 + FENCE_H), W(db, sb + out, y0 + FENCE_H + 0.3), W(da, sa + out, y0 + FENCE_H + 0.3), [ua, 0], [ub, 0], [ub, 0.4], [ua, 0.4]);
      }
      const m = Math.max(1, Math.ceil(Math.hypot(d1 - d0, s1 - s0) / 2.5));
      for (let i = 0; i <= m; i++) posts.push(frameM(d0 + (d1 - d0) * i / m, s0 + (s1 - s0) * i / m, y0 + (FENCE_H + 0.3) / 2));
    };
    for (const sg of [-1, 1]) fence(PORTAL2 + 8, FENCE_END, sg * FENCE_S, sg * FENCE_S, SHELF);
    // the compound: along the west side 8.5 m out, along the east 6.75 to 7.8 m (2.44 m or more from the freight track's middle,
    // which slants past it: 2026-12-25), and across the back, 20 m behind the face
    fence(PORTAL2 - 20, PORTAL2 - HEAD_T - 3.2, -8.5, -8.5, 0); fence(PORTAL2 - 20, PORTAL2 - HEAD_T - 3.2, 6.75, 7.8, 0);
    fence(PORTAL2 - 20, PORTAL2 - 20, -8.5, -1.5, 0); fence(PORTAL2 - 20, PORTAL2 - 20, 2.5, 6.75, 0);   // (a gate's gap)
    box(M.steel, PORTAL2 - 20, 0.5, 1.1, 4.0, 2.2, 0.05);   // the gate, shut
    inst(new THREE.BoxGeometry(0.08, FENCE_H + 0.3, 0.08), M.steel, posts);
  }

  /* ---- buildings: the pump and equipment house, a signal bungalow, two exit stair headhouses ---- */
  {
    // pump house: east side of the cover, behind the headwall
    const pd = PORTAL2 - 10.5, ps = 4.0, pw = 5.3, pl = 9, ph = 3.6;
    box(M.bldg, pd, ps, ph / 2, pw, ph, pl);
    box(M.roof, pd, ps, ph + 0.08, pw + 0.3, 0.16, pl + 0.3);
    // (v1's roof units are gone: the feeder's girders are only 5.3-5.4 m up here; the fans are behind wall louvres)
    box(M.louvre, pd - 2, ps + pw / 2 + 0.02, 2.4, 0.06, 0.9, 1.6);
    box(M.door, pd + pl / 2 + 0.02, ps - 1.2, 1.15, 1.8, 2.3, 0.06); // double door toward the headwall
    box(M.louvre, pd, ps + pw / 2 + 0.02, 2.4, 0.06, 0.9, 2.4);   // louvres on the east wall
    // signal and communications bungalow, west side
    const bd = PORTAL2 - 8, bs = -5.6;
    box(M.bldg, bd, bs, 1.4, 3.0, 2.8, 4.2);
    box(M.roof, bd, bs, 2.88, 3.3, 0.16, 4.5);
    box(M.door, bd + 2.12, bs, 1.1, 1.0, 2.1, 0.06);
    box(M.louvre, bd - 1.0, bs - 1.52, 1.8, 0.05, 0.6, 1.0);
    // emergency exit stairs (off by default in v2: none of the photographed portals has them on its ramp; the walkways
    // lead out up the ramp): a headhouse at grade outside each wall over a stair down to a door on the walkway
    if (egress) for (const [d, sg] of [[15098, 1], [15128, -1]]) {
      const s = sg * 7.6, L = 8;
      box(M.bldg, d + L / 2, s, 1.35, 1.7, 2.7, L);
      box(M.roof, d + L / 2, s, 2.75, 1.95, 0.14, L + 0.25);
      box(M.door, d + L + 0.02, s, 1.05, 1.0, 2.1, 0.06);
      box(M.exit, d + L + 0.05, s, 2.35, 0.7, 0.22, 0.05);
      const r = rail(d) + WALK_UP;
      box(M.door, d, sg * (TRENCH - 0.02), r + 1.05, 0.06, 2.1, 1.0);
      box(M.exit, d, sg * (TRENCH - 0.05), r + 2.35, 0.05, 0.22, 0.7);
    }
  }

  /* ---- the overhead line along the ramp. cab-ride.js draws the wire (5.3 m over the rail at the portal, rising to 5.7)
          and a frame every 30 m from PORTAL2 + 12 (a beam on posts standing on the walls). Between them, as in the
          Central Subway's U: a cantilever off the wall's face where the wall stands above the wire, and a mast beside the
          wall with a cantilever over the track where it doesn't; and base plates where the frames' posts meet the copings ---- */
  {
    const wireUp = (d) => 5.3 + 0.4 * (1 - Math.cos(Math.PI * clamp01((d - PORTAL2) / (RAMP_END - PORTAL2)))) / 2;
    const bar = (a, b, t) => {
      const A = new THREE.Vector3(...W(...a)), Bv = new THREE.Vector3(...W(...b)), m = new THREE.Matrix4().lookAt(A, Bv, new THREE.Vector3(0, 1, 0));
      m.setPosition(A.clone().add(Bv).multiplyScalar(0.5)); addGeom(M.steel, new THREE.BoxGeometry(t, t, A.distanceTo(Bv)), m);
    };
    for (let d = PORTAL2 + 12; d < RAMP_END; d += 30) for (const sg of [-1, 1]) box(M.steel, d, sg * (TRENCH + 0.25), parapetY(d) + 0.125, 0.5, 0.05, 0.5);
    for (let d = PORTAL2 + 27; d < RAMP_END - 6; d += 30) for (const sg of [-1, 1]) {
      const yw = rail(d) + wireUp(d), wall = sg * (TRENCH - 0.04), tip = sg * (OFF - 0.25);
      if (yw + 1.1 < parapetY(d) - 0.2) {
        box(M.steel, d, wall, yw + 0.55, 0.04, 1.3, 0.35);
        bar([d, wall, yw + 1.0], [d, tip, yw + 1.0], 0.07);
        bar([d, wall, yw + 0.1], [d, tip, yw + 0.95], 0.06);
        box(M.ins, d, wall - sg * 0.25, yw + 1.0, 0.12, 0.35, 0.12);
      } else {
        const mo = sg * (WALL_OUT + 0.3), top = yw + 1.5;
        box(M.steel, d, mo, top / 2, 0.26, top + 0.05, 0.22);
        box(M.conc, d, mo, 0.12, 0.7, 0.3, 0.7);
        bar([d, mo, yw + 1.25], [d, tip, yw + 1.0], 0.07);
        bar([d, mo, yw + 0.35], [d, tip, yw + 0.95], 0.06);
        bar([d, mo, top], [d, sg * (OFF + 1.2), yw + 1.07], 0.03);
        box(M.ins, d, mo - sg * 0.3, yw + 1.24, 0.12, 0.35, 0.12);
      }
      box(M.steel, d, sg * OFF, yw + 0.5, 0.05, 0.9, 0.05);
      box(M.steel, d, sg * (OFF - 0.25), yw + 0.06, 0.55, 0.04, 0.04);
    }
  }

  /* ---- the boundary on the resort's side (east, s > 0): Bally's grounds and the Jefferson St sidewalk start 14 m off the
          line (model-library/north-portal/refs/clearance.mjs), beyond the one freight track, 10 to 11.2 m out. A 1.8 m black steel picket
          fence on brick piers every 7.5 m (like VTA's at Diridon), with a clipped hedge on the resort's side, from behind
          the compound to the ramp's top ---- */
  if (boundary) {
    // how far out it stands, every 10 m from PORTAL2 - 40: where it stood before the line moved up to 2.4 m west here (2026-12-25)
    const OUT = [15.27,15.4,15.5,15.56,15.57,15.54,15.47,15.36,15.2,15.02,14.8,14.57,14.33,14.08,13.84,13.61,13.4,13.21,13.05,12.91,12.8,12.72,12.68,12.67,12.7,12.77,12.88];
    const S = (d) => { const f = Math.max(0, Math.min(OUT.length - 1.001, (d - PORTAL2 + 40) / 10)), k = Math.floor(f); return OUT[k] + (OUT[k + 1] - OUT[k]) * (f - k); };
    const H = 1.8, d0 = PORTAL2 - 22, d1 = RAMP_END + 2, n = Math.ceil((d1 - d0) / 7.5);
    for (let i = 0; i < n; i++) {
      const da = d0 + ((d1 - d0) * i) / n, db = d0 + ((d1 - d0) * (i + 1)) / n, L = db - da;
      quad(M.picket, W(da, S(da), 0.15), W(db, S(db), 0.15), W(db, S(db), H), W(da, S(da), H), [0, 0], [L, 0], [L, 1], [0, 1]);
      box(M.brick, da, S(da), 1.0, 0.5, 2.0, 0.5); box(M.coping, da, S(da), 2.04, 0.6, 0.08, 0.6);
    }
    box(M.brick, d1, S(d1), 1.0, 0.5, 2.0, 0.5); box(M.coping, d1, S(d1), 2.04, 0.6, 0.08, 0.6);
    loft(M.conc, d0, d1, (d) => [[S(d) - 0.2, 0.15], [S(d) + 0.2, 0.15], [S(d) + 0.2, 0], [S(d) - 0.2, 0]], 8);   // the fence's curb
    loft(M.hedge, d0, d1, (d) => [[S(d) + 0.3, 0], [S(d) + 0.3, 1.2], [S(d) + 0.75, 1.2], [S(d) + 0.75, 0]], 8);
  }

  /* ---- for showing it on its own (the GLB, the previews): the ground round it, which the film draws itself ---- */
  if (apron) {
    const A = std(0x8d8a82); A.name = "north-portal-apron";
    for (const sg of [-1, 1]) loft(A, PORTAL2 - HEAD_T, WALL_END + 6, (d) => [[sg * WALL_OUT, -0.01], [sg * 14, -0.01]], 6);
    loft(A, PORTAL2 - 26, PORTAL2 - HEAD_T, () => [[-14, -0.01], [14, -0.01]], 6);
    loft(A, WALL_END, WALL_END + 6, () => [[-WALL_OUT, -0.01], [WALL_OUT, -0.01]], 6);
    // stand-ins for what cab-ride.js draws: the trench floor and a stub of the bore
    const F = std(0x6b6660); F.name = "north-portal-floor-standin";
    loft(F, PORTAL2 - HEAD_T, WALL_END, (d) => [[-TRENCH, rail(d) - 0.15], [TRENCH, rail(d) - 0.15]]);
    const r = rail(PORTAL2 - 20);
    addGeom(F, new THREE.CylinderGeometry(R, R, 38, 36, 1, true), frameM(PORTAL2 - HEAD_T - 19, 0, r + CY).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)));
  }

  /* ---- merge ---- */
  let tris = 0;
  for (const [m, B] of acc) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(B.uv, 2));
    g.setIndex(B.i); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, m); mesh.name = m.name; group.add(mesh);
    tris += B.i.length / 3;
  }
  for (const im of instanced) { group.add(im); tris += (im.geometry.index ? im.geometry.index.count : im.geometry.attributes.position.count) / 3 * im.count; }
  const mats = new Set(); group.traverse((o) => o.material && mats.add(o.material));
  group.userData = { triangles: Math.round(tris), materials: mats.size, centre: NORTH_PORTAL_CENTRE };
  return group;
}
