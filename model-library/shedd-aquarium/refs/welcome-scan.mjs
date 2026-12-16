// Lists the OSM features in and round the Welcome Garden (way 502757049) in local metres about SHEDD_AQUARIUM_CENTRE
import fs from "node:fs";
const C = [-87.6137, 41.8676], KX = 111320 * Math.cos(C[1] * Math.PI / 180), KZ = 111070;
const L = (p) => [+((p.lon - C[0]) * KX).toFixed(1), +((C[1] - p.lat) * KZ).toFixed(1)];
const els = JSON.parse(fs.readFileSync(new URL("./osm-welcome.json", import.meta.url))).elements;
const wg = els.find((e) => e.id === 502757049).geometry.map(L);
const xs = wg.map((p) => p[0]), zs = wg.map((p) => p[1]);
const bb = [Math.min(...xs) - 8, Math.max(...xs) + 8, Math.min(...zs) - 8, Math.max(...zs) + 8];
console.log("welcome ring", JSON.stringify(wg), "bbox x,z", bb.map((v) => v.toFixed(0)).join(" "));
for (const e of els) {
  if (e.id === 502757049 || e.type === "relation") continue;
  const g = e.type === "node" ? [L(e)] : (e.geometry || []).map(L);
  const inn = g.filter(([x, z]) => x > bb[0] && x < bb[1] && z > bb[2] && z < bb[3]).length;
  if (!inn) continue;
  const t = Object.entries(e.tags || {}).filter(([k]) => !/^name:|wiki/.test(k)).map(([k, v]) => k + "=" + v).join(";").slice(0, 80);
  console.log(e.type, e.id, t, `${inn}/${g.length}`, e.type === "node" ? g[0].join(",") : JSON.stringify(g.length > 12 ? [g[0], g[Math.floor(g.length / 2)]] : g));
}
