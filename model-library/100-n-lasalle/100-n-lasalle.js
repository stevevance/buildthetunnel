/*
 * 100 North LaSalle, 100 N LaSalle St, Chicago, at the northwest corner of LaSalle and Washington, as it stands today. Exterior only.
 * A 25-story brick office building in the Gothic Revival style by Graven & Mayger, 1928 (some sources say 1929), first meant to be called the Lawyers'
 * Building. About 295 ft (90 m) to the top of its penthouse. No conversion was found.
 *
 * LaSalle (east) and Washington (south) are street fronts. The north wall is a party wall against 120 N LaSalle. The west wall faces a gap of about 3 m
 * beside a lower neighbor, and an open court fills the northwest corner of the lot.
 *
 * Measured: outline and center (OpenStreetMap way 147095666); roof levels (2022 LiDAR); rooftop layout (2025 aerial).
 * Scaled from a 2015 photo of the LaSalle front and a 2023 photo of both upper fronts, with their cameras fitted: floors, windows, piers, base; about 0.1 to
 * 0.5 m. The west wall is scaled by eye from a 2015 photo.
 * Assumed: the ground floor except the north part of LaSalle, the Washington base, the court walls, doors, the canopy's size, depths, small roof parts, aging.
 * Left out: signs, lettering, lamps, the finest ornament. Sources and licenses: 100-n-lasalle.md. 15,712 triangles, 17 materials.
 * Replaces OpenStreetMap way 147095666.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along Washington and v south
 * along LaSalle St, both from the center, and the whole model is turned half a degree to match the outline.
 */
