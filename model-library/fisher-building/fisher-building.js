/*
 * Fisher Building, 343 S Dearborn St, Chicago: the Gothic terra-cotta office tower by D. H. Burnham and Company, finished in 1896
 * (18 stories), with a 20-story addition on its north side by Peter J. Weber, 1907. Apartments today. It replaces OpenStreetMap
 * way 73672919. For Chicago Cityscape's Development Map.
 *
 * Streets: Dearborn St (west), Van Buren St (south), Plymouth Ct (east). The north wall is a party wall against a 53 m neighbor.
 *
 * Where the numbers come from (sources: fisher-building.md):
 *   - Measured, OpenStreetMap: the outline, 21.5 x 45.2 m, and its place. Its turn, 1.5 degrees: the County's 2025 aerial.
 *   - Measured, the State's 2022 LiDAR above the street: main cornice 71.2 m, roof 71.9 m, addition 80.9 m, penthouses 75 and 79 m,
 *     and the line between the 1896 building and the addition.
 *   - Counted in photos: every bay and window, floor by floor. Dearborn: four projecting bays; Plymouth: three; Van Buren: two; the
 *     addition: three flat bays of three windows on each street.
 *   - Scaled from photos (+-0.3 m): bay widths, floor heights (3.72 m), arches, the two-story base, the entrances.
 *   - The 2025 aerial: the chillers, skylights, the addition's side strips.
 * Assumed: the Plymouth Ct ground floor and door, the north party wall and the brick over the main roof, relief depths, blinds, grime.
 * About 52,000 triangles, 16 materials.
 * y = 0 is the sidewalk, about 180.8 m NAVD88, as in federal-plaza and harold-washington-library.
 * No lettering, figures, signs or L tracks: the carved nameplates and creatures are plain relief panels.
 */
export const FISHER_BUILDING_CENTRE = [-87.629005, 41.877207];
export const FISHER_BUILDING_BBOX = [-87.629168, 41.876986, -87.628843, 41.877425];   // west, south, east, north

const M_LAT = 111070, M_LON = 111320 * Math.cos(41.877207 * Math.PI / 180);
const TURN = 0.0262;                       // the walls' turn from the compass, radians
const MID = [0.1, 0.2];                    // the plan's middle, metres from the center
const HU = 10.75, HV = 22.6, SPLIT = -6.6; // half the width, half the length, and the line between addition and tower
/* OpenStreetMap way 73672919, metres east and south of the center */
const OUTLINE = [[11.7, 22.9], [11.0, -4.6], [10.4, -22.7], [-11.6, -22.3], [-11.0, -4.1], [-10.1, 23.0], [11.7, 22.9]];

/* Heights */
const BASE = 9.1, PITCH = 3.72, FLOORS = 14;            // top of the two-story base; floors 3 to 16
const ARCH = BASE + PITCH * FLOORS, BELT = ARCH + PITCH; // the arched 17th floor, and the belt over it
const SPRING_TOP = BELT - 0.42, CORNICE = 71.2, NORTH_TOP = 80.9;
const SILL = 0.85, HEAD = 3.15;                          // a window's bottom and top above its floor

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function fisherBuildingFootprints(origin = FISHER_BUILDING_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = FISHER_BUILDING_CENTRE;
  return [OUTLINE.flatMap(([x, z]) => [(C[0] + x / M_LON - origin[0]) * k, (origin[1] - (C[1] - z / M_LAT)) * M_LAT])];
}

