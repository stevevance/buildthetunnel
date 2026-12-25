/*
 * 50 S LaSalle St, Chicago: the Northern Trust Company Building, at the northwest corner of LaSalle and Monroe, as it stands today.
 * Exterior only: outside walls and roof. Frost & Granger, opened 1906; two plainer floors added on top in 1928 by Frost & Henderson.
 *
 * LaSalle (east) and Monroe (south) are street fronts in warm granite. The north side is on an alley, with the granite turning the corner.
 * The west side is a party wall against the bank's 1960s annex, a separate outline (way 124865495) that this model leaves alone.
 *
 * Measured: outline and center (OpenStreetMap way 124865489); roof and penthouse heights and plans (2022 LiDAR); roof parts (2025 aerial).
 * Scaled from a 2021 photo with a camera fitted to the outline and roof height: bays, columns, windows and ledges, about 0.3 m near the corner
 *   and 0.5 m at the far ends. The LaSalle bays are taken as symmetric.
 * Assumed: the alley front past its first window column; the penthouses' walls; depths; the Monroe ground floor behind a 2021 scaffold, taken from
 *   a 2011 photo; aging. Left out: signs, lettering, plaques, lamps, flags. Medallions and panels are plain relief.
 * Replaces OpenStreetMap way 124865489. Sources and licenses: 50-s-lasalle.md. 32,490 triangles, 20 materials.
 *
 * Local metres: x east, y up, z south; y = 0 is the sidewalk, as in the neighboring models. Inside the builder, u runs east along Monroe St
 * and v south along LaSalle St, turned TURN from true east and south.
 */
export const LASALLE_50_CENTRE = [-87.632623, 41.88103];
export const LASALLE_50_BBOX = [-87.632768, 41.880759, -87.632464, 41.881301];   // west, south, east, north: the cornices included

const M_LAT = 111070;
const TURN = 0.0159;                                               // the street grid's turn, radians
/* OpenStreetMap's corners, longitude and latitude. */
const RING = [[-87.6324912, 41.8812893], [-87.6324813, 41.8808214], [-87.6324803, 41.8807741], [-87.632755, 41.8807708], [-87.6327659, 41.8812779], [-87.6327661, 41.8812861]];
/* The walls in the turned frame. */
const W = -11.39, E = 11.39, N = -28.615, S = 28.615;
/* Bay spacing on LaSalle and on Monroe, and how far the long middle parts sit behind the corner blocks. */
const PL = 4.9, PM = 4.76, BACK = 0.25;
/*
 * Heights: plinth, top of the grooved ground floor, top of the first ledge, column bases, top of the columns, top of the great cornice,
 * ledge under the added floors, underside of the top cornice, roof, top edge.
 */
const PLINTH = 1.35, GROOVED = 5.5, LEDGE = 6.75, BASES = 7.62, HEAD = 18.1, CORNICE = 21.4, SILL = 23.85, CROWN = 30.9, ROOF = 31.65, TOP = 31.9;

/* The outline this model replaces, as a closed ring of local metres round origin. */
export function laSalle50BuildingFootprints(origin = LASALLE_50_CENTRE) {
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180);
  return [[...RING, RING[0]].flatMap(([lon, lat]) => [(lon - origin[0]) * k, (origin[1] - lat) * M_LAT])];
}

