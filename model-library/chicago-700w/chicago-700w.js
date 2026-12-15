// 700 W Chicago Ave: the Chicago Tribune's Freedom Center North (OpenStreetMap way 210307936, "Chicago Tribune Freedom Center
// North", 700-756 W Chicago Ave, building=industrial, City building id 836101), the 2002 north wing of the Tribune's
// Freedom Center printing plant (the plant itself is across Chicago Ave at 777 W). Its plaque reads "Freedom Center North,
// dedicated September 2002". A brick box on the north side of Chicago Ave between the North Branch and Halsted St, with a
// tall block along Chicago Ave carrying the "Chicago Tribune" sign; in April 2022 a banner on its east wall offered
// "120K SF" for lease. Its use since (newsprint storage and distribution for the plant) is assumed, not confirmed.
// For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers), seen from the hero aerial over Chicago/Halsted. It
// replaces OpenStreetMap's box there (city-wide.js building i = 21651, 6 m tall).
//
// What it draws (local metres from CHICAGO_700W_CENTRE, x east, z south, y up from the lot's grade):
//   - The low main block on OpenStreetMap's footprint (about 133 x 90 m), roof 8.7 m, parapet with a pale precast coping to
//     9.1 m. Brick walls, a precast base, a row of small square windows with precast lintels (east, south, west), and on the
//     north the truck court: dock doors at 1.2 m, a dock canopy along the west half; no trucks (the building is disused).
//   - The tall block along Chicago Ave, x -35 to 57 and from z 23.5 to the street wall: roof 21.8 m. Its east face has the
//     glazed bay (a mullion grid, south part) and "Chicago Tribune" in white blackletter; small windows on its north face.
//   - The middle-height block west of it, x -54 to -35, roof 15.5 m.
//   - Rooftop air handlers in pairs with their duct elbows, and two round vents, on the main roof's dark membrane.
//
// Where the numbers come from (model-library/chicago-700w/chicago-700w.md):
//   - Footprint: OpenStreetMap way 210307936 (November 2026), checked against the LiDAR's roof edges: the tall block's
//     edges at z = 23.5 (x = 20) and 24 (x = -45), its east end at x = 57, the middle block's west end at x = -55, the
//     main roof's north edge at z = -43 (x = -40) and -33.5 (x = 0). Measured.
//   - Heights: Cook County's 2022 LiDAR (ISGS IL_Cook_DSM_2022 minus IL_Cook_DTM_2022, US survey feet x 0.3048006096),
//     sampled on a 2.5 m grid over the site and along 1 m profiles; grade = the truck court north of the building, 179.3 m
//     NAVD88. Main roof DSM 188.3 m (median, flat to +-0.1 m) -> 9.0 m to the parapet; tall block 201.1 m -> 21.8 m;
//     middle block 194.85 m -> 15.5 m; the dock canopy 185.0 m -> 5.7 m, 2.7 m deep. Measured. (The DTM inside the
//     footprint is interpolated, and along the south side it climbs onto the Chicago Ave viaduct: not used.)
//   - Trucks: the LiDAR's 3.5-4.5 m returns 0-9 m north of the north wall in clusters (x = -14..-2, 8..22, 30..34, 40..44,
//     56..64): box trucks at the docks in spring 2022, left out: the building is disused (Steven, 2026-11-28).
//   - Walls and roof: Sea Cow's photographs of April 1, 2022 (Wikimedia Commons, CC BY-SA 4.0): red-brown brick, pale
//     coping, small square windows with precast lintels at about two-thirds height, the dark roof membrane with its air
//     handlers, the tall block's glazed bay and its sign; the plaque gives the name and the date.
//   Assumed: the window spacing (about 11 m) and their sill (5.2 m); the precast base (0.8 m); the dock doors' spacing
//   (4 m), size and the canopy's extent; the entrance under the glazed bay; the air handlers' count and positions; the
//   sign's font and size; the north-face windows; that the west and south walls match the east wall.
//
// Counts: 878 triangles, 11 materials (11 merged meshes, 1 instanced: the air handlers).

export const CHICAGO_700W_CENTRE = [-87.6466, 41.8969];
const FILM_ORIGIN = [-87.620063, 41.863968];

