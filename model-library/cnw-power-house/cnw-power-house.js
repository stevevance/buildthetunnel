// Chicago and North Western Railway Power House, 211 N Clinton St at Lake St and Milwaukee Ave, Chicago. Built 1909-11 by
// Frost & Granger (engineers E.C. and R.M. Shankland) to make steam heat and electricity for the North Western terminal,
// whose head house was demolished in the 1980s. A Chicago Landmark (2006) and on the National Register (2004). Structured
// Development restored it in the mid-2000s: two floors added inside, now offices and retail. Drawn as it stands in 2025, for
// Chicago Cityscape's Development Map.
//
// It replaces OpenStreetMap way 210270117 (the building) and way 685620396 (the smokestack's building:part).
// 26,751 triangles, 23 materials (tools/model-views.mjs --check).
//
// Where the numbers come from (sources: cnw-power-house.md):
//   - Measured, Cook County's 2025 orthophoto (0.05 m a pixel as served, +-0.3 m): the outline, which sits about 1.5 m east and
//     2 m south of OpenStreetMap's; the smokestack's place and cap; the skylights, roof units, ducts, pipes and penthouse; the
//     eight floodlight brackets; the planting beds along Clinton.
//   - City's landmark report (2005): parapet 54 ft over Clinton (16.46 m); smokestack 225 ft (68.6 m; its text also says 227);
//     arched openings 27 x 14 ft (8.23 x 4.27 m), nine on Clinton and one on Lake; every sixth brick course set back.
//   - Scaled from the 1909 west elevation in that report (+-0.4 m): the arches' spacing (7.2 m) and places, the smokestack's taper.
//   - The verge by the tracks (5.35 m) follows the ogilvie-embankment model's edge, from the 2022 LiDAR.
//   - Solved from the 2010 photo's perspective (+-0.3 m): the sills (2.1 m) and the arches' crowns (10.4 m), the cornice.
//   - Photos (2004-2024): the joints that step up round the arches, keystones, medallions, frieze panels, the walled-up arch on
//     Milwaukee, barred half windows and the smooth lower wall with three windows on the track side, window bars, iron hoops.
// Assumed: the roof 1.5 m under the parapet; the height of roof units; doors in the center arch (there was one in 1909); four
//   half windows on the track side (three show in an old photo); medallions at the south end of Clinton; trees' sizes; grime.
// Left out: tenants' signs and banners, the railroad's monogram on the medallions, the tracks and the 'L' (their own models).
//
// Coordinates are local meters, x east, z south, y up, from origin ([lon, lat]). Street level is y = 0.

export const CNW_POWER_HOUSE_CENTRE = [-87.641103, 41.886196];
const KY = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const C0 = CNW_POWER_HOUSE_CENTRE;
// everything the model draws, planting beds included: [west, south, east, north]
export const CNW_POWER_HOUSE_BBOX = [C0[0] - 12 / kx(C0[1]), C0[1] - 42.1 / KY, C0[0] + 12 / kx(C0[1]), C0[1] + 41.3 / KY].map((v) => +v.toFixed(6));

// OpenStreetMap's outline of the building, for clearing the basemap's own box
const OSM_RING = [[-87.6411771, 41.8858342], [-87.6412002, 41.8865267], [-87.6411703, 41.8865472], [-87.6411394, 41.8865419], [-87.6410131, 41.8864516],
  [-87.640992, 41.8864365], [-87.6409818, 41.8861209], [-87.6410341, 41.88612], [-87.6410254, 41.8858372], [-87.641065, 41.8858368], [-87.6411771, 41.8858342]];
export function cnwPowerHouseBuildingFootprints(origin = C0) {
  return [OSM_RING.flatMap(([lon, lat]) => [(lon - origin[0]) * kx(origin[1]), (origin[1] - lat) * KY])];
}
export const cnwPowerHouseSite = cnwPowerHouseBuildingFootprints;

// ---- plan: the cornice's outer edge, clockwise from the west end of the cut corner by the smokestack ----
const EDGE = [[-6.5, -34.6], [-4.2, -36.8], [-1.0, -36.55], [10.85, -25.75], [11.78, 9.85], [7.92, 10.0], [8.48, 41.85], [-5.22, 41.9]];
const OUT = 0.6;                                               // how far the cornice stands out from the wall
// ---- heights, meters above Clinton St ----
const SILL = 2.1, SPRING = 8.23, R = 2.135, CROWN = SPRING + R, CORNICE = 13.2, LEDGE = 13.95, TOP = 16.46, ROOF = 14.95, STACK = 68.6;
const BAY = 7.2, COURSE = 0.42;                                // an arch and half a pier each side; a course of six bricks
const FLUE = { x: -2.9, z: -33.5, r0: 2.8, r1: 2.33 };

