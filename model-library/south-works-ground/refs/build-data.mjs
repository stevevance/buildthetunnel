/*
 * Writes the DATA line of ../south-works-ground.js from the South Chicago cab ride film's data (OpenStreetMap's shore and paths; ground
 * cover and bushes measured on the Cook County 2025 aerial). Needs the film's cache/southworks.json. Run: node refs/build-data.mjs
 */
import fs from "node:fs";
import SW from "../../../brag-output/2026-12-24-cab-ride-south-chicago/assets/southworks-data.js";
import { steelworkersParkOreWallsSite } from "../../steelworkers-park-ore-walls/steelworkers-park-ore-walls.js";
import { quantumParkSouthWorksSite } from "../../quantum-park-south-works/quantum-park-south-works.js";
const FILE = new URL("../south-works-ground.js", import.meta.url), CENTRE = [-87.5358, 41.7407], FILM = [-87.620063, 41.863968];
const E = JSON.parse(fs.readFileSync(new URL("../../../brag-output/2026-12-24-cab-ride-south-chicago/cache/southworks.json", import.meta.url), "utf8")).elements;
const K = 111320 * Math.cos(FILM[1] * Math.PI / 180), k = 111320 * Math.cos(CENTRE[1] * Math.PI / 180);
const X = (x) => +((x / K + FILM[0] - CENTRE[0]) * k).toFixed(1), Z = (z) => +((CENTRE[1] - FILM[1] + z / 111070) * 111070).toFixed(1), P = ([x, z]) => [X(x), Z(z)];
const two = (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; };
const inside = ([x, z], q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, d] = q[i], [e, f] = q[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; };

// The land: the shore from off 79th St round to the west side of the slip off the river, then back up the Drive's northbound side
const FIRST = 361, LAST = 476, coast = two(SW.coast).slice(FIRST, LAST + 1);
const nb = SW.nb.filter(([x, z]) => z < 14896 && z > 12440 && x > 6290 && x * 0.96 + z * 0.28 > 6290 * 0.96 + 12562 * 0.28).filter((_, i, a) => i % 3 === 0 || i === a.length - 1).map(([x, z]) => [x, z]);
const ring = [...coast, ...nb], holes = SW.holes.slice(1).map(two);
// What each stretch of shore is, by the film's index of its first point (2025 aerial): rock along the lake, a rough bank on the river, walls elsewhere
const KIND = [[361, 398, "rock"], [398, 421, "wall"], [421, 450, "rock"], [450, 453, "wall"], [453, 461, "bank"], [461, 476, "wall"]].map(([a, b, n]) => [a - FIRST, b - FIRST, n]);

// Ground cover: the film's 4 m cells, cut to this land's box and packed again
const [X0, Z0, CELL] = SW.box, xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]);
const c0 = Math.floor((Math.min(...xs) - X0) / CELL) - 1, c1 = Math.ceil((Math.max(...xs) - X0) / CELL) + 1, r0 = Math.max(0, Math.floor((Math.min(...zs) - Z0) / CELL) - 1), r1 = Math.ceil((Math.max(...zs) - Z0) / CELL) + 1;
const ground = SW.ground.slice(r0, r1).map((row) => { let s = ""; for (const [, c, n] of row.matchAll(/([a-z])(\d*)/g)) s += c.repeat(+(n || 1)); return s.padEnd(c1, s.at(-1)).slice(c0, c1).replace(/(.)\1+/g, (m, c) => c + m.length); });
const box = [X(X0 + c0 * CELL), Z(Z0 + r0 * CELL), X(X0 + c1 * CELL), Z(Z0 + r1 * CELL), c1 - c0, ground.length];

// Streets, tracks and paths on this land, but not where another model draws its own ground
const sites = [steelworkersParkOreWallsSite(FILM), quantumParkSouthWorksSite(FILM)], TYPE = { tertiary: "road", secondary: "road", service: "drive", track: "track", footway: "path", path: "path", cycleway: "path" }, ways = [];
for (const e of E) {
  const t = e.tags || {}, type = TYPE[t.highway]; if (!type || e.type !== "way" || t.name === "South Lake Shore Drive") continue;
  let run = []; const end = () => { if (run.length > 1) ways.push([type, run.map(P).flat()]); run = []; }, g = e.geometry.map((p) => [(p.lon - FILM[0]) * K, (FILM[1] - p.lat) * 111070]);
  g.forEach((p, i) => { const q = g[i + 1]; if (!q) return; const n = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 8)); for (let j = 0; j <= n; j++) { const v = [p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n]; if (inside(v, ring) && !holes.some((h) => inside(v, h)) && !sites.some((s) => inside(v, s))) { if (!run.length || Math.hypot(v[0] - run.at(-1)[0], v[1] - run.at(-1)[1]) > 0.5) run.push(v); } else end(); } });
  end();
}
const bush = []; for (let i = 0; i < SW.bush.length; i += 3) { const p = [SW.bush[i], SW.bush[i + 1]]; if (inside(p, ring) && !sites.some((s) => inside(p, s)) && !nb.some((v) => Math.hypot(v[0] - p[0], v[1] - p[1]) < 24)) bush.push(...P(p), SW.bush[i + 2]); }
const breakwater = [[7474, 13611], [7560, 13615], [7650, 13616], [7805, 13615], [8300, 13606], [8673, 13598]].map(P);
const data = { ring: ring.map(P).flat(), shore: coast.length, kind: KIND, holes: holes.map((h) => h.map(P).flat()), box, ground, ways, bush, breakwater };
fs.writeFileSync(FILE, fs.readFileSync(FILE, "utf8").replace(/^const DATA = .*$/m, () => "const DATA = " + JSON.stringify(data) + ";"));
const lx = data.ring.filter((_, i) => i % 2 === 0), lz = data.ring.filter((_, i) => i % 2);
console.log(JSON.stringify({ ring: ring.length, ways: ways.length, bushes: bush.length / 3, box, bbox: [CENTRE[0] + (Math.min(...lx) - 10) / k, CENTRE[1] - (Math.max(...lz) + 10) / 111070, CENTRE[0] + (Math.max(...lx) + 10) / k, CENTRE[1] - (Math.min(...lz) - 10) / 111070].map((v) => +v.toFixed(6)) }));
