/*
 * Chapin & Gore Building, 63 E. Adams St., the Loop, Chicago: Richard E. Schmidt with Hugh M. G. Garden, 1904, eight stories, built for
 * a liquor dealer (bar and shop, storage on floors 2-3, offices on 4-8). A Chicago Landmark (1982), on the National Register (1979);
 * offices of the Chicago Symphony Orchestra and part of Symphony Center since the 1990s. For Chicago Cityscape's Development Map.
 *
 *   import { buildChapinGoreBuilding, CHAPIN_GORE_BUILDING_CENTRE } from "./chapin-gore-building.js";
 *   scene.add(buildChapinGoreBuilding({ THREE, origin: CHAPIN_GORE_BUILDING_CENTRE }));
 *
 * Drawn as it stands today: the crowning cornice, the three ornate pier capitals and the ornament over the eighth floor were removed in
 * the 1950s and are still missing in photos from 2012 and 2014, so they are left out.
 *
 * Where the dimensions come from (sources and licenses are in chapin-gore-building.md):
 *   measured   the Adams St. front, its width, floors, windows, belts and panels, and the alley windows in plan (Historic American
 *              Buildings Survey drawings, 1964); position (OpenStreetMap); the rooftop box, awnings and vents in plan (2025 aerial)
 *   scaled     the parapet, 31.9 m, and the rooftop box, 36.1 m, from a 2012 photo by solving its camera; the filled light court
 *   assumed    recess depths, the alley windows' heights, the west storefront bay's doors, roof level, the plain south wall, aging
 *
 * 9,636 triangles, 10 materials. Replaces OpenStreetMap way 145493033. Not drawn: banners, signs, lettering, the one-story
 * restaurant pavilion to the west (way 510011094) and the rest of Symphony Center.
 * Coordinates are local meters: x east, y up, z south; the street is y = 0. It needs a browser: the textures are painted on canvases.
 */
export const CHAPIN_GORE_BUILDING_CENTRE = [-87.625460, 41.879340];
export const CHAPIN_GORE_BUILDING_BBOX = [-87.625612, 41.879224, -87.625296, 41.879468];   // west, south, east, north

const W = 24.69, D = 24.2, HW = W / 2, HD = D / 2;              // 81 ft 1/4 in wide; the depth is 0.2 m under the survey's, to clear the hall behind
const TURN = 1.15 * Math.PI / 180, MID = [0.68, -0.01];         // Adams St.'s bearing, and the middle of the block from the center
const KZ = 111070, kx = (lat) => 111320 * Math.cos(lat * Math.PI / 180);

// Building coordinates (u east, w south, from the middle of the block) to local meters from the center
const place = (u, w) => [MID[0] + u * Math.cos(TURN) + w * Math.sin(TURN), MID[1] - u * Math.sin(TURN) + w * Math.cos(TURN)];

/** Where the center falls, in local meters from an origin [lon, lat]. */
function centreAt(origin) {
  return [(CHAPIN_GORE_BUILDING_CENTRE[0] - origin[0]) * kx(origin[1]), (origin[1] - CHAPIN_GORE_BUILDING_CENTRE[1]) * KZ];
}

/** The basemap building the model replaces, as a closed ring [x, z, x, z, ...] of local meters round origin. */
export function chapinGoreBuildingBuildingFootprints(origin = CHAPIN_GORE_BUILDING_CENTRE) {
  const [cx, cz] = centreAt(origin), r = [[-HW, -HD], [HW, -HD], [HW, HD], [-HW, HD], [-HW, -HD]];
  return [r.flatMap(([u, w]) => { const [x, z] = place(u, w); return [x + cx, z + cz]; })];
}
export const chapinGoreBuildingSite = chapinGoreBuildingBuildingFootprints;

// ---------- heights, meters above the street ----------
const PARAPET = 31.9, BACK = 31.5, ROOF = 31.0, BOX = 36.1, BOX_D = 14.2;    // BACK: the walls under the rooftop box, which starts BOX_D from the front
// The survey's front elevation, read in pixels of a 1,500 px copy: 0.03088 m each, the street at 1416, the east corner at 327
const Y = (p) => (1416 - p) * 0.03088, S = (p) => (p - 327) * 0.03088, FT = 0.3048;

// ---------- colors ----------
const BRICK = 0xffffff, NEW_BRICK = 0xffe0d4, TERRA = 0x9c8271, TERRA2 = 0x87705f, FRAME = 0x2a2523, SILL = 0xa79c8c;
const GRANITE = 0x8f7f72, COPING = 0xb9b2a2, NAVY = 0x26304a, METAL = 0xd9dad6, DARK = 0x1b1a1a;

