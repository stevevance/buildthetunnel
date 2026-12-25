/*
 * East-West University Student Life Center, 825 S Wabash Ave (contractor's address: 829), between 8th St and 9th St in the South
 * Loop, Chicago. Holabird & Root, 2012-13. Seventeen stories: a six-story base with the library, gym, auditorium and food court,
 * ten floors of student housing (7 to 16), and a multipurpose room with a terrace on the 17th. One building, not two.
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 181842577. It does NOT replace way 150184526, the Loftrium next door, which has its own model.
 *
 * Where the numbers come from (full list in east-west-student-life-center.md):
 *   - OpenStreetMap: the outline, 53.6 x 24 m, and the notch at the north-east corner.
 *   - The State's 2022 LiDAR (+-0.3 m): roof 64.4 m, its parapet 65.2, the lower east roof 59.8, the planted roof 32.2, and the edges
 *     of each part. 64.4 m fits 17 floors.
 *   - Cook County's 2017-2025 orthophotos (+-0.4 m): steps of the north wall, skylight, roof boxes, terrace planter, south-east notch.
 *   - Scaled from an openly licensed 2015 photo, by solving its camera (+-0.4 m): every window of the Wabash front, the glass bay, its
 *     floor lines and mullions, and the look of the north wall.
 *   - Assumed: the east (alley) wall's windows and doors, the north wall's exact windows, ground-floor doors, recess depths, small vents. The
 *     south wall is plain because the aerials show no windows on it.
 *
 * 10,716 triangles, 24 materials.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level.
 * It needs a DOM with <canvas>: the textures are painted in code. No signs or banners.
 */
export const EAST_WEST_STUDENT_LIFE_CENTER_CENTRE = [-87.625424, 41.871104];
export const EAST_WEST_STUDENT_LIFE_CENTER_BBOX = [-87.625753, 41.870989, -87.625086, 41.871218];   // west, south, east, north; with the glass bay

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.871104 * Math.PI / 180);
const TURN = 0.0286;                     // the block's turn here, radians; the same as the Loftrium's
const NW = [-26.41, -11.36];             // the outline's north-west corner, metres from the center

/* OpenStreetMap way 181842577, metres from the center. */
const OSM_RING = [[-25.59, 12.65], [-25.89, 3.84], [-26.41, -11.36], [19.56, -12.4], [23.02, -12.47], [23.16, -7.35], [27.19, -7.26], [27.66, 4.15], [27.95, 11.11], [-25.59, 12.65]];

/*
 * The plan, as [u east from the Wabash line, v south from the party wall]. The front wall is at u = 0.3.
 * LOW is the base's roof, TOP the 17th floor, EAST the lower wing behind it.
 */
const N0 = 0.1, FRONT = 0.3, BACK = 53.6, SOUTH = 24, BAY = -0.85, BAY_N = 3.9, BAY_S = 8.1, SET = 0.8, UP = 2.35;
const LOW = [[SET, N0], [49.5, N0], [49.5, 5.5], [BACK, 5.5], [BACK, SOUTH], [SET, SOUTH]];
const TOP = [[UP, BAY_N], [9.9, BAY_N], [9.9, 10.6], [13.4, 10.6], [13.4, 9.0], [23.6, 9.0], [23.6, 10.1], [33.6, 10.1], [33.6, 11.2], [44.2, 11.2], [44.2, SOUTH], [UP, SOUTH]];
const EAST = [[44.2, 12.3], [BACK, 12.3], [BACK, 21], [50.5, 21], [50.5, SOUTH], [44.2, SOUTH]];
/* Heights */
const ROOF = 64.4, CROWN = 65.2, DECK = 59.9, RAIL = 61.0, FRONT_TOP = 60.6, GARDEN = 32.2, CURB = 32.95, SOFFIT = 16.2, GROUND_TOP = 5.5;
const FLOOR7 = 31.66, PITCH = 2.76;      // housing floors: floor f starts at FLOOR7 + (f - 7) * PITCH

const place = (u, v) => { const c = Math.cos(TURN), s = Math.sin(TURN); return [NW[0] + u * c + v * s, NW[1] - u * s + v * c]; };

/*
 * The Wabash front's windows, read off the flattened 2015 photo: [v from, v to, y from, y to].
 * On the housing floors two layouts alternate, even floors and odd floors.
 */
