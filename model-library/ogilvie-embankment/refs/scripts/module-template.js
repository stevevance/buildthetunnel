// Metra's Ogilvie embankment: the Union Pacific's fill out of the Ogilvie Transportation Center, from the end of the
// station's stub north of Lake St (where model-library/ogilvie-500-west-madison/ogilvie-500-west-madison.js stops, film z -2440) north between Clinton
// and Canal streets to Kinzie St, then north-west over Grand, Ohio, Halsted, Chicago Ave and the rest to where the
// cab-ride film's own UP North takes over, just north of Chicago/Halsted (Fry and Sangamon streets, 41.8978 N); and the
// UP West (Geneva Subdivision) splitting off west along Kinzie St, over Jefferson St and the Low Line and over Desplaines
// St, to 300 m from the split (just short of Union Ave). The UP North and UP Northwest (Harvard Subdivision) run on it.
// For the cab-ride film (brag-output/2026-11-24-cab-ride-hyde-rogers) and Chicago Cityscape's Development Map.
//
// What it draws (local metres from `origin`, x east, y up, z south; y = 0 is street level, 180.6 m NAVD88):
//   - The fill: a ballast top at the measured bed height, sides that are retaining walls (concrete) where the LiDAR
//     shows the top dropping to the ground within 3 m, else grassed slopes (no flatter than 1:1.6); square ends.
//   - A bridge over every street that passes under: concrete abutments parallel to the street, down to the street's
//     level, a steel plate girder along each side of the deck and the deck's soffit 1.3 m under the rail; steel bents at
//     30% and 70% of the longer spans (more than 35 m, except over Jefferson St and the Low Line).
//   - The tracks: every Harvard and Geneva Subdivision track and crossover OpenStreetMap has, rails and ties as
//     cab-ride.js draws them (no wires: the UP lines out of Ogilvie are diesel); south of OSM's data (Lake St to
//     Carroll Ave) the ten tracks leaving Ogilvie's deck at 4.4 m, merging into OSM's six by Carroll Ave.
//
// Where the numbers come from:
//   - Measured, Cook County's 2022 LiDAR (ISGS IL_Cook_DTM_2022 and IL_Cook_DSM_2022), cross-sections +-44 m every 2 m,
//     every 10 m along both lines, and the centre every 2 m (model-library/ogilvie-embankment/refs/scripts/measure.py, analyse.py;
//     data/stations.json, geneva.json): the bed (DSM over the tracks, median of five sections) 5.3 m over the street at
//     Lake St, 6.4 at Carroll, 7.0 from Kinzie to Ohio, 6.8 at Halsted, 6.5 at Chicago Ave, 5.6 at the north end; the
//     Geneva Subdivision 6.7-7.1. The top's edges and the feet (where the bare earth falls 1.2 m below the bed, and to
//     0.8 m above the ground 36-44 m out). The streets under it and their levels (the dips in the bare earth): Fulton
//     -0.5, Carroll -0.9, Kinzie -0.6, Jefferson St and the Low Line -0.8 (7.8 m under the rail; the Low Line's own
//     survey: 7.9), Desplaines 0.0, Grand -0.2, Union -0.3, Ohio -1.9 (8.9 m under the rail), Halsted at Erie -0.2,
//     Green 0.0, Huron -0.1, Superior 0.1, Chicago 0.1, Fry and Sangamon -0.9; each bridge's length along the line.
//   - From OpenStreetMap (the ways saved in model-library/ohio-feeder/refs/ and model-library/chicago-halsted-viaducts/refs/, November 2026; Overpass
//     itself was unreachable from the droplet): the tracks, the crossovers, the Geneva Subdivision's line.
//   - Assumed: the deck's depth (1.3 m to the soffit) and the girders' height over the rail (0.6 m); the bents and where
//     they stand; that the abutments run parallel to their streets; the ten tracks over Lake St and how they merge; the
//     streets' level across each bridge (one value, the lowest); the 2-m sampling of the edges (+-1 m).
//   - Not drawn: signal bridges and signals (not checked against imagery), switches' frogs and points, the UP's
//     buildings, trains. The streets themselves (the city layer's).
//   Sources: model-library/ogilvie-embankment/ogilvie-embankment.md. 51,488 triangles (19,646 merged, 15,921 instanced ties of 2) and 7
//   materials (counted on export, model-library/ogilvie-embankment/refs/scripts/check.mjs). Generated: edit scripts/module-template.js
//   and rerun scripts/gen.py, don't edit this file by hand.
//
//   import { buildOgilvieEmbankment, ogilvieEmbankmentSite } from "../../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/ogilvie-embankment/refs/scripts/ogilvie-embankment.js";
//   scene.add(buildOgilvieEmbankment({ THREE, origin: city.origin }));