export function buildCnwPowerHouse({ THREE, origin = C0 }) {
  const g = new THREE.Group(); g.name = "cnw-power-house";
  g.position.set((C0[0] - origin[0]) * kx(origin[1]), 0, (origin[1] - C0[1]) * KY);
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const canvas = (w, h, draw) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d"), w, h); return cv; };
  // a texture laid out in meters: w x h meters a repeat, its left edge at x0
  const tex = (cv, w, h, x0 = 0, y0 = 0) => {
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1 / w, 1 / h); t.offset.set(-x0 / w, -y0 / h); return t;
  };
  const tint = (c, f) => "rgb(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * f)))).join(",") + ")";
  const BRICK = [207, 187, 150];
  // cream brick, each a touch lighter or darker, then soft rain streaks
  const bricks = (c, w, h, M, streaks) => {
    c.fillStyle = tint(BRICK, 0.9); c.fillRect(0, 0, w, h);
    const bh = 0.07 * M, bw = 0.3 * M;
    for (let r = 0; r * bh < h; r++) for (let x = -(r % 2) * bw / 2; x < w; x += bw) { c.fillStyle = tint(BRICK, 0.93 + rnd() * 0.12); c.fillRect(x, r * bh, bw - 1, bh - 0.9); }
    for (let i = 0; i < streaks; i++) {
      const x = rnd() * w, y = rnd() * h * 0.7, l = (1 + rnd() * 3) * M, gr = c.createLinearGradient(0, y, 0, y + l);
      gr.addColorStop(0, "rgba(82,70,50,0.13)"); gr.addColorStop(1, "rgba(82,70,50,0)"); c.fillStyle = gr; c.fillRect(x, y, 3 + rnd() * 14, l);
    }
  };
  // a set-back course: a dark line with a lit lower lip
  const groove = (c, pts, M) => {
    for (const [dy, col, lw] of [[0.035 * M, "rgba(240,226,196,0.75)", 0.03 * M], [0, "rgba(70,56,38,0.88)", 0.075 * M]]) {
      c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y + dy) : c.moveTo(x, y + dy))); c.stroke();
    }
  };
  const wallH = CORNICE, PX = 1024 / wallH;
  // the frieze: a line over the arches and a sunken panel
  const frieze = (c, w, Y, x0, x1) => {
    groove(c, [[0, Y(11.72)], [w, Y(11.72)]], PX);
    if (x1 > x0) { c.strokeStyle = "rgba(78,62,42,0.8)"; c.lineWidth = 4; c.strokeRect(x0, Y(12.75), x1 - x0, 0.5 * PX); c.fillStyle = "rgba(90,74,50,0.12)"; c.fillRect(x0, Y(12.75), x1 - x0, 0.5 * PX); }
    const gr = c.createLinearGradient(0, 0, 0, 0.8 * PX); gr.addColorStop(0, "rgba(60,48,32,0.35)"); gr.addColorStop(1, "rgba(60,48,32,0)"); c.fillStyle = gr; c.fillRect(0, 0, w, 0.8 * PX);
  };
  // one bay: level joints that turn in toward the arch's center, stepping up to the keystone
  const bayTex = tex(canvas(Math.round(BAY * PX), 1024, (c, w, h) => {
    const Y = (y) => h - y * PX, X = (x) => w / 2 + x * PX;
    bricks(c, w, h, PX, 40);
    for (let y = SILL + COURSE * 0.6; y < SPRING + 0.05; y += COURSE) groove(c, [[0, Y(y)], [w, Y(y)]], PX);
    for (let k = 1; k <= 8; k++) for (const s of [-1, 1]) {
      const a = k * 9.4 * Math.PI / 180, y = COURSE * k, r = y / Math.sin(a);
      groove(c, [[X(s * R * Math.cos(a)), Y(SPRING + R * Math.sin(a))], [X(s * r * Math.cos(a)), Y(SPRING + y)], [X(s * BAY / 2), Y(SPRING + y)]], PX);
    }
    frieze(c, w, Y, X(-2.4), X(2.4));
  }), BAY, wallH, -BAY / 2);
  // the wall away from the arches: level joints only
  const plainTex = tex(canvas(512, 1024, (c, w, h) => {
    const Y = (y) => h - y * PX;
    bricks(c, w, h, PX, 34);
    for (let y = SILL + COURSE * 0.6; y < 11.7; y += COURSE) groove(c, [[0, Y(y)], [w, Y(y)]], PX);
    frieze(c, w, Y, 0.14 * w, 0.86 * w);
  }), 512 / PX, wallH);
  const fineTex = tex(canvas(512, 512, (c, w, h) => bricks(c, w, h, w / 5, 16)), 5, 5);
  // steel windows: eight lights across, a deep bar where the added floor meets the glass
  const windowTex = (y0) => tex(canvas(512, 1024, (c, w, h) => {
    const H = CROWN - y0, M = h / H, Y = (y) => h - (y - y0) * M, MX = w / (2 * R);
    c.fillStyle = "#35424a"; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 12; j++) { const v = 0.8 + rnd() * 0.45; c.fillStyle = tint([54, 68, 77], v); c.fillRect(i * w / 8, j * h / 12, w / 8, h / 12); }
    c.fillStyle = "#1c2122";
    for (let i = 0; i <= 8; i++) { const b = i === 2 || i === 6 ? 0.15 : 0.06; c.fillRect(i * w / 8 - b * MX / 2, 0, b * MX, h); }
    for (let y = CROWN - 0.72; y > Math.max(y0, 0); y -= 0.72) c.fillRect(0, Y(y), w, 0.06 * M);
    c.fillRect(0, Y(7.95), w, 0.62 * M);
    if (y0 < 1) {                                              // a shopfront at the street: a transom, side lights and a pair of doors
      c.fillRect(0, Y(3.55), w, 0.5 * M); c.fillStyle = "#4d5a5e"; c.fillRect(0, Y(3.05), w, 3.05 * M); c.fillStyle = "#1c2122";
      for (const x of [0, 0.62, 1.24, 1.92, 2.5, 3.08, 3.65, 4.2]) c.fillRect(x * MX - 5, Y(3.05), 11, 3.05 * M);
      c.fillRect(0, Y(0.32), w, 0.32 * M); c.fillRect(1.24 * MX, Y(2.45), 1.84 * MX, 0.1 * M);
    }
  }), 2 * R, CROWN - y0, -R, y0);
  const barsTex = tex(canvas(256, 256, (c, w, h) => { c.fillStyle = "#39454a"; c.fillRect(0, 0, w, h); c.fillStyle = "#1d2224"; for (let i = 0; i < 6; i++) c.fillRect(i * w / 6, 0, 9, h); c.fillRect(0, 0, w, 10); c.fillRect(0, h / 2, w, 8); }), 2.1, 1.7, 0, 0);
  // the roof: pale membrane in sheets, seams, ponding stains
  const roofTex = tex(canvas(1024, 1024, (c, w, h) => {
    const M = w / 24; c.fillStyle = "#d3d4d2"; c.fillRect(0, 0, w, h);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 3; x++) { c.fillStyle = tint([213, 214, 211], 0.95 + rnd() * 0.07); c.fillRect(x * 8 * M, y * 3 * M, 8 * M, 3 * M); c.fillStyle = "rgba(120,120,116,0.5)"; c.fillRect(x * 8 * M, y * 3 * M, 8 * M, 2); c.fillRect(x * 8 * M, y * 3 * M, 2, 3 * M); }
    for (let i = 0; i < 60; i++) { const x = rnd() * w, y = rnd() * h, r = (0.4 + rnd() * 2) * M, gr = c.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(120,114,102,0.2)"); gr.addColorStop(1, "rgba(120,114,102,0)"); c.fillStyle = gr; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
  }), 24, 24);
  // the smokestack: small brick, sooty toward the top and in runs down one side
  const stackTex = new THREE.CanvasTexture(canvas(512, 1024, (c, w, h) => {
    bricks(c, w, h, w / 16, 0);
    for (let i = 0; i < 150; i++) { const x = rnd() * w, y = rnd() * h * 0.8, l = (0.05 + rnd() * 0.25) * h, gr = c.createLinearGradient(0, y, 0, y + l); gr.addColorStop(0, "rgba(74,58,42,0.2)"); gr.addColorStop(1, "rgba(74,58,42,0)"); c.fillStyle = gr; c.fillRect(x, y, 4 + rnd() * 16, l); }
    const gr = c.createLinearGradient(0, 0, 0, h * 0.45); gr.addColorStop(0, "rgba(62,46,34,0.4)"); gr.addColorStop(1, "rgba(62,46,34,0)"); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  }));
  stackTex.colorSpace = THREE.SRGBColorSpace; stackTex.anisotropy = 8;

  // ======== materials, and one bucket of geometry for each ========
  const M = {}, bucket = {};
  const mat = (name, o) => { M[name] = new THREE.MeshStandardMaterial({ roughness: 0.92, metalness: 0, ...o }); M[name].name = "cnw-" + name; bucket[name] = []; };
  mat("bay", { map: bayTex }); mat("plain", { map: plainTex }); mat("brick", { map: fineTex }); mat("stack", { map: stackTex });
  mat("trim", { color: 0xc6b087 }); mat("cap", { color: 0xc4ae92 }); mat("base", { color: 0xb9a98c }); mat("smooth", { color: 0xcdbd99 });
  mat("window", { map: windowTex(SILL), roughness: 0.6 }); mat("shop", { map: windowTex(0), roughness: 0.6 }); mat("bars", { map: barsTex, roughness: 0.65 });
  mat("roof", { map: roofTex }); mat("unit", { color: 0xc9ccc8, roughness: 0.7 }); mat("duct", { color: 0xe3e6e6, roughness: 0.65 }); mat("sky", { color: 0xeef2f4, roughness: 0.6 });
  mat("dark", { color: 0x2b2d2c }); mat("rust", { color: 0x7c5440 }); mat("concrete", { color: 0xcfc8b8 });
  mat("soil", { color: 0x5b4c39 }); mat("hedge", { color: 0x66794a }); mat("leaf", { color: 0x8a9a63 }); mat("bark", { color: 0x5a4a3b }); mat("gravel", { color: 0x8b8272 });

  const add = (name, geo, m) => { let q = geo.index ? geo.toNonIndexed() : geo; if (m) q.applyMatrix4(m); bucket[name].push(q); };
  // a box centered on (x, z), from y0 to y1
  const box = (name, x, z, w, d, y0, y1, m) => { const q = new THREE.BoxGeometry(w, y1 - y0, d); q.translate(x, (y0 + y1) / 2, z); add(name, q, m); };
  // quads and triangles from corner points, with plain meter UVs
  const mesh = (name, tris, uvs) => {
    const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(tris, 3));
    q.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); q.computeVertexNormals(); bucket[name].push(q);
  };
  // a ring moved out by d (in, when negative), corners mitred
  const offset = (ring, d) => ring.map((p, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length];
    const n = (u, v) => { const dx = v[0] - u[0], dz = v[1] - u[1], l = Math.hypot(dx, dz); return [dz / l, -dx / l]; };
    const n1 = n(a, p), n2 = n(p, b), k = d / (1 + n1[0] * n2[0] + n1[1] * n2[1]);
    return [p[0] + (n1[0] + n2[0]) * k, p[1] + (n1[1] + n2[1]) * k];
  });
  const WALL = offset(EDGE, -OUT);
  // sweep a profile of [out, y] points round the wall ring; it runs upward on the outside
  const sweep = (name, profile) => {
    const rings = profile.map(([d]) => offset(WALL, d));
    const v = [], uv = [];
    for (let k = 0; k + 1 < profile.length; k++) for (let i = 0; i < WALL.length; i++) {
      const j = (i + 1) % WALL.length, y0 = profile[k][1], y1 = profile[k + 1][1], a = rings[k][i], b = rings[k][j], c = rings[k + 1][j], d = rings[k + 1][i];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), w0 = y0 === y1 ? 0 : y0, w1 = y0 === y1 ? Math.abs(profile[k + 1][0] - profile[k][0]) : y1;
      v.push(b[0], y0, b[1], a[0], y0, a[1], d[0], y1, d[1], b[0], y0, b[1], d[0], y1, d[1], c[0], y1, c[1]);
      uv.push(0, w0, L, w0, L, w1, 0, w0, L, w1, 0, w1);
    }
    mesh(name, v, uv);
  };
  // a flat-topped prism on a plan outline (clockwise from above)
  const prism = (name, ring, y0, y1) => {
    const s = new THREE.Shape(ring.map(([x, z]) => new THREE.Vector2(x, -z))), q = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false });
    q.rotateX(-Math.PI / 2); q.translate(0, y0, 0); add(name, q);
  };
  // each wall's own frame: s along it from left to right as seen from outside, y up, d out
  const wall = (i) => {
    const a = WALL[i], b = WALL[(i + 1) % WALL.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (a[0] - b[0]) / L, tz = (a[1] - b[1]) / L;
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(tx, 0, tz), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-tz, 0, tx));
    m.setPosition(b[0], 0, b[1]);
    return { L, i, at: (s = 0, d = 0) => m.clone().multiply(new THREE.Matrix4().makeTranslation(s, 0, d)) };
  };
  // a flat piece of wall, its texture in meters from its left end
  const panel = (name, w, s0, s1, y0, y1, d = 0) => { if (s1 - s0 < 0.02) return; const q = new THREE.PlaneGeometry(s1 - s0, y1 - y0); q.translate((s1 - s0) / 2, (y0 + y1) / 2, 0); const p = q.attributes.position, u = q.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i), p.getY(i)); add(name, q, w.at(s0, d)); };
  const archPath = (Kind, r, y0) => { const p = new Kind(); p.moveTo(-r, y0); p.lineTo(r, y0); p.lineTo(r, SPRING); p.absarc(0, SPRING, r, 0, Math.PI, false); p.lineTo(-r, y0); return p; };
  const DEEP = 0.55;
  // one bay with an arched opening from y0 up, and what fills it
  const bay = (w, s, y0, fill) => {
    const h = BAY / 2, sh = new THREE.Shape(), low = Math.min(y0, SILL);
    if (y0 <= SILL) {                                          // the opening runs down through the bottom edge
      sh.moveTo(-h, low); sh.lineTo(-R, low); sh.lineTo(-R, SPRING); sh.absarc(0, SPRING, R, Math.PI, 0, true); sh.lineTo(R, low); sh.lineTo(h, low);
    } else { sh.moveTo(-h, 0.04); sh.lineTo(h, 0.04); sh.holes.push(archPath(THREE.Path, R, y0)); }
    sh.lineTo(h, CORNICE); sh.lineTo(-h, CORNICE); sh.closePath();
    const q = new THREE.ExtrudeGeometry(sh, { depth: DEEP, bevelEnabled: false, curveSegments: 28 }); q.translate(0, 0, -DEEP); add("bay", q, w.at(s));
    add(fill, new THREE.ShapeGeometry(archPath(THREE.Shape, R + 0.02, y0), 28), w.at(s, fill === "brick" ? -0.3 : -0.42));
    // the keystone: tall, wider at the top, with a raised middle
    for (const [a, b, d, y1] of [[0.36, 0.62, 0.16, 11.66], [0.15, 0.24, 0.27, 11.6]]) {
      const k = new THREE.Shape(); k.moveTo(-a, CROWN - 0.12); k.lineTo(a, CROWN - 0.12); k.lineTo(b, y1); k.lineTo(-b, y1); k.closePath();
      const kq = new THREE.ExtrudeGeometry(k, { depth: d + 0.3, bevelEnabled: false }); kq.translate(0, 0, -0.3); add("trim", kq, w.at(s));
    }
  };
  // a terra cotta medallion: a square frame, a scrolled border and an oval shield, without the railroad's monogram
  const medallion = (w, s) => {
    const m = w.at(s), y = 10.55;
    for (const [x, yy, a, b] of [[0, 0.68, 1.3, 0.13], [0, -0.68, 1.3, 0.13], [0.585, 0, 0.13, 1.23], [-0.585, 0, 0.13, 1.23]]) box("trim", x, 0.03, a, 0.22, y + yy - b / 2, y + yy + b / 2, m);
    box("cap", 0, 0.0, 1.05, 0.12, y - 0.62, y + 0.62, m);
    const e = new THREE.SphereGeometry(1, 14, 8); e.scale(0.27, 0.37, 0.14); e.translate(0, y, 0.08); add("trim", e, m);
    for (const [x, yy] of [[-0.33, 0.42], [0.33, 0.42], [-0.33, -0.42], [0.33, -0.42]]) { const q = new THREE.TorusGeometry(0.11, 0.045, 5, 10); q.translate(x, y + yy, 0.09); add("trim", q, m); }
  };

  // ======== walls ========
  const W = WALL.map((_, i) => wall(i)), CLINTON = W[7], LAKE = W[6], MILW = W[2], EAST_N = W[3], EAST_S = W[5];
  const ARCH0 = 11.1;                                          // the northernmost arch's center, from the cut corner
  // plain wall between the bays at the given centers
  const fillPlain = (w, centers) => { let s = 0; for (const c of [...centers, null]) { const e = c === null ? w.L : c - BAY / 2; panel("plain", w, s, e, 0, CORNICE); if (c !== null) s = c + BAY / 2; } };
  // Clinton St: nine arches; the first, fourth and center ones are cut down to the sidewalk for doors
  const clinton = Array.from({ length: 9 }, (_, i) => ARCH0 + i * BAY), doors = [0, 3, 4];
  clinton.forEach((s, i) => bay(CLINTON, s, doors.includes(i) ? 0 : SILL, doors.includes(i) ? "shop" : "window"));
  fillPlain(CLINTON, clinton);
  for (const s of [ARCH0 - BAY / 2, ARCH0 + BAY / 2, clinton[8] - BAY / 2, clinton[8] + BAY / 2]) medallion(CLINTON, s);
  // Lake St and Milwaukee Ave: an arch each, Milwaukee's walled up in brick
  for (const [w, fill] of [[LAKE, "window"], [MILW, "brick"]]) { const s = w.L / 2; bay(w, s, SILL, fill); fillPlain(w, [s]); medallion(w, s - 3.35); medallion(w, s + 3.35); }
  // the track side, south part: half windows over the tracks, barred
  const half = [3.3, 10.5, 17.7, 24.9].map((s) => s + 3.6);
  half.forEach((s) => { bay(EAST_S, s, 7.45, "bars"); box("trim", 0, 0.05, 2 * R + 0.3, 0.3, 7.25, 7.44, EAST_S.at(s)); });
  fillPlain(EAST_S, half);
  // the track side, north part: a smooth lower wall where coal cars once came in, three windows near its south end
  panel("plain", EAST_N, 0, EAST_N.L, 10.4, CORNICE); panel("smooth", EAST_N, 0, EAST_N.L, 0, 10.4);
  box("trim", EAST_N.L / 2, 0.02, EAST_N.L - 0.1, 0.16, 10.36, 10.5, EAST_N.at());
  for (const s of [1.3, 4.4, 7.5]) { panel("bars", EAST_N, s, s + 2.7, 8.5, 10.2, 0.06); box("trim", s + 1.35, 0.06, 2.9, 0.16, 8.36, 8.49, EAST_N.at()); }
  for (let s = 13; s < EAST_N.L - 1; s += 5.5) box("trim", s, 0.02, 0.09, 0.1, 5.4, 10.3, EAST_N.at());
  for (const i of [0, 1, 4]) panel("plain", W[i], 0, W[i].L, 0, CORNICE);

  // ======== the stone base: 2.1 m, stopping at the doors ========
  const baseRun = (i, s0, s1) => {                             // s from the wall's left end, as in wall()
    const n = WALL.length, w = W[i], p = (d, s) => { const v = new THREE.Vector3(0, 0, 0).applyMatrix4(w.at(s, d)); return [v.x, v.z]; };
    for (const [d, y0, y1] of [[0.17, 0, 1.78], [0.3, 1.78, SILL - 0.02]]) {
      const o = offset(WALL, d), q = offset(WALL, -0.42);
      const L = s0 <= 0 ? [o[(i + 1) % n], q[(i + 1) % n]] : [p(d, s0), p(-0.42, s0)], Rr = s1 >= w.L ? [o[i], q[i]] : [p(d, s1), p(-0.42, s1)];
      prism("base", [Rr[0], L[0], L[1], Rr[1]], y0, y1);
    }
  };
  for (let i = 0; i < 7; i++) if (i !== 3) baseRun(i, 0, W[i].L);
  { let s = 0; for (const k of doors) { baseRun(7, s, clinton[k] - R - 0.04); s = clinton[k] + R + 0.04; } baseRun(7, s, CLINTON.L); }

  // ======== cornice, parapet, roof ========
  sweep("trim", [[0, CORNICE - 0.02], [0.1, CORNICE], [0.14, CORNICE + 0.2], [0.34, CORNICE + 0.32], [0.38, CORNICE + 0.42], [OUT, CORNICE + 0.5], [OUT, LEDGE - 0.1], [0, LEDGE]]);
  sweep("brick", [[0, LEDGE], [0, TOP - 0.26]]);
  sweep("cap", [[0, TOP - 0.26], [0.1, TOP - 0.24], [0.1, TOP], [-0.52, TOP], [-0.52, TOP - 0.2], [-0.45, TOP - 0.2]]);
  sweep("brick", [[-0.45, TOP - 0.2], [-0.45, ROOF - 0.05]]);
  // the parapet's piers, over the piers below
  for (const w of W) {
    const at = w === CLINTON ? [2, ARCH0 - BAY / 2, ...clinton.map((s) => s + BAY / 2)] : w === EAST_S ? [half[0] - BAY / 2, ...half.map((s) => s + BAY / 2)] : w === LAKE || w === MILW ? [w.L / 2 - 3.6, w.L / 2 + 3.6] : w === EAST_N ? [1.6, 8.8, 16, 23.2, 30.4] : [];
    for (const s of at) if (s > 0.7 && s < w.L - 0.7) { box("brick", s, 0.04, 1.15, 0.12, LEDGE - 0.02, TOP - 0.24, w.at()); box("cap", s, -0.17, 1.3, 0.78, TOP - 0.27, TOP + 0.09, w.at()); }
  }
  const deck = new THREE.ShapeGeometry(new THREE.Shape(offset(WALL, -0.4).map(([x, z]) => new THREE.Vector2(x, -z)))); deck.rotateX(-Math.PI / 2); add("roof", deck, new THREE.Matrix4().makeTranslation(0, ROOF, 0));

  // ======== the smokestack ========
  const y0 = ROOF - 0.3, rAt = (y) => FLUE.r0 + (FLUE.r1 - FLUE.r0) * (y - y0) / (STACK - y0);
  const cyl = (name, rT, rB, a, b, open, seg = 48) => { const q = new THREE.CylinderGeometry(rT, rB, b - a, seg, 1, open); q.translate(FLUE.x, (a + b) / 2, FLUE.z); add(name, q); };
  cyl("stack", rAt(STACK - 1), FLUE.r0, y0, STACK - 1, true, 64);
  for (let y = ROOF + 2.6; y < STACK - 2; y += 2.03) cyl("dark", rAt(y) + 0.06, rAt(y) + 0.06, y - 0.05, y + 0.05, false, 40);   // iron hoops
  cyl("concrete", FLUE.r1 + 0.27, FLUE.r1 + 0.27, STACK - 1.15, STACK, false, 64);                                       // the plain collar and lid
  box("unit", FLUE.x + 0.9, FLUE.z - 0.05, 1, 1, STACK - 0.05, STACK + 0.22); box("dark", FLUE.x + 0.9, FLUE.z - 0.05, 0.6, 0.6, STACK + 0.1, STACK + 0.3);
  for (const [x, z] of [[-1.5, -0.6], [-0.7, -1.7], [-1.4, 1.1], [0.1, 1.7]]) box("concrete", FLUE.x + x, FLUE.z + z, 0.28, 0.28, STACK - 0.05, STACK + 0.12);
  { // the ladder up the south-east side
    const m = new THREE.Matrix4().makeRotationY(-Math.PI / 4).setPosition(FLUE.x, 0, FLUE.z);
    for (const s of [-0.2, 0.2]) { const h = STACK - 1.2 - ROOF, q = new THREE.BoxGeometry(0.05, h, 0.05); q.rotateX(-Math.atan((FLUE.r0 - FLUE.r1) / (STACK - y0))); q.translate(s, ROOF + h / 2, (FLUE.r0 + FLUE.r1) / 2 + 0.17); add("dark", q, m); }
  }
  // eight brackets with paired floodlights
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + 0.08, y = TOP + 3.1, m = new THREE.Matrix4().makeRotationY(a).setPosition(FLUE.x, 0, FLUE.z), r = rAt(y);
    for (const s of [-0.22, 0.22]) box("dark", s, r + 0.75, 0.07, 1.6, y, y + 0.09, m);
    box("dark", 0, r + 0.02, 0.8, 0.12, y - 0.25, y + 0.25, m); box("dark", 0, r + 1.5, 0.95, 0.1, y + 0.05, y + 0.15, m);
    for (const s of [-0.32, 0.32]) box("dark", s, r + 1.5, 0.36, 0.3, y + 0.2, y + 0.55, m);
  }

  // ======== the roof's equipment, placed from the 2025 aerial ========
  const fan = (x, z, y, r) => { const q = new THREE.CylinderGeometry(r, r, 0.12, 14); q.translate(x, y + 0.06, z); add("dark", q); };
  // skylights: a curb and a low pyramid
  for (const [x, z] of [[-3.1, -18.4], [-3.0, -13.6], [8.4, -18.9], [8.4, -13.3], [8.6, -7.1], [-3.0, -7.9], [-2.7, -2.8], [8.6, -1.9], [-2.7, 1.3], [8.7, 2.7], [2.0, 24.1], [2.2, 30.7], [2.3, 37.3]]) {
    box("unit", x, z, 1.45, 1.45, ROOF, ROOF + 0.35);
    const q = new THREE.ConeGeometry(0.92, 0.45, 4, 1, true); q.rotateY(Math.PI / 4); q.translate(x, ROOF + 0.57, z); add("sky", q);
  }
  // packaged units on steel rails, two fans each
  for (const [x, z, w, d, h] of [[2.15, -10.2, 2.2, 3.2, 1.7], [2.1, -4.5, 2.1, 3.0, 1.7], [-1.4, 4.0, 2.1, 3.2, 1.7], [1.7, 21.2, 1.8, 2.8, 1.6], [2.1, 28.0, 1.8, 2.9, 1.6], [2.3, 34.5, 1.3, 2.2, 1.3], [4.7, 15.1, 1.0, 1.9, 1.2]]) {
    for (const s of [-1, 1]) box("dark", x + s * w * 0.4, z, 0.12, d + 0.4, ROOF, ROOF + 0.3);
    box("unit", x, z, w, d, ROOF + 0.3, ROOF + 0.3 + h); box("duct", x, z - d * 0.27, w + 0.08, d * 0.4, ROOF + 0.42, ROOF + 0.36 + h);
    const n = w > 1.5 ? 2 : 1; for (let i = 0; i < n; i++) fan(x + (n > 1 ? (i - 0.5) * w * 0.46 : 0), z + d * 0.27, ROOF + 0.3 + h, w * (n > 1 ? 0.19 : 0.32));
  }
  // white ducts out to the Clinton side, dropping through the roof at their ends
  for (const [xa, xb, z] of [[-4.0, 1.1, -12.2], [-4.0, 1.1, -6.5], [-4.1, 0.9, 19.6], [-4.0, 1.3, 26.2]]) { box("duct", (xa + xb) / 2, z, xb - xa, 0.62, ROOF + 0.45, ROOF + 1.05); box("rust", xa + 0.1, z, 0.66, 0.7, ROOF, ROOF + 1.12); for (let x = xa + 1.6; x < xb; x += 1.7) box("dark", x, z, 0.08, 0.8, ROOF, ROOF + 0.44); }
  box("duct", -3.9, -1.8, 0.62, 4.9, ROOF + 0.4, ROOF + 1.0); box("duct", 5.6, 17.5, 0.55, 4.5, ROOF + 0.35, ROOF + 0.9); box("duct", 3.35, 37.0, 0.45, 3.2, ROOF + 0.3, ROOF + 0.75);
  // the stair and elevator penthouse, with its own low parapet
  box("duct", 2.2, 10.0, 6.2, 4.4, ROOF, ROOF + 2.7); box("unit", 2.2, 10.0, 5.5, 3.7, ROOF + 2.6, ROOF + 2.76);
  for (const [x, z, w, d] of [[2.2, 7.88, 6.3, 0.25], [2.2, 12.12, 6.3, 0.25], [-0.83, 10, 0.25, 4.0], [5.23, 10, 0.25, 4.0]]) box("cap", x, z, w, d, ROOF + 2.55, ROOF + 2.95);
  box("unit", 3.6, 9.4, 1.4, 1.3, ROOF + 2.7, ROOF + 3.35); box("dark", 0.4, 12.23, 0.95, 0.08, ROOF + 0.1, ROOF + 2.15);
  box("unit", 2.4, 6.4, 5.4, 2.4, ROOF, ROOF + 1.1);
  // condensers in a row, the box by the smokestack, hatches, pads, old iron in the north-east corner
  for (let i = 0; i < 6; i++) { box("unit", 3.7, -19.4 + i * 1.15, 1.15, 0.9, ROOF + 0.12, ROOF + 1.0); fan(3.7, -19.4 + i * 1.15, ROOF + 1.0, 0.33); }
  box("unit", -0.5, -26.7, 1.7, 3.4, ROOF, ROOF + 1.15); box("concrete", -3.55, 8.8, 1.9, 3.0, ROOF, ROOF + 0.4); box("unit", -0.1, 13.6, 3.4, 1.1, ROOF, ROOF + 0.55); box("unit", 2.3, 0.3, 2.6, 1.9, ROOF, ROOF + 0.3);
  box("rust", 8.1, -24.6, 1.0, 2.6, ROOF, ROOF + 1.0); box("rust", 9.0, -24.9, 1.3, 0.8, ROOF, ROOF + 1.4); box("unit", 8.5, -22.0, 1.2, 1.5, ROOF, ROOF + 0.9); box("rust", 3.0, 14.4, 0.6, 2.4, ROOF, ROOF + 0.9); box("unit", 8.6, 5.2, 0.8, 0.8, ROOF, ROOF + 0.8); box("unit", -3.2, -22.3, 1.2, 1.5, ROOF, ROOF + 0.3);
  for (const [x, z] of [[4.6, 0], [5.0, -10.8], [6.9, -10.8], [5.0, -5], [3.0, 15.9], [-3.6, 38.4], [6.6, 38.9]]) { const q = new THREE.CylinderGeometry(0.16, 0.16, 0.75, 8); q.translate(x, ROOF + 0.37, z); add("dark", q); }
  // pipe runs, on low blocks
  const pipe = (xa, za, xb, zb) => box("dark", (xa + xb) / 2, (za + zb) / 2, Math.max(Math.abs(xb - xa), 0.11), Math.max(Math.abs(zb - za), 0.11), ROOF + 0.12, ROOF + 0.23);
  for (const p of [[-4.0, -16.2, 2.9, -16.2], [-4.05, -16.1, -4.05, -12.7], [2.7, -25.4, 6.6, -25.4], [2.65, -25.3, 2.65, -20.5], [1.0, -2.7, 1.0, 5.1], [-0.7, 14.3, -0.7, 27.5], [1.0, 31.5, 1.0, 34], [4.4, 21.8, 4.4, 35.2], [-0.5, 35.3, 4.3, 35.3], [-3.4, 5.3, -3.4, 7.2], [5.7, 1.2, 5.7, 14.8], [1.1, 1.1, 5.6, 1.1]]) pipe(...p);

  // ======== at the ground: the planting beds along Clinton, and the verge between the wall and the tracks' embankment ========
  [[-41, -35.5], [-32, -28.7], [-25, -21.5], [-18.2, -13], [-9.8, -3.8], [-0.7, 3.2], [6, 9.6], [12.9, 18.8], [21.9, 25.5], [27.3, 32.3]].forEach(([a, b], i) => {
    const z = (a + b) / 2, x = -9.65 + (z + 38) * 0.0165, L = b - a;
    box("concrete", x, z, 1.75, L, 0, 0.14); box("soil", x, z, 1.5, L - 0.25, 0.05, 0.2);
    for (let q = a + 0.5; q < b - 0.3; q += 0.62) for (const s of [-0.38, 0.38]) { const k = 0.4 + rnd() * 0.12, e = new THREE.IcosahedronGeometry(k, 0); e.rotateY(rnd() * 3); e.scale(1, 0.85, 1); e.translate(x + s, 0.4, q); add("hedge", e); }
    if (i === 0) return;                                       // (no tree by the crossing)
    const h = 5.6 + rnd() * 1.6, t = new THREE.CylinderGeometry(0.06, 0.11, h * 0.7, 6); t.translate(x, h * 0.35, z); add("bark", t);
    for (let k = 0; k < 26; k++) { const r = 0.3 + rnd() * 0.32, e = new THREE.IcosahedronGeometry(r, 0), an = k * 2.4, up = k / 25, out = (0.35 + rnd() * 0.95) * Math.sin(0.5 + up * 2.3); e.rotateY(rnd() * 3); e.rotateX(rnd() * 3); e.scale(1.15, 0.7, 1.15); e.translate(x + Math.cos(an) * out, h * (0.5 + up * 0.48), z + Math.sin(an) * out * 1.15); add("leaf", e); }
  });
  prism("gravel", [[7.35, 9.95], [9.75, 9.95], [9.0, 16.2], [7.8, 26.2], [7.45, 26.2]], 0, 5.35);

  // ======== one mesh for each material ========
  for (const name of Object.keys(bucket)) {
    const list = bucket[name]; if (!list.length) continue;
    const n = list.reduce((t, q) => t + q.attributes.position.count, 0), out = new THREE.BufferGeometry();
    for (const [key, size] of [["position", 3], ["normal", 3], ["uv", 2]]) { const arr = new Float32Array(n * size); let o = 0; for (const q of list) { arr.set(q.attributes[key].array, o); o += q.attributes[key].count * size; } out.setAttribute(key, new THREE.BufferAttribute(arr, size)); }
    const m = new THREE.Mesh(out, M[name]); m.name = M[name].name; m.castShadow = m.receiveShadow = true; g.add(m);
  }
  return g;
}