export function buildFisherBuilding({ THREE, origin = FISHER_BUILDING_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Terra-cotta blocks: 8 x 8 blocks of slightly different tones, thin joints and faint soot. One tile is 4.8 x 3.2 m. */
  const blocks = (r0, g0, b0, spread, seed) => canvas(512, 512, (g, w, h) => {
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
      const t = (hash(seed + i * 13 + j * 71) - 0.5) * spread, x = i * 64, y = j * 64;
      g.fillStyle = "rgb(" + [r0 + t, g0 + t * 0.85, b0 + t * 0.7].map(Math.round).join() + ")"; g.fillRect(x, y, 64, 64);
      g.fillStyle = "rgba(60,30,15,0.30)"; g.fillRect(x, y, 64, 2); g.fillRect(x + (j % 2) * 32, y, 2, 64);
      g.fillStyle = "rgba(255,225,190,0.12)"; g.fillRect(x, y + 2, 64, 3);
    }
    for (let i = 0; i < 700; i++) { g.fillStyle = hash(i + seed) > 0.5 ? "rgba(70,40,25,0.10)" : "rgba(255,220,180,0.10)"; g.fillRect(hash(i + 3) * w, hash(i + 500) * h, 5, 5); }
  });
  /* The pierced-looking Gothic tracery of the spandrels: rings and leaves, lit from above. One tile is 1.1 m wide. */
  const lace = canvas(256, 192, (g, w, h) => {
    g.fillStyle = "#7d4c2b"; g.fillRect(0, 0, w, h);
    const line = (dx, dy, color, width) => {
      g.strokeStyle = color; g.lineWidth = width; g.lineCap = "round";
      for (const x of [-128, 0, 128, 256]) {
        g.beginPath(); g.arc(x + 64 + dx, h / 2 + dy, 50, 0, 7); g.stroke();
        for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; g.beginPath(); g.arc(x + 64 + dx + Math.cos(a) * 21, h / 2 + dy + Math.sin(a) * 21, 17, 0, 7); g.stroke(); }
        for (const s of [-1, 1]) { g.beginPath(); g.arc(x + 128 + dx, h / 2 + dy + s * 68, 24, 0, 7); g.stroke(); }
      }
      g.strokeRect(-20, 9 + dy, w + 40, h - 18);
    };
    line(3, 5, "#4b2b17", 13); line(0, 0, "#c98f5f", 11); line(-1, -3, "#e0ad7c", 3);
  });
  /* A frieze of small leaves for belts, corbels and hoods. One tile is 0.9 m. */
  const leaf = canvas(128, 64, (g, w, h) => {
    g.fillStyle = "#8a5633"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) for (const [o, c, r] of [[4, "#543019", 12], [0, "#cd9463", 11], [-3, "#e2b081", 5]]) { g.fillStyle = c; g.beginPath(); g.ellipse(i * 32 + 16 + o / 2, h / 2 + o, r, r * 1.9, i % 2 ? 0.5 : -0.5, 0, 7); g.fill(); }
  });
  /* Eight double-hung windows side by side: dark glass, sky, and blinds at different heights, in dark maroon sashes. */
  const panes = canvas(1024, 256, (g) => {
    const blind = [0, 0.25, 0.9, 0.45, 0, 0.6, 0.9, 0.35];
    for (let i = 0; i < 8; i++) {
      const x = i * 128, s = g.createLinearGradient(x, 0, x + 60, 256);
      s.addColorStop(0, i % 3 ? "#8fa0ab" : "#5c6b76"); s.addColorStop(0.5, "#566571"); s.addColorStop(1, "#333f49");
      g.fillStyle = s; g.fillRect(x, 0, 128, 256);
      g.fillStyle = "#c3c4bd"; g.fillRect(x, 0, 128, 256 * blind[i]);
      g.fillStyle = "rgba(90,95,95,0.25)"; for (let k = 0; k < 128; k += 9) g.fillRect(x + k, 0, 2, 256 * blind[i]);
      g.strokeStyle = "#3c211b"; g.lineWidth = 16; g.strokeRect(x, 0, 128, 256);
    }
  });
  /* Shop and second-floor glass: dark rooms behind a soft reflection. */
  const shop = canvas(256, 256, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 80, h); s.addColorStop(0, "#77858c"); s.addColorStop(0.5, "#454f55"); s.addColorStop(1, "#2a3034");
    g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = "rgba(225,220,205,0.10)"; g.fillRect(0, 0, w, 70);
  });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    tc: mat(blocks(194, 138, 98, 24, 5), 0xffffff, 0.75),
    base: mat(blocks(205, 158, 124, 18, 90), 0xffffff, 0.75),
    lace: mat(lace, 0xffffff, 0.8), leaf: mat(leaf, 0xffffff, 0.8),
    glass: mat(panes, 0xffffff, 0.5, 0.05), shop: mat(shop, 0xffffff, 0.5, 0.05),
    sash: mat(null, 0x3c211b, 0.7), iron: mat(null, 0x24262a, 0.6, 0.15), brass: mat(null, 0x9c7a3f, 0.6, 0.2),
    brick: mat(blocks(172, 144, 116, 22, 40), 0xffffff, 0.9),
    roof: mat(null, 0xdeddd8, 0.95), dirt: mat(null, 0x7d7263, 0.95), curb: mat(null, 0xa98662, 0.9),
    metal: mat(null, 0xa9adad, 0.7, 0.15), fan: mat(null, 0x3a342e, 0.8), skylight: mat(null, 0x7f97a3, 0.55, 0.05),
  };
  /* The size of one texture tile in metres, for walls mapped by distance. */
  const TILE = { tc: [4.8, 3.2], base: [4.8, 4.4], brick: [4.8, 2.4], lace: [1.1, 0.86], leaf: [0.9, 0.45], shop: [3.4, 3.4] };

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
    if (m === "leaf") m = "tc";   // carved knobs are too small for the leaf pattern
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

  /* ---------- window parts ---------- */
  let serial = 0;
  /* n double-hung windows between s0 and s1, with terra-cotta mullions between them. */
  const windows = (F, s0, s1, y0, y1, n, mull = 0.24) => {
    const w = (s1 - s0 - mull * (n - 1)) / n;
    for (let i = 0; i < n; i++) {
      const a = s0 + i * (w + mull), b = a + w, k = Math.floor(hash(++serial) * 8), p = F.at;
      quad("glass", p(a, y0, -0.28), p(b, y0, -0.28), p(b, y1, -0.28), p(a, y1, -0.28), [[k / 8, 0], [(k + 1) / 8, 0], [(k + 1) / 8, 1], [k / 8, 1]]);
      const mid = (y0 + y1) / 2; box(F, "sash", a, b, mid - 0.05, mid + 0.05, -0.28, -0.2, "ftb");
      if (i) box(F, "tc", a - mull, a, y0 - 0.05, y1 + 0.05, -0.28, -0.03, "flr");
    }
  };
  /* The ornamented band between two floors' windows: a tracery panel with a ledge above and below. */
  const spandrel = (F, s0, s1, y0, y1) => {
    const a = y0 + 0.17, b = y1 - 0.15, p = F.at, n = Math.max(1, Math.round((s1 - s0) / 1.1));
    quad("lace", p(s0, a, -0.06), p(s1, a, -0.06), p(s1, b, -0.06), p(s0, b, -0.06), [[0, 0], [n, 0], [n, 1], [0, 1]]);
    box(F, "tc", s0, s1, y0, a, -0.28, 0.03, "ftb"); box(F, "tc", s0, s1, b, y1, -0.28, 0.07, "ftb");
  };
  /* A pier: a flat shaft between two round colonettes, with small caps at the belt. */
  const pier = (F, s0, s1, y0, y1, out = 0.2) => {
    box(F, "tc", s0, s1, y0, y1, -0.3, 0.02, "flr"); box(F, "tc", s0 + 0.2, s1 - 0.2, y0, y1, 0.02, out, "flr");
    for (const s of [s0 + 0.1, s1 - 0.1]) shaft(F, "tc", s, 0.05, 0.1, y0, y1, 6);
  };
  /* A projecting bay of three glazed sides, floors 3 to 16, on a stepped corbel, with a tracery parapet in front of the arch. */
  const OUT = 0.92, SLANT = 0.8;
  const oriel = (F, s0, s1) => {
    const plan = (k, d) => [[s0 + k, 0], [s0 + SLANT + k * 0.7, d], [s1 - SLANT - k * 0.7, d], [s1 - k, 0]], full = plan(0, OUT), top = ARCH + 1.35;
    const sides = [0, 1, 2].map((i) => F.sub(...full[i], ...full[i + 1]));
    for (const [G, l] of sides) {
      const e = 0.13;
      for (let f = 0; f <= FLOORS; f++) {
        const y = BASE + f * PITCH; spandrel(G, e, l - e, f ? y - (PITCH - HEAD) : y, f < FLOORS ? y + SILL : top);
        if (f < FLOORS) windows(G, e, l - e, y + SILL, y + HEAD, 1);
      }
      for (const [a, b] of [[0, e], [l - e, l]]) box(G, "tc", a, b, BASE, top, -0.28, 0, "flr");
    }
    for (const [s, d] of full) shaft(F, "tc", s, d, 0.12, BASE, top + 0.12, 6, 0.12, true);
    for (const [s, d] of [full[1], full[2]]) shaft(F, "tc", s, d, 0.17, top + 0.1, top + 0.65, 4, 0.02);
    /* Its cap, and its corbel: four steps that shrink back to the wall. */
    const cap = (pts, y, up) => { const p = pts.map(([s, d]) => F.at(s, y, d)); up ? quad("tc", p[0], p[1], p[2], p[3]) : quad("tc", p[3], p[2], p[1], p[0]); };
    cap(full, top - 0.02, true);
    const steps = [[-0.06, OUT + 0.1, BASE + 0.05, "leaf"], [0.12, OUT - 0.12, BASE - 0.32, "tc"], [0.3, OUT - 0.36, BASE - 0.6, "tc"], [0.5, OUT - 0.62, BASE - 0.86, "tc"]];
    steps.forEach(([k, d, y, m], i) => {
      const pts = plan(k, d), low = steps[i + 1]?.[2] ?? BASE - 1.05; if (!i) cap(pts, y, true);
      for (let j = 0; j < 3; j++) { const [G, l] = F.sub(...pts[j], ...pts[j + 1]); box(G, m, 0, l, low, y, 0, 0, "f"); }
      cap(pts, low, false);
    });
  };
  /* A small finial: a block and a pointed bud. */
  const bud = (F, m, s, d, y, k = 1) => { shaft(F, m, s, d, 0.2 * k, y, y + 0.28 * k, 4); shaft(F, m, s, d, 0.2 * k, y + 0.28 * k, y + 0.5 * k, 6, 0.33 * k); shaft(F, m, s, d, 0.33 * k, y + 0.5 * k, y + 0.88 * k, 6, 0.04); };
  /* Three round arches over a row of windows, with a boss in each, as under both cornices. */
  const arcade = (F, s0, s1, y, n) => {
    const w = (s1 - s0) / n, p = F.at;
    quad("tc", p(s0, y, -0.06), p(s1, y, -0.06), p(s1, y + w * 0.5 + 0.75, -0.06), p(s0, y + w * 0.5 + 0.75, -0.06), span("tc", s0, s1, y, y + w * 0.5 + 0.75));
    for (let i = 0; i < n; i++) {
      const c = s0 + w * (i + 0.5); arcBand(F, "tc", c, y + 0.05, w * 0.33, w * 0.48, -0.06, 0.1, 8, 1.1);
      shaft(F, "leaf", c, -0.02, 0.17, y + 0.1, y + 0.36, 4, 0.08, true); shaft(F, "tc", c, 0.06, 0.09, y + w * 0.53, y + w * 0.53 + 0.4, 4, 0.02);
    }
  };

  /* ---------- the walls ---------- */
  /* Bays from each wall's left end as seen from the street: [kind, width]. P projects; 1, 2 and 3 are flat with that many windows. */
  const S = frame(-HU, HV, 1, 0), W = frame(-HU, SPLIT, 0, 1), E = frame(HU, HV, 0, -1), WN = frame(-HU, -HV, 0, 1), EN = frame(HU, SPLIT, 0, -1);
  const layout = (first, last, gap, kinds, widths) => { let s = first; const bays = kinds.map((k, i) => { const b = [k, s, s + widths[i]]; s += widths[i] + gap; return b; }); return { bays, end: s - gap + last }; };
  const three = (n, w) => Array(n).fill(w), L = HV - SPLIT;
  const south = layout(1.25, 1.25, 0.75, [2, "P", 2, "P", 2], three(5, (2 * HU - 5.5) / 5));
  const west = layout(0.9, 1.1, 0.6, [1, "P", 1, "P", 2, "P", 2, "P"], (() => { const u = (L - 2 - 4.2 - 3.8) / 6; return [1.9, u, 1.9, u, u, u, u, u]; })());
  const east = layout(1.1, 0.9, 0.65, ["P", 2, "P", 2, "P", 2, 2], three(7, (L - 2 - 3.9) / 7));
  const north = layout(1.3, 1.3, 0.8, [3, 3, 3], three(3, (HV + SPLIT - 4.2) / 3));

  /* Floors 3 to 17: the tall part that all the walls share. */
  const middle = (F, { bays, end }, total) => {
    let from = 0;
    for (const [kind, s0, s1] of [...bays, [null, total, total]]) {
      pier(F, from, s0, BASE, BELT, from === 0 || !kind ? 0.12 : 0.2); from = s1; if (!kind) break;
      const n = kind === "P" ? 2 : kind, cs = (s0 + s1) / 2, r = (s1 - s0) / 2 - 0.12, spring = Math.max(ARCH + 0.95, SPRING_TOP - r), ry = Math.min(1, (SPRING_TOP - spring) / r);
      if (kind === "P") oriel(F, s0, s1);
      else {
        for (let f = 0; f < FLOORS; f++) { const y = BASE + f * PITCH; spandrel(F, s0, s1, f ? y - (PITCH - HEAD) : y, y + SILL); windows(F, s0, s1, y + SILL, y + HEAD, n); }
        spandrel(F, s0, s1, ARCH - (PITCH - HEAD), ARCH + SILL);
      }
      /* The arched 17th floor: glass, two or three uprights, the molded arch and its hood. */
      if (spring > ARCH + SILL + 0.01) { const p = F.at, y = ARCH + SILL; quad("glass", p(s0, y, -0.28), p(s1, y, -0.28), p(s1, spring, -0.28), p(s0, spring, -0.28), [[0.03, 0.12], [0.1, 0.12], [0.1, 0.3], [0.03, 0.3]]); }
      archWall(F, "tc", s0, s1, spring, BELT, cs, r, 0, -0.28, "glass", 14, ry);
      arcBand(F, "leaf", cs, spring, r - 0.02, r + 0.13, 0, 0.12, 14, ry); arcBand(F, "tc", cs, spring, r + 0.15, r + 0.27, 0, 0.22, 14, ry * 0.99);
      for (const k of kind === 1 ? [0] : [-1, 1]) { const s = cs + k * r * 0.34, y = spring + r * ry * (k ? 0.92 : 0.98); box(F, "tc", s - 0.09, s + 0.09, ARCH + SILL, y, -0.28, -0.08, "flr"); }
      box(F, "sash", cs - r * 0.9, cs + r * 0.9, spring + 0.28, spring + 0.37, -0.28, -0.2, "ftb");
      for (const k of [-1, 1]) shaft(F, "leaf", cs + k * (r - 0.16), 0.04, 0.2, BELT - 0.62, BELT - 0.16, 4, 0.12, true);
    }
  };
  for (const [F, plan, total] of [[S, south, 2 * HU], [W, west, L], [E, east, L], [WN, north, HV + SPLIT], [EN, north, HV + SPLIT]]) middle(F, plan, total);

  /* The main building's attic: three small windows a bay (one or two in the narrow bays) under round arches. */
  const attic = (F, { bays }, total, y, win, arc, topY) => {
    let from = 0;
    for (const [kind, s0, s1] of [...bays, [null, total, total]]) {
      pier(F, from, s0, y, topY, 0.16);
      shaft(F, "leaf", (from + s0) / 2, 0.14, 0.24, topY - 0.95, topY - 0.45, 4, 0.36, true);
      from = s1; if (!kind) break;
      const n = kind === 1 ? 2 : 3; box(F, "tc", s0, s1, y, win[0], -0.28, 0.05, "ft"); windows(F, s0, s1, win[0], win[1], n, 0.32);
      box(F, "tc", s0, s1, win[1], arc, -0.28, 0.05, "ftb"); arcade(F, s0, s1, arc, n);
      box(F, "tc", s0, s1, arc + (s1 - s0) / n / 2 + 0.7, topY, -0.2, 0.0, "fb");
    }
  };
  for (const [F, plan, total] of [[S, south, 2 * HU], [W, west, L], [E, east, L]]) attic(F, plan, total, BELT, [BELT + 0.55, BELT + 2.4], BELT + 2.62, 69.4);
  /* The addition's three top floors: arches over the 18th, a tracery band, the 19th, and the 20th under its own arcade. */
  for (const F of [WN, EN]) {
    const T = HV + SPLIT; attic(F, north, T, BELT, [BELT + 0.6, BELT + 2.75], BELT + 2.95, BELT + 4.6);
    let from = 0;
    for (const [kind, s0, s1] of [...north.bays, [null, T, T]]) {
      pier(F, from, s0, BELT + 4.6, 73.2, 0.16); from = s1; if (!kind) break;
      box(F, "tc", s0, s1, BELT + 4.6, 70.3, -0.28, 0.08, "ftb"); windows(F, s0, s1, 70.3, 72.4, 3); spandrel(F, s0, s1, 72.4, 73.2);
    }
    attic(F, north, T, 73.2, [73.6, 75.9], 76.1, 78.7);
  }

  /* ---------- the two-story base ---------- */
  /* One ordinary bay: a shop window below, a wide second-floor window in a dark iron frame above. */
  const shopBay = (F, s0, s1, door) => {
    const p = F.at, a = s0 + 0.08, b = s1 - 0.08;
    const pane = (y0, y1, bars) => { quad("shop", p(a, y0, -0.35), p(b, y0, -0.35), p(b, y1, -0.35), p(a, y1, -0.35)); for (const [u0, u1, v0, v1] of bars) box(F, "iron", a + (b - a) * u0, a + (b - a) * u1, y0 + (y1 - y0) * v0, y0 + (y1 - y0) * v1, -0.35, -0.22); };
    pane(0.45, 3.7, door ? [[0, 1, 0.94, 1], [0, 0.04, 0, 0.94], [0.96, 1, 0, 0.94], [0.48, 0.52, 0, 0.94], [0.04, 0.96, 0.66, 0.7]] : [[0, 1, 0.95, 1], [0, 0.035, 0, 0.95], [0.965, 1, 0, 0.95]]);
    pane(4.95, 8.0, [[0, 1, 0.93, 1], [0, 1, 0, 0.03], [0, 0.03, 0.03, 0.93], [0.97, 1, 0.03, 0.93], [0.17, 0.2, 0.03, 0.93], [0.8, 0.83, 0.03, 0.93], [0.03, 0.97, 0.8, 0.83]]);
    for (const [q0, q1] of [[0, 0.45], [3.7, 4.95], [8.0, BASE - 0.4]]) box(F, "base", s0, s1, q0, q1, -0.35, 0, "ftb");
    for (const [q0, q1] of [[0.45, 3.7], [4.95, 8.0]]) { box(F, "base", s0, a, q0, q1, -0.35, 0, "fr"); box(F, "base", b, s1, q0, q1, -0.35, 0, "fl"); }
    box(F, "base", s0 + 0.02, s1 - 0.02, 8.0, 8.16, 0, 0.12, "ftblr");
  };
  /* The Van Buren St entrance: buttresses with pinnacles, a round arch under an ogee hood, and a plain shield where the crest is. */
  const portal = (F, s0, s1) => {
    const cs = (s0 + s1) / 2, r = (s1 - s0) / 2 - 0.35, p = F.at, spring = 4.75;
    for (const s of [s0 + 0.02, s1 - 0.02]) {
      box(F, "base", s - 0.24, s + 0.24, 0, 7.6, -0.3, 0.34); box(F, "base", s - 0.32, s + 0.32, 0, 0.7, -0.3, 0.42, "flrt");
      for (const y of [4.6, 6.3]) shaft(F, "leaf", s, 0.36, 0.2, y, y + 0.7, 4, 0.02); shaft(F, "base", s, 0.05, 0.3, 7.6, 8.45, 4, 0.03);
    }
    quad("shop", p(cs - r, 0, -0.6), p(cs + r, 0, -0.6), p(cs + r, 3.25, -0.6), p(cs - r, 3.25, -0.6));
    for (const s of [-1, 1]) { box(F, "leaf", cs + s * (r + 0.05) - 0.07, cs + s * (r + 0.05) + 0.07, 0, spring, -0.6, 0.1, "flr"); box(F, "iron", cs + s * (r - 0.08) - 0.07, cs + s * (r - 0.08) + 0.07, 0, 3.25, -0.6, -0.48, "flr"); }
    for (const s of [-0.55, 0, 0.55]) box(F, "iron", cs + s * r - 0.06, cs + s * r + 0.06, 0, 2.3, -0.6, -0.48, "flr");
    box(F, "iron", cs - r, cs + r, 2.3, 2.45, -0.6, -0.47, "ftb"); for (const s of [-0.275, 0.275]) box(F, "brass", cs + s * r - 0.3, cs + s * r + 0.3, 0.1, 0.45, -0.6, -0.55, "ft");
    /* The nameplate, left plain, and the half-round panel over it */
    box(F, "base", cs - r, cs + r, 3.25, spring, -0.6, -0.08, "fb"); box(F, "tc", cs - r * 0.86, cs + r * 0.86, 3.65, 4.3, -0.08, 0.0); box(F, "leaf", cs - r, cs + r, 4.5, 4.68, -0.08, 0.06);
    archWall(F, "base", s0, s1, spring, BASE - 0.4, cs, r, 0, -0.25, "base", 16); arcBand(F, "leaf", cs, spring, r - 0.02, r + 0.2, 0, 0.16, 16);
    const ring = Array.from({ length: 17 }, (_, i) => [i / 16 * 2 * Math.PI]); const circle = (k) => ring.map(([a]) => [cs - Math.cos(a) * k, spring + 0.68 + Math.sin(a) * k]);
    ribbon(F, "leaf", circle(0.36), circle(0.55), -0.25, -0.08);
    box(F, "tc", cs - 0.2, cs + 0.2, spring + 0.55, spring + 0.92, -0.25, -0.12); shaft(F, "tc", cs, -0.2, 0.05, spring + 0.38, spring + 0.55, 4, 0.2);
    for (const s of [-1, 1]) for (const [a, y, h] of [[0.85, 0.12, 0.5], [0.62, 0.1, 0.25]]) shaft(F, "leaf", cs + s * a * r * 0.95, -0.22, 0.17, spring + y, spring + y + h, 4, 0.06, true);
    /* The hood rises off the arch and curves up to a finial. */
    const hood = (o) => { const q = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1 - i / 8 * 0.33); q.push([cs + Math.cos(a) * (r + o), spring + Math.sin(a) * (r + o)]); } const [x, y] = q[8]; for (let i = 1; i <= 6; i++) { const t = i / 6; q.push([x + (cs - x) * t, y + (7.45 + o - 0.25 - y) * (t * 0.35 + t * t * 0.65)]); } return q; };
    const a = hood(0.24), b = hood(0.4), flip = (q) => q.map(([s, y]) => [2 * cs - s, y]).reverse();
    ribbon(F, "base", a, b, 0, 0.26); ribbon(F, "base", flip(a), flip(b), 0, 0.26);
    shaft(F, "leaf", cs, 0.18, 0.12, 7.4, 7.9, 4); shaft(F, "leaf", cs, 0.18, 0.28, 7.85, 8.15, 4, 0.1, true); shaft(F, "leaf", cs, 0.18, 0.14, 8.15, 8.6, 4, 0.02);
    box(F, "leaf", s0 + 0.3, s1 - 0.3, 8.2, 8.42, 0, 0.1);
  };
  /* The Dearborn St entrance: three tall arched openings in darker, richer terra cotta, the middle one over the doors. */
  const triple = (F, s0, s1, door) => {
    const cs = (s0 + s1) / 2, r = (s1 - s0) / 2 - 0.2, p = F.at, spring = 6.95, ry = Math.min(1, 1.15 / r), a = cs - r, b = cs + r;
    box(F, "tc", s0, a, 0, spring, -0.4, 0.05, "fr"); box(F, "tc", b, s1, 0, spring, -0.4, 0.05, "fl");
    quad("shop", p(a, 0, -0.4), p(b, 0, -0.4), p(b, 3.35, -0.4), p(a, 3.35, -0.4)); quad("shop", p(a, 4.7, -0.4), p(b, 4.7, -0.4), p(b, spring, -0.4), p(a, spring, -0.4));
    for (const k of door ? [0.02, 0.27, 0.5, 0.73, 0.98] : [0.04, 0.96]) box(F, "iron", a + (b - a) * k - 0.05, a + (b - a) * k + 0.05, 0, 3.35, -0.4, -0.28, "flr");
    box(F, "iron", a, b, door ? 2.35 : 0, door ? 2.5 : 0.35, -0.4, -0.27, "ftb"); if (door) for (const k of [0.385, 0.615]) box(F, "brass", a + (b - a) * k - 0.25, a + (b - a) * k + 0.25, 0.1, 2.3, -0.4, -0.36);
    box(F, "tc", a, b, 3.35, 4.7, -0.4, -0.02, "ftb"); box(F, "leaf", a, b, 3.4, 3.58, -0.02, 0.1); box(F, "lace", a + 0.12, b - 0.12, 3.7, 4.4, -0.02, 0.05); box(F, "tc", a, b, 4.55, 4.7, -0.02, 0.12);
    for (const k of door ? [0.25, 0.75] : [0.5]) box(F, "iron", a + (b - a) * k - 0.04, a + (b - a) * k + 0.04, 4.7, spring + r * ry * 0.75, -0.4, -0.3, "flr"); box(F, "iron", a, b, 6.3, 6.4, -0.4, -0.3, "ftb");
    archWall(F, "tc", s0, s1, spring, BASE - 0.4, cs, r, 0.05, -0.4, "shop", 12, ry); arcBand(F, "leaf", cs, spring, r - 0.02, r + 0.14, 0.05, 0.2, 12, ry); shaft(F, "leaf", cs, 0.2, 0.2, spring + r * ry + 0.02, spring + r * ry + 0.5, 4, 0.08, true);
  };
  /* The base's piers, its string course, and the carved band the upper walls stand on. */
  const lower = (F, { bays }, total, kind) => {
    let from = 0;
    bays.concat([[null, total, total]]).forEach(([k, s0, s1], i) => {
      const rich = kind === "west" && i <= 3, m = rich && i > 0 ? "tc" : "base";
      box(F, m, from, s0, 0, BASE - 0.4, -0.4, 0.06, "flr"); box(F, m, from + 0.12, s0 - 0.12, 0, BASE - 0.4, 0.06, 0.16, "flr"); box(F, "base", from + 0.04, s0 - 0.04, 0, 0.6, 0.06, 0.24, "flrt");
      for (const s of [from + 0.12, s0 - 0.12]) shaft(F, m, s, 0.13, 0.08, 4.9, BASE - 0.4, 6);
      if (!rich) shaft(F, "leaf", (from + s0) / 2, 0.16, 0.06, 4.05, 4.6, 4, 0.24); else if (i) for (const y of [5.0, 6.6]) shaft(F, "leaf", (from + s0) / 2, 0.16, 0.2, y, y + 0.9, 4, 0.02);
      from = s1; if (k === null) return;
      if (kind === "south" && i === 2) portal(F, s0, s1); else if (kind === "west" && i < 3) triple(F, s0, s1, i === 1); else shopBay(F, s0, s1, kind === "east" && i === 3);
      if (!(kind === "south" && i === 2) && !(kind === "west" && i < 3)) box(F, "base", s0, s1, 4.7, 4.88, 0, 0.13, "ftblr");
    });
    box(F, "tc", 0, total, BASE - 0.4, BASE - 0.28, -0.28, 0.2, "fb"); box(F, "leaf", 0, total, BASE - 0.28, BASE - 0.02, -0.28, 0.24, "f"); box(F, "tc", 0, total, BASE - 0.02, BASE + 0.06, -0.28, 0.3, "ftb");
  };
  lower(S, south, 2 * HU, "south"); lower(W, west, L, "west"); lower(E, east, L, "east"); lower(WN, north, HV + SPLIT, "north"); lower(EN, north, HV + SPLIT, "north");

  /* ---------- belts, cornices and roofs ---------- */
  const P = frame(0, 0, 1, 0);   // the plan itself: s east, d south
  /* A block in plan from (u0, v0) to (u1, v1); sides: f south, l west, r east, k north, t top, b bottom. */
  const block = (m, u0, u1, v0, v1, y0, y1, sides = "flrtk") => { box(P, m, u0, u1, y0, y1, v0, v1, sides.replace("k", "")); if (sides.includes("k")) box(frame(u1, v0, -1, 0), m, 0, u1 - u0, y0, y1, 0, 0, "f"); };
  for (const [y0, y1, o, m] of [[BELT - 0.14, BELT + 0.02, 0.32, "tc"], [BELT + 0.02, BELT + 0.16, 0.42, "tc"]]) block(m, -HU - o, HU + o, SPLIT + 0.02, HV + o, y0, y1, "flrtb");
  block("tc", -HU - 0.4, HU + 0.4, -HV, SPLIT + 0.02, BELT - 0.12, BELT + 0.14, "lrtbk");
  /* The main cornice: a leaf band, brackets, and three steps out to 1.1 m; then its row of finials. */
  const SHELF = [[69.4, 69.85, 0.25, "leaf"], [69.85, 70.15, 0.45, "tc"], [70.15, 70.6, 0.72, "leaf"], [70.6, CORNICE, 1.02, "tc"]];
  for (const [y0, y1, o, m] of SHELF) block(m, -HU - o, HU + o, SPLIT + 0.03, HV + o, y0, y1, "flrtb");
  for (const [F, total] of [[S, 2 * HU], [W, L], [E, L]]) {
    const n = Math.round(total / 0.62); for (let i = 0; i < n; i++) { const s = total * (i + 0.5) / n; box(F, "tc", s - 0.12, s + 0.12, 69.9, 70.14, 0.45, 0.62, "flrb"); }
    const k = Math.round(total / 1.15); for (let i = 0; i <= k; i++) { const s = total * i / k; if (F === S || (F === W ? i > 0 && i < k : i > 0 && i < k)) bud(F, "tc", s, 0.72, CORNICE - 0.02); }
  }
  /* The main roof: white membrane inside a brown curb. */
  block("roof", -HU + 0.4, HU - 0.4, SPLIT + 0.05, HV - 0.4, CORNICE - 0.1, CORNICE + 0.2, "flrt");
  block("curb", -HU + 1.3, HU - 1.3, SPLIT + 0.06, HV - 1.4, CORNICE, CORNICE + 0.62, "flrt"); block("roof", -HU + 1.6, HU - 1.6, SPLIT + 0.07, HV - 1.7, CORNICE, 71.9, "flrt");
  /* The addition's cornice returns round both ends; it has no finials. */
  for (const [y0, y1, o, m] of [[78.7, 79.15, 0.25, "leaf"], [79.15, 79.5, 0.5, "tc"], [79.5, 80.0, 0.75, "leaf"], [80.0, 80.7, 1.0, "tc"]]) {
    for (const [a, b] of [[-HU - o, -HU + 1.4], [HU - 1.4, HU + o]]) block(m, a, b, -HV, SPLIT + Math.min(o, 0.5), y0, y1, "flrtbk");
  }
  /* Its brick south wall over the main roof, terra-cotta corners, party wall, and parapets. */
  box(frame(-HU, SPLIT, 1, 0), "brick", 0.4, 2 * HU - 0.4, CORNICE - 0.3, NORTH_TOP, 0, 0, "f");
  for (const s of [0, 2 * HU - 1.3]) box(frame(-HU, SPLIT, 1, 0), "tc", s, s + 1.3, CORNICE - 0.3, 78.8, 0, 0.1);
  box(frame(HU, -HV, -1, 0), "brick", -0.02, 2 * HU + 0.02, 0, NORTH_TOP + 0.4, 0, 0.06, "flrt");
  block("dirt", -HU + 1.0, HU - 1.0, -HV + 0.3, SPLIT - 0.3, 79.6, 80.15, "t"); block("roof", -6.9, 6.6, -HV + 0.35, SPLIT - 0.35, 80.1, 81.0, "lrt");
  for (const v of [-HV, SPLIT - 0.4]) block("curb", -HU + 1.45, HU - 1.45, v, v + 0.35, 80.0, 81.25, "fkt");
  for (const s of [-1, 1]) for (const v of [-19.7, -14.8, -9.9]) { const u = s * 8.2; block("curb", u - 1.05, u + 1.05, v - 1.3, v + 1.3, 80.1, 80.4, "flrkt"); block("skylight", u - 0.9, u + 0.9, v - 1.15, v + 1.15, 80.3, 80.5, "flrkt"); block("metal", u - 0.05, u + 0.05, v - 1.15, v + 1.15, 80.4, 80.56, "lrt"); }
  block("skylight", -1.4, 1.5, -16.9, -15.2, 80.9, 81.25); block("curb", 3.4, 4.6, -12.4, -9.6, 80.9, 81.9); block("dirt", -0.4, 1.1, -10.0, -8.9, 80.9, 81.3);
  /* The penthouse and elevator house between the two roofs. */
  block("brick", -HU + 1.5, HU - 1.7, SPLIT + 0.08, -0.9, CORNICE, 75.0, "flrt"); block("curb", -HU + 1.4, HU - 1.6, -1.05, -0.75, 74.8, 75.2); for (const u of [-HU + 1.4, HU - 1.9]) block("curb", u, u + 0.3, SPLIT + 0.1, -1.05, 74.8, 75.2, "lrt");
  block("brick", -0.6, 7.2, SPLIT + 0.09, -2.1, 74.9, 78.6, "flrt"); block("roof", -0.45, 7.05, SPLIT + 0.1, -2.25, 78.5, 78.8, "flrt"); block("metal", 0.4, 6.6, -4.6, -3.0, 78.7, 80.0); shaft(P, "fan", -2.0, -3.4, 0.4, 75, 77.4, 10, 0.4, true);
  /* Two ten-fan chillers on a frame, four air units with skylights, a fifth skylight and vents. */
  for (const [u, v] of [[0.9, 4.1], [2.2, 13.1]]) {
    block("dirt", u - 2.0, u + 2.0, v - 4.6, v + 4.6, 71.8, 72.1); block("metal", u - 1.35, u + 1.35, v - 4.1, v + 4.1, 72.6, 75.2, "flrktb");
    for (const du of [-1.2, 1.2]) for (const dv of [-3.8, 0, 3.8]) block("fan", u + du - 0.1, u + du + 0.1, v + dv - 0.1, v + dv + 0.1, 72, 72.7, "flrk");
    for (let i = 0; i < 10; i++) shaft(P, "fan", u + (i % 2 ? 0.62 : -0.62), v + (Math.floor(i / 2) - 2) * 1.55, 0.5, 75.15, 75.4, 12, 0.5, true);
  }
  for (const v of [5.0, 13.2]) for (const s of [-1, 1]) { const u = 0.7 + s * 6.4, w = 0.7 + s * 3.9; block("metal", u - 1.35, u + 1.35, v - 0.9, v + 0.9, 71.8, 72.3); block("skylight", u - 1.2, u + 1.2, v - 0.75, v + 0.75, 72.2, 72.45); block("metal", w - 0.8, w + 0.8, v - 0.7, v + 0.7, 71.8, 73.0); shaft(P, "fan", w, v, 0.3, 72.95, 73.15, 8, 0.3, true); }
  block("metal", 0.4, 2.1, 18.2, 20.6, 71.8, 72.2); block("skylight", 0.55, 1.95, 18.35, 20.45, 72.1, 72.35); for (const u of [-1.2, 3.4]) shaft(P, "metal", u, 19.4, 0.3, 71.8, 72.7, 8, 0.3, true);

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "Fisher Building, 343 S Dearborn St";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = FISHER_BUILDING_CENTRE;
  g.rotation.y = TURN;
  g.position.set((C[0] - origin[0]) * k + MID[0], 0, (origin[1] - C[1]) * M_LAT + MID[1]);
  return g;
}
