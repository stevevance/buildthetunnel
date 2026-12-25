// The CrossTowner tunnel's south portal and its ramp (the Clinton–Roosevelt Connector, PROPOSED), for the cab-ride film:
// the U-shaped boat section from where the line leaves grade (d = 10083.5, about -87.61963, 41.86300, south of 14th St)
// north and down to the portal (d = 10280, about -87.62008, 41.86464), between Museum Park and the Metra Electric.
// The trains run south to north, down the ramp and into the bore.
//
// There are no drawings: the design is ASSUMED, modelled on real cut-and-cover rail portals (model-library/south-portal/south-portal.md):
// a cast-in-place U section with a formliner finish, a parapet and anti-climb fence, walkways and drains inside, a sump and
// pump house at the low end, egress stairs, and a portal face with a projecting collar round the bore and a name panel.
//
// Dimensions (m):
//   the line (x, y, z every 4 m, baked from model-library/south-portal/refs/portal-geometry.json, cab-ride.js's own alignment) .. MEASURED (the film)
//   bore R 5.3, centre 2.7 above the rail; trench half-width 5.65; trench floor slab top 0.15 below the rail ..... the film's constants
//   grade at the line about 179.1 m NAVD88; Museum Park's ground about 181; the Metra Electric about 184.6 ......... MEASURED (2022 LiDAR, DTM)
//   v2 (2026-12-08), from 19 photos of real portals (refs/portals/commons/; what each gave: model-library/south-portal/refs/NOTES-entry-v2.md): plain cast
//   concrete with form-panel seams and tie holes, not v1's fractured-fin formliner (the Central Subway's, the DLR's,
//   Crossrail's walls); expansion joints every 12 m up the faces; the parapet steps down 1.1 -> 0.8 -> 0.55 over the
//   shallow end's two 12 m panels (Central Subway); the walkway's top as cable-trough lids, cables on brackets above it
//   (Tel Aviv, DLR); the overhead line's cantilevers off the walls' faces, or masts beside the walls where the walls are
//   lower than the wire, between cab-ride.js's frames (Central Subway, VTA); the headwall's coping level with the
//   parapets (Beacon Hill), a 0.2 m reveal ring with a chamfered lip (Westlake, Tel Aviv), face joints, wall-pack lamps;
//   struts kept (the DLR's Woolwich portal has them); egress stairs off ({ egress: true } brings them back: no photo
//   shows any); { standins: true } adds the trench floor and slab track for standalone stills.
//   walls 0.6 thick, top 0.25 above grade, parapet to 1.1 with a 0.12 coping, fence 1.85 above it ................. ASSUMED
//   wingwalls: { flare } widens the walls over the last 14 m; v2's default is 0, inside the film's ground hole
//   (TRENCH1 is cut at exactly 5.65 m). With flare 2 the hole's half-width must be the walls' inner face: 5.65 at
//   d 10266, 5.76 at 10268, 6.10 at 10270, 6.49 at 10272, 6.81 at 10274, 7.20 at 10276, 7.54 at 10278, 7.65 at 10280 ASSUMED
//   walkways 0.9 wide, 0.55 above the rail; drain channels 0.35 wide beside them .................................... ASSUMED
//   two struts at grade, 0.8 deep, where the rail is 7 m and more down, clear of the wire and its frames ............. ASSUMED
//   headwall 1.0 thick, to 1.5 above grade, 0.6 collar round the bore projecting 0.35; name panel 11 x 1.1 .......... ASSUMED
//   name panel wording "CLINTON–ROOSEVELT CONNECTOR" ................................................................ ASSUMED
//   egress stairs (doors in the walls, head houses at grade) at d 10190 (east) and 10246 (west) ...................... ASSUMED
//   pump house over the sump, west of the portal, 7 x 10 x 4.5 ..................................................... ASSUMED
// No street crosses the ramp in the city layer (assets/streets-named.js; Columbus Dr turns off north of the portal), so
// there's no bridge. Overpass and Cook County's imagery weren't reachable from the droplet (see SOURCES.md).
//
// Counts: v2 16,924 triangles, 23 materials (v1 11,340 / 22), built in about 0.85 s (model-library/south-portal/refs/export-glb.mjs).
// Not drawn here (cab-ride.js draws them): the track, ties, ballast, the trench floor slab, the bore and the overhead wire.

export const SOUTH_PORTAL_CENTRE = [-87.6199, 41.8641];
const FILM_ORIGIN = [-87.620063, 41.863968];
const PORTAL = 10280, RAMP_START = 10083.5;
const R = 5.3, CY = 2.7, TRENCH = 5.65, OFF = 2.15;