const EVEN = [[10.5, 11.25], [12.95, 13.75], [14.65, 15.45], [16.4, 17.2], [18.95, 19.75], [21.5, 23.2]];
const ODD = [[11.95, 12.75], [13.7, 14.5], [15.4, 16.2], [18.0, 18.8], [20.6, 21.4], [22.4, 23.2]];
const SLOTS = [
  /* floor 2: two of these are wide */
  ...[[2.8, 3.5], [4.35, 5.1], [6.0, 6.7], [10.35, 11.15], [12.1, 14.6], [15.5, 17.2], [19.05, 19.8], [22.5, 23.35]].map(([a, b]) => [a, b, 6.85, 11.05]),
  /* floor 3; two windows run down through floor 2 */
  ...[[3.4, 4.15], [5.1, 5.8], [6.7, 7.5], [10.2, 11.0], [11.9, 12.7], [15.4, 16.2], [18.0, 18.8]].map(([a, b]) => [a, b, 12.4, 15.1]),
  [8.55, 9.35, 6.85, 15.1], [20.8, 21.6, 6.85, 15.1],
  /* floor 4 */
  ...[[11.9, 12.7], [13.6, 14.4], [15.35, 16.2], [17.9, 18.7], [20.5, 21.3], [22.25, 23.05]].map(([a, b]) => [a, b, 16.6, 20.2]),
  /* floors 5 and 6, the gym: two windows run through both */
  ...[[14.4, 15.2], [16.1, 16.9], [18.7, 19.5], [20.4, 21.2]].flatMap(([a, b]) => [[a, b, 21.6, 25.5], [a, b, 26.7, 30.8]]),
  [10.2, 10.95, 26.7, 30.8], [12.7, 13.5, 21.6, 30.8], [22.2, 23.0, 21.6, 30.8],
  /* floors 7 to 16 */
  ...Array.from({ length: 10 }, (_, i) => (i % 2 ? EVEN : ODD).map(([a, b]) => [a, b, FLOOR7 + i * PITCH + 0.2, FLOOR7 + i * PITCH + 2.6])).flat(),
];

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function eastWestStudentLifeCenterBuildingFootprints(origin = EAST_WEST_STUDENT_LIFE_CENTER_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = EAST_WEST_STUDENT_LIFE_CENTER_CENTRE;
  return [OSM_RING.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildEastWestStudentLifeCenter({ THREE, origin = EAST_WEST_STUDENT_LIFE_CENTER_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A texture that covers w x h metres, painted by paint(context, width, height). */
  const tile = (px, py, w, h, paint) => {
    const c = document.createElement("canvas"); c.width = px; c.height = py; paint(c.getContext("2d"), px, py);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const flat = (color, roughness = 0.8, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const tex = (map, roughness = 0.8) => new THREE.MeshStandardMaterial({ map, roughness, metalness: 0 });

  /*
   * Metal panels: upright strips of slightly different grays, new ones in each band between two seams. bands lists the seams' heights
   * from the bottom; tone(y) gives a band's base gray.
   */
  const panels = (w, h, bands, tone, seed, spread) => (g, px, py) => {
    const X = px / w, Y = py / h;
    for (let b = 0; b + 1 < bands.length; b++) {
      const top = py - bands[b + 1] * Y, tall = (bands[b + 1] - bands[b]) * Y;
      for (let x = 0, i = 0; x < w; i++) {
        const wide = 0.45 + 0.9 * hash(seed + b * 41 + i * 7), shade = Math.round(tone(bands[b]) + spread * (hash(seed + b * 13 + i * 29) - 0.5));
        g.fillStyle = "rgb(" + shade + "," + shade + "," + (shade + 2) + ")"; g.fillRect(x * X, top, wide * X + 1, tall + 1); x += wide;
      }
      g.fillStyle = "rgba(60,62,66,0.55)"; g.fillRect(0, top, px, Math.max(1, 0.06 * Y));
    }
  };
  const seams = [0, GROUND_TOP, 12.25, SOFFIT, 21.3, 26.45, ...Array.from({ length: 10 }, (_, i) => FLOOR7 + i * PITCH), 59.3, 61];
  const frontMap = tile(512, 1024, 24, 61, panels(24, 61, seams, (y) => (y < 12 ? 174 : 212), 3, 26));
  const sideMap = tile(512, 1024, 24, 66, panels(24, 66, [...seams.slice(0, -1), 62.5, 66], () => 186, 90, 16));
  /* The south wall: gray, with faint upright streaks and floor seams. */
  const southMap = tile(1024, 1024, 54, 66, (g, w, h) => {
    g.fillStyle = "#a3a4a5"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { g.globalAlpha = 0.05 + 0.08 * hash(i); g.fillStyle = hash(i + 50) > 0.5 ? "#c4c4c4" : "#7f8184"; g.fillRect(hash(i + 7) * w, 0, 4 + 22 * hash(i + 20), h); }
    g.globalAlpha = 0.4; g.fillStyle = "#6f7275"; for (const y of seams.slice(1, -1)) g.fillRect(0, h - y / 66 * h, w, 1.5);
    for (let x = 1; x < 9; x++) g.fillRect(x * 6 / 54 * w, 0, 1.2, h); g.globalAlpha = 1;
  });
  /* White roof membrane with sheet seams and a little dirt. */
  const roofMap = tile(512, 512, 12, 12, (g, w, h) => {
    g.fillStyle = "#dcdbd7"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) { const x = hash(i) * w, y = hash(i + 60) * h, r = 20 + 60 * hash(i + 9), f = g.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, "rgba(150,143,130,0.16)"); f.addColorStop(1, "rgba(150,143,130,0)"); g.fillStyle = f; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    g.fillStyle = "rgba(120,120,118,0.4)"; for (let i = 0; i < 4; i++) g.fillRect(0, i * h / 4, w, 1.5);
  });
  /* Sedum: small patches of several greens. */
  const greenMap = tile(512, 512, 9, 9, (g, w, h) => {
    g.fillStyle = "#5c6d38"; g.fillRect(0, 0, w, h); const tones = ["#6f8240", "#4a5a2f", "#7d8a4a", "#566a35", "#83794a", "#3f4f2b"];
    for (let i = 0; i < 1500; i++) { g.globalAlpha = 0.45; g.fillStyle = tones[Math.floor(hash(i) * 6)]; g.beginPath(); g.ellipse(hash(i + 0.3) * w, hash(i + 0.7) * h, 3 + 9 * hash(i + 11), 2 + 6 * hash(i + 17), hash(i) * 3, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  });
  /* Curtain wall glass: a soft sky reflection, a little different from pane to pane. */
  const glassMap = (base, light, seed) => tile(256, 256, 4.32, 5.48, (g, w, h) => {
    const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, light); f.addColorStop(1, base); g.fillStyle = f; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) { g.globalAlpha = 0.1; g.fillStyle = hash(seed + i) > 0.5 ? "#ffffff" : "#5d7488"; g.fillRect((i % 4) * w / 4, i < 4 ? 0 : h / 2, w / 4, h / 2); }
    g.globalAlpha = 1;
  });

  const M = {
    front: tex(frontMap, 0.7), side: tex(sideMap, 0.75), south: tex(southMap, 0.85), roof: tex(roofMap, 0.95), green: tex(greenMap, 1),
    glassLight: tex(glassMap("#bccbd7", "#d6e0e7", 1), 0.5), glassGray: tex(glassMap("#9ca9b8", "#b9c2cd", 5), 0.5), glassDark: flat("#3b4552", 0.5), pane: flat("#5b6470", 0.5),
    blue: flat("#bccdd9", 0.6), lobby: flat("#2f3436", 0.55), white: flat("#dfe1e2", 0.7), mullion: flat("#6b7580", 0.6), reveal: flat("#83858a", 0.8), soffit: flat("#8c8a88", 0.85),
    curb: flat("#c6c9cb", 0.8), frame: flat("#aab4b8", 0.6), sky: flat("#51687a", 0.5), louver: flat("#4a5563", 0.7), deck: flat("#b3b0a9", 0.95), door: flat("#1d2022", 0.6), display: flat("#c4c0b6", 0.7), vent: flat("#9ea3a6", 0.7), drain: flat("#55585a", 0.9),
  };

  /* ---------- geometry, merged into one mesh per material ---------- */
  const bin = new Map();
  /* A flat four-sided face from (u, y, v) corners, turned to face the way out points. uv is in metres. */
  const quad = (mat, p, out, uv) => {
    if (!bin.has(mat)) bin.set(mat, { pos: [], nor: [], uv: [] });
    const b = bin.get(mat), a = p.map(([u, y, v]) => { const [x, z] = place(u, v); return [x, y, z]; });
    const e = [0, 1, 2].map((i) => a[1][i] - a[0][i]), f = [0, 1, 2].map((i) => a[2][i] - a[0][i]);
    let n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const len = Math.hypot(...n) || 1; n = n.map((k) => k / len);
    const flip = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0; if (flip) n = n.map((k) => -k);
    for (const i of p.length === 3 ? (flip ? [0, 2, 1] : [0, 1, 2]) : (flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3])) { b.pos.push(...a[i]); b.nor.push(...n); b.uv.push(...uv[i]); }
  };
  /*
   * A wall: from [u, v] point a to point b, facing out. s runs along it from a; off moves away from it.
   * rect draws a flat piece, bar a box standing on it.
   */
  const wall = (a, b, out) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n3 = [out[0], 0, out[1]];
    const at = (s, y, off) => [a[0] + d[0] * s + out[0] * off, y, a[1] + d[1] * s + out[1] * off], along = Math.abs(d[0]) > 0.5 ? 0 : 1;
    const U = (s) => a[along] + d[along] * s;
    const rect = (mat, s0, s1, y0, y1, off = 0) => { if (s1 - s0 > 1e-3 && y1 - y0 > 1e-3) quad(mat, [at(s0, y0, off), at(s1, y0, off), at(s1, y1, off), at(s0, y1, off)], n3, [[U(s0), y0], [U(s1), y0], [U(s1), y1], [U(s0), y1]]); };
    const bar = (mat, s0, s1, y0, y1, o0, o1) => {
      rect(mat, s0, s1, y0, y1, o1); const z = [[0, 0], [0.1, 0], [0.1, 0.1], [0, 0.1]], dd = [d[0], 0, d[1]], back = dd.map((k) => -k);
      quad(mat, [at(s0, y0, o0), at(s0, y0, o1), at(s0, y1, o1), at(s0, y1, o0)], back, z); quad(mat, [at(s1, y0, o0), at(s1, y0, o1), at(s1, y1, o1), at(s1, y1, o0)], dd, z);
      quad(mat, [at(s0, y1, o0), at(s1, y1, o0), at(s1, y1, o1), at(s0, y1, o1)], [0, 1, 0], z); quad(mat, [at(s0, y0, o0), at(s1, y0, o0), at(s1, y0, o1), at(s0, y0, o1)], [0, -1, 0], z);
    };
    return { L, at, rect, bar, d };
  };
  const level = (mat, u0, u1, v0, v1, y, up = 1) => quad(mat, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]], [0, up, 0], [[u0, v0], [u1, v0], [u1, v1], [u0, v1]]);
  const block = (mat, u0, u1, v0, v1, y0, y1, lid = mat) => {
    wall([u0, v0], [u0, v1], [-1, 0]).rect(mat, 0, v1 - v0, y0, y1); wall([u1, v0], [u1, v1], [1, 0]).rect(mat, 0, v1 - v0, y0, y1);
    wall([u0, v0], [u1, v0], [0, -1]).rect(mat, 0, u1 - u0, y0, y1); wall([u0, v1], [u1, v1], [0, 1]).rect(mat, 0, u1 - u0, y0, y1); level(lid, u0, u1, v0, v1, y1);
  };
  /* A flat roof over a square-cornered plan, cut into rectangles between the corners' u values. */
  const cap = (mat, ring, y) => {
    const us = [...new Set(ring.map((p) => p[0]))].sort((a, b) => a - b);
    for (let i = 0; i + 1 < us.length; i++) {
      const mid = (us[i] + us[i + 1]) / 2, hits = [];
      ring.forEach((p, k) => { const q = ring[(k + 1) % ring.length]; if ((p[0] - mid) * (q[0] - mid) < 0) hits.push(p[1]); });
      hits.sort((a, b) => a - b); for (let k = 0; k + 1 < hits.length; k += 2) level(mat, us[i], us[i + 1], hits[k], hits[k + 1], y);
    }
  };
  /* A square-cornered plan (clockwise from above, u right, v down) pulled in by t. */
  const inset = (ring, t) => ring.map((p, i) => {
    const a = ring[(i + ring.length - 1) % ring.length], b = ring[(i + 1) % ring.length], n = (q, r) => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [-(r[1] - q[1]) / l, (r[0] - q[0]) / l]; };
    const n1 = n(a, p), n2 = n(p, b); return [p[0] + t * (n1[0] + n2[0]), p[1] + t * (n1[1] + n2[1])];
  });
  /* A parapet's top and inner faces round a plan; skip lists edges with none. */
  const parapet = (mat, ring, y0, y1, t, skip = []) => {
    const inn = inset(ring, t);
    ring.forEach((p, i) => {
      if (skip.includes(i)) return; const j = (i + 1) % ring.length, q = ring[j], c = inn[i], e = inn[j], l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l];
      quad(mat, [[p[0], y1, p[1]], [q[0], y1, q[1]], [e[0], y1, e[1]], [c[0], y1, c[1]]], [0, 1, 0], [[p[0], p[1]], [q[0], q[1]], [e[0], e[1]], [c[0], c[1]]]);
      quad(mat, [[c[0], y0, c[1]], [e[0], y0, e[1]], [e[0], y1, e[1]], [c[0], y1, c[1]]], [n[0], 0, n[1]], [[0, y0], [l, y0], [l, y1], [0, y1]]);
    });
  };

  /* ---------- the Wabash front: metal panels cut by tall slots, each set in 0.28 m ---------- */
  const front = wall([FRONT, 0], [FRONT, SOUTH], [-1, 0]);
  /* The wall between v0-v1 and y0-y1 with its slots cut out, as rectangles between the slots' edges. */
  const pierced = (w, mat, s0, s1, y0, y1, slots) => {
    const ys = [...new Set([y0, y1, ...slots.flatMap((q) => [q[2], q[3]])])].sort((a, b) => a - b);
    for (let i = 0; i + 1 < ys.length; i++) {
      const mid = (ys[i] + ys[i + 1]) / 2; let s = s0;
      for (const q of slots.filter((k) => k[2] < mid && k[3] > mid).sort((a, b) => a[0] - b[0])) { w.rect(mat, s, q[0], ys[i], ys[i + 1]); s = q[1]; }
      w.rect(mat, s, s1, ys[i], ys[i + 1]);
    }
    for (const [a, b, lo, hi] of slots) {
      const D = -0.28, z = [[0, 0], [1, 0], [1, 1], [0, 1]], f = w.d, pt = w.at;
      quad(M.reveal, [pt(a, lo, 0), pt(a, lo, D), pt(a, hi, D), pt(a, hi, 0)], [f[0], 0, f[1]], z); quad(M.reveal, [pt(b, lo, 0), pt(b, lo, D), pt(b, hi, D), pt(b, hi, 0)], [-f[0], 0, -f[1]], z);
      quad(M.reveal, [pt(a, lo, 0), pt(b, lo, 0), pt(b, lo, D), pt(a, lo, D)], [0, 1, 0], z); quad(M.reveal, [pt(a, hi, 0), pt(b, hi, 0), pt(b, hi, D), pt(a, hi, D)], [0, -1, 0], z);
      w.rect(hash(a * 3 + lo) > 0.62 ? M.pane : M.glassDark, a, b, lo, hi, D);
      /* the operable light at the bottom, and a post in the wide windows */
      w.bar(M.mullion, a, b, lo + 0.72, lo + 0.78, D, D + 0.07); if (hi - lo > 5) w.bar(M.reveal, a, b, lo + 4.2, lo + 5.4, D, D + 0.08);
      for (let k = 1; k < Math.round((b - a) / 0.85); k++) { const m = a + k * (b - a) / Math.round((b - a) / 0.85); w.bar(M.mullion, m - 0.03, m + 0.03, lo, hi, D, D + 0.09); }
    }
  };
  pierced(front, M.front, N0, SOUTH, GROUND_TOP, SOFFIT, SLOTS.filter((q) => q[3] < SOFFIT));
  pierced(front, M.front, BAY_S, SOUTH, SOFFIT, FRONT_TOP, SLOTS.filter((q) => q[2] > SOFFIT));
  /* The narrow strip north of the bay is set back 0.5 m, up to the planted roof. */
  wall([SET, N0], [SET, BAY_N], [-1, 0]).rect(M.front, 0, BAY_N - N0, SOFFIT, CURB); level(M.curb, FRONT, SET, N0, BAY_N, SOFFIT);

  /* ---------- ground floor: glazing 1.3 m behind the front, between two piers ---------- */
  const lob = wall([1.6, 0], [1.6, SOUTH], [-1, 0]);
  level(M.soffit, FRONT, 1.6, 0.7, 20.3, GROUND_TOP, -1); level(M.deck, FRONT, 1.6, 0.7, 20.3, 0.04);
  front.rect(M.front, N0, 0.7, 0, GROUND_TOP); front.rect(M.front, 20.3, SOUTH, 0, GROUND_TOP);
  wall([FRONT, 0.7], [1.6, 0.7], [0, 1]).rect(M.side, 0, 1.3, 0, GROUND_TOP); wall([FRONT, 20.3], [1.6, 20.3], [0, -1]).rect(M.side, 0, 1.3, 0, GROUND_TOP);
  lob.rect(M.lobby, 0.7, 20.3, 0, GROUND_TOP);
  for (let i = 0; i <= 13; i++) { const s = 0.75 + i * 19.5 / 13; lob.bar(M.mullion, s - 0.04, s + 0.04, 0, GROUND_TOP, 0, 0.1); }
  lob.bar(M.mullion, 0.7, 20.3, 2.7, 2.78, 0, 0.12); lob.bar(M.reveal, 0.7, 20.3, 0.04, 0.3, 0, 0.14);
  /* the entrance: a dark pair of doors beside a light upright panel */
  lob.bar(M.door, 12.1, 14.1, 0.05, 2.7, 0, 0.16); lob.bar(M.frame, 13.07, 13.13, 0.05, 2.7, 0.16, 0.22); lob.bar(M.white, 11.3, 12.0, 0, 4.0, 0, 0.6);
  front.bar(M.display, 21.0, 23.3, 0.9, 4.2, 0, 0.06); for (const s of [21.0, 22.12, 23.22]) front.bar(M.mullion, s, s + 0.08, 0.9, 4.2, 0.06, 0.12);

  /* ---------- the glass bay and the north glass wall: the stacked student lounges ---------- */
  /* Floor lines, read off the photo: each lounge is two floors high, with a narrow band at its floor and one line between. */
  const LINES = [20.7, 22.0, 26.0, 27.3, 30.5, 31.6, 32.7, 35.4, 37.4, 38.1, 40.8, 42.8, 43.5, 46.2, 48.2, 48.9, 51.7, 53.8, 54.5, 57.1, 59.2];
  const bottom = SOFFIT + 0.5, west = wall([BAY, BAY_N], [BAY, BAY_S], [-1, 0]), north = wall([BAY, BAY_N], [9.9, BAY_N], [0, -1]), bw = BAY_S - BAY_N;
  west.rect(M.glassLight, 0, bw, bottom, DECK); for (let i = 0; i <= 9; i++) west.bar(M.mullion, i * (bw - 0.05) / 9, i * (bw - 0.05) / 9 + 0.05, bottom, DECK, 0, i % 2 ? 0.05 : 0.09);
  /* Ten panes across the north wall: grayer ones at each end, lighter in the middle. The last seven rise to the 17th floor's roof. */
  const pw = north.L / 10, tint = (i) => (i < 3 || i > 6 ? M.glassGray : M.glassLight);
  for (let i = 0; i < 10; i++) {
    const s0 = i < 1 ? 0 : i * pw, low = i < 2 ? bottom : GARDEN, high = i < 3 ? DECK : CROWN - 1.2; if (i === 1) north.rect(tint(i), s0, SET - BAY, bottom, GARDEN);
    north.rect(tint(i), s0, s0 + pw, i === 1 ? GARDEN : low, high); const from = i < 2 ? bottom : GARDEN;
    if (s0 + 0.06 <= SET - BAY || i >= 2) north.bar(M.mullion, s0, s0 + 0.06, from, high, 0, 0.08);
  }
  north.bar(M.mullion, north.L - 0.06, north.L, GARDEN, CROWN - 1.2, 0, 0.08);
  for (const y of LINES) { west.bar(M.mullion, 0, bw, y - 0.04, y + 0.04, 0, 0.11); north.bar(M.mullion, 0, y < CURB ? SET - BAY : north.L, y - 0.04, y + 0.04, 0, 0.1); }
  for (const y of [59.9, 60.8, 63.2]) north.bar(M.mullion, 3 * pw, north.L, y, y + 0.08, 0, 0.1);
  const bayS = wall([BAY, BAY_S], [UP, BAY_S], [0, 1]); bayS.rect(M.glassGray, 0, FRONT - BAY, bottom, DECK);
  /* the slab under the bay */
  west.bar(M.white, -0.1, bw + 0.1, SOFFIT, bottom, -1.1, 0.1); wall([BAY, BAY_N], [SET, BAY_N], [0, -1]).bar(M.white, 0.05, SET - BAY, SOFFIT + 0.02, bottom, 0, 0.09); level(M.soffit, BAY - 0.08, FRONT, BAY_N - 0.08, BAY_S + 0.08, SOFFIT - 0.05, -1);

  /* ---------- the terrace on the 17th floor ---------- */
  level(M.deck, BAY, UP, BAY_N, BAY_S, DECK); level(M.deck, FRONT, UP, BAY_S, SOUTH, DECK - 0.08);
  block(M.curb, 1.15, 2.2, 13.8, 23.4, DECK - 0.08, DECK + 0.35, M.green);
  front.bar(M.curb, BAY_S, SOUTH - 0.04, FRONT_TOP - 0.12, FRONT_TOP, -0.35, 0.05); wall([FRONT + 0.3, BAY_S], [FRONT + 0.3, SOUTH], [1, 0]).rect(M.curb, 0, SOUTH - BAY_S, DECK - 0.08, FRONT_TOP - 0.12);
  /* glass rails: posts, a top rail and pale panes, seen from both sides */
  const rail = (a, b, out) => { const w = wall(a, b, out); w.bar(M.mullion, 0, w.L, RAIL - 0.07, RAIL, -0.07, 0); w.bar(M.mullion, 0, w.L, DECK, DECK + 0.1, -0.07, 0); const n = Math.max(1, Math.round(w.L / 1.08)); for (let i = 0; i <= n; i++) { const s = i * (w.L - 0.06) / n; w.bar(M.mullion, s, s + 0.06, DECK + 0.1, RAIL - 0.07, -0.07, 0); } w.bar(M.blue, 0.02, w.L - 0.02, DECK + 0.18, RAIL - 0.3, -0.05, -0.03); };
  rail([BAY, BAY_N], [BAY, BAY_S], [-1, 0]); rail([BAY, BAY_N], [UP, BAY_N], [0, -1]);
  wall([BAY, BAY_S], [FRONT, BAY_S], [0, 1]).bar(M.mullion, 0, FRONT - BAY, DECK, RAIL, -0.07, 0);

  /* ---------- the 17th floor: glazed toward the terrace, under a white crown ---------- */
  const glazed = (w, y0, y1, step, mat) => {
    w.rect(mat, 0, w.L, y0, y1); const n = Math.max(1, Math.round(w.L / step)); for (let i = 0; i <= n; i++) { const s = i * (w.L - 0.06) / n; w.bar(M.mullion, s, s + 0.06, y0, y1, 0, 0.08); }
    for (const t of [0.27, 0.8]) w.bar(M.mullion, 0, w.L, y0 + t * (y1 - y0), y0 + t * (y1 - y0) + 0.07, 0, 0.1);
  };
  const crownLow = CROWN - 1.2;
  glazed(wall([UP, SOUTH - 0.04], TOP[0], [-1, 0]), DECK, crownLow, 1.25, M.glassLight);
  /* The crown runs round the whole top, standing 8 cm out. */
  TOP.forEach((p, i) => { if (i === 10) return; const q = TOP[(i + 1) % TOP.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]), out = [(q[1] - p[1]) / l, -(q[0] - p[0]) / l]; wall(p, q, out).bar(M.white, i === 0 ? -0.08 : 0, l, crownLow, CROWN, 0, 0.09); });
  cap(M.roof, TOP, ROOF); parapet(M.white, TOP, ROOF, CROWN, 0.32);

  /* ---------- the housing's north wall, which steps back four times, and the walls between the steps ---------- */
  const housing = (a, b, out, y0, top, seed) => {
    const w = wall(a, b, out), rooms = Math.max(1, Math.round(w.L / 3.35)), rw = w.L / rooms;
    w.rect(M.blue, 0, w.L, y0, top ? DECK : FRONT_TOP);
    for (let f = 0; f <= 10; f++) {
      const y = FLOOR7 + f * PITCH, lo = Math.max(y - 0.35, y0); w.bar(M.white, 0, w.L, f ? lo : y0, y + 0.35 + (f === 0 ? 0.35 : 0), 0, 0.09);
      if (f === 10) break;
      /* each room: a pair of darker lights between pale panels; every other floor is mirrored */
      for (let r = 0; r < rooms; r++) { const s = r * rw + ((f + seed) % 2 ? 0.55 : rw - 1.95), base = y + (f === 0 ? 0.7 : 0.35); w.bar(hash(seed * 9 + f * 5 + r) > 0.7 ? M.pane : M.glassDark, s, s + 1.4, base, y + PITCH - 0.35, 0, 0.05); w.bar(M.mullion, s + 0.67, s + 0.73, base, y + PITCH - 0.35, 0.05, 0.08); w.bar(M.mullion, r * rw + 0.01, r * rw + 0.07, base, y + PITCH - 0.35, 0, 0.07); }
    }
    if (top) glazed(w, DECK + 0.02, crownLow, 0.95, M.glassGray); else w.bar(M.white, 0, w.L, 59.62, FRONT_TOP, 0, 0.1);
  };
  /* The steps' side walls and the recess beside the glass wall are plain metal. */
  const blank = (a, b, out, y0, y1, mat = M.side) => wall(a, b, out).rect(mat, 0, Math.hypot(b[0] - a[0], b[1] - a[1]), y0, y1);
  housing(TOP[4], TOP[5], [0, -1], GARDEN, true, 1); housing(TOP[6], TOP[7], [0, -1], GARDEN, true, 2); housing(TOP[8], TOP[9], [0, -1], GARDEN, true, 3); housing(EAST[0], EAST[1], [0, -1], GARDEN, false, 4);
  blank(TOP[1], TOP[2], [1, 0], GARDEN, crownLow); blank(TOP[2], TOP[3], [0, -1], GARDEN, crownLow, M.louver); blank(TOP[4], TOP[3], [-1, 0], GARDEN, crownLow); blank(TOP[5], TOP[6], [1, 0], GARDEN, crownLow); blank(TOP[7], TOP[8], [1, 0], GARDEN, crownLow);
  blank(TOP[9], EAST[0], [1, 0], GARDEN, crownLow); blank(EAST[0], EAST[5], [1, 0], DECK - 0.1, CROWN);
  /* The alley side: the same rooms, assumed; then the notch at the south-east corner, which goes down to the base's roof. */
  housing(EAST[1], EAST[2], [1, 0], CURB, false, 5); blank(EAST[3], EAST[2], [0, 1], GARDEN, FRONT_TOP); blank(EAST[3], EAST[4], [1, 0], GARDEN, FRONT_TOP);
  cap(M.roof, EAST, DECK - 0.1); parapet(M.white, EAST, DECK - 0.1, FRONT_TOP, 0.3, [5]);

  /* ---------- the south wall: plain, as in the aerials ---------- */
  const south = wall([0, SOUTH], [BACK, SOUTH], [0, 1]);
  south.rect(M.south, FRONT, UP, 0, FRONT_TOP); south.rect(M.south, UP, 44.2, 0, crownLow); south.rect(M.south, 44.2, 50.5, 0, FRONT_TOP); south.rect(M.south, 50.5, BACK, 0, CURB);
  south.bar(M.white, UP, 44.2, crownLow, CROWN, 0, 0.09);

  /* ---------- the base's other walls and its planted roof ---------- */
  blank([FRONT, N0], [49.5, N0], [0, -1], 0, SOFFIT); blank([SET, N0], [49.5, N0], [0, -1], SOFFIT, CURB); blank([49.5, N0], [49.5, 5.5], [1, 0], 0, CURB); blank([49.5, 5.5], [BACK, 5.5], [0, -1], 0, CURB);
  const alley = wall([BACK, 5.5], [BACK, SOUTH], [1, 0]); alley.rect(M.side, 0, alley.L, 0, CURB);
  /* loading door, two service doors and louvers on the alley: assumed */
  alley.bar(M.vent, 2, 6, 0.05, 4, 0, 0.07); alley.bar(M.door, 8, 9.1, 0.05, 2.3, 0, 0.06); alley.bar(M.door, 15, 16.1, 0.05, 2.3, 0, 0.06); alley.bar(M.louver, 10.5, 13.5, 2.6, 4.4, 0, 0.06);
  for (const [a, b] of [[7.2, 11], [16.6, 20.2], [21.6, 25.5], [26.7, 30.8]]) for (let i = 0; i < 5; i++) alley.bar(M.glassDark, 1.6 + i * 3.6, 2.5 + i * 3.6, a, b, 0, 0.05);
  cap(M.green, inset(LOW, 0.75), GARDEN + 0.06); cap(M.curb, LOW, GARDEN); parapet(M.white, LOW, GARDEN, CURB, 0.35, [5]);

  /* the glass hip over the base, on a curb */
  { const u0 = 10.1, u1 = 16.5, v0 = 0.95, v1 = 8.0, y0 = GARDEN + 0.5, y1 = 33.6, mu = (u0 + u1) / 2, mv = (v0 + v1) / 2, P = [[u0, y0, v0], [u1, y0, v0], [u1, y0, v1], [u0, y0, v1]], tip = [mu, y1, mv], z = [[0, 0], [1, 0], [0.5, 1]];
    block(M.white, u0 - 0.25, u1 + 0.25, v0 - 0.2, v1 + 0.25, GARDEN, y0 - 0.05, M.white); P.forEach((p, i) => quad(M.sky, [p, P[(i + 1) % 4], tip], [0, 1, 0], z));
    /* a glazing bar: a flat strip 8 cm wide, 6 cm above the glass */
    const strip = (a, b) => { const l = Math.hypot(b[0] - a[0], b[2] - a[2]), n = [-(b[2] - a[2]) / l * 0.05, (b[0] - a[0]) / l * 0.05], r = 0.06; quad(M.frame, [[a[0] + n[0], a[1] + r, a[2] + n[1]], [b[0] + n[0], b[1] + r, b[2] + n[1]], [b[0] - n[0], b[1] + r, b[2] - n[1]], [a[0] - n[0], a[1] + r, a[2] - n[1]]], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]); };
    const mix = (a, b, t) => a.map((k, i) => k + (b[i] - k) * t);
    P.forEach((p, i) => { const q = P[(i + 1) % 4]; strip(p, tip); strip(mix(p, tip, 0.5), mix(q, tip, 0.5)); strip(p, q); for (const t of [0.25, 0.5, 0.75]) strip(mix(p, q, t), t === 0.5 ? tip : mix(t < 0.5 ? p : q, tip, 0.5)); }); }
  /* two wells with dark louvers inside a white curb: a small one on the party wall and a bigger one at the north-east corner */
  const well = (u0, u1, v0, v1, top) => { block(M.white, u0, u1, v0, v1, GARDEN, top, M.white); level(M.louver, u0 + 0.45, u1 - 0.45, v0 + 0.45, v1 - 0.45, top + 0.06); for (let u = u0 + 0.9; u < u1 - 0.6; u += 0.55) block(M.frame, u, u + 0.07, v0 + 0.45, v1 - 0.45, top + 0.06, top + 0.14); };
  well(26.4, 30.0, 0.5, 3.4, 33.05); well(43.4, 49.1, 0.5, 7.5, 33.1);

  /* ---------- things on the top roof ---------- */
  for (const u of [13.3, 26.8]) { block(M.white, u, u + 3.7, 20.6, 23.6, ROOF, ROOF + 0.85, M.roof); wall([u, 20.6], [u, 23.6], [-1, 0]).bar(M.door, 0.4, 1.5, ROOF + 0.12, ROOF + 0.72, 0, 0.05); }
  /* vents, exhaust fans and drains, placed from the aerials; sizes assumed */
  const can = (mat, u, v, r, y0, y1) => { const n = 12, z = [[0, 0], [1, 0], [1, 1], [0, 1]], c = (i) => [u + r * Math.cos(i / n * 2 * Math.PI), v + r * Math.sin(i / n * 2 * Math.PI)]; for (let i = 0; i < n; i++) { const a = c(i), b = c(i + 1), m = [a[0] + b[0] - 2 * u, 0, a[1] + b[1] - 2 * v]; quad(mat, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], m, z); quad(mat, [[u, y1, v], [a[0], y1, a[1]], [b[0], y1, b[1]]], [0, 1, 0], z); } };
  for (const [u, v] of [[16.2, 17.6], [19.6, 17.5], [23.1, 18.4], [30.2, 18.4], [25.4, 20.3]]) { can(M.vent, u, v, 0.42, ROOF, ROOF + 0.7); can(M.white, u, v, 0.55, ROOF + 0.7, ROOF + 0.85); }
  for (const u of [25.6, 26.9]) block(M.vent, u, u + 0.9, 17.1, 18.0, ROOF, ROOF + 0.6);
  for (const [u, v] of [[9.9, 12.4], [12.2, 13.8], [14.5, 11.5], [17.8, 11.4], [24.2, 12.4], [28.6, 12.6], [34.8, 13.6], [40.3, 13.4], [8.4, 17.4], [8.0, 20.2], [38.6, 21.6]]) can(M.drain, u, v, 0.16, ROOF, ROOF + 0.12);
  block(M.vent, 41.9, 42.8, 20.9, 21.8, ROOF, ROOF + 0.45); for (const [u, v] of [[47, 15], [46.8, 21.3]]) can(M.drain, u, v, 0.16, DECK - 0.1, DECK + 0.02);

  /* ---------- the group ---------- */
  const group = new THREE.Group(); group.name = "east-west-student-life-center";
  for (const [mat, b] of bin) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.name = Object.keys(M).find((k) => M[k] === mat); group.add(m);
  }
  const C = EAST_WEST_STUDENT_LIFE_CENTER_CENTRE, k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  group.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return group;
}
