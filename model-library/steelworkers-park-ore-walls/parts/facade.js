/*
 * FACADE: the detail on the ore walls' faces.
 *
 * buildFacade({ THREE, dims, materials, pits }) returns a THREE.Group in the model's local metres (round dims.CENTRE).
 * It paints the four shared concrete materials (face, top, broken, low) by setting their maps, since the massing's UVs are
 * in metres, and adds the parts that stand off the walls: the climbing wall's fittings, the end blocks' openings, steel
 * channels, sockets, bent bars, loose concrete and weeds on the tops.
 *
 * Where it comes from (private/): concrete and streaks, cpd-climbing, cpd-patrons, wttw-01 to -03; climbing fittings, the
 * same and CLIMB in dims.js; end block and channels, ssw-ore-walls; bars, wttw-02. ASSUMED parts are marked below.
 * Counts: group.userData.counts.
 */

// noise that repeats every (px, py) cells, 0 to 1, so the textures tile without a seam
function tileNoise(rnd, px, py) {
  const grid = Float32Array.from({ length: px * py }, rnd), s = (t) => t * t * (3 - 2 * t);
  return (u, v) => {                                                           // u, v: 0 to 1 across the image
    const x = u * px, y = v * py, i = Math.floor(x), j = Math.floor(y), a = s(x - i), b = s(y - j);
    const at = (m, n) => grid[((n % py) + py) % py * px + ((m % px) + px) % px];
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  };
}