// the line's centre at rail level, every 4 m from d = 10059.5 (film-local metres; model-library/south-portal/refs/bake-line.mjs)
const D0 = 10059.5, DSTEP = 4;
const LINE = [47.616,0,140.103,46.722,0,136.204,45.831,0,132.304,44.942,0,128.404,44.055,0,124.504,43.169,-0.004,120.603,42.284,-0.02,116.702,41.4,-0.048,112.801,40.517,-0.087,108.9,39.635,-0.137,104.999,38.753,-0.198,101.098,37.87,-0.269,97.197,36.988,-0.351,93.297,36.106,-0.442,89.396,35.223,-0.542,85.496,34.341,-0.651,81.596,33.459,-0.769,77.696,32.577,-0.895,73.797,31.695,-1.03,69.898,30.813,-1.172,65.999,29.931,-1.322,62.1,29.049,-1.478,58.202,28.167,-1.641,54.303,27.286,-1.811,50.405,26.404,-1.987,46.508,25.522,-2.169,42.61,24.641,-2.356,38.713,23.759,-2.548,34.816,22.878,-2.745,30.92,21.996,-2.946,27.023,21.115,-3.151,23.127,20.233,-3.361,19.231,19.352,-3.574,15.335,18.471,-3.789,11.439,17.59,-4.008,7.544,16.709,-4.229,3.648,15.828,-4.453,-0.247,14.947,-4.678,-4.143,14.068,-4.905,-8.038,13.191,-5.133,-11.934,12.316,-5.361,-15.831,11.445,-5.591,-19.728,10.58,-5.82,-23.626,9.721,-6.05,-27.526,8.87,-6.279,-31.428,8.029,-6.507,-35.332,7.2,-6.735,-39.239,6.385,-6.96,-43.148,5.587,-7.185,-47.061,4.808,-7.407,-50.979,4.05,-7.626,-54.9,3.315,-7.843,-58.826,2.604,-8.057,-62.756,1.919,-8.268,-66.692,1.263,-8.475,-70.632,0.634,-8.678,-74.577,0.036,-8.877,-78.527,-0.532,-9.071,-82.482,-1.069,-9.26,-86.441,-1.575,-9.443,-90.405,-2.05,-9.622,-94.372,-2.494,-9.794,-98.344,-2.909,-9.96,-102.319,-3.295,-10.119,-106.297,-3.653,-10.271,-110.278,-3.985,-10.416,-114.261,-4.293,-10.554,-118.247,-4.577,-10.683,-122.235,-4.841,-10.804,-126.224,-5.085,-10.917,-130.215,-5.313,-11.021,-134.207,-5.527,-11.115,-138.201,-5.729,-11.2,-142.195,-5.921,-11.275,-146.189,-6.105,-11.34,-150.185,-6.282,-11.395,-154.18];

const shiftFor = (origin) => {
  const k = 111320 * Math.cos((origin[1] * Math.PI) / 180);
  return [(FILM_ORIGIN[0] - origin[0]) * k, (origin[1] - FILM_ORIGIN[1]) * 111070];
};
// the line's centre [x, y, z] at d, and its horizontal heading [tx, tz]
const lineAt = (d) => {
  const f = Math.min(Math.max((d - D0) / DSTEP, 0), LINE.length / 3 - 1.0001), i = Math.floor(f), u = f - i;
  return [0, 1, 2].map((k) => LINE[i * 3 + k] * (1 - u) + LINE[i * 3 + 3 + k] * u);
};
const headAt = (d) => {
  const a = lineAt(d - 1), b = lineAt(d + 1), dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz);
  return [dx / l, dz / l];
};
const smooth = (t) => { t = Math.min(Math.max(t, 0), 1); return t * t * (3 - 2 * t); };

// The footprint that clears the city layer's boxes and trees: the ramp and portal 16 m each side, and 30 m on over the bore.
export function southPortalSite(origin = FILM_ORIGIN) {
  const [sx, sz] = shiftFor(origin), left = [], right = [];
  for (let d = RAMP_START - 6; d <= PORTAL + 30; d += 8) {
    const [x, , z] = lineAt(d), [tx, tz] = headAt(d), w = 16;
    left.push(x + sx + tz * w, z + sz - tx * w);   // (right of the line = (-tz, tx))
    right.unshift(x + sx - tz * w, z + sz + tx * w);
  }
  const ring = [];
  for (let i = 0; i < left.length; i += 2) ring.push(left[i], left[i + 1]);
  for (let i = 0; i < right.length; i += 2) ring.push(right[i], right[i + 1]);
  return [[...ring, ring[0], ring[1]]];
}

