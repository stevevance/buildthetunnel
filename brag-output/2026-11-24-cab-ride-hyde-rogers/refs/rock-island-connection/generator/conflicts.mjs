import fs from "node:fs";
const m = await import(process.cwd() + "/assets/rock-island-connection.js");
const c = m.ROCK_ISLAND_CONNECTION_CENTRE, k = 111320 * Math.cos(c[1] * Math.PI / 180);
const P = (lon, lat) => [(lon - c[0]) * k, (c[1] - lat) * 111070];
const ring = m.rockIslandConnectionSite(); const R = []; for (let i = 0; i < ring.length; i += 2) R.push([ring[i], ring[i + 1]]);
const inside = (p, poly) => { let o = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, zi] = poly[i], [xj, zj] = poly[j]; if ((zi > p[1]) !== (zj > p[1]) && p[0] < (xj - xi) * (p[1] - zi) / (zj - zi) + xi) o = !o; } return o; };
const d = JSON.parse(fs.readFileSync(process.argv[2])).elements;
const out = [];
for (const w of d) { if (!w.tags.building) continue;
  const B = w.geometry.map((g) => P(g.lon, g.lat));
  // densify the building's edges so a thin overlap is caught
  const pts = []; for (let i = 1; i < B.length; i++) for (let t = 0; t < 1; t += 0.1) pts.push([B[i - 1][0] + (B[i][0] - B[i - 1][0]) * t, B[i - 1][1] + (B[i][1] - B[i - 1][1]) * t]);
  const hit = pts.some((p) => inside(p, R)) || R.some((p) => inside(p, B));
  if (!hit) continue;
  const t = w.tags, addr = t["addr:housenumber"] ? `${t["addr:housenumber"]} ${t["addr:street"] || ""}`.trim() : `${t.building}${t.name ? " " + t.name : ""} (no address in OSM)`;
  const cx = B.reduce((a, p) => a + p[0], 0) / B.length, cz = B.reduce((a, p) => a + p[1], 0) / B.length;
  const frac = pts.filter((p) => inside(p, R)).length / pts.length;
  console.log(w.id, addr, "at", (c[0] + cx / k).toFixed(5), (c[1] - cz / 111070).toFixed(5), "edge share inside", frac.toFixed(2));
  out.push([w.id, addr, ...w.geometry.flatMap((g) => [+g.lon.toFixed(7), +g.lat.toFixed(7)])]);
}
fs.writeFileSync(process.argv[3], JSON.stringify(out));
console.log(out.length, "buildings");
