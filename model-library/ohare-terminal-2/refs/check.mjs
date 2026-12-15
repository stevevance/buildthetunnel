// Splice data.js.txt into the module (if its @@DATA@@ marker is still there), then build it in Node and print counts:
//   node model-library/ohare-terminal-2/refs/check.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../../../brag-output/2026-11-24-cab-ride-hyde-rogers");
const file = path.join(ROOT, "model-library/ohare-terminal-2/ohare-terminal-2.js");
let src = fs.readFileSync(file, "utf8");
if (src.includes("// @@DATA@@")) {
  src = src.replace("// @@DATA@@", fs.readFileSync(path.join(ROOT, "model-library/ohare-terminal-2/refs/data.js.txt"), "utf8").trimEnd());
  fs.writeFileSync(file, src); console.log("data spliced");
}
const THREE = await import(path.join(ROOT, "assets/vendor/three.module.js"));
const mod = await import(file);
for (const phase of ["today", "built"]) {
  const g = mod.buildOhareTerminal2({ THREE, phase });
  console.log(phase, JSON.stringify(g.userData.counts), "footprints", mod.ohareTerminal2BuildingFootprints(undefined, { phase }).length);
}
const g = mod.buildOhareTerminal2({ THREE });
const box = new THREE.Box3().setFromObject(g);
console.log("bbox", box.min.toArray().map((v) => v.toFixed(1)).join(","), "->", box.max.toArray().map((v) => v.toFixed(1)).join(","));
console.log("site points", mod.ohareTerminal2Site().length, "lines", src.split("\n").length);
const gt = await import(path.join(ROOT, "model-library/ohare-global-terminal/ohare-global-terminal.js"));
const f = gt.ohareGlobalTerminalHeadhouseFootprint(mod.OHARE_TERMINAL_2_CENTRE), xs = f.filter((_, i) => i % 2 === 0), zs = f.filter((_, i) => i % 2);
console.log("GT headhouse in T2 frame: x", Math.min(...xs).toFixed(1), Math.max(...xs).toFixed(1), "z", Math.min(...zs).toFixed(1), Math.max(...zs).toFixed(1));
const h = mod.ohareTerminal2BuildingFootprints()[0];
console.log("T2 headhouse ring first points", h.slice(0, 6).map((v) => v.toFixed(1)).join(","));
