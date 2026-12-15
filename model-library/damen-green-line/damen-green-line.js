// Damen station on the CTA Green Line (154 N Damen Ave, Lake St and Damen Ave, Near West Side), the nearest L station
// to the United Center, for the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like
// obama-center.js, salt-shed.js and project-1901.js. It is about 3 km south-west of the Chicago/Halsted stop, so the film
// sees it from above (the aerial shot over Chicago/Halsted and its 360 view), not from the cab.
//
// The station: owned and run by the Chicago Transit Authority; a Chicago Department of Transportation project (about
// $80 million, from tax increment financing); designed by Perkins&Will; built by F.H. Paschen; opened August 5, 2024
// (WTTW and the CTA; the ribbon cutting is in Wikimedia Commons' photographs of that day). An infill station on the
// Lake St elevated, between Ashland and California: a three-story station house of 8,700 sq ft, a bridge and a plaza.
//
// What it draws:
//   1. The Lake St elevated structure, 332 m of it: under the station and 100 m beyond each end of the platforms,
//      ending in clean cut ends (the film draws no Lake St "L", so the module carries its own). Two tracks 3.8 m
//      apart on open timber ties, the top of rail 6.45 m above the street (measured); four plate girders; a bent every
//      15 m, its two columns 12 m apart at the curbs; a 22.5 m span over Damen Ave with deep girders whose tops are
//      7.3 m up (measured). Painted tan.
//   2. Two side platforms, 132 m long and 3.6 m wide, 7.55 m above the street, each under a glass canopy on white
//      steel posts, with a mesh guardrail and glass windbreaks along the back, "Damen" signs, and an exit stair
//      under its own canopy at each end.
//   3. The station house south of Lake St, west of Damen Ave: a glass hall 12 x 37 m and 10.15 m tall (the stair and
//      escalator up to the platforms are inside) under a thin roof with a wood soffit that overhangs the entrance; a
//      concrete lift tower (two fins 18.85 m tall, glass between); a concrete pier beside it.
//   4. The bridge over the tracks: a glass box in a bright green steel truss, 4 m wide, 38 m long, its floor about
//      12.35 m up (the truss 11.95 to 16.15 m), from the pier (cantilevering 4 m south of it over the plaza) to the north tower; a translucent
//      glass stair enclosure on each platform beside it.
//   5. The north tower: the lift on the north side of Lake St in translucent cladding with a green cap, 20.55 m.
//   6. The plaza east of the hall (pale pavers), the concrete portal on its south edge, and the walks at the corner:
//      Damen Ave's west sidewalk along the plaza and Lake St's sidewalks beside the station.
//
// Where the numbers come from:
//   - Plan: OpenStreetMap, November 2026 (through the Chicago Cityscape CLI). The tracks (ways 860253745,
//     860253746), the platforms (1305844249, 1305844250) and their canopies (1305844251, 1305844252), the station
//     house (relation 17911266, way 1305844243), the lifts (1305844247, 1305844246), the bridge (1305844248) and the
//     stairs to it (1305844271, 1305844266), the exit stairs (1305844253 to 1305844256), the plaza (1305844906), the
//     portal (1305844274), the sidewalks and the two streets' center lines. Everything is square to the line, which
//     runs 2.85 degrees north of east here; the model is built in the line's own frame.
//   - The structure's height: Cook County's 2022 LiDAR (ISGS IL_Cook_DSM_2022 less IL_Cook_DTM_2022; seven sections
//     across the line and one along it, model-library/damen-green-line/refs/lidar-lake-st-structure.txt): its top 6.3 to 6.5 m
//     above the street along all 360 m sampled, 7 m wide, and cross girders reaching 7 m each side at the bents.
//     v2 (2026-12-08; model-library/damen-green-line/refs/lidar-v2.py and lidar-v2.txt): 55 sections every 6 m and both tracks
//     every 3 m. Measured: the ties 6.30 m above Lake St along the platforms (DSM median on each track, 6.16 to 6.51),
//     6.37 m beyond them; the top of rail 6.45 m (the DSM's 95th percentile across the tracks, 6.39 to 6.63); the
//     street under the station 181.41 to 181.74 m NAVD88 (Damen Ave 0.2 m lower than Lake St, so the deck reads
//     6.65 m above Damen Ave; the film's ground is flat); the deep girders over Damen Ave topping out 7.2 to 7.4 m
//     above Damen Ave (7.3 m taken). Not measurable from a first-return DSM: the girders' undersides and depths.
//   - The station's own heights are not measured. It opened in August 2024, after the spring 2022 flight (its sites
//     read 0 to 0.8 m above the ground in 2022), and no later elevation was reachable: Cook County's imagery services
//     (gis.cookcountyil.gov/imagery, CookOrtho2025) timed out twice from the droplet, and Nearmap needs a login.
//     They are stacked from the measured rail (assumed): platforms 1.1 m above it (CTA's standard), canopies 3.4 m
//     above the platforms, the bridge clear of the canopies (truss 5.5 to 9.7 m above the rail); the hall's roof
//     (3.7 m above the rail), the fins (12.4 m) and the north tower (14.1 m) in proportion to those in Wikimedia
//     Commons' photographs (model-library/damen-green-line/damen-green-line.md).
//   - The look, from the same photographs (AlphaBeta135 and Kidfly182, CC BY 4.0, 2024 to 2026): the tan structure;
//     white canopy frames with glass; the blue tactile strip at the platform's edge; board-formed grey concrete; the
//     hall's glass on slim columns under a wood soffit with a silver fascia; the green truss; the translucent stair
//     enclosures and north tower with green steel showing through; charcoal "Damen" signs with green ends.
//   Assumed: every height above the platforms (see above); the bents' spacing (15 m) and the columns' positions; the
//   girders' depths; the canopy posts' spacing (6 m); the pier's size under the bridge; the north tower's plan
//   (9.2 x 4.1 m: OpenStreetMap has only its lift) and its two legs; the exit stairs as plain towers; the portal's
//   height (4.6 m). The film's ground is flat.
//   Left out: trains, people, cars, trees, the third rails, the stair and escalator inside the hall, bus shelters,
//   bike racks, lights, the artwork on the hall's glass, and the CTA's logo, which the real
//   station carries on the north tower's cap and on the portal: no logo or artwork is reproduced here.
//   Reference images: model-library/damen-green-line/damen-green-line.md
//   Size: 1,876 triangles, 21 materials (one mesh per material; canvas textures of 1024 px at most).
//
//   import * as THREE from "three";
//   import { buildDamenGreenLine, damenGreenLineSite } from "./damen-green-line.js";
//   scene.add(buildDamenGreenLine({ THREE }));
//
// Coordinates are local metres, x east, z south, y up, the street at y = 0, from `origin` ([lon, lat]; by default the
// film's, Roosevelt Rd at the lakefront). Pass { origin: DAMEN_GREEN_LINE_CENTRE } to have the middle of the station
// (on the line's axis, halfway along the platforms) at (0, 0, 0). It imports nothing and loads nothing; it needs a
// browser (or another DOM with <canvas>): every surface and sign is painted on a canvas in code. No Math.random.

