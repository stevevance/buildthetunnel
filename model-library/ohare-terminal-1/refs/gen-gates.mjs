// Gates and their jet bridges for model-library/ohare-terminal-1/ohare-terminal-1.js: node model-library/ohare-terminal-1/refs/gen-gates.mjs <osm-t1.json>
// For each B/C gate node (duplicates within 5 m merged), the nearest point on its concourse's OSM outline is the
// bridge's root; its heading is the OSM jet_bridge way nearest the gate (away from the wall) when one starts within
// 12 m of the wall there, else the outline's outward normal. Also lists long OSM jet_bridge ways (> 35 m) that touch
// the outlines (fixed walkways). Prints JS literals to paste into the module.
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const rings = { B: d.rings.find((r) => r.name === "B").p, C: d.rings.find((r) => r.name === "C" && r.role === "outer").p };
const near = (p, ring) => {
  let best = { d: 1e9 };
  for (let i = 1; i < ring.length; i++) {
    const a = ring[i - 1], b = ring[i], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / l2));
    const q = [a[0] + dx * t, a[1] + dz * t], dd = Math.hypot(p[0] - q[0], p[1] - q[1]);
    if (dd < best.d) best = { d: dd, q, e: [dx, dz] };
  }
  return best;
};
const area = (r) => r.reduce((s, p, i) => (i ? s + (r[i - 1][0] * p[1] - p[0] * r[i - 1][1]) : s), 0) / 2;
const gates = [];
for (const g of d.gates) {
  const ref = String(g.ref).replace(/\s+/g, "");
  if (/-/.test(ref)) continue; // "B22-24": a label node, not a gate
  if (gates.some((h) => Math.hypot(h.p[0] - g.p[0], h.p[1] - g.p[1]) < 5)) continue;
  gates.push({ ref, p: g.p });
}
const out = [];
for (const g of gates) {
  const c = g.ref[0], ring = rings[c], n = near(g.p, ring);
  // outward normal of the nearest edge (ring orientation by signed area; z is south so flip)
  const s = Math.sign(area(ring)), el = Math.hypot(...n.e);
  let nx = (s * n.e[1]) / el, nz = (-s * n.e[0]) / el;
  // test: a point 3 m along the normal should be outside; fix sign if not
  const inside = (x, z) => { let k = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) if ((ring[i][1] > z) !== (ring[j][1] > z) && x < (ring[j][0] - ring[i][0]) * (z - ring[i][1]) / (ring[j][1] - ring[i][1]) + ring[i][0]) k = !k; return k; };
  if (inside(n.q[0] + nx * 3, n.q[1] + nz * 3)) { nx = -nx; nz = -nz; }
  let src = "normal", hx = nx, hz = nz, best = 1e9;
  for (const b of d.bridges) {
    for (const [e0, e1] of [[b.p[0], b.p[b.p.length - 1]], [b.p[b.p.length - 1], b.p[0]]]) {
      const dw = near(e0, ring).d, dg = Math.hypot(e0[0] - n.q[0], e0[1] - n.q[1]);
      const L = Math.hypot(e1[0] - e0[0], e1[1] - e0[1]);
      if (dw < 12 && dg < 14 && dg < best && L > 8 && L < 60) {
        const ux = (e1[0] - e0[0]) / L, uz = (e1[1] - e0[1]) / L;
        if (ux * nx + uz * nz > 0.2) { best = dg; hx = ux; hz = uz; src = "osm"; }
      }
    }
  }
  out.push([g.ref, +n.q[0].toFixed(1), +n.q[1].toFixed(1), +Math.atan2(hx, hz).toFixed(3), src]);
}
out.sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }));
console.log("// [gate, x, z (root on the OSM wall), heading atan2(dx, dz), source]");
console.log("const GATES = [\n" + out.map((g) => "  " + JSON.stringify(g)).join(",\n") + "\n];");
console.log(out.length, "gates;", out.filter((g) => g[4] === "osm").length, "headed by OSM bridges");
for (const b of d.bridges) {
  let L = 0; for (let i = 1; i < b.p.length; i++) L += Math.hypot(b.p[i][0] - b.p[i - 1][0], b.p[i][1] - b.p[i - 1][1]);
  const dB = Math.min(near(b.p[0], rings.B).d, near(b.p[b.p.length - 1], rings.B).d), dC = Math.min(near(b.p[0], rings.C).d, near(b.p[b.p.length - 1], rings.C).d);
  if (L > 35 && Math.min(dB, dC) < 15) console.log("long way", b.id, L.toFixed(0), "m, near", dB < dC ? "B" : "C", JSON.stringify(b.p.map((p) => p.map((v) => Math.round(v)))));
}
