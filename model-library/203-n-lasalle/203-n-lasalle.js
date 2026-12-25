/*
 * 203 North LaSalle (The Concourse at 203, built as the Loop Transportation Center), Chicago, as it stands today. Exterior only.
 * An office tower over a parking garage, finished in 1985 or 1986 (sources differ), designed by Adrian Smith of Skidmore, Owings & Merrill. It fills the block
 * front on Lake St from LaSalle to Clark. Its ends step down in terraces with sloped glass, and a sloped glass atrium runs down the middle toward Clark.
 *
 * Fronts: LaSalle (west), Lake (south), Clark (east). The north wall faces an alley. There are no party walls.
 *
 * Measured: outline (OpenStreetMap way 145208577); roofs 98.8 m, middle 105.1 m, seven Clark terraces from 98.8 to 75.4 m, three LaSalle
 * levels, both sloped skylights (2022 LiDAR); roof layout (2025 aerial). The steps give an office floor of 3.91 m.
 * Scaled from a 2019 photo of the Lake St front: overhang at about 11.5 m, stone bands, garage slots, round columns about 4.6 m apart.
 * Assumed: the LaSalle and Clark walls below the terraces, the alley wall, window height on the office floors, where the garage floors end
 * (40 m), the walls behind the columns. No open photo shows these.
 * Left out: lettering, signs, the Loop elevated structure and station on Lake St.
 * Sources and licenses: 203-n-lasalle.md. About 7,300 triangles, 17 materials. Replaces OpenStreetMap way 145208577.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk. Inside the builder, u runs east and v south from the building's center.
 */
export const NORTH_LASALLE_203_CENTRE = [-87.631699,41.8860608];
export const NORTH_LASALLE_203_BBOX = [-87.632258,41.885852,-87.631144,41.886271];   // west, south, east, north

