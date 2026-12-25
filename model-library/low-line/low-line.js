// The "Low Line": the old Chicago & North Western industrial track (now Union Pacific's, disused) that runs at street level
// beside the North Branch, from Kinzie St by the former Blommer Chocolate factory (600 W Kinzie St), north under Metra's
// Ogilvie embankment, across Grand Ave, and on north-west between Halsted St and the Tribune (now Bally's) site to Chicago
// Ave. It is "low" because it stays at grade while the Metra lines out of Ogilvie climb over it on their bridges. In Scott's
// plan the CrossTowner comes up out of its north portal (just north of the Ohio St feeder ramp) onto this railroad's strip
// and runs on it to Chicago/Halsted; lines.js marks the "Low Line connection" at (-87.645813, 41.894225). For the cab-ride
// film (brag-output/2026-11-24-cab-ride-hyde-rogers), as a shareable module like salt-shed.js.
//
// What it draws (the stretch the film didn't have: from the portal junction south to Kinzie St):
//   - One track, standard gauge, on a low ballast bed at grade, from a bumping post about 75 m north of Kinzie St's center line
//     (just clear of the fill of the UP's embankment, model-library/ogilvie-embankment) north-west inside the railroad's own parcel,
//     over Grand Ave on a level crossing (asphalt panels between and beside the rails, the road's own surface either side), over
//     the CrossTowner's bore (which is deep there), and to the right (east) of its north portal, where the film's own
//     freight track carries on, to the UP North (cab-ride.js, LOW). One freight track, not one each side of the CrossTowner:
//     Steven, 2026-12-25.
//   - A bumping post at the Kinzie end.
//   No overhead, no signals and no crossing gates: the line has never been electrified (OSM: electrified=no) and is out of
//   use (railway=disused), so none are drawn. No bridges of its own: the LiDAR shows it level with the streets throughout.
//
// Where the numbers come from:
//   - Where the track goes: the approved Low Line layout of 2026-12-25 (cab-ride.js's assets/low-line-route.js): inside Cook County's
//     2025 railroad parcel 17-09-112-019 from Kinzie St to Grand Ave, after OSM way 56630662 (disused); before then this model
//     followed way 56629618, along Jefferson St, and split into two legs, one each side of the portal.
//   - Which railroad: OpenStreetMap (November 2026): railway=disused, service=spur, operator Union Pacific Railroad.
//   - Heights: Cook County's 2022 LiDAR (ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022), a profile every 4 m along the track
//     from Kinzie St to the feeder ramp: bare earth 179.1-179.9 m NAVD88 the whole 470 m, no embankment and no street
//     passing under it; Grand Ave's crossing reads 0.2 m above the track either side (the crossing's hump). The surface model
//     reads 187.6 m (7.9 m over the track) for 40 m where Metra's Geneva and Harvard Subdivision bridges (OSM bridge=yes,
//     layer 1) pass over it north of Kinzie St, and 188.0-188.7 m under the Ohio St feeder ramp: neither is the Low Line's
//     (the film doesn't draw the Metra embankment here; the feeder ramp is model-library/ohio-feeder/ohio-feeder.js).
//   Assumed: the track's exact line and curves (a draft, about 190 m radius at the tightest, near Kinzie St); the ballast's width and
//   color; the crossing's panels; the bumping post's design and place. (The LiDAR profile is along the old route, a few metres east.)
//   Left out: the last 75 m to Kinzie St and the bridge over the river there (disused), the old yard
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

// The track's middle, south to north, every 5 m; its last point is where the film's own track starts (40 m before the portal).
// From cab-ride.js's assets/low-line-route.js, LOW_LINE_FREIGHT
const TRACK = [
  [-87.6418187,41.8897375], [-87.6418534,41.8897745], [-87.6418884,41.8898111], [-87.641924,41.8898476], [-87.6419597,41.8898839], [-87.6419953,41.8899202],
  [-87.6420302,41.8899569], [-87.6420642,41.8899941], [-87.6420972,41.8900318], [-87.6421295,41.8900699], [-87.6421612,41.8901083], [-87.6421924,41.8901468],
  [-87.6422235,41.8901854], [-87.6422545,41.8902241], [-87.6422854,41.8902627], [-87.6423163,41.8903014], [-87.6423473,41.89034], [-87.6423784,41.8903786],
  [-87.6424096,41.8904172], [-87.6424409,41.8904557], [-87.6424722,41.8904942], [-87.6425037,41.8905327], [-87.6425353,41.8905711], [-87.642567,41.8906094],
  [-87.6425988,41.8906478], [-87.6426307,41.890686], [-87.6426627,41.8907243], [-87.6426947,41.8907625], [-87.6427269,41.8908006], [-87.642759,41.8908388],
  [-87.6427913,41.8908768], [-87.6428236,41.8909149], [-87.642856,41.8909529], [-87.6428884,41.8909909], [-87.6429209,41.8910288], [-87.6429535,41.8910667],
  [-87.6429861,41.8911046], [-87.6430188,41.8911425], [-87.6430515,41.8911803], [-87.6430843,41.8912181], [-87.6431172,41.8912559], [-87.6431502,41.8912937],
  [-87.6431832,41.8913314], [-87.6432163,41.8913691], [-87.6432494,41.8914068], [-87.6432826,41.8914445], [-87.6433158,41.8914821], [-87.6433491,41.8915197],
  [-87.6433824,41.8915573], [-87.6434158,41.8915949], [-87.6434492,41.8916324], [-87.6434826,41.8916699], [-87.643516,41.8917074], [-87.6435494,41.8917449],
  [-87.6435828,41.8917823], [-87.6436162,41.8918198], [-87.6436497,41.8918573], [-87.6436831,41.8918947], [-87.6437165,41.8919322], [-87.6437498,41.8919698],
  [-87.6437832,41.8920073], [-87.6438166,41.8920449], [-87.64385,41.8920825], [-87.6438833,41.8921201], [-87.6439167,41.8921578], [-87.6439501,41.8921954],
  [-87.6439836,41.892233], [-87.6440059,41.8922582]];
const GRAND = { lat: 41.89124, half: 7.5 };   // Grand Ave's center line where it crosses, and its half-width to the curbs (OSM)
const HALF_GAUGE = 0.7175, TIE_EVERY = 0.65, RAIL_Y = 0.1, TIE_Y = -0.04;

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}

// The tracks' center lines as [x, z] points (one)
function centerLines(origin) { const P = local(origin); return [TRACK.map(([lo, la]) => P(lo, la))]; }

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
  lines.forEach((ln) => {
    const fr = frames(ln, 1);
    // the bed: low ballast, its shoulders down to the ground
    const y0 = 0;
    ribbon(fr, [[-2.5, y0 - 0.06], [-1.65, y0], [1.65, y0], [2.5, y0 - 0.06]], ballastMat);
    for (const s of [-HALF_GAUGE, HALF_GAUGE]) {
      const pts = fr.map(([p, , nr]) => new THREE.Vector3(p.x + nr.x * s, RAIL_Y, p.z + nr.z * s));
      group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.055, 6, false), railMat));
    }
    // ties, but none on the level crossing
    frames(ln, TIE_EVERY).forEach(([p, t]) => {
      if (inGrand(p.z)) return;
      tieAt.push([p, t]);
    });
    // the level crossing over Grand Ave: asphalt panels between and beside the rails, flush with the railheads
    {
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