export const DAMEN_GREEN_LINE_CENTRE = [-87.677146, 41.884973];      // on the line's axis, halfway along the platforms
const FILM_ORIGIN = [-87.620063, 41.863968];

const localiser = (origin) => {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
};
// The line's frame: s along the line (toward the Loop, 2.85 degrees north of east), t square to it (toward the south),
// both in metres from the station's middle. [x, z] below is the same point in metres east and south of the middle.
const AXIS = Math.atan(-0.04984), UX = Math.cos(AXIS), UZ = Math.sin(AXIS);
const toXZ = (s, t) => [s * UX - t * UZ, s * UZ + t * UX];

// What the model replaces, as [s0, s1, t0, t1] in the line's frame: the platforms' strip over Lake St (the film's city
// files have OpenStreetMap's two canopies and the north lift as 6 m boxes), the roadway under the rest of the
// structure (nothing but street trees), and the station house with its plaza (a 6 m box and the portal's).
const SITE = [[-68, 68, -12.5, 12], [-168, 168, -7.5, 7.5], [-8.5, 25.5, 12, 51.5]];
export function damenGreenLineSite(origin = FILM_ORIGIN) {         // the same as closed rings of local metres [x, z, ...]
  const [cx, cz] = localiser(origin)(...DAMEN_GREEN_LINE_CENTRE);
  return SITE.map(([s0, s1, t0, t1]) => [[s0, t0], [s1, t0], [s1, t1], [s0, t1], [s0, t0]].flatMap(([s, t]) => {
    const [x, z] = toXZ(s, t);
    return [x + cx, z + cz];
  }));
}

