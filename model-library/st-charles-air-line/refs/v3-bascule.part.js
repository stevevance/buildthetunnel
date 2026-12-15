// ---- v3 members: built-up box members with gusset plates, and open laced members whose lacing bars are instanced ----
const X3 = [1, 0, 0], Y3 = [0, 1, 0], Z3 = [0, 0, 1];
const vsub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], vadd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const vmul = (a, k) => [a[0] * k, a[1] * k, a[2] * k], vunit = (a) => vmul(a, 1 / (Math.hypot(...a) || 1));
const vcross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// a built-up box member from a to b, d deep in the plane of its truss (normal n) and w across that plane
function mem(A, a, b, d, w, n = Z3) {
  const vert = Math.hypot(b[0] - a[0], b[2] - a[2]) < 1e-6;
  if (Math.abs(n[1]) > 0.9 || (vert && Math.abs(n[2]) > 0.9)) beam(A, a, b, d, w); else beam(A, a, b, w, d);
}
// a gusset plate at a joint of a truss in a z plane: s square, t thick (a little more than the members' width)
const gusset = (A, p, s, t) => beam(A, [p[0] - s / 2, p[1], p[2]], [p[0] + s / 2, p[1], p[2]], t, s);
// an open laced member: two light flanges d apart in its plane (normal n), with a zig-zag (or, with x2, double-X) of
// lacing bars between them; the bars go to `bars` as [from, to, normal, width] and are drawn as one InstancedMesh
function laced(A, bars, a, b, d, w, n = Z3, x2 = false) {
  const v = vsub(b, a), l = Math.hypot(...v), e = vunit(vcross(v, n)), f = d / 2 - 0.08;
  for (const s of [-f, f]) mem(A, vadd(a, vmul(e, s)), vadd(b, vmul(e, s)), 0.16, w, n);
  const k = Math.max(2, Math.round(l / Math.max(0.55, d * 1.1)));
  const P = (i, s) => vadd(vadd(a, vmul(v, i / k)), vmul(e, s));
  for (let i = 0; i < k; i++) {
    const s = i % 2 ? f : -f;
    bars.push([P(i, s), P(i + 1, -s), n, w]);
    if (x2) bars.push([P(i, -s), P(i + 1, s), n, w]);
  }
}

// one counterweight block, from its hanging pin (the middle of its top): `len` along the track, `h` tall, `t` thick,
// centred at z = zc; vertical sides, the bottom sloping up toward the river between chamfers, the outer face bevelled
// (faceted), rows of small square pockets on both faces
function slab(B, key, len, h, t, zc, seed) {
  const a = len / 2, poly = [[a, 0], [-a, 0], [-a, -h + 1.0], [-a + 1.2, -h], [a - 1.8, -h + 1.6], [a, -h + 3.8]];
  const out = Math.sign(zc), zi = zc - out * t / 2, zb = zc + out * (t / 2 - 0.35), zo = zc + out * t / 2;
  const cx = poly.reduce((s, p) => s + p[0], 0) / poly.length, cy = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const shrink = (k) => poly.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]), inset = shrink(0.94);
  prismZ(B[key], poly, zi, zb);
  for (let k = 0; k < poly.length; k++) { const k2 = (k + 1) % poly.length; quad(B[key], [...poly[k], zb], [...poly[k2], zb], [...inset[k2], zo], [...inset[k], zo]); }
  for (let k = 1; k < inset.length - 1; k++) tri(B[key], [...inset[0], zo], [...inset[k], zo], [...inset[k + 1], zo]);
  const lim = shrink(0.84), inside = (x, y) => lim.every((p, k) => { const q = lim[(k + 1) % lim.length]; return (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) <= 0; });
  const R = rng(seed), s = 0.36;
  for (let y = -1.4; y > -h + 1; y -= 0.95) {
    let x = -a + 0.8;
    while (x < a - 0.8) {
      if (R() < 0.3) for (let j = 2 + Math.floor(R() * 3); j > 0; j--, x += 0.55) {
        if (!inside(x, y) || !inside(x + s, y + s)) continue;
        for (const z of [zo + out * 0.02, zi - out * 0.02]) quad(B.pocket, [x, y, z], [x + s, y, z], [x + s, y + s, z], [x, y + s, z]);
      }
      x += 0.55 * (1 + Math.floor(R() * 3));
    }
  }
}