const M_LAT = 111070;
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6322525,41.8862642],[-87.6316096,41.8862663],[-87.6311489,41.8862678],[-87.6311491,41.8862523],[-87.6311494,41.8862316],[-87.6311497,41.8862148],[-87.6311488,41.8861296],[-87.6311488,41.886113],[-87.6311488,41.8860131],[-87.6311487,41.8859727],[-87.6311481,41.8859147],[-87.6311474,41.8858566],[-87.6313097,41.8858576],[-87.6314175,41.885858],[-87.6314732,41.8858584],[-87.6315287,41.8858589],[-87.6315897,41.8858591],[-87.6316161,41.885859],[-87.6316426,41.885859],[-87.6317064,41.8858589],[-87.6318706,41.8858577],[-87.6318907,41.8858576],[-87.6319102,41.8858575],[-87.6322448,41.8858551],[-87.6322455,41.8858862],[-87.6322493,41.8860572],[-87.6322503,41.886129],[-87.6322551,41.886209],[-87.6322538,41.8862276],[-87.6322525,41.8862449]];
/* Half length, half width, half width of the middle block, bay. */
const HU = 45.7, HV = 22.8, MV = 8, BAY = 4.57;
/* Main roof, office floor height, underside of the overhang, middle roof, number of office floors and garage floors. */
const TOP = 98.8, FLOOR = 3.91, BASE = 11.5, MID = 105.1, OFFICE = 15, GARAGE = 8;
const SPLIT = TOP - OFFICE * FLOOR, DECK = (SPLIT - BASE) / GARAGE;
/* How far each of the top floors reaches at its roof: toward Clark and toward LaSalle. Sloped glass covers one metre more. */
const EAST = [0, 1, 2, 3, 4, 5, 6].map((k) => 17.9 + 4.4667 * k), WEST = [-35.5, -40.1, -44.7];

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function northLaSalle203BuildingFootprints(origin = NORTH_LASALLE_203_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildNorthLaSalle203({ THREE, origin = NORTH_LASALLE_203_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Fine speckle in two shades. */
  const speck = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? "rgba(80,70,58," + a + ")" : "rgba(255,255,255," + a + ")"; g.fillRect(hash(i) * w, hash(i + 0.4) * h, 3, 3); } };
  /* Glass in cols by rows panes with frames; spandrel is the share of each pane, from the bottom, that is opaque. */
  const panes = (cols, rows, base, frame, spandrel = 0) => canvas(1024, 512, (g, W, H) => {
    const w = W / cols, h = H / rows;
    for (let n = 0; n < cols * rows; n++) {
      const x = (n % cols) * w, y = Math.floor(n / cols) * h, t = (hash(n + base[0]) - 0.5) * 22, s = g.createLinearGradient(x, y, x + w * 0.5, y + h);
      s.addColorStop(0, tone(base, t + 16)); s.addColorStop(0.6, tone(base, t - 6)); s.addColorStop(1, tone(base, t + 4)); g.fillStyle = s; g.fillRect(x, y, w, h);
      if (hash(n + 7) > 0.72) { g.fillStyle = "rgba(214,214,200,0.22)"; g.fillRect(x, y, w, h * (0.2 + hash(n + 70) * 0.35)); }
      if (spandrel) { g.fillStyle = tone(base, -20); g.fillRect(x, y + h * (1 - spandrel), w, h * spandrel); g.fillStyle = frame; g.fillRect(x, y + h * (1 - spandrel) - 3, w, 6); }
      g.fillStyle = frame; g.fillRect(x, y, 5, h); g.fillRect(x, y + h - 5, w, 5);
    }
  });
  /* One bay of smooth stone-colored panels: a joint at the edge, soft shading and faint streaks. */
  const stone = canvas(512, 256, (g, w, h) => { g.fillStyle = "#cdc4b6"; g.fillRect(0, 0, w, h); speck(g, w, h, 700, 0.035); for (let i = 0; i < 10; i++) { g.fillStyle = "rgba(92,82,68,0.03)"; g.fillRect(hash(i + 3) * w, 0, 6 + hash(i) * 26, h); } g.fillStyle = "rgba(84,76,66,0.55)"; g.fillRect(0, 0, 4, h); });
  /* Roof pavers with a faint grid and stains. */
  const roofing = canvas(512, 512, (g, w, h) => { g.fillStyle = "#c3b9a6"; g.fillRect(0, 0, w, h); speck(g, w, h, 1800, 0.06); for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(100,90,72,0.05)"; g.beginPath(); g.arc(hash(i + 2) * w, hash(i + 50) * h, 20 + hash(i) * 44, 0, 7); g.fill(); } g.fillStyle = "rgba(120,110,92,0.22)"; for (let i = 0; i < 8; i++) { g.fillRect(i * 64, 0, 2, h); g.fillRect(0, i * 64, w, 2); } });
  /* A round fan on top of a cooling tower cell. */
  const fan = canvas(256, 256, (g, w) => { const c = w / 2; g.fillStyle = "#dfe0dc"; g.fillRect(0, 0, w, w); g.fillStyle = "#50585c"; g.beginPath(); g.arc(c, c, 118, 0, 7); g.fill(); g.strokeStyle = "#cfd3d4"; g.lineWidth = 15; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(c + 22 * Math.cos(a), c + 22 * Math.sin(a)); g.lineTo(c + 110 * Math.cos(a + 0.12), c + 110 * Math.sin(a + 0.12)); g.stroke(); } g.fillStyle = "#a4aaac"; g.beginPath(); g.arc(c, c, 26, 0, 7); g.fill(); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    stone: mat(stone, 0xffffff, 0.85), window: mat(panes(8, 4, [70, 80, 84], "#4a4a47"), 0xffffff, 0.5, 0.15), blue: mat(panes(8, 2, [92, 122, 138], "#a9b6ba", 0.3), 0xffffff, 0.5, 0.15), teal: mat(panes(8, 2, [78, 122, 112], "#b4c8c0", 0.24), 0xffffff, 0.5, 0.15), sky: mat(null, 0x4b7a6e, 0.5, 0.15), skyBlue: mat(null, 0x4a6c80, 0.5, 0.15),
    rib: mat(null, 0xc9d3cd, 0.65, 0.1), slot: mat(null, 0x2b2a28, 0.95), column: mat(null, 0xb5aca0, 0.88), soffit: mat(null, 0x8f887d, 0.95), shop: mat(panes(6, 1, [84, 92, 92], "#c8c4bb"), 0xffffff, 0.55, 0.1), roof: mat(roofing, 0xffffff, 0.95), cap: mat(null, 0xe0dacd, 0.85),
    unit: mat(null, 0xdcddd8, 0.8, 0.1), fan: mat(fan, 0xffffff, 0.8, 0.1), rust: mat(null, 0x7d6248, 0.9), door: mat(null, 0x6d706e, 0.75, 0.15),
  };

  /* ---------- drawing helpers ---------- */
  /* Everything is collected per material as triangles, then made into one mesh each. */
  const heap = {};
  /* The size of one picture in metres, for materials that repeat. */
  const TILE = { stone: [BAY, 2.4], blue: [BAY * 8 / 3, FLOOR * 2], teal: [BAY * 8 / 3, FLOOR * 2], shop: [BAY * 2, 4.4], roof: [9, 9], window: [BAY * 8 / 3, 1] };
  /* A flat, convex face, its corners counterclockwise seen from outside; uv is optional, one per corner. */
  const face = (m, P, uv) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] }, [a, b] = P, c = P[P.length - 1], p = b.map((v, i) => v - a[i]), q = c.map((v, i) => v - a[i]);
    let n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const l = Math.hypot(...n) || 1; n = n.map((v) => v / l);
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, i, i + 1]) { h.pos.push(...P[j]); h.nor.push(...n); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /*
   * The four walls as lines: at(u or v, y, d) is a point along the wall, d metres out from the building's face.
   * Positions along a wall use the building's own u or v; dir says which way is left to right seen from outside.
   */
  const WALL = {
    s: { dir: 1, at: (p, y, d = 0) => [p, y, HV + d] }, n: { dir: -1, at: (p, y, d = 0) => [p, y, -HV - d] },
    e: { dir: -1, at: (p, y, d = 0) => [HU + d, y, p] }, w: { dir: 1, at: (p, y, d = 0) => [-HU - d, y, p] },
  };
  const uvOf = (m, p, y) => { const [w, h] = TILE[m] ?? [1, 1]; return [(p + HU) / w, (y - TOP) / h]; };
  /* An upright shape on a wall, given as (position, height) corners counterclockwise for a left-to-right wall. */
  const poly = (W, m, pts, d = 0, uv) => { const P = pts.map(([p, y]) => W.at(p, y, d)), t = uv ?? pts.map(([p, y]) => uvOf(m, p * W.dir, y)); W.dir > 0 ? face(m, P, t) : face(m, P.reverse(), [...t].reverse()); };
  const rect = (W, m, a, b, y0, y1, d = 0, uv) => poly(W, m, [[a, y0], [b, y0], [b, y1], [a, y1]], d, uv);
  /* A stone band on a wall: its front at depth 0, with top, underside and ends reaching 0.3 m back to the glass. */
  const band = (W, a, b, y0, y1, m = "stone", front = 0, back = -0.3, ends = true) => {
    rect(W, m, a, b, y0, y1, front); const q = W.at, f = (P) => face(m, W.dir > 0 ? P : P.reverse());
    f([q(a, y1, front), q(b, y1, front), q(b, y1, back), q(a, y1, back)]); f([q(a, y0, back), q(b, y0, back), q(b, y0, front), q(a, y0, front)]);
    if (ends) { f([q(a, y0, back), q(a, y0, front), q(a, y1, front), q(a, y1, back)]); f([q(b, y0, front), q(b, y0, back), q(b, y1, back), q(b, y1, front)]); }
  };
  /* A row of windows between two bands. Each row takes a different strip of the glass picture. */
  let row = 0;
  const ribbon = (W, a, b, y0, y1) => { const r = (row++ % 4) / 4, w = TILE.window[0], s = Math.floor(hash(row) * 8) / 8; rect(W, "window", a, b, y0, y1, -0.3, [[a, r], [b, r], [b, r + 0.25], [a, r + 0.25]].map(([p, v]) => [(p * W.dir + HU) / w + s, v])); };
  /* A level rectangle seen from above (or below), and a block with six sides, less the ones named in skip: e, w, n, s, t(op), b(ottom). */
  const flat = (m, u0, u1, v0, v1, y, uv) => face(m, [[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], uv ?? [[u0, -v1], [u1, -v1], [u1, -v0], [u0, -v0]].map(([a, b]) => { const [w, h] = TILE[m] ?? [1, 1]; return [a / w, b / h]; }));
  const under = (m, u0, u1, v0, v1, y) => face(m, [[u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1]]);
  const cub = (m, u0, u1, v0, v1, y0, y1, skip = "b") => {
    const t = (a, b) => [[a, y0], [b, y0], [b, y1], [a, y1]].map(([p, y]) => uvOf(m, p, y));
    if (!skip.includes("s")) face(m, [[u0, y0, v1], [u1, y0, v1], [u1, y1, v1], [u0, y1, v1]], t(u0, u1)); if (!skip.includes("n")) face(m, [[u1, y0, v0], [u0, y0, v0], [u0, y1, v0], [u1, y1, v0]], t(-u1, -u0));
    if (!skip.includes("e")) face(m, [[u1, y0, v1], [u1, y0, v0], [u1, y1, v0], [u1, y1, v1]], t(-v1, -v0)); if (!skip.includes("w")) face(m, [[u0, y0, v0], [u0, y0, v1], [u0, y1, v1], [u0, y1, v0]], t(v0, v1));
    if (!skip.includes("t")) flat(m, u0, u1, v0, v1, y1); if (!skip.includes("b")) under(m, u0, u1, v0, v1, y0);
  };
  /* Sloped glass from (ua, ya) to (ub, yb), ua west of ub, across v0 to v1, with raised ribs: down the slope every stepV metres and across it every stepS. */
  const slope = (m, ua, ya, ub, yb, v0, v1, stepV, stepS, r = 0.05) => {
    const L = Math.hypot(ub - ua, yb - ya), t = [(ub - ua) / L, (yb - ya) / L], n = [-t[1], t[0]], at = (s, v, d) => [ua + t[0] * s + n[0] * d, ya + t[1] * s + n[1] * d, v];
    const slab = (mm, s0, s1, a, b, d) => face(mm, [at(s0, b, d), at(s1, b, d), at(s1, a, d), at(s0, a, d)]);
    slab(m, 0, L, v0, v1, 0); const nv = Math.round((v1 - v0) / stepV), ns = Math.max(1, Math.round(L / stepS));
    for (let i = 0; i <= nv; i++) { const v = v0 + 0.06 + (v1 - v0 - 0.12) * i / nv; slab("rib", 0, L, v - r, v + r, 0.12); for (const [q, w] of [[v - r, -1], [v + r, 1]]) { const P = [at(0, q, 0), at(L, q, 0), at(L, q, 0.12), at(0, q, 0.12)]; face("rib", w > 0 ? P : P.reverse()); } }
    for (let i = 0; i <= ns; i++) { const s = r + (L - 2 * r) * i / ns; slab("rib", s - r, s + r, v0, v1, 0.07); }
  };

  /* ---------- the two long walls, floor by floor ---------- */
  for (const W of [WALL.s, WALL.n]) {
    for (let i = 0; i < OFFICE; i++) {
      const y1 = TOP - i * FLOOR, y0 = y1 - FLOOR, a = i < 3 ? WEST[i] : -HU, b = i < 7 ? EAST[i] : HU, ga = i < 3 ? a : a + 0.3, gb = i < 7 ? b : b - 0.3;
      /* The band runs from this floor's sill down to the floor below's window heads, and the ribbon above it. */
      band(W, a, b, y0, y0 + 0.95); ribbon(W, ga, gb, y0 + 0.95, y1 - 0.85); band(W, a, b, y1 - 0.85, y1);
      /* The small triangles beside the sloped glass. */
      if (i < 3) poly(W, "stone", W.dir > 0 ? [[a - 1, y0], [a, y0], [a, y1]] : [[a - 1, y0], [a, y0], [a, y1]]);
      if (i < 7) poly(W, "stone", [[b, y0], [b + 1, y0], [b, y1]]);
    }
    /* Garage floors: a tall band, an open slot, a thin band, then a ribbon of glass. The end bays have no slot. */
    for (let i = 0; i < GARAGE; i++) {
      const y = BASE + i * DECK, a = -HU + BAY, b = HU - BAY;
      band(W, -HU, a, y, y + 2.35, "stone", 0, -0.3); band(W, b, HU, y, y + 2.35, "stone", 0, -0.3);
      band(W, a, b, y, y + 1.65, "stone", 0, -0.6, false); rect(W, "slot", a, b, y + 1.65, y + 1.98, -0.6); band(W, a, b, y + 1.98, y + 2.35, "stone", 0, -0.6, false);
      ribbon(W, -HU + 0.3, HU - 0.3, y + 2.35, y + DECK);
    }
  }

  /* ---------- the LaSalle and Clark ends ---------- */
  for (const [W, wing, mid] of [[WALL.e, TOP - 7 * FLOOR, 80], [WALL.w, TOP - 3 * FLOOR, 95.1]]) {
    for (const s of [-1, 1]) {
      const a = s < 0 ? -HV + 0.3 : MV, b = s < 0 ? -MV : HV - 0.3;
      /* Office floors: a wall of blue glass with slim upright ribs. */
      rect(W, "blue", a, b, SPLIT, wing, -0.3);
      for (let i = 1; i < 10; i++) { const p = a + (b - a) * i / 10; band(W, p - 0.05, p + 0.05, SPLIT, wing - 0.3, "rib", -0.12, -0.3); }
      band(W, a, b, wing - 0.3, wing, "rib", 0);
      for (let y = wing - FLOOR; y > SPLIT + 1; y -= FLOOR) band(W, a, b, y - 0.1, y + 0.1, "rib", -0.17, -0.3, false);
      /* Garage floors: the same bands as on Lake St. */
      for (let i = 0; i < GARAGE; i++) { const y = BASE + i * DECK; band(W, s < 0 ? -HV : MV, s < 0 ? -MV : HV, y, y + 2.35); ribbon(W, a, b, y + 2.35, y + DECK); }
      /* A corner post beside the ribbons. */
      const c = s * (HV - 0.15); band(W, c - 0.09, c + 0.09, BASE, wing - 0.3, "rib", -0.12, -0.3);
    }
    /* The middle: green glass from the overhang to its sloped top. */
    rect(W, "teal", -MV, MV, BASE, mid, -0.15);
    for (let i = 0; i <= 8; i++) { const p = -MV + 0.1 + (2 * MV - 0.2) * i / 8; band(W, p - 0.07, p + 0.07, BASE, mid, "rib", 0.12, -0.15); }
    for (let y = TOP - 4 * FLOOR; y > BASE + 1; y -= FLOOR) if (y < mid) band(W, -MV, MV, y - 0.09, y + 0.09, "rib", 0.02, -0.15, false);
  }

  /* ---------- the terraces and roofs of the two side wings ---------- */
  for (const s of [-1, 1]) {
    const a = s < 0 ? -HV : MV, b = s < 0 ? -MV : HV, ra = s < 0 ? a + 0.35 : a, rb = s < 0 ? b : b - 0.35, lip = (u0, u1, y) => cub("cap", u0, u1, s < 0 ? -HV : HV - 0.4, s < 0 ? -HV + 0.4 : HV, y, y + 0.35);
    flat("roof", WEST[0], EAST[0], ra, rb, TOP); lip(WEST[0], EAST[0], TOP);
    for (let k = 0; k < 7; k++) {
      const y = TOP - k * FLOOR; slope("skyBlue", EAST[k], y, EAST[k] + 1, y - FLOOR, a, b, 1.5, 1.95);
      cub("cap", EAST[k] - 0.3, EAST[k], a + 0.4, b - 0.4, y, y + 0.2);
      if (k < 6) { flat("roof", EAST[k] + 1, EAST[k + 1], ra, rb, y - FLOOR); lip(EAST[k] + 1, EAST[k + 1], y - FLOOR); }
    }
    for (let k = 0; k < 3; k++) {
      const y = TOP - k * FLOOR; slope("skyBlue", WEST[k] - 1, y - FLOOR, WEST[k], y, a, b, 1.5, 1.95);
      cub("cap", WEST[k], WEST[k] + 0.3, a + 0.4, b - 0.4, y, y + 0.2);
      if (k < 2) { flat("roof", WEST[k + 1], WEST[k] - 1, ra, rb, y - FLOOR); lip(WEST[k + 1], WEST[k] - 1, y - FLOOR); }
    }
    /* Low raised seams where the main roof meets the last bays, as the aerial shows. */
    for (const u of [-31.8, 13.4]) cub("cap", u, u + 0.15, s < 0 ? a + 0.4 : MV + 3.7, s < 0 ? -MV - 3.7 : b - 0.4, TOP, TOP + 0.12);
  }
  /* Condensers and a duct on the north roof, a vent and a pipe on the south one. */
  for (const [u, v] of [[-14.6, -14], [-13.1, -14], [-14.6, -11], [-13.1, -11]]) { cub("unit", u - 0.6, u + 0.6, v - 0.55, v + 0.55, TOP, TOP + 0.9); flat("fan", u - 0.45, u + 0.45, v - 0.45, v + 0.45, TOP + 0.96, [[0, 0], [1, 0], [1, 1], [0, 1]]); }
  cub("unit", -16.6, -16.2, -15.4, -10.2, TOP, TOP + 0.4); cub("unit", -20, -16.6, -10.5, -10.2, TOP, TOP + 0.4); cub("rust", 5.2, 6, 10, 13.3, TOP, TOP + 0.25); cub("unit", -18.6, -17.8, 20, 20.8, TOP, TOP + 0.6);

  /* ---------- the middle block ---------- */
  const PROFILE = [[-45.7, 95.1], [-44.7, 99], [-40.2, 99.05], [-33.1, MID], [15.8, MID], [41.6, 84], [44.7, 83.9], [45.7, 80]];
  /* Its long sides, above the wings: a metal wall under the flat roof and green glass under the slopes. */
  for (const s of [-1, 1]) for (let i = 0; i + 1 < PROFILE.length; i++) {
    const [u0, y0] = PROFILE[i], [u1, y1] = PROFILE[i + 1], low = i < 3 ? 86 : i === 3 ? 98 : 70, m = i === 3 ? "stone" : "teal", P = [[u0, low], [u1, low], [u1, y1], [u0, y0]], uv = P.map(([p, y]) => uvOf(m, p, y));
    const Q = P.map(([u, y]) => [u, y, s * MV]); s > 0 ? face(m, Q, uv) : face(m, Q.reverse(), uv.reverse());
  }
  slope("sky", -45.7, 95.1, -44.7, 99, -MV, MV, 2, 1.95); flat("roof", -44.7, -40.2, -MV, MV, 99); slope("sky", -40.2, 99.05, -33.1, MID, -MV, MV, 2, 1.55);
  slope("sky", 15.8, MID, 41.6, 84, -MV, MV, 2, 2.05); flat("roof", 41.6, 44.7, -MV, MV, 83.9); slope("sky", 44.7, 83.9, 45.7, 80, -MV, MV, 2, 1.95);
  /* The flat roof round an open well for the cooling towers. */
  const W0 = -11.5, W1 = 2.3, V = 6.4, FLOORY = 98.95;
  flat("roof", -33.1, W0, -MV, MV, MID); flat("roof", W1, 15.8, -MV, MV, MID); flat("roof", W0, W1, -MV, -V, MID); flat("roof", W0, W1, V, MV, MID); flat("roof", W0, W1, -V, V, FLOORY);
  face("stone", [[W0, FLOORY, -V], [W1, FLOORY, -V], [W1, MID, -V], [W0, MID, -V]], [[W0, 0], [W1, 0], [W1, 1], [W0, 1]].map(([p, y]) => [p / BAY, y])); face("stone", [[W1, FLOORY, V], [W0, FLOORY, V], [W0, MID, V], [W1, MID, V]], [[0, 0], [3, 0], [3, 1], [0, 1]]);
  face("stone", [[W0, FLOORY, V], [W0, FLOORY, -V], [W0, MID, -V], [W0, MID, V]], [[0, 0], [3, 0], [3, 1], [0, 1]]); face("stone", [[W1, FLOORY, -V], [W1, FLOORY, V], [W1, MID, V], [W1, MID, -V]], [[0, 0], [3, 0], [3, 1], [0, 1]]);
  for (const [a, b, c, d] of [[W0 - 0.3, W1 + 0.3, -V - 0.3, -V], [W0 - 0.3, W1 + 0.3, V, V + 0.3], [W0 - 0.3, W0, -V, V], [W1, W1 + 0.3, -V, V]]) cub("cap", a, b, c, d, MID, MID + 0.3);
  cub("unit", -10.3, 1.7, -3.5, 3.5, FLOORY, 104.7);
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) cub("door", -10, 1.4, s > 0 ? 3.5 : -3.62, s > 0 ? 3.62 : -3.5, 99.8 + i * 1.1, 100.4 + i * 1.1, "");
  /* Three round fan stacks. */
  for (const u of [-8.3, -4.3, -0.3]) { const n = 24, r = 1.75, q = (i, y) => [u + r * Math.cos(i * 2 * Math.PI / n), y, -r * Math.sin(i * 2 * Math.PI / n)], t = (i) => [0.5 + 0.46 * Math.cos(i * 2 * Math.PI / n), 0.5 + 0.46 * Math.sin(i * 2 * Math.PI / n)]; for (let i = 0; i < n; i++) { face("unit", [q(i, 104.7), q(i + 1, 104.7), q(i + 1, 105.3), q(i, 105.3)]); face("fan", [[u, 105.3, 0], q(i, 105.3), q(i + 1, 105.3)], [[0.5, 0.5], t(i), t(i + 1)]); } }
  /* The elevator block that sticks out on both sides, and edge caps on the middle roof. */
  cub("stone", -32, -22, -11.5, -MV, TOP, MID, "bts"); cub("stone", -32, -22, MV, 11.5, TOP, MID, "btn"); flat("roof", -32, -22, -11.5, -MV, MID); flat("roof", -32, -22, MV, 11.5, MID);
  for (const s of [-1, 1]) { const e = (a, b, v) => cub("cap", a, b, s > 0 ? v - 0.35 : -v, s > 0 ? v : -v + 0.35, MID, MID + 0.3); e(-33.1, -32, MV); e(-22, 15.8, MV); e(-32, -22, 11.5); for (const u of [-32, -22.35]) cub("cap", u, u + 0.35, s > 0 ? MV - 0.35 : -11.15, s > 0 ? 11.15 : -MV + 0.35, MID, MID + 0.3); }
  cub("cap", 15.3, 15.75, -MV + 0.35, MV - 0.35, MID, MID + 0.2); cub("rust", -29.5, -28.4, -0.5, 5.6, MID, MID + 0.25); cub("rust", -31, -29.8, 8.4, 9.9, MID, MID + 0.25); for (const [u, v] of [[-22.9, -6.6], [-22.9, -4], [-24.9, 5.2]]) cub("unit", u - 0.6, u + 0.6, v - 0.6, v + 0.6, MID, MID + 0.45); for (const u of [-16, -14.7, -13.4]) cub("door", u - 0.4, u + 0.4, -1.8, -1, MID, MID + 0.5);

  /* ---------- the base: walls set back behind round columns ---------- */
  const R = 3.6, N0 = -HV, S0 = HV - R, E0 = HU - R;
  under("soffit", -HU, HU, S0, HV, BASE); under("soffit", -HU, -E0, N0, S0, BASE); under("soffit", E0, HU, N0, S0, BASE);
  /* One wall of the base: storefronts, then two rows of windows in stone panels, bay by bay. set is how far it stands behind the face above. */
  const base = (W, a, b, set) => {
    const n = Math.round((b - a) / BAY), w = (b - a) / n;
    rect(W, "shop", a, b, 0, 4.4, -set - 0.25); band(W, a, b, 4.4, 5.9, "stone", -set, -set - 0.25, false); rect(W, "window", a, b, 5.9, BASE, -set - 0.25, [[0, 0.02], [n * 3 / 8, 0.02], [n * 3 / 8, 0.98], [0, 0.98]]);
    band(W, a, b, 7.9, 9.1, "stone", -set, -set - 0.25, false); band(W, a, b, 10.9, BASE - 0.01, "stone", -set, -set - 0.25, false);
    for (let i = 0; i <= n; i++) { const p = Math.min(b - 0.35, Math.max(a + 0.35, a + i * w)); band(W, p - 0.35, p + 0.35, 0, BASE - 0.01, "stone", -set + 0.06, -set - 0.25); }
  };
  base(WALL.s, -E0, E0, R); base(WALL.e, N0, S0, R); base(WALL.w, N0, S0, R);
  /* The alley wall is plain, with garage and loading doors. */
  rect(WALL.n, "stone", -E0, E0, 0, BASE); for (const [a, b, h] of [[-38, -31, 4.2], [-29, -22, 4.2], [-8, -6.8, 2.3], [4, 11, 4.2], [14, 21, 4.2], [30, 31.2, 2.3]]) band(WALL.n, a, b, 0.02, h, h > 3 ? "door" : "slot", 0.08, 0);
  /* Round columns under the edge of the overhang. */
  const post = (u, v) => { const n = 20, r = 0.62, q = (i, y) => [u + r * Math.cos(i * 2 * Math.PI / n), y, v - r * Math.sin(i * 2 * Math.PI / n)]; for (let i = 0; i < n; i++) face("column", [q(i, 0), q(i + 1, 0), q(i + 1, BASE), q(i, BASE)]); };
  for (let i = 0; i < 20; i++) post(-HU + BAY * (i + 0.5), HV - 1.1); for (const s of [-1, 1]) for (let v = HV - 1.1 - 2 * BAY; v > -HV; v -= 2 * BAY) post(s * (HU - 1.1), v);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "203 North LaSalle, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = NORTH_LASALLE_203_CENTRE;
  g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