export function buildSouthPortal({ THREE, origin = FILM_ORIGIN, flare = 0, surroundings = true, name = "CLINTON–ROOSEVELT CONNECTOR", egress = false, standins = false } = {}) {
  const [sx, sz] = shiftFor(origin);
  const g = new THREE.Group(); g.name = "south-portal";
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // ---- the frame along the line ----
  const rail = (d) => lineAt(d)[1];
  const right = (d) => { const [tx, tz] = headAt(d); return [-tz, tx]; };
  // a point `off` metres right of the centre at d, at height y (absolute: 0 = street grade)
  const Q = (d, off, y) => { const [x, , z] = lineAt(d), [rx, rz] = right(d); return V(x + sx + rx * off, y, z + sz + rz * off); };
  // a matrix at (d, off, y): x to the right, y up, z out of the portal (south, toward an arriving train)
  const M = (d, off, y, rot = 0) => {
    const [tx, tz] = headAt(d), m = new THREE.Matrix4();
    m.makeBasis(V(-tz, 0, tx), V(0, 1, 0), V(-tx, 0, -tz)).setPosition(Q(d, off, y));
    if (rot) m.multiply(new THREE.Matrix4().makeRotationX(rot));
    return m;
  };
  const W = (d) => TRENCH + flare * smooth((d - (PORTAL - 14)) / 14);   // the walls' inner face: the wingwalls flare to the face
  const THICK = 0.6, TOP = 0.25, PARA = 1.1, PT = 0.35;                   // wall thickness, wall top and parapet top above grade, parapet thickness

  // ---- seeded randomness and canvas textures ----
  let seed = 0x5eed1280;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const canvas = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t;
  };
  // plain cast-in-place concrete (the SF Central Subway's, the DLR's and Crossrail's U walls): 12 m x 6 m, steel-form
  // panels 2.4 m wide x 1.2 m high with faint seams, form-tie holes on a 0.6 m grid, pour lifts, run-off streaks from the
  // coping, and the expansion joint's sealant at the tile's edge (every 12 m)
  const liner = canvas(1024, 512, (x, w, h) => {
    x.fillStyle = "#aeaea6"; x.fillRect(0, 0, w, h);
    for (let u = 0; u < w; u += 204.8) for (let v = 0; v < h; v += 102.4) {                             // the form panels' tone
      const sh = 166 + Math.floor(rnd() * 16); x.fillStyle = `rgba(${sh},${sh},${sh - 7},0.55)`; x.fillRect(u, v, 204.8, 102.4);
    }
    x.fillStyle = "rgba(80,80,76,0.35)";
    for (let u = 0; u < w; u += 204.8) x.fillRect(u, 0, 1.5, h);                                        // panel seams
    for (let v = 0; v < h; v += 102.4) x.fillRect(0, v, w, 1.5);
    x.fillStyle = "rgba(50,50,48,0.5)";
    for (let u = 25.6; u < w; u += 51.2) for (let v = 25.6; v < h; v += 51.2) { x.beginPath(); x.arc(u, v, 2.2, 0, 7); x.fill(); }   // tie holes
    x.fillStyle = "rgba(70,70,66,0.3)"; for (let v = 0; v < h; v += 128) x.fillRect(0, v, w, 2.5);       // pour lifts every 1.5 m
    for (let k = 0; k < 46; k++) {                                                                       // run-off streaks
      const gx = rnd() * w, len = 60 + rnd() * 260, gr = x.createLinearGradient(0, 0, 0, len);
      gr.addColorStop(0, `rgba(70,68,60,${0.1 + rnd() * 0.12})`); gr.addColorStop(1, "rgba(70,68,60,0)");
      x.fillStyle = gr; x.fillRect(gx, 0, 4 + rnd() * 18, len);
    }
    x.fillStyle = "#3c3d3a"; x.fillRect(0, 0, 6, h);                                                     // the expansion joint
  });
  // the walkway's top: precast cable-trough lids, 0.9 m x 0.6 m (u along the line, 12 m a tile)
  const lids = canvas(512, 64, (x, w, h) => {
    x.fillStyle = "#a3a39c"; x.fillRect(0, 0, w, h);
    for (let u = 0; u < w; u += 25.6) { const sh = 150 + Math.floor(rnd() * 25); x.fillStyle = `rgb(${sh},${sh},${sh - 6})`; x.fillRect(u + 1, 2, 23.6, h - 4); }
    x.fillStyle = "#55554f"; for (let u = 0; u < w; u += 25.6) x.fillRect(u, 0, 1.4, h);
  });
  lids.colorSpace = THREE.SRGBColorSpace;
  liner.colorSpace = THREE.SRGBColorSpace;
  const mesh = canvas(256, 256, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.strokeStyle = "#6f7674"; x.lineWidth = 2.5;
    for (let u = 0; u <= w; u += 16) { x.beginPath(); x.moveTo(u, 0); x.lineTo(u, h); x.stroke(); }
    x.lineWidth = 1.6; for (let v = 0; v <= h; v += 5) { x.beginPath(); x.moveTo(0, v); x.lineTo(w, v); x.stroke(); }   // 358-type anti-climb mesh
  });
  const panel = canvas(1024, 104, (x, w, h) => {
    x.fillStyle = "#2b2f33"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#8e9599"; x.lineWidth = 3; x.strokeRect(6, 6, w - 12, h - 12);
    x.fillStyle = "#d9dcdc"; x.font = "bold 50px Helvetica, Arial, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle";
    x.fillText(name, w / 2, h / 2 + 2);
  });
  panel.colorSpace = THREE.SRGBColorSpace; panel.wrapS = panel.wrapT = THREE.ClampToEdgeWrapping;

  // ---- materials: one per look ----
  const S = THREE.DoubleSide;
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, side: S, ...o });
  const MAT = {
    liner: std({ map: liner, bumpMap: liner, bumpScale: 0.4 }),
    lids: std({ map: lids }),
    cable: std({ color: 0x26282a, roughness: 0.6 }),
    concrete: std({ color: 0xbdbdb6 }),                     // copings, collar, struts, walkways
    darkConcrete: std({ color: 0x77766f }),                 // the apron slab and the stairwells' walls
    joint: std({ color: 0x3c3d3a }),
    grate: std({ color: 0x2f3233, roughness: 0.6, metalness: 0.2 }),
    steel: std({ color: 0x8d9597, roughness: 0.55, metalness: 0.2 }),   // galvanised: posts, rails, brackets
    fence: std({ map: mesh, alphaTest: 0.35, roughness: 0.6, metalness: 0.2 }),
    yellow: std({ color: 0xd8b21f, roughness: 0.7 }),
    name: std({ map: panel, roughness: 0.6 }),
    black: std({ color: 0x1d1f20, roughness: 0.7 }),
    lensLit: new THREE.MeshBasicMaterial({ color: 0x5dff9a, side: S }),
    lensRed: new THREE.MeshBasicMaterial({ color: 0xff3b2b, side: S }),
    lensDark: std({ color: 0x2a2c2a, roughness: 0.3 }),
    lamp: new THREE.MeshBasicMaterial({ color: 0xfff1d6, side: S }),
    exit: new THREE.MeshBasicMaterial({ color: 0x3cd46a, side: S }),
    door: std({ color: 0x55636a, roughness: 0.6, metalness: 0.2 }),
    insulator: std({ color: 0x7a3b2a, roughness: 0.7 }),
    brick: std({ color: 0x8a6250 }),
    roof: std({ color: 0x55585a, roughness: 0.8 }),
    louvre: std({ color: 0x45494b, roughness: 0.6, metalness: 0.2 }),
    lawn: std({ color: 0x6f8a4e, roughness: 1 }),
    asphalt: std({ color: 0x55575a, roughness: 1 }),
  };

  // ---- batches: every static part goes into one mesh per material ----
  const batch = {};
  const B = (key) => (batch[key] ||= { pos: [], uv: [] });
  const quad = (key, a, b, c, d, ua = [0, 0], ub = [1, 0], uc = [1, 1], ud = [0, 1]) => {
    const t = B(key);
    for (const p of [a, b, c, a, c, d]) t.pos.push(p.x, p.y, p.z);
    t.uv.push(...ua, ...ub, ...uc, ...ua, ...uc, ...ud);
  };
  const addGeom = (key, geom, m) => {
    const n = geom.index ? geom.toNonIndexed() : geom; n.applyMatrix4(m);
    const p = n.attributes.position, uv = n.attributes.uv, t = B(key);
    for (let i = 0; i < p.count; i++) { t.pos.push(p.getX(i), p.getY(i), p.getZ(i)); t.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0); }
  };
  const box = (key, w, h, l, m) => addGeom(key, new THREE.BoxGeometry(w, h, l), m);
  // a ribbon along the line from d0 to d1 between the curves A(d) and B(d); u runs 12 m per tile from the portal, v 6 m up
  const strip = (key, A, Bf, d0, d1, step = 2) => {
    const n = Math.max(1, Math.ceil((d1 - d0) / step));
    for (let i = 0; i < n; i++) {
      const da = d0 + ((d1 - d0) * i) / n, db = d0 + ((d1 - d0) * (i + 1)) / n;
      const a = A(da), b = A(db), c = Bf(db), e = Bf(da), ua = (da - PORTAL) / 12, ub = (db - PORTAL) / 12;
      quad(key, a, b, c, e, [ua, a.y / 6], [ub, b.y / 6], [ub, c.y / 6], [ua, e.y / 6]);
    }
  };
  // instanced parts
  const inst = (geom, mat, mats, nm) => {
    if (!mats.length) return;
    const im = new THREE.InstancedMesh(geom, mat, mats.length); im.name = nm;
    mats.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; g.add(im);
  };

  const W0 = RAMP_START - 2;                         // the walls start where cab-ride.js's trench does
  const WALK = 0.9, WALK_H = 0.55;                   // walkway width and height above the rail

  /* ---- the boat section's walls, parapets, copings and fences ---- */
  // The parapet steps down at the shallow end, a 12 m panel at a time (as the Central Subway's and Royal Oak's do where the
  // U meets the ground): 0.55 m, then 0.8, then PARA the rest of the way to the portal
  const SEGS = [[W0, W0 + 12, 0.55], [W0 + 12, W0 + 24, 0.8], [W0 + 24, PORTAL, PARA]];
  const paraAt = (d) => SEGS.find(([a, b]) => d >= a && d <= b)[2];
  for (const s of [-1, 1]) {
    const inner = (d) => s * W(d), outer = (d) => s * (W(d) + THICK), back = (d) => s * (W(d) + PT), fo = (d) => s * (W(d) + PT / 2);
    const posts = [];
    SEGS.forEach(([a, b, P], k) => {
      strip("liner", (d) => Q(d, inner(d), rail(d) - 0.3), (d) => Q(d, inner(d), P), a, b);                  // the inner face, wall and parapet
      strip("concrete", (d) => Q(d, inner(d) - s * 0.06, P + 0.12), (d) => Q(d, back(d) + s * 0.08, P + 0.12), a, b, 4);   // coping
      strip("concrete", (d) => Q(d, inner(d) - s * 0.06, P), (d) => Q(d, inner(d) - s * 0.06, P + 0.12), a, b, 4);
      strip("concrete", (d) => Q(d, back(d) + s * 0.08, P), (d) => Q(d, back(d) + s * 0.08, P + 0.12), a, b, 4);
      strip("concrete", (d) => Q(d, back(d), TOP), (d) => Q(d, back(d), P), a, b, 4);                        // the parapet's back
      strip("concrete", (d) => Q(d, back(d), TOP), (d) => Q(d, outer(d), TOP), a, b, 4);                      // the wall's top beside it
      strip("darkConcrete", (d) => Q(d, outer(d), -0.05), (d) => Q(d, outer(d), TOP), a, b, 4);               // the outer face above grade
      const lo = k ? SEGS[k - 1][2] + 0.12 : rail(a) - 0.3;                                                    // the end, or the step up
      quad("concrete", Q(a, inner(a) - s * 0.06, lo), Q(a, back(a) + s * 0.08, lo), Q(a, back(a) + s * 0.08, P + 0.12), Q(a, inner(a) - s * 0.06, P + 0.12));
      // a welded-mesh fence on the parapet, 1.85 m (the Central Subway's is on its parapet; Seattle's Maple Leaf, the same)
      const F0 = P + 0.12, F1 = F0 + 1.85, fn = Math.ceil((b - a) / 2.5);
      for (let i = 0; i < fn; i++) {
        const da = a + ((b - a) * i) / fn, db = a + ((b - a) * (i + 1)) / fn;
        quad("fence", Q(da, fo(da), F0), Q(db, fo(db), F0), Q(db, fo(db), F1), Q(da, fo(da), F1), [0, 0], [1, 0], [1, 1], [0, 1]);
        posts.push(M(da, fo(da), (F0 + F1) / 2));
      }
      if (k === SEGS.length - 1) posts.push(M(b, fo(b), (F0 + F1) / 2));
      strip("steel", (d) => Q(d, fo(d), F1 - 0.03), (d) => Q(d, fo(d), F1 + 0.05), a, b, 4);               // top rail
    });
    inst(new THREE.BoxGeometry(0.07, 1.9, 0.07), MAT.steel, posts, `fence posts ${s < 0 ? "west" : "east"}`);
    // expansion joints every 12 m: sealant up the face (a 25 mm joint, as in the Central Subway's and the DLR's walls) and
    // across the coping
    for (let d = PORTAL - 12; d > W0; d -= 12) {
      const P = paraAt(d);
      box("joint", PT + 0.16, 0.02, 0.05, M(d, s * (W(d) + PT / 2), P + 0.125));
      box("joint", 0.03, P - rail(d) + 0.3, 0.05, M(d, s * (W(d) - 0.01), (P + rail(d) - 0.3) / 2));
    }

    /* ---- the walkway, its edge stripe, the drain, and the handrail on the wall ---- */
    const w0 = RAMP_START + 6, wi = (d) => s * (W(d) - WALK), wo = (d) => s * (W(d) - 0.01);
    strip("lids", (d) => Q(d, wi(d), rail(d) + WALK_H), (d) => Q(d, wo(d), rail(d) + WALK_H), w0, PORTAL, 3);   // the walkway is the cable trough
    // cables on brackets along the wall above it, out of the trough to the signals and the pump house (Tel Aviv's, the DLR's)
    for (const h of [0.42, 0.56]) strip("cable", (d) => Q(d, s * (W(d) - 0.07), rail(d) + WALK_H + h), (d) => Q(d, s * (W(d) - 0.07), rail(d) + WALK_H + h + 0.07), w0, PORTAL, 3);
    const cb = []; for (let d = w0 + 0.5; d < PORTAL; d += 1.5) cb.push(M(d, s * (W(d) - 0.05), rail(d) + WALK_H + 0.52));
    inst(new THREE.BoxGeometry(0.12, 0.3, 0.04), MAT.steel, cb, `cable brackets ${s < 0 ? "west" : "east"}`);
    strip("concrete", (d) => Q(d, wi(d), rail(d) - 0.15), (d) => Q(d, wi(d), rail(d) + WALK_H), w0, PORTAL, 3);
    strip("yellow", (d) => Q(d, wi(d), rail(d) + WALK_H + 0.004), (d) => Q(d, wi(d) + s * 0.1, rail(d) + WALK_H + 0.004), w0, PORTAL, 3);
    quad("concrete", Q(w0, wi(w0), rail(w0) - 0.15), Q(w0, wo(w0), rail(w0) - 0.15), Q(w0, wo(w0), rail(w0) + WALK_H), Q(w0, wi(w0), rail(w0) + WALK_H));
    strip("grate", (d) => Q(d, wi(d) - s * 0.4, rail(d) - 0.13), (d) => Q(d, wi(d) - s * 0.03, rail(d) - 0.13), W0 + 2, PORTAL, 3);   // the drain channel's grating
    const hr = (d) => s * (W(d) - 0.1), HR = WALK_H + 1.0;
    strip("steel", (d) => Q(d, hr(d), rail(d) + HR - 0.025), (d) => Q(d, hr(d), rail(d) + HR + 0.025), w0, PORTAL, 3);
    strip("steel", (d) => Q(d, hr(d) - s * 0.025, rail(d) + HR + 0.025), (d) => Q(d, hr(d) + s * 0.025, rail(d) + HR + 0.025), w0, PORTAL, 3);
    const brackets = [];
    for (let d = w0 + 1; d < PORTAL; d += 2) brackets.push(M(d, s * (W(d) - 0.05), rail(d) + HR - 0.05));
    inst(new THREE.BoxGeometry(0.1, 0.12, 0.04), MAT.steel, brackets, `handrail brackets ${s < 0 ? "west" : "east"}`);
  }

  /* ---- the apron slab where the wingwalls flare (beyond cab-ride.js's slab, which ends 5.6 out) ---- */
  if (flare > 0) for (const s of [-1, 1]) {
    strip("darkConcrete", (d) => Q(d, s * (TRENCH - 0.06), rail(d) - 0.15), (d) => Q(d, s * W(d), rail(d) - 0.15), PORTAL - 14, PORTAL, 2);
  }

  /* ---- for the standalone stills only (cab-ride.js draws these): the trench floor and its slab track, each rail on a
          continuous plinth ---- */
  if (standins) {
    strip("darkConcrete", (d) => Q(d, -TRENCH, rail(d) - 0.15), (d) => Q(d, TRENCH, rail(d) - 0.15), W0, PORTAL + 20, 2);
    for (const c of [-OFF, OFF]) for (const gg of [-0.7175, 0.7175]) {
      strip("concrete", (d) => Q(d, c + gg - 0.22, rail(d) - 0.1), (d) => Q(d, c + gg + 0.22, rail(d) - 0.1), W0, PORTAL + 20, 4);
      strip("steel", (d) => Q(d, c + gg - 0.035, rail(d) - 0.0), (d) => Q(d, c + gg + 0.035, rail(d) - 0.0), W0, PORTAL + 20, 4);
    }
  }

  /* ---- struts at grade over the deepest part, clear of the wire (5.3 m up) and of the wire's frames at d 10263.5 ---- */
  for (const d of [10250, 10272]) {
    const span = 2 * (W(d) + 0.3);
    box("concrete", span, 0.8, 0.9, M(d, 0, -0.4));
    box("concrete", span, 0.14, 1.1, M(d, 0, 0.07));                 // a cap slab, flush with the ground
  }

  /* ---- the sump: a grated cross-drain before the face, its access hatch, and the pump house at grade ---- */
  const DD = PORTAL - 2.5;
  box("grate", 2 * W(DD) - 0.1, 0.03, 0.6, M(DD, 0, rail(DD) - 0.12));
  box("grate", 1.2, 0.04, 1.2, M(PORTAL - 5, -(W(PORTAL - 5) - 0.75), rail(PORTAL - 5) - 0.13));
  {
    // (between the Metra Electric's nearest track, 11 m out, with room for its trains to pass, and the edge of the railroad's land)
    const d = PORTAL - 16, off = -17.3, m = M(d, off, 2.25);
    box("brick", 7, 4.5, 10, m);
    box("roof", 7.5, 0.25, 10.5, M(d, off, 4.6));
    box("concrete", 7.3, 0.18, 10.3, M(d, off, 4.4));                // its coping band
    box("louvre", 0.06, 1.4, 3.2, M(d, off + 3.52, 2.6));            // louvres facing the ramp
    box("louvre", 0.06, 1.4, 3.2, M(d + 3.2, off + 3.52, 2.6));
    box("door", 1.8, 2.6, 0.06, M(d - 5.02, off - 1.5, 1.3));        // roll-up door, facing south
    box("door", 1.0, 2.2, 0.06, M(d - 5.02, off + 1.6, 1.1));
    for (const k of [-1, 1]) addGeom("steel", new THREE.CylinderGeometry(0.45, 0.5, 0.7, 12), M(d + k * 2.6, off, 5.05));   // exhaust fans
    box("steel", 1.6, 1.9, 0.8, M(d - 6.5, off + 2.2, 0.95));       // the electrical cabinet
    box("concrete", 2.0, 0.15, 1.2, M(d - 6.5, off + 2.2, 0.07));
  }

  /* ---- emergency egress (off by default in v2: none of the photographed portals has stair head houses on its ramp; the
          walkways lead out up the ramp): a door in the wall off the walkway, and a stair head house at grade behind it ---- */
  if (egress) for (const [d, s] of [[10190, 1], [10246, -1]]) {
    const y0 = rail(d) + WALK_H, wl = W(d);
    box("door", 0.06, 2.15, 1.05, M(d, s * (wl - 0.02), y0 + 1.075));
    box("concrete", 0.08, 2.35, 1.35, M(d, s * (wl - 0.005), y0 + 1.075));   // its frame
    box("exit", 0.03, 0.2, 0.5, M(d, s * (wl - 0.06), y0 + 2.45));
    const off = s * (wl + THICK + 1.6);
    box("darkConcrete", 3.2, 3.0, 7.0, M(d, off, 1.5));
    box("roof", 3.6, 0.2, 7.4, M(d, off, 3.1));
    box("door", 0.06, 2.15, 1.0, M(d + 2.6, off + s * 1.62, 1.08));
    box("exit", 0.03, 0.2, 0.5, M(d + 2.6, off + s * 1.64, 2.4));
    box("concrete", 2.6, 0.12, 2.0, M(d + 2.6, off + s * 2.6, 0.06));    // landing slab outside the door
  }

  /* ---- the portal headwall ---- */
  {
    const yr = rail(PORTAL), top = -yr + PARA, HW = W(PORTAL) + THICK + 1.2, RH = R - 0.04;
    const xs = Math.sqrt(RH * RH - (CY + 0.15) ** 2), a0 = Math.atan2(-0.15 - CY, -xs), a1 = Math.atan2(-0.15 - CY, xs);
    const arc = (r, from, to, n) => { const p = []; for (let i = 0; i <= n; i++) { const a = from + ((to - from) * i) / n; p.push(new THREE.Vector2(r * Math.cos(a), CY + r * Math.sin(a))); } return p; };
    // the face: a slab with the bore notched out of its foot, extruded 1 m back into the ground
    const face = new THREE.Shape([new THREE.Vector2(-HW, -0.15), ...arc(RH, a0, a1 - 2 * Math.PI, 64), new THREE.Vector2(HW, -0.15), new THREE.Vector2(HW, top), new THREE.Vector2(-HW, top)]);
    const fg = new THREE.ExtrudeGeometry(face, { depth: 1.0, bevelEnabled: false, curveSegments: 1 });
    fg.translate(0, 0, -1.0);
    const uv = fg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 12, (uv.getY(i) + yr) / 6);
    addGeom("liner", fg, M(PORTAL, 0, yr));
    // the reveal round the bore's cut edge (Westlake's and Tel Aviv's portals): a band 0.6 wide standing 0.2 proud, with a
    // chamfered lip at the opening
    const RO = RH + 0.6, xo = Math.sqrt(RO * RO - (CY + 0.15) ** 2), b0 = Math.atan2(-0.15 - CY, -xo), b1 = Math.atan2(-0.15 - CY, xo);
    const outerArc = arc(RO, b0, b1 - 2 * Math.PI, 64), innerArc = arc(RH, a1 - 2 * Math.PI, a0, 64);
    const collar = new THREE.Shape([...outerArc, ...innerArc]);
    addGeom("concrete", new THREE.ExtrudeGeometry(collar, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 1, curveSegments: 1 }), M(PORTAL, 0, yr));
    // the face's joints: two vertical construction joints outside the reveal, and the pour line at the reveal's crown
    for (const k of [-1, 1]) box("joint", 0.04, top + 0.15, 0.03, M(PORTAL, k * (RO + 0.55), yr + (top - 0.15) / 2).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.005)));
    box("joint", 2 * HW, 0.03, 0.03, M(PORTAL, 0, yr + CY + RO + 0.1).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.005)));
    // wall-pack lights low on the face either side of the opening, lighting the walkways' ends (the Central Subway's)
    for (const k of [-1, 1]) {
      box("black", 0.35, 0.3, 0.2, M(PORTAL, k * (RO + 0.3), yr + WALK_H + 2.6).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.1)));
      box("lamp", 0.28, 0.03, 0.14, M(PORTAL, k * (RO + 0.3), yr + WALK_H + 2.44).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.12)));
    }
    // coping on the headwall, level with the walls' (Beacon Hill's), and a fence across it
    const TOPA = PARA;                                                // (its top above grade)
    box("concrete", 2 * HW + 0.3, 0.22, 1.4, M(PORTAL, 0, TOPA + 0.11).multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.4)));
    for (let i = 0; i < 8; i++) {
      const x0 = -HW + (2 * HW * i) / 8, x1 = -HW + (2 * HW * (i + 1)) / 8, m = M(PORTAL, 0, 0), y0 = TOPA + 0.22, y1 = y0 + 1.85;
      const P = (x, y) => V(x, y, -0.5).applyMatrix4(m);
      quad("fence", P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1));
    }
    const hp = []; for (let i = 0; i <= 8; i++) hp.push(M(PORTAL, -HW + (2 * HW * i) / 8, TOPA + 0.22 + 0.95).multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.5)));
    inst(new THREE.BoxGeometry(0.07, 1.9, 0.07), MAT.steel, hp, "headwall fence posts");
    // the name panel, between the collar and the coping
    const pm = M(PORTAL, 0, yr + CY + RO + 0.75).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.04));
    addGeom("name", new THREE.PlaneGeometry(11, 1.1), pm);
    box("steel", 11.2, 1.3, 0.04, M(PORTAL, 0, yr + CY + RO + 0.75).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.015)));
    // floodlights on the face, either side of the panel, and the portal number plate
    for (const k of [-1, 1]) {
      box("black", 0.6, 0.35, 0.45, M(PORTAL, k * 7.2, yr + CY + RO + 0.6).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.25)));
      box("lamp", 0.5, 0.04, 0.35, M(PORTAL, k * 7.2, yr + CY + RO + 0.41).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.27)));
    }
  }

  /* ---- signals at the portal: one for each track, on the walkway's edge, facing the arriving train ---- */
  for (const [s, lit] of [[1, "lensLit"], [-1, "lensRed"]]) {
    const d = PORTAL - 10, off = s * (W(d) - WALK + 0.35), y0 = rail(d) + WALK_H;
    box("steel", 0.14, 4.0, 0.14, M(d, off, y0 + 2.0));
    box("black", 0.5, 1.4, 0.32, M(d, off, y0 + 4.4));
    box("black", 0.9, 1.7, 0.02, M(d, off, y0 + 4.4).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.18)));   // the target board
    [0.42, 0, -0.42].forEach((h, k) => {
      const key = (lit === "lensLit" && k === 0) || (lit === "lensRed" && k === 2) ? lit : "lensDark";
      addGeom(key, new THREE.CircleGeometry(0.13, 16), M(d, off, y0 + 4.4 + h).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.2)));
    });
    box("black", 0.6, 0.5, 0.5, M(d, off, y0 + 0.25));                  // the signal's relay case
  }

  /* ---- the daylight-transition lamps just inside the bore: two rows a side, close together near the face ---- */
  {
    const at = [];
    for (let d = PORTAL + 2; d < PORTAL + 80; d += d < PORTAL + 30 ? 2 : d < PORTAL + 55 ? 4 : 8) at.push(d);
    const lamps = [], RL = R - 0.25;
    for (const d of at) for (const s of [-1, 1]) for (const th of d < PORTAL + 30 ? [0.8, 1.1] : [0.95]) {
      lamps.push(M(d, s * RL * Math.sin(th), rail(d) + CY + RL * Math.cos(th)).multiply(new THREE.Matrix4().makeRotationZ(-s * th)));
    }
    inst(new THREE.BoxGeometry(0.35, 0.1, 1.3), MAT.lamp, lamps, "transition lamps");
  }

  /* ---- the overhead wire's transition at the face: a drop frame just inside, anchors on the collar, and a rigid
          transition bar over the last 5 m where cab-ride.js's contact wire hands over to its conductor rail ---- */
  {
    const d = PORTAL + 1.2, yr = rail(d), WIRE = 5.3;
    box("steel", 6.2, 0.2, 0.2, M(d, 0, yr + 6.8));
    for (const c of [-OFF, OFF]) {
      box("steel", 0.09, 6.8 - WIRE - 0.3, 0.09, M(d, c, yr + (6.8 + WIRE + 0.3) / 2));
      box("insulator", 0.18, 0.3, 0.18, M(d, c, yr + WIRE + 0.25));
      // the bar: from 5 m out to the face, a few cm above the wire
      for (let k = 0; k < 5; k++) {
        const da = PORTAL - 5 + k, db = da + 1;
        quad("steel", Q(da, c, rail(da) + WIRE + 0.04), Q(db, c, rail(db) + WIRE + 0.04), Q(db, c, rail(db) + WIRE + 0.12), Q(da, c, rail(da) + WIRE + 0.12));
      }
      // the anchor: a bracket on the collar and an insulated stay down to the wire, 3 m out
      const yrP = rail(PORTAL), top = yrP + CY + R + 0.4;
      box("steel", 0.25, 0.25, 0.7, M(PORTAL, c, top).multiply(new THREE.Matrix4().makeTranslation(0, 0, 0.6)));
      const a = Q(PORTAL - 0.9, c, top), b = Q(PORTAL - 3, c, rail(PORTAL - 3) + WIRE + 0.12), mid = a.clone().add(b).multiplyScalar(0.5);
      const len = a.distanceTo(b), m = new THREE.Matrix4().lookAt(a, b, V(0, 1, 0)).setPosition(mid);
      box("steel", 0.03, 0.03, len, m);
      box("insulator", 0.12, 0.12, 0.5, m);
    }
  }

  /* ---- the overhead line along the ramp. cab-ride.js draws the wire (5.7 m over the rail in the open, falling to 5.3 at
          the portal) and a frame every 30 m from RAMP_START + 30, a beam on posts standing on the walls. Between them,
          as in the Central Subway's U (a cantilever off the wall's face where the wall stands above the wire) and on its
          street end (a mast beside the wall with a cantilever over the track where it doesn't): one each side, every
          30 m, mid-way between the frames; and base plates where the frames' posts stand on the copings ---- */
  {
    const wireUp = (d) => 5.7 - 0.4 * smooth((d - RAMP_START) / (PORTAL - RAMP_START));
    const bar = (key, a, b, t) => { const m = new THREE.Matrix4().lookAt(a, b, V(0, 1, 0)).setPosition(a.clone().add(b).multiplyScalar(0.5)); box(key, t, t, a.distanceTo(b), m); };
    for (let d = RAMP_START + 30; d < PORTAL - 6; d += 30) for (const s of [-1, 1]) box("steel", 0.5, 0.05, 0.5, M(d, s * (TRENCH + 0.25), paraAt(d) + 0.145));
    for (let d = RAMP_START + 15; d < PORTAL - 6; d += 30) for (const s of [-1, 1]) {
      const yw = rail(d) + wireUp(d), wall = s * (W(d) - 0.04), tip = s * (OFF - 0.25);
      if (yw + 1.1 < paraAt(d) - 0.2) {                                        // off the wall's face
        box("steel", 0.04, 1.3, 0.35, M(d, wall, yw + 0.55));                  // the wall plate
        bar("steel", Q(d, wall, yw + 1.0), Q(d, tip, yw + 1.0), 0.07);        // the upper tube
        bar("steel", Q(d, wall, yw + 0.1), Q(d, tip, yw + 0.95), 0.06);       // the main (diagonal) tube
        box("insulator", 0.12, 0.35, 0.12, M(d, wall - s * 0.25, yw + 1.0));
      } else {                                                                 // a mast just outside the wall
        const mo = s * (W(d) + THICK + 0.35), top = yw + 1.5;
        box("steel", 0.26, top + 0.05, 0.22, M(d, mo, top / 2));
        box("concrete", 0.7, 0.3, 0.7, M(d, mo, 0.12));                        // its foundation's top
        bar("steel", Q(d, mo, yw + 1.25), Q(d, tip, yw + 1.0), 0.07);
        bar("steel", Q(d, mo, yw + 0.35), Q(d, tip, yw + 0.95), 0.06);
        bar("steel", Q(d, mo, top), Q(d, s * (OFF + 1.2), yw + 1.07), 0.03);   // the tie rod
        box("insulator", 0.12, 0.35, 0.12, M(d, mo - s * 0.3, yw + 1.24));
      }
      box("steel", 0.05, 0.9, 0.05, M(d, s * OFF, yw + 0.5));                 // the dropper to the registration arm
      box("steel", 0.55, 0.04, 0.04, M(d, s * (OFF - 0.25), yw + 0.06));       // the registration arm
    }
  }

  /* ---- around it: lawn either side, a maintenance drive on the east, and lawn over the bore beyond the face ---- */
  if (surroundings) {
    const Y = 0.03;
    for (const s of [-1, 1]) {
      const near = (d) => s * (W(d) + THICK), far = (d) => s * (s > 0 ? 10 : 15);
      strip("lawn", (d) => Q(d, near(d), Y), (d) => Q(d, far(d) + (s > 0 ? Math.max(0, W(d) - TRENCH) : 0), Y), W0, PORTAL, 4);
    }
    strip("asphalt", (d) => Q(d, 10 + W(d) - TRENCH, Y), (d) => Q(d, 14 + W(d) - TRENCH, Y), W0 - 4, PORTAL + 2, 4);
    strip("lawn", (d) => Q(d, -15, Y), (d) => Q(d, 15, Y), PORTAL + 1, PORTAL + 28, 3);
  }

  // ---- the batches into meshes ----
  for (const [key, t] of Object.entries(batch)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(t.pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(t.uv, 2));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, MAT[key]); m.name = key; g.add(m);
  }
  return g;
}