// one Strauss heel-trunnion bascule from the shared design BAS: the static tower, piers, houses and links into S (their
// lacing bars into Sb); the leaf, the counterweight frame and the blocks as their own groups, turned by `angle`
function bascule(THREE, g, S, Sb, emit, lace, L, spec, angle, key) {
  const path = dense(L, spec.line), D = BAS, ST = "steelAir", F = S[ST];
  const heel = sub(path, spec.heel - 0.00001, spec.heel + 0.00001)[0];
  const toe = sub(path, spec.toe - 0.00001, spec.toe + 0.00001)[0];
  const X = heel.x, Yh = heel.y, Z = heel.z, len = toe.x - X, hw = D.hw, base = Yh + D.base, [lx, ly] = D.link;
  // heel pier under the tower (narrow enough for the blocks to pass outside it), and the rest pier at the toe
  box(S.pier, X + D.rear - 2.5, RIVER_Y, Z - D.side - 1.2, X + 2.5, base, Z + D.side + 1.2);
  box(S.pier, X + len - 1.5, RIVER_Y, Z - hw - 1.5, X + len + 4, Yh - 2.0, Z + hw + 1.5);

  // ---- the leaf, in its own frame: x along the leaf from the heel trunnion, y from the top of rail, z across ----
  const Lf = bucket(), Lb = [], M_ = Lf[ST], P = Math.max(4, Math.round(len / D.panel)), xs = [];
  for (let i = 0; i <= P; i++) xs.push(len * i / P);
  const topN = P - 1, H = (x) => D.h1 + (D.h2 - D.h1) * x / xs[topN], yb = D.yb;
  for (const z of [-hw, hw]) {
    const T = (i) => [xs[i], H(xs[i]), z], Bt = (i) => [xs[i], yb, z];
    mem(M_, Bt(0), [len, yb, z], 1.2, 0.8);                                            // bottom chord
    for (let i = 0; i < topN; i++) mem(M_, T(i), T(i + 1), 1.1, 0.8);                  // top chord
    mem(M_, Bt(0), T(0), 1.3, 0.9);                                                    // heel post
    mem(M_, T(topN), [len, yb, z], 1.1, 0.8);                                          // sloped end post
    for (let i = 0; i < topN; i++) {
      const down = i % 2 === 0;
      mem(M_, down ? T(i) : Bt(i), down ? Bt(i + 1) : T(i + 1), 0.9, 0.7);             // main diagonals (Warren)
      if (i > 0 && i < topN - 1) laced(M_, Lb, down ? Bt(i) : T(i), down ? T(i + 1) : Bt(i + 1), 0.5, 0.45); // light counters
    }
    for (let i = 1; i <= topN; i++) laced(M_, Lb, Bt(i), T(i), 0.8, 0.6, Z3, true);    // laced verticals
    for (let i = 0; i <= topN; i++) { gusset(M_, T(i), 2.2, 0.95); gusset(M_, Bt(i), 2.2, 0.95); }
    gusset(M_, [len, yb, z], 1.8, 0.95);
  }
  for (let i = 0; i <= P; i++) {
    const x = xs[i];
    mem(M_, [x, yb, -hw], [x, yb, hw], 1.0, 0.5, X3);                                  // floor beams
    if (i > topN) continue;
    const y = H(x);
    if (i === 0 || i === topN) {                                                       // portals at the heel and the end post
      laced(M_, Lb, [x, y - 1.0, -hw], [x, y - 1.0, hw], 1.6, 0.5, X3, true);
      for (const s of [-1, 1]) mem(M_, [x, y - 4.5, s * hw], [x, y - 1.8, s * (hw - 2.6)], 0.6, 0.5, X3);
    } else laced(M_, Lb, [x, y - 0.5, -hw], [x, y - 0.5, hw], 0.9, 0.4, X3);           // top struts
    if (i < topN) for (const s of [-1, 1]) mem(M_, [x, y, s * hw], [xs[i + 1], H(xs[i + 1]), -s * hw], 0.25, 0.25, Y3); // top laterals
  }
  for (const o of spec.tracks.length ? spec.tracks : [0]) for (const d of [-1, 1]) beam(M_, [0, -0.75, -o + d], [len, -0.75, -o + d], 0.3, 0.9); // stringers
  box(Lf.grating, 0, -0.32, -hw + 0.4, len, -0.22, hw - 0.4);
  if (spec.tracks.length) track(Lf, [0, len / 2, len].map((x) => ({ x, y: 0, z: 0, lon: 0 })), spec.tracks.map((o) => -o), false);
  cylZ(Lf.machinery, 0, 0, -hw - 0.7, hw + 0.7, 0.8);                                  // heel trunnion
  cylZ(Lf.machinery, lx, ly, -D.lz - 0.35, D.lz + 0.35, 0.45);                         // the links' pin
  const leaf = new THREE.Group(); leaf.name = `${key}-leaf`; leaf.position.set(X, Yh, Z); leaf.rotation.z = angle;
  emit(Lf, leaf); lace(Lb, leaf); g.add(leaf);

  // ---- the tower: two sides outside the leaf, an inclined front leg from the heel to the counterweight trunnion C, a
  // rear column, a top girder, a middle girder and laced X bracing; across the track only at the back and over C ----
  const C = [X + D.C[0], Yh + D.C[1]], xr = X + D.rear, ys = Yh + D.strut, x0 = X - 1.5, zs = D.side;
  const legX = (y) => x0 + (C[0] - x0) * (y - base) / (C[1] - base), xm = (xr + legX(ys)) / 2;
  for (const z of [Z - zs, Z + zs]) {
    const p = (x, y) => [x, y, z];
    mem(F, p(x0, base), p(...C), 1.5, 1.1);                                            // inclined front leg
    mem(F, p(xr, base), p(xr, C[1]), 1.4, 1.1);                                         // rear column
    mem(F, p(xr, C[1]), p(...C), 1.5, 1.1);                                             // top girder
    mem(F, p(xr, ys), p(legX(ys), ys), 1.1, 0.9);                                       // middle girder
    laced(F, Sb, p(xr, base), p(legX(ys), ys), 0.9, 0.6, Z3, true); laced(F, Sb, p(x0, base), p(xr, ys), 0.9, 0.6, Z3, true);
    laced(F, Sb, p(xr, ys), p(...C), 0.9, 0.6, Z3, true); laced(F, Sb, p(legX(ys), ys), p(xr, C[1]), 0.9, 0.6, Z3, true);
    laced(F, Sb, p(xm, base), p(xm, C[1]), 0.8, 0.6, Z3, true);
    for (const q of [p(x0 - 0.5, base + 1.2), p(xr, base + 1.2), p(xr, ys), p(legX(ys), ys), p(xr, C[1]), p(...C)]) gusset(F, q, 2.6, 1.2);
  }
  mem(F, [xr, ys, Z - zs], [xr, ys, Z + zs], 1.3, 1.0, X3);                             // rear portal: girders, laced X, knees
  mem(F, [xr, C[1], Z - zs], [xr, C[1], Z + zs], 1.3, 1.0, X3);
  for (const s of [-1, 1]) {
    laced(F, Sb, [xr, ys + 0.7, Z - s * zs], [xr, C[1] - 0.7, Z + s * zs], 1.0, 0.6, X3, true);
    mem(F, [xr, ys - 4, Z + s * zs], [xr, ys - 0.6, Z + s * (zs - 3)], 0.8, 0.7, X3);
  }
  mem(F, [C[0], C[1] + 1.0, Z - zs], [C[0], C[1] + 1.0, Z + zs], 1.4, 1.0, X3);         // strut over the trunnion
  cylZ(S.machinery, C[0], C[1], Z - D.tz - 0.7, Z + D.tz + 0.7, 0.8);                   // counterweight trunnion
  // machinery house on a platform at the middle girder, behind the leaf's swing and below the frame's
  box(S.grating, xr + 0.6, ys + 0.5, Z - zs, X - 17, ys + 0.65, Z + zs);
  mem(F, [X - 17.5, ys, Z - zs], [X - 17.5, ys, Z + zs], 1.0, 0.6, X3);
  house(S, "machinery", X - 27, X - 20, ys + 0.65, ys + 4.0, Z - 3.8, Z + 3.8);
  // operator's house on a bracket on the south side at deck level, outside the blocks' swing
  if (spec.house) {
    const z0 = Z + D.tz + 1.6;
    box(S.frame, X - 12, Yh - 1.1, Z + zs, X - 3.5, Yh - 0.6, z0 + 3.8);
    box(S.grating, X - 12, Yh - 0.6, Z + hw + 0.6, X - 3.5, Yh - 0.5, z0);
    house(S, "brick", X - 11.5, X - 4, Yh - 0.6, Yh + 3.6, z0, z0 + 3.6);
  }

  // ---- the counterweight frame, in its own frame from C: two heavy triangles (end E, Eb; top chord node M; the link pin
  // T over C) with laced sub-members, over the two blocks; turning through the leaf's angle ----
  const Ar = bucket(), Ab = [], A_ = Ar[ST], T = D.link, O = [0, 0];
  for (const z of [-D.tz, D.tz]) {
    const p = ([x, y]) => [x, y, z], mid = (u, v) => p([(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]);
    mem(A_, p(D.E), p(D.M), 1.3, 1.0); mem(A_, p(D.M), p(T), 1.3, 1.0);                // straight top chord
    mem(A_, p(D.Eb), p(O), 1.3, 1.0);                                                  // bottom chord
    mem(A_, p(D.E), p(D.Eb), 1.4, 1.1);                                                // end post over the block
    mem(A_, p(D.E), p(O), 1.1, 0.9); mem(A_, p(D.M), p(O), 1.1, 0.9);                 // heavy diagonals down to the trunnion
    mem(A_, p(O), p(T), 1.3, 1.0);                                                     // post up to the link pin
    for (const [a, b, c] of [[D.E, D.Eb, O], [D.E, O, D.M], [D.M, O, T]]) {             // laced sub-members in each triangle
      laced(A_, Ab, mid(a, b), mid(b, c), 0.7, 0.5); laced(A_, Ab, mid(b, c), mid(c, a), 0.7, 0.5); laced(A_, Ab, mid(c, a), mid(a, b), 0.7, 0.5);
      laced(A_, Ab, p(b), mid(c, a), 0.7, 0.5);
    }
    for (const q of [D.E, D.Eb, D.M, T, O]) gusset(A_, p(q), 2.6, 1.2);
  }
  mem(A_, [T[0], T[1], -D.tz], [T[0], T[1], D.tz], 1.1, 0.8, X3);                         // sway bracing between the trusses
  mem(A_, [D.M[0], D.M[1], -D.tz], [D.M[0], D.M[1], D.tz], 1.0, 0.8, X3);
  for (const s of [-1, 1]) {
    laced(A_, Ab, [0.3, 3.5, -s * D.tz], [T[0] - 0.1, T[1] - 0.9, s * D.tz], 0.8, 0.5, X3);
    laced(A_, Ab, [D.M[0], D.M[1], -s * D.tz], [T[0], T[1], s * D.tz], 0.7, 0.4, Y3);
  }
  cylZ(Ar.machinery, T[0], T[1], -D.tz - 0.4, D.tz + 0.4, 0.45);                        // the links' pin
  for (const s of [-1, 1]) cylZ(Ar.machinery, D.Eb[0], D.Eb[1], s * D.tz - 1.4, s * D.tz + 1.4, 0.5); // the blocks' pins
  const arm = new THREE.Group(); arm.name = `${key}-counterweight-truss`; arm.position.set(C[0], C[1], Z); arm.rotation.z = angle;
  emit(Ar, arm); lace(Ab, arm); g.add(arm);
  // the two blocks hang on pins under the frame's end and stay plumb: grey on the south side, tan on the north
  const Cw = bucket(), [cl, ch, ct] = D.cwt;
  slab(Cw, "cwt", cl, ch, ct, D.tz, key.length * 7 + 1); slab(Cw, "cwtTan", cl, ch, ct, -D.tz, key.length * 7 + 2);
  const cw = new THREE.Group(); cw.name = `${key}-counterweights`; cw.position.set(D.Eb[0], D.Eb[1] - 0.7, 0); cw.rotation.z = -angle;
  emit(Cw, cw); arm.add(cw);
  // the links, heavy, parallel to the line from the heel trunnion to C: leaf pin + R(link) to C + R(link)
  const rv = [lx * Math.cos(angle) - ly * Math.sin(angle), lx * Math.sin(angle) + ly * Math.cos(angle)];
  for (const z of [Z - D.lz, Z + D.lz]) mem(F, [X + rv[0], Yh + rv[1], z], [C[0] + rv[0], C[1] + rv[1], z], 1.2, 0.5);
}
