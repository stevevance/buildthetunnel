// Where the OSM Rock Island tracks and the neighbours' site polygons cross each east-west line, in film-local metres.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), A = (f) => pathToFileURL(path.join(HERE, "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets", f)).href;
const O = [-87.620063, 41.863968], KX = 111320 * Math.cos(O[1] * Math.PI / 180), KZ = 111070;
const loc = (lon, lat) => [(lon - O[0]) * KX, (O[1] - lat) * KZ];
const osm = JSON.parse(fs.readFileSync(path.join(HERE, "osm-rail.json"), "utf8")).elements.filter((e) => e.tags.operator === "Metra");
const ways = osm.map((e) => ({ id: e.id, svc: e.tags.service || "", dir: e.tags["railway:preferred_direction"] || "", pts: e.geometry.map((g) => loc(g.lon, g.lat)) }));
const cross = (pts, z) => { const out = []; for (let i = 0; i + 1 < pts.length; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1]; if ((z0 - z) * (z1 - z) <= 0 && z0 !== z1) out.push(x0 + (x1 - x0) * (z - z0) / (z1 - z0)); } return out; };
const sites = {};
const tryLoad = async (name, file, fn) => { try { const m = await import(A(file)); sites[name] = m[fn](O).map((r) => { const p = []; for (let i = 0; i < r.length; i += 2) p.push([r[i], r[i + 1]]); return p; }); } catch (e) { console.log("!", name, e.message.slice(0, 120)); } };
await tryLoad("RC", "roosevelt-collection.js", "rooseveltCollectionSite");
await tryLoad("TG", "target-clark.js", "targetClarkSite");
await tryLoad("FS", "fire-stadium-78.js", "fireStadium78Site");
await tryLoad("RB", "roosevelt-road-bridge.js", "rooseveltRoadBridgeSite");
try { const m = await import(A("roosevelt-road-bridge.js")); console.log("bents", JSON.stringify(m.rooseveltRoadBents(O).slice(-4).map((b) => ({ k: b.kind, a: b.a.map((v) => +v.toFixed(1)), b: b.b.map((v) => +v.toFixed(1)) }))));
  console.log("deck", JSON.stringify(m.rooseveltRoadDeck(O).filter((p) => p[0] > -980 && p[0] < -900).map((p) => p.map((v) => +v.toFixed(1))))); } catch (e) { console.log(e.message); }
for (const [n, rings] of Object.entries(sites)) console.log(n, rings.length, "rings; x", Math.min(...rings.flat().map((p) => p[0])).toFixed(0), Math.max(...rings.flat().map((p) => p[0])).toFixed(0), "z", Math.min(...rings.flat().map((p) => p[1])).toFixed(0), Math.max(...rings.flat().map((p) => p[1])).toFixed(0));
for (let lat = 41.8722; lat >= 41.8566; lat -= 0.0006) {
  const z = (O[1] - lat) * KZ, tr = [];
  for (const w of ways) for (const x of cross(w.pts, z)) tr.push([x, (w.svc ? "x" : "") + (w.dir ? w.dir[0] : "") + String(w.id).slice(-3)]);
  tr.sort((a, b) => a[0] - b[0]);
  const s = Object.entries(sites).map(([n, rings]) => { const xs = rings.flatMap((r) => cross(r, z)).filter((x) => x > -1100 && x < -800).sort((a, b) => a - b); return xs.length ? n + ":" + xs.map((x) => x.toFixed(0)).join(",") : ""; }).filter(Boolean).join(" ");
  console.log(lat.toFixed(4), "z=" + z.toFixed(0), tr.map(([x, t]) => x.toFixed(1) + "(" + t + ")").join(" "), "|", s);
}
