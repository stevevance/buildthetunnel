/*
 * Writes the COVER line of ../quantum-park-south-works.js: what's on the ground of the campus's site, so it carries on what
 * south-works-ground draws round it. From that model's 4 m cells (Cook County 2025 orthophoto; it holds them under this site
 * too), and the bushes the South Chicago film's data has here, which south-works-ground leaves out. The lakefront path's piece
 * inside the site is read off its pale cells in the lawn. Run: node refs/build-cover.mjs
 */
import fs from "node:fs";
import SW from "../../../brag-output/2026-12-24-cab-ride-south-chicago/assets/southworks-data.js";
import { SOUTH_WORKS_GROUND_CENTRE as GC } from "../../south-works-ground/south-works-ground.js";
import { QUANTUM_PARK_SOUTH_WORKS_CENTRE as C, quantumParkSouthWorksSite } from "../quantum-park-south-works.js";
const FILE = new URL("../quantum-park-south-works.js", import.meta.url), FILM = [-87.620063, 41.863968], M = (lat) => 111320 * Math.cos(lat * Math.PI / 180);
const G = JSON.parse(fs.readFileSync(new URL("../../south-works-ground/south-works-ground.js", import.meta.url), "utf8").match(/^const DATA = (.*);$/m)[1]);
const sx = (GC[0] - C[0]) * M(C[1]), sz = (C[1] - GC[1]) * 111070, r1 = (v) => +v.toFixed(1), site = quantumParkSouthWorksSite(C);
const inside = ([x, z]) => { let c = false; for (let i = 0, j = site.length - 1; i < site.length; j = i++) { const [a, d] = site[i], [e, f] = site[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; };

// the cells under the site, and three more each way
const [x0, z0, x1, z1, gw, gh] = G.box, cw = (x1 - x0) / gw, ch = (z1 - z0) / gh, xs = site.map((p) => p[0]), zs = site.map((p) => p[1]);
const c0 = Math.floor((Math.min(...xs) - sx - x0) / cw) - 3, c1 = Math.ceil((Math.max(...xs) - sx - x0) / cw) + 3, r0 = Math.floor((Math.min(...zs) - sz - z0) / ch) - 3, rN = Math.ceil((Math.max(...zs) - sz - z0) / ch) + 3;
const rows = G.ground.slice(r0, rN).map((row) => [...row.matchAll(/([a-z])(\d*)/g)].map(([, c, n]) => c.repeat(+(n || 1))).join("").slice(c0, c1));
const box = [x0 + c0 * cw + sx, z0 + r0 * ch + sz, x0 + c1 * cw + sx, z0 + rN * ch + sz].map((v) => +v.toFixed(2));

// the lakefront path between its two ends in south-works-ground: the one pale cell of each row in the lawn, smoothed
const ends = G.ways.filter(([t]) => t === "path").flatMap(([, a]) => [[a[0] + sx, a[1] + sz], [a.at(-2) + sx, a.at(-1) + sz]]), near = (x, z) => ends.reduce((b, p) => Math.hypot(p[0] - x, p[1] - z) < Math.hypot(b[0] - x, b[1] - z) ? p : b);
const A = near(67, -179), B = near(85, -99), mid = [];
rows.forEach((row, j) => { const z = box[1] + (j + 0.5) * ch; if (z < A[1] + 4 || z > B[1] - 4) return; const hit = [...row].map((c, i) => [c, box[0] + (i + 0.5) * cw]).filter(([c, x]) => c !== "l" && x > 58 && x < 92).map(([, x]) => x); if (hit.length) mid.push([hit.reduce((s, v) => s + v, 0) / hit.length, z]); });
const soft = mid.map(([, z], i) => { const w = mid.slice(Math.max(0, i - 2), i + 3); return [w.reduce((s, p) => s + p[0], 0) / w.length, z]; });
const path = [A, ...soft.filter((_, i) => i % 2 === 1), B].flat().map(r1);

// bushes: x, z, size; film metres to this model's
const bush = []; for (let i = 0; i < SW.bush.length; i += 3) { const p = [(SW.bush[i] / M(FILM[1]) + FILM[0] - C[0]) * M(C[1]), (C[1] - FILM[1] + SW.bush[i + 1] / 111070) * 111070]; if (inside(p)) bush.push(...p.map(r1), SW.bush[i + 2]); }
const cover = { box, rows: rows.map((r) => r.replace(/(.)\1+/g, (m, c) => c + m.length)), path, bush };
fs.writeFileSync(FILE, fs.readFileSync(FILE, "utf8").replace(/^const COVER = .*$/m, () => "const COVER = " + JSON.stringify(cover) + ";"));
console.log(JSON.stringify({ box, cells: [rows[0].length, rows.length], bushes: bush.length / 3, path }));
