// Museum Park's approved details of 2026-12-23 (refs/DETAILS-2026-12-23.md, by its numbers), drawn over the towers' walls.
// Measured, estimated and assumed values are told apart in museum-park.md. Metres round MUSEUM_PARK_CENTRE: x east, z south.
export function addDetails({ THREE, g, kit, ring, wall, proud, outward, prism, OMP, OMP_CROWN, parts }) {
  const { MAT, colour, rnd, vary, face, rect, circle, poly, slab, box, band, beam, solid, sheet, at, domeCap, fan, unit, shrub, hedge, lounger, tree, table, sofa, clip, inside, stretch, offset, balconies, truss } = kit;
  const top = (id) => parts.find((p) => p[0] === id)[2];
  const edges = (pts) => { pts = outward(pts); return pts.map((p, i) => { const q = pts[(i + 1) % pts.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return { p, q, l, t: [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n: [(q[1] - p[1]) / l, -(q[0] - p[0]) / l] }; }); };
  // a box on a wall: from s0 to s1 along edge e, d0 to d1 out from it
  const onEdge = (key, e, s0, s1, d0, d1, y0, y1) => { const P = (s, d) => [e.p[0] + e.t[0] * s + e.n[0] * d, e.p[1] + e.t[1] * s + e.n[1] * d]; slab(key, [P(s0, d0), P(s1, d0), P(s1, d1), P(s0, d1)], y0, y1); };

  // ---- 3. the mid-rises: piers standing out of the wall, stacked balconies, a cornice and a parapet ----
  const T1 = 151479983, T2 = 151479986, MP = 151479987, spots = [];
  for (const [id, y0] of [[T1, 0], [T2, 13.4], [MP, 12.6]]) {
    const w = wall(id), y1 = top(id);
    for (const e of edges(w)) {
      if (e.l < 3) continue;
      const n = Math.max(1, Math.round(e.l / 5)), b = e.l / n;
      for (let j = 0; j <= n; j++) onEdge("stone", e, j ? j * b - 0.65 : -0.25, j < n ? j * b + 0.65 : e.l + 0.25, -0.05, 0.3, y0, y1 - 1.15);
      if (e.l > 8 && (e.n[0] > 0.7 || e.n[1] > 0.7)) for (let j = 1; j < n; j += 4)
        for (let y = Math.ceil((y0 + 3) / 3.2) * 3.2; y < y1 - 5; y += 3.2) spots.push([e, (j + 0.5) * b, y]);
    }
    band("stone", w, 0.6, -0.3, y1 - 1.2, y1 + 0.05); band("stoneDim", w, 0.4, -0.05, y1 - 1.6, y1 - 1.25);
    band("stone", w, 0.02, -0.4, y1 - 0.1, y1 + 1);
  }
  {
    const pos = [], nor = [], col = [], put = (key, x0, x1, y0, y1, z0, z1) => {
      const b = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).toNonIndexed(); b.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
      pos.push(...b.attributes.position.array); nor.push(...b.attributes.normal.array); for (let i = 0; i < 36; i++) col.push(...colour[key]);
    };
    put("stone", -1.95, 1.95, 0, 0.18, -0.1, 1.4);
    put("railBar", -1.92, 1.92, 1.2, 1.27, 1.31, 1.38); for (const s of [-1, 1]) put("railBar", s * 1.89 - 0.03, s * 1.89 + 0.03, 1.2, 1.27, 0, 1.31);
    for (const x of [-1.89, -0.95, 0, 0.95, 1.89]) put("railBar", x - 0.03, x + 0.03, 0.18, 1.2, 1.32, 1.38);
    const geo = new THREE.BufferGeometry(); for (const [k, a] of [["position", pos], ["normal", nor], ["color", col]]) geo.setAttribute(k, new THREE.Float32BufferAttribute(a, 3));
    const im = new THREE.InstancedMesh(geo, MAT.flat, spots.length);
    spots.forEach(([e, s, y], i) => {
      const x = e.p[0] + e.t[0] * s, z = e.p[1] + e.t[1] * s, P = (a, d) => [x + e.t[0] * a + e.n[0] * d, z + e.t[1] * a + e.n[1] * d];
      im.setMatrixAt(i, new THREE.Matrix4().makeRotationY(Math.atan2(e.n[0], e.n[1])).setPosition(x, y, z));
      const c = [P(1.88, 0.02), P(1.88, 1.34), P(-1.88, 1.34), P(-1.88, 0.02)];
      for (let k = 0; k < 3; k++) face("railDark", [[c[k][0], y + 0.24, c[k][1]], [c[k][0], y + 1.18, c[k][1]], [c[k + 1][0], y + 1.18, c[k + 1][1]], [c[k + 1][0], y + 0.24, c[k + 1][1]]]);
    });
    g.add(im);
  }

  // ---- 1. Tower 2's roof: the raised middle with its small windows, plant room, condensers and vents ----
  {
    const R = rect(115.6, 140.8, 148.9, 188.3), y = 68.6;
    slab("stone", R, 61.95, y, "gravel"); band("stone", R, 0.45, -0.3, y - 1.2, y + 0.05); band("stone", R, 0.02, -0.4, y - 0.1, 69.6);
    for (const e of edges(R)) { const n = Math.floor((e.l - 1.5) / 2.5), s0 = (e.l - (n - 1) * 2.5) / 2; for (let i = 0; i < n; i++) { const s = s0 + i * 2.5; onEdge("stoneDim", e, s - 0.72, s + 0.72, -0.05, 0.08, 65.05, 66.75); onEdge("dark", e, s - 0.6, s + 0.6, -0.05, 0.14, 65.25, 66.45); } }
    box("stoneDim", 124, 134.5, 162.5, 173.5, y - 0.05, 71.4, "grey"); band("stone", rect(124, 134.5, 162.5, 173.5), 0.15, -0.3, 71.1, 71.7);
    for (const z of [164.5, 167, 169.5]) box("dark", 123.9, 124.3, z, z + 1.6, 69.3, 70.7);                         // louvres and a door
    box("mullion", 134.2, 134.62, 167, 168.1, y, 70.8); unit(127, 166, 2.2, 2.2, 71.4, 1); unit(131.4, 170, 2.2, 2.2, 71.4, 1);
    for (const x of [117.7, 119.2]) for (const [z0, z1] of [[157.5, 166], [169.5, 180]]) for (let i = 0; i < 8; i++) { const z = z0 + (z1 - z0) * (i + 0.5) / 8; unit(x, z, 1.2, 0.85, y + 0.15, 1.1); }
    for (const [z0, z1] of [[157, 166.5], [169, 180.5]]) { for (const x of [117.3, 118.1, 118.8, 119.6]) beam("pipe", [x, y + 0.12, z0], [x, y + 0.12, z1], 0.12, 0.14); beam("pipe", [120.35, y + 0.15, z0], [120.35, y + 0.15, z1], 0.16, 0.16); }
    beam("pipe", [120.35, y + 0.15, 166.2], [124.1, y + 0.15, 166.2], 0.16, 0.16); beam("pipe", [120.35, y + 0.15, 170.5], [124.1, y + 0.15, 170.5], 0.16, 0.16);
    for (const [x, z] of [[123, 156.6], [136.4, 157.2], [136.4, 179.5]]) { box("pad", x - 1.6, x + 1.6, z - 1.8, z + 1.8, y - 0.05, y + 0.12); unit(x, z, 2.4, 2.8, y + 0.12, 1.7); beam("pipe", [x, y + 0.2, z], [129, y + 0.2, z < 165 ? 163 : 173], 0.35, 0.3); }
    for (const [x, z] of [[130, 154], [128, 179.5], [132, 176.5]]) { band("steel", circle(x, z, 0.9, 14), 0, -0.2, y - 0.05, y + 0.45); domeCap("steel", x, y + 0.42, z, 0.95, 0.55); }
    for (let k = 0; k < 9; k++) box("pipe", 122 + (k * 5.3) % 16, 122.22 + (k * 5.3) % 16, 151 + (k * 7.7) % 35, 151.22 + (k * 7.7) % 35, y - 0.05, y + 0.7);   // small vent pipes
    box("pad", 121.2, 122.4, 151.4, 186.5, y - 0.05, y + 0.07); box("pad", 122.3, 138.6, 175, 176.1, y - 0.05, y + 0.06);        // walkway pads
    box("steel", 137.4, 138.6, 168, 169.5, y - 0.05, y + 0.55);                                                              // roof hatch
    for (const [x0, x1, z0, z1, py] of [[116.6, 139.9, 138.4, 147.6, 62], [118.6, 141, 190, 200, 62]]) {                       // the terraces at its two ends
      box("paver", x0 + 0.6, x1 - 0.6, z0 + 0.8, z1 - 1, py - 0.05, py + 0.08);
      const m = (z0 + z1) / 2; unit(x0 + 3, m, 2, 1.6, py + 0.08, 1.3); fan(x1 - 4, m, 0.8, py, py + 0.9); box("steel", x0 + 9, x0 + 10.4, m - 0.7, m + 0.7, py, py + 0.7);
    }
    for (const [x, z] of [[125.5, 148.9], [131, 188.3]]) box("mullion", x - 0.5, x + 0.5, z - 0.12, z + 0.12, 62, 64.2);
  }

  // ---- 2. Tower 1: the raised middle, its open plant court, and the dome on its square base ----
  {
    const R = rect(35.7, 57.5, 91, 127), C = rect(41, 52, 99, 118), y = 65.4;
    slab("stone", R, 61.65, y, "tan"); band("stone", R, 0.35, -0.3, y - 0.7, y + 0.03); band("stone", R, 0.02, -0.35, y - 0.1, y + 0.8);
    for (const e of edges(R)) { const n = Math.floor((e.l - 2) / 3.2), s0 = (e.l - (n - 1) * 3.2) / 2; for (let i = 0; i < n; i++) onEdge("dark", e, s0 + i * 3.2 - 0.6, s0 + i * 3.2 + 0.6, -0.05, 0.08, 62.9, 64.3); }
    band("stoneDim", C, 0, -0.3, y - 0.05, 68); poly("shade", proud(C, -0.2), y + 0.07);
    for (const z of [101.5, 116.5 - 0.6]) for (let i = 0; i < 6; i++) fan(42.5 + 8 * i / 5, z, 0.66, y, 67.1);
    box("dome", 43.1, 50.1, 105.75, 112.25, y, 74.3); band("dome", rect(43.1, 50.1, 105.75, 112.25), 0.3, -0.3, 73.9, 74.5);
    for (const e of edges(rect(43.1, 50.1, 105.75, 112.25))) onEdge("shade", e, 1.2, e.l - 1.2, -0.05, 0.1, 69.5, 73);
    poly("dome", rect(43.1, 50.1, 105.75, 112.25), 74.4); solid("dome", new THREE.SphereGeometry(1, 24, 8, 0, 2 * Math.PI, 0, Math.PI / 2), at(46.6, 74.4, 109, 3.3, 3.4, 3.3));
    for (const [x, z] of [[39, 95], [54.5, 95.5], [54.5, 122.5], [38.6, 122]]) unit(x, z, 1.8, 2.2, y, 1.4);
    for (const [x, z] of [[41, 84], [51, 84.5], [42, 133.5], [52, 134]]) { unit(x, z, 1.6, 1.6, 61.7, 1.2); box("pad", x + 2, x + 6, z - 1, z + 1, 61.65, 61.78); }
    for (let i = 0; i < 5; i++) box("steel", 23.5, 25.3, 92 + i * 9, 93.8 + i * 9, 8.15, 9.3);
  }

  // ---- 4. Museum Pointe: a dark standing-seam roof bent in a U round a well, and the fan block at the east end ----
  {
    const O = [], I = [], cx = 84.5, ix = 86.3, cz = 62.5;
    for (let i = 0; i < 24; i++) { const f = i / 24; O.push([115 - (115 - cx) * f, 54]); I.push([115 - (115 - ix) * f, 58.4]); }
    for (let i = 0; i <= 22; i++) { const a = -Math.PI / 2 - Math.PI * i / 22; O.push([cx + 8.5 * Math.cos(a), cz + 8.5 * Math.sin(a)]); I.push([ix + 4 * Math.cos(a), 62.4 + 4 * Math.sin(a)]); }
    for (let i = 1; i <= 24; i++) { const f = i / 24; O.push([cx + (115 - cx) * f, 71]); I.push([ix + (115 - ix) * f, 66.4]); }
    const sec = (o, n, k, lift = 0) => { const t = k / 7 * Math.PI / 2, h = 1 - Math.cos(t); return [o[0] + (n[0] - o[0]) * h, 77.55 + 6.45 * Math.sin(t) + lift, o[1] + (n[1] - o[1]) * h]; };
    sheet("darkroof", O.map((o, i) => Array.from({ length: 8 }, (_, k) => sec(o, I[i], k))));
    for (let i = 0; i < O.length; i++) for (let k = 0; k < 7; k++) beam("rib", sec(O[i], I[i], k), sec(O[i], I[i], k + 1), 0.09, 0.22);
    for (let i = 0; i + 1 < I.length; i++) { const a = I[i], b = I[i + 1]; const q = [[a[0], 77.6, a[1]], [b[0], 77.6, b[1]], [b[0], 84, b[1]], [a[0], 84, a[1]]]; const nx = -(b[1] - a[1]), nz = b[0] - a[0], c = [100 - a[0], 62.4 - a[1]]; const l = Math.hypot(nx, nz) || 1, s = nx * c[0] + nz * c[1] > 0 ? 1 : -1; const e = [0, 1, 2].map((k) => q[1][k] - q[0][k]); face("shade", (-e[2] * 1 * s * nx + e[0] * s * nz) > 0 ? [q[0], q[1], q[2], q[3]] : [q[3], q[2], q[1], q[0]], 1, [s * nx / l, 0, s * nz / l]); beam("rib", [a[0], 84, a[1]], [b[0], 84, b[1]], 0.35, 0.3); }
    for (const side of [0, O.length - 1]) { const pts = Array.from({ length: 8 }, (_, k) => sec(O[side], I[side], k)); pts.push([115, 77.55, I[side][1]]); face("darkroof", side ? pts.reverse() : pts, 1, [1, 0, 0]); }
    const well = [...I.slice(0, -1), I[I.length - 1]]; poly("paver", well, 79);
    box("cap", 96, 107, 58.8, 66, 78.95, 81, "white"); fan(99, 62.4, 1.1, 80.95, 81.7); fan(103.5, 62.4, 1.1, 80.95, 81.7); unit(91, 62.4, 2.4, 2, 79, 1.3);
    const E = clip(wall(MP), 116.6, 140, 49, 75); slab("darkroof", proud(E, -0.55), 77.55, 78.5, "pointe"); band("darkroof", proud(E, -0.55), 0.05, -0.3, 78.3, 79.6);
    for (const x of [121, 126]) for (let i = 0; i < 7; i++) fan(x, 57 + 9 * i / 6, 0.62, 78.45, 79.8);
    box("steel", 119.6, 127.4, 56, 67, 78.45, 78.8);
  }

  // ---- 5. One Museum Park's crown: the open plant well (its fins and bands are in museum-park.js) ----
  {
    const w = wall(1267940240); poly("shade", proud(w, -0.25), 203); band("steel", w, -0.06, -0.3, 202.9, 205.1);
    for (const [x, z, a, b, h] of [[64, -113, 4, 3, 3], [68, -107, 3, 4, 2.4], [60, -108, 3, 2.4, 2], [62, -101, 4, 3, 2.8], [57, -99, 2.4, 3, 1.6], [66.5, -100.5, 2.4, 2.4, 2]]) unit(x, z, a, b, 203, h);
    for (const [x0, z0, x1, z1] of [[57, -113, 71, -106], [54, -100, 69, -104]]) beam("steel", [x0, 206.4, z0], [x1, 206.4, z1], 0.3, 0.4);
    // parapets and a few units on its lower roofs
    for (const id of [1267940236, 1267940237, 1267940238, 1267940239, 1267940241, 1267940243]) band("slab", wall(id), 0.02, -0.3, top(id) - 0.05, top(id) + 0.9);
    for (const [x, z, id] of [[84, -76, 1267940236], [74, -76, 1267940237], [78.6, -88, 1267940238], [71, -91, 1267940239], [48, -110, 1267940241], [39.6, -108, 1267940243]]) unit(x, z, 2, 1.8, top(id), 1.3);
  }

  // ---- 6. Museum Tower's open white frame, and Sky55's white cap ----
  {
    const w = wall(151477490), M = clip(outward(w), 40, 95, -11.5, 22);
    prism(M, 115, 118, "mt", "white", mtPick);
    band("cap", w, 0.12, -0.35, 114.7, 116); band("cap", M, 0.12, -0.3, 117.7, 118.35); band("cap", M, 0.12, -0.7, 123.2, 124);
    for (const e of edges(M)) { const n = Math.max(1, Math.round(e.l / 3)); for (let i = 0; i < n; i++) onEdge("cap", e, i * e.l / n - 0.25, i * e.l / n + 0.25, -0.5, 0.05, 118, 123.4); }
    box("cap", 61, 75, -5, 16, 117.95, 121.2, "grey"); for (const z of [-1.2, 11.5]) { box("steel", 63, 73, z - 2.4, z + 2.4, 121.15, 122.3); for (const x of [65, 68, 71]) fan(x, z, 1.1, 122.25, 122.9); }
    for (const [x, z] of [[57, -2], [57, 9], [79, -2], [79, 9]]) unit(x, z, 1.6, 2, 118, 1.2);
    unit(68, -15.5, 3, 1.8, 115, 1.4); unit(68, 25.3, 3, 1.8, 115, 1.4);
    balconies(stretch(w, [74.9, -18.9], [80.9, -11.9]), 19, 112, 3.2, 1.1, "slabDim"); balconies(stretch(w, [83.4, -1], [84, 5.1]), 19, 112, 3.2, 1.1, "slabDim"); balconies(stretch(w, [57.6, -19.1], [63.5, -19.4]), 19, 112, 3.2, 1.1, "slabDim");

    const s = wall(151544480), C = clip(outward(s), -130, -80, 0, 30.5);
    band("cap", s, 0.1, -0.35, 122.4, 124); band("cap", C, 0.14, -0.45, 122.9, 129); poly("sky", proud(C, -0.3), 127.8);
    box("cap", -124, -114, 9, 19, 127.75, 132, "grey"); band("cap", rect(-124, -114, 9, 19), 0.12, -0.25, 131.6, 132.4);
    fan(-111, 10.5, 1.6, 127.75, 129.2); fan(-111, 15.5, 1.6, 127.75, 129.2); for (const [x, z] of [[-103, 13], [-98, 17], [-103, 23], [-118, 25]]) unit(x, z, 2.4, 2, 127.8, 1.4);
    unit(-136, 12, 2.4, 2.4, 123, 1.5); unit(-136, 25, 2.4, 2.4, 123, 1.5);
    balconies(stretch(s, [-122, 6.45], [-116.5, 6.5]), 6, 119, 3.2, 1.1, "slabDim"); balconies(stretch(s, [-99, 8.6], [-92.8, 11.7]), 6, 119, 3.2, 1.1, "slabDim");
  }

  // ---- 7. balconies: stacks at One Museum Park's wing corners, bands on The Grant's curved side and north face ----
  {
    const c = (id, a, b, n0, n1, y0, y1) => balconies(stretch(wall(id), a, b, n0, n1), y0, y1, OMP, 1.5);
    c(1267940243, [36.9, -117.3], [36.9, -117.3], 4.5, 4.5, 22, 48.5 * OMP);
    c(1267940236, [80.8, -68.8], [86.2, -71.1], 4.5, 4.5, 22, 28.5 * OMP);
    c(1267940238, [81.6, -84.4], [81.6, -84.4], 1.7, 4.2, 29.6 * OMP, 52.5 * OMP);
    const G = wall(1554322546);
    balconies(stretch(G, [25.8, -104.5], [7.7, -79.9]), 18, 161, 3.22, 1.5, "slabDim"); balconies(stretch(G, [-3, -121.4], [17, -118.2]), 18, 161, 3.22, 1.5, "slabDim");
  }

  // ---- 8. podium decks ----
  {
    const D = ring(1267940234), y = 15.6, d = y + 0.1;
    slab("paver", clip(D, 61, 96, -67, -31), y - 0.05, d);
    const P = [[72, -44.6], [83, -44.6], [85.3, -37.2], [72, -37.2]]; band("cap", P, 0.6, -0.02, d - 0.05, d + 0.14); poly("water", P, d + 0.08);
    hedge(60.5, 63.4, -59, -33.5, d - 0.1); hedge(66, 92, -32.7, -31.4, d - 0.1);
    for (let i = 0; i < 13; i++) { const f = (i + 0.5) / 13, x = 82.4 + 12.2 * f, z = -84 + 33 * f; if (z > -66) { shrub(x - 0.6, d + 0.5, z + 1, 1); shrub(x - 1.8, d + 0.4, z + 2, 0.9); } }
    for (let i = 0; i < 12; i++) { const f = i / 11; shrub(94 + 5 * f, d + 0.4, -48.5 + 15 * f, 1); lounger(90.2 + 4.6 * f, -47.5 + 13.6 * f, d, 1); }
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) for (const s of [0, 1]) lounger(75 + k * 3.9, -58 + r * 3 + s * 1.05, d, -1);
    for (let k = 0; k < 3; k++) for (let r = 0; r < 2; r++) { const x = 76.9 + k * 3.9, z = -56 + r * 3; beam("mullion", [x, d, z], [x, d + 2.3, z], 0.07, 0.07); solid("canvas", new THREE.ConeGeometry(1.35, 0.5, 8), at(x, d + 2.4, z)); }
    for (const [a, b] of [[[59.2, -60.5], [59.4, -30.2]], [[59.4, -30.3], [100.8, -31]], [[100.7, -31.2], [94.9, -49.4]], [[96, -50.3], [79.2, -103]]]) beam("stone", [a[0], y + 0.5, a[1]], [b[0], y + 0.5, b[1]], 0.35, 1.05);

    const Q = proud(ring(151477513), -0.5), m = 15.5;                                         // Museum Tower's: white roof, skylight, lawn and ring path
    slab("white", clip(Q, 61, 106, -29.6, -11), m - 0.05, m + 0.08); box("cap", 83.6, 98.2, -23.8, -17.7, m, m + 0.9, "cap"); box("lobby", 84, 97.8, -23.4, -18.1, m + 0.8, m + 1.05); for (let x = 86.3; x < 97; x += 2.3) box("cap", x - 0.08, x + 0.08, -23.6, -17.9, m + 0.85, m + 1.12);
    slab("lawn", clip(Q, 84.6, 118, -10, 23.5), m - 0.05, m + 0.12);
    band("paver", circle(95, 4.7, 4.8, 28), 0, -2.8, m, m + 0.24); shrub(95, m + 0.5, 4.7, 1.2); for (let i = 0; i < 7; i++) shrub(95 + 1.25 * Math.cos(i * 0.9), m + 0.4, 4.7 + 1.25 * Math.sin(i * 0.9), 0.6);
    box("paver", 94, 96, -10.4, 0.2, m, m + 0.2); box("paver", 99.5, 110.3, 3.7, 5.7, m, m + 0.2); box("paver", 93, 95, 9.2, 18.5, m, m + 0.2); slab("paver", circle(93.4, 20.4, 2.6, 20), m, m + 0.28);
    for (let i = 0; i < 26; i++) { const a = i * 0.7, x = 95 + (7 + (i % 4)) * Math.cos(a), z = 4.7 + (7 + (i % 5)) * Math.sin(a); if (x > 87 && Math.abs(z - 4.7) > 2 && Math.abs(x - 94.5) > 2) shrub(x, m + 0.4, z, 0.9); }
    for (let i = 0; i < 18; i++) shrub(100.9 + 16.4 * i / 17, m + 0.5, -27 + 50 * i / 17, 0.95);
    beam("stone", [101, m + 0.5, -30.4], [118.1, m + 0.5, 24.1], 0.35, 1.05);

    const T = proud(ring(151543013), -0.4), t = 13.5;                                         // Tower 2's: white deck with its two pools, planted edges
    slab("white", clip(T, 128, 143, 88, 128.8), t - 0.05, t + 0.1);
    for (const [x0, x1, z0, z1] of [[131, 136.6, 93, 100], [135, 140, 118, 127.6]]) { band("cap", rect(x0, x1, z0, z1), 0.5, -0.02, t, t + 0.24); poly("water", rect(x0, x1, z0, z1), t + 0.18); }
    for (let i = 0; i < 9; i++) { lounger(130.4, 102.5 + i * 1.6, t + 0.1, -1); if (i < 6) lounger(132.6, 118.4 + i * 1.6, t + 0.1, -1); }
    box("grey", 119, 127.4, 98, 127.6, t - 0.05, t + 0.35, "darkdeck"); unit(121.5, 104, 2, 2.4, t + 0.35, 1.3); unit(121.5, 114, 2, 2.4, t + 0.35, 1.3);
    // Trackside, the deck the film looks down on at 114 s, laid out from CookOrtho2025: planting, a dark patio, a stained
    // concrete deck, a screen, a paved garden with a timber deck, and three penthouse blocks across the south end
    const edgeX = (z) => 137 + (z - 86.6) / 119.4 * 18.3, w = t + 0.1;                       // the parapet's line
    slab("soil", clip(T, 142, 156, 137, 149.6), t - 0.05, t + 0.16); slab("patio", clip(T, 142, 156, 149.9, 162.4), t - 0.05, w); slab("deck", clip(T, 142, 156, 162.4, 187.9), t - 0.05, w + 0.02); slab("paver", clip(T, 142, 156, 188.1, 205), t - 0.05, w);
    for (const z of [149.75, 162.45]) box("stone", 142.6, edgeX(z) - 0.6, z - 0.12, z + 0.12, t, t + 0.36);
    for (let i = 0; i < 44; i++) { const z = 137.8 + 11.2 * rnd(), x = 143.7 + (edgeX(z) - 145) * rnd(); shrub(x, t + 0.35, z, 0.38 + 0.4 * rnd()); }
    tree(144.2, t + 0.1, 140.6, 3.4); tree(145, t + 0.1, 147.6, 3.8);
    sofa(143.6, 146, 151, 151.9, w, "n"); sofa(143.6, 144.5, 151.9, 154, w, "w"); box("furniture", 145, 146, 152.6, 153.4, w - 0.02, w + 0.36); lounger(145.2, 158, w, -1); lounger(145.2, 159.4, w, -1); hedge(143.5, 144.2, 155.6, 161.6, t + 0.1, 0.8);
    table(145.4, 178.8, w + 0.02, 8); table(145.6, 170.6, w + 0.02, 4); sofa(143.7, 144.6, 183.6, 186.4, w + 0.02, "w"); sofa(145, 147, 186, 186.9, w + 0.02, "s"); box("furniture", 145.4, 146.4, 184.4, 185.2, w, w + 0.38);
    for (const z of [164.4, 166.6, 173.4, 175.4]) { box("stoneDim", 143.5, 144.3, z, z + 1.5, w - 0.02, w + 0.6); shrub(143.9, w + 0.75, z + 0.4, 0.42); shrub(143.9, w + 0.75, z + 1.1, 0.42); }
    box("steel", 147.9, 148.5, 168.2, 168.8, w, w + 0.12); box("steel", 149.4, 150, 181, 181.6, w, w + 0.12);     // deck drains
    box("furniture", 142.7, edgeX(188) - 0.6, 187.95, 188.07, t, t + 1.6);                                       // the screen between the two decks
    for (const [x, z] of [[144.8, 191.2], [149.1, 190.4], [150.6, 193.2], [151.4, 203]]) tree(x, w, z, 3 + 0.6 * rnd());
    slab("wood", rect(146.7, 149.4, 193, 203.6), t, w + 0.1); slab("wood", rect(149.3, 151.3, 195.4, 200), t, w + 0.08);
    for (let k = 0; k < 8; k++) box("furniture", 146.95 + k * 0.32, 146.98 + k * 0.32, 193.05, 203.55, w, w + 0.13);    // its boards
    hedge(145.6, 146.4, 195.4, 199.8, w, 0.9); for (let k = 0; k < 4; k++) { const z = 195 + k * 1.55; box("stoneDim", 143.5, 144.5, z, z + 1.1, w - 0.02, w + 0.55); shrub(144, w + 0.7, z + 0.55, 0.5); }
    for (let k = 0; k < 6; k++) { const z = 195.8 + k * 0.72; box("canvas", 150.4, 151, z, z + 0.5, w + 0.06, w + 0.5); }
    // the parapet: a broad pale coping with a post every 6.4 m (the orthophoto shows their shadows), and piers and bands on the wall below
    const E = edges(wall(151543013)).find((e) => e.l > 100 && e.p[0] > 130);
    onEdge("stone", E, 0.2, E.l - 0.2, -0.45, 0.1, t - 0.1, t + 1); onEdge("cap", E, 0, E.l, -0.62, 0.28, t + 0.96, t + 1.14); onEdge("stoneDim", E, 0, E.l, -0.05, 0.16, t - 0.9, t - 0.55); onEdge("stoneDim", E, 0, E.l, -0.05, 0.14, 6.7, 7);  onEdge("stoneDim", E, 0, E.l, -0.05, 0.2, 0, 0.9);
    for (let s = 3; s < E.l; s += 6.4) { onEdge("stone", E, s - 0.45, s + 0.45, -0.05, 0.24, 0, t + 0.97); onEdge("cap", E, s - 0.2, s + 0.2, -0.4, 0, t + 1.1, t + 1.75); }
    // south of the tower: patios, and the three blocks with white parapets and dark roofs (their 3 m height assumed)
    slab("tan", clip(T, 116, 156, 202.4, 213.4), t - 0.05, t + 0.05); slab("wood", rect(137.6, 142.2, 203, 205.4), t, w + 0.06);
    for (const [x0, x1] of [[120.4, 128], [130.6, 138.2], [140.8, 151]]) { const B = rect(x0, x1, 206.2, 211); slab("stone", B, t, t + 3, "darkdeck"); band("cap", B, 0.18, -0.45, t + 2.9, t + 3.6); unit(x0 + 2.4, 208, 1.1, 1.1, t + 3, 0.8); fan(x1 - 2, 208.8, 0.45, t + 3, t + 3.5); for (let x = x0 + 1; x < x1 - 1.6; x += 2.4) box("dark", x, x + 1.5, 206.1, 211.1, t + 0.5, t + 2.4); }
    for (const x of [129.3, 139.5]) for (const z of [207, 208.6, 210.2]) unit(x, z, 1, 0.9, w, 1);
    for (const x of [121, 127, 133.6]) tree(x, w, 204.4, 2.6); table(124, 204.3, w, 4); hedge(143.4, 150.6, 204.4, 205.2, w, 0.8);
    const N = proud(ring(151543012), -0.4), v = 12.7; slab("paver", clip(N, 76, 129, 76.4, 94.4), v - 0.05, v + 0.1);
    for (let i = 0; i < 8; i++) { const x = 82 + i * 4.6; box("stone", x, x + 0.2, 77.2, 85, v, v + 1.6); shrub(x + 2.3, v + 0.5, 92.6, 0.9); shrub(x + 3.6, v + 0.45, 92.8, 0.8); }

    const G = proud(ring(1554322545), -0.4); slab("paver", clip(G, 14, 37.6, -100, -79.4), 14.95, 15.12); hedge(35.4, 37.2, -99, -81, 15.05, 1.1);   // The Grant's terrace
    for (let i = 0; i < 20; i++) { const x = 25.8 + (i % 4) * 2.3, z = -92 + Math.floor(i / 4) * 2.2; lounger(x, z, 15.12, 1); }
    for (const x of [24, 28, 32]) shrub(x, 15.5, -80.6, 0.9);
    beam("stone", [-8.8, 15.5, -78.5], [37.8, 15.5, -79.1], 0.35, 1.05);
  }

  // ---- 9 and 10. NEMA: corner piers and slab edges in relief, two dark open bands, planted setbacks, the open top ----
  {
    const N = parts.filter((p) => p[3] === "nema"), all = [...N, ...parts.filter((p) => p[3] === "nemaPod")].map((p) => ({ r: ring(p[0]), y: p[2] }));
    for (const [id, , y1] of N) for (const e of edges(wall(id))) {
      if (e.l < 2) continue;
      const n = Math.max(1, Math.round(e.l / 12)), b = e.l / n;
      for (let j = 0; j < n; j++) {
        const s = (j + 0.5) * b, x = e.p[0] + e.t[0] * s + e.n[0] * 0.9, z = e.p[1] + e.t[1] * s + e.n[1] * 0.9;
        const y0 = Math.max(0, ...all.filter((o) => inside(x, z, o.r)).map((o) => o.y)); if (y0 > y1 - 1) continue;
        const s0 = j * b, s1 = s0 + b, dark = [[50.5, 57]]; if (y1 >= 180) dark.push([152.5, 160]);
        onEdge("frame", e, s0 - (j ? 0.4 : 0.25), s0 + (j ? 0.4 : 0.8), -0.05, 0.3, y0, y1 + 0.9); if (j === n - 1) onEdge("frame", e, s1 - 0.8, s1 + 0.25, -0.05, 0.3, y0, y1 + 0.9);
        for (let k = Math.ceil((y0 + 0.5) / 3.35); k * 3.35 < y1 - 0.4; k++) { const y = k * 3.35; const P = (q, d, h) => [e.p[0] + e.t[0] * q + e.n[0] * d, h, e.p[1] + e.t[1] * q + e.n[1] * d]; const a = s0 + 0.35, c = s1 - 0.35; face("frame", [P(a, 0.15, y), P(a, 0.15, y + 0.25), P(c, 0.15, y + 0.25), P(c, 0.15, y)]); face("frame", [P(a, 0.15, y + 0.25), P(a, 0, y + 0.25), P(c, 0, y + 0.25), P(c, 0.15, y + 0.25)]); face("frame", [P(a, 0.15, y), P(c, 0.15, y), P(c, 0, y), P(a, 0, y)]); }
        for (const [a, c] of dark) if (Math.max(a, y0) < c - 0.5) { onEdge("band", e, s0 + 0.3, s1 - 0.3, -0.05, 0.08, Math.max(a, y0), c); for (let q = s0 + 3; q < s1 - 1; q += 2.95) onEdge("frame", e, q - 0.08, q + 0.08, 0, 0.14, Math.max(a, y0), c); }
      }
    }
    for (const [id, , y1] of N) {
      const w = wall(id); if (id === 1333503945) continue;
      band("frame", w, 0.03, -0.35, y1 - 0.05, y1 + 0.9); slab("soil", proud(w, -1.5), y1 - 0.02, y1 + 0.2, y1 < 140 ? "olive" : "sedum", vary());
      const cx = w.reduce((a, p) => a + p[0], 0) / w.length, cz = w.reduce((a, p) => a + p[1], 0) / w.length;
      for (let k = 0; k < 7; k++) shrub(cx + (rnd() - 0.5) * 7, y1 + 0.3, cz + (rnd() - 0.5) * 7, 0.45 + 0.35 * rnd());
    }
    const w = wall(1333503945); poly("shade", proud(w, -0.2), 269); band("frame", w, -0.06, -0.4, 268.9, 273.1);
    truss("steel", [-72.6, -85.6], [-62.8, -95.4], 270.2, 272.2, 8); for (const x of [-71, -67.6, -64.2]) fan(x, -87, 1.25, 269, 271); unit(-65, -92.8, 2.4, 2, 269, 2);
    // the podium's deck and the lawn on its wing
    band("cap", ring(1581043624), 0.03, -0.35, 49.9, 51); band("cap", ring(1581043623), 0.03, -0.35, 55.4, 56.4); band("cap", ring(1581043622), 0.03, -0.35, 49.9, 51);
    slab("soil", proud(ring(1581043622), -1.4), 49.9, 50.2, "olive");
    for (let i = 0; i < 9; i++) beam("wood", [-83 + i, 53, -72], [-83 + i, 53, -64], 0.14, 0.25); for (const x of [-82.8, -75.2]) for (const z of [-71.6, -68, -64.4]) beam("wood", [x, 50, z], [x, 53, z], 0.22, 0.22); for (const z of [-71.6, -64.4]) beam("wood", [-83.4, 52.8, z], [-74.6, 52.8, z], 0.18, 0.3);
    band("cap", rect(-70, -66, -56, -54), 0.45, -0.02, 49.95, 50.22); poly("water", rect(-70, -66, -56, -54), 50.16);
    hedge(-94.6, -92.8, -82, -54, 50, 1.1); hedge(-88, -86.6, -80, -60, 50, 1); hedge(-82, -72, -54.2, -53, 50, 1); for (let i = 0; i < 6; i++) lounger(-72, -62 + i * 1.5, 50, 1);
    for (const z of [-79, -75.5]) box("wood", -80, -76, z, z + 1, 50, 50.45); box("cap", -91.5, -88.8, -76, -62, 49.95, 50.5, "lawn");
    slab("soil", proud(ring(1581043623), -1.2), 55.45, 55.7, "lawn"); box("paver", -91.6, -90, -107.4, -86, 55.5, 55.8); for (let i = 0; i < 12; i++) shrub(i % 2 ? -94 : -87.5, 56, -106 + i * 1.75, 0.8);
    band("cap", ring(509032412), 0.02, -0.3, 14.9, 15.8);
  }

  // ---- 11. The Grant's sunken plant well, its truss and its lower roof ----
  {
    const w = wall(1554322547); poly("shade", proud(w, -0.25), 172); band("steel", w, -0.06, -0.35, 171.9, 176.2);
    for (const z of [-104, -99]) fan(-3.4, z, 1.9, 172, 174.6); box("steel", 1, 9, -104, -92.8, 171.95, 175, "grey"); for (const z of [-102, -98.4, -95]) fan(5, z, 1.1, 174.95, 175.7);
    truss("steel", [-9.8, -110.7], [13, -111.1], 176.4, 180.8, 10, 0.24); for (const [a, b] of [[[-9.6, -106], [8, -106.8]], [[-8, -98], [15.2, -98]]]) beam("steel", [a[0], 176.3, a[1]], [b[0], 176.3, b[1]], 0.25, 0.35);
    band("slab", wall(1554322546), 0.02, -0.35, 164.45, 165.6);
    for (const [x, z] of [[-2, -116], [6, -116], [14.5, -114.4], [21.5, -106]]) unit(x, z, 1.8, 1.8, 164.5, 1.3);
  }

  // ---- 12. at the street: the glazed base on Roosevelt Rd, and lobbies with canopies and planters ----
  {
    const path = [[26, -122.04], [36.6, -121.2], [42, -121.5]];
    for (let i = 0; i < 2; i++) {
      let [a, b] = [path[i], path[i + 1]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], e = { p: a, q: b, l, t, n: [t[1], -t[0]] };
      onEdge("lobby", e, 0, l, -0.1, 0.3, 0.3, 14.2); for (const y of [0, 6.8, 14]) onEdge("mullion", e, 0, l, 0, 0.42, y, y + 0.5);
      const n = Math.round(l / 4) || 1; for (let k = i; k <= n; k++) onEdge("mullion", e, k * l / n - 0.22, k * l / n + 0.22, 0, 0.75, 0, 14.6); for (let k = 0; k < n * 3; k++) onEdge("mullion", e, k * l / n / 3 - 0.05, k * l / n / 3 + 0.05, 0, 0.36, 0.3, 14.1);
    }
    for (const [id, x, z, w] of [[509032412, -49.9, -90, 9], [1554322545, 10, -78.3, 9], [151477513, 51.4, 3, 7], [151543013, 114.7, 170, 7], [T1, 58.7, 109, 7], [151543012, 98.7, 95.8, 6], [151544480, -88.3, 27.3, 7]]) {
      let best = null; for (const e of edges(wall(id))) { const s = Math.max(0, Math.min(e.l, (x - e.p[0]) * e.t[0] + (z - e.p[1]) * e.t[1])), d = Math.hypot(e.p[0] + e.t[0] * s - x, e.p[1] + e.t[1] * s - z); if (!best || d < best.d) best = { d, e, s }; }
      const { e, s } = best, h = w / 2, S = (a, b, d0, d1, y0, y1, k) => onEdge(k, e, s + a, s + b, d0, d1, y0, y1);
      S(-h, h, -0.1, 0.42, 0, 4.6, "lobby"); S(-h - 0.2, h + 0.2, -0.1, 0.55, 4.5, 5, "mullion"); for (let k = 0; k <= 4; k++) S(-h + k * w / 4 - 0.07, -h + k * w / 4 + 0.07, 0, 0.5, 0, 4.6, "mullion");
      S(-1.6, 1.6, 0, 0.45, 2.5, 2.65, "mullion"); S(-h + 0.6, h - 0.6, 0.2, 2.5, 3.6, 3.85, "cap"); for (const a of [-h + 0.9, h - 0.9]) S(a - 0.09, a + 0.09, 2.1, 2.28, 0, 3.65, "mullion");
      for (const a of [-h - 1.6, h + 1.6]) { S(a - 1.2, a + 1.2, 0.6, 1.7, 0, 0.55, "stoneDim"); for (const k of [-0.7, 0, 0.7]) shrub(e.p[0] + e.t[0] * (s + a + k) + e.n[0] * 1.15, 0.8, e.p[1] + e.t[1] * (s + a + k) + e.n[1] * 1.15, 0.5); }
    }
  }
}
// Which facade each side of Museum Tower and Sky55 has: the glass front, or the white grid
export const mtPick = (x, z) => (z < -17 || x > 78 ? "mt" : "grid");
export const skyPick = (x, z) => (x > -126.3 && z < 21.3 ? "sky" : "grid");
