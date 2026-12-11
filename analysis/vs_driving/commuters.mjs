#!/usr/bin/env node
/*
 * Step 4: how many people make each checked commute today. LODES 2023
 * (Census LEHD Origin-Destination Employment Statistics, Illinois, all jobs)
 * counts workers by home block and work block; a worker counts for a pair when
 * home is within a 20-minute walk of the origin station (the planner's walk
 * limit) and work is within a 10-minute walk of the destination station.
 *
 *   node analysis/vs_driving/commuters.mjs
 *
 * Walks run on the planner's own street network (planner/data/walk) at its
 * 4.43 km/h. A block counts when a street within SNAP meters of its center is
 * reached with walk + straight hop inside the budget. LODES files download to
 * analysis/data/lodes/ (gitignored) on first run.
 *
 * Reads work/drives.csv; writes work/commuters.csv (o, d, commuters).
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { DATA, WORK, LODES, readJSON, readCSV, writeCSV } from "./lib.mjs";

const SPEED = 4.43 * 1000 / 60;              // meters per minute
const HOME_M = 20 * SPEED, WORK_M = 10 * SPEED, SNAP = 150, STEP = 20;
const FILES = {
  od: "https://lehd.ces.census.gov/data/lodes/LODES8/il/od/il_od_main_JT00_2023.csv.gz",
  xwalk: "https://lehd.ces.census.gov/data/lodes/LODES8/il/il_xwalk.csv.gz",
};

fs.mkdirSync(LODES, { recursive: true });
async function lodes(name) {
  const f = path.join(LODES, path.basename(FILES[name]));
  if (!fs.existsSync(f)) {
    console.log("downloading", path.basename(f));
    const res = await fetch(FILES[name]);
    if (!res.ok) throw new Error(`${FILES[name]}: HTTP ${res.status}`);
    fs.writeFileSync(f, Buffer.from(await res.arrayBuffer()));
  }
  return zlib.gunzipSync(fs.readFileSync(f)).toString().split("\n");
}

const pairs = readCSV(path.join(WORK, "drives.csv"));
const origins = new Set(pairs.map((r) => r.o)), dests = new Set(pairs.map((r) => r.d));

// ---- walk graph: nodes keyed by exact integer coordinates ----
const idx = readJSON(path.join(DATA, "walk", "index.json")), g = idx.grid;
const MX = 111320 * Math.cos(41.88 * Math.PI / 180) / 1e6, MY = 110574 / 1e6;
const dist = (ax, ay, bx, by) => Math.hypot((ax - bx) * MX, (ay - by) * MY);
const nodeId = new Map(), adj = [], edges = [], seen = new Set();
const node = (x, y) => { const k = x + "," + y; let i = nodeId.get(k); if (i === undefined) { i = adj.length; nodeId.set(k, i); adj.push([]); } return i; };
for (const t of idx.tiles) {
  const [ti, tj] = t.split("_").map(Number), bx = g.lon0E6 + ti * g.dLonE6, by = g.lat0E6 + tj * g.dLatE6;
  for (const e of readJSON(path.join(DATA, "walk", "t", t + ".json")).e) {
    if (e[0] && seen.has(e[0])) continue;
    if (e[0]) seen.add(e[0]);
    const pts = []; let x = bx + e[3], y = by + e[4]; pts.push([x, y]);
    for (let k = 5; k < e.length; k += 2) { x += e[k]; y += e[k + 1]; pts.push([x, y]); }
    const a = node(...pts[0]), b = node(...pts.at(-1)), ei = edges.length;
    edges.push({ a, b, len: e[1], pts }); adj[a].push(ei); adj[b].push(ei);
  }
}

// ---- blocks, snapped to every edge with a vertex within SNAP (nearest vertex per edge) ----
const xw = await lodes("xwalk");
const CELL = 200, cellKey = (x, y) => Math.floor(x * MX / CELL) + "," + Math.floor(y * MY / CELL);
const grid = new Map();
edges.forEach((ed, ei) => {
  let geo = 0; const segs = [];
  for (let k = 1; k < ed.pts.length; k++) { const d = dist(...ed.pts[k - 1], ...ed.pts[k]); segs.push(d); geo += d; }
  const sc = geo ? ed.len / geo : 0; let acc = 0;
  const push = (x, y, off) => { const ck = cellKey(x, y); (grid.get(ck) || grid.set(ck, []).get(ck)).push([x, y, ei, off]); };
  push(...ed.pts[0], 0);
  for (let k = 1; k < ed.pts.length; k++) {
    const [x0, y0] = ed.pts[k - 1], [x1, y1] = ed.pts[k], n = Math.max(1, Math.ceil(segs[k - 1] / STEP));
    for (let s = 1; s <= n; s++) push(x0 + (x1 - x0) * s / n, y0 + (y1 - y0) * s / n, (acc + segs[k - 1] * s / n) * sc);
    acc += segs[k - 1];
  }
});
const byEdge = new Map();   // edge -> [{ g, off, hop }]
for (const l of xw.slice(1)) {
  if (!l) continue;
  const f = l.split(","), gid = f[0], x = Math.round(+f.at(-2) * 1e6), y = Math.round(+f.at(-3) * 1e6);   // blklondd, blklatdd
  const cx = Math.floor(x * MX / CELL), cy = Math.floor(y * MY / CELL);
  if (!grid.has(cx + "," + cy)) continue;
  const near = new Map();
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++)
    for (const [vx, vy, ei, off] of grid.get((cx + dx) + "," + (cy + dy)) || []) {
      const d = dist(x, y, vx, vy);
      if (d <= SNAP && d < (near.get(ei)?.hop ?? Infinity)) near.set(ei, { g: gid, off, hop: d });
    }
  for (const [ei, c] of near) (byEdge.get(ei) || byEdge.set(ei, []).get(ei)).push(c);
}

// ---- Dijkstra from each station's access points; blocks within each budget ----
function walkshed(id, budget) {
  const d = new Map(), heap = [];
  const up = (n, k) => { heap.push([k, n]); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { const a = 2 * i + 1, b = a + 1; let m = i; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return t; };
  for (const [x, y, c] of idx.stations[id]?.a || []) { const n = nodeId.get(x + "," + y); if (n !== undefined && c < (d.get(n) ?? Infinity)) { d.set(n, c); up(n, c); } }
  while (heap.length) {
    const [k, n] = pop(); if (k > d.get(n) || k > budget) continue;
    for (const ei of adj[n]) { const ed = edges[ei], m = ed.a === n ? ed.b : ed.a, nk = k + ed.len; if (nk < (d.get(m) ?? Infinity)) { d.set(m, nk); up(m, nk); } }
  }
  const blocks = new Set();
  for (const n of d.keys()) for (const ei of adj[n]) for (const c of byEdge.get(ei) || []) {
    const ed = edges[ei], w = Math.min((d.get(ed.a) ?? Infinity) + c.off, (d.get(ed.b) ?? Infinity) + ed.len - c.off) + c.hop;
    if (w <= budget) blocks.add(c.g);
  }
  return blocks;
}
const homeOf = new Map(), workOf = new Map();   // block -> [station ids]
for (const id of origins) for (const b of walkshed(id, HOME_M)) (homeOf.get(b) || homeOf.set(b, []).get(b)).push(id);
for (const id of dests) for (const b of walkshed(id, WORK_M)) (workOf.get(b) || workOf.set(b, []).get(b)).push(id);
console.log(`walksheds: ${origins.size} origins (20 min), ${dests.size} destinations (10 min)`);

// ---- count OD flows for the checked pairs ----
const want = new Set(pairs.map((r) => r.o + ">" + r.d)), count = new Map();
for (const l of await lodes("od")) {
  const c1 = l.indexOf(","), c2 = l.indexOf(",", c1 + 1), c3 = l.indexOf(",", c2 + 1);
  const ws = workOf.get(l.slice(0, c1)); if (!ws) continue;
  const hs = homeOf.get(l.slice(c1 + 1, c2)); if (!hs) continue;
  const n = +l.slice(c2 + 1, c3);
  for (const o of hs) for (const d of ws) { const k = o + ">" + d; if (want.has(k)) count.set(k, (count.get(k) || 0) + n); }
}
writeCSV(path.join(WORK, "commuters.csv"), pairs.map((r) => ({ o: r.o, d: r.d, commuters: count.get(r.o + ">" + r.d) || 0 })));
console.log(`${count.size} of ${pairs.length} pairs have at least one commuter`);
