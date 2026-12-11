// Rank CrossTowner (X) stations by LODES 2023 jobs within a 10-minute walk,
// on the planner's own walking network (planner/data/walk) at its walk speed.
// A block counts when network walk (station access point -> nearest network
// vertex) + straight hop (vertex -> block internal point, <= SNAP m) <= budget.
import fs from "node:fs";
import zlib from "node:zlib";

const REPO = "/Users/stevevance/Sites/BuildTheTunnel";
const LODES = process.argv[2];           // folder with the LODES downloads
const OUT = process.argv[3];             // output CSV
const MIN = Number(process.argv[4] || 10);
const SPEED = 4.43;                      // km/h, planner/config.js walkSpeedKmh
const BUDGET = Number(process.env.METERS) || MIN * SPEED * 1000 / 60;  // meters
const SNAP = 150;                        // max straight hop from network to block point
const STEP = 20;                         // densify edges to a vertex every ~20 m
const GEO = process.env.GEO;             // optional: write each walkshed's reached streets as GeoJSON
const geoFeatures = [];

const idx = JSON.parse(fs.readFileSync(`${REPO}/planner/data/walk/index.json`));
const { lon0E6, lat0E6, dLonE6, dLatE6 } = idx.grid;
const stations = JSON.parse(fs.readFileSync(`${REPO}/planner/data/stations.json`)).filter(s => s.on_crosstowner && (!process.env.ONLY || process.env.ONLY.split("|").includes(s.name)));

const LAT0 = 41.88, MX = 111320 * Math.cos(LAT0 * Math.PI / 180) / 1e6, MY = 110574 / 1e6; // m per E6 degree
const dist = (ax, ay, bx, by) => Math.hypot((ax - bx) * MX, (ay - by) * MY);

// ---- graph: nodes keyed by exact integer coords; edges keep their geometry ----
const nodeId = new Map(), nx = [], ny = [], adj = [];
const node = (x, y) => {
  const k = x + "," + y; let i = nodeId.get(k);
  if (i === undefined) { i = nx.length; nodeId.set(k, i); nx.push(x); ny.push(y); adj.push([]); }
  return i;
};
const edges = []; const seen = new Set();
for (const t of idx.tiles) {
  const [ti, tj] = t.split("_").map(Number);
  const bx = lon0E6 + ti * dLonE6, by = lat0E6 + tj * dLatE6;
  for (const e of JSON.parse(fs.readFileSync(`${REPO}/planner/data/walk/t/${t}.json`)).e) {
    if (e[0] && seen.has(e[0])) continue;
    if (e[0]) seen.add(e[0]);
    const pts = []; let x = bx + e[3], y = by + e[4]; pts.push([x, y]);
    for (let k = 5; k < e.length; k += 2) { x += e[k]; y += e[k + 1]; pts.push([x, y]); }
    const a = node(...pts[0]), b = node(...pts[pts.length - 1]);
    const ei = edges.length; edges.push({ a, b, len: e[1], pts });
    adj[a].push(ei); adj[b].push(ei);
  }
}

// ---- densified vertices with their along-edge offset, in a spatial hash ----
const CELL = 200, vx = [], vy = [], ve = [], voff = [], grid = new Map();
const cellKey = (x, y) => Math.floor(x * MX / CELL) + "," + Math.floor(y * MY / CELL);
edges.forEach((ed, ei) => {
  let geo = 0; const segs = [];
  for (let k = 1; k < ed.pts.length; k++) { const d = dist(...ed.pts[k - 1], ...ed.pts[k]); segs.push(d); geo += d; }
  const scale = geo > 0 ? ed.len / geo : 0;     // stretch geometry length to the stored walking length
  let acc = 0;
  const push = (x, y, off) => {
    const i = vx.length; vx.push(x); vy.push(y); ve.push(ei); voff.push(off);
    const ck = cellKey(x, y); (grid.get(ck) || grid.set(ck, []).get(ck)).push(i);
  };
  push(...ed.pts[0], 0);
  for (let k = 1; k < ed.pts.length; k++) {
    const [x0, y0] = ed.pts[k - 1], [x1, y1] = ed.pts[k], n = Math.max(1, Math.ceil(segs[k - 1] / STEP));
    for (let s = 1; s <= n; s++) push(x0 + (x1 - x0) * s / n, y0 + (y1 - y0) * s / n, (acc + segs[k - 1] * s / n) * scale);
    acc += segs[k - 1];
  }
});

// ---- blocks with jobs ----
const csv = f => zlib.gunzipSync(fs.readFileSync(`${LODES}/${f}`)).toString().trim().split("\n");
const wac = new Map();
for (const l of csv("il_wac_S000_JT00_2023.csv.gz").slice(1)) { const [g, c] = l.split(","); wac.set(g, +c); }
// quoted names hold commas, so read the block id from the front and
// blklatdd, blklondd, createdate from the back
const blocks = [];
for (const l of csv("il_xwalk.csv.gz").slice(1)) {
  const f = l.split(","); const j = wac.get(f[0]);
  // ALLBLOCKS keeps blocks with no jobs too, for walksheds used as home areas
  if (j || process.env.ALLBLOCKS) blocks.push({ g: f[0], jobs: j || 0, x: Math.round(+f.at(-2) * 1e6), y: Math.round(+f.at(-3) * 1e6) });
}
// each block's nearest vertex on every edge within SNAP, so a block next to a
// reached street still counts when its very nearest edge isn't reached
const byEdge = new Map(); let nSnapped = 0, jSnapped = 0;
for (const b of blocks) {
  const cx = Math.floor(b.x * MX / CELL), cy = Math.floor(b.y * MY / CELL), near = new Map();
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++)
    for (const i of grid.get((cx + dx) + "," + (cy + dy)) || []) {
      const d = dist(b.x, b.y, vx[i], vy[i]);
      if (d <= SNAP && d < (near.get(ve[i])?.hop ?? Infinity)) near.set(ve[i], { b, v: i, hop: d });
    }
  for (const [ei, c] of near) (byEdge.get(ei) || byEdge.set(ei, []).get(ei)).push(c);
  if (near.size) { nSnapped++; jSnapped += b.jobs; }
}

