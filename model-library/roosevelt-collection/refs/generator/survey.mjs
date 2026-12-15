// Survey: OSM footprints and the city layer's boxes at Roosevelt Collection, in local metres; writes an SVG plot.
//   node model-library/roosevelt-collection/refs/generator/survey.mjs <out.svg>
import fs from "node:fs";
import city from "../../../../brag-output/2026-11-24-cab-ride-hyde-rogers/assets/city-wide.js";
const osm = JSON.parse(fs.readFileSync(new URL("../osm.json", import.meta.url)));
const C = [-87.63262, 41.8687];                      // provisional centre
const FO = city.origin;
const KX = 111320 * Math.cos(C[1] * Math.PI / 180), KZ = 111070;
const loc = (lon, lat) => [+((lon - C[0]) * KX).toFixed(1), +((C[1] - lat) * KZ).toFixed(1)];
const fkx = 111320 * Math.cos(FO[1] * Math.PI / 180);
const filmToLoc = (x, z) => loc(FO[0] + x / fkx, FO[1] - z / KZ);
const rings = [];
for (const e of osm.elements) {
  if (e.tags?.highway) { rings.push({ id: e.id, kind: "road", name: e.tags.name, pts: e.geometry.map((g) => loc(g.lon, g.lat)) }); continue; }
  if (e.type === "way" && e.geometry) rings.push({ id: e.id, kind: e.tags.building ? "b" : "g", t: e.tags, pts: e.geometry.map((g) => loc(g.lon, g.lat)) });
  if (e.type === "relation") for (const m of e.members || []) if (m.geometry) rings.push({ id: e.id + "/" + m.role, kind: "b", t: e.tags, pts: m.geometry.map((g) => loc(g.lon, g.lat)) });
}
const near = (p) => p[0] > -170 && p[0] < 170 && p[1] > -230 && p[1] < 180;
const show = rings.filter((r) => r.pts.some(near));
const boxes = [];
city.buildings.forEach((b, k) => {
  const pts = []; for (let i = 0; i < b.p.length; i += 2) pts.push(filmToLoc(b.p[i], b.p[i + 1]));
  const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
  const c = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2];
  if (c[0] > -150 && c[0] < 150 && c[1] > -200 && c[1] < 160) {
    let a = 0; for (let i = 0; i < pts.length - 1; i++) a += pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1];
    boxes.push({ i: b.i ?? k, h: b.h, area: Math.round(Math.abs(a) / 2), c: c.map((v) => +v.toFixed(1)), n: b.n || "", pts });
  }
});
console.log("city boxes (i, h, area, bbox centre local):");
for (const b of boxes) console.log(b.i, b.h, b.area, JSON.stringify(b.c), b.n);
const keep = [185528583, 1483956902, "20270753/outer", 401086004, 401086007, 1483956910, 1292665709, 1292665711, 1483956912, 1483956952, 401085982, 1039729649, 185528610, 1209901105, 1118495190, 509300744, 1576810813];
for (const r of show) if (keep.includes(r.id)) console.log("osm", r.id, r.t?.name || r.t?.building || r.t?.leisure || r.t?.landuse, r.t?.["building:levels"] || "", JSON.stringify(r.pts));
const S = 2.2, W = 340 * S, H = 410 * S, X = (x) => (x + 170) * S, Z = (z) => (z + 230) * S;
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="#fff"/>`;
const poly = (pts, st) => `<polyline points="${pts.map((p) => X(p[0]) + "," + Z(p[1])).join(" ")}" ${st}/>`;
for (const b of boxes) svg += poly(b.pts, `fill="rgba(255,0,0,0.12)" stroke="red" stroke-width="1"`) + `<text x="${X(b.c[0])}" y="${Z(b.c[1])}" font-size="9" fill="red">${b.i}/${b.h}</text>`;
for (const r of show) svg += poly(r.pts, r.kind === "road" ? `fill="none" stroke="#888" stroke-width="3"` : r.kind === "b" ? `fill="none" stroke="blue" stroke-width="1.2"` : `fill="rgba(0,160,0,0.25)" stroke="green" stroke-width="1"`);
for (let g = -150; g <= 150; g += 50) svg += `<line x1="${X(g)}" y1="0" x2="${X(g)}" y2="${H}" stroke="#ccc" stroke-width="0.5"/><text x="${X(g)}" y="10" font-size="9">${g}</text><line x1="0" y1="${Z(g)}" x2="${W}" y2="${Z(g)}" stroke="#ccc" stroke-width="0.5"/><text x="0" y="${Z(g)}" font-size="9">${g}</text>`;
fs.writeFileSync(process.argv[2], svg + "</svg>");
