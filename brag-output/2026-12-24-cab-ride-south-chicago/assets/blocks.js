/*
 * The blocks along the line, so the lots aren't bare lawn: garage doors, front walks, shrubs, back fences and people on the
 * sidewalks. The buildings, streets and sidewalks are OpenStreetMap's; the small things on the lots are typical, not surveyed.
 */
export function buildBlocks({ THREE, scene, D, SB, gap, lit, batch, add, pairs, hash, mix, built, onX, in63, peopleKit, taken, stations = [] }) {
  const wood = batch(), paving = batch(), leaf = batch(), seg = [], people = [];
  for (const r of D.roads) { if (["footway", "path", "pedestrian", "cycleway", "steps"].includes(r.k)) continue; const q = pairs(r.p); for (let i = 0; i + 1 < q.length; i++) seg.push({ a: q[i], b: q[i + 1], w: r.w, alley: r.k === "service" }); }
  const grid = new Map(), key = (x, z) => Math.floor(x / 60) + "," + Math.floor(z / 60);
  for (const s of seg) { const n = Math.ceil(Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]) / 25) || 1, seen = new Set(); for (let i = 0; i <= n; i++) { const k = key(mix(s.a[0], s.b[0], i / n), mix(s.a[1], s.b[1], i / n)); if (!seen.has(k)) { seen.add(k); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(s); } } }
  const road = (x, z, alley) => { let best = null; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const s of grid.get(key(x + i * 60, z + j * 60)) || []) { if (alley !== undefined && s.alley !== alley) continue; const dx = s.b[0] - s.a[0], dz = s.b[1] - s.a[1], l2 = dx * dx + dz * dz || 1, u = Math.min(1, Math.max(0, ((x - s.a[0]) * dx + (z - s.a[1]) * dz) / l2)), p = [s.a[0] + dx * u, s.a[1] + dz * u], m = Math.hypot(p[0] - x, p[1] - z); if (!best || m < best.m) best = { m, p, w: s.w }; } return best; };
  const clearOf = (x, z) => { const k = SB.near(x, z), g = gap(k.d).side; return (k.side > Math.max(0, g) + 4.8 || k.side < Math.min(0, g) - 4.8) && !onX(k.d, 6); };
  for (const b of D.buildings) {
    if (b.d > 90 || b.s < 1300 || b.a > 330 || b.n || b.k === "roof" || b.k === "train_station" || taken.has(b.id)) continue;
    const q = pairs(b.p); if (q.length > 3 && Math.hypot(q[0][0] - q.at(-1)[0], q[0][1] - q.at(-1)[1]) < 0.05) q.pop();
    const cx = q.reduce((s, p) => s + p[0], 0) / q.length, cz = q.reduce((s, p) => s + p[1], 0) / q.length, h = hash(b.id % 1013); if (in63(cx, cz)) continue;
    const garage = b.a < 75, R = garage ? road(cx, cz) : road(cx, cz, false); if (!R || R.m > 45 || R.m < 1) continue;
    const v = [(R.p[0] - cx) / R.m, (R.p[1] - cz) / R.m];
    // the wall that faces the street (or the alley)
    let W = null; for (let i = 0; i < q.length; i++) { const a = q[i], c = q[(i + 1) % q.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 2.4) continue; let n = [(c[1] - a[1]) / L, -(c[0] - a[0]) / L]; const m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; if ((m[0] - cx) * n[0] + (m[1] - cz) * n[1] < 0) n = [-n[0], -n[1]]; const f = n[0] * v[0] + n[1] * v[1]; if (f > 0.6 && (!W || f * L > W.f * W.L)) W = { L, n, m, f, u: [(c[0] - a[0]) / L, (c[1] - a[1]) / L] }; }
    if (!W) continue; const P = (o, along) => [W.m[0] + W.n[0] * o + W.u[0] * along, W.m[1] + W.n[1] * o + W.u[1] * along], box = (B, o, along, y, hl, hy, hd) => { const p = P(o, along); B.box(p[0], y, p[1], hl, hy, hd, W.u[0], W.u[1], true); };
    if (garage) {                                                 // one door or two, panelled, and a paved apron to the alley
      if (b.a < 14) continue; const n = W.L > 6.4 ? 2 : 1, w = Math.min(2.5, (W.L - 0.5) / n - 0.35), tones = [0xe4e1d6, 0xcfc9b8, 0x8d7b68, 0xb9bdb9, 0xf0ede4];
      for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * W.L / n; wood.paint(tones[Math.floor(h * 97 + i) % 5]); box(wood, 0.05, x, 1.08, w / 2, 1.05, 0.05); wood.paint(tones[Math.floor(h * 97 + i) % 5], 0.8); for (const y of [0.55, 1.08, 1.6]) box(wood, 0.108, x, y, w / 2, 0.018, 0.012); wood.paint(0xefece3); for (const s of [-1, 1]) box(wood, 0.07, x + s * (w / 2 + 0.07), 1.1, 0.07, 1.12, 0.07); box(wood, 0.07, x, 2.23, w / 2 + 0.14, 0.09, 0.07); }
      const far = Math.min(R.m - R.w / 2 - Math.abs((W.m[0] - cx) * v[0] + (W.m[1] - cz) * v[1]), 9); if (far > 0.4 && clearOf(...P(far, 0))) { paving.paint(0xa9a59a, 0.9 + 0.15 * h); const g = W.L / 2 - 0.2, c = [P(0, -g), P(far, -g), P(far, g), P(0, g)].map(([x, z]) => [x, 0.036, z]); paving.quad(...c); paving.quad(c[3], c[2], c[1], c[0]); }
      continue;
    }
    const far = R.m - R.w / 2 - Math.abs((W.m[0] - cx) * v[0] + (W.m[1] - cz) * v[1]), off = (h - 0.5) * W.L * 0.4;
    if (far > 1.5 && far < 24 && clearOf(...P(far, off))) { paving.paint(0xbab5a9, 0.92 + 0.12 * h); const c = [P(0, off - 0.6), P(far, off - 0.6), P(far, off + 0.6), P(0, off + 0.6)].map(([x, z]) => [x, 0.038, z]); paving.quad(...c); paving.quad(c[3], c[2], c[1], c[0]); }
    if (far > 3) for (let x = -W.L / 2 + 0.7, i = 0; x < W.L / 2 - 0.5; x += 1.15, i++) {   // shrubs along the front
      const r = hash(b.id % 877 + i * 3.1); if (Math.abs(x - off) < 1.4 || r < 0.32) continue; const p = P(0.85, x), s = 0.34 + 0.32 * r; if (!clearOf(...p)) continue;
      leaf.paint([0x4d6b34, 0x5d7a3d, 0x3f5c31, 0x6f8646, 0x7a4d4a][Math.floor(r * 41) % 5], 0.9 + 0.2 * r); for (const [dx, dy, k] of [[0, 0, 1], [0.22, 0.12, 0.75], [-0.2, 0.08, 0.8]]) { const g = new THREE.IcosahedronGeometry(s * k, 1), a = g.attributes.position; for (let t = 0; t < a.count; t += 3) leaf.tri(...[0, 1, 2].map((e) => { const y = a.getY(t + e) * (0.85 + 0.3 * hash(a.getX(t + e) * 31 + a.getZ(t + e) * 17 + r)); return [p[0] + dx + a.getX(t + e), Math.max(0, s * 0.75 + dy + y), p[1] + dz(dx, r) + a.getZ(t + e)]; })); g.dispose(); }
    }
    if (h > 0.25) {                                               // a fence round the back yard: board, picket or chain link
      const back = -(Math.abs((W.m[0] - cx) * W.n[0] + (W.m[1] - cz) * W.n[1]) * 2 + 0.3), len = 7 + 5 * h, kind = Math.floor(h * 31) % 3, H = kind === 0 ? 1.75 : 1.15; wood.paint([0x8a7560, 0xe8e5da, 0x9da2a3][kind], 0.9 + 0.2 * h);
      for (const s of [-1, 1]) for (let o = 0; o < len; o += 1.2) { const [x, z] = P(back - o - 0.6, s * (W.L / 2 + 0.5)); if (built(x, z, 0.8) || !clearOf(x, z) || (road(x, z)?.m ?? 99) < 4) break; if (kind === 2) { const c = P(back - o, s * (W.L / 2 + 0.5)), e = P(back - o - 1.2, s * (W.L / 2 + 0.5)); wood.rod([c[0], 0, c[1]], [c[0], H, c[1]], 0.03); for (const y of [0.1, 0.4, 0.75, H]) wood.rod([c[0], y, c[1]], [e[0], y, e[1]], 0.012); } else for (let k = 0; k < (kind ? 5 : 6); k++) { const p = P(back - o - (k + 0.5) * 1.2 / (kind ? 5 : 6), s * (W.L / 2 + 0.5)); wood.box(p[0], H / 2, p[1], 0.02, H / 2, kind ? 0.045 : 0.09, W.u[0], W.u[1], true); } }
    }
  }
  /* weeds and small bushes along the edge of the railroad's land, 79th St to 93rd, where the line has its own strip */
  for (let d = 5600, i = 0; d < 8140; d += 1.7, i++) for (const s of [-1, 1]) {
    const r = hash(i * 2.3 + s * 11), e = hash(i * 4.9 + s * 7), g = gap(d).side, side = s > 0 ? Math.max(0, g) + 5 + 5.5 * e * e : Math.min(0, g) - 5 - 5.5 * e * e; if (hash(Math.floor(d / 14) * 1.9 + s) < 0.35 || r < 0.3) continue;
    const p = SB.at(d, side), x = p[0], z = p[2], w = road(x, z); if (!clearOf(x, z) || built(x, z, 0.8) || w && w.m < w.w / 2 + 0.9 || stations.some((q) => Math.abs(q.south - 58 - d) < 85) && Math.abs(side) < 7) continue;
    const H = 0.25 + 0.75 * r * r; leaf.paint([0x7d8a4a, 0x8f8f55, 0x5f7a3a, 0x9a8f5c, 0x6d7f42][Math.floor(e * 53) % 5], 0.85 + 0.25 * r);
    for (let k = 0; k < 9; k++) { const a = k * 2.4 + r * 9, q = 0.12 + 0.3 * hash(k + i * 0.7), cx = x + Math.cos(a) * q, cz = z + Math.sin(a) * q, t = [cx + Math.cos(a) * H * 0.35, H * (0.7 + 0.5 * hash(k * 3 + i)), cz + Math.sin(a) * H * 0.35], A = [cx - Math.sin(a) * 0.09, 0, cz + Math.cos(a) * 0.09], B = [cx + Math.sin(a) * 0.09, 0, cz - Math.cos(a) * 0.09]; leaf.tri(A, B, t); leaf.tri(B, A, t); }
  }
  function dz(dx, r) { return dx * (r - 0.5) * 1.6; }
  /* people on the sidewalks beside the line, past the stretch that has its own (stretch.js) */
  const K = peopleKit({ THREE, fine: false }), KIND = ["commuter", "student", "elder", "dress", "trades", "nurse", "parent", "commuter", "student"]; let left = 14, n = 0;
  for (const r of D.roads) { if (r.k !== "footway" || r.f === "crossing" || r.b) continue; const q = pairs(r.p); for (let i = 0; i + 1 < q.length; i++) { const [a, c] = [q[i], q[i + 1]], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 0.2) continue; for (; left < L; left += 16 + 44 * hash(n * 3.3 + 1)) { n++; const u = left / L, side = (hash(n * 5.1) - 0.5) * 1.1, x = mix(a[0], c[0], u) - (c[1] - a[1]) / L * side, z = mix(a[1], c[1], u) + (c[0] - a[0]) / L * side, m = SB.near(x, z); if (people.length >= 130 || m.d < 1700 || m.d > 8350 || Math.abs(m.side) > 34 || m.d > 2820 && m.d < 3750 || !clearOf(x, z) || built(x, z, 0.5) || in63(x, z)) continue;
    const pair = hash(n * 7.7) > 0.72 ? 2 : 1, w = hash(n * 2.9) < 0.5 ? 1 : -1; for (let k = 0; k < pair; k++) { const g = K.person(KIND[(n + k * 4) % 9], 400 + n * 2 + k), o = k * 0.75; g.position.set(x - (c[1] - a[1]) / L * o, 0.07, z + (c[0] - a[0]) / L * o); g.rotation.y = Math.atan2((c[0] - a[0]) * w, (c[1] - a[1]) * w) + (hash(n * 8.3 + k) - 0.5) * 0.5; people.push(g); } } left -= L; } }
  if (people.length) { const crowd = K.bake(people); crowd.userData.people = people.map((g) => g.position.toArray()); crowd.castShadow = true; scene.add(crowd); }
  add(wood.meshes(lit({ roughness: 0.85 })), true); add(paving.meshes(lit({}, "concrete"))); add(leaf.meshes(lit({ roughness: 0.95 })), true);
}
