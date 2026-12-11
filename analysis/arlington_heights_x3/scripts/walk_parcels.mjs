// Walk minutes from Arlington Heights station to each parcel point, on the planner's walk network.
// A parcel's walk = network distance to the nearest street vertex within 80 m + the straight hop to the parcel point.
import fs from "node:fs";
const [S] = process.argv.slice(2), REPO = "/Users/stevevance/Sites/BuildTheTunnel";
const SPEED = 4.43 * 1000 / 60;
const parcels = JSON.parse(fs.readFileSync(S + "/parcels/sf.json")).map(p => ({ ...p, x: Math.round(+p.lon * 1e6), y: Math.round(+p.lat * 1e6) }));
const idx = JSON.parse(fs.readFileSync(`${REPO}/planner/data/walk/index.json`)), g = idx.grid;
const MX = 111320 * Math.cos(42.08 * Math.PI / 180) / 1e6, MY = 110574 / 1e6, dist = (a, b, c, d) => Math.hypot((a - c) * MX, (b - d) * MY);
const nodeId = new Map(), adj = [], edges = [], seen = new Set();
const node = (x, y) => { const k = x + "," + y; let i = nodeId.get(k); if (i === undefined) { i = adj.length; nodeId.set(k, i); adj.push([]); } return i; };
const B = [-88.01, 42.06, -87.95, 42.11];
for (const t of idx.tiles) {
  const [ti, tj] = t.split("_").map(Number), bx = g.lon0E6 + ti * g.dLonE6, by = g.lat0E6 + tj * g.dLatE6;
  if (bx / 1e6 > B[2] || (bx + g.dLonE6) / 1e6 < B[0] || by / 1e6 > B[3] || (by + g.dLatE6) / 1e6 < B[1]) continue;
  for (const e of JSON.parse(fs.readFileSync(`${REPO}/planner/data/walk/t/${t}.json`)).e) {
    if (e[0] && seen.has(e[0])) continue; if (e[0]) seen.add(e[0]);
    const pts = []; let x = bx + e[3], y = by + e[4]; pts.push([x, y]); for (let k = 5; k < e.length; k += 2) { x += e[k]; y += e[k + 1]; pts.push([x, y]); }
    const a = node(...pts[0]), b = node(...pts.at(-1)), ei = edges.length; edges.push({ a, b, len: e[1], pts, flags: e[2] }); adj[a].push(ei); adj[b].push(ei);
  }
}
// Dijkstra from the station's access points
const st = idx.stations["arlington-heights-1b8c"], d = new Map(), heap = [];
const up = (n, k) => { heap.push([k, n]); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { const a = 2 * i + 1, b = a + 1; let m = i; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return t; };
for (const [x, y, c] of st.a) { const n = nodeId.get(x + "," + y); if (n !== undefined) { d.set(n, c); up(n, c); } }
while (heap.length) { const [k, n] = pop(); if (k > d.get(n) || k > 1500) continue; for (const ei of adj[n]) { const ed = edges[ei], m = ed.a === n ? ed.b : ed.a, nk = k + ed.len; if (nk < (d.get(m) ?? Infinity)) { d.set(m, nk); up(m, nk); } } }
// each parcel: best over street vertices within 80 m (skip flagged edges: bridges, steps, platforms)
const out = [];
for (const p of parcels) {
  let best = Infinity, hopB = 0;
  for (const ed of edges) {
    if (ed.flags & 3) continue;
    const da = d.get(ed.a) ?? Infinity, db = d.get(ed.b) ?? Infinity; if (da === Infinity && db === Infinity) continue;
    if (Math.abs(ed.pts[0][1] - p.y) > 2000) continue;
    let acc = 0, geo = 0; for (let k = 1; k < ed.pts.length; k++) geo += dist(...ed.pts[k - 1], ...ed.pts[k]); const sc = geo ? ed.len / geo : 0;
    for (let k = 0; k < ed.pts.length; k++) {
      if (k) acc += dist(...ed.pts[k - 1], ...ed.pts[k]);
      const h = dist(p.x, p.y, ...ed.pts[k]); if (h > 80) continue;
      const w = Math.min(da + acc * sc, db + (geo - acc) * sc) + h; if (w < best) { best = w; hopB = h; }
    }
  }
  if (best < Infinity) out.push({ pin: p.pin, class: p.class, lat: p.lat, lon: p.lon, walk_m: Math.round(best), walk_min: +(best / SPEED).toFixed(2), hop_m: Math.round(hopB) });
}
out.sort((a, b) => a.walk_min - b.walk_min);
fs.writeFileSync(S + "/parcels/sf_walk.json", JSON.stringify(out));
const band = out.filter(p => p.walk_min >= 9.5 && p.walk_min <= 10.0);
console.log(out.length, "parcels timed;", out.filter(p => p.walk_min <= 10).length, "within 10 min;", band.length, "at 9.5-10.0 min");
console.log(band.filter(p => ["203", "205", "206"].includes(p.class) && p.hop_m < 40).slice(0, 12).map(p => [p.pin, p.class, p.walk_min, p.hop_m, p.lat, p.lon].join(" ")).join("\n"));