export function buildLaSalle50({ THREE, origin = LASALLE_50_CENTRE } = {}) {
  /* ---------- textures and materials ---------- */
  /* A repeatable random number from 0 to 1. */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const tone = (c, t) => "rgb(" + c.map((v) => Math.round(v + t)).join() + ")";
  /* A canvas texture painted by paint(context, width, height). */
  const canvas = (w, h, paint) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  /* Stone in eight courses of four blocks, each a slightly different tone, with thin joints and faint weathering. */
  const blocks = (base, joint, vary) => canvas(1024, 1024, (g, w) => {
    for (let r = 0; r < 8; r++) for (let i = -1; i < 4; i++) {
      const x = i * 256 + (r % 2) * 128, y = r * 128, q = ((i + 4) % 4) * 7 + r * 31; g.fillStyle = tone([base[0] + (hash(q + 3) - 0.5) * 8, base[1], base[2] - (hash(q + 5) - 0.5) * 12], (hash(q) - 0.5) * vary); g.fillRect(x, y, 256, 128);
      g.fillStyle = joint; g.fillRect(x, y, 256, 3); g.fillRect(x, y, 3, 128);
    }
    for (let i = 0; i < 50; i++) { g.fillStyle = "rgba(96,70,44,0.035)"; g.fillRect(hash(i) * w, hash(i + 50) * w, 20 + hash(i + 9) * 90, 100 + hash(i + 7) * 260); }
  });
  /* The carved band: upright tongues between two fillets. */
  const band = canvas(256, 128, (g, w, h) => {
    g.fillStyle = "#b99a78"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) { g.fillStyle = "rgba(88,62,38,0.5)"; g.beginPath(); g.ellipse(32 + i * 64, 66, 25, 42, 0, 0, 7); g.fill(); g.fillStyle = "#cfb290"; g.beginPath(); g.ellipse(32 + i * 64, 62, 16, 34, 0, 0, 7); g.fill(); g.fillStyle = "rgba(88,62,38,0.45)"; g.fillRect(i * 64 - 2, 24, 4, 84); }
    g.fillStyle = "#d2b593"; g.fillRect(0, 0, w, 14); g.fillStyle = "rgba(88,62,38,0.5)"; g.fillRect(0, 14, w, 5); g.fillRect(0, h - 8, w, 8);
  });
  /* A row of plain round bosses in a frame, between the two floors behind the columns. */
  const bosses = canvas(512, 128, (g, w, h) => {
    g.fillStyle = "#c3a27e"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(88,62,38,0.55)"; g.lineWidth = 5; g.strokeRect(8, 12, w - 16, h - 24);
    for (let i = 0; i < 5; i++) { const x = 64 + i * 96; g.fillStyle = "rgba(88,62,38,0.5)"; g.beginPath(); g.arc(x + 3, 68, 33, 0, 7); g.fill(); g.fillStyle = "#d6b996"; g.beginPath(); g.arc(x, 64, 28, 0, 7); g.fill(); }
  });
  /* Four windows side by side: three dark-framed lights each, with sky and curtains. */
  const lights = canvas(1024, 256, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = g.createLinearGradient(x, 0, x + 200, h); s.addColorStop(0, tone([118, 128, 134], hash(i) * 20)); s.addColorStop(0.5, tone([74, 82, 88], hash(i + 4) * 24)); s.addColorStop(1, tone([98, 104, 104], hash(i + 8) * 20)); g.fillStyle = s; g.fillRect(x, 0, 256, h);
      for (let j = 0; j < 3; j++) if (hash(i * 7 + j * 3) > 0.45) { g.fillStyle = "rgba(214,206,190," + (0.25 + hash(i + j) * 0.35) + ")"; g.fillRect(x + 12 + j * 82 + hash(j + i * 3) * 30, 8, 24 + hash(j * 5 + i) * 26, h - 16); }
      g.fillStyle = "#2b2d30"; for (const q of [0, 80, 164, 244]) g.fillRect(x + q, 0, 12, h); g.fillRect(x, 0, 256, 12); g.fillRect(x, h - 14, 256, 14);
    }
  });
  /* Four tall windows behind the columns: two dark-framed lights with a dark shade over the top. */
  const tall = canvas(1024, 512, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      const x = i * 256, s = g.createLinearGradient(x, 0, x + 160, h); s.addColorStop(0, "#3a3e41"); s.addColorStop(0.55, tone([86, 88, 84], hash(i) * 22)); s.addColorStop(1, "#45494a"); g.fillStyle = s; g.fillRect(x, 0, 256, h);
      g.fillStyle = "rgba(198,186,160,0.35)"; g.fillRect(x + 30 + hash(i + 2) * 40, 150, 34, h - 160); g.fillRect(x + 170, 150, 22 + hash(i + 6) * 30, h - 160);
      g.fillStyle = "#2f2c31"; g.fillRect(x, 0, 256, 130 + (i % 2) * 24); g.fillStyle = "#222325"; for (const q of [0, 120, 242]) g.fillRect(x + q, 0, 14, h); g.fillRect(x, 0, 256, 14); g.fillRect(x, h - 16, 256, 16);
    }
  });
  /* The dark metal panel between the added floors: three squares, each with a ring and a cross. */
  const metal = canvas(384, 192, (g, w, h) => {
    g.fillStyle = "#45444c"; g.fillRect(0, 0, w, h); g.fillStyle = "#33323a"; g.fillRect(0, 0, w, 12); g.fillRect(0, h - 12, w, 12);
    for (let i = 0; i < 3; i++) { const x = 64 + i * 128; g.strokeStyle = "#6c6a75"; g.lineWidth = 7; g.strokeRect(x - 52, 30, 104, 132); g.beginPath(); g.arc(x, 96, 34, 0, 7); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(x - 44, 42); g.lineTo(x + 44, 150); g.moveTo(x + 44, 42); g.lineTo(x - 44, 150); g.stroke(); }
  });
  /* Dark metalwork over the ground floor windows: close upright bars. */
  const bars = canvas(256, 256, (g, w, h) => { g.fillStyle = "#1d1f22"; g.fillRect(0, 0, w, h); g.fillStyle = "#41444a"; for (let i = 0; i < 16; i++) g.fillRect(i * 16 + 5, 0, 5, h); g.fillStyle = "#33363b"; for (const y of [0, 124, 246]) g.fillRect(0, y, w, 10); });
  /* The gray roof covering, with faint sheets and stains. */
  const deck = canvas(512, 512, (g, w) => { g.fillStyle = "#adb5ab"; g.fillRect(0, 0, w, w); for (let i = 0; i < 40; i++) { g.fillStyle = hash(i) > 0.5 ? "rgba(88,94,84,0.05)" : "rgba(240,244,238,0.07)"; g.fillRect(hash(i + 7) * w, hash(i + 21) * w, 30 + hash(i + 3) * 120, 30 + hash(i + 13) * 120); } g.fillStyle = "rgba(92,98,92,0.22)"; for (let i = 0; i < 4; i++) g.fillRect(i * 128, 0, 2, w); });
  const mat = (map, color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ map, color, roughness, metalness });
  const M = {
    granite: mat(blocks([200, 174, 147], "rgba(108,80,56,0.42)", 11), 0xffffff, 0.9), trim: mat(null, 0xbea183, 0.9), dirty: mat(null, 0x967a61, 0.95), gray: mat(blocks([190, 181, 169], "rgba(96,86,74,0.42)", 12), 0xffffff, 0.9), grayTrim: mat(null, 0xb3a797, 0.9), crown: mat(null, 0x96887a, 0.9),
    band: mat(band, 0xffffff, 0.9), bosses: mat(bosses, 0xffffff, 0.9), lights: mat(lights, 0xffffff, 0.5, 0.05), tall: mat(tall, 0xffffff, 0.5, 0.05), metal: mat(metal, 0xffffff, 0.7, 0.15), bars: mat(bars, 0xffffff, 0.75, 0.15), dark: mat(null, 0x2a2b2e, 0.8), bronze: mat(null, 0x5d4c38, 0.7, 0.15),
    deck: mat(deck, 0xffffff, 0.95), coping: mat(null, 0xd9d8c8, 0.9), plaster: mat(null, 0xc4c2b6, 0.95), pad: mat(null, 0xe3e4dd, 0.9), paver: mat(null, 0x8d8b74, 0.95), unit: mat(null, 0xced1cf, 0.75, 0.1),
  };
  /* The size of one texture tile in metres, for faces mapped by distance. */
  const TILE = { granite: [6, 6], gray: [4.4, 4.4], band: [1.2, 0.6], deck: [6, 6] };

  /* ---------- geometry helpers ---------- */
  const heap = {};
  /* One flat convex face, corners counterclockwise from outside; uv has a pair for each corner. */
  const face = (m, pts, uv) => {
    const n = [0, 0, 0], h = heap[m] ??= { pos: [], nor: [], uv: [] };
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; n[0] += (p[1] - q[1]) * (p[2] + q[2]); n[1] += (p[2] - q[2]) * (p[0] + q[0]); n[2] += (p[0] - q[0]) * (p[1] + q[1]); }
    const l = Math.hypot(...n) || 1, k = n.map((v) => v / l);
    for (let i = 1; i + 1 < pts.length; i++) for (const j of [0, i, i + 1]) { h.pos.push(...pts[j]); h.nor.push(...k); h.uv.push(...(uv ? uv[j] : [0, 0])); }
  };
  /* A wall's own frame, from its left end a to its right end b as seen from outside. at(s, y, d): s metres from the left, y up, d out. */
  const seg = (a, b) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dz = (b[1] - a[1]) / L;
    return { L, at: (s, y, d = 0) => [a[0] + dx * s - dz * d, y, a[1] + dz * s + dx * d] };
  };
  const span = (m, s0, s1, y0, y1) => { const [w, h] = TILE[m] ?? [1, 1]; return [[s0 / w, y0 / h], [s1 / w, y0 / h], [s1 / w, y1 / h], [s0 / w, y1 / h]]; };
  /* A flat rectangle on a wall, d metres out. */
  const rect = (F, m, s0, s1, y0, y1, d = 0, uv) => face(m, [F.at(s0, y0, d), F.at(s1, y0, d), F.at(s1, y1, d), F.at(s0, y1, d)], uv ?? span(m, s0, s1, y0, y1));
  /* A box on a wall. faces picks from f(ront), l(eft), r(ight), t(op), b(ottom). */
  const box = (F, m, s0, s1, y0, y1, d0, d1, faces = "flrtb", uv) => {
    const p = F.at;
    if (faces.includes("f")) rect(F, m, s0, s1, y0, y1, d1, uv);
    if (faces.includes("l")) face(m, [p(s0, y0, d0), p(s0, y0, d1), p(s0, y1, d1), p(s0, y1, d0)], span(m, d0, d1, y0, y1));
    if (faces.includes("r")) face(m, [p(s1, y0, d1), p(s1, y0, d0), p(s1, y1, d0), p(s1, y1, d1)], span(m, d0, d1, y0, y1));
    if (faces.includes("t")) face(m, [p(s0, y1, d1), p(s1, y1, d1), p(s1, y1, d0), p(s0, y1, d0)], span(m, s0, s1, d0, d1));
    if (faces.includes("b")) face(m, [p(s0, y0, d0), p(s1, y0, d0), p(s1, y0, d1), p(s0, y0, d1)], span(m, s0, s1, d0, d1));
  };
  /* A level rectangle facing up, or down with down = true. */
  const flat = (m, u0, u1, v0, v1, y, down) => {
    const q = [[u0, v1], [u1, v1], [u1, v0], [u0, v0]], [w, h] = TILE[m] ?? [1, 1]; if (down) q.reverse();
    face(m, q.map(([u, v]) => [u, y, v]), q.map(([u, v]) => [u / w, v / h]));
  };
  /* The four walls of a rectangle in plan, each from its left end to its right end seen from outside: north, west, south, east. */
  const sides = (u0, u1, v0, v1) => [seg([u1, v0], [u0, v0]), seg([u0, v0], [u0, v1]), seg([u0, v1], [u1, v1]), seg([u1, v1], [u1, v0])];
  /* A plain block: four walls and a top. */
  const block = (m, u0, u1, v0, v1, y0, y1, top = m) => { for (const F of sides(u0, u1, v0, v1)) rect(F, m, 0, F.L, y0, y1); flat(top, u0, u1, v0, v1, y1); };
  /* An upright drum with a flat top. */
  const drum = (m, u, v, r, y0, y1, n, top = m) => {
    const p = (i) => [u + r * Math.cos(i / n * 2 * Math.PI), v - r * Math.sin(i / n * 2 * Math.PI)], ring = Array.from({ length: n }, (_, i) => p(i));
    for (let i = 0; i < n; i++) { const F = seg(ring[i], ring[(i + 1) % n]); rect(F, m, 0, F.L, y0, y1); }
    face(top, ring.map(([a, b]) => [a, y1, b]));
  };
  /* The four sides of an opening from a to b and y0 to y1, dep metres deep. ends picks from l(eft), r(ight), s(ill), h(ead). */
  const jambs = (F, m, a, b, y0, y1, dep, ends = "lrsh", d = 0) => {
    const p = F.at, i = d - dep;
    if (ends.includes("l")) face(m, [p(a, y0, d), p(a, y0, i), p(a, y1, i), p(a, y1, d)]);
    if (ends.includes("r")) face(m, [p(b, y0, i), p(b, y0, d), p(b, y1, d), p(b, y1, i)]);
    if (ends.includes("s")) face(m, [p(a, y0, d), p(b, y0, d), p(b, y0, i), p(a, y0, i)]);
    if (ends.includes("h")) face(m, [p(a, y1, i), p(b, y1, i), p(b, y1, d), p(a, y1, d)]);
  };

  /* A turned shape, smooth all round: profile holds [radius, height] pairs from the bottom up. */
  const turned = (m, u, v, y, profile, n) => {
    const h = heap[m] ??= { pos: [], nor: [], uv: [] };
    for (let j = 0; j + 1 < profile.length; j++) {
      const [r0, y0] = profile[j], [r1, y1] = profile[j + 1], l = Math.hypot(y1 - y0, r0 - r1) || 1, ny = (r0 - r1) / l, nr = (y1 - y0) / l;
      for (let i = 0; i < n; i++) {
        const c = (k, r, q) => { const t = k / n * 2 * Math.PI; h.pos.push(u + r * Math.cos(t), y + q, v - r * Math.sin(t)); h.nor.push(nr * Math.cos(t), ny, -nr * Math.sin(t)); h.uv.push(k / n * 0.7, (y + q) / 6); };
        c(i, r0, y0); c(i + 1, r0, y0); c(i + 1, r1, y1); c(i, r0, y0); c(i + 1, r1, y1); c(i, r1, y1);
      }
    }
  };
  /* A roll lying along a wall from s0 to s1, for scrolls and brackets. */
  const roll = (F, m, s0, s1, y, d, r, n = 12) => {
    const p = (i, s) => F.at(s, y + r * Math.sin(i / n * 2 * Math.PI), d + r * Math.cos(i / n * 2 * Math.PI));
    for (let i = 0; i < n; i++) face(m, [p(i, s0), p(i, s1), p(i + 1, s1), p(i + 1, s0)]);
    face(m, Array.from({ length: n }, (_, i) => p(i, s1)).reverse()); face(m, Array.from({ length: n }, (_, i) => p(i, s0)));
  };
  /* A disk on a wall: a rim and a flat face. */
  const disk = (F, m, s, y, r, d0, d1, n = 16) => { const p = (i, d) => F.at(s + r * Math.cos(i / n * 2 * Math.PI), y + r * Math.sin(i / n * 2 * Math.PI), d); for (let i = 0; i < n; i++) face(m, [p(i, d1), p(i, d0), p(i + 1, d0), p(i + 1, d1)]); face(m, Array.from({ length: n }, (_, i) => p(i, d1))); };
  /* One of four windows painted side by side, picked by number. */
  const glass = (F, m, a, b, y0, y1, d, n) => { const i = Math.floor(hash(n) * 4) / 4; rect(F, m, a, b, y0, y1, d, [[i, 0], [i + 0.25, 0], [i + 0.25, 1], [i, 1]]); };
  /* A flat piece of wall d metres out, with openings [from, to, bottom, top, depth, true for a door without a sill] side by side in it. */
  const wall = (F, m, a, b, y0, y1, d, ops = [], side = "trim") => {
    let s = a;
    for (const [p, q, lo, hi, dep, door] of ops.filter((o) => o[0] >= a - 0.01 && o[1] <= b + 0.01).sort((x, y) => x[0] - y[0])) {
      if (p > s + 0.001) rect(F, m, s, p, y0, y1, d); if (lo > y0) rect(F, m, p, q, y0, lo, d); if (hi < y1) rect(F, m, p, q, hi, y1, d);
      jambs(F, side, p, q, lo, hi, dep, "lr" + (door ? "" : "s") + "h", d); s = q;
    }
    if (b > s + 0.001) rect(F, m, s, b, y0, y1, d);
  };

  /* ---------- the three open sides ---------- */
  /* Each runs from its left end to its right end seen from outside. A zone is [from, to, distance out]; corner blocks stand forward. */
  const monroe = { F: seg([W, S], [E, S]), id: 1 }, lasalle = { F: seg([E, S], [E, N]), id: 2 }, alley = { F: seg([E, N], [W, N]), id: 3 };
  const LM = monroe.F.L, LL = lasalle.F.L, MID = LL / 2, A = 10.4, STRIP = 1.66;
  monroe.zones = [[0, LM - STRIP, -BACK], [LM - STRIP, LM, 0]]; lasalle.zones = [[0, A, 0], [A, LL - A, -BACK], [LL - A, LL, 0]]; alley.zones = [[0, STRIP, 0], [STRIP, LM, -BACK]];
  /* Bay centers. On LaSalle: one in each corner block and seven between; the first of the seven is a doorway at street level. */
  const mc = [-1, 0, 1].map((k) => LM - 12.25 + k * PM), lc = [-3, -2, -1, 0, 1, 2, 3].map((k) => MID + k * PL), P0 = 5, P1 = LL - 5, ac = [5.8, 11.9, 18];
  monroe.tops = mc; lasalle.tops = [P0, ...lc, P1]; alley.tops = ac;
  /* Street-level openings. */
  const HD = PLINTH + 5 * (GROOVED - PLINTH) / 7;
  monroe.base = [[mc[1] - 1.15, mc[1] + 1.15, PLINTH, HD, 0.4]];
  lasalle.base = [[P0 - 1.1, P0 + 1.1, 0, 5, 1.1], [lc[0] - 1, lc[0] + 1, 0, HD, 0.6], ...lc.slice(1).map((c) => [c - 1, c + 1, PLINTH, HD, 0.4]), [P1 - 1, P1 + 1, 0, HD, 0.6]];
  alley.base = ac.map((c) => [c - 0.9, c + 0.9, PLINTH, HD, 0.4]);
  /* The colonnades: [from, to, distance out, column centers, window centers]. */
  monroe.halls = [[LM - 20.4, LM - 4.1, -BACK, [-1.5, -0.5, 0.5, 1.5].map((k) => mc[1] + k * PM), mc]];
  lasalle.halls = [[2.05, 8, 0, [P0 - 2.15, P0 + 2.15], [P0]], [A, LL - A, -BACK, [-3.5, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5].map((k) => MID + k * PL), lc], [LL - 8, LL - 2.05, 0, [P1 - 2.15, P1 + 2.15], [P1]]];
  alley.halls = [];
  /* The flat pilasters between the added floors' windows, each with a medallion above. */
  monroe.strips = [LM - 20.4, mc[0] + PM / 2, mc[1] + PM / 2, LM - 4.1]; lasalle.strips = [1.25, 8.8, ...[-3.45, -2.5, -1.5, -0.5, 0.5, 1.5, 2.5, 3.45].map((k) => MID + k * PL), LL - 8.8, LL - 1.25]; alley.strips = [];
  const fronts = [monroe, lasalle, alley];
  /*
   * The stretches of a front at a plane o metres out from its zones, with the ends moved where it turns a corner. Bands that stand
   * out are carried round the corner by the Monroe and alley sides, so LaSalle's stop at the wall line.
   */
  const runs = (f, o, limit = LM) => f.zones.map(([a, b, d], i) => {
    const last = i === f.zones.length - 1, t = f.id === 2 ? Math.min(o, 0) : o;
    return [i === 0 && f.id > 1 ? a - t : a, last && f.id < 3 ? b + t : f.id === 3 ? Math.min(b, limit) : b, d, i, last];
  });
  /* A band round all three sides from y0 to y1, standing p metres out and reaching in metres back into the wall. */
  const belt = (m, y0, y1, p, { back = 0, faces = "ftb", limit = LM, inner = false } = {}) => fronts.forEach((f) => runs(f, back ? -back : p, limit).forEach(([a, b, d, i, last]) => {
    if (back && f.id === 1 && last) b = LM + p; if (back && f.id === 3 && !i) a = -p;
    const stands = d === 0, end = (stands && i > 0 ? "l" : "") + (stands && !last ? "r" : "") + (f.id === 1 && !i ? "l" : "") + (f.id === 1 && last ? "r" : "") + (f.id === 3 && !i ? "l" : "") + (f.id === 3 && last ? "r" : "");
    box(f.F, m, a, b, y0, y1, d - back, d + p, faces + end);
    if (inner) face(m, [f.F.at(b, y0, d - back), f.F.at(a, y0, d - back), f.F.at(a, y1, d - back), f.F.at(b, y1, d - back)]);
  }));
  /* The narrow side faces where a corner block stands forward of the wall beside it. */
  const steps = (m, y0, y1, o = 0) => {
    for (const [F, s, dir] of [[monroe.F, LM - STRIP, "l"], [lasalle.F, A, "r"], [lasalle.F, LL - A, "l"], [alley.F, STRIP, "r"]]) box(F, m, s, s, y0, y1, o - BACK, o, dir);
  };

  for (const f of fronts) {
    const { F, id } = f, H = (GROOVED - PLINTH) / 7;
    for (const [a, b, d, i, last] of runs(f, 0)) {
      /* Ground floor: a smooth plinth, then seven courses with deep grooves between them. */
      const ops = f.base.filter((o) => o[0] > a && o[1] < b), gaps = (y) => { const o = ops.filter((q) => q[2] < y - 0.01 && q[3] > y + 0.01), r = []; let s = a; for (const q of o) { r.push([s, q[0]]); s = q[1]; } r.push([s, b]); return r; };
      const lo = id === 3 && !i ? -0.1 : 0, hi = id === 1 && last ? 0.1 : 0;
      gaps(PLINTH / 2).forEach(([p, q]) => box(F, "granite", p === a ? p + lo : p, q === b ? q + hi : q, 0, PLINTH, d - 0.07, d + 0.1, "flrt"));
      wall(F, "dirty", a, b, PLINTH, GROOVED, d - 0.07, ops.map(([p, q, y0, y1, dep]) => [p, q, Math.max(y0, PLINTH), y1, dep - 0.07, y0 === 0]));
      for (const o of ops) if (o[2] === 0) jambs(F, "trim", o[0], o[1], 0, PLINTH, o[4] - 0.07, "lr", d - 0.07);
      for (let c = 0; c < 7; c++) { const y = PLINTH + c * H; gaps(y + H / 2).forEach(([p, q]) => box(F, "granite", p, q, y + (c ? 0.04 : 0.02), y + H - 0.04, d - 0.07, d, "flrtb")); }
      /* From the first ledge to the top of the columns, open where the colonnades are; then plain to the ledge under the added floors. */
      const halls = f.halls.filter((h) => h[0] >= a - 0.01 && h[1] <= b + 0.01);
      if (id < 3) wall(F, "granite", a, b, LEDGE, HEAD, d, halls.map((h) => [h[0], h[1], LEDGE, HEAD, 1.55]), "granite");
      else {
        const w = f.tops.map((c) => [c - 1, c + 1]).filter((q) => q[0] > a && q[1] < b);
        wall(F, "granite", a, b, LEDGE, 14, d, w.map(([p, q]) => [p, q, 8.2, 12.85, 0.3])); wall(F, "granite", a, b, 14, HEAD, d, w.map(([p, q]) => [p, q, 15.15, 17.6, 0.3]));
        w.forEach(([p, q], j) => { glass(F, "tall", p, q, 8.2, 12.85, d - 0.3, j + 40); glass(F, "lights", p, q, 15.15, 17.6, d - 0.3, j + 50); });
      }
      rect(F, "granite", a, b, HEAD, CORNICE, d);
      const wins = f.tops.map((c) => [c - 1.43, c + 1.43, c]).filter((q) => q[0] > a && q[1] < b);
      /* The parapet of the first building, with a balustrade under each window of the added floors. */
      wall(F, "granite", a, b, CORNICE, 23.6, d, id < 3 ? wins.map(([p, q]) => [p, q, 22.5, 23.6, 0.42]) : []);
      if (id < 3) for (const [p, q] of wins) for (let k = 0; k < 9; k++) { const [u, , v] = F.at(p + (k + 0.5) * (q - p) / 9, 0, d - 0.17); turned("trim", u, v, 22.5, [[0.08, 0], [0.13, 0.32], [0.07, 0.72], [0.12, 1.1]], 6); }
    }
    /* The added floors: gray stone, tall windows in two parts with a dark metal panel between, and flat pilasters with medallions. */
    for (const [a, b, d] of runs(f, -0.2)) {
      const wins = f.tops.filter((c) => c > a && c < b), D = d - 0.2;
      wall(F, "gray", a, b, SILL, CROWN, D, wins.map((c) => [c - 1.43, c + 1.43, SILL, 29.9, 0.28]), "grayTrim");
      wins.forEach((c, j) => {
        glass(F, "lights", c - 1.43, c + 1.43, SILL, 26.2, D - 0.28, j * 3 + id * 11); glass(F, "lights", c - 1.43, c + 1.43, 27.85, 29.9, D - 0.28, j * 5 + id * 17); box(F, "metal", c - 1.43, c + 1.43, 26.2, 27.85, D - 0.28, D - 0.14, "ftb", [[0, 0], [1, 0], [1, 1], [0, 1]]);
        box(F, "dark", c - 1.43, c + 1.43, 26.1, 26.25, D - 0.28, D - 0.08, "ftb"); box(F, "dark", c - 1.43, c + 1.43, 27.78, 27.93, D - 0.28, D - 0.08, "ftb");
      });
      for (const s of f.strips.filter((q) => q > a && q < b)) { box(F, "gray", s - 0.6, s + 0.6, SILL, 29.85, D, D + 0.06, "flrt"); box(F, "grayTrim", s - 0.7, s + 0.7, 29.85, 29.95, D, D + 0.1); disk(F, "grayTrim", s, 30.42, 0.38, D, D + 0.08); disk(F, "crown", s, 30.42, 0.27, D + 0.08, D + 0.13, 12); }
    }
  }
  steps("granite", 0, 23.6); steps("gray", SILL, CROWN, -0.2);

  /* ---------- ledges and cornices, lowest first ---------- */
  belt("band", GROOVED, 6.1, 0.06, { faces: "f" }); belt("trim", 6.1, 6.32, 0.28); belt("trim", 6.32, LEDGE, 0.48);
  const cut = { limit: 4.2 };
  belt("trim", HEAD, 18.42, 0.05, cut); belt("trim", 18.42, 18.8, 0.1, cut); belt("trim", 18.8, 19, 0.17, cut); belt("dirty", 19, 19.14, 0.26, cut);
  belt("dirty", 20.1, 20.46, 0.14, cut); belt("trim", 20.46, 20.62, 0.36, cut); belt("dirty", 20.62, 20.92, 0.4, { ...cut, faces: "f" }); belt("trim", 20.92, 21.12, 1.02, cut); belt("trim", 21.12, CORNICE, 1.18, cut);
  box(alley.F, "trim", 4.2, LM, 20.9, CORNICE, -BACK, 0.05, "flrtb"); box(alley.F, "trim", 4.2, LM, 18.8, 19.14, -BACK, -0.1, "flrtb");
  belt("trim", 23.6, SILL, 0.1, { back: 0.3 });
  belt("crown", CROWN, 31.15, -0.08, { back: 0.3, faces: "fb" }); belt("grayTrim", 31.15, 31.45, 0.08, { back: 0.3, faces: "fb" }); belt("crown", 31.45, TOP, 0.26, { back: 0.75, inner: true });
  /* Small blocks under the great cornice, and the big brackets that carry it, evenly spaced along each stretch. */
  for (const f of fronts) for (const [a, b, d, i, last] of runs(f, 0, 4.2)) {
    const lo = f.id === 3 && !i ? -0.14 : 0, hi = f.id === 1 && last ? 0.14 : 0, teeth = Math.round((b - a) / 0.34), big = Math.max(2, Math.round((b - a) / 0.98));
    for (let k = 0; k < teeth; k++) { const s = a + lo + (k + 0.5) * (b + hi - a - lo) / teeth; box(f.F, "trim", s - 0.1, s + 0.1, 20.2, 20.44, d + 0.14, d + 0.31, "flrb"); }
    for (let k = 0; k < big; k++) { const s = a + (k + 0.5) * (b - a) / big; box(f.F, "trim", s - 0.2, s + 0.2, 20.64, 20.92, d + 0.4, d + 0.92, "flrb"); }
  }

  /* ---------- the colonnades ---------- */
  /* An Ionic column at s metres along a front, on a square block: round base, shaft narrowing upward, scrolls under a flat slab. */
  const column = (F, s, d) => {
    const c = d - 0.8, [u, , v] = F.at(s, 0, c);
    box(F, "trim", s - 0.78, s + 0.78, BASES, 7.82, c - 0.75, c + 0.78, "flrt"); turned("trim", u, v, 7.82, [[0.77, 0], [0.8, 0.1], [0.77, 0.2], [0.7, 0.24], [0.74, 0.36], [0.68, 0.42]], 24);
    turned("granite", u, v, 8.24, [[0.675, 0], [0.665, 3], [0.62, 6.4], [0.575, 9]], 28); turned("trim", u, v, 17.24, [[0.62, 0], [0.62, 0.08], [0.6, 0.1], [0.72, 0.5]], 20);
    box(F, "trim", s - 0.74, s + 0.74, 17.92, HEAD, c - 0.74, c + 0.74, "flrb"); box(F, "trim", s - 0.55, s + 0.55, 17.6, 17.92, c - 0.6, c + 0.66, "flrb");
    /* The scrolls: a round drum at each side of the front, with a small eye. */
    for (const q of [-0.52, 0.52]) { disk(F, "trim", s + q, 17.6, 0.31, c - 0.6, c + 0.76, 14); disk(F, "dirty", s + q, 17.6, 0.2, c + 0.76, c + 0.79, 10); disk(F, "trim", s + q, 17.6, 0.1, c + 0.79, c + 0.84, 8); }
  };
  /* A balustrade from a to b: base, rail and turned posts, dc metres out at its middle. */
  const rail = (F, a, b, dc, y0 = LEDGE) => {
    box(F, "trim", a, b, y0, y0 + 0.14, dc - 0.17, dc + 0.17, "flrt"); box(F, "trim", a, b, BASES - 0.15, BASES + 0.02, dc - 0.18, dc + 0.18, "flrtb");
    const n = Math.max(2, Math.round((b - a) / 0.32)); for (let i = 0; i < n; i++) { const [u, , v] = F.at(a + (i + 0.5) * (b - a) / n, 0, dc); turned("trim", u, v, y0 + 0.14, [[0.07, 0], [0.12, 0.17], [0.06, 0.42], [0.1, BASES - y0 - 0.29]], 6); }
  };
  for (const f of [monroe, lasalle]) f.halls.forEach(([a, b, d, cols, wins], h) => {
    const F = f.F, back = d - 1.55, w = wins.map((c) => [c - 1.18, c + 1.18]);
    /* The wall behind the columns: tall framed windows, a ledge with a row of bosses, and a smaller window above. */
    wall(F, "granite", a, b, LEDGE, 14, back, w.map(([p, q]) => [p, q, 7.9, 12.85, 0.3])); wall(F, "granite", a, b, 14, HEAD, back, w.map(([p, q]) => [p, q, 15.12, 17.8, 0.3]));
    w.forEach(([p, q], i) => {
      glass(F, "tall", p, q, 7.9, 12.85, back - 0.3, i * 3 + h * 7 + f.id); glass(F, "lights", p, q, 15.12, 17.8, back - 0.3, i * 5 + h * 9 + f.id * 3);
      box(F, "trim", p - 0.32, p, 7.5, 13.17, back, back + 0.13, "flrt"); box(F, "trim", q, q + 0.32, 7.5, 13.17, back, back + 0.13, "flrt"); box(F, "trim", p, q, 12.85, 13.17, back, back + 0.13, "ftb");
      for (const [x, y] of [[p - 0.2, p], [q, q + 0.2]]) box(F, "trim", x, y, 15.1, 18, back, back + 0.1, "flr");
      box(F, "bosses", p - 0.4, q + 0.4, 13.72, 14.68, back, back + 0.16, "flrtb", [[0, 0], [1, 0], [1, 1], [0, 1]]);
    });
    box(F, "trim", a, b, 13.45, 13.62, back, back + 0.24, "ftb"); box(F, "trim", a, b, 14.78, 15.08, back, back + 0.32, "ftb");
    /* The columns on their blocks, with balustrades between the blocks. */
    const blocks = cols.map((c) => [Math.max(a, c - 0.8), Math.min(b, c + 0.8)]); blocks.forEach(([p, q]) => box(F, "granite", p, q, LEDGE, BASES, back + 0.05, d - 0.01, "flrt")); cols.forEach((c) => column(F, c, d));
    for (let i = 0; i + 1 < blocks.length; i++) if (!(h !== 1 && f.id === 2) && !(f.id === 1 && i === 1)) rail(F, blocks[i][1], blocks[i + 1][0], d - 0.2);
  });
  /* Each pier's molded foot and its carved band at the height of the capitals. The band turns the corners. */
  for (const [f, a, b, d, l, r] of [[monroe, 0, LM - 20.4, -BACK, 0, 0], [monroe, LM - 4.1, LM - STRIP, -BACK, 0, 0], [monroe, LM - STRIP, LM, 0, 0, 1], [lasalle, 0, 2.05, 0, 0, 0], [lasalle, 8, A, 0, 0, 0], [lasalle, LL - A, LL - 8, 0, 0, 0], [lasalle, LL - 2.05, LL, 0, 0, 0], [alley, 0, STRIP, 0, 1, 0]])
    for (const [m, y0, y1, p] of [["granite", LEDGE, 7.42, 0.1], ["trim", 7.42, BASES, 0.06], ["band", 17.3, 17.95, 0.07], ["trim", 17.95, 18.1, 0.12]]) box(f.F, m, a - l * p, b + r * p, y0, y1, d, d + p, "flrtb");

  /* ---------- street level ---------- */
  /* What fills an opening: dark doors, or glass behind dark metalwork that swells out over its lower half on LaSalle. */
  for (const f of fronts) f.base.forEach(([a, b, y0, y1, dep], i) => {
    const F = f.F, d = f.zones.find((z) => a > z[0] && b < z[1])[2], c = (a + b) / 2;
    if (y0 === 0) { const back = d - dep; rect(F, f.id === 2 && i === 0 ? "bronze" : "dark", a, b, 0, y1, back); for (const q of [-0.72, 0, 0.72]) box(F, i ? "bars" : "dark", c + q - 0.05, c + q + 0.05, 0.05, y1 - 0.9, back, back + 0.08, "flrt"); box(F, i ? "bars" : "dark", a, b, y1 - 0.9, y1 - 0.72, back, back + 0.1, "ftb"); face("trim", [F.at(a, 0.06, d + 0.05), F.at(b, 0.06, d + 0.05), F.at(b, 0.06, back), F.at(a, 0.06, back)]); }
    else if (f.id !== 2) glass(F, "tall", a, b, y0, y1, d - dep, i + f.id * 21);
    else {
      const line = [[y0 + 0.05, 0.2], [1.6, 0.28], [1.85, 0.3], [2.15, 0.24], [2.5, 0.1], [2.85, -0.06], [3.1, -0.1], [y1, -0.12]], x0 = a + 0.06, x1 = b - 0.06;
      for (let k = 0; k + 1 < line.length; k++) { const [p, o] = line[k], [q, r] = line[k + 1]; face("bars", [F.at(x0, p, d + o), F.at(x1, p, d + o), F.at(x1, q, d + r), F.at(x0, q, d + r)], [[0, p / 3], [1, p / 3], [1, q / 3], [0, q / 3]]); face("dark", [F.at(x0, p, d - 0.2), F.at(x0, p, d + o), F.at(x0, q, d + r), F.at(x0, q, d - 0.2)]); face("dark", [F.at(x1, p, d + o), F.at(x1, p, d - 0.2), F.at(x1, q, d - 0.2), F.at(x1, q, d + r)]); }
      face("dark", [F.at(x0, y0 + 0.05, d - 0.2), F.at(x1, y0 + 0.05, d - 0.2), F.at(x1, y0 + 0.05, d + 0.2), F.at(x0, y0 + 0.05, d + 0.2)]);
    }
    /* A flat arch of splayed stones over each opening on the two streets, with a scrolled keystone. */
    if (f.id < 3 && !(f.id === 2 && i === 0)) {
      const h = b - c, arch = [[-h, y1], [-0.24, y1], [-0.32, GROOVED - 0.1], [-h - 0.55, GROOVED - 0.1]];
      for (const s of [1, -1]) { const q = arch.map(([x, y]) => [c + s * x, y]); if (s < 0) q.reverse(); face("trim", q.map(([x, y]) => F.at(x, y, d + 0.06))); }
      box(F, "trim", c - 0.24, c + 0.24, y1 - 0.08, GROOVED, d - 0.07, d + 0.2, "flrb"); roll(F, "trim", c - 0.27, c + 0.27, GROOVED - 0.25, d + 0.2, 0.2, 10);
    }
  });
  /* The balconies: a slab on two scrolled brackets with a balustrade on its front, over both LaSalle entrances and the middle of Monroe. */
  for (const [f, c, d, grand] of [[lasalle, P0, 0, true], [lasalle, P1, 0, false], [monroe, mc[1], -BACK, false]]) {
    const F = f.F, a = c - 2.85, b = c + 2.85, x = grand ? 1.75 : 1.95;
    box(F, "trim", a + 0.15, b - 0.15, 6.05, 6.3, d + 0.05, d + 0.85, "flrb"); box(F, "trim", a, b, 6.3, 6.82, d, d + 1.05);
    for (const s of [-1, 1]) {
      const m = c + s * x; roll(F, "trim", m - 0.3, m + 0.3, 5.72, d + 0.5, 0.33); roll(F, "trim", m - 0.27, m + 0.27, 5.2, d + 0.2, 0.22, 10); box(F, "trim", m - 0.25, m + 0.25, 5.3, 6.05, d, d + 0.42, "flrb");
      const e = s < 0 ? a + 0.08 : b - 0.53; box(F, "granite", e, e + 0.45, 6.82, BASES + 0.08, d + 0.52, d + 0.97, "flrtbf"); box(F, "granite", s < 0 ? e : e + 0.13, s < 0 ? e + 0.32 : e + 0.45, 6.82, BASES + 0.02, d + 0.1, d + 0.52, "lrt");
    }
    rail(F, a + 0.53, b - 0.53, d + 0.74, 6.82);
    if (grand) {
      /* The main entrance's stone frame: molded posts each side, a lintel, and a plain oval in relief above the doors. */
      for (const s of [-1, 1]) { const m = c + s * 1.75; box(F, "trim", m - 0.42, m + 0.42, 0, 1.2, d, d + 0.3, "flrt"); box(F, "granite", m - 0.36, m + 0.36, 1.2, 4.6, d, d + 0.22, "flr"); box(F, "trim", m - 0.42, m + 0.42, 4.6, 4.98, d, d + 0.32); const i = c + s * 1.2; box(F, "trim", i - 0.14, i + 0.14, 0, 5, d - 0.1, d + 0.13, "flr"); }
      box(F, "trim", c - 1.34, c + 1.34, 5, 5.3, d, d + 0.18, "flrtb"); box(F, "granite", c - 1.34, c + 1.34, 5.3, 6.05, d, d + 0.14, "f"); disk(F, "trim", c, 5.62, 0.42, d + 0.14, d + 0.34, 18); disk(F, "dirty", c, 5.62, 0.27, d + 0.34, d + 0.37, 14);
    }
  }

  /* ---------- the party wall and the roof ---------- */
  {
    rect(seg([W + 0.04, N + BACK], [W + 0.04, S - BACK]), "plaster", 0, LL - 2 * BACK, 0, TOP - 0.02);
    flat("deck", W + 0.04, E - 0.5, N + 0.6, S - 0.6, ROOF); block("coping", W + 0.06, W + 0.45, 19.62, S - 1.25, ROOF, 31.85);
    /* A low block with a coping round its edge, open on top to a sunken deck. */
    const low = (u0, u1, v0, v1, y, lip) => {
      for (const F of sides(u0, u1, v0, v1)) rect(F, "plaster", 0, F.L, ROOF, y - 0.1); flat("deck", u0, u1, v0, v1, y);
      for (const [a, b, c, d] of [[u0 - 0.06, u1 + 0.06, v0 - 0.06, v0 + 0.3], [u0 - 0.06, u1 + 0.06, v1 - 0.3, v1 + 0.06], [u0 - 0.06, u0 + 0.3, v0 + 0.3, v1 - 0.3], [u1 - 0.3, u1 + 0.06, v0 + 0.3, v1 - 0.3]]) { block("coping", a, b, c, d, y - 0.12, y + lip); flat("coping", a, b, c, d, y - 0.12, true); }
    };
    /* The long penthouse on the party wall, its south part slightly higher, and the lower one beside it. */
    low(W + 0.12, -3.4, N + 1.05, 2.6, 35.42, 0.55); low(W + 0.12, -3.4, 2.7, 19.6, 35.8, 0.25); low(-3.28, 5.9, -21.8, -5.3, 33.17, 0.32);
    rect(seg([-3.33, 16.4], [-3.33, 15.3]), "dark", 0, 1.1, ROOF, 33.8); box(seg([5.9, -8], [5.9, -9.1]), "dark", 0, 1.1, ROOF, 32.95, 0, 0.05, "flrt");
    /* Pale membrane laid beside the lower penthouse. */
    block("pad", -0.5, 9, -5.2, -1.2, ROOF, ROOF + 0.08); block("pad", 6, 9, -10, -5.24, ROOF, ROOF + 0.08); block("pad", 7.5, 9.25, -13.8, -10.05, ROOF, ROOF + 0.12);
    /* Pavers under the window washers' lines and along the walkways. */
    const paver = (u, v, y = ROOF) => block("paver", u - 0.33, u + 0.33, v - 0.33, v + 0.33, y, y + 0.1);
    for (let i = 0; i < 11; i++) if (i < 7 || i > 9) paver(10.1 - i * 0.035, -25.8 + i * 2.4); for (let i = 0; i < 6; i++) paver(-2.7 + i * 2.15, -25.95); for (let i = 0; i < 6; i++) paver(-2.3 + i * 2.7, 3.1);
    for (const [u, v] of [[5.8, 7.1], [5.7, 10.9], [5.7, 15.1], [5.6, 19.3], [1.5, 19.3], [-2.4, 19.4]]) paver(u, v); paver(-6.75, 8.1, 35.8); paver(-5.1, 8.1, 35.8);
    /* Cooling units, in two sizes, each on a dark base with a dark fan on top. */
    for (const [a, b, c, d, h, y] of [[-2.1, -1.1, -23.6, -22.5, 0.9, ROOF], [-0.5, 0.6, -23.6, -22.5, 0.9, ROOF], [1.3, 3.5, -24.2, -22.6, 1.2, ROOF], [3.8, 5.1, -24, -22.7, 1.2, ROOF], [7, 8, -23.5, -20.2, 0.6, ROOF], [6.6, 7.4, -18.5, -17.3, 0.9, ROOF], [6.7, 7.4, -16.6, -15, 0.8, ROOF], [-2.5, -1.7, -4.9, -1, 0.7, ROOF], [-7.9, -6.8, 3.6, 6, 0.9, 35.8]]) {
      block("dark", a + 0.08, b - 0.08, c + 0.08, d - 0.08, y, y + 0.22); block("unit", a, b, c, d, y + 0.22, y + h); flat("unit", a, b, c, d, y + 0.22, true);
      const long = d - c > b - a, n = Math.max(1, Math.round(long ? (d - c) / (b - a) : (b - a) / (d - c))); if (h > 0.7) for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; drum("dark", long ? (a + b) / 2 : a + (b - a) * t, long ? c + (d - c) * t : (c + d) / 2, Math.min(b - a, d - c) * 0.34, y + h, y + h + 0.06, 12); }
    }
    /* A pipe loop on the south deck, a pipe on the long penthouse, and vents. */
    block("unit", 0.8, 1.15, 21.3, 23.3, ROOF + 0.05, ROOF + 0.6); block("unit", 4.3, 4.65, 21.3, 23.3, ROOF + 0.05, ROOF + 0.6); block("dark", 1.15, 4.3, 23, 23.3, ROOF + 0.05, ROOF + 0.45); for (const u of [0.98, 4.48]) drum("dark", u, 21.5, 0.3, ROOF + 0.6, ROOF + 1, 12);
    block("dark", -8.1, -5.3, 18, 18.35, 35.85, 36.2); drum("unit", -5.1, 18.17, 0.36, 35.8, 36.5, 12, "dark"); drum("dark", 3.1, 15.4, 0.3, ROOF, ROOF + 0.8, 12); drum("unit", 2.3, -20.6, 0.4, 33.17, 33.6, 12, "dark");
    for (const [u, v] of [[-8.7, -26], [-9.4, -22], [-5.4, -14.5], [-9, 9.6]]) drum("coping", u, v, 0.16, 35.4, 36.2, 8); for (const [u, v] of [[1.2, 9.6], [7.2, 14.9], [1.2, 14.9]]) drum("coping", u, v, 0.18, ROOF, ROOF + 0.5, 8);
  }

  /* ---------- one mesh per material ---------- */
  const g = new THREE.Group(); g.name = "50 S LaSalle St, Chicago";
  for (const [name, h] of Object.entries(heap)) {
    const b = new THREE.BufferGeometry();
    b.setAttribute("position", new THREE.Float32BufferAttribute(h.pos, 3)); b.setAttribute("normal", new THREE.Float32BufferAttribute(h.nor, 3)); b.setAttribute("uv", new THREE.Float32BufferAttribute(h.uv, 2));
    const mesh = new THREE.Mesh(b, M[name]); mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; g.add(mesh);
  }
  /* Turn to the street grid and move from this model's center to the caller's origin. */
  const k = 111320 * Math.cos(origin[1] * Math.PI / 180), C = LASALLE_50_CENTRE;
  g.rotation.y = TURN; g.position.set((C[0] - origin[0]) * k, 0, (origin[1] - C[1]) * M_LAT);
  return g;
}
