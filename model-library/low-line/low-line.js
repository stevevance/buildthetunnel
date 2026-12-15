// The "Low Line": the old Chicago & North Western industrial track (now Union Pacific's, disused) that runs at street level
// beside the North Branch, from Kinzie St by the former Blommer Chocolate factory (600 W Kinzie St), north under Metra's
// Ogilvie embankment, across Grand Ave, and on north-west between Halsted St and the Tribune (now Bally's) site to Chicago
// Ave. It is "low" because it stays at grade while the Metra lines out of Ogilvie climb over it on their bridges. In Scott's
// plan the CrossTowner comes up out of its north portal (just north of the Ohio St feeder ramp) onto this railroad's strip
// and runs on it to Chicago/Halsted; lines.js marks the "Low Line connection" at (-87.645813, 41.894225). For the cab-ride
// film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like salt-shed.js.
//
// What it draws (the stretch the film didn't have: from the portal junction south to Kinzie St):
//   - One track, standard gauge, on a low ballast bed at grade, from the end of track 23 m north of Kinzie St's center line
//     (by Blommer's, where Jefferson St stops) north along OSM's spur to Grand Ave, over Grand Ave on a level crossing
//     (asphalt panels between and beside the rails, the road's own surface either side), and on north-west, over the
//     CrossTowner's bore (which is deep there), to the junction south of the feeder ramp.
//   - The junction: the track splits 40 m north of Grand Ave and its two legs ease out (smoothsteps in the film's own frame,
//     about 100-130 m radius at their tightest) onto the two existing tracks the film already draws either side of the
//     CrossTowner's trench (cab-ride.js, surfaceTracks from PORTAL2 - 40, 10.5 m either side of the line), meeting them
//     exactly where they start, on the same line and heading, with the same rails and ties, so the join is seamless.
//   - A bumping post at the Kinzie end.
//   No overhead, no signals and no crossing gates: the line has never been electrified (OSM: electrified=no) and is out of
//   use (railway=disused), so none are drawn. No bridges of its own: the LiDAR shows it level with the streets throughout.
//
// Where the numbers come from:
//   - Which railroad and where: OpenStreetMap (November 2026, through the Chicago Cityscape CLI): way 56629618 (railway=disused,
//     service=spur, usage industrial, operator Union Pacific Railroad), Kinzie St to Grand Ave; ways 1018700022 and 1567709421
//     (disused) and 59196062 (abandoned) on from Grand Ave to the feeder ramp, which the film's own line (RR_STRIP in
//     cab-ride.js) already follows to within 1 m, so north of Grand Ave the track is laid on the film's line itself
//     (FILM_LINE, sampled from cab-ride.js's webData, d = 13860-14040 m, November 2026); the legs either side of the trench
//     after OSM's 1567709422/1567709425 (west) and 1567709424/1567709427/1567709431 (east), which fan out to 10-15 m. One
//     track: OSM has one through this stretch (the old yard tracks were east of it, on the Tribune site).
//   - Heights: Cook County's 2022 LiDAR (ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022), a profile every 4 m along the track
//     from Kinzie St to the feeder ramp: bare earth 179.1-179.9 m NAVD88 the whole 470 m, no embankment and no street
//     passing under it; Grand Ave's crossing reads 0.2 m above the track either side (the crossing's hump). The surface model
//     reads 187.6 m (7.9 m over the track) for 40 m where Metra's Geneva and Harvard Subdivision bridges (OSM bridge=yes,
//     layer 1) pass over it north of Kinzie St, and 188.0-188.7 m under the Ohio St feeder ramp: neither is the Low Line's
//     (the film doesn't draw the Metra embankment here; the feeder ramp is model-library/ohio-feeder/ohio-feeder.js).
//   Assumed: the track's exact line between OSM's nodes (a smooth curve through them); the junction's split point and the
//   legs' curves (OSM's tracks there are disused and broken up); the ballast's width and color; the crossing's panels; the
//   bumping post's design and that the track ends 23 m short of Kinzie's center line (OSM's spur stops at the sidewalk).
//   Left out: the branch south-east from Grand Ave to the Kinzie St railroad bridge (OSM 56630662, disused), the old yard
//   tracks on the Bally's site, crossbuck signs at Grand Ave.
//   Reference notes: model-library/low-line/low-line.md.
//
//   import * as THREE from "three";
//   import { buildLowLine, lowLineSite } from "./low-line.js";
//   scene.add(buildLowLine({ THREE }));
//
// Coordinates are local meters, x east, z south, y up, from `origin` ([lon, lat]; by default the film's, Roosevelt Rd at the
// lakefront). y = 0 is the film's street level; the rails are drawn as the film draws its other surface tracks (rail centers
// 0.1 m up, ties at -0.04 m).
export const LOW_LINE_CENTRE = [-87.643008, 41.891115];          // where OSM's spur meets the film's line, just north of Grand Ave
const FILM_ORIGIN = [-87.620063, 41.863968];

