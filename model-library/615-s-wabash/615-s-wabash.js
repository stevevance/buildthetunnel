/*
 * The former Electric Garage of the Harrison Hotel, 615-617 S Wabash Ave, South Loop, Chicago; Extra Space Storage today
 * (OpenStreetMap still calls it U-Stor-It). A 21-floor elevator parking garage by Alfred S. Alschuler, completed 1930: a narrow brick
 * slab with its window openings covered, an elevator tower through the roof and a bare steel sign frame on top.
 * For Chicago Cityscape's Development Map.
 *
 * Replaces OpenStreetMap way 147078398.
 *
 * Where the numbers come from (full list in 615-s-wabash.md):
 *   - OpenStreetMap: the outline, 51.4 x 16.3 m.
 *   - The State's 2022 LiDAR (+-0.6 m): roof 66.8 m, elevator tower 75.8 m, machine room 82.9 m, stair 69.2 m, rear 8.7 and 4.2 m.
 *   - Scaled from a 2024 photo (+-0.3 m): the north wall's panels, dark strips, blank board and floors; the sign frame (+-1 m).
 *   - Scaled from a 2003 photo (+-0.4 m): the Wabash front's three bays, panels, small windows, fire escape, stone base.
 *   - Cook County's 2025 orthophoto: everything on the roof.
 *   - Assumed: the east wall, the tower's south and east walls, the front above about 50 m, the north doorway, relief depths.
 *
 * 15,266 triangles, 25 materials.
 *
 * Local metres from origin [lon, lat]: x east, y up, z south; y = 0 is street level.
 * It needs a DOM with <canvas>: the textures are painted in code. No signs or lettering.
 */
export const SOUTH_WABASH_615_CENTRE = [-87.625508, 41.874078];
export const SOUTH_WABASH_615_BBOX = [-87.625818, 41.873998, -87.625191, 41.874156];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.874078 * Math.PI / 180);
const TURN = 0.0229;                     // the north wall's turn from due east, radians
const NW = [-25.67, -7.45];              // the northwest corner, metres from the center
/* e runs east along the north wall, v south along Wabash, both from the northwest corner. */
const E1 = 42.6, E2 = 48.5, E3 = 51.35, V0 = 0.06, V1 = 16.24;     // ends of the tall slab, the rear and the alley bay; north and south walls
const ROOF = 66.8, TOWER = 75.8, ROOM = 82.9;
const PITCH = 3.06, FLOORS = 20, foot = (k) => 63.45 - k * PITCH;  // the foot of the panels, k floors below the top one

/* The outline replaced (OpenStreetMap way 147078398), metres from the center. */
const OUTLINE = [[-25.67, -7.45], [-25.62, -5.14], [-25.52, 0.14], [-25.43, 4.73], [-25.36, 8.87], [26.25, 7.63], [25.76, -8.63], [-25.67, -7.45]];