export function buildChapinGoreBuilding({ THREE, origin = CHAPIN_GORE_BUILDING_CENTRE } = {}) {
  let seed = 1904;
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
  const bricks = (mortar, colors, spread) => paint(1024, 1024, (g, w, h) => {
    g.fillStyle = rgb(mortar); g.fillRect(0, 0, w, h);
    const rows = 88, cols = 28, bh = h / rows, bw = w / cols;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = (c + (r % 2) / 2) * bw, k = 1 - spread / 2 + rnd() * spread;
      g.fillStyle = rgb(colors[Math.floor(rnd() * colors.length)], k);
      g.fillRect(x + 1, r * bh + 1, bw - 2, bh - 2); if (x + bw > w) g.fillRect(x - w + 1, r * bh + 1, bw - 2, bh - 2);
    }
    blotches(g, w, h, 30, 60, 230, [[60, 44, 38], [200, 150, 120]], 0.05);
  });
  const speckle = (base, n, spread) => (g, w, h) => {
    g.fillStyle = rgb(base); g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) { g.fillStyle = rgb(base, 1 - spread / 2 + rnd() * spread, 0.5); g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 3); }
  };
  const TEX = {
    // [texture, meters across, meters up]; null meters: the picture is stretched over each piece
    brick: [bricks([140, 102, 86], [[164, 112, 88], [172, 119, 92], [155, 104, 82], [149, 100, 82], [178, 126, 98], [136, 95, 82]], 0.12), 6, 6],
    common: [bricks([172, 156, 138], [[178, 152, 130], [188, 163, 140], [166, 139, 120], [158, 132, 116], [196, 174, 150], [172, 141, 120]], 0.12), 6, 6],
    plain: [paint(256, 256, speckle([246, 246, 246], 5000, 0.16)), 2, 2],
    // the fourth-floor belt: crosses in squares
    belt: [paint(256, 128, (g, w, h) => {
      speckle([152, 126, 108], 1500, 0.2)(g, w, h); g.strokeStyle = rgb([74, 56, 47]); g.lineWidth = 6;
      for (const x of [0, 128]) { g.strokeRect(x + 5, 12, 118, 104); g.beginPath(); g.moveTo(x + 14, 20); g.lineTo(x + 114, 108); g.moveTo(x + 114, 20); g.lineTo(x + 14, 108); g.stroke(); g.fillStyle = rgb([84, 64, 54]); g.beginPath(); g.arc(x + 64, 64, 15, 0, 7); g.fill(); }
    }), 1.0, 0.5],
    // the zigzag border strips of the second- and third-floor panels
    zigzag: [paint(128, 128, (g, w, h) => {
      speckle([146, 120, 102], 600, 0.2)(g, w, h); g.strokeStyle = rgb([66, 50, 42]); g.lineWidth = 10;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(w, h); g.moveTo(w, 0); g.lineTo(0, h); g.stroke(); g.strokeRect(0, 0, w, h);
    }), 0.16, 0.16],
    // the ornamental panel between the second- and third-floor windows: a lattice border round three starred squares
    panel: [paint(768, 416, (g, w, h) => {
      speckle([150, 124, 106], 7000, 0.2)(g, w, h); const dk = rgb([64, 48, 40]), lt = rgb([184, 158, 138]);
      g.lineWidth = 8;
      for (let i = -1; i < 12; i++) for (const [y0, y1] of [[6, 84], [h - 84, h - 6]]) { g.strokeStyle = dk; g.beginPath(); g.moveTo(i * 70, y0); g.lineTo(i * 70 + 70, y1); g.moveTo(i * 70 + 70, y0); g.lineTo(i * 70, y1); g.stroke(); }
      for (let j = 0; j < 4; j++) for (const x0 of [6, w - 66]) { g.beginPath(); g.moveTo(x0, 84 + j * 62); g.lineTo(x0 + 60, 146 + j * 62); g.moveTo(x0 + 60, 84 + j * 62); g.lineTo(x0, 146 + j * 62); g.stroke(); }
      g.fillStyle = rgb([108, 86, 73]); g.fillRect(72, 90, w - 144, h - 180); g.strokeStyle = lt; g.lineWidth = 9; g.strokeRect(72, 90, w - 144, h - 180);
      for (let i = 0; i < 3; i++) {
        const cx = 176 + i * 208, cy = h / 2; g.strokeStyle = lt; g.lineWidth = 6; g.strokeRect(cx - 88, cy - 88, 176, 176);
        for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.arc(cx + sx * 88, cy + sy * 88, 78, 0, 7); g.save(); g.clip(); g.strokeStyle = dk; g.strokeRect(cx - 86, cy - 86, 172, 172); g.restore(); g.strokeStyle = lt; g.save(); g.beginPath(); g.rect(cx - 88, cy - 88, 176, 176); g.clip(); g.beginPath(); g.arc(cx + sx * 88, cy + sy * 88, 78, 0, 7); g.stroke(); g.restore(); }
        g.fillStyle = lt; g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? 18 : 64, a = Math.PI / 4 * k + Math.PI / 4; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.fill(); g.fillStyle = dk; g.fillRect(cx - 12, cy - 12, 24, 24);
      }
    }), null, null],
    // glass: a dim room under a reflection of the street
    glass: [paint(256, 256, (g, w, h) => {
      const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, "#a9b7bf"); q.addColorStop(0.45, "#76848d"); q.addColorStop(1, "#4c565d"); g.fillStyle = q; g.fillRect(0, 0, w, h);
      blotches(g, w, h, 12, 30, 90, [[215, 222, 224], [46, 52, 58]], 0.35);
    }), null, null],
    // the front roof, a white membrane with the brown stain and scuffs of the 2025 aerial
    white: [paint(1024, 608, (g, w, h) => {
      speckle([222, 225, 226], 9000, 0.08)(g, w, h); blotches(g, w, h, 16, 60, 200, [[176, 182, 186], [240, 242, 242]], 0.22);
      g.strokeStyle = "rgba(150,158,164,.55)"; g.lineWidth = 2; for (let x = 0; x < w; x += 77) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      const mpx = w / 24, spot = (a, d, r, k) => { for (let i = 0; i < k; i++) { const t = rnd() * 6.283, q = r * Math.sqrt(rnd()); g.fillStyle = "rgba(92,74,56," + (0.12 + rnd() * 0.3) + ")"; g.beginPath(); g.ellipse((a + Math.cos(t) * q) * mpx, (d + Math.sin(t) * q) * mpx, 2 + rnd() * 9, 2 + rnd() * 6, t, 0, 7); g.fill(); } };
      spot(6.3, 9.7, 1.15, 90); spot(18.5, 9.4, 0.5, 14); spot(14.4, 11.8, 0.8, 16); spot(16.2, 0.9, 1.1, 22); spot(1.4, 1.1, 0.8, 12); spot(2, 13.2, 0.7, 10); spot(12.5, 6, 5, 16);
    }), null, null],
    // the rooftop box's grey roof, with its pale seams
    grey: [paint(1024, 420, (g, w, h) => {
      speckle([122, 125, 118], 9000, 0.12)(g, w, h); blotches(g, w, h, 14, 50, 170, [[92, 95, 90], [152, 154, 146]], 0.25);
      const mpx = w / 24; g.strokeStyle = "rgba(196,198,190,.7)"; g.lineWidth = 3; for (const a of [2.0, 4.9, 7.9, 9.8, 14.1, 17.1, 20.1]) { g.beginPath(); g.moveTo(a * mpx, 0); g.lineTo(a * mpx, h); g.stroke(); }
      blotches(g, w * 0.5, h, 3, 40, 80, [[200, 200, 190]], 0.4);
    }), null, null],
    // the box's off-white metal panels
    panels: [paint(256, 256, (g, w, h) => {
      speckle([226, 225, 219], 900, 0.04)(g, w, h); g.fillStyle = "rgba(150,150,145,.8)"; g.fillRect(0, 0, 4, h); g.fillRect(128, 0, 2, h);
    }), 2.4, 2.4],
  };
  const ROUGH = { glass: 0.5, plain: 0.85, panels: 0.65 };

  // ======== geometry, collected a material at a time ========
  const buf = {}, col = new THREE.Color(), [cx, cz] = centreAt(origin);
  const F = { front: { o: [HW, -HD], t: [-1, 0], n: [0, -1], L: W }, east: { o: [HW, HD], t: [0, -1], n: [1, 0], L: D },
    west: { o: [-HW, -HD], t: [0, 1], n: [-1, 0], L: D }, south: { o: [-HW, HD], t: [1, 0], n: [0, 1], L: W } };
  // a point on a face: s along it (from the viewer's left), y up, q out from it
  const at = (f, s, y, q) => [f.o[0] + f.t[0] * s + f.n[0] * q, y, f.o[1] + f.t[1] * s + f.n[1] * q];
  /** A flat polygon of building-coordinate points, facing n, with a texture place for each point. */
  const poly = (mat, pts, uv, n, color) => {
    const b = buf[mat] || (buf[mat] = { p: [], n: [], u: [], c: [] }); col.set(color);
    const nn = place(n[0], n[2]), o = place(0, 0), N = [nn[0] - o[0], n[1], nn[1] - o[1]];
    const ax = Math.abs(n[1]) > 0.7 ? [0, 2] : Math.abs(n[0]) > 0.7 ? [2, 1] : [0, 1];
    const tris = pts.length === 4 ? [[0, 1, 2], [0, 2, 3]] : THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(p[ax[0]], p[ax[1]])), []);
    for (const t of tris) {
      const [A, B, C] = t.map((i) => pts[i]), e = B.map((v, i) => v - A[i]), f = C.map((v, i) => v - A[i]);
      const x = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
      if (Math.hypot(...x) < 1e-7) continue;
      for (const i of x[0] * n[0] + x[1] * n[1] + x[2] * n[2] < 0 ? [t[0], t[2], t[1]] : t) {
        const [px, pz] = place(pts[i][0], pts[i][2]); b.p.push(px + cx, pts[i][1], pz + cz); b.n.push(...N); b.u.push(...uv[i]); b.c.push(col.r, col.g, col.b);
      }
    }
  };
  const uvs = (mat, pairs) => { const [, w, h] = TEX[mat]; return w ? pairs.map(([a, b]) => [a / w, b / h]) : null; };
  const unit = [[0, 0], [1, 0], [1, 1], [0, 1]];
  /** An upright rectangle on a face, q out from it, facing out. */
  const panel = (f, mat, s0, s1, y0, y1, q, color) => poly(mat, [at(f, s0, y0, q), at(f, s1, y0, q), at(f, s1, y1, q), at(f, s0, y1, q)],
    uvs(mat, [[s0, y0], [s1, y0], [s1, y1], [s0, y1]]) || unit, [f.n[0], 0, f.n[1]], color);
  /** A level rectangle on a face, from q0 to q1 out, facing up (1) or down (-1). */
  const level = (f, mat, s0, s1, q0, q1, y, up, color) => poly(mat, [at(f, s0, y, q0), at(f, s1, y, q0), at(f, s1, y, q1), at(f, s0, y, q1)],
    uvs(mat, [[s0, q0], [s1, q0], [s1, q1], [s0, q1]]) || unit, [0, up, 0], color);
  /** An upright rectangle square to a face at s, facing along it (dir 1: toward larger s). */
  const side = (f, mat, s, y0, y1, q0, q1, dir, color) => poly(mat, [at(f, s, y0, q0), at(f, s, y0, q1), at(f, s, y1, q1), at(f, s, y1, q0)],
    uvs(mat, [[q0, y0], [q1, y0], [q1, y1], [q0, y1]]) || unit, [f.t[0] * dir, 0, f.t[1] * dir], color);
  /** A block standing out from a face, open at the back. */
  const block = (f, mat, s0, s1, y0, y1, q0, q1, color, frontMat = mat, frontColor = color) => {
    panel(f, frontMat, s0, s1, y0, y1, q1, frontColor); level(f, mat, s0, s1, q0, q1, y1, 1, color); level(f, mat, s0, s1, q0, q1, y0, -1, color);
    side(f, mat, s0, y0, y1, q0, q1, -1, color); side(f, mat, s1, y0, y1, q0, q1, 1, color);
  };
  /** The four inner sides of an opening [s0, s1, y0, y1], from q0 back to q1. */
  const reveal = (f, mat, [s0, s1, y0, y1], q0, q1, color, sill = [mat, color]) => {
    side(f, mat, s0, y0, y1, q1, q0, 1, color); side(f, mat, s1, y0, y1, q1, q0, -1, color);
    level(f, mat, s0, s1, q1, q0, y1, -1, color); if (sill) level(f, sill[0], s0, s1, q1, q0, y0, 1, sill[1]);
  };
  /** A wall with rectangular openings left out. */
  const wall = (f, mat, s0, s1, y0, y1, q, holes, color) => {
    const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h[2], h[3]])])].filter((y) => y >= y0 && y <= y1).sort((a, b) => a - b);
    for (let i = 0; i + 1 < ys.length; i++) {
      const m = (ys[i] + ys[i + 1]) / 2, cut = holes.filter((h) => h[2] < m && h[3] > m).sort((a, b) => a[0] - b[0]); let s = s0;
      for (const h of cut) { if (h[0] > s + 1e-6) panel(f, mat, s, h[0], ys[i], ys[i + 1], q, color); s = Math.max(s, h[1]); }
      if (s1 > s + 1e-6) panel(f, mat, s, s1, ys[i], ys[i + 1], q, color);
    }
  };
  // glass in slightly different tones, a few with pale shades behind them
  const TONES = [0xc3ced4, 0xaebac1, 0xd2dade, 0x9ca7ad, 0xb8c1c5, 0xdedfd8];
  /**
   * A window: glass at q, a frame round it, uprights at the given shares of its width, and rails at shares of its height;
   * a rail may be [share, from pane, to pane] to cross only some of the lights.
   */
  const sash = (f, [s0, s1, y0, y1], q, uprights = [], rails = [], bar = 0.07, tone = null) => {
    const ed = [0, ...uprights, 1].map((k) => s0 + (s1 - s0) * k);
    for (let i = 0; i + 1 < ed.length; i++) panel(f, "glass", ed[i], ed[i + 1], y0, y1, q, tone ?? TONES[Math.floor(rnd() * TONES.length)]);
    const Q = q + 0.07;
    block(f, "plain", s0, s0 + bar, y0, y1, q, Q, FRAME); block(f, "plain", s1 - bar, s1, y0, y1, q, Q, FRAME);
    block(f, "plain", s0 + bar, s1 - bar, y1 - bar, y1, q, Q, FRAME); block(f, "plain", s0 + bar, s1 - bar, y0, y0 + bar, q, Q, FRAME);
    for (const s of ed.slice(1, -1)) block(f, "plain", s - bar * 0.9, s + bar * 0.9, y0 + bar, y1 - bar, q, Q + 0.05, FRAME);
    for (const r of rails) { const [k, a, b] = Array.isArray(r) ? r : [r, 0, ed.length - 1], y = y0 + (y1 - y0) * k; block(f, "plain", ed[a] + bar, ed[b] - bar, y - 0.03, y + 0.03, q, q + 0.055, FRAME); }
  };

  // ======== the Adams St. front ========
  const f = F.front, SHOP = [S(377), S(1074), 0, Y(1277)], SILL8 = 27.42, HEAD8 = 29.75, SILL4 = Y(996), STEP = 0.354 * FT;
  const bays = [0, 1, 2, 3].map((k) => 5.29 * FT + k * (14 + 2 * 0.354 + 3.875) * FT), BAY = (14 + 2 * 0.354) * FT;
  const frames = [377, 561, 746, 929].map((p) => [S(p), S(p + 148), Y(1235), Y(1041)]);
  const upper = bays.map((s) => [s, s + BAY, SILL4, HEAD8]);
  wall(f, "brick", 0, W, 0, HEAD8, 0, [SHOP, ...frames, ...upper], BRICK);
  // the top band is newer, redder brick, laid when the cornice came off
  panel(f, "brick", 0, W, HEAD8, PARAPET - 0.12, 0, NEW_BRICK);

  // floors 4-8: wide windows in stepped recesses between the piers
  const ROWS = [[926, 996], [808, 880], [692, 762], [572, 645]].map(([a, b]) => [Y(b), Y(a)]);
  for (const [s0, s1] of upper) {
    reveal(f, "brick", [s0, s1, SILL4, SILL8], 0, -0.16, BRICK, ["plain", TERRA]);
    const a = s0 + STEP, b = s1 - STEP, holes = ROWS.map(([y0, y1]) => [a, b, Math.max(y0, SILL4 + 0.02), y1]);
    for (const [p, q] of [[s0, a], [b, s1]]) panel(f, "brick", p, q, SILL4, SILL8, -0.16, BRICK);
    side(f, "brick", a, SILL4, SILL8, -0.32, -0.16, 1, BRICK); side(f, "brick", b, SILL4, SILL8, -0.32, -0.16, -1, BRICK);
    wall(f, "brick", a, b, SILL4, SILL8, -0.32, holes, 0xf0e6e2);
    for (const h of holes) {
      reveal(f, "brick", h, -0.32, -0.5, 0xd8c8c2, ["plain", TERRA2]); sash(f, h, -0.5, [0.245, 0.755], [[0.5, 0, 1], [0.5, 2, 3]]);
      if (h[2] > SILL4 + 0.1) block(f, "plain", a, b, h[2] - 0.12, h[2], -0.32, -0.25, TERRA2);
    }
    // the eighth floor sits deeper, behind a ledge
    const e = [s0, s1, SILL8, HEAD8];
    reveal(f, "brick", e, 0, -0.95, NEW_BRICK, ["plain", TERRA2]); block(f, "plain", s0, s1, SILL8 - 0.16, SILL8 + 0.02, -0.16, 0.06, TERRA2);
    sash(f, [s0, s1, SILL8 + 0.03, HEAD8 - 0.62], -0.95, [0.245, 0.755], [[0.5, 0, 1], [0.5, 2, 3]]); sash(f, [s0, s1, HEAD8 - 0.6, HEAD8], -0.95, [0.5]);
  }
  // the ornamented belt under the fourth floor, on a plain moulding
  block(f, "plain", S(369), S(1081), Y(1013), Y(1008), 0, 0.2, TERRA2);
  block(f, "plain", S(363), S(1087), Y(1008), SILL4, 0, 0.32, TERRA, "belt", 0xffffff);

  /** A lion's head on the sill of the second-floor windows: a rounded mane and a muzzle. */
  const lion = (s, y) => {
    const ringOf = (r, q) => Array.from({ length: 8 }, (_, i) => at(f, s + Math.cos(i * Math.PI / 4 + 0.39) * r, y + Math.sin(i * Math.PI / 4 + 0.39) * r, q));
    let last = ringOf(0.19, 0);
    for (const [r, q] of [[0.21, 0.16], [0.15, 0.3], [0.09, 0.34], [0.07, 0.42]]) {
      const next = ringOf(r, q);
      for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, a = (i + 1) * Math.PI / 4 - 0.0; poly("plain", [last[i], last[j], next[j], next[i]], unit, [f.t[0] * Math.cos(a) * 0.8, Math.sin(a) * 0.8, f.n[1] * 0.6], TERRA2); }
      last = next;
    }
    poly("plain", last, last.map(() => [0, 0]), [0, 0, f.n[1]], DARK);
  };
  // floors 2-3: each pair of windows in one framed, recessed panel
  for (const [s0, s1, y0, y1] of frames) {
    const R = 0.27, a = s0 + 1.08, b = s1 - 1.08, y2t = Y(1158), p0 = Y(1158), p1 = Y(1114), lad = 0.09, B = y0 + 0.2;
    // the thin outer strip runs all the way round; the wide band stops at the window slot
    for (const [q0, q1, r0, r1] of [[s0, s0 + lad, y0, y1], [s1 - lad, s1, y0, y1], [s0 + lad, s1 - lad, y1 - lad, y1]]) block(f, "plain", q0, q1, r0, r1, -0.12, 0.05, TERRA2);
    for (const [p, q] of [[s0 + lad, s0 + R], [s1 - R, s1 - lad]]) block(f, "plain", p, q, y0, y1 - lad, -0.12, 0.0, TERRA);
    for (const [p, q] of [[s0 + R, a], [b, s1 - R]]) {
      block(f, "plain", p, q, y1 - R, y1 - lad, -0.12, 0.0, TERRA); block(f, "plain", p, q, y0, B, -0.12, 0.0, TERRA);
      panel(f, "brick", p, q, B, y1 - R, -0.12, BRICK);
    }
    // the zigzag borders inside the band
    const z = 0.13, zig = (q0, q1, r0, r1) => block(f, "plain", q0, q1, r0, r1, -0.12, -0.05, TERRA2, "zigzag", 0xffffff);
    zig(s0 + R, s0 + R + z, B, y1 - R); zig(s1 - R - z, s1 - R, B, y1 - R);
    zig(s0 + R + z, a, y1 - R - z, y1 - R); zig(b, s1 - R - z, y1 - R - z, y1 - R); zig(s0 + R + z, a, B, B + z); zig(b, s1 - R - z, B, B + z);
    // the slot with the two windows and the ornamental panel between them
    side(f, "brick", a, B, y1 - lad, -0.55, -0.12, 1, 0xd8c8c2); side(f, "brick", b, B, y1 - lad, -0.55, -0.12, -1, 0xd8c8c2);
    level(f, "plain", a, b, -0.55, -0.12, y1 - lad, -1, TERRA2);
    sash(f, [a, b, p1 + 0.08, y1 - lad], -0.55, [0.5], [0.5]); block(f, "plain", a, b, p1, p1 + 0.08, -0.55, -0.22, TERRA);
    block(f, "plain", a, b, p0, p1, -0.55, -0.3, TERRA2, "panel", 0xffffff);
    sash(f, [a, b, B, y2t], -0.55, [], []);
    for (const [p, dir] of [[a, 1], [b, -1]]) for (const [w, h, q] of [[0.3, 0.14, -0.34], [0.16, 0.3, -0.38]]) block(f, "plain", Math.min(p, p + dir * w), Math.max(p, p + dir * w), y2t - h, y2t, -0.55, q, TERRA);
    // the sill between two lions' heads
    block(f, "plain", a - 0.1, b + 0.1, y0 - 0.02, B, -0.55, 0.14, TERRA2); lion(a - 0.08, y0 + 0.04); lion(b + 0.08, y0 + 0.04);
  }

  // the rounded moulding over the shops, fluted every meter, ending in square ornaments
  {
    const s0 = S(352), s1 = S(1101), prof = [[0, 4.72], [0.14, 4.70], [0.25, 4.62], [0.3, 4.52], [0.26, 4.42], [0.12, 4.36], [0, 4.35]];
    for (let i = 0; i + 1 < prof.length; i++) {
      const [q0, a] = prof[i], [q1, b] = prof[i + 1], n = [0, q1 - q0, -(a - b)];
      poly("plain", [at(f, s0, a, q0), at(f, s1, a, q0), at(f, s1, b, q1), at(f, s0, b, q1)], uvs("plain", [[s0, a], [s1, a], [s1, b], [s0, b]]), n, TERRA);
    }
    for (let s = s0 + 0.9; s < s1 - 0.6; s += 1.0) block(f, "plain", s, s + 0.16, 4.38, 4.68, 0.1, 0.34, TERRA2);
    for (const [a, b] of [[S(339), S(367)], [S(1086), S(1114)]]) {
      block(f, "plain", a, b, Y(1293), Y(1264) + 0.05, 0, 0.36, TERRA2);
      block(f, "plain", a + 0.14, b - 0.14, Y(1293) + 0.14, Y(1264) - 0.09, 0.36, 0.42, TERRA); block(f, "plain", a + 0.28, b - 0.28, Y(1293) + 0.28, Y(1264) - 0.23, 0.42, 0.5, TERRA2);
    }
  }

  // ======== the ground floor: two granite portals between shop windows ========
  {
    const top = SHOP[3], Q = -0.3;
    reveal(f, "brick", SHOP, 0, Q, 0xd8c8c2, null);
    const shop = (p0, p1, posts) => {
      const a = S(p0), b = S(p1), n = posts * 4;
      block(f, "plain", a, b, 0, 0.55, Q, Q + 0.12, 0x5a4c42);
      for (let i = 0; i < n; i++) { const w = (b - a) / n; block(f, "plain", a + i * w + 0.08, a + (i + 1) * w - 0.08, 0.1, 0.45, Q + 0.12, Q + 0.18, 0x6d5d51); }
      sash(f, [a, b, 0.55, top], Q, posts === 2 ? [0.5] : [], [(1.9 - 0.55) / (top - 0.55)], 0.09, 0x97a1a6);
      block(f, "plain", a + 0.09, b - 0.09, 0.64, 1.1, Q, Q + 0.05, 0x7b7f80);
    };
    shop(377, 490, 1); shop(597, 858, 2);
    for (const [p0, p1] of [[490, 597], [858, 963]]) {
      const a = S(p0), b = S(p1), da = a + 0.78, db = b - 0.78, H = 2.96, q = -0.08;
      wall(f, "plain", a, b, 0, top, q, [[da, db, 0, H]], GRANITE); side(f, "plain", a, 0, top, Q, q, -1, GRANITE); side(f, "plain", b, 0, top, Q, q, 1, GRANITE);
      block(f, "plain", a + 0.12, b - 0.12, H + 0.14, top - 0.12, q, q + 0.05, 0x87776a);
      for (const [p, w] of [[a, da], [db, b]]) block(f, "plain", p, w, 0, 0.35, q, q + 0.06, 0x64564c);
      reveal(f, "plain", [da, db, 0, H], q, -1.3, 0x5c5048, ["plain", 0x6a665f]); sash(f, [da, db, 0.03, H], -1.3, [0.5], [0.72], 0.1, 0x8c979c);
    }
    // the west bay: a high window over a pair of doors with side lights, and two lanterns
    const a = S(963), b = S(1074); sash(f, [a, b, 2.75, top], Q, [], [], 0.09, 0xa3adb2); block(f, "plain", a, b, 2.6, 2.75, Q, Q + 0.14, TERRA2);
    sash(f, [a, b, 0.03, 2.6], Q, [0.24, 0.5, 0.76], [[0.18, 0, 1], [0.18, 3, 4]], 0.09, 0x8c979c);
    for (const s of [a - 0.35, b + 0.3]) { block(f, "plain", s - 0.14, s + 0.14, 2.35, 2.95, 0.12, 0.4, 0x2e2b29); block(f, "plain", s - 0.09, s + 0.09, 2.45, 2.85, 0.4, 0.46, 0xd8cfae); block(f, "plain", s - 0.05, s + 0.05, 2.6, 2.7, -0.08, 0.12, 0x2e2b29); }
    // the two dark awnings over the middle windows, as in the 2025 aerial, without their lettering
    for (const [p, q] of [[600, 724], [731, 855]]) {
      const s0 = S(p), s1 = S(q), y1 = 4.2, y0 = 3.3, o0 = 0.02, o1 = 1.15, n = [0, o1 - o0, -(y1 - y0)];
      const A = [at(f, s0, y1, o0), at(f, s1, y1, o0), at(f, s1, y0, o1), at(f, s0, y0, o1)]; poly("plain", A, uvs("plain", [[s0, 0], [s1, 0], [s1, 1.4], [s0, 1.4]]), n, NAVY);
      poly("plain", A.map(([x, y, z]) => [x, y - 0.06, z]), unit, n.map((v) => -v), NAVY);
      block(f, "plain", s0, s1, y0 - 0.24, y0 + 0.0, o1 - 0.05, o1, NAVY); panel(f, "plain", s0, s1, y0 - 0.24, y0 - 0.06, o1 - 0.05, NAVY);
      for (const [s, dir] of [[s0, -1], [s1, 1]]) poly("plain", [at(f, s, y1, o0), at(f, s, y0, o1), at(f, s, y0, o0)], [[0, 1], [1, 0], [0, 0]], [f.t[0] * dir, 0, 0], NAVY);
    }
  }

  // ======== the alley side, east: the same brick, windows on every floor above the first ========
  {
    const e = F.east, K = D / (80.125 * FT), at2 = (a, b) => [D - b * FT * K, D - a * FT * K], floors = [1256, 1139, 1021, 904, 786, 669, 552].map(Y), holes = [];
    floors.forEach((y, i) => {
      const y0 = y + 0.85, y1 = y + (i === 6 ? 2.95 : 3.05);
      for (const [a, b, up] of [[8, i < 2 ? 15.6 : 13.04, i < 2 ? [0.5] : []], [19.13, 29, [0.333, 0.667]], [35.08, 44.96, [0.333, 0.667]], [51.04, 60.92, [0.333, 0.667]], [73.04, 76.04, []]]) holes.push([...at2(a, b), y0, y1, up]);
    });
    wall(e, "brick", 0, D, 0, BACK, 0, holes, BRICK); panel(e, "brick", D - BOX_D, D, BACK, PARAPET - 0.12, 0, BRICK);
    for (const h of holes) { reveal(e, "brick", h, 0, -0.2, 0xd8c8c2, ["plain", SILL]); sash(e, h, -0.2, h[4], [0.5]); block(e, "plain", h[0] - 0.08, h[1] + 0.08, h[2] - 0.14, h[2], 0, 0.08, SILL); }
  }

  // ======== the west party wall: blank common brick, a dark patch at the top, and newer brick closing the old light court ========
  {
    const w = F.west, T = PARAPET - 0.12, put = (pts, color) => poly("common", pts.map(([s, y]) => at(w, s, y, 0)), uvs("common", pts), [-1, 0, 0], color), COURT = 19.4;
    const curve = [[0, 26.6], [0.9, 28.2], [2.1, 29.8], [3.6, 30.9], [6.5, T - 0.35]];
    put([...curve, [6.5, T], [0, T]], 0xb5a89e);
    put([[0, 0], [COURT, 0], [COURT, BACK], [BOX_D, BACK], [BOX_D, T], [6.5, T], ...[...curve].reverse()], 0xffffff);
    put([[COURT, 0], [D, 0], [D, BACK], [COURT, BACK]], 0xfbf5f0);
  }
  panel(F.south, "common", 0, W, 0, BACK, 0, 0xf1e8e0);

  // ======== the roofs ========
  const FLAT = { o: [-HW, -HD], t: [1, 0], n: [0, 1] };       // level pieces measured from the northwest corner: s east, q south
  const slab = (mat, s0, s1, q0, q1, y0, y1, color) => {       // a freestanding block on a roof
    const g = { o: [-HW, -HD], t: [1, 0], n: [0, 1] }; panel(g, mat, s0, s1, y0, y1, q1, color); level(g, mat, s0, s1, q0, q1, y1, 1, color);
    side(g, mat, s0, y0, y1, q0, q1, -1, color); side(g, mat, s1, y0, y1, q0, q1, 1, color);
    poly(mat, [at(g, s0, y0, q0), at(g, s1, y0, q0), at(g, s1, y1, q0), at(g, s0, y1, q0)], uvs(mat, [[s0, y0], [s1, y0], [s1, y1], [s0, y1]]) || unit, [0, 0, -1], color);
  };
  const drum = (s, q, r, y0, y1, color, r1 = r) => {           // a round vent or fan
    const N = 12, ringOf = (k, y) => Array.from({ length: N }, (_, i) => at(FLAT, s + Math.cos(i * 6.2832 / N) * k, y, q + Math.sin(i * 6.2832 / N) * k)), A = ringOf(r, y0), B = ringOf(r1, y1);
    for (let i = 0; i < N; i++) { const j = (i + 1) % N, a = (i + 0.5) * 6.2832 / N; poly("plain", [A[i], A[j], B[j], B[i]], unit, [Math.cos(a), 0, Math.sin(a)], color); }
    poly("plain", B, B.map(() => [0, 0]), [0, 1, 0], color);
  };
  const PW = 0.36;
  level(FLAT, "white", PW, W - PW, PW, BOX_D, ROOF, 1, 0xffffff);
  // the parapet's inner faces, then its coping: thin metal in front, clay tiles on the west wall
  const T = PARAPET - 0.12, inner = 0xcfd2d2;
  poly("plain", [at(FLAT, PW, ROOF, PW), at(FLAT, W - PW, ROOF, PW), at(FLAT, W - PW, T, PW), at(FLAT, PW, T, PW)], uvs("plain", [[0, 0], [W, 0], [W, 0.8], [0, 0.8]]), [0, 0, 1], inner);
  side(FLAT, "plain", PW, ROOF, T, PW, BOX_D, 1, inner); side(FLAT, "plain", W - PW, ROOF, T, PW, BOX_D, -1, inner);
  slab("plain", -0.05, W + 0.05, -0.06, PW + 0.04, T, PARAPET, COPING); slab("plain", W - PW - 0.04, W + 0.05, PW + 0.04, BOX_D, T, PARAPET, COPING);
  slab("plain", -0.05, PW + 0.04, PW + 0.04, BOX_D, T, PARAPET - 0.04, 0xa58a76);
  for (let q = 0.9; q < BOX_D - 0.2; q += 0.62) slab("plain", -0.09, PW + 0.08, q, q + 0.09, T + 0.02, PARAPET + 0.02, 0x96796a);

  // the metal rooftop box over the back of the building, covering the old light court too
  {
    const I = 0.12, L = 0.24, top = BOX - 0.3;
    for (const [face, a, b] of [[F.west, BOX_D, D - I], [F.east, I, D - BOX_D], [F.south, I, W - I]]) { panel(face, "panels", a, b, BACK + 0.08, BOX - 0.14, -I, 0xffffff); block(face, "plain", face === F.south ? 0 : face === F.west ? a + 0.05 : a, face === F.south ? W : face === F.east ? b - 0.05 : b, BACK, BACK + 0.08, -I - 0.02, 0.04, COPING); }
    // the part of the box below the parapet's top shows only from the front roof
    poly("panels", [at(FLAT, I, ROOF, BOX_D), at(FLAT, W - I, ROOF, BOX_D), at(FLAT, W - I, BOX - 0.14, BOX_D), at(FLAT, I, BOX - 0.14, BOX_D)], uvs("panels", [[0, 0], [W, 0], [W, 5], [0, 5]]), [0, 0, -1], 0xffffff);
    level(FLAT, "grey", I + L, W - I - L, BOX_D + L, D - I - L, top, 1, 0xffffff);
    const r = [[I, W - I, BOX_D, BOX_D + L], [I, W - I, D - I - L, D - I], [I, I + L, BOX_D + L, D - I - L], [W - I - L, W - I, BOX_D + L, D - I - L]];
    for (const [a, b, c, d] of r) slab("plain", a - (a === I ? 0.05 : 0), b + (b === W - I ? 0.05 : 0), c - (c === BOX_D ? 0.05 : 0), d + (d === D - I ? 0.05 : 0), BOX - 0.14, BOX, METAL);
    // the inside of the rim
    const g = { o: [-HW, -HD], t: [1, 0], n: [0, 1] }, c = 0xb9bbb5, x0 = I + L, x1 = W - I - L, z0 = BOX_D + L, z1 = D - I - L;
    panel(g, "plain", x0, x1, top, BOX - 0.14, z0, c); side(g, "plain", x0, top, BOX - 0.14, z0, z1, 1, c); side(g, "plain", x1, top, BOX - 0.14, z0, z1, -1, c);
    poly("plain", [at(g, x0, top, z1), at(g, x1, top, z1), at(g, x1, BOX - 0.14, z1), at(g, x0, BOX - 0.14, z1)], unit, [0, 0, -1], c);
    // the louver near the west end of its north side
    const back = { o: [HW, -HD + BOX_D], t: [-1, 0], n: [0, -1] }, l0 = W - 2.6, l1 = W - 0.8, ly0 = 34.1, ly1 = 35.1;
    block(back, "plain", l0, l1, ly0, ly1, 0, 0.07, 0x8b8a84); for (let y = ly0 + 0.1; y < ly1 - 0.1; y += 0.17) block(back, "plain", l0 + 0.09, l1 - 0.09, y, y + 0.07, 0.07, 0.14, 0x55544f);
    // roof fan, hatch and curb, where the 2025 aerial shows them
    slab("plain", 3.0, 4.2, 22.0, 23.2, top, top + 0.35, METAL); drum(3.6, 22.6, 0.42, top + 0.35, top + 0.75, 0x9da09c); drum(3.6, 22.6, 0.62, top + 0.75, top + 1.05, METAL, 0.36);
    slab("plain", 10.1, 11.3, 22.2, 23.2, top, top + 0.55, 0xe4e5e1); slab("plain", 11.85, 12.35, 20.3, 20.8, top, top + 0.4, 0xc9cbc6); drum(17.7, 19.6, 0.12, top, top + 0.6, 0x6e706c);
  }
  // the front roof: a unit on its curb by the alley, and pipe vents
  slab("plain", 22.45, 24.05, 7.3, 10.6, ROOF, ROOF + 0.3, 0x74777a); slab("plain", 22.65, 23.85, 7.5, 8.8, ROOF + 0.3, ROOF + 1.15, 0xc3c6c5); slab("plain", 22.65, 23.85, 9.1, 10.4, ROOF + 0.3, ROOF + 1.15, 0xb7bbba);
  for (const q of [8.15, 9.75]) drum(23.25, q, 0.42, ROOF + 1.15, ROOF + 1.22, 0x4b4e50);
  for (const [a, d, r, h] of [[12.9, 5.5, 0.1, 0.5], [16.6, 9.2, 0.16, 0.6], [18.5, 9.4, 0.28, 0.7], [18.6, 9.0, 0.1, 0.5], [14.4, 10.8, 0.14, 0.6], [14.3, 12.0, 0.2, 0.55], [14.9, 12.4, 0.12, 0.45], [23.4, 1.0, 0.1, 0.4]]) { drum(a, d, r + 0.12, ROOF, ROOF + 0.1, 0xb4b8b8); drum(a, d, r, ROOF + 0.1, ROOF + h, 0x7d8080); }

  // ======== one mesh a material ========
  const g = new THREE.Group(); g.name = "chapin-gore-building";
  for (const [k, b] of Object.entries(buf)) {
    const geo = new THREE.BufferGeometry();
    for (const [n, a, s] of [["position", b.p, 3], ["normal", b.n, 3], ["uv", b.u, 2], ["color", b.c, 3]]) geo.setAttribute(n, new THREE.Float32BufferAttribute(a, s));
    geo.normalizeNormals();
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: TEX[k][0], roughness: ROUGH[k] ?? 0.9, metalness: 0, vertexColors: true }));
    mesh.name = "chapin-gore-" + k; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  return g;
}
