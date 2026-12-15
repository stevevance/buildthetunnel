// Summarise the Overpass result for Terminal 1: node model-library/ohare-terminal-1/refs/osm-summary.mjs <overpass.json> [out.json]
// Prints each way (id, tags, node count, bbox) and the gates; writes the trimmed ways and gates to out.json if given.
import fs from "node:fs";
const [src, out] = process.argv.slice(2);
const d = JSON.parse(fs.readFileSync(src, "utf8"));
const keep = [];
for (const e of d.elements) {
  const t = e.tags || {};
  if (e.type === "node") { keep.push({ type: "gate", id: e.id, ref: t.ref, name: t.name, lat: e.lat, lon: e.lon }); continue; }
  if (e.type === "way") {
    const g = e.geometry || [];
    const lats = g.map((p) => p.lat), lons = g.map((p) => p.lon);
    const bb = [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)];
    const sz = [(bb[2] - bb[0]) * 111320 * Math.cos(41.98 * Math.PI / 180), (bb[3] - bb[1]) * 111070];
    if (sz[0] * sz[1] < 400 && !t.aeroway) continue;
    keep.push({ type: "way", id: e.id, tags: t, n: g.length, bb, geom: g.map((p) => [p.lon, p.lat]) });
    console.log("way", e.id, JSON.stringify(t).slice(0, 160), g.length, bb.map((v) => v.toFixed(5)).join(","), sz.map((v) => v.toFixed(0)).join("x"));
  }
  if (e.type === "relation") console.log("rel", e.id, JSON.stringify(t).slice(0, 200), (e.members || []).length);
}
const gates = keep.filter((k) => k.type === "gate");
console.log("gates", gates.length, gates.map((g) => g.ref || g.name).sort().join(" "));
if (out) fs.writeFileSync(out, JSON.stringify(keep));
