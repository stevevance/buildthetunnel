// Builds the two North Side Main Line tracks (south to north) from osm-el-v3*.json for division-orleans v3.
import fs from "fs";
const els = [...JSON.parse(fs.readFileSync("osm-el-v3.json")).elements, ...JSON.parse(fs.readFileSync("osm-el-v3-north.json")).elements];
const ways = new Map(); for (const e of els) if (e.type === "way" && e.tags.name === "North Side Main Line") ways.set(e.id, e.geometry.map((g) => [g.lon, g.lat]));
const key = (p) => p[0].toFixed(7) + "," + p[1].toFixed(7);
function chain(startId) {
  let pts = ways.get(startId).slice(); const used = new Set([startId]);
  for (;;) { // extend at the north end
    const end = key(pts[pts.length - 1]); let found = false;
    for (const [id, g] of ways) { if (used.has(id)) continue;
      if (key(g[0]) === end) { pts.push(...g.slice(1)); used.add(id); found = true; break; }
      if (key(g[g.length - 1]) === end) { pts.push(...g.slice(0, -1).reverse()); used.add(id); found = true; break; } }
    if (!found) break; }
  return [pts, [...used]];
}
const A = chain(1333501901), B0 = ways.get(1217577709).slice().reverse(); ways.set(-1, B0); ways.delete(1217577709);
const B = chain(-1);
console.log("A ways", A[1].join(" "), A[0].length, "B ways", B[1].join(" "), B[0].length);
for (const e of els) if (e.type === "way" && e.tags.railway === "platform") { const la = e.geometry.map((g) => g.lat), lo = e.geometry.map((g) => g.lon);
  console.log("platform", e.id, Math.min(...la).toFixed(6), Math.max(...la).toFixed(6), Math.min(...lo).toFixed(6), Math.max(...lo).toFixed(6)); }
fs.writeFileSync("tracks-v3.json", JSON.stringify({ A: A[0], B: B[0] }));
// centre line for the LiDAR profile: mean of A and B at matching fractions (rough; good to ~1 m)
const C = A[0].map((p) => { let best = null, bd = 1e9; for (const q of B[0]) { const d = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (d < bd) { bd = d; best = q; } } return [(p[0] + best[0]) / 2, (p[1] + best[1]) / 2]; })
  .filter((p) => p[1] > 41.8950 && p[0] > -87.6425);
fs.writeFileSync("centre-v3.geojson", JSON.stringify({ type: "Feature", geometry: { type: "LineString", coordinates: C } }));
console.log("A first/last", A[0][0], A[0][A[0].length - 1], "B first/last", B[0][0], B[0][B[0].length - 1]);
