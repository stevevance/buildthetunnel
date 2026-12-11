#!/usr/bin/env node
/*
 * Step 1: every station pair the planner can route on the CrossTowner network
 * at 8 AM, with its today and CrossTowner minutes, straight from the planner's
 * precomputed matrix (planner/data/matrix/<net>/0800/<origin>.json).
 *
 *   node analysis/vs_driving/pairs.mjs
 *
 * Writes work/pairs.csv: o, d, km, scen, today, routes, usesX. A pair "uses X"
 * when its CrossTowner trip rides an X route; the page only ranks those, at
 * least 3 miles apart.
 */
import fs from "node:fs";
import path from "node:path";
import { DATA, WORK, stations, km, writeCSV } from "./lib.mjs";

const SLICE = "0800";
const st = stations(), by = Object.fromEntries(st.map((s) => [s.id, s]));
const load = (net, id) => {
  try { return JSON.parse(fs.readFileSync(path.join(DATA, "matrix", net, SLICE, id + ".json"), "utf8")); }
  catch { return {}; }   // no shard: unreachable origin
};
const minutes = (c) => (c == null ? null : typeof c === "number" ? c : c.m);

const rows = [];
for (const o of st) {
  const S = load("scenario", o.id), T = o.exists_today ? load("today", o.id) : {};
  for (const [d, c] of Object.entries(S)) {
    if (d === o.id || !by[d] || minutes(c) == null) continue;
    const r = typeof c === "object" ? c.r || "" : "";
    rows.push({ o: o.id, d, km: km(o, by[d]).toFixed(2), scen: minutes(c), today: minutes(T[d]) ?? "",
      routes: r, usesX: /(^|\|)X\d/.test(r) ? 1 : 0 });
  }
}
writeCSV(path.join(WORK, "pairs.csv"), rows);
console.log(rows.length, "pairs;", rows.filter((r) => r.usesX && +r.km >= 4.828).length, "use an X route and are 3+ miles apart");