// ---- Dijkstra per station (binary heap) ----
function dijkstra(seeds) {
  const d = new Map(), heap = [];
  const pushH = (n, k) => { heap.push([k, n]); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const popH = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  for (const [n, k] of seeds) if (k < (d.get(n) ?? Infinity)) { d.set(n, k); pushH(n, k); }
  while (heap.length) {
    const [k, n] = popH(); if (k > d.get(n) || k > BUDGET) continue;
    for (const ei of adj[n]) { const ed = edges[ei], m = ed.a === n ? ed.b : ed.a, nk = k + ed.len; if (nk < (d.get(m) ?? Infinity)) { d.set(m, nk); pushH(m, nk); } }
  }
  return d;
}

const rows = [];
for (const s of stations) {
  const st = idx.stations[s.id];
  if (!st) { rows.push({ s, jobs: null, note: "no walk access point" }); continue; }
  const seeds = st.a.map(([x, y, c]) => [nodeId.get(x + "," + y), c]).filter(([n]) => n !== undefined);
  const d = dijkstra(seeds);
  const touched = new Set(); for (const n of d.keys()) for (const ei of adj[n]) touched.add(ei);
  const counted = new Set();
  for (const ei of touched) {
    const ed = edges[ei], da = d.get(ed.a) ?? Infinity, db = d.get(ed.b) ?? Infinity;
    for (const c of byEdge.get(ei) || []) {
      const off = voff[c.v], w = Math.min(da + off, db + (ed.len - off)) + c.hop;
      if (w <= BUDGET) counted.add(c.b);
    }
  }
  let jobs = 0; for (const b of counted) jobs += b.jobs;
  const nb = counted.size;
  rows.push({ s, jobs, nb, how: st.how, assumed: !!st.assumed, blocks: [...counted].map(b => [b.g, b.jobs]) });
  if (GEO) {
    // reached street network, each edge clipped where the budget runs out from either end
    const lines = [];
    for (const ei of touched) {
      const ed = edges[ei], da = d.get(ed.a) ?? Infinity, db = d.get(ed.b) ?? Infinity;
      const cum = [0]; for (let k = 1; k < ed.pts.length; k++) cum.push(cum[k - 1] + dist(...ed.pts[k - 1], ...ed.pts[k]));
      const geo = cum.at(-1) || 1, sc = ed.len / geo;
      const at = m => { m /= sc; let k = 1; while (k < cum.length - 1 && cum[k] < m) k++; const f = (m - cum[k - 1]) / ((cum[k] - cum[k - 1]) || 1); return [ed.pts[k - 1][0] + (ed.pts[k][0] - ed.pts[k - 1][0]) * f, ed.pts[k - 1][1] + (ed.pts[k][1] - ed.pts[k - 1][1]) * f]; };
      const piece = (m0, m1) => { const p = [at(m0)]; for (let k = 1; k < cum.length - 1; k++) if (cum[k] * sc > m0 && cum[k] * sc < m1) p.push(ed.pts[k]); p.push(at(m1)); return p.map(([x, y]) => [x / 1e6, y / 1e6]); };
      const ra = Math.max(0, Math.min(ed.len, BUDGET - da)), rb = Math.max(0, Math.min(ed.len, BUDGET - db));
      if (ra + rb >= ed.len) lines.push(piece(0, ed.len));
      else { if (ra > 0) lines.push(piece(0, ra)); if (rb > 0) lines.push(piece(ed.len - rb, ed.len)); }
    }
    geoFeatures.push({ type: "Feature", properties: { id: s.id, name: s.name, meters: Math.round(BUDGET), jobs }, geometry: { type: "MultiLineString", coordinates: lines } });
  }
}
if (GEO) fs.writeFileSync(GEO, JSON.stringify({ type: "FeatureCollection", features: geoFeatures }));
// optional: each station's counted blocks [[geoid, jobs], ...], for de-duplicating overlapping walksheds
if (process.env.BLOCKS) fs.writeFileSync(process.env.BLOCKS, JSON.stringify(Object.fromEntries(rows.map(r => [r.s.name, r.blocks ?? []]))));
rows.sort((p, q) => (q.jobs ?? -1) - (p.jobs ?? -1));
const q = v => `"${String(v).replace(/"/g, '""')}"`;
fs.writeFileSync(OUT, "rank,station,id,jobs_" + MIN + "min,blocks,exists_today,on_metra,on_cta_rail,access,assumed\n" +
  rows.map((r, i) => [i + 1, q(r.s.name), r.s.id, r.jobs ?? "", r.nb ?? "", r.s.exists_today, r.s.on_metra, r.s.on_cta_rail, r.how ?? r.note, r.assumed ?? ""].join(",")).join("\n") + "\n");
console.error(`graph ${nx.length} nodes, ${edges.length} edges; ${blocks.length} job blocks, ${nSnapped} snapped (${blocks.reduce((a, b) => a + b.jobs, 0)} jobs, ${jSnapped} snapped); budget ${BUDGET.toFixed(0)} m; ${rows.filter(r => r.jobs == null).length} stations without access`);
