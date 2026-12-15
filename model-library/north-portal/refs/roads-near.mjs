// Which of the film's streets (city-wide.js, from OSM) come near the north ramp: prints each road's name, width and its
// nearest approach to the line between d = 14980 and 15240 (local metres, film origin).
import fs from "node:fs";
const city = (await import("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/city-wide.js")).default;
const N = JSON.parse(fs.readFileSync(new URL("./portal-geometry.json", import.meta.url))).north.filter((s) => s.d >= 14980 && s.d <= 15240);
const out = [];
for (const rd of city.roads || []) {
  let best = { dist: 1e9 };
  for (let i = 0; i + 1 < rd.p.length; i += 2) {
    const x = rd.p[i], z = rd.p[i + 1];
    for (const s of N) {
      const dx = x - s.x, dz = z - s.z, dist = Math.hypot(dx, dz);
      if (dist < best.dist) best = { dist, d: s.d, off: -s.tan[2] * dx + s.tan[0] * dz };
    }
  }
  if (best.dist < 40) out.push({ name: rd.name || rd.n || "", w: rd.w, dist: +best.dist.toFixed(1), d: best.d, off: +best.off.toFixed(1), keys: Object.keys(rd).join(",") });
}
console.log(JSON.stringify(out, null, 0));
console.log("buildings keys:", Object.keys(city).join(","));
