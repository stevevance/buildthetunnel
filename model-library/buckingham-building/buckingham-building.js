/*
 * The Buckingham (Buckingham Building), 59-67 E. Van Buren St., the Loop, Chicago: Holabird & Root, designed 1927-29, opened 1930,
 * 27 stories. Art Deco offices, first planned as the New Athenaeum and later the Socony-Vacuum Building; on the National Register
 * (2000, no. 00000942); student apartments since about 2008. For Chicago Cityscape's Development Map.
 *
 *   import { buildBuckinghamBuilding, BUCKINGHAM_BUILDING_CENTRE } from "./buckingham-building.js";
 *   scene.add(buildBuckinghamBuilding({ THREE, origin: BUCKINGHAM_BUILDING_CENTRE }));
 *
 * Where the dimensions come from (sources and licenses are in buckingham-building.md):
 *   measured   position and outline (OpenStreetMap); roof levels 84.5, 91.4 and 95 m and the 9 m light-court roof (2022 LiDAR); the notch
 *              (floor plan in the National Register nomination); rooftop units in plan (2025 aerial)
 *   scaled     window rhythm, floor height, granite base, painted bands (a 2012 photo of the front and west wall, by solving its camera);
 *              the light court's windows (a 2013 photo)
 *   described  the crown, floors 22-26, the entrance and the south wall's top band (the nomination's text; photos show little of them)
 *   assumed    recess depths, parapet heights, the south wall's window spacing, the alley and south base walls, rooftop units' details, aging
 *
 * 20,220 triangles, 13 materials. Replaces OpenStreetMap way 145204661.
 * Not drawn: the west wall's mural (only its red ground), banners, signs, the parking lot and the L.
 * Coordinates are local meters: x east, y up, z south; the street is y = 0. It needs a browser: the textures are painted on canvases.
 */
export const BUCKINGHAM_BUILDING_CENTRE = [-87.625424, 41.876772];
export const BUCKINGHAM_BUILDING_BBOX = [-87.625595, 41.876624, -87.625246, 41.876909];   // west, south, east, north

const W = 27.5, D = 29.4, HW = W / 2, HD = D / 2;
const TURN = 1.5 * Math.PI / 180, MID = [0.26, 0.18];         // Van Buren St.'s bearing, and the middle of the plan from the center
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

// Building coordinates (u east, w south, from the middle of the plan) to local meters from the center
const place = (u, w) => [MID[0] + u * Math.cos(TURN) + w * Math.sin(TURN), MID[1] - u * Math.sin(TURN) + w * Math.cos(TURN)];

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(BUCKINGHAM_BUILDING_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - BUCKINGHAM_BUILDING_CENTRE[1]) * KZ];
}

/** The basemap building the model replaces, as a closed ring [x, z, x, z, ...] of local meters round origin. */
export function buckinghamBuildingBuildingFootprints(origin = BUCKINGHAM_BUILDING_CENTRE) {
  const [cx, cz] = centreAt(origin), r = [[-HW, -HD], [HW, -HD], [HW, HD], [-HW, HD], [-HW, -HD]];
  return [r.flatMap(([u, w]) => { const [x, z] = place(u, w); return [x + cx, z + cz]; })];
}
export const buckinghamBuildingSite = buckinghamBuildingBuildingFootprints;

// ---------- heights, meters above the street ----------
const BASE = 8.35, MIDBASE = 11.45, PITCH = 3.185, WIN = 2.0;     // the granite's top at the outer and middle bays; floor to floor; window height
const STEP = BASE + 21 * PITCH, RIBBON = 81.3;                // the outer bays step back over floor 23; the 26th floor's window band
const ROOF = 84.5, LOW = 85.2, HIGH_ROOF = 91.4, HIGH = 92.4, COURT = 9.0, COURT_TOP = 10.0, PIT = 85.2, PIT_TOP = 86.0;
const sill = (n) => BASE + (n - 3) * PITCH, head = (n) => sill(n) + WIN;
// ---------- plan, meters from the northwest corner: a east, d south ----------
const LEG = 16.9, ARM = 16.9, TALL = 11.2, PIT_A = 5.8, PIT_D = 23.5;   // the notch's corner; the tall roof's north edge; the low southwest corner

const FRONT = 0xffffff, COPING = 0xc9c1b0, CREAM = 0xd6cab0, DARK_TC = 0x65564e, LIGHT_TC = 0xe2c3a4, SILL = 0xb59a80;
const FRAME = 0x24262a, METAL = 0xc9ccca, ALUM = 0x8d9293;

