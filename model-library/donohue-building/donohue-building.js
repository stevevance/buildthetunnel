/*
 * Donohue Building, 701-721 S Dearborn St, Chicago: the eight-story Romanesque printing loft by Julius Speyer, built for the printers
 * Donohue and Henneberry about 1883 to 1887 and turned into residential lofts in 1979. It replaces OpenStreetMap way 118074934, which
 * is the original building only. The ten-story annex to the south (727 S Dearborn, Alfred S. Alschuler, 1913) is a separate outline,
 * way 118074931, and isn't modeled. For Chicago Cityscape's Development Map.
 *
 * Walls: Dearborn St (west) and Plymouth Ct (east) are street fronts. The north wall adjoins the three-story Grace Place and shows above
 * it; the south wall adjoins the annex. Polk St is a half block south and doesn't touch this building.
 *
 * Where the numbers come from (sources: donohue-building.md):
 *   - Measured, OpenStreetMap: the outline, 21.9 x 62.9 m, its place and its 1.5 degree turn.
 *   - Measured, the State's 2022 LiDAR above the street: roof 31.1 m, raised center and penthouses 34.6 to 34.8 m.
 *   - Counted and scaled (+-0.4 m) from a 2006 photo of Dearborn St, flattened to a straight elevation: piers, windows, floor levels, the
 *     arched entrance, the loggia, the arcade and brackets of the south end bay, the penthouse over it.
 *   - Counted in a 2002 photo of Plymouth Ct: windows, courses, the stair window, the fire escapes. Their spacing is evened out.
 *   - The 2025 aerial: roof units, vents, penthouses, the pier tops.
 * Assumed: the Dearborn front's north end bay (a mirror of the south one), the top of the raised center, Plymouth Ct's top floor north of
 * the stair, its doors, the north wall, relief patterns, air conditioners, grime. The entrance tower of 1887 is gone; only its base is left.
 * About 35,000 triangles, 20 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in fisher-building and harold-washington-library.
 * No lettering, figures or signs.
 */
export const DONOHUE_BUILDING_CENTRE = [-87.628879, 41.873081];
export const DONOHUE_BUILDING_BBOX = [-87.629024, 41.872793, -87.628716, 41.873367];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.873081 * Math.PI / 180);
const TURN = 0.0264;                       // the walls' turn from the compass, radians
const MID = [0.22, 0.16];                  // the plan's middle, metres from the center
const HU = 10.95, HV = 31.45;              // half the width (west to east) and half the length (north to south)
/* OpenStreetMap way 118074934, metres east and south of the center */
const OUTLINE = [[-9.96, 31.82], [12.07, 31.48], [10.31, -31.55], [-11.53, -31.1], [-9.96, 31.82]];

