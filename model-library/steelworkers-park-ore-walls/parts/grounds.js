/*
 * GROUNDS: the ground at the ore walls' feet, the old mill road that is now a path, the climbing wall's plaza with its furniture,
 * and the scrub, reeds and grass between and beside the walls.
 *
 * buildGrounds({ THREE, dims, materials, pits }) returns a THREE.Group in local metres round dims.CENTRE.
 * pits false (the Development Map): everything is flat, at y 0.08 to 0.24 with
 * edges down to 0. pits true: the two yards drop to dims.GROUND.pit and rise to
 * the path at their east end; the plaza, path and trench between walls C and D stay at y = 0.
 *
 * MEASURED (dims.SITE_PLAN, 2025 orthophoto): the outlines of the path, flangeways, gravel, mulch, shade structure; bench and fence
 * places. READ BY EYE from the same photo: where the slag, rust, marsh, tracks and thickets are. ASSUMED: each plant's place and
 * size, the shade structure's height and framing, the furniture's sizes, the bike rack's place, cracks in the concrete.
 */

// Layers, in metres above the map's ground, far enough apart not to flicker
const Y = { ground: 0.08, gravel: 0.13, path: 0.19, top: 0.24 };
// What the painted ground covers, and how it is cut into 2 x 3 cells of one 1024 px texture
const MAP = { x0: -396, x1: 412, z0: -70, z1: 62, cols: 2, rows: 3, px: 1024, gutter: 4 };
const CELLS = MAP.cols * MAP.rows, CELL_W = (MAP.x1 - MAP.x0) / CELLS;