export const OGILVIE_EMBANKMENT_CENTRE = [-87.6455, 41.8915];
export const OGILVIE_EMBANKMENT_GROUND_NAVD88 = 180.6;
const DATA = /*@DATA@*/null;

const proj = (origin) => {
  const kx = 111320 * Math.cos(origin[1] * Math.PI / 180), kz = 111070;
  return (lon, lat) => [(lon - origin[0]) * kx, (origin[1] - lat) * kz];
};
// a strip's stations: [d, lon, lat, tx, tz, H, topL, topR, footL, footR] every 10 m; at(d) interpolates
const stripFn = (rows, origin) => {
  const P = proj(origin), xz = rows.map((r) => P(r[1], r[2]));
  const d0 = rows[0][0], step = rows[1][0] - rows[0][0], last = rows.length - 1;
  return (d) => {
    const f = Math.min(Math.max((d - d0) / step, 0), last), i = Math.min(Math.floor(f), last - 1), u = f - i;
    const a = rows[i], b = rows[i + 1], L = (k) => a[k] + (b[k] - a[k]) * u;
    const tx = L(3), tz = L(4), n = Math.hypot(tx, tz);
    return { x: xz[i][0] + (xz[i + 1][0] - xz[i][0]) * u, z: xz[i][1] + (xz[i + 1][1] - xz[i][1]) * u, tx: tx / n, tz: tz / n,
      H: L(5), eL: L(6), eR: L(7), fL: L(8), fR: L(9) };
  };
};
const footRing = (rows, origin) => {
  const at = stripFn(rows, origin), ring = [];
  for (const r of rows) { const s = at(r[0]); ring.push([s.x - s.tz * s.fL, s.z + s.tx * s.fL]); }
  for (const r of [...rows].reverse()) { const s = at(r[0]); ring.push([s.x - s.tz * s.fR, s.z + s.tx * s.fR]); }
  return ring.map(([x, z]) => [+x.toFixed(2), +z.toFixed(2)]);
};

// The ground the model stands on, as closed rings of [x, z] round origin: clears the city layer's buildings and trees
export function ogilvieEmbankmentSite(origin = OGILVIE_EMBANKMENT_CENTRE) {
  return [footRing(DATA.harvard, origin), footRing(DATA.geneva, origin)];
}
// What it replaces on a basemap (the Development Map's `replaces`): the same rings
export const ogilvieEmbankmentFootprints = ogilvieEmbankmentSite;
export const OGILVIE_EMBANKMENT_BBOX = (() => {                   // [W, S, E, N]
  const C = OGILVIE_EMBANKMENT_CENTRE, kx = 111320 * Math.cos(C[1] * Math.PI / 180);
  const ll = ogilvieEmbankmentSite(C).flat().map(([x, z]) => [C[0] + x / kx, C[1] - z / 111070]);
  const lo = ll.map((p) => p[0]), la = ll.map((p) => p[1]);
  return [Math.min(...lo), Math.min(...la), Math.max(...lo), Math.max(...la)].map((v) => +v.toFixed(6));
})();

