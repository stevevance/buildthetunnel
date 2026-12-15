// node model-library/old-post-office/refs/city_probe.mjs <project root>: lists the city layer's buildings, roads and railways near the
// Old Main Post Office (OSM-derived), in metres from LON0/LAT0 (x east, z south). Writes city-near.json.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
const ROOT = process.argv[2];
const LON0 = -87.6392, LAT0 = 41.8752, FILM = [-87.620063, 41.863968];
const KX = 111320 * Math.cos(FILM[1] * Math.PI / 180);
const ox = (LON0 - FILM[0]) * KX, oz = (FILM[1] - LAT0) * 111070;
const out = {};
for (const f of ["city.js", "city-wide.js"]) {
  const d = (await import(pathToFileURL(path.join(ROOT, "assets", f)))).default;
  console.log(f, Object.keys(d).map((k) => `${k}:${Array.isArray(d[k]) ? d[k].length : typeof d[k]}`).join(" "));
  const near = (p) => { for (let i = 0; i < p.length; i += 2) if (Math.abs(p[i] - ox) < 160 && Math.abs(p[i + 1] - oz) < 200) return true; return false; };
  const loc = (p) => p.map((v, i) => +(i % 2 ? v - oz : v - ox).toFixed(1));
  const bs = (d.buildings || []).filter((b) => b.p && near(b.p));
  if (bs[0]) console.log(" building keys", Object.keys(bs[0]));
  for (const b of bs) { const q = loc(b.p); let a = 0; for (let i = 0; i < q.length - 2; i += 2) a += q[i] * q[i + 3] - q[i + 2] * q[i + 1]; console.log(" B", JSON.stringify({ ...b, p: undefined }), "area", Math.abs(a / 2).toFixed(0), "x", Math.min(...q.filter((_, i) => i % 2 == 0)).toFixed(0), Math.max(...q.filter((_, i) => i % 2 == 0)).toFixed(0), "z", Math.min(...q.filter((_, i) => i % 2)).toFixed(0), Math.max(...q.filter((_, i) => i % 2)).toFixed(0)); }
  const rs = (d.roads || []).filter((r) => r.p && near(r.p));
  for (const r of rs) console.log(" R", JSON.stringify({ ...r, p: undefined }), JSON.stringify(loc(r.p)).slice(0, 160));
  for (const k of Object.keys(d)) if (/rail|track/i.test(k)) console.log(" has", k);
  out[f] = { buildings: bs.map((b) => ({ ...b, p: loc(b.p) })), roads: rs.map((r) => ({ ...r, p: loc(r.p) })) };
}
fs.writeFileSync(path.join(ROOT, "model-library/old-post-office/refs/city-near.json"), JSON.stringify(out));
