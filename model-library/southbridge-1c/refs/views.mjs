// Render the standard stills into model-library/southbridge-1c/stills/ and a 2x2 contact sheet:
//   node model-library/southbridge-1c/refs/views.mjs [only-these-numbers,comma-separated]
import { execFileSync } from "node:child_process";
const HERE = new URL(".", import.meta.url).pathname, ROOT = HERE + "../../../brag-output/2026-11-24-cab-ride-hyde-rogers/", OUT = ROOT + "model-library/southbridge-1c/stills/";
const VIEWS = [
  // 1: overview from the south-west, 35 degrees down
  ["01-overview-sw", "-72,88,72", "0,18,0", 40],
  // 2: the State St front from the street, looking south-east
  ["02-state-st-front", "-45,2,-30", "-6,16,0", 55],
  // 3: the corner of State and 23rd (retail), from the north-west at street level
  ["03-corner-23rd-state", "-30,2,-42", "0,10,-8", 50],
  // 4: the Green Line side and the loading court, from the south-east
  ["04-green-line-side-se", "48,14,52", "2,16,4", 50],
  // 5: the top: roof deck, set-back level 12, the mechanical level, from the north-east
  ["05-top-deck-ne", "38,52,-40", "0,38,-4", 45],
];
const only = process.argv[2] ? process.argv[2].split(",").map(Number) : null;
VIEWS.forEach(([name, cam, look, fov], i) => {
  if (only && !only.includes(i + 1)) return;
  execFileSync("node", [HERE + "render.mjs", OUT + name + ".png", cam, look, String(fov), "1400", "900"], { stdio: "inherit" });
});
const sheet = VIEWS.slice(0, 4).map(([n]) => OUT + n + ".png");
execFileSync("python3", ["-I", HERE + "sheet.py", HERE + "stills-sheet.jpg", "2", "700", "450", ...sheet], { stdio: "inherit" });
console.log("sheet", HERE + "stills-sheet.jpg");
