/*
 * The open land round 93rd St station, read from Cook County's 2025 aerial: the empty lots west of the tracks (92nd to 93rd St, and
 * north of 92nd), the ones east of them, the garden beside 3126 E 92nd St, the yard behind 9301 S Baltimore Ave, and Metra's lots with
 * their stalls and islands. Steven (2026-12-25): no cars or trucks on the empty lots, so the storage lot north of 92nd St, full of
 * vehicles in the aerial, stands empty here. Colors, weeds, cracks and the yard's heaps are assumed.
 */
const lot = { K: 0.0125, Z: 15307, rows: [[6019, 15304.6, 15361, 15374, 15438], [6036.6, 15304.6, 15361, 15374, 15428], [6054.1, 15304.6, 15361, 15374, 15424.5], [6071.6, 15312, 15361, 15374, 15414], [6089.1, 15304.6, 15361, 15374, 15401], [6106.4, 15304.6, 15343], [6124, 15304.6, 15343], [6141.5, 15304.6, 15333]], P: 2.62 };
const rowX = (x, z) => x + (z - lot.Z) * lot.K;
export const METRA_LOT = 232689333;

// the few cars in Metra's big lot, in its stalls nearest 93rd St
export function metraLotCars({ hash, put }) {
  lot.rows.forEach(([x, a, b], r) => { for (let i = 0; i < 18; i++) for (const s of [-1, 1]) { const z = a + (i + 0.5) * lot.P; if (z > b - 1 || hash(r * 31 + i * 7.3 + s) > 0.26 - i * 0.012 - r * 0.012) continue; const f = hash(i * 3.7 + r) < 0.5 ? 1 : -1; put(rowX(x, z) + s * 2.7, z, f, 0, hash(i * 9.1 + r * 5 + s) * 1000); } });
}

