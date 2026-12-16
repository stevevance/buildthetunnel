// Render the standard stills into model-library/ohare-hilton/stills/ and a 2x2 contact sheet:
//   node model-library/ohare-hilton/refs/views.mjs [only-these-numbers,comma-separated]
import { execFileSync } from "node:child_process";
const HERE = new URL(".", import.meta.url).pathname, ROOT = HERE + "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/", OUT = ROOT + "model-library/ohare-hilton/stills/";
const VIEWS = [
  // 1: overview from the south-east, 35 degrees down
  ["01-overview-se", "165,160,195", "15,12,25", 40],
  // 2: the terminal face (south-west), the entrance canopy and the HILTON penthouse
  ["02-terminal-face-sw", "-150,55,150", "-5,14,15", 40],
  // 3: the garage face (north-east), stair towers and the low canopy
  ["03-garage-face-ne", "150,60,-140", "0,14,-10", 42],
  // 4: the roof: penthouse, letters, rooftop units
  ["04-roof-penthouse", "-35,75,75", "-2,30,-2", 45],
  // 5: the north-west end and its masts, from the ground
  ["05-nw-end", "-150,25,-60", "-80,16,-50", 45],
];
const only = process.argv[2] ? process.argv[2].split(",").map(Number) : null;
const done = [];
VIEWS.forEach(([name, cam, look, fov], i) => {
  if (only && !only.includes(i + 1)) return;
  execFileSync("node", [HERE + "render.mjs", OUT + name + ".png", cam, look, String(fov), "1400", "900"], { stdio: "inherit" });
  done.push(OUT + name + ".png");
});
const sheet = VIEWS.slice(0, 4).map(([n]) => OUT + n + ".png");
execFileSync("python3", [HERE + "sheet.py", HERE + "stills-sheet.jpg", "2", "700", "450", ...sheet], { stdio: "inherit" });
console.log("sheet", HERE + "stills-sheet.jpg");
