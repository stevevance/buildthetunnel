// node osm-frame.mjs: prints City Hall + County Building footprints (OSM) and nearby street centrelines in local metres
// about the footprint centroid, and in the block frame (rotated by the LaSalle wall's bearing).
import fs from "node:fs";
const d = JSON.parse(fs.readFileSync(new URL("./osm.json", import.meta.url)));
const get = (id) => d.elements.find((e) => e.id === id);
const ch = get(108240964), cc = get(108240968);
const all = [...ch.geometry, ...cc.geometry];
const lon0 = (Math.min(...all.map((p) => p.lon)) + Math.max(...all.map((p) => p.lon))) / 2;
const lat0 = (Math.min(...all.map((p) => p.lat)) + Math.max(...all.map((p) => p.lat))) / 2;
const k = 111320 * Math.cos(lat0 * Math.PI / 180);
const P = (p) => [(p.lon - lon0) * k, (lat0 - p.lat) * 111070];
console.log("centre", lon0.toFixed(6), lat0.toFixed(6));
// rotation from the longest roughly-N-S edge of City Hall
let best = null;
for (const g of [ch, cc]) for (let i = 0; i < g.geometry.length - 1; i++) {
  const a = P(g.geometry[i]), b = P(g.geometry[i + 1]), dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
  if (Math.abs(dz) > Math.abs(dx) && (!best || L > best.L)) best = { L, ang: Math.atan2(dx, dz) * 180 / Math.PI };
}
const ang = best.ang > 90 ? best.ang - 180 : best.ang < -90 ? best.ang + 180 : best.ang;
console.log("N-S wall angle deg (x per z):", ang.toFixed(3), "len", best.L.toFixed(1));
const t = -ang * Math.PI / 180, R = ([x, z]) => [x * Math.cos(t) - z * Math.sin(t), x * Math.sin(t) + z * Math.cos(t)];
for (const [n, g] of [["CH", ch], ["CC", cc]]) console.log(n, g.tags["building:levels"], g.tags.height, JSON.stringify(g.geometry.map((p) => R(P(p)).map((v) => +v.toFixed(2)))));
for (const e of d.elements) if (/secondary/.test(e.tags.highway || "") ) {
  const pts = e.geometry.map((p) => R(P(p))).filter(([x, z]) => Math.abs(x) < 120 && Math.abs(z) < 120);
  if (pts.length) console.log(e.id, e.tags.name, e.tags.lanes || "", e.tags.width || "", JSON.stringify(pts.map((p) => p.map((v) => +v.toFixed(1)))));
}
for (const e of d.elements) if (e.tags.building === "roof" || e.tags.building === "yes") console.log("roof/yes", e.id, JSON.stringify(e.geometry.map((p) => R(P(p)).map((v) => +v.toFixed(1)))));
// sidewalks and the bikeway near the block faces
for (const e of d.elements) if (/footway|cycleway|pedestrian/.test(e.tags.highway || "")) {
  const pts = e.geometry.map((p) => R(P(p))).filter(([x, z]) => Math.abs(x) < 80 && Math.abs(z) < 85);
  if (pts.length < 2) continue;
  const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, mz = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  console.log("fw", e.id, e.tags.highway, e.tags.footway || "", e.tags.name || "", e.tags.layer || "", "mean", mx.toFixed(1), mz.toFixed(1), "span", (Math.max(...pts.map(p=>p[0]))-Math.min(...pts.map(p=>p[0]))).toFixed(0), (Math.max(...pts.map(p=>p[1]))-Math.min(...pts.map(p=>p[1]))).toFixed(0));
}
