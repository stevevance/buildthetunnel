/*
 * 71st St and Exchange Ave outside the blocks from Jeffery to Yates (those are in stretch.js): street lights, low walk lamps, benches,
 * bins, hydrants, crosswalks and people, set by the curbs of OpenStreetMap's roadways. Places and styles are assumed; the trees are real.
 */
export function buildStreet({ THREE, scene, D, SB, gap, lit, batch, add, pairs, hash, onX, line71, built, peopleKit, from, to, skip }) {
  const metal = batch(), glass = batch(), mark = batch(), people = [], STEP = 4, curb = { "-1": new Map(), 1: new Map() };
  // each roadway's outer curb, metres to the side of our track, every 4 m
  for (const r of D.roads) if (line71(r.n) && r.o && r.k !== "service") { const q = pairs(r.p); for (let i = 0; i + 1 < q.length; i++) { const l = Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1]), n = Math.max(1, Math.ceil(l / 2)); for (let j = 0; j <= n; j++) { const x = q[i][0] + (q[i + 1][0] - q[i][0]) * j / n, z = q[i][1] + (q[i + 1][1] - q[i][1]) * j / n, m = SB.near(x, z), s = m.side > 0 ? 1 : -1; if (Math.abs(m.side) < 26) curb[s].set(Math.round(m.d / STEP), m.side + s * r.w / 2); } } }
  const edge = (d, s) => curb[s].get(Math.round(d / STEP)) ?? curb[s].get(Math.round(d / STEP) + 1) ?? curb[s].get(Math.round(d / STEP) - 1), free = (d, s, o) => { const p = SB.at(d, s * 1 + o); return !built(p[0], p[2], 0.4); };
  const kit = peopleKit({ THREE, fine: false }), KIND = ["commuter", "student", "nurse", "trades", "elder", "dress", "parent", "student"]; let lamps = 0;
  for (let d = from, i = 0; d < to; d += 15, i++) for (const side of [-1, 1]) {
    if (d > skip[0] && d < skip[1] || onX(d, 5)) continue; const e = edge(d, side); if (e === undefined) continue;
    const s = e + side * 0.7, Z = (y, a = 0, o = 0) => SB.at(d + a, s + side * o, y), h = hash(d * 7.1 + side), t = SB.dir(d); if (!free(d, s, 0)) continue;
    if ((i + (side > 0 ? 1 : 0)) % 2 === 0) { lamps++; metal.paint(0x6b6f70); metal.rod(Z(0), Z(0.7), 0.14); metal.rod(Z(0.7), Z(8.4), 0.085); metal.rod(Z(8.3), Z(9.1, 0, -1.1), 0.05); metal.rod(Z(9.1, 0, -1.1), Z(9.25, 0, -2.3), 0.045); const v = Z(9.22, 0, -2.6); metal.box(v[0], v[1], v[2], 0.14, 0.07, 0.36, t[0], t[2], true); glass.paint(0xf6f1e2); glass.box(v[0], v[1] - 0.08, v[2], 0.11, 0.02, 0.28, t[0], t[2], true); }
    else {
      metal.paint(0x1d2021);
      if (h < 0.26) { const v = Z(0.45, 2, 0.6), k = Z(0.72, 2, 0.88); metal.box(v[0], v[1], v[2], 0.85, 0.035, 0.24, t[0], t[2], true); metal.box(k[0], k[1], k[2], 0.85, 0.2, 0.03, t[0], t[2]); for (const a of [-0.75, 0.75]) metal.rod(Z(0, 2 + a, 0.6), Z(0.45, 2 + a, 0.6), 0.05); }
      if (h > 0.2 && h < 0.5) { const v = Z(0.5, 4.4, 0.1); metal.paint(0x3f5248); metal.box(v[0], v[1], v[2], 0.27, 0.46, 0.27, t[0], t[2]); }
      if (h > 0.72) { metal.paint(0xb4442f); metal.rod(Z(0, -2.5), Z(0.68, -2.5), 0.12); metal.rod(Z(0.46, -2.72), Z(0.46, -2.28), 0.07); }
      if (h > 0.5 && h < 0.72) { metal.paint(0x8f9496); metal.rod(Z(0, 1), Z(2.6, 1), 0.03); const v = Z(2.25, 1); metal.paint(0xe9e9e4); metal.box(v[0], v[1], v[2], 0.02, 0.23, 0.15, t[0], t[2]); }      // a parking sign, left blank
    }
    const n = hash(d * 3.3 + side) < 0.34 ? 1 + (hash(d * 9.7) < 0.3 ? 1 : 0) : 0; for (let k = 0; k < n; k++) { const dd = d + 5 * hash(d + k) + k * 0.9, o = 1.6 + 1.8 * hash(d * 1.9 + side + k * 0.2), p = SB.at(dd, s + side * o), w = hash(d * 2.9 + side) < 0.5 ? 1 : -1; if (onX(dd, 2) || built(p[0], p[2], 0.6) || Math.abs(dd - 5159.7) < 0.4) continue; const g = kit.person(KIND[(i + k) % 8], 500 + i * 2 + k); g.position.set(p[0], dd < 3800 && ![1678.5, 1812.2, 1964.1].some((v) => Math.abs(v - dd) < 0.4) || Math.abs(dd - 4962) < 0.4 ? 0.07 : 0.02, p[2]); g.rotation.y = Math.atan2(t[0] * w, t[2] * w) + (hash(d * 8.3 + k) - 0.5) * 0.4; people.push(g); }
  }
  // crosswalks over both roadways, on each side of a cross street
  for (const x of D.crossings) if (x > from && x < to && !(x > skip[0] - 10 && x < skip[1] - 90)) for (const f of [-1, 1]) { const c = x + f * 9.3; for (const side of [-1, 1]) { const e = edge(c, side); if (e === undefined) continue; const a = side > 0 ? 3.1 : gap(c).side - 3.1; if ((e - a) * side < 4) continue; mark.paint(0xe6e4dc); for (let s = a + side * 0.4; (e - s) * side > 0.5; s += side * 1.2) { const r = s + side * 0.5, l = Math.min(s, r), g = Math.max(s, r); mark.quad(SB.at(c - 1.3, g, 0.1), SB.at(c + 1.3, g, 0.1), SB.at(c + 1.3, l, 0.1), SB.at(c - 1.3, l, 0.1)); } } }
  if (people.length) { const crowd = kit.bake(people); crowd.castShadow = true; crowd.userData.people = people.map((g) => g.position.toArray()); scene.add(crowd); }   // (people: for lint.html)
  add(metal.meshes(lit({ roughness: 0.6 })), true); add(glass.meshes(lit({ roughness: 0.3 }))); add(mark.meshes(lit()));
  return { lamps, people: people.length };
}