// Heights, metres above the street
// (v2: RAIL, DECK and DAMEN measured, the rest stacked on RAIL as in the header; v1 had RAIL 6.5 and the rest absolute)
const RAIL = 6.45, DECK = RAIL - 0.15, PLAT = RAIL + 1.1, ROOF = PLAT + 3.4;    // top of rail, the ties (LiDAR), the platforms, the canopies
const HALL = RAIL + 3.7, FIN = RAIL + 12.4, BRIDGE = [RAIL + 5.5, RAIL + 9.7], TOWER = RAIL + 14.1;   // the hall's glass, the lift's fins, the bridge's truss, the north tower
const DAMEN = 7.3;                                                  // the top of the deep girders over Damen Ave (LiDAR)
const S0 = -166, S1 = 166, HALF = 66;                               // the structure's cut ends and the platforms' ends, along the line
const TRACK = 1.9, EDGE = 3.45, BACK = 7.05;                        // from the axis: each track, the platforms' edges, their backs

export function buildDamenGreenLine({ THREE, origin = FILM_ORIGIN }) {
  const group = new THREE.Group();
  group.name = "damen-green-line";
  const [cx, cz] = localiser(origin)(...DAMEN_GREEN_LINE_CENTRE);
  group.position.set(cx, 0, cz);
  const SUN = new THREE.Vector3(0.42, 0.78, 0.46).normalize();     // from the south-east, high (the film's)
  const lit = (nx, nz) => 0.74 + 0.34 * Math.max(0, nx * SUN.x + nz * SUN.z);
  const NORMAL = { e: [UX, UZ], w: [-UX, -UZ], s: [-UZ, UX], n: [UZ, -UX] };   // the frame's four sides, as [x, z]
  const WHITE = [1, 1, 1];
  const P = (s, t, y) => { const [x, z] = toXZ(s, t); return [x, y, z]; };
  const lines = (c, w, h, dx, dy, tone, lw = 0.05) => {             // joints every dx across and dy up
    c.fillStyle = tone;
    if (dx) for (let x = 0; x < w; x += dx) c.fillRect(x, 0, lw, h);
    if (dy) for (let y = 0; y < h; y += dy) c.fillRect(0, y, w, lw);
  };

  /* ---- the tiles: each painted on a canvas in metres, y up. fit: a whole number of repeats along a wall;
          full: once up the wall's height ---- */
  const TILES = {
    // the elevated structure
    girder: { w: 3, h: 1.3, full: true, paint: (c) => {              // a plate girder: flanges, a stiffener every 1.5 m
      c.fillStyle = "#c49a63"; c.fillRect(0, 0, 3, 1.3);
      c.fillStyle = "#a9814e"; c.fillRect(0, 0, 3, 0.1); c.fillRect(0, 1.2, 3, 0.1); c.fillRect(0, 0, 0.07, 1.3); c.fillRect(1.5, 0, 0.07, 1.3);
    } },
    column: { w: 0.6, h: 1.2, paint: (c) => {                        // a built-up column: lacing between its two channels
      c.fillStyle = "#b98f5a"; c.fillRect(0, 0, 0.6, 1.2);
      c.strokeStyle = "#8f6c40"; c.lineWidth = 0.05; c.beginPath(); c.moveTo(0.1, 0); c.lineTo(0.5, 0.6); c.lineTo(0.1, 1.2); c.stroke();
      c.fillStyle = "#cba26c"; c.fillRect(0, 0, 0.1, 1.2); c.fillRect(0.5, 0, 0.1, 1.2);
    } },
    track: { w: 7, h: 0.6, px: [512, 64], paint: (c) => {            // across the deck: ties with gaps, four rails, a walk between
      c.fillStyle = "#26221f"; c.fillRect(0, 0, 7, 0.6); c.fillStyle = "#5a4b3e"; c.fillRect(0, 0, 7, 0.26);
      c.fillStyle = "#6f5d4b"; c.fillRect(3.1, 0, 0.8, 0.6);
      c.fillStyle = "#9a9c9e"; for (const x of [3.5 - TRACK, 3.5 + TRACK]) for (const g of [-0.7175, 0.7175]) c.fillRect(x + g - 0.04, 0, 0.08, 0.6);
    } },
    // the platforms
    plat: { w: 3.6, h: 3, px: [256, 256], paint: (c) => {            // across a platform: the blue tactile edge, concrete
      c.fillStyle = "#c9c7c0"; c.fillRect(0, 0, 3.6, 3); lines(c, 3.6, 3, 0, 1.5, "#b7b5ad", 0.04);
      c.fillStyle = "#2f7fd0"; c.fillRect(0, 0, 0.6, 3); c.fillStyle = "#e9e9e4"; c.fillRect(0.6, 0, 0.06, 3);
    } },
    glassroof: { w: 6, h: 2.1, paint: (c) => {                       // the canopies: fritted glass on white frames
      c.fillStyle = "#d6e4e8"; c.fillRect(0, 0, 6, 2.1); lines(c, 6, 2.1, 1.5, 0, "#c3d3d8", 0.04);
      c.fillStyle = "#f2f3f0"; c.fillRect(0, 0, 0.22, 2.1); c.fillRect(0, 0, 6, 0.1);
    } },
    white: { w: 1, h: 1, px: [16, 16], paint: (c) => { c.fillStyle = "#ecece8"; c.fillRect(0, 0, 1, 1); } },
    rail: { w: 3, h: 1.2, full: true, paint: (c) => {                // the guardrail: mesh in a pale frame
      c.fillStyle = "#a9afb1"; c.fillRect(0, 0, 3, 1.2); lines(c, 3, 1.2, 0.1, 0.1, "#959c9f", 0.02);
      c.fillStyle = "#e4e4df"; c.fillRect(0, 0, 3, 0.08); c.fillRect(0, 1.12, 3, 0.08); c.fillRect(0, 0, 0.09, 1.2);
    } },
    windbreak: { w: 3, h: 1.5, full: true, paint: (c) => {           // glass panels over the rail
      c.fillStyle = "#c6dbe2"; c.fillRect(0, 0, 3, 1.5);
      c.fillStyle = "#e9eae6"; c.fillRect(0, 0, 0.09, 1.5); c.fillRect(0, 1.42, 3, 0.08);
    } },
    stair: { w: 5.6, h: 8.7, fit: true, full: true, paint: (c) => {  // an exit stair: three flights behind mesh
      c.fillStyle = "#9fa6a8"; c.fillRect(0, 0, 5.6, 8.7); lines(c, 5.6, 8.7, 0.2, 0.2, "#8e9597", 0.03);
      c.strokeStyle = "#54585b"; c.lineWidth = 0.32; c.beginPath(); c.moveTo(0.4, 0); c.lineTo(5.2, 2.5); c.lineTo(0.4, 5.05); c.lineTo(5.2, 7.6); c.stroke();
      c.fillStyle = "#e4e4df"; c.fillRect(0, 0, 0.14, 8.7); c.fillRect(5.46, 0, 0.14, 8.7); c.fillRect(0, 7.5, 5.6, 0.12);
    } },
    // the station house, the bridge and the towers
    veil: { w: 3, h: 3, paint: (c) => {                              // translucent glass, green steel showing through
      c.fillStyle = "#dbe6e1"; c.fillRect(0, 0, 3, 3);
      c.strokeStyle = "rgba(60,175,80,0.3)"; c.lineWidth = 0.14; c.beginPath(); c.moveTo(0, 0); c.lineTo(3, 3); c.moveTo(3, 0); c.lineTo(0, 3); c.stroke();
      c.fillStyle = "rgba(60,175,80,0.22)"; c.fillRect(0, 0, 3, 0.14); c.fillRect(0, 0, 0.14, 3);
      lines(c, 3, 3, 1.5, 3, "#c2d0cb", 0.03);
    } },
    concrete: { w: 2.4, h: 1.2, paint: (c) => {                      // board-formed concrete: panel joints and tie holes
      c.fillStyle = "#b8b7b2"; c.fillRect(0, 0, 2.4, 1.2); lines(c, 2.4, 1.2, 2.4, 1.2, "#a5a49f", 0.03);
      c.fillStyle = "#9b9a95"; for (const x of [0.6, 1.8]) for (const y of [0.3, 0.9]) c.fillRect(x, y, 0.05, 0.05);
    } },
    curtain: { w: 1.5, h: 3, paint: (c) => {                         // the lift's glass
      const g = c.createLinearGradient(0, 0, 0, 3); g.addColorStop(0, "#5f7884"); g.addColorStop(1, "#86a2ae");
      c.fillStyle = g; c.fillRect(0, 0, 1.5, 3); lines(c, 1.5, 3, 1.5, 3, "#cfd3d4", 0.06);
    } },
    truss: { w: 8.4, h: 4.2, px: [512, 256], fit: true, full: true, paint: (c) => {   // two panels of the bridge's side
      c.fillStyle = "#b5d0da"; c.fillRect(0, 0, 8.4, 4.2); c.fillStyle = "#c9cccd"; c.fillRect(0, 0, 8.4, 0.95);
      lines(c, 8.4, 4.2, 1.4, 0, "rgba(255,255,255,0.5)", 0.03);
      c.strokeStyle = "#3cb44b"; c.lineWidth = 0.26; c.beginPath(); c.moveTo(0, 0.15); c.lineTo(4.2, 4.05); c.lineTo(8.4, 0.15); c.stroke();
      c.fillStyle = "#3cb44b"; c.fillRect(0, 0, 8.4, 0.3); c.fillRect(0, 3.9, 8.4, 0.3);
      for (const x of [0, 4.07, 8.14]) c.fillRect(x, 0, 0.26, 4.2);
    } },
    green: { w: 1, h: 1, px: [16, 16], paint: (c) => { c.fillStyle = "#1f9d58"; c.fillRect(0, 0, 1, 1); } },
    hall: { w: 3, h: HALL, px: [128, 512], full: true, paint: (c) => {   // the hall's glass: slim columns, two transoms, a concrete curb
      const g = c.createLinearGradient(0, 0, 0, HALL); g.addColorStop(0, "#7f98a2"); g.addColorStop(0.55, "#9fb7c0"); g.addColorStop(1, "#bfd2d9");
      c.fillStyle = g; c.fillRect(0, 0, 3, HALL);
      c.fillStyle = "rgba(170,120,80,0.16)"; c.fillRect(0, 7.2, 3, 3);                 // the wood soffit seen through the glass
      c.fillStyle = "#b8b7b2"; c.fillRect(0, 0, 3, 0.45);
      c.fillStyle = "#dcddd9"; c.fillRect(0, 0, 0.14, HALL); c.fillRect(0, 3.4, 3, 0.07); c.fillRect(0, 6.8, 3, 0.07); c.fillRect(1.5, 0, 0.05, HALL);
    } },
    alu: { w: 2, h: 0.7, full: true, paint: (c) => { c.fillStyle = "#aeb2b4"; c.fillRect(0, 0, 2, 0.7); lines(c, 2, 0.7, 2, 0, "#999da0", 0.03); } },
    roof: { w: 4, h: 4, paint: (c) => { c.fillStyle = "#8d9091"; c.fillRect(0, 0, 4, 4); lines(c, 4, 4, 4, 4, "#808384", 0.06); } },
    wood: { w: 2, h: 1.2, paint: (c) => { c.fillStyle = "#9c6b45"; c.fillRect(0, 0, 2, 1.2); lines(c, 2, 1.2, 0, 0.15, "#855837", 0.02); } },
    // the ground
    paver: { w: 3, h: 3, paint: (c) => { c.fillStyle = "#cfcdc6"; c.fillRect(0, 0, 3, 3); lines(c, 3, 3, 1.5, 0.75, "#bcbab2", 0.04); } },
    walk: { w: 3, h: 3, paint: (c) => { c.fillStyle = "#c4c1b8"; c.fillRect(0, 0, 3, 3); lines(c, 3, 3, 1.5, 1.5, "#b2afa5", 0.05); } },
  };
  const tileTexture = (T) => {
    const [pw, ph] = T.px || [256, 256], cv = document.createElement("canvas");
    cv.width = pw; cv.height = ph;
    const c = cv.getContext("2d");
    c.scale(pw / T.w, ph / T.h); c.translate(0, T.h); c.scale(1, -1);
    T.paint(c);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };

  /* ---- geometry: one mesh per tile; every point is given in the line's frame (s, t) and a height ---- */
  const acc = {};
  const put = (k, v, c, u, w) => { const g = acc[k] || (acc[k] = { pos: [], col: [], uvs: [] }); g.pos.push(v[0], v[1], v[2]); g.col.push(c[0], c[1], c[2]); g.uvs.push(u, w); };
  // an upright wall from a to b ([s, t] each) between y0 and y1, facing `dir` (e, w, s or n in the line's frame)
  const wall = (k, a, b, y0, y1, dir, tint = WHITE, grad = 0.94) => {
    const T = TILES[k], len = Math.hypot(b[0] - a[0], b[1] - a[1]), sh = lit(...NORMAL[dir]);
    const lo = tint.map((v) => v * sh * grad), hi = tint.map((v) => v * sh);
    const n = T.fit ? Math.max(1, Math.round(len / T.w)) : len / T.w, v0 = T.full ? 0 : y0 / T.h, v1 = T.full ? 1 : y1 / T.h;
    const A = P(a[0], a[1], y0), B = P(b[0], b[1], y0), C = P(b[0], b[1], y1), D = P(a[0], a[1], y1);
    put(k, A, lo, 0, v0); put(k, B, lo, n, v0); put(k, C, hi, n, v1);
    put(k, A, lo, 0, v0); put(k, C, hi, n, v1); put(k, D, hi, 0, v1);
  };
  // a level surface at height y through four [s, t] corners; the tile runs along the line, or across it from t0
  // (o.across; o.flip to start from t1 instead)
  const level = (k, pts, y, tint = WHITE, o = {}) => {
    const T = TILES[k], c = tint.map((v) => v * (o.shade ?? 1.06));
    const uv = o.across ? (s, t) => [(o.flip ? o.t1 - t : t - o.t0) / T.w, s / T.h] : (s, t) => [s / T.w, t / T.h];
    for (const i of [0, 1, 2, 0, 2, 3]) { const [s, t] = pts[i]; put(k, P(s, t, y), c, ...uv(s, t)); }
  };
  const flat = (k, s0, s1, t0, t1, y, tint = WHITE, o = {}) => level(k, [[s0, t0], [s1, t0], [s1, t1], [s0, t1]], y, tint, { ...o, t0, t1 });
  // a box: four walls in tile `side`, a top (if `top`) and an underside (if o.bottom, in shade)
  const box = (s0, s1, t0, t1, y0, y1, side, top, tint = WHITE, o = {}) => {
    wall(side, [s0, t1], [s1, t1], y0, y1, "s", tint); wall(side, [s1, t1], [s1, t0], y0, y1, "e", tint);
    wall(side, [s1, t0], [s0, t0], y0, y1, "n", tint); wall(side, [s0, t0], [s0, t1], y0, y1, "w", tint);
    if (top) flat(top, s0, s1, t0, t1, y1, tint);
    if (o.bottom) flat(o.bottom, s0, s1, t0, t1, y0, tint, { shade: 0.7 });
  };

  /* ---- 1. the Lake St elevated structure ---- */
  for (const t of [-EDGE, -0.75, 0.75, EDGE]) box(S0, S1, t - 0.15, t + 0.15, 4.95, 6.25, "girder", null, WHITE, { bottom: "girder" });
  flat("track", S0, S1, -3.5, 3.5, DECK, WHITE, { across: true, shade: 1 });
  // the bents: a cross girder on two columns at the curbs, every 15 m, none in Damen Ave (its roadway is s = 26 to 42)
  const bents = [];
  for (let s = 22.5; s >= S0 + 1; s -= 15) bents.push(s);
  for (let s = 45; s <= S1 - 1; s += 15) bents.push(s);
  for (const s of bents) {
    const reach = Math.abs(s) < HALF + 1 ? 7.3 : 6.5;                // (longer under the platforms)
    box(s - 0.35, s + 0.35, -reach, reach, 4.6, 5.9, "girder", null, WHITE, { bottom: "girder" });
    for (const t of [-6, 6]) box(s - 0.3, s + 0.3, t - 0.3, t + 0.3, 0, 4.6, "column", null, WHITE);
  }
  for (const t of [-7.3, 7.3]) box(22.5, 45, t - 0.2, t + 0.2, 4.7, DAMEN, "girder", null, WHITE, { bottom: "girder" });   // over Damen Ave

  /* ---- 2. the platforms (k = 1 the south one, toward the Loop; k = -1 the north one, toward Harlem) ---- */
  const span = (a, b) => [Math.min(a, b), Math.max(a, b)];
  for (const k of [1, -1]) {
    const [t0, t1] = span(k * EDGE, k * BACK), out = k > 0 ? "s" : "n", inn = k > 0 ? "n" : "s";
    box(-HALF, HALF, t0, t1, 7.25, PLAT, "girder", null, WHITE, { bottom: "alu" });
    flat("plat", -HALF, HALF, t0, t1, PLAT, WHITE, { across: true, flip: k < 0 });
    box(-HALF, HALF, k * BACK - 0.15, k * BACK + 0.15, 6.3, 7.25, "girder", null, WHITE);        // the girder under its back edge
    // the canopy: a post every 6 m along the back, an arm from each toward the track, the glass over them
    for (let s = -63; s <= 63; s += 6) {
      box(s - 0.11, s + 0.11, k * 6.85 - 0.11, k * 6.85 + 0.11, PLAT, ROOF - 0.05, "white", null, WHITE);
      box(s - 0.08, s + 0.08, ...span(k * 3.3, k * 6.85), ROOF - 0.25, ROOF - 0.05, "white", null, WHITE, { bottom: "white" });
    }
    flat("glassroof", -HALF, HALF, ...span(k * 3.0, k * 7.25), ROOF, WHITE, { shade: 1 });
    // along the back: the guardrail (open where the platform widens to an entrance or an exit) and the windbreaks
    const gap = k > 0 ? [-7, 5] : [-0.5, 4.6];
    for (const [a, b] of [[-54.5, gap[0]], [gap[1], 54.5]]) wall("rail", [a, k * BACK], [b, k * BACK], PLAT, PLAT + 1.2, out);
    for (const [a, b] of [[-42, -12], [9, 42]]) wall("windbreak", [a, k * BACK], [b, k * BACK], PLAT + 1.2, PLAT + 2.7, out);
    for (const e of [-1, 1]) {
      wall("rail", [e * HALF, t0], [e * HALF, t1], PLAT, PLAT + 1.2, e > 0 ? "e" : "w");
      // the exit at each end: the platform widens under its own canopy, a stair down to the sidewalk
      const [a, b] = span(e * 54.5, e * HALF), [u0, u1] = span(k * BACK, k * 11.2);
      box(a, b, u0, u1, 7.25, PLAT, "girder", "walk", WHITE, { bottom: "alu" });
      flat("glassroof", a, b, ...span(k * 7.25, k * 11.4), ROOF, WHITE, { shade: 1 });
      for (const s of [a + 0.3, b - 0.3]) box(s - 0.11, s + 0.11, k * 11.0 - 0.11, k * 11.0 + 0.11, PLAT, ROOF - 0.05, "white", null, WHITE);
      box(...span(e * 59.4, e * 65), ...span(k * 8.5, k * 11.0), 0, PLAT + 1.1, "stair", null, WHITE);
    }
  }
  // where each platform widens at the bridge: to the station house on the south side, to the stair on the north
  box(-7, 5, BACK, 12.05, 7.25, PLAT, "girder", "walk", WHITE, { bottom: "alu" });
  flat("glassroof", -7, 5, 7.25, 12.05, ROOF, WHITE, { shade: 1 });
  box(-0.5, 4.6, -11.2, -BACK, 7.25, PLAT, "girder", "walk", WHITE, { bottom: "alu" });
  flat("glassroof", -0.5, 4.6, -11.4, -7.25, ROOF, WHITE, { shade: 1 });

  /* ---- 3. the station house: the glass hall and its roof, the lift tower, the pier ---- */
  box(-7.2, 4.8, 12.05, 49.3, 0, HALL, "hall", null, WHITE);
  box(-8.2, 4.8, 11.4, 51.3, HALL, HALL + 0.7, "alu", "roof", WHITE, { bottom: "wood" });
  box(4.8, 7.4, 22.7, 51.3, HALL, HALL + 0.7, "alu", "roof", WHITE, { bottom: "wood" });        // the overhang at the entrance
  box(4.8, 12.5, 12.05, 15.7, 0, PLAT - 0.4, "concrete", null, WHITE);                           // under the stair to the bridge
  for (const s of [6.7, 11.9]) box(s, s + 0.6, 15.7, 22.4, 0, FIN, "concrete", "concrete", WHITE);   // the lift's two fins
  box(7.3, 11.9, 16.0, 22.1, 0, FIN - 0.6, "curtain", "alu", WHITE);
  box(12.6, 16.6, 13.5, 21, 0, BRIDGE[0], "concrete", null, WHITE);                              // the pier the bridge sits on

  /* ---- 4. the bridge over the tracks, and the stair enclosure on each platform beside it ---- */
  box(12.6, 16.6, -12.9, 25.4, BRIDGE[0], BRIDGE[1], "truss", "alu", WHITE, { bottom: "alu" });
  box(4.9, 12.5, 12.3, 15.6, PLAT - 0.4, BRIDGE[1] + 0.4, "veil", "alu", WHITE);
  box(4.4, 12.3, -10.9, -7.7, PLAT - 0.4, BRIDGE[1] + 0.4, "veil", "alu", WHITE, { bottom: "alu" });

  /* ---- 5. the north tower ---- */
  box(12.3, 21.5, -11.4, -7.3, 4.8, TOWER - 2.2, "veil", null, WHITE, { bottom: "alu" });
  box(12.3, 21.5, -11.4, -7.3, TOWER - 2.2, TOWER, "green", "green", WHITE);
  for (const s of [17.4, 20.9]) box(s - 0.3, s + 0.3, -9.65, -9.05, 0, 4.8, "column", null, WHITE);

  /* ---- 6. the plaza, its portal and the walks, 6 cm above the street ---- */
  const curb = (t) => (26.8 + t * UZ) / UX;                        // Damen Ave's west curb (it runs due north, not square to the line)
  flat("paver", 4.8, 20.6, 12.05, 49.3, 0.06);
  level("walk", [[20.6, 6.6], [curb(6.6), 6.6], [curb(51.3), 51.3], [20.6, 51.3]], 0.06);
  flat("walk", -8.2, 20.6, 49.3, 51.3, 0.06);
  flat("walk", -8.2, 20.6, 6.6, 12.05, 0.06);
  flat("walk", -2, 26, -11.6, -6.6, 0.06);
  box(4.8, 20.4, 46.6, 49.3, 4.0, 4.6, "concrete", "concrete", WHITE, { bottom: "concrete" });
  box(19.8, 20.4, 46.6, 49.3, 0, 4.0, "concrete", null, WHITE);

  for (const k of Object.keys(acc)) {
    const g = acc[k], geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(g.pos, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(g.col, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(g.uvs, 2));
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, map: tileTexture(TILES[k]), side: THREE.DoubleSide }));
    mesh.name = "damen-" + k;
    group.add(mesh);
  }

  /* ---- the "Damen" signs: charcoal with green ends, as the CTA's; three hung under each canopy, read from both
          sides (plain text; one canvas, one mesh) ---- */
  {
    const cv = document.createElement("canvas"); cv.width = 512; cv.height = 96;
    const c = cv.getContext("2d");
    c.fillStyle = "#3a3c3f"; c.fillRect(0, 0, 512, 96); c.fillStyle = "#1f9d58"; c.fillRect(0, 0, 70, 96); c.fillRect(442, 0, 70, 96);
    c.fillStyle = "#f3f3f0"; c.font = "bold 58px Helvetica, Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Damen", 256, 50);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    const pos = [], uvs = [];
    // one face, read by someone standing on side `dir` of it: a is on their left, b on their right
    const face = (a, b, y0, y1) => {
      const A = P(a[0], a[1], y0), B = P(b[0], b[1], y0), C = P(b[0], b[1], y1), D = P(a[0], a[1], y1);
      pos.push(...A, ...B, ...C, ...A, ...C, ...D); uvs.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
    };
    for (const k of [1, -1]) for (const s of [-36, 0, 33]) {
      const t = k * 6.5, y0 = PLAT + 2.35, y1 = PLAT + 3.05;
      face([s + 2.1, t - 0.04], [s - 2.1, t - 0.04], y0, y1);        // read from the north
      face([s - 2.1, t + 0.04], [s + 2.1, t + 0.04], y0, y1);        // read from the south
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, side: THREE.FrontSide }));
    mesh.name = "damen-signs";
    group.add(mesh);
  }
  return group;
}