// paint a canvas a pixel at a time: shade(u, v, i, j) returns [r, g, b], with v = 0 at the bottom of the image
function paint(w, h, shade, after) {
  const canvas = document.createElement("canvas"); canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext("2d"), img = ctx.createImageData(w, h);
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) {
    const c = shade((i + 0.5) / w, 1 - (j + 0.5) / h, i, j);
    img.data[k] = c[0]; img.data[k + 1] = c[1]; img.data[k + 2] = c[2]; img.data[k + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  if (after) after(ctx);
  return canvas;
}

const FOOT = -3.2;                                                             // the textures start below the pits' floor
const clamp = (t) => Math.max(0, Math.min(1, t));

/*
 * Weathered board-formed concrete for an upright wall. The image covers `wide` metres by the height from FOOT to `ceil`;
 * `top` is the wall's top, where the dark streaks start. A joint falls every `bay` metres.
 */
function wallCanvas(rnd, W, H, { wide, ceil, top, bay, base, holes, streaks = 1 }) {
  const high = ceil - FOOT, cloud = tileNoise(rnd, 9, 5), blot = tileNoise(rnd, 38, 17), grit = tileNoise(rnd, 260, 170);
  const run = tileNoise(rnd, 170, 4), broad = tileNoise(rnd, 23, 2), rust = tileNoise(rnd, 60, 3), wave = tileNoise(rnd, 30, 9);
  // boards about 0.2 m high, each a slightly different tone; a darker pour line about every 1.5 m
  const boards = Array.from({ length: Math.ceil(high / 0.2) + 1 }, () => rnd() - 0.5);
  const px = (m) => m / wide * W, py = (y) => (ceil - y) / high * H;
  return paint(W, H, (u, v) => {
    const y = FOOT + v * high, below = top - y, g = rnd() - 0.5;
    const yy = y + (wave(u, v) - 0.5) * 0.12, board = Math.floor((yy - FOOT) / 0.2), seam = (yy - FOOT) / 0.2 - board;
    let l = 0.9 + (cloud(u, v) - 0.5) * 0.24 + (blot(u, v) - 0.5) * 0.16 + (grit(u, v) - 0.5) * 0.16 + g * 0.17;
    l += (boards[clamp(board / (boards.length - 1)) * (boards.length - 1) | 0] || 0) * 0.05;
    if (seam < 0.12) l -= 0.045;
    const pour = (yy + 30) % 1.5;
    if (pour < 0.05) l -= 0.12 * blot(u + 0.3, v);
    // water streaks from the top: narrow ones that fade in 3 to 9 m, and broad stains
    const narrow = clamp((run(u, v * 0.25) - 0.56) * 3.4), wideStain = clamp((broad(u, 0.2) - 0.62) * 3);
    const fade = clamp(1 - below / (3 + 7 * broad(u + 0.37, 0.7)));
    l -= (narrow * fade * 0.3 + wideStain * clamp(1 - below / 8) * 0.24) * streaks;
    // the spalled, sooty top edge, and a damp foot
    const ragged = 0.12 + 0.4 * blot(u, 0.5) * grit(u, 0.3) * 2;
    if (below < ragged) l -= 0.24 * streaks;
    l -= clamp((0.5 - y) / 1.6) * 0.1 * (0.5 + blot(u, v));
    const r = clamp((rust(u, 0.4) - 0.72) * 5) * clamp(1 - below / 3.4) * (0.4 + 0.6 * grit(u, v));
    const pale = clamp((blot(u + 0.51, v * 1 + 0.2) - 0.8) * 4) * 0.12;
    l += pale;
    return [base[0] * l * (1 - r * 0.12), base[1] * l * (1 - r * 0.32), base[2] * l * (1 - r * 0.52)];
  }, (ctx) => {
    ctx.lineCap = "round";
    // a ragged vertical joint, chipped along its length
    for (let x = bay / 2, n = 0; x < wide; x += bay, n++) {
      const open = [1, 0.45, 0.75, 0.35, 0.85, 0.5][n % 6];                    // some joints have opened up, some are hairlines
      let jx = px(x);
      for (let y = py(top); y < H; y += 5) {
        const nx = px(x) + (jx - px(x)) * 0.7 + (rnd() - 0.5) * 2.6;
        ctx.strokeStyle = `rgba(38,32,25,${0.3 + rnd() * 0.4})`; ctx.lineWidth = 0.7 + rnd() * rnd() * 3 * open;
        ctx.beginPath(); ctx.moveTo(jx, y); ctx.lineTo(nx, y + 5); ctx.stroke(); jx = nx;
      }
    }
    // hairline cracks, some with white lime in them
    for (let n = 0; n < 16; n++) {
      let x = rnd() * W, y = py(top) + rnd() * (H - py(top)) * 0.8, a = rnd() * 6.28;
      ctx.strokeStyle = n % 3 ? "rgba(52,44,34,0.45)" : "rgba(232,226,212,0.5)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let k = 0; k < 14; k++) { a += (rnd() - 0.5) * 1.1; x += Math.cos(a) * 7; y += Math.sin(a) * 7; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    // round form-tie holes, a few with a rust run below
    for (let n = 0; n < holes; n++) {
      const x = rnd() * W, y = py(0.8 + rnd() * (top - 1.4)), s = px(0.05);
      if (n % 3 === 0) { const g = ctx.createLinearGradient(0, y, 0, y + 70); g.addColorStop(0, "rgba(104,56,26,0.5)"); g.addColorStop(1, "rgba(104,56,26,0)"); ctx.fillStyle = g; ctx.fillRect(x - s, y, s * 2, 70); }
      ctx.fillStyle = "rgba(34,28,22,0.85)"; ctx.beginPath(); ctx.ellipse(x, y, s, s * H * wide / (W * high), 0, 0, 7); ctx.fill();
    }
  });
}

// broken concrete or a wall's flat top: pebbles, dirt and dark pits, the same scale both ways
function roughCanvas(rnd, size, base, dirt, pebbles) {
  const a = tileNoise(rnd, 5, 5), b = tileNoise(rnd, 19, 19), c = tileNoise(rnd, 90, 90);
  return paint(size, size, (u, v) => {
    const l = 0.92 + (a(u, v) - 0.5) * 0.3 + (b(u, v) - 0.5) * 0.24 + (c(u, v) - 0.5) * 0.2 + (rnd() - 0.5) * 0.14, d = clamp((a(u + 0.4, v + 0.2) * 0.6 + b(u, v) * 0.4 - 0.52) * 4);
    return base.map((k, i) => (k * (1 - d) + dirt[i] * d) * l);
  }, (ctx) => {
    for (let n = 0; n < pebbles; n++) {
      const t = rnd(); ctx.fillStyle = t < 0.4 ? "rgba(50,42,32,0.5)" : t < 0.8 ? "rgba(214,204,184,0.5)" : "rgba(128,104,78,0.6)";
      ctx.beginPath(); ctx.ellipse(rnd() * size, rnd() * size, 0.8 + rnd() * 2.4, 0.7 + rnd() * 1.6, rnd() * 3, 0, 7); ctx.fill();
    }
  });
}

export function buildFacade({ THREE, dims, materials, pits = false }) {
  const { WALLS, axisZ, halfAt, END_BLOCK, STUMPS, CLIMB, BATTER, TOP_HALF, seeded } = dims;
  const group = new THREE.Group(); group.name = "facade";
  const LEAN = Math.atan(BATTER), A = WALLS.A, B = WALLS.B;

  /* ---- the concrete: maps on the shared materials ---- */
  // one image covering `wide` by `high` metres, its bottom left corner at (x, y) in the massing's UVs
  const texture = (canvas, wide, high, x = 0, y = 0, color = true) => {
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / wide, 1 / high); t.offset.set(-x / wide, -y / high);
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const BAY = 5.2, wide = BAY * 6;
  // the climbing wall's left-hand joint is at x 360.4 (photo): half a bay in from the image's edge
  const faceMap = texture(wallCanvas(seeded(11), 1024, 1024, { wide, ceil: 9.9, top: A.top, bay: BAY, base: [212, 187, 148], holes: 34 }), wide, 9.9 - FOOT, 360.4 - BAY / 2, FOOT);
  // the low walls' color is ASSUMED: the aerials show their tops as pale as the high walls'
  const lowMap = texture(wallCanvas(seeded(23), 1024, 512, { wide, ceil: 6, top: 5.7, bay: BAY, base: [206, 185, 150], holes: 16, streaks: 0.45 }), wide, 6 - FOOT, 0, FOOT);
  const topMap = texture(roughCanvas(seeded(31), 512, [190, 180, 160], [122, 112, 84], 1500), 9, 9);
  const brokenMap = texture(roughCanvas(seeded(37), 512, [208, 185, 148], [150, 130, 98], 1300), 5, 5);
  // coarse gravel in the concrete, for close up
  const g1 = seeded(41), n1 = tileNoise(g1, 24, 24), n2 = tileNoise(g1, 120, 120);
  const gritCanvas = paint(512, 512, (u, v) => { const l = 90 + n1(u, v) * 60 + n2(u, v) * 70 + g1() * 30; return [l, l, l]; });
  const grit = texture(gritCanvas, 3.4, 3.4, 0, 0, false);
  // slow changes of tone along the whole 780 m, so the 31 m image doesn't show its repeats from the air
  const g2 = seeded(43), s1 = tileNoise(g2, 26, 2), s2 = tileNoise(g2, 110, 2);
  const tone = texture(paint(1024, 16, (u, v) => { const l = 255 * clamp(0.5 + s1(u, v) * 0.42 + s2(u, v) * 0.24); return [l, l, l]; }), 790, 60, -395, -10, false);
  for (const [m, map, bump] of [[materials.face, faceMap, 1.1], [materials.low, lowMap, 1.1], [materials.top, topMap, 1.4], [materials.broken, brokenMap, 2.2]]) {
    m.map = map; m.color.set(0xffffff); m.bumpMap = grit; m.bumpScale = bump;
    if (m !== materials.broken) { m.aoMap = tone; m.aoMapIntensity = 1; }
    m.needsUpdate = true;
  }

  /* ---- the parts' own materials ---- */
  const mat = (name, color, more = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...more }); m.name = `ore-wall-${name}`; return m; };
  const g3 = seeded(47), grain = tileNoise(g3, 128, 5), age = tileNoise(g3, 8, 6), PLANKS = 8, tones = Array.from({ length: PLANKS }, () => 0.86 + g3() * 0.24);
  const woodCanvas = paint(256, 256, (u, v) => {
    const p = Math.floor(u * PLANKS), e = u * PLANKS - p, l = tones[p] * (0.84 + grain(u, v) * 0.26) * (0.9 + age(u, v) * 0.2) * (e < 0.07 ? 0.38 : 1);
    return [176 * l, 150 * l, 116 * l];
  });
  const mats = {
    wood: mat("planks", 0xffffff, { map: texture(woodCanvas, PLANKS * 0.15, 2.4) }),
    galvanized: mat("galvanized", 0xa9b0b3, { roughness: 0.6, metalness: 0.2 }),
    steel: mat("old-steel", 0x35291f), dark: mat("openings", 0x1a1713), rust: mat("rust", 0x7a4a2c), sign: mat("sign", 0xcfdc3c),
    weed: mat("weeds", 0x7f8748, { side: THREE.DoubleSide, emissive: 0x3c4220 }),
  };
  // rust runs from a sill: columns of different lengths, fading downward, on a clear ground (1.6 m a side)
  const g4 = seeded(59), drip = tileNoise(g4, 26, 1), speck = tileNoise(g4, 40, 30), runs = paint(128, 128, () => [104, 58, 32], (ctx) => {
    const img = ctx.getImageData(0, 0, 128, 128);
    for (let k = 0; k < 128 * 128; k++) { const u = (k % 128) / 128, down = Math.floor(k / 128) / 128, long = drip(u, 0) * 1.25; img.data[k * 4 + 3] = 225 * clamp((long - down) * 2.4) * (0.45 + 0.55 * speck(u, down)); }
    ctx.putImageData(img, 0, 0);
  });
  mats.stain = mat("rust-runs", 0xffffff, { map: texture(runs, 1.61, 1.61), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const HOLDS = [["green", 0x1c8a58], ["red", 0xc2353a], ["yellow", 0xe2b425], ["blue", 0x24588f]];

  /* ---- helpers: static parts are merged into one mesh per material ---- */
  const bags = {};
  const bag = (name) => (bags[name] ||= { p: [], n: [], uv: [] });
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // add any geometry, moved by a matrix; boxes get UVs in metres (planks run along the box's height)
  const add = (name, geometry, matrix, size) => {
    const g = geometry.index ? geometry.toNonIndexed() : geometry, b = bag(name), uv = g.attributes.uv, nrm = g.attributes.normal.array;
    for (let i = 0; i < uv.count; i++) {
      const [w, h, d] = size || [1, 1, 1], ax = Math.abs(nrm[i * 3]) > 0.5, ay = Math.abs(nrm[i * 3 + 1]) > 0.5;
      b.uv.push(uv.getX(i) * (ax ? d : w), uv.getY(i) * (ay ? d : h));
    }
    g.applyMatrix4(matrix);
    b.p.push(...g.attributes.position.array); b.n.push(...g.attributes.normal.array);
  };
  const place = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")).setPosition(x, y, z);
  const box = (name, w, h, d, matrix) => add(name, new THREE.BoxGeometry(w, h, d), matrix, [w, h, d]);
  // a flat polygon (3 or 4 corners, anticlockwise from outside) with UVs in metres along its first edge
  const poly = (name, ...pts) => {
    const b = bag(name), e = pts[1].clone().sub(pts[0]).normalize(), n = e.clone().cross(pts[2].clone().sub(pts[0])).normalize(), f = n.clone().cross(e);
    for (let i = 1; i < pts.length - 1; i++) for (const p of [pts[0], pts[i], pts[i + 1]]) { const q = p.clone().sub(pts[0]); b.p.push(p.x, p.y, p.z); b.n.push(n.x, n.y, n.z); b.uv.push(q.dot(e), q.dot(f)); }
  };
  // a point `out` metres off wall w's south face at (x, y), and a matrix that lies an object flat against it there
  const south = (w, x, y, out = 0) => V(x, y + out * Math.sin(LEAN), axisZ(w, x) + halfAt(w, y) + out * Math.cos(LEAN));
  const yaw = (w) => Math.atan(-w.slope);
  const flat = (w, x, y, out = 0, rz = 0) => { const p = south(w, x, y, out); return place(p.x, p.y, p.z, -LEAN, yaw(w), rz); };
  const rnd = seeded(53);

  /* ---- the climbing wall ---- */
  // a hollow plank shape from its profile [y, metres off the wall], top to bottom: fronts, two sides, closed against the wall
  const plankShape = (x0, x1, profile) => {
    const at = (x) => profile.map(([y, out]) => V(x, y, axisZ(A, x) + halfAt(A, y) + out)), l = at(x0), r = at(x1);
    for (let i = 0; i < profile.length - 1; i++) poly("wood", l[i + 1], r[i + 1], r[i], l[i]);
    for (let i = 1; i < profile.length - 1; i++) { poly("wood", l[0], l[i + 1], l[i]); poly("wood", r[0], r[i], r[i + 1]); }
  };
  const bx = CLIMB.box, ch = CLIMB.chute, IN = -0.06;                          // the edges go 6 cm into the wall
  const boxProfile = [[bx.y1, IN], [bx.y1 - 0.42, bx.out], [bx.y0, IN]];
  const chuteProfile = [[ch.y1 - 0.08, IN], [7.2, ch.out * 0.75], [ch.y0 + 0.14, ch.out * 0.8], [ch.y0, IN]];
  plankShape(bx.x0, bx.x1, boxProfile); plankShape(ch.x0, ch.x1, chuteProfile);
  // the rails across the chute's bend and foot, and along the box's front edge
  const rail = (x0, x1, y, out) => { const x = (x0 + x1) / 2; box("wood", x1 - x0 + 0.12, 0.12, 0.14, place(x, y, axisZ(A, x) + halfAt(A, y) + out, 0, yaw(A))); };
  rail(ch.x0, ch.x1, 7.2, ch.out * 0.75); rail(ch.x0, ch.x1, ch.y0 + 0.14, ch.out * 0.8); rail(bx.x0, bx.x1, bx.y1 - 0.42, bx.out);
  // timber along the wall's top edge
  const tp = CLIMB.topPlank, tx = (tp.x0 + tp.x1) / 2;
  box("wood", tp.x1 - tp.x0, 0.14, 0.75, place(tx, A.top + 0.06, axisZ(A, tx) + TOP_HALF - 0.22, 0, yaw(A)));
  // the galvanized frame on top: posts on base plates, a rail, and a belay drum between each pair of posts
  const fr = CLIMB.frame, gap = (fr.x1 - fr.x0) / (fr.posts - 1), back = TOP_HALF - 0.75;
  const pipe = (r, l, m, sides = 8) => add("galvanized", new THREE.CylinderGeometry(r, r, l, sides, 1), m);
  for (let i = 0; i < fr.posts; i++) {
    const x = fr.x0 + i * gap, z = axisZ(A, x) + back;
    pipe(0.07, fr.above, place(x, A.top + fr.above / 2, z)); box("galvanized", 0.34, 0.05, 0.34, place(x, A.top + 0.02, z));
    if (i === fr.posts - 1) continue;
    const mx = x + gap / 2, mz = axisZ(A, mx) + back, my = A.top + fr.above;
    box("galvanized", 0.06, 0.34, 0.06, place(mx, my - 0.2, mz + 0.1)); pipe(0.19, 0.16, place(mx, my - 0.52, mz + 0.1), 12);
    add("blue", new THREE.CylinderGeometry(0.15, 0.15, 0.2, 12, 1), place(mx, my - 0.52, mz + 0.1));
  }
  const fx = (fr.x0 + fr.x1) / 2;
  pipe(0.06, fr.x1 - fr.x0 + 0.5, place(fx, A.top + fr.above, axisZ(A, fx) + back, 0, yaw(A), Math.PI / 2));

  // the holds: a jittered grid, thick on the main panel and low down to its west, bolted on whatever is there
  const holds = HOLDS.map(() => []), h = CLIMB.holds;
  // how far a plank shape stands off the wall at (x, y), or 0
  const off = (x, y) => {
    for (const [s, prof] of [[bx, boxProfile], [ch, chuteProfile]]) if (x > s.x0 - 0.1 && x < s.x1 + 0.1) for (let i = 0; i < prof.length - 1; i++) {
      const [ya, oa] = prof[i], [yb, ob] = prof[i + 1];
      if (y <= ya && y >= yb) return x < s.x0 + 0.12 || x > s.x1 - 0.12 ? -1 : Math.max(0, oa + (ob - oa) * (ya - y) / (ya - yb));
    }
    return 0;
  };
  const hold = (x, y) => {
    if (Math.abs(x - 352.2) < 0.85 && Math.abs(y - 2) < 0.45) return;           // the notice boards are there
    const o = off(x, y); if (o < 0) return;
    const t = rnd(), k = t < 0.36 ? 0 : t < 0.64 ? 1 : t < 0.88 ? 2 : 3, s = 0.75 + rnd() * 0.6;
    const z = axisZ(A, x) + halfAt(A, y) + o + 0.02;
    holds[k].push(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(-LEAN, 0, rnd() * 6.28, "XYZ")), V(0.105 * s, 0.075 * s, 0.08 * s)));
  };
  for (let y = h.y0; y < h.y1; y += 0.62) for (let x = 360.7; x < h.x1; x += 0.64) if (rnd() < 0.9) hold(x + (rnd() - 0.5) * 0.44, y + (rnd() - 0.5) * 0.42);
  for (let y = h.y0; y < 3.3; y += 0.55) for (let x = h.x0; x < 360.5; x += 0.62) if (rnd() < 0.86) hold(x + (rnd() - 0.5) * 0.44, y + (rnd() - 0.5) * 0.4);
  const lump = new THREE.IcosahedronGeometry(1, 0);

  // the plain yellow notice boards either side, two together; left blank
  for (const x of [352.2, 372.5]) for (const dx of [-0.36, 0.36]) box("sign", 0.64, 0.6, 0.06, flat(A, x + dx, 2.0, 0.02));

  /* ---- openings, sockets and old steel ---- */
  // two rusted openings near the top of A's east piece, their old bars across them
  for (const [x, y, w, t] of [[348.6, 8.2, 1.9, 0.6], [376.6, 7.85, 1.5, 0.5]]) {
    box("dark", w, t, 0.1, flat(A, x, y)); box("rust", w + 0.2, 0.09, 0.2, flat(A, x, y + t / 2, 0)); box("rust", w + 0.2, 0.07, 0.16, flat(A, x, y - t / 2, 0));
    for (let i = 0; i < 4; i++) box("rust", 0.06, t, 0.16, flat(A, x + (i - 1.5) * w / 4, y));
  }
  // small square sockets just under the top (photo: east piece, and the west piece by the breach)
  const socket = (x) => box("dark", 0.24, 0.2, 0.08, flat(A, x, A.top - 0.42));
  for (let x = 351; x < 377; x += 2.6) if (x < ch.x0 - 0.3 || x > ch.x1 + 0.3) socket(x);
  for (let x = 262; x < 314; x += 2.6) socket(x);
  // a broken run of dark steel along A's top edge, east of the climbing wall
  for (let x = 371.8; x < 377;) { const l = 0.9 + rnd() * 1.5; box("steel", l, 0.16, 0.3, place(x + l / 2, A.top + 0.05, axisZ(A, x) + TOP_HALF - 0.05, rnd() * 0.12, yaw(A), (rnd() - 0.5) * 0.05)); x += l + 0.15 + rnd() * 0.5; }
  // upright channels on B's leaning south face near the end, one brace fallen across them
  for (const [x, y0, y1] of [[371.6, 6.0, 8.9], [373.0, 5.4, 9.1], [374.3, 5.5, 9.2]]) {
    const y = (y0 + y1) / 2, l = y1 - y0;
    box("steel", 0.3, l, 0.05, flat(B, x, y, 0.05)); for (const s of [-1, 1]) box("steel", 0.05, l, 0.24, flat(B, x + s * 0.15, y, 0.12));
  }
  box("steel", 0.07, 3.6, 0.07, flat(B, 371.9, 6.9, 0.28, 0.5));

  // the end blocks: openings, a plate and rust on the east face; a well, bolts and weeds on top
  const X = END_BLOCK.x1;
  for (const w of [A, B]) {
    const s = axisZ(w, X) + halfAt(w, 2.9), H = w.top + END_BLOCK.rise;
    const panel = (name, from, width, y0, y1, out) => box(name, out * 2, y1 - y0, width, place(X, (y0 + y1) / 2, s - from - width / 2));
    for (const [from, width] of [[1.5, 1.5], [3.55, 0.8]]) {
      panel("dark", from, width, 2.4, 3.35, 0.03);
      panel("rust", from - 0.08, width + 0.16, 3.35, 3.46, 0.09); panel("rust", from - 0.05, width + 0.1, 2.33, 2.4, 0.07);
      // rust runs below the sill: one see-through panel
      const z1 = s - from + 0.05, z0 = z1 - width - 0.1;
      poly("stain", V(X + 0.025, 0.75, z1), V(X + 0.025, 0.75, z0), V(X + 0.025, 2.36, z0), V(X + 0.025, 2.36, z1));
    }
    panel("steel", 2.75, 0.75, 0.75, 1.45, 0.04);
    const n = axisZ(w, X) - halfAt(w, 0), mx = (END_BLOCK.x0 + X) / 2, mz = (n + axisZ(w, X) + halfAt(w, H)) / 2;
    box("dark", 1.3, 0.06, 1.3, place(mx, H, mz));
    for (const [dx, dz, a, b] of [[0, -0.73, 1.62, 0.16], [0, 0.73, 1.62, 0.16], [-0.73, 0, 0.16, 1.3], [0.73, 0, 0.16, 1.3]]) box("rust", a, 0.2, b, place(mx + dx, H + 0.06, mz + dz));
    for (let i = 0; i < 7; i++) box("rust", 0.05, 0.55, 0.05, place(END_BLOCK.x0 + 0.35 + i * 0.53, H + 0.2, axisZ(w, X) + halfAt(w, H) - 0.35, (rnd() - 0.5) * 0.4, 0, (rnd() - 0.5) * 0.4));
  }

  /* ---- bent bars at the breaks (their number and places are ASSUMED) ---- */
  const topOf = (id, x) => { const p = STUMPS[id]; for (let i = 0; i < p.length - 1; i++) if (x <= p[i + 1][0]) return p[i][1] + (p[i + 1][1] - p[i][1]) * (x - p[i][0]) / (p[i + 1][0] - p[i][0]); return p[p.length - 1][1]; };
  const bar = (p, dir, size = 1) => {
    const l = (0.5 + rnd() * 0.8) * size, a = V(...dir).normalize(), c = [p.clone().addScaledVector(a, -0.7), p.clone().addScaledVector(a, l * 0.55)];
    c.push(c[1].clone().add(V((rnd() - 0.5) * 0.7, (rnd() - 0.75) * 0.7, (rnd() - 0.5) * 0.7).multiplyScalar(l)));
    add("rust", new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c), 6, 0.022, 4), new THREE.Matrix4());
  };
  // [wall, bars at each place, length, places]: A's photo (wttw-02) shows almost none, so a few short ones
  for (const [id, each, size, xs] of [["A", 1, 0.45, [317.4, 321, 325.4, 338, 341.6, 344.8]], ["B", 2, 1, [316.1, 316.6, 318.4, 320.6, 322.3]]])
    for (const at of xs) for (let k = 0; k < each; k++) { const w = WALLS[id], x = at + rnd() * 0.3; bar(V(x, topOf(id, x) - 0.15, axisZ(w, x) + (rnd() - 0.5) * 1.2), [x < 331 ? 0.8 : -0.8, 0.7, (rnd() - 0.5) * 0.8], size); }
  // and out of B's east piece, which ends in a flat broken face
  const bx0 = B.pieces[1][0];
  for (let i = 0; i < 9; i++) { const y = 1.5 + rnd() * 7.2; bar(V(bx0, y, axisZ(B, bx0) + (rnd() - 0.5) * 1.6 * halfAt(B, y)), [-1, 0.1, 0]); }

  /* ---- loose concrete and weeds along the tops (ASSUMED places; the photos show both) ---- */
  const chips = [], blades = bag("weed");
  // a tuft: thin upright triangles fanning out from one point
  const tuft = (x, y, z, size) => { for (let i = 0; i < 7; i++) {
    const a = rnd() * 6.28, r = size * (0.2 + rnd() * 0.5), t = size * (0.6 + rnd() * 0.6), w = 0.035 + size * 0.03, c = Math.cos(a), s = Math.sin(a);
    blades.p.push(x - s * w, y, z + c * w, x + s * w, y, z - c * w, x + c * r, y + t, z + s * r);
    blades.n.push(0, 1, 0, 0, 1, 0, 0, 1, 0); blades.uv.push(0, 0, 1, 0, 0, 1);
  } };
  for (const w of [A, B]) for (const [x0, x1] of w.pieces) for (let x = x0 + 1 + rnd() * 3; x < Math.min(x1, END_BLOCK.x0) - 0.5; x += x > 250 ? 0.7 + rnd() * 1.8 : 3 + rnd() * 6) {
    if (w === A && x > tp.x0 - 0.4 && x < tp.x1 + 0.4) continue;
    if (dims.JOINTS[w === A ? "A" : "B"].some(([j]) => Math.abs(j - x) < 1.1)) continue;    // nothing over a notch
    const side = rnd() < 0.5 ? -1 : 1, z = axisZ(w, x) + side * (TOP_HALF - 0.12 - rnd() * 0.12), s = 0.1 + rnd() * 0.16;
    chips.push(new THREE.Matrix4().compose(V(x, w.top + s * 0.1, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd() * 0.5, rnd() * 6, rnd() * 0.5)), V(s * 1.9, s * 0.75, s)));
    if (rnd() < 0.42) tuft(x + 0.4, w.top - 0.02, axisZ(w, x) + (rnd() - 0.5) * 1.9, 0.3 + rnd() * 0.35);
  }
  for (const w of [A, B]) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; tuft((END_BLOCK.x0 + X) / 2 + Math.cos(a) * 1.4, w.top + END_BLOCK.rise - 0.02, axisZ(w, X) - 0.75 + Math.sin(a) * 1.35, 0.45 + rnd() * 0.5); }

  /* ---- into the scene: merged meshes, then the instances ---- */
  const holdMats = Object.fromEntries(HOLDS.map(([name, color]) => [name, mat(`hold-${name}`, color, { roughness: 0.7 })]));
  for (const [name, b] of Object.entries(bags)) {
    const g = new THREE.BufferGeometry();
    for (const [key, list, n] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.uv, 2]]) g.setAttribute(key, new THREE.Float32BufferAttribute(list, n));
    const mesh = new THREE.Mesh(g, mats[name] || holdMats[name]); mesh.name = `facade-${name}`; mesh.receiveShadow = true; mesh.castShadow = name !== "stain"; group.add(mesh);
  }
  const instances = (name, geometry, material, list) => {
    const mesh = new THREE.InstancedMesh(geometry, material, list.length); list.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.name = `facade-${name}`; mesh.castShadow = mesh.receiveShadow = true; mesh.computeBoundingSphere?.(); group.add(mesh);
  };
  HOLDS.forEach(([name], i) => instances(`holds-${name}`, lump, holdMats[name], holds[i]));
  instances("chips", new THREE.DodecahedronGeometry(1, 0), materials.broken, chips);

  let triangles = 0; const used = new Set();
  group.traverse((o) => { if (o.isMesh) { triangles += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); used.add(o.material); } });
  used.delete(materials.broken);
  group.userData.counts = { triangles, materials: used.size };
  return group;
}