// The CrossTowner's line as cab-ride.js draws it, every 10 m from d = 13860 to 14040 (PORTAL2 = 14071; its existing tracks
// either side of the trench start at PORTAL2 - 40 = 14031)
const FILM_D0 = 13860, FILM_STEP = 10;
const FILM_LINE = [[-87.642898, 41.890967], [-87.64296, 41.891044], [-87.643023, 41.891121], [-87.643087, 41.891198],
  [-87.643151, 41.891274], [-87.643217, 41.891349], [-87.643284, 41.891424], [-87.643351, 41.891499], [-87.643419, 41.891573],
  [-87.643487, 41.891647], [-87.643556, 41.891721], [-87.643626, 41.891795], [-87.643696, 41.891868], [-87.643767, 41.891941],
  [-87.643839, 41.892013], [-87.643912, 41.892085], [-87.643985, 41.892157], [-87.644059, 41.892228], [-87.644133, 41.892298]];
// OSM way 56629618, south to north, from the end of track (23 m north of Kinzie's center line) to where it meets the film's
// line (d = 13860)
const SPUR = [[-87.642941, 41.88928], [-87.642947, 41.889663], [-87.642949, 41.88976], [-87.642963, 41.890122],
  [-87.642958, 41.890192], [-87.642954, 41.890228], [-87.642934, 41.890319], [-87.642839, 41.890633], [-87.642824, 41.890718],
  [-87.642824, 41.890781], [-87.642836, 41.890845], [-87.642865, 41.890918]];
const SPLIT = 13935;                       // the turnout, 40 m north of Grand Ave's center line
const LEGS = [[-10.5, 14015], [10.5, 14031]];   // each leg's offset from the film's line, and where it gets there
const JOIN = 14031;                        // where the film's own existing tracks begin
const GRAND = { lat: 41.89124, half: 7.5 };   // Grand Ave's center line where it crosses, and its half-width to the curbs (OSM)
const HALF_GAUGE = 0.7175, TIE_EVERY = 0.65, RAIL_Y = 0.1, TIE_Y = -0.04;

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
const smooth = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };

// The tracks' center lines as [x, z] points: the main track (Kinzie end to the turnout), then the two legs
function centerLines(origin) {
  const P = local(origin), L = FILM_LINE.map(([lo, la]) => P(lo, la));
  const filmAt = (d, lat) => {                                    // `lat` metres right of the film's line, d metres along it
    const f = (d - FILM_D0) / FILM_STEP, k = Math.max(0, Math.min(L.length - 2, Math.floor(f))), u = f - k;
    const [ax, az] = L[k], [bx, bz] = L[k + 1], dx = bx - ax, dz = bz - az, n = Math.hypot(dx, dz);
    return [ax + dx * u - lat * dz / n, az + dz * u + lat * dx / n];
  };
  const main = SPUR.map(([lo, la]) => P(lo, la));
  for (let d = FILM_D0 + 10; d <= SPLIT + 1e-6; d += 5) main.push(filmAt(d, 0));
  const legs = LEGS.map(([lat, to]) => {
    const pts = [];
    for (let d = SPLIT; d <= JOIN + 1e-6; d += 3) pts.push(filmAt(d, lat * smooth((d - SPLIT) / (to - SPLIT))));
    return pts;
  });
  return [main, ...legs];
}

// The ground the railroad takes, as closed rings of local meters [x0, z0, x1, z1, ..., x0, z0], 3.5 m either side of each
// track, for clearing OpenStreetMap's buildings (by their centers) and keeping trees off.
export function lowLineSite(origin = FILM_ORIGIN) {
  return centerLines(origin).map((pts) => {
    const left = [], right = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      const dx = b[0] - a[0], dz = b[1] - a[1], n = Math.hypot(dx, dz) || 1, nx = -dz / n * 3.5, nz = dx / n * 3.5;
      left.push(pts[i][0] - nx, pts[i][1] - nz); right.unshift(pts[i][0] + nx, pts[i][1] + nz);
    }
    const ring = [...left, ...right]; return [...ring, ring[0], ring[1]];
  });
}

