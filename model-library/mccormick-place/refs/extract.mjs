// List the city files' OSM buildings around McCormick Place, in lon/lat, to model-library/mccormick-place/refs/footprints.json
import fs from "node:fs";
const files = ["city.js", "city-corridor.js", "city-wide.js"];
const out = {};
for (const f of files) {
  const city = (await import(`../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/${f}`)).default;
  const [lon0, lat0] = city.origin || [-87.620063, 41.863968], kx = 111320 * Math.cos(lat0 * Math.PI / 180), kz = 111070;
  const ll = (x, z) => [+(lon0 + x / kx).toFixed(6), +(lat0 - z / kz).toFixed(6)];
  const list = [];
  for (const b of city.buildings) {
    let cx = 0, cz = 0, n = b.p.length / 2;
    for (let i = 0; i < b.p.length; i += 2) { cx += b.p[i]; cz += b.p[i + 1]; }
    const [lon, lat] = ll(cx / n, cz / n);
    if (lon < -87.6235 || lon > -87.6085 || lat < 41.8465 || lat > 41.8570) continue;
    let A = 0; for (let i = 0; i + 3 < b.p.length; i += 2) A += b.p[i] * b.p[i + 3] - b.p[i + 2] * b.p[i + 1];
    if (Math.abs(A) / 2 < 400) continue;
    const ring = []; for (let i = 0; i < b.p.length; i += 2) ring.push(ll(b.p[i], b.p[i + 1]));
    list.push({ n: b.n, h: b.h, m: b.m, area: Math.round(Math.abs(A) / 2), c: [+(cx / n).toFixed(0), +(cz / n).toFixed(0)], ll: [lon, lat], ring });
  }
  out[f] = { origin: city.origin, count: list.length, list, keys: Object.keys(city) };
}
fs.writeFileSync(new URL("./footprints.json", import.meta.url), JSON.stringify(out));
for (const f of files) { console.log(f, out[f].count, out[f].keys.join(",")); for (const b of out[f].list) console.log(" ", b.n || "-", b.h, b.m, b.area, b.ll.join(","), b.ring.length); }