export function buildGrounds({ THREE, dims, pits = false }) {
  const { SITE_PLAN: P, WALLS, LOW_WALLS, axisZ, seeded } = dims;
  const group = new THREE.Group();
  group.name = "grounds";
  const lerp = (a, b, t) => a + (b - a) * t, ease = (t) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };
  // the height of a polyline [[x, value], ...] at x
  const along = (line, x) => { for (let i = 1; i < line.length; i++) if (x <= line[i][0]) return lerp(line[i - 1][1], line[i][1], Math.max(0, (x - line[i - 1][0]) / (line[i][0] - line[i - 1][0]))); return line[line.length - 1][1]; };

  // ---- textures -------------------------------------------------------------------------------------------------------
  const canvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  const texture = (c, repeat) => {
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };

  // The yards' ground as a list of soft spots and lines in metres, painted into each cell of the texture
  const paintGround = () => {
    const rnd = seeded(1871), marks = [];
    const spot = (x, z, r, color, a, flat = 1) => marks.push({ x, z, r, color, a, flat });
    // n spots spread over a box that follows the walls' slope
    const patch = (x0, x1, z0, z1, color, n, r0, r1, a, flat = 0.6) => {
      for (let i = 0; i < n; i++) { const x = lerp(x0, x1, rnd()); spot(x, lerp(z0, z1, rnd()) - 0.0157 * x, lerp(r0, r1, rnd()), color, a * (0.6 + rnd() * 0.4), flat); }
    };
    const line = (pts, width, color, a) => marks.push({ pts, width, color, a });
    const GREEN = "104,116,66", DARKGREEN = "72,88,48", TAN = "168,152,112", SLAG = "196,186,164", RUST = "166,112,68", MARSH = "82,68,48", REED = "146,124,82", DIRT = "150,130,100";
    patch(-396, 392, -56, 62, GREEN, 300, 4, 10, 0.36);
    patch(-396, 392, -56, 62, TAN, 460, 3, 9, 0.5);
    // north yard, west: slag with a rusty middle, whiter toward the middle of the site
    patch(-368, 55, -38, -16, SLAG, 200, 4, 11, 0.6, 0.4);
    patch(-325, -120, -35, -20, RUST, 110, 4, 13, 0.6, 0.35);
    patch(-80, 50, -38, -26, "214,208,192", 60, 3, 9, 0.6, 0.3);
    patch(120, 160, -36, -16, SLAG, 30, 3, 7, 0.6);
    // middle yard, west: tan and streaky, with a slag flat at the west end and the first patch of reeds
    patch(-360, 60, 2, 42, SLAG, 190, 3, 9, 0.5, 0.3);
    patch(-352, -315, 14, 34, SLAG, 14, 4, 8, 0.6);
    patch(-76, -24, 12, 40, MARSH, 44, 5, 9, 0.5);
    // reed marsh east of the middle: dark, with a tan fringe
    for (const [x0, x1, z0, z1, k] of [[72, 152, 0, 40, 0.8], [172, 312, 0, 42, 1], [172, 280, -36, -17, 0.75], [62, 122, -37, -17, 0.5]]) {
      patch(x0, x1, z0, z1, REED, 90, 5, 10, 0.55);
      patch(x0 + 8, x1 - 8, z0 + 5, z1 - 7, MARSH, Math.round((x1 - x0) * 0.75), 5, 11, 0.55 * k);
    }
    // south of wall A: pale flats and worn grass
    patch(-330, -262, 56, 62, SLAG, 16, 3, 7, 0.6);
    patch(-60, 300, 56, 62, TAN, 50, 3, 7, 0.5);
    // the green hollow behind the breach, and the grass between the path's two lanes
    patch(316, 388, -40, 42, GREEN, 120, 5, 11, 0.6);
    patch(322, 372, -36, 38, DARKGREEN, 60, 3, 7, 0.45);
    patch(397, 412, 12, 66, "112,130,68", 40, 3, 6, 0.8);
    patch(332, 382, 14, 26, TAN, 22, 2, 5, 0.5);
    // the track that crosses the yards, and the bare dirt beside the path
    line([[159, -46], [160.5, -12], [161, 20], [161, 62]], 6.5, SLAG, 0.75);
    line([[380, -24], [386, -8], [387.5, 10], [387, 46]], 5, DIRT, 0.75);
    // green growth along the high walls' feet
    for (const w of [WALLS.A, WALLS.B]) for (const s of [-1, 1]) for (let x = -388; x < 314; x += 2.5) spot(x + rnd() * 2, axisZ(w, x) + s * (3.4 + rnd() * 1.6), 2.4 + rnd() * 2, rnd() < 0.5 ? DARKGREEN : GREEN, 0.34, 0.6);
    // foot and deer tracks, seen as thin wandering lines in the reeds
    const wander = (x0, z0, x1, z1) => { const p = []; for (let i = 0; i <= 14; i++) { const t = i / 14; p.push([lerp(x0, x1, t), lerp(z0, z1, t) + Math.sin(t * 9 + x0) * 1.7 + Math.sin(t * 23 + z0) * 0.7]); } return p; };
    for (const t of [[66, 24, 156, 34], [90, 8, 120, 40], [172, -25, 300, -24], [190, 30, 306, 12], [205, 4, 228, 40], [262, 38, 312, 26], [-74, 30, -22, 20], [322, 24, 384, 16], [326, -34, 372, -26], [-366, -30, 60, -34], [-355, 24, 60, 16]]) line(wander(...t), 0.45, "186,168,128", 0.38);
    // speckle: stones and small tussocks
    for (let i = 0; i < 14000; i++) marks.push({ x: lerp(MAP.x0, MAP.x1, rnd()), z: lerp(MAP.z0, MAP.z1, rnd()), dot: 0.25 + rnd() * 0.3, color: rnd() < 0.5 ? "206,196,170" : "62,66,40", a: 0.3 });

    const c = canvas(MAP.px, MAP.px), g = c.getContext("2d"), cw = MAP.px / MAP.cols, ch = Math.floor(MAP.px / MAP.rows), G = MAP.gutter;
    const sx = (cw - 2 * G) / CELL_W, sz = (ch - 2 * G) / (MAP.z1 - MAP.z0);
    for (let cell = 0; cell < CELLS; cell++) {
      const left = (cell % MAP.cols) * cw, top = Math.floor(cell / MAP.cols) * ch, x0 = MAP.x0 + cell * CELL_W;
      g.save(); g.beginPath(); g.rect(left, top, cw, ch); g.clip();
      g.fillStyle = "rgb(152,143,114)"; g.fillRect(left, top, cw, ch);
      g.translate(left + G, top + G); g.scale(sx, sz); g.translate(-x0, -MAP.z0);
      for (const m of marks) {
        if (m.pts) {
          g.lineJoin = g.lineCap = "round";
          for (const [k, a] of [[1.5, 0.35], [1, 1]]) { g.strokeStyle = `rgba(${m.color},${m.a * a})`; g.lineWidth = m.width * k; g.beginPath(); m.pts.forEach(([x, z], i) => (i ? g.lineTo(x, z) : g.moveTo(x, z))); g.stroke(); }
          continue;
        }
        const r = m.r || m.dot;
        if (m.x + r < x0 - 3 || m.x - r > x0 + CELL_W + 3) continue;
        if (m.dot) { g.fillStyle = `rgba(${m.color},${m.a})`; g.fillRect(m.x, m.z, m.dot, m.dot); continue; }
        // a soft-edged oval, longer along the walls
        g.save(); g.translate(m.x, m.z); g.scale(1, m.flat);
        const f = g.createRadialGradient(0, 0, 0, 0, 0, r);
        f.addColorStop(0, `rgba(${m.color},${m.a})`); f.addColorStop(0.55, `rgba(${m.color},${m.a * 0.7})`); f.addColorStop(1, `rgba(${m.color},0)`);
        g.fillStyle = f; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore();
      }
      g.restore();
    }
    return texture(c, false);
  };
  // where a point of the ground is in that texture, for a triangle that lies in the given cell
  const groundUV = (x, z, cell) => {
    const cw = MAP.px / MAP.cols, ch = Math.floor(MAP.px / MAP.rows), G = MAP.gutter;
    const px = (cell % MAP.cols) * cw + G + (x - MAP.x0 - cell * CELL_W) / CELL_W * (cw - 2 * G);
    const pz = Math.floor(cell / MAP.cols) * ch + G + (z - MAP.z0) / (MAP.z1 - MAP.z0) * (ch - 2 * G);
    return [px / MAP.px, 1 - pz / MAP.px];
  };

  // old concrete, 24 m to a repeat: slab joints, stains and cracks with weeds in them
  const CONCRETE_M = 24, LOOSE_M = 5;
  const paintConcrete = () => {
    const S = 768, k = S / CONCRETE_M, c = canvas(S, S), g = c.getContext("2d"), rnd = seeded(55);
    g.fillStyle = "#cdc8ba"; g.fillRect(0, 0, S, S);
    // draw a thing at every wrapped place, so the tile has no seams
    const wrapped = (fn) => { for (const dx of [-S, 0, S]) for (const dz of [-S, 0, S]) { g.save(); g.translate(dx, dz); fn(); g.restore(); } };
    for (let i = 0; i < 70; i++) {
      const x = rnd() * S, z = rnd() * S, r = 20 + rnd() * 80, col = rnd() < 0.5 ? "170,162,144" : "226,222,210";
      wrapped(() => { const f = g.createRadialGradient(x, z, 0, x, z, r); f.addColorStop(0, `rgba(${col},0.35)`); f.addColorStop(1, `rgba(${col},0)`); g.fillStyle = f; g.fillRect(x - r, z - r, 2 * r, 2 * r); });
    }
    g.strokeStyle = "rgba(112,108,84,0.6)"; g.lineWidth = 2;
    for (let i = 0; i < 4; i++) { const p = (i + 0.5) * S / 4; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, S); g.moveTo(0, p); g.lineTo(S, p); g.stroke(); }
    for (let i = 0; i < 20; i++) {
      const pts = [[rnd() * S, rnd() * S]]; let a = rnd() * 6.28;
      for (let j = 0; j < 9; j++) { a += (rnd() - 0.5) * 1.1; const q = pts[j]; pts.push([q[0] + Math.cos(a) * k * 0.9, q[1] + Math.sin(a) * k * 0.9]); }
      const weeds = i % 3 === 0;
      wrapped(() => { g.strokeStyle = weeds ? "rgba(98,102,66,0.8)" : "rgba(118,112,96,0.7)"; g.lineWidth = weeds ? 2.4 : 1.4; g.beginPath(); pts.forEach((q, j) => (j ? g.lineTo(...q) : g.moveTo(...q))); g.stroke(); });
    }
    return texture(c, true);
  };
  // loose stuff, 5 m to a repeat, in light greys: gravel as it is, wood mulch when tinted
  const paintLoose = () => {
    const S = 256, c = canvas(S, S), g = c.getContext("2d"), rnd = seeded(9);
    g.fillStyle = "#cfcfcf"; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 5200; i++) { const v = 150 + Math.floor(rnd() * 105); g.fillStyle = `rgba(${v},${v},${v},0.75)`; g.fillRect(rnd() * S, rnd() * S, 1.5 + rnd() * 3, 1.5 + rnd() * 2); }
    return texture(c, true);
  };

  // leaves: light and dark flecks with small gaps between them, so a bush's outline is ragged
  const paintLeaves = () => {
    const S = 256, c = canvas(S, S), g = c.getContext("2d"), rnd = seeded(77);
    g.fillStyle = "rgba(150,150,140,0.02)"; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 2300; i++) {
      const v = 120 + Math.floor(rnd() * 135), x = rnd() * S, y = rnd() * S, a = rnd() * 3.14, l = 4 + rnd() * 5;
      g.fillStyle = `rgb(${v},${v},${v - 12})`;
      // again on the far side of each edge, so the tile has no seams
      for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { if (x + dx < -9 || x + dx > S + 9 || y + dy < -9 || y + dy > S + 9) continue; g.beginPath(); g.ellipse(x + dx, y + dy, l, l * 0.45, a, 0, 6.29); g.fill(); }
    }
    return texture(c, true);
  };
  // a stand of dry grass: fine bent blades of uneven height, thinning out toward the sides
  const paintGrass = () => {
    const W = 512, H = 256, c = canvas(W, H), g = c.getContext("2d"), rnd = seeded(404);
    g.fillStyle = "rgba(200,190,160,0.02)"; g.fillRect(0, 0, W, H);
    g.lineCap = "round";
    for (let i = 0; i < 330; i++) {
      const t = rnd() * 2 - 1, x = W / 2 + t * W * 0.46, h = H * (0.3 + rnd() * 0.66) * (1 - 0.55 * t * t), lean = (rnd() - 0.5) * 46 + t * 14, v = 0.62 + rnd() * 0.38;
      g.strokeStyle = `rgb(${255 * v | 0},${246 * v | 0},${222 * v | 0})`;
      // stout at the root, fine at the tip
      for (const [k, w] of [[0.55, 4.4], [1, 2.4]]) { g.lineWidth = w; g.beginPath(); g.moveTo(x, H + 2); g.quadraticCurveTo(x + lean * 0.15 * k, H - h * 0.55 * k, x + lean * k * k, H - h * k); g.stroke(); }
      // a seed head on some
      if (i % 4 === 0) { g.lineWidth = 5; g.beginPath(); g.moveTo(x + lean, H - h); g.lineTo(x + lean * 0.88, H - h * 0.92); g.stroke(); }
    }
    return texture(c, false);
  };

  // ---- materials ------------------------------------------------------------------------------------------------------
  const mat = (name, color, more) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 1, metalness: 0, ...more }); m.name = `ore-grounds-${name}`; return m; };
  const loose = paintLoose(), M = {
    ground: mat("yard", 0xffffff, { map: paintGround() }),
    concrete: mat("concrete", 0xffffff, { map: paintConcrete() }),
    gravel: mat("gravel", 0xb9b0a2, { map: loose }),
    mulch: mat("mulch", 0x9c6f50, { map: loose }),
    weeds: mat("weeds", 0x5f6440),
    timber: mat("timber", 0x9a8d78),
    metal: mat("black-metal", 0x26282a, { roughness: 0.6, metalness: 0.1 }),
    leaf: mat("leaf", 0xffffff, { vertexColors: true, map: paintLeaves(), alphaTest: 0.4 }),
    bark: mat("bark", 0x6b5e4e),
    blade: mat("grass", 0xffffff, { vertexColors: true, map: paintGrass(), alphaTest: 0.35 }),
  };

  // one bag of triangles per material, merged into one mesh each
  const bags = {};
  const put = (name, pts, uvs) => { const b = (bags[name] ||= { p: [], uv: [] }); pts.forEach((p, i) => { b.p.push(...p); b.uv.push(...(uvs ? uvs[i] : [0, 0])); }); };
  // a triangle lying on the ground, wound to face up
  const flatTri = (name, a, b, c, uvOf) => {
    const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
    if (Math.abs(up) < 1e-5) return;
    const t = up > 0 ? [a, b, c] : [a, c, b];
    put(name, t, t.map((p) => uvOf(p[0], p[2])));
  };
  // a filled outline of [x, z] at height y
  const sheet = (name, ring, y, uvOf) => {
    const v = ring.map(([x, z]) => new THREE.Vector2(x, z));
    for (const f of THREE.ShapeUtils.triangulateShape(v, [])) flatTri(name, ...f.map((i) => [ring[i][0], y, ring[i][1]]), uvOf);
  };
  const metres = (size) => (x, z) => [x / size, -z / size];
  // a smooth line through the points
  const smooth = (pts, step = 4) => {
    const c = new THREE.CatmullRomCurve3(pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
    return c.getPoints(Math.max(2, Math.ceil(c.getLength() / step))).map((p) => [p.x, p.z]);
  };
  // a box: centre of its base, size, turn, with an optional lean about x
  const box = (name, x, y, z, w, h, d, turn = 0, lean = 0) => {
    const g = new THREE.BoxGeometry(w, h, d).toNonIndexed();
    if (lean) g.rotateX(lean);
    g.rotateY(turn); g.translate(x, y + h / 2, z);
    const p = g.attributes.position, pts = [], uv = [];
    for (let i = 0; i < p.count; i++) { pts.push([p.getX(i), p.getY(i), p.getZ(i)]); uv.push([(p.getX(i) + p.getY(i)) / CONCRETE_M, (p.getZ(i) + p.getY(i)) / CONCRETE_M]); }
    put(name, pts, uv);
  };

  // ---- the ground -----------------------------------------------------------------------------------------------------
  const D = LOW_WALLS.find((w) => w.id === "D").path, C = LOW_WALLS.find((w) => w.id === "C").path;
  // north edge: just past wall D, round its bend, then under the path's west lane
  const north = [[-396, D[0][1] - 1.9], [313, D[1][1] - 2.4], [325, D[2][1] - 2.4], [342.5, D[4][1] - 2], [359.5, -52.5], [372, -38.6], [385.6, -24.6], [391.4, -11.4], [392, -8]];
  const cAxis = (x) => lerp(C[0][1], C[1][1], (x - C[0][0]) / (C[1][0] - C[0][0]));
  // how deep the yard is at x: 0 at both ends, full between them (only with pits)
  const yard = (x, west) => (pits ? dims.GROUND.pit * ease((x - west) / 14) * (1 - ease((x - 350) / 30)) : 0);
  // the ground's height anywhere
  const groundY = (x, z) => {
    if (x > 313 && z < axisZ(WALLS.B, x)) return Y.ground + yard(x, -390) * ease((z - along(north, x)) / 14);
    if (z > cAxis(x) && z < axisZ(WALLS.B, x)) return Y.ground + yard(x, -390);
    // the cross wall holds the middle yard's west end
    if (z >= axisZ(WALLS.B, x) && z < axisZ(WALLS.A, x)) return Y.ground + (x < -375.6 ? 0 : pits ? dims.GROUND.pit * (1 - ease((x - 350) / 30)) : 0);
    return Y.ground;
  };
  const xs = new Set([-375.61, -375.6, 313, 313.01, 325, 342.5, 359.5, 372, 385.6, 391.4, 392]);
  for (let i = 0; i < CELLS; i++) xs.add(+(MAP.x0 + i * CELL_W).toFixed(3));
  for (let x = -384; x < 390; x += pits ? 20 : 24) xs.add(x);
  if (pits) for (let x = 350; x < 382; x += 4) xs.add(x);
  const cuts = [...xs].sort((a, b) => a - b);
  // bands from north to south, meeting inside the walls, so a step in the ground is hidden in the concrete
  const bandsAt = (x) => {
    const n = along(north, x), at = (z) => Math.max(n, z), b = at(axisZ(WALLS.B, x)), a = at(axisZ(WALLS.A, x)), c = x <= 313 ? at(cAxis(x)) : n, m = at(Math.min(c + 14, b));
    return [n, c, m, b, a, 60.5];
  };
  for (let i = 1; i < cuts.length; i++) {
    const xa = cuts[i - 1], xb = cuts[i], p = bandsAt(xa), q = bandsAt(xb), cell = Math.min(CELLS - 1, Math.floor(((xa + xb) / 2 - MAP.x0) / CELL_W));
    const uv = (x, z) => groundUV(x, z, cell), e = 0.002;
    for (let k = 1; k < p.length; k++) {
      // heights are read just inside each band and each column
      const h = (x, z, s, d) => groundY(x + d * 0.001, z + s * e), v = (x, z, s, d) => [x, h(x, z, s, d), z];
      const s0 = p[k] - p[k - 1] > 0.01 ? e : 0, a0 = v(xa, p[k - 1], s0 ? 1 : 0, 1), a1 = v(xa, p[k], s0 ? -1 : 0, 1), b0 = v(xb, q[k - 1], 1, -1), b1 = v(xb, q[k], -1, -1);
      flatTri("ground", a0, b0, b1, uv); flatTri("ground", a0, b1, a1, uv);
    }
  }
  // the grass between the path's two lanes, tucked under both
  sheet("ground", [[397.5, 5], [406.2, 5], [407, 22.7], [408.3, 43.2], [409.4, 58], [394.8, 58], [396.2, 36.3]], Y.ground, (x, z) => groundUV(x, z, CELLS - 1));

  // the edge of a raised sheet, straight down to the ground below it
  const skirt = (name, ring, y, to, uvOf, closed = true) => {
    for (let i = closed ? 0 : 1; i < ring.length; i++) {
      const a = ring[(i + ring.length - 1) % ring.length], b = ring[i], t = [[a[0], y, a[1]], [b[0], y, b[1]], [b[0], to, b[1]], [a[0], to, a[1]]];
      // outlines run clockwise seen from above, so this winding faces out
      const uv = t.map((q) => uvOf(q[0], q[2]));
      put(name, [t[0], t[1], t[2]], [uv[0], uv[1], uv[2]]); put(name, [t[0], t[2], t[3]], [uv[0], uv[2], uv[3]]);
    }
  };
  // round the open sides of the yards: north, west and south
  const edge = [...north.slice(0, 5)].reverse().concat([[-396, 60.5], [392, 60.5]]).reverse();
  for (let i = 1; i < edge.length; i++) {
    // cut at the texture's cells
    const a = edge[i - 1], b = edge[i], stops = [0, 1];
    for (let c = 1; c < CELLS; c++) { const t = (MAP.x0 + c * CELL_W - a[0]) / (b[0] - a[0] || 1e9); if (t > 0 && t < 1) stops.push(t); }
    stops.sort((m, n) => m - n);
    for (let k = 1; k < stops.length; k++) {
      const q = [stops[k - 1], stops[k]].map((t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]), cell = Math.min(CELLS - 1, Math.max(0, Math.floor(((q[0][0] + q[1][0]) / 2 - MAP.x0) / CELL_W)));
      skirt("ground", q, Y.ground, 0, (x, z) => groundUV(x, z, cell), false);
    }
  }

  // the path: smooth between its square corners
  const runs = [[0, 6], [7, 9], [10, 13], [14, 20]], pathRing = runs.flatMap(([i, j]) => smooth(P.path.slice(i, j + 1), 3));
  sheet("concrete", pathRing, Y.path, metres(CONCRETE_M));
  skirt("concrete", [...pathRing].reverse(), Y.path, 0, metres(CONCRETE_M));
  // the two flangeways, 1.4 m apart, full of weeds
  const rail = smooth(P.tracks, 2.5);
  const ribbon = (name, line, off, width, y) => {
    const side = line.map((p, i) => { const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; return [off - width / 2, off + width / 2].map((o) => [p[0] + n[0] * o, y, p[1] + n[1] * o]); });
    for (let i = 1; i < side.length; i++) { flatTri(name, side[i - 1][0], side[i][0], side[i][1], metres(5)); flatTri(name, side[i - 1][0], side[i][1], side[i - 1][1], metres(5)); }
  };
  for (const o of [-0.7, 0.7]) ribbon("weeds", rail, o, 0.32, Y.top);
  const circle = Array.from({ length: 36 }, (_, i) => { const a = i / 36 * Math.PI * 2, r = P.mulchDisc.r * (1 + 0.03 * Math.sin(a * 5)); return [P.mulchDisc.x + Math.cos(a) * r, P.mulchDisc.z + Math.sin(a) * r]; });
  sheet("mulch", circle, Y.top, metres(LOOSE_M));

  // ---- the plaza ------------------------------------------------------------------------------------------------------
  // gravel, its south edge rounded off
  sheet("gravel", [...P.gravel.slice(0, 4), ...smooth(P.gravel.slice(3), 3).slice(1)], Y.gravel, metres(LOOSE_M));
  // the fall zone runs in under the leaning wall; a timber edge on its other three sides
  const F = P.mulch, inWall = axisZ(WALLS.A, F.x0) + 1.6;
  sheet("mulch", [[F.x0, inWall], [381.4, inWall], [381.4, F.z0 - 1.6], [F.x1, F.z0 - 1.6], [F.x1, F.z1], [F.x0, F.z1]], Y.gravel + 0.06, metres(LOOSE_M));
  box("timber", (F.x0 + F.x1) / 2, 0, F.z1 + 0.1, F.x1 - F.x0 + 0.4, 0.3, 0.2);
  box("timber", F.x0 - 0.1, 0, (inWall + F.z1) / 2, 0.2, 0.3, F.z1 - inWall);
  box("timber", F.x1 + 0.1, 0, (F.z0 - 1.6 + F.z1) / 2, 0.2, 0.3, F.z1 - F.z0 + 1.6);

  // the shade structure: two rows of steel posts, beams, and timber slats across them
  const S = P.shade, sw = S.x1 - S.x0, sd = S.z1 - S.z0, sx = (S.x0 + S.x1) / 2, sz = (S.z0 + S.z1) / 2;
  for (const z of [S.z0 + 0.5, S.z1 - 0.5]) {
    for (let i = 0; i < 4; i++) box("metal", S.x0 + 0.6 + i * (sw - 1.2) / 3, 0, z, 0.16, 2.95, 0.16);
    box("metal", sx, 2.92, z, sw, 0.2, 0.12);
  }
  for (let i = 0; i < 26; i++) box("timber", S.x0 + 0.08 + i * (sw - 0.16) / 25, 3.1, sz, 0.09, 0.18, sd);
  // the three benches along the gravel's south edge, all facing the wall
  const PAD = 0.25, bench = (x, z) => {
    const y = PAD;
    box("concrete", x, 0, z, 3.2, PAD, 1.5);
    for (const s of [-0.86, 0, 0.86]) {
      box("metal", x + s, y, z - 0.2, 0.05, 0.44, 0.06); box("metal", x + s, y, z + 0.24, 0.05, 0.92, 0.06, 0, 0.12);
      box("metal", x + s, y + 0.62, z, 0.05, 0.05, 0.52); box("metal", x + s, y + 0.4, z - 0.22, 0.05, 0.26, 0.05);
    }
    for (let i = 0; i < 4; i++) box("metal", x, y + 0.42, z - 0.2 + i * 0.13, 1.8, 0.04, 0.09);
    for (let i = 0; i < 3; i++) box("metal", x, y + 0.54 + i * 0.13, z + 0.24 + i * 0.016, 1.8, 0.09, 0.04);
  };
  for (const [x, z] of P.benches) bench(x, z);
  // the hoop bike rack on its own pad, beside the east bench
  const RACK = [376.5, 55.6];
  box("concrete", RACK[0], 0, RACK[1], 1.5, PAD, 1.5);
  const hoop = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.26, 0.2], [-0.26, 0.94], [-0.16, 1.12], [0, 1.18], [0.16, 1.12], [0.26, 0.94], [0.26, 0.2]].map(([a, y]) => new THREE.Vector3(RACK[0], y, RACK[1] + a))), 14, 0.04, 5).toNonIndexed().attributes.position;
  put("metal", Array.from({ length: hoop.count }, (_, i) => [hoop.getX(i), hoop.getY(i), hoop.getZ(i)]));
  // wood posts across the gravel's west edge
  const [f0, f1] = P.fence;
  for (let i = 0; i < 5; i++) box("timber", f0[0], 0, lerp(f0[1] + 0.6, f1[1], i / 4), 0.22, 1.55, 0.22, 0.2 * i);

  for (const [name, b] of Object.entries(bags)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, M[name]);
    mesh.name = `ore-grounds-${name}`; mesh.receiveShadow = true; mesh.castShadow = name === "timber" || name === "metal";
    group.add(mesh);
  }

  // ---- planting -------------------------------------------------------------------------------------------------------
  // is [x, z] inside a ring
  const inside = (ring, x, z) => { let hit = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) hit = !hit; } return hit; };
  // can a plant of radius r stand here: clear of the walls, buttresses, fallen slabs, crossing track, path and plaza
  const clear = (x, z, r) => {
    for (const w of [WALLS.A, WALLS.B]) {
      const d = z - axisZ(w, x), foot = dims.halfAt(w, groundY(x, z) - Y.ground);
      if (x > -392.5 - r && x < 382.5 + r && Math.abs(d) < foot + 0.1 + r) return false;
      if (w === WALLS.B && d > 0 && d < dims.BUTTRESS.out + 0.1 + r && x < -20) return false;
    }
    for (const w of LOW_WALLS) for (let i = 1; i < w.path.length; i++) {
      const [ax, az] = w.path[i - 1], [bx, bz] = w.path[i], l2 = (bx - ax) ** 2 + (bz - az) ** 2, t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / l2));
      if (Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)) < w.half + 0.1 + r) return false;
    }
    if (x > 315 - r && x < 350 + r && Math.abs(z - axisZ(WALLS.B, x) - 1) < 9 + r) return false;
    if (Math.abs(x - 160.5) < 3.6 + r) return false;
    if (z < along(north, x) + r || z > 60.3 - r) return false;
    for (const [dx, dz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) if (inside(pathRing, x + dx, z + dz) || inside(P.gravel, x + dx, z + dz)) return false;
    return true;
  };
  const rnd = seeded(8700), trees = [], shrubs = [], tufts = [];
  // scatter n plants in a box; z is measured from an axis when one is given. Thickets come from a smooth wave along x
  const scatter = (list, n, [x0, x1], [z0, z1], [s0, s1], { axis, clump = 0, tint, spread = 0.36 } = {}) => {
    for (let made = 0, tries = 0; made < n && tries < n * 14; tries++) {
      const x = lerp(x0, x1, rnd()), z = lerp(z0, z1, rnd()) + (axis ? axis(x) : 0), s = lerp(s0, s1, rnd() ** 1.3);
      if (clump && 0.5 + 0.28 * Math.sin(x * 0.11 + z0 + z * 0.2) + 0.22 * Math.sin(x * 0.31 + z1 - z * 0.27) < clump * rnd()) continue;
      if (!clear(x, z, s * spread)) continue;
      list.push({ x, z, s, tint }); made++;
    }
  };
  const A = (x) => axisZ(WALLS.A, x), B = (x) => axisZ(WALLS.B, x), trench = (x) => cAxis(x) - 5;
  // trees, height in metres. Low and in groups, so the 9.4 m walls stand clear above them
  const T = { spread: 0.36 };
  scatter(trees, 30, [-370, 0], [5, 9.5], [3, 5], { ...T, axis: B, clump: 1.2 });        // B's south foot
  scatter(trees, 22, [-366, 306], [-1.6, 1.6], [3, 4.6], { ...T, axis: trench, clump: 1.1 }); // between walls C and D
  scatter(trees, 11, [-372, -352], [8, 52], [3, 5.6], { ...T });                          // the yard's west end
  scatter(trees, 12, [-130, 40], [7, 28], [2.8, 4.6], { ...T });                          // round the first reed patch
  scatter(trees, 10, [320, 374], [2, 34], [2.8, 4.6], { ...T });                          // the hollow behind the breach
  scatter(trees, 6, [320, 360], [-44, -28], [2.8, 4.4], { ...T });
  scatter(trees, 9, [-350, 60], [-14, -6], [2.6, 4], { ...T, axis: B, clump: 1.2 });     // B's north foot
  scatter(trees, 8, [-385, 300], [6, 11], [2.4, 3.4], { ...T, axis: A, clump: 1.2 });    // a few south of A, kept small
  trees.push({ x: 402.9, z: 27, s: 3.4 }, { x: 375.4, z: axisZ(WALLS.B, 375.4) - 5.2, s: 4 });   // both seen in the aerial
  const W = { spread: 1.05 };
  scatter(shrubs, 40, [-388, 312], [3.8, 6.5], [0.7, 1.6], { ...W, axis: A, clump: 1.4 });
  scatter(shrubs, 88, [-372, 4], [5, 9], [0.8, 2.1], { ...W, axis: B, clump: 1.1 });       // the green line along B's south foot
  scatter(shrubs, 78, [-372, 4], [-7.5, -3.6], [0.8, 1.9], { ...W, axis: B, clump: 1.1 }); // and its north foot
  scatter(shrubs, 22, [4, 312], [-8, 9], [0.7, 1.7], { ...W, axis: B, clump: 1.3 });
  scatter(shrubs, 22, [-350, 60], [-46, -9], [0.6, 1.4], { ...W, axis: A, clump: 1.3 });
  scatter(shrubs, 164, [317, 384], [-46, 40], [0.9, 2.5], { ...W, clump: 1.05 });          // the hollow behind the breach
  scatter(shrubs, 14, [-366, 306], [-2.6, 2.6], [0.7, 1.5], { ...W, axis: trench });
  // tall grass and reeds, height in metres: tan by the walls, darker in the marsh
  const TAN = [0.8, 0.72, 0.56], REEDS = [0.64, 0.56, 0.44], FRESH = [0.6, 0.66, 0.42], H = { spread: 0.95 };
  scatter(tufts, 215, [172, 312], [-46, -5], [1.1, 2], { ...H, axis: A, tint: REEDS, clump: 1.2 });
  scatter(tufts, 95, [70, 152], [-46, -6], [1, 1.9], { ...H, axis: A, tint: REEDS, clump: 1.2 });
  scatter(tufts, 80, [172, 290], [-27, -5], [1, 1.9], { ...H, axis: B, tint: REEDS, clump: 1.2 });
  scatter(tufts, 80, [304, 338], [3.5, 10], [0.6, 1.2], { ...H, axis: A, tint: TAN });     // in front of the stump
  scatter(tufts, 60, [-385, 306], [3.6, 6], [0.5, 0.9], { ...H, axis: A, tint: TAN });
  scatter(tufts, 24, [374, 390], [-24, 38], [0.4, 0.7], { ...H, tint: FRESH });

  // corners in the same place share one normal, so a shape looks round instead of faceted
  const rounded = (g) => {
    const p = g.attributes.position, n = g.attributes.normal, sum = new Map(), key = (i) => [p.getX(i), p.getY(i), p.getZ(i)].map((v) => v.toFixed(4)).join();
    for (let i = 0; i < p.count; i++) { const s = sum.get(key(i)) || [0, 0, 0]; s[0] += n.getX(i); s[1] += n.getY(i); s[2] += n.getZ(i); sum.set(key(i), s); }
    for (let i = 0; i < p.count; i++) { const s = sum.get(key(i)), l = Math.hypot(...s) || 1; n.setXYZ(i, s[0] / l, s[1] / l, s[2] / l); }
    return g;
  };
  // lay the leaf texture on a shape from the side each triangle faces most; `size` is how much of the shape one repeat covers
  const leafUV = (g, size) => {
    const p = g.attributes.position, uv = [];
    for (let i = 0; i < p.count; i += 3) {
      const [a, b, c] = [0, 1, 2].map((k) => new THREE.Vector3().fromBufferAttribute(p, i + k)), n = b.clone().sub(a).cross(c.clone().sub(a)), [x, y, z] = [n.x, n.y, n.z].map(Math.abs);
      for (const q of [a, b, c]) uv.push(...(y > x && y > z ? [q.x, q.z] : x > z ? [q.z, q.y] : [q.x, q.y]).map((v) => v / size));
    }
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    return g;
  };
  // lumpy leaf masses: icosahedra pushed out of shape, darker underneath
  const blobs = (list, seed) => {
    const r2 = seeded(seed), pos = [], col = [];
    for (const [cx, cy, cz, rx, ry] of list) {
      const p = new THREE.IcosahedronGeometry(1, 0).toNonIndexed().attributes.position, bump = new Map();
      for (let i = 0; i < p.count; i++) {
        const key = [p.getX(i), p.getY(i), p.getZ(i)].map((v) => v.toFixed(2)).join();
        if (!bump.has(key)) bump.set(key, 0.82 + r2() * 0.34);
        const k = bump.get(key), y = Math.max(0, cy + p.getY(i) * ry * k), shade = 0.62 + 0.38 * ease((p.getY(i) + 1) / 2);
        pos.push(cx + p.getX(i) * rx * k, y, cz + p.getZ(i) * rx * k); col.push(shade, shade, shade * 0.94);
      }
    }
    return leafUV(rounded(withColors(pos, col)), 0.42);
  };
  const withColors = (pos, col) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g; };
  // plants are 1 m tall, scaled to their height. A tree's crown is within 0.36 of its height from the trunk
  const crownA = blobs([[0.02, 0.72, 0, 0.23, 0.27], [-0.14, 0.52, 0.07, 0.19, 0.18], [0.14, 0.5, -0.08, 0.19, 0.19]], 3);
  const crownB = blobs([[-0.05, 0.75, 0.03, 0.2, 0.24], [0.13, 0.6, 0.08, 0.2, 0.2], [-0.08, 0.48, -0.12, 0.2, 0.17]], 11);
  const trunk = new THREE.CylinderGeometry(0.011, 0.026, 0.62, 4, 1, true); trunk.translate(0, 0.31, 0);
  // a shrub: two lumpy domes grown together, open underneath
  const dome = (cx, cz, R, H, seed) => {
    const r2 = seeded(seed), n = 6, ring = (r, y, turn) => Array.from({ length: n }, (_, i) => { const a = (i + turn) / n * 6.283, k = 0.82 + r2() * 0.36; return [cx + Math.cos(a) * r * k, y * (0.88 + r2() * 0.24), cz + Math.sin(a) * r * k]; });
    const low = ring(R, 0, 0), mid = ring(R * 0.84, H * 0.62, 0.5), tip = [cx + 0.05, H, cz - 0.04], pos = [], col = [];
    const face = (...pts) => { for (const p of pts) { const s = 0.55 + 0.45 * Math.min(1, p[1] / H); pos.push(...p); col.push(s, s, s * 0.94); } };
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; face(low[i], mid[i], low[j]); face(low[j], mid[i], mid[j]); face(mid[i], tip, mid[j]); }
    return [pos, col];
  };
  const lobes = [dome(-0.28, 0.05, 0.58, 1, 5), dome(0.42, -0.1, 0.48, 0.72, 6)];
  const shrub = leafUV(rounded(withColors(lobes.flatMap((l) => l[0]), lobes.flatMap((l) => l[1]))), 1);
  // a tuft: three cards painted with fine grass, fanning outward from the middle so it looks full from above too (two
  // upright cards read as a brown cross there). Each is drawn from both sides, because a
  // double-sided material turns the normal over on the far side and leaves half the cards black
  const cards = [], cardColors = [], cardUV = [];
  for (const a of [0.2, 0.2 + Math.PI * 2 / 3, 0.2 + Math.PI * 4 / 3]) {
    // half-width c, s along the card; it stands lo from the middle and its top leans out to hi
    const c = Math.cos(a) * 0.85, s = Math.sin(a) * 0.85, n = [Math.sin(a), -Math.cos(a)], lo = -0.12, hi = 0.75, y = 0.86;
    const q = [[-c * 0.7 + n[0] * lo, 0, -s * 0.7 + n[1] * lo, 0, 0], [c * 0.7 + n[0] * lo, 0, s * 0.7 + n[1] * lo, 1, 0], [c + n[0] * hi, y, s + n[1] * hi, 1, 1], [-c + n[0] * hi, y, -s + n[1] * hi, 0, 1]];
    for (const i of [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]) { cards.push(...q[i].slice(0, 3)); cardUV.push(q[i][3], q[i][4]); const k = q[i][1] ? 1 : 0.75; cardColors.push(k, k, k * 0.95); }
  }
  const tuft = withColors(cards, cardColors);
  tuft.setAttribute("uv", new THREE.Float32BufferAttribute(cardUV, 2));
  // the cards take the ground's light, not their own steep faces'
  for (let i = 0, n = tuft.attributes.normal; i < n.count; i++) n.setXYZ(i, 0, 1, 0);

  const obj = new THREE.Object3D(), tone = new THREE.Color();
  // place one shape at every spot in a list, turned and tinted at random (seeded)
  const plant = (name, geometry, material, list, color, seed) => {
    if (!list.length) return;
    const r = seeded(seed), mesh = new THREE.InstancedMesh(geometry, material, list.length);
    list.forEach((p, i) => {
      const wide = 0.88 + r() * 0.12;
      obj.position.set(p.x, groundY(p.x, p.z) - 0.02, p.z); obj.rotation.set(0, r() * 6.283, 0); obj.scale.set(p.s * wide, p.s, p.s * wide);
      obj.updateMatrix(); mesh.setMatrixAt(i, obj.matrix);
      if (color) mesh.setColorAt(i, color(r, p));
    });
    mesh.name = `ore-grounds-${name}`; mesh.castShadow = name !== "tufts"; mesh.receiveShadow = true;
    mesh.instanceMatrix.needsUpdate = true; mesh.computeBoundingSphere();
    group.add(mesh);
  };
  // spring greens on the trees; duller greens and olive on the scrub
  const leafColor = (r) => tone.setHSL(0.19 + r() * 0.06, 0.27 + r() * 0.13, 0.31 + r() * 0.1);
  const scrubColor = (r) => (r() < 0.35 ? tone.setHSL(0.16 + r() * 0.03, 0.3, 0.3 + r() * 0.07) : leafColor(r));
  plant("trees-a", crownA, M.leaf, trees.filter((_, i) => i % 2 === 0), leafColor, 31);
  plant("trees-b", crownB, M.leaf, trees.filter((_, i) => i % 2 === 1), leafColor, 32);
  plant("trunks", trunk, M.bark, trees, null, 33);
  plant("shrubs", shrub, M.leaf, shrubs, scrubColor, 34);
  plant("tufts", tuft, M.blade, tufts, (r, p) => { const k = 0.8 + r() * 0.3; return tone.setRGB(p.tint[0] * k, p.tint[1] * k, p.tint[2] * k, THREE.SRGBColorSpace); }, 35);
  return group;
}