export function buildBuckinghamBuilding({ THREE, origin = BUCKINGHAM_BUILDING_CENTRE } = {}) {
  let seed = 1930;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };   // the same every build

  // ======== textures ========
  const paint = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const rgb = (c, k = 1, a = 1) => "rgba(" + c.map((v) => Math.max(0, Math.min(255, Math.round(v * k)))).join(",") + "," + a + ")";
  // soft blotches that wrap round the tile's edges, so no seam shows
  const blotches = (g, w, h, n, r0, r1, colors, a) => {
    for (let i = 0; i < n; i++) {
      const x = rnd() * w, y = rnd() * h, r = r0 + rnd() * (r1 - r0), c = colors[Math.floor(rnd() * colors.length)];
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        const q = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        q.addColorStop(0, rgb(c, 1, a)); q.addColorStop(1, rgb(c, 1, 0)); g.fillStyle = q; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  };
  // 6 m of running-bond brick, 88 courses high
  const bricks = (mortar, colors, spread, stain = 0.05) => paint(1024, 1024, (g, w, h) => {
    g.fillStyle = rgb(mortar); g.fillRect(0, 0, w, h);
    const rows = 88, cols = 28, bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = (c + (r % 2) / 2) * bw, k = 1 - spread / 2 + rnd() * spread;
      g.fillStyle = rgb(colors[Math.floor(rnd() * colors.length)], k);
      g.fillRect(x + 1, r * bh + 1, bw - 2, bh - 2); if (x + bw > w) g.fillRect(x - w + 1, r * bh + 1, bw - 2, bh - 2);
    }
    blotches(g, w, h, 30, 60, 230, [[70, 54, 44], [226, 200, 168]], stain);
  });
  const speckle = (base, n, spread) => (g, w, h) => {
    g.fillStyle = rgb(base); g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { g.fillStyle = rgb(base, 1 - spread / 2 + rnd() * spread, 0.5); g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); }
  };
  /*
   * The windows, eight across one picture: 0-3 one-over-one (shades at different heights), 4-6 three-over-three, 7 the arched
   * heads of floor 22.
   */
  const windows = (g, w, h) => {
    const cw = w / 8;
    for (let i = 0; i < 8; i++) {
      const x = i * cw, m = 9, q = g.createLinearGradient(0, 0, 0, h), three = i >= 4 && i < 7;
      g.fillStyle = "#26282c"; g.fillRect(x, 0, cw, h);
      q.addColorStop(0, "#8fa3b2"); q.addColorStop(0.5, "#64788a"); q.addColorStop(1, "#3f4c58"); g.fillStyle = q; g.fillRect(x + m, m, cw - 2 * m, h - 2 * m);
      const shade = [0, 0.32, 0.55, 0.14, 0.2, 0.5, 0, 0.1][i];
      if (shade) { g.fillStyle = "rgba(206,200,184,.72)"; g.fillRect(x + m, m, cw - 2 * m, (h - 2 * m) * shade); }
      g.fillStyle = "#26282c"; g.fillRect(x, h / 2 - 6, cw, 12);
      if (three) for (const k of [1, 2]) g.fillRect(x + m + (cw - 2 * m) * k / 3 - 2, 0, 5, h);
      if (i === 7) { g.fillStyle = "#6d4b3b"; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + cw, 0); g.lineTo(x + cw, 44); g.quadraticCurveTo(x + cw / 2, -14, x, 44); g.fill(); }
    }
  };
  /** A terra cotta panel's stylized lilies and drooping leaves, in greys to be tinted. */
  const lily = (g, w, h) => {
    speckle([214, 214, 214], 2500, 0.16)(g, w, h);
    const mx = w / 2; g.lineCap = "round";
    for (const [c, off] of [["rgba(70,64,60,.85)", 3], ["rgba(246,244,240,.9)", 0]]) {
      g.strokeStyle = c; g.lineWidth = 7;
      g.beginPath(); g.moveTo(mx + off, h * 0.08 + off); g.lineTo(mx + off, h * 0.92 + off); g.stroke();
      for (const s of [-1, 1]) for (const [y, r, dy] of [[0.22, 44, 30], [0.45, 52, 38], [0.7, 40, 26]]) {
        g.beginPath(); g.moveTo(mx + off, h * y + off); g.quadraticCurveTo(mx + s * r * 0.8 + off, h * y - 22 + off, mx + s * r + off, h * y + dy + off); g.stroke();
      }
    }
    g.strokeStyle = "rgba(90,84,80,.7)"; g.lineWidth = 4; for (const x of [w * 0.2, w * 0.8]) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    g.fillStyle = "rgba(60,54,50,.5)"; g.fillRect(0, h - 5, w, 5);
  };
  const TEX = {
    // [texture, meters across, meters up]; null meters: the picture is stretched over each piece
    brick: [bricks([160, 132, 110], [[182, 150, 124], [190, 158, 131], [174, 141, 116], [168, 137, 114], [196, 166, 140], [160, 128, 106]], 0.1), 6, 6],
    common: [bricks([168, 154, 130], [[170, 148, 116], [180, 157, 124], [160, 138, 108], [150, 130, 104], [188, 168, 136], [164, 140, 104]], 0.12, 0.04), 6, 6],
    slate: [bricks([84, 88, 96], [[72, 78, 90], [82, 88, 100], [62, 66, 76], [90, 94, 104]], 0.14), 6, 6],
    red: [paint(1024, 1024, (g, w, h) => {
      speckle([166, 72, 65], 9000, 0.12)(g, w, h); g.fillStyle = "rgba(96,32,32,.22)"; for (let r = 0; r < 88; r++) g.fillRect(0, r * h / 88, w, 2);
      blotches(g, w, h, 26, 60, 220, [[120, 44, 42], [182, 84, 76]], 0.16);
      for (let i = 0; i < 60; i++) { g.fillStyle = "rgba(190,170,140," + (0.15 + rnd() * 0.3) + ")"; g.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 14, 2 + rnd() * 6); }   // chipped paint
    }), 9, 9],
    granite: [paint(512, 512, (g, w, h) => {
      speckle([52, 52, 55], 9000, 0.5)(g, w, h); blotches(g, w, h, 10, 60, 160, [[80, 82, 88], [34, 34, 36]], 0.25);
      g.fillStyle = "rgba(20,20,22,.8)"; g.fillRect(0, 0, w, 3); g.fillRect(0, 0, 3, h);
    }), 2.1, 2.1],
    plain: [paint(256, 256, speckle([246, 246, 246], 5000, 0.16)), 2, 2],
    lily: [paint(256, 256, lily), null, null],
    windows: [paint(1024, 256, windows), null, null],
    // the base's shop windows
    shop: [paint(256, 512, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#9aa6ab"); q.addColorStop(0.5, "#6a7378"); q.addColorStop(1, "#40474b"); g.fillStyle = q; g.fillRect(0, 0, w, h);
      blotches(g, w, h, 16, 40, 130, [[206, 196, 170], [44, 48, 52]], 0.35);
    }), null, null],
    // the 26th floor's aluminum window band: two upright lights with a flat one above and below, 1.9 m a unit
    ribbon: [paint(512, 512, (g, w, h) => {
      g.fillStyle = "#a3a8a9"; g.fillRect(0, 0, w, h); const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#8fb0c6"); q.addColorStop(1, "#4d6678"); g.fillStyle = q;
      g.fillRect(24, 26, w - 48, 74); g.fillRect(24, 120, w / 2 - 34, 270); g.fillRect(w / 2 + 10, 120, w / 2 - 34, 270); g.fillRect(24, 410, w - 48, 76);
    }), 1.9, 3.2],
    // white roof membrane, with seams and stains
    white: [paint(1024, 1024, (g, w, h) => {
      speckle([224, 226, 224], 9000, 0.08)(g, w, h); blotches(g, w, h, 22, 60, 200, [[180, 184, 184], [242, 243, 242], [190, 182, 166]], 0.2);
      g.strokeStyle = "rgba(150,156,160,.5)"; g.lineWidth = 2; for (let x = 0; x < w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    }), 14, 14],
    gravel: [paint(512, 512, (g, w, h) => { speckle([168, 162, 148], 12000, 0.4)(g, w, h); blotches(g, w, h, 14, 40, 130, [[116, 110, 100], [206, 200, 186]], 0.25); }), 8, 8],
    // the light court's planting: sedum in patches
    green: [paint(512, 512, (g, w, h) => { speckle([104, 128, 62], 14000, 0.6)(g, w, h); blotches(g, w, h, 24, 30, 90, [[72, 98, 44], [146, 150, 84], [124, 104, 66]], 0.35); }), 5, 5],
  };
  const ROUGH = { windows: 0.5, shop: 0.5, granite: 0.55, ribbon: 0.55 };

  // ======== geometry, collected a material at a time ========
  const buf = {}, col = new THREE.Color(), [cx, cz] = centreAt(origin);
  const NU = LEG - HW, NW_ = ARM - HD;   // the notch's inner corner in building coordinates
  // each face: o its left end as seen from outside, t along it, n out from it, L its length
  const F = {
    front: { o: [HW, -HD], t: [-1, 0], n: [0, -1], L: W }, west: { o: [-HW, -HD], t: [0, 1], n: [-1, 0], L: D },
    east: { o: [HW, NW_], t: [0, -1], n: [1, 0], L: ARM }, south: { o: [-HW, HD], t: [1, 0], n: [0, 1], L: LEG },
    courtS: { o: [NU, NW_], t: [1, 0], n: [0, 1], L: W - LEG }, courtE: { o: [NU, HD], t: [0, -1], n: [1, 0], L: D - ARM },
    baseE: { o: [HW, HD], t: [0, -1], n: [1, 0], L: D }, baseS: { o: [-HW, HD], t: [1, 0], n: [0, 1], L: W },
  };
  const at = (f, s, y, q) => [f.o[0] + f.t[0] * s + f.n[0] * q, y, f.o[1] + f.t[1] * s + f.n[1] * q];
  /** A flat four-sided piece of building-coordinate points, facing n, with a texture place for each point. */
  const quad = (mat, pts, uv, n, color) => {
    const b = buf[mat] || (buf[mat] = { p: [], n: [], u: [], c: [] }); col.set(color);
    const nn = place(n[0], n[2]), o = place(0, 0), N = [nn[0] - o[0], n[1], nn[1] - o[1]];
    for (const t of [[0, 1, 2], [0, 2, 3]]) {
      const [A, B, C] = t.map((i) => pts[i]), e = B.map((v, i) => v - A[i]), f = C.map((v, i) => v - A[i]);
      const x = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
      if (Math.hypot(...x) < 1e-7) continue;
      for (const i of x[0] * n[0] + x[1] * n[1] + x[2] * n[2] < 0 ? [t[0], t[2], t[1]] : t) {
        const [px, pz] = place(pts[i][0], pts[i][2]); b.p.push(px + cx, pts[i][1], pz + cz); b.n.push(...N); b.u.push(...uv[i]); b.c.push(col.r, col.g, col.b);
      }
    }
  };
  const unit = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const uvs = (mat, s0, s1, y0, y1) => { const [, w, h] = TEX[mat]; return w ? [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]] : unit; };
  /** An upright rectangle on a face, q out from it, facing out. */
  const panel = (f, mat, s0, s1, y0, y1, q, color, uv) => { if (s1 > s0 + 1e-4 && y1 > y0 + 1e-4) quad(mat, [at(f, s0, y0, q), at(f, s1, y0, q), at(f, s1, y1, q), at(f, s0, y1, q)], uv || uvs(mat, s0, s1, y0, y1), [f.n[0], 0, f.n[1]], color); };
  /** A level rectangle on a face, from q0 to q1 out, facing up (1) or down (-1). */
  const level = (f, mat, s0, s1, q0, q1, y, up, color) => quad(mat, [at(f, s0, y, q0), at(f, s1, y, q0), at(f, s1, y, q1), at(f, s0, y, q1)], uvs(mat, s0, s1, q0, q1), [0, up, 0], color);
  /** An upright rectangle square to a face at s, facing along it (dir 1: toward larger s). */
  const side = (f, mat, s, y0, y1, q0, q1, dir, color) => quad(mat, [at(f, s, y0, q0), at(f, s, y0, q1), at(f, s, y1, q1), at(f, s, y1, q0)], uvs(mat, q0, q1, y0, y1), [f.t[0] * dir, 0, f.t[1] * dir], color);
  /** A block standing out from a face, open at the back. */
  const block = (f, mat, s0, s1, y0, y1, q0, q1, color) => {
    panel(f, mat, s0, s1, y0, y1, q1, color); level(f, mat, s0, s1, q0, q1, y1, 1, color); level(f, mat, s0, s1, q0, q1, y0, -1, color);
    side(f, mat, s0, y0, y1, q0, q1, -1, color); side(f, mat, s1, y0, y1, q0, q1, 1, color);
  };
  /** A box on the plan: a east and d south from the northwest corner. skip: sides left out (n, s, e, w). */
  const slab = (mat, a0, a1, d0, d1, y0, y1, color, topMat = mat, skip = "") => {
    const n = { o: [-HW, -HD], t: [1, 0], n: [0, 1] };
    level(n, topMat, a0, a1, d0, d1, y1, 1, color);
    if (!skip.includes("s")) panel(n, mat, a0, a1, y0, y1, d1, color);
    if (!skip.includes("n")) quad(mat, [at(n, a0, y0, d0), at(n, a1, y0, d0), at(n, a1, y1, d0), at(n, a0, y1, d0)], uvs(mat, a0, a1, y0, y1), [0, 0, -1], color);
    if (!skip.includes("w")) side(n, mat, a0, y0, y1, d0, d1, -1, color);
    if (!skip.includes("e")) side(n, mat, a1, y0, y1, d0, d1, 1, color);
  };
  /** An upright drum on the plan, with an optional narrower top. */
  const drum = (a, d, r, y0, y1, color, r1 = r, k = 12) => {
    const P = (i, y, q) => [-HW + a + Math.cos(i / k * 2 * Math.PI) * q, y, -HD + d + Math.sin(i / k * 2 * Math.PI) * q];
    for (let i = 0; i < k; i++) {
      const m = (i + 0.5) / k * 2 * Math.PI;
      quad("plain", [P(i, y0, r), P(i + 1, y0, r), P(i + 1, y1, r1), P(i, y1, r1)], unit, [Math.cos(m), 0, Math.sin(m)], color);
      quad("plain", [P(i, y1, r1), P(i + 1, y1, r1), [-HW + a, y1, -HD + d], [-HW + a, y1, -HD + d]], unit, [0, 1, 0], color);
    }
  };

  // ======== windows ========
  /** One window's glass, sash bar and sill, q back from the wall; kind 0 one-over-one, 1 three-over-three, 2 arched. */
  const window_ = (f, s0, s1, y0, q, kind, sillColor = SILL) => {
    const i = kind === 2 ? 7 : kind === 1 ? 4 + Math.floor(rnd() * 3) : Math.floor(rnd() * 4), u0 = i / 8 + 0.002, u1 = (i + 1) / 8 - 0.002;
    panel(f, "windows", s0, s1, y0, y0 + WIN, q, [0xffffff, 0xe6ebee, 0xf6f2ea][Math.floor(rnd() * 3)], [[u0, 0], [u1, 0], [u1, 1], [u0, 1]]);
    panel(f, "plain", s0, s1, y0 + WIN / 2 - 0.06, y0 + WIN / 2 + 0.06, q + 0.06, FRAME); level(f, "plain", s0, s1, q, q + 0.06, y0 + WIN / 2 + 0.06, 1, FRAME);
    level(f, "plain", s0, s1, q, 0, y0, 1, sillColor);
  };
  /**
   * A wall of window columns running up between upright strips. o: cols [[s0, s1, options]], floors from a to b, y0 to y1, wall plane q,
   * back the glass's depth behind the wall, mat the wall, and spandrel(n, column) giving [material, color, depth behind the wall].
   */
  const wall = (f, o) => {
    const { s0, s1, y0, y1, cols, a, b, q = 0, back = 0.28, mat = "brick", kind = 0, spandrel } = o, color = o.color || FRONT;
    let s = s0;
    for (const c of [...cols, [s1, s1]]) { panel(f, mat, s, c[0], y0, y1, q, color); s = c[1]; }
    for (const c of cols) {
      const first = Math.max(a, c[2]?.from || a), bk = c[2]?.back ?? back, deep = bk;
      side(f, mat, c[0], y0, y1, q - deep, q, 1, color); side(f, mat, c[1], y0, y1, q - deep, q, -1, color);
      let y = y0;
      for (let n = first; n <= b + 1; n++) {
        const top = n > b ? y1 : sill(n);
        if (top > y + 0.02) {
          const [m, k, dq] = spandrel ? spandrel(n, c) : [mat, color, 0];
          panel(f, m, c[0], c[1], y, top, q - dq, k); if (y > y0 + 0.01) level(f, m, c[0], c[1], q - bk, q - dq, y, -1, k);
          if (dq && n <= b) block(f, "plain", c[0], c[1], top - 0.12, top, q - dq, q - dq + 0.07, k === FRONT ? SILL : k);   // the sill's edge
        }
        if (n <= b) { window_(f, c[0], c[1], sill(n), q - bk, n === 22 && kind === 0 && !o.flat ? 2 : kind); y = sill(n) + WIN; }
      }
    }
  };

  // ======== the Van Buren St. front and the matching north part of the east wall ========
  const CHOCO = 0x96705c;
  /** One Art Deco front. bays: [middle, "outer" | "mid"]; piers: [s0, s1] raised piers between bays; plainBelow: no ornament under that floor. */
  const deco = (f, bays, zones, piers, low, plainBelow = () => 0) => {
    const orna = (dark) => (n, c) => {
      if (n === 25) return ["brick", FRONT, 0.1];                                                     // bricked over in repairs
      if (n === 26) return ["brick", FRONT, 0.06];
      if (n === 22 || n === 23) return ["lily", CHOCO, 0.1];
      if (n < plainBelow(c)) return ["brick", FRONT, 0.1];
      return ["lily", dark ? DARK_TC : LIGHT_TC, dark ? 0.16 : 0.07];
    };
    for (const [z0, z1, kind, e0, e1] of zones) {
      const mine = bays.filter(([c]) => c > z0 && c < z1), dark = kind === "mid";
      const cols = mine.flatMap(([c]) => dark ? [[c - 1.55, c - 0.46], [c + 0.46, c + 1.55]] : [[c - 1.57, c - 0.27], [c + 0.27, c + 1.57]]);
      const a = dark ? low.mid : 3, y0 = dark ? low.midY : BASE;
      if (dark) {
        wall(f, { s0: z0, s1: z1, y0, y1: STEP, cols, a, b: 23, q: 0, back: 0.36, spandrel: orna(true) });
        wall(f, { s0: z0, s1: z1, y0: STEP, y1: RIBBON, cols, a: 24, b: 25, q: 0, back: 0.55, spandrel: orna(true) });
      } else {
        wall(f, { s0: z0, s1: z1, y0, y1: STEP, cols, a, b: 23, q: 0, back: 0.24, spandrel: orna(false) });
        // over floor 23 the outer bays stand 0.3 m back, behind a stone-capped ledge
        wall(f, { s0: z0 + e0, s1: z1 - e1, y0: STEP, y1: RIBBON, cols, a: 24, b: 25, q: -0.3, back: 0.24, spandrel: orna(false) });
        level(f, "plain", f === F.front ? z0 : z0 + e0, z1 - e1, -0.3, 0, STEP, 1, COPING);
        // the ends of the middle bays, which stay forward
        if (z0 > 0) side(f, "brick", z0, STEP, RIBBON, -0.3, 0, 1, FRONT); if (z1 < f.L) side(f, "brick", z1, STEP, RIBBON, -0.3, 0, -1, FRONT);
      }
      // the ornament over the middle bays' top windows: three upright parts with a raised keystone
      if (dark) for (const [c] of mine) { block(f, "lily", c - 0.8, c + 0.8, head(25) + 0.1, RIBBON - 0.08, 0, 0.07, CHOCO); block(f, "plain", c - 0.24, c + 0.24, head(25) - 0.15, RIBBON - 0.02, 0, 0.15, 0x8d6250); }
    }
    // raised piers: the ones beside the outer bays end over floor 23, the others run to the 26th, broken by floor 22's chocolate panels
    for (const [s0, s1, full, y0] of piers) {
      const p0 = sill(22) - 0.95, p1 = head(22) + 0.95;
      if (!full) { block(f, "brick", s0, s1, y0, STEP + 0.05, 0, 0.18, FRONT); block(f, "plain", s0 - 0.04, s1 + 0.04, STEP + 0.05, STEP + 0.2, 0, 0.24, COPING); continue; }
      block(f, "brick", s0, s1, y0, p0, 0, 0.13, FRONT); block(f, "brick", s0, s1, p1, RIBBON - 0.05, 0, 0.13, FRONT);
      block(f, "brick", s0 + 0.4, s1 - 0.4, y0, p0 - 0.6, 0.13, 0.2, FRONT);
      const m = (p0 + p1) / 2; for (const [u, v] of [[p0, m], [m, p1]]) panel(f, "lily", s0, s1, u, v, 0.05, CHOCO);
    }
    // the chocolate panels at the corners, and the 26th floor's window band
    const p0 = sill(22) - 0.95, p1 = head(22) + 0.95;
    for (const [s0, s1] of [[0.35, 1.25], [f.L - 1.25, f.L - 0.35]]) block(f, "lily", s0, s1, p0, p1, 0, 0.06, CHOCO);
  };
  const MC = [8.55, 13.75, 18.95];
  deco(F.front, [[3.32], ...MC.map((c) => [c]), [W - 3.32]], [[0, 5.9, "outer", 0.3, 0], [5.9, 21.6, "mid"], [21.6, W, "outer", 0, 0]],
    [[5.35, 6.35, false, BASE], [21.15, 22.15, false, BASE], [10.4, 11.9, true, MIDBASE], [15.6, 17.1, true, MIDBASE]].map((p, i) => i < 2 ? [p[0], p[1], p[2], MIDBASE + 0.02] : p), { mid: 4, midY: MIDBASE });
  // on the east wall only the middle of three bays has the dark panels; below floor 12 all but the north bay are plain
  const EC = [3.0, 8.45, 13.9];
  deco(F.east, EC.map((c) => [c]), [[0, 5.8, "outer", 0, 0], [5.8, 11.1, "mid"], [11.1, ARM, "outer", 0, 0.3]], [[5.0, 6.0, false, BASE], [10.9, 11.9, false, BASE]], { mid: 3, midY: BASE }, (c) => c[0] < 11 ? 12 : 0);
  for (const [f, s0, s1] of [[F.front, 0.3, W], [F.east, 0, ARM - 0.3]]) {
    panel(f, "ribbon", s0, s1, RIBBON, ROOF, -0.3, 0xffffff);
    level(f, "plain", s0, s1, -0.3, 0.02, RIBBON, 1, COPING);
    for (let s = s0; s < s1; s += 1.9) block(f, "plain", s, Math.min(s + 0.09, s1), RIBBON + 0.02, ROOF - 0.02, -0.3, -0.22, ALUM);
  }

  // ======== the black granite base ========
  {
    const f = F.front, G = 0.06, gl = "shop", bays = [[1.25, 5.4], ...MC.map((c) => [c - 2.1, c + 2.1]), [W - 5.4, W - 1.25]], door = bays[4];
    let s = 0; for (const [a, b] of [...bays, [W, W]]) { panel(f, "granite", s, a, 0, 7.2, G, 0xffffff); s = b; }
    // over the second-floor windows; the middle three bays rise a floor more
    for (const [a, b] of [[0, 5.9], [21.6, W]]) { panel(f, "granite", a, b, 7.2, BASE, G, 0xffffff); level(f, "granite", a, b, 0, G, BASE, 1, 0xffffff); }
    s = 5.9; for (const [a, b] of [...bays.slice(1, 4), [21.6, 21.6]]) { panel(f, "granite", s, a, 7.2, 10.4, G, 0xffffff); s = b; }
    panel(f, "granite", 5.9, 21.6, 10.4, MIDBASE, G, 0xffffff); level(f, "granite", 5.9, 21.6, 0, G, MIDBASE, 1, 0xffffff);
    side(f, "granite", 5.9, BASE, MIDBASE, 0, G, -1, 0xffffff); side(f, "granite", 21.6, BASE, MIDBASE, 0, G, 1, 0xffffff);
    side(f, "granite", 0, 0, BASE, 0, G, -1, 0xffffff); side(f, "granite", W, 0, BASE, 0, G, 1, 0xffffff);
    for (const [a, b] of bays) {
      const mid = a > 6 && a < 20, top = mid ? 10.4 : 7.2, isDoor = a === door[0], y0 = isDoor ? 2.6 : 0.45, B = -0.24, L = b - a;
      side(f, "granite", a, 0, top, B, G, 1, 0xffffff); side(f, "granite", b, 0, top, B, G, -1, 0xffffff); level(f, "granite", a, b, B, G, top, -1, 0xffffff);
      panel(f, gl, a, b, y0, 3.75, B, isDoor ? 0xf4f2ea : 0xffffff); panel(f, gl, a, b, 4.75, 7.2, B, isDoor ? 0xf4f2ea : 0xffffff);
      block(f, "plain", a, b, 3.75, 4.75, B, B + 0.1, 0x3a3b3e);
      if (mid) { block(f, "plain", a, b, 7.2, 8.25, B, B + 0.1, 0x3a3b3e); panel(f, gl, a, b, 8.25, 10.4, B, 0xffffff); block(f, "granite", (a + b) / 2 - 1.2, (a + b) / 2 + 1.2, 10.42, 10.59, G, G + 0.06, 0xffffff); block(f, "granite", (a + b) / 2 - 0.4, (a + b) / 2 + 0.4, 10.59, 10.75, G, G + 0.06, 0xffffff); }
      // the ornamental metal panels centered in the spandrels
      for (const y of mid ? [3.81, 7.3] : [3.81]) block(f, "lily", (a + b) / 2 - 0.42, (a + b) / 2 + 0.42, y, y + 0.85, B + 0.1, B + 0.15, 0x77787a);
      // fluted uprights at the side lights, the middle and the edges
      for (const k of [0, 0.23, 0.5, 0.77, 1]) { const x = a + 0.08 + (L - 0.16) * k; block(f, "plain", x - 0.05, x + 0.05, y0, top, B, B + 0.2, 0x4d4f52); }
      for (const y of [6.4]) block(f, "plain", a, b, y, y + 0.07, B, B + 0.13, 0x4d4f52);
      if (!isDoor) {
        block(f, "granite", a, b, 0, 0.45, B, 0.0, 0xffffff); block(f, "plain", a, b, 2.65, 2.75, B, B + 0.13, 0x4d4f52);
        if (a !== bays[2][0]) block(f, "plain", a + L * 0.77 + 0.02, a + L * 0.77 + 0.94 > b - 0.03 ? b - 0.03 : a + L * 0.77 + 0.94, 0.02, 2.6, B + 0.05, B + 0.24, 0x2b2d30);   // a shop door, west side of its window
      }
    }
    // the entrance: 1.5 m deep, with a revolving door between two single doors
    const [a, b] = door, R = -1.5, m = (a + b) / 2;
    level(f, "plain", a, b, R, G, 0.03, 1, 0x8d8a84); level(f, "plain", a, b, R, -0.24, 2.6, -1, 0x55565a); side(f, "granite", a, 0, 2.6, R, -0.24, 1, 0xffffff); side(f, "granite", b, 0, 2.6, R, -0.24, -1, 0xffffff);
    panel(f, "shop", a, b, 0, 2.6, R, 0xd8dcdc); block(f, "plain", a, b, 2.38, 2.6, R, R + 0.12, METAL);
    for (const x of [a + 0.05, a + 1.1, a + 1.3, b - 1.3, b - 1.1, b - 0.05]) block(f, "plain", x - 0.05, x + 0.05, 0.03, 2.38, R, R + 0.12, METAL);
    drum(W - m, 1.05, 0.72, 0.03, 2.38, 0x7d8a90, 0.72, 16); block(f, "plain", m - 0.05, m + 0.05, 0.03, 2.3, -1.05, -0.26, METAL);
    // the keystone and dentils under the transom's middle light
    for (let k = -4; k <= 4; k++) block(f, "plain", m + k * 0.16 - 0.05, m + k * 0.16 + 0.05, 2.62, k ? 2.78 : 2.92, -0.24, k ? -0.08 : -0.02, METAL);
  }

  // ======== the light court, the south wall and the party walls ========
  const pair = (c, h = 0.33, w = 1.25) => [[c - h - w, c - h], [c + h, c + h + w]];
  panel(F.courtS, "brick", W - LEG - 0.3, W - LEG, COURT, STEP, 0, FRONT);   // over floor 23 the east wall stands 0.3 m back
  wall(F.courtS, { s0: 0, s1: W - LEG - 0.3, y0: COURT, y1: ROOF, cols: [...pair(2.6), ...pair(7.22)], a: 3, b: 26, flat: true, spandrel: (n) => n > 26 ? ["brick", FRONT, 0.04] : ["slate", 0xffffff, 0.09] });
  wall(F.courtE, { s0: 0, s1: D - ARM, y0: COURT, y1: HIGH - 0.2, cols: [...pair(3.4), ...pair(9.1)], a: 3, b: 27, flat: true, spandrel: (n) => n > 27 ? ["brick", FRONT, 0.04] : ["slate", 0xffffff, 0.09] });
  // the slender piers between each pair of the court's windows
  for (const [f, cs, top] of [[F.courtS, [2.6, 7.22], ROOF - 0.7], [F.courtE, [3.4, 9.1], 87.4]]) for (const c of cs) block(f, "brick", c - 0.2, c + 0.2, COURT + 0.02, top, 0, 0.07, FRONT);
  {
    // the south wall: common brick, flush, three bays of three-over-three windows; its southwest corner stops at 86 m
    const f = F.south, bays = [2.85, 8.45, 14.05];
    panel(f, "common", 0, LEG, 0, COURT, 0, FRONT);
    wall(f, { s0: 0, s1: PIT_A, y0: COURT, y1: PIT_TOP - 0.15, cols: pair(bays[0]), a: 3, b: 26, mat: "common", kind: 1, back: 0.2 });
    wall(f, { s0: PIT_A, s1: LEG, y0: COURT, y1: HIGH - 0.2, cols: [...pair(bays[1]), ...pair(bays[2])], a: 3, b: 27, mat: "common", kind: 1, back: 0.2 });
    // the terra cotta band 5 ft under the coping, tied to it by four short brick piers with metal finials
    block(f, "plain", PIT_A + 0.02, LEG - 0.02, HIGH - 1.75, HIGH - 1.45, 0, 0.09, 0xcdbb9f);
    for (let k = 0; k < 4; k++) { const s = PIT_A + 0.45 + k * (LEG - PIT_A - 0.9) / 3; block(f, "common", s - 0.3, s + 0.3, HIGH - 1.45, HIGH - 0.2, 0, 0.09, FRONT); slab("plain", s - 0.16, s + 0.16, D - 0.36, D - 0.04, HIGH, HIGH + 0.35, ALUM); slab("plain", s - 0.07, s + 0.07, D - 0.27, D - 0.13, HIGH + 0.35, HIGH + 0.9, ALUM); }
  }
  {
    // the west party wall: red paint up to 25.6 m, common brick with pale bands over it
    const f = F.west, RED = 25.6, C = [[2.45, 3.65, 8, 26], [6.65, 7.9, 9, 26], [9.15, 10.4, 9, 26], [20.3, 21.55, 9, 26], [23.4, 24.65, 9, 26], [25.8, 27.05, 8, 26]];
    const paintUp = (s0, s1, y0, y1) => { if (y0 < RED) panel(f, "red", s0, s1, y0, Math.min(y1, RED), 0, 0xffffff); if (y1 > RED) panel(f, "common", s0, s1, Math.max(y0, RED), y1, 0, 0xf2ecdf); };
    const topAt = (s) => s < TALL ? LOW - 0.2 : s < PIT_D ? HIGH - 0.2 : PIT_TOP - 0.15;
    // upright strips between the columns, cut where the top steps
    const cuts = [0, ...C.flatMap((c) => [c[0], c[1]]), TALL, PIT_D, D].sort((p, q) => p - q);
    for (let i = 0; i + 1 < cuts.length; i++) {
      const s0 = cuts[i], s1 = cuts[i + 1], m = (s0 + s1) / 2, c = C.find((k) => m > k[0] && m < k[1]);
      if (!c) {
        // the front's outer bays step back at floor 24, so the wall starts 0.3 m in from there up
        if (s0 === 0) { paintUp(0, s1, 0, STEP); paintUp(0.3, s1, STEP, topAt(m)); } else paintUp(s0, s1, 0, topAt(m));
        continue;
      }
      let y = 0; for (let n = c[2]; n <= c[3]; n++) { paintUp(s0, s1, y, sill(n)); window_(f, s0, s1, sill(n), -0.2, 1, 0x8c7b66); y = head(n); level(f, "common", s0, s1, -0.2, 0, y, -1, 0x9a8a72); }
      paintUp(s0, s1, y, topAt(m)); for (const [e, k] of [[s0, 1], [s1, -1]]) for (let n = c[2]; n <= c[3]; n++) side(f, "common", e, sill(n), head(n), -0.2, 0, k, 0xe0d6c4);
    }
    for (let n = 8; n <= 25; n++) {
      if (n < 10) block(f, "plain", 1.0, 5.3, head(n) + 0.1, head(n) + 0.35, 0, 0.05, CREAM);
      else block(f, "plain", n % 3 ? 0.35 : 0.9, 28.7, head(n) + 0.08, head(n) + 0.72, 0, 0.05, n % 2 ? CREAM : 0xd0c3a7);
    }
    block(f, "plain", 5.3, 6.15, 32.4, LOW - 0.25, 0, 0.1, CREAM); block(f, "plain", 28.7, D, 32.4, PIT_TOP - 0.2, 0, 0.1, CREAM);
    block(f, "plain", 0, 0.5, 0, 23.4, 0, 0.05, 0xd9ceb8);
    // the ghosts of the neighbor that stood here: painted-over chases and flues
    for (const [s, y0, y1] of [[8.75, 20.6, 25.7], [16.3, 17.4, 23.2], [19.75, 8.6, 24.8], [25.0, 9, 23.6]]) block(f, "red", s, s + 0.2, y0, y1, 0, 0.1, 0xe6dcdc);
    for (const [s, y] of [[5.3, 19.4], [10.5, 19.6], [22.4, 19.3], [5.4, 12.8], [22.1, 13.4]]) block(f, "red", s, s + 1.2, y, y + 0.18, 0, 0.16, 0xb8b0b0);
  }
  {
    // the two-story base on the alley and at the back: the north bay's shop window is in the sources, the rest is plain
    const f = F.baseE, n0 = D - ARM;
    panel(f, "brick", 0, n0, 0, COURT_TOP - 0.15, 0, FRONT); panel(f, "brick", n0, 24.2, 0, BASE, 0, FRONT); panel(f, "brick", 24.2, D, 3.9, BASE, 0, FRONT);
    panel(f, "granite", 24.2, D, 0, 3.9, 0, 0xffffff); block(f, "shop", 25.0, 28.4, 0.7, 3.4, 0, 0.06, 0xf4f2ea); for (const s of [25.0, 26.1, 27.2, 28.3]) block(f, "plain", s, s + 0.1, 0.7, 3.4, 0.06, 0.13, 0x4d4f52);
    for (const s of [2.4, 8.0, 13.7, 19.2, 24.8]) { block(f, "shop", s, s + 2.8, 5.3, 7.7, 0, 0.05, 0xffffff); for (const k of [0, 1.36, 2.72]) block(f, "plain", s + k, s + k + 0.08, 5.3, 7.7, 0.05, 0.11, FRAME); }
    panel(F.baseS, "common", LEG, W, 0, COURT_TOP - 0.15, 0, FRONT);
  }

  // ======== roofs ========
  const P = 0.35;   // parapet thickness
  /** A parapet's inner side and coping along a roof edge: a0-a1, d0-d1 its place on the plan. */
  const parapet = (a0, a1, d0, d1, y0, y1, skip = "") => { slab("plain", a0, a1, d0, d1, y0, y1 - 0.15, 0xc4bca9, "plain", skip); slab("plain", a0 - 0.05, a1 + 0.05, d0 - 0.05, d1 + 0.05, y1 - 0.15, y1, COPING); };
  const flat = (mat, a0, a1, d0, d1, y, c = 0xffffff) => level({ o: [-HW, -HD], t: [1, 0], n: [0, 1] }, mat, a0, a1, d0, d1, y, 1, c);
  // the main roof over floor 26, white
  flat("white", 0.3, W - 0.3, 0.3, TALL, ROOF); flat("white", LEG, W - 0.3, TALL, ARM, ROOF);
  parapet(0.35, W - 0.35, 0.35, 0.35 + P, ROOF, LOW); parapet(W - 0.35 - P, W - 0.35, 0.8 + P, ARM - 0.15 - P, ROOF, LOW); parapet(LEG + 0.1, W - 0.35, ARM - 0.05 - P, ARM - 0.05, ROOF, LOW); parapet(0.06, 0.06 + P, 0.8 + P, TALL - 0.1, ROOF, LOW);
  slab("white", 1.0, LEG + 0.8, 7.8, TALL, ROOF, ROOF + 0.75, 0xe9ebea, "white", "s");
  // the taller back, with its brick walls over the main roof
  const back = { o: [LEG - HW, TALL - HD], t: [-1, 0], n: [0, -1] }, lee = { o: [LEG - HW, ARM - HD], t: [0, -1], n: [1, 0] };
  panel(back, "common", 0, LEG, ROOF, HIGH - 0.2, 0, FRONT); panel(lee, "common", 0, ARM - TALL, ROOF, HIGH - 0.2, 0, FRONT);
  flat("gravel", 0.05, LEG - 0.05, TALL + 0.05, PIT_D, HIGH_ROOF); flat("gravel", PIT_A, LEG - 0.05, PIT_D, D - 0.05, HIGH_ROOF);
  parapet(0.05, LEG - 0.05, TALL + 0.05, TALL + 0.05 + P, HIGH_ROOF - 0.05, HIGH); parapet(0.05, 0.05 + P, TALL + 0.55 + P, PIT_D - 0.15 - P, HIGH_ROOF - 0.05, HIGH); parapet(LEG - 0.05 - P, LEG - 0.05, TALL + 0.55 + P, D - 0.2 - P, HIGH_ROOF - 0.05, HIGH); parapet(PIT_A + 0.05, LEG - 0.05, D - 0.05 - P, D - 0.05, HIGH_ROOF - 0.05, HIGH);
  parapet(0.05, PIT_A + 0.05 + P, PIT_D - 0.05 - P, PIT_D - 0.05, HIGH_ROOF - 0.05, HIGH); parapet(PIT_A + 0.05, PIT_A + 0.05 + P, PIT_D + 0.1, D - 0.2 - P, HIGH_ROOF - 0.05, HIGH);
  // the low southwest corner and the walls over it
  flat("white", 0.05, PIT_A, PIT_D, D - 0.05, PIT); parapet(0.06, 0.06 + P, PIT_D + 0.1, D - 0.2 - P, PIT, PIT_TOP); parapet(0.06, PIT_A - 0.08, D - 0.05 - P, D - 0.05, PIT, PIT_TOP);
  const pn = { o: [-HW, PIT_D - HD], t: [1, 0], n: [0, 1] }, pw = { o: [PIT_A - HW, PIT_D - HD], t: [0, 1], n: [-1, 0] };
  panel(pn, "common", 0, PIT_A, PIT, HIGH - 0.2, 0, FRONT); panel(pw, "common", 0, D - PIT_D, PIT, HIGH - 0.2, 0, FRONT);

  // rooftop units, placed from the 2025 aerial with LiDAR heights
  const unitBox = (a0, a1, d0, d1, y0, y1, c, fans = []) => { slab("plain", a0 + 0.1, a1 - 0.1, d0 + 0.1, d1 - 0.1, y0, y0 + 0.3, 0x5e605e); slab("plain", a0, a1, d0, d1, y0 + 0.3, y1, c); for (const [a, d, r] of fans) { drum(a, d, r, y1, y1 + 0.18, 0x7b7f80); drum(a, d, r * 0.82, y1 + 0.18, y1 + 0.24, 0x2f3234); drum(a, d, r * 0.2, y1 + 0.24, y1 + 0.32, METAL); } };
  slab("common", 6.0, 11.6, 13.0, 20.2, HIGH_ROOF, 94.8, 0xe8e2d6, "white"); slab("plain", 5.93, 11.67, 12.93, 20.27, 94.8, 94.95, METAL, "white");     // the elevator penthouse
  slab("plain", 7.2, 8.0, 17.7, 18.5, 94.95, 95.5, 0x8a8c8a); slab("plain", 7.5, 10.4, 18.9, 19.5, 94.95, 95.4, 0xa9acab);
  unitBox(1.8, 5.2, 12.4, 20.4, HIGH_ROOF, 94.2, 0xb9b2a4); for (let k = 0; k < 8; k++) slab("plain", 2.0, 5.0, 12.7 + k * 0.95, 13.25 + k * 0.95, 94.2, 94.34, k > 1 && k < 6 ? 0xa9713f : 0xd5d2c8);   // a long rust-stained cooler
  for (const a of [9.8, 13.1]) unitBox(a - 1.3, a + 1.3, 22.8, 25.4, HIGH_ROOF + 0.6, 95.3, 0xc6c9c4, [[a, 24.1, 0.95]]);                                           // two cooling towers on steel legs
  for (const a of [8.7, 10.9, 12.0, 14.2]) for (const d of [23.0, 25.2]) slab("plain", a - 0.08, a + 0.08, d - 0.08, d + 0.08, HIGH_ROOF, HIGH_ROOF + 0.6, 0x4f514f);
  unitBox(12.9, 14.3, 19.0, 21.8, HIGH_ROOF, 93.1, 0xdfe1dc); unitBox(1.2, 4.9, 21.3, 22.6, HIGH_ROOF, 92.9, 0xcfd0ca, [[2.1, 21.95, 0.45], [3.9, 21.95, 0.45]]);
  slab("white", 6.6, 11.3, 26.0, 28.8, HIGH_ROOF, HIGH_ROOF + 0.2, 0xd6d6cf); slab("white", 11.6, 16.2, 26.0, 28.8, HIGH_ROOF, HIGH_ROOF + 0.2, 0xdedfd8);
  slab("plain", 12.6, 15.0, 13.6, 14.2, HIGH_ROOF, HIGH_ROOF + 0.7, 0x8b7a66); slab("plain", 13.6, 14.2, 14.2, 17.0, HIGH_ROOF, HIGH_ROOF + 0.6, 0x77706a);
  unitBox(1.3, 5.2, 5.4, 7.6, ROOF, ROOF + 1.7, 0xd2d5d3, [[2.4, 6.5, 0.6], [4.1, 6.5, 0.6]]);
  slab("plain", 25.0, 26.4, 5.5, 8.7, ROOF, ROOF + 0.7, 0xaeb3b4); slab("plain", 23.6, 25.4, 11.4, 13.0, ROOF, ROOF + 0.8, 0x9ea4a5); slab("plain", 17.6, 18.8, 10.5, 15.2, ROOF, ROOF + 1.2, 0xb6bcbd);
  slab("plain", 19.8, 20.7, 13.3, 15.2, ROOF, ROOF + 0.4, 0x565d60); for (const [a, d] of [[8.8, 2.2], [12.4, 0.95], [14.7, 5.4], [24.5, 14.2], [24.9, 9.8]]) { drum(a, d, 0.28, ROOF, ROOF + 0.12, 0xb4b8b8); drum(a, d, 0.14, ROOF + 0.12, ROOF + 0.6, 0x7d8080); }
  for (const [a, d] of [[8.8, 8.5], [13.0, 8.4]]) slab("plain", a - 0.45, a + 0.45, d - 0.45, d + 0.45, ROOF + 0.75, ROOF + 1.2, 0x6f7270);

  // the light court's roof terrace over the second floor: planting round a skylight
  flat("gravel", LEG, W - 0.05, ARM, D - 0.05, COURT, 0xe4e4e0);
  parapet(W - 0.05 - P, W - 0.05, ARM + 0.05, D - 0.2 - P, COURT, COURT_TOP); parapet(LEG + 0.1, W - 0.05, D - 0.05 - P, D - 0.05, COURT, COURT_TOP);
  slab("green", 17.5, W - 0.6, 17.2, 18.6, COURT, COURT + 0.22, 0xffffff); slab("green", 25.3, W - 0.6, 18.6, 23.4, COURT, COURT + 0.22, 0xffffff, "green", "n"); slab("green", 19.6, 25.3, 22.7, 23.4, COURT, COURT + 0.22, 0xffffff, "green", "e"); slab("green", 17.3, 18.5, 26.6, 28.8, COURT, COURT + 0.22, 0xffffff);
  slab("plain", 18.9, 25.0, 18.95, 22.4, COURT, COURT + 0.8, 0xcfd2cf); slab("plain", 19.05, 24.85, 19.1, 22.25, COURT + 0.8, COURT + 0.9, 0x6a5239);
  for (let k = 0; k <= 5; k++) slab("plain", 19.05 + k * 1.14, 19.15 + k * 1.14, 19.1, 22.25, COURT + 0.9, COURT + 0.97, 0xd8d6cc); slab("plain", 19.05, 24.85, 20.62, 20.72, COURT + 0.9, COURT + 1.03, 0xd8d6cc);

  // ======== one mesh a material ========
  const g = new THREE.Group(); g.name = "buckingham-building";
  for (const [k, b] of Object.entries(buf)) {
    const geo = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    geo.normalizeNormals();
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: TEX[k][0], roughness: ROUGH[k] ?? 0.9, metalness: 0, vertexColors: true }));
    mesh.name = "buckingham-" + k; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  return g;
}