export function buildOgilvieEmbankment({ THREE, origin = OGILVIE_EMBANKMENT_CENTRE, tracks = true, parking = false } = {}) {
  // (parking: the Development Map's switch for surface lots; this model draws none)
  const group = new THREE.Group();
  group.name = "ogilvie-embankment";
  const std = (o) => new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0, side: THREE.DoubleSide, ...o });
  const M = {
    slope: std({ color: 0x76805a }), wall: std({ color: 0x9d9e97, roughness: 0.95 }), top: std({ color: 0x6b6660 }),
    girder: std({ color: 0x6d7773, roughness: 0.75, metalness: 0.15 }), soffit: std({ color: 0x8d8f89, emissive: 0x2a2b28 }),
    tie: std({ color: 0x3a3632, side: THREE.FrontSide }),
    rail: std({ color: 0xcfd6da, roughness: 0.5, metalness: 0.2, emissive: 0x39424a, emissiveIntensity: 0.45, side: THREE.FrontSide }),
  };
  const buf = {};                                                 // per material: positions, indices (merged at the end)
  const quad = (m, a, b, c, d) => {
    const B = buf[m] ||= { p: [], i: [] }, n = B.p.length / 3;
    B.p.push(...a, ...b, ...c, ...d); B.i.push(n, n + 1, n + 2, n, n + 2, n + 3);
  };
  const ribbon = (m, sample, n) => { for (let i = 0; i < n; i++) { const [a, b] = sample(i), [c, d] = sample(i + 1); quad(m, a, b, d, c); } };
  const DECK = 1.3, PARAPET = 0.6, BALLAST = 0.25;

  const strip = (rows, bridges, ends) => {
    const at = stripFn(rows, origin), D0 = rows[0][0], D1 = rows[rows.length - 1][0];
    const P = (d, off, y) => { const s = at(d); return [s.x - s.tz * off, y, s.z + s.tx * off]; };
    const clamp = (d) => Math.min(Math.max(d, D0), D1);
    const top = (d) => at(d).H - BALLAST;
    const E = { eL: (d) => at(d).eL, eR: (d) => at(d).eR, fL: (d) => at(d).fL, fR: (d) => at(d).fR };
    // where an edge (offset off) meets the abutment line through the centre at d, parallel to the street (axis a)
    const cut = (d, axis, off) => {
      const s = at(d), a = axis === "EW" ? [1, 0] : [0, 1], cr = (ux, uz) => ux * a[1] - uz * a[0];
      const ct = cr(s.tx, s.tz), cn = cr(-s.tz, s.tx);
      return Math.abs(ct) < 0.2 ? d : d - off * cn / ct;
    };
    const edgeCut = (d, axis, Ek) => { let e = d; for (let k = 0; k < 3; k++) e = cut(d, axis, E[Ek](e)); return clamp(e); };
    const N = (a, b) => Math.max(1, Math.ceil((b - a) / 4));
    // the top: continuous over the bridges
    ribbon("top", (i) => { const d = D0 + (i / N(D0, D1)) * (D1 - D0); return [P(d, at(d).eL, top(d)), P(d, at(d).eR, top(d))]; }, N(D0, D1));
    // the sides, broken at each bridge
    for (const [Ek, Fk] of [["eL", "fL"], ["eR", "fR"]]) {
      const rt = [D0], rb = [D0];
      for (const [a, b, axis] of bridges) { rt.push(edgeCut(a, axis, Ek), edgeCut(b, axis, Ek)); rb.push(edgeCut(a, axis, Fk), edgeCut(b, axis, Fk)); }
      rt.push(D1); rb.push(D1);
      for (let j = 0; j + 1 < rt.length; j += 2) {
        const n = N(Math.min(rt[j], rb[j]), Math.max(rt[j + 1], rb[j + 1]));
        // wall or slope by stretches of about 20 m, so a side that changes from one to the other does so cleanly
        const parts = Math.max(1, Math.round((rt[j + 1] - rt[j]) / 20));
        for (let q = 0; q < parts; q++) {
          const t0 = rt[j] + (q / parts) * (rt[j + 1] - rt[j]), t1 = rt[j] + ((q + 1) / parts) * (rt[j + 1] - rt[j]);
          const u0 = rb[j] + (q / parts) * (rb[j + 1] - rb[j]), u1 = rb[j] + ((q + 1) / parts) * (rb[j + 1] - rb[j]);
          const mid = (t0 + t1) / 2, wall = Math.abs(E[Fk](mid) - E[Ek](mid)) < 0.5;
          const m = Math.max(1, Math.ceil(n / parts));
          ribbon(wall ? "wall" : "slope", (i) => { const t = t0 + (i / m) * (t1 - t0), u = u0 + (i / m) * (u1 - u0);
            return [P(t, E[Ek](t), top(t)), P(u, E[Fk](u), 0)]; }, m);
        }
      }
    }
    // across: an abutment face parallel to the street at each bridge's ends, the strip's square ends
    const face = (d, axis, y0) => {
      const ks = ["fL", "eL", "eR", "fR"], pts = ks.map((k) => { const e = axis ? edgeCut(d, axis, k) : d; return [e, E[k](e), k[0] === "f" ? 0 : top(e)]; });
      for (let i = 0; i < 3; i++) {
        const [e0, o0, y0a] = pts[i], [e1, o1, y1a] = pts[i + 1];
        quad("wall", P(e0, o0, y0), P(e1, o1, y0), P(e1, o1, y1a), P(e0, o0, y0a));
      }
    };
    if (ends[0]) face(D0, null, 0);
    if (ends[1]) face(D1, null, 0);
    const bents = [];
    for (const [a, b, axis, y, name] of bridges) {
      const ys = Math.min(0, y);
      face(a, axis, ys); face(b, axis, ys);
      const m = Math.max(2, Math.ceil((b - a) / 2));
      const along = (Ek, f) => { const c0 = edgeCut(a, axis, Ek), c1 = edgeCut(b, axis, Ek); return c0 + f * (c1 - c0); };
      ribbon("soffit", (i) => { const t = along("eL", i / m), u = along("eR", i / m); return [P(t, at(t).eL, at(t).H - DECK), P(u, at(u).eR, at(u).H - DECK)]; }, m);
      for (const Ek of ["eL", "eR"]) ribbon("girder", (i) => { const t = along(Ek, i / m); return [P(t, at(t)[Ek], at(t).H - DECK), P(t, at(t)[Ek], at(t).H + PARAPET)]; }, m);
      if (b - a > 35 && !/Low Line/.test(name)) for (const f of [0.3, 0.7]) bents.push([a + f * (b - a), axis, ys]);
    }
    // the bents: steel columns every 4 m across under the deck, in a line parallel to the street
    for (const [d, axis, ys] of bents) {
      const s = at(d);
      for (let off = s.eL + 1; off <= s.eR - 1 + 1e-6; off += Math.max(3, (s.eR - s.eL - 2) / Math.round((s.eR - s.eL - 2) / 4))) {
        const e = cut(d, axis, off), h = at(e).H - DECK, [x, , z] = P(e, off, 0), w = 0.35;
        quad("girder", [x - w, ys, z - w], [x + w, ys, z - w], [x + w, h, z - w], [x - w, h, z - w]);
        quad("girder", [x + w, ys, z - w], [x + w, ys, z + w], [x + w, h, z + w], [x + w, h, z - w]);
        quad("girder", [x + w, ys, z + w], [x - w, ys, z + w], [x - w, h, z + w], [x + w, h, z + w]);
        quad("girder", [x - w, ys, z + w], [x - w, ys, z - w], [x - w, h, z - w], [x - w, h, z + w]);
      }
      const t0 = cut(d, axis, s.eL), t1 = cut(d, axis, s.eR);    // and the cap beam over them
      const cap = (off, t, y) => P(t, off, y);
      ribbon("girder", (i) => { const off = i ? s.eR : s.eL, t = i ? t1 : t0, h = at(t).H - DECK;
        return [cap(off, t, h - 0.8), cap(off, t, h)]; }, 1);
    }
  };
  strip(DATA.harvard, DATA.harvardBridges, [true, true]);
  strip(DATA.geneva, DATA.genevaBridges, [false, true]);         // (its east end is inside the Harvard Subdivision's fill)

  if (tracks) {
    const P = proj(origin), TIE = 0.65, GAUGE = 0.7175, RW = 0.07, RH = 0.16;
    const ties = [];
    for (const t of DATA.tracks) {
      const pts = t.map(([lon, lat, y]) => { const [x, z] = P(lon, lat); return [x, y, z]; });
      let carry = 0;
      for (let k = 0; k + 1 < pts.length; k++) {
        const [x0, y0, z0] = pts[k], [x1, y1, z1] = pts[k + 1], L = Math.hypot(x1 - x0, z1 - z0);
        if (L < 0.05) continue;                                   // (OSM repeats nodes where ways join)
        const tx = (x1 - x0) / L, tz = (z1 - z0) / L, nx = -tz, nz = tx;
        for (const s of [-GAUGE, GAUGE]) {                        // the rails: top and both sides
          const a = [x0 + nx * s, y0, z0 + nz * s], b = [x1 + nx * s, y1, z1 + nz * s];
          const o = (p, dn, y) => [p[0] + nx * dn, p[1] + y, p[2] + nz * dn];
          quad("rail", o(a, -RW, 0), o(a, RW, 0), o(b, RW, 0), o(b, -RW, 0));
          quad("rail", o(a, -RW, -RH), o(a, -RW, 0), o(b, -RW, 0), o(b, -RW, -RH));
          quad("rail", o(a, RW, 0), o(a, RW, -RH), o(b, RW, -RH), o(b, RW, 0));
        }
        for (let s = carry; s < L; s += TIE) { const f = s / L; ties.push([x0 + (x1 - x0) * f, y0 + (y1 - y0) * f - RH - 0.02, z0 + (z1 - z0) * f, Math.atan2(-tz, tx)]); }
        carry = (carry - L) % TIE; if (carry < 0) carry += TIE;
      }
    }
    // the ties: one flat slab each (their tops; they sit in the ballast), instanced
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([-0.12, 0, -1.3, -0.12, 0, 1.3, 0.12, 0, 1.3, 0.12, 0, -1.3], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
    if (g.attributes.normal.getY(0) < 0) g.setIndex([0, 2, 1, 0, 3, 2]), g.computeVertexNormals();
    const im = new THREE.InstancedMesh(g, M.tie, ties.length), o = new THREE.Object3D();
    ties.forEach(([x, y, z, r], i) => { o.position.set(x, y, z); o.rotation.set(0, r, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.name = "ties";
    group.add(im);
  }
  for (const [m, B] of Object.entries(buf)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(B.p, 3));
    g.setIndex(B.i); g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, M[m]); mesh.name = m;
    group.add(mesh);
  }
  return group;
}
