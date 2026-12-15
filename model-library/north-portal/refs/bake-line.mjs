// Bakes the film's line near the north portal (model-library/north-portal/refs/portal-geometry.json, made by tools/portal-geometry.mjs)
// into model-library/north-portal/north-portal.js, between its /*BAKE-START*/ and /*BAKE-END*/ markers: [lon, lat, rail y] every 2 m from
// d = 14982.5 (PORTAL2 - 40) to 15240.5.   node model-library/north-portal/refs/bake-line.mjs
import fs from "node:fs";
const here = new URL(".", import.meta.url), mod = new URL("../../../brag-output/2026-11-24-cab-ride-hyde-rogers/model-library/north-portal/north-portal.js", here);
const N = JSON.parse(fs.readFileSync(new URL("portal-geometry.json", here))).north.filter((s) => s.d >= 14982.5 - 1e-6 && s.d <= 15240.5 + 1e-6);
const rows = N.map((s) => `[${s.lon.toFixed(7)},${s.lat.toFixed(7)},${s.y.toFixed(3)}]`);
const lines = []; for (let i = 0; i < rows.length; i += 6) lines.push("  " + rows.slice(i, i + 6).join(", "));
const src = fs.readFileSync(mod, "utf8").replace(/\/\*BAKE-START\*\/[\s\S]*?\/\*BAKE-END\*\//, `/*BAKE-START*/[\n${lines.join(",\n")}]/*BAKE-END*/`);
fs.writeFileSync(mod, src);
console.log(`baked ${N.length} samples, d ${N[0].d} to ${N[N.length - 1].d}`);
