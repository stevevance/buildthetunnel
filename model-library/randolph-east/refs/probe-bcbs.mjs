// Hunts the white streak (2026-12-13): for every mass, as the builder clips and insets it, lists walls whose inset
// edge reversed, tall walls under 0.6 m wide, and see-through slots (two masses' walls facing each other < 1 m apart).
// Usage: node model-library/randolph-east/refs/probe-bcbs.mjs
import fs from "node:fs";
const src = fs.readFileSync(new URL("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/randolph-east/randolph-east.js", import.meta.url), "utf8");
const body = src.slice(src.indexOf("const [C0"), src.indexOf("// ---- Triangle soups"));
const { pts, clean, inset, clip, BUILDINGS } = new Function("RANDOLPH_EAST_CENTRE", body +
  "; return { pts, clean, inset, clip, BUILDINGS };")([-87.6195, 41.8852]);
const f = (p) => p.map((v) => v.toFixed(2)).join(",");
for (const b of BUILDINGS) {
  const walls = [];
  b.masses.forEach((m, mi) => {
    // the builder's order since the fix: inset, then clip (r0 is the clipped ring without the inset, for comparison)
    let r0 = clean(pts(m.ring)), r = inset(r0, 0.15 * m.rank);
    if (m.clip) { r0 = clean(clip(r0, m.clip)); r = clean(clip(r, m.clip)); }
    if (r.length !== r0.length) r0 = r;
    r.forEach((a, i) => {
      const c = r[(i + 1) % r.length], a0 = r0[i], c0 = r0[(i + 1) % r0.length];
      const d = [c[0] - a[0], c[1] - a[1]], d0 = [c0[0] - a0[0], c0[1] - a0[1]], len = Math.hypot(...d);
      if (d[0] * d0[0] + d[1] * d0[1] < 0) console.log(b.name, mi, "REVERSED", f(a), f(c));
      if (len < 0.6 && m.top > 30) console.log(b.name, mi, `thin wall ${len.toFixed(2)} m`, f(a), f(c), "to", m.top);
      walls.push({ mi, a, c, top: m.top, n: [d[1] / len, -d[0] / len] });
    });
  });
  // facing walls of different masses: antiparallel normals, < 1 m apart, overlapping along their length
  for (const p of walls) for (const q of walls) {
    if (p.mi >= q.mi || p.n[0] * q.n[0] + p.n[1] * q.n[1] > -0.99) continue;
    const gap = (q.a[0] - p.a[0]) * p.n[0] + (q.a[1] - p.a[1]) * p.n[1];
    if (gap <= 0.02 || gap > 1) continue;
    const t = [-p.n[1], p.n[0]], s = (x) => x[0] * t[0] + x[1] * t[1];
    const lo = Math.max(Math.min(s(p.a), s(p.c)), Math.min(s(q.a), s(q.c))), hi = Math.min(Math.max(s(p.a), s(p.c)), Math.max(s(q.a), s(q.c)));
    if (hi - lo > 0.5) console.log(b.name, `SLOT ${gap.toFixed(2)} m wide, ${(hi - lo).toFixed(1)} m long, masses ${p.mi}/${q.mi}, to ${Math.min(p.top, q.top)}`, f(p.a), f(p.c));
  }
}