// OpenStreetMap way 210307936, in metres from the centre (x east, z south)
const FOOT = [[-68.0, -49.1], [-59.1, -50.2], [-58.8, -42.7], [-20.8, -43.5], [-20.6, -41.0], [-20.1, -32.3], [63.4, -34.1],
  [65.1, 37.1], [57.0, 37.2], [57.1, 38.7], [-16.7, 40.5], [-33.9, 40.8], [-35.1, 40.8], [-35.0, 39.2], [-44.6, 39.3],
  [-54.2, 39.5], [-54.4, 33.4], [-57.3, 33.5]];
const TALL = [[-35.0, 23.5], [57.0, 23.5], [57.0, 38.7], [-16.7, 40.5], [-35.0, 40.8]];
const MID = [[-54.3, 24.0], [-35.0, 24.0], [-35.0, 39.2], [-44.6, 39.3], [-54.2, 39.5]];
const H = { main: 9.1, roof: 8.7, tall: 21.8, mid: 15.5, coping: 0.55, base: 0.8, canopy: 5.7, canopyD: 2.7, dock: 1.2 };

function local(origin) {
  const KX = 111320 * Math.cos(origin[1] * Math.PI / 180), KY = 111070;
  return (lon, lat) => [(lon - origin[0]) * KX, (origin[1] - lat) * KY];
}
const ring = (pts, cx, cz, grow = 0.5) => {
  // grow the ring outward from its centroid by `grow` metres (enough to take in the city box's centre)
  const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, mz = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const r = pts.flatMap(([x, z]) => { const d = Math.hypot(x - mx, z - mz) || 1; return [cx + x + (x - mx) / d * grow, cz + z + (z - mz) / d * grow]; });
  return [...r, r[0], r[1]];
};
// The ground the model stands on, as closed rings of film metres, for clearing OpenStreetMap's buildings and trees: the
// footprint and the truck court with its trucks.
export function chicago700wSite(origin = FILM_ORIGIN) {
  const [cx, cz] = local(origin)(...CHICAGO_700W_CENTRE);
  return [ring(FOOT, cx, cz), ring([[-20, -44], [64, -44], [64, -33], [-20, -32]], cx, cz)];
}