export const NORTH_LASALLE_100_CENTRE = [-87.6327879, 41.883462];
export const NORTH_LASALLE_100_BBOX = [-87.632956, 41.883317, -87.632618, 41.883599];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6328248, 41.8835958], [-87.6328207, 41.8834733], [-87.6329529, 41.8834722], [-87.6329507, 41.8833274], [-87.6326221, 41.8833302], [-87.6326251, 41.8835967]];
/* The turn that lines the walls up with the outline, in radians. */
const TURN = 0.0095;
/* The walls round the center, and the inner corner of the open court. */
const W = -13.6, E = 13.6, N = -14.75, S = 14.8, CU = -2.95, CV = -1.2;
/* Heights: top of the base, the floor-to-floor height, the head of the first row less one floor, the windows, the main roof and the parapet. */
const BASE = 13.65, FLOOR = 3.34, HEAD = 15.16, TALL = 1.85, DECK = 81.3, PARAPET = 81.9;
/* The taller middle of the LaSalle front: its roof and its wall top. */
const ATTIC = 85.3, CROWN = 85.9;
/* Every window row's sill and head above the base: 20 floors, the first with slightly higher heads. */
const ROWS = Array.from({ length: 20 }, (_, j) => j ? [HEAD + FLOOR * j - TALL, HEAD + FLOOR * j] : [13.8, 15.62]);

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function northLaSalle100BuildingFootprints(origin = NORTH_LASALLE_100_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildNorthLaSalle100({ THREE, origin = NORTH_LASALLE_100_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Brick courses, 4 m by 4 m: base color c, spread k between bricks, then soft upright stains. */
  const bricks = (c, k, seed, wear = 1) => canvas(512, 512, (g, w, h) => {
    g.fillStyle = tone(c, -7); g.fillRect(0, 0, w, h);
    for (let r = 0; r < 64; r++) for (let i = 0; i < 20; i++) { g.fillStyle = tone(c, (hash(seed + r * 31 + i) - 0.5) * k); g.fillRect(i * 25.6 + (r % 2) * 12.8, r * 8, 24.4, 6.8); if (r % 2 && i === 19) g.fillRect(-12.8, r * 8, 24.4, 6.8); }
    for (let i = 0; i < 26; i++) { g.fillStyle = i % 3 ? "rgba(30,22,20," + 0.035 * wear + ")" : "rgba(200,180,168," + 0.04 * wear + ")"; g.fillRect(hash(seed + i) * 480, 0, 8 + hash(seed + i * 3) * 30, h); }
  });
  /* Cut trim in blocks, 4 m by 2 m, two rows with fine joints. */
  const blocks = (c, seed) => canvas(512, 256, (g, w, h) => {
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { g.fillStyle = tone(c, (hash(seed + r * 7 + i) - 0.5) * 9); g.fillRect(i * 128, r * 128, 128, 128); }
    for (let i = 0; i < 1500; i++) { g.fillStyle = i % 2 ? "rgba(30,20,18,0.12)" : "rgba(220,200,190,0.08)"; g.fillRect(hash(i + seed) * w, hash(i + seed + 0.4) * h, 3, 2); }
    g.fillStyle = "rgba(30,20,18,0.45)"; for (let r = 0; r < 2; r++) { g.fillRect(0, r * 128, w, 2); for (let i = 0; i < 4; i++) g.fillRect(i * 128 + (r % 2) * 64, r * 128, 2, 128); }
  });
  /* Eight sash windows side by side: dark frames, a rail at mid height, sky in the glass, some with blinds and a few lit. */
  const sashes = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 8; i++) {
    const x = i * 128, k = hash(i + 5) * 26, s = g.createLinearGradient(x, 0, x + 50, h); s.addColorStop(0, tone([70, 80, 88], k)); s.addColorStop(0.5, tone([98, 112, 121], k)); s.addColorStop(1, tone([62, 70, 76], k)); g.fillStyle = s; g.fillRect(x, 0, 128, h);
    if (i % 3 === 1) { g.fillStyle = "rgba(196,192,180,0.5)"; g.fillRect(x, 0, 128, 50 + hash(i + 8) * 90); } if (i === 6) { g.fillStyle = "rgba(244,214,148,0.7)"; g.fillRect(x + 26, 40, 70, 12); }
    g.fillStyle = "#2f2b2a"; g.fillRect(x, 0, 9, h); g.fillRect(x + 119, 0, 9, h); g.fillRect(x, 0, 128, 11); g.fillRect(x, h - 12, 128, 12); g.fillRect(x, 124, 128, 8);
  } });
  /* Two wide base windows, each of three lights in dark frames. */
  const triple = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 6; i++) { const x = i * w / 6, s = g.createLinearGradient(x, 0, x + 60, h); s.addColorStop(0, tone([52, 58, 62], hash(i) * 22)); s.addColorStop(1, tone([80, 90, 94], hash(i) * 22)); g.fillStyle = s; g.fillRect(x, 0, w / 6, h); if (i % 3 !== 1) { g.fillStyle = "rgba(120,150,138,0.22)"; g.fillRect(x + 90, 0, 30, h); } g.fillStyle = "#292625"; g.fillRect(x, 0, 9, h); g.fillRect(x + w / 6 - 9, 0, 9, h); g.fillRect(x, 0, w / 6, 10); g.fillRect(x, h - 12, w / 6, 12); } });
  /* Two shop windows: warm rooms behind clear glass, with a transom bar. */
  const shops = canvas(1024, 256, (g, w, h) => { for (let i = 0; i < 2; i++) { const x = i * 512, s = g.createLinearGradient(x, 0, x, h); s.addColorStop(0, tone([128, 110, 84], hash(i + 2) * 30)); s.addColorStop(0.6, "#575049"); s.addColorStop(1, "#3c3a38"); g.fillStyle = s; g.fillRect(x, 0, 512, h); g.fillStyle = "rgba(168,186,194,0.18)"; g.fillRect(x + 70, 0, 90, h); g.fillStyle = "#292625"; for (const q of [0, 164, 336, 500]) g.fillRect(x + q, 0, 12, h); g.fillRect(x, 52, 512, 9); g.fillRect(x, 0, 512, 9); g.fillRect(x, h - 20, 512, 20); } });
  /* Gothic relief: narrow pointed panels with dark hollows, four to a tile. */
  const relief = (c) => canvas(256, 256, (g, w, h) => { g.fillStyle = tone(c, 6); g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) { const x = i * 64 + 13; g.fillStyle = tone(c, -40); g.beginPath(); g.moveTo(x, 236); g.lineTo(x, 90); g.quadraticCurveTo(x + 3, 44, x + 19, 24); g.quadraticCurveTo(x + 35, 44, x + 38, 90); g.lineTo(x + 38, 236); g.fill(); g.fillStyle = tone(c, 14); g.fillRect(x + 16, 60, 6, 176); g.fillRect(x, 140, 38, 7); } });
  /* White roofing seen from above, north at the top, with seams, gray wear and darker edges, as on the 2025 aerial. */
  const roof = canvas(1024, 1024, (g, w) => {
    g.fillStyle = "#e6e5e0"; g.fillRect(0, 0, w, w); g.fillStyle = "rgba(140,140,136,0.2)"; for (let i = 1; i < 14; i++) g.fillRect(i * 73, 0, 2, w);
    for (let q = 0; q < 70; q++) { const x = hash(q) * w, y = hash(q + 0.5) * w, r = 20 + hash(q + 9) * 70, s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, "rgba(140,138,130," + (0.12 + hash(q + 4) * 0.2) + ")"); s.addColorStop(1, "rgba(160,158,150,0)"); g.fillStyle = s; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    brick: mat(bricks([126, 108, 101], 20, 3), 0xffffff, 0.92), rear: mat(bricks([138, 129, 118], 18, 90, 0.4), 0xffffff, 0.94), trim: mat(blocks([113, 92, 85], 11), 0xffffff, 0.85), relief: mat(relief([128, 110, 103]), 0xffffff, 0.88),
    sash: mat(sashes, 0xffffff, 0.5, 0.1), wide: mat(triple, 0xffffff, 0.5, 0.1), shop: mat(shops, 0xffffff, 0.5), reveal: mat(null, 0x5c4d47, 0.9), sill: mat(null, 0x8c776d, 0.88), pale: mat(null, 0xb3a094, 0.88), buff: mat(null, 0xaea48c, 0.92),
    dark: mat(null, 0x2f2c2b, 0.6, 0.15), door: mat(null, 0x6b6560, 0.65, 0.15), roof: mat(roof, 0xffffff, 0.95), cap: mat(null, 0xc9c7c0, 0.88), unit: mat(null, 0xaeb2b1, 0.8, 0.1), rust: mat(null, 0x8a5a3a, 0.92),
  };

  /* ---------- drawing helpers ---------- */
  /* Everything is collected per material as triangles, then made into one mesh each. */
  const heap = {};
  /* A flat, convex face, its corners counterclockwise seen from outside; uv is optional, one per corner. */
  const face = (m, P, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] }, [a, b] = P, c = P[P.length - 1], p = b.map((v, i) => v - a[i]), q = c.map((v, i) => v - a[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { h.pos.push(...P[j]); h.nor.push(...n); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* A wall line from a to b in plan, left to right seen from outside. at(s, y, d) is the point s metres along, y up and d out from the wall. */
  const seg = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { L, at: (s, y, d = 0) => [a[0] + t[0] * s - t[1] * d, y, a[1] + t[1] * s + t[0] * d] }; };
  /* The size of one picture in metres, for materials that repeat. */
  const TILE = { brick: [4, 4], rear: [4, 4], trim: [4, 2], relief: [1.6, 1.9] };
  /* An upright rectangle on a wall line, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv = null) => { if (s1 - s0 < 1e-4 || y1 - y0 < 1e-4) return; const [w, h] = TILE[m] ?? [1, 1]; face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]); };
  /* A box on a wall line, from d0 to d1 out. sides picks f(ront), l(eft), r(ight), t(op), b(ottom), k (back). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, sides = "flrtb") => {
    const p = F.at, [w, h] = TILE[m] ?? [1, 1], side = [[d0 / w, y0 / h], [d1 / w, y0 / h], [d1 / w, y1 / h], [d0 / w, y1 / h]], flip = [side[1], side[0], side[3], side[2]]; if (sides.includes("f")) rect(F, m, s0, s1, y0, y1, d1);
    if (sides.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], side); if (sides.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], flip);
    if (sides.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)]); if (sides.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)]);
    if (sides.includes("k")) face(m, [p(s1, y0, d0), p(s0, y0, d0), p(s0, y1, d0), p(s1, y1, d0)], [[0, 0], [(s1 - s0) / w, 0], [(s1 - s0) / w, (y1 - y0) / h], [0, (y1 - y0) / h]]);
  };
  /* A level rectangle that takes its part of the roof picture. */
  const deck = (u0, u1, v0, v1, y) => { const U = (u) => (u - W) / 27.2, V = (v) => (S - v) / 29.6; face("roof", [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], [[U(u0), V(v1)], [U(u1), V(v1)], [U(u1), V(v0)], [U(u0), V(v0)]]); };
  const flat = (m, u0, u1, v0, v1, y) => face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]]);
  /* A plain block: four walls and a top. */
  const block = (m, u0, u1, v0, v1, y0, y1, top = m) => { for (const F of [seg([u0, v1], [u1, v1]), seg([u1, v1], [u1, v0]), seg([u1, v0], [u0, v0]), seg([u0, v0], [u0, v1])]) rect(F, m, 0, F.L, y0, y1); if (top === "roof") deck(u0, u1, v0, v1, y1); else flat(top, u0, u1, v0, v1, y1); };

  /* ---------- walls with windows ---------- */
  let pick = 0;
  /* The part of a strip picture for one window out of n. */
  const one = (n) => { const q = Math.floor(hash(++pick) * n) / n; return [[q, 0], [q + 1 / n, 0], [q + 1 / n, 1], [q, 1]]; };
  /*
   * A flat stretch of wall from s0 to s1 and y0 to y1, d out, with a window at every crossing of cols [from, to] and rows [sill, head, options].
   * Options: glass, the picture strip; arch, a pointed head; fill, the material of the wall between this row and the one below; skip, column numbers to leave out.
   */
  const COUNT = { sash: 8, wide: 2, shop: 2 };
  const wall = (F, m, s0, s1, y0, y1, d, cols, rows, { deep = 0.24, sill = 0 } = {}) => {
    const p = F.at, D = d - deep; let s = s0;
    for (const [a, b] of cols) { rect(F, m, s, a, y0, y1, d); s = b; } rect(F, m, s, s1, y0, y1, d);
    cols.forEach(([a, b], i) => {
      let y = y0;
      for (const [lo, hi, o = {}] of rows) {
        if (o.skip?.includes(i)) continue;
        const g = o.glass ?? "sash"; rect(F, o.fill ?? m, a, b, y, lo, d); y = hi; rect(F, g, a, b, lo, hi, D, one(COUNT[g]));
        face("reveal", [p(a, lo, d), p(a, lo, D), p(a, hi, D), p(a, hi, d)]); face("reveal", [p(b, lo, D), p(b, lo, d), p(b, hi, d), p(b, hi, D)]); face("reveal", [p(a, hi, D), p(b, hi, D), p(b, hi, d), p(a, hi, d)]); face("sill", [p(a, lo, d), p(b, lo, d), p(b, lo, D), p(a, lo, D)]);
        if (sill) box(F, "sill", a - 0.08, b + 0.08, lo - 0.14, lo - 0.01, d, d + sill, "flrtb");
        /* The two corners of a pointed arch, standing just in front of the glass. */
        if (o.arch) { const r = (b - a) / 2, h = 0.7, rise = (t) => hi - h + h * Math.sin(t * Math.PI / 2) ** 0.8, e = d - 0.05;
          for (let k = 0; k < 5; k++) { const [t0, t1] = [k / 5, (k + 1) / 5], [y2, y3] = [rise(t0), rise(t1)], last = k === 4;
            face(m, [p(a + t0 * r, hi, e), p(a + t0 * r, y2, e), p(a + t1 * r, y3, e), ...(last ? [] : [p(a + t1 * r, hi, e)])]);
            face(m, [p(b - t0 * r, hi, e), ...(last ? [] : [p(b - t1 * r, hi, e)]), p(b - t1 * r, y3, e), p(b - t0 * r, y2, e)]); } }
      }
      rect(F, m, a, b, y, y1, d);
    });
  };

  /* ---------- the two street fronts ---------- */
  /*
   * One front. e, w, g: the end pair's margin, window width and gap. bay2: its two windows. z: where the end field, the second bay and the pier before the
   * middle bay stop. attic: whether the middle rises a story higher. portal: whether the middle bay has the tall dark entrance.
   */
  const front = (F, { e, w, g, bay2, z, attic, portal }) => {
    const L = F.L, C = L / 2, STEP = 0.2, MIDWAY = -0.22, BACK = -0.45, REAR = -0.85, flip = (c) => c.map(([a, b]) => [L - b, L - a]).reverse(), T = attic ? CROWN : PARAPET;
    const pair = [[e, e + w], [e + w + g, e + 2 * w + g]], mid = [-2.07, 0, 2.07].map((q) => [C + q - 0.5, C + q + 0.5]);
    const top = ROWS.map(([a, b], j) => [a, b, j === 1 ? { fill: "relief" } : j === 19 ? { arch: true, fill: "relief" } : {}]); if (attic) top.push([80.35, 82.15]);
    /* The end fields: flat wall with single windows on projecting sills, and relief above the top pair. */
    for (const [s0, s1, c] of [[0, z[0], pair], [L - z[0], L, flip(pair)]]) {
      wall(F, "brick", s0, s1, BASE, PARAPET, 0, c, ROWS, { sill: 0.09 });
      for (const [a, b] of c) { box(F, "relief", a - 0.1, b + 0.1, 79.1, 80.9, 0, 0.07, "flrtb"); for (const s of [a - 0.12, (a + b) / 2, b + 0.12]) box(F, "brick", s - 0.07, s + 0.07, 79, 82.5, 0.07, 0.17, "flrtbk"); }
      /* The field's edge beside the first set-back bay. */
      box(F, "brick", s0, s1, BASE, PARAPET, MIDWAY, 0, s0 ? "l" : "r");
      /* The parapet: a low wall with raised blocks. */
      box(F, "brick", s0, s1, DECK, PARAPET, -0.5, 0, "tk"); const o = s0 ? L - e - w - g / 2 : e + w + g / 2;
      box(F, "brick", o - 0.75, o + 0.75, PARAPET, 82.6, -0.45, -0.02, "flrtk"); const h = s0 ? [L - z[0], L - z[0] + 0.95] : [z[0] - 0.95, z[0]]; box(F, "brick", ...h, PARAPET, 83.5, -0.5, 0.03, "flrtkb");
    }
    /* The three bays between them, set back, with a small step at each side and slim piers between the windows. */
    const bays = [[z[0], z[1], bay2], [z[2], L - z[2], mid], [L - z[1], L - z[0], flip(bay2)]];
    for (const [s0, s1, c] of bays) {
      const a = s0 + STEP, b = s1 - STEP; wall(F, "brick", a, b, BASE, T, BACK, c, top, { deep: 0.2 });
      for (const [q0, q1, k] of [[s0, a, "r"], [b, s1, "l"]]) box(F, "brick", q0, q1, BASE, T, BACK, MIDWAY, "f" + k);
      box(F, "brick", s0, s1, attic ? ATTIC : DECK, T, REAR, BACK, "tk"); box(F, "brick", s0, a, T - 0.05, T, BACK, MIDWAY, "t"); box(F, "brick", b, s1, T - 0.05, T, BACK, MIDWAY, "t");
      /* Slim piers up past the parapet, and relief panels above the last windows. */
      for (let i = 0; i < c.length - 1; i++) { const q = (c[i][1] + c[i + 1][0]) / 2, r = (c[i + 1][0] - c[i][1]) / 2 - 0.14; box(F, "brick", q - r, q + r, BASE, T + 1, BACK, -0.14, "flrt"); box(F, "brick", q - r, q + r, T, T + 1, REAR, BACK, "lrtk"); }
      const y = attic ? 82.6 : 79.1;
      for (const [x0, x1] of c) {
        box(F, "relief", x0 - 0.04, x1 + 0.04, y, y + 2.2, BACK, BACK + 0.08, "flrtb"); box(F, "brick", (x0 + x1) / 2 - 0.07, (x0 + x1) / 2 + 0.07, y, T + 0.45, BACK + 0.08, BACK + 0.18, "flrtbk");
        /* The canopied panel under the second row, with its pale knob. */
        box(F, "relief", x0 + 0.12, x1 - 0.12, 15.75, 16.6, BACK, BACK + 0.12, "flrtb"); box(F, "pale", x0 + 0.06, x1 - 0.06, 16.6, 16.72, BACK, BACK + 0.2);
      }
      for (let i = 0; i < c.length - 1; i++) { const q = (c[i][1] + c[i + 1][0]) / 2; box(F, "pale", q - 0.2, q + 0.2, 17.6, 17.85, -0.14, 0.02); box(F, "pale", q - 0.11, q + 0.11, 17.85, 18.15, -0.14, -0.04, "flrt"); }
    }
    /* The broad piers beside the middle bay, rising above the parapet with a smaller block on top. */
    for (const [s0, s1] of [[z[1], z[2]], [L - z[2], L - z[1]]]) {
      rect(F, "brick", s0, s1, BASE, T + 1.4, 0); box(F, "brick", s0, s1, BASE, T + 1.4, MIDWAY, 0, "lr"); box(F, "brick", s0, s1, T, T + 1.4, -0.5, MIDWAY, "lr"); box(F, "brick", s0, s1, attic ? ATTIC : DECK, T + 1.4, -0.5, 0, "tk");
      box(F, "brick", s0 + 0.2, s1 - 0.2, T + 1.4, T + 1.8, -0.42, -0.08, "flrtk"); box(F, "relief", s0 + 0.15, s1 - 0.15, T - 2.4, T - 0.2, 0, 0.06, "flrtb");
    }
    if (attic) for (const s of [z[0], L - z[0]]) { const k = s < C ? 1 : -1, [a, b] = k > 0 ? [s, s + 0.9] : [s - 0.9, s]; box(F, "brick", a, b, T, T + 1.3, -0.5, -0.12, "flrtkb"); }

    /* The base. Openings run up in three levels: shops, second floor, third floor; relief panels sit under the third-floor windows. */
    const wideRows = [[0.4, 4.2, { glass: "shop" }], [5.25, 7.35, { glass: "wide" }], [9.8, 11.75, { glass: "wide" }]], P = [e, e + 2 * w + g], Q = [bay2[0][0] - 0.05, bay2[1][1] + 0.05], c = [P, Q, ...flip([P, Q])];
    const m0 = z[2] - 0.1, m1 = L - m0;
    wall(F, "trim", 0, m0, 0, 12.2, 0, [P, Q], wideRows, { deep: 0.35 }); wall(F, "trim", m1, L, 0, 12.2, 0, flip([P, Q]), wideRows, { deep: 0.35 });
    if (portal) {
      /* The tall dark entrance: glass between bronze-dark uprights, doors below, under the three third-floor windows. */
      wall(F, "trim", m0, m1, 8.6, 12.2, 0, mid, [[9.8, 11.75]], { deep: 0.35 }); const p = F.at, D = -0.7;
      face("dark", [p(m0, 0, 0), p(m0, 0, D), p(m0, 8.6, D), p(m0, 8.6, 0)]); face("dark", [p(m1, 0, D), p(m1, 0, 0), p(m1, 8.6, 0), p(m1, 8.6, D)]); face("dark", [p(m0, 8.6, D), p(m1, 8.6, D), p(m1, 8.6, 0), p(m0, 8.6, 0)]);
      rect(F, "shop", m0, m1, 0, 2.6, D, one(2)); rect(F, "dark", m0, m1, 2.6, 4.6, D); rect(F, "wide", m0, m1, 4.6, 8.6, D, one(2));
      for (let i = 0; i <= 4; i++) { const q = m0 + 0.1 + (m1 - m0 - 0.2) * i / 4; box(F, "dark", q - 0.1, q + 0.1, 0, 8.6, D, D + 0.25, "flr"); } for (const y of [2.55, 4.5, 6.6]) box(F, "door", m0, m1, y, y + 0.14, D, D + 0.18, "ftb");
      for (let i = 0; i < 4; i++) { const q = m0 + 0.1 + (m1 - m0 - 0.2) * (i + 0.5) / 4; box(F, "door", q - 0.04, q + 0.04, 0, 2.55, D, D + 0.12, "flr"); }
    } else { wall(F, "trim", m0, m1, 0, 12.2, 0, [[mid[0][0], mid[2][1]]], wideRows, { deep: 0.35 }); }
    for (const [a, b] of portal ? c : [...c, [mid[0][0], mid[2][1]]]) { box(F, "relief", a, b, 8.75, 9.6, 0, 0.06, "flrtb"); box(F, "sill", a - 0.08, b + 0.08, 9.66, 9.79, 0, 0.1); box(F, "dark", a, b, 4.32, 5.08, 0, 0.06, "flrtb"); }
    /* The projecting band over the base with its pale sloped top. */
    box(F, "trim", 0, L, 12.2, 13.45, 0, 0.1, "flrb"); face("pale", [F.at(0, 13.45, 0.1), F.at(L, 13.45, 0.1), F.at(L, BASE, 0), F.at(0, BASE, 0)]); face("pale", [F.at(0, 13.45, 0), F.at(0, 13.45, 0.1), F.at(0, BASE, 0)]); face("pale", [F.at(L, 13.45, 0.1), F.at(L, 13.45, 0), F.at(L, BASE, 0)]);
    /* The recessed bays leave a narrow ledge on top of the base. */
    face("sill", [F.at(0, BASE - 0.01, 0), F.at(L, BASE - 0.01, 0), F.at(L, BASE - 0.01, -0.6), F.at(0, BASE - 0.01, -0.6)]);
  };
  /* LaSalle St, counted from Washington; Washington St, counted from the west. */
  front(seg([E, S], [E, N]), { e: 1.65, w: 1.32, g: 0.56, bay2: [[6.75, 7.85], [8.7, 9.8]], z: [5.75, 10.45, 11.6], attic: true, portal: true });
  const south = seg([W, S], [E, S]);
  front(south, { e: 1.4, w: 1.3, g: 0.54, bay2: [[5.95, 7.05], [7.9, 9.0]], z: [5.25, 9.55, 10.45], attic: false, portal: false });
  /* A flat canopy over a Washington St door. */
  box(south, "dark", 11.9, 15.3, 4.3, 4.62, 0.06, 1.05); 

  /* ---------- the plain walls ---------- */
  /* Gray-brown brick with a buff band over each row of windows. top is the wall's top; the parapet behind it is 0.4 m thick. */
  const plain = (F, cols, rows, top) => { wall(F, "rear", 0, F.L, 0, top, 0, cols, rows, { sill: 0.05 }); if (cols.length) for (const [, hi] of rows) box(F, "buff", 0, F.L, hi + 0.4, hi + 0.72, 0, 0.05, "flrtb"); box(F, "rear", 0, F.L, DECK, top, -0.4, 0, "k"); box(F, "cap", 0, F.L, top, top + 0.08, -0.42, 0.04, "flrtk"); };
  /* West: a single window, then a pair near Washington St; the pair stops a floor below the single one. The buff strip marks the corner. */
  const west = seg([W, CV], [W, S]), q = west.L;
  plain(west, [[2, 3.2], [q - 8.5, q - 7.3], [q - 4.4, q - 3.1], [q - 2.6, q - 1.3]], ROWS.map(([a, b], j) => [a, b, j === 19 ? { skip: [2, 3] } : {}]), PARAPET);
  box(west, "buff", q - 0.95, q - 0.001, 0, PARAPET - 0.02, 0, 0.09, "flt");
  /* The court's two walls, then the blind north wall against 120 N LaSalle. */
  plain(seg([CU, CV], [W, CV]), [[1.2, 2.4], [4.2, 5.4], [7.6, 8.8]], ROWS, PARAPET); plain(seg([CU, N], [CU, CV]), [[1.6, 2.8], [4.4, 5.6], [7.2, 8.4], [10, 11.2]], ROWS, PARAPET); plain(seg([E, N], [CU, N]), [], [], PARAPET);

  /* ---------- the roof ---------- */
  /* The main roof stops at the taller part, so it doesn't show through that part's windows. */
  const A0 = 8.95, B0 = N + 5.75, B1 = S - 5.75;
  deck(W + 0.4, A0, CV + 0.4, B1, DECK); deck(W + 0.4, E - 0.5, B1, S - 0.5, DECK); deck(CU + 0.4, A0, B0, CV + 0.4, DECK); deck(CU + 0.4, E - 0.5, N + 0.4, B0, DECK);
  /* The taller part behind the middle of the LaSalle front: its three plain sides, a low rim and a white roof. */
  {
    const u0 = A0, v0 = B0, v1 = B1, R = 0.35;
    for (const F of [seg([E, v0], [u0, v0]), seg([u0, v0], [u0, v1]), seg([u0, v1], [E, v1])]) { rect(F, "brick", 0, F.L, DECK, ATTIC + 0.4); box(F, "brick", 0, F.L, ATTIC, ATTIC + 0.4, -R, 0, "tk"); }
    deck(u0 + R, E - 0.5, v0 + R, v1 - R, ATTIC);
  }
  /* A roof block with a thin pale edge. */
  const house = (u0, u1, v0, v1, y0, y1) => { block("rear", u0, u1, v0, v1, y0, y1, "roof"); for (const F of [seg([u0, v1], [u1, v1]), seg([u1, v1], [u1, v0]), seg([u1, v0], [u0, v0]), seg([u0, v0], [u0, v1])]) box(F, "cap", -0.06, F.L + 0.06, y1 - 0.22, y1 + 0.14, -0.2, 0.06, "flrtbk"); };
  /* The penthouse in two parts round the court's corner, the tall box on it, and the low block along the west edge. */
  house(-2.5, 8.3, -3.9, 4.6, DECK, 88.2); house(-8.6, -2.56, CV + 0.46, 4.54, DECK, 88.05); house(-2.2, 0.6, -3.5, 0.9, 88.2, 90.2); house(W + 0.45, -8.72, CV + 0.5, 9.4, DECK, 83.2);
  /* Doors and vents on the penthouse's south side. */
  const F1 = seg([-2.5, 4.6], [8.3, 4.6]); box(F1, "door", 1.2, 2.2, DECK, 83.4, 0, 0.06, "flrt"); for (const s of [4, 6.4, 8.8]) box(F1, "dark", s, s + 1.3, 84.6, 85.8, 0, 0.06, "flrtb");
  /* Rusty pipes at the west block's north end, ducts and units on the north wing, and small vents. */
  for (const [u, v] of [[-12.4, 0.2], [-11.5, 0.2], [-10.4, 0.4]]) block("rust", u, u + 0.45, v, v + 0.45, 83.2, 85.1); block("rust", -12.5, -9.8, 0.75, 1, 83.2, 84.2);
  for (const [a, b, c, d] of [[0.4, 1.1, -12.2, -7.4], [1.1, 5.6, -12.2, -11.5], [4.9, 5.6, -11.5, -8.2], [2.4, 4.2, -10.2, -8.6]]) block("unit", a, b, c, d, DECK, 82.4);
  for (const [a, b, c, d] of [[-1.6, 0.6, -6.4, -4.8], [2, 4.2, -6.3, -4.9], [5.4, 6.9, -6.2, -4.9]]) block("unit", a, b, c, d, DECK, 83);
  for (const [u, v] of [[-5.5, 7.6], [0.8, 7.9], [3.2, 9.2], [-3, 11.2], [6.2, 7]]) block("unit", u, u + 0.5, v, v + 0.5, DECK, 82); block("unit", -6.8, -4.9, 1.6, 3.4, 88.05, 88.9); block("unit", 4.4, 6.4, 0.4, 1.6, 88.2, 88.9);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "100 North LaSalle, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to match the outline and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = NORTH_LASALLE_100_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
