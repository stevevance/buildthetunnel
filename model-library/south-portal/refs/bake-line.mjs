// Print the south ramp's centreline from portal-geometry.json as a compact table to paste into model-library/south-portal/south-portal.js:
// every 4 m from d = 10059.5 to 10363.5, [x, y, z] in the film's local metres (y = rail level).
import fs from "node:fs";
const G = JSON.parse(fs.readFileSync(new URL("./portal-geometry.json", import.meta.url)));
const rows = G.south.filter((s) => s.d >= 10059.5 && s.d <= 10363.5 && (s.d - 10059.5) % 4 === 0);
console.log(`const D0 = ${rows[0].d}, DSTEP = 4;`);
console.log(`const LINE = [${rows.map((s) => `${s.x},${s.y},${s.z}`).join(",")}];`);
