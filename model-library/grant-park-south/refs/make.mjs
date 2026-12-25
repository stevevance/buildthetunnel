// Writes ../grant-park-south.js from module.template.js and ../data/plan.json (run prep.py first): node refs/make.mjs
import fs from "node:fs";
const dir = new URL("..", import.meta.url).pathname, D = JSON.parse(fs.readFileSync(dir + "data/plan.json", "utf8"));
// rings as whole centimeters, each point as its step from the one before
const pack = (r) => { let px = 0, pz = 0; return r.flatMap(([x, z]) => { x = Math.round(x * 100); z = Math.round(z * 100); const v = [x - px, z - pz]; px = x; pz = z; return v; }); };
const polys = (l) => l.map((p) => p.map(pack)), dm = (l) => l.map((t) => t.map((v) => Math.round(v * 10)));
const { bounds, nOsm, ...rest } = D;
const out = { ...rest, base: polys(D.base), ground: Object.fromEntries(Object.entries(D.ground).map(([k, l]) => [k, polys(l)])), hedge: polys(D.hedge), low: polys(D.low), walls: polys(D.walls), trees: dm(D.trees), clumps: dm(D.clumps) };
const KX = 111320 * Math.cos(41.8703 * Math.PI / 180), PAD = 6, [w, n, e, s] = bounds.map((v, i) => v + (i < 2 ? -PAD : PAD));   // 6 m for the crowns that overhang the kerbs
const bbox = [-87.6204 + w / KX, 41.8703 - s / 111070, -87.6204 + e / KX, 41.8703 - n / 111070].map((v) => +v.toFixed(5));
let t = fs.readFileSync(dir + "refs/module.template.js", "utf8");
const c = JSON.parse(process.argv[2] || '["?","?"]');
for (const [k, v] of Object.entries({ DATA: JSON.stringify(out), BBOX: "[" + bbox.join(", ") + "]", OSM: nOsm, ADD: D.trees.length - nOsm, TRI: c[0], MAT: c[1] })) t = t.replace("@" + k + "@", () => String(v));
fs.writeFileSync(dir + "grant-park-south.js", t); console.log(t.length, bbox);