/* Heights in metres: the sills of floors 2 to 8, then the top of the eighth-floor wall. */
const SILL = [5.1, 8.95, 12.75, 16.5, 20.2, 23.9, 27.65, 30.75];
const ROOF = 31.15, EAVE = 31.8, HIGH = 32.35, CENTER = 34.6;
/* The centers of the Dearborn piers, metres south of the middle; the bays lie between them. */
const PIERS = [-31.0, -24.8, -11.2, -3.75, 2.75, 9.65, 23.5, 31.0], PW = 0.9;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function donohueBuildingFootprints(origin = DONOHUE_BUILDING_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = DONOHUE_BUILDING_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildDonohueBuilding({ THREE, origin = DONOHUE_BUILDING_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Brick: 16 x 24 bricks of slightly different tones with thin joints and faint soot. One tile is 3.4 x 1.8 m. */
  const bricks = (r0, g0, b0, spread, seed) => canvas(512, 512, (g, w, h) => {
    g.fillStyle = "rgb(" + [r0 - 26, g0 - 20, b0 - 18].join() + ")"; g.fillRect(0, 0, w, h);
    const bh = h / 24;
    for (let j = 0; j < 24; j++) for (let i = 0; i < 17; i++) {
      const t = (hash(seed + (i % 16) * 13 + j * 71) - 0.5) * spread;
      g.fillStyle = "rgb(" + [r0 + t, g0 + t * 0.8, b0 + t * 0.75].map(Math.round).join() + ")"; g.fillRect(i * 32 - (j % 2) * 16, j * bh, 30, bh - 2.5);
    }
    for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(40,22,20,0.018)"; g.beginPath(); g.ellipse(100 + hash(i + seed) * 310, 90 + hash(i + 50) * 330, 60, 90, 0, 0, 7); g.fill(); }
  });
  /* Rough stone blocks in courses, lit from above. One tile is 2.6 x 1.8 m. */
  const rough = (r0, g0, b0, seed) => canvas(512, 384, (g, w, h) => {
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) {
      const x = i * 128 - (j % 2) * 64, y = j * 96, t = (hash(seed + (i % 4) * 7 + j * 31) - 0.5) * 30;
      g.fillStyle = "rgb(" + [r0 + t, g0 + t, b0 + t].map(Math.round).join() + ")"; g.fillRect(x, y, 128, 96);
      g.fillStyle = "rgba(255,225,205,0.14)"; g.fillRect(x + 6, y + 6, 112, 20); g.fillStyle = "rgba(30,15,12,0.22)"; g.fillRect(x + 6, y + 70, 116, 20);
      g.fillStyle = "rgba(35,18,15,0.55)"; g.fillRect(x, y, 128, 4); g.fillRect(x, y, 4, 96);
    }
    for (let i = 0; i < 500; i++) { g.fillStyle = i % 2 ? "rgba(40,20,15,0.14)" : "rgba(255,220,200,0.10)"; g.fillRect(hash(i + seed) * w, hash(i + 400) * h, 9, 6); }
  });
  /* Patterned brick panels: a grid of small raised diamonds. One tile is 0.8 m wide. */
  const diaper = (base, dark, light) => canvas(256, 128, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) {
      const x = i * 42.67 + 21, y = j * 42.67 + 21;
      for (const [o, c, r] of [[3, dark, 16], [-1, light, 11]]) { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + o - r); g.lineTo(x + r, y + o); g.lineTo(x, y + o + r); g.lineTo(x - r, y + o); g.fill(); }
    }
  });
  /* Eight double-hung windows side by side: dark glass, sky, and blinds at different heights, in dark red sashes. */
  const panes = canvas(1024, 256, (g) => {
    const blind = [0, 0.25, 0.9, 0.45, 0, 0.6, 0.9, 0.35];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 60, 256);
      s.addColorStop(0, i % 3 ? "#8fa0ab" : "#5c6b76"); s.addColorStop(0.5, "#566571"); s.addColorStop(1, "#333f49");
      g.fillStyle = s; g.fillRect(x, 0, 128, 256);
      g.fillStyle = "#c3c4bd"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.fillStyle = "rgba(90,95,95,0.25)"; for (let k = 0; k < 128; k += 9) g.fillRect(x + k, 0, 2, 256 * blind[i]);
      g.strokeStyle = "#74332d"; g.lineWidth = 16; g.strokeRect(x, 0, 128, 256);
    }
  });
  /* Shop and second-floor glass: dark rooms behind a soft reflection. */
  const shop = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 80, h); s.addColorStop(0, "#77858c"); s.addColorStop(0.5, "#454f55"); s.addColorStop(1, "#2a3034");
    g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(225,220,205,0.10)"; g.fillRect(0, 0, w, 70);
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    brick: mat(bricks(136, 85, 74, 26, 5), 0xffffff, 0.9), rear: mat(bricks(124, 100, 86, 24, 60), 0xffffff, 0.9),
    patch: mat(bricks(158, 84, 66, 26, 90), 0xffffff, 0.9), tan: mat(bricks(172, 138, 112, 26, 120), 0xffffff, 0.9),
    stone: mat(rough(136, 94, 80, 11), 0xffffff, 0.9), trim: mat(null, 0x9a6452, 0.85), pale: mat(null, 0xa79f92, 0.9),
    panel: mat(diaper("#764539", "#4d2a24", "#9a6454"), 0xffffff, 0.85), dark: mat(diaper("#57483f", "#392e28", "#74645a"), 0xffffff, 0.9),
    granite: mat(null, 0xb18474, 0.6), glass: mat(panes, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05),
    sash: mat(null, 0x74332d, 0.75), iron: mat(null, 0x2a2b2d, 0.7, 0.15), door: mat(null, 0x5b3a2a, 0.75), beam: mat(null, 0x5e3f38, 0.8),
    roof: mat(null, 0xe2e1dc, 0.95), cope: mat(null, 0xa9705b, 0.9), metal: mat(null, 0xb4b7b6, 0.7, 0.15), wood: mat(null, 0x9a6a4a, 0.85),
  };
  /* The size of one texture tile in metres, for walls mapped by distance. */
  const TILE = { brick: [3.4, 1.8], rear: [3.4, 1.8], patch: [3.4, 1.8], tan: [3.4, 1.8], stone: [2.6, 1.8], panel: [0.8, 0.4], dark: [0.8, 0.4], shop: [3.4, 3.4] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat four-sided face, corners counterclockwise from outside; uv lists four [u, v] pairs. */
  const quad = (m, a, b, c, d, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] };
    const p = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], q = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    if (Math.hypot(...n) < 1e-9) { const r = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; n = [p[1] * r[2] - p[2] * r[1], p[2] * r[0] - p[0] * r[2], p[0] * r[1] - p[1] * r[0]]; }
    const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    uv ??= [[0, 0], [1, 0], [1, 1], [0, 1]];
    for (const [v, t] of [[a, uv[0]], [b, uv[1]], [c, uv[2]], [a, uv[0]], [c, uv[2]], [d, uv[3]]]) { h.pos.push(...v); h.nor.push(...n); h.uv.push(...t); }
  };
  /* A wall's own frame: s metres along it, y up, d metres out from it. dir is the direction of s in plan; out is to its right-hand side. */
  const frame = (x, z, dx, dz) => ({
    at: (s, y, d) => [x + dx * s - dz * d, y, z + dz * s + dx * d],
    sub: (s0, d0, s1, d1) => { const l = Math.hypot(s1 - s0, d1 - d0), a = (s1 - s0) / l, b = (d1 - d0) / l; return [frame(x + dx * s0 - dz * d0, z + dz * s0 + dx * d0, dx * a - dz * b, dz * a + dx * b), l]; },
  });
  /* Texture coordinates by distance for a face from (s0, y0) to (s1, y1). */
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb") => {
    const p = F.at;
    if (faces.includes("f")) quad(m, p(s0, y0, d1), p(s1, y0, d1), p(s1, y1, d1), p(s0, y1, d1), span(m, s0, s1, y0, y1));
    if (faces.includes("l")) quad(m, p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0), span(m, d0, d1, y0, y1));
    if (faces.includes("r")) quad(m, p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1), span(m, d0, d1, y0, y1));
    if (faces.includes("t")) quad(m, p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0), span(m, s0, s1, d0, d1));
    if (faces.includes("b")) quad(m, p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1), span(m, s0, s1, d0, d1));
  };
  /* An upright shaft with n sides at (s, d) on a wall; r1 is its radius at the top. */
  const shaft = (F, m, s, d, r, y0, y1, n = 6, r1 = r, cap = false) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 2 * Math.PI, b = ((i + 1) / n) * 2 * Math.PI, at = (t, q, y) => F.at(s + Math.sin(t) * q, y, d + Math.cos(t) * q);
      quad(m, at(a, r, y0), at(b, r, y0), at(b, r1, y1), at(a, r1, y1), span(m, i * 0.2, i * 0.2 + 0.2, y0, y1));
      if (cap) quad(m, at(a, r1, y1), at(b, r1, y1), F.at(s, y1, d), F.at(s, y1, d));
    }
  };
  /* A raised band between two lines of [s, y] points (inner and outer), from depth d0 out to d1: front, outer and inner edges. */
  const ribbon = (F, m, inner, outer, d0, d1) => {
    let run = 0;
    for (let i = 0; i + 1 < inner.length; i++) {
      const [a, b, c, e] = [inner[i], outer[i], outer[i + 1], inner[i + 1]], l = Math.hypot(c[0] - b[0], c[1] - b[1]), w = TILE[m]?.[0] ?? 1;
      const p = (q, d) => F.at(q[0], q[1], d);
      quad(m, p(a, d1), p(e, d1), p(c, d1), p(b, d1), [[run / w, 0], [(run + l) / w, 0], [(run + l) / w, 0.9], [run / w, 0.9]]);
      quad(m, p(b, d1), p(c, d1), p(c, d0), p(b, d0)); quad(m, p(a, d0), p(e, d0), p(e, d1), p(a, d1));
      run += l;
    }
  };
  /* Points of a half circle from the left side over the top to the right side. */
  const half = (cs, cy, r, n, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [cs + Math.cos(a) * r, cy + Math.sin(a) * ry]; });
  const arcBand = (F, m, cs, cy, r0, r1, d0, d1, n = 12, ry = 1) => ribbon(F, m, half(cs, cy, r0, n, r0 * ry), half(cs, cy, r1, n, r1 * ry), d0, d1);
  /* A wall panel from s0 to s1 and cy to y1 with a round-headed opening, its curved underside, and glass set back in it. */
  const archWall = (F, m, s0, s1, cy, y1, cs, r, d, back, glass, n = 12, ry = 1) => {
    const pts = half(cs, cy, r, n, r * ry), p = F.at, face = (a, b) => quad(m, p(a[0], a[1], d), p(b[0], b[1], d), p(b[0], y1, d), p(a[0], y1, d), [[a[0], a[1]], [b[0], b[1]], [b[0], y1], [a[0], y1]].map(([s, y]) => [s / (TILE[m]?.[0] ?? 1), y / (TILE[m]?.[1] ?? 1)]));
    if (cs - r - s0 > 0.01) face([s0, cy], pts[0]); if (s1 - cs - r > 0.01) face(pts[n], [s1, cy]);
    for (let i = 0; i < n; i++) {
      face(pts[i], pts[i + 1]);
      quad(m, p(...pts[i], back), p(...pts[i + 1], back), p(...pts[i + 1], d), p(...pts[i], d));
      quad(glass, p(pts[i][0], cy, back), p(pts[i + 1][0], cy, back), p(...pts[i + 1], back), p(...pts[i], back), [[0.03, 0.3], [0.1, 0.3], [0.1, 0.6], [0.03, 0.6]]);
    }
  };

  /* A straight square bar between two [s, y, d] points on a wall. */
  const bar = (F, m, a, b, w = 0.05) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ns = -(b[1] - a[1]) / l * w / 2, ny = (b[0] - a[0]) / l * w / 2, h = w / 2;
    const c = (p, i, j) => F.at(p[0] + ns * i, p[1] + ny * i, p[2] + h * j);
    for (const [i, j, k, q] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) quad(m, c(a, i, j), c(b, i, j), c(b, k, q), c(a, k, q));
  };

  /* ---------- window parts ---------- */
  let serial = 0;
  /* The top edge of an opening from a to b: flat, a shallow segmental arch, or a round one. top is its highest point. */
  const crown = (a, b, top, kind) => {
    if (kind === "flat") return [[a, top], [b, top]];
    const c = (a + b) / 2, w = (b - a) / 2, rise = kind === "round" ? w : 0.26, R = (w * w + rise * rise) / (2 * rise), n = kind === "round" ? 8 : 5, t = kind === "round" ? Math.PI / 2 : Math.asin(w / R);
    return Array.from({ length: n + 1 }, (_, i) => { const q = -t + 2 * t * i / n; return [c + Math.sin(q) * R, top - R + Math.cos(q) * R]; });
  };
  /*
   * One panel of wall from (s0, y0) to (s1, y1) with a window from a to b, y0 + 0.02 up to top: the wall round it, its reveals, the
   * double-hung sash behind, and sometimes an air conditioner. d is how far the wall face stands out.
   */
  const opening = (F, m, s0, s1, y0, y1, a, b, top, kind, d = 0, back = -0.3) => {
    const pts = crown(a, b, top, kind), p = F.at, k = Math.floor(hash(++serial) * 8), foot = y0 + 0.02;
    const face = (q0, q1, r1, r0) => { const c = [q0, q1, r1, r0]; quad(m, ...c.map(([s, y]) => p(s, y, d)), c.map(([s, y]) => [s / TILE[m][0], y / TILE[m][1]])); };
    if (a - s0 > 0.01) face([s0, y0], [a, y0], [a, y1], [s0, y1]); if (s1 - b > 0.01) face([b, y0], [s1, y0], [s1, y1], [b, y1]);
    for (let i = 0; i + 1 < pts.length; i++) {
      face(pts[i], pts[i + 1], [pts[i + 1][0], y1], [pts[i][0], y1]);
      quad("sash", p(...pts[i], back), p(...pts[i + 1], back), p(...pts[i + 1], d), p(...pts[i], d));
    }
    const e = pts[0][1], f = pts[pts.length - 1][1];
    quad(m, p(a, foot, d), p(a, foot, back), p(a, e, back), p(a, e, d)); quad(m, p(b, foot, back), p(b, foot, d), p(b, f, d), p(b, f, back));
    quad("glass", p(a, y0, back), p(b, y0, back), p(b, top, back), p(a, top, back), [[k / 8, 0], [(k + 1) / 8, 0], [(k + 1) / 8, 1], [k / 8, 1]]);
    const mid = (foot + top) / 2; box(F, "sash", a, b, mid - 0.05, mid + 0.05, back, back + 0.08, "ftb");
    if (hash(serial + 900) < 0.075) box(F, "metal", (a + b) / 2 - 0.34, (a + b) / 2 + 0.34, y0 + 0.06, y0 + 0.5, back, d + 0.32, "flrtb");
  };
  /* A row of windows at the given centers across a wall panel, all of one width and one head. */
  const row = (F, m, s0, s1, y0, y1, centers, w, top, kind, d = 0, hood = null) => centers.forEach((c, i) => {
    const l = i ? (centers[i - 1] + c) / 2 : s0, r = i + 1 < centers.length ? (c + centers[i + 1]) / 2 : s1;
    opening(F, m, l, r, y0, y1, c - w / 2, c + w / 2, top, kind, d);
    /* A raised brick label over an arched head. */
    if (hood) { const A = crown(c - w / 2 - 0.02, c + w / 2 + 0.02, top + 0.02, kind); ribbon(F, hood, A, A.map(([s, y]) => [c + (s - c) * 1.13, y + 0.17]), d, d + 0.07); }
  });
  const spread = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * (i + 0.5) / n);

  /* ---------- the Dearborn front (west) ---------- */
  /* s runs south from the north end; v is metres south of the middle. */
  const W = frame(-HU, -HV, 0, 1), at = (v) => v + HV;
  /* Shop windows on the first floor, with a door in the middle panel. */
  const shopfront = (F, s0, s1, n, doorAt) => {
    const w = (s1 - s0) / n;
    quad("shop", F.at(s0, 0.6, -0.45), F.at(s1, 0.6, -0.45), F.at(s1, 4.45, -0.45), F.at(s0, 4.45, -0.45), span("shop", s0, s1, 0.6, 4.45));
    box(F, "sash", s0, s1, 0, 0.6, -0.6, -0.25, "ft"); box(F, "sash", s0, s1, 3.3, 3.42, -0.45, -0.32, "ftb"); box(F, "sash", s0, s1, 4.27, 4.45, -0.6, -0.3, "fb");
    for (let i = 0; i <= n; i++) { const s = Math.min(s1 - 0.06, Math.max(s0 + 0.06, s0 + i * w)); box(F, "sash", s - 0.06, s + 0.06, 0.6, 4.3, -0.45, -0.28, "flr"); }
    const a = s0 + doorAt * w; box(F, "door", a + 0.14, a + w - 0.14, 0.05, 2.7, -0.4, -0.2, "flrt"); box(F, "shop", a + 0.32, a + w - 0.32, 0.95, 2.5, -0.2, -0.14, "f");
  };
  /* The first-floor lintel beam and the course over it, and the second-floor sill. */
  const beam = (F, s0, s1) => { box(F, "beam", s0, s1, 4.45, 4.85, -0.6, 0.12, "fb"); box(F, "trim", s0, s1, 4.85, SILL[0] + 0.02, -0.32, 0.2, "ftb"); for (const s of spread(s0, s1, Math.round((s1 - s0) / 1.6))) shaft(F, "beam", s, 0.12, 0.1, 4.6, 4.72, 6, 0.1, true); };
  /* A continuous sill course under floor f. */
  const course = (F, s0, s1, f, m = "trim", out = 0.1) => box(F, m, s0, s1, SILL[f] - 0.17, SILL[f] + 0.02, -0.32, out, "ftb");
  /* The parapet above a bay: wall, coping, and its inner face over the roof. */
  const parapet = (F, m, s0, s1, y0, y1, d = 0) => { box(F, m, s0, s1, y0, y1, d - 0.4, d, "f"); quad(m, F.at(s1, ROOF - 0.1, d - 0.4), F.at(s0, ROOF - 0.1, d - 0.4), F.at(s0, y1, d - 0.4), F.at(s1, y1, d - 0.4), span(m, s1, s0, ROOF - 0.1, y1)); box(F, "cope", s0, s1, y1, y1 + 0.14, d - 0.48, d + 0.1); };

  /* Six-window bays: two groups of three segmental-arched windows a floor; flat heads on the eighth. */
  const six = (s0, s1) => {
    const L = s1 - s0, c = [0.075, 0.235, 0.395, 0.605, 0.765, 0.925].map((k) => s0 + k * L), mid = (s0 + s1) / 2;
    for (let f = 0; f < 7; f++) {
      const last = f === 6; row(W, "brick", s0, s1, SILL[f], SILL[f + 1], c, 1.28, SILL[f] + (f ? last ? 2.35 : 2.72 : 2.95), last ? "flat" : "seg", 0, last ? null : "brick");
      if (f) course(W, s0, s1, f); if (last) c.forEach((x) => box(W, "trim", x - 0.72, x + 0.72, SILL[6] + 2.38, SILL[6] + 2.56, 0, 0.07));
    }
    box(W, "trim", s0, s1, 30.35, 30.55, 0, 0.12); parapet(W, "patch", s0, s1, 30.75, EAVE);
    shopfront(W, s0, mid - 0.4, 4, 1); shopfront(W, mid + 0.4, s1, 4, 2); beam(W, s0, s1); box(W, "stone", mid - 0.4, mid + 0.4, 0, 4.45, -0.6, 0.1, "flr");
  };
  /* A patterned brick band between two floors, in panels, with a small dentil course over the windows. */
  const band = (s0, s1, y0, y1, n) => {
    const w = (s1 - s0) / n; for (let i = 0; i < n; i++) box(W, "panel", s0 + i * w + 0.1, s0 + (i + 1) * w - 0.1, y0, y1, 0, 0.06);
    const k = Math.round((s1 - s0) / 0.42); for (let i = 0; i < k; i++) { const s = s0 + (i + 0.5) * (s1 - s0) / k; box(W, "brick", s - 0.1, s + 0.1, y0 - 0.26, y0 - 0.1, 0, 0.1, "flrb"); }
  };
  /* Four-window bays beside the entrance: square heads, patterned bands, round arches on the eighth floor. */
  const four = (s0, s1) => {
    const m = (s0 + s1) / 2, c = [-2.35, -0.82, 0.82, 2.35].map((k) => m + k * (s1 - s0) / 6.05);
    /* The second floor: a wide pane between two narrow ones under an iron lintel. */
    [[-2.2, 1.05], [0, 2.1], [2.2, 1.05]].forEach(([k, w], i) => opening(W, "brick", [s0, m - 1.36, m + 1.36][i], [m - 1.36, m + 1.36, s1][i], SILL[0], SILL[1], m + k - w / 2, m + k + w / 2, 8.05, "flat"));
    box(W, "beam", s0, s1, 8.08, 8.3, 0, 0.13); band(s0, s1, 8.45, 8.72, 4);
    for (let f = 1; f < 7; f++) {
      const last = f === 6; row(W, "brick", s0, s1, SILL[f], SILL[f + 1], c, 1.12, SILL[f] + (last ? 2.85 : 2.62), last ? "round" : "flat", 0, last ? "trim" : null); course(W, s0, s1, f);
      if (!last) band(s0, s1, SILL[f + 1] - 0.72, SILL[f + 1] - 0.24, 4);
    }
    parapet(W, "brick", s0, s1, 30.75, HIGH); box(W, "trim", s0, s1, 31.75, 31.9, 0, 0.1); shopfront(W, s0, s1, 4, 1); beam(W, s0, s1);
  };
  /* End bays: three windows between ribs, an arcade of six slim windows on the eighth floor, brackets under the coping. */
  const end = (s0, s1) => {
    const c = spread(s0, s1, 3), slim = spread(s0 + 0.25, s1 - 0.25, 6), w = (s1 - s0) / 3;
    for (let f = 0; f < 6; f++) {
      row(W, "brick", s0, s1, SILL[f], SILL[f + 1], c, 1.16, SILL[f] + (f ? 2.65 : 2.9), "flat"); if (f) course(W, s0, s1, f, "trim", 0.06);
      c.forEach((x) => box(W, f === 5 || f === 4 ? "granite" : "trim", x - 0.7, x + 0.7, SILL[f] + (f ? 2.68 : 2.93), SILL[f] + (f ? 2.9 : 3.15), 0, 0.06));
      c.forEach((x) => { if (f) box(W, "panel", x - 0.6, x + 0.6, SILL[f] - 0.68, SILL[f] - 0.24, 0, 0.05); });
    }
    for (let i = 1; i < 3; i++) box(W, "brick", s0 + i * w - 0.24, s0 + i * w + 0.24, SILL[0], SILL[6] - 0.17, 0, 0.13, "flrt");
    course(W, s0, s1, 6, "trim", 0.16); row(W, "brick", s0, s1, SILL[6], SILL[7], slim, 0.56, 30.3, "round");
    slim.concat(slim[5] + (slim[1] - slim[0])).forEach((x) => { const s = x - (slim[1] - slim[0]) / 2; shaft(W, "granite", s, 0.02, 0.1, SILL[6], 29.95, 6); });
    for (const s of spread(s0, s1, 8)) { box(W, "trim", s - 0.13, s + 0.13, 30.75, 31.3, 0, 0.16); box(W, "trim", s - 0.13, s + 0.13, 31.05, 31.3, 0.16, 0.3); }
    box(W, "trim", s0, s1, 31.3, 31.5, 0, 0.34); parapet(W, "brick", s0, s1, 30.75, HIGH); shopfront(W, s0, s1, 3, 1); beam(W, s0, s1);
  };
  /* The center: the stone arch over two floors, a three-arch loggia, four floors of three windows, and the stump of the tower. */
  const middle = (s0, s1) => {
    const m = (s0 + s1) / 2, c = [-1.68, 0, 1.68].map((k) => m + k), A = m - 3.62, B = m + 3.62, OUT = 0.95, R = 2.62, spring = 5.15;
    archWall(W, "stone", A, B, spring, 8.45, m, R, OUT, -0.5, "shop", 20);
    /* Deep molded rings inside the arch, stepping back. */
    [[R - 0.02, 2.3, 0.55], [2.32, 2.02, 0.15], [2.04, 1.78, -0.2]].forEach(([r1, r0, d], i) => { arcBand(W, i % 2 ? "stone" : "trim", m, spring, r0, r1, -0.5, d, 16); for (const s of [-1, 1]) { const a = m + s * r0, b = m + s * r1; box(W, i % 2 ? "stone" : "trim", Math.min(a, b), Math.max(a, b), 0, spring, -0.9, d, "flr"); } });
    arcBand(W, "trim", m, spring, R + 0.02, R + 0.22, OUT, OUT + 0.08, 20);
    for (const [a, b] of [[A, m - R], [m + R, B]]) {
      box(W, "stone", a, b, 4.55, spring, -0.5, OUT, "flr"); box(W, "trim", a - 0.11, b + 0.11, 4.3, 4.55, -0.43, OUT + 0.12); box(W, "panel", a, b, 3.75, 4.3, -0.4, OUT + 0.02, "flr");
      box(W, "stone", a, b, 0, 3.75, -0.5, 0.3, "flr"); box(W, "stone", a - 0.04, b + 0.04, 0, 0.75, 0.3, OUT + 0.04, "flrt");
      for (const k of [0.27, 0.73]) shaft(W, "granite", a + (b - a) * k, 0.62, 0.25, 0.75, 3.75, 10);
    }
    /* The end faces of the porch above the capitals, and its sloping stone roof. */
    for (const [s, f] of [[A, "l"], [B, "r"]]) box(W, "stone", s, s, spring, 8.45, 0, OUT, f);
    const p = W.at; box(W, "trim", A - 0.12, B + 0.12, 8.45, 8.65, -0.02, OUT + 0.16);
    quad("granite", p(A - 0.12, 8.65, OUT + 0.16), p(B + 0.12, 8.65, OUT + 0.16), p(B - 0.1, 9.3, 0.02), p(A + 0.1, 9.3, 0.02));
    quad("granite", p(A - 0.12, 8.65, 0.02), p(A - 0.12, 8.65, OUT + 0.16), p(A + 0.1, 9.3, 0.02), p(A + 0.1, 9.3, 0.02)); quad("granite", p(B + 0.12, 8.65, OUT + 0.16), p(B + 0.12, 8.65, 0.02), p(B - 0.1, 9.3, 0.02), p(B - 0.1, 9.3, 0.02));
    /* The recessed entrance: a carved stone band, a plain panel and wood doors with glass. */
    box(W, "panel", m - 1.8, m + 1.8, 4.55, spring + 0.1, -0.9, -0.38, "ft"); box(W, "trim", m - 1.8, m + 1.8, 2.95, 4.55, -0.9, -0.44, "fb");
    box(W, "beam", m - 1.8, m + 1.8, 0, 2.95, -1.2, -0.85, "f"); for (const k of [-0.62, 0.62]) { box(W, "door", m + k - 0.56, m + k + 0.56, 0.03, 2.6, -0.85, -0.76); box(W, "shop", m + k - 0.36, m + k + 0.36, 0.5, 2.35, -0.76, -0.7, "f"); }
    /* The loggia: three round arches on short granite columns. */
    box(W, "brick", s0, s1, 8.65, 9.55, -0.6, 0, "ft"); box(W, "trim", s0, s1, 9.45, 9.6, -0.6, 0.08, "ftb");
    c.forEach((x, i) => { archWall(W, "patch", x - 0.84 - (i ? 0 : m - 2.52 - s0), x + 0.84 + (i < 2 ? 0 : s1 - m - 2.52), 11.2, SILL[2], x, 0.62, 0, -0.6, "shop", 10); arcBand(W, "trim", x, 11.2, 0.64, 0.8, 0, 0.09, 10); quad("glass", p(x - 0.84, 9.55, -0.6), p(x + 0.84, 9.55, -0.6), p(x + 0.84, 11.2, -0.6), p(x - 0.84, 11.2, -0.6), [[i / 8, 0], [(i + 1) / 8, 0], [(i + 1) / 8, 0.95], [i / 8, 0.95]]); });
    for (const k of [-2.52, -0.84, 0.84, 2.52]) { shaft(W, "granite", m + k, -0.16, 0.17, 9.6, 10.9, 10); box(W, "trim", m + k - 0.23, m + k + 0.23, 10.9, 11.2, -0.42, 0.06); }
    for (const [a, b] of [[s0, m - 2.68], [m + 2.68, s1]]) box(W, "brick", a, b, 9.55, 11.2, -0.6, 0, "flr");
    box(W, "panel", s0 + 0.05, s1 - 0.05, 12.14, 12.52, 0, 0.07);
    for (let f = 2; f < 7; f++) {
      const last = f === 6; row(W, "brick", s0, s1, SILL[f], SILL[f + 1], c, 1.2, SILL[f] + (last ? 2.85 : 2.6), last ? "round" : "flat", 0, last ? "trim" : null); course(W, s0, s1, f, "trim", f === 6 ? 0.2 : 0.1);
      if (!last) band(s0, s1, SILL[f + 1] - 0.74, SILL[f + 1] - 0.24, 3);
    }
  };
  const inner = (i) => [at(PIERS[i] + PW / 2), at(PIERS[i + 1] - PW / 2)];
  end(...inner(0)); six(...inner(1)); four(...inner(2)); middle(...inner(3)); four(...inner(4)); six(...inner(5)); end(...inner(6));
  /* The brick piers between the bays, on stone feet, with carved blocks; the two outer piers of the center rise as square turrets. */
  PIERS.forEach((v, i) => {
    const s = at(v), a = Math.max(0, s - PW / 2), b = Math.min(2 * HV, s + PW / 2), tall = i === 2 || i === 5, top = i === 3 || i === 4 ? CENTER : HIGH;
    box(W, "stone", a, b, 0, 4.85, -0.6, 0.24, "flr"); box(W, "trim", a, b, 0, 0.55, 0.24, 0.32, "flrt"); box(W, "trim", a, b, 4.85, SILL[0], -0.3, 0.32, "flrtb");
    box(W, "brick", a, b, SILL[0], top, -0.4, 0.2, "flr"); for (const y of [8.5, 20.0]) box(W, "panel", a + 0.06, b - 0.06, y, y + 0.95, 0.2, 0.27);
    quad("brick", W.at(b, ROOF - 0.1, -0.4), W.at(a, ROOF - 0.1, -0.4), W.at(a, top, -0.4), W.at(b, top, -0.4), span("brick", a, b, 0, top - ROOF));
    if (!tall) box(W, "cope", a - 0.02, b + 0.02, top, top + 0.17, -0.48, 0.3);
    else {
      box(W, "trim", s - 0.72, s + 0.72, 31.0, 31.3, -0.9, 0.42); box(W, "brick", s - 0.62, s + 0.62, 31.3, 33.8, -0.9, 0.32, "flr"); quad("brick", W.at(s + 0.62, ROOF, -0.9), W.at(s - 0.62, ROOF, -0.9), W.at(s - 0.62, 33.8, -0.9), W.at(s + 0.62, 33.8, -0.9), span("brick", 0, 1.24, 0, 2.6));
      box(W, "beam", s - 0.24, s + 0.24, 31.65, 32.95, 0.32, 0.37); arcBand(W, "trim", s, 32.95, 0.24, 0.38, 0.32, 0.42, 6); for (const q of [-0.31, 0.31]) box(W, "trim", s + q - 0.07, s + q + 0.07, 31.65, 32.95, 0.32, 0.42);
      box(W, "cope", s - 0.7, s + 0.7, 33.8, 34.0, -0.98, 0.42);
    }
  });

  /* ---------- the Plymouth Ct front (east) ---------- */
  /* s runs north from the south end. Four groups of three windows on each side of the stair. */
  const E = frame(HU, HV, 0, -1), es = (v) => HV - v, GROUPS = [[31.45, 23.2], [23.2, 16.4], [16.4, 9.6], [9.6, 2.35], [-3.35, -10.9], [-10.9, -17.7], [-17.7, -24.5], [-24.5, -31.45]];
  const rise = (s0, s1, c, w, stair) => {
    for (let f = 0; f < 7; f++) {
      const top = SILL[f] + (stair ? 2.95 : f ? f === 6 ? 2.55 : 2.6 : 2.85), kind = f === 0 || stair && f === 6 ? "flat" : f === 6 ? "round" : "seg", d = f === 6 && !stair ? -0.1 : 0;
      row(E, "rear", s0, s1, SILL[f], SILL[f + 1], c, w, stair && f === 6 ? 30.2 : top, kind, d, f && f < 6 ? "rear" : null);
      if (stair) for (const k of [-0.5, 0.5]) box(E, "sash", c[0] + k * 1.05 - 0.09, c[0] + k * 1.05 + 0.09, SILL[f], top - (f === 6 ? 0.4 : 0.05), -0.3, -0.12, "flr");
      box(E, "pale", s0, s1, SILL[f] - 0.17, SILL[f] + 0.02, -0.32, 0.09, "ftb");
    }
    box(E, "pale", s0, s1, SILL[0] + 2.97, SILL[0] + 3.2, 0, 0.05); if (!stair) c.forEach((x) => box(E, "dark", x - 0.68, x + 0.68, SILL[1] - 0.6, SILL[1] - 0.22, 0, 0.05));
  };
  for (const [v0, v1] of GROUPS) {
    const s0 = es(v0), s1 = es(v1), c = spread(s0 + 0.15, s1 - 0.15, 3), pitch = c[1] - c[0]; rise(s0, s1, c, 1.16, false);
    /* The eighth floor's flat pilasters and the corbel table under the eave. */
    for (const x of [...c, c[2] + pitch]) box(E, "rear", Math.max(s0, x - pitch / 2 - 0.22), Math.min(s1, x - pitch / 2 + 0.22), SILL[6] + 0.02, SILL[7], -0.1, 0.05, "flr");
    const n = Math.round((s1 - s0) / 0.46); for (let i = 0; i < n; i++) { const x = s0 + (i + 0.5) * (s1 - s0) / n; box(E, "rear", x - 0.12, x + 0.12, 30.75, 31.2, -0.02, 0.14, "flrb"); }
    box(E, "rear", s0, s1, 31.2, 31.4, 0, 0.18, "fb");
    /* The first floor: brick infill behind an iron beam, with a door, a window and a louver. */
    box(E, "rear", s0, s1, 0, 4.5, -0.4, -0.28, "f"); box(E, "beam", s0, s1, 4.5, 4.8, -0.4, 0.06, "ftb"); box(E, "rear", s0, s1, 4.8, SILL[0], -0.3, 0, "f");
    const flip = hash(v0) > 0.5, q = (k) => flip ? s1 - k * (s1 - s0) : s0 + k * (s1 - s0);
    box(E, "iron", q(0.24) - 0.5, q(0.24) + 0.5, 0.04, 2.3, -0.28, -0.2); box(E, "pale", q(0.6) - 0.8, q(0.6) + 0.8, 1.35, 1.5, -0.28, -0.14); quad("shop", E.at(q(0.6) - 0.65, 1.5, -0.22), E.at(q(0.6) + 0.65, 1.5, -0.22), E.at(q(0.6) + 0.65, 3.3, -0.22), E.at(q(0.6) - 0.65, 3.3, -0.22));
    for (const k of [-0.65, 0, 0.65]) box(E, "sash", q(0.6) + k - 0.05, q(0.6) + k + 0.05, 1.5, 3.35, -0.28, -0.16, "flr"); box(E, "metal", q(0.24) - 0.45, q(0.24) + 0.45, 3.0, 3.8, -0.28, -0.18);
  }
  /* The stair: broad arched triple windows in the middle, over a double door. */
  { const s0 = es(2.35), s1 = es(-3.35), m = (s0 + s1) / 2; rise(s0, s1, [m], 3.15, true);
    box(E, "rear", s0, m - 1.5, 0, SILL[0], -0.6, 0, "fr"); box(E, "rear", m + 1.5, s1, 0, SILL[0], -0.6, 0, "fl"); box(E, "beam", m - 1.5, m + 1.5, 3.4, 3.75, -0.6, 0.06, "ftb"); box(E, "rear", m - 1.5, m + 1.5, 3.75, SILL[0], -0.6, 0, "f");
    quad("shop", E.at(m - 1.5, 0, -0.6), E.at(m + 1.5, 0, -0.6), E.at(m + 1.5, 3.4, -0.6), E.at(m - 1.5, 3.4, -0.6)); for (const k of [-0.72, 0.72]) box(E, "door", m + k - 0.66, m + k + 0.66, 0.03, 2.5, -0.6, -0.5); }
  parapet(E, "rear", 0, 2 * HV, 30.75, 31.75);
  /* First-floor piers banded in pale stone, and the pier tops above the eave that show in the aerial. */
  for (const v of [31.0, 23.2, 16.4, 9.6, 2.35, -3.35, -10.9, -17.7, -24.5, -31.0]) {
    const s = es(v), a = Math.max(0, s - 0.45), b = Math.min(2 * HV, s + 0.45); box(E, "rear", a, b, 0, 4.85, -0.4, 0.1, "flr");
    for (const y of [0.05, 1.15, 2.25, 3.35]) box(E, "pale", a - 0.02, b + 0.02, y, y + 0.42, -0.2, 0.15); box(E, "pale", a - 0.02, b + 0.02, 4.4, 4.87, -0.2, 0.18);
    if ([23.2, 9.6, -10.9, -24.5].includes(v)) { box(E, "rear", s - 0.55, s + 0.55, 31.1, 32.3, -0.85, 0.12, "flr"); quad("rear", E.at(s + 0.55, ROOF, -0.85), E.at(s - 0.55, ROOF, -0.85), E.at(s - 0.55, 32.3, -0.85), E.at(s + 0.55, 32.3, -0.85)); box(E, "pale", s - 0.62, s + 0.62, 32.3, 32.45, -0.92, 0.2); }
  }

  /* ---------- fire escapes ---------- */
  /* One landing with its railing: from s0 to s1, floor y, standing 1.05 m out from the wall. */
  const landing = (F, s0, s1, y) => {
    box(F, "iron", s0, s1, y - 0.06, y, 0.12, 1.15); for (const h of [0.5, 1.0]) { box(F, "iron", s0, s1, y + h - 0.025, y + h + 0.025, 1.1, 1.15); for (const s of [s0, s1]) box(F, "iron", s - 0.025, s + 0.025, y + h - 0.025, y + h + 0.025, 0.1, 1.15, "lrtb"); }
    const n = Math.max(1, Math.round((s1 - s0) / 1.1)); for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * i / n; box(F, "iron", s - 0.025, s + 0.025, y, y + 1.0, 1.09, 1.16, "flr"); }
    for (const s of [s0 + 0.15, s1 - 0.15]) bar(F, "iron", [s, y - 0.9, 0.12], [s + 0.001, y - 0.06, 0.95], 0.05);
  };
  /* A flight of iron steps from one point up to another, with a handrail on its open side. */
  const flight = (F, sa, ya, sb, yb, d = 0.72) => {
    for (const q of [d - 0.32, d + 0.32]) bar(F, "iron", [sa, ya, q], [sb, yb, q], 0.09); bar(F, "iron", [sa, ya + 0.9, d + 0.32], [sb, yb + 0.9, d + 0.32], 0.05);
    const n = 9; for (let i = 1; i < n; i++) { const s = sa + (sb - sa) * i / n, y = ya + (yb - ya) * i / n; box(F, "iron", s - 0.12, s + 0.12, y - 0.02, y + 0.02, d - 0.3, d + 0.3, "ftb"); }
  };
  /* Dearborn, north: a landing on each floor and parallel flights. Dearborn, south: two landings only. */
  for (let f = 0; f < 7; f++) { landing(W, at(-22.7), at(-16.4), SILL[f] + 0.1); if (f < 6) flight(W, at(-21.6), SILL[f] + 0.1, at(-17.5), SILL[f + 1] + 0.1); }
  for (const f of [0, 1]) landing(W, at(24.4), at(30.2), SILL[f] + 0.1); flight(W, at(25.4), SILL[0] + 0.1, at(29.2), SILL[1] + 0.1);
  /* Plymouth Ct: two straight runs that climb outward from the stair, floor by floor, and a shorter one by the north end. */
  const run = (v0, dir, first, last) => { for (let f = first; f <= last; f++) { const v = v0 + dir * (f - first) * 4.3, s = es(v); landing(E, s - 0.65, s + 0.65, SILL[f] + 0.1); if (f < last) flight(E, es(v + dir * 0.6), SILL[f] + 0.1, es(v + dir * 3.7), SILL[f + 1] + 0.1); } };
  run(6.4, 1, 1, 6); run(-6.6, -1, 1, 6); run(-21.0, -1, 1, 2);
  landing(E, es(6.0), es(2.9), SILL[0] + 0.1); landing(E, es(-4.0), es(-8.6), SILL[0] + 0.1); landing(E, es(-16.6), es(-22.4), SILL[0] + 0.1);
  flight(E, es(3.6), SILL[0] + 0.1, es(5.9), SILL[1] + 0.1); flight(E, es(-4.4), SILL[0] + 0.1, es(-6.1), SILL[1] + 0.1); flight(E, es(-17.4), SILL[0] + 0.1, es(-20.4), SILL[1] + 0.1);

  /* ---------- side walls and roof ---------- */
  const N = frame(HU, -HV, -1, 0), So = frame(-HU, HV, 1, 0), P = frame(0, 0, 1, 0);
  /* A block on the plan: u east, v south. Faces: f south, k north, l west, r east, t top. */
  const block = (m, u0, u1, v0, v1, y0, y1, faces = "fklrt") => {
    box(P, m, u0, u1, y0, y1, v0, v1, faces.replace("k", "")); if (faces.includes("k")) quad(m, P.at(u1, y0, v0), P.at(u0, y0, v0), P.at(u0, y1, v0), P.at(u1, y1, v0), span(m, u0, u1, y0, y1));
  };
  /* Each side wall stands 4 cm proud of the front walls' ends, so they never share a plane. */
  for (const G of [N, So]) box(G, "tan", 0.02, 2 * HU - 0.02, 0, 31.3, 0, 0.04, "flrt");
  for (const v of [-HV, HV - 0.35]) block("cope", -HU + 0.45, HU - 0.45, v, v + 0.35, ROOF - 0.1, 31.5);
  /* The main roof: white membrane, falling a little to the east. */
  { const a = ROOF + 0.05, b = ROOF - 0.2, u = HU - 0.38, v = HV - 0.3; quad("roof", [-u, a, v], [u, b, v], [u, b, -v], [-u, a, -v]); }
  /* The stump of the entrance tower, its wall to the street, and the low walls that ran back from it. */
  { const [a, b] = inner(3); box(W, "brick", a, b, SILL[7], CENTER, -0.4, 0, "f"); box(W, "trim", a, b, 31.75, 31.9, 0, 0.1); box(W, "cope", a, b, CENTER, CENTER + 0.17, -0.48, 0.2);
    block("brick", -HU + 0.4, -4.6, PIERS[3] - 0.45, PIERS[4] + 0.45, ROOF - 0.1, 34.45, "fklr"); block("roof", -HU + 0.42, -4.62, PIERS[3] - 0.43, PIERS[4] + 0.43, 34.2, 34.5, "t"); for (const v of [PIERS[3] - 0.5, PIERS[4] + 0.2]) block("cope", -HU + 0.5, -4.55, v, v + 0.3, 34.4, 34.75); block("cope", -4.85, -4.5, PIERS[3] - 0.2, PIERS[4] + 0.2, 34.4, 34.74);
    block("brick", -4.5, HU - 0.42, -4.35, -4.0, ROOF - 0.3, 32.2); block("cope", -4.5, HU - 0.44, -4.42, -3.93, 32.2, 32.34); block("brick", -4.5, 3.9, 2.75, 3.05, ROOF - 0.3, 31.95); }
  /* The elevator house, the stair house with its wood porch, and the big chimney. */
  block("tan", -0.3, 3.4, -2.5, 1.3, ROOF - 0.3, 34.7, "fklr"); block("roof", -0.4, 3.5, -2.6, 1.4, 34.7, 34.88); block("wood", -1.3, -0.35, -1.0, 0.9, ROOF - 0.2, 33.3);
  block("rear", 8.1, HU - 0.42, 2.5, 6.0, ROOF - 0.3, 34.5, "fklr"); block("roof", 8.0, HU - 0.36, 2.4, 6.1, 34.5, 34.68); block("wood", 6.8, 8.05, 3.3, 6.2, ROOF - 0.2, 32.1); block("wood", 4.9, 6.75, 4.2, 5.2, ROOF - 0.2, 31.5);
  block("brick", 7.9, HU - 0.42, -7.6, -4.4, ROOF - 0.3, 32.2, "klrf"); block("pale", 7.8, HU - 0.38, -7.7, -4.38, 32.2, 32.36); block("iron", 8.8, 10.0, -6.7, -5.4, 32.3, 32.5);
  /* The tan brick penthouse over the south end, flush with the street, with three small windows and a sloped hatch. */
  const PX = [-HU + 0.02, -1.0, 15.6, HV - 0.02];
  { const [u0, u1, v0, v1] = PX; block("tan", u0 + 0.4, u1, v0, v1, ROOF - 0.3, 34.55, "fkr"); const G = frame(u0 - 0.02, v0, 0, 1), l = v1 - v0; box(G, "tan", 0, l, 31.9, 34.55, -0.42, -0.42, "f");
    for (const v of [18.7, 22.3, 25.8]) { const s = v - v0; box(G, "trim", s - 0.55, s + 0.55, 32.5, 32.62, -0.42, -0.32); quad("glass", G.at(s - 0.45, 32.62, -0.36), G.at(s + 0.45, 32.62, -0.36), G.at(s + 0.45, 34.0, -0.36), G.at(s - 0.45, 34.0, -0.36), [[0, 0], [0.125, 0], [0.125, 1], [0, 1]]); }
    block("roof", u0 + 0.45, u1 - 0.05, v0 + 0.05, v1 - 0.05, 34.3, 34.6, "t");
    for (const v of [v0 - 0.06, v1 - 0.3]) block("cope", u0 + 0.35, u1 + 0.06, v, v + 0.36, 34.55, 34.78); block("cope", u0 + 0.34, u0 + 0.7, v0 + 0.3, v1 - 0.3, 34.55, 34.77); block("cope", u1 - 0.3, u1 + 0.06, v0 + 0.3, v1 - 0.3, 34.55, 34.77);
    block("metal", -5.4, -3.6, 21.0, 24.6, 34.5, 35.2); block("iron", -4.9, -3.95, 22.0, 24.2, 35.15, 35.32); shaft(P, "metal", -4.6, 18.9, 0.35, 34.5, 35.5, 8, 0.35, true); block("metal", -4.6, -4.1, 16.4, 16.9, 34.5, 35.2); }
  /* Condensers between the center walls, twin vents, and pipes, placed from the 2025 aerial. */
  for (const [u, v] of [[9.9, -1.4], [9.9, -0.2], [9.6, -2.9], [8.5, -1.7], [8.5, -0.6], [7.6, -2.0], [7.3, -0.8], [6.2, -1.2]]) { block("metal", u - 0.42, u + 0.42, v - 0.42, v + 0.42, ROOF - 0.2, 32.05); shaft(P, "iron", u, v, 0.32, 32.0, 32.12, 8, 0.32, true); }
  for (const [u, v] of [[5.3, -18], [3.6, -18], [-3.2, -18], [-5.0, -18], [7.1, 22.4], [6.1, 22.4], [-0.2, 20.8], [-0.2, 21.8]]) { block("metal", u - 0.45, u + 0.45, v - 0.45, v + 0.45, ROOF - 0.2, 31.75); block("iron", u - 0.27, u + 0.27, v - 0.27, v + 0.27, 31.7, 31.84); }
  for (const [u, v, r, h] of [[2.1, -15.9, 0.42, 1.5], [-3.2, -20.1, 0.42, 1.4], [-2.4, -11.1, 0.42, 1.4], [-1.2, 5.8, 0.45, 1.5], [6.0, -26.5, 0.3, 0.9], [-1.5, -29.8, 0.35, 0.6], [9.0, 13.6, 0.3, 0.9], [6.2, 17.0, 0.35, 1.0], [3.4, 17.0, 0.35, 1.0]]) { shaft(P, "metal", u, v, r * 0.6, ROOF - 0.2, ROOF + h * 0.7, 8); shaft(P, "metal", u, v, r, ROOF + h * 0.7, ROOF + h, 8, r * 0.55, true); }
  for (let i = 0; i < 26; i++) { const u = -8.5 + hash(i + 40) * 14.5, v = i < 15 ? -30 + hash(i + 80) * 25 : 5.5 + hash(i + 80) * 9; shaft(P, "iron", u, v, 0.09, ROOF - 0.2, ROOF + 0.55, 6, 0.09, true); }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Donohue Building, 701-721 S Dearborn St";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = DONOHUE_BUILDING_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k + MID[0], 0, (origin[1] - C[1]) * M_LAT + MID[1]);
  return g;
}
