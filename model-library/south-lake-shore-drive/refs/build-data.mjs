/*
 * Writes the DATA line of ../south-lake-shore-drive.js from the South Chicago cab ride film's roadway lines (OpenStreetMap),
 * its brag-output/2026-12-24-cab-ride-south-chicago/assets/southworks-data.js. Run: node refs/build-data.mjs
 * sb, nb: [x, z, lanes, near a junction] about every 6 m, in the direction of traffic; medians: [x, z, x, z] across, about every 6 m.
 */
import fs from "node:fs";
import SW from "../../../brag-output/2026-12-24-cab-ride-south-chicago/assets/southworks-data.js";
import { advocateSouthWorksHospitalSite } from "../../advocate-south-works-hospital/advocate-south-works-hospital.js";
import { steelworkersParkOreWallsSite } from "../../steelworkers-park-ore-walls/steelworkers-park-ore-walls.js";
const FILE = new URL("../south-lake-shore-drive.js", import.meta.url), CENTRE = [-87.5406, 41.7396];
const K = 111320 * Math.cos(41.863968 * Math.PI / 180), k = 111320 * Math.cos(CENTRE[1] * Math.PI / 180);     // the film's metres, and this model's
const X = (x) => +((x / K - 87.620063 - CENTRE[0]) * k).toFixed(1), Z = (z) => +((CENTRE[1] - 41.863968 + z / 111070) * 111070).toFixed(1);
const TO = 14895, keep = (x, z) => x * 0.96 + z * 0.28 > 6290 * 0.96 + 12562 * 0.28 && z > 12400 && z < TO;                              // 79th St to where the Drive turns southwest, near 91st St
const sites = [advocateSouthWorksHospitalSite(CENTRE), steelworkersParkOreWallsSite(CENTRE)];                 // ground that other models draw
const inside = (x, z, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, d] = q[i], [e, f] = q[j]; if ((d > z) !== (f > z) && x < (e - a) * (z - d) / (f - d) + a) c = !c; } return c; };
// 5th value: 1 where another model's ground lies under the sidewalk on this side
const line = (q) => q.filter(([x, z]) => keep(x, z)).map(([x, z, n, near], i, a) => {
  const p = a[Math.max(0, i - 1)], e = a[Math.min(a.length - 1, i + 1)], l = Math.hypot(e[0] - p[0], e[1] - p[1]), ux = (e[0] - p[0]) / l, uz = (e[1] - p[1]) / l;
  return [X(x), Z(z), n, near, +sites.some((s) => [8, 10, 13].some((o) => inside(X(x) - uz * o, Z(z) + ux * o, s)))];
});
const medians = SW.medians.map((m) => { const o = []; for (let i = 0; i < m.length; i += 4) if (keep(m[i], m[i + 1])) o.push([X(m[i]), Z(m[i + 1]), X(m[i + 2]), Z(m[i + 3])]); return o; }).filter((m) => m.length > 1);
const data = { sb: line(SW.sb), nb: line(SW.nb), medians };
fs.writeFileSync(FILE, fs.readFileSync(FILE, "utf8").replace(/^const DATA = .*$/m, () => "const DATA = " + JSON.stringify(data) + ";"));
const xs = [...data.sb, ...data.nb].map((p) => p[0]), zs = [...data.sb, ...data.nb].map((p) => p[1]);
console.log(JSON.stringify({ sb: data.sb.length, nb: data.nb.length, medians: medians.map((m) => m.length), skipped: [data.sb, data.nb].map((q) => q.filter((p) => p[4]).length), x: [Math.min(...xs), Math.max(...xs)], z: [Math.min(...zs), Math.max(...zs)],
  bbox: [CENTRE[0] + (Math.min(...xs) - 14) / k, CENTRE[1] - (Math.max(...zs) + 5) / 111070, CENTRE[0] + (Math.max(...xs) + 14) / k, CENTRE[1] - (Math.min(...zs) - 14) / 111070].map((v) => +v.toFixed(6)) }));