/* Closed rings [x, z, x, z, ...] round origin of the basemap buildings this model replaces. */
export function southWabash615BuildingFootprints(origin = SOUTH_WABASH_615_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = SOUTH_WABASH_615_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildSouthWabash615({ THREE, origin = SOUTH_WABASH_615_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A texture painted by paint(context, width, height); it repeats every w x h metres. */
  const tile = (px, py, w, h, paint) => {
    const c = document.createElement("canvas"); c.width = px; c.height = py; paint(c.getContext("2d"), px, py);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / w, 1 / h);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Soft blotches, wrapped at the edges, for grime and uneven color. */
  const blotch = (g, w, h, tones, n, size, alpha) => {
    for (let i = 0; i < n; i++) {
      const x = hash(i) * w, y = hash(i + 900) * h, r = size * (0.5 + hash(i + 40)), tone = tones[i % tones.length];
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        const f = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
        f.addColorStop(0, "rgba(" + tone + "," + alpha + ")"); f.addColorStop(1, "rgba(" + tone + ",0)");
        g.fillStyle = f; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r);
      }
    }
  };
  /* Running-bond brick: base color, spread of tone from brick to brick, mortar color, grime. */
  const brick = (base, spread, mortar, grime, alpha = 0.14) => (g, w, h) => {
    const rows = 48, n = 16, bh = h / rows, bw = w / n;
    g.fillStyle = mortar; g.fillRect(0, 0, w, h);
    for (let r = 0; r < rows; r++) for (let i = -1; i < n; i++) {
      const k = 1 + (hash(r * 31 + ((i + n) % n) * 7) - 0.5) * spread;
      g.fillStyle = "rgb(" + base.map((c) => Math.min(255, Math.round(c * k))).join(",") + ")";
      g.fillRect((i + (r % 2) / 2) * bw + 1, r * bh + 1, bw - 1.5, bh - 1.5);
    }
    blotch(g, w, h, grime, 22, w / 5, alpha);
  };
  /* A flat color with soft grime. */
  const plain = (color, grime, alpha) => (g, w, h) => { g.fillStyle = color; g.fillRect(0, 0, w, h); blotch(g, w, h, grime, 20, w / 4, alpha); };
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, ...o });
  const M = {
    front: std({ map: tile(1024, 1024, 4, 4, brick([160, 92, 72], 0.16, "#8f5a49", ["84,46,38", "190,124,98"])) }),
    north: std({ map: tile(1024, 1024, 4, 4, brick([102, 57, 50], 0.32, "#6b4a42", ["52,32,30", "128,76,62"])) }),
    common: std({ map: tile(1024, 1024, 6, 6, brick([134, 107, 82], 0.26, "#8b7459", ["88,68,52", "160,130,98"], 0.15)) }),
    ghost: std({ map: tile(512, 512, 4, 4, brick([168, 140, 109], 0.24, "#9c8464", ["120,95,72", "190,164,130"], 0.18)) }),
    tan: std({ map: tile(512, 512, 4, 4, brick([172, 155, 128], 0.14, "#a08f75", ["118,102,82", "196,182,156"])) }),
    redPaint: std({ map: tile(512, 512, 4, 4, brick([142, 66, 54], 0.12, "#7f3d33", ["100,46,40", "164,86,70"])) }),
    white: std({ map: tile(256, 256, 5, 5, plain("#d6d1c6", ["150,140,124", "232,229,222"], 0.2)) }),
    slab: std({ map: tile(256, 256, 5, 5, plain("#a89a82", ["96,84,68", "206,194,170"], 0.3)) }),
    slabRed: std({ map: tile(256, 256, 5, 5, plain("#8a4a3e", ["90,52,44", "164,104,84"], 0.3)) }),
    metal: std({ color: 0xa05b61, roughness: 0.75, metalness: 0.1 }),        // the north wall's metal covers
    metalLip: std({ color: 0x4d2a2f, roughness: 0.8 }),
    infill: std({ map: tile(256, 256, 4, 4, plain("#a04a42", ["118,50,46", "182,90,78"], 0.2)) }),
    dark: std({ color: 0x23282c, roughness: 0.7 }),
    board: std({ color: 0xbfc4c8, roughness: 0.8 }),
    frame: std({ color: 0xded8c8 }),
    glass: std({ color: 0x3c4a55, roughness: 0.55, metalness: 0.1 }),
    stone: std({ map: tile(512, 512, 4, 4, (g, w, h) => {
      plain("#cbc5b8", ["128,120,106", "226,221,210"], 0.2)(g, w, h);
      g.fillStyle = "rgba(110,102,90,.5)"; for (let i = 0; i < 6; i++) { g.fillRect(0, i * h / 6, w, 2); g.fillRect(((i % 2) * 0.25 + 0.12) * w, i * h / 6, 2, h / 6); g.fillRect(((i % 2) * 0.25 + 0.62) * w, i * h / 6, 2, h / 6); }
    }) }),
    door: std({ map: tile(256, 256, 2, 2, (g, w, h) => { g.fillStyle = "#83888a"; g.fillRect(0, 0, w, h); g.fillStyle = "#686d70"; for (let y = 0; y < h; y += 32) g.fillRect(0, y, w, 5); }) }),
    roof: std({ map: tile(512, 512, 12, 12, (g, w, h) => {
      plain("#dcdedb", ["150,152,146", "242,243,240"], 0.16)(g, w, h);
      g.fillStyle = "rgba(150,154,152,.45)"; for (let x = 0; x < w; x += 85.33) g.fillRect(x, 0, 2, h);
    }) }),
    lowRoof: std({ map: tile(256, 256, 8, 8, plain("#6f716a", ["48,50,45", "128,128,118"], 0.3)) }),
    coping: std({ color: 0x8d8a86, roughness: 0.75 }),
    steel: std({ color: 0x4b3831, roughness: 0.85, metalness: 0.1 }),       // the sign frame, rusted
    rust: std({ color: 0x8e5038, roughness: 0.9 }),
    escape: std({ color: 0x1f6b50, roughness: 0.75, metalness: 0.1 }),      // the fire escape, green in 2024
    unit: std({ color: 0xa9adab, roughness: 0.7, metalness: 0.1 }),
  };

  /* ---------- geometry: everything is gathered into one mesh per material ---------- */
  const bags = new Map();
  /* One four-cornered face, corners counterclockwise from outside, with texture coordinates in metres. */
  const quad = (m, p, n, uv) => {
    if (!bags.has(m)) bags.set(m, { pos: [], nor: [], uv: [] });
    const b = bags.get(m);
    for (const i of [0, 1, 2, 0, 2, 3]) { b.pos.push(...p[i]); b.nor.push(...n); b.uv.push(...uv[i]); }
  };
  /*
   * A box from (e0, y0, v0) to (e1, y1, v1). m is one material, or {n, s, e, w, t, b, all}; a side set to null isn't drawn.
   */
  const box = (m, e0, y0, v0, e1, y1, v1) => {
    const pick = (k) => (m.isMaterial ? m : m[k] === undefined ? m.all : m[k]);
    const f = (k, p, n, uv) => { const q = pick(k); if (q) quad(q, p, n, uv); };
    f("n", [[e1, y0, v0], [e0, y0, v0], [e0, y1, v0], [e1, y1, v0]], [0, 0, -1], [[-e1, y0], [-e0, y0], [-e0, y1], [-e1, y1]]);
    f("s", [[e0, y0, v1], [e1, y0, v1], [e1, y1, v1], [e0, y1, v1]], [0, 0, 1], [[e0, y0], [e1, y0], [e1, y1], [e0, y1]]);
    f("w", [[e0, y0, v0], [e0, y0, v1], [e0, y1, v1], [e0, y1, v0]], [-1, 0, 0], [[v0, y0], [v1, y0], [v1, y1], [v0, y1]]);
    f("e", [[e1, y0, v1], [e1, y0, v0], [e1, y1, v0], [e1, y1, v1]], [1, 0, 0], [[-v1, y0], [-v0, y0], [-v0, y1], [-v1, y1]]);
    f("t", [[e0, y1, v1], [e1, y1, v1], [e1, y1, v0], [e0, y1, v0]], [0, 1, 0], [[e0, -v1], [e1, -v1], [e1, -v0], [e0, -v0]]);
    f("b", [[e0, y0, v0], [e1, y0, v0], [e1, y0, v1], [e0, y0, v1]], [0, -1, 0], [[e0, v0], [e1, v0], [e1, v1], [e0, v1]]);
  };
  /* A square steel member, t thick, from point a to point b. */
  const beam = (m, a, b, t) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A).normalize();
    const side = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize();
    const up = new THREE.Vector3().crossVectors(side, d), h = t / 2;
    const at = (P, i, j) => P.clone().addScaledVector(side, i * h).addScaledVector(up, j * h).toArray();
    /* The four long faces; the ends are inside other members. */
    for (const [i0, j0, i1, j1] of [[1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1], [-1, -1, 1, -1]]) {
      const n = side.clone().multiplyScalar((i0 + i1) / 2).addScaledVector(up, (j0 + j1) / 2).toArray();
      quad(m, [at(A, i1, j1), at(A, i0, j0), at(B, i0, j0), at(B, i1, j1)], n, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    }
  };
  /* An upright round vent or stack. */
  const pipe = (m, e, v, y0, y1, r) => {
    const n = 12, p = (i) => [e + r * Math.cos(i * 2 * Math.PI / n), v + r * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i++) {
      const [a, b] = p(i), [c, d] = p(i + 1), t = (i + 0.5) * 2 * Math.PI / n;
      quad(m, [[c, y0, d], [a, y0, b], [a, y1, b], [c, y1, d]], [Math.cos(t), 0, Math.sin(t)], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      quad(M.dark, [[e, y1, v], [c, y1, d], [a, y1, b], [e, y1, v]], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 0]]);
    }
  };
  /* A low wall round a flat roof, inside the edge of (e0, v0)-(e1, v1). */
  const curb = (m, e0, v0, e1, v1, y, h, t = 0.3) => {
    box({ all: m, b: null }, e0, y, v0, e1, y + h, v0 + t); box({ all: m, b: null }, e0, y, v1 - t, e1, y + h, v1);
    box({ all: m, b: null, n: null, s: null }, e0, y, v0 + t, e0 + t, y + h, v1 - t); box({ all: m, b: null, n: null, s: null }, e1 - t, y, v0 + t, e1, y + h, v1 - t);
  };

  /* ---------- the slab ---------- */
  const F = 0.2;                                                   // the front's infill sits this far behind its piers
  box({ n: M.north, s: M.common, e: M.front, w: M.infill, t: M.roof, b: null }, F, 0, V0, E1, ROOF, V1);
  curb(M.coping, F + 0.05, V0 + 0.05, E1 - 0.05, V1 - 0.05, ROOF, 0.32);

  /* The Wabash front: four piers, three equal bays; a panel, a sill and one small window per floor and bay. */
  const PIERS = [[V0, 1.46], [5.08, 6.33], [9.95, 11.2], [14.82, V1]], BAYS = [[1.46, 5.08], [6.33, 9.95], [11.2, 14.82]];
  const BASE = 4.7;
  /* The outer piers stand 3 cm proud of the side walls. */
  const wide = (v) => (v === V0 ? V0 - 0.03 : v === V1 ? V1 + 0.03 : v);
  for (const [a, b] of PIERS) box({ all: M.front, b: null, e: null }, 0, BASE, wide(a), F + 0.05, ROOF + 0.4, wide(b));
  for (const [a, b] of BAYS) {
    box({ all: M.front, n: null, s: null, e: null, b: null }, 0.06, foot(0) + 1.9, a, F + 0.05, ROOF + 0.4, b);   // the brick above the top panels
    for (let k = 0; k < FLOORS; k++) {
      const y = foot(k), low = k === FLOORS - 1 ? BASE : foot(k + 1) + 1.9;
      box({ all: M.front, n: null, s: null, e: null }, 0.06, low, a, F + 0.05, y - 0.1, b);
      box({ all: M.frame, e: null }, -0.03, y - 0.1, a + 0.02, F, y, b - 0.02);                                  // the sill
      const w = a + 2.05;                                                                                        // the small window, south of the middle
      box({ all: M.frame, e: null }, F - 0.08, y + 0.7, w, F + 0.02, y + 1.55, w + 0.78);
      box({ all: M.glass, e: null }, F - 0.14, y + 0.8, w + 0.1, F - 0.02, y + 1.45, w + 0.68);
    }
  }
  /* The ground floor: a painted stone frame, two vehicle doors and, on the north, the office entrance. */
  for (const [a, b] of PIERS) box({ all: M.stone, b: null, e: null }, -0.05, 0, wide(a), F + 0.05, 3, wide(b));
  box({ all: M.stone, e: null }, -0.05, 3, V0 - 0.03, F + 0.05, BASE, V1 + 0.03);
  box({ all: M.frame, e: null }, -0.13, 3.98, V0 + 0.03, 0, 4.12, V1 - 0.03);                                     // the line across the stone
  for (const [a, b] of BAYS.slice(1)) {
    box({ w: M.door, all: null }, F - 0.06, 0, a, F, 3, b);
    box({ all: M.dark, e: null }, 0.02, 2.62, a, F, 3, b);                                                       // the door's housing
  }
  {
    const [a, b] = BAYS[0];
    box({ w: M.glass, all: null }, F - 0.06, 0, a, F, 3, b);
    for (const v of [a, a + 1.15, a + 2.2, b - 0.1]) box({ all: M.dark, e: null }, 0.05, 0, v, F, 3, v + 0.1);
    for (const y of [0, 2.3, 2.9]) box({ all: M.dark, e: null }, 0.07, y, a, F, y + 0.1, b);
  }

  /* The south wall: the front's red brick turns the corner, floor edges show as broken pale lines, and an old neighbor left a paler patch. */
  box({ all: M.front, n: null, e: M.front, b: null }, 0.02, BASE, V1 - 0.1, 2.1, ROOF + 0.46, V1 + 0.08);
  for (let k = 0; k <= 16; k++) for (let i = 0; i < 6; i++) {
    const y = foot(k) - 0.5, a = 2.2 + i * 6.7, n = hash(k * 13 + i * 5);
    if (n > 0.28) box({ all: M.slab, n: null }, a, y, V1 - 0.05, a + 6.7 * (0.35 + 0.6 * n), y + 0.13, V1 + 0.05);
  }
  for (const [a, b, y] of [[2.12, 7.4, 28.6], [7.4, 12.2, 26.1], [12.2, 18.6, 23]]) box({ all: M.ghost, n: null, b: null }, a, 8, V1 - 0.05, b, y, V1 + 0.11);

  /* ---------- the north wall ---------- */
  /*
   * Columns of covered openings, as [west end, east end], measured from the photo. The hotel's Wabash wing hides the first three below
   * 41 m; the hotel's court shows the rest.
   */
  const COVERS = [[2.92, 5.92], [7.83, 9.66], [11.56, 14.65], [26.69, 28.7], [28.95, 31.03], [32.4, 34.93], [36.26, 38.84], [39.03, 41.66]];
  const BOARD = [0.15, 9, 64.2, 67.1];
  COVERS.forEach(([a, b], c) => {
    for (let k = 0; k < FLOORS; k++) {
      const y = foot(k);
      if ((c < 3 && y < 42) || (c < 2 && k === 0) || y < 6) continue;             // behind the hotel, or behind the blank board
      box({ all: M.metal, s: null }, a, y, V0 - 0.16, b, y + 2.22, V0 + 0.02);
      box({ all: M.metalLip, s: null, t: null }, a + 0.04, y - 0.1, V0 - 0.1, b - 0.04, y + 0.02, V0 + 0.02);
    }
  });
  /* Floor edges: pale and patched near the top, painted red lower down. */
  for (const [a, b] of [[1.1, 15.4], [16.85, 25.05], [26.7, 42.5]]) for (let k = 0; k < FLOORS; k++) {
    const y = foot(k) - 0.62; if (y < 5.5 || (b < 16 && y < 42)) continue;
    const n = Math.max(1, Math.round((b - a) / 4)), s = (b - a) / n;
    for (let i = 0; i < n; i++) box({ all: k === 0 || hash(k * 17 + i * 3 + a) > 0.8 ? M.slab : M.slabRed, s: null }, a + i * s, y, V0 - 0.06, a + (i + 1) * s, y + 0.42, V0 + 0.02);
  }
  /* The middle bay's two long pale ledges. */
  for (const y of [65.1, 62.05]) box({ all: M.frame, s: null }, 17.6, y, V0 - 0.13, 24.4, y + 0.2, V0);
  /* Two dark strips beside the elevator tower, broken at each floor. */
  for (const [a, b] of [[15.52, 16.74], [25.17, 26.58]]) for (let k = 0; k < FLOORS; k++) {
    const y = foot(k) - 0.4; if (y < 5.5 || (a < 16 && y < 41)) continue;
    box({ all: M.dark, s: null }, a, y, V0 - 0.1, b, y + 2.94, V0 + 0.02);
  }
  /* Red paint across the top of the west half and down the corner; the blank white board; the tan top of the east half. */
  box({ all: M.redPaint, s: null }, 0.25, 65.95, V0 - 0.08, 17, ROOF + 0.33, V0 + 0.02);
  box({ all: M.redPaint, s: null, t: null }, 0.25, 41, V0 - 0.08, 1.05, 65.95, V0 + 0.02);
  box({ all: M.board, s: null }, BOARD[0], BOARD[2], V0 - 0.24, BOARD[1], BOARD[3], V0);
  box({ all: M.tan, s: null }, 28.1, 65.95, V0 - 0.08, E1 - 0.02, ROOF + 0.33, V0 + 0.02);
  /* The east wall, which no photo shows: plain brick with its floor edges. */
  for (let k = 0; k < 18; k++) box({ all: M.slab, w: null }, E1 - 0.05, foot(k) - 0.62, V0 + 0.2, E1 + 0.06, foot(k) - 0.3, 10.5);

  /* ---------- the elevator tower and the machine room above it ---------- */
  const TW = [17.1, 28.05], RM = [17.36, 25.2, 4.2, 11.5];
  box({ n: M.north, w: M.redPaint, e: M.tan, s: M.tan, t: M.roof, b: null }, TW[0], ROOF, V0 - 0.02, TW[1], TOWER, V1 - 0.02);
  curb(M.coping, TW[0] + 0.03, V0 + 0.01, TW[1] - 0.03, V1 - 0.05, TOWER, 0.25, 0.25);
  /* North face: a pale frame round dark brick, a tan strip on the west, four covered openings and a ledge. */
  const NF = V0 - 0.12, NB = V0;
  box({ all: M.tan, s: null }, TW[0] + 0.02, 66.05, NF, TW[1] - 0.02, 67.4, NB);
  box({ all: M.white, s: null }, TW[0] + 0.02, 74.4, NF, TW[1] - 0.02, TOWER + 0.02, NB);
  box({ all: M.white, s: null }, 27.1, 67.4, NF, TW[1] - 0.02, 74.4, NB);
  box({ all: M.white, s: null }, TW[0] + 0.02, 67.4, NF, 17.6, 74.4, NB);
  box({ all: M.tan, s: null }, 17.6, 67.4, NF, 18.35, 74.4, NB);
  for (const [a, b, y, h] of [[25.32, 26.6, 72.1, 2.2], [22.12, 23.32, 72.1, 2.2], [18.92, 20.1, 72.1, 2.2], [25.3, 26.55, 68.15, 2.35]]) box({ all: M.metal, s: null }, a, y, V0 - 0.18, b, y + h, NB);
  box({ all: M.slab, s: null }, 18.4, 69.7, V0 - 0.1, 25.1, 70.02, NB);
  /* West face: red between pale corners. */
  for (const [a, b] of [[V0 - 0.02, 1.2], [14.6, V1 - 0.06]]) box({ all: M.white, e: null, b: null }, TW[0] - 0.08, ROOF, a, TW[0] + 0.02, TOWER, b);
  box({ all: M.white, e: null }, TW[0] - 0.08, 74.8, 1.2, TW[0] + 0.02, TOWER, 14.6);
  box({ all: M.dark, e: null }, TW[0] - 0.06, ROOF, 12, TW[0] + 0.02, ROOF + 2.1, 13);                                       // the door to the west roof
  /* The machine room. */
  box({ n: M.tan, w: M.redPaint, e: M.tan, s: M.tan, t: M.roof, b: null }, RM[0], TOWER, RM[2], RM[1], ROOM, RM[3]);
  curb(M.coping, RM[0] + 0.03, RM[2] + 0.03, RM[1] - 0.03, RM[3] - 0.03, ROOM, 0.2, 0.2);
  for (const [a, b] of [[RM[2] - 0.05, RM[2] + 1.3], [RM[3] - 1.3, RM[3] + 0.05]]) box({ all: M.white, e: null, b: null }, RM[0] - 0.07, TOWER, a, RM[0] + 0.5, ROOM + 0.02, b);
  beam(M.unit, [20.8, ROOM, 5.2], [20.8, ROOM + 3.4, 5.2], 0.07);                                                           // a mast

  /* ---------- the bare sign frame, which overhangs the north wall ---------- */
  {
    const N = -5, S = 14.2, TOP = 90.5, P = [25.35, 27.8], n = 8, step = (S - N) / n, levels = [78.3, 81.3, 84.4, 87.4, TOP];
    /* The foot of the frame at v: on the tower roof, or on the rising arm north of the wall. */
    const low = (v) => (v >= 0 ? TOWER + 0.3 : TOWER + 0.3 + (-v / 5) * 1.9);
    for (const e of P) {
      for (let i = 0; i <= n; i++) {
        const v = N + i * step;
        beam(M.steel, [e, low(v), v], [e, TOP, v], 0.17);
        if (i === n) continue;
        const w = v + step;
        beam(M.steel, [e, low(v), v], [e, low(w), w], 0.2);
        for (const y of levels) beam(y === 84.4 ? M.rust : M.steel, [e, y, v], [e, y, w], 0.13);
        /* Diagonals, alternating from panel to panel. */
        for (let j = 0; j < levels.length - 1; j++) {
          const [p, q] = (i + j) % 2 ? [v, w] : [w, v]; beam(M.steel, [e, levels[j], p], [e, levels[j + 1], q], 0.09);
        }
      }
    }
    /* Ties and braces between the two faces. */
    for (let i = 0; i <= n; i++) {
      const v = N + i * step;
      beam(M.steel, [P[0], low(v), v], [P[1], low(v), v], 0.16);
      levels.forEach((y, j) => {
        beam(M.steel, [P[0], y, v], [P[1], y, v], 0.11);
        if (j) beam((i * 3 + j) % 5 ? M.steel : M.rust, [P[(i + j) % 2], levels[j - 1], v], [P[1 - (i + j) % 2], y, v], 0.08);
      });
    }
    /* Two bearers on the roof under the frame. */
    for (const e of P) box(M.steel, e - 0.15, TOWER + 0.02, 0.35, e + 0.15, TOWER + 0.3, 14.4);
  }

  /* ---------- the fire escape on Wabash: a landing at every floor and one flight between each two ---------- */
  {
    const a = 9.9, b = 14.9, out = -1.2, m = M.escape;
    for (let k = 2; k < FLOORS; k++) {      // k counts down from the top floor; photo 086 shows no landing on the top two
      const y = foot(k) - 0.55;
      box(m, out, y - 0.08, a, -0.62, y, b); box(m, -0.62, y - 0.08, a, -0.06, y, a + 1.1); box(m, -0.62, y - 0.08, b - 1.1, -0.06, y, b);     // the landing round the stair opening
      for (const v of [a + 0.3, b - 0.3]) beam(m, [out + 0.1, y - 0.08, v], [0.05, y - 0.85, v], 0.08);              // brackets
      for (const h of [0.55, 1.05]) {
        beam(m, [out, y + h, a], [out, y + h, b], 0.05);
        for (const v of [a, b]) beam(m, [out, y + h, v], [-0.02, y + h, v], 0.05);
      }
      for (let i = 0; i <= 5; i++) beam(m, [out, y, a + i * (b - a) / 5], [out, y + 1.05, a + i * (b - a) / 5], 0.05);
      if (k === FLOORS - 1) continue;
      /* The flight up to this landing, rising to the south. */
      const y0 = y - PITCH, v0 = a + 1.1, v1 = b - 1.1;
      for (const e of [-0.62, -0.1]) beam(m, [e, y0, v0], [e, y - 0.04, v1], 0.09);
      beam(m, [-0.62, y0 + 0.9, v0], [-0.62, y + 0.86, v1], 0.05);
      for (let i = 1; i < 11; i++) box({ all: m, e: null, w: null }, -0.62, y0 + i * PITCH / 11 - 0.02, v0 + i * (v1 - v0) / 11 - 0.12, -0.1, y0 + i * PITCH / 11 + 0.02, v0 + i * (v1 - v0) / 11 + 0.12);
    }
  }

  /* ---------- the back: the stair, the low rear and the alley bay ---------- */
  box({ all: M.common, t: M.roof, b: null, w: M.common }, E1 - 0.2, 0, 10.6, 45, 69.2, V1 - 0.07);
  curb(M.coping, E1 - 0.17, 10.63, 44.97, V1 - 0.1, 69.2, 0.25, 0.22);
  box({ all: M.common, t: M.lowRoof, b: null, w: null }, E1 - 0.05, 0, V0 + 0.05, E2, 8.7, V1 - 0.12);
  curb(M.coping, E1 + 0.1, V0 + 0.08, E2 - 0.03, 10.5, 8.7, 0.3);
  box({ all: M.common, t: M.lowRoof, b: null, w: null }, E2 - 0.05, 0, V0 + 0.1, E3, 4.2, V1 - 0.17);
  box({ all: M.common, t: M.coping, b: null }, 45.1, 4, 14.7, E3 - 0.08, 11.6, V1 - 0.02);
  pipe(M.unit, 46.2, 13.6, 8.7, 12.6, 0.55);
  for (const v of [1.6, 6.6]) { box({ all: M.slab, w: null, b: null }, E3 - 0.02, 0, v - 0.15, E3 + 0.06, 3.35, v + 4.15); box({ all: M.door, w: null, b: null }, E3, 0, v, E3 + 0.12, 3.2, v + 4); }

  /* ---------- on the roofs ---------- */
  /* The steel stand and ladder just east of the tower. */
  for (const e of [29, 30.3]) { beam(M.steel, [e, ROOF + 1.2, 9], [e, ROOF + 1.2, 14.4], 0.16); for (const v of [9.2, 11.8, 14.2]) beam(M.steel, [e, ROOF, v], [e, ROOF + 1.2, v], 0.14); }
  for (let v = 9.3; v < 14.4; v += 0.7) beam(M.steel, [29, ROOF + 1.2, v], [30.3, ROOF + 1.2, v], 0.08);
  box({ all: M.unit, b: null }, 29.1, ROOF + 1.28, 10.2, 30.2, ROOF + 3, 13);
  pipe(M.unit, 29.2, 7.6, ROOF, ROOF + 1.1, 0.28); pipe(M.unit, 39.4, 1.3, ROOF, ROOF + 0.8, 0.22); pipe(M.unit, 4.3, 12.2, ROOF, ROOF + 0.8, 0.22);
  pipe(M.unit, 12.7, 4.8, ROOF, ROOF + 0.7, 0.2); pipe(M.unit, 40.8, 11.6, ROOF, ROOF + 0.7, 0.2);
  box({ all: M.unit, b: null }, 41, ROOF, 8.7, 42.1, ROOF + 1, 9.5);
  /* A steel grid on the tower roof, south of the machine room. */
  for (const v of [12.3, 13.4, 14.5]) beam(M.steel, [23.6, TOWER + 0.5, v], [27.8, TOWER + 0.5, v], 0.12);
  for (const e of [23.8, 24.6]) beam(M.steel, [e, TOWER + 0.5, 12.2], [e, TOWER + 0.5, 14.6], 0.12);
  box({ all: M.unit, b: null }, 18.6, TOWER, 12.8, 20.2, TOWER + 0.9, 14);

  /* ---------- one mesh per material, turned and moved into place ---------- */
  const group = new THREE.Group(); group.name = "615 S Wabash Ave";
  for (const [m, b] of bags) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(b.nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    g.rotateY(TURN); g.translate(NW[0], 0, NW[1]);
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; group.add(mesh);
  }
  const C = SOUTH_WABASH_615_CENTRE; group.position.set((C[0] - origin[0]) * 111320 * Math.cos(origin[1] * Math.PI / 180), 0, (origin[1] - C[1]) * M_LAT);
  return group;
}