export function buildChicago700w({ THREE, origin = FILM_ORIGIN }) {
  const [cx, cz] = local(origin)(...CHICAGO_700W_CENTRE), g = new THREE.Group();
  g.name = "chicago-700w";
  g.position.set(cx, 0, cz);

  // ---- canvas textures (at most 512 px), all repeating in metres ----
  const canvas = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  let seed = 700;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // brick: one tile = 2.4 m wide x 1.2 m tall (12 courses of 0.1 m... drawn as 0.2 m courses so they read at a distance)
  const brickTex = canvas(512, 256, (x, w, h) => {
    x.fillStyle = "#8a7466"; x.fillRect(0, 0, w, h);
    const rows = 12, bw = w / 8, bh = h / rows;
    for (let r = 0; r < rows; r++) for (let i = -1; i < 9; i++) {
      const v = 0.92 + rnd() * 0.16, off = (r % 2) * bw / 2;
      x.fillStyle = `rgb(${Math.round(128 * v)},${Math.round(72 * v)},${Math.round(56 * v)})`;
      x.fillRect(i * bw + off + 1.5, r * bh + 1.5, bw - 3, bh - 3);
    }
  });
  const roofTex = canvas(256, 256, (x, w, h) => {
    x.fillStyle = "#3b3d40"; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 400; i++) { const v = 50 + rnd() * 20; x.fillStyle = `rgba(${v},${v + 2},${v + 5},0.5)`; x.fillRect(rnd() * w, rnd() * h, 6, 6); }
    x.strokeStyle = "rgba(90,92,96,0.8)"; x.lineWidth = 2;
    for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(0, i * h / 4 + 1); x.lineTo(w, i * h / 4 + 1); x.stroke(); }
  });
  const glassTex = canvas(256, 256, (x, w, h) => {
    const gr = x.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#41505c"); gr.addColorStop(1, "#263139");
    x.fillStyle = gr; x.fillRect(0, 0, w, h);
    x.fillStyle = "#1c1f22"; for (let i = 0; i <= 2; i++) { x.fillRect(i * w / 2 - 4, 0, 8, h); x.fillRect(0, i * h / 2 - 4, w, 8); }
  });
  const signTex = canvas(1024, 160, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.fillStyle = "#f4f2ec"; x.textAlign = "center"; x.textBaseline = "middle";
    x.font = 'bold 118px "Old English Text MT", "UnifrakturMaguntia", "Times New Roman", serif';
    x.fillText("Chicago Tribune", w / 2, h / 2 + 6);
  });
  signTex.wrapS = signTex.wrapT = THREE.ClampToEdgeWrapping;

  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, ...o });
  const M = {
    brick: std({ map: brickTex, color: 0xffffff }),
    coping: std({ color: 0xcfc6b4 }),
    base: std({ color: 0xa79f90 }),
    roof: std({ map: roofTex, color: 0xffffff, roughness: 0.95 }),
    window: std({ color: 0x23282d, roughness: 0.3, metalness: 0.4 }),
    glass: std({ map: glassTex, color: 0xffffff, roughness: 0.25, metalness: 0.5 }),
    door: std({ color: 0x5d6166, roughness: 0.6, metalness: 0.3 }),
    canopy: std({ color: 0x8e9196, roughness: 0.6, metalness: 0.3 }),
    sign: std({ map: signTex, transparent: true, alphaTest: 0.3, roughness: 0.6 }),
    unit: std({ color: 0xb9bcbf, roughness: 0.55, metalness: 0.4 }),
    seal: std({ color: 0x1d1d1f }),
  };

  // ---- merged geometry, a bin per material ----
  const B = {};
  const bin = (k) => B[k] || (B[k] = { p: [], n: [], t: [] });
  const quad = (k, a, b, c, d, n, uv) => {
    const q = bin(k); uv = uv || [[0, 0], [1, 0], [1, 1], [0, 1]];
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const gn = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const order = gn[0] * n[0] + gn[1] * n[1] + gn[2] * n[2] < 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3];   // face `n`
    for (const i of order) { const p = [a, b, c, d][i]; q.p.push(...p); q.n.push(...n); q.t.push(...uv[i]); }
  };
  const area = (pts) => -pts.reduce((s, [x0, z0], i) => { const [x1, z1] = pts[(i + 1) % pts.length]; return s + x0 * z1 - x1 * z0; }, 0);
  // walls of a polygon from y0 to y1, pushed `out` metres outward; UVs in metres / tile (brick: 2.4 x 1.2 m)
  const walls = (k, pts, y0, y1, out = 0, tu = 2.4, tv = 1.2) => {
    const s = Math.sign(area(pts));   // the outward normal of edge (dx, dz) is (-dz, dx) * s
    for (let i = 0; i < pts.length; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[(i + 1) % pts.length], L = Math.hypot(x1 - x0, z1 - z0);
      if (L < 0.05) continue;
      const nx = -(z1 - z0) / L * s, nz = (x1 - x0) / L * s;
      const A = [x0 + nx * out, y0, z0 + nz * out], Bp = [x1 + nx * out, y0, z1 + nz * out];
      const C = [x1 + nx * out, y1, z1 + nz * out], D = [x0 + nx * out, y1, z0 + nz * out];
      quad(k, A, Bp, C, D, [nx, 0, nz], [[0, y0 / tv], [L / tu, y0 / tv], [L / tu, y1 / tv], [0, y1 / tv]]);
    }
  };
  // a flat cap at height y, facing up (or down), UVs in metres / tile
  const cap = (k, pts, y, up = true, tile = 12) => {
    const tris = THREE.ShapeUtils.triangulateShape(pts.map(([x, z]) => new THREE.Vector2(x, z)), []), q = bin(k);
    for (const [i, j, l] of tris) {
      let tri = [pts[i], pts[j], pts[l]];
      const cr = (tri[1][0] - tri[0][0]) * (tri[2][1] - tri[0][1]) - (tri[1][1] - tri[0][1]) * (tri[2][0] - tri[0][0]);
      if ((cr > 0) === up) tri = [tri[0], tri[2], tri[1]];   // y up = (z south x x east): counter-clockwise in x,z faces down
      for (const [x, z] of tri) { q.p.push(x, y, z); q.n.push(0, up ? 1 : -1, 0); q.t.push(x / tile, z / tile); }
    }
  };
  // an axis-aligned box
  const box = (k, x0, y0, z0, x1, y1, z1) => {
    const P = (a, b, c) => [[x0, x1][a], [y0, y1][b], [z0, z1][c]];
    quad(k, P(0, 0, 1), P(1, 0, 1), P(1, 1, 1), P(0, 1, 1), [0, 0, 1]);
    quad(k, P(1, 0, 0), P(0, 0, 0), P(0, 1, 0), P(1, 1, 0), [0, 0, -1]);
    quad(k, P(1, 0, 1), P(1, 0, 0), P(1, 1, 0), P(1, 1, 1), [1, 0, 0]);
    quad(k, P(0, 0, 0), P(0, 0, 1), P(0, 1, 1), P(0, 1, 0), [-1, 0, 0]);
    quad(k, P(0, 1, 1), P(1, 1, 1), P(1, 1, 0), P(0, 1, 0), [0, 1, 0]);
  };
  // a flat rectangle on a wall: along the edge from p0 to p1 (x, z), from distance a to b, from y0 to y1, `out` off the wall
  const onWall = (k, p0, p1, a, b, y0, y1, out, s, uv) => {
    const L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), ux = (p1[0] - p0[0]) / L, uz = (p1[1] - p0[1]) / L;
    const nx = -uz * s, nz = ux * s, at = (d, y) => [p0[0] + ux * d + nx * out, y, p0[1] + uz * d + nz * out];
    quad(k, at(a, y0), at(b, y0), at(b, y1), at(a, y1), [nx, 0, nz], uv);
  };

  // ---- the three blocks: brick walls, precast base and coping, roofs ----
  const norm = (v) => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
  const inset = (pts, d) => {          // the polygon moved d metres inward (mitred corners)
    const s = Math.sign(area(pts));
    return pts.map((p, i) => {
      const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
      const n1 = norm([-(p[1] - a[1]) * s, (p[0] - a[0]) * s]), n2 = norm([-(b[1] - p[1]) * s, (b[0] - p[0]) * s]);
      const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), k = d / Math.max(0.3, m[0] * n1[0] + m[1] * n1[1]);
      return [p[0] - m[0] * k, p[1] - m[1] * k];
    });
  };
  walls("base", FOOT, 0, H.base, 0.05, 99, 99);
  const blocks = [[FOOT, H.main, 0], [MID, H.mid, 0.14], [TALL, H.tall, 0.14]];   // (the taller blocks a hair proud of the low one's wall)
  for (const [pts, top, o] of blocks) {
    walls("brick", pts, o ? 0 : H.base, top - H.coping, o);
    walls("coping", pts, top - H.coping, top, 0.08 + o, 99, 99);
    const inner = inset(pts, 0.35);
    // the rim's top as a band: outer ring minus inner ring, as quads per edge
    for (let i = 0; i < pts.length; i++) {
      const j = (i + 1) % pts.length, a = pts[i], b = pts[j], c = inner[j], d = inner[i];
      quad("coping", [a[0], top, a[1]], [b[0], top, b[1]], [c[0], top, c[1]], [d[0], top, d[1]], [0, 1, 0]);
    }
    walls("coping", inner, top - 0.4, top, 0, 99, 99);   // the rim's inner face (its normal points outward: lit like the rest)
    cap("roof", inner, top - 0.4, true);
  }

  // ---- windows: small squares with precast lintels, about every 11 m, on the east, south and west walls of the low block
  const sF = Math.sign(area(FOOT));
  const WALL_EDGES = [[6, 7], [7, 8], [9, 10], [11, 12], [13, 14], [14, 15], [16, 17], [17, 0]];   // FOOT edges with windows
  for (const [i, j] of WALL_EDGES) {
    const p0 = FOOT[i], p1 = FOOT[j], L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    if (L < 8) continue;
    // keep the south wall's windows out from under the tall blocks (they rise from the same wall)
    const n = Math.floor((L - 4) / 11);
    for (let w = 0; w < n; w++) {
      const d = (L - (n - 1) * 11) / 2 + w * 11;
      const x = p0[0] + (p1[0] - p0[0]) * d / L, z = p0[1] + (p1[1] - p0[1]) * d / L;
      if (z > 22 && x > -55 && x < 58) continue;            // the tall and middle blocks' walls: no low-block windows there
      onWall("window", p0, p1, d - 0.9, d + 0.9, 5.2, 7.0, 0.04, sF);
      onWall("coping", p0, p1, d - 1.1, d + 1.1, 7.0, 7.25, 0.07, sF);
    }
  }
  // the tall block: the glazed bay on its east face (the south part) and windows along the street below the coping
  const sT = Math.sign(area(TALL));
  onWall("glass", TALL[1], TALL[2], 8.7, 14.9, 0.3, 15.5, 0.2, sT, [[0, 0], [2, 0], [2, 5], [0, 5]]);
  onWall("coping", TALL[1], TALL[2], 8.3, 15.2, 15.5, 16.0, 0.24, sT);
  onWall("door", TALL[1], TALL[2], 10.5, 13.1, 0.0, 2.6, 0.26, sT);                  // the entrance (assumed)
  onWall("sign", TALL[1], TALL[2], 0.6, 8.4, 17.0, 18.6, 0.24, sT, [[1, 0], [0, 0], [0, 1], [1, 1]]);                  // "Chicago Tribune" (north part)
  // small windows high on the tall block's north face, above the low roof
  for (let w = 0; w < 6; w++) onWall("window", TALL[0], TALL[1], 8 + w * 15, 9.6 + w * 15, 15.0, 16.6, 0.2, sT);
  for (let w = 0; w < 7; w++) onWall("window", TALL[3], TALL[4], 1 + w * 2.6, 2.6 + w * 2.6, 13.0, 14.4, 0.2, sT); // street end
  for (let w = 0; w < 8; w++) onWall("window", TALL[2], TALL[3], 4 + w * 9, 5.6 + w * 9, 15.0, 16.6, 0.2, sT);     // along Chicago Ave

  // ---- the truck court on the north: dock doors with black seals, the canopy over the west docks ----
  const dockRow = (p0, p1, start, step, n) => {
    for (let i = 0; i < n; i++) {
      const d = start + i * step;
      onWall("seal", p0, p1, d - 1.8, d + 1.8, H.dock - 0.2, H.dock + 3.4, 0.05, sF);
      onWall("door", p0, p1, d - 1.5, d + 1.5, H.dock, H.dock + 3.0, 0.1, sF);
    }
  };
  const NE0 = FOOT[5], NE1 = FOOT[6], NW0 = FOOT[2], NW1 = FOOT[3];
  dockRow(NE0, NE1, 4, 4.2, 19);
  dockRow(NW0, NW1, 3, 4.6, 8);
  {
    const L = Math.hypot(NW1[0] - NW0[0], NW1[1] - NW0[1]), ux = (NW1[0] - NW0[0]) / L, uz = (NW1[1] - NW0[1]) / L, nx = -uz * sF, nz = ux * sF;
    const P = (d, o, y) => [NW0[0] + ux * d + nx * o, y, NW0[1] + uz * d + nz * o];
    const y = H.canopy, D = H.canopyD;
    quad("canopy", P(0, 0, y), P(L, 0, y), P(L, D, y), P(0, D, y), [0, 1, 0]);
    quad("canopy", P(0, D, y - 0.45), P(L, D, y - 0.45), P(L, D, y), P(0, D, y), [nx, 0, nz]);
    quad("canopy", P(L, 0, y - 0.25), P(0, 0, y - 0.25), P(0, D, y - 0.45), P(L, D, y - 0.45), [0, -1, 0]);
  }
  // round vents on the main roof (two boxes, as in the photograph's foreground)
  box("unit", 40, H.roof, -28, 41.4, H.roof + 1.0, -26.6); box("unit", 43, H.roof, -28, 44.4, H.roof + 1.0, -26.6);

  for (const [k, q] of Object.entries(B)) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(q.p, 3));
    geo.setAttribute("normal", new THREE.Float32BufferAttribute(q.n, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(q.t, 2));
    const m = new THREE.Mesh(geo, M[k]); m.name = `chicago-700w-${k}`; m.castShadow = m.receiveShadow = true; g.add(m);
  }

  // ---- instanced: air handlers (pairs with a duct elbow), box trucks (body, cab) ----
  const mat4 = new THREE.Matrix4(), q0 = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
  const inst = (geo, mat, list, name) => {
    const im = new THREE.InstancedMesh(geo, mat, list.length); im.name = name;
    list.forEach(([x, y, z, sx, sy, sz], i) => im.setMatrixAt(i, mat4.compose(new THREE.Vector3(x, y, z), q0, new THREE.Vector3(sx, sy, sz))));
    im.castShadow = im.receiveShadow = true; g.add(im); return im;
  };
  const unitBox = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const units = [];
  for (const x of [-30, -6, 18, 42]) for (const z of [-24, -12, 0, 12]) {
    if (x === 42 && z === -24) continue;
    units.push([x, H.roof - 0.4, z, 12, 1.7, 2.4]);           // the long air handler
    units.push([x + 6.5, H.roof - 0.4, z - 2.2, 1.6, 2.3, 2.0]); // its duct elbow at the east end
  }
  inst(unitBox, M.unit, units, "chicago-700w-air-handlers");
  // (no trucks: the building is disused, Steven 2026-11-28; the LiDAR's trucks were there in spring 2022)
  return g;
}