export function buildLots({ THREE, lit, batch, add, flat, S, hash }) {
  const mat = (color, grain) => S.grain(new THREE.MeshStandardMaterial({ color, roughness: 1 }), grain);
  const M = { old: mat(0xa3a098, "asphalt"), broken: mat(0xaeaa9e, "concrete"), gravel: mat(0xa8a192, "ground"), dirt: mat(0x7d7364, "ground"), grass: mat(0x748a5a, "grass"), lawn: mat(0x657f4e, "grass"), mulch: mat(0x7f745f, "ground"), slab: mat(0xc9c3b4, "concrete"), moss: mat(0x86886f, "concrete"), brick: mat(0xb98d73, "concrete"), metra: mat(0x63676a, "asphalt"), curb: mat(0xc6c2b6, "concrete"), island: mat(0x7c8a58, "grass") };
  const line = batch(), wood = batch(), junk = batch(), bush = [];
  const strip = (b, x0, z0, x1, z1, w, y) => { const l = Math.hypot(x1 - x0, z1 - z0) || 1, nx = -(z1 - z0) / l * w / 2, nz = (x1 - x0) / l * w / 2; b.quad([x0 + nx, y, z0 + nz], [x1 + nx, y, z1 + nz], [x1 - nx, y, z1 - nz], [x0 - nx, y, z0 - nz]); };
  const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], weeds = (x0, z0, x1, z1, n, h, seed) => { for (let i = 0; i < n; i++) { const k = seed + i, s = 0.5 + hash(k * 2.9); bush.push({ x: x0 + (x1 - x0) * hash(k * 1.7), z: z0 + (z1 - z0) * hash(k * 5.3), h: h * s, r: h * s * 0.62, c: hash(k * 7.7) }); } };
  // an uneven patch: a ring whose edge wanders
  const patch = (x, z, r, y, m, seed) => flat(Array.from({ length: 14 }, (_, i) => { const a = -i / 14 * Math.PI * 2, q = r * (0.75 + 0.5 * hash(seed + i * 1.9)); return [x + Math.cos(a) * q, z + Math.sin(a) * q]; }), y, m);
  // weeds along the cracks of an old slab
  const cracks = (x0, z0, x1, z1, step, seed) => { const nx = Math.round((x1 - x0) / step), nz = Math.round((z1 - z0) / step), at = (i, j) => [Math.min(Math.max(x0 + (i + 0.8 * (hash(seed + i * 3.1 + j * 17.7) - 0.5)) * (x1 - x0) / nx, x0), x1), Math.min(Math.max(z0 + (j + 0.8 * (hash(seed + i * 7.9 + j * 5.3) - 0.5)) * (z1 - z0) / nz, z0), z1)];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) for (const [p, q] of [[1, 0], [0, 1]]) { if (i + p > nx || j + q > nz || hash(seed + i * 2.3 + j * 9.1 + p) > 0.72) continue; const a = at(i, j), c = at(i + p, j + q); line.paint([0x74794f, 0x8a8461, 0x687247][Math.floor(hash(i + j * 3) * 3)]); strip(line, a[0], a[1], c[0], c[1], 0.14 + 0.22 * hash(i * 5 + j), 0.034); } };

  /* 92nd to 93rd St, west of the tracks: an empty paved lot, two grass ones, then old slabs and cracked pavement */
  flat(rect(5955.4, 15083.4, 5981.4, 15120.6), 0.022, M.old); cracks(5955.8, 15084, 5981, 15120, 9, 11);
  flat(rect(5949, 15121, 5981.6, 15151), 0.022, M.grass); patch(5963.6, 15135, 6.2, 0.026, M.mulch, 5);
  flat(rect(5949.4, 15151.8, 5981.4, 15174), 0.022, M.lawn); weeds(5951, 15153, 5980, 15166, 26, 1.5, 40);
  flat(rect(5949.8, 15168.5, 5967.6, 15187), 0.026, M.slab); flat(rect(5960, 15175.2, 5981.6, 15187), 0.025, M.slab);
  flat(rect(5950, 15187, 5982, 15224), 0.022, M.broken); flat(rect(5950.6, 15224, 5984, 15258.6), 0.022, M.old);
  flat(rect(5967.4, 15185, 5979.4, 15201), 0.03, M.slab); flat(rect(5968.4, 15186, 5978.6, 15200), 0.034, M.moss);
  cracks(5950.4, 15187.6, 5966.6, 15224, 4.2, 60); cracks(5950.8, 15224.4, 5983, 15257.6, 3.6, 90); for (let i = 0; i < 9; i++) patch(5952 + 28 * hash(i * 3.3 + 2), 15190 + 62 * hash(i * 8.1), 0.8 + 1.1 * hash(i * 4.4), 0.037, M.grass, i * 21);
  weeds(5951, 15188, 5981, 15222, 24, 1.3, 120); weeds(5951, 15224, 5982, 15256, 22, 0.9, 160);
  for (const [x, z, h, r] of [[5982, 15184, 6, 2.6], [5978.8, 15226, 7.5, 2.9], [5979, 15231.5, 6.5, 2.4], [5978.8, 15243.5, 8, 2.9], [5979, 15249, 8.5, 3], [5978.6, 15255.6, 9.5, 3.2], [5951.2, 15226.5, 5.5, 2.3], [5951.6, 15231, 6, 2.4], [5952.4, 15244, 5.6, 2.2], [5953.6, 15257, 4.6, 2.1], [5958, 15258.4, 4, 2], [5962, 15258, 4.4, 2.1], [5971, 15258.4, 4.8, 2.2]]) bush.push({ x, z, h, r, c: hash(x * 1.3 + z) });

  /* north of 92nd St, west of the tracks: a bare lot, and the storage lot behind it (drawn empty) */
  flat(rect(5961.8, 15022.6, 5976.6, 15056.6), 0.024, M.gravel); weeds(5962.5, 15023, 5976, 15030, 14, 1.5, 200); weeds(5962.5, 15030, 5976, 15056, 10, 0.6, 230); for (let i = 0; i < 5; i++) patch(5965 + 9 * hash(i * 2.2), 15032 + 22 * hash(i * 6.6), 1 + hash(i), 0.03, M.grass, 300 + i * 9);
  flat(rect(5946, 14979.4, 5980.6, 15017.4), 0.022, M.gravel); weeds(5946.4, 15013, 5980, 15017, 12, 1.1, 260); weeds(5978, 14980, 5980.4, 15016, 8, 1.2, 280);

  /* north of 92nd St, east of the tracks: Metra's lots, and the garden beside 3126 E 92nd St */
  for (const q of [[[6008.7, 14891.8], [5998.7, 14892], [5999.8, 14947], [6009.4, 14946.7]], [[6009.5, 14952.8], [5999.9, 14953], [6001.1, 15009.3], [6010.2, 15009]]]) flat(q, 0.03, M.metra);
  flat(rect(6001.9, 15022.6, 6027, 15056.6), 0.024, M.lawn); flat(rect(6034.6, 15022.6, 6048.6, 15056), 0.024, M.lawn); flat(rect(6005, 15047.4, 6010.4, 15055.8), 0.03, M.brick);
  for (const [x, z] of [[6004.6, 15023.8], [6007.6, 15023.8], [6010.4, 15023.8], [6004.6, 15027]]) { wood.paint(0x8a6a4a); wood.box(x, 0.18, z, 1.15, 0.18, 0.75); wood.paint(0x4c3b2c); wood.box(x, 0.37, z, 1.05, 0.012, 0.65); for (const o of [-0.6, 0, 0.6]) bush.push({ x: x + o, z, h: 0.95, r: 0.42, c: hash(x + o * 3 + z) }); }
  weeds(6018, 15053.4, 6026, 15055.6, 4, 1.6, 320);

  /* 92nd St and Brandon Ave: gravel and weeds */
  flat([[6016.4, 15080], [6057.2, 15079.4], [6057.8, 15112.6], [6016.8, 15113.4]], 0.024, M.gravel); for (let i = 0; i < 12; i++) patch(6020 + 34 * hash(i * 3.9 + 1), 15083 + 26 * hash(i * 7.1), 1.4 + 2.2 * hash(i * 5.7), 0.028 + i * 0.0004, M.grass, 400 + i * 13);

  /* the yard behind 9301 S Baltimore Ave: dark dirt and heaps of scrap, no vehicles */
  flat(rect(5970, 15283.6, 5987.4, 15319), 0.026, M.dirt); flat(rect(5987.6, 15283.6, 5990.6, 15317), 0.028, M.moss);
  for (let i = 0; i < 74; i++) { const e = hash(i * 4.3), x = e < 0.45 ? 5982.6 + 4 * hash(i * 1.9) : 5970.8 + 15 * hash(i * 1.9), z = e < 0.45 ? 15286 + 31 * hash(i * 6.1) : e < 0.8 ? 15310 + 8 * hash(i * 6.1) : 15285 + 6 * hash(i * 6.1), s = 0.35 + 0.75 * hash(i * 8.7), h = 0.15 + 0.5 * hash(i * 2.7); junk.paint([0x8b5a3c, 0xb9b6ad, 0x6d6a64, 0xd8d5cc, 0x9c7a55, 0x54616a][i % 6], 0.85 + 0.3 * hash(i)); junk.box(x, h, z, s, h, 0.3 + 0.7 * hash(i * 3.7), Math.cos(i * 1.7), Math.sin(i * 1.7)); }

  /* Metra's big lot: stalls, hatched accessible ones, and islands with curbs */
  const white = (x0, z0, x1, z1, w = 0.13) => strip(line, x0, z0, x1, z1, w, 0.046); line.paint(0xd9d9d2);
  for (const [x, a, b, c, d] of lot.rows) for (const [p, q] of c ? [[a, b], [c, d]] : [[a, b]]) { white(rowX(x, p), p, rowX(x, q), q); for (let z = p; z <= q + 0.01; z += lot.P) white(rowX(x, z) - 5.25, z, rowX(x, z) + 5.25, z); }
  const accessible = (x, z, ux, uz) => { for (let i = 0; i < 4; i++) { const t = 0.5 + i * 1.15; white(x + ux * 0 + uz * t, z + uz * 0 + ux * t, x + ux * 1.5 + uz * (t + 1), z + uz * 1.5 + ux * (t + 1), 0.1); } };
  for (let z = 15303; z < 15447; z += lot.P) { white(rowX(6001.5, z), z, rowX(6006.7, z), z); if (z < 15325 && Math.round((z - 15303) / lot.P) % 2) accessible(rowX(6001.5, z), z, 0, 1); }
  for (let x = 6015; x < 6058; x += lot.P) { white(x, 15288.1, x, 15292.9); if (Math.round((x - 6015) / lot.P) % 2) accessible(x, 15288, 1, 0); }
  for (let x = 6086; x < 6153; x += lot.P) white(x, 15286.6, x, 15291.8); for (let z = 15294; z < 15331; z += lot.P) white(6153.7, z, 6158.8, z); for (let x = 6107; x < 6142; x += lot.P) white(x, 15353.8, x, 15358.4); for (let z = 15381; z < 15411; z += lot.P) white(rowX(6102.1, z), z, rowX(6107.1, z), z);
  { const e = [[6105.4, 15416.6], [6096.6, 15424.3], [6077.4, 15437], [6064.4, 15443.6], [6031.3, 15455.1], [6010, 15455.6]]; for (let i = 0; i + 1 < e.length; i++) { const [a, b] = [e[i], e[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l; for (let t = 1; t < l - 0.5; t += lot.P) { const x = a[0] + ux * t, z = a[1] + uz * t; white(x, z, x + uz * 4.8, z - ux * 4.8); } } }
  // an island: a half ellipse, flat side to the stalls (f = 1: they lie to its south)
  const island = (x, z, f, w = 5.3, h = 1.9) => { const ring = (g) => Array.from({ length: 13 }, (_, i) => { const a = Math.PI * i / 12; return [x + Math.cos(a) * (w + g), z - f * Math.sin(a) * (h + g) + (f * g)]; }); flat(ring(0.18), 0.05, M.curb); flat(ring(0), 0.056, M.island); };
  for (const [x, a, b, c, d] of lot.rows) { if (a < 15306) island(rowX(x, a), a - 0.1, 1); island(rowX(x, b), b + 0.1, -1); if (c) { island(rowX(x, c), c - 0.1, 1); island(rowX(x, d), d + 0.4, -1); } }

  add(line.meshes(lit({ side: THREE.DoubleSide }))); add(wood.meshes(lit({}, "concrete")), true); add(junk.meshes(lit({ roughness: 0.9 })), true);
  return bush;
}