export function buildLowLine({ THREE, origin = FILM_ORIGIN }) {
  const group = new THREE.Group();
  group.name = "low-line";
  // as cab-ride.js draws its tracks
  const railMat = new THREE.MeshStandardMaterial({ color: 0xcfd6da, roughness: 0.3, metalness: 0.5, emissive: 0x39424a, emissiveIntensity: 0.45 });
  const tieMat = new THREE.MeshStandardMaterial({ color: 0x3a3632, roughness: 1 });
  const ballastMat = new THREE.MeshStandardMaterial({ color: 0x625d56, roughness: 1, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x46494c, roughness: 1 });   // the crossing's panels (cab-ride.js's asphalt)
  const steel = new THREE.MeshStandardMaterial({ color: 0x3b3f42, roughness: 0.7, metalness: 0.4 });
  const red = new THREE.MeshStandardMaterial({ color: 0xb3261e, roughness: 0.8 });
  const P = local(origin), zGrand = P(LOW_LINE_CENTRE[0], GRAND.lat)[1];
  const inGrand = (z, m = 0) => Math.abs(z - zGrand) < GRAND.half + m;

  const lines = centerLines(origin).map((pts) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
    return { curve, len: curve.getLength() };
  });
  // a frame along a curve every `step` m: [point, unit tangent, unit normal to the right]
  const frames = ({ curve, len }, step) => {
    const out = [], n = Math.max(1, Math.round(len / step));
    for (let i = 0; i <= n; i++) {
      const u = i / n, p = curve.getPointAt(u), t = curve.getTangentAt(u).setY(0).normalize();
      out.push([p, t, new THREE.Vector3(-t.z, 0, t.x)]);
    }
    return out;
  };
  const ribbon = (fr, across, mat) => {                           // across: [[lateral, y], ...] left to right
    const pos = [], idx = [], w = across.length;
    fr.forEach(([p, , nr]) => { for (const [s, y] of across) pos.push(p.x + nr.x * s, y, p.z + nr.z * s); });
    for (let i = 0; i + 1 < fr.length; i++) for (let j = 0; j + 1 < w; j++) {
      const a = i * w + j, b = a + 1, c = a + w, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    group.add(new THREE.Mesh(g, mat));
  };

  const tieAt = [];
  lines.forEach((ln, k) => {
    const fr = frames(ln, 1);
    // the bed: low ballast, its shoulders down to the ground (the legs a hair lower, where they overlap the main track)
    const y0 = -0.004 * k;
    ribbon(fr, [[-2.5, y0 - 0.06], [-1.65, y0], [1.65, y0], [2.5, y0 - 0.06]], ballastMat);
    for (const s of [-HALF_GAUGE, HALF_GAUGE]) {
      const pts = fr.map(([p, , nr]) => new THREE.Vector3(p.x + nr.x * s, RAIL_Y, p.z + nr.z * s));
      group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.055, 6, false), railMat));
    }
    // ties, but none on the level crossing; on the west leg, none for its first 14 m, where it is within 1.6 m of the east
    // leg and that one's ties carry it (as a turnout's long ties would)
    frames(ln, TIE_EVERY).forEach(([p, t], i) => {
      if (inGrand(p.z) || (k === 1 && i * TIE_EVERY < 14)) return;
      tieAt.push([p, t]);
    });
    // the level crossing over Grand Ave: asphalt panels between and beside the rails, flush with the railheads
    if (k === 0) {
      const cr = fr.filter(([p]) => inGrand(p.z, 0.5));
      if (cr.length > 1) for (const [a, b] of [[-1.7, -HALF_GAUGE - 0.09], [-HALF_GAUGE + 0.09, HALF_GAUGE - 0.09], [HALF_GAUGE + 0.09, 1.7]])
        ribbon(cr, [[a, 0.14], [b, 0.14]], panelMat);
    }
  });
  const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(2.5, 0.14, 0.24), tieMat, tieAt.length);
  const dummy = new THREE.Object3D();
  tieAt.forEach(([p, t], i) => { dummy.position.set(p.x, TIE_Y, p.z); dummy.lookAt(p.x + t.x, TIE_Y, p.z + t.z); dummy.updateMatrix(); ties.setMatrixAt(i, dummy.matrix); });
  group.add(ties);

  // the bumping post at the Kinzie end: two steel posts and a beam across at buffer height, its face painted red
  {
    const [p, t, nr] = frames(lines[0], 1)[0], back = p.clone().addScaledVector(t, -0.6);
    const box = (w, h, d, mat, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.lookAt(x + t.x, y, z + t.z); group.add(m);
    };
    for (const s of [-HALF_GAUGE, HALF_GAUGE]) box(0.22, 1.05, 0.22, steel, back.x + nr.x * s, 0.52, back.z + nr.z * s);
    box(2.1, 0.36, 0.3, steel, back.x, 0.98, back.z);
    const face = back.clone().addScaledVector(t, 0.16);
    box(1.6, 0.3, 0.02, red, face.x, 0.98, face.z);
  }
  return group;
}
