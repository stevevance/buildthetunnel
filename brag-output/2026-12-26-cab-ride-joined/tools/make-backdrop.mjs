#!/usr/bin/env node
/*
 * What the South Chicago film's camera sees north and west of its own city as it rises at 63rd St to meet the Rogers Park film's opening shot: that film's
 * buildings, streets and trees there, so nothing pops up in the dissolve. Writes the South Chicago film's assets/backdrop.js (index.html loads it with ?joined).
 * The trees are each film's own final lists: the South Chicago film's within 460 m of its line, the Rogers Park film's elsewhere, and both films draw
 * the same ones (joined-trees.js goes to the Rogers Park film). Those lists come from each film's folder, with PARAMS='joined&nocards&size=1280x720&notrees':
 *   node tools/stills.mjs /tmp/x info:trees     (saved here as data/trees-south.json and data/trees-main.json, each just the list; and info:cars from the first, as cars-south.json;
 *   and the Evanston film's own round Howard/Clark, trees-north.json: up to d = 2700, within 320 m of its line)
 *   node tools/make-backdrop.mjs
 */
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const BRAG = path.join(path.dirname(fileURLToPath(import.meta.url)), "../.."), south = path.join(BRAG, "2026-12-24-cab-ride-south-chicago/assets/"), main = path.join(BRAG, "2026-11-24-cab-ride-hyde-rogers/assets/"), get = async (f) => (await import(f)).default;
const D = await get(south + "data.js"), city = await Promise.all(["city-wide.js", "city-corridor.js", "city-intro.js"].map((f) => get(main + f)));
const mid = (p) => { let x = 0, z = 0; for (let i = 0; i < p.length; i += 2) { x += p[i]; z += p[i + 1]; } return [x / (p.length / 2), z / (p.length / 2)]; }, box = (p) => { const X = p.filter((_, i) => !(i % 2)), Z = p.filter((_, i) => i % 2); return [Math.min(...X), Math.min(...Z), Math.max(...X), Math.max(...Z)]; };
const CELL = 60, taken = new Map(), key = (x, z) => Math.floor(x / CELL) + "," + Math.floor(z / CELL), add = (b) => { for (let i = Math.floor(b[0] / CELL); i <= Math.floor(b[2] / CELL); i++) for (let j = Math.floor(b[1] / CELL); j <= Math.floor(b[3] / CELL); j++) { const k = i + "," + j; if (!taken.has(k)) taken.set(k, []); taken.get(k).push(b); } };
const free = (x, z, pad = 1) => !(taken.get(key(x, z)) || []).some((b) => x > b[0] - pad && x < b[2] + pad && z > b[1] - pad && z < b[3] + pad), within = (x, z) => x > -2600 && x < 4400 && z > 4600 && z < 10400 && !(x > 2700 && z > 9300);      // (the camera looks north-west from [2575, 9662])
const near = (x, z) => D.sb.some?.((q) => Array.isArray(q) && Math.hypot(q[0] - x, q[2] - z) < 45), r1 = (p) => p.map((v) => +v.toFixed(1));
for (const b of D.buildings) add(box(b.p));
const buildings = [], roads = [], trees = [], seen = new Set();
for (const c of city) for (const b of c.buildings) {
  const [x, z] = mid(b.p), k = Math.round(x) + "," + Math.round(z); if (!within(x, z) || seen.has(k) || !free(x, z, 0) || near(x, z)) continue; seen.add(k); add(box(b.p));
  const [x0, z0, x1, z1] = box(b.p); buildings.push({ id: 900000000 + buildings.length * 7, p: r1(b.p), h: +(b.h || 6).toFixed(1), y: 0, d: 999, s: 0, k: "yes", lv: null, n: null, src: "main", a: Math.round((x1 - x0) * (z1 - z0) * 0.8) });
}
const mine = new Set(); for (const r of D.roads) for (let i = 0; i < r.p.length; i += 2) for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) mine.add(Math.round(r.p[i] / 12) + a + "," + (Math.round(r.p[i + 1] / 12) + b));
for (const c of city) for (const r of c.roads) { const [x, z] = mid(r.p); let hit = 0; for (let i = 0; i < r.p.length; i += 2) hit += mine.has(Math.round(r.p[i] / 12) + "," + Math.round(r.p[i + 1] / 12)); const k = r.p.slice(0, 4).map(Math.round).join(); if (!within(x, z) || hit > r.p.length / 6 || seen.has(k)) continue; seen.add(k); roads.push({ p: r1(r.p), w: r.w, k: "backdrop", n: null }); }
const list = (f) => JSON.parse(fs.readFileSync(new URL("../data/" + f, import.meta.url))), mainT = list("trees-main.json"), southT = list("trees-south.json").filter(([x, z]) => within(x, z));
const north = Math.min(...southT.filter(([x, z]) => Math.hypot(x - 2700, z - 9700) < 900).map((t) => t[1])), owned = new Set(), line = D.sb.map((q) => [q[0], q.length > 2 ? q[2] : q[1]]);
for (let x = -2600; x < 4400; x += 20) for (let z = 4600; z < 10400; z += 20) if (z >= north && within(x + 10, z + 10) && line.some((q) => Math.hypot(q[0] - x - 10, q[1] - z - 10) < 460)) owned.add(x / 20 + "," + z / 20);
const isOwned = (x, z) => owned.has(Math.floor(x / 20) + "," + Math.floor(z / 20));
for (const t of mainT) if (within(t[0], t[1]) && !isOwned(t[0], t[1])) trees.push(t);
const shared = southT.filter(([x, z]) => isOwned(x, z));
fs.writeFileSync(south + "joined-trees.js", "// Written by brag-output/2026-12-26-cab-ride-joined/tools/make-backdrop.mjs: the trees round 63rd St that both films draw.\nexport default " + JSON.stringify({ trees: shared, north: list("trees-north.json"), cars: list("cars-south.json").filter(([x, z]) => isOwned(x, z)), owned: [...owned] }) + ";\n");
console.log("north edge " + north + ", " + owned.size + " cells, " + shared.length + " of " + southT.length + " shared trees");
// the parks there, those this film's own data doesn't have
const areas = [], have = D.areas.filter((a) => a.k === "park").map((a) => mid(a.p));
for (const c of city) for (const p of c.parks || []) { const [x, z] = mid(p), k = "park" + Math.round(x) + "," + Math.round(z); if (!within(x, z) || seen.has(k) || have.some((q) => Math.hypot(q[0] - x, q[1] - z) < 15)) continue; seen.add(k); areas.push({ k: "park", far: 1, p: r1(p) }); }
fs.writeFileSync(south + "backdrop.js", "// Written by brag-output/2026-12-26-cab-ride-joined/tools/make-backdrop.mjs. (c) OpenStreetMap contributors.\nexport default " + JSON.stringify({ buildings, roads, trees, areas }) + ";\n");
console.log(buildings.length + " buildings, " + roads.length + " roads, " + trees.length + " trees");
